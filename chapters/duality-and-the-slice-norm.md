# Chapter 2. Duality and the slice norm

[The bidisk corona problem](../README.md) · Volume I. Uniform inversion and extremal laws

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/extremal-laws.html#chapter-duality-and-the-slice-norm) · [PDF](../books/extremal-laws.pdf#page=9) · [LaTeX](../books/extremal-laws.tex) · [Bibliography](../references.md)

An extremal probability converts a supremum norm obstruction into exact moment identities. Disintegrating the measure over a circle then gives a family of one-variable tests. The size of the conditional support, or a suitable count of singular values, yields explicit lower bounds on the norm of the testing functional. Such a bound for one measure does not suffice. It must hold for every measure capable of detecting an expensive row.

The second part of the chapter keeps the column norm bounded and imposes interpolation on a slice. In [Theorem 2.6.1](#theorem-conditional-variance-and-the-half-radius-threshold) the conditional standard deviation becomes a geometric radius. Duality for this problem and transfer to powers of a coordinate then explain the distinction between $S_z=1$ and $S_z>1$.

- [§2.1 Moment bounds for finite rows](#section-moment-bounds-for-finite-rows)
- [§2.2 Weighted tests and the size of a finite model](#section-weighted-tests-and-the-size-of-a-finite-model)
- [§2.3 Moving slice measures](#section-moving-slice-measures)
- [§2.4 Sublinear bounds for moving slices](#section-sublinear-bounds-for-moving-slices)
- [§2.5 The two orientations of a slice](#section-the-two-orientations-of-a-slice)
- [§2.6 Conditional variance and the half-radius threshold](#section-conditional-variance-and-the-half-radius-threshold)
- [§2.7 Constant disk limits](#section-constant-disk-limits)
- [§2.8 Projection duality and the sharp power estimate](#section-projection-duality-and-the-sharp-power-estimate)
- [§2.9 Transfer of powers and the cost of delayed division](#section-transfer-of-powers-and-the-cost-of-delayed-division)

<a id="section-moment-bounds-for-finite-rows"></a>

## 2.1. Moment bounds for finite rows

Normalize the right side by the reciprocal of the inverse cost. Equality in the support functional produces a column of length one almost everywhere. The relations in [Proposition 2.1.1](#proposition-an-exact-choice-of-probability) test each analytic multiple of each entry, which gives more information than the scalar identity for their sum.

This section works directly on the bidisk. A positive measure on the distinguished boundary detects the optimal cost of division by a polynomial row. We give bounds on its analytic moments under holomorphic changes of variables. The bounds apply to singular measures and to every finite number of generators.

**Notation.** Let $A={A(\mathbb D^2)}$ be the algebra of functions continuous on $\overline{\mathbb D}^2$ and holomorphic inside. Take a polynomial row $F=(f_1,\ldots,f_m)$ satisfying

$$
0<\delta\le |F|\le1\quad\text{on }\overline{\mathbb D}^2,\qquad
        \deg_z F\le n_1,\quad \deg_w F\le n_2,\qquad n_1,n_2\ge1 .
$$

 Here $n_1,n_2$ are integer bounds, and finite-dimensional vectors have Euclidean norms. Put

<a id="equation-moment-bounds-for-finite-rows"></a>

$$
{\mathcal C_F}(b)=\inf\{{\left\|Y\right\|_{\infty}}: Y\in A^m,\ FY=b\},\qquad
                   M={\mathcal C_F}(1),\qquad \varepsilon=1/M .
\tag{2.1.1}
$$

 The value of [(2.1.1)](#equation-moment-bounds-for-finite-rows) is unchanged if bounded holomorphic columns are used. Indeed there is some fixed solution $Y_0\in A^m$ for 1, by the maximal ideal theorem and polynomial density. Given a bounded solution $Y$ for $b$, correct $Y_r(x)=Y(rx)$ by adding $Y_0(b-FY_r)$, which tends uniformly to zero as $r\uparrow1$.

The full corona problem asks for an upper bound on $M$ depending only on $m,\delta$. Such estimates for polynomial data suffice by dilation, polynomial approximation and normal families. The passage from [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) to general bounded data is explained in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) and [§28.9(i)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-two-families-of-averages-suffice). We use several scale estimates proved there.

<a id="subsection-moment-bounds-for-finite-rows-an-exact-choice-of-probability"></a>

### (i) An exact choice of probability

<a id="proposition-an-exact-choice-of-probability"></a>

#### Proposition 2.1.1.

 There is a probability $\mu$ on $\mathbb T^2$ and a column $g$ in $\mathcal H^m$, where ${\mathcal H}=\overline{A}^{L^2(\mu)}$, such that

<a id="equation-moment-bounds-for-finite-rows-an-exact-choice-of-probability"></a>

$$
|g|=1,\quad Fg=\varepsilon\quad\mu\text{-a.e.},\qquad
    \int f_i a\,d\mu=\varepsilon\int \bar g_i a\,d\mu
                                      \quad(a\in A).
\tag{2.1.2}
$$

 In fact $g$ can be approximated in $L^2(\mu)$ by columns $G_j$ in $A^m$ with $FG_j=\varepsilon$ and ${\left\|G_j\right\|_{\infty}}\to1$.

**Proof.** Take a norm-one functional on $A^m$ annihilating $\ker F$ and taking value one on the solutions of $FG=\varepsilon$. It exists by Hahn–Banach applied to the quotient norm. Extend it to the continuous columns on $\mathbb T^2$, using the maximum principle. The polar decomposition of its representing measure writes the functional as $G\mapsto\int g^*G\,d\mu$, for a probability and a measurable column of norm one almost everywhere. Take a minimizing sequence $G_j$ as above. Then

$$
\int|G_j-g|^2\,d\mu
                =\int |G_j|^2\,d\mu-1\longrightarrow0 .
$$

 This proves the asserted approximation and the equation for $g$. For $a\in A$ the column $\varepsilon a e_i-f_i a G_j$ lies in the kernel. Applying the functional and passing to the limit gives [(2.1.2)](#equation-moment-bounds-for-finite-rows-an-exact-choice-of-probability). No boundary values of a bounded holomorphic minimizer under a singular measure have been used. $\square$

**Testing any right side.** With $Y$ as in [(2.1.1)](#equation-moment-bounds-for-finite-rows), [(2.1.2)](#equation-moment-bounds-for-finite-rows-an-exact-choice-of-probability) gives

<a id="equation-moment-bounds-for-finite-rows-an-exact-choice-of-probability-2"></a>

$$
\boxed{\quad\left|\int b a\,d\mu\right|
                       \le\varepsilon{\mathcal C_F}(b)\int |a|\,d\mu
                                     \qquad(a,b\in A).\quad}
\tag{2.1.3}
$$

 Indeed use $\int b a=\varepsilon\int g^*Y a$. Conversely a probability and column as in [(2.1.2)](#equation-moment-bounds-for-finite-rows-an-exact-choice-of-probability) force the cost for 1 to be at least $1/\varepsilon$, by the same calculation. In particular one can test uniform corona estimates just on such laws.

<a id="subsection-moment-bounds-for-finite-rows-powers-beyond-the-polynomial-degree"></a>

### (ii) Powers beyond the polynomial degree

Throughout, $C$ and $\alpha\in(0,1)$ depend only on $m,\delta$. Write

$$
L(s)=(1+\log(1+s))^\alpha\qquad(s\ge0).
$$

 We claim that for all integers $q\ge1$,

<a id="equation-moment-bounds-for-finite-rows-powers-beyond-the-polynomial-degree"></a>

$$
{\mathcal C_F}(z^q)\le C L(n_1/q),\qquad
       {\mathcal C_F}(w^q)\le C L(n_2/q),\qquad
       M\le C L(\min(n_1,n_2)).
\tag{2.1.4}
$$

**The inputs.** Work in $z$. On each cap $|z-\xi|<c/n_1,\ \xi\in{\mathbb T}$, use the bounded disk solution for $F(\xi,w)$ and divide by its pairing with $F(z,w)$. The Bernstein inequality for polynomials in $z$ makes this pairing within $1/2$ of 1 when $c$ is sufficiently small. The cap lifting lemma in [§23.7(i)](trees-cuts-and-variation.md#subsection-oscillation-rational-ratios-and-chord-estimates-a-bound-that-counts-changes-of-direction) gives a bounded solution for $z^J$ for some $1\le J\le C n_1$.

From [§10.1(i)](cofactors-and-the-analytic-correction.md#subsection-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-argument), [§10.1(vi)](cofactors-and-the-analytic-correction.md#subsection-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm) and [§8.5(i)](delayed-division-and-powers.md#subsection-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a-sum)–[§8.5(vi)](delayed-division-and-powers.md#subsection-improvement-of-the-logarithmic-exponent-keeping-a-power-of-the-coordinate) there are functions $E_k,U_k$ and columns $V_k$, all uniformly bounded and analytic, such that

$$
E_k=1-z^{8k}U_k,\qquad F V_k=z^{2k}E_k .
$$

 For $s>r\ge0$ the difference $E_{2^s}-E_{2^r}$ has a lift through $F$ of norm at most $C(s-r)^\alpha$ by [(8.5.9)](delayed-division-and-powers.md#equation-improvement-of-the-logarithmic-exponent-keeping-a-power-of-the-coordinate). Also $E_1$ has a bounded lift by [§10.1(vi)](cofactors-and-the-analytic-correction.md#subsection-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm).

**Combining the inputs.** Choose $s$ least with $8\cdot 2^s\ge J$. Then $1-E_{2^s}$ has a lift of uniformly bounded norm using the solution for $z^J$. Add the lifts for $E_1$ and the difference from 1 to $2^s$, omitting the latter when $s=0$. This gives the bound for $M$ in the first variable. Bounded analytic lifts suffice in these steps by [§2.1](#section-moment-bounds-for-finite-rows) when the final right side belongs to $A$.

<a id="subsection-moment-bounds-for-finite-rows-zeros-in-one-or-both-variables"></a>

### (iii) Zeros in one or both variables

For $2\le q\le n_1$ choose $r=\min(s,\lfloor\log_2(q/2)\rfloor)$. The term $z^q E_{2^r}$ has the uniformly bounded lift $z^{q-2\cdot2^r} V_{2^r}$. Add $z^q$ times lifts of $E_{2^s}-E_{2^r}$ and $1-E_{2^s}$. Since $s-r\le C+\log_2(n_1/q)$, this proves [(2.1.4)](#equation-moment-bounds-for-finite-rows-powers-beyond-the-polynomial-degree) in that range. For $q=1$ multiply a solution for 1 by $z$, and for $q>n_1$ multiply the result at $q=n_1$ by a monomial. Interchange the variables to complete [(2.1.4)](#equation-moment-bounds-for-finite-rows-powers-beyond-the-polynomial-degree). $\square$

**An arbitrary multiplier.** If $b\in A$ has norm at most one and vanishes through degree $q-1$ in $z$, [(2.1.4)](#equation-moment-bounds-for-finite-rows-powers-beyond-the-polynomial-degree) applies by division by $z^q$. For total order $q$ at the origin one has

<a id="equation-moment-bounds-for-finite-rows-zeros-in-one-or-both-variables"></a>

$$
{\mathcal C_F}(b)\le C L(\max(n_1,n_2)/q).
\tag{2.1.5}
$$

 For $q\ge4$ put $j=\lfloor q/4\rfloor$. Use the de la Vallée Poussin cutoff $V^{(z)}_j$ in the first variable, equal to one through degree $j$ and zero from degree $2j$ on. It is twice the Fejér mean with multiplier $(1-|k|/(2j))_+$ minus the one with multiplier $(1-|k|/j)_+$, and has norm at most three. Now

$$
(I-V^{(z)}_j)b\in z^j A,\qquad V^{(z)}_j b\in w^j A .
$$

 Use [(2.1.4)](#equation-moment-bounds-for-finite-rows-powers-beyond-the-polynomial-degree), noting $j\ge q/8$. The remaining cases use the bound for $M$.

The same proof applies when all Taylor indices $(i,j)$ of $b$ satisfy $i\ge q_1$ or $j\ge q_2$. For instance use the first cutoff at $\lfloor q_1/2\rfloor$, for $q_1\ge2$. The resulting bound is $C[L(n_1/q_1)+L(n_2/q_2)]$, also valid for $q_1=1$ by the estimate for $M$.

<a id="subsection-moment-bounds-for-finite-rows-an-estimate-independent-of-the-test-function"></a>

### (iv) An estimate independent of the test function

Let $\Phi=(\phi_1,\phi_2)$ be a continuous self-map of the closed bidisk, holomorphic inside. Write $d_1={\left\|\phi_1-z\right\|_{\infty}},\ d_2={\left\|\phi_2-w\right\|_{\infty}}$. For all $H\in A$ with ${\left\|H\right\|_{\infty}}\le1$,

<a id="equation-moment-bounds-for-finite-rows-an-estimate-independent-of-the-test"></a>

$$
\boxed{\quad{\mathcal C_F}(H\circ\Phi-H)\le
                        C L(n_1d_1+n_2d_2).\quad}
\tag{2.1.6}
$$

 There is no degree or derivative restriction on $H$. In particular, [(2.1.3)](#equation-moment-bounds-for-finite-rows-an-exact-choice-of-probability-2) gives for every such test

<a id="equation-moment-bounds-for-finite-rows-an-estimate-independent-of-the-test-2"></a>

$$
\left|\int a(H\circ\Phi-H)\,d\mu\right|
           \le C\varepsilon L(n_1d_1+n_2d_2)\int |a|\,d\mu
                                                \qquad(a\in A).
\tag{2.1.7}
$$

 The same estimate for $\int a(f_i\circ\Phi)\,d\mu$, with a different $C$, follows by [(2.1.2)](#equation-moment-bounds-for-finite-rows-an-exact-choice-of-probability). All these bounds use the same probability, including when the maps depend on the data.

**One coordinate.** First change only $z$, putting $d=d_1>0,\ n=n_1$ and $b=H(\phi_1,w)-H(z,w)$. Use $V_j=V_j^{(z)}$ as in [§2.1(iii)](#subsection-moment-bounds-for-finite-rows-zeros-in-one-or-both-variables). For every $j\ge1$ we have

<a id="equation-moment-bounds-for-finite-rows-an-estimate-independent-of-the-test-3"></a>

$$
{\left\|V_j b\right\|_{\infty}}\le C\min(1,jd).
\tag{2.1.8}
$$

 Indeed at radius $r=\exp(-1/j)$ we have $1-r\ge1/(2j)$. If $d\le1/(4j)$, both first arguments lie in the disk of radius $1-1/(4j)$. The difference is at most $Cjd$ by Cauchy's estimate, uniformly in the second variable. Otherwise the constant bound suffices. Apply the cutoff on this circle, then use reversal for a polynomial of degree at most $2j$ to return to the unit circle. The cost of reversal is at most $r^{-2j}=\mathrm e^2$.

<a id="subsection-moment-bounds-for-finite-rows-the-sum-of-the-low-frequencies"></a>

### (v) The sum of the low frequencies

For $d\ge1$ use [(2.1.4)](#equation-moment-bounds-for-finite-rows-powers-beyond-the-polynomial-degree) directly. Otherwise take $J$ dyadic with $1/(2d)<J\le1/d$. Then

$$
b=(I-V_J)b+V_1 b+
      \sum_{\substack{1\le j<J\\ j\ {\rm dyadic}}}(V_{2j}-V_j)b .
$$

 For the first term [(2.1.4)](#equation-moment-bounds-for-finite-rows-powers-beyond-the-polynomial-degree) gives cost at most $C L(n/J)$, by the zero in $z$. The next term costs $C d L(n)$ by [(2.1.8)](#equation-moment-bounds-for-finite-rows-an-estimate-independent-of-the-test-3). Each summand has order at least $j$ in $z$ and costs at most $C jd L(n/j)$. Their sum, including the bound for $V_1b$, is at most $C L(nd)$. Indeed for $j=J2^{-s}$, $jd\le2^{-s}$ and $L(n/j)\le C(1+s)^\alpha L(nd)$. This proves [(2.1.6)](#equation-moment-bounds-for-finite-rows-an-estimate-independent-of-the-test) for the first variable.

**Both variables.** One must account for the possible dependence of each component of $\Phi$ on both inputs. In particular the difference $H(\phi_1,\phi_2)-H(\phi_1,w)$ is measured in $w$ even though the first argument can change with $w$. On $|w|=\exp(-1/j)$ compare the two values at the *same* first argument $\phi_1(z,w)$, and apply Cauchy's estimate in the second argument of $H$. This gives [(2.1.8)](#equation-moment-bounds-for-finite-rows-an-estimate-independent-of-the-test-3) with the second cutoff and $d_2$, by exactly the same reversal argument. Add the two one-coordinate bounds and omit any zero differences. Approximating $H$ by its dilations handles arguments on the circle. This proves [(2.1.6)](#equation-moment-bounds-for-finite-rows-an-estimate-independent-of-the-test)–[(2.1.7)](#equation-moment-bounds-for-finite-rows-an-estimate-independent-of-the-test-2). $\square$

**What the constants give.** If the uniform theorem fails, one has examples with $\varepsilon\to0$. Equation [(2.1.7)](#equation-moment-bounds-for-finite-rows-an-estimate-independent-of-the-test-2) then tends to zero uniformly for $\int |a|\,d\mu\le1$ whenever $\varepsilon L(n_1d_1+n_2d_2)\to0$. Only the integrals against analytic tests are compared.

<a id="subsection-moment-bounds-for-finite-rows-an-exact-replacement-for-a-family-of-moments"></a>

### (vi) An exact replacement for a family of moments

Take $p\in A$ of modulus one on $\mathbb T^2$, and put $\eta=\varepsilon{\mathcal C_F}(p)$. Then some probability $\nu$ on the torus satisfies

<a id="equation-moment-bounds-for-finite-rows-an-exact-replacement-for-a-family"></a>

$$
\left\|\nu-\mu\right\|_{\rm TV}\le2\eta,\qquad
                       \int p a\,d\nu=0\quad(a\in A),
\tag{2.1.9}
$$

 provided $p(0,0)=0$. The total variation norm is the full mass of the variation measure. For $\eta\ge1$ take Haar measure. For $\eta<1$ the condition at zero is unnecessary. Indeed $h=1-P_{p{\mathcal H}}1$ satisfies $\left\|h\right\|_2^2\ge1-\eta^2$ by [(2.1.3)](#equation-moment-bounds-for-finite-rows-an-exact-choice-of-probability-2), since $|p|=1$ on the torus. Use $\nu=|h|^2\mu/\left\|h\right\|_2^2$. Then $pah\perp h$. For $u=h/\left\|h\right\|_2$, we have $\int u\,d\mu=\left\|h\right\|_2$, so

$$
\int\big||u|^2-1\big|\,d\mu
                 \le\left\|u-1\right\|_2\left\|u+1\right\|_2\le2\eta .
$$

 This proves [(2.1.9)](#equation-moment-bounds-for-finite-rows-an-exact-replacement-for-a-family) with no absolute continuity assumption.

<a id="example-an-example-of-joint-moments"></a>

#### Example 2.1.2. An example of joint moments

 Take $p=z^q$. By [(2.1.4)](#equation-moment-bounds-for-finite-rows-powers-beyond-the-polynomial-degree), $\eta\le C\varepsilon L(n_1/q)$. Under the replacement law, the pair $(z^q,z^q w)$ represents the origin for the bidisk algebra. The marginal of $z$ under $\nu$ has a nonnegative trigonometric polynomial density of degree $<q$, hence of norm at most $q$ by Fejér–Riesz and Cauchy–Schwarz. For a Borel $E\subset{\mathbb T}$ use $\left\|1_E\right\|_2\le\left\|1_E h\right\|_2+\left\|1-h\right\|_2$ under $\mu$ if $\eta<1$. Thus in all cases

<a id="equation-moment-bounds-for-finite-rows-an-exact-replacement-for-a-family-2"></a>

$$
\mu\{z\in E\}\le \left(\sqrt{q\,m(E)}+C\varepsilon L(n_1/q)\right)^2,
\tag{2.1.10}
$$

 with $m(E)$ normalized arc length. The same conclusion holds for the first-coordinate image by any disk algebra inner function vanishing at zero, using its $q$-th power for $p$. One can use any $A$ function unimodular on the torus and vanishing at the origin if $n_1$ is replaced by $\max(n_1,n_2)$, by [(2.1.5)](#equation-moment-bounds-for-finite-rows-zeros-in-one-or-both-variables).

<a id="subsection-moment-bounds-for-finite-rows-excluding-singular-parts-at-small"></a>

### (vii) Excluding singular parts at small $\varepsilon$

The following additional fact concerns the original $\mu$, before any change of measure. There is a fixed $\varepsilon_0(m,\delta)>0$ such that if $\varepsilon<\varepsilon_0$, both coordinate marginals of $\mu$ are absolutely continuous with respect to arc length.

Indeed for each $i$ put $d\lambda_i=(f_i-\varepsilon\bar g_i)d\mu$. For $j\ge0$ the first-coordinate image of $w^j d\lambda_i$ annihilates analytic polynomials by [(2.1.2)](#equation-moment-bounds-for-finite-rows-an-exact-choice-of-probability). It is absolutely continuous by the F. and M. Riesz theorem. Disintegrate $\mu$ in $z$, with probability measures $\sigma_z$ on the $w$ circle. If the first marginal had a nonzero singular part then for almost every $z$ in that part we would have

$$
\int_{{\mathbb T}} (f_i(z,w)-\varepsilon\bar g_i(z,w))w^j\,d\sigma_z(w)
                   =0\qquad(1\le i\le m,\ j\ge0).
$$

 This follows by restricting each absolutely continuous image to a null set carrying the singular part, and there are countably many equations. They hold for all disk algebra tests by polynomial density. On this slice in $w$, the disk theorem and the correction in [§2.1](#section-moment-bounds-for-finite-rows) give a disk algebra solution $Y$ for 1 with ${\left\|Y\right\|_{\infty}}\le C(m,\delta)$. Use its entries in the equations to get $1\le C(m,\delta)\varepsilon$, a contradiction. The other coordinate is identical.

**Consequences.** With this assumption on $\varepsilon$ one can also test [(2.1.10)](#equation-moment-bounds-for-finite-rows-an-exact-replacement-for-a-family-2) with a one-variable inner function $\theta$ vanishing at zero that is only in $H^\infty({\mathbb D})$. Indeed $\theta(rz)^q$ is divisible by $z^q$ in $A$, with quotient of norm at most one. Apply [(2.1.3)](#equation-moment-bounds-for-finite-rows-an-exact-choice-of-probability-2)–[(2.1.4)](#equation-moment-bounds-for-finite-rows-powers-beyond-the-polynomial-degree), and pass to the limit under $\mu$ for the radial values. The function $\theta(z)^q$ multiplies ${\mathcal H}$ into itself by the same approximation and is an isometry. The argument of [§2.1(vi)](#subsection-moment-bounds-for-finite-rows-an-exact-replacement-for-a-family-of-moments) now applies, also using radial approximation for the higher powers when computing the marginal moments.

<a id="subsection-moment-bounds-for-finite-rows-bounds-in-the-original-coordinates"></a>

### (viii) Bounds in the original coordinates

Fix $k\ge1$. For a disk algebra map $\theta$ of norm at most one and $1\le R\le n_2$, we have

<a id="equation-moment-bounds-for-finite-rows-bounds-in-the-original-coordinates"></a>

$$
\boxed{\quad\mu\{|w^k-\theta(z)|\le R/n_2\}
           \le 1-c_k+C_k\varepsilon L(R).\quad}
\tag{2.1.11}
$$

 The constants $c_k>0,\ C_k<\infty$ may depend on $m,\delta,k$. When $\varepsilon<\varepsilon_0$ we can also use bounded holomorphic $\theta$ of norm at most one with its radial values. Interchange the variables and use $n_1$ for the reverse version.

**The row to test.** Put $r=\exp(-a R/n_2)$ with a fixed large $a$ to be chosen, and $P(z,w)=F(z,rw)$. By [(2.1.2)](#equation-moment-bounds-for-finite-rows-an-exact-choice-of-probability), [(2.1.7)](#equation-moment-bounds-for-finite-rows-an-estimate-independent-of-the-test-2) and $1-r\le aR/n_2$,

<a id="equation-moment-bounds-for-finite-rows-bounds-in-the-original-coordinates-2"></a>

$$
\left|\int P Y\,d\mu\right|
                 \le C\varepsilon L(aR){\left\|Y\right\|_{\infty}}\qquad(Y\in A^m).
\tag{2.1.12}
$$

 We use the same finite matrix argument as in [§38.1(xii)](power-tests-and-norming-laws.md#subsection-powers-and-measures-a-disk-equation-with-rows)–[§38.1(xiii)](power-tests-and-norming-laws.md#subsection-powers-and-measures-the-width-of-the-tube).

Let $S$ be the cyclic shift of size $k$ with last vector sent to $\theta(z)e_0$. The matrix row $T=(P_i(z,S))_{i=1}^m$ belongs to the disk algebra with norm at most $C(m,k)$. Indeed for a disk polynomial $u$ write $u(w)=\sum_{j<k} w^j u_j(w^k)$. Root averaging and division by $w^j$ give ${\left\|u_j\right\|_{\infty}}\le{\left\|u\right\|_{\infty}}$, so ${\left\|u(S)\right\|}\le k{\left\|u\right\|_{\infty}}$. This holds also for the disk algebra by continuity.

For each fixed $z$, apply the ordinary disk theorem in $w$ and evaluate the resulting disk algebra solution at $S$. It follows that $T$ has pointwise right inverses of bounded norm, including at the circle. Therefore the maximal minors of $T$ have a uniform lower bound on their joint Euclidean norm, by Cauchy–Binet.

<a id="subsection-moment-bounds-for-finite-rows-from-the-graph-to-its-neighborhood"></a>

### (ix) From the graph to its neighborhood

Apply the disk corona theorem to the minors, again using disk algebra solutions. Use the solution coefficients to combine the adjugates, with zero rows inserted at unused indices. This gives a right inverse of $T$ in the disk algebra with the corresponding uniform bound. Applying that inverse to $e_0$ gives the coefficient vectors of a column $Y$ of degree $\le k-1$ in $w$ satisfying

$$
1-PY=(w^k-\theta(z))Q,\qquad
                    {\left\|Y\right\|_{\infty}}\le C(m,\delta,k).
$$

 This uses multiplication in the polynomial quotient by the monic polynomial $w^k-\theta(z)$, so repeated roots cause no problem. The quotient $Q$ is polynomial in $w$ with disk algebra coefficients in $z$.

Use the larger circle $|w|=s=1/r$. There $|P|\le1$ and $|Y|\le C s^{k-1}$. By the maximum principle,

$$
{\left\|Q\right\|_{\infty}}\le C\frac{s^{k-1}}{s^k-1}
                            \le\frac{C n_2}{aR}.
$$

 In particular $|1-PY|\le C/a$ on the tube in [(2.1.11)](#equation-moment-bounds-for-finite-rows-bounds-in-the-original-coordinates). Choose $a$ large enough to make this at most $1/2$. Globally $|1-PY|\le K$ for some fixed $K\ge1$. If the tube has mass $b$, integration and [(2.1.12)](#equation-moment-bounds-for-finite-rows-bounds-in-the-original-coordinates-2) give

$$
1\le C_k\varepsilon L(R)+b/2+K(1-b),
$$

 which proves [(2.1.11)](#equation-moment-bounds-for-finite-rows-bounds-in-the-original-coordinates). For bounded analytic $\theta$ under the smallness assumption on $\varepsilon$, apply the same proof with $\theta(\rho z)$, $0<\rho<1$. On the desired tube the upper bound for $|1-PY|$ increases by at most $(C n_2/(aR))|\theta(z)-\theta(\rho z)|$. Its integral tends to zero for the fixed row by [§2.1(vii)](#subsection-moment-bounds-for-finite-rows-excluding-singular-parts-at-small). $\square$

**Limitation.** These bounds restrict the measures of [(2.1.2)](#equation-moment-bounds-for-finite-rows-an-exact-choice-of-probability) when $M$ is large. A uniform positive lower bound on $\varepsilon$ in [(2.1.2)](#equation-moment-bounds-for-finite-rows-an-exact-choice-of-probability) for all polynomial rows of each fixed length and lower bound would solve the full problem. The estimates still allow $\varepsilon$ to tend to zero as both degrees increase.

<a id="section-weighted-tests-and-the-size-of-a-finite-model"></a>

## 2.2. Weighted tests and the size of a finite model

For laws annihilating a slice ideal one may ask for exact division in a weighted norm. The quantity $K_z(F)$ below takes the worst such cost over the centers of the slices. In [Theorem 2.2.1](#theorem-weighted-tests-and-the-size-of-a-finite-model) the price of interpolating on the slices of a finite Blaschke product is at most a double logarithm of its degree times $K_z(F)$. Both factors matter in passing to arbitrary rows.

Let $F$ be a row of $m$ polynomials with $\delta\le |F|\le1$ on the bidisk. Use the bidisk algebra $A={A(\mathbb D^2)}$ of continuous functions on the closed bidisk, holomorphic in the interior. For $a\in{\mathbb D}$ consider probability measures on $\mathbb T^2$ satisfying

$$
\int (z-a)u(z,w){\,d}\mu(z,w)=0\qquad(u\in A).
$$

 Denote their set by $\mathcal M_a$ and put

$$
K_z(F)=\sup_{a\in{\mathbb D}}\ \sup_{\mu\in\mathcal M_a}
             \inf_{\substack{G\in A^m\\ FG=1}}
                            \left(\int |G|^2{\,d}\mu\right)^{1/2}.
$$

 Use Euclidean vector norms. Write $L(n)=1+\log(1+\log(1+n))$.

<a id="theorem-weighted-tests-and-the-size-of-a-finite-model"></a>

#### Theorem 2.2.1.

 Let $B$ be any finite Blaschke product of degree $n\ge1$. There are bounded holomorphic $U,G$ on the bidisk with

$$
BU+FG=1,\qquad
       \boxed{\quad {\left\|U\right\|_{\infty}}+{\left\|G\right\|_{\infty}}\le C K_z(F)L(n).\quad}
$$

 Here $B=B(z)$ and $C$ is absolute. The same bound for $G$ alone solves $FG=1$ at any number of points on at most $n$ vertical slices. If the degree of $F$ in $z$ is at most $n$, then

$$
\inf_{FG=1}{\left\|G\right\|_{\infty}}\le C(m,\delta) K_z(F)L(n).
$$

The double logarithm measures the loss relative to a restricted weighted problem. We do not have a uniform bound on $K_z(F)$, or a proof that the factor $L(n)$ can be dropped here.

<a id="subsection-weighted-tests-and-the-size-of-a-positive-real-part"></a>

### (i) A positive real part

There is at least one solution in $A^m$. Every character of $A$ evaluates on the closed bidisk, by polynomial density and the coordinate values. The maximal ideal theorem applies. An analytic solution bounded in the open bidisk can be dilated slightly and divided by its new pairing with $F$, at an arbitrarily small increase in norm. In particular

$$
1\le 1/\min |F|\le K_z(F)\le\inf_{FG=1}{\left\|G\right\|_{\infty}} .
$$

 For the lower bound use products of disk harmonic measures at $a,b$, which lie in $\mathcal M_a$, and average $G$.

<a id="proposition-a-positive-real-part"></a>

#### Proposition 2.2.2.

 If $K>K_z(F)$, for each $a\in{\mathbb D}$ there are $G\in A^m$ and $H\in A$ satisfying

<a id="equation-weighted-tests-and-the-size-of-a-a-positive-real-part"></a>

$$
FG=1,\qquad H(a,w)=K^2,\qquad |G|^2<{\operatorname{Re}} H
                               \quad\text{on }\overline{\mathbb D}^2 .
\tag{2.2.1}
$$

 Conversely [(2.2.1)](#equation-weighted-tests-and-the-size-of-a-a-positive-real-part) implies $K_z(F)\le K$.

Indeed, in $C(\mathbb T^2,\mathbb R)$ take all functions majorizing

$$
|G|^2+{\operatorname{Re}}((z-a)u),\qquad FG=1,\quad u\in A .
$$

 They form a convex set. If it misses the open set of functions strictly below $K^2$, separation gives a nonzero positive functional by upward closure. Normalize to a probability. Varying $u$ forces that probability to lie in $\mathcal M_a$. The infimum over $G$ then contradicts the choice of $K$. Take $H=K^2-(z-a)u$ and use subharmonicity in each variable.

Conversely $H-K^2$ is divisible by $z-a$ in $A$, by the Cauchy formula in $z$ near $a$. Integrate [(2.2.1)](#equation-weighted-tests-and-the-size-of-a-a-positive-real-part). $\square$

<a id="subsection-weighted-tests-and-the-size-of-a-contractive-error-in-the-equation"></a>

### (ii) A contractive error in the equation

For $K>K_z(F)$ and each $a\in{\mathbb D}$ there exist a scalar $\varphi\in A$ and a column $V\in A^m$ satisfying

<a id="equation-weighted-tests-and-the-size-of-a-a-contractive-error-in-the-equation"></a>

$$
\varphi(a,w)=0,\qquad 1-\varphi=FV,\qquad
                 |V|^2\le K^2(1-|\varphi|^2).
\tag{2.2.2}
$$

 Use [(2.2.1)](#equation-weighted-tests-and-the-size-of-a-a-positive-real-part) and set

$$
\varphi=\frac{H-K^2}{H+K^2},\qquad V=(1-\varphi)G .
$$

 In particular ${\left\|\varphi\right\|_{\infty}}<1$ in this construction. Conversely [(2.2.2)](#equation-weighted-tests-and-the-size-of-a-a-contractive-error-in-the-equation) with ${\left\|\varphi\right\|_{\infty}}<1$ gives the bound for $K_z(F)$ by dividing by $1-\varphi$ and using $H=K^2(1+\varphi)/(1-\varphi)$. A non-strict inequality in [(2.2.1)](#equation-weighted-tests-and-the-size-of-a-a-positive-real-part) suffices for this direction.

**A consequence for extremal measures.** Write $M=\inf_{FG=1}{\left\|G\right\|_{\infty}}$. Hahn–Banach on $A^m/\ker F$ and extension to the continuous columns on the torus give a norm-one functional $\int g^*(\,\cdot\,){\,d}\nu$ taking value $M$ on all solutions, with $\nu$ a probability and $|g|=1$ almost everywhere. We can choose the functional to annihilate $\ker F$, so by a minimizing sequence for $M$,

$$
\int g^*V{\,d}\nu=M\int(1-\varphi){\,d}\nu .
$$

 In detail, if $G_j$ minimizes then $G_j/M\to g$ in $L^2(\nu)$ by expanding the squared difference. Use $V-(1-\varphi)G_j\in\ker F$. With $q=\int(1-{\operatorname{Re}}\varphi){\,d}\nu$, [(2.2.2)](#equation-weighted-tests-and-the-size-of-a-a-contractive-error-in-the-equation) gives $Mq\le K\sqrt{2q}$. Thus

<a id="equation-weighted-tests-and-the-size-of-a-a-contractive-error-in-the-equation-2"></a>

$$
\int|1-\varphi|^2{\,d}\nu\le4K^2/M^2 .
\tag{2.2.3}
$$

 This holds for all choices in [(2.2.2)](#equation-weighted-tests-and-the-size-of-a-a-contractive-error-in-the-equation) under the same $\nu$.

<a id="subsection-weighted-tests-and-the-size-of-testing-a-hankel-operator-on-kernels"></a>

### (iii) Testing a Hankel operator on kernels

Use normalized circle measure $dm$ and normalized area $dA=dx\,dy/\pi$. Let $E,W$ be finite dimensional Hilbert spaces with fixed orthonormal bases. For a bounded measurable matrix $b:{\mathbb T}\to\mathcal L(E,W)$ define

$$
H_b h=P_-(b h),\qquad H_b:H^2(E)\longrightarrow H^2_-(W),
$$

 where $P_-$ takes strictly negative frequencies. Put $k_a(\zeta)=(1-|a|^2)^{1/2}/(1-\bar a\zeta)$. The transpose $b^{\mathsf T}$ uses no complex conjugation.

<a id="theorem-testing-a-hankel-operator-on-kernels"></a>

#### Theorem 2.2.3.

 Suppose for all $a\in{\mathbb D}$, $x\in E,\ y\in W$,

<a id="equation-weighted-tests-and-the-size-of-a-testing-a-hankel-operator-on-kernels"></a>

$$
\left\|H_b k_a x\right\|_2\le K|x|,\qquad
         \left\|H_{b^{\mathsf T}} k_a y\right\|_2\le K|y| .
\tag{2.2.4}
$$

 For any finite Blaschke product $B$ of degree $n\ge1$ let $\mathcal K_B(E)=H^2(E)\ominus BH^2(E)$. Then

<a id="equation-weighted-tests-and-the-size-of-a-testing-a-hankel-operator-on-kernels-2"></a>

$$
\boxed{\quad\left\|H_b h\right\|_2\le C K L(n)\left\|h\right\|_2
                          \qquad(h\in\mathcal K_B(E)).\quad}
\tag{2.2.5}
$$

 The constant is absolute. [§2.2(xvi)](#subsection-weighted-tests-and-the-size-of-the-cost-for-general-matrix-symbols) shows the order is sharp for general matrix symbols.

**Background.** For the distinction between different notions of operator oscillation and boundedness of Hankel operators see Rydhe on vectorial Hankel operators [[40]](../references.md#ref-rydhe) and Blasco and Pott on dyadic operator BMO [[3]](../references.md#ref-blasco-pott). We give the argument for [(2.2.5)](#equation-weighted-tests-and-the-size-of-a-testing-a-hankel-operator-on-kernels-2), keeping track of the number of zeros of $B$ instead of a matrix dimension.

<a id="subsection-weighted-tests-and-the-size-of-two-estimates-on-fixed-vectors"></a>

### (iv) Two estimates on fixed vectors

Normalize $K=1$ by scaling, using a limit for $K=0$. Let $C(z)$ be the analytic matrix from $W$ to $E$ given by the strictly positive part of $b^*$. In estimates write $\lesssim$ for an absolute constant. The negative part of $b$ is $C^*$, so

$$
H_b(k_a x)(\zeta)=k_a(\zeta)
                  \big(C(\zeta)^*-C(a)^*\big)x .
$$

 Indeed the right side has only negative indices by expanding the kernel and checking one monomial at a time. Use the same identity with the transpose and conjugated vectors. With $d\omega_a=|k_a|^2 dm$, [(2.2.4)](#equation-weighted-tests-and-the-size-of-a-testing-a-hankel-operator-on-kernels) becomes

<a id="equation-weighted-tests-and-the-size-of-a-two-estimates-on-fixed-vectors"></a>

$$
\int |(C-C(a))y|^2{\,d}\omega_a\le|y|^2,\qquad
 \int |(C^*-C(a)^*)x|^2{\,d}\omega_a\le|x|^2 .
\tag{2.2.6}
$$

Let $d(z)=1-|z|$, let $I$ denote an arc of normalized length $|I|$, and let $Q_I=\{r\zeta:\zeta\in I,\ d(r\zeta)\le|I|\}$. For $T(z)=C'(z)$ or $C'(z)^*$ we have

<a id="equation-weighted-tests-and-the-size-of-a-two-estimates-on-fixed-vectors-2"></a>

$$
\int_{Q_I} |T(z)v|^2 d(z){\,d} A(z)\lesssim |I|\,|v|^2,\qquad
                       {\left\|T(z)\right\|}\lesssim 1/d(z).
\tag{2.2.7}
$$

 For the first estimate use Green's formula for the analytic vector $Cy$ or $C^{\mathsf T}\bar x$ after a disk automorphism. It bounds the integral of the derivative squared against $\log |(1-\bar a z)/(z-a)|^2$ by the variance in [(2.2.6)](#equation-weighted-tests-and-the-size-of-a-two-estimates-on-fixed-vectors). This formula follows as well by integrating the squared Taylor series after the change of variable. Take $a$ at depth $|I|$ under the midpoint. On $Q_I$ the logarithm is at least $(1-|a|^2)(1-|z|^2)/|1-\bar a z|^2\gtrsim d(z)/|I|$. The derivative estimate follows from the first Taylor coefficient after recentering.

<a id="subsection-weighted-tests-and-the-size-of-counting-intervals-under-an-arc"></a>

### (v) Counting intervals under an arc

Take a finite family ${\mathcal D}$ of dyadic arcs closed under ancestors, with

$$
\sum_{\substack{I\in{\mathcal D}\\I\subset J}}|I|\le P|J|
                \qquad(J\text{ dyadic}),\qquad P\ge1 .
$$

 An inclusion under a sum permits equality. Suppose positive matrices $A_I$ satisfy

<a id="equation-weighted-tests-and-the-size-of-a-counting-intervals-under-an-arc"></a>

$$
\sum_{\substack{I\in{\mathcal D}\\I\subset J}} A_I
                                      \le |J|\,\mathrm{Id}.
\tag{2.2.8}
$$

 For a vector function $u\in L^2$ let $u_I=\operatorname{av}_I u$. We claim

<a id="equation-weighted-tests-and-the-size-of-a-counting-intervals-under-an-arc-2"></a>

$$
\sum_{I\in{\mathcal D}}|A_I^{1/2}u_I|^2
                  \lesssim (1+\log P)^2\left\|u\right\|_2^2 .
\tag{2.2.9}
$$

Choose a power of two $q$ with $2P\le q<4P$. Call the intervals in ${\mathcal D}$ with depths divisible by $q$ the top intervals. The immediate next top intervals under any one $J$ have total length at most $|J|/2$. Their ancestors over the previous $q$ levels belong to ${\mathcal D}$ and cost at least $q$ times this total. Thus the sets obtained by removing these next tops from $J$ are disjoint and have size at least $|J|/2$.

Group the intervals under the most recent top $J$, including that top. By [(2.2.8)](#equation-weighted-tests-and-the-size-of-a-counting-intervals-under-an-arc) the contribution using $u_J$ in place of each $u_I$ costs at most

$$
\sum_{J\text{ top}} |J|\,|u_J|^2\lesssim\left\|u\right\|_2^2
$$

 by the scalar dyadic maximal inequality applied to $|u|$. We estimate the remaining differences in each group.

<a id="subsection-weighted-tests-and-the-size-of-grouping-pairs-of-depths"></a>

### (vi) Grouping pairs of depths

In a group write the local depths as $0,\ldots,q-1$. For $k=0,\ldots,q-1$ let $d_k$ be the martingale difference between the two children and their parent at depth $k$, supported on the parents in this group. Over all groups the functions $d_k$ so formed are orthogonal, since each Haar difference is used at most once.

For an interval $I$ of local depth $l$, $u_I-u_J$ is the value on $I$ of $\sum_{k<l}d_k$. Consider the map from these differences to the vector of outputs $A_I^{1/2}(u_I-u_J)$ with the square sum norm. Restrict the inputs to a set of depths $k<s$ and outputs to depths $l\ge s$. For $v$ the sum of those inputs, the restricted map has squared norm on that input at most

$$
\sum_{\substack{H\subset J\\
                     \text{local depth }s}} |H|\,|v_H|^2
                                  \le\left\|v\right\|_2^2
$$

 by [(2.2.8)](#equation-weighted-tests-and-the-size-of-a-counting-intervals-under-an-arc), since $v$ is constant on each such $H$.

Split the ordered depth list into equal halves, putting input indices in the first and output indices in the second. Repeat inside each half. Each pair $k<l$ occurs just once. At each generation of this splitting the input sets are disjoint and the output sets are disjoint. The preceding estimate thus bounds the map for that generation by one, using orthogonality of the inputs. The triangle inequality gives $\log_2 q$ for the sum of all generations. Square and sum over the top intervals, using the orthogonality just noted. Together with the constant contributions this proves [(2.2.9)](#equation-weighted-tests-and-the-size-of-a-counting-intervals-under-an-arc-2). $\square$

<a id="subsection-weighted-tests-and-the-size-of-from-boundary-averages-to-interior-values"></a>

### (vii) From boundary averages to interior values

Put $W_I=\{r\zeta:\zeta\in I,\ |I|/2<1-r\le |I|\}$. For any vector $u\in H^2$ one has

<a id="equation-weighted-tests-and-the-size-of-a-from-boundary-averages-to-interior-values"></a>

$$
\sum_I |I|\sup_{z\in W_I}|u(z)-u_I|^2\lesssim\left\|u\right\|_2^2,
\tag{2.2.10}
$$

 over all dyadic intervals.

Here are details to keep [(2.2.10)](#equation-weighted-tests-and-the-size-of-a-from-boundary-averages-to-interior-values) independent of the vector dimension. Ignore the constant and split the Taylor series into polynomials $u_j$ with degrees in $[2^j,2^{j+1})$. For a fixed level $|I|=s=2^{-l}$ and $j\le l$, the square root of its sum in [(2.2.10)](#equation-weighted-tests-and-the-size-of-a-from-boundary-averages-to-interior-values) for $u_j$ alone is at most $C_0 s\,2^j\left\|u_j\right\|_2$, with $C_0$ absolute. Indeed integrate the derivative between two points of the closed box $Q_I$, along a radius and an arc. The square of its supremum there is bounded by the integral of $|u_j'|^2$ on the $s$-neighborhood divided by $s^2$, up to an absolute factor, by the submean inequality. These neighborhoods overlap a bounded number of times. Their union has radial thickness $O(s)$ and on radii up to $1+s$ the circle norm of $u_j'$ is at most $C_0 2^j\left\|u_j\right\|_2$ by the degree bound. This proves the assertion.

For $j>l$, the same submean argument with radii $s/8$ about points of $W_I$ gives

$$
\sum_{|I|=s}|I|\sup_{W_I}|u_j|^2
                            \lesssim \mathrm e^{-c s2^j}\left\|u_j\right\|_2^2.
$$

 The averaging disks stay at depths at least $3s/8$, so the missing low powers give the displayed decay.

<a id="subsection-weighted-tests-and-the-size-of-the-high-frequencies-in-an-arc-average"></a>

### (viii) The high frequencies in an arc average

Take a circle primitive $v_j$ of $u_j$, with derivative in the normalized angle and mean zero. Then $\left\|v_j\right\|_2\lesssim 2^{-j}\left\|u_j\right\|_2$. For $j>l$, the values at the endpoints $\xi$ of the arcs at level $l$ satisfy

$$
\sum_\xi |v_j(\xi)|^2\lesssim 2^j\left\|v_j\right\|_2^2 .
$$

 Use disjoint intervals of length $2^{-j-1}$ about these points. On each one, the fundamental theorem of calculus and Cauchy–Schwarz bound the squared value by a constant times $2^j\int |v_j|^2+2^{-j}\int |v_j'|^2$. Sum and use the degree.

Consequently

$$
\sum_{|I|=s}|I|\,|(u_j)_I|^2\lesssim (s2^j)^{-1}\left\|u_j\right\|_2^2.
$$

 The square roots of the three estimates give a summable convolution kernel in $l-j$. The triangle inequality at each level followed by the $\ell^2$ convolution inequality proves [(2.2.10)](#equation-weighted-tests-and-the-size-of-a-from-boundary-averages-to-interior-values), first for polynomials and then by approximation.

**Combining [(2.2.7)](#equation-weighted-tests-and-the-size-of-a-two-estimates-on-fixed-vectors-2)–[(2.2.10)](#equation-weighted-tests-and-the-size-of-a-from-boundary-averages-to-interior-values).** For $T=C'$ or $C'^*$ and any family ${\mathcal D}$ as in [§2.2(v)](#subsection-weighted-tests-and-the-size-of-counting-intervals-under-an-arc),

<a id="equation-weighted-tests-and-the-size-of-a-the-high-frequencies-in-an-arc"></a>

$$
\int_{\bigcup_{I\in{\mathcal D}} W_I}|T(z)u(z)|^2 d(z){\,d} A(z)
                  \lesssim (1+\log P)^2\left\|u\right\|_2^2 .
\tag{2.2.11}
$$

 Indeed take $A_I=\int_{W_I}T^* T\, d(z){\,d} A(z)$, after dividing by an absolute constant to obtain [(2.2.8)](#equation-weighted-tests-and-the-size-of-a-counting-intervals-under-an-arc). The error on replacing $u$ by $u_I$ costs at most the left side of [(2.2.10)](#equation-weighted-tests-and-the-size-of-a-from-boundary-averages-to-interior-values) times a constant by the second bound in [(2.2.7)](#equation-weighted-tests-and-the-size-of-a-two-estimates-on-fixed-vectors-2). The same proof works with $u$ replaced by $\bar u$.

<a id="subsection-weighted-tests-and-the-size-of-a-length-on-the-circle"></a>

### (ix) A length on the circle

Let $a_1,\ldots,a_n$ be the zeros of $B$, with repetitions. On the circle put

$$
r(\xi)=\left(1+\sum_{j=1}^n |1-\bar a_j\xi|^{-1}\right)^{-1}.
$$

 This is Lipschitz with constant one in arc length in radians, by differentiating and bounding the sum of squares by the square of the sum.

Call $I$ active when

$$
|I|>10^{-4}\inf_I r .
$$

 The active dyadic intervals form a finite family closed under ancestors. The inactive intervals maximal under inclusion, denoted $J$, partition the circle up to endpoints. The active family has packing constant

<a id="equation-weighted-tests-and-the-size-of-a-a-length-on-the-circle"></a>

$$
P\lesssim 1+\log(1+n).
\tag{2.2.12}
$$

 In fact at each depth the number of active intervals is at most $C_0(1+n)^2$. If $s=|I|\ge10^{-5}$ this holds by counting all arcs. Otherwise at some point of the arc one of the $n$ distances $|\xi-a_j|$ is at most $2\cdot10^4 n s$, by the defining inequality. For each $j$ this includes at most $C_0(1+n)$ intervals. Under any fixed dyadic arc $H$, the total length at relative level $l$ is therefore at most

$$
|H|\min(1,C_0(1+n)^2\,2^{-l}).
$$

 Summing proves [(2.2.12)](#equation-weighted-tests-and-the-size-of-a-a-length-on-the-circle).

Thus [(2.2.11)](#equation-weighted-tests-and-the-size-of-a-the-high-frequencies-in-an-arc) on the active region costs at most $C_0 L(n)^2$ in the squared estimate. The rest of the disk is a disjoint union, up to area zero, of the boxes $Q_J$. We use analytic continuation on those boxes.

<a id="subsection-weighted-tests-and-the-size-of-analytic-continuation-across-a-short-arc"></a>

### (x) Analytic continuation across a short arc

Fix $h\in\mathcal K_B(E)$. It is rational with possible poles only at the reflected zeros of $B$, including infinity. Indeed multiplication by a single Blaschke factor has range the functions vanishing at its zero, by isometric division on the circle. Use the orthogonal decomposition $\mathcal K_{B_1 B_2}=\mathcal K_{B_1}\oplus B_1\mathcal K_{B_2}$ and the reproducing kernel for the single factor. The boundary function

$$
\widetilde h(\xi)=\bar\xi B(\xi)\overline{h(\xi)}
$$

 belongs to $H^2(E)$ since $\bar B h$ has strictly negative frequencies. Its boundary norm equals $|h|$. By reflection we have, outside the circle,

$$
h(z)=\frac{B(z)}z\overline{\widetilde h(1/\bar z)} .
$$

Let $J$ be maximal inactive with midpoint $\xi$, $s=|J|$. In $|z-\xi|\le200s$ there are no poles and $|B(z)|\lesssim1$. Indeed each $|\xi-a_j|\ge r(\xi)\ge10^4s$. The modulus of the $j$-th factor is at most $(1+200s/|\xi-a_j|)/(1-200s/|\xi-a_j|)$. Use the sum defining $r$ to bound the product.

Let $\mathcal M$ denote the uncentered maximal operator on the circle and put $m_J=\inf_{\eta\in J}\mathcal M(|h|)(\eta)$. Then

<a id="equation-weighted-tests-and-the-size-of-a-analytic-continuation-across-a-short-arc"></a>

$$
\sup_{|z-\xi|\le 100s}|h(z)|\lesssim m_J .
\tag{2.2.13}
$$

 Here the maximal operator uses averages over all arcs that contain the point. We give the area argument in [§2.2(xi)](#subsection-weighted-tests-and-the-size-of-estimates-on-the-inactive-boxes).

<a id="subsection-weighted-tests-and-the-size-of-estimates-on-the-inactive-boxes"></a>

### (xi) Estimates on the inactive boxes

The integral of $|h|$ on $|z-\xi|\le 200s$ is at most $C_0s^2m_J$. In the interior use the Poisson average of $|h|$ on the circle. For boundary points within $1000s$ of $\xi$, integrate the Poisson kernel over the angular variable first, at cost at most one, and use the maximal average on the enlarged arc. For points at distances between $2^k1000s$ and $2^{k+1}1000s$ the kernel is bounded by $C_0 2^{-2k}/s$. Summing the resulting geometric series gives the asserted estimate. The exterior part follows by reflection in the circle, with bounded Jacobian, using the same argument for $\widetilde h$. The submean inequality proves [(2.2.13)](#equation-weighted-tests-and-the-size-of-a-analytic-continuation-across-a-short-arc).

It follows from Cauchy's formula that $|h'|\lesssim m_J/s$ on $Q_J$. Moreover on that box one can write

$$
h(z)=\sum_{l\ge0} v_l\left(\frac{z-\xi}{50s}\right)^l,
                  \qquad |v_l|\lesssim m_J ,
$$

 where the powers have modulus at most $2^{-l}$. By [(2.2.7)](#equation-weighted-tests-and-the-size-of-a-two-estimates-on-fixed-vectors-2) on each fixed vector $v_l$ and the triangle inequality,

<a id="equation-weighted-tests-and-the-size-of-a-estimates-on-the-inactive-boxes"></a>

$$
\int_{Q_J}|C'(z)^*h(z)|^2 d(z){\,d} A(z)\lesssim s\,m_J^2 .
\tag{2.2.14}
$$

 Also for any vector polynomial $g$, using $\|C'\|\lesssim 1/d$,

<a id="equation-weighted-tests-and-the-size-of-a-estimates-on-the-inactive-boxes-2"></a>

$$
\int_{Q_J}|g|\,{\left\|C'\right\|}\,|h'|\,d(z){\,d} A(z)
                \lesssim s\,m_J \inf_J\mathcal M(|g|).
\tag{2.2.15}
$$

 This uses the interior area estimate just proved for $g$. The disjoint arcs $J$ allow summation of [(2.2.14)](#equation-weighted-tests-and-the-size-of-a-estimates-on-the-inactive-boxes)–[(2.2.15)](#equation-weighted-tests-and-the-size-of-a-estimates-on-the-inactive-boxes-2) by the $L^2$ maximal inequality.

<a id="subsection-weighted-tests-and-the-size-of-the-two-terms-of-the-area-integral"></a>

### (xii) The two terms of the area integral

For a vector polynomial $g$ with values in $W$, test the negative part against $\zeta g$ using bilinear pairing. The resulting quantity is

<a id="equation-weighted-tests-and-the-size-of-a-the-two-terms-of-the-area"></a>

$$
\begin{aligned}
 &\int_{\mathbb T}(\zeta g(\zeta))^{\mathsf T} C(\zeta)^*h(\zeta){{\,d} m}(\zeta)\\
 &\quad=\int_{\mathbb D}\big((zg)'{}^{\mathsf T} C'^*h
                    +(zg)^{\mathsf T} C'^*h'\big)
                                  \log(1/|z|^2){\,d} A(z).
 \end{aligned}
\tag{2.2.16}
$$

 This is Green's formula for the products of entries of $zg$ and $h$ paired against the entries of $C$. It follows by Taylor coefficients, since the first product vanishes at zero. All scalar factors in the products have the required Hardy norms by rationality of $h$ and the $H^2$ entries of $C$.

On $|z|\le1/2$, the derivative bound [(2.2.7)](#equation-weighted-tests-and-the-size-of-a-two-estimates-on-fixed-vectors-2), the bounds for values and first derivatives by the $H^2$ norms, and integrability of the logarithm suffice. Elsewhere the logarithm is comparable to $d(z)$. For the first term use Cauchy–Schwarz with

$$
\int_{\mathbb D} |(zg)'|^2 d(z){\,d} A(z)\lesssim\left\|g\right\|_2^2
$$

 and [(2.2.11)](#equation-weighted-tests-and-the-size-of-a-the-high-frequencies-in-an-arc)–[(2.2.12)](#equation-weighted-tests-and-the-size-of-a-a-length-on-the-circle), [(2.2.14)](#equation-weighted-tests-and-the-size-of-a-estimates-on-the-inactive-boxes) for $C'^* h$. For the second term on the active region apply [(2.2.11)](#equation-weighted-tests-and-the-size-of-a-the-high-frequencies-in-an-arc)–[(2.2.12)](#equation-weighted-tests-and-the-size-of-a-a-length-on-the-circle) to $C'\overline{zg}$, and use the squared derivative estimate for $h$. On the inactive boxes use [(2.2.15)](#equation-weighted-tests-and-the-size-of-a-estimates-on-the-inactive-boxes-2). The total is at most an absolute constant times $L(n)\left\|h\right\|_2\left\|g\right\|_2$.

Taking the supremum over the polynomials of norm one proves [(2.2.5)](#equation-weighted-tests-and-the-size-of-a-testing-a-hankel-operator-on-kernels-2) by density. This finishes [Theorem 2.2.3](#theorem-testing-a-hankel-operator-on-kernels). $\square$

<a id="subsection-weighted-tests-and-the-size-of-an-inner-matrix-and-its-kernel-space"></a>

### (xiii) An inner matrix and its kernel space

Let $E$ be finite dimensional and $\Phi$ an analytic contractive matrix on $E$ with unitary boundary values almost everywhere. For $u\in A$ put $u_\Phi(t)=u(t,\Phi(t))$. This is a contractive homomorphism by diagonalizing the unitary matrices on the circle, using the maximum principle for polynomials, and then uniform approximation. For matrices of functions the same bound holds.

Set $R=F_\Phi$, a row mapping $E^m$ into $E$, and $D=G_\Phi$ for some solution $G\in A^m$. We have $RD=I$. The shift-invariant space $\ker M_R\subset H^2(E^m)$ is the range of an isometric multiplier $\Theta$ from $H^2(W)$. Indeed, take the wandering space

$$
W=\ker M_R\ominus t\ker M_R .
$$

 Its nonnegative shifts are orthogonal and span by telescoping the projections, as the intersection of the shifted spaces is zero. An orthonormal basis of $W$, written as columns of $\Theta$, gives $\Theta^*\Theta=I$ almost everywhere by taking Fourier coefficients. It follows that $\dim W\le m\dim E$, and gives the isometric multiplier.

Almost everywhere ${\operatorname{ran}}\Theta=\ker R$ pointwise. One inclusion follows from $R\Theta=0$. For the other, the analytic columns of $I-D R$ belong to $\ker M_R$ and span $\ker R$ at the boundary.

**Notation.** Write $b=\Theta^*D$ on the circle. Changing $G$ changes $D$ by a matrix with columns in $\ker M_R$, so the corresponding change of $b$ is analytic and bounded. Both Hankel operators in [(2.2.4)](#equation-weighted-tests-and-the-size-of-a-testing-a-hankel-operator-on-kernels) are independent of the choice.

<a id="subsection-weighted-tests-and-the-size-of-why-the-same-scalar-bound-works-twice"></a>

### (xiv) Why the same scalar bound works twice

The least $H^2$-norm solution of $R v=h$ is

$$
v=Dh-\Theta P_+(b h)
          =(I-\Theta\Theta^*)D h+\Theta H_b h ,
$$

 where $P_+=I-P_-$. Indeed the first expression subtracts the orthogonal projection onto $\ker M_R$. On the circle the two summands in the second expression are orthogonal pointwise. The first uses the pointwise minimum length solution, so

<a id="equation-weighted-tests-and-the-size-of-a-why-the-same-scalar-bound-works"></a>

$$
\left\|v\right\|_2^2\le (\min|F|)^{-2}\left\|h\right\|_2^2+\left\|H_b h\right\|_2^2,
\tag{2.2.17}
$$

 by simultaneous diagonalization on the circle.

**First test.** Given $|x|=1$ in $E$, integrate the positive functional

$$
u\longmapsto x^* u(\zeta,\Phi(\zeta)) x
$$

 on continuous torus functions against $d\omega_a(\zeta)$, using the spectral calculus of the unitary $\Phi(\zeta)$. This gives a probability $\mu\in\mathcal M_a$ by the mean property for $u_\Phi$ when $u\in A$. Thus

$$
\left\|H_b k_a x\right\|_2^2\le\left\|D k_a x\right\|_2^2
                                   =\int|G|^2{\,d}\mu .
$$

 Take the infimum over $G$.

**Transpose test.** For a unit vector $y\in W$ use the same probability construction with $x$ replaced by the $m$ components of $\Theta(\zeta)\bar y$, adding the $m$ functionals. Its total mass is one. We verify membership in $\mathcal M_a$ and the bound in [§2.2(xv)](#subsection-weighted-tests-and-the-size-of-invariance-under-scalar-functions).

<a id="subsection-weighted-tests-and-the-size-of-invariance-under-scalar-functions"></a>

### (xv) Invariance under scalar functions

For $u\in A$ let $U$ act diagonally by $u_\Phi$ on $E^m$. Then $R U=u_\Phi R$. Thus $U\Theta$ has columns in $\ker M_R$, and $\Theta^* U\Theta$ is analytic and bounded on the circle in the sense of boundary values. The new probability $\mu$ satisfies

$$
\int (z-a)u{\,d}\mu
          =\int_{\mathbb T}(\zeta-a)(\bar y)^*
                 \Theta^*U\Theta\,\bar y{\,d}\omega_a(\zeta)=0 .
$$

 Moreover

$$
\left\|H_{b^{\mathsf T}} k_a y\right\|_2^2
         \le\int_{\mathbb T} |D^*\Theta\bar y|^2{\,d}\omega_a
         \le\int |G|^2{\,d}\mu .
$$

 For the second inequality use the simultaneous spectral decomposition and Cauchy–Schwarz in the $m$ components on each spectral subspace. Taking the infimum proves [(2.2.4)](#equation-weighted-tests-and-the-size-of-a-testing-a-hankel-operator-on-kernels) with $K=K_z(F)$ for both tests. Different scalar solutions are allowed for all these tests.

**Conclusion.** By [Theorem 2.2.3](#theorem-testing-a-hankel-operator-on-kernels) and [(2.2.17)](#equation-weighted-tests-and-the-size-of-a-why-the-same-scalar-bound-works), every $h\in\mathcal K_B(E)$ has a solution

<a id="equation-weighted-tests-and-the-size-of-a-invariance-under-scalar-functions"></a>

$$
F(t,\Phi(t))v(t)=h(t),\qquad
                  \left\|v\right\|_2\le C_0 K_z(F)L(n)\left\|h\right\|_2,
\tag{2.2.18}
$$

 with $C_0$ absolute. This proof uses every row length, including the case of more than two generators. If $W=0$ simply omit the Hankel term.

<a id="subsection-weighted-tests-and-the-size-of-the-cost-for-general-matrix-symbols"></a>

### (xvi) The cost for general matrix symbols

Here is the example from [§34.5(i)](operator-ideals-and-matrix-errors.md#subsection-derivative-and-distance-tests-on-matrices-two-lower-bounds-can-still-lose-a-logarithm), used directly as a Hankel symbol. For $p\ge2$ take

$$
D(t)=\operatorname{diag}(t^{2^j})_{1\le j\le p},\qquad
 M_{ij}=\begin{cases}1/(j-i)&j>i,\\0&j\le i.\end{cases}
$$

 Let $C=D M D$, $b=C^*$. We check [(2.2.6)](#equation-weighted-tests-and-the-size-of-a-two-estimates-on-fixed-vectors) up to an absolute constant. The same proof works with $M^{\mathsf T}$, giving both inequalities there.

At $a\in{\mathbb D}$, $r=|a|$, split the indices into low and high according as $2^j(1-r)\le1$ or $>1$. Each off-diagonal block has bounded norm. The nonzero one, ordered outwards from the split, has entries $1/(i+j+1)$ starting at $i,j=0$. Use the Schur test with weights $(j+1)^{-1/2}$, splitting the sum at $i$. Multiplying by the diagonal contractions preserves this bound.

On the low block take the difference of the two products at $\zeta,a$ one diagonal factor at a time. The squared Hilbert–Schmidt norm of the difference is bounded by a constant times

$$
\sum_{j\ {\rm low}}|\zeta^{2^j}-a^{2^j}|^2
$$

 by the row and column lengths of $M$. The integral against $d\omega_a$ is bounded by $2(1-r)\sum_{\rm low}2^j$ times a constant, hence is bounded.

<a id="subsection-weighted-tests-and-the-size-of-a-polynomial-vector-that-detects-the-norm"></a>

### (xvii) A polynomial vector that detects the norm

On the high block the variance on a fixed vector is at most the second moment. The first diagonal factor is unitary on the circle. The entries of the average of $D^* M_{\rm high}^* M_{\rm high} D$ restricted to this block are bounded in absolute value by

$$
C_0 r^{|2^i-2^j|}
$$

 by the column lengths. Use value 1 for the power on the diagonal. If $k$ is the number of low indices, then for $i>j>k$

$$
r^{2^i-2^j}\le\exp(-(1-r)2^{i-1})
                              \le\exp(-2^{i-k-2}).
$$

 This is summable even with multiplicity $i-k$. The same holds with the indices exchanged. The Schur test bounds the moment, finishing [(2.2.6)](#equation-weighted-tests-and-the-size-of-a-two-estimates-on-fixed-vectors).

Now choose a unit vector $x$ attaining the norm of $M^*$, and let $h=D x$. With $n=2^p+1$ we have $h\in\mathcal K_{t^n}(\mathbb C^p)$, and

$$
H_b h=D^* M^*x,\qquad
             \left\|H_b h\right\|_2={\left\|M\right\|}\ge c\log(p+1)\gtrsim L(n).
$$

 For the lower bound on $M$ test it on the normalized all-ones vector, retaining the first half of its output coordinates. This proves the claimed order for [Theorem 2.2.3](#theorem-testing-a-hankel-operator-on-kernels).

The example tests general Hankel symbols subject to [(2.2.4)](#equation-weighted-tests-and-the-size-of-a-testing-a-hankel-operator-on-kernels). Realizing this loss for the symbols of [§2.2(xiii)](#subsection-weighted-tests-and-the-size-of-an-inner-matrix-and-its-kernel-space) would require a further argument. In particular this example gives no lower bound on the corona cost of a bidisk row.

<a id="subsection-weighted-tests-and-the-size-of-a-finite-dimensional-test"></a>

### (xviii) A finite dimensional test

Take commuting strict contractions $X,Y$ on a finite dimensional Hilbert space $E$, with $B(X)=0$. We prove from [(2.2.18)](#equation-weighted-tests-and-the-size-of-a-invariance-under-scalar-functions) that the row $F(X,Y)$ has a right inverse of norm at most $C_0 K_z(F)L(n)$. For $Z=X,Y$ put $D_Z=(I-ZZ^*)^{1/2}$. The map

$$
Jx=\sum_{k\ge0}t^k D_X X^{*k}x
$$

 is isometric into $H^2(E)$ by telescoping. We have $JX^*=M_t^*J$ and $M_B^*J=J B(X)^*=0$. Thus $J$ takes values in $\mathcal K_B(E)$.

The following assignment preserves norms by expansion and commutativity of the adjoints. Extend it to a unitary by matching orthogonal complements.

$$
\begin{pmatrix} A_0 & B_0\\ C_0'&D_0\end{pmatrix}
         \binom{D_X x}{D_Y X^*x}
           =\binom{D_X Y^*x}{D_Y x}.
$$

 Define

$$
\Phi(t)= A_0^*+t(C_0')^*(I-t D_0^*)^{-1} B_0^* .
$$

 For $q=(I-tD_0^*)^{-1}B_0^* v$, the adjoint unitary takes $(v,t q)$ into $(\Phi(t)v,q)$. This proves contractivity and unitarity on the circle except possibly at finitely many points.

Iterating the second block identity and using that $X$ is strict gives

$$
D_X Y^*x=A_0D_X x+
          \sum_{j\ge1} B_0 D_0^{j-1}C_0' D_X X^{*j}x .
$$

 Using this also for $X^{*k}x$ proves $JY^*=M_\Phi^*J$.

<a id="subsection-weighted-tests-and-the-size-of-a-positive-matrix-decomposition"></a>

### (xix) A positive matrix decomposition

Apply [(2.2.18)](#equation-weighted-tests-and-the-size-of-a-invariance-under-scalar-functions) to $h=Jx$ and take $J^*$ on every component. This gives a solution for $F(X,Y)$ with right side $x$ and the same bound. Equivalently, with $D_*=C_0 K_z(F)L(n)$,

<a id="equation-weighted-tests-and-the-size-of-a-a-positive-matrix-decomposition"></a>

$$
{\left\|F(X,Y)^*x\right\|}\ge D_*^{-1}{\left\|x\right\|} .
\tag{2.2.19}
$$

 Increasing the absolute constant if necessary gives $D_*\ge1$.

We recall the finite interpolation argument to explain the number of points allowed in [Theorem 2.2.1](#theorem-weighted-tests-and-the-size-of-a-finite-model). Choose any finite distinct $(z_i,w_i)\in\mathbb D^2$ with $B(z_i)=0$. Put $F_i=F(z_i,w_i)$, $\gamma=D_*^{-1}$. There are positive semidefinite matrices $P,Q$ with

<a id="equation-weighted-tests-and-the-size-of-a-a-positive-matrix-decomposition-2"></a>

$$
F_i F_j^*-\gamma^2=
          (1-z_i\bar z_j)P_{ij}+(1-w_i\bar w_j)Q_{ij}.
\tag{2.2.20}
$$

 In fact the cone on the right is closed, since the diagonals bound the matrices in any convergent sequence of sums. If [(2.2.20)](#equation-weighted-tests-and-the-size-of-a-a-positive-matrix-decomposition-2) fails, separation gives a Hermitian matrix $N$ such that $A\mapsto\sum_{ij} A_{ij}N_{ij}$ is negative on the left and nonnegative on the cone. Hence

$$
[(1-z_i\bar z_j)N_{ij}]\ge0,\qquad
          [(1-w_i\bar w_j)N_{ij}]\ge0 .
$$

 Multiplying the first matrix entrywise by $[(1-z_i\bar z_j)^{-1}]$ gives $N\ge0$ by the Schur product theorem. Add a sufficiently small positive multiple of the identity to make all three matrices positive definite, retaining strict negativity on the left.

<a id="subsection-weighted-tests-and-the-size-of-simultaneous-interpolation"></a>

### (xx) Simultaneous interpolation

Take independent vectors $x_i$ with $x_i^*x_j=N_{ij}$ and define on their span

$$
X^*x_i=\bar z_i x_i,\qquad Y^*x_i=\bar w_i x_i .
$$

 These give commuting strict contractions by the two strict matrix inequalities, and $B(X)=0$. With $x=\sum_i x_i$, the strict negativity is exactly $\left\|F(X,Y)^*x\right\|^2<\gamma^2\left\|x\right\|^2$, contrary to [(2.2.19)](#equation-weighted-tests-and-the-size-of-a-a-positive-matrix-decomposition). This proves [(2.2.20)](#equation-weighted-tests-and-the-size-of-a-a-positive-matrix-decomposition-2).

Choose Gram vectors $p_i,q_i$ for $P,Q$ with $p_i^*p_j=P_{ij}$ and $q_i^*q_j=Q_{ij}$. Set $v_i=(p_i,q_i)^{\mathsf T}$ in block notation and $Z(z,w)=\operatorname{diag}(zI,wI)$. By [(2.2.20)](#equation-weighted-tests-and-the-size-of-a-a-positive-matrix-decomposition-2) the rule

$$
\binom{F_i^*}{Z(z_i,w_i)^* v_i}
                          \longmapsto\binom{\gamma}{v_i}
$$

 preserves Gram matrices. Extend it by zero on the orthogonal complement of its initial span to obtain a contraction $U=\left(\begin{smallmatrix}A_1&B_1\\ C_1&D_1\end{smallmatrix}\right)$. Solving the second equation gives

$$
V=A_1^*+C_1^*(I-Z D_1^*)^{-1} Z B_1^*,\qquad F_i V(z_i,w_i)=\gamma.
$$

 This column is analytic in the bidisk and contractive. Indeed set $r=(I-Z D_1^*)^{-1} Z B_1^*$, $s=B_1^*+D_1^* r$. Then $r=Zs$ and $U^*(1,r)^{\mathsf T}=(V,s)^{\mathsf T}$, proving $|V|\le1$. Use $G=V/\gamma$ for the finite interpolation.

<a id="subsection-weighted-tests-and-the-size-of-recovering-the-prescribed-generator"></a>

### (xxi) Recovering the prescribed generator

For $B$ with simple zeros, take a countable dense subset of each vertical slice over a zero. Interpolate at the first $k$ points of an enumeration of their union. A locally uniformly convergent subsequence gives $G$ with ${\left\|G\right\|_{\infty}}\le D_*$ and $FG=1$ on all these slices.

Now $1-FG=B U$ with $U$ analytic. Division by the finite Blaschke product preserves the uniform norm when the quotient is analytic. Indeed on $|z|=r$ the minimum of $|B|$ tends to one as $r\uparrow1$. Apply the maximum principle at each $w$. Thus

$$
BU+FG=1,\qquad{\left\|U\right\|_{\infty}}\le1+D_* .
$$

 If zeros repeat, approximate the product locally uniformly by products of the same degree with distinct zeros. The bounds are uniform, so take a joint normal limit of both unknowns. This proves the first assertion of [Theorem 2.2.1](#theorem-weighted-tests-and-the-size-of-a-finite-model).

**A consequence in dimension $d$.** Any strict contraction of size $d$ is annihilated by a finite Blaschke product of degree $d$, using its eigenvalues with algebraic multiplicity and the Cayley–Hamilton theorem. Hence [(2.2.19)](#equation-weighted-tests-and-the-size-of-a-a-positive-matrix-decomposition) holds for every commuting strict pair in dimension $d$ with $D_*=C_0 K_z(F)L(d)$. One may also use the least degree of a polynomial annihilating $X$, or interchange $X,Y$ and use the quantity $K_w(F)$ from the other variable.

<a id="subsection-weighted-tests-and-the-size-of-solving-for-a-high-power"></a>

### (xxii) Solving for a high power

Suppose $\deg_z F\le n$, with $n\ge1$. We show directly that $F T=z^n$ has a solution of norm at most $C(m,\delta)$. This is a special case of the high power construction used with [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

First there is a smooth column $a$, holomorphic in $w$, with

<a id="equation-weighted-tests-and-the-size-of-a-solving-for-a-high-power"></a>

$$
F a=1,\qquad |a|\lesssim_{m,\delta}1,\qquad
                   |{\partial_{\bar z}} a|\lesssim_{m,\delta} n .
\tag{2.2.21}
$$

 Indeed the derivative of the row with respect to $z$ has norm at most $C n$ on the closed disk by the Cauchy estimate on radius $1/n$ and the polynomial bound up to $1+1/n$. At each center in the closed disk solve the equation in $w$ by the disk corona theorem [[11]](../references.md#ref-carleson-corona). On the patch of radius $c(m,\delta)/n$ the same column can be divided by its pairing with $F$ since that pairing is within $1/2$ of one. Average these holomorphic local solutions with a smooth partition in $z$ with bounded overlap and first derivatives $O_{m,\delta}(n)$. Such a partition follows by using a maximal separated set at one fourth the patch radius and normalizing rescaled bump functions.

Let $\iota_F(u\wedge v)=(F u)v-(F v)u$. Put

$$
H(t,w)=t^n a(t,w)\wedge\partial_{\bar t}a(t,w).
$$

 Then $\iota_F H=z^n{\partial_{\bar z}} a$ at $t=z$, by differentiating $Fa=1$. It suffices to find bounded $Q$, holomorphic in $w$, with ${\partial_{\bar z}} Q=H$. Indeed $T=z^n a-\iota_F Q$ is then holomorphic in both variables and $F T=z^n$.

<a id="subsection-weighted-tests-and-the-size-of-a-bounded-correction-independent-of-degree"></a>

### (xxiii) A bounded correction independent of degree

Use the Cauchy integral

$$
Q(z,w)=\int_{\mathbb D}
         \left(\frac{1-|t|^2}{1-\bar t z}\right)^2
                        \frac{H(t,w)}{z-t}{\,d} A(t).
$$

 The factor multiplying the Cauchy kernel is holomorphic in $z$ and equals one at $z=t$, so the equation holds in distributions. We have $|H(t,w)|\le C(m,\delta)n |t|^n$. With $s=1-|t|$,

$$
\left|\frac{1-|t|^2}{1-\bar t z}\right|^2
                   \lesssim\min(1,s^2/|z-t|^2),
$$

 since $|1-\bar t z|\ge\max(s,|z-t|)$. On the annulus $r/2<s\le r$ this bounds the integral of the absolute scalar kernel by

$$
C\int_0^\infty\min(1,r^2/u^2){\,d} u\le C' r .
$$

 Sum over dyadic $r\le1$, using $\sum_r n r\exp(-nr/2)\lesssim1$. This proves the required bound on $Q$. The integral is continuous locally by local integrability of the kernel, and holomorphic in $w$ by dominated integration. The corrected column is therefore holomorphic.

Use [§2.2(xviii)](#subsection-weighted-tests-and-the-size-of-a-finite-dimensional-test) with $B=z^n$ and put $G_*=G+TU$. It satisfies $FG_*=1$ and

$$
{\left\|G_*\right\|_{\infty}}\le C(m,\delta) K_z(F)L(n).
$$

 This completes [Theorem 2.2.1](#theorem-weighted-tests-and-the-size-of-a-finite-model). $\square$

<a id="subsection-weighted-tests-and-the-size-of-what-the-restriction-on-the-measures-does"></a>

### (xxiv) What the restriction on the measures does

For $a=0$, a law in $\mathcal M_0$ has Haar first marginal, by the analytic moments and positivity. Disintegrate it as $dm(\zeta){\,d}\mu_\zeta(w)$. Then

$$
\zeta\longmapsto\int w^j{\,d}\mu_\zeta(w)
$$

 has only nonnegative Fourier indices for each $j\ge0$. Conversely these conditions imply membership in $\mathcal M_0$. For general $a$ one may change the first coordinate by the disk automorphism taking $a$ to zero, since its denominator is invertible in the disk algebra.

This restriction is important. If all probability measures were allowed in the definition of $K_z(F)$, separation as in [§2.2(i)](#subsection-weighted-tests-and-the-size-of-a-positive-real-part), with the term involving $u$ omitted, would give exactly the full uniform cost. The argument here uses the restricted measures twice, through the two kernel tests in [§2.2(xiii)](#subsection-weighted-tests-and-the-size-of-an-inner-matrix-and-its-kernel-space). Neither test by itself gives the conclusion of [Theorem 2.2.3](#theorem-testing-a-hankel-operator-on-kernels) in our argument.

**Two questions.** Does [(2.2.2)](#equation-weighted-tests-and-the-size-of-a-a-contractive-error-in-the-equation) hold with ${\left\|\varphi\right\|_{\infty}}<1$ and $K$ depending on $m,\delta$ alone for every polynomial row as in [§2.2](#section-weighted-tests-and-the-size-of-a-finite-model)? If so, the cost at degree $n$ in either variable is bounded by $C(m,\delta)L(n)$. Can one remove $L(n)$ in [Theorem 2.2.1](#theorem-weighted-tests-and-the-size-of-a-finite-model) for the particular symbols $\Theta^*G_\Phi$? An affirmative answer to both questions implies the full bidisk theorem by polynomial approximation of dilated rows and a normal limit. In particular it would solve the test with the singular generator of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

The sharp example in [§2.2(xvi)](#subsection-weighted-tests-and-the-size-of-the-cost-for-general-matrix-symbols) concerns the larger class of unrestricted matrix symbols. It leaves both questions for the corona equation open.

<a id="section-moving-slice-measures"></a>

## 2.3. Moving slice measures

Here a slice is a conditional distribution, and the first marginal need not be Haar measure. An estimate using the number of atoms illustrates the argument. The singular value formulation in [Theorem 2.3.2](#theorem-counting-singular-values-on-each-slice) explains why the rank of a conditional form is relevant even when no common list of atoms is available.

Let $A={A(\mathbb D^2)}$ be the bidisk algebra. Let $F\in A^{1\times m}$ satisfy $\delta\le |F|\le1$ on the closed bidisk, in Euclidean norm. For a probability $\mu$ on ${\mathbb T^2}$ put

$$
\mathcal C_F(\mu)=\sup_{\substack{G\in A^{m\times1}\\{\left\|G\right\|_{\infty}}\le1}}
                    {\left|\int_{{\mathbb T^2}}FG\,d\mu\right|}.
$$

 This is the norm of one linear functional. Its infimum over all $\mu$ is the reciprocal of the optimal corona cost.

<a id="theorem-moving-slice-measures"></a>

#### Theorem 2.3.1.

 Suppose that conditionally on the first coordinate $\zeta$, the law of the second coordinate is supported on at most $d$ points almost surely, where $d\ge1$. Then

<a id="equation-moving-slice-measures"></a>

$$
\boxed{\qquad
                \mathcal C_F(\mu)\ge\frac{c_\delta}{d\log(2d)} .
                   \qquad}
\tag{2.3.1}
$$

 The first marginal is arbitrary. The locations of the points and their weights may depend measurably on $\zeta$. One may replace each point mass by the Poisson probability of an arbitrary point of the open disk. There is no dependence on $m$.

For a single graph this gives a uniform positive lower bound even when the graph has no regularity. It concerns the integrated test written above. It does not prescribe a solution taking chosen values on the graph.

We prove a more general condition on conditional Hankel forms, then give the connection with the fixed generator of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). The unrestricted infimum over probabilities remains unresolved.

<a id="subsection-moving-slice-measures-counting-singular-values-on-each-slice"></a>

### (i) Counting singular values on each slice

Write $\mu(d\zeta,dw)=\lambda(d\zeta)\mu_\zeta(dw)$ using conditional probabilities, and let $m_{\mathbb T}$ denote Haar probability. Write $H_\zeta$ for the closure of the disk algebra in $L^2(\mu_\zeta)$. The symmetric bilinear form

<a id="equation-moving-slice-measures-counting-singular-values-on-each-slice"></a>

$$
\mathcal H_\zeta(g,h)=\int g(w)h(w)\,d\mu_\zeta(w),
                         \qquad g,h\in H_\zeta
\tag{2.3.2}
$$

 is a contraction into the complex linear dual. Let $\sigma_j(\zeta)$ be its decreasing approximation numbers, the distances in operator norm to maps of rank less than $j$. In finite dimension append zeros.

For $0<t<1$, put

<a id="equation-moving-slice-measures-counting-singular-values-on-each-slice-2"></a>

$$
L_\mu(t)=1+\operatorname*{ess\,sup}_{\zeta\ [\lambda]}
                \sum_{j\ge1}{\log^+}\!\left(\frac{\sigma_j(\zeta)}t\right).
\tag{2.3.3}
$$

 Use ${\log^+} 0=0$. These data are measurable. For instance compress the form to the spans of $1,w,\ldots,w^n$; the matrices in orthonormal bases are measurable by Gram–Schmidt with zero vectors skipped. Their approximation numbers increase to those of the form. The latter assertion follows by testing the Hilbert space minimax formula on finite-dimensional subspaces and using density on both sides.

<a id="theorem-counting-singular-values-on-each-slice"></a>

#### Theorem 2.3.2.

 There is $c_\delta>0$ such that for $0<s<1/4$,

<a id="equation-moving-slice-measures-counting-singular-values-on-each-slice-3"></a>

$$
s L_\mu(s/2)\le c_\delta
              \quad\Longrightarrow\quad \mathcal C_F(\mu)\ge s/8 .
\tag{2.3.4}
$$

 Only the absolutely continuous part of $\lambda$ relative to Haar measure is needed in the essential supremum. For zero absolutely continuous part take $L=1$.

For the measures in [Theorem 2.3.1](#theorem-moving-slice-measures) the rank of [(2.3.2)](#equation-moving-slice-measures-counting-singular-values-on-each-slice) is at most $d$, by evaluation and the Poisson formula. Hence $L_\mu(s/2)\le 1+d\log(2/s)$. Choose $s=c'_\delta/(d\log(2d))$ sufficiently small to get [(2.3.1)](#equation-moving-slice-measures).

<a id="subsection-moving-slice-measures-making-local-quotients-agree-in-the-mean"></a>

### (ii) Making local quotients agree in the mean

Let $D=(D_i)$, $G=(G_i)$ be bounded analytic vector functions in the disk, with coordinates in a compact index set, continuous in the index and locally jointly continuous. Suppose

$$
1\le M(z)=\max_i |D_i(z)|\le e^L,\qquad L\ge1,
$$

 and $x$ is a bounded continuous scalar function with

<a id="equation-moving-slice-measures-making-local-quotients-agree-in-the"></a>

$$
|G_i(z)-x(z)D_i(z)|\le b\,M(z)
\tag{2.3.5}
$$

 for every index. Assume $x$ has radial limits a.e. For every scalar $p\in H^1$ we have

<a id="equation-moving-slice-measures-making-local-quotients-agree-in-the-2"></a>

$$
\boxed{\quad{\left|\int_{\mathbb T} p x\,dm_{\mathbb T}-p(0)x(0)\right|}
                              \le C b L\left\|p\right\|_{H^1} .\quad}
\tag{2.3.6}
$$

 Neither the dimension of the vectors nor the number of coordinates occurs.

**Proof.** A finite set of indices suffices on each closed subdisk to attain at least $3M/4$ at every point, by continuity. On that subdisk consider the maximum, over these indices with $|D_i|\ge M/2$, of

<a id="equation-moving-slice-measures-making-local-quotients-agree-in-the-3"></a>

$$
H_i(z)={\operatorname{Re}}\left(p(z)\frac{G_i(z)}{D_i(z)}\right)
                     +32 b L\, |p(z)|\,|D_i(z)|^{1/L}.
\tag{2.3.7}
$$

 Each expression is subharmonic wherever its denominator does not vanish. The quotient differs from $x$ by at most $2b$ at admissible indices. For a maximizing candidate on the cutoff $|D_i|=M/2$, comparison with an index of size at least $3M/4$ improves the second term by at least

$$
32b|p|\,L\big((3/4)^{1/L}-(1/2)^{1/L}\big)
                         \ \ge\ 8 b |p|.
$$

 Use the derivative of $t^{1/L}$ on $[1/2,3/4]$. This exceeds any possible drop in the first term when $b|p|>0$.

<a id="subsection-moving-slice-measures-why-the-cutoff-causes-no-boundary-term"></a>

### (iii) Why the cutoff causes no boundary term

Suppose $b>0$. Away from the zeros of $p$, a maximizing index has $|D_i|>M/2$ by the comparison in [§2.3(ii)](#subsection-moving-slice-measures-making-local-quotients-agree-in-the-mean). At any given point the finitely many indices that are excluded strictly stay excluded nearby. Those on the cutoff are strictly inferior, also in a neighborhood when they become admissible. The other admissible indices stay admissible. Thus the indicated maximum is locally the maximum of finitely many subharmonic functions. At zeros of $p$ it extends continuously with value zero by the uniform bounds. Removability then gives subharmonicity everywhere in the subdisk. For $p=0$ the conclusion is immediate.

Write $H$ for the maximum. At every point,

$$
{\operatorname{Re}}(p x)-2b|p|\le H
      \le {\operatorname{Re}}(p x)+(2+32 e L)b |p|.
$$

 Use the submean inequality at zero on any circle of radius $r<1$, choosing the finite set on a slightly larger disk. This gives

$$
{\operatorname{Re}}\left(p(0)x(0)-\int_{\mathbb T} p(r\zeta)x(r\zeta)
                                        \,dm_{\mathbb T}(\zeta)\right)
                     \le C b L \left\|p\right\|_{H^1}.
$$

 Pass to the limit by $H^1$ convergence for $p$, using bounded convergence against its boundary modulus for $x$. Rotate $p$ by constants to obtain [(2.3.6)](#equation-moving-slice-measures-making-local-quotients-agree-in-the-2). When $b=0$, apply the conclusion with arbitrarily small positive $b$. $\square$

**The plan for applying [(2.3.6)](#equation-moving-slice-measures-making-local-quotients-agree-in-the-2).** We shall use all the minors of one analytic matrix for the coordinates of $D$, divided by a power of $s$ depending on their order. A bordered minor gives the corresponding coordinate of $G$. An outer factor will let us choose $p$ so that the left side of [(2.3.6)](#equation-moving-slice-measures-making-local-quotients-agree-in-the-2) is close to one. Small test norms will force the right side to be small.

<a id="subsection-moving-slice-measures-a-nearly-factored-row-and-column"></a>

### (iv) A nearly factored row and column

Suppose $B$ is an analytic bilinear form on a finite Hilbert space $E$ of dimension $n$, and $a$ an analytic linear functional, both bounded on ${\mathbb D}$. Let $\Delta_k(B)$ denote the product of the first $k$ singular values, with $\Delta_0=1$ and $\Delta_{n+1}=0$. For $0<s<1$ suppose that on ${\mathbb D}$

<a id="equation-moving-slice-measures-a-nearly-factored-row-and-column"></a>

$$
M=\max_{0\le k\le n}s^{-k}\Delta_k(B)\le e^L,\quad L\ge1.
\tag{2.3.8}
$$

 Suppose that at each point there is a vector $v$ with

<a id="equation-moving-slice-measures-a-nearly-factored-row-and-column-2"></a>

$$
{\left\|v\right\|}\le K_0,\qquad
       {\left\|a-B(v,\cdot)\right\|}+{\left\|a-B(\cdot,v)\right\|}\le K_0 s .
\tag{2.3.9}
$$

 Let $x=B(v,v)$ be continuous with radial limits a.e. Then for $p\in H^1$,

<a id="equation-moving-slice-measures-a-nearly-factored-row-and-column-3"></a>

$$
{\left|\int_{\mathbb T} p x\,dm_{\mathbb T}-p(0)x(0)\right|}
                      \le C K_0^2 s L \left\|p\right\|_{H^1}.
\tag{2.3.10}
$$

**The coordinates.** For each $k$ choose any two orthonormal lists $h_i,g_j$ of length $k$, and put $B_0=(B(h_i,g_j))_{ij}$. Use the two analytic coordinates

<a id="equation-moving-slice-measures-a-nearly-factored-row-and-column-4"></a>

$$
D=s^{-k}\det B_0,\qquad
       G=-s^{-k}\det
        \begin{pmatrix}0&(a(g_j))_j\\(a(h_i))_i&B_0\end{pmatrix}.
\tag{2.3.11}
$$

 For empty lists they are $1,0$. The index set is a finite union of compact spaces. The maximum of $|D|$ is exactly $M$ by the singular value decomposition on exterior powers. In particular [(2.3.8)](#equation-moving-slice-measures-a-nearly-factored-row-and-column) follows from the corresponding a.e. boundary bound, by the maximum principle for each coordinate separately.

<a id="subsection-moving-slice-measures-only-one-row-and-one-column-change"></a>

### (v) Only one row and one column change

Up to sign, $s^k(G-xD)$ is the determinant in [(2.3.11)](#equation-moving-slice-measures-a-nearly-factored-row-and-column-4) with $x$ placed in the top left corner. With $B(v,g_j)$, $B(h_i,v)$ in place of $a(g_j)$, $a(h_i)$, the resulting determinant has modulus at most

$$
K_0^2\Delta_{k+1}(B).
$$

 Indeed the two extended lists have exterior volumes at most $K_0$, even if they have dependent entries. The upper left entry is exactly $B(v,v)$.

For $k\ge1$, the two errors in the added row and column have Euclidean norm at most $K_0 s$ by [(2.3.9)](#equation-moving-slice-measures-a-nearly-factored-row-and-column-2). Rotate the two orthonormal lists independently so that each error has only its first entry possibly nonzero. This preserves the modulus of the determinant and keeps the lists orthonormal. Expand in these two entries. Each linear contribution costs at most $K_0^2 s\Delta_k(B)$, since the remaining minor has one extended list. The quadratic contribution costs at most $K_0^2s^2\Delta_{k-1}(B)$. It follows for every coordinate that

<a id="equation-moving-slice-measures-only-one-row-and-one-column"></a>

$$
|G-xD|\le 4 K_0^2 s M .
\tag{2.3.12}
$$

 This also holds when $k=0$ by the term $\Delta_1$. Now [(2.3.6)](#equation-moving-slice-measures-making-local-quotients-agree-in-the-2) gives [(2.3.10)](#equation-moving-slice-measures-a-nearly-factored-row-and-column-3). $\square$

**Equivalent expression for the height.** At each point

$$
\log M=\sum_{j=1}^n{\log^+}(\sigma_j(B)/s).
$$

 Multiplying successive singular values divided by $s$ increases the product up to the last value greater than $s$. This is why the estimate can ignore arbitrarily many singular values at or below the cutoff.

<a id="subsection-moving-slice-measures-passing-to-analytic-functionals-on-the-disk"></a>

### (vi) Passing to analytic functionals on the disk

We prove [Theorem 2.3.2](#theorem-counting-singular-values-on-each-slice) by contradiction. Write $F_z(w)=F(z,w)$, and put $X=A({\mathbb D})^{m\times1}$ with supremum Euclidean norm. Let $K\ge2$ be such that for every $z\in{\overline{\mathbb D}}$ the slice $F_z$ has a right inverse in $X$ of norm at most $K$. One may take $K$ depending only on $\delta$. The disk argument in [§2.3(xv)](#subsection-moving-slice-measures-two-formulas-on-the-disk)–[§2.3(xvii)](#subsection-moving-slice-measures-returning-to-the-disk-algebra) explains this input. Suppose $\mathcal C_F(\mu)<s/8$, and let $\rho=s/2$.

Extend the functional $G\mapsto\int FG\,d\mu$ by Hahn–Banach to continuous columns on ${\mathbb T^2}$ with the same norm. Represent it by a row measure $\nu$ of variation $\epsilon<s/8$. Then

<a id="equation-moving-slice-measures-passing-to-analytic-functionals-on-the"></a>

$$
\int_{{\mathbb T^2}} FG\,d\mu=\int_{{\mathbb T^2}}d\nu\,G
                                \qquad(G\in A^{m\times1}).
\tag{2.3.13}
$$

 Disintegrate the variation of $\nu$ over the first circle as $\tau(d\zeta)\eta_\zeta(dw)$ and write $d\nu=b\,d|\nu|$ with $|b|=1$ almost everywhere. Choose arbitrary conditional probabilities where a marginal is zero, with $|b|\le1$ throughout.

For $h\in X$ let $\Lambda_h$ be the scalar measure on the first circle

$$
\Lambda_h(d\zeta)=\left(\int F_\zeta h\,d\mu_\zeta\right)d\lambda
                         -\left(\int b h\,d\eta_\zeta\right)d\tau .
$$

 By [(2.3.13)](#equation-moving-slice-measures-passing-to-analytic-functionals-on-the) its integrals against all nonnegative powers of $\zeta$ vanish. By the F. and M. Riesz theorem it has a density in $H^1_0$, the analytic Hardy space with zero constant coefficient. This assertion includes the case of an arbitrary singular part of the first marginal.

<a id="subsection-moving-slice-measures-an-outer-factor-for-the-first-marginal"></a>

### (vii) An outer factor for the first marginal

Write $\lambda=W m_{\mathbb T}+\lambda_s,\ \tau=e m_{\mathbb T}+\tau_s$ with singular parts indicated by subscripts. The singular part of $\Lambda_h$ is zero for all $h$. Use a countable dense subset of $X$, with reference measure $\lambda_s+\tau_s$, to get this equality of conditional functionals simultaneously almost everywhere. Test at each such point with a slice inverse. This gives

<a id="equation-moving-slice-measures-an-outer-factor-for-the-first"></a>

$$
\lambda_s({\mathbb T})\le K\tau_s({\mathbb T})\le K\epsilon .
\tag{2.3.14}
$$

 On the absolutely continuous part set

$$
P=W+e/\rho+\rho,\qquad
                  R_\zeta(h)= W\int F_\zeta h\,d\mu_\zeta
                                 -e\int b h\,d\eta_\zeta .
$$

 Then $R_\zeta(h)$ is the density of $\Lambda_h$ and $|R_\zeta(h)|\le P\left\|h\right\|_X$. Let $p$ be the outer function with $|p|=P$ on ${\mathbb T}$. Here $P\ge\rho$ and $\int P\,dm_{\mathbb T}\le1+\epsilon/\rho+\rho<2$. Thus $p\in H^1$ and $1/p$ is bounded.

Divide the analytic function with boundary values $R_\zeta(h)$ by $p$, and denote the result by $a_z(h)$. It lies in $H^1$ with bounded boundary values. Consequently

<a id="equation-moving-slice-measures-an-outer-factor-for-the-first-2"></a>

$$
\left\|a_z\right\|_{X^*}\le1,\quad a_0=0,\qquad
                          p(\zeta)a_\zeta(h)=R_\zeta(h).
\tag{2.3.15}
$$

 Analyticity holds also in norm by the Cauchy formula on each scalar pairing with the uniform norm bound. The boundary formulas can be used on a common set of full measure by separability and the norm bounds. In particular they hold on norm-continuous families of arguments $h$ up to the boundary.

<a id="subsection-moving-slice-measures-choosing-a-hilbert-norm-for-each-slice"></a>

### (viii) Choosing a Hilbert norm for each slice

Choose a finite-dimensional subspace $E\subset X$ and a continuous map $z\mapsto u_z\in E$ on ${\overline{\mathbb D}}$ with

<a id="equation-moving-slice-measures-choosing-a-hilbert-norm-for-each"></a>

$$
\left\|u_z\right\|_X\le K,\qquad
                         {\left\|F_z u_z-1\right\|_{\infty}}\le\rho.
\tag{2.3.16}
$$

 Indeed each slice inverse works to this accuracy in a neighborhood of its point in the closed disk. Take a finite subcover and a continuous partition of unity. We only need the displayed approximate identities, with no analyticity of these choices.

Choose coordinates on $E$ in which its Hilbert norm $|\cdot|_0$ is bounded by $\left\|\cdot\right\|_X$. Use the measurable positive definite weights

$$
|h|_\zeta^2=|h|_0^2+\int |h|^2\,d\mu_\zeta
                              +\int |h|^2\,d\eta_\zeta .
$$

 They are bounded above and below by positive multiples of the fixed Hilbert norm squared, by finite dimensionality. By the matrix factorization proved in [§2.3(ix)](#subsection-moving-slice-measures-the-matrix-weight-can-depend-on-the-test) there is a bounded analytic matrix $J$ with bounded analytic inverse and

<a id="equation-moving-slice-measures-choosing-a-hilbert-norm-for-each-2"></a>

$$
|J(\zeta)h|_0=|h|_\zeta\quad\text{a.e.},\qquad
                    |J(z)h|_0\le\sqrt3\left\|h\right\|_X .
\tag{2.3.17}
$$

 The second bound follows by the maximum principle.

For $h,g\in E$, define

<a id="equation-moving-slice-measures-choosing-a-hilbert-norm-for-each-3"></a>

$$
\widehat h_z=J(z)^{-1}h,\qquad
  A_z(h)=a_z(\widehat h_z),\qquad
  B_z(h,g)=a_z\big(\widehat h_z(F_z\widehat g_z)\big).
\tag{2.3.18}
$$

 These are bounded analytic forms. In the matrix lemma we use $A_z$ as the functional called $a$ there. For the vector $v_z=J(z)u_z$ one has $|v_z|_0\le\sqrt3 K$, with radial limits almost everywhere.

<a id="subsection-moving-slice-measures-the-matrix-weight-can-depend-on-the-test"></a>

### (ix) The matrix weight can depend on the test

We record the form of matrix spectral factorization used in the proof. All circle integrals use normalized arc length $m$. Let $B$ be a measurable $N\times N$ positive matrix on ${\mathbb T}$ with $aI\le B\le bI$ for some $0<a\le b<\infty$. There is an analytic matrix $A$ in the disk with $A,A^{-1}$ bounded and

<a id="equation-moving-slice-measures-the-matrix-weight-can-depend-on"></a>

$$
A^* A=B\qquad\text{a.e. on }{\mathbb T} .
\tag{2.3.19}
$$

**Proof.** Equip $H^2(\mathbb C^N)$ with the equivalent norm from $\int u^* B u{\,d} m$. The shift by $z$ is an isometry, and its range has codimension $N$. Its wandering space is the orthogonal complement of $zH^2$ in this norm. Choose an orthonormal basis of the wandering space and form a matrix $V$ whose columns are those basis functions. For each nonzero integer $k$, the Fourier coefficient at $k$ of $V^* B V$ is zero, by orthogonality to positive shifts and conjugation. The mean is $I$. Thus $V^* B V=I$ almost everywhere by $L^1$ uniqueness, and $V$ has bounded entries.

The shifts of the basis functions span the whole space. Indeed a vector orthogonal to them lies in $zH^2$, and removing the shift preserves the orthogonality. Iteration puts it in every $z^j H^2$, hence it is zero. Multiplication by $V$ is therefore an isometry from the ordinary vector $H^2$ onto the weighted space. In particular each constant coordinate vector is $V$ times an $H^2$ column. These columns form an analytic matrix $A$ with $VA=I$ throughout ${\mathbb D}$. On the boundary $A=V^{-1}$ almost everywhere, so [(2.3.2)](#equation-moving-slice-measures-counting-singular-values-on-each-slice) holds there. The $H^2$ entries of $A$ are bounded by their boundary bound, completing the proof. $\square$

The lower bound $a$ is allowed to be very small. It ensures boundedness of the inverse for each individual test. A uniform estimate on that inverse will not be needed.

<a id="subsection-moving-slice-measures-the-conditional-form-controls-the-matrix"></a>

### (x) The conditional form controls the matrix

By [(2.3.15)](#equation-moving-slice-measures-an-outer-factor-for-the-first-2), [(2.3.17)](#equation-moving-slice-measures-choosing-a-hilbert-norm-for-each-2) and [(2.3.18)](#equation-moving-slice-measures-choosing-a-hilbert-norm-for-each-3), the boundary bilinear form $B$ is the sum of two terms. Suppressing $\zeta$ in the formulas, these are

<a id="equation-moving-slice-measures-the-conditional-form-controls-the-matrix"></a>

$$
\frac{W}{p}\int(F\widehat h)(F\widehat g)\,d\mu_\zeta ,
       \qquad -\frac{e}{p}\int(b\widehat h)(F\widehat g)\,d\eta_\zeta.
\tag{2.3.20}
$$

 The first term is the form [(2.3.2)](#equation-moving-slice-measures-counting-singular-values-on-each-slice) pulled back on both sides by the contraction $h\mapsto F\widehat h$ into $H_\zeta$, and multiplied by a scalar of modulus at most one. The second has norm at most $\rho$ by Cauchy–Schwarz and $e/|p|\le\rho$.

It follows that for almost every $\zeta$ with $W>0$ one has

$$
\sigma_j(B_\zeta)\le\sigma_j(\zeta)+\rho .
$$

 Indeed pull back any rank less than $j$ approximation. Where $W=0$, all the singular values are at most $\rho$. Since $\rho=s/2$, whenever $\sigma_j(B)>s$ one has $\sigma_j(\zeta)>s/2$ and $\sigma_j(B)\le2\sigma_j(\zeta)$. Consequently

$$
\sum_j{\log^+}(\sigma_j(B_\zeta)/s)\le L_\mu(s/2).
$$

 By [§2.3(iv)](#subsection-moving-slice-measures-a-nearly-factored-row-and-column), [(2.3.8)](#equation-moving-slice-measures-a-nearly-factored-row-and-column) holds inside with $L=L_\mu(s/2)$.

This use of the full product of singular values above a threshold is important. Estimating one fixed determinant by replacing each of its entries with an approximation could introduce constants growing rapidly with its size. In [(2.3.20)](#equation-moving-slice-measures-the-conditional-form-controls-the-matrix) a perturbation of norm $\rho$ may have arbitrary rank. The height still satisfies the displayed bound.

<a id="subsection-moving-slice-measures-freezing-one-value-before-taking-the-maximum"></a>

### (xi) Freezing one value before taking the maximum

For $z$ in the disk the forms in [(2.3.18)](#equation-moving-slice-measures-choosing-a-hilbert-norm-for-each-3) satisfy

<a id="equation-moving-slice-measures-freezing-one-value-before-taking-the"></a>

$$
{\left\|B_z-B_z^{\mathsf T}\right\|}\le2\rho,\qquad
       {\left\|h\mapsto a_z(\widehat h_z b_0)\right\|}\le(1+\rho){\left\|b_0\right\|_{\infty}}
                       \quad (b_0\in{A({\mathbb D})}).
\tag{2.3.21}
$$

 The first bound follows at the boundary by the symmetry of the first term in [(2.3.20)](#equation-moving-slice-measures-the-conditional-form-controls-the-matrix). The second follows at the boundary by Cauchy–Schwarz applied to the two measures in [(2.3.15)](#equation-moving-slice-measures-an-outer-factor-for-the-first-2). Use [(2.3.17)](#equation-moving-slice-measures-choosing-a-hilbert-norm-for-each-2) in both cases, then the maximum principle on each fixed test. The second inequality holds for every $b_0$ with no requirement of a common choice across different interior points.

At a fixed $z$ take $b_0=1-F_z u_z$. Since $\widehat{(v_z)}_z=u_z$, [(2.3.16)](#equation-moving-slice-measures-choosing-a-hilbert-norm-for-each) and [(2.3.21)](#equation-moving-slice-measures-freezing-one-value-before-taking-the) imply

$$
\begin{aligned}
           {\left\|A_z-B_z(\cdot,v_z)\right\|}&\le (1+\rho)\rho,\\
           {\left\|A_z-B_z(v_z,\cdot)\right\|}&\le (1+\rho)\rho+2\sqrt3 K\rho .
 \end{aligned}
$$

 Thus [(2.3.9)](#equation-moving-slice-measures-a-nearly-factored-row-and-column-2) holds with $K_0=5K$.

**The scalar function.** The matrix factors cancel in

$$
x(z)=B_z(v_z,v_z)=a_z(u_z(F_z u_z)).
$$

 This function is continuous and bounded on the disk, has radial limits almost everywhere, and $x(0)=0$ by [(2.3.15)](#equation-moving-slice-measures-an-outer-factor-for-the-first-2). We can therefore use [(2.3.10)](#equation-moving-slice-measures-a-nearly-factored-row-and-column-3), which gives

<a id="equation-moving-slice-measures-freezing-one-value-before-taking-the-2"></a>

$$
{\left|\int_{\mathbb T} p x\,dm_{\mathbb T}\right|}\le C K^2 s L_\mu(s/2).
\tag{2.3.22}
$$

 All constants here are absolute apart from the explicit $K$ and the indicated height. No norm of $J^{-1}$ enters [(2.3.22)](#equation-moving-slice-measures-freezing-one-value-before-taking-the-2).

<a id="subsection-moving-slice-measures-recovering-the-original-measure"></a>

### (xii) Recovering the original measure

On the circle we have

$$
\begin{aligned}
    p x={}&W\int(F_\zeta u_\zeta)^2\,d\mu_\zeta\\
             &-e\int (b u_\zeta)(F_\zeta u_\zeta)\,d\eta_\zeta .
 \end{aligned}
$$

 By [(2.3.16)](#equation-moving-slice-measures-choosing-a-hilbert-norm-for-each) the integrand in the first term differs from one by at most $3\rho$. The absolute value of the integrand in the second term is at most $2K$. It follows from [(2.3.14)](#equation-moving-slice-measures-an-outer-factor-for-the-first) that

<a id="equation-moving-slice-measures-recovering-the-original-measure"></a>

$$
{\left|1-\int_{\mathbb T} p x\,dm_{\mathbb T}\right|}
                   \le 3\rho+3K\epsilon .
\tag{2.3.23}
$$

 Under the assumption $sL_\mu(s/2)\le c_\delta$, [(2.3.22)](#equation-moving-slice-measures-freezing-one-value-before-taking-the-2) and [(2.3.23)](#equation-moving-slice-measures-recovering-the-original-measure) contradict one another if $c_\delta$ is small enough. For example, one may use $c_\delta=c/K^2$ with an absolute $c>0$ sufficiently small. This proves [(2.3.4)](#equation-moving-slice-measures-counting-singular-values-on-each-slice-3). $\square$

**A consequence for approximate rank.** For a sufficiently small $c'_\delta>0$ put $s_d=c'_\delta/(d\log(2d))$. The conclusion $\mathcal C_F(\mu)\ge s_d/8$ holds if

$$
\sigma_{d+1}(\zeta)\le s_d/2
$$

 almost everywhere with respect to the absolutely continuous part of the first marginal. This follows from [(2.3.3)](#equation-moving-slice-measures-counting-singular-values-on-each-slice-2), since only the first $d$ terms can contribute. Thus in a sequence with $\mathcal C_F(\mu)\to0$ and a common pointwise lower bound, for each fixed $d$ the stated inequality must eventually fail on a set of positive marginal measure. The same conclusion holds with coordinates interchanged.

One can discard a set of first-coordinate values of $\lambda$-measure $a<1$, normalize the rest and apply the result to the new probability. Restoring the discarded part costs at most $a$ in the test. In particular the lower bound becomes $(1-a)s_d/8-a$.

<a id="subsection-moving-slice-measures-the-unrestricted-infimum"></a>

### (xiii) The unrestricted infimum

Let $M(F)$ be the infimum of ${\left\|G\right\|_{\infty}}$ over $G\in A^{m\times1}$ with $FG=1$, allowing infinity. Then

<a id="equation-moving-slice-measures-the-unrestricted-infimum"></a>

$$
\frac1{M(F)}
                   =\inf_{\mu\ \text{probability on }{\mathbb T^2}}
                                      \mathcal C_F(\mu) .
\tag{2.3.24}
$$

 Testing with a normalized solution gives one inequality. Conversely let $a>0$ lie strictly below the right side. Some column $G$ of norm at most one has ${\operatorname{Re}}(FG)>a$ on the torus. Indeed otherwise the convex set of such real parts can be separated from the open convex set of continuous functions strictly above $a$. The separating functional is positive, by unboundedness in each positive direction on the open side. Normalize to a probability and rotate the columns by constant phases. This gives $\mathcal C_F(\mu)\le a$, a contradiction. The real-part inequality propagates inside by the minimum principle. Divide $G$ by $FG$ to get a solution of norm at most $1/a$. This proves [(2.3.24)](#equation-moving-slice-measures-the-unrestricted-infimum).

**Why arbitrary rank matters.** It suffices in [(2.3.24)](#equation-moving-slice-measures-the-unrestricted-infimum) to use trigonometric polynomial densities. Convolve a given measure with positive product Fejér kernels. In testing the convolution, move the rotations to $F G$. Replacing the rotated $F$ by $F$ costs $o(1)$ uniformly in $G$ by uniform continuity of $F$. Average the rotated columns to obtain a column of norm at most one. Thus the new test norm is at most the old one plus $o(1)$.

With degree at most $d-1$ in the second variable in absolute value, the conditional Hankel forms have rank at most $d$. Indeed all moments of orders at least $d$ vanish, so only the initial $d$ coefficients of the two test polynomials enter, and one passes to the closure. Formula [(2.3.1)](#equation-moving-slice-measures) still deteriorates as this degree increases.

<a id="subsection-moving-slice-measures-the-remaining-uniform-estimate"></a>

### (xiv) The remaining uniform estimate

Consider the fixed generator

$$
h(z,w)=\exp\left(-\frac{1+zw}{1-zw}\right).
$$

 If the infimum in [(2.3.24)](#equation-moving-slice-measures-the-unrestricted-infimum) had a positive lower bound for the normalized radial dilations of each row $(h,F)$ with positive pointwise lower bound, independent of the dilation, normal families would give a bounded holomorphic inverse for each such row on the open bidisk. [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) then gives the full problem.

Here is the reduction for this generator. Let $1=d_0>d_1>\cdots>0$, $d_k/d_{k-1}\to0$, and choose $r_k\in(0,1)$ by $(1-r_k)/(1+r_k)=\sqrt{d_kd_{k-1}}$. Use the simultaneous automorphism $A_k$ acting in both coordinates by $u\mapsto(r_k-u)/(1-r_k u)$. Put $\sigma=(2-z-w)/(2+z+w)$ and

$$
Y_k=\frac{\sigma}{\sigma+d_k}
                     -\frac{\sigma}{\sigma+d_{k-1}},\qquad
       \Phi=\sum_k Y_k^2 A_k^{-1}.
$$

 Since ${\operatorname{Re}}(1/Y_k)\ge1$, telescoping gives $\sum |Y_k|^2\le1$ with locally uniformly small tails. Thus $\Phi$ maps the bidisk holomorphically into itself. The values $Y_k(A_k(0))\to1$ imply $Y_k\circ A_k\to1$ locally uniformly by normal families and the maximum principle. The other summands have total norm bounded by $1-|Y_k\circ A_k|^2$, so $\Phi\circ A_k\to{\mathrm{id}}$. Also $h\circ A_k\to0$ locally uniformly by Harnack applied to $-\log|h\circ A_k|$.

For any corona row $F$, solve for $(h,F\circ\Phi)$. Compose with $A_k$ and take a normal family limit to solve for $F$. Thus [(2.3.4)](#equation-moving-slice-measures-counting-singular-values-on-each-slice-3) isolates a restriction on possible witnesses to failure for this fixed generator. We have no uniform bound covering all the measures in [(2.3.24)](#equation-moving-slice-measures-the-unrestricted-infimum).

<a id="subsection-moving-slice-measures-two-formulas-on-the-disk"></a>

### (xv) Two formulas on the disk

Use $dm$ for normalized circle measure, $dA$ for area divided by $\pi$, $\ell=\log(1/|z|^2)$, $\partial=\partial_z,\ {\bar\partial}=\partial_{\bar z}$. For a smooth scalar function $g$ on the closed disk,

$$
\int_{\mathbb D} \ell\,\partial{\bar\partial} g\,dA=\int_{\mathbb T} g\,dm-g(0),\qquad
       \int_{\mathbb D} g\,dA=\int_{\mathbb D} \ell\,\partial(zg)\,dA.
$$

 The first is Green's identity. For the second, integrate by parts on the punctured disk and shrink the inner circle.

For a smooth strictly negative Fourier vector $v$ set

$$
v^\natural(z)=\sum_{k\ge1}{\widehat{v}}(-k)\bar z^{k-1}.
$$

 It has boundary values $\zeta v(\zeta)$. Inner products are linear in the first variable. For a smooth vector $u$ Stokes' formula gives

<a id="equation-moving-slice-measures-two-formulas-on-the-disk"></a>

$$
\int_{\mathbb T}\langle u,v\rangle\,dm
               =\int_{\mathbb D}\langle{\bar\partial} u,v^\natural\rangle\,dA .
\tag{2.3.25}
$$

 For an analytic multiplier $L$ one has $(L^*v)^\natural=L^*v^\natural$ whenever the boundary products are smooth, by their Fourier series.

We will use contraction $\iota_f$ by a scalar row $f=(f_i)$ on the exterior algebra of $\mathbb C^m$, with the standard orthonormal wedge basis. On the first exterior power this is $f$, and

$$
\iota_f(u\wedge v)=(fu)v-(fv)u .
$$

 Its norm on every degree is at most $|f|$ by a unitary change of basis, and $\iota_f^2=0$. All $2$-norms of functions below are boundary norms.

<a id="subsection-moving-slice-measures-a-disk-estimate-independent-of-the-row-length"></a>

### (xvi) A disk estimate independent of the row length

Take a holomorphic row $f$ smooth on the closed disk with $\delta\le |f|\le1$. For every analytic or anti-analytic vector $Y$,

<a id="equation-moving-slice-measures-a-disk-estimate-independent-of-the"></a>

$$
\int_{\mathbb D} \ell |f'|^2 |Y|^2\,dA
                   \le e(1-\delta^2)\left\|Y\right\|_2^2 .
\tag{2.3.26}
$$

 Indeed let $\psi=(|f|^2-1)/(1-\delta^2)$. For analytic $Y$ the mixed derivative of $e^\psi|Y|^2$ is $e^\psi$ times $\left\|Y'+(\partial\psi)Y\right\|^2+(\partial{\bar\partial}\psi)|Y|^2$. Use Green and conjugate $Y$ in the other case.

Put $p=f^*/|f|^2,\ G=p\wedge{\bar\partial} p$. Then

$$
\iota_f G={\bar\partial} p,\quad |G|\le C_\delta |f'|,\qquad
                            |\partial G|\le C_\delta |f'|^2 .
$$

Use $fp=1,\ f{\bar\partial} p=0$ for the first identity and $G=(f^*\wedge(f')^*)/|f|^4$ for the bounds. For an analytic scalar polynomial $y$ and a negative Fourier polynomial $v$ with values in the second exterior power we get

<a id="equation-moving-slice-measures-a-disk-estimate-independent-of-the-2"></a>

$$
{\left|\int_{\mathbb D}\langle G y,v^\natural\rangle\,dA\right|}
                          \le C_\delta\left\|y\right\|_2\left\|v\right\|_2.
\tag{2.3.27}
$$

 Use $\int g=\int\ell\,\partial(zg)$ as in [§2.3(xv)](#subsection-moving-slice-measures-two-formulas-on-the-disk). The term with $\partial G$ uses [(2.3.26)](#equation-moving-slice-measures-a-disk-estimate-independent-of-the) on both sides and Cauchy–Schwarz. The term with $(zy)'$ uses Green on $zy$ and [(2.3.26)](#equation-moving-slice-measures-a-disk-estimate-independent-of-the) on $v^\natural$. For the derivative on the conjugate of $v^\natural$, use Green on $v^\natural$ and [(2.3.26)](#equation-moving-slice-measures-a-disk-estimate-independent-of-the) on $y$.

Represent the functional in [(2.3.27)](#equation-moving-slice-measures-a-disk-estimate-independent-of-the-2) by a negative Fourier vector $b$ of norm at most $C_\delta\left\|y\right\|_2$. Then $g=py-\iota_f b$ has no negative modes by [(2.3.25)](#equation-moving-slice-measures-two-formulas-on-the-disk), testing against any negative polynomial $v_1$ and using $(\iota_f^* v_1)^\natural=\iota_f^*v_1^\natural$ in [(2.3.27)](#equation-moving-slice-measures-a-disk-estimate-independent-of-the-2) by density. Thus $fg=y,\ \left\|g\right\|_2\le C_\delta\left\|y\right\|_2$.

<a id="subsection-moving-slice-measures-returning-to-the-disk-algebra"></a>

### (xvii) Returning to the disk algebra

Testing the preceding $fg=y$ against $y$ itself and using density gives $M_f M_f^*\ge\kappa^2 I$ with $\kappa=c_\delta>0$. On Szegő kernels this implies positivity of

$$
\frac{f(z)f(w)^*-\kappa^2}{1-z\bar w}.
$$

 On any finite set denote its Gram vectors by $v_w$ with inner products $\langle v_w,v_z\rangle$. Then $(f(w)^*,\bar w v_w)\mapsto(\kappa,v_w)$ preserves Gram matrices, hence extends by zero on the orthogonal complement to a contraction $U=\left(\begin{smallmatrix}A&B\\C&D\end{smallmatrix}\right)$. Set

$$
g(z)=A^*+z C^*(I-zD^*)^{-1}B^* .
$$

 The equations of $U$ give $f(z)g(z)=\kappa$ on the set. Applying $U^*$ to $(1,zx)$, where $x=(I-zD^*)^{-1}B^*$, gives $(g(z),x)$. Thus $|g|\le1$ everywhere. Use increasing finite subsets with dense union and normal families, then dilate and pass to the limit for general data on the disk.

**Uniform disk algebra inverses.** For $f$ continuous on the closed disk the argument gives a bounded analytic solution $G$ of $fG=1$ with cost at most $1/\kappa$. Take $r<1$ close enough to one that

$$
{\left\|f(z)G(rz)-1\right\|_{\infty}}
                   \le{\left\|f(z)-f(rz)\right\|_{\infty}}/\kappa<1/2 .
$$

 Divide by this pairing. The result belongs to the disk algebra and has norm at most $2/\kappa$. The radius may depend on the slice. Only the norm of the resulting inverse is used in [§2.3(vi)](#subsection-moving-slice-measures-passing-to-analytic-functionals-on-the-disk). $\square$

**Scope of the estimates.** This disk input has no dependence on $m$. The constants in [(2.3.1)](#equation-moving-slice-measures) and [(2.3.4)](#equation-moving-slice-measures-counting-singular-values-on-each-slice-3) inherit that property. The proof of [(2.3.4)](#equation-moving-slice-measures-counting-singular-values-on-each-slice-3) uses both the bilinear form and its symmetry before perturbation, which follow from scalar multiplication in the second disk.

<a id="section-sublinear-bounds-for-moving-slices"></a>

## 2.4. Sublinear bounds for moving slices

Stopping a resolvent expansion improves the exponent of $d\log(2d)$ from one to a number strictly below one. The estimate allows mixtures of harmonic measures, so a finite bound on the number of atoms of the conditional probability is unnecessary. For an improvement of the exponent using a matrix weight see [Theorem 38.7.1](power-tests-and-norming-laws.md#theorem-matrix-weights-on-moving-slices).

Let $A=A({\mathbb D^2})$ be the bidisk algebra. Let $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the closed bidisk, $0<\delta<1$. Use Euclidean norms. For a probability $\mu$ on ${\mathbb T^2}$ put

$$
\mathcal C_F(\mu)=\sup_{G\in A^{m\times1},\ {\left\|G\right\|_{\infty}}\le1}
                            {\left|\int FG\,d\mu\right|}.
$$

 The infimum over $\mu$ is exactly the reciprocal of the optimal bounded corona solution norm. [§2.4(xix)](#subsection-sublinear-bounds-for-moving-slices-the-infimum-and-the-dimension-free-disk-input) and [§2.3(xiv)](#subsection-moving-slice-measures-the-remaining-uniform-estimate) recall the proof and the connection to [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

<a id="theorem-sublinear-bounds-for-moving-slices"></a>

#### Theorem 2.4.1.

 Suppose the conditional laws of the second coordinate given the first are supported on at most $d\ge1$ points each, or are mixtures of at most $d$ disk harmonic measures, including point masses. The points and weights may move measurably. Then

<a id="equation-sublinear-bounds-for-moving-slices"></a>

$$
\boxed{\quad\mathcal C_F(\mu)
              \ge c_\delta\,[d\log(2d)]^{-\beta} ,\qquad
                    \tfrac12<\beta<1.\quad}
\tag{2.4.1}
$$

 The exponent depends only on $\delta$. One may take

$$
\beta=\tfrac12+\frac{\arccos\kappa}{\pi},
$$

 where $1/\kappa>1$ bounds disk algebra inverse norms for the given lower bound. All constants are independent of $m$. [§2.3(xvi)](#subsection-moving-slice-measures-a-disk-estimate-independent-of-the-row-length) supplies the one-variable input.

This improves the power $1$ from [§2.3](#section-moving-slice-measures). The proof uses analytic approximations to an entire row of functionals. It also gives a bound for certain infinite-rank measures.

<a id="subsection-sublinear-bounds-for-moving-slices-the-effective-number-of-singular-values"></a>

### (i) The effective number of singular values

Disintegrate $\mu=\lambda(d\zeta)\mu_\zeta(dw)$ over the first circle. Let $H_\zeta$ be the closure of ${A({\mathbb D})}$ in $L^2(\mu_\zeta)$. Consider the bilinear contraction

$$
\mathcal H_\zeta(v,w)=\int v w\,d\mu_\zeta,\qquad v,w\in H_\zeta .
$$

 Let $\sigma_j(\zeta)$ be its approximation numbers as a map to the linear dual. These are the distances to maps of rank less than $j$. They are measurable by compressing to polynomials of degree $\le n$, orthonormalizing and letting $n$ increase. Indeed finite sections recover the minimax formula on finite-dimensional test subspaces. Use normalized Haar measure $m_{\mathbb T}$.

For $0<t<1$, write

$$
L_\mu(t)=1+\operatorname*{ess\,sup}_{\zeta}\sum_{j\ge1}
                            {\log^+}(\sigma_j(\zeta)/t).
$$

 Only the absolutely continuous part of $\lambda$ relative to $m_{\mathbb T}$ is used in the essential supremum. For a zero absolutely continuous part take $L_\mu=1$.

<a id="theorem-the-effective-number-of-singular-values"></a>

#### Theorem 2.4.2.

 For $0<s<1/4$ we have

<a id="equation-sublinear-bounds-for-moving-slices-the-effective-number-of-singular-values"></a>

$$
s L_\mu(s/2)^\beta\le c_\delta
                    \quad\Longrightarrow\quad
                       \mathcal C_F(\mu)\ge s/16 .
\tag{2.4.2}
$$

 For the conditional laws in [§2.4](#section-sublinear-bounds-for-moving-slices) the form has rank at most $d$ by the disk mean formula. Hence $L_\mu(s/2)\le1+d\log(2/s)$, which gives [(2.4.1)](#equation-sublinear-bounds-for-moving-slices) by taking $s=c'_\delta[d\log(2d)]^{-\beta}$ sufficiently small.

**Plan.** [§2.4(ii)](#subsection-sublinear-bounds-for-moving-slices-local-approximants-to-a-row)–[§2.4(ix)](#subsection-sublinear-bounds-for-moving-slices-how-the-two-bounds-combine) interpolate a sum of increments of resolvents. [§2.4(x)](#subsection-sublinear-bounds-for-moving-slices-an-analytic-bilinear-form)–[§2.4(xi)](#subsection-sublinear-bounds-for-moving-slices-one-extra-row-and-column) use minors to give the analytic rows needed for that sum. [§2.4(xii)](#subsection-sublinear-bounds-for-moving-slices-passing-to-analytic-functionals-on-the-disk)–[§2.4(xvii)](#subsection-sublinear-bounds-for-moving-slices-the-value-at-zero-and-the-boundary-mean) apply both arguments to the measure. The construction uses Hilbert spaces of scalar functions on the second circle.

<a id="subsection-sublinear-bounds-for-moving-slices-local-approximants-to-a-row"></a>

### (ii) Local approximants to a row

Use a separable graded Hilbert space ${\mathcal E}=\bigoplus_{j=0}^m E_j$. Let ${\mathsf a}(z)$ be analytic on ${\mathbb D}$, lowering degree by one, with

$$
\mathsf a^2=0,\quad K={\mathsf a}+\mathsf a^*,\qquad \kappa^2 I\le K^2\le I .
$$

 Write $A_0={\mathsf a}|_{E_1}$, $\Sigma=[-1,-\kappa]\cup[\kappa,1]$,

$$
\mathsf R_t=(K-tI)^{-1},\qquad a_t=[\mathsf R_t]_{10}
                         \quad(t\notin\Sigma).
$$

 Block indices are output, input. In degree zero, $a_0=A_0^*(A_0 A_0^*)^{-1}$ and $A_0 a_0=I$.

Let $\alpha$ be a bounded analytic linear functional on $E_1$ varying with $z$, and $e$ an analytic $E_0$ vector with ${\left\|e\right\|_{\infty}}\le1$. Suppose we have a countable list of analytic scalars $D_i$ with

$$
1\le M=\sup_i|D_i|\le e^L,\qquad L\ge1 .
$$

 On $\{|D_i|>M/3\}$ suppose there are analytic linear functionals $c_i$ on $E_0$ with

<a id="equation-sublinear-bounds-for-moving-slices-local-approximants-to-a-row"></a>

$$
{\left\|\alpha-c_i A_0\right\|}\le b .
\tag{2.4.3}
$$

 The symbol $e^L$ uses the base of natural logarithms.

<a id="lemma-local-approximants-to-a-row"></a>

#### Lemma 2.4.3.

 Put $u=\alpha a_0 e$, and take an analytic scalar $p$ of the form $p=f^2$ with $f\in H^2$. Then for any $0<r<1$,

<a id="equation-sublinear-bounds-for-moving-slices-local-approximants-to-a-row-2"></a>

$$
{\left|\int_{\mathbb T} (pu)(r\zeta)\,dm_{\mathbb T}-p(0)u(0)\right|}
                \le C_\kappa b L^\beta\left\|f\right\|_2^2 .
\tag{2.4.4}
$$

 We need only the case where $p$ is outer. In particular no estimate on the individual norms of the $c_i$ is needed for the right side of [(2.4.4)](#equation-sublinear-bounds-for-moving-slices-local-approximants-to-a-row-2).

<a id="subsection-sublinear-bounds-for-moving-slices-how-long-one-approximant-can-be-kept"></a>

### (iii) How long one approximant can be kept

Fix $r<1$. On the disk of radius $r$, all the $D_i$ have a common derivative bound by Cauchy's formula, and $M$ is Lipschitz there. Choose $0<d<1/2$ so small that $|D_i|$ and $M$ vary by at most $1/40$ over distances at most $d$. Starting at $Z_0=0$ use independent Haar circle variables $\xi_{k+1}$ and put

$$
Z_{k+1}=Z_k+d(r-|Z_k|)\xi_{k+1}.
$$

 The process is a bounded martingale and converges almost surely. Its steps tend to zero so $|Z_\infty|=r$. The law there is uniform by rotation invariance.

At the start take the first index with $|D_i|>3M/4$. After each step keep the index unless $|D_i|\le M/2$ at the new point. In that case select again by the initial rule. Denote the index used for step $k\to k+1$ by $i_k$. On every closed step disk we have $|D_{i_k}|>M/3$ since $M\ge1$. In particular the chosen logarithm of the modulus is harmonic on a neighborhood of that disk.

Fix a finite horizon $n$, and let $\mathcal S$ consist of $0$ and the times $1\le k<n$ at which a new index is selected. Then

<a id="equation-sublinear-bounds-for-moving-slices-how-long-one-approximant-can-be"></a>

$$
{\mathbb E}[\#\{k\in\mathcal S:k\ge l\}\mid \mathcal F_l]
                              \le 1+(L+\log2)/\log(3/2)
\tag{2.4.5}
$$

 at any deterministic or stopping time $l\le n$. Indeed $\log|D_{i_k}(Z_k)|$ has mean-zero changes during each step before reselection and increases at least $\log(3/2)$ per reselection. It is bounded above by $L$, while at time $l$ it is at least $-\log 2$. The information through step $l$ is denoted by $\mathcal F_l$. Summing the conditional increments proves [(2.4.5)](#equation-sublinear-bounds-for-moving-slices-how-long-one-approximant-can-be).

<a id="subsection-sublinear-bounds-for-moving-slices-paying-for-the-changes-of-index"></a>

### (iv) Paying for the changes of index

For $p=f^2$, [(2.4.5)](#equation-sublinear-bounds-for-moving-slices-how-long-one-approximant-can-be) implies

<a id="equation-sublinear-bounds-for-moving-slices-paying-for-the-changes-of-index"></a>

$$
{\mathbb E}\sum_{k\in\mathcal S\cup\{n\}} |p(Z_k)|
                                  \le C L\left\|f\right\|_2^2.
\tag{2.4.6}
$$

 To see this, take the first time $|f(Z_k)|^2>y$. Condition on this time and apply [(2.4.5)](#equation-sublinear-bounds-for-moving-slices-how-long-one-approximant-can-be). Integrating over $y>0$ gives at most $CL$ times the expectation of $\max_{k\le n}|f(Z_k)|^2$. By Doob's inequality this is at most $4\left\|f\right\|_2^2$ before the factor $CL$, since $f(Z_k)$ is the conditional expectation of its value at $Z_\infty$. Equivalently one can use the first crossing inequality

$$
y\,{\mathbb P}(\max |f(Z_k)|>y)
               \le{\mathbb E}[|f(Z_n)|\,\mathbf1_{\{\max |f(Z_k)|>y\}}],
$$

 integrate after multiplying by two and use Cauchy–Schwarz.

Define the analytic column $X=e f$ in degree zero and the analytic rows on the respective open sets in [(2.4.3)](#equation-sublinear-bounds-for-moving-slices-local-approximants-to-a-row)

$$
Y_i=f(\alpha-c_i A_0)
$$

 in degree one. Extend each by zero on the other degrees. We use the step notation

$$
\Delta_k V=V(Z_{k+1})-V(Z_k)
$$

 with the same analytic choice at both endpoints, even if the index is changed immediately afterwards. The function

<a id="equation-sublinear-bounds-for-moving-slices-paying-for-the-changes-of-index-2"></a>

$$
I_n(t)={\mathbb E}\sum_{k=0}^{n-1}
                          \Delta_k(Y_{i_k}\mathsf R_t X)
\tag{2.4.7}
$$

 is holomorphic off $\Sigma$. At zero $Y_i\mathsf R_0 X=p u-p c_i e$. The second term is analytic on each step disk, so

$$
I_n(0)={\mathbb E}[(p u)(Z_n)]-p(0)u(0).
$$

 Only the resolvent and the rows and columns in [(2.4.7)](#equation-sublinear-bounds-for-moving-slices-paying-for-the-changes-of-index-2) are required away from zero in the parameter.

<a id="subsection-sublinear-bounds-for-moving-slices-one-cauchy-transform"></a>

### (v) One Cauchy transform

Telescope [(2.4.7)](#equation-sublinear-bounds-for-moving-slices-paying-for-the-changes-of-index-2) over each interval of steps on which the same index was kept. Only evaluations at the times in [(2.4.6)](#equation-sublinear-bounds-for-moving-slices-paying-for-the-changes-of-index) remain, at most two per time. At each evaluation point,

$$
{\left\|Y_i\right\|}{\left\|X\right\|}\le b |p| .
$$

 The spectral theorem therefore gives a complex measure $\sigma$ on $\Sigma$ with

<a id="equation-sublinear-bounds-for-moving-slices-one-cauchy-transform"></a>

$$
I_n(t)=\int_\Sigma\frac{d\sigma(x)}{x-t},\qquad
                   \left\|\sigma\right\|_{\rm TV}\le C b L\left\|f\right\|_2^2.
\tag{2.4.8}
$$

 Indeed one may apply the telescoped expression with $\mathsf R_t$ replaced throughout by a continuous function of $K$. The resulting linear functional on $C(\Sigma)$ has the stated bound by [(2.4.6)](#equation-sublinear-bounds-for-moving-slices-paying-for-the-changes-of-index), so use its representing measure. This avoids any issue of choosing eigenvectors.

**Why keep the increments?** The bound [(2.4.8)](#equation-sublinear-bounds-for-moving-slices-one-cauchy-transform) applies throughout the complement of the spectrum with a cost $1/{\operatorname{dist}}(t,\Sigma)$. The next two sections use positivity to prove

<a id="equation-sublinear-bounds-for-moving-slices-one-cauchy-transform-2"></a>

$$
|I_n(t)|\le C b_t^C\, b\sqrt L\,\left\|f\right\|_2^2,\qquad
                b_t=1+|t|+(|t|-1)^{-1},
\tag{2.4.9}
$$

 for real $|t|>1$. In this estimate one side of the resolvent is the same analytic vector on every step. Summing its squared derivatives over the whole walk will cost a constant. On the other side the analytic row can change, giving a factor $L$ in its squared derivative estimate.

All constants here are uniform in the radius, the step size and the finite horizon. We write $C b_t^C$ for a fixed polynomial bound with absolute exponents. The exact value of the polynomial will be immaterial.

<a id="subsection-sublinear-bounds-for-moving-slices-the-two-energy-estimates"></a>

### (vi) The two energy estimates

For real $|t|>1$ let $P=\pm\mathsf R_t>0,\ Q=P^{-1}$, with signs chosen for positivity. Both norms are at most $b_t$, and $\partial{\bar\partial} Q=0$. For analytic $g$ we have

<a id="equation-sublinear-bounds-for-moving-slices-the-two-energy-estimates"></a>

$$
\partial{\bar\partial}(g^*Pg)
  =\left\|P^{1/2}(g'-(\partial Q)P g)\right\|^2
      +\left\|P^{1/2}({\bar\partial} Q)P g\right\|^2 .
\tag{2.4.10}
$$

 Differentiate using $\partial P=-P(\partial Q)P$ and its other derivative, then complete the square. Adding $\partial{\bar\partial}(g^*g)=\left\|g'\right\|^2$ gives

<a id="equation-sublinear-bounds-for-moving-slices-the-two-energy-estimates-2"></a>

$$
\left\|g'\right\|^2+\left\|(\partial K)\mathsf R_t g\right\|^2+\left\|({\bar\partial} K)\mathsf R_t g\right\|^2
       \le C b_t^C\partial{\bar\partial}\big(g^*(P+I)g\big).
\tag{2.4.11}
$$

 For an anti-analytic $g$, exchange the derivatives.

For a smooth scalar $a$, the conditional mean of $\Delta_k a$ given $\mathcal F_k$ equals the integral of $\partial{\bar\partial} a$ against the positive Green measure

$$
\mathbf1_{\{|z-Z_k|<r_k\}}
          \log\frac{r_k^2}{|z-Z_k|^2}\,\frac{dx\,dy}{\pi},
       \qquad r_k=d(r-|Z_k|).
$$

 This follows by translation and dilation of the disk identity in [§2.3(xv)](#subsection-moving-slice-measures-two-formulas-on-the-disk). Write $\mathcal E(g)$ for the sum in expectation of these integrals of the left side of [(2.4.11)](#equation-sublinear-bounds-for-moving-slices-the-two-energy-estimates-2), using the specified function on each step.

For $g=X$, telescope the potential in [(2.4.11)](#equation-sublinear-bounds-for-moving-slices-the-two-energy-estimates-2) from $0$ to $n$. For $g=Y_{i_k}^*$, telescope between changes and use [(2.4.6)](#equation-sublinear-bounds-for-moving-slices-paying-for-the-changes-of-index). The bounds at the endpoints of the segments give

<a id="equation-sublinear-bounds-for-moving-slices-the-two-energy-estimates-3"></a>

$$
\mathcal E(X)\le C b_t^C\left\|f\right\|_2^2,\qquad
   \mathcal E(Y_{i_k}^*)\le C b_t^C b^2 L\left\|f\right\|_2^2 .
\tag{2.4.12}
$$

<a id="subsection-sublinear-bounds-for-moving-slices-one-factor-stays-fixed"></a>

### (vii) One factor stays fixed

Set $R=\mathsf R_t,\ U=\partial K,\ V={\bar\partial} K=U^*$, and let $Y=Y_{i_k}$ on the current step. Since $K$ is harmonic, differentiation gives

<a id="equation-sublinear-bounds-for-moving-slices-one-factor-stays-fixed"></a>

$$
\begin{aligned}
 \partial{\bar\partial}(Y R X)={}&-Y' R V R X-Y R V R X'\\
                  &+Y R U R V R X+Y R V R U R X .
\end{aligned}
\tag{2.4.13}
$$

 Each term on the right is bounded by $b_t$ times a product of one of the three norms in [(2.4.11)](#equation-sublinear-bounds-for-moving-slices-the-two-energy-estimates-2) for $X$ and one for $Y^*$. For example the last term costs

$$
b_t{\left\|U R Y^*\right\|}{\left\|U R X\right\|}.
$$

 Here the self-adjointness of the real resolvent matters. Using the step Green formula and Cauchy–Schwarz for the sum of integrals in expectation gives

$$
|I_n(t)|\le C b_t
                    \sqrt{\mathcal E(X)\mathcal E(Y_{i_k}^*)}.
$$

 Now [(2.4.12)](#equation-sublinear-bounds-for-moving-slices-the-two-energy-estimates-3) proves [(2.4.9)](#equation-sublinear-bounds-for-moving-slices-one-cauchy-transform-2). $\square$

**The exponent in [(2.4.9)](#equation-sublinear-bounds-for-moving-slices-one-cauchy-transform-2).** The changing row contains the small residual from [(2.4.3)](#equation-sublinear-bounds-for-moving-slices-local-approximants-to-a-row). Applying the same positive estimate to the full row $\alpha$ would lose this small factor. Summing both sides of [(2.4.13)](#equation-sublinear-bounds-for-moving-slices-one-factor-stays-fixed) with independent changes of index would allow $L$ instead of $\sqrt L$.

The next step uses [(2.4.8)](#equation-sublinear-bounds-for-moving-slices-one-cauchy-transform) on the remaining part of the parameter boundary. There is only one resolvent in [(2.4.7)](#equation-sublinear-bounds-for-moving-slices-paying-for-the-changes-of-index-2), so the Cauchy transform can be estimated at the boundary without moving the contour away from its spectrum.

<a id="subsection-sublinear-bounds-for-moving-slices-a-boundary-estimate-with-no-cutoff"></a>

### (viii) A boundary estimate with no cutoff

Map the disk to the plane cut along the two rays from $\pm\kappa$ by

$$
t(v)=\frac{2\kappa v}{1+v^2},\qquad
      J(v)=\frac{1-v^2}{1+v^2}I_n(t(v)).
$$

 In particular $J(0)=I_n(0)$. For $x\in\Sigma$, let $\omega$ be the point of the upper semicircle with ${\operatorname{Re}}\omega=\kappa/x$. Then

$$
\frac{1-v^2}{1+v^2}\frac1{x-t(v)}
   =\frac1{2x}\left(\frac{1+\omega v}{1-\omega v}
             +\frac{1+\bar\omega v}{1-\bar\omega v}\right).
$$

 This follows by a common denominator and also shows directly that the composition is holomorphic in the disk.

Decompose $d\sigma(x)/x$ into four positive parts with coefficients $1,-1,i,-i$, using [(2.4.8)](#equation-sublinear-bounds-for-moving-slices-one-cauchy-transform). Each nonzero part gives a function $H$ with positive real part, with $H(0)$ the mass of the part. The principal square root satisfies ${\operatorname{Re}}\sqrt H\ge |H|^{1/2}/\sqrt2$. Taking means gives

$$
\int_{\mathbb T} |H(q\zeta)|^{1/2}\,dm_{\mathbb T}
                              \le \sqrt2\, H(0)^{1/2}
                              \qquad(0<q<1).
$$

 By subadditivity of the half power we obtain

<a id="equation-sublinear-bounds-for-moving-slices-a-boundary-estimate-with-no-cutoff"></a>

$$
\int_{\mathbb T} |J(q\zeta)|^{1/2}\,dm_{\mathbb T}
           \le C_\kappa \big(b L\left\|f\right\|_2^2\big)^{1/2}.
\tag{2.4.14}
$$

 This estimate allows atoms and continuous spectrum. The power $1/2$ here could be replaced by any fixed number strictly between zero and one. The square root of $L$ in [(2.4.9)](#equation-sublinear-bounds-for-moving-slices-one-cauchy-transform-2) plays a different role and affects the final exponent.

<a id="subsection-sublinear-bounds-for-moving-slices-how-the-two-bounds-combine"></a>

### (ix) How the two bounds combine

Assume $b\left\|f\right\|_2^2>0$ and divide $J$ by this quantity for this section. The other case follows from [(2.4.8)](#equation-sublinear-bounds-for-moving-slices-one-cauchy-transform). For $v=e^{i\theta}$, $t(v)=\kappa/\cos\theta$ when defined. The open arcs

$$
U=\{0<|\cos\theta|<\kappa\}
$$

 have normalized length $1-\gamma$, where $\gamma=2\arccos(\kappa)/\pi$. On these arcs [(2.4.9)](#equation-sublinear-bounds-for-moving-slices-one-cauchy-transform-2) gives

$$
\log|J(v)|\le \tfrac12\log L+\ell(\theta)
$$

 for a nonnegative integrable $\ell$ depending only on $\kappa$. Indeed one can take the positive part of $\log(C b_{t(v)}^C|\tan\theta|)$. All endpoint singularities of this majorant are logarithmic.

Take compact subarcs $U'\subset U$ and put $d'=1-m_{\mathbb T}(U')$. On the complement of $U'$, Jensen's inequality and [(2.4.14)](#equation-sublinear-bounds-for-moving-slices-a-boundary-estimate-with-no-cutoff) give

$$
\int_{{\mathbb T}\setminus U'}\log|J(qv)|\,dm_{\mathbb T}(v)
       \le d'\log L+2d'\log(C_\kappa/d').
$$

 On $U'$ take an upper limit as $q\uparrow1$ using continuity across the arcs and the upper bound above. Zeros cause no problem by the upper Fatou inequality. Subharmonicity at zero and exhaustion of $U$ give

$$
\log|J(0)|\le C_\kappa+
             \big((1-\gamma)/2+\gamma\big)\log L .
$$

 Restoring the normalizing factor proves $|I_n(0)|\le C_\kappa b L^\beta\left\|f\right\|_2^2$. Let $n\to\infty$ in the last identity in [§2.4(iv)](#subsection-sublinear-bounds-for-moving-slices-paying-for-the-changes-of-index). Continuity on the closed radius $r$ disk and the law of $Z_\infty$ give [(2.4.4)](#equation-sublinear-bounds-for-moving-slices-local-approximants-to-a-row-2). $\square$

<a id="subsection-sublinear-bounds-for-moving-slices-an-analytic-bilinear-form"></a>

### (x) An analytic bilinear form

Keep the notation of [§2.4(ii)](#subsection-sublinear-bounds-for-moving-slices-local-approximants-to-a-row). Let $T$ be a bounded analytic bilinear form on $E_1\times E_0$, and put

$$
\alpha(h)=T(h,e),\qquad B(h,g)=T(h,A_0g).
$$

 Suppose, for $0<s<1/4$, that

<a id="equation-sublinear-bounds-for-moving-slices-an-analytic-bilinear-form"></a>

$$
{\left\|B-B^\top\right\|}\le s,\qquad
 M=\sup_{k\ge0}s^{-k}\Delta_k(B)\le e^L,\qquad
 \Delta_k(B)=\prod_{j=1}^k \sigma_j(B).
\tag{2.4.15}
$$

 Here the transpose exchanges arguments, $\Delta_0=1$, and $\sigma_j$ are approximation numbers on Hilbert spaces. Then [Lemma 2.4.3](#lemma-local-approximants-to-a-row) applies with $b=C_\kappa s$.

Indeed $\Delta_k(B)$ is the supremum of the absolute determinants of $k$-by-$k$ matrices $B_*=(B(h_i,g_j))$ for two orthonormal lists. For finite matrices this is the norm of the exterior power. For infinite matrices one passes through increasing finite sections as in [§2.4(i)](#subsection-sublinear-bounds-for-moving-slices-the-effective-number-of-singular-values). For general lists the bound is multiplied by their two exterior volumes by orthogonalization, in particular by at most the product of the individual lengths.

Use countable dense sets of such orthonormal lists and form

<a id="equation-sublinear-bounds-for-moving-slices-an-analytic-bilinear-form-2"></a>

$$
D=s^{-k}\det B_*,\qquad
   c_D(y)=\big(T(g_j,y)\big)_{j=1}^k\, B_*^{-1}
                  \big(\alpha(h_i)\big)_{i=1}^k .
\tag{2.4.16}
$$

 The first list of scalars on the right is a row and the last is a column. Include $D=1,\ c_D=0$ at $k=0$. Then $M=\sup_D |D|$, and $c_D$ is analytic where $D\ne0$. We check [(2.4.3)](#equation-sublinear-bounds-for-moving-slices-local-approximants-to-a-row) on the region $|D|>M/3$.

<a id="subsection-sublinear-bounds-for-moving-slices-one-extra-row-and-column"></a>

### (xi) One extra row and column

For $y\in E_0$ put $v=a_0y,\ w=a_0e$. Then $B(h_i,w)=\alpha(h_i)$ and $B(v,w)=\alpha a_0y$. Consider the bordered determinant

$$
\det\begin{pmatrix}
          B_* &(\alpha(h_i))_i\\
          (T(g_j,y))_j&\alpha a_0y
       \end{pmatrix}
     =(\det B_*)\,(\alpha a_0y-c_D(y)).
$$

 Replace the last row, except for its final entry, by $(B(v,g_j))_j$. The resulting determinant has modulus at most $\kappa^{-2}{\left\|y\right\|}\Delta_{k+1}(B)$. The row changes by at most $s\kappa^{-1}{\left\|y\right\|}$ in norm, by $T(g_j,y)=B(g_j,v)$ and [(2.4.15)](#equation-sublinear-bounds-for-moving-slices-an-analytic-bilinear-form).

For the difference determinant apply a unitary rotation among the first $k$ columns so that the changed row has just one possible nonzero entry. Its cofactor uses $k-1$ orthonormal column vectors and $w$, so is bounded by $\kappa^{-1}\Delta_k(B)$. Thus

$$
|D|\,{\left\|\alpha a_0-c_D\right\|}\le 2\kappa^{-2}sM .
$$

 The same inequality at $k=0$ uses only the first term. Moreover $A_0(I-a_0 A_0)=0$, so by transposing $B$,

$$
|\alpha(I-a_0 A_0)h|
      =|B((I-a_0 A_0)h,w)|\le s\kappa^{-1}{\left\|h\right\|} .
$$

 Here $a_0 A_0$ is the orthogonal projection onto $(\ker A_0)^\perp$. Adding the two estimates proves [(2.4.3)](#equation-sublinear-bounds-for-moving-slices-local-approximants-to-a-row) with $b=C_\kappa s$. $\square$

The use of the full row in this argument allows the input vector $X$ of [§2.4(iv)](#subsection-sublinear-bounds-for-moving-slices-paying-for-the-changes-of-index) to stay fixed while the selected minor changes.

<a id="subsection-sublinear-bounds-for-moving-slices-passing-to-analytic-functionals-on-the-disk"></a>

### (xii) Passing to analytic functionals on the disk

We prove [Theorem 2.4.2](#theorem-the-effective-number-of-singular-values) by contradiction. Write $F_z(w)=F(z,w)$, and put $X=A({\mathbb D})^{m\times1}$ with supremum Euclidean norm. Let $K=1/\kappa>1$ be such that for every $z\in{\overline{\mathbb D}}$ the slice $F_z$ has a right inverse in $X$ of norm at most $K$. One may take $K$ depending only on $\delta$. The disk argument in [§2.3(xv)](#subsection-moving-slice-measures-two-formulas-on-the-disk)–[§2.3(xvii)](#subsection-moving-slice-measures-returning-to-the-disk-algebra) explains this input. Suppose $\mathcal C_F(\mu)<s/16$, and let $\rho=s/8$.

Extend the functional $G\mapsto\int FG\,d\mu$ by Hahn–Banach to continuous columns on ${\mathbb T^2}$ with the same norm. Represent it by a row measure $\nu$ of variation $\epsilon<s/16$. Then

<a id="equation-sublinear-bounds-for-moving-slices-passing-to-analytic-functionals-on-the"></a>

$$
\int_{{\mathbb T^2}} FG\,d\mu=\int_{{\mathbb T^2}}d\nu\,G
                                \qquad(G\in A^{m\times1}).
\tag{2.4.17}
$$

 Disintegrate the variation of $\nu$ over the first circle as $\tau(d\zeta)\eta_\zeta(dw)$ and write $d\nu=b\,d|\nu|$ with $|b|=1$ almost everywhere. Choose arbitrary conditional probabilities where a marginal is zero, with $|b|\le1$ throughout.

For $h\in X$ let $\Lambda_h$ be the scalar measure on the first circle

$$
\Lambda_h(d\zeta)=\left(\int F_\zeta h\,d\mu_\zeta\right)d\lambda
                         -\left(\int b h\,d\eta_\zeta\right)d\tau .
$$

 By [(2.4.17)](#equation-sublinear-bounds-for-moving-slices-passing-to-analytic-functionals-on-the) its integrals against all nonnegative powers of $\zeta$ vanish. By the F. and M. Riesz theorem it has a density in $H^1_0$, the analytic Hardy space with zero constant coefficient. This assertion includes the case of an arbitrary singular part of the first marginal.

<a id="subsection-sublinear-bounds-for-moving-slices-smooth-only-the-second-coordinate"></a>

### (xiii) Smooth only the second coordinate

Write $\lambda=W m_{\mathbb T}+\lambda_s,\ \tau=E m_{\mathbb T}+\tau_s$ for the Lebesgue decompositions. The singular part of $\Lambda_h$ vanishes simultaneously for a countable dense set of $h$'s and hence for all $h$ almost everywhere relative to $\lambda_s+\tau_s$. Test there with slice inverses to get $\lambda_s({\mathbb T})\le K\epsilon$. Put

$$
P=W+E/\rho+\rho,\qquad |p|=P,\quad p=f^2
$$

 with $p$ outer. Then $1/p$ is bounded and $\left\|f\right\|_2^2=\int P\,dm_{\mathbb T}<2$.

Write $(\cdot)_r$ for convolution in $w$ with the Poisson kernel of radius $r<1$, giving densities relative to $m_{\mathbb T}$. Suppress $\zeta$ on the right and put

$$
\omega_\zeta=(\mu_\zeta)_r,\qquad
 D_\zeta=\frac Wp(F_\zeta\mu_\zeta)_r
                -\frac Ep(b\eta_\zeta)_r
         =\frac Wp F_\zeta\,\omega_\zeta+U_\zeta .
$$

 For $r$ close enough to one, $\int|U_\zeta|\,dm_{\mathbb T}\le2\rho$ uniformly. Indeed $E/|p|\le\rho$, and moving $F$ through the Poisson convolution costs at most $\rho$ in $L^1$ by its uniform continuity and concentration of the kernel. All these densities are bounded for this fixed $r$.

For every $h\in X$, the pairing $\int D_\zeta h\,dm_{\mathbb T}$ is the density of $\Lambda_{h(r\,\cdot)}$ divided by $p$. It belongs to $H^1_0$ with bounded boundary values, hence to $H^\infty_0$. Finally define

$$
V_\zeta=1+\omega_\zeta+|U_\zeta|/(2\rho).
$$

 These positive weights lie between one and a fixed finite constant, and each integrates to at most three.

<a id="subsection-sublinear-bounds-for-moving-slices-one-analytic-factor-in-the-first-variable"></a>

### (xiv) One analytic factor in the first variable

Let $H=H^2(\mathbb T_w)$. For $h\in H$ put $\left\|h\right\|_\zeta^2=\int |h|^2 V_\zeta\,dm_{\mathbb T}$. There is an analytic operator $J(z)$ on $H$, with $J,J^{-1}$ bounded, satisfying

<a id="equation-sublinear-bounds-for-moving-slices-one-analytic-factor-in-the-first"></a>

$$
{\left\|J(\zeta)h\right\|}=\left\|h\right\|_\zeta
                          \quad\text{a.e. on }{\mathbb T}.
\tag{2.4.18}
$$

 Here and below take strong radial values for operators.

**Proof.** On $H^2(\mathbb T_\zeta,H)$ introduce the equivalent norm squared $\int \left\|h(\zeta)\right\|_\zeta^2\,dm_{\mathbb T}(\zeta)$. The shift is a pure isometry for this norm. Its range has orthogonal complement isomorphic to $H$, since the quotient is the space of constant terms. Identify $H$ unitarily with this complement and extend the identification by shifts. This gives an isometry from the ordinary Hardy space onto the weighted one. Indeed the translates are orthogonal, and any vector orthogonal to all of them lies in every shifted space by successively removing the shift.

In ordinary norms this map and its inverse are bounded and commute with the shift. Thus they are multipliers $L,J$ by bounded analytic operators. To see this, apply the map to constants, then to polynomials, and bound the resulting pointwise symbol by applying the adjoint to reproducing kernels. Both symbols and their adjoints have strong radial values simultaneously almost everywhere by the Hilbert-valued Hardy theorem on a countable dense set and the uniform bounds. Their products remain identities.

For $x,y\in H$, pair $L(\zeta)x,L(\zeta)y$ in the weighted norm. Every Fourier coefficient of this pairing equals that of the constant $\langle x,y\rangle$, by applying the isometry to shifts. By separability this holds for all $x,y$ on a common full measure set. Taking $L^{-1}=J$ gives [(2.4.18)](#equation-sublinear-bounds-for-moving-slices-one-analytic-factor-in-the-first). $\square$

<a id="subsection-sublinear-bounds-for-moving-slices-a-uniform-spectral-gap"></a>

### (xv) A uniform spectral gap

Take $E_j=\bigwedge^j\mathbb C^m\otimes H$ and let $J$ act on the function coordinate in all degrees. With $\iota$ denoting exterior contraction, put

$$
{\mathsf a}(z)=J(z)M_{\iota_{F_z}}J(z)^{-1},\qquad
    A_0(z)={\mathsf a}(z)|_{E_1},\qquad e(z)=J(z)1/\sqrt3 .
$$

 Here $M$ means pointwise action on functions of $w$. These are bounded analytic objects with $\mathsf a^2=0$. By [(2.4.18)](#equation-sublinear-bounds-for-moving-slices-one-analytic-factor-in-the-first), ${\left\|{\mathsf a}\right\|}\le1,\ {\left\|e\right\|}\le1$ on the boundary, hence also inside by the maximum principle applied to scalar pairings. We use that the exterior contraction by a row has norm equal to its Euclidean norm.

For each fixed $z$ take a disk algebra inverse $g$ for $F_z$ of norm at most $1/\kappa$. Freeze $g$ and let $M_{g\wedge}$ mean exterior multiplication by $g$. The operators $J(\xi)M_{g\wedge}J(\xi)^{-1}$ have norm at most $1/\kappa$ on the circle and hence at $\xi=z$. Call that value $S$. Then

$$
{\mathsf a} S+S{\mathsf a}=I .
$$

 For $v\in\ker{\mathsf a}$, this gives ${\left\|\mathsf a^*v\right\|}\ge\kappa{\left\|v\right\|}$. Also $\ker{\mathsf a}={\operatorname{ran}}{\mathsf a}$, and ${\mathsf a}$ restricted to the orthogonal complement of its kernel has inverse of norm at most $1/\kappa$ onto that range, by projecting $S$ to the complement.

Consequently $K_1={\mathsf a}+\mathsf a^*$ satisfies $\kappa^2 I\le K_1^2\le I$ by the orthogonal splitting. This is the operator $K$ of [§2.4(ii)](#subsection-sublinear-bounds-for-moving-slices-local-approximants-to-a-row). The same conclusions hold at almost every boundary point, either directly or by strong limits of the operators and their adjoints. No analytic choice of the slice inverse was used.

<a id="subsection-sublinear-bounds-for-moving-slices-passing-from-the-slices-to-the-disk"></a>

### (xvi) Passing from the slices to the disk

Define on $E_1\times E_0$ the bilinear form

$$
T_\zeta(h,y)=\int D_\zeta(w)(J^{-1}h)(w)(J^{-1}y)(w)\,dm_{\mathbb T}(w).
$$

 It is the boundary form of a bounded analytic $T$ with $T(0)=0$. Indeed first omit the two $J^{-1}$'s. Fixed polynomial inputs give analytic moments vanishing at zero by [§2.4(xiii)](#subsection-sublinear-bounds-for-moving-slices-smooth-only-the-second-coordinate). The uniform $L^\infty$ bound on $D_\zeta$ for fixed $r$ extends this to all inputs. The Cauchy formula for each pairing gives an operator-norm convergent power series inside. Restore the analytic inputs. Weak boundary limits on all fixed inputs hold simultaneously by separability, the uniform bounds and strong convergence of the substituted vectors.

By [(2.4.18)](#equation-sublinear-bounds-for-moving-slices-one-analytic-factor-in-the-first) the part from $U_\zeta$ has norm at most $2\rho$ by Cauchy–Schwarz. For $B(h,g)=T(h,A_0g)$ the main part is

$$
\frac Wp\int (F_\zeta J^{-1}h)(F_\zeta J^{-1}g)
                                    \,\omega_\zeta\,dm_{\mathbb T}.
$$

 This part is symmetric. Thus ${\left\|B-B^\top\right\|}\le4\rho$ on the boundary and inside. By polynomial approximation, for $a,b\in H$ we have

$$
\int ab\,\omega_\zeta\,dm_{\mathbb T}=\int a(rw)b(rw)\,d\mu_\zeta(w).
$$

 The map $h\mapsto (F_\zeta J^{-1}h)(r\,\cdot)$ is contractive into $H_\zeta$ by subharmonicity and [(2.4.18)](#equation-sublinear-bounds-for-moving-slices-one-analytic-factor-in-the-first).

Thus for $W>0$, $\sigma_j(B)\le\sigma_j(\zeta)+2\rho$ on the circle. For $W=0$ we have ${\left\|B\right\|}\le2\rho$. Whenever $\sigma_j(B)>s$, then $\sigma_j(\zeta)>s/2$ and $\sigma_j(B)\le2\sigma_j(\zeta)$. Each analytic minor in [(2.4.16)](#equation-sublinear-bounds-for-moving-slices-an-analytic-bilinear-form-2) is therefore bounded by $\exp(L_\mu(s/2))$ on the circle and hence inside. This proves [(2.4.15)](#equation-sublinear-bounds-for-moving-slices-an-analytic-bilinear-form) with $L=L_\mu(s/2)$.

<a id="subsection-sublinear-bounds-for-moving-slices-the-value-at-zero-and-the-boundary-mean"></a>

### (xvii) The value at zero and the boundary mean

Apply [§2.4(ii)](#subsection-sublinear-bounds-for-moving-slices-local-approximants-to-a-row)–[§2.4(xi)](#subsection-sublinear-bounds-for-moving-slices-one-extra-row-and-column) with $\alpha=T(\cdot,e)$ and $u=T(a_0e,e)$. We have $u(0)=0$ since $T(0)=0$. Thus for $0<q<1$,

<a id="equation-sublinear-bounds-for-moving-slices-the-value-at-zero-and-the"></a>

$$
{\left|\int_{\mathbb T}(pu)(q\zeta)\,dm_{\mathbb T}\right|}
                        \le C_\kappa s L^\beta .
\tag{2.4.19}
$$

 Recall that $\left\|f\right\|_2^2<2$. This estimate is independent of the radius $r$ used to smooth the second coordinate.

All terms in $u$ have their asserted radial limits. Indeed $A_0,A_0^*$ have strong radial values by [§2.4(xv)](#subsection-sublinear-bounds-for-moving-slices-a-uniform-spectral-gap) and $(A_0A_0^*)^{-1}$ also does, by the uniform gap and the inverse difference formula. The weak limits of $T$ can be paired with strongly converging inputs. Since $u$ is bounded, $p(q\,\cdot)\to p$ in $L^1$ and dominated convergence with weight $|p|$ give [(2.4.19)](#equation-sublinear-bounds-for-moving-slices-the-value-at-zero-and-the) on the boundary.

There $J^{-1}e=1/\sqrt3$, and $F_\zeta J^{-1}a_0e=J^{-1}A_0a_0e=1/\sqrt3$. The probability density $\omega_\zeta$ therefore gives

$$
p(\zeta)u(\zeta)=W(\zeta)/3+R(\zeta),\qquad
        |R(\zeta)|\le2\rho\kappa^{-1}|p(\zeta)|.
$$

 The error bound uses the norm estimate for the part of $T$ from $U_\zeta$. Since $\int W\,dm_{\mathbb T}\ge1-K\epsilon$,

<a id="equation-sublinear-bounds-for-moving-slices-the-value-at-zero-and-the-2"></a>

$$
(1-K\epsilon)/3
                \le C_\kappa s L^\beta+4\rho\kappa^{-1}.
\tag{2.4.20}
$$

 Here $\epsilon<s/16,\ \rho=s/8,\ L\ge1$. Choosing the constant in [(2.4.2)](#equation-sublinear-bounds-for-moving-slices-the-effective-number-of-singular-values) sufficiently small gives a contradiction. This proves both theorems. $\square$

<a id="subsection-sublinear-bounds-for-moving-slices-infinite-rank-with-a-uniform-lower-bound"></a>

### (xviii) Infinite rank with a uniform lower bound

Suppose $\sigma_j(\zeta)\le Cj^{-a}$ uniformly, with $C\ge1$ and $a>\beta$. Put $N=(2C/s)^{1/a}$. Using the integral of a decreasing function,

<a id="equation-sublinear-bounds-for-moving-slices-infinite-rank-with-a-uniform-lower"></a>

$$
L_\mu(s/2)\le 1+a\sum_{1\le j\le N}\log(N/j)
             \le 1+a\int_0^N\log(N/x)\,dx=1+aN .
\tag{2.4.21}
$$

 Thus $sL_\mu(s/2)^\beta\to0$ at a rate depending only on $a,C,\delta$, and the conclusion is a uniform positive lower bound for $\mathcal C_F(\mu)$. More generally the same reasoning works for a uniform $o(j^{-\beta})$ bound by separating off finitely many initial terms.

**Example at $a=1$.** Take any measurable phases $\theta_k(\zeta)$ and the conditional densities relative to circle measure

<a id="equation-sublinear-bounds-for-moving-slices-infinite-rank-with-a-uniform-lower-2"></a>

$$
1+\tfrac12\sum_{k\ge1}2^{-k}
           \cos(2^k t+\theta_k(\zeta)),\qquad w=e^{it}.
\tag{2.4.22}
$$

 They lie between $1/2$ and $3/2$. Truncation after $k=n$ gives a form of rank at most $2^n+1$ on the original Hilbert space. The discarded tail has form norm at most $2^{-n}$ by the lower bound on the density. Thus $\sigma_j\le C/j$ uniformly.

For $k\ge3$ compress to the monomials of indices $3\cdot2^{k-3}$ through $5\cdot2^{k-3}$. Their pairwise sums can hit only the frequency $2^k$ among the nonzero moments. The matrix is a nonzero multiple of the reverse identity, of size $2^{k-2}+1$. These sizes prove infinite rank. The same compression and the upper bound on the density give $\sigma_{2^{k-2}+1}\ge c\,2^{-k}$, so a summable uniform majorant would be impossible.

<a id="subsection-sublinear-bounds-for-moving-slices-the-infimum-and-the-dimension-free-disk-input"></a>

### (xix) The infimum and the dimension-free disk input

The unrestricted infimum [(2.3.24)](#equation-moving-slice-measures-the-unrestricted-infimum), the approximation by trigonometric densities and the reduction for the fixed singular generator are proved in [§2.3(xiii)](#subsection-moving-slice-measures-the-unrestricted-infimum) and [§2.3(xiv)](#subsection-moving-slice-measures-the-remaining-uniform-estimate). They apply to this estimate as well. For the disk input use [(2.3.25)](#equation-moving-slice-measures-two-formulas-on-the-disk)–[(2.3.27)](#equation-moving-slice-measures-a-disk-estimate-independent-of-the-2) and [§2.3(xvii)](#subsection-moving-slice-measures-returning-to-the-disk-algebra). Write $\kappa_0=c_\delta>0$ for the Hardy lower bound there and $\kappa=\kappa_0/2$. For continuous data the disk algebra inverse has norm at most $2/\kappa_0=1/\kappa$, as required in [§2.4(xii)](#subsection-sublinear-bounds-for-moving-slices-passing-to-analytic-functionals-on-the-disk). This constant is independent of $m$, as are the constants in [(2.4.1)](#equation-sublinear-bounds-for-moving-slices) and [(2.4.2)](#equation-sublinear-bounds-for-moving-slices-the-effective-number-of-singular-values). The proof of [(2.4.2)](#equation-sublinear-bounds-for-moving-slices-the-effective-number-of-singular-values) uses the bilinear form and its symmetry before perturbation, both consequences of scalar multiplication in the second disk.

<a id="section-the-two-orientations-of-a-slice"></a>

## 2.5. The two orientations of a slice

A lower bound on a supremum of absolute pairings need not survive averaging of measures. To treat a vertical and a horizontal component together, [Theorem 2.5.2](#theorem-controlling-every-analytic-moment) controls all analytic moments with a single column. This additional information prevents an uncontrolled cancellation between the two tests.

Let $A=A({\mathbb D^2})$ be the bidisk algebra. Fix an analytic row $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the closed bidisk, $0<\delta<1$. Use Euclidean norms. For a finite measure on ${\mathbb T^2}$ put

$$
\mathcal C_F(\mu)=\sup_{G\in A^{m\times1},\ {\left\|G\right\|_{\infty}}\le1}
                                    {\left|\int FG\,d\mu\right|}.
$$

 Call a probability a vertical test of order $d$ if, given the first coordinate, the second has a conditional law which is a mixture of at most $d$ disk harmonic measures. Point masses on the circle are allowed. Locations and weights may vary measurably. Exchange coordinates for a horizontal test.

<a id="theorem-the-two-orientations-of-a-slice"></a>

#### Theorem 2.5.1.

 Let $\mu$ be any convex combination of one vertical test of order $d\ge1$ and one horizontal test of order $k\ge1$. Then

<a id="equation-the-two-orientations-of-a-slice"></a>

$$
\boxed{\quad\mathcal C_F(\mu)\ge
         c_\delta\big[d k\,\log^2(2d k)\big]^{-\beta}.\quad}
\tag{2.5.1}
$$

 Here $\beta=1/2+\arccos(\kappa)/\pi<1$, with $1/\kappa>1$ a uniform disk algebra corona bound for the gap $\delta$. All constants are independent of $m$.

Each component could have arbitrarily complicated slices in the other direction. Merely bounding the absolute pairing on each component separately would allow cancellation. We produce compatible approximate solutions. [§2.5(viii)](#subsection-the-two-orientations-of-a-slice-compact-sets-with-two-types-of-fibers) also gives a uniform approximation on compact unions of graphs. [§2.5(ix)](#subsection-the-two-orientations-of-a-slice-only-part-of-the-circle-needs-simple-slices) treats an unrestricted part of the measure when the first marginal is Haar.

<a id="subsection-the-two-orientations-of-a-slice-controlling-every-analytic-moment"></a>

### (i) Controlling every analytic moment

Take a probability $\mu=\lambda(d\zeta)\mu_\zeta(dw)$ on ${\mathbb T^2}$. On the closure of ${A({\mathbb D})}$ in $L^2(\mu_\zeta)$ consider the symmetric bilinear form

$$
(h,g)\longmapsto\int hg\,d\mu_\zeta .
$$

 Write $\sigma_j(\zeta)$ for its approximation numbers as a map to the linear dual. They lie in $[0,1]$. Measurability follows by increasing polynomial compressions as in [§2.4(i)](#subsection-sublinear-bounds-for-moving-slices-the-effective-number-of-singular-values).

Take $L\ge1$ and a measurable $0<t(\zeta)\le1$ satisfying

<a id="equation-the-two-orientations-of-a-slice-controlling-every-analytic-moment"></a>

$$
\sum_{j\ge1}\log^+\!\big(\sigma_j(\zeta)/t(\zeta)\big)
                                 \le L
\tag{2.5.2}
$$

 almost everywhere for the absolutely continuous part of $\lambda$. We may set $t=0$ on a support of its singular part. Elsewhere on the relevant set $t\ge e^{-L}$ because $\sigma_1=1$. Put $T_\mu=\int t\,d\lambda$. For $v\in L^1(\mu)$ put

$$
\mathcal N_\mu(v)=\sup_{a\in A,\ {\left\|a\right\|_{\infty}}\le1}
                                   {\left|\int av\,d\mu\right|}.
$$

<a id="theorem-controlling-every-analytic-moment"></a>

#### Theorem 2.5.2.

 With $K_L=C_\delta L^\beta\ge1$ and any $\epsilon>0$ there is a column $G\in A^{m\times1}$ with

<a id="equation-the-two-orientations-of-a-slice-controlling-every-analytic-moment-2"></a>

$$
{\left\|G\right\|_{\infty}}\le K_L,\qquad
     \mathcal N_\mu(1-FG)\le K_L T_\mu+\epsilon .
\tag{2.5.3}
$$

 The same holds on interchanging coordinates. In particular one may use $t=e^{-L/d}$ wherever the form has rank at most $d$. A mixture of $d$ harmonic measures has this property by the disk mean formula. Elsewhere the choice $t=1$ is always valid.

<a id="subsection-the-two-orientations-of-a-slice-the-disk-estimate-being-used"></a>

### (ii) The disk estimate being used

We use [Lemma 2.4.3](#lemma-local-approximants-to-a-row) and [§2.4(x)](#subsection-sublinear-bounds-for-moving-slices-an-analytic-bilinear-form)–[§2.4(xi)](#subsection-sublinear-bounds-for-moving-slices-one-extra-row-and-column) in the following form.

Let ${\mathsf a}(z)$ be an analytic differential lowering degree on a separable graded Hilbert space $\bigoplus_{j=0}^m E_j$, with

$$
\mathsf a^2=0,\qquad \kappa^2 I\le({\mathsf a}+\mathsf a^*)^2\le I.
$$

 Write $A_0={\mathsf a}|_{E_1}$ and $a_0=A_0^*(A_0 A_0^*)^{-1}$. Let $e$ be an analytic unit-ball-valued vector in $E_0$ and $T$ a bounded analytic bilinear form on $E_1\times E_0$ vanishing at zero. For $B(h,g)=T(h,A_0g)$ assume

$$
{\left\|B-B^\top\right\|}\le s,\qquad
      \sum_j\log^+(\sigma_j(B)/s)\le L,\qquad 0<s<1/4 .
$$

 Then for an outer $p\in H^1$,

<a id="equation-the-two-orientations-of-a-slice-the-disk-estimate-being-used"></a>

$$
{\left|\int_{\mathbb T} p\,T(a_0 e,e)\,dm_{\mathbb T}\right|}
                  \le C_\kappa s L^\beta\left\|p\right\|_{H^1} .
\tag{2.5.4}
$$

 Use radial limits when available, as they will be here. Indeed the bound on the sum is the bound on the logarithm of the supremum of the rescaled minors. The bordered minor argument gives the local rows with error $C_\kappa s$. Use the square root of $p$ in [Lemma 2.4.3](#lemma-local-approximants-to-a-row).

**What changes here.** We apply [(2.5.4)](#equation-the-two-orientations-of-a-slice-the-disk-estimate-being-used) with a fixed $s=1/8$. Instead of making the test on the row small by assumption, we choose the outer factor to put the size of that test into $\left\|p\right\|_{H^1}$. The factor also allows a different threshold $t$ on every slice. This is needed for the estimate on all moments.

<a id="subsection-the-two-orientations-of-a-slice-an-analytic-factor-in-the-integrand"></a>

### (iii) An analytic factor in the integrand

For $a\in A$ write $b(\zeta)=\sup_{w\in{\mathbb T}}|a(\zeta,w)|$. Suppose a row measure $\nu$ on ${\mathbb T^2}$ satisfies

$$
\int a F G\,d\mu=\int d\nu\,G
                           \qquad (G\in A^{m\times1}).
$$

 We will prove

<a id="equation-the-two-orientations-of-a-slice-an-analytic-factor-in-the-integrand"></a>

$$
\boxed{\quad {\left|\int a\,d\mu\right|}\le K_L
           \left(\left\|\nu\right\|_{\mathrm{TV}}+\int b t\,d\lambda\right).\quad}
\tag{2.5.5}
$$

 Disintegrate $d\nu=\xi\,\tau(d\zeta)\eta_\zeta(dw)$ using its variation and polar row. For each disk algebra column $h$, the measure on the first circle

$$
\left(\int a F h\,d\mu_\zeta\right)d\lambda
                    -\left(\int \xi h\,d\eta_\zeta\right)d\tau
$$

 annihilates every nonnegative power. Its density is in $H^1_0$ by the F. and M. Riesz theorem. Write $\lambda=Wm_{\mathbb T}+\lambda_s,\ \tau=Em_{\mathbb T}+\tau_s$. On the singular parts use separability and test with the slice inverse of norm at most $1/\kappa$ to obtain

<a id="equation-the-two-orientations-of-a-slice-an-analytic-factor-in-the-integrand-2"></a>

$$
\int {\left|\int a\,d\mu_\zeta\right|}\,d\lambda_s
                             \le \kappa^{-1}\tau_s({\mathbb T}).
\tag{2.5.6}
$$

 Only the first marginal is being decomposed here.

Take $s=1/8,\ \rho=s/8$, an arbitrary $\eta>0$, and let $p$ be outer with boundary modulus

<a id="equation-the-two-orientations-of-a-slice-an-analytic-factor-in-the-integrand-3"></a>

$$
P=2btW/s+E/\rho+\eta(1+W),\qquad
     \left\|p\right\|_{H^1}\le 2\int bt\,d\lambda/s+\left\|\nu\right\|_{\mathrm{TV}}/\rho+2\eta .
\tag{2.5.7}
$$

 The ratio $bW/P$ is at most $s e^L/2$. Use zero on sets where $W=0$ for ratios with numerator $W$.

<a id="subsection-the-two-orientations-of-a-slice-keeping-the-original-singular-values"></a>

### (iv) Keeping the original singular values

Let $(\cdot)_r$ mean Poisson smoothing in $w$, with densities relative to normalized Haar measure. Put

$$
\omega_\zeta=(\mu_\zeta)_r,\qquad
 D_\zeta=\frac Wp(a F\mu_\zeta)_r-\frac Ep(\xi\eta_\zeta)_r
                =\frac Wp a F\,\omega_\zeta+U_\zeta .
$$

 Choose $r<1$ close enough to one that $\int |U_\zeta|\,dm_{\mathbb T}\le 2\rho$ uniformly. By [(2.5.7)](#equation-the-two-orientations-of-a-slice-an-analytic-factor-in-the-integrand-3), $W/P\le1/\eta$. Uniform continuity of $a F$ therefore bounds the commutation error by $\rho$, and $E/P\le\rho$ gives the other term. All densities used here are bounded at fixed $\eta,r$. The pairings of $D_\zeta$ with disk algebra columns are in $H^\infty_0$ by [§2.5(iii)](#subsection-the-two-orientations-of-a-slice-an-analytic-factor-in-the-integrand) applied to $h(r\,\cdot)$ and division by $p$.

Use exactly the construction of [§2.4(xiv)](#subsection-sublinear-bounds-for-moving-slices-one-analytic-factor-in-the-first-variable)–[§2.4(xvi)](#subsection-sublinear-bounds-for-moving-slices-passing-from-the-slices-to-the-disk). For $H=H^2(\mathbb T_w)$ choose the bounded analytic invertible factor $J$ with bounded inverse and

$$
\left\|J(\zeta)h\right\|^2=
            \int |h|^2(1+\omega_\zeta+|U_\zeta|/(2\rho))\,dm_{\mathbb T}.
$$

 On the exterior powers tensored with $H$ the differential ${\mathsf a}=J M_{\iota_F}J^{-1}$ has the gap in [§2.5(ii)](#subsection-the-two-orientations-of-a-slice-the-disk-estimate-being-used) by the disk slice inverse. Put $e=J1/\sqrt3$ and

$$
T_\zeta(h,y)=\int D_\zeta(J^{-1}h)(J^{-1}y)\,dm_{\mathbb T} .
$$

 This is the boundary form of a bounded analytic $T$ vanishing at zero. Its error term has norm at most $2\rho$. The construction of ${\mathsf a}$ uses $F$ alone, so the auxiliary multiplier $a$ need have no lower bound.

<a id="subsection-the-two-orientations-of-a-slice-why-multiplication-is-allowed"></a>

### (v) Why multiplication is allowed

For $B(h,g)=T(h,A_0g)$ put $v_h=F J^{-1}h$ on the second disk, suppressing the boundary point $\zeta$. Then $B$ differs by at most $2\rho$ from

$$
\frac Wp\int a\,v_h v_g\,\omega_\zeta\,dm_{\mathbb T}
       =\frac Wp\int a(\zeta,rw)v_h(rw)v_g(rw)\,d\mu_\zeta(w).
$$

 The equality holds by the disk mean formula and approximation. The map $h\mapsto v_h(r\,\cdot)$ into the conditional Hilbert space is contractive by subharmonicity and the definition of $J$. Multiplying one input there by $a(\zeta,r\,\cdot)$ costs at most $b(\zeta)$. Consequently

$$
{\left\|B-B^\top\right\|}\le4\rho,\qquad
       \sigma_j(B)\le (W b/P)\,\sigma_j(\zeta)+2\rho .
$$

 For $W>0$ and $\sigma_j(B)>s$, we get $\sigma_j(B)/s\le \sigma_j(\zeta)/t(\zeta)$ by [(2.5.7)](#equation-the-two-orientations-of-a-slice-an-analytic-factor-in-the-integrand-3). For $W=0$ the second term alone suffices. Thus the hypotheses for [(2.5.4)](#equation-the-two-orientations-of-a-slice-the-disk-estimate-being-used) hold, using the maximum principle separately for each analytic minor and each pairing of $B-B^\top$.

On the boundary $J^{-1}e=F J^{-1}a_0e=1/\sqrt3$. Therefore

$$
{\left|pT(a_0e,e)-\tfrac W3\int a\,\omega_\zeta\,dm_{\mathbb T}\right|}
                          \le 2\rho\kappa^{-1}P.
$$

 The radial limit in [(2.5.4)](#equation-the-two-orientations-of-a-slice-the-disk-estimate-being-used) follows as in [§2.4(xvii)](#subsection-sublinear-bounds-for-moving-slices-the-value-at-zero-and-the-boundary-mean). Combine [(2.5.4)](#equation-the-two-orientations-of-a-slice-the-disk-estimate-being-used), [(2.5.6)](#equation-the-two-orientations-of-a-slice-an-analytic-factor-in-the-integrand-2) and [(2.5.7)](#equation-the-two-orientations-of-a-slice-an-analytic-factor-in-the-integrand-3), then take $r\uparrow1$ and $\eta\downarrow0$. Uniform continuity of $a$ gives [(2.5.5)](#equation-the-two-orientations-of-a-slice-an-analytic-factor-in-the-integrand), after increasing $C_\delta$. $\square$

<a id="subsection-the-two-orientations-of-a-slice-the-column-is-independent-of-the-moment"></a>

### (vi) The column is independent of the moment

For $a$ in the unit ball of $A$ take a Hahn–Banach extension in [(2.5.5)](#equation-the-two-orientations-of-a-slice-an-analytic-factor-in-the-integrand) of norm $\mathcal C_F(a\mu)$. It follows that

<a id="equation-the-two-orientations-of-a-slice-the-column-is-independent-of-the"></a>

$$
\inf_{{\left\|G\right\|_{\infty}}\le K_L}{\operatorname{Re}}\int a(1-FG)\,d\mu
                         \le K_L T_\mu.
\tag{2.5.8}
$$

 The infimum here is over bidisk algebra columns.

Take the closure of this column ball in $L^2(\mu)^m$. It is convex, norm closed and bounded, hence weakly compact. For every finite list of tests there is one element of the closure satisfying all the inequalities in [(2.5.8)](#equation-the-two-orientations-of-a-slice-the-column-is-independent-of-the). Indeed the vector of real pairings traces a compact convex set. If it misses the closed lower orthant with vertex $K_L T_\mu$ in each coordinate, strict separation gives nonnegative weights summing to one. The resulting convex combination of tests contradicts [(2.5.8)](#equation-the-two-orientations-of-a-slice-the-column-is-independent-of-the).

Weak compactness gives one element for all the tests. Rotations of $a$ turn the real inequalities into absolute ones. Approximate this element within $\epsilon$ in $L^2(\mu)^m$ by a bidisk algebra column of norm at most $K_L$. The change in every pairing is at most $\epsilon$ by Cauchy–Schwarz, proving [(2.5.3)](#equation-the-two-orientations-of-a-slice-controlling-every-analytic-moment-2). $\square$

**Complex measures.** The proof also works with $d\mu=c\,d\pi$, where $\pi$ is a probability and $|c|\le1$ is measurable. Use $L^2(\pi)$, disintegrate $\pi$, and in [(2.5.2)](#equation-the-two-orientations-of-a-slice-controlling-every-analytic-moment) take the form $\int c\,h g\,d\pi_\zeta$ on the corresponding polynomial closure. For this version assume $t\ge e^{-L}$ on the absolutely continuous part. In [§2.5(iv)](#subsection-the-two-orientations-of-a-slice-keeping-the-original-singular-values) retain $\omega_\zeta=(\pi_\zeta)_r$ for the weight and use $(c\pi_\zeta)_r$ in the main term. Only $aF$ moves through the convolution. Its error is bounded as before, and in [§2.5(v)](#subsection-the-two-orientations-of-a-slice-why-multiplication-is-allowed) the multiplier on the form remains $a(\zeta,r\,\cdot)$. This proves the stated version.

<a id="subsection-the-two-orientations-of-a-slice-combining-the-two-directions"></a>

### (vii) Combining the two directions

More generally, take measures $\mu_i=c_i\pi_i$ as in [§2.5(vi)](#subsection-the-two-orientations-of-a-slice-the-column-is-independent-of-the-moment), $i=1,2$. Either order of coordinates may be used separately for each measure. Write $K_i=C_\delta L_i^\beta,\ T_i=\int t_i\,d\lambda_i$. Use [(2.5.3)](#equation-the-two-orientations-of-a-slice-controlling-every-analytic-moment-2) twice to obtain $G_i$, and put $R_i=1-FG_i$. Then

$$
G=G_1+R_1G_2,\quad 1-FG=R_1 R_2,\quad
    {\left\|G\right\|_{\infty}}\le K_1+(1+K_1)K_2\le3K_1K_2 .
$$

 Since the other residual is analytic and bounded by $1+K_{3-i}$, we have

<a id="equation-the-two-orientations-of-a-slice-combining-the-two-directions"></a>

$$
\mathcal N_{\mu_i}(R_1R_2)
                \le (1+K_{3-i})(K_i T_i+\epsilon).
\tag{2.5.9}
$$

 This is the reason to retain every analytic moment in [(2.5.3)](#equation-the-two-orientations-of-a-slice-controlling-every-analytic-moment-2). For $\mu=\theta\mu_1+(1-\theta)\mu_2$, $0\le\theta\le1$, take $\epsilon\downarrow0$ to get

<a id="equation-the-two-orientations-of-a-slice-combining-the-two-directions-2"></a>

$$
{\left|\int 1\,d\mu\right|}
   \le 3K_1K_2\mathcal C_F(\mu)
         +2K_1K_2\big[\theta T_1+(1-\theta)T_2\big].
\tag{2.5.10}
$$

For [Theorem 2.5.1](#theorem-the-two-orientations-of-a-slice) put $D=dk,\ u=B_\delta\log(2D)$ and $L_1=du,\ L_2=ku$. Choose $B_\delta$ sufficiently large that $u\ge1$ and

$$
2 C_\delta^2(Du^2)^\beta e^{-u}<1/2
                                 \qquad(D\ge1).
$$

 This is possible by exponential decay in $u$. Both $T_i\le e^{-u}$, and the left side of [(2.5.10)](#equation-the-two-orientations-of-a-slice-combining-the-two-directions-2) is one. Rearrangement proves [(2.5.1)](#equation-the-two-orientations-of-a-slice). $\square$

The same residual product works for any fixed finite number of measures. Each additional residual multiplies the bound by at most one plus its column norm.

<a id="subsection-the-two-orientations-of-a-slice-compact-sets-with-two-types-of-fibers"></a>

### (viii) Compact sets with two types of fibers

Let $S=S_1\cup S_2$ be a union of compact sets. Suppose $S_1\subset{\mathbb T}\times{\overline{\mathbb D}}$ has at most $d$ points in each vertical fiber and $S_2\subset{\overline{\mathbb D}}\times{\mathbb T}$ has at most $k$ in each horizontal fiber. Write $D=dk$. For any $u\ge1,\ \epsilon>0$ there exists $G\in A^{m\times1}$ with

<a id="equation-the-two-orientations-of-a-slice-compact-sets-with-two-types-of"></a>

$$
\begin{aligned}
        {\left\|G\right\|_{\infty}}&\le 3 C_\delta^2(Du^2)^\beta,\\
      \sup_S|1-FG|&\le 2 C_\delta^2(Du^2)^\beta e^{-u}
                                      +\epsilon .
 \end{aligned}
\tag{2.5.11}
$$

 In particular an error $\varepsilon\in(0,1/2)$ costs at most $C'_\delta[D\log^2(2D/\varepsilon)]^\beta$.

**Proof.** Take an arbitrary complex measure $\xi$ of variation one on $S$, assigning the overlap to the first set. Disintegrate the variation on each piece in its stated order. Replace each interior point of a conditional law by its disk harmonic measure, retaining its complex coefficient for the signed law. This preserves every analytic pairing, including those with $FG$. Each resulting complex measure is dominated by the positive one obtained from the variation, and after normalization has precisely the form in [§2.5(vi)](#subsection-the-two-orientations-of-a-slice-the-column-is-independent-of-the-moment). The conditional bilinear form has rank at most the number of original points by evaluation. A piece of zero mass can be discarded.

Apply [(2.5.10)](#equation-the-two-orientations-of-a-slice-combining-the-two-directions-2) with $L_1=du,\ L_2=ku$ and weights the two masses. This gives the support functional inequality for [(2.5.11)](#equation-the-two-orientations-of-a-slice-compact-sets-with-two-types-of). Explicitly, the real part of $\int 1\,d\xi$ is at most the supremum of ${\operatorname{Re}}\int FG\,d\xi$ over the indicated column ball plus the first error term in [(2.5.11)](#equation-the-two-orientations-of-a-slice-compact-sets-with-two-types-of). Hahn–Banach separation in $C(S)$ proves the assertion with arbitrary $\epsilon>0$. For the last claim take $u=B_\delta\log(2D/\varepsilon)$ as in [§2.5(vii)](#subsection-the-two-orientations-of-a-slice-combining-the-two-directions). $\square$

<a id="subsection-the-two-orientations-of-a-slice-only-part-of-the-circle-needs-simple-slices"></a>

### (ix) Only part of the circle needs simple slices

Return to a probability with $\lambda=m_{\mathbb T}$. If $\nu$ represents $G\mapsto\int FG\,d\mu$, write $E$ for the density of the absolutely continuous part of the first marginal of its variation. Then for every $t,L$ in [(2.5.2)](#equation-the-two-orientations-of-a-slice-controlling-every-analytic-moment),

<a id="equation-the-two-orientations-of-a-slice-only-part-of-the-circle-needs"></a>

$$
\boxed{\quad
     \int_{\mathbb T}\log\frac1{E+t}\,dm_{\mathbb T}
                         \le \log C_\delta+\beta\log L .\quad}
\tag{2.5.12}
$$

 Indeed the singular first-marginal part of $\nu$ annihilates bidisk algebra columns, by the singular part argument in [§2.5(iii)](#subsection-the-two-orientations-of-a-slice-an-analytic-factor-in-the-integrand) for $a=1$ and polynomial density. Discard it. For a disk algebra function $a$ of the first variable, use $a\nu$ for the representing measure in [(2.5.5)](#equation-the-two-orientations-of-a-slice-an-analytic-factor-in-the-integrand). This gives

$$
|a(0)|\le K_L\int |a|(E+t)\,dm_{\mathbb T} .
$$

 Use radial dilations of the outer function with modulus $1/(E+t)$. This function is bounded by $e^L$ since $t\ge e^{-L}$, and its log modulus is integrable. Pass to the limit by dominated convergence. The outer value at zero gives [(2.5.12)](#equation-the-two-orientations-of-a-slice-only-part-of-the-circle-needs). $\square$

**A positive fraction.** Suppose the conditional rank is at most $d$ on a set of Haar measure $p>0$ and arbitrary elsewhere. Put $t=e^{-u}$ on this set and one elsewhere, $L=du$, $u\ge1$. The outer function of modulus $1/t$ gives directly, with $\nu$ chosen of least variation,

<a id="equation-the-two-orientations-of-a-slice-only-part-of-the-circle-needs-2"></a>

$$
e^{pu}\le C_\delta(du)^\beta
                             (1+e^u\mathcal C_F(\mu)).
\tag{2.5.13}
$$

 Thus if $e^{pu}\ge2C_\delta(du)^\beta$, the test norm is at least $e^{-u}$. Such $u$ exists for every $p>0$, uniformly for fixed $p,d,\delta$. No bound on the ranks of the other slices is involved.

<a id="subsection-the-two-orientations-of-a-slice-a-distributional-restriction-on-the-slices"></a>

### (x) A distributional restriction on the slices

Keep the Haar marginal, and put $c=\mathcal C_F(\mu)$. One has $c>0$ since the row has an inverse in the bidisk algebra by its maximal ideal space. For $L\ge1$ define the measurable function

$$
x_L(\zeta)=\max\{x\in[0,L]:
               \sum_j\log^+(e^x\sigma_j(\zeta))\le L\}.
$$

 The partial sums are continuous in $x$, so the allowed set is a closed interval beginning at zero. Its endpoint can also be computed by rational tests. Take $t=e^{-x_L}$ in [(2.5.12)](#equation-the-two-orientations-of-a-slice-only-part-of-the-circle-needs) and $\left\|\nu\right\|_{\mathrm{TV}}=c$. Since

$$
E+t\le\max(c,t)\,(1+E/c),\qquad \int E\,dm_{\mathbb T}\le c ,
$$

 Jensen's inequality gives

<a id="equation-the-two-orientations-of-a-slice-a-distributional-restriction-on-the-slices"></a>

$$
\boxed{\quad
       \int\min\big(x_L,\log(1/c)\big)\,dm_{\mathbb T}
                              \le\log(2 C_\delta)+\beta\log L .
                              \quad}
\tag{2.5.14}
$$

 For example the mass of the set with rank at most $d$ is at most

$$
\frac{\log(2C_\delta)+\beta\log L}
                  {\min(L/d,\log(1/c))}\qquad(0<c<1).
$$

 For a sequence with $c\to0$ this mass tends to zero at each fixed $d$, by setting $L=d\log(1/c)$ eventually.

The conclusion holds also for a disk harmonic first marginal by applying a disk automorphism to the first coordinate. For two Haar marginals [(2.5.14)](#equation-the-two-orientations-of-a-slice-a-distributional-restriction-on-the-slices) applies in both directions. The bound is about the distributions of singular values, so it applies even when no slice has finite rank.

<a id="subsection-the-two-orientations-of-a-slice-scope-of-the-singular-reduction"></a>

### (xi) Scope of the singular reduction

For any row in the bidisk algebra under consideration, the reciprocal of the optimal inverse norm equals the infimum of $\mathcal C_F(\mu)$ over all probabilities on the torus. This is the real-part separation argument of [§2.4(xix)](#subsection-sublinear-bounds-for-moving-slices-the-infimum-and-the-dimension-free-disk-input).

By the fixed-generator reduction in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices), it would suffice to obtain a lower bound independent of the probability and the radial dilation for the appropriate rows with first entry

$$
h(z,w)=\exp(-(1+zw)/(1-zw)).
$$

 In particular one could use the specific composition in [§7.2(xxiii)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-what-a-uniform-bound-would-prove). The measure estimates here are for continuous data, hence apply to normalized radial dilations of those rows.

**What the results exclude.** For fixed $d,k$, [(2.5.1)](#equation-the-two-orientations-of-a-slice) rules out small tests of the stated two-component type even with arbitrary marginals. For a Haar first marginal, [(2.5.13)](#equation-the-two-orientations-of-a-slice-only-part-of-the-circle-needs-2) rules them out as soon as a fixed positive fraction of vertical slices has uniformly bounded rank. These conclusions have different hypotheses.

**What they leave open.** A measure can have large ranks in both directions. For example, give equal weight to the $N$ curves $zw=\exp(2\pi i j/N)$, using Haar measure in $z$ on each curve. Both marginals are Haar. In either direction the conditional law is uniform on $N$ points and the first $N$ singular values are one by finite interpolation and conjugation on the finite probability space. Thus $x_L=\min(L,L/N)=L/N$. This illustrates what the rank criterion alone loses. It asserts no small value of $\mathcal C_F$ for these measures.

Neither varying the column with each individual point nor using [(2.5.11)](#equation-the-two-orientations-of-a-slice-compact-sets-with-two-types-of) on a sequence of increasingly large finite unions provides the required uniform bound.

<a id="section-conditional-variance-and-the-half-radius-threshold"></a>

## 2.6. Conditional variance and the half-radius threshold

Allow the interpolating column to depend on a law whose first marginal is normalized arc length. After taking the worst row and law, minimizing the conditional oscillation costs exactly as much as enclosing the range of a product in a disk of arbitrary center. The equality in [Theorem 2.6.1](#theorem-conditional-variance-and-the-half-radius-threshold) involves the supremum over rows. Its use at radius $1/2$ requires the separate limiting identity in [Theorem 2.6.2](#theorem-what-happens-at-one-half).

Fix $m$ and $0<\delta\le1$. Take all rows $F$ in the bidisk algebra ${\mathcal A}=A(\mathbb D^2)$ of length $m$ with $\delta\le|F|\le1$. Use Euclidean norms. We solve on one slice and ask how much the result must vary on the rest of the bidisk. At budget $K$ let

$$
\mathcal H_K(F)=\{H\in\mathcal A^{m\times1}:{\left\|H\right\|_{\infty}}\le K,\
                         (FH)(0,w)=1\ \text{for all } w\}.
$$

 Let $\mu$ run through probabilities on $\mathbb T^2$ with first marginal normalized arc length $dm$. With conditional expectations given the first coordinate $\zeta$, put

$$
\begin{aligned}
  \mathcal V_K&=\sup_{F,\mu}\ \inf_{H\in\mathcal H_K(F)}
           \left\|FH-\mathbb E_\mu(FH\mid\zeta)\right\|_{L^2(\mu)},\\
  \mathcal R_K&=\sup_F\ \inf_{H\in\mathcal H_K(F),\ c\in{\mathbb C}}
                                      {\left\|FH-c\right\|_{\infty}}.
 \end{aligned}
$$

 The column in the first line can depend on the measure.

<a id="theorem-conditional-variance-and-the-half-radius-threshold"></a>

#### Theorem 2.6.1.

 For every $K$ strictly above a uniform disk solution bound,

<a id="equation-conditional-variance-and-the-half-radius-threshold"></a>

$$
\boxed{\qquad \mathcal V_K=\mathcal R_K .\qquad}
\tag{2.6.1}
$$

 If this common value is below $1/2$, the bidisk corona bound is at most $K/(1-2\mathcal V_K)$. Conversely a uniform bound gives $\mathcal V_K=0$ when $K$ is large enough.

The equality is after taking the supremum over rows. Its proof uses rescaled copies as in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). We also give the exact relation to the norm of a residual vanishing on the slice, and a covariance obstruction at individual slices. We have not established the strict inequality.

<a id="subsection-conditional-variance-and-the-half-radius-a-center-on-each-circle"></a>

### (i) A center on each circle

Let $K_0\ge1$ bound the disk algebra solution cost for the given length and gap, with a column of that norm available for every row. This follows, with room in the constant, from Carleson's disk theorem [[11]](../references.md#ref-carleson-corona) by dilation and division by the resulting pairing. Assume $K>K_0$ throughout. A disk solution for $F(0,w)$ always gives a member of $\mathcal H_K(F)$ independent of $z$.

For fixed $Q\in{\mathcal A}$, let $c_Q(\zeta)$ and $r_Q(\zeta)$ be the center and radius of the smallest closed disk containing $Q(\zeta,{\mathbb T})$. These functions are continuous. Existence follows by compactness, and the parallelogram identity would give a smaller radius at the midpoint of two distinct minimizing centers. Uniqueness and uniform continuity of $Q$ give continuity by taking subsequences. The disk contains $Q(\zeta,{\overline{\mathbb D}})$ by the maximum principle.

We claim

<a id="equation-conditional-variance-and-the-half-radius-threshold-a-center-on-each-circle"></a>

$$
\mathcal V_K=\sup_F\ \inf_{H\in\mathcal H_K(F)}
                             \left\|r_{FH}\right\|_{L^2(dm)} .
\tag{2.6.2}
$$

 Indeed the squared norm in the definition of $\mathcal V_K$ is the infimum of $\int |FH-c(\zeta)|^2{\,d}\mu$ over $c\in C({\mathbb T})$, by orthogonal projection and density. For fixed $F$, interchange the supremum over $\mu$ with the infimum over $(H,c)$ by convex minimax. The measure set is weak-star compact convex, the payoff is continuous affine there and continuous convex in the pair $(H,c)$. An elementary proof follows.

For fixed $H,c$, the supremum integrates $\max_{w\in{\mathbb T}}|FH-c|^2$ over $\zeta$. Use a finite grid in $w$ and select the first maximizer measurably, then refine the grid. Minimizing in $c$ gives [(2.6.2)](#equation-conditional-variance-and-the-half-radius-threshold-a-center-on-each-circle).

<a id="subsection-conditional-variance-and-the-half-radius-one-row-for-finitely-many-rotations"></a>

### (ii) One row for finitely many rotations

For the interchange, take a number strictly above the supremum of the infima. For each probability choose a pair with payoff strictly below it. The open sets on which these choices work admit a finite subcover. The joint payoff vectors for these finitely many choices form a compact convex set disjoint from the closed upper orthant at the chosen number. Separate them strictly. The normal has nonnegative entries, which can be normalized to sum to one. The corresponding convex combination of pairs works for every probability by convexity.

**Encoding.** Fix a row $F$ and the $N$th roots of unity $\gamma_1,\ldots,\gamma_N$. For integers $l\to\infty$, $l\ge2$, we construct disk algebra functions $A_l,D_l$ of norm at most one and disk automorphisms $T_{j,l}$ with

<a id="equation-conditional-variance-and-the-half-radius-threshold-one-row-for-finitely-many-rotations"></a>

$$
A_l(T_{j,l}w)\longrightarrow\gamma_j,\qquad
  D_l(T_{j,l}w)\longrightarrow w
\tag{2.6.3}
$$

 locally uniformly. Use $q=(1+w)/(1-w)$, $L_j=l^{3j}$ and set

$$
Y_j(q)=\frac q{q+L_j/l}-\frac q{q+l L_j},\qquad
                       d_j(q)=\frac{q-L_j}{q+L_j}.
$$

 The intervals $[L_j/l,l L_j]$ are disjoint. The real part of $q/(q+t)$ decreases in $t>0$, from one to zero for ${\operatorname{Re}} q>0$. For endpoints $a,b$ of one interval,

$$
{\operatorname{Re}}(1/Y_j)=\frac{{\operatorname{Re}}(q+ab/q)+a+b}{b-a}>1 .
$$

 It follows that $\sum_j|Y_j|^2\le\sum_j{\operatorname{Re}} Y_j\le1$.

<a id="subsection-conditional-variance-and-the-half-radius-replacing-the-moving-center"></a>

### (iii) Replacing the moving center

Take $A_l=\sum_j\gamma_j Y_j^2$ and $D_l=\sum_j d_jY_j^2$, evaluated at $q$. The apparent singularities at $w=1$ are removable. Let $T_{j,l}$ act by $q\mapsto L_j q$. Then $Y_j(L_j q)\to1$ locally uniformly and all other terms tend to zero, which proves [(2.6.3)](#equation-conditional-variance-and-the-half-radius-threshold-one-row-for-finitely-many-rotations). The row

$$
F_l(z,w)=F(A_l(w)z,D_l(w))
$$

 lies in the same class, including the gap.

Take $v>\mathcal V_K$. By [(2.6.2)](#equation-conditional-variance-and-the-half-radius-threshold-a-center-on-each-circle) choose $H_l\in\mathcal H_K(F_l)$ with $\left\|r_l\right\|_2<v$, using $c_l,r_l$ for the center and radius of $Q_l=F_l H_l$. For every $w\in{\mathbb D}$ and $z\in{\mathbb D}$,

<a id="equation-conditional-variance-and-the-half-radius-threshold-replacing-the-moving-center"></a>

$$
|Q_l(z,w)-P[c_l](z)|\le P[r_l](z),
\tag{2.6.4}
$$

 where $P$ denotes Poisson extension. This follows by integrating the boundary inequality.

Pass to a subsequence on which $c_l,r_l$ converge weakly in $L^2$ to $c_N,r_N$, and on which $H_l(\bar\gamma_j z,T_{j,l}w)$ converge locally uniformly to $H_{N,j}$ for all $j$. The centers and radii are bounded by $2K$. We have $r_N\ge0,\ \left\|r_N\right\|_2\le v$. By [(2.6.3)](#equation-conditional-variance-and-the-half-radius-threshold-one-row-for-finitely-many-rotations) and [(2.6.4)](#equation-conditional-variance-and-the-half-radius-threshold-replacing-the-moving-center),

<a id="equation-conditional-variance-and-the-half-radius-threshold-replacing-the-moving-center-2"></a>

$$
\begin{aligned}
      &{\left\|H_{N,j}\right\|_{\infty}}\le K,\qquad (F H_{N,j})(0,w)=1,\\
      &|F H_{N,j}(z,w)-P[c_N](\bar\gamma_j z)|
                              \le P[r_N](\bar\gamma_j z).
 \end{aligned}
\tag{2.6.5}
$$

 All the copies have the same center and radius functions before rotation. Their dependence on $N$ is harmless.

<a id="subsection-conditional-variance-and-the-half-radius-returning-to-the-disk-algebra"></a>

### (iv) Returning to the disk algebra

Put $H_N=N^{-1}\sum_j H_{N,j}$. The mean of the rotated Poisson extensions of any $g\in L^2(dm)$ differs from $\int g{{\,d} m}$, on $|z|\le r<1$, by at most

$$
2\left\|g\right\|_2\,\frac{r^N}{1-r^N}.
$$

 Indeed only frequencies divisible by $N$ survive. Pass to a subsequence with $H_N\to H$ locally uniformly and $\int c_N{{\,d} m}\to c$. Averaging [(2.6.5)](#equation-conditional-variance-and-the-half-radius-threshold-replacing-the-moving-center-2), using $\int r_N{{\,d} m}\le v$, yields

<a id="equation-conditional-variance-and-the-half-radius-threshold-returning-to-the-disk-algebra"></a>

$$
{\left\|H\right\|_{\infty}}\le K,\qquad (FH)(0,w)=1,\qquad
                                 {\left\|FH-c\right\|_{\infty}}\le v .
\tag{2.6.6}
$$

To return to ${\mathcal A}$, take $H_s=H(sz,sw)$, $s\uparrow1$. We have ${\left\|FH_s-c\right\|_{\infty}}\le v+o(1)$ by continuity of $F$, and $(F H_s)(0,w)\to1$ uniformly. Divide $H_s$ by this last scalar function of $w$, obtaining a column in the algebra satisfying the slice constraint with norm at most $K+o(1)$. Mix with the fixed slice column of norm $\le K_0<K$ in a proportion tending to zero if needed to bring the norm down to $K$. This gives $\mathcal R_K\le v$. The other direction of [(2.6.1)](#equation-conditional-variance-and-the-half-radius-threshold) follows by using a constant center in [(2.6.2)](#equation-conditional-variance-and-the-half-radius-threshold-a-center-on-each-circle).

Finally, ${\left\|FH-c\right\|_{\infty}}\le v<1/2$ implies $|1-c|\le v$ and $|FH|\ge1-2v$. Divide by $FH$ and take the infimum as $v\downarrow\mathcal V_K$. This proves [Theorem 2.6.1](#theorem-conditional-variance-and-the-half-radius-threshold) with solution bounds understood as infima. The corresponding open-bidisk estimate follows by dilating the data and taking a normal limit. $\square$

<a id="subsection-conditional-variance-and-the-half-radius-what-happens-at-one-half"></a>

### (v) What happens at one half

Consider the two decreasing limits

$$
V=\lim_{K\to\infty}\mathcal V_K,\qquad
 S=\lim_{K\to\infty}\mathcal S_K,\qquad
 \mathcal S_K=\sup_F\inf_{H\in\mathcal H_K(F)}{\left\|1-FH\right\|_{\infty}}.
$$

 Both are finite by the disk theorem. Each $\mathcal S_K$ is the least uniform residual bound, as an infimum, for equations

$$
FH+zY=1,\qquad {\left\|H\right\|_{\infty}}\le K .
$$

 The residual norm equals ${\left\|Y\right\|_{\infty}}$ by division on the boundary. Thus the residual has a direct meaning in the shifted equations of [§7.2](right-sides-and-the-small-exponent-limit.md#section-right-sides-for-a-fixed-generator) and [§7.6](right-sides-and-the-small-exponent-limit.md#section-resolvent-averages-and-power-estimates).

<a id="theorem-what-happens-at-one-half"></a>

#### Theorem 2.6.2.

 There are precisely the following alternatives as far as these two numbers are concerned.

<a id="equation-conditional-variance-and-the-half-radius-threshold-what-happens-at-one-half"></a>

$$
\begin{array}{ll}
   V=S=0 & \text{if there is a uniform corona bound},\\[3pt]
   \displaystyle V\ge\frac12,\quad S=V+\frac{1}{4V}
                     & \text{if there is no such bound}.
 \end{array}
\tag{2.6.7}
$$

 In particular $V=1/2$ is equivalent to $S=1$. The statements do not assert that the second case occurs.

**Proof.** It suffices to consider failure of the uniform bound. Then $V\ge1/2$ by [Theorem 2.6.1](#theorem-conditional-variance-and-the-half-radius-threshold) and $S\ge1$ by ordinary division. Fix $s>S$ and write

$$
R=\frac{s+\sqrt{s^2-1}}2,\qquad t=\frac1{2R},
        \qquad s=R+\frac{1}{4R}.
$$

 There is a common budget giving residuals $y=1-FH$ of norm at most $s$. Set $H'=H/(1-t y/s)$. Its norm is at most $K/(1-t)$ and the slice value is unchanged.

<a id="subsection-conditional-variance-and-the-half-radius-optimizing-the-center"></a>

### (vi) Optimizing the center

The disk automorphism formula gives

$$
FH'=\frac{1-y}{1-t y/s}
                          =\frac12+ R\,\frac{t-y/s}{1-t y/s}.
$$

 Thus $V\le R$ for each $s>S$, which gives $V+1/(4V)\le S$.

For the reverse bound, let $v>V$ and choose a common budget in [(2.6.1)](#equation-conditional-variance-and-the-half-radius-threshold) giving $Q=FH,\ {\left\|Q-c\right\|_{\infty}}\le v$, with $c$ allowed to depend on the row. Write

$$
r=\max(v,|c|)+\varepsilon,\quad
       a=(1-c)/r,\quad b=-c/r,\quad B_a(y)=\frac{y-a}{1-\bar a y}.
$$

 Both $a,b$ belong to the open disk. The new residual

$$
y=\frac{B_a((Q-c)/r)}{B_a(b)}
$$

 vanishes on the slice. Since the displayed rational function of $Q$ takes value one at $Q=0$, we have $1-y=Q L(Q)$, with $L$ bounded uniformly on $|Q-c|\le v$ for fixed $v,\varepsilon>0$. Indeed $|1-c|\le v$, so the parameters are compact, the denominators are separated from zero and division removes a linear factor. The new column $H L(Q)$ therefore has a common budget. We obtain

<a id="equation-conditional-variance-and-the-half-radius-threshold-optimizing-the-center"></a>

$$
\left\|y\right\|_{\infty}^2\le |B_a(b)|^{-2}
        =1+\frac{(r^2-|c|^2)(r^2-|1-c|^2)}{r^2}.
\tag{2.6.8}
$$

 Here $\left\|y\right\|_{\infty}^2$ denotes the square of the uniform norm. When $|c|>v$ the right side is $1+O_v(\varepsilon)$ as $\varepsilon\downarrow0$. Otherwise the product in the numerator is at most $(r^2-1/4)^2$, by averaging the two factors and using $|c|^2+|1-c|^2\ge1/2$. Letting $\varepsilon\downarrow0$ and then $v\downarrow V$ gives $S\le V+1/(4V)$. $\square$

<a id="subsection-conditional-variance-and-the-half-radius-testing-fewer-measures"></a>

### (vii) Testing fewer measures

Let $B$ be a nonconstant member of ${\mathcal A}$ unimodular on $\mathbb T^2$, and put

$$
\begin{aligned}
    \mathcal H_K^B(F)&=\{H\in\mathcal A^{m\times1}:\ {\left\|H\right\|_{\infty}}\le K,\
                                             1-FH\in B{\mathcal A}\},\\
    \mathcal P_B&=\{\nu\text{ a probability on }\mathbb T^2:
                     \textstyle\int Bf{\,d}\nu=0\ (f\in{\mathcal A})\}.
 \end{aligned}
$$

 The measure set is nonempty. Otherwise $B$ would have no zero on the closed bidisk, since a zero gives a representing measure by the product Poisson formula. Then $B$ and $1/B$ would both be contractive, a contradiction. For $B=z$ these measures have Haar first marginal and the conditional moments of $w^j,\ j\ge0$, are boundary values of analytic functions. Indeed the vanishing conditions give exactly the missing negative Fourier coefficients.

Define

$$
\begin{aligned}
 S_B&=\lim_{K\to\infty}\sup_F\inf_{H\in\mathcal H_K^B(F)}
                                             {\left\|1-FH\right\|_{\infty}},\\
 A_B&=\lim_{K\to\infty}\sup_{F,\,\nu\in\mathcal P_B}
                         \inf_{H\in\mathcal H_K^B(F)}\left\|1-FH\right\|_{L^2(\nu)}.
 \end{aligned}
$$

 Here $S_z=S$ and an empty infimum is $+\infty$. For $B=z$ the condition $1-FH\in z{\mathcal A}$ is exactly the slice constraint, by holomorphic division at zero.

<a id="theorem-testing-fewer-measures"></a>

#### Theorem 2.6.3.

 Assume $S_B<\infty$. A uniform corona bound gives $S_B=A_B=0$. If there is no uniform bound, then

<a id="equation-conditional-variance-and-the-half-radius-threshold-testing-fewer-measures"></a>

$$
\boxed{\quad S_B^2=1+A_B^2 .\quad}
\tag{2.6.9}
$$

 In particular in this case $A_z=V-1/(4V)$ by [(2.6.7)](#equation-conditional-variance-and-the-half-radius-threshold-what-happens-at-one-half).

<a id="subsection-conditional-variance-and-the-half-radius-from-one-projection-to-one-column"></a>

### (viii) From one projection to one column

Take $a>A_B$ and $K$ sufficiently large that every test in the definition has a column of norm at most $K$ and error at most $a$. Fix $F$ and an arbitrary probability $\sigma$ on $\mathbb T^2$. In the closure $\mathcal L$ of ${\mathcal A}$ in $L^2(\sigma)$ set

$$
u=1-P_{B\mathcal L}1,\qquad r=\left\|u\right\|_2 .
$$

 Multiplication by $B$ is isometric, so its range is closed. We have $\left\|1-u\right\|_2^2=1-r^2$. Also $u\perp Bfu$ for all $f\in{\mathcal A}$. Thus for $r>0$ the probability $|u|^2\sigma/r^2$ belongs to $\mathcal P_B$.

Choose $H$ for this probability. For $r=0$ use any of the available columns in $\mathcal H_K^B(F)$. The product $uH$ is an $L^2(\sigma)$ limit of columns $J$ in the algebra satisfying $1-FJ\in B{\mathcal A}$. Indeed approximate $u$ by $1-Bf$ and multiply by $H$. We have

$$
\begin{aligned}
        \left\|1-FuH\right\|_2
         &\le \sqrt{1-r^2}+ar\le\sqrt{1+a^2},\\
        \left\|uH\right\|_2&\le K .
 \end{aligned}
$$

 Consequently, for every $\lambda>0$,

<a id="equation-conditional-variance-and-the-half-radius-threshold-from-one-projection-to-one-column"></a>

$$
\inf_{1-FJ\in B{\mathcal A}}
      \int (|1-FJ|^2+\lambda |J|^2){\,d}\sigma
                            \le 1+a^2+\lambda K^2 .
\tag{2.6.10}
$$

 The penalty in [(2.6.10)](#equation-conditional-variance-and-the-half-radius-threshold-from-one-projection-to-one-column) will give a common uniform norm even though the approximations to $u$ may be large.

<a id="subsection-conditional-variance-and-the-half-radius-an-optimal-change-of-residual"></a>

### (ix) An optimal change of residual

Apply the finite-cover minimax argument of [§2.6(ii)](#subsection-conditional-variance-and-the-half-radius-one-row-for-finitely-many-rotations) to [(2.6.10)](#equation-conditional-variance-and-the-half-radius-threshold-from-one-projection-to-one-column) on all probabilities. For any $\epsilon>0$ there is a single column $J$ in the constraint set such that everywhere on the torus

$$
|1-FJ|^2+\lambda |J|^2
                         \le1+a^2+\lambda K^2+\epsilon .
$$

 In particular there is a budget independent of $F$ at fixed $\lambda,\epsilon$. Take the budget limit first, then let $\lambda,\epsilon$ decrease to zero and $a\downarrow A_B$. This gives $S_B^2\le1+A_B^2$.

Now assume the uniform bound fails. Necessarily $S_B\ge1$, since a smaller residual permits division. Take $s>S_B$ and columns of a common budget with $y=1-FH\in B{\mathcal A}$, ${\left\|y\right\|_{\infty}}\le s$. Put

$$
H'=\frac{H}{1-y/s^2},\qquad
                   y'=1-FH'=\frac{(s^2-1)y}{s^2-y}.
$$

 These columns still have a common budget and $y'\in B{\mathcal A}$. Pointwise,

<a id="equation-conditional-variance-and-the-half-radius-threshold-an-optimal-change-of-residual"></a>

$$
|y'|^2\le(s^2-1){\operatorname{Re}}\frac{s^2+y}{s^2-y}.
\tag{2.6.11}
$$

 Indeed the numerator in the real part after clearing $|s^2-y|^2$ is $s^4-|y|^2$, so [(2.6.11)](#equation-conditional-variance-and-the-half-radius-threshold-an-optimal-change-of-residual) reduces to $|y|^2\le s^2$. The fraction differs from one by a member of $B{\mathcal A}$. Its real part therefore integrates to one against every $\nu\in\mathcal P_B$. This proves $A_B^2\le s^2-1$ and completes the proof of [(2.6.9)](#equation-conditional-variance-and-the-half-radius-threshold-testing-fewer-measures). $\square$

The last argument chose the same column for all restricted measures. In the other direction separate choices suffice. No loss from the size of the measure family appears in [(2.6.9)](#equation-conditional-variance-and-the-half-radius-threshold-testing-fewer-measures).

<a id="subsection-conditional-variance-and-the-half-radius-two-related-measures"></a>

### (x) Two related measures

Suppose $1<s=S_B<\infty$. For an admissible row and a probability $\sigma$ use

$$
\mathcal C_F(\sigma)=
           \sup_{{\left\|G\right\|_{\infty}}\le1,\ G\in\mathcal A^{m\times1}}
                                \left|\int FG{\,d}\sigma\right|.
$$

 The next result links the unrestricted obstruction directly to a restricted measure.

<a id="theorem-two-related-measures"></a>

#### Theorem 2.6.4. (conditional)

 There are admissible rows $F_j$, columns $H_j$ in the algebra and probabilities $\sigma_j,\nu_j$ such that

<a id="equation-conditional-variance-and-the-half-radius-threshold-two-related-measures"></a>

$$
\begin{gathered}
    R_j=1-F_jH_j\in B{\mathcal A},\qquad {\left\|R_j\right\|_{\infty}}\le s+o(1),
       \qquad \mathcal C_{F_j}(\sigma_j)\to0,\\
    \nu_j\in\mathcal P_B,\qquad
       \left\|\nu_j-\frac{|1-R_j/s^2|^2}{1-s^{-2}}\,\sigma_j
                       \right\|_{\rm TV}\to0 ,                   \\
    \left\||R_j|-s\right\|_{L^2(\sigma_j)}+
                         \left\||R_j|-s\right\|_{L^2(\nu_j)}\to0 .
 \end{gathered}
\tag{2.6.12}
$$

 Under $\nu_j$ the laws of $R_j/s$ converge to normalized arc length, and under $\sigma_j$ they converge to disk harmonic measure at $1/s$.

The factor in [(2.6.12)](#equation-conditional-variance-and-the-half-radius-threshold-two-related-measures) is bounded above and away from zero uniformly for large $j$. The error is in total variation, so the theorem by itself gives no two-sided pointwise comparison of the two measures. The construction uses budgets tending to infinity. The residuals themselves have uniformly bounded norm.

<a id="subsection-conditional-variance-and-the-half-radius-keeping-all-analytic-variations"></a>

### (xi) Keeping all analytic variations

Choose $K_j\to\infty$ so that for every row there is a column $H$ of budget $K_j$ satisfying the congruence and ${\left\|1-FH\right\|_{\infty}}\le s+1/j$. Choose $\lambda_j>0$ with $\lambda_j K_j^2\to0$. For each fixed $\lambda>0$ we have

$$
\sup_F\inf_{1-FJ\in B{\mathcal A}}
          \sup_{{\mathbb T^2}} (|1-FJ|^2+\lambda |J|^2)\ \ge\ s^2 .
$$

 Otherwise the strict improvement gives a common budget from the penalty and a residual bound below $s$. By choosing a row close to the supremum and using the interchange in [§2.6(ii)](#subsection-conditional-variance-and-the-half-radius-one-row-for-finitely-many-rotations) we can therefore arrange

<a id="equation-conditional-variance-and-the-half-radius-threshold-keeping-all-analytic-variations"></a>

$$
\int (|1-F_j J|^2+\lambda_j |J|^2){\,d}\sigma_j
             \ge s^2-o(1)
             \quad\text{for all } 1-F_jJ\in B{\mathcal A} .
\tag{2.6.13}
$$

 Use the corresponding $H_j$ at budget $K_j$ above, and suppress subscripts on $F,H,R,\lambda,\sigma$. By [(2.6.13)](#equation-conditional-variance-and-the-half-radius-threshold-keeping-all-analytic-variations) its value is $s^2+o(1)$. In particular $\left\||R|^2-s^2\right\|_{L^2(\sigma)}=o(1)$, since the square is bounded above by $s^2+o(1)$ and has mean $s^2+o(1)$.

For any variation $D$ with $F D\in B{\mathcal A}$, substitute $J=H+tD$ for all $t\in{\mathbb C}$ in [(2.6.13)](#equation-conditional-variance-and-the-half-radius-threshold-keeping-all-analytic-variations). Minimizing the quadratic gives

<a id="equation-conditional-variance-and-the-half-radius-threshold-keeping-all-analytic-variations-2"></a>

$$
\left|\int(\bar R F D-\lambda H^*D){\,d}\sigma\right|
       \le o(1)\left(\left\|F D\right\|_2^2+\lambda\left\|D\right\|_2^2\right)^{1/2}.
\tag{2.6.14}
$$

 The factor tending to zero is independent of the variation.

<a id="subsection-conditional-variance-and-the-half-radius-recovering-the-restricted-measure"></a>

### (xii) Recovering the restricted measure

First take $D=R G$ for ${\left\|G\right\|_{\infty}}\le1$. Formula [(2.6.14)](#equation-conditional-variance-and-the-half-radius-threshold-keeping-all-analytic-variations-2) and $\lambda K_j^2\to0$ give $\int |R|^2 F G{\,d}\sigma=o(1)$ uniformly in $G$. Replacing $|R|^2$ by $s^2$ proves the assertion about $\mathcal C_F(\sigma)$.

Next take $D=fH$ for $f\in B{\mathcal A}$. This yields

$$
\left|\int(\bar R-|R|^2-\lambda |H|^2)f{\,d}\sigma\right|
                                             \le o(1)\left\|f\right\|_2 .
$$

 Replace $|R|^2+\lambda |H|^2$ by $s^2$ with the same type of error. Thus $1-R/s^2$ has projection of norm $o(1)$ onto $B\mathcal L$ in the notation of [§2.6(viii)](#subsection-conditional-variance-and-the-half-radius-from-one-projection-to-one-column). Since it differs from one by an element of this space,

$$
u=1-P_{B\mathcal L}1=1-R/s^2+o_{L^2(\sigma)}(1).
$$

 By orthogonality $\left\|u\right\|_2^2=1-s^{-2}+o(1)$. Taking $\nu=|u|^2\sigma/\left\|u\right\|_2^2$ proves [(2.6.12)](#equation-conditional-variance-and-the-half-radius-threshold-two-related-measures) and gives the modulus assertion for $\nu$ by boundedness.

Under $\nu$ all positive moments of $R/s$ vanish. Every limiting law is supported on the unit circle, so Fourier uniqueness gives normalized arc length. Inverting the bounded density factor in [(2.6.12)](#equation-conditional-variance-and-the-half-radius-threshold-two-related-measures) gives, in the limit, the weight $(1-s^{-2})/|1-\zeta/s|^2$ relative to arc length. This proves [Theorem 2.6.4](#theorem-two-related-measures). $\square$

<a id="subsection-conditional-variance-and-the-half-radius-when-two-bounds-are-close"></a>

### (xiii) When two bounds are close

Let $B$ divide $D$ in ${\mathcal A}$, both nonconstant and unimodular on the torus. Suppose $1<s=S_B\le S_D<\infty$. For the sequence of [Theorem 2.6.4](#theorem-two-related-measures), take $J_j$ with $T_j=1-F_jJ_j\in D{\mathcal A}$, ${\left\|T_j\right\|_{\infty}}\le S_D+\varepsilon$, at a common budget depending on $\varepsilon>0$. Then

<a id="equation-conditional-variance-and-the-half-radius-threshold-when-two-bounds-are-close"></a>

$$
\limsup_j\left\|R_j-T_j\right\|_{L^2(\sigma_j)}^2
                                   \le (S_D+\varepsilon)^2-s^2.
\tag{2.6.15}
$$

 Indeed $J_j-H_j$ is a valid variation in [(2.6.14)](#equation-conditional-variance-and-the-half-radius-threshold-keeping-all-analytic-variations-2), with the quadratic norm on the right bounded. The penalty pairing tends to zero. Therefore $\int \bar R_j (R_j-T_j){\,d}\sigma_j=o(1)$. Expand the square.

For $B=z^N$ or $B=(zw)^N$, the numbers $S_B$ increase with $N$ and remain bounded by $C_\delta$, by [(7.2.25)](right-sides-and-the-small-exponent-limit.md#equation-right-sides-for-a-fixed-generator-the-logarithmic-right-side-and-powers), with $p=zw,\ n=0,\ D=N$. To use that open-bidisk estimate in ${\mathcal A}$, dilate both coefficients by $r<1$, multiplying the coefficient of $p^N$ by $r^{2N}$. The pairing with $F,p^N$ tends uniformly to one by continuity of $F$, so divide by it. For fixed $N$ the first coefficient has a common budget, possibly depending on $N$. Divisibility gives the assertion also for $z^N$.

Thus if the increasing limit exceeds one, at large $N$ the residual in [Theorem 2.6.4](#theorem-two-related-measures) is close in the sense of [(2.6.15)](#equation-conditional-variance-and-the-half-radius-threshold-when-two-bounds-are-close) to a residual for any prescribed larger fixed power. The order of the limits matters. The common budget for the latter power can grow with that power.

<a id="subsection-conditional-variance-and-the-half-radius-a-lower-bound-at-a-particular-slice"></a>

### (xiv) A lower bound at a particular slice

Return to a probability $\mu$ with Haar first marginal, write $\mu_\zeta$ for its conditional laws and put $\mathbb E_\zeta f=\int f(\zeta,w){\,d}\mu_\zeta(w)$. Assume a measurable row $E$ satisfies

<a id="equation-conditional-variance-and-the-half-radius-threshold-a-lower-bound-at-a-particular"></a>

$$
\operatorname*{ess\,sup}_{\zeta}\big(\mathbb E_\zeta |E|^2\big)^{1/2}\le\rho\le1,\qquad
             \int (F-E)G{\,d}\mu=0\quad(G\in\mathcal A^{m\times1}).
\tag{2.6.16}
$$

 Write $dm_b=P_b{{\,d} m}$ for harmonic measure at $b\in{\mathbb D}$ and $d\mu_b=P_b(\zeta){\,d}\mu$; in this section the subscript $b$ is always interior. For a column $G$ put

$$
\alpha_G(\zeta)=\mathbb E_\zeta[(F-E)G],\qquad
       d_b(G)=\left\|FG-\mathbb E_\zeta(FG)\right\|_{L^2(\mu_b)} .
$$

 Then $\alpha_G$ is the boundary function of a bounded analytic function vanishing at zero. Indeed use $z^k G$ in [(2.6.16)](#equation-conditional-variance-and-the-half-radius-threshold-a-lower-bound-at-a-particular) for all $k\ge0$. Multiplication of $G$ by a disk algebra function of $z$ commutes with this map.

<a id="theorem-a-lower-bound-at-a-particular-slice"></a>

#### Theorem 2.6.5.

 If $\rho\le1/(4K_0)$, there is $b\in{\mathbb D}$ such that every algebra column $G$ with $(FG)(b,w)=1$ satisfies

<a id="equation-conditional-variance-and-the-half-radius-threshold-a-lower-bound-at-a-particular-2"></a>

$$
\boxed{\qquad
        d_b(G)+3\rho\left\|G\right\|_{L^2(\mu_b)}\ \ge\ 1/(8K_0).
                      \qquad}
\tag{2.6.17}
$$

 Moreover, for these same columns at this same center,

<a id="equation-conditional-variance-and-the-half-radius-threshold-a-lower-bound-at-a-particular-3"></a>

$$
d_b(G)^2\ \ge\ 1/4-C_{K_0}\rho\left\|G\right\|_{\infty}^2.
\tag{2.6.18}
$$

 Only the conditional second moments of the error enter.

<a id="subsection-conditional-variance-and-the-half-radius-where-the-transition-occurs"></a>

### (xv) Where the transition occurs

Take $K_0$ with strict slack in the disk bound as in [§2.6(i)](#subsection-conditional-variance-and-the-half-radius-a-center-on-each-circle). Choose a continuous family $b\mapsto v_b$ on ${\overline{\mathbb D}}$ of disk algebra columns in $w$ with

$$
F(b,w)v_b(w)=1,\qquad {\left\|v_b\right\|_{\infty}}\le K_0.
$$

 Indeed a solution at one point continues to nearby parameters by division by its pairing. Use a finite cover and a continuous partition of unity. Regard each $v_b$ as a column independent of $z$ and put

$$
x(b)=\alpha_{v_b}(b).
$$

 This is continuous on ${\mathbb D}$ since ${\left\|\alpha_G\right\|_{\infty}}\le(1+\rho){\left\|G\right\|_{\infty}}$, and $x(0)=0$. Almost everywhere on the circle its radial limit differs from one by at most $\rho K_0$. For the varying column, first take common radial limits for a countable dense subset of the compact family. Use the same norm bound both on the circle and inside to pass to $v_\zeta$, and then use continuity of the family.

Choose $b$ with $|x(b)|=1/2$. Fix $v=v_b,\ x=x(b)$. For any $G$ as in [Theorem 2.6.5](#theorem-a-lower-bound-at-a-particular-slice) set $Q=FG,\ a=\alpha_G(b)$. If an algebra column vanishes on the slice at $b$, its $\alpha$ vanishes at $b$, by divisibility by $z-b$. Consequently

$$
\alpha_{vQ}(b)=x,\qquad
       \alpha_{G(Fv)}(b)=a,\qquad
       \alpha_{GQ}(b)=a .
$$

 Subtracting the first two integrals against $\mu_b$ cancels the terms involving $F$, giving

<a id="equation-conditional-variance-and-the-half-radius-threshold-where-the-transition-occurs"></a>

$$
|x-a|\le2\rho K_0\left\|G\right\|_{L^2(\mu_b)}.
\tag{2.6.19}
$$

<a id="subsection-conditional-variance-and-the-half-radius-keeping-the-error-linear"></a>

### (xvi) Keeping the error linear

Write $U=F-E$ and $Q^\circ=Q-\mathbb E_\zeta Q$. For $L=v$ or $G$, the identities above and the Poisson formula for the analytic product $\alpha_L\alpha_G$ give the exact bilinear formula

<a id="equation-conditional-variance-and-the-half-radius-threshold-keeping-the-error-linear"></a>

$$
\alpha_L(b)(1-a)=
    \int(UL-\alpha_L)Q^\circ{\,d}\mu_b+
           \int\alpha_L\,\mathbb E_\zeta(EG){\,d} m_b.
\tag{2.6.20}
$$

 Indeed $\alpha_{LQ}(b)=\alpha_L(b)$ and $\mathbb E_\zeta Q=\alpha_G+\mathbb E_\zeta(EG)$.

For $L=v$, conditional centering is contractive on $L^2$, so the first term is bounded by $2K_0d_b(G)$. The second costs at most $2K_0\rho\left\|G\right\|_{L^2(\mu_b)}$. By [(2.6.19)](#equation-conditional-variance-and-the-half-radius-threshold-where-the-transition-occurs) replacing $a$ by $x$ on the left costs another $K_0\rho\left\|G\right\|_{L^2(\mu_b)}$. Now $|x(1-x)|\ge1/4$, which proves [(2.6.17)](#equation-conditional-variance-and-the-half-radius-threshold-a-lower-bound-at-a-particular-2).

For $L=G$, the first term differs from the integral of $(Q^\circ)^2$ by at most $\rho{\left\|G\right\|_{\infty}}\,d_b(G)$. Bound the second term by $2\rho\left\|G\right\|_{\infty}^2$. Since ${\left\|G\right\|_{\infty}}\ge1$ and $|a|\le2{\left\|G\right\|_{\infty}}$, [(2.6.19)](#equation-conditional-variance-and-the-half-radius-threshold-where-the-transition-occurs) gives

$$
|a(1-a)-x(1-x)|\le7K_0\rho\left\|G\right\|_{\infty}^2.
$$

 This proves [(2.6.18)](#equation-conditional-variance-and-the-half-radius-threshold-a-lower-bound-at-a-particular-3), for instance with $C_{K_0}=10K_0$. $\square$

The two bounds have different uses. Estimate [(2.6.18)](#equation-conditional-variance-and-the-half-radius-threshold-a-lower-bound-at-a-particular-3) gives the half-radius obstruction for bounded columns as $\rho\to0$. Estimate [(2.6.17)](#equation-conditional-variance-and-the-half-radius-threshold-a-lower-bound-at-a-particular-2) still forces positive variation when only $\rho\left\|G\right\|_{L^2(\mu_b)}\to0$ is known.

<a id="subsection-conditional-variance-and-the-half-radius-why-the-haar-hypothesis-is-available"></a>

### (xvii) Why the Haar hypothesis is available

Write $M(F)$ for the infimum of solution norms in the algebra for $FG=1$, and $M_*=\sup_F M(F)$. One has

<a id="equation-conditional-variance-and-the-half-radius-threshold-why-the-haar-hypothesis-is-available"></a>

$$
\inf\{\rho:\ \text{(2.6.16) holds for some admissible }
                               F,\mu,E\}=1/M_* .
\tag{2.6.21}
$$

 Here the conditional norm can be allowed to exceed one in the definition of the infimum. Testing a solution gives the lower bound. We include a finite version of the construction of [§7.5](right-sides-and-the-small-exponent-limit.md#section-shifted-hardy-tests-and-conditional-errors) for the converse.

Fix $F$. It has an algebra solution $Y$, since the characters of ${\mathcal A}$ are point evaluations on the closed bidisk by polynomial density. A norm-one functional on columns annihilating $\ker F$ can be chosen to take value $M(F)$ on $Y$, by Hahn–Banach on the quotient. Extend it to continuous columns and represent by a row $v$ of norm one times a probability $\tau$. Testing $G-YFG$ shows that the row measure

$$
(F-M(F)^{-1}v)\tau
$$

 annihilates all algebra columns.

Convolve $\tau$ and the row measure with the same strictly positive trigonometric approximate identity, obtaining a probability density $P>0$ and a row density $U$ still annihilating the algebra. We may take

<a id="equation-conditional-variance-and-the-half-radius-threshold-why-the-haar-hypothesis-is-available-2"></a>

$$
\left\|F-U/P\right\|_{L^2(P\,dm^2)}
                              \le M(F)^{-1}+\varepsilon .
\tag{2.6.22}
$$

 Indeed sample $X$ from $\tau$ and $Y'$ from the kernel at $X$. Then $U/P$ at $Y'$ is the conditional mean of $F(X)-M(F)^{-1}v(X)$. Use conditional contraction and $\left\|F(Y')-F(X)\right\|_2\to0$ by uniform continuity.

<a id="subsection-conditional-variance-and-the-half-radius-averaging-a-single-marginal"></a>

### (xviii) Averaging a single marginal

Use the roots and maps of [§2.6(ii)](#subsection-conditional-variance-and-the-half-radius-one-row-for-finitely-many-rotations) and [§2.6(iii)](#subsection-conditional-variance-and-the-half-radius-replacing-the-moving-center). Choose $N$ above the first-coordinate degree of $P$ and large enough that the mean of all $N$ rotations of the continuous function

$$
h(\zeta)=\int_{\mathbb T} |F-U/P|^2P(\zeta,w){{\,d} m}(w)
$$

 differs uniformly from its integral by at most $\varepsilon^2$. In this formula the entire integrand is evaluated at $(\zeta,w)$. Uniform approximation by trigonometric polynomials suffices.

Average the images of the measures $P\,dm^2,U\,dm^2$ under the maps $\pi_j(z,w)=(\bar\gamma_j z,T_{j,l}w)$. Call the results $\mu$ and $\xi$. The first marginal of $\mu$ is exactly Haar by the degree condition. The row measure $\xi$ annihilates the algebra by composition, and $\xi\ll\mu$. Take $E=F_l-d\xi/d\mu$, where $F_l$ is as in [§2.6(iii)](#subsection-conditional-variance-and-the-half-radius-replacing-the-moving-center).

By conditional Jensen, the conditional second moment of $E$ at $\zeta$ is bounded by

$$
\frac1N\sum_{j=1}^N \int_{\mathbb T}
      |F_l\circ\pi_j-U/P|^2 P\big|_{(\gamma_j\zeta,w)}{{\,d} m}(w).
$$

 Indeed the conditional densities on the space of labels and old $w$'s are $P(\gamma_j\zeta,w)/N$. The right side tends uniformly to the rotational mean of $h$. Formula [(2.6.3)](#equation-conditional-variance-and-the-half-radius-threshold-one-row-for-finitely-many-rotations) also holds at boundary $w\ne\pm1$ by direct substitution. The convergence of the composed rows at each such $w$ is uniform in $z$, so use dominated convergence after taking that supremum. By [(2.6.22)](#equation-conditional-variance-and-the-half-radius-threshold-why-the-haar-hypothesis-is-available-2), for large $l$ we get [(2.6.16)](#equation-conditional-variance-and-the-half-radius-threshold-a-lower-bound-at-a-particular) with conditional norm at most $M(F)^{-1}+3\varepsilon$. Taking infima proves [(2.6.21)](#equation-conditional-variance-and-the-half-radius-threshold-why-the-haar-hypothesis-is-available). $\square$

<a id="subsection-conditional-variance-and-the-half-radius-three-thresholds"></a>

### (xix) Three thresholds

For a fixed length and gap, the following are equivalent.

1. There is a uniform bidisk corona bound.

2. At one finite budget $\mathcal V_K<1/2$.

3. $S<1$.

One may allow the slice in [(2.6.1)](#equation-conditional-variance-and-the-half-radius-threshold) to vary over the disk, using harmonic measure at its center as first marginal. A disk automorphism preserves the cost and transports the measure, so the worst constant is unchanged.

If the first assertion fails, [(2.6.21)](#equation-conditional-variance-and-the-half-radius-threshold-why-the-haar-hypothesis-is-available) gives a sequence of tests to which [(2.6.17)](#equation-conditional-variance-and-the-half-radius-threshold-a-lower-bound-at-a-particular-2) and [(2.6.18)](#equation-conditional-variance-and-the-half-radius-threshold-a-lower-bound-at-a-particular-3) apply. The centers can be chosen before any columns. This explains why an argument making the conditional variation uniformly small on each slice would have to address the full problem.

By [(2.6.9)](#equation-conditional-variance-and-the-half-radius-threshold-testing-fewer-measures), the equality $A_z=0$ only gives $S\le1$. The endpoint $S=1$ also yields zero restricted quadratic error. The estimates above do not establish whether this situation can occur. Nor do they rule out $S>1$. A bound on $S_{z^N}$ independent of $N$ as in [§2.6(xiii)](#subsection-conditional-variance-and-the-half-radius-when-two-bounds-are-close) leaves both possibilities.

**Relation to [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).** All these numbers concern uniform bounds. As recalled in [§7.2(xxiii)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-what-a-uniform-bound-would-prove), after the rescaling associated with $p=zw$ the original inverse cost equals the limiting cost for the singular generator $h=\exp(-(1+p)/(1-p))$ and targets $h^a$ as $a\downarrow0$. The strict threshold here would supply the uniform bound needed there. We have no estimate crossing that threshold for general data.

<a id="section-constant-disk-limits"></a>

## 2.7. Constant disk limits

The adjoint of multiplication isolates the vectors on which a bounded column can do little. The sharp estimate for a family of Blaschke factors in [Theorem 2.7.4](#theorem-a-sharp-coefficient-cost) has two parts. Failure of uniform division supplies the lower bound. Attainment of that bound uses the non-strict slice hypothesis and the stated restriction on the planar sets of parameters.

Fix the row length and lower bound. Suppose there is no uniform corona bound. The endpoint in [§2.6](#section-conditional-variance-and-the-half-radius-threshold) is the assertion that for each $\varepsilon>0$ there is a common finite budget for $G$ in

$$
FG+zY=1,\qquad {\left\|Y\right\|_{\infty}}\le1+\varepsilon .
$$

 This section gives equivalent Hilbert space tests for that assertion and proves consequences conditional on it.

**A sharp consequence.** Take $p=z,w$ or $zw$. For $0<|c|<1$, replace $z$ in this equation by

$$
\frac{p^n-c}{1-\bar c p^n}
                      \qquad(n=1,2,\ldots).
$$

 Under the endpoint assertion, the optimal limiting bound for $Y$, with the budget for $G$ uniform in $n$, is exactly $1/|c|$. The same answer holds with $p^n$ replaced by the single function $\exp(-(1+p)/(1-p))$ in the bounded holomorphic formulation. Conversely, upper bounds tending to one for these translates as $|c|\to1$ imply the slice endpoint.

**Method.** Nearly singular vectors have small derivative energy on any collection of boxes with bounded Carleson packing. This permits a calculation for families of disk functions whose constant limits form a set of area zero.

**Scope.** The upper estimate at the endpoint remains a hypothesis. Even assuming it, the bound $1/|c|$ degenerates at the value $c=0$ needed in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). These arguments do not establish the full corona theorem.

<a id="subsection-constant-disk-limits-which-coefficient-is-controlled"></a>

### (i) Which coefficient is controlled

Put ${\mathcal A}={A(\mathbb D^2)}$, the disk algebra on the closed bidisk. Fix $m\ge1$ and $0<\delta\le1$. Allow all rows $F\in\mathcal A^{1\times m}$ with $\delta\le |F|\le1$, using Euclidean norms. For a nonempty family of auxiliary rows $B$ in ${\mathcal A}$ define

<a id="equation-constant-disk-limits-which-coefficient-is-controlled"></a>

$$
{\mathcal S}({\mathcal{B}})=\lim_{K\to\infty}\sup_{F,\,B\in{\mathcal{B}}}
   \inf\big\{{\left\|Y\right\|_{\infty}}:\ FG+BY=1,\ {\left\|G\right\|_{\infty}}\le K\big\}.
\tag{2.7.1}
$$

 Both columns are in the algebra. An empty infimum is infinite. In the supremum $F$ ranges over all the allowed rows independently of $B$. Write $S_z={\mathcal S}(\{z\})$.

For each fixed $F$ there is a solution for $1$, by the maximal ideal theorem and polynomial density. A character is determined by its two coordinate values in ${\overline{\mathbb D}}$. The same optimal cost as an infimum is obtained with bounded holomorphic columns. Dilate such a solution and divide by its pairing with the original $F$, uniformly close to one. Normal families give the equivalence of uniform bounds on the algebra and on the open bidisk.

A uniform bound makes [(2.7.1)](#equation-constant-disk-limits-which-coefficient-is-controlled) zero for every family. Assume henceforth that the uniform bound fails for this $m,\delta$. Then $S_z\ge1$ by division. The endpoint condition is

<a id="equation-constant-disk-limits-which-coefficient-is-controlled-2"></a>

$$
S_z\le1 .
\tag{2.7.2}
$$

 This is equivalent to $S_z=1$ under the standing failure assumption. The lower bound uses the fact that a residual of norm strictly less than one can be removed by division.

<a id="subsection-constant-disk-limits-nearly-singular-vectors"></a>

### (ii) Nearly singular vectors

For any probability $\sigma$ on ${\mathbb T^2}$ let ${\mathcal H}=\overline{{\mathcal A}}^{\,L^2(\sigma)}$. Use $M_F$ for multiplication from $\mathcal H^m$ to ${\mathcal H}$. Consider arbitrary sequences of rows, probabilities and vectors with

<a id="equation-constant-disk-limits-nearly-singular-vectors"></a>

$$
{\left\|x_j\right\|}=1,\qquad {\left\|M_{F_j}^* x_j\right\|}\to0 .
\tag{2.7.3}
$$

 The spaces may vary. For a family ${\mathcal{B}}$ let $r_*$ be the infimum of $\liminf_j{\left\|M_{B_j}^*x_j\right\|}$ over [(2.7.3)](#equation-constant-disk-limits-nearly-singular-vectors) and $B_j\in{\mathcal{B}}$.

<a id="proposition-nearly-singular-vectors"></a>

#### Proposition 2.7.1. (conditional)

 Under the failure assumption, sequences [(2.7.3)](#equation-constant-disk-limits-nearly-singular-vectors) exist and

<a id="equation-constant-disk-limits-nearly-singular-vectors-2"></a>

$$
{\mathcal S}({\mathcal{B}})=1/r_*
\tag{2.7.4}
$$

 with $1/0=+\infty$. We use uniformly bounded families.

**Proof.** Taking adjoints in [(2.7.1)](#equation-constant-disk-limits-which-coefficient-is-controlled) proves the lower bound. Conversely let $s>0$ satisfy $s r_*>1$, allowing $r_*=\infty$ if there is no test. Then some $L>0$ gives, uniformly,

<a id="equation-constant-disk-limits-nearly-singular-vectors-3"></a>

$$
I\le L^2 M_F M_F^*+s^2 M_B M_B^*.
\tag{2.7.5}
$$

 Otherwise take $L=j$ and unit witnesses violating [(2.7.5)](#equation-constant-disk-limits-nearly-singular-vectors-3). They satisfy [(2.7.3)](#equation-constant-disk-limits-nearly-singular-vectors) with $\limsup{\left\|M_{B_j}^*x_j\right\|}\le1/s$. This also explains the use of a strict inequality in choosing $s$.

Apply [(2.7.5)](#equation-constant-disk-limits-nearly-singular-vectors-3) to the row of operators $D=[L M_F,s M_B]$. The vector $D^*(DD^*)^{-1}1$ has norm at most one and maps to $1$. Rescaling gives a solution in ${\mathcal H}$ with $\int(|G|^2/L^2+|Y|^2/s^2){\,d}\sigma\le1$.

<a id="subsection-constant-disk-limits-recovering-the-uniform-norm"></a>

### (iii) Recovering the uniform norm

For this fixed pair $F,B$, approximate the Hilbert solution by columns in ${\mathcal A}$. Their errors tend to zero in $L^2(\sigma)$. Correct each error exactly by multiplying it by one fixed algebra solution for $F$. Its norm can depend on $F$ since we take an infimum at this step. We have proved

<a id="equation-constant-disk-limits-recovering-the-uniform-norm"></a>

$$
\inf_{FG+BY=1}\int_{{\mathbb T^2}}
       (|G|^2/L^2+|Y|^2/s^2){\,d}\sigma\le1
                 \quad\text{for every }\sigma.
\tag{2.7.6}
$$

 For each $\eta>0$ some exact algebra solution has the integrand less than $1+\eta$ everywhere. Indeed the set of continuous real majorants of these integrands is convex by convexity of squared norm and the affine constraint. If it misses the open convex set of functions strictly below $1+\eta$, separate the two. Upward closure forces the functional to be positive. Normalizing gives a probability contradicting [(2.7.6)](#equation-constant-disk-limits-recovering-the-uniform-norm).

Thus there is a uniform budget $L\sqrt{1+\eta}$ at cost $s\sqrt{1+\eta}$. Let $\eta$ decrease to zero and take the infimum over $s$. If $r_*=0$, the lower bound has already given infinity. With $B=0$, the argument also shows that absence of [(2.7.3)](#equation-constant-disk-limits-nearly-singular-vectors) implies uniform solvability, which proves the existence assertion. $\square$

**The single slice.** For $U=M_z$, an isometry, the identity $\left\|U^*x\right\|^2=\left\|x\right\|^2-\left\|P_{\ker U^*}x\right\|^2$ gives

<a id="equation-constant-disk-limits-recovering-the-uniform-norm-2"></a>

$$
\text{\rm(E)}\quad\Longleftrightarrow\quad
               {\left\|P_{\ker M_z^*}x_j\right\|}\to0
                    \quad\text{in every test (2.7.3)}.
\tag{2.7.7}
$$

 This equivalence alone gives no estimate for the projection.

<a id="subsection-constant-disk-limits-a-small-residual-on-a-kernel-space"></a>

### (iv) A small residual on a kernel space

Let $p\in{\mathcal A}$ be unimodular on ${\mathbb T^2}$ and write $\beta_a(t)=(t-a)/(1-\bar a t)$. Assume for now that

<a id="equation-constant-disk-limits-a-small-residual-on-a-kernel"></a>

$$
{\mathcal S}(\{\beta_a(p):a\in{\mathbb D}\})\le1 .
\tag{2.7.8}
$$

 For $p=z$ or $w$ this follows from [(2.7.2)](#equation-constant-disk-limits-which-coefficient-is-controlled-2) by disk automorphisms and interchange of the coordinates. We will deduce it for $p=zw$ as well.

For each $1<s<2$, [(2.7.8)](#equation-constant-disk-limits-a-small-residual-on-a-kernel) provides a common finite bound $K_s$ for columns $G_a$ with $y_a=1-FG_a\in\beta_a(p){\mathcal A}$ and ${\left\|y_a\right\|_{\infty}}\le s$. Put

$$
V_a=\frac{G_a}{1-y_a/s^2},\qquad
 R_a=1-FV_a=\frac{(s^2-1)y_a}{s^2-y_a}.
$$

 Then ${\left\|V_a\right\|_{\infty}}\le K_s/(1-1/s)$, ${\left\|R_a\right\|_{\infty}}\le3$, and direct multiplication gives

<a id="equation-constant-disk-limits-a-small-residual-on-a-kernel-2"></a>

$$
|R_a|^2\le (s^2-1){\operatorname{Re}}\frac{s^2+y_a}{s^2-y_a}.
\tag{2.7.9}
$$

 The fraction differs from $1$ by an element of $\beta_a(p){\mathcal A}$. Hence for $v\perp\beta_a(p){\mathcal H}$, $v\in{\mathcal H}$,

<a id="equation-constant-disk-limits-a-small-residual-on-a-kernel-3"></a>

$$
\left\|R_a v\right\|^2\le (s^2-1)\left\|v\right\|^2.
\tag{2.7.10}
$$

 Here $\int h|v|^2{\,d}\sigma=0$ for $h\in\beta_a(p){\mathcal A}$ because $hv\in\beta_a(p){\mathcal H}$. This regularization also appears in [§2.6(ix)](#subsection-conditional-variance-and-the-half-radius-an-optimal-change-of-residual).

<a id="subsection-constant-disk-limits-the-part-seen-by-the-backward-shift"></a>

### (v) The part seen by the backward shift

Decompose the isometry $U=M_p$ on ${\mathcal H}$ as

$$
{\mathcal H}=\mathcal H_u\oplus\bigoplus_{k\ge0}U^k{\mathcal W},\qquad
     {\mathcal W}=\ker U^*,\qquad \mathcal H_u=\bigcap_{k\ge0} U^k{\mathcal H} .
$$

 Indeed the successive differences of the decreasing spaces $U^k{\mathcal H}$ are $U^k{\mathcal W}$, and $U$ is unitary on the intersection. Identify the orthogonal sum with $H^2({\mathcal W})$ by $U^k v\mapsto t^k v$. For $x\in{\mathcal H}$ write $X(t)=\sum_{k\ge0}x_k t^k$ for this component.

If $v\in{\mathcal W}$, then the image of the measure $|v|^2\sigma$ under $p$ equals $\left\|v\right\|^2$ times normalized arc measure $m_{{\mathbb T}}$. All nonconstant moments vanish by orthogonality. Put

$$
u(a)=1-|a|^2,\quad k_a(t)=\frac{\sqrt{u(a)}}{1-\bar a t},
                  \qquad P_a=|k_a|^2\text{ on }{\mathbb T} .
$$

 Then $k_a(p)v\perp\beta_a(p){\mathcal H}$, by the scalar Hardy kernel formula on the shift part. In particular [(2.7.10)](#equation-constant-disk-limits-a-small-residual-on-a-kernel-3) applies to $k_a(p)v$.

Use normalized area $dA$ on ${\mathbb D}$ and put $\ell(t)=\log(1/|t|^2)$. Integration of the monomials gives

<a id="equation-constant-disk-limits-the-part-seen-by-the-backward"></a>

$$
\left\|X\right\|_{H^2}^2= \left\|X(0)\right\|^2+
                    \int_{\mathbb D}\ell(t)\left\|X'(t)\right\|^2{{\,d} A}(t).
\tag{2.7.11}
$$

 All arguments also work with a zero shift part.

<a id="subsection-constant-disk-limits-what-the-slice-estimate-forces"></a>

### (vi) What the slice estimate forces

For dyadic arcs $I$ of normalized length $d_I=|I|$ use the boxes

$$
W_I=\{t:\ t/|t|\in I,\quad d_I/2<1-|t|\le d_I\}.
$$

 Assign zero to the root box. A collection ${\mathcal J}$ has packing bound $D$ if

<a id="equation-constant-disk-limits-what-the-slice-estimate-forces"></a>

$$
\sum_{I\in{\mathcal J},\ I\subset J}d_I\le D|J|
                          \quad\text{for all dyadic }J.
\tag{2.7.12}
$$

 Use inclusion allowing equality. The same bound up to an absolute factor holds for any arc by dyadic covering.

<a id="lemma-what-the-slice-estimate-forces"></a>

#### Lemma 2.7.2. (conditional)

 Under [(2.7.8)](#equation-constant-disk-limits-a-small-residual-on-a-kernel), for tests [(2.7.3)](#equation-constant-disk-limits-nearly-singular-vectors) and their shift components $X_j$ relative to $p$, for every fixed $D<\infty$,

<a id="equation-constant-disk-limits-what-the-slice-estimate-forces-2"></a>

$$
\left\|X_j(0)\right\|^2+
 \sup_{{\mathcal J}\ {\rm satisfying}\ (11)}
     \sum_{I\in{\mathcal J}}\int_{W_I}\ell(t)\left\|X_j'(t)\right\|^2{{\,d} A}(t)
                  \longrightarrow0 .
\tag{2.7.13}
$$

 The collection can depend on the vectors.

<a id="lemma-a-summation-fact"></a>

#### Lemma 2.7.3. A summation fact

 For points $a_I\in\overline{W_I}\cap{\mathbb D}$ one has

<a id="equation-constant-disk-limits-what-the-slice-estimate-forces-3"></a>

$$
\sum_{I\in{\mathcal J}}d_I\left(\int_{{\mathbb T}} P_{a_I}|h|^{3/2}
                                      {\,d} m_{{\mathbb T}}\right)^{4/3}
                    \le C D\left\|h\right\|_{L^2({\mathbb T})}^2 .
\tag{2.7.14}
$$

 Indeed the Poisson average is bounded by an absolute multiple of $\inf_I \mathcal M(|h|^{3/2})$, with $\mathcal M$ the uncentered maximal operator on arcs. Use concentric doubled arcs and sum the geometric tail. For each level of the maximal function take the maximal dyadic subarcs of its superlevel set. Use [(2.7.12)](#equation-constant-disk-limits-what-the-slice-estimate-forces), integrate the levels and apply the $L^{4/3}$ maximal inequality.

<a id="subsection-constant-disk-limits-summing-localized-errors"></a>

### (vii) Summing localized errors

Take any finite subcollection and vectors $v_I\in{\mathcal W}$. For $a=a_I$ set

$$
L_a(t)=\frac{u(a)^{3/2}t}{(1-\bar a t)^2}.
$$

 On the circle $|L_a|=\sqrt{u(a)}P_a$, with $u(a)\asymp d_I$. We claim, for $\epsilon=\sqrt{s^2-1}$,

<a id="equation-constant-disk-limits-summing-localized-errors"></a>

$$
\begin{aligned}
 \left\|\sum_I R_a L_a(p)v_I\right\|&\le
      C\sqrt D\,\epsilon^{2/3}\left(\sum_I\left\|v_I\right\|^2\right)^{1/2},\\
 \left\|\sum_I V_a L_a(p)v_I\right\|&\le
      C_s\sqrt D\left(\sum_I\left\|v_I\right\|^2\right)^{1/2}.
\end{aligned}
\tag{2.7.15}
$$

 Here $C_s$ can depend on the common budget.

To test the first sum against $H\in L^2(\sigma)$, use the densities, relative to $m_{{\mathbb T}}$, of the images under $p$ of $|R_a v_I|^2\sigma$ and $|H|^2\sigma$. Write them as $\left\|v_I\right\|^2 g_I^2$ and $h^2$, omitting zero vectors and using just the absolutely continuous part for $H$. This suffices since the first measure has no singular part. Conditional Cauchy–Schwarz gives the bound

$$
\sum_I\sqrt{u(a)}{\left\|v_I\right\|}\int_{\mathbb T} P_a g_I h{\,d} m_{{\mathbb T}}
$$

 for the absolute pairing. Here $0\le g_I\le3$ by the marginal identity, and $\int P_a g_I^2{\,d} m_{{\mathbb T}}\le\epsilon^2$ by [(2.7.10)](#equation-constant-disk-limits-a-small-residual-on-a-kernel-3). The $L^3(P_a\,dm_{{\mathbb T}})$ norm of $g_I$ is at most $3^{1/3}\epsilon^{2/3}$. Use Hölder, [(2.7.14)](#equation-constant-disk-limits-what-the-slice-estimate-forces-3) and Cauchy–Schwarz in $I$. The second bound follows by the same argument using only ${\left\|V_a\right\|_{\infty}}\le C_s$.

<a id="subsection-constant-disk-limits-from-a-localized-test-to-the-derivative"></a>

### (viii) From a localized test to the derivative

The decomposition $1=R_a+FV_a$ and [(2.7.15)](#equation-constant-disk-limits-summing-localized-errors) show that

$$
\left|\left\langle x,\sum_I L_{a_I}(p)v_I\right\rangle\right|
 \le \sqrt D\big(C\epsilon^{2/3}{\left\|x\right\|}+C_s{\left\|M_F^*x\right\|}\big)
                        \left(\sum_I\left\|v_I\right\|^2\right)^{1/2}.
$$

 Inner products are linear in the first slot. By the Taylor series, the pairing on the left before taking absolute value is exactly $\sum_I u(a_I)^{3/2}\langle X'(a_I),v_I\rangle$. Consequently

<a id="equation-constant-disk-limits-from-a-localized-test-to-the"></a>

$$
\sum_I u(a_I)^3\left\|X'(a_I)\right\|^2
      \le D\big(C\epsilon^{2/3}{\left\|x\right\|}+C_s{\left\|M_F^*x\right\|}\big)^2.
\tag{2.7.16}
$$

 Since $\int_{W_I}\ell\,dA\le C d_I^3$, take points maximizing the derivative norm on the closed boxes. The root box uses the integrability of the logarithm. Take the supremum over finite subcollections, then the limit along [(2.7.3)](#equation-constant-disk-limits-nearly-singular-vectors) with $s$ fixed. Finally let $s\downarrow1$. This proves the area part of [(2.7.13)](#equation-constant-disk-limits-what-the-slice-estimate-forces-2). The value at zero follows by applying [(2.7.4)](#equation-constant-disk-limits-nearly-singular-vectors-2) to $B=p$. $\square$

**A feature of the test.** The ordinary first power of the kernel has only one Cauchy denominator. The square in $L_a$ permits [(2.7.14)](#equation-constant-disk-limits-what-the-slice-estimate-forces-3) to control the entire sum. The estimate gives no uniform bound for the sum over all boxes without the packing condition. There is one full unit of arc length in each generation of the complete tree.

<a id="subsection-constant-disk-limits-a-single-octave"></a>

### (ix) A single octave

Define $d_n(U,x)=\left\|U^{*n}x\right\|^2$, $n\ge0$. For $p=z$, [(2.7.2)](#equation-constant-disk-limits-which-coefficient-is-controlled-2) is equivalent to the following for all [(2.7.3)](#equation-constant-disk-limits-nearly-singular-vectors), where $U=M_z$,

<a id="equation-constant-disk-limits-a-single-octave"></a>

$$
d_1(U,x_j)\to1,\qquad
      \sup_{n\ge1}\big(d_n(U,x_j)-d_{2n}(U,x_j)\big)\to0.
\tag{2.7.17}
$$

 The first part alone implies [(2.7.2)](#equation-constant-disk-limits-which-coefficient-is-controlled-2) by [(2.7.7)](#equation-constant-disk-limits-recovering-the-uniform-norm-2). We prove that [(2.7.8)](#equation-constant-disk-limits-a-small-residual-on-a-kernel) gives [(2.7.17)](#equation-constant-disk-limits-a-single-octave) with $U=M_p$.

In the representation of [§2.7(v)](#subsection-constant-disk-limits-the-part-seen-by-the-backward-shift) the difference is $\sum_{n\le k<2n}\left\|x_k\right\|^2$. For $n\ge2$ consider $1/(4n)<1-|t|<1/(2n)$. This annulus meets at most three dyadic generations. Each of the indicated coefficients contributes at least a fixed multiple of its squared norm to the integral in [(2.7.11)](#equation-constant-disk-limits-the-part-seen-by-the-backward) over the annulus. Indeed the radial factor $k^2 |t|^{2k-2}$ is bounded below by $c n^2$, the weight is at least $c/n$, and the area at least $c/n$. Angular integration removes the cross terms. For $n=1$ use the same annulus with fixed endpoints. Formula [(2.7.13)](#equation-constant-disk-limits-what-the-slice-estimate-forces-2) proves the assertion, including the first part by the value at zero.

**The product.** Under [(2.7.2)](#equation-constant-disk-limits-which-coefficient-is-controlled-2), [(2.7.17)](#equation-constant-disk-limits-a-single-octave) holds for both $Z=M_z$ and $W=M_w$. For $U=ZW$ compare successively

$$
{\left\|Z^{*n}W^{*n}x_j\right\|},\quad
      {\left\|Z^{*2n}W^{*n}x_j\right\|},\quad
      {\left\|Z^{*2n}W^{*2n}x_j\right\|}.
$$

 These adjoints commute with $M_F^*$ in the sense of componentwise application. All intermediate vectors are therefore bounded and still have image tending to zero.

<a id="subsection-constant-disk-limits-no-loss-at-moving-centers"></a>

### (x) No loss at moving centers

The differences of squared norms in the last display tend uniformly to zero. To see this, choose any sequence of indices $n_j$ and apply [(2.7.17)](#equation-constant-disk-limits-a-single-octave) to $W^{*n_j}x_j$, then to $Z^{*2n_j}x_j$. The difference assertion in [(2.7.17)](#equation-constant-disk-limits-a-single-octave) extends to bounded vectors with ${\left\|M_F^*x\right\|}\to0$ by considering subsequences with norms converging to zero or bounded below and normalizing in the latter case. The assertion at exponent one follows in the same way. Thus [(2.7.17)](#equation-constant-disk-limits-a-single-octave) holds for $p=zw$.

For any of these isometries, [(2.7.17)](#equation-constant-disk-limits-a-single-octave) implies

<a id="equation-constant-disk-limits-no-loss-at-moving-centers"></a>

$$
\sup_{a\in{\mathbb D}} u(a)\left\|X_j(a)\right\|^2\longrightarrow0.
\tag{2.7.18}
$$

 On compact subdisks, the initial coefficients tend to zero by [(2.7.17)](#equation-constant-disk-limits-a-single-octave) and the remaining series is uniformly small. For $N=1/u(a)\to\infty$, use Cauchy–Schwarz on the normalized series $\sqrt{u(a)}\sum x_{j,k}a^k$. The part $k<\eta N$ costs at most $(\eta+1/N)^{1/2}$. The part $k>L N$ costs at most $\mathrm{e}^{-L/2}$. The intervening range is covered by a bounded number of octaves at fixed $\eta,L$, so its coefficient norm tends uniformly to zero. Let $\eta$ decrease to zero and $L$ increase to infinity.

On the unitary part $\beta_a(U)$ is unitary. On the shift part the squared norm lost upon applying $\beta_a(U)^*$ equals $u(a)\left\|X_j(a)\right\|^2$, by projection onto $k_a{\mathcal W}$. Thus [(2.7.4)](#equation-constant-disk-limits-nearly-singular-vectors-2) gives [(2.7.8)](#equation-constant-disk-limits-a-small-residual-on-a-kernel) for $p=zw$. In particular the full estimate [(2.7.13)](#equation-constant-disk-limits-what-the-slice-estimate-forces-2) now applies to all three choices of $p$. No commutation of $Z$ with $W^*$ was used.

<a id="subsection-constant-disk-limits-a-sharp-coefficient-cost"></a>

### (xi) A sharp coefficient cost

Let ${\mathcal F}$ be a nonempty family of disk algebra rows $b=(b_1,\ldots,b_d)$, $d$ fixed, with ${\left\|b\right\|_{\infty}}\le1$. Define $E\subset\mathbb C^d$ as the set of all constant limits

<a id="equation-constant-disk-limits-a-sharp-coefficient-cost"></a>

$$
b_j\circ\phi_j\longrightarrow c
       \quad\text{locally uniformly in }{\mathbb D},\qquad
        b_j\in{\mathcal F},\quad \phi_j\in{\rm Aut}({\mathbb D}).
\tag{2.7.19}
$$

 Here the sequence subscript denotes an entire row. The set is compact by a diagonal choice and contains all boundary values of each row by continuity and changes of variable tending to a boundary point. Let $E_i$ be its $i$-th coordinate projection.

<a id="theorem-a-sharp-coefficient-cost"></a>

#### Theorem 2.7.4. (conditional)

 Set $r=\min_{c\in E}|c|$ and $p=z,w$ or $zw$. Under failure of uniform corona bounds one has

<a id="equation-constant-disk-limits-a-sharp-coefficient-cost-2"></a>

$$
{\mathcal S}(\{b(p):b\in{\mathcal F}\})\ge 1/r.
\tag{2.7.20}
$$

 If [(2.7.2)](#equation-constant-disk-limits-which-coefficient-is-controlled-2) holds and all $E_i$ have planar area zero, then

<a id="equation-constant-disk-limits-a-sharp-coefficient-cost-3"></a>

$$
\boxed{\displaystyle
                {\mathcal S}(\{b(p):b\in{\mathcal F}\})=1/r .}
\tag{2.7.21}
$$

 We use $1/0=\infty$. Thus a zero constant limit by itself already forces infinite cost in [(2.7.1)](#equation-constant-disk-limits-which-coefficient-is-controlled) under failure.

A constant limit of a single component after changes of variable is in $E_i$ only if the other components can also be made constant. The proof below localizes the *whole* row first. In particular the projections in the hypothesis refer to simultaneous limits. The hypothesis allows uncountable sets such as circles.

<a id="subsection-constant-disk-limits-putting-the-bad-row-back"></a>

### (xii) Putting the bad row back

Take a limit $c$ in [(2.7.19)](#equation-constant-disk-limits-a-sharp-coefficient-cost) of norm $r$. There are bidisk automorphisms $A_j$ with

$$
b_j(p\circ A_j)\to c
$$

 locally uniformly. For a coordinate use $\phi_j$ in that coordinate. For $p=zw$, set $a_j=\phi_j(0)$. If the centers stay in a compact subdisk along a subsequence, [(2.7.19)](#equation-constant-disk-limits-a-sharp-coefficient-cost) already gives $b_j\to c$ locally uniformly on that subsequence. Otherwise take $|a_j|\to1$ and

$$
A_j(z,w)=\left(\phi_j(z),\frac{q_j+w}{1+q_j w}\right),
        \quad 0<q_j<1,\quad 1-q_j=o(1-|a_j|).
$$

 The second coordinate differs from one by $o(1-|a_j|)$ on compact subsets. On a fixed compact subdisk the distance of $\phi_j(z)$ to the circle is at least a fixed multiple of $1-|a_j|$. Thus $p\circ A_j$ has pseudohyperbolic distance tending to zero from $\phi_j(z)$. Schwarz–Pick on each component proves the required convergence.

Suppose a common budget $K$ gave an upper bound $s$ with $s r<1$ in [(2.7.1)](#equation-constant-disk-limits-which-coefficient-is-controlled). For an arbitrary admissible $R$ apply the equation to $F=R\circ A_j^{-1}$ and $b_j(p)$, then compose with $A_j$. Normal families give

$$
RG+cY=1,\qquad {\left\|G\right\|_{\infty}}\le K,\quad
                               {\left\|Y\right\|_{\infty}}\le s .
$$

 Division by $1-cY$ gives a common bound $K/(1-sr)$. The algebra convention from [§2.7(i)](#subsection-constant-disk-limits-which-coefficient-is-controlled) permits bounded holomorphic limits. This contradiction proves [(2.7.20)](#equation-constant-disk-limits-a-sharp-coefficient-cost-2), including the case $c=0$. $\square$

<a id="subsection-constant-disk-limits-seeing-only-constant-limits"></a>

### (xiii) Seeing only constant limits

Fix a sequence [(2.7.3)](#equation-constant-disk-limits-nearly-singular-vectors) and $b_j\in{\mathcal F}$. Put ${\,d}\lambda_j=\ell(t)\left\|X_j'(t)\right\|^2{{\,d} A}(t)$. Its mass is at most one. Let $\rho(t,a)=|\beta_a(t)|$ and $D(a,R)=\{t:\rho(t,a)<R\}$. For $0<R<1,\ \epsilon>0$, the set

<a id="equation-constant-disk-limits-seeing-only-constant-limits"></a>

$$
\{a:\sup_{t\in D(a,R)}|b_j(t)-b_j(a)|>\epsilon\}
\tag{2.7.22}
$$

 is covered by boxes with packing bound depending only on $R,\epsilon$.

Indeed, for $R'=(1+R)/2$ each such $a$ satisfies $\int_{D(a,R')}|b_j'|^2\,dA\ge c_{R,\epsilon}>0$. Move $a$ to zero, use the oscillation along a radius and the derivative submean inequality on the larger disk. The unweighted derivative integral is conformally invariant. In each box meeting [(2.7.22)](#equation-constant-disk-limits-seeing-only-constant-limits) take one such center. The enlarged disks have bounded overlap, since on each disk depths are comparable to the center depth and angular widths are $O_{R'}(d_I)$. The measure $u(t)|b'_j(t)|^2dA(t)$ has mass at most $C|J|$ in a box of depth $|J|$ over an arc $J$. For this use [(2.7.11)](#equation-constant-disk-limits-the-part-seen-by-the-backward) after a disk automorphism centered under $J$, where the transformed logarithmic weight is at least $c u(t)/|J|$. The assertion follows by summing over the enlarged disks in a fixed enlargement of this box.

Thus the sets in [(2.7.22)](#equation-constant-disk-limits-seeing-only-constant-limits) have $\lambda_j$-mass tending to zero by [(2.7.13)](#equation-constant-disk-limits-what-the-slice-estimate-forces-2). For each neighborhood $O$ of $E$, the set $\{t:b_j(t)\notin O\}$ is in a set of type [(2.7.22)](#equation-constant-disk-limits-seeing-only-constant-limits) for some fixed $R,\epsilon$. Otherwise take $R\uparrow1,\epsilon\downarrow0$ and a convergent subsequence of center values outside $O$, contradicting [(2.7.19)](#equation-constant-disk-limits-a-sharp-coefficient-cost). Hence $\lambda_j\{b_j\notin O\}\to0$.

<a id="subsection-constant-disk-limits-a-small-area-estimate"></a>

### (xiv) A small area estimate

For a scalar disk function $b$ of norm at most one and a measurable $V\subset{\mathbb D}$ of normalized area $v>0$,

<a id="equation-constant-disk-limits-a-small-area-estimate"></a>

$$
\int_{b^{-1}(V)}\ell\, |b'|^2 \left\|f\right\|^2{{\,d} A}
       \le C v\log({\mathrm{e}}/v)\,\left\|f\right\|_{H^2}^2 .
\tag{2.7.23}
$$

 This includes Hilbert space valued $f$. Constant functions $b$ are immediate.

First, for any $a\in{\mathbb D}$ change variables with multiplicity and apply Jensen's formula to a disk automorphism of the target composed with $b$, centering the source at $a$. This gives

$$
\int_{b^{-1}(V)}\log(1/\rho(t,a)^2)|b'(t)|^2{{\,d} A}(t)
       \le \int_V \log\frac{4}{|\xi-b(a)|^2}{{\,d} A}(\xi)
       \le C v\log({\mathrm{e}}/v).
$$

 Indeed the sum over the preimages of $\xi\ne b(a)$ of the source logarithm is at most the corresponding target logarithm, since the transformed function has norm at most one. For the last bound integrate over the disk of area $v$ centered at $b(a)$, which maximizes the integral by radial monotonicity.

For the box estimate use the center under each arc as in [§2.7(xiii)](#subsection-constant-disk-limits-seeing-only-constant-limits) and $\ell\le C u$ outside the half disk. For the remaining compact disk use $a=0$. This bounds the mass of $\mathbf{1}_{b^{-1}(V)}\ell|b'|^2dA$ over each arc box by $C v\log({\mathrm{e}}/v)$ times arc length. The Hardy space Carleson embedding gives [(2.7.23)](#equation-constant-disk-limits-a-small-area-estimate). Explicitly the level sets of ${\left\|f(t)\right\|}$ lie under corresponding superlevel arcs of a nontangential maximal function bounded in $L^2$ by the boundary norm, by Poisson majorization. Sum over the component arcs and integrate the levels.

<a id="subsection-constant-disk-limits-two-contributions-from-a-multiplier"></a>

### (xv) Two contributions from a multiplier

Let $\Pi$ be orthogonal projection onto the analytic subspace of $L^2(\ell\,dA,{\mathcal W})$. By [(2.7.11)](#equation-constant-disk-limits-the-part-seen-by-the-backward) the map

$$
J:X\longmapsto(X(0),X')
$$

 is unitary from $H^2({\mathcal W})$ onto ${\mathcal W}$ plus that analytic subspace. Every analytic derivative in the weighted space has a primitive in $H^2$ by [(2.7.11)](#equation-constant-disk-limits-the-part-seen-by-the-backward). Fix a component $b=b_{j,i}$ of the row in [§2.7(xiii)](#subsection-constant-disk-limits-seeing-only-constant-limits). The derivative rule gives, for $f\in H^2({\mathcal W})$,

<a id="equation-constant-disk-limits-two-contributions-from-a-multiplier"></a>

$$
\langle X_j,b f\rangle
     =\langle X_j(0),b(0)f(0)\rangle
        +\int\ell\,\langle X_j',b f'\rangle{{\,d} A}
        +\int\ell\,\langle X_j',b'f\rangle{{\,d} A} .
\tag{2.7.24}
$$

 The first term tends to zero uniformly on the unit ball by [(2.7.13)](#equation-constant-disk-limits-what-the-slice-estimate-forces-2).

The last term does so as well. Enclose $E_i$ in a planar open set of arbitrarily small area and use its intersection with ${\mathbb D}$ for $V$. On $b^{-1}(V)$ apply Cauchy–Schwarz, [(2.7.11)](#equation-constant-disk-limits-the-part-seen-by-the-backward) and [(2.7.23)](#equation-constant-disk-limits-a-small-area-estimate). The complement has $\lambda_j$-mass tending to zero by [§2.7(xiii)](#subsection-constant-disk-limits-seeing-only-constant-limits) unless $b$ is a unimodular constant, in which case the last term is zero. On that complement apply [(2.7.23)](#equation-constant-disk-limits-a-small-area-estimate) with the full disk. First take the limit in $j$, then let the area decrease to zero.

Since the middle term in [(2.7.24)](#equation-constant-disk-limits-two-contributions-from-a-multiplier) represents $(0,\Pi(\bar b X_j'))$, we have

<a id="equation-constant-disk-limits-two-contributions-from-a-multiplier-2"></a>

$$
J M_b^* X_j=(0,\Pi(\bar b X_j'))+o(1)
\tag{2.7.25}
$$

 in norm, with $M_b$ on the vector Hardy space. The image area hypothesis was used only in estimating the last term of [(2.7.24)](#equation-constant-disk-limits-two-contributions-from-a-multiplier).

<a id="subsection-constant-disk-limits-an-integrable-kernel-tail"></a>

### (xvi) An integrable kernel tail

For the logarithmic weight the analytic projection has kernel

$$
K(z,t)=\frac{1+z\bar t}{(1-z\bar t)^3},
$$

 since $\int |t|^{2n}\ell(t)\,dA(t)=(n+1)^{-2}$. Fix $0<\alpha<1/2$. The positive kernel

<a id="equation-constant-disk-limits-an-integrable-kernel-tail"></a>

$$
\frac{(1-\rho(z,t)^2)^{-\alpha}}{|1-z\bar t|^3}
\tag{2.7.26}
$$

 defines a bounded operator on $L^2(\ell\,dA)$.

Use Schur's test with weight $u^{-1/2}$. By symmetry it is enough to bound

$$
\int_{\mathbb D}\frac{\ell(t)\,u(t)^{-1/2-\alpha}}%
                  {|1-z\bar t|^{3-2\alpha}}{{\,d} A}(t)
                       \le C_\alpha u(z)^{-1/2+\alpha}.
$$

 The central half disk costs a constant. On its complement use $\ell(t)\le C u(t)$. The angular integral of the denominator to the indicated negative power is at most $C_\alpha (u(z)+u(t))^{-2+2\alpha}$, by splitting at angular distance $1-|zt|$ from the closest direction. The remaining radial integral is bounded by

$$
C_\alpha\int_0^1
       \frac{s^{1/2-\alpha}}{(u(z)+s)^{2-2\alpha}}{\,d} s
                    \le C'_\alpha u(z)^{-1/2+\alpha}.
$$

 The extra factor $u(z)^{-\alpha}$ in [(2.7.26)](#equation-constant-disk-limits-an-integrable-kernel-tail) now gives the desired Schur weight. In particular the absolute kernel $|K|$ restricted to $\rho(z,t)>R$ has operator norm at most $C_\alpha(1-R^2)^\alpha$.

<a id="subsection-constant-disk-limits-recovering-the-constant-limits"></a>

### (xvii) Recovering the constant limits

Subtract $\bar b(z) X_j'(z)$ from $\Pi(\bar b X_j')(z)$. The difference is

$$
\int_{\mathbb D} K(z,t)\big(\bar b(t)-\bar b(z)\big)X_j'(t)
                                               \ell(t){{\,d} A}(t).
$$

 Its far part, $\rho(z,t)>R$, has norm at most $C_\alpha(1-R^2)^\alpha$. In the near part, inputs $t$ in [(2.7.22)](#equation-constant-disk-limits-seeing-only-constant-limits) have norm tending to zero by [(2.7.13)](#equation-constant-disk-limits-what-the-slice-estimate-forces-2) and [§2.7(xiii)](#subsection-constant-disk-limits-seeing-only-constant-limits). Use boundedness of the absolute kernel. All remaining inputs cost $C\epsilon$. Take $j\to\infty$ and then $R\uparrow1,\epsilon\downarrow0$. We have proved

<a id="equation-constant-disk-limits-recovering-the-constant-limits"></a>

$$
J M_b^* X_j=(0,\bar b X_j')+o(1)
\tag{2.7.27}
$$

 in the full weighted space, directly from [(2.7.25)](#equation-constant-disk-limits-two-contributions-from-a-multiplier-2).

Return to $B_j=b_j(p)$. On the shift part we may now sum [(2.7.27)](#equation-constant-disk-limits-recovering-the-constant-limits) over the fixed number of components. The squared output norm there equals

$$
\int |b_j(t)|^2{\,d}\lambda_j(t)+o(1)
                  \ \ge\ r^2\left\|X_j\right\|_{H^2}^2-o(1)
$$

 in the lower-limit sense, by [(2.7.11)](#equation-constant-disk-limits-the-part-seen-by-the-backward), [(2.7.13)](#equation-constant-disk-limits-what-the-slice-estimate-forces-2) and [§2.7(xiii)](#subsection-constant-disk-limits-seeing-only-constant-limits). On the unitary part apply the continuous functional calculus on the circle. Every boundary value of $b_j$ belongs to $E$, so the squared norm there is at least $r^2$ times the squared input norm. The two parts reduce $M_{B_j}$ componentwise by polynomial approximation. Consequently $r_*\ge r$ in [(2.7.4)](#equation-constant-disk-limits-nearly-singular-vectors-2). Equations [(2.7.4)](#equation-constant-disk-limits-nearly-singular-vectors-2) and [(2.7.20)](#equation-constant-disk-limits-a-sharp-coefficient-cost-2) give [(2.7.21)](#equation-constant-disk-limits-a-sharp-coefficient-cost-3). $\square$

<a id="subsection-constant-disk-limits-arbitrarily-many-roots-of-a-level"></a>

### (xviii) Arbitrarily many roots of a level

Let $b_n(t)=t^n$, $n\ge1$. The constant limits of this family in [(2.7.19)](#equation-constant-disk-limits-a-sharp-coefficient-cost) are precisely ${\mathbb T}\cup\{0\}$. For bounded $n$ use a fixed power and compactness of the automorphisms away from boundary centers. If $n\to\infty$ and $|a_n|^n\to s\in(0,1)$, then

$$
(1-|a_n|^2)n|a_n|^{n-1}\to 2s\log(1/s)>0.
$$

 With $a_n=\phi_n(0)$ this is the modulus of the first derivative of the composition at zero. It excludes a constant limit. Zero occurs at the original center for growing powers, and boundary values supply ${\mathbb T}$.

For a fixed $0<|c|<1$, composition with $\beta_c$ therefore gives $E={\mathbb T}\cup\{-c\}$. Under [(2.7.2)](#equation-constant-disk-limits-which-coefficient-is-controlled-2) and the failure assumption, [Theorem 2.7.4](#theorem-a-sharp-coefficient-cost) gives

<a id="equation-constant-disk-limits-arbitrarily-many-roots-of-a-level"></a>

$$
\boxed{\quad
          {\mathcal S}(\{\beta_c(p^n):n\ge1\})=|c|^{-1} .\quad}
\tag{2.7.28}
$$

 In [(2.7.1)](#equation-constant-disk-limits-which-coefficient-is-controlled), [(2.7.28)](#equation-constant-disk-limits-arbitrarily-many-roots-of-a-level) allows a single budget at every fixed strictly larger bound. No rate for that budget follows.

**A converse.** If [(2.7.28)](#equation-constant-disk-limits-arbitrarily-many-roots-of-a-level) holds for $p=z$ and $c$'s tending in modulus to one, the $n=1$ test gives $S_z\le1/|c|$ by a disk automorphism, so [(2.7.2)](#equation-constant-disk-limits-which-coefficient-is-controlled-2) follows. Here the $n=1$ test alone suffices. Thus proving those upper bounds independently, even only near the outer circle, would reach the endpoint.

<a id="subsection-constant-disk-limits-a-translated-exponential"></a>

### (xix) A translated exponential

For $p=z,w$ or $zw$ write

$$
h=\exp\left(-\frac{1+p}{1-p}\right).
$$

 Use $\mathcal S_\infty$ for [(2.7.1)](#equation-constant-disk-limits-which-coefficient-is-controlled) with bounded holomorphic data satisfying the same bounds and bounded holomorphic solutions. Under [(2.7.2)](#equation-constant-disk-limits-which-coefficient-is-controlled-2) and failure we claim

<a id="equation-constant-disk-limits-a-translated-exponential"></a>

$$
\mathcal S_\infty(\{\beta_c(h)\})=1/|c|
                         \quad(0<|c|<1).
\tag{2.7.29}
$$

 For the upper bound let $a_n=\exp(-1/n)$. The family

$$
\beta_c\left(\left(\frac{a_n-t}{1-a_n t}\right)^n\right)
$$

 has the same set of constant limits as that in [(2.7.28)](#equation-constant-disk-limits-arbitrarily-many-roots-of-a-level). The reflection and automorphism of the source can be absorbed in the changes in [(2.7.19)](#equation-constant-disk-limits-a-sharp-coefficient-cost), with a fixed power also treated by boundary values. The inner powers converge on compact subsets to $\exp(-(1+t)/(1-t))$ by taking logarithms near one. Use [(2.7.21)](#equation-constant-disk-limits-a-sharp-coefficient-cost-3) with a fixed strict margin, dilating the given row by radii increasing to one. A normal limit preserves both bounds and gives the upper estimate.

For the reverse bound take automorphisms $A_j$ moving each coordinate toward one by $z\mapsto(z+r_j)/(1+r_jz)$ with $r_j\uparrow1$. Then $h\circ A_j\to0$ locally uniformly. For the product write $q(z)=(1+z)/(1-z)$. The exponent before negation is

$$
\frac{L_j^2 q(z)q(w)+1}{L_j(q(z)+q(w))},
           \qquad L_j=(1+r_j)/(1-r_j).
$$

 The leading coefficient has positive real part, as the reciprocal of $1/q(z)+1/q(w)$. Use [§2.7(xii)](#subsection-constant-disk-limits-putting-the-bad-row-back) with the limit $-c$. $\square$

<a id="subsection-constant-disk-limits-a-single-zero-detects-the-slice"></a>

### (xx) A single zero detects the slice

Define $D(c)=\mathcal S_\infty(\{\beta_c(h)\})$, $0<|c|<1$. Without using [(2.7.2)](#equation-constant-disk-limits-which-coefficient-is-controlled-2), one has

<a id="equation-constant-disk-limits-a-single-zero-detects-the-slice"></a>

$$
D(c)\ge\max(S_z,1/|c|)
\tag{2.7.30}
$$

 under the failure assumption. The second lower bound was proved in [§2.7(xix)](#subsection-constant-disk-limits-a-translated-exponential). For the first take $p=zw$ and more generally take any disk function $b$ of norm at most one with $b(v)=0$ for some $v\in{\mathbb D}$. We show $\mathcal S_\infty(\{b(zw)\})\ge S_z$.

Let $\phi$ be a disk automorphism with $\phi(0)=v$. Use $A_j(z,w)=(\phi(z),(w+r_j)/(1+r_j w))$ as in [§2.7(xix)](#subsection-constant-disk-limits-a-translated-exponential), so $b(p\circ A_j)\to b(\phi(z))$. Compose the data $R\circ A_j^{-1}$ and the corresponding equations back by $A_j$. A normal limit gives

$$
RG+b(\phi(z))Y=1,\qquad
               {\left\|G\right\|_{\infty}}\le K,\quad{\left\|Y\right\|_{\infty}}\le s ,
$$

 for every admissible algebra row $R$, when $K,s$ were available uniformly in the original equation. The residual $1-RG$ vanishes on $z=0$ and has norm at most $s$. Schwarz's lemma gives the same bound after division by $z$. Dilate the entire equation, absorb the dilation factor in the coefficient of $z$, and divide by the new pairing with $R,z$. It tends uniformly to one by continuity of $R$ and the budget bound. This proves the assertion after taking infima.

For $p=z,w$ the argument just uses a disk automorphism and possibly a coordinate interchange. The function $\beta_c(\exp(-(1+t)/(1-t)))$ has a zero because the exponential maps the left half-plane onto the punctured disk. This proves [(2.7.30)](#equation-constant-disk-limits-a-single-zero-detects-the-slice). $\square$

<a id="subsection-constant-disk-limits-an-equivalent-endpoint-test"></a>

### (xxi) An equivalent endpoint test

In fact under [(2.7.2)](#equation-constant-disk-limits-which-coefficient-is-controlled-2) and failure we have, for $0<r<1$,

<a id="equation-constant-disk-limits-an-equivalent-endpoint-test"></a>

$$
\boxed{\quad
       \mathcal S_\infty(\{\beta_c(h): r\le |c|<1\})=1/r .\quad}
\tag{2.7.31}
$$

 It suffices to prove the upper bound. If it fails, for some $s>1/r$ there are $c_j$ and rows for which ${\left\|Y\right\|_{\infty}}\le s$ is impossible at budget $j$. Take a subsequence with $c_j\to c_*\in{\overline{\mathbb D}}$.

Use the family of disk algebra functions in [§2.7(xix)](#subsection-constant-disk-limits-a-translated-exponential), allowing all $n\ge1$ and these countably many $c_j$. Its constant limits lie in

$$
{\mathbb T}\ \cup\ \{-c_j:j\ge1\}\ \cup\ \{-c_*\}.
$$

 Indeed when the translating parameters converge to an interior value, [§2.7(xviii)](#subsection-constant-disk-limits-arbitrarily-many-roots-of-a-level) applies by uniform convergence of the outer automorphisms. If they tend to the circle and a composition tends to an interior constant, the values of the inner powers at the centers must tend in modulus to one. For any $v\in{\mathbb D}$ with $|v|^n\to1$,

$$
\frac{(1-|v|^2)n|v|^{n-1}}{1-|v|^{2n}}
       =\frac{n |v|^{n-1}}{1+|v|^2+\cdots+|v|^{2n-2}}
                   \longrightarrow1 .
$$

 This normalized derivative is invariant under source and target automorphisms. Convergence to an interior constant would force it to tend to zero at the center.

The limit set thus has zero area and minimum modulus at least $r$. Apply [(2.7.21)](#equation-constant-disk-limits-a-sharp-coefficient-cost-3) with a bound strictly between $1/r$ and $s$, then take the normal limits in [§2.7(xix)](#subsection-constant-disk-limits-a-translated-exponential) with a common budget. This contradicts the choices at budgets $j$. Together [(2.7.30)](#equation-constant-disk-limits-a-single-zero-detects-the-slice)–[(2.7.31)](#equation-constant-disk-limits-an-equivalent-endpoint-test) show that [(2.7.2)](#equation-constant-disk-limits-which-coefficient-is-controlled-2) is equivalent under failure to $\liminf_{|c|\to1}D(c)=1$. $\square$

<a id="subsection-constant-disk-limits-two-distinct-estimates-are-missing"></a>

### (xxii) Two distinct estimates are missing

**First gap.** The implication from [(2.7.8)](#equation-constant-disk-limits-a-small-residual-on-a-kernel) to [(2.7.13)](#equation-constant-disk-limits-what-the-slice-estimate-forces-2) uses the small factor in [(2.7.10)](#equation-constant-disk-limits-a-small-residual-on-a-kernel-3). A uniform bound $S_z\le C_\delta$ with $C_\delta>1$ leaves that factor bounded away from zero. For [(2.7.2)](#equation-constant-disk-limits-which-coefficient-is-controlled-2) it would suffice to prove [(2.7.7)](#equation-constant-disk-limits-recovering-the-uniform-norm-2) directly on the weighted spaces of [§2.7(ii)](#subsection-constant-disk-limits-nearly-singular-vectors). The argument in [§2.6(vii)](#subsection-conditional-variance-and-the-half-radius-testing-fewer-measures)–[§2.6(ix)](#subsection-conditional-variance-and-the-half-radius-an-optimal-change-of-residual) gives the equivalent restricted quadratic error $A_z=0$ under the same failure assumption.

**Second gap.** Suppose [(2.7.2)](#equation-constant-disk-limits-which-coefficient-is-controlled-2) holds. If $c\to0$, [(2.7.29)](#equation-constant-disk-limits-a-translated-exponential) still permits the coefficient of the auxiliary function to grow as $1/|c|$. For the fixed $h$ itself the same rescaling as in [§2.7(xix)](#subsection-constant-disk-limits-a-translated-exponential) gives infinite uniform cost under failure. The equivalence in [§2.7(xxi)](#subsection-constant-disk-limits-an-equivalent-endpoint-test) concerns the outer circle. It leaves the limit at zero open.

In [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) one instead has a fixed self-map $\Psi$ and data $F=R\circ\Psi$. For the targets $h^a$ with $a\downarrow0$, [§7.2](right-sides-and-the-small-exponent-limit.md#section-right-sides-for-a-fixed-generator) and [§7.6](right-sides-and-the-small-exponent-limit.md#section-resolvent-averages-and-power-estimates) give a bound for the coefficient of $h$ independent of $a$. They allow growth of the coefficient of $F$. Formula [(2.7.29)](#equation-constant-disk-limits-a-translated-exponential) estimates a different equation, with a translated generator and target one. The proofs do not give the missing uniform control for either limit.

**Reading order.** The endpoint equivalence and the change to $zw$ are in [§2.7(ii)](#subsection-constant-disk-limits-nearly-singular-vectors)–[§2.7(ix)](#subsection-constant-disk-limits-a-single-octave). [§2.7(xi)](#subsection-constant-disk-limits-a-sharp-coefficient-cost)–[§2.7(xvi)](#subsection-constant-disk-limits-an-integrable-kernel-tail) give the general constant-limit result. [§2.7(xviii)](#subsection-constant-disk-limits-arbitrarily-many-roots-of-a-level)–[§2.7(xx)](#subsection-constant-disk-limits-a-single-zero-detects-the-slice) require only that result and elementary changes of variable. For motivation see [§6.2](structured-data-and-the-singular-reduction.md#section-quotient-ideals-and-bounded-approximate-identities) for constant limits, [§38.2](power-tests-and-norming-laws.md#section-powers-and-projections) for shift projections and [§2.6](#section-conditional-variance-and-the-half-radius-threshold) for regularizing residuals. The arguments above include the parts needed here.

<a id="section-projection-duality-and-the-sharp-power-estimate"></a>

## 2.8. Projection duality and the sharp power estimate

There are two different uses of a large power. At fixed $N$, replacing $zA$ by $z^N A$ leaves the limiting costs unchanged. When the exponent varies before the column budget is sent to infinity, [Theorem 2.8.2](#theorem-sharp-control-of-the-second-coefficient) gives a quantitative estimate with a dependence on the ratio of the final exponent to the initial delay. The dependence cannot simply be dropped, as [Proposition 2.8.4](#proposition-noncommuting-limits-in-the-power-and-the-budget) shows.

Let ${\mathcal A}=A(\mathbb D^2)$ and use the Euclidean norm throughout. Fix the length $m$ and a number $0<\delta<1$. The rows $F$ satisfy $\delta\le |F|\le 1$ on the closed bidisk. For a family ${\mathcal B}$ of auxiliary rows, write ${\mathcal S}({\mathcal B})$ for the limit, as $K\to\infty$, of the supremum over admissible $F$ and $B\in{\mathcal B}$ of the infimum of ${\left\|Y\right\|_{\infty}}$ over $FG+BY=1$ in the algebra with ${\left\|G\right\|_{\infty}}\le K$. Write $s=S_z={\mathcal S}(\{z\})$.

For $N\ge1$ let $\mathcal P_N$ be the probabilities on ${\mathbb T^2}$ annihilating $z^N{\mathcal A}$. In particular $\mathcal P_1=\mathcal P_z$. Put

$$
\begin{aligned}
 b_K(F,\nu)&=\inf_{\substack{G\in\mathcal A^m\\
                      \left\|G\right\|_{L^2(\nu)}\le K}}\left\|1-FG\right\|_{L^2(\nu)},\\
 B_{N,K}&=\sup_{F,\,\nu\in\mathcal P_N} b_K(F,\nu),\qquad
 B_N=\lim_{K\to\infty} B_{N,K}.
\end{aligned}
$$

 There is no interpolation condition on $G$. Write $B_z=B_1$. For every probability $\sigma$ on ${\mathbb T^2}$, put $\mathcal H_\sigma=\overline{{\mathcal A}}^{L^2(\sigma)}$ and use the analytic multiplication operators there. Write

$$
P_N=P_{\ker (M_z^*)^N}, \qquad
 \omega_N(t)=\sup\{{\left\|P_Nx\right\|}: {\left\|x\right\|}=1,\ {\left\|M_F^*x\right\|}\le t\},
$$

 where $F,\sigma,x$ are all allowed to vary and the supremum of an empty set is zero.

<a id="proposition-projection-duality-at-a-finite-budget"></a>

#### Proposition 2.8.1. Projection duality at a finite budget (conditional)

 For all $K>0$ one has

<a id="equation-projection-duality-and-the-sharp-power-estimate"></a>

$$
\boxed{\displaystyle B_{N,K}=\sup_{0<t\le1}
                          \big(\omega_N(t)-Kt\big).}
\tag{2.8.1}
$$

 In particular $B_N=\omega_N(0+)$. If the uniform corona bound fails, [Proposition 2.7.1](#proposition-nearly-singular-vectors) then gives

<a id="equation-projection-duality-and-the-sharp-power-estimate-2"></a>

$$
B_N^2=1-S_{z^N}^{-2},\qquad
          S_{z^N}={\mathcal S}(\{z^N\}) .
\tag{2.8.2}
$$

 A uniform bound gives $B_N=S_{z^N}=0$ directly.

<a id="subsection-projection-duality-and-the-sharp-power-why-the-restricted-measures-suffice"></a>

### (i) Why the restricted measures suffice

**Lower bound in [(2.8.1)](#equation-projection-duality-and-the-sharp-power-estimate).** Take an arbitrary probability $\sigma$ and a unit vector $x\in\mathcal H_\sigma$ with ${\left\|M_F^*x\right\|}\le t$. Put $u=P_Nx$, $r={\left\|u\right\|}$. When $r>0$, $\nu=|u|^2\sigma/r^2$ lies in $\mathcal P_N$, since $z^N f u\perp u$ for $f\in{\mathcal A}$. For a column in the definition of $b_K(F,\nu)$, use $uG\in\mathcal H_\sigma^m$ and ${\left\|uG\right\|}\le rK$. Thus

$$
\begin{aligned}
 r^2=\langle x,u\rangle
   &\le |\langle x,u(1-FG)\rangle|+|\langle M_F^*x,uG\rangle|\\
   &\le r\left\|1-FG\right\|_{L^2(\nu)}+trK .
\end{aligned}
$$

 This gives $B_{N,K}\ge r-Kt$, also true for $r=0$.

**Upper bound.** For $\nu\in\mathcal P_N$, the constant $1$ belongs to $\ker (M_z^*)^N$ on $\mathcal H_\nu$. The algebra columns in the budget ball are dense in the Hilbert space ball by approximation and rescaling. Separating $1$ from the image of that ball, or projecting onto its closed convex image, gives

$$
b_K(F,\nu)=\sup_{{\left\|x\right\|}\le1}
       \{{\operatorname{Re}}\langle 1,x\rangle-K{\left\|M_F^*x\right\|}\}.
$$

 For unit $x$ the first term is at most ${\left\|P_N x\right\|}$. Take $t={\left\|M_F^*x\right\|}\in(0,1]$, positive by existence of an algebra inverse for this row. Homogeneity and the zero vector give the result since the right side of [(2.8.1)](#equation-projection-duality-and-the-sharp-power-estimate) is nonnegative.

For $K\ge1$ the right side lies between $\omega_N(0+)$ and $\omega_N(1/K)$. For [(2.8.2)](#equation-projection-duality-and-the-sharp-power-estimate-2) use $\left\|(M_z^*)^N x\right\|^2=1-\left\|P_Nx\right\|^2$ on the unit sphere and take nearly maximizing sequences as $t\downarrow0$. $\square$

Thus $B_z=0$ is equivalent to $S_z\le1$, with either outcome for the uniform bound.

<a id="subsection-projection-duality-and-the-sharp-power-positive-polynomial-densities-suffice"></a>

### (ii) Positive polynomial densities suffice

At every fixed $N,K$, one may compute $B_{N,K}$ using only strictly positive trigonometric polynomial densities on ${\mathbb T^2}$. This also holds for the unrestricted supremum over all probabilities.

**Proof.** Let $\rho_l$ be positive trigonometric polynomial probability densities forming an approximate identity for normalized Haar measure $dm_2$ on ${\mathbb T^2}$. For instance, mix the product Fejér kernels with a positive constant of mass tending to zero. If $X$ has law $\nu$ and $U$ is independent with law $\rho_l\,dm_2$, let $\nu_l$ be the law of the coordinatewise product $XU$. Convolution preserves the required vanishing moments. For a column $G$ of $L^2(\nu_l)$ norm at most $K$, put

$$
J(x)=\int G(xu)\rho_l(u)\,dm_2(u).
$$

 It belongs to $\mathcal A^m$, and Jensen gives $\left\|J\right\|_{L^2(\nu)}\le K$. Insert $F(xu)$ in the integral and use Cauchy–Schwarz in $u$ for the error. This gives

$$
\begin{aligned}
 b_K(F,\nu)&\le b_K(F,\nu_l)+K e_l(F),\\
 e_l(F)^2&=\sup_{x\in{\mathbb T^2}}\int
           |F(xu)-F(x)|^2\rho_l(u)\,dm_2(u).
 \end{aligned}
$$

 The error tends to zero for each fixed $F$ by uniform continuity. This direction of the inequality is essential when taking the supremum over measures. $\square$

For $N=1$, the density has exactly the form

$$
1+2{\operatorname{Re}}\sum_{j=1}^d f_j(\zeta)\bar w^j ,
$$

 where the $f_j$ are analytic polynomials and positivity is imposed. Indeed the moments against $\zeta^k w^l$ vanish for $k\ge1,\ l\ge0$. Reality supplies the conjugate coefficients.

The smoothing scale can depend on $F$ and $K$. A common degree bound is not used.

<a id="subsection-projection-duality-and-the-sharp-power-an-order-of-finite-problems"></a>

### (iii) An order of finite problems

For $d\ge1$ restrict $F$ to polynomials of degree at most $d$ in each variable satisfying the original bounds. Restrict $\nu\in\mathcal P_N$ to trigonometric polynomial densities of degrees at most $d$ in each coordinate, bounded below by $1/d$. Further restrict $G$ in $b_K$ to polynomials of bidegree at most $(L,L)$. Call the maximum of the resulting minima $b_{d,L}(N,K)$.

**Exact formula.** $\displaystyle B_{N,K}=\sup_{d\ge1}\ \lim_{L\to\infty}                          b_{d,L}(N,K).$

Each inner minimization is a finite quadratic problem with a quadratic norm constraint. The outer maximum over the data need not be convex.

**Proof.** For fixed $d,L$ the data form a compact coefficient set. Fourier coefficients are bounded by the mass for the densities and by the norm bound for the rows. The lower density bound controls all feasible column coefficients. The minimum depends continuously on the data. For the lower limit take convergent minimizing subsequences. For the upper limit rescale one feasible column by factors tending to one to meet nearby budgets. As $L$ increases, the minima decrease to $b_K(F,\nu)$ by polynomial approximation. On the compact data set their maxima decrease to the supremum of that limit, by nesting the closed superlevel sets.

[§2.8(ii)](#subsection-projection-duality-and-the-sharp-power-positive-polynomial-densities-suffice) treats the measures. For the rows, a nonconstant $F$ has norm strictly below one on each compact subbidisk by the maximum principle. Dilate, then scale up by a factor arbitrarily close to one to obtain strict margins on both bounds. Approximate by polynomials within the margins. Constant rows already qualify. Finally

$$
|b_K(F,\nu)-b_K(F',\nu)|\le K{\left\|F-F'\right\|_{\infty}} .
$$

 Taking the increasing union in $d$ proves the formula. $\square$

The budget $K$ must be common to all $d$ in a proof that $B_z=0$.

<a id="subsection-projection-duality-and-the-sharp-power-sharp-control-of-the-second-coefficient"></a>

### (iv) Sharp control of the second coefficient

<a id="theorem-sharp-control-of-the-second-coefficient"></a>

#### Theorem 2.8.2.

 Set $s=S_z$ and $L(D,n)=1+\log(1+D/(n+1))$. For each $\varepsilon>0$, all integers $D>n\ge0$ and every admissible algebra row there are algebra coefficients satisfying

<a id="equation-projection-duality-and-the-sharp-power-estimate-sharp-control-of-the-second-coefficient"></a>

$$
\boxed{\begin{gathered}
 FG+z^DH=z^n,\qquad {\left\|H\right\|_{\infty}}\le s+\varepsilon,\\
 {\left\|G\right\|_{\infty}}\le C_{\delta,m,\varepsilon}L(D,n)^\gamma .
 \end{gathered}}
\tag{2.8.3}
$$

 Here $0<\gamma<1$ is the exponent in [(7.6.18)](right-sides-and-the-small-exponent-limit.md#equation-resolvent-averages-and-power-estimates-the-estimates-that-propagate-to) for the coordinate $p=z$. The proof uses that estimate and the averaging device of [§38.2(xiv)](power-tests-and-norming-laws.md#subsection-powers-and-projections-an-analytic-factor-with-a-prescribed-order).

**Input.** For any integer $j\ge1$, [(7.6.18)](right-sides-and-the-small-exponent-limit.md#equation-resolvent-averages-and-power-estimates-the-estimates-that-propagate-to) with exponent $D+j$ gives

$$
FA+z^{D+j}B=z^n,\qquad
 {\left\|A\right\|_{\infty}}\le C_\delta L(D+j,n)^\gamma,\qquad
 {\left\|B\right\|_{\infty}}\le C_\delta .
$$

 The full row gap suffices. To use algebra columns, dilate a bounded holomorphic solution. At fixed $D,n,j,F$ the equation error tends uniformly to zero by continuity of $F$, boundedness of the coefficients and convergence of the monomials. Correct the error by a fixed algebra inverse of $F$, absorbing one unit into the constant. No bound on that individual inverse is needed.

**Moving the zero.** Choose $\tau,\eta>0$, $d=D-n$, $r=\exp(-\tau/d)$. For $a=r\xi,\ \xi\in{\mathbb T}$, choose $W_a$ with

$$
c_a=1-FW_a\in(z-a){\mathcal A},\qquad
 {\left\|c_a\right\|_{\infty}}\le s+\eta,\qquad {\left\|W_a\right\|_{\infty}}\le K_\eta .
$$

 The definition of $s$ and disk automorphisms give these estimates with $\eta/2$ first. [§2.8(v)](#subsection-projection-duality-and-the-sharp-power-a-factor-of-prescribed-order) explains how to ensure continuity with the stated slack.

<a id="subsection-projection-duality-and-the-sharp-power-a-factor-of-prescribed-order"></a>

### (v) A factor of prescribed order

Near a fixed $a_0$, divide $W_{a_0}(z,w)$ by $(FW_{a_0})(a,w)$, uniformly close to one. The new residual vanishes at $z=a$. Shrink the neighborhood so the residual bound is $s+\eta$ and the budget at most twice the original one. A finite partition of unity on $r{\mathbb T}$ gives continuous choices, still denoted $W_a$, with a common budget $K_\eta$ independent of $r,F$.

For $|z|=1$ use $P_a(z)=(1-r^2)/|z-a|^2$ and normalized arc measure in $\xi$. Set

$$
\begin{aligned}
 T&=\int_{\mathbb T} (z/a)^d P_a(z)c_a\,dm(\xi),\\
 V_j&=\int_{\mathbb T} (z^{d+j}/a^d-a^j)P_a(z)W_a\,dm(\xi).
\end{aligned}
$$

 Use the identity on the circle

$$
P_a(z)=\frac{(1-r^2)z}{(z-a)(1-\bar a z)} .
$$

 The factor $z-a$ cancels in each integrand. The quotients depend continuously on $a$ in the algebra norm, as is seen on ${\mathbb T^2}$ since $r<1$. Hence $T\in z^{d+1}{\mathcal A},\ V_j\in\mathcal A^m$. The Poisson integrals of $1$ and $(z/a)^d$ both equal one. Consequently

<a id="equation-projection-duality-and-the-sharp-power-estimate-a-factor-of-prescribed-order"></a>

$$
\begin{gathered}
  {\left\|T\right\|_{\infty}}\le e^\tau(s+\eta),\qquad
  {\left\|V_j\right\|_{\infty}}\le(e^\tau+1)K_\eta,\\
  z^j(1-T)=FV_j+E_j,\qquad
  {\left\|E_j\right\|_{\infty}}\le(1+s+\eta)e^{-\tau j/d}.
 \end{gathered}
\tag{2.8.4}
$$

 Indeed on ${\mathbb T^2}$ the difference $E_j$ is the average of $a^j P_a(z)(1-c_a)$. The left side minus $FV_j$ already defines an algebra element. Its boundary estimate therefore holds on the bidisk.

The Poisson weight occurs on the boundary. Cancellation gives the analytic extension.

<a id="subsection-projection-duality-and-the-sharp-power-combining-the-two-estimates"></a>

### (vi) Combining the two estimates

Multiply the power estimate in [§2.8(iv)](#subsection-projection-duality-and-the-sharp-power-sharp-control-of-the-second-coefficient) by $1-T$, use [(2.8.4)](#equation-projection-duality-and-the-sharp-power-estimate-a-factor-of-prescribed-order), and add $z^nT$. Since $D=n+d$, this gives

<a id="equation-projection-duality-and-the-sharp-power-estimate-combining-the-two-estimates"></a>

$$
\begin{aligned}
 z^n={}&F\big[A(1-T)+z^D B V_j\big]\\
       &+z^D\big[T/z^d+B E_j\big].
 \end{aligned}
\tag{2.8.5}
$$

 In particular there is no division of an approximation error by $z^j$. The only division uses the exact order of $T$, and ${\left\|T/z^d\right\|_{\infty}}={\left\|T\right\|_{\infty}}$ by the boundary norm. The second bracket has norm at most

$$
e^\tau(s+\eta)+C_\delta(1+s+\eta)e^{-\tau j/d}.
$$

 Choose $\tau,\eta$ so the first term is below $s+\varepsilon/2$, then choose $j=\lceil Ld\rceil$ with $L\ge1$ sufficiently large for the second term to be at most $\varepsilon/2$. Since $D+j\le(L+2)D$, the bound on $A$ grows at most by a factor depending on $L,\gamma$. Use the bound on $V_j$ in [(2.8.4)](#equation-projection-duality-and-the-sharp-power-estimate-a-factor-of-prescribed-order) to finish [(2.8.3)](#equation-projection-duality-and-the-sharp-power-estimate-sharp-control-of-the-second-coefficient). $\square$

<a id="corollary-invariance-of-the-limiting-costs-under-fixed-powers"></a>

#### Corollary 2.8.3. Invariance of the limiting costs under fixed powers

 Taking $n=0,D=N$ gives $S_{z^N}\le S_z$. Divisibility gives the reverse inequality. Therefore

$$
S_{z^N}=S_z,\qquad B_N=B_z .
$$

 The second assertion follows by [(2.8.2)](#equation-projection-duality-and-the-sharp-power-estimate-2) under failure and directly under a uniform bound.

If $s>1$, [(2.6.15)](#equation-conditional-variance-and-the-half-radius-threshold-when-two-bounds-are-close) now applies starting at $B=z$ and $D=z^N$ in its notation. For its extremal residuals $R_j$, take comparison residuals $T_{j,N}\in z^N{\mathcal A}$ of norm at most $s+\varepsilon$ from [(2.8.3)](#equation-projection-duality-and-the-sharp-power-estimate-sharp-control-of-the-second-coefficient), at a common budget for fixed $N,\varepsilon$. Then

$$
\limsup_j\left\|R_j-T_{j,N}\right\|_{L^2(\sigma_j)}^2
                       \le (s+\varepsilon)^2-s^2 .
$$

<a id="subsection-projection-duality-and-the-sharp-power-two-limits-that-can-differ"></a>

### (vii) Two limits that can differ

<a id="proposition-noncommuting-limits-in-the-power-and-the-budget"></a>

#### Proposition 2.8.4. Noncommuting limits in the power and the budget (conditional)

 Assume the uniform corona bound fails and put $s=S_z$. For every finite $K>0$ one has

<a id="equation-projection-duality-and-the-sharp-power-estimate-two-limits-that-can-differ"></a>

$$
\sup_{N\ge1}B_{N,K}=1 .
\tag{2.8.6}
$$

 Indeed first allow every probability. Choose a nearly singular unit vector $x$ for $F,\sigma$ in the projection test and put $d\nu=|x|^2d\sigma$. For any admissible $G$ of $L^2(\nu)$ norm at most $K$,

$$
\left|\int FG{\,d}\nu\right|
        =|\langle M_F(xG),x\rangle|\le K{\left\|M_F^*x\right\|}.
$$

 The residual norm is at least $1-K{\left\|M_F^*x\right\|}$. Such adjoint norms can be arbitrarily small by [§2.7](#section-constant-disk-limits). The zero column gives the reverse bound. By [§2.8(ii)](#subsection-projection-duality-and-the-sharp-power-positive-polynomial-densities-suffice) positive polynomial densities suffice, and each belongs to $\mathcal P_N$ once $N$ exceeds its first-coordinate degree. This proves [(2.8.6)](#equation-projection-duality-and-the-sharp-power-estimate-two-limits-that-can-differ).

**Under failure.** The preceding results give

$$
\sup_N\lim_{K\to\infty}B_{N,K}=\sqrt{1-s^{-2}}<1,\qquad
 \lim_{K\to\infty}\sup_N B_{N,K}=1 .
$$

 Under $s\le1$ the first value is zero and the second is one.

**An intermediate scale.** Write $L_N=1+\log(1+N)$. In fact

$$
\lim_{K\to\infty}\sup_N B_{N,K L_N^\gamma}=B_z .
$$

 For the upper estimate use [(2.8.3)](#equation-projection-duality-and-the-sharp-power-estimate-sharp-control-of-the-second-coefficient) with $n=0,D=N$ and divide its $G$ by $(s+\varepsilon)^2$. Since $\int z^NH{\,d}\nu=0$ for $\nu\in\mathcal P_N$, expansion of the squared residual gives at most $1-(s+\varepsilon)^{-2}$. Let $\varepsilon\downarrow0$ after taking the budget limit. The term $N=1$ proves the reverse bound. $\square$

<a id="section-transfer-of-powers-and-the-cost-of-delayed-division"></a>

## 2.9. Transfer of powers and the cost of delayed division

The penalty measure gives another proof of the identity for the first power. The rest of the section asks for simultaneous information on a family of powers. The extremal tails in [Proposition 2.9.3](#proposition-relative-changes-of-the-extremal-tail-across-arbitrary-moving-bands) require $S_z>1$. The two-shift calculation in [Proposition 2.9.5](#proposition-simultaneous-extremality-for-the-two-coordinates) also requires saturation for the product. The finite covering in [Lemma 2.9.6](#lemma-transferring-a-product-slice-to-a-point-by-a-finite) leads instead to measures representing one point. For delayed division on root graphs in one orientation see [Proposition 9.6.8](curves-graphs-and-singular-inner-functions.md#proposition-a-sharp-coefficient-for-delayed-division-on-moving-root-graphs).

<a id="proposition-the-quadratic-identity-by-the-extremal-residual"></a>

### Proposition 2.9.1. The quadratic identity by the extremal residual (conditional)

Here is a second proof of [(2.8.2)](#equation-projection-duality-and-the-sharp-power-estimate-2) for the first power, using the penalty measure. Use the notation of [§2.6(xi)](#subsection-conditional-variance-and-the-half-radius-keeping-all-analytic-variations) and [§2.6(xii)](#subsection-conditional-variance-and-the-half-radius-recovering-the-restricted-measure), and put $s=S_z$. Define the unrestricted quadratic approximation cost

$$
B_z=\lim_{K\to\infty}
\sup_{F\ {\rm admissible},\ \nu\in\mathcal P_z}
\inf_{\substack{G\in A^m\\\|G\|_{L^2(\nu)}\le K}}
\|1-FG\|_{L^2(\nu)}.
$$

There is no slice constraint here, and the column budget is measured only in $L^2(\nu)$.

Under failure of the uniform corona bound, one has

$$
\boxed{B_z^2=1-\frac1{S_z^2}.}
$$

For the upper bound, take a residual $R=1-FH\in zA$ of norm at most $s+\varepsilon$. Since $\int R\,d\nu=0$, testing $G=H/s^2$ and letting $\varepsilon\downarrow0$ gives the result.

For the lower bound when $s>1$, use the penalty construction in [§2.6(xi)](#subsection-conditional-variance-and-the-half-radius-keeping-all-analytic-variations). The estimate [(2.6.14)](#equation-conditional-variance-and-the-half-radius-threshold-keeping-all-analytic-variations-2), with $D=R_jG$, actually yields

$$
\left|\int F_jG\,d\sigma_j\right|
\le o(1)\|G\|_{L^2(\sigma_j)}.
$$

Here the replacement of $|R_j|^2$ by $s^2$ is justified by its $L^2$ convergence and Cauchy–Schwarz.

Write $u_j=1-P_{z\mathcal L_j}1$, $r_j=\|u_j\|_2$, and $\nu_j=|u_j|^2\sigma_j/r_j^2$. Then

$$
r_j^2\longrightarrow1-s^{-2}.
$$

For every column of fixed $L^2(\nu_j)$ budget,

$$
r_j\|1-F_jG\|_{L^2(\nu_j)}
\ge\left|\int u_j(1-F_jG)\,d\sigma_j\right|
=r_j^2-o(1).
$$

This proves the reverse bound.

<a id="part-the-quadratic-identity-by-the-extremal-uniformity-over-the-measures"></a>

#### (i) Uniformity over the measures

The endpoint $S_z\le1$ is therefore equivalent to the following assertion.

For every $\varepsilon>0$, there exists $C_{\delta,m,\varepsilon}<\infty$ such that, for every admissible row $F$ and every $\nu\in\mathcal P_z$, some analytic column $G$ satisfies

$$
\|G\|_{L^2(\nu)}\le C_{\delta,m,\varepsilon},
\qquad
\|1-FG\|_{L^2(\nu)}<\varepsilon.
$$

Only the quadratic budget enters. No interpolation along the slice is imposed.

The remaining difficulty is uniformity over all restricted measures. Even after establishing this lemma, one must still exclude $S_z=1$ under failure to obtain the full theorem, as explained in [§2.6(xix)](#subsection-conditional-variance-and-the-half-radius-three-thresholds).

<a id="proposition-collective-power-transfer-and-record-increases"></a>

### Proposition 2.9.2. Collective power transfer and record increases

Use $A=A(\mathbb D^2)$, $F\in A^{1\times m}$ with $\delta\le |F|\le1$. The length and gap are fixed. Use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with $s=S_z=S_w$, and write $T_{n,m'}=M_{z^nw^{m'}}^*$. Individual tests are $\mathcal H_\sigma=\overline{A}^{L^2(\sigma)}$ for positive finite $\sigma$ on the torus. No control on its density or marginal is needed in [Proposition 2.9.2(i)](#part-collective-power-transfer-and-record-increases-a-simultaneous-inequality) and [Proposition 2.9.2(ii)](#part-collective-power-transfer-and-record-increases-selecting-a-test-for-moving-thresholds).

<a id="part-collective-power-transfer-and-record-increases-a-simultaneous-inequality"></a>

#### (i) A simultaneous inequality

Let $a_i=z^{n_i}w^{m_i}b_i$ be a finite list, $n_i,m_i\ge0$, $b_i\in A,\ \sum_i|a_i|^2\le1$ on the torus. Put $Y_i=M_{a_i}^*x$. For fixed integers $k\ge1,\ \epsilon>0,\ S=\max(1,s+\epsilon)$,

<a id="equation-collective-power-transfer-and-record-increases-a-simultaneous-inequality"></a>

$$
\left(\sum_i\|Y_i\|^2\right)^{1/2}
 \le S^2\left(\sum_i\|T_{k n_i,k m_i}Y_i\|^2\right)^{1/2}
                    +C_{k,\epsilon}\|M_F^*x\| .
\tag{2.9.1}
$$

 For just one positive index per term one can use $S$ in place of $S^2$, and if all indices in that coordinate are positive then $s+\epsilon$ works. The constants also depend on the corona parameters, never on the number of terms, the powers, or the test.

Indeed for each $i$ write

$$
z^{n_i}=F G_i+z^{(1+k)n_i}H_i,\qquad
 w^{m_i}=F J_i+w^{(1+k)m_i}L_i
$$

 by [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), using $G_i=0,H_i=1$ or the analogous convention at zero. Here $\|G_i\|,\|J_i\|\le C_{k,\epsilon}'$ in supremum norm, and $|H_i|,|L_i|\le S$. Then

$$
a_i=F B_i+ a_i z^{k n_i}w^{k m_i} H_i L_i,\qquad
 B_i=b_i(w^{m_i}G_i+z^{(1+k)n_i}H_i J_i).
$$

 On the torus $\sum_i|B_i|^2\le (1+S)^2(C_{k,\epsilon}')^2$. Thus $(M_{B_i}^*M_F^*x)_i$ has the requisite direct sum bound, by testing against a column and using pointwise Cauchy–Schwarz. This proves [(2.9.1)](#equation-collective-power-transfer-and-record-increases-a-simultaneous-inequality). Also $\sum_i\|M_F^*Y_i\|^2\le\|M_F^*x\|^2$ by commutation.

In particular if $\|x\|\le1,\ \|M_F^*x\|\to0$ and $s\le1$, then

<a id="equation-collective-power-transfer-and-record-increases-a-simultaneous-inequality-2"></a>

$$
\sum_i \|(I-M_{z^{k n_i}w^{k m_i}}T_{k n_i,k m_i})Y_i\|^2
                         \longrightarrow0 .
\tag{2.9.2}
$$

 Use the isometry of multiplication by monomials and take the sequence limit before $\epsilon\downarrow0$. These estimates also hold with different bounded ratios $k_i$ in each slot, by the monotonicity of the backward shift norm.

<a id="part-collective-power-transfer-and-record-increases-selecting-a-test-for-moving-thresholds"></a>

#### (ii) Selecting a test for moving thresholds

Suppose unit $x$ are singular, that is, $\|M_F^*x\|\to0$, with arrays varying freely along the sequence. For any fixed $0<\tau<1$ and $k\ge1$, one can pass to a subsequence and find unit singular $y$ and moving nonnegative integers $n,m'$ for which

<a id="equation-collective-power-transfer-and-record-increases-selecting-a-test-for-moving-thresholds"></a>

$$
\begin{aligned}
 \sum_{i:\ n_i>n\ \text{or}\ m_i>m'}\|M_{a_i}^*y\|^2&\le\tau,\\
           \|T_{kn,km'}y\|&\ge\frac{1}{2\max(1,s)^2}.
 \end{aligned}
\tag{2.9.3}
$$

 Here the choice of test can depend on the thresholds sought. They are the two coordinate maxima in a word of bounded length selected below. The empty word has maxima zero.

Form the finite tree of words in which each successive index increases at least one of the previous coordinate maxima. At a word $v$ use the vector $x_v=M_{a_v}^*x$, where $a_v$ is the product of the listed functions. At depth $d$, let $A_d=\sum_{|v|=d}\|x_v\|^2$. Then $A_0=1$ and

<a id="equation-collective-power-transfer-and-record-increases-selecting-a-test-for-moving-thresholds-2"></a>

$$
A_d\le\sup_{\mathbb T^2}\sum_{|v|=d}|a_v|^2
                 \le 2^d/\lfloor d/2\rfloor! .
\tag{2.9.4}
$$

 For a specified assignment of each step to an increasing coordinate, the indices at its positions assigned to the more frequent coordinate are strictly increasing in that coordinate. In the unrestricted product sum the proportion meeting that ordering is at most the reciprocal factorial of the number of those positions, by permutation symmetry. Ties only decrease this bound. Sum over assignments.

Stop a word if its total child mass is at most $\tau\|x_v\|^2$. Writing $B_d$ for the mass of stopped words at depth $d$ in the full tree, $A_{d+1}\ge\tau(A_d-B_d)$. Choose a fixed $D$ with $2^D/\lfloor D/2\rfloor!<\tau^D/2$. Then $\sum_{d<D} B_d/\tau^d\ge1/2$. The mass of stopped words at depths below $D$ is bounded below by a positive constant depending only on $\tau$. On a subsequence one depth supplies such mass. At that depth discard the words for which $\|M_F^*x_v\|>\sqrt{\|M_F^*x\|}\|x_v\|$. Their mass is at most $\|M_F^*x\|$ by adjoint commutation and contractivity of the product array. In the zero-error case there are none.

Apply [(2.9.1)](#equation-collective-power-transfer-and-record-increases-a-simultaneous-inequality) to the remaining stopped words with $n_v,m_v$ their two coordinate maxima. Indeed $a_v$ is divisible by the product of these powers even when the two maxima are at different positions. By taking $\epsilon$ sufficiently small, the lower bound for total mass ensures that some nonzero $x_v$ has the second inequality in [(2.9.3)](#equation-collective-power-transfer-and-record-increases-selecting-a-test-for-moving-thresholds) upon normalization. The first is the stop condition. This proves [(2.9.3)](#equation-collective-power-transfer-and-record-increases-selecting-a-test-for-moving-thresholds).

By a diagonal choice one can achieve a first bound $o(1)$ and the second bound simultaneously for every fixed $k$ along a subsequence. If $s\le1$ the second bound can then be replaced by convergence to one, by [(2.9.2)](#equation-collective-power-transfer-and-record-increases-a-simultaneous-inequality-2) and the same mass argument. None of this compares the new tests with the original $x$ in norm.

<a id="part-collective-power-transfer-and-record-increases-a-conditional-consequence-for-rectangular-bands"></a>

#### (iii) A conditional consequence for rectangular bands

Assume $s\le1$, individual regularity of the measures as in [Proposition 36.1.1](normal-actions-at-the-slice-threshold.md#proposition-frequency-projections-on-approximate-null-vectors), and use $\mathcal K,\pi$ as in [Proposition 36.1.2](normal-actions-at-the-slice-threshold.md#proposition-scalar-localization-on-the-limiting-null-space). Suppose $a_i$ have the support and norm assumptions of [Proposition 2.9.2(i)](#part-collective-power-transfer-and-record-increases-a-simultaneous-inequality) and are polynomials of bidegrees at most $(C n_i,C m_i)$. If $n_i=0$ require independence of $z$, and likewise for $m_i=0$. Let $d_i$ be another polynomial array with the same **upper** degree bounds and $\sum_i|d_i|^2\le1$. Then

<a id="equation-collective-power-transfer-and-record-increases-a-conditional-consequence-for-rectangular-bands"></a>

$$
\pi\left(\sum_i a_i d_i\right)
        \ \text{belongs to the center of }C^*(\pi(g):g\in\ell^\infty A).
\tag{2.9.5}
$$

 Array lengths and degree pairs can vary without bound.

Work in the collective singular space $\mathcal K'$ on the direct sums. Let $\mathcal L$ be its intersection with the ranges of all diagonal tail projections at $(k n_i,k m_i)$ for fixed $k\ge1$. Here the ranges are in the ultraproduct. On this space the diagonal backward shifts by $(k n_i,k m_i)$ act unitarily with inverses the corresponding multiplications, and both commute with all repeated scalar actions. Indeed the one-coordinate results [(36.1.12)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail)–[(36.1.14)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail-3) apply collectively, by the squared-error argument in [Proposition 36.1.2(iv)](normal-actions-at-the-slice-threshold.md#part-scalar-localization-on-the-limiting-null-a-one-coordinate-degree-bound-on-a-moving-tail) of Scalar localization. The corresponding one-coordinate projections commute on $\mathcal K'$. The intersection of the one-coordinate tails equals the joint tail on this space. To see the latter assertion, a vector in both one-coordinate tails can be shifted back by the first power while staying in the second tail by [(36.1.14)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail-3), and recovered by the forward shift. These arguments include zero powers.

The contraction $\Pi_a:x\mapsto(M_{a_i}^*x)_i$ maps $\mathcal K$ to $\mathcal L$ by [(2.9.2)](#equation-collective-power-transfer-and-record-increases-a-simultaneous-inequality-2) and intertwines the scalar actions. Choose a fixed integer $l>C+1$, set $Z_i=z^{l n_i} w^{l m_i}$, and write $\widehat f_i=Z_i\bar f_i$ on the torus for either list $f=a,d$. These are analytic polynomials. For $y\in\mathcal L$ the adjoint is

$$
\Pi_a^* y=\sum_i a_i y_i
                    =\sum_i M_{\widehat a_i}^* M_{Z_i} y_i.
$$

 Indeed the latter expression lies in $\mathcal K$ and intertwines the repeated scalar actions in reverse. The diagonal shift preserves $\mathcal L$, and the sum of adjoints is contractive by the array norm and preserves singularity by commutation. This verifies the adjoint assertion without dropping a needed orthogonal projection. Thus $\Pi_a$ and its adjoint intertwine both the scalar actions and their adjoints. The same holds for $\Pi_{\widehat d}$, which meets the hypotheses for $a$ with constant $l$. Finally, for $y\in\mathcal L$,

$$
\sum_i M_{d_i}^* y_i
                 =\Pi_{\widehat d}^*\operatorname{diag}(M_{Z_i}^*)y .
$$

 On the full range of the diagonal multiplication by $Z_i$ this is the identity $\bar d_i Z_i=\widehat d_i$ in each component. The errors on the orthogonal complement tend to zero in direct sum norm before the bounded summations. Applying to $y=\Pi_a x$ establishes [(2.9.5)](#equation-collective-power-transfer-and-record-increases-a-conditional-consequence-for-rectangular-bands), since the product belongs to the generated algebra and commutes with it.

Even when the array is long, [(2.9.2)](#equation-collective-power-transfer-and-record-increases-a-simultaneous-inequality-2) controls the entire discarded mass. The argument has not produced such a bounded array decomposition of an arbitrary bidisk row. Centrality by itself also does not give the pointwise bidisk lower bound for an arbitrary polynomial array.

<a id="proposition-relative-changes-of-the-extremal-tail-across-arbitrary-moving-bands"></a>

### Proposition 2.9.3. Relative changes of the extremal tail across arbitrary moving bands (conditional)

This concerns the case $s=S_z>1$. The sharp distinction with $s=1$ matters. Use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible)–[(11.1.15)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-quantitative-reverse-inequality-2) and [(24.1.3)](ordered-paths-and-singular-tests.md#equation-uniform-division-along-chains-of-powers-moving-powers-in-a-single-quotient).

Let $r=1/s,\ d^2=1-r^2$, and take any extremal sequence of unit vectors with $M_F^*x\to0$ and $\|M_z^*x\|\to r$. The parent bidisk row has fixed length and lower gap. Work on the singular space $\mathcal K$ of the Hilbert ultraproduct. It is invariant for all bounded sequences of scalar multiplier adjoints, whose action factors conjugate-linearly through the quotient in [(24.1.3)](ordered-paths-and-singular-tests.md#equation-uniform-division-along-chains-of-powers-moving-powers-in-a-single-quotient). Write $T=T_1$ and $T_N$ for the restrictions of the adjoints of $z,z^{N_j}$. An index $N$ may be any sequence of positive integers. The adjoint of $T$ as an operator on $\mathcal K$ need not be the ambient forward shift. Use the ambient orthogonal projection $W=I-M_z M_z^*$ when referring to the first slot.

For each moving $N$ let $L_N=\ker T_N$, let $P_N^0$ be the **orthogonal** projection of $\mathcal K$ onto $L_N$, and let $E_N$ be the image of the **algebraic** idempotent $e_N$ of [(24.1.3)](ordered-paths-and-singular-tests.md#equation-uniform-division-along-chains-of-powers-moving-powers-in-a-single-quotient). We have

<a id="equation-relative-changes-of-the-extremal-tail-across"></a>

$$
\ker E_N=L_N,\qquad
 \|E_N y\|\le s\|T_N y\|,\qquad
 L_N=L_M,\ E_N=E_M\quad (C^{-1}N\le M\le CN).
\tag{2.9.6}
$$

 Indeed $E_N T_N=T_N$, and $E_N$ is a multiplier of norm at most $s$ times $T_N$, taking the infimum over the slack in [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible). All equalities in this argument concerning moving indices are statements in the ultraproduct. The constants $C$ here and below are arbitrary finite constants, fixed before passage to the limit.

Set

$$
a_N=\|(I-P_N^0)x\|^2,\qquad q_N=\|T_N x\|^2,\qquad t_N=q_N/r^2.
$$

 Both $a_N$ and $t_N$ are nonincreasing in $N$. Then

<a id="equation-relative-changes-of-the-extremal-tail-across-2"></a>

$$
\boxed{\quad
 a_N+\|(E_N-I+P_N^0)x\|^2\ \le\ t_N\
                 \le\ \frac{a_N}{r^2+d^2 a_N}.\quad}
\tag{2.9.7}
$$

 The lower bound follows from [(2.9.6)](#equation-relative-changes-of-the-extremal-tail-across) and Pythagoras. To prove the upper bound put $l=P_N^0x,\ a=a_N$. The positive operator $T^*T-r^2 I$ on $\mathcal K$ vanishes on $x$, by extremality, as in [(11.1.14)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-quantitative-reverse-inequality). Therefore

$$
\langle Tx,Tl\rangle=r^2(1-a),\quad
 \langle Wx,Wl\rangle=d^2(1-a),\quad \|Wx\|=d .
$$

 It follows that $\|Tl\|^2\le(1-a)-d^2(1-a)^2$. In the ambient space $Tl$ is orthogonal to the range of the forward shift by $N-1$, since its adjoint sends $Tl$ to $T_Nl=0$. The squared norm of the projection of $Tx$ onto this range is $q_N$. Consequently

$$
r^4(1-a)^2\le(r^2-q_N)(1-a)(r^2+d^2 a).
$$

 This gives [(2.9.7)](#equation-relative-changes-of-the-extremal-tail-across-2), including $a=1$ by $q_N\le r^2$.

In particular if $N\le M\le CN$, then

<a id="equation-relative-changes-of-the-extremal-tail-across-3"></a>

$$
t_N(1-t_M)\le s^2 t_M(1-t_N),\qquad
          0\le t_N-t_M\le \frac{1-r}{1+r}.
\tag{2.9.8}
$$

 Use the same $a$ for both indices and maximize $a/(r^2+d^2a)-a$, attained at $a=r/(1+r)$. The first inequality says that the odds $t/(1-t)$ change by a factor at most $s^2$, with the displayed polynomial form valid also at 0 and 1. Equivalently, for $b_N=r^2-q_N$,

<a id="equation-relative-changes-of-the-extremal-tail-across-4"></a>

$$
b_M\le \frac{b_N}{r^2+d^2 b_N/r^2}
                   \le s^2 b_N,\qquad q_N\le s^2 q_M .
\tag{2.9.9}
$$

 For the original extremal sequences [(2.9.8)](#equation-relative-changes-of-the-extremal-tail-across-3)–[(2.9.9)](#equation-relative-changes-of-the-extremal-tail-across-4) hold with an additive $o(1)$ uniformly in $N\le M\le CN$ at each fixed $C$, with $t_N=\|(M_z^*)^N x\|^2/r^2$ and $b_N=\|M_z^* x\|^2-\|(M_z^*)^N x\|^2$. This follows by selecting violating sequences of indices and passing to a free ultraproduct. No relative control of that error near zero is asserted.

<a id="part-relative-changes-of-the-extremal-tail-a-bound-over-all-disjoint-bands"></a>

#### (i) A bound over all disjoint bands

For any finite or countable ordered family of disjoint half-open moving bands $[N_i,M_i)$ with comparable endpoints in each band and $N_i\le M_i\le N_{i+1}$, the exact limit inequalities yield

<a id="equation-relative-changes-of-the-extremal-tail-across-a-bound-over-all-disjoint-bands"></a>

$$
\sum_i (t_{N_i}-t_{M_i})^2
   \le \frac{1-r}{1+r}\sum_i(t_{N_i}-t_{M_i})
   \le\frac{1-r}{1+r}.
\tag{2.9.10}
$$

 For actual tests the limsup bound on the sum of squares also holds for an arbitrary number of disjoint bands per test with one fixed comparability bound $C$. Use the uniform bound on the largest drop and the telescoping bound on total variation, rather than summing the individual errors. For example the squared Euclidean masses $\mu_k=\sum_{2^k\le l<2^{k+1}}\|X_l\|^2$ in the Wold model satisfy $\limsup\sum_{k\ge0}\mu_k^2\le r^4(1-r)/(1+r)$.

The argument permits a transition spread over many scales. To see the limitation of [(2.9.7)](#equation-relative-changes-of-the-extremal-tail-across-2)–[(2.9.10)](#equation-relative-changes-of-the-extremal-tail-across-a-bound-over-all-disjoint-bands) alone, use normalized scalar profiles $t_N^{(j)}=(1-\log N/j)_+$. Their values agree in the limit on comparable indices. Taking the limiting $a_N=t_N$ and zero algebraic projection error satisfies the numerical inequalities while the total drop remains one. This example models only the inequalities, with no bidisk realization asserted.

<a id="lemma-ring-products-and-the-angles-of-the-moving-projections"></a>

### Lemma 2.9.4. Ring products and the angles of the moving projections (conditional)

Use [Proposition 2.7.1](#proposition-nearly-singular-vectors), the power estimate [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) and [(24.1.3)](ordered-paths-and-singular-tests.md#equation-uniform-division-along-chains-of-powers-moving-powers-in-a-single-quotient). These deductions assume failure for fixed length $m$ and fixed gap $0<\delta\le |F|\le1$ on the closed bidisk. Put $s=S_z\ge1$. The family coefficient $\mathcal S(\mathscr B)$ is defined in [(2.7.1)](#equation-constant-disk-limits-which-coefficient-is-controlled). At any fixed strict excess over a finite upper bound below, one budget for $G$ works in $FG+BY=1$, uniformly in the row and $B\in\mathscr B$.

<a id="part-ring-products-and-the-angles-of-statement"></a>

#### (i) Statement

Fix a nonconstant finite Blaschke product $b$ with $a=|b(0)|\in(0,1)$, and write

$$
S(b)=\mathcal S(\{b(z^N): N\ge1\}).
$$

 On every Hilbert ultraproduct of tests of [§2.7(ii)](#subsection-constant-disk-limits-nearly-singular-vectors) use the singular subspace $\mathcal K=\ker (M_{F_j}^*)_{\mathcal U}$. For a moving power $N=(N_j)$, let $C$ be the restriction of $(M_{z^{N_j}}^*)_{\mathcal U}$ to $\mathcal K$, and $E$ the image of the algebraic idempotent $e_N$ in [(24.1.3)](ordered-paths-and-singular-tests.md#equation-uniform-division-along-chains-of-powers-moving-powers-in-a-single-quotient) under the multiplier adjoints. Define

$$
\kappa=\sup\|I-E\|
$$

 over these tests and powers. The supremum allows varying probabilities, rows and free ultrafilters. Then

<a id="equation-ring-products-and-the-angles-of-the-statement"></a>

$$
\begin{gathered}
      1\le \kappa\le s,\qquad
      \max(s,1/a)\le S(b)\le s/a,
\end{gathered}
\tag{2.9.11}
$$

<a id="equation-ring-products-and-the-angles-of-the-statement-2"></a>

$$
\begin{gathered}
      \kappa=1\ \Longrightarrow\ S(b)=\max(s,1/a),\\
      s>1:\qquad S(b)=s/a\ \Longleftrightarrow\ \kappa=s .
 \end{gathered}
\tag{2.9.12}
$$

 In particular attaining the upper endpoint for one such product under $s>1$ is equivalent to attaining it for all. There is also a limit uniform in the choice of the fixed product,

<a id="equation-ring-products-and-the-angles-of-the-statement-3"></a>

$$
|a S(b)-\kappa|\le a s .
\tag{2.9.13}
$$

 The word "fixed" precedes the budget quantifier. No uniform budget over all products of arbitrary degree follows.

For $b(t)=(a-t)/(1-at)$, [(2.7.28)](#equation-constant-disk-limits-arbitrarily-many-roots-of-a-level) already gives the answer under $s=1$. The zeros of $b(z^N)$ form a uniformly interpolating family of sets for each fixed $a$. If $b_i^N=a$, the cardinal polynomials

$$
\left(\frac1N\sum_{j=0}^{N-1}(z/b_i)^j\right)^2
$$

 have sum of absolute values at most $a^{-2}$ on the disk, by root orthogonality. Even for these products an upper bound independent of $a$ fails under failure. The interpolation constant in this observation depends on $a$.

<a id="part-ring-products-and-the-angles-of-operator-calculation"></a>

#### (ii) Operator calculation

The restriction to $\mathcal K$ is well defined and factors conjugate-linearly through the quotient [(24.1.3)](ordered-paths-and-singular-tests.md#equation-uniform-division-along-chains-of-powers-moving-powers-in-a-single-quotient), since multiplier adjoints commute componentwise. After a phase and conjugating Taylor coefficients write the operator for $b$ as $B=b(C)$ with $b(0)=a>0$, reusing the letter $b$. This passage is legitimate by uniform polynomial approximation for the fixed product. Formula [(2.7.4)](#equation-constant-disk-limits-nearly-singular-vectors-2) says that $S(b)$ is the supremum of the norms of the inverses of these operators once invertibility has been checked. Indeed every ordinary test has a subsequence realizing its liminf, and every ultraproduct unit vector can be represented by an ordinary subsequence to any prescribed sequence of accuracies for these finitely many norms and the null test.

Set $L=\ker C=\ker E$. By [(24.1.3)](ordered-paths-and-singular-tests.md#equation-uniform-division-along-chains-of-powers-moving-powers-in-a-single-quotient) the range of $C$ is that of $E$, and for every fixed $k\ge1$

<a id="equation-ring-products-and-the-angles-of-the-operator-calculation"></a>

$$
\|E\|\le s,\qquad
     \|C^{-k}E\|\le s .
\tag{2.9.14}
$$

 The inverse is on the range, using [(24.1.3)](ordered-paths-and-singular-tests.md#equation-uniform-division-along-chains-of-powers-moving-powers-in-a-single-quotient) at $kN$, whose idempotent is the same. Relative to $L\oplus L^\perp$ write

$$
E=\begin{pmatrix}0&W\\0&I\end{pmatrix},\qquad
 C=\begin{pmatrix}0&WD\\0&D\end{pmatrix}.
$$

 The range is a graph, and $D$ is an invertible contraction on $L^\perp$. The norm of either nontrivial projection is $(1+\|W\|^2)^{1/2}$, with the zero and identity cases separate. One can attain $E=0$ with $\mathcal K\ne0$ by taking a failing sequence and powers sufficiently large in [(24.1.1)](ordered-paths-and-singular-tests.md#equation-uniform-division-along-chains-of-powers-a-finite-chain-for-one-row) for uniform division of the power. This proves $1\le\kappa\le s$. For $v\in L^\perp$ put

$$
\langle Pv,v\rangle=\lim_{n\to\infty}\|D^n v\|^2 .
$$

 The decreasing limit gives a positive operator and

<a id="equation-ring-products-and-the-angles-of-the-operator-calculation-2"></a>

$$
s^{-2}(I+W^*W)\le P\le I,\qquad D^*P D=P .
\tag{2.9.15}
$$

 Indeed apply [(2.9.14)](#equation-ring-products-and-the-angles-of-the-operator-calculation) to $(0,D^n v)$. Thus $D$ is unitary in the equivalent $P$ norm. Functional calculus on this unitary shows that $A=b(D)$ is invertible and $P$-unitary. The matrix and inverse for $B$ are

$$
B=\begin{pmatrix}aI&W(A-aI)\\0&A\end{pmatrix},\qquad
 B^{-1}=\begin{pmatrix}a^{-1}I&W(Z-a^{-1}I)\\0&Z\end{pmatrix},
                       \qquad Z=A^{-1}.
$$

 In particular the range-supported term $B^{-1}-a^{-1}(I-E)$ has norm at most $s$, by [(2.9.15)](#equation-ring-products-and-the-angles-of-the-operator-calculation-2) applied to $Zv$. This gives [(2.9.13)](#equation-ring-products-and-the-angles-of-the-statement-3).

Since $B$ is a contraction, maximizing over the first coordinate in its squared norm inequality yields

$$
\|W(A-aI)x\|^2\le (1-a^2)(\|x\|^2-\|Ax\|^2).
$$

 At $x=Zv$ this bounds the off-diagonal of $B^{-1}$ by $\sqrt{(1-a^2)(s^2-1)}/a$, since $\|Z\|\le s$. The resulting scalar upper triangular majorant has diagonal $1/a,s$ and singular values $s/a,1$, by trace and determinant of its square modulus. The lower bound $1/a$ uses $E=0$, and $s$ follows from $N=1$ and one zero of $b$, since a disk automorphism has cost $s$ and the remaining factor is a contraction. This proves [(2.9.11)](#equation-ring-products-and-the-angles-of-the-statement). If $\kappa=1$, every $W=0$ and the diagonal formula gives the asserted equality.

<a id="part-ring-products-and-the-angles-of-rigidity-at-the-upper-endpoint"></a>

#### (iii) Rigidity at the upper endpoint

Take $s>1$. Suprema and operator norms used in an equality argument can be attained by passing to one more Hilbert ultraproduct with near-maximizing unit vectors. In doing so keep $L,L^\perp,W,D,P$ as separate spaces and operators with the displayed relations. Only [(2.9.15)](#equation-ring-products-and-the-angles-of-the-operator-calculation-2) and its invariance are required of $P$ in this argument, so there is no interchange of a decreasing limit with an ultralimit. Polynomial approximation for fixed $b$ still applies.

Suppose $S(b)=s/a$. In the scalar triangular majorant both coordinates of a maximizing input vector of lengths are positive, since the off-diagonal is positive. Equality therefore supplies a unit $v\in L^\perp$ with

$$
\|Zv\|=s,\qquad
 \|W(Z-a^{-1}I)v\|=\sqrt{(1-a^2)(s^2-1)}/a.
$$

 Write $x=Zv$. Equality in [(2.9.15)](#equation-ring-products-and-the-angles-of-the-operator-calculation-2) and $P$-unitarity give $Pv=v,\ Px=s^{-2}x,\ Wx=0$. Hence $x\perp v$ and $\|Wv\|=\sqrt{(1-a^2)(s^2-1)}$.

On vectors $u$ with $Pu=u$, the contraction $A$ preserves norms and stays in this subspace, by $A^*P A=P$. Also $W(A-aI)u=0$. The vectors $A^j v,\ j\ge0$, are orthonormal. In fact for $j\ge1$

$$
\langle v,A^j v\rangle
   =\langle Ax,A A^{j-1}v\rangle
   =\langle x,A^{j-1}v\rangle=0
$$

 by equality for $A^{j-1}v$ in the contraction and the distinct $P$ eigenvalues. Thus

$$
v_0=\sqrt{1-a^2}\sum_{j\ge0}a^j A^j v,\qquad
 \|v_0\|=1,\qquad Wv_0=(1-a^2)^{-1/2}Wv .
$$

 It follows that $\kappa=s$.

Conversely suppose $\kappa=s$ and take a unit $v$ with $\|Wv\|=\sqrt{s^2-1}$. Put $l=Wv/\sqrt{s^2-1}$ and $y=(Wv,v)$. Identify $v,l$ with their copies in the full space. We have $\|y\|=s$. For every $n\ge1$,

$$
\|C^n y\|=\|C^n v\|=1,\qquad
   \|C^{-n}y\|=s .
$$

 For the first equality of norms use [(2.9.14)](#equation-ring-products-and-the-angles-of-the-operator-calculation) on $C^n v$, and for the second on $v$, with contractivity in both cases. Negative powers here act on the range of $E$. Every $C^j y,\ j\ne0$, is norm-preserved by $C$ and therefore orthogonal to $L$. Also $C$ restricted to the range has minimum modulus at least $1/s$, attained at $y$. Pairing the two equality identities gives for $j\ne0$

$$
s^{-2}\langle y,C^j y\rangle
     =\langle Cy,C^{j+1}y\rangle=\langle y,C^j y\rangle.
$$

 All distinct orbit vectors are orthogonal by shifting the indices together until one is zero, since at least one of two distinct indices is a norm-preserved step.

In $L^\perp$ take $e_0=v,\ e_j=C^j y$ for $j>0$, $e_j=s^{-1}C^j y$ for $j<0$. This orthonormal family is invariant in both directions for $D,D^{-1}$. On it $D e_j=e_{j+1}$ except $D e_{-1}=s^{-1}e_0$. Here $We_j=0$ except $We_0=\sqrt{s^2-1}\,l$. Identifying $e_j$ with the Fourier basis, $D$ is $J M_t J^{-1}$ with $J$ diagonal equal to $s$ at negative indices and $1$ elsewhere. The inverse $Z$ on this span is $J M_{\bar b}J^{-1}$, by the unitary calculus or uniform Laurent approximation on the circle. Use the unit vector

$$
f=(1-a b)/\sqrt{1-a^2} .
$$

 It is analytic with constant term $\sqrt{1-a^2}$, and $\bar b f$ has only strictly negative frequencies. Consequently $\|Zf\|=s,\ WZf=0$, and $Wf$ has norm $\sqrt{(s^2-1)(1-a^2)}$ in direction $l$. The two inputs $l,f$ with a choice of sign realize the triangular majorant. This proves [(2.9.12)](#equation-ring-products-and-the-angles-of-the-statement-2).

The calculation supplies no reason for $\kappa$ to attain either endpoint when $s>1$. A unilateral or bilateral model by itself does not produce a failing bidisk row.

<a id="proposition-simultaneous-extremality-for-the-two-coordinates"></a>

### Proposition 2.9.5. Simultaneous extremality for the two coordinates (conditional)

Conditional endpoint analysis. Keep the fixed parent gap and length and all conventions of [Proposition 38.8.1](power-tests-and-norming-laws.md#proposition-an-extremal-evaluation-formula-with-moving-laurent-bandwidth). Write $U=M_z,\ V=M_w,\ T=U^*,\ S=V^*$, and assume $s=S_z>1,\ r=s^{-1},\ d^2=1-r^2$. Every unit singular sequence $\|M_F^*x\|\to0$ satisfies $\liminf\|TSx\|\ge r^2$, by the one-coordinate estimate twice. Here assume the additional equality

<a id="equation-simultaneous-extremality-for-the-two-coordinates"></a>

$$
\|TSx\|\longrightarrow r^2.
\tag{2.9.16}
$$

 Existence of such sequences is **not** deduced from $s>1$. In the coefficient formulation of [§2.7(ii)](#subsection-constant-disk-limits-nearly-singular-vectors), [(2.9.16)](#equation-simultaneous-extremality-for-the-two-coordinates) can occur exactly when the coefficient for $zw$ is $s^2$.

<a id="part-simultaneous-extremality-for-the-two-coordinates-the-orbit"></a>

#### (i) The orbit

In the singular space $\mathcal K$ of any Hilbert ultraproduct, the restrictions of $T,S$ commute and are invertible with inverse powers bounded by $s$ for every fixed positive power, by [(24.1.3)](ordered-paths-and-singular-tests.md#equation-uniform-division-along-chains-of-powers-moving-powers-in-a-single-quotient). In this section equality means equality in that space. For all $i,j\in\mathbb Z$,

<a id="equation-simultaneous-extremality-for-the-two-coordinates-the-orbit"></a>

$$
\|T^i S^j x\|=r^{\mathbf1_{i>0}+\mathbf1_{j>0}}.
\tag{2.9.17}
$$

 For nonnegative exponents squeeze by contraction, the lower bounds for fixed powers and [(2.9.16)](#equation-simultaneous-extremality-for-the-two-coordinates). In particular both single steps have norm $r$. For nonpositive exponents use $T^{i-1}S^{j-1}(TSx)$ for the upper bound one and contractivity for the lower bound. In the mixed cases use one inverse power on the already computed two-positive case for the upper bound and monotonicity for the lower bound.

The orbit vectors are pairwise orthogonal. For two distinct first indices shift both until the larger is at zero. At that point the next $T$ achieves the lower bound on one vector and preserves the norm of the other. Pairing with $T^*T$ on $\mathcal K$ gives both $r^2$ and $1$ times their original inner product. This proves orthogonality at that step. Across every step with two distinct first indices at least one norm is preserved, so the inner product is unchanged. Equal first indices are handled with $S$. The closed span reduces both restrictions, since each step is an eigenvector equality for the corresponding square modulus and the orbit extends in both directions.

The negative quadrant is the actual ambient forward orbit,

$$
T^{-a}S^{-b}x=U^a V^b x,\qquad a,b\ge0 .
$$

 Indeed applying $T^aS^b$ to the left gives $x$ with no norm loss. The adjoint in the ambient ultraproduct is $U^aV^b$. It follows that $\tau=|x|^2\sigma$ tends weakly to product Haar, and that every fixed $U^a V^b x$ is singular. These are ordinary sequence statements because the argument works in every free ultraproduct, or on every subsequence.

<a id="part-simultaneous-extremality-for-the-two-coordinates-three-wandering-vectors"></a>

#### (ii) Three wandering vectors

Use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) at $n=0$ in each coordinate with a common slowly growing $D$, slack tending to zero and a common $r_j\to r$, to obtain Schur functions $H\in z^D\mathcal A$, $K\in w^D\mathcal A$ with

<a id="equation-simultaneous-extremality-for-the-two-coordinates-three-wandering-vectors"></a>

$$
H=r_j(1-FG_z),\qquad K=r_j(1-FG_w).
\tag{2.9.18}
$$

 For every fixed orbit vector the two adjoints act as $rI$ up to a norm error tending to zero, with the power and slack chosen slowly. More precisely it suffices to enforce this on every fixed forward shift by a diagonal choice, and then use commutation of adjoints and [(2.9.17)](#equation-simultaneous-extremality-for-the-two-coordinates-the-orbit). The same choice can be made with arbitrarily slowly growing upper budgets.

For a unit singular orbit vector $y$ extremal in $z$ we have $Hy=UTy/r+o(1)$, since $Hy\in U\mathcal H$, $\|Hy\|\le1$, and its pairing with $UTy/r$ tends to one. Similarly for $K$ and $w$. Applying this to $x$ and $Sx/r$, using forward commutation, gives

$$
Hx=UTx/r+o(1),\quad Kx=VSx/r+o(1),\quad
 HKx=UVTSx/r^2+o(1).
$$

 Thus the three wandering vectors satisfy

<a id="equation-simultaneous-extremality-for-the-two-coordinates-three-wandering-vectors-2"></a>

$$
\begin{aligned}
 u_z&=(I-UT)x=(1-r_j H)x+o(1),\\
 u_w&=(I-VS)x=(1-r_j K)x+o(1),\\
 u_p&=(I-UVTS)x=(1-r_j^2 HK)x+o(1),\qquad p=zw .
 \end{aligned}
\tag{2.9.19}
$$

 Both $H,K$ are asymptotically unimodular in $L^2(\tau)$ in the sense that the integrals of $1-|H|^2,1-|K|^2$ tend to zero. For all fixed $a,b\in\mathbb Z$ and $i,j\ge0$ one also has

<a id="equation-simultaneous-extremality-for-the-two-coordinates-three-wandering-vectors-3"></a>

$$
\int z^a w^b H^i K^j\,d\tau
               \longrightarrow r^{i+j}\mathbf1_{a=b=0}.
\tag{2.9.20}
$$

 Clear negative powers by shifting both sides of the pairing and apply [(2.9.18)](#equation-simultaneous-extremality-for-the-two-coordinates-three-wandering-vectors) to the test vector in the second entry.

Define $\nu_\alpha=|u_\alpha|^2\sigma/\|u_\alpha\|^2$ for $\alpha=z,w,p$. Each annihilates $\alpha\mathcal A$. The first two squared normalizations tend to $d^2$, and the third tends to $1-r^4$. For example $\int H K\,d\nu_p=0$ exactly and $\int H\,d\nu_p,\int K\,d\nu_p\to r/(1+r^2)$ by [(2.9.19)](#equation-simultaneous-extremality-for-the-two-coordinates-three-wandering-vectors-2)–[(2.9.20)](#equation-simultaneous-extremality-for-the-two-coordinates-three-wandering-vectors-3). No independence of $H,K$ under $\tau$ is asserted. In particular [(2.9.20)](#equation-simultaneous-extremality-for-the-two-coordinates-three-wandering-vectors-3) does not compute moments with one of their exponents negative and the other positive.

<a id="part-simultaneous-extremality-for-the-two-coordinates-conditional-orthogonality-in-every-fixed-finite-band"></a>

#### (iii) Conditional orthogonality in every fixed finite band

Disintegrate $\nu_z$ over its Haar first marginal. In $L^2((\nu_z)_\zeta)$ the family

<a id="equation-simultaneous-extremality-for-the-two-coordinates-conditional-orthogonality-in-every-fixed-finite"></a>

$$
w^i\ (i\ge0),\qquad \bar w^k K\ (k\ge1)
\tag{2.9.21}
$$

 has Gram matrix tending to the identity entrywise in $L^2(dm(\zeta))$, for each fixed finite selection. Interchange the variables and use $H$ for $\nu_w$.

In fact the functions in [(2.9.21)](#equation-simultaneous-extremality-for-the-two-coordinates-conditional-orthogonality-in-every-fixed-finite) multiplied by $u_z$ are within $o(1)$ in $L^2(\sigma)$ of

$$
(I-UT)V^i x,\qquad (I-UT) S^k x/r ,
$$

 respectively. For the first identity use [(2.9.18)](#equation-simultaneous-extremality-for-the-two-coordinates-three-wandering-vectors) and the $z$-extremality of $V^i x$. For the second use $V^k S^k x=VSx+o(1)$ by nested projections and [(2.9.17)](#equation-simultaneous-extremality-for-the-two-coordinates-the-orbit), and the $z$-extremality of $S^k x/r$. These comparison vectors are in the first wandering space and have limiting Gram matrix $d^2 I$ by [(2.9.17)](#equation-simultaneous-extremality-for-the-two-coordinates-the-orbit) and orthogonality. Their pairings as measures in $z$ are exactly their inner products times Haar, by orthogonality to every positive shift and conjugation. The approximation of the products is in total variation by Cauchy–Schwarz. This gives $L^1$ convergence for the original conditional pairings and then $L^2$ by the pointwise bound one. For example every fixed nonzero conditional moment of $w$ tends to zero in this stronger sense. The density with respect to $\sigma$ need not be uniformly bounded.

The proof does not require $UT$ to commute with $VS$, and gives no joint wandering assertion for $(1-rH)(1-rK)x$.

<a id="part-simultaneous-extremality-for-the-two-coordinates-two-parameters-in-the-quadratic-test"></a>

#### (iv) Two parameters in the quadratic test

With a sufficiently slow $N=N_j\to\infty$, use [(2.9.18)](#equation-simultaneous-extremality-for-the-two-coordinates-three-wandering-vectors) at $D=4N$ and a budget $B_j\to\infty$ such that

$$
B_j\|M_F^*U^{3N}V^{3N}x\|\to0,\qquad
                 \|G_z\|_\infty+\|G_w\|_\infty=o(B_j).
$$

 For any fixed $N$, the shifted null condition holds by [(2.9.17)](#equation-simultaneous-extremality-for-the-two-coordinates-the-orbit). Choose $N$, the slack, and the budgets stepwise, requiring at each stage the necessary null estimates for the finite shifts up to $3N$. Also require that integration against $\tau$ and product Haar agree within $o(1)$ on the unit supremum ball of trigonometric polynomials of bidegree $(2N,2N)$. This last requirement is possible in each fixed dimension by weak convergence. These choices can be made simultaneously.

Let $P(z,w,\lambda,\gamma)$ have Laurent bandwidth at most $N$ in each of $z,w$, with bidisk algebra coefficients in the last two variables, of arbitrary finite row length. Require norm at most one on $\mathbb T^2\times\overline{\mathbb D}^2$. Then uniformly in this class

<a id="equation-simultaneous-extremality-for-the-two-coordinates-two-parameters-in-the-quadratic-test"></a>

$$
\begin{aligned}
 &\inf_{\substack{J\in(zw)^{-2N}\mathcal A^{m\times q}\\
                \|J\|_{L^2(\nu_p;{\rm HS})}\le B_j}}
                   \|P(z,w,H,K)-FJ\|_{L^2(\nu_p)}^2\\
 &\hspace{30mm}=(1-r^4)\int_{\mathbb T^2}
                   |P(z,w,r,r)|^2\,dm^2+o(1).
 \end{aligned}
\tag{2.9.22}
$$

 The same asymptotic holds with a supremum budget instead. To prove this put $a=P(z,w,r_j,r_j)$. A feasible residual is

$$
R=\frac{(1-r_j^4)a}{1-r_j^2 HK}.
$$

 Indeed subtract the rational expression with $\lambda,\gamma$ in place of $H,K$ from $P$. It vanishes at $(r_j,r_j)$. Telescope in the two variables and take the two divided differences there, bounded by $C_s$ on the closed bidisk using the maximum principle in each divided variable. Substitute [(2.9.18)](#equation-simultaneous-extremality-for-the-two-coordinates-three-wandering-vectors). The resulting lift $J_*$ has both exponents at least $-N$ and Hilbert–Schmidt supremum $o(B_j)$.

For $R_*=(1-r_j^4)a x/u_p$, zero on $\{u_p=0\}$, one has $\|R-R_*\|_{L^2(\nu_p)}=o(1)$ by [(2.9.19)](#equation-simultaneous-extremality-for-the-two-coordinates-three-wandering-vectors-2). Also $\int_{\{u_p=0\}}|x|^2\,d\sigma=o(1)$, since the factor $1-r_j^2 HK$ is bounded away from zero. Therefore

$$
\|R_*\|^2_{\nu_p}
      =(1-r^4)\int |a|^2\,d\tau+o(1)
      =(1-r^4)\int |P(z,w,r,r)|^2\,dm^2+o(1)
$$

 using the bandwidth choice for $|a|^2$ and Cauchy estimates on a compact bidisk. The pairing with a feasible lift has the formula

$$
\langle FJ,R_*\rangle_{\nu_p}
  =\frac{1-r_j^4}{\|u_p\|^2}
       \langle F (zw)^{3N} J a^*u_p,\ U^{3N}V^{3N}x\rangle_\sigma .
$$

 The column after $F$ is analytic in the Hilbert space and has norm at most $\|u_p\|B_j$. Apply this estimate to $J_*-J$, with twice the budget, and expand the residual about $R_*$. The cross term against $R-R_*$ is also $o(1)$ when paired with $R_*$. This proves [(2.9.22)](#equation-simultaneous-extremality-for-the-two-coordinates-two-parameters-in-the-quadratic-test). Using $R$ in the growing-budget pairing without an error rate would not be justified.

These computations require the joint equality [(2.9.16)](#equation-simultaneous-extremality-for-the-two-coordinates), and the moving bandwidth in [(2.9.22)](#equation-simultaneous-extremality-for-the-two-coordinates-two-parameters-in-the-quadratic-test) is selected after the sequence. There is no estimate here at a prescribed escape rate.

<a id="lemma-transferring-a-product-slice-to-a-point-by-a-finite"></a>

### Lemma 2.9.6. Transferring a product slice to a point by a finite torus covering

All rows have the closed **bidisk** gap, initially $\delta\le |F|\le1$ with $m$ entries. Use the algebra $A=A(\mathbb D^2)$. A measure representing the origin is a probability $\omega$ on $\mathbb T^2$ with $\int g\,d\omega=g(0,0)$ for every $g\in A$. Denote these by $\mathcal P_0$, and write $\mathcal P_p$ for the probabilities annihilating $pA$. Thus $\mathcal P_0\subset\mathcal P_z\subset\mathcal P_{zw}$. Use $b_K$ from [Proposition 11.4.1](semigroup-curves-and-concentrated-measures.md#proposition-concentrated-densities-on-the-numerical-semigroup-curves).

<a id="part-transferring-a-product-slice-to-a-the-transfer-for-a-polynomial-with-constant-axis-values"></a>

#### (i) The transfer for a polynomial with constant axis values

Suppose $P$ is a polynomial row, $P=c+zw P_1$. Use old variables $u,v$ and new variables $z,w$. For integers $M>\deg P+1$ consider the torus covering

$$
\pi_M(z,w)=(z^M/w,\ w^M/z),\qquad
       A_M=\begin{pmatrix}M&-1\\-1&M\end{pmatrix}.
$$

 Its kernel has size $M^2-1$. Then $\widetilde P=P\circ\pi_M$ extends to a polynomial on the closed bidisk. If $M$ is sufficiently large, each nonconstant monomial has **both** exponents larger than any prescribed fixed threshold. One has

<a id="equation-transferring-a-product-slice-to-a-point-the-transfer-for-a-polynomial-with"></a>

$$
\|\widetilde P\|_\infty=\|P\|_\infty,\qquad
     \min_{\overline{\mathbb D}^2}|\widetilde P|
        \ge\min_{\overline{\mathbb D}^2}|P|-o_{M;P}(1).
\tag{2.9.23}
$$

 Indeed a nonconstant monomial with exponents $a,b\ge1$ becomes $z^{Ma-b}w^{Mb-a}$. If either modulus is less than $1-M^{-1/2}$, the sum of all transformed nonconstant terms tends uniformly to zero for fixed $P$. Else the two arguments of $P$ have moduli at most $(1-M^{-1/2})^{-1}$, and uniform continuity on a larger compact bidisk suffices. The upper norm follows by surjectivity on the torus and the maximum principle. There is no use of $\pi_M$ as a holomorphic disk map in [(2.9.23)](#equation-transferring-a-product-slice-to-a-point-the-transfer-for-a-polynomial-with).

For **any** $\nu\in\mathcal P_{uv}$ let $\widetilde\nu$ be its uniform lift on the fibers of $\pi_M$. Then

<a id="equation-transferring-a-product-slice-to-a-point-the-transfer-for-a-polynomial-with-2"></a>

$$
\widetilde\nu\in\mathcal P_0,\qquad
       b_K(P,\nu)\ \le\ b_K(\widetilde P,\widetilde\nu)
                         \quad(K>0).
\tag{2.9.24}
$$

 In fact an analytic character survives kernel averaging exactly if its exponent is $A_M(a,b)^{\mathsf T}$ for integers $a,b$. The inverse matrix has strictly positive entries. Nonnegative exponents other than $(0,0)$ that survive therefore come from $a,b\ge1$. This proves the moment assertion. Average any analytic column for $\widetilde P$ over the kernel. Both its quadratic norm and the quadratic error decrease weakly. By the same Fourier observation the average descends to an analytic column $J$ in the old variables with $J-J(0,0)\in uvA$. This holds also for algebra columns, by uniform approximation and equality of the descended supremum norms. The quadratic norms are preserved by pullback, which proves [(2.9.24)](#equation-transferring-a-product-slice-to-a-point-the-transfer-for-a-polynomial-with-2).

There is a simultaneous uniform statement. A solution

$$
\|\widetilde J\|_\infty\le K,\qquad
  \|1-\widetilde P\widetilde J\|_\infty\le q,\qquad
                    \widetilde P\widetilde J(0,0)=1
$$

 descends after averaging to one with

<a id="equation-transferring-a-product-slice-to-a-point-the-transfer-for-a-polynomial-with-3"></a>

$$
\|J\|_\infty\le K,\qquad
    \|1-PJ\|_\infty\le q,\qquad 1-PJ\in uv A .
\tag{2.9.25}
$$

 Here the last condition in the input means evaluation of the product at the origin. The output follows because its nonconstant spectrum is strictly positive in both old indices. In particular the new constraint can be weakened to a **single scalar condition at a point** before descent. The proof does not require $q<1$.

The covering makes both marginals exactly Haar even if neither original marginal was Haar. If $d\nu=\rho\,dm^2$ then $d\widetilde\nu=(\rho\circ\pi_M)dm^2$. Every nonconstant frequency of this density has opposite signs and absolute indices both nonzero. If the old frequency was $(-a,b)$, $a,b\ge0$, not both zero, it becomes $(-Ma-b,a+Mb)$, so each absolute index is at least $\max(a,b)$. This does not decrease concentration of the values of $\rho$ under Haar.

<a id="part-transferring-a-product-slice-to-a-normalizing-a-general-parent-row"></a>

#### (ii) Normalizing a general parent row

There are constants $C=C(m,\delta)\ge1$ and an invertible $(m+1)$-square matrix $R$ over $A$ with

<a id="equation-transferring-a-product-slice-to-a-point-normalizing-a-general-parent-row"></a>

$$
\|R\|,\ \|R^{-1}\|\le C,\qquad P_*=[F,0]R/C,\qquad
 P_*(u,0)=P_*(0,v)=e_{m+1}^{\mathsf T}/C,\qquad
       \delta/C^2\le |P_*|\le1.
\tag{2.9.26}
$$

 To see this, for each axis restriction $f$ take a bounded disk algebra inverse $a$ by the disk theorem. Arrange that the two values $a(0)$ are the same fixed right inverse $a_*$ of $F(0,0)$, of norm $\le1/\delta$. Replace a disk inverse by $a+(I-af)(a_*-a(0))$. The new bound depends only on the disk constant and $\delta$. Now form

$$
R_f=\begin{pmatrix}I-af&a\\f&0\end{pmatrix}.
$$

 It squares to the identity, has uniformly bounded norm, and $[f,0]R_f=e_{m+1}^{\mathsf T}$. The two matrices $R_u(u)$ and $R_v(v)$ agree at zero, with common value $R_0$. Use $R=R_u(u)R_0 R_v(v)$, increasing $C$ once for the three factors. This proves [(2.9.26)](#equation-transferring-a-product-slice-to-a-point-normalizing-a-general-parent-row).

Approximate $P_*$ uniformly by polynomials $P$ of the same constant axis values and norm at most one, for example by product Fejér means. The constant axis property follows by looking at the retained frequencies. Set $\delta'=\delta/(2C^2)$. For any fixed $\eta>0$ one can first take $\|P-P_*\|_\infty<\min(\delta'/2,\eta)$ and then choose $M$ by [(2.9.23)](#equation-transferring-a-product-slice-to-a-point-the-transfer-for-a-polynomial-with), obtaining an admissible $\widetilde P$ for gap $\delta'$ and length $m+1$. For the resulting lifted test

<a id="equation-transferring-a-product-slice-to-a-point-normalizing-a-general-parent-row-2"></a>

$$
b_K(F,\nu)\le b_K(\widetilde P,\widetilde\nu)
                                                  +\eta K .
\tag{2.9.27}
$$

 Apply [(2.9.24)](#equation-transferring-a-product-slice-to-a-point-the-transfer-for-a-polynomial-with-2), then use the first $m$ components of $RJ/C$, of norm at most that of $J$ also pointwise. In [(2.9.25)](#equation-transferring-a-product-slice-to-a-point-the-transfer-for-a-polynomial-with-3) the cost stays at most $K$, the residual bound becomes $q+\eta K$, and the product slice condition remains exact because the two rows agree on the axes. All choices of degree and covering may depend on the original row, the requested tolerance and the budget. Neither [(2.9.24)](#equation-transferring-a-product-slice-to-a-point-the-transfer-for-a-polynomial-with-2) nor [(2.9.27)](#equation-transferring-a-product-slice-to-a-point-normalizing-a-general-parent-row-2) enlarges the column budget.

<a id="part-transferring-a-product-slice-to-a-quantifiers"></a>

#### (iii) Quantifiers

Write $B_{p,K}(\delta,m)=\sup_{F,\nu\in\mathcal P_p} b_K(F,\nu)$, including $p=0$ with the special definition above. Write $S_{p,K}$ for the corresponding supremum of the minimum uniform residual subject to the uniform column budget and $1-FG\in pA$, with $p=0$ again meaning just vanishing of the residual at the origin. For $p$ inner this is the coefficient convention of [§2.7](#section-constant-disk-limits). Empty infima are infinite. Then, for each fixed $K>0$,

<a id="equation-transferring-a-product-slice-to-a-point-quantifiers"></a>

$$
\begin{aligned}
 B_{0,K}(\delta,m)&\le B_{z,K}(\delta,m)
        \le B_{zw,K}(\delta,m)\le B_{0,K}(\delta',m+1),\\
 S_{0,K}(\delta,m)&\le S_{z,K}(\delta,m)
        \le S_{zw,K}(\delta,m)\le S_{0,K}(\delta',m+1).
 \end{aligned}
\tag{2.9.28}
$$

 Let $\eta\downarrow0$ **at fixed $K$** in [(2.9.27)](#equation-transferring-a-product-slice-to-a-point-normalizing-a-general-parent-row-2) and the uniform version. For the uniform version an additional arbitrarily small slack in the residual infimum is harmless. On the right side one can restrict to polynomials constant on both axes with nonconstant exponents above any prescribed threshold. For weights with densities the lift preserves the degree dependence of concentration as described above.

For rows already constant on both axes, omit [(2.9.26)](#equation-transferring-a-product-slice-to-a-point-normalizing-a-general-parent-row). The last upper bounds in [(2.9.28)](#equation-transferring-a-product-slice-to-a-point-quantifiers) then hold with length $m$ at any fixed strictly smaller gap. One can instead keep the gap $\delta<1$ and use one extra component by taking $[\,\widetilde P,\eta\,]/\sqrt{1+\eta^2}$, with the approximation and [(2.9.23)](#equation-transferring-a-product-slice-to-a-point-the-transfer-for-a-polynomial-with) errors small enough first to guarantee the gap. Descend all components, and discard the last at error at most $\eta K$. In the uniform form correct the constant pairing by division by $1-\eta J_{m+1}(0,0)/\sqrt{1+\eta^2}$, with the column otherwise divided by $\sqrt{1+\eta^2}$. This last argument allows a budget $K/(1-\eta K)$ and then a limit with arbitrarily small budget slack. It is not needed for [(2.9.28)](#equation-transferring-a-product-slice-to-a-point-quantifiers).

Consequently the unrestricted assertions $B_z=0$ for **all** gaps and lengths, and $S_z\le1$ for all gaps and lengths, reduce respectively to the point versions. The same is true separately for strictness. These are reductions, with no implication here from equality to strictness. The altered gap and length in [(2.9.28)](#equation-transferring-a-product-slice-to-a-point-quantifiers) prevent using the result as an equality at the original parameters.

<a id="lemma-point-coefficients-and-exact-equalities-on-a-normalized-class"></a>

### Lemma 2.9.7. Point coefficients and exact equalities on a normalized class

Use [(2.9.23)](#equation-transferring-a-product-slice-to-a-point-the-transfer-for-a-polynomial-with)–[(2.9.28)](#equation-transferring-a-product-slice-to-a-point-quantifiers). The algebra is $A=A(\mathbb D^2)$ and all gaps concern the full closed bidisk.

<a id="part-point-coefficients-and-exact-equalities-on-equality-before-taking-any-budget-limit"></a>

#### (i) Equality before taking any budget limit

Fix $m$ and $0<\delta<1$ and use **only** the class

$$
\mathscr C=\{F\in A^{1\times m}:\ \min |F|>\delta,\quad
         \|F\|_\infty\le1,\quad F-F(0,0)\in zw A^{1\times m}\}.
$$

 The axis value can vary, or may be prescribed. For either choice, use a nonempty class. For this class,

<a id="equation-point-coefficients-and-exact-equalities-on-a-equality-before-taking-any-budget-limit"></a>

$$
\begin{aligned}
 B_{0,K}=B_{z,K}=B_{w,K}=B_{zw,K},\\
 S_{0,K}=S_{z,K}=S_{w,K}=S_{zw,K} .
 \end{aligned}
\tag{2.9.29}
$$

 These are worst errors, for **each** $K>0$, with the origin, first coordinate, second coordinate and product conventions of [(2.9.28)](#equation-transferring-a-product-slice-to-a-point-quantifiers). For the reverse inequalities one can restrict the point test to polynomials with both nonconstant exponents above any fixed bound, and the polynomials can be required to be in $A(z^D,w^D)$ for any prescribed integer $D\ge1$.

Indeed the slack $\min|F|-\delta>0$ can be used separately for each row, both for Fejér approximation and for [(2.9.23)](#equation-transferring-a-product-slice-to-a-point-the-transfer-for-a-polynomial-with), without [(2.9.26)](#equation-transferring-a-product-slice-to-a-point-normalizing-a-general-parent-row) and with unchanged axis values. The estimate [(2.9.27)](#equation-transferring-a-product-slice-to-a-point-normalizing-a-general-parent-row-2) has an arbitrarily small $\eta K$ loss at fixed $K$. For the extra powers, dilate both variables by the map $(z^D,w^D)$ and lift the probability uniformly to the fibers. Kernel averaging now gives **equality** of the individual quadratic infima at every budget. The same is true for the point constrained uniform infimum. The gap and point value are unchanged. This proves [(2.9.29)](#equation-point-coefficients-and-exact-equalities-on-a-equality-before-taking-any-budget-limit), including if a uniform infimum is infinite.

There is a corresponding reduction of the original semigroup test. For classes with arbitrary gaps and lengths one can use, in the right side of [(2.9.28)](#equation-transferring-a-product-slice-to-a-point-quantifiers), the strict class above with a still smaller gap. In applying the proof of [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice) one can then restrict to smooth positive origin densities with both projections Haar and all nonconstant mixed frequencies of absolute indices at least $D$ in **both** coordinates. Here are details of the approximation of the measures. First approximate any given origin probability by product Fejér convolution with an arbitrarily small Haar mixture. For fixed $F,K$, $b_K$ is **upper** semicontinuous under weak convergence, which by itself does not imply the required lower bound. Instead, rotate the polynomial competitors for the averaged law back to the original law and average these rotated columns. Jensen gives the budget inequality. For the error term involving changes of $F$, Cauchy–Schwarz in the rotation parameter gives the bound $K(\mathbb E_\gamma\|F\circ\gamma-F\|_\infty^2)^{1/2}$, which tends to zero. Here the Haar mixture is included in the rotation distribution. The resulting law is in $\mathcal P_0$ by rotation invariance of the defining moment condition. Now dilate by $D$ and use the finite covering equality. On taking $N$ sufficiently large, the averaged lifted density satisfies every fixed divergent envelope in the semigroup test. For clarity, the restricted torus law here is the parent density, not the law on the semigroup curve. All degree choices can depend on $F,K$ and the desired accuracy. The required budget must be uniform. A lower bound on the parent problem passes to the curve by the lower approximation direction in the proof of that theorem. No control of concentration from above independent of degree is asserted.

<a id="part-point-coefficients-and-exact-equalities-on-point-projection-for-an-arbitrary-family"></a>

#### (ii) Point projection for an arbitrary family

Here this part does not require constant axes. For any nonempty family of rows of fixed length with $\delta\le |F|\le1$, let $s_0=\lim_K S_{0,K},\ b_0=\lim_K B_{0,K}$ with the point convention. The quadratic columns need only have norm $\le K$ in $L^2(\nu)$, with $\nu\in\mathcal P_0$. Then

<a id="equation-point-coefficients-and-exact-equalities-on-a-point-projection-for-an-arbitrary-family"></a>

$$
\begin{gathered}
b_0\le\sqrt{1-\inf_F|F(0,0)|^2},\qquad \text{under failure of a uniform inverse on the family,} \\
b_0^2=1-s_0^{-2},\quad 1\le s_0\le1/\inf_F|F(0,0)| .
\end{gathered}
\tag{2.9.30}
$$

 A uniform inverse gives $s_0=b_0=0$. For the first inequality use the constant column $F(0,0)^*$, expand the square and use representation at zero. Using instead $F(0,0)^*/|F(0,0)|^2$ gives a finite uniform point bound. A uniform residual strictly below one gives an inverse by the geometric series.

Here is a proof of the nontrivial relation in [(2.9.30)](#equation-point-coefficients-and-exact-equalities-on-a-point-projection-for-an-arbitrary-family), adapting [§2.6(viii)](#subsection-conditional-variance-and-the-half-radius-from-one-projection-to-one-column)–[§2.6(ix)](#subsection-conditional-variance-and-the-half-radius-an-optimal-change-of-residual). Take $b_0<b<1$. For any $\nu\in\mathcal P_0$ choose $G$ with common quadratic budget $K$ and $R=1-FG$ of quadratic norm less than $b$. Set $c=R(0,0)=\int R\,d\nu$. Then $J=G/(1-c)$ has budget $K'=K/(1-b)$, has the point constraint, and satisfies

$$
\|1-FJ\|_2^2\le (b^2-|c|^2)/|1-c|^2\le b^2/(1-b^2)=a^2 .
$$

 For an arbitrary probability $\sigma$ on the torus, set $u=1-P_{\mathcal L}1$ where $\mathcal L$ is the closure of the ideal of algebra functions vanishing at the origin in $L^2(\sigma)$, and $l=\|u\|$. If $l>0$, then $|u|^2\sigma/l^2\in\mathcal P_0$ since $gu\in\mathcal L$ for every $g$ in the point ideal. Choose $J$ for this probability, or use any point solution if $l=0$. Approximate $u$ by algebra functions of value one at zero and multiply by $J$. The resulting point constrained columns converge to $uJ$ in $L^2(\sigma)$, of norm at most $K'$, and $\|1-FuJ\|\le\sqrt{1-l^2}+al\le\sqrt{1+a^2}$. Consequently for any $\lambda>0$ the infimum of $\int(|1-FJ|^2+\lambda|J|^2)d\sigma$ over point constrained algebra columns is at most $1+a^2+\lambda(K')^2$. Finite-cover convex minimax on the compact probability space as in [§2.6](#section-conditional-variance-and-the-half-radius-threshold) yields a single point constrained column with this pointwise bound up to any fixed positive slack. This gives a uniform budget at fixed $\lambda$ and slack. Taking the budget limit before removing the penalties gives $s_0\le1/\sqrt{1-b_0^2}$.

Conversely take $s'>s_0\ge1$ and a uniformly bounded column with $1-FG=s'h,\ \|h\|_\infty\le1,\ h(0,0)=0$. Set $r'=1/s'$. The residual for $G/(1-r'h)$ is $(1-(r')^2)/(1-r'h)$, with a common column budget. Its squared mean under every origin probability is at most $1-(r')^2$ by integrating $\Re(1+r'h)/(1-r'h)$. This proves [(2.9.30)](#equation-point-coefficients-and-exact-equalities-on-a-point-projection-for-an-arbitrary-family).

In particular one can investigate the two endpoints on $\mathscr C$ using only point probabilities. For the all-gap, all-length question the reduction is bidirectional by [(2.9.26)](#equation-transferring-a-product-slice-to-a-point-normalizing-a-general-parent-row) and [(2.9.28)](#equation-transferring-a-product-slice-to-a-point-quantifiers). Neither a fixed-parameter reduction for general rows with unchanged gap nor any passage from $s_0=1$ to strictness is implied.

<a id="proposition-two-coordinate-residuals-on-the-normalized-class"></a>

### Proposition 2.9.8. Two-coordinate residuals on the normalized class (conditional)

This is a conditional calculation for $\mathscr C$ of [Lemma 2.9.7](#lemma-point-coefficients-and-exact-equalities-on-a-normalized-class). Assume its common limiting uniform coefficient is $s>1$. Write $r=1/s,\ d^2=1-r^2$ with $d>0$. All gaps are for the closed bidisk and all probabilities below are on its distinguished boundary.

<a id="part-two-coordinate-residuals-on-the-normalized-simultaneous-saturation-in-the-two-directions"></a>

#### (i) Simultaneous saturation in the two directions

Let $L_j\to\infty$ and let $F_j$ in the class and $\nu_j\in\mathcal P_0$ satisfy $b_{L_j}(F_j,\nu_j)\to d$, possible by [(2.9.29)](#equation-point-coefficients-and-exact-equalities-on-a-equality-before-taking-any-budget-limit)–[(2.9.30)](#equation-point-coefficients-and-exact-equalities-on-a-point-projection-for-an-arbitrary-family). In the following suppress $j$. Work in $\mathcal H=\overline{A}^{L^2(\nu)}$. Choose the minimum residual $R_*=1-FG_*$ for the closed quadratic ball of radius $L=L_j$ in $\mathcal H^m$. The infimum agrees with the algebra one by approximation and scaling. The ball has weakly compact image, so the minimum exists, and the nearest point inequality gives

<a id="equation-two-coordinate-residuals-on-the-normalized-class-simultaneous-saturation-in-the-two-directions"></a>

$$
\|M_F^*R_*\|\le L^{-1}.
\tag{2.9.31}
$$

 Indeed $L\|M_F^*R_*\|\le\Re\langle FG_*,R_*\rangle =\Re\langle1,R_*\rangle-\|R_*\|^2\le1$. Use inner products linear in their first variable.

Take **any** $B_j\to\infty,\ B_j=o(L_j)$. By [(2.9.29)](#equation-point-coefficients-and-exact-equalities-on-a-equality-before-taking-any-budget-limit) there are $r_j\uparrow r$ (nondecreasing suffices) and $G\in A^m$ such that

<a id="equation-two-coordinate-residuals-on-the-normalized-class-simultaneous-saturation-in-the-two-directions-2"></a>

$$
1-FG=h/r_j,\qquad h\in zw A,\quad\|h\|_\infty\le1,\qquad
                    \|G\|_\infty=o(B_j).
\tag{2.9.32}
$$

 Use a slow diagonal. For $R=(1-r_j^2)/(1-r_j h)$ we have $1-R=FG/(1-r_j h)$ and $\|R\|^2\le1-r_j^2$ by [(2.9.30)](#equation-point-coefficients-and-exact-equalities-on-a-point-projection-for-an-arbitrary-family). Thus

<a id="equation-two-coordinate-residuals-on-the-normalized-class-simultaneous-saturation-in-the-two-directions-3"></a>

$$
\|R_*-R\|_2=o(1),\qquad \int(1-|h|^2)d\nu=o(1),\qquad
     x=R_*/d=d/(1-r_j h)+o_{L^2}(1),\quad \|x\|\to1.
\tag{2.9.33}
$$

 Use the nearest point inequality again, and the exact defect

$$
1-r_j^2-\|R\|^2
    =(1-r_j^2)r_j^2\int (1-|h|^2)|1-r_j h|^{-2}d\nu .
$$

 In particular the image measures of $h$ tend weakly to Haar on the circle, since all positive moments vanish. Any other point-constrained Schur choices in [(2.9.32)](#equation-two-coordinate-residuals-on-the-normalized-class-simultaneous-saturation-in-the-two-directions-2), even without product divisibility, give the same $h$ up to $o_{L^2}(1)$, by the first relation and the Lipschitz inverse of the displayed fractional map on its image.

For $\mu=z,w,zw$ let $T_\mu=M_\mu^*$ and $h_\mu=h/\mu$. As $1\perp\mu\mathcal H$, we have

<a id="equation-two-coordinate-residuals-on-the-normalized-class-simultaneous-saturation-in-the-two-directions-4"></a>

$$
T_\mu x=r h_\mu x+o(1),\quad \|T_\mu x\|\to r,\quad
     (I-M_\mu T_\mu)x=d\,1+o(1).
\tag{2.9.34}
$$

 In fact $x-d=r_j h x+o(1)$ by [(2.9.33)](#equation-two-coordinate-residuals-on-the-normalized-class-simultaneous-saturation-in-the-two-directions-3). All three vectors $h_\mu x$ are asymptotically singular by [(2.9.31)](#equation-two-coordinate-residuals-on-the-normalized-class-simultaneous-saturation-in-the-two-directions), [(2.9.34)](#equation-two-coordinate-residuals-on-the-normalized-class-simultaneous-saturation-in-the-two-directions-4) and commutation. These relations give a common first defect for the three shifts. They differ from the joint hypothesis in [Proposition 2.9.5](#proposition-simultaneous-extremality-for-the-two-coordinates), where the product adjoint has length tending to $r^2$ and the underlying class of rows is larger.

<a id="part-two-coordinate-residuals-on-the-normalized-a-formula-with-arbitrarily-many-independent-shifts"></a>

#### (ii) A formula with arbitrarily many independent shifts

Make the additional power substitution $(z^D,w^D)$ on the row and lift the measure uniformly, for arbitrary $D=D_j\ge1$. Use tildes for pullbacks and for the lifted law. Take any collection $I$ of integer pairs $(p,q)$ in $(-D,D)^2$, distinct modulo $D\mathbb Z^2$. Take one-variable disk algebra functions $P_i$ with $\sum_{i\in I}\|P_i\|_\infty^2\le1$. Consider the target

$$
Y=\sum_{i=(p,q)\in I} z^p w^q P_i(\widetilde h).
$$

 Put $I_+=I\cap\mathbb Z_{\ge0}^2$ and $I_-=I\setminus I_+$. Then

<a id="equation-two-coordinate-residuals-on-the-normalized-class-a-formula-with-arbitrarily-many-independent"></a>

$$
\boxed{\begin{aligned}
 \inf_{\|J\|_{L^2(\widetilde\nu)}\le B_j}
       \|Y-\widetilde F J\|_{L^2(\widetilde\nu)}^2
   &=d^2\sum_{i\in I_+}|P_i(r)|^2\\
   &\quad+\sum_{i\in I_-}
      \left(|P_i(0)|^2+d^2
         \left|\frac{P_i(r)-P_i(0)}{r}\right|^2\right)+o(1).
 \end{aligned}}
\tag{2.9.35}
$$

 The infimum is over **analytic algebra columns**. The error is uniform in $D,I,P_i$. The target itself is analytic if $P_i(0)=0$ for $i\in I_-$. A negative shift in both coordinates incurs only one factor $1/r^2$ in the analytic case. There is no assumption on the rate of $D_j$.

To prove this use the orthogonal decomposition of the lifted analytic space into $z^a w^b\widetilde{\mathcal H}$, $0\le a,b<D$, by independent root averaging and density. Multiplication by $\widetilde F$ respects the labels. Reducing each label modulo $D$, the component of $Y$ in the old torus variables becomes $P_i(h)$ if $i\in I_+$ and

$$
\bar\mu P_i(0)+h_\mu Q_i(h),\qquad
 Q_i(t)=(P_i(t)-P_i(0))/t,\qquad
       \mu=z^{1_{p<0}}w^{1_{q<0}}
$$

 if $i\in I_-$. The first summand here is perpendicular to $\mathcal H$ by origin representation. For $i\in I_+$ put $Q_i=P_i,\ c_i=1$, and for $i\in I_-$ put $c_i=h_\mu$. In all cases $\|Q_i\|_\infty\le2\|P_i\|_\infty$. It remains to approximate $c_iQ_i(h)$.

Let $a_i=Q_i(r_j)$. The residuals $c_i a_i R$ are feasible with total quadratic column norm $o(B_j)$. Indeed

$$
\frac{Q_i(t)-a_i(1-r_j^2)/(1-r_jt)}{r_j-t}
$$

 has a removable singularity at $r_j$, and is bounded by $C_s\|P_i\|_\infty$ by the maximum principle. Multiply its value at $h$ by $c_i r_jG$ to get the column. The summed squared norms of these residuals are $d^2\sum|a_i|^2+o(1)$ by [(2.9.33)](#equation-two-coordinate-residuals-on-the-normalized-class-simultaneous-saturation-in-the-two-directions-3). Replacing $r_j$ by $r$ in the evaluation costs $o(1)$ by Cauchy on a compact subdisk.

For the lower bound replace $c_iR$ by $R_*$ in positive labels and by $T_\mu R_*/r$ in the other labels. By [(2.9.33)](#equation-two-coordinate-residuals-on-the-normalized-class-simultaneous-saturation-in-the-two-directions-3)–[(2.9.34)](#equation-two-coordinate-residuals-on-the-normalized-class-simultaneous-saturation-in-the-two-directions-4) the resulting vector of residuals after multiplication by $a_i$ differs by $o(1)$ in the direct sum. Its adjoint image has norm at most $C_s/L_j$ by [(2.9.31)](#equation-two-coordinate-residuals-on-the-normalized-class-simultaneous-saturation-in-the-two-directions). Pair against the difference of the feasible column and a competing column of norm at most $B_j$. This gives an $o(1)$ cross term against the replaced residuals. One can restrict to competitors with bounded residual norm since the target has norm at most one. The difference of their **images** thus has bounded norm and the replacement itself costs $o(1)$, with no factor $B_j$ multiplying the error in [(2.9.33)](#equation-two-coordinate-residuals-on-the-normalized-class-simultaneous-saturation-in-the-two-directions-3). This proves [(2.9.35)](#equation-two-coordinate-residuals-on-the-normalized-class-a-formula-with-arbitrarily-many-independent).

This is a necessary behavior under $s>1$. The additional power substitution is explicit and is essential to the independent-label assertion. The calculation does not exclude such extremizers.

---

[Previous · The uniform problem](the-uniform-problem.md) | [Next · Finite budgets and relaxed moments](finite-budgets-and-relaxed-moments.md)
