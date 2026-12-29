# Chapter 10. Cofactors and the analytic correction

[The bidisk corona problem](../README.md) · Volume II. Singular generators, ideals and delayed equations

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/singular-generators.html#chapter-cofactors-and-the-analytic-correction) · [PDF](../books/singular-generators.pdf#page=351) · [LaTeX](../books/singular-generators.tex) · [Bibliography](../references.md)

Two local inverses differ by a column in the kernel of the row. Their exterior product records the compatibility needed to correct the difference. The following criteria place that correction successively in an exterior algebra, a space of boundary functions and a family of annuli. A qualitative equivalence gives an exact test even when no general bound for the required correction is known.

- [§10.1 Contour formulas and determinant splitting](#section-contour-formulas-and-determinant-splitting)
- [§10.2 Angular differences and an obstruction on the ball](#section-angular-differences-and-an-obstruction-on-the-ball)
- [§10.3 Approach regions and boundary correction](#section-approach-regions-and-boundary-correction)
- [§10.4 Hankel forms and boundary division](#section-hankel-forms-and-boundary-division)
- [§10.5 A scalar criterion with one-sided Fourier support](#section-a-scalar-criterion-with-one-sided-fourier-support)
- [§10.6 Holomorphic localization and gluing on annuli](#section-holomorphic-localization-and-gluing-on-annuli)

<a id="section-contour-formulas-and-determinant-splitting"></a>

## 10.1. Contour formulas and determinant splitting

For a pair the compatibility problem reduces to splitting a determinant. In higher exterior degree the additional contraction term in [Criterion 10.1.3](#criterion-exact-test-for-the-full-problem) must be retained. A logarithmic loss for one triangular splitting does not imply a lower bound for every possible splitting.

<a id="subsection-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-argument"></a>

### (i) A second use of the contour argument

Return to arbitrary functions. Suppose $F=(f_1,f_2)$ satisfies

<a id="equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour"></a>

$$
{\left\|f_i\right\|_{\infty}}\le1,\qquad
        \max(|f_1|,|f_2|)\ge\delta\quad\text{throughout }\mathbb D^2 .
\tag{10.1.1}
$$

 The next reduction transfers the problem for this row to splitting a specific sequence of scalar functions. We first need a variant of [§6.4(ii)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-the-levels-of-an-exponential)–[§6.4(vii)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-integrating-local-inverses) in which the singular exponential is replaced by high coordinate powers.

<a id="proposition-a-delayed-equation"></a>

#### Proposition 10.1.1. A delayed equation

 For every integer $N\ge1$, put $p=z^N$. There exist a scalar $E$ and a column $V$, with norms bounded in terms of $\delta$ alone, such that

<a id="equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-2"></a>

$$
E-1\in p^8 A,\qquad F V=p^2 E.
\tag{10.1.2}
$$

 The identical statement holds with $p=w^N$.

**Sharp interpolation on a circle.** For $0<r=|\beta|\le1/2$, put $\rho=r^{1/N}$. The disk interpolation constant of the roots of $\zeta^N=\beta$ is exactly $\rho^{-(N-1)}$. Set

$$
D_N(t)=\sum_{l=0}^{N-1}t^l,\qquad
 C_\zeta(z)=\frac1N D_N(z/\zeta)\frac{D_N(z\bar\zeta)}{D_N(\rho^2)} .
$$

 At the nodes these give the coordinate vectors. By Cauchy–Schwarz and orthogonality on the roots,

$$
\begin{aligned}
 \sum_{\zeta^N=\beta}|C_\zeta(z)|
 &\le \frac{\big(\sum_{l=0}^{N-1}\rho^{-2l}\big)^{1/2}
             \big(\sum_{l=0}^{N-1}\rho^{2l}\big)^{1/2}}
              {D_N(\rho^2)}
 =\rho^{-(N-1)}\le 1/r .
\end{aligned}
$$

 For the reverse inequality prescribe $(\zeta/\rho)^{N-1}$ at the nodes. Project an interpolant onto the Taylor degrees congruent to $N-1$ modulo $N$ by averaging rotations by the $N$-th roots of unity with the corresponding phases. This preserves the data without increasing the norm. Division by $z^{N-1}$ preserves the norm and gives values of modulus $\rho^{-(N-1)}$ at all the nodes. This proves sharpness.

The weight in the second factor of $C_\zeta$ is what keeps the order $1/r$ uniformly in $N$. It does not need to depend analytically on the level parameter, as in [§6.4(vii)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-integrating-local-inverses).

<a id="subsection-contour-formulas-and-determinant-splitting-from-circle-interpolation-to-the-delayed-equation"></a>

### (ii) From circle interpolation to the delayed equation

Solve on each slice $z=\zeta,\ \zeta^N=\beta$, by the disk corona theorem. The solution columns $H_\zeta(w)$ have norm at most $C(\delta)$. Put

$$
W_\beta(z,w)=\sum_{\zeta^N=\beta} C_\zeta(z)H_\zeta(w).
$$

 For $0<|\beta|<1/2$ use $V_\beta=W_\beta$. On $|\beta|=1/2$ use $V_\beta=(p/\beta)^8 W_\beta$ instead. In both cases let

$$
R_\beta=\frac{1-FV_\beta}{\beta-p}.
$$

 The quotient is holomorphic across the slices and the maximum principle as $|z|\uparrow1$ yields

<a id="equation-contour-formulas-and-determinant-splitting-from-circle-interpolation-to-the-delayed"></a>

$$
(\beta-p)R_\beta+F V_\beta=1,\qquad
    {\left\|R_\beta\right\|_{\infty}}+{\left\|V_\beta\right\|_{\infty}}\le C/|\beta|.
\tag{10.1.3}
$$

 The extra factor on the outer circle ensures divisibility by $p^8$ without affecting the uniform estimate.

Use the local parameter disks of [§6.4(vii)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-integrating-local-inverses), with radii $c|\beta|$. The geometric series there preserves $V\in p^8 A^2$ when the center is on the outer circle. Use such centers for the outer-circle integrals. Denote the contour integrals by $J_k(r)$ as before. In particular $E=J_0(1/2)$ satisfies $E-1\in p^8 A$. Indeed on the outer circle

$$
R_\beta\equiv\sum_{j=0}^7 p^j\beta^{-j-1}\pmod{p^8 A}.
$$

 Integrate using closedness of $p^8 A$ by the isometry of multiplication by $p^8$.

The proof of [(6.4.11)](structured-data-and-the-singular-reduction.md#equation-a-singular-inner-function-and-a-complementary-integrating-local-inverses) without the extra pointwise decay gives

<a id="equation-contour-formulas-and-determinant-splitting-from-circle-interpolation-to-the-delayed-2"></a>

$$
J_2(r)-J_2(r/2)=F H_r,\qquad {\left\|H_r\right\|_{\infty}}\le C r .
\tag{10.1.4}
$$

 Indeed the total perimeter is $O(r)$ and each discrepancy has a column lift of norm $O(r^{-2})$ before multiplication by $\beta^2$. Sum over the dyadic circles, using $J_2(r)=O(r^2)$, and integrate $p^2 R_\beta=\beta^2 R_\beta-(\beta+p)(1-FV_\beta)$ on the outer circle. As in [(6.4.12)](structured-data-and-the-singular-reduction.md#equation-a-singular-inner-function-and-a-complementary-the-two-identities-for-the-projection) this gives [(10.1.2)](#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-2). $\square$

The estimate on $E-1$ divided by $p^8$ implies $|E(z,w)-1|\le C|z|^{8N}$. The other coordinate gives the bound $C|w|^{8N}$.

<a id="subsection-contour-formulas-and-determinant-splitting-the-determinant-of-the-two-columns"></a>

### (iii) The determinant of the two columns

Let $L=2N,\ s=z^L,\ t=w^L$. With [(10.1.2)](#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-2) for each coordinate choose columns $V,W$ and scalar functions $E,H$ so that

$$
FV=sE,\quad FW=tH,\quad E-1\in z^{8N} A,\quad H-1\in w^{8N} A,
$$

 all with bounds independent of $N$. Define

$$
d_N=V_1W_2-V_2W_1,\qquad J=(-f_2,f_1)^{\mathsf T}.
$$

 The elementary identity

<a id="equation-contour-formulas-and-determinant-splitting-the-determinant-of-the-two-columns"></a>

$$
s E W-t H V=d_N J
\tag{10.1.5}
$$

 has two consequences. First, $|d_N|\le C(\delta)(|s|+|t|)$. Second, each $f_i d_N$ splits as $s a_i+t b_i$ with bounded coefficients independent of $N$.

**The exact test.** Under [(10.1.1)](#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour), $F$ has a bounded holomorphic right inverse if and only if, along some sequence $N\to\infty$,

<a id="equation-contour-formulas-and-determinant-splitting-the-determinant-of-the-two-columns-2"></a>

$$
d_N=s a_N+t b_N,\qquad
           \sup_N\max({\left\|a_N\right\|_{\infty}},{\left\|b_N\right\|_{\infty}})<\infty .
\tag{10.1.6}
$$

 The test works for any of the uniformly bounded choices above.

Indeed, a splitting $d_N=sa+tb$ gives

$$
s(EW-aJ)=t(HV+bJ).
$$

 Thus the following column is holomorphic and bounded:

<a id="equation-contour-formulas-and-determinant-splitting-the-determinant-of-the-two-columns-3"></a>

$$
G=\frac{EW-aJ}{t}=\frac{HV+bJ}{s},\qquad FG=EH .
\tag{10.1.7}
$$

 For example, $t=w^L$ divides the first numerator for $z\ne0$, and the first $L$ Taylor coefficients in $w$ then vanish for all $z$. Division preserves the supremum norm. A uniform bound along a sequence in [(10.1.6)](#equation-contour-formulas-and-determinant-splitting-the-determinant-of-the-two-columns-2) gives a bounded solution by a normal limit, since $EH\to1$ locally uniformly.

Conversely, if $FG=EH$, both $EW-tG$ and $sG-HV$ belong to the kernel of $F$. Each is a scalar multiple of $J$ with norm of the multiplier bounded by the column norm divided by $\delta$. Divide locally by a nonzero component and use [(10.1.1)](#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour). Substitution in [(10.1.5)](#equation-contour-formulas-and-determinant-splitting-the-determinant-of-the-two-columns) gives the splitting. In particular any fixed right inverse multiplied by $EH$ gives [(10.1.6)](#equation-contour-formulas-and-determinant-splitting-the-determinant-of-the-two-columns-2) for all $N$. $\square$

<a id="subsection-contour-formulas-and-determinant-splitting-where-a-logarithm-can-occur"></a>

### (iv) Where a logarithm can occur

For every $N$ the function $d_N$ has a splitting. Indeed, all of its Taylor coefficients at $z^i w^j$ with $0\le i,j<L$ vanish. By [(10.1.5)](#equation-contour-formulas-and-determinant-splitting-the-determinant-of-the-two-columns) this is true of both $f_i d_N$, and one of the $f_i$ is invertible as a power series at zero. Equivalently, work in ${\mathbb C}[z,w]/(z^L,w^L)$. If $P_{<L}$ denotes truncation of the $z$ series below degree $L$, we can take

$$
b=\frac{P_{<L}d_N}{w^L},\qquad
       a=\frac{d_N-P_{<L}d_N}{z^L}.
$$

 Both norms are $O_\delta(1+\log L)$. Truncation is convolution in the $z$ variable with $1+\cdots+\zeta^{L-1}$, whose $L^1$ norm on the circle with normalized length is $O(1+\log L)$ by integration of $\min(L,2/|1-\zeta|)$.

<a id="example-a-logarithm-in-the-triangular-split"></a>

#### Example 10.1.2. A logarithm in the triangular split

 For positive integers $L$ set

<a id="equation-contour-formulas-and-determinant-splitting-where-a-logarithm-can-occur"></a>

$$
D_L=z^L w^L\sum_{j=1}^{L}
                   \frac{(z/w)^j-(w/z)^j}{j},
\tag{10.1.8}
$$

 a polynomial of total degree $2L$. It has bounded norm independently of $L$. On the torus this follows from boundedness of the partial sums of $\sum_{j\ge1}\sin(j\theta)/j$. For $0<|\theta|\le\pi$, split at $j=1/|\theta|$, using $|\sin(j\theta)|\le j|\theta|$ below and summation by parts with the geometric sum bound above. Homogeneity then gives

$$
|D_L(z,w)|\le C\max(|z|,|w|)^{2L}.
$$

 Nevertheless in every splitting $D_L=z^L a+w^L b$, the homogeneous part of $a$ of degree $L$ has to be $\lambda w^L+\sum_{j=1}^L z^j w^{L-j}/j$. Evaluate at $(0,1)$ and $(1,1)$. The homogeneous projection is contractive by simultaneous rotation, so ${\left\|a\right\|_{\infty}}\ge\tfrac12\sum_{j=1}^{L}1/j$.

Thus neither the missing Taylor coefficients nor the size bound from [(10.1.5)](#equation-contour-formulas-and-determinant-splitting-the-determinant-of-the-two-columns) gives the uniform estimate. Example [(10.1.8)](#equation-contour-formulas-and-determinant-splitting-where-a-logarithm-can-occur) cannot serve as the determinant in [(10.1.5)](#equation-contour-formulas-and-determinant-splitting-the-determinant-of-the-two-columns) for uniformly bounded data satisfying [(10.1.1)](#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour). Indeed the degree $2L$ part of one $f_i D_L$ is $f_i(0) D_L$ with $|f_i(0)|\ge\delta$, contradicting the uniform splitting of that product.

<a id="subsection-contour-formulas-and-determinant-splitting-the-corresponding-exterior-algebra-test"></a>

### (v) The corresponding exterior algebra test

Now take any finite row $F=(f_1,\ldots,f_m)$ with the same bounds as in [(10.1.1)](#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour), using the maximum over all $m$ entries. The proof of [(10.1.2)](#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-2) works unchanged for $m$ entries, with constants depending also on $m$. Use the resulting $s,t,E,H,V,W$ as in [§10.1(iii)](#subsection-contour-formulas-and-determinant-splitting-the-determinant-of-the-two-columns).

Write $\iota_F$ for contraction by the linear form $F$ on exterior powers of $A^m$. On a vector $v$ this is $Fv$. On products it is determined by

$$
\iota_F(v\wedge X)=(Fv)X-v\wedge\iota_F X,\qquad \iota_F^2=0 .
$$

 Use the maximum norm of the coefficients in the usual exterior bases.

<a id="criterion-exact-test-for-the-full-problem"></a>

#### Criterion 10.1.3. Exact test for the full problem

 For a given row, a bounded right inverse exists if and only if along some sequence $N\to\infty$ one has

<a id="equation-contour-formulas-and-determinant-splitting-the-corresponding-exterior-algebra-test"></a>

$$
V\wedge W=s A_N+t B_N+\iota_F C_N,
\tag{10.1.9}
$$

 with uniformly bounded $A_N,B_N$ of exterior degree 2 and $C_N$ of degree 3. The last term vanishes when $m=2$.

For sufficiency apply $\iota_F$ in [(10.1.9)](#equation-contour-formulas-and-determinant-splitting-the-corresponding-exterior-algebra-test) to obtain

$$
s(EW-\iota_F A_N)=t(HV+\iota_F B_N).
$$

 Use exactly the division in [(10.1.7)](#equation-contour-formulas-and-determinant-splitting-the-determinant-of-the-two-columns-3) and pass to a normal limit. For necessity, given $F G_0=1$, expand the right side of

$$
V\wedge W=\iota_F(G_0\wedge V\wedge W)
              +G_0\wedge(s E W-t H V).
$$

 All required norms are bounded. This proves the assertion. $\square$

**Interpretation.** The entries of $V,W$ come from circle interpolation and bounded contour integrals. In [(10.1.9)](#equation-contour-formulas-and-determinant-splitting-the-corresponding-exterior-algebra-test) the remaining division involves a two-vector modulo the image of a three-vector. The scalar statement for $m=2$ uses all the information in [(10.1.5)](#equation-contour-formulas-and-determinant-splitting-the-determinant-of-the-two-columns), including its factorization. Nothing in the argument proves that [(10.1.9)](#equation-contour-formulas-and-determinant-splitting-the-corresponding-exterior-algebra-test) has uniformly bounded coefficients under the pointwise lower bound alone.

<a id="subsection-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm"></a>

### (vi) An exact solution with one logarithm

Keep an arbitrary $m$ as in [§10.1(v)](#subsection-contour-formulas-and-determinant-splitting-the-corresponding-exterior-algebra-test). Use just the first coordinate, writing $E_N,V_N$ for [(10.1.2)](#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-2) and $U_N=(1-E_N)/z^{8N}$. All three have uniform bounds. The difference between two scales now has a lift with a high order zero in $z$:

<a id="equation-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm"></a>

$$
\begin{aligned}
     E_{2N}-E_N &= F D_N,\\
     D_N &= z^{4N} U_N V_{2N}-z^{14N} U_{2N} V_N,\\
     |D_N(z,w)|&\le C |z|^{4N}.
 \end{aligned}
\tag{10.1.10}
$$

 Indeed expand $E_{2N}(1-E_N)-E_N(1-E_{2N})$. Here $D_N$ denotes a column, unrelated to the interpolation polynomial of [§10.1(i)](#subsection-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-argument).

**The first scale.** There exists $G_1$ with $F G_1=E_1$ and ${\left\|G_1\right\|_{\infty}}\le C$. Choose a disk corona solution $P(w)$ for $F(0,w)$. Write $r=1-FP$, so $r=z r_1$ with $r_1$ bounded by a constant depending only on $m,\delta$. Then

$$
G_1=E_1(1+r)P+r_1^2 V_1
$$

 works by [(10.1.2)](#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-2). Define $G_{2N}=G_N+D_N$ at successive dyadic indices. Thus $FG_N=E_N$ and ${\left\|G_N\right\|_{\infty}}\le C(1+\log N)$ there.

**A holomorphic limit.** Equation [(10.1.10)](#equation-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm) gives a locally uniform limit $G=G_1+\sum_{j\ge0}D_{2^j}$, with

<a id="equation-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm-2"></a>

$$
FG=1,\qquad |G(z,w)|\le
       C\left(1+\log\frac1{1-|z|}\right).
\tag{10.1.11}
$$

 Count the terms with $2^j(1-|z|)\le1$, and use exponential decay for the others. Switching the variables gives a possibly different solution with the corresponding estimate in $w$. Each construction is uniform up to the whole boundary in the unused variable. A common constant bound for either sequence of partial solutions, or a uniform bound for other columns solving $FG_N=E_N$ on a subsequence, would give the desired conclusion by normal families.

<a id="section-angular-differences-and-an-obstruction-on-the-ball"></a>

## 10.2. Angular differences and an obstruction on the ball

A change of variables encodes a sequence of rows in one row. The criterion then measures one angular difference by a logarithmic integral along a subsequence. The obstruction on the ball illustrates the dependence on the underlying domain.

<a id="subsection-angular-differences-and-an-obstruction-on-an-isometric-obstruction-in-the-quotient"></a>

### (i) An isometric obstruction in the quotient

The next two criteria use [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) to encode many problems in a single row. We use either one of the following pairs of maps:

<a id="equation-angular-differences-and-an-obstruction-on-the-an-isometric-obstruction-in-the-quotient"></a>

$$
\begin{array}{c|c|c|c}
 & S^\circ(z,w)& A_k(z,w)& Z(z,w)\\ \hline
 {\rm I} &\exp(-(1+w)/(1-w)) &(z,\varphi_k(w))&z\\
 {\rm II}&S(z,w)&(\varphi_k(z),\varphi_k(w))&\Psi(z)
\end{array}
\tag{10.2.1}
$$

 Here $\varphi_k$ is the one-coordinate map in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices), and $\Psi$ is as in [§6.6(i)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-a-test-in-the-direction-across-the-diagonal). Case I is the coordinate version of the rescaling in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). In both cases

$$
S^\circ\circ A_k\longrightarrow0,\qquad
               Z\circ A_k\longrightarrow z
$$

 uniformly on compact sets. We give the proofs for both cases at once.

**A necessary and sufficient condition.** Fix either case. The full bidisk corona theorem is equivalent to the following assertion for every finite row $B$ in $A$ with $\inf_x\max_j|B_j(x)|>0$. There is a nonzero $h\in{H^\infty}({\mathbb D})$ with

<a id="equation-angular-differences-and-an-obstruction-on-the-an-isometric-obstruction-in-the-quotient-2"></a>

$$
\operatorname{dist}_A(h(Z),(S^\circ,B))
                       <{\left\|h\right\|_{\infty}} .
\tag{10.2.2}
$$

 Even the strict inequality suffices. In case I one could in particular try to find any nonzero one-variable function $h(z)$ in the norm closure of the ideal $BA^m$.

If the bidisk corona theorem fails, for some single row $B$ having the pointwise lower bound, the map from ${H^\infty}({\mathbb D})$ to $A/\overline{(S^\circ,B)}$ induced by $h\mapsto h(Z)$ is an isometric algebra embedding. This statement uses the same row for *every* $h$. The elementary upper bound on the quotient norm is ${\left\|h\right\|_{\infty}}$.

**One implication.** If the bidisk corona theorem holds, we can use $h=1$. The converse follows by inserting copies of rotations and automorphisms, as we now show.

<a id="subsection-angular-differences-and-an-obstruction-on-encoding-the-disk-automorphisms"></a>

### (ii) Encoding the disk automorphisms

For a countable list of disk maps $q_k$ put

$$
P(z,w)=\sum_{k\ge1}\psi_k(w)\,q_k(Z(z,w)),\qquad
   \Theta(z,w)=(P(z,w),\Psi(w)).
$$

 Use the weights of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices), now applied to $w$. These sums converge uniformly on compact sets, and $\Theta$ maps the bidisk to itself. Along any subsequence for which $q_k\to q$ locally uniformly with values of the limit in the disk, one has

<a id="equation-angular-differences-and-an-obstruction-on-the-encoding-the-disk-automorphisms"></a>

$$
\Theta\circ A_k\longrightarrow(q(z),w).
\tag{10.2.3}
$$

 Indeed the $k$-th weight tends to 1 on those compact sets, and the sum of moduli of the other weights tends to zero. Cauchy's estimate gives uniform continuity of the disk maps on any fixed smaller disk.

Take an arbitrary corona row $F$, and let $B=F\circ\Theta$. Choose the list of $q_k$ so that all disk automorphisms occur as locally uniform subsequential limits, by repeating a countable dense set. Then $B$ has the pointwise lower bound of $F$. Suppose [(10.2.2)](#equation-angular-differences-and-an-obstruction-on-the-an-isometric-obstruction-in-the-quotient-2) holds. Write

$$
{\left\|h(Z)-S^\circ U-BV\right\|_{\infty}}\le\epsilon<{\left\|h\right\|_{\infty}}
$$

 for bounded holomorphic $U,V$, and fix $a\in{\mathbb D}$ with $|h(a)|>\epsilon$.

For any automorphism $\tau$, pass to [(10.2.3)](#equation-angular-differences-and-an-obstruction-on-the-encoding-the-disk-automorphisms) with $q=\tau^{-1}$. Taking a normal limit of $V\circ A_k$ and substituting $\tau(z)$ in its first coordinate gives a column $G_\tau$ with

$$
{\left\| h(\tau(z))-F G_\tau \right\|_{\infty}}\le\epsilon,\qquad
   {\left\|G_\tau\right\|_{\infty}}\le{\left\|V\right\|_{\infty}} .
$$

 Let $\eta_a$ be a disk automorphism with $\eta_a(0)=a$. Average over $\tau(z)=\eta_a(\lambda z)$ with $\lambda^l=1$. As $l\to\infty$ the averaged scalar functions converge locally uniformly to $h(a)$ by the power series of $h\circ\eta_a$. A normal limit of the averaged columns satisfies ${\left\|h(a)-F G\right\|_{\infty}}\le\epsilon$. Thus $FG$ is invertible, giving a bounded solution. This proves the equivalence and the isometric obstruction. $\square$

<a id="subsection-angular-differences-and-an-obstruction-on-one-angular-step-instead-of-a-norm-estimate"></a>

### (iii) One angular step instead of a norm estimate

Use [(10.2.1)](#equation-angular-differences-and-an-obstruction-on-the-an-isometric-obstruction-in-the-quotient) and an $m$-entry row $B$ with the pointwise lower bound of [§10.2(i)](#subsection-angular-differences-and-an-obstruction-on-an-isometric-obstruction-in-the-quotient). We allow solutions of

<a id="equation-angular-differences-and-an-obstruction-on-the-one-angular-step-instead-of-a"></a>

$$
S^\circ U + B V = 1
\tag{10.2.4}
$$

 with holomorphic coefficients that may be unbounded. Require only that $(S^\circ U)\circ A_k\to0$ uniformly on compact subsets. A bounded $U$ always suffices, and $U=0$ is allowed.

For $N\ge2$, define

$$
L=m^2+1,\qquad r_N=\mathrm e^{-1/N},\qquad
    \gamma_N=\frac{2\pi}{L N},\qquad V^{(k)}=V\circ A_k .
$$

 For $\xi\in{\mathbb T}$ let

$$
d_N(\xi)=\sup_{\substack{k\ge N\\ |w|\le r_N}}
   \left|V^{(k)}(r_N\mathrm e^{i\gamma_N}\xi,w)-
                         V^{(k)}(r_N\xi,w)\right| .
$$

 These are measurable extended nonnegative functions by continuity and countability. Write $dm$ for normalized arc length.

<a id="theorem-one-angular-step-instead-of-a-norm-estimate"></a>

#### Theorem 10.2.1.

 In either case of [(10.2.1)](#equation-angular-differences-and-an-obstruction-on-the-an-isometric-obstruction-in-the-quotient), the full bidisk problem is equivalent to the existence for each such $B$ of some solution as above satisfying

<a id="equation-angular-differences-and-an-obstruction-on-the-one-angular-step-instead-of-a-2"></a>

$$
\liminf_{N\to\infty}\int_{\mathbb T} \log(1+d_N)\,dm<\infty .
\tag{10.2.5}
$$

 There is no requirement of a common numerical bound across different rows. The necessity is immediate on taking $U=0$ and $V$ bounded.

**Two consequences.** A sufficient estimate on $V$ would be $\sup_{z,w}(1-|z|^2)|\partial_z V(z,w)|<\infty$. Indeed this bound is invariant under $A_k$ and controls the difference by integration over an arc of length $r_N\gamma_N$. In case I, [(10.1.11)](#equation-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm-2) already yields $U=0$ and

$$
\int_{\mathbb T}\log(1+d_N)\,dm
              \le \log\bigl(1+C(1+\log N)\bigr).
$$

 This follows from $1-r_N\ge1/(2N)$. The upper bound can still diverge, so this is short of [(10.2.5)](#equation-angular-differences-and-an-obstruction-on-the-one-angular-step-instead-of-a-2).

<a id="subsection-angular-differences-and-an-obstruction-on-several-tests-in-one-equation"></a>

### (iv) Several tests in one equation

Normalize an arbitrary corona row $F$ as in [§10.1(v)](#subsection-contour-formulas-and-determinant-splitting-the-corresponding-exterior-algebra-test). Let $E_{ab}$ be the $m\times m$ matrix with entry 1 at $(a,b)$ and zero elsewhere. Number the $m^2$ pairs in any order, writing $E_j=E_{a_j b_j}$. Set

$$
Q_N(z)=I+\epsilon\sum_{j=1}^{L-1} z^{jN} E_j,\qquad
     \epsilon=\frac1{4m^2},\qquad \rho_N=1-N^{-1/2}.
$$

 Every such matrix is within $1/4$ of the identity in both the row-sum and column-sum norms. The same is true of the identity plus any sum of the perturbations with scalar coefficients of total absolute value at most one. In particular all these matrices are uniformly invertible.

**The row to which [(10.2.5)](#equation-angular-differences-and-an-obstruction-on-the-one-angular-step-instead-of-a-2) will be applied.** List the pairs $(N,\lambda)$, $N\ge2,\ \lambda^N=1$, repeating each pair infinitely often. At index $k$ use $q_k(u)=\rho_{N_k}\lambda_k u$ in [(10.2.3)](#equation-angular-differences-and-an-obstruction-on-the-encoding-the-disk-automorphisms). Define

$$
Q(z,w)=I+\sum_{k\ge1}\psi_k(w)
                    \bigl(Q_{N_k}(Z(z,w))-I\bigr),\qquad
 B=(F\circ\Theta)Q .
$$

 The small perturbation bound gives a positive lower bound for $B$. Along the indices assigned to the fixed pair $(N,\lambda)$,

<a id="equation-angular-differences-and-an-obstruction-on-the-several-tests-in-one-equation"></a>

$$
B\circ A_k\longrightarrow
       B_{N,\lambda}(z,w):=F(\rho_N\lambda z,w)Q_N(z)
\tag{10.2.6}
$$

 on compact sets. Here $N$ is fixed before passing to this limit. Use [(10.2.4)](#equation-angular-differences-and-an-obstruction-on-the-one-angular-step-instead-of-a)–[(10.2.5)](#equation-angular-differences-and-an-obstruction-on-the-one-angular-step-instead-of-a-2) for this single $B$.

For each fixed pair choose one of its indices $k\ge N$ sufficiently large that on the closed bidisk of radius $r_N$,

<a id="equation-angular-differences-and-an-obstruction-on-the-several-tests-in-one-equation-2"></a>

$$
|B\circ A_k-B_{N,\lambda}|\le 1/N,\qquad
       |(S^\circ U)\circ A_k|\le 1/N .
\tag{10.2.7}
$$

 No limit or bound on the values of $V^{(k)}$ has been assumed in making this choice. The next calculation bounds these values on a circle using only their differences there.

<a id="subsection-angular-differences-and-an-obstruction-on-recovering-a-column-from-its-differences"></a>

### (v) Recovering a column from its differences

For $\xi\in{\mathbb T}$ put

$$
x_l=r_N\xi\mathrm e^{il\gamma_N},\quad 0\le l<L,\qquad
  W_N(\xi)=1+\sum_{l=0}^{L-1}d_N(\xi\mathrm e^{il\gamma_N}).
$$

 Fix $|w|\le r_N$, and write $v_l=V^{(k)}(x_l,w)$, $F_0=F(\rho_N\lambda x_0,w)$. We have $|v_l-v_0|\le W_N(\xi)$ by the definition of $d_N$. Cauchy's estimate in $z$, applied at radius at most $\rho_N$, gives

$$
|F(\rho_N\lambda x_l,w)-F_0|
         \le \frac{2\pi}{N(1-\rho_N)}
         =\frac{2\pi}{\sqrt N}.
$$

 Insert these estimates and [(10.2.7)](#equation-angular-differences-and-an-obstruction-on-the-several-tests-in-one-equation-2) in the equation at $x_l$ to obtain

<a id="equation-angular-differences-and-an-obstruction-on-the-recovering-a-column-from-its-differences"></a>

$$
|F_0 Q_N(x_l)v_0-1|
       \le C_m W_N(\xi)+C_m N^{-1/2}|v_0| .
\tag{10.2.8}
$$

Take the discrete Fourier coefficient of the left-hand expression inside the absolute value at frequency $j$, $1\le j<L$, with normalization $1/L$. Since $r_N^N=\mathrm e^{-1}$ and $N\gamma_N=2\pi/L$, it equals

$$
\epsilon\mathrm e^{-j}\xi^{jN}(F_0)_{a_j}(v_0)_{b_j}.
$$

 By [(10.2.8)](#equation-angular-differences-and-an-obstruction-on-the-recovering-a-column-from-its-differences) its modulus is bounded by the same right side. Choose $a$ with $|(F_0)_a|\ge\delta$ and use all $m$ pairs $(a,b)$. For all sufficiently large $N$ the term involving $N^{-1/2}|v_0|$ can be absorbed, giving

<a id="equation-angular-differences-and-an-obstruction-on-the-recovering-a-column-from-its-differences-2"></a>

$$
|V^{(k)}(r_N\xi,w)|\le C(m,\delta)W_N(\xi)
                      \qquad (|w|\le r_N).
\tag{10.2.9}
$$

 All constants here are independent of the choice of the root $\lambda$.

Choose a subsequence $N\to\infty$ on which the integrals in [(10.2.5)](#equation-angular-differences-and-an-obstruction-on-the-one-angular-step-instead-of-a-2) are bounded by $M$. Since $1+\sum x_l\le\prod(1+x_l)$ for nonnegative real numbers, we have $\int_{\mathbb T}\log W_N\,dm\le L M$ along that subsequence.

<a id="subsection-angular-differences-and-an-obstruction-on-a-scalar-outer-function-removes-the-weight"></a>

### (vi) A scalar outer function removes the weight

Use the disk outer function

$$
h_N(z)=\exp\left(-\int_{\mathbb T}
              \frac{\xi+z}{\xi-z}\log W_N(\xi)\,dm(\xi)\right).
$$

 It is bounded by one and $h_N(0)\ge\mathrm e^{-LM}$. Its boundary modulus equals $1/W_N$ almost everywhere, by the boundary convergence of the Poisson integral. For each $\lambda^N=1$ use its index in [(10.2.7)](#equation-angular-differences-and-an-obstruction-on-the-several-tests-in-one-equation-2) and set

$$
T_{N,\lambda}(z,w)=
       h_N(z) Q_N(r_N z)V^{(k)}(r_N z,r_N w).
$$

 The bound [(10.2.9)](#equation-angular-differences-and-an-obstruction-on-the-recovering-a-column-from-its-differences-2) gives a uniform supremum bound for $T_{N,\lambda}$ on the bidisk. Indeed, for each fixed $w$ the other factors are holomorphic across the closed $z$ disk, so the boundary bound extends to the disk by the $H^\infty$ maximum principle. The same argument bounds $h_N(z)V^{(k)}(r_N z,r_N w)$.

Consequently [(10.2.4)](#equation-angular-differences-and-an-obstruction-on-the-one-angular-step-instead-of-a), [(10.2.6)](#equation-angular-differences-and-an-obstruction-on-the-several-tests-in-one-equation) and [(10.2.7)](#equation-angular-differences-and-an-obstruction-on-the-several-tests-in-one-equation-2) give

$$
{\left\| F(\rho_N r_N\lambda z,r_N w) T_{N,\lambda}(z,w)-h_N(z)\right\|_{\infty}}
            \le C(m,\delta)/N .
$$

 Substitute $\bar\lambda z$ for $z$ and average over the $N$-th roots of unity. The left row becomes $F(\rho_N r_N z,r_N w)$ independently of $\lambda$. The averaged scalar right side differs from $h_N(0)$ on $|z|\le r<1$ by at most

$$
\frac{r^N}{1-r^N},
$$

 since only multiples of $N$ survive and all Taylor coefficients have modulus at most one.

Pass to a subsequence on which $h_N(0)\to c\ge\mathrm e^{-LM}$ and the averaged columns converge locally uniformly to a bounded holomorphic $T$. Then $FT=c$, so $T/c$ solves the original equation. This proves the sufficiency of [(10.2.5)](#equation-angular-differences-and-an-obstruction-on-the-one-angular-step-instead-of-a-2). $\square$

In this argument the outer function may change at each scale. Sharing one majorant $W_N$ among the rotations at that scale is essential to the final averaging.

<a id="subsection-angular-differences-and-an-obstruction-on-why-a-bloch-estimate-would-be-decisive"></a>

### (vii) Why a Bloch estimate would be decisive

The following comparison helps assess whether existing derivative estimates can close the preceding argument. It is separate from the bidisk proofs. Write $\mathbb B^n$ for the Euclidean ball and use the radial Bloch seminorm

$$
[G]_{\rm rad}=\sup_{\|\xi\|_2=1,\ |\zeta|<1}
             (1-|\zeta|^2)\left|\frac{d}{d\zeta}G(\zeta\xi)\right|.
$$

 Suppose every normalized $m$-entry corona row on $\mathbb B^n$ has a holomorphic solution with $[G]_{\rm rad}\le C(n,m,\delta)$. Then every such row has a bounded holomorphic solution with a uniform bound. The reverse implication follows by Cauchy's estimate.

**Polynomials for testing every direction.** We first construct a fixed number $J$, depending on $n$, of homogeneous polynomials of prescribed integer degrees in $[N,2N]$, bounded by a common constant on the ball. Their maximum modulus on the sphere is bounded below by a positive constant independent of $N$. We only require large $N$.

Work on the sphere modulo phases, with distance $d(\xi,\eta)=\min_{|\lambda|=1}\|\xi-\lambda\eta\|_2$. Use a maximal $N^{-1/2}$-separated set of centers. The number within $R/\sqrt N$ of a point is at most $C_n(1+R)^{2n}$. Indeed rotate the representatives to the closest ones and use Euclidean packing in $\mathbb R^{2n}$. Color the centers using finitely many colors so that centers of the same color are at distance at least $A/\sqrt N$, for a fixed large $A$. The stated counting bound permits a greedy coloring using $J=J(n,A)$ colors.

For color $j$ and assigned degree $d_j$, sum $\langle x,\eta\rangle^{d_j}$ over its centers $\eta$, with the inner product linear in $x$. Each summand at $\xi$ has modulus at most $\exp(-N d(\xi,\eta)^2/2)$. Summing on distance shells gives the uniform upper bound. For the color of a nearest center, that term has modulus at least $(1-1/(2N))^{2N}\ge1/4$. All others of that color together have modulus at most $1/8$ by choosing $A$ large in the same summable shell estimate. Thus the claimed lower bound holds.

<a id="subsection-angular-differences-and-an-obstruction-on-sampling-on-a-short-arc-in-the-ball"></a>

### (viii) Sampling on a short arc in the ball

Assign one color family to each ordered pair $(a,b)$ of matrix indices. List the resulting $Jm^2$ polynomials $P_{j,N}$, let $L=1+Jm^2$, and put $M=\lfloor N/L\rfloor$. Assign degrees $N+jM$, $1\le j<L$, taking $N$ a multiple of $L$. Use

$$
Q_N=I+\epsilon\sum_{j=1}^{L-1}P_{j,N} E_{a_j b_j}
$$

 with $\epsilon>0$ sufficiently small depending only on $n,m$ so that the row-sum and column-sum norms of the perturbation are below $1/4$. Apply the proposed Bloch estimate to $F(\rho_N x)Q_N(x)$ after constant normalization, where $F$ is any normalized corona row and $\rho_N=1-N^{-1/2}$. Write $G_N$ for a solution with the resulting uniform seminorm bound.

For a unit vector $\xi$ put $x_l=r_N\mathrm e^{2\pi i l/N}\xi$, $0\le l<L$, with $r_N=\mathrm e^{-1/N}$ as before. The Bloch bound on the line through $\xi$ implies $|G_N(x_l)-G_N(x_0)|\le C$. The change of $F(\rho_N x_l)$ is $O_{m,n}(N^{-1/2})$. Set $F_0=F(\rho_N x_0)$ and $v_0=G_N(x_0)$. Just as in [(10.2.8)](#equation-angular-differences-and-an-obstruction-on-the-recovering-a-column-from-its-differences),

$$
|F_0 Q_N(x_l)v_0-1|\le C+C' N^{-1/2}|v_0|.
$$

 Now the Fourier coefficient at frequency $j$ is

$$
\epsilon\,r_N^{N+jM}P_{j,N}(\xi)\,(F_0)_{a_j}(v_0)_{b_j},
$$

 since $\exp(2\pi i l (N+jM)/N)=\exp(2\pi i l j/L)$. The radial factor is at least $\mathrm e^{-2}$. Choose $a$ with $|(F_0)_a|\ge\delta$ and for each $b$ use a color where the polynomial has modulus at least $1/8$. Absorption gives $|G_N(r_N\xi)|\le C$, independently of $\xi,N$ for large $N$. By the maximum principle $Q_N G_N$ is bounded on $r_N\mathbb B^n$ by a common constant. Take a normal limit to obtain a bounded solution for $F$. $\square$

This is an implication. To apply it, a derivative estimate is needed for the actual holomorphic solution of the modified row.

<a id="subsection-angular-differences-and-an-obstruction-on-the-formula-for-two-invertible-entries"></a>

### (ix) The formula for two invertible entries

Theorem 1 of Costea, Sawyer and Wick (2010) [[14]](../references.md#ref-costea-sawyer-wick) states a uniform $BMOA$ estimate on the ball. Such an estimate would suffice in [§10.2(vii)](#subsection-angular-differences-and-an-obstruction-on-why-a-bloch-estimate-would-be-decisive). Here we test the particular construction in their Section 4, (4.1)–(4.2) [[14]](../references.md#ref-costea-sawyer-wick). The calculation below concerns that construction alone. It does not disprove the existence of a different solution with the claimed bound.

Let $s>n$ be an integer, and use the degree-zero Charpentier solution operator $C^{0,0}_{n,s}$ in that formula. For a smooth function $u$ of $x_1$ alone, its defining construction from the $s$-dimensional ball gives, on the first coordinate line,

$$
C^{0,0}_{n,s}({\bar\partial} u)(r,0,\ldots,0)=u(r)-P_k u(r),\qquad k=s-1,
$$

<a id="equation-angular-differences-and-an-obstruction-on-the-the-formula-for-two-invertible-entries"></a>

$$
P_k u(r)=\frac{k}{\pi}\int_{\mathbb D}
       \frac{(1-|\zeta|^2)^{k-1}}{(1-r\bar\zeta)^{k+1}}\,
                       u(\zeta)\,dA(\zeta).
\tag{10.2.10}
$$

 Indeed, extend the input independently of the extra variables and evaluate with those variables zero, as in their Section 2.3. The scalar Cauchy formula of Charpentier (1980), (1.4) [[12]](../references.md#ref-charpentier), subtracts the Szegő projection on the $s$-ball from the original function. The first coordinate of normalized sphere measure there has density $(s-1)(1-|\zeta|^2)^{s-2}/\pi$, yielding [(10.2.10)](#equation-angular-differences-and-an-obstruction-on-the-the-formula-for-two-invertible-entries).

For a nonvanishing pair of entries $g=(g_1,g_2)$ depending on $x_1$, write $\Omega=\bar g^{\mathsf T}/|g|_2^2$ and $u=\Omega_2/g_1$. The second entry of (4.1) for right side 1 is

<a id="equation-angular-differences-and-an-obstruction-on-the-the-formula-for-two-invertible-entries-2"></a>

$$
f_2=\Omega_2-g_1 C^{0,0}_{n,s}({\bar\partial} u)
                        =g_1 P_k u
\tag{10.2.11}
$$

 on the line. To check the first equality, the only skew component is determined by $g_1\,{\bar\partial} u={\bar\partial}\Omega_2$. All exterior powers of degree at least 3 vanish. The order of multiplication and integration in [(10.2.11)](#equation-angular-differences-and-an-obstruction-on-the-the-formula-for-two-invertible-entries-2) will matter.

<a id="subsection-angular-differences-and-an-obstruction-on-logarithmic-growth-of-the-projection"></a>

### (x) Logarithmic growth of the projection

Take $\tau>0$, $H(\zeta)=(1-\zeta)^{i\tau}$ with the logarithm on the right half-plane, and

$$
g=(H^{-1/2},H^{1/2}),\qquad
       u=\frac{|H|^2}{1+|H|^2}.
$$

 All powers use this same branch. Both entries and their reciprocals are bounded. A common positive rescaling to normalize the row changes the solution formula by the reciprocal constant. In polar coordinates $1-\zeta=\rho\mathrm e^{i\theta}$ we have $u=U_\tau(\theta)=(1+\mathrm e^{2\tau\theta})^{-1}$.

For $t=1-r\downarrow0$, direct integration in [(10.2.10)](#equation-angular-differences-and-an-obstruction-on-the-the-formula-for-two-invertible-entries) gives

<a id="equation-angular-differences-and-an-obstruction-on-the-logarithmic-growth-of-the-projection"></a>

$$
P_k u(r)=c_k(\tau)\log(1/t)+O_{k,\tau}(1),
\qquad
   c_k(\tau)=\frac{k}{\pi}
     \int_{-\pi/2}^{\pi/2}
      (2\cos\theta)^{k-1}\mathrm e^{i(k+1)\theta}U_\tau(\theta)\,d\theta .
\tag{10.2.12}
$$

 For the details, write $a=2\cos\theta$. The radial integrand apart from $kU_\tau/\pi$ is

$$
\frac{\rho^k(a-\rho)^{k-1}}
                    {(t+(1-t)\rho\mathrm e^{-i\theta})^{k+1}},
                      \qquad 0<\rho<a .
$$

 The part $\rho<t$ contributes $O_k(1)$ uniformly in $\theta$. For $t\le\rho<a$ the integrand equals

$$
\frac{a^{k-1}\mathrm e^{i(k+1)\theta}}{\rho}
                             + O_k(1+t/\rho^2).
$$

 Indeed $|t+(1-t)\rho\mathrm e^{-i\theta}|\ge c(t+\rho)$ since $\cos\theta\ge0$, and the numerator changes by $O_k(\rho)$ when replacing $(a-\rho)^{k-1}$ by $a^{k-1}$ after factoring out $\rho^k$. Integrate the main term using $\log(a/t)$ for $a\ge t$. The remaining angular error is bounded by integrability of $|\log(2\cos\theta)|$, including the omitted angles with $a<t$ where $\log(1/t)\le|\log a|$.

<a id="subsection-angular-differences-and-an-obstruction-on-failure-of-the-radial-derivative-bound"></a>

### (xi) Failure of the radial derivative bound

There is a single $\tau>0$ for which $c_k(\tau)\ne0$ for all positive integers $k$. Each $c_k$ is real analytic in $\tau$ on the real axis, by the integral over a compact interval. Moreover

$$
c_k(0)=0,\qquad c_k'(0)=-i/4 .
$$

 Indeed expand

$$
(2\cos\theta)^{k-1}\mathrm e^{i(k+1)\theta}
       =\sum_{j=1}^k \binom{k-1}{j-1}\mathrm e^{2ij\theta}
$$

 and use $U_0=1/2$, $\partial_\tau U_\tau|_0=-\theta/2$, $\int_{-\pi/2}^{\pi/2}\theta\mathrm e^{2ij\theta}\,d\theta =-i\pi(-1)^j/(2j)$, and $\sum_{j=1}^k \binom{k-1}{j-1}(-1)^j/j=-1/k$. Avoid the countable union of the discrete zero sets.

For this choice, [(10.2.11)](#equation-angular-differences-and-an-obstruction-on-the-the-formula-for-two-invertible-entries-2)–[(10.2.12)](#equation-angular-differences-and-an-obstruction-on-the-logarithmic-growth-of-the-projection) read

$$
f_2(1-t)=t^{-i\tau/2}\big(c_k(\tau)\log(1/t)+O(1)\big).
$$

 Choose $0<b<1$ with $b^{-i\tau/2}\ne1$. The difference between this expression at $t$ and at $bt$ is unbounded as $t\downarrow0$. A finite radial Bloch bound would control the difference by a constant times $\log(1/b)$. To use only smooth inputs, replace $H(\zeta)$ by $H(R\zeta)$ for $R<1$. All row bounds are uniform as $R\uparrow1$. For fixed interior $r$, [(10.2.11)](#equation-angular-differences-and-an-obstruction-on-the-the-formula-for-two-invertible-entries-2) tends to the displayed construction by dominated convergence in [(10.2.10)](#equation-angular-differences-and-an-obstruction-on-the-the-formula-for-two-invertible-entries), so uniform Bloch bounds for these smooth inputs are impossible as well.

**Connection with (4.2).** For the holomorphic sum in (4.1), the estimates in (4.2) would give a Carleson measure

$$
d\mu(x)=(1-|x|^2)|\partial f(x)|^2\,dV(x).
$$

 Near $(1-t,0,\ldots,0)$, a polydisk of radii $ct,c\sqrt t,\ldots,c\sqrt t$ for small $c$ lies in a tent of mass $O(t^n)$ for this measure. Its volume is comparable to $t^{n+1}$, and $1-|x|^2$ to $t$. The submean inequality for $|\partial_1 f_2|^2$ therefore gives the excluded derivative bound $O(1/t)$. This is why the cited construction cannot supply the estimate required here. The example itself has the bounded solution $(1/g_1,0)^{\mathsf T}$. $\square$

<a id="section-approach-regions-and-boundary-correction"></a>

## 10.3. Approach regions and boundary correction

One can replace a bound depending on the small exponent by a pointwise estimate depending on the angle of approach. The improvement on each fixed sector does not control all directions at once. The two slice solutions exhibit the common analytic correction that would be needed.

<a id="subsection-approach-regions-and-boundary-correction-a-bound-that-depends-on-the-angle-of-approach"></a>

### (i) A bound that depends on the angle of approach

Return to [(6.4.1)](structured-data-and-the-singular-reduction.md#equation-a-singular-inner-function-and-a-complementary) and use $Q,X={\operatorname{Re}} Q$ from [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices)–[§6.4(x)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-a-single-ideal-membership-question). We can remove the small parameter $t$ in [(6.4.3)](structured-data-and-the-singular-reduction.md#equation-a-singular-inner-function-and-a-complementary-3) at the cost of a logarithm that depends on position. The bound improves on every region where $Q$ tends to infinity inside a fixed sector about the positive real axis.

<a id="theorem-a-bound-that-depends-on-the-angle-of-approach"></a>

#### Theorem 10.3.1.

 For each $c$ in the closed left half-plane there is a holomorphic column $\mathcal G(x,c)$ such that

<a id="equation-approach-regions-and-boundary-correction-a-bound-that-depends-on-the"></a>

$$
\begin{aligned}
     F(x)\mathcal G(x,c)&=E(x),\\
     |\mathcal G(x,c)|&\le C\left(1+{\log^{+}}
               \frac{|Q(x)-c|}{1+X(x)}\right).
\end{aligned}
\tag{10.3.1}
$$

 It can be chosen jointly holomorphic, even for the extension in $c$ to the entire plane, though the estimate is only asserted for ${\operatorname{Re}} c\le0$. In particular, we may use any holomorphic $c=c(x)$ with those values. Adding the fixed column $V$ from [(6.4.2)](structured-data-and-the-singular-reduction.md#equation-a-singular-inner-function-and-a-complementary-2) gives $1=SU+F(V+\mathcal G)$ with $U$ bounded.

**Construction.** Use [(6.4.15)](structured-data-and-the-singular-reduction.md#equation-a-singular-inner-function-and-a-complementary-passing-to-the-fractional-powers) and the columns $L_n$ of [§6.4(ix)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-passing-to-the-fractional-powers). Put

$$
\lambda_n=2^{-n-1},\qquad
   A_n=\mathrm e^{\lambda_n Q} v_n,\qquad
   D_n=L_n-A_n+A_{n+1}.
$$

 The $A_n$ need not be bounded. One has $F A_n=e_n$, $F D_n=0$, and

<a id="equation-approach-regions-and-boundary-correction-a-bound-that-depends-on-the-2"></a>

$$
|\mathrm e^{-\lambda_n Q}D_n|
     \le C\min(1,2^n/X),\qquad
       |D_n|\le C\quad\text{if }\lambda_n X\le1 .
\tag{10.3.2}
$$

 The first inequality uses $\lambda_{n+1}=\lambda_n/2$. Now take

<a id="equation-approach-regions-and-boundary-correction-a-bound-that-depends-on-the-3"></a>

$$
\mathcal G(x,c)
       =A_0+\sum_{n\ge0}
               (1-\mathrm e^{-\lambda_n(Q-c)})D_n .
\tag{10.3.3}
$$

 This converges locally uniformly by [(10.3.2)](#equation-approach-regions-and-boundary-correction-a-bound-that-depends-on-the-2) and the summability of the $\lambda_n$. The equation in [(10.3.1)](#equation-approach-regions-and-boundary-correction-a-bound-that-depends-on-the) follows term by term.

<a id="subsection-approach-regions-and-boundary-correction-cancellation-of-the-growing-terms"></a>

### (ii) Cancellation of the growing terms

Take the least $j\ge0$ such that $\lambda_j X\le1$. The initial part of [(10.3.3)](#equation-approach-regions-and-boundary-correction-a-bound-that-depends-on-the-3), through index $j-1$, is

$$
A_j+\sum_{n<j}L_n-
                   \sum_{n<j}\mathrm e^{-\lambda_n(Q-c)}D_n .
$$

 Its norm is at most $C$. Indeed $A_j$ is bounded at the point under consideration, and both sums are bounded by $C\sum_{n<j}2^n/X\le C'$ when $j>0$, by [(6.4.15)](structured-data-and-the-singular-reduction.md#equation-a-singular-inner-function-and-a-complementary-passing-to-the-fractional-powers), [(10.3.2)](#equation-approach-regions-and-boundary-correction-a-bound-that-depends-on-the-2) and ${\operatorname{Re}} c\le0$. In the rest of [(10.3.3)](#equation-approach-regions-and-boundary-correction-a-bound-that-depends-on-the-3) use

$$
|1-\mathrm e^{-\lambda_n(Q-c)}|\le \min(2,\lambda_n|Q-c|).
$$

 Since $\lambda_j$ is comparable to $1/(1+X)$, the geometric tail and the number of terms before it give [(10.3.1)](#equation-approach-regions-and-boundary-correction-a-bound-that-depends-on-the). Differentiation of [(10.3.3)](#equation-approach-regions-and-boundary-correction-a-bound-that-depends-on-the-3) also gives

$$
|\partial_c\mathcal G(x,c)|
        \le C\frac{1+\log(1+X)}{1+X}.
$$

 For this last inequality use the first bound of [(10.3.2)](#equation-approach-regions-and-boundary-correction-a-bound-that-depends-on-the-2) and sum $\lambda_n\min(1,2^n/X)$. $\square$

**A bounded right side in the ideal.** For instance

<a id="equation-approach-regions-and-boundary-correction-cancellation-of-the-growing-terms"></a>

$$
\frac{E}{1+\log(1+Q)}\in{\mathcal I} .
\tag{10.3.4}
$$

 Use $c=0$ and the logarithm on the right half-plane. The denominator has real part $1+\log|1+Q|$, enough for [(10.3.1)](#equation-approach-regions-and-boundary-correction-a-bound-that-depends-on-the). This multiplier tends to zero when $X\to\infty$. In particular it does not supply the nonvanishing right side in the rescaling argument of [§10.2(i)](#subsection-angular-differences-and-an-obstruction-on-an-isometric-obstruction-in-the-quotient).

**What the angle misses.** For $Q=X+iX^2$, $X\to+\infty$, the modulus of $S$ tends to zero but the right side of [(10.3.1)](#equation-approach-regions-and-boundary-correction-a-bound-that-depends-on-the) for $c=0$ grows like $1+\log X$. Such points occur for $p=zw$, since every value in ${\mathbb D}$ is a product of two disk points. Tangential approaches of this kind matter even for the single fixed singular function.

<a id="subsection-approach-regions-and-boundary-correction-uniform-control-in-one-approach-region"></a>

### (iii) Uniform control in one approach region

Now let $F$ be any normalized $m$-entry bidisk row with pointwise lower bound $\delta>0$. Take $p=z,w$, or $zw$, or any disk automorphism of one of these three functions. There is a holomorphic solution depending also on a scalar parameter $|b|\le1$, satisfying

<a id="equation-approach-regions-and-boundary-correction-uniform-control-in-one-approach-region"></a>

$$
\begin{aligned}
      F(x)G(x,b)&=1,\\
      |G(x,b)|&\le C(m,\delta)\left(1+
                   \log\frac{|1-bp(x)|}{1-|p(x)|}\right).
 \end{aligned}
\tag{10.3.5}
$$

 Holomorphy in $b$ is meant in the open disk, with continuity up to the circle locally uniformly in $x$. The constants are uniform in the choice of $p$. For $b=0,\ p=zw$ the growth bound is at most the smaller of the two bounds in [(10.1.11)](#equation-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm-2), with a common constant. For $p=zw,\ b=1$ the column is bounded on the whole set

<a id="equation-approach-regions-and-boundary-correction-uniform-control-in-one-approach-region-2"></a>

$$
|1-zw|\le K(1-|zw|)
\tag{10.3.6}
$$

 for each fixed $K\ge1$, with norm at most $C(1+\log K)$. In particular it is bounded on $w=\bar z$.

**Available powers.** For any such $p$, every level $p=u$ has uniformly bounded solution columns extended to the bidisk by [§6.4(iv)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-uniformly-extending-the-coefficients). The argument of [§10.1(i)](#subsection-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-argument) therefore gives

$$
E_l=1-p^{8l} U_l,\qquad F V_l=p^{2l}E_l
$$

 with uniform bounds at each scale $l$. To check the division used there, a numerator vanishing at every level in $p^l=\beta\ne0$ is divisible by $\beta-p^l$ holomorphically, including at either axis by the two-variable Taylor series when necessary. On the torus $|z|=|w|=r$ one has $|p|\to1$ uniformly as $r\uparrow1$ for each fixed automorphism. This gives the norm estimate by the maximum principle. The same observations apply to division by $p$ itself.

<a id="subsection-approach-regions-and-boundary-correction-a-zero-at-the-chosen-angle"></a>

### (iv) A zero at the chosen angle

Modify the functions at each scale by setting

$$
M_l=1-(bp)^{8l},\qquad
   E'_l=M_l E_l,\quad V'_l=M_l V_l,\quad U'_l=U_l+b^{8l}E_l.
$$

 Then $1-E'_l=p^{8l} U'_l$ and $F V'_l=p^{2l} E'_l$, with the same kind of uniform bounds. The difference identity of [(10.1.10)](#equation-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm) becomes

<a id="equation-approach-regions-and-boundary-correction-a-zero-at-the-chosen-angle"></a>

$$
\begin{aligned}
   E'_{2l}-E'_l&=F D'_l,\\
   D'_l&=p^{4l}U'_l V'_{2l}-p^{14l}U'_{2l}V'_l,\\
   |D'_l|&\le C |p|^{4l}\min(1,l|1-bp|).
 \end{aligned}
\tag{10.3.7}
$$

 For the last line use $|1-v^k|\le\min(2,k|1-v|)$ when $|v|\le1$.

Choose a bounded column $B$ solving the equation on $p=0$. Write $1-FB=p h$, with $h$ uniformly bounded. Then

$$
G(x,b)= E'_1(1+p h)B+h^2 V'_1+\sum_{j\ge0}D'_{2^j}
$$

 converges locally uniformly, and multiplying by $F$ telescopes to 1. Put $a=|1-bp|$, $d=1-|p|$, so $0<d\le a$. The part of the sum with $l a\le1$ is bounded by a geometric series. The part with $ld\ge1$ is bounded by summing $\exp(-4ld)$ over dyadic $l$. There are at most $1+\log_2(a/d)$ remaining terms. This proves [(10.3.5)](#equation-approach-regions-and-boundary-correction-uniform-control-in-one-approach-region). $\square$

**Substitution.** One may substitute any holomorphic disk map $b(x)$. For instance, with $p=z$ and $b=b(w)$, the solution is bounded wherever $|1-zb(w)|\le K(1-|z|)$. The bound therefore follows an antiholomorphic graph, including the graph $z=\overline{b(w)}$ with $K=2$. The choice $b(x)=\overline{p(x)}$ would bound the ratio by 2 everywhere but would destroy holomorphy in this argument.

<a id="subsection-approach-regions-and-boundary-correction-why-localization-by-holomorphic-averages-fails"></a>

### (v) Why localization by holomorphic averages fails

One might try to average [(10.3.5)](#equation-approach-regions-and-boundary-correction-uniform-control-in-one-approach-region) against a complex measure $\mu_s$ on $\overline{\mathbb D}$ depending holomorphically on $s=p(x)$, so that the large bounds away from the chosen angle have small weight. There is an elementary obstruction even for signed or complex weights.

**Disk version.** There is no family of total mass one for which $h(s)=\int b\,d\mu_s(b)$ is holomorphic on the disk and

<a id="equation-approach-regions-and-boundary-correction-why-localization-by-holomorphic-averages-fails"></a>

$$
\sup_{s\in{\mathbb D}}\int_{\overline{\mathbb D}}
             \left(1+\log\frac{|1-bs|}{1-|s|}\right)d|\mu_s|(b)<\infty .
\tag{10.3.8}
$$

 In fact the integrand is at least one. Write $C$ for the proposed bound. For fixed $0<\epsilon<1$ and $1-|s|<\epsilon$, we have

$$
\begin{aligned}
   |1-s h(s)|
     &\le\int |1-bs|\,d|\mu_s|(b)\\
     &\le C\epsilon+
              \frac{2C}{1+\log(\epsilon/(1-|s|))}.
 \end{aligned}
$$

 Split at $|1-bs|=\epsilon$. Thus $s h(s)\to1$ uniformly as $|s|\to1$, contradicting $s h(s)=0$ at $s=0$ by the maximum principle. $\square$

**Half-plane version.** The same issue arises in [(10.3.1)](#equation-approach-regions-and-boundary-correction-a-bound-that-depends-on-the). Suppose $\nu_q$ has mass one on the real line, each function $\int \mathrm e^{i\tau y}\,d\nu_q(y)$, $\tau>0$, is holomorphic in $q=X+iY\in{\mathbb H}$, and

$$
\sup_q\int_{\mathbb R}\left(1+{\log^{+}}
                \frac{|q-iy|}{1+X}\right)d|\nu_q|(y)<\infty .
$$

 On $X=1$ the mass in total variation outside $|y-Y|\le R$ is uniformly $O(1/\log R)$. Hence the bounded holomorphic function $\mathrm e^{-\tau q}\int\mathrm e^{i\tau y}\,d\nu_q(y)$ tends uniformly to 1 on that line as $\tau\downarrow0$, first truncating at $R$. The same holds on $X>1$ by the bounded half-plane maximum principle. For every fixed $\tau>0$ the function tends to zero as $X\to\infty$, a contradiction. This rules out bounding these averages by the absolute value estimates alone. $\square$

<a id="subsection-approach-regions-and-boundary-correction-two-slice-solutions-with-a-common-correction"></a>

### (vi) Two slice solutions with a common correction

Return to an arbitrary normalized corona row $F$ on $\mathbb D^2$, with $\max_j |f_j|\ge\delta$ throughout. This includes the augmented row $(S,F)$ of [(6.4.1)](structured-data-and-the-singular-reduction.md#equation-a-singular-inner-function-and-a-complementary) after renaming it. Use normalized Haar measure on each circle. For $1\le p\le\infty$ let $Z_p,W_p\subset L^p(\mathbb T^2)$ consist of functions with only nonnegative Fourier indices in $z,w$, respectively, and put

$$
M_p=\{u\in L^p:\widehat u(i,j)=0\text{ when }i<0,\ j<0\}.
$$

 Use these spaces componentwise as well. The contraction $\iota_F$ on exterior powers of $\mathbb C^m$ is determined by

$$
\iota_F v=Fv,\qquad
 \iota_F(v\wedge B)=(Fv)B-v\wedge\iota_F B,\qquad \iota_F^2=0
$$

 for vectors $v$. All products are bilinear.

<a id="proposition-two-slice-solutions-with-a-common-correction"></a>

#### Proposition 10.3.2.

 There are columns $H_z\in Z_\infty^m$, $H_w\in W_\infty^m$, and a bivector $P\in M_\infty$ satisfying

<a id="equation-approach-regions-and-boundary-correction-two-slice-solutions-with-a-common"></a>

$$
F H_z=F H_w=1,\qquad H_w-H_z=\iota_F P,\qquad
  {\left\|H_z\right\|_{\infty}}+{\left\|H_w\right\|_{\infty}}+{\left\|P\right\|_{\infty}}\le C(m,\delta).
\tag{10.3.9}
$$

 For $m=2$ the mixed derivative part of the proof below disappears.

**Use of [(10.3.9)](#equation-approach-regions-and-boundary-correction-two-slice-solutions-with-a-common).** If $a\in H^1(\mathbb D^2)$ and $aP=U+V$ with $U\in Z_1,\ V\in W_1$, then

<a id="equation-approach-regions-and-boundary-correction-two-slice-solutions-with-a-common-2"></a>

$$
g=aH_z+\iota_F U=aH_w-\iota_F V,\qquad Fg=a .
\tag{10.3.10}
$$

 Hence $g\in Z_1\cap W_1=H^1$. [§10.3(xii)](#subsection-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target) gives the required splitting with a norm bound. [§10.3(xv)](#subsection-approach-regions-and-boundary-correction-what-the-bounded-correction-gives) identifies the additional condition on $P$ that yields a bounded solution for $a=1$.

**Context.** K.-C. Lin, *Trans. Amer. Math. Soc.* 341 (1994), 371–375, uses a mixed derivative and the Koszul complex for $1<p<\infty$. T. T. Trent (2006) [[49]](../references.md#ref-trent-vector) includes $p=1$ on the bidisk. We give a proof to specify the bounded object $P$ and the choice of solution in [(10.3.10)](#equation-approach-regions-and-boundary-correction-two-slice-solutions-with-a-common-2).

<a id="subsection-approach-regions-and-boundary-correction-using-the-exterior-algebra-on-the-torus"></a>

### (vii) Using the exterior algebra on the torus

First suppose $F$ is holomorphic past the closed bidisk. Write $\Phi=F^*/|F|^2$, with $F^*$ the conjugate transpose, and

$$
B_z^0=\Phi\wedge{\partial_{\bar z}}\Phi,\quad B_w^0=\Phi\wedge{\partial_{\bar w}}\Phi,\qquad
  C^0=2\Phi\wedge{\partial_{\bar w}}\Phi\wedge{\partial_{\bar z}}\Phi.
$$

 Since $F\Phi=1$, we have

$$
\iota_F B_z^0={\partial_{\bar z}}\Phi,\quad \iota_F B_w^0={\partial_{\bar w}}\Phi,\qquad
 {\partial_{\bar w}} B_z^0-{\partial_{\bar z}} B_w^0=2{\partial_{\bar w}}\Phi\wedge{\partial_{\bar z}}\Phi=\iota_F C^0.
$$

 Use $dA=dx\,dy/\pi$ in the disk, and suppress normalized measures in integrals when the domain specifies them. [§10.3(viii)](#subsection-approach-regions-and-boundary-correction-a-pairing-on-one-or-two-disks)–[§10.3(xi)](#subsection-approach-regions-and-boundary-correction-proof-of-the-moment-bounds) prove

<a id="equation-approach-regions-and-boundary-correction-using-the-exterior-algebra-on-the"></a>

$$
\left|\int_{\mathbb D} h B_z^0\right|\le C\left\|h\right\|_1,\qquad
   \left|\int_{\mathbb D^2} h C^0\right|\le C\left\|h\right\|_1
\tag{10.3.11}
$$

 for analytic polynomials on the respective domains, with boundary norms. The first estimate is uniform in the frozen variable. Interchange the variables for $B_w^0$.

By Hahn–Banach and $L^1$ duality, choose bounded fields $B_z,B_w,C_*$ on $\mathbb T^2$, all of norm at most $C$, such that

$$
\int_{\mathbb T^2} zh B_z=\int_{{\mathbb D}\times{\mathbb T}}h B_z^0,\qquad
    \int_{\mathbb T^2} zw h C_*=\int_{\mathbb D^2} h C^0 .
$$

 Use polynomials analytic in $z$ and trigonometric in $w$ in the first identity, analytic in both in the second. Define $B_w$ by symmetry. The identities extend to tests multiplied by entries of $F$ by uniform approximation. The formula $\int_{\mathbb T} z u=\int_{\mathbb D}{\partial_{\bar z}} u$ now gives

$$
H_z=\Phi-\iota_F B_z\in Z_\infty^m,\qquad
 H_w=\Phi-\iota_F B_w\in W_\infty^m .
$$

 For analytic $h$, applying the formula in the other variable gives $\int_{\mathbb T^2} zw h(B_z-B_w)=\int_{\mathbb D^2}h\,\iota_F C^0$. Thus $P=B_z-B_w-\iota_F C_*\in M_\infty$, proving [(10.3.9)](#equation-approach-regions-and-boundary-correction-two-slice-solutions-with-a-common).

For general $F$, apply this to $F(rz,rw)$ and take weak-star limits as $r\uparrow1$. Each dilated entry converges almost everywhere with uniform bounds, so all identities against $L^1$ tests pass to the limit. $\square$

<a id="subsection-approach-regions-and-boundary-correction-a-pairing-on-one-or-two-disks"></a>

### (viii) A pairing on one or two disks

Put $\rho_z=1-|z|$. Let $I_z$ be the arc of normalized length $\rho_z$ centered at the direction of $z$. At zero take the full circle. For $x=z$ or $x=(z,w)$ put $R_x=I_z$ or $I_z\times I_w$, respectively. Define $\tau_x=|R_x|$ and use $dV$ for normalized area or product area. Set

$$
{\cal A}u(\xi)^2=\int_{\xi\in R_x}|u(x)|^2\,dV(x),\qquad
  T(E)=\{x:|R_x\setminus E|=0\}.
$$

 Here $\xi$ is on the circle or torus. We need the following implication for measurable $u,v$:

<a id="equation-approach-regions-and-boundary-correction-a-pairing-on-one-or-two"></a>

$$
\begin{aligned}
  &\int_{T(E)} |v|^2\tau\,dV\le B^2 |E|
              \quad\text{for all measurable }E\\
  &\hspace{20mm}\Longrightarrow\quad
       \int |u v|\tau\,dV\le C B\left\|{\cal A}u\right\|_1 .
 \end{aligned}
\tag{10.3.12}
$$

**Proof.** Let $O_k=\{\xi:{\cal A}u(\xi)>2^k\}$, for $k\in\mathbb Z$. Group points $x$ by the largest $k$ for which $|O_k\cap R_x|>|R_x|/2$. Assume ${\cal A}u$ integrable. Points with no such index make zero contribution, since by Fubini almost every $x$ with $u(x)\ne0$ has ${\cal A}u>0$ almost everywhere on $R_x$.

Let $M$ be the uncentered interval or rectangle maximal operator. It is bounded on $L^2$, by iteration of the one-variable theorem. For the group $D_k$, all $R_x$ lie in $O_k^*=\{M1_{O_k}>1/2\}$, where $|O_k^*|\le C|O_k|$. At least half of each $R_x$ lies outside $O_{k+1}$. Thus

$$
\int_{D_k}|u|^2\tau\,dV
      \le 2\int_{O_k^*\setminus O_{k+1}}({\cal A}u)^2
      \le C 2^{2k}|O_k|.
$$

 Apply Cauchy–Schwarz on $D_k$ with the hypothesis on $v$ for $E=O_k^*$. Summation uses $\sum_k 2^k|O_k|\le 2\left\|{\cal A}u\right\|_1$. $\square$

<a id="subsection-approach-regions-and-boundary-correction-the-derivative-bounds-needed-in-the-pairing"></a>

### (ix) The derivative bounds needed in the pairing

If $b$ is analytic of norm at most one, $b'$ in one variable and $b_{zw}=\partial_z\partial_w b$ in two variables satisfy the hypothesis of [(10.3.12)](#equation-approach-regions-and-boundary-correction-a-pairing-on-one-or-two) with an absolute $B$. Here are details that handle arbitrary sets $E$, including unions of rectangles of different eccentricities.

**A kernel with cancellation.** Up to a factor of modulus one, $\rho_z b'(z)$ is the convolution of the boundary function with $K_r=\rho_z\,\partial_\theta P_r/r$ at $\arg z$, where $r=|z|>0$ and $P_r=(1-r^2)/|1-r\mathrm e^{i\theta}|^2$. Write $K_r=\sum_{L=1,2,4,\ldots} K_{r,L}$ by an even smooth partition at distances $L\rho_z$ from zero on the circle. Take the central cutoff at $L=1$, followed by differences of nested cutoffs. Keep the last cutoff constant once the whole circle is covered. The pieces are odd. Differentiating the displayed kernel gives

$$
\left\|K_{r,L}\right\|_1\le C L^{-2},\qquad
 \left\|\partial_\theta K_{r,L}\right\|_1\le C L^{-2}/(L\rho_z),\qquad
 {\operatorname{supp}} K_{r,L}\subset\{|\theta|\le C L\rho_z\}.
$$

 Indeed for $r\ge1/2$ the pointwise bounds on the kernel and its derivative are $C\rho_z^2/(\rho_z+|\theta|)^{3+j}$, $j=0,1$, and for $r<1/2$ both are uniformly bounded. By cancellation and integration by parts,

$$
|\widehat K_{r,L}(n)|\le C L^{-2}
      \min\{|n|L\rho_z,(|n|L\rho_z)^{-1}\}\qquad(n\ne0).
$$

 After squaring and integrating against $r\,dr/\rho_z$ this gives $C L^{-4}$ uniformly in $n$.

**Restriction to a tent.** In two variables the term with scales $L,J$ only uses boundary values in $\{M1_E>c/(LJ)\}$ when $x\in T(E)$, by enlargement of $R_x$. Its measure is at most $C(LJ)^2|E|$. Truncate the boundary function to this set. Parseval in both variables and the integrated bound give an $L^2(dV/\tau)$ norm at most $C(LJ)^{-1}|E|^{1/2}$ for that term of $\tau b_{zw}$ on the tent. Summing proves the assertion. In one variable omit $J$ and the second convolution. $\square$

<a id="subsection-approach-regions-and-boundary-correction-partial-derivatives-and-analytic-area-integrals"></a>

### (x) Partial derivatives and analytic area integrals

Write $F_z=\partial_z F$, $F_w=\partial_w F$. The hypothesis of [(10.3.12)](#equation-approach-regions-and-boundary-correction-a-pairing-on-one-or-two) holds also for $v=|F_z||F_w|$, with $B\le C_m$. In fact for $s,t\in\mathbb C^m$

$$
2|s|^2|t|^2\le\sum_{i,j}|s_i t_j+s_j t_i|^2 .
$$

 With $s=F_z,t=F_w$, each expression inside the modulus is $(f_i f_j)_{zw}-f_i(f_j)_{zw}-f_j(f_i)_{zw}$. Apply the derivative bound to all three terms. This handles products of derivatives of distinct entries without a sign restriction.

**A one-variable estimate.** Let $u$ be analytic with values in a Hilbert space. In the uses below we may assume it continuous on the closed disk. Consider the operators

$$
u\longmapsto u,\quad u',\quad D u ,
$$

 where $Du$ denotes pointwise multiplication by a diagonal family of derivatives $b_\lambda'(\zeta)$ of scalar analytic functions uniformly bounded by one before differentiation. The index $\lambda$ can be continuous, with the Hilbert space an $L^2$ space. Then

<a id="equation-approach-regions-and-boundary-correction-partial-derivatives-and-analytic-area-integrals"></a>

$$
\left\|{\cal A}(T u)\right\|_1\le C\left\|u\right\|_1
\tag{10.3.13}
$$

 for each of the three operators.

For $L^2$ this follows for derivatives by the power series estimate $\int_{\mathbb D} |u'|^2\rho\,dA\le C\left\|u\right\|_2^2$. For multiplication apply it to $(b_\lambda u_\lambda)'-b_\lambda u_\lambda'$ and integrate in $\lambda$. The identity is immediate.

For $L^1$ factor $u=d e$ with $d$ scalar outer, $|d|^2=|u|+\epsilon$ on the circle, and $e=u/d$. Then $\left\|d\right\|_2\left\|e\right\|_2\le \left\|u\right\|_1+\epsilon$. The nontangential maximal functions of $d,e$ have $L^2$ norms bounded by the corresponding boundary norms times a constant, by Poisson domination and the interval maximal theorem. Bound the area of $d T e$ by the maximal function of $d$ times the area of $T e$, and handle $d'e$ in the derivative case by interchanging roles. Cauchy–Schwarz and $\epsilon\downarrow0$ give [(10.3.13)](#equation-approach-regions-and-boundary-correction-partial-derivatives-and-analytic-area-integrals). $\square$

<a id="subsection-approach-regions-and-boundary-correction-proof-of-the-moment-bounds"></a>

### (xi) Proof of the moment bounds

For analytic $h$ let $T_z$ stand for the identity, $\partial_z$, or multiplication by $\partial_z f_i$, and define $T_w$ similarly. Apply [(10.3.13)](#equation-approach-regions-and-boundary-correction-partial-derivatives-and-analytic-area-integrals) first in $w$, using the Hilbert space $L^2(\{z:\xi\in I_z\},dA)$ for each fixed $\xi\in{\mathbb T}$, to the function $w\mapsto (T_z h)(\cdot,w)$. Then integrate in $\xi$ and apply [(10.3.13)](#equation-approach-regions-and-boundary-correction-partial-derivatives-and-analytic-area-integrals) in $z$ at each boundary value of $w$. This proves

<a id="equation-approach-regions-and-boundary-correction-proof-of-the-moment-bounds"></a>

$$
\left\|{\cal A}(T_w T_z h)\right\|_1\le C\left\|h\right\|_1 .
\tag{10.3.14}
$$

 The interchanged order is allowed too. The same bound holds for $h(f_j)_{zw}=\partial_w(h(f_j)_z)-h_w(f_j)_z$. All norms on the right are boundary norms. This argument factors functions only on a single disk at a time.

**Integration by parts.** For smooth $u$ on the closed disk,

$$
\int_{\mathbb D} u\,dA=\int_{\mathbb D} (1-|z|^2)(2u+z\partial_z u)\,dA .
$$

 Indeed integration of $\partial_z((1-|z|^2)zu)$ gives zero. In the exterior products defining $B_z^0,C^0$, all derivatives of the denominator in a barred direction give repeated factors and vanish. Consequently

$$
B_z^0=\frac{\bar F\wedge\overline{F_z}}{|F|^4},\qquad
  C^0=\frac{2\bar F\wedge\overline{F_w}\wedge\overline{F_z}}{|F|^6}
$$

 with transposes understood. Unbarred derivatives hit only the denominator and the analytic test. Applying the identity to $h B_z^0$ bounds the first moment by $C\int |F_z|(|h|+|h_z|+|F_z||h|)\rho_z\,dA$, controlled by [(10.3.12)](#equation-approach-regions-and-boundary-correction-a-pairing-on-one-or-two)–[(10.3.13)](#equation-approach-regions-and-boundary-correction-partial-derivatives-and-analytic-area-integrals).

For $h C^0$ apply it once in each variable. The resulting absolute integral is bounded by a constant times

$$
\int_{\mathbb D^2}|F_z||F_w|\tau\left(
       |h_{zw}|+|h_z|(1+|F_w|)+|h_w|(1+|F_z|)
          +|h|\big((1+|F_z|)(1+|F_w|)+|F_{zw}|\big)
                        \right)dV .
$$

 Apply [(10.3.12)](#equation-approach-regions-and-boundary-correction-a-pairing-on-one-or-two) with $v=|F_z||F_w|$. Each term in parentheses has area integral bounded in $L^1$ by [(10.3.14)](#equation-approach-regions-and-boundary-correction-proof-of-the-moment-bounds) and the observation after it. This proves [(10.3.11)](#equation-approach-regions-and-boundary-correction-using-the-exterior-algebra-on-the). $\square$

<a id="subsection-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target"></a>

### (xii) Using the analyticity of the target

For every $P\in M_\infty$ and $a\in H^1(\mathbb D^2)$ we claim that there are $U\in Z_1$, $V\in W_1$, depending bilinearly on the data, with

<a id="equation-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target"></a>

$$
aP=U+V,\qquad
          \left\|U\right\|_1+\left\|V\right\|_1\le C\left\|a\right\|_1{\left\|P\right\|_{\infty}} .
\tag{10.3.15}
$$

 This does not assert $M_1=Z_1+W_1$. Use a smooth even cutoff $\chi$, equal to one on $[-1,1]$ and zero outside $(-2,2)$. In the $z$ variable only let $S_L$ have multiplier $\chi(n/L)$, and $\Delta_L$ have multiplier

$$
1_{n<0}\big(\chi(n/L)-\chi(2n/L)\big),
           \qquad L=1,2,4,\ldots .
$$

 The latter multipliers sum to $1_{n<0}$. We take

<a id="equation-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target-2"></a>

$$
V=\sum_L(S_{2L}a)(\Delta_L P),\qquad U=aP-V .
\tag{10.3.16}
$$

 Each summand has nonnegative $w$ indices. For an analytic polynomial $a$, all sufficiently late terms use $S_{2L}a=a$, so convergence in $L^1$ follows from convergence of the frequency partition in $L^2$. Every negative $z$ frequency of $aP$ is matched, since the frequencies of $\Delta_L P$ have modulus at most $2L$. Thus it suffices to prove the stated norm bound for the partial sums uniformly in their length. Polynomial density then gives [(10.3.15)](#equation-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target)–[(10.3.16)](#equation-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target-2).

**One-variable estimates.** Write $D_L$ for a smooth multiplier $d(n/L)$ with $d$ compactly supported away from zero. We will use

<a id="equation-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target-3"></a>

$$
\sum_L\left\|D_L b\right\|_2^2\le C\left\|b\right\|_2^2,\qquad
  \sum_L\int_{\mathbb T} |S_{\gamma L} b|^2 |D_L k|^2
                   \le C_\gamma\left\|b\right\|_2^2\left\|k\right\|_{\infty}^2 .
\tag{10.3.17}
$$

 The second estimate for fixed $\gamma>0$ still holds with $|D_L k|$ replaced by $\eta_L*|D_L k|$, where $\eta_L(\theta)=L(1+L|\theta|)^{-4}$ in principal angles.

<a id="subsection-approach-regions-and-boundary-correction-the-two-square-sums"></a>

### (xiii) The two square sums

The first estimate in [(10.3.17)](#equation-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target-3) follows by Parseval and bounded overlap. All the smooth cutoffs just used have kernels bounded by $C\eta_L$ with constants depending on the fixed multiplier. This follows by taking four differences of the coefficient sequence and summing by parts in the Fourier series, together with the trivial $O(L)$ bound.

For any interval $I$ on the circle we have

<a id="equation-approach-regions-and-boundary-correction-the-two-square-sums"></a>

$$
\sum_{L^{-1}\le |I|}\int_I |D_L k|^2
                       \le C |I|\left\|k\right\|_{\infty}^2 .
\tag{10.3.18}
$$

 For $1_{2I}k$ use the first inequality in [(10.3.17)](#equation-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target-3). On $I$ the remaining part is bounded at each scale by $C(L|I|)^{-3}{\left\|k\right\|_{\infty}}$ by integration of the kernel tail. The same [(10.3.18)](#equation-approach-regions-and-boundary-correction-the-two-square-sums) holds for $\eta_L*|D_L k|$. Indeed its square is bounded by $C\eta_L*|D_L k|^2$. Integrate over $I$, using [(10.3.18)](#equation-approach-regions-and-boundary-correction-the-two-square-sums) on $2I$ for the nearby part and ${\left\|D_L k\right\|_{\infty}}\le C{\left\|k\right\|_{\infty}}$ with the same tail bound elsewhere. Doubled arcs are capped at the whole circle.

For every $x\in{\mathbb T}$ and $y$ at normalized distance at most $1/L$ from $x$, the kernel estimate gives

$$
|S_{\gamma L} b(x)|\le C_\gamma M b(y).
$$

 To see this, integrate over the central arc of radius $1/L$ about $x$ and successive annuli of doubled radii, using averages over arcs containing $y$. Hence if the left side exceeds $t$, the component of $\{M b>t/C_\gamma\}$ containing $x$ has length at least $1/L$. Sum [(10.3.18)](#equation-approach-regions-and-boundary-correction-the-two-square-sums) over the open components of this set and integrate in $2t\,dt$. The $L^2$ maximal theorem proves the second inequality of [(10.3.17)](#equation-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target-3) in both forms. $\square$

The one-dimensional character of [(10.3.17)](#equation-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target-3) matters here. We will apply the estimates separately for each fixed boundary $w$. All cutoffs in [(10.3.16)](#equation-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target-2) use the same coordinate and leave analyticity in the other coordinate unchanged.

<a id="subsection-approach-regions-and-boundary-correction-estimating-the-two-frequency-ranges"></a>

### (xiv) Estimating the two frequency ranges

Fix a boundary $w$ and abbreviate $P(\cdot,w)$ to $k$. In this proof only, factor $a(\cdot,w)=b c$ in the disk with $\left\|b\right\|_2\left\|c\right\|_2=\left\|a(\cdot,w)\right\|_1$ by inner–outer factorization. The splitting [(10.3.16)](#equation-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target-2) is independent of this choice. Set

$$
L_0=S_{L/32},\qquad L_1=S_{4L},\qquad D_L=L_1-L_0 .
$$

 Here $L_0,L_1$ denote operators at the current scale. The multiplier of $D_L$ has compact support away from zero after rescaling. Nonnegative frequencies of both $b,c$ give

$$
S_{2L}(bc)
   =(L_0 b)(L_0 c)
      + S_{2L}\big((D_L b)(L_1 c)+(L_0 b)(D_L c)\big).
$$

 Indeed $L_1$ preserves every index through $4L$, and the first product has degree at most $L/8$.

**Low frequencies.** Pair the sum of $(L_0 b)(L_0 c)(\Delta_L k)$ with any $v\in L^\infty({\mathbb T})$ by integration without conjugation. Its $L$-term only uses frequencies of $v$ in $[3L/8,2L]$. Insert a smooth multiplier $\widetilde D_L$ on $v$, equal to one on this interval, supported in $[L/4,3L]$. Cauchy–Schwarz over scales and the circle, applied to $(L_0 b)(\Delta_L k)$ and $(L_0 c)(\widetilde D_L v)$, bounds the pairing by $C\left\|b\right\|_2\left\|c\right\|_2{\left\|k\right\|_{\infty}}{\left\|v\right\|_{\infty}}$ by [(10.3.17)](#equation-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target-3).

**The other frequencies.** The sum of the $L^1$ norms from $(D_L b)(L_1 c)$ is at most

$$
C\sum_L\int_{\mathbb T} |D_L b|\,|L_1 c|\,(\eta_L*|\Delta_L k|)
             \le C\left\|b\right\|_2\left\|c\right\|_2{\left\|k\right\|_{\infty}} .
$$

 The first bound uses the kernel of $S_{2L}$, the second both estimates in [(10.3.17)](#equation-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target-3). The other term has the same bound with $b,c$ exchanged and $L_0$ in place of $L_1$. These estimates are uniform in the partial sum. Integrating the resulting bound in $w$ proves [(10.3.15)](#equation-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target). $\square$

<a id="subsection-approach-regions-and-boundary-correction-what-the-bounded-correction-gives"></a>

### (xv) What the bounded correction gives

Combining [(10.3.9)](#equation-approach-regions-and-boundary-correction-two-slice-solutions-with-a-common), [(10.3.10)](#equation-approach-regions-and-boundary-correction-two-slice-solutions-with-a-common-2) and [(10.3.15)](#equation-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target) gives a bounded linear operator

<a id="equation-approach-regions-and-boundary-correction-what-the-bounded-correction-gives"></a>

$$
{\cal L}:H^1(\mathbb D^2)\longrightarrow H^1(\mathbb D^2)^m,\qquad
    F{\cal L}a=a,\qquad \left\|{\cal L}a\right\|_1\le C(m,\delta)\left\|a\right\|_1 .
\tag{10.3.19}
$$

 Only $a$ varies here. The fields in [(10.3.9)](#equation-approach-regions-and-boundary-correction-two-slice-solutions-with-a-common) can be chosen once for $F$.

**One solution for all finite exponents.** For $a=1$ the construction uses $V=\mathop{\rm Proj}_{z<0}P$, $U=P-V$. For $2\le p<\infty$ the one-variable Riesz projection has $L^p$ norm at most $C p$. Thus the very same solution $G={\cal L}1$ satisfies

<a id="equation-approach-regions-and-boundary-correction-what-the-bounded-correction-gives-2"></a>

$$
\mathop{\rm ess\,sup}_{w\in{\mathbb T}}\left\|G(\cdot,w)\right\|_{L^p({\mathbb T})}
           \le C p,\qquad
     \sup_{w\in{\mathbb D}}\int_{\mathbb T} \exp(c |G(z,w)|)\,dm(z)\le C .
\tag{10.3.20}
$$

 The exponential bound follows by summing the moment series with $c>0$ small, then applying Poisson averaging and convexity in $w$. The power bound follows on the same boundary set for all integer $p\ge2$, which suffices. For other $a\in H^p,\ 1<p<\infty$, one can instead split $aP$ by the ordinary $z$ projection in [(10.3.10)](#equation-approach-regions-and-boundary-correction-two-slice-solutions-with-a-common-2), obtaining a solution of norm at most $C\max(p,p/(p-1))\left\|a\right\|_p$.

**What remains.** For a fixed choice in [(10.3.9)](#equation-approach-regions-and-boundary-correction-two-slice-solutions-with-a-common), a bounded solution exists if and only if

<a id="equation-approach-regions-and-boundary-correction-what-the-bounded-correction-gives-3"></a>

$$
P=U+V+K,\quad U\in Z_\infty,\quad V\in W_\infty,\quad
             K\in L^\infty,\quad \iota_F K=0 .
\tag{10.3.21}
$$

 Sufficiency follows from [(10.3.10)](#equation-approach-regions-and-boundary-correction-two-slice-solutions-with-a-common-2). For necessity, given $FG=1$ with $G\in A^m$, take $U=H_z\wedge G$, $V=G\wedge H_w$. Then $\iota_F(U+V)=H_w-H_z$. When $m=2$, $K=0$ is forced. For the row $(S,F)$ of [(6.4.1)](structured-data-and-the-singular-reduction.md#equation-a-singular-inner-function-and-a-complementary), condition [(10.3.21)](#equation-approach-regions-and-boundary-correction-what-the-bounded-correction-gives-3) for all data would be enough by [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

<a id="subsection-approach-regions-and-boundary-correction-a-holomorphic-family-with-a-bounded-error"></a>

### (xvi) A holomorphic family with a bounded error

Write the negative $z$ part $V$ of $P$ as $V(z,w)=R(\bar z,w)$ on the torus, with $R$ analytic on the bidisk and $R(0,w)=0$. All $w$ indices of $V$ are nonnegative. The solution in [(10.3.20)](#equation-approach-regions-and-boundary-correction-what-the-bounded-correction-gives-2) has the stronger interior representation

<a id="equation-approach-regions-and-boundary-correction-a-holomorphic-family-with-a-bounded"></a>

$$
|G(z,w)+\iota_{F(z,w)} R(\bar z,w)|\le C
                         \qquad (z,w\in{\mathbb D}).
\tag{10.3.22}
$$

 Indeed for each fixed $w\in{\mathbb D}$ use the second identity in [(10.3.10)](#equation-approach-regions-and-boundary-correction-two-slice-solutions-with-a-common-2) on the $z$ circle. The expression for $H_w$ there extends in the $w$ variable with the same bound. Poisson averaging of $P$ in $w$ gives a bounded symbol in $z$ whose negative part is $R(\bar z,w)$ on the circle.

**The oscillation estimate.** For a bounded symbol $p$ in one variable, let $v$ be its strictly negative Fourier part and $u=p-v$. With $d\omega_z$ harmonic measure on the circle seen from $z$, we have

$$
\int |v-v(z)|^2\,d\omega_z\le \left\|p\right\|_{\infty}^2 ,
$$

 where $v(z)$ denotes the antiholomorphic extension. Indeed $u-u(z)$ and $v-v(z)$ are orthogonal for this measure, by the mean identity for the analytic product $(u-u(z))\overline{(v-v(z))}$. It belongs to the disk $H^1$. Poisson average the boundary equation for $G$ in $z$, replace $v$ by $v(z)$ using this estimate, and use the mean identity for $F$. This proves [(10.3.22)](#equation-approach-regions-and-boundary-correction-a-holomorphic-family-with-a-bounded).

Consequently the holomorphic solution

$$
G(z,w)+\iota_{F(z,w)} R(b,w)
$$

 is bounded by $C(1+\operatorname{dist}_{{\mathbb D}}(b,\bar z))$, where $\operatorname{dist}_{{\mathbb D}}$ is hyperbolic distance. In fact the oscillation estimate after an automorphism gives $(1-|b|^2)|\partial_b R(b,w)|\le C$ by bounding the first Taylor coefficient in $L^2$. The factor $F$ also varies. Differentiating the product can therefore cost a factor of the size of $R$, which prevents this proof from giving the oscillation bound in [§10.2(iii)](#subsection-angular-differences-and-an-obstruction-on-one-angular-step-instead-of-a-norm-estimate).

<a id="section-hankel-forms-and-boundary-division"></a>

## 10.4. Hankel forms and boundary division

For a density annihilating analytic polynomials the relevant factorization cost is taken on the whole sum. Individual terms in a decomposition need not annihilate those polynomials. This makes it possible to pass from Hankel estimates to division with a first-norm bound.

Use Haar probability $dm$ on the distinguished boundary $\mathbb T^2$. Let $F$ be a polynomial row of length $m$, with $0<\delta\le |F|\le1$ on the closed bidisk. We study uniform estimates for the full corona problem by testing on boundary densities.

**A division estimate.** For a density $R\in L^1$ annihilating analytic polynomials we introduce a factorization cost $\Gamma(R)$. It uses a column of Hankel forms on the bidisk Hardy space. We prove

$$
F Y=R,\qquad
  \int aY\,dm=0\ \text{for every analytic polynomial }a,\qquad
                  \left\|Y\right\|_1\le C_\delta\Gamma(R).
$$

 Here $Y$ is a measurable column. For pairs a bound by $C_\delta\left\|R\right\|_1$ for every such density would imply the bidisk theorem. We also give an estimate for all row lengths with a probability weight and prescribed analytic moments.

**Two complementary tests.** Applied to weights from the preliminary announcement of Limani, Perfekt and Rydhe [[27]](../references.md#ref-limani-perfekt-rydhe), the factorization has bounded cost while splitting the test into two one-variable pieces has unbounded cost. For densities concentrating on the diagonal, the factorization cost itself grows logarithmically, while disk division gives the desired uniform estimate.

**Scope.** These conclusions separate the estimates. Whether their combination covers all tests with uniform cost is open here. In particular this argument leaves the full assertion in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) unresolved.

<a id="subsection-hankel-forms-and-boundary-division-the-norm-of-a-list-of-symbols"></a>

### (i) The norm of a list of symbols

Write $H={H^2(\mathbb D^2)}$, regarded as a closed subspace of $L^2(dm)$. Write $\mathcal X_p$ for the functions in $L^p(dm)$ annihilating all analytic polynomials under bilinear integration. Thus $\mathcal X_2=(\overline H)^\perp$, with frequency condition

$$
u>0\quad\text{or}\quad v>0
                         \qquad((u,v)\in\mathbb Z^2).
$$

 For a finite list $V=(v_i)$ in $L^2$, set

$$
\mathcal H_V h=\big(P_{\bar H}(\bar v_i h)\big)_i,\qquad
       {\mathfrak h}(V)^2=\sum_i\left\|v_i\right\|_2^2+\left\|\mathcal H_V:H\to\ell^2(\bar H)\right\|^2 .
$$

 The operator is initially defined on analytic polynomials. Allow infinite norm. In particular

<a id="equation-hankel-forms-and-boundary-division-the-norm-of-a-list-of"></a>

$$
\left|\sum_i\int \bar v_i h b_i\,dm\right|
            \le {\left\|\mathcal H_V\right\|}\left\|h\right\|_2\left(\sum_i\left\|b_i\right\|_2^2\right)^{1/2}
\tag{10.4.1}
$$

 for analytic polynomials, with a continuous bilinear extension to $h\in H,\ b_i\in H$ when ${\mathfrak h}(V)<\infty$.

For $R\in L^1$ put

<a id="equation-hankel-forms-and-boundary-division-the-norm-of-a-list-of-2"></a>

$$
\Gamma(R)=\inf\left\{
       \left(\sum_i\left\|u_i\right\|_2^2\right)^{1/2}{\mathfrak h}(V):
            R=\sum_i u_i\bar v_i,\quad u_i\in H,\quad v_i\in L^2
                   \right\}.
\tag{10.4.2}
$$

 Use finite lists and $+\infty$ if necessary. One always has $\left\|R\right\|_1\le\Gamma(R)$. Rescale each factorization to equalize the two factors in its cost. Concatenation and the square sum bound for operator norms then give the triangle inequality. For example the constant function 1 has cost at most $\sqrt 2$.

The symbols $v_i$ need not be analytic. Their nonanalytic parts contribute to the first term of ${\mathfrak h}(V)^2$, and only their analytic projections affect [(10.4.1)](#equation-hankel-forms-and-boundary-division-the-norm-of-a-list-of).

<a id="subsection-hankel-forms-and-boundary-division-annihilators-and-positive-weights"></a>

### (ii) Annihilators and positive weights

Use Euclidean column norms. The constant $C_\delta$ below can be chosen independently of row length using the Hardy space input in [§10.4(iii)](#subsection-hankel-forms-and-boundary-division-where-the-two-hilbert-spaces-occur).

<a id="theorem-division-in-the-annihilator-with-a-first-norm-bound"></a>

#### Theorem 10.4.1. Division in the annihilator with a first-norm bound

 For $R\in\mathcal X_1$ of finite cost there is $Y\in\mathcal X_1^m$ satisfying

<a id="equation-hankel-forms-and-boundary-division-annihilators-and-positive-weights"></a>

$$
F Y=R,\qquad \left\|Y\right\|_1\le C_\delta\Gamma(R).
\tag{10.4.3}
$$

 This assertion uses the cost of the entire sum. The individual summands need not annihilate any polynomials.

<a id="theorem-a-weighted-inverse-for-a-representing-probability"></a>

#### Theorem 10.4.2. A weighted inverse for a representing probability

 Let $d\mu=\sum_i |v_i|^2 dm$ be a probability representing an interior point $x$, meaning $\int a\,d\mu=a(x)$ for every analytic polynomial $a$. Suppose ${\mathfrak h}(V)<\infty$. Put $p_x=F(x)^*/|F(x)|^2$. Then there exists a measurable column $Z$ with

<a id="equation-hankel-forms-and-boundary-division-annihilators-and-positive-weights-2"></a>

$$
\begin{gathered}
    F Z=1\quad\mu\text{-a.e.},\qquad \left\|Z\right\|_{L^2(\mu)}
                                 \le C_\delta{\mathfrak h}(V),\\
             \int a Z\,d\mu=a(x)p_x
                    \qquad(a\text{ an analytic polynomial}).
 \end{gathered}
\tag{10.4.4}
$$

 Here the symbols $v_i$ are required to be in $H$. We obtain all the moments for one column.

**Interpretation.** Equation [(10.4.4)](#equation-hankel-forms-and-boundary-division-annihilators-and-positive-weights-2) gives a weighted solution with moments. It does not assert that $Z$ is in the analytic polynomial closure of $L^2(\mu)^m$. A test by bilinear analytic moments alone would not show that. In [(10.4.3)](#equation-hankel-forms-and-boundary-division-annihilators-and-positive-weights) the solution lies in an annihilator, which is different again.

We first prove both assertions. [§10.4(vi)](#subsection-hankel-forms-and-boundary-division-the-test-required-for-the-full-theorem) explains precisely how [(10.4.3)](#equation-hankel-forms-and-boundary-division-annihilators-and-positive-weights) enters the scalar bidisk corona problem. [§10.4(vii)](#subsection-hankel-forms-and-boundary-division-symbols-from-smaller-tori)–[§10.4(xi)](#subsection-hankel-forms-and-boundary-division-a-logarithmic-loss-in-the-hankel-test) give examples and obstructions, including an application of analytic Carleson embedding without any assumption of weak factorization on the bidisk.

<a id="subsection-hankel-forms-and-boundary-division-where-the-two-hilbert-spaces-occur"></a>

### (iii) Where the two Hilbert spaces occur

We use the Hardy space corona estimate

<a id="equation-hankel-forms-and-boundary-division-where-the-two-hilbert-spaces-occur"></a>

$$
F G=1,\qquad G\in H^m,\qquad \left\|G\right\|_2\le C_\delta.
\tag{10.4.5}
$$

 For a direct proof with the norm convention here see [§22.1(iv)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-two-one-variable-inverses)–[§22.1(x)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families), taking one constant subspace and right side 1. The proof uses one-variable factorization in succession and a boundary moment estimate. See also Trent on Hardy space corona estimates [[47]](../references.md#ref-trent-hardy). When needed we can arrange $G(x)=p_x$, since

$$
p_x+G(1-Fp_x)
$$

 has that value, still solves the equation and has a bound depending only on $\delta$.

We also need, for any $b\in\mathcal X_2$, a solution

<a id="equation-hankel-forms-and-boundary-division-where-the-two-hilbert-spaces-occur-2"></a>

$$
F c=b,\qquad c\in\mathcal X_2^m,\qquad
                          \left\|c\right\|_2\le C_\delta\left\|b\right\|_2 .
\tag{10.4.6}
$$

 Split $b$ orthogonally into the part with strictly positive first index and the remainder, which has strictly positive second index. For the first part multiply by a bounded disk corona solution analytic in the first variable for each fixed second variable on the circle. This preserves strict positivity of the first index. Repeat in the second variable for the remainder. The triangle inequality gives [(10.4.6)](#equation-hankel-forms-and-boundary-division-where-the-two-hilbert-spaces-occur-2).

For polynomial data we may use finitely many choices on each circle. A disk solution at one parameter works locally after division by its pairing with the nearby row, of modulus at least $1/2$ by uniform continuity. Partition the parameter circle measurably among finitely many such neighborhoods. For a disk bound independent of row length see Treil and Wick, Theorem 0.1 [[46]](../references.md#ref-treil-wick). Only a one-variable result is used in [(10.4.6)](#equation-hankel-forms-and-boundary-division-where-the-two-hilbert-spaces-occur-2).

<a id="subsection-hankel-forms-and-boundary-division-preserving-all-negative-moments"></a>

### (iv) Preserving all negative moments

Fix $G$ from [(10.4.5)](#equation-hankel-forms-and-boundary-division-where-the-two-hilbert-spaces-occur). For a given list $V$ set

$$
A_i=P_{\bar H}(\bar v_i G).
$$

 This notation means the continuous operator of [§10.4(i)](#subsection-hankel-forms-and-boundary-division-the-norm-of-a-list-of-symbols) applied to each component. The product belongs to $L^1$, and its individual Fourier coefficients agree with the definition by $H^2$ approximation. We have

$$
\sum_i\left\|A_i\right\|_2^2
                                \le \left\|\mathcal H_V\right\|^2\left\|G\right\|_2^2 .
$$

 Since $F$ is polynomial and $FG=1$,

$$
b_i=\bar v_i-F A_i\in\mathcal X_2 .
$$

 Indeed integration against an analytic polynomial only uses the moments of $A_i$ prescribed by $\bar v_i G$. Solve [(10.4.6)](#equation-hankel-forms-and-boundary-division-where-the-two-hilbert-spaces-occur-2) for these residuals and put $Y_i=A_i+c_i$. It follows that

<a id="equation-hankel-forms-and-boundary-division-preserving-all-negative-moments"></a>

$$
\begin{gathered}
       F Y_i=\bar v_i,\qquad
       \int a Y_i\,dm=\int a\bar v_i G\,dm
                           \quad(a\text{ an analytic polynomial}),\\
                    \sum_i\left\|Y_i\right\|_2^2\le C_\delta^2{\mathfrak h}(V)^2 .
 \end{gathered}
\tag{10.4.7}
$$

**Proof of [Theorem 10.4.1](#theorem-division-in-the-annihilator-with-a-first-norm-bound).** For a factorization [(10.4.2)](#equation-hankel-forms-and-boundary-division-the-norm-of-a-list-of-2) let $Y=\sum_i u_i Y_i$. This is an $L^1$ solution with the asserted bound up to the cost of the chosen factorization. For a polynomial $a$, $\int aY\,dm$ equals the continuous pairing [(10.4.1)](#equation-hankel-forms-and-boundary-division-the-norm-of-a-list-of) with $b_i=a u_i,\ h=G$, componentwise. To see this, first approximate the $u_i$ in $H$ in [(10.4.7)](#equation-hankel-forms-and-boundary-division-preserving-all-negative-moments). Now approximate $G$ in $H^m$ by analytic polynomial columns $G_j$. At $G_j$ the pairing is $\int a G_j R\,dm=0$. Thus $Y\in\mathcal X_1^m$. This order of the limits avoids any need to integrate a product of three $L^2$ functions. Use a factorization within twice the infimum in [(10.4.2)](#equation-hankel-forms-and-boundary-division-the-norm-of-a-list-of-2), with $Y=0$ for $R=0$. $\square$

<a id="subsection-hankel-forms-and-boundary-division-one-solution-for-all-moments"></a>

### (v) One solution for all moments

**Proof of [Theorem 10.4.2](#theorem-a-weighted-inverse-for-a-representing-probability).** Use [(10.4.7)](#equation-hankel-forms-and-boundary-division-preserving-all-negative-moments) with $G(x)=p_x$. Put $W=\sum_i |v_i|^2$, and define

$$
Z=\frac{\sum_i v_i Y_i}{W}
                                       \qquad(W>0).
$$

 Set $Z=0$ elsewhere. Then $F Z=1$ where $W>0$, and

$$
\int |Z|^2\,d\mu\le\sum_i\left\|Y_i\right\|_2^2
                                        \le C_\delta^2{\mathfrak h}(V)^2
$$

 by Cauchy–Schwarz. For a polynomial $a$, use [(10.4.1)](#equation-hankel-forms-and-boundary-division-the-norm-of-a-list-of) with $b_i=a v_i\in H$ and approximate $G$ by the same polynomial columns as in [§10.4(iv)](#subsection-hankel-forms-and-boundary-division-preserving-all-negative-moments). This gives

$$
\int aZ\,d\mu
       =\lim_j\int aG_j W\,dm
       =\lim_j a(x)G_j(x)=a(x)p_x .
$$

 Evaluation at the interior point is continuous on $H$. This proves [(10.4.4)](#equation-hankel-forms-and-boundary-division-annihilators-and-positive-weights-2). $\square$

**An exterior version of [(10.4.3)](#equation-hankel-forms-and-boundary-division-annihilators-and-positive-weights).** For larger rows the dual test for $L^\infty$ division involves an exterior relation. Let $R=\sum_i U_i\bar v_i$ be a two-form with coefficients in $\mathcal X_1$. Suppose $U_i$ are analytic $H^2$ two-forms and $F\wedge U_i=0$ individually. With $\iota_y$ denoting insertion of a column in a form, set

$$
L=\sum_i\iota_{Y_i} U_i .
$$

 Since $F\wedge\iota_{Y_i}U_i=(F Y_i)U_i$, we get $F\wedge L=R$, with

$$
L\in\mathcal X_1^m,\qquad
   \left\|L\right\|_1\le C_\delta{\mathfrak h}(V)\left(\sum_i\left\|U_i\right\|_2^2\right)^{1/2}.
$$

 The same pairing proof gives the moment condition. The assumption on individual factors is additional for $m>2$. It holds automatically for two entries.

<a id="subsection-hankel-forms-and-boundary-division-the-test-required-for-the-full-theorem"></a>

### (vi) The test required for the full theorem

Write $A$ for the bidisk algebra. For pairs, the full assertion is equivalent to replacing $\Gamma(R)$ in [(10.4.3)](#equation-hankel-forms-and-boundary-division-annihilators-and-positive-weights) by $\left\|R\right\|_1$ for all trigonometric polynomials $R\in\mathcal X_1$, with a bound depending only on $\delta$.

**Necessity.** A uniform bounded analytic solution gives $Y=R G$. For polynomial data we can take $G\in A^2$ with twice the bound. Dilate any bounded solution and divide by the pairing of the dilated column with the undilated row, uniformly close to 1. The passage from qualitative to uniform solvability uses the packing argument in [§28.9(i)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-two-families-of-averages-suffice).

**Sufficiency.** Take any $G^0\in A^2$ solving $FG^0=1$. It exists since every character of $A$ evaluates at a point of the closed bidisk, by polynomial density. On the torus write

$$
p=F^*/|F|^2,\qquad N=(-f_2,f_1)^t,\qquad G^0=p+N b
$$

 for continuous $b$. Given $R,Y$ as in [(10.4.3)](#equation-hankel-forms-and-boundary-division-annihilators-and-positive-weights), with $G^0,Y$ as columns, we have

$$
\int\det(G^0,Y)\,dm=0,\qquad
               \det(G^0,Y)=\det(p,Y)-bR .
$$

 Hence $|\int b R\,dm|\le \delta^{-1}\left\|Y\right\|_1$. The desired estimate on $Y$ bounds the distance of $b$ to $A$ uniformly, by Hahn–Banach. Indeed convolution of any annihilating measure with product Fejér kernels gives trigonometric polynomial annihilators without increasing total variation, converging weak-star to that measure.

Choose $a\in A$ approximating $b$ with this bound plus 1. Then $G^0-N a$ has the required uniform bound by the maximum principle. Approximate dilated data by polynomials with slightly relaxed bounds and pass to a normal limit. $\square$

<a id="subsection-hankel-forms-and-boundary-division-symbols-from-smaller-tori"></a>

### (vii) Symbols from smaller tori

Take a finite list of radii $0<r_i,s_i<1$. Let $v_i$ be holomorphic on a neighborhood of $\{|z|\le1/r_i,\ |w|\le1/s_i\}$. Write

$$
v_i^\sharp(z,w)=v_i(z/r_i,w/s_i).
$$

 Suppose the following embedding is bounded on analytic polynomials,

<a id="equation-hankel-forms-and-boundary-division-symbols-from-smaller-tori"></a>

$$
\sum_i\int |v_i^\sharp(z,w)|^2
                         |h(r_i z,s_i w)|^2\,dm(z,w)
                            \le C^2\left\|h\right\|_2^2 .
\tag{10.4.8}
$$

 Then ${\mathfrak h}(V)\le \sqrt2 C$. Indeed

$$
\int \bar v_i h b_i\,dm
        =\int \overline{v_i^\sharp(z,w)}\,
            h(r_i z,s_i w)b_i(r_i z,s_i w)\,dm(z,w)
$$

 by comparing Taylor coefficients. Sum, apply Cauchy–Schwarz and use [(10.4.8)](#equation-hankel-forms-and-boundary-division-symbols-from-smaller-tori) and contractivity of the dilations in $H^2$. This proves the operator bound in [(10.4.1)](#equation-hankel-forms-and-boundary-division-the-norm-of-a-list-of). The other term in ${\mathfrak h}(V)$ follows from [(10.4.8)](#equation-hankel-forms-and-boundary-division-symbols-from-smaller-tori) with $h=1$ and $\left\|v_i\right\|_2\le\left\|v_i^\sharp\right\|_2$.

The only embedding required is the analytic one. In particular one need not replace $h$ in [(10.4.8)](#equation-hankel-forms-and-boundary-division-symbols-from-smaller-tori) by the Poisson extension of an arbitrary function in $L^2$, or factor an arbitrary $H^1$ function into products of $H^2$ functions.

**A useful variation.** For [(10.4.8)](#equation-hankel-forms-and-boundary-division-symbols-from-smaller-tori) it suffices to know the estimate with $v_i$ in place of $v_i^\sharp$, together with

$$
\sum_i\left\|v_i^\sharp-v_i\right\|_{\infty}^{\,2}\le C^2 .
$$

 Use the triangle inequality and $\left\|h(r_i\,\cdot,s_i\,\cdot)\right\|_2 \le\left\|h\right\|_2$, increasing the constant by a factor of two. The symbol in the conclusion is exactly $v_i$. No perturbation is made in the boundary density.

<a id="subsection-hankel-forms-and-boundary-division-a-family-of-concentrated-probabilities"></a>

### (viii) A family of concentrated probabilities

Here we use two results from the preliminary announcement A. Limani, K.-M. Perfekt and E. Rydhe, *Carleson embeddings, weak factorisation and Hankel forms in the bidisc*, Section 3 [[27]](../references.md#ref-limani-perfekt-rydhe). We give the parameters to identify the precise estimates used.

For $n\ge2$, let $N$ be sufficiently large depending on $n$, and put

$$
\begin{gathered}
   M_i=N^i,\qquad r_i=\exp(-1/M_i),\qquad r=\exp(-1/n),\\
   B_1(z)=z,\qquad
   B_{i+1}(z)=B_i(z)\frac{r+z^{M_i}}{1+r z^{M_i}},\\
   K_n(z,w)=\frac1n\sum_{k=0}^{n-1} z^k w^{n-1-k}.
 \end{gathered}
$$

 Use $n$ symbols, one per pair $a+b=n+1,\ a,b\ge1$,

$$
v_{ab}=K_n(B_a(z),B_b(w)),\qquad W=\sum_{a+b=n+1}|v_{ab}|^2 .
$$

 Their squared norms are $1/n$, since each finite inner function fixes zero and preserves Haar measure. The probability $Wdm$ represents the origin. Indeed each squared modulus is a constant plus a linear combination of nonzero powers of $B_a\overline{B_b}$ and its conjugate. Every such term has a strictly positive analytic power in one variable, so integrates to zero against every analytic polynomial.

**Embedding input.** Equation (3.1) of the announcement, with (3.3) and Lemma 3.2, gives an absolute bound

$$
\sum_{a+b=n+1}\int |v_{ab}|^2
                        |h(r_a z,r_b w)|^2\,dm\le C\left\|h\right\|_2^2 .
$$

 This is the analytic estimate in [§10.4(vii)](#subsection-hankel-forms-and-boundary-division-symbols-from-smaller-tori) before replacing the symbols by their sharp versions.

<a id="subsection-hankel-forms-and-boundary-division-keeping-the-exact-boundary-measure"></a>

### (ix) Keeping the exact boundary measure

For fixed $n$, replacing $z,w$ by $z/r_a,w/r_b$ in $v_{ab}$ changes it by $o(1)$ uniformly on the closed bidisk as $N\to\infty$. Indeed in each factor of $B_a$ the argument $z^{M_i}$, $i<a$, is multiplied by $\exp(M_i/M_a)\le\exp(1/N)$. For sufficiently large $N$ this is below $1/r$, so all factors remain regular on a neighborhood of the enlarged disk. For fixed $n$ the derivatives of the fractional map are uniformly bounded on a fixed slightly larger disk. The assertion follows by finite products and the same reasoning in $w$.

Choose $N$ large enough that the sum of the squared errors is at most one. Then [(10.4.8)](#equation-hankel-forms-and-boundary-division-symbols-from-smaller-tori) gives absolute bounds

<a id="equation-hankel-forms-and-boundary-division-keeping-the-exact-boundary-measure"></a>

$$
{\mathfrak h}(V)\le C,\qquad \Gamma(W-1)\le C.
\tag{10.4.9}
$$

 For the latter bound use $u_{ab}=v_{ab}$ and subtract the constant separately. Consequently [Theorem 10.4.1](#theorem-division-in-the-annihilator-with-a-first-norm-bound) and [Theorem 10.4.2](#theorem-a-weighted-inverse-for-a-representing-probability) give

$$
\begin{gathered}
        F Y=W-1,\qquad Y\in\mathcal X_1^m,\qquad \left\|Y\right\|_1\le C_\delta,\\
        F Z=1\quad Wdm\text{-a.e.},\quad
                 \left\|Z\right\|_{L^2(Wdm)}\le C_\delta,\quad
        \int a Z W\,dm=a(0,0)p_{(0,0)} .
 \end{gathered}
$$

 The last assertion holds for every analytic polynomial $a$. The bounds apply for all finite row lengths.

**Concentration input.** Let $U$ be the union, over these pairs, of $\{|B_a(z)-B_b(w)|<n^{-1/2}\}$ on the torus. By Lemma 3.1 of the same announcement, taking $N$ sufficiently large after $n$ gives $m(U)\le C/\log n$. Also $\int_{\mathbb T^2\setminus U}W\,dm\le C n^{-1/2}$, since each pair contributes at most the integral of $4/(n^2|1-\zeta|^2)$ for $|1-\zeta|\ge n^{-1/2}$ on a single Haar circle. This is at most $C n^{-3/2}$.

<a id="subsection-hankel-forms-and-boundary-division-what-purely-one-variable-division-would-pay"></a>

### (x) What purely one-variable division would pay

For $R\in\mathcal X_1$, let ${\mathcal D}(R)$ be the infimum of $\left\|R_z\right\|_1+\left\|R_w\right\|_1$ over splittings $R=R_z+R_w$ where $R_z$ has strictly positive first indices, and $R_w$ strictly positive second indices. Infinite cost is allowed. As in [(10.4.6)](#equation-hankel-forms-and-boundary-division-where-the-two-hilbert-spaces-occur-2), multiplication by disk solutions gives division with cost at most $C_\delta{\mathcal D}(R)$.

For the family [(10.4.9)](#equation-hankel-forms-and-boundary-division-keeping-the-exact-boundary-measure) this method has unbounded cost. In fact

<a id="equation-hankel-forms-and-boundary-division-what-purely-one-variable-division-would"></a>

$$
{\mathcal D}(W-1)\ge c\log\log n-C .
\tag{10.4.10}
$$

 To prove this, note that $W$ is the real part on the torus of a continuous $H_0(\bar z,w)$, holomorphic in its two indicated variables, with value 1 on both axes. Take the constant term 1 and twice the part of $W$ with strictly negative first index. The description in [§10.4(viii)](#subsection-hankel-forms-and-boundary-division-a-family-of-concentrated-probabilities) gives the stated continuity. The real part is nonnegative on the whole bidisk by successive Poisson extension. Set

$$
b(z,w)=\log(1+H_0(\bar z,w))
$$

 using the branch real on the positive axis. We have ${\operatorname{Re}} b\ge\log(1+W)$, $|{\operatorname{Im}} b|\le\pi/2$, and $\int b\,dm=\log2$. The function $b$ is analytic in $w$, and $\bar b$ is analytic in $z$. Uniform approximation in the indicated variables shows

$$
\left|\int b R\,dm\right|
      =\left|\int (b-\bar b)R_z\,dm\right|
                              \le\pi{\mathcal D}(R).
$$

 For $R=W-1$ the real part on the left is at least $\int W\log(1+W)\,dm-\log2$. With $p=\int_U W\,dm$, convexity bounds the integral below by $p\log(1+p/m(U))$. Use [§10.4(ix)](#subsection-hankel-forms-and-boundary-division-keeping-the-exact-boundary-measure) to obtain [(10.4.10)](#equation-hankel-forms-and-boundary-division-what-purely-one-variable-division-would). In particular, [(10.4.9)](#equation-hankel-forms-and-boundary-division-keeping-the-exact-boundary-measure) cannot follow from a uniform estimate for this kind of splitting. $\square$

<a id="subsection-hankel-forms-and-boundary-division-a-logarithmic-loss-in-the-hankel-test"></a>

### (xi) A logarithmic loss in the Hankel test

On the torus put $t=w/z$. For $n\ge2$ define

$$
R_n=\frac1n\left|\sum_{j=0}^{n-1} t^j\right|^2-1,
       \qquad b_n=\sum_{j=1}^{n-1}\frac{t^j}{j}.
$$

 Then $R_n\in\mathcal X_1,\ \left\|R_n\right\|_1\le2$, and

<a id="equation-hankel-forms-and-boundary-division-a-logarithmic-loss-in-the-hankel"></a>

$$
c\log n\le \Gamma(R_n)\le C(1+\log n).
\tag{10.4.11}
$$

 We prove the lower bound by showing for every factorization in [(10.4.2)](#equation-hankel-forms-and-boundary-division-the-norm-of-a-list-of-2) that

<a id="equation-hankel-forms-and-boundary-division-a-logarithmic-loss-in-the-hankel-2"></a>

$$
\left|\int b_n R\,dm\right|\le C\Gamma(R).
\tag{10.4.12}
$$

 Indeed the pairing with $R_n$ equals $\sum_{j=1}^{n-1}(1-j/n)/j$, at least $c\log n$.

**The decomposition behind [(10.4.12)](#equation-hankel-forms-and-boundary-division-a-logarithmic-loss-in-the-hankel-2).** For $s\ge0$ let $b_{n,s}$ keep the terms $2^s\le j<2^{s+1}$ and put $L_s=2^{s+1}$. Use only nonempty sums. Define

$$
g_s=z^{L_s} b_{n,s},\qquad
  A_s u=(M_{z}^{*})^{L_s}u,\qquad
  E u=\sum_s b_{n,s}\,P_{\{0\le k<L_s\}}^z u .
$$

 Here $k$ is the first Fourier index and $M_z$ is the $z$-shift on $H$. Then $g_s$ is an analytic polynomial, $\left\|g_s\right\|_2\le C 2^{-s/2}$, ${\left\|A_s\right\|}\le1$, and

$$
b_n u=E u+\sum_s g_s A_s u \qquad(u\in H).
$$

 We claim ${\left\|E:H\to L^2\right\|}\le C$ with no dependence on $n$. It is the part where the first input frequency lies below the upper endpoint of the corresponding block. The sign of the output frequency will determine the estimate.

<a id="subsection-hankel-forms-and-boundary-division-two-elementary-matrix-estimates"></a>

### (xii) Two elementary matrix estimates

Expand $u=\sum_{k\ge0} z^k u_k(w)$. A term with $j$ in block $s$ moves $k<L_s$ to $d=k-j$, with $\left\|w^j u_k\right\|_2/j=\left\|u_k\right\|_2/j$. For each $k,d$ there is at most one such term.

For $d<0$ the matrix of bounds for the norms of the coefficients is dominated by

$$
\frac1{k+|d|}\qquad(k\ge0,\ d<0).
$$

 This is the Hilbert matrix. Its boundedness on $\ell^2$ also follows by the Schur test with the weights $(k+1)^{-1/2}$ and $|d|^{-1/2}$, splitting the sums at $k+1=|d|$.

For $d\ge0$ we have $k\ge1$ and $k<L_s\le2j$, so $1/j\le2/k$. Dominate by

$$
\frac2k\mathbf1_{\{0\le d<k\}} .
$$

 This is bounded by the same Schur test with weights $k^{-1/2},(d+1)^{-1/2}$, or by the adjoint Hardy inequality. Taking the two output groups together proves the claim about $E$ by Parseval.

Apply this to a factorization of $R$. Write $\left\|U\right\|_2^2=\sum_i\left\|u_i\right\|_2^2$ and likewise for $V$. Cauchy–Schwarz bounds the contribution of $E$ by $C\left\|U\right\|_2\left\|V\right\|_2$. For the other terms use [(10.4.1)](#equation-hankel-forms-and-boundary-division-the-norm-of-a-list-of) to get

$$
\left|\sum_i\int \bar v_i g_s A_s u_i\,dm\right|
              \le{\left\|\mathcal H_V\right\|}\left\|g_s\right\|_2\left\|U\right\|_2 .
$$

 Sum the geometric series and take the infimum to prove [(10.4.12)](#equation-hankel-forms-and-boundary-division-a-logarithmic-loss-in-the-hankel-2). This proves the lower bound in [(10.4.11)](#equation-hankel-forms-and-boundary-division-a-logarithmic-loss-in-the-hankel). $\square$

<a id="subsection-hankel-forms-and-boundary-division-factoring-a-one-sided-polynomial"></a>

### (xiii) Factoring a one-sided polynomial

Let $h(t)=\sum_{j=1}^{n-1}(1-j/n)t^j$. This is the average of the sums $\sum_{j=1}^l t^j$ for $0\le l<n$, so

$$
|h(t)|\le\min(n,2/|1-t|),\qquad
                   \left\|h\right\|_1\le C(1+\log n)
$$

 on a Haar circle. We show $\Gamma(h(w/z))\le3\left\|h\right\|_1$.

Use ordinary disk factorization to write $h=a b$ with $a,b\in H^2({\mathbb D}),\ b(0)=0$, and $\left\|a\right\|_2\left\|b\right\|_2=\left\|h\right\|_1$. For polynomials one can remove the zeros in the disk by a finite Blaschke product, take a holomorphic square root of the remaining factor, and put the Blaschke product in $b$. Truncate both Taylor series through degree $2n$, calling the truncations $a_0,b_0$.

Let $K=2\Phi_{2n}-\Phi_n$ where $\Phi_k$ is the Fejér kernel with coefficients $(1-|j|/k)_+$. Thus $\left\|K\right\|_1\le3$ and convolution by $K$ recovers $h$ from $a_0 b_0$. Average the rotated products against $K(\bar\omega)$ over $\omega\in{\mathbb T}$. This can equally be done over the $8n$-th roots of unity since all nonzero frequencies in the integrand have absolute value below $8n$. The discrete mean of $|K|$ is also at most 3 by positivity and the means of the two Fejér kernels.

Each rotated product has the factorization

$$
u=z^{2n}a_0(\omega w/z),\qquad
        \bar v=z^{-2n}b_0(\omega w/z).
$$

 The first factor belongs to $H$. The second has strictly positive $w$-indices, so $\mathcal H_v=0$. Its cost with $u$ is at most $\left\|h\right\|_1$. Use the triangle inequality over the finite average. The conjugate polynomial has the same estimate by exchanging variables and conjugating coefficients. This proves [(10.4.11)](#equation-hankel-forms-and-boundary-division-a-logarithmic-loss-in-the-hankel). $\square$

<a id="subsection-hankel-forms-and-boundary-division-the-actual-equation-has-a-uniform-bound"></a>

### (xiv) The actual equation has a uniform bound

Despite [(10.4.11)](#equation-hankel-forms-and-boundary-division-a-logarithmic-loss-in-the-hankel), for the $R_n$ in [§10.4(xi)](#subsection-hankel-forms-and-boundary-division-a-logarithmic-loss-in-the-hankel-test) we can solve

$$
FY=R_n,\qquad Y\in\mathcal X_1^m,\qquad \left\|Y\right\|_1\le C_\delta.
$$

 Indeed in variables $(z,w)=(\zeta,t\zeta)$ the torus measure becomes product Haar measure in $\zeta,t$. For each $t$ take a disk solution of

$$
F(\zeta,t\zeta)G_t(\zeta)=1,\qquad G_t(0)=p_0,
           \qquad p_0=F(0,0)^*/|F(0,0)|^2 .
$$

 Use the disk theorem and the adjustment in [§10.4(iii)](#subsection-hankel-forms-and-boundary-division-where-the-two-hilbert-spaces-occur), with a measurable choice as in [(10.4.6)](#equation-hankel-forms-and-boundary-division-where-the-two-hilbert-spaces-occur-2). The bound is uniform. Then

$$
Y(\zeta,t\zeta)=R_n(\zeta,t\zeta)G_t(\zeta)
$$

 satisfies the desired conditions. For each $t$ the density is independent of $\zeta$. Integrating $a G_t$ in $\zeta$ gives $a(0,0)p_0$, which vanishes upon multiplying by the density and integrating in $t$, since that density has mean zero. The same argument works for any integrable mean-zero function of $w/z$.

**The remaining issue.** [Theorem 10.4.1](#theorem-division-in-the-annihilator-with-a-first-norm-bound)–[Theorem 10.4.2](#theorem-a-weighted-inverse-for-a-representing-probability) handle highly concentrated weights of a type for which coordinate splitting is expensive. The calculation above covers a family where [(10.4.2)](#equation-hankel-forms-and-boundary-division-the-norm-of-a-list-of-2) is expensive. It would suffice for the two-entry theorem to decompose every trigonometric polynomial annihilator, with total cost bounded by a constant times its $L^1$ norm, into tests from [(10.4.3)](#equation-hankel-forms-and-boundary-division-annihilators-and-positive-weights) and bounded-cost disk tests. One may allow weak-star limits of such sums by the duality argument in [§10.4(vi)](#subsection-hankel-forms-and-boundary-division-the-test-required-for-the-full-theorem). No such decomposition has been established here.

The examples involve only the norms of the tests. Neither is a sequence of scalar corona rows with unbounded solution cost at a fixed positive lower bound.

<a id="section-a-scalar-criterion-with-one-sided-fourier-support"></a>

## 10.5. A scalar criterion with one-sided Fourier support

Restrict $A=FY$ to $t\mapsto(t,u\bar t)$ and retain the nonpositive Fourier coefficients. The constant coefficient must equal one. The exact criterion imposes a further smallness condition on a changing list of coefficients. The finite-list variants specify which parts can be achieved simultaneously.

For $A\in{H^\infty({\mathbb D^2})}$ let $\mathcal V_A(u)$ be the list of Fourier coefficients with indices $0,-1,-2,\ldots$ of

$$
t\longmapsto A(t,u\bar t),\qquad t\in{\mathbb T}.
$$

 The first coordinate uses boundary values. The list is a bounded holomorphic $\ell^2$-valued function of $u\in{\mathbb D}$. Set ${N_j}=2^{j^2}$, $s_j=\exp(-1/{N_j})$, and

$$
\mathcal E_j(A)=
      \int_{\mathbb T} \left\|\mathcal V_A\left(s_j+\tfrac{1-s_j}{2}\zeta\right)\right\|_2^2
                  {{\,d} m_{{\mathbb T}}}(\zeta)-\left\|\mathcal V_A(s_j)\right\|_2^2\ge0 .
$$

 Here $m_{{\mathbb T}}$ is normalized arclength.

<a id="theorem-a-scalar-criterion-with-one-sided-fourier-support"></a>

#### Theorem 10.5.1.

 For every fixed row length $m$, the bidisk corona theorem is equivalent to the following assertion. For every bounded holomorphic corona row $F$ there is a bounded holomorphic column $Y$ with

<a id="equation-a-scalar-criterion-with-one-sided-fourier"></a>

$$
\boxed{\quad A=FY,\qquad
        \int_{\mathbb T} A(t,u\bar t){{\,d} m_{{\mathbb T}}}(t)=1\quad(u\in{\mathbb D}),\qquad
                           \liminf_j \mathcal E_j(A)=0.\quad}
\tag{10.5.1}
$$

 No uniform column bound across rows is required. The mean condition alone is solvable with a uniform bound. We can also control any fixed number of selected Fourier coefficients at each scale. The number required by our remaining test increases without bound.

**The obstruction.** Convergence of the squared norm along the radius alone does not ensure the small change required in [(10.5.1)](#equation-a-scalar-criterion-with-one-sided-fourier). An explicit bounded analytic example is given in [§10.5(xiv)](#subsection-a-scalar-criterion-with-one-sided-continuous-slices-in-one-variable). We have not proved [(10.5.1)](#equation-a-scalar-criterion-with-one-sided-fourier) for every corona row.

<a id="subsection-a-scalar-criterion-with-one-sided-two-orientations-of-a-product-level"></a>

### (i) Two orientations of a product level

For $A=\sum_{i,k\ge0}a_{ik} z^i w^k\in{H^\infty({\mathbb D^2})}$ write

$$
\begin{aligned}
     C_l(A)(u)&=\sum_{i\ge0}a_{i,i+l}u^i, &
     D_l(A)(u)&=\sum_{i\ge0}a_{i+l,i}u^i,\qquad l\ge0 .
 \end{aligned}
$$

 They agree at $l=0$. Each function has norm at most ${\left\|A\right\|_{\infty}}$. Indeed for $l\ge0$

<a id="equation-a-scalar-criterion-with-one-sided-fourier-two-orientations-of-a-product-level"></a>

$$
\begin{aligned}
   C_l(A)(u)&=\int_{\mathbb T} A(u\bar t,t)\bar t^l{{\,d} m_{{\mathbb T}}}(t),\\
   D_l(A)(u)&=\int_{\mathbb T} A(t,u\bar t)\bar t^l{{\,d} m_{{\mathbb T}}}(t).
 \end{aligned}
\tag{10.5.2}
$$

 For example expand in the strictly interior argument. The coefficient functions of the other argument have bounded radial traces simultaneously off a null set by countability, and the series converges uniformly on smaller disks of the interior argument. The boundary row remains bounded by ${\left\|A\right\|_{\infty}}$ by taking the radial limit in the other argument. Integrating gives [(10.5.2)](#equation-a-scalar-criterion-with-one-sided-fourier-two-orientations-of-a-product-level) by Taylor coefficients. The same calculation gives the claimed list

<a id="equation-a-scalar-criterion-with-one-sided-fourier-two-orientations-of-a-product-level-2"></a>

$$
\mathcal V_A(u)=\big(C_0(A)(u),\,
                             (u^l C_l(A)(u))_{l\ge1}\big).
\tag{10.5.3}
$$

 Holomorphy follows by geometric domination on smaller disks, and $\left\|\mathcal V_A(u)\right\|_2\le{\left\|A\right\|_{\infty}}$ by Parseval. One important bound for its $l$-th entry indexed from zero is

<a id="equation-a-scalar-criterion-with-one-sided-fourier-two-orientations-of-a-product-level-3"></a>

$$
|(\mathcal V_A(u))_l|\le{\left\|A\right\|_{\infty}}\,|u|^l .
\tag{10.5.4}
$$

 For any bounded analytic disk function $g$ the product rule is

$$
C_l(g(zw)A)(u)=g(u)C_l(A)(u).
$$

 For $A$ in the bidisk algebra the $C_l,D_l$ belong to the disk algebra by uniform polynomial approximation.

<a id="subsection-a-scalar-criterion-with-one-sided-only-fixed-multiples-of-a-growing-index"></a>

### (ii) Only fixed multiples of a growing index

Write ${\mathbb H}=\{\xi\in{\mathbb C}:{\operatorname{Re}}\xi>0\}$. Here is a second criterion, equivalent to [Theorem 10.5.1](#theorem-a-scalar-criterion-with-one-sided-fourier-support) at the level of the full assertion. It asks for less from each column.

<a id="theorem-only-fixed-multiples-of-a-growing-index"></a>

#### Theorem 10.5.2.

 Suppose that for every corona row $F$ of length $m$, there is a bounded holomorphic column $Y$, a subsequence of the $j$'s and a constant $c\ne0$ such that, for $A=FY$, locally uniformly in $\xi\in{\mathbb H}$,

<a id="equation-a-scalar-criterion-with-one-sided-fourier-only-fixed-multiples-of-a-growing"></a>

$$
\begin{aligned}
     C_0(A)(e^{-\xi/{N_j}})&\longrightarrow c,\\
     C_{r{N_j}}(A)(e^{-\xi/{N_j}})&\longrightarrow0
                            &&\text{for every integer }r\ge1.
 \end{aligned}
\tag{10.5.5}
$$

 Then the full bidisk assertion for that length holds. The converse uses $A=1$. It suffices to test [(10.5.5)](#equation-a-scalar-criterion-with-one-sided-fourier-only-fixed-multiples-of-a-growing) at the real points of any fixed interval in $(0,\infty)$ of positive length, by boundedness, Montel's theorem and uniqueness. The subsequence in [(10.5.5)](#equation-a-scalar-criterion-with-one-sided-fourier-only-fixed-multiples-of-a-growing) is common to all the indices.

**The scalar change in [(10.5.1)](#equation-a-scalar-criterion-with-one-sided-fourier) implies [(10.5.5)](#equation-a-scalar-criterion-with-one-sided-fourier-only-fixed-multiples-of-a-growing).** The mean identity for holomorphic functions gives

$$
\mathcal E_j(A)=
 \int_{\mathbb T} \left\|\mathcal V_A(s_j+(1-s_j)\zeta/2)-\mathcal V_A(s_j)\right\|_2^2{{\,d} m_{{\mathbb T}}}(\zeta).
$$

 Suppose this tends to zero along the subsequence. By the Cauchy formula and Cauchy–Schwarz the same difference of vectors tends to zero uniformly in the concentric disk of half the radius. For $\xi$ in a small fixed neighborhood of 1 the point $e^{-\xi/{N_j}}$ is in this smaller disk for large $j$. This follows from the locally uniform limit ${N_j}(1-e^{-\xi/{N_j}})\to\xi$.

<a id="subsection-a-scalar-criterion-with-one-sided-the-factor-that-rules-out-a-nonzero-constant"></a>

### (iii) The factor that rules out a nonzero constant

For each fixed positive $r$, apply the preceding estimate to the moving coordinate $r{N_j}$ of [(10.5.3)](#equation-a-scalar-criterion-with-one-sided-fourier-two-orientations-of-a-product-level-2). It shows that every subsequential limit of

$$
\xi\longmapsto e^{-r\xi}
                        C_{r{N_j}}(A)(e^{-\xi/{N_j}})
$$

 is constant near 1 and therefore on the whole right half-plane. By [(10.5.4)](#equation-a-scalar-criterion-with-one-sided-fourier-two-orientations-of-a-product-level-3) its modulus is at most ${\left\|A\right\|_{\infty}}\,e^{-r{\operatorname{Re}}\xi}$. Hence the constant is zero. This proves [(10.5.5)](#equation-a-scalar-criterion-with-one-sided-fourier-only-fixed-multiples-of-a-growing) by normal families and division by $e^{-r\xi}$ on compact sets. The first equation in [(10.5.5)](#equation-a-scalar-criterion-with-one-sided-fourier-only-fixed-multiples-of-a-growing) follows from the mean in [(10.5.1)](#equation-a-scalar-criterion-with-one-sided-fourier). Alternatively one can replace this mean by $\liminf |C_0(A)(s_j)|>0$ along the chosen subsequence. The same argument in the zeroth coordinate gives a nonzero constant limit after extraction.

**A three-ray sufficient test.** For example, suppose the mean is 1 and the scalar function

$$
E(\xi)=\left\|\mathcal V_A(e^{-\xi})\right\|_2^2
$$

 has the same finite limit at zero along three rays of arguments $-\theta,0,\theta$, for some $0<\theta<\pi/2$. Then $\mathcal E_j(A)\to0$. To see this, consider $E(\xi/{N_j})$ on ${\mathbb H}$. It is bounded and subharmonic. These functions are locally equicontinuous by Cauchy estimates for the vector functions. Every subsequential local uniform limit is subharmonic, and equals the same constant $L$ on the three rays.

On the sector between the outer rays a bounded subharmonic function with these values is at most $L$. In logarithmic coordinates $x+iy$ on the strip, subtract $\epsilon\cosh(a x)\cos(a y)$, $0<a<\pi/(2\theta)$, and use the maximum principle on long rectangles. Let $\epsilon\downarrow0$. Equality on the middle ray forces constancy inside the sector. The mean-square formula on a small disk about 1 now gives vanishing variation of the vectors there, and analytic continuation gives the same conclusion on all compact subsets, as detailed next.

<a id="subsection-a-scalar-criterion-with-one-sided-continuation-of-small-differences"></a>

### (iv) Continuation of small differences

For the final continuation in [§10.5(iii)](#subsection-a-scalar-criterion-with-one-sided-the-factor-that-rules-out-a-nonzero-constant) let $U_j(\xi)=\mathcal V_A(e^{-\xi/{N_j}})-\mathcal V_A(e^{-1/{N_j}})$. On a disk of smaller radius about 1 the vectors converge uniformly to zero along the chosen subsequence, by the mean-square identity and the Cauchy formula. If convergence failed on a compact subset of ${\mathbb H}$, there would be points on that compact set and unit linear functionals, depending on the index, witnessing the failure. Apply Montel's theorem to these scalar functions of $\xi$. Every limit vanishes on the initial disk, hence everywhere. This is a contradiction. Finally

$$
-{N_j}\log\big(s_j+(1-s_j)\zeta/2\big)
                                   \longrightarrow1-\zeta/2
$$

 uniformly on ${\mathbb T}$, with the principal logarithm for large $j$. This proves the asserted small change, since the compactness argument applies to every subsequence.

<a id="subsection-a-scalar-criterion-with-one-sided-a-preliminary-row"></a>

### (v) A preliminary row

Assume the full theorem fails for length $m$. We first choose a corona row $F^1$ of that same length whose bounded analytic ideal contains no nonzero function of $z$ alone. This follows from [Theorem 7.1.1](right-sides-and-the-small-exponent-limit.md#theorem-reduction-to-a-nonzero-right-side-via-a-large-disk) and the contrapositive construction in [§7.1(iv)](right-sides-and-the-small-exponent-limit.md#subsection-nonzero-right-sides-and-a-multiplicative-reducing-every-right-side-to-a-scalar). We may use $b(s)=\exp(-(1+s)/(1-s))$ there.

More explicitly, start with an unsolvable row $F^*$. The substitution from [Theorem 7.1.3](right-sides-and-the-small-exponent-limit.md#theorem-what-the-substitution-recovers) there gives $F^1=F^*\circ\Phi_1$. For each character $\eta$ of $L^\infty({\mathbb T})$ it gives a homomorphism recovering $F^*$ from $F^1$ and sending $a(z)$ to the constant $\eta(a^*)$, with $a^*$ the boundary value. If $a\ne0$, one can choose that constant nonzero, contradicting unsolvability of $F^*$.

<a id="subsection-a-scalar-criterion-with-one-sided-excluding-a-triangular-set-of-coefficients"></a>

### (vi) Excluding a triangular set of coefficients

Put $\epsilon_j=j/{N_j}$ for $j\ge2$. For $\tau\in{\mathbb D}$ let

$$
R_j=\frac{\epsilon_j}{\epsilon_j+1-\tau},\quad
      D'_j=1-R_j,\qquad q_j=R_j^2\prod_{k>j}(D'_k)^2 .
$$

 Then $\sum |q_j|\le1$ by $|R_j|^2+|D'_j|^2\le1$ and telescoping. All products and sums converge locally uniformly since $|R_j(\tau)|\le\epsilon_j/(1-|\tau|)$. Furthermore

<a id="equation-a-scalar-criterion-with-one-sided-fourier-excluding-a-triangular-set-of-coefficients"></a>

$$
q_j(\tau)\longrightarrow1\quad\text{uniformly where}\quad
          |1-\tau|\le C/{N_j},\quad 1-|\tau|\ge c/{N_j}
\tag{10.5.6}
$$

 for fixed $C,c>0$. Indeed $|1-R_j|\le C/j$ there and $\sum_{k>j}|1-D'_k|\le({N_j}/c)\sum_{k>j}\epsilon_k\to0$.

Let $L_s(w)=(s+w)/(1+sw)$, and set

$$
\psi(w)=\sum_j q_j(w)L_{s_j}^{-1}(w),\qquad
                  F^0(z,w)=F^1(z,\psi(w)).
$$

 Then $\psi:{\mathbb D}\to{\mathbb D}$ is holomorphic, and $\psi\circ L_{s_j}\to{\mathrm{id}}$ locally uniformly by [(10.5.6)](#equation-a-scalar-criterion-with-one-sided-fourier-excluding-a-triangular-set-of-coefficients), since $1-s_j\asymp1/{N_j}$.

**Property of $F^0$.** There is no bounded column $G$ for which $B=F^0G$ satisfies

<a id="equation-a-scalar-criterion-with-one-sided-fourier-excluding-a-triangular-set-of-coefficients-2"></a>

$$
B(0,0)\ne0,\qquad [z^k w^l]B=0\quad\text{if }l>k.
\tag{10.5.7}
$$

 In fact the $z^k$ coefficient is a polynomial in $w$ of degree at most $k$, bounded by ${\left\|B\right\|_{\infty}}$. Thus $B(z,L_{s_j}(w))\to B(z,1)$ locally uniformly, by summing a geometrically bounded series on smaller $z$-disks. Its value at $z=0$ is $B(0,0)$. Taking a normal limit of $G(z,L_{s_j}(w))$ would put this nonzero function of $z$ in the ideal of $F^1$. This proof also works if every coefficient extends continuously to $w=1$ and the resulting limit is not identically zero.

<a id="subsection-a-scalar-criterion-with-one-sided-a-common-product-at-each-root-average"></a>

### (vii) A common product at each root average

With [(10.5.6)](#equation-a-scalar-criterion-with-one-sided-fourier-excluding-a-triangular-set-of-coefficients), form

$$
\Phi(z,w)=\sum_{j\ge2}q_j(zw)(z^{{N_j}},w^{{N_j}}),\qquad
                               F=F^0\circ\Phi .
$$

 The open bidisk is preserved, since the absolute weights sum to at most 1 and every nonzero weight uses a point of that bidisk. In particular $F$ is a corona row.

For $x,y\in{\mathbb H},\ N={N_j},\ \omega=e^{2\pi i/N}$, and $d\in\mathbb Z$, define

<a id="equation-a-scalar-criterion-with-one-sided-fourier-a-common-product-at-each-root"></a>

$$
P_{j,d}U(x,y)=\frac1N\sum_{l=0}^{N-1}
          U\big(e^{-x/N}\omega^l, e^{-y/N}\omega^{d-l}\big).
\tag{10.5.8}
$$

 This is holomorphic on $\mathbb H^2$, of norm at most ${\left\|U\right\|_{\infty}}$. The product of the arguments inside the sum is

$$
u=\exp(-(x+y-2\pi i d)/N).
$$

 For every fixed $d$ it satisfies [(10.5.6)](#equation-a-scalar-criterion-with-one-sided-fourier-excluding-a-triangular-set-of-coefficients) uniformly on compact subsets of $\mathbb H^2$. Consequently the values of $\Phi$ inside the sum converge to $(e^{-x},e^{-y})$, uniformly also in the summation index. The main term is this pair multiplied by $q_j(u)$, and the rest is bounded in each coordinate by $1-|q_j(u)|$.

If $Y$ is a fixed bounded holomorphic column and $A=FY$, this proves

<a id="equation-a-scalar-criterion-with-one-sided-fourier-a-common-product-at-each-root-2"></a>

$$
P_{j,d} A-F^0(e^{-x},e^{-y})\,P_{j,d}Y\longrightarrow0
\tag{10.5.9}
$$

 locally uniformly. Only the continuity of $F^0$ on compact subsets of the open bidisk is used. The offsets $d$ will be kept fixed until we have taken the first normal limits. This avoids any need for estimates on [(10.5.5)](#equation-a-scalar-criterion-with-one-sided-fourier-only-fixed-multiples-of-a-growing) on expanding sets of the $\xi$-variable.

<a id="subsection-a-scalar-criterion-with-one-sided-negative-indices-and-the-constant-term"></a>

### (viii) Negative indices and the constant term

Apply the hypothesis [(10.5.5)](#equation-a-scalar-criterion-with-one-sided-fourier-only-fixed-multiples-of-a-growing) to $F$ in [§10.5(vi)](#subsection-a-scalar-criterion-with-one-sided-excluding-a-triangular-set-of-coefficients) and the column $Y$ it gives, along the common subsequence. In [(10.5.8)](#equation-a-scalar-criterion-with-one-sided-fourier-a-common-product-at-each-root) the average keeps exactly those powers $z^i w^k$ for which $i-k$ is divisible by $N$. Thus

<a id="equation-a-scalar-criterion-with-one-sided-fourier-negative-indices-and-the-constant-term"></a>

$$
\begin{aligned}
 P_{j,d}A(x,y)=
      C_0(A)(u)
      &+\sum_{r\ge1}e^{-rx}D_{rN}(A)(u)\\
      &+\sum_{r\ge1}e^{-ry}C_{rN}(A)(u).
 \end{aligned}
\tag{10.5.10}
$$

 For example $k=i+rN$ gives exactly $u^i e^{-ry}$, since $\omega^{(d-l)rN}=1$. Both series are locally uniformly dominated by geometric series, by [(10.5.2)](#equation-a-scalar-criterion-with-one-sided-fourier-two-orientations-of-a-product-level). Under the change

$$
(x,y)\longmapsto(x-i\theta,y+i\theta)
$$

 the value $u$ stays fixed. Hence the last series comprises the negative Fourier coefficients in $\theta$ and the first series the positive ones. By [(10.5.5)](#equation-a-scalar-criterion-with-one-sided-fourier-only-fixed-multiples-of-a-growing), for each fixed $d$ all negative coefficients tend to zero and the mean tends to $c$.

Extract a further common subsequence so that $P_{j,d}Y$ converges locally uniformly for every integer $d$, with limit $Y_d$ of norm at most ${\left\|Y\right\|_{\infty}}$. By [(10.5.9)](#equation-a-scalar-criterion-with-one-sided-fourier-a-common-product-at-each-root-2) the functions

$$
B_d(x,y)=F^0(e^{-x},e^{-y})Y_d(x,y)
$$

 have mean $c$ and zero negative coefficients in the displayed angular parameter, for every fixed $x,y$. We have enough information on these coefficients even though the functions need not yet be single-valued functions of $e^{-x},e^{-y}$ separately. The next averaging will ensure that they are.

<a id="subsection-a-scalar-criterion-with-one-sided-a-second-average-restores-the-two-periods"></a>

### (ix) A second average restores the two periods

From [(10.5.8)](#equation-a-scalar-criterion-with-one-sided-fourier-a-common-product-at-each-root) we have the exact identities

$$
\begin{aligned}
  P_{j,d}U(x+2\pi i,y)&=P_{j,d-1}U(x,y),\\
  P_{j,d}U(x,y+2\pi i)&=P_{j,d-1}U(x,y).
 \end{aligned}
$$

 For the first one replace $l$ by $l-1$ modulo $N$. The identities pass to the limits $Y_d$. Set $\widetilde Y_L=(2L+1)^{-1}\sum_{d=-L}^L Y_d$. Either period shift now changes the function by at most $2{\left\|Y\right\|_{\infty}}/(2L+1)$. A locally uniform subsequential limit is separately periodic and therefore equals $G(e^{-x},e^{-y})$ for a bounded holomorphic column on a product of punctured disks. Boundedness removes both coordinate singularities, for example by the Laurent series. Thus $G\in({H^\infty({\mathbb D^2})})^m$.

The angular mean and negative Fourier identities pass to the averages and their normal limit. With $B=F^0G$ we therefore have, for every $z,w\ne0$ in the bidisk,

$$
\int_{\mathbb T} B(tz,\bar t w){{\,d} m_{{\mathbb T}}}(t)=c,\qquad
        \int_{\mathbb T} t^r B(tz,\bar t w){{\,d} m_{{\mathbb T}}}(t)=0
                                     \quad(r=1,2,\ldots).
$$

 Use Taylor coefficients. The first relation gives $B(0,0)=c$ and vanishing of the higher diagonal coefficients. The second kills all terms with $w$-degree larger than $z$-degree. This contradicts [(10.5.7)](#equation-a-scalar-criterion-with-one-sided-fourier-excluding-a-triangular-set-of-coefficients-2), proving [Theorem 10.5.2](#theorem-only-fixed-multiples-of-a-growing-index) and therefore [Theorem 10.5.1](#theorem-a-scalar-criterion-with-one-sided-fourier-support). $\square$

**The role of the first substitution.** The negative coefficients alone need to vanish because [§10.5(v)](#subsection-a-scalar-criterion-with-one-sided-a-preliminary-row) already excludes every triangular output with nonzero constant term. Without that step one might ask for all the nonzero coefficients in [(10.5.10)](#equation-a-scalar-criterion-with-one-sided-fourier-negative-indices-and-the-constant-term) to disappear. The mean equation and a single sign suffice.

<a id="subsection-a-scalar-criterion-with-one-sided-any-prescribed-finite-set-of-indices"></a>

### (x) Any prescribed finite set of indices

Suppose $0<\delta\le |F|\le1$ on the bidisk. Let $0=l_1<l_2<\cdots<l_k$ be any finite list.

<a id="theorem-any-prescribed-finite-set-of-indices"></a>

#### Theorem 10.5.3.

 There is a column $Y\in({H^\infty({\mathbb D^2})})^m$ with

<a id="equation-a-scalar-criterion-with-one-sided-fourier-any-prescribed-finite-set-of-indices"></a>

$$
C_{l_i}(FY)=\begin{cases}1&i=1,\\0&i>1,\end{cases}
         \qquad {\left\|Y\right\|_{\infty}}\le C(m,\delta,k).
\tag{10.5.11}
$$

 These are identities on the disk of $u$'s. The bound is independent of the sizes and gaps of the indices. In particular $k=1$ gives the mean condition of [(10.5.1)](#equation-a-scalar-criterion-with-one-sided-fourier) alone. We first treat $F$ in the bidisk algebra.

**A pointwise family of columns.** For each $u\in{\overline{\mathbb D}}$ there exist $k$ columns $Z_q$ in the bidisk algebra of norm at most $C(m,\delta,k)$ for which the $k$-by-$k$ matrix

$$
(C_{l_i}(FZ_q)(u))_{i,q}
$$

 has operator distance at most $1/4$ from the identity.

For small $|u|$ choose a disk algebra solution $D(w)$ of $F(0,w)D(w)=1$, of norm at most $C_\delta$, by the disk corona theorem [[11]](../references.md#ref-carleson-corona) and dilation. Use $Z_q=w^{l_q}D(w)$. At zero the matrix is the identity. Each entry has disk norm at most $C_\delta$, so its change is at most $2 C_\delta |u|$ on $|u|\le1/2$. This proves the claim for $|u|\le c(\delta,k)$.

For $|u|=1$, approximate the continuous column $F^*/|F|^2$ on $\mathbb T^2$ by a Laurent polynomial $L$ with ${\left\|FL-1\right\|_{\infty}}<1/(4k)$, ${\left\|L\right\|_{\infty}}\le 2/\delta$. Multiply by $(zw/u)^d$ to clear all negative indices, and by $w^{l_q}$ for column $q$. On $zw=u$ the first multiplier is 1. Formula [(10.5.2)](#equation-a-scalar-criterion-with-one-sided-fourier-two-orientations-of-a-product-level) gives the claim.

<a id="subsection-a-scalar-criterion-with-one-sided-an-annulus-and-finitely-many-disk-equations"></a>

### (xi) An annulus and finitely many disk equations

For $c(\delta,k)<|u|<1$ use the bounded extension result in [§11.3](semigroup-curves-and-concentrated-measures.md#section-monomial-curves-and-the-inverse-radius). It gives a bidisk column $Z$ with

$$
FZ=1\quad(zw=u),\qquad
                   {\left\|Z\right\|_{\infty}}\le C_\delta/|u|.
$$

 For $|u|<\rho<1$, absolute convergence on the interior circle gives

$$
\int_{\mathbb T} H(u/(\rho t),\rho t)\bar t^l{{\,d} m_{{\mathbb T}}}(t)=\rho^l C_l(H)(u).
$$

 Thus $C_{l_i}(F w^{l_q}Z)(u)=\delta_{iq}$. Dilating $Z$ to the bidisk algebra gives the desired approximation by convergence on this interior circle.

**A single analytic choice.** By continuity, compactness of the closed disk, and the preceding claim, choose finitely many columns $Z_1,\ldots,Z_M$ of the same bounded size $L$, so that for each $u$ a selection of $k$ columns gives a matrix within $1/2$ of the identity. Put

$$
p_i(u)=(C_{l_i}(F Z_q)(u))_{1\le q\le M}
                                          \in\ell^\infty_M .
$$

 For all $\lambda\in\mathbb C^k$, using the selected submatrix,

$$
(2\sqrt k)^{-1}|\lambda|
      \le \left\|\sum_i\lambda_i p_i(u)\right\|_{\ell^\infty}
      \le L\sqrt k|\lambda| .
$$

 By the finite-output disk result in [§18.4(v)](selection-composition-and-retractions.md#subsection-banach-space-data-and-analytic-averages-a-bound-independent-of-the-input-dimension), there is an analytic $g:{\mathbb D}\to\ell^1_M$ with $p_i g=\delta_{i1}$ and norm bounded by a constant depending only on $L,k$. In particular the number $M$ is immaterial. Use $Y=\sum_{q=1}^M g_q(zw)Z_q$. The multiplication rule following [(10.5.4)](#equation-a-scalar-criterion-with-one-sided-fourier-two-orientations-of-a-product-level-3) gives [(10.5.11)](#equation-a-scalar-criterion-with-one-sided-fourier-any-prescribed-finite-set-of-indices).

<a id="subsection-a-scalar-criterion-with-one-sided-one-column-can-handle-a-new-list-at-each-scale"></a>

### (xii) One column can handle a new list at each scale

For general bounded holomorphic $F$ apply the bidisk algebra result to its dilations and take a normal limit of the columns. For each fixed $u$ and $l$, $C_l(A)(u)$ is continuous under locally uniform convergence of $A$. This follows by using the interior circle of [§10.5(x)](#subsection-a-scalar-criterion-with-one-sided-any-prescribed-finite-set-of-indices) when $u\ne0$, and by taking a Taylor coefficient at $u=0$. This finishes [Theorem 10.5.3](#theorem-any-prescribed-finite-set-of-indices). $\square$

<a id="theorem-one-column-can-handle-a-new-list-at-each-scale"></a>

#### Theorem 10.5.4.

 At each $j$ choose a list $I_j$ of at most $k$ positive integers, with no relation between different lists. There is a single bounded column $Y$, of norm at most $C(m,\delta,k)$, such that $A=FY$ satisfies

<a id="equation-a-scalar-criterion-with-one-sided-fourier-one-column-can-handle-a-new"></a>

$$
C_0(A)=1,\qquad
     \max_{l\in I_j}
            |C_l(A)(e^{-\xi/{N_j}})|\longrightarrow0
                       \quad\text{locally uniformly on }{\mathbb H} .
\tag{10.5.12}
$$

 For an empty list interpret the maximum as zero.

**Proof.** Use [Theorem 10.5.3](#theorem-any-prescribed-finite-set-of-indices) to get $Y_j$ for the list $\{0\}\cup I_j$ and a fixed $Y_*$ for the index zero. With [(10.5.6)](#equation-a-scalar-criterion-with-one-sided-fourier-excluding-a-triangular-set-of-coefficients), put

$$
Y=Y_*+\sum_{j\ge2} q_j(zw)(Y_j-Y_*).
$$

 The sum converges locally uniformly, with norm at most three times the common bound for the columns. The mean identity follows by [(10.5.2)](#equation-a-scalar-criterion-with-one-sided-fourier-two-orientations-of-a-product-level) and the multiplication rule, since each difference has zero mean on every level. For $u=e^{-\xi/{N_j}}$, $q_j(u)\to1$ on compact subsets of ${\mathbb H}$, and the other absolute weights sum to $o(1)$. Thus the differences of the $C_l$ values from those for $F Y_j$ tend to zero uniformly even over the indicated varying lists. This proves [(10.5.12)](#equation-a-scalar-criterion-with-one-sided-fourier-one-column-can-handle-a-new). $\square$

If the bound in [(10.5.11)](#equation-a-scalar-criterion-with-one-sided-fourier-any-prescribed-finite-set-of-indices) were uniform in the number of indices, one could take $I_j=\{{N_j},2{N_j},\ldots,j{N_j}\}$ in [(10.5.12)](#equation-a-scalar-criterion-with-one-sided-fourier-one-column-can-handle-a-new). The number of required indices is the outstanding issue in this approach.

<a id="subsection-a-scalar-criterion-with-one-sided-one-thin-part-of-the-taylor-matrix"></a>

### (xiii) One thin part of the Taylor matrix

For $A=FY$ with mean $C_0(A)=1$, the selected-index criterion [(10.5.5)](#equation-a-scalar-criterion-with-one-sided-fourier-only-fixed-multiples-of-a-growing) holds if the polynomials

$$
C_l(A)(u)=\sum_i a_{i,i+l}u^i
$$

 have degrees $o(l)$ as $l\to\infty$. Zero polynomials are allowed. In fact, it is enough that this polynomial condition hold on $l=r{N_j}$ as $j\to\infty$ for each fixed $r\ge1$. There is no condition on the part of the matrix below the main diagonal.

**Proof.** Whenever $C_l(A)$ is a polynomial, it has a value at 1. For every finite set of such indices, [(10.5.3)](#equation-a-scalar-criterion-with-one-sided-fourier-two-orientations-of-a-product-level-2) and Parseval give

$$
\sum_l |C_l(A)(1)|^2\le\left\|A\right\|_{\infty}^2
$$

 by taking $u\uparrow1$. These values tend to zero along any sequence of distinct indices. A disk polynomial $P$ of positive degree $D$ satisfies ${\left\|P'\right\|_{\infty}}\le e D{\left\|P\right\|_{\infty}}$ by the Cauchy estimate on disks of radius $1/D$, using $|P(z)|\le |z|^D{\left\|P\right\|_{\infty}}$ outside the unit disk by the reverse polynomial. Apply this with $l=r{N_j}$ and $P=C_l(A)$. Since ${\left\|P\right\|_{\infty}}\le{\left\|A\right\|_{\infty}}$ and $|1-e^{-\xi/{N_j}}|=O(1/{N_j})$ on compact sets, the change from $P(1)$ tends to zero. Constants present no issue. This proves [(10.5.5)](#equation-a-scalar-criterion-with-one-sided-fourier-only-fixed-multiples-of-a-growing). $\square$

The proof also works for disk algebra $C_{r{N_j}}(A)$ with ${\left\|(C_{r{N_j}}(A))'\right\|_{\infty}}=o({N_j})$. For unrestricted $A$ one cannot simply substitute $u=1$ in every bounded disk function $C_l(A)$, and square summability at a single point would not by itself control the change on the indicated scale.

<a id="subsection-a-scalar-criterion-with-one-sided-continuous-slices-in-one-variable"></a>

### (xiv) Continuous slices in one variable

There is also a criterion using a much larger Taylor support in one direction. The full assertion is equivalent to asking that every corona row $F$ admit a bounded holomorphic column $Y$ with $A=FY\ne0$, such that

<a id="equation-a-scalar-criterion-with-one-sided-fourier-continuous-slices-in-one-variable"></a>

$$
A(z,\cdot)\in A({\mathbb D})
                                  \quad\text{for every }z\in{\mathbb D}.
\tag{10.5.13}
$$

 It is enough to require continuity of these slices at just one common boundary point $a$, provided $A(z,a)$ is nonzero for at least one $z$. The point $a$ may depend on $A$.

**Proof.** When the full assertion fails, take $F^1$ as in [§10.5(iv)](#subsection-a-scalar-criterion-with-one-sided-continuation-of-small-differences). Repeat [§10.5(v)](#subsection-a-scalar-criterion-with-one-sided-a-preliminary-row) using the substitutions

$$
\psi(w)=\sum_{j\ge2} q_j(w)\,
                      L_{s_j}^{-1}(\bar\alpha_j w)
$$

 where the phases $\alpha_j\in{\mathbb T}$ have every point of ${\mathbb T}$ as a subsequential limit. In the weights in [§10.5(v)](#subsection-a-scalar-criterion-with-one-sided-a-preliminary-row) replace $1-\tau$ in $R_j$ by $1-\bar\alpha_j\tau$. The bound for the tail factors there is unchanged. Thus $\psi(\alpha_j L_{s_j}(w))\to w$ locally uniformly. Take $F(z,w)=F^1(z,\psi(w))$.

Under [(10.5.13)](#equation-a-scalar-criterion-with-one-sided-fourier-continuous-slices-in-one-variable) some $a$ has $A(z,a)\ne0$ at some interior $z$, by the maximum principle on that slice. Under the weaker assumption such an $a$ is given. Along indices with $\alpha_j\to a$, take a normal limit of $Y(z,\alpha_j L_{s_j}(w))$. By pointwise continuity of the indicated slices its pairing with $F^1$ equals $A(z,a)$, independently of $w$. The limit is bounded, and the pairing is a nonzero bounded holomorphic function of $z$. This contradicts the choice of $F^1$. The reverse implication uses the target 1. $\square$

For instance [(10.5.13)](#equation-a-scalar-criterion-with-one-sided-fourier-continuous-slices-in-one-variable) holds if the $z^k$ coefficients of the output are polynomials in $w$ of any finite degrees, with no common growth rate for those degrees.

<a id="subsection-a-scalar-criterion-with-one-sided-a-convergent-norm-with-moving-coefficients"></a>

### (xv) A convergent norm with moving coefficients

The scalar limit $\lim_{s\uparrow1}\left\|\mathcal V_A(s)\right\|_2^2$ along the real radius need not imply $\liminf_j\mathcal E_j(A)=0$, even when the mean is 1. For $n=1,2,4,8,\ldots$, put

$$
Q_n(u)=\frac{u^n}{1+n(1-u)},\qquad
       h_n(u)=\frac1{1+n(1-u)}
             \sqrt{1-\left(u^n\frac{1+n(1-u)}{1+2n(1-u)}\right)^2}.
$$

 The square root is the branch positive on the positive axis. Its argument has positive real part, since $|1+n(1-u)|\le |1+2n(1-u)|$. Set

$$
A(z,w)=1+\sum_{n=2^k,\ k\ge0} w^n h_n(zw).
$$

 This is bounded holomorphic. Indeed with $d=|1-u|$,

$$
|h_n(u)|\le C\min(\sqrt{nd},1/(nd)).
$$

 For $nd\le1$, use $|1-u^n|\le nd$ and the analogous difference from 1 of the rational factor. For $nd>1$ bound the square root by $\sqrt2$. Summing the two geometric series is uniform in $d>0$.

At real $0<s<1$, $s^{2n}|h_n(s)|^2=Q_n(s)^2-Q_{2n}(s)^2$. Only these negative Fourier indices and the constant occur, so the sum telescopes to give

$$
\left\|\mathcal V_A(s)\right\|_2^2=1+Q_1(s)^2\longrightarrow2 .
$$

 But at $s=s_j$ and $n={N_j}$,

$$
s_j^{2n}|h_n(s_j)|^2
                 \longrightarrow e^{-2}/4-e^{-4}/9>0.
$$

 Thus [(10.5.5)](#equation-a-scalar-criterion-with-one-sided-fourier-only-fixed-multiples-of-a-growing) fails already at $r=1,\xi=1$. By [§10.5(ii)](#subsection-a-scalar-criterion-with-one-sided-only-fixed-multiples-of-a-growing-index)–[§10.5(iii)](#subsection-a-scalar-criterion-with-one-sided-the-factor-that-rules-out-a-nonzero-constant) the scalar change in [(10.5.1)](#equation-a-scalar-criterion-with-one-sided-fourier) cannot have lower limit zero. This example separates the tests on a particular output. It does not exclude another choice of column for any corona row.

<a id="section-holomorphic-localization-and-gluing-on-annuli"></a>

## 10.6. Holomorphic localization and gluing on annuli

The fibers of $zw$ over nonzero points are annuli. Using both boundary components gives transfer estimates independent of the width. The hypotheses on packing or compatible local solutions are spelled out separately from the estimates on each fiber.

Set $p(z,w)=zw$ and $\Omega(U)=\{(z,w)\in{\mathbb D^2}:p(z,w)\in U\}$. The nonzero fibers $p=t$ are annuli. We use both boundary circles to join holomorphic functions on regions of the form $\Omega(U)$. The estimates are uniform even when an annulus has arbitrarily small width.

<a id="theorem-conditional-inversion-by-analytic-localization"></a>

#### Theorem 10.6.1. Conditional inversion by analytic localization (conditional)

 Let $F$ be a holomorphic row on the bidisk, $\delta\le |F|\le1$. Suppose the projection under $p$ of $\{|F_1|<\eta\}$ meets a family of disk boxes with a Carleson packing bound $A$. Then $FG=1$ has a holomorphic solution with

$$
{\left\|G\right\|_{\infty}}\le C_{\delta,\eta}(1+A).
$$

 [§10.6(vii)](#subsection-holomorphic-localization-and-gluing-on-annuli-a-packing-condition-for-corona-data) gives a more general result with different inverses allowed on different components. The constants are independent of the length of the row.

<a id="proposition-approximate-powers"></a>

#### Proposition 10.6.2. Approximate powers

 The estimate of [§28.8](finite-tests-and-polynomial-relations.md#section-cuts-for-approximate-powers) holds if the zeros of $a^{k+1}-b^k$ are any collection of entire levels $zw=t_j$. [§10.6(xiii)](#subsection-holomorphic-localization-and-gluing-on-annuli-partial-levels-and-the-cost-of-cuts) gives a weighted condition allowing other zeros. These levels typically have large projections to both coordinate disks.

<a id="open-problem-compatible-inverses-on-overlapping-strips"></a>

#### Open problem 10.6.3. Compatible inverses on overlapping strips

 [§10.6(xvi)](#subsection-holomorphic-localization-and-gluing-on-annuli-uniform-estimates-on-individual-strips) applies the construction to [Theorem 6.1.6](structured-data-and-the-singular-reduction.md#theorem-classification-of-one-variable-factors-in-the-product-coordinate). Each of a family of overlapping strips has a uniform inverse. The missing step is to choose the inverses with simultaneous control of their differences. The full corona problem is unresolved here.

<a id="subsection-holomorphic-localization-and-gluing-on-annuli-working-with-both-boundary-circles"></a>

### (i) Working with both boundary circles

Let $0<R\le1$, $|t|<R^2$. On the fiber of $p=t$ in $R{\mathbb D^2}$ take a bounded analytic $f$, possibly matrix valued. At $t=0$ take two disk functions agreeing at the origin. Use the traces

$$
X(\zeta)= f(R\zeta,t/(R\zeta)),\qquad
   Y(\zeta)= f(t/(R\zeta),R\zeta),\qquad |\zeta|=1.
$$

 For functions on the open annulus take weak-star limits from inside. Their Fourier coefficients are determined by the Laurent series, so there is no choice of trace. For $j\ge1$, with $c=t/R^2$, one has

<a id="equation-holomorphic-localization-and-gluing-on-annuli-working-with-both-boundary-circles"></a>

$$
\widehat X(0)=\widehat Y(0),\qquad
 \widehat X(-j)=c^j\widehat Y(j),\qquad
 \widehat Y(-j)=c^j\widehat X(j).
\tag{10.6.1}
$$

 At zero the same relations hold.

For an integer $n\ge1$, let $m_j=1$ for $|j|\le n$, zero for $|j|\ge 2n$, linear in between. At $n=0$ use $m_0=1$ and $m_j=0$ otherwise. The convolution operator $S_n$ with multipliers $m_j$ has norm at most three, by taking twice the Fejér mean of order $2n$ minus the one of order $n$, in the convention with weights $(1-|j|/n)_+$.

The following two regimes will suffice, with fixed $b>0$ and $B<\infty$.

<a id="equation-holomorphic-localization-and-gluing-on-annuli-working-with-both-boundary-circles-2"></a>

$$
\begin{array}{ll}
   n=0,    & |c|\le 1-b,\\[2pt]
   n\ge1,  & n(1-|c|)\ge b,\qquad |c|^{-2n}\le B .
 \end{array}
\tag{10.6.2}
$$

 In particular one may use $n=0$ for $|c|\le1/2$ and $n=\lceil(1-|c|)^{-1}\rceil$ otherwise, with absolute parameters.

<a id="subsection-holomorphic-localization-and-gluing-on-annuli-a-formula-that-acts-on-arbitrary-traces"></a>

### (ii) A formula that acts on arbitrary traces

For $u=z/R,\ v=w/R$ in the disk, put

$$
L(u)=\sum_j m_j\widehat X(j)u^j,\qquad
 H(X,Y;u)=\mathcal P[(I-S_n)X](u)
             -\sum_{j>0}(1-m_j)(c\bar u)^j\widehat Y(j)
$$

 where $\mathcal P$ is Poisson extension. Use

<a id="equation-holomorphic-localization-and-gluing-on-annuli-a-formula-that-acts-on-arbitrary"></a>

$$
\boxed{\ \Lambda_t(X,Y)(z,w)=
      (uv/c)^{2n} L(u)+H(X,Y;u)+H(Y,X;v).\ }
\tag{10.6.3}
$$

 Take the first term to be $\widehat X(0)$ if $n=0$, and cancel negative powers at $u=0$ if $n>0$. In [(10.6.3)](#equation-holomorphic-localization-and-gluing-on-annuli-a-formula-that-acts-on-arbitrary), $R,n$ are held fixed. For each fixed $z,w$ the functional on arbitrary bounded traces is holomorphic in $t$ where defined.

Under [(10.6.2)](#equation-holomorphic-localization-and-gluing-on-annuli-working-with-both-boundary-circles-2) the first term has norm at most $3\max(1,B){\left\|X\right\|_{\infty}}$ by the maximum principle. The Poisson terms cost at most four each. The series term in $H$ pairs $Y$ with the kernel evaluated at $q=c\bar u\bar\zeta$,

$$
\sum_{j>0}(1-m_j)q^j
       =\frac{q^{n+1}(1-q^n)}{n(1-q)^2}\quad(n>0).
$$

 Its normalized $L^1$ norm is at most $2/[n(1-|c|^2)]\le2/b$. At $n=0$ use the geometric series bound $1/b$. Thus

<a id="equation-holomorphic-localization-and-gluing-on-annuli-a-formula-that-acts-on-arbitrary-2"></a>

$$
{\left\|\Lambda_t(X,Y)\right\|_{\infty}}\le C_{b,B}
                  \max({\left\|X\right\|_{\infty}},{\left\|Y\right\|_{\infty}}).
\tag{10.6.4}
$$

 All bounds follow by integration against scalar kernels, also for operator norms. Holomorphy in $z,w$ will only be required for *compatible* traces.

<a id="subsection-holomorphic-localization-and-gluing-on-annuli-extension-and-division-at-a-fixed-level"></a>

### (iii) Extension and division at a fixed level

If $X,Y$ come from $f$, [(10.6.1)](#equation-holomorphic-localization-and-gluing-on-annuli-working-with-both-boundary-circles) cancels all negative terms in both Poisson integrals. We obtain

$$
H(X,Y;u)=\sum_{j>0}(1-m_j)u^j\widehat X(j)
$$

 and the corresponding formula for $H(Y,X;v)$. Thus [(10.6.3)](#equation-holomorphic-localization-and-gluing-on-annuli-a-formula-that-acts-on-arbitrary) is holomorphic in $z,w$. It gives exactly $f$ on $zw=t$ by the Laurent series, including the constant and both Taylor series on the axes at zero. This is the extension in [§7.2(xv)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-extending-an-annulus-with-an-absolute-bound), now written to have the additional property [(10.6.4)](#equation-holomorphic-localization-and-gluing-on-annuli-a-formula-that-acts-on-arbitrary-2) for unequal or incompatible data.

At $R=1$ let $E_t$ denote the resulting linear extension with the absolute parameters of [§10.6(i)](#subsection-holomorphic-localization-and-gluing-on-annuli-working-with-both-boundary-circles). Its norm is at most $C_0$, independent of $t$. For data continuous on the open bidisk the extensions of the restrictions are measurable in $t$. Indeed [(10.6.1)](#equation-holomorphic-localization-and-gluing-on-annuli-working-with-both-boundary-circles) and all positive coefficients can be computed on the interior circles of radii $(1+|t|)/2$, correcting the powers of the radius. Formula [(10.6.3)](#equation-holomorphic-localization-and-gluing-on-annuli-a-formula-that-acts-on-arbitrary) for compatible data then uses only these coefficients and a measurable choice of $n$.

**Division.** Write $\rho(x,t)=|(x-t)/(1-\bar t x)|$. If $B$ is bounded holomorphic on ${\mathbb D^2}$ and vanishes on the entire fiber $p=t$, then

<a id="equation-holomorphic-localization-and-gluing-on-annuli-extension-and-division-at-a-fixed"></a>

$$
|B(z,w)|\le{\left\|B\right\|_{\infty}}\,\rho(p(z,w),t).
\tag{10.6.5}
$$

 Divide by $(p-t)/(1-\bar t p)$. The quotient is holomorphic by the local coordinates away from the crossing and by Taylor expansion there. On the distinguished torus of $r{\mathbb D^2}$ the denominator in this division tends uniformly to modulus one as $r\uparrow1$. Apply the maximum principle. Successive divisions give the product version of [(10.6.5)](#equation-holomorphic-localization-and-gluing-on-annuli-extension-and-division-at-a-fixed) for any finite set of distinct levels.

<a id="subsection-holomorphic-localization-and-gluing-on-annuli-correcting-a-function-on-moving-annuli"></a>

### (iv) Correcting a function on moving annuli

Let $d(t)=1-|t|$ and let $\sigma\ge0$ be measurable with

<a id="equation-holomorphic-localization-and-gluing-on-annuli-correcting-a-function-on-moving-annuli"></a>

$$
d(t)\sigma(t)\le A,\quad
   \int_{Q_I}\sigma\,dA_0\le A|I|,\quad
   Q_I=\{t:\arg(t)/(2\pi)\in I,\ d(t)\le|I|\}.
\tag{10.6.6}
$$

 Use ordinary area $dA_0$, normalized lengths of arcs $I$ in the circle and $A\ge1$. The first inequality is required almost everywhere.

<a id="lemma-transfer-lemma"></a>

#### Lemma 10.6.4. Transfer lemma

 Let $f$ be continuous on ${\mathbb D^2}$ and holomorphic along each fiber of $p$, with $|f|\le M\sigma(p)$. There exists a continuous $T$ with

<a id="equation-holomorphic-localization-and-gluing-on-annuli-correcting-a-function-on-moving-annuli-2"></a>

$$
{\bar\partial} T=f\,{\bar\partial}\bar p,\qquad
                   {\left\|T\right\|_{\infty}}\le C M A .
\tag{10.6.7}
$$

 Here ${\bar\partial}\bar p=\bar w\,d\bar z+\bar z\,d\bar w$, and the equation is distributional. Scalar, vector and matrix data are allowed with the same constants.

**Proof.** For a new variable $t$, let $D(t,Z)=E_t(f|_{p=t})(Z)$ on ${\mathbb D}\times{\mathbb D^2}$, writing $Z=(z,w)$. It is measurable in $t$, holomorphic in $Z$ and bounded by $C_0 M\sigma(t)$ for almost every $t$. Apply the linear disk integral of [§28.8(xiii)](finite-tests-and-polynomial-relations.md#subsection-cuts-for-approximate-powers-the-linear-disk-correction), in $t$, with $Z$ as parameter. It has the form of a Cauchy kernel times a holomorphic factor that is one on the diagonal, with absolute integral bounded by $C M A$. Thus there is a function $S(t,Z)$ such that

$$
{\partial_{\bar t}} S=D,\qquad {\left\|S\right\|_{\infty}}\le C M A,\qquad
              S(t,\cdot)\ \text{holomorphic}.
$$

 It has a jointly continuous representative. Locally subtract the ordinary Cauchy transform of $D$ cut off in the $t$ variable. This transform is continuous by local boundedness and translation continuity of its kernel in $L^1$, and the difference is jointly holomorphic.

<a id="subsection-holomorphic-localization-and-gluing-on-annuli-why-restriction-preserves-the-equation"></a>

### (v) Why restriction preserves the equation

Take $T(Z)=S(p(Z),Z)$. Smooth $S$ locally by convolution in $t$ with a smooth probability kernel of radius $\varepsilon$, denoting the resulting functions by $S_\varepsilon,D_\varepsilon$. They remain holomorphic in $Z$. The chain rule gives

$$
{\bar\partial}[S_\varepsilon(p(Z),Z)]=D_\varepsilon(p(Z),Z)\,{\bar\partial}\bar p .
$$

 The left primitives converge locally uniformly to $T$.

Where $z\ne0$, for $u$ close to $t=p(Z)$, use $Z_u=(z,u/z)$. On a small compact neighborhood with $|z|$ bounded below, these points stay in a compact subset of the bidisk. For almost every $u$,

$$
D(u,Z_u)=f(Z_u),\qquad
      |D(u,Z)-D(u,Z_u)|\le C|t-u|
$$

 by extension and Cauchy's inequality with [(10.6.6)](#equation-holomorphic-localization-and-gluing-on-annuli-correcting-a-function-on-moving-annuli), locally uniformly. Thus $D_\varepsilon(p(Z),Z)\to f(Z)$ locally uniformly there by continuity of $f$. Use the other variable where $w\ne0$. Even at the origin the compositions are locally uniformly bounded, so dominated convergence gives [(10.6.7)](#equation-holomorphic-localization-and-gluing-on-annuli-correcting-a-function-on-moving-annuli-2) on all of ${\mathbb D^2}$. $\square$

**Why measurability suffices.** The extension may change its Fourier cutoff as the annulus moves. We did not differentiate this family of operators. The barred derivative was taken only after solving in the independent disk. The final evaluation used equality on every fiber and interior Cauchy estimates.

**Disk conventions.** In applications use the Whitney boxes $W_J$, their enlargements $U_J$, the disks $D_J$ and the smooth functions $\theta_J$ of [§28.8(iv)](finite-tests-and-polynomial-relations.md#subsection-cuts-for-approximate-powers-a-condition-for-moving-zeros) and [§28.8(vi)](finite-tests-and-polynomial-relations.md#subsection-cuts-for-approximate-powers-charging-a-shared-edge-only-once). Thus $d\asymp|J|$ on $D_J$, the $U_J$'s have bounded overlap and $\sum\theta_J=1$, with supports in $U_J$ and $|\nabla\theta_J|\le C/|J|$. Each $U_J$ is connected, with closure in $D_J$ by a uniform hyperbolic margin.

<a id="subsection-holomorphic-localization-and-gluing-on-annuli-preserving-the-row-identity"></a>

### (vi) Preserving the row identity

Use a holomorphic row $F$ on ${\mathbb D^2}$ with ${\left\|F\right\|_{\infty}}\le1$. Let $V$ be a smooth column with $FV=1$, ${\left\|V\right\|_{\infty}}\le L$. Suppose that

$$
{\bar\partial} V=f\,{\bar\partial}\bar p,\qquad |f|\le M\sigma(p),
$$

 where $V,f$ are holomorphic on each fiber, $f$ is continuous, and [(10.6.6)](#equation-holomorphic-localization-and-gluing-on-annuli-correcting-a-function-on-moving-annuli) holds. Then $Ff=0$ by differentiation away from the origin and continuity. Form the skew matrix

$$
B=f V^{\mathsf T}-V f^{\mathsf T},\qquad
      B F^{\mathsf T}=f,\qquad |B|\le2LM\sigma(p).
$$

 Apply [(10.6.7)](#equation-holomorphic-localization-and-gluing-on-annuli-correcting-a-function-on-moving-annuli-2) to obtain ${\bar\partial} T=B\,{\bar\partial}\bar p$, keeping $T$ skew by antisymmetrization. It follows that

<a id="equation-holomorphic-localization-and-gluing-on-annuli-preserving-the-row-identity"></a>

$$
G=V-TF^{\mathsf T},\qquad FG=1,\qquad
         {\bar\partial} G=0,\qquad {\left\|G\right\|_{\infty}}\le L+C L M A .
\tag{10.6.8}
$$

 The norm for columns is Euclidean and that for matrices is the operator norm. This is why no factor depending on the length of $F$ is present.

**A version on a smaller domain.** Suppose $V,f$ are defined on $\Omega(U)$, for an open subset $U$ of the disk. For a relatively closed region inside $U$ on which a smooth cutoff $\chi$ on the disk equals one in a neighborhood, with $0\le\chi\le1$ and relative support in $U$, extend $\chi(p)B$ by zero. Apply [(10.6.7)](#equation-holomorphic-localization-and-gluing-on-annuli-correcting-a-function-on-moving-annuli-2) globally. Formula [(10.6.8)](#equation-holomorphic-localization-and-gluing-on-annuli-preserving-the-row-identity) then gives an inverse on the desired region. The estimate only needs [(10.6.6)](#equation-holomorphic-localization-and-gluing-on-annuli-correcting-a-function-on-moving-annuli) for a majorant of $\chi(p)|f|$, and no derivative of this cutoff occurs. For a union of complete fibers the matrix being extended is still holomorphic along the fibers.

<a id="subsection-holomorphic-localization-and-gluing-on-annuli-a-packing-condition-for-corona-data"></a>

### (vii) A packing condition for corona data

Let $C$ be relatively closed in ${\mathbb D}$. Mark an index $J$ as active when $U_J$ meets $C$. Suppose for all dyadic arcs $I$

<a id="equation-holomorphic-localization-and-gluing-on-annuli-a-packing-condition-for-corona-data"></a>

$$
\sum_{\substack{J\subset I\\J\ {\rm active}}}|J|
                    \le A |I|,\qquad A\ge1 .
\tag{10.6.9}
$$

 Let $\delta\le|F|\le1$ on the whole bidisk. Assume each component $O$ of ${\mathbb D}\setminus C$ has a holomorphic inverse column for $F$ on $\Omega(O)$ of norm at most $K$.

<a id="theorem-localization-theorem"></a>

#### Theorem 10.6.5. Localization theorem (conditional)

 There exists a global holomorphic inverse of norm at most $C_{\delta,K}(1+A)$. No agreement is assumed between the given columns.

**Local columns.** For $t\ne0$ solve on $p=t$ by the disk corona theorem with bound depending only on $\delta$, as proved for finite rows in [§7.2(xxv)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-a-disk-estimate-independent-of-the-row-length)–[§7.2(xxvi)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-the-slice-gap-and-a-bound-near-one). Use $z=\exp v$ on the strip $\log|t|<{\operatorname{Re}} v<0$. The disk solution, transported to the strip, can be averaged over translates $v+2\pi i j$, $0\le j<n$. The error under one translation is $O_\delta(1/n)$, so a normal limit descends to the annulus with the same bound.

At $t=0$ solve on both axes separately. If $g_1,g_2$ are the columns as functions of $z,w$, replace $g_2(w)$ by

$$
g_2(w)+(I-g_2(w)F(0,w))(g_1(0)-g_2(0)).
$$

 They now agree at the origin and the pairing stays one. Apply $E_t$ in either case to get a column $P_t$ on the bidisk of norm at most $L_\delta$, with $FP_t=1$ on the given fiber. By [(10.6.5)](#equation-holomorphic-localization-and-gluing-on-annuli-extension-and-division-at-a-fixed),

$$
|1-FP_t|\le(1+L_\delta)\rho(p,t).
$$

 Thus $P_t/(FP_t)$ gives a holomorphic inverse of norm at most $2L_\delta$ where $\rho(p,t)<[2(1+L_\delta)]^{-1}$.

<a id="subsection-holomorphic-localization-and-gluing-on-annuli-counting-only-where-the-columns-change"></a>

### (viii) Counting only where the columns change

For inactive $J$ use the given column on its component, with weight $\theta_J(p)$. For active $J$ refine $\theta_J$ into nonnegative smooth summands supported in the small disks of [§10.6(vii)](#subsection-holomorphic-localization-and-gluing-on-annuli-a-packing-condition-for-corona-data), using $O_\delta(1)$ pieces with gradients at most $C_\delta/|J|$. This follows by taking coordinates by a disk automorphism centered at the center of $D_J$: the transformed $\overline U_J$ lies in a fixed compact subdisk. Use a fixed finite partition there and multiply by $\theta_J$ on returning to the disk. Use the local columns with these refined weights.

Call the resulting weighted sum $V$. It satisfies $FV=1$ and ${\left\|V\right\|_{\infty}}\le\max(K,2L_\delta)$. All weights are evaluated at $p$. Consequently ${\bar\partial} V=f\,{\bar\partial}\bar p$, with

$$
|f|\le C_{\delta,K}\sigma(p),\qquad
        \sigma(t)=\sum_{J\ {\rm active}}
                         \frac{\mathbf{1}_{U_J}(t)}{|J|}.
$$

 In fact if an inactive term occurs, all such columns at that point coincide. Subtract this common column before multiplying by the derivatives of the weights, whose sum is zero. If all terms are active, use the ordinary derivative bound. Both $V$ and $f$ are holomorphic along fibers. By [(10.6.9)](#equation-holomorphic-localization-and-gluing-on-annuli-a-packing-condition-for-corona-data), $\sigma$ satisfies [(10.6.6)](#equation-holomorphic-localization-and-gluing-on-annuli-correcting-a-function-on-moving-annuli) with $C A$, by the box enlargement argument of [§28.8(vi)](finite-tests-and-polynomial-relations.md#subsection-cuts-for-approximate-powers-charging-a-shared-edge-only-once). Apply [(10.6.8)](#equation-holomorphic-localization-and-gluing-on-annuli-preserving-the-row-identity). $\square$

**Sublevel projection.** Let $E=p(\{|F_1|<\eta\})$. Suppose $\sum_{J\subset I,\,W_J\cap E\ne\varnothing}|J|\le A|I|$. Take $C$ to be the union of closures of those marked boxes. The family is locally finite. Each marked box meets boundedly many $U_J$ of comparable size, so [(10.6.9)](#equation-holomorphic-localization-and-gluing-on-annuli-a-packing-condition-for-corona-data) holds with $C' A$, by covering a constant enlargement of $I$ by boundedly many dyadic arcs of comparable length. Off $C$ use the first unit column divided by $F_1$. This proves the first assertion in [§10.6](#section-holomorphic-localization-and-gluing-on-annuli).

<a id="subsection-holomorphic-localization-and-gluing-on-annuli-from-analytic-disks-to-an-entire-region"></a>

### (ix) From analytic disks to an entire region

Fix $J$. Let $v_0$ be bounded continuous on $\Omega(D_J)$. Suppose for every holomorphic $\gamma:{\mathbb D}\to\Omega(D_J)$ there is an analytic function on the disk within $\varepsilon$ of $v_0\circ\gamma$ everywhere, where $\varepsilon>0$.

<a id="lemma-local-approximation-lemma"></a>

#### Lemma 10.6.6. Local approximation lemma

 There exists a holomorphic $G$ on $\Omega(U_J)$ with

<a id="equation-holomorphic-localization-and-gluing-on-annuli-from-analytic-disks-to-an-entire"></a>

$$
|G-v_0|\le C\varepsilon .
\tag{10.6.10}
$$

 The constant depends only on the fixed box conventions, even when $D_J$ tends to the boundary.

**Choice of parameters.** Draw a positively oriented circle $\Gamma$ in $D_J$ enclosing $\overline U_J$ so the Cauchy kernel there has uniformly bounded absolute integral on $\Gamma$. For instance take a centered circle in the normalized coordinate of [§10.6(vii)](#subsection-holomorphic-localization-and-gluing-on-annuli-a-packing-condition-for-corona-data), between the two fixed radii. In the original coordinates the length is $O(|J|)$ and the separation is at least $c_1 |J|$, by the disk automorphism formula.

Let $R<1$ tend to one with $1-R^2<\tfrac12\inf_{D_J} d$. Thus throughout $D_J$ we have

$$
|t|<R^2,\qquad 1-|t|/R^2\asymp |J|.
$$

 For all sufficiently small $|J|$ take $n=\lceil1/|J|\rceil$. For the remaining sizes take $n=0$. The threshold is fixed small enough that $|t|/R^2\ge1/2$ in the first case. Thus [(10.6.2)](#equation-holomorphic-localization-and-gluing-on-annuli-working-with-both-boundary-circles-2) holds with absolute parameters, including the upper bound on $|c|^{-2n}$ when $n>0$. Use the same $n,R$ throughout the following argument in $D_J$. This constancy is important for holomorphy in the independent parameter $t$.

<a id="subsection-holomorphic-localization-and-gluing-on-annuli-approximating-in-two-directions"></a>

### (x) Approximating in two directions

For $t\in D_J$, let $X_t,Y_t$ be the two traces of $v_0$ at radius $R$, as in [§10.6(i)](#subsection-holomorphic-localization-and-gluing-on-annuli-working-with-both-boundary-circles). They are continuous on the circle. For fixed $Z=(z,w)\in R{\mathbb D^2}$ set

$$
A(t,Z)=\Lambda_t(X_t,Y_t)(Z).
$$

 We use the lemma's hypothesis in two distinct ways.

**Along the annulus.** On each $p=t$, $v_0$ is within $3\varepsilon$ of an analytic $f_t$ there. For $t\ne0$ use a covering disk and average over translations exactly as in [§10.6(vii)](#subsection-holomorphic-localization-and-gluing-on-annuli-a-packing-condition-for-corona-data), preserving the error relative to the periodic target. For the axes add a constant of size at most $2\varepsilon$ to one approximant to match the other at the origin. By [(10.6.3)](#equation-holomorphic-localization-and-gluing-on-annuli-a-formula-that-acts-on-arbitrary)–[(10.6.4)](#equation-holomorphic-localization-and-gluing-on-annuli-a-formula-that-acts-on-arbitrary-2) applied to their traces at radius $R$, there is $P_t$ holomorphic on $R{\mathbb D^2}$ such that

<a id="equation-holomorphic-localization-and-gluing-on-annuli-approximating-in-two-directions"></a>

$$
|P_t(Z)-A(t,Z)|\le C\varepsilon,\qquad
          |P_t(Z)-v_0(Z)|\le3\varepsilon\quad (p(Z)=t).
\tag{10.6.11}
$$

 The second bound applies on the fiber within $R{\mathbb D^2}$. In particular $|A(p(Z),Z)-v_0(Z)|\le C\varepsilon$ there.

**Across annuli.** For each $\zeta$ on the circle the two functions $X_t(\zeta),Y_t(\zeta)$ of $t$ admit analytic approximants with error $\varepsilon$ in $D_J$. Indeed the two points in [§10.6(i)](#subsection-holomorphic-localization-and-gluing-on-annuli-working-with-both-boundary-circles) depend holomorphically on $t$ and stay in $\Omega(D_J)$. Use a conformal disk coordinate. On and inside $\Gamma$ we may choose approximants that depend piecewise constantly on $\zeta$, allowing error $2\varepsilon$, by uniform continuity. Apply [(10.6.3)](#equation-holomorphic-localization-and-gluing-on-annuli-a-formula-that-acts-on-arbitrary) to these new traces. For each fixed $Z$ the result is analytic in $t$ inside $\Gamma$ and in a neighborhood of it, by [§10.6(ii)](#subsection-holomorphic-localization-and-gluing-on-annuli-a-formula-that-acts-on-arbitrary-traces). Its difference from $A(t,Z)$ on and inside $\Gamma$ is at most $C\varepsilon$, uniformly in $Z$.

<a id="subsection-holomorphic-localization-and-gluing-on-annuli-cauchy-integration-without-a-selection"></a>

### (xi) Cauchy integration without a selection

For $Z\in R{\mathbb D^2},\ p(Z)\in U_J$, apply Cauchy's formula to the approximant from the second part of [§10.6(x)](#subsection-holomorphic-localization-and-gluing-on-annuli-approximating-in-two-directions). Using [(10.6.11)](#equation-holomorphic-localization-and-gluing-on-annuli-approximating-in-two-directions) and the kernel norm from [§10.6(ix)](#subsection-holomorphic-localization-and-gluing-on-annuli-from-analytic-disks-to-an-entire-region) gives

<a id="equation-holomorphic-localization-and-gluing-on-annuli-cauchy-integration-without-a-selection"></a>

$$
\left|v_0(Z)-\frac1{2\pi i}\int_\Gamma
                 \frac{A(t,Z)}{t-p(Z)}{\,d} t\right|\le C\varepsilon .
\tag{10.6.12}
$$

 In this integral $A(t,\cdot)$ need not be holomorphic. Fix $R'<R$. Approximate the integral by a finite sum

$$
\sum_{j=1}^m \frac{a_j}{t_j-p(Z)}A(t_j,Z),
                \qquad t_j\in\Gamma .
$$

 Use a fine partition of the circle, taking $a_j$ to be the integral of $dt/(2\pi i)$ along one piece. Uniform continuity on $\Gamma\times (R'{\overline{\mathbb D}})^2$ of $A$, together with the uniform separation on the subset $p(Z)\in\overline U_J$, allows error at most $\varepsilon$ on that subset. In addition,

$$
\sum_j \frac{|a_j|}{|t_j-p(Z)|}\le C.
$$

 Replace each $A(t_j,Z)$ by $P_{t_j}(Z)$ from [(10.6.11)](#equation-holomorphic-localization-and-gluing-on-annuli-approximating-in-two-directions). The resulting expression is holomorphic on $\Omega(U_J)\cap R{\mathbb D^2}$ and differs from $v_0$ by at most $C\varepsilon$ on $\Omega(U_J)\cap R'{\mathbb D^2}$. Let $R',R$ tend to one and pass to a normal limit on this increasing family of domains. This proves [(10.6.10)](#equation-holomorphic-localization-and-gluing-on-annuli-from-analytic-disks-to-an-entire). $\square$

**Scope.** Both the small region in the $p$ disk and the uniform margin around it were used in the Cauchy integral. A global assertion based on approximation on analytic disks alone would contradict the examples in [§17.6](analytic-disks-and-extensions.md#section-disk-tests-with-bounded-levi-control). A related application controls the number of regions where this local argument has to be used.

<a id="subsection-holomorphic-localization-and-gluing-on-annuli-a-family-of-zeros-moving-in-both-coordinates"></a>

### (xii) A family of zeros moving in both coordinates

Use the notation of [§28.8](finite-tests-and-polynomial-relations.md#section-cuts-for-approximate-powers). For bounded analytic $a,b$ of norm at most one let

$$
\begin{gathered}
  h=a^{k+1}-b^k,\qquad k\ge2,\qquad 0<{\left\|h\right\|_{\infty}}\le s<1/2,\\
  \beta=\frac1{k(k+1)},\qquad r=s^\beta,\qquad L=2+\log(1/r),\\
  v_0=\frac{\bar a b}{|a|^2+|h|^{2/(k+1)}} .
 \end{gathered}
$$

 Set $v_0=0$ at common zeros, which gives continuity as in [§28.8(i)](finite-tests-and-polynomial-relations.md#subsection-cuts-for-approximate-powers-an-error-that-decreases-near-the-zeros).

<a id="theorem-a-family-of-zeros-moving-in-both-coordinates"></a>

#### Theorem 10.6.7.

 If the zero set of $h$ is a union of entire levels $\{zw=t\}$, then

<a id="equation-holomorphic-localization-and-gluing-on-annuli-a-family-of-zeros-moving-in"></a>

$$
\boxed{\quad {\operatorname{dist}}(v_0,{H^\infty(\mathbb D^2)})\le C_k r L .\quad}
\tag{10.6.13}
$$

 This holds also with $s$ in place of $|h|$ in $v_0$, by [(28.8.3)](finite-tests-and-polynomial-relations.md#equation-cuts-for-approximate-powers-an-error-that-decreases-near-the-2). There is no bound on the number of levels or their multiplicities. Product coordinates may first be changed by independent disk automorphisms.

**The power test.** If ${\left\|u\right\|_{\infty}}\le1$ and $a,b$ are within $t$ of $u^2,u^3$ respectively, then ${\left\|a^3-b^2\right\|_{\infty}}\le5t$. For $k=2,\ s=5t<1/2$, under the displayed geometric hypothesis, the same comparison as [§28.8(xvi)](finite-tests-and-polynomial-relations.md#subsection-cuts-for-approximate-powers-what-a-failure-for-pairs-would-require) gives

$$
{\operatorname{dist}}(u,{H^\infty(\mathbb D^2)})\le C t^{1/6}\log({\mathrm{e}}/t).
$$

 For continuous closed bidisk data and $a,b\in{A(\mathbb D^2)}$ one can use ${A(\mathbb D^2)}$ on the left by dilation. The unrestricted estimate would imply uniform corona bounds for pairs. [§10.6(xiii)](#subsection-holomorphic-localization-and-gluing-on-annuli-partial-levels-and-the-cost-of-cuts) permits partial levels as well, at a cost determined by a weighted packing test.

<a id="subsection-holomorphic-localization-and-gluing-on-annuli-partial-levels-and-the-cost-of-cuts"></a>

### (xiii) Partial levels and the cost of cuts

Let $E$ contain $p(\{h=0\})$ and $0$. Mark $J$ when $W_J\cap E\ne\varnothing$. Write

$$
M_I=s^{-1}\sup_{\Omega(D_I)}|h|,\qquad m_I=\log(1/M_I).
$$

 Thus $0<M_I\le1$. For fixed $\ell\ge0$ suppose

<a id="equation-holomorphic-localization-and-gluing-on-annuli-partial-levels-and-the-cost-of"></a>

$$
\sum_{\substack{J\ {\rm marked},\ |J|\le8|I|\\
                           J\cap100I\ne\varnothing}} |J|
             \le A(1+m_I)^\ell |I| \quad\text{for every } I.
\tag{10.6.14}
$$

 Here $100I$ means concentric enlargement, capped at the full circle, and $A\ge1$. Then [(10.6.13)](#equation-holomorphic-localization-and-gluing-on-annuli-a-family-of-zeros-moving-in) holds with constant $C_{k,\ell} A$.

**Entire levels imply [(10.6.14)](#equation-holomorphic-localization-and-gluing-on-annuli-partial-levels-and-the-cost-of).** Take $E$ to be their set of parameters plus zero. For each marked box other than the root choose a level $t_J\in W_J$ where $h$ vanishes on the whole fiber. They are distinct. For terms in [(10.6.14)](#equation-holomorphic-localization-and-gluing-on-annuli-partial-levels-and-the-cost-of), on $u\in D_I$ one has

$$
-\log \rho(u,t_J)\ge
               \tfrac12(1-\rho(u,t_J)^2)\ge c |J|/|I|.
$$

 Use $d(u)\asymp |I|,\ d(t_J)\asymp |J|$ and $|1-\bar t_J u|\le C|I|$. Apply the product version of [(10.6.5)](#equation-holomorphic-localization-and-gluing-on-annuli-extension-and-division-at-a-fixed) to $h$ for each finite selection of the levels. Taking the supremum on $\Omega(D_I)$ bounds the sum excluding the root by $C m_I|I|$. The root contributes at most $8|I|$. This proves [(10.6.14)](#equation-holomorphic-localization-and-gluing-on-annuli-partial-levels-and-the-cost-of) with absolute $A,\ \ell=1$.

**The cuts.** Use the same closed set $C$ as in [§28.8(v)](finite-tests-and-polynomial-relations.md#subsection-cuts-for-approximate-powers-arbitrarily-many-coordinate-slices), in the $t$ disk. Remove the closed marked boxes and the radial segment from depth $|J|$ to the boundary at each marked box's left angular endpoint. Every component $O$ of the complement is simply connected and avoids zero.

<a id="subsection-holomorphic-localization-and-gluing-on-annuli-one-loop-on-each-component"></a>

### (xiv) One loop on each component

The region $\Omega(O)$ has fundamental group $\mathbb Z$. Indeed a homeomorphism from $O\times(0,1)\times{\mathbb T}$ is given by

$$
(t,x,\zeta)\longmapsto
               (|t|^x\zeta,\ t/(|t|^x\zeta)).
$$

 The inverse uses $x=\log|z|/\log|t|$. There are no zeros of $h$ in this region. By the covering construction of [§28.8(ii)](finite-tests-and-polynomial-relations.md#subsection-cuts-for-approximate-powers-a-differential-on-the-affine-curve)–[§28.8(iii)](finite-tests-and-polynomial-relations.md#subsection-cuts-for-approximate-powers-an-estimate-for-every-branch), on its universal cover there is a holomorphic $g$ with pointwise bound

<a id="equation-holomorphic-localization-and-gluing-on-annuli-one-loop-on-each-component"></a>

$$
|g-v_0|\le C_k r L(|h|/s)^{\beta/2}.
\tag{10.6.15}
$$

 All functions on the right are pulled back to the cover. Average $g$ over the first $n$ powers of a generator of the covering group. All terms satisfy [(10.6.15)](#equation-holomorphic-localization-and-gluing-on-annuli-one-loop-on-each-component), since it holds everywhere on the cover. The difference under translation tends uniformly to zero by telescoping. A normal limit gives one analytic $G_O$ on $\Omega(O)$ satisfying [(10.6.15)](#equation-holomorphic-localization-and-gluing-on-annuli-one-loop-on-each-component).

**Local choice at the cuts.** Set $\tau=\beta/2$. Call $J$ active if $U_J$ meets $C$. On $\Omega(D_J)$, $|h|\le sM_J$. On every analytic disk in this region the one-variable estimate of [§28.8(viii)](finite-tests-and-polynomial-relations.md#subsection-cuts-for-approximate-powers-a-branch-defined-by-the-two-given-functions) gives an approximation to $v_0$ with error at most

$$
C_k r M_J^\beta\log({\mathrm{e}}/(rM_J^\beta))
                                  \le C_k r L M_J^\tau .
$$

 This includes disks on which the defect vanishes identically. The local approximation lemma now gives $G_J$ on $\Omega(U_J)$ with

<a id="equation-holomorphic-localization-and-gluing-on-annuli-one-loop-on-each-component-2"></a>

$$
|G_J-v_0|\le C_k r L M_J^\tau .
\tag{10.6.16}
$$

 Use [(10.6.16)](#equation-holomorphic-localization-and-gluing-on-annuli-one-loop-on-each-component-2) for the active indices and the single $G_O$ for all inactive indices belonging to $O$.

<a id="subsection-holomorphic-localization-and-gluing-on-annuli-one-correction-for-all-cuts"></a>

### (xv) One correction for all cuts

With weights from [§28.8](finite-tests-and-polynomial-relations.md#section-cuts-for-approximate-powers) put

$$
V=\sum_J\theta_J(p)G_J,\quad
    f=\sum_J(\partial_{\bar t}\theta_J)(p)G_J,\quad
    \sigma(t)=\sum_{J\ {\rm active}} M_J^\tau
                                  \frac{\mathbf{1}_{U_J}(t)}{|J|}.
$$

 Here $G_J$ for inactive indices denotes the relevant restriction of $G_O$. Then ${\bar\partial} V=f\,{\bar\partial}\bar p$, and [(10.6.15)](#equation-holomorphic-localization-and-gluing-on-annuli-one-loop-on-each-component)–[(10.6.16)](#equation-holomorphic-localization-and-gluing-on-annuli-one-loop-on-each-component-2) imply

$$
|V-v_0|\le C_k r L,\qquad
                     |f|\le C_k r L\,\sigma(p).
$$

 To see the second bound, subtract the common inactive branch wherever an inactive index occurs. Its error at a point over $U_J$ is at most $C_k r L M_J^\tau$ by [(10.6.15)](#equation-holomorphic-localization-and-gluing-on-annuli-one-loop-on-each-component). Where all indices are active, subtract the value $v_0$ before estimating each summand. The derivatives of the partition sum to zero in both cases.

The shared-edge count of [§28.8(vi)](finite-tests-and-polynomial-relations.md#subsection-cuts-for-approximate-powers-charging-a-shared-edge-only-once), applies to [(10.6.14)](#equation-holomorphic-localization-and-gluing-on-annuli-partial-levels-and-the-cost-of) directly. It uses only the numbers $M_I$, the dyadic grid and the marked boxes. It gives

$$
\sum_{\substack{J\subset I\\ J\ {\rm active}}}
                     M_J^\tau |J|\le C_{\ell,\tau} A |I|.
$$

 Thus [(10.6.6)](#equation-holomorphic-localization-and-gluing-on-annuli-correcting-a-function-on-moving-annuli) holds with $C_{\ell,\tau} A$. The function $f$ is continuous and holomorphic on each fiber. Apply [(10.6.7)](#equation-holomorphic-localization-and-gluing-on-annuli-correcting-a-function-on-moving-annuli-2) and subtract the correction $T$ from $V$. The result is holomorphic with error at most $C_{k,\ell} A r L$ relative to $v_0$, proving the assertion of [§10.6(xiii)](#subsection-holomorphic-localization-and-gluing-on-annuli-partial-levels-and-the-cost-of-cuts) and hence [(10.6.13)](#equation-holomorphic-localization-and-gluing-on-annuli-a-family-of-zeros-moving-in). $\square$

**A distinction.** For a nonzero level $zw=t_0$, the projection onto either coordinate contains an entire outer annulus. This marks every coordinate box sufficiently close to the circle and violates the packing test of [§28.8](finite-tests-and-polynomial-relations.md#section-cuts-for-approximate-powers). The product parameter here marks only one box per level before adding the root. The cut argument treats arbitrarily many levels with one common bound.

<a id="subsection-holomorphic-localization-and-gluing-on-annuli-uniform-estimates-on-individual-strips"></a>

### (xvi) Uniform estimates on individual strips

Use $x(t)={\operatorname{Re}}((1+t)/(1-t))$ and for $a>0$ set

$$
S_a=\{t:a/2<x(t)<4a\}.
$$

 Every row $\delta\le |F|\le1$ has a holomorphic inverse on $\Omega(S_a)$ of norm at most $C_\delta$, uniformly in $a$.

**Proof.** Use the small local columns of [§10.6(vii)](#subsection-holomorphic-localization-and-gluing-on-annuli-a-packing-condition-for-corona-data) and the complete refined partition of [§10.6(vii)](#subsection-holomorphic-localization-and-gluing-on-annuli-a-packing-condition-for-corona-data) on the disk, treating every box as active. This gives a smooth $V$ with $FV=1,\ {\left\|V\right\|_{\infty}}\le C_\delta$ and

$$
{\bar\partial} V=f\,{\bar\partial}\bar p,\qquad
                       |f|\le C_\delta/d(p).
$$

 In [§10.6(vi)](#subsection-holomorphic-localization-and-gluing-on-annuli-preserving-the-row-identity) choose a smooth cutoff equal to one on $S_a$, supported in $a/4<x<8a$. We claim the density $\mathbf{1}_{\{a/4<x<8a\}}/d$ satisfies [(10.6.6)](#equation-holomorphic-localization-and-gluing-on-annuli-correcting-a-function-on-moving-annuli) uniformly.

Write $t=r\mathrm{e}^{i\theta}$, $-\pi\le\theta\le\pi$. For $r\le1/2$ the bound is immediate. Otherwise

$$
x(t)=\frac{1-r^2}{|1-t|^2}
                      \asymp \frac{d(t)}{d(t)^2+\theta^2}.
$$

 At each angle, split the radial range at $d=|\theta|$. Where $d\ge|\theta|$ the permitted depths lie between two fixed multiples of $1/a$. On the other part they lie between two fixed multiples of $a\theta^2$. Each has bounded integral against $dr/(1-r)$, the logarithmic measure of the depth. Integrating over the angles of $I$ gives [(10.6.6)](#equation-holomorphic-localization-and-gluing-on-annuli-correcting-a-function-on-moving-annuli). Now [(10.6.8)](#equation-holomorphic-localization-and-gluing-on-annuli-preserving-the-row-identity) with the cutoff proves the strip estimate. $\square$

This proof works as well on any fixed enlargement of a strip, with the corresponding fixed change of constants. No limiting argument as $a$ varies has been used.

<a id="subsection-holomorphic-localization-and-gluing-on-annuli-a-simultaneous-choice-would-settle-the-limit"></a>

### (xvii) A simultaneous choice would settle the limit

For any row $R$ with $\delta\le|R|\le1$, take $F=R\circ\Psi$, with the fixed self-map $\Psi$ of [§7.2(xxiii)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-what-a-uniform-bound-would-prove). Write

$$
h_*(t)=\exp(-(1+t)/(1-t)),\qquad B=(F,h_*(p)).
$$

 [Theorem 6.1.6](structured-data-and-the-singular-reduction.md#theorem-classification-of-one-variable-factors-in-the-product-coordinate) and the rescaling there give $M(R)=M(B)$, where $M$ is the least bounded inverse norm. This equality includes infinite values.

Use $G_j$ for bounded analytic inverse columns of $B$ on $\Omega(S_{2^j})$, $j\ge0$, with a common norm bound. These exist by the strip estimate after constant scaling. For $x<1$ use the last unit column divided by $h_*(p)$. Define

$$
\begin{gathered}
 I_j=[5\cdot2^j/4,7\cdot2^j/4],\qquad
 m_j(t)=\sup_{p=t}|G_{j+1}-G_j|\quad (x(t)\in I_j),\\
 \sigma(t)=\sum_{j\ge0}\frac{\mathbf{1}_{I_j}(x(t))}{d(t)}\,m_j(t),
 \end{gathered}
$$

 with zero terms outside the indicated ranges. These suprema are measurable by openness of $p$.

If one can choose the $G_j$ so that [(10.6.6)](#equation-holomorphic-localization-and-gluing-on-annuli-correcting-a-function-on-moving-annuli) holds for $\sigma$, then $M(R)<\infty$. Indeed interpolate from $G_j$ to $G_{j+1}$ by a smooth step in $\log_2 x-j$ on each indicated interval, constant near the ends. Between transitions use the intervening column alone. Interpolate from the last column inverse to $G_0$ inside $1/2<x<1$. Since $|\nabla\log x|=2/(1-|t|^2)$, the derivative in [§10.6(vi)](#subsection-holomorphic-localization-and-gluing-on-annuli-preserving-the-row-identity) is dominated by $C\sigma$ plus a single strip density times the common norm bound. Apply [(10.6.8)](#equation-holomorphic-localization-and-gluing-on-annuli-preserving-the-row-identity) to the scaled row. Conversely a global inverse can be used on all strips. Uniform bounds give the quantitative version. In particular summability of the suprema of $m_j$ would suffice by [§10.6(xvi)](#subsection-holomorphic-localization-and-gluing-on-annuli-uniform-estimates-on-individual-strips).

Bounds on individual strips alone leave a density of order $1/d$ over an unbounded range of strips. The required simultaneous estimate is open in this argument.

---

[Previous · Curves, graphs and singular inner functions](curves-graphs-and-singular-inner-functions.md) | [Next · Semigroup curves and concentrated measures](semigroup-curves-and-concentrated-measures.md)
