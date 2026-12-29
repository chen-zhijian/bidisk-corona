# Chapter 18. Selection, composition and retractions

[The bidisk corona problem](../README.md) · Volume IV. Analytic disks, interpolation and selection

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/analytic-selection.html#chapter-selection-composition-and-retractions) · [PDF](../books/analytic-selection.pdf#page=85) · [LaTeX](../books/analytic-selection.tex) · [Bibliography](../references.md)

A choice on each affine space of inverse columns should be compatible with restriction, with passage from one disk to the next and with analytic variation. The first result treats trees with a single attachment point at each step. The later results specify extra requirements arising from powers, simultaneous substitutions and changes of local solution.

- [§18.1 Holomorphic selection](#section-holomorphic-selection)
- [§18.2 Powers of a coordinate and analytic disks](#section-powers-of-a-coordinate-and-analytic-disks)
- [§18.3 Disk compositions and simultaneous retractions](#section-disk-compositions-and-simultaneous-retractions)
- [§18.4 Banach space data and analytic averages](#section-banach-space-data-and-analytic-averages)
- [§18.5 Changing local solutions](#section-changing-local-solutions)
- [§18.6 Reflection and smooth inverse columns](#section-reflection-and-smooth-inverse-columns)

<a id="section-holomorphic-selection"></a>

## 18.1. Holomorphic selection

Suitably chosen balls in the affine spaces of inverses permit successive disk extensions with uniform bounds. Agreement at a single attachment point is weaker than agreement on the multiple overlaps present in a bidisk.

Let $K(y)$ be compact convex sets in a fixed complex Euclidean space, indexed by $y\in\overline{\mathbb D}^2$. Consider the following property. For every holomorphic map $\psi:{\mathbb D}\to\overline{\mathbb D}^2$, every $t_0\in{\mathbb D}$ and every $g\in K(\psi(t_0))$, there is a holomorphic $G$ with

<a id="equation-holomorphic-selection"></a>

$$
G(t_0)=g,\qquad G(t)\in K(\psi(t))
                              \quad\text{for every } t\in{\mathbb D}.
\tag{18.1.1}
$$

 In particular the constraints hold throughout each disk.

<a id="theorem-the-circular-selection-property-of-corona-data"></a>

#### Theorem 18.1.1. The circular selection property of corona data

 For any row $F$ in the bidisk algebra with $\delta\le |F|\le 1$, the balls in the affine spaces $F(y)g=1$ given in [§18.1(i)](#subsection-holomorphic-selection-a-formula-with-a-prescribed-value) have property [(18.1.1)](#equation-holomorphic-selection), with bounds depending only on $\delta$ and the row length. The formula lets us choose compatible solutions along arbitrarily long trees of disks with one point of attachment at each step.

<a id="proposition-a-limitation-of-circular-selection"></a>

#### Proposition 18.1.2. A limitation of circular selection

 For every $D>1$ there exist continuous functions $v:\overline{\mathbb D}^2\to{\mathbb C}$ and $R:\overline{\mathbb D}^2\to[1,\infty)$ for which the closed disks

$$
K(y)=\{g\in{\mathbb C}:|g-v(y)|\le R(y)\}
$$

 have property [(18.1.1)](#equation-holomorphic-selection), yet no holomorphic $h$ on $\mathbb D^2$ satisfies

<a id="equation-holomorphic-selection-2"></a>

$$
|h-v|\le D R .
\tag{18.1.2}
$$

 The ratios of the largest to smallest radii in the construction grow without bound. [§18.1(xi)](#subsection-holomorphic-selection-a-coordinate-disk-must-already-see-a-large-error) shows that even a coordinate disk forces this growth.

**Relevance to [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).** A bounded holomorphic selection for the particular balls of [Theorem 18.1.1](#theorem-the-circular-selection-property-of-corona-data) with a uniform bound would solve the bidisk corona problem, including its equivalent formulation with a fixed singular inner generator. [Proposition 18.1.2](#proposition-a-limitation-of-circular-selection) rules out a deduction using [(18.1.1)](#equation-holomorphic-selection) alone for arbitrary disks of variable radius. It leaves the actual corona balls open. We also give an equivalent test on representing measures and exhibit a failure of a proposed way to generate all those measures.

<a id="subsection-holomorphic-selection-a-formula-with-a-prescribed-value"></a>

### (i) A formula with a prescribed value

Let $F$ be a holomorphic row of length $m$ on any domain, $\delta\le |F|\le 2$, $0<\delta\le1$, and suppose $FY=1$ for a holomorphic column of norm at most $B$. For a nonzero row $a$ put $p_a=a^*/|a|^2$. Use the balls

<a id="equation-holomorphic-selection-a-formula-with-a-prescribed-value"></a>

$$
\mathcal K_M(a)=\{g:ag=1,\quad |g-p_a|\le M|a|\sqrt{1+|a|^2}\}.
\tag{18.1.3}
$$

 There is $C_\delta$ such that, for $M\ge C_\delta(1+B)$, any value in $\mathcal K_M(f)$ at any fixed point with row $f$ extends to a holomorphic selection $G\in\mathcal K_M(F)$ throughout the domain.

If $m=1$, take $1/F$. Otherwise by convexity it suffices to prescribe a relative boundary point $p+v_0$, where

$$
s=|f|^2,\quad p=p_f,\quad fv_0=0,\qquad
                      |v_0|=M\sqrt{s(1+s)} .
$$

 Write $\Delta=F-f$, $u=Fp$, and define

<a id="equation-holomorphic-selection-a-formula-with-a-prescribed-value-2"></a>

$$
\begin{aligned}
 H&=(2-u)p+(1-u)^2Y,\\
 A&=(Fp)v_0-(Fv_0)p,\qquad
 b=\frac{1+F f^*}{1+s},\qquad k=\frac{\Delta v_0}{s|v_0|^2},\\
                         G&=H+(b+k)A .
\end{aligned}
\tag{18.1.4}
$$

 All expressions are holomorphic. We have $FH=1,\ FA=0$, and $G=p+v_0$ wherever $F=f$. Even on the larger set $Fp=1$ the formula is independent of the choice of $Y$.

**The quadratic margin.** The operator norm of contraction by $F$ on the exterior square is $|F|$, as seen in orthonormal coordinates with $F=(|F|,0,\ldots,0)$. Thus $|A|\le |F|\,|p\wedge v_0|=|F|M\sqrt{1+s}$. Since

$$
(1+|F|^2)(1+s)-|1+F f^*|^2
                      =|\Delta|^2+|F\wedge f|^2 ,
$$

 we obtain

<a id="equation-holomorphic-selection-a-formula-with-a-prescribed-value-3"></a>

$$
|bA|^2\le M^2 |F|^2(1+|F|^2)
                         -\frac{\delta^2}{5} M^2|\Delta|^2 .
\tag{18.1.5}
$$

<a id="subsection-holomorphic-selection-why-the-linear-correction-is-needed"></a>

### (ii) Why the linear correction is needed

Set $d=(I-p f)\Delta^*/s$. Taylor expansion in real coordinates at $f$ gives

$$
p_F=(2-u)p+d+O_\delta(|\Delta|^2).
$$

 For $|\Delta|\le\delta/2$ use the second derivatives of $a^*/|a|^2$. For larger $|\Delta|$ the bound follows by enlarging the constant, since both rows have length at least $\delta$. Consequently, for $M\ge1$,

<a id="equation-holomorphic-selection-why-the-linear-correction-is-needed"></a>

$$
G-p_F=bA+e+E,\qquad e=kv_0-d,\qquad
                     |E|\le C_\delta(1+B)|\Delta|^2.
\tag{18.1.6}
$$

 Indeed $1-u=-\Delta p$, $|A-v_0|\le C M|\Delta|$ and $|k|\le C_\delta|\Delta|/M$. Also $|e|\le C_\delta|\Delta|$. The scalar $k$ ensures

$$
{\operatorname{Re}}(v_0^* e)={\operatorname{Re}}\left(\frac{\Delta v_0}s
                    -\frac{\overline{\Delta v_0}}s\right)=0 .
$$

 Thus the cross term between $bA$ and $e$ costs at most $C_\delta M|\Delta|^2$ since $|bA-v_0|\le C M|\Delta|$. Squaring [(18.1.6)](#equation-holomorphic-selection-why-the-linear-correction-is-needed), using $|\Delta|\le4$, gives

$$
|G-p_F|^2\le |bA|^2+
       C_\delta\big((1+B)M+(1+B)^2\big)|\Delta|^2 .
$$

 For $M$ as in [§18.1(i)](#subsection-holomorphic-selection-a-formula-with-a-prescribed-value) with a sufficiently large constant, [(18.1.5)](#equation-holomorphic-selection-a-formula-with-a-prescribed-value-3) absorbs the last term. This proves the assertion. $\square$

**On disks.** Apply the formula to $F\circ\psi$ using Carleson's disk corona theorem [[11]](../references.md#ref-carleson-corona) for $Y$. The same $M=M(m,\delta)$ works for all disks. Here $F$ is continuous on the closed bidisk and holomorphic inside. Its compositions with disks meeting the boundary are holomorphic by uniform approximation by polynomials.

**Compatible solutions.** Start on one disk and prescribe any value in [(18.1.3)](#equation-holomorphic-selection-a-formula-with-a-prescribed-value). Whenever a new disk is attached at one point, use the value already assigned there. Induction gives a bounded selection on the union with the indicated identifications, analytic on each disk. This also works for countably many attachments. There is no prescribed compatibility at a second intersection or at distinct preimages of a point on an individual disk.

<a id="subsection-holomorphic-selection-an-extension-estimate-on-a-sublevel-set"></a>

### (iii) An extension estimate on a sublevel set

Fix $0<r<1$. Let $q$ be a disk Schur function and let $b$ be holomorphic, of modulus at most one, on $\{|q|<r\}$. There exists $b_1\in{H^\infty}({\mathbb D})$ such that

<a id="equation-holomorphic-selection-an-extension-estimate-on-a-sublevel"></a>

$$
{\left\|b_1\right\|_{\infty}}\le C_r,\qquad
              |b_1-b|\le C_r |q|\quad (|q|<r/3).
\tag{18.1.7}
$$

 The constant is independent of the number of components and the zeros of $q$. We give details of the bounded $\bar\partial$ estimate used here.

Choose a smooth radial cutoff $\chi$ equal to one up to radius $r/3$ and zero from $r/2$ onwards. Extend $u=\chi(q)b$ by zero. Set $B={\bar\partial} u/q$, defined to be zero off the transition region. Here ${\bar\partial},\partial$ denote scalar Wirtinger derivatives. On that region

$$
|B|^2+|\partial B|
                     \le C_r\big(|q'|^2+|b'|^2\big).
$$

 For a smooth real cutoff $\eta$ that is one up to $r/2$ and zero from $2r/3$ onwards, set $\Phi=\eta(q)^2 |b|^2+C_r'|q|^2$. Differentiation and the inequality $2ab\le\epsilon a^2+b^2/\epsilon$ give

$$
\partial{\bar\partial}(\eta(q)^2 |b|^2)\ge
              \tfrac12\eta(q)^2|b'|^2-C_r''|q'|^2 .
$$

 Indeed the cross terms are bounded by $C_r|\eta(q)|\,|q'||b'|$. Choosing $C_r'$ large, and multiplying $\Phi$ by a fixed factor if needed, yields

<a id="equation-holomorphic-selection-an-extension-estimate-on-a-sublevel-2"></a>

$$
0\le\Phi\le C_r,\qquad
          |B|^2+|\partial B|\le\partial{\bar\partial}\Phi .
\tag{18.1.8}
$$

**The needed estimate.** If smooth $B,\Phi$ on the disk satisfy [(18.1.8)](#equation-holomorphic-selection-an-extension-estimate-on-a-sublevel-2), then ${\bar\partial} U=B$ has a solution bounded by a constant depending only on the bound in [(18.1.8)](#equation-holomorphic-selection-an-extension-estimate-on-a-sublevel-2). Applying this assertion, $b_1=u-qU$ proves [(18.1.7)](#equation-holomorphic-selection-an-extension-estimate-on-a-sublevel). We verify the assertion next, following the method of the disk estimates of Wolff. This local lemma will only be used with $r$ fixed for each individual example.

<a id="subsection-holomorphic-selection-from-a-boundary-pairing-to-an-interior-bound"></a>

### (iv) From a boundary pairing to an interior bound

First take data smooth past the closed disk. Write $dA=dx\,dy/\pi$, $dm$ for normalized arc length and $L(z)=\log(1/|z|^2)$. For $a\in H^2$ the Green formula yields

<a id="equation-holomorphic-selection-from-a-boundary-pairing-to-an"></a>

$$
\int_{\mathbb D} |a'|^2 L\,dA\le\left\|a\right\|_2^2,\qquad
 \int_{\mathbb D} (|B|^2+|\partial B|)|a|^2 L\,dA\le C_r\left\|a\right\|_2^2.
\tag{18.1.9}
$$

 Indeed apply the formula to $|a|^2$ and $\exp(\Phi)|a|^2$. The mixed derivative of the latter is $\exp(\Phi)(|a'+a\partial\Phi|^2+|a|^2\partial{\bar\partial}\Phi)$. Use smaller disks and take limits. Also $\int |a|^2 L\,dA\le\left\|a\right\|_2^2$ by radial means.

Take a smooth solution $U_0$ of ${\bar\partial} U_0=B$ by the Cauchy transform of a smooth compactly supported extension. For any analytic polynomial $h$, Stokes' formula and integration by parts give

$$
\int_{\mathbb T} z h U_0\,dm=\int_{\mathbb D} B h\,dA
                       =\int_{\mathbb D} \partial(z B h)L\,dA .
$$

 The last equality uses $\partial L=-1/z$ and the vanishing boundary value of $L$. Factor $h=ab$ with $a,b\in H^2$, $\left\|a\right\|_2\left\|b\right\|_2=\left\|h\right\|_1$, using the inner factor and the square root of the outer factor. By [(18.1.9)](#equation-holomorphic-selection-from-a-boundary-pairing-to-an) and Cauchy–Schwarz the last integral has modulus at most $C_r\left\|h\right\|_1$. For instance the term with $a'b$ uses the first estimate for $a$ and the second for $b$. For the term with $\partial B$ use the second for both.

Hahn–Banach gives a bounded boundary function with these pairings of norm at most $C_r$. Subtract it from $U_0$ on the circle. The difference has no negative Fourier coefficients, hence is the trace of an $H^\infty$ function $A$. Put $U=U_0-A$. The harmonic extension of its trace has the asserted bound, and the difference from this extension is bounded by $C_r$ by the Green formula at each point. Indeed its mixed derivative is $\partial B$, dominated in modulus by $\partial{\bar\partial}\Phi$. The Green potential of the latter is at most ${\left\|\Phi\right\|_{\infty}}$.

For data on the open disk apply the result to $t B(tz),\Phi(tz)$ for $0<t<1$, then rescale. On a disk exhaustion the solutions are uniformly bounded. Subtracting local smooth primitives leaves holomorphic functions, so a diagonal normal limit solves the equation on the full disk. This proves [(18.1.7)](#equation-holomorphic-selection-an-extension-estimate-on-a-sublevel). $\square$

<a id="subsection-holomorphic-selection-large-distance-on-a-curve"></a>

### (v) Large distance on a curve

Take $0<c\le1/16$ and $n,l\ge2$ with $2^{-n},2^{-l}\le c/4$. Set

$$
b_c(t)=\frac{t-c}{1-ct},\quad
      q(z,w)=\frac{w^l-b_c(z^n)}{2},\qquad
      V=\{y=(z,w)\in\mathbb D^2:q(y)=0\}.
$$

 The two branch values of this surface are useful for obtaining large corona constants. See B.-G. Oh (2006) [[33]](../references.md#ref-oh) for a related construction. Here are the facts we need.

Write $F(y)=(z,w)$. On $\{|q|<c/8\}$ we have $|F|\ge1/2$. Indeed if both coordinates have modulus at most $1/2$, then $|b_c(z^n)|\ge(3c/4)/(1+c^2/4)$, giving $|q|>c/8$. Every bounded holomorphic column solving $FG=1$ on $V$ has

<a id="equation-holomorphic-selection-large-distance-on-a-curve"></a>

$$
{\left\|G\right\|_{\infty}}\ge 1/c .
\tag{18.1.10}
$$

 To see this, average the equation over $z^n=t,\ w^l=b_c(t)$. For $t\ne 0,c$ write $A$ for the average over this fiber. Then $t A(z^{1-n}G_1)+b_c(t) A(w^{1-l}G_2)=1$. Both averages extend holomorphically, since growth at either puncture has order less than one. The second average is bounded by ${\left\|G_2\right\|_{\infty}}$ by the maximum principle on circles tending to one. Evaluation at $t=0$ proves [(18.1.10)](#equation-holomorphic-selection-large-distance-on-a-curve).

**A reference column.** Set $r=c/8$ and on $|q|<r$ put

$$
N=\frac1c\binom{z^{n-1}}{-(1-cz^n)w^{l-1}},\qquad
        U=N/(F N),\qquad J=\binom{-w}z .
$$

 Here $FN=1-2(1-cz^n)q/c$, so $U$ is bounded on this region, with a bound allowed to depend on $c,n,l$. It is rational and holomorphic on a neighborhood of its closure in $\overline{\mathbb D}^2$.

Define $v=\det(p_F,U)$ for $|q|\le r/2$, and extend it smoothly to $\overline{\mathbb D}^2$ by a cutoff vanishing for $|q|\ge 3r/4$. On the smaller region $U=p_F+Jv$, since $\det(p_F,J)=1$.

<a id="subsection-holomorphic-selection-extending-a-selection-off-the-curve"></a>

### (vi) Extending a selection off the curve

Use

<a id="equation-holomorphic-selection-extending-a-selection-off-the-curve"></a>

$$
d(y)=\sqrt{1+|y|^2},\qquad R(y)=(M+L |q(y)|)d(y).
\tag{18.1.11}
$$

 Here $M\ge1$ is an absolute constant from [§18.1(i)](#subsection-holomorphic-selection-a-formula-with-a-prescribed-value), for rows of length two with $1/2\le |F|\le2$ on a disk. The parameter $L$ will be large. In the rest of the construction $C_*$ may depend on $c,n,l,M$, and is independent of the testing disk and $L$.

Fix any disk $\psi$, abbreviate $y=\psi(t)$, and fix $y_0=\psi(t_0)$. Write $f=F(y_0)$ and $\Delta=y-y_0$. First suppose $|q(y_0)|<r/4$. On each component of $\{|q\circ\psi|<r\}$ choose $Y$ with $FY=1$ and a common absolute bound. Indeed every component is simply connected by the maximum principle inside Jordan curves. Apply the disk theorem after a Riemann map.

For a chosen $\theta\in{\mathbb T}$, use [(18.1.4)](#equation-holomorphic-selection-a-formula-with-a-prescribed-value-2) with the prescribed value $U(y_0)-J(y_0)(v(y_0)+\theta M d(y_0))$. This belongs to the relative boundary in [(18.1.3)](#equation-holomorphic-selection-a-formula-with-a-prescribed-value). Use the same parameters on every component, even those missing $t_0$. The estimates for [(18.1.4)](#equation-holomorphic-selection-a-formula-with-a-prescribed-value-2) only use the row values and the bound on $Y$. Put $h=\det(G,U)$, so $G=U-Jh$. We have

<a id="equation-holomorphic-selection-extending-a-selection-off-the-curve-2"></a>

$$
h(t_0)=v(y_0)+\theta M d(y_0),\qquad
             |h-v(y)|\le M d(y)\quad (|q(y)|\le r/2).
\tag{18.1.12}
$$

**Retaining the value and derivative.** Formula [(18.1.4)](#equation-holomorphic-selection-a-formula-with-a-prescribed-value-2) gives

<a id="equation-holomorphic-selection-extending-a-selection-off-the-curve-3"></a>

$$
h=A_0+A_1\Delta_1+A_2\Delta_2+
                    \sum_{i,j=1}^2\Delta_i\Delta_j h_{ij}(t),
\tag{18.1.13}
$$

 where the $A_i$ are constants and all quantities on the right except the increments are bounded by $C_*$ on the sublevel set. Indeed the term involving $Y$ contains $(1-u)^2=(\Delta p_f)^2$. Everything else is a rational function of $y$ with bounded coefficients and denominator bounded away from zero. Subtract its affine Taylor polynomial at $y_0$ and clear the denominator. The resulting polynomial has no terms of degree below two in $\Delta$. Group the terms and divide back. This proves [(18.1.13)](#equation-holomorphic-selection-extending-a-selection-off-the-curve-3) on all components with the same affine part.

<a id="subsection-holomorphic-selection-quadratic-control-at-the-marked-point"></a>

### (vii) Quadratic control at the marked point

Apply [(18.1.7)](#equation-holomorphic-selection-an-extension-estimate-on-a-sublevel) to each $h_{ij}$ in [(18.1.13)](#equation-holomorphic-selection-extending-a-selection-off-the-curve-3), after scaling, using $q\circ\psi$ as symbol. Substitution gives a holomorphic $h_1$ on the full disk of norm at most $C_*$. In $|q(y)|<r/3$, $|h_1-h|\le C_*|q(y)|\,|\Delta|^2$. If $|q(y)|\ge r/3$, then $|\Delta|$ is bounded below by a positive constant depending only on the example, since $|q(y_0)|<r/4$ and $q$ is Lipschitz. We conclude

<a id="equation-holomorphic-selection-quadratic-control-at-the-marked-point"></a>

$$
\begin{aligned}
     h_1(t_0)&=v(y_0)+\theta M d(y_0),\\
    |h_1(t)-v(y)|&\le M d(y)+C_* |q(y)|\,|\Delta|^2 .
 \end{aligned}
\tag{18.1.14}
$$

 In particular there is a holomorphic $h_b$ with norm at most $C_*$ and $|h_b-v|\le M d+C_*|q|$. Choose any starting point with $|q|<r/4$ for this last assertion, or take zero if none exists.

**Centers with $|q(y_0)|\ge r/4$.** There is an affine holomorphic function $T$ of $y$, with bounded coefficients, satisfying

$$
T(y_0)=v(y_0)+\theta M d(y_0),\qquad
             |T-v|\le M d+C_*|\Delta|^2 .
$$

 For example, choose its derivatives to make the real differential of $|T-v|-Md$ zero at $y_0$. This is possible because ${\operatorname{Re}}(\bar\theta\,dT)$ ranges over all real linear forms. The Taylor bound is uniform since $Md(y_0)\ge1$, and away from the center one can increase $C_*$.

Set $E=(1-q(y)/q(y_0))^2$ and $h_1=E h_b+(1-E)T$. Then $h_1-T=O_*(|\Delta|^2)$. This proves [(18.1.14)](#equation-holomorphic-selection-quadratic-control-at-the-marked-point) where $|q(y)|\ge r/8$. In the remaining region $|\Delta|$ is bounded below and $h_1-h_b=O_*(|q(y)|)$, again giving [(18.1.14)](#equation-holomorphic-selection-quadratic-control-at-the-marked-point).

**Using the margin.** Put $B_0(y)=(1+y y_0^*)/d(y_0)$, treating points as rows. As in [(18.1.5)](#equation-holomorphic-selection-a-formula-with-a-prescribed-value-3), $d(y)-|B_0(y)|\ge |\Delta|^2/(6\sqrt3)$. Choose $\alpha\in{\mathbb T}$ with $\alpha q(y_0)=\theta|q(y_0)|$. Then $h_1+L\alpha q B_0$ attains $v(y_0)+\theta R(y_0)$ and stays in the disks [(18.1.11)](#equation-holomorphic-selection-extending-a-selection-off-the-curve) for $L\ge6\sqrt3 C_*$. Convexity proves [(18.1.1)](#equation-holomorphic-selection) for all values. $\square$

<a id="subsection-holomorphic-selection-a-global-selection-would-solve-a-curve-equation"></a>

### (viii) A global selection would solve a curve equation

If $h$ satisfied [(18.1.2)](#equation-holomorphic-selection-2), then on $V$ the column $U-J h$ would be holomorphic, would solve $FG=1$, and would have

$$
|U-Jh|\le |p_F|+|J|\,|v-h|\le 2+\sqrt6 D M .
$$

 Choose $c$ so small that the right side is strictly less than $1/c$, and then choose the degrees and $L$ as above. This contradicts [(18.1.10)](#equation-holomorphic-selection-large-distance-on-a-curve), completing [Proposition 18.1.2](#proposition-a-limitation-of-circular-selection). $\square$

**An equivalent formulation for the actual corona problem.** Let $F$ be a polynomial row with $\delta\le|F|\le1$ on $\overline{\mathbb D}^2$. On the compact product $X=\overline{\mathbb D}^2\times\overline{\mathbb B}_m$, where the last coordinate $a$ is a row, define

<a id="equation-holomorphic-selection-a-global-selection-would-solve-a"></a>

$$
\begin{aligned}
   P_F(y,a)&=\max_{g\in\mathcal K_M(F(y))}{\operatorname{Re}}(ag)\\
       &={\operatorname{Re}}(a p_F)+M\sqrt{1+|F|^2}\,|a\wedge F| .
 \end{aligned}
\tag{18.1.15}
$$

 The formula follows by projecting onto $\ker F$, since $|a(I-p_F F)|=|a\wedge F|/|F|$. Write ${\mathcal A}(X)$ for the algebra of continuous functions holomorphic in the interior. Fix any $x\in\mathbb D^2$.

For the uniform corona theorem in length $m$, it is necessary and sufficient that some $M=M(m,\delta)$ work for all these rows in the inequality

<a id="equation-holomorphic-selection-a-global-selection-would-solve-a-2"></a>

$$
\boxed{\qquad \int_X P_F\,d\lambda\ge0
       \quad\text{for all probabilities representing }(x,0)
                  \text{ on }{\mathcal A}(X).\qquad}
\tag{18.1.16}
$$

 Indeed a bounded solution for polynomial data can be chosen in the bidisk algebra with at most a factor of two in the bound, by dilating slightly and dividing by the resulting pairing. It belongs to [(18.1.3)](#equation-holomorphic-selection-a-formula-with-a-prescribed-value) for $M$ sufficiently large. Then ${\operatorname{Re}}(aG(y))$ is a minorant in [(18.1.15)](#equation-holomorphic-selection-a-global-selection-would-solve-a) with integral zero. A uniform theorem for polynomial data extends to general bounded data by approximating dilations and passing to a normal limit. [§18.1(ix)](#subsection-holomorphic-selection-from-representing-measures-to-a-selection) proves the converse.

<a id="subsection-holomorphic-selection-from-representing-measures-to-a-selection"></a>

### (ix) From representing measures to a selection

The argument also applies to

<a id="equation-holomorphic-selection-from-representing-measures-to-a-selection"></a>

$$
P(y,a)={\operatorname{Re}}(a v(y))+R(y)|a|
\tag{18.1.17}
$$

 on $X=\overline{\mathbb D}^2\times{\overline{\mathbb D}}$ for the scalar example. Both [(18.1.15)](#equation-holomorphic-selection-a-global-selection-would-solve-a) and [(18.1.17)](#equation-holomorphic-selection-from-representing-measures-to-a-selection) are support functions $P(y,a)=\max_{g\in K(y)}{\operatorname{Re}}(ag)$ of bounded compact convex sets.

If every representing measure at $(x,0)$ has nonnegative integral of $P$, there are $h_j\in{\mathcal A}(X)$ such that

<a id="equation-holomorphic-selection-from-representing-measures-to-a-selection-2"></a>

$$
{\operatorname{Re}} h_j\le P,\qquad {\operatorname{Re}} h_j(x,0)\ge-1/j .
\tag{18.1.18}
$$

 Here is the separation argument. On real continuous functions let $p(b)$ be the infimum of ${\operatorname{Re}} h(x,0)$ over $h\in{\mathcal A}(X)$ with ${\operatorname{Re}} h\ge b$. This is finite and sublinear. Take a real linear functional dominated by $p$ and agreeing at $-P$, by Hahn–Banach. It is positive, since $p(-b)\le0$ for $b\ge0$, and agrees with evaluation on real parts from ${\mathcal A}(X)$ by testing both signs. Its probability measure therefore represents $(x,0)$. Consequently $p(-P)\le0$, proving [(18.1.18)](#equation-holomorphic-selection-from-representing-measures-to-a-selection-2).

The nonnegative harmonic functions $-{\operatorname{Re}} h_j(y,0)$ tend to zero locally uniformly by Harnack's inequality. After subtracting imaginary constants at $(x,0)$, take a subsequence tending locally uniformly to a holomorphic $h$ in the interior of $X$. For normality, exponentiate $h_j$ and take a normal limit using the uniform upper bound on their real parts. The limit is nonzero at $(x,0)$ and hence zero-free by Hurwitz. The normalized logarithms then converge on compacta by integrating the logarithmic derivatives. In particular ${\operatorname{Re}} h(y,0)=0$.

Write the linear term of $h$ in the last variables as $aG(y)$. Substitute $t a$ into ${\operatorname{Re}} h\le P$, divide by $t>0$ and let $t\downarrow0$. Positive homogeneity yields

$$
{\operatorname{Re}}(aG(y))\le P(y,a)
$$

 for every $a$. Separation in finite dimensions gives $G(y)\in K(y)$. This proves sufficiency in [(18.1.16)](#equation-holomorphic-selection-a-global-selection-would-solve-a-2). In the scalar example it proves that some representing probability has $\int P<0$. $\square$

<a id="subsection-holomorphic-selection-why-successive-disk-tests-are-insufficient"></a>

### (x) Why successive disk tests are insufficient

Consider either [(18.1.15)](#equation-holomorphic-selection-a-global-selection-would-solve-a) with $M$ from [§18.1(i)](#subsection-holomorphic-selection-a-formula-with-a-prescribed-value), or [(18.1.17)](#equation-holomorphic-selection-from-representing-measures-to-a-selection). Let $\phi:{\overline{\mathbb D}}\to X$ be continuous and holomorphic inside. For every probability $\sigma$ on ${\overline{\mathbb D}}$ representing zero on the disk algebra,

<a id="equation-holomorphic-selection-why-successive-disk-tests-are-insufficient"></a>

$$
\int P(\phi(t))\,d\sigma(t)\ge P(\phi(0)).
\tag{18.1.19}
$$

 To prove this, write $\phi=(\psi,a)$, and take a maximizer $g$ for the right side. Property [(18.1.1)](#equation-holomorphic-selection) supplies a holomorphic selection $G$ along $\psi$ with $G(0)=g$. Use the disk algebra function $a(rt)G(rt)$ for $0<r<1$. Its real part is at most $P(\phi(rt))$ and has integral equal to $P(\phi(0))$. Continuity gives [(18.1.19)](#equation-holomorphic-selection-why-successive-disk-tests-are-insufficient) as $r\uparrow1$.

In particular both functions are plurisubharmonic by the circle submean inequality on complex lines. Start with a point mass at $(x,0)$. One may now repeatedly replace a point $u$ by a probability in either of the following classes.

- a measure $\phi_*\sigma$ from [(18.1.19)](#equation-holomorphic-selection-why-successive-disk-tests-are-insufficient) with $\phi(0)=u$, even when $\sigma$ is not a Jensen measure,

- any probability whose integral of every continuous function plurisubharmonic inside $X$ is at least its value at $u$.

For a distribution of points the replacements may be made by measurable probability kernels. They preserve all analytic moments and can only increase the integral of $P$. Hence [(18.1.16)](#equation-holomorphic-selection-a-global-selection-would-solve-a-2) holds for all measures so obtained, including weak limits and convex mixtures. The bound is independent of the number of steps.

**Strict limitation.** For $X=\overline{\mathbb D}^3$ use [(18.1.17)](#equation-holomorphic-selection-from-representing-measures-to-a-selection). By [§18.1(ix)](#subsection-holomorphic-selection-from-representing-measures-to-a-selection) there is a probability representing $(x,0)$ with strictly negative integral, while all these successive replacements have nonnegative integral. Thus even this larger family cannot generate every representing measure. For background on a related weak-star closure of a cone of annihilating measures, see Gogus and Poletsky (2009) [[19]](../references.md#ref-gogus-poletsky).

The separating function [(18.1.17)](#equation-holomorphic-selection-from-representing-measures-to-a-selection) uses large variation of the radii in [(18.1.11)](#equation-holomorphic-selection-extending-a-selection-off-the-curve). The functions [(18.1.15)](#equation-holomorphic-selection-a-global-selection-would-solve-a) have the additional constraint of a single bounded holomorphic row with a fixed lower bound. Whether [(18.1.16)](#equation-holomorphic-selection-a-global-selection-would-solve-a-2) holds for those functions on all representing measures is the remaining question.

<a id="subsection-holomorphic-selection-a-coordinate-disk-must-already-see-a-large-error"></a>

### (xi) A coordinate disk must already see a large error

In [§18.1(v)](#subsection-holomorphic-selection-large-distance-on-a-curve) one cannot avoid the large radii merely by changing the extension of $v$ off the curve. We give a quantitative reason. For $u\in C(\overline{\mathbb D}^2)$ let $d_1(u)$ be the supremum of the distances to $H^\infty({\mathbb D})$ on the coordinate disks, in the supremum norm on the whole open disk. Freeze either coordinate at any point of ${\overline{\mathbb D}}$. For every such $u$ with $u=v$ on $V$,

<a id="equation-holomorphic-selection-a-coordinate-disk-must-already-see"></a>

$$
d_1(u)\ge \frac{1/c-3}{C}
\tag{18.1.20}
$$

 for an absolute $C$.

For $a$ in the bidisk algebra consider the continuous average

$$
H(X,Y)=\frac1{nl}\sum_{z^n=X,\ w^l=Y} z w\,a(z,w)u(z,w).
$$

 Use multiplicity at zeros. Then $H(0,Y)=H(X,0)=0$. On $|X|,|Y|\le3/4$ there is a holomorphic $B(X,Y)$ vanishing on both axes with

<a id="equation-holomorphic-selection-a-coordinate-disk-must-already-see-2"></a>

$$
|H-B|\le C d_1(u) \int_{\mathbb T^2}|a|\,dm\,dm .
\tag{18.1.21}
$$

**One variable at a time.** Fix $w$, and in the first average replace $u(\cdot,w)$ by a disk function with uniform error $d_1(u)+\epsilon$. The new average is analytic in $X$ by the root filter, and its Cauchy representation uses radial traces on the unit circle. The error at an interior $X$ of modulus at most $3/4$ is bounded by

$$
7(d_1(u)+\epsilon)\int_{\mathbb T} |a(\zeta,w)|\,dm(\zeta).
$$

 Indeed the root average of $|a|$ is subharmonic in $X$, and the Poisson kernel is at most 7. On replacing the new boundary values by the old in the Cauchy integral, use the same bound with 4 in place of 7. Average over the second roots, again using the submean estimate. This bounds $H-C_X H$ by the right side of [(18.1.21)](#equation-holomorphic-selection-a-coordinate-disk-must-already-see-2), where $C_X$ is the circle Cauchy integral. For $C_X(H-C_YH)$ do the $Y$ estimate first on $|X|=1$, then integrate in $X$. Let $\epsilon$ tend to zero. This proves the bound for $C_X C_Y H$. Subtract its restrictions to the two axes and add back its value at zero to get $B$.

<a id="subsection-holomorphic-selection-the-coefficient-forced-by-the-curve"></a>

### (xii) The coefficient forced by the curve

It follows from [(18.1.21)](#equation-holomorphic-selection-a-coordinate-disk-must-already-see-2) that

<a id="equation-holomorphic-selection-the-coefficient-forced-by-the-curve"></a>

$$
\left|\frac1{2\pi i}\int_{|t|=1/2}
       \frac{H(t,b_c(t))}{t b_c(t)}\,dt\right|
     \le C d_1(u)\int_{\mathbb T^2}|a|\,dm\,dm .
\tag{18.1.22}
$$

 Indeed on and inside the contour $|b_c(t)|\le3/4$, and on it $|b_c(t)|\ge1/3$. The integral for $B$ vanishes because $B$ is divisible by $XY$.

For $a=1,\ u|_V=v$, use the identity $Jv=U-p_F$. On $V$ it gives

$$
zw v=-t/c+|z|^2/(|z|^2+|w|^2),\qquad t=z^n .
$$

 The integral from the first term is $-(1-c^2)/c$ by the residue at $c$. The second contributes at most $(1+c/2)/(1/2-c)$, which is less than $3-c$ in our range. This proves [(18.1.20)](#equation-holomorphic-selection-a-coordinate-disk-must-already-see). The only information about $u|_V$ used here is its values above the circle $|t|=1/2$. $\square$

**A boundary version.** Let $d_*(u)$ be defined like $d_1(u)$ but with all holomorphic maps ${\mathbb D}\to\overline{\mathbb D}^2$. Let $\nu$ be the probability obtained by uniformly averaging over $\zeta\in{\mathbb T}$ and then the roots $z^n=\zeta,\ w^l=b_c(\zeta)$. With the same absolute-constant convention one has

<a id="equation-holomorphic-selection-the-coefficient-forced-by-the-curve-2"></a>

$$
\boxed{\quad
  \left|\int_{\mathbb T^2} zw\,\overline{w^l}\,a u\,d\nu\right|
    \le C d_*(u)\left(\int_{\mathbb T^2}|a|\,d\nu+
                              \int_{\mathbb T^2}|a|\,dm\,dm\right).
  \quad}
\tag{18.1.23}
$$

 In particular, the measure $zw\,\overline{w^l}\,a\,d\nu$ annihilates the bidisk algebra. The estimate involves a norm of the weight on the ambient torus as well as its norm on the curve. Only the latter is the total variation of the measure. [§18.1(xiii)](#subsection-holomorphic-selection-using-the-covering-disk) proves [(18.1.23)](#equation-holomorphic-selection-the-coefficient-forced-by-the-curve-2).

<a id="subsection-holomorphic-selection-using-the-covering-disk"></a>

### (xiii) Using the covering disk

Put $J_0(t)=H(t,b_c(t))$ and let $B_0$ be its Cauchy integral from ${\mathbb T}$. For $|s|\le1/2$,

<a id="equation-holomorphic-selection-using-the-covering-disk"></a>

$$
|J_0(s)-B_0(s)|\le C d_*(u)\int |a|\,d\nu .
\tag{18.1.24}
$$

 Here we use the classical uniformization theorem for Riemann surfaces. Take a universal covering $\pi:{\mathbb D}\to V$ based at a point over $s$. The surface is smooth, and one can take the connected component of the chosen point. Its universal cover is the disk since it has a nonconstant bounded holomorphic function. Then $T=(\pi_1)^n$ is inner with $T(0)=s$. Indeed a radial limit of $T$ inside the disk would force both coordinates of $\pi$ to have limits inside the disk, by the root relations and continuity along the radius. In an evenly covered neighborhood of that limiting point the final part of the lifted radius would stay in one sheet, forcing its limit inside the covering disk, a contradiction. Fatou's theorem now gives the assertion.

On the covering disk rotate both coordinates of $\pi$ by the respective roots of unity and average over all pairs of rotations. We thereby get the same uniform fiber averages as in $H$. On each rotated disk replace $u$ by a bounded analytic function with error $\le d_*(u)+\epsilon$, multiply by $zw\,a$ and take the mean. Since the law of $T^*$ on the circle is harmonic measure $d\omega_s$ at $s$, this gives

$$
|J_0(s)-\int J_0\,d\omega_s|
                        \le6 d_*(u)\int|a|\,d\nu .
$$

 Indeed the center error in the mean is at most the mean boundary error bound by subharmonicity of the absolute weight. The Poisson kernel is at most three and we let $\epsilon\downarrow0$. The law follows by testing harmonic functions of $T$. At $s=0$ repeat this calculation with the additional analytic factor $T^j$ for each $j\ge1$. It gives $\left|\widehat{J_0}(-j)\right|\le d_*(u)\int|a|\,d\nu$. Summing the negative part of the Poisson series proves [(18.1.24)](#equation-holomorphic-selection-using-the-covering-disk).

Finally $\int_{\mathbb T} J_0\overline{b_c}\,dm$ uses only the nonnegative Fourier coefficients, so equals the contour integral in [(18.1.22)](#equation-holomorphic-selection-the-coefficient-forced-by-the-curve) with $B_0(t)$ in the numerator. This follows by the convergent Laurent series for $1/b_c$ outside $|t|=c$. Apply [(18.1.24)](#equation-holomorphic-selection-using-the-covering-disk) and [(18.1.22)](#equation-holomorphic-selection-the-coefficient-forced-by-the-curve). This proves [(18.1.23)](#equation-holomorphic-selection-the-coefficient-forced-by-the-curve-2). $\square$

<a id="section-powers-of-a-coordinate-and-analytic-disks"></a>

## 18.2. Powers of a coordinate and analytic disks

For pairs one can formulate the necessary uniformity as a lower multiplier bound on quotients associated with coordinate powers. The same constant must work for every power and every admissible row. Testing each quotient with its own bound would miss this requirement.

Let $A=A({\mathbb D^2})$ be the bidisk algebra. For $U\in A$ and $n\ge1$ set

$$
Q_n(U)=\inf_{V\in A}{\left\|U+z^nV\right\|_{\infty}}.
$$

 This measures the smallest bound for a holomorphic function having the first $n$ Taylor coefficients of $U$ in $z$, with the entire second variable retained.

<a id="theorem-powers-of-a-coordinate-and-analytic-disks"></a>

#### Theorem 18.2.1.

 For pairs, the full bidisk corona assertion is equivalent to a lower bound for multiplication on these quotients. For every $0<\delta<1$ there must be a constant independent of $n,F,U$ such that

<a id="equation-powers-of-a-coordinate-and-analytic-disks"></a>

$$
\boxed{\qquad Q_n(U)\le C_\delta Q_n(F^{\mathsf T} U)
    \quad\text{if}\quad F=(f,g)\in A^2,\quad\delta\le |F|\le1 .
         \qquad}
\tag{18.2.1}
$$

 There is an exterior algebra version for every row length. We prove a related criterion asking for just one nonzero scalar value per row. It applies even to bounded holomorphic data.

**[Theorem 18.2.3](#theorem-the-logarithmic-polynomial).** Restrict the quotient to the disks $(Z(t),W(t))$ given by finite Blaschke products. On every disk [(18.2.1)](#equation-powers-of-a-coordinate-and-analytic-disks) holds uniformly by Carleson's theorem. There are polynomials $U_N$ of degree $N$ with $Q_N(U_N)\asymp \log(N+1)$ for which the largest restricted norm over disks satisfying $\min(\deg Z,\deg W)\le d$ is exactly of order

$$
\min\{d,\log(N+1)\},\qquad d\ge1.
$$

 Both coordinate degrees must grow to see the full size in this example. The unrestricted disk comparison and the uniform estimate [(18.2.1)](#equation-powers-of-a-coordinate-and-analytic-disks) remain unresolved.

<a id="subsection-powers-of-a-coordinate-and-analytic-removing-a-power-of-the-first-coordinate"></a>

### (i) Removing a power of the first coordinate

Use Euclidean norms, including for exterior powers, and extend $Q_n$ to vector functions using the same definition. We write

$$
{\mathfrak c_F}(a)=\inf\{{\left\|Y\right\|_{\infty}}:Y\in A^m,\ FY=a\},
                 \qquad a\in A .
$$

 For any $F\in A^m$ with $\delta\le |F|\le1$ on the closed bidisk there is an inverse $Y^0$ with $F Y^0=1$. Indeed all the characters are evaluations, by polynomial density and the two coordinate functions. No bound is assumed on $Y^0$. Requiring only bounded holomorphic solutions gives the same infimum. Dilate a solution and correct its residual, which tends uniformly to zero, using $Y^0$.

<a id="lemma-a-preliminary-fact"></a>

#### Lemma 18.2.2. A preliminary fact

 For each such $F$,

<a id="equation-powers-of-a-coordinate-and-analytic-disks-removing-a-power-of-the-first"></a>

$$
\lim_{n\to\infty}{\mathfrak c_F}(z^n)\le C_\delta,
\tag{18.2.2}
$$

 where the constant is allowed to depend on $m$. The limit exists by monotonicity. Its rate may depend on $F$.

For fixed $\zeta\in{\mathbb T}$, solve $F(\zeta,w)G_\zeta(w)=1$ by the disk corona theorem [[11]](../references.md#ref-carleson-corona). The solutions can be taken in $A({\mathbb D})^m$ with a uniform bound $C_\delta$ by dilation and division by their new scalar pairings with the row. The column

$$
G_\zeta(w)/(F(t,w)G_\zeta(w))
$$

 works for all $t$ in a neighborhood of $\zeta$ with bound $2C_\delta$. Combine finitely many such columns with a continuous partition of unity in $t$. This gives a continuous function $G$ on ${\mathbb T}$ with values in $A({\mathbb D})^m$ and $FG=1$ there.

Approximate $G$ uniformly within $\varepsilon$ by a trigonometric polynomial $P$ in $t$ with coefficients in $A({\mathbb D})^m$. For large $n$, $z^nP\in A^m$. Its residual for $z^n$ has norm at most $\varepsilon$, by the maximum principle. Adding $Y^0(z^n-Fz^nP)$ gives the bound $2C_\delta+\varepsilon(1+{\left\|Y^0\right\|_{\infty}})$. Let $\varepsilon$ tend to zero. $\square$

<a id="subsection-powers-of-a-coordinate-and-analytic-an-exact-comparison-of-the-two-division-problems"></a>

### (ii) An exact comparison of the two division problems

For a fixed $F=(f,g)$ and $n$, let $B$ be the least constant in [(18.2.1)](#equation-powers-of-a-coordinate-and-analytic-disks), and let $K$ be the least constant such that

$$
{\mathfrak c_F}(a)\le K{\mathfrak c_F}(z^n a) \quad (a\in A).
$$

 Both are finite, using any inverse $Y^0$. Then

<a id="equation-powers-of-a-coordinate-and-analytic-disks-an-exact-comparison-of-the-two"></a>

$$
\boxed{\quad K\le 1+B,\qquad
                              B\le(1+K)/\delta .\quad}
\tag{18.2.3}
$$

 We use $J=(-g,f)^{\mathsf T}$. Since rotation by a constant unitary preserves $Q_n$, we may replace $F^{\mathsf T}$ by $J$ in [(18.2.1)](#equation-powers-of-a-coordinate-and-analytic-disks).

**First direction.** If $FG=z^n a$, then $F(G-z^n aY^0)=0$. Hence

$$
G=JU+z^n aY^0
$$

 for some $U\in A$. Indeed for any column $V$ in the kernel, $V=J\det(Y^0,V)$. Thus $Q_n(U)\le BQ_n(G)\le B{\left\|G\right\|_{\infty}}$. Choose $\widetilde U\equiv U\bmod z^n A$ with norm at most $B{\left\|G\right\|_{\infty}}+\varepsilon$. The column

$$
(G-J\widetilde U)/z^n
$$

 solves the equation for $a$ and has norm at most $(1+B){\left\|G\right\|_{\infty}}+\varepsilon$. Division by a power of $z$ preserves the norm of an exactly divisible function. Taking infima proves the first inequality.

**Reverse direction.** For any $G=JU+z^n V$, write $a=FV$, so $FG=z^n a$. Choose $Y$ solving $FY=a$ with ${\left\|Y\right\|_{\infty}}\le K{\left\|G\right\|_{\infty}}+\varepsilon$. Then $G-z^nY=J\widetilde U$, where $\widetilde U\equiv U\bmod z^n A$ by the same determinant. The pointwise lower bound on $J$ gives

$$
Q_n(U)\le{\left\|\widetilde U\right\|_{\infty}}
                 \le\delta^{-1}((1+K){\left\|G\right\|_{\infty}}+\varepsilon).
$$

 Taking infima proves [(18.2.3)](#equation-powers-of-a-coordinate-and-analytic-disks-an-exact-comparison-of-the-two). $\square$

<a id="subsection-powers-of-a-coordinate-and-analytic-combining-rows-without-adding-an-entry"></a>

### (iii) Combining rows without adding an entry

Here is a detail needed if the corona assertion is stated qualitatively for pairs alone. On the bidisk, solvability for all rows of any one fixed length $m$ implies a uniform estimate for that same length at every fixed lower bound.

Take any sequence $F_j$ of such rows with $\delta\le |F_j|\le1$. Multiply each on the right by a constant unitary and divide by $|F_j(0)|$, giving rows $R_j$ with

$$
\delta\le |R_j|\le 1/\delta,\qquad R_j(0)=e=(1,0,\ldots,0).
$$

 The disk Schwarz lemma on radial lines gives ${\left|R_j(y)-e\right|}\le 2\left\|y\right\|_\infty/\delta$ for $y\in{\mathbb D^2}$. Use $s(z)=(1+z)/(1-z)$. Put $y_j=D\,4^j,\ j\ge1$, and define

$$
p_j(z)=\frac{2^j}{2^j+s(z)-i y_j},\qquad
      A_j(z,w)=(s^{-1}(s(z)+iy_j),w).
$$

 These are strict contractions into the disk for $p_j$ and automorphisms for $A_j$. At any given $z$, let $j$ be an index minimizing ${\left|{\operatorname{Im}} s(z)-y_j\right|}$. For $k\ne j$ the distance to $y_k$ is at least ${\left|y_k-y_j\right|}/2\ge(3D/8)4^{\max(j,k)}$. Consequently

<a id="equation-powers-of-a-coordinate-and-analytic-disks-combining-rows-without-adding-an-entry"></a>

$$
\sum_{k\ne j}|p_k(z)|\le C\,2^{-j}/D .
\tag{18.2.4}
$$

 The series of $p_k$'s is locally absolutely uniformly convergent.

**The combined row.** Use scalar multiplication on both coordinates of the argument in the following formula.

$$
R(x)=e+\sum_{k\ge1}
             \left(R_k\big(p_k(z) A_k^{-1}(x)\big)-e\right),
                       \qquad x=(z,w).
$$

 The Schwarz estimate gives local uniform convergence. By [(18.2.4)](#equation-powers-of-a-coordinate-and-analytic-disks-combining-rows-without-adding-an-entry), the difference from the $j$-th row evaluated at its displayed argument is at most $2C 2^{-j}/(D\delta)$. Taking $D$ sufficiently large gives $\delta/2\le |R|\le 2/\delta$ throughout the bidisk.

<a id="subsection-powers-of-a-coordinate-and-analytic-a-normal-limit-for-every-original-row"></a>

### (iv) A normal limit for every original row

List the rows before the construction with infinitely many repetitions, making the same unitary choice for repetitions. On each fixed compact subset of ${\mathbb D^2}$, the nearest center for $A_j(x)$ is $j$ once $j$ is large. Moreover

$$
p_j((A_j(x))_1)=\frac{2^j}{2^j+s(z)}\longrightarrow1 .
$$

 Thus along repetitions of a given $R_k$, the row $R\circ A_j$ converges locally uniformly to $R_k$, by [(18.2.4)](#equation-powers-of-a-coordinate-and-analytic-disks-combining-rows-without-adding-an-entry). If $R$ has a bounded holomorphic inverse column of norm $M$, precompose it with these automorphisms and pass to a normal limit. This gives an inverse of norm at most $M$ for $R_k$. Undoing the constant normalization gives inverses of norm at most $M/\delta$ for all $F_k$. A sequence with costs tending to infinity would contradict this conclusion. $\square$

**Conclusion of [Theorem 18.2.1](#theorem-powers-of-a-coordinate-and-analytic-disks).** A uniform estimate for [(18.2.1)](#equation-powers-of-a-coordinate-and-analytic-disks) gives ${\mathfrak c_F}(1)\le (1+C_\delta){\mathfrak c_F}(z^n)$ by [(18.2.3)](#equation-powers-of-a-coordinate-and-analytic-disks-an-exact-comparison-of-the-two) for every $n$. Use [(18.2.2)](#equation-powers-of-a-coordinate-and-analytic-disks-removing-a-power-of-the-first), and then take dilates and normal limits for arbitrary bounded holomorphic pairs. Conversely, if every bounded holomorphic pair with positive lower bound has a bounded inverse, the result just proved gives a uniform bound $M_\delta$. For continuous data use the equality of costs in [§18.2(i)](#subsection-powers-of-a-coordinate-and-analytic-removing-a-power-of-the-first-coordinate). Multiplying a solution for 1 by $U$, or simply multiplying $F^{\mathsf T}U$ in the quotient by the transpose of the inverse, gives [(18.2.1)](#equation-powers-of-a-coordinate-and-analytic-disks) with $C_\delta=M_\delta$.

**Scope.** The construction only normalizes the constant terms of the rows. It makes no regularity assumption on the boundary or on the sequence. In the companion argument for [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) the concentration will be in $zw$, and the substitution in each row will use high powers in both coordinates. This permits a much weaker target than 1.

<a id="subsection-powers-of-a-coordinate-and-analytic-an-equivalent-estimate-for-every-row-length"></a>

### (v) An equivalent estimate for every row length

Let ${\iota_F}$ denote contraction by the row $F$ on exterior powers of $\mathbb C^m$, so ${\iota_F}(a\wedge b)=(Fa)b-(Fb)a$ for columns. Its norm is at most $|F|$ and $\iota_F^2=0$. Write $\equiv$ for equality modulo $z^n A$ entrywise. For $G\in A^m$ with $FG\equiv0$, set

$$
L_n(F,G)=
     \inf\{{\left\|V\right\|_{\infty}}: V\in A\otimes\bigwedge\nolimits^2\mathbb C^m,\
                                         {\iota_F} V\equiv G\}.
$$

 The admissible set contains $Y^0\wedge G$. For fixed length the full assertion is equivalent to the estimate

<a id="equation-powers-of-a-coordinate-and-analytic-disks-an-equivalent-estimate-for-every-row"></a>

$$
L_n(F,G)\le C(m,\delta)Q_n(G),\qquad FG\equiv0.
\tag{18.2.5}
$$

 For two entries ${\iota_F}$ acts by the column $J$ on a scalar, and we recover [(18.2.1)](#equation-powers-of-a-coordinate-and-analytic-disks).

**Proof.** Given a uniform inverse, wedge it with a representative of $G$ of nearly minimal norm. Conversely, if $FG=z^n$, take $V$ as in [(18.2.5)](#equation-powers-of-a-coordinate-and-analytic-disks-an-equivalent-estimate-for-every-row) within $\varepsilon$ of its infimum. Then

$$
Y=\frac{G-{\iota_F} V}{z^n},\qquad
        FY=1,\quad {\left\|Y\right\|_{\infty}}\le(1+C(m,\delta)){\left\|G\right\|_{\infty}}+\varepsilon .
$$

 Use [(18.2.2)](#equation-powers-of-a-coordinate-and-analytic-disks-removing-a-power-of-the-first) and the same normal limit. $\square$

**Fixed $n$.** The estimate always holds at a cost depending on $n$. Choose a disk inverse $D(w)$ of $F(0,w)$ of norm at most $C_\delta$. Then

$$
Y=D\sum_{j=0}^{n-1}(1-FD)^j,\qquad FY\equiv1.
$$

 Wedging with $Y$ proves the assertion at that cost. For pairs the logarithmic estimate in [§18.2(viii)](#subsection-powers-of-a-coordinate-and-analytic-what-one-fixed-coordinate-costs) is better. The unresolved issue in [(18.2.5)](#equation-powers-of-a-coordinate-and-analytic-disks-an-equivalent-estimate-for-every-row) is uniformity at all orders.

<a id="subsection-powers-of-a-coordinate-and-analytic-asking-for-one-scalar-value-per-row"></a>

### (vi) Asking for one scalar value per row

For any fixed $m$, the full assertion is also equivalent to the following. For every normalized bounded holomorphic row there is a column $Y$ on ${\mathbb D^2}$ with

<a id="equation-powers-of-a-coordinate-and-analytic-disks-asking-for-one-scalar-value-per"></a>

$$
{\left\|Y\right\|_{\infty}}\le L(m,\delta),\qquad
                   FY=a(z),\qquad a(0)=1,
\tag{18.2.6}
$$

 where $a$ is any bounded holomorphic disk function. In particular no positive lower bound on $|a|$ is required. The same test for bidisk algebra data suffices by dilation and normal families.

**Proof.** Apply [(18.2.6)](#equation-powers-of-a-coordinate-and-analytic-disks-asking-for-one-scalar-value-per) after every first-coordinate disk automorphism. This supplies pairs $a_x,Y_x$ with $FY_x=a_x(z)$, $a_x(x)=1$ for all $x\in{\mathbb D}$ and ${\left\|Y_x\right\|_{\infty}},{\left\|a_x\right\|_{\infty}}\le L$. With $E=\ell^\infty({\mathbb D})$ use

$$
p(z)=(a_x(z))_{x\in{\mathbb D}}\in E,\qquad
                          1\le{\left\|p(z)\right\|}\le L .
$$

 This is norm holomorphic by uniform Cauchy estimates on smaller disks. By [Theorem 18.4.1](#theorem-banach-space-data-and-analytic-averages), applied to $p/L$ and rescaled, there is a bounded holomorphic $D:{\mathbb D}\to E^*$ with $D(z)p(z)=1$. Put

$$
G_i(z,w)=D(z)\left(((Y_x)_i(z,w))_{x\in{\mathbb D}}\right),
                                  \qquad 1\le i\le m.
$$

 Uniform Cauchy estimates in both variables give joint holomorphy. By testing with unit rows, ${\left\|G\right\|_{\infty}}\le L{\left\|D\right\|_{\infty}}$, and $FG=D(z)p(z)=1$. The other implication follows at once from the fixed-length estimate. $\square$

This argument uses a single scalar equation with Banach space data. It does not assert a dimension-independent corona estimate for operator-valued equations with arbitrarily many outputs.

<a id="subsection-powers-of-a-coordinate-and-analytic-what-disk-division-proves"></a>

### (vii) What disk division proves

For finite Blaschke products $Z,W$, allowing unimodular constants, write

$$
Q_{n;Z,W}(U)=
       \inf_{V\in{A({\mathbb D})}}{\left\|U(Z,W)+Z^n V\right\|_{\infty}},\qquad
  D_n(U)=\sup_{Z,W} Q_{n;Z,W}(U).
$$

 Use the vector version as well. Restricting lifts gives $D_n(U)\le Q_n(U)$. For scalar $U$ and any normalized corona row $F$, there is always a uniform estimate

<a id="equation-powers-of-a-coordinate-and-analytic-disks-what-disk-division-proves"></a>

$$
D_n(U)\le C_\delta D_n(F^{\mathsf T} U)
                             \le C_\delta Q_n(F^{\mathsf T} U).
\tag{18.2.7}
$$

 Indeed solve the disk equation for $F(Z,W)$, and apply the transposed solution to representatives modulo $Z^n$. The exterior test [(18.2.5)](#equation-powers-of-a-coordinate-and-analytic-disks-an-equivalent-estimate-for-every-row) also holds on each disk, by wedging with a disk solution.

**What would suffice for pairs.** The scalar comparison $Q_n(U)\le C D_n(U)$ with an absolute constant would give [(18.2.1)](#equation-powers-of-a-coordinate-and-analytic-disks). [Theorem 18.2.3](#theorem-the-logarithmic-polynomial) below tests this route even for scalar polynomials. The comparison for unrestricted degrees is stronger than what is needed in [(18.2.7)](#equation-powers-of-a-coordinate-and-analytic-disks-what-disk-division-proves) in the sense that it makes no use of the factors $F$.

**A boundary formulation.** On $\mathbb T^2$ put $b=\bar z^n U$. Then

<a id="equation-powers-of-a-coordinate-and-analytic-disks-what-disk-division-proves-2"></a>

$$
\begin{aligned}
 Q_n(U)&=\operatorname{dist}_{C(\mathbb T^2)}(b,A),\\
 Q_{n;Z,W}(U)&=\operatorname{dist}_{C({\mathbb T})}\big(b(Z,W),{A({\mathbb D})}\big).
 \end{aligned}
\tag{18.2.8}
$$

 These equalities follow by unimodular multiplication on the boundary. In particular, for $h\in{A({\mathbb D})}$ with $h(0)=0$,

$$
{\left|\int_{\mathbb T} b(Z,W) h{{\,d} m_{{\mathbb T}}}\right|}
                          \le Q_{n;Z,W}(U)\left\|h\right\|_1.
$$

 The order $n$ in [(18.2.8)](#equation-powers-of-a-coordinate-and-analytic-disks-what-disk-division-proves-2) imposes a finite lower cutoff on the first Fourier index. The second index is nonnegative.

<a id="subsection-powers-of-a-coordinate-and-analytic-what-one-fixed-coordinate-costs"></a>

### (viii) What one fixed coordinate costs

Define

$$
D_n^{\,0}(U)=\sup_{\eta\in{\mathbb T}}Q_{n;t,\eta}(U)
$$

 by taking $Z(t)=t,\ W(t)=\eta$. For scalar or vector data,

<a id="equation-powers-of-a-coordinate-and-analytic-disks-what-one-fixed-coordinate-costs"></a>

$$
Q_n(U)\le C\log(n+1)D_n^{\,0}(U).
\tag{18.2.9}
$$

 In fact write $P(z,w)=\sum_{j=0}^{n-1} z^j U_j(w)$ for the initial Taylor sum of $U$ in the first variable. For every $\eta$, $P(\cdot,\eta)$ is the same Taylor sum of every disk representative modulo $t^n$. The circle convolution kernel has modulus at most $\min(n,2/|1-t|)$, so its $L^1$ norm is at most $C\log(n+1)$. Taking infima for each $\eta$ and the maximum over $\mathbb T^2$ gives [(18.2.9)](#equation-powers-of-a-coordinate-and-analytic-disks-what-one-fixed-coordinate-costs), since $P\equiv U\bmod z^n A$.

Combining [(18.2.7)](#equation-powers-of-a-coordinate-and-analytic-disks-what-disk-division-proves) and [(18.2.9)](#equation-powers-of-a-coordinate-and-analytic-disks-what-one-fixed-coordinate-costs) yields the estimate with loss

<a id="equation-powers-of-a-coordinate-and-analytic-disks-what-one-fixed-coordinate-costs-2"></a>

$$
Q_n(U)\le C_\delta \log(n+1)Q_n(F^{\mathsf T}U).
\tag{18.2.10}
$$

 The logarithm is necessary in [(18.2.9)](#equation-powers-of-a-coordinate-and-analytic-disks-what-one-fixed-coordinate-costs). We do not establish necessity in [(18.2.10)](#equation-powers-of-a-coordinate-and-analytic-disks-what-one-fixed-coordinate-costs-2).

**A shift in the example.** The polynomial

$$
V_n(z,w)=\sum_{j=0}^{n-1}
                             \frac{z^{n-1-j}w^j}{j+1}
$$

 has $Q_n(V_n)=\sum_{j=1}^n 1/j$. The upper bound is the sum of the coefficients, and the lower follows from $Z=W=t$ and the Taylor coefficient of degree $n-1$. Yet $D_n^{\,0}(V_n)$ is bounded by an absolute constant. For $|\eta|=1$, the boundary symbol $\bar t^n V_n(t,\eta)=\bar\eta\sum_{j=1}^n(\eta/t)^j/j$ has bounded distance to the disk algebra by the logarithm estimate in [§18.2(x)](#subsection-powers-of-a-coordinate-and-analytic-a-finite-winding-estimate). The next example avoids detection even by disks with one coordinate of any fixed degree.

<a id="subsection-powers-of-a-coordinate-and-analytic-the-logarithmic-polynomial"></a>

### (ix) The logarithmic polynomial

Let

$$
\mathcal L_N(u)=\sum_{j=1}^N\frac{u^j}{j},\quad
    U_N(z,w)=\sum_{j=1}^N\frac{z^{N-j}w^j}{j},\quad
    H_N=\sum_{j=1}^N\frac1j .
$$

 In the notation of [(18.2.8)](#equation-powers-of-a-coordinate-and-analytic-disks-what-disk-division-proves-2) its symbol is $b(z,w)=\mathcal L_N(w/z)$. We have

<a id="equation-powers-of-a-coordinate-and-analytic-disks-the-logarithmic-polynomial"></a>

$$
H_N/2\le Q_N(U_N)\le H_N.
\tag{18.2.11}
$$

 For the lower bound average an analytic approximant to $b$ over simultaneous rotations $(z,w)\mapsto(\eta z,\eta w)$. The symbol stays fixed and the approximant becomes a constant. The circle mean of $\mathcal L_N$ is zero and its value at 1 is $H_N$, so every constant has error at least $H_N/2$. The upper bound follows by using zero.

<a id="theorem-the-logarithmic-polynomial"></a>

#### Theorem 18.2.3.

 For all $N,d\ge1$ let $D_{N,d}$ denote the supremum in $D_N$ over pairs with $\min(\deg Z,\deg W)\le d$. There are absolute constants $c,C>0$ such that

<a id="equation-powers-of-a-coordinate-and-analytic-disks-the-logarithmic-polynomial-2"></a>

$$
c\min(d,\log(N+1))\le D_{N,d}(U_N)
                                \le C\min(d,\log(N+1)).
\tag{18.2.12}
$$

 The lower bound already holds when *both* degrees are at most $d$, allowing constants among the maps. The upper bound even allows an arbitrary disk algebra contraction for the other coordinate if one measures the symbol $\mathcal L_N(W/Z)$ and $Z$ is inner of degree at most $d$.

The degrees of both coordinates matter. Restricting to arbitrary graphs $(t,W(t))$, or performing the same test with the roles interchanged using inner maps, cannot give a uniform comparison with $Q_N$. In contrast, a degree of order $\log(N+1)$ already suffices for these data.

<a id="subsection-powers-of-a-coordinate-and-analytic-a-finite-winding-estimate"></a>

### (x) A finite winding estimate

On $|u|\le1$ one has

<a id="equation-powers-of-a-coordinate-and-analytic-disks-a-finite-winding-estimate"></a>

$$
{\left|\mathcal L_N(u)+\log(1-r u)\right|}\le2,\qquad r=1-1/N.
\tag{18.2.13}
$$

 Here the logarithm is principal. The sum of $(1-r^j)/j$ up to $N$ is at most $N(1-r)=1$. The sum of $r^j/j$ beyond $N$ is at most $1$ as well.

Suppose $Z$ is a finite Blaschke product of degree $k$, and $W$ a disk algebra contraction. On ${\mathbb T}$, write

$$
a=1-r W/Z,\quad |{\arg a}|\le\pi/2 .
$$

 The function $Z-rW$ has exactly $k$ zeros inside the disk, counting multiplicities, by Rouché's theorem. Remove them by a Blaschke product $B$ of degree $k$. Then $O=(Z-rW)/B$ is invertible in the disk algebra and has a logarithm there. For example one may dilate $O$, take the logarithm of the dilation, and use a power series for the logarithm of the quotient close to one. On the circle $\log|O|=\log|a|$. The argument of $O$ is the sum of $\arg a$ and a lift of the argument of $Z/B$, up to a constant. Each of $Z,B$ has a nondecreasing argument with total increase $2\pi k$. Thus for a real constant $c_0$,

$$
{\left\|{\operatorname{Im}}\log O-c_0\right\|_{\infty}}\le 4\pi k+\pi .
$$

 Approximating $-\log a$ by $-\log O+i c_0$ and using [(18.2.13)](#equation-powers-of-a-coordinate-and-analytic-disks-a-finite-winding-estimate) gives distance at most $C(1+k)$.

If $W$ instead has finite degree $k$ and both maps are inner, interchange the maps in this proof. The logarithms for $W/Z$ and $Z/W$ have the same real part and imaginary parts of size at most $\pi/2$. This gives the same bound up to an absolute constant. Together with [(18.2.11)](#equation-powers-of-a-coordinate-and-analytic-disks-the-logarithmic-polynomial) and [(18.2.8)](#equation-powers-of-a-coordinate-and-analytic-disks-what-disk-division-proves-2) it proves the upper bound in [(18.2.12)](#equation-powers-of-a-coordinate-and-analytic-disks-the-logarithmic-polynomial-2).

<a id="subsection-powers-of-a-coordinate-and-analytic-two-finite-blaschke-products-of-the-same-degree"></a>

### (xi) Two finite Blaschke products of the same degree

For an integer $k\ge1$ use the polynomials

$$
P_\pm(t)=t^k\pm i((1+t)/2)^{2k}.
$$

 On $t=e^{i\theta}$ put $x=\cos\theta$ and $a_k(x)=((1+x)/2)^k$. Then $P_\pm(t)=t^k(1\pm i a_k(x))$. Neither polynomial vanishes on the circle. Both have winding number $k$, since their second factors in this formula are in the right half-plane. Thus each has $k$ zeros inside. Factor out the corresponding Blaschke products. The two remaining factors have the same modulus on ${\mathbb T}$ and are invertible, so their quotient is a unimodular constant. Absorb it in a Blaschke product. This gives $Z,W$ of degree $k$ with

$$
W/Z=P_+/P_-=(1+i a_k)/(1-i a_k).
$$

 For $N\ge2$,

$$
|1-rW/Z|=\frac{\sqrt{N^{-2}+(1+r)^2a_k^2}}
                           {\sqrt{1+a_k^2}}
                    \asymp\max(N^{-1},a_k).
$$

 Consequently [(18.2.13)](#equation-powers-of-a-coordinate-and-analytic-disks-a-finite-winding-estimate) gives, with absolute uniform error,

<a id="equation-powers-of-a-coordinate-and-analytic-disks-two-finite-blaschke-products-of-the"></a>

$$
{\operatorname{Re}} \mathcal L_N(W/Z)=
          \min\!\left(\log N,\, k\log\frac2{1+x}\right)+O(1).
\tag{18.2.14}
$$

 Use the value $\log N$ at $x=-1$.

Test [(18.2.8)](#equation-powers-of-a-coordinate-and-analytic-disks-what-disk-division-proves-2) against $h(t)=t$. The symbol is even as a function of $\theta$, so the real part of its integral against $t$ is the integral of its real part against $x$. The leading term of [(18.2.14)](#equation-powers-of-a-coordinate-and-analytic-disks-two-finite-blaschke-products-of-the) is decreasing in $x$. Pair $x$ with $-x$. For $x\ge1/2$ and $1\le k\le\log N$ the leading term at $-x$ is at least $k$, whereas at $x$ it is at most $k\log(4/3)$. This shows the absolute value of the pairing is at least $c_1 k-C_1$, with $c_1>0$.

<a id="subsection-powers-of-a-coordinate-and-analytic-what-increasing-the-degrees-achieves"></a>

### (xii) What increasing the degrees achieves

Take $k=\min(d,\lfloor\log N\rfloor)$ when this is positive. For all $N,d\ge1$, using $Z(t)=t,W(t)=1$ and testing with $t$ gives a lower bound of 1 independently of $k$. The maximum of 1 and $c_1 k-C_1$ proves the lower bound in [(18.2.12)](#equation-powers-of-a-coordinate-and-analytic-disks-the-logarithmic-polynomial-2) including the small cases. $\square$

**A monomial first coordinate.** There is a shorter construction if $W$ is allowed to be a disk algebra contraction. Take

$$
Z(t)=t^k,\qquad W(t)=t^k-((1+t)/2)^{2k}.
$$

 On ${\mathbb T}$ the quotient $W/Z=1-a_k$ is in $[0,1]$, so ${\left\|W\right\|_{\infty}}\le1$. The quotient norm for these maps is the disk distance of $\mathcal L_N(W/Z)$ to $A({\mathbb D})$, since $Z$ is inner. Now $1-rW/Z=N^{-1}+r a_k$, and [(18.2.14)](#equation-powers-of-a-coordinate-and-analytic-disks-two-finite-blaschke-products-of-the) still holds. Thus one can see the same lower bound with a power of $t$ in the first coordinate and a polynomial in the second.

**The difference between the tests.** For $\min(\deg Z,\deg W)$ bounded, [(18.2.12)](#equation-powers-of-a-coordinate-and-analytic-disks-the-logarithmic-polynomial-2) shows that even a large family of disks cannot detect the full bidisk distance. For disks with no degree bound the examples give $D_N(U_N)\asymp Q_N(U_N)$. In particular, [(18.2.7)](#equation-powers-of-a-coordinate-and-analytic-disks-what-disk-division-proves) forces

$$
Q_N(F^{\mathsf T}U_N)\ge c_\delta\log(N+1)
$$

 for every row satisfying the pointwise bounds. These examples cannot violate [(18.2.1)](#equation-powers-of-a-coordinate-and-analytic-disks).

Two possible ways forward for pairs would be a comparison for the full family of disks in [(18.2.8)](#equation-powers-of-a-coordinate-and-analytic-disks-what-disk-division-proves-2), or a direct use of the factor $F^{\mathsf T}$ on the right of [(18.2.7)](#equation-powers-of-a-coordinate-and-analytic-disks-what-disk-division-proves). For longer rows the simultaneous exterior equations [(18.2.5)](#equation-powers-of-a-coordinate-and-analytic-disks-an-equivalent-estimate-for-every-row) remain essential to this reduction.

<a id="section-disk-compositions-and-simultaneous-retractions"></a>

## 18.3. Disk compositions and simultaneous retractions

A single self-map admits contractive multiplicative left inverses indexed by boundary characters. The simultaneous restrictions these maps impose on the other functions explain both the usefulness and the limitations of disk composition in the inverse problem.

Let $\mathcal H={H^\infty({\mathbb D^2})}$ and prescribe any countable subset ${\mathcal S}$ of this algebra, possibly empty. Start with the two coordinates, constants and ${\mathcal S}$. Form functions by any finite succession of the following operations.

- Add or multiply two functions.

- Divide by a function that is not identically zero, if the quotient extends to a bounded holomorphic function.

- For any current function $U:{\mathbb D^2}\to{\mathbb D}$, form $f(U)$ with an arbitrary $f\in{H^\infty({\mathbb D})}$.

Call the resulting algebra ${\mathcal E}$, and take its final supremum norm closure ${\mathcal B}$. For example ${\mathcal E}$ contains $f(a(z)c(w))$ for all bounded disk functions of the indicated ranges. There is no common bound on the number of operations.

<a id="theorem-disk-compositions-and-simultaneous-retractions"></a>

#### Theorem 18.3.1.

 There is a holomorphic $\Phi:{\mathbb D^2}\to{\mathbb D^2}$ and a zero-free $h\in\mathcal H$ such that for every character $\chi$ of ${L^\infty({\mathbb T^2})}$ there is a contractive unital algebra homomorphism $P_\chi:\mathcal H\to\mathcal H$ with

<a id="equation-disk-compositions-and-simultaneous-retractions"></a>

$$
\boxed{\quad P_\chi(G\circ\Phi)=G,\qquad P_\chi(h)=0,\qquad
                  P_\chi(B)=\chi(B^*)\,1 \quad}
\tag{18.3.1}
$$

 for all $G\in\mathcal H$ and $B\in{\mathcal B}$, where $B^*$ denotes the a.e. boundary value. Each $P_\chi$ is a limit of compositions with automorphisms.

This strengthens the substitution in [§7.1](right-sides-and-the-small-exponent-limit.md#section-nonzero-right-sides-and-a-multiplicative-retraction) for a larger algebra of targets. The new $h$ is constructed on the bidisk. It need not be a function of $zw$.

<a id="subsection-disk-compositions-and-simultaneous-retractions-a-class-of-admissible-right-sides"></a>

### (i) A class of admissible right sides

A corona row is a bounded holomorphic row on the bidisk with $\inf |F|>0$. For a scalar function $h$, write ${\mathcal I}(h,F)$ for the norm closure of $h\mathcal H+F\mathcal H^m$. Fix a length $m$ throughout.

<a id="theorem-a-class-of-admissible-right-sides"></a>

#### Theorem 18.3.2.

 With the above choices the following are equivalent.

1. Every corona row of length $m$ has a bounded holomorphic inverse.

2. For every such row $F$ there is a nonzero $B\in{\mathcal B}\cap{\mathcal I}(h,F)$.

If the first assertion fails there is one corona row $F$ of that length with

<a id="equation-disk-compositions-and-simultaneous-retractions-a-class-of-admissible-right-sides"></a>

$$
{\operatorname{dist}}(B,{\mathcal I}(h,F))={\left\|B\right\|_{\infty}}
                                     \qquad\text{for all }B\in{\mathcal B}.
\tag{18.3.2}
$$

 One may omit $h$ from the second assertion. One may also replace ideal membership by vanishing on the common zero set in the maximal ideal space.

**Proof using [Theorem 18.3.1](#theorem-disk-compositions-and-simultaneous-retractions).** Given an unsolvable corona row $F^0$, put $F=F^0\circ\Phi$. It retains the positive lower bound. Take a character $y$ of $\mathcal H$ vanishing on $F^0$, which exists by the maximal ideal theorem. For any $\chi$ the character $y\circ P_\chi$ kills $h,F$ and takes the value $\chi(B^*)$ at $B$. The supremum of the moduli of these values is ${\left\|B\right\|_{\infty}}$, which proves [(18.3.2)](#equation-disk-compositions-and-simultaneous-retractions-a-class-of-admissible-right-sides) and the assertion about the zero set. The reverse implication uses the constant 1. $\square$

The countable family in [§18.3](#section-disk-compositions-and-simultaneous-retractions) is fixed before the row in the second assertion is specified. Allowing that family to contain the entries of the row under test would make the condition automatic. This result leaves open the existence of the right side for a fixed algebra and every corona row.

<a id="subsection-disk-compositions-and-simultaneous-retractions-arrays-of-independent-boundary-points"></a>

### (ii) Arrays of independent boundary points

For large integers $j$ set

$$
N=N_j=2^{j^2},\quad L=L_j=\lfloor N^{3/2}\rfloor,
              \quad D=D_j=j^6/N,\quad s_j=1-1/N .
$$

 For $\xi=(t,w)\in{\mathbb T^2}$ let

$$
A_{j,\xi}(x,y)=\big(t L_{s_j}(x),w L_{s_j}(y)\big),
                   \qquad L_s(x)=(s+x)/(1+sx).
$$

 These maps are automorphisms of the bidisk. We will use points $\xi_{j,v}\in{\mathbb T^2}$ and write ${A_{j,v}}=A_{j,\xi_{j,v}}$. Angular distances are normalized and we use their maximum in the two coordinates.

Fix a countable dense subset ${\mathcal X}$ of the open bidisk. We claim that there are arrays of points, separated at each scale by $D_j$, with this property. For any finite list $B_1,\ldots,B_k\in{\mathcal B}$ and any finite list $X_1,\ldots,X_l$ in ${\mathcal X}$, the empirical distribution over $v$ of

<a id="equation-disk-compositions-and-simultaneous-retractions-arrays-of-independent-boundary-points"></a>

$$
(B_i({A_{j,v}}(X_a)))_{i,a}
\tag{18.3.3}
$$

 converges weakly to the distribution of $(B_i^*(\xi))_{i,a}$ for $\xi$ Haar on ${\mathbb T^2}$. The boundary vector is repeated in each of the $l$ test positions.

For one fixed list this would follow from ordinary random sampling. Our need is to choose the arrays before knowing which bounded disk functions enter the expressions. The number of values $L_j$ is large enough to test finite expressions built from arbitrary disk functions, but small enough to permit the separation and the estimates of [§18.3(vii)](#subsection-disk-compositions-and-simultaneous-retractions-a-peak-for-the-maximum-of-two-distances)–[§18.3(ix)](#subsection-disk-compositions-and-simultaneous-retractions-recovering-a-copy-of-the-bidisk).

**The full distribution.** For Haar $\xi$, each $B(A_{j,\xi}(X))$ converges in $L^2({\mathbb T^2})$ to $B^*$ at every fixed $X$, by convergence of the two coordinate factors to 1 and Parseval. Thus to prove [(18.3.3)](#equation-disk-compositions-and-simultaneous-retractions-arrays-of-independent-boundary-points) it suffices to compare empirical averages with their Haar expectations at the same $j$.

<a id="subsection-disk-compositions-and-simultaneous-retractions-how-many-disk-polynomials-are-needed"></a>

### (iii) How many disk polynomials are needed?

Approximate constants of modulus at most $j$ by a square mesh of size $N^{-j^3}$ on a slightly larger square. Given $f\in{H^\infty({\mathbb D})}$ of norm at most $j$, take its Taylor sum of degree $M=\lceil N^{5/4}\rceil$ and round the complex coefficients to this same mesh. There are at most

<a id="equation-disk-compositions-and-simultaneous-retractions-how-many-disk-polynomials-are-needed"></a>

$$
\exp(C N^{5/4} j^3\log N)
\tag{18.3.4}
$$

 possible polynomials. On the disk $|u|\le1-N^{-9/8}$, each disk function has one such approximation of error at most $N^{-j^3/2}$, for large $j$. Indeed the coefficient errors contribute at most $2(M+1)N^{-j^3}$, and the tail is bounded by $j N^{9/8}\exp(-N^{1/8})$. Here $N=2^{j^2}$.

Use the first $j$ members of an enumeration of ${\mathcal S}$, or all members of a shorter list. Allow expressions of at most $j$ entries in a sequential list of instructions, with each new instruction using any previously constructed values. Count constants, input functions and coordinates among the entries. Replace disk functions by polynomials from [(18.3.4)](#equation-disk-compositions-and-simultaneous-retractions-how-many-disk-polynomials-are-needed), constants by their mesh versions, and for division use the ordinary quotient when the denominator has modulus at least $1/(2N)$, and zero otherwise. These replacements are only used to build a finite list of measurable tests at the given scale.

The number of possible lists is at most

$$
\exp(C N^{5/4} j^5\log N).
$$

 This follows by multiplying [(18.3.4)](#equation-disk-compositions-and-simultaneous-retractions-how-many-disk-polynomials-are-needed) over at most $j$ instructions, also allowing the finite choices of operation and input indices at each step. Final output choices among the entries may be specified as well. Replacing the first $j$ in the count by any smaller initial list does not increase this bound.

<a id="subsection-disk-compositions-and-simultaneous-retractions-selecting-the-arrays-once"></a>

### (iv) Selecting the arrays once

In each finite complex dimension fix a countable family of continuous tests with values in $[0,1]$, dense on each compact box among functions with this range. One choice is rational polynomials in the real coordinates clipped to $[0,1]$. Take the first $j$ tests of the appropriate family on at most $j$ selected entries among at most $j$ selected positions of the first $j$ points of ${\mathcal X}$. Evaluate the lists of [§18.3(iii)](#subsection-disk-compositions-and-simultaneous-retractions-how-many-disk-polynomials-are-needed) at these positions after applying $A_{j,\xi}$. There are at most $\exp(C N^{5/4} j^6\log N)$ such tests of $\xi$.

Start with $L$ independent Haar samples. For each test the probability that its empirical mean differs from its expectation by more than $1/j$ is at most

$$
2\exp(-L/(2j^2)).
$$

 Indeed the log moment generating function of a centered test is at most $\lambda^2/2$, since its second derivative is a variance under the tilted probability and is at most 1. Apply the exponential Markov estimate to the sum with $\lambda=\pm 1/j$. The union bound gives simultaneous accuracy $1/j$ with probability tending to one.

The expected proportion of indices with another sample within distance $D$ is at most

$$
4LD^2=O(j^{12}N^{-1/2})=o(1).
$$

 By Markov's inequality we may meet the test bounds and delete all these indices while losing only $o(L)$ samples. Renormalization to a probability on the retained samples changes any test mean by $o(1)$, uniformly.

Fix the resulting separated arrays. A test from a fixed family applied to the chosen approximations of a fixed finite list of expressions therefore has the same mean up to $o(1)$ for the retained empirical law and for Haar measure. This assertion also applies when the chosen polynomials change with $j$.

<a id="subsection-disk-compositions-and-simultaneous-retractions-controlling-small-denominators"></a>

### (v) Controlling small denominators

We prove [(18.3.3)](#equation-disk-compositions-and-simultaneous-retractions-arrays-of-independent-boundary-points) for finite expressions by induction on the maximum depth of the operations. Coordinates, constants and prescribed inputs are covered by the sampling argument and the full distribution calculation. Suppose [(18.3.3)](#equation-disk-compositions-and-simultaneous-retractions-arrays-of-independent-boundary-points) holds for lists of smaller depth.

Call a point good if every actual denominator at every position of the given list has modulus at least $1/N$. Every denominator $U$ is an earlier nonzero bounded analytic function. Its trace is nonzero a.e. To see this, take boundary values in the first variable, retaining the second as a disk variable. Almost every resulting slice is nonzero, by one-variable uniqueness applied to a nonzero Taylor coefficient in the second variable. The slice traces give $U^*$ by Fubini and Fourier coefficients, so another application of uniqueness suffices.

By the induction hypothesis the empirical fraction of points with $|U(A_{j,\xi}(X_a))|<1/N$ has limsup at most ${m_{\mathbb T^2}}\{|U^*|\le\eta\}$ for each $\eta>0$, by weak convergence on closed sets. The same holds for Haar sampling. Thus the complement of the good points is negligible in both laws.

For a fixed $X_a$, the point $Z=A_{j,\xi}(X_a)$ satisfies $1-\left\|Z\right\|_\infty\ge c_a/N$. For a true disk input $U$, the disk Schwarz–Pick estimate along the line from 0 to $Z$ gives

$$
1-|U(Z)|\ \ge\
             \frac{1-|U(0)|}{1+|U(0)|}\,(1-\left\|Z\right\|_\infty).
$$

 Consequently inputs perturbed by $o(1/N)$ stay in the disk of approximation of [§18.3(iii)](#subsection-disk-compositions-and-simultaneous-retractions-how-many-disk-polynomials-are-needed) for large $j$. There the true disk functions have derivative bounded by $C N^2$ at all points of the segment in question, by Cauchy's estimate. All constants may depend on the fixed expressions and positions.

<a id="subsection-disk-compositions-and-simultaneous-retractions-completing-the-comparison"></a>

### (vi) Completing the comparison

At good points, if all preceding errors are $o(1/N)$, the rules for division use the ordinary quotient. For $p/q$ the resulting error is at most

$$
2N\,|\widetilde p-p|
                 +2N^2\,|p|\,|\widetilde q-q|,
$$

 where tildes indicate approximate values. Multiplication and addition amplify errors by fixed factors since true intermediate values are bounded. At disk compositions use the derivative estimate just obtained and add the error of the rounded polynomial.

Starting with the mesh errors, induction through the fixed list therefore bounds every error, after $r$ instructions, by

$$
C_r N^{2r} N^{-j^3/2}.
$$

 This is $o(1/N)$ for every fixed $r$, justifying the induction. No estimate uniform in the final list is needed.

On good points the true vectors and their approximations lie in a common compact box, so their test values differ uniformly by $o(1)$ for each fixed continuous test. On bad points we only use the bound by 1. [§18.3(iv)](#subsection-disk-compositions-and-simultaneous-retractions-selecting-the-arrays-once) now compares empirical and Haar means for the true expressions. Density of the countable tests on the box, and the full distribution calculation of [§18.3(ii)](#subsection-disk-compositions-and-simultaneous-retractions-arrays-of-independent-boundary-points), prove the inductive claim. Finally the trace map is isometric for the supremum norm, so uniform approximation gives [(18.3.3)](#equation-disk-compositions-and-simultaneous-retractions-arrays-of-independent-boundary-points) for all finite lists from ${\mathcal B}$. $\square$

**Scope.** Every disk function in an expression can be chosen after the arrays have been fixed. A uniform limit of earlier expressions may be taken at the end. Inserting arbitrary uniform limits before a further disk composition is a different operation. The estimates above do not justify that enlargement.

<a id="subsection-disk-compositions-and-simultaneous-retractions-a-peak-for-the-maximum-of-two-distances"></a>

### (vii) A peak for the maximum of two distances

We next construct $\Phi$ and $h$ for the arrays of [§18.3(ii)](#subsection-disk-compositions-and-simultaneous-retractions-arrays-of-independent-boundary-points). Only their separation at each scale will be used here. Fix a center $\xi_{j,v}=(t,w)$, a variable $Z=(z,u)$ in the bidisk, and put

$$
a=1-\bar t z,\qquad c=1-\bar w u,\qquad
   \rho=j/N,\qquad R=j^4/N.
$$

 With principal square roots set

$$
V=\frac{\rho}{\rho+a+c+\sqrt a\sqrt c},\qquad
         P_{j,v}=V\left(\frac R{R+a}\right)^4
                        \left(\frac R{R+c}\right)^4 .
$$

 Since ${\operatorname{Re}}(\sqrt a\sqrt c)\ge0$, one has $|V|^2\le{\operatorname{Re}} V$. Also, for $b=\max(|a|,|c|)$,

$$
|V|\le C\,\rho/(\rho+b).
$$

 To check this, normalize $\rho+b=1$ and pass to the compact set with nonnegative real parts and $\rho\ge0$. If the denominator vanishes, the real parts force $\rho=0$ and $a,c$ purely imaginary. For opposite nonzero signs the root product has positive real part. With equal signs, or one entry zero, the imaginary parts cannot cancel. This proves the bound by homogeneity.

Both extra factors have modulus at most 1. Their product differs from 1 by at most $C\min(1,b/R)$. Thus

<a id="equation-disk-compositions-and-simultaneous-retractions-a-peak-for-the-maximum-of"></a>

$$
|P_{j,v}-V|\le C\rho/R=Cj^{-3},\qquad
       |P_{j,v}|\le C\min(1,(R/b)^4).
\tag{18.3.5}
$$

 The first estimate keeps the image near the closed disk $|V-1/2|\le1/2$. The second makes the sum away from the closest center small.

<a id="subsection-disk-compositions-and-simultaneous-retractions-summing-over-separated-centers"></a>

### (viii) Summing over separated centers

Choose the closest center in angular distance to the pair of arguments of $Z$, assigning an arbitrary argument at a zero coordinate. All others are at distance at least $D/2$. For $0\le r\le1$, $|1-r e^{i\theta}|$ dominates a constant times the normalized angular distance from 1. The number of centers within angular radius $2^l D$ is at most $C 2^{2l}$, by disjoint squares of side $D$. By [(18.3.5)](#equation-disk-compositions-and-simultaneous-retractions-a-peak-for-the-maximum-of), the sum of all $|P_{j,v}|$ other than the closest is bounded by

<a id="equation-disk-compositions-and-simultaneous-retractions-summing-over-separated-centers"></a>

$$
C\sum_{l\ge0}2^{2l}(R/(2^lD))^4
                         \le C(R/D)^4=Cj^{-8}.
\tag{18.3.6}
$$

 Write $S_j=\sum_v P_{j,v}$. For the closest center use $|V|^2+|1-V|^2\le1$, [(18.3.5)](#equation-disk-compositions-and-simultaneous-retractions-a-peak-for-the-maximum-of) and [(18.3.6)](#equation-disk-compositions-and-simultaneous-retractions-summing-over-separated-centers). Increasing an absolute constant $C_0$ if necessary, set ${\epsilon_j}=C_0j^{-3}$. Then

$$
{\operatorname{Re}} S_j\ge-{\epsilon_j},\qquad
        \sum_v |P_{j,v}|^2+|1-S_j|^2\le 1+{\epsilon_j} .
$$

 Define

$$
b_{j,v}=P_{j,v}/(1+{\epsilon_j}),\qquad d_j=(1-S_j)/(1+{\epsilon_j}).
$$

 It follows that $\sum_v |b_{j,v}|^2\le 1-|d_j|^2$.

For each $r<1$ and $\left\|Z\right\|_\infty\le r$, [(18.3.5)](#equation-disk-compositions-and-simultaneous-retractions-a-peak-for-the-maximum-of)–[(18.3.6)](#equation-disk-compositions-and-simultaneous-retractions-summing-over-separated-centers) give

$$
\sum_v |P_{j,v}(Z)|\le C_r j/N_j+Cj^{-8}.
$$

 In particular $\sum_j |1-d_j|$ and $\sum_j j(|S_j|+{\epsilon_j})$ converge locally uniformly, as does $\sum_{j,v}|b_{j,v}|^2$.

<a id="subsection-disk-compositions-and-simultaneous-retractions-recovering-a-copy-of-the-bidisk"></a>

### (ix) Recovering a copy of the bidisk

All scales below begin at a fixed sufficiently large $j_0$. Set

$$
q_{j,v}=b_{j,v}^2\prod_{k>j}d_k^2,\qquad
        \Phi(Z)=\sum_{j,v} q_{j,v}(Z)\,A_{j,v}^{-1}(Z).
$$

 The series and products converge locally uniformly. Telescoping the inequality from [§18.3(viii)](#subsection-disk-compositions-and-simultaneous-retractions-summing-over-separated-centers) yields $\sum_{j,v}|q_{j,v}|\le1$. Thus $\Phi$ has values in the open bidisk, since each summand uses a point of the open bidisk and at fixed $Z$ any nonzero weight gives strict inequality in each coordinate.

For $Z={A_{j,v}}(X)$ with $X$ in a fixed compact $K$ we have $b\le C_K/N_j$ at the designated center and $1-\left\|Z\right\|_\infty\ge c_K/N_j$. The center is closest for large $j$. Hence $b_{j,v}(Z)\to1$ and $S_j(Z)\to1$, uniformly in $v,X$. For later scales the closest term has size at most $C_K N_j k/N_k$ by the estimate on $V$. Consequently

$$
\sum_{k>j}|1-d_k(Z)|
            \ \le\ C_K N_j\sum_{k>j} k/N_k
                          + C\sum_{k>j}k^{-3}\ \longrightarrow\ 0.
$$

 It follows that $q_{j,v}({A_{j,v}}(X))\to1$, and the sum of all other absolute weights tends to zero. We have proved

<a id="equation-disk-compositions-and-simultaneous-retractions-recovering-a-copy-of-the-bidisk"></a>

$$
\Phi\circ{A_{j,v}}\ \longrightarrow\ {\mathrm{id}}
                 \qquad\text{locally uniformly, uniformly in }v.
\tag{18.3.7}
$$

The zero-free function

$$
h=\exp\left(-\sum_{j\ge j_0}j(S_j+{\epsilon_j})\right)
$$

 has norm at most 1. All terms in the sum have nonnegative real part, and the $j$-th term alone gives $\sup_{X\in K}|h({A_{j,v}}(X))|\le e^{-j/2}$ for large $j$.

<a id="subsection-disk-compositions-and-simultaneous-retractions-one-homomorphism-for-each-character"></a>

### (x) One homomorphism for each character

Fix $\chi$ on ${L^\infty({\mathbb T^2})}$. For any finite list $B_i$ in ${\mathcal B}$, the vector $(\chi(B_i^*))_i$ belongs to the support of the joint distribution of the traces. Otherwise $\sum_i |B_i^*-\chi(B_i^*)|^2$ is bounded below by a positive constant a.e. This would be an invertible element with character value zero.

By [(18.3.3)](#equation-disk-compositions-and-simultaneous-retractions-arrays-of-independent-boundary-points), for any such list, any finite set of $X_a\in{\mathcal X}$ and any tolerance $\eta>0$, at every sufficiently large scale at least one $v$ satisfies

$$
|B_i({A_{j,v}}(X_a))-\chi(B_i^*)|<\eta
                                   \quad\text{for all }i,a.
$$

 Indeed the corresponding open set has positive limiting probability. Direct the choices by enlargement of the finite sets, decrease of the tolerance and increase of the minimum scale.

Take a convergent subnet of the associated compositions $G\mapsto G\circ{A_{j,v}}$, in the product over $G\in\mathcal H$ of the balls of radii ${\left\|G\right\|_{\infty}}$ in the topology of locally uniform convergence. Each ball is compact by Montel, so product compactness applies. The limit $P_\chi$ is linear, unital, contractive and multiplicative by pointwise convergence. It sends each $B\in{\mathcal B}$ to the required constant because it does so at the dense set ${\mathcal X}$. Formula [(18.3.7)](#equation-disk-compositions-and-simultaneous-retractions-recovering-a-copy-of-the-bidisk) gives $P_\chi(G\circ\Phi)=G$, and the estimate for $h$ proves $P_\chi(h)=0$. This proves [Theorem 18.3.1](#theorem-disk-compositions-and-simultaneous-retractions). $\square$

**Properness.** In particular ${\mathcal B}$ is always a proper closed subalgebra. Indeed if $h\in{\mathcal B}$, all characters of ${L^\infty({\mathbb T^2})}$ would annihilate its boundary function, contradicting ${\left\|h\right\|_{\infty}}>0$. The construction proves properness even when the prescribed countable set is dense for locally uniform convergence on bounded balls.

<a id="subsection-disk-compositions-and-simultaneous-retractions-independent-functions-in-one-quotient"></a>

### (xi) Independent functions in one quotient

For any finite lists $B_i\in{\mathcal B},\ G_i\in\mathcal H$,

<a id="equation-disk-compositions-and-simultaneous-retractions-independent-functions-in-one-quotient"></a>

$$
{\operatorname{dist}}\left(\sum_i B_i(G_i\circ\Phi),h\mathcal H\right)
           =\sup_{Y\in{\mathbb D^2}}\left\|\sum_i B_i G_i(Y)\right\|_\infty .
\tag{18.3.8}
$$

 The upper bound already holds before taking the quotient by using $Y=\Phi(Z)$ at each $Z$. For the lower bound apply $P_\chi$, evaluate at $Y$, and take the supremum over $\chi$. Thus the ordinary supremum norm with two independent bidisk variables occurs in this quotient.

**A further extension by division.** Define $\mathcal R$ to consist of all bounded holomorphic extensions of $B/C$ for $B,C\in{\mathcal B},\ C\not\equiv0$. Both [(18.3.8)](#equation-disk-compositions-and-simultaneous-retractions-independent-functions-in-one-quotient) and [(18.3.2)](#equation-disk-compositions-and-simultaneous-retractions-a-class-of-admissible-right-sides) remain valid with the norm closure of $\mathcal R$ in place of ${\mathcal B}$. Indeed for a finite list of such quotients one can use those characters $\chi$ for which all the denominators have nonzero value. For such a character, applying $P_\chi$ to $C(B/C)=B$ recovers the desired constant. These characters still norm every element of ${L^\infty({\mathbb T^2})}$. On any positive-measure set one can pass to a positive-measure subset where the product of the denominators has modulus bounded below, by trace uniqueness. Choose a character taking value 1 on its indicator. Taking suprema and then norm limits proves the claim.

**Fibers.** For each $\chi$, the map $y\mapsto y\circ P_\chi$ embeds the entire character space of $\mathcal H$ continuously in the zero set of $h$, with prescribed restriction to ${\mathcal B}$. Its continuous left inverse is composition with $G\mapsto G\circ\Phi$. It preserves membership in the closure of evaluations in both directions. The forward direction holds on evaluations by the automorphism limits, then by continuity. The reverse direction uses $\Phi$.

<a id="subsection-disk-compositions-and-simultaneous-retractions-a-formulation-with-unbounded-solutions"></a>

### (xii) A formulation with unbounded solutions

Here is a consequence in which the growth majorants can depend on both coordinates. Keep $h,{\mathcal E}$ as before. For a fixed length $m$ the full corona assertion is equivalent to the following condition.

For every corona row $F$ of length $m$, there are holomorphic $Y,V$ solving $FY+hV=1$ with

<a id="equation-disk-compositions-and-simultaneous-retractions-a-formulation-with-unbounded-solutions"></a>

$$
\log^+(|Y|+|V|)\le
                        C+\sum_{\nu=1}^d H_\nu(U_\nu) .
\tag{18.3.9}
$$

 Here $C,d$ are finite and may depend on the row, $U_\nu\in{\mathcal E}$ maps the bidisk into the open disk, and $H_\nu$ is any nonnegative harmonic function on the disk. Use $\log^+0=0$. In particular the direction of each majorant may itself be a finite expression involving bounded disk functions.

Indeed choose analytic $g_\nu$ on the disk with real part $H_\nu$. Then

$$
B=\prod_\nu (\exp(-g_\nu))(U_\nu)
$$

 is a zero-free member of ${\mathcal E}$. Both $BY$ and $BV$ are bounded, so $B\in{\mathcal I}(h,F)$ and [Theorem 18.3.2](#theorem-a-class-of-admissible-right-sides) applies. The converse follows using $V=0$ and bounded $Y$.

**Remaining issue.** The argument gives no general method to obtain [(18.3.9)](#equation-disk-compositions-and-simultaneous-retractions-a-formulation-with-unbounded-solutions). A single unrestricted positive pluriharmonic function on the bidisk in place of the right side of [(18.3.9)](#equation-disk-compositions-and-simultaneous-retractions-a-formulation-with-unbounded-solutions) would make the condition immediate, since $Y=0,\ V=1/h$ already satisfy that version. The restriction on the compositions is essential to the reduction.

The fixed generator in the original [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) was built from one-variable functions of a prescribed product. Here all such product compositions with disk coordinates are already permitted targets. Consequently the auxiliary $h$ in [(18.3.1)](#equation-disk-compositions-and-simultaneous-retractions) must lie outside that class.

<a id="section-banach-space-data-and-analytic-averages"></a>

## 18.4. Banach space data and analytic averages

The disk statement for Banach space data uses the complex-linear dual and a bilinear pairing. The proof compares the required bound with the finite-row Hilbert space constant independent of length. The second result uses polynomial families to formulate an analytic averaging problem.

Let $E$ be an arbitrary complex Banach space, $E^*$ its complex-linear dual. The pairing is bilinear. Write $\mathfrak C_2(s)$ for a uniform solution bound in the Hilbert space disk corona theorem for finite rows with Euclidean norm between $s$ and one. No dependence on row length is allowed.

<a id="theorem-banach-space-data-and-analytic-averages"></a>

#### Theorem 18.4.1.

 If $f:{\mathbb D}\to E$ is holomorphic with $\delta\le{\left\|f(z)\right\|_{E}}\le1$ everywhere, then there exists a holomorphic $G:{\mathbb D}\to E^*$ such that

<a id="equation-banach-space-data-and-analytic-averages"></a>

$$
\boxed{\quad G(z)(f(z))=1,\qquad
                        {\left\|G\right\|_{\infty}}\le\mathfrak C_2(\delta/2) .\quad}
\tag{18.4.1}
$$

 No assumption on the geometry of $E$ enters the bound. The proof first chooses a different matrix weight for each linear test of a solution. A separation argument gives a single bounded solution.

**Application to the bidisk.** If a corona row $F$ is given on the bidisk, one can solve

$$
q(z)\big(F(z,\cdot)G(z,\cdot)-1\big)=0
                          \qquad(z\in{\mathbb D})
$$

 for every prescribed bounded analytic family of functionals $q(z)$ in the predual of ${H^\infty}({\mathbb D})$ with norms bounded below. This works for any finite row length. The solution is bounded and jointly holomorphic. [§18.4(vii)](#subsection-banach-space-data-and-analytic-averages-scalar-tests-from-the-disk-predual)–[§18.4(xi)](#subsection-banach-space-data-and-analytic-averages-one-polynomial-family-at-a-time-is-enough) give the estimates and a simultaneous version.

**Limitation.** The solution may depend on the family of tests. A bound independent of the number of simultaneous independent tests would resolve the bidisk question for suitable choices of those tests. The proof here supplies a bound for each fixed number with quantitative conditioning.

<a id="subsection-banach-space-data-and-analytic-averages-the-matrix-weight-can-depend-on-the-test"></a>

### (i) The matrix weight can depend on the test

We use the factorization [(2.3.19)](duality-and-the-slice-norm.md#equation-moving-slice-measures-the-matrix-weight-can-depend-on) proved in [§2.3(ix)](duality-and-the-slice-norm.md#subsection-moving-slice-measures-the-matrix-weight-can-depend-on-the-test). The lower bound on the matrix weight is allowed to depend on the test. Only the individual inverse needs to be bounded.

<a id="subsection-banach-space-data-and-analytic-averages-a-solution-for-one-boundary-functional"></a>

### (ii) A solution for one boundary functional

First suppose $\dim E=N<\infty$. Choose coordinates with elements of $E$ as rows, $E^*$ as columns. Let $J:E^*\to\mathbb C^N$ be any fixed linear isomorphism of norm at most one, in the Euclidean target norm. Take an arbitrary $\rho\in L^1({\mathbb T},E)$ and put $\xi(t)=\rho(t)/{\left\|\rho(t)\right\|_{E}}$ where $\rho(t)\ne0$ and zero elsewhere. Use [(2.3.19)](duality-and-the-slice-norm.md#equation-moving-slice-measures-the-matrix-weight-can-depend-on) with

<a id="equation-banach-space-data-and-analytic-averages-a-solution-for-one-boundary-functional"></a>

$$
B(t)= f(t)^* f(t)+\xi(t)^*\xi(t)+J^* J,
\tag{18.4.2}
$$

 using radial boundary values for $f$. This is a bounded positive matrix with strictly positive lower bound in the chosen coordinates.

For every $x\in E^*$, almost everywhere,

$$
|A(t)x|_2^2=|f(t)x|^2+|\xi(t)x|^2+|Jx|_2^2
                                     \le3\left\|x\right\|_{E^*}^2.
$$

 The maximum principle gives ${\left\|A(z):E^*\to\ell_2^N\right\|}\le\sqrt3$ for all $z\in{\mathbb D}$. Set $p=fA^{-1}$. The first term of [(18.4.2)](#equation-banach-space-data-and-analytic-averages-a-solution-for-one-boundary-functional) gives $|p(t)|_2\le1$ almost everywhere, hence $|p(z)|_2\le1$ throughout the disk. Conversely $f=pA$ gives

<a id="equation-banach-space-data-and-analytic-averages-a-solution-for-one-boundary-functional-2"></a>

$$
\delta/\sqrt3\le |p(z)|_2\le1 .
\tag{18.4.3}
$$

 By the Hilbert space disk corona theorem choose an analytic column $u$ with $pu=1$ and ${\left\|u\right\|_{\infty}}\le\mathfrak C_2(\delta/2)=C$. We use the disk theorem only. A source is the disk part of Treil and Wick [[46]](../references.md#ref-treil-wick).

Now $G_\rho=A^{-1}u$ belongs to ${H^\infty}(E^*)$ and $fG_\rho=1$. The second term of [(18.4.2)](#equation-banach-space-data-and-analytic-averages-a-solution-for-one-boundary-functional) gives

<a id="equation-banach-space-data-and-analytic-averages-a-solution-for-one-boundary-functional-3"></a>

$$
|\xi(t)G_\rho(t)|\le |A(t)G_\rho(t)|_2\le C,\qquad
        \left|\int\rho G_\rho{\,d} m\right|
                            \le C\left\|\rho\right\|_{L^1(E)} .
\tag{18.4.4}
$$

 This bound is independent of $J,N,\rho$. It is a bound on the chosen test of $G_\rho$.

<a id="subsection-banach-space-data-and-analytic-averages-one-solution-for-all-boundary-tests"></a>

### (iii) One solution for all boundary tests

Work in $L^\infty({\mathbb T},E^*)$ with the weak-star topology from $L^1({\mathbb T},E)$. The set

$$
\mathcal S=\{G\in{H^\infty}(E^*): fG=1\}
$$

 of boundary functions is weak-star closed and convex. Negative Fourier coefficients and the boundary equation are weak-star closed conditions. For the latter, multiply the fixed bounded row $f$ by any scalar $L^1$ test. The set is nonempty by the construction in [§18.4(ii)](#subsection-banach-space-data-and-analytic-averages-a-solution-for-one-boundary-functional).

The whole ball $C\mathbb B_{L^\infty(E^*)}$ is weak-star compact and convex. If it were disjoint from $\mathcal S$, strict separation of a compact and a closed convex set would give $\rho\in L^1({\mathbb T},E)$ with

$$
\inf_{G\in\mathcal S}{\operatorname{Re}}\int \rho G{\,d} m
            > \sup_{\left\|V\right\|_{L^\infty(E^*)}\le C}{\operatorname{Re}}\int \rho V{\,d} m
            = C\left\|\rho\right\|_{L^1(E)} .
$$

 This contradicts [(18.4.4)](#equation-banach-space-data-and-analytic-averages-a-solution-for-one-boundary-functional-3). The resulting element of the intersection satisfies [(18.4.1)](#equation-banach-space-data-and-analytic-averages), since its norm is bounded in the disk by its boundary norm. Importantly the right-hand supremum uses the full $L^\infty$ ball. Analyticity was imposed on $\mathcal S$.

**What depends on the dimension.** The coordinate identification and the lower bound on $J^*J$ can deteriorate with $N$. Their role is to make $G_\rho$ individually bounded and analytic. Separation removes any estimate of its full norm from the final constant. For a slightly better argument of $\mathfrak C_2$ in finite dimension, use $\eta J^*J$ in [(18.4.2)](#equation-banach-space-data-and-analytic-averages-a-solution-for-one-boundary-functional) and replace $\sqrt3$ by $\sqrt{2+\eta}$, for any $\eta>0$.

**Context.** For corona equations with data in ideal sequence spaces see Rutsky's paper [[39]](../references.md#ref-rutsky). The weight [(18.4.2)](#equation-banach-space-data-and-analytic-averages-a-solution-for-one-boundary-functional) is a matrix, so this proof needs no lattice operations on the data space.

<a id="subsection-banach-space-data-and-analytic-averages-arbitrary-complex-banach-spaces"></a>

### (iv) Arbitrary complex Banach spaces

For each compact subdisk the range of $f$ there is compact in $E$. Use Taylor polynomials for the functions $f(r_j z)$ with $r_j\uparrow1$ and uniform errors $\eta_j\downarrow0$ on ${\overline{\mathbb D}}$. This gives $E$-valued polynomials $f_j$ with

$$
\delta-\eta_j\le{\left\|f_j(z)\right\|_{E}}\le1+\eta_j,
              \qquad f_j\longrightarrow f
                          \quad\text{locally uniformly}.
$$

Direct the indices by $j\to\infty$ and inclusion of finite-dimensional subspaces $V\subset E$, and work in the finite-dimensional space $V_j$ spanned by $V$ and the coefficients of $f_j$, with its inherited norm. Apply the preceding proof to $f_j/(1+\eta_j)$. For large $j$, the lower bound after [(18.4.3)](#equation-banach-space-data-and-analytic-averages-a-solution-for-one-boundary-functional-2) is $(\delta-\eta_j)/(\sqrt3(1+\eta_j))\ge\delta/2$. Rescaling the solution gives $G_{j,V}:{\mathbb D}\to V_j^*$ of norm at most $C=\mathfrak C_2(\delta/2)$ solving the original equation for $f_j$.

For each $z$ separately extend $G_{j,V}(z)$ to the ball of radius $C$ in $E^*$ by Hahn–Banach. Use compactness of the product of these weak-star balls over $z\in{\mathbb D}$ to take a convergent subnet, with limit $G(z)$. For every fixed $x\in E$, the pairings with $x$ are eventually analytic functions bounded by $C{\left\|x\right\|_{E}}$, because $x\in V$ eventually. Their pointwise limit is analytic by normal families. Thus the extensions need no analytic dependence outside $V_j$.

The limit is norm holomorphic. Indeed on any smaller circle about any point, the scalar Taylor coefficients of $G(z)x$ are linear in $x$ with the uniform Cauchy bounds. They define a norm-convergent $E^*$-valued series on each strictly smaller disk. Finally $|G_{j,V}(z)(f(z)-f_j(z))|\le C{\left\|f(z)-f_j(z)\right\|_{E}}$ using the extensions. Passing to the limit proves [(18.4.1)](#equation-banach-space-data-and-analytic-averages). $\square$

<a id="subsection-banach-space-data-and-analytic-averages-a-bound-independent-of-the-input-dimension"></a>

### (v) A bound independent of the input dimension

Let $p_1,\ldots,p_k:{\mathbb D}\to E$ be holomorphic. Write $P(z)x=(x(p_i(z)))_{i=1}^k$ for $x\in E^*$. Suppose that for every $z\in{\mathbb D},\ c\in\mathbb C^k$,

<a id="equation-banach-space-data-and-analytic-averages-a-bound-independent-of-the-input"></a>

$$
\delta |c|_2\le
          {\left\|\sum_i c_i p_i(z)\right\|_{E}}\le |c|_2 .
\tag{18.4.5}
$$

 For any bounded analytic $b:{\mathbb D}\to\mathbb C^k$, there is a holomorphic $G:{\mathbb D}\to E^*$ with

<a id="equation-banach-space-data-and-analytic-averages-a-bound-independent-of-the-input-2"></a>

$$
\boxed{\quad P G=b,\qquad
               {\left\|G\right\|_{\infty}}\le\mathfrak C_2((\delta/2)^k){\left\|b\right\|_{\infty}} .\quad}
\tag{18.4.6}
$$

 A right inverse can be formed from $k$ such solutions for the coordinate vectors, at an extra factor at most $\sqrt k$ in operator norm.

**Hilbert space calculation.** For a $k\times N$ analytic matrix $D$, with all $k$ singular values in $[s,1]$ throughout the disk, the row of maximal minors is a functional $\Lambda^k D:\Lambda^k\mathbb C^N\to{\mathbb C}$ under the standard identification of the target with ${\mathbb C}$. Its Euclidean norm is the product of these singular values. The Hilbert space corona theorem supplies a bounded analytic $k$-vector $U$ in the exterior power with $(\Lambda^k D)U=1$ and ${\left\|U\right\|_{\infty}}\le\mathfrak C_2(s^k)$. Define $V:\mathbb C^k\to\mathbb C^N$ pointwise by

$$
a(Vc)=
        \sum_{j=1}^k c_j
           (d_1\wedge\cdots\wedge d_{j-1}\wedge a\wedge
                        d_{j+1}\wedge\cdots\wedge d_k)(U),
$$

 where the $d_i$ are the rows of $D$ and $a$ is any linear functional on $\mathbb C^N$. Taking $a=d_i$ gives $D V=I_k$. The functional on the right is the pairing with $U$ of $a$ wedged with the image of a $(k-1)$-covector of norm $|c|_2$ under pullback by $D$. Signs are $(-1)^{j-1}$ on the omitted indices. Thus ${\left\|V\right\|}\le |U|_2$, and all its entries are analytic.

<a id="subsection-banach-space-data-and-analytic-averages-the-same-weight-handles-a-fixed-output-space"></a>

### (vi) The same weight handles a fixed output space

In finite dimension use

$$
B=P^*P+\xi^*\xi+J^*J
$$

 for the test $\rho$ from [§18.4(ii)](#subsection-banach-space-data-and-analytic-averages-a-solution-for-one-boundary-functional). The upper bound of [(18.4.5)](#equation-banach-space-data-and-analytic-averages-a-bound-independent-of-the-input) gives ${\left\|P:E^*\to\ell_2^k\right\|}\le1$ by duality, hence ${\left\|A:E^*\to\ell_2^N\right\|}\le\sqrt3$ in the whole disk. With $D=P A^{-1}$, we have ${\left\|D\right\|_{\infty}}\le1$ by the first term in the weight. Also for a constant row $c\in\mathbb C^k$,

$$
\delta |c|_2\le{\left\|cP\right\|_{E}}
                         \le\sqrt3\,|cD|_2 .
$$

 The preceding calculation gives an analytic $V$ with $DV=I$ and norm at most $\mathfrak C_2((\delta/2)^k)$. Take $G_\rho=A^{-1}V b$ and use $|\xi G_\rho|\le|Vb|_2$ on the boundary. The same separation as before gives [(18.4.6)](#equation-banach-space-data-and-analytic-averages-a-bound-independent-of-the-input-2). The limiting proof in [§18.4(iv)](#subsection-banach-space-data-and-analytic-averages-arbitrary-complex-banach-spaces) applies by approximating all $k$ rows at once so the two bounds in [(18.4.5)](#equation-banach-space-data-and-analytic-averages-a-bound-independent-of-the-input) change by at most $\eta_j$. One may leave $b$ fixed. This proves the claim. $\square$

**Size of the constant.** The use of the exterior power provides a direct proof with an explicit loss in $k$. It can be replaced by any better Hilbert space matrix corona bound with the same input singular-value hypothesis. The separation step itself introduces no factor in $k$.

**When the target changes with the point.** For $k=1$, scaling the second term in the weight by a different test at each boundary point is allowed, since the test is only measurable. In contrast the rows of the equation have to be analytic. The distinction will matter for the bidisk application.

<a id="subsection-banach-space-data-and-analytic-averages-scalar-tests-from-the-disk-predual"></a>

### (vii) Scalar tests from the disk predual

Put ${\mathcal Q}=L^1({\mathbb T})/H^1_0({\mathbb T})$, where $H^1_0$ consists of analytic $L^1$ boundary functions of mean zero. Pairing by integration without conjugation identifies $\mathcal Q^*$ with ${H^\infty}({\mathbb D})$ isometrically, by the Fourier description of the annihilator. The functional $\delta_v$ of evaluation at $v\in{\mathbb D}$ is in ${\mathcal Q}$, for example via the Poisson kernel, and has norm one. For $p\in{\mathcal Q},\ a\in{H^\infty}({\mathbb D})$, define $(ap)(h)=p(ah)$. This lies in ${\mathcal Q}$, since the product of a representative with $a$ gives a representative and the ambiguity stays in $H^1_0$.

Let $F=(f_1,\ldots,f_m)\in{H^\infty}(\mathbb D^2)^m$ have $\delta\le |F|\le1$ in the bidisk. Write $F_z=F(z,\cdot)$. The entries of $F_z$ are norm holomorphic in ${H^\infty}({\mathbb D})$, by Cauchy estimates in $z$ uniform over the other variable. Use the space $E=(\mathcal Q^m)_{\ell^2}$ and the analytic operator

$$
S(z):{\mathcal Q}\longrightarrow E,\qquad
              S(z)p=(f_1(z,\cdot)p,\ldots,f_m(z,\cdot)p).
$$

 For all $p$ we have

<a id="equation-banach-space-data-and-analytic-averages-scalar-tests-from-the-disk-predual"></a>

$$
\gamma{\left\|p\right\|}\le\left\|S(z)p\right\|_E\le\sqrt m\,{\left\|p\right\|},\qquad
       \gamma=(\sqrt m\,\mathfrak C_2(\delta))^{-1}.
\tag{18.4.7}
$$

 Indeed a disk solution column $Y$ in $w$ of norm at most $\mathfrak C_2(\delta)$ gives $p=\sum_i Y_i f_i(z,\cdot)p$. Use the triangle inequality and Cauchy–Schwarz. The upper bound is immediate. Constants in this section need only depend on $\delta,m$.

For a bounded analytic $G:{\mathbb D}\to E^*$, evaluation at $w$ gives a bounded jointly holomorphic column $G(z,w)$ by separate holomorphy. Its supremum Euclidean norm is at most the norm of $G$ as a map into $E^*$.

<a id="subsection-banach-space-data-and-analytic-averages-prescribing-the-averages-for-every-first-coordinate"></a>

### (viii) Prescribing the averages for every first coordinate

Let $q:{\mathbb D}\to{\mathcal Q}$ be analytic with $0<\beta\le{\left\|q(z)\right\|}\le1$. Then there is a bounded analytic column on the bidisk satisfying

<a id="equation-banach-space-data-and-analytic-averages-prescribing-the-averages-for-every-first"></a>

$$
\boxed{\quad
       q(z)\big(F_zG(z,\cdot)-1\big)=0\quad(z\in{\mathbb D}),\qquad
       {\left\|G\right\|_{\infty}}\le C(\delta,m,\beta) .\quad}
\tag{18.4.8}
$$

 Indeed apply [Theorem 18.4.1](#theorem-banach-space-data-and-analytic-averages) to $S(z)q(z)/\sqrt m$, using [(18.4.7)](#equation-banach-space-data-and-analytic-averages-scalar-tests-from-the-disk-predual), and multiply its solution by $q(z)(1)/\sqrt m$. One may take $C(\delta,m,\beta)=m^{-1/2}\mathfrak C_2(\gamma\beta/(2\sqrt m))$.

More generally suppose $q_i:{\mathbb D}\to{\mathcal Q}$ are analytic and

$$
\beta |c|_2\le{\left\|\sum_i c_iq_i(z)\right\|}\le|c|_2
                               \quad (c\in\mathbb C^k,\ z\in{\mathbb D}).
$$

 Use [(18.4.6)](#equation-banach-space-data-and-analytic-averages-a-bound-independent-of-the-input-2) for rows $p_i=S(z)q_i(z)/\sqrt m$ and $b_i(z)=q_i(z)(1)/\sqrt m$, so that ${\left\|b\right\|_{\infty}}\le1/\sqrt m$. The same column then satisfies all $k$ equations in [(18.4.8)](#equation-banach-space-data-and-analytic-averages-prescribing-the-averages-for-every-first), with bound

<a id="equation-banach-space-data-and-analytic-averages-prescribing-the-averages-for-every-first-2"></a>

$$
\frac1{\sqrt m}
                     \mathfrak C_2\left((\gamma\beta/(2\sqrt m))^k\right).
\tag{18.4.9}
$$

 The hypothesis measures independence of the test functionals at every $z$, in the predual norm.

**Examples.** A holomorphic graph $w=v(z)$ gives $q(z)=\delta_{v(z)}$. This is norm analytic, by the power series in $v$ using representatives $1,\bar w,\bar w^2,\ldots$. Any probability average of such graphs also works in [(18.4.8)](#equation-banach-space-data-and-analytic-averages-prescribing-the-averages-for-every-first), provided the graphs are measurably parametrized. For example the resulting map is weakly analytic by dominated integration and locally bounded, hence norm analytic by the vector Cauchy formula. Its values have norm one, as seen on the constant one. The next section gives a wider class without a graph parametrization.

<a id="subsection-banach-space-data-and-analytic-averages-positive-conditional-averages-on-the-torus"></a>

### (ix) Positive conditional averages on the torus

Write $\mathcal A=A(\mathbb D^2)$ for the bidisk algebra. Suppose $F\in\mathcal A^m$ has the same bounds, and $\mu$ is a probability on $\mathbb T^2$ such that

<a id="equation-banach-space-data-and-analytic-averages-positive-conditional-averages-on-the-torus"></a>

$$
\int(z-a)H{\,d}\mu=0\quad(H\in\mathcal A)
                            \qquad\text{for some }a\in{\mathbb D} .
\tag{18.4.10}
$$

 Disintegrate over the first circle as ${\,d}\mu(t,w)={\,d}\mu_t(w){\,d}\lambda(t)$, with probability measures $\mu_t$. For every $\eta>0$ there exists $G\in\mathcal A^m$ of norm at most $C(\delta,m,1)$ from [(18.4.8)](#equation-banach-space-data-and-analytic-averages-prescribing-the-averages-for-every-first) such that

<a id="equation-banach-space-data-and-analytic-averages-positive-conditional-averages-on-the-torus-2"></a>

$$
\int_{\mathbb T}\left|1-\int_{\mathbb T} F(t,w)G(t,w){\,d}\mu_t(w)\right|^2
                                              {\,d}\lambda(t)<\eta .
\tag{18.4.11}
$$

 In particular $\int FG{\,d}\mu$ can be made arbitrarily close to one at uniformly bounded cost. This conclusion controls conditional averages of the error.

**Analyticity in the first variable.** By a disk automorphism in the first coordinate it suffices to consider $a=0$. Indeed the new coordinate vanishing at $a$ is $(z-a)/(1-\bar a z)$, and the denominator is invertible in the algebra. The new marginal is $m$ by [(18.4.10)](#equation-banach-space-data-and-analytic-averages-positive-conditional-averages-on-the-torus) and conjugation. For each $j\ge0$ let $m_j(t)=\int w^j{\,d}\mu_t(w)$. By [(18.4.10)](#equation-banach-space-data-and-analytic-averages-positive-conditional-averages-on-the-torus), $\int t^k m_j(t){\,d} m(t)=0$ for $k\ge1$. Thus these functions are boundary values of analytic functions $m_j(z)$ of norm at most one.

For $0<r<1$ form the norm-analytic map

$$
q_r(z)=\sum_{j\ge0} r^j m_j(z)\lambda_j\in{\mathcal Q},\qquad
                 \lambda_j(H)=[w^j]H(w).
$$

 The series converges uniformly since ${\left\|\lambda_j\right\|}=1$. It has a.e. norm boundary values $q_r(t)H=\int H(rw){\,d}\mu_t(w)$. Thus ${\left\|q_r(z)\right\|}=1$, using the maximum principle on each pairing and the value on $1$.

<a id="subsection-banach-space-data-and-analytic-averages-passing-to-the-boundary-and-measuring-the-cost"></a>

### (x) Passing to the boundary and measuring the cost

Use [(18.4.8)](#equation-banach-space-data-and-analytic-averages-prescribing-the-averages-for-every-first) with $q_r$, obtaining $G_0$ with norm at most $C=C(\delta,m,1)$. Set $G(t,w)=G_0(st,rw)$ for $0<s<1$. This is in the bidisk algebra. Since $q_r(st)\big(F_{st}G_0(st,\cdot)\big)=1$, the absolute value inside the outer integral in [(18.4.11)](#equation-banach-space-data-and-analytic-averages-positive-conditional-averages-on-the-torus-2) is at most

$$
C\max_{t,w\in{\mathbb T}}|F(t,w)-F(st,rw)|
                     + C{\left\|q_r(t)-q_r(st)\right\|} .
$$

 First choose $r$ near one and then let $s$ tend to one. The first term is controlled by uniform continuity. For fixed $r$, the second tends to zero in $L^2$ by bounded convergence. This proves [(18.4.11)](#equation-banach-space-data-and-analytic-averages-positive-conditional-averages-on-the-torus-2). $\square$

**Positive measures for the full norm.** For later use set $M(F)=\inf_{FG=1}{\left\|G\right\|_{\infty}}$, using algebra solutions. It is finite since characters of $\mathcal A$ are point evaluations on the closed bidisk, by polynomial density. Its value equals that for ${H^\infty}$ solutions. Indeed one can dilate and divide by the new pairing, which tends uniformly to one. Then

<a id="equation-banach-space-data-and-analytic-averages-passing-to-the-boundary-and-measuring"></a>

$$
\boxed{\quad
       \frac1{M(F)}=
       \inf_{\mu\ {\rm probability\ on}\ \mathbb T^2}
          \sup_{\substack{G\in\mathcal A^m\\{\left\|G\right\|_{\infty}}\le1}}
                    \left|\int FG{\,d}\mu\right| .\quad}
\tag{18.4.12}
$$

 One inequality follows by testing with normalized solutions. For the other, if $c>0$ is below the right-hand side, there is $G$ of norm at most one with ${\operatorname{Re}}(FG)>c$ on $\mathbb T^2$. Otherwise separate the convex set of real parts from the open cone of functions strictly larger than $c$. The separating functional is positive, hence after normalization is a probability. Rotating $G$ by constants contradicts the choice of $c$. The lower bound propagates to the bidisk, so $G/(FG)$ is a solution of norm at most $1/c$. Let $c$ increase to the right-hand side. $\square$

<a id="subsection-banach-space-data-and-analytic-averages-one-polynomial-family-at-a-time-is-enough"></a>

### (xi) One polynomial family at a time is enough

For a nonnegative trigonometric polynomial $P(t,w)$ on $\mathbb T^2$ with $\int P(t,w){\,d} m(w)=1$ for each $t$, let $N\ge0$ be any upper bound for its degree in $t$ in absolute value. Define a polynomial in $z$ with values in ${\mathcal Q}$ by prescribing its circle values

$$
q(t)H=t^N\int H(w)P(t,w){\,d} m(w).
$$

 The factor $t^N$ makes every frequency in $t$ nonnegative. Thus the polynomial is well defined, and

<a id="equation-banach-space-data-and-analytic-averages-one-polynomial-family-at-a-time"></a>

$$
\deg q\le2N,\quad q(z)1=z^N,\quad
        |z|^N\le{\left\|q(z)\right\|}\le1,\qquad
                       {\left\|q(t)\right\|}=1\quad(t\in{\mathbb T}).
\tag{18.4.13}
$$

 Each coefficient uses only finitely many Taylor coefficients of $H$. Define $B(F,q)$ to be the infimum of the Euclidean supremum norms of jointly bounded analytic columns $G$ on the bidisk satisfying

<a id="equation-banach-space-data-and-analytic-averages-one-polynomial-family-at-a-time-2"></a>

$$
\boxed{\quad q(z)(F_zG(z,\cdot))=z^N
                                  \quad\text{for every }z\in{\mathbb D} .\quad}
\tag{18.4.14}
$$

<a id="theorem-one-polynomial-family-at-a-time-is-enough"></a>

#### Theorem 18.4.2.

 For every $F$ in the bidisk algebra as above,

<a id="equation-banach-space-data-and-analytic-averages-one-polynomial-family-at-a-time-3"></a>

$$
M(F)=\sup_{P,N} B(F,q).
\tag{18.4.15}
$$

 In particular a uniform estimate for these single equations, allowing their solutions to vary with $P,N$, is equivalent to the full bidisk estimate at the given row length, after the usual passage by dilation for open-bidisk data.

**Easy direction.** Any full solution works in every equation by [(18.4.13)](#equation-banach-space-data-and-analytic-averages-one-polynomial-family-at-a-time). We emphasize that the lower bound used in [(18.4.8)](#equation-banach-space-data-and-analytic-averages-prescribing-the-averages-for-every-first) is absent here. The new tests have exactly specified boundary norm but may take very small values in the open disk. That distinction prevents a direct application of [(18.4.8)](#equation-banach-space-data-and-analytic-averages-prescribing-the-averages-for-every-first).

<a id="subsection-banach-space-data-and-analytic-averages-using-all-probability-measures"></a>

### (xii) Using all probability measures

Fix $C>\sup B(F,q)$. For any test in [(18.4.14)](#equation-banach-space-data-and-analytic-averages-one-polynomial-family-at-a-time-2) take a solution $G_0$ of norm at most $C$. Given $s,r<1$ near one, consider $G(t,w)=G_0(st,rw)$. We have, uniformly for $t\in{\mathbb T}$,

<a id="equation-banach-space-data-and-analytic-averages-using-all-probability-measures"></a>

$$
\int F(t,w)G(t,w)P(t,w){\,d} m(w)
                                      \longrightarrow1
                                      \qquad(r,s\uparrow1).
\tag{18.4.16}
$$

 First replace $F(t,w)$ by $F(st,rw)$, with error tending uniformly to zero. Integration against $t^N P(t,w)$ then applies $q(t)$ to the radial dilation in $w$ of $F_{st}G_0(st,\cdot)$. Only a fixed finite list of Taylor coefficients is used, each bounded by $C$, so removing this dilation costs $o(1)$ uniformly in $t,s$. Replacing $q(t)$ by $q(st)$ also costs $o(1)$ by norm continuity. Now [(18.4.14)](#equation-banach-space-data-and-analytic-averages-one-polynomial-family-at-a-time-2) gives $(st)^N$, proving [(18.4.16)](#equation-banach-space-data-and-analytic-averages-using-all-probability-measures).

Let $\mu$ be any probability on $\mathbb T^2$. If its density is of the form $D(t,w)=h(t)P(t,w)$, $h\ge0$, $\int h{\,d} m=1$, [(18.4.16)](#equation-banach-space-data-and-analytic-averages-using-all-probability-measures) gives $\sup_{{\left\|G\right\|_{\infty}}\le1}|\int FG{\,d}\mu|\ge1/C$. Every strictly positive trigonometric polynomial probability density $D$ can be approximated uniformly by densities of this form. Use $h(t)=\int D(t,w){\,d} m(w)$ and approximate $D/h$ by Fejér means on the torus, which preserve positivity and the constant marginal. This proves the same bound for $D$.

Weak convergence alone would be insufficient for passing this bound to arbitrary $\mu$, since the column may change with the density. We use the averaging on the column itself in [§18.4(xiii)](#subsection-banach-space-data-and-analytic-averages-why-singular-measures-are-also-covered).

<a id="subsection-banach-space-data-and-analytic-averages-why-singular-measures-are-also-covered"></a>

### (xiii) Why singular measures are also covered

Choose nonnegative trigonometric polynomial approximate identities $K_j$ on $\mathbb T^2$ of integral one, with the additional property $K_j>0$. For instance mix products of Fejér kernels with vanishingly small amounts of the constant one. The probability obtained by taking $x$ with law $\mu$ and multiplying it by an independent rotation $\omega$ with density $K_j$ has a strictly positive polynomial density.

It follows that there are $G_j\in\mathcal A^m$ of norm at most one such that, using product arc length $m_2$,

$$
{\operatorname{Re}}\iint F(\omega x)G_j(\omega x) K_j(\omega)
                     {\,d} m_2(\omega){\,d}\mu(x)\ge1/C-1/j.
$$

 The replacement $F(\omega x)\mapsto F(x)$ costs at most

$$
\int\sup_{x\in\mathbb T^2}|F(\omega x)-F(x)|
                            K_j(\omega){\,d} m_2(\omega)=o(1)
$$

 by uniform continuity. Define $\widetilde G_j(x)=\int G_j(\omega x)K_j(\omega){\,d} m_2(\omega)$. This is an algebra column of norm at most one. Hence ${\operatorname{Re}}\int F\widetilde G_j{\,d}\mu\ge1/C-o(1)$. Formula [(18.4.12)](#equation-banach-space-data-and-analytic-averages-passing-to-the-boundary-and-measuring) gives $M(F)\le C$, proving [(18.4.15)](#equation-banach-space-data-and-analytic-averages-one-polynomial-family-at-a-time-3). $\square$

**An alternative argument.** One can instead start with an arbitrary $L^1$ test on the torus in weak-star separation of the full equation. After approximation by a trigonometric polynomial, multiplication by a power of $z$ turns that test into a polynomial ${\mathcal Q}$-valued function. In that proof its value on $1$ need not be a monomial. Positivity in [(18.4.12)](#equation-banach-space-data-and-analytic-averages-passing-to-the-boundary-and-measuring) gives the more specific target and norm in [(18.4.13)](#equation-banach-space-data-and-analytic-averages-one-polynomial-family-at-a-time).

**Connection with [Theorem 6.1.6](structured-data-and-the-singular-reduction.md#theorem-classification-of-one-variable-factors-in-the-product-coordinate).** One may apply this test to the dilations of rows with first entry $b(zw)$ in the second case of [Theorem 6.1.6](structured-data-and-the-singular-reduction.md#theorem-classification-of-one-variable-factors-in-the-product-coordinate). A bound uniform in the dilations and the tests gives an actual bounded solution of each such fixed row by normal families. [Theorem 6.1.6](structured-data-and-the-singular-reduction.md#theorem-classification-of-one-variable-factors-in-the-product-coordinate) then gives the full qualitative assertion, with all finite row lengths retained.

<a id="subsection-banach-space-data-and-analytic-averages-the-additional-structure-carried-by-the-data"></a>

### (xiv) The additional structure carried by the data

There is a finite-dimensional version of [(18.4.14)](#equation-banach-space-data-and-analytic-averages-one-polynomial-family-at-a-time-2). If $P$ has $w$-degree at most $d$ in absolute value, let $\mathcal Q_d={\operatorname{span}}\{\lambda_0,\ldots,\lambda_d\}\subset{\mathcal Q}$ with the inherited norm. Then $q(z)\in\mathcal Q_d$ and $f_i(z,\cdot)q(z)\in\mathcal Q_d$, since multiplication of a test by an analytic function uses only coefficients up to the order of the test. Now use $E_d=(\mathcal Q_d^m)_{\ell^2}$. Put

$$
p(z)=S(z)q(z)/\sqrt m,\qquad b(z)=z^N/\sqrt m.
$$

 Equation [(18.4.7)](#equation-banach-space-data-and-analytic-averages-scalar-tests-from-the-disk-predual) yields

$$
(\gamma/\sqrt m){\left\|q(z)\right\|}
                     \le \left\|p(z)\right\|_{E_d}\le {\left\|q(z)\right\|}\le1 .
$$

A solution of $pG=b$ with $G:{\mathbb D}\to E_d^*$ does not automatically give a bounded jointly holomorphic lift with its $w$ coefficients prescribed. For the following reduction one can avoid this difficulty by using the full predual and the limit argument in [§18.4(iv)](#subsection-banach-space-data-and-analytic-averages-arbitrary-complex-banach-spaces).

**Finite weight test.** In any finite-dimensional $V\subset E$ containing the range of $p$, repeat [(18.4.2)](#equation-banach-space-data-and-analytic-averages-a-solution-for-one-boundary-functional) with $p$ in place of $f$ and any test $\rho\in L^1({\mathbb T},V)$. Let $A$ be the factor from [(2.3.19)](duality-and-the-slice-norm.md#equation-moving-slice-measures-the-matrix-weight-can-depend-on). It would suffice to solve the scalar Hilbert space equations

<a id="equation-banach-space-data-and-analytic-averages-the-additional-structure-carried-by-the"></a>

$$
(pA^{-1})u=b,\qquad
                    {\left\|u\right\|_{\infty}}\le C(m,\delta)
\tag{18.4.17}
$$

 uniformly in $P,N,V$ and the test, for some choice of $J$ as in [§18.4(ii)](#subsection-banach-space-data-and-analytic-averages-a-solution-for-one-boundary-functional). Indeed separation on $V^*$ gives a solution of $pG=b$ with that norm, and directing over $V$ as in [§18.4(iv)](#subsection-banach-space-data-and-analytic-averages-arbitrary-complex-banach-spaces) gives [(18.4.14)](#equation-banach-space-data-and-analytic-averages-one-polynomial-family-at-a-time-2). Conversely a bounded solution of [(18.4.14)](#equation-banach-space-data-and-analytic-averages-one-polynomial-family-at-a-time-2) restricts to $V^*$, with at most a factor $\sqrt m$ in norm. Multiplication by $A$ gives a solution of [(18.4.17)](#equation-banach-space-data-and-analytic-averages-the-additional-structure-carried-by-the) with another factor $\sqrt3$.

<a id="subsection-banach-space-data-and-analytic-averages-why-the-monomial-lower-bound-is-insufficient"></a>

### (xv) Why the monomial lower bound is insufficient

The Hilbert row $D=pA^{-1}$ in [(18.4.17)](#equation-banach-space-data-and-analytic-averages-the-additional-structure-carried-by-the) satisfies

<a id="equation-banach-space-data-and-analytic-averages-why-the-monomial-lower-bound-is"></a>

$$
\frac{\gamma}{\sqrt{3m}}|z|^N
                   \le |D(z)|_2\le1,\qquad
        |D(t)|_2\ge\frac{\gamma}{\sqrt{3m}}
                                      \quad\text{a.e. on }{\mathbb T} .
\tag{18.4.18}
$$

 These follow from [(18.4.13)](#equation-banach-space-data-and-analytic-averages-one-polynomial-family-at-a-time), [(18.4.7)](#equation-banach-space-data-and-analytic-averages-scalar-tests-from-the-disk-predual), and the norm bound for $A$. Neither [(18.4.18)](#equation-banach-space-data-and-analytic-averages-why-the-monomial-lower-bound-is) nor its combination with uniformly bounded solutions on each fixed hyperbolic scale suffices by itself.

For $N\ge1$ put

$$
d_N(z)=\tfrac12(z^{N+1},e^{-\sqrt N}).
$$

 The norm is at most one and at least $c|z|^N$ throughout the disk. For $|z|\ge1/2$ use the first entry, and for $|z|<1/2$ use $2^{-N}\le C e^{-\sqrt N}$. The boundary lower bound is $1/2$. Every bounded solution of $d_N u=z^N$ satisfies

<a id="equation-banach-space-data-and-analytic-averages-why-the-monomial-lower-bound-is-2"></a>

$$
[z^N]u_2=2e^{\sqrt N},
                     \qquad {\left\|u\right\|_{\infty}}\ge2e^{\sqrt N}.
\tag{18.4.19}
$$

 The column $(0,2e^{\sqrt N}z^N)^{\mathsf T}$ attains this bound.

For any fixed pseudohyperbolic radius $0<R<1$, however, the equation has solutions of norm at most $C_R$ on every disk of that radius. On a disk contained in $\{|z|\ge1/2\}$ take $(2/z,0)^{\mathsf T}$. Every other such disk is contained in $\{|z|\le s_R\}$ for some $s_R<1$, by the hyperbolic triangle inequality. Use the preceding entire column, since $\sup_N e^{\sqrt N}s_R^N<\infty$.

This example tests only the relaxation. It has not been obtained from a bidisk row by [(18.4.17)](#equation-banach-space-data-and-analytic-averages-the-additional-structure-carried-by-the). The issue is to use the multiplication structure in $S(z)q(z)$, together with positivity of the original conditional averages.

<a id="subsection-banach-space-data-and-analytic-averages-twice-as-many-coefficients-give-a-bounded-lift"></a>

### (xvi) Twice as many coefficients give a bounded lift

In [(18.4.17)](#equation-banach-space-data-and-analytic-averages-the-additional-structure-carried-by-the) it suffices to use just

<a id="equation-banach-space-data-and-analytic-averages-twice-as-many-coefficients-give-a"></a>

$$
V=E_{2d+1},
\tag{18.4.20}
$$

 where $d$ bounds the $w$-degree of the original probability kernel $P$. This observation avoids the passage to larger subspaces for the bidisk problem.

**Proof.** Suppose [(18.4.17)](#equation-banach-space-data-and-analytic-averages-the-additional-structure-carried-by-the) holds for this space for all tests with a common bound $C$. By separation there is an analytic $G:{\mathbb D}\to V^*$ with ${\left\|G\right\|_{\infty}}\le C,\ pG=b$. Write $g_{ij}(z)=G_i(z)(\lambda_j)$, $0\le j\le2d+1$. For each fixed $z$, $G_i(z)$ extends by Hahn–Banach to $\mathcal Q^*$, hence corresponds to $H_i\in{H^\infty}({\mathbb D})$ with the specified initial Taylor coefficients and ${\left\|H_i\right\|_{\infty}}={\left\|G_i(z)\right\|}$. This choice can depend arbitrarily on $z$.

Let $\sigma_k$ denote Fejér averaging with multipliers $(1-|j|/(k+1))_+$. The operator

$$
V_d=2\sigma_{2d+1}-\sigma_d
$$

 has norm at most three, uses only frequencies up to $2d+1$, and is the identity on degrees at most $d$. Consequently $\widetilde G_i(z,w)=(V_d H_i)(w)$ depends only on the given analytic coefficients. It is jointly holomorphic, and

$$
{\left\|\widetilde G\right\|_{\infty}}\le 3C .
$$

 Since $p\in E_d$, it sees the same values on the new column. This gives [(18.4.14)](#equation-banach-space-data-and-analytic-averages-one-polynomial-family-at-a-time-2). The converse follows from the restriction argument in [§18.4(xiv)](#subsection-banach-space-data-and-analytic-averages-the-additional-structure-carried-by-the-data). $\square$

Using any $l>d$, the filter $((l+1)\sigma_l-(d+1)\sigma_d)/(l-d)$ has norm at most $1+2(d+1)/(l-d)$ and the same reproduction property. Thus the factor three can be brought as close to one as desired by increasing the number of coefficients by a fixed multiple.

<a id="subsection-banach-space-data-and-analytic-averages-a-property-inherited-from-the-original-row"></a>

### (xvii) A property inherited from the original row

For clarity, the equations [(18.4.17)](#equation-banach-space-data-and-analytic-averages-the-additional-structure-carried-by-the) themselves do have uniform solutions on every disk of a fixed hyperbolic radius. Here is a direct proof, also useful for distinguishing the different possible disk tests.

First fix $0<R<1$ and center the first coordinate at zero using a disk automorphism. Cover the compact disk $|z|\le R$ by finitely many small disks in $|z|<R'<1$. At each center the row admits a bounded solution in $w$ with norm at most $\mathfrak C_2(\delta)$. By the Cauchy estimate in $z$ and division by its pairing, this solution gives a jointly holomorphic solution on the small disk times ${\mathbb D}$, with uniform bound. The radii and the number of disks can be chosen in terms of $R,\delta,m$.

Use a smooth partition of unity in $z$ on a neighborhood of $|z|\le R$, with bounded derivatives, and take the corresponding average $a$ of the local solutions. It is holomorphic in $w$, $Fa=1$, and $a,{\partial_{\bar z}} a$ are uniformly bounded. Solve

$$
{\partial_{\bar z}} U_{ij}=a_i{\partial_{\bar z}} a_j-a_j{\partial_{\bar z}} a_i
$$

 on $|z|<R$ by the Cauchy integral with kernel $1/(\pi(z-\zeta))$ against area on that disk. The $U_{ij}$ are bounded by a constant depending only on $R,\delta,m$, holomorphic in $w$, and skew in the indices. Since $F{\partial_{\bar z}} a=0$,

$$
Y_j=a_j-\sum_i f_i U_{ij}
$$

 gives a bounded holomorphic solution of $FY=1$ on the product. Transport it back, restrict it to $V$ and multiply by $A$ as in [§18.4(xiv)](#subsection-banach-space-data-and-analytic-averages-the-additional-structure-carried-by-the-data). This gives the asserted local estimates for [(18.4.17)](#equation-banach-space-data-and-analytic-averages-the-additional-structure-carried-by-the).

The example [(18.4.19)](#equation-banach-space-data-and-analytic-averages-why-the-monomial-lower-bound-is-2) shows why this local fact and [(18.4.18)](#equation-banach-space-data-and-analytic-averages-why-the-monomial-lower-bound-is) together cannot yield the desired global bound by themselves. The finite systems [(18.4.17)](#equation-banach-space-data-and-analytic-averages-the-additional-structure-carried-by-the), [(18.4.20)](#equation-banach-space-data-and-analytic-averages-twice-as-many-coefficients-give-a) with the full formula for $p$ retain the exact bidisk question up to constants.

<a id="section-changing-local-solutions"></a>

## 18.5. Changing local solutions

Begin with a smooth inverse that is holomorphic in one variable. A Carleson estimate on its variation in the other variable supplies an analytic correction. The later criteria distinguish the part of a box on which a row is small from its complement.

For a bounded holomorphic row $F$ on $\mathbb D^2$ define

$$
{\mathfrak m}(F)=\inf\{{\left\|G\right\|_{\infty}}:G\text{ holomorphic on }\mathbb D^2,\ FG=1\}.
$$

 All vector norms are Euclidean. The full corona problem asks whether every finite row with $\inf |F|>0$ has finite cost. This section gives quantitative estimates with extra hypotheses and an extension of the reduction in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

**One free entry.** Suppose $\delta\le |F|\le1$ and $F=(g,H)$ has $m$ entries. Assume that the functions $H(z,\cdot)$, as vectors of disk functions, span a space of dimension $r<\infty$. Then

$$
\boxed{\qquad {\mathfrak m}(F)\le C(1+r)^\alpha,\qquad
                         0<\alpha<1 .\qquad}
$$

 Only $m,\delta$ enter the constants. No restriction is imposed on $g$. One can measure the dimension in the other variable as well.

**A prescribed entry.** For $(b(z),F)$ we give a bound in terms of the area where $|b|$ is small, weighted by $1/(1-|z|)$ in boundary boxes. The result applies to families and to vector-valued $b$. If the area bound fails at every positive threshold, the uniform problem for the family already contains the general problem. For a single $b$ in this case even qualitative solvability suffices for the reduction.

**Underlying estimate.** Given a smooth solution of fixed size, holomorphic in $w$, we bound the cost of making it holomorphic in both variables by a power less than one of the Carleson norm of its $\bar z$-derivative. We use a periodic partition of the variation accumulated along each radius.

<a id="subsection-changing-local-solutions-variation-in-the-first-variable"></a>

### (i) Variation in the first variable

For a nonnegative density $\sigma$ on ${\mathbb D}$, put

$$
d(z)=1-|z|,\quad
   Q_I=\{r\zeta:\zeta\in I,\ d(r\zeta)\le |I|\},\qquad
   {\mathcal C(\sigma)}=\sup_I\frac1{|I|}\int_{Q_I}\sigma\,dA .
$$

 Here $dA$ is planar area, the arc length is normalized to give the circle length one, and the whole circle is allowed.

<a id="theorem-variation-in-the-first-variable"></a>

#### Theorem 18.5.1.

 Let ${\mathcal F}$ be a bounded holomorphic row of length $M$ on $\mathbb D^2$. Suppose $a$ is a smooth column holomorphic in $w$ with

$$
{\mathcal F} a=1,\quad {\left\|{\mathcal F}\right\|_{\infty}}+{\left\|a\right\|_{\infty}}\le A,\qquad
    |{\partial_{\bar z}} a(z,w)|\le \sigma(z),\qquad d(z)\sigma(z)\le A .
$$

 If ${\mathcal C(\sigma)}<\infty$, then

<a id="equation-changing-local-solutions-variation-in-the-first-variable"></a>

$$
\boxed{\quad {\mathfrak m}({\mathcal F})\le C(1+{\mathcal C(\sigma)})^\alpha,\quad
                    0<\alpha<1.\quad}
\tag{18.5.1}
$$

 The constants depend only on $M,A$. We allow measurable majorants.

The pointwise bound on $d\sigma$ and the integral bound ${\mathcal C(\sigma)}$ play different roles. The former stays fixed. The latter can go to infinity. Applying a disk solution operator directly to a skew matrix made from $a,{\partial_{\bar z}} a$ would cost a first power of $1+{\mathcal C(\sigma)}$.

**Method.** We split the variation into at most $C(1+{\mathcal C(\sigma)})$ parts. Each part and the transitions needed to select it have uniform Carleson bounds. We prove the cutoff and Hilbert space estimates below. They also enter the argument in [§33.1](size-and-rank-in-finite-tests.md#section-the-dimension-of-nearly-singular-tests). The exponent is independent of the number of parts.

In the proof divide $\sigma$ by $\max(1,A)$ and keep this fixed factor in front of the derivative bound. We therefore work with $d\sigma\le1$.

<a id="subsection-changing-local-solutions-the-bounded-correction-used-on-each-layer"></a>

### (ii) The bounded correction used on each layer

Write $d(z)=1-|z|$ and let $dA$ be ordinary planar area. A nonnegative density $\sigma$ is admissible with bound $K\ge1$ if

<a id="equation-changing-local-solutions-the-bounded-correction-used-on-each"></a>

$$
d(z)\sigma(z)\le K,\qquad
            \int_{Q_I}\sigma\,dA\le K |I|
\tag{18.5.2}
$$

 for each arc $I$ of normalized length $|I|$, where $Q_I$ is the set below it of depth at most $|I|$. Include the full disk.

Given $|h(z,w)|\le\sigma(z)$ measurable and holomorphic in $w$, there is a solution $u$ holomorphic in $w$ of $\partial_{\bar z}u=h$, with ${\left\|u\right\|_{\infty}}\le C K$. Here is the kernel proof following P. W. Jones [[23]](../references.md#ref-jones). Put $d\mu=\sigma\,dA$,

$$
\begin{aligned}
   P_v(z)&=\int_{|\xi|\ge |v|}\frac{1+z\bar\xi}{1-z\bar\xi}\,d\mu(\xi),\\
   k(z,v)&=\frac{1-|v|^2}{\pi(z-v)(1-z\bar v)}
                      \exp\big((P_v(v)-P_v(z))/K\big).
 \end{aligned}
$$

 The factor multiplying the fundamental solution is holomorphic in $z$ with value one at $v$. Set $p(z,\xi)=(1-|z\xi|^2)/|1-z\bar\xi|^2$. On $|\xi|\ge|v|$, the numerator of $p(v,\xi)$ is at most $4d(v)$. The sets $|1-v\bar\xi|\le 2^j d(v)$ have $\mu$-mass at most $C K 2^j d(v)$ by [(18.5.2)](#equation-changing-local-solutions-the-bounded-correction-used-on-each), using an enlarged arc. Consequently ${\operatorname{Re}} P_v(v)\le C K$ by summing the shells.

Near $|z-v|<d(z)/2$, integrate $C/|z-v|$ against $\mu$ using [(18.5.2)](#equation-changing-local-solutions-the-bounded-correction-used-on-each). Elsewhere $|1-z\bar v|\le 5|z-v|$, so the integral of $|k|$ there is bounded by a constant times

$$
\int p(z,v)\exp\left(-K^{-1}
       \int_{|\xi|\ge |v|}p(z,\xi)\,d\mu(\xi)\right)d\mu(v)\le K .
$$

 This is the integral of a radial derivative since the radial tail is absolutely continuous. Thus $u=\int k h\,dA$ has the desired properties by Fubini and the fundamental solution.

<a id="subsection-changing-local-solutions-a-nondecreasing-function-on-each-radius"></a>

### (iii) A nondecreasing function on each radius

Let $K=1+{\mathcal C(\sigma)}$. Write $z=r\exp(2\pi i\theta)$ and use angular variables in $\mathbb R/\mathbb Z$. Set $\tilde\sigma=0$ for $r<1/2$, and otherwise set

$$
\tilde\sigma(r,\theta)=
              \int_{{\mathbb T}} P_r(\theta-u)\sigma(r,u)\,du ,
 \quad P_r(v)=\frac{1-r^2}{|1-r\exp(2\pi i v)|^2}.
$$

 In integrals over ${\mathbb T}$ we use normalized angular measure. For $d=1-r$ one has

<a id="equation-changing-local-solutions-a-nondecreasing-function-on-each-radius"></a>

$$
d\,\tilde\sigma\le1,\quad
 |\partial_\theta\tilde\sigma|\le C\tilde\sigma/d,\quad
                       {\mathcal C(\tilde\sigma)}\le C K .
\tag{18.5.3}
$$

 Indeed the first two follow from the mass and logarithmic derivative of $P_r$. For the third fix $I$ of length $b$. Contributions from $u\in 4I$ cost at most $4 K b$, using the mass one property. For distances to $I$ comparable to $2^k b$, $k\ge0$, use $\int_I P_r(\theta-u)\,d\theta\le C 2^{-2k}$ since $d\le b$. The corresponding $\sigma$-mass is at most $C K 2^k b$. Sum the geometric series. Enlarged arcs are capped at the circle.

Define

$$
t(r,\theta)=\int_0^r\tilde\sigma(s,\theta)\,ds .
$$

 This is locally Lipschitz and nondecreasing in $r$. For $r\ge1/2$, almost everywhere,

<a id="equation-changing-local-solutions-a-nondecreasing-function-on-each-radius-2"></a>

$$
\partial_r t=\tilde\sigma,\qquad
  |\partial_\theta t|\le C\int_{1/2}^r
                   \frac{\tilde\sigma(s,\theta)}{1-s}\,ds
                      \le C/(1-r).
\tag{18.5.4}
$$

 The angular estimate holds for every $r,\theta$ where the integral is defined, by differentiating the convolution. Define the angular average to be zero at exceptional radii. The function $t$ is zero on the inner disk.

<a id="subsection-changing-local-solutions-a-uniform-bound-after-reducing-modulo-a-period"></a>

### (iv) A uniform bound after reducing modulo a period

Take the integer $L=10+\lceil K\rceil$. If $J$ is a real interval of fixed length at most $B$, write

$$
D_J=\{z:t(z)\in J+L\mathbb Z\}.
$$

 We claim

<a id="equation-changing-local-solutions-a-uniform-bound-after-reducing-modulo"></a>

$$
\boxed{\quad
      {\mathcal C((\sigma+|\nabla t|)\mathbf{1}_{D_J})}\le C_B .\quad}
\tag{18.5.5}
$$

 The constant is independent of $K,L,J$. The pointwise products with $d$ are also uniformly bounded.

**Radial derivative.** Fix $I$ of length $b$, put $r_0=\max(1-b,1/2)$, and on a fixed radius put $V_\theta=\int_{r_0}^1\tilde\sigma(s,\theta)\,ds$. This is finite for almost every $\theta\in I$, and

$$
\int_I V_\theta\,d\theta\le C K b.
$$

 Since $t$ increases through a range of length $V_\theta$, the part above $r_0$ in $D_J$ is covered by at most $2+(B+V_\theta)/L$ intervals on this radius, up to rounding up. On each, the integral of $\tilde\sigma$ is at most $B$. This uses absolute continuity and allows flat intervals. Integration over $I$ gives the desired bound for $\tilde\sigma\mathbf{1}_{D_J}$, because $K/L\le1$.

**Angular derivative.** For one of the intervals $[u,v]$ just counted, the contribution to [(18.5.4)](#equation-changing-local-solutions-a-nondecreasing-function-on-each-radius-2) from $s\le u$ is bounded by $C/(1-u)$, which integrates in $r$ to at most $C$. For $s\ge u$ use

$$
\int_u^v\int_u^r\frac{\tilde\sigma(s,\theta)}{1-s}\,ds\,dr
                \le \int_u^v\tilde\sigma(s,\theta)\,ds\le B .
$$

 The same count proves the bound for $|\nabla t|\mathbf{1}_{D_J}$. The polar metric and area factors here are bounded above and below by fixed constants.

<a id="subsection-changing-local-solutions-local-averaging-and-the-cutoffs"></a>

### (v) Local averaging and the cutoffs

For $r\ge1/2$, whenever $|u-\theta|\le (1-r)/4$ in angular distance, [(18.5.4)](#equation-changing-local-solutions-a-nondecreasing-function-on-each-radius-2) gives $|t(r,\theta)-t(r,u)|\le C_0$. Let $J'$ enlarge $J$ by $C_0$ at either end. For $r\ge r_0$ use $P_r(\theta-u)\ge c/(1-r)$ on this angular interval. Integrating first in $\theta$ proves

$$
\int_I \sigma(r,u)\mathbf{1}_{D_J}(r,u)\,du
       \le C\int_{3I}\tilde\sigma(r,\theta)
                                 \mathbf{1}_{D_{J'}}(r,\theta)\,d\theta .
$$

 Indeed when $u\in I$, its indicated neighborhood is in $3I$ and has Poisson mass bounded below. The estimate in [§18.5(iv)](#subsection-changing-local-solutions-a-uniform-bound-after-reducing-modulo-a-period) for the larger fixed length applies on $Q_{3I}$. On $r<1/2$ use $\sigma\le2$. This proves [(18.5.5)](#equation-changing-local-solutions-a-uniform-bound-after-reducing-modulo). $\square$

Choose a smooth function $\psi$ increasing from zero to one on $[0,1]$, constant on each side. Write $s=t\bmod L$, with $0\le s<L$, and put

$$
\chi_0=0,\qquad \chi_L=1,\qquad
         \chi_j=\psi(s)\psi(j-s)\quad(1\le j<L).
$$

 The intermediate cutoffs are locally Lipschitz since they match at the seam. Each of the following densities satisfies [(18.5.2)](#equation-changing-local-solutions-the-bounded-correction-used-on-each) with an absolute bound:

<a id="equation-changing-local-solutions-local-averaging-and-the-cutoffs"></a>

$$
\begin{gathered}
     |\nabla\chi_j|,\qquad
       |\chi_{j+1}-\chi_j|\sigma,\qquad
                   |\chi_i(1-\chi_j)|\sigma\quad(i\le j).
 \end{gathered}
\tag{18.5.6}
$$

 In fact the gradients are bounded by $C|\nabla t|$ on the two intervals $[0,1]$, $[j-1,j]$ in the period. A difference uses only $[j-1,j+1]$, with the seam added for the final step. For a product with $1\le i\le j<L$, nonzero values require $s\in[0,1]$ or $j-1\le s\le i$. The extreme indices give zero products. Apply [(18.5.5)](#equation-changing-local-solutions-a-uniform-bound-after-reducing-modulo).

<a id="subsection-changing-local-solutions-uniform-lifts-of-differences-and-products"></a>

### (vi) Uniform lifts of differences and products

Use the disk integral of [§18.5(ii)](#subsection-changing-local-solutions-the-bounded-correction-used-on-each-layer) to choose bounded columns $u_j$, holomorphic in $w$, solving

$$
{\partial_{\bar z}} u_j=a\,{\partial_{\bar z}}\chi_j,\qquad
           b_j=\chi_j-{\mathcal F} u_j,\qquad u_0=u_L=0 .
$$

 The $b_j$ are bounded analytic scalars, $b_0=0,\ b_L=1$. All bounds are independent of $L$. For the product rule one may work locally in $W^{1,2}$ in $z$. Indeed a bounded scalar with locally bounded weak ${\partial_{\bar z}}$ belongs to this class locally, by multiplying by a smooth cutoff and using the Fourier transform, since the symbol of ${\partial_{\bar z}}$ has modulus half the frequency length. Bounded products obey the weak product rule. Holomorphy follows in distributions.

A lift of $h$ means an analytic column $V$ with ${\mathcal F} V=h$. We claim uniform lift bounds for the scalars

<a id="equation-changing-local-solutions-uniform-lifts-of-differences-and-products"></a>

$$
b_{j+1}-b_j,\qquad b_i(1-b_j)\quad(i\le j).
\tag{18.5.7}
$$

 For the difference start with the column

$$
W=(\chi_{j+1}-\chi_j)a-u_{j+1}+u_j .
$$

 Then ${\mathcal F} W=b_{j+1}-b_j$, and ${\partial_{\bar z}} W=(\chi_{j+1}-\chi_j){\partial_{\bar z}} a$ has a uniform majorant by [(18.5.6)](#equation-changing-local-solutions-local-averaging-and-the-cutoffs). For the product start with

$$
W=\chi_i(1-\chi_j)a-(1-\chi_j)u_i+\chi_i u_j
                                       -({\mathcal F} u_i)u_j .
$$

 Expansion gives ${\mathcal F} W=b_i(1-b_j)$. The derivative ${\partial_{\bar z}} W$ is bounded by a fixed multiple of the sum of the corresponding cutoff gradients and the product density in [(18.5.6)](#equation-changing-local-solutions-local-averaging-and-the-cutoffs).

In either case set $v={\partial_{\bar z}} W$, so ${\mathcal F} v=0$. Use [§18.5(ii)](#subsection-changing-local-solutions-the-bounded-correction-used-on-each-layer) on $a_k v_s-a_s v_k$ to obtain a uniformly bounded skew matrix $U$, holomorphic in $w$, with ${\partial_{\bar z}} U=a v^t-v a^t$. Then $W-({\mathcal F} U)^t$ has zero ${\partial_{\bar z}}$-derivative and the same pairing with ${\mathcal F}$. This proves [(18.5.7)](#equation-changing-local-solutions-uniform-lifts-of-differences-and-products). $\square$

<a id="subsection-changing-local-solutions-separating-adjacent-sums"></a>

### (vii) Separating adjacent sums

Here is the Hilbert space step of [§8.5(i)](delayed-division-and-powers.md#subsection-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a-sum). Here write $K\ge1$ for a common bound on the $b_j$ and the norms of the lifts in [(18.5.7)](#equation-changing-local-solutions-uniform-lifts-of-differences-and-products). Let $\mu$ be a probability measure of compact support inside $\mathbb D^2$, and ${\mathcal H}$ the closure of bounded analytic functions in $L^2(\mu)$. Let $R:\mathcal H^{M}\to{\mathcal H}$ be multiplication by ${\mathcal F}$. For $x\in{\mathcal H}$ set $\eta={\left\|R^*x\right\|}$. A scalar $h$ with a lift of norm at most $K$ satisfies ${\left\|M_h^*x\right\|}\le K\eta$ by multiplication.

For $r<j<s$ put

$$
u=M_{b_j-b_r}^*x,\qquad v=M_{b_s-b_j}^*x,
                      \qquad P=M_{b_j}^* .
$$

 By applying [(18.5.7)](#equation-changing-local-solutions-uniform-lifts-of-differences-and-products) to the products,

$$
{\left\|(I-P)u\right\|}\le2K\eta,\qquad {\left\|Pv\right\|}\le2K\eta.
$$

 Consequently ${\left\|u\right\|}\le K{\left\|u-v\right\|}+4K\eta$. Suppose ${\left\|u\right\|},{\left\|v\right\|}\le D$ with $D\ge16K\eta$. If ${\left\|u\right\|}\le3D/4$, then ${\left\|u+v\right\|}\le7D/4$. Otherwise ${\left\|u-v\right\|}\ge D/(2K)$, and by the parallelogram law

$$
{\left\|u+v\right\|}\le \sqrt{4-1/(4K^2)}\,D=2^\alpha D,
                \qquad 0<\alpha<1 .
$$

 This last bound covers both cases.

Bisect intervals of at most $2^p$ steps into intervals of at most $2^{p-1}$ steps. Induction from the bound $16K\eta$ for one step gives $16K\,2^{p\alpha}\eta$. Taking $p=\lceil\log_2 L\rceil$ now gives

<a id="equation-changing-local-solutions-separating-adjacent-sums"></a>

$$
{\left\|x\right\|}\le 32K L^\alpha{\left\|R^*x\right\|},
\tag{18.5.8}
$$

 because $b_L-b_0=1$.

<a id="subsection-changing-local-solutions-the-same-column-for-all-points"></a>

### (viii) The same column for all points

Write $D_0=32K L^\alpha$. From [(18.5.8)](#equation-changing-local-solutions-separating-adjacent-sums) the functional on $R^*x$ given by pairing $x$ with $1$ is bounded by $D_0$. Thus there is $V\in\mathcal H^{M}$ of norm at most $D_0$ with $R V=1$. This only gives a solution for the chosen measure.

Fix a compact set $Q\subset\mathbb D^2$ and $A>0$. For a bounded analytic column $Y$ put

$$
h_Y=|Y|^2+A|{\mathcal F} Y-1|^2.
$$

 For every probability $\mu$ on $Q$, approximation of $V$ in $\mathcal H^{M}$ gives $\inf_Y\int h_Y\,d\mu\le D_0^2$. In the space of continuous real functions on $Q$, the set of functions majorizing some $h_Y$ is convex by convexity of the squared norm. It must meet the open set of functions strictly below $(D_0+\epsilon)^2$. Otherwise separation gives a nonzero positive functional, positive because the first set is upward closed. Normalize it to a probability by the Riesz representation theorem. Its integrals contradict the preceding bound.

Hence one bounded analytic $Y$ satisfies

$$
|Y|\le D_0+\epsilon,\qquad
             |{\mathcal F} Y-1|\le (D_0+\epsilon)/\sqrt A
                                     \quad\text{on }Q.
$$

 Increase $Q$ to exhaust the bidisk, let $A$ tend to infinity and $\epsilon$ tend to zero, and take a locally uniform normal limit. This gives a bounded analytic solution of norm at most $D_0$. The estimate on the period proves [Theorem 18.5.1](#theorem-variation-in-the-first-variable). $\square$

This argument uses the uniform bounds on products across every ordered pair of layers. A bound on adjacent differences alone would give only a first power of $L$.

<a id="subsection-changing-local-solutions-the-pointwise-bound-stays-fixed"></a>

### (ix) The pointwise bound stays fixed

Suppose $U:{\mathbb D}\to E$ is holomorphic into a complex Banach space with ${\left\|U\right\|_{\infty}}\le1$. Assume there is a holomorphic map $D$ to a Hilbert space such that

<a id="equation-changing-local-solutions-the-pointwise-bound-stays-fixed"></a>

$$
{\left\|D\right\|_{\infty}}\le R,\qquad
         {\left\|U(z)-U(v)\right\|}\le {\left\|D(z)-D(v)\right\|}\quad(z,v\in{\mathbb D}).
\tag{18.5.9}
$$

 We may take $R\ge1$. For $0<\varepsilon<1$ there is a locally finite smooth nonnegative partition of unity $\theta_\lambda$ on ${\mathbb D}$, with

<a id="equation-changing-local-solutions-the-pointwise-bound-stays-fixed-2"></a>

$$
\begin{gathered}
  \operatorname{osc}_{{\operatorname{supp}}\theta_\lambda} U\le\varepsilon,\qquad
  \sigma_*=\sum_\lambda|\nabla\theta_\lambda|,\\
  d\,\sigma_*\le C_\varepsilon,\qquad
                    {\mathcal C(\sigma_*)}\le C_\varepsilon R^2 .
 \end{gathered}
\tag{18.5.10}
$$

 Here oscillation is the diameter of the range. We prove this version of the partition in [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), keeping track of $R$ in the two bounds separately.

Near the boundary use $z=\exp(2\pi i(x+iy))$, $x$ modulo one, and write $u=U(z),\,v=D(z)$ in these coordinates. The $L^2$ boundary trace $v_0$ exists by Parseval, has norm at most $R$ almost everywhere, and

<a id="equation-changing-local-solutions-the-pointwise-bound-stays-fixed-3"></a>

$$
\int_{J\times(0,|J|)} \left\|v'\right\|^2 y\,dx\,dy\le C R^2 |J|
\tag{18.5.11}
$$

 for intervals $J$ of length at most one. Test $\Delta\left\|v\right\|^2=4\left\|v'\right\|^2$ against $y$ times a smooth cutoff on a doubled box, equal to one on the original box before multiplication by $y$. Its Laplacian has integral in modulus $O(|J|)$, and the boundary derivative has the same bound in $L^1$. First shift $v$ up a small distance, integrate by parts on $y>0$, and pass to the limit by Fatou. A fixed enlargement in [(18.5.11)](#equation-changing-local-solutions-the-pointwise-bound-stays-fixed-3) is harmless, by covering and the same argument on bounded intervals.

<a id="subsection-changing-local-solutions-stopping-intervals-and-exceptional-boxes"></a>

### (x) Stopping intervals and exceptional boxes

Put $h=\varepsilon/100$ and let $m_I$ be the mean of $v_0$ over a dyadic interval $I$. Stop at the whole period and then at maximal proper subintervals $I$ with ${\left\|m_I-m_L\right\|}>h$, where $L$ is the latest stop. Iterate. Inside each dyadic $J$ the total length of stops is at most $(1+R^2/h^2)|J|$. Indeed the top stops there are disjoint. Below each top one use orthogonality of the stopped martingale differences in the Hilbert space, first with finite depth. The sum of squares of the changes times the interval lengths is at most the integral of $\left\|v_0\right\|^2$ over that top stop.

Use boxes $B_I=I\times[\ell/2,\ell]$, $\ell=|I|$, and put $o_I=\operatorname{osc}_{B_I} v$. A segment gives a point with ${\left\|v'\right\|}\ge o_I/(2\ell)$ when $o_I>0$. The submean inequality on a disk of radius $\ell/8$ charges at least $c\,\ell o_I^2$ to [(18.5.11)](#equation-changing-local-solutions-the-pointwise-bound-stays-fixed-3) on an enlarged box. These enlarged boxes have bounded overlap since their heights are between $\ell/4$ and $2\ell$. Consequently

<a id="equation-changing-local-solutions-stopping-intervals-and-exceptional-boxes"></a>

$$
\sum_{I\subset J}|I|o_I^2\le C R^2|J|.
\tag{18.5.12}
$$

 Here and below sums use dyadic intervals, including $J$.

We also need a comparison with boundary means. For $I=[a,b]$ let $I_k^-, I_k^+$ be the leftmost and rightmost descendants of length $2^{-k}\ell$, starting with $I$. Integration around the rectangle gives

<a id="equation-changing-local-solutions-stopping-intervals-and-exceptional-boxes-2"></a>

$$
\begin{aligned}
 e_I&=\left\|m_I-\ell^{-1}\int_I v(x+i\ell)\,dx\right\|\\
    &\le\ell^{-1}\int_0^\ell{\left\|v(b+iy)-v(a+iy)\right\|}\,dy\\
    &\le C\sum_{k\ge0}2^{-k}(o_{I_k^-}+o_{I_k^+}).
 \end{aligned}
\tag{18.5.13}
$$

 For the first inequality use the $L^2$ boundary trace. For the second connect the two endpoints by going up the two vertical sides to the top and across it. The part at level $k$ is used only for heights at most $2^{-k}\ell$.

<a id="subsection-changing-local-solutions-why-the-local-bound-does-not-grow-with-the-radius"></a>

### (xi) Why the local bound does not grow with the radius

For each fixed $k$, a descendant in [(18.5.13)](#equation-changing-local-solutions-stopping-intervals-and-exceptional-boxes-2) has only one ancestor $k$ generations above it. Thus

$$
\left(\sum_{I\subset J}|I|e_I^2\right)^{1/2}
   \le C\sum_{k\ge0}2^{-k/2}
        \left(\sum_{I\subset J}|I|o_I^2\right)^{1/2}
                       \le C R\sqrt{|J|}.
$$

 This is just Minkowski's inequality and [(18.5.12)](#equation-changing-local-solutions-stopping-intervals-and-exceptional-boxes). Call a box exceptional if $o_I+e_I>h$. Their intervals inside any dyadic $J$ have total length at most $C_h R^2|J|$.

Label each ordinary box by its last stop $L$. On it $v$ is within $2h$ of $m_L$, so $u$ has oscillation at most $4h$ over the whole label by [(18.5.9)](#equation-changing-local-solutions-the-pointwise-bound-stays-fixed). For an exceptional box subdivide it into a bounded number depending only on $h$ of rectangles of diameter at most $c h\ell$. Give each a fresh label. Here use ${\left\|u'\right\|}\le C/y$ from ${\left\|U\right\|_{\infty}}\le1$ to make the oscillation at most $h$, independently of $R$.

For $y<1/4$ smooth the indicator of each label by a common nonnegative smooth probability kernel centered at $(x,y)$ of radius $c h y$, with small numerical $c$. The enlarged supports have oscillation less than $\varepsilon$ for $u$ by the same derivative bound. The sum of absolute gradients is $O_h(1/y)$, by integrating the derivative of the kernel. It vanishes off thickened exceptional boxes and thickened edges of stopping rectangles $I\times(0,|I|]$.

In a testing square of side $b$ on the boundary a thickened exceptional box or horizontal edge of length $\ell\lesssim b$ costs $O_h(\ell)$ in the integral of $dx\,dy/y$. Vertical edges cost $O_h(\min(\ell,b))$ since their width at height $y$ is $O_h(y)$. The packing estimates control scales $\ell\lesssim b$ by covering a fixed enlargement with a bounded number of dyadic intervals of size comparable to $b$. Larger dyadic endpoints are on a common grid of spacing comparable to $b$ or larger, giving only a bounded number of vertical lines.

<a id="subsection-changing-local-solutions-a-solution-where-the-other-entries-change-little"></a>

### (xii) A solution where the other entries change little

The preceding proof is in conformal coordinates with $y\asymp d(z)$ near the boundary. Blend the partition with a fixed finite one on the remaining compact inner disk using a radial cutoff with transition in $1/8<y<1/4$ and distinct labels. Cauchy's estimate permits the inner disks to be chosen with radii bounded below in terms of $\varepsilon$. This proves [(18.5.10)](#equation-changing-local-solutions-the-pointwise-bound-stays-fixed-2). $\square$

<a id="lemma-local-lemma"></a>

#### Lemma 18.5.2. Local lemma

 Suppose $F=(g,H)$ is a row of length $m\ge2$ with $\delta\le |F|\le1$. There exist $\varepsilon=\varepsilon(m,\delta)>0$ and $C=C(m,\delta)$ with the following property. If on an open subset $V$ of ${\mathbb D}$ one has

$$
|H(z,w)-h(w)|<\varepsilon\quad(z\in V,\,w\in{\mathbb D}),\qquad
                          {\left\|h\right\|_{\infty}}\le1
$$

 for a bounded holomorphic disk row $h$, there is a bounded holomorphic inverse column for $F$ on $V\times{\mathbb D}$ of norm at most $C$. The set $V$ can be disconnected.

**Proof.** First allow $\varepsilon\le\delta/4$, so $F_0=(g,h)$ has norm at least $3\delta/4$ there. Apply [(18.5.10)](#equation-changing-local-solutions-the-pointwise-bound-stays-fixed-2) in $w$ with $U=D=h$, $R=1$, tolerance $\delta/16$. On a support with some $|h|<\delta/4$ we have $|g|>\delta/2$ throughout, so use $1/g$ in the first entry. On every other support fix a value $h_0$ of $h$ there. Use the column $h_0^*/(h h_0^*)$ in the remaining entries. The denominator has modulus at least $|h_0|(|h_0|-\delta/16)$. Each prescription extends to a neighborhood of its support with a uniform bound, by the strict margins in the estimates. One may equivalently choose the neighborhoods by the oscillation of $h$ and the lower bound on $F_0$.

<a id="subsection-changing-local-solutions-control-by-a-map-into-a-hilbert-space"></a>

### (xiii) Control by a map into a Hilbert space

Average the columns with the partition. The resulting column $v$ is bounded and smooth with $F_0 v=1$. It is holomorphic in $z$, and $|{\partial_{\bar w}} v|$ is bounded by a fixed multiple of the partition gradient sum in $w$. This sum satisfies [(18.5.2)](#equation-changing-local-solutions-the-bounded-correction-used-on-each) with a uniform bound by [(18.5.10)](#equation-changing-local-solutions-the-pointwise-bound-stays-fixed-2) with $R=1$. The last paragraph of [§18.5(vi)](#subsection-changing-local-solutions-uniform-lifts-of-differences-and-products), interchanging the variables, makes $v$ holomorphic in both variables with a uniform cost $C_0$. Indeed the integral in $w$ only uses $z$ as a parameter and works on all of $V$. For $\varepsilon\le1/(2 C_0)$, divide the corrected column by its pairing with $F$ to finish the local lemma. $\square$

<a id="theorem-control-by-a-map-into-a-hilbert-space"></a>

#### Theorem 18.5.3.

 Suppose $U(z)=H(z,\cdot)$ satisfies [(18.5.9)](#equation-changing-local-solutions-the-pointwise-bound-stays-fixed) in the supremum norm in $w$ for $F=(g,H)$ as above. Then

<a id="equation-changing-local-solutions-control-by-a-map-into-a"></a>

$$
{\mathfrak m}(F)\le C(1+R^2)^\alpha,
                                 \qquad 0<\alpha<1,
\tag{18.5.14}
$$

 where the constants depend only on $m,\delta$.

**Proof.** The map $U$ is holomorphic into the space of bounded holomorphic vector functions by the uniform Cauchy estimates on compact disks in $z$. Use [(18.5.10)](#equation-changing-local-solutions-the-pointwise-bound-stays-fixed-2) with tolerance $\varepsilon/2$ from the local lemma. On each nonempty support freeze $H$ at one $z$ there. The local lemma applies on an open neighborhood of that support by continuity in the norm. Let $a_\lambda$ be its bounded holomorphic solution. Set $a=\sum_\lambda\theta_\lambda a_\lambda$, extending each product by zero where necessary. Then

$$
Fa=1,\qquad |{\partial_{\bar z}} a|\le C\sum_\lambda|\nabla
                                                \theta_\lambda|.
$$

 The pointwise derivative constant in [Theorem 18.5.1](#theorem-variation-in-the-first-variable) is bounded independently of $R$, and the Carleson bound is $O(R^2)$. This proves [(18.5.14)](#equation-changing-local-solutions-control-by-a-map-into-a). $\square$

<a id="subsection-changing-local-solutions-the-span-of-the-slices"></a>

### (xiv) The span of the slices

Suppose the span of $H(z,\cdot)$ has complex dimension $r<\infty$. Then

<a id="equation-changing-local-solutions-the-span-of-the-slices"></a>

$$
\boxed{\ {\mathfrak m}(F)\le C(1+r)^\alpha.\ }
\tag{18.5.15}
$$

 For $r=0$ take the reciprocal of $g$. For $r>0$ let $E$ be this span with the supremum norm. Here is a direct way to choose the Hilbert map.

Use any linear coordinates on $E$, writing elements as column vectors $x$. Let $\mathcal B$ consist of the rows $a$ in the unit ball of the dual of $E$. In the compact convex hull of the matrices $a^*a$, $a\in\mathcal B$, choose $Q$ maximizing the determinant. It is positive definite since the dual ball spans the dual. The derivative at zero of $\log\det((1-t)Q+t a^*a)$ is nonpositive. Thus

$$
a Q^{-1}a^*\le r\quad(a\in\mathcal B).
$$

 By Cauchy–Schwarz and the definition of the convex hull,

$$
\left\|x\right\|_E^2=\sup_{a\in\mathcal B}|ax|^2
                     \le r x^* Qx\le r\left\|x\right\|_E^2 .
$$

 The map $D(z)=\sqrt r\, Q^{1/2} U(z)$ meets [(18.5.9)](#equation-changing-local-solutions-the-pointwise-bound-stays-fixed) with $R=\sqrt r$. [Theorem 18.5.3](#theorem-control-by-a-map-into-a-hilbert-space) proves [(18.5.15)](#equation-changing-local-solutions-the-span-of-the-slices). $\square$

For example [(18.5.15)](#equation-changing-local-solutions-the-span-of-the-slices) applies if, apart from the single entry $g$, the row is

$$
H(z,w)=\sum_{j=1}^{r} b_j(z) h_j(w).
$$

 It does not involve the norms of the factors, provided $F$ has the stated row bounds. It also allows a uniform approximation to the slices by such a row with an error small enough in terms of $m,\delta$. Indeed in constructing the partition use the approximating row after a fixed normalization. Its oscillation and twice the approximation error bound that of the original. The local lemma still uses the original row. The tolerance does not decrease with $r$.

<a id="subsection-changing-local-solutions-a-bound-independent-of-the-poles"></a>

### (xv) A bound independent of the poles

Assume instead that each component of $H(z,\cdot)$ is rational of degree at most $n\ge1$ after cancellation, for each $z$. Then

<a id="equation-changing-local-solutions-a-bound-independent-of-the-poles"></a>

$$
{\mathfrak m}(F)\le C(1+n^2)^\alpha.
\tag{18.5.16}
$$

 Here the poles can vary with $z$. The Hilbert map uses the Taylor coefficients themselves.

For a scalar rational disk function $b=\sum a_j w^j$ of degree at most $d\ge1$, bounded by one, the Hankel matrix $T=(a_{i+j+1})_{i,j\ge0}$ has rank at most $d$ and norm at most one. Indeed the coefficients of the numerator give a recurrence after order $d$, and the operator bound follows by integrating $b$ against $\bar w$ times the product of two polynomials in $\bar w$ and using Cauchy–Schwarz. In particular

$$
\sum_{j\ge1}j|a_j|^2=\left\|T\right\|_{\rm HS}^2\le d .
$$

 We also have $\sum_{j\ge1}|a_j|\le C\sqrt d\,\left\|T\right\|_{\rm HS}$. For a finite cutoff $J$, test the trace pairing against the matrix

$$
D_{ij}=\frac{a_{i+j+1}}{|a_{i+j+1}|(i+j+1)}
                  \mathbf{1}_{\{i+j+1\le J\}},
$$

 using zero for zero coefficients. This has bounded operator norm by the Schur test with weights $(i+1)^{-1/2}$, splitting at $j=i$. The pairing equals the partial absolute sum. Bound the trace norm of $T$ by $\sqrt d\,\left\|T\right\|_{\rm HS}$ and let $J$ increase. The absolute sum inequality is homogeneous in $b$.

Apply this last inequality to differences of two slices, of degree at most $2n$. If $a_j(z)$ are the vector Taylor coefficients of $H$, the map

$$
D(z)=C_m\sqrt n\,(a_0(z),(\sqrt j\,a_j(z))_{j\ge1})
$$

 therefore meets [(18.5.9)](#equation-changing-local-solutions-the-pointwise-bound-stays-fixed) with $R\le C_m' n$. It is holomorphic by finite-coordinate testing and local boundedness in the Hilbert norm. This proves [(18.5.16)](#equation-changing-local-solutions-a-bound-independent-of-the-poles). $\square$

<a id="subsection-changing-local-solutions-the-part-of-a-box-where-a-row-is-small"></a>

### (xvi) The part of a box where a row is small

Let $b$ be a disk row of length $q\ge1$ with ${\left\|b\right\|_{\infty}}\le1$. Put

$$
\mathcal K_\tau(b)={\mathcal C(d^{-1}\mathbf{1}_{\{|b|<\tau\}})}
                             \qquad(0<\tau<1).
$$

 This counts the mean radial length, measured with $dr/(1-r)$ near the circle, within a testing box. Take an arbitrary bidisk row $F$ of length $m$ with ${\left\|F\right\|_{\infty}}\le1$.

<a id="theorem-the-part-of-a-box-where-a-row-is-small"></a>

#### Theorem 18.5.4.

 If $|(b(z),F)|\ge\delta>0$ and $\mathcal K_\tau(b)<\infty$, then

<a id="equation-changing-local-solutions-the-part-of-a-box-where"></a>

$$
\boxed{\quad
             {\mathfrak m}((b,F))\le C(1+\mathcal K_\tau(b))^\alpha .
                    \quad}
\tag{18.5.17}
$$

 Here $C$ and $0<\alpha<1$ depend on $q,m,\delta,\tau$ alone.

**Proof.** There is always a smooth solution $a_0$ of uniformly bounded size, holomorphic in $w$, with $|{\partial_{\bar z}} a_0|\le C/d(z)$. To see this, write ${\mathcal F}=(b,F)$ and solve at each center $z$ in the $w$ disk using Carleson's theorem [[11]](../references.md#ref-carleson-corona). The same column works up to error $1/8$ on a neighborhood of the center by Cauchy's estimate. Take a countable subcover and at each $v$ use the first available column $c_v$. This gives measurable dependence on $v$.

Average $c_v$ against a nonnegative smooth probability kernel in $v$ of radius $s(1-|z|^2)$ centered at $z$. For small fixed $s$ the change of ${\mathcal F}$ costs at most another $1/8$ in the pairing. Divide the average by its pairing with ${\mathcal F}$ to obtain $a_0$. Differentiating the kernel proves the derivative estimate.

<a id="subsection-changing-local-solutions-using-the-prescribed-entries"></a>

### (xvii) Using the prescribed entries

Apply [(18.5.10)](#equation-changing-local-solutions-the-pointwise-bound-stays-fixed-2) in $z$ with $U=D=b$, $R=1$ and tolerance $\tau/8$. For any support on which $|b|\ge\tau/2$ everywhere, fix a value $b_0$ there. Use the column $b_0^*/(b b_0^*)$ in those entries, zero elsewhere, as in the local lemma. It is bounded and holomorphic near the support. On the remaining supports use $a_0$. Every such support lies in $\{|b|<\tau\}$ by its oscillation. Average with the partition to obtain $a$ with

$$
{\mathcal F} a=1,\qquad |{\partial_{\bar z}} a|
         \le C\left(\sigma_*+d^{-1}\mathbf{1}_{\{|b|<\tau\}}\right).
$$

 The first density satisfies [(18.5.2)](#equation-changing-local-solutions-the-bounded-correction-used-on-each) with a uniform bound. [Theorem 18.5.1](#theorem-variation-in-the-first-variable) now proves [(18.5.17)](#equation-changing-local-solutions-the-part-of-a-box-where). $\square$

**Finite zero sets.** For a finite Blaschke product $b$ of degree $D$ we have $\mathcal K_{1/2}(b)\le C(1+\log(1+D))$. Here is a direct estimate. For a zero $a$ of $b$ put $h_a(z)=((1-|z|^2)/|1-\bar a z|)^{1/2}$. The identity for one Blaschke factor and the product inequality give $1-|b|^2\le 2\sqrt2\sum_a h_a$, counting multiplicity. For $r=1-t$ and an arc $I$ of length $s\ge t$,

$$
\int_I h_a(r\zeta)\,dm(\zeta)\le C\sqrt{st}.
$$

 Indeed for $r|a|>1/2$ integrate the inverse square root of angular distance to $a/|a|$ times $C\sqrt t$. For $r|a|\le1/2$ the estimate is immediate. Thus the desired box bound follows by integration of $\min(s,C D\sqrt{st})\,dt/t$ from zero to $s$. This recovers the power saving in the logarithm of the degree.

For $b=z^D$ the order of $\mathcal K_{1/2}$ is $1+\log D$, using the full circle in the lower bound. This concerns the area quantity alone.

<a id="subsection-changing-local-solutions-compact-convergence-to-zero-after-a-change-of-coordinates"></a>

### (xviii) Compact convergence to zero after a change of coordinates

Take a nonempty family $\mathcal B$ of disk rows $b$ of fixed finite length $q$, bounded by one. Let $\phi_a(u)=(a+u)/(1+\bar a u)$. The following conditions are equivalent.

1. Some $\tau>0$ has $\sup_{b\in\mathcal B}\mathcal K_\tau(b)<\infty$.

2. There are $0<r<1,\ c>0$ such that for every $a\in{\mathbb D},\ b\in\mathcal B$, $\max_{|u|\le r}|b(\phi_a(u))|\ge c$.

3. No sequence $b_j\circ\phi_{a_j}$ with $b_j\in\mathcal B$ tends to zero uniformly on compact subsets of ${\mathbb D}$.

Conditions 2 and 3 are equivalent by taking disks increasing to ${\mathbb D}$. We give both directions for the area condition.

**From 1 to 3.** For $0<R<1$, on $|u|\le R$ the image of the area element under $\phi_a$ satisfies

$$
\frac{dA(z)}{(1-|z|^2)}
      =\frac{(1-|a|^2)dA(u)}
                 {|1+\bar a u|^2(1-|u|^2)},\qquad z=\phi_a(u).
$$

 Use only ${\operatorname{Re}}(\bar a u)\ge0$, a half disk or more. The set maps within distance $1-|a|^2$ of $a$, since $|\phi_a(u)-a|=(1-|a|^2)|u|/|1+\bar a u|$. It therefore fits in a box with arc length at most $C(1-|a|)$, using the full disk for $|a|\le1/2$ or if the enlarged arc covers the circle. If the function $b\circ\phi_a$ has norm less than $\tau$ on that compact disk, the resulting lower bound is

$$
\mathcal K_\tau(b)\ge c_1\log(1/(1-R^2)).
$$

 Allowing $R$ to increase proves the implication.

<a id="subsection-changing-local-solutions-the-derivative-energy-needed-to-leave-a-small-value"></a>

### (xix) The derivative energy needed to leave a small value

Suppose condition 2 holds. For any $z$ with $|b(z)|<c/2$, the map $B=b\circ\phi_z$ changes by at least $c/2$ on $|u|\le r$. For $s=(1+r)/2$ this implies

$$
\int_{\phi_z(s{\mathbb D})} |b'(v)|^2\,dA(v)
                                         \ge c_2(r)c^2 .
$$

 Indeed at some point of the segment to a witnessing $u$, $|B'|\ge c/2$. Use the submean inequality on a disk of radius $s-r$ and conformal invariance of the derivative integral.

If $v\in\phi_z(s{\mathbb D})$, then $d(v)\asymp_s d(z)$ and $|v-z|\le C_s d(z)$, by the automorphism formula. Consequently, for $z\in Q_I$ all such $v$ belong to a box on a concentric enlarged arc $I'$ of length at most $C_s|I|$. For fixed $v$ the integral of $dA(z)/d(z)$ over the possible $z$'s is at most $C_s d(v)$. Fubini therefore gives

$$
\int_{Q_I\cap\{|b|<c/2\}}\frac{dA(z)}{d(z)}
          \le C(r,c)\int_{Q_{I'}} |b'(v)|^2 d(v)\,dA(v)
          \le C'(r,c)|I| .
$$

 The last inequality is [(18.5.11)](#equation-changing-local-solutions-the-pointwise-bound-stays-fixed-3) in disk coordinates with $R=1$, and the ordinary Cauchy bound on the compact inner part. This proves condition 1. $\square$

**Consequence.** Under the three equivalent conditions, [(18.5.17)](#equation-changing-local-solutions-the-part-of-a-box-where) gives a uniform estimate for every augmented row $(b,F)$ with fixed bounds and fixed length. [§18.5(xx)](#subsection-changing-local-solutions-the-other-side-contains-the-full-problem) concerns their simultaneous failure.

<a id="subsection-changing-local-solutions-the-other-side-contains-the-full-problem"></a>

### (xx) The other side contains the full problem

<a id="theorem-equivalence-on-the-complementary-region"></a>

#### Theorem 18.5.5. Equivalence on the complementary region

 If the three conditions in [§18.5(xviii)](#subsection-changing-local-solutions-compact-convergence-to-zero-after-a-change-of-coordinates) fail, then for every fixed $m\ge1,\ 0<\delta\le1$,

<a id="equation-changing-local-solutions-the-other-side-contains-the-full"></a>

$$
\boxed{\quad
   \sup_{\substack{b\in\mathcal B\\ \delta\le |F|\le1}}{\mathfrak m}((b,F))
         =\sup_{\delta\le |F|\le1}{\mathfrak m}(F) .\quad}
\tag{18.5.18}
$$

 Here $F$ ranges over holomorphic rows of length $m$ on the bidisk. In particular, on the left we require the lower bound on $F$ itself. Both sides may be infinite.

**Proof.** The upper bound follows by ignoring $b$. Fix $F$ on the right and choose $b_j,a_j$ as in the negation of condition 3. Use the test rows

$$
(b_j(z),\ F(\phi_{a_j}^{-1}(z),w)).
$$

 Composition with $(\phi_{a_j}(u),w)$ in a solution gives a solution for $(b_j(\phi_{a_j}(u)),F(u,w))$ of the same norm. If the left supremum is finite, take solutions within $1/j$ of it or better. Extract a locally uniformly converging subsequence by Montel's theorem. The first row block goes to zero, so the remaining column solves $FG=1$, with norm at most that supremum. This proves [(18.5.18)](#equation-changing-local-solutions-the-other-side-contains-the-full). $\square$

Equivalently, for every fixed $F$ one has the individual limit formula

$$
\lim_{j\to\infty}{\mathfrak m}((b_j\circ\phi_{a_j},F))={\mathfrak m}(F).
$$

 For the lower limit repeat the proof on a subsequence realizing it if finite. The reverse bound always holds.

When there is a single prescribed row one can remove the assumption of a common bound for the solutions. The following proof keeps the single row fixed throughout. It uses only one coordinate in the packing from [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

<a id="subsection-changing-local-solutions-one-disk-row-held-fixed"></a>

### (xxi) One disk row held fixed

Let $b$ be one fixed disk row for which $b\circ\phi_{a_j}\to0$ locally uniformly. For each fixed $m$, solvability of $(b,F)$ for every bounded holomorphic $m$-entry $F$ with $\inf|F|>0$ is equivalent to the full qualitative assertion for that $m$.

The case $b=0$ is immediate. Otherwise the centers must escape every compact subset, since an interior subsequential limit would make $b$ identically zero. Pass to $a_j\to\zeta\in{\mathbb T}$ and put $v(z)=(1-\bar\zeta z)/(1+\bar\zeta z)$. The numbers $|v(a_j)|$ tend to zero. Pass to a subsequence so there are strictly decreasing $d_j>0$, $d_0=1$, with

$$
d_j/|v(a_j)|\to0,\qquad |v(a_j)|/d_{j-1}\to0.
$$

 For example arrange successive ratios of the moduli tending to zero and use consecutive geometric means. Set

$$
Y_j=\frac{v}{v+d_j}-\frac{v}{v+d_{j-1}},\qquad
            \Psi(z)=\sum_{j\ge1}Y_j(z)^2\phi_{a_j}^{-1}(z).
$$

 Since ${\operatorname{Re}}(1/Y_j)\ge1$ by expanding the reciprocal and using ${\operatorname{Re}} v>0$, we have $|Y_j|^2\le{\operatorname{Re}} Y_j$. Telescoping gives $\sum|Y_j|^2\le1$, locally uniform tails, and $\Psi$ maps into ${\mathbb D}$. Moreover $Y_j(a_j)\to1$, so $Y_j\circ\phi_{a_j}\to1$ locally uniformly by the maximum principle and normal families. The other weights have total modulus tending to zero there. Thus

$$
\Psi\circ\phi_{a_j}\longrightarrow{\rm id}.
$$

 For a given original $F$, solve just the single row $(b(z),F(\Psi(z),w))$ and use this same bounded column in the limit argument in [§18.5(xx)](#subsection-changing-local-solutions-the-other-side-contains-the-full-problem). It yields a bounded solution for $F$. The converse follows by ignoring $b$. $\square$

<a id="subsection-changing-local-solutions-how-the-tests-differ"></a>

### (xxii) How the tests differ

**An infinite product on the bounded side.** Take $a_j=1-2^{-j}$, $j\ge1$, as simple zeros of a Blaschke product $b$. For any $z$ put $v=1-|z|$, $u_j=1-a_j$. The individual factors $b_j$ satisfy

$$
1-|b_j(z)|^2\le 4\min(v/u_j,u_j/v).
$$

 Their sum of deficits is bounded by a fixed constant by geometric summation. For any center $z$, one can find a point $x$ within a fixed pseudohyperbolic distance less than one of $z$ with every $|b_j(x)|\ge1/8$. Indeed if $|z-a_j|/|1-a_j z|\ge1/8$ for all $j$, use $x=z$. Otherwise use the point $x=\phi_{a_j}(i/4)$. Its pseudohyperbolic distance to every real point is at least $1/4$, by invariance and the formula at $i/4$. The distance to $z$ is uniformly bounded away from one by the triangle inequality in the hyperbolic metric. At $x$, $-\log|b_j(x)|\le C(1-|b_j(x)|^2)$, so $|b(x)|\ge c>0$. This proves condition 2 in [§18.5(xviii)](#subsection-changing-local-solutions-compact-convergence-to-zero-after-a-change-of-coordinates).

**On the other side.** Repeating the zero at $a_j$ with multiplicity $j$ still defines a Blaschke product. Its composition with $\phi_{a_j}$ has modulus at most $|u|^j$ at $u$, so the qualitative reduction applies. The generator $S(z)=\exp(-(1+z)/(1-z))$ of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) has the same property of convergence to zero since, for real $a\uparrow1$, the substitution $\phi_a$ multiplies the half-plane coordinate by $(1+a)/(1-a)$.

Thus the estimate using the sublevel area cannot by itself give a uniform bound at the prescribed singular generator. For the full bidisk problem a further estimate is still needed, either for that generator or for one of the other tests in the second class.

<a id="section-reflection-and-smooth-inverse-columns"></a>

## 18.6. Reflection and smooth inverse columns

Reflection and scale selection give smooth inverses with radial derivative control. The examples show which estimates can fail if the common row is dropped or if one tries to control all inverse fibers by smooth pointwise choices. The endpoint hypotheses for improved exponents are indicated separately.

<a id="proposition-a-local-reflection-formula-on-the-whole-disk"></a>

### Proposition 18.6.1. A local reflection formula on the whole disk (conditional)

Assume $s=S_z\le1$ and failure for fixed $m,\delta$. Combine the norming measures of [Proposition 39.1.1](localization-and-domination.md#proposition-a-norming-hankel-operator-and-simultaneous-cuts), the maximal estimate [(36.1.7)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all), and the transpose construction of [Proposition 24.4.1](ordered-paths-and-singular-tests.md#proposition-reflected-complexes-and-the-order-of-the-two-frequency-distributions). The latter used relative weights to get a boundary coisometry. Here the unweighted minimax choice suffices, including infinite wandering spaces. The cumulative equality in [(39.1.5)](localization-and-domination.md#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-uniform-operator-estimate-at-equality-3) is already known. The improvement below is a simultaneous pointwise comparison in the disk with an $L^2$ maximal error.

<a id="part-a-local-reflection-formula-on-the-a-norming-pair"></a>

#### (i) A norming pair

Use a failing sequence of parent rows $F$, writing the reciprocal of each algebra inverse norm as $\lambda\to0$. Take $Fg=\lambda,\ \|g\|_\infty\le1+o(1)$ with the regular norming probabilities $\sigma$ in [(39.1.1)](localization-and-domination.md#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-choice-of-tests-for-any). Fix one coordinate $p=z$ or $w$, work in the Wold model of $\mathcal H_\sigma$ and write $X\in H^2(E)$ for the function $1$. Write $A=A_F$, $\mathcal G=A_g$ and $a_0=A_a$ for scalar bidisk multipliers $a$, with $a_0$ acting diagonally on columns where appropriate. Then

<a id="equation-a-local-reflection-formula-on-the-whole-a-norming-pair"></a>

$$
\|X\|=1,\quad \|M_A^* X\|=o(1),\quad
       \|\mathcal G X\|\to1,\quad
       \|P_{\ker M_A}\mathcal G X\|\to0 .
\tag{18.6.1}
$$

 The last two claims follow by minimization on the affine Hilbert solution set and Pythagoras. For the second claim use [(39.1.2)](localization-and-domination.md#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-choice-of-tests-for-any-2), or the operator $D=P_{(\ker M_A)^\perp}M_{\mathcal G}$. It satisfies $\|D^*D X-X\|\to0$ and $\|D M_{(F_i)_0}\|\le\lambda$. Taking adjoints and summing over the fixed number of entries gives [(18.6.1)](#equation-a-local-reflection-formula-on-the-whole-a-norming-pair).

Let $B\in H^\infty(\mathcal L(E',E^m))$ be the inner multiplier whose range is $\ker M_A$, from its wandering space for the chosen shift. Denote the restricted action by $a_1$, so $a_0 B=B a_1$. It is contractive for unit ball scalar multipliers, as is its transpose in fixed orthonormal bases. These representations also respect the matrix row and column bounds used below, since both are restrictions and the scalar images commute. For transposes the bound on a row follows by first using the column bound before transposition. We have $p_i(t)=tI$ in both models.

At every interior point and almost every boundary point $\operatorname{ran} B=\ker A$. Indeed use any individual algebra inverse $R$ of $F$. The analytic projection $I-A_R A$ factors through $B$ by its inclusion in the kernel, giving the assertion pointwise. The boundary operators $A(\eta)$ have right inverses of uniformly bounded norm. The other coordinate is a contraction there and the first is $\eta I$, so apply the one-disk inverse of the frozen row using polynomial approximation and contractivity. One common full-measure set suffices by polynomial density and norm bounds. Hence for

$$
Y=\mathcal G X,\qquad M=B^*\mathcal G
       \quad\hbox{on the boundary}
$$

 we have $\|(I-BB^*)Y(\eta)\|\le C_\delta\lambda\|X(\eta)\|$. Put $Jv(\eta)=\bar\eta\,\overline{v(\eta)}$ and

$$
Z=P_+ J M X .
$$

 Since $P_+B^*Y=M_B^*Y=o(1)$ by [(18.6.1)](#equation-a-local-reflection-formula-on-the-whole-a-norming-pair),

<a id="equation-a-local-reflection-formula-on-the-whole-a-norming-pair-2"></a>

$$
JZ=M X+o_{L^2}(1),\qquad \|Z\|\to1 .
\tag{18.6.2}
$$

If $Q=F a$ for a bidisk algebra column $a$, define $C_Q$ by the analytic factorization

<a id="equation-a-local-reflection-formula-on-the-whole-a-norming-pair-3"></a>

$$
B C_Q=\mathcal G Q_0-\lambda A_a .
\tag{18.6.3}
$$

 The input on the right is in the kernel and the factor is analytic by intertwining with the shift. It depends on the chosen column, and $\|C_Q\|_\infty\le(1+o(1))\|Q\|_\infty+\lambda\|a\|_\infty$. On the circle

<a id="equation-a-local-reflection-formula-on-the-whole-a-norming-pair-4"></a>

$$
C_Q=M Q_0-\lambda B^* A_a,\qquad
             Q_1 M X=M Q_0 X+
                    O_{L^2}(\lambda\|Q\|_\infty).
\tag{18.6.4}
$$

 The latter follows by applying $B^* Q_0$ to $BB^*Y=Y+O_{L^2}(\lambda)$, using the intertwinings. Taking $Q=F_i$ shows that $Q_1 JZ=C_Q X+o_{L^2}(1)$ is asymptotically analytic. Thus $Z$ is singular for the transposed row of scalar actions, since

$$
\|M_{(F_i)_1^{\mathsf T}}^*Z\|=\|P_-( (F_i)_1 JZ)\| .
$$

 Here the negative projection is strictly negative.

<a id="part-a-local-reflection-formula-on-the-two-simultaneous-maximal-estimates"></a>

#### (ii) Two simultaneous maximal estimates

In the formulas below $\simeq$ means a pointwise norm error bounded by a function of the disk point, independent of all displayed choices, whose nontangential maximal function in any fixed aperture tends to zero in $L^2(dm)$. We can require this for every $Q=Fa$ with $\|Q\|_\infty\le2,\ \|a\|_\infty\le L_j$, for any $L_j\to\infty$ such that $\lambda L_j\to0$. For every $b\in\mathbb D$ one has

<a id="equation-a-local-reflection-formula-on-the-whole-two-simultaneous-maximal-estimates"></a>

$$
\begin{aligned}
  \overline{Q_1(b)} Z(b)&\simeq
                      \bar b\,\overline{C_Q(b)X(b)},\\
  Q_0(b)^* X(b)&\simeq
                      \bar b\, C_Q(b)^*\overline{Z(b)} .
 \end{aligned}
\tag{18.6.5}
$$

 For the first line use [(36.1.7)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) in the transposed representation on $Z$, which is valid by the preceding singularity. Indeed the proof uses only [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) transferred by the scalar action, commutation, and the row and column bounds. It replaces the left side by the Poisson mean of $J(Q_1 JZ)$. By [(18.6.2)](#equation-a-local-reflection-formula-on-the-whole-a-norming-pair-2)–[(18.6.4)](#equation-a-local-reflection-formula-on-the-whole-a-norming-pair-4) the latter can be replaced by $J(C_Q X)$, giving the formula by anti-analyticity. All boundary errors have a common $L^2$-small majorant, a constant times

$$
\|JZ-M X\|+(\lambda+\lambda L_j)\|X\|
$$

 with the norms in this display pointwise. Poisson extension of this majorant has $L^2$-small nontangential maximal norm.

For the second line take adjoints in [(18.6.3)](#equation-a-local-reflection-formula-on-the-whole-a-norming-pair-3) on the boundary and use [(18.6.2)](#equation-a-local-reflection-formula-on-the-whole-a-norming-pair-2). We get

$$
C_Q^* JZ=Q_0^* X+o_{L^2}(1)
$$

 with a common pointwise majorant as above, also including $\|(\mathcal G^*\mathcal G-I)X\|$. This term tends to zero in $L^2$ by contractivity up to $o(1)$ and [(18.6.1)](#equation-a-local-reflection-formula-on-the-whole-a-norming-pair). The term involving $I-BB^*$ is bounded by the estimate on $Y$. Take Poisson means, using anti-analyticity on the left and [(36.1.7)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) on the right. This proves [(18.6.5)](#equation-a-local-reflection-formula-on-the-whole-two-simultaneous-maximal-estimates).

<a id="part-a-local-reflection-formula-on-the-consequences-with-a-common-lift"></a>

#### (iii) Consequences with a common lift

There is a choice of analytic $C^{[b]}$ as in [(18.6.3)](#equation-a-local-reflection-formula-on-the-whole-a-norming-pair-3) for each $b$ with

<a id="equation-a-local-reflection-formula-on-the-whole-consequences-with-a-common-lift"></a>

$$
\|C^{[b]}\|_\infty\le1+o(1),\quad
 Z(b)\simeq\bar b\,\overline{C^{[b]}(b) X(b)},\qquad
 X(b)\simeq\bar b\, C^{[b]}(b)^* \overline{Z(b)}.
\tag{18.6.6}
$$

 In particular

<a id="equation-a-local-reflection-formula-on-the-whole-consequences-with-a-common-lift-2"></a>

$$
\|Z(b)\|\simeq\|X(b)\| .
\tag{18.6.7}
$$

 Indeed take [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) with slack tending to zero slowly enough that the budget is $\le L_j$. Then $Q_0(b)=Q_1(b)=I$ by divisibility by the disk automorphism in $p$. This gives [(18.6.6)](#equation-a-local-reflection-formula-on-the-whole-consequences-with-a-common-lift), and the Hardy maximal bounds for $X,Z$ give [(18.6.7)](#equation-a-local-reflection-formula-on-the-whole-consequences-with-a-common-lift-2). The lift intertwines every scalar action $C_Q a_0=a_1 C_Q$ exactly, by [(18.6.3)](#equation-a-local-reflection-formula-on-the-whole-a-norming-pair-3) and injectivity of $M_B$.

One can equally use [(18.6.6)](#equation-a-local-reflection-formula-on-the-whole-consequences-with-a-common-lift) at an arbitrary fixed number of points with the **same** lift and the same maximal error bound. In fact use the product of the corresponding disk automorphisms in place of the single automorphism. Its coefficient under the endpoint assumption is one, by [Theorem 2.7.4](duality-and-the-slice-norm.md#theorem-a-sharp-coefficient-cost). For any fixed number of factors every constant limit after recentering is unimodular, by taking subsequences of the individual automorphisms and observing that a product retaining any nonconstant factor cannot be constant. The disk reduction of [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) preserves divisibility by the product. The budget can depend on the number of points and the slack. These arguments apply also to any family of such products with all constant limits unimodular.

An explicit limit on a possible global extension follows. If bounded analytic operators $C:E\to E'$ depending on the test were to satisfy

$$
\sup_{0<r<1}
 \left\|\overline{Z(r\eta)}
           -r\eta C(r\eta)X(r\eta)\right\|_{L^2(dm(\eta))}
              \le 1-\epsilon
$$

 for some fixed $\epsilon>0$, the two terms are orthogonal in the angular integral. Sending $r$ to one contradicts [(18.6.2)](#equation-a-local-reflection-formula-on-the-whole-a-norming-pair-2). In [(18.6.6)](#equation-a-local-reflection-formula-on-the-whole-consequences-with-a-common-lift) the operator is selected after $b$; this last obstruction does not apply to those choices.

<a id="part-a-local-reflection-formula-on-the-frozen-lift-and-a-uniform-defect-of-analyticity"></a>

#### (iv) Frozen lift and a uniform defect of analyticity

At an interior $b$, one may in [(18.6.6)](#equation-a-local-reflection-formula-on-the-whole-consequences-with-a-common-lift) replace the **value** of the lift by the value constructed with any fixed-budget one-variable disk inverse $a(b,\cdot)$ of the frozen row, viewed as a column independent of $p$. Write this value as $C_*(b)$. Both choices have $Q_i(b)=I$, and their difference has norm $O_{m,\delta}(\lambda(L_j+1))$. To see this use [(18.6.3)](#equation-a-local-reflection-formula-on-the-whole-a-norming-pair-3) and a uniform lower bound for $B(b)$. The latter follows from the elementary homotopy for the row: the second Koszul map $D_2$ factors as $B L$ with uniformly bounded $L$, by isometric kernel division. At $b$ wedge with a frozen disk inverse to lift any vector of $\ker A(b)$ through $D_2(b)$ at bounded cost. The operator $B(b)$ is injective because a left inverse is obtained by factoring the above projection through $B$ and composing with $B$. Apply $L(b)$ to the bounded lift to get the lower bound.

In particular $\|C_*(b)\|\le1+o(1)$ uniformly. On each pseudohyperbolic disk of a sufficiently small fixed radius one can choose the frozen inverse holomorphically with a common bound. Use the inverse at the center divided by its pairing with the nearby row, controlled by Schwarz–Pick or a Cauchy estimate after recentering. The associated $C_*$ is holomorphic there. For example a local bounded analytic solution of $B(t)C_*(t)=\mathcal G(t)-\lambda A_{a(t)}(t)$ is obtained by the analytic left inverse of $B$ for the individual row, and the uniform lower bound controls its norm independently of that left inverse. All these choices agree within $C_{m,\delta}\lambda$ on overlaps. Gluing by a smooth partition over a fixed hyperbolic net therefore gives a smooth $\widetilde C$ with

<a id="equation-a-local-reflection-formula-on-the-whole-frozen-lift-and-a-uniform-defect"></a>

$$
\|\widetilde C\|_\infty\le1+o(1),\qquad
   (1-|b|)\|\bar\partial\widetilde C(b)\|
                              \le C_{m,\delta}\lambda .
\tag{18.6.8}
$$

 Use a net of bounded overlap with smaller disks still covering the disk, smooth cutoffs of their rescaled distances and divide by their sum. The derivative bound uses subtraction of one active lift before differentiating the partition. Pointwise estimates [(18.6.6)](#equation-a-local-reflection-formula-on-the-whole-consequences-with-a-common-lift)–[(18.6.7)](#equation-a-local-reflection-formula-on-the-whole-consequences-with-a-common-lift-2) still hold with this choice.

The uniform bound [(18.6.8)](#equation-a-local-reflection-formula-on-the-whole-frozen-lift-and-a-uniform-defect) has no summability in the radial variable. A smooth scalar function rising from zero to one linearly in a long interval of $\log(1/(1-|b|))$ can have arbitrarily small weighted derivative of this kind. An argument exploiting extra structure is required to sum the errors.

<a id="proposition-exact-smooth-inverses-with-radial-derivative-bounds"></a>

### Proposition 18.6.2. Exact smooth inverses with radial derivative bounds (conditional)

Here is a consequence of [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible). Keep the original bidisk row $F$ with $m,\delta$ fixed. Use any available transfer exponent $0<\gamma<1$. Under $S_z\le1$, any fixed $\gamma>0$ below one is available. None of the inverses here is claimed analytic in both variables.

<a id="part-exact-smooth-inverses-with-radial-derivative-statement"></a>

#### (i) Statement

For every $R\ge4$ there is a column $h(z,\cdot)$ in the one-variable disk algebra depending smoothly on $z\in\mathbb D$, continuously up to the boundary. Put

$$
t=-\log(1-|z|),\qquad L(t)=R+\min(t,(J-t)_+)
$$

 where $J\ge 4R$ is sufficiently large for the individual row. One can impose

<a id="equation-exact-smooth-inverses-with-radial-derivative-bounds-statement"></a>

$$
\begin{gathered}
     Fh=1,\qquad \sup_{|z|=1,\,|w|\le1}|h|\le C,\\
     \sup_{|w|\le1}|h(z,w)|\le C L(t)^\gamma,\\
     (1-|z|)\sup_{|w|\le1}|\bar\partial_z h(z,w)|
        \le C L(t)^{\gamma-1}\mathbf1_{\{t\le J\}} .
 \end{gathered}
\tag{18.6.9}
$$

 In particular the supremum of the scaled derivative tends to zero as $R\to\infty$, uniformly in the row. If $q(1-\gamma)>1$, then

<a id="equation-exact-smooth-inverses-with-radial-derivative-bounds-statement-2"></a>

$$
\left(\int_0^1\left[(1-r)
          \sup_{|\zeta|=1,\,|w|\le1}|\bar\partial_z h(r\zeta,w)|
                 \right]^q\frac{dr}{1-r}\right)^{1/q}
                     \le C_q R^{\gamma-1+1/q}.
\tag{18.6.10}
$$

 The supremum is **inside** the radial integral. In particular every fixed $q>1$ is allowed under the non-strict endpoint by first choosing $\gamma<1-1/q$. One also has the same $L^\infty$ scaled estimate for the sum of absolute values of the partition derivative terms used below. The constants depend on the transfer bounds and the displayed parameters, not on $F,R,J$.

<a id="part-exact-smooth-inverses-with-radial-derivative-holomorphic-annular-choices"></a>

#### (ii) Holomorphic annular choices

For every interval $[a,b]$, $0\le a<b<\infty$, the region $a\le t\le b$ admits a holomorphic inverse of cost $C(1+b-a)^\gamma$. More precisely there is a fixed small threshold, say $a=2$, below which we use $n=0$. For $a\ge2$ take $n=\lfloor e^a\rfloor$. Let $D=\lceil A e^b\rceil$ for a fixed sufficiently large constant $A\ge4$. With fixed slack in [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) use

<a id="equation-exact-smooth-inverses-with-radial-derivative-bounds-holomorphic-annular-choices"></a>

$$
F G+z^D H=z^n,\qquad h_{a,b}=
                    \frac{z^{-n}G}{1-z^{D-n}H}.
\tag{18.6.11}
$$

 The denominator has modulus at least $1/2$ even on the whole closed disk of radius $1-e^{-b}$, since $(D-n)e^{-b}\ge A-1$. The factor $z^{-n}$ is bounded by an absolute constant on the given annulus for $n>0$. The logarithm of $1+D/(n+1)$ is bounded by $C(1+b-a)$. The choices are holomorphic on a neighborhood of the annulus in $z$ with values in the $w$-disk algebra. The only possible pole in the smaller disk is at zero of order at most $n$.

The final region $t\ge a$ has a choice of cost $C$ whenever $a$ is sufficiently large for the particular row. Indeed [(24.1.1)](ordered-paths-and-singular-tests.md#equation-uniform-division-along-chains-of-powers-a-finite-chain-for-one-row), [Proposition 24.1.1(i)](ordered-paths-and-singular-tests.md#part-uniform-division-along-chains-of-powers-a-finite-chain-for-one-row) gives $F G=z^n$ with cost bounded by a fixed disk constant for all sufficiently large $n$. Use $z^{-n}G$ with $n=\lfloor e^a\rfloor$. This is continuous at the circle.

<a id="part-exact-smooth-inverses-with-radial-derivative-patching"></a>

#### (iii) Patching

Take $J$ large enough that the final choice is valid from $a=J-R$. On the half line in $t$ choose a smooth partition with bounded overlap and support lengths at most $C L(t)$ on the finite part. Use the final lift on the last support, which starts no earlier than $J-R$, with its coefficient identically one on $t\ge J$. Choose the first coefficient identically one near zero and arrange $\sum|\theta_i'|\le C/L(t)$.

For explicit construction use equally spaced points of step $1/10$ in $s(t)=\int_0^t L(v)^{-1}\,dv$. The preimages of intervals within $1/5$ of a point have lengths comparable to $L$ there, since $L$ is 1-Lipschitz. Equivalently $\log L(t(s))$ is 1-Lipschitz. Choose smooth bumps in the original $t$ coordinate at these preimages, equal to one within step $1/20$ and vanishing outside step $1/12$. Only the first is needed near zero. On the last portion multiply the normalized finite-part partition by a cutoff equal to one through $J-3R/4$, zero from $J-R/4$, and give the complement to the final lift. This also avoids any smoothness requirement on $L$ at its corners. Discard bumps outside the half line or past the cutoff. Use the containing interval of each remaining support in [(18.6.11)](#equation-exact-smooth-inverses-with-radial-derivative-bounds-holomorphic-annular-choices). Its cost is at most $C L(t)^\gamma$ there. The partition sum of these lifts and the final lift solves the equation exactly. Only the cutoffs are differentiated by $\bar\partial_z$, and $|\bar\partial_z t|=1/(2(1-|z|))$ away from zero. Near zero the first lift is holomorphic. This proves [(18.6.9)](#equation-exact-smooth-inverses-with-radial-derivative-bounds-statement). Integrating $2\int_0^\infty (R+v)^{-q(1-\gamma)}dv$ proves [(18.6.10)](#equation-exact-smooth-inverses-with-radial-derivative-bounds-statement-2).

<a id="part-exact-smooth-inverses-with-radial-derivative-relation-to-the-norming-hankel-symbol"></a>

#### (iv) Relation to the norming Hankel symbol

Use the norming notation of [Proposition 18.6.1](#proposition-a-local-reflection-formula-on-the-whole-disk). For the $z$-model let $W(z)$ denote the other coordinate symbol and use $H(z)=h(z,W(z))$ in the column functional calculus. This is smooth in the disk in operator norm and

$$
A H=I,\qquad
       \|\bar\partial H(z)\|\le
           \sup_{|w|\le1}|\bar\partial_z h(z,w)|.
$$

 Indeed each annular holomorphic choice in [(18.6.11)](#equation-exact-smooth-inverses-with-radial-derivative-bounds-holomorphic-annular-choices) evaluates to an analytic operator by polynomial approximation on compact substrips. The smooth coefficients depend only on the first variable. Equivalently this follows by the explicit analytic numerators and the bounded inverse of the denominator there. On the boundary these are the usual multiplier symbols of the final lift, times a negative power. Work with the bounded analytic left inverse of $B$ for the individual row as in [Proposition 18.6.1(i)](#part-a-local-reflection-formula-on-the-a-norming-pair). Define $C$ by

$$
B C=\mathcal G-\lambda H .
$$

 This equation determines a unique smooth operator on the disk. The uniform lower bound on $B$ in [Proposition 18.6.1](#proposition-a-local-reflection-formula-on-the-whole-disk) gives

<a id="equation-exact-smooth-inverses-with-radial-derivative-bounds-relation-to-the-norming-hankel-symbol"></a>

$$
\|C(z)\|\le C_0(1+\lambda L(t)^\gamma),\quad
 (1-|z|)\|\bar\partial C(z)\|\le
           C_0\lambda L(t)^{\gamma-1}\mathbf1_{\{t\le J\}} .
\tag{18.6.12}
$$

 Its boundary values differ from $M=B^*\mathcal G$ by at most $C\lambda$ in essential supremum norm, since $B$ is boundary isometric. At the two ends the lifts are holomorphic in $z$.

Even if [(18.6.10)](#equation-exact-smooth-inverses-with-radial-derivative-bounds-statement-2) holds at $q=2$, the unweighted radial integral of $\|\bar\partial C\|$ need not be small by this estimate. The norm bound in the middle can depend on $J$. For comparison, a scalar smooth extension of $\bar\zeta$ can be zero on $t\le a$, equal to $1/z$ on $t\ge2a$, and interpolated by a smooth cutoff of $t/a$ between these regions. Its left side in [(18.6.10)](#equation-exact-smooth-inverses-with-radial-derivative-bounds-statement-2) tends to zero for each $q>1$ while its boundary function has distance one to bounded holomorphic functions. That example does not satisfy the corona identities. It rules out using the small derivative norm in isolation.

<a id="part-exact-smooth-inverses-with-radial-derivative-a-quantitative-converse-at-exponent-one"></a>

#### (v) A quantitative converse at exponent one

This part does not assume a non-strict endpoint. For each fixed row let $K=K(F)$ be its optimal uniform inverse norm. For any smooth disk-algebra-valued exact inverse $h$ as above continuous to the boundary, define

$$
b=\sup_{\mathbb T\times\overline{\mathbb D}}|h|,\qquad
 \mu_h(dz)=\sup_{|w|\le1}|\bar\partial_z h(z,w)|\,dA(z)
$$

 where $dA$ is normalized area. Write $c_h$ for the least constant in $\int|v|^2d\mu_h\le c_h\|v\|_{H^2}^2$. Then

<a id="equation-exact-smooth-inverses-with-radial-derivative-bounds-a-quantitative-converse-at-exponent-one"></a>

$$
\boxed{\quad K(F)\le C_{m,\delta}(b+c_h)
          \le C'_{m,\delta}
                 \left(b+\int_0^1\sup_{\zeta,w}
                       |\bar\partial_z h(r\zeta,w)|\,dr\right).\quad}
\tag{18.6.13}
$$

 The infimum of the last parenthesis is at most $K(F)$ using exact algebra inverses. Thus the radial $L^1$ bound together with a boundary bound is equivalent up to constants to the full cost. No pointwise hyperbolic derivative bound is required for this implication.

Here are the details using just the unweighted norming construction. Fix $F$ and $\lambda=1/K(F)$, and take norming measures with the slack in [(39.1.1)](localization-and-domination.md#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-choice-of-tests-for-any) tending to zero at this **fixed** $F$. Use the definitions in [Proposition 18.6.1](#proposition-a-local-reflection-formula-on-the-whole-disk). Although $\lambda$ stays fixed, $Y=\mathcal G X$ still has norm $1+o(1)$ and $M_B^*Y=o(1)$. The estimate on the boundary kernel projection now reads

$$
\|JZ-M X\|_2=o(1),\qquad
              \|M X\|_2^2\ge 1-C_\delta^2\lambda^2-o(1).
$$

 Also $\|Z\|\le1+o(1)$. If $\lambda\ge1/(2C_\delta)$ use $b\ge1$. Otherwise construct $C$ as in [Proposition 18.6.2(iv)](#part-exact-smooth-inverses-with-radial-derivative-relation-to-the-norming-hankel-symbol) for the given $h$. The smooth operator calculus follows locally by approximating $h$ and its first derivatives in the second variable by their Fejér means on compact subdisks of the first variable. The $\bar\partial$ derivative of their evaluations converges to the evaluation of $\bar\partial_z h$. Alternatively the map $u\mapsto u(W(z))$ is locally norm-holomorphic as a map on the disk algebra by the uniform bound and Cauchy estimates, first on polynomials. Thus

$$
\|\bar\partial C(z)\|\le
                       C_{m,\delta}\lambda\sup_w|\bar\partial_z h(z,w)|.
$$

 For the individual data $C$ is bounded. It has radial strong operator boundary values: the analytic operator symbols do on a common full-measure set by the vector Hardy theorem on a countable dense set, and $h$ is uniformly continuous with values in the disk algebra. The analytic left inverse of $B$ for the individual data supplies the same conclusion for $C$.

Apply the Cauchy–Green formula at zero to $z Z(z)^{\mathsf T} C(z) X(z)$ on growing circles. The radial limit of the mean is the boundary pairing $\langle C X,JZ\rangle$. This passage follows by Hardy convergence of $X,Z$, the individual bound on $C$, and dominated convergence on their fixed boundary values. The absolute value of the pairing is bounded by

$$
\int_{\mathbb D}|Z(z)^{\mathsf T}(\bar\partial C(z))X(z)|dA(z)
           \le C_{m,\delta}\lambda c_h\|Z\|\,\|X\| .
$$

 Use coordinatewise scalar embedding and Cauchy–Schwarz. If $c_h=\infty$ there is nothing to prove. On the boundary $C=M-\lambda B^* H$, whence the same pairing has modulus at least $1-C_\delta^2\lambda^2-\lambda b(1+o(1))-o(1)$. This proves the first inequality of [(18.6.13)](#equation-exact-smooth-inverses-with-radial-derivative-bounds-a-quantitative-converse-at-exponent-one) by letting the norming slack vanish. The second follows by integrating circular $H^2$ means. The numerical factors from normalized area are absorbed in $C'_{m,\delta}$.

The proof supplies a more specific inequality for every norming model, with $W$ its second coordinate. For small $\lambda$,

<a id="equation-exact-smooth-inverses-with-radial-derivative-bounds-a-quantitative-converse-at-exponent-one-2"></a>

$$
\begin{aligned}
 1-C_\delta^2\lambda^2-o(1)
 &\le \lambda b(1+o(1)) \\
 &\quad+\lambda\int_{\mathbb D}
  |Z(z)^{\mathsf T}B(z)^\dagger
        (\bar\partial_z h)(z,W(z)) X(z)|\,dA(z) .
 \end{aligned}
\tag{18.6.14}
$$

 Here $B^\dagger=(B^*B)^{-1}B^*$. This follows by differentiating $BC=\mathcal G-\lambda H$, so the inverse acts only on the kernel. No boundedness of a uniform **analytic** left inverse of $B$ enters [(18.6.14)](#equation-exact-smooth-inverses-with-radial-derivative-bounds-a-quantitative-converse-at-exponent-one-2). The lower bound is simultaneous in the choice of $h$ at the stated cost and slack, so one may design $h$ for the particular two testing vectors. For instance the integral also dominates $K(F)-O(b+\lambda)$ up to the norming slack after dividing by $\lambda$. A signed version is available by taking the absolute value only after integration. The uniform bound in [(18.6.10)](#equation-exact-smooth-inverses-with-radial-derivative-bounds-statement-2) has exponent strictly above the one in [(18.6.13)](#equation-exact-smooth-inverses-with-radial-derivative-bounds-a-quantitative-converse-at-exponent-one).

<a id="proposition-holomorphic-selection-of-a-power-at-different-angular-depths"></a>

### Proposition 18.6.3. Holomorphic selection of a power at different angular depths (conditional)

Use the closed-bidisk bounds $\delta\le|F|\le1$ for a row of length $m$ in $A=A(\mathbb D^2)$. Let $\gamma\in(0,1)$ be any exponent allowed in [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) at fixed positive slack. Under $S_z\le1$ one may take any fixed positive $\gamma<1$, changing the constant.

Use the measures, stopping arcs, leaf depth $k=k(z,w)$ and crowding ratio $Q$ of [Proposition 11.6.2](semigroup-curves-and-concentrated-measures.md#proposition-stopping-arcs-for-weighted-division-including-arbitrary-grid-masses). In the torus case assume a bounded density with respect to product Haar, with no uniform bound. In the curve case assume the second marginal is Haar. Both assumptions hold in the polynomial point reduction [(2.9.29)](duality-and-the-slice-norm.md#equation-point-coefficients-and-exact-equalities-on-a-equality-before-taking-any-budget-limit) followed by [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice) at sufficiently large $N$. For the second marginal this follows also by exact quadrature in $z$ at fixed $w$ with degree $<N+1$.

<a id="part-holomorphic-selection-of-a-power-at-the-adaptive-estimate"></a>

#### (i) The adaptive estimate

Take $b>2\gamma$ and $\epsilon>0$. Put

$$
\mathcal E_b(\ell)=\sup_{\lambda\in\mathcal P_0}
     \int(1+\ell)^b(1+\log(1+\ell))^{1+\epsilon}\,d\lambda .
$$

 For an origin probability $\nu$ in either class and any continuous nonnegative function $\ell$ on the distinguished boundary one has

<a id="equation-holomorphic-selection-of-a-power-at-different-the-adaptive-estimate"></a>

$$
\boxed{\quad
 FY=1,\quad
 \|Y\|_{L^2(\nu)}\le C_{b,\epsilon}\left[
   \mathcal E_b(\ell)^{\gamma/b}
   +\|(k-\ell)_+\|_{L^2(\nu)}+\|\log^+ Q\|_{L^2(\nu)}
                        \right].\quad}
\tag{18.6.15}
$$

 Here $Y\in\mathcal H_\nu^m$ and constants can depend on $m,\delta,\gamma,b,\epsilon$. The supremum really is over **all** origin probabilities. In particular it is not estimated by the single moment under $\nu$.

There is a useful alternative if the second marginal is Haar, even without the other moment conditions. For every nonnegative measurable $\ell(w)$, every $\epsilon>0$, one has

<a id="equation-holomorphic-selection-of-a-power-at-different-the-adaptive-estimate-2"></a>

$$
\begin{aligned}
 FY=1,\quad \|Y\|_{L^2(\nu)}\le C_\epsilon\bigg[
  &\left(\int_{\mathbb T}(1+\ell)^{2\gamma}
                   (1+\log(1+\ell))^{1+\epsilon}\,dm_1\right)^{1/2}\\
  &+\|(k-\ell(w))_+\|_{L^2(\nu)}
                   +\|\log^+Q\|_{L^2(\nu)}\bigg].
 \end{aligned}
\tag{18.6.16}
$$

 The same estimate works if $\ell$ depends on $z$ and its marginal too is Haar. The choice of direction for constructing the stopping arcs is kept fixed. For example the leaves may have one depth $k(w)$ per fiber and arbitrary depth from fiber to fiber. If $\log^+Q$ stays bounded in quadratic mean, any uniformly bounded $b$-moment of $k(w)$, with $b>2\gamma$, suffices for one budget. Under $S_z\le1$ this allows **any fixed positive** power moment. The equation is exact in the analytic closure.

<a id="part-holomorphic-selection-of-a-power-at-a-simultaneous-family-of-true-solutions"></a>

#### (ii) A simultaneous family of true solutions

Use $H_z,H_w,B,D$ and $B_j$ from [(11.6.9)](semigroup-curves-and-concentrated-measures.md#equation-stopping-arcs-for-weighted-division-including-arbitrary-a-decomposition-with-a-uniform-exponential). For $l=1,2,\ldots$, put $L=2^{l+2}$ and $R_l=\sum_{j\ge l} B_j$. Then

<a id="equation-holomorphic-selection-of-a-power-at-different-a-simultaneous-family-of-true-solutions"></a>

$$
W_l=z^L(H_w-D R_l),\qquad F W_l=z^L
\tag{18.6.17}
$$

 is in product $H^2$. It is analytic in $w$ by the formula and in $z$ by using $H_z+D(B-R_l)$, since all retained negative frequencies of $B-R_l$ have magnitude at most $2^l$. There is a uniform constant $C$ with

<a id="equation-holomorphic-selection-of-a-power-at-different-a-simultaneous-family-of-true-solutions-2"></a>

$$
\frac1{|I|}\int_I \exp(c X_k(z,w))\,dm_1(z)\le C,\qquad
 X_k=\sup_{l\ge\max(k,1)}|R_l|,\qquad |I|\ge2^{-k}
\tag{18.6.18}
$$

 for almost every $w$, all $k\ge0$.

Here are details of the maximal assertion. Use [(11.6.11)](semigroup-curves-and-concentrated-measures.md#equation-stopping-arcs-for-weighted-division-including-arbitrary-a-decomposition-with-a-uniform-exponential-3) with $h=1$ so the corresponding tails are just $R_j$, including $R_0$. For $l\ge k$, $R_l$ is the smooth high frequency part of $R_{k'}$, with $k'=\max(k-3,0)$: the multiplier for the removed terms is a fixed smooth low cutoff rescaled to $2^l$, on the negative frequencies. Choose a dyadic partition made by differences of nested cutoffs so this is literal, including the fixed low terms. Then $X_k\le C(|R_{k'}|+\mathcal M_z R_{k'})$. The average of $|R_{k'}|$ on every arc of length at least $2^{-k}$ is bounded by [(11.6.11)](semigroup-curves-and-concentrated-measures.md#equation-stopping-arcs-for-weighted-division-including-arbitrary-a-decomposition-with-a-uniform-exponential-3), since at most three bounded bands separate $k'$ from $k$. For $z\in I$, averages in the maximal operator on arcs of length $\ge |I|$ are therefore bounded. The shorter ones use only $3I$. For each $q\ge2$, the $L^q$ maximal bound has an absolute constant independent of $q$, by the $L^2$ bound and $L^\infty$ contraction. Thus [(11.6.11)](semigroup-curves-and-concentrated-measures.md#equation-stopping-arcs-for-weighted-division-including-arbitrary-a-decomposition-with-a-uniform-exponential-3) on $3I$, adding at most three bounded bands if needed, gives $\|X_k\|_{L^q(I,dm_1/|I|)}\le Cq$. Expanding the exponential or using integer moments proves [(18.6.18)](#equation-holomorphic-selection-of-a-power-at-different-a-simultaneous-family-of-true-solutions-2).

On the curve use the cutoff $T$ through $M=N+1$ as in [Proposition 11.6.2(iii)](semigroup-curves-and-concentrated-measures.md#part-stopping-arcs-for-weighted-division-including-proof-of). Replace $W_l$ by the restriction of $TW_l$ plus the disk inverse times the restriction of $z^L-F(TW_l)$. For each $l$ this is a legitimate semigroup solution. Indeed [(18.6.18)](#equation-holomorphic-selection-of-a-power-at-different-a-simultaneous-family-of-true-solutions-2) at zero gives uniform $H_z^2$ bounds for almost every $w$, so $TW_l$ is a polynomial in $z$ with bounded analytic coefficients in $w$. The correction before restriction is bounded analytic and divisible by $z^{M+1}$ by [(18.6.17)](#equation-holomorphic-selection-of-a-power-at-different-a-simultaneous-family-of-true-solutions). Substitution into the disk gives the required order past the conductor. The resulting bounded analytic disk column lies in the analytic closure on the grid. For instance the pullback measure has density at most $M$ with respect to Haar in $t$, by the second marginal and the $M$-point fibers, so disk radial approximation with the same semigroup support suffices. These trace identities use only countably many bounded $w$-coefficients and the second marginal. The bounds below use $X_k$ replaced on the grid by convolution with the absolute cutoff kernel, evaluated at the nodes. This version satisfies [(11.6.13)](semigroup-curves-and-concentrated-measures.md#equation-stopping-arcs-for-weighted-division-including-arbitrary-proof-of-2) by [(18.6.18)](#equation-holomorphic-selection-of-a-power-at-different-a-simultaneous-family-of-true-solutions-2). In either setting,

<a id="equation-holomorphic-selection-of-a-power-at-different-a-simultaneous-family-of-true-solutions-3"></a>

$$
\|X_{k(z,w)}\|_{L^2(\nu)}
                     \le C(1+\|\log^+ Q\|_{L^2(\nu)})
\tag{18.6.19}
$$

 by [(11.6.12)](semigroup-curves-and-concentrated-measures.md#equation-stopping-arcs-for-weighted-division-including-arbitrary-proof-of), with the grid convention when appropriate.

For each $l$ write $F G_l+z^L H_l=1$ by [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with $\|G_l\|_\infty\le C l^\gamma,\ \|H_l\|_\infty\le C$. Then $Y_l=G_l+H_l W_l$, using the corrected $W_l$ on the curve, satisfies

<a id="equation-holomorphic-selection-of-a-power-at-different-a-simultaneous-family-of-true-solutions-4"></a>

$$
FY_l=1,\qquad
 |Y_l(z,w)|\le C\big(l^\gamma+(k-l)_++X_k(z,w)\big).
\tag{18.6.20}
$$

 For $l<k$, sum the bounded bands of $B$ between $l$ and $k$. For $l\ge k$, use just [(18.6.18)](#equation-holomorphic-selection-of-a-power-at-different-a-simultaneous-family-of-true-solutions-2). On the curve the same inequality follows by the absolute kernel estimate with bounded mass, the uniform disk inverse, and $|z^L|=1$. All inequalities hold simultaneously off one null set.

<a id="part-holomorphic-selection-of-a-power-at-an-analytic-partition-with-summable-absolute-values"></a>

#### (iii) An analytic partition with summable absolute values

Let $\alpha>0,\ 0<\theta<1$ with $c_0=\alpha\theta>\gamma$. Use a holomorphic $U$ of positive real part as specified below. We require boundary values with

<a id="equation-holomorphic-selection-of-a-power-at-different-an-analytic-partition-with-summable-absolute"></a>

$$
\Re U\ge(1+\ell)^\alpha(1+\log(1+\ell))^{1/\theta}.
\tag{18.6.21}
$$

 Put $V=C_0 U^\theta$, using the branch positive on positive reals. It satisfies $\Re V\ge c_\theta |V|$. Choose a fixed $C_0$ large enough that $\Re V\ge 4(1+\ell)^{c_0}(1+\log(1+\ell))$ on the boundary. For $l_i=2^i,\ i\ge0$, take

$$
A_i=\exp(-V/l_i^{c_0}),\qquad D_i=A_i-A_{i-1},
                 \qquad A_{-1}=0 .
$$

 The bounded analytic multipliers $D_i$ sum to one pointwise where $U$ is finite. Their boundary values satisfy

<a id="equation-holomorphic-selection-of-a-power-at-different-an-analytic-partition-with-summable-absolute-2"></a>

$$
\sum_i |D_i|\le C,\qquad
 \sum_i l_i^\gamma|D_i|\le C |U|^{\gamma/\alpha},\qquad
                    \sum_i(\ell-l_i)_+|D_i|\le C .
\tag{18.6.22}
$$

 For the first two estimates integrate $|V|\exp(-t\Re V)$ on successive intervals $[l_i^{-c_0},l_{i-1}^{-c_0}]$, with first upper endpoint infinite. For the second estimate include the weight $Ct^{-\gamma/c_0}$ on intervals with $i\ge1$, and use $|V|\ge1$ separately for the first term. The integral is finite because $\gamma<c_0$. For $l_i<\ell$, [(18.6.21)](#equation-holomorphic-selection-of-a-power-at-different-an-analytic-partition-with-summable-absolute) gives $|D_i|\le2(1+\ell)^{-4}$. There are at most $1+\log_2^+\ell$ such indices when $\ell>1$, proving the last estimate. In particular no count of the occupied scales is lost.

Use $Y=\sum_{i\ge0}D_iY_{l_i}$. By [(18.6.20)](#equation-holomorphic-selection-of-a-power-at-different-a-simultaneous-family-of-true-solutions-4)–[(18.6.22)](#equation-holomorphic-selection-of-a-power-at-different-an-analytic-partition-with-summable-absolute-2),

<a id="equation-holomorphic-selection-of-a-power-at-different-an-analytic-partition-with-summable-absolute-3"></a>

$$
|Y|\le C\big(|U|^{\gamma/\alpha}+(k-\ell)_++1+X_k\big) .
\tag{18.6.23}
$$

 The same majorant holds for the series of absolute norms. Whenever the right side is square integrable, the series therefore converges in the analytic closure, provided each multiplier acts there. This will hold in both constructions below. The equation $FY=1$ follows by summing the scalar identity.

<a id="part-holomorphic-selection-of-a-power-at-constructing-the-majorant"></a>

#### (iv) Constructing the majorant

For [(18.6.15)](#equation-holomorphic-selection-of-a-power-at-different-the-adaptive-estimate) set $\alpha=b$ and choose $\theta<1$ so close to one that $1/\theta\le1+\epsilon$ and $b\theta>\gamma$. For every real continuous $g$ on the torus,

$$
\inf\{\Re U(0,0): U\in A,\ \Re U\ge g\}
                =\sup_{\lambda\in\mathcal P_0}\int g\,d\lambda .
$$

 Indeed the left side is a finite sublinear functional on continuous real functions. A supporting linear functional at $g$ is positive by testing nonpositive functions and agrees with origin evaluation on real parts of algebra functions by testing both signs. Its representing probability belongs to $\mathcal P_0$. The opposite inequality follows by integration. Use this with the right side of [(18.6.21)](#equation-holomorphic-selection-of-a-power-at-different-an-analytic-partition-with-summable-absolute), normalize the imaginary constant at zero, and allow one unit slack. Then $U\in A$ has real part at least one throughout the closed bidisk, and $U(0,0)\le2\mathcal E_b(\ell)$. All multipliers are algebra functions. Since $p=2\gamma/b<1$,

$$
\int |U|^p d\nu\le\frac{\Re U(0,0)^p}{\cos(p\pi/2)}
$$

 by the sector inequality and origin representation for $U^p$. Equations [(18.6.19)](#equation-holomorphic-selection-of-a-power-at-different-a-simultaneous-family-of-true-solutions-3) and [(18.6.23)](#equation-holomorphic-selection-of-a-power-at-different-an-analytic-partition-with-summable-absolute-3) prove [(18.6.15)](#equation-holomorphic-selection-of-a-power-at-different-the-adaptive-estimate).

For [(18.6.16)](#equation-holomorphic-selection-of-a-power-at-different-the-adaptive-estimate-2) take $\alpha<2\gamma,\ \theta<1$ sufficiently close to $2\gamma$ and to one respectively that $\alpha\theta>\gamma,\ 2\gamma/(\alpha\theta)\le1+\epsilon$. Let $U$ be the disk Herglotz integral in $w$ of the right side of [(18.6.21)](#equation-holomorphic-selection-of-a-power-at-different-an-analytic-partition-with-summable-absolute). With $p=2\gamma/\alpha>1$, its boundary values satisfy

$$
\int |U|^p dm_1\le C_p
            \int (1+\ell)^{2\gamma}
                  (1+\log(1+\ell))^{2\gamma/(\alpha\theta)}dm_1
$$

 by the $L^p$ bound for harmonic conjugation. We may assume the last integral finite. The real part agrees with [(18.6.21)](#equation-holomorphic-selection-of-a-power-at-different-an-analytic-partition-with-summable-absolute) almost everywhere. Each $D_i$ acts by multiplication on the analytic closure, since its disk dilations are uniformly bounded and converge almost everywhere for Haar in $w$, hence also for $\nu$. Use dominated convergence on any fixed vector. The argument for $z$ uses its own Haar marginal in this step. Now [(18.6.19)](#equation-holomorphic-selection-of-a-power-at-different-a-simultaneous-family-of-true-solutions-3), [(18.6.23)](#equation-holomorphic-selection-of-a-power-at-different-an-analytic-partition-with-summable-absolute-3) prove [(18.6.16)](#equation-holomorphic-selection-of-a-power-at-different-the-adaptive-estimate-2).

The strict distinction between the two moment exponents in the analytic majorant arguments is needed. Representation at the origin controls powers strictly below one of a positive real part function. The one-variable $L^p$ conjugation bound was used only strictly above one.

These are conditional-on-scale estimates, with hypotheses on the data of the test. For measures requiring large depths on a large part of both marginals they can still be unbounded. They do not settle the unrestricted approximation or either strictness problem.

<a id="proposition-scalar-filters-without-a-common-parent-row"></a>

### Proposition 18.6.4. Scalar filters without a common parent row

A comparison example for [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center)–[(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2). No failure hypothesis. All errors below tend to zero as the integer $n\to\infty$.

<a id="part-scalar-filters-without-a-common-parent-what-can-hold-simultaneously"></a>

#### (i) What can hold simultaneously

There are strictly positive trigonometric polynomial densities on the torus, giving probabilities $\mu$, with the following properties for each of $p=z,w,zw$ on the **same** probability. The marginal of $p$ is Haar. Use the pure Wold model for $M_p$, let $X$ represent 1, write $d_b=\|X(b)\|^2$, and use $d\mu_b=P_b(p)\,d\mu$. Then $d_b$ depends only on $|b|$, $d_0=o(1)$, $d_\zeta=1$ everywhere on the circle. For each $b\in\mathbb D$ there is a scalar $Q_b$ in the bidisk algebra, and a scalar $E_b$ on the torus, with

<a id="equation-scalar-filters-without-a-common-parent-row-what-can-hold-simultaneously"></a>

$$
\begin{aligned}
   &1-Q_b\in(p-b)A,\qquad
             \|Q_b-1/2\|_\infty\le1/2+o(1),\\
   &\operatorname*{ess\,sup}_\zeta
          \mathbb E_\mu(|E_b|^2\mid p=\zeta)=o(1),\qquad
             \int (Q_b-E_b)g\,d\mu=0\quad(g\in A).
 \end{aligned}
\tag{18.6.24}
$$

 Here $A=A(\mathbb D^2)$. The first norm bound can even be replaced by $\sup\operatorname{dist}(Q_b,[0,1])=o(1)$. **All** conclusions in [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2) hold with these filters and centers, including the estimate for every multiplier in the unit ball. The errors are uniform in the center, and the total rise of $d_b$ is $1-o(1)$.

There is no assertion of a common $F$ as in [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) and columns $G_b$ giving these filters. In particular [(18.6.24)](#equation-scalar-filters-without-a-common-parent-row-what-can-hold-simultaneously) is a set of separate annihilation estimates. In [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) a single error row can be used **simultaneously** against every column. The example tests arguments which keep only [(18.6.24)](#equation-scalar-filters-without-a-common-parent-row-what-can-hold-simultaneously), the shift structure and [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2).

<a id="part-scalar-filters-without-a-common-parent-a-regular-density-with-widely-separated-frequencies"></a>

#### (ii) A regular density with widely separated frequencies

Take $n\ge 3,\ L=n^{12},\ R=n^2,\ \lambda=n^{-3}$. Write

$$
f_L(u)=1+2\sum_{l=1}^L(1-l/(L+1))u^l,\quad
  c_L=\|f_L-1\|_{L^2(\mathbb T)}\asymp\sqrt L,\quad
  h_L=(f_L-1)/c_L .
$$

 The real part of $f_L$ is nonnegative, by the Fejér kernel. On $\mathbb T$, $|h_L(u)|\le C/(\sqrt L|1-u|)$, by summation by parts. Thus

<a id="equation-scalar-filters-without-a-common-parent-row-a-regular-density-with-widely-separated"></a>

$$
\int_{|1-u|>R/L}|h_L|^2\,dm\le C/R .
\tag{18.6.25}
$$

 Choose integers $N_1\ge1,\ N_{j+1}/N_j\ge n^{40}$ and put

$$
p_j=z^{N_j}w^{(j+2)N_j},\quad
  x=\frac{1+\sum_{j=1}^n f_L(p_j)}
            {\sqrt{(1+n)^2+n c_L^2}},\qquad
                        d\mu=|x|^2\,dm_2 .
$$

 The polynomial $x$ has positive real part on the closed bidisk, so multiplication by $x$ identifies the weighted analytic space unitarily with ordinary product $H^2$. In that space the vector representing 1 is $x$. In particular if $p=z$ or $w$, the wandering space consists of functions of the other variable. At $p=zw$ it consists of the span, with closure, of monomials with at least one exponent zero.

In each case write $p_j=p^{a_j} u^{d_j}$ using respectively $u=w,z,w$. The three pairs of exponents are

$$
(N_j,(j+2)N_j),\quad ((j+2)N_j,N_j),\quad
                                      (N_j,(j+1)N_j).
$$

 The change $(z,w)\mapsto(p,u)$ preserves Haar on the torus. The $u$-frequencies $l d_j,\ 1\le l\le L$, are distinct, so at every fixed $|p|=1$ the norm of $x$ in $L^2(dm(u))$ is one. This proves all the marginal statements. The Wold function $X(b)$ is obtained by replacing $p^{l a_j}$ by $b^{l a_j}$ in this expression for $x$, because $u^{l d_j}$ is wandering. Thus $d_b$ is radial, $d_0=(1+n)^2/((1+n)^2+n c_L^2)=o(1)$, and $d_\zeta=1$. The nonconstant contribution from any fixed $j$ has squared norm at most $1/n$. In particular any one octave carries $O(1/n)$ energy by separation.

<a id="part-scalar-filters-without-a-common-parent-the-filters"></a>

#### (iii) The filters

Fix $b$, and put $t=-\log|b|$ with $t=+\infty$ at 0. Classify $j$ as low if $L a_j t\le n^{-6}$ and high if $a_j t\ge n$. By the spacing, at most one index is neither. If there are low indices let $D=1+L\max_{\rm low}a_j$, so $D t\le 2n^{-6}$. Put $v=(\bar b/|b|)^D p^D$ and set

$$
c_b(p)=\frac{v(1-\alpha |b|^D)}
                         {|b|^D(1-\alpha v)},\qquad
                                 \alpha=1-1/n .
$$

 This has value 1 at $b$, is divisible by $p^D$, and takes values in the disk of diameter $[0,1]$ up to $O(1/n)$. Indeed $(1-\alpha)v/(1-\alpha v)$ maps the closed disk onto the disk with diameter $[-(1-\alpha)/(1+\alpha),1]$ and the extra normalizing factor is $1+O(n^{-5})$. If no index is low, put $c_b=1$ and include the constant of $x$ in the error below.

For $r_0=1-1/L$ use the positive-real-part kernel $K(u)=(1+r_0 u)/(1-r_0 u)$ and put

$$
B(p,u)=\lambda\sum_{\rm high}K(p^{a_j}u^{d_j}),
     \qquad A_0(p,u)=\frac{1}{1+B(p,u)} .
$$

 The function $A_0$ has values in the disk of diameter $[0,1]$. Moreover $\|B(b,\cdot)\|_\infty\le Cn\lambda$, including $b=0$, since all high powers are at most $e^{-n}$ there.

Use the holomorphic map from [(38.8.12)](power-tests-and-norming-laws.md#equation-fractional-estimates-for-the-projection-errors-the-projections), with parameters independent of $b$, denoting it by $P$. Set

<a id="equation-scalar-filters-without-a-common-parent-row-the-filters"></a>

$$
Q_b=P(c_b(p))\,\frac{P(A_0(p,u))}{P(A_0(b,u))}.
\tag{18.6.26}
$$

 First take $P$ fixed with sufficiently small tolerance, $P(0)=0,\ P(1)=1$. For all large $n$ the formula is in the bidisk algebra and well-defined even as a function on the closed $(p,u)$ bidisk. Its denominator tends uniformly to 1, the two factors before division take values as close to $[0,1]$ as the prescribed tolerance, and it equals one at $p=b$. Divisibility follows in the $(p,u)$ algebra, hence also in the original coordinates. With low indices the result remains divisible by $p^D$. All bounds on $P$ and its derivative used at fixed tolerance are finite on a neighborhood of the value disk. Take the tolerance to zero sufficiently slowly after the fixed-tolerance estimates below.

<a id="part-scalar-filters-without-a-common-parent-the-separate-annihilators"></a>

#### (iv) The separate annihilators

For each high index, uniformly at fixed $|p|=1$,

<a id="equation-scalar-filters-without-a-common-parent-row-the-separate-annihilators"></a>

$$
\int_{\mathbb T}|A_0|^2 |h_L(p_j)|^2\,dm(u)
       \le C\left(\frac{(1+R^2)^2}{\lambda^2 L^2}
                         +\frac1R\right).
\tag{18.6.27}
$$

 In fact where $|1-p_j|\le R/L$, the Poisson kernel $\Re K(p_j)\ge c L/(1+R^2)$, so the single positive real part in the sum bounds $|A_0|$ by $C(1+R^2)/(\lambda L)$. On the complementary set use [(18.6.25)](#equation-scalar-filters-without-a-common-parent-row-a-regular-density-with-widely-separated), since $p_j$ has uniform distribution in $u$ at fixed $|p|=1$. The right side is $O(n^{-2})$. Since $P(0)=0$, [(18.6.27)](#equation-scalar-filters-without-a-common-parent-row-the-separate-annihilators) holds for $Q_b$ in place of $A_0$ with a constant depending only on the tolerance.

Let $y$ consist of the nonconstant low terms of $x$ and its constant term if the low list is nonempty. Otherwise take $y=0$. Uniformly at fixed $|p|=1$,

<a id="equation-scalar-filters-without-a-common-parent-row-the-separate-annihilators-2"></a>

$$
\|Q_b(x-y)\|_{L^2(dm(u))}=o(1).
\tag{18.6.28}
$$

 Indeed the sum of the norms of the high terms costs at most $C_P n/(\sqrt n\,n)$ by [(18.6.27)](#equation-scalar-filters-without-a-common-parent-row-the-separate-annihilators). The single possible intermediate term costs $C_P/\sqrt n$ and the constant, if included in the error, costs $C_P\sqrt{d_0}$. This permits the slow diagonal choice of the tolerance in [(18.6.26)](#equation-scalar-filters-without-a-common-parent-row-the-filters).

Put $E_b=Q_b\,\overline{(x-y)/x}$. The conditional estimate of [(18.6.24)](#equation-scalar-filters-without-a-common-parent-row-what-can-hold-simultaneously) follows from [(18.6.28)](#equation-scalar-filters-without-a-common-parent-row-the-separate-annihilators-2) and the Haar $p$-marginal. Also

$$
(Q_b-E_b)d\mu=Q_b x\bar y\,dm_2 .
$$

 When $y\ne0$, the polynomial $y$ has degree strictly below $D$ in $z$ for $p=z,zw$, or in $w$ for $p=w$. Divisibility by $p^D$ therefore proves annihilation of the original bidisk algebra, even at $p=zw$. When $y=0$ the measure vanishes. This proves [(18.6.24)](#equation-scalar-filters-without-a-common-parent-row-what-can-hold-simultaneously).

To deduce [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2), for each filter separately take the wandering row functional

$$
L_b(\zeta)v=\mathbb E_\mu[(Q_b-E_b)v\mid p=\zeta] .
$$

 It is analytic, vanishes at 0 by annihilation, and differs from $X^*A_{Q_b}$ on the circle in operator norm by $o(1)$ via conditional Cauchy–Schwarz. Conditional pairing in the Wold model follows by testing all integer powers of $p$. Use $A_{Q_b}(b)=I$ and repeat the inequalities [(36.1.4)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar)–[(36.1.6)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar-3) with this row in place of $L_Q$. Explicitly, if $a=\int Q_b\,d\mu_b,\ J=\int|Q_b|^2\,d\mu_b$, then

$$
d_b\le J\le\Re a+o(1),\quad
   a=L_b(b)X(b)+o(1),\quad
   \|L_b(b)\|\le\sqrt J+o(1).
$$

 Thus $J=d_b+o(1),\ a=d_b+o(1)$ and $\mathbb E_b\|A_{Q_b}X-X(b)\|^2=o(1)$. The interval bound gives the indicator estimate. For a unit wandering vector $v$, $\mathbb E_b\|(I-A_{Q_b})v\|^2=o(1)$ by the scalar disk bound. Commute the multiplier $A_g$ with $A_{Q_b}$ to replace $\mathbb E_b X^*A_g v$ by $L_b(b)A_g(b)v+o(1)$ for every $\|g\|_\infty\le1$. Use $\|L_b(b)-X(b)^*\|=o(1)$, by expanding the square. This completes all the asserted comparisons.

In particular, even actual scalar bidisk filters, a regular probability with both Haar marginals, and all the separate estimates [(18.6.24)](#equation-scalar-filters-without-a-common-parent-row-what-can-hold-simultaneously) allow full growth at the endpoint of the scale interval. This is no counterexample to the corona theorem.

<a id="example-a-critical-example-for-determinant-means"></a>

### Example 18.6.5. A critical example for determinant means

We show why [Proposition 34.6.1](operator-ideals-and-matrix-errors.md#proposition-a-mean-inequality-for-analytic-matrices-of-unrestricted-size) needs a restriction such as [(34.6.3)](operator-ideals-and-matrix-errors.md#equation-a-mean-inequality-for-analytic-matrices-of-analytic-data-3), even with almost nonnegative entries, analytic scalar tests, and actual moment matrices. The example is independent of the bidisk construction in [Proposition 18.6.4](#proposition-scalar-filters-without-a-common-parent-row).

<a id="part-a-critical-example-for-determinant-means-the-threshold"></a>

#### (i) The threshold $k^{-k}$

There are finite symmetric analytic matrices $H$, vectors $v$ and a nonnegative radial subharmonic scalar $g$, varying with $n\to\infty$, with these properties:

<a id="equation-a-critical-example-for-determinant-means-the-threshold"></a>

$$
\begin{aligned}
 &H(0)=0,\quad v(0)=0,\quad g(0)=0,\quad g|_{\mathbb T}=1,\\
 &D_k(z)\le k^{-k}\quad (k\ge1,\ |z|\le1),\\
 &\inf_{|\zeta|=1}D_k(\zeta)\longrightarrow k^{-k}
                        \quad\text{for every fixed }k\ge1.
 \end{aligned}
\tag{18.6.29}
$$

 Here $D_k$ is the largest modulus of any minor of order $k$. The data satisfy [(34.6.1)](operator-ideals-and-matrix-errors.md#equation-a-mean-inequality-for-analytic-matrices-of-analytic-data) with $E=1/n$, uniformly on the closed disk, and have entry bounds one. In fact they are moments on a uniform probability with $n$ atoms, of functions $q_i(z,l)$, analytic in $z$, such that $|q_i|\le1$ and $\operatorname{dist}(q_i,[0,1])\le C/n$. All nonempty finite product moments are analytic and vanish at 0. The entries are $v_i=\mathbb E q_i,\ H_{ij}=\mathbb E q_i q_j$. At each $z$ one of the $q_i$'s is within $O(1/n)$ of an indicator in supremum norm, and on the circle the chosen one is that close to **one on the whole probability space**.

Thus the conclusion [(34.6.4)](operator-ideals-and-matrix-errors.md#equation-a-mean-inequality-for-analytic-matrices-of-analytic-data-4) is false with [(34.6.3)](operator-ideals-and-matrix-errors.md#equation-a-mean-inequality-for-analytic-matrices-of-analytic-data-3) replaced by the mere uniform bound $D_k\le k^{-k}$, even with the extra structure just specified. This is a counterexample for abstract mean estimates, not for a bidisk row satisfying the corona hypothesis.

<a id="part-a-critical-example-for-determinant-means-construction"></a>

#### (ii) Construction

For $n\ge2$ put $P(u)=1-(1-u)^{1/n}$ on the closed disk with the principal branch. Its Taylor coefficients of positive order are nonnegative and sum to one, so $|P(u)|\le1$. Since $|1-u|\le2$ and $|\arg(1-u)|\le\pi/2$ off the zero, its distance to $[0,1]$ is $O(1/n)$, and $|P(u)|\le C/n$ for $|u|\le1/2$. Set $\Delta=n^{-3n}$, choose a finite $\Delta/4$-net $\Omega$ on the circle, and choose increasing positive integers $N_1,\ldots,N_n$ with $N_{j+1}/N_j\ge10/\Delta$. On the uniform labels $l=1,\ldots,n$ use indices $i=(j,\omega)$ with $1\le j\le n,\ \omega\in\Omega$, and add the identically zero test. Put

$$
a_i=P(\bar\omega z^{N_j}),\qquad
     q_i=a_i\mathbf1_{\{l\le j\}},\qquad
     g(z)=\frac1n\sum_{j=1}^n |z|^{2N_j}.
$$

 For the zero index use $j=0,\ a_i=0$. Write $j_i$ for the level in index $i$.

At $z$ take the last $j$ such that $|z|^{N_j}\ge1-\Delta/2$, or zero if there is none. In the first case choose $s$ with this level and direction within $\Delta/4$ of the phase of $z^{N_j}$, so $|a_s-1|\le\Delta^{1/n}=n^{-3}$. In the second case use the zero index. For every level $k\ge j+2$, $|z|^{N_k}\le \exp(-5)<1/2$, by the spacing, and hence all its $a_i$ are $O(1/n)$. Also the sum of $|z|^{2N_k}$ over $k\ge j+2$ is bounded by an absolute constant by geometric decay. Thus

<a id="equation-a-critical-example-for-determinant-means-construction"></a>

$$
\left|g-\frac jn\right|\le C/n,\qquad
       |v_s-g|\le C/n,\qquad |H_{is}-v_i|\le C/n\quad\text{for all }i.
\tag{18.6.30}
$$

 For the last inequality use $H_{is}=a_i a_s\min(j_i,j)/n$. The one possible intervening level $j+1$ costs at most $1/n$ in the minimum. This proves [(34.6.1)](operator-ideals-and-matrix-errors.md#equation-a-mean-inequality-for-analytic-matrices-of-analytic-data) by expanding a determinant of each fixed order, since the last row, column and corner can be replaced by index $s$ with entry errors $O(1/n)$. The same estimate works for any fixed order of higher moments with the index $s$ appended, provided the original moment is nonempty.

<a id="part-a-critical-example-for-determinant-means-computing-the-minors"></a>

#### (iii) Computing the minors

For any two lists of $k$ indices remove the factors $a_i$ from the rows and columns. The remaining matrix is the cross Gram matrix of two lists of initial interval indicators. By Cauchy–Schwarz on exterior powers its determinant is bounded by the geometric mean of the two Gram determinants. For one list sorted by level, taking successive differences gives the Gram determinant

$$
\prod_{i=1}^k (j_i-j_{i-1})/n,\quad j_0=0 ,
$$

 where the product is of the $k$ successive fractions. This is at most $k^{-k}$ by the arithmetic-geometric mean. On the circle take the same row and column list with $j_i=\lfloor in/k\rfloor$ and independently choose the net directions so $|1-a_i|\le n^{-3}$. This proves [(18.6.29)](#equation-a-critical-example-for-determinant-means-the-threshold).

In particular $B_k=k^{-k}$ is a valid majorant, with $B_0=1$. For $N>1/a$ the quantity $a\log\max_{0\le k<N} B_k/a^k$ tends to $1/e$ as $a\downarrow0$, by maximizing $x\log(1/x)$ at $x=ak$. The same lower bound after taking the test limit is forced for any valid majorants in [(34.6.2)](operator-ideals-and-matrix-errors.md#equation-a-mean-inequality-for-analytic-matrices-of-analytic-data-2) under the terminal bound $B_N\le a^N$. Indeed [(18.6.29)](#equation-a-critical-example-for-determinant-means-the-threshold) first forces $N\ge 1/a$ for each fixed $a$. Then use the boundary lower bound for the fixed $k=\lfloor 1/(ea)\rfloor$ and let the test index tend to infinity. So the proposed threshold fails precisely where the scalar submean penalty can have a nonvanishing limiting cost.

<a id="proposition-why-smooth-pointwise-inverse-fibers-cannot-give-one-more-disk"></a>

### Proposition 18.6.6. Why smooth pointwise inverse fibers cannot give one more disk lift

A negative result for a proposed proof technique. It concerns the two-list test of [§23.1(i)](trees-cuts-and-variation.md#subsection-two-tree-tests-the-exact-support-condition)–[§23.1(iv)](trees-cuts-and-variation.md#subsection-two-tree-tests-keeping-powers-affine) and the prospective use of the convex extension in [§17.2(iii)](analytic-disks-and-extensions.md#subsection-an-analytic-staircase-a-convex-constraint-on-the-remaining-list)–[§17.2(viii)](analytic-disks-and-extensions.md#subsection-an-analytic-staircase-a-bound-that-survives-shortening-the-second-list) for an **inverse** constraint. The examples here have very easy corona solutions.

<a id="part-why-smooth-pointwise-inverse-fibers-cannot-the-lifting-property"></a>

#### (i) The lifting property

Fix $0<\delta<1$ and the shell $D=\{q\in\mathbb C^{1\times2}: \delta<|q|<1\}$. The solutions of $qG=1$ form an affine complex line. In a local holomorphic chart write $G=b(q)+J_q h$, with $q b(q)=1$ and $J_q=(-q_2,q_1)^{\mathsf T}$. Changes of $h$ between charts are holomorphic translations.

Suppose a proposed rule assigns a closed allowed set $K_q$ in each solution line. Assume its boundaries form a nonempty $C^3$ real hypersurface $\mathcal M$ proper over $D$, with a defining inequality $\rho(q,h)\le0$ locally for the allowed side and $\rho_h\ne0$ at every boundary point. Proper means that over compact subsets of $D$ the boundary graph is compact. In particular the hypotheses include smooth families of closed disks of finite positive radii, with arbitrary smooth centers in the solution lines.

Consider the following weak requirement. Take a small pair of affine disks

$$
Q(t,w)=q+\epsilon w e_j+t e_i,\qquad i,j\in\{1,2\},
$$

 where $\epsilon>0$ is small, $w\in\overline{\mathbb D}$ and $t$ is in a sufficiently small open disk about zero. The whole image stays in a single chart in the shell. Given a disk algebra function $h_0(w)$ with $(Q(0,w),h_0(w))\in\mathcal M$ on $\mathbb T$, require a local holomorphic $H^\infty_w$-valued lift $h(t,\cdot)$ through $h_0$, with values in the allowed sets on the $w$ circle almost everywhere for each small complex $t$. It suffices to require this only for $h_0$'s close to a constant boundary point, with their boundary images in a single defining neighborhood.

**Claim [(8.6.17)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual).** No such rule has this lifting property, even if the radius in $t$ may depend arbitrarily on all the data. Convexity of the allowed sets is unnecessary. The condition only involves the boundary in the second variable, as for the last variable in a lexicographic list. In particular the result concerns induction that must continue *every* such choice. It does not exclude a procedure selecting a smaller set of admissible histories by a condition on entire functions.

<a id="part-why-smooth-pointwise-inverse-fibers-cannot-analytic-tangent-vectors-forced-by-saturated-columns"></a>

#### (ii) Analytic tangent vectors forced by saturated columns

At a boundary point write

<a id="equation-why-smooth-pointwise-inverse-fibers-cannot-give-analytic-tangent-vectors-forced-by-saturated"></a>

$$
P_i(q,h)=-\rho_{q_i}/\rho_h,\qquad
  X_i=\partial_{q_i}+P_i(q,h)\partial_h .
\tag{18.6.31}
$$

 These are the unique complex tangent lifts of the indicated base directions. A lift as above necessarily has

$$
\partial_t h(0,w)=P_i(Q(0,w),h_0(w))
                                      \quad\text{a.e. on }\mathbb T .
$$

 Indeed differentiate the defining inequality at its maximum zero in the two real directions in $t$. One may use a common full measure set for a countable dense set of $t$'s and the power series in $t$ with coefficients in $H^\infty$, uniformly summable on smaller disks. In particular the right side has no negative Fourier coefficient in $w$.

Fix any $(q,h_*)\in\mathcal M$. There are small attached disks for $Q(0,w)=q+\epsilon w e_j$ with

<a id="equation-why-smooth-pointwise-inverse-fibers-cannot-give-analytic-tangent-vectors-forced-by-saturated-2"></a>

$$
h_0(w)=h_*+\epsilon P_j(q,h_*)w+o(\epsilon)
\tag{18.6.32}
$$

 uniformly on the circle. To see this in detail use the real Banach space of complex $W^{1,2}(\mathbb T)$ functions $u$ with no negative coefficients and real constant coefficient. Put $h_0=h_*+u/\rho_h(q,h_*)$. The map

$$
(\epsilon,u)\longmapsto
 \rho(q+\epsilon w e_j,h_*+u/\rho_h(q,h_*))
$$

 takes values in real $W^{1,2}$ near zero and is continuously differentiable by the chain and product rules and the embedding in continuous functions. For example Taylor's formula followed by one angular differentiation bounds the remainder in this norm by a constant times the squared perturbation on a small ball, using the $C^3$ bound. The derivative in $u$ at zero is $2\Re u$, an isomorphism by keeping the positive Fourier part and half the constant. The implicit function theorem and differentiation in $\epsilon$ give [(18.6.32)](#equation-why-smooth-pointwise-inverse-fibers-cannot-give-analytic-tangent-vectors-forced-by-saturated-2). The analytic boundary functions are in the disk algebra, for example by Cauchy–Schwarz on coefficients.

In the identity after [(18.6.31)](#equation-why-smooth-pointwise-inverse-fibers-cannot-give-analytic-tangent-vectors-forced-by-saturated) take the coefficient of $\bar w$ on the right. Its first variation in $\epsilon$ is

$$
\partial_{\bar q_j}P_i+\overline{P_j}\,\partial_{\bar h}P_i
                         =\bar X_j P_i \quad\text{at }(q,h_*).
$$

 This tangential derivative is independent of the local extension of $P_i$ off the hypersurface. The coefficient vanishes for every small $\epsilon>0$, hence $\bar X_jP_i=0$ for all $i,j$.

<a id="part-why-smooth-pointwise-inverse-fibers-cannot-global-consequence-of-tangency"></a>

#### (iii) Global consequence of tangency

The last relations and their conjugates give $[X_i,\bar X_j]=0$. The bracket $[X_i,X_j]$ is vertical, of type $(1,0)$ and tangent to $\mathcal M$, hence zero since $\rho_h\ne0$. Thus the four real vector fields $X_i+\bar X_i,\ \mathrm i(X_i-\bar X_i)$ commute. They project onto the four coordinate fields on the base. Their short flows through every point give a local section of $\mathcal M$ with $\partial_{\bar q_i}h=0$, uniquely determined by the initial value. These statements are intrinsic by uniqueness in [(18.6.31)](#equation-why-smooth-pointwise-inverse-fibers-cannot-give-analytic-tangent-vectors-forced-by-saturated).

Such sections continue along every piecewise smooth path in $D$. The lifted ordinary differential equation uses the four fields with the real base velocities as coefficients. It cannot escape the compact part of $\mathcal M$ over the path. Local flow uniqueness gives agreement of the germs on continuation. Since $D$ retracts to a three-sphere, it is simply connected, so continuation yields a global holomorphic column $G$ with $qG(q)=1$ on $D$. Equivalently, subdivide a fixed contraction of a loop into small rectangles and use the commuting local flows over each rectangle. Compactness over the homotopy gives a common local chart size after a finite cover.

This is impossible already by the constant coefficient on product tori. The mean of each $q_i G_i(q)$ is independent of the two positive radii in the shell by local Cauchy deformation and connectedness of the region of radii. Choose the other radius strictly between $\delta$ and 1 and the $i$-th radius small. Then that mean is zero by the disk mean property in $q_i$. Their sum would have mean one. This proves [(8.6.17)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual).

<a id="part-why-smooth-pointwise-inverse-fibers-cannot-an-explicit-affine-test-for-the-circular-rule-of"></a>

#### (iv) An explicit affine test for the circular rule of [§18.1](#section-holomorphic-selection)

In the affine balls of [(18.1.3)](#equation-holomorphic-selection-a-formula-with-a-prescribed-value) the center is $q^*/|q|^2$ and the radius in column norm is $M|q|\sqrt{1+|q|^2}$. Take $Q(t,w)=(a(w)+t,0)$, $a(w)=A+B w$, with $A,B>0$, $A-B>\delta,\ A+B<1$. The first entry of a solution is forced and the second is bounded by $M|a+t|\sqrt{1+|a+t|^2}$. Choose $c>0,\ d\in(0,1)$ such that $c^2(1+d^2)=1+A^2+B^2,\ c^2d=AB$. These exist by solving the quadratic for $c^2$ and taking its larger root. At $t=0$ take the second entry $u_0=M a\,c(1+d w)$. This is invertible and saturates the bound on the circle. A lift $u(t,w)$ would require

$$
\frac{\partial_tu(0,w)}{u_0(w)}
      =\frac{1}{a(w)}+\frac{\overline{a(w)}}{1+|a(w)|^2}.
$$

 The second term is $(A w+B)/(c^2(1+d w)(w+d))$. It has a nonremovable pole at $-d$. Indeed $B=Ad$ would give $c^2=A^2$ and contradict the first equation. The right side therefore cannot be the boundary of a bounded analytic disk function. This is an explicit failure through a particular column for every $M>0$. The column with second entry zero works on the entire bidisk after rescaling $t$ to a small disk. The example leaves the prescribed-value result of [§18.1](#section-holomorphic-selection) at a *single point* intact.

<a id="proposition-exact-trace-loss-on-a-small-parameter-disk"></a>

### Proposition 18.6.7. Exact trace loss on a small parameter disk

We quantify the conclusion of [Proposition 18.6.6](#proposition-why-smooth-pointwise-inverse-fibers-cannot-give-one-more-disk). All analytic functions are scalar in the main calculation. The second variable $w$ is tested on its boundary. The first variable $z$ may be tested on the full disk.

<a id="part-exact-trace-loss-on-a-small-a-smooth-graph-maximum"></a>

#### (i) A smooth graph maximum

Use normalized Haar measure $dm$. For a smooth real function $V_r(z,w)$ on $\overline{\mathbb D}\times\mathbb T$, depending smoothly on a real parameter $r$ near zero, assume

<a id="equation-exact-trace-loss-on-a-small-parameter-a-smooth-graph-maximum"></a>

$$
V_r(z,w)=r\Re\{z(\alpha(w)-\beta\overline{B(w)})\}+O(r^2),
 \qquad \beta>0,
\tag{18.6.33}
$$

 where $\alpha$ is smooth and analytic in the disk and $B$ is a disk automorphism. Use the smooth topology in [(18.6.33)](#equation-exact-trace-loss-on-a-small-parameter-a-smooth-graph-maximum). Let $L(r)$ be the infimum of $\ell$ such that $H(0,w)=1$ and $|H|\le \exp(\ell+V_r)$ on the torus for a bounded analytic $H(z,w)$, boundary values almost everywhere. Then for all sufficiently small $r>0$

<a id="equation-exact-trace-loss-on-a-small-parameter-a-smooth-graph-maximum-2"></a>

$$
\boxed{\quad L(r)=\max_{\phi\in\operatorname{Aut}(\mathbb D)}
         -\int_{\mathbb T}V_r(t,\phi(t))\,dm(t)=\beta r+O(r^2).
       \quad}
\tag{18.6.34}
$$

 The infimum is attained by the exponential of a smooth bidisk algebra function vanishing at $z=0$. The bound holds also on $\overline{\mathbb D}\times\mathbb T$ for this same choice.

For the lower bound use $H(\rho t,\rho\phi(t))$ in the disk mean inequality for $\log|H|$. Indeed its value at 0 is 1. In the bidisk $\log |H|$ is bounded above by the product Poisson integral of $\ell+V_r$ restricted to the torus. For instance apply the two Poisson inequalities to $|H|^p$ on increasing tori and let $p\downarrow0$ on the continuous positive majorant. Hence the bound holds on the graph after letting $\rho\uparrow1$ by uniform convergence of the majorant. No boundary restriction of an almost everywhere statement to a singular graph is needed.

For the reverse choose a stationary graph by finite-dimensional calculus. Set $I_r(\phi)=-\int V_r(t,\phi(t))dm$. The function $I_r/r$ extends smoothly to zero in an automorphism chart near $\phi=B^{-1}$. At zero it is $\beta\Re (B\circ\phi)'(0)$, since $t\alpha(\phi(t))$ has zero mean. In the coordinates $B\circ\phi(t)=e^{\mathrm i\theta}(t-a)/(1-\bar a t)$ this is $\beta(1-|a|^2)\cos\theta$, with invertible negative Hessian at zero. The implicit function theorem gives a stationary $\phi_r=B^{-1}+O(r)$ in the smooth topology. Put $\ell=I_r(\phi_r)$. No compactness of the entire automorphism group is used.

Change variable $w=\phi_r(y)$ and set

$$
W(z,y)=\ell+V_r(z,\phi_r(y))-r\Re(z\alpha(\phi_r(y))).
$$

 On the diagonal $z=y=t$ this has mean zero. The real function

$$
E(t)=\left.\frac{d}{ds}W(t,e^{\mathrm i s}t)
                                                \right|_{s=0}
$$

 has zero Fourier coefficients of orders $0,\pm1$. Indeed precompose $\phi_r$ with the flows of circle automorphisms at the identity. Their angular speeds span $1,\cos\theta,\sin\theta$, by differentiating the displayed formula with $(a,\theta)$ near zero. The subtracted analytic term has zero diagonal mean for every such precomposition.

Let $P_{>0}$ keep the strictly positive Fourier coefficients. Define analytic disk functions

$$
g(t)=2P_{>0} W(t,t),\qquad
       \mathrm i t\,\psi(t)=2P_{>0} E(t).
$$

 Thus $g(0)=\psi(0)=0$. Both functions have all their fixed smooth norms $O(r^2)$, since $W(z,y)=r\beta(1-\Re(z\bar y))+O(r^2)$ on the indicated set. Use the rapid decay of smooth Fourier coefficients, taking additional derivatives before projecting. With

$$
K(z,y)=g(z)+(y-z)\psi(z)
$$

 we have $K(0,y)=0$. On the diagonal $W-\Re K$ and its derivative in the second angular variable vanish. On the torus

$$
W-\Re K=r\beta(1-\Re(z\bar y))+O(r^2)|z-y|^2\ge0 .
$$

 This follows by Taylor's formula in the shorter angular distance applied to the remainder. For $z=s t,\ 0\le s\le1,\ |t|=1$, the remainder is bounded by $C r^2(|t-y|^2+1-s)$. For $s\ge1/2$ use $1-\Re(s t\bar y)=1-s+s|t-y|^2/2$. For $s<1/2$ the leading term is at least $r\beta/2$. Thus the inequality holds over the full first disk. Finally take

$$
H(z,w)=\exp\{r z\alpha(w)+K(z,\phi_r^{-1}(w))\}.
$$

 This proves [(18.6.34)](#equation-exact-trace-loss-on-a-small-parameter-a-smooth-graph-maximum-2), including global maximality of the local stationary graph by the lower bound. It also identifies the best real part majorant with the same loss.

<a id="part-exact-trace-loss-on-a-small-the-affine-test-in"></a>

#### (ii) The affine test in [(8.6.17)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual)

Take $a(w)=A+B_0 w$ and the constants $c,d$ of [Proposition 18.6.6(iv)](#part-why-smooth-pointwise-inverse-fibers-cannot-an-explicit-affine-test-for-the-circular-rule-of) there, writing $B_0$ for its positive linear coefficient. For $Q=(a+r z,0)$ keep the prescribed second entry at $z=0$, namely $M a\,c(1+d w)$. Replace $M$ by $M\exp(\ell)$ as the allowed radius constant. Divide the prospective second entry by $M(a+r z)c(1+d w)$, invertible for small $r$. The resulting scalar has trace one and the weight in [(18.6.34)](#equation-exact-trace-loss-on-a-small-parameter-a-smooth-graph-maximum-2) is

$$
V_r=\tfrac12\log\frac{1+|a+r z|^2}{1+|a|^2}.
$$

 Indeed this is exactly the boundary identity in the $w$ variable. The first derivative involves

$$
\frac{\bar a}{1+|a|^2}
       =\frac{A w+B_0}{c^2(1+d w)(w+d)}
       =\alpha(w)+\beta\frac{1+d w}{w+d},
 \qquad
 \beta=\frac{B_0-Ad}{c^2(1-d^2)^2}>0 .
$$

 For the sign, $c^2>A^2$ by the larger root formula, so $d=AB_0/c^2<B_0/A$. Subtraction removes the pole at $-d$, giving an analytic smooth $\alpha$. Take $B(w)=-(w+d)/(1+d w)$ in [(18.6.33)](#equation-exact-trace-loss-on-a-small-parameter-a-smooth-graph-maximum). Consequently [(18.6.34)](#equation-exact-trace-loss-on-a-small-parameter-a-smooth-graph-maximum-2) gives the **exact** minimal logarithmic enlargement for all sufficiently small $r>0$ and its strictly positive linear coefficient. This loss concerns a prescribed saturated column. Without the trace prescription the second entry can be zero.

<a id="part-exact-trace-loss-on-a-small-limits-of-the-conclusion"></a>

#### (iii) Limits of the conclusion

The elementary proof uses a single automorphism in the first variation, including the nondegenerate angular minimum transverse to its graph. It gives no assertion that graph measures optimize an unrestricted bidisk trace problem. It also does not apply to arbitrary weights in the semigroup estimate [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies).

<a id="proposition-forced-variation-of-frozen-disk-inverses-along-the-diagonal"></a>

### Proposition 18.6.8. Forced variation of frozen disk inverses along the diagonal

Test for a possible all-scale argument. On a graph $w=z$ one may freeze the first coordinate at $t$, solve the disk problem for $F(t,w)$, and use this column also on the graph at nearby points. The resulting columns commute entrywise as multipliers. The following two estimates show the cost of tracking these extensions at every scale. The rows in the test have uniformly bounded polynomial inverses.

<a id="part-forced-variation-of-frozen-disk-inverses-a-graph-with-large-transverse-derivatives"></a>

#### (i) A graph with large transverse derivatives

Use $dA=dx\,dy/\pi,\ \ell(t)=\log(1/|t|^2)$, and normalized circle measure $dm$. For $J\ge1$ take $n_j=256^j$ and

$$
h_n(u)=(1-u^n)(1+u+\cdots+u^{n-1})/n,\qquad
    D(z,w)=\sum_{j=1}^J (zw)^{4n_j}h_{n_j}(w/z).
$$

 This is a polynomial bounded by 8 on the closed bidisk, by $|h_n(u)|\le\min(n|1-u|,4/(n|1-u|))$ on the circle and the two geometric sums split at $n|1-u|=2$. See also [Proposition 22.7.5](fourier-projections-and-rectangles.md#proposition-failure-of-uniform-square-estimates-for-smooth-fourier-cuts). On the diagonal,

<a id="equation-forced-variation-of-frozen-disk-inverses-along-a-graph-with-large-transverse-derivatives"></a>

$$
D(t,t)=0,\qquad
  D_z(t,t)=-D_w(t,t)=\sum_j n_j t^{8n_j-1},\qquad
       \int_{\mathbb D}\ell(t)|D_z(t,t)|^2\,dA(t)=J/64.
\tag{18.6.35}
$$

 Here $h_n'(1)=-n$; the last identity follows by circular orthogonality and $\int_0^1 s^{p-1}\log(1/s)\,ds=p^{-2}$.

Write $\beta_t(u)=(t+u)/(1+\bar t u)$ and $A_j=\{t:1/(4n_j)\le\ell(t)\le1/(2n_j)\}$. On these disjoint annuli

<a id="equation-forced-variation-of-frozen-disk-inverses-along-a-graph-with-large-transverse-derivatives-2"></a>

$$
(1-|t|^2)|D_w(t,t)|\ge\kappa,\qquad \kappa=1/100.
\tag{18.6.36}
$$

 In fact, multiplying the sum by $t$, the $j$-th term has modulus at least $e^{-2}n_j$; the earlier terms cost at most $n_j/255$, and the later ones cost at most $n_j\sum_{l\ge1}256^l e^{-256^l}<n_j/1000$. Use $1-|t|^2\ge\ell(t)/2$. Each annulus has mass at least $(\log 2)/2$ for $d\omega(t)=\ell(t)(1-|t|^2)^{-2}\,dA(t)$, by the change of variable $s=\ell(t)$ and $e^{-s}\ge 1/2$.

Put $R=\kappa/64$, $\lambda=\kappa R/8$. The function $D(t,\beta_t(u))$ maps $|u|<R$ onto a set containing $\{|v|\le2\lambda\}$ for every $t$ on these annuli. Indeed the linear term has modulus at least $\kappa R$ on $|u|=R$ and the remaining terms cost at most $8R^2/(1-R)<\kappa R/4$, by the coefficient bounds. Apply Rouché's theorem to the difference from $v$.

<a id="part-forced-variation-of-frozen-disk-inverses-error-on-the-graph"></a>

#### (ii) Error on the graph

Set $a=1/32,\ b=1/256,\ c=a\lambda$, and

$$
F=(c-aD,bD^2),\qquad
 G=\big((1+D/\lambda)/c,\ 1/(b\lambda^2)\big)^t .
$$

 Then $FG=1$ and $\|G\|_\infty$ is bounded independently of $J$. We have $|F|\le1$ and $|F|\ge\delta=\min(c/2,b\lambda^2/4)>0$ on the closed bidisk by splitting at $|D|=\lambda/2$. For each $t$ let $g_t(w)$ be **any** holomorphic column on the disk with $F(t,w)g_t(w)=1$. Use measurable choices when integrating. Put

$$
H_t(z)=F(z,z)g_t(z)-1=c g_{t,1}(z)-1 .
$$

 Then $H_t(t)=0,\ g_{t,1}(t)=1/c$, and differentiating the frozen identity gives $H_t'(t)=D_w(t,t)/\lambda$. Consequently

<a id="equation-forced-variation-of-frozen-disk-inverses-along-error-on-the-graph"></a>

$$
\int_{\mathbb D}\ell(t)|H_t'(t)|^2\,dA(t)=J/(64\lambda^2),
 \qquad
 \int_{\mathbb D}\!\int_{\mathbb T}
    |H_t(\beta_t(\rho u))|^2\,dm(u)\,d\omega(t)
                  \ge \rho^2 J/(64\lambda^2)
\tag{18.6.37}
$$

 for every $0<\rho<1$. For the second bound retain the linear Taylor coefficient. By [(18.6.36)](#equation-forced-variation-of-frozen-disk-inverses-along-a-graph-with-large-transverse-derivatives-2) the integrand after the circular average is bounded below on every $A_j$. The derivative in [(18.6.37)](#equation-forced-variation-of-frozen-disk-inverses-along-error-on-the-graph) varies the argument of the frozen column, never its index $t$.

<a id="part-forced-variation-of-frozen-disk-inverses-failure-even-for-a-fixed-ray"></a>

#### (iii) Failure even for a fixed ray

For $t\in A_j$, write $v=g_t(t)=(1/c,y)^t$. Viewed as a polynomial in $D(t,w)=x$,

$$
F(t,w)v=1-x/\lambda+b y x^2 .
$$

 This has a root with modulus at most $2\lambda$, since the reciprocals of the two roots sum to $1/\lambda$ in the quadratic case. In the linear case the root is $\lambda$. There is therefore $u_*$ with $|u_*|<R$ and $F(t,\beta_t(u_*))v=0$. At this point the distance of $g_t(\beta_t(u_*))$ from the line $\mathbb C v$ is at least one, by applying the row of norm at most one to the difference from any multiple of $v$. Let $P_v$ be orthogonal projection onto that line. The vector $(I-P_v)g_t(\beta_t(u))$ is holomorphic in $u$. For $2R\le\rho<1$, the Hardy point evaluation estimate on the circle of radius $\rho$ gives

<a id="equation-forced-variation-of-frozen-disk-inverses-along-failure-even-for-a-fixed-ray"></a>

$$
\int_{\mathbb T}
 {\rm dist}\big(g_t(\beta_t(\rho u)),\mathbb C g_t(t)\big)^2
                       dm(u)\ge 1-|u_*|^2/\rho^2\ge3/4.
\tag{18.6.38}
$$

 Thus the integral with respect to $\omega$ on the disjoint annuli is at least $3J(\log 2)/8$, even after optimizing the scalar multiple separately at every point. For columns of norm at most a fixed $M$ this also bounds from below the average squared sine of the angle by $3/(4M^2)$.

The graph restriction $F(z,z)=(c,0)$ has a constant inverse. The example rules out the displayed uniform estimates for frozen extensions, including a bound based just on closeness to the original line. It does not rule out simultaneous two-variable choices, cancellation between scales, estimates restricted to a failure sequence with additional hypotheses, or a bound depending on the derivative of the **composition** $F(z,z)$ in a different argument.

---

[Previous · Analytic disks and extensions](analytic-disks-and-extensions.md) | [Next · Adaptive disk observations](adaptive-disk-observations.md)
