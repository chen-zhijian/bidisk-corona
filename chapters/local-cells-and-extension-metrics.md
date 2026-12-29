# Chapter 21. Local cells and extension metrics

[The bidisk corona problem](../README.md) · Volume IV. Analytic disks, interpolation and selection

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/analytic-selection.html#chapter-local-cells-and-extension-metrics) · [PDF](../books/analytic-selection.pdf#page=338) · [LaTeX](../books/analytic-selection.tex) · [Bibliography](../references.md)

Small affine cells reduce the size of any one local extension without automatically making different extensions compatible. The plurisubharmonic formulation puts the required compatibility into a uniform family of inequalities on finite jets. The examples test potential functions, diagonal metrics and permutation symmetry in related finite models.

- [§21.1 Norms on small affine cells](#section-norms-on-small-affine-cells)
- [§21.2 Curvature and Hartogs tests](#section-curvature-and-hartogs-tests)
- [§21.3 Convex supports and diagonal metrics on jet duals](#section-convex-supports-and-diagonal-metrics-on-jet-duals)
- [§21.4 A three-coordinate separator](#section-a-three-coordinate-separator)

<a id="section-norms-on-small-affine-cells"></a>

## 21.1. Norms on small affine cells

Two towers of disks retain the inverse cost. Passing to small cells leads to the finite jet formulation in [Criterion 21.1.3](#criterion-a-plurisubharmonic-extension-test-on-finite-jet-duals). This is an equivalence with a uniform extension assertion. No family with the required dimension-independent bound is constructed here.

<a id="proposition-exact-inverse-cost-on-two-ordered-towers-of-disks"></a>

### Proposition 21.1.1. Exact inverse cost on two ordered towers of disks

This gives the full limiting problem suggested by [Proposition 5.5.11](dual-tests-and-two-coordinate-trace-costs.md#proposition-a-hidden-high-power-breaks-the-free-jet-maximum-under). The two lengths below count **circles**, independently of the row length $m$. All algebras have the uniform norm. The exact cost limit and the comparison at a single cut are unconditional.

<a id="part-exact-inverse-cost-on-two-ordered-the-ordered-algebras"></a>

#### (i) The ordered algebras

For $d\ge1$, order $\mathbb Z^d$ by the sign of the last nonzero entry as in [Proposition 26.3.1](ordered-weights-and-exponents.md#proposition-scalar-mixed-tests-and-a-lexicographic-extremum). Write $\mathcal L_d$ for the continuous functions on $\mathbb T^d$ with frequencies nonnegative for this order, and $\mathcal A_{d,e}$ on $\mathbb T^d\times\mathbb T^e$ for the functions with frequencies nonnegative in **each** group. Product Fejér means give density of the allowed Laurent polynomials. Set $\mathcal L_0=\mathbb C$. The character space of $\mathcal L_d$ consists of disks with coordinates

<a id="equation-exact-inverse-cost-on-two-ordered-towers-the-ordered-algebras"></a>

$$
(x_1,\ldots,x_{i-1},a,0,\ldots,0),\qquad
            |x_l|=1,\quad |a|\le1,\quad 1\le i\le d .
\tag{21.1.1}
$$

 For evaluation, average away later variables, then extend analytically in variable $i$. This rule is contractive and multiplicative because the last positive index of a product cannot be canceled by another allowed index at that position with no later entries. Conversely the images of the coordinate functions in a character have modulus at most one. If $i$ is the first with modulus strictly less than one, every monomial with last index after $i$ factors off arbitrarily high powers of $x_i$ at unit norm. Its character value must vanish. In all remaining monomials any negative powers occur only in earlier unimodular coordinates, where multiplication by the compensating positive powers determines the value. The case with all coordinates unimodular is immediate by the same multiplication. For the product algebra the character space is the product of these spaces by density of sums of separated polynomials. Call a pair of the disks in [(21.1.1)](#equation-exact-inverse-cost-on-two-ordered-towers-the-ordered-algebras), with earlier phases fixed, a cell.

Let a row $Q$ in this product algebra obey $\delta\le|Q|\le1$ on **every closed cell**. It has an individual algebra inverse by the character test. Write $M_{\mathcal A}(Q)$ for the infimal uniform Euclidean norm of such columns. The same convention applies to one tower. Bounds only on the product of all the boundary circles would not suffice.

<a id="part-exact-inverse-cost-on-two-ordered-transfer-to-actual-parents-with-the-exact-limit"></a>

#### (ii) Transfer to actual parents, with the exact limit

For an allowed Laurent polynomial row write

$$
Q_N(z,w)=Q(z,z^N,\ldots,z^{N^{d-1}};\ w,w^N,\ldots,w^{N^{e-1}}).
$$

 Use the expression on the torus first. For all sufficiently large integers $N$ it is an actual polynomial since bounded indices keep their last sign under this substitution. Then

<a id="equation-exact-inverse-cost-on-two-ordered-towers-transfer-to-actual-parents-with-the"></a>

$$
\boxed{\quad
 \min_{\overline{\mathbb D}^2}|Q_N|\to\min_{\rm cells}|Q|,
 \quad \|Q_N\|\le\|Q\|,\qquad
                  M(Q_N)\to M_{\mathcal A}(Q).\quad}
\tag{21.1.2}
$$

 There is a one-coordinate version with disk costs.

For the lower limit of the gap, take convergent subsequences of the arguments on the right along points in the closed bidisk. If some coordinate has limiting modulus below one, all subsequent powers have limit zero. A monomial whose last index is after the first such coordinate vanishes in the limit: its total exponent is at least half the leading positive power for large $N$. Earlier negative powers when still needed are evaluated at arguments bounded away from zero. This proves convergence of the values to the character rule, including when an argument is zero. Conversely all the lists [(21.1.1)](#equation-exact-inverse-cost-on-two-ordered-towers-the-ordered-algebras) can be approximated simultaneously. In one group choose the radius with $r^{N^{i-1}}=|a|$ for $0<|a|<1$. For $a=0$ or $|a|=1$ replace $|a|$ by $\exp(-\sqrt N)$ or $\exp(-1/\sqrt N)$, respectively. The phases up to $i$ can approximate arbitrary prescribed phases as $N\to\infty$. Indeed their joint laws for the initial phase uniform tend to product Haar by testing any fixed Fourier index and using the last sign. Every fixed neighborhood of the requested tuple has positive limiting mass. This proves the gap claim. The upper bound on the norm follows on the torus.

For the upper limit of the cost approximate a near-optimal inverse by an allowed Laurent polynomial, substitute, and divide by the pairing, uniformly close to one by the torus estimate. For the reverse estimate we give a positive contraction. Let $k_L$ be the mass-one Fejér kernel of degree $L$, and average an algebra column $J(z,w)$ on the distinguished torus with weight

<a id="equation-exact-inverse-cost-on-two-ordered-towers-transfer-to-actual-parents-with-the-2"></a>

$$
\prod_{i=1}^d k_L(x_i\bar z^{N^{i-1}})
   \prod_{j=1}^e k_L(y_j\bar w^{N^{j-1}}).
\tag{21.1.3}
$$

 Denote the result by $V_{N,L}J(x,y)$. For $N>4(L+1)$ the mass is one by absence of nontrivial relations at those degrees. Analyticity of $J$ and the last sign put the result in $\mathcal A_{d,e}$. Each individual factor has expectation of $1-\Re(x_i\bar z^{N^{i-1}})$ equal to $1/(L+1)$ under the product weight, again by absence of relations, now through degree $L+1$. The same holds for the second group. Thus, for fixed $Q,d,e$, as $L\to\infty$ within this constraint,

<a id="equation-exact-inverse-cost-on-two-ordered-towers-transfer-to-actual-parents-with-the-3"></a>

$$
\|V_{N,L}(Q_N J)-Q\,V_{N,L}J\|
                                      \le o(1)\|J\|.
\tag{21.1.4}
$$

 Use uniform continuity of the torus polynomial and the sum of the squared chord distances. Apply to uniformly bounded near-inverses with exact pairing for $Q_N$, available by the upper limit. Divide by the pairing in $\mathcal A_{d,e}$. This proves [(21.1.2)](#equation-exact-inverse-cost-on-two-ordered-towers-transfer-to-actual-parents-with-the), without assuming any frequency bound on $J$.

In particular the uniform problem at all gaps for fixed length is equivalent to the same uniform problem, independently of $d,e$, on the ordered products. The forward implication uses polynomial approximation with arbitrarily small gap loss and rescaling, say to gap $\delta/2$, then [(21.1.2)](#equation-exact-inverse-cost-on-two-ordered-towers-transfer-to-actual-parents-with-the) and correction by the pairing. The reverse already includes $d=e=1$. On a single tower the disk corona theorem gives a uniform bound $K_\delta$ by this argument, independent of its length. In using the disk theorem, dilation and correction of the pairing pass the $H^\infty$ estimate to algebra columns.

<a id="part-exact-inverse-cost-on-two-ordered-a-single-cut-even-between-long-towers"></a>

#### (iii) A single cut, even between long towers

Fix $1\le p<d$. Separate $x=(\xi,t)$ into the first $p$ circles and the remaining $d-p$. Write $E$ for averaging all $t$-circles. It is a homomorphism on the larger algebra $\mathcal B=C(\mathbb T^p,\mathcal A_{d-p,e})$ and

<a id="equation-exact-inverse-cost-on-two-ordered-towers-a-single-cut-even-between-long"></a>

$$
\mathcal A_{d,e}
        =\{J\in\mathcal B:\ EJ\in\mathcal A_{p,e}\}.
\tag{21.1.5}
$$

 This follows directly by frequencies, including the requirement in the entire second coordinate group. Write

$$
M_0=M_{\mathcal A_{p,e}}(EQ),\qquad
    M_1=\sup_\xi M_{\mathcal A_{d-p,e}}(Q(\xi,\cdot,\cdot)).
$$

 For the latter all $\xi$ are on the torus. Then

<a id="equation-exact-inverse-cost-on-two-ordered-towers-a-single-cut-even-between-long-2"></a>

$$
\max(M_0,M_1)\le M_{\mathcal A}(Q)
                    \le M_1+ K_\delta(M_0+M_1) .
\tag{21.1.6}
$$

 Here $K_\delta$ can be taken to be a fixed one-tower inverse bound with slack. Indeed the lower tests are restrictions. Take $J_0$ in the earlier product of norm near $M_0$, and $H\in\mathcal B$ an inverse near $M_1$. Such a continuous selection with slack follows by local division by a near-one pairing on a neighborhood of each $\xi$, then a finite partition of unity in $\xi$ only. This also shows finiteness without assuming any uniform two-tower solution. Use the same selection for $T\in C(\mathbb T^p,\mathcal L_e)^m$ inverting $EQ$, with $\|T\|\le K_\delta$ by [Proposition 21.1.1(ii)](#part-exact-inverse-cost-on-two-ordered-transfer-to-actual-parents-with-the-exact-limit). With $\iota_Q$ exterior contraction set

$$
J=H+\iota_Q\big(T\wedge(J_0-EH)\big).
$$

 It still inverts $Q$ since $\iota_Q^2=0$. The difference $J_0-EH$ is in the kernel of $EQ$, and $(EQ)T=1$, so $EJ=J_0$. This proves membership by [(21.1.5)](#equation-exact-inverse-cost-on-two-ordered-towers-a-single-cut-even-between-long), and [(21.1.6)](#equation-exact-inverse-cost-on-two-ordered-towers-a-single-cut-even-between-long-2) follows from $\|\iota_Q\|\le|Q|$ on the exterior powers with their Euclidean norms.

In the example of [Proposition 5.5.11](dual-tests-and-two-coordinate-trace-costs.md#proposition-a-hidden-high-power-breaks-the-free-jet-maximum-under) with $d=2,e=1$, the large cost comes from the required lift of the trace, with a bounded upper cost on each later disk times the other variable. In general applying [(21.1.6)](#equation-exact-inverse-cost-on-two-ordered-towers-a-single-cut-even-between-long-2) along both axes bounds the full cost by a fixed factor times the maximum on the four rectangles of cells after two cuts. Iteration by halves still incurs a factor depending on the lengths. In particular [(21.1.6)](#equation-exact-inverse-cost-on-two-ordered-towers-a-single-cut-even-between-long-2) alone does not give the required estimate independent of the number of cells. One can ask whether one can reduce to cells with arbitrarily small oscillation and retain an arbitrary initial cost.

<a id="proposition-a-reduction-to-arbitrarily-small-affine-cells"></a>

### Proposition 21.1.2. A reduction to arbitrarily small affine cells

We remove the arbitrary bidisk problem on each individual cell of [Proposition 21.1.1](#proposition-exact-inverse-cost-on-two-ordered-towers-of-disks). The new problem is simultaneous compatibility on a product of two finite ordered towers, with a bound independent of their lengths. All statements here are unconditional. The parameters of the construction can depend on the original parent and its individual finite cost.

<a id="part-a-reduction-to-arbitrarily-small-affine-statement-and-the-compatibility-requirement"></a>

#### (i) Statement and the compatibility requirement

Use [(21.1.1)](#equation-exact-inverse-cost-on-two-ordered-towers-the-ordered-algebras) and the uniform algebra $\mathcal A_{n,n}$ on two groups of $n$ circles. On each group a nonzero frequency is positive when its last nonzero component is positive. The two frequency conditions are separate. Call an allowed Laurent polynomial **affine on the cells** if in each group every nonzero index in its support has last nonzero component equal to $1$. Equivalently each restriction after averaging later circles is affine separately in the two current disk variables. The earlier phases can still occur with negative indices. For an individual cell and fixed earlier phases, define oscillation by the supremum of the Euclidean difference over pairs of points of that closed bidisk.

Fix $m,\ 0<\delta'<\delta<1$. For **every** algebra row $F$ of length $m$ with $\delta\le |F|\le1$ on the closed bidisk and every $0<\epsilon<1$, there are $n$ and such an affine Laurent polynomial row $Q$ with

<a id="equation-a-reduction-to-arbitrarily-small-affine-cells-statement-and-the-compatibility-requirement"></a>

$$
\boxed{\quad
   \delta'\le|Q|\le1\text{ on every cell},\quad
   \sup_{\rm cells}\operatorname{osc} Q\le\epsilon,\quad
   (1-\epsilon)M(F)\le M_{\mathcal A_{n,n}}(Q)
                                \le(1+\epsilon)M(F) .\quad}
\tag{21.1.7}
$$

 The length is unchanged. In particular uniform inversion at every gap for length $m$ is equivalent to the following statement at every gap $b>0$ below one: for **some** $\eta_b>0$ and $K_b<\infty$, independent of $n$, all such cell-affine rows of gap $b$, upper bound one and oscillation at most $\eta_b$ have an inverse in the product algebra of norm at most $K_b$. The forward implication uses [(21.1.2)](#equation-exact-inverse-cost-on-two-ordered-towers-transfer-to-actual-parents-with-the) with a smaller gap, and the reverse uses [(21.1.7)](#equation-a-reduction-to-arbitrarily-small-affine-cells-statement-and-the-compatibility-requirement) with $b<\delta$.

Each individual cell with oscillation $<b/2$ has an inverse of norm at most $2/b$: take a constant unit column norming one value of the row, then divide by its pairing. These separate inverses need not agree. The required columns are continuous on the whole torus product, with no negative frequency in either ordered group. Equivalently the restrictions on the disks at every pair of levels must agree along their common boundaries and centers as prescribed by [(21.1.1)](#equation-exact-inverse-cost-on-two-ordered-towers-the-ordered-algebras). Only the row, not the inverse, has the frequency restriction to last component one.

<a id="part-a-reduction-to-arbitrarily-small-affine-a-positive-averaging-map"></a>

#### (ii) A positive averaging map

We first explain why many small steps can retain the cost. On $\mathbb T^n$ let $p\in\mathcal L_n$ have zero mean, $\|p\|<1$, with rotationally invariant distribution for product Haar. Use an independent copy $q$ on the other group. Put $s=1-\int |p|^2$. For any $J\in\mathcal A_{n,n}$ define on the original distinguished torus

$$
(\Phi J)(z,w)=\int J(x,y)
       \mathcal P_{p(x)}(z)\mathcal P_{q(y)}(w)\,dm_n(x)\,dm_n(y),
       \qquad \mathcal P_u(z)=\frac{1-|u|^2}{|z-u|^2}.
$$

 This is a contraction also for Euclidean columns, since the weight is a probability. Its output lies in the bidisk algebra. Indeed the Fourier coefficient at a negative first index $-k,\ k>0$, with $w$ still fixed, uses $\int J(x,y)p(x)^k dm_n(x)=0$ for every $y$. The average is a character in that group and $p$ has zero mean. The second direction is identical. Continuity holds for each finite construction and Fejér approximation finishes the assertion.

For every $|z|=1$,

$$
\int |z-p(x)|^2\mathcal P_{p(x)}(z)\,dm_n(x)=s .
$$

 The same holds in the other variable. Consequently for fixed continuous $F$, $Q^*=F(p,q)$, we have

<a id="equation-a-reduction-to-arbitrarily-small-affine-cells-a-positive-averaging-map"></a>

$$
\|\Phi(Q^*J)-F\Phi J\|\le \omega(s)\|J\|,\qquad \omega(s)\to0
                                                     \quad(s\downarrow0).
\tag{21.1.8}
$$

 For instance use the modulus of continuity at distance $s^{1/4}$ plus $4\|F\|\sqrt{s}$. Composition with $p,q$ sends the original algebra contractively to the product algebra by polynomial approximation. Thus

<a id="equation-a-reduction-to-arbitrarily-small-affine-cells-a-positive-averaging-map-2"></a>

$$
\frac{M(F)}{1+M(F)\omega(s)}\le M_{\mathcal A}(Q^*)\le M(F).
\tag{21.1.9}
$$

 For the lower bound apply [(21.1.8)](#equation-a-reduction-to-arbitrarily-small-affine-cells-a-positive-averaging-map) to any inverse, correcting by division by the pairing if $\omega(s)\|J\|<1$. Otherwise the claimed inequality is automatic. This uses a uniform approximation for arbitrary inverse columns, not only for polynomials of fixed degree.

<a id="part-a-reduction-to-arbitrarily-small-affine-keeping-just-the-first-power-at-each-step"></a>

#### (iii) Keeping just the first power at each step

Fix an integer $D\ge1$. We construct $p$ as above and $U_l\in\mathcal L_n,\ 1\le l\le D$, with only first powers at the last positive index, such that simultaneously

<a id="equation-a-reduction-to-arbitrarily-small-affine-cells-keeping-just-the-first-power-at"></a>

$$
s\to0,\qquad
       \max_{1\le l\le D}\|U_l-p^l\|\to0,\qquad
       \sup_{\text{one disk in (21.1.1)}}\operatorname{osc}p\to0.
\tag{21.1.10}
$$

 In particular the errors in the middle are uniform on all paths, even those of very small probability.

Take $0<h<1/2,\ 0<\rho<1$. Start at $p_0=U_{l,0}=0$. Write $R_{l,i}=p_i^l-U_{l,i}$, and choose a continuous $0\le\chi\le1$ equal to one on $[0,\rho/2]$ and zero on $[\rho,\infty)$. For independent circle variables $x_i$ set

<a id="equation-a-reduction-to-arbitrarily-small-affine-cells-keeping-just-the-first-power-at-2"></a>

$$
\begin{aligned}
   a_i&=h(1-|p_{i-1}|^2)\chi(\max_l |R_{l,i-1}|),\\
   p_i&=p_{i-1}+a_i x_i,\qquad
   U_{l,i}=U_{l,i-1}+l p_{i-1}^{l-1} a_i x_i .
 \end{aligned}
\tag{21.1.11}
$$

 All coefficients are continuous functions of earlier phases. This is allowed because multiplication by $x_i$ puts their frequencies in the positive cone. For each finite number of steps, $\|p_i\|<1$ by $r+h(1-r^2)<1$ for $0\le r<1$ and compactness. The distribution is rotationally invariant by rotating all phases together, which rotates $p_i$ by the same factor and $U_{l,i}$ by its $l$-th power. Its mean is zero. On any one disk for $p_n$, later increments average away, and the oscillation is at most $2h$.

The increments of $R_{l,i}$ are sums of powers $x_i^j,\ j\ge2$, with absolute value bounded by $C_D a_i^2$. Once the maximum reaches $\rho$ no further movement is possible, so

$$
\max_l\|R_{l,n}\|\le \rho+C_D h^2.
$$

 Orthogonality of the increments in second mean gives for every $i$

$$
\sum_{k\le i}\mathbb E a_k^2=\mathbb E|p_i|^2\le1,\qquad
       \max_l\mathbb E|R_{l,i}|^2\le C_D h^2 .
$$

 Thus at any given step the probability of $\chi<1$ is at most $C_D h^2/\rho^2$. For $s_i=1-\mathbb E|p_i|^2$, nonincreasing, we have

<a id="equation-a-reduction-to-arbitrarily-small-affine-cells-keeping-just-the-first-power-at-3"></a>

$$
s_{i-1}^2
       \le\mathbb E(1-|p_{i-1}|^2)^2
       \le h^{-2}\mathbb E a_i^2+C_D h^2/\rho^2,\qquad
       s_n^2\le(nh^2)^{-1}+C_D h^2/\rho^2 .
\tag{21.1.12}
$$

 For example let $\rho=\sqrt h,\ n=\lceil h^{-3}\rceil$ and $h\downarrow0$. This proves [(21.1.10)](#equation-a-reduction-to-arbitrarily-small-affine-cells-keeping-just-the-first-power-at) with $p=p_n,U_l=U_{l,n}$. Put $U_0=1$. Using the linear increment without controlling the previous errors would only bound a sum of size $O_D(nh^2)$ on exceptional paths. That estimate would be inadequate for the required uniform norm.

<a id="part-a-reduction-to-arbitrarily-small-affine-completion-and-tests"></a>

#### (iv) Completion and tests

Approximate $F$ uniformly by a polynomial $P=\sum_{k,l=0}^D c_{kl} z^k w^l$. For this fixed polynomial use the row $\sum c_{kl}U_k(x)U_l(y)$ with the same construction in both groups. Its distance from $P(p,q)$ tends to zero by [(21.1.10)](#equation-a-reduction-to-arbitrarily-small-affine-cells-keeping-just-the-first-power-at). Approximate by a product Fejér mean, retaining the first-power restriction. Denote the resulting Laurent polynomial by $Q'$. Its distance $v$ from $Q^*$ can be made arbitrarily small by choosing the polynomial first with sufficiently small error, then $h$ small, then the Fejér orders large. The distance holds on every cell by contractivity. The oscillation of $Q^*$ on each cell is bounded by the modulus of continuity of $F$ at $2\sqrt2 h$.

Take $Q=Q'/(1+v)$, with gap at least $(\delta-v)/(1+v)$. Its distance from $Q^*$ is at most $2v$. Reciprocal costs differ by at most the uniform distance: test an inverse of one row on the other and divide by the pairing if the distance times the norm is below one, then exchange the rows. Applying [(21.1.9)](#equation-a-reduction-to-arbitrarily-small-affine-cells-a-positive-averaging-map-2) proves [(21.1.7)](#equation-a-reduction-to-arbitrarily-small-affine-cells-statement-and-the-compatibility-requirement) since $M(F)$ is finite before all these choices. This last order matters for arbitrarily large $M(F)$. For comparison, without the first-power restriction we could take the exact composition $Q^*$ with no gap loss and no taper in [(21.1.11)](#equation-a-reduction-to-arbitrarily-small-affine-cells-keeping-just-the-first-power-at-2).

By [(21.1.2)](#equation-exact-inverse-cost-on-two-ordered-towers-transfer-to-actual-parents-with-the) these finite rows have realizations with asymptotically the same cost on genuine bidisks, with any further fixed gap slack. The test does not assert that the small degrees on individual cells give bounded total degree after substitution. A remaining question is how to choose compatible inverses using the conditional first powers in [(21.1.11)](#equation-a-reduction-to-arbitrarily-small-affine-cells-keeping-just-the-first-power-at-2). In particular, extension from one group of disks with values in the algebra of the other must respect all prescribed values at earlier phases.

<a id="criterion-a-plurisubharmonic-extension-test-on-finite-jet-duals"></a>

### Criterion 21.1.3. A plurisubharmonic extension test on finite jet duals

This gives an equivalent problem with ordinary finite-dimensional plurisubharmonic functions. It has a prescribed linear translation rule and one dimension-free constant. Necessity uses the ordered disk compatibility in [Proposition 21.1.1](#proposition-exact-inverse-cost-on-two-ordered-towers-of-disks). Sufficiency uses only ordinary disks and scalar and row trigonometric polynomials. No candidate with the required uniform constant is established here.

<a id="part-a-plurisubharmonic-extension-test-on-finite-formulation"></a>

#### (i) Formulation

Fix $m,\ 0<a<b<\infty$. Let $B=A(\mathbb D_w)$ with the uniform norm, and let $E_N\subset B^*$ be the span of the coefficient functionals at $0,\ldots,N-1$, $N\ge1$. All functionals are complex linear. Give $E_N^m$ the dual norm on **columns** in $B^m$ of uniform Euclidean norm at most one. For a row $f\in B^{1\times m}$ set

$$
(f\mu)(g)=\mu(fg),\qquad \mu\in E_N,\quad g\in B^m.
$$

 This is a row of coefficient functionals in $E_N^m$, with bilinear dependence on $f,\mu$. Let

$$
\Omega_D=\{f\text{ a row polynomial of degree }\le D:
                    a<|f(w)|<b\text{ for all }|w|\le1\}.
$$

The uniform bidisk theorem at all gaps for length $m$ is equivalent to the following for all $a,b$. There is $C=C(m,a,b)<\infty$, independent of $D\ge0,N\ge1$, and for each $D,N$ a finite plurisubharmonic $u$ on $\Omega_D\times E_N^m$ such that

<a id="equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation"></a>

$$
\boxed{\begin{aligned}
      &u(f,0)=0,\qquad
        u(f,\xi+f\mu)=u(f,\xi)+\Re\mu(1),\\
      & |u(f,\xi)-u(f,\eta)|\le C\|\xi-\eta\|,\qquad
        u(f,r\xi)=r u(f,\xi)\quad(r\ge0).
 \end{aligned}}
\tag{21.1.13}
$$

 A weaker equivalent condition is just $u(f,0)\ge0$ and

<a id="equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation-2"></a>

$$
u(f,\xi)\le H(f,\xi):=
       \inf_{\mu\in E_N}\big\{\Re\mu(1)+C\|\xi-f\mu\|\big\}.
\tag{21.1.14}
$$

 Indeed [(21.1.13)](#equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation) implies [(21.1.14)](#equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation-2). The direction to inversion uses only [(21.1.14)](#equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation-2). Both variables in plurisubharmonicity are essential in this argument.

<a id="part-a-plurisubharmonic-extension-test-on-finite-sufficiency-and-the-signs-in-the-annihilator"></a>

#### (ii) Sufficiency and the signs in the annihilator

Take a polynomial row $F(z,w)$ with $a<|F|<b$ on the closed bidisk, of degree at most $D$ in the second variable, and $f_z=F(z,\cdot)$. Let $l(z,w)$ be a scalar trigonometric polynomial and $V(z,w)$ a row trigonometric polynomial annihilating analytic columns in the bilinear Haar pairing. Its frequencies have first index strictly positive **or** second index strictly positive. For $z$ on the circle write $\mu_z$ and $\xi_z$ for the functionals in $w$ given by $l(z,\cdot)$ and $V(z,\cdot)$ respectively. Choose $N$ above all negative orders in $w$. Then $\mu_z\in E_N$ and $\xi_z\in E_N^m$. In $\xi_z$ all positive $w$-indices disappear, so it extends to an analytic polynomial in $z$ with value zero at zero. No analyticity of $\mu_z$ is required.

Use submean on $z\mapsto(f_z,\xi_z)$, lying strictly in the domain on the closed disk. By [(21.1.14)](#equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation-2)

$$
0\le\int_{\mathbb T}u(f_z,\xi_z)\,dm(z)
        \le\Re\int_{\mathbb T^2}l\,dm_2+
                              C\int_{\mathbb T^2}|V-lF|\,dm_2.
$$

 Rotating both polynomials yields

<a id="equation-a-plurisubharmonic-extension-test-on-finite-jet-sufficiency-and-the-signs-in-the"></a>

$$
\left|\int l\,dm_2\right|\le C\int|lF-V|\,dm_2.
\tag{21.1.15}
$$

 The functional $lF-V\mapsto\int l$ is therefore well-defined on this linear subspace of $L^1$. Extend with norm at most $C$, obtaining a bounded column $G$. All the $V$-tests make its negative Fourier indices vanish in both axes, and all the $l$-tests give $FG=1$. Product Poisson extension gives a bounded analytic inverse of norm at most $C$ by the Fourier identities. Dilate it and divide by the pairing to obtain algebra inverses with arbitrarily small norm slack, since $F$ is continuous. For general algebra data of gap $\delta$, approximate by polynomials with $a=\delta/2,\ b=2$ and correct by division once more. The same uniform bound follows by taking limits. For bounded holomorphic data use dilation of the data and normal families.

<a id="part-a-plurisubharmonic-extension-test-on-finite-the-envelope-from-ordered-disks"></a>

#### (iii) The envelope from ordered disks

Assume uniform inversion at all gaps for this length. There is $K$, depending only on $m,a,b$, such that every continuous ordered family $P\in\mathcal L_d(B^{1\times m})$ with all its [(21.1.1)](#equation-exact-inverse-cost-on-two-ordered-towers-the-ordered-algebras) values in $\Omega_D$ has an inverse of norm at most $K$ in $\mathcal A_{d,1}$, independently of $D,d$. Here a family has polynomial coefficients in $w$ of degree at most $D$. This is [Proposition 21.1.1(ii)](#part-exact-inverse-cost-on-two-ordered-transfer-to-actual-parents-with-the-exact-limit) after rescaling and allowing slack, including $d=0$. Take $C>K$. The function $H$ in [(21.1.14)](#equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation-2) is upper semicontinuous by its formula, lies between $-K\|\xi\|$ and $C\|\xi\|$, and has the translation, homogeneity and Lipschitz properties in [(21.1.13)](#equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation). For the lower bound use any disk inverse of norm at most $K$, pairing with $\xi-f\mu$.

Take

<a id="equation-a-plurisubharmonic-extension-test-on-finite-jet-the-envelope-from-ordered-disks"></a>

$$
u(f,\xi)=\inf_{d,P,W}\int_{\mathbb T^d} H(P(x),W(x))\,dm_d(x),
\tag{21.1.16}
$$

 where $P$ is as above, $W\in\mathcal L_d(E_N^m)$, and their Haar means are $f,\xi$. Allow constant families. Given an inverse $J$ as in the preceding paragraph,

$$
H(P(x),W(x))\ge\Re W(x)(J(x,\cdot)).
$$

 Indeed the inequality holds for every $\mu$ in the infimum. Averaging the right side gives $\Re\xi(J_{\rm av})\ge-K\|\xi\|$ because averaging is multiplicative on the ordered algebra, applied also to each of the first $N$ coefficients of the column. Thus $u$ is finite and $u(f,0)=0$. Translation by $P\mu$ has mean $f\mu$ and preserves admissibility of the second component. This gives the translation rule by reversing the change. Scaling $W$ and adding constant increments give the other properties in [(21.1.13)](#equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation). Upper semicontinuity follows by translating a fixed near-optimal family by small constants in the two variables. The image of its whole tower is compact in the open domain, and upper semicontinuity under integration follows from the local upper bound.

<a id="part-a-plurisubharmonic-extension-test-on-finite-submean-without-a-convexity-assumption-on-the-gap-domain"></a>

#### (iv) Submean without a convexity assumption on the gap domain

Take a complex affine disk $(f(t),\xi(t)),\ |t|\le1$ with image in the domain. Let $v(t)$ on the boundary be any continuous majorant of $u(f(t),\xi(t))$. Fix $\epsilon>0$. At each boundary point choose a family in [(21.1.16)](#equation-a-plurisubharmonic-extension-test-on-finite-jet-the-envelope-from-ordered-disks) with average at most $v(t)+\epsilon$. By the constant translations just used, this family translated to nearby centers has average $<v(t')+2\epsilon$ on a neighborhood, and remains admissible there. Use a finite such cover, partition the circle into finitely many consecutive arcs with each closed arc in a chosen neighborhood, and pad the families by unused last circles to a common length.

At the finitely many junctions we need continuity in the first phase. Every one of these families has a continuous deformation to its constant center keeping the mean and with image still in the original allowed set of values on the disks. First replace the last coordinate on the circle by radius $r$ times that coordinate using analytic extension, reducing $r$ from one to zero. At zero the last coordinate disappears. Then repeat with the previous coordinate. At every intermediate stage all earlier averages are unchanged, and the last surviving disks only shrink. This argument works for both components simultaneously, also after translating the centers as above. The deformations are continuous in the uniform norm by polynomial approximation. In small arcs immediately before each junction deform to the center, and immediately after it reverse the deformation for the next family. The values of $H$ there have a common upper bound since the number of chosen families is finite and the second components stay bounded. The contribution to excess over $v+2\epsilon$ can be made less than $\epsilon$ in total. Direct linear interpolation of two row families would not justify the gap.

This defines one longer ordered family, with the new first circle $t$. Indeed all later indices satisfy the order condition at fixed $t$, and the averages in the later variables are exactly $(f(t),\xi(t))$, analytic in $t$. The values in [(21.1.1)](#equation-exact-inverse-cost-on-two-ordered-towers-the-ordered-algebras) of its first component lie in $\Omega_D$ also on the first disk by hypothesis. It has the required center. Hence

$$
u(f(0),\xi(0))\le\int_{\mathbb T}v\,dm+3\epsilon .
$$

 Take continuous majorants decreasing to the bounded upper semicontinuous function on this compact circle and let $\epsilon\downarrow0$. This proves submean on all affine disks, hence plurisubharmonicity. In [Criterion 21.1.3(ii)](#part-a-plurisubharmonic-extension-test-on-finite-sufficiency-and-the-signs-in-the-annihilator) one can pass from this definition to submean on the polynomial curve by ordinary local convolution inside the domain: radially smoothed plurisubharmonic functions have positive semidefinite complex Hessian, pull back subharmonically, and converge pointwise with local bounds.

<a id="part-a-plurisubharmonic-extension-test-on-finite-tests-and-the-gap"></a>

#### (v) Tests and the gap

When $m=1$, $u(f,\xi)=\Re\xi(1/f)$ is pluriharmonic and gives the required constant $1/a$. For general $m$ on a region with one common analytic choice $g(f)$ of bounded disk inverses, $\Re\xi(g(f))$ also works. A disk inverse chosen separately for each $f$ gives neither the required submean nor the asserted regularity. For fixed $f$ the obstacle [(21.1.14)](#equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation-2) is convex in the real variables of $\xi$, but its infimum formula does not give joint plurisubharmonicity. A related question concerns a construction in local analytic frames, controlling their differences by a single plurisubharmonic term with uniform slope on the quotient by $f E_N$.

<a id="section-curvature-and-hartogs-tests"></a>

## 21.2. Curvature and Hartogs tests

The support of the whole set of inverses of bounded norm can fail the curvature test even with strict slack. Estimates on scalar increments give a different kind of information. Conditional exponential moments in one group of variables do not by themselves bound the supremum over all histories.

<a id="proposition-curvature-obstruction-for-a-scalar-inverse-budget"></a>

### Proposition 21.2.1. Curvature obstruction for a scalar inverse budget

An explicit test of [Criterion 21.1.3](#criterion-a-plurisubharmonic-extension-test-on-finite-jet-duals). Already on a family with a common constant inverse, the full support of the norm-bounded inverse set need not give a plurisubharmonic function. Varying the scalar budget smoothly does not fix this family with strict slack.

<a id="part-curvature-obstruction-for-a-scalar-inverse-a-pair-and-two-required-coefficients"></a>

#### (i) A pair and two required coefficients

Use $N\ge3$, a fixed real $r>0$, and $f_s=(r,s w)$ with $s$ in a neighborhood of zero. Take $a<r<b$ and the neighborhood small enough for [Criterion 21.1.3](#criterion-a-plurisubharmonic-extension-test-on-finite-jet-duals). Let $K=K(s)$ be any real $C^2$ function there, $K>1/r$. Write

$$
H_K(s,\xi)=\inf_{\mu\in E_N}
               \{\Re\mu(1)+K(s)\|\xi-f_s\mu\|\}.
$$

 Then $H_K$ is **not** jointly plurisubharmonic on that neighborhood times $E_N^2$. The same conclusion holds with any number of zero entries appended. In contrast $u(s,\xi)=\Re\xi((1/r,0)^T)$ is a pluriharmonic minorant satisfying [(21.1.13)](#equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation) on the family.

For the calculation write $J_2=r q$, and take functionals $\xi=\xi_{x,y}$ pairing with a column $J$ by $x q_0+y q_1$, where $q_j$ are Taylor coefficients. The expression $H_K$ is the maximum of $\Re\xi(J)$ on column jets at norm at most $K$ with $f_sJ=1\bmod w^N$. In fact on the real subspace $f_s E_N$ the prescribed functional $f_s\mu\mapsto\Re\mu(1)$ has norm at most $1/r$, by the constant inverse. The displayed infimum is its maximal extension at $\xi$ with norm at most $K$ by the real Hahn–Banach theorem. Real functionals are real parts of complex functionals and the dual of $E_N^2$ is the column quotient by $w^N B^2$, since $E_N^2$ is its full dual and it is finite dimensional. In this statement columns at the infimal quotient norm can be represented with arbitrarily small slack.

Put

$$
D=r^2+|s|^2,\quad c=\frac{\bar s}{rD},\quad
 R=\frac{\sqrt{D K^2-1}}{D},\quad b_0=c/R,\qquad
 L=R(1-|b_0|^2)=\frac{K^2-1/r^2}{\sqrt{D K^2-1}},\quad
 \beta=\bar b_0=\frac{s}{r\sqrt{D K^2-1}} .
$$

 In particular $|b_0|<1$. The possible two coefficients are exactly

<a id="equation-curvature-obstruction-for-a-scalar-inverse-budget-a-pair-and-two-required-coefficients"></a>

$$
q_0=L v,\qquad q_1=L(\beta v^2+u),\qquad
                |v|\le1,\quad |u|\le1-|v|^2 .
\tag{21.2.1}
$$

 First check sufficiency by taking a disk algebra contraction $h$ with $h(0)=v,\ h'(0)=u$ via the disk automorphism formula (constant if $|v|=1$). Put

$$
q=\frac{L h}{1-\beta w h},\qquad
        J=(1/r-s w q,r q)^T,\qquad
        (wq-c)/R=\frac{-b_0+w h}{1-\bar b_0 w h}.
$$

 On the circle $|J|^2=1/D+D|wq-c|^2\le K^2$, and $f_sJ=1$ exactly.

For necessity let $S$ be the shift truncated to degrees below $N$, and $T=q(S)$. On this space multiplication by the column jet contracts up to $K$, by lifting with slack, compressing in Hardy second norm and letting the slack vanish. For every vector $p$,

$$
\begin{aligned}
 K^2\|p\|^2
    &\ge\|p/r-s S T p\|^2+r^2\|T p\|^2\\
    &\ge \|p\|^2/D+D\|(S T-c I)p\|^2 .
 \end{aligned}
$$

 Thus $A=(S T-c I)/R$ is contractive, with constant coefficient $-b_0$. The matrix $(A+b_0 I)(I+\bar b_0 A)^{-1}$ is a contraction by subtracting the two squared norms before dividing. It is a polynomial in $S$ with zero constant coefficient. Its first two coefficients $v,u$ form the lower triangular matrix with diagonal $v,v$ and entry $u$ below it by restricting inputs to degrees $0,1$ and outputs to $1,2$. Hence $|u|\le1-|v|^2$ by the determinant test. Undoing the fraction proves [(21.2.1)](#equation-curvature-obstruction-for-a-scalar-inverse-budget-a-pair-and-two-required-coefficients). The need for degree two explains the condition $N\ge3$. Extra column entries may be ignored for the upper bound and set to zero for attainment.

<a id="part-curvature-obstruction-for-a-scalar-inverse-a-flat-direction-and-the-mixed-derivative"></a>

#### (ii) A flat direction and the mixed derivative

For $x$ near 1 and $y$ small, [(21.2.1)](#equation-curvature-obstruction-for-a-scalar-inverse-budget-a-pair-and-two-required-coefficients) gives

<a id="equation-curvature-obstruction-for-a-scalar-inverse-budget-a-flat-direction-and-the-mixed"></a>

$$
H_K(s,\xi_{x,y})=
             L(s)\max_{|v|=1}\Re(xv+y\beta(s)v^2).
\tag{21.2.2}
$$

 Indeed after maximizing over $u$ the expression inside the maximum on $|v|\le1$ has the additional term $|y|(1-|v|^2)$. An interior maximum is impossible since its derivative in the real direction is at least $\Re x-4|y|>0$.

Fix $s_0$ and any complex $t$. Use the affine disk

$$
s=s_0+z,\quad y=t z,\quad x=1-2\beta(s_0)t z .
$$

 The tangent derivative of the expression in [(21.2.2)](#equation-curvature-obstruction-for-a-scalar-inverse-budget-a-flat-direction-and-the-mixed) at $v=1$ is $O_t(|z|^2)$, since $x+2y\beta(s)=1+O_t(|z|^2)$. At zero the unique maximum is at 1 with second angular derivative $-1$. Uniform strict concavity on a small arc and a strict gap off it give a change of only $O_t(|z|^4)$ upon maximizing instead of using $v=1$. Consequently submean at zero, subtracting the center and dividing by squared radius, would imply

<a id="equation-curvature-obstruction-for-a-scalar-inverse-budget-a-flat-direction-and-the-mixed-2"></a>

$$
L_{s\bar s}(s_0)+
       \Re\big[t\,\big(L\beta_{\bar s}-\beta L_{\bar s}\big)(s_0)\big]\ge0 .
\tag{21.2.3}
$$

 The disk may be made as small as needed after fixing $t$. Thus joint plurisubharmonicity forces $\partial_{\bar s}(\beta/L)=0$. But

$$
\beta/L=\frac{s}{r(K(s)^2-1/r^2)} .
$$

 Off zero the real denominator must be constant in a punctured disk, hence $K$ is constant on the disk. Now $L$ has a strict maximum at zero there, with $L_{s\bar s}(0)<0$. This contradicts [(21.2.3)](#equation-curvature-obstruction-for-a-scalar-inverse-budget-a-flat-direction-and-the-mixed-2) with $t=0$.

The obstruction uses only the two lowest coefficients of the second component. It concerns the particular support function of **all** lifts inside a scalar norm budget, and says nothing against smaller families such as the exhibited constant section. A related question concerns a minorant with curvature in the directions where [(21.2.2)](#equation-curvature-obstruction-for-a-scalar-inverse-budget-a-flat-direction-and-the-mixed) is flat, while retaining a slope independent of the dimension in [(21.1.13)](#equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation).

<a id="proposition-a-hartogs-test-and-a-limit-on-uniform-curvature"></a>

### Proposition 21.2.2. A Hartogs test and a limit on uniform curvature

These are two necessary cautions in constructing [(21.1.13)](#equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation). The first fixes even the value of the disk row at zero. The second uses moving evaluations and analytic curves in the finite jet dual. Neither excludes the required plurisubharmonic functions.

<a id="part-a-hartogs-test-and-a-limit-odd-or-almost-odd-dependence"></a>

#### (i) Odd or almost odd dependence

Use length two, $a=1/32,\ b=1,\ D=1$. In [Criterion 21.1.3](#criterion-a-plurisubharmonic-extension-test-on-finite-jet-duals) restrict to

<a id="equation-a-hartogs-test-and-a-limit-on-odd-or-almost-odd-dependence"></a>

$$
f_{u,v}(w)=(r+u w,v w),\quad r=1/4,\qquad
     |u|,|v|<1/2,\quad
           (\,|u|<1/8\ \text{or}\ |v|>1/4\,).
\tag{21.2.4}
$$

 These rows belong to $\Omega_D$. The first component stays above $1/8$ in modulus if $|u|<1/8$ or $|w|\le1/4$. In the other case the second has modulus $>1/16$. The upper bound follows from $9/16+1/4<1$.

If a potential as in [(21.1.13)](#equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation) is odd in the jet variable on [(21.2.4)](#equation-a-hartogs-test-and-a-limit-on-odd-or-almost-odd-dependence), then

<a id="equation-a-hartogs-test-and-a-limit-on-odd-or-almost-odd-dependence-2"></a>

$$
C\ge4\,2^{N-1}.
\tag{21.2.5}
$$

 In fact its negative is also plurisubharmonic by changing the sign of that variable. It is pluriharmonic, and positive homogeneity and smoothness at zero give

$$
U(f,\xi)=\Re\xi(J(f))
$$

 for a column jet $J$ with norm at most $C$ in the quotient of [Proposition 21.2.1](#proposition-curvature-obstruction-for-a-scalar-inverse-budget). The jet coefficients are holomorphic in the parameters by the mixed derivative equations $\bar\partial_{u,v}\partial_\xi U=0$. The translation rule forces $fJ=1\bmod w^N$. At $v=0,\ |u|<1/8$, the coefficient of order $N-1$ in $J_1$ must equal $r^{-1}(-u/r)^{N-1}$. Average the same coefficient in $v$ on $|v|=3/8$. This gives a holomorphic function of $|u|<1/2$, bounded by $C$ since each individual coefficient is bounded by the quotient norm. It agrees with that polynomial on the small disk by the mean identity, hence on the entire disk. Taking radii up to $1/2$ proves [(21.2.5)](#equation-a-hartogs-test-and-a-limit-on-odd-or-almost-odd-dependence-2). This uses one explicit Cauchy average and requires no assertion about the global extension domain.

There is also an obstruction to asymptotic oddness at fixed $C$. Take $N_0$ with $4\,2^{N_0-1}>C$. No sequence at $N\ge N_0$ can have

$$
U(f,\xi)+U(f,-\xi)\longrightarrow0
$$

 locally uniformly on [(21.2.4)](#equation-a-hartogs-test-and-a-limit-on-odd-or-almost-odd-dependence) times the **fixed** $E_{N_0}^2$. The restriction to $E_{N_0}^2$ preserves the norm, homogeneity and translation rule because multiplication of the row into a functional of order below $N_0$ only uses those orders. Take a subsequential distributional limit on that finite-dimensional open set using $|U(f,\xi)|\le C\|\xi\|$ and local weak-star compactness. Its complex Hessian and the complex Hessian of its negative are positive semidefinite distributions. Thus the complex Hessian vanishes, so by harmonic regularity the limit is smooth and pluriharmonic. Homogeneity and the fixed translations pass to distributions by smooth changes of variables (the translation is triangular with determinant one). The bound holds everywhere by continuity. This would give [(21.2.5)](#equation-a-hartogs-test-and-a-limit-on-odd-or-almost-odd-dependence-2) at $N_0$, a contradiction. A construction cannot generally use a bounded holomorphic choice of the disk inverse after anchoring $f(0)$.

<a id="part-a-hartogs-test-and-a-limit-the-jet-dual-has-long-analytic-curves"></a>

#### (ii) The jet dual has long analytic curves

For each $N$, use the scalar dual norm of [Criterion 21.1.3](#criterion-a-plurisubharmonic-extension-test-on-finite-jet-duals). Suppose $R_N$ is real $C^2$ on $1/2<\|\eta\|<2$, bounded in absolute value by $C$ there, and with complex Hessian

<a id="equation-a-hartogs-test-and-a-limit-on-the-jet-dual-has-long-analytic"></a>

$$
\partial\bar\partial R_N(\eta)[v,\bar v]
                               \ge c_N\|v\|^2,\qquad c_N\ge0 .
\tag{21.2.6}
$$

 Then $c_N\le C' C/\log N$ for all sufficiently large $N$, with an absolute $C'$.

Indeed on $|z|\le r_N=1-N^{-1/2}$ take the polynomial curve

$$
e_N(z)(p)=\sum_{k=0}^{N-1}z^k\widehat p(k),\quad p\in B .
$$

 The errors compared with evaluation and its derivative are at most $\sum_{k\ge N}r_N^k$ and $\sum_{k\ge N} k r_N^{k-1}$, both tending to zero. Evaluation has norm one. Testing the derivative on the disk automorphism taking $z$ to zero gives derivative norm at least $1/(1-|z|^2)$. Consequently the curve is in the displayed annulus and $\|e_N'(z)\|\ge 1/(2(1-|z|^2))$ there. The circular mean of $R_N\circ e_N$ at radius $r_N$ minus the center value is at most $2C$. By Green's formula and [(21.2.6)](#equation-a-hartogs-test-and-a-limit-on-the-jet-dual-has-long-analytic) it is at least

$$
\frac{c_N}4\int_{|z|<r_N}
             \frac{\log(r_N^2/|z|^2)}{(1-|z|^2)^2}\,\frac{dA(z)}{\pi}
                       =\frac{c_N}4\log\frac1{1-r_N^2}.
$$

 The identity follows by differentiating $-\log(1-|z|^2)$. This proves the assertion.

For example on the constant row $(r,0)$, the direction of the second jet component is unaffected by the translation rule. A smooth bounded term there cannot supply uniform quadratic curvature in every such direction. This test concerns strong positive curvature, not merely nonnegativity. Moving evaluation has large derivative norm while the scalar disk corona theorem already controls any analytic substitution for the second variable. It is worth isolating which more general linear observations require new estimates.

<a id="proposition-scalar-disk-distances-for-a-single-operator-observation"></a>

### Proposition 21.2.3. Scalar disk distances for a single operator observation

This is an unconditional test at the original gap and length. The auxiliary functions must all use one linear operator. The proof of equality uses only smoothing, exterior contraction and a scalar weight. The last part proves a bound on a subclass independently of the number of terms.

<a id="part-scalar-disk-distances-for-a-single-a-scalar-test-including-the-condition-at-higher-lengths"></a>

#### (i) A scalar test, including the condition at higher lengths

Use a row $F$ of length $m\ge2$ with $\delta\le|F|\le1$ on the closed bidisk. Write $A$ for the bidisk algebra, $B=A(\mathbb D_w)$, $B_j=B(\bigwedge^j\mathbb C^m)$, $A_j$ similarly, and $X_j=C(\mathbb T_z,B_j)$. Use the usual Hilbert norms on exterior powers. Write $d=\iota_F$ for contraction by $F$, also on each fiber at $z$. Thus $d^2=0,\ \|d\|\le1$, and

$$
d(J\wedge U)=(FJ)U-J\wedge dU
$$

 for a column $J$. Write $K=K(m,\delta)$ for a disk algebra inverse bound with slack. Choose $G\in X_1$ with $FG=1,\ \|G\|\le K$ by local division starting from a frozen $z$ and a partition of unity in the boundary parameter $z$. Choose **any** individual algebra inverse $J$ of $F$, with no uniform assumption. Set

$$
R=G\wedge J\in X_2,\qquad dR=J-G .
$$

Use linear contractions $T:B_2\to A(\mathbb D_z)$, denoting evaluation by $T_z(v)=(Tv)(z)$. Impose

<a id="equation-scalar-disk-distances-for-a-single-operator-a-scalar-test-including-the-condition"></a>

$$
T_z(d_z U)=0\qquad(U\in B_3,\ |z|\le1).
\tag{21.2.7}
$$

 For $m=2$ there is no condition and these are just contractions between the two scalar disk algebras. Put

<a id="equation-scalar-disk-distances-for-a-single-operator-a-scalar-test-including-the-condition-2"></a>

$$
\begin{aligned}
 \mathcal D(F,G)
     &=\sup_T \operatorname{dist}_{C(\mathbb T_z)}
                    \big(z\mapsto T_z(R_z), A(\mathbb D_z)\big),\\
 \mathcal D(F,G)
     &=\operatorname{dist}_{X_2}\big(R,A_2+dX_3\big),\qquad
     M(F)-K\le\mathcal D(F,G)\le K M(F).
 \end{aligned}
\tag{21.2.8}
$$

 In particular a uniform upper bound for this **scalar** distance for all the operators suffices. We can restrict the supremum to $T_z$ norm-continuous into the dual on the closed disk. Constants do not depend on degrees. At $m=2$ one can even take finite-rank $T$ with $T_z$ polynomial in $z$, as checked below.

All operators give continuous functions on continuous sections by their common norm bound and weak continuity on each fixed input. On analytic sections the result is analytic by polynomial approximation. They kill $dX_3$. This proves one inequality for the distance equality. A change of inverse $J$ by an analytic kernel column $V$ changes $R$ by $J\wedge V+(G-J)\wedge V$. The second term is killed by $d$, hence is $d$ of its wedge on the left with $J$. Thus both distances are independent of $J$. Taking near-minimal $J$ gives the upper bound. For $U\in A_2,\ W\in X_3$, $J-dU$ is an algebra inverse, and equals $G+d(R-U-dW)$. This gives the lower bound.

<a id="part-scalar-disk-distances-for-a-single-keeping-through-dual-smoothing"></a>

#### (ii) Keeping [(21.2.7)](#equation-scalar-disk-distances-for-a-single-operator-a-scalar-test-including-the-condition) through dual smoothing

Take a functional $\Lambda$ on $X_2$ of norm at most one annihilating $A_2+dX_3$. Smooth just its first circle by the degree $n$ Fejér kernel $k_n$. In detail let

$$
\ell_n(t)(v)=\Lambda\big(z\mapsto k_n(t\bar z)v\big).
$$

 Then $\int \ell_n(t)(V_t)\,dm(t)\to\Lambda(V)$ for every $V\in X_2$, and is bounded by $\|V\|$. The dual-valued polynomial $\ell_n$ has only strictly positive powers of $t$, since constant and negative powers use nonnegative powers of $z$ in $\Lambda$. Moreover

<a id="equation-scalar-disk-distances-for-a-single-operator-keeping-through-dual-smoothing"></a>

$$
\int\|\ell_n(t)\|\,dm(t)\le1,\qquad
       \int\|\ell_n(t)d_t\|\,dm(t)\le
             \sup_{|z|=1}\int k_n(t\bar z)\|F_t-F_z\|_B\,dm(t)=o(1).
\tag{21.2.9}
$$

 Here and below the norm in $B$ for a row includes its Euclidean norm. For the latter integral test against continuous unit-ball sections of $B_3$. Inside $\Lambda$ replace $d_t$ by $d_t-d_z$, since the $d_z$ term is annihilated. Both estimates use that the integral of norms of a continuous dual-valued function is the supremum of the real pairing against continuous unit-ball sections. Local near-norming vectors and a partition of unity prove this fact.

Exactly correct the constraint using

$$
\ell'_n(t)(v)=\ell_n(t)\big(v-d_t(J_t\wedge v)\big)
                          =\ell_n(t)(J_t\wedge d_t v).
$$

 This is dual-norm analytic and continuous on the closed disk, vanishes at zero and kills $d_tB_3$. It differs in integrated norm from $\ell_n$ by at most $\|J\|o(1)=o(1)$ by [(21.2.9)](#equation-scalar-disk-distances-for-a-single-operator-keeping-through-dual-smoothing). Here the row and its possibly very expensive inverse are fixed **before** the smoothing limit.

Take an invertible scalar disk algebra function $h_n$ with

$$
|h_n(t)|\ge\|\ell'_n(t)\|,\qquad \int|h_n|\,dm\le1+o(1).
$$

 For instance approximate the logarithm of the norm plus a small positive floor, meaning $\log(\|\ell'_n\|+1/n)$, from above by a real trigonometric polynomial and exponentiate an analytic polynomial with that real part. Now $T_t=\ell'_n(t)/(t h_n(t))$ gives an allowed contraction, removing the singularity at zero. Thus

$$
\left|\int\ell'_n(t)(R_t)\,dm(t)\right|
       \le\|h_n\|_1\,\mathcal D(F,G)
$$

 because $t h_n(t)$ annihilates the disk algebra. Pass to the limit and take the Hahn–Banach supremum. This proves [(21.2.8)](#equation-scalar-disk-distances-for-a-single-operator-a-scalar-test-including-the-condition-2). For pairs no correction is required, and the resulting $T$ has finite rank. Apply Fejér means on its output to retain the contraction and get polynomial dependence, converging in operator norm for this finite-rank map.

<a id="part-scalar-disk-distances-for-a-single-a-subclass-and-a-larger-necessary-test-for-pairs"></a>

#### (iii) A subclass and a larger necessary test for pairs

Consider finitely many disk algebra maps $\psi_i$ from the closed disk into itself, with analytic covectors $a_i(z)$ on $\bigwedge^2\mathbb C^m$, continuous to the boundary, and

<a id="equation-scalar-disk-distances-for-a-single-operator-a-subclass-and-a-larger-necessary"></a>

$$
T_z(v)=\sum_i a_i(z)\big(v(\psi_i(z))\big),\qquad
                         \sup_{|z|\le1}\sum_i|a_i(z)|\le L .
\tag{21.2.10}
$$

 Suppose [(21.2.7)](#equation-scalar-disk-distances-for-a-single-operator-a-scalar-test-including-the-condition) holds. Then

<a id="equation-scalar-disk-distances-for-a-single-operator-a-subclass-and-a-larger-necessary-2"></a>

$$
\operatorname{dist}\big(z\mapsto T_z(R_z), A(\mathbb D_z)\big)
                                                    \le 2K^2 L .
\tag{21.2.11}
$$

 First group identical maps. At any interior point where the remaining values are distinct, polynomials of $w$ separate those points. Thus the individual $a_i(z)$ kill the image of contraction by $F(z,\psi_i(z))$ in degree three. By continuity this holds everywhere since the interior collisions of distinct maps are isolated. For each $i$ choose an analytic disk inverse $U_i$ of this restricted row with norm at most $K$. Abbreviate the restrictions of $G,J$ by $G_i,J_i$ on the boundary. Subtract the analytic term obtained by replacing $G_i$ by $U_i$ in the observation. The difference inside $a_i$ is

$$
(G_i-U_i)\wedge(J_i-U_i)+(G_i-U_i)\wedge U_i .
$$

 The first term is in the kernel of contraction and thus in its degree-three image by wedging with $U_i$. The second has norm at most $2K^2$, proving [(21.2.11)](#equation-scalar-disk-distances-for-a-single-operator-a-subclass-and-a-larger-necessary-2). All disk inverses here are selected on the actual restricted rows, whose gaps follow from the full bidisk gap.

For pairs, more is true of this particular $R$, identified with a scalar function. For every pair of disk algebra contractions $\phi,\psi$ with $\phi$ unimodular on the circle,

<a id="equation-scalar-disk-distances-for-a-single-operator-a-subclass-and-a-larger-necessary-3"></a>

$$
\operatorname{dist}\big(t\mapsto R(\phi(t),\psi(t)),
                                     A(\mathbb D_t)\big)\le 2K^2 .
\tag{21.2.12}
$$

 Use the same calculation on this disk. The first term is identically zero by the one-dimensional kernel. No extension of $G$ into the first disk is used. The graph case in [(21.2.10)](#equation-scalar-disk-distances-for-a-single-operator-a-subclass-and-a-larger-necessary) uses just $\phi(t)=t$.

The open issue is whether observations of the form [(21.2.10)](#equation-scalar-disk-distances-for-a-single-operator-a-subclass-and-a-larger-necessary), or a larger family including [(21.2.12)](#equation-scalar-disk-distances-for-a-single-operator-a-subclass-and-a-larger-necessary-3), control the whole distance in [(21.2.8)](#equation-scalar-disk-distances-for-a-single-operator-a-scalar-test-including-the-condition-2) on these particular exterior products. For pairs, a related problem for arbitrary $R\in C(\mathbb T_z,B)$ asks if these tests control distance to the bidisk algebra without using any row. One must distinguish the graph case from the tests with general first coordinate.

<a id="proposition-graphs-divided-differences-and-a-logarithmic-test"></a>

### Proposition 21.2.4. Graphs, divided differences and a logarithmic test

This test separates classes of observations in [Proposition 21.2.3](#proposition-scalar-disk-distances-for-a-single-operator-observation) for general symbols. The symbol giving the logarithm does **not** satisfy the necessary tests on actual pair inverses. We give a positive estimate for divided differences of actual pair data, including arbitrarily high order collisions.

<a id="part-graphs-divided-differences-and-a-logarithmic-the-symbol"></a>

#### (i) The symbol

For $0<\rho<1$ put

$$
Q_\rho(z,w)=-\log(1-\rho\bar z w),\qquad
             |z|=1,\quad |w|\le1,\qquad l_\rho=\log(1/(1-\rho)).
$$

 Use the branch given by the series at zero. In $X=C(\mathbb T_z,A(\mathbb D_w))$ its distance to $A=A(\mathbb D^2)$ is at least $l_\rho/2$, while for every disk algebra contraction $\psi$

<a id="equation-graphs-divided-differences-and-a-logarithmic-test-the-symbol"></a>

$$
\operatorname{dist}_{C(\mathbb T)}
            (Q_\rho(z,\psi(z)), A(\mathbb D_z))\le\pi .
\tag{21.2.13}
$$

 For the lower bound average over rotating $z,w$ by the same phase. The symbol is unchanged, and only the constant of an analytic approximant survives. The values at $w=0$ and $w=z$ differ by $l_\rho$. Independently, the disk algebra contraction

$$
(T p)(z)=\frac{p(z)-p(0)}{2z}
$$

 evaluated on the fibers gives $l_\rho/(2z)$, of disk distance $l_\rho/2$ by its first negative coefficient.

For [(21.2.13)](#equation-graphs-divided-differences-and-a-logarithmic-test-the-symbol), $z-\rho\psi(z)$ has one simple zero $a$ in the disk by Rouché, so it factors as $(z-a)H(z)$ with $H$ invertible in the disk algebra. It has a disk algebra logarithm, for instance by dilating and then correcting the small relative change. Thus modulo disk algebra functions the symbol on the graph is $-\log(1-a\bar z)$, by continuity up to a constant multiple of $2\pi i$. Subtract $-\log(1-\bar a z)$. The difference has modulus at most $\pi$, since $1-\bar a z$ is in the right half-plane. Consequently the entire family of analytic weighted sums [(21.2.10)](#equation-scalar-disk-distances-for-a-single-operator-a-subclass-and-a-larger-necessary) with pointwise absolute sum at most one gives distance at most $\pi$, by subtracting the corresponding weighted sum of analytic approximants.

<a id="part-graphs-divided-differences-and-a-logarithmic-general-analytic-disks-see-the-growth"></a>

#### (ii) General analytic disks see the growth

Let $v$ be a continuous unimodular function of $t\in\mathbb T$ equal to one exactly on a closed semicircle and with a continuous real argument. Then

$$
\frac{-\log(1-\rho v)}{l_\rho}\ \longrightarrow\
            {\bf1}_{\{v=1\}}\quad\text{in first mean}.
$$

 Use pointwise convergence and boundedness for $\rho$ close to one, since the real part before division is between $-\log 2$ and $l_\rho$ and the imaginary part is bounded. The first negative Fourier coefficient of the limit has modulus $1/\pi$.

Such $v$ is uniformly approximable by ratios $\psi/\phi$ of finite Blaschke products, allowing constants. Indeed approximate the real argument by a real trigonometric polynomial and write $i$ times this polynomial as $p-\bar p$ with $p$ analytic polynomial. Approximate $\exp p$ by a polynomial $h$ having no zeros on the closed disk. Then $h/\bar h=t^d/(\widetilde h/h)$ on the circle, with $d=\deg h$ and $\widetilde h(t)=t^d\overline{h(1/\bar t)}$. The denominator $\widetilde h/h$ is rational inner. For each $\rho$ choose the approximation sufficiently close **after** fixing $\rho$. This yields

<a id="equation-graphs-divided-differences-and-a-logarithmic-test-general-analytic-disks-see-the-growth"></a>

$$
\sup_{\phi,\psi}\operatorname{dist}\big(Q_\rho(\phi,\psi),A(\mathbb D)\big)
                                \ge (1/\pi-o(1))\,l_\rho .
\tag{21.2.14}
$$

 Here $\phi,\psi$ are both finite Blaschke products. Thus this symbol cannot be $R=G\wedge J$ in [Proposition 21.2.3](#proposition-scalar-disk-distances-for-a-single-operator-observation) at a fixed gap and uniform $\|G\|$ as $\rho\uparrow1$, by [(21.2.12)](#equation-scalar-disk-distances-for-a-single-operator-a-subclass-and-a-larger-necessary-3). No inference against the corona theorem follows.

<a id="part-graphs-divided-differences-and-a-logarithmic-permitting-a-common-divisor"></a>

#### (iii) Permitting a common divisor

For an actual pair $F$, let $\psi_1,\psi_2$ be disk algebra contractions, and $B$ a finite Blaschke product such that $\psi_1-\psi_2\in B A(\mathbb D)$. Abbreviate $F_i(z)=F(z,\psi_i(z))$ and likewise $G_i,J_i,R_i$ on the boundary. Then

<a id="equation-graphs-divided-differences-and-a-logarithmic-test-permitting-a-common-divisor"></a>

$$
\operatorname{dist}_{C(\mathbb T)}\left(
                        \frac{R_1-R_2}{B},A(\mathbb D)\right)
                                    \le C_\delta .
\tag{21.2.15}
$$

 There is no degree dependence. Indeed $F_1-F_2,\ J_1-J_2$ are divisible by $B$ by polynomial approximation and closedness of the inner ideal. Choose disk inverses $U_i$ of cost $K$ as in [Proposition 21.2.3](#proposition-scalar-disk-distances-for-a-single-operator-observation). Keep $U_1$, and replace $U_2$ by

$$
V_2=U_1+U_2(1-F_2U_1).
$$

 It solves the second equation, has norm at most $K+K(1+K)$, and agrees with $U_1$ modulo $B$. Thus $U_1\wedge J_1-V_2\wedge J_2$ is divisible by $B$. Subtract the quotient on the boundary. As in [Proposition 21.2.3(iii)](#part-scalar-disk-distances-for-a-single-a-subclass-and-a-larger-necessary-test-for-pairs) the two remaining terms are bounded by a fixed constant because the wedge of two kernel columns is zero. Division on the boundary costs one. This also handles in particular the observation $T$ of [Proposition 21.2.4(i)](#part-graphs-divided-differences-and-a-logarithmic-the-symbol).

The same replacement works for any number of graphs all congruent modulo the same $B$, with a fixed reference $U_1$, for analytic weights of pointwise absolute sum at most one whose sum is divisible by $B$. A related question concerns a shared denominator with general moment cancellations that do not require pairwise congruence.

<a id="proposition-scalar-increments-for-affine-extensions-of-pairs"></a>

### Proposition 21.2.5. Scalar increments for affine extensions of pairs

Consider pairs. We compute a scalar cost on the towers of [Proposition 21.1.1](#proposition-exact-inverse-cost-on-two-ordered-towers-of-disks)–[Proposition 21.1.2](#proposition-a-reduction-to-arbitrarily-small-affine-cells). Each summand uses a bounded inverse in just one group. The complete scalar sum need not have a uniform supremum estimate in this argument. It has an exponential moment in the other group conditionally after any prefix, centered at that prefix. This distinction matters for the measures detecting a large cost.

<a id="part-scalar-increments-for-affine-extensions-of-extension-and-the-remaining-distance"></a>

#### (i) Extension and the remaining distance

Use $F\in\mathcal A_{d,e}^{1\times 2}$ in [Proposition 21.1.1](#proposition-exact-inverse-cost-on-two-ordered-towers-of-disks), with $\delta\le |F|\le1$ on all cells. Denote the first group by $x_1,\ldots,x_d$ and the second by $y$. Assume first powers at the last positive index in the first group, and write $F_i$ for the average over $x_{i+1},\ldots,x_d$. Thus

$$
F_i=f_i+\Delta_i,\qquad f_i=F_{i-1},\qquad
          \Delta_i=x_i A_i(x_{<i},y),\qquad
                   \|A_i\|_\infty\le1/(2K).
$$

 Here $K\ge1$ is a common inverse bound with slack for one tower with gap $\delta$ ([Proposition 21.1.1(ii)](#part-exact-inverse-cost-on-two-ordered-transfer-to-actual-parents-with-the-exact-limit)). This small-step restriction still suffices at all gaps by [Proposition 21.1.2](#proposition-a-reduction-to-arbitrarily-small-affine-cells). Disk variables in the second group are also allowed by evaluation. Choose arbitrary $U_i$ continuous in the past $x_{<i}$, analytic in the second group, with $f_i U_i=1,\ |U_i|\le K$. Such choices follow by local division and partition of unity in the past. Choose an initial inverse $J_0(y)$ of $F_0$ with norm at most $K$.

For a row $f$ and columns use

$$
D_f=(-f_2,f_1)^{\mathsf T},\quad C_f=f^*/|f|^2,\qquad
    q(f,J)=\det(C_f,J).
$$

 If $fJ=1$, then $J=C_f+q(f,J)D_f$. Define

$$
d_i=q(F_i,U_i/(F_i U_i))-q(f_i,U_i),\quad
 S_0=q(F_0,J_0),\qquad S_i=S_0+\sum_{l\le i}d_l .
$$

 Everything here is evaluated on the product tori. The exact formula is

<a id="equation-scalar-increments-for-affine-extensions-of-pairs-extension-and-the-remaining-distance"></a>

$$
\boxed{\quad M_{\mathcal A}(F)=
  \inf_{H\in\mathcal A_{d,e}}
      \left\|\sqrt{|F|^{-2}+|F|^2 |S_d-H|^2}\right\|_\infty .\quad}
\tag{21.2.16}
$$

 In particular a uniform upper bound on the ordinary scalar distance of $\sum_i d_i$ to this product algebra for all such lengths of towers and each gap would give inversion for pairs. The converse also holds at all gaps, by [(21.1.2)](#equation-exact-inverse-cost-on-two-ordered-towers-transfer-to-actual-parents-with-the) and [(21.1.7)](#equation-a-reduction-to-arbitrarily-small-affine-cells-statement-and-the-compatibility-requirement) of [Proposition 21.1.1](#proposition-exact-inverse-cost-on-two-ordered-towers-of-disks)–[Proposition 21.1.2](#proposition-a-reduction-to-arbitrarily-small-affine-cells). The coefficient comparing the distance of $S_d$ with $M_{\mathcal A}$ in the necessary direction is at most $1/\delta$.

To prove the formula, recursively set

$$
J_i=\frac{U_i}{F_i U_i}
                    +D_{F_i}\det(U_i,J_{i-1}).
$$

 It inverts $F_i$. At $x_i=0$ it equals $J_{i-1}$, since $J_{i-1}-U_i=D_{f_i}\det(U_i,J_{i-1})$. All its positive powers in $x_i$ may have arbitrary earlier frequencies, and the second group is analytic throughout. Thus it belongs to the required algebra on each prefix. Taking the determinant against $C_{F_i}$ gives $q(F_i,J_i)=S_i$ by induction. Every other inverse differs by $D_F H$ with an algebra coefficient by taking its determinant against $J_d$. The two components in $C_F+q D_F$ are orthogonal. This proves [(21.2.16)](#equation-scalar-increments-for-affine-extensions-of-pairs-extension-and-the-remaining-distance). Equivalently $[J_i,D_{F_i}]$ completes the pair to a matrix of determinant one, with first row of its inverse equal to $F_i$.

Changing any $U_i$ to $V_i$ changes the summand by a member of the product algebra. More precisely

<a id="equation-scalar-increments-for-affine-extensions-of-pairs-extension-and-the-remaining-distance-2"></a>

$$
d_i(U_i)-d_i(V_i)
   =\det(V_i,U_i)\left(\frac1{(F_i U_i)(F_i V_i)}-1\right).
\tag{21.2.17}
$$

 The parentheses have zero constant at $x_i=0$. This check also explains why the old inverse, potentially very large, disappears from every summand.

<a id="part-scalar-increments-for-affine-extensions-of-exponential-moments-and-the-role-of-the-measure"></a>

#### (ii) Exponential moments and the role of the measure

Fix a point of the second group, and use independent Haar phases in the first. There are $c>0,C<\infty$, depending only on $\delta,K$, with

<a id="equation-scalar-increments-for-affine-extensions-of-pairs-exponential-moments-and-the-role-of"></a>

$$
\mathbb E\left[\exp\{c\max_{j\le l\le d}|S_l-S_j|\}
                            \mid x_{\le j}\right]\le C
\tag{21.2.18}
$$

 at all deterministic or stopping prefixes $j$. These estimates also hold at each fixed second-group character using the formulas with its evaluated data. There is no dependence on the number of stages.

Here are the expansion and proof. Temporarily omit the index on $f,\Delta,U$ and write $q=q(f,U)$. Uniform Taylor expansion gives

<a id="equation-scalar-increments-for-affine-extensions-of-pairs-exponential-moments-and-the-role-of-2"></a>

$$
d_i=-\frac{\overline{\det(f,\Delta)}}{|f|^4}
              -q\,\Delta(C_f+U)+O_{\delta,K}(|\Delta|^2).
\tag{21.2.19}
$$

 In the conjugated linear part the derivative of $|f|^{-2}$ combines with the numerator derivative using $fU=1$. For the analytic linear part the two terms come from $|f|^{-2}$ and $1/((f+\Delta)U)$. As a check at $f=(r,0)$, $r>0$, $U=(1/r,v)^{\mathsf T},\Delta=(0,t)$, the linear part is $-\bar t/r^3-v^2t/r$. On the segment of this Taylor expansion the norms of the rows are at least $\delta$ by the cell hypothesis, and the scalar denominator has modulus at least $1/2$, so the quadratic remainder is uniform.

The linear terms are martingale differences, bounded by $C|\Delta_i|$, with conditional second moments at most $C^2|A_i|^2$. The row martingale has terminal norm at most one, giving

$$
\mathbb E\big[\sum_{i>j}|\Delta_i|^2\mid x_{\le j}\big]
       =\mathbb E[|F_d|^2\mid x_{\le j}]-|F_j|^2\le1 .
$$

 In particular [(21.2.19)](#equation-scalar-increments-for-affine-extensions-of-pairs-exponential-moments-and-the-role-of-2), orthogonality and the second norm maximal inequality for the linear sum give a uniform conditional first moment bound $C_1$ for the maximum in [(21.2.18)](#equation-scalar-increments-for-affine-extensions-of-pairs-exponential-moments-and-the-role-of). Indeed the quadratic remainder costs at most a constant times the displayed sum. The increments $d_i$ themselves are uniformly bounded by $C_2$. Starting at any prefix, stop when the change from that prefix first exceeds $2C_1$, then begin again. The conditional probability of each further stop is at most $1/2$, and the change up to and including a stop is at most $2C_1+C_2$. The geometric bound on the number of stops proves [(21.2.18)](#equation-scalar-increments-for-affine-extensions-of-pairs-exponential-moments-and-the-role-of).

For instance, if an annihilator $\sigma$ of variation at most one is absolutely continuous against first Haar times **any** second-group probability $\beta$, of density modulus $p$, then

<a id="equation-scalar-increments-for-affine-extensions-of-pairs-exponential-moments-and-the-role-of-3"></a>

$$
\left|\int S_d\,d\sigma\right|\le
        C\left(1+\int p\log^+p\,dm_d\,d\beta\right).
\tag{21.2.20}
$$

 Use [(21.2.18)](#equation-scalar-increments-for-affine-extensions-of-pairs-exponential-moments-and-the-role-of), bounded $S_0$ and the scalar exponential Young inequality. No such uniform entropy control follows here for norming annihilators. Even if the first marginal of $|\sigma|$ is Haar, its conditional distribution given the second group can be singular. The proof conditions in the opposite order from what would be needed to ignore that dependence. A related question concerns a differential version in an actual disk, with a common analytic choice for all second coordinates and estimates tracking the variation of the row.

<a id="proposition-one-analytic-inverse-with-variance-control-at-every-center"></a>

### Proposition 21.2.6. One analytic inverse with variance control at every center

Consider pairs. This is a disk version of the scalar increment in [Proposition 21.2.5](#proposition-scalar-increments-for-affine-extensions-of-pairs). We obtain a single choice simultaneously for all second coordinates, with a local estimate at the scale of the variance of the actual row. The scalar component parallel to the kernel has a uniform bound on its mean oscillations. Its values themselves remain uncontrolled near the boundary.

<a id="part-one-analytic-inverse-with-variance-control-result"></a>

#### (i) Result

Let $F\in A(\mathbb D^2)^{1\times2}$, $\delta\le |F|\le1$ on the closed bidisk. Use Euclidean norms, normalized circle and area measures. Write $K$ for a disk inverse bound with slack, and prescribe any disk algebra inverse $J_0(w)$ of $F(0,w)$ of norm at most $K$. Below hold $w$ fixed and abbreviate $f(z)=F(z,w)$. Use

$$
C_f=f^*/|f|^2,\quad D_f=(-f_2,f_1)^{\mathsf T},\quad
 V_f(b)=\int_{\mathbb T}|f(\zeta)-f(b)|^2 P_b(\zeta)\,dm(\zeta),
 \quad \ell_b(z)=\log\left|\frac{1-\bar b z}{z-b}\right|^2 .
$$

 There is a column $g$ analytic in $z$ with values in the second disk algebra and continuous in $w\in\overline{\mathbb D}$ with values in $H^2_z$, satisfying

$$
Fg=1,\qquad g(0,w)=J_0(w).
$$

 Set $s=\det(C_f,g)$, so $g=C_f+sD_f$. This $s$ is a scalar function, unrelated to the notation for the slice threshold. For every $|w|\le1,\ b\in\mathbb D$,

<a id="equation-one-analytic-inverse-with-variance-control-at-result"></a>

$$
\boxed{\quad
 \int_{\mathbb D} (|\partial s|^2+|\bar\partial s|^2)\ell_b\,dA
   +\int_{\mathbb T}|s(\zeta)-s(b)|^2 P_b(\zeta)\,dm(\zeta)
                       \le C_\delta V_f(b).\quad}
\tag{21.2.21}
$$

 The derivatives are in $z$, the circle values are second norm traces. Constants allow the fixed choice of $K=K(\delta)$. Consequently

<a id="equation-one-analytic-inverse-with-variance-control-at-result-2"></a>

$$
\int_{\mathbb T}|g(\zeta)-g(b)|^2P_b\,dm
             \le C_\delta(1+|s(b)|^2) V_f(b) .
\tag{21.2.22}
$$

 Indeed $C_f$ is Lipschitz in the row on its bounded annulus, and one can write the difference of $sD_f$ with $s(b)$ multiplying the difference of the $D_f$'s. The right side of [(21.2.22)](#equation-one-analytic-inverse-with-variance-control-at-result-2) is bounded by $C_\delta V_f(0)$ at $b=0$. When $f$ is constant, $g$ stays equal to its prescribed initial value along that disk.

<a id="part-one-analytic-inverse-with-variance-control-a-uniformly-weighted-projection"></a>

#### (ii) A uniformly weighted projection

Let $d\tau(z)=(1-|z|^2)dA(z)$. The orthogonal projection $P$ onto the analytic functions in $L^2(\tau)$ has kernel $2/(1-z\bar u)^3$ by the monomial norms. Put

$$
d\tau_b=\frac{1-|b|^2}{|1-\bar b z|^2}\,d\tau
     =(1-|\beta_b(z)|^2)dA,\qquad
              \beta_b(z)=(z-b)/(1-\bar b z).
$$

 Then

<a id="equation-one-analytic-inverse-with-variance-control-at-a-uniformly-weighted-projection"></a>

$$
\|P a\|_{L^2(\tau_b)}\le C\|a\|_{L^2(\tau_b)},\qquad
     \int |v|^2\,d\tau_b\le\int |v|^2\ell_b\,dA
               \le2\int |v|^2\,d\tau_b\quad(v\ \text{analytic}).
\tag{21.2.23}
$$

 The first of the two integral comparisons holds for all $v$. For the last comparison change variables by the disk automorphism, absorbing its analytic Jacobian factor into $v$. At zero the squared monomial norms are $1/(j+1)^2$ for the logarithm and $1/((j+1)(j+2))$ for $\tau$.

Here is a direct check of the projection bound. Decompose into shells $E_j$ where $D_j\le|1-\bar b z|<2D_j,\ D_j=2^j(1-|b|),\ j\ge0$. Then $\tau(E_j)\le C D_j^3$, since the shell lies within distance $3D_j$ of the nearest boundary direction of $b$ and $1-|z|^2\le4D_j$. At $b=0$ just use the unweighted estimate. On shells at most two apart use ordinary contraction with the comparable weights. Between $E_l$ and $E_j$ three or more apart one has

$$
|1-z\bar u|\ge|z-u|\ge\big||1-\bar b z|-|1-\bar b u|\big|
                          \ge c\max(D_j,D_l) .
$$

 By the kernel, the unweighted block norm is at most $C(\min(D_j,D_l)/\max(D_j,D_l))^{3/2}$. The weight costs at most $2D_l/D_j$ from input $l$ to output $j$. Thus the block norms are bounded by $C2^{-|j-l|/2}$, summable on both indices. This proves [(21.2.23)](#equation-one-analytic-inverse-with-variance-control-at-a-uniformly-weighted-projection) with the same projection at every center.

<a id="part-one-analytic-inverse-with-variance-control-the-derivative-which-is-analytic-in-the-second-coordinate"></a>

#### (iii) The derivative which is analytic in the second coordinate

Choose a continuous $U$ on the closed bidisk, analytic in $w$, with $FU=1,\ |U|\le K$, by a partition of unity in the closed first disk after local division. Let $J$ be any algebra inverse with $J(0,w)=J_0(w)$. For that normalization subtract a multiple of $D_F$ with coefficient depending just on $w$, using the determinant at zero. For each $w$ put

$$
r=\det(C_f,J),\quad t=\det(C_f,U),\quad
    A=-t f'(C_f+U),\qquad B=-\frac{\overline{\det(f,f')}}{|f|^4}.
$$

 Although $A$ need not be analytic in $w$, we have

<a id="equation-one-analytic-inverse-with-variance-control-at-the-derivative-which-is-analytic-in"></a>

$$
\begin{aligned}
    &\bar\partial r=B,\qquad
                |A|+|B|\le C_\delta |f'|,\qquad
                |\partial B|\le C_\delta |f'|^2,\\
    &a=\partial r-A=\det(J,\partial J)
                             +\det(J,U) f'(J+U).
 \end{aligned}
\tag{21.2.24}
$$

 For the first equation differentiate $C_f$ and use $fJ=1$. For the second line, $\partial C_f=-C_f f'C_f$ with the scalar $f'C_f$ multiplying the column. Since $J=C_f+rD_f$ and $f\partial J=-f'J$,

$$
\partial r=\det(J,\partial J)-r f'(C_f+J).
$$

 Use $t-r=\det(J,U)$ and $t(C_f+U)-r(C_f+J)=(t-r)(U+J)$. In particular $a$ is analytic in $w$, with no derivative of the possibly rough $U$.

Take the analytic primitive $H$ in $z$ with $H'=Pa,\ H(0,w)=0$. Set

$$
g=J-D_f H,\qquad s=r-H .
$$

 This gives the exact equation and initial value, and

<a id="equation-one-analytic-inverse-with-variance-control-at-the-derivative-which-is-analytic-in-2"></a>

$$
\bar\partial s=B,\qquad P\partial s=P A.
\tag{21.2.25}
$$

 For this individual row $a\in L^2(\tau)$ continuously in $w$, analytically in its interior. Indeed $F,J$ are continuous in $w$ in disk algebra norm and their $z$-derivatives are continuous in $L^2(\tau)$ by [(21.2.23)](#equation-one-analytic-inverse-with-variance-control-at-a-uniformly-weighted-projection) or directly by monomials. Formula [(21.2.24)](#equation-one-analytic-inverse-with-variance-control-at-the-derivative-which-is-analytic-in) uses continuous bounded multipliers in $z$ analytic in $w$. The primitive with zero initial value is bounded from analytic $L^2(\tau)$ to $H^2$ by the same monomial computation. These facts give the claimed regularity, without using a uniform bound on $J$.

<a id="part-one-analytic-inverse-with-variance-control-energy-at-a-general-center"></a>

#### (iv) Energy at a general center

First suppose $F,J$ extend in $z$ to a larger disk at this $w$. Let $v$ solve $\partial\bar\partial v=\partial B$ with zero boundary values. One may take $v=r-P_{\rm harm}(r|_{\mathbb T})$. The Green formula with $\ell_b$ gives

<a id="equation-one-analytic-inverse-with-variance-control-at-energy-at-a-general-center"></a>

$$
|v(b)|\le C_\delta\int |f'|^2\ell_b\,dA=C_\delta V_f(b),
 \qquad
 \int (|\partial v|^2+|\bar\partial v|^2)\ell_b\,dA
                                                 \le C_\delta V_f(b).
\tag{21.2.26}
$$

 For the second inequality use the boundary zero identity on $|v|^2$, subtract $2\Re(\bar v\,\partial B)$ inside its Laplacian, and use the uniform bound from the first inequality. The factor for the normalized Laplacian $\partial\bar\partial$ with the displayed logarithm and normalized area is one.

Now $h=s-v$ is harmonic, with second norm traces and harmonic extension from them. Its two derivatives satisfy

$$
\partial h=P(A-\partial v),\qquad
           \bar\partial h=B-\bar\partial v .
$$

 Indeed $\partial h$ is analytic and belongs to $L^2(\tau)$, so use [(21.2.25)](#equation-one-analytic-inverse-with-variance-control-at-the-derivative-which-is-analytic-in-2). Equations [(21.2.23)](#equation-one-analytic-inverse-with-variance-control-at-a-uniformly-weighted-projection), [(21.2.24)](#equation-one-analytic-inverse-with-variance-control-at-the-derivative-which-is-analytic-in), [(21.2.26)](#equation-one-analytic-inverse-with-variance-control-at-energy-at-a-general-center) control the full energy of $h$ with $\ell_b$ by $C_\delta V_f(b)$. For the harmonic function that energy is exactly $\int|h(\zeta)-h(b)|^2P_b\,dm$, by Green or by the harmonic Fourier series after an automorphism. Add back $v$, using $v|_{\mathbb T}=0$ and $V_f(b)^2\le V_f(b)$. This proves [(21.2.21)](#equation-one-analytic-inverse-with-variance-control-at-result).

For general data apply the construction with $F(\rho z,w),J(\rho z,w),U(\rho z,w)$ and let $\rho\uparrow1$. The $a$'s converge in $L^2(\tau)$ at each fixed $w$, hence $H$ in $H^2$, and the derivatives converge locally. The energy follows by Fatou and the boundary term by second norm convergence for the fixed center. This finishes [(21.2.21)](#equation-one-analytic-inverse-with-variance-control-at-result) with the same choice of $g$ at every center.

<a id="part-one-analytic-inverse-with-variance-control-singular-testing-measures"></a>

#### (v) Singular testing measures

The construction permits replacing $A$ in [(21.2.24)](#equation-one-analytic-inverse-with-variance-control-at-the-derivative-which-is-analytic-in) by $A+L$ for any field $L$ analytic in $w$ with the needed continuity and $|L|\le C_\delta|f'|$. This follows by replacing $a$ by $a-L$. Arbitrary choices within the oscillation bounds can give unbounded boundary growth even on constant-direction rows. For example let $f=(r(z),0)$, $r(z)=c+d(1-z)^{i}$ in the open disk, with $0<de^{\pi/2}<c,\ c+de^{\pi/2}<1$. Use its dilates in the algebra. With $J=U=(1/r,0)^{\mathsf T}$ and $L(z)=1/(1-z)$, also dilated with the derivative factor, $|L|\le C|r'|$ and $P L=L$ on each dilation. The resulting $s$ is the primitive of this $L$ with zero initial value, diverging at 1 along the dilations. With $L=0$ it vanishes. Thus [(21.2.21)](#equation-one-analytic-inverse-with-variance-control-at-result) alone does not bound the chosen inverse. A remaining question is cancellation using the particular two-coordinate structure of [(21.2.24)](#equation-one-analytic-inverse-with-variance-control-at-the-derivative-which-is-analytic-in), or control of the correction in the singular measures testing the distance of $s$ to the algebra.

<a id="section-convex-supports-and-diagonal-metrics-on-jet-duals"></a>

## 21.3. Convex supports and diagonal metrics on jet duals

Finite shifts and degree-one rows give necessary tests for candidate convex supports on jet duals. In particular, [Proposition 21.3.7](#proposition-a-necessary-jump-in-diagonal-jet-metrics) excludes slowly varying bounded diagonal profiles within the stated construction, without needing a lower bound on the diagonal weights.

<a id="proposition-an-obstruction-to-boundary-pairing-potentials-on-jet-duals"></a>

### Proposition 21.3.1. An obstruction to boundary pairing potentials on jet duals

We return to the full problem via [(21.1.13)](#equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation)–[(21.1.14)](#equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation-2). The following test concerns pairs. It rules out a boundary inverse term with corrections made only from the induced maps on the observed jets. No obstruction to [(21.1.13)](#equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation) itself is claimed.

<a id="part-an-obstruction-to-boundary-pairing-potentials-proposed-correction"></a>

#### (i) Proposed correction

Write $B=A(\mathbb D_w)$, $E_N=\operatorname{span}\{e_0,\ldots,e_{N-1}\}\subset B^*$ with $e_j$ taking coefficient $j$. For $f=(f_1,f_2)$ on the gap domain of [Criterion 21.1.3](#criterion-a-plurisubharmonic-extension-test-on-finite-jet-duals) put

$$
D=(-f_2,f_1)^{\mathsf T},\quad p=f^*/|f|^2,\quad
           \eta(q)=\xi(Dq),\qquad \xi\in E_N^2 .
$$

 Thus $p$ is a boundary column and $\eta\in E_N$ does not change when $\xi$ is replaced by $\xi+f\mu$. Given a disk algebra inverse $J$ write on the circle $J=p+Dv$. For a representing measure $\tau$ of $\eta$, a natural term with the required translation law is

<a id="equation-an-obstruction-to-boundary-pairing-potentials-on-proposed-correction"></a>

$$
\Re\left(\xi(J)-\int v\,d\tau\right).
\tag{21.3.1}
$$

 It is independent of $J$ because a change of inverse is $Dq$ with $q\in B$, by elementary exterior division. Norm-minimizing representatives exist by Hahn–Banach. With such a choice [(21.3.1)](#equation-an-obstruction-to-boundary-pairing-potentials-on-proposed-correction) is bounded by $C\|\xi\|$ in absolute value: take a uniformly bounded disk inverse, use $\|v\|_\infty\le C$ and $\|\eta\|\le\|f\|_\infty\|\xi\|$. If the same representative is used under translations and scaled under positive scalings, the two corresponding identities in [(21.1.13)](#equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation) follow for this term. Neither Lipschitz dependence nor plurisubharmonicity follows from these observations.

Allow an additional arbitrary real term as well as a free choice of $\tau$, both depending on $\xi$ and **all** the truncated coefficients $[f]_N$ modulo $w^N$. This includes corrections based on the norms of an arbitrary list of $P(f)\eta$, with $P$ analytic polynomial, even when tensor powers of unbounded order are used. We claim that no such prescription makes [(21.3.1)](#equation-an-obstruction-to-boundary-pairing-potentials-on-proposed-correction) plus the additional term plurisubharmonic on every gap domain in [Criterion 21.1.3](#criterion-a-plurisubharmonic-extension-test-on-finite-jet-duals). In fact it fails for every $N$ at degree $2N$.

<a id="part-an-obstruction-to-boundary-pairing-potentials-a-forced-nonharmonic-coefficient"></a>

#### (ii) A forced nonharmonic coefficient

Fix $r=1/2$, $f=(r,b)$ with

$$
b=\alpha w^N+\beta w^{2N},\qquad
                      |\alpha|,|\beta|<1/16,\qquad
             \xi=(0,e_0/r).
$$

 These rows have gap $>1/4$ and upper bound $<1$. Here $\eta=e_0$, and $[f]_N=(r,0)$ is fixed. Thus $\tau$ and the additional term are constant in the parameters, and $\tau(\mathbb T)=1$. The inverse $J=(1/r,0)^{\mathsf T}$ gives

$$
v=-\frac{\bar b}{r(r^2+|b|^2)},\qquad
        \text{(21.3.1)}=\Re\int\frac{\bar b}{r(r^2+|b|^2)}\,d\tau .
$$

 After changing both parameters to their negatives the last function changes sign. Consequently plurisubharmonicity would make it pluriharmonic, since the parameter domain is symmetric and the discarded term constant. However the complex integrand has uniform expansion

$$
r^{-3}\bar b-r^{-5}b\bar b^2+O((|\alpha|+|\beta|)^5).
$$

 The coefficient of $\beta\bar\alpha^2$ in the real part of the integral is

$$
-1/(2r^5).
$$

 Indeed $w^{2N}\bar w^{2N}=1$ on the circle, and the conjugate summand has the opposite holomorphic and antiholomorphic degrees. This violates pluriharmonicity. No positivity, uniqueness, or smooth dependence of the representative is needed.

<a id="part-an-obstruction-to-boundary-pairing-potentials-implication-for-another-test"></a>

#### (iii) Implication for another test

For comparison, using just $\Re\xi(J)$ with this fixed inverse works on the example. Also the parameter-dependent expression $\Re\xi(J_f)$ for a choice of actual analytic inverses would have the correct translation law, but [Proposition 21.2.2](#proposition-a-hartogs-test-and-a-limit-on-uniform-curvature) rules out a uniform odd potential on the whole domain. The obstruction here is to the specified decomposition with [(21.3.1)](#equation-an-obstruction-to-boundary-pairing-potentials-on-proposed-correction): terms discarded above the jet level can combine with conjugates to create a low coefficient even at $N=1$.

One possible change is to work with the finite shift $S_N$ throughout, replacing the boundary pairing by a Hilbert-space right inverse $f(S_N)^*(f(S_N)f(S_N)^*)^{-1}$. The disk bound controls its operator norm and the above terms then disappear automatically. The dual norm in [(21.1.13)](#equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation) is a quotient of a first norm, so a mere Euclidean bound on a coefficient vector does not suffice. One possibility is to use a factorization of $\eta$ through two Hardy second-norm vectors and to keep track of the vertical derivatives when the factorization varies.

<a id="proposition-symmetric-finite-shift-coordinates-for-pair-potentials"></a>

### Proposition 21.3.2. Symmetric finite-shift coordinates for pair potentials

Consider [Criterion 21.1.3](#criterion-a-plurisubharmonic-extension-test-on-finite-jet-duals) with two entries. These formulas operate entirely inside the finite disk jets. The aim is to allow an operator metric in place of the scalar radius obstructed in [Proposition 21.2.1](#proposition-curvature-obstruction-for-a-scalar-inverse-budget). Existence of a metric passing the test is open here.

<a id="part-symmetric-finite-shift-coordinates-for-pair-coordinates-uniform-bounds-and-a-dual-test"></a>

#### (i) Coordinates, uniform bounds and a dual test

On the $N$-dimensional Hardy jet space $H$ take the shift $S$ modulo $w^N$ and let $\mathcal C$ reverse coefficients and conjugate. Use the inner product linear in the first argument, the symmetric complex bilinear form $[a,b]=\langle a,\mathcal C b\rangle$ and $T^\#=\mathcal C T^*\mathcal C$, with the corresponding entrywise operation and transposition on blocks. Both a multiplier $p(S)$ and its adjoint are symmetric under $\#$. Set

$$
F=(A,B)=(f_1(S),f_2(S)),\qquad D=(-B,A)^{\mathsf T},\qquad
  R=FF^*,\quad P=D^*D=R^\#,\qquad
                 Y=F^* R^{-1},\quad Z=P^{-1}D^* .
$$

 Work on the domains of [Criterion 21.1.3](#criterion-a-plurisubharmonic-extension-test-on-finite-jet-duals) with fixed gap $a_0>0$ and upper bound $b_0$ for the disk row. The disk corona bound gives a commuting column of norm $\le K$ solving $FG=I$, by compression of a disk inverse. Thus $R,P\ge K^{-2}I$; both are bounded above by $b_0^2 I$. The orthogonal decomposition is

$$
FY=I,\quad ZD=I,\quad YF+DZ=I.
$$

 Indeed $FD=0$ and the rank of the injective $D$ equals the nullity of $F$.

For any multiplier column $G$ solving $FG=I$ put

<a id="equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual"></a>

$$
T=ZG,\quad G=Y+DT,\qquad T^\#=T.
\tag{21.3.2}
$$

 To verify the symmetry write $J=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$. Then $Y^\# J=Z$, $D^\# J=-F$. Both $Y^\# JY=0$ and $D^\# JD=0$. Also $G^\# JG=0$ since the components commute and are $\#$-symmetric. Expanding gives $T-T^\#=0$. The possible $T$'s form an affine translate of the scalar multipliers $q(S)$, since all differences of commuting solutions are $Dq(S)$. This last fact follows by applying the exterior identity with any commuting inverse, or by comparing differences in the commutative ring modulo $w^N$.

Consider a Hermitian matrix $M=M(f)>0$ and the compact set of commuting solutions given by

<a id="equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-2"></a>

$$
\mathcal L_{M,T}(v):=
                 \langle Mv,v\rangle-\Re[v,Tv]\ge0
                                     \qquad(v\in H).
\tag{21.3.3}
$$

 Taking phases makes [(21.3.3)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-2) equivalent to $|[v,Tv]|\le\langle Mv,v\rangle$. By polarization it implies $\|T\|\le\|M\|$. In detail use the difference of the diagonal forms on $v+u,v-u$ and the parallelogram identity for unit $v,u$. Consequently if $\|M\|\le C$ uniformly in $N$, the jets of all these solutions have column multiplier norm $\le K+b_0 C$. This is their quotient norm for the disk, by the finite disk interpolation theorem, or one may use the following direct estimate with factor two for pairs. Each scalar multiplier of norm $\le L$ on the truncated shift has a disk lift with supremum $\le L$: scale to a strict contraction, remove its constant $c$ by the disk automorphism, and divide by $w$. The new truncated matrix of size $N-1$ is a contraction, since the old one with zero constant is its shift. Iterate and undo the automorphisms with an arbitrary final constant of modulus at most one. Dilation or the rational formulas with strict constants give algebra lifts with slack. Lift the two entries separately and allow the factor $\sqrt2$.

Suppose [(21.3.3)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-2) gives nonempty sets and their support

<a id="equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-3"></a>

$$
U(f,\xi)=\max_{G}\Re\xi(G),
                         \qquad \xi\in E_N^2
\tag{21.3.4}
$$

 is jointly plurisubharmonic. For uniformly bounded $M$ this suffices for the full pair problem at all gaps by [(21.1.13)](#equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation). Indeed the translation rule is immediate, $U(f,0)=0$, and the slope bound uses the preceding quotient estimate. Work at every $N$ and every polynomial degree of $f$; the constants may depend on the gap and upper bound. Individual jet solutions need not be lifts of exact disk solutions. As functionals only see coefficients below $N$, the jet equation suffices.

<a id="part-symmetric-finite-shift-coordinates-for-pair-factorization-of-the-dual-in-these-coordinates"></a>

#### (ii) Factorization of the dual in these coordinates

The use of Hilbert vectors in [(21.3.3)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-2) is compatible with the order-one norm in [(21.1.13)](#equation-a-plurisubharmonic-extension-test-on-finite-jet-formulation). For a scalar jet functional $\eta\in E_N$, one has

<a id="equation-symmetric-finite-shift-coordinates-for-pair-potentials-factorization-of-the-dual-in-these"></a>

$$
\|\eta\|=\inf\{\|u\|\|v\|:\ \eta(q)=[u,q(S)v]\},
\tag{21.3.5}
$$

 and also the same infimum of $\sum_j\|u_j\|^2$ over representations $\eta(q)=\sum_j[u_j,q(S)u_j]$. The lower bounds follow by testing contractions. For the first upper bound take a representing measure of variation $\|\eta\|$, smooth by a Fejér kernel and correct the finitely many coefficients to obtain an integrable trigonometric representative of norm $\le\|\eta\|+\epsilon$ with no powers less than $1-N$. Indeed the measure annihilates $w^n,\ n\ge N$, and errors on the finitely many remaining nonpositive frequencies tend to zero. Multiply the density by $w^{N-1}$. It becomes an analytic polynomial whose coefficient $N-1$ after multiplication by $q$ equals $\eta(q)$. Factor the polynomial into two Hardy second-norm functions by splitting its outer factor into two square roots and assigning its finite inner factor to one. The product of the two norms equals the first norm. Truncation below $N$ preserves the indicated coefficient. This proves [(21.3.5)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-factorization-of-the-dual-in-these). Rescale the two factors to equal norm and use $(u+v)/2$ and $i(u-v)/2$ to get the sum of two squares with the same cost. In particular discarding large Hilbert norms of raw coefficient vectors is legitimate only after a suitable factorization or another dual estimate.

<a id="part-symmetric-finite-shift-coordinates-for-pair-the-exact-first-variation"></a>

#### (iii) The exact first variation

On a holomorphic disk of rows and commuting solutions write a dot for the derivative in the parameter $s$, and

$$
L=\dot F Y,\qquad \Delta=\dot F D .
$$

 Then for some scalar jet multiplier $Q$

<a id="equation-symmetric-finite-shift-coordinates-for-pair-potentials-the-exact-first-variation"></a>

$$
\begin{aligned}
       \dot G&=-G\dot F G + D Q,\\
       \partial_s T &= Q-TL-L^\# T-T\Delta T,\\
       \partial_{\bar s} T &=-P^{-1}\Delta^*R^{-1}.
 \end{aligned}
\tag{21.3.6}
$$

 The first identity is exactly the differentiated product equation together with the commuting kernel description. Conversely any such first derivative can be realized locally by a holomorphic jet solution: take the candidate affine column and divide by its pairing, which is $I+O(s^2)$ at the base point. To differentiate $G=Y+DT$ use $Z\partial_s Y=0$ since $\partial_s Y=-Y\dot F Y$, and $Z\dot D=(\dot F Y)^\#$. Also $\partial_{\bar s}Y=(I-YF)\dot F^*R^{-1}$ and $Z\dot F^*=P^{-1}\Delta^*$. This proves [(21.3.6)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-the-exact-first-variation). The last term has the inverse metric on both sides, including its reversal.

A real null vector $v$ of the positive quadratic form [(21.3.3)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-2) satisfies

$$
Tv=\mathcal C M v .
$$

 Indeed differentiate the form in every real direction and use symmetry, then test the imaginary directions as well. At any such vector, vanishing of the first variation of [(21.3.3)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-2) along the disk is exactly

<a id="equation-symmetric-finite-shift-coordinates-for-pair-potentials-the-exact-first-variation-2"></a>

$$
\boxed{\quad
 [v,Qv]=2\langle(M_s+M L)v,v\rangle+
       [\mathcal C Mv,\Delta\,\mathcal C Mv]+
       [\mathcal C R^{-1}v,\Delta\,\mathcal C R^{-1}v].
 \quad}
\tag{21.3.7}
$$

 Here $M_s=\partial_s M$. This follows by substituting [(21.3.6)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-the-exact-first-variation) in $2\partial_s\mathcal L_{M,T}$, using $P^{-1}=(R^{-1})^\#$ and the null relation. All null directions must use the **same** $Q$. In particular this is a constraint on a quadratic form that has to factor through the coefficient products $v^2\bmod w^N$. It is necessary for a pointwise holomorphic lift through the boundary staying in the feasible sets, and is not asserted necessary for plurisubharmonicity of [(21.3.4)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-3) in isolation.

<a id="part-symmetric-finite-shift-coordinates-for-pair-a-sufficient-second-order-test"></a>

#### (iv) A sufficient second-order test

Here is one way of finishing [(21.3.4)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-3) if suitable matrices can be found. Assume $M$ is $C^2$, uniformly bounded above, and there is at each point a commuting solution with strict inequality in [(21.3.3)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-2) on the real unit sphere. For example a sufficiently large constant lower bound on $M$ gives the strict feasibility by a disk inverse and the estimate on $Z$. No dimension-free lower bound on the strict slack is needed in this test.

At each base solution, for every affine disk $f(s)$ through the row, suppose there is a first derivative as in [(21.3.6)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-the-exact-first-variation) satisfying [(21.3.7)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-the-exact-first-variation-2). Choose a local holomorphic solution $G(s)$ with that derivative. Write $\mathcal L(s)$ for the real symmetric matrix of [(21.3.3)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-2) on the underlying real Hilbert space. On $s=r e^{i\theta}$ write

$$
\mathcal L(s)=L_0+r L_1(\theta)+r^2 L_2(\theta)+o(r^2).
$$

 Let $K_0=\ker L_0$, $E$ its orthogonal projection, and $L_0^\dagger$ the inverse on the real orthogonal complement extended by zero on $K_0$. For a jet multiplier $Q_2$ write $H(Q_2)$ for the real matrix of $\Re[v,Q_2 v]$. It suffices to find bounded measurable scalar jet multipliers $Q_2(\theta)$ of mean zero with

<a id="equation-symmetric-finite-shift-coordinates-for-pair-potentials-a-sufficient-second-order-test"></a>

$$
E\big(L_2(\theta)-L_1(\theta)L_0^\dagger L_1(\theta)
                   -H(Q_2(\theta))\big)E\ \ge0
                                      \quad\text{a.e.}
\tag{21.3.8}
$$

 for some such choice of $G(s)$. Bounds on these coefficients may depend on the base point, disk, and $N$.

To check sufficiency replace $G(s)$ on the circle by $G(s)+r^2 D(s)Q_2(\theta)$. It still solves the equation and changes $T$ by exactly $r^2 Q_2(\theta)$. The restriction $E L_1 E$ is zero by [(21.3.7)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-the-exact-first-variation-2) and real polarization. Taking the Schur complement over $K_0^\perp$ in the real form, [(21.3.8)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-a-sufficient-second-order-test) implies that the negative part has norm $o(r^2)$ uniformly outside a null set. Indeed the complement block is uniformly positive for small $r$ and its inverse differs by $O(r)$ from the central inverse. If the complement is empty just use the kernel block. Correct the error by a convex mixture of weight $o(r^2)$ with a strict solution continued locally by division by its pairing. The continuation has uniform strict slack on this small disk. For the resulting feasible boundary columns, pairing with any affine dual disk $\xi(s)$ gives average real part $\Re\xi(0)(G(0))+o(r^2)$. The holomorphic part has exact mean value, and the first contribution of $Q_2$ vanishes by the mean-zero condition.

Take a maximizing $G(0)$ in [(21.3.4)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-3). The support is upper semicontinuous by compactness and the local bounds. The just-proved local submean inequality with error $o(r^2)$ gives subharmonicity on the affine disk. For example, subtract a harmonic majorant of the boundary on a smaller closed disk and add $\epsilon |s|^2$. A strict interior excess would force an interior maximum for small $\epsilon>0$, contradicting the averaged inequality there. This proves the required plurisubharmonicity, by testing all affine disks.

These conditions keep the scalar multiplier constraint in both variations. Replacing $Q$ by an arbitrary matrix ignores [(21.3.7)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-the-exact-first-variation-2) on products of two vectors with the same coefficient data. An immediate test is the two-dimensional shift with $f=(r,s w)$ and diagonal $M$. There the completed square in [(21.3.3)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-2) has one fixed off-multiplier entry; its dependence on the two diagonal weights can be computed exactly. This tests whether a family of operator metrics improves on the scalar radius of [Proposition 21.2.1](#proposition-curvature-obstruction-for-a-scalar-inverse-budget) even before passing to high degrees.

<a id="proposition-two-coefficient-metrics-and-the-geometric-progression-obstruction"></a>

### Proposition 21.3.3. Two-coefficient metrics and the geometric progression obstruction

We give an exact test for diagonal metrics in the smallest nontrivial pair model of [Proposition 21.3.2](#proposition-symmetric-finite-shift-coordinates-for-pair-potentials) and then a dimension obstruction. On this model the operator choice really can avoid the scalar-budget calculation of [Proposition 21.2.1](#proposition-curvature-obstruction-for-a-scalar-inverse-budget). No general metric is obtained.

<a id="part-two-coefficient-metrics-and-the-geometric-the-pair-and-two-coefficients"></a>

#### (i) The pair and two coefficients

Allow $r$ to be complex and nonzero, $s$ complex, and set

$$
f=(r,s w),\qquad d=|r|^2+|s|^2,\qquad c=\frac{\bar s}{r d}.
$$

 The solution jets in the notation of [Proposition 21.3.2](#proposition-symmetric-finite-shift-coordinates-for-pair-potentials) are

<a id="equation-two-coefficient-metrics-and-the-geometric-progression-the-pair-and-two-coefficients"></a>

$$
G=(r^{-1}I-sS q,\ r q)^{\mathsf T},\qquad
                           T=q-c S^*
\tag{21.3.9}
$$

 where $q$ denotes a multiplier $q(S)$. In fact $Z=P^{-1}(-\bar s S^*,\bar r I)$, with $P=|r|^2 I+|s|^2 S^*S$. This proves [(21.3.9)](#equation-two-coefficient-metrics-and-the-geometric-progression-the-pair-and-two-coefficients) for every $N$.

At $N=2$ take $M=\operatorname{diag}(a,b)$, $a,b>0$ of class $C^2$, with $b>|c|$. The condition [(21.3.3)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-2) is precisely

$$
\left\|\begin{pmatrix}
                 q_1/a&q_0/\sqrt{ab}\\ q_0/\sqrt{ab}&-c/b
                \end{pmatrix}\right\|\le1 .
$$

 This is the coefficient reversal in the bilinear form followed by real diagonal scaling. In parameter form it is

<a id="equation-two-coefficient-metrics-and-the-geometric-progression-the-pair-and-two-coefficients-2"></a>

$$
q_0=L v,\qquad q_1=\beta q_0^2+a(1-|v|^2)u,\qquad
          |v|,|u|\le1,\qquad
       L^2=\frac{a(b^2-|c|^2)}{b},\qquad
                     \beta=\frac{\bar c}{b^2-|c|^2}.
\tag{21.3.10}
$$

 For verification write $h=c/b,\ p=q_0/\sqrt{ab},\ z=q_1/a$. Positivity of identity minus the matrix adjoint times the matrix first gives $|p|^2\le1-|h|^2$. Its determinant condition then reads $|z-\bar h p^2/(1-|h|^2)|^2  \le(1-|p|^2/(1-|h|^2))^2$. At equality in the first condition the remaining diagonal entry is nonnegative by the stated center value. This proves both directions.

On any open parameter domain as above the support [(21.3.4)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-3) is jointly plurisubharmonic in the parameters and the dual variable if and only if

<a id="equation-two-coefficient-metrics-and-the-geometric-progression-the-pair-and-two-coefficients-3"></a>

$$
\boxed{\quad \beta\ \text{is holomorphic},\qquad
                      \log L,\ \log a\ \text{are plurisubharmonic}.\quad}
\tag{21.3.11}
$$

 The same assertion holds with $r$ fixed and $s$ varying. It suffices to test the support in dual coordinates $x q_0+y q_1$, since these arise by testing only $G_2/r$, and arbitrary dual inputs give a holomorphic scalar term plus such a test with holomorphic coefficients.

<a id="part-two-coefficient-metrics-and-the-geometric-necessity-and-sufficiency"></a>

#### (ii) Necessity and sufficiency

On the axes of the dual coordinates the supports are $L|x|$ and $a|y|$; the second uses $|\beta|L^2=a|c|/b<a$. Hence joint plurisubharmonicity forces the log conditions. For a positive $C^2$ radius $R$ one can see this on each affine disk by testing $R(s)|\exp(\lambda s)|$ with $\lambda$ canceling the first derivative of its logarithm at the center.

Near $x=1,y=0$ the support uses only $|v|=1$. Indeed after maximizing over $u$ the derivative in the real direction of $v$ in the interior is at least $L\Re x-2|y|(|\beta|L^2+a)>0$. Write $B=\beta L^2$. On any small parameter disk with center denoted by $s=0$ in local coordinates, set $y=t s,\ x=1-2B(0)t s/L(0)$ for an arbitrary complex $t$. The real angular derivative at $v=1$ of

$$
\Re(xL v+y B v^2)
$$

 is $O_t(|s|^2)$. There is a strict maximum at $1$ with negative second derivative at the center, so maximizing instead of fixing $v=1$ changes the value by $O_t(|s|^4)$ as in [Proposition 21.2.1](#proposition-curvature-obstruction-for-a-scalar-inverse-budget). The submean inequality therefore forces

$$
L_{s\bar s}+\Re[t(B_{\bar s}-2B L_{\bar s}/L)]
                                 \ge0
$$

 at the center. Since $t$ was arbitrary, $\partial_{\bar s}\beta=0$. All parameter directions are allowed, giving necessity.

Conversely put $p=q_1-\beta q_0^2$; feasibility is

$$
|q_0|^2/L^2+|p|/a\le1 .
$$

 On any parameter disk through a center choose a maximizing pair $q_0,p$ there. Multiply these two values by holomorphic exponentials with constant term one, whose real log moduli are the nonconstant harmonic terms through degree two of the Taylor expansions of $\log L,\log a$, respectively. Such exponentials exist by taking real parts of linear and quadratic polynomials. By the sign of the Laplacians, on radius $\epsilon$ the two ratios have increased by at most a factor $1+o(\epsilon^2)$ uniformly. Shrink both values on that circle by a common factor $1-o(\epsilon^2)$ if necessary. Before shrinking, $q_1=p+\beta q_0^2$ is holomorphic. Thus the average paired with any holomorphic dual disk is at least the central optimum up to $o(\epsilon^2)$. The local submean argument in [Proposition 21.3.2(iv)](#part-symmetric-finite-shift-coordinates-for-pair-a-sufficient-second-order-test) gives sufficiency.

<a id="part-two-coefficient-metrics-and-the-geometric-an-explicit-metric"></a>

#### (iii) An explicit metric

For any fixed $\kappa>0$, take

$$
b^2=|c|^2+\frac{\kappa}{|r|^2 d},\qquad
                          a=d b.
$$

 Then

$$
\beta=rs/\kappa,\qquad L^2=\kappa/|r|^2,\qquad
                  a^2=\frac{\kappa|r|^2+(\kappa+1)|s|^2}{|r|^2}.
$$

 These functions satisfy [(21.3.11)](#equation-two-coefficient-metrics-and-the-geometric-progression-the-pair-and-two-coefficients-3), and $a,b$ are bounded above and below on ranges with fixed positive lower bound on $|r|$ and upper bounds on $|r|,|s|$. In fact on connected open parameter sets the holomorphy condition alone forces the displayed formula for $b$ with some constant $\kappa>0$, since $\beta/(rs)$ is holomorphic and positive real off $s=0$. The remaining choice of $a$ supplies the log conditions.

This also gives the two-coefficient result for $f=(r+u w,s w)$ with all three parameters varying. Modulo $w^2$ this row is the preceding one multiplied by $C=I+(u/r)S$. Transform every solution to $G C^{-1}$, an analytic invertible change of variables. Then $Y$ becomes $Y C^{-1}$, $D$ becomes $D C$, $Z$ becomes $C^{-1} Z$, and $T$ becomes $C^{-1}T C^{-1}$. Thus use the new metric $(C^{-1})^* M C^{-1}$, since $C^\#=C$. The support is the old one evaluated on a holomorphic change of dual variables. This still fixes the line of the constant row, up to a fixed unitary change. A common holomorphic inverse modulo two coefficients exists in this chart anyway; the point here is the explicit shape that succeeds within [(21.3.3)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-2).

<a id="part-two-coefficient-metrics-and-the-geometric-geometric-weights-for-longer-jets"></a>

#### (iv) Geometric weights for longer jets

Fix $r>0$, let $s$ range in a disk about zero, and take $N\ge4$. Consider

$$
M_{jj}=a\gamma^j,\quad 0\le j<N,\qquad
                 m=a\gamma^{(N-1)/2},\qquad b=a\gamma^{N/2},
$$

 where $a,\gamma>0$ are $C^2$ functions of $s$ and $b>|c|$. The reversal and scaling in [Proposition 21.3.3(i)](#part-two-coefficient-metrics-and-the-geometric-the-pair-and-two-coefficients) now make [(21.3.3)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-2) equivalent to

$$
\|\widehat q(S)-(c/b) S^*\|\le1,\qquad
                         \widehat q_l=\gamma^{l/2}q_l/m.
$$

 Indeed the entry $i,j$ before reversal is scaled by $a^{-1}\gamma^{-(N-1-i+j)/2}$. The projection onto the first two coefficients has an exact formula. Put $h=c/b$. Then

$$
\widehat q_0=(1-|h|^2)v,\qquad
 \widehat q_1=(1-|h|^2)(\bar h v^2+(1-|v|^2)u),
                       \qquad |v|,|u|\le1.
$$

 For necessity the submatrix of rows $0,1,2$ and columns $1,2,3$ is the three-coefficient contraction for $-h+w\widehat q$. Apply the disk Schur algorithm twice. Conversely choose a disk contraction with these three initial coefficients, which exists by the same algorithm including the case $|v|=1$. Compress multiplication by its boundary values times $\bar w$ to $H$. This realizes all the required entries, allowing the higher coefficients to be chosen freely subject to the contraction.

Consequently the projection again has form [(21.3.10)](#equation-two-coefficient-metrics-and-the-geometric-progression-the-pair-and-two-coefficients-2), with the radius $a$ in the expression for $q_1$ replaced by $m\gamma^{-1/2}(1-|h|^2)$, and with

$$
L=m(1-|h|^2),\qquad
                         \beta=\bar c/(b^2-|c|^2).
$$

 The strict inequality for the second axis is unchanged. If [(21.3.4)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-3) is plurisubharmonic then so is its restriction to these two coefficients, forcing holomorphic $\beta$ and subharmonic $\log L$ by [Proposition 21.3.3(ii)](#part-two-coefficient-metrics-and-the-geometric-necessity-and-sufficiency). Therefore

$$
b^2=|c|^2+\kappa_N/(r^2d),\qquad
       L=\frac{\kappa_N}{r\sqrt{\kappa_N d+|s|^2}\sqrt\gamma}
$$

 for a constant $\kappa_N>0$. The submean inequality at zero at any fixed interior radius $R>0$ gives

<a id="equation-two-coefficient-metrics-and-the-geometric-progression-geometric-weights-for-longer-jets"></a>

$$
\int_{\mathbb T}\log\gamma(R\zeta)\,dm_{\mathbb T}(\zeta)
    \le \log\gamma(0)
      -\log\left(1+(1+1/\kappa_N)R^2/r^2\right).
\tag{21.3.12}
$$

 In particular somewhere on that circle or at the center the condition number of $M$ is at least $(1+R^2/r^2)^{(N-1)/2}$. Hence these geometric metrics cannot have simultaneous uniform upper and positive lower bounds. The strict feasibility condition $b>|c|$ follows also if one demands a strictly feasible solution in [(21.3.3)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-2).

In fact even the **upper bound alone** must grow exponentially. Let $C_N$ be the supremum of $\|M\|$ on the closed parameter disk of radius $R$, put $c_R=R/(r(r^2+R^2))$, and set $A=R^2/r^2$. On the boundary $b\ge c_R$. Since the first and last entries of $M$ are $b\gamma^{-N/2}$ and $b\gamma^{(N-2)/2}$, one has $C_N\ge c_R$ and $\gamma\ge(c_R/C_N)^{2/N}$ on the boundary. At zero one has $b(0)^2=\kappa_N/r^4$. Using the last entry there and then [(21.3.12)](#equation-two-coefficient-metrics-and-the-geometric-progression-geometric-weights-for-longer-jets) yields

<a id="equation-two-coefficient-metrics-and-the-geometric-progression-geometric-weights-for-longer-jets-2"></a>

$$
\begin{aligned}
   C_N^2 r^4
       &\ge\kappa_N\gamma(0)^{N-2}\\
       &\ge (c_R/C_N)^{2(N-2)/N}
                        \kappa_N (1+A+A/\kappa_N)^{N-2}\\
       &\ge(c_R/C_N)^2 A(1+A)^{N-3}.
 \end{aligned}
\tag{21.3.13}
$$

 This rules out the geometric metrics in [(21.3.3)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-2) with strict feasibility and uniformly bounded norm even if tiny eigenvalues are allowed. The conclusion leaves open different diagonal profiles, a change of the center in [(21.3.3)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-2), and supports constructed outside this model.

<a id="proposition-necessary-infinitesimal-tests-for-convex-jet-supports"></a>

### Proposition 21.3.4. Necessary infinitesimal tests for convex jet supports

We prove necessity of [(21.3.7)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-the-exact-first-variation-2) for the support in [Proposition 21.3.2](#proposition-symmetric-finite-shift-coordinates-for-pair-potentials) and of an averaged version of [(21.3.8)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-a-sufficient-second-order-test). In particular the correcting derivative cannot grow without bound along certain sequences of exposed points, even when the rank of the constraints changes. These statements are in finite dimension and do not assume an analytic selection defined on a neighborhood.

<a id="part-necessary-infinitesimal-tests-for-convex-jet-first-two-boundary-moments"></a>

#### (i) First two boundary moments

Let $s$ vary near zero in a complex disk. Suppose $K(s)$ is nonempty compact convex in a fixed finite-dimensional complex space, locally bounded with closed graph. Assume

$$
h(s,\xi)=\max_{q\in K(s)}\Re\xi(q)
$$

 is jointly plurisubharmonic. Given $q_0\in K(0)$ and a small radius $\epsilon>0$, there are measurable bounded $q_\theta\in K(\epsilon e^{i\theta})$ almost everywhere with

<a id="equation-necessary-infinitesimal-tests-for-convex-jet-supports-first-two-boundary-moments"></a>

$$
\mathbb E q_\theta=q_0,\qquad
                         \mathbb E e^{i\theta}q_\theta=0.
\tag{21.3.14}
$$

 Here and below $\mathbb E$ is normalized circle average. Indeed the set of such selections before imposing the moments is convex and weakly compact in the space of square-integrable vectors, by boundedness and norm closedness (take an almost everywhere convergent subsequence). It is nonempty and its support for tests $\xi+e^{i\theta}\eta$ equals the integral of the pointwise supports. To see the measurable choice directly, one can maximize over intersections with each of finitely many closed subcubes covering a bounding cube, keeping the first subcube attaining the full maximum and then repeating on nested subdivisions. For each fixed closed subcube the value, with empty value $-\infty$, is upper semicontinuous by compactness of the graph on the circle. This makes the choices measurable, and the nested cubes yield a maximizer. Separation of the compact set of moment pairs now gives [(21.3.14)](#equation-necessary-infinitesimal-tests-for-convex-jet-supports-first-two-boundary-moments), since the integral of the support dominates $\Re\xi(q_0)$ by submean with dual variable $\xi+(s/\epsilon)\eta$. No bound on the dual slope is needed.

<a id="part-necessary-infinitesimal-tests-for-convex-jet-application-to-the-finite-shift-form"></a>

#### (ii) Application to the finite shift form

Use $H,\mathcal C,[\ ,\ ],D,Y,Z,M,T$ as in [Proposition 21.3.2](#proposition-symmetric-finite-shift-coordinates-for-pair-potentials), with $M$ of class $C^2$ positive definite. Write $H(q)$ for the matrix over the underlying real Hilbert space of $\Re[v,q(S)v]$, distinguishing it from the space $H$ by its argument. Along any holomorphic disk of rows there is a local holomorphic commuting solution $G_*(s)$, by fixing a solution at the center and dividing by the nearby pairing. Then

$$
G=G_*(s)+D(s)q,\qquad T=T_*(s)+q,\qquad
                    T_*(s)=Z(s)G_*(s).
$$

 The support of feasible $q$'s is jointly plurisubharmonic if the support of $G$'s in [(21.3.4)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-3) is. Indeed $q$ is extracted by a holomorphic left inverse of $D(s)$ applied to $G-G_*(s)$; for $G_*=(g_1,g_2)^{\mathsf T}$ use $(-g_2,g_1)$. This only composes with a holomorphic dual map and adds a pluriharmonic function. The finite jet functionals provide the full dual. The graph is closed and locally bounded as required.

Let $L(s,q)$ be the real symmetric matrix of

$$
\langle M(s)v,v\rangle-\Re[v,(T_*(s)+q)v].
$$

 Take any feasible $q_0$, put $L_0=L(0,q_0)$, and let $E$ be the orthogonal projection onto the real null space of $L_0$. Then there exists a scalar multiplier $Q$ such that for

$$
L(s,q_0+sQ)=L_0+\epsilon L_1(\theta)+\epsilon^2 L_2(\theta)
                    +o(\epsilon^2),\qquad s=\epsilon e^{i\theta},
$$

 one has

<a id="equation-necessary-infinitesimal-tests-for-convex-jet-supports-application-to-the-finite-shift-form"></a>

$$
E L_1(\theta) E=0,\qquad
          E\,\mathbb E(L_2-L_1 L_0^\dagger L_1)\,E\ \ge0.
\tag{21.3.15}
$$

 The inverse $L_0^\dagger$ is taken on the real orthogonal complement of the null space and is zero on that space. In terms of $\dot G$ the first condition is exactly [(21.3.7)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-the-exact-first-variation-2) with its multiplier there obtained by writing $\dot G=-G\dot F G+D Q_{\rm SF}$. The chart derivative $Q$ in [(21.3.15)](#equation-necessary-infinitesimal-tests-for-convex-jet-supports-application-to-the-finite-shift-form) can differ from $Q_{\rm SF}$ by the known change of origin.

Moreover if there is a real null vector $v$ of norm $\le B$ whose constant coefficient satisfies $|v_0|\ge b>0$, one can take

<a id="equation-necessary-infinitesimal-tests-for-convex-jet-supports-application-to-the-finite-shift-form-2"></a>

$$
\|Q\|\le C(B,b) .
\tag{21.3.16}
$$

 The constant here can depend on $N$, the local data and their derivatives, but is independent of the feasible $q_0$ at this fixed center. In particular a small nonzero eigenvalue of $L_0$ cannot by itself require a large $Q$.

<a id="part-necessary-infinitesimal-tests-for-convex-jet-proof-by-projection-onto-the-first-harmonic"></a>

#### (iii) Proof by projection onto the first harmonic

Choose $q_\theta$ by [(21.3.14)](#equation-necessary-infinitesimal-tests-for-convex-jet-supports-first-two-boundary-moments) and put $L_\theta=L(s,q_\theta)$. The dependence on $q$ is real linear up to a term independent of $q$, whence

$$
0\le L_\theta\le C I,\qquad
       \mathbb E L_\theta=L_0+\epsilon^2 B_2+o(\epsilon^2),
       \qquad B_2=\partial_s\partial_{\bar s} L(s,q_0)|_0.
$$

 Consequently $\mathbb E\|L_\theta v\|^2\le C'\epsilon^2\|v\|^2$ on the null space, by $L_\theta^2\le C L_\theta$. These constants use local bounds independent of $q_0$. Also $\mathbb E\|E L_\theta E\|=O(\epsilon^2)$, by positivity and taking the real trace on that space.

Set $Q_\epsilon=\epsilon^{-1}\mathbb E e^{-i\theta}(q_\theta-q_0)$. By [(21.3.14)](#equation-necessary-infinitesimal-tests-for-convex-jet-supports-first-two-boundary-moments) the projection of $q_\theta-q_0$ onto both first harmonics is exactly $\epsilon e^{i\theta}Q_\epsilon$. After applying the real-linear map $H(\cdot)$ this identity persists for the real harmonic projection. Thus $H(Q_\epsilon)E$ and $H(iQ_\epsilon)E$ are bounded, by the estimate on $L_\theta E$ and smoothness of $L(s,q_0)$. Pass to a subsequence where both converge. The pair of limits is attained by some $Q$, by closedness of the range of a linear map in finite dimension. It follows that the first harmonic of $L_\theta E/\epsilon$ tends to $L_1(\theta)E$, and the estimate on the null compression gives $E L_1 E=0$.

If $v$ is as in [(21.3.16)](#equation-necessary-infinitesimal-tests-for-convex-jet-supports-application-to-the-finite-shift-form-2), boundedness of $H(Q_\epsilon)v$ bounds $\|Q_\epsilon(S)v\|$ since $H(Q_\epsilon)v=\mathcal C Q_\epsilon(S)v$ in the real Hilbert space. Multiplication by the polynomial with coefficients $v$ modulo $w^N$ has uniformly bounded inverse on this compact set of $v$'s. Hence $Q_\epsilon$ itself is bounded uniformly, proving [(21.3.16)](#equation-necessary-infinitesimal-tests-for-convex-jet-supports-application-to-the-finite-shift-form-2) by taking a subsequential limit.

To get the second condition, first note

$$
\mathbb E\langle L_\theta v,v\rangle_{\mathbb R}
           =\epsilon^2\langle B_2 v,v\rangle_{\mathbb R}
                             +o(\epsilon^2)
                       \qquad(v\in\ker L_0).
$$

 First suppose the null space contains a vector as in [(21.3.16)](#equation-necessary-infinitesimal-tests-for-convex-jet-supports-application-to-the-finite-shift-form-2). The invertibility argument applied to $(L_\theta-L_0)v$ for that vector gives $\mathbb E\|q_\theta-q_0\|^2=O(\epsilon^2)$. For every null vector $v$, average the nonnegative form of $L_\theta$ at $v+\epsilon u(\theta)$, with $u$ any fixed real first harmonic. The cross term uses only the first harmonic. In the last term one may replace $L_\theta$ by $L_0$ with error $o(1)$ before the factor $\epsilon^2$. Dividing by $\epsilon^2$ and taking the limit yields

<a id="equation-necessary-infinitesimal-tests-for-convex-jet-supports-proof-by-projection-onto-the-first"></a>

$$
\langle B_2 v,v\rangle_{\mathbb R}
          +\mathbb E\left(2\langle L_1 v,u\rangle_{\mathbb R}
                           +\langle L_0 u,u\rangle_{\mathbb R}\right)
                                    \ge0 .
\tag{21.3.17}
$$

 Here $B_2=\mathbb E L_2$. Taking $u(\theta)=-L_0^\dagger L_1(\theta)v$ proves [(21.3.15)](#equation-necessary-infinitesimal-tests-for-convex-jet-supports-application-to-the-finite-shift-form) in this case.

To cover arbitrary $q_0$, observe that every extreme point of the compact feasible set has some null vector with nonzero constant coefficient. Otherwise $H(w^{N-1})$ kills the whole null space, since its bilinear form tests the square of the constant coefficient. Small positive and negative increments in that last coefficient then preserve positivity by strict positivity on the complement. This contradicts extremality, including when the null space is zero.

Decompose $q_0$ into a finite convex combination of extreme points. This elementary finite-dimensional decomposition follows also by iterating the two endpoints of a chord inside the smallest face and then restricting to proper supporting faces. A null vector at $q_0$ is null at every contributing point by positivity. Use the same convex combination of the already chosen derivatives there. Both the first equality of [(21.3.15)](#equation-necessary-infinitesimal-tests-for-convex-jet-supports-application-to-the-finite-shift-form) on the common null space and [(21.3.17)](#equation-necessary-infinitesimal-tests-for-convex-jet-supports-proof-by-projection-onto-the-first) at every such $v,u$ persist by linearity, since the chart is fixed. Minimizing as above proves the second condition in [(21.3.15)](#equation-necessary-infinitesimal-tests-for-convex-jet-supports-application-to-the-finite-shift-form) in full generality.

<a id="part-necessary-infinitesimal-tests-for-convex-jet-when-the-averaged-test-suffices"></a>

#### (iv) When the averaged test suffices

If the restriction map $Q_2\mapsto E H(Q_2) E$ is onto the real symmetric forms on the null space at a particular point, [(21.3.15)](#equation-necessary-infinitesimal-tests-for-convex-jet-supports-application-to-the-finite-shift-form) there implies the condition [(21.3.8)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-a-sufficient-second-order-test) at that point. Apply a fixed linear right inverse to the oscillation of $E(L_2-L_1 L_0^\dagger L_1)E$ about its average. This gives a bounded mean-zero correction. The surjectivity is a statement about the products of null vectors modulo $w^N$; it is not assumed in the necessity proof. Together with the strict feasibility and smoothness assumptions of [Proposition 21.3.2](#proposition-symmetric-finite-shift-coordinates-for-pair-potentials) this provides a local test at these points.

A related application uses [(21.3.16)](#equation-necessary-infinitesimal-tests-for-convex-jet-supports-application-to-the-finite-shift-form-2) when the restriction map is about to lose rank. Solving the linear equalities with derivatives depending on a vanishing denominator would miss the uniform constraint at the fixed center.

<a id="proposition-an-obstruction-for-one-exceptional-diagonal-weight"></a>

### Proposition 21.3.5. An obstruction for one exceptional diagonal weight

With $N$ even, $N\ge6$, consider [Proposition 21.3.3](#proposition-two-coefficient-metrics-and-the-geometric-progression-obstruction)'s pair $f=(r,s w)$ for fixed $r>0$ and $s$ in any nonempty open disk. In [(21.3.3)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-2) use

$$
M=\operatorname{diag}(a,b,\ldots,b),
               \qquad a>0,\qquad b>|c|,\qquad
           c=\frac{\bar s}{r(r^2+|s|^2)} .
$$

 Here $a,b$ are real $C^2$ functions. **No such choice gives joint plurisubharmonicity of [(21.3.4)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-3)**, even allowing the weights to depend on $N$ with no uniform comparison. The condition $b>|c|$ is necessary for strict feasibility. This leaves open profiles with more independent entries and different centers. This pair has the common inverse $(1/r,0)^{\mathsf T}$ throughout.

<a id="part-an-obstruction-for-one-exceptional-diagonal-removing-the-fixed-shift"></a>

#### (i) Removing the fixed shift

Use the scalar multiplier $q$ of [(21.3.9)](#equation-two-coefficient-metrics-and-the-geometric-progression-the-pair-and-two-coefficients) so that $T=q-cS^*$. Set

$$
u=b-|c|^2/b,\qquad U=\operatorname{diag}(a,u,\ldots,u),
   \quad\beta=\bar c/(b^2-|c|^2),\qquad
     W=I+\beta S q,\quad l=q W^{-1}.
$$

 All powers are computed modulo $w^N$, writing the same symbol for a polynomial and its multiplier. This change is invertible with $q=l(I-\beta S l)^{-1}$. It need not be holomorphic in the parameter yet. We have

<a id="equation-an-obstruction-for-one-exceptional-diagonal-weight-removing-the-fixed-shift"></a>

$$
M-T^*(M^\#)^{-1}T
                     =W^*\big(U-l^*(U^\#)^{-1}l\big)W.
\tag{21.3.18}
$$

 Indeed the constant term is $U$, the cross term uses $\beta U S=\bar c S(M^\#)^{-1}$, and $(U^\#)^{-1}-|\beta|^2 S^* U S=(M^\#)^{-1}$. In particular [(21.3.3)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-2) is equivalent to

<a id="equation-an-obstruction-for-one-exceptional-diagonal-weight-removing-the-fixed-shift-2"></a>

$$
\langle Uv,v\rangle\ \ge\ \Re[v,l v]
                                      \quad(v\in H).
\tag{21.3.19}
$$

 For clarity, the original real condition is positivity of the complex block

$$
\begin{pmatrix} M&-T^*\\-T&M^\#\end{pmatrix}.
$$

 Its quadratic form on $(v,\mathcal C v)$ is twice the original real one. The block commutes with the real structure $(x,y)\mapsto(\mathcal C y,\mathcal C x)$, so positivity on the fixed real space gives positivity on the complexification. Eliminate the lower diagonal block and use [(21.3.18)](#equation-an-obstruction-for-one-exceptional-diagonal-weight-removing-the-fixed-shift) and the same argument for $U,l$.

<a id="part-an-obstruction-for-one-exceptional-diagonal-transfer-of-a-necessary-first-derivative"></a>

#### (ii) Transfer of a necessary first derivative

Suppose the support is jointly plurisubharmonic. For any feasible $q$ at $s=s_0$ vary $q(s)=q+(s-s_0)Q$ as in [(21.3.15)](#equation-necessary-infinitesimal-tests-for-convex-jet-supports-application-to-the-finite-shift-form). That result applies since $G_*(s)=(1/r,0)^{\mathsf T}$ is the origin of this chart. All real null vectors in the original condition have vanishing first variation, hence the same is true on the complex kernel of the block, by real polarization and the real structure. A null $v$ of [(21.3.19)](#equation-an-obstruction-for-one-exceptional-diagonal-weight-removing-the-fixed-shift-2) gives $x=W^{-1}v$ in the kernel of the left side of [(21.3.18)](#equation-an-obstruction-for-one-exceptional-diagonal-weight-removing-the-fixed-shift), and $(x,(M^\#)^{-1}T x)$ is null for the original block. Thus the first variation vanishes for the Schur complement at $x$, and, by [(21.3.18)](#equation-an-obstruction-for-one-exceptional-diagonal-weight-removing-the-fixed-shift), for the new Schur complement at $v$. In each elimination the derivatives of the varying vector contribute zero since it is null at the center. Reversing the elimination gives zero derivative in [(21.3.19)](#equation-an-obstruction-for-one-exceptional-diagonal-weight-removing-the-fixed-shift-2) at $v$. Equivalently,

<a id="equation-an-obstruction-for-one-exceptional-diagonal-weight-transfer-of-a-necessary-first-derivative"></a>

$$
[v,l_s v]+\overline{[v,l_{\bar s}v]}=2\langle U_s v,v\rangle,
       \qquad l_{\bar s}=-\beta_{\bar s} S l^2.
\tag{21.3.20}
$$

 These equations use the **same** $l_s$ for all null $v$ of the given solution.

When a sequence of such solutions at this fixed center admits bounded real null vectors for [(21.3.19)](#equation-an-obstruction-for-one-exceptional-diagonal-weight-removing-the-fixed-shift-2) with $v_0=1$, $l_s$ can be taken bounded along the sequence. Indeed $W^{-1}v$ has the same constant coefficient. By splitting the original complex block kernel vector above into real and imaginary parts with respect to the real structure, one obtains a real null vector whose first component has constant coefficient of modulus at least $1/2$. All vectors are bounded by compactness of the feasible set and the fixed-center formulas. Now apply [(21.3.16)](#equation-necessary-infinitesimal-tests-for-convex-jet-supports-application-to-the-finite-shift-form-2) to $Q$ and differentiate the finite formula for $l$.

<a id="part-an-obstruction-for-one-exceptional-diagonal-forcing-a-holomorphic-coefficient"></a>

#### (iii) Forcing a holomorphic coefficient

On the open region $a<u$, take $j=N/2$, $L=\sqrt{au}$, $l=L w^{N-1-j}$. This is feasible in [(21.3.19)](#equation-an-obstruction-for-one-exceptional-diagonal-weight-removing-the-fixed-shift-2). Its form pairs indices with sum $j$, at the two ends with product of weights $au=L^2$, and in the interior with product $u^2>L^2$. The vectors

$$
v=\lambda+(L/u)\bar\lambda w^j,
                         \qquad \lambda\in\mathbb C
$$

 are real null vectors (the parameter runs over a real plane). In the ring of jets $v^2$ has no $\bar\lambda^2$ term, whereas $S l^2=L^2 w^{N-1}$. In [(21.3.20)](#equation-an-obstruction-for-one-exceptional-diagonal-weight-transfer-of-a-necessary-first-derivative) the coefficient of $\bar\lambda^2$ therefore forces $\beta_{\bar s}=0$, since $U_s$ is diagonal. Thus $\beta$ is holomorphic on this region.

On any open region with $a\ge u$, the first two coefficients of $l$ range over

$$
l_0=u v,\qquad l_1=u(1-|v|^2)h,
                                               \quad |v|,|h|\le1.
$$

 In fact the submatrix of $l$ on input and output indices $1,\ldots,N-2$ has norm at most $u$ by [(21.3.18)](#equation-an-obstruction-for-one-exceptional-diagonal-weight-removing-the-fixed-shift)–[(21.3.19)](#equation-an-obstruction-for-one-exceptional-diagonal-weight-removing-the-fixed-shift-2), giving the necessity by the two-coefficient Schur condition. Every such pair extends to a disk function bounded by $u$, giving feasibility since $U\ge uI$. Hence $q_0=l_0,\ q_1=l_1+\beta q_0^2$ have the form tested in [Proposition 21.3.3(ii)](#part-two-coefficient-metrics-and-the-geometric-necessity-and-sufficiency), with $L=u$ and second radius $u$, since $|\beta|u=|c|/b<1$. Thus $\beta$ must be holomorphic there as well and $\log u$ must be subharmonic. Wherever $\beta$ is holomorphic on an open disk, as in [Proposition 21.3.3](#proposition-two-coefficient-metrics-and-the-geometric-progression-obstruction),

<a id="equation-an-obstruction-for-one-exceptional-diagonal-weight-forcing-a-holomorphic-coefficient"></a>

$$
b^2=|c|^2+\frac{\kappa}{r^2(r^2+|s|^2)},\qquad
        u=\frac{\kappa}{r\sqrt{\kappa r^2+(\kappa+1)|s|^2}},
                            \qquad\kappa>0\ \text{constant}.
\tag{21.3.21}
$$

 This follows also by constancy of the holomorphic real quotient $\beta/(rs)$ off zero. Thus $\log u$ is strictly superharmonic. This rules out the open regions $a\ge u$; it remains to rule out $a<u$.

<a id="part-an-obstruction-for-one-exceptional-diagonal-a-degenerating-plane-of-null-vectors"></a>

#### (iv) A degenerating plane of null vectors

Fix a center in $a<u$ and choose an integer $k$ with $2k<N\le3k$, for example $\lceil N/3\rceil$ for the even dimensions in question. For small real $t\ne0$ define real numbers $p,z$ by

$$
a=\frac{t^2 u}{u^2-p^2}+\frac{p^2}{u},\qquad
                 z=-\frac{t^2p}{u^2-p^2},\qquad p\longrightarrow\sqrt{au}.
$$

 The positive branch exists by the implicit function theorem and $p<u$. Take $l$ with only the following three potentially nonzero coefficients:

$$
l_{N-1}=z,\qquad l_{N-1-k}=t,\qquad l_{N-1-2k}=p.
$$

 Then [(21.3.19)](#equation-an-obstruction-for-one-exceptional-diagonal-weight-removing-the-fixed-shift-2) holds, with null vectors

<a id="equation-an-obstruction-for-one-exceptional-diagonal-weight-a-degenerating-plane-of-null-vectors"></a>

$$
v=\lambda+\frac{t(u\bar\lambda+p\lambda)}{u^2-p^2}w^k
                      +\frac p u\bar\lambda w^{2k},
                      \qquad\lambda\in\mathbb C.
\tag{21.3.22}
$$

 To check this, the real form on the subspace $v_0=0$ has strictly positive lower bound $u-p-|t|>0$ for small $t$, using the two partial coefficient reversals. Its minimizing extension for each $\lambda$ solves $l v=\mathcal C U v$ in the interior equations, explicitly $u\bar v_k=t\lambda+p v_k,\ u\bar v_{2k}=p\lambda$, all other positive coefficients zero. The remaining equation $a\bar\lambda=z\lambda+t v_k+p v_{2k}$ holds by construction. This gives both feasibility and [(21.3.22)](#equation-an-obstruction-for-one-exceptional-diagonal-weight-a-degenerating-plane-of-null-vectors).

Now $l_{\bar s}=0$ in [(21.3.20)](#equation-an-obstruction-for-one-exceptional-diagonal-weight-transfer-of-a-necessary-first-derivative) by [Proposition 21.3.5(iii)](#part-an-obstruction-for-one-exceptional-diagonal-forcing-a-holomorphic-coefficient). Since $[v,l v]=\langle Uv,v\rangle$ at every such null vector, the multiplier $P=l_s-2(u_s/u)l$ satisfies

<a id="equation-an-obstruction-for-one-exceptional-diagonal-weight-a-degenerating-plane-of-null-vectors-2"></a>

$$
[v,Pv]=2(a_s-a u_s/u)|\lambda|^2 .
\tag{21.3.23}
$$

 By [Proposition 21.3.5(ii)](#part-an-obstruction-for-one-exceptional-diagonal-transfer-of-a-necessary-first-derivative) one can choose $P$ bounded as $t\to0$, using $\lambda=1$ for the bound. The coefficient of $\bar\lambda^2$ in $v^2\bmod w^N$ is exactly $t^2u^2 w^{2k}/(u^2-p^2)^2$ since $3k\ge N$. Comparing that coefficient in [(21.3.23)](#equation-an-obstruction-for-one-exceptional-diagonal-weight-a-degenerating-plane-of-null-vectors-2) forces $P_{N-1-2k}=0$ for every $t\ne0$. Now the coefficient of $|\lambda|^2$ on the left tends to zero. Indeed all terms of degree $2k$ in $v^2$ are killed and the degree $k$ term is $O(t)$. Therefore

$$
a_s/a=u_s/u .
$$

 This holds at every center of $a<u$, so $a/u$ is locally constant there. Yet the support on the first coefficient $q_0=l_0$ has radius $\sqrt{au}$ on this region. The bound follows from the endpoint entry of the weighted matrix, and constant $l$ attains it. Subharmonicity of $\log\sqrt{au}$ follows by testing a varying dual scalar, as in [Proposition 21.3.3](#proposition-two-coefficient-metrics-and-the-geometric-progression-obstruction). This contradicts [(21.3.21)](#equation-an-obstruction-for-one-exceptional-diagonal-weight-forcing-a-holomorphic-coefficient) and the locally constant ratio.

Every nonempty parameter disk either contains points of $a<u$, an open condition, or lies in $a\ge u$. This completes the obstruction. The rank degeneration in [(21.3.22)](#equation-an-obstruction-for-one-exceptional-diagonal-weight-a-degenerating-plane-of-null-vectors) shows the use of the bounded derivative in [(21.3.16)](#equation-necessary-infinitesimal-tests-for-convex-jet-supports-application-to-the-finite-shift-form-2); pointwise equations with possibly diverging coefficients would not justify the last comparison.

<a id="proposition-submean-rigidity-with-measurable-two-coefficient-radii"></a>

### Proposition 21.3.6. Submean rigidity with measurable two-coefficient radii

We give a limit form of the test in [Proposition 21.3.3](#proposition-two-coefficient-metrics-and-the-geometric-progression-obstruction), to allow dimension-dependent, possibly irregular weights. The conclusion only concerns the specified two-coefficient formula, not general supports in [Criterion 21.1.3](#criterion-a-plurisubharmonic-extension-test-on-finite-jet-duals).

<a id="part-submean-rigidity-with-measurable-two-coefficient-the-assertion"></a>

#### (i) The assertion

Fix $r>0$, an open disk $D$ about $0$ in the $s$ plane, and

$$
d=r^2+|s|^2,\qquad c=\bar s/(r d).
$$

 Let $L\ge0$ be bounded measurable on $D$, locally of Sobolev class $W^{1,2}$ on the punctured disk. There put

$$
b=\tfrac12(L+\sqrt{L^2+4|c|^2}),\qquad \alpha=\bar c/b.
$$

 Thus $b\ge |c|$ and $L=b-|c|^2/b$. For complex dual scalars $x,y$, consider

<a id="equation-submean-rigidity-with-measurable-two-coefficient-radii-the-assertion"></a>

$$
H(s,x,y)=L(s)\max_{|v|\le1}
              \left(\Re(xv+y\alpha(s)v^2)+|y|(1-|v|^2)\right).
\tag{21.3.24}
$$

 Suppose [(21.3.24)](#equation-submean-rigidity-with-measurable-two-coefficient-radii-the-assertion) has nonnegative complex Hessian in distributions jointly in $s,x,y$ on the punctured disk times a neighborhood of $(1,0)$. Then

<a id="equation-submean-rigidity-with-measurable-two-coefficient-radii-the-assertion-2"></a>

$$
L=0\quad\text{a.e.}
\tag{21.3.25}
$$

 In particular the conclusion applies to a bounded pointwise almost everywhere limit of plurisubharmonic supports of this form, or of other plurisubharmonic supports having this form only in the limit, provided the convergence is locally dominated and the indicated Sobolev condition holds. Distributional positivity passes to such a limit by testing in each constant complex direction. For a plurisubharmonic function it follows from the submean inequality on parallel lines by integrating against nonnegative test functions.

<a id="part-submean-rigidity-with-measurable-two-coefficient-the-mixed-derivative"></a>

#### (ii) The mixed derivative

For $|x-1|,|y|$ sufficiently small, uniformly for $|\alpha|\le1$, the maximum is attained on $|v|=1$ by the real-direction estimate of [Proposition 21.3.3(ii)](#part-two-coefficient-metrics-and-the-geometric-necessity-and-sufficiency). It is the unique maximum there, near $v=1$, with strictly negative second angular derivative. Indeed the unperturbed function is the cosine, the maximum outside a fixed small arc is strictly lower, and the perturbation is small in the twice continuously differentiable norm on that arc. Consequently the factor multiplying $L$ in [(21.3.24)](#equation-submean-rigidity-with-measurable-two-coefficient-radii-the-assertion) is smooth in $x,y,\alpha$ in this region with uniformly bounded derivatives on smaller neighborhoods. At $(x,y)=(1,0)$,

$$
H=L,\qquad H_x=L/2,\qquad H_y=B/2,\quad B=L\alpha.
$$

 The Levi form in a dual direction $(p,q)$ is

<a id="equation-submean-rigidity-with-measurable-two-coefficient-radii-the-mixed-derivative"></a>

$$
\tfrac14 L\,|p+2\alpha q|^2.
\tag{21.3.26}
$$

 In fact optimizing over the small angle adds $\tfrac12(\Im(p+2\alpha q))^2$ to the linear expansion of the maximum divided by $L$, up to third order. This also proves the derivative formulas when $L=0$ by the zero factor.

On each smaller punctured neighborhood convolve $H$ in $s$ alone with a nonnegative smooth approximate identity of radius $\epsilon$. The result $H^\epsilon$ is smooth near the indicated dual point, by the uniform derivative bounds, and plurisubharmonic by distributional positivity. The entry $H^\epsilon_{s\bar s}(s,1,0)$ is the convolution of the positive distribution $L_{s\bar s}$, a locally finite positive measure. This last assertion also follows directly by taking $y=0,x=1$ in the smoothed Hessian and passing to the limit. Its convolutions have bounded integral on each relatively compact open subset for small $\epsilon$.

On the punctured disk $B$ is locally $W^{1,2}$, since it is a smooth function of $s,L$ on the local bounded range. Thus the mixed entries at the dual point are convolutions of $L_{\bar s}/2,B_{\bar s}/2$ and their conjugates. To take limits, first select a sequence along which these entries and the entries of the dual block converge almost everywhere, by local first-norm convergence and a diagonal subsequence. For almost every $s$ the lower limit of the nonnegative $s\bar s$ entry along this sequence is finite by Fatou's lemma. At each such $s$ use a further subsequence with that entry bounded. Apply positivity of the smoothed Hessian between the parameter direction and the fixed dual direction $(-2\alpha(s),1)$. Its dual diagonal entry tends to zero by [(21.3.26)](#equation-submean-rigidity-with-measurable-two-coefficient-radii-the-mixed-derivative). Hence

<a id="equation-submean-rigidity-with-measurable-two-coefficient-radii-the-mixed-derivative-2"></a>

$$
B_{\bar s}-2\alpha L_{\bar s}=0
                                           \quad\text{a.e.}
\tag{21.3.27}
$$

 This argument does not differentiate an optimizing phase with respect to a merely measurable parameter.

<a id="part-submean-rigidity-with-measurable-two-coefficient-constancy-and-contradiction"></a>

#### (iii) Constancy and contradiction

Set $K=r d b L$. Then $K$ is real, nonnegative, locally $W^{1,2}$ off zero, and

$$
K B=s L^2,\qquad K\alpha=s L .
$$

 The product rule and [(21.3.27)](#equation-submean-rigidity-with-measurable-two-coefficient-radii-the-mixed-derivative-2) yield $B K_{\bar s}=0$ almost everywhere. Off zero, $B=0$ implies $K=0$, hence $\partial_{\bar s}(K^2)=0$ almost everywhere. The ordinary Sobolev product and chain rules used here can be obtained by smoothing $L$ on smaller sets, using convergence in $W^{1,2}$ and the bounded derivatives of the functions on the relevant compact ranges. Since $K^2$ is real, its whole weak gradient is zero. It is therefore constant almost everywhere on the connected punctured disk, as is seen also by local convolution. This avoids any division at the zero set of $L$.

If $K=\kappa>0$ almost everywhere, then by the definitions

$$
b^2=|c|^2+\frac{\kappa}{r d},\qquad
               L=\frac{\kappa}{\sqrt{\kappa r d+|s|^2}} .
$$

 The logarithm of this smooth positive radius is strictly superharmonic since the squared denominator is a positive constant plus a positive multiple of $|s|^2$. But $H(s,x,0)=L(s)|x|$ is plurisubharmonic near $x=1$ for this smooth representative. The dual scalar test of [Proposition 21.3.3(ii)](#part-two-coefficient-metrics-and-the-geometric-necessity-and-sufficiency) forces subharmonicity of $\log L$. This contradiction proves [(21.3.25)](#equation-submean-rigidity-with-measurable-two-coefficient-radii-the-assertion-2).

An application concerns long finite shifts with diagonal weights. It is enough to obtain a locally dominated limit of the two observed coefficients and to retain a positive mean of their first radius. No derivative bound on the original weights is built into this test.

<a id="proposition-a-necessary-jump-in-diagonal-jet-metrics"></a>

### Proposition 21.3.7. A necessary jump in diagonal jet metrics

We rule out bounded diagonal profiles varying slowly in the coefficient index in [Proposition 21.3.2](#proposition-symmetric-finite-shift-coordinates-for-pair-potentials), even without a lower bound on their weights or regularity in the row variables. The test uses only rows of degree one, with a common inverse on each of the disks being tested. A negative statement about this proposed construction does not refute [Criterion 21.1.3](#criterion-a-plurisubharmonic-extension-test-on-finite-jet-duals) or the corona theorem.

<a id="part-a-necessary-jump-in-diagonal-jet-statement-and-choice-of-a-disk"></a>

#### (i) Statement and choice of a disk

Use [(21.3.3)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-2)–[(21.3.4)](#equation-symmetric-finite-shift-coordinates-for-pair-potentials-coordinates-uniform-bounds-and-a-dual-3) for pairs on $1/4<|f(w)|<1$ throughout the closed disk, for all rows of degree at most one. Suppose that along unbounded dimensions $N$ one has nonempty feasible sets and jointly plurisubharmonic supports with measurable metrics

$$
M(f)=\operatorname{diag}(d_0(f),\ldots,d_{N-1}(f)),
                           \qquad 0<d_i(f)\le C
$$

 where $C$ is independent of $N$. Put $r_0=1/2,\ \rho=1/8,\ R=1/4$. For $|t|=\rho,\ |s|<R$ take

$$
r=\sqrt{r_0^2+\rho^2},\qquad
            f_{t,s}=(r_0,t)+s w\,(-\bar t,r_0)/r .
$$

 The two summands are orthogonal and the gap and upper bounds are strict. Then

<a id="equation-a-necessary-jump-in-diagonal-jet-metrics-statement-and-choice-of-a-disk"></a>

$$
\liminf_{N\to\infty}
     \int_{|t|=\rho}\int_{|s|<R}
       \max_{0\le j<N-1}|d_{j+1}(f_{t,s})-d_j(f_{t,s})|
                                      \,dA(s)\,dm_\rho(t)>0 .
\tag{21.3.28}
$$

 Use normalized arclength and ordinary plane area. Borel measurability on these parameter sets suffices. In particular uniformly bounded sampled profiles with a common modulus of continuity in $j/N$ are impossible.

Suppose the integral tends to zero along a subsequence. Pass to a further subsequence with the maximum tending to zero almost everywhere on this product, by taking summable integrals. At a constant row $(r_0,t)$, $|t|\le\rho$, the solutions are $G=(r_0^{-1}-t q,r_0 q)^{\mathsf T}$, with $T=q-c_t I$ and $c_t=\bar t/(r_0(r_0^2+|t|^2))$. Hence the disk of possible $q_0$'s has center $c_t$ and radius

$$
A_N(t)=\min_i\sqrt{d_i d_{N-1-i}} .
$$

 Indeed the condition is the contraction of $(M^\#)^{-1/2}T M^{-1/2}$. Its diagonal gives the bound, and constant $q$ gives the whole disk. Test the support with dual pairing $-t q_0$ as $t$ varies. Submean at zero gives

<a id="equation-a-necessary-jump-in-diagonal-jet-metrics-statement-and-choice-of-a-disk-2"></a>

$$
\int A_N(t)\,dm_\rho(t)
                                   \ge\frac{\rho}{r_0(r_0^2+\rho^2)}.
\tag{21.3.29}
$$

 Since the radii are bounded, there is a fixed $t$ on this circle with $\limsup A_N(t)>0$ and the neighboring differences tending to zero for almost all $s$. This follows by the reverse Fatou bound for the radii and Fubini for the differences. Restrict to a subsequence with $A_N(t)\ge\eta>0$.

For this fixed $t$, $f_{t,s}=(r,s w)V$ where the rows of $V$ are $(r_0,t)/r,(-\bar t,r_0)/r$. This is a determinant-one unitary. It sends solutions of the model to $V^*G$ and sends $D,Y$ to $V^*D,V^*Y$, leaving $T$ unchanged. Thus the support in $q$-coordinates for the model [(21.3.9)](#equation-two-coefficient-metrics-and-the-geometric-progression-the-pair-and-two-coefficients), with the given weights at $f_{t,s}$, is jointly plurisubharmonic. Here the functional on $q$ is obtained from the second component of $V G_{\rm actual}$ divided by $r$. At $s=0$ the radius of $q_0$ in these coordinates is still $A_N(t)$, directly from $T=q$.

<a id="part-a-necessary-jump-in-diagonal-jet-limit-on-each-slowly-varying-row"></a>

#### (ii) Limit on each slowly varying row

Fix $s\ne0$ where the neighboring differences tend to zero. Write $c=\bar s/(r(r^2+|s|^2))$. Work temporarily along any further subsequence with

$$
b_N=\min_i\sqrt{d_i d_{N-1-i}}\longrightarrow b.
$$

 We claim that the support for $\Re(x q_0+y q_1)$ converges to [(21.3.24)](#equation-submean-rigidity-with-measurable-two-coefficient-radii-the-assertion) with $L=b-|c|^2/b$. Feasibility says

<a id="equation-a-necessary-jump-in-diagonal-jet-metrics-limit-on-each-slowly-varying-row"></a>

$$
\|(M^\#)^{-1/2}(q-cS^*)M^{-1/2}\|\le1.
\tag{21.3.30}
$$

 Since the superdiagonal is fixed, $d_j d_{N-j}\ge |c|^2$ for $1\le j<N$. Neighboring differences give $b\ge |c|>0$, also covering $i=0$ by the pair $1,N-1$. Thus all the entries have a positive lower bound eventually at this fixed parameter. Also $q=0$ is feasible whenever the set is nonempty, since the scaled shift alone has norm equal to the maximum modulus of its entries.

For an upper limit, take any feasible sequence, passing to convergent subsequences coefficient by coefficient, possible since $\|q-cS^*\|\le C$. Let $q(w)$ denote the analytic limit on $|w|<1$. For each fixed $n$, take $n$ consecutive indices containing a minimizer for $b_N$. Restrict [(21.3.30)](#equation-a-necessary-jump-in-diagonal-jet-metrics-limit-on-each-slowly-varying-row) to this same interval on the input and output. On that interval each of $M,M^\#$ differs by $o(1)$ from a scalar matrix, using its own value at the minimizer. Thus the unweighted block has norm at most $b+o(1)$, giving

$$
\|q(S_n)-c S_n^*\|\le b.
$$

 Here $S_n$ is the shift on $n$ coefficients. This holds for every $n$ since the unweighted blocks are identical wherever the interval starts. Test on normalized truncated vectors proportional to $(1,\bar w,\ldots,\bar w^{n-1})$, then let $n\to\infty$, to obtain $|q(w)-c\bar w|\le b$. The passage follows by geometric convergence since the limit coefficients are bounded. Multiplying by $w$ and applying the maximum principle on circles tending to the boundary yields

<a id="equation-a-necessary-jump-in-diagonal-jet-metrics-limit-on-each-slowly-varying-row-2"></a>

$$
\|w q-c\|_\infty\le b .
\tag{21.3.31}
$$

If $b=|c|$, [(21.3.31)](#equation-a-necessary-jump-in-diagonal-jet-metrics-limit-on-each-slowly-varying-row-2) forces $q=0$ and proves the claim. For $b>|c|$, first consider a fixed polynomial $q$ with strict [(21.3.31)](#equation-a-necessary-jump-in-diagonal-jet-metrics-limit-on-each-slowly-varying-row-2). Its unweighted compression has norm bounded by $\|w q-c\|_\infty$ by compressing multiplication by the circle symbol $q-c\bar w$. In [(21.3.30)](#equation-a-necessary-jump-in-diagonal-jet-metrics-limit-on-each-slowly-varying-row) one can move the right diagonal factor past this fixed band matrix at cost $o(1)$ in operator norm. Indeed on each of its finitely many diagonals the neighboring differences of the inverse square roots tend to zero by the lower bound, and the norm of each error diagonal is its largest entry modulus. The two diagonal factors together have norm $1/b_N$, so this polynomial is feasible eventually. The first coefficients of strict polynomial solutions approximate those of every [(21.3.31)](#equation-a-necessary-jump-in-diagonal-jet-metrics-limit-on-each-slowly-varying-row-2) solution. Multiply $q$ first by a number less than one near one, using $|c|<b$ for slack. Dilate $w q-c$ on smaller disks and approximate the resulting $q$ uniformly by polynomials. This proves the converse support limit.

Finally apply the scalar disk automorphism to $(w q-c)/b$ with initial value $-c/b$. The possible functions are given by

$$
q(w)=\frac{L h(w)}{1-(\bar c/b)w h(w)},
                   \qquad \|h\|_\infty\le1 .
$$

 Taking $h(0)=v,\ h'(0)=(1-|v|^2)u,\ |u|\le1$, proves the exact support formula [(21.3.24)](#equation-submean-rigidity-with-measurable-two-coefficient-radii-the-assertion).

<a id="part-a-necessary-jump-in-diagonal-jet-the-subharmonic-compactness-step"></a>

#### (iii) The subharmonic compactness step

Let $H_N(s,x,y)$ be the projected support in [Proposition 21.3.7(ii)](#part-a-necessary-jump-in-diagonal-jet-limit-on-each-slowly-varying-row), and $L_N(s)=H_N(s,1,0)$. On the entire parameter disk $L_N$ is nonnegative, bounded by $C$ by [(21.3.30)](#equation-a-necessary-jump-in-diagonal-jet-metrics-limit-on-each-slowly-varying-row), and subharmonic. In particular its area average over $|s|<R/2$ is at least $A_N(t)\ge\eta$.

For completeness these bounded nonnegative subharmonic functions have uniformly bounded local $W^{1,2}$ norms. Smooth inside the disk by a nonnegative mollifier. For the resulting nonnegative smooth subharmonic $v$, $\Delta(v^2)\ge2|\nabla v|^2$. Integrate against a nonnegative smooth cutoff equal to one on a chosen smaller disk and move the Laplacian to the cutoff. This gives a uniform bound, which passes to the original functions by weak compactness in the second norm. A subsequence therefore converges locally in second norm and almost everywhere to a locally $W^{1,2}$ function $L$. One direct compactness argument uses a further cutoff, extends the products by zero and approximates them by convolution at scale $\epsilon$. Their second-norm errors are $O(\epsilon)$ by the first derivative bound and translation along line segments. For each fixed scale the convolutions are uniformly bounded and equicontinuous on compact sets. Diagonal extraction gives the stated convergence, with almost everywhere convergence after a further subsequence. The area mean of $L$ on the smaller disk is at least $\eta$.

For almost every $s\ne0$ the conclusion of [Proposition 21.3.7(ii)](#part-a-necessary-jump-in-diagonal-jet-limit-on-each-slowly-varying-row) now identifies every cluster value of $b_N$ by $L=b-|c|^2/b$, since $L_N\to L$. This equation uniquely determines $b\ge |c|$. Thus the full chosen subsequence has $H_N(s,x,y)\to H(s,x,y)$ of [(21.3.24)](#equation-submean-rigidity-with-measurable-two-coefficient-radii-the-assertion) for every $x,y$ at those $s$. The supports are locally uniformly bounded by [(21.3.30)](#equation-a-necessary-jump-in-diagonal-jet-metrics-limit-on-each-slowly-varying-row), so the distributional Hessian of the limit is nonnegative. [Proposition 21.3.6](#proposition-submean-rigidity-with-measurable-two-coefficient-radii) gives $L=0$ almost everywhere, contradicting its area mean. This proves [(21.3.28)](#equation-a-necessary-jump-in-diagonal-jet-metrics-statement-and-choice-of-a-disk).

The constant-row test [(21.3.29)](#equation-a-necessary-jump-in-diagonal-jet-metrics-statement-and-choice-of-a-disk-2) was used before selecting the fixed shift disk. Without such a step a positive-dimensional limit of the observed coefficients would require justification, since all their radii could a priori tend to zero. The argument does not control profiles with abrupt changes, and it uses the diagonal structure in both directions of [Proposition 21.3.7(ii)](#part-a-necessary-jump-in-diagonal-jet-limit-on-each-slowly-varying-row).

<a id="section-a-three-coordinate-separator"></a>

## 21.4. A three-coordinate separator

For two observations one can compute the largest mass of a symmetric submeasure of a representing law at the indicated points. For three observations the corresponding mass is strictly smaller. The separator concerns permutation symmetry within the same law, which differs from asking for overlap between distinct laws.

<a id="proposition-three-coordinate-symmetry-and-a-holomorphic-separator"></a>

### Proposition 21.4.1. Three-coordinate symmetry and a holomorphic separator

In the ordered model of [Proposition 26.5.1](ordered-weights-and-exponents.md#proposition-scalar-alternation-and-the-ordered-weight-exponents)–[Proposition 26.5.4](ordered-weights-and-exponents.md#proposition-a-uniform-power-for-all-positive-ordered-exponents), the two sides of one cut may share a large symmetric part. Here we test exchangeability of three observations made **under a single conditional law**. The calculation differs from the common-submeasure test across labels of [Proposition 26.1.6](ordered-weights-and-exponents.md#proposition-sharp-exponents-for-products-and-hilbert-space-cuts) and [Lemma 26.5.2](ordered-weights-and-exponents.md#lemma-sharp-common-mass-for-ordered-jensen-measures). We also give a polynomial separator for use in tests summed over scales.

<a id="part-three-coordinate-symmetry-and-a-holomorphic-a-strict-inequality"></a>

#### (i) A strict inequality

Fix $0<r<1$, $a=(4/\pi)\arctan r$, $b=1-a$, and write $P_r$ for the Poisson density against circle probability $m$. Let $\mu$ on the distinguished torus represent holomorphic evaluation at $(r,-r)$ or $(r,r,-r)$. Maximize the mass of a permutation-invariant nonnegative submeasure $\sigma\le\mu$ over both laws. Then

<a id="equation-three-coordinate-symmetry-and-a-holomorphic-separator-a-strict-inequality"></a>

$$
c_2=b,\qquad c_3<b .
\tag{21.4.1}
$$

 Both maxima exist by weak compactness. The same upper estimate as for $c_3$ holds in any larger dimension containing at least two plus signs and one minus, or with signs reversed, by projection and reflection.

Indeed the common marginal of $\sigma$ has density at most $v=\min(P_r,P_{-r})$, of mass $b$, by uniqueness of a positive representing law on one circle. For two coordinates take $(t,-t)$ with laws $P_r\,dm$ and $v\,dm$. Suppose equality holds for three. The remainder $\nu=\mu-\sigma$ then has mass $a$, each of its plus marginals is $(P_r-v)dm$, supported up to null sets on $\Re t>0$, and its minus marginal is the reflection.

With $\Phi(z)=(4/\pi)\arctan z$, test against $\Phi(s(x-z)/2)$, $0<s<1$, using coordinates $x,y,z$. This function has real part at most 1, is antisymmetric in $x,z$, and has integral $\Phi(sr)$ on $\mu$. Thus its real part must tend to 1 in first mean on $\nu$. At every $x\ne-z$ on the torus the argument stays in a compact subdisk as $s\uparrow1$. Hence $x=-z$ almost everywhere on $\nu$, and the same applies to $y$. Test now against $xy-xz$, whose integral on $\sigma$ vanishes. We obtain

$$
2r^2=2\int t^2(P_r-v)\,dm>2r^2 ,
$$

 a contradiction. Indeed $\int t^2v\,dm<0$ by evenness and strict negative covariance of $2|\cos\theta|^2-1$ with $(1-r^2)/(1+r^2+2r|\cos\theta|)$, as is seen by differencing two independent copies.

<a id="part-three-coordinate-symmetry-and-a-holomorphic-a-constructive-version"></a>

#### (ii) A constructive version

There is a holomorphic polynomial $G$ on three variables with

<a id="equation-three-coordinate-symmetry-and-a-holomorphic-separator-a-constructive-version"></a>

$$
\max_{\overline{\mathbb D}^3}\Re G<1,\qquad
   \sum_{\pi\in S_3} G(\pi(x,y,z))=0,\qquad
   \Re G(r,r,-r)>a .
\tag{21.4.2}
$$

 In particular the gain in this test is strict without a compactness argument.

Start with $H_s=(\Phi(s(x-z)/2)+\Phi(s(y-z)/2))/2$. Take $c=(1+r)/2$ and

$$
\phi(t)=\frac{c-t}{(1+\rho t)^4},\qquad
       Q=\frac{\phi(x)(y-z)+\phi(y)(x-z)}4 .
$$

 Both symmetrizations vanish. At the vertex $Q=r\phi(r)>0$. On the set $E=\{(t,t,-t): |t|=1,\ \Re t\ge0\}$ one has $Q=t\phi(t)$. For $\rho=1$, $t=e^{i\theta}$ on this arc,

$$
\Re(t\phi(t))=\frac{c\cos\theta-1}{16\cos^4(\theta/2)}<0 .
$$

 Fix $\rho<1$ sufficiently close to 1. Then $\Re Q$ is strictly negative with a uniform margin on a neighborhood of $E$. Off this neighborhood on the torus, $\Re H_s\le1-\epsilon$ for some $\epsilon>0$ as $s\uparrow1$. Otherwise a limit point of near maximizers would satisfy $|x-z|=|y-z|=2$ as above and $\Re x\ge0$ by the sign of the real part of $\Phi$. It would belong to $E$.

Take a sufficiently small fixed $\eta>0$, then $s<1$ sufficiently close to 1. Now $H_s+\eta Q$ has strict slack in both inequalities, using the maximum principle in each variable. Taylor approximation in total degree preserves the vanishing symmetrization and gives [(21.4.2)](#equation-three-coordinate-symmetry-and-a-holomorphic-separator-a-constructive-version).

<a id="part-three-coordinate-symmetry-and-a-holomorphic-scale-limitation"></a>

#### (iii) Scale limitation

The score in [(21.4.2)](#equation-three-coordinate-symmetry-and-a-holomorphic-separator-a-constructive-version) has only a one-sided bound. Its use would require an additional argument controlling a sum over different ordered triples. Vanishing symmetrization alone does not give such an exponential estimate. For example the polynomial $G_0(x,y,z)=(xy-xz)/2$ has zero symmetrization and $\Re G_0\le1$. Set $x_i=(-1)^i$ on the integer line. In the sample $G_0(x_{j-\ell},x_{j-3\ell},x_{j+\ell-1})$ all three indices are distinct and the value is 1 at every $j,\ell\ge1$. Thus summing with coefficients $1/\ell$ through $k$ gives $\log k+O(1)$ at **all** cuts. One can use interior cuts and $\ell\le k/12$ to avoid any outside indices. An improvement of the exponent of [Proposition 26.1.4](ordered-weights-and-exponents.md#proposition-exponential-weights-at-many-ordered-cuts) for unrestricted weights has not yet been obtained by this test.

---

[Previous · Stochastic tests and representing laws](stochastic-tests-and-representing-laws.md) | [Next · Fourier projections and rectangles](fourier-projections-and-rectangles.md)
