# Chapter 29. Commuting matrices

[The bidisk corona problem](../README.md) · Volume VI. Finite models, jets and coverings

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/finite-models.html#chapter-commuting-matrices) · [PDF](../books/finite-models.pdf#page=80) · [LaTeX](../books/finite-models.tex) · [Bibliography](../references.md)

The first examples compare pointwise, locally analytic and globally analytic solutions for commuting operator data. The distinction matters even for rational inner matrices. Positive results include a test by real symmetric pencils and a way to combine two different bounds on analytic solutions.

- [§29.1 Inner functions in the bidisk test](#section-inner-functions-in-the-bidisk-test)
- [§29.2 Commuting inner operators](#section-commuting-inner-operators)
- [§29.3 Finite commuting inner matrices](#section-finite-commuting-inner-matrices)
- [§29.4 Inner matrices with polynomial inverse coefficients](#section-inner-matrices-with-polynomial-inverse-coefficients)
- [§29.5 Affine pencils](#section-affine-pencils)
- [§29.6 Simultaneous analytic matrix solutions](#section-simultaneous-analytic-matrix-solutions)
- [§29.7 Commuting solutions on prescribed disk sequences](#section-commuting-solutions-on-prescribed-disk-sequences)
- [§29.8 The obstruction to a pointwise matrix inverse](#section-the-obstruction-to-a-pointwise-matrix-inverse)
- [§29.9 Selecting an inner matrix by degree](#section-selecting-an-inner-matrix-by-degree)
- [§29.10 Operator products and pencils](#section-operator-products-and-pencils)

<a id="section-inner-functions-in-the-bidisk-test"></a>

## 29.1. Inner functions in the bidisk test

The reduction to inner functions permits all the additional generators to lie close to one prescribed inner function. The converse keeps track of the length of the original row, because the reduction introduces an extra generator.

Fix $m\ge2$. The question is whether every bounded holomorphic row $F$ of length $m$ on $\mathbb D^2$, with $\inf |F|>0$, has a bounded holomorphic column $G$ with $FG=1$. We give three equivalent tests. Each retains the lower bound hypothesis. We use the half-plane coordinates

$$
{\mathbb H}={\{q\in{\mathbb C}:{\operatorname{Re}} q>0\}},\qquad q_j=\frac{1+z_j}{1-z_j},\qquad
 E_\lambda(q)=\exp(-\lambda\cdot q),\qquad S=E_{(1,1)} .
$$

 Thus $S$ is the product of the two one-variable singular inner functions used separately in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

<a id="criterion-one-prescribed-generator"></a>

#### Criterion 29.1.1. One prescribed generator

 It suffices to solve rows $(S,U_1,\ldots,U_m)$ where every $U_i$ is inner and ${\left\|U_i-S\right\|_{\infty}}<\eta$. Here $\eta>0$ can be fixed as small as desired. [§29.1(iii)](#subsection-inner-functions-in-the-bidisk-test-placing-the-copies-of-the-row) proves the converse at the same original row length $m$ by extending solutions on two half-planes.

<a id="criterion-reduction-without-increasing-row-length"></a>

#### Criterion 29.1.2. Reduction without increasing row length

 It suffices to solve $m$-tuples of inner functions. In fact each can be required to be within $\eta$ of its own prescribed exponential, including two independent exponent vectors. The first two phases on the imaginary plane can be required to give a global real analytic change of coordinates. In [Criterion 29.1.1](#criterion-one-prescribed-generator) and [Criterion 29.1.2](#criterion-reduction-without-increasing-row-length) no estimate for the solution is required.

<a id="criterion-rational-functions"></a>

#### Criterion 29.1.3. Rational functions

 With a uniform estimate, it suffices to consider rows of rational inner functions of controlled degrees, arbitrarily close to monomials, with no poles on the closed bidisk. Their joint boundary phase map in two coordinates can be required to be a covering.

These reductions leave the general existence question open. Closeness to the specified functions does not give an inverse by perturbation, since those functions themselves approach zero together.

<a id="subsection-inner-functions-in-the-bidisk-test-the-statements-with-fixed-row-length"></a>

### (i) The statements with fixed row length

Use Euclidean vector norms. Write $M(F)$ for the infimum of the uniform norms of solution columns, with value $+\infty$ when there is no solution. Use the same notation in either pair of coordinates. A function is inner if its norm is at most one and its distinguished boundary values have modulus one almost everywhere.

<a id="theorem-inner-substitutions-for-a-normalized-row"></a>

#### Theorem 29.1.4. Inner substitutions for a normalized row

 Fix a normalized row $F$ with $\delta\le |F|\le1$ on $\mathbb D^2$, and $0<\eta<1/10$. In both [Criterion 29.1.1](#criterion-one-prescribed-generator) and [Criterion 29.1.2](#criterion-reduction-without-increasing-row-length) we construct an inner row $U$ and $c>0$, $R_k\to\infty$, such that

<a id="equation-inner-functions-in-the-bidisk-test-the-statements-with-fixed-row-length"></a>

$$
U(R_k q)\longrightarrow c F\left(\frac{q_1-1}{q_1+1},
                               \frac{q_2-1}{q_2+1}\right)
\tag{29.1.1}
$$

 locally uniformly on $\mathbb H^2$. In [Criterion 29.1.1](#criterion-one-prescribed-generator) the row $(S,U)$ has a positive lower bound. In [Criterion 29.1.2](#criterion-reduction-without-increasing-row-length) the row $U$ itself has a positive lower bound. We can in fact impose this latter condition in [Criterion 29.1.1](#criterion-one-prescribed-generator) as well, using the construction of [Criterion 29.1.2](#criterion-reduction-without-increasing-row-length) with all exponents equal.

In [Criterion 29.1.2](#criterion-reduction-without-increasing-row-length) take any fixed real vectors $\lambda_i$ having both entries at least 1, with $\lambda_2\ge\lambda_1$ coordinatewise. Then ${\left\|U_i-E_{\lambda_i}\right\|_{\infty}}<\eta$. For the assertion about two phases take

$$
\lambda_1=(1,1),\qquad\lambda_2=(2,3).
$$

 The functions extend boundedly and holomorphically to ${\operatorname{Re}} q_j>-a$ for some $a>0$. On the imaginary plane one has

<a id="equation-inner-functions-in-the-bidisk-test-the-statements-with-fixed-row-length-2"></a>

$$
U_j(iy)=\exp(-i\lambda_j\cdot y+i\theta_j(y)),\qquad
        \sup_y(|\theta_j|+|\nabla\theta_j|)<\eta .
\tag{29.1.2}
$$

 The error in [(29.1.2)](#equation-inner-functions-in-the-bidisk-test-the-statements-with-fixed-row-length-2) can be made still smaller with the same $\eta$.

**Consequence.** In either test compose any solution with $q\mapsto R_k q$ and take a locally uniform subsequential limit. Since $S(R_kq)\to0$, multiplying the limiting $m$ coefficients by $c$ solves the original equation. This is the rescaling step in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). The converse at length $m$ is immediate for [Criterion 29.1.2](#criterion-reduction-without-increasing-row-length) and is proved below for [Criterion 29.1.1](#criterion-one-prescribed-generator).

<a id="subsection-inner-functions-in-the-bidisk-test-very-slow-variation-at-infinity"></a>

### (ii) Very slow variation at infinity

Here is a separate consequence of the construction. Let $\omega:[1,\infty)\to[1,\infty)$ be any nondecreasing function tending to infinity, however slowly. It is enough to prove qualitative solvability on $\mathbb H^2$ for entire rows $B$ satisfying

<a id="equation-inner-functions-in-the-bidisk-test-very-slow-variation-at-infinity"></a>

$$
\begin{aligned}
   &\delta/2\le |B|\le1\quad\text{on }\mathbb H^2,\\
   &|B(q)|\le C\exp\big((|{\operatorname{Re}} q_1|+|{\operatorname{Re}} q_2|)/4\big)
                                      \quad(q\in\mathbb C^2),\\
   &|\nabla B(q)|\le C\,\frac{\omega(R)}{R},\qquad
             R=\max(1,|q_1|,|q_2|),\qquad q\in\overline{\mathbb H}^2 .
\end{aligned}
\tag{29.1.3}
$$

 Here $\overline{\mathbb H}$ contains the finite imaginary axis and $\nabla$ denotes the two complex derivatives. The rows may also be required to tend to a constant as either coordinate goes to infinity and the other stays bounded. In bidisk coordinates they are continuous on the closed bidisk except possibly at $(1,1)$.

**Precise meaning.** For each $F$ as in [Theorem 29.1.4](#theorem-inner-substitutions-for-a-normalized-row) we construct a $B$ satisfying [(29.1.3)](#equation-inner-functions-in-the-bidisk-test-very-slow-variation-at-infinity) and [(29.1.1)](#equation-inner-functions-in-the-bidisk-test-the-statements-with-fixed-row-length) with $U=B,\ c=1$. Thus the asserted sufficiency follows by normal families. Replacing $q$ by $q/L$ with a fixed $L\ge1$ reduces the exponential growth rate in [(29.1.3)](#equation-inner-functions-in-the-bidisk-test-very-slow-variation-at-infinity) to $1/(4L)$. It only changes the constant in the gradient bound and the dilations in [(29.1.1)](#equation-inner-functions-in-the-bidisk-test-the-statements-with-fixed-row-length). For example one may take $\omega(R)=1+\log\log(3+R)$.

The proof has two ingredients. First use well-separated scales to place the original row on larger and larger compact sets after dilation. Next smooth the result with a convolution kernel whose extension has small exponential growth. This second feature permits reflection across both imaginary axes while retaining bounded holomorphic functions after multiplication by $S$.

The construction for [Criterion 29.1.1](#criterion-one-prescribed-generator) uses just these ingredients. For [Criterion 29.1.2](#criterion-reduction-without-increasing-row-length) and [Criterion 29.1.3](#criterion-rational-functions) we also need to arrange a direction for the row at the distinguished boundary. [§29.1(viii)](#subsection-inner-functions-in-the-bidisk-test-a-finite-sequence-of-separated-directions) gives the geometric argument.

<a id="subsection-inner-functions-in-the-bidisk-test-placing-the-copies-of-the-row"></a>

### (iii) Placing the copies of the row

Put $M_j=j+1$, $j\ge1$. Take $L_j$ increasing so rapidly that $L_1\ge100,\ L_{j+1}\ge100 M_{j+1}^{6} L_j$ and $\omega(L_j/2)\ge (j+2)^4$. Put

$$
a_j=L_j/M_j,\quad b_j=L_j M_j,\quad
 Y_j(u)=\frac{u}{u+a_j}-\frac{u}{u+b_j},\quad
                    D_j(u)=\frac{u-L_j}{u+L_j}.
$$

 The intervals $[a_j,b_j]$ are disjoint and increasing. For $u\in\overline{\mathbb H}$, $|Y_j|^2\le{\operatorname{Re}} Y_j$ because

$$
{\operatorname{Re}}(1/Y_j)=\frac{{\operatorname{Re}}(u+a_j+b_j+a_j b_j/u)}{b_j-a_j}\ge1
$$

 away from zero. Since $a\mapsto{\operatorname{Re}}(u/(u+a))$ decreases, summation gives $\sum_j|Y_j|^2\le1$.

For $l=1,2$ define

$$
\Phi_l(q)=\sum_{j\ge1}(1-1/M_j)
             Y_j(q_1)^2Y_j(q_2)^2D_j(q_l).
$$

 These series converge uniformly on finite compact sets of the closed half-planes. On them use $|Y_j(u)|\le |u|/a_j$. Since $|D_j|\le1$, the maps have values strictly in ${\mathbb D}$, even at finite boundary points. Put $G=F\circ\Phi$.

For $u\in{\mathbb H}$, $Y_j(L_j u)\to1$ uniformly on compact sets. Thus the sums of the moduli of all the other weights at $L_jq$ tend to zero locally uniformly. It follows that

<a id="equation-inner-functions-in-the-bidisk-test-placing-the-copies-of-the-row"></a>

$$
G(L_j q)\longrightarrow F\left(\frac{q_1-1}{q_1+1},
                                         \frac{q_2-1}{q_2+1}\right).
\tag{29.1.4}
$$

 If only one coordinate goes to infinity and the other remains bounded, the tail is uniformly small by the bounded coordinate, and each fixed term tends to zero by the unbounded one. Thus $G\to F(0,0)$ in those regions.

<a id="subsection-inner-functions-in-the-bidisk-test-why-arbitrary-rates-of-growth-are-allowed"></a>

### (iv) Why arbitrary rates of growth are allowed

Here and below numerical constants denoted by $C$ may change. For $R\ge L_1$ and $l=1,2$, the derivative of the $j$-th summand of $\Phi_l$, in either variable, has modulus at most

<a id="equation-inner-functions-in-the-bidisk-test-why-arbitrary-rates-of-growth-are"></a>

$$
C\frac{M_j}{L_j}\min\{1,(b_j/R)^2\}.
\tag{29.1.5}
$$

 Indeed $|Y_j'|\le 2/a_j,\ |D_j'|\le2/L_j$. For $|u|=R\ge b_j$ use also $|Y_j(u)|\le b_j/R,\ |Y_j'(u)|\le2 b_j/R^2$. The latter follows by differentiating the two fractions. These bounds apply to the large coordinate whether differentiated or not.

Suppose $L_k\le R<L_{k+1}$. The sum in [(29.1.5)](#equation-inner-functions-in-the-bidisk-test-why-arbitrary-rates-of-growth-are) over $j\le k$ is bounded by

$$
C R^{-2}\sum_{j\le k} M_j^3 L_j
                   \le C M_k^3 L_k/R^2\le C M_k^3/R.
$$

 For the rest it is bounded by $C M_{k+1}/L_{k+1}$. The sum of the absolute weights with $j\ge k+2$ is less than $1/2$ since $|Y_j(u)|\le M_j L_{k+1}/L_j$ for $|u|\le R$. The factor $1-1/M_j$ on all earlier weights now gives

$$
1-|\Phi_l(q)|\ge1/(2M_{k+1}).
$$

 To see this, bound the tail weight by $1/2$ and the total weight by one before discounting the first $k+1$ terms. Cauchy's estimate on $F$ and the chain rule give

<a id="equation-inner-functions-in-the-bidisk-test-why-arbitrary-rates-of-growth-are-2"></a>

$$
|\nabla G(q)|\le C(k+2)^4/R .
\tag{29.1.6}
$$

 All constants on the bounded region $R\le L_1$ are finite by compactness. In particular the gradient is bounded globally.

There is a useful margin in [(29.1.6)](#equation-inner-functions-in-the-bidisk-test-why-arbitrary-rates-of-growth-are-2). At points $q'$ with $R/2\le R(q')\le2R$, its right side is at most $C\omega(R)/R$ when the index $k$ is chosen for $R(q')$, by the choice of $L_k$. We use this in smoothing.

<a id="subsection-inner-functions-in-the-bidisk-test-smoothing-on-the-imaginary-plane"></a>

### (v) Smoothing on the imaginary plane

Use the kernel

$$
K(t)=c_0\left(\frac{\sin(t/16)}{t/16}\right)^4,
            \qquad \int_\mathbb R K(t)\,dt=1 .
$$

 It is nonnegative on the real axis and has finite first absolute moment. For real $u,v$,

<a id="equation-inner-functions-in-the-bidisk-test-smoothing-on-the-imaginary-plane"></a>

$$
|K(u+iv)|\le C(1+|u|)^{-4}\exp(|v|/4).
\tag{29.1.7}
$$

 This follows from the exponential formula for sine and its integral formula after division by the argument near zero.

Take $a>1$, ${\bf1}=(1,1)$, and on $\overline{\mathbb H}^2$ put

$$
B(q)=\int_{\mathbb R^2} K(t_1)K(t_2)
                    G(q+a{\bf1}+it)\,dt .
$$

 Then $|B|\le1$, and the difference from $G(q+a{\bf1})$ is uniformly $O(1/a)$ by Cauchy's estimate at real parts at least $a$ and the first moment bound. Choose $a$ so that the error is less than $\delta/2$. This gives the lower bound in [(29.1.3)](#equation-inner-functions-in-the-bidisk-test-very-slow-variation-at-infinity). Also $B(L_j q)$ has the limit [(29.1.4)](#equation-inner-functions-in-the-bidisk-test-placing-the-copies-of-the-row) by dominated convergence: for bounded $t$ the arguments divided by $L_j$ converge to $q$ uniformly on compact sets.

For the derivative in [(29.1.3)](#equation-inner-functions-in-the-bidisk-test-very-slow-variation-at-infinity) integrate the derivative of $G$. On $|t|\le R/4,\ R>4a$, use the last observation in [§29.1(iv)](#subsection-inner-functions-in-the-bidisk-test-why-arbitrary-rates-of-growth-are-allowed). On the complement the kernel mass is $O(R^{-3})$, and the derivatives are uniformly bounded. The limit when one coordinate goes to infinity follows in the same way from [§29.1(iii)](#subsection-inner-functions-in-the-bidisk-test-placing-the-copies-of-the-row).

Finally $B$ extends to the entire function

$$
\int_{\mathbb R^2} G(a{\bf1}+it)
                         \prod_{l=1}^2K(t_l+i q_l)\,dt.
$$

 This formula agrees on the imaginary plane by translation and hence everywhere in its common domain by successive one-variable identity theorems. The first formula extends to ${\operatorname{Re}} q_l>-a$, and [(29.1.7)](#equation-inner-functions-in-the-bidisk-test-smoothing-on-the-imaginary-plane) justifies the entire extension and its bound in [(29.1.3)](#equation-inner-functions-in-the-bidisk-test-very-slow-variation-at-infinity). $\square$

<a id="subsection-inner-functions-in-the-bidisk-test-reflection-gives-modulus-one"></a>

### (vi) Reflection gives modulus one

For an entire scalar $p$ put $p^\sharp(q)=\overline{p(-\bar q)}$, so that $p^\sharp(iy)=\overline{p(iy)}$. Suppose $|p|\le b<1/4$ on the half-planes and $|p(q)|\le C\exp((|{\operatorname{Re}} q_1|+|{\operatorname{Re}} q_2|)/4)$ everywhere. Then

<a id="equation-inner-functions-in-the-bidisk-test-reflection-gives-modulus-one"></a>

$$
|E_\lambda(q)p^\sharp(q)|
     \le b\exp\big(-3({\operatorname{Re}} q_1+{\operatorname{Re}} q_2)/4\big)
       \qquad(\lambda_1,\lambda_2\ge1,\ q\in\mathbb H^2).
\tag{29.1.8}
$$

 Here the two subscripts refer to coordinates of one vector $\lambda$. In fact $E_{(1/4,1/4)}p^\sharp$ is bounded, with boundary modulus at most $b$. Apply the maximum principle successively in the two half-planes, or transfer to disks.

The formula

<a id="equation-inner-functions-in-the-bidisk-test-reflection-gives-modulus-one-2"></a>

$$
U=\frac{E_\lambda+p}{1+E_\lambda p^\sharp}
\tag{29.1.9}
$$

 gives a bounded holomorphic function, unimodular at every $iy$. Thus it is inner. Moreover

<a id="equation-inner-functions-in-the-bidisk-test-reflection-gives-modulus-one-3"></a>

$$
{\left\|U-E_\lambda\right\|_{\infty}}\le2b/(1-b).
\tag{29.1.10}
$$

 Apply [(29.1.9)](#equation-inner-functions-in-the-bidisk-test-reflection-gives-modulus-one-2) entrywise with $\lambda=(1,1)$, $p_i=b B_i$. On $|S|<b\delta/(4\sqrt m)$ the Euclidean norm of the numerators is at least $b\delta/4$. On the complement the first generator $S$ suffices. Thus $(S,U)$ has a positive lower bound. Furthermore

$$
(S,U_1,\ldots,U_m)=(S,B_1,\ldots,B_m)
$$

 as ideals, by invertibility of the denominators. Formula [(29.1.8)](#equation-inner-functions-in-the-bidisk-test-reflection-gives-modulus-one) shows that the denominators converge to 1 under the dilations in [(29.1.4)](#equation-inner-functions-in-the-bidisk-test-placing-the-copies-of-the-row). This proves [(29.1.1)](#equation-inner-functions-in-the-bidisk-test-the-statements-with-fixed-row-length) for [Criterion 29.1.1](#criterion-one-prescribed-generator) with $c=b$ and $R_k=L_k$.

The same construction gives the phase estimates [(29.1.2)](#equation-inner-functions-in-the-bidisk-test-the-statements-with-fixed-row-length-2) with small $b$, as verified in [§29.1(xi)](#subsection-inner-functions-in-the-bidisk-test-the-phases-can-be-almost-linear). In the next section we arrange the lower bound even after removing $S$.

<a id="subsection-inner-functions-in-the-bidisk-test-why-one-extra-generator-is-harmless-here"></a>

### (vii) Why one extra generator is harmless here

Assume solvability for all rows of length $m$ with a positive lower bound. Consider any augmented row $(S,F)$ with a lower bound, with $m$ entries in $F$. Work in $\mathbb H^2$. For sufficiently large $a$, the row $F$ has a lower bound on ${\operatorname{Re}} q_1>a$, so on this translated product there is a bounded holomorphic column $G$ with $FG=1$.

Let $\chi$ be a smooth function of ${\operatorname{Re}} q_1$, zero below $a+1$ and one above $a+2$. We claim there is a bounded column $V$, holomorphic in $q_2$, with

$$
\partial_{\bar q_1} V=
                      \mathrm e^{q_1}(\partial_{\bar q_1}\chi)G .
$$

 For each $q_2$ integrate the right side at $u$ against

$$
\frac{1}{\pi(q_1-u)}\,\frac{2{\operatorname{Re}} u}{q_1+\bar u}
                                                        \,dA(u)
$$

 over the strip $a+1\le{\operatorname{Re}} u\le a+2$, with ordinary planar area. The holomorphic factor is one at $q_1=u$, proving the equation by the Cauchy kernel identity. Its product with the first factor is bounded in modulus by $C/|q_1-u|$ for $|{\operatorname{Im}}(q_1-u)|\le1$, and by $C_a/|{\operatorname{Im}}(q_1-u)|^2$ elsewhere. The resulting integrals are bounded uniformly in $q_1$. This also permits integration in the holomorphic parameter.

Now $Y=\chi G-\mathrm e^{-q_1}V$ is bounded and holomorphic, taking the first term to be zero below the support of $\chi$. The holomorphic function $\mathrm e^{q_1}(1-FY)$ is bounded since

$$
\mathrm e^{q_1}(1-FY)=\mathrm e^{q_1}(1-\chi)+F V .
$$

 Consequently $1\in(\mathrm e^{-q_1},F)$. Interchange the two variables and multiply the resulting identities to get $1\in(\mathrm e^{-q_1-q_2},F)$. This proves the converse for [Criterion 29.1.1](#criterion-one-prescribed-generator). $\square$

The same proof works on countably many disjoint copies of the domain whenever the starting solution bounds are uniform.

<a id="subsection-inner-functions-in-the-bidisk-test-a-finite-sequence-of-separated-directions"></a>

### (viii) A finite sequence of separated directions

Fix $m\ge2$, and set $v_*=(0,1,0,\ldots,0)\in\mathbb C^m$. Let $v$ be a Lipschitz map from the plane or a flat two-torus to the unit sphere of $\mathbb C^m$. There are unit vector maps

<a id="equation-inner-functions-in-the-bidisk-test-a-finite-sequence-of-separated-directions"></a>

$$
v=v_0,v_1,\ldots,v_l=v_*,\qquad
       |\langle v_{j-1}(y),v_j(y)\rangle|\le1/4\quad\text{for all }y .
\tag{29.1.11}
$$

 Here the pairing is Hermitian. The length is bounded in terms of $m$ alone. The Lipschitz constants are at most $C_m(1+\operatorname{Lip}v)$. Use a torus with coordinates of period $2\pi$.

**Proof.** First construct a homotopy to $v_*$ with a common Lipschitz bound in time. Triangulate by a square grid with diagonals, with mesh comparable to $c/(1+\operatorname{Lip}v)$ for a sufficiently small absolute $c>0$, choosing a periodic grid on the torus. Round the values at vertices to a fixed finite $1/100$-net on the sphere. Interpolate affinely on the triangles and normalize. The resulting map $\tilde v$ is within $1/10$ of $v$, and its spatial Lipschitz constant is bounded as claimed.

The range of $\tilde v$ is in a fixed finite union of real linear subspaces of dimension at most three, spanned by triples from the net. Since $2m\ge4$, choose a fixed unit vector $e$ outside this union and different from $-v_*$. Normalized straight segments from $v$ to $\tilde v$, then to $e$, and finally to $v_*$, give the homotopy. All the unnormalized segments stay a positive distance from zero, with a bound depending only on the net and $e$.

Subdivide in time so that consecutive maps $W_j,W_{j+1}$ differ by at most $1/4$. Starting with a constant unit vector orthogonal to $W_{\rm last}=v_*$, project backwards onto $W_j^\perp$ and normalize, obtaining $D_j$. Each projection before normalization has length at least $\sqrt{1-1/16}$. Thus the spatial bounds persist. Insert $D_j$ between $W_j$ and $W_{j+1}$. This gives [(29.1.11)](#equation-inner-functions-in-the-bidisk-test-a-finite-sequence-of-separated-directions). $\square$

<a id="subsection-inner-functions-in-the-bidisk-test-one-step-on-the-imaginary-plane"></a>

### (ix) One step on the imaginary plane

Begin with $B$ from [(29.1.3)](#equation-inner-functions-in-the-bidisk-test-very-slow-variation-at-infinity) and use [(29.1.11)](#equation-inner-functions-in-the-bidisk-test-a-finite-sequence-of-separated-directions) on $v(y)=B(iy)/|B(iy)|$, which is Lipschitz by [(29.1.3)](#equation-inner-functions-in-the-bidisk-test-very-slow-variation-at-infinity) and [(29.1.6)](#equation-inner-functions-in-the-bidisk-test-why-arbitrary-rates-of-growth-are-2). Take $\omega(R)=1+\log(1+R)$ here. We will make finitely many additions, each tending to zero under large positive dilations.

Suppose the current entire row $H$ has positive lower and finite upper bounds on $\mathbb H^2$, has bounded first derivatives there, and satisfies $|H(q)|\le C\exp(C\sum|{\operatorname{Re}} q_i|)$ everywhere. On the imaginary plane suppose $H(iy)/|H(iy)|$ is within $1/40$ of a unimodular multiple of $v_{j-1}(y)$. For the first step this holds with error zero.

**Approximating the next direction.** There is an entire $A_j$ with

$$
|A_j(iy)-v_j(y)|<1/200,\quad
   |A_j(q)|+|\nabla A_j(q)|\le C_j\exp(C_j\textstyle\sum|{\operatorname{Re}} q_i|).
$$

 Use the last integral in [§29.1(v)](#subsection-inner-functions-in-the-bidisk-test-smoothing-on-the-imaginary-plane) with $v_j(t)$ in place of $G(a{\bf1}+it)$ and the kernel $D K(D\,\cdot)$ for sufficiently large $D$. The error on the plane is bounded by the Lipschitz constant times $C/D$, and the derivative bound follows from Cauchy's estimate.

Choose $M\ge 1000(1+{\left\|H\right\|_{\infty}})$. For a sufficiently large $N$, replace $H$ by

<a id="equation-inner-functions-in-the-bidisk-test-one-step-on-the-imaginary-plane"></a>

$$
H_+(q)=H(q)+ M E_{(N,N)}(q) A_j(q).
\tag{29.1.12}
$$

 On the imaginary plane the new normalized row is within $1/40$ of the corresponding phase times $v_j$. Indeed after removing that phase and dividing by $M$, the error is less than $1/200+1/1000$, and normalization at most doubles this error.

By [(29.1.11)](#equation-inner-functions-in-the-bidisk-test-a-finite-sequence-of-separated-directions) the unit vectors of $H,A_j$ have absolute inner product less than $1/2$ on the plane. Thus

$$
|H(iy)+s A_j(iy)|\ge |H(iy)|/2\qquad(s\in{\mathbb C}),
$$

 by orthogonal projection. This holds irrespective of the phase in [(29.1.12)](#equation-inner-functions-in-the-bidisk-test-one-step-on-the-imaginary-plane).

<a id="subsection-inner-functions-in-the-bidisk-test-the-region-close-to-the-imaginary-plane"></a>

### (x) The region close to the imaginary plane

Put $x={\operatorname{Re}} q_1+{\operatorname{Re}} q_2$. On $0\le x\le a_j$ for sufficiently small $a_j>0$, compare $H,A_j$ at $q$ with their values at $i{\operatorname{Im}} q$, leaving the entire scalar $M E_{(N,N)}(q)$ unchanged. Its modulus is at most $M$, so the derivative bounds and the last estimate in [§29.1(ix)](#subsection-inner-functions-in-the-bidisk-test-one-step-on-the-imaginary-plane) give

$$
|H_+(q)|\ge\tfrac14\inf_{\mathbb H^2}|H| .
$$

 Here $a_j$ is chosen before $N$. For $x\ge a_j$, the added term has length at most $M C_j\exp(-(N-C_j)x)$, which is smaller than half the old lower bound for large $N$. The new row has all the regularity assumed for the next step. The added term tends to zero locally uniformly under $q\mapsto L_k q$.

Repeat through [(29.1.11)](#equation-inner-functions-in-the-bidisk-test-a-finite-sequence-of-separated-directions), writing $H$ for the final row. Its normalized direction on the imaginary plane is within $1/40$ of the line of $v_*$. In particular there are $a,d>0$ with

<a id="equation-inner-functions-in-the-bidisk-test-the-region-close-to-the-imaginary"></a>

$$
|H_2(q)|\ge d,\qquad |H_1(q)|\le |H_2(q)|/4
                                  \qquad(0\le x\le a),
\tag{29.1.13}
$$

 by uniform continuity and the lower bound.

**The last change.** Take small $c>0$, then large $L$, and put $p_i(q)=c H_i(q/L)$. Use [(29.1.9)](#equation-inner-functions-in-the-bidisk-test-reflection-gives-modulus-one-2) with exponent $\lambda_i$ for each entry. By increasing $L$ the exponential rate can be made at most $1/4$. On $x\le aL$ we have

$$
\begin{aligned}
 |E_{\lambda_1}+p_1|+|E_{\lambda_2}+p_2|
 &\ge |E_{\lambda_1}|-|p_1|+|p_2|-|E_{\lambda_2}|\\
 &\ge 3cd/4
 \end{aligned}
$$

 because the second exponential is no larger in modulus than the first. On $x>aL$ the vector of exponentials has length at most $\sqrt m\,\mathrm e^{-aL}$, so it cannot cancel $cH(q/L)$ for large $L$. This proves the desired lower bound for $U$ by [(29.1.8)](#equation-inner-functions-in-the-bidisk-test-reflection-gives-modulus-one). Equation [(29.1.1)](#equation-inner-functions-in-the-bidisk-test-the-statements-with-fixed-row-length) holds with $R_k=L L_k$ and this $c$.

<a id="subsection-inner-functions-in-the-bidisk-test-the-phases-can-be-almost-linear"></a>

### (xi) The phases can be almost linear

On the imaginary plane, [(29.1.9)](#equation-inner-functions-in-the-bidisk-test-reflection-gives-modulus-one-2) becomes

$$
U_i(iy)=\mathrm e^{-i\lambda_i\cdot y}
               \frac{1+\mathrm e^{i\lambda_i\cdot y} p_i(iy)}
                    {\overline{1+\mathrm e^{i\lambda_i\cdot y} p_i(iy)}}.
$$

 Choose

$$
\theta_i(y)=2{\operatorname{Im}}\log(1+\mathrm e^{i\lambda_i\cdot y}p_i(iy)),
$$

 using the logarithm near 1. The function and its first derivatives are uniformly small for small $c$, since $H,\nabla H$ are bounded on the half-planes. Thus [(29.1.2)](#equation-inner-functions-in-the-bidisk-test-the-statements-with-fixed-row-length-2) and [(29.1.10)](#equation-inner-functions-in-the-bidisk-test-reflection-gives-modulus-one-3) hold with the requested tolerance. This works also for [Criterion 29.1.1](#criterion-one-prescribed-generator) with $p_i=b B_i$.

**A neighborhood of the boundary.** The numerators and denominators of [(29.1.9)](#equation-inner-functions-in-the-bidisk-test-reflection-gives-modulus-one-2) are bounded on ${\operatorname{Re}} q_j>-1$. For $p_i=c H_i(q/L)$, boundedness there follows from the construction: the initial convolution has the bound on the shifted half-planes by its first integral when the real parts exceed $-a$ in the notation of [§29.1(v)](#subsection-inner-functions-in-the-bidisk-test-smoothing-on-the-imaginary-plane), and each term in [(29.1.12)](#equation-inner-functions-in-the-bidisk-test-one-step-on-the-imaginary-plane) has bounded modulus when the real parts are bounded below. The latter follows by absorbing its exponential growth in the positive directions into $E_{(N,N)}$. For the reflected terms use the entire growth estimate as in [(29.1.8)](#equation-inner-functions-in-the-bidisk-test-reflection-gives-modulus-one). Cauchy's estimate and [(29.1.8)](#equation-inner-functions-in-the-bidisk-test-reflection-gives-modulus-one) then keep the denominators away from zero on a smaller such neighborhood. The same argument applies to the functions in [Criterion 29.1.1](#criterion-one-prescribed-generator).

**Two independent phases.** For the displayed exponent vectors in [§29.1(i)](#subsection-inner-functions-in-the-bidisk-test-the-statements-with-fixed-row-length) put $T y= (\lambda_1\cdot y,\lambda_2\cdot y)$. The map $y\mapsto -Ty+(\theta_1(y),\theta_2(y))$ is a real analytic diffeomorphism of the plane for small enough errors. Indeed the equation prescribing its value has a unique solution by the contraction mapping theorem applied after multiplication by $T^{-1}$, and the derivative is invertible everywhere. Both the map and its inverse are Lipschitz. This completes the proof of [Theorem 29.1.4](#theorem-inner-substitutions-for-a-normalized-row). $\square$

<a id="subsection-inner-functions-in-the-bidisk-test-quantitative-choice-of-the-two-lists"></a>

### (xii) Quantitative choice of the two lists

<a id="theorem-quantitative-choice-of-the-two-lists"></a>

#### Theorem 29.1.5.

 Fix $m\ge2,\ 0<\delta\le1,\ 0<\eta<1/10$. Suppose $F$ is a polynomial row of length $m$, degree at most $n\ge1$ in each variable and $\delta\le|F|\le1$ on the bidisk. Take

$$
\lambda_1=(1,1),\qquad\lambda_2=(2,3),\qquad
                       \lambda_j=(1,1)\quad(j\ge3).
$$

 There are $n\le N\le C n$, a number $c>0$, and a row $U$ of rational inner functions with no poles on $\overline{\mathbb D}^2$ such that

<a id="equation-inner-functions-in-the-bidisk-test-quantitative-choice-of-the-two-lists"></a>

$$
\begin{aligned}
    &\inf_{\mathbb D^2}|U|\ge c_*,\qquad
       {\left\|U_i-z^{N\lambda_{i,1}}w^{N\lambda_{i,2}}\right\|_{\infty}}<\eta,\\
    &U-cF\in z^n w^n\mathcal A^m,\qquad
           C^{-1}M(F)\le M(U)\le C M(F).
 \end{aligned}
\tag{29.1.14}
$$

 Here $C,c_*,c$ can be chosen in terms of $m,\delta,\eta$ alone. In reduced or unreduced form each numerator and denominator has degrees at most $3N$ in each variable. On $\mathbb T^2$, using real angle coordinates $y$, the phases have the form

<a id="equation-inner-functions-in-the-bidisk-test-quantitative-choice-of-the-two-lists-2"></a>

$$
N\lambda_i\cdot y+\theta_i(y),\qquad
        \sup_y(|\theta_i(y)|+N^{-1}|\nabla\theta_i(y)|)<\eta .
\tag{29.1.15}
$$

 The first two give a covering of the torus with $N^2$ sheets.

**Equivalence in [Criterion 29.1.3](#criterion-rational-functions).** Thus a uniform bound for the indicated rational inner rows at every positive lower bound gives the full estimate for each row length. Polynomial data suffice by dilation, polynomial approximation and normal families. Conversely the full uniform estimate includes these data. Qualitative solvability for *each* rational row in [(29.1.14)](#equation-inner-functions-in-the-bidisk-test-quantitative-choice-of-the-two-lists) follows already from the bidisk algebra. The issue for [Criterion 29.1.3](#criterion-rational-functions) is uniformity in the degree. For the equivalence of qualitative and uniform corona solvability see [§28.9(i)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-two-families-of-averages-suffice).

<a id="subsection-inner-functions-in-the-bidisk-test-preserving-the-initial-coefficients"></a>

### (xiii) Preserving the initial coefficients

Use [(29.1.11)](#equation-inner-functions-in-the-bidisk-test-a-finite-sequence-of-separated-directions) on the angle torus for $F/|F|$. By the circle Bernstein inequality the Lipschitz constant is at most $C_m n/\delta$. All the directions in [(29.1.11)](#equation-inner-functions-in-the-bidisk-test-a-finite-sequence-of-separated-directions) have Lipschitz bounds $C(m,\delta)n$. Approximate each $v_j$, $j\ge1$, to within $1/200$ by a vector Laurent polynomial $A_j$ with frequencies at most $C(m,\delta)n$ in absolute value in each variable. One can convolve in each variable with the square of the Fejér kernel of order $D$, normalized to integral one. Its first absolute moment is $O(1/D)$ since its size at angle $t\in[-\pi,\pi]$ is $O(D/(1+D|t|)^4)$. Take $D$ a sufficiently large constant times $n$.

Starting with $H=F$, repeat the boundary construction of [§29.1(ix)](#subsection-inner-functions-in-the-bidisk-test-one-step-on-the-imaginary-plane) with

<a id="equation-inner-functions-in-the-bidisk-test-preserving-the-initial-coefficients"></a>

$$
H_+=H+M(zw)^J A_j(z,w) .
\tag{29.1.16}
$$

 Fix $M$ as there using an upper bound on the current norm. The integer $J$ will be a sufficiently large constant times $n$. All constants in this construction can depend on the step, since the number of steps is bounded in terms of $m$. On $\mathbb T^2$ the direction estimate and the lower bound for $H+s A_j$ are exactly those in [§29.1(ix)](#subsection-inner-functions-in-the-bidisk-test-one-step-on-the-imaginary-plane).

**Checking the interior.** Suppose the old row has lower bound $d>0$, upper bound $B$ and degree at most $B'n$. Choose $J_0\le C n$ so that $(zw)^{J_0}A_j$ is polynomial. Call this polynomial $T$. It has degree at most $C n$ and norm at most two. In the region

$$
\rho=(1-|z|)+(1-|w|)\le a/n
$$

 compare $H,T$ with their values at the radial projections to the torus. The errors are at most $C a$ by Bernstein and the maximum principle on the derivatives. Keeping $s=M(zw)^{J-J_0}$ fixed in $H+s T$, we get $|H_+|\ge d/4$ there for small fixed $a>0$. On the rest the new term has norm at most $2M\exp(-(J-J_0)a/n)$. Choose $J-J_0\ge n$ so this is at most $d/2$, still with $J\le C n$. The addition is divisible by $z^n w^n$.

<a id="subsection-inner-functions-in-the-bidisk-test-making-every-entry-inner"></a>

### (xiv) Making every entry inner

After [(29.1.16)](#equation-inner-functions-in-the-bidisk-test-preserving-the-initial-coefficients) we have a polynomial row $H$ with common bounds $0<d_0\le |H|\le B_0$, degrees at most $C n$, and $H-F\in z^n w^n\mathcal A^m$. Its final direction and Bernstein give, for fixed $d,a>0$,

$$
|H_2|\ge d,\qquad |H_1|\le |H_2|/4\quad
                         \text{when }\rho\le a/n .
$$

 Take $p_i=c H_i$ for small fixed $c>0$ and put

<a id="equation-inner-functions-in-the-bidisk-test-making-every-entry-inner"></a>

$$
T_i=z^{N\lambda_{i,1}} w^{N\lambda_{i,2}},\qquad
            U_i=\frac{T_i+p_i}{1+T_i\overline{p_i}}
                         \quad\text{on }\mathbb T^2 .
\tag{29.1.17}
$$

 Choose $N$ sufficiently large compared with $n$, still at most a constant times $n$, so that every $T_i\overline{p_i}$ is the trace of a polynomial divisible by $z^n w^n$. It is this polynomial that is used in the denominator inside the bidisk. Its norm is at most $c B_0$. Taking $c B_0<1/4$ gives rational inner functions with the asserted degrees and divisibility.

On the region $\rho\le a/n$ use $|T_1|\ge |T_2|$ as in [§29.1(x)](#subsection-inner-functions-in-the-bidisk-test-the-region-close-to-the-imaginary-plane) to bound the sum of the first two numerator moduli below by $3cd/4$. Outside this region the vector of monomials has length at most $\sqrt m\,\mathrm e^{-Na/n}$. Choose $N$ large enough to make this less than $cd_0/2$.

Equation [(29.1.10)](#equation-inner-functions-in-the-bidisk-test-reflection-gives-modulus-one-3) applies with $b=cB_0$. As in [(29.1.2)](#equation-inner-functions-in-the-bidisk-test-the-statements-with-fixed-row-length-2), the error in the phase is $2{\operatorname{Im}}\log(1+\overline{T_i}p_i)$. Its size is $O(c)$, and its first derivatives are $O(cN)$ by Bernstein. Small $c$ gives [(29.1.15)](#equation-inner-functions-in-the-bidisk-test-quantitative-choice-of-the-two-lists-2), with errors as small as needed for the contraction argument in [§29.1(xi)](#subsection-inner-functions-in-the-bidisk-test-the-phases-can-be-almost-linear) after division by $N$. The lifted map of angle planes is a diffeomorphism. Translations by periods are carried to translations by $N$ times the matrix of the two exponent rows, of determinant $N^2$, giving the asserted sheet count by the index of sublattices.

<a id="subsection-inner-functions-in-the-bidisk-test-comparing-the-costs-in-both-directions"></a>

### (xv) Comparing the costs in both directions

We use a consequence of the power estimates in [§23.7(i)](trees-cuts-and-variation.md#subsection-oscillation-rational-ratios-and-chord-estimates-a-bound-that-counts-changes-of-direction) and [§23.7(x)](trees-cuts-and-variation.md#subsection-oscillation-rational-ratios-and-chord-estimates-an-estimate-by-variation-on-chords). For a bounded holomorphic row $A_0$ with fixed positive lower bound, fixed upper bound and ${\left\|\partial_z A_0\right\|_{\infty}}\le K n$, there is a column $V$ with

<a id="equation-inner-functions-in-the-bidisk-test-comparing-the-costs-in-both-directions"></a>

$$
A_0 V=z^n,\qquad {\left\|V\right\|_{\infty}}\le C_K .
\tag{29.1.18}
$$

 The constant also depends on the row bounds and the number of entries. This is [(23.7.12)](trees-cuts-and-variation.md#equation-oscillation-rational-ratios-and-chord-estimates-a-power-with-a-small-exponent) there. The proof solves on caps of radius comparable to $1/n$ using the disk theorem in $w$, lifts a power of order $C n$, and uses a bounded number of the scale steps [(10.1.2)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-2), [(10.1.10)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm) to reduce the exponent to $n$.

Both $A_0=cF$ and $A_0=U$ meet these hypotheses with the chosen constants. For $U$ use Bernstein on the numerators and denominators in [(29.1.17)](#equation-inner-functions-in-the-bidisk-test-making-every-entry-inner) and the lower bound on the denominators. Write $B_0$ for the other row in this comparison. Both have finite solution cost by the bidisk algebra. Given $B_0Y=1$, the function

$$
h=\frac{(B_0-A_0)Y}{z^n}
$$

 is bounded analytic with norm at most $C{\left\|Y\right\|_{\infty}}$, by the divisibility in [(29.1.14)](#equation-inner-functions-in-the-bidisk-test-quantitative-choice-of-the-two-lists) and the disk monomial estimate. Consequently $A_0(Y+Vh)=1$. Taking the infimum in both orders proves [(29.1.14)](#equation-inner-functions-in-the-bidisk-test-quantitative-choice-of-the-two-lists), since $M(cF)=M(F)/c$. $\square$

**A proof of sufficiency independent of [(29.1.18)](#equation-inner-functions-in-the-bidisk-test-comparing-the-costs-in-both-directions).** For a fixed $F$ let the frequency parameters of the construction tend to infinity successively, keeping the same lower bounds. At each step choose $J-J_0$ also larger than an arbitrarily prescribed integer $k$, and do the same for the final monomial after allowing for the new degrees. This yields $U-cF$ divisible by $z^k w^k$, with a common norm bound. Any uniform estimate on these rational inner rows, with no reference to the initial degree $n$, passes to $F$ by normal families. The comparison at degrees of the same order uses [(29.1.18)](#equation-inner-functions-in-the-bidisk-test-comparing-the-costs-in-both-directions).

A proof of a uniform corona estimate for the rows in [(29.1.17)](#equation-inner-functions-in-the-bidisk-test-making-every-entry-inner) or qualitative solvability in [Theorem 29.1.4](#theorem-inner-substitutions-for-a-normalized-row) would settle the corresponding bidisk question. None of the constructions gives that estimate.

<a id="section-commuting-inner-operators"></a>

## 29.2. Commuting inner operators

Commuting operator polynomials, unitary on the circle, can have uniformly bounded commuting inverses at each point and force large Hardy solution norms on a polynomial target. The construction here uses an infinite-dimensional space.

The disk test in [§29.10(xii)](#subsection-operator-products-and-pencils-one-disk-parameter-and-two-linear-pencils) uses functions of the two commuting pencils

$$
X(t)=U(I-P+tP),\qquad Y(t)=(P+t(I-P))U^* ,
$$

 where $U$ is unitary and $P$ is an orthogonal projection. For two rational inner generators regular on the closed bidisk, the substituted functions commute, are unitary on the circle and have uniformly bounded commuting Bézout coefficients at each point of the disk, assuming a fixed corona lower bound. This follows by the annulus argument in that section. We test the sufficiency of these properties in general.

<a id="theorem-commuting-inner-operators"></a>

#### Theorem 29.2.1.

 There is an absolute $C$ such that for every $n\ge2$ one can find a separable infinite dimensional Hilbert space $H$ and operator polynomials $S,T$ on $H$ such that

- $S,T$ commute pointwise and are unitary on ${\mathbb T}$.

- At every $t\in{\overline{\mathbb D}}$ there are $D,E$ with ${\left\|D\right\|},{\left\|E\right\|}\le C$ and $S D+T E=I$, with all four operators commuting at that $t$.

- For some unit polynomial $h$ in $H^2({\mathbb D};H)$, every analytic $H^2$ solution satisfies

  $$
  Sx+Ty=h\quad\Longrightarrow\quad
               \left\|(x,y)\right\|_{H^2}\ge c\log n
  $$

   with $c>0$ absolute. Analytic solutions do exist.

Thus the scalar functional calculus and the finite matrices in the bidisk test warrant separate attention. The theorem gives no counterexample for the bidisk.

<a id="subsection-commuting-inner-operators-a-finite-dimensional-loss"></a>

### (i) A finite dimensional loss

We recall the example of [§34.5(i)](operator-ideals-and-matrix-errors.md#subsection-derivative-and-distance-tests-on-matrices-two-lower-bounds-can-still-lose-a-logarithm), including its estimates. All norms on matrices are Euclidean operator norms. Use the $n$-square matrices

$$
M_{ij}=\begin{cases}1/(j-i)& j>i,\\0& j\le i,\end{cases}
\quad D_0(t)=\operatorname{diag}(t^{2^j})_{j=1}^n,\quad
            G=D_0 M D_0 .
$$

 Take triangular factorizations $I+M^*M=R^*R,\ I+MM^*=L L^*$ with $R$ upper and $L$ lower triangular, and put

$$
W=D_0^{-1} R D_0,\qquad V=D_0 L D_0^{-1},\qquad
 A=\binom{I}{G} W^{-1},\qquad B=V^{-1}\begin{pmatrix}-G&I\end{pmatrix}.
$$

 The conjugates $W,V$ and their inverses are polynomial, by triangularity. On the circle $W^*W=I+G^*G,\ VV^*=I+GG^*$, so $A^*A=B B^*=I$ there. Throughout the plane $B A=0$, $\operatorname{ran}A=\ker B$ and $A$ has polynomial left inverse $(W,0)$. We check in [§29.2(ii)](#subsection-commuting-inner-operators-estimating-a-variance) that

<a id="equation-commuting-inner-operators-a-finite-dimensional-loss"></a>

$$
A^* A\ge cI,\qquad B B^*\ge c I
                              \qquad(t\in{\overline{\mathbb D}})
\tag{29.2.1}
$$

 with an absolute $c>0$.

**Cost.** Choose $|v|=1$ with $|L v|={\left\|L\right\|}$ and set $h_0=D_0 v$. The equation $B(x,y)^{\mathsf T}=h_0$ gives $y-Gx=D_0 L v$. On the circle multiply by $D_0^*$ and average. Since $M D_0 x$ has zero mean,

<a id="equation-commuting-inner-operators-a-finite-dimensional-loss-2"></a>

$$
\left\|y\right\|_{H^2}\ge |Lv|=\sqrt{1+\left\|M\right\|^2}\ge c'\log n.
\tag{29.2.2}
$$

 Test $M$ on a normalized constant vector and use its first half of rows for the last inequality.

<a id="subsection-commuting-inner-operators-estimating-a-variance"></a>

### (ii) Estimating a variance

Let $\omega_t$ be harmonic measure at $t\in{\mathbb D}$. Both $G$ and $G^{\mathsf T}$ satisfy

<a id="equation-commuting-inner-operators-estimating-a-variance"></a>

$$
\int_{\mathbb T} |(G(\xi)-G(t))v|^2{\,d}\omega_t(\xi)
                               \le C |v|^2 .
\tag{29.2.3}
$$

 Here and throughout the proof absolute constants may change.

Put $r=|t|$ and split the indices into low and high according as $2^j(1-r)\le1$ or $>1$. The off-diagonal blocks of $M$ have bounded norm. The nonzero one, ordered outwards from the split, has entries $1/(a+b+1)$ for $a,b\ge0$. The Schur test with weights $(a+1)^{-1/2}$ applies by summing separately over $b\le a$ and $b>a$. The off-diagonal terms therefore satisfy [(29.2.3)](#equation-commuting-inner-operators-estimating-a-variance).

On the low block replace each $D_0$ in turn. The square of the Hilbert–Schmidt norm of the difference is bounded by $C\sum_{j\ {\rm low}}|\xi^{2^j}-t^{2^j}|^2$, using bounded row and column lengths of $M$. Its mean is at most $C (1-r)\sum_{j\ {\rm low}}2^j\le C'$. On the high block the variance is bounded by the second moment. The left $D_0(\xi)$ drops out. The matrix in the resulting quadratic form has entries bounded by $C r^{|2^i-2^j|}$ by the column bounds and harmonic averaging. Its absolute row and column sums are bounded. Indeed off the diagonal the larger index, say $i$, gives the bound $C\exp(-2^{i-1}(1-r))$, summable even with multiplicity $i-k$ where $k$ is the number of low indices. These arguments include the transpose.

By harmonic majorization of $|Wv|^2$ and [(29.2.3)](#equation-commuting-inner-operators-estimating-a-variance),

$$
|W(t)v|^2\le (1+C)|v|^2+|G(t)v|^2 .
$$

 Applying the transpose estimate to the adjoint on conjugated vectors gives $|V(t)^*v|^2\le (1+C)|v|^2+|G(t)^*v|^2$. These inequalities give [(29.2.1)](#equation-commuting-inner-operators-a-finite-dimensional-loss) by change of vector.

<a id="subsection-commuting-inner-operators-two-square-inner-blocks"></a>

### (iii) Two square inner blocks

Write $A=(A_1,A_2)^{\mathsf T}$ in block column notation and $B=(B_1,B_2)$. Fix $J>\deg A$. Use the matrix polynomials whose boundary values are

$$
C_i(t)=t^J A_i(t)^*\qquad(t\in{\mathbb T}).
$$

 Thus $\left(\begin{smallmatrix}B_1&B_2\\ C_1&C_2\end{smallmatrix}\right)$ is unitary on the circle, by the orthogonality in [§29.2(i)](#subsection-commuting-inner-operators-a-finite-dimensional-loss). Put $K=\mathbb C^{3n}$, and on $K$ set

$$
\Theta=
 \begin{pmatrix}
  B_1&t^J B_2&0\\ C_1&t^J C_2&0\\ 0&0&I
 \end{pmatrix},\qquad
 \Phi=
 \begin{pmatrix}
  B_2&0&t^J B_1\\ 0&I&0\\ C_2&0&t^J C_1
 \end{pmatrix}.
$$

 Each is unitary on the circle and contractive in the disk. At each point of ${\overline{\mathbb D}}$ the row $\mathcal B=(\Theta,\Phi)$ has a right inverse of absolute bounded norm. Indeed use the two first inputs in the respective triples for $B_1,B_2$ to obtain the first output by [(29.2.1)](#equation-commuting-inner-operators-a-finite-dimensional-loss), and use the two identity blocks to correct the other outputs.

For inputs $(a,b,c)$, $(d,e,f)$, its first output is

$$
B\binom{a+t^J f}{d+t^J b}.
$$

 Thus with $h_K=(h_0,0,0)$ any $H^2$ solution for $h_K$ has norm at least $c\log n$, by [(29.2.2)](#equation-commuting-inner-operators-a-finite-dimensional-loss-2) and the norm bound $\sqrt2$ for the map to the displayed column. The row does have a polynomial right inverse. Use the polynomial solution from $B_2^{-1}=V$ for its first output, then the identity blocks.

<a id="subsection-commuting-inner-operators-a-uniformly-conditioned-kernel"></a>

### (iv) A uniformly conditioned kernel

We construct square inner polynomials $\Psi,\Xi$ on $K$ with

<a id="equation-commuting-inner-operators-a-uniformly-conditioned-kernel"></a>

$$
\Theta\Psi=\Phi\Xi=:\Omega,\qquad
    \mathcal J=\binom{\Psi}{-\Xi},\qquad
 \operatorname{ran}\mathcal J=\ker\mathcal B,\qquad
                    \mathcal J^*\mathcal J\ge c I
\tag{29.2.4}
$$

 throughout the closed disk.

First parametrize the kernel by $v\in\mathbb C^n,\ y=(f,b)\in\mathbb C^{2n}$ using the polynomial matrix $N:(v,y)\mapsto (a,b,c,d,e,f)$ given by

$$
\binom a d=Av-t^J y,\qquad
        c=-C_2 d-t^J C_1 f,\qquad e=-C_1 a-t^J C_2 b .
$$

 This is onto the kernel at each point. It satisfies $c_0 I\le N^*N\le C_0 I$ by [(29.2.1)](#equation-commuting-inner-operators-a-finite-dimensional-loss), since $y$ is read directly and $Av$ is then recovered with bounded norm. It has a polynomial left inverse $Q$ by the formula in [§29.2(i)](#subsection-commuting-inner-operators-a-finite-dimensional-loss).

**Normalizing.** In $H^2(K\oplus K)$ the space $\mathcal W=N H^2(K)$ is closed by the lower bound, and invariant under the shift $t$. Choose an orthonormal basis of $\mathcal W\ominus t\mathcal W$ as the columns of $Z$. There are $\dim K$ columns by the isomorphism induced by $N$ on shift quotients. All their nonnegative shifts form an orthonormal basis of $\mathcal W$, by telescoping and $\bigcap_j t^j\mathcal W=0$. Thus $Z^*Z=I$ a.e. by taking Fourier coefficients on the circle. In particular $Z$ is bounded analytic. Multiplication by $Z$ is unitary onto $\mathcal W$.

<a id="subsection-commuting-inner-operators-polynomiality-and-the-lower-bound"></a>

### (v) Polynomiality and the lower bound

Write $N=Z R_0$, column by column, with $R_0$ analytic in $H^2$. Then $R_0=Z^*N$ on the circle and ${\left\|R_0\right\|_{\infty}}\le\sqrt{C_0}$. Also $Z=N Q Z$ by membership in $\mathcal W$. Hence $R_0 Q Z=I$, first on the circle and therefore inside. It follows that $R_0$ is invertible there and

$$
|Z(t)x|\ge \sqrt{c_0/C_0}\,|x| .
$$

 On the circle the kernel projection is $Z Z^*=I-\mathcal B^*\mathcal B/2$. Consequently

$$
Z^*=R_0 Q (I-\mathcal B^*\mathcal B/2)
$$

 has only finitely many negative Fourier indices. This proves that $Z$ is polynomial. Set $\mathcal J=\sqrt2\,Z$. On the circle the two block components of $Z$ have equal Gram matrices, since $\mathcal B Z=0$ and the two input blocks of $\mathcal B$ are unitary. Each Gram matrix is $I/2$. Thus [(29.2.4)](#equation-commuting-inner-operators-a-uniformly-conditioned-kernel) holds with square inner polynomials, by continuity and dimension.

<a id="subsection-commuting-inner-operators-commuting-shifts"></a>

### (vi) Commuting shifts

Set $H=\ell^2(\mathbb Z^2;K)$. Let $S,T$ shift forward by $(1,0),(0,1)$, respectively. The weights are identities except on the following edges, indexed by their endpoints.

$$
\begin{array}{c|cc}
 &\text{endpoint}&\text{weight}\\ \hline
 S &(0,j),\ j\ge0&\Theta\\
 S &(0,j),\ j<0 &\Xi\\
 T &(i,0),\ i\ge0&\Phi\\
 T &(i,0),\ i<0 &\Psi
 \end{array}
$$

 The square ending at $(0,0)$ commutes by [(29.2.4)](#equation-commuting-inner-operators-a-uniformly-conditioned-kernel), and every other square commutes directly. Both shifts are operator polynomials and unitary on the circle.

<a id="subsection-commuting-inner-operators-pointwise-division"></a>

### (vii) Pointwise division

Fix $0<|t|\le1$. All four weights are invertible, since a square inner polynomial has determinant a unimodular multiple of a power of $t$ by scalar reflection. Use the block diagonal operator $\mathcal L$ with entries

$$
L_{ij}=\begin{cases}
     I&i,j\ge0,\\
     \Theta&i<0,\ j\ge0,\\
     \Phi&i\ge0,\ j<0,\\
     \Omega&i,j<0 .
    \end{cases}
$$

 Conjugating by $\mathcal L$, that is, passing to $\mathcal L S\mathcal L^{-1},\mathcal L T\mathcal L^{-1}$, gives the two unweighted shifts by [(29.2.4)](#equation-commuting-inner-operators-a-uniformly-conditioned-kernel).

Choose $\Theta X_0+\Phi Y_0=I$ with ${\left\|X_0\right\|},{\left\|Y_0\right\|}\le C$ by [§29.2(iii)](#subsection-commuting-inner-operators-two-square-inner-blocks). Put $P_0=\Theta X_0,\ Q_0=\Phi Y_0=I-P_0$. In the unweighted representation use the two backward shifts with constant weights $P_0,Q_0$ as Bézout coefficients. They commute with both shifts and with each other. Conjugate back to get $D,E$, with weights on the edges starting at $(i,j)$

$$
L_{i-1,j}^{-1} P_0 L_{ij},\qquad L_{i,j-1}^{-1} Q_0 L_{ij}.
$$

 We check that these remain bounded uniformly in $n,t$.

For $D$ on the upper half $j\ge0$ the possibilities are $P_0,X_0,X_0\Theta$. On the lower half, first observe that

$$
\Theta X_0\Phi=\Phi (I-Y_0\Phi).
$$

 By [(29.2.4)](#equation-commuting-inner-operators-a-uniformly-conditioned-kernel) there is a matrix $Z_0$ with $\Psi Z_0=X_0\Phi,\ \Xi Z_0=I-Y_0\Phi$, and ${\left\|Z_0\right\|}\le C'$. The three possibilities are therefore $I-Y_0\Phi,\ Z_0,\ Z_0\Xi$, using $\Omega=\Theta\Psi=\Phi\Xi$. This gives the desired bound. For $E$ exchange the coordinates and $\Theta,\Phi$, $\Psi,\Xi$, $X_0,Y_0$.

<a id="subsection-commuting-inner-operators-the-singular-parameter"></a>

### (viii) The singular parameter

At $t=0$ take limits along a sequence of nonzero parameters tending to zero. Each of the two backward shifts uses a fixed finite list of bounded matrices on the same regions of the lattice. For each $n$ extract a common subsequence on which all these matrices converge. The backward shifts converge in operator norm since each weight is used on disjoint input and output copies. The commutations and the identity $S D+T E=I$ therefore pass to zero.

In fact commuting coefficients can be taken analytic, with bounds allowed to depend on $n$. Choose the polynomial $X_0,Y_0$ in [§29.2(iii)](#subsection-commuting-inner-operators-two-square-inner-blocks). In the formula for $Z_0$ in [§29.2(vi)](#subsection-commuting-inner-operators-commuting-shifts) the inverse of $\Psi$ is Laurent polynomial by its determinant. The same argument gives boundedness at zero for this fixed $n$, which removes the possible pole. The resulting coefficients are polynomial. Also, on a small disk of fixed pseudohyperbolic radius about any point, one may take the bounded $X_0,Y_0$ at the center and correct them on the right by the inverse of $\Theta X_0+\Phi Y_0$. The variation bound follows by composing the two contractive polynomials with the disk automorphism and using the power series bound near zero. The weight formulas then give bounded analytic commuting coefficients locally, with absolute bounds including across zero.

**The lower bound.** Place $h_K$ of [§29.2(iii)](#subsection-commuting-inner-operators-two-square-inner-blocks) at the origin of the lattice and zeros elsewhere to define $h$. Any solution of $Sx+Ty=h$ has

$$
\Theta x_{-1,0}+\Phi y_{0,-1}=h_K .
$$

 [§29.2(iii)](#subsection-commuting-inner-operators-two-square-inner-blocks) gives $\left\|(x,y)\right\|_{H^2}\ge c\log n$, completing the proof. $\square$

**Scope.** The functions from the one-variable test for the bidisk lie in a scalar functional calculus of two particular linear pencils. This proof uses a lattice of copies with arbitrary constant matrices in its description of the commuting coefficients, and does not realize those operators by the bidisk construction. The finite dimensional version with all the pointwise commutations also requires a separate argument.

<a id="section-finite-commuting-inner-matrices"></a>

## 29.3. Finite commuting inner matrices

Finite rational inner matrices give the same separation while admitting analytic coefficients on disks of a fixed pseudohyperbolic radius. Their size is allowed to grow. These are examples for the matrix problem.

[§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) reduces the full problem to rows with a prescribed singular inner entry. [§29.10(xii)](#subsection-operator-products-and-pencils-one-disk-parameter-and-two-linear-pencils) gives an equivalent test with finite matrix functions of one parameter. Here we show that several necessary features of that test together still allow a large loss. We also identify an invariant subspace that prevents our example from being an actual bidisk test.

<a id="theorem-finite-commuting-inner-matrices"></a>

#### Theorem 29.3.1.

 There are absolute constants $C,c>0$ with the following property. Given integers $n\ge2,\ k\ge1$, there are commuting square rational inner matrices $S(t),T(t)$ of the same finite size, regular on the closed disk, such that

- At each $t$ there are matrices $D,E$ of norm at most $C$ with $SD+TE=I$, all four matrices commuting at that point. The coefficients can be chosen analytically on disks of fixed pseudohyperbolic radius with a common bound.

- Some unit polynomial $h$ in vector $H^2$ forces

  $$
  Sx+Ty=h\quad\Longrightarrow\quad
         \left\|(x,y)\right\|_{H^2}\ge c\log n .
  $$

   Bounded analytic right inverses do exist for each individual pair.

- Even all the matrix polynomials of degree at most $k$ commuting with both entries have, at $t=0$, a common invariant subspace which $S(0)$ fails to preserve.

The two determinants have disjoint zero sets, one point each. Both matrices are similar to diagonal matrices away from these points. We give the full construction below.

<a id="subsection-finite-commuting-inner-matrices-the-extra-information-in-the-disk-test"></a>

### (i) The extra information in the disk test

For a scalar bidisk corona row $f,g$ the matrices in the two-entry test have the special form

$$
\begin{aligned}
 X(t)&=U(I-P+tP),\qquad Y(t)=(P+t(I-P))U^*,\\
 S(t)&=f(X(t),Y(t)),\qquad T(t)=g(X(t),Y(t)).
 \end{aligned}
$$

 Here $P$ is an orthogonal projection and $U$ is unitary. The functions may be taken polynomial for testing the general estimate. Rational inner data regular on the closed bidisk give another test by [§29.1](#section-inner-functions-in-the-bidisk-test) and the same operator argument. The pencils commute and $XY=tI$.

In particular the values at zero of the two pencils must preserve the subspace in the last assertion of the theorem. Then so must all polynomials in them and their norm limits. This excludes even a representation by scalar functions continuous on the closed bidisk and holomorphic inside, interpreted by uniform polynomial approximation. The obstruction also works at any fixed upper bound on the degrees of the two commuting generating polynomials, by choosing $k$ first.

**What the example tests.** [§29.10(xii)](#subsection-operator-products-and-pencils-one-disk-parameter-and-two-linear-pencils) gives commuting bounded inverses at each point of the parameter disk from the disk or annulus corona theorem. For inner data the substituted matrices are unitary on the circle. The example proves that a proof using just these properties, finite dimension and local analytic choices would be insufficient. It leaves the scalar bidisk problem open.

**Method.** The rectangular example from [§34.5(i)](operator-ideals-and-matrix-errors.md#subsection-derivative-and-distance-tests-on-matrices-two-lower-bounds-can-still-lose-a-logarithm) will be given first. [§29.2](#section-commuting-inner-operators) uses an infinite lattice. Here two finite cycles take its place. Inner matrices impose divisibility conditions in the two directions. A large drop occurs at one edge of each cycle, and the return is made one factor at a time. The zeros of the two factors are chosen near opposite ends of a diameter.

<a id="subsection-finite-commuting-inner-matrices-input-matrices-and-their-cost"></a>

### (ii) Input matrices and their cost

Use the matrices and parameters in [§29.2(i)](#subsection-commuting-inner-operators-a-finite-dimensional-loss) and the variance computation in [§29.2(ii)](#subsection-commuting-inner-operators-estimating-a-variance). In particular use [(29.2.1)](#equation-commuting-inner-operators-a-finite-dimensional-loss)–[(29.2.3)](#equation-commuting-inner-operators-estimating-a-variance) with the same choices of $A,B$ and the same Euclidean operator norm. We now impose the additional commutation requirements.

<a id="subsection-finite-commuting-inner-matrices-how-to-place-the-zeros"></a>

### (iii) How to place the zeros

Fix $n,k$ as in [§29.3](#section-finite-commuting-inner-matrices). Use

$$
d=2^n,\quad H=100(d+n),\quad L=100H^2,\quad
                   R> 2nL+k+4 ,
$$

 with $R$ an integer. Take

$$
a=1-H/R,\quad b=1-H/L,\qquad
        \beta(t)=\frac{a-t}{1-at},\qquad
        \gamma(t)=\frac{b+t}{1+bt}.
$$

 Two estimates will be used. Both functions to the indicated powers are small on a fixed inner disk,

<a id="equation-finite-commuting-inner-matrices-how-to-place-the-zeros"></a>

$$
\max\{|\beta(t)|^R,|\gamma(t)|^L\}\le e^{-H/3}
                                      \qquad(|t|\le1/2).
\tag{29.3.1}
$$

 Indeed $|\beta(t)|\le (a+1/2)/(1+a/2)\le 1-(1-a)/3$ there. The bound for $\gamma$ follows with $b$.

On the other hand

<a id="equation-finite-commuting-inner-matrices-how-to-place-the-zeros-2"></a>

$$
\begin{aligned}
 |\beta(t)|<1/2&\quad\Longrightarrow\quad |\gamma(t)|^L\ge1/2,\\
 |\gamma(t)|<1/2&\quad\Longrightarrow\quad |\beta(t)|^R\ge1/2 .
 \end{aligned}
\tag{29.3.2}
$$

 For the first assertion write $u=\beta(t)$. Then $|1-t|=(1-a)|1+u|/|1-au|\le3(1-a)$ so ${\operatorname{Re}} t>0$ and

$$
1-|\gamma(t)|^2=
       \frac{(1-b^2)(1-|t|^2)}{|1+bt|^2}
                          \le12(1-a)(1-b).
$$

 Hence $1-|\gamma(t)|^L\le12H^2/R<1/2$. The second bound follows by exchanging $a,b$ and changing the sign of $t$, using $12H^2/L<1/2$.

The small quantities in [(29.3.1)](#equation-finite-commuting-inner-matrices-how-to-place-the-zeros) are needed for the lower bound. The individual factors in [(29.3.2)](#equation-finite-commuting-inner-matrices-how-to-place-the-zeros-2) will appear on the edges of the return paths.

<a id="subsection-finite-commuting-inner-matrices-two-quotient-maps"></a>

### (iv) Two quotient maps

Use the space $K=\mathbb C^n\oplus\mathbb C^{2n}$, with $v=(p,q)$. Define the two polynomial rows on this space by

$$
C_1 v=p,\qquad C_2(t)v=p-B(t)q .
$$

 Each is onto, and the joint map is onto by [(29.2.1)](#equation-commuting-inner-operators-a-finite-dimensional-loss). For $0\le r\le R,\ 0\le s\le L$, form the subspace of $H^2(K)$

$$
\mathcal M_{rs}=\{v:C_1v\in\beta^r H^2(\mathbb C^n),\
                            C_2v\in\gamma^s H^2(\mathbb C^n)\}.
$$

 We use inner matrices with the following normalization.

<a id="equation-finite-commuting-inner-matrices-two-quotient-maps"></a>

$$
\mathcal M_{rs}=J_{rs}H^2(K),\qquad
 J_{rs}=D_r H_{rs},\qquad D_r=\operatorname{diag}(\beta^r I_n,I_{2n}).
\tag{29.3.3}
$$

 We have $H_{r0}=I$ and $J_{00}=I$. Both $H_{rs}$ and its meromorphic inverse are products of $s$ factors of the form

$$
I-P+\gamma^{\pm1}P,
$$

 where $P$ is a constant orthogonal projection of rank $n$. The sign is positive for $H_{rs}$ and negative for its inverse.

**Proof.** Multiplication by $D_r$ imposes exactly the first condition. If $J_{rj}$ is already constructed, the row $\gamma^{-j}C_2J_{rj}$ is regular on the closed disk. At $-b$ it has rank $n$. Indeed for every constant $u$ the function $D_r(\gamma^j u,0)$ belongs to $\mathcal M_{rj}$. Its image under $\gamma^{-j}C_2$ is $\beta^r u$, which ranges over all values at $-b$. Take $P$ projecting onto the orthogonal complement of the kernel at $-b$. Requiring the next zero is exactly the condition that the input to $J_{rj}$ have $P$-part vanishing at $-b$. Division by $\gamma$ on this part proves [(29.3.3)](#equation-finite-commuting-inner-matrices-two-quotient-maps) by induction. $\square$

<a id="subsection-finite-commuting-inner-matrices-the-norm-of-the-inverse-at-a-point"></a>

### (v) The norm of the inverse at a point

At $t\ne a,-b$ put

$$
|v|_{rs}=|v|+|\beta|^{-r}|C_1v|+|\gamma|^{-s}|C_2v| .
$$

 The argument $t$ is suppressed. Uniformly in all the parameters we have

<a id="equation-finite-commuting-inner-matrices-the-norm-of-the-inverse-at"></a>

$$
c |v|_{rs}\le |J_{rs}^{-1}v|\le C|v|_{rs}.
\tag{29.3.4}
$$

 The first bound follows since $J_{rs},\beta^{-r}C_1J_{rs}$ and $\gamma^{-s}C_2J_{rs}$ are analytic and uniformly bounded on the circle.

**The reverse bound.** Choose a pointwise right inverse $Z$ of $B(t)$ with ${\left\|Z\right\|}\le C$, using [(29.2.1)](#equation-commuting-inner-operators-a-finite-dimensional-loss). Put $p_1=C_1v,\ p_2=C_2v$. The two vectors

$$
v_1=(p_1,Zp_1),\qquad v_2=(0,-Zp_2)
$$

 give $C_i v_j=0$ for $i\ne j$, $C_i v_i=p_i$. Write $v-v_1-v_2=(0,A(t)u)$, where $|u|\le C|v|$ by exactness and [(29.2.1)](#equation-commuting-inner-operators-a-finite-dimensional-loss). For a variable $\zeta$ use

$$
\begin{aligned}
 w(\zeta)={}&(0,A(\zeta)u)
 +\frac{\beta(\zeta)^r}{\beta(t)^r}(B(\zeta)Zp_1,Zp_1)\\
 &+\frac{\gamma(\zeta)^s}{\gamma(t)^s}(0,-Zp_2).
 \end{aligned}
$$

 This function belongs to $\mathcal M_{rs}$, equals $v$ at $t$, and has norm at most $C|v|_{rs}$ throughout the disk. Consequently $J_{rs}^{-1}w$ is analytic and has the same boundary norm as $w$, by [(29.3.3)](#equation-finite-commuting-inner-matrices-two-quotient-maps). It is rational with removable interior poles and no circle poles. Evaluating it at $t$ proves [(29.3.4)](#equation-finite-commuting-inner-matrices-the-norm-of-the-inverse-at). $\square$

The inverse $Z$ was held constant in the extension. Using a uniformly bounded analytic choice of $Z$ would contradict [(29.2.2)](#equation-commuting-inner-operators-a-finite-dimensional-loss-2).

<a id="subsection-finite-commuting-inner-matrices-weighted-cyclic-shifts"></a>

### (vi) Weighted cyclic shifts

Put a copy of $K$ at each pair $(r,s)$ and take their orthogonal sum $\mathcal H$. Indices advance cyclically. Write $r^+=r+1$ for $r<R$, and $R^+=0$. Use the corresponding notation for $s$. Set

$$
c_r=\begin{cases}\beta&r<R,\\1&r=R,\end{cases}
       \qquad
    d_s=\begin{cases}\gamma&s<L,\\1&s=L.\end{cases}
$$

 The only blocks of $S,T$ starting at $(r,s)$ are

<a id="equation-finite-commuting-inner-matrices-weighted-cyclic-shifts"></a>

$$
\begin{array}{lll}
 S :&(r,s)\to(r^+,s),& c_r J_{r^+,s}^{-1}J_{rs},\\
 T :&(r,s)\to(r,s^+),& d_s J_{r,s^+}^{-1}J_{rs}.
 \end{array}
\tag{29.3.5}
$$

 These formulas are regular on the closed disk. For $S$ use $c_r\mathcal M_{rs}\subset\mathcal M_{r^+,s}$. The columns of the block are thus in $H^2(K)$, which removes any interior poles. The second inclusion uses $d_s$. On the circle every block is unitary, so the shifts are inner.

**Pointwise conjugation.** Let $J$ be block diagonal with blocks $J_{rs}$. Away from the two zeros, $JSJ^{-1},JTJ^{-1}$ are the shifts with scalar weights $c_r,d_s$ on their own cycles. Thus they commute and

<a id="equation-finite-commuting-inner-matrices-weighted-cyclic-shifts-2"></a>

$$
S^{R+1}=\beta^R I,\qquad T^{L+1}=\gamma^L I.
\tag{29.3.6}
$$

 All three identities extend to the entire disk. The scalar polynomials in [(29.3.6)](#equation-finite-commuting-inner-matrices-weighted-cyclic-shifts-2) have simple roots away from the respective zeros, giving simultaneous diagonalization there. Since $\beta^R,\gamma^L$ have no common zero on the closed disk there is an analytic right inverse pair, with a bound allowed to depend on $R,L$. Indeed apply the polynomial Euclidean algorithm to the numerators and use [(29.3.6)](#equation-finite-commuting-inner-matrices-weighted-cyclic-shifts-2).

<a id="subsection-finite-commuting-inner-matrices-a-splitting-independent-of-the-vertex"></a>

### (vii) A splitting independent of the vertex

If $|\beta|<1/2$, choose $D=0,\ E=T^{-1}$. Then ${\left\|E\right\|}\le2$ by [(29.3.2)](#equation-finite-commuting-inner-matrices-how-to-place-the-zeros-2), [(29.3.6)](#equation-finite-commuting-inner-matrices-weighted-cyclic-shifts-2) and contractivity. For $|\gamma|<1/2$ interchange the entries. Suppose henceforth that $|\beta|,|\gamma|\ge1/2$.

Take $Z$ as in [§29.3(v)](#subsection-finite-commuting-inner-matrices-the-norm-of-the-inverse-at-a-point) and define complementary projections

$$
P(p,q)=(0,q-Zp),\qquad Q(p,q)=(p,Zp).
$$

 Their norms are uniformly bounded. We have

$$
C_1P=0,\quad C_2P=C_2,\qquad
 C_1Q=C_1,\quad C_2Q=0.
$$

 In the conjugated representation in [§29.3(vi)](#subsection-finite-commuting-inner-matrices-weighted-cyclic-shifts) use the inverse of the first shift times the same $P$ at every vertex, and the inverse of the second times $Q$. These commute with both shifts and one another and give the identity when multiplied by the shifts and added.

**Conjugating back.** The coefficient $D$ now has block from $(r^+,s)$ to $(r,s)$ equal to

$$
c_r^{-1} J_{rs}^{-1}P J_{r^+,s}.
$$

 The norm is bounded by [(29.3.4)](#equation-finite-commuting-inner-matrices-the-norm-of-the-inverse-at) and $|Pv|_{rs}\le C |v|_{r^+,s}.$ Indeed the first weighted term on the left is zero and the other is unchanged. The second coefficient $E$ is bounded by the same argument with $Q$. This proves the pointwise assertion including commutation.

**Local choices.** In this last case one can freeze $P,Q$ only if the two identities involving $C_2$ persist. Instead use $Z(B(\zeta)Z)^{-1}$ in place of $Z$ near the point $t$. This is analytic of norm at most $2{\left\|Z\right\|}$ on a disk of fixed pseudohyperbolic radius by contractivity of $B$ and the disk power series after an automorphism. Both factors have modulus at least $1/4$ there if the radius is small. For the first two cases preserve the bound $1/4$ on $|\gamma^L|$ or $|\beta^R|$ in exactly the same way. $\square$

<a id="subsection-finite-commuting-inner-matrices-reading-a-solution-at-the-origin-of-the-grid"></a>

### (viii) Reading a solution at the origin of the grid

Take $h$ supported at $(0,0)$ with value $(h_0,0)$ from [§29.3(ii)](#subsection-finite-commuting-inner-matrices-input-matrices-and-their-cost). It is a unit vector in $H^2(\mathcal H)$. For any solution of $Sx+Ty=h$ set

$$
u=J_{R,0}x_{R,0},\qquad v=J_{0,L}y_{0,L}.
$$

 Then $u+v=(h_0,0)$. Put $v=(p,q)$. By [(29.3.3)](#equation-finite-commuting-inner-matrices-two-quotient-maps) and the circle norms, there are analytic $H^2$ vectors $l_1,l_2$ with

$$
C_1u=\beta^R l_1,\qquad C_2v=\gamma^L l_2,\qquad
            \left\|l_1\right\|_2+\left\|l_2\right\|_2+\left\|q\right\|_2\le C\left\|(x,y)\right\|_2 .
$$

 It follows that

<a id="equation-finite-commuting-inner-matrices-reading-a-solution-at-the-origin"></a>

$$
Bq=h_0-\beta^R l_1-\gamma^L l_2 .
\tag{29.3.7}
$$

 Write $q=(q_1,q_2)$. Multiplying [(29.3.7)](#equation-finite-commuting-inner-matrices-reading-a-solution-at-the-origin) by $V$ and using the notation of [§29.3(ii)](#subsection-finite-commuting-inner-matrices-input-matrices-and-their-cost) gives

$$
q_2-G q_1=D_0 L_{\rm mat} v_0
                              -V(\beta^R l_1+\gamma^L l_2).
$$

 Here $L_{\rm mat}$ denotes the triangular matrix called $L$ in [§29.3(ii)](#subsection-finite-commuting-inner-matrices-input-matrices-and-their-cost), and $v_0$ its maximizing unit vector. This distinguishes the matrix from the cycle parameter $L$.

**Low coefficients.** If $l\in H^2$, the part through degree $d$ of $V\beta^R l$ has $H^2$ norm at most

$$
2^d \sup_{|t|=1/2}{\left\|V(t)\right\|} e^{-H/3}\left\|l\right\|_2\le C\left\|l\right\|_2
$$

 by [(29.3.1)](#equation-finite-commuting-inner-matrices-how-to-place-the-zeros), dilation and ${\left\|V\right\|_{\infty}}={\left\|L_{\rm mat}\right\|}\le C(1+\log n)$. For the last matrix bound use the absolute row and column sums of $M$. The same estimate holds for $\gamma^L$. Multiplication on the circle by $D_0^*$ followed by averaging uses only these coefficients. Just as in [(29.2.2)](#equation-commuting-inner-operators-a-finite-dimensional-loss-2) it kills $G q_1$, so $c\log n\le |L_{\rm mat}v_0|\le C\left\|(x,y)\right\|_2$. $\square$

<a id="subsection-finite-commuting-inner-matrices-a-pole-in-the-inverse"></a>

### (ix) A pole in the inverse

We show that a polynomial of degree at most $k$ commuting with $S$ alone preserves a particular subspace at zero. This proves the last assertion of the theorem.

Near $a$, use the holomorphic invertible change of basis given by the block diagonal $\mathcal V$ with entries $H_{rs}$ from [(29.3.3)](#equation-finite-commuting-inner-matrices-two-quotient-maps). Write tildes for conjugation by $\mathcal V$. In this representation $\widetilde S$ is the cyclic shift with blocks $c_r D_{r^+}^{-1}D_r$, namely

$$
\begin{cases}
     \operatorname{diag}(I_n,\beta I_{2n})&r<R,\\
     \operatorname{diag}(\beta^R I_n,I_{2n})&r=R .
    \end{cases}
$$

 Let $F_r$ be the sum over $s$ of the first $\mathbb C^n$ in the copies at index $r$. Thus

<a id="equation-finite-commuting-inner-matrices-a-pole-in-the-inverse"></a>

$$
\widetilde S^{-1}=\beta^{-R} W_0+W_1(t),
\tag{29.3.8}
$$

 where $W_0$ maps $F_0$ identically to $F_R$ and is zero on its orthogonal complement. The remaining blocks $W_1$ have at most a simple pole at $a$.

Suppose $X(t)$ is a matrix polynomial of degree at most $k$ commuting with $S(t)$. Then $\widetilde X$ commutes with [(29.3.8)](#equation-finite-commuting-inner-matrices-a-pole-in-the-inverse) off $a$, so

$$
\widetilde X W_0-W_0\widetilde X
                    =\beta^R(W_1\widetilde X-\widetilde X W_1).
$$

 Every entry vanishes to order at least $R-1$ at $a$. Project the output off $F_R$ and restrict the input to $F_0$. Thus every entry of the block of $\widetilde X$ from $F_R$ to $F_R^\perp$ vanishes to this order.

<a id="subsection-finite-commuting-inner-matrices-the-common-invariant-subspace"></a>

### (x) The common invariant subspace

Each block of $\widetilde X=\mathcal V X\mathcal V^{-1}$ has the form $H_{rs} X_{rs,ij} H_{ij}^{-1}$. By [(29.3.3)](#equation-finite-commuting-inner-matrices-two-quotient-maps), clearing the denominators $(1+bt)^s(b+t)^j$ yields polynomials of degree at most

$$
k+s+j\le k+2L<R-1 .
$$

 The denominators are nonzero at $a$. Thus all the entries from $F_R$ to $F_R^\perp$ vanish identically. At zero every such $X(0)$ preserves

$$
\mathcal V(0)^{-1}F_R .
$$

 On the other hand $S(0)$ maps this space onto $\mathcal V(0)^{-1}F_0$ since $\beta(0)\ne0$. This proves the obstruction. $\square$

**The algebra generated by $S(0),T(0)$.** There is a further restriction if the pointwise inverse coefficients are required to be in this particular algebra. In the conjugation by $J(0)$ from [§29.3(vi)](#subsection-finite-commuting-inner-matrices-weighted-cyclic-shifts) its elements have scalar blocks. More precisely, by [(29.3.6)](#equation-finite-commuting-inner-matrices-weighted-cyclic-shifts-2) each is a linear combination of the monomials $S^iT^j$ with $0\le i\le R,\ 0\le j\le L$. Distinct pairs shift to distinct vertices and the coefficients are unique. In this paragraph all matrices are evaluated at zero.

If $SD+TE=I$ in this algebra, extracting the diagonal blocks gives $\alpha I+(1-\alpha)I=I$, with the corresponding terms of $D,E$ equal to $\alpha S^{-1},(1-\alpha)T^{-1}$. Extracting any one shift pattern is contractive, either by averaging over the characters of the two cycles or by taking the maximum norm of the retained blocks. At $s=0$ the inverse of the wrapping block of $S$ has norm $\beta(0)^{-R}$. For $T$ the inverse block $J_{0,L}^{-1}$ has norm at least $c\gamma(0)^{-L}$ by [(29.3.4)](#equation-finite-commuting-inner-matrices-the-norm-of-the-inverse-at), testing $(p,0)$. Thus $\max({\left\|D\right\|},{\left\|E\right\|})\ge c e^H$. This last estimate concerns one algebra at a single point. The two-pencil obstruction above allows a larger generating algebra.

<a id="section-inner-matrices-with-polynomial-inverse-coefficients"></a>

## 29.4. Inner matrices with polynomial inverse coefficients

Even the local inverses can be required to be polynomials in the two matrices with holomorphic scalar coefficients. Uniformity refers to the resulting matrices. The scalar coefficients separately can be large.

Consider two commuting matrices $S(t),T(t)$ holomorphic in the unit disk. How much does it help if at each point one can solve $SD+TE=I$ with bounded matrices in the unital algebra generated by $S,T$ at that point?

<a id="theorem-inner-matrices-with-polynomial-inverse-coefficients"></a>

#### Theorem 29.4.1.

 There are absolute constants $C,c,\epsilon>0$ with the following property. For any integers $n\ge2,\ k\ge1$ there are commuting square rational inner matrices $S,T$ of the same finite size, regular on the closed disk, such that

1. On every pseudohyperbolic disk of radius $\epsilon$ there exist $D,E$, polynomials in $S,T$ with scalar holomorphic coefficients on that disk, satisfying

   $$
   SD+TE=I,\qquad {\left\|D\right\|},{\left\|E\right\|}\le C .
   $$

    The bound is on the matrices. The scalar coefficients can be large.

2. Some *constant* unit vector $h$ forces

   <a id="equation-inner-matrices-with-polynomial-inverse-coefficients"></a>

   $$
   Sx+Ty=h\quad\Longrightarrow\quad
                \left\|(x,y)\right\|_{H^2}\ge c\log n .
   \tag{29.4.1}
   $$

    There is an analytic right inverse of finite norm for each pair.

3. The joint eigenvalue pairs are distinct except at finitely many parameters. At generic parameters even the algebra generated by *all* matrix polynomials in $t$ of degree at most $k$ commuting with both matrices does not contain $S(t)$.

**A stronger obstruction.** [§29.4(xx)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-lifting-a-solution-at-just-the-origin) gives a logarithmic cost even for an equation at one point when the coefficients extend with commutation. [§29.4(xxii)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-commuting-lifts-on-a-larger-space) applies it to scalar inputs on larger spaces.

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-why-the-scalar-problem-is-different"></a>

### (i) Why the scalar problem is different

One formulation of the two-entry bidisk corona problem uses a unitary $U$ and an orthogonal projection $P$. Put

$$
X(t)=U(I-P+tP),\qquad Y(t)=(P+t(I-P))U^* .
$$

 These pencils commute and $XY=tI$. For a scalar pair $f,g$ in the bidisk algebra, with common modulus bounded above and bounded away from zero, one tests

$$
S=f(X,Y),\qquad T=g(X,Y).
$$

 A uniform $H^2$ bound for division by all such rows with all analytic $H^2$ right sides implies the bidisk theorem. See [§29.10(xii)](#subsection-operator-products-and-pencils-one-disk-parameter-and-two-linear-pencils). Rational inner pairs regular on the closed bidisk also suffice as a test, by [§29.1](#section-inner-functions-in-the-bidisk-test).

In this model both pencils commute with $S,T$. At a fixed parameter their generated algebra is finite dimensional, hence closed, and contains $S,T$ by polynomial approximation. Conclusion 3 excludes this model on the given space. [§29.4(xx)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-lifting-a-solution-at-just-the-origin)–[§29.4(xxii)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-commuting-lifts-on-a-larger-space) give a quantitative exclusion even for analytic direct summands with controlled norms. Moreover, local solvability in the algebra generated by the two output matrices is a separate hypothesis from local solvability using the two input pencils. No counterexample to the scalar bidisk corona theorem follows.

**Method.** The starting point is a triangular matrix from [§34.5(i)](operator-ideals-and-matrix-errors.md#subsection-derivative-and-distance-tests-on-matrices-two-lower-bounds-can-still-lose-a-logarithm) and the two cycles in [§29.3](#section-finite-commuting-inner-matrices). Here we make the required right side constant. We also arrange that all the useful local splittings commute, then recover them by polynomials in a single power of $S$. This last step uses rational changes of coordinates and finite Blaschke products with specified jets.

All norms are Euclidean or induced operator norms. Constants in estimates are absolute, allowing for one fixed numerical choice in [§29.4(vii)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-preserving-the-constant-vector). We use normalized arc measure $dm$. An inner square matrix has unitary values on the circle. For background on lower bounds for general rectangular rows see S. Treil on the matrix corona theorem [[44]](../references.md#ref-treil-matrix).

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-a-triangular-matrix-and-its-adjoint"></a>

### (ii) A triangular matrix and its adjoint

Use indices $1,\ldots,n$ and powers $d_i=2^i$. Throughout the construction use

$$
M_{ij}=\begin{cases}
       1/(j-i),&j>i,\\0,&j\le i ,
 \end{cases}
 \qquad R=I+M,\quad L=I+M^*,\quad D(t)={\operatorname{diag}}(t^{d_i}).
$$

 Here $D(t)$ denotes a diagonal matrix. We use $D_{\rm inv}$ later for a Bézout coefficient. We have

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-a-triangular-matrix-and-its-adjoint"></a>

$$
{\left\|L-M\right\|}+{\left\|R-L\right\|}+{\left\|R^{-1}\right\|}+{\left\|L^{-1}\right\|}\le C,\qquad
             c\log n\le {\left\|L\right\|}\le C(1+\log n).
\tag{29.4.2}
$$

 For the first two terms compress multiplication on the circle by the function with Fourier coefficients $1/j$ for $j\ne0$ and mean zero. Its modulus is at most $\pi$, by using twice the imaginary part of $-\log(1-r\mathrm e^{i\theta})$ and letting $r\uparrow1$. For the inverse bounds the real part of $R$ as a quadratic form is bounded below by $1-\log 2$. Indeed the corresponding symbols for the real part are $1-\log |1-r\mathrm e^{i\theta}|$. Use the limit on each finite matrix. The upper size bound uses absolute row and column sums. For the lower bound apply $L$ to the normalized all-ones vector, keeping the last half of the entries.

Define polynomial matrices

$$
G=D M D,\qquad V=D L D^{-1},\qquad W=D^{-1}R D.
$$

 The expressions with negative powers are polynomial by triangularity. The same holds for $V^{-1},W^{-1}$. Put

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-a-triangular-matrix-and-its-adjoint-2"></a>

$$
B(x,y)=V^{-1}(y-Gx),\qquad
       A=\binom{I}{G}W^{-1}.
\tag{29.4.3}
$$

 Thus $\ker B={\operatorname{ran}} A$ everywhere. The matrices $A,B$ are bounded by an absolute constant on ${\overline{\mathbb D}}$. On the circle use $M R^{-1}=I-R^{-1}$ and $L^{-1}M=I+L^{-1}(M-L)$, then apply the maximum principle.

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-separating-low-and-high-indices"></a>

### (iii) Separating low and high indices

For an index $j$ from 0 to $n$, use $P_-$ for projection to $i\le j$, $P_+=I-P_-$, temporarily suppressing $j$. We will use any division such that

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-separating-low-and-high-indices"></a>

$$
|t|^{d_i}\ge \mathrm e^{-5/2}\ (i\le j),\qquad
     |t|^{d_i}\le \mathrm e^{-3/2}\ (i>j).
\tag{29.4.4}
$$

 For example take $i\le j$ exactly when $|t|^{d_i}\ge \mathrm e^{-2}$. Then [(29.4.4)](#equation-inner-matrices-with-polynomial-inverse-coefficients-separating-low-and-high-indices) holds with this same split on a disk of fixed positive pseudohyperbolic radius by Schwarz–Pick applied to the individual powers.

For any such division,

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-separating-low-and-high-indices-2"></a>

$$
{\left\|G P_+\right\|}+{\left\|P_+ W\right\|}+{\left\|V P_+\right\|}\le C .
\tag{29.4.5}
$$

 For the first term use the bounded lengths of the columns of $M$ and $\sum_{i>j}|t|^{2 d_i}\le C$. For the second, in its strictly upper part each entry at $(a,i)$, $i>a>j$, has modulus at most $|M_{ai}|\,|t|^{d_i/2}$. Sum squares by columns. The third is the transpose estimate.

Also $P_- M P_+$ has bounded norm. Reading its rows backwards gives a submatrix of the Hilbert matrix $1/(a+b+1)$, $a,b\ge0$. The Schur test with weights $(a+1)^{-1/2}$ applies by summing separately at $b=a$. Consequently

$$
{\left\|P_- W P_+\right\|}\le C
$$

 by [(29.4.4)](#equation-inner-matrices-with-polynomial-inverse-coefficients-separating-low-and-high-indices). On the low block $W=I+D^{-2}G$, with the identity interpreted after compression. Together with [(29.4.5)](#equation-inner-matrices-with-polynomial-inverse-coefficients-separating-low-and-high-indices-2) this gives

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-separating-low-and-high-indices-3"></a>

$$
|Wx|\le C(|x|+|Gx|),\qquad
                    |A v|\ge c|v|,
\tag{29.4.6}
$$

 using $x=W^{-1}v$ for the second estimate. This proof includes $t=0$ by taking $j=0$.

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-preparing-a-constant-right-side"></a>

### (iv) Preparing a constant right side

Use the space $K=\mathbb C^{5n}$ with elements

$$
e=(u,x,y,\sigma),\qquad u=(u_0,u_1)\in\mathbb C^{2n},
                       \quad x,y,\sigma\in\mathbb C^n .
$$

 Set

$$
{\mathcal B}(x,y,\sigma)=(B(x,y)-D\sigma,\sigma),\quad
    C_1 e=u,\qquad C_2 e=u-{\mathcal B}(x,y,\sigma)=:v .
$$

 These are bounded polynomial matrices. Put $\alpha(u)=u_0+D u_1$, and similarly for $v$. Thus

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-preparing-a-constant-right-side"></a>

$$
\sigma=u_1-v_1,\qquad
                y=Gx+V(\alpha(u)-\alpha(v)).
\tag{29.4.7}
$$

 The point of the extra coordinate is that ${\mathcal B}(x,y,\sigma)=(0,v_*)$, for a constant $v_*$, forces $B(x,y)=D v_*$. This introduces all the powers $t^{d_i}$ into the first equation.

**A change of coordinates.** Use $m_i=8^i,\ a_i=\exp(-m_i/d_i)$, and write

$$
p_i(t)=t^{m_i}/a_i,\qquad
 X=D^{-1} L D^{-1},\qquad
 Y=-{\operatorname{diag}}\left(\frac{p_i}{p_i-1}\right)X .
$$

 In this section $X,Y$ name rational matrices, unrelated to the pencils in [§29.4(i)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-why-the-scalar-problem-is-different). In row $i$ all powers in $X$ are $\ge-2d_i$ by lower triangularity. Thus $Y$ is regular at zero. Its other possible poles are simple at $p_i=1$. Define the rational linear isomorphism off these points and zero by

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-preparing-a-constant-right-side-2"></a>

$$
{\mathcal C} e=(u,v,b),\qquad
                b=W x+ X\alpha(u)+Y\alpha(v).
\tag{29.4.8}
$$

 To invert, recover $x$ from the last coordinate and then use [(29.4.7)](#equation-inner-matrices-with-polynomial-inverse-coefficients-preparing-a-constant-right-side). We estimate this change on the circle and its selected projections inside the disk separately.

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-a-uniformly-bounded-change-of-basis"></a>

### (v) A uniformly bounded change of basis

On ${\mathbb T}$ we have

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-a-uniformly-bounded-change-of-basis"></a>

$$
{\left\|{\mathcal C}\right\|}+{\left\|\mathcal C^{-1}\right\|}\le C .
\tag{29.4.9}
$$

 Indeed ${\left\|X+Y\right\|}\le C$ there. In row $i$, multiplication of $X$ by $1/(1-p_i)$ costs at most $a_i/(1-a_i)$, the original row length is bounded, and the squares of these factors are summable with an absolute bound. By $X B(x,y)=D^{-2}(y-Gx)$ the last coordinate is also

$$
b=x+D^{-2}y+(X+Y)\alpha(v).
$$

 This bounds ${\mathcal C}$. Conversely use

$$
x=W^{-1}b-W^{-1}X\big(\alpha(u)-\alpha(v)\big)
                  -W^{-1}(X+Y)\alpha(v).
$$

 On the circle $W^{-1}X=D^{-1} R^{-1} L D^{-1}$ is uniformly bounded by [(29.4.2)](#equation-inner-matrices-with-polynomial-inverse-coefficients-a-triangular-matrix-and-its-adjoint). Recover $y$ by the previous formula for $b$ and $\sigma$ by [(29.4.7)](#equation-inner-matrices-with-polynomial-inverse-coefficients-preparing-a-constant-right-side). This proves [(29.4.9)](#equation-inner-matrices-with-polynomial-inverse-coefficients-a-uniformly-bounded-change-of-basis).

**The relevant projections.** In the coordinates [(29.4.8)](#equation-inner-matrices-with-polynomial-inverse-coefficients-preparing-a-constant-right-side-2) let $Q_j$ keep $u$ and the high part $P_+ b$ and kill the remaining coordinates. It acts on the original space by conjugation with ${\mathcal C}$. Thus

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-a-uniformly-bounded-change-of-basis-2"></a>

$$
C_1 Q_j=C_1,\qquad C_2 Q_j=0,\qquad
                      Q_j Q_l=Q_l Q_j .
\tag{29.4.10}
$$

 These identities hold as rational identities. Pointwise we will use only $Q_j$'s satisfying [(29.4.4)](#equation-inner-matrices-with-polynomial-inverse-coefficients-separating-low-and-high-indices).

The following estimate is essential. In the region [(29.4.4)](#equation-inner-matrices-with-polynomial-inverse-coefficients-separating-low-and-high-indices) each chosen projection is regular, with

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-a-uniformly-bounded-change-of-basis-3"></a>

$$
{\left\|Q_j(t)\right\|}\le C.
\tag{29.4.11}
$$

 There is no common bound asserted for all $j$ at a fixed point without [(29.4.4)](#equation-inner-matrices-with-polynomial-inverse-coefficients-separating-low-and-high-indices).

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-the-cancellation-at-a-cut"></a>

### (vi) The cancellation at a cut

For $Q_j e$ the first two coordinates in [(29.4.8)](#equation-inner-matrices-with-polynomial-inverse-coefficients-preparing-a-constant-right-side-2) are $u,0$. Its $x$ coordinate is

$$
x'=W^{-1}\big(P_+ W x-P_- X\alpha(u)+P_+Y\alpha(v)\big).
$$

 In a high row the scalar $|p_i|\le \exp(-m_i/(2d_i))$ by [(29.4.4)](#equation-inner-matrices-with-polynomial-inverse-coefficients-separating-low-and-high-indices). Each nonzero entry in that row of $Y$ is bounded by

$$
C |L_{i l}|\,\exp(m_i/d_i)|t|^{m_i-2d_i}
              \le C |L_{i l}|\exp(3-m_i/(2d_i)).
$$

 This gives ${\left\|P_+Y\right\|}\le C$. By [(29.4.5)](#equation-inner-matrices-with-polynomial-inverse-coefficients-separating-low-and-high-indices-2) and [(29.4.3)](#equation-inner-matrices-with-polynomial-inverse-coefficients-a-triangular-matrix-and-its-adjoint-2), the first and third terms of $x'$ are uniformly bounded even after applying $G$.

For the middle term, $P_-X=P_-X P_-$ and $W D^{-2}P_-=P_- D^{-1} R D^{-1}P_-$. Subtracting leaves a matrix of norm at most $\mathrm e^5{\left\|L-R\right\|}$. Hence

$$
x'=-D^{-2}P_-\alpha(u)+x'',\qquad
                         |x''|+|Gx''|\le C|e|.
$$

 All negative powers retained here use low indices only. For the output $y'$, [(29.4.7)](#equation-inner-matrices-with-polynomial-inverse-coefficients-preparing-a-constant-right-side) now gives

$$
y'=Gx''+(V-GD^{-2}P_-)\alpha(u).
$$

 The multiplier on $P_+$ is $V P_+$. On $P_-$ it is $D(L-M)D^{-1}P_-$, bounded by [(29.4.2)](#equation-inner-matrices-with-polynomial-inverse-coefficients-a-triangular-matrix-and-its-adjoint), [(29.4.4)](#equation-inner-matrices-with-polynomial-inverse-coefficients-separating-low-and-high-indices). This proves [(29.4.11)](#equation-inner-matrices-with-polynomial-inverse-coefficients-a-uniformly-bounded-change-of-basis-3), including regularity from the displayed formulas. At a pole of $Y$ the corresponding index is low, so no singularity occurs in the selected expression.

**A consequence.** Applying $Q_j$ to $(u,0,0,0)$ gives $C_1=u,C_2=0$. The last three entries thus give a pointwise linear right inverse of ${\mathcal B}(t)$ of norm at most $C$ throughout the disk. The joint kernel of $C_1,C_2$ consists of $(0,A(t)z,0)$, grouping $x,y$. The parameter $z$ satisfies the estimate [(29.4.6)](#equation-inner-matrices-with-polynomial-inverse-coefficients-separating-low-and-high-indices-3).

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-preserving-the-constant-vector"></a>

### (vii) Preserving the constant vector

For a sufficiently small absolute $\rho>0$, fixed below, choose a rational matrix $H$, regular and invertible on the closed disk, satisfying

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-preserving-the-constant-vector"></a>

$$
|He|^2=|u|^2+\rho^2(|v|^2+|b|^2)\quad(t\in{\mathbb T}).
\tag{29.4.12}
$$

 Here $u,v,b$ are as in [(29.4.8)](#equation-inner-matrices-with-polynomial-inverse-coefficients-preparing-a-constant-right-side-2). To construct it, start with the rational matrix taking $e$ to $(u,\rho v,\rho b)$. Multiply by a finite scalar Blaschke product clearing its poles in the disk. At a zero of the determinant of the resulting matrix, project onto a one-dimensional subspace orthogonal to its range there. Divide just that projected component by the simple Blaschke factor at the zero. This removes one zero of the determinant with multiplicities counted, preserves the circle norm of every output and introduces no pole. The circle matrix is invertible by [(29.4.9)](#equation-inner-matrices-with-polynomial-inverse-coefficients-a-uniformly-bounded-change-of-basis). The process thus terminates and gives [(29.4.12)](#equation-inner-matrices-with-polynomial-inverse-coefficients-preserving-the-constant-vector). Both ${\left\|H\right\|}$ and ${\left\|H^{-1}\right\|}$ are bounded on ${\overline{\mathbb D}}$ by [(29.4.9)](#equation-inner-matrices-with-polynomial-inverse-coefficients-a-uniformly-bounded-change-of-basis) and the maximum principle, with constants allowed to depend on the fixed $\rho$.

Let $v_*$ be a unit vector with $|Lv_*|={\left\|L\right\|}$, and put

$$
e_*=\big((0,v_*),0,0,0\big),\qquad
          h_*=H(0)e_*,\qquad u(t)= C_1 H(t)^{-1}h_* .
$$

 Then $u(0)=(0,v_*)$, and [(29.4.12)](#equation-inner-matrices-with-polynomial-inverse-coefficients-preserving-the-constant-vector) gives

$$
1\le \left\|u\right\|_{H^2}^2\le |h_*|^2\le
        \int_{\mathbb T} |H(t)e_*|^2\,dm(t)\le 1+C_0\rho^2 ,
$$

 where $C_0$ is independent of $\rho$. Choose $\sqrt{C_0}\rho\le1/4$. In particular,

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-preserving-the-constant-vector-2"></a>

$$
\left\|u_0\right\|_{H^2}\le1/4,\quad 1\le |h_*|<2.
\tag{29.4.13}
$$

 The small error in this first block will prevent cancellation in the final coefficient calculation.

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-where-a-local-inverse-is-needed"></a>

### (viii) Where a local inverse is needed

Use integers

$$
N=100(2^n+n),\qquad l=1000N^2,\qquad r=2l,\qquad
                                      p=r+1,\quad q=l+1 .
$$

 The integer $p$ here is separate from the functions $p_i$. Define two Blaschke factors

$$
a=1-N/r,\quad b_0=1-N/l,\qquad
 \beta(t)=\frac{a-t}{1-at},\qquad
 \gamma(t)=\frac{b_0+t}{1+b_0 t}.
$$

 We will need

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-where-a-local-inverse-is-needed"></a>

$$
\begin{aligned}
 \max(|\beta|^r,|\gamma|^l)&\le \mathrm e^{-N/3} \quad (|t|\le1/2),\\
 |\beta|<1/2&\ \Longrightarrow\ |\gamma|^l>9/10,\\
 |\gamma|<1/2&\ \Longrightarrow\ |\beta|^r>9/10.
 \end{aligned}
\tag{29.4.14}
$$

 For the first inequality use $|\beta|\le(a+1/2)/(1+a/2)\le1-(1-a)/3$ and the analogous estimate for $\gamma$. For the next, $|\beta|<1/2$ implies $|1-t|\le3(1-a)$ by the inverse fractional transformation. Thus ${\operatorname{Re}} t>0$ and

$$
1-|\gamma|^2
       =\frac{(1-b_0^2)(1-|t|^2)}{|1+b_0t|^2}
                     \le 12(1-a)(1-b_0).
$$

 Use $12N^2/r<1/10$. For the last implication reverse the roles and use $12N^2/l<1/10$.

**The compact set.** We will have $T^q=\gamma^l I$. Thus where $|\gamma|^l$ is large the second matrix alone will suffice. The compact set where we need the additional construction is

$$
K_*=\{t\in{\overline{\mathbb D}}:|\gamma(t)|^l\le4/5\}.
$$

 On this set $|\beta|\ge1/2$ by [(29.4.14)](#equation-inner-matrices-with-polynomial-inverse-coefficients-where-a-local-inverse-is-needed). Where $|\gamma|<1/2$ the power $|\beta|^r$ is also large, and there the first matrix alone will suffice.

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-one-rational-matrix-for-all-the-cuts"></a>

### (ix) One rational matrix for all the cuts

We construct a rational matrix $J_*(t)$ on $K$ as follows.

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-one-rational-matrix-for-all-the"></a>

$$
\begin{gathered}
 J_* \text{ regular on }{\overline{\mathbb D}},\quad H J_* H^{-1}\text{ inner},\\
             {\left\|J_*-\tfrac12 I\right\|}\le1/4\quad(t\in K_*),\\
            C_1 J_*=\Lambda_U C_1,\qquad C_2 J_*=\Lambda_V C_2.
 \end{gathered}
\tag{29.4.15}
$$

 The two diagonal matrices on the last line have finite Blaschke products as entries. At each $t\in K_*$ satisfying [(29.4.4)](#equation-inner-matrices-with-polynomial-inverse-coefficients-separating-low-and-high-indices), $Q_j$ is a polynomial in $J_*$, with scalar coefficients holomorphic where the associated two groups of eigenvalues stay apart.

**Choice of scalar functions.** In the coordinates $(u,v,b)$ of [(29.4.8)](#equation-inner-matrices-with-polynomial-inverse-coefficients-preparing-a-constant-right-side-2) set

$$
J_*=\mathcal C^{-1}{\operatorname{diag}}(\Lambda_U,\Lambda_V,\Lambda_B){\mathcal C} .
$$

 The diagonal entries of $\Lambda_B$ are denoted by $\lambda_i,\ 1\le i\le n$. The functions will approximate respectively

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-one-rational-matrix-for-all-the-2"></a>

$$
1/2,\qquad 1/2+\tau,\qquad 1/2+\tau p_i(t)
\tag{29.4.16}
$$

 on a fixed compact disk $\{|t|\le r_*<1\}$ containing $K_*$ and all poles of ${\mathcal C},\mathcal C^{-1}$ in ${\mathbb D}$ in its interior. Include $a,-b_0$ there as well. First choose $\tau>0$ sufficiently small that all targets in [(29.4.16)](#equation-inner-matrices-with-polynomial-inverse-coefficients-one-rational-matrix-for-all-the-2) have norm less than $3/4$ on ${\overline{\mathbb D}}$. Decrease it further so that conjugating their differences from $1/2$ by ${\mathcal C}$ on $|t|=r_*$ gives norm below $1/8$. All choices at this step can depend on the finite example.

The approximants will match the respective targets at zero through order $2d_n$, and in value at every pole $p_i=1$.

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-many-zeros-with-prescribed-jets"></a>

### (x) Many zeros with prescribed jets

For each polynomial target $f$ use

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-many-zeros-with-prescribed-jets"></a>

$$
\lambda(t)=\frac{f(t)+\omega J(t)}
                {1+\omega J(t)\overline{f(1/\bar t)}} ,
                     \qquad |\omega|=1,
\tag{29.4.17}
$$

 where $J$ is a large power of $t$ times the Blaschke product of the points $p_i=1$. At zero the power clears all poles of the reflection and gives the stated jets. On the circle the term added to 1 has modulus $<3/4$, hence everywhere on ${\overline{\mathbb D}}$ by the maximum principle. The quotient is regular, has modulus one on the circle, and is a finite Blaschke product. It approximates $f$ arbitrarily closely on $|t|\le r_*$, uniformly in $\omega$, as the power tends to infinity.

All entries can be made distinct as functions, with more than $k$ simple zeros each, disjoint from $0,a,-b_0$ and from the zeros of other entries. Indeed $J$ and $f$ have no common zero by the positive values of [(29.4.16)](#equation-inner-matrices-with-polynomial-inverse-coefficients-one-rational-matrix-for-all-the-2) at zero and the choice of $\tau$ on ${\overline{\mathbb D}}$ (take $\tau\max_i{\left\|p_i\right\|_{\infty}}<1/4$). Avoid finitely many phases using the critical values of $f/J$ and the previously chosen zeros. Rouché's theorem gives as many zeros in the disk as $J$ has. Choose the power large enough for all the accuracy requirements, including [§29.4(xi)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-recovering-each-selected-projection).

**Checking the apparent poles.** For $J_*e$ the new $u,v$ are $\Lambda_U u,\Lambda_V v$. The $x$ coordinate is

$$
W^{-1}\big(\Lambda_B W x
 +\Lambda_B X\alpha(u)-X\alpha(\Lambda_U u)
 +\Lambda_B Y\alpha(v)-Y\alpha(\Lambda_V v)\big).
$$

 At zero the terms with $X$ are regular since in row $i$ the entries of $\Lambda_B,\Lambda_U$ used agree with $1/2$ through order $2d_i$, using $m_i>2d_i$. At $p_i=1$ the two terms with $Y$ have cancelling residues in row $i$ by [(29.4.16)](#equation-inner-matrices-with-polynomial-inverse-coefficients-one-rational-matrix-for-all-the-2). Use [(29.4.7)](#equation-inner-matrices-with-polynomial-inverse-coefficients-preparing-a-constant-right-side) for the remaining coordinates. This proves regularity. Equation [(29.4.12)](#equation-inner-matrices-with-polynomial-inverse-coefficients-preserving-the-constant-vector) gives innerness, and the $1/4$ bound follows on $|t|=r_*$ by sufficiently close approximation and then inside by the maximum principle.

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-recovering-each-selected-projection"></a>

### (xi) Recovering each selected projection

For each $j$ group the eigenvalues into two lists,

$$
\mathcal U=\{\text{entries of }\Lambda_U,\ \lambda_i:i>j\},
       \quad
       \mathcal V=\{\text{entries of }\Lambda_V,\ \lambda_i:i\le j\}.
$$

 For $t\in K_*$ satisfying [(29.4.4)](#equation-inner-matrices-with-polynomial-inverse-coefficients-separating-low-and-high-indices), the targets [(29.4.16)](#equation-inner-matrices-with-polynomial-inverse-coefficients-one-rational-matrix-for-all-the-2) in the two lists stay apart. Indeed, after subtracting $1/2$ and dividing by $\tau$, the first list has 0 and values of modulus at most $\exp(-m_i/(2d_i))$ for high indices. The second list has 1 and values of modulus at least $\exp(-3m_i/(2d_i))$ for low indices. Since $m_i/d_i=4^i$, the largest of the high bounds is smaller than the smallest of the low bounds. This includes the extreme cuts by simply using 0 or 1 for the list without variable entries.

There are only finitely many cuts. The minimum distance between the two groups on their respective compact sets is positive for the targets. Choose the approximation error in [(29.4.17)](#equation-inner-matrices-with-polynomial-inverse-coefficients-many-zeros-with-prescribed-jets) less than one fourth of that minimum, ignoring empty sets. No lower bound independent of $n$ for the distance is used.

**Polynomial recovery.** Let $P_1(\zeta),P_0(\zeta)$ be the monic products of $\zeta-\lambda(t)$ over the first and second lists. Where the groups stay apart these are relatively prime. There is a unique polynomial $b_t$ of degree less than $\dim K$ with

$$
b_t=1\bmod P_1,\qquad b_t=0\bmod P_0 .
$$

 Its coefficients are holomorphic in $t$. Indeed taking these two remainders is a square linear map with holomorphic entries and nonzero determinant. Now $b_t(J_*)=Q_j(t)$ where [(29.4.8)](#equation-inner-matrices-with-polynomial-inverse-coefficients-preparing-a-constant-right-side-2) is regular, and the same follows everywhere in the selected region by continuity. In particular [(29.4.11)](#equation-inner-matrices-with-polynomial-inverse-coefficients-a-uniformly-bounded-change-of-basis-3) and the two equations in [(29.4.10)](#equation-inner-matrices-with-polynomial-inverse-coefficients-a-uniformly-bounded-change-of-basis-2) hold for the polynomial projection.

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-the-norm-used-at-a-vertex"></a>

### (xii) The norm used at a vertex

For $0\le i\le r,\ 0\le j\le l$ use the following subspace of $H^2(K)$.

$$
\mathcal M_{ij}=\{H e:\ e\in H^2(K),\
                C_1 e\in\beta^i H^2,\quad C_2 e\in\gamma^j H^2\}.
$$

 Use vector values of the appropriate dimension. There is a square rational inner matrix $J_{ij}$ with

$$
\mathcal M_{ij}=J_{ij}H^2(K),\qquad J_{00}=I .
$$

 Indeed impose one zero at a time. If the current matrix is $J$, for the next $\beta$-condition after $i'$ steps take $P$ projecting onto the orthogonal complement of the kernel of $(\beta^{-i'} C_1 H^{-1} J)(a)$. The apparent pole has already been removed. Replace $J$ by $J(I-P+\beta P)$. This gives exactly the extra condition by division at $a$, preserving the previous conditions. The same construction works for $\gamma,-b_0,C_2$. The inverse is regular except possibly at $a,-b_0$.

At $t\ne a,-b_0$, define the pointwise norm

$$
|e|_{ij}=|e|+|\beta|^{-i}|C_1 e|+|\gamma|^{-j}|C_2 e| .
$$

 We have absolute bounds

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-the-norm-used-at-a-vertex"></a>

$$
c |e|_{ij}\le |J_{ij}^{-1} H e|
                                \le C |e|_{ij}.
\tag{29.4.18}
$$

 For the first use the analytic matrices

$$
H^{-1}J_{ij},\quad \beta^{-i} C_1 H^{-1}J_{ij},
                        \quad \gamma^{-j} C_2 H^{-1}J_{ij}.
$$

 Their boundary norms are uniformly bounded, hence so are their disk norms. We give the reverse inequality separately, since it requires control of the joint kernel.

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-extending-a-value-with-uniform-control"></a>

### (xiii) Extending a value with uniform control

Fix $t\ne a,-b_0$ in the disk and a vector $e\in K$. Take a right inverse $Z$ of ${\mathcal B}(t)$ of norm at most $C$ as in [§29.4(vi)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-the-cancellation-at-a-cut). Set $u=C_1e,\ v=C_2(t)e$. Grouping the last three entries together, subtract

$$
e_1=(u,Zu),\qquad e_2=(0,-Zv)
$$

 from $e$. Then $C_2(t)e_1=0,\ C_1 e_2=0$, and the other two images are $u,v$. Thus $e-e_1-e_2=(0,A(t)z,0)$, with $|z|\le C|e|$ by [(29.4.6)](#equation-inner-matrices-with-polynomial-inverse-coefficients-separating-low-and-high-indices-3). For a variable $\zeta$ use

$$
\begin{aligned}
 E(\zeta)={}&(0,A(\zeta)z,0)\\
 &+\frac{\beta(\zeta)^i}{\beta(t)^i}
                            ({\mathcal B}(\zeta)Zu,Zu)\\
 &+\frac{\gamma(\zeta)^j}{\gamma(t)^j}(0,-Zv).
\end{aligned}
$$

 We have $E(t)=e$ and ${\left\|E\right\|_{\infty}}\le C|e|_{ij}$. For every $\zeta$ the second term has $C_2$-image zero and the third has $C_1$-image zero. It follows that $HE\in\mathcal M_{ij}$. Therefore $J_{ij}^{-1} H E$ is holomorphic, and on the circle has norm at most $C|e|_{ij}$. Evaluation at $t$ proves [(29.4.18)](#equation-inner-matrices-with-polynomial-inverse-coefficients-the-norm-used-at-a-vertex). $\square$

**A consequence.** If a pointwise matrix $A_*$ on $K$ has norm at most $B$ and $C_s A_*=L_s C_s$, ${\left\|L_s\right\|}\le B$ for $s=1,2$, then it acts on $|\cdot|_{ij}$ with norm at most $B$. In particular this holds with uniform bounds for $J_*$, and for its inverse on $K_*$ by [(29.4.15)](#equation-inner-matrices-with-polynomial-inverse-coefficients-one-rational-matrix-for-all-the) and [(29.4.16)](#equation-inner-matrices-with-polynomial-inverse-coefficients-one-rational-matrix-for-all-the-2)–[(29.4.17)](#equation-inner-matrices-with-polynomial-inverse-coefficients-many-zeros-with-prescribed-jets). For the inverse use that $\Lambda_U,\Lambda_V$ have diagonal entries bounded away from zero there, which we can ensure by the approximation on $|t|\le r_*$.

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-two-finite-weighted-shifts"></a>

### (xiv) Two finite weighted shifts

Put a copy of $K$ at each vertex $(i,j)$ and take their orthogonal sum ${\mathcal H}$. Use cyclic indexing modulo $p,q$. Away from $a,-b_0$ change coordinates at each vertex by

$$
e=H^{-1}J_{ij} f .
$$

 Here $f$ is the original input. By [(29.4.18)](#equation-inner-matrices-with-polynomial-inverse-coefficients-the-norm-used-at-a-vertex) its Euclidean norm is uniformly equivalent to $|e|_{ij}$.

Define $S,T$ in the $e$-coordinates. The arrows giving all their blocks are

$$
\begin{array}{c|c|c}
       &\text{edge}&\text{matrix}\\ \hline
 S&i<r,\ (i,j)\to(i+1,j)&\beta I\\
 S&(r,j)\to(0,j)&J_*\\
 T&j<l,\ (i,j)\to(i,j+1)&\gamma I\\
 T&(i,l)\to(i,0)&I .
\end{array}
$$

 For example, the wrapping block of $S$ in the original coordinates is $J_{0j}^{-1} H J_* H^{-1} J_{rj}$. Every block is rational and regular on the closed disk. Indeed the listed maps preserve the required divisibility conditions from the starting space to the destination, using [(29.4.15)](#equation-inner-matrices-with-polynomial-inverse-coefficients-one-rational-matrix-for-all-the) on the first return. This removes every possible pole of the destination inverse, by applying the block to constant vectors. All blocks are unitary on the circle by [(29.4.12)](#equation-inner-matrices-with-polynomial-inverse-coefficients-preserving-the-constant-vector), [(29.4.15)](#equation-inner-matrices-with-polynomial-inverse-coefficients-one-rational-matrix-for-all-the) and innerness of the $J_{ij}$. Thus $S,T$ are rational inner and commute, as seen from the table.

We have

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-two-finite-weighted-shifts"></a>

$$
S^p=\beta^r\widehat J_*,\qquad T^q=\gamma^l I,
\tag{29.4.19}
$$

 where a hat denotes the same matrix at each vertex in the $e$-coordinates. The $T$-matrix is invertible off $-b_0$, and $S$ is invertible at $-b_0$ by the local bound on $\widehat J_*^{-1}$ from [§29.4(xiii)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-extending-a-value-with-uniform-control) and [(29.4.14)](#equation-inner-matrices-with-polynomial-inverse-coefficients-where-a-local-inverse-is-needed). Equivalently, take determinants in [(29.4.19)](#equation-inner-matrices-with-polynomial-inverse-coefficients-two-finite-weighted-shifts), extending by continuity. The determinants have no common zero on ${\overline{\mathbb D}}$. Clear denominators, apply the polynomial Euclidean algorithm and divide by the common factor, which has no disk or circle zero. Adjugates give a right inverse pair of finite norm.

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-choosing-the-inverse-on-a-disk"></a>

### (xv) Choosing the inverse on a disk

Choose a center in ${\mathbb D}$. Take a pseudohyperbolic disk of fixed positive radius there on which [(29.4.4)](#equation-inner-matrices-with-polynomial-inverse-coefficients-separating-low-and-high-indices) holds for a single split, as in [§29.4(iii)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-separating-low-and-high-indices). Decrease the absolute radius if necessary so the moduli of $\beta^r,\gamma^l$ change by less than $1/10$ from their center values. This is possible by Schwarz–Pick. There are three cases.

**If $\boldsymbol{|\gamma|^l\ge7/10}$ at the center,** this power has modulus at least $3/5$ on the disk. By [(29.4.19)](#equation-inner-matrices-with-polynomial-inverse-coefficients-two-finite-weighted-shifts) the choice

$$
D_{\rm inv}=0,\qquad
            E_{\rm inv}=T^{-1}=\gamma^{-l} T^{q-1}
$$

 works since $T$ is contractive. In all remaining cases the disk lies in $K_*$. Thus $\widehat J_*=\beta^{-r}S^p$ is regular by [(29.4.14)](#equation-inner-matrices-with-polynomial-inverse-coefficients-where-a-local-inverse-is-needed), with uniformly bounded inverse by [§29.4(xiii)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-extending-a-value-with-uniform-control)–[§29.4(xiv)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-two-finite-weighted-shifts). This also holds at $-b_0$ by continuity.

**If now $\boldsymbol{|\beta|^r\ge7/10}$ at the center,** the first matrix suffices. Take

$$
D_{\rm inv}=S^{-1}=\beta^{-r}\widehat J_*^{-1} S^{p-1},
                           \qquad E_{\rm inv}=0 .
$$

 The power of $\beta$ is bounded below in modulus by $3/5$ and $S$ is contractive. The Cayley–Hamilton identity writes $S^{-1}$ as a polynomial in $S$ with scalar coefficients holomorphic on the disk.

**Otherwise** both powers have modulus below $4/5$ throughout the disk. Thus $|\beta|,|\gamma|\ge1/2$ by [(29.4.14)](#equation-inner-matrices-with-polynomial-inverse-coefficients-where-a-local-inverse-is-needed). Write $Q$ for the selected $Q_j$ of [§29.4(iv)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-preparing-a-constant-right-side). By [§29.4(xi)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-recovering-each-selected-projection) $\widehat Q=b_t(\beta^{-r}S^p)$. Set

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-choosing-the-inverse-on-a-disk"></a>

$$
D_{\rm inv}=S^{-1}(I-\widehat Q),\qquad
 E_{\rm inv}=T^{-1}\widehat Q .
\tag{29.4.20}
$$

 These give $SD_{\rm inv}+TE_{\rm inv}=I$ and have the required polynomial form since $S,T$ are invertible here.

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-estimating-the-reverse-shifts"></a>

### (xvi) Estimating the reverse shifts

In [(29.4.20)](#equation-inner-matrices-with-polynomial-inverse-coefficients-choosing-the-inverse-on-a-disk) a coefficient of the scalar polynomial representing $\widehat Q$ could have very large modulus. Instead estimate the maps in the norms [(29.4.18)](#equation-inner-matrices-with-polynomial-inverse-coefficients-the-norm-used-at-a-vertex), using

$$
C_1 Q=C_1,\quad C_2 Q=0,\quad
      C_1(I-Q)=0,\quad C_2(I-Q)=C_2,\quad {\left\|Q\right\|}\le C.
$$

 These follow from [(29.4.10)](#equation-inner-matrices-with-polynomial-inverse-coefficients-a-uniformly-bounded-change-of-basis-2)–[(29.4.11)](#equation-inner-matrices-with-polynomial-inverse-coefficients-a-uniformly-bounded-change-of-basis-3).

**Reverse first shift.** For the nonwrapping edges and the return, respectively, we have

$$
\begin{aligned}
    |\beta^{-1}(I-Q)e|_{ij}&\le C|e|_{i+1,j} \qquad (i<r),\\
              |J_*^{-1}(I-Q)e|_{rj}&\le C|e|_{0j}.
 \end{aligned}
$$

 Indeed the $C_1$ term vanishes even on the return edge where $|\beta|^{-r}$ can be large. The $C_2$ term has the same weight on the input and output. Use $|\beta|\ge1/2$ and the bounds for $J_*^{-1},\Lambda_V^{-1}$ in [§29.4(xiii)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-extending-a-value-with-uniform-control).

**Reverse second shift.** Similarly

$$
\begin{aligned}
        |\gamma^{-1} Qe|_{ij}&\le C |e|_{i,j+1}\qquad (j<l),\\
                         |Qe|_{il}&\le C |e|_{i0}.
 \end{aligned}
$$

 Here the $C_2$ term vanishes on the return edge and the $C_1$ term retains its weight. These estimates use $|\gamma|\ge1/2$.

Each of the two operators moves different vertices to different vertices. Therefore [(29.4.18)](#equation-inner-matrices-with-polynomial-inverse-coefficients-the-norm-used-at-a-vertex) and the orthogonal sum give

$$
{\left\|D_{\rm inv}\right\|}+{\left\|E_{\rm inv}\right\|}\le C
$$

 throughout the disk. The three cases prove assertion 1. $\square$

In particular the pointwise row bound $SS^*+TT^*\ge cI$ holds. [§29.4(xvii)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-extracting-one-coefficient-per-row) shows that the local equations can nevertheless be costly to solve on the whole disk.

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-extracting-one-coefficient-per-row"></a>

### (xvii) Extracting one coefficient per row

Use the constant vector $h_*$ from [(29.4.13)](#equation-inner-matrices-with-polynomial-inverse-coefficients-preserving-the-constant-vector-2) at vertex $(0,0)$, zero elsewhere. Suppose $S\xi+T\eta$ equals this vector. The two incoming edges give

$$
e'=J_* H^{-1} J_{r0}\xi_{r0},\quad
 e''=H^{-1}J_{0l}\eta_{0l}=(u',x,y,\sigma),\quad
 e'+e''=H^{-1}h_* .
$$

 By [(29.4.15)](#equation-inner-matrices-with-polynomial-inverse-coefficients-one-rational-matrix-for-all-the) and the vertex conditions $C_1 e'=\beta^r b_1,\ C_2 e''=\gamma^l b_2$, with

$$
\left\|b_1\right\|_{H^2}+\left\|b_2\right\|_{H^2}+\left\|y\right\|_{H^2}
                  \le C\left\|(\xi,\eta)\right\|_{H^2}
$$

 by the circle estimates. Since $C_1 e''=u-\beta^r b_1$, equation [(29.4.7)](#equation-inner-matrices-with-polynomial-inverse-coefficients-preparing-a-constant-right-side) gives

$$
y-Gx=V\big(u_0+D u_1-\beta^r\alpha(b_1)
                                     -\gamma^l\alpha(b_2)\big).
$$

 Apply the contraction $\mathcal R b=\int_{\mathbb T} D^* b\,dm=(\widehat{b}_i(d_i))_i$. We have $\mathcal R Gx=0$ since $D M D$ has strictly higher powers than $d_i$ in row $i$, and

$$
\mathcal R V(u_0+D u_1)=L(\mathcal R u_0+v_*),\qquad
             |L(\mathcal R u_0+v_*)|\ge(3/4){\left\|L\right\|}
$$

 by [(29.4.13)](#equation-inner-matrices-with-polynomial-inverse-coefficients-preserving-the-constant-vector-2) and $u_1(0)=v_*$. For either $\theta=\beta^r,\gamma^l$ we have

$$
|\mathcal R (V\theta b)|
 \le 2^{d_n}\left\|(V\theta b)(\,\cdot\,/2)\right\|_{H^2}
 \le 2^{d_n}{\left\|L\right\|}\,\mathrm e^{-N/3}\left\|b\right\|_{H^2}\le C\left\|b\right\|_{H^2}.
$$

 The first step rescales the selected coefficients. The next uses [(29.4.14)](#equation-inner-matrices-with-polynomial-inverse-coefficients-where-a-local-inverse-is-needed) and the circle norm of $V$. The last follows by the choice of $N$. Consequently

$$
c\log n\le (3/4){\left\|L\right\|}\le C\left\|(\xi,\eta)\right\|_{H^2}.
$$

 Divide the right side data by $|h_*|<2$ and adjust the constant to obtain assertion 2. $\square$

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-detecting-the-first-eigenvalue"></a>

### (xviii) Detecting the first eigenvalue

We finish with the restriction on polynomial matrices commuting with the constructed pair. In this section we use the rational continuation to the complex plane.

Outside a finite set of parameters, each diagonal entry $\lambda$ of [(29.4.15)](#equation-inner-matrices-with-polynomial-inverse-coefficients-one-rational-matrix-for-all-the), including the entries on the $b$ block, gives exactly $pq$ one-dimensional joint eigenlines with eigenvalues $s,v$ given by

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-detecting-the-first-eigenvalue"></a>

$$
s^p=\beta^r\lambda,\qquad v^q=\gamma^l.
\tag{29.4.21}
$$

 Indeed in the coordinates [(29.4.8)](#equation-inner-matrices-with-polynomial-inverse-coefficients-preparing-a-constant-right-side-2) the two cycles on that component are scalar weighted shifts in separate indices. They have all the indicated roots, each simple in its own index. Different entries $\lambda$ are distinct rational functions and hence differ except at finitely many points. We exclude all zeros and poles of the functions in [(29.4.21)](#equation-inner-matrices-with-polynomial-inverse-coefficients-detecting-the-first-eigenvalue), all coincidences of different entries, and all singular parameters for the matrices and changes of coordinates.

Suppose $Z(t)$ is a matrix polynomial of degree at most $k$ commuting with $S,T$ in the disk. It commutes by rational identity everywhere they are defined. On each joint eigenline it acts by a scalar $z(t;s,v)$, locally holomorphic for holomorphic choices of $s,v$. This follows from the simple joint eigenlines, or directly from the scalar cycles. Even at parameters near a singular change of coordinates,

$$
|z(t;s,v)|\le {\left\|Z(t)\right\|}\le C_Z(1+|t|)^k .
$$

Fix an entry $\lambda$ and local branches $s,v$. For $0\le i<p,\ 0\le j<q$, put

$$
c_{ij}=\frac1{pq}\sum_{\omega^p=\eta^q=1}
        \omega^{-i}\eta^{-j} z(t;\omega s,\eta v).
$$

 Changing branches multiplies this by a $pq$-th root of unity. Thus $c_{ij}^{pq}$ is single valued, extends at every excluded finite point by boundedness, and is a polynomial of degree at most $kpq$ by its growth at infinity.

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-a-pair-of-vanishing-orders"></a>

### (xix) A pair of vanishing orders

Fix $1\le i<p$ and any $j$. At a simple zero $t_0$ of $\lambda$, use $t=t_0+u^p$. Then $s=uA(t)$ with $A$ holomorphic and nonzero near $t_0$, while $v$ can be taken holomorphic and nonzero in $t$. This uses the exclusions in [§29.4(ix)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-one-rational-matrix-for-all-the-cuts). For each $\eta^q=1$, the scalar $z(t;s,\eta v)$ extends holomorphically in $u$ through zero by boundedness. Replacing $s$ by $\omega s$ corresponds to replacing $u$ by $\omega u$. Thus the sum in $\omega$ keeps only terms in $u$ of degree congruent to $i\bmod p$. It follows that

$$
\operatorname{ord}_{t_0} c_{ij}^{pq}\ge iq.
$$

At the reflected pole $t_1=1/\bar t_0$ the same argument uses $t=t_1+u^p$ and $s=u^{-1}A(t)$ with a new unit $A$. The pole is finite and neither $\beta$ nor $\gamma$ has a pole or zero there. Now replacing $s$ by $\omega s$ requires $u\mapsto\omega^{-1}u$, so the degrees retained are congruent to $-i\bmod p$. This gives

$$
\operatorname{ord}_{t_1} c_{ij}^{pq}\ge(p-i)q .
$$

 Each zero and reflected pole together account for at least $pq$ zeros with multiplicity. There are more than $k$ such pairs. Hence the polynomial vanishes identically.

By finite Fourier inversion the eigenvalue of $Z$ is independent of $s$ for each fixed $\lambda,v$. All sums and products of these polynomial matrices have the same property at any generic parameter. The matrix $S$ distinguishes all $p$ choices of $s$ and so lies outside that algebra. This proves assertion 3 and the theorem. $\square$

**Scope.** The argument also excludes rational commuting matrices with a common scalar denominator and all degrees at most $k$. Clear the denominator before applying the result. We have only excluded these representations on the given space.

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-lifting-a-solution-at-just-the-origin"></a>

### (xx) Lifting a solution at just the origin

The degree argument does not apply to arbitrary holomorphic commuting matrices. We can nevertheless exclude a large class of uniformly bounded representations. The next result uses the specific matrices constructed above.

<a id="proposition-lifting-a-solution-at-just-the-origin"></a>

#### Proposition 29.4.2.

 There are absolute constants $c_0,c>0$ such that if $D_0,E_0$ are bounded holomorphic matrices on ${\mathbb D}$ with

$$
[D_0,S^p]=0 \text{ on }{\mathbb D},\qquad
                    {\left\|(S D_0+T E_0)(0)-I\right\|}\le c_0 ,
$$

 then

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-lifting-a-solution-at-just-the"></a>

$$
M_0:={\left\|D_0\right\|_{\infty}}+{\left\|E_0\right\|_{\infty}}
                                           \ge c\log n .
\tag{29.4.22}
$$

 There is no commutation hypothesis on $E_0$. The equation is imposed only at the origin, even allowing a small error. In contrast the local solutions from [(29.4.20)](#equation-inner-matrices-with-polynomial-inverse-coefficients-choosing-the-inverse-on-a-disk) satisfy the exact equation in a full disk about it. Thus there is a cost to extending the coefficients while retaining commutation, even if the equation is discarded elsewhere.

**Proof.** Let $I_0$ include $K$ at vertex $(0,0)$ and $P_0=I_0^*$. Write

$$
Z=H^{-1}P_0 S D_0 I_0 H,\qquad
        Z'=H^{-1}P_0 T E_0 I_0 H.
$$

 Both matrix functions have norm at most $C M_0$. Since $S D_0$ commutes with $S^p$, equation [(29.4.19)](#equation-inner-matrices-with-polynomial-inverse-coefficients-two-finite-weighted-shifts) shows that $Z$ commutes with $J_*$. At generic parameters the diagonal entries in [(29.4.15)](#equation-inner-matrices-with-polynomial-inverse-coefficients-one-rational-matrix-for-all-the) are distinct. Hence ${\mathcal C} Z\mathcal C^{-1}$ is diagonal, so

$$
C_1 Z=A_U C_1,\qquad C_2 Z=A_V C_2
$$

 for diagonal matrices $A_U,A_V$. They are holomorphic everywhere. In fact each can be recovered by applying its left side to $e=(u,0,0,0)$, since $C_1 e=C_2 e=u$. Use analytic continuation for the identities.

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-why-the-higher-coefficients-disappear"></a>

### (xxi) Why the higher coefficients disappear

Apply $Z$ to $e_*=((0,v_*),0,0,0)$ from [§29.4(vii)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-preserving-the-constant-vector) and let $x,y$ denote its output in those two blocks. The diagonal property gives

$$
C_1 Z e_*=(0,a(t)),\quad C_2 Z e_*=(0,b(t)),\qquad
              y-Gx=V D(a-b).
$$

 Here $D$ is the matrix of powers in [§29.4(ii)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-a-triangular-matrix-and-its-adjoint). Extracting the same coefficients as in [§29.4(xvii)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-extracting-one-coefficient-per-row) gives the exact identity

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-why-the-higher-coefficients-disappear"></a>

$$
\mathcal R y=L(a(0)-b(0)).
\tag{29.4.23}
$$

 In particular the norm on the right is at most $C M_0$. The zero first blocks are essential to this identity.

The two incoming edges at $(0,0)$ show that

$$
{\left\|\beta^{-r} C_1 Z\right\|_{\infty}}+
                      {\left\|\gamma^{-l} C_2 Z'\right\|_{\infty}}\le C M_0 .
$$

 Indeed for $C_1 Z$ the factor before $D_0 I_0 H$ at the incoming vertex is $\Lambda_U C_1 H^{-1} J_{r0}$, divisible by $\beta^r$. For $C_2 Z'$ use $C_2 H^{-1}J_{0l}$. Both quotients are bounded by their circle norms. Thus [(29.4.14)](#equation-inner-matrices-with-polynomial-inverse-coefficients-where-a-local-inverse-is-needed) and the equation at zero yield

$$
|a(0)|+|b(0)-v_*|\le C(M_0\mathrm e^{-N/3}+c_0).
$$

 For the second term use ${\left\|Z(0)+Z'(0)-I\right\|}\le C c_0$. By [(29.4.23)](#equation-inner-matrices-with-polynomial-inverse-coefficients-why-the-higher-coefficients-disappear),

$$
{\left\|L\right\|}\le C M_0+C{\left\|L\right\|}(M_0\mathrm e^{-N/3}+c_0).
$$

 Since ${\left\|L\right\|}\mathrm e^{-N/3}$ is bounded, choose an absolute $c_0$ small enough to absorb the last error. This proves [(29.4.22)](#equation-inner-matrices-with-polynomial-inverse-coefficients-lifting-a-solution-at-just-the). $\square$

A direct consequence is that the local inverse at the origin cannot have a uniformly bounded lift to the analytic joint commutant. [§29.4(xxii)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-commuting-lifts-on-a-larger-space) and [§29.4(xxiii)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-a-solution-on-the-two-axes) explain why such a lift is automatic for two scalar models, even after compression.

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-commuting-lifts-on-a-larger-space"></a>

### (xxii) Commuting lifts on a larger space

Let $S',T'$ be bounded holomorphic matrices on a possibly larger finite dimensional space. Suppose there are bounded holomorphic matrices $I_*,P_*$ of compatible sizes such that

$$
P_* I_*=I,\qquad S'I_*=I_* S,\quad P_*S'=S P_* ,
   \qquad T'I_*=I_* T,\quad P_*T'=T P_* .
$$

 Thus our pair is an analytic direct summand of the larger one. Set $B_*={\left\|P_*\right\|_{\infty}}{\left\|I_*\right\|_{\infty}}$. The case of the original space is included by using identities.

**Compression.** If $D',E'$ are bounded analytic matrices, $D'$ commutes with $S'$ throughout the disk, and $S'D'+T'E'=I$ at zero, then $D_0=P_* D'I_*, E_0=P_* E'I_*$ satisfy the hypotheses of [(29.4.22)](#equation-inner-matrices-with-polynomial-inverse-coefficients-lifting-a-solution-at-just-the). In particular

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-commuting-lifts-on-a-larger-space"></a>

$$
B_*({\left\|D'\right\|_{\infty}}+{\left\|E'\right\|_{\infty}})\ge c\log n .
\tag{29.4.24}
$$

**One free contraction.** Suppose $W(t)$ is a holomorphic contraction commuting with $S'$ and $S'(0)=f(W(0)),\ T'(0)=g(W(0))$. Here $f,g$ are in the disk algebra and $\delta\le |(f,g)|\le 1$ on ${\overline{\mathbb D}}$. The disk corona theorem [[11]](../references.md#ref-carleson-corona) gives $f d+g e=1$ with $d,e$ in the disk algebra and norms at most $C_\delta$. To get disk algebra solutions dilate a bounded solution and divide by the resulting scalar dot product, uniformly close to 1 by continuity of $f,g$. Take $D'=d(W), E'=e(W)$ on the whole disk. Then [(29.4.24)](#equation-inner-matrices-with-polynomial-inverse-coefficients-commuting-lifts-on-a-larger-space) gives

<a id="equation-inner-matrices-with-polynomial-inverse-coefficients-commuting-lifts-on-a-larger-space-2"></a>

$$
B_* C_\delta\ge c\log n.
\tag{29.4.25}
$$

 This applies in particular to $S'=f_1(t,W),T'=f_2(t,W)$ for bidisk algebra data with these bounds, taking the slice at $t=0$. The same argument works with a fixed upper bound other than 1 by rescaling.

<a id="subsection-inner-matrices-with-polynomial-inverse-coefficients-a-solution-on-the-two-axes"></a>

### (xxiii) A solution on the two axes

Let $X,Y$ be analytic commuting contractions commuting with $S'$, with $X(0)Y(0)=0$. Suppose

$$
S'(0)=f(X(0),Y(0)),\qquad
             T'(0)=g(X(0),Y(0))
$$

 for bidisk algebra functions $F=(f,g)$ with $\delta\le |F|\le1$ on the two closed coordinate disks. Evaluation here only uses restrictions to those axes. In fact, for any such scalar function $u$ its value at the pair at zero is

$$
u(X(0),0)+u(0,Y(0))-u(0,0)I ,
$$

 as follows first for monomials and then by continuity.

Choose a column $c_*$ of length at most $1/\delta$ with $F(0,0)c_*=1$. On each axis choose a disk algebra column $h$ solving the equation with bound $C_\delta$ as in [§29.4(xxii)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-commuting-lifts-on-a-larger-space). Replace it on that axis by

$$
h+(I-h F)(c_*-h(0)).
$$

 This still solves the equation, has value $c_*$ at zero and retains a bound depending only on $\delta$. Writing the two adjusted columns as $h_1,h_2$, the entries of $h_1(X)+h_2(Y)-c_* I$ now give $D',E'$ as in [§29.4(xxii)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-commuting-lifts-on-a-larger-space). Thus [(29.4.25)](#equation-inner-matrices-with-polynomial-inverse-coefficients-commuting-lifts-on-a-larger-space-2) holds for these representations too, including the pencils in [§29.4(i)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-why-the-scalar-problem-is-different) and their analytic direct summands.

**Norms.** For clarity, disk algebra evaluation at a contraction $A$ has norm at most one. A polynomial of degree $d$ can be tested on a unitary on $d+1$ copies of the space. On vectors with last component zero use the isometry

$$
(x_0,x_1,\ldots,x_{d-1},0)
       \mapsto(Ax_0,(I-A^*A)^{1/2}x_0,x_1,\ldots,x_{d-1})
$$

 and extend it unitarily. Compression of its first $d$ positive powers to the first copy gives the powers of $A$. The unitary norm bound and uniform polynomial approximation give the claim. For analytic $A(t)$ the same approximation also gives holomorphic dependence in $t$.

<a id="section-affine-pencils"></a>

## 29.5. Affine pencils

In half-plane coordinates, restrict the imaginary parts to a fixed ratio interval. The norm on this region is recovered by pencils with a real symmetric leading matrix whose spectrum lies in the two endpoints. Exhausting the positive ratios gives the full test.

Write ${\mathbb H}=\{t:{\operatorname{Im}} t>0\}$. Let $F=(f_1,\ldots,f_m)$ be a bounded analytic row on $\mathbb H^2$. For an open subset $\Omega$ write $M_\Omega(F)$ for the infimum of $\sup_\Omega |G|$ over holomorphic columns solving $FG=1$ there. Allow infinite cost. The Cayley maps identify $M_{\mathbb H^2}$ with the bidisk cost.

<a id="theorem-affine-pencils"></a>

#### Theorem 29.5.1.

 Fix $0<a<b<\infty$ and put

$$
{\Omega_{a,b}}=\{(t,s):{\operatorname{Im}} t>0,\quad a{\operatorname{Im}} t<{\operatorname{Im}} s<b{\operatorname{Im}} t\}.
$$

 For finite real symmetric matrices $A,B$ with $\operatorname{spec} A\subset\{a,b\}$, form the analytic row

$$
F_{A,B}(t)=\big(f_1(t,tA+B),\ldots,f_m(t,tA+B)\big).
$$

 Denote by ${\mathfrak C}(F;A,B)$ its minimum analytic right inverse cost in operator norm on ${\mathbb H}$. Then

<a id="equation-affine-pencils"></a>

$$
\boxed{\begin{aligned}
     M_{{\Omega_{a,b}}}(F)&=\sup_{A,B}{\mathfrak C}(F;A,B),\\
     M_{\mathbb H^2}(F)&=\sup_{j\ge2}\ \sup_{\operatorname{spec}A
                        \subset\{1/j,j\},\, B}{\mathfrak C}(F;A,B).
  \end{aligned}}
\tag{29.5.1}
$$

 All sizes enter, and the second line uses integers $j$. The matrices of the right inverse are free to be noncommuting.

**A second result.** The two real boundary variables give unitarily equivalent Hardy spaces on each pencil. If their frequency cutoffs are matched by any intermediate slope, the squared difference, integrated over all logarithmic scales, is bounded by $\log(b/a)$ times the squared norm. [§29.5(x)](#subsection-affine-pencils-an-exact-unitary-change-of-variables)–[§29.5(xiv)](#subsection-affine-pencils-an-integrated-estimate-for-all-cutoffs) give the operator identity and the estimate.

<a id="subsection-affine-pencils-why-two-endpoint-slopes-suffice"></a>

### (i) Why two endpoint slopes suffice

Use Euclidean norms and their induced operator norms. For $t\in{\mathbb H}$ the matrix $Y(t)=tA+B$ satisfies ${\operatorname{Im}} Y(t)=({\operatorname{Im}} t)A$, where ${\operatorname{Im}} L=(L-L^*)/(2i)$. It has spectrum in ${\mathbb H}$ and its Cayley transform is a strict contraction. Evaluation in the second argument uses the ordinary holomorphic matrix calculus. It is holomorphic in $t$, as one sees using local contours. Each bounded scalar function of $s\in{\mathbb H}$ has matrix norm at most its supremum norm under this calculus. This holds also for rows and columns by the one-variable unitary dilation inequality.

**An elementary verification.** For a contraction $C$, on $d+1$ copies of its space extend the isometry

$$
(h_0,\ldots,h_{d-1},0)\mapsto
  (Ch_0,(I-C^*C)^{1/2}h_0,h_1,\ldots,h_{d-1})
$$

 to a unitary. Its first $d$ powers compress to those of $C$. Use the spectral theorem for polynomials, then polynomial approximation on smaller disks and a radial limit for a strict contraction. The compression and the unitary work for the entire column or row.

**The coordinates.** The invertible map

<a id="equation-affine-pencils-why-two-endpoint-slopes-suffice"></a>

$$
(x,y)\longmapsto(t,s)=(x+y,ax+by)
\tag{29.5.2}
$$

 takes $\mathbb H^2$ onto ${\Omega_{a,b}}$. Suppose $FG=1$ on this tube and $\sup|G|\le L$. First take $aI<A<bI$, allowing complex Hermitian matrices. Because the two arguments in [(29.5.2)](#equation-affine-pencils-why-two-endpoint-slopes-suffice) before applying the map must be

<a id="equation-affine-pencils-why-two-endpoint-slopes-suffice-2"></a>

$$
X(t)=\frac{btI-Y(t)}{b-a},\qquad
         Z(t)=\frac{Y(t)-atI}{b-a},
\tag{29.5.3}
$$

 they commute, with strictly positive imaginary parts.

<a id="subsection-affine-pencils-passing-to-the-endpoints"></a>

### (ii) Passing to the endpoints

At each $t$, the coordinate matrices in [(29.5.3)](#equation-affine-pencils-why-two-endpoint-slopes-suffice-2) have commuting strict contraction Cayley transforms. Evaluate the pullback of $G$ at these two matrices. The resulting analytic column $V$ has norm at most $L$, by the complete two-contraction inequality of Andô [[15]](../references.md#ref-das-sarkar-dilations). Indeed compress a commuting unitary dilation for polynomials and pass to radial limits as in [§29.5(i)](#subsection-affine-pencils-why-two-endpoint-slopes-suffice). Analyticity follows locally by power series, using strictness.

This evaluation is multiplicative. Alternatively, for each $t$, it is the one-variable calculus of the function $s\mapsto G(t,s)$ on the horizontal strip $a{\operatorname{Im}} t<{\operatorname{Im}} s<b{\operatorname{Im}} t$, applied to $Y(t)$. To check the agreement, approximate the pullback in the bidisk coordinates by polynomials locally uniformly. The one-variable calculus on contours enclosing the spectrum gives the same limit. In particular

<a id="equation-affine-pencils-passing-to-the-endpoints"></a>

$$
F_{A,B}(t)V(t)=I .
\tag{29.5.4}
$$

 For $aI\le A\le bI$ use $A_\epsilon=(1-\epsilon)A+\epsilon(a+b)I/2$. The matrices of the evaluated row converge locally uniformly, since $F$ is defined throughout $\mathbb H^2$. In each fixed finite dimension pass to a normal limit of the columns. The cost is therefore at most $M_{{\Omega_{a,b}}}(F)$.

**Why use the larger domain for the data?** At an endpoint slope a spectral value of $Y(t)$ can lie on the boundary of the strip in the preceding paragraph. Our hypothesis on $F$ makes the test unambiguous. No extension of a solution $G$ to a larger tube was used.

**An alternate test.** The proof gives the same upper bound for every pair of Hermitian $A,B$ with $aI\le A\le bI$. The reverse direction below only uses real symmetric matrices at the endpoint slopes.

<a id="subsection-affine-pencils-a-finite-failed-interpolation-problem"></a>

### (iii) A finite failed interpolation problem

Let $c>0$. If $M_{{\Omega_{a,b}}}(F)>1/c$, then at some finite list $(t_i,s_i)\in{\Omega_{a,b}}$, $1\le i\le n$, even interpolation of the equation by such a column fails. Otherwise use normal limits on increasing finite parts of a countable dense set. Write $F_i=F(t_i,s_i)$, $x_i,y_i$ for the inverse coordinates in [(29.5.2)](#equation-affine-pencils-why-two-endpoint-slopes-suffice), and $z_i,w_i$ for their Cayley images in the disk.

There must be a Hermitian matrix $K=(K_{ij})$ with

<a id="equation-affine-pencils-a-finite-failed-interpolation-problem"></a>

$$
\begin{aligned}
   &\sum_{i,j} (F_i F_j^*-c^2)K_{ij}<0,\\
   &\left[\frac{x_i-\bar x_j}{2i_{\rm c}}K_{ij}\right]>0,
      \qquad
     \left[\frac{y_i-\bar y_j}{2i_{\rm c}}K_{ij}\right]>0 .
 \end{aligned}
\tag{29.5.5}
$$

 Here and below $i_{\rm c}=\sqrt{-1}$ when an index $i$ is in use. The bracket inequalities are positive definiteness of matrices.

**Finite Agler argument.** Consider the cone of matrices

$$
[(1-z_i\bar z_j)L_{ij}+(1-w_i\bar w_j)N_{ij}],
                         \qquad L,N\ge0 .
$$

 It is closed because the diagonal controls both positive matrices. If $[F_i F_j^*-c^2]$ belongs to this cone, write $v_i=(l_i,n_i)^{\mathsf T}$ using Gram vectors for $L,N$, and let $Z_i={\operatorname{diag}}(z_i I,w_i I)$. Then

$$
\binom{F_i^*}{Z_i^* v_i}\longmapsto\binom c{v_i}
$$

 preserves Gram matrices. Extend the isometry on the span by zero to a contraction $U=\left(\begin{smallmatrix}d&e\\f&g\end{smallmatrix}\right)$.

<a id="subsection-affine-pencils-from-the-separating-matrix-to-a-pencil"></a>

### (iv) From the separating matrix to a pencil

At $Z={\operatorname{diag}}(zI,wI)$ in the bidisk take

$$
V=d^*+f^*(I-Zg^*)^{-1}Ze^* .
$$

 Writing $h=Z(e^*+g^*h)$ gives $U^*(1,h)^{\mathsf T}=(V,e^*+g^*h)^{\mathsf T}$, so $|V|\le1$. At the nodes $F_i V(z_i,w_i)=c$ by the isometry equations. This contradicts failure of interpolation on using $V/c$.

Separation from the cone, with the real pairing $\sum M_{ij}K_{ij}$ on Hermitian matrices, gives the first line of [(29.5.5)](#equation-affine-pencils-a-finite-failed-interpolation-problem) and nonnegativity of $[(1-z_i\bar z_j)K_{ij}]$ and its $w$ counterpart. Add a small positive scalar matrix to $K$, preserving the strict negativity. Diagonal congruences for the Cayley maps give [(29.5.5)](#equation-affine-pencils-a-finite-failed-interpolation-problem).

Put

$$
P_{ij}=\frac{t_i-\bar t_j}{2i_{\rm c}}K_{ij},\qquad
       Q_{ij}=\frac{s_i-\bar s_j}{2i_{\rm c}}K_{ij}.
$$

 By [(29.5.2)](#equation-affine-pencils-why-two-endpoint-slopes-suffice), [(29.5.5)](#equation-affine-pencils-a-finite-failed-interpolation-problem) we have $P>0$ and $aP<Q<bP$. Take independent Gram vectors $v_i$ for $P$. On their span choose the Hermitian $D$ with $v_i^* D v_j=Q_{ij}$. Then $aI<D<bI$. For $R=(D-aI)/(b-a)$ set

$$
u_i=\binom{(I-R)^{1/2}v_i}{R^{1/2}v_i},\qquad
                         A={\operatorname{diag}}(aI,bI).
$$

 Thus $u_i^*u_j=P_{ij}$ and $u_i^* A u_j=Q_{ij}$. We may prescribe

<a id="equation-affine-pencils-from-the-separating-matrix-to-a"></a>

$$
B u_j=(\bar s_j I-\bar t_j A)u_j ,
\tag{29.5.6}
$$

 because the $u_j$ are independent.

<a id="subsection-affine-pencils-the-one-variable-kernel-recovers-the-test"></a>

### (v) The one-variable kernel recovers the test

The prescription has a Hermitian extension. Indeed $(s_i-\bar s_j)P_{ij}=(t_i-\bar t_j)Q_{ij}$ gives $u_i^* B u_j=(B u_i)^*u_j$. Complete the off-diagonal block by its adjoint and the remaining diagonal block by zero.

By [(29.5.6)](#equation-affine-pencils-from-the-separating-matrix-to-a), $Y(t_j)^*u_j=\bar s_j u_j$. Hence

<a id="equation-affine-pencils-the-one-variable-kernel-recovers-the"></a>

$$
f_k(t_j,Y(t_j))^*u_j=\overline{f_k(t_j,s_j)}u_j
\tag{29.5.7}
$$

 by the one-variable calculus. If a column of norm at most $1/c$ solves [(29.5.4)](#equation-affine-pencils-passing-to-the-endpoints), the adjoint of row multiplication is bounded below by $c$ on the vector Hardy space of ${\mathbb H}$. Test on $\sum_j k_{t_j}u_j$, where the scalar kernel has Gram matrix $[2i_{\rm c}/(t_i-\bar t_j)]$ up to a positive constant. Its multiplication adjoint uses [(29.5.7)](#equation-affine-pencils-the-one-variable-kernel-recovers-the). After canceling the constant we obtain

$$
\sum_{i,j}(F_iF_j^*-c^2)
               \frac{2i_{\rm c}P_{ij}}{t_i-\bar t_j}\ge0 ,
$$

 contrary to [(29.5.5)](#equation-affine-pencils-a-finite-failed-interpolation-problem). The infimum is attained whenever finite by normal families in each fixed dimension.

**Real matrices.** Double the pencil to $A\oplus\bar A,B\oplus\bar B$. Each commutes with the conjugation $(u,v)\mapsto(\bar v,\bar u)$. In an orthonormal basis of fixed vectors both are real symmetric. A solution there compresses to one for the original pencil in the original basis. Thus real matrices of size at most $4n$ detect the failed test. This proves the first line of [(29.5.1)](#equation-affine-pencils). The tubes for $a=1/j,b=j$ increase to $\mathbb H^2$, so the second follows by normal families on the exhaustion. $\square$

<a id="subsection-affine-pencils-a-test-with-two-prescribed-monomials"></a>

### (vi) A test with two prescribed monomials

Here is the uniform version. Fix $m,\delta>0$, $m$ integral, and impose $\delta\le |F|\le1$ on $\mathbb H^2$. The supremum of $M_{{\Omega_{a,b}}}(F)$ over these rows depends only on $\rho=b/a$, by rescaling the second coordinate by a positive constant.

For rational $\rho=q/p>1$ with positive integers $q>p$ this supremum is exactly

<a id="equation-affine-pencils-a-test-with-two-prescribed-monomials"></a>

$$
\sup_{f}\ M_{{\mathbb D^2}}\big(f(zw,z^p w^q)\big),
\tag{29.5.8}
$$

 with $f$ ranging over the corresponding rows on the bidisk, with the bounds imposed *before* substitution. Use $a=p,b=q$ throughout this section.

**From the tube to periodic data.** Given $f$, put $F(t,s)=f(e^{it},e^{is})$. In the coordinates [(29.5.2)](#equation-affine-pencils-why-two-endpoint-slopes-suffice), the row becomes

$$
f(e^{ix}e^{iy},e^{ipx}e^{iqy}).
$$

 Any solution on ${\mathbb D^2}$ after substitution pulls back to a solution on the tube. Conversely a bounded analytic solution in $(x,y)\in\mathbb H^2$ can be made periodic in each variable without increasing its norm. Average over real translations by $(2\pi j,2\pi k)$ for $-N\le j,k\le N$, then pass to a normal limit. The boundary terms of the translated averages vanish in norm. This gives a column on the product of two punctured disks. Its boundedness removes the singularities at the axes, for example by Laurent expansions. Thus the costs agree on these inputs.

**More general periods.** The same equality holds with $F(t,s)=f(e^{it/N},e^{is/N})$ for any $N>0$, by a common positive dilation of the two half-plane variables. The equation in [(29.5.8)](#equation-affine-pencils-a-test-with-two-prescribed-monomials) is unchanged.

<a id="subsection-affine-pencils-recovering-every-row-on-the-larger-domain"></a>

### (vii) Recovering every row on the larger domain

For any normalized row $F$ on $\mathbb H^2$, put

$$
d_N(z)=2Ni\frac{1-z}{1+z},\qquad
       f_N(z,w)=F(d_N(z),d_N(w)).
$$

 The functions $f_N$ have the same upper and lower bounds, and $d_N(e^{it/N})\to t$ locally uniformly in ${\mathbb H}$. A common bound in [(29.5.8)](#equation-affine-pencils-a-test-with-two-prescribed-monomials) gives solutions on the tube for the corresponding periodic data. A normal limit gives a solution with that bound for $F$. This proves [(29.5.8)](#equation-affine-pencils-a-test-with-two-prescribed-monomials). In particular the full uniform problem is equivalent to bounding [(29.5.8)](#equation-affine-pencils-a-test-with-two-prescribed-monomials) with $p=1,\ q\to\infty$. This last assertion uses both the rescaling and the exhaustion in [(29.5.1)](#equation-affine-pencils).

**A condition on the coefficients.** When $p=1,q=2$ the pullback monomials have exponent pairs $(j+k,j+2k)$, $j,k\ge0$. Thus the Fourier support condition on a row after substitution is exactly the integer cone $r\le l\le2r$, with $r\ge0$. It is insufficient to impose the lower bound just on the substituted row. For example, for $0<u<v<1$,

$$
(zw-u,\ zw^2-v)
$$

 is bounded below on the closed bidisk. A zero would force $w=v/u>1$. Its unique polynomial before substitution is $(z-u,w-v)$, which has an interior zero. The example works with a common normalizing scalar. This explains why the converse in [(29.5.8)](#equation-affine-pencils-a-test-with-two-prescribed-monomials) retained the hypothesis on the original domain.

**A special consequence for a linear pencil.** Taking $A=cI$ for any $c>0$ diagonalizes the tests in a fixed basis diagonalizing $B$. The one-variable corona theorem [[11]](../references.md#ref-carleson-corona) applies separately to the rows $F(t,ct+b_l)$ for the eigenvalues $b_l$ of $B$. The orthogonal sum preserves the uniform bound. This also works whenever $A,B$ commute, using their simultaneous eigenbasis.

<a id="subsection-affine-pencils-what-the-disk-theorem-already-gives"></a>

### (viii) What the disk theorem already gives

For any $0<A=A^*,B=B^*$ and each $t_0\in{\mathbb H}$, apply the disk theorem in $s$ to $F(t_0,s)$. Let $g(s)$ be a bounded analytic solution, of norm at most $K=K(m,\delta)$. Then

<a id="equation-affine-pencils-what-the-disk-theorem-already-gives"></a>

$$
V_{t_0}(t)=g(Y(t)),\qquad
          F_{A,B}(t_0)V_{t_0}(t_0)=I,\qquad
                         {\left\|V_{t_0}\right\|_{\infty}}\le K .
\tag{29.5.9}
$$

 The column entries commute with the entire row at each $t$. For a fixed pseudohyperbolic radius depending only on $K$, $F_{A,B} V_{t_0}$ is within $1/2$ of $I$. Indeed its difference from $I$ has norm at most $1+K$ and vanishes at the center, so apply Schwarz's lemma with scalar tests. On that disk the column can be adjusted by right multiplication by $(F_{A,B} V_{t_0})^{-1}$. This gives an analytic solution of norm at most $2K$ on the disk, still with the same commutations.

**Another cost formula.** For an analytic matrix row $L$ let $M_L$ denote multiplication from the vector Hardy space into the output Hardy space on ${\mathbb H}$. Then

<a id="equation-affine-pencils-what-the-disk-theorem-already-gives-2"></a>

$$
\frac{1}{{\mathfrak C}(F;A,B)}
                 =\inf_{\left\|h\right\|_2=1}\left\|M_{F_{A,B}}^*h\right\|_2 .
\tag{29.5.10}
$$

 Use $1/\infty=0$, and take $h$ in the output space. One direction follows from multiplication by an analytic solution column. For the other, if the right side is at least $c>0$, use the Cayley transform on the Hardy spaces. The bound implies on the disk that

$$
\left[\frac{L(z_i)L(z_j)^*-c^2 I}{1-z_i\bar z_j}\right]
                         \ge0
$$

 for every finite list, by testing on kernel vectors. Here $L$ is the row in disk coordinates.

<a id="subsection-affine-pencils-the-analytic-bound-required-in"></a>

### (ix) The analytic bound required in [(29.5.10)](#equation-affine-pencils-what-the-disk-theorem-already-gives-2)

For a finite list factor the positive block matrix as $[Q_i Q_j^*]$. For output vectors $u$, the map

$$
\binom{L(z_i)^*u}{\bar z_i Q_i^*u}
                         \longmapsto
       \binom{cu}{Q_i^*u}
$$

 preserves inner products on the span by rearranging the factorization. Extend it by zero off that span. Use the formula in [§29.5(iv)](#subsection-affine-pencils-from-the-separating-matrix-to-a-pencil), taking $Z=zI$, with the first input of the adjoint now an arbitrary output vector. It gives a contractive analytic matrix $V$ satisfying $L(z_i)V(z_i)=cI$. A normal limit on increasing finite lists through a dense set and division by $c$ prove [(29.5.10)](#equation-affine-pencils-what-the-disk-theorem-already-gives-2). $\square$

**The operator to be bounded below.** For continuous boundary data, the adjoint in [(29.5.10)](#equation-affine-pencils-what-the-disk-theorem-already-gives-2) has the explicit entries

<a id="equation-affine-pencils-the-analytic-bound-required-in"></a>

$$
h\longmapsto P_+\big(f_i(t,Y(t))^* h(t)\big),
\tag{29.5.11}
$$

 where $P_+$ projects onto nonnegative real frequencies. One can for instance take each $f_i$ continuous on the compactification obtained by applying the inverse Cayley maps to the closed bidisk. By polynomial approximation in the disk coordinates the boundary evaluation in [(29.5.11)](#equation-affine-pencils-the-analytic-bound-required-in) is the ordinary spectral calculus for the Hermitian matrix $Y(t)$ at real $t$. Consequently before projecting,

<a id="equation-affine-pencils-the-analytic-bound-required-in-2"></a>

$$
\sum_i \left\|f_i(t,Y(t))^*h(t)\right\|^2\ge\delta^2\left\|h(t)\right\|^2
                                     \quad(t\in{\mathbb R}).
\tag{29.5.12}
$$

 Formula [(29.5.9)](#equation-affine-pencils-what-the-disk-theorem-already-gives) gives a pointwise interior estimate as well.

A bound for [(29.5.11)](#equation-affine-pencils-the-analytic-bound-required-in) after projection, with a constant independent of size and of $a,b$, suffices. For general data take radial dilations of the bidisk row in Cayley coordinates and use normal limits. The remaining sections give the coordinate change for these projections and a bound for its truncations.

<a id="subsection-affine-pencils-an-exact-unitary-change-of-variables"></a>

### (x) An exact unitary change of variables

Let $A,B$ be $N$-square Hermitian matrices, $0<aI\le A\le bI$. For this and the following results we allow $a=b$. Put

$$
Y(t)=tA+B,\qquad T(s)=A^{-1/2}(sI-B)A^{-1/2}.
$$

 They are Hermitian at real arguments. Write $E_{Y(t)}(s)$ for the orthogonal projection onto the eigenspace with eigenvalue $s$, with the analogous notation for $T$. For real $t,s$,

<a id="equation-affine-pencils-an-exact-unitary-change-of-variables"></a>

$$
T(s)-t I=A^{-1/2}(sI-Y(t))A^{-1/2}.
\tag{29.5.13}
$$

 Thus $A^{1/2}$ maps the $s$-eigenspace of $Y(t)$ onto the $t$-eigenspace of $T(s)$.

<a id="theorem-an-exact-unitary-change-of-variables"></a>

#### Theorem 29.5.2.

 There is a unitary ${\mathcal U}:L^2({\mathbb R},\mathbb C^N;{\,d} t)\to L^2({\mathbb R},\mathbb C^N;{\,d} s)$ given by

<a id="equation-affine-pencils-an-exact-unitary-change-of-variables-2"></a>

$$
({\mathcal U} u)(s)=
       \sum_{t\in\operatorname{spec}T(s)}
             E_{T(s)}(t) A^{-1/2} u(t).
\tag{29.5.14}
$$

 Sum over distinct eigenvalues. Its inverse is given by interchanging the two variables and the two pencils, with $A^{-1/2}$ replaced by $A^{1/2}$. For every bounded Borel scalar function $d$ on $\mathbb R^2$,

<a id="equation-affine-pencils-an-exact-unitary-change-of-variables-3"></a>

$$
{\mathcal U}\big(d(t,Y(t))u(t)\big)(s)
                =d(T(s),s)({\mathcal U} u)(s).
\tag{29.5.15}
$$

 The transformation carries the Hardy space onto the Hardy space. In particular the two multiplications by the same row in these boundary coordinates give exactly the same cost in [(29.5.10)](#equation-affine-pencils-what-the-disk-theorem-already-gives-2) for continuous data.

The factors in [(29.5.14)](#equation-affine-pencils-an-exact-unitary-change-of-variables-2) account for the derivatives of the eigenvalues. No choice of phases of eigenvectors enters.

<a id="subsection-affine-pencils-including-repeated-eigenvalues"></a>

### (xi) Including repeated eigenvalues

Order the eigenvalues $\lambda_l(t)$ of $Y(t)$ in increasing order with multiplicity. By the min–max principle, when $t'>t$,

$$
a(t'-t)\le\lambda_l(t')-\lambda_l(t)\le b(t'-t).
$$

 They are bi-Lipschitz bijections of the real line. Thus changing representatives on a null set in [(29.5.14)](#equation-affine-pencils-an-exact-unitary-change-of-variables-2) has no effect in $L^2$. Spectral projections are measurable, for instance by pointwise limits of $(I+k(Y(t)-sI)^2)^{-1}$ as $k\to\infty$.

At any point where all $\lambda_l$ are differentiable, those that agree have the same derivative, since their ordered differences attain a minimum. Let $s$ be such a value, $E=E_{Y(t)}(s)$, and $v$ the common derivative. Then

<a id="equation-affine-pencils-including-repeated-eigenvalues"></a>

$$
EAE=vE,\qquad a\le v\le b .
\tag{29.5.16}
$$

 Indeed take orthonormal eigenvectors of $Y(t+h)$ for that cluster, and pass to limits along a subsequence. The limits span the eigenspace. Projecting the eigenvector equation by $E$, subtracting the scalar $s$ and dividing by $h$ gives $EA x=v x$ for each limit vector $x$.

By [(29.5.13)](#equation-affine-pencils-an-exact-unitary-change-of-variables), [(29.5.16)](#equation-affine-pencils-including-repeated-eigenvalues),

<a id="equation-affine-pencils-including-repeated-eigenvalues-2"></a>

$$
E_{T(s)}(t)=v^{-1} A^{1/2} E A^{1/2},\qquad
        \left\|E_{T(s)}(t) A^{-1/2} u(t)\right\|^2
                           =v^{-1}\left\|E u(t)\right\|^2 .
\tag{29.5.17}
$$

 The exceptional sets are null for both variables. The terms of [(29.5.14)](#equation-affine-pencils-an-exact-unitary-change-of-variables-2) are orthogonal. Substitute $s=\lambda_l(t)$, with ${\,d} s=v{\,d} t$, in their squared integrals. For multiplicity $r$, assigning $1/r$ of the projection term to each of its $r$ indices counts it once. Summing gives $\left\|{\mathcal U} u\right\|_2=\left\|u\right\|_2$.

<a id="subsection-affine-pencils-the-transformation-preserves-the-hardy-projection"></a>

### (xii) The transformation preserves the Hardy projection

The same reasoning applies to the reciprocal pencil, whose slope is $A^{-1}$. Multiplying its formula by [(29.5.14)](#equation-affine-pencils-an-exact-unitary-change-of-variables-2) gives the identity. Indeed at a pair $(t,s)$ in [(29.5.13)](#equation-affine-pencils-an-exact-unitary-change-of-variables), writing $E=E_{Y(t)}(s)$,

$$
E A^{1/2} E_{T(s)}(t')=0\quad(t'\ne t),\qquad
       E A^{1/2} E_{T(s)}(t) A^{-1/2}=E .
$$

 Use [(29.5.13)](#equation-affine-pencils-an-exact-unitary-change-of-variables) and orthogonality. Summing over $s$ recovers $u(t)$, and the reversed computation recovers the other input. Formula [(29.5.15)](#equation-affine-pencils-an-exact-unitary-change-of-variables-3) follows because $E_{T(s)}(t) A^{-1/2}=E_{T(s)}(t) A^{-1/2} E$, by [(29.5.17)](#equation-affine-pencils-including-repeated-eigenvalues-2). Each term is therefore multiplied by $d(t,s)$.

**Hardy spaces.** For $z\notin{\mathbb R}$ and a constant vector $v$, [(29.5.14)](#equation-affine-pencils-an-exact-unitary-change-of-variables-2) gives

<a id="equation-affine-pencils-the-transformation-preserves-the-hardy-projection"></a>

$$
{\mathcal U}\left(\frac{v}{t-z}\right)(s)
   =(T(s)-zI)^{-1}A^{-1/2}v
   = A^{1/2}(sI-Y(z))^{-1}v .
\tag{29.5.18}
$$

 When ${\operatorname{Im}} z<0$, all eigenvalues of $Y(z)$ are in the lower half-plane by the imaginary part inequality. The rational vector on the right therefore lies in the upper half-plane Hardy space. The input kernels have dense span in that space by the reproducing identity. Use [(29.5.18)](#equation-affine-pencils-the-transformation-preserves-the-hardy-projection) for the reciprocal pencil to get equality of the two spaces under ${\mathcal U}$. This proves [Theorem 29.5.2](#theorem-an-exact-unitary-change-of-variables). $\square$

The Hardy projection in either variable is the Fourier projection onto $[0,\infty)$. Our convention is

$$
\widehat u(p)=(2\pi)^{-1/2}\int e^{-ipt}u(t){\,d} t .
$$

 The next result gives the support after changing variables.

<a id="subsection-affine-pencils-the-two-orders-are-comparable"></a>

### (xiii) The two orders are comparable

Write ${P^t}(L),{P^s}(L)$ for the orthogonal projections to frequencies at least $L$ in the respective variables. The following inequalities are in the order on orthogonal projections, equivalently inclusion of ranges.

<a id="theorem-the-two-orders-are-comparable"></a>

#### Theorem 29.5.3.

 On the whole $L^2$ spaces, for $L\ge0$,

<a id="equation-affine-pencils-the-two-orders-are-comparable"></a>

$$
\boxed{\qquad
     {P^t}(bL)\ \le\ \mathcal U^*{P^s}(L){\mathcal U}\ \le\ {P^t}(aL).
         \qquad}
\tag{29.5.19}
$$

 For $L<0$ the same formula holds with $a,b$ interchanged. In particular if $0\le p<q$ and the input is supported in Fourier frequencies $[p,q]$, the output is supported in $[p/b,q/a]$. This is sharp on scalar slopes.

**Proof.** For $r\ge0$, the matrix

$$
e^{ir T(s)}e^{-irs/b}
$$

 is contractive analytic on ${\mathbb H}$. Indeed the imaginary part of $T(s)-(s/b)I$ is nonnegative. If ${\operatorname{Im}} C\ge0$, differentiating $\left\|e^{iu C}x\right\|^2$ in $u\ge0$ proves the contractivity. For negative $r$ use $e^{irT(s)}e^{-irs/a}$.

Every input supported in $[r,\infty)$ has the form $e^{irt}h(t)$ for a Hardy vector $h$. By [(29.5.15)](#equation-affine-pencils-an-exact-unitary-change-of-variables-3),

$$
{\mathcal U}(e^{irt}h)(s)=e^{irT(s)}({\mathcal U} h)(s).
$$

 [Theorem 29.5.2](#theorem-an-exact-unitary-change-of-variables) and the contraction above put this vector in frequencies at least $r/b$ for $r\ge0$ and at least $r/a$ otherwise. This gives the left inequalities. Apply the same argument to the reciprocal pencil, with slopes in $[1/b,1/a]$, for the right inequalities. The assertion for a band follows by subtraction or orthogonality. $\square$

<a id="subsection-affine-pencils-an-integrated-estimate-for-all-cutoffs"></a>

### (xiv) An integrated estimate for all cutoffs

For $a\le c\le b$, [Theorem 29.5.3](#theorem-the-two-orders-are-comparable) gives

<a id="equation-affine-pencils-an-integrated-estimate-for-all-cutoffs"></a>

$$
\boxed{\quad
     \int_0^\infty \left\|{P^s}(L){\mathcal U} u-{\mathcal U}{P^t}(cL)u\right\|_2^2
                         \frac{{\,d} L}{L}
       \le \log(b/a)\,\left\|{P^t}(0)u\right\|_2^2 .\quad}
\tag{29.5.20}
$$

 For any $d>1$, the corresponding sum over $L=L_0 d^j$, $j\in\mathbb Z$, $L_0>0$, is at most

<a id="equation-affine-pencils-an-integrated-estimate-for-all-cutoffs-2"></a>

$$
\left\lceil\frac{\log(b/a)}{\log d}\right\rceil
                                 \left\|{P^t}(0)u\right\|_2^2 .
\tag{29.5.21}
$$

 For negative cuts use the negative half of the input.

**Proof.** If two projections $P,Q$ are between projections $E\le H$, then $P-Q$ vanishes on the range of $E$ and on the orthogonal complement of the range of $H$. As $-I\le P-Q\le I$, we get $(P-Q)^2\le H-E$, even without commutation. Consequently the integrand before ${\,d} L/L$ is at most

$$
\int_{aL}^{bL}\left\|\widehat u(p)\right\|^2{\,d} p .
$$

 For each $p>0$, the possible $L$ lie in $(p/b,p/a]$, of logarithmic length $\log(b/a)$. Integration or counting proves [(29.5.20)](#equation-affine-pencils-an-integrated-estimate-for-all-cutoffs)–[(29.5.21)](#equation-affine-pencils-an-integrated-estimate-for-all-cutoffs-2). For $a=b$ all differences vanish. $\square$

For instance a Hardy vector and its transformed vector can be cut at corresponding frequencies on an arbitrarily long list of dyadic scales. The squared errors in changing the coordinate before or after cutting are summable with no dependence on the matrix size or the intercept $B$. The estimate applies to the same input throughout the sum.

<a id="subsection-affine-pencils-nested-subspaces-for-mixed-translations"></a>

### (xv) Nested subspaces for mixed translations

On $L^2({\mathbb R},\mathbb C^N;{\,d} t)$ use the projections

$$
P={P^t}(0),\qquad
   P_{r,s}=M_{r,s}P M_{r,s}^*,\quad
        M_{r,s}(t)=e^{irt}e^{isY(t)}
                          \qquad(r,s\in{\mathbb R}).
$$

 Here $M_{r,s}$ also denotes unitary boundary multiplication. For $s\ge0$, by [(29.5.15)](#equation-affine-pencils-an-exact-unitary-change-of-variables-3), [(29.5.19)](#equation-affine-pencils-the-two-orders-are-comparable) we have

<a id="equation-affine-pencils-nested-subspaces-for-mixed-translations"></a>

$$
{P^t}(r+bs)\le P_{r,s}\le {P^t}(r+as).
\tag{29.5.22}
$$

 For $s<0$ interchange $a,b$. More generally, if $r'+a s'\ge r+as$ and $r'+b s'\ge r+bs$, then

$$
P_{r',s'}\le P_{r,s}.
$$

 Apply [(29.5.22)](#equation-affine-pencils-nested-subspaces-for-mixed-translations) to the difference pair and conjugate by $M_{r,s}$.

**A directional estimate.** For $g$ a boundary vector and $r,s\ge0$ set $H(r,s)=\left\|P_{r,s}g\right\|_2^2$. Then $H$ decreases in each coordinate. If $0<a<b$ and $r,s>0$, the distance between $P_{r,s}g$ and ${P^t}(r+cs)g$, $a\le c\le b$, is bounded in square by

$$
\int_{r+as}^{r+bs}|\widehat g(p)|^2{\,d} p .
$$

 Along the ray $(r,s)=(uL,vL)$ with $u,v\ge0$ and $u+v>0$, integration in ${\,d} L/L$ bounds the total squared difference by $\log((u+bv)/(u+av))\left\|Pg\right\|_2^2$. This follows by the same projection proof as in [§29.5(xiv)](#subsection-affine-pencils-an-integrated-estimate-for-all-cutoffs).

**Sharpness.** With scalar $A=b$, $B=0$ and comparison slope $c=a$, the two endpoints are attained in [(29.5.22)](#equation-affine-pencils-nested-subspaces-for-mixed-translations). The square integral on this ray then gives equality for every Hardy vector.

<a id="subsection-affine-pencils-where-the-full-corona-problem-enters"></a>

### (xvi) Where the full corona problem enters

For every fixed $a,b$ the real pencil tests have a common order of frequencies in the sense of [(29.5.19)](#equation-affine-pencils-the-two-orders-are-comparable). The upper bound from [(29.5.20)](#equation-affine-pencils-an-integrated-estimate-for-all-cutoffs) grows with $b/a$. Moreover the frequency estimate compares two projections of a single vector. It does not estimate the part discarded by both projections in [(29.5.11)](#equation-affine-pencils-the-analytic-bound-required-in). Thus a uniform lower bound after projection remains to be proved, even for fixed distinct slopes in this approach.

**Using [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).** Let $\psi:{\mathbb H}\to{\mathbb D}$ be the Cayley map. In the singular reduction [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) one may use the singular function

$$
h(z,w)=\exp\big(-(1+zw)/(1-zw)\big).
$$

 For clarity, a single holomorphic self-map $\Phi$ of the bidisk can be chosen with automorphisms $D_l$ of the bidisk for which

$$
\Phi\circ D_l\to{\mathrm{id}},\qquad h\circ D_l\to0
                                    \quad\text{locally uniformly}.
$$

 For instance apply the one-variable construction of [§22.1(i)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-from-finite-arrays-to-boundary-measures) in both coordinates, with the same radial centers. If $v=(1-z)/(1+z)$ and the centers correspond to $v=r_l\downarrow0$, the two transformed values of $v$ are $r_l v(z),r_l v(w)$. Hence the exponent defining $h$ is $-(1+r_l^2v(z)v(w))/(r_l(v(z)+v(w)))$. Its real part tends locally uniformly to minus infinity.

For each original row $f$ on ${\mathbb D^2}$, put

$$
F=(h, f\circ\Phi)\circ(\psi,\psi).
$$

 Then $M_{\mathbb H^2}(F)=M_{{\mathbb D^2}}(f)$. The upper bound uses a zero first coefficient. Pulling a solution back by $D_l$ and taking a normal limit proves the lower bound. Consequently [(29.5.1)](#equation-affine-pencils) and [(29.5.10)](#equation-affine-pencils-what-the-disk-theorem-already-gives-2) apply with exactly this fixed singular entry. A positive lower bound uniform over the pencils for each such row would solve the stated problem. No such lower bound is claimed here.

<a id="section-simultaneous-analytic-matrix-solutions"></a>

## 29.6. Simultaneous analytic matrix solutions

Two a priori bounds may be available on different analytic solutions. The simultaneous selection argument specifies which auxiliary norms can be controlled together with the operator norm, and at what cost.

Let $B$ and $C$ be bounded analytic matrices on the disk. Consider the equation

$$
B Y=C
$$

 with unknown analytic $r\times N$ matrix $Y$. Use any unitarily invariant matrix norm $\nu$. The operator norm is denoted by $\left\|\cdot\right\|_{{\mathrm{op}}}$.

<a id="theorem-simultaneous-analytic-matrix-solutions"></a>

#### Theorem 29.6.1.

 Suppose two bounded analytic solutions are known, with

$$
\sup_{\mathbb D}\left\|Y_0\right\|_{{\mathrm{op}}}\le M,\qquad
                          \sup_{\mathbb D}\nu(Y_1)\le K .
$$

 There is a single analytic solution with

<a id="equation-simultaneous-analytic-matrix-solutions"></a>

$$
\boxed{\qquad
         \sup_{\mathbb D}\left\|Y\right\|_{{\mathrm{op}}}\le C_* M,\qquad
         \sup_{\mathbb D}\nu(Y)\le C_* K .
          \qquad}
\tag{29.6.1}
$$

 The constant is absolute. In particular it is independent of the matrix sizes and of the choice of matrix norm.

**Application to the bidisk.** For the linear pencils associated to a scalar bidisk row, we may combine a normalized Schatten bound with the best operator bound, up to a constant factor. This restricts the singular values of one solution at every disk point. It still allows some large singular values.

**Method.** The main result in [§29.6(i)](#subsection-simultaneous-analytic-matrix-solutions-a-local-hypothesis-in-one-of-the-norms) concerns approximation modulo bounded analytic matrices. It permits local integral bounds for one of the two estimates. The proof splits an analytic matrix test at a singular value threshold, while preserving its zero mean and its analyticity.

<a id="subsection-simultaneous-analytic-matrix-solutions-a-local-hypothesis-in-one-of-the-norms"></a>

### (i) A local hypothesis in one of the norms

Use $m_a$ for harmonic probability on the unit circle at $a\in{\mathbb D}$, and $m=m_0$. Let $V$ be a bounded measurable $r\times N$ matrix on the circle, with matrices of bounded analytic functions identified with their traces.

<a id="theorem-a-local-hypothesis-in-one-of-the-norms"></a>

#### Theorem 29.6.2.

 Suppose $M,K>0$. Assume that for one bounded analytic matrix $L$,

$$
\left\|V-L\right\|_{L^\infty({\mathrm{op}})}\le M,
$$

 and that for every $a\in{\mathbb D}$ there is a bounded analytic matrix $L_a$ satisfying

<a id="equation-simultaneous-analytic-matrix-solutions-a-local-hypothesis-in-one-of"></a>

$$
\int_{\mathbb T}\nu(V-L_a){\,d} m_a\le K .
\tag{29.6.2}
$$

 Then there exists one bounded analytic $U$ with

<a id="equation-simultaneous-analytic-matrix-solutions-a-local-hypothesis-in-one-of-2"></a>

$$
\left\|V-U\right\|_{L^\infty({\mathrm{op}})}\le C_* M,\qquad
           \operatorname*{ess\,sup}_{{\mathbb T}}\nu(V-U)\le C_* K.
\tag{29.6.3}
$$

 In [(29.6.2)](#equation-simultaneous-analytic-matrix-solutions-a-local-hypothesis-in-one-of) the analytic matrix may depend on the center. No uniform bound on the individual analytic matrices is needed.

**Conventions.** Pad the matrices with zeros so that $r\ge N$, extending the norm if necessary by applying the same symmetric gauge to the original number of largest singular values. Padding and compression in this way preserve the estimates. One can also transpose before applying the theorem. Normalize $\nu$ to equal one on isometries, rescaling $K$ by the same factor. Thus $\nu\le\left\|\cdot\right\|_{{\mathrm{op}}}$. Divide $V$ and the approximants by the adjusted $K$. We may henceforth take $K=1$ and $M\ge1$. If the adjusted $M$ is smaller, $L$ itself suffices.

For a pair $D,Z$ of sizes $N\times r,r\times N$ use the bilinear pairing ${\tau_N}(D Z)=N^{-1}{\operatorname{Tr}}(D Z)$. Superscript $\circ$ denotes a dual norm for this pairing. Put ${\mathfrak J}(Z)=\max(\left\|Z\right\|_{{\mathrm{op}}}/M,\nu(Z))$.

<a id="subsection-simultaneous-analytic-matrix-solutions-where-to-truncate-a-dual-test"></a>

### (ii) Where to truncate a dual test

Let $P_j$ denote any partial isometry of rank $j$. Put $\phi(j)=\nu(P_j)$, so $\phi(0)=0,\ \phi(N)=1$. We use that

<a id="equation-simultaneous-analytic-matrix-solutions-where-to-truncate-a-dual-test"></a>

$$
{\nu^\circ}(P_j)=\frac{j}{N\phi(j)}
                                      \qquad(1\le j\le N).
\tag{29.6.4}
$$

 Indeed the largest pairing with a given singular value list is the sum of its first $j$ values divided by $N$. Compress to those $j$ values and average their permutations, which cannot increase the norm. This gives [(29.6.4)](#equation-simultaneous-analytic-matrix-solutions-where-to-truncate-a-dual-test) with equality by a scalar multiple of a partial isometry.

Let $d_i=s_i(D)$ be the singular values of $D$ in decreasing order. Assume ${\mathfrak J^\circ}(D)\le1$. Then

<a id="equation-simultaneous-analytic-matrix-solutions-where-to-truncate-a-dual-test-2"></a>

$$
N^{-1}\sum_{i=1}^j d_i
                     \le\max(\phi(j),1/M) .
\tag{29.6.5}
$$

 This follows by testing on a polar partial isometry. Moreover $D=D_0+D_1$ with

<a id="equation-simultaneous-analytic-matrix-solutions-where-to-truncate-a-dual-test-3"></a>

$$
{\nu^\circ}(D_0)+M N^{-1}\sum_i s_i(D_1)\le1
\tag{29.6.6}
$$

 by finite-dimensional duality for an intersection of balls.

If $M=1$, only the trace norm condition is needed. If $\phi(1)>1/M$, the inequality $\nu(Z)\ge\phi(1)\left\|Z\right\|_{{\mathrm{op}}}$ implies ${\mathfrak J}=\nu$. In the remaining case let $k$ be the largest index with $\phi(k)\le 1/M$. Thus $1\le k<N$. Since $\phi(k+1)\le2\phi(k)$, [(29.6.5)](#equation-simultaneous-analytic-matrix-solutions-where-to-truncate-a-dual-test-2) implies

<a id="equation-simultaneous-analytic-matrix-solutions-where-to-truncate-a-dual-test-4"></a>

$$
R=\frac{2N}{M(k+1)},\qquad
                 d_{k+1}\le R,\qquad
               N^{-1}\sum_{d_i>R}d_i\le1/M .
\tag{29.6.7}
$$

 The level $R$ is fixed by the norms and dimensions.

<a id="subsection-simultaneous-analytic-matrix-solutions-the-part-below-the-threshold"></a>

### (iii) The part below the threshold

Write $C_R(D)$ for the matrix obtained by replacing $d_i$ by $\min(d_i,R)$, leaving singular directions fixed. In the case of [(29.6.7)](#equation-simultaneous-analytic-matrix-solutions-where-to-truncate-a-dual-test-4) we have

<a id="equation-simultaneous-analytic-matrix-solutions-the-part-below-the-threshold"></a>

$$
{\nu^\circ}(C_R(D))\le3 .
\tag{29.6.8}
$$

 Indeed for each $j$, the sum of its first $j$ singular values is bounded above by

$$
\sum_{i\le j}s_i(D_0)+\min(jR,N/M)
            \ \le\ \sum_{i\le j}s_i(D_0)+R\min(j,k+1).
$$

 Use [(29.6.6)](#equation-simultaneous-analytic-matrix-solutions-where-to-truncate-a-dual-test-3) and the triangle inequality for the sums of the first $j$ singular values, or just the cap $jR$. Every unitarily invariant norm respects these partial-sum inequalities. This follows by pairing decreasing singular values with decreasing nonnegative dual sequences and summation by parts. Equation [(29.6.4)](#equation-simultaneous-analytic-matrix-solutions-where-to-truncate-a-dual-test) now gives [(29.6.8)](#equation-simultaneous-analytic-matrix-solutions-the-part-below-the-threshold), since $R(k+1)/(N\phi(k+1))\le2$.

**The analytic difficulty.** The operation $C_R$ generally destroys analyticity. We will produce a right multiplier $B_0$ such that

$$
s_i(D B_0)\le3\min(d_i,R)
$$

 and the change $D-D B_0$ is small in mean trace norm. In this step it is important to use the square of the error of a contractive multiplier approximating the identity. A bound on just its mean square need not give the required first-moment rate after a single multiplication.

**Norm facts.** The singular value facts here also follow directly from the singular value decomposition and the trace inequality. For clarity the trace inequality may be obtained by expanding in the two singular vector bases, bounding each coefficient product by the mean of its squared moduli, and using the rearrangement inequality for doubly substochastic matrices. The rank $j$ variational formula then gives the partial-sum triangle inequality used above.

<a id="subsection-simultaneous-analytic-matrix-solutions-a-weighted-minimum-with-a-fixed-mean"></a>

### (iv) A weighted minimum with a fixed mean

Use a finite or countably infinite list of independent Haar circle variables. Fourier indices have finite support. Call a function analytic on the list if each nonzero frequency has positive last nonzero entry. At every step the conditional expectation given the history through that step is analytic in the newest variable. This is an equivalent description by the Fourier condition. Bounded analytic functions form an algebra and their mean is multiplicative. For example one can take finite conditional expectations and then Fejér means, using convergence in $L^2$ and uniform bounds. The same multiplicativity holds for conditional expectations onto any initial segment.

Let $I\le W\le c I$ be a measurable $r\times r$ matrix weight with $c$ finite. There is an analytic matrix $A$ on the list with

<a id="equation-simultaneous-analytic-matrix-solutions-a-weighted-minimum-with-a-fixed"></a>

$$
A^* W A=I,\qquad {\mathbb E} A>0,\qquad
   {\mathbb E}{\operatorname{Tr}}|I-A|^2\le {\mathbb E}{\operatorname{Tr}}\log W .
\tag{29.6.9}
$$

 All traces in [(29.6.9)](#equation-simultaneous-analytic-matrix-solutions-a-weighted-minimum-with-a-fixed) are unnormalized. To see this, among analytic $L^2$ columns with given mean take the one of smallest squared norm ${\mathbb E} u^*W u$. This is orthogonal projection in an equivalent Hilbert norm. Put the solutions for the standard basis in a matrix $J$. Then ${\mathbb E} J=I$, and $W J$ has no strictly positive Fourier coefficients by the variational equation.

The self-adjoint function $J^*WJ$ has no strictly positive frequencies either, since it is a product of two coanalytic $L^2$ matrices. Thus it is a constant $C$. We have $I\le C\le{\mathbb E} W$ by the fixed means and comparison with constant columns. Set $A=J C^{-1/2}$. Then $A$ is contractive, ${\mathbb E} A=C^{-1/2}$, and $A^{-1}=A^*W$ is bounded and analytic.

<a id="subsection-simultaneous-analytic-matrix-solutions-the-cost-of-moving-the-identity"></a>

### (v) The cost of moving the identity

We verify the logarithmic estimate in [(29.6.9)](#equation-simultaneous-analytic-matrix-solutions-a-weighted-minimum-with-a-fixed). Since $A,A^{-1}$ are bounded analytic, their conditional expectations through step $l$ are inverses and have the same respective bounds. As functions on the disk of the newest variable they remain inverses throughout the disk, by uniqueness from the boundary. Hence the logarithm of the modulus of the determinant of the first is bounded harmonic in that variable, with bounds independent of $l$. Successive circle means give

$$
{\mathbb E}\log|\det A|=\log\det({\mathbb E} A).
$$

 For infinitely many circles use convergence of the conditional expectations and the common bounds on these logarithms. Taking determinants of $A^*WA=I$ yields

$$
-2\log\det({\mathbb E} A)={\mathbb E}{\operatorname{Tr}}\log W .
$$

 Contractivity and positivity of the mean imply

$$
{\mathbb E}{\operatorname{Tr}} |I-A|^2
       \le 2{\operatorname{Tr}}(I-{\mathbb E} A)\le -2\log\det({\mathbb E} A),
$$

 as required.

**Choice of the weight.** Let $D$ be analytic on this list with mean zero and ${\mathfrak J^\circ}(D)\le1$ pointwise. We may use any dimension here. For the case [(29.6.7)](#equation-simultaneous-analytic-matrix-solutions-where-to-truncate-a-dual-test-4) take

$$
W=\max(I,|D|^2/R^2),\qquad |D|=(D^*D)^{1/2},
$$

 with the maximum in spectral coordinates. The matrix is bounded for the given finite dimensions. By [(29.6.7)](#equation-simultaneous-analytic-matrix-solutions-where-to-truncate-a-dual-test-4) and $\log u\le u$ for $u\ge1$, [(29.6.9)](#equation-simultaneous-analytic-matrix-solutions-a-weighted-minimum-with-a-fixed) gives

<a id="equation-simultaneous-analytic-matrix-solutions-the-cost-of-moving-the-identity"></a>

$$
N^{-1}{\mathbb E}{\operatorname{Tr}} |I-A|^2\le 2/(MR).
\tag{29.6.10}
$$

 The trace is still over the $r$ input coordinates of $D$ and the divisor is $N$. Zero singular directions add no cost to the logarithm.

<a id="subsection-simultaneous-analytic-matrix-solutions-preserving-the-analytic-test"></a>

### (vi) Preserving the analytic test

Define two analytic, mean-zero matrices by

$$
D_{\rm lo}=D A(2I-A),\qquad
          D_{\rm hi}=D(I-A)^2 .
$$

 They have sum $D$, and

<a id="equation-simultaneous-analytic-matrix-solutions-preserving-the-analytic-test"></a>

$$
\boxed{\quad
   {\nu^\circ}(D_{\rm lo})\le 9\ \text{pointwise},\qquad
       {\mathbb E}\left\|D_{\rm hi}\right\|_{1,N}\le6/M .
        \quad}
\tag{29.6.11}
$$

 Here $\left\|Z\right\|_{1,N}=N^{-1}{\operatorname{Tr}}|Z|$, regardless of shape.

Indeed $A A^*=W^{-1}$, so the singular values of $D A$ are exactly $\min(d_i,R)$. Contractivity and [(29.6.8)](#equation-simultaneous-analytic-matrix-solutions-the-part-below-the-threshold) imply the first estimate. For the second split $D$ in its singular directions with $d_i>R$ and with $d_i\le R$. The former contribute at most $4/M$ by [(29.6.7)](#equation-simultaneous-analytic-matrix-solutions-where-to-truncate-a-dual-test-4). For the latter, the operator bound $R$ and ${\operatorname{Tr}} |(I-A)^2|\le{\operatorname{Tr}} |I-A|^2$ give the remaining $2/M$ by [(29.6.10)](#equation-simultaneous-analytic-matrix-solutions-the-cost-of-moving-the-identity). The factors $D_{\rm lo},D_{\rm hi}$ are analytic with zero mean by the product rule for means. If $M=1$, use $D_{\rm hi}=D$. If $\phi(1)>1/M$, use $D_{\rm lo}=D$. This proves [(29.6.11)](#equation-simultaneous-analytic-matrix-solutions-preserving-the-analytic-test) in all cases.

**A conditional use.** After any fixed history the same argument applies on the remaining list. In a bound on a conditional integral one can work separately for almost every history. No joint choice of the factors over the histories is required. The splitting is on analytic functions of a list of circles. On the disk the conversion to such a list will let us keep the essential supremum in [(29.6.3)](#equation-simultaneous-analytic-matrix-solutions-a-local-hypothesis-in-one-of-2).

<a id="subsection-simultaneous-analytic-matrix-solutions-an-analytic-test-with-small-steps"></a>

### (vii) An analytic test with small steps

Let $h$ be an analytic $N\times r$ matrix polynomial on the disk, $h(0)=0$. Fix an integer $J$, and a constant $0<\rho_0<1$ so small that points at distance at most $\rho_0$ in the closed disk have $h$-values differing by at most $2^J$ in ${\mathfrak J^\circ}$. Starting at zero put

$$
Z_{l+1}=Z_l+\min(\rho_0,(1-|Z_l|)/2)\,\xi_{l+1},
$$

 using the independent circles of [§29.6(iv)](#subsection-simultaneous-analytic-matrix-solutions-a-weighted-minimum-with-a-fixed-mean). This bounded martingale converges almost surely. The limit $Z_\infty$ has modulus one since an interior limit would keep the step length positive.

For any finite history ending at $a$, the law of the limit conditional on that history is $m_a$. Indeed the circle mean identity for analytic polynomials gives their integrals, and conjugation and uniform approximation give the result for continuous functions. For a bounded analytic matrix $L$ on the disk, $L(Z_\infty)$ is analytic in the remaining list, with conditional mean $L(a)$. This follows by the same harmonic measure identity, since at each subsequent step the expected final value is the analytic function $L$ evaluated at the new disk point.

**Stopping.** For $j\ge J$ let $s_j$ be the first step with ${\mathfrak J^\circ}(h(Z_l))\ge 2^j$, with value infinity if there is none. Then ${\mathfrak J^\circ}(h(Z_{s_j}))\le2^j+2^J$. If $s_j$ is finite, given its history the difference

$$
H_j=h(Z_{s_{j+1}})-h(Z_{s_j})
$$

 is analytic on the remaining list with mean zero and ${\mathfrak J^\circ}(H_j)\le5\cdot2^j$. Indeed the stopped martingale is bounded, and at every step the decision to continue is already known. If $s_j=\infty$ this difference vanishes.

<a id="subsection-simultaneous-analytic-matrix-solutions-pairing-at-the-stopping-times"></a>

### (viii) Pairing at the stopping times

Pair $V(Z_\infty)$ with the preceding difference $H_j$. At a finite $s_j$ use [(29.6.11)](#equation-simultaneous-analytic-matrix-solutions-preserving-the-analytic-test) for $H_j/(5\cdot2^j)$ conditional on its history. Denote the point reached by $a$. For the first part of [(29.6.11)](#equation-simultaneous-analytic-matrix-solutions-preserving-the-analytic-test) subtract $L_a(Z_\infty)$ from $V(Z_\infty)$. For the second part subtract $L(Z_\infty)$. Neither subtraction changes its conditional pairing, by the zero means and analytic product rule. Thus by [(29.6.2)](#equation-simultaneous-analytic-matrix-solutions-a-local-hypothesis-in-one-of), [(29.6.11)](#equation-simultaneous-analytic-matrix-solutions-preserving-the-analytic-test) and the operator bound,

<a id="equation-simultaneous-analytic-matrix-solutions-pairing-at-the-stopping-times"></a>

$$
\left|{\mathbb E}{\tau_N}\big(H_j V(Z_\infty)\big)\right|
                    \le 75\cdot 2^j\,{\mathbb P}(s_j<\infty).
\tag{29.6.12}
$$

 We only use this bound on the original conditional integral. It is independent of any choices of factors.

The process ${\mathfrak J^\circ}(h(Z_l))^{1/2}$ is a nonnegative submartingale. At a given point norm the matrix there by a linear functional of norm one, and use subharmonicity of the square root of the modulus for a scalar analytic function. Doob's $L^2$ inequality gives

$$
{\mathbb E}\sup_l{\mathfrak J^\circ}(h(Z_l))
                          \le4\int_{\mathbb T}{\mathfrak J^\circ}(h){\,d} m .
$$

 The sum of $2^j{\mathbb P}(s_j<\infty)$ over $j\ge J$ is bounded by twice the expectation on the left. Sum [(29.6.12)](#equation-simultaneous-analytic-matrix-solutions-pairing-at-the-stopping-times), observing that the differences eventually vanish since $h$ is bounded. The initial term $h(Z_{s_J})$ contributes at most $2^{J+1}\|{\mathfrak J}(V)\|_\infty$. Letting $J\to-\infty$, allowing the walk to vary with $J$, gives

<a id="equation-simultaneous-analytic-matrix-solutions-pairing-at-the-stopping-times-2"></a>

$$
\boxed{\quad
        \left|\int_{\mathbb T}{\tau_N}(hV){\,d} m\right|
                     \le 600\int_{\mathbb T}{\mathfrak J^\circ}(h){\,d} m .
          \quad}
\tag{29.6.13}
$$

 Both integrals are independent of the chosen step bound.

<a id="subsection-simultaneous-analytic-matrix-solutions-a-single-analytic-approximation"></a>

### (ix) A single analytic approximation

Apply Hahn–Banach to the functional of $h$ in [(29.6.13)](#equation-simultaneous-analytic-matrix-solutions-pairing-at-the-stopping-times-2), on analytic polynomials with zero constant coefficient. The dual of $L^1({\mathfrak J^\circ})$ is $L^\infty({\mathfrak J})$ under the normalized trace pairing, since all matrix spaces are finite dimensional. We obtain a measurable matrix $E$ with ${\mathfrak J}(E)\le600$ almost everywhere such that

$$
\int_{\mathbb T}{\tau_N}(h(V-E)){\,d} m=0
$$

 for all the test polynomials. Taking a positive power of the coordinate times any matrix unit shows that $V-E$ has no negative Fourier coefficients. Its Poisson extension is bounded and analytic, with boundary values $V-E$. This proves [(29.6.3)](#equation-simultaneous-analytic-matrix-solutions-a-local-hypothesis-in-one-of-2) by the definition of ${\mathfrak J}$, after undoing the normalizations of [§29.6(i)](#subsection-simultaneous-analytic-matrix-solutions-a-local-hypothesis-in-one-of-the-norms). $\square$

**A variant for the local hypothesis.** In [(29.6.2)](#equation-simultaneous-analytic-matrix-solutions-a-local-hypothesis-in-one-of) it suffices to have the estimate with a function analytic on the future list of the walk, in place of $L_a(Z_\infty)$, for almost every past at a finite stop. Its conditional product with an analytic mean-zero matrix must have mean zero. For example it is enough for this replacement to be bounded and analytic on that remaining list. In this formulation the same conditional bound must be available as the parameter $J$ varies.

**One point concerning the norms.** A symmetric gauge used on $N$ singular values can be applied unchanged to $r'\times N$ matrices with $r'<N$ by padding the list with zeros. Left multiplication by a rectangular contraction never increases the resulting norm. This also follows from the variational characterization of each singular value. We use this convention next.

<a id="subsection-simultaneous-analytic-matrix-solutions-the-analytic-nullspace"></a>

### (x) The analytic nullspace

Let $B$ be as in [§29.6](#section-simultaneous-analytic-matrix-solutions), with $r$ columns. Suppose first that $r\ge N$, extending the gauge of $\nu$ as in [§29.6(i)](#subsection-simultaneous-analytic-matrix-solutions-a-local-hypothesis-in-one-of-the-norms) in case a different shape is used below. The subspace

$$
{\mathcal K}=\{u\in H^2({\mathbb D};\mathbb C^r): B u=0\}
$$

 is closed and invariant under multiplication by $z$. If it is zero the solutions coincide. Otherwise choose an orthonormal basis $\theta_i$ of ${\mathcal K}\ominus z{\mathcal K}$. Their nonnegative shifts form an orthonormal basis of ${\mathcal K}$. Orthogonality follows by shift invariance, and the unaccounted subspace lies in every $z^k{\mathcal K}$, hence is zero.

Testing all differences of powers shows that the boundary inner products $\theta_i^*\theta_j$ are almost everywhere equal to $\delta_{ij}$. Indeed these are $L^1$ functions and the orthogonality gives every Fourier coefficient. There are at most $r$ columns since $H^2$ is separable and the columns are orthonormal pointwise almost everywhere. The resulting bounded analytic matrix $\Theta$ satisfies

$$
B\Theta=0,\qquad \Theta^*\Theta=I\quad\text{a.e. on }{\mathbb T},
           \qquad {\mathcal K}=\Theta H^2({\mathbb D};\mathbb C^l)
$$

 where $l$ is the number of columns.

In particular $Y_0-Y_1=\Theta A$ for an analytic $H^2$ matrix $A$. On the boundary, $A=\Theta^*(Y_0-Y_1)$ is bounded, so $A$ is bounded analytic. This argument needs neither a specified rank for $B$ nor a pointwise inverse at every point of the disk. For $r<N$ the same nullspace argument applies in dimension $r$, padding singular values as needed.

<a id="subsection-simultaneous-analytic-matrix-solutions-one-representative-for-both-estimates"></a>

### (xi) One representative for both estimates

Use [Theorem 29.6.2](#theorem-a-local-hypothesis-in-one-of-the-norms) with $V=\Theta^*Y_0$. Take $L=0$ and $L_a=A$ at every point, since

$$
\left\|V\right\|_{{\mathrm{op}}}\le M,\qquad
               \nu(V-A)=\nu(\Theta^*Y_1)\le K .
$$

 The conclusion gives an analytic matrix $U$ so that $V-U$ obeys both bounds in [(29.6.3)](#equation-simultaneous-analytic-matrix-solutions-a-local-hypothesis-in-one-of-2). Define $Y=Y_0-\Theta U$. It is analytic and $BY=C$. On the boundary,

$$
Y=(I-\Theta\Theta^*)Y_0+\Theta(V-U).
$$

 The first term is also $(I-\Theta\Theta^*)Y_1$. It has operator norm at most $M$ and $\nu$-norm at most $K$. The second term has the two bounds [(29.6.3)](#equation-simultaneous-analytic-matrix-solutions-a-local-hypothesis-in-one-of-2). Taking Poisson means gives [(29.6.1)](#equation-simultaneous-analytic-matrix-solutions), increasing the common constant by one. If one bound vanishes, its solution is zero and already satisfies both. $\square$

**Quotients by analytic subspaces.** The same proof works whenever the admissible changes in a solution consist of arbitrary matrices whose columns lie in a fixed closed shift-invariant subspace of $H^2$, with boundedness imposed on the chosen representative. Right multiplication by a fixed matrix is unnecessary.

**Near-optimal bounds.** Take $M$ and $K$ arbitrarily close to the separate infima. For finite sizes the bounds in [(29.6.1)](#equation-simultaneous-analytic-matrix-solutions) pass to the separate infima by taking a locally uniform subsequential limit. The same observation works for a family of boundary representatives in [Theorem 29.6.2](#theorem-a-local-hypothesis-in-one-of-the-norms) by weak-star compactness. The constant $601$ works in [(29.6.1)](#equation-simultaneous-analytic-matrix-solutions) with the estimates above. No effort has been made to minimize this factor.

<a id="subsection-simultaneous-analytic-matrix-solutions-a-solution-with-two-kinds-of-control"></a>

### (xii) A solution with two kinds of control

Let $F=(f_1,\ldots,f_m)$ be a polynomial row on the bidisk with $\delta\le |F|\le1$, where $\delta>0$. Let $U_0$ be unitary and $P$ an orthogonal projection on $\mathbb C^N$. Put

$$
S=U_0(I-P+tP),\qquad T=(P+t(I-P))U_0^*,\qquad
                      B(t)=(f_i(S,T))_{i=1}^m .
$$

 These pencils satisfy $ST=TS=tI$. Write $M_B$ for the least uniform operator norm of an analytic matrix solution of $BY=I_N$. It is finite since the original row has a bidisk algebra solution, and the substitution is contractive on that algebra by simultaneous diagonalization on the circle.

[§34.1(xiv)](operator-ideals-and-matrix-errors.md#subsection-normalized-schatten-bounds-pointwise-commuting-coefficients)–[§34.1(xv)](operator-ideals-and-matrix-errors.md#subsection-normalized-schatten-bounds-what-the-estimate-gives-on-linear-pencils) give constants $1<p<2$, $K<\infty$ depending only on $m,\delta$ and an analytic solution with $\sup_t(N^{-1}{\operatorname{Tr}} |Y|^p)^{1/p}\le K$. Use that input and [Theorem 29.6.1](#theorem-simultaneous-analytic-matrix-solutions). There is a single solution for which, for every $t\in{\mathbb D}$,

<a id="equation-simultaneous-analytic-matrix-solutions-a-solution-with-two-kinds-of"></a>

$$
\boxed{\quad
   s_j(Y(t))\le C_*\min\left(M_B,K(N/j)^{1/p}\right)
                         \qquad(1\le j\le N) .
       \quad}
\tag{29.6.14}
$$

 In fact we retain the stronger $p$-th moment bound with $C_* K$ as well. Thus for every $q\ge p$ the very same solution satisfies

$$
\big(N^{-1}{\operatorname{Tr}} |Y(t)|^q\big)^{1/q}
                 \le C_* K^{p/q} M_B^{1-p/q}.
$$

 The calculation uses each singular value to power $p$ and the common upper bound on the remaining power.

<a id="subsection-simultaneous-analytic-matrix-solutions-where-a-large-pairing-must-be-located"></a>

### (xiii) Where a large pairing must be located

Let $D(\zeta)$ be measurable of size $N\times mN$ with $\int_{\mathbb T}\left\|D\right\|_{1,N}{\,d} m=1$. Suppose the linear functional $\int{\tau_N}(DY){\,d} m$ has the same value for every bounded analytic solution, of modulus at least $cM_B$, $0<c\le1$. Such a large pairing requires concentration on few singular directions when $M_B$ is large.

Indeed take the column just obtained and set

$$
k=\min\left(N,\left\lfloor N
                  (2 C_* K/(c M_B))^p\right\rfloor\right).
$$

 The singular values with index greater than $k$ are at most $cM_B/2$, by [(29.6.14)](#equation-simultaneous-analytic-matrix-solutions-a-solution-with-two-kinds-of) including the boundary limits. In the trace pairing they can therefore contribute at most $cM_B/2$ in the singular value upper bound. The largest singular value is at most $C_*M_B$. It follows that

<a id="equation-simultaneous-analytic-matrix-solutions-where-a-large-pairing-must-be"></a>

$$
\boxed{\quad
               \int_{\mathbb T} N^{-1}\sum_{i=1}^{k}s_i(D){\,d} m
                                  \ge c/(2 C_*) .
                 \quad}
\tag{29.6.15}
$$

 The directions may vary over the circle. This conclusion does not require analyticity of $D$.

**The remaining issue.** A uniform bound on $M_B$ over all these pencils would give the bidisk corona theorem by the disk test in [§29.10(xii)](#subsection-operator-products-and-pencils-one-disk-parameter-and-two-linear-pencils). This includes its formulation using [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). Neither [(29.6.14)](#equation-simultaneous-analytic-matrix-solutions-a-solution-with-two-kinds-of) nor [(29.6.15)](#equation-simultaneous-analytic-matrix-solutions-where-a-large-pairing-must-be) excludes concentration on an exceptional set of singular directions. A separate calculation for approximation problems shows that such concentration can occur even for fixed scalar symbols evaluated on these pencils. Those symbols have not been shown to arise from corona rows.

<a id="section-commuting-solutions-on-prescribed-disk-sequences"></a>

## 29.7. Commuting solutions on prescribed disk sequences

One can solve the matrix equation modulo products of interpolating Blaschke products with estimates depending on the number of factors and their interpolation constants. The example distinguishes these simultaneous interpolation conditions from the global equation.

For scalar bidisk data a disk corona solution on one slice extends to a bounded holomorphic column on the whole bidisk, where we require the equation only on that slice. In a matrix model the extension can be required to commute with the data and with the other entries of the column. How far does this property go?

<a id="theorem-commuting-solutions-on-prescribed-disk-sequences"></a>

#### Theorem 29.7.1.

 For every $n\ge2$ there are commuting square rational inner matrices $S,T$ in one disk variable, regular up to the circle, with the following properties.

1. For every product $\theta$ of $k$ interpolating Blaschke products with interpolation constants at most $J$, there are bounded holomorphic matrices $D_\theta,E_\theta, R_\theta$ on the whole disk such that

   <a id="equation-commuting-solutions-on-prescribed-disk-sequences"></a>

   $$
   S D_\theta+T E_\theta+\theta R_\theta=I ,
             \qquad
      {\left\|D_\theta\right\|_{\infty}}+{\left\|E_\theta\right\|_{\infty}}+{\left\|R_\theta\right\|_{\infty}}
                                        \le C(k,J).
   \tag{29.7.1}
   $$

    All five matrix functions commute at each parameter. This includes repetitions of nodes, with jets counted.

2. For some constant unit vector $h$, every analytic solution of $S\xi+T\eta=h$ satisfies

   <a id="equation-commuting-solutions-on-prescribed-disk-sequences-2"></a>

   $$
   \left\|(\xi,\eta)\right\|_{H^2}\ge c\log n .
   \tag{29.7.2}
   $$

    There is an analytic right inverse of finite norm for each pair.

The constants are independent of matrix size. The coefficients in [(29.7.1)](#equation-commuting-solutions-on-prescribed-disk-sequences) are chosen separately for each $\theta$. In a scalar model they can be chosen in one commutative algebra for *all* $\theta$ at once. [§29.7(xi)](#subsection-commuting-solutions-on-prescribed-disk-sequences-a-lower-bound-for-a-commutator) quantifies why this matters for the construction.

<a id="subsection-commuting-solutions-on-prescribed-disk-sequences-interpolation-in-one-variable"></a>

### (i) Interpolation in one variable

For an interpolating Blaschke product we use the least constant $J$ for bounded scalar interpolation on its zeros in ${\mathbb D}$, with the supremum norm on data and functions. It has simple zeros. Different factors may share zeros.

**An elementary consequence.** Arbitrary bounded matrix or Banach space values on finitely many such nodes can be interpolated with norm at most $4J^2$ times the supremum of their norms. In fact for each sign vector $\varepsilon$ interpolate the signs by $f_\varepsilon$ of norm at most $2J$. Then $\psi_i=(\mathbb E\,\varepsilon_i f_\varepsilon)^2$ equals 1 at the $i$-th node and 0 at the others, and

$$
\sum_i|\psi_i(t)|\le 4J^2
$$

 by orthogonality of the signs. Use these functions as coefficients of the given values. For countably many nodes and finite matrices take a normal limit. For bounded holomorphic functions of another disk variable take the normal limit on the bidisk.

**Scalar data.** Let $F=(f,g)$ be bounded holomorphic on the bidisk with $\delta\le |F|\le1$. For one interpolating product $B(z)$, apply the disk corona theorem [[11]](../references.md#ref-carleson-corona) on every slice where $B$ vanishes. By the preceding interpolation,

$$
F H+B r=1,\qquad {\left\|H\right\|_{\infty}}+{\left\|r\right\|_{\infty}}\le C(\delta,J).
$$

 Here division by $B$ preserves the supremum norm of the numerator. One can first divide by finite subproducts and then take a normal limit. The same observation will be used for matrices below.

For $k$ factors multiply the identities $1-FH_j=B_j r_j$. Expanding or telescoping gives $F H+\theta r=1$ with bounds depending only on $\delta,k,J$. All choices belong to the same scalar function algebra.

<a id="subsection-commuting-solutions-on-prescribed-disk-sequences-the-role-of-a-common-algebra"></a>

### (ii) The role of a common algebra

For example, take a holomorphic family of strict contractions $W(t)$ on a finite dimensional space and substitute

$$
(z,w)=(t,W(t)).
$$

 Bounded holomorphic functions act by the disk functional calculus at each $t$, contractively and multiplicatively. One may first use polynomials, with the unitary argument in [§29.4(xxiii)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-a-solution-on-the-two-axes), then approximate dilates and pass to the limit locally. On compact parameter sets the norms of $W$ stay below 1. For bidisk algebra functions the substitution also works with general contractions.

This gives [(29.7.1)](#equation-commuting-solutions-on-prescribed-disk-sequences) for $S=f(t,W(t)),T=g(t,W(t))$. All the resulting coefficient matrices for all choices of $\theta$ commute with one another at every parameter. An affirmative scalar corona theorem would of course give one choice with $R_\theta=0$ for all $\theta$.

**What the theorem tests.** The examples here exclude an estimate for the wider class in which [(29.7.1)](#equation-commuting-solutions-on-prescribed-disk-sequences) is assumed for every such product but commutation is required only within each individual equation. These estimates alone cannot give the full bidisk theorem. This applies also to a proof using [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) if the scalar information is reduced to just those hypotheses.

**Organization.** First we give a bounded matrix completion modulo $\theta$. Next we use a triangular matrix and two cycles to get [(29.7.2)](#equation-commuting-solutions-on-prescribed-disk-sequences-2). A completion determines a pair of commuting maps on the space at each vertex. This gives [(29.7.1)](#equation-commuting-solutions-on-prescribed-disk-sequences), including near the two special parameters at which one of the cycles is singular. Finally we show how commutation between different choices would force a global right inverse in this method.

All spaces below are finite dimensional Hilbert spaces. Constants in the completion lemma are independent of every dimension. We use $\equiv$ modulo a scalar inner function to mean that the difference is that function times a bounded holomorphic matrix.

<a id="subsection-commuting-solutions-on-prescribed-disk-sequences-keeping-a-holomorphic-change-of-basis-invertible"></a>

### (iii) Keeping a holomorphic change of basis invertible

Use spaces ${\mathcal X},{\mathcal Y},{\mathcal N}$ and bounded holomorphic matrices

$$
{\mathcal N}\xrightarrow{\,A\,}{\mathcal X}\xrightarrow{\,B\,}{\mathcal Y},\qquad
          \ker B(t)={\operatorname{ran}} A(t) .
$$

 Suppose ${\left\|A\right\|_{\infty}}+{\left\|B\right\|_{\infty}}\le L_0$, each $A(t)$ has lower bound $1/L_0$, and each $B(t)$ has a right inverse of norm at most $L_0$. Write $\iota_j,\pi_j$ for coordinate inclusions and projections on ${\mathcal Y}\oplus{\mathcal N}$.

<a id="lemma-keeping-a-holomorphic-change-of-basis-invertible"></a>

#### Lemma 29.7.2.

 For any $\theta$ as in [§29.7](#section-commuting-solutions-on-prescribed-disk-sequences), there is a holomorphic isomorphism $H(t):{\mathcal Y}\oplus{\mathcal N}\to{\mathcal X}$ on the whole disk with

<a id="equation-commuting-solutions-on-prescribed-disk-sequences-keeping-a-holomorphic-change-of-basis"></a>

$$
\begin{gathered}
    {\left\|H\right\|_{\infty}}+{\left\|H^{-1}\right\|_{\infty}}\le C(L_0,k,J),\\
       B H\equiv\pi_1,\qquad H\iota_2\equiv A\pmod{\theta}.
 \end{gathered}
\tag{29.7.3}
$$

 In particular, with $Z=H\iota_1,\ K=\pi_2 H^{-1}$ we have

<a id="equation-commuting-solutions-on-prescribed-disk-sequences-keeping-a-holomorphic-change-of-basis-2"></a>

$$
K Z=0,\quad B Z\equiv I,\qquad
                  Z B+A K\equiv I\pmod{\theta}.
\tag{29.7.4}
$$

 Indeed $B\equiv\pi_1 H^{-1}$, and we can use the two coordinate projections in $H H^{-1}$.

**Proof of [(29.7.3)](#equation-commuting-solutions-on-prescribed-disk-sequences-keeping-a-holomorphic-change-of-basis).** Start with any constant unitary $H$ for the empty product $\theta_0=1$. The dimensions agree by exactness. Suppose [(29.7.3)](#equation-commuting-solutions-on-prescribed-disk-sequences-keeping-a-holomorphic-change-of-basis) holds modulo a product $\theta_0$ already treated. We want the next interpolating factor $B_1$ as well. Set

$$
U=(B H-\pi_1)/\theta_0,\qquad
             V=(H\iota_2-A)/\theta_0.
$$

 Both are bounded in terms of the previous estimates, and $U\iota_2=B V$. This last identity follows by $B A=0$.

<a id="subsection-commuting-solutions-on-prescribed-disk-sequences-adding-a-factor-including-common-zeros"></a>

### (iv) Adding a factor, including common zeros

At each zero $\lambda$ of $B_1$ use the following matrices evaluated there. Take a right inverse $Z_0$ of $B$ of norm at most $L_0$. Form the two-column block matrix

$$
\Delta=[-Z_0 U\iota_1,\ -V],\qquad
             H_{\rm new}=H+\theta_0\Delta.
$$

 Thus $B\Delta=-U$ and $\Delta\iota_2=-V$. The new matrix satisfies $B H_{\rm new}=\pi_1$ and $H_{\rm new}\iota_2=A$. It has a controlled inverse. Indeed, for $x=H_{\rm new}(y,u)$, first recover $y=B x$, then $A u=x-H_{\rm new}\iota_1 y$ and use the lower bound of $A$.

Put $M=H^{-1}H_{\rm new}$ at the node. If $\theta_0(\lambda)\ne0$, write

$$
M=\exp(\theta_0 D_1)\exp(\theta_0 D_2)
$$

 with bounded $D_1,D_2$. For ${\left\|M-I\right\|}\le1/2$ use the logarithm series divided by $\theta_0$ and $D_2=0$. Indeed ${\left\|M-I\right\|}\le C|\theta_0|$. Otherwise $|\theta_0|$ is bounded below. Take logarithms of the two factors in the polar decomposition, bounded by $\pi$ for the unitary and by the bounds for $M,M^{-1}$ for the positive factor. Divide each by $\theta_0$. At a common zero use $D_1=H^{-1}\Delta,\ D_2=0$.

Interpolate the $D_j$'s by [§29.7(i)](#subsection-commuting-solutions-on-prescribed-disk-sequences-interpolation-in-one-variable) and replace $H$ by $\widetilde H=H\exp(\theta_0 D_1)\exp(\theta_0 D_2)$ on the whole disk. The matrix and its inverse are bounded. The quotient $(\widetilde H-H)/\theta_0$ equals $\Delta$ at every new node, using the exponential series at common zeros. Hence both new residuals divided by $\theta_0$ vanish there. Division by $B_1$ proves the induction step. This establishes the lemma. $\square$

<a id="subsection-commuting-solutions-on-prescribed-disk-sequences-a-row-with-a-costly-constant-vector"></a>

### (v) A row with a costly constant vector

We recall the precise input from [§29.4(ii)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-a-triangular-matrix-and-its-adjoint)–[§29.4(iv)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-preparing-a-constant-right-side). We first use different names for the rectangular matrices, then apply [(29.7.3)](#equation-commuting-solutions-on-prescribed-disk-sequences-keeping-a-holomorphic-change-of-basis) to them. For $d_i=2^i,\ 1\le i\le n$ put

$$
\begin{gathered}
 M_{ij}=\mathbf1_{\{j>i\}}/(j-i)\quad (i\ne j),\quad M_{ii}=0,\qquad
 D={\operatorname{diag}}(t^{d_i}),\quad L=I+M^*,\\
    V=D L D^{-1},\qquad W=D^{-1}(I+M)D,\qquad G=D M D .
 \end{gathered}
$$

 The last three matrices are polynomial by triangularity. Use ${\mathcal X}=\mathbb C^{3n},\ {\mathcal Y}=\mathbb C^{2n},\ {\mathcal N}=\mathbb C^n$, and

$$
A z=(W^{-1}z,G W^{-1}z,0),\qquad
     B(x,y,\sigma)=\big(V^{-1}(y-Gx)-D\sigma,\sigma\big).
$$

 These matrices satisfy the hypotheses of [(29.7.3)](#equation-commuting-solutions-on-prescribed-disk-sequences-keeping-a-holomorphic-change-of-basis) with an absolute $L_0$. The required estimates are [(29.4.2)](#equation-inner-matrices-with-polynomial-inverse-coefficients-a-triangular-matrix-and-its-adjoint), [(29.4.3)](#equation-inner-matrices-with-polynomial-inverse-coefficients-a-triangular-matrix-and-its-adjoint-2), [(29.4.6)](#equation-inner-matrices-with-polynomial-inverse-coefficients-separating-low-and-high-indices-3) and the consequence in [§29.4(vi)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-the-cancellation-at-a-cut). In particular ${\left\|L\right\|}$ is comparable to $1+\log n$. In this section $A,B$ will always denote these maps from now on.

Let $v_*$ be a unit vector such that $|Lv_*|={\left\|L\right\|}$, and put $u_*=(0,v_*)$. If $B(x,y,\sigma)=u_*$, then $y-Gx=V D v_*$. Apply $\mathcal R b=(\widehat{b}_i(d_i))_i=\int_{\mathbb T} D^* b\,dm$, using normalized arc measure. This is a contraction on $H^2$ into $\mathbb C^n$. Since $G=D M D$, we have

$$
\mathcal R Gx=0,\qquad \mathcal R y=Lv_*.
$$

 Thus every $H^2$ solution for this constant unit vector has norm at least ${\left\|L\right\|}$. The same computation will also allow small errors in the low Taylor coefficients.

<a id="subsection-commuting-solutions-on-prescribed-disk-sequences-building-the-two-inner-matrices"></a>

### (vi) Building the two inner matrices

Use $N=100(2^n+n),\ l=1000N^2,\ r=2l,\ p=r+1,\ q=l+1$. Set

$$
\beta=\frac{a-t}{1-at},\quad\gamma=\frac{b+t}{1+bt},
                \qquad a=1-N/r,\quad b=1-N/l .
$$

 As in [(29.4.14)](#equation-inner-matrices-with-polynomial-inverse-coefficients-where-a-local-inverse-is-needed),

<a id="equation-commuting-solutions-on-prescribed-disk-sequences-building-the-two-inner-matrices"></a>

$$
\begin{aligned}
  \max(|\beta|^r,|\gamma|^l)&\le \mathrm e^{-N/3}\quad (|t|\le1/2),\\
  |\beta|<1/2&\ \Longrightarrow\ |\gamma|^l>9/10,\\
  |\gamma|<1/2&\ \Longrightarrow\ |\beta|^r>9/10.
 \end{aligned}
\tag{29.7.5}
$$

 On ${\mathcal E}={\mathcal Y}\oplus{\mathcal X}$ write $e=(u,X)$, $C_1 e=u$, $C_2 e=u-BX=:v$. At each vertex $0\le i\le r,\ 0\le j\le l$ choose a rational inner $J_{ij}$ such that

$$
J_{ij}H^2({\mathcal E})=
      \{e\in H^2({\mathcal E}): C_1 e\in\beta^i H^2,\ C_2 e\in\gamma^j H^2\}.
$$

 Use $J_{00}=I$. This is the construction in [§29.4(xii)](#subsection-inner-matrices-with-polynomial-inverse-coefficients-the-norm-used-at-a-vertex) with boundary matrix $H=I$. It does not use the completion matrix of [(29.7.3)](#equation-commuting-solutions-on-prescribed-disk-sequences-keeping-a-holomorphic-change-of-basis) here.

Take the orthogonal sum of copies of ${\mathcal E}$ over all vertices. Write the value of a vector $f$ at one vertex in the coordinates $e=J_{ij} f_{ij}$. The first shift $S$ increases $i$, multiplying $e$ by $\beta$, except on the return $r\to0$ where it multiplies by 1. The second shift $T$ increases $j$, multiplying by $\gamma$, except on $l\to0$ where it multiplies by 1. Thus

<a id="equation-commuting-solutions-on-prescribed-disk-sequences-building-the-two-inner-matrices-2"></a>

$$
S^p=\beta^r I,\qquad T^q=\gamma^l I.
\tag{29.7.6}
$$

 They commute and are rational inner. Each arrow preserves the required divisibilities, removing any pole of the destination inverse, and is unitary on the circle.

<a id="subsection-commuting-solutions-on-prescribed-disk-sequences-what-enters-the-initial-vertex"></a>

### (vii) What enters the initial vertex

There is an analytic right inverse of finite norm by [(29.7.6)](#equation-commuting-solutions-on-prescribed-disk-sequences-building-the-two-inner-matrices-2) and scalar division for the two finite Blaschke products with disjoint zeros. Consider the constant unit vector $h$ supported at $(0,0)$, of value $(u_*,0)$ there. Suppose $S\xi+T\eta=h$. The two incoming vectors are

$$
e'=J_{r0}\xi_{r0},\quad e''=J_{0l}\eta_{0l}=(u',X),
                   \qquad e'+e''=(u_*,0).
$$

 Here $X=(x,y,\sigma)$. The vertex conditions give $C_1 e'=\beta^r h_1,\ C_2 e''=\gamma^l h_2$. By the circle norms,

$$
\left\|h_1\right\|_{H^2}+\left\|h_2\right\|_{H^2}+\left\|X\right\|_{H^2}
                             \le C \left\|(\xi,\eta)\right\|_{H^2}.
$$

 Consequently $B X=u_*-\beta^r h_1-\gamma^l h_2$, or

$$
y-Gx=V\big(D v_*-\beta^r\alpha(h_1)-\gamma^l\alpha(h_2)\big),
                     \quad \alpha(u_0,u_1)=u_0+D u_1 .
$$

 For $\psi=\beta^r$ or $\gamma^l$, rescale Taylor coefficients at radius $1/2$ to obtain

$$
\begin{aligned}
   |\mathcal R(V\psi h_0)|
       &\le 2^{d_n}\left\|(V\psi h_0)(\,\cdot\,/2)\right\|_{H^2}\\
       &\le 2^{d_n}{\left\|L\right\|}\,\mathrm e^{-N/3}\left\|h_0\right\|_{H^2}
                                     \le C\left\|h_0\right\|_{H^2}.
 \end{aligned}
$$

 We used [(29.7.5)](#equation-commuting-solutions-on-prescribed-disk-sequences-building-the-two-inner-matrices), the circle norm of $V$ and the definition of $N$. Applying $\mathcal R$ to the previous identity now gives

$$
c\log n\le |L v_*|\le C\left\|(\xi,\eta)\right\|_{H^2}.
$$

 This is [(29.7.2)](#equation-commuting-solutions-on-prescribed-disk-sequences-2). It requires no commutation of any kind for the unknown vectors. $\square$

<a id="subsection-commuting-solutions-on-prescribed-disk-sequences-two-maps-with-zero-product"></a>

### (viii) Two maps with zero product

Fix one product $\theta$ as in [(29.7.1)](#equation-commuting-solutions-on-prescribed-disk-sequences) and use $H,Z,K$ from [(29.7.3)](#equation-commuting-solutions-on-prescribed-disk-sequences-keeping-a-holomorphic-change-of-basis)–[(29.7.4)](#equation-commuting-solutions-on-prescribed-disk-sequences-keeping-a-holomorphic-change-of-basis-2) for the rectangular data in [§29.7(v)](#subsection-commuting-solutions-on-prescribed-disk-sequences-a-row-with-a-costly-constant-vector). On ${\mathcal E}$ define bounded holomorphic matrices

$$
P e=(0,-Z v),\qquad Q e=(B Z u, Z u+A K X),
              \qquad e=(u,X),\quad v=u-B X .
$$

 They obey the exact identities

<a id="equation-commuting-solutions-on-prescribed-disk-sequences-two-maps-with-zero-product"></a>

$$
\begin{array}{c|cc}
      & C_1 & C_2\\ \hline
   P & C_1 P=0 & C_2 P=B Z C_2\\
   Q & C_1 Q=B Z C_1 & C_2 Q=0 .
  \end{array}
\tag{29.7.7}
$$

 The last zero uses $B A=0$. Therefore $P Q=0$. In the other order $Q P=0$ by $K Z=0$ on the entire disk. Also

<a id="equation-commuting-solutions-on-prescribed-disk-sequences-two-maps-with-zero-product-2"></a>

$$
(P+Q)e=(B Z u,(Z B+A K)X),\qquad
                       P+Q\equiv I\pmod{\theta}
\tag{29.7.8}
$$

 by [(29.7.4)](#equation-commuting-solutions-on-prescribed-disk-sequences-keeping-a-holomorphic-change-of-basis-2). No idempotence of $P,Q$ is needed away from the prescribed nodes.

**Acting at all vertices.** For an operator $L_1$ on ${\mathcal E}$ let $\widehat L_1$ mean the same action in all the $e$-coordinates of [§29.7(vi)](#subsection-commuting-solutions-on-prescribed-disk-sequences-building-the-two-inner-matrices). For $P,Q$ these are bounded holomorphic matrices on the whole disk. By [(29.7.7)](#equation-commuting-solutions-on-prescribed-disk-sequences-two-maps-with-zero-product) they preserve all vertex conditions, so $J_{ij}^{-1}P J_{ij}$, and likewise for $Q$, has no pole. The operator bounds follow from the boundary norms, since the $J_{ij}$ are inner. More explicitly the rational inverses are bounded near the circle for each fixed example. The analytic products are thus bounded, and their supremum norms are at most the bounds of their almost everywhere boundary values. The two hatted matrices commute with the shifts, since in these coordinates each arrow is scalar.

<a id="subsection-commuting-solutions-on-prescribed-disk-sequences-dividing-without-losing-zeros"></a>

### (ix) Dividing without losing zeros

It follows from [(29.7.7)](#equation-commuting-solutions-on-prescribed-disk-sequences-two-maps-with-zero-product)–[(29.7.8)](#equation-commuting-solutions-on-prescribed-disk-sequences-two-maps-with-zero-product-2) that

$$
L_\theta=(I-P-Q)/\theta
$$

 is bounded and also preserves every vertex condition. Indeed $C_s L_\theta=((I-B Z)/\theta)C_s$ for $s=1,2$. Here $(I-B Z)/\theta$ is holomorphic and bounded by [(29.7.4)](#equation-commuting-solutions-on-prescribed-disk-sequences-keeping-a-holomorphic-change-of-basis-2). It is important to divide before conjugating at each vertex, since $\theta$ could vanish at $a$ or $-b$. We obtain

<a id="equation-commuting-solutions-on-prescribed-disk-sequences-dividing-without-losing-zeros"></a>

$$
I-\widehat P-\widehat Q=\theta\widehat L_\theta,
               \qquad {\left\|\widehat L_\theta\right\|_{\infty}}\le C(k,J).
\tag{29.7.9}
$$

Consider now the two expressions, initially defined away from $a,-b$,

$$
D_{\rm rev}=\beta S^{-1}\widehat P,\qquad
                 E_{\rm rev}=\gamma T^{-1}\widehat Q.
$$

 Both products are holomorphic and bounded by $C(k,J)$ throughout the disk.

For the first product each ordinary reverse edge $i+1\to i$ has multiplier $P$ in the $e$-coordinates. It maps the starting space into the destination by [(29.7.7)](#equation-commuting-solutions-on-prescribed-disk-sequences-two-maps-with-zero-product). On the reverse return $0\to r$ it has multiplier $\beta P$. The large extra divisibility by $\beta^r$ in the first coordinate holds since $C_1 P=0$. The other divisibility is preserved. The argument for the second product uses $Q,\gamma$ and $C_2 Q=0$. The boundary norm argument in [§29.7(viii)](#subsection-commuting-solutions-on-prescribed-disk-sequences-two-maps-with-zero-product) applies to every arrow. Since different vertices have different destinations, it applies to the whole shifts.

All these operators commute. This follows away from the exceptional parameters by $P Q=Q P=0$, [(29.7.9)](#equation-commuting-solutions-on-prescribed-disk-sequences-dividing-without-losing-zeros) and the commutation with the shifts. Extend the identities by holomorphy. Thus the construction has retained commutation on the entire disk while realizing [(29.7.8)](#equation-commuting-solutions-on-prescribed-disk-sequences-two-maps-with-zero-product-2) modulo $\theta$.

<a id="subsection-commuting-solutions-on-prescribed-disk-sequences-choosing-the-coefficients-for-all-parameters"></a>

### (x) Choosing the coefficients for all parameters

The three scalar functions $\beta^r,\gamma^l,\beta\gamma$ have joint modulus at least $1/4$ on ${\mathbb D}$. Indeed if either factor is smaller than $1/2$ in modulus use [(29.7.5)](#equation-commuting-solutions-on-prescribed-disk-sequences-building-the-two-inner-matrices), and otherwise use their product. Choose a single disk corona solution

$$
d_1\beta^r+d_2\gamma^l+h_0\beta\gamma=1,\qquad
            {\left\|d_1\right\|_{\infty}}+{\left\|d_2\right\|_{\infty}}+{\left\|h_0\right\|_{\infty}}\le C_0
$$

 for an absolute $C_0$, independent of $\theta$. Write $\rho=h_0\beta\gamma$. Define

<a id="equation-commuting-solutions-on-prescribed-disk-sequences-choosing-the-coefficients-for-all-parameters"></a>

$$
\begin{aligned}
   D_\theta&=d_1 S^{p-1}+h_0\gamma D_{\rm rev},\\
   E_\theta&=d_2 T^{q-1}+h_0\beta E_{\rm rev},\\
   R_\theta&=\rho\widehat L_\theta .
 \end{aligned}
\tag{29.7.10}
$$

 As $S,T$ are contractive, the bounds follow from [§29.7(viii)](#subsection-commuting-solutions-on-prescribed-disk-sequences-two-maps-with-zero-product)–[§29.7(ix)](#subsection-commuting-solutions-on-prescribed-disk-sequences-dividing-without-losing-zeros). The commutation was verified there. By [(29.7.6)](#equation-commuting-solutions-on-prescribed-disk-sequences-building-the-two-inner-matrices-2) we have

$$
S D_\theta=d_1\beta^r I+\rho\widehat P,\quad
    T E_\theta=d_2\gamma^l I+\rho\widehat Q .
$$

 Adding and using [(29.7.9)](#equation-commuting-solutions-on-prescribed-disk-sequences-dividing-without-losing-zeros) proves [(29.7.1)](#equation-commuting-solutions-on-prescribed-disk-sequences), completing the theorem. $\square$

**A local consequence.** For any $t_0$ choose $\theta$ with one simple zero at $t_0$ and no others. On a disk $|\theta|<\epsilon$ of fixed positive pseudohyperbolic radius, the defect $\theta R_\theta$ has norm at most $1/2$. Multiplying the two coefficients by the common inverse of $I-\theta R_\theta$ gives a uniformly bounded analytic commuting solution there. The same argument works on a sublevel set of a general $\theta$, with the level and bounds then depending only on $k,J$.

<a id="subsection-commuting-solutions-on-prescribed-disk-sequences-a-lower-bound-for-a-commutator"></a>

### (xi) A lower bound for a commutator

For each $\lambda\in{\mathbb D}$ take the construction [(29.7.10)](#equation-commuting-solutions-on-prescribed-disk-sequences-choosing-the-coefficients-for-all-parameters) with one simple Blaschke factor vanishing at $\lambda$. Write $D_\lambda,E_\lambda,H_\lambda,Z_\lambda,K_\lambda$ and so on. Use the same scalar functions in [§29.7(x)](#subsection-commuting-solutions-on-prescribed-disk-sequences-choosing-the-coefficients-for-all-parameters) for all these choices. The following assertion holds for any choices of the completions with the common bound in [(29.7.3)](#equation-commuting-solutions-on-prescribed-disk-sequences-keeping-a-holomorphic-change-of-basis).

<a id="proposition-a-lower-bound-for-a-commutator"></a>

#### Proposition 29.7.3.

 For all sufficiently large $n$, for each fixed index $\mu\in{\mathbb D}$ there is an index $\lambda$ such that

<a id="equation-commuting-solutions-on-prescribed-disk-sequences-a-lower-bound-for-a-commutator"></a>

$$
{\left\|[D_\lambda,E_\mu](\lambda)\right\|}\ge c_1>0.
\tag{29.7.11}
$$

 Here $c_1$ and the threshold for $n$ may depend on the common absolute bounds, but are independent of $\mu$.

**Proof.** Take $r_0=\exp(-C_1/d_n)$ with $C_1$ a sufficiently large absolute constant. For $n$ large,

$$
|\rho(t)|\ge1/2\qquad(|t|\le r_0).
$$

 Indeed $|\beta|\le(a+r_0)/(1+a r_0) \le1-(1-a)(1-r_0)/2$ and similarly for $\gamma$. Thus both high powers are at most $\exp(-N(1-r_0)/2)$, which is at most $\exp(-25C_1)$ once $d_n\ge C_1$. Use the definition of $\rho$ and $C_0$ in [§29.7(x)](#subsection-commuting-solutions-on-prescribed-disk-sequences-choosing-the-coefficients-for-all-parameters).

Suppose the left side of [(29.7.11)](#equation-commuting-solutions-on-prescribed-disk-sequences-a-lower-bound-for-a-commutator) is smaller than $\epsilon$ for all $|\lambda|\le r_0$. All coefficient matrices commute with $S,T$, so

$$
[S D_\lambda,T E_\mu]
      =ST[D_\lambda,E_\mu]=\rho^2[\widehat P_\lambda,\widehat Q_\mu].
$$

 Compressing to $(0,0)$, where $J_{00}=I$, gives ${\left\|[P_\lambda,Q_\mu](\lambda)\right\|}\le4\epsilon$.

<a id="subsection-commuting-solutions-on-prescribed-disk-sequences-what-commutation-would-imply-for-the-row"></a>

### (xii) What commutation would imply for the row

For any two indices $P_\lambda Q_\mu=0$ by [(29.7.7)](#equation-commuting-solutions-on-prescribed-disk-sequences-two-maps-with-zero-product). However

$$
Q_\mu P_\lambda e=(0,-A K_\mu Z_\lambda v).
$$

 Use $e=(v,0)$ and the uniform lower bound for $A$. The assumption on the commutator implies

$$
{\left\|K_\mu(\lambda) Z_\lambda(\lambda)\right\|}
                                \le 4 L_0\epsilon .
$$

 Since $B(\lambda)Z_\lambda(\lambda)=I$, use the splitting $I=Z_\mu\pi_1 H_\mu^{-1}+H_\mu\iota_2 K_\mu$ at $t=\lambda$ to get

$$
{\left\| I-B Z_\mu \pi_1 H_\mu^{-1}Z_\lambda\right\|}
                          \le C\epsilon  \quad (t=\lambda).
$$

 Choose $\epsilon>0$ small enough to make the right side at most $1/2$. Thus $B(t)Z_\mu(t)$ has a uniformly bounded right inverse throughout $|t|\le r_0$. It is square, so its actual inverse is bounded and holomorphic there. In particular

$$
Z_\mu(B Z_\mu)^{-1}u_*
$$

 solves the rectangular equation on that disk, with a uniform bound. Only the index $\mu$ is used in this holomorphic formula.

The calculation in [§29.7(v)](#subsection-commuting-solutions-on-prescribed-disk-sequences-a-row-with-a-costly-constant-vector) still gives $\mathcal R y=L v_*$ for this solution since it is an identity of Taylor coefficients. On the smaller disk,

$$
{\left\|L\right\|}=|\mathcal R y|\le r_0^{-d_n}\left\|y(r_0\,\cdot)\right\|_{H^2}
                                      \le C\exp(C_1).
$$

 This contradicts [(29.4.2)](#equation-inner-matrices-with-polynomial-inverse-coefficients-a-triangular-matrix-and-its-adjoint) for all sufficiently large $n$, proving [(29.7.11)](#equation-commuting-solutions-on-prescribed-disk-sequences-a-lower-bound-for-a-commutator). $\square$

**Scope.** This obstruction concerns the construction [(29.7.10)](#equation-commuting-solutions-on-prescribed-disk-sequences-choosing-the-coefficients-for-all-parameters). It does not exclude every possible method of choosing coefficients for [(29.7.1)](#equation-commuting-solutions-on-prescribed-disk-sequences) in a common commutative algebra. Whether that stronger hypothesis suffices for a uniform bound in the global matrix equation remains a separate question.

<a id="section-the-obstruction-to-a-pointwise-matrix-inverse"></a>

## 29.8. The obstruction to a pointwise matrix inverse

For the row $(1,z^N)$ a constant analytic inverse is available. The least norm pointwise matrix inverse nevertheless has large derivative energy on an appropriate vector. Estimating this particular inverse can therefore introduce an artificial loss.

In the disk model of [§29.10(xii)](#subsection-operator-products-and-pencils-one-disk-parameter-and-two-linear-pencils), the two coordinates act on a finite dimensional space $E$ by

$$
X(t)=V(I-P+tP),\quad Y(t)=(P+t(I-P))V^*,\qquad t\in{\mathbb D} ,
$$

 where $V$ is unitary and $P$ an orthogonal projection. In particular $XY=YX=tI$. For a bidisk polynomial row $F$ put ${\cal F}=F(X,Y)$ and write

$$
p={\cal F}^*({\cal F}{\cal F}^*)^{-1}
$$

 where defined. This is the least norm pointwise right inverse, in the sense of minimizing the norm of each output.

<a id="theorem-the-obstruction-to-a-pointwise-matrix-inverse"></a>

#### Theorem 29.8.1.

 Fix $0<\gamma<1/4$. For all large $n$ there are choices of $E,V,P$, a positive integer $N\le 3 n^{2n+1}$ and a polynomial vector $h$ of unit $H^2({\mathbb D};E)$ norm such that, for $F(z,w)=(1,z^N)$,

$$
\boxed{\displaystyle
       \int_{\mathbb D} |(\partial_{\bar t}p(t))h(t)|^2(1-|t|^2){\,d} A(t)
                               \ \ge\ c_\gamma n^{2\gamma}.}
$$

 Here $dA=dx\,dy/\pi$. The row has an analytic right inverse of norm one, namely the column $(I,0)^{\mathsf T}$ in this model. Dividing the row by $\sqrt 2$ gives the normalization $1/\sqrt2\le |F|\le1$ and only increases the displayed integral.

The result concerns an attempted square integral estimate for the usual correction by $\bar\partial$. It holds inside the exact commuting model, even for a row depending on a single coordinate. It leaves the existence of bounded analytic solutions for general rows open.

<a id="subsection-the-obstruction-to-a-pointwise-matrix-last-rows-of-leading-sections"></a>

### (i) Last rows of leading sections

Index $\ell^2$ from 1, identifying $e_j$ with $z^{j-1}$ in $H^2({\mathbb D})$. Put

$$
b(z)=\left(\frac{1+z}{1-z}\right)^\gamma,\qquad
        \tau=\tan(\pi\gamma),\qquad
        M=T_{i\tau\,\mathrm{sgn}(\sin\theta)} .
$$

 Use the branch with $b(0)=1$. The Toeplitz operator $T_u$ means multiplication on the circle followed by orthogonal projection onto $H^2$. Thus $M^*=-M,\ {\left\|M\right\|}\le\tau<1$, and $M$ has a real matrix since the symbol at $-\theta$ is the conjugate of that at $\theta$. Denote the leading $k$-square by $M_k$. Let

$$
R_k=M_k^*(I+M_k M_k^*)^{-1}
       =\tfrac12\big((I+M_k)^{-1}-(I-M_k)^{-1}\big).
$$

 Define the lower triangular $n$-square $L_n$ by using the last row of $R_k$, followed by zeros, as row $k$. We will prove that

<a id="equation-the-obstruction-to-a-pointwise-matrix-inverse-last-rows-of-leading-sections"></a>

$$
{\left\|L_n\right\|}\ge c_\gamma n^\gamma.
\tag{29.8.1}
$$

**The infinite first column.** Define $R$ by the same formula for $M$. Both $b$ and $1/b$ belong to $H^2$, for example by the coefficient bounds in [§29.8(ii)](#subsection-the-obstruction-to-a-pointwise-matrix-the-last-rows-act-in-the-same-direction). On the circle $b/\bar b=\exp(i\pi\gamma\,\mathrm{sgn}(\sin\theta))$. Consequently

$$
\begin{aligned}
 I+M&=(\cos\pi\gamma)^{-1} T_{b/\bar b},\\
 I-M&=(\cos\pi\gamma)^{-1} T_{\bar b/b}.
 \end{aligned}
$$

 Applying the first Toeplitz operator to $1/b$ gives 1, by projecting $1/\bar b$. Applying the second to $b$ also gives 1. Hence

<a id="equation-the-obstruction-to-a-pointwise-matrix-inverse-last-rows-of-leading-sections-2"></a>

$$
Re_1=\tfrac{\cos\pi\gamma}{2}\,(1/b-b).
\tag{29.8.2}
$$

<a id="subsection-the-obstruction-to-a-pointwise-matrix-the-last-rows-act-in-the-same-direction"></a>

### (ii) The last rows act in the same direction

Write $b(z)=\sum_{j\ge0} b_j z^j$. The identity $(1-z^2)b'=2\gamma b$ gives $j b_j=2\gamma\sum_{\ell\ge0} b_{j-1-2\ell}$ for $j\ge1$, with negative indices zero. Thus all the coefficients are positive. Evaluating at $r=\exp(-1/j)$ gives $\sum_{l\le j} b_l\le {\mathrm e} b(r)\le C j^\gamma$, hence $b_j\le C j^{\gamma-1}$ for $j\ge1$. Also $1/b(z)=b(-z)$. For large $m$ we have

<a id="equation-the-obstruction-to-a-pointwise-matrix-inverse-the-last-rows-act-in-the"></a>

$$
\sum_{0\le j<m,\ j\ {\rm odd}} b_j
                                      \ \ge\ c m^\gamma .
\tag{29.8.3}
$$

 Indeed take $r=\exp(-A/m)$. The full weighted odd sum is $(b(r)-1/b(r))/2\ge c(m/A)^\gamma$ for $m/A$ large. The weighted tail from $m$ is at most $\exp(-A/2)b(\sqrt r)\le C\exp(-A/2)(m/A)^\gamma$. Fix $A$ large. Constants here and below may depend on $\gamma$.

**Finite sections.** Write $P_k$ for projection to the first $k$ coordinates. For $x=(I\pm M)^{-1} e_1$ the coefficient bounds give ${\left\|(I-P_k)x\right\|}\le C k^{\gamma-1/2}$. Apply $P_k$ to its equation and use ${\left\|(I\pm M_k)^{-1}\right\|}\le1$ by skew symmetry. Subtraction yields

<a id="equation-the-obstruction-to-a-pointwise-matrix-inverse-the-last-rows-act-in-the-2"></a>

$$
{\left\|R_k e_1-P_k R e_1\right\|}\le C k^{\gamma-1/2}.
\tag{29.8.4}
$$

 Reversing the coordinates on both sides sends $M_k$ to $-M_k$, by the Toeplitz property, and sends $R_k$ to $-R_k$. Since $R_k$ is real skew symmetric, the last row read backward is exactly the transpose of its first column.

Let $v$ be $m^{-1/2}$ on the last $m=\lfloor\eta n\rfloor$ indices and zero elsewhere. For the last $\lfloor m/2\rfloor$ rows, [(29.8.2)](#equation-the-obstruction-to-a-pointwise-matrix-inverse-last-rows-of-leading-sections-2)–[(29.8.4)](#equation-the-obstruction-to-a-pointwise-matrix-inverse-the-last-rows-act-in-the-2) give

$$
|(L_n v)_k|\ge c m^{\gamma-1/2}-C n^{\gamma-1/2}.
$$

 Indeed at least $m/2$ initial coefficients enter, all nonpositive. Take $\eta>0$ small and sum squares to prove [(29.8.1)](#equation-the-obstruction-to-a-pointwise-matrix-inverse-last-rows-of-leading-sections).

<a id="subsection-the-obstruction-to-a-pointwise-matrix-separating-the-radii"></a>

### (iii) Separating the radii

Complete the contraction $M_n$ to a unitary $U$ of size $2n$ with upper left corner $M_n$, by extending the orthonormal columns of $\binom{M_n}{(I-M_n^*M_n)^{1/2}}$. For $1\le j\le n$ set

$$
a_j=n^{2j-1},\quad d_j=n^{2j},\qquad
      a_{n+j}=d_{n+j}=n^{2n+1}=:D .
$$

 Write $H_a,H_d$ for the corresponding diagonal matrices of exponents, and set

$$
D_a(t)=\operatorname{diag}(t^{a_j}),\qquad
   D_d(t)=\operatorname{diag}(t^{d_j}),\qquad A(t)=D_a(t)U D_d(t).
$$

 For a unit $v$ as in [§29.8(ii)](#subsection-the-obstruction-to-a-pointwise-matrix-the-last-rows-act-in-the-same-direction), append $n$ zeros to it and put $h(t)=D_a(t)v$, of $H^2$ norm one.

**The derivative.** First use the row ${\cal F}=(I,A)$ on this $2n$-dimensional space. Set $Q=I+AA^*$, so that $p=\binom I{A^*}Q^{-1}$. Differentiation gives

<a id="equation-the-obstruction-to-a-pointwise-matrix-inverse-separating-the-radii"></a>

$$
\partial_{\bar t}p
         =\binom{-A}I(I+A^*A)^{-1}A'^* Q^{-1},\qquad
   |(\partial_{\bar t}p)h|\ge 2^{-1/2}|A'^* Q^{-1}h| .
\tag{29.8.5}
$$

 For $r=|t|>0$, write $R_a=D_a^*D_a,\ R_d=D_d^*D_d$ and put

$$
x=D_a^*Q^{-1}h=(I+R_a U R_d U^*)^{-1} R_a v .
$$

 The equality follows by multiplying $Q Q^{-1}h=h$ by $D_a^*$. Using the two diagonal derivatives gives exactly

<a id="equation-the-obstruction-to-a-pointwise-matrix-inverse-separating-the-radii-2"></a>

$$
\bar t A'^*Q^{-1}h=D_d^*(H_d U^*+U^* H_a)x.
\tag{29.8.6}
$$

 Although $h$ is analytic, $x$ depends only on $r$. The first term in [(29.8.6)](#equation-the-obstruction-to-a-pointwise-matrix-inverse-separating-the-radii-2) will recover the triangular matrix.

<a id="subsection-the-obstruction-to-a-pointwise-matrix-one-component-on-each-annulus"></a>

### (iv) One component on each annulus

Fix $1\le k\le n$ and set $r=\exp(-s/d_k)$, $1\le s\le2$. In dimension $2n$ use $P_k$ again for projection onto the first $k$ entries. Put $R_d^0=P_{k-1}+\mathrm e^{-2s} e_k e_k^*$. Then, uniformly in $k,s$,

<a id="equation-the-obstruction-to-a-pointwise-matrix-inverse-one-component-on-each-annulus"></a>

$$
{\left\|R_a-P_k\right\|}+{\left\|R_d-R_d^0\right\|}+{\left\|H_a R_a/d_k\right\|}\le C/n .
\tag{29.8.7}
$$

 Indeed $a_j/d_k$ is at most $1/n$ or at least $n$, with the small case precisely $j\le k$. Apply the same estimate to $d_j/d_k$ except at $j=k$.

For positive contractions $B,C$, the inverse of $I+BC$ has norm at most two, by $I-B^{1/2}(I+B^{1/2}CB^{1/2})^{-1} B^{1/2}C$. Thus $|x|\le2$, and $|H_a x/d_k|\le C/n$ by $x=R_a(v-U R_d U^*x)$. By [(29.8.7)](#equation-the-obstruction-to-a-pointwise-matrix-inverse-one-component-on-each-annulus) and the inverse difference identity,

$$
|x-x^0|\le C/n,\qquad
                   x^0=(I+P_k U R_d^0 U^*)^{-1}P_k v .
$$

 This vector is supported on the first $k$ entries. There

$$
x^0=(I+M_k M_k^*-(1-\mathrm e^{-2s})u u^*)^{-1}P_k v ,
                   \qquad u=M_k e_k .
$$

 Writing $B=I+M_k M_k^*$, multiplication by $u^* B^{-1}$ now gives

$$
|u^*x^0|
      =\frac{|u^* B^{-1}P_k v|}
              {1-(1-\mathrm e^{-2s})u^* B^{-1}u}
      \ \ge\ |(L_n v)_k| .
$$

 The denominator is positive since $|u|<1$. In [(29.8.6)](#equation-the-obstruction-to-a-pointwise-matrix-inverse-separating-the-radii-2) use just component $k$ and $|(D_d)_{kk}|=\mathrm e^{-s}$. Since $(U^*x^0)_k=u^*x^0$,

<a id="equation-the-obstruction-to-a-pointwise-matrix-inverse-one-component-on-each-annulus-2"></a>

$$
|A'^* Q^{-1} h|/d_k\ \ge\
                        \mathrm e^{-2}|(L_n v)_k|-C/n .
\tag{29.8.8}
$$

<a id="subsection-the-obstruction-to-a-pointwise-matrix-embedding-the-calculation"></a>

### (v) Embedding the calculation

The annuli just used are disjoint for $n\ge2$. On each of them $1-r^2$ is comparable to $1/d_k$ and $|r{\,d} r|=r^2{\,d} s/d_k$. By [(29.8.5)](#equation-the-obstruction-to-a-pointwise-matrix-inverse-separating-the-radii), [(29.8.8)](#equation-the-obstruction-to-a-pointwise-matrix-inverse-one-component-on-each-annulus-2) and $a^2\le 2 b^2+2 c^2$ for $0\le a\le b+c$,

$$
\int_{\mathbb D} |(\partial_{\bar t}p)h|^2(1-|t|^2){\,d} A
           \ \ge\ c \sum_{k=1}^n |(L_n v)_k|^2-C/n
           \ \ge\ c' n^{2\gamma}
$$

 for all large $n$.

**Realization as a single coordinate power.** Write $A(t)$ as a product $B_N(t)\cdots B_1(t)$ with $N=2D+1$. Indeed $D_d(t)$ is the product of $D$ diagonal matrices which in position $j$ have $t$ in the first $d_j$ factors and 1 thereafter. Use $U$ as the next factor and then the $D$ factors for $D_a$. Each factor has the form $V_j(I-P_j+t P_j)$ with $V_j$ unitary and $P_j$ an orthogonal projection.

Use $N$ copies of $\mathbb C^{2n}$ cyclically. Send copy $j$ to copy $j+1$, modulo $N$, by $B_j(t)$. This defines $X(t)$ of the required form, using the direct sum of the projections and the unitary block shift with weights $V_j$. Use the companion $Y(t)$ in [§29.8](#section-the-obstruction-to-a-pointwise-matrix-inverse). Now $X(t)^N$ is block diagonal and its first block is precisely $A(t)$. Thus for $F=(1,z^N)$ the pointwise inverse and its derivative preserve the calculation on the first block. Place $h$ there. Since $N\le3 n^{2n+1}$, the proof is complete. $\square$

**Consequence.** A dimension independent square estimate on the antiholomorphic derivative of this particular inverse would be too strong. In this example its correction to an analytic inverse is bounded by two, despite the growing integral. Thus the obstruction would still allow an argument estimating the correction by cancellation in a signed integral.

<a id="section-selecting-an-inner-matrix-by-degree"></a>

## 29.9. Selecting an inner matrix by degree

To annihilate a list of linear functionals on all columns of an inner matrix one may choose a product of elementary inner matrix factors of controlled degree. The bound counts functionals and allows multiplication by a constant unitary.

Let $d,j$ be positive integers. Write $H^2_j=H^2({\mathbb D},\mathbb C^j)$. Use $b_a(z)=(z-a)/(1-\bar a z)$ for $|a|<1$. For a line $L\subset\mathbb C^j$ write $P_L$ for its orthogonal projection and set

$$
B_{a,L}=I-P_L+b_a P_L .
$$

 These elementary matrix inner functions have determinant $b_a$.

<a id="theorem-selecting-an-inner-matrix-by-degree"></a>

#### Theorem 29.9.1.

 For any $d$ bounded linear functionals $\ell_1,\ldots,\ell_d$ on $H^2_j$, there exists a product $\Theta$ of at most $d$ such factors, up to a constant unitary, for which

<a id="equation-selecting-an-inner-matrix-by-degree"></a>

$$
\boxed{\qquad \ell_i(\Theta e_k)=0\qquad
                    (1\le i\le d,\ 1\le k\le j).\qquad}
\tag{29.9.1}
$$

 Thus every column satisfies all the conditions. The degree bound is independent of the number of columns and is sharp. Indeed take $\ell_i(f)=e_1^* f(t_i)$ at distinct disk points. Every $t_i$ must be a zero of the determinant.

We prove a continuous equivariant version with an independent disk variable at each step. In particular a single product can move a whole tuple of vectors out of a $d$-dimensional exceptional space, one rank-one change at a time. The resulting positive operators have total rank at most $d$. [§29.9(ix)](#subsection-selecting-an-inner-matrix-by-degree-from-two-singular-value-thresholds)–[§29.9(xi)](#subsection-selecting-an-inner-matrix-by-degree-a-failure-for-unrestricted-positive-weights) apply this to the bidisk corona problem and describe a remaining norm estimate.

<a id="subsection-selecting-an-inner-matrix-by-degree-one-variable-for-each-factor"></a>

### (i) One variable for each factor

For $|a|=1$ extend $b_a$ to be the constant $-a$; this is continuous for compact convergence on the disk. On the compact oriented manifold with corners

$$
{\mathcal M}=({\overline{\mathbb D}}\times{\mathbb{CP}^{j-1}})^d
$$

 form the ordered product

$$
\Psi(\zeta_1,\ldots,\zeta_d)=
                  B_{a_1,L_1}(\zeta_1)\cdots B_{a_d,L_d}(\zeta_d).
$$

 Let ${\mathcal X}$ consist of all these products times a constant unitary on the right. Use compact convergence in the open polydisk. Write $\Psi_\Delta(z)=\Psi(z,\ldots,z)$. A boundary parameter gives a constant unitary factor. It can be moved to the right, rotating the lines of subsequent factors by $U B_{a,L}=B_{a,UL} U$.

<a id="theorem-one-variable-for-each-factor"></a>

#### Theorem 29.9.2.

 Every continuous map

<a id="equation-selecting-an-inner-matrix-by-degree-one-variable-for-each-factor"></a>

$$
R\colon{\mathcal X}\longrightarrow\mathbb C^{d\times j},
        \qquad R(\Psi U)=R(\Psi)U\quad(U\in{\mathrm U}(j))
\tag{29.9.2}
$$

 has a zero. The final unitary can be omitted when seeking this zero.

To obtain [Theorem 29.9.1](#theorem-selecting-an-inner-matrix-by-degree) use the rows $\big(\ell_i(\Psi_\Delta e_k)\big)_{k=1}^j$. They are continuous because the diagonal matrix functions are inner, their columns have Hardy norm one, and compact convergence gives coefficient convergence. This gives weak convergence in $H^2_j$, even norm convergence since the limiting columns also have norm one.

For [Theorem 29.9.2](#theorem-one-variable-for-each-factor) we compute a nonzero degree on the interior of ${\mathcal M}$. Its real dimension $2dj$ matches that of the target. In the homotopy argument it is essential to control zeros on the boundary.

<a id="subsection-selecting-an-inner-matrix-by-degree-exactly-one-product-for-each-ordering"></a>

### (ii) Exactly one product for each ordering

Fix distinct points $t_1,\ldots,t_d$ in the open disk and a unit vector $v\in\mathbb C^j$. Use the map

$$
R_0(\Psi)=
            \begin{pmatrix} v^*\Psi_\Delta(t_1)\\
                             \vdots\\ v^*\Psi_\Delta(t_d)
              \end{pmatrix}.
$$

 This has no zero on the boundary since each $t_i$ must be a zero of $\det\Psi_\Delta$ and a boundary product has degree at most $d-1$.

On ${\mathcal M}$ the final unitary is taken to be $I$. At a zero the $a_r$'s are the points $t_i$ in some order. Permute the output rows so that $a_r=t_r$ there. In row $r$ all factors except the $r$-th are invertible at $t_r$. In row one this forces $L_1={\mathbb C} v$. Inductively, the preceding factors multiply $v^*$ on the right by a nonzero scalar at $t_r$, so $L_r={\mathbb C} v$. Thus there are exactly $d!$ points above zero.

We compute the real local signs using the complex orientations on each ${\mathbb D}\times{\mathbb{CP}^{j-1}}$ and on the target rows. Permuting two rows of complex coordinates preserves the real orientation. It therefore suffices to consider the ordering $a_r=t_r$ for the differential, with the $t_r$'s in any order.

The derivative of row $r$ with respect to any later factor is zero, since multiplication up to and including factor $r$ has already annihilated $v^*$ at $t_r$. This gives a lower triangular derivative in real blocks.

<a id="subsection-selecting-an-inner-matrix-by-degree-all-signs-agree"></a>

### (iii) All signs agree

For the diagonal block we may ignore the nonzero scalar from earlier factors and the invertible right matrix from later factors. These act complex linearly on the target row. Use a unitary basis with $v=e_1$ and local coordinates $L={\operatorname{span}}(1,\xi)^t$, $\xi\in\mathbb C^{j-1}$. Then

$$
v^*B_{a,L}(t_r)=
          (1,0)+(b_a(t_r)-1)
                         \frac{(1,\xi^*)}{1+|\xi|^2}.
$$

 At $a=t_r,\ \xi=0$ the real differential is

$$
(\dot a,\dot\xi)\ \longmapsto\
            \left(-\frac{\dot a}{1-|t_r|^2},-\dot\xi^*\right).
$$

 In particular there is no contribution from differentiating the denominator of $b_a(t_r)$ because its numerator vanishes. The first component is complex linear, and conjugation occurs in $j-1$ complex coordinates. Each block is invertible with sign $(-1)^{j-1}$.

Consequently the degree of the reference map on the interior at zero is

<a id="equation-selecting-an-inner-matrix-by-degree-all-signs-agree"></a>

$$
\deg(R_0\circ\Psi,\mathcal M^\circ,0)
                             =(-1)^{d(j-1)}d!.
\tag{29.9.3}
$$

 Here $\Psi$ in the composition denotes the map from the parameter space to the ordered product. We use the ordinary degree of a continuous map of an oriented compact manifold with boundary to real space of the same dimension, with the target point avoided on the boundary. Equivalently use the induced map on top relative homology. This also covers the corners of the product of closed disks.

A straight homotopy of [(29.9.2)](#equation-selecting-an-inner-matrix-by-degree-one-variable-for-each-factor) to $R_0$ need not avoid zero on the boundary. [§29.9(iv)](#subsection-selecting-an-inner-matrix-by-degree-the-dimension-after-removing-constants) and [§29.9(v)](#subsection-selecting-an-inner-matrix-by-degree-a-perturbation-that-avoids-zero) justify a small perturbation that avoids this issue.

<a id="subsection-selecting-an-inner-matrix-by-degree-the-dimension-after-removing-constants"></a>

### (iv) The dimension after removing constants

Suppose $R$ in [(29.9.2)](#equation-selecting-an-inner-matrix-by-degree-one-variable-for-each-factor) has no zero. We may first approximate it uniformly by an equivariant map $R_1$ smooth in all the factor parameters, still without zeros. In detail, polynomials in finitely many Taylor coefficients on the polydisk and their conjugates form a self-conjugate algebra separating the points of ${\mathcal X}$. Use Stone–Weierstrass entrywise, then replace the approximation $P$ by

$$
R_1(\Psi)=\int_{{\mathrm U}(j)}
                            P(\Psi U)U^*\,dU
$$

 using normalized Haar measure. The coefficient functions of the elementary factors are smooth up to $|a|=1$. The integral preserves the error bound and gives [(29.9.2)](#equation-selecting-an-inner-matrix-by-degree-one-variable-for-each-factor).

Form $R_t=(1-t)R_0+t R_1$ for $0\le t\le1$. For the zero condition on the boundary we may delete all constant factors and ignore the final unitary by equivariance. There are finitely many index sets $I$ of surviving factors. For $|I|\le d-1$ their parameters range over the smooth manifold

$$
\mathcal M_I=({\mathbb D}\times{\mathbb{CP}^{j-1}})^{|I|},
                \qquad \dim_{{\mathbb R}}\mathcal M_I=2j|I|\le2j(d-1).
$$

 Use the product in its original slots, with the other slots equal to $I_j$. These are allowed elements of ${\mathcal X}$, since $b_{-1}=1$. Write $\Psi_I$ for such a product.

The smaller dimension is obtained by removing the boundary factors before counting. Counting the full boundary faces of ${\mathcal M}$ would lose this advantage in a homotopy.

<a id="subsection-selecting-an-inner-matrix-by-degree-a-perturbation-that-avoids-zero"></a>

### (v) A perturbation that avoids zero

Stack the first $d+1$ matrix Taylor coefficients of the diagonal product vertically in a matrix

$$
J(\Psi)\in\mathbb C^{(d+1)j\times j}.
$$

 It has rank $j$. Indeed, after a common scalar denominator with constant term one, the entries have numerator degree at most $d$. If the first $d+1$ coefficients annihilate a vector, the whole diagonal product annihilates it, impossible for a nonzero vector by unitarity on the circle.

Use perturbations $R_t^D(\Psi)=R_t(\Psi)+D J(\Psi)$, where $D\in\mathbb C^{d\times(d+1)j}$. These preserve [(29.9.2)](#equation-selecting-an-inner-matrix-by-degree-one-variable-for-each-factor). For each index set of [§29.9(iv)](#subsection-selecting-an-inner-matrix-by-degree-the-dimension-after-removing-constants) the map

$$
(\text{parameters of }\Psi_I,t,D)
                 \longmapsto R_t(\Psi_I)+D J(\Psi_I)
$$

 is a submersion in $D$, since $J$ has full column rank. Its zero manifold for $0<t<1$ has dimension at most

$$
\dim_{{\mathbb R}}\{D\}+2j(d-1)+1-2dj
                     <\dim_{{\mathbb R}}\{D\}.
$$

 The projection to $D$-space therefore has measure zero, by smoothness on countably many charts. The same reasoning applies at each endpoint with the $t$ dimension removed. Choose $D$ arbitrarily small outside the finite union of these exceptional sets.

The perturbed homotopy avoids zero on the boundary. At the initial endpoint a sufficiently small perturbation retains degree [(29.9.3)](#equation-selecting-an-inner-matrix-by-degree-all-signs-agree) by compactness of the boundary. At the terminal endpoint it retains absence of zeros by compactness of ${\mathcal X}$. This contradicts homotopy invariance of degree. [Theorem 29.9.2](#theorem-one-variable-for-each-factor) and hence [Theorem 29.9.1](#theorem-selecting-an-inner-matrix-by-degree) follow. $\square$

<a id="subsection-selecting-an-inner-matrix-by-degree-moving-a-tuple-out-of-a-subspace"></a>

### (vi) Moving a tuple out of a subspace

Let $E\subset{\mathcal H}$ have dimension $d$, and let $X\colon\mathbb C^j\to{\mathcal H}$ have columns $x_1,\ldots,x_j$. Take arbitrary strict contractions $C_1,\ldots,C_d$ on ${\mathcal H}$. No mutual commutation is required.

<a id="theorem-moving-a-tuple-out-of-a-subspace"></a>

#### Theorem 29.9.3.

 One can choose unit vectors $v_k\in\mathbb C^j$ and $a_k\in{\mathbb D}$ so that, starting at $X_0=X$, the updates

<a id="equation-selecting-an-inner-matrix-by-degree-moving-a-tuple-out-of-a"></a>

$$
\begin{aligned}
    u_k&=X_{k-1}v_k,\qquad
    X_k=X_{k-1}(I-v_kv_k^*)+b_{a_k}(C_k)^*u_k v_k^*
 \end{aligned}
\tag{29.9.4}
$$

 give $Z=X_d$ with $P_E Z=0$. Identity updates are allowed. Each step is contractive in Hilbert–Schmidt norm.

**Proof.** For $\Psi=\sum_{\alpha}\Psi_\alpha\zeta^\alpha$ in ${\mathcal X}$ use the operator

$$
{\mathcal F}(\Psi)=\sum_{\alpha\in\mathbb N_0^d}
             C_d^{*\,\alpha_d}\cdots C_1^{*\,\alpha_1}
                                    X\Psi_\alpha .
$$

 Coefficient convergence and strictness give continuity by summable domination. The map $P_E{\mathcal F}(\Psi)$ satisfies [(29.9.2)](#equation-selecting-an-inner-matrix-by-degree-one-variable-for-each-factor) after choosing coordinates in $E$. [Theorem 29.9.2](#theorem-one-variable-for-each-factor) gives a zero. Expanding the ordered product implements [(29.9.4)](#equation-selecting-an-inner-matrix-by-degree-moving-a-tuple-out-of-a), with a conjugation of the scalar parameter of each Blaschke factor since the series is evaluated on $C_k^*$. Boundary factors are constant unitaries. Move these to the right and discard them, using identity steps in the vacant slots. Contractivity follows by splitting off $v_k$ orthogonally and using the disk contraction $b_{a_k}(C_k)$. $\square$

<a id="subsection-selecting-an-inner-matrix-by-degree-one-positive-term-per-step"></a>

### (vii) One positive term per step

For an active step in [(29.9.4)](#equation-selecting-an-inner-matrix-by-degree-moving-a-tuple-out-of-a) put

$$
y_k=\sqrt{1-|a_k|^2}\,(I-a_k C_k^*)^{-1}u_k ,
$$

 and put $y_k=0$ for an identity step. For a vector $u$ we write $u u^*$ for its rank-one positive operator. By [(29.9.4)](#equation-selecting-an-inner-matrix-by-degree-moving-a-tuple-out-of-a),

$$
\begin{aligned}
  X_{k-1}X_{k-1}^*-X_kX_k^*
    &=u_k u_k^*-b_{a_k}(C_k)^*u_k u_k^* b_{a_k}(C_k)\\
    &=y_k y_k^*-C_k^* y_k y_k^* C_k .
 \end{aligned}
$$

 For the second equality multiply out $I-a_k C_k^*$ and $C_k^*-\bar a_k$ on the common resolvent vector. For an identity step use zero on both sides. Thus

<a id="equation-selecting-an-inner-matrix-by-degree-one-positive-term-per-step"></a>

$$
XX^*-ZZ^*=\sum_{k=1}^d
                        (y_k y_k^*-C_k^*y_k y_k^* C_k).
\tag{29.9.5}
$$

For a single repeated contraction $S$, this reads

<a id="equation-selecting-an-inner-matrix-by-degree-one-positive-term-per-step-2"></a>

$$
\boxed{\quad G-S^*G S=XX^*-ZZ^*,\quad
         G\ge0,\quad {\operatorname{rank}} G\le d,\quad P_E Z=0 .\quad}
\tag{29.9.6}
$$

 Here $G=\sum_k y_k y_k^*$. For an arbitrary prescribed list of the two symbols $S,T$, write $G_S,G_T$ for the sums over the corresponding slots. Then

<a id="equation-selecting-an-inner-matrix-by-degree-one-positive-term-per-step-3"></a>

$$
XX^*-ZZ^*=(G_S-S^*G_S S)+(G_T-T^*G_T T) .
\tag{29.9.7}
$$

 Their ranks are at most the respective numbers of slots.

For finite-dimensional ${\mathcal H}$ and ${\left\|C_k\right\|}\le\rho<1$ all the operators above are bounded with explicit estimates, for example $\left\|y_k\right\|^2\le \left\|X\right\|_{{\mathrm{HS}}}^2/(1-\rho^2)$ by maximizing $(1-t^2)/(1-\rho t)^2$.

<a id="subsection-selecting-an-inner-matrix-by-degree-one-inequality-for-every-commuting-operator"></a>

### (viii) One inequality for every commuting operator

Let $B$ be a bounded operator commuting with all the $C_k$. Applying $B^*$ to [(29.9.4)](#equation-selecting-an-inner-matrix-by-degree-moving-a-tuple-out-of-a) gives exactly the same updates from $B^*X$ to $B^* Z$. In particular

$$
\left\|B^* Z\right\|_{{\mathrm{HS}}}\le\left\|B^*X\right\|_{{\mathrm{HS}}}.
$$

 There is also an exact identity. In the two-coordinate case set

$$
D_S=I-SS^*,\qquad D_T=I-TT^* .
$$

 Take the trace of [(29.9.7)](#equation-selecting-an-inner-matrix-by-degree-one-positive-term-per-step-3) against $B B^*$ and commute the factors. For any finite list of such operators $B_i$ one obtains

<a id="equation-selecting-an-inner-matrix-by-degree-one-inequality-for-every-commuting-operator"></a>

$$
\begin{aligned}
      \sum_i\big(\left\|B_i^* X\right\|_{{\mathrm{HS}}}^2-\left\|B_i^* Z\right\|_{{\mathrm{HS}}}^2\big)
       ={}&\sum_i\left\|G_S^{1/2}B_i D_S^{1/2}\right\|_{{\mathrm{HS}}}^2\\
          &+\sum_i\left\|G_T^{1/2}B_i D_T^{1/2}\right\|_{{\mathrm{HS}}}^2 .
 \end{aligned}
\tag{29.9.8}
$$

 This includes the single-coordinate form when all slots use $S$. The identity controls the changes for all lists at once, although the choice out of $E$ used only one map [(29.9.2)](#equation-selecting-an-inner-matrix-by-degree-one-variable-for-each-factor).

**The role of rank.** The positive $G_S,G_T$ in [(29.9.8)](#equation-selecting-an-inner-matrix-by-degree-one-inequality-for-every-commuting-operator) act on the original Hilbert space. Using one independent scalar product per column by the usual scalar selection argument could cost $jd$ rank-one terms in [(29.9.5)](#equation-selecting-an-inner-matrix-by-degree-one-positive-term-per-step). The matrix selection makes the total at most $d$, and the choice of coordinate in each slot is free in advance.

Only Hilbert–Schmidt contraction of the tuples was used. An update in [(29.9.4)](#equation-selecting-an-inner-matrix-by-degree-moving-a-tuple-out-of-a) can increase the operator norm by moving one column toward another.

<a id="subsection-selecting-an-inner-matrix-by-degree-from-two-singular-value-thresholds"></a>

### (ix) From two singular value thresholds

Take commuting strict contractions $S,T$, a bounded holomorphic row $F=(f_1,\ldots,f_m)$ on $\mathbb D^2$, and $A_i=f_i(S,T)$. Write $H=\sum_i A_i A_i^*$. Assume $0\le s<r$ and

$$
E={\bf1}_{[0,r)}(H^{1/2}){\mathcal H},\qquad
       \dim E=d<\infty,\qquad
       L\subset{\bf1}_{[0,s]}(H^{1/2}){\mathcal H},\quad\dim L=j>0 .
$$

 Use as $X$ an isometry from $\mathbb C^j$ onto $L$. The final tuple $Z$ lies in $E^\perp$, so

<a id="equation-selecting-an-inner-matrix-by-degree-from-two-singular-value-thresholds"></a>

$$
r^2\left\|Z\right\|_{{\mathrm{HS}}}^2\le\sum_i\left\|A_i^* Z\right\|_{{\mathrm{HS}}}^2
                  \le {\operatorname{Tr}}(X^*H X)\le j s^2.
\tag{29.9.9}
$$

 In particular the identity [(29.9.7)](#equation-selecting-an-inner-matrix-by-degree-one-positive-term-per-step-3) has initial term $P_L$ and error $ZZ^*$ of trace at most $j(s/r)^2$.

For any prescribed allocation of the $d$ slots, there are therefore positive $G_S,G_T$ with the stated rank bounds for which

<a id="equation-selecting-an-inner-matrix-by-degree-from-two-singular-value-thresholds-2"></a>

$$
\begin{aligned}
   {\operatorname{Tr}}(G_S D_S)+{\operatorname{Tr}}(G_T D_T)&\ge j(1-s^2/r^2),\\
   \sum_i\big(\left\|G_S^{1/2} A_i D_S^{1/2}\right\|_{{\mathrm{HS}}}^2
          +\left\|G_T^{1/2} A_i D_T^{1/2}\right\|_{{\mathrm{HS}}}^2\big)&\le j s^2 .
 \end{aligned}
\tag{29.9.10}
$$

 Use [(29.9.8)](#equation-selecting-an-inner-matrix-by-degree-one-inequality-for-every-commuting-operator) first for the identity and then for the row entries. The weaker second line can be sharpened to [(29.9.8)](#equation-selecting-an-inner-matrix-by-degree-one-inequality-for-every-commuting-operator), keeping the terminal tuple.

These conclusions require no pointwise corona hypothesis. If $F$ also obeys $\delta\le|F|\le1$, what matters is whether the two lines in [(29.9.10)](#equation-selecting-an-inner-matrix-by-degree-from-two-singular-value-thresholds-2) can differ by an arbitrarily large factor.

<a id="subsection-selecting-an-inner-matrix-by-degree-a-positive-operator-with-a-prescribed-difference"></a>

### (x) A positive operator with a prescribed difference

It is enough to consider slots using $S$ alone. Put $\mathcal R_F(D)=\sum_i A_i D A_i^*$. Equations [(29.9.6)](#equation-selecting-an-inner-matrix-by-degree-one-positive-term-per-step-2), [(29.9.9)](#equation-selecting-an-inner-matrix-by-degree-from-two-singular-value-thresholds), [(29.9.10)](#equation-selecting-an-inner-matrix-by-degree-from-two-singular-value-thresholds-2) give the following specific data:

<a id="equation-selecting-an-inner-matrix-by-degree-a-positive-operator-with-a-prescribed"></a>

$$
\begin{gathered}
       G\ge0,\quad {\operatorname{rank}} G\le d,\quad G-S^*G S=P_L-ZZ^*,
                  \quad{\operatorname{ran}} Z\subset E^\perp,\\
       {\operatorname{Tr}}(G D_S)\ge j(1-s^2/r^2),\qquad
       {\operatorname{Tr}}(G\mathcal R_F(D_S))\le j s^2 .
 \end{gathered}
\tag{29.9.11}
$$

 A uniform bound

<a id="equation-selecting-an-inner-matrix-by-degree-a-positive-operator-with-a-prescribed-2"></a>

$$
{\operatorname{Tr}}(G D_S)\le C_{m,\delta}\,
                                     {\operatorname{Tr}}(G\mathcal R_F(D_S))
\tag{29.9.12}
$$

 for a choice of the witnesses in [(29.9.11)](#equation-selecting-an-inner-matrix-by-degree-a-positive-operator-with-a-prescribed), say with $s\le r/2$, would force a uniform lower bound on $s$. For finite matrices one could take $j=1$, $s$ the smallest singular value, and $r$ a fixed positive number. The resulting uniform bound would imply the bidisk corona theorem by the finite tests in [§33.1(xi)](size-and-rank-in-finite-tests.md#subsection-the-dimension-of-nearly-singular-tests-a-finite-interpolation-equivalence)–[§33.1(xiv)](size-and-rank-in-finite-tests.md#subsection-the-dimension-of-nearly-singular-tests-what-would-suffice-for-the-full-problem). [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) permits the fixed singular generator in those tests, with the corresponding normalization of the data.

**The distinction from the ordinary Hardy estimate.** The weighted trace inequality in [Theorem 33.3.2](size-and-rank-in-finite-tests.md#theorem-an-exact-characterization-of-hardy-division), uses a pair of positive weights $P,Q$ with $SPS^*\le P$ and $T^*QT\le Q$, in either coordinate order. Inserting $D_S,G$ into that theorem is unjustified. Even $S D_S S^*\le D_S$ can fail for a strictly contracted two by two shift.

<a id="subsection-selecting-an-inner-matrix-by-degree-a-failure-for-unrestricted-positive-weights"></a>

### (xi) A failure for unrestricted positive weights

For $0<q<1$ on $\mathbb C^2$ let

$$
S e_1=q e_2,\quad S e_2=0,\qquad T=0,\qquad
    f(z,w)=\frac{2+z}{3}.
$$

 This scalar row satisfies $1/3\le|f|\le1$. We have $D_S={\operatorname{diag}}(1,1-q^2)$ and $S D_S S^*={\operatorname{diag}}(0,q^2)$. With $x=e_2-(q/2)e_1$ and $G=x x^*$ we find

$$
\begin{aligned}
      {\operatorname{Tr}}(G D_S)&=1-q^2+q^2/4,\\
      {\operatorname{Tr}}(G\mathcal R_f(D_S))&=\frac49(1-q^2).
 \end{aligned}
$$

 Indeed $f(S,0)^*x=(2/3)e_2$. The ratio diverges as $q\uparrow1$, even for this rank-one $G$. The example uses an arbitrary positive weight. It does not address [(29.9.12)](#equation-selecting-an-inner-matrix-by-degree-a-positive-operator-with-a-prescribed-2) with the prescribed difference and spectral conditions of [(29.9.11)](#equation-selecting-an-inner-matrix-by-degree-a-positive-operator-with-a-prescribed).

**Scope of the result.** The selection theorem controls the total number of rank-one changes across all the vectors. The exact identity [(29.9.8)](#equation-selecting-an-inner-matrix-by-degree-one-inequality-for-every-commuting-operator) survives for a whole commuting family. Neither fact bounds the norm of the positive operator in [(29.9.6)](#equation-selecting-an-inner-matrix-by-degree-one-positive-term-per-step-2) independently of the contractions. For example a single resolvent in [§29.9(vii)](#subsection-selecting-an-inner-matrix-by-degree-one-positive-term-per-step) can grow when the disk parameter and the norm of the contraction approach one.

The proof of [(29.9.1)](#equation-selecting-an-inner-matrix-by-degree) is independent of the corona applications. The open step is the uniform lower estimate on the special data in [(29.9.11)](#equation-selecting-an-inner-matrix-by-degree-a-positive-operator-with-a-prescribed) or an alternative use of the freedom to choose the slots in [(29.9.7)](#equation-selecting-an-inner-matrix-by-degree-one-positive-term-per-step-3).

<a id="section-operator-products-and-pencils"></a>

## 29.10. Operator products and pencils

Products of analytic operators can be used in a structured scalar row by applying fixed functionals. The resulting estimates record the number of summands, the lengths of the products and the functional norms. The pencil constructions describe additional finite tests.

<a id="subsection-operator-products-and-pencils-successive-operator-factors"></a>

### (i) Successive operator factors

The positive result of [§6.5(i)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-several-monomial-parameters-at-once) has a useful extension. As there, one entry $g$ of the normalized row is completely arbitrary. For the others allow finite sums of expressions

<a id="equation-operator-products-and-pencils-successive-operator-factors"></a>

$$
L\big(T_s(p_s(x))\cdots T_1(p_1(x))v\big),
\tag{29.10.1}
$$

 where $v$ is a unit vector, the $p_j$ are monomials, and the $T_j$ are analytic contraction-valued maps between consecutive Hilbert spaces. The last $L$ is a bounded linear functional. It suffices that application to each fixed vector be holomorphic. Repetitions of the same parameter are allowed. The Hilbert spaces need not have finite dimension.

<a id="theorem-successive-operator-factors"></a>

#### Theorem 29.10.1.

 For a pointwise lower bound $\delta>0$, there is a bounded solution with norm controlled by $\delta$, the number of entries and summands, the lengths in [(29.10.1)](#equation-operator-products-and-pencils-successive-operator-factors) and the norms of the functionals. One can also substitute this class for [(6.5.1)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-several-monomial-parameters-at-once) in [§6.6(iii)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-a-way-around-the-approximation-obstruction), with uniform bounds on those parameters for each summand of [(6.6.4)](structured-data-and-the-singular-reduction.md#equation-iteration-and-the-obstruction-to-density-a-way-around-the-approximation-obstruction). In particular we can include the singular generator $S$ of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

**Why not partition all factors at once?** The partition lemma in [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives) applies to a Hilbert ball. Here an operator may vary greatly in operator norm. Instead, one first chooses a label for the input vector to an operator, then partitions for the effect of that operator on just one fixed vector. The later partitions depend on the earlier labels.

For instance, with scalar Schur functions $h_k$ on the disk, the diagonal operator with entries $h_k(z)$ is an analytic contraction on $\ell^2$ in the required sense. Taking it between a vector $b(w)$ and a row $d(w)^{\mathsf T}$ of Hilbert ball maps gives

$$
\sum_k d_k(w)\,h_k(z)\, b_k(w).
$$

 Even when $h_k(z)=z^k$, no uniform control on the operator norm of the derivative near the circle is used. [§29.10(iii)](#subsection-operator-products-and-pencils-absolutely-summable-coefficients-in-each-slice) exploits this example.

<a id="subsection-operator-products-and-pencils-choosing-partitions-after-earlier-labels"></a>

### (ii) Choosing partitions after earlier labels

Divide the exponents in a monomial by their greatest common divisor and absorb the resulting power into the associated $T_j$. Consider one expression [(29.10.1)](#equation-operator-products-and-pencils-successive-operator-factors). Fix a small tolerance $\eta_0>0$. Start by partitioning the first parameter using [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) for $T_1(\cdot)v$, with oscillation at most $\eta_0$. For each nonempty label support choose a value $v_1$ of that map there. In that branch use [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) for $T_2(\cdot)v_1$. Having chosen $v_{j-1}$ of norm at most one, do the same for $T_j(\cdot)v_{j-1}$, choosing its value $v_j$ on the new support. Induction by the contraction property gives

$$
|T_j(p_j(x))\cdots T_1(p_1(x))v-v_j|\le j\eta_0
$$

 on the intersection of the first $j$ supports. All the bounds on the partitions are uniform across branches. Concatenate the procedures for the finitely many expressions in a sum. With $\eta_0$ small enough the sum has oscillation less than any prescribed $\tau>0$ on each final intersection.

**Gluing in reverse order.** The arguments of [§6.5(viii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-removing-one-partition) and [§6.6(vii)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-keeping-room-to-apply-the-extension-lemma) still apply to this tree of choices. Pad with constant partitions to give a common depth. When the last partition on a branch is removed, the entire prefix of labels is fixed, so the children are precisely the labels of a single disk partition. Their derivative and overlap bounds are the same as before. The prefix imposes restrictions of the form in [§6.6(vii)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-keeping-room-to-apply-the-extension-lemma), which permits repeated directions. At that step tighten the prefix thresholds by the same increments as in [(6.5.7)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-completing-the-proof-of-the-theorem). All columns at the next shorter depth therefore have a common bound. Repeating this procedure proves the result for finite sums, using the local reciprocals from [§6.5(viii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-removing-one-partition).

For the version with [(6.6.4)](structured-data-and-the-singular-reduction.md#equation-iteration-and-the-obstruction-to-density-a-way-around-the-approximation-obstruction), the same argument gives [(6.6.7)](structured-data-and-the-singular-reduction.md#equation-iteration-and-the-obstruction-to-density-passing-failure-to-a-smaller-region) whenever $a$ is now a sum of the form allowed here. Use oscillation below $\tau/4$. This is the only use of [(6.5.1)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-several-monomial-parameters-at-once) in the selection and termination argument of [§6.6(ix)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-starting-the-iteration). It proves the asserted extension. $\square$

<a id="subsection-operator-products-and-pencils-absolutely-summable-coefficients-in-each-slice"></a>

### (iii) Absolutely summable coefficients in each slice

An entry may now have the form

<a id="equation-operator-products-and-pencils-absolutely-summable-coefficients-in-each-slice"></a>

$$
b(z,w)=\sum_{k\ge0} a_k(w)h_k(z),\qquad
    {\left\|h_k\right\|_{\infty}}\le1,\qquad
    \sup_{w\in{\mathbb D}}\sum_{k\ge0}|a_k(w)|\le M,
\tag{29.10.2}
$$

 with analytic $a_k$. The bound is pointwise in $w$. It involves no sum of the sup norms. The two variables in this representation may be any two monomial parameters. They may be different for different entries.

**Factorization.** For nonzero $a_k$ write $a_k=I_k O_k$ with inner and outer factors on the disk. Put $b_k=I_k\sqrt{O_k}$, $d_k=\sqrt{O_k}$, using analytic square roots. For a zero term take both factors zero. The boundary values satisfy $|b_k|^2=|d_k|^2=|a_k|$. By finite partial sums and passage to radial limits, the sum of the boundary absolute values is at most $M$ almost everywhere. Poisson domination therefore gives

$$
\sum_k|b_k(w)|^2\le M,\qquad
              \sum_k|d_k(w)|^2\le M .
$$

 The vector functions are holomorphic into $\ell^2$, by finite testing followed by the local bound. The diagonal example of [§29.10(i)](#subsection-operator-products-and-pencils-successive-operator-factors), rescaled by $M$, is [(29.10.2)](#equation-operator-products-and-pencils-absolutely-summable-coefficients-in-each-slice). Its defining series converges locally uniformly by Cauchy–Schwarz and compactness of the image of a compact set under either Hilbert space map.

**A consequence for rational slices.** Suppose $b$ is in the unit ball of $A$, and for every fixed $w$ the function $z\mapsto b(z,w)$ is rational of degree at most $d$ after cancellation. Then [(29.10.2)](#equation-operator-products-and-pencils-absolutely-summable-coefficients-in-each-slice) holds with $h_k(z)=z^k$ and $M=1+C d$. [§29.10(iv)](#subsection-operator-products-and-pencils-a-finite-rank-hankel-matrix) proves this directly. In particular a finite row with one arbitrary entry and all other entries of uniformly bounded rational degree in a chosen variable for each entry has a bounded solution. The estimate is independent of pole locations and of the dependence on the other variable. There is no condition of joint continuity on the closed bidisk.

<a id="subsection-operator-products-and-pencils-a-finite-rank-hankel-matrix"></a>

### (iv) A finite rank Hankel matrix

Let $h(z)=\sum_{k\ge0}a_k z^k$ be a disk Schur function rational of degree at most $d$. The Hankel matrix

$$
H_{ij}=a_{i+j+1},\qquad i,j\ge0,
$$

 is a contraction on $\ell^2$, by pairing $h$ on the circle with $\bar z$ times a product of two polynomials in $\bar z$ and using Cauchy–Schwarz. Its rank is at most $d$. Indeed write $h=P/Q$ with both degrees at most $d$ and $Q(0)=1$. The vanishing of the coefficients of $Qh$ above $d$ expresses every column from index $d$ onward in terms of earlier ones.

For $J\ge1$ take a matrix $D$ supported in $i+j+1\le J$ with

$$
D_{ij}=\frac{\operatorname{sgn}(a_{i+j+1})}{i+j+1},
       \qquad \operatorname{sgn}(a)=a/|a|\quad(a\ne0),
$$

 using zero at zero. Its norm is bounded by an absolute constant. In fact with $u_j=(j+1)^{-1/2}$ we have $\sum_j |D_{ij}|u_j\le C u_i$, by splitting the sum at $j=i$, and the transpose satisfies the same estimate. The Schur test applies. Since the trace norm of $H$ is at most $d$, we have

$$
\sum_{k=1}^J |a_k|=\operatorname{tr}(H D^*)\le C d .
$$

 Let $J$ increase and include $|a_0|\le1$. Applied separately for each $w$, this proves [(29.10.2)](#equation-operator-products-and-pencils-absolutely-summable-coefficients-in-each-slice), since the Taylor coefficients in $z$ are analytic functions of $w$. $\square$

<a id="example-example-with-a-boundary-singularity"></a>

#### Example 29.10.2. Example with a boundary singularity

 The function

$$
b(z,w)=\frac{2zw-z-w}{2-z-w}
$$

 has degree one in either variable separately. For fixed $w\in{\mathbb D}$ its denominator has no zero on the closed $z$ disk and on $|z|=1$ the difference of the squared moduli of denominator and numerator is $2(1-|w|^2)|1-z|^2$. Thus $b$ is bounded by one, and the formula has a singularity at $(1,1)$. In particular $(S,g,b)$ under [(6.4.1)](structured-data-and-the-singular-reduction.md#equation-a-singular-inner-function-and-a-complementary) is covered for every bounded $g$.

<a id="subsection-operator-products-and-pencils-three-fourier-tests-suffice"></a>

### (v) Three Fourier tests suffice

It would be simpler if the smooth curves of [§30.4(i)](cyclic-and-branched-covers.md#subsection-two-branch-values-and-smooth-curves-two-branch-values-and-arbitrarily-many-sheets) could be replaced by disks, using just the disk corona theorem and averaging. The next obstruction concerns procedures that try to force analyticity of the limit for *all* bounded disk functions, as the sampling argument in [§30.4(v)](cyclic-and-branched-covers.md#subsection-two-branch-values-and-smooth-curves-from-curve-solutions-to-the-full-bidisk) does for bounded functions on its curves.

Let $u$ be any measurable unimodular function on ${\mathbb T}$. Set $J=\{1,-1,-2\}$, and let $H^1_0=zH^1({\mathbb D})$. For $q\in L^1({\mathbb T})$ put

$$
E(q,u)=\sum_{j\in J}
          \operatorname{dist}_{L^1}(q u^j,H^1_0).
$$

 For every $\epsilon>0$ there is a constant $C_\epsilon$, independent of $u$, with

<a id="equation-operator-products-and-pencils-three-fourier-tests-suffice"></a>

$$
\left|\int q\,dm\right|\le\epsilon\left\|q\right\|_1+
                                 C_\epsilon E(q,u).
\tag{29.10.3}
$$

 In particular the assertion needs only three tests.

**Consequence for a disk.** Take boundary samples $(Z,W)\in\mathbb T^2$, with no regularity assumption, and $u=Z\bar W$. Each $u^j$ in [(29.10.3)](#equation-operator-products-and-pencils-three-fourier-tests-suffice) is a mixed Fourier test that must integrate to zero against analytic boundary functions on the bidisk. On the disk,

$$
\operatorname{dist}_{L^1}(q u^j,H^1_0)
       =\sup_{\substack{h\in{H^\infty}({\mathbb D})\\ {\left\|h\right\|_{\infty}}\le1}}
                      \left|\int q u^j h\,dm\right| .
$$

 This is ordinary $L^1$ duality. Thus no sequence of sampling weights $q$ with integral one and bounded $L^1$ norms can make the three tests tend to zero uniformly over the disk unit ball. This even applies to complex weights. It also applies to sums over disks with bounded total variation and independently variable tests, by summing [(29.10.3)](#equation-operator-products-and-pencils-three-fourier-tests-suffice) and aligning the phases on the different disks.

**Scope.** This does not exclude choosing specific disk solutions with extra constraints or using a different family of domains. The proof uses a uniform approximation on the disk involving the second and third powers of a single boundary function.

<a id="subsection-operator-products-and-pencils-removing-a-possible-singularity"></a>

### (vi) Removing a possible singularity

Suppose $|v|\le1$ is measurable on the circle and bounded analytic $A,B$ on the disk vanish at zero, with

$$
{\left\|v^2-A\right\|_{\infty}}+{\left\|v^3-B\right\|_{\infty}}\le t^3,\qquad
                           0<t<1/8 .
$$

 We claim that some $H\in{H^\infty}({\mathbb D})$ vanishing at zero satisfies

<a id="equation-operator-products-and-pencils-removing-a-possible-singularity"></a>

$$
{\left\|v-H\right\|_{\infty}}\le C\sqrt t\log(1/t).
\tag{29.10.4}
$$

 Throughout the disk $|B^2-A^3|\le C t^3$ by the boundary inequality. Take a smooth cutoff $\chi$ of $|A|/t$, zero up to one and one from two onwards. Set $h=\chi B/A$, using zero near the zeros. This is bounded on the disk. On the circle ${\left\|h-v\right\|_{\infty}}\le C\sqrt t$, since on $|A|\le2t$ one has $|v|\le C\sqrt t$ and on $|A|\ge t$ one compares $B$ with $Av$.

Write $g={\bar\partial} h$ for the scalar coefficient. It is supported on $t\le |A|\le2t$, where $|B|\le C t^{3/2}$. Differentiation gives

$$
\begin{aligned}
  |g|&\le C\sqrt t\,|A'|/t,\\
  |\partial g|&\le C\sqrt t\left(|A'|^2/t^2+
                                  |A'||B'|/t^{5/2}\right).
 \end{aligned}
$$

 For $(a,s)=(A,t),(B,t^{3/2})$, the measures

$$
1_{\{|a|\le C_0 s\}}\frac{|a'|^2}{s^2}\rho\,dA
$$

 give mass at most $C\log(1/t)|I|$ to the tent of every arc $I$, for any fixed $C_0$. Indeed $\partial{\bar\partial}\log(s^2+|a|^2)=s^2|a'|^2/(s^2+|a|^2)^2$, and the logarithm has oscillation $O(\log(1/t))$. Use the cutoff integration of [(6.5.4)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-3) in a boundary box, or the disk Green identity for the whole disk. For arbitrary open sets sum over their interval components. For measurable sets use open supersets or the maximal-function enlargement in [(10.3.12)](cofactors-and-the-analytic-correction.md#equation-approach-regions-and-boundary-correction-a-pairing-on-one-or-two).

<a id="subsection-operator-products-and-pencils-the-power-relation-forces-an-analytic-mean"></a>

### (vii) The power relation forces an analytic mean

Consequently $(|g|^2/t+|\partial g|/\sqrt t)\rho\,dA$ has the same tent bound. For an analytic polynomial $a$, Stokes and the integration by parts identity of [§10.3(xi)](cofactors-and-the-analytic-correction.md#subsection-approach-regions-and-boundary-correction-proof-of-the-moment-bounds) give, first for $A,B$ analytic past the circle,

$$
\left|\int_{\mathbb T} z a h\,dm\right|
     =\left|\int_{\mathbb D} a g\,dA\right|
     \le C\int_{\mathbb D}
          \big((|a|+|a'|)|g|+|a||\partial g|\big)\rho\,dA
     \le C\sqrt t\log(1/t)\left\|a\right\|_1 .
$$

 For the terms with $g$ use [(10.3.12)](cofactors-and-the-analytic-correction.md#equation-approach-regions-and-boundary-correction-a-pairing-on-one-or-two)–[(10.3.13)](cofactors-and-the-analytic-correction.md#equation-approach-regions-and-boundary-correction-partial-derivatives-and-analytic-area-integrals). For $\partial g$ use the tent bound and the $L^1$ nontangential maximal estimate for analytic $a$. The latter follows by factoring into two $H^2$ functions and using their $L^2$ maximal estimates. Integrate the tent bound for the level sets of that maximal function. The same inequality for general $A,B$ follows by radial dilation and bounded convergence, since only $|B^2-A^3|\le C t^3$ and the disk norm bounds were used in the interior estimates.

Duality against $H^1_0$ now gives a bounded analytic approximant to $h$ with that error. To control its constant term, use Stokes for $h/z$, with ${\bar\partial}(h/z)=g/z$, to estimate $|\int h\,dm|$. The details of the estimate at zero are given below.

**The sampling inequality.** Once [(29.10.4)](#equation-operator-products-and-pencils-removing-a-possible-singularity) is proved, normalize $\left\|q\right\|_1=1$ and assume $E(q,u)$ small. Choose $h_j\in H^1_0$ with $\sum_j\left\|q u^j-h_j\right\|_1<\gamma^2$ for a small $\gamma>0$. Take a scalar outer function $P$ with boundary modulus

$$
1+|q|+\gamma^{-1}\sum_j|q u^j-h_j| .
$$

 Then $\left\|P\right\|_1\le 2+\gamma$, $v=q/P$ has modulus at most one, and $a_j=h_j/P$ are bounded analytic with ${\left\|a_j-vu^j\right\|_{\infty}}\le\gamma$. Indeed $1/P$ is bounded and each quotient belongs to $H^1$ with bounded boundary values.

<a id="subsection-operator-products-and-pencils-a-logarithmic-estimate-near-zero"></a>

### (viii) A logarithmic estimate near zero

For the mean estimate, when $h$ is smooth up to the boundary, $\int_{\mathbb T} h\,dm=\int_{\mathbb D} g/z\,dA$. Choose a fixed smooth radial cutoff equal to one on $|z|\le1/4$, zero above $1/2$. On the part away from zero apply the preceding integration by parts with the smooth factor $(1-\text{cutoff})/z$ in place of $a$; it and its first derivative are bounded, so the same bound results. On the central part $g=0$ for $|z|<t/2$ because $A(0)=0$ and ${\left\|A\right\|_{\infty}}\le 2$. Cauchy–Schwarz gives

$$
\int_{t/2\le |z|\le1/2}|g/z|\,dA
 \le C\left(\int_{\mathbb D} |g|^2\rho\,dA\right)^{1/2}
          \big(\log(1/t)\big)^{1/2}\le C'\sqrt t\log(1/t).
$$

 Dilation again suffices in general. Subtracting the constant term of the approximant now proves [(29.10.4)](#equation-operator-products-and-pencils-removing-a-possible-singularity). $\square$

**Finishing [(29.10.3)](#equation-operator-products-and-pencils-three-fourier-tests-suffice).** In the notation of [§29.10(vii)](#subsection-operator-products-and-pencils-the-power-relation-forces-an-analytic-mean) put

$$
A=a_1a_{-1},\qquad B=a_1^2 a_{-2}.
$$

 They approximate $v^2,v^3$ with total error at most $C\gamma$ and vanish at zero. Take $t=(C\gamma)^{1/3}$ in [(29.10.4)](#equation-operator-products-and-pencils-removing-a-possible-singularity). Then

$$
\left|\int q\,dm\right|
            =\left|\int P(v-H)\,dm\right|
            \le (2+\gamma)C'\sqrt t\log(1/t) ,
$$

 since $P H\in H^1_0$. Given $\epsilon$, first take $\gamma$ small enough. If $E(q,u)\ge\gamma^2$ the trivial bound by one suffices with $C_\epsilon=\gamma^{-2}$. Homogeneity proves [(29.10.3)](#equation-operator-products-and-pencils-three-fourier-tests-suffice). $\square$

**Why this differs from the smooth curves.** In [(30.4.4)](cyclic-and-branched-covers.md#equation-two-branch-values-and-smooth-curves-a-lower-bound-by-averaging-over) a single bounded function on a branched curve has small fixed forbidden coefficients on an interior grid. The preceding argument rules out the same general conclusion for a disk construction based on torus boundary sampling with bounded total variation.

<a id="subsection-operator-products-and-pencils-strips-of-taylor-coefficients"></a>

### (ix) Strips of Taylor coefficients

There is another consequence of [§29.10(i)](#subsection-operator-products-and-pencils-successive-operator-factors) that does not require a uniform bound on rational degree. For $b=\sum c_{ij} z^i w^j$ let its support be the set of $(i,j)$ with $c_{ij}\ne0$. Allow the following subsets of the nonnegative integer lattice, where $L(i,j)=a i+b' j$ is any nonzero real linear form:

<a id="equation-operator-products-and-pencils-strips-of-taylor-coefficients"></a>

$$
N\le |L(i,j)|\le K N\quad (N>0,\ K\ge1),
                 \qquad\text{or}\qquad L(i,j)=0.
\tag{29.10.5}
$$

 Different sets can have different forms and thresholds.

<a id="theorem-strips-of-taylor-coefficients"></a>

#### Theorem 29.10.3.

 In a normalized corona row leave one entry unrestricted. Suppose the support of each of the other entries is contained in the union of at most $d$ sets [(29.10.5)](#equation-operator-products-and-pencils-strips-of-taylor-coefficients). There is a solution bounded by $C(m,\delta,d,K)$. One may also include $S$ or other entries as in [§29.10(i)](#subsection-operator-products-and-pencils-successive-operator-factors) with their corresponding parameters.

For example, any one of the following is allowed, with no dependence on the displayed positive integers:

- a homogeneous polynomial of degree $N$, or a sum of homogeneous parts with total degrees between $N$ and $2N$,

- $\sum_{k=N}^{2N} h_k(w)z^k$,

- $\sum_{k=N}^{2N} h_k(z^a w^b)z^k$.

In the third example take $L(i,j)=i-a j/b$. The norm condition concerns the whole entry. The theorem imposes no absolute summability condition on its coefficient functions beyond what follows from that norm.

**First step.** Let $P(z,w)=\sum_{j=n}^D a_j(w)z^j$ be bounded by one with $1\le n\le D\le C_0 n$. The rectangular matrix

$$
T(w)_{ik}=a_{i+k}(w),
            \qquad 0\le i<n,\quad 0\le k\le D
$$

 is an analytic contraction. Indeed pair $P$ with two polynomials in $\bar z$ on the circle as in [§29.10(iii)](#subsection-operator-products-and-pencils-absolutely-summable-coefficients-in-each-slice).

<a id="subsection-operator-products-and-pencils-counting-one-band-and-changing-coordinates"></a>

### (x) Counting one band and changing coordinates

Put $v_l(z)=(1,z,\ldots,z^{l-1})^{\mathsf T}/\sqrt l$. Every exponent of $P$ occurs exactly $n$ times in the matrix. Consequently

<a id="equation-operator-products-and-pencils-counting-one-band-and-changing-coordinates"></a>

$$
P(z,w)=\sqrt{(D+1)/n}\,
                       v_n(z)^{\mathsf T} T(w) v_{D+1}(z).
\tag{29.10.6}
$$

 This has the form [(29.10.1)](#equation-operator-products-and-pencils-successive-operator-factors), with its scalar coefficient bounded by $\sqrt{C_0+1}$. Either variable in this identity may be replaced by a monomial in two variables.

**Reduction to polynomials.** First dilate all entries radially by a common radius below one, so the lower bound persists. Approximate the entries satisfying [(29.10.5)](#equation-operator-products-and-pencils-strips-of-taylor-coefficients) uniformly by Taylor polynomials on their original supports. Leave the other entries dilated, which preserves [(29.10.1)](#equation-operator-products-and-pencils-successive-operator-factors) by scaling the parameters. A uniform result with lower bound $\delta/2$ and entry norms at most 2 suffices by normal limits. For the finite spectra we may use rational forms, replacing the band bounds by $N/2,2KN$. For a zero line through a nonzero lattice point one can already use an integer form. Otherwise only the origin matters. Clear denominators, reducing to integer weights and real thresholds.

**Extracting the bands.** The convolution multipliers $V_l$ with symbol one for $|k|\le l$, linear down to zero at $2l$, and zero thereafter, have norm at most 3. Use the rotation $(z,w)\mapsto(\xi^a z,\xi^{b'}w)$, $\xi\in{\mathbb T}$, so the Fourier integer is $L(i,j)$. This operation works for either sign of a weight. The projection to $L=0$ is averaging. For a band $s\le|L|\le R s$ with at least one frequency set $l=\lceil s\rceil$, $h=\lceil R s\rceil$. Use $V_h(I-V_{\lfloor l/2\rfloor})$, interpreting $V_0$ as the constant projection. This multiplier is one on the band and supported in $l/2\le |L|\le 2h$.

<a id="subsection-operator-products-and-pencils-a-finite-covering-suffices"></a>

### (xi) A finite covering suffices

Apply each extraction to the remainder after the preceding ones. The final remainder is zero, since each original frequency has been removed at least once. The norms of the finitely many pieces are controlled by $d$. The ratio of upper to lower edges of every enlarged band is bounded in terms of $K$. A zero line gives a polynomial of one monomial, possibly a constant.

**Nonnegative weights.** Change the common sign if needed. In $s\le a i+b'j\le R s$ at least one of $a i,b'j$ is at least $s/2$, and both are at most $R s$. Use the same extractions for the two coordinate bands. Now each piece has one exponent in a positive interval with ratio controlled by $R$, so [(29.10.6)](#equation-operator-products-and-pencils-counting-one-band-and-changing-coordinates) applies.

**Opposite signs.** Split the band into positive and negative frequencies of $L$. This costs a bounded factor. On the frequency range $[-2h,2h]$ only points with $|L|\ge l/2$ occur. Use a smooth cutoff in $L/l$ which is one on $[1/2,2h/l]$, zero on the negative axis, and supported in a fixed bounded interval depending only on the ratio. Its convolution norm is controlled by the two-difference estimate of [§10.3(xii)](cofactors-and-the-analytic-correction.md#subsection-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target). By symmetry consider a positive band of $a i-b'j$ with $a,b'>0$.

Pass to the same finite cover $z=u^A,\ w=v^B$ for the entire row, choosing $A$ a multiple of every first coefficient $a$ used here and $B$ similarly for the pieces with coordinates interchanged. For the current piece write

$$
P(u^A,v^B)=H(u,u^{A b'/a}v^B),\qquad
 H(u,y)=\sum c_{ij}u^{(A/a)(a i-b'j)}y^j .
$$

 The torus maps onto the torus in both substitutions, so ${\left\|H\right\|_{\infty}}={\left\|P\right\|_{\infty}}$. The first exponent of $H$ is in the required band. Apply [(29.10.6)](#equation-operator-products-and-pencils-counting-one-band-and-changing-coordinates) and then [§29.10(i)](#subsection-operator-products-and-pencils-successive-operator-factors) to the whole lifted row. Average the resulting column over rotations of the two roots of the cover. Only powers of $u^A,v^B$ remain and the norm does not increase. This gives the desired solution downstairs. $\square$

<a id="subsection-operator-products-and-pencils-one-disk-parameter-and-two-linear-pencils"></a>

### (xii) One disk parameter and two linear pencils

We give an operator formulation in which all the unresolved estimates concern a single analytic disk variable. The test specifies the matrix pairs one needs, since a relaxation to more general matrix problems can fail. For background see T. Trent on operator formulations [[48]](../references.md#ref-trent-operators) and the Berger–Coburn–Lebow model [[16]](../references.md#ref-das-sarkar-factorizations). We give the argument for the test below.

Use Euclidean norms in this and the next section. Fix a polynomial row $F$ with a positive lower bound on the closed bidisk. Let $M(F)$ be the infimum of the uniform column norms in $FG=1$ on the bidisk. On a finite dimensional Hilbert space $E$ choose an arbitrary orthogonal projection $P$ and unitary $U$. Put

<a id="equation-operator-products-and-pencils-one-disk-parameter-and-two-linear"></a>

$$
X(t)=U(I-P+tP),\quad Y(t)=(P+t(I-P))U^*,
       \qquad {\cal F}_j(t)=f_j(X(t),Y(t)).
\tag{29.10.7}
$$

 Thus $XY=YX=tI$. On the circle the two pencils are commuting unitaries.

**Equality of constants.** $M(F)$ equals the least $C$ such that for all these finite tests and every $h\in H^2({\mathbb D};E)$ one can solve

<a id="equation-operator-products-and-pencils-one-disk-parameter-and-two-linear-2"></a>

$$
\sum_j {\cal F}_j u_j=h,\qquad
                 \sum_j\left\|u_j\right\|_{H^2}^2\le C^2\left\|h\right\|_{H^2}^2 .
\tag{29.10.8}
$$

 Here the $u_j$ are analytic. Thus a bound for [(29.10.8)](#equation-operator-products-and-pencils-one-disk-parameter-and-two-linear-2) in terms of only $m,\delta$ for the usual normalized rows would solve the full problem. Indeed approximate dilates by polynomials, allow lower bound $\delta/2$ and norm 2, and use normal limits. Conversely the full theorem would supply a uniform bound by the packing argument of [§28.9(i)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-two-families-of-averages-suffice).

**Necessity.** For any polynomial column $G$ the norm of $G(X(t),Y(t))$ is at most ${\left\|G\right\|_{\infty}}$, by simultaneous diagonalization on the circle followed by the maximum principle. Apply this to polynomial approximations of $G(rz,rw)$ for a bounded solution. Multiply the substituted column by $h$ and pass to a weak limit as $r\uparrow1$. The equations with $F(rX,rY)$ pass to [(29.10.8)](#equation-operator-products-and-pencils-one-disk-parameter-and-two-linear-2) since $F$ is polynomial.

<a id="subsection-operator-products-and-pencils-why-finite-tests-suffice"></a>

### (xiii) Why finite tests suffice

Write $T$ for multiplication by the row ${\cal F}$. Existence in [(29.10.8)](#equation-operator-products-and-pencils-one-disk-parameter-and-two-linear-2) is equivalent to

<a id="equation-operator-products-and-pencils-why-finite-tests-suffice"></a>

$$
{\left\|v\right\|}\le C{\left\|T^*v\right\|}
\tag{29.10.9}
$$

 on $H^2({\mathbb D};E)$. One direction follows by pairing with a solution for $h=v$. For the converse represent the functional on $T^*v$ given by pairing $h$ with $v$, using [(29.10.9)](#equation-operator-products-and-pencils-why-finite-tests-suffice) and Hilbert space duality.

**Arbitrary Hilbert space.** It suffices to verify [(29.10.9)](#equation-operator-products-and-pencils-why-finite-tests-suffice) on polynomial vectors. For one such vector only finitely many vectors of $E$ and finitely many applications of $P,U,U^*$ are used to compute its image, by expansion of the polynomials. Include all intermediate vectors in a finite dimensional subspace, enlarging by their $P$-images so that it reduces $P$. For every required step $x\mapsto Ux$ or $U^*y\mapsto y$, keep $U$ on the span of the input vectors of these steps. Its image lies in the subspace. Extend this isometry to a unitary there by matching orthonormal bases of the complements. This reproduces the calculation by finite matrices. Density proves [(29.10.9)](#equation-operator-products-and-pencils-why-finite-tests-suffice).

**The model.** Let $S_1,S_2$ be commuting isometries with $S=S_1S_2$ pure, that is, $\bigcap_{k\ge0}S^k{\cal H}=0$. Writing $E={\cal H}\ominus S{\cal H}$, the spaces $S^k E$ are orthogonal and span ${\cal H}$, by telescoping the projections. Identify $S^k e$ with $t^k e$ in $H^2({\mathbb D};E)$.

Both operators commute with the shift, so act by multiplication by their operator power series on the constant vectors. Moreover $S_1=S_2^*S$ and $S_2=S_1^*S$. Comparing matrix diagonals shows that the first symbol is $A+tB$ and the second is $B^*+tA^*$, with no higher terms. The product identities in both orders give

$$
A^*A+B^*B=AA^*+BB^*=I,\quad A^*B=AB^*=0 .
$$

 Thus $U=A+B$ is unitary and $P=B^*B$ is an orthogonal projection, since $BB^*B=B$. These symbols are exactly [(29.10.7)](#equation-operator-products-and-pencils-one-disk-parameter-and-two-linear).

<a id="subsection-operator-products-and-pencils-a-separation-argument"></a>

### (xiv) A separation argument

Take any strictly positive continuous weight $\omega$ on the torus of integral one. On the closure of the analytic polynomials in $L^2(\omega)$, multiplication by $z,w$ gives commuting isometries. Their product is pure, since the space has a norm equivalent to ordinary $H^2$ and a function in every $(zw)^k H^2$ is zero. Thus [(29.10.8)](#equation-operator-products-and-pencils-one-disk-parameter-and-two-linear-2) gives a column of weighted norm at most $C$ solving the equation for $h=1$.

There is some solution $G^0$ in the bidisk algebra, without a uniform estimate. Indeed every character of that algebra evaluates at a point of the closed bidisk, by polynomial density and the two coordinate values. The maximal ideal theorem applies. Approximate the weighted column by polynomials $Q$ in the weighted norm. Then

$$
Q+G^0(1-FQ)
$$

 gives exact solutions in the bidisk algebra of weighted norm arbitrarily close to the original one.

Fix $0<r<1$ and a probability measure $\mu$ on $\mathbb T^2$. Use for $\omega$ the product Poisson smoothing of $\mu$ at radius $r$. For every continuous analytic column, subharmonicity in the two variables gives

$$
\int_{\mathbb T^2}|G(r\zeta)|^2\,d\mu(\zeta)
                \le \int_{\mathbb T^2}|G|^2\omega\,dm .
$$

 The infimum on the left over the exact continuous solutions is therefore at most $C^2$ for every $\mu$.

For every $\epsilon>0$ there is one such solution of norm less than $C+\epsilon$ on $r\mathbb T^2$. Otherwise in real $C(\mathbb T^2)$ separate the convex set of continuous functions majorizing $|G(r\,\cdot)|^2$ for some solution from the open set of functions strictly below $(C+\epsilon)^2$. Convexity uses the convexity of the squared norm. The separating functional is positive by upward closure, hence after normalization gives a probability measure contradicting the infimum just proved. Let $r\uparrow1$ and $\epsilon\downarrow0$ and take a normal limit on the bidisk. This proves sufficiency. $\square$

<a id="subsection-operator-products-and-pencils-right-inverses-that-commute-with-the-pencils"></a>

### (xv) Right inverses that commute with the pencils

At every fixed $t\in{\mathbb D}$, for normalized polynomial data with lower bound $\delta$, there are matrices $D_j$ commuting with both pencils and each other, satisfying

<a id="equation-operator-products-and-pencils-right-inverses-that-commute-with-the"></a>

$$
\sum_j {\cal F}_j(t)D_j=I,\qquad
                \max_j{\left\|D_j\right\|}\le C(m,\delta).
\tag{29.10.10}
$$

 The bound is independent of the matrices and their size. No analytic dependence of $D_j$ is asserted.

For $0<r<1$ use [§6.4(iv)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-uniformly-extending-the-coefficients) to solve on $zw=r^2t$, by a column $G$ on the bidisk of bounded norm. Substitute $rX(t),rY(t)$ in this column. The result is well-defined by uniform Taylor approximation on smaller bidisks and has the asserted bound by the contractivity in the proof of necessity. Since $FG-1$ is analytically divisible by $zw-r^2t$, the product with the similarly substituted row equals $I$. Divisibility when $t=0$ follows from the two axes. Let $r\uparrow1$ and extract a convergent subsequence of the columns in finite dimensions. This proves [(29.10.10)](#equation-operator-products-and-pencils-right-inverses-that-commute-with-the).

**Two entries.** In this case suppress $t$ and put

$$
{\cal A}=\binom{-{\cal F}_2}{{\cal F}_1},
              \qquad {\cal B}=\begin{pmatrix}{\cal F}_1&{\cal F}_2\end{pmatrix}.
$$

 Then ${\cal B}{\cal A}=0$, and [(29.10.10)](#equation-operator-products-and-pencils-right-inverses-that-commute-with-the) shows that $\operatorname{ran}{\cal A}=\ker {\cal B}$. For $(x,y)$ in that kernel one can use ${\cal A}(D_1 y-D_2 x)=(x,y)$. The row $(-D_2,D_1)$ is also a left inverse for ${\cal A}$ and $(D_1,D_2)^{\mathsf T}$ is a right inverse for ${\cal B}$. Consequently

<a id="equation-operator-products-and-pencils-right-inverses-that-commute-with-the-2"></a>

$$
{\cal A}^*{\cal A}\ge c_\delta I,\qquad
              {\cal B}{\cal B}^*\ge c_\delta I .
\tag{29.10.11}
$$

 These are analytic matrices giving an exact sequence with both pointwise lower bounds. The next example checks how much information is lost by retaining just these conditions.

---

[Previous · Finite tests and polynomial relations](finite-tests-and-polynomial-relations.md) | [Next · Cyclic and branched covers](cyclic-and-branched-covers.md)
