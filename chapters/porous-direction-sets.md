# Chapter 12. Porous direction sets

[The bidisk corona problem](../README.md) · Volume III. Approximation and weighted division

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/weighted-division.html#chapter-porous-direction-sets) · [PDF](../books/weighted-division.pdf#page=122) · [LaTeX](../books/weighted-division.tex) · [Bibliography](../references.md)

A porous set of directions leaves an arc of definite relative size missing at each scale. These gaps allow analytic functions to label different pieces of the support. The labels are used only in the angular frequencies available at the corresponding degree. Results for exact division in the analytic closure are separated from those giving a uniform ambient budget.

- [§12.1 Division on a porous support](#section-division-on-a-porous-support)
- [§12.2 Martingale corrections and direction trees](#section-martingale-corrections-and-direction-trees)
- [§12.3 Angular reduction, labels and smoothing](#section-angular-reduction-labels-and-smoothing)
- [§12.4 Exact columns, centering and a Haar component](#section-exact-columns-centering-and-a-haar-component)

<a id="section-division-on-a-porous-support"></a>

## 12.1. Division on a porous support

The approximation budget depends on the porosity constant, the row parameters and the desired error. The angular probability may distribute its mass arbitrarily on the support. The estimate is uniform in the common smoothing width, including width zero, and in the root degree.

A row on the bidisk can be hard to invert in a norm that concentrates on moving parts of the boundary. We treat a class with arbitrarily many sheets, arbitrary masses and one common smoothing width. The proof uses three estimates listed in [§12.1(i)](#subsection-division-on-a-porous-support-three-auxiliary-estimates).

Write ${\mathcal A}=A(\mathbb D^2)$, let all Haar measures be probabilities, and fix $m\ge1$ and $0<\delta\le1$. Throughout this section,

<a id="equation-division-on-a-porous-support"></a>

$$
F\in\mathcal A^{1\times m},\qquad \delta\le |F(z,w)|\le1\quad
                              ((z,w)\in\overline{{\mathbb D}}^{\,2}).
\tag{12.1.1}
$$

 Lengths of rows and columns are Euclidean. For a probability $\mu$ on $\mathbb T^2$, put

$$
b_K(F,\mu)=\inf\{\left\|1-FG\right\|_{L^2(\mu)}:
          G\in\mathcal A^m,\ \left\|G\right\|_{L^2(\mu)}\le K\}.
$$

 A compact $E\subset{\mathbb T}$ is $a$-porous if each arc of length $0<s\le1$ contains an open arc of length at least $as$ missing $E$. Lengths are in radians.

**The sampling law.** Let $z$ be Haar and independently choose $v$ with any probability law $\nu$ on a nonempty $a$-porous set $E$. Choose $0\le\eta\le1$. Given $v$, let $u$ have Poisson law at $(1-\eta)v$, with $u=v$ at $\eta=0$, independently of $z$. For any disk inner function $\varphi$ and any integer $d\ge1$, choose $w$ uniformly among the roots

$$
w^d=\varphi(z)u.
$$

 Use boundary values for $\varphi$. Let $\mu$ be the resulting law of $(z,w)$.

<a id="theorem-division-on-a-porous-support"></a>

#### Theorem 12.1.1.

 For each $\varepsilon>0$ there is a single finite budget

<a id="equation-division-on-a-porous-support-2"></a>

$$
K=K(m,\delta,a,\varepsilon)\quad\text{with}\quad
                     b_K(F,\mu)\le\varepsilon .
\tag{12.1.2}
$$

 It works for all rows in [(12.1.1)](#equation-division-on-a-porous-support), all $E,\nu,\eta,\varphi,d$ as above, including the singular case $\eta=0$.

The conditional $w^k$-moment is zero unless $d\mid k$, and otherwise a constant times $\varphi^{k/d}$. Thus $\mu$ annihilates $z{\mathcal A}$. The class includes nonuniform concentrations excluded by a uniform tail condition. We give an explicit semigroup application in [§12.1(xvii)](#subsection-division-on-a-porous-support-the-mass-tail-can-be-as-large-as-one). General probabilities annihilating $z{\mathcal A}$ remain outside the theorem.

<a id="subsection-division-on-a-porous-support-three-auxiliary-estimates"></a>

### (i) Three auxiliary estimates

We specify the inputs. The proof here establishes [(12.1.2)](#equation-division-on-a-porous-support-2) given these inputs. It does not assume a uniform bidisk algebra inverse, the non-strict slice endpoint, or its strict version. All earlier estimates use [(12.1.1)](#equation-division-on-a-porous-support).

<a id="lemma-product-hardy-division"></a>

#### Lemma 12.1.2. Product Hardy division

 For every $h\in H^2(\mathbb D^2)$ there is $V\in H^2(\mathbb D^2)^m$ with $FV=h$ and $\left\|V\right\|_2\le C_{m,\delta}\left\|h\right\|_2$. One derivation uses the bounded data $H_z,H_w,B$ of [Lemma 22.1.3](fourier-projections-and-rectangles.md#lemma-two-one-variable-inverses). With $D=\iota_F$ exterior contraction, $FH_z=FH_w=1,\ H_w-H_z=DB$, and

$$
V=H_z h+D P^w_{<0}(Bh)=H_w h-D P^w_{\ge0}(Bh).
$$

 The first expression is analytic in $z$ because $B$ has no coefficients with both indices negative. The second is analytic in $w$. The bound follows from orthogonal projection, and $D^2=0$ gives division.

<a id="lemma-analytic-matrix-inverses"></a>

#### Lemma 12.1.3. Analytic matrix inverses

 Put $S_d(t)e_j=e_{j+1}$ for $j<d-1$, $S_d(t)e_{d-1}=t e_0$. For any holomorphic $q:{\mathbb D}\to{\mathbb D}$, [Theorem 30.3.1](cyclic-and-branched-covers.md#theorem-uniform-matrix-inverses-on-branched-covers) gives analytic $d$-square matrices $Z_i$ such that

<a id="equation-division-on-a-porous-support-three-auxiliary-estimates"></a>

$$
\sum_{i=1}^m F_i(z,S_d(q(z)))Z_i(z)=I_d,\qquad
           \sup_{z\in{\mathbb D}}\left\|\sum_i Z_i(z)^*Z_i(z)\right\|^{1/2}
                              \le C_{m,\delta}.
\tag{12.1.3}
$$

 No commutation of the matrices with the cyclic shift is used.

<a id="lemma-positive-powers-at-a-fixed-ratio"></a>

#### Lemma 12.1.4. Positive powers at a fixed ratio

 For each integer $N\ge2$, all $d\ge1$, and $y=w^d$, there are $X\in\mathcal A^m,\ H\in{\mathcal A}$ with

<a id="equation-division-on-a-porous-support-three-auxiliary-estimates-2"></a>

$$
y=FX+y^N H,\qquad {\left\|X\right\|_\infty}\le C_{m,\delta,N},
                  \qquad {\left\|H\right\|_\infty}\le C_{m,\delta}.
\tag{12.1.4}
$$

 Use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with variables interchanged and exponents $d,dN$, taking its tolerance to be one. Its finite upper bound on the slice constant is enough. The uniformity of the second bound in $N$ is important.

**Structure of the proof.** The angular approximation in [§12.1(ii)](#subsection-division-on-a-porous-support-approximating-all-the-cells-at-one-scale)–[§12.1(iv)](#subsection-division-on-a-porous-support-local-interpolation-with-controlled-extension) works for arbitrary masses. We describe the analytic subspace in [§12.1(v)](#subsection-division-on-a-porous-support-which-coefficients-come-from-the-bidisk), solve exactly in its high degrees in [§12.1(vi)](#subsection-division-on-a-porous-support-relative-approximation-of-an-outer-factor)–[§12.1(vii)](#subsection-division-on-a-porous-support-using-a-decreasing-number-of-powers), and construct the low degree approximation in [§12.1(viii)](#subsection-division-on-a-porous-support-an-inverse-on-each-set-of-roots)–[§12.1(xiii)](#subsection-division-on-a-porous-support-summing-the-errors-in-the-right-order). Finally [§12.1(xiv)](#subsection-division-on-a-porous-support-correcting-the-high-slots)–[§12.1(xv)](#subsection-division-on-a-porous-support-removing-the-powers-without-a-loss-in-the-degree) remove the extra powers of $w$.

<a id="subsection-division-on-a-porous-support-approximating-all-the-cells-at-one-scale"></a>

### (ii) Approximating all the cells at one scale

Shrink $E$ to the support of $\nu$. Use the whole set at level zero. For $p\ge1$ put $N=2^p,\ b=a/16$. Partition $E$ by chains with successive angular distances at most $b/N$. The partitions are nested. On each side of any point in an arc of length $1/(2N)$ there is a gap longer than a chain step. These two gaps confine its cell $I$ to an arc of length $1/N$. Points of $E$ between the two ends belong to the cell, since they can join the chain. Distinct cells are separated by at least $b/N$, so there are finitely many, each compact. Choose a representative $v_I\in I$.

<a id="lemma-angular-control-on-a-porous-support"></a>

#### Lemma 12.1.5. Angular control on a porous support

 For each fixed $0<c\le1$ there are $K_0,C,\alpha,\beta>0$, depending only on $a,c$, with the following property. For $K_0\le K\le N/16$ integral there are polynomials $L_I$ with powers from 2 to $\lfloor cN\rfloor$ such that, with $k_I(u)=(1+N{\operatorname{dist}_{{\mathbb T}}}(u,v_I))^{-3}$,

<a id="equation-division-on-a-porous-support-approximating-all-the-cells-at-one"></a>

$$
\begin{aligned}
 |L_I(u)-\mathbf 1_I(u)|&\le C e^{-\alpha K^\beta} k_I(u)
                                       &&(u\in E),\\
 |L_I(u)|+N^{-1}|L_I'(u)|&\le C e^{CK} k_I(u)
                                       &&(u\in{\mathbb T}).
 \end{aligned}
\tag{12.1.5}
$$

 The conjugates have the same bounds with powers of the opposite sign. For any Hilbert space labels $x_I$, these polynomials give

<a id="equation-division-on-a-porous-support-approximating-all-the-cells-at-one-2"></a>

$$
\left\|\sum_I(L_I(u)-\mathbf 1_I(v))x_I\right\|_{L^2(v,u)}
       \le C\big(e^{-\alpha K^\beta}+e^{CK}\sqrt{N\eta}\big)
                                           \max_I{\left\|x_I\right\|}.
\tag{12.1.6}
$$

 In fact $\sum_I k_I\le C_b$ by separation. Apply the first bound at $v$, then the second along an arc from $v$ to $u$, using also the global function bound. The cost of the change is at most $C e^{CK}\min(1,N{\operatorname{dist}_{{\mathbb T}}}(u,v))\max_I{\left\|x_I\right\|}$. Uniformly in $v$,

<a id="equation-division-on-a-porous-support-approximating-all-the-cells-at-one-3"></a>

$$
{\mathbb E}\big[\min(1,N{\operatorname{dist}_{{\mathbb T}}}(u,v))^2\mid v\big]\le C N\eta.
\tag{12.1.7}
$$

 For $\eta>0$ integrate against the bound $C\eta/(\eta^2+t^2)$ at angular distance $t$, splitting at $1/N$. For $\eta=0$ the left side vanishes.

**Why localization matters.** A uniform estimate for each cell without the factor $k_I$ would introduce a loss growing with the number of cells. In [(12.1.6)](#equation-division-on-a-porous-support-approximating-all-the-cells-at-one-2) even a cell of arbitrarily small probability can have a label of full size.

<a id="subsection-division-on-a-porous-support-growth-of-an-interpolation-polynomial"></a>

### (iii) Growth of an interpolation polynomial

Rotate $v_I$ to 1. Write $R=K/N$ and use $x=\sin\theta/R$ on $|\theta|\le\arcsin R$. Put

$$
S=\{\sin\theta/R:e^{i\theta}\in E,\ |\theta|\le\arcsin R\}
                                                     \cup[1/2,1].
$$

 The extra interval will control polynomial growth. The cell maps into $[-1/K,1/K]$. Let $\Gamma$ be the rectangle about its image whose real endpoints extend the extreme points by $b/(4K)$ on each side and whose heights are $\pm b/(4K)$. Since $\cos\theta\ge1/2$, the contour has distance at least $c_b/K$ to $S$, enclosing just the cell among points of $S$. For each $0<s\le1/8$ there is an interval $J_s\subset[s,2s]$ of length at least $a_1 s$ at distance at least $a_1s$ from $S$. Pull back to the arc and take the middle half of a hole. Here $a_1>0$ depends only on $a$.

Fix a small $\gamma>0$, set $n=\lfloor\gamma K\rfloor$, and let $P$ be monic with zeros at $n$ nodes in $S$ maximizing the absolute Vandermonde product. Each fundamental polynomial has modulus at most one on $S$, by varying its node. Thus $\left\|P\right\|_S\le2|P'(x_j)|$ at every node $x_j$. Interpolation of $1,z^{n-1}$ gives, off $S$,

<a id="equation-division-on-a-porous-support-growth-of-an-interpolation-polynomial"></a>

$$
g(z)=\frac1n\log\frac{|P(z)|}{\left\|P\right\|_S}
 \ \ge\ \frac1n\log\frac{{\operatorname{dist}}(z,S)}{2n}
                  +\frac{n-1}{n}\log^+|z|.
\tag{12.1.8}
$$

 Take $y_0=d_0/K$ with $d_0$ sufficiently small in terms of $a,b$. Then $G=g+n^{-1}\log(2n/y_0)$ is nonnegative and harmonic at distances $>y_0$ from $S$. For $s\in[1/K,1/8]$, Harnack's inequality gives

$$
G(t+i y_0)\ge c_1G(is)\quad(t\in J_s),\qquad G(i/8)\ge c_2>0.
$$

 Indeed the path from $is$ to $t+is$ to $t+i y_0$ stays a distance at least $a_1s$ from $S$, after decreasing $a_1$. It needs only a bounded number of disks of radius comparable to $a_1s$. For the second inequality use a fixed chain to $2i$ and [(12.1.8)](#equation-division-on-a-porous-support-growth-of-an-interpolation-polynomial).

The Poisson integral of the boundary values on the line at height $y_0$ is a lower bound for $G$ above it, by the mean value formula after a conformal map and Fatou's lemma. At $iy$, $1/K\le y\le1/16$, integrate on the disjoint dyadic $J_s$ with $2y\le s\le1/8$. The density there is at least $c y/s^2$, so

<a id="equation-division-on-a-porous-support-growth-of-an-interpolation-polynomial-2"></a>

$$
G(iy)/y\ \ge\ c_3\!\!\!
              \sum_{\substack{2y\le s\le1/8\\ s\ {\rm dyadic}}}
                           G(is)/s .
\tag{12.1.9}
$$

<a id="subsection-division-on-a-porous-support-local-interpolation-with-controlled-extension"></a>

### (iv) Local interpolation with controlled extension

Set $A_j=2^jG(i2^{-j})$. By [(12.1.9)](#equation-division-on-a-porous-support-growth-of-an-interpolation-polynomial-2), $A_3\ge8c_2$ and $A_j\ge c_3\sum_{l=3}^{j-1}A_l$ through $j=\lfloor\log_2 K\rfloor$. Decreasing $c_3$ below one, the partial sums grow by a factor at least $1+c_3$ per step. At the last height this gives $G\ge c K^{\beta-1}$ with $\beta=\log_2(1+c_3)>0$. A bounded chain of disks at distance $\gtrsim_b1/K$ from $S$ reaches all of $\Gamma$, crossing the real axis along its vertical sides. Since $(\log K)/K=o(K^{\beta-1})$, for large $K$

<a id="equation-division-on-a-porous-support-local-interpolation-with-controlled-extension"></a>

$$
\min_\Gamma g\ge c_4 K^{\beta-1}.
\tag{12.1.10}
$$

Fix $A>100$, $L=\lceil A/R\rceil,\ h=\lfloor c K/(8(A+1))\rfloor$. Use

$$
D_L(u)=L^{-1}\sum_{j=0}^{L-1}u^j,\qquad W_0(u)=u^{n+2}D_L(u)^h .
$$

 On and inside $\Gamma$, $u(x)=\exp(i\arcsin(Rx))$ has complex phase of size $O_b(1/N)$, so $D_L(u(x))=1+O_b(A/K)$. Thus $f(x)=1/W_0(u(x))$ is analytic and uniformly bounded there. Interpolate $f$ at the inside nodes and zero at the outside nodes by a polynomial $p$ of degree $<n$. At $x\in S$ the error is

$$
\mathbf 1_{\mathrm{int}\,\Gamma}(x) f(x)-p(x)=
 \frac1{2\pi i}\int_\Gamma\frac{P(x) f(\zeta)}{P(\zeta)(\zeta-x)}{\,d}\zeta ,
$$

 where the first term is taken as zero outside. This follows by residues, then continuity at nodes. Its modulus is $\le C e^{-\alpha K^\beta}$ by [(12.1.10)](#equation-division-on-a-porous-support-local-interpolation-with-controlled-extension) and the ratio of perimeter to distance. On $[1/2,1]$ we have $|p|\le C$. Interpolating there on $n$ equally spaced points yields $|p(x)|\le C[C_0(1+|x|)]^n$ on ${\mathbb R}$, since the denominator at node $j$ is $j!(n-1-j)!/[2(n-1)]^{n-1}$.

Take $L_I(u)=W_0(u)p((u-u^{-1})/(2iR))$. Its powers lie between 2 and $2n+2+h(L-1)\le cN$ for small fixed $\gamma$. On the central arc the two function bounds in [(12.1.5)](#equation-division-on-a-porous-support-approximating-all-the-cells-at-one) follow by absorbing $(1+2K)^3$ into the exponentials. Outside it, with $t=|\theta|/R\ge1$,

$$
|L_I(e^{i\theta})|\le C(\pi/A)^h(2C_0)^n t^{n-h}.
$$

 Choose $\gamma$ small enough that $h-n\ge4$ and the prefactor decays exponentially in $K$. This absorbs $(1+Kt)^3$. Finally convolve with the derivative of a smooth Fourier cutoff equal to one through $N$, supported through $2N$. Six finite differences bound its kernel by $CN^2(1+N|\theta|)^{-6}$. The ratio of the two translated $k_I$'s costs at most $(1+N|\theta|)^3$. Integration proves the derivative bound in [(12.1.5)](#equation-division-on-a-porous-support-approximating-all-the-cells-at-one).

<a id="subsection-division-on-a-porous-support-which-coefficients-come-from-the-bidisk"></a>

### (v) Which coefficients come from the bidisk?

For $K>0$, taking the closure ${\mathcal H}=\overline{{\mathcal A}}^{\,L^2(\mu)}$ in the definition of $b_K$ leaves the infimum unchanged. Scale the column down slightly before approximation. Call elements of ${\mathcal H}$ physical. First assume $\varphi$ is nonconstant.

Cut the angular circle at the center of a gap in $E$ of length at least $a$, and use the resulting branch of $u^\lambda$. With $\xi$ a uniform root of $\xi^d=\varphi(z)$ independent of $u,v$ given $z$, write $w=\xi u^{1/d}$. Every function on these roots has the form $\sum_{r<d}\xi^r h_r$, where indices start at zero. The squared norm over the roots is $\sum_r|h_r|^2$. A product uses $\xi^{r+s}=\varphi\,\xi^{r+s-d}$ for $r+s\ge d$.

Write $K_\varphi=H^2_z\ominus\varphi H^2_z$. In each coefficient the mutually orthogonal spaces $\varphi^n K_\varphi$ will be called slots $n$. For any integer $j$ they sum over $n\ge j$ to $\varphi^j H^2_z$, since $\bigcap_{n\ge0}\varphi^n H^2_z=0$ by point evaluations. A function starts in slot $j$ if all coefficients are in that space $\varphi^j H^2_z$. Write $P_{<T}$ for the projection onto slots below $T$ in the spaces in use. Multiplication by the row $F$ cannot lower slots. This follows first for monomials by the root product rule and then by uniform approximation.

**Coefficient rule.** In residue $r$ and slot $n\ge0$ the physical functions have exactly the angular dependence

<a id="equation-division-on-a-porous-support-which-coefficients-come-from-the-bidisk"></a>

$$
u^{r/d}\operatorname{span}\{1,u,\ldots,u^n\}
                       \quad\text{with coefficients in } K_\varphi.
\tag{12.1.11}
$$

 They have no negative slots or extra $v$ dependence. Indeed $w^{dj+r}f(z)$ for $f\in H^2_z$ supplies phase $u^{r/d+j}$ and all slots $n\ge j$ in residue $r$. Finite sums are dense, and the prescribed finite angular spaces are closed even when their generating powers are linearly dependent. Slot projections preserve physicality. Multiplication by $y^M=w^{dM}$ shifts slots by $M$ and multiplies by $u^M$.

A term of integer angular degree $k$ first occurs in slot $k$. An extra analytic factor in $z$ can increase the slot. This describes the triangle $0\le k\le n$ separately in every residue, as in [Figure 12.1.1](#figure-allowed-angular-powers).

<a id="figure-allowed-angular-powers"></a>

![The colored squares mark the powers from zero through the slot index. Multiplication by an analytic function of the first coordinate may raise the slot.](../figures/allowed-angular-powers.svg)

**Figure 12.1.1.** Angular powers in a fixed residue

<a id="subsection-division-on-a-porous-support-relative-approximation-of-an-outer-factor"></a>

### (vi) Relative approximation of an outer factor

For $\eta>0$, the sampling law has density $W_\eta(w^d\bar\varphi)$ relative to product Haar measure, where

$$
W_\eta(u)=\int_{\mathbb T} \frac{1-(1-\eta)^2}{|u-(1-\eta)v|^2}{\,d}\nu(v),
                      \qquad \eta/2\le W_\eta\le 2/\eta .
$$

 At each fixed positive width the physical space thus has the same elements as ordinary product Hardy space. Write $\left\|\cdot\right\|_\eta$ for the weighted norm. The bounds in this section require no assumption on the support of $\nu$.

**Factor estimate.** For an absolute integer $A_0$ one can find analytic polynomials $b,c$ of degree $L\le A_0/\eta$ satisfying everywhere on the circle

<a id="equation-division-on-a-porous-support-relative-approximation-of-an-outer-factor"></a>

$$
|c|\le2\sqrt{W_\eta},\qquad |b|\le2/\sqrt{W_\eta},
                           \qquad |1-bc|\le1/8.
\tag{12.1.12}
$$

 To see this, put $p(t)=\frac12\log W_\eta(e^{it})$. For each Poisson kernel the triangle inequality on its denominator gives the square root ratio bound below, and the first two derivatives have size at most $C/\eta,C/\eta^2$ times the kernel. Integrating yields

$$
|p(t+h)-p(t)|\le\log(1+|h|/\eta),\qquad
               {\left\|p'\right\|_\infty}\le C/\eta,\quad{\left\|p''\right\|_\infty}\le C/\eta^2.
$$

 The harmonic conjugate satisfies ${\left\|(\widetilde p)'\right\|_\infty}\le C/\eta$. In the periodic Hilbert transform of $p'$, subtract $p'(t)$ on $|h|\le\eta$ and use the second derivative bound. Outside, integrate by parts against the cotangent kernel, using $p(t+h)-p(t)$. The endpoint terms cost $O(1/\eta)$, and the integral costs at most

$$
C\int_\eta^\pi \log(1+h/\eta)h^{-2}{\,d} h\le C'/\eta .
$$

 The functions are smooth for each fixed width. For both $f=\exp(p+i\widetilde p)$ and its reciprocal we obtain

$$
|f(e^{i(t+h)})-f(e^{it})|
        \le C |f(e^{it})|(|h|/\eta)(1+|h|/\eta)
$$

 by integrating the derivative using the ratio bound. Convolve each with a normalized squared Fejér kernel of degree at most $L=\lfloor A_0/\eta\rfloor$. Its bound $C L(1+L|h|)^{-4}$ gives absolute moments of orders one and two bounded by $C/L$ and $C/L^2$. Choose $A_0$ large for relative errors at most $1/32$. Only nonnegative powers occur, proving [(12.1.12)](#equation-division-on-a-porous-support-relative-approximation-of-an-outer-factor).

**Comparison of widths.** For $\eta\le\theta\le1$,

<a id="equation-division-on-a-porous-support-relative-approximation-of-an-outer-factor-2"></a>

$$
C^{-1}\eta/\theta\le W_\theta/W_\eta\le C\theta/\eta .
\tag{12.1.13}
$$

 Compare each kernel to $s/(s^2+|u-v|^2)$ at its width $s$, then integrate.

<a id="subsection-division-on-a-porous-support-using-a-decreasing-number-of-powers"></a>

### (vii) Using a decreasing number of powers

Let $P,Q$ be arbitrary bidisk inner functions and temporarily put $u=Q\bar P$, with weight $W_\eta(u)$ on the torus. For either $p=P$ or $p=Q$, every integer $n\ge1$, and $h\in H^2(\mathbb D^2)$, we have

<a id="equation-division-on-a-porous-support-using-a-decreasing-number-of-powers"></a>

$$
FV=p^n h,\qquad \left\|V\right\|_\eta\le
                    C_{m,\delta}(1+(n\eta)^{-1})\left\|h\right\|_\eta.
\tag{12.1.14}
$$

 Start with $j=n,\ h_j=h$. While $j\ge8A_0$, take $\theta=\max(\eta,8A_0/j)$ and $b,c$ from [(12.1.12)](#equation-division-on-a-porous-support-relative-approximation-of-an-outer-factor) at width $\theta$, so $2L\le j/4$. Use $b'=b(u),c'=c(u)$ for $p=P$, and their conjugates for $p=Q$. Then $p^L b',p^L c'$ are bounded analytic multipliers by expansion. [Lemma 12.1.2](#lemma-product-hardy-division) and [(12.1.13)](#equation-division-on-a-porous-support-relative-approximation-of-an-outer-factor-2) give

$$
FY=p^L c' h_j,\qquad
                  \left\|Y\right\|_2\le C\sqrt{\theta/\eta}\left\|h_j\right\|_\eta .
$$

 Put $V_j=p^{j-L}b'Y$. It is analytic and satisfies

$$
\left\|V_j\right\|_\eta\le C(\theta/\eta)\left\|h_j\right\|_\eta,\qquad
 p^j h_j-FV_j=p^{j'}h_{j'},\qquad
 h_{j'}=p^{j-j'}(1-b'c')h_j
$$

 for $j'=\lceil j/2\rceil$. Here $j-j'\ge2L$, so $h_{j'}$ is analytic with norm at most $\left\|h_j\right\|_\eta/8$. Repeat with $j'$. At step $l$, $j\ge n/2^l$ and the cost is at most

$$
C(1+8A_0\,2^l/(n\eta))\,8^{-l}\left\|h\right\|_\eta .
$$

 When $j<8A_0$, solve the remaining target by [Lemma 12.1.2](#lemma-product-hardy-division) with the crude loss $2/\eta$, also covered by the last display up to an absolute factor. Summation proves [(12.1.14)](#equation-division-on-a-porous-support-using-a-decreasing-number-of-powers).

**Return to $P=\varphi(z),\ Q=y=w^d$.** We claim that for $n\ge1$,

<a id="equation-division-on-a-porous-support-using-a-decreasing-number-of-powers-2"></a>

$$
h\in{\mathcal H},\quad P_{<4n}h=0
 \quad\Longrightarrow\quad FV=h,\qquad
     \left\|V\right\|_\eta\le C(1+(n\eta)^{-1})^2\left\|h\right\|_\eta.
\tag{12.1.15}
$$

 Remove the phase $u^{r/d}$ from each residue and apply a smooth cutoff in $u$ retaining modes through $n$, supported through $2n$, then restore the phase. The kernel is bounded by $C n(1+n|t|)^{-3}$. Translation costs at most $1+|t|/\eta$ by the ratio estimate in [§12.1(vi)](#subsection-division-on-a-porous-support-relative-approximation-of-an-outer-factor), so both pieces have norm $\le C(1+1/(n\eta))\left\|h\right\|_\eta$. By [(12.1.11)](#equation-division-on-a-porous-support-which-coefficients-come-from-the-bidisk) the low piece stays physical after removing $\varphi^n$, as $2n\le4n-n$. The high piece stays physical after removing $y^n$, which lowers both indices by $n$. Both removals preserve norms. Apply [(12.1.14)](#equation-division-on-a-porous-support-using-a-decreasing-number-of-powers) and add.

<a id="subsection-division-on-a-porous-support-an-inverse-on-each-set-of-roots"></a>

### (viii) An inverse on each set of roots

Set $R(v)=F(z,\xi v^{1/d})$, so $R(u)=F(z,w)$. We seek a bounded scalar column $Y(z,\xi,v)$ with $R(v)Y=1$, allowing one negative slot. For each $v$, apply [(12.1.3)](#equation-division-on-a-porous-support-three-auxiliary-estimates) with $q=\varphi v$. Indeed $|\varphi|<1$ in the disk. A measurable choice in $v$ with twice the bound is possible. The matrix row varies continuously in the $H^\infty_z$ norm by polynomial approximation and contractivity of the cyclic shift, using the contraction inequality for polynomials. On a small arc multiply a fixed inverse on the right by the inverse of its pairing with the varying row. Take a finite subcover and the first applicable arc. Radial limits give jointly measurable boundary values almost everywhere.

For a block column $Z=(Z_i)$ define

$$
(\mathcal T_d Z)_i(s)=d^{-1}
               \sum_{a,c=0}^{d-1}s^{d+a-c}(Z_i)_{ac}.
$$

 On $|s|=1$, this is the matrix element of the column between normalized Fourier vectors, up to the factor $s^d$. Hence $|\mathcal T_d Z(s)|\le{\left\|Z\right\|}$. If $s^d=q$, the row vector $(1,s,\ldots,s^{d-1})$ is a left eigenvector of $S_d(q)$ with eigenvalue $s$. Multiply [(12.1.3)](#equation-division-on-a-porous-support-three-auxiliary-estimates) by this row and its conjugate transpose on the boundary, and divide by $d$. Polynomial approximation justifies the eigenvector calculation for each entry of $F$. Thus for $s=\xi v^{1/d}$,

<a id="equation-division-on-a-porous-support-an-inverse-on-each-set-of"></a>

$$
Y(z,\xi,v)=(\varphi(z)v)^{-1}(\mathcal T_d Z(z,v))(s),\qquad
                    R(v)Y=1,\qquad |Y|\le{K_{\rm inv}} .
\tag{12.1.16}
$$

 Here and below ${K_{\rm inv}}$ depends only on $m,\delta$. The powers $1,\ldots,2d-1$ in the scalarization reduce by $\xi^d=\varphi$, so $Y$ starts in slot $-1$, with bounded analytic coefficients after multiplication by $\varphi$. There is no factor depending on the number of roots in the pointwise bound.

**The auxiliary target.** Fix

$$
L=\sum_{r=0}^{d-1}\xi^r\ell_r(z),\qquad
         \ell_r\in H^2_z,\qquad\sum_r\left\|\ell_r\right\|_2^2\le1.
$$

 This is independent of $u,v$ given $z,\xi$, and need not be physical. We will approximate $y^M L$ in the low slots for some common $M$. We return to a physical target before using [(12.1.15)](#equation-division-on-a-porous-support-using-a-decreasing-number-of-powers-2).

All subsequent $L^2$ norms in the enlarged space integrate $z,\xi,v,u$ with their specified joint law. In particular a bound in that space for a physical function is exactly its $L^2(\mu)$ bound.

<a id="subsection-division-on-a-porous-support-a-telescoping-sum-with-cancellation"></a>

### (ix) A telescoping sum with cancellation

Let $Y_p$ be conditional expectation of $Y$ over $v$ on the partitions of [§12.1(ii)](#subsection-division-on-a-porous-support-approximating-all-the-cells-at-one-scale), with $Y_0$ its mean. Write $d_p=Y_p-Y_{p-1}$ and $e_p=\left\|d_p L\right\|_2$. The partitions generate the Borel sets because cell diameters tend to zero. Conditional expectations converge in $L^2$, also with weight $|L|^2$ since the variables are independent. Orthogonality gives $\sum e_p^2\le K_{\rm inv}^2$.

For a scalar row $R$ let $\iota_R(a\wedge b)=(Ra)b-(Rb)a$. Put

$$
\begin{aligned}
 \mathcal B_b&=\sum_{p=1}^b Y_{p-1}\wedge d_p,&
 H_*(R)&=(2-RY_0)Y_0,\\
 H_p(R)&=(2-R(Y_p+Y_{p-1}))d_p .
 \end{aligned}
$$

 Expansion of consecutive differences yields the identity

<a id="equation-division-on-a-porous-support-a-telescoping-sum-with-cancellation"></a>

$$
H_*(R)+\sum_{p=1}^b H_p(R)
                  =(2-RY_b)Y_b-\iota_R\mathcal B_b .
\tag{12.1.17}
$$

 Indeed subtracting $\iota_R(Y_{p-1}\wedge d_p)$ cancels the term in $Y_{p-1}(R d_p)$. The terms of $\mathcal B_b L$ are orthogonal martingale differences, and the limit has norm at most $K_{\rm inv}^2$. The boundedness of $Y_b,Y$ also gives convergence of the quadratic term times $L$. At $R=R(v)$ the left side times $L$ therefore converges to

<a id="equation-division-on-a-porous-support-a-telescoping-sum-with-cancellation-2"></a>

$$
G=(Y-\iota_{R(v)}\mathcal B_\infty)L,\qquad R(v)G=L,\qquad
                         \left\|G\right\|_2\le{K_{\rm inv}}+K_{\rm inv}^2.
\tag{12.1.18}
$$

 Every summand starts in slot at least $-2$, by [(12.1.16)](#equation-division-on-a-porous-support-an-inverse-on-each-set-of) and the root product rule.

**Frequency estimates.** Uniformly for integers $N\ge1$,

<a id="equation-division-on-a-porous-support-a-telescoping-sum-with-cancellation-3"></a>

$$
\begin{aligned}
   \left\|P_{<N}\big(H_p(R(v))L\big)\right\|_2
        &\le C N\,2^{-p}e_p &&(p\ge2),\\
   \left\|P_{<N}\big((R(u)-R(v))U\big)\right\|_2
        &\le C\sqrt{N\eta}\left\|U\right\|_2 .
 \end{aligned}
\tag{12.1.19}
$$

 In the second line $U$ starts in slot at least $-2$ and is a function of $z,\xi,v$ alone. Fixed finite tensor contractions have the same estimate. To verify these claims, replace $F$ in a difference by a smooth cutoff in $w$ retaining degrees through $d(N+2)$ and supported through $2d(N+2)$. It has uniformly bounded sup norm by the integrable kernel estimate. The discarded part starts in slot at least $N+2$, so vanishes after multiplication and projection.

<a id="subsection-division-on-a-porous-support-one-truncation-per-block-of-slots"></a>

### (x) One truncation per block of slots

For the cutoff in [(12.1.19)](#equation-division-on-a-porous-support-a-telescoping-sum-with-cancellation-3), Bernstein's inequality in $w$ and the derivative of $u^{1/d}$ bound a difference by $C\min(1,N{\operatorname{dist}_{{\mathbb T}}}(u,v))$. The factor $d$ cancels. If the shorter arc crosses the cut, its length is bounded below in terms of $a$ for $v\in E$, so increase the constant. Now [(12.1.7)](#equation-division-on-a-porous-support-approximating-all-the-cells-at-one-3) proves the second line of [(12.1.19)](#equation-division-on-a-porous-support-a-telescoping-sum-with-cancellation-3). For the first line, for $j=p,p-1$ and the cell $I_j(v)$ use

$$
1-R(v)Y_j=\frac1{\nu(I_j(v))}
       \int_{I_j(v)} (R(t)-R(v))Y(z,\xi,t){\,d}\nu(t).
$$

 The parent diameter is at most $2^{1-p}$. After the cutoff the integrand multiplying $d_p L$ is bounded by $C N2^{-p}$. This proves the first line. The cutoff is justified on the entire product, since $Y(t)d_p L$ starts in slot at least $-2$.

**Low slot assertion.** Given $0<\lambda<1$, there are an integer $M\ge2$ and $\kappa>0$, depending only on $m,\delta,a,\lambda$, with the following property. Take $T=2^J\ge4$ with $T\eta\le\kappa$ at positive width, or $T=\infty$ at zero width. For every auxiliary $L$ of [§12.1(viii)](#subsection-division-on-a-porous-support-an-inverse-on-each-set-of-roots) there is $V\in\mathcal H^m$ such that

<a id="equation-division-on-a-porous-support-one-truncation-per-block-of-slots"></a>

$$
\left\|V\right\|_2\le{K_{\rm inv}}+K_{\rm inv}^2+1,\qquad
                    \left\|{P_{<T}}(y^M L-FV)\right\|_2\le\lambda .
\tag{12.1.20}
$$

 We approximate $y^M{P_{<T}} G$ in the full norm. By [(12.1.18)](#equation-division-on-a-porous-support-a-telescoping-sum-with-cancellation-2)–[(12.1.19)](#equation-division-on-a-porous-support-a-telescoping-sum-with-cancellation-3), $\left\|{P_{<T}}(L-R(u)G)\right\|_2\le C\sqrt{T\eta}$, interpreted as zero for $\eta=0,T=\infty$. The part of $G$ at or above $T$ cannot affect the projected target.

Use blocks $2^t\le n<2^{t+1}$ of slots, $t\ge0$, and an extra block $-2\le n<1$. Choose integers $q\ge1,\ p_0\ge q+4$. Keep $H_*$ and $p<p_0$ in [(12.1.17)](#equation-division-on-a-porous-support-a-telescoping-sum-with-cancellation) on all blocks, always with factor $L$. Keep $p\ge p_0$ only on blocks with $p\le t+q$. The total cost of omitted terms is

<a id="equation-division-on-a-porous-support-one-truncation-per-block-of-slots-2"></a>

$$
C(2^{-q}+2^{-p_0}).
\tag{12.1.21}
$$

 Indeed, on block $t$ the bound in [(12.1.19)](#equation-division-on-a-porous-support-a-telescoping-sum-with-cancellation-3) sums to at most $C\sum_{j>q}2^{-j}e_{t+j}$. The $\ell^2_t$ norm is bounded by the sum of the shifted $\ell^2$ norms, and the extra block uses $\sum_{p\ge p_0}2^{-p}e_p$. Replace $R(v)$ by $R(u)$ in the entire retained initial sum on each block. By the right side of [(12.1.17)](#equation-division-on-a-porous-support-a-telescoping-sum-with-cancellation) and [(12.1.19)](#equation-division-on-a-porous-support-a-telescoping-sum-with-cancellation-3) this costs $C\sqrt{2^{t+1}\eta}$ per block and $C\sqrt\eta$ on the extra block. Orthogonality bounds the total by $C\sqrt{T\eta}$.

<a id="subsection-division-on-a-porous-support-replacing-the-cell-indicators"></a>

### (xi) Replacing the cell indicators

After this replacement, the terms at level $p$ are coefficient arrays $U$ constant on cells in $v$, either alone or contracted against $F(z,w)$. They are $2d_p L$ and $d_p(Y_p+Y_{p-1})^{\mathsf T} L$, with the corresponding expressions from $H_*$ at the root. For $v\in I$,

<a id="equation-division-on-a-porous-support-replacing-the-cell-indicators"></a>

$$
U=\sum_{r<d}\xi^r U_r(z,I),\qquad
 \left(\sum_r|U_r(z,I)|^2\right)^{1/2}
              \le C\left(\sum_r|\ell_r(z)|^2\right)^{1/2}.
\tag{12.1.22}
$$

 This follows from root orthogonality and [(12.1.16)](#equation-division-on-a-porous-support-an-inverse-on-each-set-of). Array norms include the fixed component indices. Each coefficient starts in slot at least $-2$. Also $\left\|U\right\|_2\le C e_p$ for $p\ge1$, with $\left\|U\right\|_2\le C$ at the root.

**The finitely many early levels.** For the root and $p<p_0$, approximate $\mathbf 1_I(v)v^{-r/d}$ on $E$, uniformly to any fixed small error $\tau$, by $\sum_{k=2}^M c_{Ikr}v^{-k}$. There is a common $M$ and a common whole-circle derivative bound independent of $E,d,r$ at fixed $a,p_0,\tau$. To justify this, rotate the cut to a fixed point. All supports lie in the resulting fixed closed arc missing a neighborhood of the cut. Extend $\mathbf 1_I$ to that arc by a piecewise linear or distance cutoff with Lipschitz bound depending on $a,p_0$, using the cell separation. Multiply by $v^{2-r/d}$. These functions form a precompact family in the uniform norm. Polynomials in $v^{-1}$ are dense on the proper arc by polynomial approximation on compact sets with connected complement and empty interior. Use a finite net and multiply by $v^{-2}$. Rotation only changes phases.

Replace $\xi^r\mathbf 1_I(v)$ by $w^r\sum_{k=2}^M c_{Ikr}u^{-k}$ in the arrays. Since the cut is separated from $E$, [(12.1.7)](#equation-division-on-a-porous-support-approximating-all-the-cells-at-one-3) also gives $\left\|u^{r/d}-v^{r/d}\right\|_{L^2(u\mid v)}\le C_a\sqrt\eta$. Root orthogonality, [(12.1.22)](#equation-division-on-a-porous-support-replacing-the-cell-indicators), the derivative bound and the bounded number of cells give total cost $C_{p_0}\tau+C_{p_0,\tau}\sqrt\eta$, incurred once across all slots. After multiplication by $y^M$, these terms are physical, because

$$
y^M w^r u^{-k}=w^r y^{M-k}\varphi^k,\qquad 2\le k\le M .
$$

 The factor $\varphi^k$ removes the two possible negative slots. The same holds with the extra multiplier $F$ and after slot projection, since $y^M$ translates projections by $M$.

<a id="subsection-division-on-a-porous-support-one-angular-conversion-per-level"></a>

### (xii) One angular conversion per level

For $p\ge p_0$, the retained interval is exactly $2^{p-q}\le n<T$ if nonempty. The same conversion will be used throughout that interval. First change $\xi^r\mathbf 1_I(v)$ to $w^r v_I^{-r/d}\mathbf 1_I(v)$. By the phase estimate in [§12.1(xi)](#subsection-division-on-a-porous-support-replacing-the-cell-indicators) and the cell diameter, the cost on level $p$ is at most $C(2^{-p}+\sqrt\eta)e_p$. Before projection the same change is valid for the entire product with $F$. Summing by Cauchy–Schwarz costs

<a id="equation-division-on-a-porous-support-one-angular-conversion-per-level"></a>

$$
C\big(2^{-p_0}+\sqrt{\eta(J+q+1)}\big),
\tag{12.1.23}
$$

 where at zero width the second term is zero. At positive width $\eta(J+q+1)\le C_q\eta T$.

Set $c=2^{-q-3}$ in [(12.1.5)](#equation-division-on-a-porous-support-approximating-all-the-cells-at-one) and $J_p=2^{p-q-3}$. Use a smooth cutoff of $F$ retaining $w$-degrees through $dJ_p$ and supported through $2dJ_p$. Both pieces are uniformly bounded. Use $L_I(u)$ from [(12.1.5)](#equation-division-on-a-porous-support-approximating-all-the-cells-at-one) for the standalone arrays and for arrays contracted against this low part. Use $\overline{L_I(u)}$ against the remainder. In each case replace the indicator in the preceding paragraph and project the product to the retained interval.

**Positive powers.** Combining $w^r$ with the cutoff gives terms $w^s y^j$ with $0\le s<d,\ 0\le j\le2J_p+1$. The largest integer angular degree, after the label and apart from the phase $u^{s/d}$, is at most $3J_p+1\le2^{p-q}$. The degree is nonnegative, so [(12.1.11)](#equation-division-on-a-porous-support-which-coefficients-come-from-the-bidisk) proves physicality in the retained slots. Any original negative slots have been removed by projection.

**Negative powers.** With the remainder the corresponding $j$ is at least $J_p$, and

$$
w^s y^j u^{-k}=w^s y^{j-k}\varphi^k,\qquad
                                 2\le k\le J_p .
$$

 This is physical after inserting the original coefficients starting in slot $-2$. Polynomial approximation preserving divisibility justifies the calculation for the remainder. Slot projection and the final $y^M$ preserve physicality.

**Norm cost.** Apply [(12.1.6)](#equation-division-on-a-porous-support-approximating-all-the-cells-at-one-2) at each $z$ to the Hilbert labels $(v_I^{-r/d}U_r(z,I))_r$ before row multiplication and projection. The basis $w^r$ is orthonormal on the roots for every $u,z$. Integrate using [(12.1.22)](#equation-division-on-a-porous-support-replacing-the-cell-indicators). For $K_0\le K_p\le 2^p/16$ this costs at most

<a id="equation-division-on-a-porous-support-one-angular-conversion-per-level-2"></a>

$$
C\big(e^{-\alpha K_p^\beta}
                           +e^{CK_p}\sqrt{\eta 2^p}\big)
\tag{12.1.24}
$$

 per level, with no dependence on its number of retained blocks or on $d$.

<a id="subsection-division-on-a-porous-support-summing-the-errors-in-the-right-order"></a>

### (xiii) Summing the errors in the right order

For $\eta>0$, put $P=J+q$, fix $\sigma>0$ with $C\sigma<(\log 2)/4$ using the exponent constant in [(12.1.24)](#equation-division-on-a-porous-support-one-angular-conversion-per-level-2), and choose an integer $K_*\ge K_0$. For the deep levels up to $P$, use

<a id="equation-division-on-a-porous-support-summing-the-errors-in-the-right"></a>

$$
K_p=\min\big(\lfloor 2^p/16\rfloor,\
                           K_*+\lfloor\sigma(P-p)\rfloor\big).
\tag{12.1.25}
$$

 At zero width use $K_p=\lfloor 2^p/16\rfloor$ at every deep level. Require $\lfloor 2^{p_0}/16\rfloor\ge K_0$. A level retained on no blocks can be ignored. The sums in [(12.1.24)](#equation-division-on-a-porous-support-one-angular-conversion-per-level-2) satisfy

<a id="equation-division-on-a-porous-support-summing-the-errors-in-the-right-2"></a>

$$
\begin{aligned}
 \sum_p e^{-\alpha K_p^\beta}
   &\le\sum_{p\ge p_0}e^{-\alpha\lfloor 2^p/16\rfloor^\beta}
       +\sum_{l\ge0}e^{-\alpha(K_*+\lfloor\sigma l\rfloor)^\beta},\\
 \sum_p e^{CK_p}\sqrt{\eta 2^p}
   &\le C_q e^{C K_*}\sqrt{\eta T}\qquad(\eta>0).
 \end{aligned}
\tag{12.1.26}
$$

 Both series on the first line tend to zero as $p_0,K_*$ increase. The second line uses $2^P=2^q T$ and the geometric ratio $e^{C\sigma}/\sqrt2<1$. Thus the errors can be summed in norm over levels. At zero width only the first sum over $p$ is needed.

**Order of choices for [(12.1.20)](#equation-division-on-a-porous-support-one-truncation-per-block-of-slots).** First choose $q$ to control $C2^{-q}$ in [(12.1.21)](#equation-division-on-a-porous-support-one-truncation-per-block-of-slots-2). With the constants of [(12.1.5)](#equation-division-on-a-porous-support-approximating-all-the-cells-at-one) now fixed, choose $K_*$ and $p_0\ge q+4$ large for the first line of [(12.1.26)](#equation-division-on-a-porous-support-summing-the-errors-in-the-right-2) and the $2^{-p_0}$ terms in [(12.1.21)](#equation-division-on-a-porous-support-one-truncation-per-block-of-slots-2),[(12.1.23)](#equation-division-on-a-porous-support-one-angular-conversion-per-level). Next choose $\tau$ small enough at the early levels, fixing $M$ and the derivative bound. Finally choose $\kappa$ small enough to control all remaining multiples of $\sqrt{\eta T}$. Each contribution can be made less than an arbitrarily small fixed fraction of $\lambda$.

When $T=\infty$ these prescriptions still give a well-defined vector in the closure. Each finite group of slot blocks involves only finitely many retained levels. The original projected vector is square summable by [(12.1.18)](#equation-division-on-a-porous-support-a-telescoping-sum-with-cancellation-2), the omitted parts by [(12.1.21)](#equation-division-on-a-porous-support-one-truncation-per-block-of-slots-2), and the further errors converge by [(12.1.23)](#equation-division-on-a-porous-support-one-angular-conversion-per-level)–[(12.1.26)](#equation-division-on-a-porous-support-summing-the-errors-in-the-right-2). Orthogonal truncation to finitely many blocks then gives the asserted physical vector in the limit.

We have produced $V\in\mathcal H^m$ approximating $y^M{P_{<T}} G$ within $\lambda/2$, say. Its norm is at most ${K_{\rm inv}}+K_{\rm inv}^2+1$. Since $F$ is contractive, the estimate for ${P_{<T}}(L-R(u)G)$ in [§12.1(x)](#subsection-division-on-a-porous-support-one-truncation-per-block-of-slots), with $\kappa$ chosen sufficiently small, proves [(12.1.20)](#equation-division-on-a-porous-support-one-truncation-per-block-of-slots).

The norm of $V$ in [(12.1.20)](#equation-division-on-a-porous-support-one-truncation-per-block-of-slots) stays bounded as $\lambda$ decreases. The required power $M$ and the width threshold $\kappa$ depend on the chosen accuracy. The high slot correction in the next step also depends on that accuracy.

<a id="subsection-division-on-a-porous-support-correcting-the-high-slots"></a>

### (xiv) Correcting the high slots

We first show that for each $\gamma>0$ there are a common $N\ge2$ and $C_\gamma<\infty$ such that

<a id="equation-division-on-a-porous-support-correcting-the-high-slots"></a>

$$
\begin{gathered}
   h=\sum_{r<d}w^r\ell_r(z),\quad
       \sum_r\left\|\ell_r\right\|_2^2\le1
       \quad\Longrightarrow\quad
   \left\|y^N h-FV\right\|_2\le\gamma,\qquad V\in\mathcal H^m,\quad
                                   \left\|V\right\|_2\le C_\gamma .
 \end{gathered}
\tag{12.1.27}
$$

 Here $N,C_\gamma$ may also depend on $m,\delta,a$. In particular they are independent of $d,\eta$ and the coefficient functions. For these $h$, $\left\|h\right\|_2^2=\sum_r\left\|\ell_r\right\|_2^2$ by root orthogonality.

As in [§12.1(xi)](#subsection-division-on-a-porous-support-replacing-the-cell-indicators), approximate $v^{r/d}$ on the arc containing $E$ by $\sum_{k=0}^D c_{kr}v^{-k}$ uniformly within $\gamma/8$, with $D$ and $|c_{kr}|\le C_\gamma'$ common by compactness. Then

$$
h=\sum_{k=0}^D u^{-k}L_k+\mathcal E,\qquad
   L_k=\sum_{r<d}\xi^r c_{kr}\ell_r(z),\qquad
           \left\|\mathcal E\right\|_2\le\gamma/8+C_\gamma''\sqrt\eta .
$$

 This follows by comparing $u,v$ as before and summing the squared errors over residues. Each $\left\|L_k\right\|_2\le C_\gamma'$.

Take [(12.1.20)](#equation-division-on-a-porous-support-one-truncation-per-block-of-slots) for the normalized auxiliary targets, using $\lambda<\min(1,\gamma/[8(D+1)(1+C_\gamma')])$. Restore their norms and multiply the equations by $y^{D-k}\varphi^k$. These multipliers preserve the norm and cannot lower slots. They preserve ${\mathcal H}$ by [(12.1.11)](#equation-division-on-a-porous-support-which-coefficients-come-from-the-bidisk). On the target side

$$
y^{D-k}\varphi^k y^M L_k=y^{M+D}u^{-k} L_k .
$$

 Adding and taking $N=M+D$, the residual for $y^N h$ below $T$ is at most $\gamma/2$ after decreasing $\kappa$. The entire residual is now physical and has uniformly bounded norm.

For $0<\eta\le\kappa/8$ take $T$ the largest dyadic number $\le\kappa/\eta$. The part of the residual at or above $T$ is physical. Apply [(12.1.15)](#equation-division-on-a-porous-support-using-a-decreasing-number-of-powers-2) with $n=T/4$, so $n\eta>\kappa/8$, and add this exact correction to the column. At $\eta=0$ take $T=\infty$, with no correction. For $\eta>\kappa/8$ use [Lemma 12.1.2](#lemma-product-hardy-division) and the two pointwise bounds for $W_\eta$. This proves [(12.1.27)](#equation-division-on-a-porous-support-correcting-the-high-slots) with one budget for all widths.

<a id="subsection-division-on-a-porous-support-removing-the-powers-without-a-loss-in-the-degree"></a>

### (xv) Removing the powers without a loss in the degree

Apply [(12.1.4)](#equation-division-on-a-porous-support-three-auxiliary-estimates-2) with $N$ from [(12.1.27)](#equation-division-on-a-porous-support-correcting-the-high-slots). The column $Xh+H V$ pairs to $yh$ with error at most $C_{m,\delta}\gamma$ and has norm at most $C_{m,\delta,N}+C_{m,\delta} C_\gamma$. Because the bound on $H$ was fixed before $\gamma$, we get for every $\lambda>0$

<a id="equation-division-on-a-porous-support-removing-the-powers-without-a-loss"></a>

$$
\sup_{\sum_r\left\|\ell_r\right\|_2^2\le1}
 \inf_{\substack{V\in\mathcal H^m\\ \left\|V\right\|_2\le K_\lambda}}
      \left\|y\sum_{r<d} w^r\ell_r(z)-FV\right\|_2\le\lambda .
\tag{12.1.28}
$$

 At exponents $0,dN$, [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) would leave the budget uncontrolled as $d$ grows.

Take the first column of [(12.1.3)](#equation-division-on-a-porous-support-three-auxiliary-estimates) at $q=0$, and use its entries as $w$-coefficients of a column $B=\sum_{r<d}w^r B_r(z)$. Multiplication by $S_d(0)$ is multiplication by $w$ modulo $w^d$, so

$$
1-FB\in y H^\infty(\mathbb D^2),\qquad
      \sup_z\left(\sum_{r<d}|B_r(z)|^2\right)^{1/2}\le{K_{\rm inv}} .
$$

 The individual sup norm of $B$ may depend on $d$, but $\left\|B\right\|_2\le{K_{\rm inv}}$ for the sampling law. Let $P$ be a smooth $w$ cutoff of $F$ retaining degrees through $d$, supported through $2d$. Write $F=P+yA$ with ${\left\|P\right\|_\infty}+{\left\|A\right\|_\infty}\le C$. Then

<a id="equation-division-on-a-porous-support-removing-the-powers-without-a-loss-2"></a>

$$
1=FB+y(C_0+yC_1-AB),\qquad C_0+yC_1=(1-PB)/y .
\tag{12.1.29}
$$

 The polynomial on the right has degree $<2d$ in $w$, so both $C_i$ can be taken of degree $<d$. Their coefficient $\ell^2$ norms are uniformly bounded at each $z$ by the ordinary $H^2_w$ norm of $1-PB$. Apply [(12.1.28)](#equation-division-on-a-porous-support-removing-the-powers-without-a-loss) after normalization to $y C_0,y C_1$ and to $y B_i$ for every component of $B$. The external factors $1,y,-A_i$ are uniformly bounded algebra multipliers. Taking $\lambda$ sufficiently small in terms of $\varepsilon,m,\delta$ proves [(12.1.2)](#equation-division-on-a-porous-support-2), with slack for approximation by algebra columns.

**Constant inner functions.** When $\varphi$ is constant and $\eta>0$, the weight depends only on $w$. Multiply by its invertible outer square root to use [Lemma 12.1.2](#lemma-product-hardy-division) isometrically. For $\eta=0$ the $w$-support omits an arc for each fixed $d$. Analytic polynomials are dense on it by polynomial approximation. Hence the physical space is the direct integral of $H^2_z$ over $w$. Bounded disk inverses for $F(\cdot,w)$ can be chosen measurably by a finite subdivision as in [§12.1(viii)](#subsection-division-on-a-porous-support-an-inverse-on-each-set-of-roots). Their common norm gives [(12.1.2)](#equation-division-on-a-porous-support-2) there as well. $\square$

<a id="subsection-division-on-a-porous-support-a-finite-comparison-independent-of-the-row-degree"></a>

### (xvi) A finite comparison independent of the row degree

Let $N\ge2,\ \Gamma_N=\langle N,N+1\rangle$, and write $\widetilde h(t)=h(t^N,t^{N+1})$. Let $\tau_N$ be the image of Haar measure under this map. Take a positive trigonometric polynomial $\rho$ of integral one, with both degrees $<N$. Assume

<a id="equation-division-on-a-porous-support-a-finite-comparison-independent-of-the"></a>

$$
\sup_\zeta\left\|\partial_\theta\rho(\zeta,e^{i\theta})\right\|_\infty
                           \le A N \min_{\mathbb T^2}\rho .
\tag{12.1.30}
$$

 This holds with $A=1$ when the degrees and $\rho,1/\rho$ are bounded by $N^{1/3}$, by Bernstein's inequality. The measures $\mu_0=\rho\,dm_2,\ \mu_N=\rho{\,d}\tau_N$ have the same analytic moments, since the only nonzero characters integrating to one on the curve have index $l(N+1,-N)$, $l\ne0$. Adding nonnegative indices to the support of $\rho$ cannot reach those indices. In particular both are probabilities. We claim

<a id="equation-division-on-a-porous-support-a-finite-comparison-independent-of-the-2"></a>

$$
b_{C(1+K)}(F,\mu_N)\le C b_K(F,\mu_0),
                          \qquad C=C(A,m,\delta).
\tag{12.1.31}
$$

Use a smooth cutoff $T$ in $w$ alone, retaining degrees through $N$, supported through $2N$, with kernel $|L_N(e^{it})|\le C N(1+N|t|)^{-4}$ for $|t|\le\pi$. Over $z=\zeta$ the unweighted curve gives the uniform grid $\lambda_i^N=\zeta^{N+1}$. Since $\rho(\zeta,\lambda_i)\le\rho(\zeta,u)(1+A N{\operatorname{dist}_{{\mathbb T}}}(\lambda_i,u))$ and each distance shell of width $1/N$ contains a bounded number of grid points,

$$
N^{-1}\sum_i\rho(\zeta,\lambda_i)|L_N(\lambda_i/u)|
                                    \le C(1+A)\rho(\zeta,u).
$$

 Cauchy–Schwarz with the absolute kernel and integration give $\left\|Th\right\|_{L^2(\mu_N)}\le C_A\left\|h\right\|_{L^2(\mu_0)}$, including for columns.

For a feasible algebra column $P$ at $\mu_0$, put $J=TP,\ h=T(1-FP)$ and $k=1-FJ-h$. The retained Taylor coefficients imply $k\in w^{N+1}{\mathcal A}$. Choose a disk algebra inverse $Y$ of $\widetilde F$ of norm $\le C_{m,\delta}$, by the disk corona theorem, then radial dilation and division by the new pairing. The column

$$
g=\widetilde J+Y\widetilde k,\qquad 1-\widetilde Fg=\widetilde h
$$

 lies in the uniform closure of the polynomials with frequencies in $\Gamma_N$. The second summand vanishes to order at least $(N+1)^2$, and every $j\ge N(N-1)$ belongs to $\Gamma_N$, by division with remainder by $N$. Such polynomials lift to the bidisk. The sampling estimate and $\left\|1-FP\right\|_{L^2(\mu_0)}\le1+K$ give [(12.1.31)](#equation-division-on-a-porous-support-a-finite-comparison-independent-of-the-2), allowing slack for the lift.

<a id="subsection-division-on-a-porous-support-the-mass-tail-can-be-as-large-as-one"></a>

### (xvii) The mass tail can be as large as one

Suppose the density in [(12.1.30)](#equation-division-on-a-porous-support-a-finite-comparison-independent-of-the) satisfies, for a fixed $D\ge1$,

$$
D^{-1} W_\eta(w^d\bar\varphi)\le \rho\le D W_\eta(w^d\bar\varphi)
$$

 almost everywhere for some positive width and the data in [(12.1.2)](#equation-division-on-a-porous-support-2). Also assume $\rho\,dm_2$ annihilates $z{\mathcal A}$. Compare the two norms by $\sqrt D$, then apply [(12.1.31)](#equation-division-on-a-porous-support-a-finite-comparison-independent-of-the-2). With $p=\widetilde\rho,\ f=\widetilde F$ and $A_{\Gamma_N}$ the uniform closure of the semigroup polynomials, this yields

<a id="equation-division-on-a-porous-support-the-mass-tail-can-be-as"></a>

$$
\inf_{\substack{g\in A_{\Gamma_N}^m\\\left\|g\right\|_{L^2(p\,dm)}\le K}}
           \left\|1-fg\right\|_{L^2(p\,dm)}\le\varepsilon,\qquad
                         K=K(m,\delta,a,A,D,\varepsilon).
\tag{12.1.32}
$$

 In particular the budget is independent of $N,d$, any polynomial degree or continuity modulus of $F$, and the varying weights subject to these hypotheses. This is the restricted form of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies).

**An explicit family.** Take $E$ to be the middle-thirds Cantor set on a closed arc of length one, using angular coordinates. It is porous with a fixed constant. Indeed if the middle half of a test arc of length $s\le1$ meets $E$, a basic interval containing that point of length in $(s/12,s/4]$ is inside the arc, and its middle third is a hole. Otherwise the middle half is already a hole. Let $\nu$ be any probability on $E$, take $d=1,\ \varphi(z)=z,\ \eta=1/j$ and truncate the Fourier series of $W_{1/j}(w\bar z)$ to indices $|k|\le j^2$, calling the result $\rho_j$. The uniform error is at most $2j e^{-j}$ by the Poisson series, and $W_{1/j}\ge1/(2j)$. Thus for large $j$ one has $D=2$, positivity, integral one and the required analytic moments. The latter follow from the frequencies $(-k,k)$. Set $N=j^9$. The $N^{1/3}$ bounds of [§12.1(xvi)](#subsection-division-on-a-porous-support-a-finite-comparison-independent-of-the-row-degree) hold for all large $j$.

Each of the $N$ equal half-open arcs in $w$ contains exactly one conditional point with mass $\rho_j(\zeta,\lambda_i)/N$. Fix $M$ and a small $\sigma>0$. In the rotated coordinates $\lambda_i\bar\zeta$, the fraction of grid points within $\sigma$ of $E$ is at most the normalized length of the $(\sigma+2\pi/N)$-neighborhood of $E$, by disjoint grid arcs. Points there with $\rho_j\le M$ contribute at most $M$ times this fraction in mass. Outside, $\rho_j\le C/(j\sigma^2)+2j e^{-j}$. First take $j\to\infty$, then $\sigma\downarrow0$. Since $E$ has length zero, the mass with $\rho_j>M$ tends to one uniformly in $\zeta$. The tail hypothesis of [Theorem 11.1.4](semigroup-curves-and-concentrated-measures.md#theorem-a-condition-on-the-mass-in-short-arcs) therefore fails maximally while [(12.1.32)](#equation-division-on-a-porous-support-the-mass-tail-can-be-as) still applies.

<a id="subsection-division-on-a-porous-support-scope-and-references"></a>

### (xviii) Scope and references

**What the argument covers.** A single uniform budget at a prescribed accuracy for a common Poisson width, arbitrary probabilities on a uniformly porous support, uniform root averaging and an arbitrary inner motion. The finite sampling comparison is separate and uses only the weight condition [(12.1.30)](#equation-division-on-a-porous-support-a-finite-comparison-independent-of-the) and the bidisk gap. The analytic moment condition is needed to place the example in the restricted corona tests.

**What remains open in this approach.** For unrestricted positive polynomial densities annihilating $z{\mathcal A}$, there is no reduction here to measures admitting the above angular description with uniform constants. The proof of [(12.1.6)](#equation-division-on-a-porous-support-approximating-all-the-cells-at-one-2) uses gaps at all small scales, and [(12.1.15)](#equation-division-on-a-porous-support-using-a-decreasing-number-of-powers-2) and [(12.1.25)](#equation-division-on-a-porous-support-summing-the-errors-in-the-right) use one width in different ways. Splitting a measure into pieces and choosing independent columns on them does not produce a common physical column.

Let $\mathcal P_z$ denote the probabilities on $\mathbb T^2$ annihilating $z{\mathcal A}$. The full uniform approximation target is

$$
B_z=\lim_{K\to\infty}\sup_{\substack{F\text{ as in (12.1.1)}\\ \mu\in\mathcal P_z}} b_K(F,\mu)=0
$$

 with $F$ subject to [(12.1.1)](#equation-division-on-a-porous-support). Write $S_z$ for the corresponding limiting worst sup norm error with ${\left\|G\right\|_\infty}\le K$ and $1-FG\in z{\mathcal A}$. The earlier endpoint reduction identifies $B_z=0$ with $S_z\le1$. To deduce uniform corona division by a geometric series one needs $S_z<1$. None of these three statements follows from [(12.1.2)](#equation-division-on-a-porous-support-2).

**Inputs.** The matrix inverse is [Theorem 30.3.1](cyclic-and-branched-covers.md#theorem-uniform-matrix-inverses-on-branched-covers) evaluated at $q=\varphi v$ and $q=0$. Ordinary product division uses [Lemma 22.1.3](fourier-projections-and-rectangles.md#lemma-two-one-variable-inverses). The sampling estimate [(12.1.4)](#equation-division-on-a-porous-support-three-auxiliary-estimates-2) comes from [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible). For the endpoint question see [§2.7](duality-and-the-slice-norm.md#section-constant-disk-limits).

<a id="section-martingale-corrections-and-direction-trees"></a>

## 12.2. Martingale corrections and direction trees

A martingale decomposition separates a moving direction from its descendants. Models with many generations of peaks illustrate why a fixed bound on the number of directions is restrictive. Local polynomial labels exploit the gaps between the descendants.

<a id="lemma-a-martingale-correction-for-moving-directions"></a>

### Lemma 12.2.1. A martingale correction for moving directions

A sufficient condition for uniform quadratic approximation with no bound on the number of branches. The argument uses the disk corona theorem, elementary martingale orthogonality and [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible). It does not assume $S_z\le1$. A concrete family of direction sets is given separately.

<a id="part-a-martingale-correction-for-moving-directions-directions-and-the-analytic-constraint"></a>

#### (i) Directions and the analytic constraint

Write $\mathcal A=A(\mathbb D^2)$ and $F\in\mathcal A^{1\times m}$, $\delta\le|F|\le1$ on the closed bidisk. Let $\varphi$ be inner on the disk, and let $\nu$ be a probability on finitely many unit numbers $u$. Send $dm(z)d\nu(u)$ to $(z,w)=(z,\varphi(z)u)$ using boundary values, and call the resulting measure $\mu$. Then $\mu\in\mathcal P_z$, since the conditional moments at $w^k$ are constant multiples of $\varphi^k$. Put

$$
A(z,u)=F(z,\varphi(z)u),\qquad
 \mathcal E=H^2_z(L^2(\nu)),\qquad
 \mathcal H=\overline{\mathcal A}^{\,L^2(\mu)}
                   \subset\mathcal E
$$

 with the inclusion given by this same pullback. If $\varphi$ is constant, disk inverses at the finitely many points can be interpolated in $w$ and their coefficients approximated in $H^2_z$, so an exact inverse in $\mathcal H^m$ of uniform norm already exists. Assume it is nonconstant. The Wold decomposition in the $z$-variable has slots $\varphi^n K_\varphi$, $n\ge0$, where $K_\varphi=H^2\ominus\varphi H^2$. Purity follows by point evaluation inside the disk. Let $P_{<N}$ and $P_{\ge N}$ be the two associated projections. In slot $n$ the allowed angular functions in $\mathcal H$ are exactly the restrictions to the support of $\nu$ of $\operatorname{span}(1,u,\ldots,u^n)$, tensored with $K_\varphi$. Indeed $w^k g(z)$ has the factor $u^k\varphi^k$, and all of $u^k\varphi^k H^2_z$ is in the closure by polynomial approximation. This description requires no bound on norms of interpolation coefficients.

Use finite nested partitions $\mathscr P_0,\ldots,\mathscr P_d$ of the directions, starting with one cell and ending in singletons. Zero mass cells are omitted. Write $E_j$ for conditional expectation in $u$ at level $j$, $\Delta_j=E_j-E_{j-1}$, and let $a_{j-1}$ be the largest diameter of a cell at level $j-1$. No measurability in an extra parameter is needed. Choose one disk corona column $Y(z,u)$ on each branch, with

$$
A Y=1,\qquad \|Y\|_\infty\le K=K_{\delta,m}.
$$

 This is an ambient column in $\mathcal E^m$. Put $Y_j=E_jY$ and $v_j=Y_j-Y_{j-1}$ for $1\le j\le d$.

<a id="part-a-martingale-correction-for-moving-directions-an-exact-ambient-inverse-and-small-low-slots"></a>

#### (ii) An exact ambient inverse and small low slots

Use $\iota_A(X\wedge V)=(A X)V-(A V)X$, and define

$$
B=\sum_{j=1}^d Y_{j-1}\wedge v_j,\qquad G=Y-\iota_A B .
$$

 The summands defining $B$ are orthogonal martingale differences in the angular variable at each boundary $z$. Hence

<a id="equation-a-martingale-correction-for-moving-directions-an-exact-ambient-inverse-and-small"></a>

$$
A G=1,\qquad \|G\|_{\mathcal E^m}\le K+K^2,\qquad
            \sum_j\|v_j\|_{\mathcal E^m}^2\le K^2 .
\tag{12.2.1}
$$

 These are independent of the depth. The following expansion retains the factor $A$ in its actual bidisk algebra form:

<a id="equation-a-martingale-correction-for-moving-directions-an-exact-ambient-inverse-and-small-2"></a>

$$
\begin{aligned}
  G&=(2-A Y_0)Y_0+\sum_{j=1}^d H_j,\\
  H_j&=\big(2-A(Y_j+Y_{j-1})\big)v_j .
 \end{aligned}
\tag{12.2.2}
$$

 Indeed telescope $(2-A Y_j)Y_j$ while subtracting $\iota_A(Y_{j-1}\wedge v_j)$ at each step. The terminal $(2-A Y_d)Y_d$ is $Y$. Without the wedge correction the mixed term in this identity would have a different form.

For **every** $N\ge1$,

<a id="equation-a-martingale-correction-for-moving-directions-an-exact-ambient-inverse-and-small-3"></a>

$$
\|P_{<N} H_j\|_{\mathcal E^m}
               \le C K N a_{j-1}\|v_j\|_{\mathcal E^m}.
\tag{12.2.3}
$$

 To prove this use, for $s=j,j-1$,

$$
1-A(z,u)Y_s(z,u)
   =\mathop{\mathrm{avg}}_{t\in\mathscr P_s(u)}
                (A(z,t)-A(z,u))Y(z,t)
$$

 with the conditional probabilities. In the projection applied to this expression times $v_j(z,u)$, one may replace $F(z,w)$ by its de la Vallée Poussin cutoff in $w$ equal to one on frequencies below $N$ and vanishing above $2N$. The omitted difference is divisible by $\varphi^N$ as a bounded analytic function of $z$ after either substitution. The retained polynomial has norm at most an absolute constant and its $w$-derivative has norm at most $C N$ by Bernstein. Take the conditional average of the norm bound and apply the orthogonal projection. This gives [(12.2.3)](#equation-a-martingale-correction-for-moving-directions-an-exact-ambient-inverse-and-small-3) first at fixed $u$, then integrated. In particular [(12.2.3)](#equation-a-martingale-correction-for-moving-directions-an-exact-ambient-inverse-and-small-3) uses the diameter of the **parent**, which may exceed that of the child.

If instead one has any nested data with the exact congruence $A(\cdot,t)-A(\cdot,u)\in\varphi^{N_j} H^\infty$ in each parent at step $j$, then $P_{<N_j}H_j=0$. When the row itself is adapted in this exact sense and the $N_j$ increase, [(12.2.2)](#equation-a-martingale-correction-for-moving-directions-an-exact-ambient-inverse-and-small-2) gives a uniformly bounded $H^2$ inverse that is adapted to the same filtration of jets. In fact before slot $N_j$, only terms indexed $i<j$ and products with the corresponding prefix of $A$ enter, and are constant on each parent. This exact abstract observation does not identify the polynomial flag of $\mathcal H$ with an arbitrary filtration.

<a id="part-a-martingale-correction-for-moving-directions-a-sufficient-condition-on-the-cost-of-polynomial-labels"></a>

#### (iii) A sufficient condition on the cost of polynomial labels

Consider a family of such measures, with finite depth varying arbitrarily. Suppose that for each $0<\tau<1$ there are integers $L_j\ge1$ and polynomials $b_{j,I}(u)$ of degree at most $L_j$ for the cells $I$ at level $j$. They may vary with the measure. Require, for all scalar labels $c_I$,

<a id="equation-a-martingale-correction-for-moving-directions-a-sufficient-condition-on-the-cost"></a>

$$
\left\|\sum_{I\in\mathscr P_j}(b_{j,I}-\mathbf1_I)c_I
     \right\|_{L^2(\nu)}
       \le \tau\,2^{-j}\left(\sum_{I\in\mathscr P_j}
                              \nu(I)|c_I|^2\right)^{1/2}.
\tag{12.2.4}
$$

 Require also that for each fixed $\tau$

<a id="equation-a-martingale-correction-for-moving-directions-a-sufficient-condition-on-the-cost-2"></a>

$$
\sup_{\rm family,\ j\le J}L_j<\infty\quad(J<\infty),\qquad
 \lim_{J\to\infty}\sup_{\rm family}
                \sum_{j>J} L_j^2 a_{j-1}^2=0 .
\tag{12.2.5}
$$

 Empty levels are omitted. The constants and sequence of tail bounds in [(12.2.5)](#equation-a-martingale-correction-for-moving-directions-a-sufficient-condition-on-the-cost-2) must be common, independently of the number of leaves. The conjugate polynomials have [(12.2.4)](#equation-a-martingale-correction-for-moving-directions-a-sufficient-condition-on-the-cost) as well, by conjugating labels. The inequalities apply also to fixed finite-dimensional vector and matrix labels with the Hilbert or Hilbert–Schmidt norm, by summing squares of scalar inequalities.

<a id="claim-a-sufficient-condition-on-the-cost-of-polynomial-labels"></a>

#### Claim 12.2.2.

 For every $\varepsilon>0$ there is a common budget $C_\varepsilon$ such that

<a id="equation-a-martingale-correction-for-moving-directions-a-sufficient-condition-on-the-cost-3"></a>

$$
b_{C_\varepsilon}(F,\mu)\le\varepsilon
\tag{12.2.6}
$$

 uniformly over this family, the inner function and the parent data. No bound on the individual polynomial lifts in supremum norm is used.

<a id="part-a-martingale-correction-for-moving-directions-proof-of-the-claim"></a>

#### (iv) Proof of the claim

We first approximate $w^M G$ in the ambient norm by an element of $\mathcal H^m$, with one common $M$ for a chosen accuracy. All powers of $w$ on the pullback are $\varphi^M u^M$. The first term in [(12.2.2)](#equation-a-martingale-correction-for-moving-directions-an-exact-ambient-inverse-and-small-2) belongs to $\mathcal H^m$, since $Y_0$ depends only on $z$, and $\mathcal H$ is invariant under algebra multipliers.

In a difference $H_j$, treat

$$
2v_j,\qquad v_j(Y_j+Y_{j-1})^{\mathsf T}
$$

 as the two labels in the expression $2v_j- (v_j(Y_j+Y_{j-1})^{\mathsf T}) A^{\mathsf T}$. They are constant, as functions of $u$, on each cell at level $j$ and have total $L^2$ norm at most $C(1+K)\|v_j\|$. At any boundary $z$, replacing them by their interpolation using [(12.2.4)](#equation-a-martingale-correction-for-moving-directions-a-sufficient-condition-on-the-cost), or its conjugate version for the basis functions alone, costs at most the indicated relative factor in their $L^2(\nu)$ norm. All coefficients so obtained remain analytic in $z$, since the interpolation bases depend only on $u$.

Fix a level $J$, and take $M\ge1$ at least as large as every $L_j$ with $j\le J$ in the entire family. For $j\le J$ use the negative-power label polynomials $\overline{b_{j,I}(u)}$. After multiplication by $w^M$ each monomial in a label has the form $\varphi^M u^{M-k} f(z)$, $0\le k\le L_j\le M$; it belongs to $\mathcal H$, and so does its product with $A$. Thus $w^M H_j$ is approximated in the required subspace at cost $C(1+K)\tau 2^{-j}\|v_j\|$.

For $j>J$ set $L=L_j,\ N=4L$ and discard $P_{<N}H_j$ at the cost of [(12.2.3)](#equation-a-martingale-correction-for-moving-directions-an-exact-ambient-inverse-and-small-3). In the remaining portion, split the factor $F$ by the same smooth $w$ cutoff at $L$. The low part has degree at most $2L$, and the high part is divisible by $w^L$. Both have norm at most an absolute constant. Use positive-power labels for the standalone $2v_j$ and for the matrix multiplying the low part. Use negative-power labels for the matrix multiplying the high part. Finally apply $P_{\ge N}$ to the resulting sum. This is an approximation to $P_{\ge N}H_j$ at cost $C(1+K)\tau 2^{-j}\|v_j\|$, by [(12.2.4)](#equation-a-martingale-correction-for-moving-directions-a-sufficient-condition-on-the-cost) and contraction of the projection.

To see membership in $\mathcal H$, the positive terms have angular degrees $0,\ldots,3L$ and only slots $n\ge4L$ left. In the negative-label terms, a $w^a$ power with $a\ge L$ and a label $u^{-k}$ with $k\le L$ give $\varphi^a u^{a-k} f(z)$; every slot already has $n\ge a$. One may first approximate the high part by polynomials retaining the factor $w^L$, with uniform convergence for this particular row and level. Projection respects the slot constraint. Multiplying these approximations by $w^M$ preserves membership and the norm.

It follows, by [(12.2.1)](#equation-a-martingale-correction-for-moving-directions-an-exact-ambient-inverse-and-small) and Cauchy–Schwarz, that

<a id="equation-a-martingale-correction-for-moving-directions-proof-of-the-claim"></a>

$$
\operatorname{dist}_{\mathcal E^m}(w^M G,\mathcal H^m)
      \le C_K\left(\tau+
          \left(\sum_{j>J} L_j^2 a_{j-1}^2\right)^{1/2}\right).
\tag{12.2.7}
$$

 The factor on the right is chosen arbitrarily small by first fixing $\tau$, then $J$, then $M$. Near-minimizing approximants $V$ have norm at most $K+K^2+1$ by [(12.2.1)](#equation-a-martingale-correction-for-moving-directions-an-exact-ambient-inverse-and-small). Since $AG=1$, $\|w^M-FV\|_{L^2(\mu)}$ is at most the same approximation cost.

Use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with the coordinates interchanged, lower exponent zero, upper exponent $M$, and tolerance one:

$$
F X+w^M H=1,\quad \|H\|_\infty\le s+1,\qquad
             \|X\|_\infty\le C(1+\log(M+2))^\gamma .
$$

 Here $s=S_z=S_w$ by the symmetry of the parent class, with no assumption that $s\le1$. Then $X+H V\in\mathcal H^m$ has a uniform budget and residual at most $s+1$ times the approximation cost. Choose that cost below $\varepsilon/(2(s+1))$, and use polynomial approximation in $\mathcal H^m$, with one unit of budget slack, to obtain [(12.2.6)](#equation-a-martingale-correction-for-moving-directions-a-sufficient-condition-on-the-cost-3). This completes the proof.

Uniformity in [(12.2.4)](#equation-a-martingale-correction-for-moving-directions-a-sufficient-condition-on-the-cost) and [(12.2.5)](#equation-a-martingale-correction-for-moving-directions-a-sufficient-condition-on-the-cost-2) is substantive. For a near-uniform grid the degrees needed to fit all labels can already be of the same order as the reciprocal of the parent diameter. No claim is made that the partitions can be chosen for arbitrary measures.

<a id="lemma-a-family-of-direction-measures-with-arbitrarily-many-populated-scales"></a>

### Lemma 12.2.3. A family of direction measures with arbitrarily many populated scales

Application of [(12.2.4)](#equation-a-martingale-correction-for-moving-directions-a-sufficient-condition-on-the-cost)–[(12.2.7)](#equation-a-martingale-correction-for-moving-directions-proof-of-the-claim). All constants below are independent of the depth of the tree.

<a id="part-a-family-of-direction-measures-with-the-example"></a>

#### (i) The example

Set $P(x)=8x^2-7$. Its two inverse branches on $[-1,1]$ are

$$
f_\pm(x)=\pm\sqrt{(7+x)/8}.
$$

 They have disjoint images in $[-1,-\sqrt{3}/2]$ and $[\sqrt{3}/2,1]$ and Lipschitz constant at most $1/12$, since $|P'|\ge8\sqrt{3}>12$ on these intervals. Label a finite binary word $\sigma$ of length $d$ by

$$
x_\sigma=f_{\sigma_1}\circ\cdots\circ f_{\sigma_d}(0),
 \qquad u_\sigma=\exp(i\arcsin(x_\sigma/8)).
$$

 The angular coordinate map is injective with Lipschitz constant at most one. At depth $d$ use the uniform probability $\nu_d$ on these $2^d$ points. The first $j$ signs give the partition at level $j$, and $a_{j-1}\le2\cdot12^{-(j-1)}$. One may choose any point in each depth-$d$ interval instead, keeping these estimates. We use the displayed choice for definiteness.

For every prescribed $0<\tau<1$ and every $j\le d$, analytic polynomials in $u$ approximate the $j$-th cell indicators to uniform error $\tau 2^{-2j}$ on the whole support. Their degrees can be bounded by

<a id="equation-a-family-of-direction-measures-with-arbitrarily-the-example"></a>

$$
L_j\le C_\tau (1+j)2^j .
\tag{12.2.8}
$$

 Indeed the sign at time $s+1$ is the sign of $P^{\circ s}(x)$ on the set in question. On $\sqrt3/2\le |y|\le1$, approximate $\operatorname{sgn}(y)$ by

$$
y\sum_{k=0}^n 4^{-k}\binom{2k}{k}(1-y^2)^k.
$$

 The error is at most $2\cdot4^{-n-1}$, by the binomial series. The approximation has modulus at most one on the entire real interval $[-1,1]$ by positivity and comparison with the infinite series away from zero. Use $(1\pm\operatorname{sgn})/2$ with this approximation at the iterates $s=0,\ldots,j-1$, and multiply the resulting $j$ factors. On the support the error is at most $j4^{-n-1}$. Take $n\le C_\tau(1+j)$ large enough to make this $\le\tau 2^{-2j-1}$.

The product is a polynomial $Q(x)$ of degree at most $l=(2n+1)(2^j-1)$. To substitute $x=4(u-u^{-1})/i$ and keep nonnegative powers, first consider the resulting holomorphic function on $|u-1|\le1/2$. Its supremum there is at most $\exp(C l)$, with a common $C$. For instance the coefficient absolute sum of $P^{\circ s}$ is at most $\exp(C_0 2^s)$ by the recurrence $b_{s+1}\le8 b_s^2+7$. On the indicated disk the substituted $x$ has bounded modulus. The sign approximation has coefficient absolute sum at most $2^{n+1}$, giving the claimed bound on multiplying the factors. The chosen directions satisfy $|u-1|<1/4$. Taylor truncation about 1 to degree $C'(l+j+\log(2/\tau))$ therefore costs at most $\tau 2^{-2j-1}$, by the geometric tail estimate on the two disks. This proves [(12.2.8)](#equation-a-family-of-direction-measures-with-arbitrarily-the-example).

Each cell has mass $2^{-j}$. For scalar labels, $\sum |c_I|\le2^j(\sum2^{-j}|c_I|^2)^{1/2}$. The uniform polynomial approximation proves [(12.2.4)](#equation-a-martingale-correction-for-moving-directions-a-sufficient-condition-on-the-cost), and [(12.2.8)](#equation-a-family-of-direction-measures-with-arbitrarily-the-example) and the diameter bound prove [(12.2.5)](#equation-a-martingale-correction-for-moving-directions-a-sufficient-condition-on-the-cost-2). The degree and supremum bounds on the polynomials on the full circle are finite for each fixed $j,\tau$, though the latter need not be uniform in $j$. The same is true of the first derivative bounds for each fixed $j,\tau$. Both follow from this construction with no dependence on $d$.

Thus [(12.2.6)](#equation-a-martingale-correction-for-moving-directions-a-sufficient-condition-on-the-cost-3) holds at one common budget per accuracy for all these measures on moving directions $w=\varphi(z)u_\sigma$ with arbitrary inner $\varphi$, and for all admissible parent rows. For any fixed number of clusters, the points at sufficiently large depth cannot be covered by that many arcs of comparable width to $1/2^d$. Indeed choose a fixed initial level with more subintervals than the number of clusters. These intervals have positive pairwise separation, and every interval continues to carry points at every later depth. This goes beyond the geometry of [(11.4.10)](semigroup-curves-and-concentrated-measures.md#equation-concentrated-moving-directions-and-polynomial-remainders-finite-fibers-inside-a-few-arcs).

<a id="part-a-family-of-direction-measures-with-infinite-depths"></a>

#### (ii) Infinite depths

The same conclusion holds for the image of the fair Bernoulli probability on infinite sign sequences by the limit of these nested intervals. For completeness, choose $Y(z,u)$ jointly measurable and bounded as in [(12.2.1)](#equation-a-martingale-correction-for-moving-directions-an-exact-ambient-inverse-and-small). This is possible for each individual row by covering the direction circle with finitely many neighborhoods of frozen directions, on which division of a frozen disk inverse by its pairing with $A(z,u)$ costs at most a factor two. Use a disjoint measurable refinement. Uniform continuity of $F$ on the closed bidisk gives this cover, with no size bound needed. Use the conditional expectations through level $j$. They converge in $L^2(dm\,d\nu)$ to $Y$ since the partitions generate the Borel sets of the support. This follows also from density of functions continuous in the direction and the uniform shrinking of cells. The wedge martingale converges in that norm by the squared sum bound, and the bounded $Y_j$ give convergence of $(2-A Y_j)Y_j$ to $Y$. Thus [(12.2.2)](#equation-a-martingale-correction-for-moving-directions-an-exact-ambient-inverse-and-small-2) holds in $L^2$. All the errors used in [(12.2.7)](#equation-a-martingale-correction-for-moving-directions-proof-of-the-claim) are absolutely summable with the same bound, so passage from partial sums in that estimate is valid. The slot description of $\mathcal H$ is unchanged since every fixed polynomial degree still spans a closed finite-dimensional angular space. This proves the infinite version of [(12.2.6)](#equation-a-martingale-correction-for-moving-directions-a-sufficient-condition-on-the-cost-3).

This is a singular direction measure. A comparison with genuinely positive trigonometric polynomial densities and [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) requires further control, since a bound for a singular trace alone gives no uniform bound for small rotations of that trace.

<a id="lemma-positive-densities-with-a-cantor-tree-of-moving-peaks"></a>

### Lemma 12.2.4. Positive densities with a Cantor tree of moving peaks

Transfer of [(12.2.6)](#equation-a-martingale-correction-for-moving-directions-a-sufficient-condition-on-the-cost-3) to new concentrated weights for [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies). Prerequisites are [Lemma 12.2.1](#lemma-a-martingale-correction-for-moving-directions) and [Lemma 12.2.3](#lemma-a-family-of-direction-measures-with-arbitrarily-many-populated-scales), the one-peak estimate [(11.5.7)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-result-3) and the sampling estimate [(11.4.2)](semigroup-curves-and-concentrated-measures.md#equation-concentrated-densities-on-the-numerical-semigroup-curves-a-finite-two-space-estimate-2).

<a id="part-positive-densities-with-a-cantor-tree-the-weights"></a>

#### (i) The weights

Take the $B=2^d$ directions $v$ at depth $d\ge1$ in [Lemma 12.2.3](#lemma-a-family-of-direction-measures-with-arbitrarily-many-populated-scales), with the uniform probability. For $0<r<1$ set $b=(1-r^2)^{1/2}$ and assume

$$
b\le\exp(-10^d).
$$

 For an inner function $\varphi$, consider the probability density on the torus

<a id="equation-positive-densities-with-a-cantor-tree-of-the-weights"></a>

$$
W(z,w)=\frac1B\sum_v
           \frac{1-r^2}{|w-r v\varphi(z)|^2}.
\tag{12.2.9}
$$

 The functions $\varphi$ and $r$ may vary. For every $\varepsilon>0$ there is a common budget $K_\varepsilon$, depending only on $\varepsilon,m,\delta$ for this family, for which

<a id="equation-positive-densities-with-a-cantor-tree-of-the-weights-2"></a>

$$
b_{K_\varepsilon}(F,W\,dm_2)\le\varepsilon
\tag{12.2.10}
$$

 for all parent rows in the bidisk algebra with $\delta\le |F|\le1$ on the closed bidisk. Only quadratic approximation is claimed uniformly over the depths.

If $\varphi$ is constant the density depends only on $w$; an invertible disk outer weight and product Hardy division give an exact solution of common norm. Otherwise use the coordinates $(z,v,u)$, with Haar $z$, uniform leaf $v$, and conditional $u$ having density $P_{rv}(u)=b^2/|u-rv|^2$ on the circle. The physical coordinate is $w=\varphi(z)u$. Write $\mathcal L$ for the corresponding $L^2$ space. In it the physical analytic subspace consists of pullbacks of the weighted Hardy closure and is independent of the hidden leaf $v$. For each fixed $d,r$, the marginal in $u$ has a density bounded above and below by positive constants. The slot criterion of [Lemma 12.2.1](#lemma-a-martingale-correction-for-moving-directions) for functions of $z,u$ uses precisely the same nonnegative powers $0,\ldots,n$ in slot $n$. Here and below $P_{<N},P_{\ge N}$ act in $z$ at fixed $u,v$.

Two useful facts are

<a id="equation-positive-densities-with-a-cantor-tree-of-the-weights-3"></a>

$$
\int |u-v|^2 P_{rv}(u)dm(u)=2(1-r)\le 2b^2,\qquad
          |u-v|^2 P_{rv}(u)\le 4b^2 .
\tag{12.2.11}
$$

 Use the first moment $rv$ and $|u-v|\le2|u-rv|$. Also $|u-rv|^2 P_{rv}=b^2$ exactly. The second bound can thus be used against an input controlled only in the unweighted norm.

<a id="part-positive-densities-with-a-cantor-tree-the-coarse-martingale-on-the-leaf-centers"></a>

#### (ii) The coarse martingale on the leaf centers

Put $A(z,u)=F(z,\varphi(z)u)$ and $A^0(z,v)=F(z,r\varphi(z)v)$. Choose uniformly bounded disk inverses $Y(z,v)$ of $A^0$. Use the same leaf martingale $Y_j,v_j$ and exterior sum as in [(12.2.1)](#equation-a-martingale-correction-for-moving-directions-an-exact-ambient-inverse-and-small), denoting that sum here by $\mathcal B$. In particular the bounds for $\|\mathcal B\|_{\mathcal L}$ and $\sum\|v_j\|_{\mathcal L}^2$ still hold. Set

$$
G_0=(2-A Y)Y-\iota_A\mathcal B,\qquad A G_0=1-(1-A Y)^2 .
$$

 Its norm is uniformly bounded. The expansion on the right of [(12.2.2)](#equation-a-martingale-correction-for-moving-directions-an-exact-ambient-inverse-and-small-2) is **exactly** $G_0$, by telescoping with $A(z,u)$ throughout; the value $A Y=1$ was used only to simplify the final term in [(12.2.2)](#equation-a-martingale-correction-for-moving-directions-an-exact-ambient-inverse-and-small-2), and is not assumed here.

The low-slot estimate for the differences in this expansion is now

<a id="equation-positive-densities-with-a-cantor-tree-of-the-coarse-martingale-on-the-leaf"></a>

$$
\|P_{<N} H_j\|_{\mathcal L}
               \le C K N (a_{j-1}+b)\|v_j\|_{\mathcal L}.
\tag{12.2.12}
$$

 Indeed in the conditional average for $1-A Y_s$, use the differences $F(z,r\varphi(z)t)-F(z,\varphi(z)u)$ for leaves $t$ in the same cell as $v$. The cutoff proof of [(12.2.3)](#equation-a-martingale-correction-for-moving-directions-an-exact-ambient-inverse-and-small-3) uses $|u-rt|\le |u-rv|+a_{j-1}$, and the conditional squared integral of $|u-rv|$ is $b^2$. The input $v_j(z,v)$ is independent of $u$ given $v$.

For each fixed $\tau$, the label polynomials of [Lemma 12.2.3](#lemma-a-family-of-direction-measures-with-arbitrarily-many-populated-scales) through level $d$ have first derivatives bounded on the circle by

$$
D_{d,\tau}=\exp(C_\tau(1+d)2^d).
$$

 Indeed the Taylor construction there has coefficients in powers of $u-1$ bounded by $\exp(C l)2^k$ at degree $k$, with $l\le C_\tau(1+d)2^d$, and has degree $\le C_\tau(1+d)2^d$. The derivative bound follows by summation, enlarging $C_\tau$. Use the label basis functions at $u$, not at the hidden leaf $v$. For labels $c_I$ with squared norm $\sum_I2^{-j}|c_I|^2$, the replacement of the $v$-cell indicator by $b_{j,I}(u)$ therefore has operator error at most

<a id="equation-positive-densities-with-a-cantor-tree-of-the-coarse-martingale-on-the-leaf-2"></a>

$$
\tau 2^{-j}+C b\,2^j D_{d,\tau} .
\tag{12.2.13}
$$

 Use [(12.2.4)](#equation-a-martingale-correction-for-moving-directions-a-sufficient-condition-on-the-cost) at $v$, then [(12.2.11)](#equation-positive-densities-with-a-cantor-tree-of-the-weights-3), the derivative bound along the chord (maximum principle), and $\sum|c_I|\le2^j(\sum 2^{-j}|c_I|^2)^{1/2}$. This applies to the negative powers too.

Apply the construction in [Lemma 12.2.1(iii)](#part-a-martingale-correction-for-moving-directions-a-sufficient-condition-on-the-cost-of-polynomial-labels) to $w^M G_0$, using [(12.2.12)](#equation-positive-densities-with-a-cantor-tree-of-the-coarse-martingale-on-the-leaf), [(12.2.13)](#equation-positive-densities-with-a-cantor-tree-of-the-coarse-martingale-on-the-leaf-2). For $j\le J$ use negative powers with $M\ge\max(1,\max_{j\le J}L_j)$. For later levels discard slots $<4L_j$ and split the multiplying row by the $w$-cutoff at $L_j$, using the positive and negative bases on the two parts as there. These are physical analytic approximants. The error is bounded by

<a id="equation-positive-densities-with-a-cantor-tree-of-the-coarse-martingale-on-the-leaf-3"></a>

$$
C_K\left(\tau+\Big(\sum_{j>J} L_j^2 a_{j-1}^2\Big)^{1/2}
           + b\Big(\sum_{j\le d} L_j^2\Big)^{1/2}
           + b\,2^d D_{d,\tau}\right).
\tag{12.2.14}
$$

 For fixed $\tau,J$ the last two terms tend to zero uniformly in the permitted $r$ as $d\to\infty$.

<a id="part-positive-densities-with-a-cantor-tree-the-last-continuous-step"></a>

#### (iii) The last, continuous step

For each leaf $v$ take an analytic column $V_v$ with $F V_v=1$ and

<a id="equation-positive-densities-with-a-cantor-tree-of-the-last-continuous-step"></a>

$$
\int_{\mathbb T^2}|V_v(z,w)|^2
                (1+P_{rv\varphi(z)}(w))\,dm_2\le C .
\tag{12.2.15}
$$

 This is [(11.5.7)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-result-3) with one grid of degree one and the two equally weighted parts, using the analytic center $rv\varphi(z)$. Both terms in [(12.2.15)](#equation-positive-densities-with-a-cantor-tree-of-the-last-continuous-step) are needed. Now let

$$
W_v(z,w)=(1-F(z,w)Y(z,v))^2 V_v(z,w).
$$

 This is analytic and has both bounds of [(12.2.15)](#equation-positive-densities-with-a-cantor-tree-of-the-last-continuous-step) with enlarged $C$. In $\mathcal L$ use the column $G_1$ whose value on hidden leaf $v$ is $W_v(z,\varphi(z)u)$. Then $A(G_0+G_1)=1$ and the total ambient column norm is bounded independently of depth.

We show that $G_1$ alone is within $o(1)$ of the physical analytic subspace as $d\to\infty$, uniformly in the permitted $r$. First discard the slots $<N=4B$. The cutoff proof of [(12.2.3)](#equation-a-martingale-correction-for-moving-directions-an-exact-ambient-inverse-and-small-3) gives

$$
\|P_{<N} W_v(z,\varphi(z)u)\|_{H^2_z}
       \le C N |u-rv|\,\|V_v(z,\varphi(z)u)\|_{H^2_z}
$$

 for almost every $u$. In one of the factors $1-A Y(z,v)$ use the difference from the center, as in [(12.2.12)](#equation-positive-densities-with-a-cantor-tree-of-the-coarse-martingale-on-the-leaf); the other factor is uniformly bounded. These compositions are analytic in the $H^2_z$ sense for almost every $u$, by product approximation and the unitary change of angular variable at each boundary $z$. Integrating the square against $P_{rv}$ costs at most $C N^2 b^2$ by [(12.2.15)](#equation-positive-densities-with-a-cantor-tree-of-the-last-continuous-step) and $|u-rv|^2P_{rv}=b^2$. Thus the discarded part of $G_1$ costs at most $C N b$.

Use the ordinary Lagrange polynomials $l_v(u)$ of the $B$ leaves, of degree $B-1$. Their circle derivative bounds are at most $D'_d=\exp(C(1+d)2^d)$: the two inverse branches have derivative in modulus at least $1/16$, so the minimum chord separation of the leaves is at least $c\,16^{-d}$ by the first differing sign and the fixed angular map. Differentiate the Lagrange product and bound the numerator factors by two. For each $v$ split $W_v$ by the smooth $w$ cutoff at $B$, giving $W_v^-, W_v^+$ of degree $\le2B$ and divisible by $w^B$, respectively. Both have uniformly bounded product Hardy norm by [(12.2.15)](#equation-positive-densities-with-a-cantor-tree-of-the-last-continuous-step). Use the single physical column

$$
P_{\ge N}\sum_v\big(
             l_v(u)\, W_v^-(z,\varphi(z)u)
        +\overline{l_v(u)}\, W_v^+(z,\varphi(z)u)\big).
$$

 It is in the required subspace by the same slot check as in [(12.2.7)](#equation-a-martingale-correction-for-moving-directions-proof-of-the-claim), first for polynomials and then by approximation for each fixed density and leaf. On hidden leaf $t$, the difference of a label from its desired value is bounded by $D'_d|u-t|$. Thus each summand of the error costs $\le C b D'_d$ by the **pointwise** inequality in [(12.2.11)](#equation-positive-densities-with-a-cantor-tree-of-the-weights-3) and the product Hardy bound. The projection does not increase this cost. The total distance of $G_1$ is at most $C b(N+B D'_d)=o(1)$. Multiplication by $w^M$ preserves this conclusion.

<a id="part-positive-densities-with-a-cantor-tree-budgets-and-semigroup-transfer"></a>

#### (iv) Budgets and semigroup transfer

Choose $\tau$ small, then $J$ large and $M$ as above, then a depth threshold $d_0$ so the remaining errors are small. The estimate for $w^M(G_0+G_1)$, whose pairing is $w^M$, gives [(12.2.10)](#equation-positive-densities-with-a-cantor-tree-of-the-weights-2) for depths $d\ge d_0$ by the power transfer at the end of [Lemma 12.2.1](#lemma-a-martingale-correction-for-moving-directions). All choices are independent of the parent row, $\varphi$, and the particular $r$ in this range.

For the finitely many smaller depths the individual thickness can still tend to zero. To cover them uniformly, multiply $W$ by $\prod_v|w-rv\varphi(z)|^2$. The resulting positive sum of products of $B-1$ numerator squares has a bound depending only on $B,\delta,m$ by [(11.5.5)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-result). Undo the $B$ denominators by [(11.5.1)](semigroup-curves-and-concentrated-measures.md#equation-weighted-transfer-on-nested-cyclic-grids-change-of-a-weight), using degree one, where invariance is automatic. All weights are bounded above and below for each individual $r<1$. This gives exact division with a common bound for $B\le 2^{d_0}$. Take the larger of the two budgets. The power step and all closure approximations can use a fixed fraction of the requested accuracy and one unit of budget slack.

In particular take $\varphi=z^a,\ a\ge1$, and Fejér approximate the continuous positive angular density $f$ of $u=w\bar z^a$ in [(12.2.9)](#equation-positive-densities-with-a-cantor-tree-of-the-weights) by a positive trigonometric polynomial $f_0$ of mean one with $f/2\le f_0\le2f$. Its substitution $\rho=f_0(w\bar z^a)$ is in the mixed moment class. By [(12.2.10)](#equation-positive-densities-with-a-cantor-tree-of-the-weights-2) and comparison, [(11.4.2)](semigroup-curves-and-concentrated-measures.md#equation-concentrated-densities-on-the-numerical-semigroup-curves-a-finite-two-space-estimate-2) gives [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) at one budget per accuracy independent of $N,d,r,a$, the particular polynomial and the parent row, whenever the hypotheses of [(11.4.2)](semigroup-curves-and-concentrated-measures.md#equation-concentrated-densities-on-the-numerical-semigroup-curves-a-finite-two-space-estimate-2) hold with fixed sampling constant. These include the $N^{1/3}$ envelope for sufficiently large $N$. The same conclusion applies to other positive polynomial densities dominated by a fixed multiple of such a weight with the sampling hypotheses.

For a direct check that these examples can escape [(11.1.10)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-the-order-of-the-choices-2), take arcs of angular radius $b$ around each of the $B$ directions. Since $1-r\le b^2$, the normalized Poisson mass outside its own arc is $O(b)$, by integrating the bound $C b^2/t^2$ away from the center. Thus their union has angular Lebesgue measure $O(B b)\to0$ but captures at least $(1-O(b))/2$ of the polynomial density. Choose $N$ sufficiently large for each depth to meet the envelope and the Riemann sum comparisons on the union uniformly in rotation, using individual continuity and the finitely many endpoints. The number of grid cells meeting that union is $O(B b N+B)$; those with mass at most $M/N$ can carry at most $O(M B b+M B/N)$. This tends to zero at each fixed $M$ if $N/B\to\infty$. The estimate allows an increasing number of peaks, on arbitrarily many distinct levels of clustering. The severe width restriction and the geometry of the centers are limitations. Unrestricted uniform approximation remains unresolved.

<a id="lemma-exact-division-on-the-high-slots-of-a-smoothed-angular"></a>

### Lemma 12.2.5. Exact division on the high slots of a smoothed angular measure

Inputs are [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) and ordinary product Hardy division, for instance [Proposition 11.4.1(ii)](semigroup-curves-and-concentrated-measures.md#part-concentrated-densities-on-the-numerical-semigroup-fixed-peaks). The geometry of the direction measure is arbitrary. The remaining low slots are not handled here.

<a id="part-exact-division-on-the-high-slots-weights-and-relative-polynomial-approximation"></a>

#### (i) Weights and relative polynomial approximation

Let $\nu$ be any probability on the circle, $0\le r<1$, $\eta=1-r$, and

$$
W(u)=\int P_{rv}(u)\,d\nu(v).
$$

 The estimates below also hold for a mixture of kernels with individual radii $\le r$. All bounds are independent of the number and location of the centers. There are disk algebra polynomials $c,b$ of degree $\le L=\lceil C_\alpha/\eta\rceil$, for any $0<\alpha<1/2$, with

<a id="equation-exact-division-on-the-high-slots-of-weights-and-relative-polynomial-approximation"></a>

$$
|c|\le2\sqrt W,\qquad |b|\le2/\sqrt W,\qquad
                          |1-bc|\le\alpha
\tag{12.2.16}
$$

 on the circle.

Here are details to account for the harmonic conjugate. Write $u=e^{it}$. One has

$$
\sqrt{W(e^{i(t+h)})/W(e^{it})}\le 1+|h|/\eta,\qquad
       |(\log W)'|\le C/\eta,\quad |(\log W)''|\le C/\eta^2 .
$$

 The first estimate follows separately for each Poisson kernel by the triangle inequality. For the derivatives differentiate the denominator to obtain $|P'|\le C P/\eta,\ |P''|\le C P/\eta^2$ before integrating. Write $p=(\log W)/2$, and use the periodic Hilbert transform with the analytic sign convention. Then

$$
\|(\widetilde p)'\|_\infty\le C/\eta .
$$

 Indeed in the principal value integral for the transform of $p'$ subtract $p'(t)$ for $|h|\le\eta$ and use the second derivative bound there. Outside this interval integrate by parts against the cotangent kernel, using $p(t+h)-p(t)$. The endpoint terms cost $O(1/\eta)$, and the remaining integral is bounded by $C\int_\eta^\pi \log(1+h/\eta)h^{-2}dh\le C'/\eta$. The functions are smooth for each fixed $r$.

The outer function $a=\exp(p+i\widetilde p)$ has modulus $\sqrt W$. For both $f=a$ and $f=1/a$, integration of the derivative and the ratio bound give

$$
|f(e^{i(t+h)})-f(e^{it})|
           \le C |f(e^{it})|\,(|h|/\eta)(1+|h|/\eta).
$$

 Convolve each with a normalized squared Fejér kernel of degree $\le L$, of angular absolute moments of orders one and two $O(1/L)$ and $O(1/L^2)$. These estimates follow from the bound $C L(1+L|h|)^{-4}$. Analyticity is preserved. Choose $C_\alpha$ to give relative error $\le\alpha/4$ in each case, proving [(12.2.16)](#equation-exact-division-on-the-high-slots-of-weights-and-relative-polynomial-approximation). This argument would not follow merely from an absolute approximation of $W$ without accounting for its small values.

<a id="part-exact-division-on-the-high-slots-both-coordinate-powers"></a>

#### (ii) Both coordinate powers

Let $a_0\ge1$ be any integer and write $\varphi(z)=z^{a_0}$, $u=w\overline{\varphi(z)}$ on the torus. Use $\mathcal H$ for the algebra closure with density $W(u)$ in product Haar measure. For each fixed $r$ it has the same elements as product Hardy space. Suppose $F$ is a bidisk algebra row with $\delta\le |F|\le1$ on the closed bidisk. For any $n\ge1$ with $n\eta\ge\kappa>0$ there are exact solutions for every $h\in\mathcal H$ to

<a id="equation-exact-division-on-the-high-slots-of-both-coordinate-powers"></a>

$$
F V=w^n h\quad\text{or}\quad F V=\varphi^n h,\qquad
          \|V\|_{\mathcal H^m}\le C_{\delta,m,\kappa}
                                        \|h\|_{\mathcal H}.
\tag{12.2.17}
$$

 The exponent $a_0$ is arbitrary. There is no loss as $r\uparrow1$ other than the indicated condition on $n$.

Write $p=w$ or $p=\varphi$. For $p=w$ put $b'=\bar b(u)$, $c'=\bar c(u)$; for $p=\varphi$ use $b'=b(u), c'=c(u)$. Both $p^L b'$ and $p^L c'$ are bidisk polynomials. This is where the angular dependence of the weight is used. Take $\alpha<1/(2(s+1))$, where $s=S_z=S_w$. Apply [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with tolerance one to obtain

$$
p^n=F X+p^{n+2L} H,\qquad
   \|H\|_\infty\le s+1,\qquad \|X\|_\infty\le C_{\delta,m,\kappa}.
$$

 For $p=\varphi$ the two powers of $z$ are multiplied by $a_0$; the ratio entering [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) stays bounded by $1+2L/n$. In product Hardy space solve $F Y=p^L c' h$, at cost $\|Y\|_2\le C_{\delta,m}\|h\|_{\mathcal H}$ by [(12.2.16)](#equation-exact-division-on-the-high-slots-of-weights-and-relative-polynomial-approximation). The column $X h+p^n H(p^L b')Y$ is in $\mathcal H^m$ with norm at most $C_{\delta,m,\kappa}\|h\|_{\mathcal H}$. Its residual relative to $p^n h$ is $p^n E h$, where

$$
E=p^{2L}H(1-b'c')\in\mathcal A,\qquad
                              \|E\|_\infty<1/2 .
$$

 Division of the column by $1-E$ proves [(12.2.17)](#equation-exact-division-on-the-high-slots-of-both-coordinate-powers). The extra $p^n$ in the high power secures an exact identity after this division. For $p=w$ alone the proof works also with arbitrary inner $\varphi$, interpreting the factors as bounded analytic multipliers.

<a id="part-exact-division-on-the-high-slots-a-full-high-subspace"></a>

#### (iii) A full high subspace

Use the Wold slots of $\varphi$ in the $z$-coordinate at fixed $u$, as in [Lemma 12.2.1](#lemma-a-martingale-correction-for-moving-directions). In slot $l$ the allowed angular polynomials have degrees $0$ through $l$. Let $P_{<k}$ denote the projection on slots below $k$. It acts on $\mathcal H$ as an orthogonal projection since the angular measure is independent of $z$. Then

<a id="equation-exact-division-on-the-high-slots-of-a-full-high-subspace"></a>

$$
\boxed{\quad P_{<4n}h=0\ \Longrightarrow\
       \exists V\in\mathcal H^m,\quad F V=h,\quad
           \|V\|\le C_{\delta,m,\kappa}\|h\|,\qquad n\eta\ge\kappa .
                                                              \quad}
\tag{12.2.18}
$$

 To prove this split $h$ by an angular smooth cutoff at $n$ in $u$, retaining all frequencies up to $n$, supported up to $2n$ on nonnegative frequencies. Its convolution kernel is bounded by $C n(1+n|t|)^{-3}$. The norm of angular translation by $t$ in $L^2(W)$ is at most $1+|t|/\eta$, by the ratio bound in [Lemma 12.2.5(i)](#part-exact-division-on-the-high-slots-weights-and-relative-polynomial-approximation). Thus both parts have norm $\le C_\kappa\|h\|$. In the low angular part strip $\varphi^n$, since all remaining slots still have index at least $3n$ and angular degree at most $2n$. In the high part strip $w^n=\varphi^n u^n$, reducing both slot index and angular degree by $n$, preserving the slot constraint. Both stripped functions belong to $\mathcal H$ with unchanged norms on the torus. Use [(12.2.17)](#equation-exact-division-on-the-high-slots-of-both-coordinate-powers) and add the outputs.

In particular, if a bounded candidate column leaves residual $R$ with small $\|P_{<4n}R\|$, one may remove its complementary part **exactly**, with the stated cost. This conclusion uses no estimate for the solution of the lower slots and no uniform converse division at $n\eta\to0$. All constants in this argument are independent of the graph count, the locations, and the angular probability $\nu$.

<a id="lemma-local-polynomial-labels-on-the-moving-direction-tree"></a>

### Lemma 12.2.6. Local polynomial labels on the moving direction tree

This argument proves a scale-sensitive version of [(12.2.4)](#equation-a-martingale-correction-for-moving-directions-a-sufficient-condition-on-the-cost). It applies to the explicit tree of [Lemma 12.2.3](#lemma-a-family-of-direction-measures-with-arbitrarily-many-populated-scales). Supremum bounds on the gaps between the directions matter here. The constants may depend on stated tolerances but are independent of depth.

<a id="part-local-polynomial-labels-on-the-moving-geometry-and-the-statement"></a>

#### (i) Geometry and the statement

Use $P(x)=8x^2-7,\ f_\pm(y)=\pm\sqrt{(7+y)/8}$, $U(x)=\exp(i\arcsin(x/8))$. A word $I$ gives a composition $f_I$, from outermost branch to innermost. Set

$$
x_I=f_I(0),\quad u_I=U(x_I),\quad h_I=|f_I'(0)|,\quad
                         s_I=1.2\, h_I/8 .
$$

 The empty word has the identity map. A cell of $\nu=\nu_d$ is the set of depth-$d$ directions with that prefix; write $m_I=2^{-|I|}$. Use the same notation $I$ for the cell and its word and $I^-$ for the parent. Group the nonempty cells by

$$
\mathscr C_p=\{I:2^{-p-1}< s_{I^-}\le2^{-p}\},\qquad \sigma=2^{-p}.
$$

 Members in the same group are disjoint. Throughout, $v$ denotes a hidden direction with law $\nu$, and conditional on $v$ the unit number $u$ has Poisson density $P_{rv}$, $0\le r<1$. Write $\eta=1-r$. The case $u=v$ is allowed with $\eta=0$.

**Label estimate.** Given $0<c,\tau<1$ there exist $p_0,C,A$ depending only on them such that for $p\ge p_0,\ l=0,1,\ldots$ there are polynomials $b_{I,l}(u)$, $I\in\mathscr C_p$, of degree at most $c\,2^{p+l}$, satisfying

<a id="equation-local-polynomial-labels-on-the-moving-direction-geometry-and-the-statement"></a>

$$
\left\|\sum_{I\in\mathscr C_p}
       (b_{I,l}(u)-\mathbf1_I(v))\,x_I'\right\|_{L^2(v,u)}
 \le\left(\frac{\tau}{(1+l)^2}
          +C(1+l)^A\sqrt{\eta 2^p}\right)
                    \left(\sum_I m_I |x_I'|^2\right)^{1/2}.
\tag{12.2.19}
$$

 The labels $x_I'$ can be scalars or vectors in a Hilbert space. The conjugate bases satisfy the same estimate. In particular there is no lower bound required on $\eta$.

Here are elementary geometric bounds used in the proof. On $[-1,1]$ each branch has derivative of modulus between $1/16$ and $1/(8\sqrt3)<1/12$. The derivative of the logarithm of its absolute derivative has modulus at most $1/12$. By summing along compositions,

$$
e^{-1/11}\le |f_I'(x)|/h_I \le e^{1/11}\quad (|x|\le1).
$$

 For a suffix of length $k$ after a prefix $J$, this implies

<a id="equation-local-polynomial-labels-on-the-moving-direction-geometry-and-the-statement-2"></a>

$$
e^{-1/11}16^{-k}\le s_I/s_J\le e^{1/11}12^{-k}.
\tag{12.2.20}
$$

 The angular chord between $U(x)$ and $U(y)$ is at least $|x-y|/8$ by the imaginary parts, and at most $|x-y|/\sqrt{63}$. All directions in cell $J$ are within $s_J$ of $u_J$. All directions outside that cell are at distance at least $16s_J$ from $u_J$. In fact at their first differing sign the gap is at least $\sqrt3$, while the prefix before that sign has derivative bounded below by $e^{-1/11}$ times its value at zero. For a single step $h_J/h_{J^-}\le e^{1/11}/(16\sqrt{7/8})$; hence the gap divided by $s_J$ is at least $\sqrt3\cdot16\sqrt{7/8}\,e^{-2/11}/1.2>16$. The same reasoning holds for descendant centers rather than leaves. In particular the centers in one group have separation $\ge c_0\sigma$, and for any $R\ge1$

<a id="equation-local-polynomial-labels-on-the-moving-direction-geometry-and-the-statement-3"></a>

$$
\nu\{|v-u_I|\le R\sigma\}\le C_0 R^\lambda m_I,
              \qquad \lambda=\log2/\log12<1 .
\tag{12.2.21}
$$

 Indeed the ancestor $k$ steps up has radius at least $c_1 12^k\sigma$, by [(12.2.20)](#equation-local-polynomial-labels-on-the-moving-direction-geometry-and-the-statement-2) and $s_I\asymp\sigma$. Choose $k$ just large enough that any point outside the ancestor is farther than $R\sigma$ from $u_I$. Its mass is $2^k m_I$. If there are too few ancestors, the total mass bound suffices.

<a id="part-local-polynomial-labels-on-the-moving-a-fixed-accuracy-polynomial-with-a-local-bound"></a>

#### (ii) A fixed-accuracy polynomial with a local bound

We first show that for any $c>0$ and sufficiently small $e>0$ one can obtain degree $\le c 2^p$ polynomials $b_I$ with

<a id="equation-local-polynomial-labels-on-the-moving-direction-a-fixed-accuracy-polynomial-with-a"></a>

$$
\begin{aligned}
   |b_I(v)-\mathbf1_I(v)|&\le e(1+|v-u_I|/\sigma)^{-4},\\
   |b_I(u)|+\sigma |b_I'(u)|&\le C_{c,e}(1+|u-u_I|/\sigma)^{-4}.
 \end{aligned}
\tag{12.2.22}
$$

 The first line is on the entire tree support, the second on the **whole** circle. Enlarge $p_0$ as needed.

Fix an integer $k\ge1$ to be chosen later. For $p$ large enough every word in the group has at least $k$ signs. Write $I=J\alpha$, $|\alpha|=k$, and put $s=s_J,\ \xi=u_J$. Then $c_2 12^k\le s/\sigma\le C_2 16^k$ by [(12.2.20)](#equation-local-polynomial-labels-on-the-moving-direction-geometry-and-the-statement-2). First construct a polynomial $L_I$ in $(u-\xi)/s$ on the parent disk of radius $s$, separating the desired $k$ further signs. For $0<\rho<1/4$ it has degree at most

$$
D=C\,2^k(k+\log(1/\rho))
$$

 with rounding upward, error $\le\rho$ on the directions in $J$, and on the full plane

<a id="equation-local-polynomial-labels-on-the-moving-direction-a-fixed-accuracy-polynomial-with-a-2"></a>

$$
|L_I(u)|+s |L_I'(u)|
           \le e^{C D}(1+|u-\xi|/s)^D .
\tag{12.2.23}
$$

To justify a bound independent of $|J|$, write $x(u)=4(u-u^{-1})/i$. The holomorphic function $P^{\circ |J|}(x(u))$ is bounded by an absolute constant on $|u-\xi|\le2s$. Indeed $|u|\ge0.7$ there, and the identity for $x(u)-x(\xi)$ gives $|x(u)-x_J|\le4h_J$. While iterating $P$, the central orbit passes through the suffix centers, ending at zero. If $J'$ is the current nonempty suffix, let $a$ be the distance from its center divided by $h_{J'}$. After one iteration

$$
a_{\rm new}\le a(1+a h_{J'}/(2|x_{J'}|)).
$$

 This follows from the quadratic formula and $h_{\text{next}}=16|x_{J'}|h_{J'}$. Consequently $1/a$ decreases by at most $h_{J'}/(2|x_{J'}|)$ at a step, with a zero distance treated separately. The sum of these bounds over nonempty suffixes is at most $\sum_{i\ge1}12^{-i}/\sqrt3<1/10$. Starting from $a\le4$ proves the required bound.

Now use the sign products of [Lemma 12.2.3(i)](#part-a-family-of-direction-measures-with-the-example) with $n=O(k+\log(1/\rho))$, applied to this last holomorphic function. They approximate the indicator of the suffix $\alpha$ on the directions in $J$ within $\rho/2$, and have norm at most $\exp(C 2^k(k+\log(1/\rho)))$ on the disk of radius $2s$. This follows from the same coefficient sum estimate for the quadratic iterates. Taylor truncation about $\xi$ to degree $D$ gives error $\le\rho/2$ on radius $s$ for a sufficiently large absolute $C$. Cauchy's bounds on the coefficients give [(12.2.23)](#equation-local-polynomial-labels-on-the-moving-direction-a-fixed-accuracy-polynomial-with-a-2).

Next construct a cutoff polynomial. Put

$$
m=\lfloor0.55/s\rfloor+1,\qquad
       K(u)=m^{-1}\sum_{a=0}^{m-1}(\bar\xi u)^a .
$$

 For $|u|=1$ within distance $s$ of $\xi$ we have $|1-K|\le0.275$ by telescoping. At distance $t\ge16s$, $|K|\le2/(m t)\le(2/0.55)s/t\le0.23$. There exists a **fixed** polynomial $Q$ with $Q(0)=0$, $|Q|\le1/100$ on $|v|\le0.32$, and $|Q-1|\le1/100$ on $|v-1|\le0.32$. For example use Runge polynomial approximation on the two disjoint closed disks, whose complement is connected, to smaller tolerance and subtract the value at zero. Thus $q=Q(K)$ is within $1/100$ of one on the near arc. At $t\ge16s$ Schwarz's lemma gives $|q|\le (1/100)\,(2/(0.55\cdot0.32))s/t$. We also have $|q|+s|q'|\le C$ on the circle, by finite degree of $Q$ and direct differentiation.

For $b$ near 0 or 1 use the polynomial

$$
D_n(b)=\sum_{a=n}^{2n-1}\binom{2n-1}{a}
                       b^a(1-b)^{2n-1-a}.
$$

 It satisfies $1-D_n(b)=D_n(1-b)$, $|D_n(b)|\le(5|b|)^n$ for $|b|\le1/100$, and $|D_n'(b)|\le C n\,5^n |b|^{n-1}$ there (by differentiation, or cancellation of adjacent terms). In particular on the far arc $|D_n(q)|\le(0.6s/t)^n$, and $s|(D_n(q))'|\le C n (0.6s/t)^{n-1}$. On the near arc the departure from one is at most $0.05^n$.

Take $b_I=L_I D_n(q)$, with $n$ an integer sufficiently large multiple of $D+\log(1/\rho)+1$. On the near arc at tree points the error is $\le3\rho$. On the far arc the product and its $s$-scaled derivative are bounded by $\rho(1+t/s)^{-5}$ using [(12.2.23)](#equation-local-polynomial-labels-on-the-moving-direction-a-fixed-accuracy-polynomial-with-a-2) and $t/s\ge16$. On the intervening arc there are no directions of the support, and the product and scaled derivative have a finite bound depending only on $D,n$. Since $|u_I-\xi|\le s$, one can take $\rho=c_3 e\,16^{-5k}$ with sufficiently small fixed $c_3$ to obtain both bounds of [(12.2.22)](#equation-local-polynomial-labels-on-the-moving-direction-a-fixed-accuracy-polynomial-with-a). On the circle the second bound may have a constant depending on $k,e$, as $s/\sigma$ is bounded by $C_2 16^k$. The degree used is at most

$$
C' 2^k(k+\log(1/e)+1)/s
          \ \le\ C'' (2/12)^k(k+\log(1/e)+1) 2^p.
$$

 Choose $k$ large enough for the desired $c$, then $p_0$. This proves [(12.2.22)](#equation-local-polynomial-labels-on-the-moving-direction-a-fixed-accuracy-polynomial-with-a).

<a id="part-local-polynomial-labels-on-the-moving-increasing-accuracy-and-smoothing"></a>

#### (iii) Increasing accuracy and smoothing

For each $l\ge0$ apply $D_n$ to $b_I$ from [(12.2.22)](#equation-local-polynomial-labels-on-the-moving-direction-a-fixed-accuracy-polynomial-with-a), where $n=1+\lfloor\log(1+l)\rfloor$. Its degree factor $2n-1$ is $\le C_*2^l$; start [(12.2.22)](#equation-local-polynomial-labels-on-the-moving-direction-a-fixed-accuracy-polynomial-with-a) with $c/C_*$. By choosing $e$ sufficiently small in terms of $\tau$, the result has bounds

<a id="equation-local-polynomial-labels-on-the-moving-direction-increasing-accuracy-and-smoothing"></a>

$$
\begin{aligned}
 |b_{I,l}(v)-\mathbf1_I(v)|&\le
          c_4\tau(1+l)^{-2}(1+|v-u_I|/\sigma)^{-4},\\
 |b_{I,l}(u)|+\sigma|b_{I,l}'(u)|&\le
             C(1+l)^A(1+|u-u_I|/\sigma)^{-4}.
 \end{aligned}
\tag{12.2.24}
$$

 For the first use $(5e)^n$ and take $5e$ much smaller than $\exp(-2)$. The second follows since the polynomial and derivative on a fixed bounded set grow at most exponentially in $n$, with a factor $|b_I|$ in the polynomial bound since $D_n(0)=0$. The constant $c_4$ can be chosen arbitrarily small and fixed.

For clarity set $k_I(u)=(1+|u-u_I|/\sigma)^{-4}$. By separation, $\sum_I k_I(u)\le C$ everywhere on the circle. By [(12.2.21)](#equation-local-polynomial-labels-on-the-moving-direction-geometry-and-the-statement-3), both $\int k_I(v)d\nu(v)$ and $\int(1+|v-u_I|/\sigma)^{-2}d\nu(v)$ are at most $C m_I$. Hence the first line in [(12.2.24)](#equation-local-polynomial-labels-on-the-moving-direction-increasing-accuracy-and-smoothing) gives the first error of [(12.2.19)](#equation-local-polynomial-labels-on-the-moving-direction-geometry-and-the-statement) by weighted Cauchy–Schwarz in the sum and then integration, taking $c_4$ small enough.

For the change from $v$ to $u$, put $D=C(1+l)^A$. On $|u-v|\le\sigma$, the derivative bound in [(12.2.24)](#equation-local-polynomial-labels-on-the-moving-direction-increasing-accuracy-and-smoothing) gives

$$
|b_{I,l}(u)-b_{I,l}(v)|\le
                   C D\, k_I(v)|u-v|/\sigma .
$$

 Use an arc between the points; distances there change by $O(\sigma)$. For the conditional Poisson law, $\int_{|u-v|\le\sigma}|u-v|^2/\sigma^2\,P_{rv}dm\le C\eta/\sigma$ and the probability of the complementary event is $\le C\eta/\sigma$. These follow from $P_{rv}(u)\le C\eta/(\eta^2+|u-v|^2)$. Thus the near error and the far term evaluated at $v$ cost at most $C D^2(\eta/\sigma)\sum m_I |x_I'|^2$ in squared norm. On the far event for the term at $u$ use

$$
\int_{|u-v|>\sigma} k_I(u) P_{rv}(u)dm(u)
             \le C(\eta/\sigma)(1+|v-u_I|/\sigma)^{-2}.
$$

 Indeed at distances $|v-u_I|\ge 2\sigma$ split at half that distance from $v$. On the closer part $k_I(u)\le C k_I(v)$; on the farther part use the kernel bound and $\int k_I dm\le C\sigma$. At smaller distances use the tail probability. Weighted Cauchy–Schwarz and [(12.2.21)](#equation-local-polynomial-labels-on-the-moving-direction-geometry-and-the-statement-3) give the same cost. Taking square roots proves [(12.2.19)](#equation-local-polynomial-labels-on-the-moving-direction-geometry-and-the-statement). No norm estimate for the interpolating polynomials outside the circle has been used.

<a id="proposition-positive-frequency-labels-on-porous-sets"></a>

### Proposition 12.2.7. Positive-frequency labels on porous sets

We use a real-line uniqueness argument. All distances on the circle in this argument are angular in radians. A compact nonempty set $E$ is $a$-porous if each arc of length $0<s\le1$ contains an open subarc disjoint from $E$ of length at least $a s$, where $0<a<1$ is fixed. Conditions formulated with arcs centered on the support give this version with a smaller constant, by considering the middle half of the testing arc.

<a id="part-positive-frequency-labels-on-porous-sets-a-uniqueness-argument-on-the-real-line"></a>

#### (i) A uniqueness argument on the real line

Let $S\subset\mathbb R$ be closed and have a hole of length at least $a'|J|$ in each bounded interval $J$, with $a'>0$. For integer $D\ge1$ and $c>0$, restrictions to $S$ of

<a id="equation-positive-frequency-labels-on-porous-sets-a-uniqueness-argument-on-the-real"></a>

$$
f(x)=\int_0^c e^{i t x}\,q(t)\,dt,\qquad
                          q\in C_c^\infty((0,c))
\tag{12.2.25}
$$

 are dense in the space of continuous functions $h$ on $S$ with $(1+|x|)^D h(x)\to0$ at infinity, in the weighted supremum norm.

Otherwise a nonzero complex Radon measure $\rho$ on $S$ with $\int(1+|x|)^{-D}d|\rho|<\infty$ annihilates all of [(12.2.25)](#equation-positive-frequency-labels-on-porous-sets-a-uniqueness-argument-on-the-real), by Hahn–Banach and the representation of continuous functionals on $C_0(S)$. Turn it into a finite nonzero measure by multiplying by a Schwartz function $g$ with frequencies in $(-c/8,c/8)$ and nonzero at a point of its support. One can translate the inverse transform of a nonnegative smooth bump to do this. Also multiply by $e^{icx/2}$. The result $\mu$ satisfies

$$
\int e^{itx}\,d\mu(x)=0\qquad (|t|\le c/4),
$$

 since each test before multiplication by $d\rho$ is of type [(12.2.25)](#equation-positive-frequency-labels-on-porous-sets-a-uniqueness-argument-on-the-real). Set $J(z)=\int (x-z)^{-1}d\mu(x)$. Writing the Cauchy kernel by a one-sided exponential integral and using Fubini gives

<a id="equation-positive-frequency-labels-on-porous-sets-a-uniqueness-argument-on-the-real-2"></a>

$$
|J(z)|\le\|\mu\|e^{-(c/4)|\Im z|}/|\Im z|,
                              \qquad \Im z\ne0.
\tag{12.2.26}
$$

 For instance on the upper half-plane use $i\int_0^\infty e^{i(z-x)t}dt$. The function is analytic also through the open gaps of $S$.

Take $R=2^l$ large and a hole of length $b\ge a'R$ in $[R,2R]$. At points $x$ of its middle half apply the submean inequality for $\log|J|$ on the circle about $x+i$ of radius $b/8$. The closed disk misses $S$. The mean absolute imaginary part on the circle is $\ge c_1 b$ for large $b$; the mean of $\log|1+(b/8)\sin t|$ is $\log(b/16)$ for $b\ge8$, by factoring the associated quadratic on the unit circle (both roots have modulus one) and the elementary circle mean of the logarithm. The two real points on the circle have zero arc measure. Hence [(12.2.26)](#equation-positive-frequency-labels-on-porous-sets-a-uniqueness-argument-on-the-real-2) implies

$$
\log|J(x+i)|\le C-c_2 R .
$$

 The integral of $\log^-|J(x+i)|/(1+x^2)$ over all these disjoint middle halves diverges. Yet $J$ is bounded on $\Im z\ge1$. If nonzero there, choose an interior point with nonzero value and apply the disk mean inequality for $\log|J|$ after a half-plane automorphism from the disk taking zero to that point. Fatou on a constant minus the logarithm gives a finite negative-part integral on the line against its Poisson probability, comparable with $dx/(1+x^2)$. This is impossible. The same proof on the lower line gives $J=0$ in both half-planes. Their difference gives vanishing Poisson convolutions of $\mu$, so $\mu=0$, a contradiction. This proves the density, without an assumption about the masses of potential measures in small cells.

<a id="part-positive-frequency-labels-on-porous-sets-a-uniform-local-polynomial-construction-on-the-circle"></a>

#### (ii) A uniform local polynomial construction on the circle

Fix $b>0,\ c>0,\ e>0,\ D\ge1$ an integer for the exponent. For every sufficiently small $\sigma>0$, let a nonempty compact cell $I\subset E$ have diameter $\le\sigma$ and separation $\operatorname{dist}(I,E\setminus I)\ge b\sigma$. Fix any $\xi\in I$. There is a polynomial $L_I$ of degree at most $c/\sigma$ with

<a id="equation-positive-frequency-labels-on-porous-sets-a-uniform-local-polynomial-construction-on"></a>

$$
\begin{aligned}
  |L_I(v)-\mathbf1_I(v)|&\le e(1+\operatorname{dist}(v,\xi)/\sigma)^{-D},
                                           && v\in E,\\
  |L_I(u)|+\sigma|L_I'(u)|&\le C(1+\operatorname{dist}(u,\xi)/\sigma)^{-D},
                                           &&u\in\mathbb T .
 \end{aligned}
\tag{12.2.27}
$$

 The smallness threshold for $\sigma$ and $C$ depend only on $a,b,c,e,D$. No chosen reference tree enters the constants.

If no such threshold and constant existed, take a countersequence with $\sigma_j\downarrow0$ and trial constants tending to infinity. Pull both $I_j$ and $E_j\setminus I_j$ to the real interval $[-\pi/\sigma_j,\pi/\sigma_j]$ by $x\mapsto\xi_j e^{i\sigma_j x}$. Pass to closed local limits $S_1,S_0$ respectively, allowing an empty second limit. For example pass to a subsequence of their distance functions truncated at one, uniformly on compacts, with the empty set giving the constant one. Bounded subsequential limits of points lie in the respective closed sets and every limiting point can be approximated by such points. We have $0\in S_1\subset[-1,1]$, the two sets are separated by at least $b$, and $S=S_0\cup S_1$ has the hole condition of [Proposition 12.2.7(i)](#part-positive-frequency-labels-on-porous-sets-a-uniqueness-argument-on-the-real-line) with a fixed smaller $a'$. Indeed in a fixed bounded interval choose the gaps in its middle half for large $j$, pass to a subsequential limit of the gap endpoints, and take a smaller open interval inside the resulting gap. This can be done separately for each testing interval since $S$ has already been fixed.

By [Proposition 12.2.7(i)](#part-positive-frequency-labels-on-porous-sets-a-uniqueness-argument-on-the-real-line) there is an $f$ of type [(12.2.25)](#equation-positive-frequency-labels-on-porous-sets-a-uniqueness-argument-on-the-real), with the given $c$, approximating the continuous compactly supported indicator of $S_1$ on $S$ within $e/4$ in weighted norm. On the rescaled sets the error is $<e/2$ for all large $j$, by convergence on bounded sets and Schwartz decay outside a fixed large interval. Periodize $f$ to period $2\pi/\sigma_j$:

$$
f_j(x)=\sum_{k\in\mathbb Z} f(x+2\pi k/\sigma_j).
$$

 Direct calculation of the Fourier coefficients, by unfolding the integral, gives only frequencies $m\sigma_j$ with integers $0<m<c/\sigma_j$. Thus $f_j$ is the pullback of an analytic polynomial in $u$. On the indicated central interval the sum of the terms with $k\ne0$, and the corresponding sum of derivatives, are $o(1)$ in the weighted norm, by taking a Schwartz exponent larger than $D+2$. This proves [(12.2.27)](#equation-positive-frequency-labels-on-porous-sets-a-uniform-local-polynomial-construction-on) for a constant depending on that fixed $f$, contradicting the trial constants. This compactness argument yields uniform existence, with no effective degree threshold.

<a id="part-positive-frequency-labels-on-porous-sets-a-hierarchy-and-its-weighted-estimate"></a>

#### (iii) A hierarchy and its weighted estimate

For $p\ge1$ put $\sigma_p=2^{-p}$. Use the equivalence classes of chains in $E$ of successive angular steps at most $b\sigma_p$, where $b=a/16$. These are finite partitions of $E$ into compact sets separated by at least $b\sigma_p$, nested as $p$ increases. Every class has diameter at most $\sigma_p$. Indeed on each side of a point in the class, in an interval of length $\sigma_p/2$, there is an empty open arc longer than a chain step. The chain cannot leave the arc between these two gaps. Finiteness and closedness follow from separation on the circle. Start at level zero with the whole support.

Let $\nu$ be a probability with support $E$, doubling on its support with bound $D_0$, meaning $\nu(B(\xi,2r))\le D_0\nu(B(\xi,r))$ for every $\xi\in E,r>0$. Then $m_I=\nu(I)>0$ and

<a id="equation-positive-frequency-labels-on-porous-sets-a-hierarchy-and-its-weighted-estimate"></a>

$$
\nu(B(\xi,R\sigma_p))\le C_b(1+R)^{D_1} m_I ,
                             \qquad R\ge1,\quad \xi\in I,
\tag{12.2.28}
$$

 with constants depending on $D_0,b$, since the ball of radius $b\sigma_p/2$ is contained in the cell relative to $E$. Take $D>D_1+3$ in [(12.2.27)](#equation-positive-frequency-labels-on-porous-sets-a-uniform-local-polynomial-construction-on). For $0<c,\tau<1$ and all sufficiently large $p$, each $l\ge0$ admits polynomials $L_{I,l}$ of degree $\le c\,2^{p+l}$ such that, for Hilbert space labels $x_I$,

<a id="equation-positive-frequency-labels-on-porous-sets-a-hierarchy-and-its-weighted-estimate-2"></a>

$$
\begin{aligned}
 &\left\|\sum_I (L_{I,l}(u)-\mathbf1_I(v))x_I\right\|_{L^2(v,u)}\\
 &\quad\le \frac{\tau}{(1+l)^2}
                 \left(\sum_I m_I\|x_I\|^2\right)^{1/2}
       + C(1+l)^A\sqrt{\eta 2^p}\ \max_I\|x_I\|.
 \end{aligned}
\tag{12.2.29}
$$

 Here $v$ has law $\nu$, and $u$ has conditional Poisson law at $(1-\eta)v$, including $u=v$ when $\eta=0$. In contrast to [(12.2.19)](#equation-local-polynomial-labels-on-the-moving-direction-geometry-and-the-statement), the last term uses a maximum, so no restriction on the size of the doubling exponent is needed.

Use the polynomials $T_n(x)=\sum_{j=n}^{2n-1}\binom{2n-1}j x^j(1-x)^{2n-1-j}$ as in [(12.2.24)](#equation-local-polynomial-labels-on-the-moving-direction-increasing-accuracy-and-smoothing). Compose [(12.2.27)](#equation-positive-frequency-labels-on-porous-sets-a-uniform-local-polynomial-construction-on) with $T_n$, $n=1+\lfloor\log(1+l)\rfloor$, starting with $c$ divided by a fixed constant so the degree bound is preserved. The error on $E$ is at most $e_0\tau(1+l)^{-2} k_I$, and the bound on the whole circle for the function and its $\sigma_p$-scaled derivative is at most $C(1+l)^A k_I$, where $k_I=(1+\operatorname{dist}(\cdot,\xi_I)/\sigma_p)^{-D}$. These follow from $|T_n(x)|\le(5|x|)^n$ for $|x|\le1/100$, $1-T_n(x)=T_n(1-x)$, and an exponential bound in $n$ for $T_n,T_n'$ on a fixed bounded disk. Take $e$ small enough for the desired fixed $e_0$. Separation gives $\sum k_I\le C$, and [(12.2.28)](#equation-positive-frequency-labels-on-porous-sets-a-hierarchy-and-its-weighted-estimate) gives $\int k_I\,d\nu\le C m_I$ by dyadic summation. The first term of [(12.2.29)](#equation-positive-frequency-labels-on-porous-sets-a-hierarchy-and-its-weighted-estimate-2) follows by weighted Cauchy–Schwarz for the sum of errors at $v$. The polynomial sum with labels has supremum and scaled derivative bounded by $C(1+l)^A\max_I\|x_I\|$ on the whole circle. Its change from $v$ to $u$ is bounded by this quantity times $C\min(1,\operatorname{dist}(u,v)/\sigma_p)$. Integrate the squared minimum against the Poisson law to obtain $\le C\eta/\sigma_p$. This proves [(12.2.29)](#equation-positive-frequency-labels-on-porous-sets-a-hierarchy-and-its-weighted-estimate-2), also for the conjugate bases.

For each bounded set of earlier levels one can approximate their indicators on $E$ to any fixed uniform tolerance with a common finite degree and whole-circle derivative and norm bound. Indeed a contrary sequence has a Hausdorff convergent subsequence of the cells and complements with a fixed positive separation. The limit support still misses a fixed arc by porosity. The continuous indicator on that compact subset of a proper arc is uniformly approximable by analytic polynomials, by polynomial approximation on a compact set with connected complement and empty interior (or Runge applied to a locally constant function on neighborhoods of the separated pieces). The same fixed polynomial then works along the subsequence. Only finitely many cells occur at each such level, with a common bound on their number.

<a id="proposition-quadratic-approximation-on-porous-doubling-directions"></a>

### Proposition 12.2.8. Quadratic approximation on porous doubling directions

Unconditional result for a class of concentrated measures. It uses the estimates in [Proposition 12.2.7](#proposition-positive-frequency-labels-on-porous-sets), [Proposition 11.5.7](semigroup-curves-and-concentrated-measures.md#proposition-weighted-division-for-inner-powers-by-successive-coarsening), and the correction of [Lemma 12.2.1](#lemma-a-martingale-correction-for-moving-directions). The time and angular cutoffs are detailed here to make the uniformity explicit.

Let $\nu$ be any doubling probability of constant at most $D_0$ on an $a$-porous support in the circle, in the sense of [Proposition 12.2.7](#proposition-positive-frequency-labels-on-porous-sets). Draw $v$ with law $\nu$, and $u$ with conditional Poisson law centered at $(1-\eta)v,\ 0\le\eta\le1$, with $u=v$ at width zero. Draw $z$ independently by Haar measure and take

$$
w=\varphi(z)u
$$

 for **any** disk inner function $\varphi$. Write $\mu$ for the law of $(z,w)$. For every $\varepsilon>0$,

<a id="equation-quadratic-approximation-on-porous-doubling-directions"></a>

$$
\boxed{\quad b_{C_\varepsilon}(F,\mu)\le\varepsilon,\qquad
       C_\varepsilon=C(\varepsilon,\delta,m,a,D_0).\quad}
\tag{12.2.30}
$$

 Here $F$ is any bidisk algebra row of length $m$ with $\delta\le |F|\le1$ on the closed bidisk and the admissible approximants for $b$ are algebra columns. There is no dependence on the width, the number of points (even infinite), the positions, or the inner function. The measures belong to $\mathcal P_z$: the conditional analytic moments are multiples of $\varphi^k$.

If $\varphi$ is constant, each positive width is covered by ordinary product division after using the outer factor in $w$. At width zero the support omits an arc, so polynomials in $w$ are dense in the angular $L^2$ by the polynomial approximation used in [Proposition 12.2.7](#proposition-positive-frequency-labels-on-porous-sets). Bounded disk inverses depending measurably on the direction then give the assertion. Assume henceforth $\varphi$ nonconstant.

<a id="part-quadratic-approximation-on-porous-doubling-directions-an-ambient-inverse"></a>

#### (i) An ambient inverse

Put $A(z,u)=F(z,\varphi(z)u)$ and $A^0=A(z,v)$. All norms here are in the probability just described, with the hidden variable $v$ included. The physical subspace $\mathcal H$ is the closure of pulled-back algebra functions. In the orthogonal slots $\varphi^n K_\varphi$ in $H^2_z$, the allowable angular functions are precisely the powers $0,\ldots,n$ of $u$ and their linear combinations with coefficients in $K_\varphi$, with no dependence on $v$. Indeed this is a closed subspace in each slot, and $w^j$ times arbitrary $H^2_z$ gives all the listed components. Write $P_{<T}$ for projection to the first $T$ slots. Multiplication by a bounded function analytic in $z$ at each fixed $u,v$ cannot lower the starting slot. Negative and positive angular labels alone commute with all these projections.

Choose a measurable family of bounded analytic disk columns $Y(z,v)$ with $A^0Y=1,\ |Y|\le K=K_{\delta,m}$. To see measurability, cover the direction circle by finitely many small arcs, on each of which a single disk solution at its center can be divided by its pairing with $A^0$. This works by uniform continuity of the original $F$ and gives the common bound after a factor two. Use the first applicable arc. This construction gives measurability of the $H^2_z$ vectors and of their boundary functions up to null sets.

Use the partitions of [Proposition 12.2.7(iii)](#part-positive-frequency-labels-on-porous-sets-a-hierarchy-and-its-weighted-estimate) of Porous labels. Put $Y_p=\mathbb E_p Y,\ d_p=Y_p-Y_{p-1},\ e_p=\|d_p\|_2$, with $Y_0$ the mean. Conditional expectation is in $v$, independently of $z$. These expectations converge in $L^2$ to $Y$ since the diameters tend to zero (approximate first by continuous functions). In particular $\sum e_p^2\le K^2$. Write

<a id="equation-quadratic-approximation-on-porous-doubling-directions-an-ambient-inverse"></a>

$$
\begin{aligned}
  \mathcal B_b&=\sum_{p=1}^b Y_{p-1}\wedge d_p,\qquad
  H_*(R)=(2-RY_0)Y_0,\qquad
  H_p(R)=(2-R(Y_p+Y_{p-1}))d_p,\\
  H_*(R)+\sum_{p\le b}H_p(R)&=(2-RY_b)Y_b-\iota_R\mathcal B_b .
 \end{aligned}
\tag{12.2.31}
$$

 This is the telescoping identity [(12.2.2)](#equation-a-martingale-correction-for-moving-directions-an-exact-ambient-inverse-and-small-2), valid for every row $R$. The martingale differences of $\mathcal B_b$ are orthogonal and $\|\mathcal B_b\|_2\le K^2$. Consequently at $R=A^0$ the left side converges in $L^2$ to $G=Y-\iota_{A^0}\mathcal B_\infty$ with $A^0G=1,\ \|G\|_2\le K+K^2$. The convergence of the quadratic part uses also the uniform bounds on $Y_b,Y$.

Two estimates are needed. For $p\ge2$,

<a id="equation-quadratic-approximation-on-porous-doubling-directions-an-ambient-inverse-2"></a>

$$
\|P_{<N}H_p(A^0)\|\le C_K N\,2^{-p}e_p,\qquad
 \|P_{<N}((A-A^0)Z)\|\le C\sqrt{N\eta}\|Z\|,
\tag{12.2.32}
$$

 where $Z\in H^2_z(L^2(\nu))$ is independent of $u$. Use the second for fixed-size tensor contractions as well. In the projection replace $F$ by its degree $2N$ smooth cutoff in $w$ retaining powers through $N$, since the omitted part always has a factor $\varphi^N$. Differences in direction now cost $C\min(1,N\operatorname{dist}(u,v))$ by Bernstein. For the first bound use $1-A^0Y_j=\mathbb E_{t\in I_j(v)}[(A(z,t)-A^0)Y(z,t)]$ with $j=p,p-1$ and the parent diameter. For the second integrate the squared minimum against the conditional Poisson law. This is the calculation of [(12.2.3)](#equation-a-martingale-correction-for-moving-directions-an-exact-ambient-inverse-and-small-3) and [(11.5.31)](semigroup-curves-and-concentrated-measures.md#equation-removing-the-width-restriction-for-monomial-motion-hidden-directions-and-a-bounded-ambient-3). In particular replacing $A^0$ by $A$ in an entire initial part in [(12.2.31)](#equation-quadratic-approximation-on-porous-doubling-directions-an-ambient-inverse) costs $C_K\sqrt{N\eta}$ after projection. The same bound holds for $P_{<N}(1-A G)$.

<a id="part-quadratic-approximation-on-porous-doubling-directions-low-slots-at-a-prescribed-accuracy"></a>

#### (ii) Low slots at a prescribed accuracy

Given $\beta>0$, we claim there are $M\ge1,\ \kappa_0>0$ depending only on $\beta,\delta,m,a,D_0$ such that, for $T\ge4$ a power of two and $T\eta\le\kappa_0$,

<a id="equation-quadratic-approximation-on-porous-doubling-directions-low-slots-at-a-prescribed-accuracy"></a>

$$
\operatorname{dist}(w^M P_{<T}G,\mathcal H^m)
                                            \le\beta.
\tag{12.2.33}
$$

 At width zero one may take $T=\infty$ as well. Use the blocks $2^t\le n<2^{t+1}$ in the slots, and slot zero separately. Fix an integer $q\ge1$ and $0<\tau<1$; use [(12.2.29)](#equation-positive-frequency-labels-on-porous-sets-a-hierarchy-and-its-weighted-estimate-2) with $c=2^{-q-2}$ and all $p\ge p_0$, increasing $p_0$ to at least $q+2$. Retain all $p<p_0$, and on block $t$ also $p_0\le p\le t+q$.

Omitting the others costs at most $C_K2^{-q}$ over all blocks. Indeed their total norm on block $t$ is bounded by $C_K\sum_{l>q}2^{-l} e_{t+l}$ by [(12.2.32)](#equation-quadratic-approximation-on-porous-doubling-directions-an-ambient-inverse-2), so use the triangle inequality on shifts in $\ell^2_t$. At zero all differences vanish since $A^0\equiv F(z,0)$ modulo $\varphi$ and $A^0Y=1$. Replace $A^0$ by $A$ on each retained initial part, at total cost $\le C_K\sqrt{T\eta}$ by [(12.2.31)](#equation-quadratic-approximation-on-porous-doubling-directions-an-ambient-inverse)–[(12.2.32)](#equation-quadratic-approximation-on-porous-doubling-directions-an-ambient-inverse-2) and the sum of the squared block bounds. At zero take the root and $p<p_0$, with no replacement error. At width zero all expressions with $T\eta$ in this proof are interpreted as zero.

The root term is physical. For the finitely many initial levels, replace indicators of cells on the labels $2d_p$ and $d_p(Y_p+Y_{p-1})^{\mathsf T}$ by the **conjugates** of the polynomials of the last paragraph of Porous labels. The number of labels in these levels is uniformly bounded. The error can be made as small as desired on $E$, and the conditional Poisson change to $u$ costs $C_{\rm early}\sqrt\eta$ by the fixed derivative bounds, before multiplication by $A$. Estimate the errors on the whole projection $P_{<T}$ just once. Take $M$ at least the largest of these initial degrees. The approximants become physical after multiplication by $w^M$, since $w^M u^{-k}=\varphi^M u^{M-k}$ for $0\le k\le M$ and the basis labels commute with projection.

For $p_0\le p\le t+q$ put $l=t-p+q$. The labels from [(12.2.29)](#equation-positive-frequency-labels-on-porous-sets-a-hierarchy-and-its-weighted-estimate-2) have degree $\le L=2^{t-2}$, with $t\ge2$. In $H_p(A)$ split $F$ by a smooth $w$ cutoff at $L$. Use positive labels for the term $2d_p$ and for the matrix label against the low polynomial of degree $\le2L$. Use negative labels for the matrix against the remainder divisible by $w^L$. Then project onto the indicated slot block. Positive terms have angular degrees at most $3L\le2^t$. Negative terms contain $\varphi^j u^{j-k}$ for $j\ge L\ge k$, with factors analytic in $z$. Hence every projected term belongs to the physical space; one can approximate the high remainder by polynomials retaining the factor $w^L$ first.

The first error in [(12.2.29)](#equation-positive-frequency-labels-on-porous-sets-a-hierarchy-and-its-weighted-estimate-2), before the bounded multiplications, integrates in $z$ to give at most $C_K\tau(1+l)^{-2} e_p$. Its total over all blocks is bounded by $C_K\tau$ using shifts in $\ell^2_t$. For the second error the maximum of the label norms is bounded by $C_K$ **pointwise** in $z$. At block $t$ the sum of these errors is at most

$$
C_{K,q,\tau,a,D_0}\sqrt{\eta 2^t}
                        \sum_{l\ge0}(1+l)^A 2^{-l/2}.
$$

 This totals at most $C_{K,q,\tau,a,D_0}\sqrt{T\eta}$ in norm by orthogonality. The common final factor $w^M$ is isometric. Choose $q$ large, then $\tau$ small, then the early polynomials and $M$, and last $\kappa_0$ small. This proves [(12.2.33)](#equation-quadratic-approximation-on-porous-doubling-directions-low-slots-at-a-prescribed-accuracy). For $T=\infty,\eta=0$, boundedness of the block approximants in square sum follows from the same error estimate and $\|G\|_2$, so their orthogonal sum belongs to the closed physical space.

<a id="part-quadratic-approximation-on-porous-doubling-directions-conclusion"></a>

#### (iii) Conclusion

Shrink $\kappa_0$ so the final bound for $P_{<T}(1-A G)$ in [(12.2.32)](#equation-quadratic-approximation-on-porous-doubling-directions-an-ambient-inverse-2) is at most $\beta$. If $\eta>\kappa_0/8$, ordinary product division and the upper and lower weight bounds suffice. For $0<\eta\le\kappa_0/8$ use the largest dyadic $T\le\kappa_0/\eta$, and otherwise $T=\infty$ at width zero. Choose a physical $V$ within $2\beta$ of $w^M P_{<T}G$ with norm $\le K+K^2+2\beta$. For $R=w^M-FV$ we get $\|P_{<T}R\|\le3\beta$, since the discarded high part of $G$ cannot affect these slots. At positive width solve $F V_1=P_{\ge T}R$ by [(11.5.36)](semigroup-curves-and-concentrated-measures.md#equation-weighted-division-for-inner-powers-by-successive-returning-to-directions) with $n=T/4,\ n\eta>\kappa_0/8$; at zero width take $V_1=0$. All costs are uniform after fixing $\beta$.

Finally [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) in the $w$ coordinate at powers $0,M$ gives $1=F X+w^M H$, with $\|H\|_\infty\le s+1$, $\|X\|_\infty\le C_{m,\delta}(1+\log(M+2))^\gamma$ and no assumption that $s=S_z\le1$. The column $X+H(V+V_1)$ has residual at most $3(s+1)\beta$. Choose $\beta$ with slack for the requested $\varepsilon$ and approximate by algebra columns with one unit of extra budget, proving [(12.2.30)](#equation-quadratic-approximation-on-porous-doubling-directions).

By [(11.4.2)](semigroup-curves-and-concentrated-measures.md#equation-concentrated-densities-on-the-numerical-semigroup-curves-a-finite-two-space-estimate-2), positive polynomial densities dominated by a fixed multiple of these weights, with the derivative condition there, satisfy the corresponding uniform estimate [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) on the monomial curves. Neither porosity nor doubling is implicit in the condition defining $\mathcal P_z$. The conclusion does not settle [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) in general.

<a id="proposition-arbitrarily-many-roots-over-porous-doubling-directions"></a>

### Proposition 12.2.9. Arbitrarily many roots over porous doubling directions

We give an extension of [(12.2.30)](#equation-quadratic-approximation-on-porous-doubling-directions). Use the hypotheses of [Proposition 12.2.8](#proposition-quadratic-approximation-on-porous-doubling-directions) on the parent $F,\delta,m$, the support $E$, the constants $a,D_0$, the law $\nu$ of $v$, the angle $u$ conditionally Poisson at $(1-\eta)v$ (equal to $v$ when $\eta=0$), and the inner function $\varphi$. Let $z$ be independent Haar, $d\ge1$ an arbitrary integer and conditionally choose $w$ uniformly among the roots

$$
y=w^d=\varphi(z)u .
$$

 For the resulting probability $\mu$,

<a id="equation-arbitrarily-many-roots-over-porous-doubling-directions"></a>

$$
\boxed{ b_{C_\varepsilon}(F,\mu)\le\varepsilon,\qquad
          C_\varepsilon=C(\delta,m,a,D_0,\varepsilon). }
\tag{12.2.34}
$$

 There is no dependence on $d$. The conditional $w^k$-moments vanish unless $d\mid k$, in which case they are constants times $\varphi^{k/d}$, so $\mu\in\mathcal P_z$. We use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) **only at bounded ratios of positive powers**, with a uniform bound for its scalar remainder. Other inputs are [Proposition 12.2.7](#proposition-positive-frequency-labels-on-porous-sets), [(11.5.34)](semigroup-curves-and-concentrated-measures.md#equation-weighted-division-for-inner-powers-by-successive-two-inner-functions), [(24.1.27)](ordered-paths-and-singular-tests.md#equation-degree-free-high-power-division-near-branched-scalarization-on-a-graph)–[(24.1.28)](ordered-paths-and-singular-tests.md#equation-degree-free-high-power-division-near-branched-scalarization-on-a-graph-2) and the analytic right inverse in [Theorem 30.3.1](cyclic-and-branched-covers.md#theorem-uniform-matrix-inverses-on-branched-covers). All measures here include the indicated hidden variables when convenient.

If $\varphi$ is constant then for positive widths the weight depends only on $w$, and product division after an outer multiplier gives the assertion. At zero width the support in $w$ omits an arc for each individual $d$, giving density of angular polynomials and hence bounded disk inverses in the closure. From now on $\varphi$ is nonconstant.

<a id="part-arbitrarily-many-roots-over-porous-doubling-fixed-coordinates-on-the-roots"></a>

#### (i) Fixed coordinates on the roots

Cut the angular circle at the middle of a gap of $E$ of length bounded below in terms of $a$. Use that determination of argument for $u^\lambda$, $0\le\lambda\le1$, with the corresponding inverse powers. With independent uniform choice of the root $\xi$ of $\xi^d=\varphi(z)$, write

$$
w=\xi u^{1/d},\qquad R(b)=F(z,\xi b^{1/d}).
$$

 The variables $v,u$ are independent of $z,\xi$. In the basis $\xi^r,\ 0\le r<d$, coefficient functions $h_r(z)$ have squared norm $\sum_r\|h_r\|^2$, and products use exactly the carry $\xi^{r+s}=\varphi\,\xi^{r+s-d}$ when $r+s\ge d$. We say a function starts in slot $n$, possibly negative, if its coefficients belong to $\varphi^n H^2_z$. In these spaces take orthogonal slots $\varphi^n K_\varphi,\ K_\varphi=H^2_z\ominus\varphi H^2_z$, with $P_{<T}$ the projection below $T$. This decomposition is exhaustive on each space since $\bigcap_{n\ge0}\varphi^n H^2=0$, as is seen by point evaluations. The product of two functions starting in slots $n,j$ starts in $n+j$ when at least one has bounded analytic coefficients after the indicated power is removed. The carry only increases the starting slot.

The physical space $\mathcal H=\overline{\mathcal A}^{L^2(\mu)}$ requires in residue $r$ and slot $n\ge0$ the angular dependence

<a id="equation-arbitrarily-many-roots-over-porous-doubling-directions-fixed-coordinates-on-the-roots"></a>

$$
u^{r/d} \operatorname{span}(1,u,\ldots,u^n),
\tag{12.2.35}
$$

 with $K_\varphi$ coefficients, independent of $v$. Indeed the generators $w^{dj+r}f(z)$ supply exactly these components for $f\in H^2_z$, and these conditions are closed. Physicality is preserved by slot projection. Multiplication by $y^M$ shifts slots up $M$ and multiplies angular coefficients by $u^M$.

For $\eta>0$, the norm is the ordinary weighted Hardy norm with density $W_\eta(w^d\bar\varphi)$. In particular for any $n\ge1$

<a id="equation-arbitrarily-many-roots-over-porous-doubling-directions-fixed-coordinates-on-the-roots-2"></a>

$$
h\in\mathcal H,\quad P_{<4n}h=0
   \quad\Longrightarrow\quad
       F V=h,\qquad \|V\|_\mu\le C(1+(n\eta)^{-1})^2\|h\|_\mu .
\tag{12.2.36}
$$

 In fact remove the unimodular $u^{r/d}$ for each residue before the angular split of [(11.5.36)](semigroup-curves-and-concentrated-measures.md#equation-weighted-division-for-inner-powers-by-successive-returning-to-directions), and restore it after the split. The norm is the Hilbert sum over residues. Stripping $\varphi^n$ on the low portion or $y^n$ on the high one is valid by [(12.2.35)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-fixed-coordinates-on-the-roots). Apply [(11.5.34)](semigroup-curves-and-concentrated-measures.md#equation-weighted-division-for-inner-powers-by-successive-two-inner-functions) with $P=\varphi,\ Q=w^d$, which are bidisk inner functions.

<a id="part-arbitrarily-many-roots-over-porous-doubling-scalar-division-with-one-negative-slot"></a>

#### (ii) Scalar division with one negative slot

At each $v$ take a common-bound analytic matrix right inverse $Z(z,v)$ of $F(z,S_d(\varphi(z)v))$, supplied by [Theorem 30.3.1](cyclic-and-branched-covers.md#theorem-uniform-matrix-inverses-on-branched-covers). The cyclic shift sends $e_r$ to $e_{r+1}$, and the last vector to $\varphi v\,e_0$. The hypotheses hold since the parent gap is on the bidisk and the nonconstant inner function takes values in the open disk. As a function of $v$ the row is norm continuous in $H^\infty_z$, by polynomial approximation and contractivity. Local inversion of the product with a fixed right inverse, followed by a finite Borel subdivision, gives a measurable choice at twice the bound. Set

$$
Y(z,\xi,v)=(\varphi(z)v)^{-1}
            (\mathcal T_d Z(z,v))(\xi v^{1/d}).
$$

 Here $\mathcal T_d$ acts in the $w$ variable. By [(24.1.27)](ordered-paths-and-singular-tests.md#equation-degree-free-high-power-division-near-branched-scalarization-on-a-graph)–[(24.1.28)](ordered-paths-and-singular-tests.md#equation-degree-free-high-power-division-near-branched-scalarization-on-a-graph-2) on boundary roots, using the analytic matrix identity almost everywhere in $z$,

<a id="equation-arbitrarily-many-roots-over-porous-doubling-directions-scalar-division-with-one-negative-slot"></a>

$$
R(v)Y=1,\qquad |Y|\le K=K_{\delta,m}.
\tag{12.2.37}
$$

 The coefficients start in slot $-1$, with bounded analytic coefficients after multiplication by $\varphi$. This follows by reducing powers in the polynomial scalarization by $\xi^d=\varphi$. In particular we do **not** use a commutation claim for the matrix inverses. Boundary values on root fibers are enough.

Fix any $L=\sum_{r<d}\xi^r \ell_r(z)$ with $\ell_r\in H^2_z$ and $\|L\|_2\le1$. We will prove that at any fixed tolerance $\beta>0$ there is a common $M\ge2$ such that $y^M L$ admits a physical division **in low slots** with error $\le\beta$ and common solution norm. This target is initially an **ambient** vector, and need not belong to $\mathcal H$. This distinction matters for correcting high slots.

Use [(12.2.31)](#equation-quadratic-approximation-on-porous-doubling-directions-an-ambient-inverse) with the scalar row $R(v)$ at fixed $z,\xi$, with $Y_p=\mathbb E_pY,\ d_p=Y_p-Y_{p-1}$, and multiply the whole identity by $L$. Write

$$
G=(Y-\iota_{R(v)}\mathcal B_\infty)L,\qquad
  e_p=\|d_p L\|_2,\qquad
  \mathcal B_b=\sum_{p=1}^bY_{p-1}\wedge d_p .
$$

 Since $L$ does not depend on $v,u$, conditional orthogonality gives $\sum e_p^2\le K^2$, $\|\mathcal B_\infty L\|\le K^2$ and $L^2$ convergence of the sums in [(12.2.31)](#equation-quadratic-approximation-on-porous-doubling-directions-an-ambient-inverse) with $L$ inserted. All terms start in slot $-2$ or higher. In particular

<a id="equation-arbitrarily-many-roots-over-porous-doubling-directions-scalar-division-with-one-negative-slot-2"></a>

$$
R(v)G=L,\qquad\|G\|\le K+K^2 .
\tag{12.2.38}
$$

For $N\ge1$ the estimates [(12.2.32)](#equation-quadratic-approximation-on-porous-doubling-directions-an-ambient-inverse-2) remain valid in the form

<a id="equation-arbitrarily-many-roots-over-porous-doubling-directions-scalar-division-with-one-negative-slot-3"></a>

$$
\begin{aligned}
    \|P_{<N}(H_p(R(v)) L)\|&\le C_K N\,2^{-p} e_p,\qquad p\ge2,\\
    \|P_{<N}((R(u)-R(v))U)\|&\le C\sqrt{N\eta}\|U\| .
 \end{aligned}
\tag{12.2.39}
$$

 In the first line the projection acts on the whole product. In the second, $U$ is independent of $u$ given $v,z,\xi$ and starts in slot at least $-2$. Indeed replace $F$ by a smooth polynomial cutoff in $w$ retaining powers through $d(N+2)$, of degree at most $2d(N+2)$. Its omitted part starts in slot at least $N+2$. Bernstein followed by the $d$-th root gives a bound $C\min(1,N\operatorname{dist}(u,v))$ for the resulting difference, since the angular cut stays uniformly far from $v\in E$, also when comparing two points of $E$. Apply the proof of [(12.2.32)](#equation-quadratic-approximation-on-porous-doubling-directions-an-ambient-inverse-2) with $d_p L$ and the uniform bounds for $Y$. This proves [(12.2.39)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-scalar-division-with-one-negative-slot-3). For a retained initial part of [(12.2.31)](#equation-quadratic-approximation-on-porous-doubling-directions-an-ambient-inverse), replacing $R(v)$ by $R(u)$ has projected cost $C_K\sqrt{N\eta}$ by [(12.2.39)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-scalar-division-with-one-negative-slot-3) and the right side of [(12.2.31)](#equation-quadratic-approximation-on-porous-doubling-directions-an-ambient-inverse). The same estimate holds for the projected error $L-R(u)G$.

<a id="part-arbitrarily-many-roots-over-porous-doubling-physical-approximation-of-the-low-slots"></a>

#### (iii) Physical approximation of the low slots

We give the changes to [(12.2.33)](#equation-quadratic-approximation-on-porous-doubling-directions-low-slots-at-a-prescribed-accuracy) in detail. At a prescribed $\beta>0$ take $T\ge4$ dyadic with $T\eta\le\kappa$ for a sufficiently small fixed $\kappa$, and $T=\infty$ if $\eta=0$. We claim there are common $M\ge2,\kappa>0$ and $V\in\mathcal H^m$ with

<a id="equation-arbitrarily-many-roots-over-porous-doubling-directions-physical-approximation-of-the-low-slots"></a>

$$
\|V\|\le K+K^2+1,\qquad
          \|P_{<T}(y^M L-F V)\|\le\beta .
\tag{12.2.40}
$$

 All constants still allow dependence on the accuracy and the fixed parameters, and are independent of $d,L$. We prove, with adjustable small error, physical approximation of $y^M P_{<T}G$.

Use the blocks $2^t\le n<2^{t+1}$ and the extra block $-2\le n<1$. In [(12.2.31)](#equation-quadratic-approximation-on-porous-doubling-directions-an-ambient-inverse) times $L$, keep the root and all $p<p_0$ on every block, and on block $t$ also $p_0\le p\le t+q$, where $q$ is large and $p_0\ge q+4$. By [(12.2.39)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-scalar-division-with-one-negative-slot-3) the omitted tail costs $C_K 2^{-q}$ on all blocks together, using shifts in $\ell^2_t$ as in [(12.2.33)](#equation-quadratic-approximation-on-porous-doubling-directions-low-slots-at-a-prescribed-accuracy), and $C_K 2^{-p_0}$ on the extra block by Cauchy–Schwarz. Replace $R(v)$ by $R(u)$ in the retained initial part on each block at total cost $C_K\sqrt{T\eta}$, again by [(12.2.39)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-scalar-division-with-one-negative-slot-3). At $T=\infty$ this last expression means zero.

Each term now has the form of an array $U(z,\xi,v)$ constant on partition cells in $v$, possibly multiplied or contracted against $F(z,w)$. At $p\ge1$ these arrays are $2d_p L$ and the entries of $d_p(Y_p+Y_{p-1})^{\mathsf T} L$ as in [(12.2.31)](#equation-quadratic-approximation-on-porous-doubling-directions-an-ambient-inverse), so $\|U\|_2\le C_K e_p$. The root has norm bounded by $C_K$. Write

$$
U=\sum_{r=0}^{d-1}\xi^r U_r(z,I),\qquad v\in I .
$$

 The coefficients start in slot at least $-2$. For each $z,I$, their Hilbert norm over $r$ and the fixed array indices is at most $C_K(\sum_r|\ell_r(z)|^2)^{1/2}$ by [(12.2.37)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-scalar-division-with-one-negative-slot) and root averaging. No supremum norm of the scalar polynomial $L$ is required.

For the root and $p<p_0$, approximate each of the functions $\mathbf1_I(v)v^{-r/d}$ on $E$ by a polynomial in $v^{-1}$ using only powers $v^{-k}$ for $2\le k\le M$. The error is uniform and arbitrarily small with $M$ and a whole-circle derivative bound independent of $d,r$. In fact multiply the target by $v^2$ and use the last paragraph of Porous labels with conjugate polynomials. For the fractional factors use the compact family of exponents in $[0,1]$ and rotate the gap cut to one fixed angle, absorbing the constant phases. The whole support avoids a fixed neighborhood of the cut. Replace $\xi^r\mathbf1_I(v)$ by $w^r$ times that polynomial at $u$. The error for all residues is bounded in Hilbert norm by the uniform polynomial error plus $C_{\rm early}\sqrt{\eta}$, times the coefficient norm and a constant for the bounded number of cells. Here $\|u^{r/d}-v^{r/d}\|_{L^2(u\mid v)}\le C\sqrt\eta$ by the cut separation. Estimate the early errors once over all slots. After multiplication by $y^M$, the resulting terms are physical: $y^M w^r u^{-k}=w^r y^{M-k}\varphi^k$, and the factor $\varphi^k$ cancels any two negative slots. This remains true with the extra factor $F$ and after projection, since the final shift carries a slot projection into its translate.

For $p\ge p_0$ first replace $\xi^r\mathbf1_I(v)$ by $w^r b_I^{-r/d}\mathbf1_I(v)$ for an arbitrary representative $b_I\in I$. This costs

$$
C_K(2^{-p}+\sqrt\eta)e_p
$$

 for that level by the root basis and the conditional Poisson bound. This change is independent of the retained block, including for terms multiplied by $F$, so its cost is incurred just once per level. Summed up to $p\le \log_2 T+q$, this costs at most $C_K(2^{-p_0}+\sqrt{\eta(\log_2 T+q+1)})$, with the second summand zero in the infinite case.

Now on a retained pair $t,p$, put $l=t-p+q$, $J=2^{t-3}$. Use [(12.2.29)](#equation-positive-frequency-labels-on-porous-sets-a-hierarchy-and-its-weighted-estimate-2) with $c=2^{-q-3}$ so the degree is at most $J$, taking $p_0$ large enough. The polynomials there may be required to have no powers of degrees 0 or 1. Indeed in the contradiction proof of [(12.2.27)](#equation-positive-frequency-labels-on-porous-sets-a-uniform-local-polynomial-construction-on) the chosen fixed bump is supported a positive distance from frequency zero, hence its periodizations eventually have no such powers. Composition with $T_n$ having zero constant term preserves this property.

Use positive labels for standalone arrays and for arrays against the smooth cutoff of $F$ retaining powers through $dJ$, of degree at most $2dJ$. Use the conjugate labels against the remaining part of $F$, divisible by $w^{dJ}$. Project to the block after multiplication. The positive terms have angular powers, apart from the phase in [(12.2.35)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-fixed-coordinates-on-the-roots), from 0 to at most $3J+1\le2^t$ including the carry. For negative labels write a product of $w^r$ with a power from the remainder as $w^s y^j$ with $0\le s<d,\ j\ge J$. Then $w^s y^j u^{-k}= w^s y^{j-k}\varphi^k$, $2\le k\le J$. This gives physicality even with the original two negative slots. One can first approximate the remainder by polynomials preserving divisibility. Thus the projected approximants are physical, also after the last $y^M$.

The error estimate in [(12.2.29)](#equation-positive-frequency-labels-on-porous-sets-a-hierarchy-and-its-weighted-estimate-2) applies to the coefficient arrays in the Hilbert sum over $r$, since the factors $w^r$ induce a unitary basis at fixed $z,v,u$ before the bounded row multiplication. Its first term costs $C_K\tau(1+l)^{-2}e_p$ and its second costs $C(1+l)^A\sqrt{\eta 2^p}$, by the pointwise coefficient estimate. The block summation of [(12.2.33)](#equation-quadratic-approximation-on-porous-doubling-directions-low-slots-at-a-prescribed-accuracy) gives total cost $C_K\tau+C_{K,q,\tau,a,D_0}\sqrt{T\eta}$.

Choose $q$ large, then $\tau$ small, next $p_0$ large, then the early accuracy and $M$, finally $\kappa$ small. These choices give the desired distance estimate. In the infinite case use the square-summable block errors and [(12.2.38)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-scalar-division-with-one-negative-slot-2). For [(12.2.40)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-physical-approximation-of-the-low-slots) also use [(12.2.39)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-scalar-division-with-one-negative-slot-3) for $L-R(u)G$ below $T$. The high part of $G$ does not affect this projection after multiplication by $y^M F$. Choose all errors with slack. This proves [(12.2.40)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-physical-approximation-of-the-low-slots).

<a id="part-arbitrarily-many-roots-over-porous-doubling-paying-for-all-the-missing-powers"></a>

#### (iv) Paying for all the missing powers

We first obtain, for arbitrary $h=\sum_{r<d} w^r \ell_r(z)$, $\sum_r\|\ell_r\|_2^2\le1$,

<a id="equation-arbitrarily-many-roots-over-porous-doubling-directions-paying-for-all-the-missing-powers"></a>

$$
\forall\gamma>0\quad\exists N\ge2,\ C_\gamma<\infty:
    \quad \|y^N h-F V\|_\mu\le\gamma,\qquad
             V\in\mathcal H^m,\quad\|V\|_\mu\le C_\gamma .
\tag{12.2.41}
$$

 The same $N,C_\gamma$ work for all these targets, all $d$, all widths and all the other varying data. To pass from $L$ to $h$, approximate $v^{r/d}$ on $E$ by $\sum_{k=0}^J c_{kr}v^{-k}$ uniformly to accuracy $<\gamma/8$ with common $J$ and $|c_{kr}|\le C_\gamma'$. This follows by polynomial approximation on the arc avoiding the cut and compactness in $r/d$, as in [Proposition 12.2.9(iii)](#part-arbitrarily-many-roots-over-porous-doubling-physical-approximation-of-the-low-slots). Thus

$$
h=\sum_{k=0}^J u^{-k} L_k+\text{error},\qquad
          L_k=\sum_{r<d}\xi^r c_{kr}\ell_r(z),
$$

 where $\|L_k\|\le C_\gamma'$ and the error has norm $\le\gamma/8+C_\gamma''\sqrt\eta$ by the conditional Poisson bound and root orthogonality. Take [(12.2.40)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-physical-approximation-of-the-low-slots) for the normalized $L_k$ with $\beta$ small compared with $\gamma/((J+1)(1+C_\gamma'))$. Multiply each resulting equation by $y^{J-k}\varphi^k$, restore the norms and add. These multipliers preserve norm and do not lower slots. The target is the low part of $y^{M+J}h$ up to the stated approximation error. After further decreasing $\kappa$, the residual below $T$ has norm $<\gamma/2$.

Set $N=M+J$. For $0<\eta\le\kappa/8$, take $T$ the largest dyadic integer $\le\kappa/\eta$. Now the entire residual from the **physical** target $y^N h$ and the summed physical column is physical, with uniformly bounded norm. Its part in slots $\ge T$ is physical too. Solve for this part by [(12.2.36)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-fixed-coordinates-on-the-roots-2) with $n=T/4$ and $n\eta>\kappa/8$. At zero width take $T=\infty$ and no high correction. For $\eta>\kappa/8$ ordinary product division suffices since the weight is bounded above and below in terms of $\kappa$. This proves [(12.2.41)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-paying-for-all-the-missing-powers).

By [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) in $w$ at powers $d,dN$,

$$
y=F X+y^N H,\qquad
        \|H\|_\infty\le s+1,\qquad
        \|X\|_\infty\le C(1+\log(1+N))^{\gamma_0}
$$

 where the exponent $\gamma_0$ denotes the fixed exponent of [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible). The bound has no $d$ dependence. Therefore we can approximate $y h$ at any fixed accuracy with a uniform norm by $X h+H V$. In particular

<a id="equation-arbitrarily-many-roots-over-porous-doubling-directions-paying-for-all-the-missing-powers-2"></a>

$$
\sup_{\sum\|\ell_r\|^2\le1}
  \inf_{\substack{V\in\mathcal H^m\\ \|V\|\le K_\lambda}}
       \left\|y\sum_{r<d}w^r\ell_r(z)-F V\right\|_\mu
                     \le\lambda\quad(\lambda>0).
\tag{12.2.42}
$$

 Using [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) at $0,dN$ instead would not give the required budget.

To remove this last $y$, take the first column of the analytic right inverse in [Theorem 30.3.1](cyclic-and-branched-covers.md#theorem-uniform-matrix-inverses-on-branched-covers) at $S_d(0)$. It provides a physical column $B(z,w)$ of degree $<d$ in $w$ with

$$
1-FB\in w^d H^\infty,\qquad
        \sup_z\left(\sum_{r<d}|B_r(z)|^2\right)^{1/2}\le K .
$$

 The individual scalar sup norms may grow with $d$. Let $P$ be a smooth $w$ cutoff of $F$ retaining powers through $d$, of degree $\le2d$ and norm bounded by an absolute constant. Write $F=P+y A$ with $A$ an algebra row of uniformly bounded norm. Then

<a id="equation-arbitrarily-many-roots-over-porous-doubling-directions-paying-for-all-the-missing-powers-3"></a>

$$
1=F B + y(C_0+y C_1-A B),\qquad
                  C_0+y C_1=(1-P B)/y .
\tag{12.2.43}
$$

 The $C_j$ have degree $<d$ and coefficient $\ell^2$ norms uniformly bounded in $z$, by the degree bound and the ordinary $H^2_w$ norm of $1-P B$ at each $z$. Each component of $B$ also satisfies this bound. Apply [(12.2.42)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-paying-for-all-the-missing-powers-2) after normalization to $y C_0,\ y C_1$ and the $m$ terms $y B_i$. The external scalar multipliers $1,y,-A_i$ are uniformly bounded, analytic and preserve $\mathcal H$. The main column $B$ has norm $\le K$ by averaging over the roots. Thus [(12.2.43)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-paying-for-all-the-missing-powers-3) gives any requested error with one common budget in $\mathcal H^m$. Taking half the target tolerance first and approximating in the algebra proves [(12.2.34)](#equation-arbitrarily-many-roots-over-porous-doubling-directions).

For polynomial densities obeying the comparison and derivative conditions of [(11.4.2)](semigroup-curves-and-concentrated-measures.md#equation-concentrated-densities-on-the-numerical-semigroup-curves-a-finite-two-space-estimate-2), the estimate transfers to [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) without any degree bound on the parent row. The theorem still requires an angular law of the stated form. It gives no conclusion about unrestricted $B_z$ or about strictness at equality.

<a id="section-angular-reduction-labels-and-smoothing"></a>

## 12.3. Angular reduction, labels and smoothing

Degree reduction and localized labels allow the doubling assumption on angular mass to be dropped in the approximation argument. Smoothing the law changes the cost of high angular frequencies. The common-width and finite-width statements keep track of this change.

<a id="proposition-exponential-angular-degree-reduction-on-a-porous-support"></a>

### Proposition 12.3.1. Exponential angular degree reduction on a porous support

An elementary polynomial estimate for use in [Proposition 12.3.2](#proposition-arbitrary-angular-masses-on-uniformly-porous-supports). The norms in this argument are uniform on the compact support, with **no control on the polynomial outside the support**.

Let $E\subset\mathbb T$ be nonempty compact and $a$-porous: every arc of length $0<s\le1$ contains an open subarc of length at least $as$ disjoint from $E$. Cut the argument at the center of one such fixed gap of length $\ge a$. We use a contour $\Gamma_h$ around $E$ consisting of the circles at radii $1\pm h$ except in a smaller interval of angles in that gap, joined by radial segments. For specificity take the missing angles at distance $<a/8$ from the cut. The conclusions concern functions holomorphic in a neighborhood of the closed region bounded by this contour, including Banach-valued functions.

For fixed $c,L>0$, there are $h,\alpha>0$ depending only on $a,c,L$ such that, for every sufficiently large integer $N$, there is a scalar-node interpolation operator $\mathcal I_N$ of degree at most $cN$ satisfying

<a id="equation-exponential-angular-degree-reduction-on-a-porous"></a>

$$
\|f-\mathcal I_N f\|_E
           \le e^{-\alpha N}e^{-L N h}\max_{\Gamma_h}\|f\| .
\tag{12.3.1}
$$

 The threshold is uniform in $E$. In particular Laurent polynomials of degree $O(N)$ bounded on the entire circle admit approximants of degree at most $cN$ with exponentially small error on $E$. So do $u^\lambda,\ |\lambda|\le1$, on the chosen branch. If the positive degree range should start at 2, use [(12.3.1)](#equation-exponential-angular-degree-reduction-on-a-porous) on $u^{-2}f$ with smaller $c$, then multiply by $u^2$. To obtain degrees from $-cN$ to $-2$, use the analogous substitution $u\mapsto u^{-1}$ and the reflected support. All approximation operations are linear combinations of evaluations, so an additional bounded analytic variable and its divisibility conditions are preserved.

<a id="part-exponential-angular-degree-reduction-on-a-a-direct-estimate-using-extremal-nodes"></a>

#### (i) A direct estimate using extremal nodes

Put $n=\lfloor cN\rfloor$. If $E$ has at most $n$ points, exact interpolation suffices. Otherwise choose $n$ distinct $x_j\in E$ maximizing the absolute Vandermonde product and put $P(z)=\prod_{j=1}^n(z-x_j)$. Every fundamental polynomial $l_j=P/((z-x_j)P'(x_j))$ has norm at most one on $E$, by replacing just its node. Hence $\|P\|_E\le2\min_j|P'(x_j)|$. Interpolating $1,z^{n-1}$ at these nodes gives

<a id="equation-exponential-angular-degree-reduction-on-a-porous-a-direct-estimate-using-extremal-nodes"></a>

$$
\frac{|P(z)|}{\|P\|_E}
      \ge\frac{\operatorname{dist}(z,E)}{2n}
                     \max(1,|z|^{n-1})\qquad(z\notin E).
\tag{12.3.2}
$$

 Here distances off the circle are Euclidean. The function $g=n^{-1}\log(|P|/\|P\|_E)$ is harmonic off the chosen nodes.

We claim that, for all sufficiently small fixed $h>0$ and then all sufficiently large $n$, with thresholds depending only on $a,h$,

<a id="equation-exponential-angular-degree-reduction-on-a-porous-a-direct-estimate-using-extremal-nodes-2"></a>

$$
\min_{\Gamma_h}g\ \ge\ c_a h\log(1/h),
\tag{12.3.3}
$$

 with $c_a>0$ independent of $h,n,E$. First take a point $t$ of the circle at distance $\ge b$ from $E$, $0<b\le1/2$. On the disk centered at $t$ of radius $b/2$ the function $g+\log(4n/b)/n$ is nonnegative harmonic by [(12.3.2)](#equation-exponential-angular-degree-reduction-on-a-porous-a-direct-estimate-using-extremal-nodes). At $t(1+b/4)$ the second factor of [(12.3.2)](#equation-exponential-angular-degree-reduction-on-a-porous-a-direct-estimate-using-extremal-nodes) gives a lower bound $c_1 b$ for this function when $n\ge2$. By the disk Harnack inequality, on the smaller disk of radius $b/8$,

<a id="equation-exponential-angular-degree-reduction-on-a-porous-a-direct-estimate-using-extremal-nodes-3"></a>

$$
g\ge c_2 b-\log(4n/b)/n .
\tag{12.3.4}
$$

 This handles the two joining segments for small $h$, taking $b$ a fixed multiple of $a$.

For the outer circle use first the auxiliary circle of radius $1+h^2$. On that circle $g\ge-\log(2n/h^2)/n$. At an arbitrary argument $\theta$, use disjoint intervals $[\theta+s,\theta+2s]$ for dyadic $s$ between $h$ and $1/4$. Each contains a subinterval of length $\ge as/2$ whose points on the unit circle have distance $\ge c_3 as$ from $E$, by taking the middle half of a gap. Apply [(12.3.4)](#equation-exponential-angular-degree-reduction-on-a-porous-a-direct-estimate-using-extremal-nodes-3) with $b=c_3 as$, so the corresponding subarc on the auxiliary circle has $g\ge c_4 as$ if $h$ is small in terms of $a$ and $n$ sufficiently large in terms of $a,h$. The Poisson integral from this auxiliary circle into its exterior is a lower bound for $g$. Indeed subtract $\log(|z|/(1+h^2))$ to get a harmonic function regular at infinity and having the same boundary data. At $(1+h)e^{i\theta}$ the Poisson density on a testing interval is at least $c_5 h/s^2$. Each subarc thus contributes at least $c_6 a^2 h$, and the negative part costs at most $\log(2n/h^2)/n$. This gives [(12.3.3)](#equation-exponential-angular-degree-reduction-on-a-porous-a-direct-estimate-using-extremal-nodes-2) on the outer circle. The same proof works for outer distances between $h$ and $2h$, with the same auxiliary circle. For the inner circle use $g(z)=\log|z|+g(1/\bar z)$, since all roots have unit modulus. The loss at most $2h$ is absorbed for small $h$. This proves [(12.3.3)](#equation-exponential-angular-degree-reduction-on-a-porous-a-direct-estimate-using-extremal-nodes-2).

For $z\in E$ the interpolation remainder is

$$
\frac{1}{2\pi i}\int_{\Gamma_h}
                 \frac{P(z)}{P(\xi)}\frac{f(\xi)}{\xi-z}\,d\xi .
$$

 At nodes the formula holds by continuity. Use the bounded contour length and distance $\ge c_a' h$ from $E$, then [(12.3.3)](#equation-exponential-angular-degree-reduction-on-a-porous-a-direct-estimate-using-extremal-nodes-2), and choose $h$ so small that $(c/2)c_a\log(1/h)>L+2$. After increasing the threshold for $N$ this gives [(12.3.1)](#equation-exponential-angular-degree-reduction-on-a-porous), for example with $\alpha=h$. No capacity theorem or mass estimate for an equilibrium measure is used.

<a id="part-exponential-angular-degree-reduction-on-a-scope"></a>

#### (ii) Scope

For a Laurent polynomial of degree $\le C N$ the norm on the contour costs at most $\exp(2C N h)$ times the whole-circle bound by the maximum principle, using either $u^{CN}$ or $u^{-CN}$ with integer rounding. The same argument applies to a polynomial of degree $C d N$ evaluated at $\xi u^{1/d}$, $|\xi|=1$, with no loss in the exponent depending on $d$. More generally the last estimate holds uniformly over $|\xi|\le1$. The estimate [(12.3.1)](#equation-exponential-angular-degree-reduction-on-a-porous) therefore applies in these cases after choosing a sufficiently large fixed $L$. It cannot simply be applied in the norm of a positive-width Poisson smoothing, which puts mass in the gaps.

<a id="proposition-arbitrary-angular-masses-on-uniformly-porous-supports"></a>

### Proposition 12.3.2. Arbitrary angular masses on uniformly porous supports

We use orthogonal Laurent polynomial projections in place of doubling estimates. This argument proves the zero-width case of [Proposition 12.2.9](#proposition-arbitrarily-many-roots-over-porous-doubling-directions) **without any doubling hypothesis**.

Let $F$ be a length-$m$ bidisk algebra row with $\delta\le |F|\le1$ throughout the closed bidisk. Choose independent Haar $z$ and $u$ of any probability law $\nu$ supported on an $a$-porous compact $E\subset\mathbb T$, in the sense of [Proposition 12.3.1](#proposition-exponential-angular-degree-reduction-on-a-porous-support). Choose $w$ uniformly on the roots of $w^d=\varphi(z)u$, for any integer $d\ge1$ and any disk inner $\varphi$. Write $\mu$ for the law of $(z,w)$. We prove

<a id="equation-arbitrary-angular-masses-on-uniformly-porous-supports"></a>

$$
b_{C_\epsilon}(F,\mu)\le\epsilon,\qquad
          C_\epsilon=C(m,\delta,a,\epsilon).
\tag{12.3.5}
$$

 This permits arbitrary ratios of masses even between adjacent cells. The conditional moments still put $\mu\in\mathcal P_z$. We use the scalarization [(12.2.37)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-scalar-division-with-one-negative-slot), the degree reduction [(12.3.1)](#equation-exponential-angular-degree-reduction-on-a-porous), the power removal [(12.2.41)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-paying-for-all-the-missing-powers)–[(12.2.43)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-paying-for-all-the-missing-powers-3), and their indicated inputs. The case of constant $\varphi$ follows by ordinary disk division and polynomial density on an angular support missing an arc, so assume it nonconstant.

<a id="part-arbitrary-angular-masses-on-uniformly-porous-angular-bands-independent-of-the-slot-decomposition"></a>

#### (i) Angular bands independent of the slot decomposition

Use $w=\xi u^{1/d}$, with $\xi^d=\varphi(z)$ uniform on its roots independently of $u$ at fixed $z$, and the cut of [(12.3.1)](#equation-exponential-angular-degree-reduction-on-a-porous). Write $R(u)=F(z,\xi u^{1/d})$, $y=w^d$. The ambient space and slot notation are those of [(12.2.35)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-fixed-coordinates-on-the-roots), including slots starting at negative indices. A multiplication of functions of $z,\xi$ adds their lower slot bounds, with a possible additional carry. Fix

$$
L=\sum_{r<d}\xi^r\ell_r(z),\qquad
       \sum_r\|\ell_r\|_{H^2_z}^2\le1 .
$$

 Let $Y(u)$ be the bounded family of scalar columns in [(12.2.37)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-scalar-division-with-one-negative-slot) on the whole circle in $u$, so $R(u)Y(u)=1,\ |Y|\le K$ and $Y$ starts in slot $-1$. Our initial inverse is $Z=YL$. Thus $R Z=L,\ \|Z\|\le K$.

Put $E_j=\operatorname{span}\{u^k:|k|\le j\}$ in $L^2(\nu)$, $E_{-1}=0$, and let $\mathsf N$ be diagonal with eigenvalue $j$ on $E_j\ominus E_{j-1}$. The subspaces span the whole angular space by uniform density of trigonometric polynomials followed by $L^2$ density. Zero-dimensional summands cause no problem. All these operations extend by the identity in the other variables and commute with slot projection. In particular they preserve lower slot bounds. A bounded operator-valued Laurent polynomial in $u$ of degree at most $h$ has angular matrix bandwidth $h$ in this decomposition: it sends $E_j$ into $E_{j+h}$, and so does the adjoint in the opposite direction.

Take a fixed real smooth function $\chi$ on the real line, supported in $[-2,2]$, equal to one on $[-1,1]$, valued in $[0,1]$. For dyadic $N=2^j$ put

$$
D_N=\chi(\mathsf N/(2N))-\chi(\mathsf N/N),\qquad Z_N=D_N Z.
$$

 The angular support of $Z_N$ lies in $[N,4N]$. For a multiplier $B$ of bandwidth $h\le N/8$,

<a id="equation-arbitrary-angular-masses-on-uniformly-porous-supports-angular-bands-independent-of-the-slot"></a>

$$
\|[B,D_N]Z\|\le C(h/N)\|B\|
               \|\mathbf1_{[N/2,5N]}(\mathsf N) Z\| .
\tag{12.3.6}
$$

 The block support statement follows from the bandwidth. For the norm, conjugating $B$ by $e^{it\mathsf N}$ gives an operator trigonometric polynomial of degree $h$: apply first to finite matrix sections or decompose into the $2h+1$ bounded diagonals. Its derivative is bounded by $C h\|B\|$ by scalar Bernstein and dual testing. Fourier inversion of the fixed smooth cutoff gives [(12.3.6)](#equation-arbitrary-angular-masses-on-uniformly-porous-supports-angular-bands-independent-of-the-slot) by the finite first absolute moment of its Fourier transform. All norms of multiplication by $B$ in this assertion use only its essential bound on $E$.

<a id="part-arbitrary-angular-masses-on-uniformly-porous-the-low-part-of-the-row-applied-to-one-band"></a>

#### (ii) The low part of the row applied to one band

Fix a large numerical slot multiplier $A=64$ and a small $0<\tau<1/16$. All sums over $N$ below are dyadic starting at a sufficiently large fixed $N_0$ depending on the accuracy and the fixed parameters only. We claim

<a id="equation-arbitrary-angular-masses-on-uniformly-porous-supports-the-low-part-of-the-row"></a>

$$
\|P_{<AN}(R Z_N)\|
       \le C\tau\|\mathbf1_{[N/2,5N]}(\mathsf N)Z\|
                    +C K e^{-\alpha N}.
\tag{12.3.7}
$$

 Use a smooth cutoff $R_N$ in the original $w$-degree of $F$ through $d(AN+3)$ with support through $2d(AN+3)$. It has norm $\le C$, and the omitted multiplier starts in slot $AN+3$. The cutoff preserves the projected pairing with $Z_N$ and with $Z$. Since $D_N(R Z)=D_N L=0$, the left side equals the norm of $P_{<AN}[R_N,D_N]Z$. By [(12.3.1)](#equation-exponential-angular-degree-reduction-on-a-porous) and the last paragraph of that argument we can approximate $R_N$ on $E$ with error $\le C e^{-\alpha N}$ by a polynomial $B_N$ in $u$ of degree $\le\tau N$. This is uniform in $z,\xi$ on the boundary, and the operator norm there is bounded. The coefficients start in slot zero by interpolation. Apply [(12.3.6)](#equation-arbitrary-angular-masses-on-uniformly-porous-supports-angular-bands-independent-of-the-slot) to $B_N$, and use the ordinary norm bound for the two errors on replacing $R_N$. This proves [(12.3.7)](#equation-arbitrary-angular-masses-on-uniformly-porous-supports-the-low-part-of-the-row). Small commutators at all the scales here use the **polynomial bandwidth on the support**, with the cost of [(12.3.1)](#equation-exponential-angular-degree-reduction-on-a-porous) in its threshold.

<a id="part-arbitrary-angular-masses-on-uniformly-porous-bounded-approximate-inverses-at-the-band-scale"></a>

#### (iii) Bounded approximate inverses at the band scale

There are columns $S_N(u)$ starting in slot $-1$, of angular polynomial degree at most $N/8$ and bounded by $K+1$ on $E$, with

<a id="equation-arbitrary-angular-masses-on-uniformly-porous-supports-bounded-approximate-inverses-at-the-band"></a>

$$
\|P_{<AN}((1-R S_N) f)\|\le C_K\tau\|f\|
                     \quad(f\text{ starting in slot }-1).
\tag{12.3.8}
$$

 For this step take the normalized square of a Fejér kernel in the angular variable, of order $J=\lceil C_*N/\tau\rceil$. Its first absolute angular moment is bounded by $C/J$ by integrating the bound $C J(1+J|t|)^{-4}$. Let $S_N^0$ be its convolution with $Y$ on ordinary Haar measure in $u$. This Laurent polynomial of degree at most $2J$ has norm $\le K$ on the circle and the same lower slot bound. In the projected defect use $R_N$ in place of $R$ at both $u$ and the direction $v$ being averaged, since the products $Y(v)f(u)$ start in slot $-2$. The difference $\|R_N(u)-R_N(v)\|\le C_a A N\operatorname{dist}(u,v)$ for $u\in E$ follows by the root derivative, Bernstein and the cut separation. Thus the convolution defect costs $C_{K,a}AN/J$. The family $Y(v)$ consists of bounded analytic coefficients after the factor $\varphi^{-1}$ is removed, as in [(12.2.37)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-scalar-division-with-one-negative-slot), so the lower slot bounds in these mixed products hold. Apply [(12.3.1)](#equation-exponential-angular-degree-reduction-on-a-porous) to $S_N^0$ to obtain $S_N$ with exponentially small uniform error on $E$ and the indicated degree. Increase $N_0$ as needed for [(12.3.8)](#equation-arbitrary-angular-masses-on-uniformly-porous-supports-bounded-approximate-inverses-at-the-band). This construction uses the whole-circle inverse only in an unweighted angular convolution, independently of $\nu$.

<a id="part-arbitrary-angular-masses-on-uniformly-porous-cancellation-and-summation"></a>

#### (iv) Cancellation and summation

Set $Z_*=\chi(\mathsf N/N_0)Z$ and

<a id="equation-arbitrary-angular-masses-on-uniformly-porous-supports-cancellation-and-summation"></a>

$$
H_N= Z_N-\iota_R(S_N\wedge Z_N)
      =(1-R S_N)Z_N+S_N(R Z_N),\qquad
  G=Z_*+\sum_{N\ge N_0}H_N .
\tag{12.3.9}
$$

 The tensor products are scalar in the roots $\xi$. The sum of the $Z_N$ telescopes in $L^2$ to $Z-Z_*$. The arrays $S_N\wedge Z_N$ have angular support in $[7N/8,5N]$ by the bandwidth property, with squared norm sum at most $C_K$ by bounded overlap for the $D_N$. Thus their sum converges in $L^2$ and is bounded independently of $N_0,\tau$. Consequently $R G=L,\ \|G\|\le C_K$, with all terms starting in slot at least $-2$.

By [(12.3.7)](#equation-arbitrary-angular-masses-on-uniformly-porous-supports-the-low-part-of-the-row)–[(12.3.8)](#equation-arbitrary-angular-masses-on-uniformly-porous-supports-bounded-approximate-inverses-at-the-band),

<a id="equation-arbitrary-angular-masses-on-uniformly-porous-supports-cancellation-and-summation-2"></a>

$$
\|P_{<AN}H_N\|\le C_K\tau
       \|\mathbf1_{[N/2,5N]}(\mathsf N)Z\|+C_K e^{-\alpha N}.
\tag{12.3.10}
$$

 For the term $S_N(R Z_N)$ here, the projection on $R Z_N$ must be through slot $AN$ **inclusive** because of the possible negative slot in $S_N$. Use [(12.3.7)](#equation-arbitrary-angular-masses-on-uniformly-porous-supports-the-low-part-of-the-row) with $P_{<AN+1}$, valid with the same $R_N$ since $Z$ starts at $-1$. To sum the left sides as vectors, replace $R$ by $B_N$ in the projected first expression for $H_N$ in [(12.3.9)](#equation-arbitrary-angular-masses-on-uniformly-porous-supports-cancellation-and-summation). The error is at most $C_K e^{-\alpha N}$, using the $-2$ lower bound for the wedge and the cutoff. The remaining projected terms have angular support in $[N/2,6N]$ and thus bounded overlap. Therefore

<a id="equation-arbitrary-angular-masses-on-uniformly-porous-supports-cancellation-and-summation-3"></a>

$$
\left\|\sum_{N\ge N_0}P_{<AN}H_N\right\|
             \le C_K\tau+C_K\sum_{N\ge N_0}e^{-\alpha N}.
\tag{12.3.11}
$$

 Here and below the positive exponent can decrease between estimates, but depends only on the fixed parameters and $\tau$. No square sum over an unrestricted collection of near-projections is used.

<a id="part-arbitrary-angular-masses-on-uniformly-porous-transfer-of-the-kept-terms-to-the-physical-space"></a>

#### (v) Transfer of the kept terms to the physical space

We approximate the vectors $P_{\ge AN}H_N$ in the physical closure $\mathcal H$. In [(12.3.9)](#equation-arbitrary-angular-masses-on-uniformly-porous-supports-cancellation-and-summation) both $Z_N$ and the arrays $S_N\wedge Z_N$ have Laurent polynomial degree $\le5N$ in the angular variable. This is an assertion about membership on $E$. A polynomial representative may have very large coefficients, which the following argument does not estimate. In the root basis write such an array as $\sum_{r<d}\xi^r U_r(z,u)$. Each $U_r$ has a Laurent representation as indicated with coefficients starting in slot at least $-2$; choose a fixed linear right inverse for the finite-dimensional restriction map if the representation is not unique.

For a positive conversion multiply $U_r$ by $u^{5N}$ and replace $\xi^r u^{-5N}$ by $w^r$ times a positive polynomial of degree $\le N$ approximating $u^{-5N-r/d}$ on $E$. For a negative conversion multiply $U_r$ by $u^{-5N}$ and replace $\xi^r u^{5N}$ by $w^r$ times a polynomial in negative powers from $-N$ to $-2$ approximating $u^{5N-r/d}$. Both approximations have errors $\le C e^{-\alpha N}$ by [(12.3.1)](#equation-exponential-angular-degree-reduction-on-a-porous) and its substitution rule, uniformly in $r,d$. They cost at most this error times the **original norm of the array**, by orthogonality of the roots for every $z,u$ and the unimodular factors. We have not used the sum of the norms of the Laurent coefficients.

Use the positive conversion for $Z_N$ and for the wedge against a smooth cutoff retaining the powers of $F$ through $12dN$, supported through $24dN$. Use the negative conversion for the wedge against the remainder divisible by $w^{12dN}$. Then project to slots $\ge AN$. In the positive part the integer angular degree in [(12.2.35)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-fixed-coordinates-on-the-roots) is at most $11N+24N+1\le AN$, including a carry. In the negative part the monomials have the form $w^s y^j u^{-k}=w^s y^{j-k}\varphi^k$ with $j\ge12N$, $2\le k\le11N$, $0\le s<d$. Thus two negative slots are harmless. Use polynomial approximation on the remainder preserving the factor first if necessary. Hence the approximants are physical and the total error is bounded by $C_K\sum e^{-\alpha N}$. Their sum converges in the closed physical space by [(12.3.9)](#equation-arbitrary-angular-masses-on-uniformly-porous-supports-cancellation-and-summation), [(12.3.11)](#equation-arbitrary-angular-masses-on-uniformly-porous-supports-cancellation-and-summation-3) and absolute summability of the errors.

For $Z_*$ alone use the negative conversion with $N_0$ in place of $N$ and then multiply by $y^M$ with $M=12N_0$, making the result physical. Multiply the other approximants by the same factor. Combining the estimates, for any prescribed $\beta>0$ we may first choose $\tau$ small and then $N_0$ large to get

<a id="equation-arbitrary-angular-masses-on-uniformly-porous-supports-transfer-of-the-kept-terms-to"></a>

$$
\operatorname{dist}(y^M G,\mathcal H^m)<\beta,\qquad
            \|G\|\le C_K,\qquad R G=L .
\tag{12.3.12}
$$

 This is [(12.2.40)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-physical-approximation-of-the-low-slots) at $T=\infty$, with a possibly different common bound. The distance is in the ambient norm, and physicality of $y^M L$ is not assumed here.

Finally apply the phase approximation in [Proposition 12.2.9(iv)](#part-arbitrarily-many-roots-over-porous-doubling-paying-for-all-the-missing-powers) of Branched porous directions to $u^{r/d}$ with a fixed finite list of negative coefficients. This requires only a gap in $E$, and [(12.3.12)](#equation-arbitrary-angular-masses-on-uniformly-porous-supports-transfer-of-the-kept-terms-to) supplies the requisite approximation for each normalized $L_k$ there with the same $M$. There is no high-slot remainder at zero width. This yields [(12.2.41)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-paying-for-all-the-missing-powers). The positive-ratio power identity at $d,dN$, and the bounded scalar multipliers in [(12.2.43)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-paying-for-all-the-missing-powers-3), give [(12.2.42)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-paying-for-all-the-missing-powers-2) and [(12.3.5)](#equation-arbitrary-angular-masses-on-uniformly-porous-supports) exactly as in that argument. The coefficient estimates of [(12.2.43)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-paying-for-all-the-missing-powers-3) use only equal masses on the roots over each direction. No estimate on mass ratios between directions has entered.

The use of [(12.3.1)](#equation-exponential-angular-degree-reduction-on-a-porous) in [(12.3.7)](#equation-arbitrary-angular-masses-on-uniformly-porous-supports-the-low-part-of-the-row) and [(12.3.10)](#equation-arbitrary-angular-masses-on-uniformly-porous-supports-cancellation-and-summation-2) is on $E$ itself. A positive Poisson smoothing generally has full support and cannot be inserted into those arguments. The result also does not cover an arbitrary sequence of supports whose porosity constants tend to zero.

<a id="proposition-quantitative-localized-labels-on-porous-supports"></a>

### Proposition 12.3.3. Quantitative localized labels on porous supports

This proof gives simultaneous control on the support and away from it, at an adjustable cost. It uses the extremal interpolation nodes of [Proposition 12.3.1](#proposition-exponential-angular-degree-reduction-on-a-porous-support) on a rescaled **local** interval, and an angular polynomial factor to control the extension. The estimate will allow arbitrary angular masses under common Poisson smoothing.

All circle distances in this argument use radians. Let $E$ be a compact $a$-porous set as in [Proposition 12.2.7](#proposition-positive-frequency-labels-on-porous-sets). Let $I\subset E$ be a nonempty compact cell of diameter $\le1/N$ and separated from its complement in $E$ by $\ge b/N$, where $0<b<1$. We require that $I$ consist of all points of $E$ between the two ends of $I$ in its short arc. This holds for the chain partitions in [Proposition 12.2.7(iii)](#part-positive-frequency-labels-on-porous-sets-a-hierarchy-and-its-weighted-estimate) of Porous labels, since a point of $E$ between the two ends can join the chain. Fix $v_I\in I$.

For $c>0$, there are $K_0\ge1,\ C>0,\ \alpha,\beta>0$ depending only on $a,b,c$ such that for integers $K_0\le K\le N/16$ there is an analytic polynomial $L_I$ with powers only from 2 through $\lfloor c N\rfloor$, satisfying

<a id="equation-quantitative-localized-labels-on-porous-supports"></a>

$$
\begin{aligned}
  |L_I(u)-\mathbf1_I(u)| &\le C e^{-\alpha K^\beta} k_I(u)
                                             &&(u\in E),\\
  |L_I(u)|+N^{-1}|L_I'(u)| &\le C e^{C K} k_I(u)
                                             &&(u\in\mathbb T),\\
          k_I(u)&=(1+N\operatorname{dist}(u,v_I))^{-3}.
 \end{aligned}
\tag{12.3.13}
$$

 We may shrink $c$ to at most one. The conjugate polynomials give the corresponding assertion for negative powers with the first two powers excluded.

<a id="part-quantitative-localized-labels-on-porous-supports-local-coordinates-and-the-interpolation-contour"></a>

#### (i) Local coordinates and the interpolation contour

Rotate $v_I$ to 1. Put $R=K/N$, $x=\sin\theta/R$ in the arc $|\theta|\le\arcsin R$. Take the compact real set

$$
S=\{x:\ e^{i\theta}\in E,\ |\theta|\le\arcsin R\}
                                          \ \cup\ [1/2,1] .
$$

 It is in $[-1,1]$. The extra interval will bound the size of polynomials away from $S$. The cell lies in $[-1/K,1/K]$. For all large $K$ it has a surrounding rectangle $\Gamma$ with real sides at the two extremal real coordinates enlarged outwards by $b/(4K)$ and with imaginary heights $\pm b/(4K)$. Its distance to $S$ is $\ge c_b/K$, and its interior contains precisely the cell among the points of $S$. This uses the angular separation and $\cos\theta\ge 1/2$ on the arc. Also in every interval $[s,2s]$, $0<s\le1/8$, there is a subinterval of length $\ge a_1 s$ at distance $\ge a_1 s$ from $S$, with $a_1>0$ depending only on $a$. Pull the interval to the arc, apply porosity, and use the middle half of the hole and the derivative bounds.

Let $n=\lfloor\gamma K\rfloor$, with an arbitrarily small **fixed** $\gamma>0$ chosen later, and let $P$ be the monic polynomial at $n$ extremal Vandermonde nodes of $S$. The real-set version of [(12.3.2)](#equation-exponential-angular-degree-reduction-on-a-porous-a-direct-estimate-using-extremal-nodes), with the same proof since the diameter is at most two and the support lies in the unit disk, gives

<a id="equation-quantitative-localized-labels-on-porous-supports-local-coordinates-and-the-interpolation-contour"></a>

$$
g(z):=\frac1n\log\frac{|P(z)|}{\|P\|_S}
       \ \ge\ \frac1n\log\frac{\operatorname{dist}(z,S)}{2n}
                    +\frac{n-1}{n}\log^+|z| .
\tag{12.3.14}
$$

 We claim that for some $c_1>0,\ 0<\beta<1$, for all sufficiently large $K$ depending also on $\gamma$,

<a id="equation-quantitative-localized-labels-on-porous-supports-local-coordinates-and-the-interpolation-contour-2"></a>

$$
\min_\Gamma g\ge c_1 K^{\beta-1}.
\tag{12.3.15}
$$

<a id="part-quantitative-localized-labels-on-porous-supports-growth-from-the-gaps-at-successive-scales"></a>

#### (ii) Growth from the gaps at successive scales

Choose a small fixed $d_0=d_0(a,b)>0$, put $y_0=d_0/K$ and $G=g+n^{-1}\log(2n/y_0)$. This function is nonnegative harmonic in the open region of distance $>y_0$ from $S$, by [(12.3.14)](#equation-quantitative-localized-labels-on-porous-supports-local-coordinates-and-the-interpolation-contour). In particular it is nonnegative on the line at height $y_0$, and on the upper half-plane above it. For each dyadic $s=2^{-j}\in[1/K,1/8]$ choose the subinterval $J_s\subset[s,2s]$ just described. On $J_s+i y_0$,

<a id="equation-quantitative-localized-labels-on-porous-supports-growth-from-the-gaps-at-successive"></a>

$$
G(t+i y_0)\ge c_2 G(i s).
\tag{12.3.16}
$$

 Indeed join $i s$ to $t+i s$ and then to $t+i y_0$. The path has length at most $3s$ and stays at distance $\ge a_1 s$ from $S$. Choose $d_0<a_1/8$, and use a bounded chain of disks of radius comparable to $a_1 s$ and Harnack's inequality. Also $G(i/8)\ge c_3>0$ by a fixed chain to $2i$ using [(12.3.14)](#equation-quantitative-localized-labels-on-porous-supports-local-coordinates-and-the-interpolation-contour).

The Poisson integral of the nonnegative boundary data on the line $y_0$ is a lower bound for $G$ above that line. This follows from the disk mean inequality and Fatou after a conformal map of the disk to that half-plane. At $i y,\ 1/K\le y\le1/16$, each disjoint $J_s$, $s\ge2y$, carries Poisson density at least $c_4 y/s^2$ relative to Lebesgue measure. Consequently

<a id="equation-quantitative-localized-labels-on-porous-supports-growth-from-the-gaps-at-successive-2"></a>

$$
G(i y)/y\ \ge\ c_5
                   \sum_{2y\le s\le1/8,\ s\ {\rm dyadic}} G(i s)/s .
\tag{12.3.17}
$$

 For dyadic $y$ this gives geometric growth of the partial sums: if $A_j=2^jG(i2^{-j})$, then $A_3\ge8c_3$ and $A_j\ge c_5\sum_{l=3}^{j-1}A_l$ for $4\le j\le\lfloor\log_2 K\rfloor$. Decrease $c_5$ to be $<1$. With $\beta=\log_2(1+c_5)>0$ the last dyadic height gives $G(i\,2^{-\lfloor\log_2 K\rfloor})\ge c_6 K^{\beta-1}$. A bounded Harnack chain at distance $\ge c_b'/K$ from $S$ connects that point to each point of the rectangle: reach its upper side first, use either vertical side for the crossing, then its lower side if needed. Fix $d_0$ small enough for all these chains. Finally $n^{-1}\log(2n/y_0)=O_\gamma((\log K)/K)$, negligible against $K^{\beta-1}$. This proves [(12.3.15)](#equation-quantitative-localized-labels-on-porous-supports-local-coordinates-and-the-interpolation-contour-2).

<a id="part-quantitative-localized-labels-on-porous-supports-the-window-and-the-interpolation-polynomial"></a>

#### (iii) The window and the interpolation polynomial

Take a fixed $A>100$, $L=\lceil A/R\rceil$ and $m=\lfloor c K/(8(A+1))\rfloor$, and put

$$
D_L(u)=L^{-1}\sum_{j=0}^{L-1}u^j,\qquad
       W(u)=u^{n+2}D_L(u)^m .
$$

 For complex $x$ on and inside $\Gamma$ use the analytic branch $u(x)=\exp(i\arcsin(Rx))$ near 1. There $|\arcsin(Rx)|\le C_b/N$, so $D_L(u(x))=1+O_b(A/K)$. For $K$ large the function $f(x)=1/W(u(x))$ is analytic and bounded there by a constant independent of $K,N$, since $m=O(K)$ and $n=O(K)$. Prescribe $f$ at the nodes inside $\Gamma$ and 0 at the nodes outside. The interpolation polynomial $p$ has degree $<n$. The Cauchy interpolation formula, integrating over $\Gamma$ alone with its positive orientation, gives

<a id="equation-quantitative-localized-labels-on-porous-supports-the-window-and-the-interpolation-polynomial"></a>

$$
\max_{x\in S}|p(x)-\mathbf1_{\mathrm{int}\,\Gamma}(x) f(x)|
                      \le C e^{-c_7 K^\beta}.
\tag{12.3.18}
$$

 The expression with $f$ is defined as zero outside the rectangle. In fact the residues at all inside nodes give the negative of the interpolation sum for the integrand $P(x)f(\zeta)/(P(\zeta)(\zeta-x))$, and the residue at $x$ when inside is $f(x)$. Use [(12.3.15)](#equation-quantitative-localized-labels-on-porous-supports-local-coordinates-and-the-interpolation-contour-2) and the bounded ratio of perimeter to distance from $S$ to conclude [(12.3.18)](#equation-quantitative-localized-labels-on-porous-supports-the-window-and-the-interpolation-polynomial). Thus $\|p\|_{[1/2,1]}\le C$, and

<a id="equation-quantitative-localized-labels-on-porous-supports-the-window-and-the-interpolation-polynomial-2"></a>

$$
|p(x)|\le C[C_0(1+|x|)]^n\quad(x\in\mathbb R)
\tag{12.3.19}
$$

 with an absolute $C_0$. For example interpolate at $n$ equally spaced points of $[1/2,1]$. The product of spacings in the denominator of the $j$-th term, $0\le j<n$, is $(2(n-1))^{1-n}j!(n-1-j)!$. Sum these bounds and use the elementary factorial estimate. The prefactor may depend on the bound on $f$, but the exponential base does not.

On $u=e^{i\theta}$ define

$$
L_I(u)= W(u)\,p(\sin\theta/R).
$$

 Here the last argument is the Laurent polynomial $(u-u^{-1})/(2iR)$. The shift by $n+2$ ensures minimum power at least 2; the maximum is at most $2n+2+m(L-1)\le cN$ for sufficiently small $\gamma$ and large $K$. On $|\theta|\le\arcsin R$, [(12.3.18)](#equation-quantitative-localized-labels-on-porous-supports-the-window-and-the-interpolation-polynomial) bounds the error on the support by $C e^{-c_7 K^\beta}$, since $|W|\le1$. On this arc $1+N|\theta|\le1+2K$; absorb its third power by decreasing the exponent constant. On the whole arc [(12.3.19)](#equation-quantitative-localized-labels-on-porous-supports-the-window-and-the-interpolation-polynomial-2) gives the desired exponential size estimate after the same polynomial factor is included.

If $\arcsin R\le|\theta|\le\pi$, set $t=|\theta|/R\ge1$. Then $|D_L(u)|\le\pi/(A t)$ by the geometric sum, and $|\sin\theta/R|\le t$. Hence

$$
|L_I(u)|\le C (\pi/A)^m(2C_0)^n\, t^{n-m}.
$$

 Choose $\gamma$ so small in terms of $a,b,c,A,C_0$ that $m-n\ge4$ and the two exponential factors give $\le e^{-c_8 K}$ for large $K$. Since $1+N|\theta|=1+K t$, this proves the remaining function bounds. To treat the angular derivative, convolve $L_I$ with the derivative of a smooth Fourier cutoff retaining all modes through $N$, supported through $2N$. Its absolute kernel is bounded by $C N^2(1+N|\theta|)^{-6}$ by six summations by parts. The ratio of $k_I$ at two angles is at most $(1+N\operatorname{dist})^3$. Integrating gives the claimed derivative estimate, finishing [(12.3.13)](#equation-quantitative-localized-labels-on-porous-supports). Rotations change only coefficient phases.

<a id="part-quantitative-localized-labels-on-porous-supports-the-mass-free-estimate"></a>

#### (iv) The mass-free estimate

For a whole partition at scale $N$ with separated cells as above one has $\sum_I k_I(u)\le C_b$ by spacing. Let $v$ have **any** probability law on $E$, and $u\mid v$ Poisson at $(1-\eta)v$, including $u=v$ at width zero. For arbitrary Hilbert space labels $x_I$, [(12.3.13)](#equation-quantitative-localized-labels-on-porous-supports) gives

<a id="equation-quantitative-localized-labels-on-porous-supports-the-mass-free-estimate"></a>

$$
\left\|\sum_I(L_I(u)-\mathbf1_I(v))x_I\right\|_{L^2(v,u)}
 \le C\left(e^{-\alpha K^\beta}
            +e^{C K}\sqrt{N\eta}\right)\max_I\|x_I\| .
\tag{12.3.20}
$$

 Use the first line of [(12.3.13)](#equation-quantitative-localized-labels-on-porous-supports) at $v$. The change from $v$ to $u$ is bounded by $C e^{CK}\min(1,N\operatorname{dist}(u,v))$ times the maximum, by the second line and summation. The squared minimum has Poisson integral at most $C N\eta$ by splitting the distance integral at $1/N$. This proves [(12.3.20)](#equation-quantitative-localized-labels-on-porous-supports-the-mass-free-estimate), including for the conjugate polynomials. Unlike an estimate requiring the weighted square sum of the labels, it does not deteriorate on cells with tiny masses.

<a id="proposition-arbitrary-masses-and-every-common-poisson-width-on-porous-supports"></a>

### Proposition 12.3.4. Arbitrary masses and every common Poisson width on porous supports

This argument strengthens [(12.2.34)](#equation-arbitrarily-many-roots-over-porous-doubling-directions). It uses [Proposition 12.3.3](#proposition-quantitative-localized-labels-on-porous-supports) in place of the doubling estimates. It is a second proof of the zero-width result [(12.3.5)](#equation-arbitrary-angular-masses-on-uniformly-porous-supports) with different estimates.

Let $m$ be fixed and $F$ a row in the bidisk algebra with $\delta\le |F|\le1$ on the **whole closed bidisk**. Fix $a>0$. Choose independent Haar $z$ and $v$ with **arbitrary probability law** $\nu$ supported on any compact $a$-porous subset $E$ of the circle. Conditional on $v$, let $u$ have Poisson law at $(1-\eta)v$ for $0<\eta\le1$, and $u=v$ for $\eta=0$, independently of $z$. Finally choose uniformly among the roots of $w^d=\varphi(z)u$, where $d\ge1$ is arbitrary and $\varphi$ is any disk inner function. For the law $\mu$ of $(z,w)$,

<a id="equation-arbitrary-masses-and-every-common-poisson-width"></a>

$$
\boxed{\quad b_{C_\epsilon}(F,\mu)\le\epsilon,\qquad
                   C_\epsilon=C(m,\delta,a,\epsilon).\quad}
\tag{12.3.21}
$$

 As in [(12.2.34)](#equation-arbitrarily-many-roots-over-porous-doubling-directions), the conditional moments put $\mu$ in $\mathcal P_z$. No supporting cell must have a prescribed amount of mass, relative or absolute. Take $E=\operatorname{supp}\nu$ if necessary, which preserves the hole condition. We use the notation and proofs of [(12.2.35)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-fixed-coordinates-on-the-roots)–[(12.2.43)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-paying-for-all-the-missing-powers-3), including the convention for a constant inner motion. Here are the complete changes in the approximation argument.

<a id="part-arbitrary-masses-and-every-common-poisson-angular-scales-and-errors"></a>

#### (i) Angular scales and errors

Use the chain partitions in [Proposition 12.2.7(iii)](#part-positive-frequency-labels-on-porous-sets-a-hierarchy-and-its-weighted-estimate). At level $p\ge1$ the cells meet the hypotheses of [(12.3.13)](#equation-quantitative-localized-labels-on-porous-supports) for $N=2^p,\ b=a/16$. On a short arc the points of any chain component are consecutive in the angular order: an intervening point can be joined to the chain, and the two external holes confine it to that arc. The only place the estimates for doubling masses had been used in [(12.2.34)](#equation-arbitrarily-many-roots-over-porous-doubling-directions) was the approximation of labels on the deep levels. The orthogonal martingale identities and [(12.2.39)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-scalar-division-with-one-negative-slot-3) are unchanged. In particular $\sum e_p^2\le K_{\rm inv}^2$, with $K_{\rm inv}$ the common bound in [(12.2.37)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-scalar-division-with-one-negative-slot); we reserve $K_p$ below for the adjustable parameter in [(12.3.13)](#equation-quantitative-localized-labels-on-porous-supports).

For the low slot range $n<T$, with $T=2^J\ge4$ at positive width and $T=\infty$ at zero width, fix $q\ge1$ as in [Proposition 12.2.9(iii)](#part-arbitrarily-many-roots-over-porous-doubling-physical-approximation-of-the-low-slots) of Branched porous directions. Retain $p\ge p_0$ on blocks $2^t\le n<2^{t+1}$ for which $t+q\ge p$, and omit these deep levels on $-2\le n<1$. Keep the earlier levels and the root on all blocks. The total error for omitted terms is $C(2^{-q}+2^{-p_0})$ by the shifted square sums of [(12.2.39)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-scalar-division-with-one-negative-slot-3). The replacement of $R(v)$ by $R(u)$ in each retained initial part costs $C\sqrt{T\eta}$ in all, using [(12.2.31)](#equation-quadratic-approximation-on-porous-doubling-directions-an-ambient-inverse) times $L$ and [(12.2.39)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-scalar-division-with-one-negative-slot-3). This is zero at $T=\infty,\eta=0$. The early labels and the fractional phase replacement by $b_I^{-r/d}$ at deep levels have the bounds given in [Proposition 12.2.9(iii)](#part-arbitrarily-many-roots-over-porous-doubling-physical-approximation-of-the-low-slots) there; neither estimate requires doubling.

Use [(12.3.20)](#equation-quantitative-localized-labels-on-porous-supports-the-mass-free-estimate) with $c=2^{-q-3}$, obtaining constants $K_0,\alpha,\beta,C$ depending on $a,q$. For positive width let $P=J+q$, and take, for $p_0\le p\le P$,

<a id="equation-arbitrary-masses-and-every-common-poisson-width-angular-scales-and-errors"></a>

$$
K_p=\min\left(\lfloor 2^p/16\rfloor,\
               K_*+\lfloor\sigma(P-p)\rfloor\right)
\tag{12.3.22}
$$

 where $\sigma>0$ is fixed with $C\sigma<(\log 2)/4$, and $K_*\ge K_0$ is an integer. Enlarge $p_0\ge q+4$ so $\lfloor 2^{p_0}/16\rfloor\ge K_0$. A level $P$ retained on no blocks may be ignored. At width zero put $K_p=\lfloor 2^p/16\rfloor$ for all deep levels. In either case

<a id="equation-arbitrary-masses-and-every-common-poisson-width-angular-scales-and-errors-2"></a>

$$
\begin{aligned}
 \sum_{p\ {\rm deep}} e^{-\alpha K_p^\beta}
  &\le \sum_{p\ge p_0}e^{-\alpha\lfloor 2^p/16\rfloor^\beta}
         +\sum_{l\ge0}e^{-\alpha(K_*+\lfloor\sigma l\rfloor)^\beta},\\
 \sum_{p\ {\rm deep}} e^{C K_p}\sqrt{\eta 2^p}
  &\le C_q e^{C K_*}\sqrt{\eta T}\qquad (\eta>0).
 \end{aligned}
\tag{12.3.23}
$$

 The two series on the first line converge with tails tending to zero. For the second use $2^P=2^q T$ and the geometric series with ratio $e^{C\sigma}/\sqrt2<1$. At zero width the second sum is zero. In particular the errors in [(12.3.20)](#equation-quantitative-localized-labels-on-porous-supports-the-mass-free-estimate) can be **summed in norm over all levels**, even for the maximum of the Hilbert label sizes.

<a id="part-arbitrary-masses-and-every-common-poisson-using-a-single-conversion-on-each-level"></a>

#### (ii) Using a single conversion on each level

For each deep $p$ the retained slots are precisely $2^{p-q}\le n<T$ when nonempty. Use **one** positive and one negative polynomial conversion on that entire interval. Take $J_p=2^{p-q-3}$ and split the original $F$ at $dJ_p$ in the $w$-degree, retaining powers through $dJ_p$, supported through $2dJ_p$. These two pieces have uniform bounds. Use the positive labels against the low piece and the standalone array, the conjugate labels against the remainder. Project after the products to the entire retained interval. The integer angular degree of positive terms in [(12.2.35)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-fixed-coordinates-on-the-roots) is at most $3J_p+1\le 2^{p-q}$; the negative terms have the factor $y^j u^{-k}=y^{j-k}\varphi^k$ with $2\le k\le J_p\le j$. Thus the projected terms are physical despite the two possible negative slots in the scalarized arrays.

At fixed $z$ the Hilbert norms of the coefficients over the root residues and array indices are bounded by $C(\sum_r|\ell_r(z)|^2)^{1/2}$ for every label, as in [(12.2.40)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-physical-approximation-of-the-low-slots). The phase factors $b_I^{-r/d}$ have modulus one. By the root basis isometry the estimate [(12.3.20)](#equation-quantitative-localized-labels-on-porous-supports-the-mass-free-estimate) applies before the uniformly bounded multiplications and projection. Integrate in $z$ to get the errors in [(12.3.23)](#equation-arbitrary-masses-and-every-common-poisson-width-angular-scales-and-errors-2), times a fixed constant, with no factor from the number of blocks or the dimension $d$. Using a different label for every slot block with these estimates would not justify that summation.

For completeness the deep phase replacement itself has total cost $\le C(2^{-p_0}+\sqrt{\eta(P+1)})$ at positive width by Cauchy–Schwarz on $e_p$, and $\le C2^{-p_0}$ at zero width. Since $\eta(P+1)\le C_q\eta T$, it fits the same choices. The root and the finitely many early levels are handled exactly as in [(12.2.40)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-physical-approximation-of-the-low-slots), approximating their angular labels times the negative fractional phases by fixed negative powers starting at $-2$. The number of levels and cells, and their derivative bounds, are fixed before imposing the smallness condition on $\eta T$.

Thus for a prescribed accuracy in [(12.2.40)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-physical-approximation-of-the-low-slots), choose $q$ large, then $\sigma$ small as above, $p_0,K_*$ large, and the early approximations and their common shift $M$. Last take $\kappa>0$ small so that all the terms involving $T\eta\le\kappa$ are within the required tolerance. At zero width use the convergent orthogonal block expansion with the same choices and [(12.3.23)](#equation-arbitrary-masses-and-every-common-poisson-width-angular-scales-and-errors-2). This proves [(12.2.40)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-physical-approximation-of-the-low-slots) with constants independent of mass ratios. The proof of [(12.2.41)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-paying-for-all-the-missing-powers)–[(12.2.43)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-paying-for-all-the-missing-powers-3) now gives [(12.3.21)](#equation-arbitrary-masses-and-every-common-poisson-width). In particular [(12.2.36)](#equation-arbitrarily-many-roots-over-porous-doubling-directions-fixed-coordinates-on-the-roots-2) corrects the entire high-slot residual at positive small width only after the target itself has become physical. For $\eta>\kappa/8$ ordinary product division suffices.

<a id="part-arbitrary-masses-and-every-common-poisson-what-the-conclusion-covers"></a>

#### (iii) What the conclusion covers

This is uniform in the support, number of points, angular masses, common Poisson width, motion and number of roots at fixed porosity. The width is common to the direction law in this proof. The transfer [(11.4.2)](semigroup-curves-and-concentrated-measures.md#equation-concentrated-densities-on-the-numerical-semigroup-curves-a-finite-two-space-estimate-2) applies to positive polynomial densities under its derivative hypothesis and one-sided domination by a fixed multiple of these weights, with a rescaled tolerance and budget. This gives cases of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) outside a uniform tail condition on the cell masses. General measures in $\mathcal P_z$ need not admit this description, and [(12.3.21)](#equation-arbitrary-masses-and-every-common-poisson-width) alone does not imply $B_z=0$.

<a id="proposition-simultaneous-approximation-on-porous-directions-and-product-haar-measure"></a>

### Proposition 12.3.5. Simultaneous approximation on porous directions and product Haar measure

This extends [§12.1](#section-division-on-a-porous-support). We use its hypotheses, including the three inputs in [§12.1(i)](#subsection-division-on-a-porous-support-three-auxiliary-estimates). We retain the parent bidisk gap throughout.

<a id="part-simultaneous-approximation-on-porous-directions-and-statement-and-notation"></a>

#### (i) Statement and notation

With $F\in A(\mathbb D^2)^{1\times m}$, $\delta\le |F|\le1$ on the closed bidisk, let $\sigma$ be the angular law in [§12.1](#section-division-on-a-porous-support). This is any probability on an $a$-porous $E\subset\mathbb T$, followed by Poisson smoothing at common width $0\le\eta\le1$, including no smoothing at zero. With $z$ Haar and $w$ uniform among $w^d=\varphi(z)u$, write $\mu_\sigma$ for the measure obtained when $u$ has law $\sigma$, independent of $z$. Write $m_0$ for normalized circle Haar measure and $\mu_0=\mu_{m_0}$ for product Haar measure. For every $\epsilon>0$ there is $K=K(\delta,m,a,\epsilon)$ such that one and the same algebra column satisfies

<a id="equation-simultaneous-approximation-on-porous-directions-and-product-statement-and-notation"></a>

$$
\|G\|_{L^2(\mu_0+\mu_\sigma)}\le K,\qquad
   \|1-FG\|_{L^2(\mu_0+\mu_\sigma)}\le\epsilon .
\tag{12.3.24}
$$

 Thus one can allow arbitrary mixtures of the porous law and a background with density bounded by a fixed constant relative to product Haar, with the budget depending also on that constant. The average of the two measures is in $\mathcal P_z$. Neither [(12.3.24)](#equation-simultaneous-approximation-on-porous-directions-and-product-statement-and-notation) nor the domination assertion is a formal consequence of solving the problems separately. If $\varphi$ is constant, the law is a product with an arbitrary probability in $w$. For the particular sum here there is Haar background. The product case follows also from the argument at the end of [Proposition 12.3.5(vi)](#part-simultaneous-approximation-on-porous-directions-and-removing-the-shift-and-covering-the-product-case) below.

Assume henceforth that $\varphi$ is nonconstant. Use the variables and slot projections of [§12.1](#section-division-on-a-porous-support). For each fixed $u$, write $|f|_u$ for the norm in $z$ and the uniform roots, including any component indices. Define

$$
\|f\|_{[s]}=\left(\int |f|_u^s\,dm_0(u)\right)^{1/s},
        \qquad
       \|f\|_\sigma^2=\int |f|_u^2\,d\sigma(u).
$$

 Use the basis $w^r,\ 0\le r<d$, on the roots. It is orthonormal at every fixed $z,u$. The change from $\xi^r$ is a phase $u^{r/d}$, so the slots in each coefficient are unchanged. In this basis [(12.1.11)](#equation-division-on-a-porous-support-which-coefficients-come-from-the-bidisk) permits precisely the angular polynomials of degree $0,\ldots,n$ in slot $n$. A slot projection contracts every norm just defined. We use the closure for the sum of the measures, so when $\eta=0$ the trace on $E$ has to be controlled by the very same polynomials as on Haar.

<a id="part-simultaneous-approximation-on-porous-directions-and-a-bounded-polynomial-concentrating-near-the-porous-set"></a>

#### (ii) A bounded polynomial concentrating near the porous set

There are $b>0$ and $C<\infty$ depending only on $a$, and for all integers $N\ge 2$ analytic polynomials $\psi_N$ of degree at most $\lfloor N/4\rfloor$, such that

<a id="equation-simultaneous-approximation-on-porous-directions-and-product-a-bounded-polynomial-concentrating-near-the"></a>

$$
\|\psi_N\|_\infty\le1,\qquad
   \|\psi_N\|_{L^4(m_0)}\le C N^{-b},\qquad
   \|1-\psi_N\|_{L^2(\sigma)}\le C N^{-b}\quad(\eta N\le1).
\tag{12.3.25}
$$

 Indeed $m_0(E_s)\le C s^\lambda$ for $0<s\le1$, where $E_s$ denotes the $s$-neighborhood, for some $\lambda>0$. Start with a fixed finite cover by arcs of lengths at most 1, subdivide each into $B$ equal subarcs with $B>4/a$, and retain only those meeting $E$. At least one is lost at each step, including its endpoints. Enlarging the cells of length comparable to $s$ by $s$ proves the estimate.

Take $s=N^{-1/2}$, $H=N^{\lambda/8}$ and an analytic function $g$ with real part the Poisson extension of $1_{E_s}$ and real value at zero. Then $\|g\|_{H^2}\le 2m_0(E_s)^{1/2}$. The function $\psi=Hg/(1+Hg)$ is bounded by 1, has $\|\psi\|_2\le C N^{-\lambda/8}$, and $|1-\psi|\le 1/H$ almost everywhere on $E_s$. Take its Fejér mean of order $\lfloor N/4\rfloor$. It is bounded by 1, its fourth power has integral at most $\|\psi\|_2^2$, and on $E_{s/2}$ its difference from 1 is at most $H^{-1}+C/(Ns)$ by the Fejér kernel tail. The Poisson law gives $\sigma(\mathbb T\setminus E_{s/2})\le C\eta/s$, which also holds at zero width. This proves [(12.3.25)](#equation-simultaneous-approximation-on-porous-directions-and-product-a-bounded-polynomial-concentrating-near-the), for example with $b=\min(\lambda/16,1/4)$.

<a id="part-simultaneous-approximation-on-porous-directions-and-a-product-solution-that-is-small-in-the-other-norm"></a>

#### (iii) A product solution that is small in the other norm

Let $h=\sum_{r<d} w^r\ell_r(z)$ with $\ell_r\in H^2_z,\ \sum_r\|\ell_r\|_2^2\le1$, so that $|h|_u\le1$ for every $u$. There is a product Hardy solution $FY=h$ with

<a id="equation-simultaneous-approximation-on-porous-directions-and-product-a-product-solution-that-is-small"></a>

$$
\|Y\|_{[s]}\le C_{m,\delta,s}
                                   \quad(2\le s<\infty).
\tag{12.3.26}
$$

 Use the specific formula of [Lemma 12.1.2](#lemma-product-hardy-division), $Y=H_z h+D P^w_{<0}(B h)$. At fixed $z$, writing in the $w^r$ basis, projection on negative $w$-indices is exactly the negative Riesz projection in $u$ on every coefficient. Indeed $w^{jd+r}=w^r\varphi(z)^ju^j$ with $j\in\mathbb Z$. The other factors act pointwise in $z,w$. The usual circle $L^s$ bound for the Riesz projection extends to Hilbert values, for instance by applying the scalar bound after pairing finite vectors with a standard Gaussian, integrating the $s$-th powers and passing to the closure. This proves [(12.3.26)](#equation-simultaneous-approximation-on-porous-directions-and-product-a-product-solution-that-is-small) uniformly in $d$.

Take a dyadic $R\ge4$. Let $T=\infty$ at zero width, or $T\ge R$ dyadic with $T\eta\le1$. Split $P_{<T}Y$ into the slots $0\le n<R$ and the blocks $N\le n<2N$ for dyadic $R\le N<T$. Call the first block $Y_*$. In a later block split its angular powers into $k<N/2$ and $k\ge N/2$ to get $Y_N^-,Y_N^+$. This costs at most $C_s$ in [(12.3.26)](#equation-simultaneous-approximation-on-porous-directions-and-product-a-product-solution-that-is-small) by the modulated Riesz projection. In the root basis each resulting Hilbert-valued polynomial has angular degree at most $2N$ (use $N=R$ for $Y_*$), so

<a id="equation-simultaneous-approximation-on-porous-directions-and-product-a-product-solution-that-is-small-2"></a>

$$
\sup_u |Y_N^\pm|_u\le C_s N^{1/s},\qquad
                       \sup_u |Y_*|_u\le C_s R^{1/s}.
\tag{12.3.27}
$$

 This follows by convolution with a smooth cutoff of kernel $L^{s/(s-1)}$ norm at most $C_s N^{1/s}$.

For any integer $M\ge R$ form

<a id="equation-simultaneous-approximation-on-porous-directions-and-product-a-product-solution-that-is-small-3"></a>

$$
V_0=y^M\left((1-\overline{\psi_R})Y_*+
       \sum_{R\le N<T}\big((1-\psi_N)Y_N^-+
                               (1-\overline{\psi_N})Y_N^+\big)\right),
                 \qquad y=w^d .
\tag{12.3.28}
$$

 All sums over $N$ are dyadic. The two later pieces respect the allowed angular powers in each slot even before multiplication by $y^M$. For the initial block the shift compensates every negative power, since $y^M\bar u^k=y^{M-k}\varphi^k$. By [(12.3.25)](#equation-simultaneous-approximation-on-porous-directions-and-product-a-bounded-polynomial-concentrating-near-the)--[(12.3.27)](#equation-simultaneous-approximation-on-porous-directions-and-product-a-product-solution-that-is-small-2) and Hölder, choosing $s>\max(4,2/b)$ gives

<a id="equation-simultaneous-approximation-on-porous-directions-and-product-a-product-solution-that-is-small-4"></a>

$$
\|V_0-y^M P_{<T}Y\|_{[2]}\le C R^{-b},\qquad
                    \|V_0\|_\sigma\le C R^{-b/2}.
\tag{12.3.29}
$$

 For the first inequality use the $L^4$ size of the polynomial and the bound [(12.3.26)](#equation-simultaneous-approximation-on-porous-directions-and-product-a-product-solution-that-is-small) at exponent four on each piece. For the second use the supremum bounds [(12.3.27)](#equation-simultaneous-approximation-on-porous-directions-and-product-a-product-solution-that-is-small-2) and the last part of [(12.3.25)](#equation-simultaneous-approximation-on-porous-directions-and-product-a-bounded-polynomial-concentrating-near-the), then sum $N^{-b+1/s}$. At $T=\infty$ these estimates and orthogonality of the original blocks on Haar prove convergence in both norms. The finite sums and hence the limit belong to the common physical closure. As multiplication by $F$ does not lower slots, [(12.3.29)](#equation-simultaneous-approximation-on-porous-directions-and-product-a-product-solution-that-is-small-4) gives an error at most $C R^{-b}$ on Haar for the target $y^M h$ below $T$.

<a id="part-simultaneous-approximation-on-porous-directions-and-the-porous-construction-has-a-bounded-fourth-norm-on-haar"></a>

#### (iv) The porous construction has a bounded fourth norm on Haar

A refinement of the low-slot part of [§12.1](#section-division-on-a-porous-support) is useful here. Given $\gamma>0$, choose a fixed integer $M_1\ge2$, $0<\kappa\le1$, and $C_\gamma$, all depending only on $\gamma,m,\delta,a$. For $T=\infty$ at zero width, or any dyadic $T\ge4$ with $T\eta\le\kappa$, the same $h$ admits a common physical column $V_1$ satisfying

<a id="equation-simultaneous-approximation-on-porous-directions-and-product-the-porous-construction-has-a-bounded"></a>

$$
\|P_{<T}(y^{M_1}h-FV_1)\|_\sigma\le\gamma,\qquad
                 \|V_1\|_\sigma+\|V_1\|_{[4]}\le C_\gamma .
\tag{12.3.30}
$$

 Use [(12.1.20)](#equation-division-on-a-porous-support-one-truncation-per-block-of-slots) and the construction in [§12.1(xiii)](#subsection-division-on-a-porous-support-summing-the-errors-in-the-right-order) through the last sentence **before** the high-slot correction. The only change is to reduce the sizes of the interpolation parameters in [(12.1.25)](#equation-division-on-a-porous-support-summing-the-errors-in-the-right) to

<a id="equation-simultaneous-approximation-on-porous-directions-and-product-the-porous-construction-has-a-bounded-2"></a>

$$
K_p=\min\left\{\lfloor 2^p/16\rfloor,\,
                 K_*+\lfloor\tau p\rfloor,\,
                 K_*+\lfloor\tau(P-p)\rfloor\right\},
\tag{12.3.31}
$$

 omitting the last entry at zero width. As in [§12.1](#section-division-on-a-porous-support), $T=2^J$, $P=J+q$ when $T<\infty$. Take $\tau>0$ sufficiently small in terms of the constants in [(12.1.5)](#equation-division-on-a-porous-support-approximating-all-the-cells-at-one), [(12.1.24)](#equation-division-on-a-porous-support-one-angular-conversion-per-level-2) and $\lambda$ from [Proposition 12.3.5(ii)](#part-simultaneous-approximation-on-porous-directions-and-a-bounded-polynomial-concentrating-near-the-porous-set). The first sum in [(12.1.26)](#equation-division-on-a-porous-support-summing-the-errors-in-the-right-2) gains at most another copy of the convergent sum over nonnegative integers in that display. The second sum only decreases. Thus the choices in [§12.1(xii)](#subsection-division-on-a-porous-support-one-angular-conversion-per-level) are still available, with the same order of dependence.

Here is the estimate on Haar. At a deep level $p$, put $N=2^p$. The localized kernels $k_I$ of [(12.1.5)](#equation-division-on-a-porous-support-approximating-all-the-cells-at-one) have

$$
\sup_u\sum_I k_I(u)\le C_a,\qquad
              \int\sum_I k_I\,dm_0\le C_a N^{-\lambda}.
$$

 Indeed the centers are separated by $a/(16N)$ and in $E$. Counting disjoint arcs about them inside $E_{1/N}$ bounds their number by $C_a N^{1-\lambda}$. In either sign of the angular replacement in [§12.1(xi)](#subsection-division-on-a-porous-support-replacing-the-cell-indicators), [(12.1.22)](#equation-division-on-a-porous-support-replacing-the-cell-indicators) and [(12.1.5)](#equation-division-on-a-porous-support-approximating-all-the-cells-at-one) now bound the fiber norm of an entire level, before projection, by $C e^{C K_p}\sum_I k_I(u)$. This includes the terms contracted against the low and high parts of the row, whose sup norms are uniform. Projection of the whole level to its retained slots is contractive at each $u$. Its fourth norm therefore costs at most

$$
C e^{C K_*} e^{C\tau p}2^{-\lambda p/4}.
$$

 This is summable if $C\tau<\lambda(\log 2)/4$. The finitely many early levels have uniformly bounded angular polynomials in both norms with constants fixed by the tolerance. The finite linear combinations and the inner factors in [§12.1(xiii)](#subsection-division-on-a-porous-support-summing-the-errors-in-the-right-order) preserve the asserted bound up to a fixed factor. At zero width this argument also proves convergence on Haar, simultaneously with convergence on $\sigma$. The same finite slot expressions represent both limits, by the sign and degree checks in [§12.1(x)](#subsection-division-on-a-porous-support-one-truncation-per-block-of-slots)––[§12.1(xi)](#subsection-division-on-a-porous-support-replacing-the-cell-indicators). This proves [(12.3.30)](#equation-simultaneous-approximation-on-porous-directions-and-product-the-porous-construction-has-a-bounded).

<a id="part-simultaneous-approximation-on-porous-directions-and-combining-the-columns"></a>

#### (v) Combining the columns

Fix a desired error $\gamma>0$ for a shifted target. Use [(12.3.30)](#equation-simultaneous-approximation-on-porous-directions-and-product-the-porous-construction-has-a-bounded) with error $\gamma/8$. Choose a dyadic $R$ sufficiently large after these choices, put $M=M_1+R$ and use [(12.3.28)](#equation-simultaneous-approximation-on-porous-directions-and-product-a-product-solution-that-is-small-3) with that $M$. In addition take

$$
V_\sigma=y^R\overline{\psi_R(u)} V_1 .
$$

 The prefactor is a bounded analytic multiplier by the identity in [Proposition 12.3.5(iii)](#part-simultaneous-approximation-on-porous-directions-and-a-product-solution-that-is-small-in-the-other-norm), of modulus at most one and shifting slots by $R$. Thus

$$
\|V_\sigma\|_{[2]}\le C_\gamma R^{-b},\quad
 \|V_\sigma\|_\sigma\le C_\gamma,\quad
 \|P_{<T}(y^M h-FV_\sigma)\|_\sigma
                       \le\gamma/8+C R^{-b}.
$$

 The last inequality uses [(12.3.25)](#equation-simultaneous-approximation-on-porous-directions-and-product-a-bounded-polynomial-concentrating-near-the) on the target, whose fiber norm is at most one. It requires no estimate for the supremum of the porous solution on its support. With $R$ large, [(12.3.29)](#equation-simultaneous-approximation-on-porous-directions-and-product-a-product-solution-that-is-small-4) gives

<a id="equation-simultaneous-approximation-on-porous-directions-and-product-combining-the-columns"></a>

$$
\|P_{<T}(y^M h-F(V_0+V_\sigma))\|_{L^2(\mu_0+\mu_\sigma)}
                           \le \gamma/2 .
\tag{12.3.32}
$$

 Both columns have bounded norms in the sum measure.

At zero width this finishes the shifted target. For $0<\eta\le\kappa/(2R)$ take the largest dyadic $T\le\kappa/\eta$. Then $T\ge R$, $T\eta>\kappa/2$. The average measure has angular density given by Poisson smoothing of $(m_0+\nu)/2$ at width $\eta$. Estimate [(12.1.15)](#equation-division-on-a-porous-support-using-a-decreasing-number-of-powers-2) does not require porosity. Apply it to the physical high remainder at and above $T$ with $n=T/4$. It gives an exact correction with uniform bound, without changing the low error. For $\eta>\kappa/(2R)$ use [Lemma 12.1.2](#lemma-product-hardy-division) directly, since the density of the sum measure is bounded above and below uniformly in this range. The same $M$ works. We have proved [(12.1.27)](#equation-division-on-a-porous-support-correcting-the-high-slots) in the sum norm with a uniform budget for every $\gamma$.

<a id="part-simultaneous-approximation-on-porous-directions-and-removing-the-shift-and-covering-the-product-case"></a>

#### (vi) Removing the shift and covering the product case

Use [(12.1.4)](#equation-division-on-a-porous-support-three-auxiliary-estimates-2) with $N=M$, just as in [(12.1.28)](#equation-division-on-a-porous-support-removing-the-powers-without-a-loss), and then [(12.1.29)](#equation-division-on-a-porous-support-removing-the-powers-without-a-loss-2). The bound for $\|H\|_\infty$ in [(12.1.4)](#equation-division-on-a-porous-support-three-auxiliary-estimates-2) is independent of $M$. For every target of degree $<d$ in $w$ the sum norm is $\sqrt2$ times the coefficient norm by root orthogonality. Thus every use of [(12.1.28)](#equation-division-on-a-porous-support-removing-the-powers-without-a-loss) in [(12.1.29)](#equation-division-on-a-porous-support-removing-the-powers-without-a-loss-2) is valid after normalization, including the terms $yB_i$ with the external multipliers $A_i$. Approximate in the common closure with slack in the tolerances to obtain [(12.3.24)](#equation-simultaneous-approximation-on-porous-directions-and-product-statement-and-notation).

For constant $\varphi$ take the product of $H^2_z$ with the closure of the disk algebra in $L^2$ of the $w$-marginal. Multiplication by $w$ is an isometry there. Its shift part in the Wold decomposition gives copies of product Hardy space, covered by [Lemma 12.1.2](#lemma-product-hardy-division). On the unitary part use the spectral theorem and the disk corona theorem in $z$ at spectral parameters on the circle. A bounded measurable choice follows by covering the circle by finitely many neighborhoods on which a fixed disk inverse has residual less than $1/2$, taking the first suitable neighborhood and dividing by the pairing. This proves uniform division on that whole product space, and finishes [(12.3.24)](#equation-simultaneous-approximation-on-porous-directions-and-product-statement-and-notation).

<a id="part-simultaneous-approximation-on-porous-directions-and-consequences-and-scope"></a>

#### (vii) Consequences and scope

For a polynomial density as in the parent reduction, assume $\rho\,dm_0^2\le D_0(\mu_\sigma+\mu_0)$ and the sampling condition [(12.1.30)](#equation-division-on-a-porous-support-a-finite-comparison-independent-of-the). By [(12.3.24)](#equation-simultaneous-approximation-on-porous-directions-and-product-statement-and-notation) and [(12.1.31)](#equation-division-on-a-porous-support-a-finite-comparison-independent-of-the-2) the semigroup problem [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) has budget depending only on $\delta,m,a,A,D_0,\epsilon$. The power budget in [(12.1.4)](#equation-division-on-a-porous-support-three-auxiliary-estimates-2) is used at the fixed ratio $dM/d$. No bound on the degree of the parent row enters.

The Haar component may have fixed positive mass as $\eta\downarrow0$. This adds a class of two-scale laws with full angular support. A background that itself concentrates at an unbounded sequence of intermediate scales is not included here. Neither the unrestricted $B_z=0$ nor strictness follows.

<a id="lemma-local-angular-norms-and-masking-the-high-slots"></a>

### Lemma 12.3.6. Local angular norms and masking the high slots

Fix a finite number of arbitrary widths. We use the notation, hypotheses and three proof inputs of [§12.1](#section-division-on-a-porous-support), with $a_0$ denoting its porosity constant. In particular $F$ is a bidisk algebra row of length $m$ and $0<\delta\le |F|\le1$ on the closed bidisk. We assume $\varphi$ nonconstant. Use normalized Haar measure $dm_0$ on the angular circle.

<a id="part-local-angular-norms-and-masking-the-norms"></a>

#### (i) Norms

All the measures use the same probability $\nu$ on a compact $a_0$-porous $E$, with arbitrary masses. Write $\sigma_t=P_t*\nu$ for width $0<t\le1$, where $P_t(x)=(1-(1-t)^2)/|e^{ix}-(1-t)|^2$. Put $\sigma_0=\nu$. A measure in a density formula denotes its density relative to $m_0$. Continue to use $w^d=\varphi(z)u$, with uniform roots and Haar $z$. The root basis $w^r,\ 0\le r<d$, identifies each fiber at $u$ with one Hilbert space $\mathcal E$ of $d$-tuples of $L^2_z$ coefficients, including any component indices. Write $|f|_u$ for that fiber norm, $\|f\|_W$ for its square integral norm in an angular measure $W$. At each $u$, slot projections are contractions. In this basis the allowed angular coefficients in slot $n\ge0$ are the polynomials of degrees $0,\ldots,n$, by [(12.1.11)](#equation-division-on-a-porous-support-which-coefficients-come-from-the-bidisk). Use **physical** for the common closure of the algebra in the measures under consideration. At fixed positive widths with no singular part its elements are exactly product Hardy elements. For sums including zero width, a finite slot expression satisfying the polynomial rule belongs to the common closure and uses its actual polynomial values.

Let $0<a\le1$ and let $W$ be a positive sum of laws of widths at least $a$, including $\sigma_a$ with coefficient at least one when specified. Normalize to a probability when needed. We have

<a id="equation-local-angular-norms-and-masking-the-high-norms"></a>

$$
W=P_a*\omega,\qquad
   W(u')\le C(1+\operatorname{dist}(u,u')/a)^2 W(u).
\tag{12.3.33}
$$

 Indeed the radii of the Poisson kernels multiply under convolution, and the ratio follows by comparing denominators. For $a=1$ the representation is immediate.

Use a nested dyadic grid on the angular circle, with $\mathcal I_a$ its partition into arcs of common length in $(a/2,a]$. Define for dyadic $s=2,4,\ldots$ and $s=\infty$

<a id="equation-local-angular-norms-and-masking-the-high-norms-2"></a>

$$
X_s(a,W;f)^2=
     \sum_{I\in\mathcal I_a}W(I)
               \left(\frac1{|I|}\int_I |f|_u^s\,|du|\right)^{2/s}.
\tag{12.3.34}
$$

 For infinity use essential suprema, or actual suprema for continuous fiber fields. For $s=2$ this is uniformly equivalent to $\|f\|_W$ by [(12.3.33)](#equation-local-angular-norms-and-masking-the-high-norms). For $b\le a$, $X_s(b,W;f)\le C X_s(a,W;f)$ by concavity on each coarse arc and [(12.3.33)](#equation-local-angular-norms-and-masking-the-high-norms). Multiplication by bounded fields and projection to sets of slots are bounded in these norms by their pointwise operator bounds.

We will use the following facts.

- If $D\ge c/a$, smooth angular cutoffs at scale $D$ with kernel bounded by $C_hD(1+D|x|)^{-h}$, $h\ge6$, have norm at most $C_c$ on every $X_s(a,W)$, independent of $s$. The same is true on the fiber coefficient functions with values in any Hilbert space. For the three closest cells use the $L^1$ kernel bound and Young's inequality. For cell distance $j\ge2$ in the cyclic ordering the contribution to the normalized cell norm is at most $C_c (1+j)^{-5}$ times the source cell norm. By [(12.3.33)](#equation-local-angular-norms-and-masking-the-high-norms) passing to the square root weights costs $C(1+j)$. Sum the resulting convolution. The same argument gives a useful envelope. If $A_I=\sup_{u\in I}|f|_u$, the output supremum on cell $I$ is at most $C_c\sum_J(1+\operatorname{dist}_{\rm grid}(I,J))^{-5}A_J$. The same envelope controls any number of these operations of fixed bounded length, including the complementary cutoff.

- If $f$ is an angular polynomial of degree at most $D$ in absolute value and $Da\ge1$, then

  <a id="equation-local-angular-norms-and-masking-the-high-norms-3"></a>

  $$
  X_\infty(a,W;f)\le C(Da)^{1/s} X_s(a,W;f).
  \tag{12.3.35}
  $$

   Indeed use a reproducing cutoff and the same distant estimates. The near cells use Hölder and the kernel norm $C D^{1/s}$ in $L^{s/(s-1)}$. In particular if $X_s\le C s^B$ for all dyadic $s$, the right side can be replaced by $C_B(1+\log(Da))^B$ by taking dyadic $s$ between $\max(2,\log(Da))$ and twice that number.

- On $X_s(a,m_0)$, $s<\infty$, the angular Riesz projection costs $\le C s$. Here is a proof with constants. For real trigonometric polynomials $f$, let $H$ be the periodic Hilbert transform with the convention that $f+iHf$ is analytic and $Hf$ has mean zero. Squaring yields $(Hf)^2=f^2+2H(fHf)-(\int f)^2$. If the scalar real norm at exponent $s$ is $C_s$, taking norms gives $C_{2s}\le C_s+\sqrt{C_s^2+2}$. Starting at $C_2=1$ this gives $C_s\le C s$ by iteration. Pairing real Hilbert vectors with a Gaussian and integrating gives the same estimate, first in finite dimensions and then by approximation. Complex coefficients follow by realification. To localize, split the input into its cell means and its cellwise mean-zero parts. Equivalently, on each output cell use the global $L^s$ bound for the part supported in its three closest cells. For the distant part, subtract its output average on that cell. The cotangent kernel derivative bounds the oscillation by $C\sum_{j\ge2}(1+j)^{-2}$ applied to the corresponding normalized source cell norms on the two sides. The average of the full output has square sum with cell weights bounded by the global $L^2$ estimate. The averages of the near parts were already bounded. This proves the assertion and the identical bound for either Riesz projection.

<a id="part-local-angular-norms-and-masking-the-high-slot-division-retains-these-bounds"></a>

#### (ii) High slot division retains these bounds

Suppose $T\ge4$ is dyadic with $Ta\ge c>0$. A physical $f$ supported in slots $\ge T$ has one product Hardy solution $FY=f$ satisfying simultaneously

<a id="equation-local-angular-norms-and-masking-the-high-high-slot-division-retains-these-bounds"></a>

$$
X_s(a,W;Y)\le C_{m,\delta,c}\,s\, X_s(a,W;f)
                         \qquad(s=2,4,\ldots).
\tag{12.3.36}
$$

 This uses the explicit algorithm of [(12.1.14)](#equation-division-on-a-porous-support-using-a-decreasing-number-of-powers)--[(12.1.15)](#equation-division-on-a-porous-support-using-a-decreasing-number-of-powers-2). Details matter since $s$ will be chosen after the solution has been fixed. Normalize $W$ to a probability. By [(12.3.33)](#equation-local-angular-norms-and-masking-the-high-norms), $X_s(a,W;f)\asymp X_s(a,m_0;\sqrt W f)$. The formula of [Lemma 12.1.2](#lemma-product-hardy-division) has norm at most $C_{m,\delta}s$ in $X_s(a,m_0)$, since $P^w_{<0}$ is precisely the angular negative projection in the root basis, including for two-sided functions. Indeed $w^{dj+r}=w^r\varphi^j u^j$ for all integer $j$.

In the algorithm for $p^n h$, $p=\varphi$ or $w^d$, use the angular law $P_\theta*\omega$ from [(12.3.33)](#equation-local-angular-norms-and-masking-the-high-norms) at the coarsened width $\theta=\max(a,8A_0/j)$ at step $j\ge8A_0$. The two factors from [(12.1.12)](#equation-division-on-a-porous-support-relative-approximation-of-an-outer-factor) multiply between the weighted and unweighted $X_s$ norms at cost $C\sqrt{\theta/a}$ each by [(12.1.13)](#equation-division-on-a-porous-support-relative-approximation-of-an-outer-factor-2). All inner powers in that step are isometries for the fiber norms. The next input has norm at most $1/8$ times the preceding norm by pointwise multiplication, without any conversion between measures. At the terminal step the crude cost of the unweighted solution is $C s/a$. Summation as in [(12.1.14)](#equation-division-on-a-porous-support-using-a-decreasing-number-of-powers) gives the bound $C s(1+(na)^{-1})$. To use it, put $n=T/4$ and split the angular powers by a smooth cutoff retaining through $n$, supported through $2n$. This costs $C_c$ above. In the low part strip $\varphi^n$, in the high part strip $w^{dn}$. Both divisions preserve the fiber norms and the slot rule. This proves [(12.3.36)](#equation-local-angular-norms-and-masking-the-high-high-slot-division-retains-these-bounds). No analytic inverse uniformly bounded in both bidisk variables has been used.

<a id="part-local-angular-norms-and-masking-the-geometry-and-transfer-between-widths"></a>

#### (iii) Geometry and transfer between widths

For some $\lambda>0$ depending only on $a_0$, every arc of length $h\le 2\pi$ satisfies

<a id="equation-local-angular-norms-and-masking-the-high-geometry-and-transfer-between-widths"></a>

$$
|I\cap E_s|\le C h(s/h)^\lambda,\qquad 0<s\le h .
\tag{12.3.37}
$$

 Here $E_s$ is the $s$-neighborhood. Subdivide the arc and its two neighbors repeatedly in a fixed large integer base as in [(12.3.25)](#equation-simultaneous-approximation-on-porous-directions-and-product-a-bounded-polynomial-concentrating-near-the). At least one child and its endpoints miss $E$ at each step below length one. Stop at lengths comparable with $s$, and enlarge the retained arcs by $s$. This proves [(12.3.37)](#equation-local-angular-norms-and-masking-the-high-geometry-and-transfer-between-widths) with possibly smaller $\lambda$. The bounded number of steps above length one changes only the constant.

When $0\le t\le a$, $I\in\mathcal I_a$, one has

<a id="equation-local-angular-norms-and-masking-the-high-geometry-and-transfer-between-widths-2"></a>

$$
\sigma_t(I)\le C\sigma_a(I),\qquad
      \int_{u\in I}\min(1,N\operatorname{dist}(u,v))^2
                  d\Pr_t(v,u)\le C Nt\,\sigma_a(I)
                              \quad(Na\ge1),
\tag{12.3.38}
$$

 where $v\sim\nu,\ u\mid v$ is the centered Poisson shift of width $t$. For each center within $2a$ of $I$ its width $a$ law gives $I$ at least absolute constant mass. Use [(12.1.7)](#equation-division-on-a-porous-support-approximating-all-the-cells-at-one-3) for the second inequality. At more distant centers the ratio of kernels is $\le Ct/a$ on $I$, which proves both, including the point-mass interpretation at zero. These estimates permit a fixed enlargement of the arc on the left, at a fixed cost.

<a id="part-local-angular-norms-and-masking-the-bounded-masks-at-a-relative-scale"></a>

#### (iv) Bounded masks at a relative scale

For $N a=M\ge M_0(a_0)$, let $s_0=a M^{-1/4}$. There is an analytic polynomial $\psi_N$ of degree $\le N/8$ and norm at most one with

<a id="equation-local-angular-norms-and-masking-the-high-bounded-masks-at-a-relative-scale"></a>

$$
\sup_{I\in\mathcal I_a}\mathop{\rlap{\kern0.15em-}\int}\nolimits_I|\psi_N|^4\le C M^{-c_0},
 \qquad \sup_{E_{s_0/2}}|1-\psi_N|\le C M^{-c_0}
\tag{12.3.39}
$$

 for some $c_0=c_0(a_0)>0$. To prove this take $g$ analytic with real part the Poisson extension of $1_{E_{s_0}}$, real at zero. Its local mean square on any $a$-cell is at most $C M^{-\lambda/4}$. On the triple cell this follows by the $L^2$ bound for the Hilbert transform and [(12.3.37)](#equation-local-angular-norms-and-masking-the-high-geometry-and-transfer-between-widths). For the more distant data use the absolute kernel bound $C/|x|$ and [(12.3.37)](#equation-local-angular-norms-and-masking-the-high-geometry-and-transfer-between-widths) on dyadic annuli. The resulting sum is $O(\sum_{j\ge0}(s_0/(2^j a))^\lambda)$. Use $H=M^{\lambda/16}$ in $Hg/(1+Hg)$. Its modulus is at most one, its local fourth mean is at most the local second mean of $Hg$, and its difference from one on $E_{s_0}$ is at most $1/H$ almost everywhere. Take the Fejér mean of order $\lfloor N/8\rfloor$. Jensen and the local averages on translated arcs preserve the fourth mean estimate, and the Fejér tail costs $C/(N s_0)$ on $E_{s_0/2}$. This proves [(12.3.39)](#equation-local-angular-norms-and-masking-the-high-bounded-masks-at-a-relative-scale).

<a id="part-local-angular-norms-and-masking-the-application-to-a-full-tail"></a>

#### (v) Application to a full tail

Assume $W\ge\sigma_a$, $V$ physical with $X_s(a,W;V)\le C_*s^B$ for all finite dyadic $s$. Use dyadic $R$ with $A=Ra$ large. Let $0\le b\le1/R$, and take a dyadic $T\ge R$ with $Tb\le1$, allowing $T=\infty$ at $b=0$. There exists a physical $Z$ in slots $R\le n<T$ with

<a id="equation-local-angular-norms-and-masking-the-high-application-to-a-full-tail"></a>

$$
\begin{aligned}
   \|Z-P_{[R,T)}V\|_W&\le C A^{-c_1},\\
   \sup_{0\le t\le b}\|Z\|_{\sigma_t}&\le C A^{-c_1},\\
   X_s(b,W+\sigma_b;Z)&\le C(1+s)^{B+1}\quad (b>0).
 \end{aligned}
\tag{12.3.40}
$$

 Here $c_1>0$ may be smaller than $c_0$, constants also depend on $C_*,B$, and all bounds are independent of $T$ and the actual widths. For the second norm the polynomial representatives are used at width zero.

On $N\le n<2N$ for dyadic $R\le N<T$, split by a smooth angular cutoff retaining $k\le N/4$ and supported at $k\le N/2$ on the nonnegative powers. Call the pieces $V_N^-,V_N^+$. Replace them by $(1-\psi_N)V_N^-$ and $(1-\bar\psi_N)V_N^+$. The degree check of [(12.3.28)](#equation-simultaneous-approximation-on-porous-directions-and-product-a-product-solution-that-is-small-3) now works without a shift. Both pieces have $X_s(a,W)\le CC_*s^B$ before masking. From [(12.3.39)](#equation-local-angular-norms-and-masking-the-high-bounded-masks-at-a-relative-scale), Hölder on cells and $|\psi_N|\le1$, the change in $X_s(a,W)$ is at most $C(2s)^B M^{-c_0/(2s)}$ for $s\ge2$, using the estimate at $2s$. Sum over dyadic $M=Na\ge A$ to get $C(1+s)^{B+1}$, with a power saving at $s=2$.

For a narrower component the original pieces have $X_\infty(a,W)\le C(1+\log M)^B$ by [(12.3.35)](#equation-local-angular-norms-and-masking-the-high-norms-3). On $E_{s_0/2}$ use the second inequality of [(12.3.39)](#equation-local-angular-norms-and-masking-the-high-bounded-masks-at-a-relative-scale) and [(12.3.38)](#equation-local-angular-norms-and-masking-the-high-geometry-and-transfer-between-widths-2). Off $E_{s_0/4}$ the comparison of each kernel gives

$$
\sigma_t\le C(t/a)(1+a^2/s_0^2)\sigma_a
                              \le C M^{-1/2}\sigma_a
                \qquad(0<t\le b,\ Nt\le1).
$$

 At zero width the off-set has zero mass. For the $X_\infty$ norm on cells of length at most $b$, each such cell lies in $E_{s_0/2}$ or outside $E_{s_0/4}$, since $b\le1/N$. The nested grids let us use the coarse supremum on either kind of cell. Thus even the $X_\infty(b,\sigma_b)$ norm at $b>0$ costs at most $C(1+\log M)^B M^{-\min(c_0,1/4)}$ per block. Sum geometrically after decreasing the exponent. Finally use refinement for the old weight and the bound on the original truncation of $V$. This proves [(12.3.40)](#equation-local-angular-norms-and-masking-the-high-application-to-a-full-tail), including convergence in the common closure for the infinite sum at zero width.

<a id="lemma-a-martingale-formula-with-any-fixed-order-of-cancellation"></a>

### Lemma 12.3.7. A martingale formula with any fixed order of cancellation

Use the setup of [Lemma 12.3.6](#lemma-local-angular-norms-and-masking-the-high-slots) and [§12.1](#section-division-on-a-porous-support). We give the algebra, the martingale bounds, and the approximation before converting cell indicators into physical functions.

<a id="part-a-martingale-formula-with-any-fixed-a-telescoping-identity"></a>

#### (i) A telescoping identity

Fix an integer $l\ge1$. Given a row $R_0$ and columns $Y_p$, $p_*\le p\le j$, put

$$
e_p=1-R_0 Y_p,\quad d_p=Y_p-Y_{p-1},\quad
  P(e)=1+e+\cdots+e^l,\quad
  Q(e,f)=\frac{P(e)-P(f)}{e-f}
$$

 using the polynomial divided difference on the diagonal as well. With $D=\iota_{R_0}$, set

$$
\begin{aligned}
 H_{p_*}&=P(e_{p_*})Y_{p_*},\\
 H_p&=\left(\sum_{h=0}^l e_p^h e_{p-1}^{l-h}\right)d_p\qquad (p>p_*),\\
 B_j&=\sum_{p_*<p\le j}Q(e_p,e_{p-1})Y_{p-1}\wedge d_p .
 \end{aligned}
$$

 Then

<a id="equation-a-martingale-formula-with-any-fixed-order-a-telescoping-identity"></a>

$$
\sum_{p=p_*}^j H_p=P(e_j)Y_j-D B_j.
\tag{12.3.41}
$$

 Indeed $R_0d_p=e_{p-1}-e_p$. Subtract the summand of $D B_j$ from the difference of the two adjacent $P(e)Y$ terms. The coefficient of $Y_{p-1}$ cancels, and the coefficient of $d_p$ is

$$
P(e_p)-(1-e_{p-1})Q(e_p,e_{p-1})
              =(e_p^{l+1}-e_{p-1}^{l+1})/(e_p-e_{p-1}).
$$

 This is the displayed polynomial of degree $l$. In particular it has $l$ small factors whenever both errors are small. At a limit $Y$ with $R_0Y=1$, the right side of [(12.3.41)](#equation-a-martingale-formula-with-any-fixed-order-a-telescoping-identity) is an inverse column if the sum defining $B_j$ converges.

<a id="part-a-martingale-formula-with-any-fixed-the-coefficient-martingales"></a>

#### (ii) The coefficient martingales

Let $\mathscr P_p$ be the partitions of [§12.1(ii)](#subsection-division-on-a-porous-support-approximating-all-the-cells-at-one-scale), using the support of $\nu$. Use $\xi^d=\varphi(z)$, and $w_x=\xi x^{1/d}$ with the cut as in [§12.1(iv)](#subsection-division-on-a-porous-support-local-interpolation-with-controlled-extension). For $v$ in the support take the extension of [(12.1.16)](#equation-division-on-a-porous-support-an-inverse-on-each-set-of)

$$
\mathcal Y_v(z,s)=(\varphi(z)v)^{-1}
                                  (\mathcal T_d Z(z,v))(s).
$$

 It is a polynomial in $s$ of degree $<2d$, uniformly bounded for every $|s|=1$ and almost every $z,v$. Its coefficients belong to $\bar\varphi H^\infty_z$, and $F(z,w_v)\mathcal Y_v(z,w_v)=1$ almost everywhere. The matrices here come from [(12.1.3)](#equation-division-on-a-porous-support-three-auxiliary-estimates) on the original row. Define

$$
Y_p(z,s,v)=\mathbb E_\nu[\mathcal Y_\cdot(z,s)
                                    \mid\mathscr P_p](v).
$$

 Use one common exceptional set for the coefficient statements, by Fubini and the countably many levels. For fixed $z,s$ these are bounded martingales, as are their first two angular derivatives in $s$, divided respectively by $d,d^2$, by Bernstein's inequality for polynomials.

Expand $B_j$ in [(12.3.41)](#equation-a-martingale-formula-with-any-fixed-order-a-telescoping-identity) as a polynomial in the formal entries of $R_0$ **before** any substitution for that row. Its coefficients are finite sums of processes of the form

<a id="equation-a-martingale-formula-with-any-fixed-order-the-coefficient-martingales"></a>

$$
\sum_{p_*<p\le j}
                    P_1(Y_{p-1},d_p)d_p^{(i)},
\tag{12.3.42}
$$

 where $P_1$ is a polynomial of bounded degree depending only on $l$, and $d_p^{(i)}$ denotes a component. Products below use ordinary scalar components and a fixed number of terms. The part of [(12.3.42)](#equation-a-martingale-formula-with-any-fixed-order-the-coefficient-martingales) with $P_1(Y_{p-1},0)$ is a martingale transform with bounded predictable coefficients. The rest is bounded by $C_l\sum |d_p|^2$. For any one of the bounded martingales $M_p$ in use, normalized also for the derivatives,

$$
\sum_{p_*<p\le j}|M_p-M_{p-1}|^2
     = |M_j|^2-|M_{p_*}|^2
       -2\Re\sum_{p_*<p\le j}
                \langle M_p-M_{p-1},M_{p-1}\rangle .
$$

 The last transform has bounded second moment by orthogonality, even after conditioning on any positive-mass starting cell $C\in\mathscr P_{p_*}$. Thus the increasing sum of squares has a bounded second moment in the limit, and its tails tend to zero in that norm. Differentiating [(12.3.42)](#equation-a-martingale-formula-with-any-fixed-order-the-coefficient-martingales) up to twice and normalizing gives the same assertions. Every term either has one increment with a predictable coefficient, or at least two ordinary or differentiated increments, bounded in sum by a constant times the sum of their squares. This proves convergence in conditional $L^2$ and uniform conditional bounds for each coefficient and its first two normalized derivatives.

At fixed $z,\xi$ let $\Gamma_\xi$ be the arc traced by all $w_x$, including both endpoints. Its length is $2\pi/d$. The one-dimensional Sobolev inequality on that rescaled arc gives, for every coefficient $C_j$ of $B_j$, including the limit,

<a id="equation-a-martingale-formula-with-any-fixed-order-the-coefficient-martingales-2"></a>

$$
\begin{aligned}
  \mathbb E_\nu\!\left[\sup_{\Gamma_\xi}
          (|C_j|^2+d^{-2}|\partial C_j|^2)\mid C\right]&\le C_l,\\
  \sum_{p>p_*}\mathbb E_\nu\!\left[
                     \sup_{\Gamma_\xi}|d_p|^2\mid C\right]&\le C_l .
 \end{aligned}
\tag{12.3.43}
$$

 For the first line integrate the bounds of orders 0, 1, 2 on the arc with normalized length. For the second use orthogonality for orders 0, 1 and sum. The first line also gives convergence for the supremum norm by applying the same proof to tails and using dominated convergence in the arc integrals. No bound depends on $d$ or on the mass of $C$.

For $R_v=F(z,w_v)$, plug $s=w_v,\ R_0=R_v$ into [(12.3.41)](#equation-a-martingale-formula-with-any-fixed-order-a-telescoping-identity). The resulting limit $G(v)$ satisfies $R_v G(v)=1$. For fixed $d$, convergence of the coefficients of $Y_j$ to those of $\mathcal Y_v$ follows by martingale convergence since the diameters tend to zero. Uniform bounds in [(12.3.43)](#equation-a-martingale-formula-with-any-fixed-order-the-coefficient-martingales-2) control the evaluation at $w_v$. Every product in [(12.3.41)](#equation-a-martingale-formula-with-any-fixed-order-a-telescoping-identity) starts in slot at least $-l-1$ at a fixed angle. Indeed it has at most $l+1$ factors $Y$ or increments, with coefficients in $\bar\varphi H^\infty_z$; root multiplication may add a slot.

<a id="part-a-martingale-formula-with-any-fixed-targets-and-conditional-estimates"></a>

#### (iii) Targets and conditional estimates

Let $W$ be as in [(12.3.33)](#equation-local-angular-norms-and-masking-the-high-norms), $W\ge\sigma_a$, and $R=2^{p_*}$ a dyadic integer with $R\ge4(l+2)$ and $Ra\ge 2$. We use the following physical targets $g$. They start in slots $\ge R$ and have the form

<a id="equation-a-martingale-formula-with-any-fixed-order-targets-and-conditional-estimates"></a>

$$
g(z,w)=\sum_{\alpha=1}^{k} A_\alpha(z,w) U_\alpha(z,w),
 \quad \|A_\alpha\|_\infty\le1,\quad
       X_\infty(a,W;U_\alpha)\le L,\quad L\ge1.
\tag{12.3.44}
$$

 Here $A_\alpha$ are bounded analytic multipliers, $U_\alpha$ are physical with angular degree at most $R$ in the root basis, and $k$ is bounded. In applications the $U_\alpha$ are polynomials in $w$ with $H^2_z$ coefficients, possibly with a factor inner in $z$, and the $A_\alpha$ are continuous in $w$ in the uniform boundary norm in $z$. We impose these latter conditions to use pointwise representatives. The slot support of $g$ is required for every $u$. Constants below may also depend on $k$.

Put $0\le t\le b\le1/R$. Couple $v\sim\nu,\ u=v e^{i\theta}$, where $\theta$ is independent, distributed by the width $t$ Poisson kernel at 1, and zero for $t=0$. For a field $f(x,v)$ in the root variables let

<a id="equation-a-martingale-formula-with-any-fixed-order-targets-and-conditional-estimates-2"></a>

$$
\mathcal N_t(f)^2=\mathbb E_{v,\theta}
                   \sup_{\operatorname{dist}(x,u)\le b}
                                      |f(x,v)|_x^2 .
\tag{12.3.45}
$$

 For functions of $x$ alone this controls $\|f\|_{\sigma_t}$, and at $t=b>0$ controls $X_\infty(b,\sigma_b;f)$. Indeed each cell of $\mathcal I_b$ lies in the ball at every one of its points. Supremum estimates below may be taken with both one-sided values of fractional powers at the cut. For the polynomial expressions and their limits the bounds also follow by taking countable dense sets on the smooth arcs.

We detail how to use [(12.3.43)](#equation-a-martingale-formula-with-any-fixed-order-the-coefficient-martingales-2) on a target which depends on $x$. For a starting cell $C$ and a fixed $\theta$, let $L_{C,\theta}$ be the pointwise sum over $\alpha$ of the suprema of $|U_\alpha(z,w_x)|$ on the $b$-neighborhood of $C e^{i\theta}$. It dominates $|g(z,w_x)|$ for all the relevant $x$. The set of $x$'s lies in an arc of length at most $3/R$. If $v\in C,\ u=v e^{i\theta}\in I\in\mathcal I_a$, then

<a id="equation-a-martingale-formula-with-any-fixed-order-targets-and-conditional-estimates-3"></a>

$$
\|L_{C,\theta}\|_{L^2_{z,\xi}}\le D_I,\qquad
                       \sum_I W(I)D_I^2\le C L^2 .
\tag{12.3.46}
$$

 Indeed each $U_\alpha$ has root coefficients that are angular polynomials of degree $\le R$. The local supremum of their fiber norm and of the norm of their angular derivative divided by $R$ on the arc is bounded by the cell envelope in [Lemma 12.3.6(i)](#part-local-angular-norms-and-masking-the-norms), using a smooth reproducing cutoff and its derivative. The extra phase $x^{r/d}$ contributes at most one to the derivative multiplier. On at most two subarcs avoiding the cut, bound the pointwise supremum by the value at one endpoint plus the integral of the derivative, and take the $L^2_{z,\xi}$ norm. A bounded number of neighboring cells suffices since $Ra\ge2$. This gives [(12.3.46)](#equation-a-martingale-formula-with-any-fixed-order-targets-and-conditional-estimates-3).

Consequently a field estimated by [(12.3.43)](#equation-a-martingale-formula-with-any-fixed-order-the-coefficient-martingales-2) can be multiplied by $g(z,w_x)$ at cost $C_l L$ in $\mathcal N_t$, and the square-sum version holds for the increments. To check this, condition first on $C,\theta$, use $L_{C,\theta}$, and apply [(12.3.43)](#equation-a-martingale-formula-with-any-fixed-order-the-coefficient-martingales-2) at each $z,\xi$. Integrate [(12.3.46)](#equation-a-martingale-formula-with-any-fixed-order-targets-and-conditional-estimates-3) and use [(12.3.38)](#equation-local-angular-norms-and-masking-the-high-geometry-and-transfer-between-widths-2). With an additional factor $\min(1,N\operatorname{dist}(x,v))$ for $N\ge R/2$, the cost becomes $C_l L\sqrt{Nb}$. For fixed $\theta$ use $\operatorname{dist}(x,v)\le|\theta|+b$, then use the second estimate of [(12.3.38)](#equation-local-angular-norms-and-masking-the-high-geometry-and-transfer-between-widths-2) and $\min(1,Nb)\le\sqrt{Nb}$. The constants from [(12.3.43)](#equation-a-martingale-formula-with-any-fixed-order-the-coefficient-martingales-2) conditional on a cell are independent of $\theta$. This is why a bound on the target over an entire translated starting cell is used.

<a id="part-a-martingale-formula-with-any-fixed-the-retained-expressions"></a>

#### (iv) The retained expressions

Take a dyadic $T=2^J\ge R$, $Tb\le1$, or $T=\infty$ when $b=0$. On each block $2^i\le n<2^{i+1}$ of slots, $p_*-1\le i<J$, retain $p_*\le p\le i+q$ with $q\ge2$. Use [(12.3.41)](#equation-a-martingale-formula-with-any-fixed-order-a-telescoping-identity) at $s=w_x,\ R_0=F(z,w_x)$, multiply the retained sum by $g(z,w_x)$, and project onto that block. Call the sum of these expressions $J_0(x,v)$. For all $t\le b$,

<a id="equation-a-martingale-formula-with-any-fixed-order-the-retained-expressions"></a>

$$
\mathcal N_t(J_0)\le C_l L,\qquad
 \mathcal N_t\big(P_{<T}(g-FJ_0)\big)
             \le C_l L\big(2^{-l q}+\sqrt{Tb}\big).
\tag{12.3.47}
$$

 The square-root term means zero for an infinite cutoff at zero width. The letter $J_0$ denotes an ambient vector, not yet a physical one.

Here are the checks. Start at $s=w_v,\ R_0=R_v$ with the untruncated inverse $G(v)g(z,w_x)$. Its norm is bounded by [(12.3.43)](#equation-a-martingale-formula-with-any-fixed-order-the-coefficient-martingales-2)--[(12.3.46)](#equation-a-martingale-formula-with-any-fixed-order-targets-and-conditional-estimates-3). The error for $F(z,w_x)$ below $T$ is bounded by $C_l L\sqrt{Tb}$. In a product starting above $-l-1$, replace $F$ in a difference by a smooth $w$ cutoff retaining through $d(T+l+2)$, supported through twice that degree. The discarded part starts in slot at least $T+l+2$. Bernstein gives the bound $C_l\min(1,T\operatorname{dist}(x,v))$ for the difference of the retained row. Crossing the cut costs only a fixed constant since $v$ is separated from it. Use [(12.3.46)](#equation-a-martingale-formula-with-any-fixed-order-targets-and-conditional-estimates-3) with the additional factor. The high slots of the inverse product cannot affect the projected equation.

For $p>p_*$ and $N\ge R/2$, each error factor $e_p$ or $e_{p-1}$ at $w_v,R_v$ is an average over a cell of diameter $\le2^{1-p}$ of

$$
(F(z,w_s)-F(z,w_v))\mathcal Y_s(z,w_s)
       +F(z,w_v)\big(\mathcal Y_s(z,w_s)-\mathcal Y_s(z,w_v)\big).
$$

 In a product projected below $N$, the same cutoff through $d(N+l+2)$ is valid on all the row factors at once. Each discarded term has at least that much slot gain in units of $d$, with at most $l+1$ negative slots from the column factors. The displayed expressions after cutoff have sup norm $\le C_l N2^{-p}$ by Bernstein for both $F$ and the polynomial extensions of the columns. Thus

$$
\mathcal N_t\!\left(P_{<N}(H_p(w_v,R_v)\,g(z,w_x))\right)
       \le C_l(N2^{-p})^l d'_p,\qquad
                       \sum_{p>p_*}(d'_p)^2\le C_l L^2 ,
$$

 where $d'_p$ is the norm in [(12.3.45)](#equation-a-martingale-formula-with-any-fixed-order-targets-and-conditional-estimates-2) of the increment at $w_v$ times $g(z,w_x)$. The square sum follows from [(12.3.43)](#equation-a-martingale-formula-with-any-fixed-order-the-coefficient-martingales-2)--[(12.3.46)](#equation-a-martingale-formula-with-any-fixed-order-targets-and-conditional-estimates-3). On a block take $N=2^{i+1}$, sum the omitted $p>i+q$, and take the square sum over $i$. The triangle inequality for translates of $\ell^2$ bounds this by $C_l 2^{-lq}L$ in norm. Slot orthogonality is used at fixed $x$ before taking the supremum. All products start in slots $\ge R-l-1\ge R/2$.

Finally replace $w_v,R_v$ by $w_x,F(z,w_x)$ in the entire retained initial sum on each block. Use [(12.3.41)](#equation-a-martingale-formula-with-any-fixed-order-a-telescoping-identity), not a sum of individual errors. The $B_j$ coefficients are estimated by [(12.3.43)](#equation-a-martingale-formula-with-any-fixed-order-the-coefficient-martingales-2), their changes by the normalized derivative in [(12.3.43)](#equation-a-martingale-formula-with-any-fixed-order-the-coefficient-martingales-2) times $C\operatorname{dist}(x,v)$, with the supremum estimate across the cut. The bounded $Y_j$ have the same derivative control by Bernstein. In every occurrence of the row use the preceding cutoff at $N=2^{i+1}$. Each projected change costs at most $C_l L\sqrt{2^{i+1} b}$ by [(12.3.46)](#equation-a-martingale-formula-with-any-fixed-order-targets-and-conditional-estimates-3). Square summation gives the second term of [(12.3.47)](#equation-a-martingale-formula-with-any-fixed-order-the-retained-expressions). The argument may first be applied to finite truncations. At $b=0,T=\infty$ the exact product and the omitted errors are square summable in slots, and no change of angle is needed. This proves [(12.3.47)](#equation-a-martingale-formula-with-any-fixed-order-the-retained-expressions).

<a id="lemma-a-localized-correction-for-a-narrower-porous-law"></a>

### Lemma 12.3.8. A localized correction for a narrower porous law

Use [Lemma 12.3.6](#lemma-local-angular-norms-and-masking-the-high-slots), [Lemma 12.3.7](#lemma-a-martingale-formula-with-any-fixed-order-of-cancellation) and [§12.1](#section-division-on-a-porous-support). All three inputs of [§12.1](#section-division-on-a-porous-support) are as stated there, with no endpoint hypothesis.

<a id="part-a-localized-correction-for-a-narrower-the-correction"></a>

#### (i) The correction

Let $W\ge\sigma_a$ be a sum as in [Lemma 12.3.6](#lemma-local-angular-norms-and-masking-the-high-slots), $R=2^{p_*}$, $A=Ra$. For fixed $B\ge0,L_0\ge1$ take $g$ as in [(12.3.44)](#equation-a-martingale-formula-with-any-fixed-order-targets-and-conditional-estimates) with

$$
L=L_0(1+\log A)^B.
$$

 Fix $\epsilon>0$. For all sufficiently large $A$, choose $\kappa(A)>0$, bounded below on bounded subintervals of the allowed range. Let $0<b\le a,\ T\ge R$ dyadic with $Tb\le\kappa(A)$, or $b=0,\ T=\infty$. There is a common physical column $J_1$ supported in slots $[R/2,T)$ with

<a id="equation-a-localized-correction-for-a-narrower-porous-the-correction"></a>

$$
\begin{aligned}
      \sup_{0\le t\le b}\|P_{<T}(g-FJ_1)\|_{\sigma_t}
                                                &\le\epsilon,\\
      \|J_1\|_W\le\epsilon,\qquad
       \sup_{0\le t\le b}\|J_1\|_{\sigma_t}&\le C L,\\
      X_\infty(b,W;J_1)\le\epsilon,\qquad
       X_\infty(b,\sigma_b;J_1)&\le C L\qquad (b>0).
 \end{aligned}
\tag{12.3.48}
$$

 The threshold and constants may depend on $B,L_0,\epsilon$, the porosity, $m,\delta$ and the bound on the number of terms in [(12.3.44)](#equation-a-martingale-formula-with-any-fixed-order-targets-and-conditional-estimates). No number of roots, individual mass or absolute width enters these choices.

<a id="part-a-localized-correction-for-a-narrower-quantitative-dependence-of-the-angular-interpolation"></a>

#### (ii) Quantitative dependence of the angular interpolation

Here is the version of [(12.1.5)](#equation-division-on-a-porous-support-approximating-all-the-cells-at-one) used below. Write $N=2^p$. For an integer $l\ge1$, $0<c\le1$ and

$$
C_l c^{-2/\beta}\le K\le N/16,
$$

 there are polynomials $L_I$ of powers $l+1,\ldots,\lfloor cN\rfloor$ for the cells $I$ at level $p$, with

<a id="equation-a-localized-correction-for-a-narrower-porous-quantitative-dependence-of-the-angular-interpolation"></a>

$$
\begin{aligned}
 |L_I(x)-1_I(x)|&\le C_l e^{-\alpha c K^\beta} k_I(x)
                                                       &&(x\in E),\\
 |L_I(x)|+N^{-1}|L'_I(x)|&\le C_l e^{C_l K} k_I(x)
                                                       &&(x\in\mathbb T),
 \quad k_I(x)=(1+N\operatorname{dist}(x,v_I))^{-3}.
 \end{aligned}
\tag{12.3.49}
$$

 Here $v_I$ is a representative, $0<\beta<1$ depends only on porosity, and constants besides $c,K,N$ may depend on $l$ and porosity. The same holds with all powers negated by conjugation.

For precision about the dependence on $c$, use the proof of [§12.1(iii)](#subsection-division-on-a-porous-support-growth-of-an-interpolation-polynomial)––[§12.1(iv)](#subsection-division-on-a-porous-support-local-interpolation-with-controlled-extension). Keep its fixed window parameter, denoted here by $A_w>100$. Use $n=\lfloor\gamma_0 c K\rfloor$ Fekete nodes, with $\gamma_0>0$ sufficiently small and independent of $c$. Use the same window exponent $h=\lfloor cK/(8(A_w+1))\rfloor$ and replace the leading power $n+2$ by $n+l+1$. The estimate for the positive harmonic function $G$ in [(12.1.8)](#equation-division-on-a-porous-support-growth-of-an-interpolation-polynomial)--[(12.1.10)](#equation-division-on-a-porous-support-local-interpolation-with-controlled-extension) is independent of $n,c$: its value at $2i$ is bounded below for $n\ge2$ by [(12.1.8)](#equation-division-on-a-porous-support-growth-of-an-interpolation-polynomial) after the additive correction. The path and Poisson constants are unchanged. In passing back to $g$ the additive loss is $O((\log K)/(cK))$. Since $cK^\beta\ge C_l^{\beta/2}K^{\beta/2}$ in our range, the loss is absorbed in $K^{\beta-1}$. Thus the interpolation error has exponent $-\alpha c K^\beta$. The changed leading power still makes the reciprocal of the window uniformly bounded on and inside the contour since $n+l+1=O_l(K)$. With $\gamma_0$ small, $h$ exceeds $n$ by a fixed positive multiple of $cK$. The exterior tail bound in [§12.1](#section-division-on-a-porous-support) is $C e^{-\alpha' cK} t^{n-h}$ for $t\ge1$. It absorbs the localization factor there, as does the preceding error on the central arc. The largest degree $2n+l+1+h(\lceil A_w N/K\rceil-1)$ is at most $cN$ after increasing $C_l$. The crude bound for the interpolant on the central arc is $C e^{C_l K}$. The derivative estimate is unchanged by the same smooth convolution as in [§12.1](#section-division-on-a-porous-support). This proves [(12.3.49)](#equation-a-localized-correction-for-a-narrower-porous-quantitative-dependence-of-the-angular-interpolation) with the displayed threshold.

<a id="part-a-localized-correction-for-a-narrower-conversion-of-the-retained-sum"></a>

#### (iii) Conversion of the retained sum

Use [(12.3.47)](#equation-a-martingale-formula-with-any-fixed-order-the-retained-expressions) with parameters $l,q$ fixed below. Put

$$
c=2^{-q-4},\qquad N=2^p,\qquad L_p=cN.
$$

 Here $L_p$ is an integer once $R$ is large and $p\ge p_*$. The retained slots at level $p$ are the interval $[\max(R/2,2^{p-q}),T)$. At $s=w_x,\ R_0=F(z,w_x)$ the entire level times $g$ on cell $I$ is one field $D_{p,I}(z,w_x)$. In the ordinary $z,w$ variables, $\varphi^{l+1}D_{p,I}$ is in product Hardy space. This uses the polynomial extension of the disk inverse in [Lemma 12.3.7](#lemma-a-martingale-formula-with-any-fixed-order-of-cancellation), so it needs no replacement of fractional phases after multiplication by a variable target.

In the $w^r$ basis split the angular powers of $D_{p,I}$ by a smooth cutoff retaining $j\le L_p$, supported at $j\le2L_p$ on the nonnegative powers. Denote the low and complementary parts by $D^-_{p,I},D^+_{p,I}$, respectively. Replace the indicator $1_I(v)$ on these parts by $L_I(x)$ and $\overline{L_I(x)}$, respectively, then project onto the retained interval. The angular exponents of $D_{p,I}$ satisfy $j\ge0$ and $n\ge j-l-1$ in slot $n$ by applying [(12.1.11)](#equation-division-on-a-porous-support-which-coefficients-come-from-the-bidisk) after multiplication by $\varphi^{l+1}$. For the low part the new exponent is between zero and $3L_p\le 2^{p-q}$, hence permitted in every retained slot. On the complementary part it is $j-k$ where $j\ge L_p,\ l+1\le k\le L_p$, so $0\le j-k\le n$. These checks give physical terms. They apply directly to each finite slot truncation, since a given slot of $D_{p,I}$ has only finitely many angular degrees.

For the estimates suppose $L_p a\ge1$. At each coarse cell $J\in\mathcal I_a$,

<a id="equation-a-localized-correction-for-a-narrower-porous-conversion-of-the-retained-sum"></a>

$$
\sup_{x\in J,I}\big(|D^-_{p,I}|_x+|D^+_{p,I}|_x\big)
                \le D_J,\qquad \sum_J W(J)D_J^2\le C_l L^2 .
\tag{12.3.50}
$$

 The field before splitting is a bounded polynomial expression in $F$ and the bounded extended columns and increments, times $g$. Use [(12.3.44)](#equation-a-martingale-formula-with-any-fixed-order-targets-and-conditional-estimates) and the cell envelope for the angular cutoff in [Lemma 12.3.6(i)](#part-local-angular-norms-and-masking-the-norms). The same envelope may be used for all $p$; it also bounds the supremum on a fixed number of neighboring cells. For fields prior to finite projection the fiber norm is taken using their continuous-in-angle representatives. The target in [(12.3.44)](#equation-a-martingale-formula-with-any-fixed-order-targets-and-conditional-estimates) has this property by the conditions there.

By separation, $\sum_I k_I(x)\le C$ uniformly. The two bounds in [(12.3.49)](#equation-a-localized-correction-for-a-narrower-porous-quantitative-dependence-of-the-angular-interpolation), applied first at $v$ and then integrated along the arc to $x$, give

$$
\sum_I|L_I(x)-1_I(v)|
       \le C_l\big(e^{-\alpha cK_p^\beta}
                  + e^{C_l K_p}\min(1,N\operatorname{dist}(x,v))\big)
$$

 for a common $K_p$ at level $p$. The conjugate satisfies the same bound. Apply [(12.3.50)](#equation-a-localized-correction-for-a-narrower-porous-conversion-of-the-retained-sum) before slot projection and use [(12.3.38)](#equation-local-angular-norms-and-masking-the-high-geometry-and-transfer-between-widths-2), allowing $\operatorname{dist}(x,u)\le b$ as in [(12.3.45)](#equation-a-martingale-formula-with-any-fixed-order-targets-and-conditional-estimates-2). The error of this conversion in $\mathcal N_t$, uniformly over $0\le t\le b$, is bounded by

<a id="equation-a-localized-correction-for-a-narrower-porous-conversion-of-the-retained-sum-2"></a>

$$
C_l L\big(e^{-\alpha cK_p^\beta}
                         + e^{C_l K_p}\sqrt{Nb}\big).
\tag{12.3.51}
$$

 This is charged once for an entire level of slots.

On the older measure $W$ there is a different estimate. By separation the sum of the $k_I(x)$ is at most $C(1+N\operatorname{dist}(x,E))^{-2}$. For $Nb\le1$ this bound changes by a factor at most four when moving within a $b$-cell. By [(12.3.37)](#equation-local-angular-norms-and-masking-the-high-geometry-and-transfer-between-widths) its square has average at most $C (Na)^{-\lambda}$ on every $a$-cell, decreasing $\lambda$ to be below one if necessary. Indeed split distances at $2^j/N$, using the geometric fourth-power decay on the outer intervals. Use [(12.3.33)](#equation-local-angular-norms-and-masking-the-high-norms), [(12.3.49)](#equation-a-localized-correction-for-a-narrower-porous-quantitative-dependence-of-the-angular-interpolation)--[(12.3.50)](#equation-a-localized-correction-for-a-narrower-porous-conversion-of-the-retained-sum) and nested grids. The full converted level costs at most

<a id="equation-a-localized-correction-for-a-narrower-porous-conversion-of-the-retained-sum-3"></a>

$$
C_l L e^{C_l K_p}(Na)^{-\lambda/2}
\tag{12.3.52}
$$

 in $X_\infty(b,W)$ at positive $b$, or in the old $L^2$ norm at zero width. The constants do not depend on the smallest cell mass. This estimate uses the porosity of the support of the finer law. The old measure only needs the comparability [(12.3.33)](#equation-local-angular-norms-and-masking-the-high-norms).

<a id="part-a-localized-correction-for-a-narrower-choosing-the-parameters"></a>

#### (iv) Choosing the parameters

Take $\omega=\beta/8$, and fix $l$ so large that $l\omega>B+1$. For large $A=Ra$ choose

$$
q=\max(2,\lceil\omega\log_2\log(e+A)\rceil),\qquad
    K_*=\lceil\sqrt{\log(e+A)}\rceil .
$$

 Consequently $L2^{-lq}\to0,\ cA\to\infty$, and $K_*/c^{-2/\beta}\to\infty$. At finite $T=2^J$ put $P=J+q$, and use

$$
K_p=K_*+\lfloor\tau\min(p-p_*,P-p)\rfloor ,
$$

 omitting $P-p$ in the infinite case. Choose $\tau>0$ so small that $C_l\tau<\min(1,\lambda)(\log 2)/4$, increasing $C_l$ beforehand to cover [(12.3.51)](#equation-a-localized-correction-for-a-narrower-porous-conversion-of-the-retained-sum-2)--[(12.3.52)](#equation-a-localized-correction-for-a-narrower-porous-conversion-of-the-retained-sum-3). For all retained levels this gives $C_l c^{-2/\beta}\le K_p\le 2^p/16$, since $R\ge A$ and the sequence grows at most linearly from $K_*$.

The sum of the first terms of [(12.3.51)](#equation-a-localized-correction-for-a-narrower-porous-conversion-of-the-retained-sum-2) is bounded by

$$
C_l L(1+c^{-1/\beta}) e^{-(\alpha/2)cK_*^\beta}=o(1).
$$

 To see this, count at most two copies of each distance from the ends, split the exponent in half and compare the remaining series to an integral. Here $c K_*^\beta$ grows at least as a constant times $(\log(e+A))^{3\beta/8}$. The sum of [(12.3.52)](#equation-a-localized-correction-for-a-narrower-porous-conversion-of-the-retained-sum-3) is at most $C_l L e^{C_l K_*} A^{-\lambda/2}=o(1)$. For the remaining terms of [(12.3.51)](#equation-a-localized-correction-for-a-narrower-porous-conversion-of-the-retained-sum-2), use $2^P=2^q T$ and the geometric bound from the other end. They cost at most

$$
C_l L e^{C_l K_*}\sqrt{2^q Tb}.
$$

 Take for instance $\kappa(A)=2^{-q-2} e^{-(2C_l+4)K_*}$. This ensures $Nb\le1$ on every retained level and makes the last bound tend to zero. All these limits are uniform as $A$ increases, with all earlier constants fixed. They also control the errors in [(12.3.47)](#equation-a-martingale-formula-with-any-fixed-order-the-retained-expressions).

Sum the converted terms to obtain $J_1$. Equations [(12.3.47)](#equation-a-martingale-formula-with-any-fixed-order-the-retained-expressions) and [(12.3.51)](#equation-a-localized-correction-for-a-narrower-porous-conversion-of-the-retained-sum-2) give the first assertion of [(12.3.48)](#equation-a-localized-correction-for-a-narrower-porous-the-correction) and the fine norm bounds by [(12.3.45)](#equation-a-martingale-formula-with-any-fixed-order-targets-and-conditional-estimates-2), since $F$ is contractive and slot projections act fiberwise. Estimate [(12.3.52)](#equation-a-localized-correction-for-a-narrower-porous-conversion-of-the-retained-sum-3) gives the old norm bounds. For $b=0$ there are only finitely many levels on each finite set of slots. The full vector is square summable by [(12.3.47)](#equation-a-martingale-formula-with-any-fixed-order-the-retained-expressions), summability of [(12.3.51)](#equation-a-localized-correction-for-a-narrower-porous-conversion-of-the-retained-sum-2) on the singular law, and [(12.3.52)](#equation-a-localized-correction-for-a-narrower-porous-conversion-of-the-retained-sum-3) on $W$. Truncating in slots proves membership in the common closure. This completes the proof of [(12.3.48)](#equation-a-localized-correction-for-a-narrower-porous-the-correction).

<a id="theorem-uniform-weighted-approximation-for-any-fixed-number-of-poisson-widths"></a>

### Theorem 12.3.9. Uniform weighted approximation for any fixed number of Poisson widths

We combine [Lemma 12.3.6](#lemma-local-angular-norms-and-masking-the-high-slots), [Lemma 12.3.7](#lemma-a-martingale-formula-with-any-fixed-order-of-cancellation) and [Lemma 12.3.8](#lemma-a-localized-correction-for-a-narrower-porous-law). The three parts use [§12.1](#section-division-on-a-porous-support) for the slot rule, angular interpolation, root inverse and high correction. This proof needs only the first two inputs in [§12.1(i)](#subsection-division-on-a-porous-support-three-auxiliary-estimates). The power estimate [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) is unnecessary here.

<a id="part-uniform-weighted-approximation-for-any-fixed-result"></a>

#### (i) Result

Fix $m\ge1,\ 0<\delta\le1$, a porosity $a_0>0$, an integer $r\ge1$ and an accuracy $\epsilon>0$. Suppose

$$
F\in A(\mathbb D^2)^{1\times m},\qquad
   \delta\le |F(z,w)|\le1\quad ((z,w)\in\overline{\mathbb D}^{\,2}).
$$

 For a disk inner function $\varphi$ and $d\ge1$, let $\mu(\nu,t)$ denote the law given by independent Haar $z$ and $u\sim\sigma_t=P_t*\nu$, with $w$ uniform among the roots of $w^d=\varphi(z)u$. At $t=0$ take $u\sim\nu$. Here the $t$'s are widths, with radius $1-t$. For each $1\le i\le r$, take an arbitrary probability $\nu_i$ on an $a_0$-porous compact set $E_i$ and $0\le t_i\le1$. Put

$$
\mu=dm_0^2+\sum_{i=1}^r\mu(\nu_i,t_i).
$$

 Then a single algebra column $G$ satisfies

<a id="equation-uniform-weighted-approximation-for-any-fixed-number-result"></a>

$$
\|G\|_{L^2(\mu)}\le K(m,\delta,a_0,r,\epsilon),
           \qquad \|1-FG\|_{L^2(\mu)}\le\epsilon .
\tag{12.3.53}
$$

 The degree $d$, inner function, supports, masses, widths and all ratios of the widths are free. This includes simultaneous control on the corresponding singular laws at zero width. There is no claim of a budget independent of $r$.

The union of the $E_i$'s is uniformly porous with a constant depending on $a_0,r$: take nested subarcs successively avoiding each set, halving each guaranteed length if necessary. Thus we can take a common law $\nu=r^{-1}\sum\nu_i$ on a common porous set, since $\mu(\nu_i,t_i)\le r\mu(\nu,t_i)$. Repeated widths can be discarded at a cost depending only on $r$. Constant $\varphi$ is the product case treated in [Proposition 12.3.5(vi)](#part-simultaneous-approximation-on-porous-directions-and-removing-the-shift-and-covering-the-product-case) of [(12.3.24)](#equation-simultaneous-approximation-on-porous-directions-and-product-statement-and-notation). We assume a nonconstant inner function below and use common $\nu$, with the reduced porosity constant understood.

<a id="part-uniform-weighted-approximation-for-any-fixed-inductive-assertion"></a>

#### (ii) Inductive assertion

Start with width 1 for product Haar and add the other distinct widths in decreasing order, including zero only at the end. After $j$ additions at positive widths let $a$ be the smallest width so far and $W$ the sum of their angular laws including $\sigma_1=m_0$. For any fixed small $\eta_0>0$ we maintain a product Hardy column $V$ and residual $e=1-FV$ such that

<a id="equation-uniform-weighted-approximation-for-any-fixed-number-inductive-assertion"></a>

$$
\begin{aligned}
     X_s(a,W;V)&\le C_j s^{B_j}\qquad(s=2,4,8,\ldots),\\
     e&\text{ is supported in slots }0\le n<1/a,\\
     \max\left(\|e\|_W,\ \sup_{0\le t\le a}\|e\|_{\sigma_t}\right)
                                           &\le E_j .
 \end{aligned}
\tag{12.3.54}
$$

 The residual is a finite-slot vector. It uses its actual angular polynomials in the last supremum. There is no assertion about the trace of a general $V$ on a singular law. We can take $E_0=0,\ E_{j+1}=2 E_j+4\eta_0$. The bounds $C_j,B_j$ depend on the fixed data and $\eta_0,j$, independent of the widths. In the final step at zero we only require the sum norm of $V$ and the corresponding error bound.

To start, use [Lemma 12.1.2](#lemma-product-hardy-division) with target 1. The angular Riesz estimate in [Lemma 12.3.6](#lemma-local-angular-norms-and-masking-the-high-slots) at $a=1$ gives the first line with $B_0=1$. The residual vanishes. This direct initialization eliminates the auxiliary power and its subsequent removal in [§12.1](#section-division-on-a-porous-support).

<a id="part-uniform-weighted-approximation-for-any-fixed-one-step"></a>

#### (iii) One step

Suppose the next width is $0\le b<a$. Choose a large fixed $A_0$ and take $R$ to be the smallest dyadic number with $Ra\ge A_0$. Thus $A_0\le A=Ra<2A_0$. Write $U=P_{<R}V$. By [(12.3.35)](#equation-local-angular-norms-and-masking-the-high-norms-3),

$$
X_\infty(a,W;U)\le C(1+\log A)^{B_j}.
$$

 Let $D=P_{<R} F U$. Then $D=1-e$, since multiplication by $F$ cannot lower slots and $R\ge1/a$. This is a polynomial identity in the angular variable in the root basis. The same bound holds for $D$ by fiber contractivity. Thus

<a id="equation-uniform-weighted-approximation-for-any-fixed-number-one-step"></a>

$$
g=F U-D=P_{\ge R}F U
\tag{12.3.55}
$$

 satisfies [(12.3.44)](#equation-a-martingale-formula-with-any-fixed-order-targets-and-conditional-estimates), with $k=m+1,\ B=B_j$, and $L_0$ depending only on the inductive constants. Indeed $U,D$ are polynomials in $w$ of degree $<dR$ with $H^2_z$ coefficients by the slot rule, and the external factors are the entries of the original $F$ and $-1$. The first $R$ slots of $g$ vanish for every angle, because they are angular polynomials vanishing almost everywhere for Haar.

Take $A_0$ large enough for [(12.3.48)](#equation-a-localized-correction-for-a-narrower-porous-the-correction) with tolerance $\eta_0$ and for both small bounds in [(12.3.40)](#equation-local-angular-norms-and-masking-the-high-application-to-a-full-tail) to be at most $\eta_0$. In [(12.3.48)](#equation-a-localized-correction-for-a-narrower-porous-the-correction) choose a common $0<\kappa\le1$ smaller than every $\kappa(A)$ for $A_0\le A<2A_0$. This choice is independent of $a,b$. There are two cases.

**Comparable widths.** If $Rb>\kappa/2$, then $b>0$ and $a/b\le4A_0/\kappa$. Leave $V$ unchanged. We have $\sigma_b\le C(a/b)\sigma_a$ by comparing kernels, and refinement of cells gives the first line of [(12.3.54)](#equation-uniform-weighted-approximation-for-any-fixed-number-inductive-assertion) at the new width and sum with a fixed enlarged constant. The old residual is still supported below $1/b$. Its norm on the new component is bounded by $E_j$ directly from the old supremum. Thus [(12.3.54)](#equation-uniform-weighted-approximation-for-any-fixed-number-inductive-assertion) persists with the claimed error bound.

**Separated widths.** If $Rb\le\kappa/2$ and $b>0$, take $T$ the largest dyadic number at most $\kappa/b$. Then $T\ge R,\ \kappa/2<Tb\le\kappa$. At $b=0$ take $T=\infty$. Use the masked old tail $Z$ from [(12.3.40)](#equation-local-angular-norms-and-masking-the-high-application-to-a-full-tail) and the localized correction $J_1$ of [(12.3.48)](#equation-a-localized-correction-for-a-narrower-porous-the-correction) with target [(12.3.55)](#equation-uniform-weighted-approximation-for-any-fixed-number-one-step). Set

<a id="equation-uniform-weighted-approximation-for-any-fixed-number-one-step-2"></a>

$$
V'=U+Z-J_1,\qquad e'=1-F V'.
\tag{12.3.56}
$$

 On the old measure,

$$
\|P_{<T} e'\|_W\le E_j+
                 \|Z-P_{[R,T)}V\|_W+\|J_1\|_W\le E_j+2\eta_0 .
$$

 Only the high slots of $V$ at or above $T$ have been dropped without an estimate; these cannot contribute to the projection. On any $\sigma_t,\ 0\le t\le b$, use instead $1-FU=e-g$ to obtain

<a id="equation-uniform-weighted-approximation-for-any-fixed-number-one-step-3"></a>

$$
\|P_{<T} e'\|_{\sigma_t}
          \le E_j+\|P_{<T}(g-FJ_1)\|_{\sigma_t}
                      +\|Z\|_{\sigma_t}\le E_j+2\eta_0 .
\tag{12.3.57}
$$

 For $T=\infty$, [(12.3.38)](#equation-local-angular-norms-and-masking-the-high-geometry-and-transfer-between-widths-2), [(12.3.40)](#equation-local-angular-norms-and-masking-the-high-application-to-a-full-tail) and [(12.3.48)](#equation-a-localized-correction-for-a-narrower-porous-the-correction) also give a uniform bound for $\|V'\|_{W+\nu}$. In particular $U$ is controlled by its coarse suprema and $\nu(I)\le C\sigma_a(I)$ on coarse cells. All three terms in [(12.3.56)](#equation-uniform-weighted-approximation-for-any-fixed-number-one-step-2) are in the common physical closure. This completes the last step at zero.

For $b>0$, [(12.3.40)](#equation-local-angular-norms-and-masking-the-high-application-to-a-full-tail) and [(12.3.48)](#equation-a-localized-correction-for-a-narrower-porous-the-correction) give

$$
X_s(b,W+\sigma_b;V')\le C'_j(1+s)^{B_j+1}.
$$

 For $U$ here use [(12.3.38)](#equation-local-angular-norms-and-masking-the-high-geometry-and-transfer-between-widths-2) and its coarse supremum bound as just explained, since the finer grid is nested. The finite factor $(1+\log A)^{B_j}$ is uniformly bounded once $A_0$ is fixed. The same estimate holds for $P_{\ge T} e'$ by contractivity and the bound on the total mass. The new weight is a sum with minimum width $b$, so [(12.3.36)](#equation-local-angular-norms-and-masking-the-high-high-slot-division-retains-these-bounds) yields one column $Y$ with

$$
F Y=P_{\ge T} e',\qquad
                  X_s(b,W+\sigma_b;Y)\le C''_j(1+s)^{B_j+2}.
$$

 Now use $V'+Y$. The residual is precisely $P_{<T}e'$, supported below $1/b$. In [(12.3.57)](#equation-uniform-weighted-approximation-for-any-fixed-number-one-step-3) this polynomial expression is the representative used for all future widths. No evaluation of $Y$ on a singular law is involved. This proves [(12.3.54)](#equation-uniform-weighted-approximation-for-any-fixed-number-inductive-assertion) with $B_{j+1}=B_j+2$ and its stated error recurrence in both cases.

<a id="part-uniform-weighted-approximation-for-any-fixed-completion-and-transfer"></a>

#### (iv) Completion and transfer

Fix $\eta_0$ so that the finite error recurrence through $r$ steps is below the required tolerance after the domination in [Theorem 12.3.9(i)](#part-uniform-weighted-approximation-for-any-fixed-result), with slack for algebra approximation. All choices at a given step use earlier constants and the fixed $\eta_0$, without dependence on any future width. At the last positive width the $X_2$ bound is equivalent to the sum norm; at zero we have the direct sum norm bound. Take a common algebra approximant in that norm and use contractivity of $F$. This proves [(12.3.53)](#equation-uniform-weighted-approximation-for-any-fixed-number-result).

For every fixed $r$, if the polynomial parent density in the semigroup reduction satisfies [(12.1.30)](#equation-division-on-a-porous-support-a-finite-comparison-independent-of-the) and its law is dominated by $D_0\mu$ above, [(12.3.53)](#equation-uniform-weighted-approximation-for-any-fixed-number-result) and [(12.1.31)](#equation-division-on-a-porous-support-a-finite-comparison-independent-of-the-2) give a single budget in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) depending only on the displayed fixed parameters, the sampling constant and $D_0$. The gap is on the parent bidisk row. Both the number of atoms within each width and the ratio of the largest positive width to the smallest may be arbitrarily large.

The constants obtained by this induction have no demonstrated bound as the number of widths grows. A general direction law also need not have a porous support before smoothing. The unrestricted semigroup estimate, $B_z=0$, and strictness under failure remain unresolved.

<a id="section-exact-columns-centering-and-a-haar-component"></a>

## 12.4. Exact columns, centering and a Haar component

At zero width the exterior product estimate gives an exact weighted solution in [Proposition 12.4.1](#proposition-exact-division-on-a-porous-set-of-directions). Centering the negative frequencies is the additional step used to incorporate a Haar component and to compare several smoothed laws.

<a id="proposition-exact-division-on-a-porous-set-of-directions"></a>

### Proposition 12.4.1. Exact division on a porous set of directions

**The zero-width estimate can be made exact in the weighted Hardy closure.** The row can have any fixed length. The constants are uniform in the root degree and in the inner function. The proof works by approximating an exterior product. The error is used to bound the norm of an exact solution, so it only has to be bounded, not arbitrarily small.

We use the slot rule and the two division inputs of [§12.1](#section-division-on-a-porous-support), [Lemma 12.3.7](#lemma-a-martingale-formula-with-any-fixed-order-of-cancellation), and [(12.3.49)](#equation-a-localized-correction-for-a-narrower-porous-quantitative-dependence-of-the-angular-interpolation). We recall all uses below. The power transfer [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) is not needed.

<a id="part-exact-division-on-a-porous-set-statement"></a>

#### (i) Statement

Let $\nu$ be any probability supported on a compact $a$-porous subset $E$ of the unit circle, $a>0$. Take $z$ Haar and $x$ of law $\nu$ independently, and $w$ uniform among the roots of $w^d=\varphi(z)x$ for a disk inner $\varphi$ and integer $d\ge1$. Denote this probability by $\mu$, and the closure of the bidisk algebra in $L^2(\mu)$ by $\mathcal H_\mu$. For $F\in A(\mathbb D^2)^{1\times m}$ satisfying $\delta\le |F|\le1$ on the closed bidisk, we have

<a id="equation-exact-division-on-a-porous-set-of-statement"></a>

$$
\boxed{\quad
 h(z,w)=\sum_{r=0}^{d-1} w^r h_r(z),\quad
 \sum_{r=0}^{d-1}\|h_r\|_{H^2_z}^2\le1
 \quad\Longrightarrow\quad
 FG=h,\quad G\in\mathcal H_\mu^m,\quad
 \|G\|_\mu\le C_{m,\delta,a}.\quad}
\tag{12.4.1}
$$

 The target norm here is exactly its $L^2(\mu)$ norm by root orthogonality. In particular this includes 1. The solution can be chosen linearly on this target space by taking the minimum norm one. It is not asserted here that the same bound holds for every target of unit norm in the whole closure.

If $\varphi$ is constant, the measure is a product. Use that the $w$-support misses an arc. Analytic polynomials are dense in its continuous functions by polynomial approximation on a proper closed subset of a circle (or approximate $1/w$ there and use trigonometric polynomials). Use bounded, measurable disk inverses in $z$ for each $w$ from disk corona, chosen by a finite cover of the $w$-circle and correction by the nearby pairing. Multiplying the input by that column gives the claimed solution in $L^2_w(H^2_z)$, which is this closure. Assume $\varphi$ nonconstant henceforth.

<a id="part-exact-division-on-a-porous-set-an-exact-ambient-inverse-with-well-controlled-partial-sums"></a>

#### (ii) An exact ambient inverse with well controlled partial sums

We can take $E=\operatorname{supp}\nu$. Use the cut in a gap of $E$, and write $w_x=\xi x^{1/d}$, with $\xi^d=\varphi(z)$, using the uniform roots. At each $x$, the orthonormal root basis $w_x^r,\ 0\le r<d$, identifies the fiber space with $d$ copies of $L^2_z$. Write $|f|_x$ for its Hilbert norm. Use the bilateral Wold decomposition $\bigoplus_{n\in\mathbb Z}\varphi^n K_\varphi$ in each copy, and denote the slot projections by $P_J$, for an index set $J$. Slot $n$ of a product Hardy function has $n\ge0$ and is an analytic polynomial in $x$ of degree at most $n$ in this basis. Conversely each such slot belongs to $\mathcal H_\mu$, by writing $x^j\varphi^n=w^{dj}\varphi^{n-j}$ there and approximating the remaining $z$-coefficients in $H^2_z$. For a general product Hardy function this rule holds for Haar-a.e. angle. For functions approximable uniformly in boundary essential supremum by polynomials in $w$ with bounded analytic coefficients of $z$, it holds on every angular fiber, by direct substitution and passage to the limit. This includes all fixed-cell products used below after clearing their negative powers of $\varphi$. A product Hardy function divided by $\varphi^k$ starts in slot $-k$ and has angular degree at most $n+k$ at slot $n$. Multiplication of two bounded analytic factors after such divisions adds the lower bounds, with a possible extra nonnegative carry. The rule is valid on $H^2$ inputs by continuity.

Take a positive integer $l$ to be fixed below. Recall the inverse supplied by [Theorem 30.3.1](cyclic-and-branched-covers.md#theorem-uniform-matrix-inverses-on-branched-covers) and [(12.1.16)](#equation-division-on-a-porous-support-an-inverse-on-each-set-of). It gives $\mathcal Y_v(z,s)$, polynomial in $s$ of degree $<2d$, uniformly bounded on the unit circle, with coefficients in $\bar\varphi H^\infty_z$ and

$$
F(z,w_v)\mathcal Y_v(z,w_v)=1
                       \quad\text{for a.e. }(z,\xi,v).
$$

 The formula is $(\varphi v)^{-1}\mathcal T_d Z(z,v)$ of [Lemma 12.3.7](#lemma-a-martingale-formula-with-any-fixed-order-of-cancellation), where the matrix inverse need not commute with the cyclic shift. On the chain partitions $\mathscr P_p$ of [§12.1](#section-division-on-a-porous-support) with cells of diameter at most $2^{-p}$, let $Y_p(z,s,x)$ be the conditional mean of $\mathcal Y_v(z,s)$ on the cell containing $x$. All these polynomials have the same bounds. Put $d_p=Y_p-Y_{p-1}$. Use $p=0$ for the single initial cell (a fixed finite number of initial levels may be absorbed there). In expressions at $x$, set $s=w_x,\ R=F(z,w_x),\ e_p=1-RY_p$, and set

<a id="equation-exact-division-on-a-porous-set-of-an-exact-ambient-inverse-with-well"></a>

$$
H_0=(1+e_0+\cdots+e_0^l)Y_0,\qquad
 H_p=\left(\sum_{i=0}^l e_p^i e_{p-1}^{l-i}\right)d_p,\qquad
                        A_j=\sum_{p=0}^j H_p.
\tag{12.4.2}
$$

 The identity [(12.3.41)](#equation-a-martingale-formula-with-any-fixed-order-a-telescoping-identity) gives $A_j=(1+e_j+\cdots+e_j^l)Y_j-D B_j$, where $D=\iota_R$ and

$$
B_j=\sum_{p=1}^j
 \frac{P(e_p)-P(e_{p-1})}{e_p-e_{p-1}}Y_{p-1}\wedge d_p,
                          \qquad P(t)=1+\cdots+t^l .
$$

 Use the polynomial divided difference even at equal arguments. The coefficient bounds [(12.3.43)](#equation-a-martingale-formula-with-any-fixed-order-the-coefficient-martingales-2) apply before evaluating $s=w_x$. For each fixed $z,\xi$, martingale orthogonality at fixed $s$ and the one-dimensional Sobolev estimate on the arc of length $2\pi/d$ give convergence in $L^2_\nu$ of the coefficients of $B_j$ as formal polynomials in $R$, uniformly on that arc in the sense of the squared supremum norm. The predictable terms are martingale transforms and the rest are bounded by a constant times sums of squares of increments, as in [(12.3.42)](#equation-a-martingale-formula-with-any-fixed-order-the-coefficient-martingales). The same arc argument applies to the $Y_j$, whose limit evaluated at $w_x$ is $\mathcal Y_x(z,w_x)$ by martingale convergence. Consequently

<a id="equation-exact-division-on-a-porous-set-of-an-exact-ambient-inverse-with-well-2"></a>

$$
A_j\longrightarrow A\quad\text{in }L^2(\mu)^m,\qquad
         F A=1,\qquad
         \mathbb E_\nu |A(z,\xi x^{1/d})|^2\le C_l
                     \quad\text{for a.e. }z,\xi .
\tag{12.4.3}
$$

 Here and below the constants can also depend on $m,\delta,a$. In particular

<a id="equation-exact-division-on-a-porous-set-of-an-exact-ambient-inverse-with-well-3"></a>

$$
\|A h\|_\mu\le C_l .
\tag{12.4.4}
$$

 Indeed for fixed $z$, on each of the $d$ arcs with endpoints given by the cut and the roots, bound the supremum squared of $h$ by a constant times the normalized arc integral of $|h|^2+d^{-2}|\partial_\theta h|^2$. Average the bounds over the $d$ roots. The arcs partition the circle, and Plancherel in $w$ bounds the result by $C\sum_r|h_r(z)|^2$. Use [(12.4.3)](#equation-exact-division-on-a-porous-set-of-an-exact-ambient-inverse-with-well-2). The argument includes $d=1$.

<a id="part-exact-division-on-a-porous-set-one-algebra-inverse-with-a-product-norm-bound"></a>

#### (iii) One algebra inverse with a product norm bound

First take polynomial $h_r$. There exists a column $V\in A(\mathbb D^2)^m$ with

<a id="equation-exact-division-on-a-porous-set-of-one-algebra-inverse-with-a-product"></a>

$$
FV=h,\qquad \|V\|_{L^2(dm_2)}\le C.
\tag{12.4.5}
$$

 Indeed ordinary product Hardy division, [Lemma 12.1.2](#lemma-product-hardy-division), gives a solution with this norm. Also $F$ has an algebra inverse $V_0$ of possibly very large norm, by the maximal ideal space of the bidisk algebra. Approximate the Hardy solution in product norm by a polynomial column $U$. Take $V=U+V_0(h-FU)$ with the approximation sufficiently close for this individual $V_0$, losing at most 1 in the bound. No supremum norm bound on $V$ is used in the uniform estimates.

For fixed $M\ge1$,

<a id="equation-exact-division-on-a-porous-set-of-one-algebra-inverse-with-a-product-2"></a>

$$
\sup_{x\in\mathbb T}|P_{<M}V|_x\le C\sqrt M.
\tag{12.4.6}
$$

 In fact the slot vector is a polynomial of angular degree $<M$ and has $L^2_x$ norm bounded by [(12.4.5)](#equation-exact-division-on-a-porous-set-of-one-algebra-inverse-with-a-product) when $x$ is Haar. Apply Cauchy–Schwarz to the coefficients. For clarity, using $V$ in the algebra ensures both that [(12.4.6)](#equation-exact-division-on-a-porous-set-of-one-algebra-inverse-with-a-product-2) refers to its actual values and that $A\wedge V$ is a well-defined $L^2(\mu)$ bivector, even though the norm of that product need not be uniform.

<a id="part-exact-division-on-a-porous-set-the-low-slot-error-improves-with-the-order"></a>

#### (iv) The low-slot error improves with the order

Write $k=l+1$, and let $N\ge1$. At $x$ in each cell and for every $p\ge2$, we have

<a id="equation-exact-division-on-a-porous-set-of-the-low-slot-error-improves-with"></a>

$$
|P_{<2N}(H_p\wedge V)|_x
                       \le C_l \sqrt N\,(N2^{-p})^l.
\tag{12.4.7}
$$

 As usual the estimate is for a.e. $x$; the same proof works where the root and mean identities have representatives. Each $H_p$ starts in slot $-k$. Thus the input $V$ may be projected to slots $<2N+k$ before multiplying. In $e_p$ and $e_{p-1}$ write

$$
1-RY_j=
     \mathbb E_{v\in I_j(x)}\big[
      (F(z,w_v)-F(z,w_x))\mathcal Y_v(z,w_v)
       + F(z,w_x)(\mathcal Y_v(z,w_v)-\mathcal Y_v(z,w_x))
                              \big] ,
                    \qquad j=p,p-1 ,
$$

 where the mean is normalized on the indicated cell. Cut off all row occurrences smoothly in $w$ through degree $d(2N+k+1)$ with support through twice this degree. The change in any one row starts in slot at least $2N+k+1$ even at $w_v$, since $w_v$ is $w_x$ times a scalar phase, with the same choice of $\xi$. All column factors together lose at most $k$ slots. The projected product is therefore unchanged. The cutoff row has a uniform supremum bound. Bernstein for it and for the polynomial extension of $\mathcal Y_v$ gives supremum bound $C_l N2^{-p}$ for each displayed mean after cutoff. The angles of $w_v,w_x$ differ by at most $C_a 2^{-p}/d$, by the cut in a fixed gap. Multiply the bounds, use the bounded $d_p$, and apply [(12.4.6)](#equation-exact-division-on-a-porous-set-of-one-algebra-inverse-with-a-product-2) with $M=2N+k$. This proves [(12.4.7)](#equation-exact-division-on-a-porous-set-of-the-low-slot-error-improves-with).

On any set of slots $n<2N$, [(12.4.7)](#equation-exact-division-on-a-porous-set-of-the-low-slot-error-improves-with) sums geometrically over $p>j$. The sum represents the projected difference between $A\wedge V$ and $A_j\wedge V$ by [(12.4.3)](#equation-exact-division-on-a-porous-set-of-an-exact-ambient-inverse-with-well-2) and boundedness of $V$ for the individual test. In particular

<a id="equation-exact-division-on-a-porous-set-of-the-low-slot-error-improves-with-2"></a>

$$
|P_{[N,2N)}((A-A_j)\wedge V)|_x
                    \le C_l\sqrt N\,(N2^{-j})^l\qquad(j\ge2).
\tag{12.4.8}
$$

<a id="part-exact-division-on-a-porous-set-producing-a-physical-bivector-on-the-support"></a>

#### (v) Producing a physical bivector on the support

Take the exponent $0<\beta<1$ from [(12.3.49)](#equation-a-localized-correction-for-a-narrower-porous-quantitative-dependence-of-the-angular-interpolation). Fix $\gamma=\beta/8$, and choose the integer $l$ large enough that $\gamma l\ge3$. For each sufficiently large dyadic $N=2^s$ put

$$
j=\lceil(1+\gamma)s\rceil,\quad M=2^j,\quad
                  c=N/(8M),\quad K=\lfloor M/32\rfloor .
$$

 Then $C_k c^{-2/\beta}\le K\le M/16$ for large $N$. Indeed $c^{-2/\beta}\le C N^{1/4}$, whereas $K\gtrsim N$. Use [(12.3.49)](#equation-a-localized-correction-for-a-narrower-porous-quantitative-dependence-of-the-angular-interpolation), with parameter $k$ in place of $l$ there, on the level $j$ cells $I$. This gives polynomials $L_I$ with powers in $[k+1,N/8]$ and

<a id="equation-exact-division-on-a-porous-set-of-producing-a-physical-bivector-on-the"></a>

$$
\sup_{x\in E}|L_I(x)-{\bf1}_I(x)|
                    \le C_k e^{-\alpha' N^{\beta-\gamma}}.
\tag{12.4.9}
$$

 Here $c K^\beta\gtrsim N^{\beta-\gamma}$, and conjugation gives the negative-power version. There are at most $C_a M$ cells because their mutual distances are at least a fixed multiple of $1/M$. We do not bound the labels off $E$.

On each $I$, keep the conditional coefficients in [(12.4.2)](#equation-exact-division-on-a-porous-set-of-an-exact-ambient-inverse-with-well) through level $j$ fixed to those of the cell and its ancestors, with $s=w$ as the polynomial variable and $R=F(z,w)$. This gives a field $A_{j,I}(z,w)$ with

$$
\varphi^k A_{j,I}\in H^\infty(\mathbb D^2)^m,\qquad
                 \|\varphi^k A_{j,I}\|_\infty\le C_l(1+j)
$$

 by the finite sum. Define the block

$$
D_I=P_{[N,2N)}(A_{j,I}\wedge V).
$$

 In the root basis its angular powers at slot $n$ lie between 0 and $n+k$. The product Haar norm of the block is at most $C_l(1+j)$, by [(12.4.5)](#equation-exact-division-on-a-porous-set-of-one-algebra-inverse-with-a-product) and the bound just proved. Split it into $D_I^-$ of powers at most $N/2$ and $D_I^+$ of the other powers, by ordinary angular Fourier projection. Both pieces have product norm at most the same bound, and so

<a id="equation-exact-division-on-a-porous-set-of-producing-a-physical-bivector-on-the-2"></a>

$$
\sup_x (|D_I^-|_x+|D_I^+|_x)
                         \le C_l(1+j)\sqrt N
\tag{12.4.10}
$$

 by Cauchy–Schwarz as in [(12.4.6)](#equation-exact-division-on-a-porous-set-of-one-algebra-inverse-with-a-product-2). The degree bound applies to the entire direct sum of the slots. There is no factor from the number of roots.

Put

$$
B_N=\sum_I\big( L_I D_I^-+\overline{L_I}D_I^+\big).
$$

 All powers at slot $n$ are now between 0 and $n$. For the first piece the upper bound is $N/2+N/8\le n$; for the second, the shift down is at most $N/8$ and at least $k+1$. Thus $B_N$ is physical. Combining [(12.4.8)](#equation-exact-division-on-a-porous-set-of-the-low-slot-error-improves-with-2)–[(12.4.10)](#equation-exact-division-on-a-porous-set-of-producing-a-physical-bivector-on-the-2) gives

<a id="equation-exact-division-on-a-porous-set-of-producing-a-physical-bivector-on-the-3"></a>

$$
\begin{aligned}
 \|P_{[N,2N)}(A\wedge V)-B_N\|_\mu
   &\le C_l\sqrt N\,(N/M)^l
      + C_l M(1+j)\sqrt N\,e^{-\alpha' N^{\beta-\gamma}}\\
   &\le C_l N^{-2}.
 \end{aligned}
\tag{12.4.11}
$$

 In this comparison the actual $A_j\wedge V$ at $x\in I$ is evaluated by the field from that cell. Projection in the slots commutes with multiplication by its scalar angular indicator. The estimates of $D_I^\pm$ are made *before* multiplying by the labels.

For the finitely many earlier slots, including all negative ones, put the approximant equal to zero. Indeed $A$ starts in slot $-k$, and below the fixed first dyadic threshold the norm of $A\wedge V$ is bounded in terms of the fixed parameters: use [(12.4.7)](#equation-exact-division-on-a-porous-set-of-the-low-slot-error-improves-with) for the tail $p>2$ and [(12.4.6)](#equation-exact-division-on-a-porous-set-of-one-algebra-inverse-with-a-product-2) and the fixed supremum bounds for the first terms. By [(12.4.11)](#equation-exact-division-on-a-porous-set-of-producing-a-physical-bivector-on-the-3) the sum $B=\sum_N B_N$ converges in the physical closure. To see convergence, $A\wedge V\in L^2(\mu)$ for this individual test, its projected blocks are orthogonal, and the errors are summable. We have proved

<a id="equation-exact-division-on-a-porous-set-of-producing-a-physical-bivector-on-the-4"></a>

$$
\|A\wedge V-B\|_\mu\le C_{m,\delta,a}.
\tag{12.4.12}
$$

 There is no need for a uniform bound on $\|B\|_\mu$ itself.

<a id="part-exact-division-on-a-porous-set-returning-to-the-exact-equation"></a>

#### (vi) Returning to the exact equation

Use $D(A\wedge V)=(F A)V-A(FV)=V-A h$ and $D^2=0$. The desired column is

$$
G=V-D B=A h+D(A\wedge V-B).
$$

 It is physical by the first expression and satisfies $F G=h$ exactly. Its norm is uniformly bounded by the second expression, [(12.4.4)](#equation-exact-division-on-a-porous-set-of-an-exact-ambient-inverse-with-well-3), [(12.4.12)](#equation-exact-division-on-a-porous-set-of-producing-a-physical-bivector-on-the-4) and $\|D\|\le1$ pointwise. This proves [(12.4.1)](#equation-exact-division-on-a-porous-set-of-statement) for polynomial coefficient targets. The kernel of multiplication by $F$ on $\mathcal H_\mu^m$ is closed. Project the solutions orthogonally off the kernel to obtain a unique linear right inverse on those polynomial targets, still with the stated bound. Continuity gives all the targets of [Proposition 12.4.1(i)](#part-exact-division-on-a-porous-set-statement).

In particular the estimate for target 1 means a single fixed budget with zero infimum of the residual over algebra columns (enlarge the budget by 1 for approximation). This conclusion concerns the indicated singular measures, with domination also allowed at the cost of the square root of the domination constant. The exactness is in the Hilbert space, not an assertion of uniformly bounded holomorphic division on the bidisk. In [(12.4.9)](#equation-exact-division-on-a-porous-set-of-producing-a-physical-bivector-on-the) the growth outside $E$ may be exponential. Adding even a positive Haar background requires an additional argument for this proof. Nothing in the reasoning controls the limit as the porosity tends to zero.

<a id="lemma-centering-the-negative-frequencies-on-a-moving-root-fiber"></a>

### Lemma 12.4.2. Centering the negative frequencies on a moving root fiber

We use the notation of [Proposition 12.4.1](#proposition-exact-division-on-a-porous-set-of-directions), including a bidisk algebra row $F$ of length $m$ with $\delta\le |F|\le1$ on the closed bidisk, $D=\iota_F$, an arbitrary nonconstant inner $\varphi(z)$, and $w_x=\xi x^{1/d},\ \xi^d=\varphi(z)$, with uniform roots. Use the $w_x^r,\ 0\le r<d$ basis, so fiber norms $|\cdot|_x$ refer to the fixed Hilbert space of $d$ copies of $L^2_z$. Write $P_J$ for the projections onto $\varphi$-slots $n\in J$ in this space. Angular polynomials and changes of angle are taken in the same basis, which is important at the cut. For $h$ as in [(12.4.1)](#equation-exact-division-on-a-porous-set-of-statement), the estimates below use only $\sum_{r<d}\|h_r\|_{H^2_z}^2\le 1$. Initially take polynomial $h_r$. All constants are independent of $d,\varphi$ and the coefficients of $h$.

<a id="part-centering-the-negative-frequencies-on-a-a-single-product-solution-and-its-centering"></a>

#### (i) A single product solution and its centering

Use the bounded fields of [(22.1.5)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses), with $F H_z=F H_w=1,\ H_w-H_z=D B$, where $H_z$ is analytic in $z$, $H_w$ is analytic in $w$, and $B$ has no Fourier coefficient strictly negative in both variables. Then

<a id="equation-centering-the-negative-frequencies-on-a-moving-a-single-product-solution-and-its"></a>

$$
R=P^w_{<0}(Bh),\qquad V=H_z h+D R=H_w h-D P^w_{\ge0}(Bh)
             \in H^2(\mathbb D^2)^m,\qquad FV=h.
\tag{12.4.13}
$$

 The negative $w$ coefficients of $R$ are analytic in $z$. Take a real smooth even cutoff equal to one on $[-1,1]$ and supported on $[-2,2]$, applied to frequency divided by $s$ in the $w$ variable, and denote this operator by $S_s$. For dyadic integers $a,L\ge1$, put

<a id="equation-centering-the-negative-frequencies-on-a-moving-a-single-product-solution-and-its-2"></a>

$$
R_1=S_d R,\qquad R_a=(S_{da}-S_{da/2})R\quad(a>1),\qquad
 R^{[L]}=S_{dL}R=\sum_{a\le L}R_a,\qquad V_L=V-D R^{[L]} .
\tag{12.4.14}
$$

 All scale sums are dyadic. A $w$-frequency $q d+r$ with $0\le r<d$ contributes angular power $q$ and at least $q$ slots when its $z$-coefficient is analytic. Thus $R_a$ has $-2a\le q\le0,\ n\ge q$, and $V_L$ has $q\ge-2L,\ n\ge q$. These statements are exact in the root basis. They also show that multiplication by $D$ preserves every slot lower bound. In particular, a low slot projection of $V_L$ is a Hilbert-valued trigonometric polynomial. It has a canonical value at every $x$, including on singular angular laws. We do not require a trace of the whole $V$ on those laws.

<a id="part-centering-the-negative-frequencies-on-a-bounds-on-arcs-of-length"></a>

#### (ii) Bounds on arcs of length $1/d$

For a.e. $z$, index the $d$ arcs swept out by the $w_x$ by $\xi$, using the cut of [Proposition 12.4.1](#proposition-exact-division-on-a-porous-set-of-directions). Write $H^0(z,\xi)$ for the supremum of $|h(z,w)|$ on that arc. Let

$$
H(z,\xi)=\sum_{\xi'}(1+\operatorname{dist}_{\#}(\xi,\xi'))^{-3}
                                                H^0(z,\xi'),
$$

 using cyclic index distance. As in [(12.4.4)](#equation-exact-division-on-a-porous-set-of-an-exact-ambient-inverse-with-well-3), the one-dimensional Sobolev inequality on each arc, followed by Bernstein in $L^2_w$, gives

<a id="equation-centering-the-negative-frequencies-on-a-moving-bounds-on-arcs-of-length"></a>

$$
\int_{\mathbb T}\frac1d\sum_{\xi} H(z,\xi)^2\,dm(z)\le C .
\tag{12.4.15}
$$

 The convolution with the summable sequence preserves this bound.

The following estimates hold for every $a,L$:

<a id="equation-centering-the-negative-frequencies-on-a-moving-bounds-on-arcs-of-length-2"></a>

$$
\begin{aligned}
   \sup_x |R_a(z,w_x)|&\le C H(z,\xi),\\
   \frac1{|J|}\int_J |V_L(z,w_x)|^2\,|dx|&\le C H(z,\xi)^2
                 \qquad (|J|\asymp L^{-1}).
 \end{aligned}
\tag{12.4.16}
$$

 For an arc crossing the cut, interpret the integral as the sum on the two subarcs with the specified branch. The constants may depend on the fixed comparison constants for $|J|$.

Here are details on the Fourier kernels. For $a>1$, the multiplier defining $R_a$ on $Bh$ is a smooth annular multiplier on the negative side. Its kernel is bounded by $C_s da(1+da|\theta|)^{-s}$ for each fixed $s$, by repeated summation by parts. For $a=1$ the jump at zero prevents this argument. In this case $S_d P^w_{<0}$ acts on frequencies of size at most $2d$ and has $L^2$ norm at most one. Its crude pointwise estimate is $C\sqrt d\,\|h(z,\cdot)\|_2$. For this one scale we therefore **enlarge** $H$ by $\sup_x |R_1(z,w_x)|$. This still satisfies [(12.4.15)](#equation-centering-the-negative-frequencies-on-a-moving-bounds-on-arcs-of-length), since the arc Sobolev argument applies to any trigonometric polynomial of degree $\le2d$ and $\|R_1(z,\cdot)\|_2\le C\|h(z,\cdot)\|_2$. For the annular multipliers the original $H$ suffices, by integrating the kernel on the nearby arcs and using $s\ge5$ on the others.

For the second line write $V_L=H_z h+D(R-R^{[L]})$. The operator on $Bh$ giving the last difference has uniformly bounded $L^2$ norm and off the origin kernel bounded by

$$
C_s\, dL (dL|\theta|)^{-s},\qquad dL|\theta|\ge1.
$$

 Indeed sum the preceding annular estimates over $a>L$. For a subarc of the $w$-arc of $\xi$ with length at most $C/(dL)$, first restrict $Bh$ to its $2/(dL)$-neighborhood and use the $L^2$ bound. This costs at most $C H^2/(dL)$ in the squared integral. On the complement, the off-diagonal kernel bound gives pointwise $C H$ by integrating on the bounded number of nearby root arcs and summing over the others. Multiplication by $D$ has norm at most one. The term $H_z h$ has the direct bound. Converting back to angular length proves [(12.4.16)](#equation-centering-the-negative-frequencies-on-a-moving-bounds-on-arcs-of-length-2).

<a id="part-centering-the-negative-frequencies-on-a-cell-uniform-estimates"></a>

#### (iii) Cell-uniform estimates

Use the ambient column $A$ and partial sums $A_j$ of [(12.4.2)](#equation-exact-division-on-a-porous-set-of-an-exact-ambient-inverse-with-well)–[(12.4.3)](#equation-exact-division-on-a-porous-set-of-an-exact-ambient-inverse-with-well-2) with order $l\ge1,\ k=l+1$, on $v\sim\nu$ supported on an $a_0$-porous compact set $E$. Let $A_{j,I}$ be the fixed-cell expressions of [Proposition 12.4.1](#proposition-exact-division-on-a-porous-set-of-directions) for the positive-mass cells of the partition at level $j$. The $Y_i$ are polynomials in the free variable $w$, and the row used in this expression is $F(z,w)$. We have

<a id="equation-centering-the-negative-frequencies-on-a-moving-cell-uniform-estimates"></a>

$$
\begin{gathered}
  Q_{j,I}(z,\xi)=1+\sup_{x\in\mathbb T}|A_{j,I}(z,w_x)|,\qquad
  \sum_I\nu(I) Q_{j,I}(z,\xi)^4\le C_l,\\
  M_{j,I}^2=1+\int\frac1d\sum_\xi H(z,\xi)^2 Q_{j,I}(z,\xi)^2\,dm(z),
  \qquad \sum_I\nu(I) M_{j,I}^4\le C_l .
 \end{gathered}
\tag{12.4.17}
$$

 The first inequality holds at almost every $z,\xi$. To check the fourth moment in place of the second in [Lemma 12.3.7](#lemma-a-martingale-formula-with-any-fixed-order-of-cancellation), expand [(12.3.41)](#equation-a-martingale-formula-with-any-fixed-order-a-telescoping-identity) in the formal row as in [(12.3.42)](#equation-a-martingale-formula-with-any-fixed-order-the-coefficient-martingales). At fixed $z,w$, use the bounded martingales of coefficients and their derivatives normalized by $d$. Their sums of squared increments have bounded second moment by [Lemma 12.3.7](#lemma-a-martingale-formula-with-any-fixed-order-of-cancellation). A martingale transform $T$ of any of these with bounded predictable coefficients has bounded fourth moment. In fact

$$
\mathbb E |T_j|^4\le 2\mathbb E(\textstyle\sum|\Delta T|^2)^2+
   8 \big(\mathbb E\max_{i\le j}|T_i|^4\big)^{1/2}
                   \big(\mathbb E(\textstyle\sum|\Delta T|^2)^2\big)^{1/2}
$$

 for a transform starting at zero, by the square identity of [Lemma 12.3.7](#lemma-a-martingale-formula-with-any-fixed-order-of-cancellation), orthogonality and Cauchy–Schwarz. Use Doob's $L^4$ inequality and solve the quadratic inequality. The square identity for each original bounded martingale now gives a fourth moment bound for its sum of squared increments. Consequently the terms with two or more increments in [(12.3.42)](#equation-a-martingale-formula-with-any-fixed-order-the-coefficient-martingales) have the same fourth moment bound, as do the first normalized derivatives of the formal coefficients. Sobolev on each root arc, using exponent four, bounds the fourth moment of their suprema. Substitute the bounded row only after taking these estimates. This proves the first line of [(12.4.17)](#equation-centering-the-negative-frequencies-on-a-moving-cell-uniform-estimates). Cauchy–Schwarz with the measure $H^2 dm(z)/d$ summed over roots and [(12.4.15)](#equation-centering-the-negative-frequencies-on-a-moving-bounds-on-arcs-of-length) proves the second.

For $L\ge1$ dyadic and a fixed $C_0\ge1$, we obtain

<a id="equation-centering-the-negative-frequencies-on-a-moving-cell-uniform-estimates-2"></a>

$$
\begin{aligned}
    \sup_x |P_{<C_0 L} V_L|_x&\le C_{C_0},\\
    \sup_x |P_{<C_0 L}(A_{j,I}\wedge V_L)|_x
                               &\le C_{C_0,l} M_{j,I},\\
    \sup_x |P_{<C_0 a}(A_{j,I}\wedge R_a)|_x
                               &\le C_{C_0,l} M_{j,I}.
 \end{aligned}
\tag{12.4.18}
$$

 Indeed before the slot projection use [(12.4.16)](#equation-centering-the-negative-frequencies-on-a-moving-bounds-on-arcs-of-length-2) and [(12.4.17)](#equation-centering-the-negative-frequencies-on-a-moving-cell-uniform-estimates) on each arc of angular length $1/L$ for the first two assertions. The same local square integral bounds persist after projection because the fiber norm is a Hilbert norm and the projection is contractive. The angular degree after projection is bounded by $C_{C_0,l} L$: the lower power is $-2L$, and $n\ge q-k$, since $\varphi^k A_{j,I}$ is product analytic. Reproduction by a smooth kernel with bound $C_s L(1+L|\theta|)^{-s}$, with a fixed change of scale, gives the two suprema by summing the local bounds. For $R_a$ the estimate is direct at every angle by [(12.4.16)](#equation-centering-the-negative-frequencies-on-a-moving-bounds-on-arcs-of-length-2). The first estimate may also be used on $V$ alone with a fixed finite slot threshold, at cost depending on that threshold, by angular Plancherel and [(12.4.13)](#equation-centering-the-negative-frequencies-on-a-moving-a-single-product-solution-and-its).

<a id="part-centering-the-negative-frequencies-on-a-the-ambient-column-in-products-of-low-slots"></a>

#### (iv) The ambient column in products of low slots

For $v\in E$ use $I=I_j(v)$. Uniformly for dyadic $L,a$, and $j\ge 2$, one has

<a id="equation-centering-the-negative-frequencies-on-a-moving-the-ambient-column-in-products-of"></a>

$$
\begin{aligned}
 |P_{<C_0 L}((A-A_{j,I})\wedge V_L)|_v&\le C_{C_0,l}(L2^{-j})^l,\\
 |P_{<C_0 a}((A-A_{j,I})\wedge R_a)|_v&\le C_{C_0,l}(a2^{-j})^l.
 \end{aligned}
\tag{12.4.19}
$$

 Here and in the sequel expressions with $A$ and $V_L$ at a singular angle and under a finite upper slot projection mean limits of the expressions with $A_i$ as $i\to\infty$. They exist almost everywhere. To see this use the argument of [(12.4.7)](#equation-exact-division-on-a-porous-set-of-the-low-slot-error-improves-with) on each summand $H_p,\ p>j$. Since $V_L$ starts at $-2L$, every row cutoff may retain through $d(\lceil C_0 L\rceil+2L+k+2)$ with twice this support. The discarded terms cannot enter the projection. Each of the $l$ error factors now costs $C_{C_0,l}L2^{-p}$ in sup norm, by Bernstein as in [Proposition 12.4.1](#proposition-exact-division-on-a-porous-set-of-directions). Only the slots of $V_L$ below $C_0 L+k$ are needed, whose norm at $v$ is bounded by [(12.4.18)](#equation-centering-the-negative-frequencies-on-a-moving-cell-uniform-estimates-2). The computation may thus be made entirely on finite slot inputs. For $R_a$ use the cutoff with $a$ in place of $L$, and [(12.4.16)](#equation-centering-the-negative-frequencies-on-a-moving-bounds-on-arcs-of-length-2). Sum over $p>j$. The same argument applies to $P_{<C_0}(A\wedge V)$ with $C_0$ fixed, putting $2L=0$ in the slot loss and using [(12.4.13)](#equation-centering-the-negative-frequencies-on-a-moving-a-single-product-solution-and-its) and the last observation in [Lemma 12.4.2(iii)](#part-centering-the-negative-frequencies-on-a-cell-uniform-estimates). Its $L^2_\nu$ norm is bounded by starting with the first two levels.

For later use, $P_{<C_0 a}(A\wedge D R_a)$ satisfies

<a id="equation-centering-the-negative-frequencies-on-a-moving-the-ambient-column-in-products-of-2"></a>

$$
P_{<C_0 a}(A\wedge D R_a)
          =P_{<C_0 a}\big(R_a-D(A\wedge R_a)\big).
\tag{12.4.20}
$$

 The formula for $A_j$ has $(F A_j)R_a$ in place of $R_a$. By [(12.3.41)](#equation-a-martingale-formula-with-any-fixed-order-a-telescoping-identity), $F A_j=1-e_j^{l+1}$. Cut off in the projected product as above. The error is bounded by $C_{C_0,l}(a2^{-j})^{l+1}$ using [(12.4.16)](#equation-centering-the-negative-frequencies-on-a-moving-bounds-on-arcs-of-length-2), which proves [(12.4.20)](#equation-centering-the-negative-frequencies-on-a-moving-the-ambient-column-in-products-of-2) without a trace assertion about $V$. All identities involving $D$ after low projection can be passed to limits this way, since multiplication by $D$ cannot lower slots and is contractive on each fiber.

<a id="theorem-exact-division-with-a-smoothed-porous-law-and-a-haar"></a>

### Theorem 12.4.3. Exact division with a smoothed porous law and a Haar background

Use [Lemma 12.4.2](#lemma-centering-the-negative-frequencies-on-a-moving-root-fiber) including the notation, [(12.4.13)](#equation-centering-the-negative-frequencies-on-a-moving-a-single-product-solution-and-its)–[(12.4.20)](#equation-centering-the-negative-frequencies-on-a-moving-the-ambient-column-in-products-of-2), and its references. We use the physical slot rule of [Proposition 12.4.1](#proposition-exact-division-on-a-porous-set-of-directions), the labels of [(12.3.49)](#equation-a-localized-correction-for-a-narrower-porous-quantitative-dependence-of-the-angular-interpolation), and [(12.3.36)](#equation-local-angular-norms-and-masking-the-high-high-slot-division-retains-these-bounds)–[(12.3.37)](#equation-local-angular-norms-and-masking-the-high-geometry-and-transfer-between-widths). The original row $F\in A(\mathbb D^2)^{1\times m}$ satisfies $\delta\le |F|\le1$ on the closed bidisk.

<a id="part-exact-division-with-a-smoothed-porous-result"></a>

#### (i) Result

Use any probability $\nu$ on a compact $a_0$-porous subset $E$ of the unit circle. Write $m_0$ for normalized Haar and $\sigma_t=P_t*\nu$, where $P_t$ is the Poisson kernel at $1-t$ and $\sigma_0=\nu$. Given an angular measure $W$, the norm $\|\cdot\|_W$ uses independent angular variable $x$ of law $W$ and Haar $z$, and uniform roots $w^d=\varphi(z)x$, where $\varphi$ is any disk inner function and $d\ge1$. The Hilbert space $\mathcal H_W$ is the closure of the bidisk algebra in this norm. In particular $m_0$ in the angular variable gives product Haar measure. We claim

<a id="equation-exact-division-with-a-smoothed-porous-law-result"></a>

$$
\boxed{\begin{gathered}
  0\le t\le1,\qquad W=m_0+\sigma_t,\qquad
  h=\sum_{0\le r<d}w^r h_r(z),\quad
               \sum_r\|h_r\|_{H^2_z}^2\le1\\
  \Longrightarrow\quad
   G\in\mathcal H_W^m,\qquad F G=h,\qquad
                  \|G\|_W\le C_{m,\delta,a_0}.
 \end{gathered}}
\tag{12.4.21}
$$

 The column can depend on $t$ and $\nu$. There is no bound assumed for any norm of the positive density. In particular the quadratic approximation error of target $1$ has infimum zero for a single budget, uniformly in the displayed parameters. This includes a Haar background with the same column.

Assume $\varphi$ nonconstant and $0<t\le1$ first. Use polynomial $h_r$. Take $T$ the largest dyadic integer $\le1/t$. If $T$ is bounded in terms of the fixed parameters, ordinary product Hardy division gives the result by density comparison. Otherwise $1/2<Tt\le1$. The main assertion needed is the existence of a product Hardy bivector $B_*$ such that

<a id="equation-exact-division-with-a-smoothed-porous-law-result-2"></a>

$$
\|B_*\|_{m_0}\le C,\qquad
                  \|P_{<T}(V-D B_*)\|_{\sigma_t}\le C,
\tag{12.4.22}
$$

 where $V$ is [(12.4.13)](#equation-centering-the-negative-frequencies-on-a-moving-a-single-product-solution-and-its) and $D=\iota_F$. Indeed $V-D B_*$ is a product Hardy solution of the exact equation. Retain $U=P_{<T}(V-D B_*)$, a physical column. Its $W$-norm is bounded, and $g=h-FU$ is physical, has bounded $W$-norm and starts in slots $\ge T$. Use [(12.3.36)](#equation-local-angular-norms-and-masking-the-high-high-slot-division-retains-these-bounds) with $s=2$ and $a=t$ on $W$ to divide $g$ exactly. This is legitimate since $W$ is a sum of laws of widths at least $t$, and for this fixed $t$ its norm is equivalent to the product norm. Adding the resulting column to $U$ proves [(12.4.21)](#equation-exact-division-with-a-smoothed-porous-law-result).

<a id="part-exact-division-with-a-smoothed-porous-the-two-terms-at-each-scale"></a>

#### (ii) The two terms at each scale

Fix a large order $l$ specified in [Theorem 12.4.3(iv)](#part-exact-division-with-a-smoothed-porous-summation-and-proof), $k=l+1$. Take a sufficiently large dyadic starting scale $b_0\ge k+1$ depending only on fixed parameters. Assume $T\ge128 b_0$, and write $L_*=T/128$. For $b_0\le b\le L_*$ dyadic, let $Q_b=P_{[64b,128b)}$. These projections partition the slots $[64b_0,T)$. The following algebraic cancellation explains the construction. Define at $v\in E$

<a id="equation-exact-division-with-a-smoothed-porous-law-the-two-terms-at-each-scale"></a>

$$
\begin{aligned}
 E_b(v)&=Q_b(A\wedge V_b)(v),\\
 J_b(v)&=R_b(v)-P_{<64b}(A\wedge D R_b)(v)
 \end{aligned}
\tag{12.4.23}
$$

 with the finite-slot convention in [Lemma 12.4.2](#lemma-centering-the-negative-frequencies-on-a-moving-root-fiber) and $V_b=V-D R^{[b]}$. Then

<a id="equation-exact-division-with-a-smoothed-porous-law-the-two-terms-at-each-scale-2"></a>

$$
\begin{aligned}
 \sum_{b=b_0}^{L_*}(E_b+J_b)
  &= R^{[L_*]}-R^{[b_0/2]}
      +P_{<T}(A\wedge V_{L_*})
      -P_{<64b_0}(A\wedge V_{b_0/2}).
 \end{aligned}
\tag{12.4.24}
$$

 All sums of scales here are dyadic. In fact insert $V_b=V_{L_*}+\sum_{b<c\le L_*}D R_c$ in the first sum. For each $c$, the coefficients of $A\wedge D R_c$ are $P_{[64b_0,64c)}-P_{<64c}=-P_{<64b_0}$. This proves [(12.4.24)](#equation-exact-division-with-a-smoothed-porous-law-the-two-terms-at-each-scale-2), first for finite $A_i$ and then by [(12.4.19)](#equation-centering-the-negative-frequencies-on-a-moving-the-ambient-column-in-products-of)–[(12.4.20)](#equation-centering-the-negative-frequencies-on-a-moving-the-ambient-column-in-products-of-2). In particular the left side minus $R^{[L_*]}(v)$ has bounded $L^2_\nu$ norm. Use [(12.4.18)](#equation-centering-the-negative-frequencies-on-a-moving-cell-uniform-estimates-2)–[(12.4.19)](#equation-centering-the-negative-frequencies-on-a-moving-the-ambient-column-in-products-of) with $2^j\ge L_*$ and [(12.4.17)](#equation-centering-the-negative-frequencies-on-a-moving-cell-uniform-estimates) for the first projected term, the same argument at fixed scale for the second, and [(12.4.16)](#equation-centering-the-negative-frequencies-on-a-moving-bounds-on-arcs-of-length-2) for the fixed initial sum.

To explain how $J_b$ enters, at level $j$ and cell $I$ define fields on the whole angular circle by

<a id="equation-exact-division-with-a-smoothed-porous-law-the-two-terms-at-each-scale-3"></a>

$$
\begin{aligned}
   E_{b,I}&=Q_b(A_{j,I}\wedge V_b),\\
   Z_{b,I}&=P_{<64b}(A_{j,I}\wedge R_b),\\
   C_{b,I}&=P_{\ge64b}(R_b-D Z_{b,I}),\\
   J_{b,I}&=R_b-P_{<64b}(R_b-D Z_{b,I}).
 \end{aligned}
\tag{12.4.25}
$$

 Then

<a id="equation-exact-division-with-a-smoothed-porous-law-the-two-terms-at-each-scale-4"></a>

$$
D C_{b,I}=D J_{b,I}
\tag{12.4.26}
$$

 because $C_{b,I}=J_{b,I}-D Z_{b,I}$. This replacement is made only after removing the scalar angular labels. It removes all high angular frequencies of the outer row in $C_{b,I}$ before comparing angles.

We record the bounds, for $v\in I$ on the support,

<a id="equation-exact-division-with-a-smoothed-porous-law-the-two-terms-at-each-scale-5"></a>

$$
\begin{aligned}
  \sup_x\big(|E_{b,I}|_x+|C_{b,I}|_x+|J_{b,I}|_x\big)
                                  &\le C_l M_{j,I},\\
  |E_b-E_{b,I}|_v+|J_b-J_{b,I}|_v&\le C_l(b2^{-j})^l .
 \end{aligned}
\tag{12.4.27}
$$

 Use [(12.4.16)](#equation-centering-the-negative-frequencies-on-a-moving-bounds-on-arcs-of-length-2)–[(12.4.19)](#equation-centering-the-negative-frequencies-on-a-moving-the-ambient-column-in-products-of), $D$ contractive, and [(12.4.20)](#equation-centering-the-negative-frequencies-on-a-moving-the-ambient-column-in-products-of-2) for the second comparison in the last line. The slot projection on $Z_{b,I}$ can be inserted in that comparison since $D$ does not lower slots. The fields $E_{b,I},J_{b,I}$ are Hilbert-valued trigonometric polynomials of degree at most $128b+k$, even though $J_{b,I}$ includes the entire $R_b$. Indeed all terms of [(12.4.25)](#equation-exact-division-with-a-smoothed-porous-law-the-two-terms-at-each-scale-3) have angular powers $q\ge-2b$ and satisfy $n\ge q-k$ in slot $n$. In $R_b$ the powers are at most zero. Thus changes of angle of $E_{b,I},J_{b,I}$ have norm at most $C_l M_{j,I}\min(1,b\operatorname{dist}(x,v))$ by Bernstein. Here $\operatorname{dist}$ is shortest angular distance. All estimates are in the fixed root basis. For $C_{b,I}$ the high angular powers need no such estimate.

<a id="part-exact-division-with-a-smoothed-porous-converting-the-fields-to-physical-bivectors"></a>

#### (iii) Converting the fields to physical bivectors

At scale $b$, let $M=2^j\ge b$, and use the level $j$ cells of [Proposition 12.4.1](#proposition-exact-division-on-a-porous-set-of-directions) with positive mass. We need the labels in [(12.3.49)](#equation-a-localized-correction-for-a-narrower-porous-quantitative-dependence-of-the-angular-interpolation) with powers in $[2b+k+1,8b]$. For clarity take $c=4b/M\le1$ and use the same construction for the degree budget $cM$, but increase its leading monomial by $2b+k$ powers, starting with [(12.3.49)](#equation-a-localized-correction-for-a-narrower-porous-quantitative-dependence-of-the-angular-interpolation) for a fixed lower exponent. In the local interpolation problem divide the prescribed data by the extra monomial as part of the window. Its reciprocal remains bounded on and inside the small contour, whose distance to the unit circle is $O(1/M)$, since $2b+k\le3b\le3M$. On the circle it changes no modulus. Thus the same estimates and constants as in [(12.3.49)](#equation-a-localized-correction-for-a-narrower-porous-quantitative-dependence-of-the-angular-interpolation) apply, with lower power at least $2b+k+1$ and upper power at most $8b$. The derivative bound follows as there, also directly by the product rule for the extra monomial. In particular, for $C_l c^{-2/\beta}\le K\le M/16$,

<a id="equation-exact-division-with-a-smoothed-porous-law-converting-the-fields-to-physical-bivectors"></a>

$$
\begin{aligned}
 |L_I(x)-1_I(x)|&\le C_l e^{-\alpha cK^\beta}
                      (1+M\operatorname{dist}(x,v_I))^{-3}
                                                    \quad(x\in E),\\
 |L_I(x)|+M^{-1}|L_I'(x)|&\le C_l e^{C_l K}
                      (1+M\operatorname{dist}(x,v_I))^{-3}
                                             \quad(x\in\mathbb T).
 \end{aligned}
\tag{12.4.28}
$$

 Use representatives $v_I\in I$. The sum of the decays is bounded by $C(1+M\operatorname{dist}(x,E))^{-2}$ by separation.

Set $D_I=E_{b,I}+C_{b,I}$, where this letter with a subscript is a bivector. Its slots start at $64b$ and its powers satisfy $-2b\le q\le n+k$. Split $D_I=D_I^-+D_I^+$ by a smooth angular cutoff retaining $|q|\le8b$ with support at $|q|\le16b$ and its complement. Both suprema in the fiber norm are bounded by $C_l M_{j,I}$ by the uniform kernel bound and [(12.4.27)](#equation-exact-division-with-a-smoothed-porous-law-the-two-terms-at-each-scale-5). For a threshold $H_b\ge1$, put

<a id="equation-exact-division-with-a-smoothed-porous-law-converting-the-fields-to-physical-bivectors-2"></a>

$$
B_b=\sum_{I:\ M_{j,I}\le H_b}
                   (L_I D_I^-+\overline{L_I}D_I^+).
\tag{12.4.29}
$$

 Every term is physical. In the first part its new powers are between zero and $24b\le n$, and in the other the old power is at least $8b$ and decreases by at least $k+1$ and at most $8b$. The angular rule applies to all slots, and truncation in slots gives product Hardy membership by $L^2$ convergence.

Couple $v\sim\nu,\ x=v e^{i\theta}$ with independent $\theta$ of Poisson width $t$. Use $\|\cdot\|_{\rm pair}$ for the $L^2$ norm of the fixed fiber vectors in this coupling. If $I(v)$ is the level $j$ cell, then

<a id="equation-exact-division-with-a-smoothed-porous-law-converting-the-fields-to-physical-bivectors-3"></a>

$$
\begin{aligned}
 \|B_b\|_{m_0}&\le C_l H_b e^{C_l K} M^{-\lambda/2},\\
 \|B_b(x)-D_{I(v)}(x)\|_{\rm pair}
    &\le C_l\{H_b(e^{-\alpha cK^\beta}
                     +e^{C_l K}\sqrt{Mt})+H_b^{-1}\}.
 \end{aligned}
\tag{12.4.30}
$$

 Here $\lambda>0$ is the porosity exponent in [(12.3.37)](#equation-local-angular-norms-and-masking-the-high-geometry-and-transfer-between-widths), decreased to below one if necessary. For the first bound use the squared decay after [(12.4.28)](#equation-exact-division-with-a-smoothed-porous-law-converting-the-fields-to-physical-bivectors) and integrate over the circle by [(12.3.37)](#equation-local-angular-norms-and-masking-the-high-geometry-and-transfer-between-widths). For the second, compare labels at $v$ with cell indicators and then move from $v$ to $x$. Summing the derivative bounds and also the absolute bounds in [(12.4.28)](#equation-exact-division-with-a-smoothed-porous-law-converting-the-fields-to-physical-bivectors) costs $C_l e^{C_l K}\min(1,M|\theta|)$ in this change. Its square integral is bounded by $C_l e^{2 C_l K} Mt$ by the Poisson kernel estimate $P_t(e^{i\theta})\le C t/(t^2+\theta^2)$ on $[-\pi,\pi]$. The omitted cells cost at most $C_l/H_b$ in norm using [(12.4.27)](#equation-exact-division-with-a-smoothed-porous-law-the-two-terms-at-each-scale-5) and the fourth moment in [(12.4.17)](#equation-centering-the-negative-frequencies-on-a-moving-cell-uniform-estimates). This last step is why no lower bound for a cell mass is needed. The split recombines exactly on replacing each of the two labels by $1_I(v)$.

By applying $D_x=\iota_{F(z,w_x)}$ to the second bound, using [(12.4.26)](#equation-exact-division-with-a-smoothed-porous-law-the-two-terms-at-each-scale-4) pointwise at $x$, and then [(12.4.27)](#equation-exact-division-with-a-smoothed-porous-law-the-two-terms-at-each-scale-5) and Bernstein, we conclude

<a id="equation-exact-division-with-a-smoothed-porous-law-converting-the-fields-to-physical-bivectors-4"></a>

$$
\begin{aligned}
 \|D_x B_b(x)-D_x(E_b(v)+J_b(v))\|_{\rm pair}
 \le C_l\{ H_b(e^{-\alpha cK^\beta}+e^{C_l K}\sqrt{Mt})
              +H_b^{-1}+\sqrt{bt}+(b/M)^l\}.
 \end{aligned}
\tag{12.4.31}
$$

 In this expression the vectors at $v$ are carried to $x$ by keeping their root coefficients fixed. The operator $D_x$ on those coefficients is a contraction and cannot lower slots. The estimate for the change of $E_{b,I(v)},J_{b,I(v)}$ uses the second moment from [(12.4.17)](#equation-centering-the-negative-frequencies-on-a-moving-cell-uniform-estimates) and independence of $\theta$. No estimate of $D_x-D_v$ is used.

<a id="part-exact-division-with-a-smoothed-porous-summation-and-proof"></a>

#### (iv) Summation and proof

Put $s_b=\min(\log_2 b,\log_2(T/b))$ and $u_b=1+s_b$. Let $0<\beta<1$ be as in [(12.3.49)](#equation-a-localized-correction-for-a-narrower-porous-quantitative-dependence-of-the-angular-interpolation), $\omega=\beta/8$. Choose $l\omega\ge3$ and set

$$
H_b=u_b^3,\qquad M=2^{\lceil\log_2(8b u_b^\omega)\rceil},
       \quad c=4b/M,\qquad K=K_0+\lfloor\tau s_b\rfloor .
$$

 Take $\tau>0$ small enough that $C_l\tau<\min(1,\lambda)(\log 2)/4$ for all exponential costs in [(12.4.30)](#equation-exact-division-with-a-smoothed-porous-law-converting-the-fields-to-physical-bivectors-3)–[(12.4.31)](#equation-exact-division-with-a-smoothed-porous-law-converting-the-fields-to-physical-bivectors-4). Then $c^{-2/\beta}\le C u_b^{1/4}$, so $K_0$ sufficiently large gives the lower threshold in [(12.4.28)](#equation-exact-division-with-a-smoothed-porous-law-converting-the-fields-to-physical-bivectors). Choose $b_0$ sufficiently large to ensure $K\le M/16$ using $s_b\le\log_2 b$. The constants depend on fixed parameters alone. Each value of $s_b$ occurs at most twice. The first exponential error in [(12.4.31)](#equation-exact-division-with-a-smoothed-porous-law-converting-the-fields-to-physical-bivectors-4) decays as $C_l u_b^3\exp(-c_l u_b^{\beta-\omega})$ with a positive constant in the exponent. The terms $H_b^{-1},(b/M)^l$ are $O(u_b^{-3})$. The Haar estimate is summable by $M\ge b\ge2^{s_b}$. Finally $Mt\le16 u_b^\omega 2^{-s_b}$. This makes the remaining exponential costs summable too.

Take $B_*=\sum_{b_0\le b\le L_*} B_b$. The Haar estimate of [(12.4.22)](#equation-exact-division-with-a-smoothed-porous-law-result-2) follows. By [(12.4.24)](#equation-exact-division-with-a-smoothed-porous-law-the-two-terms-at-each-scale-2) and [(12.4.31)](#equation-exact-division-with-a-smoothed-porous-law-converting-the-fields-to-physical-bivectors-4),

$$
\|D_x B_*(x)-D_x R^{[L_*]}(v)\|_{\rm pair}\le C.
$$

 Each $R_b$ is a Hilbert-valued angular polynomial of degree at most $2b$, with supremum bounded by [(12.4.15)](#equation-centering-the-negative-frequencies-on-a-moving-bounds-on-arcs-of-length)–[(12.4.16)](#equation-centering-the-negative-frequencies-on-a-moving-bounds-on-arcs-of-length-2). Consequently the norm of $R^{[L_*]}(v)-R^{[L_*]}(x)$ is at most $C\sum_{b\le L_*}\sqrt{bt}\le C$ in the coupling. Since $T=128 L_*$, [(12.4.18)](#equation-centering-the-negative-frequencies-on-a-moving-cell-uniform-estimates-2) gives $\sup_x|P_{<T}V_{L_*}|_x\le C$. The identity $V=V_{L_*}+D R^{[L_*]}$ proves the second part of [(12.4.22)](#equation-exact-division-with-a-smoothed-porous-law-result-2). [Theorem 12.4.3(i)](#part-exact-division-with-a-smoothed-porous-result) now proves [(12.4.21)](#equation-exact-division-with-a-smoothed-porous-law-result) for positive widths.

For $t=0$ let $t_i\downarrow0$. The product Hardy representatives of the solutions are bounded by [(12.4.21)](#equation-exact-division-with-a-smoothed-porous-law-result), so pass to a weakly convergent subsequence there. The limit solves the product equation. On each fixed finite set of slots the angular fields are polynomials with coefficients in a fixed Hilbert space. The norm squared on these slots for $m_0+\sigma_{t_i}$ differs from that for $m_0+\nu$ by $o(1)$, by convergence of finitely many scalar moments and the uniform product norm bound. The latter fixed norm is weakly lower semicontinuous. Increase the slot cutoff to get a bounded common representative by orthogonality and truncation. Its product equation holds on the singular law as well. Indeed the low slots of the product use only the low slots of the input and are polynomials in the angle, so equality for Haar gives equality at every angle for each such projection. This also follows by physical polynomial approximation, since the Haar component uniquely determines every finite slot. Thus [(12.4.21)](#equation-exact-division-with-a-smoothed-porous-law-result) holds at zero width.

If $\varphi$ is constant, the positive laws are product weights in $w$ only. Conjugate product Hardy division by an invertible outer factor of the $w$-weight to obtain the same bound. At width zero the singular $w$-support is compact of Haar measure zero by porosity. The common closure is the direct sum of product Hardy space and the singular closure. One verification is to use polynomials uniformly bounded by 2, tending to 1 on this compact set and to zero in Haar $L^2$. To construct them, choose smooth functions $0\le u_i\le1$ equal to 1 near the set, with $\int u_i\,dm\to0$, and analytic $f_i$ having real part $u_i$ and real value at zero. Then $1-\exp(-a_i f_i)$ does this for $a_i\to\infty$ sufficiently slowly, since $\|f_i\|_2\le2\|u_i\|_2$ and $|1-e^{-a_i f_i}|\le a_i|f_i|$. Approximate these continuous analytic functions uniformly by polynomials, with a harmless rescaling. Multiplying any polynomial by the sequence separates the two components, proving the direct sum. Use [(12.4.1)](#equation-exact-division-on-a-porous-set-of-statement) on the singular component and ordinary division on the product one.

Finally projection off the kernel gives a linear minimum-norm solution for polynomial targets in the first root block. Density and completeness yield all $h_r\in H^2_z$. No uniform sup norm estimate or conclusion for unrestricted $\mathcal P_z$ follows from this proof.

<a id="proposition-common-exact-solutions-at-finitely-many-porous-widths"></a>

### Proposition 12.4.4. Common exact solutions at finitely many porous widths

Strengthening of [(12.4.21)](#equation-exact-division-with-a-smoothed-porous-law-result) and [(12.3.53)](#equation-uniform-weighted-approximation-for-any-fixed-number-result). Use [(12.4.13)](#equation-centering-the-negative-frequencies-on-a-moving-a-single-product-solution-and-its)–[(12.4.20)](#equation-centering-the-negative-frequencies-on-a-moving-the-ambient-column-in-products-of-2), [(12.4.23)](#equation-exact-division-with-a-smoothed-porous-law-the-two-terms-at-each-scale)–[(12.4.31)](#equation-exact-division-with-a-smoothed-porous-law-converting-the-fields-to-physical-bivectors-4) and all the notation of [Theorem 12.4.3](#theorem-exact-division-with-a-smoothed-porous-law-and-a-haar). In fact no high-slot division theorem is needed after [(12.4.31)](#equation-exact-division-with-a-smoothed-porous-law-converting-the-fields-to-physical-bivectors-4).

<a id="part-common-exact-solutions-at-finitely-many-a-quantitative-assertion"></a>

#### (i) A quantitative assertion

For a common $a_0$-porous compact support $E$, take any probability $\nu$ on it and any $r$ widths $t_1,\ldots,t_r$ in $[0,1]$. Use $m_0$ for Haar and $\sigma_t=P_t*\nu$. For polynomial first root block targets $h$ as in [(12.4.21)](#equation-exact-division-with-a-smoothed-porous-law-result) there is a common product Hardy solution with

<a id="equation-common-exact-solutions-at-finitely-many-porous-a-quantitative-assertion"></a>

$$
\boxed{\quad FG=h,\qquad
             \|G\|_{m_0}+\max_i\|G\|_{\sigma_{t_i}}
                   \le C_{m,\delta,a_0}(1+r).\quad}
\tag{12.4.32}
$$

 In this statement the singular law when present is included in the common closure. As usual the original gap is on the closed bidisk. Neither the motion $\varphi$, root degree $d$, masses, widths nor their ratios enter the constant. In fact $r$ can be replaced by the number of dyadic width intervals occupied, counting width zero once. In the estimate as stated, the same $\nu$ is used at all widths. See [Proposition 12.4.4(iii)](#part-common-exact-solutions-at-finitely-many-simultaneous-and-extremal-forms) for different laws.

<a id="part-common-exact-solutions-at-finitely-many-proof"></a>

#### (ii) Proof

Suppose all widths positive, $\varphi$ nonconstant. Let $T_i$ be the largest dyadic $\le1/t_i$, $L_i=T_i/128$, and set $L_{\max}=\max_i L_i$. Choose $b_0$ as in [Theorem 12.4.3](#theorem-exact-division-with-a-smoothed-porous-law-and-a-haar). Take the construction [(12.4.25)](#equation-exact-division-with-a-smoothed-porous-law-the-two-terms-at-each-scale-3)–[(12.4.29)](#equation-exact-division-with-a-smoothed-porous-law-converting-the-fields-to-physical-bivectors-2) on $b_0\le b\le L_{\max}$, with the same parameters as in [Theorem 12.4.3(iv)](#part-exact-division-with-a-smoothed-porous-summation-and-proof), but put

<a id="equation-common-exact-solutions-at-finitely-many-porous-proof"></a>

$$
s_b=\min\big(\log_2 b,\ \min_i|\log_2(T_i/b)|\big),
             \qquad u_b=1+s_b.
\tag{12.4.33}
$$

 The same lower and upper thresholds hold, since $0\le s_b\le\log_2 b$. Each value of $s_b$ occurs at most $2r+1$ times. Set

$$
G=V-D\sum_b B_b .
$$

 This is an exact product solution by $D^2=0$. The Haar bound is uniform even independent of $r$: in [(12.4.30)](#equation-exact-division-with-a-smoothed-porous-law-converting-the-fields-to-physical-bivectors-3) simply use $s_b\le\log_2 b$ and sum the resulting geometric bound times a polynomial in $\log_2 b$.

At a width $t_i$ with $L_i\ge b_0$, first use the terms $b\le L_i$ only. Couple $x,v$ as in [Theorem 12.4.3](#theorem-exact-division-with-a-smoothed-porous-law-and-a-haar) with width $t_i$. Equations [(12.4.31)](#equation-exact-division-with-a-smoothed-porous-law-converting-the-fields-to-physical-bivectors-4) and [(12.4.24)](#equation-exact-division-with-a-smoothed-porous-law-the-two-terms-at-each-scale-2) give

$$
\left\|D_x\sum_{b\le L_i} B_b(x)
                           -D_x R^{[L_i]}(v)\right\|_{\rm pair}
                                                \le C(1+r).
$$

 Indeed $bt_i\le2^{-s_b}$ on this part and the sums in [Theorem 12.4.3](#theorem-exact-division-with-a-smoothed-porous-law-and-a-haar) apply with multiplicity at most $2r+1$. We may replace $v$ by $x$ in $R^{[L_i]}$ at cost $C$, by [(12.4.16)](#equation-centering-the-negative-frequencies-on-a-moving-bounds-on-arcs-of-length-2) and the geometric sum of $\sqrt{bt_i}$. Now the **full** centered column has

<a id="equation-common-exact-solutions-at-finitely-many-porous-proof-2"></a>

$$
\|V_{L_i}\|_{\sigma_{t_i}}\le C .
\tag{12.4.34}
$$

 For each angular arc of length comparable to $1/L_i$, [(12.4.15)](#equation-centering-the-negative-frequencies-on-a-moving-bounds-on-arcs-of-length)–[(12.4.16)](#equation-centering-the-negative-frequencies-on-a-moving-bounds-on-arcs-of-length-2) give bounded mean of the squared fiber norm. The density $P_{t_i}(\cdot/v)$ changes by at most a fixed factor on such an arc, because $1/256<L_i t_i\le1/128$. Use a partition into those arcs and integrate in $v$. This proves [(12.4.34)](#equation-common-exact-solutions-at-finitely-many-porous-proof-2). The partial solution up through $L_i$ has the required norm without any further slot projection or high-degree correction.

For $b>L_i$ use [(12.4.28)](#equation-exact-division-with-a-smoothed-porous-law-converting-the-fields-to-physical-bivectors)–[(12.4.29)](#equation-exact-division-with-a-smoothed-porous-law-converting-the-fields-to-physical-bivectors-2), the cutoff bound, and [(12.4.27)](#equation-exact-division-with-a-smoothed-porous-law-the-two-terms-at-each-scale-5), which give

$$
|B_b|_x\le C H_b e^{C_l K}
                    (1+M\operatorname{dist}(x,E))^{-2}.
$$

 If $bt_i\ge1$, then

<a id="equation-common-exact-solutions-at-finitely-many-porous-proof-3"></a>

$$
\|B_b\|_{\sigma_{t_i}}\le C H_b e^{C_l K}
                                                   (Mt_i)^{-\lambda/2}.
\tag{12.4.35}
$$

 Indeed partition into arcs with lengths comparable to $t_i$, on which $\sigma_{t_i}$ varies by at most an absolute factor. Apply [(12.3.37)](#equation-local-angular-norms-and-masking-the-high-geometry-and-transfer-between-widths) on each arc, splitting the distances to $E$ at $2^j/M$ and summing the fourth-power decay. This proves [(12.4.35)](#equation-common-exact-solutions-at-finitely-many-porous-proof-3) also when some arcs miss $E$, since [(12.3.37)](#equation-local-angular-norms-and-masking-the-high-geometry-and-transfer-between-widths) is local on every arc. If $L_i<b$ and $bt_i<1$ there are at most eight such dyadic scales, $s_b\le8$, and the direct supremum bound suffices. The sum in [(12.4.35)](#equation-common-exact-solutions-at-finitely-many-porous-proof-3) is bounded independently of $r$, since now $b\ge T_i$, $s_b\le\log_2(b/T_i)$, $bt_i>b/(2T_i)$, and $\tau$ in [Theorem 12.4.3](#theorem-exact-division-with-a-smoothed-porous-law-and-a-haar) was chosen strictly below the exponential threshold. This proves the estimate at width $t_i$. If $L_i<b_0$, $t_i$ is bounded below in terms of the fixed parameters. Use the product bound and density comparison.

The solution therefore works at all the positive widths. Approximate width zero by positive widths tending to zero and apply the fixed-slot weak limit argument of [Theorem 12.4.3](#theorem-exact-division-with-a-smoothed-porous-law-and-a-haar), preserving all other positive estimates by weak lower semicontinuity. Repeated widths in the same dyadic interval have uniformly comparable Poisson kernels, proving the assertion about occupied intervals. For $\varphi$ constant, take the product division conjugated by the outer factor of the sum of the positive weights and Haar, and use the direct sum from [Theorem 12.4.3](#theorem-exact-division-with-a-smoothed-porous-law-and-a-haar) for the singular component. This gives [(12.4.32)](#equation-common-exact-solutions-at-finitely-many-porous-a-quantitative-assertion) with even a square root cost for the positive part. In this case one can also use [(11.5.38)](semigroup-curves-and-concentrated-measures.md#equation-a-common-exact-hardy-solution-for-every-the-class-and-the-estimates-2) for a different class of laws, but it is unnecessary.

<a id="part-common-exact-solutions-at-finitely-many-simultaneous-and-extremal-forms"></a>

#### (iii) Simultaneous and extremal forms

If each $t_i$ uses a different probability $\nu_i$ on the same $E$, [(12.4.32)](#equation-common-exact-solutions-at-finitely-many-porous-a-quantitative-assertion) with $\nu=r^{-1}\sum_i\nu_i$ gives $C(1+r)^{3/2}$ for the maximum norm. More precisely, for any nonnegative $\alpha_i$ summing to one, use $\nu=\sum_i\alpha_i\nu_i$ in [(12.4.32)](#equation-common-exact-solutions-at-finitely-many-porous-a-quantitative-assertion). This gives

<a id="equation-common-exact-solutions-at-finitely-many-porous-simultaneous-and-extremal-forms"></a>

$$
\|G\|_{m_0}^2+\sum_i\alpha_i\|G\|_{P_{t_i}*\nu_i}^2
                           \le C^2 r(1+r)^2 .
\tag{12.4.36}
$$

 For several porous supports one may use their union with a porosity constant depending on the number of supports. Indeed inside any arc successively retain a middle half of a guaranteed hole for each set, obtaining a fixed relative hole disjoint from their union. The estimates also extend to all $h_r\in H^2_z$ by a weak product limit and finite-slot passage as in [Theorem 12.4.3](#theorem-exact-division-with-a-smoothed-porous-law-and-a-haar) (or the minimum-norm solution on the indicated sum of laws).

For nonconstant $\varphi$, fix the target, row and widths. There is a single product solution $G$ for which

<a id="equation-common-exact-solutions-at-finitely-many-porous-simultaneous-and-extremal-forms-2"></a>

$$
\|G\|_{m_0}^2+
       \sup_{v\in E,\ i\le r}
          \int |G|_x^2\,dP_{t_i}(x/v)
                         \le C^2 r(1+r)^2 .
\tag{12.4.37}
$$

 At width zero interpret $|G|_v^2$ as the increasing limit of the squared norms of finite slots. To see this, work inside the weakly compact set of product solutions with the norm bound on the right, including its square root. For any finite list of tests $(v,i)$, every convex combination has a solution with the desired bound by [(12.4.36)](#equation-common-exact-solutions-at-finitely-many-porous-simultaneous-and-extremal-forms), grouping equal widths and using the weighted law of the centers for each. The testing functions on this compact convex set, including the Haar term, are convex and weakly lower semicontinuous. At zero width first truncate to finitely many slots to have finite tests. Finite-dimensional separation of the closed convex upper image from a forbidden lower orthant gives a nonnegative separating vector, contradicting the convex combination assertion. More explicitly, if the vector whose coordinates all equal the bound were outside the upper image, strong separation of that point would give such a vector. The image is closed by compactness and lower semicontinuity. The finite intersection property on the weakly compact set yields [(12.4.37)](#equation-common-exact-solutions-at-finitely-many-porous-simultaneous-and-extremal-forms-2), including all finite slot truncations at width zero. The canonical trace solves the equation as in [Theorem 12.4.3](#theorem-exact-division-with-a-smoothed-porous-law-and-a-haar). This is a uniform bound for a fixed list of scales, with a cost depending on its length. Taking $r$ to infinity is not justified.

---

[Previous · Semigroup curves and concentrated measures](semigroup-curves-and-concentrated-measures.md) | [Next · Conditional clusters and ambient bounds](conditional-clusters-and-ambient-bounds.md)
