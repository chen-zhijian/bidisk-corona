# Chapter 19. Adaptive disk observations

[The bidisk corona problem](../README.md) · Volume IV. Analytic disks, interpolation and selection

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/analytic-selection.html#chapter-adaptive-disk-observations) · [PDF](../books/analytic-selection.pdf#page=149) · [LaTeX](../books/analytic-selection.tex) · [Bibliography](../references.md)

An observation is a disk function whose value may be used to choose subsequent disk functions. The depth and the number of possible choices measure different restrictions on this procedure. A rule for observing the row is useful for division only when the local outputs can be represented by a single analytic column.

- [§19.1 Products, words and finite feedback](#section-products-words-and-finite-feedback)
- [§19.2 Character localization on connected sets](#section-character-localization-on-connected-sets)
- [§19.3 Mixed substitutions and analytic dependence](#section-mixed-substitutions-and-analytic-dependence)
- [§19.4 Variable products and gluing at fixed depth](#section-variable-products-and-gluing-at-fixed-depth)

<a id="section-products-words-and-finite-feedback"></a>

## 19.1. Products, words and finite feedback

Extension across scalar levels gives a sufficient condition involving a finite succession of observations. The separation examples measure the required oscillation on coordinate partitions. They bound the depth of this method even when later partitions depend on earlier values.

<a id="proposition-an-auxiliary-disk-and-finite-lists-of-observations"></a>

### Proposition 19.1.1. An auxiliary disk and finite lists of observations

The estimates here are unconditional. [§29.10(i)](commuting-matrices.md#subsection-operator-products-and-pencils-successive-operator-factors) already covers the alternating product example below, with more general monomials. The purpose is a reduction with no extension hypothesis on the parameter, and the consequences for tests that can concentrate.

<a id="part-an-auxiliary-disk-and-finite-lists-adding-an-analytic-disk-row"></a>

#### (i) Adding an analytic disk row

Let $X$ be an open set in a polydisk. Write $\mathcal C_X(R)$ for the infimum of supremum norms of bounded holomorphic columns solving $RG=1$ on $X$. Norms are Euclidean on all rows and columns. Suppose $\|R\|_\infty\le A$, $p:X\to\mathbb D$ is holomorphic, and $b:\mathbb D\to\mathbb B^q$ is a bounded holomorphic row of norm at most one. Then

<a id="equation-an-auxiliary-disk-and-finite-lists-of-adding-an-analytic-disk-row"></a>

$$
\sup_{v\in\mathbb D}
 \mathcal C_X([R,b(p)-b(v)])\le L
 \quad\Longrightarrow\quad
 \mathcal C_X(R)\le C(A,L).
\tag{19.1.1}
$$

 The bound is independent of all dimensions, $X,p,b$. The converse holds with the original cost, by adjoining zero coefficients. A constant parameter on the unit circle can be handled separately if $b$ has a value there, by working directly with the frozen observation. We use interior parameters below.

On an independent disk with variable $t$, let $D(t,x)=[R(x),b(p(x))-b(t)]$. Use [§18.5(ix)](selection-composition-and-retractions.md#subsection-changing-local-solutions-the-pointwise-bound-stays-fixed), [(18.5.9)](selection-composition-and-retractions.md#equation-changing-local-solutions-the-pointwise-bound-stays-fixed)–[(18.5.10)](selection-composition-and-retractions.md#equation-changing-local-solutions-the-pointwise-bound-stays-fixed-2) with $U=D_{\rm Hilbert}=b$, $R_{\rm Hilbert}=1$, and oscillation $\eta=1/(8(1+L))$. It gives a smooth locally finite nonnegative partition $\theta_\lambda$. The sum $\sigma=\sum|\nabla\theta_\lambda|$ satisfies $(1-|t|)\sigma\le C_\eta$ and $\sigma dA$ has Carleson norm at most $C_\eta$. Pick a $v_\lambda$ on each nonempty support. A column $G_\lambda$ solving at $v_\lambda$ of norm at most $L+1$ gives an actual solution $G_\lambda/(D G_\lambda)$ near that support because $|DG_\lambda-1|\le 1/8$ there (enlarge slightly, with $1/4$ in place of $1/8$). Average these columns with the partition to obtain $G$ smooth in $t$, holomorphic in $x$, with

$$
DG=1,\quad \|G\|\le 2(L+1),\qquad
 \|\partial_{\bar t}G\|\le 2(L+1)\sigma.
$$

 Use the scalar integral kernel of [§30.3(vi)](cyclic-and-branched-covers.md#subsection-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic-function) with the same majorant for every $x$ to solve $\partial_{\bar t}V=G\wedge\partial_{\bar t}G$. It gives $\|V\|_\infty\le C_\eta (L+1)^2$ for the Hilbert exterior norm. The absolutely dominated integral is holomorphic in $x$ by Morera. On compact $t$-sets the near-diagonal part of the kernel has uniformly integrable $O(|t-v|^{-1})$ singularity and the rest is dominated, giving the continuous representative. Since $D\partial_{\bar t}G=0$, $G-\iota_D V$ is jointly holomorphic and solves the equation. Its bound uses only $A,L$, as $\|\iota_D\|\le A+2$. Restrict to $t=p(x)$. The first block of coefficients solves for $R$. This proves [(19.1.1)](#equation-an-auxiliary-disk-and-finite-lists-of-adding-an-analytic-disk-row).

For polydisk algebra rows the cost is unchanged on passing to bounded holomorphic columns. Indeed dilate any such column and use uniform continuity of the given row, then divide by the resulting scalar pairing. Only the existence of an individual dilation is needed.

<a id="part-an-auxiliary-disk-and-finite-lists-the-local-form-and-a-disk-patch"></a>

#### (ii) The local form and a disk patch

For $a>0$ one may replace the premise of [(19.1.1)](#equation-an-auxiliary-disk-and-finite-lists-of-adding-an-analytic-disk-row) by local solvability of the original $R$ on

$$
X_v=\{x\in X:\|b(p(x))-b(v)\|<a\}
$$

 only if an extension or a separate patching argument is supplied. In [(19.1.1)](#equation-an-auxiliary-disk-and-finite-lists-of-adding-an-analytic-disk-row) the frozen solutions are **global** solutions for the enlarged row. They are not columns given just on $X_v$.

Here is a valid local variant for an independent coordinate. Let $X=\mathbb D_t\times Y$, $b=b(t)$ a holomorphic row of norm at most $A$, $R=R(t,y)$ bounded by $A$. Suppose $R$ has an inverse of norm $L$ on $\{\|b(t)\|<a\}\times Y$. Then

<a id="equation-an-auxiliary-disk-and-finite-lists-of-the-local-form-and-a-disk"></a>

$$
\mathcal C_X([R,b])\le C(A,L,a).
\tag{19.1.2}
$$

 Take the partition for $b/\max(1,A)$ with oscillation in $b$ smaller than $a/8$. At a representative of norm below $a/2$ use the given inverse. Otherwise use $b(t_0)^*/(b(t)b(t_0)^*)$ on the patch, which has norm at most $4/a$. Average and correct exactly as before, now using the row $[R,b(t)]$ and solving in $t$. The empty set case is included. In particular for one scalar $g$ and Hilbert rows $b(z),c(w)$ of bounded norm, the pointwise lower bound $\delta$ on $[g,b,c]$ gives a uniform inverse independent of the row lengths. On the product of the two sublevel sets of height $\delta/4$, use $1/g$. First apply [(19.1.2)](#equation-an-auxiliary-disk-and-finite-lists-of-the-local-form-and-a-disk) in $w$ with $z$ restricted to its sublevel set, then in $z$ with $w$ unrestricted.

<a id="part-an-auxiliary-disk-and-finite-lists-tests-preserving-finite-lists"></a>

#### (iii) Tests preserving finite lists

For every bounded list of successive observations there is the following contrapositive. Suppose $\|R_j\|_\infty\le A$ and $\mathcal C(R_j)\to\infty$ on the bidisk. At each of $d$ stages, choose $p_{ij},b_{ij}$ as in [(19.1.1)](#equation-an-auxiliary-disk-and-finite-lists-of-adding-an-analytic-disk-row). These choices may depend on all earlier selected values for that $j$. One can select $v_{ij}$ so that

<a id="equation-an-auxiliary-disk-and-finite-lists-of-tests-preserving-finite-lists"></a>

$$
\mathcal C([R_j, b_{1j}(p_{1j})-b_{1j}(v_{1j}),\ldots,
                  b_{dj}(p_{dj})-b_{dj}(v_{dj})])\to\infty.
\tag{19.1.3}
$$

 Indeed at each stage use a cost at least half its supremum if finite and positive, or at least $j$ if infinite. By [(19.1.1)](#equation-an-auxiliary-disk-and-finite-lists-of-adding-an-analytic-disk-row) no bounded subsequence can occur. The row bound after $i$ steps is at most $(A^2+4i)^{1/2}$. For predetermined strategies even the depth can increase sufficiently slowly, by a diagonal choice. We have no bound uniform in arbitrary depth.

If all data are in the bidisk algebra, the full-cost identity [(11.4.19)](semigroup-curves-and-concentrated-measures.md#equation-finite-triangular-tests-with-an-exact-fixed-statement-3) gives triangular tests with unit vectors $y_j$ such that

<a id="equation-an-auxiliary-disk-and-finite-lists-of-tests-preserving-finite-lists-2"></a>

$$
\|R_j(U,V)^*y_j\|^2+
 \sum_{i=1}^d
 \|b_{ij}(p_{ij})(U,V)^*y_j-b_{ij}(v_{ij})^*y_j\|^2\to0.
\tag{19.1.4}
$$

 Here constant columns are tensored with $y_j$. The number of entries can grow with $j$, since each finite individual identity is exact. Tests may change. Neither retention of the initial block nor retention of a preassigned singular vector follows. For observations of $z,w$ separately, the selected values are approximately realized simultaneously at some $(z_j,w_j)$ for any fixed depth. Otherwise a disk observation row in one coordinate has a uniform pointwise gap along a subsequence, and [(19.1.2)](#equation-an-auxiliary-disk-and-finite-lists-of-the-local-form-and-a-disk) with the empty sublevel set gives a uniform inverse for it. This would contradict [(19.1.3)](#equation-an-auxiliary-disk-and-finite-lists-of-tests-preserving-finite-lists).

<a id="part-an-auxiliary-disk-and-finite-lists-alternative-proof-of-a-known-application"></a>

#### (iv) Alternative proof of a known application

Let the row have the form $[g,R]$ where $g$ is any scalar Schur function, and $R$ consists of a fixed number of bounded finite sums of products

<a id="equation-an-auxiliary-disk-and-finite-lists-of-alternative-proof-of-a-known-application"></a>

$$
L\,T_s(p_s)\cdots T_1(p_1)v,\qquad p_i\in\{z,w\},
\tag{19.1.5}
$$

 with analytic contractions $T_i$, $\|v\|\le1$, and $\|L\|$ bounded. Take fixed upper bounds on the lengths, numbers of sums and terms, but arbitrary finite Hilbert dimensions. A uniform pointwise gap on $[g,R]$ gives a uniform inverse.

In a putative failing sequence freeze each successive $T_i(\cdot)v_{i-1}$ by [(19.1.3)](#equation-an-auxiliary-disk-and-finite-lists-of-tests-preserving-finite-lists), starting at $v_0=v$. Use coordinates to regard these vector-valued maps as rows. Denote the selected vector by $v_i$, and collect all observation errors by variable as $b(z),c(w)$. On $\|b\|,\|c\|<a$ each product differs from $Lv_s$ by at most $s\|L\|a$, by telescoping. More strongly each entry of $R$ minus its selected constant is a linear combination of those errors with coefficient column of uniformly bounded norm on the full bidisk, using the remaining contractions.

If the norm of the selected constant row is at least $\delta/4$, this linear combination gives a uniform inverse of the augmented row. Otherwise choose $a$ depending only on the stated bounds and $\delta$ so that $\|R\|\le\delta/2$ on the product of sublevel sets. Then $1/g$ is uniformly bounded there. Apply [(19.1.2)](#equation-an-auxiliary-disk-and-finite-lists-of-the-local-form-and-a-disk) twice to solve $[g,b,c]$, again contradicting [(19.1.3)](#equation-an-auxiliary-disk-and-finite-lists-of-tests-preserving-finite-lists). This proof applies to any finite dimensions without approximating the operators in operator norm. The stronger monomial version in [§29.10(i)](commuting-matrices.md#subsection-operator-products-and-pencils-successive-operator-factors) uses extension arguments. The reduction [(19.1.1)](#equation-an-auxiliary-disk-and-finite-lists-of-adding-an-analytic-disk-row) allows arbitrary $p$, but the final product-of-sublevels argument here uses the independent coordinates.

<a id="proposition-gluing-over-products-of-disk-functions"></a>

### Proposition 19.1.2. Gluing over products of disk functions

The division criterion of [§6.5(i)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-several-monomial-parameters-at-once), [§29.10(i)](commuting-matrices.md#subsection-operator-products-and-pencils-successive-operator-factors) extends to products of two arbitrary disk Schur functions. The level extension used there fails in this generality. The gluing step supplies bounded holomorphic data on a **neighborhood** of each level, which permits a different extension proof. No endpoint hypothesis is used.

<a id="part-gluing-over-products-of-disk-functions-division-statement"></a>

#### (i) Division statement

Use Euclidean norms. Let $R=[g,J]$ be a finite holomorphic row on $\mathbb D^2$ with $\delta\le |R|\le1$, $0<\delta<1$. Here $g$ is one arbitrary scalar entry. Identify $J$ with its transpose for vector approximation. Suppose that for some $0\le\epsilon<\delta/2$, $J$ is uniformly approximated to within $\epsilon$ by at most $d$ terms of the form

<a id="equation-gluing-over-products-of-disk-functions-division-statement"></a>

$$
L\,T_s(p_s)\cdots T_1(p_1)v,\qquad
       p_i(z,w)=\alpha_i(z)\beta_i(w),\qquad s\le d .
\tag{19.1.6}
$$

 The functions $\alpha_i,\beta_i$ are scalar disk Schur functions, including unimodular constants, chosen separately at each occurrence. Each nonconstant parameter maps into the open disk. Constant parameters are absorbed into the operators whenever the indicated values are defined. The $T_i$ are contraction-valued maps between Hilbert spaces, holomorphic on application to each fixed vector, $\|v\|\le1$, and $L$ is linear of norm at most $M$ into the common output space. Empty products are permitted. Fixed bounds other than one can be absorbed into $M$ by rescaling.

Then

<a id="equation-gluing-over-products-of-disk-functions-division-statement-2"></a>

$$
RG=1,\qquad \|G\|_\infty\le C(\delta,\epsilon,d,M)
\tag{19.1.7}
$$

 for a bounded holomorphic column. There is no dependence on the dimensions or on the degrees or critical values of the disk maps. For the scalar expression per entry of [(29.10.1)](commuting-matrices.md#equation-operator-products-and-pencils-successive-operator-factors), use the coordinate inclusions in the output and count all terms. For bidisk algebra data with the same bounds on the closed bidisk one obtains an algebra solution with at most twice this cost. Indeed dilate $G$ by a radius sufficiently close to one for the individual row and divide by its scalar pairing with $R$, within $1/2$ of one by uniform continuity of $R$. No uniform dilation radius is required.

This allows arbitrary one-variable inner functions, including products of independent Blaschke products of unbounded degrees. The criterion requires uniform control of the count and operator bounds in [(19.1.6)](#equation-gluing-over-products-of-disk-functions-division-statement). The unrestricted inverse problem is open.

<a id="part-gluing-over-products-of-disk-functions-a-failed-extension-and-the-extra-hypothesis"></a>

#### (ii) A failed extension and the extra hypothesis

Fix $0<\eta<c<1$ and let

$$
\psi(u)=(c+u)/(1+cu),\qquad p(z,w)=z\psi(w^2),\qquad
  t=\psi(r^2),\qquad 0<r<1/2.
$$

 On $V_t=\{p=t\}$ we have $|\psi(w^2)|>t$, so $|w|>r$ by $\max_{|u|\le r^2}|\psi(u)|=\psi(r^2)$. Thus $h=r/w$ is holomorphic of norm at most one there. At $(t/\psi(4r^2),\pm 2r)$ it takes values $\pm1/2$. An extension to the bidisk of norm $B$ must satisfy $B\ge1/(4r)$, by taking the odd part in $w$ at this first coordinate and applying Schwarz's lemma. These are regular levels bounded away from zero. The same two points form the joint level with the first coordinate fixed, also excluding a uniform analogue of [(6.5.6)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-interpolation-on-a-finite-joint-level) for arbitrary data on joint levels.

For $t\in\mathbb D$ put $\phi_t(v)=(v-t)/(1-\bar t v)$ and $\rho(v,t)=|\phi_t(v)|$. The extension we prove assumes that $h$ is bounded and holomorphic on a tube $\{|\phi_t(p)|<a\}$ of **fixed** radius $a>0$, possibly subject to additional restrictions with room to shrink them. The preceding example has no uniform bound of this type. For fixed $a$, as $r\to0$ the slice at $z=t/\psi(4r^2)$ of that tube contains a disk about zero of radius bounded below independently of $r$. A bounded holomorphic function there cannot have the displayed two values with uniformly bounded norm.

<a id="part-gluing-over-products-of-disk-functions-disk-inputs-and-a-product-integral"></a>

#### (iii) Disk inputs and a product integral

Use the two disk tools proved in [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives)–[(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized). Area $dA$ in the kernels is ordinary area. A nonnegative density $\sigma$ on the disk is admissible with constant $K\ge1$ if

$$
(1-|t|)\sigma(t)\le K,\qquad
 \int_{\{r\zeta:\zeta\in I,\ 1-r\le |I|\}}\sigma\,dA\le K|I|
$$

 for each arc $I$ of normalized length $|I|$, including the whole circle.

- At any prescribed positive oscillation tolerance, a holomorphic Hilbert ball map on the disk admits a locally finite smooth nonnegative partition of unity $\theta_\lambda$ with that oscillation bound on each support, bounded overlap of supports, and $\sum_\lambda|\nabla\theta_\lambda|\le\sigma$ with $\sigma$ admissible. All bounds depend only on the tolerance. A fixed finite list of such maps can use one partition by taking a rescaled direct sum.

- With $K_\sigma(u,t)$ the kernel of [(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized), $\partial_{\bar u}K_\sigma(u,t)=\delta_t$ and $\sup_u\int |K_\sigma(u,t)|\sigma(t)\,dA(t)\le C K$. On compact $u$-sets the kernel is bounded in modulus by $C_K' / |u-t|$, with a constant also depending on the compact set. This follows directly from [(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized), the bound on $\Re P_t(t)$ there and positivity of the other real part. For each fixed $t$ the kernel is holomorphic in $u\ne t$.

We record two uses of these tools.

**Substitution in the bidisk.** Suppose $p:\mathbb D^2\to\mathbb D$ is nonconstant holomorphic, $Y$ open in the bidisk, and $f(t,x)$ jointly Borel, holomorphic in $x\in Y$ for fixed $t$, bounded by $C_0\sigma(t)$. Then

<a id="equation-gluing-over-products-of-disk-functions-disk-inputs-and-a-product-integral"></a>

$$
\mathcal J_p f(x)=\int_{\mathbb D}K_\sigma(p(x),t)f(t,x)\,dA(t)
 \quad\text{satisfies}\quad
 \bar\partial\mathcal J_p f=f(p(x),x)\,d\bar p
\tag{19.1.8}
$$

 off the critical set of $p$, distributionally. Its norm is at most $C K C_0$. The function is continuous on $Y$, by splitting off a small disk about $p(x)$ and using the locally integrable singularity and local boundedness of $\sigma$. Use $p$ as a local coordinate at regular points and apply Fubini and the kernel identity with the remaining factor holomorphic in $x$. In particular, if a continuous bounded combination is holomorphic off the critical set by this identity, it is holomorphic throughout by removability of analytic subsets. Indeed the critical set is contained in the zero set of one nonzero holomorphic partial derivative. The removable extension agrees everywhere by continuity. There is no use of fiberwise values of a merely almost everywhere defined function. If the integrand data vanish for $t$ in an open set containing $p(x)$ locally, the integral itself is holomorphic there. All these assertions work for finite-dimensional Hilbert targets with the same constants, by the norm bound on the integral and scalar testing.

**Product primitive.** On $\mathbb D^D$ fix one admissible $\sigma_j$ per variable, with bounds at most $K$. Write $\bar\partial_j=\partial/\partial\bar x_j$, $\bar\partial_J=\prod_{j\in J}\bar\partial_j$ for mixed derivatives with each index used once, and $\sigma_I=\prod_{j\in I}\sigma_j(x_j)$ with empty product one. Consider forms $\omega=\sum_I f_I\,d\bar x_I$ with continuous coefficients such that for each $J$ disjoint from $I$ the indicated distributional derivative is continuous and

<a id="equation-gluing-over-products-of-disk-functions-disk-inputs-and-a-product-integral-2"></a>

$$
\|\bar\partial_J f_I\|\le C_1\sigma_{I\cup J}.
\tag{19.1.9}
$$

 The exterior differential $\bar\partial$ preserves this class since its coefficient derivatives have disjoint indices. If $\omega$ is closed of positive form degree, there is a primitive in the same class with constant $C(D,K)C_1$.

To prove this, process coordinates $j=1,\ldots,D$. At each step decompose the remaining closed form as $d\bar x_j\wedge\omega_j+\omega_0$ with neither coefficient form involving $d\bar x_j$. Integrate $\omega_j$ in coordinate $j$ against $K_{\sigma_j}(x_j,t)\,dA(t)$, obtaining $b$. This removes the weight $\sigma_j$, so $b$ satisfies [(19.1.9)](#equation-gluing-over-products-of-disk-functions-disk-inputs-and-a-product-integral-2). For derivatives in the other variables pass the mixed derivatives inside by distributions and Fubini. Indeed the other weights are bounded on compact sets and the kernel integrated against $\sigma_j$ is uniformly bounded. The same local splitting as for [(19.1.8)](#equation-gluing-over-products-of-disk-functions-disk-inputs-and-a-product-integral) gives continuity of these integral representatives. For derivatives involving $j$, use $\bar\partial_j b=\omega_j$ by the kernel identity, also after the other derivatives. Subtract $\bar\partial b$. The remaining form is closed and has no $d\bar x_j$ terms. If a previous index $i$ was absent, closedness before this step implies that every coefficient has $\bar\partial_i$ equal to zero, so $b$ introduces no $d\bar x_i$ terms. The remainder after all variables is zero. Summing the primitives proves the assertion.

<a id="part-gluing-over-products-of-disk-functions-extension-on-a-product-of-independent-disks"></a>

#### (iv) Extension on a product of independent disks

Here $D,q$ are fixed finite positive integers. Let $B=(B_1,\ldots,B_q)$ be a bounded holomorphic row on $\mathbb D^D$. Assume that for the given $a>0$ there are independent disk partitions as in [Proposition 19.1.2(iii)](#part-gluing-over-products-of-disk-functions-disk-inputs-and-a-product-integral) in the $D$ variables, with common bounds $K$, so that on the product of any of their supports,

<a id="equation-gluing-over-products-of-disk-functions-extension-on-a-product-of-independent"></a>

$$
\operatorname{osc} B<a/32
\tag{19.1.10}
$$

 in Euclidean norm. If $h$ is bounded holomorphic on $\{|B|<a\}$, it admits a bounded holomorphic extension of its values on $B=0$ to the full polydisk, of norm at most

<a id="equation-gluing-over-products-of-disk-functions-extension-on-a-product-of-independent-2"></a>

$$
C(D,q,K,a,\|B\|_\infty)\|h\|_\infty.
\tag{19.1.11}
$$

 In this statement an extension must agree only at $B=0$. The target of $h$ can be any finite-dimensional Hilbert space, with dimension-independent constants.

Write $\chi_\lambda$ for the product partition. For each nonempty product support fix a representative and put $b_\lambda=B(x_\lambda)$ there. Let $\chi$ be the sum of the $\chi_\lambda$ for which $|b_\lambda|<a/2$. Then $\chi=1$ on $|B|<a/4$ and vanishes on $|B|>3a/4$. For cells with $|b_\lambda|\ge a/8$ use the holomorphic column

$$
v_\lambda=b_\lambda^*/(B b_\lambda^*)
$$

 in a neighborhood of the support. On the support its norm is at most $1/(a/8-a/32)$ by [(19.1.10)](#equation-gluing-over-products-of-disk-functions-extension-on-a-product-of-independent). On other cells take $v_\lambda=0$. Set $v=\sum_\lambda\chi_\lambda v_\lambda$, using zero off the corresponding supports. Thus $Bv=1$ wherever $a/4\le |B|\le3a/4$, in particular on the support of $\bar\partial\chi$. Both $\chi,v$ satisfy [(19.1.9)](#equation-gluing-over-products-of-disk-functions-disk-inputs-and-a-product-integral-2) in form degree zero. In fact only derivatives of the partition enter, and the sum of the absolute values of each mixed derivative of product partition functions is at most $\sigma_J$. All neighborhoods and sums here are local, and no lower bound on the diameter of a cell is needed.

Use $\iota_B$ for contraction by $B$ on the exterior powers of $\mathbb C^q$, acting only on the coefficient space and commuting with $\bar\partial$. Put

$$
a_0=\chi h,\qquad
         a_j=v\wedge\bar\partial a_{j-1}\quad(1\le j\le q).
$$

 Use zero extension for $a_0$ outside the tube. These are forms of degree $j$ with coefficient exterior degree $j$, tensored with the target of $h$. All satisfy [(19.1.9)](#equation-gluing-over-products-of-disk-functions-disk-inputs-and-a-product-integral-2) by the mixed product rule and holomorphy of $h$. All positive degrees are supported on the support of $\bar\partial\chi$. On this support $\iota_B(v\wedge u)=u-v\wedge\iota_B u$, so inductively

$$
\iota_B a_j=\bar\partial a_{j-1}.
$$

 Indeed for $j\ge2$, the unwanted term contains $\bar\partial^2 a_{j-2}$. Also $\bar\partial a_q=0$ since $\iota_B\bar\partial a_q=0$ and contraction is injective in top coefficient degree when $B\ne0$.

Set $b_{q+1}=0$. Descend from $j=q$ to 1, solving

$$
\bar\partial b_j=a_j-\iota_B b_{j+1}
$$

 by the product primitive. Each right side is closed by the preceding identity and $\iota_B^2=0$. A zero right side in a degree above $D$ can use the zero primitive. The constants remain bounded in terms of the data in [(19.1.11)](#equation-gluing-over-products-of-disk-functions-extension-on-a-product-of-independent-2) since multiplying by the holomorphic $B$ costs at most its uniform bound in [(19.1.9)](#equation-gluing-over-products-of-disk-functions-disk-inputs-and-a-product-integral-2), up to fixed form constants. Now $H=a_0-\iota_B b_1$ is continuous and distributionally holomorphic, hence holomorphic, has the required bound, and equals $h$ on $B=0$. This proves [(19.1.11)](#equation-gluing-over-products-of-disk-functions-extension-on-a-product-of-independent-2).

<a id="part-gluing-over-products-of-disk-functions-the-partitions-for-products-of-disk-functions"></a>

#### (v) The partitions for products of disk functions

Write $p=\alpha(z)\beta(w)$ as in [(19.1.6)](#equation-gluing-over-products-of-disk-functions-division-statement). For every $t\in\mathbb D$,

<a id="equation-gluing-over-products-of-disk-functions-the-partitions-for-products-of-disk"></a>

$$
\phi_t(p)=-t+\sum_{n\ge1} c_n(t)\alpha(z)^n\beta(w)^n,\qquad
 c_n(t)=(1-|t|^2)\bar t^{\,n-1},\qquad
              \sum_{n\ge1}|c_n(t)|=1+|t|\le2.
\tag{19.1.12}
$$

 Factor the series as the bilinear pairing of the two $\ell^2$ vectors with entries

$$
|c_n|^{1/2}\alpha(z)^n,\qquad
       (c_n/|c_n|)|c_n|^{1/2}\beta(w)^n
$$

 using zero at zero coefficients. These vector maps are holomorphic, with norms at most $\sqrt2$, by the absolutely summable bound for each $t$. Independent disk partitions for these vectors in $z,w$ give any fixed positive accuracy in [(19.1.10)](#equation-gluing-over-products-of-disk-functions-extension-on-a-product-of-independent), uniformly in $t,\alpha,\beta$. For a fixed finite list use direct sums normalized by the common norm bound. Extra independent variables and affine terms in them with bounded coefficients are included using the identity map on each such disk. Thus [(19.1.11)](#equation-gluing-over-products-of-disk-functions-extension-on-a-product-of-independent-2) applies to any fixed-length tuple of functions $\phi_t(p)$ and differences $\phi_s(q)-r\lambda$ with $\lambda$ an extra independent variable and $0<r\le1$. The parameter $q$ in such a difference is another product as in [(19.1.6)](#equation-gluing-over-products-of-disk-functions-division-statement).

<a id="part-gluing-over-products-of-disk-functions-extension-with-earlier-restrictions"></a>

#### (vi) Extension with earlier restrictions

All $p,p_i,q_j$ below are nonconstant products as in [(19.1.6)](#equation-gluing-over-products-of-disk-functions-division-statement). Parameters may repeat and there is no transversality hypothesis. Use domains $Y\subset Y^+$ specified by $k$ pairs of conditions

$$
\theta_i(p_i(x))>c_i,\qquad \theta_i(p_i(x))>c_i^+,
          \qquad 0\le c_i^+<c_i<1,
$$

 respectively, together with $l$ pairs of disk conditions

$$
|C_j(x)|<r_j,\qquad |C_j(x)|<r_j^+,\qquad
   C_j=\phi_{s_j}(q_j),\qquad 0<r_j<r_j^+\le1.
$$

 Each $\theta_i:\mathbb D\to[0,1]$ is smooth with gradient bounded by an admissible density of constant at most $K$. Assume the threshold gaps $c_i-c_i^+$ and $r_j^+-r_j$ are at least $\Delta>0$ whenever present. Intermediate domains can be inserted by subdividing the gaps. The empty list gives the whole bidisk.

**Extension assertion $E(k)$.** For every finite $l$, every $B=\phi_s(q)$ of the same kind, and $0<a<1$, a bounded holomorphic $h$ on $Y^+\cap\{|B|<a\}$ has a bounded holomorphic extension of its values on $Y\cap\{B=0\}$ to $Y$, satisfying

<a id="equation-gluing-over-products-of-disk-functions-extension-with-earlier-restrictions"></a>

$$
\|H\|_{\infty,Y}\le C(k,l,K,\Delta,a)\,
                            \|h\|_{\infty,Y^+\cap\{|B|<a\}}.
\tag{19.1.13}
$$

 Use zero on empty input domains if needed. The same statement holds for Borel families of levels and input functions in the sense of [Proposition 19.1.2(vii)](#part-gluing-over-products-of-disk-functions-measurability-in-the-induction). Constants are independent of all levels $s,s_j$, of the disk functions, and of the finite Hilbert dimension of the target. The disk conditions are needed even when $l=0$ in the final application.

**Base $E(0)$.** Introduce $l$ extra independent disk variables $\lambda_j$ and consider the row

$$
(B,\ C_1-r_1\lambda_1,\ldots,C_l-r_l\lambda_l)
$$

 on $\mathbb D^{2+l}$. On its tube of radius $\min(a,\Delta)/2$ the original $h(x)$ is defined and holomorphic since $|C_j(x)|<r_j+\Delta/2<r_j^+$. Apply [(19.1.11)](#equation-gluing-over-products-of-disk-functions-extension-on-a-product-of-independent-2) and [Proposition 19.1.2(v)](#part-gluing-over-products-of-disk-functions-the-partitions-for-products-of-disk-functions), then substitute $\lambda_j=C_j(x)/r_j$ on $Y$. This is holomorphic on $Y$ and agrees with $h$ where $B=0$. No factor $1/r_j$ enters the uniform norm.

**Induction step.** Assume $E(k)$ for every finite number of disk conditions. Denote the old domains by $Y\subset Y^+$ and the new pair of conditions by

$$
\theta(p)>c,\qquad \theta(p)>c^+ .
$$

 Write $X\subset X^+$ for the corresponding intersections with $Y,Y^+$. Let $h$ be bounded holomorphic on $X^+\cap\{|B|<a\}$. Introduce $Y^0$ between $Y$ and $Y^+$ using the midpoint of every old gap. Choose a smooth scalar cutoff $\chi(t)$ in $\theta(t)$, zero up to $c^++(c-c^+)/3$, one from $c^++2(c-c^+)/3$ onward. Put $d(t)=\partial_{\bar t}\chi(t)$. Its modulus is bounded by an admissible $\sigma(t)$ with constant depending only on $K,\Delta$.

There is $0<\xi=\xi(K,\Delta)<1$ such that

<a id="equation-gluing-over-products-of-disk-functions-extension-with-earlier-restrictions-2"></a>

$$
d(t)\ne0,\quad \rho(u,t)<\xi\quad\Longrightarrow\quad
                             \theta(u)>c^+.
\tag{19.1.14}
$$

 Indeed along a pseudohyperbolic geodesic the oscillation is at most $2K\operatorname{arctanh}\rho(u,t)$ by integration of $K/(1-|v|)$ with the invariant length element $|dv|/(1-|v|^2)$. Choose $\xi$ with this upper bound less than $\Delta/3$.

For each $t$ with $d(t)\ne0$, apply $E(k)$ to extend from $p=t$ with tube $|\phi_t(p)|<\xi$. Use the pair $Y^0\subset Y^+$ and **one extra disk condition**, $|B|<a/2$ inside and $|B|<a$ outside. The input $h$ is available on the full required tube by [(19.1.14)](#equation-gluing-over-products-of-disk-functions-extension-with-earlier-restrictions-2). This gives $h_t$ bounded holomorphic on $Y^0\cap\{|B|<a/2\}$ matching $h$ there at $p=t$. Next use $E(k)$ for $Y\subset Y^0$ with target level $B=0$ and tube $|B|<a/2$. Obtain $H_t$ bounded holomorphic on $Y$ agreeing with $h_t$ at $B=0$. Both bounds are uniform in $t$. Use zero functions when $d(t)=0$.

On $Y^0\cap\{|B|<a/2\}$ form

<a id="equation-gluing-over-products-of-disk-functions-extension-with-earlier-restrictions-3"></a>

$$
h^\natural(x)=\chi(p(x))h(x)-
     \int_{\mathbb D}K_\sigma(p(x),t)d(t)h_t(x)\,dA(t),
\tag{19.1.15}
$$

 extending the first term by zero where necessary. This is bounded and holomorphic. The two differentials off the critical set agree by [(19.1.8)](#equation-gluing-over-products-of-disk-functions-disk-inputs-and-a-product-integral) and the matching at $p=t$. Continuity and removability apply as in [Proposition 19.1.2(iii)](#part-gluing-over-products-of-disk-functions-disk-inputs-and-a-product-integral). Another use of $E(k)$ on $Y\subset Y^0$ gives $H^\natural$ holomorphic on $Y$ agreeing with $h^\natural$ where $B=0$, with the prescribed type of bound. Set

$$
H(x)=H^\natural(x)+
         \int_{\mathbb D}K_\sigma(p(x),t)d(t)H_t(x)\,dA(t)
                   \qquad (x\in X).
$$

 The added integral is holomorphic on $X$ since $d$ vanishes near every $p(x)$ there. At $B=0$ it cancels the negative integral in [(19.1.15)](#equation-gluing-over-products-of-disk-functions-extension-with-earlier-restrictions-3), while $\chi(p(x))=1$. This proves $E(k+1)$. All losses depend on finitely many subdivisions, the fixed gaps and the tube radius. No bound for extension from bare levels has been used.

<a id="part-gluing-over-products-of-disk-functions-measurability-in-the-induction"></a>

#### (vii) Measurability in the induction

Fix the product functions and the old $\theta_i$. The levels $s,s_j$ in [Proposition 19.1.2(vi)](#part-gluing-over-products-of-disk-functions-extension-with-earlier-restrictions) may vary through the disk, and all input functions used in the induction may depend on additional Borel parameters. We require joint Borel dependence on these parameters and the point of the open domain, using the zero convention outside. The radii and thresholds can be fixed throughout any given invocation. The constructions can meet the same Borel requirement for outputs.

For the base step the tuple in [Proposition 19.1.2(vi)](#part-gluing-over-products-of-disk-functions-extension-with-earlier-restrictions) varies norm continuously with the levels on the open parameter polydisk. Indeed $s\mapsto\phi_s$ is continuous in the uniform norm on the unit disk at each interior $s$, by its rational formula. Thus one can fix partitions on a countable Borel subdivision of the parameter space. Choose partitions at countably many dense centers at half the tolerance in [(19.1.10)](#equation-gluing-over-products-of-disk-functions-extension-on-a-product-of-independent), then use the first center whose tuple differs by less than a quarter of that tolerance in uniform norm. All partitions so used have common bounds by [Proposition 19.1.2(v)](#part-gluing-over-products-of-disk-functions-the-partitions-for-products-of-disk-functions). Each locally finite partition has countably many nonzero members, and product representatives can be fixed once per center. In [(19.1.11)](#equation-gluing-over-products-of-disk-functions-extension-on-a-product-of-independent-2) the tests on $b_\lambda$, local reciprocal formulas, and partition sums are then Borel. The initial mixed derivatives in [(19.1.9)](#equation-gluing-over-products-of-disk-functions-disk-inputs-and-a-product-integral-2) use only derivatives of the fixed partitions and undifferentiated holomorphic inputs. Later coefficients and their indicated derivatives are finite algebraic operations and absolutely convergent kernel integrals of Borel functions, with the continuous representatives from [Proposition 19.1.2(iii)](#part-gluing-over-products-of-disk-functions-disk-inputs-and-a-product-integral). The substitution of graph variables is Borel as well.

In the induction all old $\theta_i$ and cutoff functions are fixed during each integration. The new level $t$ adds a disk parameter for the first recursive call. Each occurrence of $K_\sigma$ can use the fixed admissible density of its partition or cutoff, setting the kernel to zero on the integration diagonal. The integrals give Borel functions by absolute integrability. This proves the measurability assertion simultaneously with [(19.1.13)](#equation-gluing-over-products-of-disk-functions-extension-with-earlier-restrictions). No measurable choice of a new corona solution for every level is needed.

<a id="part-gluing-over-products-of-disk-functions-gluing-a-partition"></a>

#### (viii) Gluing a partition

Let $Y\subset Y^+$ be a pair as in [Proposition 19.1.2(vi)](#part-gluing-over-products-of-disk-functions-extension-with-earlier-restrictions). Take another product parameter $p$ and a smooth disk partition $\{\theta_\lambda\}$ as in [Proposition 19.1.2(iii)](#part-gluing-over-products-of-disk-functions-disk-inputs-and-a-product-integral), with at most $B_0\ge1$ supports overlapping and derivative bound $K$. Suppose for every label there is a holomorphic solution $R G^\lambda=1$ of norm at most $L_0$ on

<a id="equation-gluing-over-products-of-disk-functions-gluing-a-partition"></a>

$$
Y^+\cap\{\theta_\lambda(p)>c\},
                    \qquad 0\le c\le1/(8B_0).
\tag{19.1.16}
$$

 The row $R$ need only be holomorphic and bounded by one on $Y^+$. Empty sets are allowed. Then there is a holomorphic solution on $Y$ bounded in terms of $L_0,B_0,K$ and the old restriction bounds. This is the needed form of [§6.5(viii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-removing-one-partition).

Take a smooth nonnegative scalar function $\zeta$ that is zero up to $1/(4B_0)$, one from $1/(2B_0)$ onward and bounded by one. Put

$$
\omega_\lambda(t)=
           \frac{\zeta(\theta_\lambda(t))}
                {\sum_\mu \zeta(\theta_\mu(t))}.
$$

 The denominator is at least one. The derivatives have summed modulus bounded by an admissible density $\sigma$ with controlled constant, by differentiating the quotient. For $t$ in the support of $\omega_\lambda$, $\theta_\lambda(t)\ge1/(4B_0)$. As in [(19.1.14)](#equation-gluing-over-products-of-disk-functions-extension-with-earlier-restrictions-2), a common $0<a<1$ depending only on $B_0,K$ ensures that $\rho(u,t)<a$ implies $\theta_\lambda(u)>c$ for every such label.

For each $t$ define on $Y^+\cap\{|\phi_t(p)|<a\}$

$$
a_t(x)=\sum_\lambda \omega_\lambda(t) G^\lambda(x),\qquad
 b_t(x)=\sum_\lambda (\partial_{\bar t}\omega_\lambda)(t)G^\lambda(x).
$$

 Use only terms supported at $t$, all defined on this whole tube. These are Borel in $(t,x)$, holomorphic in $x$, with $R a_t=1,\ R b_t=0$ and $\|a_t\|\le L_0,\ \|b_t\|\le L_0\sigma(t)$. By [(19.1.13)](#equation-gluing-over-products-of-disk-functions-extension-with-earlier-restrictions) and [Proposition 19.1.2(vii)](#part-gluing-over-products-of-disk-functions-measurability-in-the-induction), extend the values of $a_t\wedge b_t$ at $p=t$ to $D_t$ holomorphic on $Y$, jointly Borel and bounded by $C L_0^2\sigma(t)$ in the Hilbert exterior norm. If $\sigma(t)=0$ use zero. This is where the fixed tube around the level matters.

Set $a(x)=a_{p(x)}(x)$ and

$$
G(x)=a(x)-\iota_{R(x)}
        \int_{\mathbb D}K_\sigma(p(x),t)D_t(x)\,dA(t).
$$

 Locally $a$ is a smooth sum of the columns in [(19.1.16)](#equation-gluing-over-products-of-disk-functions-gluing-a-partition) multiplied by $\omega_\lambda(p)$, so $\bar\partial a=b_{p(x)}(x)\,d\bar p$. By [(19.1.8)](#equation-gluing-over-products-of-disk-functions-disk-inputs-and-a-product-integral), off the critical set the differential of the subtracted term equals this, since $\iota_R(a_t\wedge b_t)=(R a_t)b_t-(R b_t)a_t=b_t$ on the level. Thus $G$ is holomorphic throughout $Y$ by [Proposition 19.1.2(iii)](#part-gluing-over-products-of-disk-functions-disk-inputs-and-a-product-integral) and $RG=1$ by $\iota_R^2=0$. The norm is at most $L_0+C' L_0^2$. Contraction by $R$ costs at most $|R|$, and the wedge of two vectors has norm at most the product of their norms. These bounds follow in an orthonormal basis with first vector in the direction of the relevant vector or representing functional. In particular the gluing introduces no dimension factor.

<a id="part-gluing-over-products-of-disk-functions-proof-of-the-division-statement"></a>

#### (ix) Proof of the division statement

Choose $\eta>0$ so small that

$$
b=\epsilon+M d^2\eta<\delta/2.
$$

 Carry out the successive choices of [§29.10(i)](commuting-matrices.md#subsection-operator-products-and-pencils-successive-operator-factors). For a single term of [(19.1.6)](#equation-gluing-over-products-of-disk-functions-division-statement) start at $v_0=v$. Given the labels already chosen, use [Proposition 19.1.2(iii)](#part-gluing-over-products-of-disk-functions-disk-inputs-and-a-product-integral) to partition the disk for the Hilbert ball map $T_i(\cdot)v_{i-1}$ at oscillation $\eta$. Choose $v_i$ to be a value of that map on the chosen nonempty support. On the intersection of the first $i$ supports pulled back by their respective parameters,

$$
\|T_i(p_i)\cdots T_1(p_1)v-v_i\|\le i\eta .
$$

 This follows by induction from contractivity. Concatenate the procedures for all terms, beginning again from the given vector of each. Every complete choice gives a constant output $J^0$, the sum of the final vectors after their linear maps. On the intersection, $\|J-J^0\|\le b$. Each branch has the same number $D\le d^2$ of choices because the terms are fixed. All partition bounds depend only on $\eta$. Only countably many choices at each stage are needed. No family of operators has been partitioned in operator norm.

For the initial open cells impose the positive-label conditions $\theta_\lambda(p)>0$ at every stage. On one such cell with $|J^0|\ge\delta/2$, take the column using the $J$ entries in the constant direction $(J^0)^*/|J^0|$, divided by the pairing with $J$. Its norm is at most $(\delta/2-b)^{-1}$. If $|J^0|<\delta/2$, then $|J|\le\delta/2+b$, and use $1/g$ of norm at most $(\delta^2-(\delta/2+b)^2)^{-1/2}$. These column choices are holomorphic on the whole cell and require no connectedness. They also prove the case $D=0$.

For $D\ge1$, let $B_0$ be the common overlap bound and put $c_j=j/(8B_0(D+1))$ for $0\le j\le D$. After $j$ removals, require bounded solutions on every prefix of length $D-j$ with all thresholds $c_j$. At each step fix a prefix of length $D-j-1$. Its children come from a single partition chosen using only that prefix. Use [Proposition 19.1.2(viii)](#part-gluing-over-products-of-disk-functions-gluing-a-partition) for this partition with $c=c_j$ and old thresholds $c_j$ outside, $c_{j+1}$ inside. This gives the required bound for the shorter prefix. The constants are common across all prefixes by the fixed depth, gaps and partition bounds. The final domain is the whole bidisk. This proves [(19.1.7)](#equation-gluing-over-products-of-disk-functions-division-statement-2).

**Multilinear forms.** The same construction covers [(6.5.1)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-several-monomial-parameters-at-once) with the new parameters. For a term $L(U_1(p_1),\ldots,U_s(p_s))$ with disk Hilbert ball maps and a multilinear map of norm at most $M$, partition for each of the $U_i$ and choose one representative value per support. Replacing one argument at a time changes the output by at most $M\eta$ per replacement, giving exactly the bound $b$ above for a sum of at most $d$ such terms of length at most $d$. The rest of the proof uses only this bound and the fixed number of partitions. This argument avoids any assumption of a bounded linear functional on a Hilbert tensor product representing an arbitrary multilinear form.

<a id="part-gluing-over-products-of-disk-functions-substitution-into-the-trace-class-slice-criterion"></a>

#### (x) Substitution into the trace class slice criterion

One consequence extends [(34.6.8)](operator-ideals-and-matrix-errors.md#equation-trace-class-slices-and-uniform-bidisk-division-a-hilbert-space-factorization-in-three)–[(34.6.12)](operator-ideals-and-matrix-errors.md#equation-trace-class-slices-and-uniform-bidisk-division-one-unrestricted-generator). Let $J_0$ be a bidisk algebra row of norm at most one having the slice Hankel trace norm bound [(34.6.8)](operator-ideals-and-matrix-errors.md#equation-trace-class-slices-and-uniform-bidisk-division-a-hilbert-space-factorization-in-three) with constant $L_0$. For two possibly unrelated parameters $p,q$ of [(19.1.6)](#equation-gluing-over-products-of-disk-functions-division-statement), take

$$
J(z,w)=J_0(p(z,w),q(z,w)).
$$

 Whenever $[g,J]$ has the bounds of [Proposition 19.1.2(i)](#part-gluing-over-products-of-disk-functions-division-statement), it has a bounded inverse with cost depending only on $\delta,L_0$. Indeed [Proposition 34.6.2](operator-ideals-and-matrix-errors.md#proposition-trace-class-slices-and-uniform-bidisk-division) factors a polynomial mean of $J_0$ into at most two terms with coordinate factors of length at most three, of uniformly bounded norms in terms of $L_0$. Choose the approximation accuracy $\delta/4$ for the individual $J_0$. Substitution preserves the error and gives [(19.1.6)](#equation-gluing-over-products-of-disk-functions-division-statement) after rescaling. This uses no trace norm bound for the composed slices. A uniform degree bound on rational slices of $J_0$ in the sense of [(34.6.11)](operator-ideals-and-matrix-errors.md#equation-trace-class-slices-and-uniform-bidisk-division-rational-slices-and-torus-norm) suffices.

The proof of [Proposition 19.1.2(ix)](#part-gluing-over-products-of-disk-functions-proof-of-the-division-statement) uses the extra room between thresholds to obtain [(19.1.16)](#equation-gluing-over-products-of-disk-functions-gluing-a-partition) on full neighborhoods of the current level before application of the kernel. It supplies no interpolation bound for arbitrary data on the levels in [Proposition 19.1.2(ii)](#part-gluing-over-products-of-disk-functions-a-failed-extension-and-the-extra-hypothesis). The proof also gives no uniform control as the number of factors or the approximation norms grow. One remaining test is to identify which further structured rows admit [(19.1.6)](#equation-gluing-over-products-of-disk-functions-division-statement) at one fixed accuracy below $\delta/2$, with these bounds chosen before the parent. A failure of that approximation alone would not imply failure of division.

<a id="lemma-iterating-the-scalar-level-extension-by-removing-lower-order-parameters"></a>

### Lemma 19.1.3. Iterating the scalar level extension by removing lower order parameters

This treats repeated compositions and products with arbitrary disk functions, including arbitrary powers between successive compositions. It also gives a sufficient condition in terms of oscillation on a tree of disk partitions. We use ordinary area in the disk integrals, Euclidean row norms, and the disk results [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives)–[(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized). The argument was motivated by the thick level construction of [Proposition 19.1.2](#proposition-gluing-over-products-of-disk-functions). We give a separate proof without a simultaneous graph extension theorem.

<a id="part-iterating-the-scalar-level-extension-by-the-assertion-and-a-recursive-class-of-parameters"></a>

#### (i) The assertion and a recursive class of parameters

On a polydisk $\Omega=\mathbb D^n$, start with coordinate projections of order zero. A disk parameter is a nonconstant holomorphic function into the open unit disk. Constants in compositions can be evaluated in advance. Use

$$
\phi_t(v)=\frac{v-t}{1-\bar t v},\qquad t\in\mathbb D.
$$

 A disk partition is a countable, smooth, locally finite, nonnegative partition of unity $(\theta_\lambda)$ on the disk, with overlap of supports at most $B$, with $\sum|\nabla\theta_\lambda|\le\sigma$, where

<a id="equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class"></a>

$$
(1-|s|)\sigma(s)\le K,\qquad
        \int_{S(I)}\sigma\,dA\le K|I|
\tag{19.1.17}
$$

 for every boundary arc, using normalized length and the box above it of depth $|I|$. We use Borel densities. A tree of depth at most $D$ queries one disk parameter $p$ at each node with such a partition, taking one child per label. Subsequent parameters and partitions may depend on the labels. A leaf set is the intersection along the path of the conditions $\theta_\lambda(p)>0$. We require uniform $D,B,K$, allowing arbitrary branching.

Inductively we allow families of parameters $p$ of order $l\ge1$ with the following property. At every fixed $0<a<1$, for every $t\in\mathbb D$, there is a tree using parameters of strictly smaller order such that on every leaf

<a id="equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2"></a>

$$
\begin{array}{ll}
 \text{either} & |\phi_t(p)|<a\ \text{throughout},\\
 \text{or} & |\phi_t(p)|\ge c(a)>0\ \text{throughout}.
 \end{array}
\tag{19.1.18}
$$

 The alternatives can overlap. The tree bounds and $c(a)$ are uniform over the family and $t$. The lower order families used at fixed $a$ have common bounds in this definition at every subsequent tolerance. No uniformity in the order is asserted. It suffices to have oscillation below $a/3$ for $\phi_t(p)$ on each leaf. There is no measurability requirement on the choice of trees as $t$ varies.

**Division theorem.** Suppose a finite holomorphic row $F$ has $|F|\le1$ and admits a tree of the preceding kind with parameters of bounded order, on each of whose leaf sets it has a holomorphic inverse column of norm at most $L$. Then

<a id="equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-3"></a>

$$
FG=1,\qquad \|G\|_\infty\le C
\tag{19.1.19}
$$

 on $\Omega$. The bound depends only on the uniform tree and family bounds, order and $L$. It is independent of row length. In particular, if $\delta\le |F|\le1$, $F=[g,J]$ with one arbitrary scalar $g$, it suffices that the oscillation in norm of the vector $J$ on each leaf be at most $\tau<\delta$, meaning the norm of any difference is at most $\tau$. Indeed choose $b=(\delta+\tau)/2$. Where a value of $J$ has norm at least $b$, its constant unit dual direction has scalar pairing bounded below in modulus by $b-\tau$ on the leaf. Otherwise use $1/g$, bounded by $1/\sqrt{\delta^2-b^2}$. Empty leaves require no data.

For the bidisk use the parents in $A(\mathbb D^2)$ with the gap on the **closed bidisk**. A bounded holomorphic solution gives an algebra solution with budget $2C$ by radially dilating the column and correcting the scalar pairing. The required radius can depend on the parent, by its individual uniform continuity. Conversely a uniform algebra theorem on the entire class would cover arbitrary bounded holomorphic parents with the open bidisk bounds by applying it to the radial dilations, then taking a normal limit with fixed length. In using a subclass theorem by dilation one must also check the uniform class assumptions on those dilations.

<a id="part-iterating-the-scalar-level-extension-by-domains-disk-integration-and-choices"></a>

#### (ii) Domains, disk integration and choices

Use restrictions $\theta_i(q_i)>b_i$, where $q_i$ are parameters and $\theta_i:\mathbb D\to[0,1]$ smooth with $|\nabla\theta_i|$ bounded by a density as in [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class). Use $0\le b_i<1$. A pair $X\Subset_* X'$ means the same finite list with thresholds on $X$ increased from those on $X'$ by at least a fixed positive amount. This does not require relative compactness. Empty lists and repeated parameters are allowed. We may take any fixed finite number of intermediate thresholds. If $\theta_i(s)$ exceeds a higher threshold then a whole disk $\{v:|\phi_s(v)|<r\}$ lies above the lower threshold, with $r>0$ depending only on the gap and $K$. This follows by integrating the gradient bound along a segment of length at most $2r(1-|s|)/(1-r)$ for small $r$. Conversely a fixed pseudohyperbolic disk may be used as a coordinate restriction with two radii by a smooth cutoff in $|\phi_t|^2$. Its gradient can be supported in a fixed smaller-than-unit pseudohyperbolic disk at $t$, with size $O((1-|t|)^{-1})$. This is admissible uniformly in $t$, since its support has area $O((1-|t|)^2)$ at boundary distance comparable to $1-|t|$.

For [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class) use the Jones kernel of [(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized) with

$$
\bar\partial_s K_\sigma(s,v)=\delta_v,\qquad
               \int|K_\sigma(s,v)|\sigma(v)\,dA(v)\le C K.
$$

 Suppose $D(v,x)$ is Borel, holomorphic in $x$ on a fixed open set $Y\subset\Omega$, with norm at most $L\sigma(v)$. For any nonconstant parameter $p$,

<a id="equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices"></a>

$$
U(x)=\int K_\sigma(p(x),v)D(v,x)\,dA(v),\quad
 \|U\|\le CKL,\qquad \bar\partial U=D(p(x),x)\,d\bar p
\tag{19.1.20}
$$

 in distributions. Indeed the integral is continuous by splitting off a small neighborhood of the diagonal, using local boundedness of $\sigma$, the local $C/|s-v|$ kernel estimate and dominated convergence off that neighborhood. Off the critical locus use $p$ as a local coordinate and Fubini, as in [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives). To extend the identity across it, for each coordinate $x_j$ work on almost every parallel complex line. The right side is locally bounded since $\sigma$ is locally bounded. The critical set has discrete intersection on almost every line, using any one nonzero holomorphic partial derivative and the zero-measure property of its zero set. On those lines the one-variable identity off the discrete set follows by Fubini on a countable cover of regular open boxes, by testing the partial distribution there on product test functions. Bounded solutions with locally bounded right side extend distributionally across isolated points by cutting out disks of radius $\epsilon$ with cutoff derivative $O(1/\epsilon)$. Integrate back on the lines. The same reasoning applies componentwise for finite-dimensional Hilbert outputs. In particular no lower bound on a derivative, restriction away from zero, or absence of critical levels is required.

Here is the extension property to be proved. Given $X\Subset_* X'$, a target parameter $p$, $t\in\mathbb D,\ 0<a<1$, set $Q=\phi_t(p)$. For $h$ bounded holomorphic on $X'\cap\{|Q|<a\}$, find $H$ on $X$ and $L$ on $X\cap\{|Q|<a'\}$ bounded holomorphic, with

<a id="equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices-2"></a>

$$
H-h=QL,\qquad
        \|H\|_\infty+\|L\|_\infty\le C\|h\|_\infty,\quad a'>0.
\tag{19.1.21}
$$

 The constants depend on the uniform parameters, list lengths, threshold margins and $a$, with $a'<a$. We require uniformity for every finite-dimensional Hilbert output. A bounded estimate $|H-h|\le C\|h\|_\infty |Q|$ on the indicated tube suffices, by holomorphic removability for bounded quotients. For clarity, on a small polydisk choose a complex line direction on which $Q$ through the center is not identically zero and a circle there avoiding zeros. The quotient extends on all nearby parallel disks by the one-dimensional removable singularity theorem and depends holomorphically on the other variables by the Cauchy integral on that circle.

Whenever [(19.1.21)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices-2) is known with common bounds for a Borel family of inputs with varying $t$ and fixed $X,X',p$, the $H$'s can be chosen jointly Borel. After normalizing the input to norm at most one, use the compact metrizable ball $\|H\|_\infty\le C$ of holomorphic functions on $X$ with the compact-open topology, by Montel. Impose the closed inequalities $|H-h|\le C |Q|$ on a countable dense subset of $X$ whenever $|Q|<a'$. They suffice by continuity. Nonemptiness in any fixed compact subset of the ball is Borel in the parameter, since it is equivalent to feasibility of every finite subsystem by compactness, and the minimum of the largest positive violation for each finite subsystem equals the infimum over a fixed dense sequence in that compact subset. Choose successively the first meeting member of finite covers by closed sets of diameters tending to zero, retaining all previous restrictions. Their nested intersections give a Borel choice, also jointly Borel by evaluation. The same argument works with other Borel indices and a common pointwise majorant by rescaling, choosing zero at zero majorant. Only existence and the estimates are needed before making these choices.

<a id="part-iterating-the-scalar-level-extension-by-removing-a-partition-while-preserving-a-scalar-quotient"></a>

#### (iii) Removing a partition while preserving a scalar quotient

Fix a target $Q=\phi_t(p)$. Suppose a partition $\theta_\lambda$ on a parameter $q$ gives local bounded holomorphic $H_\lambda$ on $Y'\cap\{\theta_\lambda(q)>b\}$, $0\le b\le1/(8B)$. Suppose also that $H_\lambda-h=Q L_\lambda$ there for $|Q|<u$, with $h$ common and the $L_\lambda$ bounded holomorphic. Use a common bound $A$ on $H_\lambda,L_\lambda$. Assume [(19.1.21)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices-2) is available with target $q$ on $Y\Subset_*Y'$ at every fixed radius. We produce $H,L$ on $Y$ and its tube with the same property and a controlled bound.

Reweight the partition by $\omega_\lambda=\psi(\theta_\lambda)/\sum_\mu\psi(\theta_\mu)$, where $\psi$ is smooth nonnegative, zero through $1/(4B)$, one from $1/(2B)$ onward and bounded by one. The denominator is at least one and the new derivative sum is bounded by $C_B\sigma$. For each $v$ choose the first label $\mu$ with $\theta_\mu(v)\ge1/B$ in a fixed enumeration. Wherever $\omega_\lambda$ or its derivative is supported at $v$, both corresponding local functions $H_\lambda,H_\mu$ are defined throughout

$$
Y'\cap\{|\phi_v(q)|<r\}
$$

 for a common $r>0$ by the margins and [Lemma 19.1.3(ii)](#part-iterating-the-scalar-level-extension-by-domains-disk-integration-and-choices). The difference divided by $Q$ is bounded holomorphic there, since on $|Q|<u$ it is $L_\lambda-L_\mu$, and elsewhere its norm is at most $2A/u$. Define on this neighborhood

<a id="equation-iterating-the-scalar-level-extension-by-removing-removing-a-partition-while-preserving-a"></a>

$$
d(v,x)=\sum_\lambda \partial_{\bar v}\omega_\lambda(v)
                       \frac{H_\lambda(x)-H_\mu(x)}{Q(x)} .
\tag{19.1.22}
$$

 The data are Borel and bounded by $C_{B,u}A\sigma(v)$. By [(19.1.21)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices-2) with target $q$, extend to $D(v,x)$ holomorphic on $Y$, retaining the values when $q(x)=v$, with the controlled bound. Select as in [Lemma 19.1.3(ii)](#part-iterating-the-scalar-level-extension-by-domains-disk-integration-and-choices). Apply [(19.1.20)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices) with parameter $q$, calling its integral $U$. Now set

$$
H=\sum\omega_\lambda(q)H_\lambda-QU,\qquad
 L=\sum\omega_\lambda(q)L_\lambda-U
                    \quad\text{for the second formula on }|Q|<u .
$$

 Both are holomorphic. Indeed $\sum\partial_{\bar v}\omega_\lambda=0$, so the coefficients of $d\bar q$ before correction are $Qd(q,x)$ and $d(q,x)$, respectively. We have $H-h=QL$ on the full indicated smaller tube. In particular no extension theorem on a domain cut out by an additional $Q$-tube was used to obtain $L$. The scalar quotient in [(19.1.22)](#equation-iterating-the-scalar-level-extension-by-removing-removing-a-partition-while-preserving-a) is crucial.

For a tree of depth $D$, pad leaves to that depth by constant partitions. Work in reverse order, tightening every prefix threshold from zero to $j/(8B(D+1))$ after $j$ steps. At the same times increase any existing domain thresholds in equal steps from those of $X'$ to those of $X$. When removing a node, $Y',Y$ are the old and new prefix domains including the other restrictions, with that node omitted. The children use the same partition because the branch up to the node is fixed. At each step take maxima of uniform bounds, never sums over branches. This implements the preceding gluing under [(19.1.21)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices-2) for the parameters queried, on the indicated prefix pairs.

<a id="part-iterating-the-scalar-level-extension-by-induction-for"></a>

#### (iv) Induction for [(19.1.21)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices-2)

Count the occurrences of strictly positive orders among the target and the full list of restrictions, comparing vectors of counts lexicographically from highest order down to one. At a given count vector, prove the positive-order target cases first, then the coordinate target cases. The assertion at each stage is for every fixed bound on the number of order-zero restrictions, every fixed margin, radius and list of uniform family bounds. Thus a call at a smaller vector can add a bounded number of lower order constraints, or change fixed radii. This order is well founded for each fixed maximal order.

**Positive-order target.** Use [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) with the given $a$. On a leaf of the first type use $H=h$ on its intersection with $X'$ and $L=0$. On a leaf of the second type use $H=0$, with the quotient assertion vacuous for $|Q|<u$, where $u=\min(a/2,c(a)/2)$. Apply [Lemma 19.1.3(iii)](#part-iterating-the-scalar-level-extension-by-removing-a-partition-while-preserving-a-scalar-quotient) up the tree. Every [(19.1.21)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices-2) call drops the target $p$, keeps the original restrictions and adds only the queried parameter and its prefix, all of strictly smaller order than $p$. This proves [(19.1.21)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices-2) for this target. If a tree has depth zero simply restrict the leaf output to $X$.

**Coordinate target, no positive orders.** Write $p=x_j$. The domains are products of open sets in each coordinate. For interpolation at $t$ use $h$ evaluated with $x_j=t$ if $t$ belongs to the larger $j$-th set, and zero otherwise. On $X$ with $|\phi_t(x_j)|$ sufficiently small the first case holds, by the uniform margins. Moreover a fixed pseudohyperbolic disk about $t$ lies in the larger $j$-th set and in the original tube in that case whenever such a point exists. This follows by taking the smaller radius less than one fourth the common disk radius given by the margins and $a$, and using the pseudohyperbolic triangle inequality. Schwarz's lemma in this disk on the difference gives [(19.1.21)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices-2). With no restrictions on that coordinate the same proof uses the original radius $a$ alone.

**Coordinate target with positive-order restrictions.** Again $p=x_j$. Select one positive-order restriction with parameter $q$ and write

$$
X'=Y'\cap\{\theta(q)>b'\},\qquad
 X=Y\cap\{\theta(q)>b\},\qquad b>b'.
$$

 Use $Y\Subset_* Y_1\Subset_*Y'$ for the remaining restrictions. Choose $\chi(v)$ by a smooth cutoff in $\theta(v)$, zero below the first trisection of $[b',b]$ and one above the second. Its gradient is controlled by a uniform admissible density. Normalize $\|h\|_\infty\le1$. On $Y'\cap\{|Q|<a\}$ put $h_0=\chi(q)h$ with zero extension wherever necessary. For $v$ in the support of the derivative, the fixed-radius disk $\{s:|\phi_v(s)|<r\}$ lies in $\{\theta>b'\}$ by the margin. Apply [(19.1.21)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices-2) with target $q$, level $v$, to the data $\partial_{\bar v}\chi(v)h$ on

$$
Y'\cap\{|Q|<a\}\cap\{|\phi_v(q)|<r\}.
$$

 Use $Y_1\cap\{|Q|<a/2\}$ as the new domain. The pair of coordinate tubes can be included by a cutoff as in [Lemma 19.1.3(ii)](#part-iterating-the-scalar-level-extension-by-domains-disk-integration-and-choices). This call has the **same** count vector, but the target now has positive order, already treated. The result $D(v,x)$, set to zero off the derivative support, has norm bounded by $C|\partial_{\bar v}\chi(v)|$ and matches the input on $q=v$. Use the choices in [Lemma 19.1.3(ii)](#part-iterating-the-scalar-level-extension-by-domains-disk-integration-and-choices).

Put $U=\int K_\sigma(q,v)D(v,\cdot)\,dA(v)$, using a common density from [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class). By [(19.1.20)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices), $h_1=h_0-U$ is holomorphic on $Y_1\cap\{|Q|<a/2\}$. Apply [(19.1.21)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices-2) with target $x_j$, level $t$, from that tube to $Y$, both to $h_1$ and to each $D(v,\cdot)$. These calls have a smaller count vector since the restriction on $q$ is gone. Obtain $\widetilde h_1,\widetilde D$ with bounded quotient estimates at a common smaller radius, preserving the indicated pointwise majorant up to a constant. In particular we keep zero off the derivative support. Define on $X$

<a id="equation-iterating-the-scalar-level-extension-by-removing-induction-for"></a>

$$
H=\widetilde h_1+\int K_\sigma(q,v)\widetilde D(v,\cdot)\,dA(v).
\tag{19.1.23}
$$

 The integral is holomorphic there since the derivative support is disjoint from $\{\theta>b\}$. We have $\chi(q)=1$ on $X$, so subtracting $h$ on its smaller tube gives $\widetilde h_1-h_1$ plus the integral of $\widetilde D-D$. Each difference is bounded by $C|Q|$ times the respective input bound. The absolute kernel estimate and removability give [(19.1.21)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices-2). This completes the induction with uniform constants at every fixed vector and fixed set of input bounds.

<a id="part-iterating-the-scalar-level-extension-by-proof-of-division"></a>

#### (v) Proof of division

At a node with inverse columns $G_\lambda$ for its children use $\omega_\lambda$ from [Lemma 19.1.3(iii)](#part-iterating-the-scalar-level-extension-by-removing-a-partition-while-preserving-a-scalar-quotient) and the same margins, domains and threshold schedule. Let $q$ be the parameter there. Put

$$
A(x)=\sum_\lambda\omega_\lambda(q(x))G_\lambda(x).
$$

 For fixed $v$ use the columns on the neighborhood of $q=v$ as in [Lemma 19.1.3(iii)](#part-iterating-the-scalar-level-extension-by-removing-a-partition-while-preserving-a-scalar-quotient), and there set

$$
a(v,x)=\sum_\lambda\omega_\lambda(v)G_\lambda(x),\qquad
 b(v,x)=\sum_\lambda\partial_{\bar v}\omega_\lambda(v)G_\lambda(x).
$$

 Only labels with support containing $v$ are needed. We have $Fa=1,\ Fb=0$. If the child bound is $A_0$, the exterior two-vector $a\wedge b$ has norm at most $C_B A_0^2\sigma(v)$. Use [(19.1.21)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices-2) with target $q$ on the prefix domains to extend it from this neighborhood to $Y$, matching values on the fiber $q=v$. Select Borel choices and use [(19.1.20)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices) for the resulting two-vector data. The integral $U$ satisfies

$$
\bar\partial U=A\wedge\bar\partial A,\qquad
       G=A-\iota_F U,\qquad \bar\partial G=0,\quad FG=1.
$$

 Indeed $\iota_F(a\wedge b)=(Fa)b-(Fb)a$, and contraction twice is zero. Its operator norm on exterior powers is at most $|F|$ by a unitary change of basis. All constants are therefore independent of the number of entries. Reverse the tree as in [Lemma 19.1.3(iii)](#part-iterating-the-scalar-level-extension-by-removing-a-partition-while-preserving-a-scalar-quotient), obtaining [(19.1.19)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-3).

<a id="part-iterating-the-scalar-level-extension-by-a-class-closed-under-repeated-disk-operations"></a>

#### (vi) A class closed under repeated disk operations

The following operations yield families with [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) at successive finite orders.

- Apply any scalar disk Schur function to one earlier parameter. For each $t$, use the disk partition [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives) directly on the composition of the Schur function with the output automorphism $\phi_t$.

- For $k$ earlier parameters $p_i$ use $p=P(p_1,\ldots,p_k)$, where $k$ is bounded and the sum of absolute Taylor coefficients of $P$ is at most one. This includes products, arbitrary nonnegative powers and absolute convex combinations. More generally it suffices for the coefficient sums of **all** $\phi_t\circ P$ to be bounded by a common $M$. In the first case $M=3$ works by the geometric expansion

  $$
  \phi_t(P)=-t+(1-|t|^2)\sum_{j\ge1}\bar t^{\,j-1}P^j.
  $$

   For the general coefficient assumption write $\phi_t(P)=\sum_\alpha c_\alpha x^\alpha$. Partition each $p_i$ using the Hilbert disk map

  $$
  s\longmapsto
         \big((|c_\alpha|/M)^{1/2}s^{\alpha_i}\big)_\alpha .
  $$

   For points in the same leaf, telescoping the monomials and applying Cauchy–Schwarz in the weights $|c_\alpha|$ bounds oscillation of the composed function by $k M$ times the maximum oscillation of these maps. Apply [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) with sufficiently small fixed tolerance. The use of a countable Hilbert space is justified directly by its dimension-free proof, or by truncating the coefficient series for the individual data with a uniformly small tail error.

In particular any bounded-size expression using arbitrary one-variable Schur functions between products is allowed. Here the bound counts operations and input occurrences, without counting the disk degrees or the sizes of powers. No condition is made on critical values. In [(19.1.19)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-3) one may take $J$ uniformly approximable at one fixed accuracy $\epsilon<\delta/2$ by bounded sums of words $L T_s(p_s)\cdots T_1(p_1)v$ with these parameters, bounded lengths and outside norms, input of norm at most one and disk contractions between Hilbert spaces. This follows by the adaptive freezing in [§29.10(i)](commuting-matrices.md#subsection-operator-products-and-pencils-successive-operator-factors), [(29.10.1)](commuting-matrices.md#equation-operator-products-and-pencils-successive-operator-factors). At each step use the partition [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) on the next factor applied to the fixed previous label vector and choose a new label vector among its values. The error after $s$ steps is at most $s$ times the individual tolerance by contractivity. Concatenate the finitely many procedures, so the oscillation of the approximant is at most twice the sum of these errors times the respective outside norms. Choose the tolerance to make this strictly less than $\delta-2\epsilon$. This yields the preceding leaf test for $J$ itself. In particular the scalar function of $B_N(z)w$ in [(35.2.58)](singular-counts-and-inverse-moments.md#equation-radial-jumps-of-products-and-a-trace-functions-and-sampling) is covered using an order-one parameter and one disk contraction.

<a id="part-iterating-the-scalar-level-extension-by-where-this-stops"></a>

#### (vii) Where this stops

The use of smaller orders in [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) is essential to the induction as given. Declaring a general entry to be its own parameter by partitioning its values in the disk would reintroduce the very extension problem in [(19.1.22)](#equation-iterating-the-scalar-level-extension-by-removing-removing-a-partition-while-preserving-a). One can ask whether a fixed number of such observations can separate the large-entry regions of general Schur rows, allowing arbitrary depth within each disk function. A negative answer for approximation by a class of formulas alone need not exclude the weaker leaf condition. No uniform tree for arbitrary parents, unrestricted approximation, or strict endpoint has been proved.

<a id="proposition-contractive-words-rational-slices-and-one-state-feedback"></a>

### Proposition 19.1.4. Contractive words, rational slices and one-state feedback

We establish two closure properties for the normalized level condition [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2). We also give an absolute oscillation estimate for one-state feedback without a lower bound on the denominator. The distinction between the two estimates matters for further composition.

<a id="part-contractive-words-rational-slices-and-one-setup-and-use-of-the-estimates"></a>

#### (i) Setup and use of the estimates

Use the polydisk, lower order parameters, partitions and trees of [Lemma 19.1.3(i)](#part-iterating-the-scalar-level-extension-by-the-assertion-and-a-recursive-class-of-parameters)–[Lemma 19.1.3(ii)](#part-iterating-the-scalar-level-extension-by-domains-disk-integration-and-choices). All lower order families used below have common bounds in that definition. For $\phi_t(u)=(u-t)/(1-\bar t u)$ a sufficient test for admitting a new nonconstant disk parameter $p$ of higher order is the following. For every $\epsilon>0$ and $t\in\mathbb D$, produce a tree with queries only on lower order parameters, such that

<a id="equation-contractive-words-rational-slices-and-one-state-setup-and-use-of-the-estimates"></a>

$$
\operatorname{osc}_{\text{leaf}}\phi_t(p)\le\epsilon .
\tag{19.1.24}
$$

 Here and below oscillation means the supremum of the norm of the difference for two points of the same leaf. The depth, overlap and constants in [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class) must be uniform in $t$ and the member of the family for fixed $\epsilon$. In [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) at radius $a$, use $\epsilon=a/4$. A leaf meeting $|\phi_t(p)|<a/2$ lies inside $|\phi_t(p)|<a$, and the other leaves have lower bound $a/2$. Constants in disk operations are evaluated separately whenever the operation is defined.

The weaker test with just $t=0$ at every accuracy is called the absolute estimate below. For a Hilbert-valued function this means the same oscillation statement for that function. A bounded number of tests can be made successively, concatenating trees. The partition input is [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives)–[(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) and [§29.10(i)](commuting-matrices.md#subsection-operator-products-and-pencils-successive-operator-factors), [(29.10.1)](commuting-matrices.md#equation-operator-products-and-pencils-successive-operator-factors). In particular, for a word

<a id="equation-contractive-words-rational-slices-and-one-state-setup-and-use-of-the-estimates-2"></a>

$$
W=T_s(q_s)\cdots T_1(q_1),\qquad \|T_i(\zeta)\|\le1,
\tag{19.1.25}
$$

 the $T_i$ act between Hilbert spaces and are holomorphic on each input vector. Each $q_i$ is a previously admitted parameter. Constant contractions can also occur. For a fixed unit ball input $v$, one obtains an absolute estimate for $Wv$, uniformly in the spaces and the operators at bounded length $s$. Partition the first disk for $T_1(\cdot)v$ at oscillation $\eta$, choose a representative output in each nonempty support, and continue with the next factor on that fixed vector. After $j$ factors the error is at most $j\eta$ by contractivity, hence the oscillation at most $2j\eta$. This procedure only uses [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) on one fixed input at a time. A bounded linear output multiplies the estimate by its norm.

The division conclusion throughout is [(19.1.19)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-3). For instance take a row $F=[g,J]$ with Euclidean bounds $\delta\le|F|\le1$, one arbitrary scalar $g$, and $J$ within a fixed uniform error $\epsilon_0<\delta/2$ of functions having the absolute estimate. Choose an oscillation strictly below $\delta-2\epsilon_0$ for the approximant, so $J$ itself has leaf oscillation below $\delta$. Then $FG=1$ with a uniform bounded holomorphic column. For parents in the bidisk algebra require the gap on the closed bidisk. Dilating the column and correcting the scalar pairing costs at most a factor two by [Lemma 19.1.3(i)](#part-iterating-the-scalar-level-extension-by-the-assertion-and-a-recursive-class-of-parameters). This application requires only the absolute estimate for $J$. Parameters admitted via [(19.1.24)](#equation-contractive-words-rational-slices-and-one-state-setup-and-use-of-the-estimates) may themselves be queried with arbitrary allowed partitions in subsequent steps.

<a id="part-contractive-words-rational-slices-and-one-scalar-coefficients-of-contractive-words"></a>

#### (ii) Scalar coefficients of contractive words

Suppose $p=u^*Wv$ in [(19.1.25)](#equation-contractive-words-rational-slices-and-one-state-setup-and-use-of-the-estimates-2), $\|u\|,\|v\|\le1$. Then [(19.1.24)](#equation-contractive-words-rational-slices-and-one-state-setup-and-use-of-the-estimates) holds with no dependence on dimensions. In fact

$$
\phi_t(p)=-t+\sum_{n\ge1}c_n p^n,\qquad
 c_n=(1-|t|^2)\bar t^{\,n-1},\qquad \sum_{n\ge1}|c_n|=1+|t|\le2 .
$$

 Use the operators $\widehat T_i=\bigoplus_{n\ge1}T_i^{\otimes n}$, the input $\widehat v=(|c_n|^{1/2}v^{\otimes n})_n$ and the output functional with blocks $\operatorname{sgn}(c_n)|c_n|^{1/2}(u^*)^{\otimes n}$, where $\operatorname{sgn}(c)=c/|c|$ for $c\ne0$ and zero at zero. The functional and input each have norm at most $\sqrt2$. This represents $\phi_t(p)+t$ by a word of the **same** length. The new operators are contractions, holomorphic on fixed vectors by first testing finite sums of elementary tensors and then approximating arbitrary vectors in norm, uniformly in the disk. [Proposition 19.1.4(i)](#part-contractive-words-rational-slices-and-one-setup-and-use-of-the-estimates) gives [(19.1.24)](#equation-contractive-words-rational-slices-and-one-state-setup-and-use-of-the-estimates). No bound for the powers or for $1/(1-|t|)$ enters.

This includes arbitrary absolutely convex sums of scalar words with a common list of queried parameters, by a direct sum over the words and the same square-root weighting of the endpoints. The list may be padded by identity factors. In particular the conclusion applies to scalar bilinear pairings of two holomorphic Hilbert ball maps on earlier parameters. For a general bounded word representation with product of norm bounds greater than one the tensor-power argument may charge an exponential factor. Mere boundedness of the represented scalar by one does not justify dropping that factor.

<a id="part-contractive-words-rational-slices-and-one-a-rational-degree-bound-in-one-variable"></a>

#### (iii) A rational degree bound in one variable

Let $P(x,y)$ be any scalar bidisk Schur function. Suppose that, for every fixed $x$, the disk function $P(x,\cdot)$ is rational of degree at most $e$, allowing cancellation and constants. There is no degree bound in $x$. Then for any two earlier parameters $q,r$

<a id="equation-contractive-words-rational-slices-and-one-state-a-rational-degree-bound-in-one"></a>

$$
p=P(q,r)
\tag{19.1.26}
$$

 satisfies [(19.1.24)](#equation-contractive-words-rational-slices-and-one-state-setup-and-use-of-the-estimates), uniformly for fixed $e$. A more general sufficient condition is the uniform coefficient bound

<a id="equation-contractive-words-rational-slices-and-one-state-a-rational-degree-bound-in-one-2"></a>

$$
\phi_t(P(x,y))=\sum_{k\ge0}a_{k,t}(x)y^k,\qquad
           \sup_{t,x}\sum_{k\ge0}|a_{k,t}(x)|\le L .
\tag{19.1.27}
$$

 A uniform bound on the trace norms in [(34.6.8)](operator-ideals-and-matrix-errors.md#equation-trace-class-slices-and-uniform-bidisk-division-a-hilbert-space-factorization-in-three) for **all normalized functions** $\phi_t(P)$ suffices as well. We detail the argument of [§29.10(iii)](commuting-matrices.md#subsection-operator-products-and-pencils-absolutely-summable-coefficients-in-each-slice), [(29.10.2)](commuting-matrices.md#equation-operator-products-and-pencils-absolutely-summable-coefficients-in-each-slice) to include bounded holomorphic data directly.

For a fixed $t,x$, write $a_k=a_{k,t}(x)$. In the rational case, if $P(x,\cdot)=A/B$ is reduced with $B(0)\ne0$, then

$$
\phi_t(P(x,\cdot))=(A-tB)/(B-\bar t A).
$$

 The denominator at zero is nonzero and degrees are still at most $e$. As in [(34.6.11)](operator-ideals-and-matrix-errors.md#equation-trace-class-slices-and-uniform-bidisk-division-rational-slices-and-torus-norm), $H=(a_{i+j+1})_{0\le i,j<N}$ has rank at most $e$ by the coefficient recurrence expressing every column $j\ge e$ in terms of the preceding $e$. Its norm is at most one by compression of multiplication from the modes $-1-j$ to the modes $i$ of the circle. Equivalently use radial dilations and take a finite matrix limit. Thus $\|H\|_{S_1}\le e$. For the trace norm hypothesis use its bound $E$ instead of $e$.

Take $D_{ij}=\operatorname{sgn}(a_{i+j+1})/(i+j+1)$ when $i+j+1\le N$, zero otherwise. With weights $(j+1)^{-1/2}$, the portions $j\le i$ and $j>i$ of the absolute weighted row sum are each bounded by $2(i+1)^{-1/2}$, by summing $(j+1)^{-1/2}/(i+1)$ and $(j+1)^{-3/2}$, respectively. Symmetry and the Schur test give $\|D\|\le4$. Consequently

$$
\sum_{k=1}^N |a_k|=\operatorname{tr}(HD^*)\le4\|H\|_{S_1}.
$$

 Letting $N$ increase gives [(19.1.27)](#equation-contractive-words-rational-slices-and-one-state-a-rational-degree-bound-in-one-2) with $L=1+4e$ or $1+4E$.

To use [(19.1.27)](#equation-contractive-words-rational-slices-and-one-state-a-rational-degree-bound-in-one-2), fix $t$, omit it in the indices and factor the analytic coefficient functions as

<a id="equation-contractive-words-rational-slices-and-one-state-a-rational-degree-bound-in-one-3"></a>

$$
a_k=b_k d_k,\qquad
       \sup_x\sum_k |b_k(x)|^2,\quad
       \sup_x\sum_k |d_k(x)|^2 \ \le L .
\tag{19.1.28}
$$

 For completeness choose radii $r_j\uparrow1$ missing the moduli of all zeros of the countably many nonzero functions $a_k$. For each such $k$ remove the finite Blaschke product of the zeros of $a_k(r_j x)$ on the open disk, with multiplicities. The resulting quotient is holomorphic and zero-free on a neighborhood of the closed disk and has a holomorphic square root there, shrinking to a slightly enlarged disk if needed. Use that square root for one factor and multiply it by the Blaschke product for the other. Use zero factors for identically zero coefficients. On the unit circle the squared modulus of each factor is $|a_k(r_j x)|$. For each finite partial sum the bounds in [(19.1.28)](#equation-contractive-words-rational-slices-and-one-state-a-rational-degree-bound-in-one-3) follow on the disk by subharmonicity. A diagonal Montel subsequence gives the desired analytic factors of all $a_k$, retaining the bounds first on all finite partial sums and then on the full sums. The vectors are Hilbert holomorphic by the local norm bounds and finite-coordinate testing.

Now $\phi_t(P(q,r))$ equals the product of the row $(d_k(q))_k$, the diagonal operator with entries $r^k$, and the column $(b_k(q))_k$, using bilinear pairing. This is a word of length three with endpoint norms at most $\sqrt L$ each. The diagonal is holomorphic on each fixed vector by truncation. Apply the absolute estimate of [Proposition 19.1.4(i)](#part-contractive-words-rational-slices-and-one-setup-and-use-of-the-estimates) **after** the normalization. This proves [(19.1.24)](#equation-contractive-words-rational-slices-and-one-state-setup-and-use-of-the-estimates) without tensoring factors of norm greater than one.

Two examples are useful.

- For the stable polynomial reflections $\widetilde Q/Q$ of [(9.5.24)](curves-graphs-and-singular-inner-functions.md#equation-uniform-inversion-on-levels-of-stable-reflections), the torus modulus is one and the denominator is zero-free on the closed bidisk. The maximum principle gives contractivity and the second degree bound $e$ suffices in [(19.1.26)](#equation-contractive-words-rational-slices-and-one-state-a-rational-degree-bound-in-one), allowing the first degree to vary. This conclusion concerns admissible parameters for [Lemma 19.1.3](#lemma-iterating-the-scalar-level-extension-by-removing-lower-order-parameters). It does not assert an unrestricted auxiliary identity [(9.5.24)](curves-graphs-and-singular-inner-functions.md#equation-uniform-inversion-on-levels-of-stable-reflections) for a separate arbitrary parent of many entries when the first degree grows.

- Let $\left(\begin{smallmatrix}D(x)&C(x)\\ B(x)&A(x)\end{smallmatrix}\right)$ be an arbitrary holomorphic disk contraction on $\mathbb C\oplus\mathbb C^e$. The transfer

  $$
  P(x,y)=D(x)+yC(x)(I-yA(x))^{-1}B(x)
  $$

   is admissible in [(19.1.26)](#equation-contractive-words-rational-slices-and-one-state-a-rational-degree-bound-in-one). Indeed the inverse exists for $|y|<1$, and with $s=(I-yA)^{-1}B$, the contraction sends $(1,ys)$ to $(P,s)$, giving $|P|\le1$. The determinant and adjugate formulas give numerator and denominator degrees at most $e$ in $y$. The case $e=0$ uses $D$ alone. No bound on the matrix derivatives, pole distances or radii of earlier parameters is needed.

<a id="part-contractive-words-rational-slices-and-one-a-single-feedback-state-in-a-contractive-word"></a>

#### (iv) A single feedback state in a contractive word

Here the entire colligation can depend on several earlier parameters. Use [(19.1.25)](#equation-contractive-words-rational-slices-and-one-state-setup-and-use-of-the-estimates-2) between Hilbert spaces with one extra scalar coordinate on each side, and write

<a id="equation-contractive-words-rational-slices-and-one-state-a-single-feedback-state-in-a"></a>

$$
W=\begin{pmatrix}A&b\\ c&d\end{pmatrix}:
        \mathcal H\oplus\mathbb C\longrightarrow
        \mathcal K\oplus\mathbb C,\qquad
        U=A+b(1-d)^{-1}c .
\tag{19.1.29}
$$

 For $d\equiv1$ set $U=A$, since both off-diagonal blocks vanish. If $|d|=1$ anywhere in the polydisk, the scalar maximum principle and contractivity likewise give $U=A$. In all other cases $U$ is a holomorphic contraction on fixed inputs, because $W(v,s)=(Uv,s)$ for $s=cv/(1-d)$.

**Absolute estimate.** For each fixed $\|v\|\le1$, the functions $Uv$ have the absolute estimate of [Proposition 19.1.4(i)](#part-contractive-words-rational-slices-and-one-setup-and-use-of-the-estimates), uniformly in $v$, the Hilbert spaces and the word at each bounded length. The queries use the original parameters and, if nonconstant, the scalar word coefficient $d$ admitted by [Proposition 19.1.4(ii)](#part-contractive-words-rational-slices-and-one-scalar-coefficients-of-contractive-words). There is no uniform lower bound required for $|1-d|$.

First partition the $d$-disk into cells with a label $h=2^{-k}$, $k\ge-1$, satisfying on each support

<a id="equation-contractive-words-rational-slices-and-one-state-a-single-feedback-state-in-a-2"></a>

$$
h/2\le |1-d|\le2h,\qquad
                    \operatorname{diam}(\text{support})\le\eta h,
\tag{19.1.30}
$$

 where $0<\eta<1$ will be chosen. To construct the partition take nonnegative smooth dilates of a bump in $(1/2,2)$ positive on $[2/3,3/2]$, applied to $|1-d|/h$, normalizing by their sum. These intervals cover $0<|1-d|<2$ with a uniform positive lower bound on the normalizing sum. At scale $h$ multiply by a planar grid partition of diameter at most $\eta h$ with derivative sum at most $C/(\eta h)$, obtained by rescaling smooth normalized translates of a fixed square bump. Restrict to the disk. The partition is locally finite with bounded overlap and derivative sum at most $C_\eta/|1-d|$. This density satisfies [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class). In fact $1-|d|\le|1-d|$, and any box above an arc of normalized length $l$ has area at most $2\pi l^2$. Integrate $1/|1-d|$ on its portion in $|1-d|<l$ by polar coordinates about 1, and use $1/l$ on the rest. The sum is at most $4\pi l$. For constant $d$ in the disk choose one label and omit the query.

On each branch take $n=\max(1,\lfloor1/(4h)\rfloor)$. Two further word outputs on fixed vectors, followed by constant contractions, are

<a id="equation-contractive-words-rational-slices-and-one-state-a-single-feedback-state-in-a-3"></a>

$$
B_n=\sqrt n\, d^{\,n-1} b,\qquad
          C_n=\sqrt n\, d^{\,n-1} cv .
\tag{19.1.31}
$$

 For $B_n$ use the tensor power $W^{\otimes n}$ on the tensor power of the last unit input. In $(\mathcal K\oplus\mathbb C)^{\otimes n}$, project onto the orthogonal sum of the $n$ subspaces with exactly one $\mathcal K$ slot and scalar slots elsewhere. Identify this sum with $\mathcal K^n$, then sum the entries divided by $\sqrt n$, a contraction. The result is $B_n$. For $C_n$ take the input which sums the $n$ tensors with $(v,0)$ in one slot and the last unit vector in all other slots, divided by $\sqrt n$. Orthogonality gives norm at most one. Apply $W^{\otimes n}$ and take the all-scalar output. This gives $C_n$. In both cases each original factor is simply replaced by its tensor power, preserving length and contractivity. In particular both outputs have norm at most one.

With $d^0=1$ put

<a id="equation-contractive-words-rational-slices-and-one-state-a-single-feedback-state-in-a-4"></a>

$$
D_n(d)=n(1-d)d^{2n-2},\qquad
                 Uv=Av+B_n C_n/D_n(d).
\tag{19.1.32}
$$

 On [(19.1.30)](#equation-contractive-words-rational-slices-and-one-state-a-single-feedback-state-in-a-2), $1/8\le nh\le2$. If $n>1$, then $h\le1/8$, $|d|\ge1-2h$, and $\log(1-2h)\ge-4h$. Hence $|d|^{2n-2}\ge e^{-2}$ by $nh\le1/4$ in this case. The bound holds trivially when $n=1$. Thus $|D_n|\ge\kappa=e^{-2}/16$. Along a segment joining any two values in a cell, $|d|\le1$ and $|1-d|\le2h$ still hold, so

$$
|D_n'(d)|\le n+4n(n-1)h\le 9n .
$$

 For $n=1$ this uses the derivative of $1-d$ directly. The oscillation of $D_n$ is at most $18\eta$, and that of its reciprocal at most $18\eta/\kappa^2$, by using the endpoint lower bounds only.

Apply [Proposition 19.1.4(i)](#part-contractive-words-rational-slices-and-one-setup-and-use-of-the-estimates) to $Av,B_n,C_n$ at oscillation $\eta$ each. By [(19.1.32)](#equation-contractive-words-rational-slices-and-one-state-a-single-feedback-state-in-a-4) the total oscillation is at most

$$
\eta(1+2/\kappa+18/\kappa^2).
$$

 Choose $\eta$ accordingly. Only the tensor exponent depends on the dyadic label. The constants of the queried partitions and the tree depths at this accuracy remain uniform. This proves the absolute estimate.

**Consequences.** A bounded number of factors of type [(19.1.29)](#equation-contractive-words-rational-slices-and-one-state-a-single-feedback-state-in-a), interspersed with the original disk contractions, can now be applied successively to a fixed input for the absolute estimate. At each stage freeze the new output on that branch for the previously chosen fixed input. The preceding error is propagated with factor at most one by contractivity. Hence bounded sums of bounded linear images of such outputs are admissible approximants to $J$ in [Proposition 19.1.4(i)](#part-contractive-words-rational-slices-and-one-setup-and-use-of-the-estimates), with uniform bounds on the lengths, counts and norms.

If $p=u^*Uv$, $\|u\|,\|v\|\le1$, is uniformly bounded in modulus by a fixed $\rho<1$, then [(19.1.24)](#equation-contractive-words-rational-slices-and-one-state-setup-and-use-of-the-estimates) follows as well. Indeed $|\phi_t'(s)|\le(1-\rho)^{-2}$ for $|s|\le\rho$. In particular one can admit all $\lambda u^*Uv$ with $|\lambda|\le\rho$ as new parameters when nonconstant. The same strict range observation applies to any scalar family with the absolute estimate.

<a id="part-contractive-words-rational-slices-and-one-checks-and-the-unproved-step"></a>

#### (v) Checks and the unproved step

The tensor normalization in [(19.1.31)](#equation-contractive-words-rational-slices-and-one-state-a-single-feedback-state-in-a-3) uses exactly one nonscalar input or output slot. A bound by $1/\sqrt n$ on each original off-diagonal term alone gives no small feedback error. For example take a constant unitary

$$
W=\begin{pmatrix}-r&\sqrt{1-r^2}\\ \sqrt{1-r^2}&r\end{pmatrix},
      \qquad 0<r<1 .
$$

 Then $U=1$, although $A=-r$ and both off-diagonal entries tend to zero. Cutting off the feedback at any fixed number $M$ of geometric terms loses $(1+r)r^M$ as $r\uparrow1$. Thus a uniform truncation argument for this class already fails on constants.

[Proposition 19.1.4(iv)](#part-contractive-words-rational-slices-and-one-a-single-feedback-state-in-a-contractive-word) leaves open [(19.1.24)](#equation-contractive-words-rational-slices-and-one-state-setup-and-use-of-the-estimates) for the unrestricted scalar output of [(19.1.29)](#equation-contractive-words-rational-slices-and-one-state-a-single-feedback-state-in-a) when $t$ may approach the boundary. Absolute accuracy alone would have to resolve differences of order $1-|t|$ near $t$. For example $s=t$ and $s'=t-(1-t)$ with $t$ real tending to 1 have vanishing difference while $|\phi_t(s')|\to1/3$. The missing uniformity is independent of removing the singular denominator at 1 in [(19.1.32)](#equation-contractive-words-rational-slices-and-one-state-a-single-feedback-state-in-a-4). One further test is to form the normalized scalar transfer by attaching $\phi_t$ at the output, and estimate absolute oscillation for the resulting two-state feedback with constants independent of the state contraction. No such general estimate, unrestricted approximation theorem or strict endpoint conclusion is asserted here.

<a id="proposition-what-finite-orders-of-disk-observations-cannot-separate"></a>

### Proposition 19.1.5. What finite orders of disk observations cannot separate

This gives a negative answer to the fixed-complexity separation test in [Lemma 19.1.3(vii)](#part-iterating-the-scalar-level-extension-by-where-this-stops), even allowing the full recursive definition there, arbitrary branching, and arbitrary admissible disk partitions. We use the diagonal example of [§6.6(i)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-a-test-in-the-direction-across-the-diagonal), [(6.6.2)](structured-data-and-the-singular-reduction.md#equation-iteration-and-the-obstruction-to-density-a-test-in-the-direction-across-2). Its finite sums yield rows with a uniform explicit inverse. We do not rule out the local holomorphic solution hypothesis in [(19.1.19)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-3).

<a id="part-what-finite-orders-of-disk-observations-stability-of-a-leaf-along-the-diagonal"></a>

#### (i) Stability of a leaf along the diagonal

Use [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class)–[(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2), with common bounds on orders, depths and the recursive families, as well as the partition constants $B,K$. On the bidisk define compact product disks

$$
D_R(u)=\{(z,w):\max(|\phi_u(z)|,|\phi_u(w)|)\le R\},
                  \qquad 0<R<1,\quad u\in\mathbb D .
$$

 For any sequence of such trees there is a subsequence with the following property. For almost every $\xi\in\mathbb T$, for every fixed $r$ sufficiently close to 1 (depending on $\xi,R$), all sufficiently late trees of the subsequence (depending on $\xi,R,r$) have a single leaf containing the entire $D_R(r\xi)$. In fact one can require

<a id="equation-what-finite-orders-of-disk-observations-cannot-stability-of-a-leaf-along-the"></a>

$$
\theta_\lambda(p)\ge 1/(2B)
       \quad\text{on }D_R(r\xi)\text{ at each node on the path}.
\tag{19.1.33}
$$

 The leaf may depend on $r,\xi$ and the tree. The subsequence will work simultaneously for all fixed $R<1$. The order of the limits matters. A single tree at a chosen index can resolve a prescribed thin annulus into many small boxes.

<a id="part-what-finite-orders-of-disk-observations-limits-of-disk-partitions"></a>

#### (ii) Limits of disk partitions

At each node postcompose its parameter $p$ by $\phi_{p(0,0)}$ and precompose the partition by the inverse automorphism. The new parameter is zero at $(0,0)$. Positive-order parameters retain [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) with the original bounds since output automorphisms preserve pseudohyperbolic distances, and the coordinate parameters are unchanged. For an automorphism $\alpha$ the new density $|\alpha'|\sigma\circ\alpha$ satisfies [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class) with an absolute multiple of the old constant. Indeed for a positive measure $\mu$ on the disk the box condition is comparable to

$$
\sup_{b\in\mathbb D}\int|\phi_b'(v)|\,d\mu(v)<\infty .
$$

 The kernel is bounded below by $c/|I|$ on a box by taking $b$ below its midpoint at depth $|I|$. In the other direction sum over rings $|1-\bar b v|\asymp 2^j(1-|b|)$, each contained in a box of comparable length or the full disk. This integral condition is invariant under the indicated change of area density by the chain rule. The pointwise bound follows from $(1-|s|^2)|\alpha'(s)|=1-|\alpha(s)|^2$.

Write $\Theta$ for the vector of labels of a disk partition, in $\ell^1$. For a sequence of partitions reindex labels in order of first positive value on a fixed countable dense sequence of points, ordering ties arbitrarily and padding by zero. At the first $k$ points only the first $Bk$ labels can be nonzero. Local equicontinuity in $\ell^1$ follows from the derivative bound of [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class). Thus a subsequence converges uniformly on compact sets in $\ell^1$ by diagonal extraction and finite nets. Write $\Theta=(\theta_s)_{s\ge1}$ now for a limit, which is locally Lipschitz, nonnegative, has sum one and at most $B$ positive entries at each point. In addition to the local Lipschitz bound with size $C K/(1-|v|)$, it satisfies

<a id="equation-what-finite-orders-of-disk-observations-cannot-limits-of-disk-partitions"></a>

$$
\sum_s \int_{\mathbb T}\sup_{0\le r<1}\theta_s(r\zeta)\,dm(\zeta)
                      \le 1+C K .
\tag{19.1.34}
$$

 For each approximant integrate the radial derivative from zero. Radii below $1/2$ use the pointwise bound and radii above use the total area integral. Pass to the limit on finite label sets and compact radial intervals, then increase both.

For each fixed $0<R<1,\ \epsilon>0$ mark points $v$ at which the oscillation of $\Theta$ on the closed pseudohyperbolic disk of radius $R$ about $v$ exceeds $\epsilon$, using the $\ell^1$ distance. Cover the disk by dyadic Whitney boxes, angular length $h=2^{-j}$ and depth between $h/2$ and $h$. Mark a box if it contains a marked point. Then

<a id="equation-what-finite-orders-of-disk-observations-cannot-limits-of-disk-partitions-2"></a>

$$
\sum_{\text{marked boxes}} h<\infty.
\tag{19.1.35}
$$

 Indeed the testing disk in a box lies within Euclidean distance $C_R h$ of the box and at boundary distance between $c_R h$ and $C_R h$. The segment between any two points in that disk has the same bounds up to fixed constants by convexity of the disk. For each marked box choose two witnesses. On every finite selection of such boxes sufficiently late approximants have difference at least $\epsilon/2$ at each pair. Their local Lipschitz bound preserves at least $\epsilon/4$ along parallel translates of the segment by perpendicular distances at most $c(R,\epsilon,K)h$. Integrating their derivative sum on that strip costs at least $c' h$. The enlarged boxes have bounded overlap by depth and angular distance. The common bound on the area integral gives [(19.1.35)](#equation-what-finite-orders-of-disk-observations-cannot-limits-of-disk-partitions-2) on all finite selections, hence in the limit.

<a id="part-what-finite-orders-of-disk-observations-following-an-analytic-disk"></a>

#### (iii) Following an analytic disk

Let $u:\mathbb D\to\mathbb D$ be holomorphic, $u(0)=0$. For almost every $\xi$, the following hold for the limit partition.

1. Only finitely many indices $s$ have $\theta_s(u(r\xi))\ge1/B$ at any $0\le r<1$.

2. Along radii for which $|u(r\xi)|\to1$, the oscillation in [(19.1.35)](#equation-what-finite-orders-of-disk-observations-cannot-limits-of-disk-partitions-2) tends to zero for every fixed $R<1$.

Here is a common proof that includes tangential approaches. For open boundary sets $A_i$ of summable lengths let $P[A_i]$ be their harmonic measures in the disk. The set of $\xi$ for which $\sup_r P[A_i](u(r\xi))>c$ has measure at most $C m(A_i)/c$. In fact the composed function is positive harmonic of mass $m(A_i)$ at zero. This weak estimate follows by the Poisson formula on circles of radius $s<1$, on which the density has that same integral. On $r<s$ the kernels are bounded by a constant times the centered maximal averaging operator by summing on doubled arcs. The latter has the weak bound by selecting disjoint arcs in a finite cover in decreasing order of length, whose triples cover the original centers. Let $s\uparrow1$. Thus for almost every $\xi$ only finitely many of the events occur.

For the first claim take $A_s=\{\zeta:\sup_r\theta_s(r\zeta)>1/(2B)\}$, summable by [(19.1.34)](#equation-what-finite-orders-of-disk-observations-cannot-limits-of-disk-partitions). If $\theta_s(v)\ge1/B$, the set $A_s$ contains an arc of length $c(B,K)(1-|v|)$ about its angle by the Lipschitz estimate, giving $P[A_s](v)\ge c'(B,K)>0$. At zero the entire circle works. For the second claim take one arc per marked box, a fixed enlargement of its base, so that harmonic measure is bounded below throughout the box. Apply [(19.1.35)](#equation-what-finite-orders-of-disk-observations-cannot-limits-of-disk-partitions-2) and the same estimate. Take a countable sequence $R\uparrow1,\epsilon\downarrow0$ to obtain the simultaneous conclusions.

<a id="part-what-finite-orders-of-disk-observations-induction-on-the-order"></a>

#### (iv) Induction on the order

We prove [(19.1.33)](#equation-what-finite-orders-of-disk-observations-cannot-stability-of-a-leaf-along-the) by induction on the highest order allowed for queried parameters. At a single node in a sequence, normalize as in [Proposition 19.1.5(ii)](#part-what-finite-orders-of-disk-observations-limits-of-disk-partitions) and pass to locally uniform limits of the parameter and the partition, denoted $P$ and $\Theta$. Indeed Montel gives a limit $P$ taking values in the open disk since $P(0,0)=0$. At order zero $P$ is a coordinate along a subsequence and its absolute oscillation on $D_R(r\xi)$ tends to zero.

For a positive-order sequence suppose [(19.1.33)](#equation-what-finite-orders-of-disk-observations-cannot-stability-of-a-leaf-along-the) proved for all trees with strictly smaller orders. Then

<a id="equation-what-finite-orders-of-disk-observations-cannot-induction-on-the-order"></a>

$$
\operatorname{osc}_{D_R(r\xi)} P\longrightarrow0
                  \quad(r\uparrow1)\quad\text{for a.e. }\xi.
\tag{19.1.36}
$$

 To verify this, for each rational complex $t$ in the open disk and each $a=1/k,\ k\ge2$, take the lower trees in [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) for the normalized sequence. Extract a diagonal subsequence for the countably many uses of [(19.1.33)](#equation-what-finite-orders-of-disk-observations-cannot-stability-of-a-leaf-along-the). For almost every angle and each such test, sufficiently near the boundary each **fixed** product disk in the assertion lies in one leaf for all sufficiently late members of this subsequence. For the limit function $P$, on each such disk either $|\phi_t(P)|\le a$ throughout or $|\phi_t(P)|\ge c(a)$ throughout. This follows by passing to an infinite sublist with one of the alternatives, for that fixed disk.

If [(19.1.36)](#equation-what-finite-orders-of-disk-observations-cannot-induction-on-the-order) fails, take radii tending to one witnessing failure and with $P(r\xi,r\xi)\to y$ in the closed disk. By Schwarz applied on a disk through the center and any given point,

<a id="equation-what-finite-orders-of-disk-observations-cannot-induction-on-the-order-2"></a>

$$
P(D_R(r\xi))\subset
        \{v:|\phi_{P(r\xi,r\xi)}(v)|\le R\}.
\tag{19.1.37}
$$

 Such a source disk is obtained after coordinate automorphisms by linear scaling. Thus $|y|=1$ is impossible. For interior $y$, take $a$ small and then rational $t$ with $|\phi_t(y)|<c(a)/2$. Only the first alternative can hold for the selected radii eventually. It gives diameter at most $4a$ since $|v-t|\le2|\phi_t(v)|$, again a contradiction. This proves [(19.1.36)](#equation-what-finite-orders-of-disk-observations-cannot-induction-on-the-order).

Apply [Proposition 19.1.5(iii)](#part-what-finite-orders-of-disk-observations-following-an-analytic-disk) with $u(\lambda)=P(\lambda,\lambda)$. Equations [(19.1.36)](#equation-what-finite-orders-of-disk-observations-cannot-induction-on-the-order)–[(19.1.37)](#equation-what-finite-orders-of-disk-observations-cannot-induction-on-the-order-2) imply that the oscillation of $\Theta(P)$ on $D_R(r\xi)$ tends to zero. Indeed use [(19.1.36)](#equation-what-finite-orders-of-disk-observations-cannot-induction-on-the-order) and uniform continuity on compact subsets when the center stays in a compact disk, and use [(19.1.37)](#equation-what-finite-orders-of-disk-observations-cannot-induction-on-the-order-2) and the second assertion of [Proposition 19.1.5(iii)](#part-what-finite-orders-of-disk-observations-following-an-analytic-disk) when its modulus tends to one. These cases exhaust subsequences by compactness. Moreover by the first assertion only finitely many labels are needed to choose a value at least $1/B$ at the successive centers.

For a tree, relabel at the first node and pass to subsequences for all its countably many child sequences, then do this at every successive depth. Missing nodes are padded by constant partitions on a coordinate. We may always diagonalize because there are only countably many finite label paths, and [(19.1.36)](#equation-what-finite-orders-of-disk-observations-cannot-induction-on-the-order) for any one limit is a statement about that limit. Work outside the union of all the null sets in [Proposition 19.1.5(iii)](#part-what-finite-orders-of-disk-observations-following-an-analytic-disk)–[Proposition 19.1.5(iv)](#part-what-finite-orders-of-disk-observations-induction-on-the-order). At the root, a label of size at least $1/B$ at the center for the limit has size at least $3/(4B)$ on the entire product disk for all sufficiently large $r$. Only finitely many children can be chosen in this way. Apply the same reasoning to that finite set, raising the radius threshold if necessary. At fixed depth this takes finitely many steps, even though there is no uniform bound on the number of retained children as $\xi$ varies. For each fixed $r$ above the resulting threshold the product disk is compact. The original composed labels on the selected path converge uniformly there, proving [(19.1.33)](#equation-what-finite-orders-of-disk-observations-cannot-stability-of-a-leaf-along-the). The proof starts at order zero by the coordinate case of [(19.1.36)](#equation-what-finite-orders-of-disk-observations-cannot-induction-on-the-order) and thus closes the induction. Countably many $R$'s tending to one suffice.

<a id="part-what-finite-orders-of-disk-observations-an-explicit-row-and-the-obstruction"></a>

#### (v) An explicit row and the obstruction

Write $N_j=64^j$ and use the polynomials

<a id="equation-what-finite-orders-of-disk-observations-cannot-an-explicit-row-and-the-obstruction"></a>

$$
f_n(z,w)=\frac16\sum_{j=1}^n
       \frac{(z^{N_j}-w^{N_j})^2}{N_j(z-w)} .
\tag{19.1.38}
$$

 As in [§6.6(i)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-a-test-in-the-direction-across-the-diagonal), for $s=|z-w|>0$ the terms before division by six are bounded by $\min(N_js,4/(N_js))$, whose sum is at most $5\cdot64/63$. Thus $|f_n|\le1$ on the closed bidisk and $f_n(u,u)=0$. For $j\le n,\ N=N_j,\ u=(1-1/N)\xi$, we have

<a id="equation-what-finite-orders-of-disk-observations-cannot-an-explicit-row-and-the-obstruction-2"></a>

$$
|\partial_1 f_n(u,u)|\ge N/60 .
\tag{19.1.39}
$$

 Indeed $6\partial_1 f_n(u,u)=\sum_{k\le n}N_k u^{2N_k-2}$. The $j$-th term has modulus at least $Ne^{-2}$ by $\log(1-1/N)\ge-1/(N-1)$. Earlier terms sum in modulus to at most $N/63$ and later ones to at most $N\sum_{l\ge1}64^l\exp(-2\cdot64^l+2/N)<N/1000$. The bound is uniform in the angle and final index.

Let $\rho=10^{-3},\ b=\rho/200$. The disk function $\tau\mapsto f_n(u+\tau/N,u)$ has derivative at zero of modulus at least $1/60$, constant coefficient zero and all other coefficients of modulus at most one. On $|\tau|=\rho$, the tail after the linear term has modulus at most $\rho^2/(1-\rho)<\rho/60-b$. By Rouché every value of modulus at most $b$ occurs inside that circle. These input points are in $D_{1/2}(u)$ by the formula for $\phi_u$. Consequently

<a id="equation-what-finite-orders-of-disk-observations-cannot-an-explicit-row-and-the-obstruction-3"></a>

$$
\{|v|\le b\}\subset f_n(D_{1/2}(u))
                      \qquad(j\le n).
\tag{19.1.40}
$$

Now take

<a id="equation-what-finite-orders-of-disk-observations-cannot-an-explicit-row-and-the-obstruction-4"></a>

$$
F_n=\tfrac13(f_n, f_n^2-b^2),\qquad
       G_n=\frac3{b^2}(f_n,-1)^t .
\tag{19.1.41}
$$

 The Euclidean norm of $F_n$ lies between $\delta=b^2/6$ and one on the **closed bidisk**, by considering $|f_n|\ge b^2/2$ and its complement. Also $F_n G_n=1,\ \|G_n\|_\infty\le3\sqrt2/b^2$.

For any proposed family of trees with common bounds as in [Proposition 19.1.5(i)](#part-what-finite-orders-of-disk-observations-stability-of-a-leaf-along-the-diagonal), for all sufficiently large $n$ every tree in the family has a leaf on which

<a id="equation-what-finite-orders-of-disk-observations-cannot-an-explicit-row-and-the-obstruction-5"></a>

$$
\text{for every unit }v\in\mathbb C^2,\qquad
                   F_n(x)v=0\text{ for some }x\text{ in the leaf}.
\tag{19.1.42}
$$

 Otherwise take a sequence of violating trees with $n\to\infty$. Apply [(19.1.33)](#equation-what-finite-orders-of-disk-observations-cannot-stability-of-a-leaf-along-the) with $R=1/2$, choose a good angle, then a **fixed** $j$ large enough to meet the radial threshold at $r=1-1/N_j$. Eventually $n\ge j$ and the leaf in [(19.1.33)](#equation-what-finite-orders-of-disk-observations-cannot-stability-of-a-leaf-along-the) contains the product disk in [(19.1.40)](#equation-what-finite-orders-of-disk-observations-cannot-an-explicit-row-and-the-obstruction-3). For any $v$, the polynomial $v_1 y+v_2(y^2-b^2)$ has a zero in $|y|\le b$, since for $v_2\ne0$ the product of the roots is $-b^2$, and otherwise zero itself is a root. This proves [(19.1.42)](#equation-what-finite-orders-of-disk-observations-cannot-an-explicit-row-and-the-obstruction-5). The same proof works when requiring labels on the obstructing disk to exceed $1/(4B)$.

In particular one cannot prove [(19.1.19)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-3) for general rows by choosing a single constant direction for the reciprocal separately on each leaf at any fixed complexity. This also excludes the sufficient small oscillation condition for the other entry after a constant unitary change, since that condition would yield such a direction. The functions $f_n$ alone cannot satisfy [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) uniformly at any fixed order. For the target $t=0,\ a=b/2$, the leaf containing [(19.1.40)](#equation-what-finite-orders-of-disk-observations-cannot-an-explicit-row-and-the-obstruction-3) violates both alternatives, irrespective of the positive lower constant.

<a id="part-what-finite-orders-of-disk-observations-remaining-possibilities"></a>

#### (vi) Remaining possibilities

The above proof takes limits only on compact subsets before going toward the boundary. It gives no rate as a function of the depths. It does not control a holomorphic column that can vary across the retained disk. Indeed [(19.1.41)](#equation-what-finite-orders-of-disk-observations-cannot-an-explicit-row-and-the-obstruction-4) already supplies one. In the example the nonconstant variation is carried by a sum with bounded pointwise sums of $p$-th powers, $0<p<1$, as in [§6.6(iii)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-a-way-around-the-approximation-obstruction), [(6.6.4)](structured-data-and-the-singular-reduction.md#equation-iteration-and-the-obstruction-to-density-a-way-around-the-approximation-obstruction). Such sums allow a different selection argument. One can ask whether arbitrary normalized Schur entries admit a decomposition into a finite-order part and terms of that summability type, or whether one can force persistent variation even after those terms are selected. Neither an obstruction to uniform division nor a proof of the unrestricted estimate follows here.

<a id="lemma-radial-variation-separates-the-first-two-orders-of-disk-parameters"></a>

### Lemma 19.1.6. Radial variation separates the first two orders of disk parameters

We use the order of a **family** of parameters in [Lemma 19.1.3(i)](#part-iterating-the-scalar-level-extension-by-the-assertion-and-a-recursive-class-of-parameters), [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class)–[(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) and the Hilbert ball partition lemma [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives)–[(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2). The radial test is related to [Proposition 35.2.7(ii)](singular-counts-and-inverse-moments.md#part-radial-jumps-of-products-and-a-functions-and-sampling)–[Proposition 35.2.7(v)](singular-counts-and-inverse-moments.md#part-radial-jumps-of-products-and-a-products-with-changing-inputs). Here the quantities whose variation we bound are weights on the leaves of an adaptive tree.

<a id="part-radial-variation-separates-the-first-two-statement"></a>

#### (i) Statement

Write $r_j=1-2^{-j}$ for integers $j\ge1$, and fix $M=6$. For $N\ge1$ let

<a id="equation-radial-variation-separates-the-first-two-orders-statement"></a>

$$
a_l=r_{2lM}^2,\qquad B_N(s)=\prod_{l=1}^N\frac{a_l-s}{1-a_l s},
 \qquad p_N(z,w)=B_N(zw).
\tag{19.1.43}
$$

 These are nonconstant disk parameters in the bidisk algebra. The family $(p_N)$ has order two in [Lemma 19.1.3](#lemma-iterating-the-scalar-level-extension-by-removing-lower-order-parameters) and fails the uniform order-one condition. In fact the failure already occurs at the single level $t=0$ and radius $a=1/2$. In the open bidisk the infinite product gives a single parameter of order two that fails order one.

More precisely, let each internal node of a tree query either $z$ or $w$ with a countable, locally finite, smooth nonnegative partition of unity $(\theta_\lambda)$ on the disk. The choice of coordinate and partition may depend on all preceding labels. Suppose the depth is at most $D$, each partition has overlap of supports at most $B$, and at each node

<a id="equation-radial-variation-separates-the-first-two-orders-statement-2"></a>

$$
\sum_\lambda|\nabla\theta_\lambda(s)|\le\sigma(s),\qquad
 (1-|s|)\sigma(s)\le K,\qquad
 \int_{S(I)}\sigma\,dA\le K|I|.
\tag{19.1.44}
$$

 Here $B,K\ge1$, the density may vary with the node, $dA$ is ordinary area, and $S(I)$ lies above the arc $I$ of normalized length $|I|$, to depth $|I|$. A leaf consists of the points satisfying all the strict positivity conditions along its path. If no leaf meets both $\{p_N=0\}$ and $\{|p_N|\ge1/2\}$, then

<a id="equation-radial-variation-separates-the-first-two-orders-statement-3"></a>

$$
4N\le C(D,B,K).
\tag{19.1.45}
$$

 This necessary separation holds for every tree satisfying [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) at the specified level and radius, even if its positive lower bound in the second alternative depends on $N$. It is also necessary if the oscillation of $p_N$ on each leaf is less than $1/2$.

<a id="part-radial-variation-separates-the-first-two-radial-variation-of-one-partition"></a>

#### (ii) Radial variation of one partition

Pad shorter paths to depth $D$ with singleton partitions of weight one. With $x\in\mathbb R/\mathbb Z$ use the points

$$
X_j(x)=(r_j e^{2\pi i x},r_j e^{-2\pi i x}).
$$

 For an internal node $n$, evaluate its partition at the coordinate of $X_j(x)$ that the node queries, writing the values as $\theta_{n,\lambda,j}(x)$. These functions are defined for all $x,j$, even outside the prefix leading to $n$. Put

$$
A_{n,j}(x)=\sum_\lambda
                  |\theta_{n,\lambda,j+1}(x)-\theta_{n,\lambda,j}(x)|.
$$

 Nonnegativity and the partition identity give $A_{n,j}\le2$. For every dyadic interval $I$ of length $2^{-k}$, $k\ge0$, we have

<a id="equation-radial-variation-separates-the-first-two-orders-radial-variation-of-one-partition"></a>

$$
\sum_{j\ge\max(1,k)}\int_I A_{n,j}(x)\,dx\le (K/\pi)|I|,
 \qquad
 |\partial_x\theta_{n,\lambda,j}|\le 2\pi K\,2^j.
\tag{19.1.46}
$$

 Indeed, integrate the gradient bound along the radial segments $[r_j,r_{j+1}]$ and then over $I$. They fill part of the box over $I$ or its reflection, with $dA=2\pi r\,dr\,dx$ and $r\ge1/2$. The angular derivative estimate follows from [(19.1.44)](#equation-radial-variation-separates-the-first-two-orders-statement-2).

<a id="part-radial-variation-separates-the-first-two-variation-after-adaptive-queries"></a>

#### (iii) Variation after adaptive queries

For $0<c\le1/2$ put

$$
f_c(y)=\min(1,\max(0,y/c-1)).
$$

 For a node $n$ at depth $d$, let $W_{n,j}^c(x)$ be the product of $f_c(\theta_{m,\lambda,j}(x))$ over the $d$ ancestor choices $(m,\lambda)$ leading to $n$. At the root this is one. At a given depth the weights sum to at most $B^d$ pointwise, since each nonzero weight has at most $B$ nonzero children. Set

$$
V_d(c)=\sum_{n:\,\operatorname{depth}(n)=d}\sum_{j\ge1}
                \int_0^1 |W_{n,j+1}^c-W_{n,j}^c|\,dx .
$$

 We prove $V_d(c)\le C_d(c)$ for every $c$ in this range, where the constants satisfy

<a id="equation-radial-variation-separates-the-first-two-orders-variation-after-adaptive-queries"></a>

$$
\begin{aligned}
 H_c&=\lceil\log_2(4\pi K/c)\rceil,\qquad C_0(c)=0,\\
 C_{d+1}(c)&=B C_d(c)
       +c^{-1}(K/\pi+2H_c)\big(B^d+C_d(c/4)\big).
 \end{aligned}
\tag{19.1.47}
$$

 All sums of nonnegative functions can first be taken by monotone convergence. For the induction, expand the difference of each child weight, using the child cutoff at $j+1$ to multiply the parent difference and the parent weight at $j$ to multiply the cutoff difference. The latter is bounded using the $1/c$ Lipschitz constant. Hence

<a id="equation-radial-variation-separates-the-first-two-orders-variation-after-adaptive-queries-2"></a>

$$
V_{d+1}(c)\le B V_d(c)
       +c^{-1}\sum_{n:\,\operatorname{depth}(n)=d}
                  \sum_{j\ge1}\int_0^1 W_{n,j}^c A_{n,j}\,dx.
\tag{19.1.48}
$$

For each such $n$, mark at level $j+H_c$ every dyadic interval containing a point where $W_{n,j}^c>0$. Use half-open intervals on the circle. All the ancestor labels there exceed $c$ at that point. Throughout the marked interval they exceed $c/2$, by the second estimate of [(19.1.46)](#equation-radial-variation-separates-the-first-two-orders-radial-variation-of-one-partition) and the choice of $H_c$. Thus $W_{n,j}^{c/4}=1$ on the entire interval. Take the maximal marked intervals over all $j$ for this $n$. They are disjoint, and every marked interval is contained in one of them.

If a maximal marked interval $I$ has length $2^{-k}$, the terms it covers in [(19.1.48)](#equation-radial-variation-separates-the-first-two-orders-variation-after-adaptive-queries-2) have $j+H_c\ge k$. Their total for this node is bounded on $I$ by

$$
\sum_{j\ge\max(1,k-H_c)}\int_I A_{n,j}\,dx
                 \le (K/\pi+2H_c)|I| .
$$

 This uses [(19.1.46)](#equation-radial-variation-separates-the-first-two-orders-radial-variation-of-one-partition) and at most $H_c$ earlier indices. The sum of lengths of these maximal intervals is at most $\int_0^1\sup_{j\ge1}W_{n,j}^{c/4}\,dx$. Summing this last bound over $n$ costs at most $B^d+V_d(c/4)$, by comparing each supremum with the first value plus its total variation. Substitution into [(19.1.48)](#equation-radial-variation-separates-the-first-two-orders-variation-after-adaptive-queries-2) proves [(19.1.47)](#equation-radial-variation-separates-the-first-two-orders-variation-after-adaptive-queries). This step controls the number of different nodes reached over the full radial sequence. A bound for each fixed node alone would allow an unbounded sum over branches.

<a id="part-radial-variation-separates-the-first-two-alternating-levels"></a>

#### (iv) Alternating levels

At $X_j(x)$ the product $zw=r_j^2$ is independent of $x$. At the indices $j=2lM$, $1\le l\le N$, the parameter vanishes. At $j=(2h+1)M$, $0\le h\le N$, it has modulus larger than $3/4$. To check the latter, for $0\le s<u<1$,

$$
1-\frac{u-s}{1-su}
               =\frac{(1-u)(1+s)}{1-su}\le2\frac{1-u}{1-s}.
$$

 Since $2^{-i}\le1-r_i^2\le2^{1-i}$, at each odd multiple $j$ of $M$ the $l$-th factor has modulus at least $1-4\,2^{-|j-2lM|}$. The deficit of the product from unit modulus is bounded by the sum of the deficits, at most

$$
\frac{8\,2^{-M}}{1-2^{-2M}}<1/4.
$$

Take $c=1/(2B)$. At each point one can follow a path choosing at every node a label of weight at least $1/B$. The corresponding depth $D$ product $W^c$ equals one. Conversely every positive depth $D$ weight places the point in its leaf. Under the separation assumption, the vectors of these weights at successive sampled indices $M,2M,\ldots,(2N+1)M$ have disjoint positive supports for each $x$. Their $\ell^1$ difference is at least two. Triangle inequalities over the intervening unit steps and integration in $x$ give

$$
4N\le V_D(1/(2B))\le C_D(1/(2B)).
$$

 This proves [(19.1.45)](#equation-radial-variation-separates-the-first-two-orders-statement-3), allowing arbitrary changes of the tree with $N$.

<a id="part-radial-variation-separates-the-first-two-the-order-two-construction-and-scope"></a>

#### (v) The order-two construction and scope

For completeness, $q(z,w)=zw$ has order one. For any $t\in\mathbb D$ the coefficients of positive degree in $\phi_t(s)=(s-t)/(1-\bar t s)$ are $b_l=(1-|t|^2)\bar t^{\,l-1}$, $l\ge1$, with $\sum_l|b_l|\le2$. Apply the partition lemma of [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) to each coordinate with the Hilbert disk map

$$
s\longmapsto
                 \big((|b_l|/2)^{1/2}s^l\big)_{l\ge1}.
$$

 If both maps have oscillation at most $\epsilon$ on a leaf, telescoping $z^lw^l$ and using Cauchy–Schwarz gives oscillation at most $4\epsilon$ for $\phi_t(q)$. Choose $4\epsilon<a/3$. A leaf meeting $\{|\phi_t(q)|<a/2\}$ is then contained in $\{|\phi_t(q)|<a\}$, and all other leaves satisfy the second alternative of [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) with $c(a)=a/2$. The bounds are uniform in $t$. Now query $q$ once with the disk partition supplied by the same lemma for $\phi_t\circ B_N$ at tolerance $a/3$. This verifies order two uniformly in $N,t$, by the same dichotomy.

For the finite products the obstruction concerns uniformity in $N$. Each fixed $p_N$ extends past the closed bidisk and admits order-one bounds depending on $N$. Indeed write $B_N=P/Q$ with coprime polynomials of degree at most $N$. The function $\phi_t\circ B_N$ has at most $N$ disk zeros counting multiplicity, since its numerator is $P-tQ$, and has no poles or zeros on the circle. Dividing out its disk zeros by Blaschke factors leaves a zero-free function holomorphic on a neighborhood of the closed disk of unit boundary modulus, hence a unimodular constant by the maximum principle applied in both directions. Each factor has absolute coefficient sum at most three, so the product has sum at most $3^N$, uniformly in $t$. Use the same two Hilbert disk maps as above with these coefficients and $3^N$ in place of two, taking $2\cdot3^N\epsilon<a/3$.

In the open bidisk take $p_\infty(z,w)=B_\infty(zw)$ with the infinite product of [(19.1.43)](#equation-radial-variation-separates-the-first-two-orders-statement). Since $\sum_l(1-a_l)<\infty$ and

$$
1-\frac{a_l-s}{1-a_l s}=\frac{(1-a_l)(1+s)}{1-a_l s},
$$

 the products converge uniformly on compact subsets of the disk. The alternating values in [Lemma 19.1.6(iv)](#part-radial-variation-separates-the-first-two-alternating-levels) persist at every sampled level by passage to the limit, including the uniform lower bound at odd multiples. The resulting nonconstant Schur function satisfies order two by the same partition argument, while a single coordinate tree at $t=0,\ a=1/2$ would force [(19.1.45)](#equation-radial-variation-separates-the-first-two-orders-statement-3) for every $N$. This parameter has no continuous extension at $(1,1)$.

This result gives no obstruction to bounded division. For example $2^{-1/2}(1,p_N)$ has gap at least $2^{-1/2}$ throughout the closed bidisk and constant inverse $(\sqrt2,0)^t$. The first unproved step for a higher separation is to control adaptive variation when order-one parameters, such as $zw$ itself, are allowed as queries. On the present radial test that parameter follows a single radius and can see all of the alternating levels via one admissible disk partition. A further test would require paths for which lower-order queries cannot concentrate in this way. Neither unrestricted approximation nor the strict endpoint follows here.

<a id="proposition-sharp-adaptive-coordinate-depth-on-the-lacunary-pairs"></a>

### Proposition 19.1.7. Sharp adaptive coordinate depth on the lacunary pairs

This is an oscillation test for the sufficient condition in [Lemma 19.1.3(i)](#part-iterating-the-scalar-level-extension-by-the-assertion-and-a-recursive-class-of-parameters), [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class)–[(19.1.19)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-3). We use the exact pairs of [Proposition 27.1.1(iii)](mixed-splitting-and-changes-of-cone.md#part-lacunary-inner-pairs-beyond-bounded-products-a-uniform-inverse-for-many-reflections)–[Proposition 27.1.1(iv)](mixed-splitting-and-changes-of-cone.md#part-lacunary-inner-pairs-beyond-bounded-products-all-scalar-directions-of-the-same-pair), [(27.1.5)](mixed-splitting-and-changes-of-cone.md#equation-lacunary-inner-pairs-beyond-bounded-products-of-a-uniform-inverse-for-many-reflections)–[(27.1.8)](mixed-splitting-and-changes-of-cone.md#equation-lacunary-inner-pairs-beyond-bounded-products-of-all-scalar-directions-of-the-same). The lower bound uses a coupling of the two angles with unequal digit scales. It applies to all the coordinate partitions allowed by [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class), including arbitrary dependence on earlier labels.

<a id="part-sharp-adaptive-coordinate-depth-on-the-results-and-scope"></a>

#### (i) Results and scope

Write $N$ for a positive even integer, $a=\sqrt{1-1/N}$, $b=N^{-1/2}$, $r_j=16^j$, $s_j=256^j$, $M_j=z^{r_j}w^{s_j}$ for $1\le j\le N$. On the torus use

$$
F_0=(0,1),\qquad K_j=(-g_j,f_j)^t,\quad F_j=(f_j,g_j),\qquad
 F_j=aF_{j-1}+bM_jK_{j-1}^*\quad(j\ge1).
$$

 These are polynomial rows of bidegree at most $(r_j,s_j)$, with $|F_j|=1$ on the torus by orthogonality. [Proposition 27.1.1](mixed-splitting-and-changes-of-cone.md#proposition-lacunary-inner-pairs-beyond-bounded-products-of-matrix-factors) proves the gap $1/6\le|F_N|\le1$ on the closed bidisk and existence of algebra inverses of norm at most $6$.

For any constant unit column $v\in\mathbb C^2$, which can depend on $N$, set $q_N=F_Nv$. The following statements hold.

- Suppose a tree using only $z,w$ as queries has overlap bound $B$, density bound $K$ as in [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class), and depth at most $D$. If $q_N$ has diameter at most $1/5$ on each leaf, then for all sufficiently large even $N$

  <a id="equation-sharp-adaptive-coordinate-depth-on-the-lacunary-results-and-scope"></a>

  $$
  (1+C(B,K))^D\ \ge\ c\sqrt N .
  \tag{19.1.49}
  $$

   Here and below $c>0$ is absolute in this estimate. It suffices to have the leaf diameter condition on a particular finite set of interior points, independent of $v$, on which $|q_N|\le 4/5$.

- Conversely one can attain diameter at most any fixed $\tau>0$ for the whole row $F_N$ by a coordinate tree with $B,K$ depending only on $\tau$ and $D\le 2\lceil\log_2(8N+1)\rceil+2$.

- No sequence $q_N$ along unbounded even $N$ is a uniform family of order one in [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2). [Proposition 19.1.7(v)](#part-sharp-adaptive-coordinate-depth-on-the-compact-ranges-and-the-higher-orders) gives a quantitative restriction on trees of any fixed order, involving covering numbers of the parameter ranges on the test set.

Thus even at tolerance $1/5>1/6$, the logarithmic order of coordinate depth is necessary. In particular the scalar oscillation test with $\tau<1/6$ cannot always be met at bounded coordinate depth by choosing a constant unitary change of columns. These statements concern oscillation. For the more general local inverse criterion of [Lemma 19.1.3](#lemma-iterating-the-scalar-level-extension-by-removing-lower-order-parameters) the pairs already admit a single leaf with a bounded global inverse.

<a id="part-sharp-adaptive-coordinate-depth-on-the-coupled-angles-and-many-changes-of-the-scalar"></a>

#### (ii) Coupled angles and many changes of the scalar

Let $\xi,\eta\in[0,1)$ be random angles in turns. Start with independent fair bits for $\xi$. For every $j\ge1$ and $1\le l\le4$ set the indicated binary digits of $\eta$ by

$$
\eta_{8j+l}=1-\xi_{4j+l}.
$$

 Fill the remaining digits of $\eta$ with new independent fair bits. Each angle is uniform. Dyadic ambiguities have probability zero. For $\zeta=e^{2\pi i\xi},\ \omega=e^{2\pi i\eta}$ the first four fractional bits of $r_j\xi$ and $s_j\eta$ are complementary. Their fractional parts therefore sum to a number within $1/16$ of $1$. In particular

<a id="equation-sharp-adaptive-coordinate-depth-on-the-lacunary-coupled-angles-and-many-changes-of"></a>

$$
\Re M_j(\zeta,\omega)\ge\cos(\pi/8).
\tag{19.1.50}
$$

Let $\mathcal F_j$ be the finite filtration given by the first $4j$ and $8j$ bits respectively. On each positive-probability atom the two conditional marginals are uniform on the respective prefix intervals. Indeed no specified digit of either prefix uses a bit beyond the other prefix. This remains true on conditioning on such an atom at any stopping index for this filtration.

Write $I_j,J_j$ for the prefix intervals and $m(I)$ for the midpoint in turns. For either coordinate let $Z(I)=(1-|I|)e^{2\pi i m(I)}$. Use the adapted samples

$$
X_j=(Z(I_j),Z(J_j)),\qquad 1\le j\le N/2.
$$

 Let $E_N$ consist of all these points on positive-probability atoms. For every such trajectory,

<a id="equation-sharp-adaptive-coordinate-depth-on-the-lacunary-coupled-angles-and-many-changes-of-2"></a>

$$
F_N(X_j)=a^{N-j}F_j(\zeta,\omega)+O(b)
\tag{19.1.51}
$$

 uniformly in $j,N$ and in the tail digits. To see this, write $H_k=M_k K_{k-1}^*$ on the torus. It is a polynomial of norm at most one on the closed bidisk, supported in the frequency rectangle from $(r_k-r_{k-1},s_k-s_{k-1})$ to $(r_k,s_k)$, with both previous exponents set to zero at $k=1$. In

$$
F_N=a^N F_0+b\sum_{k=1}^N a^{N-k}H_k
$$

 each term $H_k$ for $k\le j$ changes by at most $C(r_k/r_j+s_k/s_j)$ between the boundary point and $X_j$. Indeed a disk polynomial of degree at most $d\ge1$ bounded by one has derivative at most $ed$ on the closed disk. Outside the disk its norm is bounded by $|z|^d$ by reversing the polynomial, and Cauchy's estimate on circles of radius $1/d$ gives the derivative bound. This also works for row norms. For $k>j$, factor out $z^{r_k-r_{k-1}}$ and use the torus bound on the remaining polynomial to get

$$
|H_k(X_j)|\le e^{-(15/16)16^{k-j}} .
$$

 Both sums of errors before the factor $b$ are bounded, proving [(19.1.51)](#equation-sharp-adaptive-coordinate-depth-on-the-lacunary-coupled-angles-and-many-changes-of-2). Since $a^{N/2}\to e^{-1/4}<4/5$, all the claimed compact range bounds hold for large $N$.

On the boundary trajectory set $x_j=F_jv,\ y_j=K_j^*v$. Then $|x_j|^2+|y_j|^2=1$ and

<a id="equation-sharp-adaptive-coordinate-depth-on-the-lacunary-coupled-angles-and-many-changes-of-3"></a>

$$
x_j=ax_{j-1}+bM_j y_{j-1},\qquad
               y_j=ay_{j-1}-b\overline{M_j} x_{j-1}.
\tag{19.1.52}
$$

 For $m=\lceil20\sqrt N\rceil$, every interval $[k,k+m]$ in the sampled index range has $x$-diameter at least $1/3$ for large $N$. Suppose the diameter were smaller.

If $|x_k|\ge1/2$, project the sum of the increments of $-y$ onto the real direction $x_k/|x_k|$, meaning take the real part after multiplying by its conjugate. Using [(19.1.50)](#equation-sharp-adaptive-coordinate-depth-on-the-lacunary-coupled-angles-and-many-changes-of)–[(19.1.52)](#equation-sharp-adaptive-coordinate-depth-on-the-lacunary-coupled-angles-and-many-changes-of-3) gives

$$
|y_{k+m}-y_k|\ge mb\big(\tfrac12\cos(\pi/8)-1/3\big)-m(1-a)>2
$$

 for large $N$, impossible. If $|x_k|<1/2$, then $|y_k|>\sqrt3/2$, $|x_{k+l}|<5/6$ and

$$
|y_{k+l}-y_k|\le l(1-a+5b/6).
$$

 For $n=\lfloor\sqrt N\rfloor$, project the increments of $x$ onto the direction $y_k/|y_k|$. This yields

$$
|x_{k+n}-x_k|\ge
 nb\tfrac{\sqrt3}{2}\cos(\pi/8)
   -b(1-a+5b/6)n(n-1)/2-n(1-a).
$$

 The right side tends to $\sqrt3\cos(\pi/8)/2-5/12>1/3$, another contradiction.

The multipliers $a^{N-j}$ vary by at most $m(1-a)=O(b)$ on each such interval. By [(19.1.51)](#equation-sharp-adaptive-coordinate-depth-on-the-lacunary-coupled-angles-and-many-changes-of-2) the diameter of $q_N(X_j)$ there is at least $a^N/3-O(b)$, which eventually exceeds $1/5$ since $e^{-1/2}/3>1/5$. Splitting the sampled indices into disjoint consecutive intervals of $m+1$ indices gives at least $c\sqrt N$ such intervals.

<a id="part-sharp-adaptive-coordinate-depth-on-the-an-adaptive-run-bound-for-coordinate-partitions"></a>

#### (iii) An adaptive run bound for coordinate partitions

For one coordinate let $Q=16$ or $256$, so the prefix intervals at index $j$ have length $Q^{-j}$. Consider a single fixed partition $(\theta_\lambda)$ of [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class). In coordinates $s=(1-y)e^{2\pi i u}$ write $\Theta(u,y)=(\theta_\lambda(s))_\lambda$ with the $\ell^1$ norm. For a prefix interval $I$ of length $h$, take $A_I$ to be the average of $\Theta$ on the square centered at $(m(I),h)$ with half-side $\kappa h$, using $du\,dy$. Choose $0<\kappa<1/8$ depending only on $B,K$ so that

$$
\|A_I-\Theta(m(I),h)\|_1\le 1/(8B).
$$

 This follows by integrating $\sum|\nabla\theta_\lambda|\le K/y$ on segments in the square, since the coordinate map has norm of derivative at most $2\pi$. All squares are inside $I\times(0,2h)$.

For any child prefix interval $I'\subset I$ of length $h/Q$, both averaging squares lie in

$$
W_I=I\times [h/(2Q),2h].
$$

 They have areas bounded below by $c(\kappa,Q) h^2$. Consequently

<a id="equation-sharp-adaptive-coordinate-depth-on-the-lacunary-an-adaptive-run-bound-for-coordinate"></a>

$$
\|A_I-A_{I'}\|_1
        \le \frac{C(\kappa,Q)}{h}\int_{W_I}\sigma(s)\,dA(s).
\tag{19.1.53}
$$

 Here integrals in disk area over rectangles mean over their polar images. In fact the integral over $W_I$ of the $\ell^1$ difference from the rectangle average is bounded by $Ch$ times the integral of the sums of the absolute derivatives. This follows by averaging the difference between two points, first changing $u$, then $y$, and integrating the derivatives on those segments. Compare both square means to the rectangle mean. Local finiteness suffices, and $dA$ and $du\,dy$ are comparable because $2h\le1/8$.

Condition now on a positive-probability atom at any starting index $j_0$, with prefix $I_0$ in this coordinate. For a descendant $I$ the conditional probability of its occurrence is $|I|/|I_0|$. Thus the conditional expectation of the sum of successive differences of $A_I$ in [(19.1.53)](#equation-sharp-adaptive-coordinate-depth-on-the-lacunary-an-adaptive-run-bound-for-coordinate), from $j_0$ to the end, is at most

$$
\frac{C(\kappa,Q)}{|I_0|}
                 \sum_{I\subseteq I_0}\int_{W_I}\sigma\,dA
           \le C(B,K).
$$

 Only the prefix scales are used. The rectangles have bounded overlap by the height ranges and lie in the box on the concentric doubled arc. This proves the last inequality by [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class).

For this query select a label of largest value at the first midpoint sample, resolving ties by enumeration. Retain it until its value at a sample drops below $1/(2B)$, when a new largest label is selected. Values at selection are at least $1/B$. Each change therefore costs at least $1/(4B)$ in the accumulated $\ell^1$ variation of the averages between successive selections. The intervals of increments so charged are disjoint. All labels are positive at the points where used. The conditional expected number of runs, including the first one, is at most some $A=1+C(B,K)>1$. This estimate is valid for a query and partition chosen on the starting atom, even if its use is discontinued early.

At the root start this procedure at index $1$. Whenever a label is changed, repeat the procedure for its descendants with the new branch, following it until a change at that node or an ancestor. All activation times and choices are adapted to $\mathcal F_j$ because the midpoints depend only on the prefixes. More explicitly, on each activation event at a fixed index and node, split into $\mathcal F_j$-atoms and apply the conditional estimate just proved. The number of child activations for that invocation is bounded by the number of runs the fixed query would have had if allowed to continue to the end. Summing these bounds over activations and taking expectations multiplies the expected count by at most $A$ at each generation. Short branches may be padded by one-label queries. Hence the expected number of final leaf runs is at most $A^D$.

Every disjoint block of [Proposition 19.1.7(ii)](#part-sharp-adaptive-coordinate-depth-on-the-coupled-angles-and-many-changes-of-the-scalar) requires at least one change within it if leaf diameter on $E_N$ is at most $1/5$. This holds for every allowed choice of positive labels. The run bound proves [(19.1.49)](#equation-sharp-adaptive-coordinate-depth-on-the-lacunary-results-and-scope).

<a id="part-sharp-adaptive-coordinate-depth-on-the-matching-depth-by-locating-the-radial-scale"></a>

#### (iv) Matching depth by locating the radial scale

The upper bound holds for every polynomial row of norm at most one and bidegree bounded in both variables by $2^H$, where $H\ge1$ is an integer. Use $H=8N$ for the present pairs. In one coordinate $s$ let $y=1-|s|$ and $l=\log_2(1/y)$. Use binary search among the integers $0,\ldots,H$. To split a current consecutive range between $k$ and $k+1$, use a smooth partition of two functions with the lower label equal to one for $l\le k+1-1/4$, zero for $l\ge k+1+1/4$, and a fixed translated cutoff in between. This is smooth at the origin since it is constant there. Its derivative sum is $O(2^k)$ on $y\asymp 2^{-k}$, zero elsewhere. This gives [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class) uniformly by integrating over a radial interval of length $O(2^{-k})$ above each arc.

After at most $\lceil\log_2(H+1)\rceil$ balanced splits the remaining label $j$ gives $y\le 2h$ for $h=2^{-j}$, and $y\ge h/4$ if $j<H$. For one more coordinate query take a smooth grid partition of the plane into supports of diameter at most $C\varepsilon h$, with overlap $O(1)$ and derivative sum $O(1/(\varepsilon h))$, $0<\varepsilon<1$. For instance translate a nonnegative smooth bump positive on the closed unit square and supported in the doubled square, normalize by the sum of integer translates, and rescale the grid. Multiply all labels by a smooth cutoff equal to one for $y\le2h$ and zero for $y\ge4h$, with derivative $O(1/h)$, and add the complementary label. For $j\le2$ take the cutoff identically one. The new partition has density bounded by

$$
C(\varepsilon h)^{-1}\mathbf1_{\{y\le4h\}},
$$

 so satisfies [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class) uniformly in $H,j$. On the queried range only the grid labels can be positive.

If $j<H$ the segment between two points in the same final leaf stays at depth at least $h/4$, giving directional derivative bound $C/h$ in this variable by Cauchy's estimate. For $j=H$ the degree estimate from [Proposition 19.1.7(ii)](#part-sharp-adaptive-coordinate-depth-on-the-coupled-angles-and-many-changes-of-the-scalar) gives $e/h$. Consequently the row changes by $O(\varepsilon)$ for fixed other coordinate. Concatenate the two coordinate procedures and compare by changing one variable at a time. Choosing $\varepsilon$ sufficiently small in terms of $\tau$ gives the asserted upper bound.

<a id="part-sharp-adaptive-coordinate-depth-on-the-compact-ranges-and-the-higher-orders"></a>

#### (v) Compact ranges and the higher orders

Use $d(s,t)=|\phi_t(s)|$ from [Lemma 19.1.3](#lemma-iterating-the-scalar-level-extension-by-removing-lower-order-parameters). If $q_N$ were a family of order one, fix a tolerance in [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) $\alpha<1/20$ and cover $\{|s|\le4/5\}$ by finitely many disks $d(s,t)<c(\alpha)$. Concatenate the trees in [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) for their centers. For any resulting leaf meeting $E_N$, choose a point on it in $E_N$ and a covering disk containing its value. The lower alternative $d(q_N,t)\ge c(\alpha)$ is impossible on the corresponding test leaf, so $d(q_N,t)<\alpha$ throughout the resulting leaf. Its Euclidean diameter in $q_N$ is at most $4\alpha<1/5$. This contradicts [(19.1.49)](#equation-sharp-adaptive-coordinate-depth-on-the-lacunary-results-and-scope). The same argument works for every choice of $v$ depending on $N$.

Here is a more general consequence. Let an original tree have depth $D$, maximum query order $L$ fixed, uniform partition bounds and uniform [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) family bounds. Assume its $q_N$-diameters on $E_N$ are at most $1/5$. Eliminate queries of each positive order in descending order $\ell=L,\ldots,1$ by the following construction. Fix $0<R<1$. At stage $\ell$, let $Q_\ell\ge1$ bound the number of disks $d(s,t)<R$ needed to cover the range of each query of order $\ell$ on the points of $E_N$ reaching that node in the current tree. The centers may depend on the node and $N$. These numbers can always be taken finite since $E_N$ is finite. For absent orders take $Q_\ell=1$. Then

<a id="equation-sharp-adaptive-coordinate-depth-on-the-lacunary-compact-ranges-and-the-higher-orders"></a>

$$
D \prod_{\ell=1}^L Q_\ell\ \ge\ c_*\log N
\tag{19.1.54}
$$

 for all sufficiently large even $N$. Here $c_*>0$ depends on $R,L$ and the uniform partition and family bounds. The counts refer to the successive trees including the chosen lower order witnesses, not just to the original tree.

Indeed, at a given stage let $B_*,K_*$ be common partition bounds. Choose $\alpha>0$ so small that any two points in a disk $d(s,t)<\alpha$ differ in each partition weight by less than $1/(2B_*)$, uniformly in $t$. For example their distances from $t$ are at most $2\alpha(1-|t|)/(1-\alpha)$, so integration along the segment proves this by [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class). Cover each of the $Q_\ell$ disks by at most $C(R,c(\alpha))$ disks of radius $c(\alpha)$ in $d$, using automorphism invariance and compactness of $\{|s|\le R\}$. One may reduce $c(\alpha)$ first. At a node with query $p$ of order $\ell$, concatenate the trees in [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) for these centers. On every resulting leaf with relevant samples, pick a sample and a largest original partition label at its $p$-value. As above, one test forces all the $p$-values of these samples into a single disk of radius $\alpha$. The selected original label is therefore positive on all of them. Attach the corresponding original child there. A leaf without relevant samples can be terminated.

This replacement only has to simulate the original tree on $E_N$. Every new path there is sent to a valid old path, preserving the diameter condition. Replacing all nodes of this order increases depth by a factor at most $C_\ell Q_\ell$ and leaves only smaller orders. The constants and the next stage's partition and family bounds are independent of the number of centers, by [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) at the chosen tolerance. After all replacements apply [(19.1.49)](#equation-sharp-adaptive-coordinate-depth-on-the-lacunary-results-and-scope) to the coordinate tree to get [(19.1.54)](#equation-sharp-adaptive-coordinate-depth-on-the-lacunary-compact-ranges-and-the-higher-orders).

Thus a bounded-depth construction of fixed order must incur unbounded covering numbers at some stage, even with moving centers. This does not exclude general higher-order parameters. The first missing estimate for extending the run proof is uniform control of the expected number of changes for one [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class) query of a positive-order parameter with unrestricted range along the coupled samples, conditional on any starting prefix atom. The lower-order tests at individually prescribed targets do not directly give such an estimate when the targets approach the circle at many locations or scales. A related question concerns the single parameter $p=\alpha(z)\beta(w)$ for arbitrary disk Schur functions and arbitrary [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class) partitions on its values. No obstruction to the full inverse criterion or to the corona theorem follows here.

<a id="section-character-localization-on-connected-sets"></a>

## 19.2. Character localization on connected sets

Constancy on a connected set can be propagated through certain countable sums. The argument for detecting a nonzero index has different tail requirements. These distinctions affect which conclusions pass to substitutions with a growing number of possible states.

<a id="proposition-iterating-countable-sums-with-a-uniform-tail-at-zero"></a>

### Proposition 19.2.1. Iterating countable sums with a uniform tail at zero

This result concerns a uniform division theorem for a subclass. The unrestricted theorem and the strict endpoint remain open. We use [§6.6(iv)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-an-isolated-part-of-a-principal-zero-set)–[§6.6(ix)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-starting-the-iteration), [Lemma 6.6.2](structured-data-and-the-singular-reduction.md#lemma-an-isolated-part-of-a-principal-zero-set) and [Lemma 6.6.3](structured-data-and-the-singular-reduction.md#lemma-detecting-a-term-without-interchanging-a-sum) and [(6.6.7)](structured-data-and-the-singular-reduction.md#equation-iteration-and-the-obstruction-to-density-passing-failure-to-a-smaller-region) and [Lemma 19.1.3(i)](#part-iterating-the-scalar-level-extension-by-the-assertion-and-a-recursive-class-of-parameters)–[Lemma 19.1.3(v)](#part-iterating-the-scalar-level-extension-by-proof-of-division). The changes below allow nesting of sums and an arbitrary uniform modulus of absolute summability at small values.

<a id="part-iterating-countable-sums-with-a-uniform-assertion"></a>

#### (i) Assertion

Let $F=(g,b_1,\ldots,b_{m-1})$ be holomorphic on the bidisk, with Euclidean bounds $\delta\le |F|\le1$. The scalar $g$ is arbitrary. Each $b_i$ is given by a tree of functions of fixed maximum depth $D$. Internal nodes are sums $A=\sum_j a_j$ of countably many holomorphic children, with

<a id="equation-iterating-countable-sums-with-a-uniform-tail-assertion"></a>

$$
\sum_j |a_j(x)|\le K,\qquad
 \sum_{j:\,|a_j(x)|<s}|a_j(x)|\le\omega(s),\qquad
                         \lim_{s\downarrow0}\omega(s)=0 .
\tag{19.2.1}
$$

 These bounds hold at every point, uniformly at every node in every example. Here $K\ge1$. Finite lists are allowed, and zero terms can always be added. Terminal functions are bounded uniformly, and for every fixed $\tau>0$ have oscillation below $\tau$ on each leaf of a tree of disk partitions with uniform bounds as in [Lemma 19.1.3(i)](#part-iterating-the-scalar-level-extension-by-the-assertion-and-a-recursive-class-of-parameters). These partition trees may depend on the individual function and $\tau$. Their depth, parameters and bounds are uniform at each $\tau$ in the precise recursive sense of [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class)–[(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2). They are distinct from the trees of sums.

Then

<a id="equation-iterating-countable-sums-with-a-uniform-tail-assertion-2"></a>

$$
FG=1,\qquad \|G\|_\infty\le C
\tag{19.2.2}
$$

 for a holomorphic column, uniformly in terms of $m,\delta,D,K,\omega$ and the terminal bounds. For parents in the bidisk algebra with the gap on the **closed bidisk**, radial dilation of the column followed by scalar correction gives algebra cost at most $2C$, as in [Lemma 19.1.3(i)](#part-iterating-the-scalar-level-extension-by-the-assertion-and-a-recursive-class-of-parameters). No continuity of the individual terms at the boundary is needed.

For example [(19.2.1)](#equation-iterating-countable-sums-with-a-uniform-tail-assertion) follows from $\sum_j|a_j|^p\le K_0$ with a fixed $0<p<1$, by the bound $K_0s^{1-p}$ on the second sum. There is no smallness of the children of $a_j$ in proportion to $|a_j|$. In particular the absolute bound on a flattened sum need not hold. The zero function may be given infinitely many zero children each represented by $1-1$.

Pad to common depth $D$ by singleton lists, increasing $K$ as needed and replacing $\omega(s)$ by $\omega(s)+s$. The assertion when $m=1$ is immediate. If $D=0$, concatenate the terminal partition trees at accuracy below $\delta/(2\sqrt m)$ and apply [(19.1.19)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-3). Assume henceforth $m\ge2,\ D\ge1$.

<a id="part-iterating-countable-sums-with-a-uniform-two-uniform-bounds-for-characters"></a>

#### (ii) Two uniform bounds for characters

For $Y$ a countable disjoint union of open sets as in [§6.6(iv)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-an-isolated-part-of-a-principal-zero-set) use $B=H^\infty(Y)$. We may use different lists on different copies, with the same [(19.2.1)](#equation-iterating-countable-sums-with-a-uniform-tail-assertion). Indices below can encode different choices on different copies. Each function on an individual copy remains holomorphic.

There exists a continuous increasing concave function $\Phi$ on $[0,K]$ with

<a id="equation-iterating-countable-sums-with-a-uniform-tail-two-uniform-bounds-for-characters"></a>

$$
\Phi(0)=0,\quad \Phi(x)/x\longrightarrow\infty\quad(x\downarrow0),
 \qquad \sum_{i=1}^l\Phi(|\chi(a_i)|)\le1
\tag{19.2.3}
$$

 for every character of $B$ and every finite list of distinct siblings, distinct on each copy. To see this, choose $0<t_j\downarrow0$ so fast that

$$
\sup_{x,\text{ lists}}\sum_i t_j\log(1+|a_i(x)|/t_j)\le 2^{-j},
 \qquad t_j\log(1+K/t_j)\le2^{-j}.
$$

 This is possible by splitting at $s$, using $\omega(s)$ below it and at most $K/s$ terms above or at it. Set $\Phi(x)=\sum_j t_j\log(1+x/t_j)$. Uniform convergence proves continuity, and every finite partial sum with $n$ terms has right derivative $n$ at zero. Concavity gives subadditivity within the interval. We also use the same increasing concave formula on larger bounded intervals, where convergence follows by concavity.

For a fixed $j$, rotate each $a_i$ by a unimodular constant $\xi_i$ to make $\xi_i\chi(a_i)$ nonnegative real. Apply the character to $\prod_i (1+\xi_i a_i/t_j)$, use multiplicativity and the norm bound, and take the logarithm. This gives the same $2^{-j}$ bound at the character. Summing proves [(19.2.3)](#equation-iterating-countable-sums-with-a-uniform-tail-two-uniform-bounds-for-characters). This argument uses no representing measure for the character on $Y$.

The second bound is term detection. For every $h>0$ there is $0<\kappa(h)\le\min(h,K)$ such that

<a id="equation-iterating-countable-sums-with-a-uniform-tail-two-uniform-bounds-for-characters-2"></a>

$$
\left|\chi\left(\sum_j a_j\right)\right|\ge h
 \ \Longrightarrow\
 \exists\chi'\in M(\ell^\infty(B)):\quad
       \chi'|_B=\chi,\qquad |\chi'((a_j)_j)|\ge\kappa(h).
\tag{19.2.4}
$$

 It applies unchanged to any remaining list after finitely many deletions. The proof of [Lemma 6.6.3](structured-data-and-the-singular-reduction.md#lemma-detecting-a-term-without-interchanging-a-sum) works since

$$
\log\left\|\prod_j(1-\zeta a_j)\right\|
       \le |\zeta|\omega(s)+(K/s)\log(1+K|\zeta|).
$$

 The product is defined pointwise. Its norm growth on disks of radius $R$ is at most $\exp(o(R))$ by first fixing $s$, then sending $s$ to zero. All series and products involved define bounded holomorphic functions in the domain variable by normal families on each copy. The parameter dependence is entire in norm by pointwise Cauchy estimates with uniform bounds on each larger disk. The derivative at zero is $-\sum_j a_j$ in $B$. If the character of the product were zero-free on the radius $R$ disk, the real part of its logarithm vanishing at zero would have upper bound $o(R)$, so its derivative there would be at most $2o(R)/R$ in modulus. For a sufficiently large fixed $R(h)$ this is impossible. The identities [(6.6.6)](structured-data-and-the-singular-reduction.md#equation-iteration-and-the-obstruction-to-density-detecting-a-term-without-interchanging-a-2) apply with the same estimates since the inserted sum has absolute bound $K\|H\|$ times the product majorant. At a zero of multiplicity $l$, the first nonzero derivative of the inserted functional has order at most $l-1$. It kills the ideal generated by $\ker\chi$ and $1-\zeta_0(a_j)_j$, giving [(19.2.4)](#equation-iterating-countable-sums-with-a-uniform-tail-two-uniform-bounds-for-characters-2) with the reciprocal radius decreased if necessary. No step applies a character termwise to an infinite sum.

<a id="part-iterating-countable-sums-with-a-uniform-preserving-finitely-many-values-in-a-localization"></a>

#### (iii) Preserving finitely many values in a localization

Use countable unions of pairs of domains $X\Subset_* X'$ of [Lemma 19.1.3(ii)](#part-iterating-the-scalar-level-extension-by-domains-disk-integration-and-choices), with uniform bounds for all pairs at any one stage. Denote these unions by $Y,Y^+$. Start with the empty lists of restrictions. If a finite row $R$ on $Y^+$ has no uniformly bounded inverse on $Y$, with $a-\lambda$ one of its entries and $a$ a terminal function on each ambient bidisk, there are new paired unions $Z,Z^+$ mapping by copies of inclusions into $Y^+$, with

<a id="equation-iterating-countable-sums-with-a-uniform-tail-preserving-finitely-many-values-in-a"></a>

$$
|a-\lambda|<\tau\ \text{on }Z^+,\qquad
                R\ \text{has no bounded inverse on } Z .
\tag{19.2.5}
$$

 Here $R$ must be uniformly bounded on $Y^+$, as it will be in use. This is the construction of [(6.6.7)](structured-data-and-the-singular-reduction.md#equation-iteration-and-the-obstruction-to-density-passing-failure-to-a-smaller-region) retaining the entry $a-\lambda$. For clarity, on each old larger domain intersect the terminal partition leaves of oscillation below $\tau/4$ with that domain. For the smaller cells tighten the old thresholds to their midpoints and all new thresholds to $c\in(0,1/(16B_*))$ for a uniform partition overlap $B_*$. Pad to uniform positive depth if necessary. If the larger cell meets $|a-\lambda|<\tau/2$, keep the pair when the smaller cell is nonempty. On every other cell with nonempty smaller part the reciprocal of that entry suffices. A bounded inverse on all retained smaller cells would now give a uniform inverse on all smaller cells. Remove the partition tree as in [Lemma 19.1.3(iii)](#part-iterating-the-scalar-level-extension-by-removing-a-partition-while-preserving-a-scalar-quotient), [Lemma 19.1.3(v)](#part-iterating-the-scalar-level-extension-by-proof-of-division), tightening prefix thresholds from $c$ up to at most $1/(8B_*)$ and subdividing the remaining old margins to reach $Y$. All calls to [(19.1.21)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices-2) are on the required pairs. For a bounded row above norm one rescale it by a fixed constant. This proves [(19.2.5)](#equation-iterating-countable-sums-with-a-uniform-tail-preserving-finitely-many-values-in-a).

In particular, if a current character annihilates $g$ and takes prescribed values $v_A$ on a finite list of nodes including $a$, take $R$ to consist of $g$ and **all** $A-v_A$, with $v_a=\lambda$. The maximal ideal theorem on the new union gives a new character satisfying all these equalities exactly. The old and new characters need not agree on any other function. The row and all node functions can always be evaluated on the larger domains by their original formulas. Old pointwise bounds on the larger domains persist. A finite number of localizations is allowed regardless of losses in positive margins.

<a id="part-iterating-countable-sums-with-a-uniform-choice-of-constants-and-procedure"></a>

#### (iv) Choice of constants and procedure

Set $\Delta=\delta/\sqrt m,\ d_0=\Delta/8$. Recursively for $0\le l<D$ choose $0<h_l<K/4$ with

$$
4h_l\left(2+\frac1{\Phi(h_l/2)}\right)\le d_l/2 .
$$

 Then use

<a id="equation-iterating-countable-sums-with-a-uniform-tail-choice-of-constants-and-procedure"></a>

$$
\kappa_l=\kappa(h_l),\qquad M_l=\lceil 1/\Phi(\kappa_l/2)\rceil,
 \qquad d_{l+1}=\min\{\kappa_l/4,d_l/(4M_l)\}.
\tag{19.2.6}
$$

 The choices exist by [(19.2.3)](#equation-iterating-countable-sums-with-a-uniform-tail-two-uniform-bounds-for-characters). Use $\tau=d_D/2$ for [(19.2.5)](#equation-iterating-countable-sums-with-a-uniform-tail-preserving-finitely-many-values-in-a).

Assume no uniform bound [(19.2.2)](#equation-iterating-countable-sums-with-a-uniform-tail-assertion-2). Take a countable sequence on whose disjoint union there is no bounded inverse. A character annihilates the whole row. Declare the roots $b_i$ active with initial values zero. All other nodes become active one by one. Their initial values $\lambda_A$ are their character values at activation. For each active nonterminal $A$ put

$$
B_A=A-\sum_{\text{active children }a}a .
$$

 All active lists are finite at each finite stage and have the same abstract shape on all current copies. An active child corresponds to a specific index on each copy. Only $g$ must have value zero at every stage.

- **Selection at $A$ of depth $l$.** When $|\chi(B_A)|\ge h_l$, apply [(19.2.4)](#equation-iterating-countable-sums-with-a-uniform-tail-two-uniform-bounds-for-characters-2) to the remaining list. Enumerate it separately on each copy, using infinitely many distinctly indexed zero terms if necessary. The new union consists of countably many copies of the old one, with the newly selected child chosen according to the copy index. This preserves all old active values and gives $|\lambda_a|\ge\kappa_l$ for the new child. Associate its entire subtree to it on each copy. If it is terminal apply [(19.2.5)](#equation-iterating-countable-sums-with-a-uniform-tail-preserving-finitely-many-values-in-a) immediately preserving **all** active values, including this one. Prior terminal restrictions are kept. There are no other changes of values during selection.

- **Processing one node.** At initialization of an internal node, select consecutively there until $|\chi(B_A)|<h_l$, possibly selecting nothing. All new internal children await their own initialization. At a later visit begin only when $|\chi(B_A)|=2h_l$, and again select until $|\chi(B_A)|<h_l$. Call such a later visit a batch. During processing, the value of $A$ and of every already active child remains fixed.

- **Change of character.** After initialization of all pending nodes and processing all nodes due for a batch, every active internal node has $|\chi(B_A)|<2h_l$. On $K_g$ use the continuous function

  <a id="equation-iterating-countable-sums-with-a-uniform-tail-choice-of-constants-and-procedure-2"></a>

  $$
  T(\psi)=\max_A\frac{|\psi(B_A)|}{2h_{\mathrm{depth}(A)}} ,
  \tag{19.2.7}
  $$

   where the maximum is over active internal nodes. Replace the character by one with $T=1$. Process every node at equality, and initialize all new internal nodes before the next change. Nodes strictly below their upper thresholds are left alone, unless newly initialized. Processing one node leaves all other previously defined residual values unchanged, since their finite lists of active children and those children's values persist.

We justify the changes and show that the procedure is impossible by bounding every finite prefix. This also rules out infinite processing before a change.

<a id="part-iterating-countable-sums-with-a-uniform-counting-batches-and-controlling-the-changes"></a>

#### (v) Counting batches and controlling the changes

For every finite prefix, including one ending just after an allowed change or part way through processing, we have

<a id="equation-iterating-countable-sums-with-a-uniform-tail-counting-batches-and-controlling-the-changes"></a>

$$
|\chi(A)-\lambda_A|\le d_l\quad\text{for every active node at depth }l,
      \qquad \#\{\text{active children of }A\}\le M_l\quad(l<D).
\tag{19.2.8}
$$

 Here activation of a terminal includes its immediate localization. Prove this at the final character of the prefix by induction from the terminal level upwards. At terminals [(19.2.5)](#equation-iterating-countable-sums-with-a-uniform-tail-preserving-finitely-many-values-in-a) yields the assertion by the character norm. At a node $A$ of depth $l$, every active child has final modulus at least half its initial modulus by [(19.2.6)](#equation-iterating-countable-sums-with-a-uniform-tail-choice-of-constants-and-procedure) and the induction hypothesis. The number bound follows from [(19.2.3)](#equation-iterating-countable-sums-with-a-uniform-tail-two-uniform-bounds-for-characters).

During any completed post-initial batch of $A$, the sum of the initial values of its new children has modulus at least $h_l$ by subtracting the two values of $\chi(B_A)$ at the ends of the batch. Thus the same group of children contributes at least $\Phi(h_l/2)$ to the **final** sum in [(19.2.3)](#equation-iterating-countable-sums-with-a-uniform-tail-two-uniform-bounds-for-characters), by subadditivity and the half-modulus estimate. These groups are disjoint. There are at most $1/\Phi(h_l/2)$ such completed batches.

The value of $A$ changes only at the changes of character. Sum the signed increments there using $A=B_A+\sum a$. For each child the increments from its activation telescope to its final value minus its initial one. For $B_A$ they telescope on each stretch between visits to $A$, since all other selections leave its value fixed. Both endpoints of any stretch containing a change have modulus at most $2h_l$. There is no change before initialization of $A$ is finished or inside any visit. Even with a final incomplete visit, the number of stretches containing changes is at most one plus the number of completed post-initial batches. Thus the total drift has modulus bounded by

$$
4h_l(1+1/\Phi(h_l/2))+M_l d_{l+1}\le d_l .
$$

 This proves [(19.2.8)](#equation-iterating-countable-sums-with-a-uniform-tail-counting-batches-and-controlling-the-changes). It is important that the number of changes while processing other branches does not multiply the estimate.

To justify a proposed change, take the current character after all processing. If $\psi\in K_g$ has $T(\psi)\le1$, then

<a id="equation-iterating-countable-sums-with-a-uniform-tail-counting-batches-and-controlling-the-changes-2"></a>

$$
|\psi(A)-\chi(A)|\le d_l
\tag{19.2.9}
$$

 for every active node. Indeed the terminal claim follows from [(19.2.5)](#equation-iterating-countable-sums-with-a-uniform-tail-preserving-finitely-many-values-in-a) with $2\tau=d_D$. At an internal node the difference is at most $4h_l+M_l d_{l+1}$ by [(19.2.7)](#equation-iterating-countable-sums-with-a-uniform-tail-choice-of-constants-and-procedure-2) and induction. By [(19.2.8)](#equation-iterating-countable-sums-with-a-uniform-tail-counting-batches-and-controlling-the-changes) and [(19.2.9)](#equation-iterating-countable-sums-with-a-uniform-tail-counting-batches-and-controlling-the-changes-2), every root at $\psi$ has modulus at most $2d_0<\Delta$. This is impossible for $\psi\in C_Y\cap K_g$, with $C_Y$ the closure of evaluations, because $\max(|g|,\max_i|b_i|)\ge\Delta$ there. Hence $T>1$ on that set. Since $T(\chi)<1$, [Lemma 6.6.2](structured-data-and-the-singular-reduction.md#lemma-an-isolated-part-of-a-principal-zero-set) gives a character on $K_g$ with $T=1$, as required.

By [(19.2.8)](#equation-iterating-countable-sums-with-a-uniform-tail-counting-batches-and-controlling-the-changes) the total number of activations is bounded by $(m-1)\sum_{l=0}^D\prod_{j<l}M_j$. This rules out an infinite sequence of selections inside processing. Every change forces at least one selection. The ability to continue therefore contradicts the bound. This proves [(19.2.2)](#equation-iterating-countable-sums-with-a-uniform-tail-assertion-2).

<a id="part-iterating-countable-sums-with-a-uniform-scope-and-remaining-issue"></a>

#### (vi) Scope and remaining issue

There is also a version with errors. Choose the bounds in [(19.2.6)](#equation-iterating-countable-sums-with-a-uniform-tail-choice-of-constants-and-procedure) from the top down with $\kappa_l=\kappa(h_l/2)$. At each internal node allow $A=\sum a_j+E_A$ with $\|E_A\|_\infty\le h_l/2$, keeping [(19.2.1)](#equation-iterating-countable-sums-with-a-uniform-tail-assertion) on the children. Retain the definition of $B_A$ as a finite subtraction. Whenever selection is required, the remaining sum has character value of modulus at least $h_l/2$. Every increment calculation is unchanged. At terminals it suffices to have the uniform partition bounds at the one tolerance $d_D/8$ used in [(19.2.5)](#equation-iterating-countable-sums-with-a-uniform-tail-preserving-finitely-many-values-in-a). These bounds are included in the dependence of $C$.

This proof needs a single unrestricted scalar in order to use the clopen-set lemma on a principal zero set. Only finite lists of active values are transferred, and the size of all such lists is bounded before the sequence of rows. The argument gives no bound independent of depth or of a degenerating tail modulus. A test for coverage is to ask whether every scalar Schur family admits such representations, possibly after a fixed small uniform perturbation. The one-level obstruction of [§6.6(xi)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-can-one-pass-to-general-data-by-density)–[§6.6(xv)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-building-the-test-function) must be checked anew for nesting, since a child can itself vary in subsequent limits.

<a id="proposition-connected-lifts-detected-by-a-summable-family"></a>

### Proposition 19.2.2. Connected lifts detected by a summable family

We describe a way to propagate constancy on connected sets through a countable sum. We also obtain an exact nonzero-index lifting result without any uniform tail. The scalar product argument develops [§6.6(iv)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-an-isolated-part-of-a-principal-zero-set), [(6.6.5)](structured-data-and-the-singular-reduction.md#equation-iteration-and-the-obstruction-to-density-detecting-a-term-without-interchanging-a)–[(6.6.6)](structured-data-and-the-singular-reduction.md#equation-iteration-and-the-obstruction-to-density-detecting-a-term-without-interchanging-a-2) and [Proposition 19.2.1(ii)](#part-iterating-countable-sums-with-a-uniform-two-uniform-bounds-for-characters). No connectedness of the full maximal ideal space is assumed.

<a id="part-connected-lifts-detected-by-a-summable-the-nonzero-values-above-a-character"></a>

#### (i) The nonzero values above a character

Let $X$ be a countable disjoint union of open sets in a polydisk, $B=H^\infty(X)$, $B'=H^\infty(X\times\mathbb N)=\ell^\infty(B)$. Write $\pi:M(B')\to M(B)$ for restriction to the diagonal copy of $B$. In particular these are compact Hausdorff spaces. Let $a=(a_j)\in B'$ with $\sum_j|a_j(x)|\le K$ pointwise. Define

$$
P_a(t)=\prod_j(1-t a_j)\in B,\qquad
        P_{\chi,a}(t)=\chi(P_a(t)).
$$

 Both are entire with norm bound $e^{K|t|}$ and value one at zero, by pointwise products, normal families and the parameter Cauchy estimate as in [§6.6(iv)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-an-isolated-part-of-a-principal-zero-set). The following hold.

<a id="equation-connected-lifts-detected-by-a-summable-family-the-nonzero-values-above-a-character"></a>

$$
\{\psi(a):\pi\psi=\chi\}\setminus\{0\}
                  =\{1/t:P_{\chi,a}(t)=0\}.
\tag{19.2.10}
$$

 For every $r>0$, only finitely many **characters** over $\chi$ have $|\psi(a)|\ge r$. At each $\psi$ with $\psi(a)\ne0$, the map $\pi$ is open in the sense that every neighborhood of $\psi$ maps onto a neighborhood of $\pi\psi$ or a larger set.

For the forward implication in [(19.2.10)](#equation-connected-lifts-detected-by-a-summable-family-the-nonzero-values-above-a-character) factor $P_a(t)=(1-t a_j)\prod_{k\ne j}(1-t a_k)$ in the $j$-th copy. The complementary products have uniform bounds, so the factorization holds in $B'$. For the converse take any zero $t_0$. Apply [(6.6.6)](structured-data-and-the-singular-reduction.md#equation-iteration-and-the-obstruction-to-density-detecting-a-term-without-interchanging-a-2) to this product. More explicitly, the functional

$$
\Lambda_t(H)=\chi\left(\sum_j a_j H_j\prod_{k\ne j}(1-t a_k)\right)
$$

 has norm at most $K e^{K|t|}$ and is entire. On $\mathbf1$ it equals $-P'_{\chi,a}(t)$. At a zero of multiplicity $l$, its first nonzero derivative at $t_0$ has order less than $l$. This derivative annihilates both $(\ker\chi)B'$ and $(1-t_0a)B'$ by differentiating $\Lambda_t((1-ta)H)=P_{\chi,a}(t)\chi(\sum a_jH_j)$. Thus the generated ideal is proper, giving the claimed extension by the maximal ideal theorem.

For finiteness, take any finite list of distinct lifts with the same nonzero value $\lambda$. Choose $H\in B'$ separating these characters by a linear combination of finitely many separating functions, avoiding finitely many proper hyperplanes. Apply [(19.2.10)](#equation-connected-lifts-detected-by-a-summable-family-the-nonzero-values-above-a-character) to $a(1+sH)$. For every sufficiently small nonzero $s$, these characters give distinct reciprocal zeros near $1/\lambda$. The products converge in norm on compact parameter disks to $P_a$ as $s\to0$, by telescoping the pointwise products and using the absolute sum bound. Rouché's theorem bounds the size of the list by the multiplicity at $1/\lambda$. Only finitely many such zeros have $|t|\le1/r$.

To prove openness, fix $\psi$ over $\chi$, $\lambda=\psi(a)\ne0$. Choose $H$ separating all lifts over $\chi$ with $|\psi'(a)|\ge|\lambda|/2$. For a sufficiently small nonzero $s$, the value $\mu=\psi(b)$ of $b=a(1+sH)$ occurs only at $\psi$ over $\chi$. Indeed take $|s|\|H\|<1/4$, and avoid finitely many coincidences. Given an open neighborhood $V$ of $\psi$, compactness gives neighborhoods of $\chi,\mu$ whose product misses the image of $M(B')\setminus V$ under $(\pi,\widehat b)$. For all $\chi'$ sufficiently near $\chi$, $P_{\chi',b}$ has a zero close enough to $1/\mu$ by Rouché. Convergence of these functions is uniform on compact sets by norm continuity of $P_b$ and finite nets. Now use [(19.2.10)](#equation-connected-lifts-detected-by-a-summable-family-the-nonzero-values-above-a-character) for $b$. All these arguments apply on restriction to the inverse image of any compact subset of $M(B)$.

<a id="part-connected-lifts-detected-by-a-summable-preserving-additional-domain-restrictions"></a>

#### (ii) Preserving additional domain restrictions

Suppose $\chi$ has a lift to $M(H^\infty(Y))$, with $Y\to X$ given by copies of inclusions. Then **each** $\psi$ over $\chi$ with $\psi(a)\ne0$ has a lift to $M(H^\infty(Y\times\mathbb N))$ under the corresponding copy map. Indeed take $b,\mu$ separating that lift as in [Proposition 19.2.2(i)](#part-connected-lifts-detected-by-a-summable-the-nonzero-values-above-a-character). The characteristic product for $b$ on the new domains is the restriction of the original product. It still has character value zero at $1/\mu$ at any prescribed lift of $\chi$ to $Y$. Apply [(19.2.10)](#equation-connected-lifts-detected-by-a-summable-family-the-nonzero-values-above-a-character) there. Restriction of the result to $B'$ gives precisely $\psi$ by uniqueness. This proves the assertion even with a specified old-domain character. No surjectivity of a general restriction map on spectra was used.

<a id="part-connected-lifts-detected-by-a-summable-propagating-a-value-across-a-continuum"></a>

#### (iii) Propagating a value across a continuum

Let $C\subset M(B)$ be nonempty, compact and connected. Fix $\psi\in\pi^{-1}(C)$ with $\psi(a)\ne0$. For $0<r<|\psi(a)|$, let $D$ be the connected component containing $\psi$ of $E_r=\pi^{-1}(C)\cap\{|\widehat a|\ge r\}$. Then

<a id="equation-connected-lifts-detected-by-a-summable-family-propagating-a-value-across-a-continuum"></a>

$$
D\cap\{|\widehat a|=r\}=\varnothing
                  \quad\Longrightarrow\quad \pi D=C .
\tag{19.2.11}
$$

 In a compact Hausdorff space a component is the intersection of its clopen neighborhoods. Indeed the intersection of the clopen neighborhoods of a point is connected. Otherwise separate its two nonempty compact pieces by disjoint open sets and choose a finite intersection of those clopen neighborhoods contained in their union by compactness. Intersecting with the open set of the piece containing the point produces a smaller clopen neighborhood missing the other piece. This is impossible.

Under the left side of [(19.2.11)](#equation-connected-lifts-detected-by-a-summable-family-propagating-a-value-across-a-continuum) there is therefore a clopen neighborhood of $D$ in $E_r$ missing the boundary $|\widehat a|=r$. It is open in $\pi^{-1}(C)$. Every smaller clopen neighborhood has open image in $C$ by [Proposition 19.2.2(i)](#part-connected-lifts-detected-by-a-summable-the-nonzero-values-above-a-character), hence projects onto $C$ by compactness and connectedness. Intersect inside each fiber using compactness to conclude [(19.2.11)](#equation-connected-lifts-detected-by-a-summable-family-propagating-a-value-across-a-continuum).

In particular, if $\widehat a$ is constant on each compact connected subset of $\pi^{-1}(C)$, then each nonzero value at any lift persists over **all** of $C$, on a compact connected set of lifts with this value. Moreover,

<a id="equation-connected-lifts-detected-by-a-summable-family-propagating-a-value-across-a-continuum-2"></a>

$$
P_{\chi,a}\ \text{has the same zeros with the same
                         multiplicities for every }\chi\in C.
\tag{19.2.12}
$$

 The set assertion follows by [(19.2.10)](#equation-connected-lifts-detected-by-a-summable-family-the-nonzero-values-above-a-character)–[(19.2.11)](#equation-connected-lifts-detected-by-a-summable-family-propagating-a-value-across-a-continuum). Around each zero take a circle separating it from the rest of this common set. Its multiplicity is locally constant by Rouché and hence constant on $C$.

<a id="part-connected-lifts-detected-by-a-summable-sums-and-the-possible-loss-in-the-first-derivative"></a>

#### (iv) Sums and the possible loss in the first derivative

Under the constancy assumption of [Proposition 19.2.2(iii)](#part-connected-lifts-detected-by-a-summable-propagating-a-value-across-a-continuum), for every $\chi,\chi_0\in C$ there is a scalar $b$ such that

<a id="equation-connected-lifts-detected-by-a-summable-family-sums-and-the-possible-loss-in"></a>

$$
P_{\chi,a}(t)=e^{bt}P_{\chi_0,a}(t),\qquad
 b=\chi_0\left(\sum a_j\right)-\chi\left(\sum a_j\right).
\tag{19.2.13}
$$

 If in addition

<a id="equation-connected-lifts-detected-by-a-summable-family-sums-and-the-possible-loss-in-2"></a>

$$
\sup_{x\in X}\sum_{|a_j(x)|<s}|a_j(x)|\to0
                                  \qquad(s\downarrow0),
\tag{19.2.14}
$$

 then $b=0$. Thus the sum is constant on $C$.

Here is an elementary proof. By [(19.2.12)](#equation-connected-lifts-detected-by-a-summable-family-propagating-a-value-across-a-continuum-2) take an entire logarithm $L$ of the quotient with $L(0)=0$. On $|t|=R$ the two logarithms of moduli separately have upper bound $KR$ and mean at least zero by subharmonicity, using radii missing zeros. Each has absolute first mean at most $2KR$, so the first mean of $|\Re L|$ is at most $4KR$. The $n$-th Taylor coefficient of $L$, $n\ge1$, is bounded in modulus by $8KR^{1-n}$ by Fourier integration. This gives $L=bt$. Differentiate at zero to obtain [(19.2.13)](#equation-connected-lifts-detected-by-a-summable-family-sums-and-the-possible-loss-in). With [(19.2.14)](#equation-connected-lifts-detected-by-a-summable-family-sums-and-the-possible-loss-in-2) the upper bound $KR$ is replaced by $o(R)$ by the split in [Proposition 19.2.1(ii)](#part-iterating-countable-sums-with-a-uniform-two-uniform-bounds-for-characters), so the first coefficient also vanishes. Without [(19.2.14)](#equation-connected-lifts-detected-by-a-summable-family-sums-and-the-possible-loss-in-2), the same proof still gives constancy of all $\chi(\sum a_j^k)$, $k\ge2$, by the power series of the logarithm near zero.

The possible loss in [(19.2.13)](#equation-connected-lifts-detected-by-a-summable-family-sums-and-the-possible-loss-in) is real for general test sets. On $X=\mathbb D\times\mathbb N$ take $a_j(z,n)=z/n$ for $j\le n$, zero otherwise. For $x\in[-1/2,1/2]$ consider the character $\chi_x$ given by evaluation at $(x,n)$ followed by a fixed free ultrafilter limit in $n$. This is a continuous family by interior Cauchy estimates. Its products are $e^{-xt}$, with no zeros, so every lift has $a$-value zero by [(19.2.10)](#equation-connected-lifts-detected-by-a-summable-family-the-nonzero-values-above-a-character). Yet $\chi_x(\sum a_j)=x$. This example lies in the closure of evaluations and says nothing against the corona theorem.

<a id="part-connected-lifts-detected-by-a-summable-application-to-a-sufficient-criterion"></a>

#### (v) Application to a sufficient criterion

Take $X$ a countable union of full bidisks. Write $U_X$ for the complement in $M(B)$ of the closure of point evaluations. Call a bounded scalar function on $X$ rigid here if its character value is constant on every compact connected subset of $U_X$.

A family of scalar bidisk functions will be called uniformly rigid if assembling any countable sequence from the family gives this property. The criterion is stable under fixed sums and products of uniformly bounded families and under uniform approximation. By [Proposition 19.2.2(iv)](#part-connected-lifts-detected-by-a-summable-sums-and-the-possible-loss-in-the-first-derivative) it is also stable under [(19.2.1)](#equation-iterating-countable-sums-with-a-uniform-tail-assertion) sums with uniformly rigid children. Indeed $X\times\mathbb N$ is another countable union and $\pi^{-1}(U_X)\subset U_{X\times\mathbb N}$ by continuity and preservation of evaluations. This works recursively, including sums of different types at any fixed number of levels.

If all but one entry $g$ of a row on $X$ are rigid and the finite row has a positive uniform gap, there is a bounded holomorphic inverse on $X$. Suppose a character $\chi$ kills the row. Let $b$ denote the other entries, and take a threshold $t$ strictly between zero and the Euclidean gap. The compact set

$$
E=\{\psi:\psi(g)=0,\ |\psi(b)|\le t\}
$$

 lies in $U_X$. Its component at $\chi$ has $b$-value zero throughout. A clopen neighborhood of that component in $E$ misses $|\psi(b)|=t$ by [Proposition 19.2.2(iii)](#part-connected-lifts-detected-by-a-summable-propagating-a-value-across-a-continuum). It is therefore also clopen in the full zero set of $g$. This contradicts [Lemma 6.6.2](structured-data-and-the-singular-reduction.md#lemma-an-isolated-part-of-a-principal-zero-set). The uniform budget for families follows by taking a sequence of examples, exactly as in [Proposition 19.2.1](#proposition-iterating-countable-sums-with-a-uniform-tail-at-zero). For closed-bidisk parents in the algebra the usual dilation and correction give algebra inverses.

In particular for the unrestricted problem it would suffice to prove that $U_X$ has no nonsingleton compact connected subset, for a countable disjoint union of bidisks. Conversely if the unrestricted uniform theorem holds, then $U_X$ is empty. Indeed every finite bounded holomorphic row on the union with a uniform gap can be solved by dilation on each copy and then normal limits with a common bound. Every character outside the closure of evaluations would supply a finite row with a gap by subtracting its values on finitely many functions defining a neighborhood.

The first task in using this criterion is to prove rigidity for adaptive disk observations even when the labels change the next parameter. Formula [(19.2.11)](#equation-connected-lifts-detected-by-a-summable-family-propagating-a-value-across-a-continuum) supplies a lift for a detected branch, but requires a reason why the component cannot hit its threshold. The separate issue of passing through an unrestricted sum remains because of [(19.2.13)](#equation-connected-lifts-detected-by-a-summable-family-sums-and-the-possible-loss-in).

<a id="theorem-character-localization-for-finite-state-feedback"></a>

### Theorem 19.2.3. Character localization for finite-state feedback

We treat the normalized tests left open in [Proposition 19.1.4(v)](#part-contractive-words-rational-slices-and-one-checks-and-the-unproved-step) by a localization at a character. This gives uniform division for one unrestricted scalar and boundedly many finite-state feedback entries, including arbitrary output automorphisms. The number of states is fixed. We do not prove a common partition tree as in [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2).

<a id="part-character-localization-for-finite-state-feedback-families-and-result"></a>

#### (i) Families and result

Work on the bidisk. Use [Lemma 19.1.3(i)](#part-iterating-the-scalar-level-extension-by-the-assertion-and-a-recursive-class-of-parameters)–[Lemma 19.1.3(v)](#part-iterating-the-scalar-level-extension-by-proof-of-division), [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class)–[(19.1.21)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices-2) and the words of [Proposition 19.1.4(i)](#part-contractive-words-rational-slices-and-one-setup-and-use-of-the-estimates)–[Proposition 19.1.4(ii)](#part-contractive-words-rational-slices-and-one-scalar-coefficients-of-contractive-words), [(19.1.24)](#equation-contractive-words-rational-slices-and-one-state-setup-and-use-of-the-estimates)–[(19.1.25)](#equation-contractive-words-rational-slices-and-one-state-setup-and-use-of-the-estimates-2). A word is a product of a bounded number of Hilbert space contractions $T_i(q_i)$, each holomorphic in one admitted parameter on application to each fixed input. Parameters can recur and have the uniform order and family bounds in [Lemma 19.1.3](#lemma-iterating-the-scalar-level-extension-by-removing-lower-order-parameters). Constant contractions are allowed. Assume the input and output spaces are $\mathbb C\oplus\mathbb C^k$, with arbitrary intermediate Hilbert dimensions. Write

<a id="equation-character-localization-for-finite-state-feedback-families-and-result"></a>

$$
W=\begin{pmatrix}a&b\\c&d\end{pmatrix},\qquad
       U=a+b(I-d)^{-1}c .
\tag{19.2.15}
$$

 Assume $I-d$ is invertible pointwise on the open bidisk. No inverse norm bound or pole separation is assumed. The state equation $s=(I-d)^{-1}c$ gives $W(1,s)^t=(U,s)^t$ in block notation, hence $|U|\le1$. States may be padded by zeros using constant isometries and projections. For $k=0$ the output is just the scalar word coefficient. Set $\phi_t(v)=(v-t)/(1-\bar t v)$.

**Division theorem.** Let $F=[g,J]$ have fixed finite length $m$ and $\delta\le |F|\le1$ in Euclidean norm, with $g$ arbitrary scalar. Suppose each entry of $J$ is $\phi_t(U)$ for any $t\in\mathbb D$ and [(19.2.15)](#equation-character-localization-for-finite-state-feedback-families-and-result), allowing independent choices with the same bounds. Then $FG=1$ with a uniformly bounded holomorphic column, depending only on $m,\delta$, the word and parameter bounds, and an upper bound on $k$. More generally $J$ can be approximated in uniform Euclidean norm with error $\epsilon_0<\delta/2$ by entries formed by boundedly many sums and products of such functions with uniformly bounded scalar coefficients. In that case include the operation bounds and $\epsilon_0$ in the dependence. For bidisk algebra parents require the gap on the **closed bidisk**. The algebra conclusion follows by radial dilation and scalar correction as in [Lemma 19.1.3(i)](#part-iterating-the-scalar-level-extension-by-the-assertion-and-a-recursive-class-of-parameters), with cost at most twice the holomorphic bound.

The main assertion is a stronger localization property. Use countable disjoint unions $Y\subset Y^+$ of pairs $X\Subset_* X'$ from [Lemma 19.1.3(ii)](#part-iterating-the-scalar-level-extension-by-domains-disk-integration-and-choices), with the stated uniform bounds on list lengths, parameters, partition constants and positive threshold gaps. The empty restrictions are allowed. A function on a union is a list of functions, one per copy. At every stage the maps from new pairs to old pairs are copies of inclusions with smaller sets mapping into the preceding **larger** domains, and likewise for larger sets. Finite lists to be preserved are bounded holomorphic on those larger domains, so can always be restricted again. A character means a nonzero multiplicative linear functional on $H^\infty(Y)$.

Say that a bounded family $f$ has the localization property if the following holds. For each such pair, character $\chi$, finite list of additional bounded holomorphic functions on $Y^+$, and $\epsilon>0$, there are new paired unions $Z\subset Z^+$ and a character $\chi'$ on $H^\infty(Z)$ preserving the values of $f$ and the entire additional list exactly, and

<a id="equation-character-localization-for-finite-state-feedback-families-and-result-2"></a>

$$
|f-\chi(f)|<\epsilon\quad\text{on } Z^+.
\tag{19.2.16}
$$

 The prescribed functions $f$ are defined on $Y^+$ and may differ on every copy. The new pairs have uniform bounds for each fixed invocation, so a finite number of such operations can be composed. Constants may change at successive invocations.

**Localization.** For each fixed $k$, the family $\phi_t(U)$ in [(19.2.15)](#equation-character-localization-for-finite-state-feedback-families-and-result) has [(19.2.16)](#equation-character-localization-for-finite-state-feedback-families-and-result-2), with no dependence on $t$. The proof proceeds by induction on the state count. The parameters and words of [Proposition 19.1.4](#proposition-contractive-words-rational-slices-and-one-state-feedback) are used at the bottom of the induction. The finite-dimensional state spaces enter through scalar compressions at the other steps.

<a id="part-character-localization-for-finite-state-feedback-inputs-to-localization"></a>

#### (ii) Inputs to localization

We use the following two operations. The first is [Proposition 19.2.1(iii)](#part-iterating-countable-sums-with-a-uniform-preserving-finitely-many-values-in-a-localization), [(19.2.5)](#equation-iterating-countable-sums-with-a-uniform-tail-preserving-finitely-many-values-in-a), and the second is [§6.6(iv)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-an-isolated-part-of-a-principal-zero-set), [Lemma 6.6.3](structured-data-and-the-singular-reduction.md#lemma-detecting-a-term-without-interchanging-a-sum), [(6.6.5)](structured-data-and-the-singular-reduction.md#equation-iteration-and-the-obstruction-to-density-detecting-a-term-without-interchanging-a)–[(6.6.6)](structured-data-and-the-singular-reduction.md#equation-iteration-and-the-obstruction-to-density-detecting-a-term-without-interchanging-a-2), also used in [(19.2.4)](#equation-iterating-countable-sums-with-a-uniform-tail-two-uniform-bounds-for-characters-2).

1. A family with the absolute oscillation estimate of [Proposition 19.1.4(i)](#part-contractive-words-rational-slices-and-one-setup-and-use-of-the-estimates) on the ambient bidisks has [(19.2.16)](#equation-character-localization-for-finite-state-feedback-families-and-result-2). Indeed form a row from $f-\chi(f)$ and the differences of every function in the additional list from its character value. This row has no bounded solution on $Y$. On the large cells of an oscillation tree at accuracy $\epsilon/4$, retain the cells meeting $|f-\chi(f)|<\epsilon/2$, with nonempty smaller cells obtained by tightening all thresholds as in [(19.2.5)](#equation-iterating-countable-sums-with-a-uniform-tail-preserving-finitely-many-values-in-a). The discarded cells have a bounded reciprocal on the indicated entry. If the full row were solvable on the union of the retained smaller cells, removal of the partitions by [Lemma 19.1.3](#lemma-iterating-the-scalar-level-extension-by-removing-lower-order-parameters) would give a bounded solution on $Y$. Thus a character on the retained union annihilates that full row by the maximal ideal theorem, while [(19.2.16)](#equation-character-localization-for-finite-state-feedback-families-and-result-2) holds on the larger retained cells. In particular $k=0$ follows from [Proposition 19.1.4(ii)](#part-contractive-words-rational-slices-and-one-scalar-coefficients-of-contractive-words), which uses the tensor powers of the original contractions with the absolutely summable coefficients of $\phi_t$.

2. If $a_j\in H^\infty(Y)$ have $\sum_j |a_j|^p\le K$ pointwise for fixed $0<p<1$ and $|\chi(\sum_j a_j)|\ge l>0$, passage to countably many copies indexed by $j$ gives a character extending $\chi$ on all old functions and seeing the indexed function $(a_j)_j$ with modulus at least $\kappa(l,K,p)>0$. Copy the larger domains with the same labels. The proof in [§6.4](structured-data-and-the-singular-reduction.md#section-a-singular-inner-function-and-a-complementary-idempotent) uses the entire product $\prod_j(1-\zeta a_j)$, of norm at most $\exp(C_pK|\zeta|^p)$. After applying $\chi$, the logarithm derivative at zero forces a zero in a bounded disk by the half-plane Schwarz estimate. The inserted-sum identity [(6.6.6)](structured-data-and-the-singular-reduction.md#equation-iteration-and-the-obstruction-to-density-detecting-a-term-without-interchanging-a-2) at that zero, using the first nonzero derivative in the case of multiplicity, gives the lifted character. This argument permits sums which converge pointwise without convergence in the uniform norm.

In addition we can restrict to subcollections selected by a characteristic function with character value one, since this is an idempotent. The character descends by zero extension of functions on the selected subcollection. Any bounded constant list $b$, constant on each copy, has [(19.2.16)](#equation-character-localization-for-finite-state-feedback-families-and-result-2) by this rule. The subcollection on which $|b-\chi(b)|\ge\epsilon$ cannot have characteristic function of value one since $b-\chi(b)$ has a bounded reciprocal there. The same operation works for a finite number of constants. Finite sums and products of uniformly bounded families with [(19.2.16)](#equation-character-localization-for-finite-state-feedback-families-and-result-2) again have [(19.2.16)](#equation-character-localization-for-finite-state-feedback-families-and-result-2). Apply it successively at sufficiently small fixed accuracies, preserving every needed value at every step. All additional restrictions or repeated copies retain earlier pointwise bounds on the new larger domains.

For later use put $g_h(A)=h/(h+A)$ for $h>0$ and $\Re A\ge0$. When $A=1-P$ for an output of a smaller state count, $g_h(A)$ has [(19.2.16)](#equation-character-localization-for-finite-state-feedback-families-and-result-2) by induction, even for arbitrary positive $h$ varying from copy to copy. Indeed

<a id="equation-character-localization-for-finite-state-feedback-inputs-to-localization"></a>

$$
r=(1+h)^{-1},\qquad
         g_h(1-P)=\frac{1+r\phi_r(P)}{1+r}.
\tag{19.2.17}
$$

 The two coefficients are bounded. Whenever some auxiliary expressions on the old larger domains are needed later, include them in the finite lists. We only preserve bounded expressions, never unbounded state vectors.

<a id="part-character-localization-for-finite-state-feedback-two-scales-chosen-by-the-character"></a>

#### (iii) Two scales chosen by the character

For any nowhere zero $A$ with $\Re A\ge0$, on the smaller domains one has

<a id="equation-character-localization-for-finite-state-feedback-two-scales-chosen-by-the-character"></a>

$$
1=\sum_{h=2^j,\ j\in\mathbb Z}
       \big(g_h(A)-g_{h/2}(A)\big),\qquad
   g_h-g_{h/2}=\frac{g_h(1-g_h)}{2-g_h}.
\tag{19.2.18}
$$

 The sum telescopes pointwise. Its summands are bounded by $\min(|A|/h,h/(2|A|))$, by the formula $hA/((h+A)(h+2A))$. Their $3/4$ powers therefore have a uniformly bounded sum. The second operation of [Theorem 19.2.3(ii)](#part-character-localization-for-finite-state-feedback-inputs-to-localization) yields a copy-dependent $h$ such that at the new character, again denoted by $\chi$,

<a id="equation-character-localization-for-finite-state-feedback-two-scales-chosen-by-the-character-2"></a>

$$
|\chi(g_h(A))|\ge\kappa,\qquad
           |1-\chi(g_h(A))|\ge\kappa
\tag{19.2.19}
$$

 for an absolute $0<\kappa<1/2$. This follows from [(19.2.18)](#equation-character-localization-for-finite-state-feedback-two-scales-chosen-by-the-character), since $\|g_h\|,\|1-g_h\|\le1$ and $|2-\chi(g_h)|\ge1$. There is no application of a character termwise to the series.

Now suppose $k\ge1$. On each copy rotate the external output of $W$ by a unimodular constant $\gamma$ so that $\gamma t=|t|$, using $\gamma=1$ for $t=0$. Write $P=\gamma U$, $r=|t|$, so $\phi_t(U)=\bar\gamma\phi_r(P)$. Keep this target in the finite lists. Eliminate $k-1$ of the states, leaving a contraction

$$
V=\begin{pmatrix}a_0&b_0\\c_0&d_0\end{pmatrix},
       \qquad P=a_0+b_0(1-d_0)^{-1}c_0 .
$$

 The eliminated state subblock has no eigenvalue one, since a fixed vector for that compression would be sent by the whole state contraction to itself, with zero orthogonal component by the norm inequality. The contraction assertion follows as for [(19.2.15)](#equation-character-localization-for-finite-state-feedback-families-and-result), with a two-dimensional external input. The remaining $1-d_0$ is nowhere zero by the Schur complement identity for $I-d$. For each unit vector $e\in\mathbb C^2$, constant on a copy, $e^*V e$ is a transfer of $k-1$ states. Precompose the original rotated word by the inclusion of that external line and postcompose by its projection, leaving all $k-1$ internal coordinates unchanged. The remaining word has uniformly bounded length, irrespective of the vector. This applies also to $d_0$.

Put

$$
A=1-d_0,\qquad S=1-P,\qquad M=I-V .
$$

 Both scalar real parts are nonnegative, and $M$ is accretive since $V$ is a contraction. On copies where $S\equiv0$ the target is a constant. Split off this case by the idempotent rule of [Theorem 19.2.3(ii)](#part-character-localization-for-finite-state-feedback-inputs-to-localization). On the other copies $S$ is nowhere zero by the scalar maximum principle on the ambient bidisk.

Apply [(19.2.18)](#equation-character-localization-for-finite-state-feedback-two-scales-chosen-by-the-character)–[(19.2.19)](#equation-character-localization-for-finite-state-feedback-two-scales-chosen-by-the-character-2) to $A$. By [(19.2.17)](#equation-character-localization-for-finite-state-feedback-inputs-to-localization) and induction, localize $g_h(A)$ at accuracy $\kappa/2$. On the resulting larger domains,

<a id="equation-character-localization-for-finite-state-feedback-two-scales-chosen-by-the-character-3"></a>

$$
\kappa/2\le |A|/h\le 2/\kappa
\tag{19.2.20}
$$

 by $|A|/h=|1-g_h(A)|/|g_h(A)|$. Next apply [(19.2.18)](#equation-character-localization-for-finite-state-feedback-two-scales-chosen-by-the-character)–[(19.2.19)](#equation-character-localization-for-finite-state-feedback-two-scales-chosen-by-the-character-2) to $S$, denoting the selected scale by $\sigma$. Preserve the resulting value of $g_\sigma(S)$ on all subsequent steps. At this stage [(19.2.19)](#equation-character-localization-for-finite-state-feedback-two-scales-chosen-by-the-character-2) for $S$ holds only at the character. We have made no localization assumption on $P$.

<a id="part-character-localization-for-finite-state-feedback-selecting-an-approximate-state"></a>

#### (iv) Selecting an approximate state

Let $x=c_0/A,\ y=b_0/A$. These quotients are holomorphic but need not be uniformly bounded. The two vectors $(1,x)^t$, $(0,1)^t$ put $M$ by congruence into the form

$$
\begin{pmatrix} S&A(\bar x-y)\\0&A\end{pmatrix}.
$$

 Indeed $M(1,x)^t=(S,0)^t$. Positivity of the Hermitian part gives

$$
|A|^2|\bar x-y|^2\le4\Re S\,\Re A .
$$

 For the absolute constant $\lambda=\kappa/64$, use the following normalized quantities on the larger domains from [Theorem 19.2.3(iii)](#part-character-localization-for-finite-state-feedback-two-scales-chosen-by-the-character):

$$
q=S/\sigma,\qquad
       u=\sqrt{\lambda h/\sigma}\, x,\qquad
       v=\sqrt{\lambda h/\sigma}\, y,\qquad B=A/(\lambda h).
$$

 They are analytic on each copy. By [(19.2.20)](#equation-character-localization-for-finite-state-feedback-two-scales-chosen-by-the-character-3)

<a id="equation-character-localization-for-finite-state-feedback-selecting-an-approximate-state"></a>

$$
|v-\bar u|^2\le\tfrac18\Re q,\qquad
          0<\kappa/(2\lambda)\le |B|\le 2/(\kappa\lambda).
\tag{19.2.21}
$$

 Only $B$ and its reciprocal are known bounded at this point.

For a fixed $\alpha\in\mathbb C$ put

$$
D_\alpha=1+q+(u-\alpha)(v-\bar\alpha),\qquad
       H_\alpha=D_\alpha^{-2}.
$$

 Writing $X=u-\alpha,\ Y=v-\bar\alpha$, [(19.2.21)](#equation-character-localization-for-finite-state-feedback-selecting-an-approximate-state) gives

<a id="equation-character-localization-for-finite-state-feedback-selecting-an-approximate-state-2"></a>

$$
\begin{aligned}
    \Re D_\alpha&\ge 1+\tfrac12\Re q+\tfrac12|X|^2,\\
    |X|^2+|Y|^2+|q|&\le C |D_\alpha| .
 \end{aligned}
\tag{19.2.22}
$$

 For the first line use $\Re(XY)\ge |X|^2/2-|Y-\bar X|^2/2$. For the second bound $|Y|^2$ by $2|X|^2+2|v-\bar u|^2$, then use $q=D_\alpha-1-XY$. In particular $H_\alpha$ is bounded and holomorphic in the bidisk variables, with

$$
|H_\alpha|\le C (1+|u-\alpha|^2)^{-2}.
$$

Here is the integral that detects a relevant index, using ordinary planar area. Pointwise on every larger domain,

<a id="equation-character-localization-for-finite-state-feedback-selecting-an-approximate-state-3"></a>

$$
\frac1\pi\int_{\mathbb C} H_\alpha\,dA(\alpha)
                    =\frac1{1+q}=g_\sigma(S).
\tag{19.2.23}
$$

 To see this use $D^{-2}=\int_0^\infty s e^{-sD}\,ds$, justified in the double integral by [(19.2.22)](#equation-character-localization-for-finite-state-feedback-selecting-an-approximate-state-2), which gives an integrable bound after integration in $\alpha$ and then $s$. For fixed $s>0$,

$$
\int_{\mathbb C}
          e^{-s(u-\alpha)(v-\bar\alpha)}\,dA(\alpha)=\pi/s .
$$

 This follows by translating $\alpha=u+\beta$, leaving the Gaussian $e^{-s|\beta|^2}$ times $e^{s\beta(v-\bar u)}$. The latter has angular mean one at every radius and the product is absolutely integrable. The $s$-integral now gives [(19.2.23)](#equation-character-localization-for-finite-state-feedback-selecting-an-approximate-state-3).

For a mesh $0<\eta\le1$ put $\mathcal L_\eta=\eta(\mathbb Z+i\mathbb Z)$. We have the **uniform** bounds

<a id="equation-character-localization-for-finite-state-feedback-selecting-an-approximate-state-4"></a>

$$
\left|\,\frac{\eta^2}{\pi}\sum_{\alpha\in\mathcal L_\eta}H_\alpha
                  -g_\sigma(S)\,\right|\le C\eta,\qquad
       \sum_{\alpha\in\mathcal L_\eta}|H_\alpha|^{3/4}
                           \le C\eta^{-2}.
\tag{19.2.24}
$$

 In fact the real planar gradient in $\alpha$ has norm bounded by $C(|X|+|Y|)|D_\alpha|^{-3}\le C(1+|u-\alpha|^2)^{-5/2}$ by [(19.2.22)](#equation-character-localization-for-finite-state-feedback-selecting-an-approximate-state-2). On any square of side $\eta\le1$ the latter weight is comparable to its central value. Integrating the error between values at the center and across each square gives the first bound by integrability on the plane. The second follows by the same comparison for $(1+|u-\alpha|^2)^{-3/2}$.

Choose a fixed $\eta$ with $C\eta\le\kappa/2$ in [(19.2.24)](#equation-character-localization-for-finite-state-feedback-selecting-an-approximate-state-4). Then the character of the weighted sum has modulus at least $\kappa/2$, by [(19.2.19)](#equation-character-localization-for-finite-state-feedback-two-scales-chosen-by-the-character-2) for $S$ and the norm bound for the error. Use the second operation of [Theorem 19.2.3(ii)](#part-character-localization-for-finite-state-feedback-inputs-to-localization) on that sum to select a new copy-dependent $\alpha$ with

<a id="equation-character-localization-for-finite-state-feedback-selecting-an-approximate-state-5"></a>

$$
|\chi(H_\alpha)|\ge\kappa_1>0,
\tag{19.2.25}
$$

 where the character is again the lifted one. Here $\kappa_1$ is absolute after the fixed choice of $\eta$. This selection uses a bound on the entire sum at each point and the lifting lemma. It requires no a priori bound on the equilibrium $x$, and no exchange of the character with an integral or an infinite sum.

<a id="part-character-localization-for-finite-state-feedback-three-scalar-tests-recover-the-normalized-output"></a>

#### (v) Three scalar tests recover the normalized output

Use the selected $\alpha$ and the three values $\beta=\alpha,\alpha+1,\alpha+i$. Define

$$
e_\beta=\begin{pmatrix}1\\\sqrt{\sigma/(\lambda h)}\,\beta\end{pmatrix},
  \quad m_\beta=\sigma^{-1}e_\beta^*M e_\beta,\qquad
  R_\beta=(1+m_\beta)^{-1}.
$$

 The vectors can be arbitrarily large but are constant on each copy. With $\widehat e_\beta=e_\beta/\|e_\beta\|$,

<a id="equation-character-localization-for-finite-state-feedback-three-scalar-tests-recover-the-normalized"></a>

$$
R_\beta=g_{\sigma/\|e_\beta\|^2}
                       (1-\widehat e_\beta^* V\widehat e_\beta) .
\tag{19.2.26}
$$

 Thus these are bounded functions with [(19.2.16)](#equation-character-localization-for-finite-state-feedback-families-and-result-2) by the induction hypothesis and [(19.2.17)](#equation-character-localization-for-finite-state-feedback-inputs-to-localization). Direct expansion gives

<a id="equation-character-localization-for-finite-state-feedback-three-scalar-tests-recover-the-normalized-2"></a>

$$
m_\beta=q+B(u-\beta)(v-\bar\beta).
\tag{19.2.27}
$$

 In particular $|m_\beta|\le C_\kappa |D_\alpha|$ throughout the current larger domains by [(19.2.21)](#equation-character-localization-for-finite-state-feedback-selecting-an-approximate-state)–[(19.2.22)](#equation-character-localization-for-finite-state-feedback-selecting-an-approximate-state-2). Consequently $H_\alpha/R_\beta=H_\alpha(1+m_\beta)$ is bounded there in norm by an absolute constant. Multiplying before applying the character, [(19.2.25)](#equation-character-localization-for-finite-state-feedback-selecting-an-approximate-state-5) implies

<a id="equation-character-localization-for-finite-state-feedback-three-scalar-tests-recover-the-normalized-3"></a>

$$
|\chi(R_\beta)|\ge \kappa_2>0
\tag{19.2.28}
$$

 for all three values, uniformly. No unbounded $m_\beta$ was evaluated by the character.

Localize all three $R_\beta$ and $g_h(A)$ to an arbitrarily small fixed accuracy $\xi>0$ by induction, preserving these four values, $g_\sigma(S)$, the original target and all prescribed extra data. Take $\xi<\min(\kappa_2,\kappa)/2$. Now $m_\beta=R_\beta^{-1}-1$, $B=(g_h(A)^{-1}-1)/\lambda$ and $B^{-1}$ are bounded on the resulting larger domains, with uniform bounds. In the notation $X=u-\alpha,\ Y=v-\bar\alpha$, we have

<a id="equation-character-localization-for-finite-state-feedback-three-scalar-tests-recover-the-normalized-4"></a>

$$
\frac{m_{\alpha+1}-m_\alpha}{B}=1-X-Y,\qquad
  \frac{m_{\alpha+i}-m_\alpha}{B}=1+iX-iY,\qquad
  q=m_\alpha-BXY .
\tag{19.2.29}
$$

 The first two equations uniquely recover $X,Y$. They involve only their differences from the selected center, so the size of $\alpha$ has disappeared. Hence $q$ is bounded on the new larger domains. Further, it is within $C\xi$ of its value $q_*$ at the new character there, meaning the character on the corresponding smaller union. Indeed [(19.2.29)](#equation-character-localization-for-finite-state-feedback-three-scalar-tests-recover-the-normalized-4) expresses it using only the four localized bounded functions by a fixed number of arithmetic operations, with all denominators bounded below both pointwise and at the character by [(19.2.19)](#equation-character-localization-for-finite-state-feedback-two-scales-chosen-by-the-character-2), [(19.2.28)](#equation-character-localization-for-finite-state-feedback-three-scalar-tests-recover-the-normalized-3) and the restrictions. The error estimate follows by telescoping products and reciprocals. Its constants are absolute.

By the preserved [(19.2.19)](#equation-character-localization-for-finite-state-feedback-two-scales-chosen-by-the-character-2) for $S$, since $g_\sigma(S)=(1+q)^{-1}$, we have

$$
\kappa\le |q_*|\le1/\kappa,\qquad \Re q_*\ge0 .
$$

 The real part assertion follows from $\Re q\ge0$, since $q-z$ has bounded inverse for every $\Re z<0$. Reduce $\xi$ so $C\xi\le\kappa/2$. Pointwise $|q|\ge\kappa/2$, which also gives $\sigma\le4/\kappa$ on all remaining nonempty copies by $|S|\le2$. The last operation recovers the desired output. On the segment from $q_*$ to $q$, $|z|\ge\kappa/2$, $\Re z\ge0$, and

$$
\left|\frac{d}{dz}\phi_r(1-\sigma z)\right|
       =\frac{\sigma(1-r^2)}{|1-r+r\sigma z|^2}\le C_\kappa .
$$

 For $r\le1/2$ use the upper bound on $\sigma$. For $r>1/2$ use the denominator bound $(1-r)^2+r^2\sigma^2|z|^2$. Thus $\phi_t(U)=\bar\gamma\phi_r(1-\sigma q)$ is within $C'_\kappa\xi$ of a bounded constant per copy, $\bar\gamma\phi_r(1-\sigma q_*)$. Apply the constant-list rule of [Theorem 19.2.3(ii)](#part-character-localization-for-finite-state-feedback-inputs-to-localization) to the latter at accuracy $\epsilon/3$. Its character value differs from that of the target by at most $C'_\kappa\xi$. Taking $\xi$ small enough gives [(19.2.16)](#equation-character-localization-for-finite-state-feedback-families-and-result-2), preserving the original target value exactly. This proves the induction.

<a id="part-character-localization-for-finite-state-feedback-division-and-scope"></a>

#### (vi) Division and scope

Suppose the division bounds of [Theorem 19.2.3(i)](#part-character-localization-for-finite-state-feedback-families-and-result) fail. The case $m=1$ is immediate by the scalar gap, so assume $m\ge2$. Use a sequence with no uniform inverse on the disjoint union of bidisks. A character annihilates the entries of $F$. For an approximant $J_0$ as in [Theorem 19.2.3(i)](#part-character-localization-for-finite-state-feedback-families-and-result) let $v=\chi(J_0)$. The error gives $\|v\|\le\epsilon_0$, by testing scalar pairings against unit vectors and using $\chi(J)=0$. By the localization theorem and [Theorem 19.2.3(ii)](#part-character-localization-for-finite-state-feedback-inputs-to-localization) each entry of $J_0$ can be localized while preserving the values of $F,J_0$. Perform these finitely many operations, with accuracy $\tau/\sqrt{m-1}$ per entry, $0<\tau<\delta-2\epsilon_0$. On the final larger domains

$$
|J|\le 2\epsilon_0+\tau<\delta .
$$

 It follows that $g$ has a bounded reciprocal on the smaller union, contradicting its preserved character value zero. This establishes the claimed uniform inverse. For the algebra statement the row is continuous on the closed bidisk, so for each individual row dilating its bounded holomorphic column sufficiently close to radius one gives a pairing within $1/2$ of one uniformly on the closed bidisk. Division by this pairing gives the algebra bound. The radial choice need not be common to the rows.

In particular two feedback states are permitted without a basis assumption or scale comparison. The three tests in [(19.2.26)](#equation-character-localization-for-finite-state-feedback-three-scalar-tests-recover-the-normalized) are chosen **after** [(19.2.25)](#equation-character-localization-for-finite-state-feedback-selecting-an-approximate-state-5) on the index extension of the current character. They need not work at points which were discarded. The proof therefore does not promote the feedback output to a parameter satisfying [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2), which would permit a further arbitrary disk function and its partition. The inverse conclusion allows arbitrary fixed state counts with constants depending on the count. A realization of a general bidisk Schur function with growing state dimension does not give this hypothesis. One can ask whether the selection in [Theorem 19.2.3(iv)](#part-character-localization-for-finite-state-feedback-selecting-an-approximate-state) can be performed for a block of states with losses controlled by a summable size bound rather than by their number. No unrestricted estimate in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies), strict endpoint or full inverse theorem is claimed.

<a id="proposition-a-single-product-can-follow-the-coupled-samples"></a>

### Proposition 19.2.4. A single product can follow the coupled samples

This gives a negative answer to the conditional run estimate proposed at the end of [Proposition 19.1.7](#proposition-sharp-adaptive-coordinate-depth-on-the-lacunary-pairs), already for a product $z\beta(w)$. We use the partitions and orders of [Lemma 19.1.3(i)](#part-iterating-the-scalar-level-extension-by-the-assertion-and-a-recursive-class-of-parameters). All angular measures are normalized Haar.

<a id="part-a-single-product-can-follow-the-statement"></a>

#### (i) Statement

Use the infinite sequence of coupled midpoint samples from [Proposition 19.1.7(ii)](#part-sharp-adaptive-coordinate-depth-on-the-coupled-angles-and-many-changes-of-the-scalar). In detail let $\zeta=e^{2\pi i\xi},\ \omega=e^{2\pi i\eta}$, where the bits of $\xi$ are independent and fair, $\eta_{8j+l}=1-\xi_{4j+l}$ for $j\ge1,\ 1\le l\le4$, and all the remaining bits of $\eta$ are new independent fair bits. Both angles are uniform. Let $I_j,J_j$ be their prefix intervals of lengths $16^{-j},256^{-j}$, respectively, and set

$$
Z(I)=(1-|I|)e^{2\pi i\,\mathrm{mid}(I)},\qquad
        X_j=(Z(I_j),Z(J_j)).
$$

 For $n=16^j$ the first four fractional bits of $n\xi,n^2\eta$ are complementary, so

<a id="equation-a-single-product-can-follow-the-coupled-statement"></a>

$$
|\zeta^n\omega^{n^2}-1|\le 2\sin(\pi/16)<0.4.
\tag{19.2.30}
$$

There exist a single disk inner function $\beta$, an increasing deterministic sequence $k_i$ and a smooth two-label partition $(\theta,1-\theta)$ satisfying [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class) such that for $p(z,w)=z\beta(w)$, almost surely

<a id="equation-a-single-product-can-follow-the-coupled-statement-2"></a>

$$
\theta(p(X_{k_i}))=\mathbf1_{\{i\ \mathrm{odd}\}}
                  \qquad\text{for all sufficiently large }i.
\tag{19.2.31}
$$

 In particular no rule for choosing a positive label, even with knowledge of the entire path, has a uniformly bounded expected number of runs. For any finite number of probes the construction also allows a finite Blaschke product $\beta$ and a finite collection of smooth annular cutoffs, with a common [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class) bound and an expected number of forced runs tending to infinity. Thus the obstruction persists on the finite sample sets in [(19.1.49)](#equation-sharp-adaptive-coordinate-depth-on-the-lacunary-results-and-scope). [Proposition 19.2.4(vi)](#part-a-single-product-can-follow-the-a-blaschke-function-with-alternating-moduli) gives an analytic strengthening using just one Blaschke function of the product $p$.

The query $p$ has order one uniformly in $\beta$. Indeed use [Lemma 19.1.6(v)](#part-radial-variation-separates-the-first-two-the-order-two-construction-and-scope) with the second Hilbert disk map evaluated at $\beta(w)$ in place of $w$. Explicitly, if $\phi_t(s)=-t+\sum_{l\ge1}b_ls^l$, then $\sum|b_l|\le2$. Use the disk partition lemma [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) on the two coordinate maps with entries $\sqrt{|b_l|/2}\,z^l$ and $\sqrt{|b_l|/2}\,\beta(w)^l$. If both have oscillation at most $\epsilon$, telescoping and Cauchy–Schwarz give oscillation at most $4\epsilon$ in $\phi_t(p)$, as required in [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2).

<a id="part-a-single-product-can-follow-the-adjusting-one-large-frequency"></a>

#### (ii) Adjusting one large frequency

Start with $\beta_0=1$. Given a finite Blaschke product $\beta_{h-1}$, choose $n=n_h=16^{j_h}$ as large as needed, with $j_h$ strictly increasing. We will impose finitely many lower bounds at this step. On the circle define

$$
T(\omega)=\omega^{n^2}\overline{\beta_{h-1}(\omega)}^{\,n}.
$$

 There is a finite Blaschke product $U_h$, divisible by $w^{n^2/2}$, with

<a id="equation-a-single-product-can-follow-the-coupled-adjusting-one-large-frequency"></a>

$$
\|U_h-T\|_{L^2(dm)}\le 2^{-h}.
\tag{19.2.32}
$$

 Indeed approximate $\beta_{h-1}^n$ by its Taylor polynomial of degree $n^2/2$. On a fixed circle of radius $R>1$ inside its domain of holomorphy let $|\beta_{h-1}|\le M$. The error on the unit circle is at most $\tau=M^n R^{-n^2/2}/(R-1)$, tending to zero. Reflect the polynomial and multiply by $\omega^{n^2}$ to get a polynomial $P$ divisible by $w^{n^2/2}$ and within $\tau$ of $T$. For $\tau<1$ factor $P=U_h O$ by removing all the interior zeros by Blaschke factors, choosing the phase so $O(0)>0$. The remaining factor is analytic and zero-free on the closed disk. Thus $1-\tau\le O(0)\le 1+\tau$. Consequently

$$
\|O-1\|_2^2=\|O\|_2^2+1-2O(0)\le 4\tau+\tau^2.
$$

 The triangle inequality proves [(19.2.32)](#equation-a-single-product-can-follow-the-coupled-adjusting-one-large-frequency).

Use $a=1-1/n,\ b_a(u)=(a-u)/(1-au)$ and set

$$
\beta_h=\beta_{h-1} b_a(U_h),\qquad
 G_n(u)=\bar u\,b_a(u)^n\quad (|u|=1),\qquad
 \lambda_n=n(1-a^2)a^{n-1}.
$$

 Require $n$ so large that $\lambda_n\ge0.73$, possible since the limit is $2/e$. The coefficient at degree one of $b_a^n$ is $-\lambda_n$. Thus

$$
Y_h=G_{n_h}(U_h)+\lambda_{n_h}
$$

 has mean zero, $\|Y_h\|_2\le1$, and all Fourier coefficients of indices $|k|<n_h^2/2$ vanish. Indeed the constant term of $b_a^n$ contributes $a^n\overline{U_h}$, the linear term is canceled, and the higher terms give positive powers of $U_h$. The series converges absolutely for each fixed $n$. By the vanishing and the square-summable Fourier tails of the previously fixed $Y_d$, choose $n_h$ so large that

<a id="equation-a-single-product-can-follow-the-coupled-adjusting-one-large-frequency-2"></a>

$$
|\langle Y_h,Y_d\rangle|\le 2^{-h}
                              \qquad(1\le d<h).
\tag{19.2.33}
$$

 These estimates are for Haar in $\omega$, also the marginal in [(19.2.30)](#equation-a-single-product-can-follow-the-coupled-statement).

Since $U_h(0)=0$, the boundary mean of $b_a(U_h)$ is $a$, and

$$
\|\beta_h-\beta_{h-1}\|_2=\sqrt{2/n_h}.
$$

 Impose $n_{h-1}\sqrt{2/n_h}\le 2^{-h}$, using $n_0=1$. Thus $\beta_h$ converges in $H^2$ and locally uniformly to a Schur function $\beta$. Its boundary function is unimodular almost everywhere by $L^2$ convergence, so it is inner. For any truncation $H\ge h$,

<a id="equation-a-single-product-can-follow-the-coupled-adjusting-one-large-frequency-3"></a>

$$
\big\|(\zeta\beta_H(\omega))^{n_h}
       -\zeta^{n_h}\omega^{n_h^2}G_{n_h}(U_h(\omega))\big\|_2
                     \le 2^{1-h} .
\tag{19.2.34}
$$

 The norm now refers to the coupled angles. In fact at $H=h$ the expression is bounded in $L^2$ by [(19.2.32)](#equation-a-single-product-can-follow-the-coupled-adjusting-one-large-frequency), since the exact first term is $\zeta^n\omega^{n^2}\bar T b_a(U_h)^n$. Later changes cost at most $n_h\sum_{d>h}\sqrt{2/n_d}\le2^{-h}$. This argument avoids multiplying the approximation error in [(19.2.32)](#equation-a-single-product-can-follow-the-coupled-adjusting-one-large-frequency) by a large power.

<a id="part-a-single-product-can-follow-the-blocks-with-a-bias"></a>

#### (iii) Blocks with a bias

Take consecutive blocks of the indices $h$, with lengths $L_i=2^{i+12}$, endpoints $H_i=\sum_{d=1}^i L_d$ and $H_0=0$. In the following write $h\in i$ for $H_{i-1}<h\le H_i$. For a circle variable $u$ define

$$
A_i(u)=-\frac1{L_i}\sum_{h\in i}\Re u^{n_h}.
$$

 Then with $C=1600$,

<a id="equation-a-single-product-can-follow-the-coupled-blocks-with-a-bias"></a>

$$
\mathbb P\{A_i(\zeta\beta_{H_i}(\omega))<0.23\}
                          \le C/L_i.
\tag{19.2.35}
$$

 Indeed [(19.2.33)](#equation-a-single-product-can-follow-the-coupled-adjusting-one-large-frequency-2) gives $\|\sum_{h\in i}Y_h\|_2^2\le L_i+2$, since the total cross-term bound is $2\sum_{h\ge1}(h-1)2^{-h}=2$. In [(19.2.34)](#equation-a-single-product-can-follow-the-coupled-adjusting-one-large-frequency-3) the average error has $L^2$ norm at most $2/L_i$. Replacing $\zeta^{n_h}\omega^{n_h^2}$ by one in the second term costs at most $0.4$ pointwise by [(19.2.30)](#equation-a-single-product-can-follow-the-coupled-statement) and unimodularity. Thus the block average with the minus sign is bounded below by $0.73-0.4$ minus an error of $L^2$ norm at most $\sqrt{L_i+2}/L_i+2/L_i\le4/\sqrt{L_i}$. Chebyshev's inequality proves [(19.2.35)](#equation-a-single-product-can-follow-the-coupled-blocks-with-a-bias).

In contrast, for ordinary angular Haar the mean of $A_i^2$ is $1/(2L_i)$, and $A_i$ is periodic in turns with period

$$
e_i=1/n_{H_{i-1}+1}.
$$

 The divisibility of the successive frequencies gives this periodicity. For every arc $J$ with $|J|\ge e_i$, covering by at most $2|J|/e_i$ full periods gives

<a id="equation-a-single-product-can-follow-the-coupled-blocks-with-a-bias-2"></a>

$$
m\{u\in J:A_i(u)\ge0.1\}\le 100 |J|/L_i.
\tag{19.2.36}
$$

<a id="part-a-single-product-can-follow-the-choosing-the-probes"></a>

#### (iv) Choosing the probes

Immediately after completing block $i$, choose $k_i>j_{H_i}$ so large that for $t_i=16^{-k_i}$ and $D_i=\max_{\overline{\mathbb D}}|\beta_{H_i}'|$,

$$
5D_i t_i\le 1/16,\qquad 8 n_{H_i}t_i\le 1/100,
                  \qquad t_i\sum_{r<i}r/t_r\le2^{-i}.
$$

 At **each** future frequency choice $h>H_i$ impose

<a id="equation-a-single-product-can-follow-the-coupled-choosing-the-probes"></a>

$$
j_h>k_i,\qquad \sqrt{2/n_h}\le 2^{-h-5} t_i^2 .
\tag{19.2.37}
$$

 There are just finitely many previous blocks at any step, and the earlier estimates allow all sufficiently large $n_h$. In particular $e_{i+1}\le t_i/16$.

Write $X_{k_i}=(z_i,w_i)$. Then

$$
|z_i-\zeta|\le5 t_i,\qquad |w_i-\omega|\le5t_i^2,\qquad
 |z_i|=1-t_i,\quad |w_i|=1-t_i^2 .
$$

 For any $H\ge H_i$, including the infinite limit, [(19.2.37)](#equation-a-single-product-can-follow-the-coupled-choosing-the-probes) and the $H^2$ point evaluation bound give

$$
|\beta_H(w_i)-\beta_{H_i}(w_i)|
          \le \frac{\sum_{h>H_i}\sqrt{2/n_h}}{\sqrt{1-|w_i|^2}}
          \le t_i/32 .
$$

 The evaluation bound follows by Cauchy–Schwarz on Taylor coefficients. Replacing $\beta_{H_i}(w_i)$ by $\beta_{H_i}(\omega)$ costs at most $5D_i t_i^2\le t_i/16$. For $s_i=z_i\beta_H(w_i)$ this gives

$$
t_i\le1-|s_i|\le(9/8)t_i,\qquad
       |s_i/|s_i|-\zeta\beta_{H_i}(\omega)|\le8t_i .
$$

 Consequently

<a id="equation-a-single-product-can-follow-the-coupled-choosing-the-probes-2"></a>

$$
\mathbb P\{A_i(s_i/|s_i|)<0.22\}\le C/L_i,
\tag{19.2.38}
$$

 since changing the angular input in the average costs at most $8 n_{H_i}t_i\le0.01$. Outside the exceptional event of [(19.2.35)](#equation-a-single-product-can-follow-the-coupled-blocks-with-a-bias) this conclusion holds simultaneously for all future truncations and the limit.

<a id="part-a-single-product-can-follow-the-one-disk-partition"></a>

#### (v) One disk partition

Take smooth functions $\psi,\chi:\mathbb R\to[0,1]$ with $\psi=1$ on $[1,9/8]$ and supported in $[1/2,2]$, and $\chi=0$ on $(-\infty,0.1]$, $\chi=1$ on $[0.2,\infty)$. Use

$$
\theta(s)=\sum_{i\ \mathrm{odd}}
       \psi((1-|s|)/t_i)\,\chi(A_i(s/|s|)),
$$

 set to zero near the origin. The annuli are disjoint and locally finite. The two labels $\theta,1-\theta$ have derivative sum bounded by

$$
\sigma(s)=C\sum_i t_i^{-1}
       \mathbf1_{\{t_i/2\le1-|s|\le2t_i\}}
       \mathbf1_{\{A_i(s/|s|)\ge0.1\}} .
$$

 This follows from the angular derivative bound $C n_{H_i}\le C/t_i$. The density has $(1-|s|)\sigma(s)\le C$. For a box over an arc $J$ of length $d$, only terms with $t_i\le 2d$ can contribute. Each term with $e_i\le d$ costs at most $C d/L_i$ by [(19.2.36)](#equation-a-single-product-can-follow-the-coupled-blocks-with-a-bias-2) after integrating radially. There is at most one remaining term, since $t_i\le2d$ implies $e_{i+1}\le d/8$. It costs at most $C d$ directly. This proves [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class) with a numerical bound.

By [(19.2.38)](#equation-a-single-product-can-follow-the-coupled-choosing-the-probes-2) and $\sum_i 1/L_i<\infty$, almost surely only finitely many probes fail their angular test. The disjoint annuli give [(19.2.31)](#equation-a-single-product-can-follow-the-coupled-statement-2), with the even labels forced regardless of that test. For the first $m$ probes use $\beta_{H_m}$ and keep only the first $m$ annuli. All estimates remain uniform. Any choices of positive labels have at least $m-1$ changes between the probes minus at most twice the number of failed tests. Their expected number of changes is at least $m-1-2C\sum_i L_i^{-1}$. Taking even $N\ge2k_m$ puts every probe on the finite [Proposition 19.1.7](#proposition-sharp-adaptive-coordinate-depth-on-the-lacunary-pairs) trajectories. Thus a uniform conditional bound as in [Proposition 19.1.7(iii)](#part-sharp-adaptive-coordinate-depth-on-the-an-adaptive-run-bound-for-coordinate-partitions) is impossible for these product queries, since it would imply a uniform unconditional bound by averaging at the first index.

In fact the angular law of $\zeta\beta(\omega)$ is singular with respect to Haar. Passing $H\to\infty$ in [(19.2.34)](#equation-a-single-product-can-follow-the-coupled-adjusting-one-large-frequency-3) by $L^2$ convergence shows that [(19.2.35)](#equation-a-single-product-can-follow-the-coupled-blocks-with-a-bias) holds with $\beta$ in place of $\beta_{H_i}$. Almost surely $A_i(\zeta\beta(\omega))\ge0.23$ eventually, whereas by [(19.2.36)](#equation-a-single-product-can-follow-the-coupled-blocks-with-a-bias-2) Haar almost every $u$ satisfies $A_i(u)<0.1$ eventually.

<a id="part-a-single-product-can-follow-the-a-blaschke-function-with-alternating-moduli"></a>

#### (vi) A Blaschke function with alternating moduli

There is a single Blaschke product $B$ such that for $P(z,w)=B(z\beta(w))$ almost surely

<a id="equation-a-single-product-can-follow-the-coupled-a-blaschke-function-with-alternating-moduli"></a>

$$
|P(X_{k_i})|\longrightarrow
            \begin{cases}
                  0 & \text{along odd }i,\\
                  1 & \text{along even }i .
            \end{cases}
\tag{19.2.39}
$$

 For odd $i$, take the angular grid of spacing $t_i/100$ in turns, retaining every grid point $u$ for which $A_i(u)\ge0.2$. Use zeros $\lambda=(1-t_i)u$ of multiplicity $i$. Let $\Lambda_i$ be this set before counting multiplicities. On the cell of length $t_i/100$ centered at each retained point one has $A_i\ge0.1$, since the derivative in turns is at most $2\pi n_{H_i}$ and $n_{H_i}t_i\le1/800$. These cells are disjoint up to endpoints. Thus for every arc $J$ of length at least $e_i$,

<a id="equation-a-single-product-can-follow-the-coupled-a-blaschke-function-with-alternating-moduli-2"></a>

$$
\sum_{\lambda\in\Lambda_i:\ \lambda/|\lambda|\in J} t_i
                            \le C |J|/L_i .
\tag{19.2.40}
$$

 Indeed apply [(19.2.36)](#equation-a-single-product-can-follow-the-coupled-blocks-with-a-bias-2) on the enlargement by one cell on each side, using the full circle if necessary. In particular $\sum_{i\ \mathrm{odd}}i\,t_i\#\Lambda_i<\infty$, so the zeros define a Blaschke product $B$. The elementary convergence follows by normalizing factors positive at zero, since on $|s|\le r<1$ a factor at $\lambda$ differs from one by at most $(1-|\lambda|)(1+r)/(1-r)$.

At an odd probe passing [(19.2.38)](#equation-a-single-product-can-follow-the-coupled-choosing-the-probes-2) the nearest angular grid point is retained, by the angular derivative estimate. Such probes have positive probability for every odd $i$ since $1600/L_i<1$, so each $\Lambda_i$ is nonempty. For the nearest zero $\lambda$, the bounds of [Proposition 19.2.4(iv)](#part-a-single-product-can-follow-the-choosing-the-probes) imply

$$
|s_i-\lambda|\le t_i/8+2\pi t_i/100<t_i/5,\qquad
                         |1-\bar\lambda s_i|\ge t_i.
$$

 Hence $|B(s_i)|\le 5^{-i}$. Almost surely this holds for all sufficiently large odd $i$.

For an even probe write $s=s_i,\ d=1-|s|\in[t_i,9t_i/8]$ and use angular distance $x$ in turns from the argument of $s$ to that of a zero $\lambda\in\Lambda_r$. Then

$$
1-|\phi_\lambda(s)|^2
       =\frac{(1-|\lambda|^2)(1-|s|^2)}{|1-\bar\lambda s|^2}
                  \le C\frac{d\,t_r}{(d+t_r+x)^2}.
$$

 This follows by expanding the denominator into its radial square and $4|\lambda s|\sin^2(\pi x)$, with both moduli at least $1/2$. For each $r<i$ the sum over $\Lambda_r$ is at most $C d/t_r$, by the grid spacing and summation over intervals of angular length $t_r$. For $r>i$ we have $d\ge e_r$. On the arc $x\le d$ use [(19.2.40)](#equation-a-single-product-can-follow-the-coupled-a-blaschke-function-with-alternating-moduli-2) to get a sum at most $C/L_r$. On $2^{l-1}d<x\le2^l d$ the same bound gives $C2^{-l}/L_r$ by using the arc $x\le2^l d$, or the circle. Therefore

$$
1-|B(s)|^2\le C d\sum_{r<i} r/t_r+C\sum_{r>i}r/L_r
                     \ \longrightarrow\ 0
$$

 by the choice of $t_i$ and $L_r$. This proves [(19.2.39)](#equation-a-single-product-can-follow-the-coupled-a-blaschke-function-with-alternating-moduli). Both estimates remain valid on the first $m$ probes for $P_m(z,w)=B_m(z\beta_{H_m}(w))$, with $B_m$ using just the zeros through block $m$. The exceptional events in [(19.2.35)](#equation-a-single-product-can-follow-the-coupled-blocks-with-a-bias) still suffice simultaneously.

As in [Lemma 19.1.6](#lemma-radial-variation-separates-the-first-two-orders-of-disk-parameters), the disk partition lemma applied to $\phi_t\circ B$ gives order two for $P$, and uniformly for the $P_m$. They fail order one, meaning failure for the single $P$ and failure of a common bound for the sequence $P_m$. Indeed take $t=0$ and tolerance $1/2$ in [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2). For any proposed positive lower constant the odd probes eventually fall below that constant and the even probes have modulus above $1/2$, almost surely, with these bounds valid also for every truncation containing the probes. Consecutive such probes cannot share a leaf of a witnessing coordinate tree. The expected number of required leaf runs through $m$ probes tends to infinity, for example by applying Fatou's lemma to the fraction of consecutive forced changes. This contradicts the uniform bound in [Proposition 19.1.7(iii)](#part-sharp-adaptive-coordinate-depth-on-the-an-adaptive-run-bound-for-coordinate-partitions) applied up to index $k_m$. In contrast with the anti-diagonal of [Lemma 19.1.6](#lemma-radial-variation-separates-the-first-two-orders-of-disk-parameters), here the two angles have different digit scales and the product query itself generates a singular angular law.

<a id="part-a-single-product-can-follow-the-scope"></a>

#### (vii) Scope

The indices $k_i$ can be very sparse. This disproves a uniform run bound for one product query, but does not supply enough runs to describe all $\gtrsim\sqrt N$ oscillations in [(19.1.49)](#equation-sharp-adaptive-coordinate-depth-on-the-lacunary-results-and-scope). A related question concerns a subpolynomial upper bound in the horizon $N$, conditional on any starting prefix, for a single product observation. Such a bound uniform in the two Schur functions would suffice for the argument in [Proposition 19.1.7](#proposition-sharp-adaptive-coordinate-depth-on-the-lacunary-pairs) at every fixed depth by multiplying the bounds along the generations. No assertion about arbitrary higher orders, unrestricted approximation or uniform division follows from the counterexample.

<a id="proposition-rounding-a-disk-partition-with-carleson-packing"></a>

### Proposition 19.2.5. Rounding a disk partition with Carleson packing

This result concerns a disk lemma for [Lemma 19.1.3(i)](#part-iterating-the-scalar-level-extension-by-the-assertion-and-a-recursive-class-of-parameters), [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class). We adapt the choice of labels in [Proposition 19.1.7(iii)](#part-sharp-adaptive-coordinate-depth-on-the-an-adaptive-run-bound-for-coordinate-partitions), [(19.1.53)](#equation-sharp-adaptive-coordinate-depth-on-the-lacunary-an-adaptive-run-bound-for-coordinate) and the treatment of vertical edges in [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives)–[(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2).

<a id="part-rounding-a-disk-partition-with-carleson-statement"></a>

#### (i) Statement

Write $y(s)=1-|s|$, let $d(s,t)=|s-t|/|1-\bar t s|$, and put $D(t,r)=\{s:d(s,t)<r\}$. For a circular arc $J$ of normalized length $|J|$ write $S(J)$ for its box of depth $|J|$, taking the full disk for the full circle. Use ordinary area $dA$ and supports relative to the open disk.

Let $(\theta_j)$ be a countable locally finite smooth nonnegative partition of unity on the disk, with at most $B$ overlapping supports. Assume

<a id="equation-rounding-a-disk-partition-with-carleson-packing-statement"></a>

$$
\sum_j|\nabla\theta_j(s)|\le\sigma(s),\qquad y(s)\sigma(s)\le K,\qquad
             \int_{S(J)}\sigma\,dA\le K|J|
\tag{19.2.41}
$$

 for every arc $J$, with a Borel density and $B,K\ge1$. Fix any $0<r<1$. There is a smooth nonnegative partition of unity $(\omega_j)$ with the same index set, allowing zero labels, and a relatively closed set $E\subset\mathbb D$ such that

<a id="equation-rounding-a-disk-partition-with-carleson-packing-statement-2"></a>

$$
\begin{aligned}
 &\operatorname{supp}\omega_j\subset
       \{\theta_j\ge 5/(16B)\}\subset\{\theta_j>1/(4B)\},\\
 &\text{at every }s\notin E\text{ exactly one }\omega_j(s)=1,\\
 &\sum_j|\nabla\omega_j(s)|\le C\mathbf1_E(s)/y(s),\qquad
              \int_{S(J)}\frac{\mathbf1_E}{y}\,dA\le C|J| .
 \end{aligned}
\tag{19.2.42}
$$

 In particular local finiteness and the original overlap bound persist, and the rounded partition satisfies [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class). There is a countable set $\Lambda\subset\mathbb D$ with

<a id="equation-rounding-a-disk-partition-with-carleson-packing-statement-3"></a>

$$
E\subset\bigcup_{\lambda\in\Lambda}D(\lambda,r),\qquad
 d(\lambda,\mu)\ge r/8\quad(\lambda\ne\mu),\qquad
 \sum_{\lambda\in\Lambda\cap S(J)}y(\lambda)\le C|J| .
\tag{19.2.43}
$$

 All constants depend only on $B,K,r$. No positive gap between the largest two original weights is assumed.

<a id="part-rounding-a-disk-partition-with-carleson-exceptional-boxes-and-changes-of-label"></a>

#### (ii) Exceptional boxes and changes of label

Use $s=(1-y)e^{2\pi i u}$ with $u$ in turns and $0<y\le1/4$. For a dyadic interval $I$ of length $h\le1/4$, use the closed box

$$
Q_I=\overline I\times[h/2,h].
$$

 Use half-open angular intervals for the dyadic tree. Call $I$ bad if at least one $\theta_j$ has oscillation greater than $1/(8B)$ on $Q_I$. For every such $I$,

<a id="equation-rounding-a-disk-partition-with-carleson-packing-exceptional-boxes-and-changes-of-label"></a>

$$
h\le C(B,K)\int_{Q_I}\sigma\,dA.
\tag{19.2.44}
$$

 In fact the pullback $f$ of the offending $\theta_j$ is $C K/h$-Lipschitz on this rectangle by [(19.2.41)](#equation-rounding-a-disk-partition-with-carleson-packing-statement). At some point it differs from its rectangle mean by more than $1/(16B)$. The difference is at least $1/(32B)$ on an intersection with a disk of radius $c h/(BK)$ about that point, of area at least $c' h^2/(BK)^2$ in $du\,dy$. On the other hand

$$
\int_{Q_I}|f-f_{Q_I}|\,du\,dy
        \le C h\int_{Q_I}(|\partial_u f|+|\partial_y f|)\,du\,dy
        \le C h\int_{Q_I}\sigma\,dA .
$$

 The first inequality follows by averaging the difference between two points over both points, integrating the derivatives along the two axis-parallel segments between them. The second uses $dA=2\pi(1-y)\,du\,dy$. This proves [(19.2.44)](#equation-rounding-a-disk-partition-with-carleson-packing-exceptional-boxes-and-changes-of-label), including when the large oscillation occurs at an edge. Since box interiors are disjoint, the bad intervals satisfy

<a id="equation-rounding-a-disk-partition-with-carleson-packing-exceptional-boxes-and-changes-of-label-2"></a>

$$
\sum_{I\subseteq I_0,\ I\ {\rm bad}} |I|
                       \le C(B,K)|I_0|
\tag{19.2.45}
$$

 for each dyadic $I_0$ of length at most $1/4$.

Assign a label $L_I$ to **every** box, including bad boxes, using its center in the $(u,y)$ coordinates. At depth $h=1/4$ choose a largest label at the center, breaking ties by enumeration. At a child keep the parent label if its value at the new center is at least $1/(2B)$. Otherwise choose a largest label there. Mark the starting intervals and each interval where the label is changed. At a marked interval the new label has center value at least $1/B$.

The marked intervals satisfy [(19.2.45)](#equation-rounding-a-disk-partition-with-carleson-packing-exceptional-boxes-and-changes-of-label-2) as well. Fix $u\in I_0$ away from dyadic endpoints and follow the chain below and including $I_0$. Between two consecutive marked intervals on it that are both good, the previous chosen label falls from at least $1/B-1/(8B)$ to at most $1/(2B)+1/(8B)$ along this ray at the respective center heights $3h/4$. This uses the rule at the later mark and the oscillation bound at both boxes. The decrease costs at least $1/(4B)$ in the radial integral of $\sigma$. The charged radial segments have disjoint interiors. A consecutive pair with either endpoint bad is charged to a bad box, at most twice per box. Thus the number of marks on this chain is at most

$$
1+2\#\{I\text{ bad on the chain}\}
      +4B\int_0^{|I_0|}\sigma((1-y)e^{2\pi i u})\,dy .
$$

 Integrating in $u$ over $I_0$, using [(19.2.41)](#equation-rounding-a-disk-partition-with-carleson-packing-statement), [(19.2.45)](#equation-rounding-a-disk-partition-with-carleson-packing-exceptional-boxes-and-changes-of-label-2) and the area comparison, gives the asserted bound. One may work first with finite chains and take monotone limits.

<a id="part-rounding-a-disk-partition-with-carleson-a-closed-set-containing-the-interfaces"></a>

#### (iii) A closed set containing the interfaces

Let $S$ be the union of two collections of closed sets in the disk.

- the compact core $y\ge1/4$ and the closed bad boxes $Q_I$,

- for each marked interval of length $h$, its top $\overline I\times\{h\}$ and the two segments $\partial I\times(0,h]$.

The union is locally finite in the open disk, hence relatively closed. Outside $S$ there is a locally constant choice of a single label, obtained from the most recent marked interval. More precisely, the marked tents $\overline I\times(0,|I|]$ containing a point outside $S$ are nested and finite, and their membership is locally constant there. Use the label of the smallest one. At points interior to the boxes this is $L_I$ on $Q_I$, so the corresponding $\theta_{L_I}$ is at least $1/(2B)-1/(8B)=3/(8B)$. The bound persists throughout the complement of $S$ by local constancy and continuity.

Choose a maximal $r/8$-separated subset $\Lambda$ of $S$ in $d$. Such a set exists by maximality under inclusion and is countable by separability. We prove the packing in [(19.2.43)](#equation-rounding-a-disk-partition-with-carleson-packing-statement-3). Points of this set with depths in $[h/2,h]$ have pairwise Euclidean distances at least $rh/16$, since $|1-\bar t s|\ge1-|s|$. Hence a box $Q_I$, a top of length $h$, or a segment at one angle between depths $h/2$ and $h$ contains at most $C(r)$ points. The core contains at most $C(r)$ points in all, and can contribute to $S(J)$ only for $|J|\ge1/4$.

Write $s_0=|J|$. Bad boxes and marked tops contributing to $S(J)$ have $h\le2s_0$ and angular closures meeting $J$. For either list the sum of their $h$'s is $O_{B,K}(s_0)$. Indeed take dyadic intervals at the largest available length $h_*\le\min(2s_0,1/4)$ whose closures meet $J$, and use [(19.2.45)](#equation-rounding-a-disk-partition-with-carleson-packing-exceptional-boxes-and-changes-of-label-2) within each. Their total length is at most $s_0+2h_*$. This controls the contribution from boxes and tops.

Each angular endpoint segment of length $h\le2s_0$ contributes $O_r(h)$ by summing over the depth ranges $[2^{-k-1}h,2^{-k}h]$, $k\ge0$. The preceding packing argument applies to the corresponding marked intervals. For $h>2s_0$, **count distinct angular endpoints first**. All these dyadic endpoints lie on one grid of spacing greater than $2s_0$, using the smallest dyadic length greater than $2s_0$ if such marked lengths occur. Only a bounded number of these grid points lie in $J$. Along each ray the union inside $S(J)$ has depths at most $s_0$, hence contributes $O_r(s_0)$ by the same geometric sum. Counting a long segment separately at every ancestral scale could lose a logarithmic factor. This proves the packing.

Put

$$
E=\{s:d(s,S)\le r/4\}.
$$

 This is relatively closed. The triangle inequality in $d$ and maximality of $\Lambda$ give the covering in [(19.2.43)](#equation-rounding-a-disk-partition-with-carleson-packing-statement-3). A disk $D(\lambda,r)$ has area at most $C_r y(\lambda)^2$ and depths comparable to $y(\lambda)$, since $|s-\lambda|\le2r y(\lambda)/(1-r)$ there and the same estimate holds with $s,\lambda$ interchanged. If it meets $S(J)$, its center lies in a box above a concentric enlargement of $J$ by a factor depending only on $r$, using the full disk if necessary. Indeed the center depth is $O_r(|J|)$, and when both radii are at least $1/2$ the angular displacement is $O_r(|J|)$ as well. If either radius is smaller, $|J|$ is bounded below in terms of $r$. Summing the integrals of $1/y$ over the covering disks by [(19.2.43)](#equation-rounding-a-disk-partition-with-carleson-packing-statement-3) proves the integral bound in [(19.2.42)](#equation-rounding-a-disk-partition-with-carleson-packing-statement-2).

<a id="part-rounding-a-disk-partition-with-carleson-smoothing"></a>

#### (iv) Smoothing

Let $P$ be the Borel vector equal to the selected unit coordinate vector off $S$. On $S$ use

$$
P_j=\frac{(\theta_j-1/(2B))_+}
                        {\sum_i(\theta_i-1/(2B))_+}.
$$

 The denominator is at least $1/(2B)$. Thus $P$ is nonnegative, sums to one, and $P_j(t)>0$ always implies $\theta_j(t)\ge3/(8B)$.

Take a nonnegative smooth bump $\eta$ supported in the open unit disk with area integral one. Choose $\alpha>0$ so small that $2\alpha<r/4$ and $2K\alpha/(1-2\alpha)\le1/(16B)$. With $R(s)=\alpha(1-|s|^2)$, put

<a id="equation-rounding-a-disk-partition-with-carleson-packing-smoothing"></a>

$$
\omega_j(s)=\int_{\mathbb D}
        R(s)^{-2}\eta\left(\frac{t-s}{R(s)}\right)P_j(t)\,dA(t).
\tag{19.2.46}
$$

 The kernel has integral one and support in $|t-s|\le2\alpha y(s)$, inside the disk. This gives a smooth nonnegative partition. On that support the segment gradient bound in [(19.2.41)](#equation-rounding-a-disk-partition-with-carleson-packing-statement) gives $|\theta_j(t)-\theta_j(s)|\le1/(16B)$. Consequently $\omega_j(s)>0$ implies $\theta_j(s)\ge5/(16B)$, which persists on the support. This proves local finiteness and the overlap claim.

The kernel's integrated absolute gradient in $s$ is $O(1/R(s))$ by differentiation, since $|\nabla R|\le 2\alpha$. Summing after integration against $P_j$ gives $\sum|\nabla\omega_j(s)|\le C_\alpha/y(s)$. Off $E$, the entire Euclidean averaging disk misses $S$, because $d(s,t)\le |t-s|/y(s)\le2\alpha$. On that connected disk $P$ is one constant unit vector, so the rounded weights are locally constant there as functions of the center off $E$. This proves the remaining claims of [(19.2.42)](#equation-rounding-a-disk-partition-with-carleson-packing-statement-2).

<a id="part-rounding-a-disk-partition-with-carleson-a-disk-function-detecting-the-exceptional-region"></a>

#### (v) A disk function detecting the exceptional region

The centers in [(19.2.43)](#equation-rounding-a-disk-partition-with-carleson-packing-statement-3) satisfy

<a id="equation-rounding-a-disk-partition-with-carleson-packing-a-disk-function-detecting-the-exceptional"></a>

$$
\sup_{s\in\mathbb D}\sum_{\lambda\in\Lambda}
       \big(1-d(s,\lambda)^2\big)\le C,\qquad
   \inf_{\lambda\in\Lambda}\prod_{\mu\in\Lambda,\ \mu\ne\lambda}
                      d(\lambda,\mu)\ge c>0.
\tag{19.2.47}
$$

 For the first bound use $h=y(s)$ and sum on rings $2^j h\le |1-\bar\lambda s|<2^{j+1}h$, $j\ge0$. Each ring is in a box of length $O(2^j h)$, taking the full circle when $2^j h$ is bounded below by a suitable absolute constant. Indeed $y(\lambda)\le |1-\bar\lambda s|$, and $|s-\lambda|\le |1-\bar\lambda s|$ controls the angle when both radii exceed $1/2$. Since

$$
1-d(s,\lambda)^2
        =\frac{(1-|s|^2)(1-|\lambda|^2)}{|1-\bar\lambda s|^2},
$$

 [(19.2.43)](#equation-rounding-a-disk-partition-with-carleson-packing-statement-3) bounds the ring sum by $C2^{-j}$. For the product apply $-\log x\le C_r(1-x^2)$ on $[r/8,1]$.

Thus the Blaschke product $b_\Lambda$ with these simple zeros, which exists by [(19.2.43)](#equation-rounding-a-disk-partition-with-carleson-packing-statement-3) on the full circle, satisfies $|b_\Lambda|\le r$ on $E$. For every fixed $0<\rho<1$, it has modulus at least $c(B,K,r,\rho)>0$ off $\bigcup_{\lambda\in\Lambda}D(\lambda,\rho)$, by the same logarithm estimate on $[\rho,1]$. In particular the disk partition can be rounded while confining all transitions to this controlled system of disks.

The result applies separately at every query of a tree as in [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class) with the stated uniform controls. Packing is proved in the disk of the query parameter. No packing estimate on its inverse image in the bidisk, or on a sum over arbitrarily many different queries, is implied. Such a transfer would need a separate argument.

<a id="proposition-constancy-of-adaptive-disk-observations-off-the-closure-of-evaluations"></a>

### Proposition 19.2.6. Constancy of adaptive disk observations off the closure of evaluations

The word rigid below is shorthand for the property in [Proposition 19.2.2(v)](#part-connected-lifts-detected-by-a-summable-application-to-a-sufficient-criterion), always on compact connected sets. Use [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class)–[(19.1.23)](#equation-iterating-the-scalar-level-extension-by-removing-induction-for), the disk results [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), and [(19.2.41)](#equation-rounding-a-disk-partition-with-carleson-packing-statement)–[(19.2.47)](#equation-rounding-a-disk-partition-with-carleson-packing-a-disk-function-detecting-the-exceptional). We use the classical scalar disk interpolation theorem as in [Proposition 9.5.1(ii)](curves-graphs-and-singular-inner-functions.md#part-uniform-division-on-moving-levels-the-interpolation-lemma). The proof below uses no description of Gleason parts.

<a id="part-constancy-of-adaptive-disk-observations-off-result"></a>

#### (i) Result

Let $X$ be a countable disjoint union of full bidisks and

$$
U_X=M(H^\infty(X))\setminus\overline{\{\text{point evaluations}\}} .
$$

 Let $C\subset U_X$ be nonempty, compact and connected. Use on every copy a tree of disk partitions as in [Lemma 19.1.3](#lemma-iterating-the-scalar-level-extension-by-removing-lower-order-parameters) with common bounds on depth, orders, partitions and the recursive tests [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2).

There is an enlarged union $X'$ of copies labeled by paths, allowing repetitions, with a compact connected set $C'\subset U_{X'}$ projecting onto $C$. Each character of $C'$ lifts to the bounded holomorphic algebra on the disjoint union of the corresponding open leaf sets. A lift means that restricting this character of the smaller domains to the ambient functions gives back the specified character. Individual lifts to the open sets need not constitute a connected family.

It follows that every uniformly bounded family of scalar functions admitting these trees at each fixed oscillation tolerance is uniformly rigid. In fact, if a bounded $f$ has oscillation at most $\epsilon$ on each leaf, choose one scalar value per nonempty leaf from the range on it, and zero on empty leaves. This defines a bounded function on $X'$, constant on each copy. Every such function has the same character value on $C'$, by uniform approximation by finite-range functions and connectedness. On the restricted domains the pullback of $f$ is within $\epsilon$ of this function. Hence

<a id="equation-constancy-of-adaptive-disk-observations-off-the-result"></a>

$$
\operatorname{diam}\widehat f(C)\le2\epsilon .
\tag{19.2.48}
$$

 In particular the terminal functions of [Proposition 19.2.1](#proposition-iterating-countable-sums-with-a-uniform-tail-at-zero) are rigid. [(19.2.13)](#equation-connected-lifts-detected-by-a-summable-family-sums-and-the-possible-loss-in)–[(19.2.14)](#equation-connected-lifts-detected-by-a-summable-family-sums-and-the-possible-loss-in-2) give a second route through nested sums. We will also use the lift itself to keep adaptive parameters chosen at different nodes.

<a id="part-constancy-of-adaptive-disk-observations-off-interpolating-sets-and-exceptional-regions"></a>

#### (ii) Interpolating sets and exceptional regions

Write $X_1$ for the corresponding disjoint union of single disks, indexed by the copies of $X$. A query $p$ defines the homomorphism $H\mapsto H(p)$ from $H^\infty(X_1)$ to $H^\infty(X)$, with the index unchanged. Denote its map on characters by $p_*$. All disk functions and Blaschke products in this notation may differ from copy to copy. Call a list of distinct nodes on each disk uniformly interpolating when the separation products are bounded below by a common positive number. The empty list is allowed, with Blaschke product one.

Use [Proposition 19.2.5](#proposition-rounding-a-disk-partition-with-carleson-packing) to round the partition on the query disk into weights $\omega_j$, with a common bound $B$ for the original overlap. Off a closed set $E$ they choose exactly one label, locally constantly. Its original weight $\theta_j$ is at least $5/(16B)$. In $X_1$, the set $E$ is covered by disks of a fixed pseudohyperbolic radius $R<1$ with centers satisfying [(19.2.43)](#equation-rounding-a-disk-partition-with-carleson-packing-statement-3). Every character in the closure of the evaluations of $E$ annihilates some Blaschke product on uniformly interpolating lists.

Indeed along a net of points $s$ tending to the character, choose covering centers $\lambda$ and pass to a subnet with $\phi_\lambda(s)\to t,\ |t|\le R$. Move every center to $\phi_\lambda^{-1}(t)$. Depths change by bounded factors and displacement is bounded by a constant times the former depth. Packing persists by enlarging boxes about the same midpoint as in [Proposition 19.2.5(iii)](#part-rounding-a-disk-partition-with-carleson-a-closed-set-containing-the-interfaces), counting repetitions. Each new point has only a bounded number of neighbors at distance $<1/2$ in the same copy, by packing in a box of length comparable to its depth. Greedy coloring gives finitely many lists separated within each color by $1/2$. The proof of [(19.2.47)](#equation-rounding-a-disk-partition-with-carleson-packing-a-disk-function-detecting-the-exceptional) gives uniform interpolation for each color. Take a subnet in one color. The points now have pseudohyperbolic distance tending to zero from those nodes, so the Blaschke product for that color has character value zero.

For any uniformly interpolating list $(v_j)$ with product $B_0$, there are disk functions $l_j$ satisfying

<a id="equation-constancy-of-adaptive-disk-observations-off-the-interpolating-sets-and-exceptional-regions"></a>

$$
l_j(v_i)=\mathbf1_{i=j},\quad \sum_j |l_j|^{1/2}\le L,\quad
       1-\sum_j l_j=B_0 H,\qquad
                  \phi_{v_j} l_j=B_0 H_j
\tag{19.2.49}
$$

 with uniform bounds on $H,H_j$. Interpolate all signs on each finite initial set, take the first sign coefficients and then their fourth powers. Bessel's inequality gives the asserted bound as in [Proposition 9.5.1(ii)](curves-graphs-and-singular-inner-functions.md#part-uniform-division-on-moving-levels-the-interpolation-lemma). Take a diagonal Montel limit, retaining interpolation at all the nodes and the bound on all finite partial sums. The sums define holomorphic functions by local normality and pointwise convergence. Divide by finite partial Blaschke products with no norm loss and pass to the limit for the quotient bounds. Pad lists by zero functions using dummy nodes, say zero, without including these nodes in the product.

<a id="part-constancy-of-adaptive-disk-observations-off-passing-to-a-smaller-region-in-the-parameter"></a>

#### (iii) Passing to a smaller region in the parameter

Keep a pair $Y\Subset_* Y^+$ of old domains in $X$ given by the uniformly controlled restrictions of [Lemma 19.1.3(ii)](#part-iterating-the-scalar-level-extension-by-domains-disk-integration-and-choices). Empty lists are allowed. Let every character of $C$ have a lift to $H^\infty(Y)$. We may replace the larger domain by an intermediate $Y_1$, leaving a positive uniform gap on both sides.

We need the following observation for an individual such $\chi$. Suppose $O\subset X_1$ is open and $f_i\in H^\infty(X_1)$, $1\le i\le k$, satisfy

<a id="equation-constancy-of-adaptive-disk-observations-off-the-passing-to-a-smaller-region-in"></a>

$$
\chi(f_i(p))=0,\qquad
     \max_i |f_i(s)|\ge b>0\quad(s\notin O).
\tag{19.2.50}
$$

 Then $\chi$ lifts to $H^\infty(Y_1\cap\{p\in O\})$. This holds for every query parameter in [Lemma 19.1.3](#lemma-iterating-the-scalar-level-extension-by-removing-lower-order-parameters), regardless of whether it is already known rigid.

Indeed if no lift exists, restrictions of some finite list from $\ker\chi$ generate the unit ideal on these smaller regions by the maximal ideal theorem. Append the $f_i(p)$ to this list. On the parameter disk take a disk partition with oscillation $<b/4$ for each $f_i$ by [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2), after common normalization. If on a positive label set some value of some $|f_i|$ is $\ge b/2$, use its reciprocal throughout that cell. Otherwise the cell is in $O$, where the earlier inverse works on $Y_1$. By [Lemma 19.1.3(v)](#part-iterating-the-scalar-level-extension-by-proof-of-division) removing this partition on $p$ gives a bounded inverse on $Y$ using the old margins, a contradiction. If $O=X_1$, the lift follows just by restriction from $Y_1$ to $Y$.

<a id="part-constancy-of-adaptive-disk-observations-off-when-the-exceptional-region-is-avoided"></a>

#### (iv) When the exceptional region is avoided

Suppose $p_*C$ misses the closure of evaluations of $E$. Put $O=X_1\setminus E$. For every $\chi\in C$, [(19.2.50)](#equation-constancy-of-adaptive-disk-observations-off-the-passing-to-a-smaller-region-in) holds for some list, possibly depending on $\chi$, by compactness and the character topology. Thus $\chi$ lifts to the bounded holomorphic algebra on $Z=Y_1\cap\{p\in O\}$. Map $Z$ into the enlarged ambient union $X'=X\times\mathbb N$ by sending each point to the copy with the unique label chosen by $\omega$. This is locally an inclusion. All lifts of a fixed $\chi$ to $Z$ give **the same character on $H^\infty(X')$**.

To see this take any bounded holomorphic family $h=(h_j)$ on the enlarged ambient union. On the old ambient union set

$$
A(x)=\sum_j\omega_j(p(x))h_j(x),\qquad
      D(v,x)=\sum_j\partial_{\bar v}\omega_j(v)h_j(x).
$$

 Use the matching disk for each ambient index. The derivative data are supported on $E$ in the first argument. Choose the list from [(19.2.50)](#equation-constancy-of-adaptive-disk-observations-off-the-passing-to-a-smaller-region-in) for $\chi$, and on $E$ write $D=\sum_i f_i(v)D_i$ by dividing by the first $f_i$ of modulus at least $b$, setting other data zero. Set all $D_i$ zero off $E$. These are Borel in $v$, holomorphic in $x$ and bounded by $b^{-1}\|h\|$ times the admissible derivative density in [Proposition 19.2.5](#proposition-rounding-a-disk-partition-with-carleson-packing). Use [(19.1.20)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices) on the whole ambient domain to obtain $V_i$ with $\bar\partial V_i=D_i(p(x),x)d\bar p$. Thus

<a id="equation-constancy-of-adaptive-disk-observations-off-the-when-the-exceptional-region-is-avoided"></a>

$$
H=A-\sum_i f_i(p)V_i\in H^\infty(X).
\tag{19.2.51}
$$

 On $Z$ each $V_i$ is bounded holomorphic and $A$ equals the designated $h_j$. Every lift therefore gives $\chi(H)$ on $h$, proving uniqueness. No character was evaluated on a nonholomorphic function.

The characters of $H^\infty(Z)$ projecting into $C$ form a compact set. Their image $C'$ in the enlarged ambient spectrum is compact and projects bijectively onto $C$ by uniqueness and existence. Hence $C'$ is connected. It lies in $U_{X'}$ by projection. Each of its members lifts to the union of the new smaller domains

$$
Y_1\cap\{\theta_j(p)>1/(4B)\}
$$

 in the corresponding copies by the map from $Z$ and the original weight guarantee. For the new larger domains use $Y^+$ with $\theta_j(p)>0$. The uniform margins needed at the next step persist.

<a id="part-constancy-of-adaptive-disk-observations-off-when-interpolation-selects-a-level"></a>

#### (v) When interpolation selects a level

For a coordinate $p$ and $\chi\in U_X$, no $B_0$ as in [(19.2.49)](#equation-constancy-of-adaptive-disk-observations-off-the-interpolating-sets-and-exceptional-regions) can have $\chi(B_0(p))=0$. Indeed there exists a finite bounded row $F$ with a positive uniform gap on $X$ whose entries are annihilated by $\chi$, by separation from the compact closure of evaluations. Solve on the slices $p=v_j$ by the disk corona theorem with a common bound. The sum of these columns with coefficients $l_j(p)$ is bounded holomorphic and solves on every such slice. The error is divisible by $B_0(p)$ with a bounded quotient by one-variable Blaschke division as in [(19.2.49)](#equation-constancy-of-adaptive-disk-observations-off-the-interpolating-sets-and-exceptional-regions). This contradicts $\chi(F)=0$ and $\chi(B_0(p))=0$. Thus [Proposition 19.2.6(iv)](#part-constancy-of-adaptive-disk-observations-off-when-the-exceptional-region-is-avoided) alone proves the lifting assertion for all trees of coordinate queries, by iteration.

Now induct on the highest allowed order. Assume the lifting assertion for entire trees of strictly lower orders. It has the following consequence for the next parameter $p$, including when different copies and targets $v\in\mathbb D$ are used. If $\widehat Q$ vanishes somewhere on a compact connected set inside $U_X$, for $Q=\phi_v(p)$, then

<a id="equation-constancy-of-adaptive-disk-observations-off-the-when-interpolation-selects-a-level"></a>

$$
\widehat Q=0\quad\text{on the whole set}.
\tag{19.2.52}
$$

 For any $a>0$ small use the lower trees of [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) and their connected lift. The two alternatives there can be labeled by a single binary function on the new copies, choosing one in cases of overlap. This function is constant on the lifted continuum as a character value, being idempotent. If it selects the lower bound $|Q|\ge c(a)$, then $Q$ is nonzero at every lifted character by its bounded reciprocal on those leaf sets, extending by zero on the other copies. This is impossible. Thus the values have modulus at most $a$ throughout, using the restriction lifts and the same binary function. Let $a\downarrow0$. The same reasoning applies to any enlargement by countably many copies. Orders varying among copies can be handled by the finite partition into order classes at that node. The continuum chooses one class because the characteristic functions are idempotents. We can omit the other copies, since restricting to the chosen class gives a homeomorphism on the corresponding clopen piece of the spectrum and retains the old lifts. Coordinates were already handled separately.

Suppose now there exist $\chi\in C$ and an interpolating $B_0$ with $\chi(B_0(p))=0$, as occurs when $p_* C$ meets the exceptional closure. On $X'=X\times\mathbb N$ take $a=(l_j(p))$. By [(19.2.49)](#equation-constancy-of-adaptive-disk-observations-off-the-interpolating-sets-and-exceptional-regions), $\chi(\sum l_j(p))=1$, and the family has the small-term tail [(19.2.14)](#equation-connected-lifts-detected-by-a-summable-family-sums-and-the-possible-loss-in-2). Thus some lift $\psi$ has $\psi(a)\ne0$ by [(19.2.4)](#equation-iterating-countable-sums-with-a-uniform-tail-two-uniform-bounds-for-characters-2), or [(19.2.10)](#equation-connected-lifts-detected-by-a-summable-family-the-nonzero-values-above-a-character) and the sublinear bound for the logarithm. Put $Q=(\phi_{v_j}(p))$. Equation [(19.2.49)](#equation-constancy-of-adaptive-disk-observations-off-the-interpolating-sets-and-exceptional-regions) forces $\psi(Q)=0$. The lift ignores the dummy indices since $a$ vanishes there. In particular $\psi(a)=1$ since $l_j-1$ on the actual indices is divisible by $\phi_{v_j}$ with a uniform bound.

Take the component at $\psi$ inside $\pi^{-1}(C)\cap\{|\widehat a|\ge1/2\}$. It lies in $U_{X'}$. Equation [(19.2.52)](#equation-constancy-of-adaptive-disk-observations-off-the-when-interpolation-selects-a-level) gives $\widehat Q=0$ on it, so $\widehat a=1$ throughout by the same division. By [(19.2.11)](#equation-connected-lifts-detected-by-a-summable-family-propagating-a-value-across-a-continuum) this component projects onto $C$. Use it for $C'$. [Proposition 19.2.2(ii)](#part-connected-lifts-detected-by-a-summable-preserving-additional-domain-restrictions) ensures each of its characters has a lift to the old smaller domains on the enlarged union, since $\widehat a\ne0$.

In this case also the projection of $C'$ onto $C$ is a homeomorphism. For any bounded ambient family $h=(h_j)$, set $H=\sum_k l_k(p)h_k$ on $X$. On actual indices $H-h_j$ is divisible by $\phi_{v_j}(p)$ with a uniform quotient bound. For the other terms, every finite sum $\sum_{k\ne j}\alpha_k l_k$, $|\alpha_k|\le1$, vanishes at $v_j$ and has norm at most $L^2$. Divide by the single factor and take the supremum over phases to bound the absolute sum of quotients by $L^2$, also at $v_j$. For the remaining term use $l_j-1$ as above. Thus $\psi'(h)=(\pi\psi')(H)$ for every $\psi'\in C'$, proving injectivity and hence the assertion by compactness.

For each new copy choose an original label $\lambda(j)$ with $\theta_{\lambda(j)}(v_j)\ge1/B$. Repetitions are allowed and the chosen labels depend only on the index of the copy. By [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class) there is a common $r>0$ such that

$$
|\phi_{v_j}(p)|<r\quad\Longrightarrow\quad
                       \theta_{\lambda(j)}(p)>1/(4B).
$$

 Apply [Proposition 19.2.6(iii)](#part-constancy-of-adaptive-disk-observations-off-passing-to-a-smaller-region-in-the-parameter) in the enlarged union with the disk functions $\phi_{v_j}$ and these open disks. It gives lifts to $Y_1$ intersected with the indicated tubes. In particular the same paired domains as at the end of [Proposition 19.2.6(iv)](#part-constancy-of-adaptive-disk-observations-off-when-the-exceptional-region-is-avoided) are available with the chosen labels.

<a id="part-constancy-of-adaptive-disk-observations-off-conclusion"></a>

#### (vi) Conclusion

Apply [Proposition 19.2.6(iv)](#part-constancy-of-adaptive-disk-observations-off-when-the-exceptional-region-is-avoided)–[Proposition 19.2.6(v)](#part-constancy-of-adaptive-disk-observations-off-when-interpolation-selects-a-level) down the tree, retaining old lists of restrictions and leaving uniform positive margins after each of the boundedly many stages. The proof of [(19.2.52)](#equation-constancy-of-adaptive-disk-observations-off-the-when-interpolation-selects-a-level) calls only previously proved lower-order assertions on full ambient copies. [Proposition 19.2.6(iii)](#part-constancy-of-adaptive-disk-observations-off-passing-to-a-smaller-region-in-the-parameter) uses the independently proved scalar extension estimates of [Lemma 19.1.3](#lemma-iterating-the-scalar-level-extension-by-removing-lower-order-parameters) with all order bounds fixed. The choice of a branch in [Proposition 19.2.6(v)](#part-constancy-of-adaptive-disk-observations-off-when-interpolation-selects-a-level) therefore has no circular dependence on the lifting theorem at the current order. The final smaller domains are contained in their open leaf sets, giving the result by restriction.

In particular this gives rigidity for the families in [Proposition 19.1.4](#proposition-contractive-words-rational-slices-and-one-state-feedback) with absolute estimates, and also for every disk Schur postcomposition of any parameter already admitted by [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2), by [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2). It gives no such assertion for arbitrary holomorphic functions of two previously admitted parameters. A further question is whether **normalized** rigidity, obtained for every moving disk automorphism of a scalar function, can replace [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) in new constructions. The interpolation argument only needs [(19.2.52)](#equation-constancy-of-adaptive-disk-observations-off-the-when-interpolation-selects-a-level). The other case uses [(19.1.21)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices-2) in [Proposition 19.2.6(iii)](#part-constancy-of-adaptive-disk-observations-off-passing-to-a-smaller-region-in-the-parameter), and removal of that requirement would need a new proof.

<a id="proposition-moving-powers-disk-substitutions-and-finite-feedback-on-connected-sets"></a>

### Proposition 19.2.7. Moving powers, disk substitutions and finite feedback on connected sets

We use the compact connected sets and uniform rigidity of [Proposition 19.2.2(v)](#part-connected-lifts-detected-by-a-summable-application-to-a-sufficient-criterion). Use also [Proposition 19.2.6(ii)](#part-constancy-of-adaptive-disk-observations-off-interpolating-sets-and-exceptional-regions)–[Proposition 19.2.6(v)](#part-constancy-of-adaptive-disk-observations-off-when-interpolation-selects-a-level), [Proposition 9.5.1(i)](curves-graphs-and-singular-inner-functions.md#part-uniform-division-on-moving-levels-a-character-test-including-arbitrary-powers), and the three scalar tests of [Theorem 19.2.3(iii)](#part-character-localization-for-finite-state-feedback-two-scales-chosen-by-the-character)–[Theorem 19.2.3(v)](#part-character-localization-for-finite-state-feedback-three-scalar-tests-recover-the-normalized-output). The proof here permits further successive disk substitutions. We do not require a partition tree or domain localization for its new parameters.

<a id="part-moving-powers-disk-substitutions-and-finite-a-criterion-using-powers"></a>

#### (i) A criterion using powers

For a family of holomorphic parameters $p:\mathbb D^2\to\mathbb D$, use any countable union $X$ of bidisks with any member assigned to each copy. Use any nonempty compact connected $C\subset U_X$, outside the closure of the evaluations. The following are equivalent.

1. Every moving power $p^n$ has constant character value on $C$, allowing the integer $n\ge1$ to vary arbitrarily by copy.

2. For every moving disk point $t$, if $\widehat{\phi_t(p)}$ is zero at one point of $C$, then it is zero everywhere on $C$.

3. All $H(p)$ have constant character value on $C$, for any list $H$ of disk Schur functions varying by copy.

All conditions are universal in $X,C$ and the assignment, including repeated copies. We refer to property 3 as **disk substitution** below. Constant inputs in the open disk are permitted. For 1 or 2 and normalized automorphisms, a unimodular constant on an individual copy is harmless. When applying an arbitrary disk function, omit such copies or prescribe separate bounded constants there. Every continuum selects a single class in any finite partition of the indices by the idempotent argument of [Proposition 19.2.6(v)](#part-constancy-of-adaptive-disk-observations-off-when-interpolation-selects-a-level).

**Proof that 1 implies 2.** If $\chi(\phi_t(p))=0$, then $\chi(p)=\chi(t)$ by multiplication by $1-\bar t p$. Constant lists always have one character value on $C$. If $|\chi(t)|<1$, division by this same factor at every member of $C$ proves the claim by rigidity of $p$. Otherwise restrict to $|t|>e^{-1}$, which is selected since $|\chi(t)|=1$. Choose $n=\lceil1/(-\log |t|)\rceil$ as in [Proposition 9.5.1](curves-graphs-and-singular-inner-functions.md#proposition-uniform-division-on-moving-levels), obtaining $e^{-2}\le |t|^n\le e^{-1}$. At $\chi$, $p^n=t^n$ as character values, by the bounded disk quotient $(s^n-t^n)/\phi_t(s)$ of norm at most two. Thus all of $C$ annihilates

<a id="equation-moving-powers-disk-substitutions-and-finite-feedback-a-criterion-using-powers"></a>

$$
B(p)=\phi_{t^n}(p^n).
\tag{19.2.53}
$$

 The zeros of $B$ are uniformly interpolating. The separation products equal $n |t|^{n-1}(1-|t|^2)/(1-|t|^{2n})\ge |t|^n$ by differentiation.

Whenever $B(p)$ vanishes on $C$ for a product on uniformly interpolating lists, every $H(p)$ has constant value there. Indeed on the disjoint union of parameter disks, restriction to the nodes maps onto the full algebra of bounded lists by scalar disk interpolation with a common bound. Its kernel is $B H^\infty$ by Blaschke division on each disk with no norm loss. Hence the corresponding characters factor through the algebra of bounded lists, whose connected subsets in the spectrum are singletons by the idempotents and uniform approximation by finite-range functions. This proves 2.

**Proof that 2 implies 3.** If some $B(p)$ on uniformly interpolating lists has value zero at any member of $C$, use [(19.2.49)](#equation-constancy-of-adaptive-disk-observations-off-the-interpolating-sets-and-exceptional-regions) and [(19.2.4)](#equation-iterating-countable-sums-with-a-uniform-tail-two-uniform-bounds-for-characters-2) on $a=(l_j(p))$ to lift that member to an indexed union with $a$-value nonzero. The lifted character vanishes on $\phi_{v_j}(p)$ by [(19.2.49)](#equation-constancy-of-adaptive-disk-observations-off-the-interpolating-sets-and-exceptional-regions) and has $a$-value one. On its component in $\pi^{-1}(C)\cap\{|\widehat a|\ge1/2\}$, property 2 gives $\widehat{\phi_{v_j}(p)}=0$ throughout. Thus $a$ has value one there by bounded disk division of $l_j-1$ on the actual indices. Dummy indices are excluded. By [(19.2.11)](#equation-connected-lifts-detected-by-a-summable-family-propagating-a-value-across-a-continuum) this compact connected component projects onto $C$. On it $H(p)$ has the value of the constant list $H(v_j)$ by the bounded quotient of $H-H(v_j)$ by $\phi_{v_j}$. Hence it is constant on $C$.

Otherwise $p_*C$ in the spectrum of the disjoint disk union misses all interpolating zero sets. To prove constancy of any fixed bounded list $H$ there, use disk partitions from [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) of oscillation $<\epsilon$ for $H$, then round by [Proposition 19.2.5](#proposition-rounding-a-disk-partition-with-carleson-packing). By [Proposition 19.2.6(ii)](#part-constancy-of-adaptive-disk-observations-off-interpolating-sets-and-exceptional-regions) the continuum misses the closure of evaluations of the exceptional regions $E$. Every disk-union character there is a limit of evaluations off $E$. Indeed evaluations are dense by the disk corona theorem with uniform bounds, and one can exclude the closed exceptional set in the spectrum. Apply [Proposition 19.2.6(iv)](#part-constancy-of-adaptive-disk-observations-off-when-the-exceptional-region-is-avoided) directly on the parameter disks with the identity query, $O=X_1\setminus E$. Existence of a lift to $O$ follows by taking a cluster point of those evaluations in $M(H^\infty(O))$. Formula [(19.2.51)](#equation-constancy-of-adaptive-disk-observations-off-the-when-the-exceptional-region-is-avoided) makes its projection to labeled ambient disk copies unique. Hence the projected lifts form a continuum on which constants per labeled copy have a single value. Approximate $H$ on $O$ by one such list of constants within $\epsilon$. This gives diameter at most $2\epsilon$, as in [(19.2.48)](#equation-constancy-of-adaptive-disk-observations-off-the-result). Let $\epsilon\downarrow0$. This proof uses no bidisk extension theorem for $p$. Finally 3 implies 1 directly.

<a id="part-moving-powers-disk-substitutions-and-finite-products-positive-real-parts-and-sums"></a>

#### (ii) Products, positive real parts and sums

Disk substitution is inherited by arbitrary disk postcomposition, and by products of a fixed finite number of such parameters, since the moving powers multiply. The number can be bounded in advance by padding with constants. [Proposition 19.2.6](#proposition-constancy-of-adaptive-disk-observations-off-the-closure-of-evaluations) supplies the starting families of [Lemma 19.1.3](#lemma-iterating-the-scalar-level-extension-by-removing-lower-order-parameters) parameters.

For a holomorphic scalar $T$ with $\Re T\ge0$ we mean disk substitution for its Cayley transform $(1-T)/(1+T)$, using the constant convention above. Equivalently it suffices that

<a id="equation-moving-powers-disk-substitutions-and-finite-feedback-products-positive-real-parts-and-sums"></a>

$$
e^{-hT}\quad\text{is rigid for all positive
                    copy-dependent }h .
\tag{19.2.54}
$$

 Necessity follows by disk substitution. Conversely consider a target corresponding under the Cayley transform to $b+i d$, $b>0,\ d$ real, both varying by copy. Set $L=(T-i d)/b$ and $G=1/(1+L)$. The normalized test in property 2 is $2G-1$ times a unimodular constant per copy, by the two conformal maps to the disk sending the given point to zero. By [(19.2.54)](#equation-moving-powers-disk-substitutions-and-finite-feedback-products-positive-real-parts-and-sums), $e^{-L}$ is rigid. Where $\psi(G)\ne0$,

$$
\psi(e^{-L})=\exp(1-1/\psi(G)).
$$

 Indeed $G$ is in the closed disk of diameter $[0,1]$, as is $\psi(G)$ by the norm bound about $1/2$. The difference quotient of $v\mapsto\exp(1-1/v)$ about any nonzero point of this disk is bounded on the punctured disk by boundedness and local analyticity. Apply it before evaluating. The possible values of $\psi(G)$ with $\psi(e^{-L})$ fixed are a countable subset together with zero. Its connected image is a singleton. This proves property 2.

Consequently a finite sum of such $T$'s, with arbitrary nonnegative real coefficients constant on each copy, again has this property. So does its reciprocal when defined with positive real part, by disk substitution. In particular if $p_i$ have disk substitution, then so does

<a id="equation-moving-powers-disk-substitutions-and-finite-feedback-products-positive-real-parts-and-sums-2"></a>

$$
P=\sum_{i=1}^s c_i p_i,\qquad
                            \sum |c_i|\le1
\tag{19.2.55}
$$

 with a fixed bound on $s$. Indeed for any phase $\gamma$ per copy, $1-\gamma P$ is a sum of positive-real-part functions by splitting off the nonnegative constant $1-\sum |c_i|$. For any $t$, rotate so $\gamma t=r=|t|$. On $r<1/2$ use ordinary rigidity of $P$ and the bounded reciprocal to obtain rigidity of $\phi_r(\gamma P)$. On $r\ge1/2$ use [(19.2.17)](#equation-character-localization-for-finite-state-feedback-inputs-to-localization) with $h=(1-r)/r$ and solve for $\phi_r$, since $1/r\le2$ and $h/(h+1-\gamma P)$ is a bounded disk function of the Cayley transform. Thus property 2 holds. These arguments do not pass to growing finite sums without an independent uniform estimate.

<a id="part-moving-powers-disk-substitutions-and-finite-a-scalar-feedback-operation"></a>

#### (iii) A scalar feedback operation

For a holomorphic two by two contraction

<a id="equation-moving-powers-disk-substitutions-and-finite-feedback-a-scalar-feedback-operation"></a>

$$
V=\begin{pmatrix}a&b\\c&d\end{pmatrix},\qquad
                       P=a+b(1-d)^{-1}c
\tag{19.2.56}
$$

 assume $1-d$ never zero. By contractivity on the equilibrium input $(1,c/(1-d))^t$ we have $|P|\le1$. Suppose for every rotation of the first output by a constant phase and every unit vector $e\in\mathbb C^2$, the scalar compression $e^*V e$ of this rotated matrix has disk substitution. Choices vary freely by copy. Then $P$ has disk substitution. The hypothesis is verified below for finite-state transfers of bounded-length contractive words.

To prove property 2 rotate the output as in [Proposition 19.2.7(ii)](#part-moving-powers-disk-substitutions-and-finite-products-positive-real-parts-and-sums), writing $P,V$ now for the rotated objects and $r$ for the real target. Split off copies with $P\equiv1$. On the others both $A=1-d$ and $S=1-P$ are nowhere zero and accretive, meaning their real parts are nonnegative. Set

$$
\sigma=1-r,\quad q=S/\sigma,\quad G=(1+q)^{-1},\quad
         g_h(A)=h/(h+A).
$$

 At a character $\chi$ killing $\phi_r(P)$ we have $\chi(G)=1/2$. Indeed $(1-2G)=-\phi_r(P)(G+r(1-G))$. Here $q$ need not be bounded across the copies.

Use the dyadic telescoping list of [(19.2.18)](#equation-character-localization-for-finite-state-feedback-two-scales-chosen-by-the-character)

$$
a_h=g_h(A)-g_{h/2}(A)
      =\frac{g_h(A)(1-g_h(A))}{2-g_h(A)},\qquad h\in2^{\mathbb Z}.
$$

 It sums to one with a uniform pointwise sum of $3/4$ powers of absolute values. [(19.2.4)](#equation-iterating-countable-sums-with-a-uniform-tail-two-uniform-bounds-for-characters-2) lifts $\chi$ to the copies indexed by $h$ with $a_h$-value nonzero. This indexed function is rigid by the compression hypothesis applied to $d$. By [(19.2.11)](#equation-connected-lifts-detected-by-a-summable-family-propagating-a-value-across-a-continuum) obtain a compact connected lift $C_1$ projecting onto $C$, containing this lift of $\chi$, on which $g_h(A)$ is constant in character value, different from both zero and one. We use $h$ as a copy-dependent constant from now on.

The following replaces the restriction to $|A|\asymp h$ in [Theorem 19.2.3](#theorem-character-localization-for-finite-state-feedback). All indexed functions used for spectral lifting must be bounded on full copies.

<a id="part-moving-powers-disk-substitutions-and-finite-a-lattice-estimate-valid-on-the-full-domains"></a>

#### (iv) A lattice estimate valid on the full domains

Put $B=A/h$, and take principal square roots in the open right half-plane, extended to nonzero imaginary arguments. Define

$$
u=\sqrt{h/\sigma}\ c/A,\quad v=\sqrt{h/\sigma}\ b/A,\qquad
 T=\sqrt q\,\sqrt{1/B},\qquad L=1+4T .
$$

 All quantities are holomorphic on each copy. By the congruence calculation of [Theorem 19.2.3(iv)](#part-character-localization-for-finite-state-feedback-selecting-an-approximate-state),

<a id="equation-moving-powers-disk-substitutions-and-finite-feedback-a-lattice-estimate-valid-on-the"></a>

$$
|v-\bar u|^2\le4\Re q\,\Re(1/B)\le4(\Re T)^2 .
\tag{19.2.57}
$$

 For the last inequality use $\cos^2((\alpha+\beta)/2)-\cos\alpha\cos\beta =\sin^2((\alpha-\beta)/2)$ on the two arguments in $[-\pi/2,\pi/2]$. In particular $\Re L\ge1$. For $\alpha\in\mathbb C$ use

$$
X_0=u-\alpha,\qquad Y_0=v-\bar\alpha,\qquad
            D_\alpha=L^2+X_0Y_0,\quad J_\alpha=D_\alpha^{-4}.
$$

 Writing $s=|X_0|$, we have

$$
|L^2+s^2|^2=(|L|^2-s^2)^2+4s^2(\Re L)^2 .
$$

 The perturbation $X_0(Y_0-\bar X_0)$ has modulus at most $s\Re L/2$, hence at most a quarter of $|L^2+s^2|$. Also $|L^2+s^2|=|L+is||L-is|\ge \Re L\sqrt{|L|^2+s^2}$. It follows that

<a id="equation-moving-powers-disk-substitutions-and-finite-feedback-a-lattice-estimate-valid-on-the-2"></a>

$$
|D_\alpha|\ge c(1+|L|+s+|Y_0|),\qquad
        |J_\alpha|+|\nabla_\alpha J_\alpha|\le C(1+s)^{-4}.
\tag{19.2.58}
$$

 The derivative estimate follows by differentiating in the two real variables of $\alpha$.

With ordinary area measure,

<a id="equation-moving-powers-disk-substitutions-and-finite-feedback-a-lattice-estimate-valid-on-the-3"></a>

$$
\frac3\pi\int_{\mathbb C} J_\alpha\,dA(\alpha)=L^{-6}.
\tag{19.2.59}
$$

 Indeed translate $\alpha=u+\beta$. On each circle $|\beta|=s$, the denominator before taking the inverse fourth power is $L^2+s^2-\beta(v-\bar u)$. The strict perturbation estimate gives angular mean $(L^2+s^2)^{-4}$ for the inverse fourth power by a geometric expansion. Integrate in $s$ by the primitive of $(L^2+t)^{-4}$ in $t=s^2$. This also handles complex $L^2$ with negative real part.

On a square lattice $\mathcal L_\eta=\eta(\mathbb Z+i\mathbb Z)$, $0<\eta\le1$, [(19.2.58)](#equation-moving-powers-disk-substitutions-and-finite-feedback-a-lattice-estimate-valid-on-the-2) gives

<a id="equation-moving-powers-disk-substitutions-and-finite-feedback-a-lattice-estimate-valid-on-the-4"></a>

$$
\left\|\frac{3\eta^2}\pi\sum_{\alpha\in\mathcal L_\eta}J_\alpha
                    -L^{-6}\right\|_\infty\le C\eta,\qquad
 \sum_{\alpha\in\mathcal L_\eta}|J_\alpha|^{3/4}\le C\eta^{-2}.
\tag{19.2.60}
$$

 Compare each square to its center, using comparability of $1+|u-\alpha|$ on it and integrability of the third inverse power.

At the selected lift of $\chi$ in $C_1$, the bounded function $Z=1/L$ has nonzero value. In fact letting $g=g_h(A)$ we have the bounded identity

<a id="equation-moving-powers-disk-substitutions-and-finite-feedback-a-lattice-estimate-valid-on-the-5"></a>

$$
(1-Z)^2G(1-g)=16Z^2(1-G)g ,
\tag{19.2.61}
$$

 and $G$ has value $1/2$, while $g$ has value different from one. Choose $\eta$ positive small enough that the weighted sum in [(19.2.60)](#equation-moving-powers-disk-substitutions-and-finite-feedback-a-lattice-estimate-valid-on-the-4) has nonzero value there. There is no requirement of a universal mesh for this implication about character values. Apply [(19.2.4)](#equation-iterating-countable-sums-with-a-uniform-tail-two-uniform-bounds-for-characters-2) to obtain a lift $\psi$ to the copies now indexed also by $\alpha$, with $J=(J_\alpha)$ of nonzero value.

<a id="part-moving-powers-disk-substitutions-and-finite-keeping-the-selected-values-on-a-connected-lift"></a>

#### (v) Keeping the selected values on a connected lift

At each index use $\beta=\alpha,\alpha+1,\alpha+i$, and set

<a id="equation-moving-powers-disk-substitutions-and-finite-feedback-keeping-the-selected-values-on-a"></a>

$$
e_\beta=(1,\sqrt{\sigma/h}\,\beta)^t,\qquad
 m_\beta=e_\beta^*(I-V)e_\beta/\sigma
       =q+B(u-\beta)(v-\bar\beta),\qquad R_\beta=(1+m_\beta)^{-1}.
\tag{19.2.62}
$$

 These $R_\beta$ are bounded by one and rigid by the compression hypothesis. Indeed $R_\beta$ is the function $g_{\sigma/\|e_\beta\|^2}$ of $1-\widehat e_\beta^*V\widehat e_\beta$, with $\widehat e_\beta=e_\beta/\|e_\beta\|$.

Consider any compact connected subset above $C_1$ containing $\psi$ on which $J$ has no zero. On it each $R_\beta$ has nonzero character value. In fact

$$
Jg/R_\beta=Jg(1+m_\beta)
$$

 is bounded on the entire enlarged union. Use $q=BT^2$, $|Bg|=|1-g|\le1$, [(19.2.58)](#equation-moving-powers-disk-substitutions-and-finite-feedback-a-lattice-estimate-valid-on-the-2) and [(19.2.62)](#equation-moving-powers-disk-substitutions-and-finite-feedback-keeping-the-selected-values-on-a). As $g$ has nonzero character value, multiplication proves the assertion. Now $B=(1-g)/g$ and the three $m_\beta=1/R_\beta-1$ can be used in identities at the characters by clearing the indicated denominators. Their values so obtained are constant on the connected set, with $B\ne0$. The equations

<a id="equation-moving-powers-disk-substitutions-and-finite-feedback-keeping-the-selected-values-on-a-2"></a>

$$
\frac{m_{\alpha+1}-m_\alpha}{B}=1-X_0-Y_0,\qquad
 \frac{m_{\alpha+i}-m_\alpha}{B}=1+iX_0-iY_0,\qquad
                  q=m_\alpha-BX_0Y_0
\tag{19.2.63}
$$

 recover $X_0,Y_0,q$ as rational expressions in these bounded tests. To be explicit, substitute these expressions into $G(1+q)=1$ and multiply by the denominators, which are products of powers of $g,1-g,R_\beta$ and nonzero constants. This is a bounded holomorphic identity before evaluation. Hence $G$ has constant value $1/2$ on the connected set. Equation [(19.2.61)](#equation-moving-powers-disk-substitutions-and-finite-feedback-a-lattice-estimate-valid-on-the-5) gives only finitely many possibilities for $Z$, so this too has constant nonzero value. Finally substitute into

$$
J(1+Z^2X_0Y_0)^4=Z^8
$$

 and clear denominators in the same way. The right side has nonzero value, so $J$ is constant as well. No character has been applied directly to an unbounded state or a ratio with vanishing denominator.

Take the component at $\psi$ in the inverse image of $C_1$ cut down by $|\widehat J|\ge|\psi(J)|/2$. The preceding argument applies there. [(19.2.11)](#equation-connected-lifts-detected-by-a-summable-family-propagating-a-value-across-a-continuum) projects it onto all of $C_1$. Therefore $G$ has value $1/2$ on all of $C$, and the identity in [Proposition 19.2.7(iii)](#part-moving-powers-disk-substitutions-and-finite-a-scalar-feedback-operation) forces $\phi_r(P)$ to have value zero everywhere there since $G+r(1-G)$ has modulus at least $1/2$ at these characters. This proves property 2 and hence disk substitution for [(19.2.56)](#equation-moving-powers-disk-substitutions-and-finite-feedback-a-scalar-feedback-operation).

<a id="part-moving-powers-disk-substitutions-and-finite-consequence-for-finite-state-spaces"></a>

#### (vi) Consequence for finite state spaces

In [(19.2.15)](#equation-character-localization-for-finite-state-feedback-families-and-result) let $W$ be any uniformly bounded-length word of Hilbert contractions from [Proposition 19.1.4](#proposition-contractive-words-rational-slices-and-one-state-feedback) on [Lemma 19.1.3](#lemma-iterating-the-scalar-level-extension-by-removing-lower-order-parameters) parameters, with arbitrary intermediate Hilbert spaces. For a fixed number $k$ of feedback states and pointwise invertible $I-d$, its scalar output has disk substitution. At zero states this follows from [(19.1.24)](#equation-contractive-words-rational-slices-and-one-state-setup-and-use-of-the-estimates) and [Proposition 19.2.6](#proposition-constancy-of-adaptive-disk-observations-off-the-closure-of-evaluations). For the induction eliminate $k-1$ states, leaving the external coordinate and one state. The smaller block has invertible state denominator since a fixed vector of its compression would give a fixed vector for the full state block by contractivity. The resulting two by two matrix is a contraction by substituting the equilibrium of the eliminated coordinates. Its remaining scalar state denominator is nonzero by the Schur complement. Every rotated unit scalar compression is a transfer with $k-1$ states, inserting constant inclusions and projections into the word and keeping the eliminated coordinates. Thus [Proposition 19.2.7(iii)](#part-moving-powers-disk-substitutions-and-finite-a-scalar-feedback-operation)–[Proposition 19.2.7(v)](#part-moving-powers-disk-substitutions-and-finite-keeping-the-selected-values-on-a-connected-lift) apply. This induction also works whenever all the scalar compressions at zero states have disk substitution with arbitrary constant unit inputs and outputs.

One may now take arbitrary disk functions of these scalar outputs and iterate the operations of [Proposition 19.2.7(ii)](#part-moving-powers-disk-substitutions-and-finite-products-positive-real-parts-and-sums), with a fixed finite bound on the number of stages. One may use the resulting entries in the sums of [Proposition 19.2.2](#proposition-connected-lifts-detected-by-a-summable-family) with [(19.2.14)](#equation-connected-lifts-detected-by-a-summable-family-sums-and-the-possible-loss-in-2). For a row with one further unrestricted scalar and uniform Euclidean gap on the closed bidisk, [Proposition 19.2.2(v)](#part-connected-lifts-detected-by-a-summable-application-to-a-sufficient-criterion) gives uniform division, including the usual dilation and correction for algebra parents. The quantifiers require common bounds for the input classes before the sequence of examples. In particular this proof does not address unbounded state dimension. Iterated lifting in [(19.2.11)](#equation-connected-lifts-detected-by-a-summable-family-propagating-a-value-across-a-continuum) incurs no numerical count of labels, but the existence of a lift over the whole original continuum used the induction at every state. No limit of that induction for growing $k$ has been established.

<a id="lemma-disk-substitution-and-growing-state-spaces"></a>

### Lemma 19.2.8. Disk substitution and growing state spaces

We prove two estimates with no restriction on state dimension. The first reduces bounded rank **variation** of an operator to a fixed number of feedback states. The second controls a power of the state operator up to a Hilbert-Schmidt error. Their hypotheses differ. We then give three obstructions to specific attempts to remove restrictions on the states. There is no conclusion for arbitrary state contractions.

Use a countable disjoint union $X$ of bidisks. Write $U_X$ for the complement in $M(H^\infty(X))$ of the closure of the point evaluations. Use nonempty compact connected sets $C\subset U_X$. A scalar family is uniformly rigid if every assignment to the copies has constant character value on every such $C$. A family of maps $p:\mathbb D^2\to\mathbb D$ has **disk substitution** if $H(p)$ is uniformly rigid with arbitrary disk Schur functions $H$ varying by copy. These are [Proposition 19.2.2(v)](#part-connected-lifts-detected-by-a-summable-application-to-a-sufficient-criterion) and [Proposition 19.2.7(i)](#part-moving-powers-disk-substitutions-and-finite-a-criterion-using-powers). Open disk constants are allowed. Constants on the circle are separated before an arbitrary disk operation.

We use [Proposition 19.1.4(i)](#part-contractive-words-rational-slices-and-one-setup-and-use-of-the-estimates)–[Proposition 19.1.4(iii)](#part-contractive-words-rational-slices-and-one-a-rational-degree-bound-in-one-variable) and [Proposition 19.2.7(vi)](#part-moving-powers-disk-substitutions-and-finite-consequence-for-finite-state-spaces) on the original coordinates. To replace the two coordinates by any two parameters with disk substitution we use the separate graph argument in [Proposition 19.2.9(i)](#part-using-disk-substitutions-as-inputs-to-statement)–[Proposition 19.2.9(iii)](#part-using-disk-substitutions-as-inputs-to-induction-and-consequences). All dimension reductions and numerical estimates below are on independent variables before using any character argument.

<a id="part-disk-substitution-and-growing-state-spaces-a-bounded-rank-of-variation"></a>

#### (i) A bounded rank of variation

Let $W(x)=\left(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\right)$ be a holomorphic disk family of contractions on $\mathbb C\oplus\mathcal H$, with arbitrary Hilbert space $\mathcal H$. Let $Y(y)$ be a holomorphic disk family of contractions on $\mathcal H$. Here and below holomorphy on each input suffices. Assume $I-d(x)Y(y)$ is invertible pointwise on the open bidisk. Define

<a id="equation-disk-substitution-and-growing-state-spaces-a-bounded-rank-of-variation"></a>

$$
P(x,y)=a(x)+b(x)Y(y)(I-d(x)Y(y))^{-1}c(x),\qquad
       \operatorname{rank}(d(x)-d(0))\le e\quad (|x|<1).
\tag{19.2.64}
$$

 Then $P$ is a scalar transfer of a word of contractions of length bounded by an absolute constant on $x,y,x$, with at most $e+2$ feedback states and pointwise invertible state denominator. In particular $P$ has disk substitution with uniformity for fixed $e$. This includes arbitrary constant $d$. The finite rank subspaces may move freely. The norms of $d(0)$ and $Y(y)$ may equal one. One can replace the base point zero by any chosen point in the disk via a disk automorphism. Holomorphy of a contraction on fixed inputs gives operator norm holomorphy as well, since the Taylor coefficients on vectors are bounded operators by the local Cauchy estimates and their series converges in operator norm on smaller disks.

**Changing the state variables.** Write $d_0=d(0)$,

$$
D=(I-d_0^*d_0)^{1/2},\qquad D_*=(I-d_0d_0^*)^{1/2}.
$$

 For scalar input $s$, state input $h$, and outputs $(r,k)^t=W(x)(s,h)^t$, put

<a id="equation-disk-substitution-and-growing-state-spaces-a-bounded-rank-of-variation-2"></a>

$$
k=D_*u+d_0 h,\qquad t=D h-d_0^*u .
\tag{19.2.65}
$$

 We will show that $u$ can be taken in $\overline{\operatorname{ran}D_*}$ and that there is a holomorphic disk contraction $K(x)$ on $\mathbb C\oplus\mathcal H$ with

<a id="equation-disk-substitution-and-growing-state-spaces-a-bounded-rank-of-variation-3"></a>

$$
(r,u)^t=K(x)(s,t)^t,\qquad \operatorname{rank}K(x)\le e+2,
                       \qquad \|K_{22}(x)\|\le |x|.
\tag{19.2.66}
$$

 The identity is required for every original input. The block

$$
\begin{pmatrix}-d_0^*& D\\ D_*&d_0\end{pmatrix}
$$

 is unitary by $D d_0^*=d_0^*D_*$, obtained by polynomial approximation of the square root. Thus $\|t\|^2+\|k\|^2=\|u\|^2+\|h\|^2$.

First suppose $\|d_0\|<1$. Then

$$
u=D_*^{-1}\big(c(x)s+(d(x)-d_0)h\big),\qquad
   t=D^{-1}\big((I-d_0^*d(x))h-d_0^*c(x)s\big) .
$$

 For fixed $s,t$ this uniquely determines $h$, hence $r,u$, holomorphically. Contractivity of $W$ and the unitary identity give $|r|^2+\|u\|^2\le |s|^2+\|t\|^2$. The range of the $u$ part has dimension at most $1+e$. At $x=0,\ s=0$ it is zero, giving the last estimate of [(19.2.66)](#equation-disk-substitution-and-growing-state-spaces-a-bounded-rank-of-variation-3) by scalar Schwarz tests.

For general $d_0$ apply this construction to $\alpha W$, $0<\alpha<1$, with blocks $D_\alpha,D_{*,\alpha}$ defined using $\alpha d_0$. Take a common weak operator limit of $K_\alpha(x)$ along a subnet as $\alpha\uparrow1$ of all Taylor coefficients. Explicitly, use weak operator compactness of each coefficient ball by bounded scalar pairings and product compactness. Each coefficient has norm at most one by Cauchy estimates, so summation on compact subdisks gives a holomorphic contraction $K(x)$ and pointwise weak operator convergence. The rank bound persists by vanishing of all scalar minors of size $e+3$, and the block norm bound persists by testing pairings.

Here one needs **strong** control of the varying inputs in [(19.2.66)](#equation-disk-substitution-and-growing-state-spaces-a-bounded-rank-of-variation-3). Expand $c(x)=\sum c_j x^j,\ d(x)=\sum d_j x^j$. Contractivity of the lower row gives, by testing its adjoint on a vector and integrating on circles increasing to the boundary,

$$
\sum_{j\ge0}c_j c_j^*+\sum_{j\ge1}d_jd_j^*\le D_*^2
$$

 as quadratic forms. In particular for each fixed $s,h,x$ the vector $w=c(x)s+(d(x)-d_0)h$ satisfies

$$
|\langle w,v\rangle|\le
         \frac{(|s|^2+\|h\|^2)^{1/2}}{\sqrt{1-|x|^2}}\|D_*v\|
$$

 by Cauchy–Schwarz. Thus $w=D_*u$ for unique $u\in\overline{\operatorname{ran}D_*}$ by representing the resulting functional on that subspace. On the original input $(s,h)$ the corresponding vector for $\alpha W$ is

$$
u_\alpha=\alpha D_{*,\alpha}^{-1}D_*u\longrightarrow u
                         \quad\text{in norm}.
$$

 Indeed $A_\alpha=\alpha D_{*,\alpha}^{-1}D_*$ is a positive contraction. It commutes with $D_*$ and

$$
D_*^2(I-A_\alpha)^2\le D_*^2(I-A_\alpha^2)
        =(1-\alpha^2)D_*^2D_{*,\alpha}^{-2}\le(1-\alpha^2)I .
$$

 Use density of $\operatorname{ran}D_*$ in its closure. Also $D_\alpha\to D$ in norm by continuous functional calculus. Consequently $t_\alpha=D_\alpha h-\alpha d_0^*u_\alpha\to t$ in norm, and taking weak limits in $K_\alpha(x)(s,t_\alpha)^t=(\alpha r,u_\alpha)^t$ proves [(19.2.66)](#equation-disk-substitution-and-growing-state-spaces-a-bounded-rank-of-variation-3). We have never used a uniform bound on the original state inverses.

**Factoring the finite rank disk map.** Put $\mathcal G=\mathbb C\oplus\mathcal H$. We claim

<a id="equation-disk-substitution-and-growing-state-spaces-a-bounded-rank-of-variation-4"></a>

$$
K(x)=M(x)N(x),\quad
      N(x):\mathcal G\to E,\quad M(x):E\to\mathcal G,\qquad
                  \dim E\le e+2,
\tag{19.2.67}
$$

 with both factors holomorphic contractions. For a proof, let $\mathcal V$ be the closed span in $H^2(\mathcal G)$ of $x^j K(x)v$ for $j\ge0,\ v\in\mathcal G$, and $E=\mathcal V\ominus x\mathcal V$. Orthogonality gives $\mathcal V=\bigoplus_{j\ge0} x^j E$, since $\bigcap_j x^j\mathcal V=0$. Hence $M(x)e=e(x)$ defines an isometric multiplication operator from $H^2(E)$ onto $\mathcal V$. This follows first on polynomials by the orthogonal sum and then by continuity of evaluations. Multiplication by $K$ is a contraction into $\mathcal V$ by integration over circles and polynomial density. Composing with the inverse isometry gives a contraction commuting with shifts, hence multiplication by $N$. Indeed use its values on constant inputs and then extend from polynomials. For either operator, applying the adjoint to a scalar reproducing kernel times a vector gives the same kernel times the adjoint of the pointwise operator, proving pointwise contractivity.

Every value $M(x)e$ belongs to $\operatorname{ran}K(x)$, by continuity of evaluation and closedness of this finite dimensional space. For any finite orthonormal list $e_1,\ldots,e_b$ of $E$, pointwise $\sum\|M(x)e_j\|^2\le e+2$ by rank and contractivity. Integrating over circles and increasing the radii to one gives $b\le e+2$ by the isometry. This proves [(19.2.67)](#equation-disk-substitution-and-growing-state-spaces-a-bounded-rank-of-variation-4).

**Closing the feedback.** Define the holomorphic disk contraction

<a id="equation-disk-substitution-and-growing-state-spaces-a-bounded-rank-of-variation-5"></a>

$$
T(y)=-d_0^*+D Y(y)(I-d_0Y(y))^{-1}D_* .
\tag{19.2.68}
$$

 The indicated inverse exists by the hypothesis at $x=0$. In [(19.2.65)](#equation-disk-substitution-and-growing-state-spaces-a-bounded-rank-of-variation-2) impose $h=Y(y)k$. Then $t=T(y)u$, and the unitary identity proves $\|t\|\le\|u\|$ for every $u$, by first solving $k=(I-d_0Y(y))^{-1}D_*u$. For the original equilibrium $k=(I-d(x)Y(y))^{-1}c(x)s$, [(19.2.66)](#equation-disk-substitution-and-growing-state-spaces-a-bounded-rank-of-variation-3) therefore gives $r=P(x,y)s$ from $(r,u)^t=K(x)(s,T(y)u)^t$.

Write $M=(M_1,M_2)^t,\ N=(N_1,N_2)$ in the external scalar and state blocks. The new colligation on $\mathbb C\oplus E$ is

<a id="equation-disk-substitution-and-growing-state-spaces-a-bounded-rank-of-variation-6"></a>

$$
\begin{pmatrix}
                0&M_1\\ N_1&N_2 T M_2
             \end{pmatrix}.
\tag{19.2.69}
$$

 It is a word of contractions. On $(s,\xi)$ apply $M(x)$ to $\xi$, apply $T(y)$ to the second output while keeping $s,M_1\xi$, and apply $N(x)$ to $s,T(y)M_2\xi$, using constant permutations. For the lower right block $A=N_2 T M_2$ one even has

$$
A^j=N_2 T(K_{22}T)^{j-1}M_2,\qquad
                     \|A^j\|\le |x|^{j-1}\quad (j\ge1)
$$

 with the zeroth power convention, since $K_{22}=M_2N_2$. A fixed state for the lower right block would give $u=M_2\xi=K_{22}Tu$, hence $u=0$ by [(19.2.66)](#equation-disk-substitution-and-growing-state-spaces-a-bounded-rank-of-variation-3) and $\xi=0$. Thus the denominator is invertible by finite dimensionality. At the original equilibrium choose $\xi=N(x)(s,T(y)u)^t$. Then $M_1\xi=r,\ M_2\xi=u$, so the new transfer gives exactly $P$. This proves the reduction. If $E=0$ the output is zero. Use [Proposition 19.2.7(vi)](#part-moving-powers-disk-substitutions-and-finite-consequence-for-finite-state-spaces), or [Proposition 19.2.9(i)](#part-using-disk-substitutions-as-inputs-to-statement)–[Proposition 19.2.9(iii)](#part-using-disk-substitutions-as-inputs-to-induction-and-consequences) for further substitutions, with this bound on the number of states.

**Without the rank bound.** The same construction still gives [(19.2.65)](#equation-disk-substitution-and-growing-state-spaces-a-bounded-rank-of-variation-2)–[(19.2.66)](#equation-disk-substitution-and-growing-state-spaces-a-bounded-rank-of-variation-3) except for the rank claim, and [(19.2.68)](#equation-disk-substitution-and-growing-state-spaces-a-bounded-rank-of-variation-5). In particular the output of any such system is exactly

$$
K_{11}(x)+K_{12}(x)T(y)(I-K_{22}(x)T(y))^{-1}K_{21}(x)
                \quad\text{with}\quad \|K_{22}(x)\|\le |x| .
$$

 The inverse exists by that inequality. This is useful on a fixed smaller $x$-disk. It gives no uniform geometric tail as $|x|\uparrow1$. The argument through [(19.2.67)](#equation-disk-substitution-and-growing-state-spaces-a-bounded-rank-of-variation-4) needs the rank bound for a uniform dimension.

<a id="part-disk-substitution-and-growing-state-spaces-a-power-estimate-up-to-hilbert-schmidt-error"></a>

#### (ii) A power estimate up to Hilbert-Schmidt error

Let $W(x)$ be a holomorphic disk family of contractions on $\mathbb C\oplus\mathcal H$ with arbitrary Hilbert space $\mathcal H$. Holomorphy on fixed inputs suffices. Use the block notation

<a id="equation-disk-substitution-and-growing-state-spaces-a-power-estimate-up-to-hilbert"></a>

$$
W=\begin{pmatrix}a&b\\ c&d\end{pmatrix},\qquad
          P(x,y)=a(x)+y b(x)(I-y d(x))^{-1}c(x).
\tag{19.2.70}
$$

 Take $|x|,|y|<1$. The inverse exists by the geometric series, and the contraction sends $(1,yv)^t$ to $(P,v)^t$ for $v=(I-yd)^{-1}c$, giving $|P|\le1$.

Suppose that for fixed $m\ge1,\ \rho<1,\ L<\infty$, at each $x$ one has

<a id="equation-disk-substitution-and-growing-state-spaces-a-power-estimate-up-to-hilbert-2"></a>

$$
d(x)^m=R+B,\qquad \|R\|\le\rho,\qquad
                               \|B\|_{\rm HS}\le L.
\tag{19.2.71}
$$

 The decomposition need not vary analytically or even measurably with $x$. For example if $d(x)^m$ is within $\rho$ in norm of rank at most $e$, one can use $L=2\sqrt e$ whenever the indicated approximant exists, or slightly enlarge $\rho$ first if given only an infimum.

Then the following two bounds hold simultaneously for every $t\in\mathbb D$, with $x$ arbitrary. Write

$$
\phi_t(P(x,y))=\sum_{j\ge0}h_j(x)y^j,\qquad
                  M=(3\sqrt m+L)/(1-\rho).
$$

 We have

<a id="equation-disk-substitution-and-growing-state-spaces-a-power-estimate-up-to-hilbert-3"></a>

$$
\sup_N\|(h_{i+j+1}(x))_{0\le i,j<N}\|_{S_1}\le M^2,\qquad
                    \sum_{j\ge0}|h_j(x)|\le1+2M^2 .
\tag{19.2.72}
$$

 In particular [(19.1.27)](#equation-contractive-words-rational-slices-and-one-state-a-rational-degree-bound-in-one-2) gives [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) for $P$ on independent variables if nonconstant. [Proposition 19.2.9(i)](#part-using-disk-substitutions-as-inputs-to-statement) allows $P$ to be applied to any two parameters having disk substitution, retaining that property. Steps in this paragraph also allow $P$ constant with the stated convention.

**Proof.** Fix $x$. Put $D=1-\bar t a,\ \lambda=\sqrt{1-|t|^2}$. A contraction realizing $\phi_t(P)$ has blocks

<a id="equation-disk-substitution-and-growing-state-spaces-a-power-estimate-up-to-hilbert-4"></a>

$$
a_t=(a-t)/D,\quad b_t=\lambda b/D,\quad
     c_t=\lambda c/D,\quad d_t=d+\bar t c b/D.
\tag{19.2.73}
$$

 Indeed, feed a scalar $s$ and a state $h$ into the system

$$
(v,k)^t=W(u,h)^t,\qquad
       (u,r)^t=\begin{pmatrix}\lambda&\bar t\\-t&\lambda\end{pmatrix}(s,v)^t.
$$

 The second matrix is unitary. The scalar equations are uniquely solvable since $D\ne0$. Cancellation of $|u|^2,|v|^2$ gives $|r|^2+\|k\|^2\le |s|^2+\|h\|^2$, and the map $(s,h)\mapsto(r,k)$ has blocks [(19.2.73)](#equation-disk-substitution-and-growing-state-spaces-a-power-estimate-up-to-hilbert-4). Setting $h=yk$ gives $v=P u$, hence $r=\phi_t(P)s$.

By telescoping powers, $d_t^m-d^m$ has rank at most $m$. Its norm is at most two by contractivity of both powers. Thus $d_t^m=R+B_t$, with $\|B_t\|_{\rm HS}\le L+2\sqrt m$, uniformly even when $D$ is tiny.

Let $O_N:\mathcal H\to\mathbb C^N$ have rows $b_t d_t^j$ and $C_N:\mathbb C^N\to\mathcal H$ have columns $d_t^j c_t$, $0\le j<N$. Both have norm at most one. For the first, telescope $|b_t v|^2\le\|v\|^2-\|d_t v\|^2$ on forward iterates. For the second, apply the same argument to the adjoint system. If $N>m$, the first $m$ rows of $O_N$ have Hilbert-Schmidt norm at most $\sqrt m$, and the remaining rows are $O_{N-m}d_t^m$. Therefore

$$
\|O_N\|_{\rm HS}
       \le \sqrt m+\rho\|O_N\|_{\rm HS}+\|O_{N-m}\|\|B_t\|_{\rm HS}.
$$

 For $C_N$ the last columns are $d_t^m C_{N-m}$, giving the same inequality. For smaller $N$ the bound $\sqrt m$ suffices. Thus both Hilbert-Schmidt norms are at most $M$.

The matrix in [(19.2.72)](#equation-disk-substitution-and-growing-state-spaces-a-power-estimate-up-to-hilbert-3) is $O_N C_N$ since $h_{j+1}=b_t d_t^j c_t$. The trace norm bound follows by Cauchy–Schwarz in the Hilbert-Schmidt pairing against contractions. Also

$$
|h_{2j+1}|+|h_{2j+2}|
              \le 2\|b_t d_t^j\|\,\|d_t^j c_t\| .
$$

 Summing by Cauchy–Schwarz and using $|h_0|\le1$ proves [(19.2.72)](#equation-disk-substitution-and-growing-state-spaces-a-power-estimate-up-to-hilbert-3). The passage to disk parameters uses the scalar coefficient factorization in [(19.1.28)](#equation-contractive-words-rational-slices-and-one-state-a-rational-degree-bound-in-one-3) in the **one** disk $x$, followed by a length-three word on $x,y,x$. We make no factorization assertion on a higher dimensional base.

One may also start with the external space $\mathbb C^{k+1}$ instead of $\mathbb C$ in [(19.2.70)](#equation-disk-substitution-and-growing-state-spaces-a-power-estimate-up-to-hilbert). For every pair of unit input and output vectors the corresponding coefficient of the external transfer is a scalar transfer with unchanged $d$. Compress the colligation on the external spaces alone, leaving the states intact. Hence all these coefficients have disk substitution, allowing independent choices by copy. After the substitution, close any fixed $k$ external coordinates as feedback states provided the new state denominator is invertible pointwise. The resulting scalar has disk substitution by the final induction in [Proposition 19.2.7(vi)](#part-moving-powers-disk-substitutions-and-finite-consequence-for-finite-state-spaces). This permits both an infinite block under [(19.2.71)](#equation-disk-substitution-and-growing-state-spaces-a-power-estimate-up-to-hilbert-2) and a bounded number of additional states with no inverse norm hypothesis.

All these rigid entries, and the sums allowed in [(19.2.14)](#equation-connected-lifts-detected-by-a-summable-family-sums-and-the-possible-loss-in-2), may be used with one further arbitrary scalar in a row of fixed finite length with $\delta\le |F|\le1$. [Proposition 19.2.2(v)](#part-connected-lifts-detected-by-a-summable-application-to-a-sufficient-criterion) gives a bounded holomorphic inverse with a single bound for fixed class data. For bidisk algebra parents the gap is on the closed bidisk. Dilating the column sufficiently close to radius one for the individual parent makes its pairing differ from one by at most $1/2$ there. Dividing by this pairing gives an algebra column at cost at most twice the holomorphic bound.

<a id="part-disk-substitution-and-growing-state-spaces-why-normality-alone-cannot-give"></a>

#### (iii) Why normality alone cannot give [(19.2.72)](#equation-disk-substitution-and-growing-state-spaces-a-power-estimate-up-to-hilbert-3)

If $d(x)$ is normal for every $x$, the bounds [(19.2.72)](#equation-disk-substitution-and-growing-state-spaces-a-power-estimate-up-to-hilbert-3) hold at $t=0$ with $M=1$ without [(19.2.71)](#equation-disk-substitution-and-growing-state-spaces-a-power-estimate-up-to-hilbert-2). In fact at fixed $x$ put $D=(I-d^*d)^{1/2}=(I-dd^*)^{1/2}$. Contractivity implies $b^*=D u,\ c=Dv$ for unit ball vectors $u,v$ by $|b h|,\ |c^* h|\le\|Dh\|$ and representation on $\overline{\operatorname{ran}D}$. Hence

$$
\sum_{j=0}^{N-1}\|d^{*j}b^*\|^2
       =\sum_{j=0}^{N-1}\|D d^{*j}u\|^2
       =\|u\|^2-\|d^{*N}u\|^2\le1
$$

 and likewise for $d^j c$. The same factorization in [Lemma 19.2.8(ii)](#part-disk-substitution-and-growing-state-spaces-a-power-estimate-up-to-hilbert-schmidt-error) gives the stated bounds. This yields absolute oscillation trees in the independent variables by [(19.1.28)](#equation-contractive-words-rational-slices-and-one-state-a-rational-degree-bound-in-one-3), hence rigidity for the output after disk substitutions by [Proposition 19.2.9](#proposition-using-disk-substitutions-as-inputs-to-further-observations) and uniform division with one free scalar by [Proposition 19.2.2](#proposition-connected-lifts-detected-by-a-summable-family). The normalized coefficient assertion for all $t$ is different.

Here are constant colligations with $d=rU$ for finite dimensional unitary $U$ on which the normalized coefficient sum in [(19.2.72)](#equation-disk-substitution-and-growing-state-spaces-a-power-estimate-up-to-hilbert-3) diverges. The output depends only on $y$.

For $N=2^n$ use polynomials $A_0=B_0=1$ and

$$
A_{j+1}=A_j+z^{2^j}B_j,\qquad B_{j+1}=A_j-z^{2^j}B_j .
$$

 Both at stage $j$ have $2^j$ coefficients of modulus one by disjoint supports. Their squared moduli on the circle sum to $2^{j+1}$ by induction. Hence

$$
G(z)=zA_n(z)/(2\sqrt{2N})
$$

 is bounded by $1/2$ on the disk, with $G(0)=0$. For $H=(1+G)/(1-G)$ use the probability $\Re H(\bar\xi)\,dm(\xi)$ on the unit circle with normalized Haar measure. Its moments give

$$
\int (1-z\xi)^{-1}\Re H(\bar\xi)\,dm(\xi)
                    =(1+H(z))/2=1/(1-G(z))
$$

 by Fourier expansion. Replace the probability by a finite one $\mu$ matching the first $N$ moments. Indeed the integral of $(\xi,\ldots,\xi^N)$ is a limit of convex combinations, and each finite combination reduces to at most $2N+1$ points by eliminating a weight along a real affine dependence. The latter set of combinations is compact.

Let $U$ be diagonal with the atoms of $\mu$ as entries and $v$ the unit vector of square roots of the masses. Write

$$
J(z)=v^*(I-zU)^{-1}v,\qquad G_\mu=1-1/J .
$$

 Here $\Re J>1/2$, and $G_\mu$ agrees with $G$ through degree $N$. For $r=1-1/(2N)$ put

$$
W=\begin{pmatrix}
          r&-\sqrt{1-r^2}\,v^*U\\
          \sqrt{1-r^2}\,v&rU
         \end{pmatrix}.
$$

 After the unitary change of state input $h\mapsto Uh$, this acts by a two dimensional rotation on the scalar and the $v$ channel, and scales the remaining channels by $r$. It is a contraction. Directly

$$
P(y)=r-(1-r^2)(J(ry)-1)/r,\qquad
                        \phi_r(P(y))=-G_\mu(ry)/r .
$$

 The first $N$ nonconstant coefficients of the last function have absolute sum at least $\sqrt N/(4\sqrt2)$, since $r^{N-1}\ge1/2$. This rules out the normalized sum bound under normality alone. It is no obstruction to disk substitution for these one-variable examples.

<a id="part-disk-substitution-and-growing-state-spaces-simultaneous-scalar-compressions-can-require-linearly-many-queries"></a>

#### (iv) Simultaneous scalar compressions can require linearly many queries

We test a proposed replacement for the three scalar tests of [(19.2.26)](#equation-character-localization-for-finite-state-feedback-three-scalar-tests-recover-the-normalized)–[(19.2.29)](#equation-character-localization-for-finite-state-feedback-three-scalar-tests-recover-the-normalized-4). At each node allow an arbitrary scalar probe

<a id="equation-disk-substitution-and-growing-state-spaces-simultaneous-scalar-compressions-can-require-linearly"></a>

$$
H(e^*W f),
\tag{19.2.74}
$$

 where $e,f$ are any constant unit vectors and $H$ any disk Schur function, followed by a partition [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class) with bounds $B,K\ge1$. The choices may use the entire analytic example and all earlier labels. Constant probes need no query. This includes rotated quadratic compressions and moving normalizations. It excludes direct queries of the original disk variable and probes of products of several copies of $W$.

Fix any $0<\tau\le1/4$ and put $a=1-2\tau$. For every $n$ there is a polynomial disk contraction $W(z)$ with $n$ states, $d=0$, whose scalar transfer $P=a(z)+b(z)c(z)$ satisfies the following. If a tree of [(19.2.74)](#equation-disk-substitution-and-growing-state-spaces-simultaneous-scalar-compressions-can-require-linearly) has depth at most $D$ and

<a id="equation-disk-substitution-and-growing-state-spaces-simultaneous-scalar-compressions-can-require-linearly-2"></a>

$$
n>256 B^2K^2D,
\tag{19.2.75}
$$

 then some leaf contains both a zero of $\phi_a(P)$ and a point where $|\phi_a(P)|\ge1/3$. Thus even at a fixed target scale this model cannot give a dimension independent [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) tree at radius $1/3$.

Use the $n$ coordinate vectors $v_j$ of the state space and the values

$$
W_0=\begin{pmatrix}a&0\\0&0\end{pmatrix},
      \qquad
      W_j=\begin{pmatrix}a&\sqrt\tau\,v_j^*\\
                              \sqrt\tau\,v_j&0\end{pmatrix},
                            \quad 1\le j\le n .
$$

 They are strictly contractive since $1-a-\tau>0,\ 1+a-\tau>0$ give positivity of $I\mp W_j$ on the active two dimensional space. These are values of a single contraction at **interior** points. Take the $n+1$ roots of unity $\xi_j$ and

$$
l_j(z)=\left(\frac1{n+1}\sum_{k=0}^n(\bar\xi_j z)^k\right)^2 .
$$

 Then $l_j(\xi_i)=\mathbf1_{i=j}$ and $\sum|l_j(z)|\le1$ on the closed disk by orthogonality of the finite Fourier matrix. Hence $W(z)=\sum l_j(z/r)W_j$ is strictly contractive there for $r<1$ sufficiently close to one by uniform continuity for this finite polynomial. It takes the listed values at $r\xi_j$. The corresponding transfer values are $a$ and $a+\tau$, so the normalized values are zero and $1/(3-2\tau)$. The first column entry $a(z)$ here means the upper left entry of the polynomial, equal to the constant target $a$ at the test points.

For one probe let $s_j=e^*W_j f$ and $A=\|e_{\rm st}\|^2+\|f_{\rm st}\|^2$, where the subscript denotes the state part. Then

$$
1-|s_0|\ge 2\tau+A/4,\qquad
                 \sum_{j=1}^n |s_j-s_0|^2\le2\tau A .
$$

 Indeed the product of the two scalar input and output moduli is at most $1-A/2$. With pseudohyperbolic distance $d_{\mathbb D}$ this gives

<a id="equation-disk-substitution-and-growing-state-spaces-simultaneous-scalar-compressions-can-require-linearly-3"></a>

$$
\sum_{j=1}^n d_{\mathbb D}(H(s_j),H(s_0))^2
       \le \frac{2\tau A}{(2\tau+A/4)^2}\le1
\tag{19.2.76}
$$

 by Schwarz–Pick and $|1-\bar s_0 s_j|\ge1-|s_0|$. On the path at $r\xi_0$ choose a largest label at each step. Its weight is at least $1/B$. It remains positive within pseudohyperbolic distance $h=1/(16BK)$. In fact the segment from the probe value $s$ to any such point has length at most $2h(1-|s|)/(1-h)$ and boundary distance at least $(1-|s|)/2$. Integrate the derivative bound of [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class). By [(19.2.76)](#equation-disk-substitution-and-growing-state-spaces-simultaneous-scalar-compressions-can-require-linearly-3) at most $256 B^2K^2$ other test points can be lost at each query. This proves [(19.2.75)](#equation-disk-substitution-and-growing-state-spaces-simultaneous-scalar-compressions-can-require-linearly-2), even for adaptive choices.

On arbitrary constant input matrices there is also an exact measurement obstruction. For a deterministic algorithm using fewer than $n/2$ bilinear probes chosen from the preceding numerical answers, follow its queries on $W_0$. A state unit vector orthogonal to the state parts of all the input and output vectors gives exactly the same answers on the corresponding matrix $W_j$ with that vector in place of $v_j$. This version presumes access to the unknown matrix only through those answers. The polynomial example concerned a known analytic function and the partition model.

These failures do not preclude character selection, which can choose labels and domains before the scalar tests. Indeed this example depends only on one disk, and with $d=0$ the term $bc$ is already a short product of blocks.

<a id="part-disk-substitution-and-growing-state-spaces-an-obstruction-to-a-universal-sparse-choice-of-state-directions"></a>

#### (v) An obstruction to a universal sparse choice of state directions

A different proposed strategy is a single family of analytic functions of the matrix data which would choose a bounded dimensional subspace seeing the equilibrium, as the lattice functions of [Theorem 19.2.3](#theorem-character-localization-for-finite-state-feedback) and [Proposition 19.2.7](#proposition-moving-powers-disk-substitutions-and-finite-feedback-on-connected-sets) do in one state dimension. There is a topological obstruction even to continuous functions with a uniform absolute tail at small values.

Fix $0<\sigma<1$. For $x$ on the **real** unit sphere $S^{n-1}$, consider

$$
V_x=\begin{pmatrix}0&\sqrt{1-\sigma}\,x^t\\
                                 \sqrt{1-\sigma}\,x&0\end{pmatrix}.
$$

 These are strict contractions with $I-d=I,\ S=1-P=\sigma$ and normalized equilibrium $u=\sqrt{(1-\sigma)/\sigma}\,x$. Suppose that for every $n$ there are countably many continuous functions $J_i(x)$ with

<a id="equation-disk-substitution-and-growing-state-spaces-an-obstruction-to-a-universal-sparse"></a>

$$
\sum_i |J_i(x)|\le K,\qquad
 \left|\sum_i J_i(x)\right|\ge b>0,\qquad
     \lim_{h\downarrow0}\ \sup_{n,x}\sum_{|J_i(x)|<h}|J_i(x)|=0 .
\tag{19.2.77}
$$

 Here constants can depend on the fixed scale. This includes any uniform bound on $\sum|J_i|^p$ for $0<p<1$ together with the lower bound on the sum. Choose $h>0$ so the tail below $2h$ is less than $b$.

For each index suppose a fixed real subspace $L_i$ of dimension at most $D$ is given, possibly depending on $n$. If

<a id="equation-disk-substitution-and-growing-state-spaces-an-obstruction-to-a-universal-sparse-2"></a>

$$
|J_i(x)|>h\quad\Longrightarrow\quad
                         \operatorname{proj}_{L_i}x\ne0,
\tag{19.2.78}
$$

 then $n\le DK/h$. Complex subspaces of dimension $D_0$ may be used at cost $D=2D_0$ by spanning the real and imaginary parts of a basis.

Indeed the open sets $\{|J_i|>h\}$ cover the sphere by [(19.2.77)](#equation-disk-substitution-and-growing-state-spaces-an-obstruction-to-a-universal-sparse), with at most $K/h$ of them at any point. Take a finite subcover and smooth nonnegative weights $\psi_i$ subordinate to it summing to one. For instance normalize finitely many smooth bumps from a cover by smaller spherical caps, grouping by index. Put

$$
T(x)=\sum_i\psi_i(x)\operatorname{proj}_{L_i}x .
$$

 Then $x\cdot T(x)>0$ by [(19.2.78)](#equation-disk-substitution-and-growing-state-spaces-an-obstruction-to-a-universal-sparse-2), so $T/\|T\|$ is homotopic to the identity by normalizing the straight segments. If $n>DK/h$, its range is contained in a finite union of proper subspaces, one for each possible active set. It misses a point on the sphere and is homotopic to a constant by stereographic projection. This is impossible for $n\ge2$, since the integral of the pullback of a volume form over the sphere is invariant under smooth homotopy by Stokes' theorem, and the identity and the constant give different integrals. In dimension one the nonzero projection requirement already gives the result.

Thus no dimension independent version of [(19.2.77)](#equation-disk-substitution-and-growing-state-spaces-an-obstruction-to-a-universal-sparse) can select even a nonorthogonal direction by a bounded dimensional list for each large index at this scale. In particular the condition would hold if every such index supplied a fixed center approximating $u$ within error strictly smaller than its norm. This tests a universal analytic formula on the matrix data. It does not exclude functions chosen separately on an individual bidisk realization with no continuity requirement across the family $V_x$, or tests which estimate the scalar output without detecting any direction. The scalar output on this sphere is constant.

<a id="part-disk-substitution-and-growing-state-spaces-remaining-question"></a>

#### (vi) Remaining question

The rank condition [(19.2.64)](#equation-disk-substitution-and-growing-state-spaces-a-bounded-rank-of-variation) restricts how the whole state operator varies. The power condition [(19.2.71)](#equation-disk-substitution-and-growing-state-spaces-a-power-estimate-up-to-hilbert-2) controls the two finite matrices of orbit vectors in [Lemma 19.2.8(ii)](#part-disk-substitution-and-growing-state-spaces-a-power-estimate-up-to-hilbert-schmidt-error) after every scalar normalization. The normal example defeats that route through uniform coefficient sums alone. The other examples limit the types of simultaneous scalar or sparse directional tests. An open test is to find a dimension independent procedure using the actual disk variables for transfers [(19.2.70)](#equation-disk-substitution-and-growing-state-spaces-a-power-estimate-up-to-hilbert) with $d(x)$ normal for every $x$, allowing its norm to approach one, and with both inputs having disk substitution. For that question we want disk substitution of the output as well. The one-variable examples in [Lemma 19.2.8(iii)](#part-disk-substitution-and-growing-state-spaces-why-normality-alone-cannot-give) do not test that dependence. Nothing above resolves unrestricted uniform division, the weighted estimate in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies), or strictness at the slice endpoint.

<a id="proposition-using-disk-substitutions-as-inputs-to-further-observations"></a>

### Proposition 19.2.9. Using disk substitutions as inputs to further observations

[Proposition 19.2.9(i)](#part-using-disk-substitutions-as-inputs-to-statement)–[Proposition 19.2.9(iii)](#part-using-disk-substitutions-as-inputs-to-induction-and-consequences) independently obtain the graph statement of [Lemma 19.2.8(i)](#part-disk-substitution-and-growing-state-spaces-a-bounded-rank-of-variation). [Proposition 19.2.9(iv)](#part-using-disk-substitutions-as-inputs-to-what-the-graph-argument-does-and-does-not-preserve) records the simultaneous vector test on the selected copies. Use [Proposition 19.2.7(i)](#part-moving-powers-disk-substitutions-and-finite-a-criterion-using-powers) for disk substitution, [(19.2.48)](#equation-constancy-of-adaptive-disk-observations-off-the-result)–[(19.2.52)](#equation-constancy-of-adaptive-disk-observations-off-the-when-interpolation-selects-a-level) for connected lifts, [(19.1.17)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class)–[(19.1.21)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices-2) for the independent parameter domains and [(19.2.10)](#equation-connected-lifts-detected-by-a-summable-family-the-nonzero-values-above-a-character)–[(19.2.11)](#equation-connected-lifts-detected-by-a-summable-family-propagating-a-value-across-a-continuum) for nonzero indices.

<a id="part-using-disk-substitutions-as-inputs-to-statement"></a>

#### (i) Statement

Let $p_1,\ldots,p_l$ be families of holomorphic maps from the bidisk to the open disk with disk substitution, with $l$ fixed. Each assignment to a countable disjoint union $X$ of bidisks is arbitrary. One can include $z,w$ among the inputs by [Proposition 19.2.6](#proposition-constancy-of-adaptive-disk-observations-off-the-closure-of-evaluations). Let $S=\mathbb D^l$.

- If bounded functions $f$ of the independent variables in $S$ admit trees of [Lemma 19.1.3](#lemma-iterating-the-scalar-level-extension-by-removing-lower-order-parameters) with arbitrarily small oscillation on each leaf, uniformly at each tolerance over the family, the functions

  <a id="equation-using-disk-substitutions-as-inputs-to-further-statement"></a>

  $$
  f(p_1,\ldots,p_l)
  \tag{19.2.79}
  $$

   are uniformly rigid on the bidisk. If $f$ are themselves admissible parameters of [Lemma 19.1.3](#lemma-iterating-the-scalar-level-extension-by-removing-lower-order-parameters) with common bounds, the outputs have disk substitution.

- In particular, bounded-length words of holomorphic Hilbert contractions in any of these inputs have scalar coefficients with disk substitution, independently of the dimensions. The same holds after feedback on a fixed number of states with pointwise invertible state denominator in the bidisk. These operations can be repeated a bounded number of times, interspersed with arbitrary one-disk substitutions.

The hypotheses on the $p_i$ are character statements. We need no scalar extension [(19.1.21)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices-2) for them. The oscillation in the first assertion is in the independent variables on the indicated leaves. We do not infer a lifting result for arbitrary domains cut out by the $p_i$ in $X$.

<a id="part-using-disk-substitutions-as-inputs-to-graph-characters-and-one-step-of-enlargement"></a>

#### (ii) Graph characters and one step of enlargement

Set $Y=X\times S$. For $\chi\in M(H^\infty(X))$ write

<a id="equation-using-disk-substitutions-as-inputs-to-further-graph-characters-and-one-step-of"></a>

$$
\chi^p(H)=\chi\big(H(x,p(x))\big),\qquad
                       H\in H^\infty(Y) .
\tag{19.2.80}
$$

 This is a homeomorphism onto the compact set of characters killing the kernel of graph restriction, since functions of $x$ alone give a right inverse to restriction. For nonempty compact connected $C\subset U_X$, its image $C^p$ projects into $U_X$. In any further union of copies keep $p$ unchanged on the copies and use the same graph convention.

We lift $C^p$ using [Proposition 19.2.6](#proposition-constancy-of-adaptive-disk-observations-off-the-closure-of-evaluations) on $Y$, with each query a function of $s\in S$. We spell out the changes, including a condition on the entire kernel in [(19.2.80)](#equation-using-disk-substitutions-as-inputs-to-further-graph-characters-and-one-step-of). The argument to be proved for a tree is that there is a compact connected set on enlarged ambient copies projecting onto $C^p$, consisting of graph characters, each of which has a lift to the union of the leaf domains in those copies. As in [Proposition 19.2.6](#proposition-constancy-of-adaptive-disk-observations-off-the-closure-of-evaluations) one can keep earlier domain restrictions with strictly positive margins. A lift to the domains is only required as a character on the restricted algebra. The graph condition is imposed on the ambient projection.

For one query $q$ the test we need on a graph continuum is

<a id="equation-using-disk-substitutions-as-inputs-to-further-graph-characters-and-one-step-of-2"></a>

$$
\widehat{\phi_t(q)}=0\ \text{somewhere}
        \quad\Longrightarrow\quad
 \widehat{\phi_t(q)}=0\ \text{throughout}.
\tag{19.2.81}
$$

 This is needed also after any countable copying and for $t$ varying by copy. At a coordinate $s_i$ this follows from [Proposition 19.2.7](#proposition-moving-powers-disk-substitutions-and-finite-feedback-on-connected-sets) property 2 for $p_i$. The projected continuum is still outside the evaluation closure on the enlarged union of bidisks by projection to $X$.

Assume [(19.2.81)](#equation-using-disk-substitutions-as-inputs-to-further-graph-characters-and-one-step-of-2) for the query. Apply [Proposition 19.2.6(ii)](#part-constancy-of-adaptive-disk-observations-off-interpolating-sets-and-exceptional-regions)–[Proposition 19.2.6(v)](#part-constancy-of-adaptive-disk-observations-off-when-interpolation-selects-a-level) to it. The individual passage [(19.2.50)](#equation-constancy-of-adaptive-disk-observations-off-the-passing-to-a-smaller-region-in) works on $Y$ with the full list of earlier restrictions, using [Lemma 19.1.3](#lemma-iterating-the-scalar-level-extension-by-removing-lower-order-parameters) only for the parameters on $S$, also admitted on the larger polydisk by ignoring $x$. In the interpolation case of [Proposition 19.2.6(v)](#part-constancy-of-adaptive-disk-observations-off-when-interpolation-selects-a-level) use [(19.2.81)](#equation-using-disk-substitutions-as-inputs-to-further-graph-characters-and-one-step-of-2) in place of [(19.2.52)](#equation-constancy-of-adaptive-disk-observations-off-the-when-interpolation-selects-a-level). To see that the lifted component still consists of graph characters, for each of its members apply [Proposition 19.2.2(ii)](#part-connected-lifts-detected-by-a-summable-preserving-additional-domain-restrictions) with the graph. The product identity there commutes with graph restriction, by pointwise convergence of the products. More explicitly, for the member above $\chi^p$ with nonzero indexed value take the perturbation separating its value in the fiber as in [Proposition 19.2.2(i)](#part-connected-lifts-detected-by-a-summable-the-nonzero-values-above-a-character). The same product after restriction to the graph gives a zero at $\chi$. By [(19.2.10)](#equation-connected-lifts-detected-by-a-summable-family-the-nonzero-values-above-a-character) in the enlarged union of bidisks it has an indexed lift there, whose graph character is the specified one by uniqueness. This proves the needed version for a graph map as well as for copies of inclusions. The old domain lifts persist separately by [Proposition 19.2.2(ii)](#part-connected-lifts-detected-by-a-summable-preserving-additional-domain-restrictions).

Here the graph conclusion applies on the entire set cut out by $|\widehat a|\ge1/2$ over the original continuum, before using [(19.2.81)](#equation-using-disk-substitutions-as-inputs-to-further-graph-characters-and-one-step-of-2) on its component. Thus there is no assumption on non-graph characters in [(19.2.81)](#equation-using-disk-substitutions-as-inputs-to-further-graph-characters-and-one-step-of-2).

In the case avoiding the exceptional region, the construction [(19.2.51)](#equation-constancy-of-adaptive-disk-observations-off-the-when-the-exceptional-region-is-avoided) proves the graph assertion directly. Let $h_j(x,s)$ be an arbitrary bounded family on the enlarged ambient copies, vanishing when $s=p(x)$. In [(19.2.51)](#equation-constancy-of-adaptive-disk-observations-off-the-when-the-exceptional-region-is-avoided) the derivative data at the disk integration point $v$ are

$$
\sum_j\partial_{\bar v}\omega_j(v) h_j(x,s).
$$

 They vanish when $s=p(x)$ for **every** $v$. The split by the $f_i(v)$ and the Jones integrals in [(19.1.20)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices) preserve this vanishing since $(x,s)$ is fixed throughout the integration. The uncorrected weighted sum also vanishes on the graph. Thus $H$ of [(19.2.51)](#equation-constancy-of-adaptive-disk-observations-off-the-when-the-exceptional-region-is-avoided) is in the graph kernel, and the projected lift annihilates $h$. This holds for all such families, even with no common regularity in the labels. In both cases [Proposition 19.2.6](#proposition-constancy-of-adaptive-disk-observations-off-the-closure-of-evaluations) gives the connected lift with the domain margins for another step.

<a id="part-using-disk-substitutions-as-inputs-to-induction-and-consequences"></a>

#### (iii) Induction and consequences

At order zero the preceding proof handles each node, including an interpolating zero if one occurs. Inductively let $q$ be a positive-order query, and apply the assertion for entire trees of lower orders to the alternatives [(19.1.18)](#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) for $q$ at every fixed $a$ and target $t$. Exactly as in [(19.2.52)](#equation-constancy-of-adaptive-disk-observations-off-the-when-interpolation-selects-a-level), the indicator of the lower-bound alternative is constant as a character value on the connected lift, and cannot be one if a character kills $\phi_t(q)$. Otherwise the reciprocal on those domains gives a contradiction. The other alternative bounds the character moduli by $a$ everywhere by projection and the individual lifts. Decreasing $a$ proves [(19.2.81)](#equation-using-disk-substitutions-as-inputs-to-further-graph-characters-and-one-step-of-2). This induction concerns the ambient independent variables even though the continuum consists of graph characters. Orders varying by copy can be separated by finitely many idempotents. This proves the tree assertion.

On a tree giving oscillation $\epsilon$ for $f$, choose a value per leaf as in [(19.2.48)](#equation-constancy-of-adaptive-disk-observations-off-the-result). The lifted continuum has a single character value on this list, and the restricted domains give diameter at most $2\epsilon$ for $\widehat f(C^p)$. Use [(19.2.80)](#equation-using-disk-substitutions-as-inputs-to-further-graph-characters-and-one-step-of) and decrease $\epsilon$ to obtain rigidity. If $f$ is admissible, [(19.2.81)](#equation-using-disk-substitutions-as-inputs-to-further-graph-characters-and-one-step-of-2) proves [Proposition 19.2.7](#proposition-moving-powers-disk-substitutions-and-finite-feedback-on-connected-sets) property 2 for $f(p)$, giving disk substitution.

For the word assertion apply [Proposition 19.1.4(i)](#part-contractive-words-rational-slices-and-one-setup-and-use-of-the-estimates)–[Proposition 19.1.4(ii)](#part-contractive-words-rational-slices-and-one-scalar-coefficients-of-contractive-words), [(19.1.24)](#equation-contractive-words-rational-slices-and-one-state-setup-and-use-of-the-estimates)–[(19.1.25)](#equation-contractive-words-rational-slices-and-one-state-setup-and-use-of-the-estimates-2) on the independent variables, including the tensor-power normalization there. Constant outputs pose no issue by the convention of [Proposition 19.2.7](#proposition-moving-powers-disk-substitutions-and-finite-feedback-on-connected-sets). The proof of [Proposition 19.2.7(vi)](#part-moving-powers-disk-substitutions-and-finite-consequence-for-finite-state-spaces) now applies on the actual bidisk, since all fixed scalar compressions at zero states have disk substitution, with arbitrary input and output choices per copy. Pointwise invertibility on the entire independent polydisk is unnecessary. The closure under fixed finite iterations follows. [Proposition 19.2.2(v)](#part-connected-lifts-detected-by-a-summable-application-to-a-sufficient-criterion) gives the corresponding uniform inverse theorem with one free scalar and fixed row length and gap, including the closed-bidisk version.

<a id="part-using-disk-substitutions-as-inputs-to-what-the-graph-argument-does-and-does-not-preserve"></a>

#### (iv) What the graph argument does and does not preserve

For instance, a uniformly bounded holomorphic Hilbert column $v(s)$ of one disk variable can be replaced, at any $\epsilon>0$, by one fixed vector per label of the enlarged union in a character pairing with **any** unit bounded holomorphic row $b(x)$. Use the partition of [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) and the lift for this single partition. For every lifted graph character $\psi^p$ above $\chi^p$,

<a id="equation-using-disk-substitutions-as-inputs-to-further-what-the-graph-argument-does-and"></a>

$$
\left|\chi\big(b(x)v(p_i(x))\big)-
              \psi\big(b(x)v_{\rm label}\big)\right|\le\epsilon .
\tag{19.2.82}
$$

 The estimate follows on the restricted domain for $b(x)(v(s_i)-v_{\rm label})$, then by [(19.2.80)](#equation-using-disk-substitutions-as-inputs-to-further-graph-characters-and-one-step-of). The lift did not depend on the row. A new row varying with the labels is also allowed if the first term is evaluated at $\psi$ on those same indexed copies. This is a vector estimate via scalar tests and involves no summation of individual character errors.

An arbitrary function on the graph cut down by a leaf need not extend to the independent leaf domain. The graph kernel retained above concerns globally bounded functions, and the individual lift to a restricted domain is not asserted to factor through restriction to the part of the graph inside that domain. Thus replacing an arbitrary $f(x)$ by an expression valid only where $p(x)$ satisfies the labels needs a separate argument. Nor does a word estimate at each bounded length give an assertion for growing length or unbounded feedback state count.

<a id="section-mixed-substitutions-and-analytic-dependence"></a>

## 19.3. Mixed substitutions and analytic dependence

Keep the disk variable and the bidisk variables independent before evaluating on the substitution graph. The estimates in this section require hypotheses on normalized parameter actions in the limiting Hilbert spaces. They give conditional controls on mixed analytic coefficients and operator quotients. The relevant spaces are constructed in [Proposition 36.4.6](normal-actions-at-the-slice-threshold.md#proposition-universal-analytic-lifts-of-normal-adjoints-modulo-the-parent-ideal).

<a id="proposition-a-sharp-mixed-calculus-with-arbitrary-analytic-dependence-on-the"></a>

### Proposition 19.3.1. A sharp mixed calculus with arbitrary analytic dependence on the bidisk (conditional)

Assume normality of the moving normalizations of one parameter on every regular-law singular space. We allow **jointly analytic** coefficients in an independent disk variable and the full bidisk. No common Hilbert factorization separating these two inputs is needed. A stopping argument supplies the norm estimate even when the analytic coefficients themselves have no common useful stopping partition.

<a id="part-a-sharp-mixed-calculus-with-arbitrary-the-map"></a>

#### (i) The map

Use [Proposition 36.4.6(i)](normal-actions-at-the-slice-threshold.md#part-universal-analytic-lifts-of-normal-adjoints-quotient-and-all-law-action)–[Proposition 36.4.6(iii)](normal-actions-at-the-slice-threshold.md#part-universal-analytic-lifts-of-normal-adjoints-varying-scalar-families-and-vector-columns) with parents $F$ of fixed length and closed-bidisk gap, regular probabilities, scalar quotient $\mathcal Q$ and Hilbert column quotients $\mathcal Q_d$. Throughout let $p$ be a moving bidisk algebra contraction. Assume $\pi(\beta_c(p))$ is normal for every moving $c\in\mathbb D$ in every test, $\beta_c(t)=(t-c)/(1-\bar c t)$. Thus disk columns have both sharp identities of [(36.4.58)](normal-actions-at-the-slice-threshold.md#equation-mixed-disk-functions-and-analytic-lifts-of-amplification-and-the-scalar-mixed-estimate), by [Proposition 36.4.4](normal-actions-at-the-slice-threshold.md#proposition-normality-for-all-disk-substitutions-from-normalized-parameters) and [Proposition 36.4.6](normal-actions-at-the-slice-threshold.md#proposition-universal-analytic-lifts-of-normal-adjoints-modulo-the-parent-ideal). Their identity amplifications by moving dimensions are included. The underlying singular spaces with auxiliary factors $E$ are denoted by $K(E)$, with $K=K(\mathbb C)$. For an analytic matrix $G:I\to E$ use

$$
T(G):K(E)\to K(I)
$$

 for the restricted multiplier adjoint. It is bounded by the supremum operator norm, takes products in reverse order and is conjugate-linear. Its Hilbert adjoint **on the singular spaces** is denoted by $T(G)^*$. The finite-test multiplier adjoints are written $M_G^*$. All auxiliary dimensions and data may move.

Write $x=(z,w)$. Let $L,I,E$ be arbitrary finite-dimensional coordinate Hilbert spaces. Take a uniformly bounded disk algebra column $b:\mathbb D\to L$ and a uniformly operator-bounded polydisk algebra matrix $H(t,x):L\otimes I\to E$. Define

<a id="equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-map"></a>

$$
U(t,x)=H(t,x)(\bar b(t)\otimes 1_I),\qquad
   G(x)=H(p(x),x)(q(x)\otimes 1_I),\quad [q]=b^\sharp,
\tag{19.3.1}
$$

 where $b^\sharp$ refers to the sharp of $b(p)$. Then

<a id="equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-map-2"></a>

$$
\boxed{\displaystyle
          \|T(G)\|\le\limsup_n\sup_{t,x}\|U_n(t,x)\| .}
\tag{19.3.2}
$$

 The right side is over independent points of the closed disk and closed bidisk. The conclusion concerns the operator action, without identifying a varying matrix operator-norm quotient. For a row or column flattenable as a single Hilbert vector we use the **column shape** $I=\mathbb C$ in [(19.3.1)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-map). Then [(36.4.44)](normal-actions-at-the-slice-threshold.md#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action) yields the same bound on $[G]$ in $\mathcal Q_d$, $d=\dim E$. In particular this gives a contractive map $\mathfrak L_p$ into $\mathcal Q_d$ from the uniform closure of these $U$'s. The analytic matrix need only have bounded operator norm, even for column output.

We prove [(19.3.2)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-map-2) first. The sharp identities give

<a id="equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-map-3"></a>

$$
T(G)=C_b^*\,T(H(p,\cdot)),\qquad
        C_b=M_{b(p)^{\mathsf T}\otimes 1_I}^*|_{K(I)}.
\tag{19.3.3}
$$

 In the last formula the unreduced notation means the ultraproduct action, mapping to $K(L\otimes I)$. If $p$ is constant on a set of indices in the ultrafilter, $C_b$ there is just the column of conjugate constants in the limit and [(19.3.2)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-map-2) follows immediately. Otherwise pass to nonconstant indices.

<a id="part-a-sharp-mixed-calculus-with-arbitrary-the-synthesized-part"></a>

#### (ii) The synthesized part

Use the conditional Poisson dilation of [Proposition 36.4.4(viii)](normal-actions-at-the-slice-threshold.md#part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation) and the reducing decomposition $K(E)=K_0(E)\oplus K_1(E)$ in [Proposition 36.4.5(ii)](normal-actions-at-the-slice-threshold.md#part-a-diagonal-substitution-principle-for-normality-two-reducing-parts-for-the-action-of-all-original-multipliers). In the definition of $K_0(E)$ the packed list and its disk row are common to the whole auxiliary space. Recall that for a fixed packed list and $R<1$, the indexed space on $|S|\le R$ for the normal diagonal $S=\operatorname{diag} T(\beta_{c_j}(p))$ maps into $K_1(E)$ by synthesis $J_{R,E}$, and the images span densely. For **any** common analytic bounded matrix $B:I\to E$, the indexed action $D_B$ intertwines the normal diagonals. Both

<a id="equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-synthesized-part"></a>

$$
T(B)J_{R,E}=J_{R,I}D_B,\qquad
     T(B)^*J_{R,I}=J_{R,E} D_B^*
\tag{19.3.4}
$$

 hold on the indicated spectral spaces. Indeed the coefficient proof of [Proposition 36.4.4(iii)](normal-actions-at-the-slice-threshold.md#part-normality-for-all-disk-substitutions-from-synthesis-for-a-packed-list-and-a-fixed-spectral-radius) works with the rectangular multiplier symbol. For the second equality the packed row $X_l$ intertwines these actions by commutation with scalar multipliers, so use [(36.4.35)](normal-actions-at-the-slice-threshold.md#equation-normality-for-all-disk-substitutions-from-normalized-adjoint-approximation-of-synthesis) on both sides after taking adjoints. This also proves reduction for rectangular matrices, meaning that $T(B)$ and its restricted star both preserve the respective parts. It includes $C_b$.

In [(19.3.3)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-map-3) work first on the indexed spectral space. Split the spectral disk into finitely many Borel sets of diameter at most $\eta$. On a piece with representative $\lambda$, put $t_j=\beta_{c_j}^{-1}(\bar\lambda)$. In the indexed action of $H(p,\cdot)$ substitute $H(t_j,\cdot)$ at a norm cost at most

$$
\eta\|H\|_\infty\sum_{k\ge1} kR^{k-1}.
$$

 Indeed expand $H(\beta_{c_j}^{-1}(s),x)$ in $s$. Each coefficient is an algebra matrix in $x$ bounded by $\|H\|_\infty$. The remainder after degree $k$, divided by $s^{k+1}$, is bounded by $(k+2)\|H\|_\infty$ on the circle, hence on the disk. On the indexed spectral space the actual remainder therefore costs at most $(k+2)R^{k+1}\|H\|_\infty$. The coefficient actions intertwine the normal diagonals, so the Taylor estimate of [(36.4.29)](normal-actions-at-the-slice-threshold.md#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-3) applies. The identical substitution for $C_b$ uses the transposed disk row. Its restricted star on the piece has the corresponding norm estimate by reduction. Thus [(19.3.3)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-map-3) on the piece differs by $O_R(\eta)$, with the two fixed bounds understood, from the indexed adjoint action of $U(t_j,\cdot)$. This has norm at most the right side of [(19.3.2)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-map-2). There is no dependence on the number of pieces. Let $\eta\downarrow0$.

If the right side of [(19.3.2)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-map-2) is $a$, apply [(19.3.4)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-synthesized-part) for $B=G$ and continuous functional calculus to $(T(G)^*T(G)-a^2 1)_+$. This operator kills every synthesis image. This proves [(19.3.2)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-map-2) on $K_1(E)$ without estimating the conditioning of the synthesis.

<a id="part-a-sharp-mixed-calculus-with-arbitrary-the-harmonic-comparison-used-on-the-remaining-part"></a>

#### (iii) The harmonic comparison used on the remaining part

Use the shift on the dilation, with Wold coefficient space $W$. For a bounded matrix $H(t,x)$ as above its multiplier on the dilation has symbol

<a id="equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-harmonic-comparison-used-on-the"></a>

$$
A(t)= A^{\rm orig}_{H(t,\cdot)}(t),
\tag{19.3.5}
$$

 where for each fixed $t$ one takes the dilation symbol of the matrix in $x$ alone and evaluates at that same $t$. This follows first for polynomials by the shift action, then by uniform approximation. In particular the adjoint on the original embedded subspace agrees with that of $H(p,\cdot)$, and **pointwise**

<a id="equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-harmonic-comparison-used-on-the-2"></a>

$$
\|A(t)(\bar b(t)\otimes 1_{W\otimes I})\|
                              \le\sup_x\|U(t,x)\| .
\tag{19.3.6}
$$

 Here and below tensor factors are put in matching order. For [(19.3.6)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-harmonic-comparison-used-on-the-2), freeze the numerical column at the displayed point and use the contractive symbol evaluation for the original analytic matrix at that point. One must use the extra-variable multiplier in [(19.3.5)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-harmonic-comparison-used-on-the). The symbol of the original multiplier $H(p(x),x)$ can be different off the original subspace.

For $u\in K_0(E)$ of norm at most one let $X$ be its Wold representatives. At $s\in\mathbb D$ put

$$
D(s)=X(s)^*A(s)-\mathbb E_s(X^*A),
$$

 where $\mathbb E_s$ denotes Poisson averaging. For any positive measures $\nu$ of uniformly bounded disk Carleson box constant,

<a id="equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-harmonic-comparison-used-on-the-3"></a>

$$
\int\|D\|^2\,d\nu=o(1).
\tag{19.3.7}
$$

 Here and below limits are on the given ultrafilter. We recall the argument to check its scope. On a packed list with unit coefficients apply [(36.4.4)](normal-actions-at-the-slice-threshold.md#equation-damped-analytic-peaks-and-a-dichotomy-for-a-bounded-analytic-row-for-packed)–[(36.4.8)](normal-actions-at-the-slice-threshold.md#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots-3) to the whole input with factor $E$ and to the single rectangular symbol $A$. The only additional requirement for [(36.4.7)](normal-actions-at-the-slice-threshold.md#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots-2) is that on the indexed space the low slot of the adjoint on the shifted peak inputs vanish in summed squares. By the definition of $K_0(E)$ the indexed peak input belongs to $|S|=1$. Its forward shift by the diagonal automorphisms agrees there with the inverse of $S$ on that spectral space, since the ambient adjoint shifts are coisometries and their right inverses of minimal norm are the forward shifts. The indexed adjoint of $A$ preserves singularity by [(19.3.5)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-harmonic-comparison-used-on-the) and intertwines the normal diagonals, so its output on those inverse images still belongs to $|S|=1$. The low-slot norm squared is the loss under the corresponding adjoint shifts and is zero in the limit. The damped comparison then gives the claimed packed sum as the damping decreases. Use the thinning argument of [Proposition 36.4.4(ii)](normal-actions-at-the-slice-threshold.md#part-normality-for-all-disk-substitutions-from-the-part-with-no-detectable-interior-spectrum) to pass to weighted packed lists. For a general $\nu$ take points maximizing $\|D\|$ on each closed Whitney cell and give them mass $\nu$ of the corresponding disjoint cell. Their box constant stays bounded by fixed enlargement of boxes. Finite sublists suffice by positivity and uniformity over all moving finite choices. This proves [(19.3.7)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-harmonic-comparison-used-on-the-3). Also $X(0)=o(1)$ by the single center zero.

<a id="part-a-sharp-mixed-calculus-with-arbitrary-stops-determined-only-by-the-conjugated-column"></a>

#### (iv) Stops determined only by the conjugated column

Pair [(19.3.3)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-map-3) against $v\in K_0(I)$ of norm at most one. Use $Y,Z$ for Wold representatives of $v,C_b v$ respectively, taking the actual adjoint of the disk row in the dilation for the latter. [(36.4.9)](normal-actions-at-the-slice-threshold.md#equation-damped-analytic-peaks-and-a-dichotomy-for-multiplication-on-the-remaining-subspace) as used in [Proposition 36.4.4(ii)](normal-actions-at-the-slice-threshold.md#part-normality-for-all-disk-substitutions-from-the-part-with-no-detectable-interior-spectrum) gives

<a id="equation-a-sharp-mixed-calculus-with-arbitrary-analytic-stops-determined-only-by-the-conjugated"></a>

$$
\|Z(0)\|^2+
    \int_{\mathbb D}\log(1/|s|^2)
       \|Z'(s)-\bar b(s)\otimes Y'(s)\|^2\,dA(s)/\pi=o(1)
\tag{19.3.8}
$$

 with ordinary area $dA$. Take representatives of norm at most $1+o(1)$ for $u,v$. By radial second-norm convergence choose for each index a radius $r<1$ sufficiently near one that the pairing $\langle T(G)u,v\rangle$ is represented up to $o(1)$ by

$$
\mathbb E X(s_N)^* A(s_N) Z(s_N),
$$

 where the first factor in the inner product is conjugated, and $s_N$ is the first hit of radius $r$ by planar Brownian motion from 0. For fixed $\epsilon>0$ take successive stops $s_0=0,s_1,\ldots,s_N$ when $b$ changes by $\epsilon$ in Euclidean norm from its last stopped value, ending at this hit. The expected remaining count from every stopping time is at most $2+\epsilon^{-2}\|b\|_\infty^2$, by orthogonality of martingale increments, allowing the interrupted interval and the terminal hit. The measure $\mathbb E\sum_{j\le N}\delta_{s_j}$ has uniformly bounded Carleson box constant for fixed $\epsilon$. Indeed for every scalar Hardy polynomial $f$, the expected number of stops with $|f|>h$ is bounded by this count bound plus one times the probability the path maximum reaches $h$. Integrate the distribution and use the martingale maximal inequality, then test the resulting embedding on normalized kernels by approximation. This is the count estimate in [Proposition 36.3.1(iii)](normal-actions-at-the-slice-threshold.md#part-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers)–[Proposition 36.3.1(iv)](normal-actions-at-the-slice-threshold.md#part-physical-partitions-for-arbitrary-singular-vectors-the-last-intervals-and-a-physical-choice). In particular $\mathbb E\sum\|D(s_j)\|^2=o(1)$ by [(19.3.7)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-harmonic-comparison-used-on-the-3), and $\mathbb E\sum\|Z(s_j)\|^2$ is bounded at fixed $\epsilon$.

Write $\Delta_j$ for successive increments. The calculation of [(36.3.64)](normal-actions-at-the-slice-threshold.md#equation-sharp-norm-localization-on-a-product-of-retaining-only-intervals-inside-the-selected-2) with no omitted intervals gives

<a id="equation-a-sharp-mixed-calculus-with-arbitrary-analytic-stops-determined-only-by-the-conjugated-2"></a>

$$
\mathbb E X(s_N)^* A(s_N)Z(s_N)
       =\mathbb E\sum_{j<N}(\Delta_j X)^* A(s_{j+1})\Delta_j Z
                     +o(1).
\tag{19.3.9}
$$

 Indeed the initial term vanishes in the limit. In the martingale sum the cost of replacing $\Delta_j(AZ)$ by $A(s_{j+1})\Delta_jZ$ is the expected sum of $(\Delta_j X)^*(\Delta_j A) Z(s_j)$. Conditionally the first two factors give the expected increment of $X^*A$. The harmonic part cancels by optional sampling. The remaining terms cost $o(1)$ by the preceding two stop bounds and Cauchy–Schwarz. The finite radius and these bounds justify truncation and summation.

By the stochastic integral isometry and [(19.3.8)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-stops-determined-only-by-the-conjugated),

$$
\left(\mathbb E\sum_{j<N}
       \|\Delta_j Z-\overline{b(s_j)}\otimes\Delta_jY\|^2\right)^{1/2}
                            \le o(1)+\epsilon\|Y\|_{H^2}.
$$

 Indeed the integral of the derivative error up to the radius costs no more than its full Green norm, and on each interval the predictable difference from the frozen column has norm at most $\epsilon$. Replacing $s_j$ in the column by $s_{j+1}$ costs at most another $\epsilon\|Y\|_{H^2}$ in this estimate by the increment bound. Now [(19.3.6)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-harmonic-comparison-used-on-the-2), [(19.3.9)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-stops-determined-only-by-the-conjugated-2), Cauchy–Schwarz and the total squared increment bounds give

$$
|\langle T(G)u,v\rangle|
           \le a+2\epsilon\sup_n\|H_n\|_\infty .
$$

 Let $\epsilon\downarrow0$ **after** the test limit. Reduction from [Proposition 19.3.1(ii)](#part-a-sharp-mixed-calculus-with-arbitrary-the-synthesized-part) proves [(19.3.2)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-map-2) on the full singular space. No uniform bound on the number of stops as $\epsilon\downarrow0$ is required.

<a id="part-a-sharp-mixed-calculus-with-arbitrary-algebra-operations-and-a-new-substitution-rule"></a>

#### (v) Algebra operations and a new substitution rule

For column output, the bound and [(36.4.44)](normal-actions-at-the-slice-threshold.md#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action) prove that $\mathfrak L_p U=[G]$ is independent of representations. Addition uses concatenated $b$'s and matrices. In particular

<a id="equation-a-sharp-mixed-calculus-with-arbitrary-analytic-algebra-operations-and-a-new-substitution"></a>

$$
\mathfrak L_p H=[H(p,\cdot)]\quad(H\text{ analytic}),\qquad
    \mathfrak L_p(aV)=(\mathfrak L_p a)(\mathfrak L_p V)
\tag{19.3.10}
$$

 for scalar $a$ in the closure and column $V$ there. For products use the tensor product of the two $b$'s, with sharp the tensor product by [Proposition 36.4.7(ii)](normal-actions-at-the-slice-threshold.md#part-mixed-disk-functions-and-analytic-lifts-amplification-and-the-scalar-mixed-estimate). The matrix for the product is the tensor of the row and the matrix and its operator norm has the product bound. More generally one can apply an analytic matrix of uniformly bounded operator norm to a column before lifting, obtaining the substituted matrix applied to its lift. Taking quotients is legitimate for these products by the Hilbert–Schmidt bound on arrays multiplied by $F$. The graph identity $\mathfrak L_p(t-p(x))=0$ follows in particular. The map extends [(36.4.61)](normal-actions-at-the-slice-threshold.md#equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and-2); it is not asserted to act on all continuous functions in a moving sequence.

Use a partition $\theta_i$ and its real square root column $\psi$ as in [(36.4.63)](normal-actions-at-the-slice-threshold.md#equation-mixed-disk-functions-and-analytic-lifts-of-mixed-approximation-of-the-square-roots), including its finite closed-disk version. Let $f,L_i$ be the choices there, so $[f]=\mathfrak L_p\psi$, and $L_i=f_i^2$ with a correction of zero scalar class on a single label. For **any** uniformly bounded analytic columns $H,H_i$ in $(t,x)$ of the same output dimension,

<a id="equation-a-sharp-mixed-calculus-with-arbitrary-analytic-algebra-operations-and-a-new-substitution-2"></a>

$$
\left\|\left[H(p,\cdot)-\sum_i L_i H_i(p,\cdot)\right]\right\|
 \le\limsup_n\sup_{t,x}
                  \left|H(t,x)-\sum_i\theta_i(t)H_i(t,x)\right| .
\tag{19.3.11}
$$

 Indeed for an approximant $A\bar b$ to $\psi$ from [(36.4.60)](normal-actions-at-the-slice-threshold.md#equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and), the matrix with columns $\sum_i H_i A_{il}A_{ik}$ indexed by $l,k$ has Hilbert–Schmidt norm bounded by $\sup_i|H_i|\|A\|_{\rm HS}^2$. Apply [(19.3.2)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-map-2) with $b\otimes b$, as in [(36.4.62)](normal-actions-at-the-slice-threshold.md#equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and-3), and use continuity of the pointwise bilinear operation $\sum_i H_i u_i v_i$ on the representatives. The correction on one label still has zero class after multiplication.

For example, let a bounded scalar $H(t,x)$ admit for every fixed $\eta>0$ such partitions and uniformly bounded analytic scalar $H_i(t,x)$ with

<a id="equation-a-sharp-mixed-calculus-with-arbitrary-analytic-algebra-operations-and-a-new-substitution-3"></a>

$$
\limsup_n\sup_{t,x}|H(t,x)-\sum_i\theta_i(t)H_i(t,x)|
                                   \le\eta .
\tag{19.3.12}
$$

 If every moving choice $H_i(p,\cdot)$ acts normally in all tests then so does $H(p,\cdot)$. To see this, take an arbitrary algebra contraction $h$ on the bidisk. The action of $\sum_i f_i^2 H_i(p,\cdot)$ is $C^* D C$, where $C$ is the column of adjoints for $f$ and $D$ the indexed diagonal adjoint of the chosen functions. Indeed [Proposition 36.4.7(v)](normal-actions-at-the-slice-threshold.md#part-mixed-disk-functions-and-analytic-lifts-from-a-hilbert-column-to-absolute-sum-probability-lifts) gives $C^*$ as the row action. The action $D$ is normal by [Proposition 36.4.4(viii)](normal-actions-at-the-slice-threshold.md#part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation) and commutes with the repeated $T(h)$, hence with its restricted star. Both $C$ and $C^*$ intertwine $T(h)$ by multiplication, so they also intertwine its restricted star. The commutator of $T(H(p,\cdot))$ with $T(h)^*$ therefore has norm at most $2\eta$ by [(19.3.11)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-algebra-operations-and-a-new-substitution-2). Send $\eta$ to zero and use $h$ equal to the substituted function after rescaling.

This includes $H_i(t,x)=H(c_i,x)$ when sections are close in bidisk supremum on the chosen disk cells. No common Hilbert factorization of $H$ in $t,x$ was assumed. The hypothesis [(19.3.12)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-algebra-operations-and-a-new-substitution-3) is substantial. Even if every frozen section acts normally, this proof has not shown normality of an arbitrary joint substitution. Another application of [(19.3.2)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-map-2) is to lift a localized analytic function of $x$ after cutting off in $t$, with cancellation of terms divided by the graph relation. The unrestricted endpoint and approximation remain open.

<a id="proposition-several-independent-disk-inputs-to-the-mixed-calculus"></a>

### Proposition 19.3.2. Several independent disk inputs to the mixed calculus (conditional)

We transfer one stopped martingale functional at a time to a larger algebra. The previous disk value remains an analytic variable on each of a collection of compact sets. There is no factor for the number of sets. The resulting bound has coefficient one, for any fixed number of inputs, including repeated or mutually dependent parameters after substitution.

<a id="part-several-independent-disk-inputs-to-the-statement"></a>

#### (i) Statement

Use the all-regular-law setting, parent sequence $F$, singular spaces and Hilbert column quotients $\mathcal Q_d$ of [Proposition 36.4.6](normal-actions-at-the-slice-threshold.md#proposition-universal-analytic-lifts-of-normal-adjoints-modulo-the-parent-ideal). Write $x=(z,w)$. For $1\le j\le k$, $k$ fixed, let $p_j(x)$ be disk-valued algebra contractions such that every moving $\beta_c(p_j)$ acts normally on every singular space, as in [Proposition 19.3.1](#proposition-a-sharp-mixed-calculus-with-arbitrary-analytic-dependence-on-the). No assertion about a particular sequence requires uniformity over different parents. Use disk algebra columns $b_j(t_j)$ in Euclidean spaces $L_j$ and an analytic matrix

$$
H(t_1,\ldots,t_k,x):\bigotimes_{j=1}^k L_j\to E
$$

 in the polydisk algebra. Assume uniform bounds for the columns and the operator norm of the matrix. The dimensions may vary. Choose any bounded algebra column representatives $q_j$ of the sharp classes for $b_j(p_j)$ given by [(36.4.51)](normal-actions-at-the-slice-threshold.md#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns-3). Put

$$
U(t,x)=H(t,x)\bigotimes_j\overline{b_j(t_j)},\qquad
 G(x)=H(p_1(x),\ldots,p_k(x),x)\bigotimes_j q_j(x).
$$

 We claim

<a id="equation-several-independent-disk-inputs-to-the-mixed-statement"></a>

$$
\boxed{\quad
        \|[G]\|_{\mathcal Q_{\dim E}}\le
                        \limsup_n\sup_{t,x}|U_n(t,x)| .\quad}
\tag{19.3.13}
$$

 The supremum uses **independent** variables on closed polydisks. Even if all $p_j$ agree, it need not be the supremum on the diagonal. In that particular case one can also combine the disk columns and use [Proposition 19.3.1](#proposition-a-sharp-mixed-calculus-with-arbitrary-analytic-dependence-on-the) directly on the diagonal.

<a id="part-several-independent-disk-inputs-to-the-auxiliary-algebras-and-inheritance-of-the-sharp-identities"></a>

#### (ii) Auxiliary algebras and inheritance of the sharp identities

Allow an extra compact metric space $P$ and a closed unital subalgebra $\mathcal B\subset C(P)$. Use the uniform closure of finite sums of products from $\mathcal B$ and the polydisk algebra in the remaining variables, with componentwise membership for matrices. All these objects may move. For the analytic Hilbert space use the closure of the algebra in just $(u,x)$, $u\in P$, in second norm for a probability comparable to $\kappa(du)\,dm_2(x)$ for some probability $\kappa$ on $P$, comparison constants arbitrary at each index. The parent, $p_j,b_j,q_j$ do not depend on $u$. Only $H$ acquires the extra argument $u$. In these spaces prove the bound

<a id="equation-several-independent-disk-inputs-to-the-mixed-auxiliary-algebras-and-inheritance-of-the"></a>

$$
\|T(G)\|\le a,\qquad
         a=\limsup_n\sup_{u,t,x}|U_n(u,t,x)| ,
\tag{19.3.14}
$$

 where $T(G):K(E)\to K$ is the restriction of the column multiplier adjoint as in [Proposition 19.3.1](#proposition-a-sharp-mixed-calculus-with-arbitrary-analytic-dependence-on-the). The trivial auxiliary algebra and [(36.4.44)](normal-actions-at-the-slice-threshold.md#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action) give [(19.3.13)](#equation-several-independent-disk-inputs-to-the-mixed-statement).

In these spaces a zero class in any original column quotient still acts by zero in both orientations, also with auxiliary identity amplifications. This follows by the global supremum estimates on the approximating products $FD$ and the singular input condition. For every fixed $\epsilon>0$, [(36.4.52)](normal-actions-at-the-slice-threshold.md#equation-universal-analytic-lifts-of-normal-adjoints-modulo-nearly-conjugate-representatives-on-the-closed) gives representatives $B,Q$ of $b_j(p_j),q_j$ with $\|B-\bar Q\|_\infty\le\epsilon$ after scaling for a fixed bound. Pairing two singular inputs against these representatives proves the two adjoint identities within $\epsilon$ by integration, including identity amplifications. Let $\epsilon\downarrow0$. The same proof for every moving scalar $\beta_c(p_j)$ shows normality there by commutation. This applies to all choices of $P,\mathcal B,\kappa$. Normality on indexed sums with separate moving centers follows as in [Proposition 36.4.4(viii)](normal-actions-at-the-slice-threshold.md#part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation).

The conditional Poisson dilation for a nonconstant $p_j$ is again a pure shift. Indeed the underlying analytic space before attaching the circle is the same vector space, up to equivalent norms at that index, as

$$
\overline{\mathcal B}^{L^2(\kappa)}
                                    \otimes H^2(\mathbb D^2).
$$

 For the equivalent product norm the adjoint powers of $p_j$ converge strongly to zero using the ordinary interior kernels in the two disk variables and $|p_j(x)|<1$ in the open bidisk. This property is preserved by similarity, by conjugating the adjoints with the adjoint of the invertible identification. Projection from the attached space still sends each $t^n f$ to $p_j^n f$. [Proposition 36.4.4(viii)](normal-actions-at-the-slice-threshold.md#part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation) now gives purity on the whole dilation, and the same constraint with the multiplier onto the orthogonal complement of the original space. Thus [Proposition 19.3.1(ii)](#part-a-sharp-mixed-calculus-with-arbitrary-the-synthesized-part)–[Proposition 19.3.1(iv)](#part-a-sharp-mixed-calculus-with-arbitrary-stops-determined-only-by-the-conjugated-column) apply to such tests. In particular any analytic multiplier in the enlarged algebra has the contractive symbol evaluation with its pointwise bound for the extra independent disk variable as in [(19.3.5)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-harmonic-comparison-used-on-the)–[(19.3.6)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-harmonic-comparison-used-on-the-2). Its adjoint preserves the singular space by commutation with the parent after compression. The packed estimates, including [(19.3.7)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-harmonic-comparison-used-on-the-3), require just these properties. They also apply to the common multiplier $F$ tensored with the identity on $E$.

<a id="part-several-independent-disk-inputs-to-the-removing-the-first-variable"></a>

#### (iii) Removing the first variable

Induct on $k$ in [(19.3.14)](#equation-several-independent-disk-inputs-to-the-mixed-auxiliary-algebras-and-inheritance-of-the). For $k=0$ use the multiplication bound. If $p_1$ is constant on a set in the ultrafilter, absorb its constant value and the conjugated numerical column into $H$ there and use induction. In taking subsequences along an ultrafilter, [(19.3.14)](#equation-several-independent-disk-inputs-to-the-mixed-auxiliary-algebras-and-inheritance-of-the) can always use the ultralimit of the displayed suprema in place of limsup by the same proof, or by setting $H=0$ outside any set in the ultrafilter on which the desired bound holds within fixed slack.

Use the reducing parts $K_0,K_1$ for $p_1$. Absorb the remaining substitutions $p_j,q_j$, $j\ge2$, into the matrix

$$
B(t,u,x)v=H(t,p_2(x),\ldots,p_k(x),u,x)
                         (v\otimes q_2(x)\otimes\cdots\otimes q_k(x)),
$$

 using the slot $u$ wherever indicated. Then $G=B(p_1,u,x)q_1$ and $B$ has some fixed bound $M$. On $K_1$ apply [Proposition 19.3.1(ii)](#part-a-sharp-mixed-calculus-with-arbitrary-the-synthesized-part) to this first substitution. On each indexed spectral piece the resulting action is within $O_R(\eta)$ of the indexed adjoint action of

$$
B(t_i,u,x)\overline{b_1(t_i)}
$$

 for numerical points $t_i$ depending on the center index and piece. The induction hypothesis applies uniformly to any moving choice of one such point, by freezing $t_i$ and its column in $H$. The corresponding independent supremum is bounded by the original one. This gives norm at most $a$ also for that indexed action. Indeed if this failed, normalize a witnessing singular stack and discard the entries with relative parent error above a threshold decreasing sufficiently slowly that their total input mass vanishes. The uniform original bound on the operators controls the discarded outputs. Select a component of the remaining stack by the squared norm ratio to contradict the single-choice bound. The synthesis argument of [(19.3.4)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-synthesized-part) proves the assertion on $K_1$.

For $K_0$ take unit-ball $v\in K_0(E), y\in K_0$ with Wold representatives $X,Y$. Use [(19.3.3)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-map-3) with $B,b_1$ and the stops of [Proposition 19.3.1(iv)](#part-a-sharp-mixed-calculus-with-arbitrary-stops-determined-only-by-the-conjugated-column) at fixed $\epsilon>0$ for $b_1$. For each index take a finite $\epsilon$-net of its compact range, with points $d_i$ in that range. At each left endpoint $s_j$, $j<N$, choose the first $d_{i_j}$ within $\epsilon$ of $b_1(s_j)$. Define

$$
P_i=\{t\in\overline{\mathbb D}:|b_1(t)-d_i|\le3\epsilon\}.
$$

 The path on this interval stays in the open region $|b_1-d_{i_j}|<3\epsilon$ of the disk, with the radius $r<1$ fixed for the individual test. By [(19.3.8)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-stops-determined-only-by-the-conjugated)–[(19.3.9)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-stops-determined-only-by-the-conjugated-2), now replacing the coefficient of $\Delta_jY$ directly by $\bar d_{i_j}$,

<a id="equation-several-independent-disk-inputs-to-the-mixed-removing-the-first-variable"></a>

$$
\langle T(G)v,y\rangle=
   \lim_{\mathcal U}\mathbb E\sum_{j<N}
    (\Delta_j X)^* A^{\rm orig}_{B(s_{j+1},\cdot)\bar d_{i_j}}
                                  (s_{j+1})\,\Delta_jY
                               +e,\qquad |e|\le 2M\epsilon .
\tag{19.3.15}
$$

 The notation $\cdot$ covers $u,x$. The two errors cost at most $\epsilon$ each in the second norm of the increment array before multiplication by $B$, by the stochastic isometry and by the net bound.

<a id="part-several-independent-disk-inputs-to-the-transfer-of-the-full-constraint"></a>

#### (iv) Transfer of the full constraint

Enlarge $P$ to $P'=\coprod_i(P_i\times P)$. On each piece take the uniform closure of sums of products of polynomials in $t$ and elements of $\mathcal B$, allowing all pieces independently. This is a closed unital algebra on the finite disjoint union. For any column $D(i,t,u,x)$ over the new algebra with bidisk variables and values in $E$, use the functional

<a id="equation-several-independent-disk-inputs-to-the-mixed-transfer-of-the-full-constraint"></a>

$$
\Lambda(D)=\mathbb E\sum_{j<N}(\Delta_j X)^*
        A^{\rm orig}_{D(i_j,s_{j+1},\cdot)}(s_{j+1})\Delta_j Y .
\tag{19.3.16}
$$

 It has norm at most $1+o(1)$ by the two martingale increment bounds and contractive evaluation. Its values on $D(i,t,u,x)=B(t,u,x)\bar d_i$ appear in [(19.3.15)](#equation-several-independent-disk-inputs-to-the-mixed-removing-the-first-variable). We need

<a id="equation-several-independent-disk-inputs-to-the-mixed-transfer-of-the-full-constraint-2"></a>

$$
\sup_{\|J\|_\infty\le1}
           |\Lambda((F\otimes 1_E)J)|=o(1)
\tag{19.3.17}
$$

 on the entire new algebra with $J$ a column in $\mathbb C^m\otimes E$, **without** bounds on any extension to the disk outside $P_i$.

For this write $R=F\otimes 1_E$ and $A_R=A_R^{\rm orig}$. As in [(36.3.66)](normal-actions-at-the-slice-threshold.md#equation-sharp-norm-localization-on-a-product-of-transferring-the-first-restriction-at-norm-2),

$$
X(s)^* A_R(s)=L(s)+D_R(s)+h(s)^*,\qquad h=M_{A_R}^*X,
$$

 where $L$ is the analytic positive-frequency part of the boundary product, and $D_R$ the harmonic discrepancy. The sum of expected squares of the last two terms at all stops is $o(1)$, by [(19.3.7)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-harmonic-comparison-used-on-the-3), the Carleson bound on the stops and $\|h\|=o(1)$. Discard them from the first term of the expansion of $(\Delta_j X)^* A_R(s_{j+1})$, with total cost $o(1)$ by Cauchy–Schwarz. The remaining summand is the value at the right stop of

$$
[L(s)-X(s_j)^*A_R(s)]\,
      A^{\rm orig}_{J(i_j,s,\cdot)}(s)\,[Y(s)-Y(s_j)] .
$$

 Conditionally on the left history this is analytic on the open region from [Proposition 19.3.2(iii)](#part-several-independent-disk-inputs-to-the-removing-the-first-variable), and zero at the left stop. Analyticity follows by uniform approximation on $P_{i_j}$ and contractive evaluation. The path segment stays in the compact set $|s|\le r,\ |b_1(s)-d_{i_j}|\le 2\epsilon$ inside that region. Thus optional sampling gives expectation zero. Absolute summability follows from the stop embedding on $L,X$ and the increment bound for $Y$. This proves [(19.3.17)](#equation-several-independent-disk-inputs-to-the-mixed-transfer-of-the-full-constraint-2), including arbitrary dependence on the chosen label.

Represent the two functionals in [(19.3.16)](#equation-several-independent-disk-inputs-to-the-mixed-transfer-of-the-full-constraint) and [(19.3.17)](#equation-several-independent-disk-inputs-to-the-mixed-transfer-of-the-full-constraint-2) by vector measures on $P'\times\mathbb T^2$ with variations at most $1+o(1)$ and $o(1)$, by Hahn–Banach. The distinguished torus gives the full supremum by the maximum principle. Smooth both measures by a common sufficiently narrow continuous probability kernel of rotations in $x$, retaining [(19.3.16)](#equation-several-independent-disk-inputs-to-the-mixed-transfer-of-the-full-constraint) on the single desired $D=B\bar d_i$ up to $o(1)$. To retain [(19.3.17)](#equation-several-independent-disk-inputs-to-the-mixed-transfer-of-the-full-constraint-2) exactly as a representation of the new product functional, add to the second smoothed measure the averaged difference of the rotated products and products with the rotated first measure, with the sign making it represent the latter. This has variation $o(1)$ by individual uniform continuity of $F$, as the difference at each point is the tensor of the row difference and the first vector measure. Rotations of the test functions are still in the algebra. Both resulting measures $\lambda,\rho$ are dominated by a finite individual multiple of $\kappa'\times m_2$, with $\kappa'$ a probability on $P'$ dominating the original variation marginals up to a finite factor.

Normalize $|\lambda|+|\rho|+o(1)\kappa'\times m_2$, with a strictly positive last coefficient, to a probability $\nu$. The normalization divisor is at most $1+o(1)$. Project the conjugate vector density of $\lambda$ relative to $\nu$ orthogonally onto the new analytic Hilbert space with factor $E$, giving $v'$. By the variation bounds,

$$
\|v'\|\le1+o(1),\quad \|M_R^*v'\|=o(1),\quad
         \Lambda(B\bar d_i)=\langle v',(B\bar d_i)1\rangle+o(1).
$$

 For the middle inequality use the representation by $\rho$, whose density has squared second norm at most $(1+o(1))\|\rho\|_{\rm TV}$, and density of algebra columns. The new law has exactly the comparison required in [Proposition 19.3.2(ii)](#part-several-independent-disk-inputs-to-the-auxiliary-algebras-and-inheritance-of-the-sharp-identities).

Apply induction in the new space to $B(t,u,x)\bar d_i$. The new analytic matrix is obtained from $H$ by putting the variable $t$ of $P_i$ into its first argument and inserting $\bar d_i$ in its first tensor slot. Its independent supremum after contraction with the remaining conjugate columns is at most the old one plus

$$
3\epsilon\|H\|_\infty\prod_{j=2}^k\|b_j\|_\infty .
$$

 The constant input 1 in the pairing need not be singular, since [(19.3.14)](#equation-several-independent-disk-inputs-to-the-mixed-auxiliary-algebras-and-inheritance-of-the) bounds the full output norm on $v'$. Thus the bound on [(19.3.15)](#equation-several-independent-disk-inputs-to-the-mixed-removing-the-first-variable) is $a+O(\epsilon)$ with fixed original data bounds. Let $\epsilon\downarrow0$ to prove [(19.3.14)](#equation-several-independent-disk-inputs-to-the-mixed-auxiliary-algebras-and-inheritance-of-the) and [(19.3.13)](#equation-several-independent-disk-inputs-to-the-mixed-statement).

<a id="part-several-independent-disk-inputs-to-the-consequences-and-scope"></a>

#### (v) Consequences and scope

For fixed $k$ the column map in [(19.3.13)](#equation-several-independent-disk-inputs-to-the-mixed-statement) is linear on the indicated forms. For addition concatenate the disk columns separately in each slot and retain the two matching tensor blocks in the analytic matrix, zero on the others. Products with scalar output in one factor use tensor columns slot by slot and the sharp product identity of [Proposition 36.4.7(ii)](normal-actions-at-the-slice-threshold.md#part-mixed-disk-functions-and-analytic-lifts-amplification-and-the-scalar-mixed-estimate). Thus the construction passes contractively to the uniform closure and is multiplicative for scalar products in the sense of [(19.3.10)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-algebra-operations-and-a-new-substitution). It agrees with ordinary substitution for analytic functions, and with the individual sharp maps on conjugated disk columns. This includes products of a fixed number of the partition functions constructed in [Proposition 36.4.7](normal-actions-at-the-slice-threshold.md#proposition-mixed-disk-functions-and-analytic-lifts-of-probability-partitions) together with arbitrary analytic coefficients in all the independent variables.

The induction is for a fixed number of variables, and the analytic coefficients are joint algebra functions. The physical comparisons need not hold at a common point for every moving symbol. In particular the proof does not assert that the class of a function bounded below on the graph is invertible. To use graph constraints one still needs a way to replace independent-variable suprema by smaller ones, or to construct an inverse in this mixed algebra modulo the kernel. Neither strictness nor unrestricted approximation is proved.

<a id="proposition-weighted-elimination-for-mixed-matrix-substitutions"></a>

### Proposition 19.3.3. Weighted elimination for mixed matrix substitutions (conditional)

We give an operator-norm **quotient** estimate with any fixed finite number of independent disk variables, even for matrices of growing dimensions. The hypothesis concerns all regular-law actions of the normalized scalar parameters. The proof of the one-variable step uses [Proposition 19.3.1](#proposition-a-sharp-mixed-calculus-with-arbitrary-analytic-dependence-on-the) between two different Hilbert spaces. A positive matrix weight on the input of the analytic coefficient keeps the other disk variables available for the next step. No joint regularity of laws in those variables is assumed.

<a id="part-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate"></a>

#### (i) Quotients and the estimate

Take a sequence of parents $F=(F_1,\ldots,F_m)$ in $A(\mathbb D^2)^{1\times m}$, with $m\ge1$ and $0<\delta<1$ fixed and $\delta\le |F|\le1$ on the closed bidisk. We suppress the sequence index $n$. Write $x=(z,w)$, take a fixed number $r\ge0$ of auxiliary disk variables $u$, and put

$$
\mathcal A_r=A(\mathbb D^{r+2}),\qquad
 \Omega_r=\overline{\mathbb D}^{\,r}\times\mathbb T^2 .
$$

 The parent depends only on $x$. All input and output sizes of the matrix data and the independent auxiliary dimensions are finite at each index and may grow without bound. For $G\in\mathcal A_r(D,E)$, an analytic matrix from $D$ to $E$, let

<a id="equation-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate"></a>

$$
\|G\|_W=\sup_{(u,x)\in\Omega_r}
                    \|G(u,x)W(u)^{1/2}\|_{\rm op},\qquad
             0<c I_D\le W(u)\le C I_D .
\tag{19.3.18}
$$

 Here $W$ is continuous, with the two bounds uniform along the sequence. The supremum is unchanged on the entire closed polydisk by the maximum principle in $x$ for fixed $u$. Zero-dimensional input or output spaces give trivial estimates and can be omitted.

Write $\mathcal Q_{r,W}(D,E)$ for the quotient of bounded sequences in [(19.3.18)](#equation-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate) by the closure of

$$
\left\{\sum_{i=1}^m F_i R_i :
                      \ \sup_{n,i}\|R_i\|_\infty<\infty\right\},
$$

 where $R_i\in\mathcal A_r(D,E)$ and the unweighted norm is the operator supremum. The closed subspace is independent of the weight in [(19.3.18)](#equation-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate). The quotient norm is the infimum over finite budgets $K$ of

$$
\limsup_n \inf_{\max_i\|R_i\|_\infty\le K}
                 \left\|G-\sum_i F_i R_i\right\|_W .
$$

 Indeed one can choose within fixed slack separately at each index. Any finite initial segment can be corrected exactly at a possibly larger finite budget by individual invertibility of the parent row in the bidisk algebra, from its maximal ideal space. When $r=0,W=I,D=\mathbb C$, this is the Hilbert column quotient in [Proposition 36.4.6(i)](normal-actions-at-the-slice-threshold.md#part-universal-analytic-lifts-of-normal-adjoints-quotient-and-all-law-action). The maximum of $m$ column norms and their square sum norm are equivalent since $m$ is fixed. For general $D,E$ the operator norm of each matrix is used throughout.

Take a fixed $k\ge1$, scalar contractions $p_j\in A(\mathbb D^2)$ for $1\le j\le k$, and assume that for every moving $d\in\mathbb D$ the action of $\beta_d(p_j)=(p_j-d)/(1-\bar d p_j)$ is normal on every original singular test of [Proposition 36.4.6(i)](normal-actions-at-the-slice-threshold.md#part-universal-analytic-lifts-of-normal-adjoints-quotient-and-all-law-action). These are the kernels of the ultraproducts of the parent multiplier adjoints, on the analytic closures for probabilities comparable individually to torus Haar, allowing all subsequences and free ultrafilters. The parameters need not be distinct. Let $b_j(s_j)$ be bounded disk algebra columns in $L_j$, and choose bounded algebra representatives $b_j^\sharp(x)$ of the sharp classes of $b_j(p_j)$ from [(36.4.51)](normal-actions-at-the-slice-threshold.md#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns-3) and [(36.4.25)](normal-actions-at-the-slice-threshold.md#equation-normality-for-all-disk-substitutions-from-normalized-abstract-statement), using scaling. Thus the superscript includes the substitution. Write $s=(s_1,\ldots,s_k)$ and $p=(p_1,\ldots,p_k)$. Let

$$
H(s,u,x):L_1\otimes\cdots\otimes L_k\otimes D\longrightarrow E
$$

 be a jointly analytic polydisk algebra matrix with uniformly bounded operator norm. Put

$$
\begin{aligned}
 U(s,u,x)&=H(s,u,x)
       \left(\bigotimes_{j=1}^k\overline{b_j(s_j)}\otimes I_D\right),\\
 B(u,x)&=H(p(x),u,x)
       \left(\bigotimes_{j=1}^k b_j^\sharp(x)\otimes I_D\right).
 \end{aligned}
$$

 Then

<a id="equation-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate-2"></a>

$$
\boxed{\displaystyle
       \|[B]\|_{\mathcal Q_{r,W}(D,E)}
       \le\limsup_n\sup_{s,u,x}\|U(s,u,x)W(u)^{1/2}\|_{\rm op}.}
\tag{19.3.19}
$$

 The variables on the right are independent in the closed polydisk. No Hilbert factorization of the analytic matrix into functions of different variables is required. When $r=0,W=I$, [(19.3.19)](#equation-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate-2) includes the unweighted operator-norm quotient assertion. The choice of representatives of the sharp classes is immaterial because one can expand a difference one factor at a time and use the uniform operator norms of the remaining factors on each parent correction.

We first give a Hilbert space norm test for the weighted quotient, then prove [(19.3.19)](#equation-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate-2) for $k=1$ with arbitrary $r,W$. This is enough for all fixed $k$.

<a id="part-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test"></a>

#### (ii) A weighted matrix norm test

Let $\kappa$ be any probability on $\overline{\mathbb D}^{\,r}$, and $\mu$ a probability comparable individually to $\mu_0=\kappa\times m_2$ on $\Omega_r$, where $m_2$ is normalized Haar. Allow any measurable $D\times D$ matrix $R>0$ on $\Omega_r$ with $\operatorname{tr}R=1$ almost everywhere and individually essentially bounded inverse. Define

$$
P=W^{1/2}R W^{1/2},\quad
       \mathcal H=\overline{\mathcal A_r}^{\,L^2(\mu)},\quad
       \mathcal V=\overline{\mathcal A_r(D,E)}^{\,\|\cdot\|_P},
       \qquad
       \|Y\|_P^2=\int\operatorname{tr}(YPY^*)\,d\mu .
$$

 Both closures are of restrictions, with zero-norm vectors identified. Use inner products conjugate-linear first. The spaces can be amplified by independent finite Hilbert factors. Multiplication by a scalar acts on every entry. Write $K_{\mathcal H},K_{\mathcal V}$ for their singular spaces, formed exactly as in [Proposition 19.3.3(i)](#part-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate) using the parent adjoint $x_0\mapsto(M_{F_i}^* x_0)_{i=1}^m$. For a matrix $B$ as above use multiplication $M_B:\mathcal H\to\mathcal V$ by $f\mapsto Bf$ and put $T_B=(M_B^*)_{\mathcal U}|_{K_{\mathcal V}}$. Its image is singular by intertwining of the parent entries. We have

<a id="equation-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test"></a>

$$
\|[B]\|_{\mathcal Q_{r,W}(D,E)}
           =\sup_{\rm tests}\|T_B:K_{\mathcal V}\to K_{\mathcal H}\| .
\tag{19.3.20}
$$

 Here the tests allow all the preceding $\kappa,\mu,R$, subsequences and free ultrafilters. For the upper bound on the right observe

<a id="equation-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test-2"></a>

$$
\operatorname{tr}(BPB^*)\le
             \|BW^{1/2}\|_{\rm op}^2\operatorname{tr}R
             =\|BW^{1/2}\|_{\rm op}^2 .
\tag{19.3.21}
$$

 The adjoint of multiplication by $F_i R_i$ factors through the adjoint of $F_i$ on $\mathcal V$, with the other operator uniformly bounded for fixed correction budget. Thus the right side descends to the quotient.

For the other direction fix $0<a$ strictly below the left side. Pass to increasing indices with individual distance greater than $a$ at budgets $N\to\infty$. Separate the bounded-budget convex set of corrections in [(19.3.18)](#equation-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate). There is a complex linear functional $\Lambda$ of weighted dual norm at most one with

$$
\Re\Lambda(B)>a,\qquad
           \|\Lambda(F_i\,\cdot)\|_{W,*}=o(1),\quad 1\le i\le m .
$$

 In fact the support of the corrections in this direction is at most $\|B\|_W$ and includes the support from varying any single correction in its unweighted ball of radius $N$. The weighted unit ball lies in the unweighted ball of radius $1/\sqrt c$. This proves the last estimates uniformly in the matrix sizes.

Extend these $m+1$ functionals separately by Hahn–Banach through the isometry $G\mapsto GW^{1/2}$ into continuous matrices on $\Omega_r$. Use matrix measures $\Lambda_i$ with trace norm variation for the extensions, $\Lambda_0$ for $\Lambda$, paired as $\int \operatorname{tr}(d\Lambda_i^*\,GW^{1/2})$. Their variations are bounded by $1,o(1),\ldots,o(1)$ by finite-dimensional trace duality. The measures $\Lambda_i-\bar F_i\Lambda_0$ for $i\ge1$ annihilate the indicated test matrices.

Smooth only in $x$ by a common positive product Fejér convolution $K$, of sufficiently high order for each individual test. Set

<a id="equation-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test-3"></a>

$$
\Lambda'_0=\Lambda_0*K,\qquad
 \Lambda'_i=\Lambda_i*K+\bar F_i\Lambda'_0-(\bar F_i\Lambda_0)*K .
\tag{19.3.22}
$$

 Then $\Lambda'_i-\bar F_i\Lambda'_0$ still annihilates the test matrices, since rotations in $x$ preserve $\mathcal A_r$ and commute with $W(u)$. The added variation is $o(1)$ by the uniform continuity of $F_i$ at each test, and the change of the first pairing with $B$ is $o(1)$ by the same choice of kernel. For $\kappa$ use the normalized sum of the $u$-marginals of the original variations and one point mass. These new measures have bounded densities $D_i$ against $\mu_0$, with individual bounds, because the convolution kernels are bounded. Write $L_i$ for the corresponding functionals. In particular $L_i(G)=L_0(F_iG)$ exactly.

Take a positive $\gamma\to0$, $d=\dim D$, $|D_i|=(D_i^*D_i)^{1/2}$, and put

$$
\sigma=\gamma+\sum_{i=0}^m\operatorname{tr}|D_i|,\quad
 Z=\int\sigma\,d\mu_0\le1+o(1),\quad
 d\mu=\sigma\,d\mu_0/Z,\qquad
 R=\frac{(\gamma/d)I_D+\sum_{i=0}^m |D_i|}{\sigma}.
$$

 These choices have all the required positivity and comparability properties. Polar decomposition $D_i=V_i|D_i|$ and Hilbert–Schmidt Cauchy–Schwarz give

<a id="equation-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test-4"></a>

$$
\begin{aligned}
 |\operatorname{tr}(D_i^*GW^{1/2})|^2
 &\le\operatorname{tr}|D_i|\,
           \operatorname{tr}(GW^{1/2}|D_i|W^{1/2}G^*) ,\\
 |L_i(G)|^2
 &\le Z\left(\int\operatorname{tr}|D_i|\,d\mu_0\right)\|G\|_P^2 .
 \end{aligned}
\tag{19.3.23}
$$

 The second line uses $|D_i|\le\sigma R$ and integral Cauchy–Schwarz. In particular there is **no dimension factor** in the bound on $L_0$. Its representing vector $X_0\in\mathcal V$ has norm at most $1+o(1)$. Since $M_{F_i}^*X_0$ represents $L_i$, its total squared parent error tends to zero by [(19.3.23)](#equation-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test-4) and fixed $m$. Pairing the adjoint of $M_B$ on $X_0$ with $1\in\mathcal H$ gives $L_0(B)$ with real part at least $a-o(1)$. This proves [(19.3.20)](#equation-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test).

<a id="part-weighted-elimination-for-mixed-matrix-substitutions-normality-and-the-sharp-identities-on-these-spaces"></a>

#### (iii) Normality and the sharp identities on these spaces

Fix one parameter $q=p_1(x)$ and the column $b=b_1$ in $L=L_1$. The needed adjoint identities extend from the original laws to each of the two spaces of [Proposition 19.3.3(ii)](#part-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test). In detail, on either space an auxiliary column or its transpose made from scalar algebra functions of $x$ has multiplier bound at most its Euclidean supremum. The extra column acts on a factor independent of $P$. A zero column class of [Proposition 36.4.6](normal-actions-at-the-slice-threshold.md#proposition-universal-analytic-lifts-of-normal-adjoints-modulo-the-parent-ideal) therefore has zero action in both orientations here. Indeed for a parent correction the adjoint factors through the parent adjoint, using the bounded Hilbert–Schmidt norm of the correction array. Then take the closure.

For the scalar $\alpha=\beta_d(q)$ and for the column $b(q)$ use the two representatives of [(36.4.52)](normal-actions-at-the-slice-threshold.md#equation-universal-analytic-lifts-of-normal-adjoints-modulo-nearly-conjugate-representatives-on-the-closed), after rescaling as needed. These are representatives of the original and sharp classes, within arbitrary fixed $\epsilon$ of being pointwise complex conjugates. Their two multiplier adjoint actions consequently have adjoint pairings on singular inputs within $O(\epsilon)$ times the product of the norms. Indeed compare the compressed adjoint of multiplication by one with multiplication by the other in the ambient physical pairing, transposing the independent column as appropriate. The scalar physical weight and the matrix $P$ commute with these independent factors. The actions on the singular spaces do not change with the representatives, by the zero-class observation. Letting $\epsilon\downarrow0$ gives exact adjoint identities. In particular each normalized action is normal since it commutes with its sharp. This reasoning also works with independent identity amplifications.

Write $K_{\mathcal H}(L)$ for the singular space with an $L$-factor before passage to the ultraproduct. In the notation of [Proposition 19.3.1](#proposition-a-sharp-mixed-calculus-with-arbitrary-analytic-dependence-on-the),

<a id="equation-weighted-elimination-for-mixed-matrix-substitutions-normality-and-the-sharp-identities-on"></a>

$$
C_b=(M_{b(q)^{\mathsf T}}^*)_{\mathcal U}|_{K_{\mathcal H}},
        \qquad
        (M_{b^\sharp}^*)_{\mathcal U}|_{K_{\mathcal H}(L)}=C_b^* .
\tag{19.3.24}
$$

 This star is between singular spaces. Normality of indexed normalized actions with separate moving centers follows from the single-choice assertion by [Proposition 36.4.4(viii)](normal-actions-at-the-slice-threshold.md#part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation) on each of our two spaces. That argument uses only the constraint and the Hilbert norms, and works for any finite multiplicities at each index. It does not presume that the kernel on a growing sum is an ordinary sum of scalar kernels.

<a id="part-weighted-elimination-for-mixed-matrix-substitutions-the-step-for-one-disk-variable"></a>

#### (iv) The step for one disk variable

Here $H(s,u,x):L\otimes D\to E$. Define the linear operator in the column argument $v\in L$ by

$$
A(s,u,x)v=H(s,u,x)(v\otimes I_D)\in\mathcal L(D,E).
$$

 For fixed $s$, multiplication by $A(s,\cdot)$ maps $\mathcal H(L)\to\mathcal V$ with norm at most $\sqrt C\|H\|_\infty$, by [(19.3.21)](#equation-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test-2). After applying it to a fixed numerical column $\bar b(s)$ the multiplier from $\mathcal H$ has norm at most

$$
a_n=\sup_{s,u,x}\|H(s,u,x)(\bar b(s)\otimes W(u)^{1/2})\| .
$$

 These bounds also hold on the dilations below for the same frozen matrices. The adjoint $T_A$ of multiplication by $A(q(x),u,x)$, restricted in the ultraproduct, maps $K_{\mathcal V}\to K_{\mathcal H}(L)$, by scalar parent intertwining. For $B=A(q,\cdot)b^\sharp$ the factorization gives

<a id="equation-weighted-elimination-for-mixed-matrix-substitutions-the-step-for-one-disk-variable"></a>

$$
T_B=C_b^*T_A .
\tag{19.3.25}
$$

 We prove that its norm is at most $a_*=\limsup_n a_n$. In case $q$ is constant on an ultrafilter-large set, $C_b^*$ uses just the numerical columns from the adjoints of the corresponding constant rows. Then [(19.3.25)](#equation-weighted-elimination-for-mixed-matrix-substitutions-the-step-for-one-disk-variable) has the desired bound by [(19.3.21)](#equation-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test-2), including unimodular constants. Otherwise restrict to nonconstant $q$.

<a id="part-weighted-elimination-for-mixed-matrix-substitutions-dilation-and-reduction"></a>

#### (v) Dilation and reduction

Use the conditional Poisson dilation of [Proposition 36.4.4(viii)](normal-actions-at-the-slice-threshold.md#part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation) in the variable $s$ for $q(x)$, with the same conditional probability on both physical spaces. For either space the closure of polynomials in $s$ with coefficients in the original analytic space contains the original space isometrically. Orthogonal projection back is conditional expectation, sending $s^j f$ to $q^j f$. This remains true with the matrix weight $P$, independent of $s$. Multiplication maps between the two spaces given by the above analytic matrices extend to the dilations by the same formulas. The bounds follow by integrating the pointwise estimates. For polynomials and then by closure, conditional expectation intertwines these multiplications with their substitutions at $q$, so the dilation adjoints preserve the corresponding original spaces.

The shift $M_s$ in both dilations is pure. Indeed in each original space the powers of $M_q^*$ tend strongly to zero for the individual test. With the unweighted product norm the analytic closure is the tensor product of the $\kappa$-closure of polynomials in $u$ and the bidisk Hardy space, with an independent finite factor. In the latter Hardy space this convergence follows on the total family of interior reproducing kernels since $|q(x)|<1$ at interior points, and then by contractivity. The actual original norm is equivalent at each test to the product norm. The adjoint for an equivalent Hilbert norm is similar to the original adjoint via the bounded positive invertible Gram operator, so strong convergence persists. On the dilation use first $s^j f$ with $j$ fixed and then density. No uniform equivalence constant was required.

Pass to the Wold Hardy spaces with coefficient spaces $W_{\mathcal H},W_{\mathcal V}$ respectively, unrelated to the weight $W$ of [(19.3.18)](#equation-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate). Use on each the constraint $2^{-1/2}[A_F,\Theta]$ from [Proposition 36.4.4(viii)](normal-actions-at-the-slice-threshold.md#part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation), where $\Theta$ is the isometric multiplier onto the orthogonal complement of the original space. Its adjoint measures distance to that space. Thus the singular spaces there are exactly the original embedded singular spaces, also on sums. Normality of the normalized indexed shifts follows from [Proposition 19.3.3(iii)](#part-weighted-elimination-for-mixed-matrix-substitutions-normality-and-the-sharp-identities-on-these-spaces). Write $K_0,K_1$ on each space for the remaining and synthesized parts of [Proposition 36.4.5(ii)](normal-actions-at-the-slice-threshold.md#part-a-diagonal-substitution-principle-for-normality-two-reducing-parts-for-the-action-of-all-original-multipliers), with a common packed list and disk row on every auxiliary space.

For the maps $T_A,C_b,T_B$ the two parts reduce the respective actions, including their restricted adjoints. To check the change of Hilbert spaces, use the same packed list on each side, with indexed normal shift $S$ and projection to $|S|\le R_0$ for fixed $0<R_0<1$. Every map is a dilation multiplier adjoint with the stated source and target and intertwines the indexed shifts, so also their spectral projections. Write $D_T$ for its indexed action on the projected spaces. With synthesis maps $J_{\rm in},J_{\rm out}$ of [(36.4.28)](normal-actions-at-the-slice-threshold.md#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-2) we have

<a id="equation-weighted-elimination-for-mixed-matrix-substitutions-dilation-and-reduction"></a>

$$
T J_{\rm in}=J_{\rm out}D_T,\qquad
         T^*J_{\rm out}=J_{\rm in}D_T^*.
\tag{19.3.26}
$$

 Indeed the operator-coefficient proof of [Proposition 36.4.4(iii)](normal-actions-at-the-slice-threshold.md#part-normality-for-all-disk-substitutions-from-synthesis-for-a-packed-list-and-a-fixed-spectral-radius) works for the rectangular Wold multiplier, with the same absolutely converging bound from [(36.4.27)](normal-actions-at-the-slice-threshold.md#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and) and the geometric power $R_0^j$. The common disk row intertwines the adjoint maps by scalar multiplication. Take adjoints between singular spaces and use [(36.4.35)](normal-actions-at-the-slice-threshold.md#equation-normality-for-all-disk-substitutions-from-normalized-adjoint-approximation-of-synthesis) on the two vectors, as in [(36.4.75)](normal-actions-at-the-slice-threshold.md#equation-two-adjoint-orientations-under-substitution-of-a-transferring-the-four-maps-to-the), to obtain the second identity. Taking closed spans gives the reduction on $K_1$ and its orthogonal complement $K_0$.

<a id="part-weighted-elimination-for-mixed-matrix-substitutions-the-synthesized-part"></a>

#### (vi) The synthesized part

Split $|S|\le R_0$ into finitely many spectral sets of diameter at most $\xi$. On a set with representative $\lambda$ and indexed center $d_j$, freeze $s_j=\beta_{d_j}^{-1}(\bar\lambda)$. The indexed actions of $T_A$ and $C_b$ on that set differ from their frozen versions by $O(\xi/(1-R_0)^2)$. For $T_A$, expand $H(\beta_{d_j}^{-1}(v),u,x)$ in $v$. Coefficients have operator norm at most $\|H\|_\infty$, and the remainder after degree $l$, divided by $v^{l+1}$, has norm at most $(l+2)\|H\|_\infty$ by division on the circle. Converting these to multiplication maps by [(19.3.21)](#equation-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test-2) costs at most $\sqrt C$. Thus the indexed remainder costs at most $\sqrt C(l+2)\|H\|_\infty R_0^{l+1}$. Each coefficient action intertwines the indexed shifts. The power errors are bounded by $\xi \sum_{l\ge1}lR_0^{l-1}$ times the common coefficient bound. Use the same estimate for the transposed row of $b$ and take its restricted adjoint between the spectral spaces.

The product in [(19.3.25)](#equation-weighted-elimination-for-mixed-matrix-substitutions-the-step-for-one-disk-variable) on this set is consequently within $O_{R_0}(\xi)$ of the indexed adjoint of the frozen $A(s_j,\cdot)\bar b(s_j)$, of norm at most $a_*$. The indexed instance of [(19.3.24)](#equation-weighted-elimination-for-mixed-matrix-substitutions-normality-and-the-sharp-identities-on) uses a common column with identity amplification. The spectral sets are orthogonal on both sides, so no factor for their count occurs. Let $\xi\downarrow0$. By [(19.3.26)](#equation-weighted-elimination-for-mixed-matrix-substitutions-dilation-and-reduction), the positive part of $T_B^*T_B-a_*^2 I$ kills every synthesis image in the domain. This follows first for polynomial functions of $T_B^*T_B$, then by continuous functional calculus. Hence the bound holds on $K_1$.

<a id="part-weighted-elimination-for-mixed-matrix-substitutions-the-remaining-part"></a>

#### (vii) The remaining part

Use the symbol $\mathcal A(s):L\otimes W_{\mathcal H}\to W_{\mathcal V}$ of the **extra-variable** multiplier $A(s,u,x)$ on the dilation. This is the symbol at $s$ of the frozen multiplier $A(s,\cdot)$, as in [(19.3.5)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-harmonic-comparison-used-on-the). For a polynomial in the extra variable this is the shift identity, and uniform approximation gives the claim for our data. In particular

<a id="equation-weighted-elimination-for-mixed-matrix-substitutions-the-remaining-part"></a>

$$
\|\mathcal A(s)(\bar b(s)\otimes I_{W_{\mathcal H}})\|
                    \le a_n,\qquad
            \|\mathcal A\|_\infty\le\sqrt C\|H\|_\infty .
\tag{19.3.27}
$$

 To see the first bound, hold the column at this one numerical value and use contractivity of symbol evaluation on the corresponding frozen multiplication map, with [(19.3.21)](#equation-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test-2). Equality of the original and substituted multiplier adjoints on the embedded spaces would by itself give no such estimate everywhere on the dilation.

Let $X,Y,Z$ be Wold representatives of a unit-ball input of $K_{0,\mathcal V}$, a unit-ball input of $K_{0,\mathcal H}$, and the image of the latter by $C_b$, respectively. Use the actual disk row adjoint for $Z$ and representatives of the first two vectors of norms at most $1+o(1)$. On the given ultrafilter, $X(0)=o(1)$ and

<a id="equation-weighted-elimination-for-mixed-matrix-substitutions-the-remaining-part-2"></a>

$$
\begin{aligned}
 \mathcal D(s)&=X(s)^*\mathcal A(s)-\mathbb E_s(X^*\mathcal A),
       \qquad \int\|\mathcal D\|^2\,d\nu=o(1),\\
 \|Z(0)\|^2+\int_{\mathbb D}
     \log(1/|s|^2)\|Z'(s)-\bar b(s)\otimes Y'(s)\|^2
                                  \,dA(s)/\pi&=o(1).
 \end{aligned}
\tag{19.3.28}
$$

 Here $\mathbb E_s$ is Poisson averaging, $dA$ ordinary area and $\nu$ any moving positive measure with fixed disk Carleson box bound. The derivative formula is [(36.4.9)](normal-actions-at-the-slice-threshold.md#equation-damped-analytic-peaks-and-a-dichotomy-for-multiplication-on-the-remaining-subspace) as applied in [Proposition 36.4.4(ii)](normal-actions-at-the-slice-threshold.md#part-normality-for-all-disk-substitutions-from-the-part-with-no-detectable-interior-spectrum) to the common disk column. For the first line, the only interchange of the two weighted spaces needed in [(19.3.7)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-harmonic-comparison-used-on-the-3) is the following. On a packed list the damped peak stack from $X$ lies on the spectral part $|S|=1$ in the indexed source by definition of $K_0$. Its inverse under $S$ there is the ambient forward shift by the diagonal Blaschke factors, by equality of norms and the coisometry property. The indexed dilation adjoint of $\mathcal A$ carries that inverse into the unit-modulus spectral part in the indexed target by singular preservation and normal intertwining. The target low slots have summed squared norm zero in the limit, by the defect identity for the shift. [(36.4.5)](normal-actions-at-the-slice-threshold.md#equation-damped-analytic-peaks-and-a-dichotomy-for-a-bounded-analytic-row-for-packed-2), [(36.4.7)](normal-actions-at-the-slice-threshold.md#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots-2)–[(36.4.8)](normal-actions-at-the-slice-threshold.md#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots-3) therefore give the unweighted packed estimate for this whole rectangular operator. [Proposition 36.4.4(ii)](normal-actions-at-the-slice-threshold.md#part-normality-for-all-disk-substitutions-from-the-part-with-no-detectable-interior-spectrum) gives the weighted estimate by thinning, and Whitney cell maxima as in [Proposition 19.3.1(iii)](#part-a-sharp-mixed-calculus-with-arbitrary-the-harmonic-comparison-used-on-the-remaining-part) give the measure version. This uses no entrywise summation of operator error estimates.

For clarity, apply the stopped pairing of [(36.3.64)](normal-actions-at-the-slice-threshold.md#equation-sharp-norm-localization-on-a-product-of-retaining-only-intervals-inside-the-selected-2) in the form of [Proposition 19.3.1(iv)](#part-a-sharp-mixed-calculus-with-arbitrary-stops-determined-only-by-the-conjugated-column). The pairing of [(19.3.25)](#equation-weighted-elimination-for-mixed-matrix-substitutions-the-step-for-one-disk-variable) at these inputs is the test limit of $\langle X,\mathcal A Z\rangle$. At each index choose a radius $\rho<1$ sufficiently near one that the radial pairing differs from this Hardy pairing by $o(1)$, by individual second-norm convergence. Start planar Brownian motion at zero, and stop successively when $b$ has changed in Euclidean norm by a fixed $\epsilon>0$ from its last stopped value, ending at the first hit of radius $\rho$. Denote the points by $s_0,\ldots,s_N$ and increments by $\Delta_j$. The conditional expected count of remaining stops at every stopping time is at most $2+\epsilon^{-2}\|b\|_\infty^2$, allowing the current unfinished interval and terminal point, by martingale orthogonality. The mean counting measure on the points has bounded Carleson box constant at fixed $\epsilon$. Indeed the expected count in a box is at most $3+\epsilon^{-2}\|b\|_\infty^2$ times the probability of hitting its closure by the conditional bound at first entrance. The latter probability is $O(|I|)$ for a box over $I$ by continuing to circle exit and using the absolute lower bound for harmonic measure of $3I$ from the box. This follows directly from the Poisson kernel, taking the whole circle for large arcs. In particular [(19.3.28)](#equation-weighted-elimination-for-mixed-matrix-substitutions-the-remaining-part-2) bounds the sum of expected squared errors there by $o(1)$. The sum of expected squared values of $Z$ there is bounded at fixed $\epsilon$ by Hardy Carleson embedding.

Expand the radial pairing into the initial value and expected paired martingale increments. The initial value has vanishing cost. Replacing $\Delta_j(\mathcal A Z)$ by $\mathcal A(s_{j+1})\Delta_j Z$ also costs $o(1)$. Indeed conditionally at the left stop, the expected row $(\Delta_j X)^*\Delta_j\mathcal A$ is the expected increment of $X^*\mathcal A$. Its harmonic part cancels by optional sampling. Pair the remaining increment of $\mathcal D$ with $Z(s_j)$ and use the two count estimates and Cauchy–Schwarz. Work first with bounded stop indices and then use these summable bounds and the total squared martingale increments. Thus the radial pairing is

$$
\mathbb E\sum_{j<N}
                 (\Delta_j X)^*\mathcal A(s_{j+1})\Delta_j Z+o(1).
$$

 The stochastic integral isometry and the Green weight in [(19.3.28)](#equation-weighted-elimination-for-mixed-matrix-substitutions-the-remaining-part-2) show that replacing $\Delta_j Z$ by $\overline{b(s_j)}\otimes\Delta_j Y$ costs at most $o(1)+\epsilon\|Y\|$ in the square-sum second norm over paths and intervals. The derivative error costs no more than its full Green norm. The remaining predictable integrand differs by at most $\epsilon$ times the norm of the integrand for $Y$. Replacing $s_j$ in the column by $s_{j+1}$ costs at most a further $\epsilon\|Y\|$ by the increment bound. Consequently [(19.3.27)](#equation-weighted-elimination-for-mixed-matrix-substitutions-the-remaining-part) and Cauchy–Schwarz bound the limiting modulus by

$$
a_*+2\epsilon\sqrt C\sup_n\|H_n\|_\infty .
$$

 Let $\epsilon\downarrow0$ after the test limit. This proves the desired bound on $K_0$. Reduction from [Proposition 19.3.3(v)](#part-weighted-elimination-for-mixed-matrix-substitutions-dilation-and-reduction) and [(19.3.20)](#equation-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test) complete the proof of [(19.3.19)](#equation-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate-2) for $k=1$, for every allowed weight and every fixed $r$.

<a id="part-weighted-elimination-for-mixed-matrix-substitutions-keeping-the-other-conjugated-columns-in-the-weight"></a>

#### (viii) Keeping the other conjugated columns in the weight

Suppose that $k\ge2$ and that [(19.3.19)](#equation-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate-2) holds for $k-1$ inputs at every fixed $r$. Write $s'=(s_1,\ldots,s_{k-1})$, $D'=L_1\otimes\cdots\otimes L_{k-1}\otimes D$, and

<a id="equation-weighted-elimination-for-mixed-matrix-substitutions-keeping-the-other-conjugated-columns-in"></a>

$$
J(s',u)=\left(\bigotimes_{j<k}\overline{b_j(s_j)}\right)
                       \otimes W(u)^{1/2}:D\to D',\qquad
   W_\tau(s',u)=J(s',u)J(s',u)^*+\tau I_{D'} .
\tag{19.3.29}
$$

 For each fixed $\tau>0$ this is an allowed weight on $r+k-1$ auxiliary variables. Permute tensor factors by the canonical numerical unitaries. Apply [Proposition 19.3.3(iv)](#part-weighted-elimination-for-mixed-matrix-substitutions-the-step-for-one-disk-variable) to eliminate the last input alone. Write

$$
\begin{aligned}
 B'(s',u,x)&=H(s',p_k(x),u,x)
      (I_{L_1\otimes\cdots\otimes L_{k-1}}\otimes b_k^\sharp(x)
                                                    \otimes I_D),\\
 U'(s,u,x)&=H(s,u,x)
      (I_{L_1\otimes\cdots\otimes L_{k-1}}\otimes\overline{b_k(s_k)}
                                                    \otimes I_D).
 \end{aligned}
$$

 The weighted right side for this step is at most $(a^2+\tau M^2)^{1/2}$, where $a$ is the right side of [(19.3.19)](#equation-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate-2) and $M=\sup_n\|H_n\|_\infty\sup_n\|b_{k,n}\|_\infty$. Indeed pointwise

$$
\|U'W_\tau^{1/2}\|^2
       =\|(U'J)(U'J)^*+\tau U'(U')^*\|
       \le\|UW^{1/2}\|^2+\tau M^2 .
$$

 For any fixed $\lambda>0$, by the resulting quotient bound choose a representative $\widetilde B'$ of $[B']$ with

<a id="equation-weighted-elimination-for-mixed-matrix-substitutions-keeping-the-other-conjugated-columns-in-2"></a>

$$
\sup_n\|\widetilde B'_n\|_{W_\tau}
                   \le (a^2+\tau M^2)^{1/2}+\lambda .
\tag{19.3.30}
$$

 This is a single matrix analytic in **all** remaining variables. It has uniformly bounded ordinary norm at fixed $\tau,\lambda$ by the lower bound $\tau I$. Thus it is an allowed analytic coefficient for the induction step. The map substituting $s_j=p_j(x)$ for $j<k$ and multiplying by the tensor of the remaining sharp columns takes $B'-\widetilde B'$ to a zero class in $\mathcal Q_{r,W}(D,E)$. Indeed it is bounded in ordinary matrix supremum norm for fixed $k$, takes bounded parent corrections to bounded parent corrections, and both weighted norms are equivalent to the corresponding ordinary norms at fixed $\tau$.

Apply the induction hypothesis to $\widetilde B'$. Its right side is $\limsup_n\sup_{s',u,x}\|\widetilde B'J\|$, bounded by [(19.3.30)](#equation-weighted-elimination-for-mixed-matrix-substitutions-keeping-the-other-conjugated-columns-in-2) since $JJ^*\le W_\tau$. The class on the left is $[B]$. First let $\lambda\downarrow0$, then $\tau\downarrow0$. This proves [(19.3.19)](#equation-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate-2). For two inputs this is precisely the weight retaining the first conjugated numerical column during the second input's substitution.

<a id="part-weighted-elimination-for-mixed-matrix-substitutions-consequences-checks-and-scope"></a>

#### (ix) Consequences, checks and scope

For fixed $r,k$ and fixed parameters the construction is linear on the mixed data in [(19.3.19)](#equation-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate-2). For addition take the direct sum of each pair of disk columns and the coefficient matrix supported on the two corresponding tensor blocks, adding their outputs. The sharp of the direct sum is represented by the direct sum of the sharps by [(36.4.51)](normal-actions-at-the-slice-threshold.md#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns-3) and uniqueness in [Proposition 36.4.6](normal-actions-at-the-slice-threshold.md#proposition-universal-analytic-lifts-of-normal-adjoints-modulo-the-parent-ideal). A zero right side in [(19.3.19)](#equation-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate-2) forces a zero class, so the value depends only on the mixed function up to a uniformly vanishing error. The map extends contractively to its uniform closure for the weighted supremum norm, by completeness. In the unweighted case compatible matrix products are preserved. Use the tensor of the two disk columns at each parameter, and compose the two analytic matrices in order, carrying the unused factors by identities and permuting their positions. The operator norms have the product bound. The tensor sharp identity follows from [Proposition 36.4.7(ii)](normal-actions-at-the-slice-threshold.md#part-mixed-disk-functions-and-analytic-lifts-amplification-and-the-scalar-mixed-estimate) and its independent identity amplifications. The corresponding products on the quotients are well-defined by the operator bounds on corrections.

Three points bear on the scope of the estimate.

- A trace norm appears only in the separating measures. The trace-one covariance in [(19.3.21)](#equation-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test-2)–[(19.3.23)](#equation-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test-4) avoids replacing the operator norm of $H$ by the Hilbert–Schmidt norm of all its matrix entries. The norm test [(19.3.20)](#equation-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test) permits a different domain and range Hilbert space. It does not assert a norm identity using just entrywise amplification of the original scalar laws.

- Choosing corrections separately at every value of $s'$ would give no analytic coefficient for the next substitution. In a stopped proof a factor depending arbitrarily on the right endpoint can spoil the cancellation by optional sampling. The norm in [(19.3.29)](#equation-weighted-elimination-for-mixed-matrix-substitutions-keeping-the-other-conjugated-columns-in) measures the required numerical columns **before** separation in the algebra with $s'$ still free. In particular the supremum in the retained variables includes the interior. Smoothing those variables as if the weight were constant would not justify [(19.3.22)](#equation-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test-3).

- The parameter sequences and the number of steps are fixed before taking errors to zero. Bounds on representatives in intermediate steps may deteriorate with the lower bound of the weight, and the proof has no assertion for an unbounded number of steps. Under $s=S_z(m,\delta)\le1$ the coordinate parameters supply examples by [Proposition 36.1.2](normal-actions-at-the-slice-threshold.md#proposition-scalar-localization-on-the-limiting-null-space) and [Proposition 36.4.4](normal-actions-at-the-slice-threshold.md#proposition-normality-for-all-disk-substitutions-from-normalized-parameters). The right side of [(19.3.19)](#equation-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate-2) still tests independent variables. A further question is whether, by adding multiples of the graph relations $s_j-p_j(x)$ before this estimate, one can attain a sharp bound from the diagonal alone at a uniform cost. This argument gives no such approximation, no exclusion of equality under failure and no unrestricted corona solution.

<a id="proposition-local-graph-cancellation-and-extension-on-transition-fibers"></a>

### Proposition 19.3.4. Local graph cancellation and extension on transition fibers (conditional)

Conditional proof using [Proposition 19.3.1](#proposition-a-sharp-mixed-calculus-with-arbitrary-analytic-dependence-on-the) and [Proposition 36.4.7](normal-actions-at-the-slice-threshold.md#proposition-mixed-disk-functions-and-analytic-lifts-of-probability-partitions). We obtain a contractive action of local holomorphic functions in **independent** disk and bidisk variables. It kills functions vanishing on the substitution graph. For exact division, an extension of the proposed inverse from individual transition fibers suffices, with no estimate on a quotient by the level equation. We isolate a two-generator consequence and a diagnostic outside the closed-bidisk gap hypothesis.

<a id="part-local-graph-cancellation-and-extension-on-setting-and-statement"></a>

#### (i) Setting and statement

Use $A=A(\mathbb D^2)$, $x=(z,w)$, and moving parents $F\in A^{1\times m}$, $\delta\le |F|\le1$ on the closed bidisk for fixed positive integer $m$ and $0<\delta<1$. Take every regular-law test of [Proposition 36.4.6(i)](normal-actions-at-the-slice-threshold.md#part-universal-analytic-lifts-of-normal-adjoints-quotient-and-all-law-action), with subsequences, free ultrafilters, and probability densities and reciprocals individually bounded against normalized torus Haar. Write $\mathcal H=\overline A^{L^2(\mu)}$, $K(E)=\ker(M_{F_E}^*)_{\mathcal U}$ on the corresponding amplified ultraproduct, where $F_E=F\otimes 1_E$. All auxiliary dimensions are finite at each index and may grow. For a uniformly bounded holomorphic matrix $G(x):I\to E$, write $T(G):K(E)\to K(I)$ for its multiplier adjoint on the singular spaces. See [Proposition 19.3.4(ii)](#part-local-graph-cancellation-and-extension-on-bounded-holomorphic-coefficients-and-the-scalar-cutoff) for the bounded holomorphic case. The action is conjugate-linear and reverses products. We suppress sequence indices except in limits.

Take $p\in A$ with $\|p\|_\infty\le1$ and $p(\mathbb D^2)\subset\mathbb D$. This includes all nonconstant parameters and constants in the open disk. Assume $T(\beta_b(p))$ is normal for every moving $b\in\mathbb D$ in every test, with $\beta_b(s)=(s-b)/(1-\bar b s)$. We make no boundary evaluation of a general $H^\infty$ function at a unimodular constant.

Let $0\le\chi\le1$ be smooth on the disk and continuously differentiable on its closure at each index, satisfying

<a id="equation-local-graph-cancellation-and-extension-on-transition-setting-and-statement"></a>

$$
y(s)|\nabla\chi(s)|\le D,\qquad
        \int_{S(J)}|\nabla\chi|\,dA\le D |J|,\quad y(s)=1-|s| .
\tag{19.3.31}
$$

 Use ordinary area and boxes of depth the normalized arc length, including the whole disk. Only $D$ is required uniform. For fixed $0\le c<d\le1$ put

<a id="equation-local-graph-cancellation-and-extension-on-transition-setting-and-statement-2"></a>

$$
V=\{\chi>c\}\subset\mathbb D,\qquad
       U=\{x:p(x)\in V\}\subset\mathbb D^2,\qquad
       P_E=\mathbf1_{[d,1]}(T_\chi^{(E)}) .
\tag{19.3.32}
$$

 Here $T_\chi^{(E)}$ is the action from [Proposition 19.3.1](#proposition-a-sharp-mixed-calculus-with-arbitrary-analytic-dependence-on-the) of the disk function $\chi(t)$ with the auxiliary identity. It is a positive contraction by [Proposition 19.3.4(ii)](#part-local-graph-cancellation-and-extension-on-bounded-holomorphic-coefficients-and-the-scalar-cutoff).

**Local action.** On $P_E K(E)$ there is an action $\mathcal T_V(H)$ for every uniformly bounded jointly holomorphic $H(t,x):I\to E$ on $V\times\mathbb D^2$, with output in $P_I K(I)$. It is conjugate-linear, reverses products, agrees with restriction of $T(G)$ for a global $G(x)$ independent of $t$, and satisfies

<a id="equation-local-graph-cancellation-and-extension-on-transition-setting-and-statement-3"></a>

$$
\begin{aligned}
    \|\mathcal T_V(H)\|&\le\limsup_n
                \sup_{t\in V_n,\ x\in\mathbb D^2}\|H_n(t,x)\|,\\
    H(p(x),x)&=0\quad(x\in U)
                         \quad\Longrightarrow\quad
                          \mathcal T_V(H)=0 .
 \end{aligned}
\tag{19.3.33}
$$

 The graph equality is required at each index. The global factors may be present with any common fixed bounds. Use zero for the supremum on an empty region. In particular, with $G,J$ global and matching sizes, suppose

<a id="equation-local-graph-cancellation-and-extension-on-transition-setting-and-statement-4"></a>

$$
G(x)=J(x)D_1(p(x),x)+F_E(x)L(p(x),x)+B(p(x),x)
                              \quad(x\in U),
\tag{19.3.34}
$$

 with jointly holomorphic factors on $V\times\mathbb D^2$ of norms at most $M,C,a$, respectively. Then

<a id="equation-local-graph-cancellation-and-extension-on-transition-setting-and-statement-5"></a>

$$
\boxed{\ \|T(G)u\|\le M\|T(J)u\|+a\|u\|,
                          \qquad u\in P_E K(E).\ }
\tag{19.3.35}
$$

 Indeed subtract the two sides as independent-variable functions in [(19.3.33)](#equation-local-graph-cancellation-and-extension-on-transition-setting-and-statement-3), then use the reversed products and $T(F_E)=0$ on $K(E)$. This gives the sharp coefficients as in [(36.3.122)](normal-actions-at-the-slice-threshold.md#equation-sharp-local-inverse-tests-and-transfer-of-hypotheses-and-sharp-comparison-3) with bounds on a different domain. Here the bounds are for independent-variable extensions. In [Proposition 19.3.4(v)](#part-local-graph-cancellation-and-extension-on-a-sufficient-condition-using-only-transition-fibers) we give a sufficient test using only selected fibers, and recover the local residual bound in a scalar normal case.

<a id="part-local-graph-cancellation-and-extension-on-bounded-holomorphic-coefficients-and-the-scalar-cutoff"></a>

#### (ii) Bounded holomorphic coefficients and the scalar cutoff

At any one regular law the space $\mathcal H$ is ordinary Hardy space on the bidisk as a set of functions, with an equivalent Hilbert norm. A bounded holomorphic matrix acts there by multiplication with norm at most its supremum operator norm. This follows from boundary multiplication, or by radial approximation using ordinary Hardy convergence and equivalence of the two norms. In particular the space has reproducing kernels $k_x^\mu$ at all open bidisk points. Their span is total, and the adjoint of a multiplier $R$ maps $k_x^\mu\otimes v$ to $k_x^\mu\otimes R(x)^*v$. Thus locally uniform convergence of uniformly bounded holomorphic matrices at a fixed test, with fixed sizes there, gives strong convergence of the adjoints. These amplified adjoints preserve singularity in the test limit by commutation with the parent entries, using the identity amplification of the same operator bound.

For a uniformly bounded holomorphic matrix $H(t,x):L_0\otimes I\to E$ on the open product $\mathbb D\times\mathbb D^2$ and a uniformly bounded disk algebra column $b(t)\in L_0$, set

<a id="equation-local-graph-cancellation-and-extension-on-transition-bounded-holomorphic-coefficients-and-the-scalar"></a>

$$
\begin{aligned}
     W(t,x)&=H(t,x)(\bar b(t)\otimes1_I),\\
     \mathcal T(W)&=T\big(H(p(x),x)(q(x)\otimes1_I)\big),
                   \qquad [q]=b(p)^\sharp ,\\
     \|\mathcal T(W)\|&\le\limsup_n\sup_{t,x}\|W_n(t,x)\| .
 \end{aligned}
\tag{19.3.36}
$$

 The sharp notation is that of [(36.4.51)](normal-actions-at-the-slice-threshold.md#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns-3) and [(36.4.58)](normal-actions-at-the-slice-threshold.md#equation-mixed-disk-functions-and-analytic-lifts-of-amplification-and-the-scalar-mixed-estimate). Use bounded representatives. The right side takes independent points in the **open** product. To prove the last line for any given singular input, replace $H$ by $H_\rho(t,x)=H(\rho t,\rho x)$. At a fixed index $H_\rho(p(x),x)$ converges locally uniformly to $H(p(x),x)$ as $\rho\uparrow1$, since $p$ is interior-valued in the open bidisk. Choose $\rho=\rho_n$ after that input at each index so the adjoints of the substituted products differ there by at most $1/n$ on its representative. At the same time take $\|b(\rho\,\cdot)-b\|_\infty\le1/n$. The independent supremum for the dilated $H$ with the original $b$ is at most the displayed supremum plus $\|H\|_\infty/n$, by comparison at $(\rho t,\rho x)$. Apply [(19.3.2)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-map-2) to the dilated sequence, including its closed-disk values. Since the undilated operator is prescribed independently of the input, this proves [(19.3.36)](#equation-local-graph-cancellation-and-extension-on-transition-bounded-holomorphic-coefficients-and-the-scalar) in operator norm. Strong convergence at a single test was used only after fixing the vector.

Changing $q$ by a zero class has zero action even on moving amplifications, by [Proposition 36.4.7(ii)](normal-actions-at-the-slice-threshold.md#part-mixed-disk-functions-and-analytic-lifts-amplification-and-the-scalar-mixed-estimate). Concatenation and [(19.3.36)](#equation-local-graph-cancellation-and-extension-on-transition-bounded-holomorphic-coefficients-and-the-scalar) give a well-defined conjugate-linear map on the uniform closure of the displayed mixed symbols, in the supremum over indices and independent points. We will also use approximations up to errors tending to zero with the index. Such errors are invisible in [(19.3.36)](#equation-local-graph-cancellation-and-extension-on-transition-bounded-holomorphic-coefficients-and-the-scalar). More precisely one can use the closure in the seminorm $\limsup_n\sup_{t,x}\|W_n(t,x)\|$, identifying sequences of distance zero. At each prescribed accuracy the analytic and disk column bounds must be fixed uniformly in $n$. Products of compatible symbols are allowed. For two mixed symbols first apply the matrix of the second on its disk column factor tensored with the identity on the first disk factor, then the first matrix. The new column is the tensor product of the two disk columns, with a harmless permutation of factors. Its sharp is represented by the tensor product of sharps by [Proposition 36.4.7(ii)](normal-actions-at-the-slice-threshold.md#part-mixed-disk-functions-and-analytic-lifts-amplification-and-the-scalar-mixed-estimate). The operator bounds multiply and the lifted action reverses products. Pass to the closure by [(19.3.36)](#equation-local-graph-cancellation-and-extension-on-transition-bounded-holomorphic-coefficients-and-the-scalar).

For a scalar disk function in this closure represented first by $a(t)^{\mathsf T}\bar b(t)$ with disk algebra columns $a,b$, the action is $\pi_c(b(p))^*\pi_c(a(p))$ in the notation of [Proposition 36.4.7](normal-actions-at-the-slice-threshold.md#proposition-mixed-disk-functions-and-analytic-lifts-of-probability-partitions). Complex conjugation of the symbol takes the Hilbert adjoint of this action by interchanging the two columns, also on the amplifications. Apply [(36.4.63)](normal-actions-at-the-slice-threshold.md#equation-mixed-disk-functions-and-analytic-lifts-of-mixed-approximation-of-the-square-roots) to the partition $\chi,1-\chi$, with radii chosen individually near one, and square the first component. This puts $\chi$ in the scalar disk closure just described. Individual continuity allows arbitrary uniform approximation at a fixed tolerance by radial restrictions. Thus $T_\chi^{(E)}=\mathcal T(\chi 1_E)$ is selfadjoint. The bound [(19.3.36)](#equation-local-graph-cancellation-and-extension-on-transition-bounded-holomorphic-coefficients-and-the-scalar) applied to $\chi-1/2$ gives $0\le T_\chi^{(E)}\le I$. Continuous real functions of $\chi$ act by the corresponding functional calculus by polynomial approximation. Scalar commutation and the reversed product rule show that every compatible mixed action intertwines these selfadjoint operators, hence their spectral projections at the source and target.

<a id="part-local-graph-cancellation-and-extension-on-local-cutoffs-and-the-graph-factor"></a>

#### (iii) Local cutoffs and the graph factor

Choose $c<c_1<c_2<d$ and a smooth $0\le\Theta\le1$ on $[0,1]$ vanishing through $c_1$ and equal to one from $c_2$ onwards. Put $\theta(t)=\Theta(\chi(t))$. Then $T_\theta^{(E)}$ is identity on $P_E K(E)$. For any bounded joint holomorphic $H$ on $V\times\mathbb D^2$ we claim

<a id="equation-local-graph-cancellation-and-extension-on-transition-local-cutoffs-and-the-graph-factor"></a>

$$
\begin{aligned}
    \theta(t)H(t,x)&\text{, extended by zero, is in the closure of (19.3.36)},\\
    H(p(x),x)=0\ (x\in U)&\quad\Longrightarrow\quad
                    \mathcal T(\theta H)=0 .
 \end{aligned}
\tag{19.3.37}
$$

 All bounds below are uniform in the matrix sizes. We give details because division by $t-p(x)$ in a global bounded norm could cost the reciprocal of a disk depth.

First smooth $\theta$ with a probability bump of radius $\lambda(1-|t|^2)$ as in [(36.4.64)](normal-actions-at-the-slice-threshold.md#equation-mixed-disk-functions-and-analytic-lifts-of-mixed-approximation-of-the-square-roots-2), obtaining $\theta_\lambda$ with uniform error $O(\lambda)$ by [(19.3.31)](#equation-local-graph-cancellation-and-extension-on-transition-setting-and-statement). Its gradient at $t$ is bounded by

$$
C_\lambda y(t)^{-2}\!
               \int_{|v-t|<2\lambda y(t)}|\nabla\chi(v)|\,dA(v).
$$

 Here the fixed cutoff enters the constants. For small enough fixed $\lambda$, the support of $\theta_\lambda$ is contained where $\chi\ge(c+c_1)/2$. This follows by the same segment gradient bound. Every point there has a fixed positive pseudohyperbolic disk inside $V$, since $|s-t|\le 2h y(t)/(1-h)$ when $|\beta_t(s)|<h$. The derivative of the zero extension of $\theta_\lambda H$ in $\bar t$ is just $(\bar\partial\theta_\lambda)H$. Everything is holomorphic in $x$. We work at fixed $\lambda$, then let $\lambda\downarrow0$.

Use the disjoint Whitney cells of [Proposition 36.4.7(iv)](normal-actions-at-the-slice-threshold.md#part-mixed-disk-functions-and-analytic-lifts-mixed-approximation-of-the-square-roots-of-a-disk-partition), of diameter small compared to $y(t)$, with centers $b_j$, $y_j=1-|b_j|$, enlargements $Q_j^*=\{|s-b_j|\le y_j/2\}$ of bounded overlap, and weights

$$
\alpha_j=y_j^{-1}\int_{Q_j^*}|\nabla\chi|\,dA .
$$

 Use $\lambda<1/16$ and cells contained in $\{|s-b_j|\le y_j/16\}$. On cell $j$ the smoothed derivative has size at most $C_\lambda\alpha_j/y_j$. The weighted packing bound follows by summing the integrals in a fixed enlargement of a testing box. Retain all cells to a sufficiently large finite depth, omitting zero weights. Use the damped peaks of [(36.4.65)](normal-actions-at-the-slice-threshold.md#equation-mixed-disk-functions-and-analytic-lifts-of-mixed-approximation-of-the-square-roots-3) for the retained positive weights. In particular

<a id="equation-local-graph-cancellation-and-extension-on-transition-local-cutoffs-and-the-graph-factor-2"></a>

$$
|e_j|\le2,\qquad \sum_j\alpha_j|e_j|^2\le C,\qquad
             |e_j|\ge c_0>0\quad\text{on cell }j .
\tag{19.3.38}
$$

 The omitted outer collar data can be solved by the ordinary Cauchy potential $W_0(t,x)$ of that part of $(\bar\partial\theta_\lambda)H$, using the kernel $1/(\pi(t-s))$. Its norm is bounded by

$$
C\|\nabla\theta_\lambda\|_{\infty,n}\|H\|_\infty
                           \sqrt{\operatorname{area}(\text{collar})}.
$$

 Integrate inside and outside a radius equal to this square root for the kernel estimate. The individual gradient is finite by the assumed closed-disk regularity and the smoothing formula. Choose the depth at each index so that $\|W_0\|_\infty\le1/n$. This choice has no effect on [(19.3.38)](#equation-local-graph-cancellation-and-extension-on-transition-local-cutoffs-and-the-graph-factor-2). We do not need any mixed representation of $W_0$.

Write $w_j(t)=\beta_{b_j}(t)$, $s_j=w_j^{-1}$. After moving cell $j$ to this coordinate, set

<a id="equation-local-graph-cancellation-and-extension-on-transition-local-cutoffs-and-the-graph-factor-3"></a>

$$
g_j(s,x)=
       \frac{(\bar\partial\theta_\lambda)(s_j(s))\,
                   H(s_j(s),x)\,\overline{s_j'(s)}}
             {\alpha_j e_j(s_j(s))^4}
\tag{19.3.39}
$$

 on the transformed cell where the derivative is nonzero, and zero elsewhere. The densities are bounded uniformly for fixed $\lambda$, are holomorphic in $x$, and have support in one fixed compact subdisk in the $s$-coordinate. Indeed $|s_j'(s)|\le C y_j$ there. Define their Cauchy potentials

$$
W_j(w,x)=\frac1\pi\int
                          \frac{g_j(s,x)}{w-s}\,dA(s).
$$

 For membership in the closure alone take $Z_j=W_j$. For the graph assertion we will instead choose $Z_j$ differing by a term independent of $w$.

Suppose now $H(p(x),x)=0$ on $U$ and put $v_j(x)=w_j(p(x))$. On the support of the density the quotient

<a id="equation-local-graph-cancellation-and-extension-on-transition-local-cutoffs-and-the-graph-factor-4"></a>

$$
\frac{g_j(s,x)}{v_j(x)-s}
\tag{19.3.40}
$$

 has bounded holomorphic values in $x$, after removal of the zero denominator. To check this, for such an $s$ there is a Euclidean disk of fixed radius $h>0$ around $s$ inside $w_j(V)$. Use the support margin proved above, invariance of pseudohyperbolic distance and the compact subdisk containing $s$. If $|v_j(x)-s|<h/2$, the matrix function $w\mapsto H(s_j(w),x)$ vanishes at $w=v_j(x)$. Write its divided difference using the integral of its derivative along the segment from $s$ to $v_j(x)$, with the sign for $v_j(x)-s$. This formula is holomorphic in $x$ and bounded by $C\|H\|_\infty/h$ by Cauchy. Multiply by the other factors of [(19.3.39)](#equation-local-graph-cancellation-and-extension-on-transition-local-cutoffs-and-the-graph-factor-3). Away from this disk division is uniformly bounded directly. On zero data use zero. This also gives measurability in $s$. In the case of an interior constant $p$, the formula still gives a bounded value at the single exceptional $s$.

In this graph case use

<a id="equation-local-graph-cancellation-and-extension-on-transition-local-cutoffs-and-the-graph-factor-5"></a>

$$
\begin{aligned}
     Z_j(w,x)&=W_j(w,x)-W_j(v_j(x),x)\\
              &=(v_j(x)-w)\frac1\pi
                   \int\frac{g_j(s,x)}
                          {(w-s)(v_j(x)-s)}\,dA(s).
 \end{aligned}
\tag{19.3.41}
$$

 The subtracted term is holomorphic in $x$ by [(19.3.40)](#equation-local-graph-cancellation-and-extension-on-transition-local-cutoffs-and-the-graph-factor-4). The sign in [(19.3.41)](#equation-local-graph-cancellation-and-extension-on-transition-local-cutoffs-and-the-graph-factor-5) follows by subtracting the two Cauchy kernels. In particular $Z_j(v_j(x),x)=0$. The integral after the displayed factor is a Cauchy potential of a uniformly bounded density. Both choices of $Z_j$ have the same $\bar\partial_w$ derivative $g_j$.

In either case the function

$$
R(t,x)=\theta_\lambda(t)H(t,x)-W_0(t,x)
               -\sum_j\alpha_j e_j(t)^4 Z_j(w_j(t),x)
$$

 is globally bounded and jointly holomorphic on $\mathbb D\times\mathbb D^2$. Boundedness follows from [(19.3.38)](#equation-local-graph-cancellation-and-extension-on-transition-local-cutoffs-and-the-graph-factor-2) and the uniform potential bounds. The derivatives cancel distributionally in $\bar t$ by [(19.3.39)](#equation-local-graph-cancellation-and-extension-on-transition-local-cutoffs-and-the-graph-factor-3) and the change of variables, because $\overline{w_j'(t)}$ cancels $\overline{s_j'(w_j(t))}$. The functions are continuous in $t$ and holomorphic in $x$, by integration of the bounded densities and the local kernel estimate. Separate holomorphy gives the assertion. In the graph case,

$$
R(p(x),x)=-W_0(p(x),x),\qquad
                   \|R(p(\cdot),\cdot)\|_\infty\le1/n ,
$$

 using the zero extension even when $x\notin U$. Its action is therefore zero.

<a id="part-local-graph-cancellation-and-extension-on-uniform-approximation-preserving-the-zero-graph"></a>

#### (iv) Uniform approximation preserving the zero graph

For the potential sum, let the factor $D_j^0(t,x)$ be $v_j(x)-w_j(t)$ in [(19.3.41)](#equation-local-graph-cancellation-and-extension-on-transition-local-cutoffs-and-the-graph-factor-5) and 1 in the general membership proof. The residual potentials as functions of $w$ are Cauchy transforms of bounded densities, uniformly in $x$. They have a common bound and modulus of continuity $Ch\log(e/h)$ at distances $0<h\le1/2$ on $[-1,1]^2$, by integration on disks of radius $2h$ and the kernel difference estimate on their complement. Use tensor Bernstein polynomials there as in [Proposition 36.4.7(iv)](normal-actions-at-the-slice-threshold.md#part-mixed-disk-functions-and-analytic-lifts-mixed-approximation-of-the-square-roots-of-a-disk-partition). At any accuracy this gives polynomials in $w,\bar w$ of bounded degree with uniformly bounded matrix coefficients $C_j(x)$ for each monomial. These coefficients are holomorphic in $x$ since they are fixed linear combinations of values. The error in the full sum is bounded by a constant times the tolerance using $\|D_j^0\|\le2$ and [(19.3.38)](#equation-local-graph-cancellation-and-extension-on-transition-local-cutoffs-and-the-graph-factor-2).

For fixed polynomial accuracy insert the factor $1-(1-|e_j|^2/4)^M$ at each term. The error is $O(1/M)$ using $\sup_{0\le u\le4}u(1-u/4)^M\le4/(M+1)$ and [(19.3.38)](#equation-local-graph-cancellation-and-extension-on-transition-local-cutoffs-and-the-graph-factor-2). Each remaining sum, up to fixed coefficients, is

$$
\sum_j
       \big(\sqrt{\alpha_j}\, e_j(t)^{4+k} w_j(t)^a
                     D_j^0(t,x) C_j(x)\big)
           \overline{\big(\sqrt{\alpha_j}\,e_j(t)^k w_j(t)^b\big)},
                         \qquad k\ge1 .
$$

 Use the first parentheses as the analytic block row in [(19.3.36)](#equation-local-graph-cancellation-and-extension-on-transition-bounded-holomorphic-coefficients-and-the-scalar). Its norm is bounded by the square root of the sum of squared block norms by Cauchy–Schwarz, so [(19.3.38)](#equation-local-graph-cancellation-and-extension-on-transition-local-cutoffs-and-the-graph-factor-2) controls it without any dimension factor. The second parentheses give a disk algebra column bounded by the same estimate. In the graph case every block of the analytic factor is exactly zero at $t=p(x)$, for every $x$. Its mixed action is zero by the definition in [(19.3.36)](#equation-local-graph-cancellation-and-extension-on-transition-bounded-holomorphic-coefficients-and-the-scalar), irrespective of the length of the disk column. Retaining this factor during the polynomial approximation avoids any need to estimate the quotient by $t-p(x)$ at the circle.

This proves [(19.3.37)](#equation-local-graph-cancellation-and-extension-on-transition-local-cutoffs-and-the-graph-factor), first at each fixed smoothing scale, then by uniform approximation as $\lambda\downarrow0$. Define

$$
\mathcal T_V(H)=
                     \mathcal T(\theta H)|_{P_E K(E)} .
$$

 The output is in $P_I K(I)$ by [Proposition 19.3.4(ii)](#part-local-graph-cancellation-and-extension-on-bounded-holomorphic-coefficients-and-the-scalar-cutoff). Two admissible cutoffs give the same action there, since each acts as identity on the indicated spectral parts, and multiplication by their product is allowed in the closure. This argument also gives the reversed product rule by using $\theta^2$ in place of $\theta$ on a product. If $H(t,x)=G(x)$ globally, its action there is $T(G)$ restricted to this subspace. Contractivity follows from [(19.3.36)](#equation-local-graph-cancellation-and-extension-on-transition-bounded-holomorphic-coefficients-and-the-scalar) and $0\le\theta\le1$. This proves [(19.3.33)](#equation-local-graph-cancellation-and-extension-on-transition-setting-and-statement-3)–[(19.3.35)](#equation-local-graph-cancellation-and-extension-on-transition-setting-and-statement-5). If $V$ is empty on a test subsequence in the ultrafilter then $P_E=0$ directly by $\|T_\chi^{(E)}\|\le c<d$. If only $U$ is empty there, [(19.3.37)](#equation-local-graph-cancellation-and-extension-on-transition-local-cutoffs-and-the-graph-factor) on the identity gives the same conclusion.

<a id="part-local-graph-cancellation-and-extension-on-a-sufficient-condition-using-only-transition-fibers"></a>

#### (v) A sufficient condition using only transition fibers

Fix $c<c_3<c_4<d$. Let $D_0(x)$ be bounded holomorphic on $U$, with a common bound, and suppose a constant $C_0$ suffices for the following extension at each index:

<a id="equation-local-graph-cancellation-and-extension-on-transition-a-sufficient-condition-using-only-transition"></a>

$$
\begin{gathered}
    c_3\le\chi(s)\le c_4\ \Longrightarrow\
         \exists D_s\in H^\infty(\mathbb D^2),\quad
           \|D_s\|_\infty\le C_0 ,\\
        D_s(x)=D_0(x)\quad\text{for all }x\text{ with }p(x)=s .
 \end{gathered}
\tag{19.3.42}
$$

 Use the same matrix sizes and operator norm as for $D_0$. Empty fibers require no data. It suffices to have this for the support of the derivative of the cutoff used below. The hypothesis concerns the prescribed datum on the exact fibers, with no control of a divided difference.

The $D_s$ may be chosen jointly Borel in $(s,x)$. At a fixed index with $p$ nonconstant use the compact metrizable ball of norm at most $C_0$ in the compact-open topology, by Montel. The graph of the admissible choices is closed relative to the transition set times this ball. Indeed if $s_k\to s$, $D_{s_k}\to Q$ locally uniformly and $p(x)=s$, one can choose $x_k\to x$ with $p(x_k)=s_k$ for all sufficiently large $k$, by applying the open mapping theorem to shrinking neighborhoods of $x$. The equalities pass to $Q(x)=D_0(x)$ by continuity in $U$. Projection of the graph restricted to any compact subfamily of the ball is relatively closed, by compactness in that factor. Successively choose the first intersecting member of finite closed covers of diameters tending to zero, retaining all previous restrictions. These choices are Borel by the projection test, and the nested compact sets produce a Borel choice by taking limits. Evaluation is jointly continuous on the function ball times the open bidisk. For an interior constant $p$, only the single corresponding fiber can be nonempty, so use a fixed choice there and zero elsewhere.

Let $0\le\omega(s)\le1$ be a smooth function of $\chi(s)$, zero through $c_3$ and one from $c_4$ onwards. The density $|\nabla\omega|$ is admissible in [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized) by [(19.3.31)](#equation-local-graph-cancellation-and-extension-on-transition-setting-and-statement). With its Jones kernel put

<a id="equation-local-graph-cancellation-and-extension-on-transition-a-sufficient-condition-using-only-transition-2"></a>

$$
\begin{aligned}
     V_0(t,x)&=\int K_\sigma(t,s)\,
                D_s(x)\bar\partial\omega(s)\,dA(s),\\
     B_0(x)&=\omega(p(x))D_0(x)-V_0(p(x),x).
 \end{aligned}
\tag{19.3.43}
$$

 Use zero extension of the first product in $B_0$ and of the integrand where the derivative vanishes. By [Lemma 19.1.3(ii)](#part-iterating-the-scalar-level-extension-by-domains-disk-integration-and-choices), [(19.1.20)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices), the two functions are bounded, $V_0$ is holomorphic in $x$, and $B_0$ is holomorphic in $x$. In detail, the $\bar\partial$ derivative of the composed integral is $D_{p(x)}(x)(\bar\partial\omega)(p(x))\,d\bar p$, which cancels the derivative of the first term by [(19.3.42)](#equation-local-graph-cancellation-and-extension-on-transition-a-sufficient-condition-using-only-transition). For a constant $p$ this follows directly in $x$. The kernel is scalar and its integrated absolute estimate times $C_0$ bounds the operator norm in any matrix size. On

$$
V'=\{\chi>c_4\}
$$

 the derivative in $\bar t$ vanishes, so $B_0(x)+V_0(t,x)$ is a bounded jointly holomorphic matrix on $V'\times\mathbb D^2$. Its value on the graph there is $D_0(x)$. The supremum norm of the extension is at most

<a id="equation-local-graph-cancellation-and-extension-on-transition-a-sufficient-condition-using-only-transition-3"></a>

$$
\|D_0\|_{H^\infty(U)}
                       +C(D,c_3,c_4)\, C_0 .
\tag{19.3.44}
$$

 The larger threshold $c_4$ still lies below $d$.

**Exact division.** Suppose $G(x)=F_E(x) D_0(x)$ on $U$ and [(19.3.42)](#equation-local-graph-cancellation-and-extension-on-transition-a-sufficient-condition-using-only-transition) holds for this $D_0$. Apply [(19.3.33)](#equation-local-graph-cancellation-and-extension-on-transition-setting-and-statement-3) with $V'$ to $G-F_E(B_0+V_0)$ to get $T(G)P_E=0$. In particular if $F D_0=1$ locally, the selected singular subspace is zero. No assertion of a norm-preserving extension in [(19.3.44)](#equation-local-graph-cancellation-and-extension-on-transition-a-sufficient-condition-using-only-transition-3) is needed. This criterion calls for less data than [(19.1.21)](#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices-2) applied to all local functions on all thick levels.

**Scalar norm recovery.** Suppose $G$ is a uniformly bounded global scalar with $T(G)$ normal in the given test, and

$$
G=F D_0+B_1\quad\text{on }U,\qquad |B_1|\le a ,
$$

 where $D_0,B_1$ are bounded holomorphic, with uniform bounds. Assume [(19.3.42)](#equation-local-graph-cancellation-and-extension-on-transition-a-sufficient-condition-using-only-transition) for $D_0$, and for every positive integer $k$ assume [(19.3.42)](#equation-local-graph-cancellation-and-extension-on-transition-a-sufficient-condition-using-only-transition) for $B_1^k$ with bound $C_k$ uniform over indices. For example these conditions hold with $C_k=C_*a^k$ if the transition fibers admit extensions of every bounded holomorphic datum on $U$ at a common multiplicative cost $C_*$. Then

<a id="equation-local-graph-cancellation-and-extension-on-transition-a-sufficient-condition-using-only-transition-4"></a>

$$
\|T(G)P_{\mathbb C}\|\le
                 \max\{a,\liminf_{k\to\infty} C_k^{1/k}\}.
\tag{19.3.45}
$$

 Indeed on $U$,

$$
G^k=B_1^k+F D_0\sum_{j=0}^{k-1}G^{k-1-j}B_1^j .
$$

 The parent coefficient has a bounded extension on the transition fibers for each fixed $k$, using [(19.3.42)](#equation-local-graph-cancellation-and-extension-on-transition-a-sufficient-condition-using-only-transition) for the factors and multiplying. No bound uniform in $k$ on that coefficient is required. Apply [(19.3.43)](#equation-local-graph-cancellation-and-extension-on-transition-a-sufficient-condition-using-only-transition-2) to the two local terms, with extension cost at most $a^k+C C_k$ for the residual, and use [(19.3.33)](#equation-local-graph-cancellation-and-extension-on-transition-setting-and-statement-3) on the graph identity. The spectral subspace of $T_\chi$ reduces $T(G)$, so normality gives $\|T(G)P_{\mathbb C}\|^k\le a^k+C C_k$. Take roots and the lower limit, always after the singular-space calculation at fixed $k$. In particular the local bound $a$ is recovered for the indicated uniform extension cost. For a general nonnormal action, bounds on powers alone would give only a spectral-radius estimate.

<a id="part-local-graph-cancellation-and-extension-on-why-an-arbitrary-parameter-is-difficult"></a>

#### (vi) Why an arbitrary parameter is difficult

For every parent, every scalar $p$ of the form $F H$ with a uniformly bounded algebra column $H$ satisfies $T(p)=0$. Whenever $p$ is a contraction, all its moving disk substitutions act by scalars. Indeed divide $h(t)-h(0)$ by $t$ at norm cost at most two for a disk algebra contraction $h$. Consequently $T_\chi$ is the scalar $\lim_{\mathcal U}\chi_n(0)$ by the scalar mixed formula of [Proposition 19.3.4(ii)](#part-local-graph-cancellation-and-extension-on-bounded-holomorphic-coefficients-and-the-scalar-cutoff) and uniform approximation. This hypothesis alone thus admits parameters that encode generators of the ideal.

For example take $m=2$ and $p=F_1$. In case $p$ is a unimodular constant the inverse is immediate, and such indices can be set aside. Take a fixed smooth radial cutoff equal to one near zero, with $\{\chi>c\}$ contained in $|t|<\delta/2$ and $c<d<1$. Then the selected projection on $K$ is the identity, while on $U$

$$
D_0=(0,1/F_2)^{\mathsf T},\qquad
                 F D_0=1,\quad |D_0|\le 2/(\sqrt3\,\delta).
$$

 An unrestricted passage from this local inverse to zero singular space would therefore yield the uniform two-generator corona theorem by [(36.4.44)](normal-actions-at-the-slice-threshold.md#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action) for the scalar $1$. Indeed if there were no uniform algebra bound, choose a sequence of unbounded individual costs. Vanishing of every singular space makes $[1]=0$, giving a bounded algebra column with residual below one and hence a uniform inverse after scalar correction, a contradiction.

More concretely, for a fixed two-generator class a sufficient condition is that for some $0<r_1<r_2<\delta/2$ and $C_*<\infty$, every parent and every $s$ with $r_1\le |s|\le r_2$ admit a bounded holomorphic extension to the bidisk of

<a id="equation-local-graph-cancellation-and-extension-on-transition-why-an-arbitrary-parameter-is-difficult"></a>

$$
1/F_2\quad\text{on }\{F_1=s\}
                       \qquad\text{of norm at most }C_* .
\tag{19.3.46}
$$

 Choose the fixed radial cutoff with all its transition in that annulus. Apply [(19.3.42)](#equation-local-graph-cancellation-and-extension-on-transition-a-sufficient-condition-using-only-transition)–[(19.3.44)](#equation-local-graph-cancellation-and-extension-on-transition-a-sufficient-condition-using-only-transition-3) and exact division above. Conversely a uniform inverse $F_1 G_1+F_2 G_2=1$ of norm at most $M$ gives the extension $G_2/(1-sG_1)$ of norm at most $2M$ for $|s|\le1/(2M)$. Thus existence of some such annulus and bound is equivalent to the uniform two-generator theorem. No existence of [(19.3.46)](#equation-local-graph-cancellation-and-extension-on-transition-why-an-arbitrary-parameter-is-difficult) under only the pointwise gap has been proved here.

<a id="part-local-graph-cancellation-and-extension-on-a-diagnostic-without-the-interior-gap"></a>

#### (vii) A diagnostic without the interior gap

The following tests the inference from mixed contractivity and normalized parameter normality alone. It violates the closed-bidisk lower bound. Use constant sequences

$$
F=(z^2,w^2)/\sqrt2,\qquad p=(z^2-w^3)/2,\qquad
    d\mu=P_{7/8}(-z\bar w)\,dm_2,\qquad u=z ,
$$

 where $P_s(\xi)=(1-s^2)/|1-s\xi|^2$ for real $0<s<1$. The law is regular and invariant under common rotation, so $u$ has norm one and is orthogonal to every term of total degree at least two. In particular $M_F^*u=0$. The row has norm one on the distinguished torus and vanishes at the origin. The parameter $p$ belongs to the bounded parent ideal, so every disk substitution acts by a scalar in every regular-law singular test as above.

Here the sharp mixed estimate can be checked without the parent gap. The disk sharp may be taken to be the conjugated constant column of values at zero, by division of the whole Hilbert column difference by $t$. For any bounded joint analytic matrix, $H(p(x),x)-H(0,x)$ factors through $p(x)$ with norm cost at most $2\|H\|_\infty$ for the coefficient by the disk Schwarz estimate. Thus the substituted action in [(19.3.36)](#equation-local-graph-cancellation-and-extension-on-transition-bounded-holomorphic-coefficients-and-the-scalar) reduces to freezing $t=0$, and the independent supremum gives the bound directly.

Take

$$
G(z,w)=
            \frac{(3/4)z+(1/2)w^2-(1/2)w}{1-w/4}.
$$

 On $z=t^3,w=t^2$, this equals $t^2\beta_{1/2}(t)$, of modulus at most one. For any $w$ take either square root $t$ and use the closer of $t^3,-t^3$ to $z$. The smaller distance is at most $\sqrt{|z^2-w^3|}$, by multiplying the two distances. Since $|\partial_z G|\le1$,

$$
\sup_{|p|<1/128}|G|\le 1+1/8=18/16 .
$$

 On the other hand $M_G^*u$ is constant by common rotation and $G(0,0)=0$. Only the linear terms $(3/4)z-(1/2)w$ contribute. Since $\int z\bar w\,d\mu=-7/8$,

$$
\|M_G^*u\|=3/4+7/16=19/16 .
$$

 Choose a fixed cutoff equal to one near zero with $V\subset\{|t|<1/128\}$. Its selected projection is identity. Thus the uncorrected norm comparison by the supremum on the **physical preimage** $U$ fails in this test, even with all disk substitutions acting by scalars. One may rescale $G$ by a fixed constant if a contraction is wanted. In [(19.3.33)](#equation-local-graph-cancellation-and-extension-on-transition-setting-and-statement-3) an independent-product bound of $18/16$ for a holomorphic extension of these graph values would be impossible. The example is consistent with [(19.3.33)](#equation-local-graph-cancellation-and-extension-on-transition-setting-and-statement-3)–[(19.3.35)](#equation-local-graph-cancellation-and-extension-on-transition-setting-and-statement-5). Its interior zero excludes it from the parent class.

One possibility is to obtain controlled fiber extensions from additional structure of a parameter or datum. The local graph calculation itself does not prove such an extension, nor unrestricted approximation or strictness.

<a id="proposition-mixed-estimates-for-conjugates-of-ordered-matrix-words"></a>

### Proposition 19.3.5. Mixed estimates for conjugates of ordered matrix words (conditional)

We extend the mixed tensor estimates of [Proposition 19.3.2](#proposition-several-independent-disk-inputs-to-the-mixed-calculus) and [(19.3.19)](#equation-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate-2) to a conjugated column formed by successive applications of disk matrices. The input to this word is a single numerical vector. The analytic coefficient has a further free matrix input of arbitrary dimension. The proof uses the two adjoint orientations of [Proposition 36.4.8](normal-actions-at-the-slice-threshold.md#proposition-two-adjoint-orientations-under-substitution-of-a-disk-column), the harmonic comparison of [Proposition 19.3.1](#proposition-a-sharp-mixed-calculus-with-arbitrary-analytic-dependence-on-the), and the weighted norm test [(19.3.20)](#equation-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test). After stopping, the induction is applied directly to the quotient on the enlarged compact space.

<a id="part-mixed-estimates-for-conjugates-of-ordered-statement"></a>

#### (i) Statement

Use the parents $F\in A^{1\times m}$, $A=A(\mathbb D^2)$, $\delta\le |F|\le1$ on the closed bidisk, with fixed $m,\delta$ and the all-regular-law tests of [Proposition 36.4.6(i)](normal-actions-at-the-slice-threshold.md#part-universal-analytic-lifts-of-normal-adjoints-quotient-and-all-law-action). Write $x=(z,w)$ and suppress the sequence index. Every disk-valued parameter $p_j(x)$ used below belongs to $A$ and satisfies the following condition. For every moving $c\in\mathbb D$, the adjoint action of $\beta_c(p_j)$ is normal in every such singular test, where $\beta_c(s)=(s-c)/(1-\bar c s)$. All subsequences and free ultrafilters are included.

As in [Proposition 19.3.2(ii)](#part-several-independent-disk-inputs-to-the-auxiliary-algebras-and-inheritance-of-the-sharp-identities) allow a moving compact metric space $P$ and a closed unital algebra $\mathcal B\subset C(P)$. Put

$$
\mathcal A_P=\overline{\mathcal B\otimes A}^{\,\|\cdot\|_\infty}
$$

 on $P\times\overline{\mathbb D}^2$, using finite sums before closure. For Hilbert coordinate spaces $I,E$ use a continuous weight $W(u)$ on $I$, $u\in P$, with fixed bounds $0<c_0\,1_I\le W\le C_0\,1_I$. For matrices $D:I\to E$ over $\mathcal A_P$ put

$$
\|D\|_W=\sup_{u,x}\|D(u,x)W(u)^{1/2}\|_{\rm op}.
$$

 Write $\mathcal Q_{P,W}(I,E)$ for bounded sequences with this norm modulo the closure of products $(F\otimes1_E)J$ with matrix coefficients $J:I\to\mathbb C^m\otimes E$ over $\mathcal A_P$ of uniformly bounded operator supremum norm. All dimensions at an individual index are positive and finite, with no bound along the sequence. The stacked operator bound on $J$ is equivalent to a bound on each of the $m$ blocks since $m$ is fixed.

For fixed $k$ take disk algebra matrix contractions $A_j(t_j):L_{j-1}\to L_j$ and a numerical unit-ball vector $v\in L_0$. Put $L=L_k$ and

$$
B(t)=A_k(t_k)\cdots A_1(t_1)v,\qquad B_p=B(p_1,\ldots,p_k).
$$

 The vector $v$, the disk matrices and the parameters may move. They are independent of $u$. Let $H(t,u,x):L\otimes I\to E$ lie in the uniform closure of finite sums of products from $\mathcal B$ and the joint polydisk algebra in $t,x$, with $M=\sup_n\|H_n\|_\infty<\infty$ in operator norm. Use any bounded algebra column representative $q(x)$ of the sharp class of $B_p$ from [(36.4.68)](normal-actions-at-the-slice-threshold.md#equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions)–[(36.4.70)](normal-actions-at-the-slice-threshold.md#equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions-3). Write $p=(p_1,\ldots,p_k)$. For

<a id="equation-mixed-estimates-for-conjugates-of-ordered-matrix-statement"></a>

$$
\begin{aligned}
       U(t,u,x)&=H(t,u,x)(\overline{B(t)}\otimes1_I),\\
       G(u,x)&=H(p(x),u,x)(q(x)\otimes1_I)
 \end{aligned}
\tag{19.3.47}
$$

 we have

<a id="equation-mixed-estimates-for-conjugates-of-ordered-matrix-statement-2"></a>

$$
\boxed{\quad \|[G]\|_{\mathcal Q_{P,W}(I,E)}
       \le a,\qquad a=\limsup_n\sup_{t,u,x}
                   \|U_n(t,u,x)W_n(u)^{1/2}\|_{\rm op}.\quad}
\tag{19.3.48}
$$

 The variables $t_1,\ldots,t_k,x$ are independent on the right, on their closed disks or bidisk. The $p_j$ may coincide after substitution. Changing $q$ by a zero class changes $G$ by a zero class in the indicated matrix quotient. Indeed the differences from parent products can be multiplied by $H(p,u,x)$ after tensoring by $1_I$, with the operator bound of a column tensored by $1_I$ equal to its Euclidean norm. This gives, for any other bounded column $\widetilde q$,

<a id="equation-mixed-estimates-for-conjugates-of-ordered-matrix-statement-3"></a>

$$
\|[H(p,u,x)((q-\widetilde q)\otimes1_I)]\|_{\mathcal Q_{P,W}}
             \le M\sqrt{C_0}\,\|[q-\widetilde q]\|_{\mathcal Q_{\dim L}} .
\tag{19.3.49}
$$

 The quotient on the right is the original Hilbert column quotient of [Proposition 36.4.6](normal-actions-at-the-slice-threshold.md#proposition-universal-analytic-lifts-of-normal-adjoints-modulo-the-parent-ideal).

For instance $B(t,s)=b(t)\otimes c(s)$ is obtained by applying $b(t)$ to 1 and then $y\mapsto y\otimes c(s)$ to the result. The latter is a disk matrix contraction for a Schur column $c$. More generally successive tensoring gives all the conjugate tensors of [Proposition 19.3.2](#proposition-several-independent-disk-inputs-to-the-mixed-calculus) after scaling for fixed bounds. The sharp of such a tensor is the tensor of the individual sharps by [Proposition 36.4.7(ii)](normal-actions-at-the-slice-threshold.md#part-mixed-disk-functions-and-analytic-lifts-amplification-and-the-scalar-mixed-estimate) and uniqueness. Taking $P$ a point and $W=1_I$ gives the unweighted operator-norm quotient estimate. For $I=\mathbb C$ this is the Hilbert column quotient because $m$ is fixed.

<a id="part-mixed-estimates-for-conjugates-of-ordered-norm-test-on-the-enlarged-algebra"></a>

#### (ii) Norm test on the enlarged algebra

Use a probability $\kappa$ on $P$, a probability $\mu$ comparable to $\kappa\times m_2$, where $m_2$ is normalized torus Haar, and a measurable positive matrix $R$ on $I$ with trace one and bounded inverse. The comparison and inverse bounds are only for the individual test. Put $V=W^{1/2}R W^{1/2}$. Use the two closures

$$
\mathcal H=\overline{\mathcal A_P}^{\,L^2(\mu)},\qquad
 \mathcal V=\overline{\mathcal A_P(I,\mathbb C)}^{\,\|\cdot\|_V},
       \qquad \|D\|_V^2=\int\operatorname{tr}(D V D^*)\,d\mu .
$$

 Use the corresponding left Hilbert amplifications, for instance $\mathcal V(E)$ consists of matrices with output in $E$. The parent acts on the left. Denote the kernels of its ultraproduct adjoints by $K_{\mathcal H},K_{\mathcal V}$ with auxiliary factors in parentheses as needed. Inner products conjugate the first entry. For an analytic matrix $D:I\to E$, multiplication $f\mapsto D f$ maps $\mathcal H\to\mathcal V(E)$ with norm at most $\|D\|_W$ by $\operatorname{tr}(D V D^*)\le\|D W^{1/2}\|^2_{\rm op}$. Write $T_D$ for the adjoint of this multiplication restricted after ultraproduct passage to $K_{\mathcal V}(E)$, with output in $K_{\mathcal H}$. Then

<a id="equation-mixed-estimates-for-conjugates-of-ordered-matrix-norm-test-on-the-enlarged-algebra"></a>

$$
\|[D]\|_{\mathcal Q_{P,W}(I,E)}
          =\sup_{\rm tests}\|T_D:K_{\mathcal V}(E)\to K_{\mathcal H}\| .
\tag{19.3.50}
$$

 Here as always the tests include all subsequences and free ultrafilters.

This is [(19.3.20)](#equation-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test) with a compact algebra in place of the extra polydisk. For clarity we check the extension. The upper bound for the operator follows from the multiplication bound and parent commutation. For the other direction take $b>0$ strictly below the quotient norm. There are increasing indices with distance greater than $b$ at individual correction budgets tending to infinity. Indeed for each finite budget take the supremum of the individual infima and allow arbitrary slack at each index. The infimum over budgets equals the quotient norm, and finite initial segments can be corrected by individual parent inverses on the closed bidisk. Separate the individual bounded-budget convex sets as in [Proposition 19.3.3(ii)](#part-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test). The resulting complex linear functional $\Lambda$ of weighted norm at most one has $\operatorname{Re}\Lambda(D)>b$, and each $\Lambda(F_i\,\cdot)$ has weighted norm $o(1)$ since $c_0$ is fixed and the correction budgets grow.

By the maximum principle in $x$, the map $J\mapsto J W^{1/2}$ is isometric into continuous matrices on $P\times\mathbb T^2$. Hahn–Banach gives representing matrix measures of variations at most $1,o(1),\ldots,o(1)$ in trace norm for these $m+1$ functionals. Smooth in $x$ as in [(19.3.22)](#equation-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test-3). The smoothed representatives of $\Lambda(F_i\,\cdot)$ are corrected by adding the product of $\bar F_i$ with the smoothed first measure minus the smoothing of that product. This costs $o(1)$ by the individual uniform continuity of $F_i$, and preserves the exact relations on test matrices because rotations in $x$ preserve $\mathcal A_P$ and commute with $W$. Choose the common kernel also to retain the pairing with $D$ within $o(1)$. The densities $D_i$, $0\le i\le m$, relative to $\kappa\times m_2$ are individually bounded for $\kappa$ the normalized sum of the original variation marginals on $P$ and a point mass.

For $d=\dim I$ and a positive null sequence $\gamma$, use

$$
\sigma=\gamma+\sum_{i=0}^m\operatorname{tr}|D_i|,\qquad
    R=\frac{(\gamma/d)1_I+\sum_i |D_i|}{\sigma},\qquad
    d\mu=\sigma\,d(\kappa\times m_2)/Z,
    \quad Z=\int\sigma\,d(\kappa\times m_2)\le1+o(1).
$$

 Here $|D_i|=(D_i^*D_i)^{1/2}$. Polar decomposition and trace Cauchy–Schwarz as in [(19.3.23)](#equation-weighted-elimination-for-mixed-matrix-substitutions-a-weighted-matrix-norm-test-4) bound the squared norms of the corresponding functionals on $\mathcal V(E)$ by $Z\int\operatorname{tr}|D_i|\,d(\kappa\times m_2)$. Hence the representing vector of the first functional has norm at most $1+o(1)$ and total squared parent adjoint norm $o(1)$ by the exact relations. Pair its image under the adjoint of multiplication by $D$ with the constant 1 in $\mathcal H$ to get [(19.3.50)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-norm-test-on-the-enlarged-algebra). No property of $P$ beyond compactness and the stated algebra structure was used.

<a id="part-mixed-estimates-for-conjugates-of-ordered-sharp-columns-in-the-enlarged-tests"></a>

#### (iii) Sharp columns in the enlarged tests

Use $C_g$ for the column of component adjoints of an algebra column $g$ on a singular space, and $D_g$ for the row of those adjoints, following [Proposition 36.4.8](normal-actions-at-the-slice-threshold.md#proposition-two-adjoint-orientations-under-substitution-of-a-disk-column). For example on the scalar base $C_g:K_{\mathcal H}\to K_{\mathcal H}(L)$ and $D_g:K_{\mathcal H}(L)\to K_{\mathcal H}$ for output space $L$. Use a star on a restricted operator for its Hilbert adjoint between singular spaces. Every matrix and label list acts before the ultraproduct.

On either $\mathcal H$ or $\mathcal V$, a zero class of a column of [Proposition 36.4.6](normal-actions-at-the-slice-threshold.md#proposition-universal-analytic-lifts-of-normal-adjoints-modulo-the-parent-ideal) acts by zero in both orientations, with any independent identity amplification. The adjoint action of an approximating product $FJ$ is bounded on each input by the Hilbert–Schmidt supremum bound of $J$ times the corresponding parent adjoint norm. Use a fixed approximation before taking the test limit. For every column satisfying [(36.4.68)](normal-actions-at-the-slice-threshold.md#equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions), the representatives of [(36.4.52)](normal-actions-at-the-slice-threshold.md#equation-universal-analytic-lifts-of-normal-adjoints-modulo-nearly-conjugate-representatives-on-the-closed) consequently give the same two sharp identities here. Pair the two representatives on singular inputs. The error is bounded by their uniform difference after conjugation times the product of input norms, since on $\mathcal V$ the weight acts on the right and the column on the left. Let the uniform difference tend to zero. Applied to every scalar $\beta_c(p_j)$ with [(36.4.45)](normal-actions-at-the-slice-threshold.md#equation-universal-analytic-lifts-of-normal-adjoints-modulo-scalar-adjoint-lifting), this proves normality on these spaces by commutation. Normality on sums for separate moving centers follows as in [Proposition 36.4.4(viii)](normal-actions-at-the-slice-threshold.md#part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation).

For $H$ of [Proposition 19.3.5(i)](#part-mixed-estimates-for-conjugates-of-ordered-statement) let $\mathcal M_H$ be the multiplier after substitution of $p$ that maps $\mathcal H(L)$ to $\mathcal V(E)$ by

$$
f\longmapsto H(p,u,x)(f\otimes1_I).
$$

 Its norm is at most $M\sqrt{C_0}$ by the trace-one bound in [Proposition 19.3.5(ii)](#part-mixed-estimates-for-conjugates-of-ordered-norm-test-on-the-enlarged-algebra). Write $\mathcal T_H$ for the restriction of the ultraproduct of its adjoints to $K_{\mathcal V}(E)$. Multiplication intertwines the parent and hence $\mathcal T_H$ takes values in $K_{\mathcal H}(L)$. By $D_q=C_{B_p}^*$ on these spaces we have

<a id="equation-mixed-estimates-for-conjugates-of-ordered-matrix-sharp-columns-in-the-enlarged-tests"></a>

$$
T_G=C_{B_p}^*\mathcal T_H .
\tag{19.3.51}
$$

Let $U_i$ be a finite moving family of contractive algebra columns in $x$ of common length such that every moving choice has [(36.4.68)](normal-actions-at-the-slice-threshold.md#equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions). For each fixed $\eta>0$ choose contractive algebra columns $q_i$ so that on all these scalar bases

<a id="equation-mixed-estimates-for-conjugates-of-ordered-matrix-sharp-columns-in-the-enlarged-tests-2"></a>

$$
\left\|\operatorname{diag}_i D_{q_i}-
                 \big(\operatorname{diag}_i C_{U_i}\big)^*\right\|
                       \le\eta,\qquad
        \|[q_{i(n)}]-[U_{i(n)}^\sharp]\|_{\mathcal Q_{\dim L}}
                       \le\eta
\tag{19.3.52}
$$

 for every moving single choice $i(n)$, using $L$ for the common output. The notation in the first inequality means the indexed actions on the singular spaces of the sums. The choices precede all the auxiliary laws and label tests. In the second inequality the sharp refers to the chosen sequence of columns, with no requirement to select representatives simultaneously attaining the quotient norm.

Here is the uniformity argument. For a single chosen sequence take a sharp representative of norm at most $1+\tau$ and divide by $1+\tau$, where $\tau<\eta$. Its limiting pairing errors are at most $\tau$ in every auxiliary test by the first paragraph. Hence the first inequality of [(36.4.71)](normal-actions-at-the-slice-threshold.md#equation-two-adjoint-orientations-under-substitution-of-a-a-simultaneous-finite-test) at tolerance $\eta$ holds on the physical spaces at all sufficiently late indices for some common parent threshold $\kappa>0$. Otherwise one can take a subsequence of violations with thresholds decreasing to zero, allowing the spaces to move, contradicting the limiting estimate. Existence of such representatives at a fixed threshold is uniform over the families by selecting a sequence of violating labels if necessary. Choose each $q_i$ separately at that common threshold. On indexed singular pairs discard the entries exceeding $\kappa$ times their own norms in either parent test. Each input has negligible total squared mass on its own bad set. The discarded pairing is negligible by Cauchy–Schwarz. Weight the remaining normalized inequalities by the products of input norms and sum. This proves the first inequality, also for single choices. The original regular laws are included, so [(36.4.44)](normal-actions-at-the-slice-threshold.md#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action) proves the second. Initial indices can be filled by zero.

Two uniformity facts will be used. A diagonal array of uniformly bounded actual operators is bounded on singular inputs by $a_0$ if this holds for every moving single choice. For a witnessing unit singular stack, discard entries with relative parent error above a threshold tending sufficiently slowly to zero that the discarded input has negligible norm. A violation on the retained stack selects a violation on one component by squared norm ratios. This is the argument of [Proposition 19.3.2(iii)](#part-several-independent-disk-inputs-to-the-removing-the-first-variable). Also, on a finite moving disjoint union of compact algebras with independent pieces, a quotient bound $a_0$ on every moving choice of one piece gives that bound on the union. In fact a violation above some $b>a_0$ gives increasing indices with distance above $b$ at correction budgets increasing to infinity. At each such index the distance is the maximum of the individual distances because the pieces are independent and finite. Select a violating piece at every such index. Its sequence contradicts the single-choice bound. This second fact requires uniform boundedness of the given coefficient sequence and the same fixed lower and upper weight bounds on all pieces.

<a id="part-mixed-estimates-for-conjugates-of-ordered-induction-and-the-synthesized-part"></a>

#### (iv) Induction and the synthesized part

Prove [(19.3.48)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-statement-2) for all the compact algebras of [Proposition 19.3.5(i)](#part-mixed-estimates-for-conjugates-of-ordered-statement) by induction on $k$. For $k=0$ use the numerical conjugate of $v$ and the multiplication bound. Suppress sequence indices and write

$$
b(t_1)=A_1(t_1)v,\qquad
      N(t')=A_k(t_k)\cdots A_2(t_2),\qquad
      t'=(t_2,\ldots,t_k),\qquad p'=(p_2,\ldots,p_k).
$$

 Use the identity for the empty product in $N$. Thus $B_p=N(p')b(p_1)$. Every frozen column $N(p')d$ for a moving numerical unit-ball input $d$ has [(36.4.68)](normal-actions-at-the-slice-threshold.md#equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions) by [Proposition 36.4.8](normal-actions-at-the-slice-threshold.md#proposition-two-adjoint-orientations-under-substitution-of-a-disk-column). If $p_1$ is constant on a set in the ultrafilter, absorb its value into $H$ and use $b(p_1)$ as the input to the shorter word on those indices. The induction hypothesis bounds the corresponding operator norm by $a$ by [(19.3.50)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-norm-test-on-the-enlarged-algebra). We can always restrict the sequence to the set in the ultrafilter without increasing the limsup. Assume henceforth $p_1$ nonconstant.

Use the conditional Poisson dilation of [Proposition 36.4.4(viii)](normal-actions-at-the-slice-threshold.md#part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation) at $p_1$ on both bases of [Proposition 19.3.5(ii)](#part-mixed-estimates-for-conjugates-of-ordered-norm-test-on-the-enlarged-algebra), with the common extra variable $t_1$. As in [Proposition 19.3.2(ii)](#part-several-independent-disk-inputs-to-the-auxiliary-algebras-and-inheritance-of-the-sharp-identities) and [Proposition 19.3.3(v)](#part-weighted-elimination-for-mixed-matrix-substitutions-dilation-and-reduction), the original spaces are individually equivalent in norm to the tensor product of $\overline{\mathcal B}^{L^2(\kappa)}$ with $H^2(\mathbb D^2)$, with the row multiplicity on $\mathcal V$. The adjoint powers of $p_1$ converge strongly to zero for the product norm by testing on interior kernels in $x$. This persists under similarity for the equivalent Hilbert norms. Projection of $t_1^j f$ onto the original space gives $p_1^j f$ by conditional expectation. This proves purity of the shifts on the dilations by density. A multiplication map from either space to the other with one of the pointwise bounds used here extends to the dilations by the same bound. Conditional expectation intertwines the two versions of multiplication. In particular the adjoint on the embedded original space agrees with the original adjoint. A symbol with an extra analytic disk argument can act on the dilation using that variable as in [(19.3.5)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-harmonic-comparison-used-on-the), by polynomial approximation. For fixed $s$ write $A^{\rm orig}_D(s)$ for the Wold symbol at $s$ of the original multiplication by $D$, allowing the rectangular source and target. For maps $D:\mathcal H\to\mathcal V(E)$ of [Proposition 19.3.5(ii)](#part-mixed-estimates-for-conjugates-of-ordered-norm-test-on-the-enlarged-algebra) the bound is $\|D\|_W$, and for left matrix multiplications on a common base it is their operator supremum bound. Symbol evaluation respects composition of compatible maps.

The two reducing parts $K_0,K_1$ of [Proposition 36.4.5(ii)](normal-actions-at-the-slice-threshold.md#part-a-diagonal-substitution-principle-for-normality-two-reducing-parts-for-the-action-of-all-original-multipliers) apply on each side. Indeed use the constraint of [Proposition 36.4.4(viii)](normal-actions-at-the-slice-threshold.md#part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation), consisting of the parent symbol and the isometric multiplier onto the orthogonal complement of the original space, scaled by $1/\sqrt2$. The singular spaces in the dilation are precisely the embedded ones by projection. All the preceding adjoint multipliers preserve the corresponding singular spaces and intertwine the indexed normal shifts, so also their spectral projections. For a packed list of centers and $0<r_0<1$ use the synthesis maps $J$ of [(36.4.28)](normal-actions-at-the-slice-threshold.md#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-2) on the indexed spectral spaces $|S|\le r_0$. For each such action $T$, writing $D_T$ for the indexed restriction there, we have

<a id="equation-mixed-estimates-for-conjugates-of-ordered-matrix-induction-and-the-synthesized-part"></a>

$$
T J_{\rm in}=J_{\rm out}D_T,\qquad
            T^*J_{\rm out}=J_{\rm in}D_T^* .
\tag{19.3.53}
$$

 This is [(36.4.75)](normal-actions-at-the-slice-threshold.md#equation-two-adjoint-orientations-under-substitution-of-a-transferring-the-four-maps-to-the) or [(19.3.26)](#equation-weighted-elimination-for-mixed-matrix-substitutions-dilation-and-reduction). The operator-coefficient proof of [(36.4.28)](normal-actions-at-the-slice-threshold.md#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-2) uses only the whole rectangular symbol and the common packed list. The second identity uses [(36.4.35)](normal-actions-at-the-slice-threshold.md#equation-normality-for-all-disk-substitutions-from-normalized-adjoint-approximation-of-synthesis) applied to a vector at the output and to its image under $D_T^*$, since the common disk row intertwines the adjoint actions. Taking closed spans proves reduction on $K_1$ and hence on $K_0$. In particular [(19.3.53)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-induction-and-the-synthesized-part) applies to $T_G,\mathcal T_H,C_{B_p}$.

On the indexed space for [(19.3.51)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-sharp-columns-in-the-enlarged-tests), split $|S|\le r_0$ into finitely many Borel pieces of diameter at most $\xi$. For a piece with representative $\lambda$ and centers $d_j'$ freeze $t_1$ at $s_j=\beta_{d_j'}^{-1}(\bar\lambda)$. The actions of $\mathcal T_H$ and $C_{B_p}$ on the piece differ from their frozen versions by at most $M\sqrt{C_0}\xi/(1-r_0)^2$ and $\xi/(1-r_0)^2$, respectively. For the first expand $H(\beta_{d_j'}^{-1}(s),p',u,x)$ in $s$. Each coefficient is bounded by $M$, and the remainder after degree $l$ divided by $s^{l+1}$ has norm at most $(l+2)M$ by division on the circle. Conversion to the multiplication bounds of [Proposition 19.3.5(iii)](#part-mixed-estimates-for-conjugates-of-ordered-sharp-columns-in-the-enlarged-tests) costs $\sqrt{C_0}$. On the spectral space the remainder costs at most $(l+2)M\sqrt{C_0}\,r_0^{l+1}$. The power errors sum with $\sum_{l\ge1}l r_0^{l-1}$, since the coefficient actions intertwine the normal diagonals. For the column action use the same estimate on the disk row $b^{\mathsf T}$ and then apply the contraction $C_{N(p')}$ in the matrix convention of [Proposition 36.4.8(i)](normal-actions-at-the-slice-threshold.md#part-two-adjoint-orientations-under-substitution-of-statement-and-conventions). The restricted stars satisfy the same approximation bounds on the pieces.

Use [(19.3.52)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-sharp-columns-in-the-enlarged-tests-2) at tolerance $\eta$ for the resulting frozen columns $N(p')b(s_j)$. Up to error $M\sqrt{C_0}(2\xi/(1-r_0)^2+\eta)$ the action on this piece is the indexed adjoint of

$$
H(s_j,p',u,x)(q_j\otimes1_I).
$$

 For every moving single choice its norm on singular inputs is at most $a+M\sqrt{C_0}\eta$ by [(19.3.52)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-sharp-columns-in-the-enlarged-tests-2), [(19.3.49)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-statement-3), the induction hypothesis and [(19.3.50)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-norm-test-on-the-enlarged-algebra). Indeed its independent supremum for the true sharp is tested with the first variable fixed at $s_j$. This bound passes to the indexed action by [Proposition 19.3.5(iii)](#part-mixed-estimates-for-conjugates-of-ordered-sharp-columns-in-the-enlarged-tests). All estimates are uniform on the orthogonal spectral pieces. Send $\eta,\xi$ to zero at fixed $r_0$. By [(19.3.53)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-induction-and-the-synthesized-part) and continuous functional calculus, $(T_G^*T_G-a^2 1)_+$ kills every synthesis image, since the corresponding positive part on the indexed spectral space vanishes. Thus the required norm bound holds on $K_1$.

<a id="part-mixed-estimates-for-conjugates-of-ordered-a-label-partition-on-the-remaining-part"></a>

#### (v) A label partition on the remaining part

Fix $0<\eta<1$. Use [(36.4.78)](normal-actions-at-the-slice-threshold.md#equation-two-adjoint-orientations-under-substitution-of-a-freezing-on-the-remaining-part) for the disk column $b$, obtaining a finite moving smooth nonnegative partition $(\chi_i)$, points $c_i\in\mathbb D$, and $d_i=b(c_i)$, with

$$
|b(s)-d_i|\le\eta\ \text{on }\operatorname{supp}\chi_i,\qquad
 \sum_i|\nabla\chi_i|\le C_\eta\frac{\mathbf1_{\mathcal E}}{1-|s|},
 \qquad \sum_i\chi_i^2=1\ \text{off }\mathcal E .
$$

 The set $\mathcal E$ is covered by uniformly packed Whitney boxes at this fixed $\eta$. Write $\ell(s)=\log(1/|s|^2)$, $dA_0=dA/\pi$ for ordinary area $dA$, and use Green's isometry $\mathcal J X=(X(0),X')$ with derivative norm for $\ell\,dA_0$ in Wold coordinates. On $K_0$ the constant component vanishes in the ultraproduct, and the derivative energy on $\mathcal E$ vanishes by [(36.4.6)](normal-actions-at-the-slice-threshold.md#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots) as used in [Proposition 36.4.4(ii)](normal-actions-at-the-slice-threshold.md#part-normality-for-all-disk-substitutions-from-the-part-with-no-detectable-interior-spectrum). The map $V_\chi$ of [Proposition 36.4.8(vii)](normal-actions-at-the-slice-threshold.md#part-two-adjoint-orientations-under-substitution-of-maps-on-the-remaining-part-and-both-orientations-of) is an isometry from $K_0$ to the corresponding remaining part with the additional label multiplicity. Its derivative coordinates are $(\chi_i X')_i$.

Use the same partition on both bases. For $U_i=N(p')d_i$ we have

<a id="equation-mixed-estimates-for-conjugates-of-ordered-matrix-a-label-partition-on-the-remaining"></a>

$$
\begin{aligned}
 V_\chi\mathcal T_H&=\mathcal T_H^{[i]} V_\chi,\\
 \left\|V_\chi C_{B_p}^*-
       \big(\operatorname{diag}_i C_{U_i}\big)^*V_\chi\right\|&\le\eta
 \end{aligned}
\tag{19.3.54}
$$

 on the corresponding $K_0$ parts. The superscript in the first line is identity amplification. To check the use of [(36.4.76)](normal-actions-at-the-slice-threshold.md#equation-two-adjoint-orientations-under-substitution-of-a-maps-on-the-remaining-part-and) and [(36.4.80)](normal-actions-at-the-slice-threshold.md#equation-two-adjoint-orientations-under-substitution-of-a-freezing-on-the-remaining-part-3) here, the diagonal shift, the constraint and the Wold construction on each side are those of [Proposition 19.3.5(iv)](#part-mixed-estimates-for-conjugates-of-ordered-induction-and-the-synthesized-part). [Proposition 36.4.8(vii)](normal-actions-at-the-slice-threshold.md#part-two-adjoint-orientations-under-substitution-of-maps-on-the-remaining-part-and-both-orientations-of) uses the maximal estimate for the harmonic discrepancy on the whole multiplier, which holds between these two bases. On packed lists the shifted peak inputs to the adjoint lie in the singular part with shift modulus one by the inverse on that part. Its image is singular with shift modulus one by normal intertwining. The low-slot loss vanishes there. Thus [(36.4.7)](normal-actions-at-the-slice-threshold.md#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots-2)–[(36.4.8)](normal-actions-at-the-slice-threshold.md#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots-3), thinning in [Proposition 36.4.4(ii)](normal-actions-at-the-slice-threshold.md#part-normality-for-all-disk-substitutions-from-the-part-with-no-detectable-interior-spectrum) and cone selection give the maximal estimate exactly as in [Proposition 36.4.8(vii)](normal-actions-at-the-slice-threshold.md#part-two-adjoint-orientations-under-substitution-of-maps-on-the-remaining-part-and-both-orientations-of), also for $\mathcal T_H$ with this right matrix weight. The two integrations of [(36.1.18)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-3)–[(36.1.19)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-4) use $\chi$ on the independent label factor and the packed derivative estimates of both inputs. The argument of [(36.4.76)](normal-actions-at-the-slice-threshold.md#equation-two-adjoint-orientations-under-substitution-of-a-maps-on-the-remaining-part-and) therefore applies unchanged. For the second line use $C_{B_p}^*=C_{b(p_1)}^*C_{N(p')}^*$. In derivative coordinates the first factor is the numerical row $b(s)^{\mathsf T}$ by [(36.4.79)](normal-actions-at-the-slice-threshold.md#equation-two-adjoint-orientations-under-substitution-of-a-freezing-on-the-remaining-part-2). Replacing it on label $i$ by $d_i^{\mathsf T}$ costs at most $\eta$ in total norm by $\sum_i\chi_i^2|b-d_i|^2\le\eta^2$. Commute the label map through $C_{N(p')}^*$ by [(36.4.76)](normal-actions-at-the-slice-threshold.md#equation-two-adjoint-orientations-under-substitution-of-a-maps-on-the-remaining-part-and), yielding the second line. This argument involves no estimate on derivatives of $N$ in operator norm.

Take $q_i$ from [(19.3.52)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-sharp-columns-in-the-enlarged-tests-2) at tolerance $\eta$ for these $U_i$. For $t\in\overline{\mathbb D}$ set

$$
G_i(t,u,x)=H(t,p'(x),u,x)(q_i(x)\otimes1_I).
$$

 For unit-ball $v_0\in K_{0,\mathcal V}(E)$, $y_0\in K_{0,\mathcal H}$, the pairing of $T_G v_0$ with $y_0$ differs from

<a id="equation-mixed-estimates-for-conjugates-of-ordered-matrix-a-label-partition-on-the-remaining-2"></a>

$$
\left\langle
            \big(\operatorname{diag}_i T_{G_i(p_1,\cdot)}\big)V_\chi v_0,
                                    V_\chi y_0\right\rangle
\tag{19.3.55}
$$

 by at most $2M\sqrt{C_0}\eta$. Indeed apply the label isometry to both arguments of [(19.3.51)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-sharp-columns-in-the-enlarged-tests), use [(19.3.54)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-a-label-partition-on-the-remaining) and then [(19.3.52)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-sharp-columns-in-the-enlarged-tests-2). The new indexed row of adjoints composed with $\mathcal T_H^{[i]}$ is exactly the adjoint of the indexed multiplication in [(19.3.55)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-a-label-partition-on-the-remaining-2).

<a id="part-mixed-estimates-for-conjugates-of-ordered-stopping-the-whole-labeled-pair"></a>

#### (vi) Stopping the whole labeled pair

Write $X=(X_i),Y=(Y_i)$ for Wold representatives of the labeled vectors in [(19.3.55)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-a-label-partition-on-the-remaining-2) of norms at most $1+o(1)$, with $o(1)$ along the test ultrafilter. Write $X_*$ for the unlabeled representative of $v_0$. In particular

<a id="equation-mixed-estimates-for-conjugates-of-ordered-matrix-stopping-the-whole-labeled-pair"></a>

$$
\int_{\mathbb D}\ell\sum_i\|X_i'-\chi_i X_*'\|^2\,dA_0
                     =o(1).
\tag{19.3.56}
$$

 By [(19.3.5)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-harmonic-comparison-used-on-the) the pairing is the ultralimit of $\langle X,\mathscr A Y\rangle$ in the Hardy spaces for the analytic symbol

$$
\mathscr A(s)=\operatorname{diag}_i
                        A^{\rm orig}_{G_i(s,\cdot)}(s),\qquad
                      \|\mathscr A\|_\infty\le M\sqrt{C_0}.
$$

 Here $s$ in the first argument of $G_i$ is an extra disk variable before evaluating the Wold symbol. Its adjoint on the embedded original space agrees with the substituted adjoint by [Proposition 19.3.5(iv)](#part-mixed-estimates-for-conjugates-of-ordered-induction-and-the-synthesized-part).

For each individual test take $\rho<1$ sufficiently near one that the radial pairing differs from the Hardy pairing by $o(1)$ for the entire labeled system, using individual radial second-norm convergence. Start planar Brownian motion at zero. Stop successively whenever $b$ changes by $\eta$ in Euclidean norm from its preceding stopped value, ending at first hit of radius $\rho$. Call the successive points $s_0=0,\ldots,s_J$ and the increments $\Delta_j$, $j<J$. By [Proposition 19.3.1(iv)](#part-a-sharp-mixed-calculus-with-arbitrary-stops-determined-only-by-the-conjugated-column) the expected remaining count at any stopping time is bounded by $2+\eta^{-2}$, using orthogonality of the increments of $b$ and allowing for the unfinished interval and terminal hit. The measure $\nu=\mathbb E\sum_{j\le J}\delta_{s_j}$ has disk Carleson box constant bounded at fixed $\eta$. Indeed the expected count above a level for the modulus of any Hardy polynomial is at most $3+\eta^{-2}$ times the probability its path maximum reaches that level, by conditioning at the first crossing. Integrate in the level and use the martingale maximal inequality, then test on normalized kernels by approximation. This also gives bounded second-norm embedding for Hilbert-valued Hardy functions.

For either $A=\mathscr A$ or the common left parent symbol $A=A^{\rm orig}_{F\otimes1_E}$ amplified over labels we have

<a id="equation-mixed-estimates-for-conjugates-of-ordered-matrix-stopping-the-whole-labeled-pair-2"></a>

$$
\mathscr D_{A,X}(s)=X(s)^*A(s)-\mathbb E_s(X^*A),\qquad
        \mathbb E\sum_{j\le J}\|\mathscr D_{A,X}(s_j)\|^2=o(1),
\tag{19.3.57}
$$

 where $\mathbb E_s$ means Poisson expectation of the boundary product. This is [(19.3.7)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-harmonic-comparison-used-on-the-3) on the whole rectangular symbol as in [(19.3.28)](#equation-weighted-elimination-for-mixed-matrix-substitutions-the-remaining-part-2). The packed proof recalled in [Proposition 19.3.5(v)](#part-mixed-estimates-for-conjugates-of-ordered-a-label-partition-on-the-remaining-part) applies with the label space included in the coefficient spaces, using a further independent packed index. In particular it needs no maximum over labels of separate discrepancy estimates.

By [(19.3.9)](#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-stops-determined-only-by-the-conjugated-2), [(19.3.55)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-a-label-partition-on-the-remaining-2) is the ultralimit of

<a id="equation-mixed-estimates-for-conjugates-of-ordered-matrix-stopping-the-whole-labeled-pair-3"></a>

$$
\mathbb E\sum_{j<J}\sum_i
             (\Delta_j X_i)^*
              A^{\rm orig}_{G_i(s_{j+1},\cdot)}(s_{j+1})
                       \Delta_j Y_i .
\tag{19.3.58}
$$

 In fact the radial integral is the expected pairing at the last stop. Its initial term vanishes since $X(0)=o(1)$. In the martingale increment sum the discarded term is the expected sum of $(\Delta_j X)^*\Delta_j\mathscr A\,Y(s_j)$. Conditionally at the left stop the first two factors give the expected increment of $X^*\mathscr A$, whose harmonic part cancels. Cauchy–Schwarz with [(19.3.57)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-stopping-the-whole-labeled-pair-2) and the stop embedding for $Y$ gives $o(1)$. Work first with bounded stop counts and then use these estimates and the total second moments of the increments to pass to the sum.

Retain the pair $(j,i)$ exactly when $|b(s_j)-d_i|\le 2\eta$, a decision at the left stop. On omitted intervals $\chi_i$ vanishes, since $b$ changes by at most $\eta$ before the right stop. Therefore

$$
\mathbb E\sum_{\rm omitted}\|\Delta_j X_i\|^2=o(1).
$$

 Indeed the stochastic integral isometry expresses the left side by the derivative energy over these predictable intervals. There the integrand for $X_i'$ equals the error in [(19.3.56)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-stopping-the-whole-labeled-pair). Summing and bounding by the full occupation integral up to circle exit costs at most [(19.3.56)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-stopping-the-whole-labeled-pair), by the Green weight with the indicated normalization. Cauchy–Schwarz and $\mathbb E\sum_{j<J,i}\|\Delta_jY_i\|^2\le1+o(1)$ now remove the omitted pairs from [(19.3.58)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-stopping-the-whole-labeled-pair-3). For every retained pair the entire path segment stays within $|b(s)-d_i|\le3\eta$.

<a id="part-mixed-estimates-for-conjugates-of-ordered-transfer-to-a-disjoint-compact-algebra"></a>

#### (vii) Transfer to a disjoint compact algebra

Use the sets

$$
P_i=\{t\in\overline{\mathbb D}: |b(t)-d_i|\le4\eta\},\qquad
       P'=\coprod_i(P_i\times P),\qquad W'(i,t,u)=W(u).
$$

 They are nonempty compact pieces by the choice of $d_i$. Take on each piece the uniform closure of sums of products of polynomials in $t$ and elements of $\mathcal B$ in $u$, allowing the pieces independently. For every matrix $D:I\to E$ in the resulting $\mathcal A_{P'}$ use the functional

<a id="equation-mixed-estimates-for-conjugates-of-ordered-matrix-transfer-to-a-disjoint-compact-algebra"></a>

$$
\Lambda(D)=\mathbb E\sum_{\rm retained}
             (\Delta_j X_i)^*
               A^{\rm orig}_{D(i,s_{j+1},\cdot)}(s_{j+1})
                        \Delta_jY_i .
\tag{19.3.59}
$$

 Its norm for the $W'$-weighted supremum is at most $1+o(1)$ by symbol evaluation in [Proposition 19.3.5(iv)](#part-mixed-estimates-for-conjugates-of-ordered-induction-and-the-synthesized-part) and the two whole-stack increment bounds. We claim

<a id="equation-mixed-estimates-for-conjugates-of-ordered-matrix-transfer-to-a-disjoint-compact-algebra-2"></a>

$$
\sup_{\|J'\|_\infty\le1}
                 |\Lambda((F\otimes1_E)J')|=o(1)
\tag{19.3.60}
$$

 for all matrices $J':I\to\mathbb C^m\otimes E$ over this algebra with operator supremum norm as indicated. No extension bound outside the individual $P_i$ is imposed.

Indeed use the common left multiplier $R_E=F\otimes1_E$ on $\mathcal V$, from multiplicity $\mathbb C^m\otimes E$ to multiplicity $E$, and write $A_R=A^{\rm orig}_{R_E}$. As in [(19.3.17)](#equation-several-independent-disk-inputs-to-the-mixed-transfer-of-the-full-constraint-2) decompose

$$
X_i(s)^*A_R(s)=L_i(s)+\mathscr D_i(s)+h_i(s)^*,
                     \qquad h_i=M_{A_R}^* X_i .
$$

 Here $L_i$ is the strictly positive frequency part of the boundary product and $\mathscr D_i$ is the corresponding component of [(19.3.57)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-stopping-the-whole-labeled-pair-2). The nonpositive frequencies give $h_i^*$ by Hardy projection. The stacked $L$ has bounded Hardy norm and the stacked $h$ has norm $o(1)$ by singularity of the labeled vector. In the first term of the expansion of $(\Delta_j X_i)^* A_R(s_{j+1})$ the last two summands of the decomposition can be discarded at total cost $o(1)$. This uses [(19.3.57)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-stopping-the-whole-labeled-pair-2), the stop embedding for $h$, the increment bound on $Y$ and the bound $\sqrt{C_0}$ for the frozen multiplication by $J'$.

The remaining summand is the value at the right stop of

$$
[L_i(s)-X_i(s_j)^*A_R(s)]
           A^{\rm orig}_{J'(i,s,\cdot)}(s)\,[Y_i(s)-Y_i(s_j)] .
$$

 This follows from composition of the two compatible symbols. Conditionally at the left stop it is analytic in the open region $|s|<1,\ |b(s)-d_i|<4\eta$, by uniform approximation on $P_i\times P$ with the bidisk variables and the pointwise symbol bound. It vanishes at the left stop. For retained pairs the path remains in the compact subset with $|s|\le\rho,\ |b(s)-d_i|\le3\eta$, so optional sampling gives zero expectation. Absolute summability follows from the stop embedding for the stacks $L,X$ and the increment bound for $Y$. This proves [(19.3.60)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-transfer-to-a-disjoint-compact-algebra-2) uniformly over $J'$.

It follows that for every bounded matrix sequence on this union

<a id="equation-mixed-estimates-for-conjugates-of-ordered-matrix-transfer-to-a-disjoint-compact-algebra-3"></a>

$$
\lim_{\mathcal U}|\Lambda(D)|
                       \le\|[D]\|_{\mathcal Q_{P',W'}(I,E)} .
\tag{19.3.61}
$$

 Subtract any uniformly budgeted correction before taking the limit and then take the infimum. This step uses the full quotient in the induction hypothesis, so a new representation of the stopped functional by measures is unnecessary.

Apply [(19.3.61)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-transfer-to-a-disjoint-compact-algebra-3) with $D(i,t,u,x)=G_i(t,u,x)$, whose pairing occurs in [(19.3.58)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-stopping-the-whole-labeled-pair-3) after the omissions. For any moving single choice of a piece, apply induction to $t'$, using the word $N(t')d_i$, the compact parameter $(t,u)\in P_i\times P$ and the coefficient $H(t,t',u,x)$ restricted to this piece. The joint algebra hypothesis is inherited by approximation. The independent supremum for this application is at most the one for the original word plus $4M\sqrt{C_0}\eta$ at each index, since on $P_i$

$$
|N(t')d_i-N(t')b(t)|\le4\eta
$$

 uniformly in $t'$. By [(19.3.52)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-sharp-columns-in-the-enlarged-tests-2) and [(19.3.49)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-statement-3) replacing a representative of the true shorter sharp by $q_i$ costs at most $M\sqrt{C_0}\eta$ in that quotient. The bound $a+5M\sqrt{C_0}\eta$ therefore passes to the entire disjoint union by [Proposition 19.3.5(iii)](#part-mixed-estimates-for-conjugates-of-ordered-sharp-columns-in-the-enlarged-tests). It bounds the limiting modulus in [(19.3.58)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-stopping-the-whole-labeled-pair-3). With [(19.3.55)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-a-label-partition-on-the-remaining-2) the original pairing has modulus at most $a+7M\sqrt{C_0}\eta$. Take $\eta\downarrow0$ after the test limit. This proves the bound on $K_0$. Together with [Proposition 19.3.5(iv)](#part-mixed-estimates-for-conjugates-of-ordered-induction-and-the-synthesized-part) and [(19.3.50)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-norm-test-on-the-enlarged-algebra) it completes the induction.

<a id="part-mixed-estimates-for-conjugates-of-ordered-consequences-and-limits"></a>

#### (viii) Consequences and limits

For a common ordered list of the independent variables, the map $U\mapsto[G]$ is linear and well defined on the indicated forms, including combinations with fixed scalar coefficients. For addition use direct sums of the matrices, scale the concatenated input into the unit ball, and absorb the reciprocal scaling in the joint coefficient. The sharp of this concatenation is given by the corresponding concatenation by [(36.4.68)](normal-actions-at-the-slice-threshold.md#equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions) and uniqueness. Apply [(19.3.48)](#equation-mixed-estimates-for-conjugates-of-ordered-matrix-statement-2) to differences to obtain independence of representations, also for sequences with uniform differences tending to zero. With $W=1_I$ one gets the contractive map on the uniform closure. Products of compatible matrices in that setting are preserved. Indeed tensor the two input vectors and the two disk matrices slot by slot. The tensor word has sharp represented by the tensor of the two sharps by the amplified identities of [Proposition 19.3.5(iii)](#part-mixed-estimates-for-conjugates-of-ordered-sharp-columns-in-the-enlarged-tests), factoring the two column actions as in [Proposition 36.4.7(ii)](normal-actions-at-the-slice-threshold.md#part-mixed-disk-functions-and-analytic-lifts-amplification-and-the-scalar-mixed-estimate). For two coefficients $H_1:L^{(1)}\otimes E\to E'$ and $H_2:L^{(2)}\otimes I\to E$, the joint coefficient of their product is $H_1(1_{L^{(1)}}\otimes H_2)$. The operator bounds multiply, and matrix products descend to the unweighted quotients by the same bound on a correction on either side.

The estimate uses one numerical input for the conjugated word. It supplies no common sharp representative of an entire matrix with simultaneous control on every input. The proof takes a fixed number of levels before the test limits. In particular it gives no assertion for words whose length grows, or for bounds available only on a graph of dependent substituted variables. The earlier sharp classes and all singular-space estimates cited here remain dependencies of this proof. Neither strictness at the endpoint nor the unrestricted approximation estimate follows.

<a id="section-variable-products-and-gluing-at-fixed-depth"></a>

## 19.4. Variable products and gluing at fixed depth

Local replacement can work for products whose factors have different windows of influence. In [Proposition 19.4.2](#proposition-variable-products-and-a-limit-of-local-replacement) the number of factors is allowed to grow under conditions on both the input scales and their contributions to the depth of the output.

<a id="proposition-products-and-compositions-without-common-level-windows"></a>

### Proposition 19.4.1. Products and compositions without common-level windows

We remove the common-level window assumption in [Theorem 30.7.7](cyclic-and-branched-covers.md#theorem-one-regular-side-at-each-blaschke-level) for a class of Blaschke products on **just one side**. In particular, the class includes

<a id="equation-products-and-compositions-without-common-level-windows"></a>

$$
B(x)=\prod_{i=1}^r U_i\!\left(V_i(x)^{n_i}\right),
                \qquad n_i\ge1,
\tag{19.4.1}
$$

 with fixed $r$, arbitrary powers and independently moving finite Blaschke products $U_i,V_i$ whose critical points have uniformly bounded packing with multiplicity. Each factor can more generally be a composition of a bounded number of arbitrary powers and such products, in any order. The opposite side $t(y)$ can be any disk algebra contraction. Under the nonconstancy condition below the scalar target one admits the full angular difference estimate. [Proposition 19.4.1(vii)](#part-products-and-compositions-without-common-level-a-family-missing-the-common-level-hypothesis) gives an example where the low evaluation levels in common fill out the whole image disk in the limit.

<a id="part-products-and-compositions-without-common-level-the-graph-theorem-and-its-converse-under-failure"></a>

#### (i) The graph theorem and its converse under failure

Use $A=A(\mathbb D^2)$, $m$ fixed, $0<\delta<1$, Euclidean norms and arbitrary $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the closed bidisk. All Blaschke products called maps here are finite and nonconstant. Write $\rho$ for pseudohyperbolic distance and $D(v,R)$ for its open disks.

Consider any family of pairs $B,t$ as above. Assume there is **no sequence** from the family and disk automorphisms $\alpha_j,\beta_j,\gamma_j$ such that

<a id="equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse"></a>

$$
\gamma_j B_j\alpha_j\longrightarrow0,\qquad
    \gamma_j t_j\beta_j\longrightarrow0
                    \quad\text{locally uniformly in the disk}.
\tag{19.4.2}
$$

 Juxtaposition in [(19.4.2)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse) denotes composition. The same $\gamma_j$ acts on both image disks. Equivalently, there are $0<\epsilon,R<1$ for which

<a id="equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse-2"></a>

$$
\rho(B(x),t(y))<\epsilon
    \quad\Longrightarrow\quad
       \max(o_B(x,R),o_t(y,R))\ge\epsilon ,
  \quad o_P(a,R)=\sup_{z\in D(a,R)}\rho(P(z),P(a)).
\tag{19.4.3}
$$

 Only open input disks are used here. For $t$ a unimodular constant the premise never holds, taking its distance to interior values to be one. For the equivalence, if [(19.4.3)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse-2) fails take $R\uparrow1,\epsilon\downarrow0$, center the arguments at the witnesses and postcompose by the disk automorphism taking $B(x)$ to zero. Conversely take the two input centers in [(19.4.2)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse) and use invariance of $\rho$.

**Assertion.** There exist $G\in A^m$ and $D\in A(\mathbb D^3)$, the latter polynomial in its last variable, with

<a id="equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse-3"></a>

$$
\boxed{\begin{aligned}
    1-FG &= D(x,y,B(x))-D(x,y,t(y)),\\
    \|G\|_\infty+\|D\|_\infty &\le K .
 \end{aligned}}
\tag{19.4.4}
$$

 The same result holds for all first maps satisfying the condition of [Proposition 19.4.1(ii)](#part-products-and-compositions-without-common-level-a-condition-allowing-replacement-of-a-map-on-part-of). The budget depends only on $m,\delta,R,\epsilon$ and the uniform constants of that condition. For [(19.4.1)](#equation-products-and-compositions-without-common-level-windows) those additional constants depend only on $r$, the number of composition steps and the packing bounds. There is no bound required on the degrees of $B,t,D$. In particular $1-FG\in(B-t)A$, and [(30.7.56)](cyclic-and-branched-covers.md#equation-uniform-graph-differences-with-one-critical-factor-consequences-and-limits) applies verbatim to this residual with target one, by the polynomial identity of [Proposition 9.6.5(i)](curves-graphs-and-singular-inner-functions.md#part-summing-all-scales-on-an-arbitrary-an-angular-decomposition-with-a-delay-on-one-side-only). There is no hypothesis on $S_z$.

For any family admitting [(19.4.2)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse), a common bound in [(19.4.4)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse-3) for all parents implies the full uniform inverse theorem for this fixed $m,\delta$. Indeed $|1-FG|\le2K\rho(B,t)$ by Schwarz–Pick, and [Theorem 30.7.7(v)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-examples-and-a-failure-diagnostic) applies also to the present $t$. More explicitly apply the estimate to $F(\alpha_j^{-1}(x),\beta_j^{-1}(y))$, compose back and take a normal limit. The error tends locally to zero. Dilating the limit column and dividing by its pairing with the fixed continuous parent gives an algebra inverse at cost $2K$. Applying this uniform result to dilated open-bidisk parents and taking normal limits gives the bounded holomorphic conclusion. The converse implication from the full theorem to [(19.4.4)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse-3) always holds with $D=0$. Thus under hypothetical failure, [(19.4.3)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse-2) is necessary and sufficient on the class in this argument.

<a id="part-products-and-compositions-without-common-level-a-condition-allowing-replacement-of-a-map-on-part-of"></a>

#### (ii) A condition allowing replacement of a map on part of the disk

Use [(30.6.1)](cyclic-and-branched-covers.md#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature)–[(30.6.2)](cyclic-and-branched-covers.md#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature-2) for a map $P$,

$$
P'=C_P O_P,\qquad
   L_P(z)=\frac{1-|P(z)|^2}{(1-|z|^2)|O_P(z)|}=|E_P(z)|^2.
$$

 Here $C_P$ is the inner derivative factor, $O_P$ is zero-free on the closed disk, and $E_P$ is the normalized model evaluation row. Thus $0<L_P\le1$, continuously equal to one on the circle, and $|E_P(z)-E_P(w)|\le2\rho(z,w)$ by Schwarz–Pick on unit projections. By [(30.6.33)](cyclic-and-branched-covers.md#equation-optimal-averaging-into-the-model-commutant-the-critical-point-condition-for-uniform), a uniform positive minimum for $L_P$ is equivalent to boundedness of $\sup_z\sum_{P'(b)=0}(1-\rho(z,b)^2)$ with multiplicities.

We ask for the following property of a family of maps $P$. There must be $l>0$, **fixed before the accuracy is chosen**. For every $0<\eta<1/4$ there must be $b>0,\ 0<r_0<1,\ D_0<\infty$ such that each $P$ admits a finite disk-algebra Schur row $U$, of arbitrary length, and a finite list $\Lambda\subset\mathbb D$ with

<a id="equation-products-and-compositions-without-common-level-windows-a-condition-allowing-replacement-of-a"></a>

$$
\sup_v\sum_{\lambda\in\Lambda}(1-\rho(v,\lambda)^2)
                         \le D_0.
\tag{19.4.5}
$$

 For every $a\in\overline{\mathbb D}$ let $W_a=\{z\in\overline{\mathbb D}:|U(z)-U(a)|<b\}$. On each $W_a$ one of the following alternatives must hold throughout its intersection with the open disk.

1. There is a single map $Q$ for this set with

   <a id="equation-products-and-compositions-without-common-level-windows-a-condition-allowing-replacement-of-a-2"></a>

   $$
   L_Q(z)\ge l,\qquad \rho(Q(z),P(z))\le\eta .
   \tag{19.4.6}
   $$

2. All $P(z)$ lie in $\bigcup_{\lambda\in\Lambda}\overline{D(\lambda,r_0)}$.

The same row and list are used at all centers $a$ for one map and accuracy. A set in the second alternative necessarily misses the circle, by continuity and the finite list. A common positive factor in the range bound on a row can always be absorbed by normalization and a change of $b$.

We will use two more restrictive versions of the second alternative. In the **disk version** there are at most $J$ centers, and for each such $W_a$ one of their disks covers all its image. In the **band version** there are $J$ numbers $0<s_j\le1$, and for each such $W_a$ one index $j$ works throughout in

<a id="equation-products-and-compositions-without-common-level-windows-a-condition-allowing-replacement-of-a-3"></a>

$$
s_j\le1-|P(z)|\le A_0s_j.
\tag{19.4.7}
$$

 The count $J$ and $A_0\ge1$ may depend on accuracy but are uniform over the family. The disk version implies the band version since depths within a fixed disk of radius $r_0$ are comparable, with constants depending only on $r_0$.

Each band admits a cover as in [(19.4.5)](#equation-products-and-compositions-without-common-level-windows-a-condition-allowing-replacement-of-a) at cost depending only on $A_0$. Indeed take $M=\lceil 1/s_j\rceil$ equally spaced points on the circle of radius $1-s_j$ (just zero when $s_j=1$). The nearest angular point has $1-\rho^2$ bounded below by a positive constant depending only on $A_0$, by the distance formula. For $v$ of depth $u$, the summands of [(19.4.5)](#equation-products-and-compositions-without-common-level-windows-a-condition-allowing-replacement-of-a) are at most $C u s_j/((u+s_j)^2+\theta^2)$, with $\theta$ circular angular distance in radians. This follows by expanding the denominator if both moduli exceed $1/2$, and by a constant bound on its reciprocal otherwise. Sum the nearest term and compare the rest with $C u\int_0^\pi ((u+s_j)^2+\theta^2)^{-1}d\theta$. Thus [(19.4.5)](#equation-products-and-compositions-without-common-level-windows-a-condition-allowing-replacement-of-a) holds uniformly, also for the union over boundedly many bands.

<a id="part-products-and-compositions-without-common-level-proof-of-the-graph-estimate-from"></a>

#### (iii) Proof of the graph estimate from [Proposition 19.4.1(ii)](#part-products-and-compositions-without-common-level-a-condition-allowing-replacement-of-a-map-on-part-of)

First recall the row form of [(30.7.41)](cyclic-and-branched-covers.md#equation-uniform-graph-differences-with-one-critical-factor-statement) used in [Theorem 30.7.7(iv)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-local-choices-and-proof-of). For **any** map $Q$ one has

<a id="equation-products-and-compositions-without-common-level-windows-proof-of-the-graph-estimate-from"></a>

$$
E_Q=F X+Y(x,y,Q(x))-Y(x,y,t(y)),\qquad
        \|X\|_{\rm HS}+\|Y\|_\infty\le C_{m,\delta}.
\tag{19.4.8}
$$

 The first norm is the supremum of the pointwise Hilbert–Schmidt norm, and $Y$ is row-valued, polynomial in the last variable. Use $p=1/2$ and the common local scalar choices of [Proposition 30.7.5](cyclic-and-branched-covers.md#proposition-uniform-graph-differences-with-one-critical-factor) multiplied by the target row, as in the proof of [(30.7.75)](cyclic-and-branched-covers.md#equation-one-regular-side-at-each-blaschke-level-local-choices-and-proof-of). The proof of [Proposition 30.7.5](cyclic-and-branched-covers.md#proposition-uniform-graph-differences-with-one-critical-factor) allows all the present $t$, including unimodular constants.

Suppose $W_a$ has [(19.4.6)](#equation-products-and-compositions-without-common-level-windows-a-condition-allowing-replacement-of-a-2). Each component of $W_a\cap\mathbb D$ is simply connected by the maximum principle for $U-U(a)$ on Jordan interiors. Thus on the whole open part of $W_a$ there is a holomorphic column $e$ such that $E_Q e=1,\ |e|\le C_l$, by conformal change of variable and the dimension-independent Euclidean disk corona theorem used in [§30.3](cyclic-and-branched-covers.md#section-uniform-matrix-inverses-on-branched-covers) and [Proposition 30.6.4](cyclic-and-branched-covers.md#proposition-optimal-averaging-into-the-model-commutant). On any relatively open set of the closed disk with closure in $W_a$, we can use $e(r x)/(E_Q(x)e(r x))$ instead, with $r<1$ sufficiently near one for this instance. The arguments then stay in the domain by compactness, and the denominator differs from one by at most $C_l\sup_x|E_Q(x)-E_Q(r x)|<1/2$. This column is continuous up to the stated boundaries, norm at most $2C_l$, and retains the exact pairing. Multiplying [(19.4.8)](#equation-products-and-compositions-without-common-level-windows-proof-of-the-graph-estimate-from) by it gives a local pair $G_0,D_0'$ for target one with $Q$ in place of $B$, bounded by $M=2 C_l C_{m,\delta}$. In particular there is no need to refine the partition separately for every $E_Q$, which could lose the uniform gradient bound.

Choose $\eta$ in [Proposition 19.4.1(ii)](#part-products-and-compositions-without-common-level-a-condition-allowing-replacement-of-a-map-on-part-of) so small that $2M\eta<1/2$. On a set satisfying [(19.4.6)](#equation-products-and-compositions-without-common-level-windows-a-condition-allowing-replacement-of-a-2) for $P=B$, put

$$
e_0=D_0'(x,y,Q(x))-D_0'(x,y,B(x)).
$$

 Its modulus is at most $2M\eta$, by Schwarz–Pick first in the open disks and then by continuity. Dividing **both** $G_0,D_0'$ by $1-e_0$ gives the desired local identity [(19.4.4)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse-3). This is why $l$ is chosen before $\eta$.

Use the finite disk partitions of [Theorem 30.7.7(iii)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-a-gluing-lemma-for-graph-equations)–[Theorem 30.7.7(iv)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-local-choices-and-proof-of), first for $U$ at oscillation below $b/2$. Each support has a relatively open neighborhood with closure in some $W_a$, using any representative $a$ in the support. There are finitely many such neighborhoods. Each first-alternative label therefore has its local identity as just proved.

For second-alternative labels use the following argument from [Theorem 30.7.7(vi)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-image-windows-with-bounded-packing), [Theorem 30.7.7(viii)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-preserving-angular-localization-under-a-one-sided-condition). Set $r_1=(r_0+\epsilon)/(1+r_0\epsilon)$. For $P=B,t$ take

<a id="equation-products-and-compositions-without-common-level-windows-proof-of-the-graph-estimate-from-2"></a>

$$
\mathcal X_P=\{z:\rho(P(z),\lambda)\le r_1
                  \text{ for some }\lambda\in\Lambda,\
                       o_P(z,R)\ge\epsilon\}.
\tag{19.4.9}
$$

 For a unimodular constant $t$ take $\mathcal X_t=\varnothing$. These sets are compact in the open disk. Even for a non-inner $t$, on approach to the circle with image in these finitely many closed disks, uniform continuity and the shrinking Euclidean diameters of $D(z,R)$ force the oscillation to tend to zero. The sets are relatively closed by recentering the oscillation on a fixed closed disk and using continuity.

The dyadic Whitney boxes meeting $\mathcal X_P$ have a uniform Carleson packing bound, by [(30.7.81)](cyclic-and-branched-covers.md#equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing-4)–[(30.7.82)](cyclic-and-branched-covers.md#equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing-5). In detail the potential $\sum_\lambda(|\phi_\lambda(P)|^2-1)$, $\phi_\lambda(v)=(v-\lambda)/(1-\bar\lambda v)$, lies between $-D_0$ and zero. Its Laplacian times the depth is Carleson by [Proposition 30.6.1(ii)](cyclic-and-branched-covers.md#part-degree-free-division-for-the-inner-a-uniform-integral-over-many-levels). On a fixed-radius enlargement of a disk in the oscillation test, the integral of the Laplacian is bounded below, since $\phi_\lambda(P)$ oscillates by at least $(1-r_1)\epsilon$ in Euclidean norm from the center for the indicated $\lambda$. Apply the derivative submean bound in centered coordinates. Disks for one such point per Whitney box have bounded overlap at comparable depths. This proves the packing. Use the bump partitions in [Theorem 30.7.7(vi)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-image-windows-with-bounded-packing) on both axes. A noncomplementary bump gives an exact bounded inverse on its support neighborhood times the whole opposite disk by freezing that coordinate. The complementary neighborhoods miss [(19.4.9)](#equation-products-and-compositions-without-common-level-windows-proof-of-the-graph-estimate-from-2).

On remaining rectangles with a second-alternative $x$-label and both complementary neighborhoods, $\rho(B,t)\ge\epsilon$ by [(19.4.3)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse-2) and the triangle inequality. Use the Schur row $A_0$ of [(30.7.87)](cyclic-and-branched-covers.md#equation-one-regular-side-at-each-blaschke-level-preserving-angular-localization-under-a-one-3) for $\Lambda,r_0$, so $|A_0(B)-A_0(t)|\ge c\epsilon$ there. This estimate extends to a unimodular value by continuity in the other argument. Refine both partitions globally for the two rows $A_0(B),A_0(t)$ at oscillation $c\epsilon/8$. A single constant unit column $u$ norming the difference at one interior point then works throughout each rectangle, with lower bound $c\epsilon/2$. Take $G=0$ and

$$
D(x,y,v)=\frac{A_0(v)u}{(A_0(B(x))-A_0(t(y)))u}.
$$

 This proves the local identities with uniform norm and continuity to the relative boundaries. Intersecting finitely many partitions with uniform costs preserves the gradient estimate by the product rule when the number of partition **systems** is bounded. Apply the difference gluing of [Theorem 30.7.7(viii)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-preserving-angular-localization-under-a-one-sided-condition) in $y$ and then $x$, and its last polynomial approximation and correction. Those arguments use only that $t$ is a disk algebra contraction. This proves [(19.4.4)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse-3).

<a id="part-products-and-compositions-without-common-level-a-sharp-evaluation-bound-for-products"></a>

#### (iv) A sharp evaluation bound for products

For maps $P_i,\ i=1,\ldots,r$, we have

<a id="equation-products-and-compositions-without-common-level-windows-a-sharp-evaluation-bound-for-products"></a>

$$
L_{\prod_i P_i}(a)
                         \ge \frac1r\prod_i L_{P_i}(a)
                      \qquad(a\in\mathbb D).
\tag{19.4.10}
$$

 The factor $1/r$ is attained for $P_i(z)=z$ at zero. By precomposition invariance it suffices to prove the bound there. We give the details since the geometric mean of a sum need not in general be bounded by the sum of geometric means.

Write $P=\prod_i P_i,\ v_i=P_i(0),\ q_i=\phi_{v_i}\circ P_i$. On the circle $|q_i'|\ge1$ by the boundary derivative formula of [Proposition 30.6.1(i)](cyclic-and-branched-covers.md#part-degree-free-division-for-the-inner-the-normalized-kernel-and-its-curvature) and the zero at zero. Hence on that circle

$$
|P'|=\sum_i|P_i'|
       =\sum_i |q_i'| X_i\le \Big(\prod_i |q_i'|\Big)\sum_i X_i,
         \qquad X_i=\frac{1-|v_i|^2}{|1+\bar v_i q_i|^2}.
$$

 We claim $\int\log(\sum_i X_i)\le\log r+\log(1-\prod_i|v_i|^2)$ with normalized Haar measure. Put $x_i=\bar v_i q_i$ and

$$
S=\frac1r\sum_i\frac{1-x_i}{1+x_i},\qquad
     H=\frac{1-S}{1+S}
       =\frac{\sum_i x_i\prod_{k\ne i}(1+x_k)}
              {\sum_i\prod_{k\ne i}(1+x_k)} .
$$

 Then $H(0)=0,\ |H|<1$ on the closed disk since $\Re S>0$, and $\Re S=(\sum_i X_i)/r$ on the circle. The denominator of the displayed fraction is zero-free there and throughout the disk, with value $r$ at zero. Its log modulus therefore has mean $\log r$. The numerator $N$ has on the circle the same modulus as the analytic function

$$
\Big(\prod_i q_i\Big)\bar N
              =\sum_i v_i \prod_{k\ne i}(q_k+v_k),
$$

 where the equality uses unimodularity there. The function on the right has value $r\prod_i v_i$ at zero. By Jensen, $\int\log|H|\ge\log|\prod_i v_i|$ when the product is nonzero. In all cases $\int|H|^2\ge\prod_i|v_i|^2$. Now

$$
\int\log \Re S
          =\int\log(1-|H|^2)\le\log(1-\int |H|^2)
          \le\log(1-\prod_i |v_i|^2),
$$

 using $\Re S=(1-|H|^2)/|1+H|^2$ and $H(0)=0$. This proves the claim.

Finally $\int\log|q_i'|=\log(1/L_{P_i}(0))$ by the zero at zero, invariance and the mean property for the zero-free derivative factor. Also $\int\log|P'|=\log((1-\prod_i|v_i|^2)/L_P(0))$. Integrating the log of the derivative inequality proves [(19.4.10)](#equation-products-and-compositions-without-common-level-windows-a-sharp-evaluation-bound-for-products). In particular $L_P\ge1/d$ for degree $d$, using the linear factors. Multiplying a map by a phase preserves $L$. We will also use

<a id="equation-products-and-compositions-without-common-level-windows-a-sharp-evaluation-bound-for-products-2"></a>

$$
L_{P\circ Q}(z)=L_P(Q(z))L_Q(z),\qquad
     L_{z^n}(z)= n^{-1}\sum_{j=0}^{n-1}|z|^{2j}\ge |z|^{2n}.
\tag{19.4.11}
$$

 For the first formula multiply the inner and zero-free factors separately in the derivative chain rule. Both products are again of the indicated type.

<a id="part-products-and-compositions-without-common-level-composition-and-powers"></a>

#### (v) Composition and powers

Combining a bounded number of Schur rows into one always means taking their direct sum divided by the square root of their number. By decreasing $b$ a common neighborhood then lies inside all the required individual neighborhoods, regardless of dimensions. Every family with $\inf L_P\ge l>0$ has the disk version of [Proposition 19.4.1(ii)](#part-products-and-compositions-without-common-level-a-condition-allowing-replacement-of-a-map-on-part-of) by taking $Q=P$ everywhere. Arbitrary powers $P=z^n$ also have the disk version. Include $P$ in the row and test $|P(a)|$ at $1/2$. With $b<1/4$ the small case has image in the radius-$3/4$ disk about zero, and the other case has $L_P\ge 1/16$ by [(19.4.11)](#equation-products-and-compositions-without-common-level-windows-a-sharp-evaluation-bound-for-products-2).

**Composition on the right by a disk-version family.** If $P$ has any of the three versions in [Proposition 19.4.1(ii)](#part-products-and-compositions-without-common-level-a-condition-allowing-replacement-of-a-map-on-part-of) and $S$ the disk version, then $P\circ S$ has the version of $P$. In particular the disk version is closed under composition. Write $l_P,l_S\le1$ for the two initial lower bounds. Choose input accuracy $\eta'<\min(\eta/3,\sqrt{l_P}/4)$, and combine the row for $S$ with the row for $P$ evaluated at $S$. If $S$ has a disk alternative, its image lies in a fixed-radius disk about a listed center $c$, so $P(S)$ lies in the corresponding disk about $P(c)$ by Schwarz–Pick. These boundedly many disks may also be included in the other two versions, by depth comparability and [(19.4.5)](#equation-products-and-compositions-without-common-level-windows-a-condition-allowing-replacement-of-a). If the outer alternative holds at the center $S(a)$ in the form of disks, bands or packed windows, the same holds for $P(S)$ on the combined neighborhood.

In the remaining case let $Q,H$ be the maps of [(19.4.6)](#equation-products-and-compositions-without-common-level-windows-a-condition-allowing-replacement-of-a-2) for $P,S$, respectively. Then $Q\circ H$ approximates $P\circ S$ to within $2\eta'$ in $\rho$ by the triangle inequality and Schwarz–Pick. On this neighborhood, $|E_Q(H)-E_Q(S)|\le2\eta'$ and $|E_Q(S)|\ge\sqrt{l_P}$. Hence $L_{Q\circ H}\ge l_P l_S/4$ by [(19.4.11)](#equation-products-and-compositions-without-common-level-windows-a-sharp-evaluation-bound-for-products-2), independently of $\eta$. This proves the assertion.

**Powers after a band-version family.** If $S$ has the band version, then so does $P=S^n$, $n\ge1$ arbitrary. Use the row for $S$ at accuracy $\eta'<\min(\eta,1/16)$ together with $P$ itself, with allowed variation of $P$ less than $1/4$. Where the band alternative holds for $S$, use

$$
(1-e^{-1})\min\{1,n(1-|S|)\}
                 \le 1-|S|^n\le\min\{1,n(1-|S|)\}.
$$

 This gives bands for $P$ with uniformly bounded ratio. Otherwise [(19.4.6)](#equation-products-and-compositions-without-common-level-windows-a-condition-allowing-replacement-of-a-2) holds for $S$ with some $H$. When $|P(a)|<1/2$ the output has depth at least $1/4$, another single band. In the other case $|P|\ge1/4$ and $\rho(P,H^n)\le\eta'$ by Schwarz–Pick, so $|H^n|\ge1/8$. Thus $L_{H^n}\ge l_S/64$ by [(19.4.11)](#equation-products-and-compositions-without-common-level-windows-a-sharp-evaluation-bound-for-products-2).

**Bounded-degree postcomposition.** At the last step one can postcompose a family satisfying the general condition of [Proposition 19.4.1(ii)](#part-products-and-compositions-without-common-level-a-condition-allowing-replacement-of-a-map-on-part-of) by any map $H$ of degree at most $d_0$. The first alternative passes to $H\circ Q$ using [(19.4.11)](#equation-products-and-compositions-without-common-level-windows-a-sharp-evaluation-bound-for-products-2) and $\inf L_H\ge c_{d_0}>0$ by [(30.6.33)](cyclic-and-branched-covers.md#equation-optimal-averaging-into-the-model-commutant-the-critical-point-condition-for-uniform). The image of a list in [(19.4.5)](#equation-products-and-compositions-without-common-level-windows-a-condition-allowing-replacement-of-a) still has packing at most $d_0 D_0$. Indeed

$$
1-\rho(H(\lambda),v)^2
          \le \sum_{H(b)=v}(1-\rho(\lambda,b)^2)
$$

 by the product formula for $\phi_v\circ H$, with multiplicities. Use Schwarz–Pick on the individual windows. This assertion includes moving disk automorphisms.

<a id="part-products-and-compositions-without-common-level-products-preserve-the-band-version"></a>

#### (vi) Products preserve the band version

Suppose $P_i$, $1\le i\le r$, satisfy the band version with lower bounds $l_i\le1$. Write $P=\prod_i P_i$. We will use

<a id="equation-products-and-compositions-without-common-level-windows-products-preserve-the-band-version"></a>

$$
l=r^{-1}\prod_i l_i>0
\tag{19.4.12}
$$

 for the output, before choosing $\eta$. Choose accuracy $\eta'=\eta/(100r)$ for each input. Use their neighborhood rows simultaneously. Denote the resulting lists of band depths collectively by $\mathcal S$, using a common upper ratio $A_0$ for all of them. There are uniformly boundedly many numbers in $\mathcal S$.

Make two further **global** additions to the row.

- For the union of these bands use the finite window cover in [Proposition 19.4.1(ii)](#part-products-and-compositions-without-common-level-a-condition-allowing-replacement-of-a-map-on-part-of) and the Schur row $A_0'$ of [(30.7.87)](cyclic-and-branched-covers.md#equation-one-regular-side-at-each-blaschke-level-preserving-angular-localization-under-a-one-3). Include $A_0'(P_i)$ for every $i$, with variation sufficiently small to ensure

  <a id="equation-products-and-compositions-without-common-level-windows-products-preserve-the-band-version-2"></a>

  $$
  \rho(P_i(z),P_i(a))\le\eta'
  \tag{19.4.13}
  $$

   on the combined neighborhood whenever $P_i(a)$ is in one of the bands. The variation required is uniform by the packing bound. The centers of band labels are in the open disk.

- Set $K_0=100r A_0/\eta$. For each $s\in\mathcal S$ with $K_0s<1/4$ include $P^{M_s}$, $M_s=\lceil1/(K_0s)\rceil$, with variation at most $1/32$. On every resulting neighborhood either

  <a id="equation-products-and-compositions-without-common-level-windows-products-preserve-the-band-version-3"></a>

  $$
  1-|P|\ge K_0s\quad\text{throughout},\qquad\text{or}\qquad
         1-|P|\le4K_0s\quad\text{throughout}.
  \tag{19.4.14}
  $$

   Indeed split according as $|P(a)|^{M_s}\le1/8$ or $>1/8$. In the first case $1-|P|<K_0s$ anywhere would give $|P|^{M_s}\ge(1-K_0s)^{1+1/(K_0s)}>5/32$, using $\log(1-u)\ge-u/(1-u)$ for $0<u<1/4$. In the second case $|P|^{M_s}>3/32$ everywhere gives $1-|P|\le\log(32/3)/M_s$. For $K_0s\ge1/4$ simply use the second option of [(19.4.14)](#equation-products-and-compositions-without-common-level-windows-products-preserve-the-band-version-3).

On a combined neighborhood, let $I$ consist of the indices with [(19.4.6)](#equation-products-and-compositions-without-common-level-windows-a-condition-allowing-replacement-of-a-2), with maps $Q_i$. Let $J$ consist of the others with bands $s_i\in\mathcal S$. If $J=\varnothing$, take $Q=\prod_i Q_i$. It has [(19.4.12)](#equation-products-and-compositions-without-common-level-windows-products-preserve-the-band-version) by [(19.4.10)](#equation-products-and-compositions-without-common-level-windows-a-sharp-evaluation-bound-for-products). Its distance from $P$ is at most $r\eta'$ by changing one factor at a time, since multiplication by a disk scalar is contractive for $\rho$.

Otherwise put $s=\max_{i\in J}s_i$. Since $1-|P|\ge s$, the second option of [(19.4.14)](#equation-products-and-compositions-without-common-level-windows-products-preserve-the-band-version-3) gives the band version of the output with band $s$ and ratio $4K_0$. In the first option put

$$
c=\prod_{i\in J}P_i(a),\qquad H=\prod_{i\in I}Q_i .
$$

 Now $1-|c|\le r A_0s\le (rA_0/K_0)(1-|P|)$, so $c\ne0$, and $I\ne\varnothing$ since otherwise $1-|P|\le r A_0s$ everywhere. By [(19.4.13)](#equation-products-and-compositions-without-common-level-windows-products-preserve-the-band-version-2) and the factorwise estimate, $\rho(P,cH)\le r\eta'$. Hence $1-|cH|\ge (1-|P|)/2$, by the distance formula or the triangle inequality in the hyperbolic metric. With $\tau=c/|c|$,

$$
\rho(cH,\tau H)=\frac{(1-|c|)|H|}{1-|c||H|^2}
       \le \frac{1-|c|}{1-|cH|}\le 2r A_0/K_0 .
$$

 Thus $Q=\tau H$ approximates $P$ within $\eta$ and satisfies the lower bound [(19.4.12)](#equation-products-and-compositions-without-common-level-windows-products-preserve-the-band-version) by [(19.4.10)](#equation-products-and-compositions-without-common-level-windows-a-sharp-evaluation-bound-for-products). The phases and maps may vary across neighborhoods. The depth list and the enlargement of the row were chosen before the neighborhood, so there is no count loss from these choices. This proves the product assertion and completes the proof for [(19.4.1)](#equation-products-and-compositions-without-common-level-windows) and the stated compositions. It also permits any fixed number of further uses of the product and power operations of [Proposition 19.4.1(v)](#part-products-and-compositions-without-common-level-composition-and-powers)–[Proposition 19.4.1(vi)](#part-products-and-compositions-without-common-level-products-preserve-the-band-version) on band-version families.

<a id="part-products-and-compositions-without-common-level-a-family-missing-the-common-level-hypothesis"></a>

#### (vii) A family missing the common-level hypothesis

Let $N\ge4$ tend to infinity. Take

<a id="equation-products-and-compositions-without-common-level-windows-a-family-missing-the-common-level"></a>

$$
B_N(x)=x\,\phi_{1-1/N}(x^{N^2}),\qquad
    t_N(y)=y\,\phi_{1-2/N}(y^{N^2}).
\tag{19.4.15}
$$

 These pairs satisfy [(19.4.3)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse-2). In particular [(19.4.4)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse-3) holds uniformly by [(19.4.1)](#equation-products-and-compositions-without-common-level-windows). Yet **no** fixed threshold and fixed window bounds in [(30.7.78)](cyclic-and-branched-covers.md#equation-one-regular-side-at-each-blaschke-level-image-windows-with-bounded-packing) apply.

For a proof of [(19.4.3)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse-2), consider either map $P_N(z)=z\phi_c(z^n)$, with $c=1-\kappa/N,\ \kappa=1,2,\ n=N^2$. If its normalized maps tend locally to zero as in [(19.4.2)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse), the evaluation lengths at the corresponding input centers $a$ tend to zero by [Theorem 30.7.7(ii)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-from-an-exact-level-to-a-full-tube). To recall the argument, $L$ is invariant at the corresponding centers under the two automorphisms, and the normalized hyperbolic derivatives tend to zero on compact sets. From $\Delta\log L=4(1-h^2)/(1-|z|^2)^2$ with $h$ the hyperbolic derivative, the circle mean bound $\log L\le0$ forces $\log L(0)\to-\infty$ by first taking a radius close to one. In particular a bounded subsequence of $N$'s cannot occur. By [(19.4.10)](#equation-products-and-compositions-without-common-level-windows-a-sharp-evaluation-bound-for-products)–[(19.4.11)](#equation-products-and-compositions-without-common-level-windows-a-sharp-evaluation-bound-for-products-2), $L_{P_N}(a)\ge |a|^{2n}/2$. Thus $|a|^n\to0$, implying $n(1-|a|)\to\infty$. Indeed boundedness of the latter would force $|a|\to1$ and a positive lower bound for $|a|^n$.

On any disk $D(a,R')$ of fixed radius $R'<1$, $|z|^n\to0$ uniformly by depth comparability. The map $P_N(z)$ is within pseudohyperbolic distance $|z|^n$ of $-cz$, by contraction under multiplication by $z$ and automorphism invariance. Thus the same centered maps for $-cz$ tend locally to zero. Its hyperbolic derivative at $a$ must tend to zero,

$$
\frac{c(1-|a|^2)}{1-c^2|a|^2}\longrightarrow0.
$$

 Consequently $1-|a|=o(1-c)$ and $1-|P_N(a)|\sim1-c=\kappa/N$. The latter follows since pseudohyperbolic proximity tending to zero implies the ratio of depths tends to one. The two center outputs in [(19.4.2)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse) would have distance tending to zero while their depths have ratio tending to $1/2$, impossible.

On the other hand $P_N\to-z$ locally uniformly. On the circle

$$
|P_N'|=1+n(1-c^2)/|1-cz^n|^2\ge c_0N
$$

 for a fixed $c_0>0$, so also $|O_{P_N}|\ge c_0N$ everywhere by the minimum principle. Hence $L_{P_N}\to0$ uniformly on compact subsets. For every fixed $0<R'<1$ and all large $N$, every level $|v|\le R'$ has preimages under both maps in $|z|\le(1+R')/2$, by Rouché's theorem. Thus the common low evaluation levels contain the whole radius-$R'$ disk for large $N$, for any prescribed positive threshold. A cover with [(19.4.5)](#equation-products-and-compositions-without-common-level-windows-a-condition-allowing-replacement-of-a) and fixed $r_0<1$ cannot do this uniformly. Indeed each window has integral of $dA/(1-|v|^2)$ at most $C_{r_0}(1-|\lambda|^2)$ by depth and diameter comparability. The total is bounded by [(19.4.5)](#equation-products-and-compositions-without-common-level-windows-a-condition-allowing-replacement-of-a) at zero, while the integral over $|v|\le R'$ tends to infinity as $R'\uparrow1$. This proves the asserted failure of the previous hypothesis.

<a id="part-products-and-compositions-without-common-level-a-limitation-of-one-sided-replacement-and-common-image-tests"></a>

#### (viii) A limitation of one-sided replacement and common image tests

We construct pairs of finite products satisfying [(19.4.3)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse-2) but **neither** side satisfies [Proposition 19.4.1(ii)](#part-products-and-compositions-without-common-level-a-condition-allowing-replacement-of-a-map-on-part-of) uniformly. Even a common finite Schur row of the image variable cannot separate the two lists of almost constant values uniformly, allowing exceptions in any uniformly packed windows. The angular graph equation [(19.4.4)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse-3) on these particular pairs still has uniform solutions, by separate choices on the input neighborhoods in [Proposition 19.4.1(ix)](#part-products-and-compositions-without-common-level-checking-nonconstancy-and-division-for-the-test).

For $j\to\infty$ form matched pairs in the image disk,

$$
u_{k,h}=(1-s)e^{2\pi ih/4^k},\qquad
    u'_{k,h}=(1-2s)e^{2\pi ih/4^k},\qquad
    s=4^{-k},\quad 1\le k\le j,\quad 0\le h<4^k.
$$

 Move both lists by a single disk automorphism $\sigma_j$ into $|v-i|<1/20$, possible by finiteness. Denote the resulting lists by $v_\ell,w_\ell$, retaining the matching. All cross distances satisfy $\rho(v_\ell,w_m)\ge1/3$, since before moving, every cross depth ratio is at least two in one direction. The total weight $\sum_{k,h}s=j$.

Two observations hold uniformly after undoing $\sigma_j$.

- Any list of windows of bounded packing [(19.4.5)](#equation-products-and-compositions-without-common-level-windows-a-condition-allowing-replacement-of-a) and fixed radius $r_0<1$ covers points of either list of total weight at most $C_{r_0}D_0$. The bound [(19.4.5)](#equation-products-and-compositions-without-common-level-windows-a-condition-allowing-replacement-of-a) is invariant under disk automorphisms. Each window of center depth $d$ meets only boundedly many levels with $s\asymp_{r_0}d$, and at most $C_{r_0}$ points per level by its angular diameter. Sum the costs $C_{r_0}d$, using [(19.4.5)](#equation-products-and-compositions-without-common-level-windows-a-condition-allowing-replacement-of-a) at zero.

- Given any finite Schur row $A_j(v)$, the matched pairs on which $|A_j(v_\ell)-A_j(w_\ell)|\ge b_0>0$ have total weight at most $C/b_0^2$. Indeed $Z=A_j\circ\sigma_j$ satisfies $\int(1-|z|)|Z'|^2dA\le C$ by the bounded subharmonic estimate on $|Z|^2$. Each segment from $u$ to $u'$ with the indicated variation has derivative norm at least $b_0/s$ somewhere. A disk of radius $s/8$ there costs at least $c b_0^2s$ by submean. These disks have bounded overlap by angular spacing and comparable depths. This proves the assertion even with no dimension bound.

Thus throwing out covered points on both sides and then trying one common image row cannot give a fixed positive separation. This conclusion also holds if the points are perturbed by $o(1)$ in $\rho$, by slightly enlarging the windows and applying Schwarz–Pick to unit projections.

**Realization by finite products.** For each sign $\tau=1,-1$ use respectively the list $p_\ell=v_\ell,w_\ell$. We construct $P=P_{j,\tau}$ taking values near $p_\ell$ on disks of radii $R_j\uparrow1$. Choose any distinct circle points $\zeta_\ell$, put $a_\ell=r\zeta_\ell$ and

<a id="equation-products-and-compositions-without-common-level-windows-a-limitation-of-one-sided-replacement"></a>

$$
H_\ell(z)=\mu_\ell\phi_{c_\ell}\big(\phi_{a_\ell}(z)^n\big),
      \qquad P=\tau\prod_\ell H_\ell .
\tag{19.4.16}
$$

 Choose $n$ so large that $R_j^n<1/(2j)$. For $u=(-\zeta_\ell)^n$, take $|\mu_\ell|=1$ and $c_\ell\in\mathbb D$ satisfying

$$
\mu_\ell\phi_{c_\ell}(u)=1,\qquad -\tau\mu_\ell c_\ell=p_\ell .
$$

 In fact put $c_\ell=u s'$, $|s'|=|p_\ell|$. The function $-s'(1-\bar s')/(1-s')$ winds once around the corresponding circle as $s'$ does, so it attains $\bar\tau p_\ell$. These choices are independent of $r$.

For fixed $j,n$ let $r\uparrow1$. Each $H_\ell\to1$ uniformly off any neighborhood of $\zeta_\ell$ in the closed disk. On $D(a_\ell,R_j)$ one has $\rho(H_\ell,\bar\tau p_\ell)<1/(2j)$ and the other factors tend uniformly to one. For sufficiently large $r$ this gives

<a id="equation-products-and-compositions-without-common-level-windows-a-limitation-of-one-sided-replacement-2"></a>

$$
\rho(P(z),p_\ell)<1/j
                               \quad(z\in D(a_\ell,R_j)).
\tag{19.4.17}
$$

 All limiting choices of $r$ here and below are made separately for each finite instance.

No family with these disks and either of the indicated lists can satisfy [Proposition 19.4.1(ii)](#part-products-and-compositions-without-common-level-a-condition-allowing-replacement-of-a-map-on-part-of). Suppose otherwise, with lower bound $l$. By the circle mean argument in [Proposition 19.4.1(vii)](#part-products-and-compositions-without-common-level-a-family-missing-the-common-level-hypothesis), there are fixed $R_*<1,\ b_*>0$ such that $L_Q(z)\ge l$ implies $o_Q(z,R_*)\ge b_*$ for every map $Q$. Take $\eta<b_*/10$ in [Proposition 19.4.1(ii)](#part-products-and-compositions-without-common-level-a-condition-allowing-replacement-of-a-map-on-part-of). For the row $U$ there, each of the disks in [(19.4.17)](#equation-products-and-compositions-without-common-level-windows-a-limitation-of-one-sided-replacement-2) contains a disk $D(z,R_*)$ on which $|U-U(z)|<b$ for all sufficiently large $j$. Here is a uniform justification. Center $D(a_\ell,R_j)$ at zero, writing $Z$ for the recentered row. The energy integral $\int(1-|v|)|Z'|^2dA$ is bounded absolutely. For $R''=(1+R_*)/2$ the set of centers $z'$ with variation at least $b$ from $Z(z')$ on $D(z',R_*)$ has $\int dA(z')/(1-|z'|)\le C_{R_*}/b^2$. Indeed such variation costs at least $c_{R_*} b^2$ in $\int_{D(z',R'')}|Z'|^2dA$ by conformal invariance, a segment and submean in centered coordinates. Integrate the latter in $dA(z')/(1-|z'|)$ and use Fubini, since for fixed $v$ the integral of that weight over $D(v,R'')$ is $O_{R_*}(1-|v|)$. The admissible centers with $D(z',R_*)\subset D(0,R_j)$ contain concentric disks of radii tending to one, with divergent integral of this weight. This proves the assertion.

At such a center $z$, [(19.4.6)](#equation-products-and-compositions-without-common-level-windows-a-condition-allowing-replacement-of-a-2) on $W_z$ would give $o_Q(z,R_*)\le2\eta+2/j<b_*$. Therefore $P(z)$ belongs to the packed windows for every $\ell$. By [(19.4.17)](#equation-products-and-compositions-without-common-level-windows-a-limitation-of-one-sided-replacement-2) the whole list of $p_\ell$'s lies in those windows with a slightly larger fixed radius, contradicting the first observation. This proves the announced obstruction to [Proposition 19.4.1(ii)](#part-products-and-compositions-without-common-level-a-condition-allowing-replacement-of-a-map-on-part-of) even along subsequences.

<a id="part-products-and-compositions-without-common-level-checking-nonconstancy-and-division-for-the-test"></a>

#### (ix) Checking nonconstancy and division for the test

We now take $r$ in [(19.4.16)](#equation-products-and-compositions-without-common-level-windows-a-limitation-of-one-sided-replacement) still closer to one so that

<a id="equation-products-and-compositions-without-common-level-windows-checking-nonconstancy-and-division-for-the"></a>

$$
L_P(z)<10^{-6}
      \quad\Longrightarrow\quad
      |P(z)-\tau|<1/8
       \quad\text{or}\quad
      \rho(P(z),p_\ell)<1/100
            \text{ near the corresponding }\zeta_\ell .
\tag{19.4.18}
$$

 The second alternative here can be confined to arbitrarily small prescribed disjoint neighborhoods of the finitely many $\zeta_\ell$.

To verify it, along any sequence $r\uparrow1$ with $|P(z)-\tau|\ge1/8$, pass to a subsequence with $z\to\zeta_\ell$ by uniform convergence off the chosen points. In fact $|z-\zeta_\ell|\le C_j(1-r)$, since otherwise a further subsequence has $\phi_{r\zeta_\ell}(z)\to-\zeta_\ell$ by the explicit fraction and $P(z)\to\tau$. At such points

<a id="equation-products-and-compositions-without-common-level-windows-checking-nonconstancy-and-division-for-the-2"></a>

$$
\log\frac{|O_P(z)|}{|O_{H_\ell}(z)|}
        =\int \log\left(1+\sum_{k\ne\ell}
                   \frac{|H_k'(\xi)|}{|H_\ell'(\xi)|}\right)dP_z(\xi)
                 \longrightarrow0,
\tag{19.4.19}
$$

 where $P_z$ denotes Poisson probability. The identity follows by harmonic extension of the boundary log ratio. For this fixed instance, $|H_k'(\xi)|\asymp_j(1-r^2)/|1-r\bar\zeta_k\xi|^2$ by the chain rule on the circle, since the postcomposing automorphisms are fixed. In a small fixed arc about $\zeta_\ell$, the logarithm is bounded by $C_j|1-r\bar\zeta_\ell\xi|^2$, whose integral tends to zero. On the rest it is $O_j(1+\log(1/(1-r)))$ and the Poisson mass is $O_j(1-r)$. This proves [(19.4.19)](#equation-products-and-compositions-without-common-level-windows-checking-nonconstancy-and-division-for-the-2).

Consequently $L_P(z)\ge L_{H_\ell}(z)/2$ for such points and $r$ sufficiently large, since $1-|P|^2\ge1-|H_\ell|^2$. But

$$
L_{H_\ell}(z)\ge |\phi_{a_\ell}(z)|^{2n}
                          =\rho(H_\ell(z),\bar\tau p_\ell)^2
$$

 by [(19.4.11)](#equation-products-and-compositions-without-common-level-windows-a-sharp-evaluation-bound-for-products-2) and automorphism invariance. If $L_P(z)<10^{-6}$, then $H_\ell(z)$ is within distance $0.002$ of $\bar\tau p_\ell$. For fixed $j$ this confines it to a compact subdisk. The other factors converge to one, proving [(19.4.18)](#equation-products-and-compositions-without-common-level-windows-checking-nonconstancy-and-division-for-the) by the subsequence argument. Decreasing $1-r$ as needed preserves [(19.4.17)](#equation-products-and-compositions-without-common-level-windows-a-limitation-of-one-sided-replacement-2).

Take $B=P_{j,1}$, $t=P_{j,-1}$. At any pair of low evaluation points in [(19.4.18)](#equation-products-and-compositions-without-common-level-windows-checking-nonconstancy-and-division-for-the), the two images have distance at least $1/4$. For two listed neighborhoods this follows from the cross separation $1/3$ and the triangle inequality. If either image lies in its base disk $|P-\tau|<1/8$, the Euclidean difference exceeds one by the placement near $i$ of all listed values and the opposite base signs. This separation excludes [(19.4.2)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse) by the evaluation length argument of [Proposition 19.4.1(vii)](#part-products-and-compositions-without-common-level-a-family-missing-the-common-level-hypothesis) and hence proves [(19.4.3)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse-2).

For completeness the equation [(19.4.4)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse-3) can be solved here using different image tests on different input neighborhoods. On the first axis choose the Schur row of entries

$$
J_\ell(z)=\frac{d}{2(1-(1-d)\bar\zeta_\ell z)}
$$

 with $d>0$ sufficiently small for this finite list. Its norm is at most one since the summands have modulus at most $1/2$, and off fixed disjoint neighborhoods of their respective points their sum of squares tends uniformly to zero as $d\downarrow0$. Near each $\zeta_\ell$ one has $|J_\ell|>0.4$ and all other entries of modulus below $0.05$, by first choosing $d$ and then shrinking the neighborhoods. Choose $r$ in [(19.4.18)](#equation-products-and-compositions-without-common-level-windows-checking-nonconstancy-and-division-for-the) last to use these neighborhoods.

Partition in the first axis for $E_B,B,J$ and in the second for $E_t,t$, all at oscillation $10^{-5}$ on neighborhoods as in [Theorem 30.7.7(iv)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-local-choices-and-proof-of). For either evaluation row with norm at a representative at least $1/2000$, a constant column norming it there gives a local difference from [(19.4.8)](#equation-products-and-compositions-without-common-level-windows-proof-of-the-graph-estimate-from) by division, interchanging axes and sign if necessary. On remaining rectangles both lengths squared are below $10^{-6}$. If the first image is in the base disk at the representative, it remains in that alternative by oscillation of $B$ and the gap between alternatives. Then $D(v)=v/(B-t)$, $G=0$ works there. Otherwise the first image stays near a single $v_\ell$, by oscillation of $B$ and $J$. Use

$$
G=0,\qquad
       D(v)=\frac{\phi_{v_\ell}(v)}
                  {\phi_{v_\ell}(B)-\phi_{v_\ell}(t)} .
$$

 The denominator has modulus at least $(1-1/100)/4$ by invariance of $\rho$ and the bound on $\phi_{v_\ell}(B)$. Apply the same two gluings and polynomial correction as in [Proposition 19.4.1(iii)](#part-products-and-compositions-without-common-level-proof-of-the-graph-estimate-from). The number of separately chosen tests here may grow, while the partition costs and all norm estimates stay bounded.

**Scope.** No proof of [(19.4.4)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse-3) under [(19.4.3)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse-2) alone for arbitrary maps follows. [Proposition 19.4.1(viii)](#part-products-and-compositions-without-common-level-a-limitation-of-one-sided-replacement-and-common-image-tests)–[Proposition 19.4.1(ix)](#part-products-and-compositions-without-common-level-checking-nonconstancy-and-division-for-the-test) rule out deducing the one-sided hypothesis of [Proposition 19.4.1(ii)](#part-products-and-compositions-without-common-level-a-condition-allowing-replacement-of-a-map-on-part-of) or a uniformly separating common image row from [(19.4.3)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse-2). They do not disprove the graph assertion. The first missing step in general is to obtain uniformly controlled local choices even when the small-evaluation regions of both maps have many image scales and cannot be covered by the stated windows. One can ask whether near-constant image neighborhoods on separated pieces of each input can always be distinguished at bounded disk partition cost, as the particular $J$ does here. Even that extension would leave [(19.4.2)](#equation-products-and-compositions-without-common-level-windows-the-graph-theorem-and-its-converse), which includes the full inverse problem.

<a id="proposition-variable-products-and-a-limit-of-local-replacement"></a>

### Proposition 19.4.2. Variable products and a limit of local replacement

We allow an unbounded number of factors in [(19.4.1)](#equation-products-and-compositions-without-common-level-windows) under two conditions on their input scales and contributions to the output depth. Both conditions need only be checked where the output has modulus at least $1/2$. The image windows may now depend on the input label. [Proposition 19.4.2(vi)](#part-variable-products-and-a-limit-of-many-unrelated-values-along-one-radius) gives examples escaping the common list in [Proposition 19.4.1(ii)](#part-products-and-compositions-without-common-level-a-condition-allowing-replacement-of-a-map-on-part-of) on both sides.

There is also an obstruction. Even if one side is uniformly nonconstant in the hyperbolic metric **everywhere**, a decomposition by regular replacements and packed images at bounded partition cost forces bounded critical-point packing on that side. We construct products with this nonconstancy and unbounded critical-point packing, using just one new postcomposed power at a time. This rules out a general partition proof of the stated type. It leaves the graph assertion open.

<a id="part-variable-products-and-a-limit-of-uniform-graph-estimate"></a>

#### (i) Uniform graph estimate

Use $\rho$ for pseudohyperbolic distance, $D(a,r)$ for its open disks, $\phi_a(z)=(z-a)/(1-\bar a z)$ and

$$
o_P(a,R)=\sup_{z\in D(a,R)}\rho(P(z),P(a)).
$$

 A map in the following product means a nonconstant finite Blaschke product. Use the continuous functions of [(30.6.1)](cyclic-and-branched-covers.md#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature)–[(30.6.2)](cyclic-and-branched-covers.md#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature-2)

$$
P'=C_P O_P,\qquad L_P=|E_P|^2
    =\frac{1-|P|^2}{(1-|z|^2)|O_P|},\qquad
  h_P=\frac{(1-|z|^2)|P'|}{1-|P|^2},
$$

 where $C_P$ is inner, $O_P$ is zero-free on the closed disk and $E_P$ is the normalized model evaluation row. In particular $0<L_P\le1$, with value one on the circle, and $\Delta L_P\ge4L_P(1-h_P^2)/(1-|z|^2)^2$.

Fix $0<l\le1$, finite constants $D,H\ge0$, and take

<a id="equation-variable-products-and-a-limit-of-local-uniform-graph-estimate"></a>

$$
B=\tau\prod_{i=1}^r P_i,\qquad
 P_i=U_i\circ p_i,\qquad p_i=V_i^{n_i},\qquad |\tau|=1,\quad
 n_i\ge1,\quad \inf L_{U_i},\inf L_{V_i}\ge l .
\tag{19.4.20}
$$

 Here $r$ is any positive integer, $n_i$ are integers and $U_i,V_i$ are maps. Set

$$
I(z)=\{i:n_i=1\text{ or } |p_i(z)|>1/4\},\qquad
 w_i(z)=\frac{1-|P_i(z)|^2}{1-|B(z)|^2}\le1 .
$$

 Our two conditions, for all $z\in\mathbb D$ with $|B(z)|\ge1/2$, are

<a id="equation-variable-products-and-a-limit-of-local-uniform-graph-estimate-2"></a>

$$
\boxed{\quad
    \sum_{i:n_i>1}(1-|p_i(z)|^2)\le D,\qquad
    \sum_{i\in I(z)} W(w_i(z))\le H .
 \quad}
\tag{19.4.21}
$$

 One may use $W(u)=u^\alpha$ with $\alpha=(\log 2)/(40000(1+\log(1/l)))$. If all $U_i,V_i$ are automorphisms one may instead use

<a id="equation-variable-products-and-a-limit-of-local-uniform-graph-estimate-3"></a>

$$
W(u)=\sqrt u\,(1+\log(1/u)).
\tag{19.4.22}
$$

 The exponent in the general case is a convenient sufficient one. There is no optimality claim. The first condition counts the possible factors near the centers of their power maps. The second controls the combined derivative of the remaining product. Neither constant involves the number of labels to be used.

Let $t$ be any disk algebra contraction. As in [Proposition 19.4.1](#proposition-products-and-compositions-without-common-level-windows), assume for fixed $0<\epsilon,R<1$

<a id="equation-variable-products-and-a-limit-of-local-uniform-graph-estimate-4"></a>

$$
\rho(B(x),t(y))<\epsilon\quad\Longrightarrow\quad
          \max(o_B(x,R),o_t(y,R))\ge\epsilon
                    \qquad(x,y\in\mathbb D),
\tag{19.4.23}
$$

 with the premise false for a unimodular constant $t$. For $A=A(\mathbb D^2)$, use Euclidean norms and any $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the **closed bidisk**, $0<\delta<1$.

<a id="claim-uniform-graph-estimate"></a>

#### Claim 19.4.3.

 There exist $G\in A^m,\ D_0\in A(\mathbb D^3)$, the latter polynomial in its last variable, with

<a id="equation-variable-products-and-a-limit-of-local-uniform-graph-estimate-5"></a>

$$
\boxed{\begin{aligned}
  1-FG&=D_0(x,y,B(x))-D_0(x,y,t(y)),\\
   \|G\|_\infty+\|D_0\|_\infty
        &\le K(m,\delta,l,D,H,R,\epsilon).
 \end{aligned}}
\tag{19.4.24}
$$

 Thus [Proposition 19.4.1(i)](#part-products-and-compositions-without-common-level-the-graph-theorem-and-its-converse-under-failure), including the converse under hypothetical failure, applies to these families with $r$ unrestricted. For the angular consequences use [(30.7.56)](cyclic-and-branched-covers.md#equation-uniform-graph-differences-with-one-critical-factor-consequences-and-limits). No assertion about strictness at $S_z=1$ is needed here.

<a id="part-variable-products-and-a-limit-of-summing-the-derivatives"></a>

#### (ii) Summing the derivatives

At $a\in\mathbb D$ write $\gamma_a=\phi_a^{-1}$. On the unit circle let

$$
Y_{P,a}=\frac{|(P\circ\gamma_a)'|}{1-|P(a)|^2},\qquad
 q_{P,a}=\phi_{P(a)}\circ P\circ\gamma_a .
$$

 All circle integrals and probabilities use normalized Haar measure. These quantities satisfy

$$
Y_{P,a}=\frac{|q_{P,a}'|}{|1+\overline{P(a)}q_{P,a}|^2},\quad
 \int\log Y_{P,a}=-\log L_P(a).
$$

 Indeed $q_{P,a}$ is inner with zero at zero, so its circle distribution is Haar by its analytic moments. Also $L$ is invariant at corresponding centers under input and output automorphisms by the derivative formula. The mean of $\log|q_{P,a}'|$ on the circle equals $\log|O_{q_{P,a}}(0)|$.

For any nonempty subset $I\subseteq I(a)$ set $A_I=\prod_{i\in I}P_i$ and $u_i=(1-|P_i(a)|^2)/(1-|A_I(a)|^2)$. On the circle the logarithmic angular derivatives of the factors add with the same sign. Thus

$$
Y_{A_I,a}=\sum_{i\in I}u_iY_{P_i,a}.
$$

 We will prove, for the corresponding $W$,

<a id="equation-variable-products-and-a-limit-of-local-summing-the-derivatives"></a>

$$
\sum_{i\in I}W(u_i)\le H'
            \quad\Longrightarrow\quad
                L_{A_I}(a)\ge c(l,H')>0 .
\tag{19.4.25}
$$

 No product of individual lower bounds will be taken.

**General case.** For a map $f$ with $\inf L_f\ge l$, every $q=q_{f,a}$ has the same lower bound. We first check

$$
\int |q'|^{4\alpha}\le C.
$$

 Put $g=\log |q'|$ on the circle. At $b\in\mathbb D$ its mean absolute deviation under Poisson probability $P_b$ from $\log((1-|q(b)|^2)/(1-|b|^2))$ is at most $\log(1/l)+8\log 2$. Indeed after the substitution $\xi=\gamma_b(\zeta)$, the difference is

$$
\log |q_{q,b}'(\zeta)|+
    2\log|1+\bar b\zeta|-2\log|1+\overline{q(b)}q_{q,b}(\zeta)|.
$$

 The first term is nonnegative by the zero at zero and the boundary derivative formula of [Proposition 30.6.1(i)](cyclic-and-branched-covers.md#part-degree-free-division-for-the-inner-the-normalized-kernel-and-its-curvature), with mean $-\log L_q(b)$. Each undoubled logarithm has mean zero and upper bound $\log 2$.

For an arc $J$ in turns center $b$ below its midpoint at depth $|J|$. Its Poisson density on $J$ is at least $1/((1+\pi)^2|J|)$. Thus the average deviation of $g$ from its own average $g_J$ on $J$ is at most $M=1000(1+\log(1/l))$. To check exponential integrability directly, start with the circle and in each selected dyadic interval $J$ select the maximal proper subintervals on which the average of $|g-g_J|$ exceeds $2M$. Their total length is at most $|J|/2$, and their averages of $g$ differ from $g_J$ by at most $4M$, by the parents' averages. Off these intervals $|g-g_J|\le2M$ almost everywhere. Iteration gives the desired bound by summing $\sum_{k\ge0}2^{-k}\exp(4\alpha(\log(1/l)+2M+4kM))$, since $g_{\mathbb T}\le\log(1/l)$.

For $f(z)=z^n$, at $|a|^n>1/4$ or $n=1$, we have

$$
Y_{f,a}(\xi)=
       \frac{n(1-|a|^2)}{1-|a|^{2n}}\,\frac1{|1+\bar a\xi|^2}
       \le\frac{16}{|1+\bar a\xi|^2}.
$$

 The bound follows by summing the geometric series. Hence $|q_{f,a}'|\le4Y_{f,a}$ has a common $4\alpha$-moment as well. Here $\int |1+\bar a\xi|^{-8\alpha}$ is uniformly bounded, by the elementary angular estimate and $8\alpha<1$.

For $P_i=U_i\circ(z^{n_i})\circ V_i$ center each successive factor at the output of its predecessor, starting at $a$. Their centered maps compose to $q_{P_i,a}$, and each preserves Haar measure on the circle. The three derivative factors in $|q_{P_i,a}'|$ therefore have the preceding marginal moment bounds when $i\in I(a)$. The fourth factor $|1+\overline{P_i(a)}q_{P_i,a}|^{-2}$ does also. Hölder gives $\int Y_{P_i,a}^{\alpha}\le C$, without an independence assumption. Subadditivity at this exponent and Jensen now give

$$
-\log L_{A_I}(a)\le \alpha^{-1}\log(C H').
$$

 This proves [(19.4.25)](#equation-variable-products-and-a-limit-of-local-summing-the-derivatives) in the general case.

<a id="part-variable-products-and-a-limit-of-the-stronger-sum-for-automorphisms"></a>

#### (iii) The stronger sum for automorphisms

Suppose $U_i,V_i$ are automorphisms. We claim, for $i\in I(a)$,

<a id="equation-variable-products-and-a-limit-of-local-the-stronger-sum-for-automorphisms"></a>

$$
\mathbb P(Y_{P_i,a}>t_0)
              \le C\frac{1+\log t_0}{\sqrt{t_0}}
                                    \qquad(t_0\ge1).
\tag{19.4.26}
$$

 Write $u=V_i(a)$, $n=n_i$, $U_i$ a phase times $\phi_\beta$. The point $\zeta=V_i(\gamma_a(\xi))$ has Poisson distribution $P_u$. By the automorphism derivative formula,

$$
Y_{P_i,a}=
 \frac{n(1-|u|^2)}{1-|u|^{2n}}
 \frac{|\zeta-u|^2}{(1-|u|^2)^2}
 \frac{|1-\bar\beta u^n|^2}{|1-\bar\beta\zeta^n|^2}.
$$

 The leading factor is at most 16. Write $d=1-|u|$ and use shells $L/2\le|\zeta-u|\le L,\ L=2^{k+1}d,\ k\ge0$, stopping at the first $L\ge2$. Each has probability at most $C2^{-k}$.

For $s\ge1$, the part of $|\zeta-u|\le L$ on which

$$
|1-\bar\beta u^n|/|1-\bar\beta\zeta^n|>s
$$

 has circle length at most $CL/s$. Indeed write $b=|1-\bar\beta u^n|$. If $b>2nL$ the ratio is at most two by $|\zeta^n-u^n|\le nL$. Otherwise $b\le2\min(1,nL)$. The arc meets at most $C(1+nL)$ periods of the power map. Within each period $|1-\bar\beta\zeta^n|<b/s$ occupies length at most $Cb/(ns)$, by the angular diameter of the disk about one (or the whole period for $b/s\ge1/2$). This proves the length estimate in both cases, including $\beta=0$.

The Poisson density on the shell is at most $C d/L^2$. The event in [(19.4.26)](#equation-variable-products-and-a-limit-of-local-the-stronger-sum-for-automorphisms) requires the ratio above to exceed $c\sqrt{t_0}\,2^{-k}$, so its probability is at most

$$
C\sum_{k\ge0}2^{-k}\min(1,2^k/\sqrt{t_0}),
$$

 which proves [(19.4.26)](#equation-variable-products-and-a-limit-of-local-the-stronger-sum-for-automorphisms). Consequently for $0<u_i\le1,\ t_0\ge1$,

$$
\begin{aligned}
  \mathbb P(Y_{A_I,a}>t_0)
   &\le\sum_i\mathbb E\min(1,u_i Y_{P_i,a}/t_0)\\
   &\le C\sum_i\sqrt{u_i/t_0}\,(1+\log(t_0/u_i))
      \le C H'(1+\log t_0)/\sqrt{t_0}.
 \end{aligned}
$$

 The middle inequality integrates the tail up to $t_0/u_i$. Integration against $dt_0/t_0$ from one gives $\int\log^+ Y_{A_I,a}\le C H'$, proving [(19.4.25)](#equation-variable-products-and-a-limit-of-local-summing-the-derivatives) with [(19.4.22)](#equation-variable-products-and-a-limit-of-local-uniform-graph-estimate-3).

<a id="part-variable-products-and-a-limit-of-a-partition-selecting-the-factors"></a>

#### (iv) A partition selecting the factors

Use the disk partitions and the Jones gluing for differences of [Theorem 30.7.7(iii)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-a-gluing-lemma-for-graph-equations)–[Theorem 30.7.7(iv)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-local-choices-and-proof-of), [Theorem 30.7.7(viii)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-preserving-angular-localization-under-a-one-sided-condition), recalled in [Proposition 19.4.1(iii)](#part-products-and-compositions-without-common-level-proof-of-the-graph-estimate-from). A disk partition means here a finite smooth nonnegative partition of unity with uniformly bounded overlap and

<a id="equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors"></a>

$$
\sigma=\sum_j|\nabla\theta_j|,\qquad
     (1-|z|)\sigma(z)\le K_0,\qquad
                 \int_{S_J}\sigma\,dA\le K_0|J|
\tag{19.4.27}
$$

 for the tents over boundary arcs, including the disk. The area normalization affects only absolute constants. We will need to run one stage of gluing with the glued coordinate $x$ restricted to a relatively open subset $X$ of the closed disk. Suppose the partition is on the full disk but each local pair is supplied only on a neighborhood of its support **intersected with $X$**, times the closed $y$-disk. Assume all pairs satisfy the identity with a uniformly bounded difference function in the third variable, continuous up to the relative boundaries and holomorphic inside. Then the same conclusion holds for one pair throughout $X$ at uniform cost. In the subtraction of [Theorem 30.7.7(viii)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-preserving-angular-localization-under-a-one-sided-condition) form the derivative data only for $a\in X\cap\mathbb D$, using zero data elsewhere. Their lifts use $F$ on the full bidisk and the frozen inverse at $a$, as before. The integral estimates and continuity are unchanged. Inside $X$ the derivative is cancelled by the same kernel identity. No assertion across the boundary of $X$ in the open disk is needed. The third variable is kept holomorphic with the same uniform bound throughout the construction. Polynomial approximation is needed only after the final gluing on the whole disk.

Choose a smooth $0\le\theta\le1$ supported where $|B|<3/4$, equal to one on a neighborhood of $|B|\le1/2$, with $|\nabla\theta|$ satisfying [(19.4.27)](#equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors). Use [Theorem 30.7.7(iv)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-local-choices-and-proof-of) for the row $B$ at oscillation below $1/32$ and sum the labels whose supports meet $|B|\le9/16$. For $n_i>1$ put $\chi_i=\chi(|p_i|^2)$ with a fixed smooth cutoff equal to one on $|p_i|\le1/3$ and zero on $|p_i|\ge1/2$, with values in $[0,1]$. For $n_i=1$ take $\chi_i=0$. Use the primary partition consisting of $\theta$ and

<a id="equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors-2"></a>

$$
(1-\theta)\prod_{j\in J}\chi_j\prod_{i\notin J}(1-\chi_i)
\tag{19.4.28}
$$

 for all subsets $J$, omitting vacuous labels. On the support of any such label the number of frozen indices $|J|$ is at most $k=\lceil 2D+1\rceil$. In fact all indices with $n_i>1,\ |p_i|\le1/2$ have cardinality at most $4D/3$ there, by [(19.4.21)](#equation-variable-products-and-a-limit-of-local-uniform-graph-estimate-2). This also bounds overlap by $1+2^k$. For each label there is a relatively open neighborhood $X_J$ of its support with

<a id="equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors-3"></a>

$$
|B|>1/2,\qquad |p_j|<3/4\ (j\in J),\qquad
   I:=\{i:i\notin J\}\subset I(z) \quad(z\in X_J\cap\mathbb D).
\tag{19.4.29}
$$

We verify [(19.4.27)](#equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors) uniformly. By the product rule it suffices to control $\sum_i|\nabla\chi_i|$ restricted to $|B|\ge1/2$. The pointwise bound follows from Schwarz–Pick and the count just used. At any transition point $z$ for index $i$, [(19.4.11)](#equation-products-and-compositions-without-common-level-windows-a-sharp-evaluation-bound-for-products-2) gives

$$
L_{p_i}(z)\ge l |p_i(z)|^2\ge l/9.
$$

 Consequently for some $0<R_*<1,\ c_*>0$ depending only on $l$,

<a id="equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors-4"></a>

$$
\int_{D(z,R_*)}|p_i'|^2\,dA\ge c_* .
\tag{19.4.30}
$$

 Indeed a positive lower bound for $L$ gives fixed positive normalized oscillation in a fixed disk by [Theorem 30.7.7(ii)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-from-an-exact-level-to-a-full-tube). Here $|p_i(z)|\le1/2$, so this gives Euclidean oscillation as well. Centering the input, use a segment and submean on the derivative in a slightly larger disk, and conformal invariance of the integral.

Write $\mu=\sum_{i:n_i>1}|p_i'|^2$. At each $a$ with $|B(a)|\ge1/2$,

<a id="equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors-5"></a>

$$
\int (1-\rho(a,v)^2)\mu(v)\,dA(v)\le C D
\tag{19.4.31}
$$

 by the radial mean formula for the bounded subharmonic summands $|p_i|^2$ and their deficits at $a$, using $1-s^2\le2\log(1/s)$. To check the tent condition first take a dyadic tent. Select the maximal dyadic subarcs $J$ whose upper boxes of depths $[|J|/2,|J|]$ meet the restricted transition set. Choose such an $a$ in each. The tents $S_J$ cover the test set and the bases are disjoint up to endpoints. On a fixed enlargement of $S_J$, with constant depending on $R_*$,

$$
1-\rho(a,v)^2\ge c_{R_*}(1-|v|)/|J|.
$$

 Use an enlargement containing $D(z,R_*)$ for each $z\in S_J$. By [(19.4.30)](#equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors-4), the gradient integral on the restricted part of $S_J$ is at most

$$
C_l\int_{S_J}\frac{1}{1-|z|}
             \int_{D(z,R_*)}\mu(v)\,dA(v)\,dA(z)
      \le C_l\int_{\mathrm{enlargement}}(1-|v|)\mu(v)\,dA(v)
      \le C_l D |J|.
$$

 The middle estimate interchanges integrals and uses comparable depths and diameter on a fixed pseudohyperbolic disk. The last uses [(19.4.31)](#equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors-5) at the selected point. Summing and covering an arbitrary arc by comparable dyadic arcs proves [(19.4.27)](#equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors). This proof uses no bound for the total deficit at preimages of the smaller output disk.

<a id="part-variable-products-and-a-limit-of-division-on-each-primary-label"></a>

#### (v) Division on each primary label

Here are the two local tools and their order of use.

- A map $Q$ on the first axis has the uniform row estimate [(19.4.8)](#equation-products-and-compositions-without-common-level-windows-proof-of-the-graph-estimate-from), obtained from [(30.7.41)](cyclic-and-branched-covers.md#equation-uniform-graph-differences-with-one-critical-factor-statement). Thus if a constant unit column $u$ satisfies $|E_Q u|\ge\sqrt{l_*}/2$ on an $x$-neighborhood, division gives a pair for target one with $Q$ instead of $B$, bounded by $M=2 C_{m,\delta}/\sqrt{l_*}$. Choose $\eta>0$ so $2M\eta<1/2$. If $\rho(Q,B)\le\eta$ on the open part there, the error in replacing $Q$ by $B$ has modulus at most $2M\eta$ by Schwarz–Pick in the last variable. Divide both entries of the pair by one minus this error, as in [Proposition 19.4.1(iii)](#part-products-and-compositions-without-common-level-proof-of-the-graph-estimate-from). Maximum norms include the whole $y$-disk. Unit phases in $Q$ do not change the model space or $E_Q$ up to a scalar phase.

- If the values of $B$ on an $x$-label lie in a union of a bounded number of bands $s\le 1-|B|\le C_0s$, one may solve on this label by further disk partitions at uniform cost depending on their number and ratio as well as $m,\delta,R,\epsilon$. Indeed cover the bands by uniformly packed windows by [Proposition 19.4.1(ii)](#part-products-and-compositions-without-common-level-a-condition-allowing-replacement-of-a-map-on-part-of). Use [Proposition 19.4.1(iii)](#part-products-and-compositions-without-common-level-proof-of-the-graph-estimate-from) for second-alternative labels. More explicitly, localize the points of normalized oscillation at least $\epsilon$ in either input over the enlarged windows by the bumps of [Theorem 30.7.7(vi)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-image-windows-with-bounded-packing), with an exact frozen inverse on every noncomplementary bump. On remaining rectangles [(19.4.23)](#equation-variable-products-and-a-limit-of-local-uniform-graph-estimate-4) forces distance at least $\epsilon$. The separating row in [(30.7.87)](cyclic-and-branched-covers.md#equation-one-regular-side-at-each-blaschke-level-preserving-angular-localization-under-a-one-3) composed with $B,t$ supplies disk partitions of both axes on which a single projection of the row difference is bounded away from zero. Use that projection divided by its difference as the function of the third variable, and zero column. These choices and the partitions work over the full $y$-disk before gluing, using neighborhoods of the label in $x$ where the band bounds hold, with fixed enlargement if necessary. This includes unimodular constant $t$. Only the fixed list for this use of the construction enters the estimates.

The primary label $\theta$ has the second tool with $s=1/4$. Consider now [(19.4.28)](#equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors-2) on $X_J$. For $j\in J$ put $d_j=1-|U_j(0)|>0$. Throughout $X_J$,

$$
d_j/10\le1-|P_j|\le10d_j
$$

 by Schwarz–Pick and [(19.4.29)](#equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors-3). Put $d=\max_{j\in J}d_j$ or $d=0$ for empty $J$. When $d>0$, $1-|B|\ge d/10$.

Take $K_1\ge 100 k$, to be increased below. On the region

<a id="equation-variable-products-and-a-limit-of-local-division-on-each-primary-label"></a>

$$
1-|B|\ge K_1 d,
\tag{19.4.32}
$$

 the product $A_I$ from [Proposition 19.4.2(ii)](#part-variable-products-and-a-limit-of-summing-the-derivatives) is nonempty because $1-|B|\le10 k d$ if $I$ is empty. When $d=0$ all factors are active. On open input points in [(19.4.32)](#equation-variable-products-and-a-limit-of-local-division-on-each-primary-label),

$$
1-|A_I|^2\ge1-|B|^2-20 k d\ge(1-|B|^2)/2 .
$$

 Thus $w_i\le u_i\le2w_i$ for the indices used in [(19.4.25)](#equation-variable-products-and-a-limit-of-local-summing-the-derivatives). In both versions $W(u_i)\le2W(w_i)$. It follows that $L_{A_I}\ge l_*=c(l,2H)>0$, independently of later choices. Use this $l_*$ in the first tool, choose $\eta<1/8$ as there, and now increase $K_1$ so $20k/K_1<\eta/2$.

For each fixed $J$ make further full-disk partitions in $x$ as follows. If $d>0$ use the single power $B^M,\ M=\lceil1/(K_1d)\rceil$ at oscillation below $1/32$ when $K_1 d<1/4$. By [(19.4.14)](#equation-products-and-compositions-without-common-level-windows-products-preserve-the-band-version-3) on each neighborhood either [(19.4.32)](#equation-variable-products-and-a-limit-of-local-division-on-each-primary-label) holds or $1-|B|\le4K_1d$ throughout. To see the split, compare the modulus of the power at a representative with $1/8$. In the small case a depth below $K_1d$ would give modulus greater than $5/32$, and in the large case modulus above $3/32$ forces depth below $4K_1d$. For $K_1 d\ge1/4$ just use the depth upper bound. Together with $d/10$ this is a single band, so use the second tool there. If $d=0$ use only [(19.4.32)](#equation-variable-products-and-a-limit-of-local-division-on-each-primary-label).

On [(19.4.32)](#equation-variable-products-and-a-limit-of-local-division-on-each-primary-label) include partitions for $E_{A_I}$ at oscillation below $\sqrt{l_*}/4$, and for all $p_j,\ j\in J$, with oscillation so small that $\rho(P_j(x),P_j(a))<\eta/(2k)$ on each neighborhood for a representative $a$ in it. This is uniform by [(19.4.29)](#equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors-3), the distance formula and Schwarz–Pick. These partitions may be made on the whole disk before intersection with $X_J$, omitting the evaluation row when $I$ is empty. For

$$
c=\tau\prod_{j\in J}P_j(a),\qquad Q=(c/|c|)A_I
$$

 one has $1-|c|\le10 k d$ and $c\ne0$ by [(19.4.32)](#equation-variable-products-and-a-limit-of-local-division-on-each-primary-label). Also

$$
\rho(B,cA_I)<\eta/2,\qquad
    \rho(cA_I,Q)\le \frac{1-|c|}{1-|A_I|}
                    \le \frac{20 k d}{1-|B|}\le20k/K_1 .
$$

 In this display the middle fraction is read as zero for $d=0$ on the open disk. The bound uses $1-|A_I|\ge1-|B|-10 k d$. For the first inequality change one factor at a time, using the contractivity of multiplication by a disk scalar. At the representative take $u$ norming $E_Q(a)$. The evaluation partition gives the projection bound in the first tool on the whole neighborhood. This solves on the indicated label. All interior inequalities needed at the boundary for continuous functions extend by continuity, or one can take interior representatives for the nonempty relatively open intersections.

For clarity on the count, the second-tool bands for a fixed $J$ all use the one depth $d/10$, with ratio $40K_1$. Thus the same additional partition systems there may be used on the whole disk for that $J$. The number of partition systems at this stage is bounded in terms of the fixed constants. Products of these partitions have [(19.4.27)](#equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors) by the product rule. Glue first in $y$ on the whole disk for each refined $x$-label inside $X_J$, and then in $x$ restricted to $X_J$ as in [Proposition 19.4.2(iv)](#part-variable-products-and-a-limit-of-a-partition-selecting-the-factors). This leaves one uniform pair for each primary label, even though the refined partitions for different primary labels can be unrelated. Use the primary partition to glue once more in $x$ on the full disk. The final third-variable function belongs to the tridisk algebra. Uniform polynomial approximation in that variable and correction of the difference error times an individual algebra inverse of $F$ costs at most one extra by [Theorem 30.7.7(viii)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-preserving-angular-localization-under-a-one-sided-condition). This proves [(19.4.24)](#equation-variable-products-and-a-limit-of-local-uniform-graph-estimate-5).

<a id="part-variable-products-and-a-limit-of-many-unrelated-values-along-one-radius"></a>

#### (vi) Many unrelated values along one radius

We verify that the new conditions can treat arbitrarily many prescribed nearly constant levels on each axis, including lists that violate [Proposition 19.4.1(ii)](#part-products-and-compositions-without-common-level-a-condition-allowing-replacement-of-a-map-on-part-of) on both sides. The centers of the input regions can approach the **same** boundary point.

Use the two lists of [Proposition 19.4.1(viii)](#part-products-and-compositions-without-common-level-a-limitation-of-one-sided-replacement-and-common-image-tests) indexed by $j\to\infty$. Before their common disk automorphism they are

$$
(1-s)e^{2\pi ih/4^q},\quad (1-2s)e^{2\pi ih/4^q},
        \qquad s=4^{-q},\quad 1\le q\le j,\quad 0\le h<4^q.
$$

 Move the finite lists into $|v-\mathrm i|<1/20$ by the same automorphism at each $j$. Their cross distances are at least $1/3$ by the original depth ratios. For the two lists use signs $\tau=1,-1$, respectively, and denote a list by $(v_i)$. We construct a product $P=\tau\prod_iP_i$ for each list. Put $h_i=\bar\tau v_i$, $\beta_i=(|h_i|^2-h_i)/(1-h_i)$ and choose a phase $\mu_i$ so that $\mu_i\phi_{\beta_i}(1)=1$. Then $-\mu_i\beta_i=h_i$, by substitution using $|\beta_i|=|h_i|$. Take

$$
a_i=1-b_i,\qquad V_i=\phi_{a_i},\qquad
     P_i=\mu_i\phi_{\beta_i}(V_i^n)
$$

 with $0<b_i<1/2$ rapidly decreasing. Choose $R_j\uparrow1$ and an even $n\ge2$ so $R_j^n<1/j$, separately for each $j\ge2$.

For $u=|1-z|$, the automorphism formula gives

<a id="equation-variable-products-and-a-limit-of-local-many-unrelated-values-along-one-radius"></a>

$$
\begin{aligned}
 |1-V_i^n|&\le C n\min(u/b_i,b_i/u),\\
  1-|V_i|^2&\asymp b_i(1-|z|^2)/\max(u,b_i)^2 .
 \end{aligned}
\tag{19.4.33}
$$

 Indeed $|1-a_i z|\asymp\max(b_i,u)$ since $\Re(1-z)>0$. Compare $V_i$ with one for $u\le b_i$ and with minus one otherwise. Evenness of $n$ is used here.

Take $A_j\to\infty$ sufficiently large and define

$$
T_i=\{b_i/A_j\le u\le A_j b_i\},\qquad
      T_i^+=\{b_i/A_j^2\le u\le A_j^2 b_i\}.
$$

 For the fixed finite instance, choose $A_j$ so $D(a_i,R_j)\subset T_i$ by the automorphism formula, and so

<a id="equation-variable-products-and-a-limit-of-local-many-unrelated-values-along-one-radius-2"></a>

$$
\sum_{i:z\notin T_i}|1-P_i(z)|\le j^{-2}\min_i(1-|v_i|),\qquad
  1-|P_i(z)|^2\asymp
       c_i n\,\frac{b_i(1-|z|^2)}{\max(u,b_i)^2}
                      \quad(z\notin T_i),
\tag{19.4.34}
$$

 where $c_i=(1-|\beta_i|^2)/|1-\bar\beta_i|^2$ and the comparison constants are absolute. These choices are independent of the $b_i$. For the first estimate use [(19.4.33)](#equation-variable-products-and-a-limit-of-local-many-unrelated-values-along-one-radius) and continuity of the finitely many postcompositions at one. For the second take $C n/A_j$ below $\min_i|1-\bar\beta_i|/4$ and $1/4$, so the denominator in the output automorphism is comparable to its value at one and $1-|V_i|^{2n}\asymp n(1-|V_i|^2)$.

Increase $A_j$ if needed so $n/A_j\le1$. Choose the $b_i$'s next. Require the $T_i^+$ disjoint and

$$
b_i,\ c_i b_i \ \text{decrease by factors of at least four},\qquad
  1/b_i,\ c_i/b_i \ \text{increase by factors of at least four}.
$$

 Also require

<a id="equation-variable-products-and-a-limit-of-local-many-unrelated-values-along-one-radius-3"></a>

$$
\sum_{k\ne i}(1-|P_k(z)|^2)\le j^{-1}(1-|P_i(z)|^2)
                          \quad (z\in T_i^+).
\tag{19.4.35}
$$

 All requirements hold for sufficiently small successive ratios. Indeed on $T_i^+$ the denominator $1-|P_i|^2$ is at least $c_j'(1-|z|^2)/b_i$ by [(19.4.33)](#equation-variable-products-and-a-limit-of-local-many-unrelated-values-along-one-radius) and $1-|V_i|^{2n}\ge1-|V_i|^2$, with $c_j'>0$ depending on the finite instance including $A_j$. In [(19.4.34)](#equation-variable-products-and-a-limit-of-local-many-unrelated-values-along-one-radius-2) the terms $k<i$ are at most $C_j'(1-|z|^2)/b_k$ and those for $k>i$ are at most $C_j' b_k(1-|z|^2)/b_i^2$. This proves feasibility.

Both sums of [(19.4.21)](#equation-variable-products-and-a-limit-of-local-uniform-graph-estimate-2) now have absolute bounds with [(19.4.22)](#equation-variable-products-and-a-limit-of-local-uniform-graph-estimate-3). For the first, at most one $T_i$ contains the point. Outside its own $T_i$, $1-|V_i|^{2n}\le Cn\min(u/b_i,b_i/u)$. Sum the two geometric tails beginning at most at $Cn/A_j$. For the second sum, outside their own $T_i$'s the terms $1-|P_i|^2$ are comparable by [(19.4.34)](#equation-variable-products-and-a-limit-of-local-many-unrelated-values-along-one-radius-2) to two geometric tails, one on each side of the input scale $u$. After division by $1-|P|^2$ every term is at most one. Thus each tail after normalization has $k$-th term bounded by $C4^{-k}$ starting at $k=0$, counting from its largest model term. Use $W(s)\le C s^{1/4}$, and include the one possible extra index at bounded cost. This even estimates the sum with all indices retained.

On $D(a_i,R_j)$ we have $\rho(P_i,h_i)\le1/j$. The other factors have product differing from one by at most the first bound in [(19.4.34)](#equation-variable-products-and-a-limit-of-local-many-unrelated-values-along-one-radius-2), since the $T_k$'s are disjoint. As $1-|P_i|\ge c(1-|v_i|)$ there, this gives

<a id="equation-variable-products-and-a-limit-of-local-many-unrelated-values-along-one-radius-4"></a>

$$
\rho(P,v_i)\le1/j+C/j^2
                                      \quad\text{on }D(a_i,R_j).
\tag{19.4.36}
$$

 Consequently neither family satisfies [Proposition 19.4.1(ii)](#part-products-and-compositions-without-common-level-a-condition-allowing-replacement-of-a-map-on-part-of). To recall the obstruction from [Proposition 19.4.1(viii)](#part-products-and-compositions-without-common-level-a-limitation-of-one-sided-replacement-and-common-image-tests), inside each of these disks a Schur row with any fixed oscillation allowance is nearly constant on some disk of any prescribed fixed radius, for large $j$, by its uniformly bounded integral $\int(1-|z|)|U'|^2dA$ after centering and the submean argument there. If the lower bound for replacement lengths is fixed, choose that radius for the oscillation forced by [Theorem 30.7.7(ii)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-from-an-exact-level-to-a-full-tube) and take replacement accuracy smaller than one tenth of that oscillation. The nearly constant levels then force the second alternative of [Proposition 19.4.1(ii)](#part-products-and-compositions-without-common-level-a-condition-allowing-replacement-of-a-map-on-part-of) for each $i$. A common uniformly packed window list cannot cover the $v_i$'s even with a fixed enlargement. Undo the common automorphism and count original weights $s$. Each fixed-radius window of center depth $d$ meets only $O(1)$ levels with $s\asymp d$ and $O(1)$ points per level. A packed list has bounded sum of center depths, but total weight of either grid is $j$.

It remains to check [(19.4.23)](#equation-variable-products-and-a-limit-of-local-uniform-graph-estimate-4) for the two constructed products. Suppose some sequence of input centers $x$ gives normalized maps tending locally to zero on the disk, meaning that $\phi_{P(x)}\circ P\circ\gamma_x\to0$. Bounded $j$ cannot occur along a subsequence by the fixed minimum lengths. If $|P(x)-\tau|\ge1/8$, then $x\in T_i$ for some $i$ by [(19.4.34)](#equation-variable-products-and-a-limit-of-local-many-unrelated-values-along-one-radius-2). Write $Z=\prod_{k\ne i}P_k$, $\omega=Z(x)/|Z(x)|$ for large $j$. By [(19.4.35)](#equation-variable-products-and-a-limit-of-local-many-unrelated-values-along-one-radius-3) at $x$ and Schwarz–Pick, for each fixed $R'<1$ and $z\in D(x,R')$,

$$
|Z(z)-\omega|\le C_{R'}(1-|Z(x)|^2)
         \le C_{R'}j^{-1}(1-|P_i(z)|^2).
$$

 Here the last step uses depth comparability under $P_i$. It follows that $\rho(P(z),\tau\omega P_i(z))\to0$ uniformly in that disk. Hence $P_i$ at $x$ also has normalized maps tending locally to zero. Its lengths tend to zero by [Theorem 30.7.7(ii)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-from-an-exact-level-to-a-full-tube), whereas $L_{P_i}(x)\ge|V_i(x)|^{2n}$ by [(19.4.11)](#equation-products-and-compositions-without-common-level-windows-a-sharp-evaluation-bound-for-products-2). Thus $\rho(P_i(x),h_i)\to0$. Also $|1-\omega|\le 2j^{-2}\min_k(1-|v_k|)$ by [(19.4.34)](#equation-variable-products-and-a-limit-of-local-many-unrelated-values-along-one-radius-2), so $\rho(P(x),v_i)\to0$.

Consequently a normalized constant limit on either side must have centers with outputs in $|P-\tau|<1/8$ or at vanishing pseudohyperbolic distance from the corresponding list. The two sets of options are separated from each other across the two sides, by the signs, the placement near the imaginary unit and the cross distances of the lists. This excludes simultaneous constant limits with a common output normalization, proving [(19.4.23)](#equation-variable-products-and-a-limit-of-local-uniform-graph-estimate-4) by [Proposition 19.4.1(i)](#part-products-and-compositions-without-common-level-the-graph-theorem-and-its-converse-under-failure). The pairs therefore have [(19.4.24)](#equation-variable-products-and-a-limit-of-local-uniform-graph-estimate-5).

<a id="part-variable-products-and-a-limit-of-a-necessary-packing-bound-for-local-replacements"></a>

#### (vii) A necessary packing bound for local replacements

We now address whether a similar decomposition can always be found under nonconstancy alone.

Let $P$ range over maps. Assume disk partitions satisfying [(19.4.27)](#equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors) at uniform cost and with overlap at most $N$ as in [Proposition 19.4.2(iv)](#part-variable-products-and-a-limit-of-a-partition-selecting-the-factors). On the support of each label in the open disk require one of the following alternatives, with fixed $\lambda>0,\ \eta<1,\ b<1,\ D_1<\infty$.

- There is a map $Q$ for the label with $L_Q\ge\lambda,\ \rho(P,Q)\le\eta$ there.

- There is a finite list $\Lambda$ for the label with $\sup_v\sum_{\omega\in\Lambda}(1-\rho(v,\omega)^2)\le D_1$, and the values of $P$ there lie in $\bigcup_{\omega\in\Lambda}\overline{D(\omega,b)}$.

The data $Q,\Lambda$ may be chosen separately on every label. A single input disk of fixed pseudohyperbolic radius qualifies for the second alternative by Schwarz–Pick. Thus one can include cells solved directly by freezing an input. These assumptions hold in particular under [Proposition 19.4.1(ii)](#part-products-and-compositions-without-common-level-a-condition-allowing-replacement-of-a-map-on-part-of) by partitioning its Schur row once at a fixed accuracy.

<a id="claim-a-necessary-packing-bound-for-local-replacements"></a>

#### Claim 19.4.4.

 For every fixed $R_0<1,\ e_0>0$, count those critical points $c$ of $P$, with multiplicity, for which $o_P(c,R_0)\ge e_0$. Then

<a id="equation-variable-products-and-a-limit-of-local-a-necessary-packing-bound-for-local"></a>

$$
\sup_a\sum_{c\ \mathrm{counted}}(1-\rho(a,c)^2)
                       \le C(K_0,N,\lambda,\eta,b,D_1,R_0,e_0).
\tag{19.4.37}
$$

 In particular for families uniformly nonconstant at all input points, meaning $o_P(x,R_0)\ge e_0$ throughout, these partition assumptions are equivalent to bounded packing of **all** critical points. Sufficiency follows just by using $Q=P$ on one label, from [(30.6.33)](cyclic-and-branched-covers.md#equation-optimal-averaging-into-the-model-commutant-the-critical-point-condition-for-uniform).

Here is a proof using one fixed circle average in hyperbolic coordinates. For bounded continuous functions in the disk use

$$
\mathcal D f(z)=\int_{\mathbb T} f(\gamma_z(\xi/2))\,dm(\xi)-f(z).
$$

 This is nonnegative on bounded subharmonic functions. Write $E$ for the set of $z$ within distance at most $3/4$ of a counted point. The number of counted points in each such disk is uniformly bounded in terms of $R_0,e_0$. Indeed center the input at $z$ and the output at $P(z)$. If there is a counted point in the radius-$3/4$ disk, every locally uniform limit along such a sequence is nonconstant. The oscillation test occurs inside a fixed compact disk by the triangle inequality, and the normalized outputs there stay in a fixed compact disk by Schwarz–Pick. A limit derivative that is not identically zero permits only boundedly many zeros with multiplicity on $|\xi|\le3/4$, by convergence on a slightly larger circle avoiding its zeros.

For each label $i$ take a bounded subharmonic function $V_i$ on the **whole** disk. In the first case take $L_Q$, and in the second take $\sum_{\omega\in\Lambda}(|\phi_\omega(P)|^2-1)$. Thus $|V_i|\le M_1=\max(1,D_1)$. There exist $r_1<1,\ c_1>0$, with $r_1>7/8$, such that

<a id="equation-variable-products-and-a-limit-of-local-a-necessary-packing-bound-for-local-2"></a>

$$
z\in E,\quad D(z,r_1)\subset\operatorname{supp}\theta_i
           \quad\Longrightarrow\quad \mathcal D V_i(z)\ge c_1 .
\tag{19.4.38}
$$

 For the second alternative, $\phi_\omega(P(z))$ lies in $|w|\le b$ for at least one $\omega$. Its postcomposition of the normalized $P$ differs by an automorphism moving zero into that compact disk. A subsequential limit in centered coordinates is nonconstant by the preceding paragraph. The circle average increment of its squared modulus at zero is strictly positive by the power series, giving a uniform lower bound by compactness. All other increments are nonnegative.

For the first alternative, if there were examples for $r_1\uparrow1$ and increments tending to zero, center the inputs at $z$ and the outputs of both maps at $P(z)$. The limiting map of $P$ has a critical point within $|\xi|\le3/4$, by convergence of the derivatives. The limiting map of $Q$ takes zero into $|w|\le\eta$ and maps into the open disk. It must be an automorphism. Indeed $L_Q\ge\lambda$ on the centered half disk, and the formula for $\Delta L_Q$ in [Proposition 19.4.2(i)](#part-variable-products-and-a-limit-of-uniform-graph-estimate) with the circle mean formula forces the limiting hyperbolic derivative to equal one there. The two limits have distance at most $\eta<1$ on the full disk. This forces equality, since

$$
|P-Q|\le \eta(1-|Q|^2)/(1-\eta)
$$

 for the limits and the right side tends uniformly to zero on circles approaching the boundary for an automorphism $Q$. This contradicts the limiting critical point. We have proved [(19.4.38)](#equation-variable-products-and-a-limit-of-local-a-necessary-packing-bound-for-local-2) even without assuming a small approximation tolerance.

We give the localization details to retain a uniform estimate for arbitrarily many labels. Put $dA_h=dA/(1-|z|^2)^2$ and $s(z)=(1-|z|^2)\sigma(z)$. For any fixed $r<1$ let

$$
W_r(z)=\int_{D(z,r)}s(v)\,dA_h(v).
$$

 These averages are uniformly bounded by [(19.4.27)](#equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors) and invariance of $dA_h$, with constants allowed to depend on $r$. Let $\widetilde\theta_i(z)$ be the average of $\theta_i$ over $D(z,1/8)$ in $dA_h$. Put $r_2=(1+r_1)/2$. Then for $\rho(z,w)\le1/2$

<a id="equation-variable-products-and-a-limit-of-local-a-necessary-packing-bound-for-local-3"></a>

$$
\sum_i|\widetilde\theta_i(z)-\widetilde\theta_i(w)|
                            \le C_{r_2} W_{r_2}(z).
\tag{19.4.39}
$$

 Indeed after centering $z$ at zero, both averaging disks are inside the radius-$r_2$ disk and have fixed hyperbolic area. Compare both averages with the ordinary area average on that larger disk, use the $L^1$ Poincaré inequality there and sum. The integral of the gradient sum in those coordinates is bounded by $C_{r_2}W_{r_2}$ by the conformal change of variables.

Also if $W_{r_2}(z)<c_2$ for a sufficiently small $c_2=c_2(K_0,N,r_1)>0$, a label with $\theta_i(z)\ge1/N$ satisfies $\theta_i\ge1/(2N)$ throughout $D(z,r_1)$. In centered coordinates the labels are uniformly Lipschitz on the larger disk by the pointwise part of [(19.4.27)](#equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors). A variation of $1/(2N)$ on the smaller disk would give deviation from the larger-disk average of at least $1/(4N)$ at one point, hence at least $1/(8N)$ on a disk of fixed positive radius. This is excluded by the same Poincaré bound for small $c_2$.

Take $V=\sum_i\widetilde\theta_i V_i$, a continuous function of modulus at most $M_1$. Freezing the weights at $z$ in its circle increment incurs error at most $C M_1 W_{r_2}(z)$ by [(19.4.39)](#equation-variable-products-and-a-limit-of-local-a-necessary-packing-bound-for-local-3). The frozen increments are nonnegative, and at $z\in E$ with $W_{r_2}(z)<c_2$ they sum to at least $c_1/(2N)$ by [(19.4.38)](#equation-variable-products-and-a-limit-of-local-a-necessary-packing-bound-for-local-2) and the preceding paragraph. Absorbing the case $W_{r_2}\ge c_2$ gives

<a id="equation-variable-products-and-a-limit-of-local-a-necessary-packing-bound-for-local-4"></a>

$$
\mathcal D V\ge c_3\mathbf1_E-C_3 W_{r_2}.
\tag{19.4.40}
$$

There is a uniformly bounded positive correction potential. Take $r_3=(r_2+1/4)/(1+r_2/4)$, and set

$$
J(z)=\int \log(1/\rho(z,v)) W_{r_3}(v)\,dA_h(v).
$$

 To verify the bound, the part $\rho(z,v)<1/2$ costs a constant by boundedness and the integrable centered logarithm. Elsewhere use $\log(1/\rho)\le C(1-\rho^2)$, interchange integrals and compare $1-\rho(z,v)^2$ for $v$ in a fixed disk about each point of integration for $s$. It suffices to bound

$$
\int (1-\rho(z,v)^2)s(v)\,dA_h(v)
         =\int\frac{1-|z|^2}{|1-\bar z v|^2}\sigma(v)\,dA(v)
         \le C K_0 .
$$

 The last estimate sums [(19.4.27)](#equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors) over doubled tents starting at depth $1-|z|$. Continuity inside follows by cutting off the local logarithmic singularity uniformly on compact subsets and dominating the outer part by the same estimate at zero, up to a compact-dependent factor. By the logarithmic circle mean formula,

$$
-\mathcal D J(z)=\int_{\rho(z,v)<1/2}
               \log\!\frac{1/2}{\rho(z,v)}\,W_{r_3}(v)\,dA_h(v)
                       \ge c W_{r_2}(z).
$$

 Indeed $D(z,r_2)\subset D(v,r_3)$ for $\rho(z,v)<1/4$. The mean identity follows by centering and using the mean log modulus of a single Blaschke factor. All logarithmic kernels before subtraction are nonnegative and integrable here. Thus $\mathcal D(V-C_4J)\ge c_3\mathbf1_E$ for a fixed $C_4$.

Finally put

$$
T(z)=\sum_{c\ \mathrm{counted}}
                       -\log\max(1/8,\rho(z,c)).
$$

 A summand is harmonic on the radius-$1/2$ disk about $z$ if $\rho(z,c)>3/4$, by the triangle inequality. The bounded count already proved and the bound $\log 8$ per summand imply $\mathcal D T\ge-C_5\mathbf1_E$. Therefore $T+(C_5/c_3)(V-C_4J)$ has nonnegative $\mathcal D$. Its boundary upper limit is uniformly bounded since $T$ tends to zero at the circle for each finite instance. The same upper bound holds inside by the maximum principle for this average, adding a small positive multiple of $|z|^2$ to force a strictly positive increment before passing to zero. Boundedness of $V,J$ now bounds $T$, which dominates $\tfrac12\sum_c(1-\rho(z,c)^2)$. This proves [(19.4.37)](#equation-variable-products-and-a-limit-of-local-a-necessary-packing-bound-for-local).

The same obstruction applies if the choice of side is made on rectangles for $B=t=P$. Suppose two partitions of the indicated cost have for each rectangle meeting the diagonal a choice of side with one of the two alternatives there. Restrict to $x=y$ and multiply the two partition functions. Their products have bounded overlap and [(19.4.27)](#equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors), and each nonempty product support is contained in the corresponding diagonal intersection. The hypotheses of [(19.4.37)](#equation-variable-products-and-a-limit-of-local-a-necessary-packing-bound-for-local) hold on that disk. A choice of different sides on different rectangles does not escape this test.

**Refinements chosen separately on different labels.** The obstruction still holds for a bounded number of successive full-disk partition stages, where every new partition can depend on all earlier choices and only the terminal supports must have the alternatives. This includes the choices in [Proposition 19.4.2(iv)](#part-variable-products-and-a-limit-of-a-partition-selecting-the-factors)–[Proposition 19.4.2(v)](#part-variable-products-and-a-limit-of-division-on-each-primary-label). To prove this, write $(\theta_i)$ for the first partition and $(\varphi_{ik})_k$ for the partition chosen on label $i$. Suppose the latter satisfy [(19.4.27)](#equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors) at common cost $K_1$ with gradient sums $\sigma_i$. Threshold the first partition by replacing $\theta_i$ with

$$
\theta_i^*=\psi(\theta_i)/\sum_j\psi(\theta_j),\qquad
                  c=1/(2N),
$$

 using a smooth cutoff zero up to $c$ and one from $2c$ onward. The denominator is at least one, and the gradient sum is at most $C_N\sigma$. The products $\theta_i^*\varphi_{ik}$ have bounded overlap and smaller supports. Their gradient sum is bounded above by

<a id="equation-variable-products-and-a-limit-of-local-a-necessary-packing-bound-for-local-5"></a>

$$
C_N\sigma+\sum_i\mathbf1_{\{\theta_i\ge c\}}\sigma_i .
\tag{19.4.41}
$$

 The pointwise estimate is immediate. To prove the integral bound for the sum, take a dyadic arc $J$ of length at most $1/2$. For each $i$ select maximal dyadic $I\subseteq J$ whose upper box meets $\{\theta_i\ge c\}$. Each such box has a subset of angles in $I$ of length at least $c'|I|$ for which $\theta_i$ reaches $c/2$ at a depth at most $|J|$. Indeed at the witnessing radius apply the pointwise gradient estimate along the circle, using depth at least $|I|/2$. At each angle the sum over $i$ of the radial suprema up to depth $|J|$ is at most one plus the radial integral of $\sigma$, by the fundamental theorem of calculus from the deepest radius. Integrating over $J$ costs at most $C(1+K_0)|J|$, since the radii are at least $1/2$. The selected bases are disjoint for each $i$, so their total length summed over **all** $i$ is at most $C_{N,K_0}|J|$. On each selected tent spend $K_1|I|$ for its $\sigma_i$. These tents cover the required sets and give the bound. Larger tents follow by using the two half-circle tents and the pointwise bound for depths larger than $1/2$. Arbitrary arcs use dyadic covers.

This proves [(19.4.27)](#equation-variable-products-and-a-limit-of-local-a-partition-selecting-the-factors) for the product partition with constants depending only on the two sets of uniform constants. Iterate from the last stages. For successive choices on either axis of a rectangle, first restrict to the diagonal and apply the same argument to the resulting disk partitions. Thus even separately chosen refinements of bounded depth are covered by [(19.4.37)](#equation-variable-products-and-a-limit-of-local-a-necessary-packing-bound-for-local) on the diagonal. The proof would not give a uniform cost for unrestricted depth.

<a id="part-variable-products-and-a-limit-of-an-everywhere-nonconstant-product-escaping-the-partition-method"></a>

#### (viii) An everywhere nonconstant product escaping the partition method

Set

<a id="equation-variable-products-and-a-limit-of-local-an-everywhere-nonconstant-product-escaping-the"></a>

$$
P_0(z)=z,\qquad P_j(z)=P_{j-1}(z)\phi_{1-1/n_j}(z^{n_j})
\tag{19.4.42}
$$

 with odd $n_j$ chosen successively sufficiently large. There is a choice with

<a id="equation-variable-products-and-a-limit-of-local-an-everywhere-nonconstant-product-escaping-the-2"></a>

$$
\inf_{j,z\in\mathbb D}o_{P_j}(z,1/2)>0,\qquad
                 L_{P_j}(0)\le(1+j/2)^{-1}.
\tag{19.4.43}
$$

 Thus [(19.4.23)](#equation-variable-products-and-a-limit-of-local-uniform-graph-estimate-4) holds uniformly for **every** opposite side. Nevertheless no uniform partitions as in [Proposition 19.4.2(vii)](#part-variable-products-and-a-limit-of-a-necessary-packing-bound-for-local-replacements) exist, even allowing arbitrary lists selected after choosing each label. Indeed all critical points can be counted with the same oscillation threshold. By [(19.4.37)](#equation-variable-products-and-a-limit-of-local-a-necessary-packing-bound-for-local) and [(30.6.33)](cyclic-and-branched-covers.md#equation-optimal-averaging-into-the-model-commutant-the-critical-point-condition-for-uniform) their packing bound would give a uniform positive minimum length. This also rules out the diagonal rectangle version with $B=t=P_j$.

To prove [(19.4.43)](#equation-variable-products-and-a-limit-of-local-an-everywhere-nonconstant-product-escaping-the-2), for every $s>0$ with $s\le1$ fix $b_s>0$ such that $L_P(x)\ge s$ implies $o_P(x,1/2)\ge b_s$. [Theorem 30.7.7(ii)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-from-an-exact-level-to-a-full-tube) gives this with a radius depending on $s$, and any prescribed positive radius works by the same compactness argument. Indeed convergence to zero on the centered half disk forces any local normal limit to vanish on the entire disk.

Write $P=P_{j-1}$, $Q_n=P\phi_{1-1/n}(z^n)$. On $D(x,1/2)$ we have $1-|z|\ge c(1-|x|)$ for an absolute $c>0$, and $|P(z)|\le|z|$ by its zero at zero. For $n(1-|x|)\ge M$,

$$
\sup_{z\in D(x,1/2)}\rho(Q_n(z),-P(z))
       \le e^{-cM}+1/(cM).
$$

 First replace the power factor by $-(1-1/n)$, at distance $|z|^n$ before multiplication by $P$. Then use $\rho((1-1/n)P,P)\le 1/(n(1-|P|))$. Fix $M\ge1$ so the bound is below $b_{1/2}/4$.

For this fixed previous $P$, choose a boundary collar on which $L_P\ge1/2$. In that collar, when $n(1-|x|)\ge M$ the new oscillation is at least $b_{1/2}/2$ by the triangle inequality. When $n(1-|x|)<M$, take $n\ge2M$ and use [(19.4.10)](#equation-products-and-compositions-without-common-level-windows-a-sharp-evaluation-bound-for-products)–[(19.4.11)](#equation-products-and-compositions-without-common-level-windows-a-sharp-evaluation-bound-for-products-2) to get

$$
L_{Q_n}(x)\ge |x|^{2n}/4\ge e^{-4M}/4 .
$$

 Thus the collar oscillation is at least $e_*=\min(1/2,b_{1/2}/2,b_{e^{-4M}/4})>0$. Outside the collar the union of all the test disks has compact closure in $\mathbb D$, and $Q_n\to-P$ there. Choose $n=n_j$ large enough that the loss in oscillation there is at most $2^{-j-1} e_*$. This induction yields the common bound $e_*/2$ starting from $P_0$.

On the circle the angular derivatives add to

$$
|P_j'|=1+\sum_{i=1}^j
             \frac{n_i(1-(1-1/n_i)^2)}{|1-(1-1/n_i)z^{n_i}|^2}
                     \ge 1+j/2 .
$$

 The minimum principle for $|O_{P_j}|$, and $P_j(0)=0$, give the second estimate of [(19.4.43)](#equation-variable-products-and-a-limit-of-local-an-everywhere-nonconstant-product-escaping-the-2).

For a direct comparison with [Proposition 19.4.2(i)](#part-variable-products-and-a-limit-of-uniform-graph-estimate) one can require $\sum_i(1/n_i+2(3/4)^{n_i})<1/4$ while choosing the exponents. Then $|P_j(3/4)|>1/2$ for all $j$ by the same comparison with the constant $-(1-1/n_i)$. The first sum of [(19.4.21)](#equation-variable-products-and-a-limit-of-local-uniform-graph-estimate-2) in the displayed factorization diverges there. As $z\to-1$ radially, each $w_i$ for the postcomposed powers tends to its boundary derivative divided by the total derivative. Oddness gives individual derivatives $1/(2-1/n_i)$ at $-1$, so these ratios are comparable to $1/(j+1)$. All indices are active sufficiently close to $-1$, and both versions of the second sum are unbounded over this family.

**Scope.** The obstruction concerns a method of decomposing maps. It gives no lower bound on the actual cost of [(19.4.24)](#equation-variable-products-and-a-limit-of-local-uniform-graph-estimate-5). In particular the diagonal pairs from [(19.4.42)](#equation-variable-products-and-a-limit-of-local-an-everywhere-nonconstant-product-escaping-the) remain candidates for a uniform solution by a different method. For every point $v$ the fibers of $P_j=v$ themselves have bounded packing with multiplicity, by the proof of [(30.7.70)](cyclic-and-branched-covers.md#equation-one-regular-side-at-each-blaschke-level-from-an-exact-level-to-a-2) using the first bound of [(19.4.43)](#equation-variable-products-and-a-limit-of-local-an-everywhere-nonconstant-product-escaping-the-2) at all their roots. Thus one possibility is to combine choices on these moving fibers with uniform control of the dependence on $v$, without partitioning the input into the regular and packed-image alternatives. No conclusion for unrestricted [(19.4.23)](#equation-variable-products-and-a-limit-of-local-uniform-graph-estimate-4), uniform division for the full bidisk, or strictness at $S_z=1$ has been established here.

---

[Previous · Selection, composition and retractions](selection-composition-and-retractions.md) | [Next · Stochastic tests and representing laws](stochastic-tests-and-representing-laws.md)
