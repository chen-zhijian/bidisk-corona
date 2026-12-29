# Chapter 24. Ordered paths and singular tests

[The bidisk corona problem](../README.md) · Volume V. Frequency geometry and ordered tests

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/fourier-geometry.html#chapter-ordered-paths-and-singular-tests) · [PDF](../books/fourier-geometry.pdf#page=144) · [LaTeX](../books/fourier-geometry.tex) · [Bibliography](../references.md)

Variation on one path controls ordered corrections. The same partition may fail to control many paths. We first examine the cost of this simultaneous choice. Then we apply changes of frequency order to tests obtained from hypothetical failure, distinguishing estimates on the original row from constructions that replace it.

- [§24.1 Ordered iteration and variation near graphs](#section-ordered-iteration-and-variation-near-graphs)
- [§24.2 Prefix selection and ordered variation](#section-prefix-selection-and-ordered-variation)
- [§24.3 Alternating trees, partitions and common costs](#section-alternating-trees-partitions-and-common-costs)
- [§24.4 Separation on the singular tests](#section-separation-on-the-singular-tests)
- [§24.5 Masks, physical orders and product obstructions](#section-masks-physical-orders-and-product-obstructions)
- [§24.6 Band localization and directional sums](#section-band-localization-and-directional-sums)

<a id="section-ordered-iteration-and-variation-near-graphs"></a>

## 24.1. Ordered iteration and variation near graphs

Ordered iteration keeps track of the size of changes near graphs and of the cost of analytic cutoffs. The high-power estimates exploit restricted variation near the relevant branches. Frequency dispersion measures how much of the row can fall outside a chosen list of bands.

<a id="proposition-uniform-division-along-chains-of-powers"></a>

### Proposition 24.1.1. Uniform division along chains of powers

Not a proof of the corona theorem.

Let $A=A(\mathbb D^2)$, $F\in A^{1\times m}$, $\delta\le |F|\le1$ on the closed bidisk, with Euclidean row norm. Write $s=S_z(\delta,m)$. Use the power transfer [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), and the ordinary one-variable corona bound. No non-strict endpoint assumption is needed in [Proposition 24.1.1(i)](#part-uniform-division-along-chains-of-powers-a-finite-chain-for-one-row)–[Proposition 24.1.1(iii)](#part-uniform-division-along-chains-of-powers-a-universal-holomorphic-selection-rule-fails). For an identity $a=FG$, its cost below is the supremum norm of the column $G$. Constants can depend on $\delta,m$. All sequences of rows have the same gap and length.

<a id="part-uniform-division-along-chains-of-powers-a-finite-chain-for-one-row"></a>

#### (i) A finite chain for one row

For any $\epsilon>0$, set $N_i=2^i$, $n_i=\lfloor N_i/2\rfloor$, $0\le i\le L$. There exist

<a id="equation-uniform-division-along-chains-of-powers-a-finite-chain-for-one-row"></a>

$$
P_i=z^{N_i}H_i,\quad \|H_i\|_\infty\le s+\epsilon,\qquad
 z^{n_i}(1-P_i)=FG_i,\quad\|G_i\|_\infty\le C_\epsilon .
\tag{24.1.1}
$$

 Indeed take $D=n_i+N_i,n=n_i$ in [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible). Adjoin $P_{-1}=1$ and $P_{L+1}=0$. Choose $L$ large enough for this particular row, so $z^{N_L}=FG_{L+1}$ with norm bounded by a constant independent of the row.

Here is justification of the last choice without a uniform bidisk division hypothesis. For each $\zeta\in\mathbb T$ choose an inverse of $F(\zeta,\cdot)$ in $A(\mathbb D)^m$ with norm $\le K_\delta$ by disk corona and dilation followed by scalar correction. Extend locally on the circle by dividing by the nearby scalar product. A finite continuous partition of unity gives an exact inverse $V\in C(\mathbb T,A(\mathbb D)^m)$ with $\|V\|\le 2K_\delta$. The individual row $F$ has an inverse $Y$ in $A^m$ of possibly large norm by the maximal ideal space of $A$. Take a positive Fejér mean $V_M$ in the first variable so that $\|1-FV_M\|_\infty\|Y\|_\infty\le 1$. For $N\ge M$,

$$
z^N V_M+Y(z^N-F z^N V_M)
$$

 is analytic with cost at most $2K_\delta+1$ and divides $z^N$ by $F$. The norm estimate on the torus suffices.

For all $0\le i\le L+1,\ -1\le j\le L+1$ with $j\ge i-1$,

<a id="equation-uniform-division-along-chains-of-powers-a-finite-chain-for-one-row-2"></a>

$$
P_j(1-P_i)=F B_{ij},\quad \|B_{ij}\|\le C'_\epsilon .
\tag{24.1.2}
$$

 For interior indices take $B_{ij}=z^{N_j-n_i}H_jG_i$. Use $G_0$ at $(0,-1)$, $H_L G_{L+1}$ at $(L+1,L)$ and zero at $j=L+1$. In particular the changes $P_{i-1}-P_i$ have uniformly bounded cost by subtraction. The obvious sum costs $O(L+1)$. The choice of $L$ has no uniform bound here.

<a id="part-uniform-division-along-chains-of-powers-moving-powers-in-a-single-quotient"></a>

#### (ii) Moving powers in a single quotient

For any sequence $F=(F_a)$, set

$$
\mathcal R=\ell^\infty(A)/\overline{F\ell^\infty(A^m)}.
$$

 A nontrivial quotient is equivalent to absence of a uniform bound along the sequence. Indeed uniform approximation to 1 with error strictly below 1 already gives a uniform exact inverse. Write $u_N=[(z^{N_a})]$ for *any* sequence $N_a\ge1$. Then there is a unique idempotent $e_N$ with $u_N e_N=u_N$ and $e_N\in u_N\mathcal R$. Use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with $D=2N,n=N$ coordinatewise. Then $e_N=u_N[H]$, $u_N(1-e_N)=0$, so $e_N^2=e_N$. Uniqueness follows by multiplying two such identities. In particular

<a id="equation-uniform-division-along-chains-of-powers-moving-powers-in-a-single-quotient"></a>

$$
\|e_N\|\le s,\quad e_N\mathcal R=u_N\mathcal R,\quad
  e_N e_M=e_{\max(N,M)},\quad e_N=e_M\ \text{if } C^{-1}N\le M\le CN .
\tag{24.1.3}
$$

 For the maximum, use the two complementary characteristic functions of the index sets on which the powers are ordered. For the last claim use $u_N^k\mathcal R=e_N\mathcal R$ for each fixed $k\ge1$. The inverse of $u_N$ in $e_N\mathcal R$ has norm at most $s$: [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) for $D=3N,n=N$ gives $u_N=u_N^3 H$, whence $u_N^2 H=e_N$, and an inverse is $u_N H$. These estimates use an infimum over fixed positive $\epsilon$, with no need for exact norm attainment. We have $e_1=1$ by the case $n=0,D=1$ and $e_N=0$ for some moving $N$ by [Proposition 24.1.1(i)](#part-uniform-division-along-chains-of-powers-a-finite-chain-for-one-row). This does not force a transition at any pair of adjacent dyadic exponents.

<a id="part-uniform-division-along-chains-of-powers-a-universal-holomorphic-selection-rule-fails"></a>

#### (iii) A universal holomorphic selection rule fails

One might try to combine [(24.1.2)](#equation-uniform-division-along-chains-of-powers-a-finite-chain-for-one-row-2) by holomorphic coefficients of uniformly bounded total absolute value, using just the scalar values $p_j=P_j(z,w)$. The following obstruction holds even for approximate division and arbitrarily small fixed neighborhoods of the interval.

Let $\Omega$ be any open neighborhood of $[0,1]$ in $\mathbb C$. For $n$ free variables $p_1,\ldots,p_n\in\Omega$ put $p_0=1,p_{n+1}=0$. There is no constant $C$ independent of $n$ and no fixed $c<1$ such that one can always find holomorphic $\Lambda_{ij}$, $1\le i\le n+1,\ i-1\le j\le n+1$, on $\Omega^n$ with

<a id="equation-uniform-division-along-chains-of-powers-a-universal-holomorphic-selection-rule-fails"></a>

$$
\sup_{\Omega^n}\sum_{ij}|\Lambda_{ij}|\le C,\qquad
 \left|1-\sum_{ij}\Lambda_{ij}(p)p_j(1-p_i)\right|\le c
\tag{24.1.4}
$$

 at least at the $n+1$ vectors $p^{(k)}=(1,\ldots,1,0,\ldots,0)$ with $k$ initial ones. Indeed at such a vector the only nonzero generator is the one indexed by $(k+1,k)$. Thus the map $f=(\Lambda_{k+1,k})_{k=0}^n$ has $\ell^1$ norm at most $C$ and $|f_k(p^{(k)})|\ge 1-c$.

Choose a simply connected bounded neighborhood of the segment inside $\Omega$ and a disk map onto it. Pull back in each variable. The preimages of 1 and 0 are two numbers of modulus at most $r<1$, independent of $n$. Denote the resulting step vectors by $v^{(k)}$. On $r\overline{\mathbb D}^n$, the pulled-back map is uniformly approximable in $\ell^1$ within $(1-c)/2$ by a Taylor polynomial of total degree $d=d(C,c,r)$. Indeed each homogeneous term has norm $\le C r^h$ there by one-variable Cauchy estimates. For each fixed degree $h$, write the term as $T_h(v,\ldots,v)$, where $T_h:(\ell^\infty_n)^h\to\ell^1_{n+1}$ has norm $\le C h^h/h!$ by polarization.

As functions of $k$ in the cyclic group of order $n+1$, all coordinates of $v^{(k)}$ are two-valued step functions with one jump on the linear interval. Consequently

$$
v^{(k)}=\sum_{\ell=0}^n e^{2\pi i k\ell/(n+1)} b_\ell,\qquad
 \sum_\ell\|b_\ell\|_\infty\le C_0(1+\log(n+1)).
$$

 For $\ell\ne0$ use the geometric sum bound $4/((n+1)|1-e^{2\pi i\ell/(n+1)}|)$. Expand the multilinear expression first and then sum the absolute values of its $k$-th coordinate at the $k$-th vector. This gives

$$
\sum_{k=0}^n |T_h(v^{(k)},\ldots,v^{(k)})_k|
 \le\|T_h\|\big(C_0(1+\log(n+1))\big)^h .
$$

 The identical estimate for $h=0$ means the norm of the constant term. Summation up to $d$ gives $o(n)$, contradicting the lower bound $(n+1)(1-c)/2$. This proves the obstruction.

The actual chains have joint restrictions from analyticity, powers and the common row $F$. The obstruction does not rule out exploiting those restrictions. It is not a corona counterexample.

<a id="part-uniform-division-along-chains-of-powers-the-ideal-of-a-radial-dilation-without"></a>

#### (iv) The ideal of a radial dilation, without $s\le1$

For any radii $0\le r_a<1$, put $N_a=\lceil (1-r_a)^{-1}\rceil$. Work in the quotient of [Proposition 24.1.1(ii)](#part-uniform-division-along-chains-of-powers-moving-powers-in-a-single-quotient). The row $F_r=(F_a(r_a z,w))$ satisfies

<a id="equation-uniform-division-along-chains-of-powers-the-ideal-of-a-radial-dilation"></a>

$$
[F_r]=e_N [F_r],\qquad [F_r]\mathcal R^m=e_N\mathcal R .
\tag{24.1.5}
$$

 There is a column in $\mathcal R^m$ representing the division of $e_N$ with bound depending only on the original constants.

First consider $(1-e_N)[F_r-F]$. For fixed $0<\eta<1/4$ restrict initially to indices $N\ge 2/\eta$, with the corresponding scalar idempotent. Suppress $a$. Apply a uniformly bounded smooth angular Fourier cutoff to $F$ retaining frequencies $0,\ldots,k-1$, supported up to $2k$, $k=\lfloor\eta N\rfloor$. This could be a de la Vallée Poussin mean. The remaining part of the difference is divisible by $z^k$ with uniform cost in $A$, hence vanishes on $1-e_N$ by comparability [(24.1.3)](#equation-uniform-division-along-chains-of-powers-moving-powers-in-a-single-quotient). The cutoff part of the difference has norm $\le C k(1-r)\le 2C\eta$ by Bernstein, also for rows by testing against each unit column. The complementary indices have $1-e_N=0$ there since $N$ stays bounded at fixed $\eta$. Let $\eta\downarrow0$ and use $[F]=0$.

For the division, $t\mapsto F(r e^{it},\cdot)$ is Lipschitz of constant $\le C N$ by Cauchy. Choose a continuous family $V$ of inverses as in [Proposition 24.1.1(i)](#part-uniform-division-along-chains-of-powers-a-finite-chain-for-one-row), now for this row. Smooth $V$ in $t$ with a positive Jackson kernel of degree $M=K N$ and angular first absolute moment $\le C/M$, for a fixed positive integer $K$. For example normalize the square of a Fejér kernel of order $\lfloor M/2\rfloor$, using its bound $C M(1+M|t|)^{-4}$ after normalization. By commuting $F_r$ past convolution and using the exact inverse at the shifted argument,

$$
\|F_r z^M V_M-z^M\|\le C K_\delta/K,\qquad
 \|z^M V_M\|\le 2 K_\delta .
$$

 Multiplication on $e_N\mathcal R=e_M\mathcal R$ by the inverse of $u_M$ from [Proposition 24.1.1(ii)](#part-uniform-division-along-chains-of-powers-moving-powers-in-a-single-quotient) gives an approximation to $e_N$ with norm error $\le s C K_\delta/K$. Here the inverse is supported on $e_N$, since $u_M[H]\in e_M\mathcal R$. Choose $K$ so that this is below $1/2$ and sum a geometric series in the corner, whose identity may have norm as large as $s$. This proves [(24.1.5)](#equation-uniform-division-along-chains-of-powers-the-ideal-of-a-radial-dilation). If the quotient is zero all statements are automatic.

In particular each character $\chi$ of this quotient has either $\chi([F_r])=0$ or $|\chi([F_r])|\ge c_{\delta,m}>0$. The radii may vary with the index. Passing from this dichotomy to a continuous path in a single normed algebra through all the radii would require another argument. The dilation path for an individual row need not have a modulus of continuity uniform over the sequence.

<a id="proposition-a-corona-bound-from-the-pointwise-variation-of-smooth-frequency"></a>

### Proposition 24.1.2. A corona bound from the pointwise variation of smooth frequency cutoffs

The proof is independent of either endpoint hypothesis. The row is in $A(\mathbb D^2)^{1\times m}$, with $\delta\le |F|\le1$ on the closed bidisk. All vector norms are Euclidean. Coordinate roles may be exchanged. This argument gives a sufficient condition for a uniform *exact* bidisk inverse.

<a id="part-a-corona-bound-from-the-pointwise-a-single-power-with-the-scale-matched-to-the-row"></a>

#### (i) A single power with the scale matched to the row

Suppose an algebra row $P$ satisfies

$$
a\le |P|\le b,\qquad \|\partial_z P\|_\infty\le b N,
        \qquad N\ge1\text{ an integer}.
$$

 There is an algebra column $T$ with

<a id="equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale"></a>

$$
PT=z^N,\qquad \|T\|_\infty\le C(a,b,m).
\tag{24.1.6}
$$

 Only the scale-matched version is needed. Here is a direct proof, so no bound for widely separated powers is required.

For every $z_0$ in the closed disk choose a disk algebra column in $w$ inverting $P(z_0,w)$ with norm $\le K(a,b,m)$. This is the one-variable corona theorem with dilation and division by a near-one pairing. On $|z-z_0|\le c/N$, for a sufficiently small fixed $c$, divide this column by its pairing with $P(z,w)$. This gives a local holomorphic inverse with norm $\le 2K$. Patch by a smooth partition of unity in $z$ alone at scale $c/N$ with bounded overlap and gradients $O_{a,b,m}(N)$. Such a partition is obtained from a maximal $c/(4N)$-separated set and smooth radial cutoffs. The resulting $Y$ is analytic in $w$, satisfies $P Y=1$, and has $|Y|\le C,\ |\bar\partial_z Y|\le C N$. Then $\iota_P(Y\wedge\bar\partial_z Y)=\bar\partial_z Y$.

Solve $\bar\partial_z V=f=z^N Y\wedge\bar\partial_z Y$ by

$$
V(z,w)=\int_{\mathbb D}\frac{f(\xi,w)}{z-\xi}
                   \frac{1-|\xi|^2}{1-\bar\xi z}\,dA(\xi),
 \qquad dA=dx\,dy/\pi .
$$

 The holomorphic factor has value one at the pole. This integral is uniformly bounded. In an annulus $s/2<1-|\xi|\le s$, $s=2^{-l}$, the integral of the absolute kernel is at most $Cs$ uniformly in $z$. Within distance $s$ integrate $C/|z-\xi|$. In the shell of distances $[R,2R)$ with $R\ge s$ the kernel is at most $Cs/R^2$, since $|1-\bar\xi z|\ge|z-\xi|$, and the area at most $C R s$. Sum dyadically. Thus the total with the data is bounded by $C\sum_s Ns\,e^{-Ns/2}\le C'$. Analyticity in $w$ follows by domination and the equation in $z$ holds distributionally. The column $z^N Y-\iota_P V$ is analytic and solves [(24.1.6)](#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale). To obtain an algebra column, dilate this bounded solution and use a fixed individual algebra inverse of $P$ to correct the uniformly small pairing error. That inverse exists by the maximal ideal theorem and polynomial density. The error can be made as small as needed after fixing the row. This adds at most one to the uniform bound.

<a id="part-a-corona-bound-from-the-pointwise-the-finite-chain"></a>

#### (ii) The finite chain

Let $P_0,\ldots,P_l$ be rows with the same bounds $a,b$. Assume $P_0$ has an inverse of norm $\le K_0$ and, for $i\ge1$,

<a id="equation-a-corona-bound-from-the-pointwise-variation-the-finite-chain"></a>

$$
A_i=P_i-P_{i-1}\in z^{N_i}\mathcal A^{1\times m},\qquad
                \|\partial_z P_i\|_\infty\le b N_i .
\tag{24.1.7}
$$

 Write $\mathcal A=A(\mathbb D^2)$. The integers $N_i\ge1$ need not be distinct. The following bound has no length factor:

<a id="equation-a-corona-bound-from-the-pointwise-variation-the-finite-chain-2"></a>

$$
{\rm cost}(P_l)\le K_0
         \exp\left(C(a,b,m)\sup_{\mathbb T^2}
                                    \sum_{i=1}^l |A_i|\right).
\tag{24.1.8}
$$

 Indeed take $P_i T_i=z^{N_i}$ by [(24.1.6)](#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale) and put $R_i=I_m-T_i(A_i/z^{N_i})$. Then

$$
P_{i-1}=P_i R_i,\qquad
        \|R_i(z,w)\|\le1+C |A_i(z,w)|\quad((z,w)\in\mathbb T^2).
$$

 The ordered product $R_l R_{l-1}\cdots R_1$ carries any inverse of $P_0$ to an inverse of $P_l$. Bound the product **pointwise** on the torus before taking the supremum. This yields [(24.1.8)](#equation-a-corona-bound-from-the-pointwise-variation-the-finite-chain-2). No factor is asserted to be invertible as a matrix.

<a id="part-a-corona-bound-from-the-pointwise-keeping-the-gap-at-every-intermediate-row"></a>

#### (iii) Keeping the gap at every intermediate row

There is a fixed real smooth compactly supported function $\chi$ on $[0,\infty)$, equal to one on $[0,c]$, zero on $[C,\infty)$, with $0<c<1<C$, depending only on $\delta$, such that for $F=\sum_{k\ge0} z^k F_k(w)$, the sums

$$
P_i(z,w)=\sum_{k\ge0}\chi(2^{-i}k)z^kF_k(w),\quad i\ge0,
 \qquad P_{-1}=F_0(w)
$$

 satisfy

<a id="equation-a-corona-bound-from-the-pointwise-variation-keeping-the-gap-at-every-intermediate"></a>

$$
\|P_i-F(e^{-2^{-i}}z,w)\|_\infty\le\delta/4,\qquad
      3\delta/4\le |P_i|\le2\quad(i\ge0).
\tag{24.1.9}
$$

 For clarity, to obtain $\chi$, modify $e^{-t}$ near zero by $(1-e^{-t})\phi(t/c)$ with a smooth compactly supported $\phi$ equal to one on $[-1,1]$ and zero outside $[-2,2]$. Then cut the exponential off smoothly past a large $C/2$, making it vanish for $t\ge C$. Extend the two **differences** from $e^{-t}$ to the full line by the same small-scale formula at zero and by zero on the negative half-line for the high tail. The $L^1$ norms of their Fourier transforms tend to zero with $c\downarrow0$ and $C\uparrow\infty$. Indeed rescale the first to fixed support with two derivatives $O(c)$, and use the $L^1$ norms of the function and two derivatives for the exponentially small high tail. For any such difference $d$, the multiplier with coefficients $d(2^{-i}k)$ is an integral of rotations of $F$ with norm at most the Fourier $L^1$ norm, using the inversion normalization. This proves [(24.1.9)](#equation-a-corona-bound-from-the-pointwise-variation-keeping-the-gap-at-every-intermediate). The corresponding $\chi$ has finite total variation and the sums converge uniformly to $F$ as $i\to\infty$, by polynomial density and the uniform multiplier bound.

Take $N_0=1,\ N_i=\max(1,\lfloor c\,2^{i-1}\rfloor)$ for $i\ge1$. Every difference $A_i=P_i-P_{i-1}$ is divisible by $z^{N_i}$, including the first difference. The degree of $P_i$ is at most $C'_\delta N_i$, so Bernstein's inequality gives the derivative bound in [(24.1.7)](#equation-a-corona-bound-from-the-pointwise-variation-the-finite-chain) with a larger fixed $b$. The initial row has the ordinary disk bound. We conclude

<a id="equation-a-corona-bound-from-the-pointwise-variation-keeping-the-gap-at-every-intermediate-2"></a>

$$
\boxed{\quad {\rm cost}(F)\le C_{\delta,m}
           \exp(C_{\delta,m}\,\mathcal V_\chi(F)),\qquad
 \mathcal V_\chi(F)=\sup_{\mathbb T^2}
               \sum_{i\ge0}|P_i-P_{i-1}| .\quad}
\tag{24.1.10}
$$

 For finite variation, use [(24.1.8)](#equation-a-corona-bound-from-the-pointwise-variation-the-finite-chain-2) for each partial sum and take $i$ large enough that the inverse of $P_i$ pairs with $F$ within $1/2$ of one. Division gives the bound, absorbing a factor two.

In particular a sufficient condition for a uniform theorem is a common bound on

<a id="equation-a-corona-bound-from-the-pointwise-variation-keeping-the-gap-at-every-intermediate-3"></a>

$$
\sup_{|w|=1}\sum_{k\ge1}|F_k(w)|.
\tag{24.1.11}
$$

 Indeed the sum of the absolute cutoff increments at each frequency is bounded by a constant depending only on $\chi$. This uses a pointwise sum in the parameter $w$, and imposes no restriction on the individual degrees or the number of frequencies. In [(24.1.10)](#equation-a-corona-bound-from-the-pointwise-variation-keeping-the-gap-at-every-intermediate-2) even the supremum in the $z$-angle is outside the sum.

<a id="part-a-corona-bound-from-the-pointwise-a-limitation"></a>

#### (iv) A limitation

There is no general uniform bound on $\mathcal V_\chi$. For instance, fix a nonzero sufficiently small real $t$ and let $f(z)=e^{-\pi |t|/2}(1-z)^{it}$ using the holomorphic logarithm in the right half-plane. Its norm is at most one and its modulus is bounded below by $e^{-\pi |t|}$. The Abel values $f(e^{-2^{-i}})$ rotate through an unbounded total angle. More directly for **this** filter, the smoothed values at 1 for this disk function track the Abel values to within $\delta/4$ by the multiplier argument in [(24.1.9)](#equation-a-corona-bound-from-the-pointwise-variation-keeping-the-gap-at-every-intermediate), which uses only the bounded norm. Choose $t$ so that $e^{-\pi|t|}>3/4$, take $\delta=1/2$, and take separated indices at which the Abel values are alternately near opposite points. This is possible, for example with $t\log 2=\pi/k_0$ for an integer $k_0$ sufficiently large, by the asymptotic $\log(1-e^{-2^{-i}})=-i\log 2+o(1)$ with $i$ the integer index. For any fixed finite list of such indices replace $f$ by $f(rz)$ with $r<1$ sufficiently close to one. These algebra examples retain the gap and have unbounded variation along the lists. A zero entry may be appended to make a two-generator row. The example has a uniform inverse, so it obstructs only the use of [(24.1.10)](#equation-a-corona-bound-from-the-pointwise-variation-keeping-the-gap-at-every-intermediate-2) as a general estimate. Uniform approximation and strictness remain open.

<a id="lemma-ordered-iteration-and-analytic-cutoffs"></a>

### Lemma 24.1.3. Ordered iteration and analytic cutoffs

We use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) and [(24.1.6)](#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale). Write $\mathcal A=A(\mathbb D^2)$ and $F\in\mathcal A^{1\times m}$ with $\delta\le |F|\le1$ on the closed bidisk. Euclidean vector norms.

<a id="part-ordered-iteration-and-analytic-cutoffs-pointwise-ordered-iteration"></a>

#### (i) Pointwise ordered iteration

Suppose $0=N_0<N_1<\cdots<N_J$ are any integers. Write $a_j\in z^{N_j}\mathcal A$ for $1\le j\le J$ and suppose $\sup_{\mathbb T^2}\sum_{j=1}^J |a_j|\le D$. Assume there are analytic columns and scalars of norm at most $K$ satisfying

<a id="equation-ordered-iteration-and-analytic-cutoffs-pointwise-ordered-iteration"></a>

$$
z^{N_i}=F C_i+\sum_{j>i}a_j h_{ij},\qquad
                       0\le i\le J.
\tag{24.1.12}
$$

 Then $F$ has an exact inverse of norm at most $K e^{K D}$. Indeed in descending order put

$$
B_i=C_i+\sum_{j>i}(a_j/z^{N_j})h_{ij}B_j .
$$

 One has $F B_i=z^{N_i}$. On the torus all products of length $l$ arising in $B_0$ have strictly increasing indices and are majorized in sum by $K^{l+1}D^l/l!$, by expanding the full $l$-th power. This proves the bound, even when the number of steps diverges. It also suffices in [(24.1.12)](#equation-ordered-iteration-and-analytic-cutoffs-pointwise-ordered-iteration) to have an extra term $z^{N_i}E_i$ on the right with common $\|E_i\|_\infty\le c<1$, by division by $1-E_i$ before applying the argument.

There is a Hilbert-space variant. Assume instead $\sup_{\mathbb T^2}\sum|a_j|^2\le D^2$ and $\sup_i\sup_{\mathbb T^2}\sum_{j>i}|h_{ij}|^2\le K^2$. The resulting bound is

<a id="equation-ordered-iteration-and-analytic-cutoffs-pointwise-ordered-iteration-2"></a>

$$
K\sum_{l\ge0} (KD)^l/\sqrt{l!}.
\tag{24.1.13}
$$

 For chains of length $l$ the sum of the squared products of the $h$'s is at most $K^{2l}$, by successive summation. The sum of the squared products of the $a$'s is at most $D^{2l}/l!$. Use Cauchy–Schwarz. All bounds here are pointwise before taking the supremum.

<a id="part-ordered-iteration-and-analytic-cutoffs-cutoffs-for-large-radial-deviations"></a>

#### (ii) Cutoffs for large radial deviations

Take $N_0=0,\ N_i=2^{i-1}$ for $i\ge1$ and $n_i=\max(1,N_i)$. For each integer $k\ge1$, write

$$
L_i=k n_i,\qquad F_i=F(e^{-1/L_i}z,w).
$$

 Suppose for each row there are functions $\phi_i\in z^{N_i}\mathcal A,\ i\ge1$, with

<a id="equation-ordered-iteration-and-analytic-cutoffs-cutoffs-for-large-radial-deviations"></a>

$$
\sup_{\mathbb T^2}\left(\sup_{i\ge1}|\phi_i|
            +\sum_{i\ge1}|\phi_i-\phi_{i+1}|\right)\le D,
\tag{24.1.14}
$$

 and suppose

<a id="equation-ordered-iteration-and-analytic-cutoffs-cutoffs-for-large-radial-deviations-2"></a>

$$
\inf_{k\ge1}\ \sup_{F,\ i\ge0}
                \|(1-\phi_{i+1})(F-F_i)\|_\infty=0 .
\tag{24.1.15}
$$

 The family then has a uniform corona bound. In fact only one $k$ with [(24.1.15)](#equation-ordered-iteration-and-analytic-cutoffs-cutoffs-for-large-radial-deviations-2)'s inner supremum sufficiently small depending on $m,\delta$ is needed. The cutoffs can be chosen for that $k$. The zeros at the origin, not positivity or monotonicity, are the conditions on individual cutoffs.

To prove this, use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with tolerance one and [(24.1.6)](#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale) to write

$$
F G_i+z^{N_i+L_i}H_i=z^{N_i},\qquad F_i V_i=z^{L_i}.
$$

 Here $\|H_i\|_\infty,\|V_i\|_\infty\le C_{\delta,m}$ and $\|G_i\|_\infty\le C_{\delta,m}(1+\log(k+2))^\gamma$ including $i=0$. Hence

<a id="equation-ordered-iteration-and-analytic-cutoffs-cutoffs-for-large-radial-deviations-3"></a>

$$
z^{N_i}=F\left(G_i+z^{N_i}H_i V_i\right)+z^{N_i}D_i,\qquad
                 D_i=H_i(F_i-F)V_i .
\tag{24.1.16}
$$

 Choose one common $k$ such that $\|(1-\phi_{i+1})D_i\|_\infty \le1/2$. For each row choose $J\ge1$ sufficiently large that $\|D_J\|_\infty\le1/2$, by its individual continuity. For $j<J$ take $a_j=\phi_j-\phi_{j+1}$, and take $a_J=\phi_J$. For $i<J$ split $D_i=(1-\phi_{i+1})D_i+\sum_{j>i}a_j D_i$. For $i=J$ take the entire $D_J$ as error. This gives [(24.1.12)](#equation-ordered-iteration-and-analytic-cutoffs-pointwise-ordered-iteration) with removable errors and a common bound independent of $J$. The integer $J$ is chosen **after** the common $k$.

<a id="part-ordered-iteration-and-analytic-cutoffs-moving-boundary-sets"></a>

#### (iii) Moving boundary sets

Let $q_1,\ldots,q_b$ be disk algebra functions of $w$, each of norm at most one, varying freely with $F$, where $b$ is fixed. A sufficient condition for the preceding result is

<a id="equation-ordered-iteration-and-analytic-cutoffs-moving-boundary-sets"></a>

$$
|\partial_z F(z,w)|\le
                   A\big/\min_{1\le h\le b}|1-zq_h(w)|
\tag{24.1.17}
$$

 in the open bidisk, with fixed $A<\infty$. There is no hypothesis on the derivatives or degrees in $w$. In [(24.1.17)](#equation-ordered-iteration-and-analytic-cutoffs-moving-boundary-sets) one may work up to the $w$-circle at interior $z$ by the Cauchy formula and continuity.

For $|t|\le1$ set

$$
\psi_N(t)=\frac{t^N}{1+N(1-t)},\qquad
     \phi_i=1-\prod_{h=1}^b(1-\psi_{N_i}(zq_h(w))).
$$

 These satisfy [(24.1.14)](#equation-ordered-iteration-and-analytic-cutoffs-cutoffs-for-large-radial-deviations). Indeed with $d=|1-t|$, one has $|1-\psi_N(t)|\le2Nd,\ |\psi_N(t)|\le\min(1,1/(Nd))$ with the natural convention at zero. The dyadic differences are summable with a uniform bound by splitting at $Nd=1$. The product estimate follows by telescoping at each difference. Every term of $\phi_i$ is divisible by $z^{N_i}$. For $d=\min_h |1-zq_h(w)|$ we have $|1-\phi_{i+1}|\le C_b \min(1,n_i d)$. If $d\ge2/L_i$, integrate [(24.1.17)](#equation-ordered-iteration-and-analytic-cutoffs-moving-boundary-sets) along the radial segment to bound $|F-F_i|\le2A/(L_i d)$. Use the bound two for $d<2/L_i$. Together these give $\|(1-\phi_{i+1})(F-F_i)\|_\infty \le C_b(1+A)/k$. This proves [(24.1.15)](#equation-ordered-iteration-and-analytic-cutoffs-cutoffs-for-large-radial-deviations-2).

For example $e^{-\pi|t|/2}(1-rzq(w))^{it}$ with $t$ a fixed real number and $0<r<1$ satisfies [(24.1.17)](#equation-ordered-iteration-and-analytic-cutoffs-moving-boundary-sets) using $r q(w)$. The example in [Proposition 24.1.2(iv)](#part-a-corona-bound-from-the-pointwise-a-limitation) shows that the pointwise variation of smooth approximants of $F$ need not stay bounded even in the class [(24.1.17)](#equation-ordered-iteration-and-analytic-cutoffs-moving-boundary-sets). Here the variation bound is imposed instead on auxiliary functions. This example serves only to separate the sufficient conditions.

For general rows neither the analytic cutoffs [(24.1.14)](#equation-ordered-iteration-and-analytic-cutoffs-cutoffs-for-large-radial-deviations)–[(24.1.15)](#equation-ordered-iteration-and-analytic-cutoffs-cutoffs-for-large-radial-deviations-2) nor the more flexible ordered identities [(24.1.12)](#equation-ordered-iteration-and-analytic-cutoffs-pointwise-ordered-iteration) with uniform bounds have been constructed. A proof of either would solve the uniform bidisk problem. The construction above exploits the analytic orientation $1-zq(w)$ and does not replace it by $z-q(w)$.

<a id="proposition-uniform-corona-bounds-for-variation-near-finitely-many-moving-graphs"></a>

### Proposition 24.1.4. Uniform corona bounds for variation near finitely many moving graphs

Uses [(24.1.6)](#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale), [(24.1.9)](#equation-a-corona-bound-from-the-pointwise-variation-keeping-the-gap-at-every-intermediate) and [(11.5.26)](semigroup-curves-and-concentrated-measures.md#equation-moving-factors-at-many-scales-an-estimate-simultaneous-in-the-scale), hence [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible). The input from one-variable corona is only for rows of fixed length. No hypothesis on $B_z$, strictness or failure is made.

<a id="part-uniform-corona-bounds-for-variation-near-statement"></a>

#### (i) Statement

Write $\mathcal A=A(\mathbb D^2)$. Let $F\in\mathcal A^{1\times m}$ satisfy $\delta\le |F|\le1$ on the closed bidisk. Let $q_h(w)$ and $p_l(w)$ be two finite lists of disk algebra functions bounded by one, with total length at most $b$. Lists can be empty and may vary with the row. Put

$$
d(z,w)=\min\big(\{1\}\cup\{|z-q_h(w)|\}_h
                         \cup\{|1-zp_l(w)|\}_l\big).
$$

 Suppose that for a common $A<\infty$,

<a id="equation-uniform-corona-bounds-for-variation-near-finitely-statement"></a>

$$
d(z,w)|\partial_z F(z,w)|\le A
\tag{24.1.18}
$$

 in the open bidisk. Then there is an exact inverse of norm at most $C(\delta,m,b,A)$ in the bidisk algebra. There is no graph separation assumption and no degree bound on the functions of $w$.

One may adjoin $q_0=0$ to ensure a nonempty first list. This only weakens [(24.1.18)](#equation-uniform-corona-bounds-for-variation-near-finitely-statement), and does not change $d$ on the torus. The estimates below allow that extra list entry. On the torus $z\mapsto d(z,w)$ changes by at most the distance moved, also when comparing to points inside the disk at the same $w$. By limits in $w$, [(24.1.18)](#equation-uniform-corona-bounds-for-variation-near-finitely-statement) holds for interior $z$ and boundary $w$. Consequently, on the torus with $d=d(z,w)>0$,

<a id="equation-uniform-corona-bounds-for-variation-near-finitely-statement-2"></a>

$$
|F(z,w)-F(e^{-1/L}z,w)|\le C_A\min(1,1/(Ld)),\qquad L\ge1.
\tag{24.1.19}
$$

 Integrate on the radial segment when $Ld\ge2$, and otherwise use the uniform bound. The same argument on straight chords yields $|F(z,w)-F(\zeta,w)|\le C_A\min(1,|z-\zeta|/d)$ on the circle, using $|z-\zeta|<d/2$ for the integration case.

<a id="part-uniform-corona-bounds-for-variation-near-smooth-partial-rows"></a>

#### (ii) Smooth partial rows

Take the rows $P_i$ from [(24.1.9)](#equation-a-corona-bound-from-the-pointwise-variation-keeping-the-gap-at-every-intermediate), $i\ge0,\ P_{-1}=F(0,w)$. For $N_0=1,\ N_i=\max(1,\lfloor c\,2^{i-1}\rfloor)$ for $i\ge1$ with $c=c_\delta$ as there, we have $N_i\asymp_\delta 2^i$, $N_i$ nondecreasing, $\deg_z P_i\le C_\delta N_i$, and

$$
\Delta P_i=P_i-P_{i-1}\in z^{N_i}\mathcal A^{1\times m},
       \qquad F-P_{i-1}\in z^{N_i}\mathcal A^{1\times m}.
$$

 The uniform bounds $3\delta/4\le |P_i|\le 2$ hold on the bidisk. On the torus [(24.1.18)](#equation-uniform-corona-bounds-for-variation-near-finitely-statement) also gives

<a id="equation-uniform-corona-bounds-for-variation-near-finitely-smooth-partial-rows"></a>

$$
|F-P_i|\le C\min(1,1/(N_i d)),\qquad
 |\Delta P_i|\le C\min(1,1/(N_i d)).
\tag{24.1.20}
$$

 Indeed extend the cutoff in [(24.1.9)](#equation-a-corona-bound-from-the-pointwise-variation-keeping-the-gap-at-every-intermediate) evenly to the line. This is smooth since it is constant near zero. Its periodic convolution kernel is bounded by $C 2^i(1+2^i|\theta|)^{-3}$ for $|\theta|\le\pi$, by three discrete differences and the trivial bound. It has integral one and absolute first moment $\le C2^{-i}$. Apply the chord estimate and then subtract. The first step uses boundedness and $N_0=1,\ d\le1$. At $d=0$ only the constant bound in [(24.1.20)](#equation-uniform-corona-bounds-for-variation-near-finitely-smooth-partial-rows) is used. Also $P_i\to F$ uniformly for each individual row.

<a id="part-uniform-corona-bounds-for-variation-near-coherent-inverses-on-one-graph-and-lifting-their-increments"></a>

#### (iii) Coherent inverses on one graph and lifting their increments

Fix one $q=q_h$. Put $D_i(w)=P_i(q(w),w)$ for $i\ge-1$ and $D(w)=F(q(w),w)$. Choose uniformly bounded disk algebra inverses $Y$ for $D$ and $Z_i$ for $D_i$. The disk theorem supplies these by dilation and a small residual correction. Set

$$
Y_i=Y+Z_i(1-D_iY),\qquad i\ge-1.
$$

 Then $D_iY_i=1$ and the $Y_i$ are uniformly bounded. Moreover there exist disk algebra columns $v_i$ with

<a id="equation-uniform-corona-bounds-for-variation-near-finitely-coherent-inverses-on-one-graph-and"></a>

$$
Y_i-Y_{i-1}=q^{N_i}v_i,\qquad \|v_i\|_\infty\le C
                       \quad(i\ge0).
\tag{24.1.21}
$$

 Indeed both terms $Y_i-Y,\ Y_{i-1}-Y$ have this factor, with bounded quotients, since $1-D_j Y=(D-D_j)Y$ and $(F-P_j)/z^{N_i}$ has norm at most three for $j=i-1,i$. Use its pullback to the graph, even at zeros of $q$.

For $N\ge1,\ a=\lceil N/2\rceil$, put

$$
K_N(z,q)=\frac1{N-a+1}\sum_{l=a}^N z^l q^{N-l}.
$$

 It is bounded by one, has value $q^N$ at $z=q$, and satisfies

$$
|K_N(z,q)|\le\min(1,4/(N|z-q|)),\qquad
 |K_N(z,q)-q^N|\le N|z-q|
 \quad (|z|,|q|\le1).
$$

 Multiply by $z-q$ for the first estimate and telescope the powers for the second. Define

$$
G_{-1}^h=Y_{-1},\qquad
  G_i^h=Y_{-1}+\sum_{j=0}^i K_{N_j}(z,q(w))v_j(w).
$$

 These columns have degree $O_\delta(N_i)$ in $z$ and satisfy $G_i^h(q(w),w)=Y_i(w)$. They are bounded independently of $i$ on the **entire** bidisk. For $u=|z-q(w)|$, replace $K_{N_j}$ by $q^{N_j}$ on the initial segment $N_j u\le1$. The error is bounded by $C\sum_{N_j u\le1}N_j u\le C'$, and the replaced terms telescope by [(24.1.21)](#equation-uniform-corona-bounds-for-variation-near-finitely-coherent-inverses-on-one-graph-and) with $Y_{-1}$ to a single bounded column. The remainder costs at most $C\sum_{N_j u>1}(N_j u)^{-1}\le C'$. If $u=0$ use [(24.1.21)](#equation-uniform-corona-bounds-for-variation-near-finitely-coherent-inverses-on-one-graph-and) alone. The dyadic comparisons include the bounded number of initial repeated scales. Thus

<a id="equation-uniform-corona-bounds-for-variation-near-finitely-coherent-inverses-on-one-graph-and-2"></a>

$$
\|\Delta G_i^h(z,w)\|\le C\min(1,1/(N_i d)),\qquad
                \Delta G_i^h\in z^{\lceil N_i/2\rceil}\mathcal A^m
\tag{24.1.22}
$$

 on the torus for the estimate. The lift of the *differences*, with a common terminal inverse in [(24.1.21)](#equation-uniform-corona-bounds-for-variation-near-finitely-coherent-inverses-on-one-graph-and), is essential to this construction.

<a id="part-uniform-corona-bounds-for-variation-near-simultaneous-zeros-and-the-final-residual"></a>

#### (iv) Simultaneous zeros and the final residual

Write

$$
R_i^h=1-P_i G_i^h,\qquad R_i=\prod_h R_i^h,\qquad
                 1-R_i=P_i U_i .
$$

 Here $U_i=\sum_h G_i^h\prod_{h'<h}R_i^{h'}$ in any fixed ordering. All these functions are uniformly bounded, and $R_{-1}=0$. Each $R_i$ vanishes on every graph, without a division by the distance between two graphs. In particular

$$
|R_i(z,w)|\le C N_i |z-q_h(w)|
$$

 for every $h$ by the degree bound and Bernstein's inequality in $z$, also on the chord ending at the graph. Moreover $\Delta R_i$ is divisible by $z^{\lceil N_i/2\rceil}$ and $|\Delta R_i|\le C\min(1,1/(N_i d))$ by [(24.1.20)](#equation-uniform-corona-bounds-for-variation-near-finitely-smooth-partial-rows), [(24.1.22)](#equation-uniform-corona-bounds-for-variation-near-finitely-coherent-inverses-on-one-graph-and-2).

For the second list put

$$
\psi_N(t)=t^N/(1+N(1-t)),\qquad
 B_i=\prod_l(1-\psi_{N_i}(zp_l(w))),\qquad S_i=B_i R_i\quad(i\ge0),
 \qquad S_{-1}=0 .
$$

 An empty product is one. Since $|\psi_N|\le\min(1,1/(N|1-t|))$ and $|1-\psi_N|\le2N|1-t|$, the bounded functions $S_i$ satisfy

<a id="equation-uniform-corona-bounds-for-variation-near-finitely-simultaneous-zeros-and-the-final-residual"></a>

$$
\begin{aligned}
 a_i&=S_i-S_{i-1}\in z^{n_i}\mathcal A,\qquad
                n_i=\max(1,\lfloor N_i/4\rfloor),\\
 |a_i|&\le C\min(N_i d,1/(N_i d))\quad\text{on }\mathbb T^2 .
 \end{aligned}
\tag{24.1.23}
$$

 At $d=0$ the bound means zero. For the first bound, the increments of $R_i$ have the stated divisibility and $B_i-B_{i-1}$ is divisible by $z^{N_{i-1}}$, where $N_{i-1}\ge n_i$. Use $R_{-1}=0$ separately at $i=0$. For the estimate near a graph, use the smallness of $R_i$ for the first list or $B_i$ for the second, and also for the preceding step. Away from all graphs use the bound on $\Delta R_i$ and $|1-B_j|\le C/(N_j d)$ for $j=i-1,i$. This proves [(24.1.23)](#equation-uniform-corona-bounds-for-variation-near-finitely-simultaneous-zeros-and-the-final-residual).

To conclude, $\sum_{i\ge0}|a_i|\le C$ pointwise. By [(24.1.19)](#equation-uniform-corona-bounds-for-variation-near-finitely-statement-2), [(24.1.23)](#equation-uniform-corona-bounds-for-variation-near-finitely-simultaneous-zeros-and-the-final-residual) and $n_i\asymp_\delta N_i$,

<a id="equation-uniform-corona-bounds-for-variation-near-finitely-simultaneous-zeros-and-the-final-residual-2"></a>

$$
\sup_{\mathbb T^2}\sum_{i\ge0}|a_i|
            |F(z,w)-F(e^{-1/(k n_i)}z,w)|
                \le C\,\frac{1+\log k}{k},\qquad k\ge2.
\tag{24.1.24}
$$

 Split at $N_i d=1/k,1$, summing geometric tails and at most $C_\delta(1+\log k)$ middle terms of size $O(1/k)$. Take a **finite** terminal $J$. The identity

<a id="equation-uniform-corona-bounds-for-variation-near-finitely-simultaneous-zeros-and-the-final-residual-3"></a>

$$
1=P_J U_J+\sum_{i=0}^J a_i+T_J,\qquad
                       T_J=(1-B_J)R_J\in z^{N_J}\mathcal A
\tag{24.1.25}
$$

 holds with $\|T_J\|_\infty\le C$. Choose $k$ common to all rows so that [(11.5.26)](semigroup-curves-and-concentrated-measures.md#equation-moving-factors-at-many-scales-an-estimate-simultaneous-in-the-scale) for $p=1$ and [(24.1.24)](#equation-uniform-corona-bounds-for-variation-near-finitely-simultaneous-zeros-and-the-final-residual-2) gives total error below $1/8$ in dividing the finite sum. The terminal factor contributes at most $C\|F-F(e^{-1/(kN_J)}z,w)\|_\infty$ to the error by [(11.5.26)](semigroup-curves-and-concentrated-measures.md#equation-moving-factors-at-many-scales-an-estimate-simultaneous-in-the-scale), and replacing $P_J U_J$ by $F U_J$ costs $\le C\|P_J-F\|_\infty$. Choose $J$ sufficiently large for this particular row to make both of these below $1/8$. The column norm is bounded independently of $J$ by [(11.5.26)](semigroup-curves-and-concentrated-measures.md#equation-moving-factors-at-many-scales-an-estimate-simultaneous-in-the-scale), [(24.1.23)](#equation-uniform-corona-bounds-for-variation-near-finitely-simultaneous-zeros-and-the-final-residual) and the bound for $U_J$. Division by the resulting pairing gives the asserted exact inverse.

The graph argument uses finitely many bounded disk inverses per level and a product over the graph list. Its constants have not been shown uniform in the number of graphs. General data need not satisfy [(24.1.18)](#equation-uniform-corona-bounds-for-variation-near-finitely-statement). This does not settle the general endpoint or the bidisk problem.

<a id="proposition-degree-free-high-power-division-near-branched-graphs"></a>

### Proposition 24.1.5. Degree-free high-power division near branched graphs

We extend the proof of [(24.1.18)](#equation-uniform-corona-bounds-for-variation-near-finitely-statement) using the matrix theorem [Theorem 30.3.1](cyclic-and-branched-covers.md#theorem-uniform-matrix-inverses-on-branched-covers). Inputs [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), [(24.1.9)](#equation-a-corona-bound-from-the-pointwise-variation-keeping-the-gap-at-every-intermediate), [(11.5.26)](semigroup-curves-and-concentrated-measures.md#equation-moving-factors-at-many-scales-an-estimate-simultaneous-in-the-scale) as in that proof. The columns in the matrix theorem need not commute with the shift.

<a id="part-degree-free-high-power-division-near-the-assertion-and-its-limitation"></a>

#### (i) The assertion and its limitation

Let $F\in\mathcal A^{1\times m}$ be a bidisk algebra row with the closed bidisk bounds $\delta\le |F|\le1$. Fix an integer $D\ge1$. Take a total of at most $b$ disk algebra contractions $q_h,p_l$ of $w$, and positive integers $d_h,e_l\le D$. Set

$$
\rho(z,w)=\min\left(\{D^{-1}\}
   \cup\{|z^{d_h}-q_h(w)|/d_h\}_h
   \cup\{|1-z^{e_l}p_l(w)|/e_l\}_l\right).
$$

 Under the condition $\rho|\partial_z F|\le A$ on the open bidisk, there is a column $T\in\mathcal A^m$ satisfying

<a id="equation-degree-free-high-power-division-near-branched-the-assertion-and-its-limitation"></a>

$$
F T=z^D,\qquad\|T\|_\infty\le C(\delta,m,b,A).
\tag{24.1.26}
$$

 In particular the bound is **independent** of $D$, the total number of sheets, and collisions of any of the graphs. This includes [(24.1.18)](#equation-uniform-corona-bounds-for-variation-near-finitely-statement) for $D=1$, by using [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) once more with $n=0,D=1$.

If $F U+z^D H=1$ with a common bound for $U,H$, [(24.1.26)](#equation-degree-free-high-power-division-near-branched-the-assertion-and-its-limitation) gives a uniform exact inverse. For example this applies when $F-F(0,w)\in z^D\mathcal A^{1\times m}$, by an ordinary disk inverse. More generally a uniformly invertible row congruent to $F$ modulo $z^D$ with bounded norm suffices. The remaining low powers cannot just be omitted for general $D$. Arbitrary degree-$D$ polynomials already meet the derivative hypothesis without any graphs, by Bernstein.

<a id="part-degree-free-high-power-division-near-scalarization-on-a-graph"></a>

#### (ii) Scalarization on a graph

Write $S_d(u)e_j=e_{j+1}$ for $0\le j<d-1$ and $S_d(u)e_{d-1}=u e_0$. For an $m$-tuple of $d$-square matrices $Y=(Y_\alpha)_\alpha$ regarded as a block column, define the scalar column of polynomials in $z$ by

<a id="equation-degree-free-high-power-division-near-branched-scalarization-on-a-graph"></a>

$$
(\mathcal T_d Y)_\alpha(z)
        =\frac1d\sum_{a,c=0}^{d-1} z^{d+a-c}(Y_\alpha)_{ac}.
\tag{24.1.27}
$$

 It has degree at most $2d-1$, vanishes at zero and satisfies $|\mathcal T_d Y(z)|\le\|Y\|$ for $|z|\le1$, by testing on the normalized Fourier vectors on the circle. This is linear over functions of $w$ alone. If

$$
P(S_d(q(w)),w)Y(w)=I_d
$$

 then on the graph $z^d=q(w)$,

<a id="equation-degree-free-high-power-division-near-branched-scalarization-on-a-graph-2"></a>

$$
P(z,w)\mathcal T_d Y(z,w)=z^d .
\tag{24.1.28}
$$

 Indeed $(1,z,\ldots,z^{d-1})$ is a left eigenrow of the shift at those points. Multiply the matrix identity on the left by this row and on the right by $(z^{d-c}/d)_{c=0}^{d-1}$. The formula works also at $z=0$. For algebra data use polynomial approximation and contractivity of the shift calculus. The power $z^d$ on the right side is significant.

<a id="part-degree-free-high-power-division-near-coherent-matrix-columns"></a>

#### (iii) Coherent matrix columns

Use [(24.1.9)](#equation-a-corona-bound-from-the-pointwise-variation-keeping-the-gap-at-every-intermediate) with scales $M_i=D2^i$, $i\ge0$, and smooth rows $P_i$. All the estimates there hold for these scales, since they use the Fourier inversion formula for an arbitrary rescaling. In particular $3\delta/4\le |P_i|\le2,\ \deg_z P_i\le C M_i$, and $F-P_i$ is divisible by $z^{\lfloor cM_i\rfloor}$, where $0<c<1$ is the flat part of the multiplier. The function $\rho$ is 1-Lipschitz in $z$ on the closed disk at fixed $w$. The argument of [(24.1.19)](#equation-uniform-corona-bounds-for-variation-near-finitely-statement-2)–[(24.1.20)](#equation-uniform-corona-bounds-for-variation-near-finitely-smooth-partial-rows) yields

<a id="equation-degree-free-high-power-division-near-branched-coherent-matrix-columns"></a>

$$
|F-P_i|\le C\min(1,(M_i\rho)^{-1}),\qquad
 |F(z,w)-F(e^{-1/L}z,w)|\le C\min(1,(L\rho)^{-1})
\tag{24.1.29}
$$

 on the torus, with the usual bound at zero.

Fix $h$, abbreviate $d=d_h,\ q=q_h$, and put $A_i(w)=P_i(S_d(q(w)),w)$ and $A_*(w)=F(S_d(q(w)),w)$. By [Theorem 30.3.1](cyclic-and-branched-covers.md#theorem-uniform-matrix-inverses-on-branched-covers) choose uniformly bounded matrix right inverses $Z_i$ of $A_i$ and $Y$ of $A_*$, in the disk algebra. To justify the algebra version first use the analytic theorem. For a constant $q$ on the unit circle use $r q$, then locally uniform limits, using continuity of the algebra data and normal families at the fixed dimensions. For any of the resulting bounded analytic solutions, dilate the solution in $w$ sufficiently close to the boundary and correct on the right by the inverse of its pairing. That pairing is uniformly close to the identity for this individual row and size, by uniform continuity of the matrix row. All the norm bounds used here can be enlarged by a fixed factor.

Put $Y_i=Y+Z_i(I-A_iY)$. For $i\ge1$ one has

<a id="equation-degree-free-high-power-division-near-branched-coherent-matrix-columns-2"></a>

$$
Y_i-Y_{i-1}=q^{k_i} v_i,\qquad
      k_i=\lfloor c M_{i-1}/d\rfloor,\qquad\|v_i\|_\infty\le C .
\tag{24.1.30}
$$

 Indeed $(F-P_j)/z^{dk_i}$ is uniformly bounded for $j=i-1,i$. Evaluate at the contraction using $S_d(q)^d=qI$ before taking the difference. Uniform row bounds follow for the functional calculus, for instance by the unitary diagonalization of $S_d(u)$ on $|u|=1$ and the maximum principle in $u$.

Use $K_N$ of [Proposition 24.1.4(iii)](#part-uniform-corona-bounds-for-variation-near-coherent-inverses-on-one-graph-and-lifting-their-increments), with $K_0=1$, and put

$$
G_i^h=\mathcal T_d Y_0+
          \sum_{j=1}^i K_{k_j}(z^d,q)\mathcal T_d v_j,\qquad
 R_i^h=z^d-P_iG_i^h.
$$

 These columns and residuals have degree $O(M_i)$ in $z$ and uniform norm. For the norm repeat the telescoping proof of [(24.1.22)](#equation-uniform-corona-bounds-for-variation-near-finitely-coherent-inverses-on-one-graph-and-2), now with $u=|z^d-q|$. In the range $k_j u\le1$ replace $K_{k_j}$ by $q^{k_j}$; the errors cost $C\sum k_j u$, the main terms telescope **inside** $\mathcal T_d$, and the rest cost $C\sum(k_j u)^{-1}$. Both sums on their respective ranges are uniformly bounded, since the positive $k_j$ grow at least by doubling. The indices with $k_j=0$ have zero replacement error. By [(24.1.28)](#equation-degree-free-high-power-division-near-branched-scalarization-on-a-graph-2), $R_i^h$ vanishes at every point of the graph.

On the torus with $u\le1/2$ there is a root $\zeta^d=q$ with $|z-\zeta|\le C u/d$; use $\zeta=z\exp(d^{-1}\log(q/z^d))$ with the logarithm near one. Bernstein on the chord gives

<a id="equation-degree-free-high-power-division-near-branched-coherent-matrix-columns-3"></a>

$$
|R_i^h|\le C M_i |z^d-q|/d .
\tag{24.1.31}
$$

 For $u>1/2$ this follows by boundedness since $M_i\ge d$. For $i\ge1$, $|\Delta G_i^h|\le C\min(1,(M_i\rho)^{-1})$. Indeed for $k_i\ge1$ use $k_i\ge c M_i/(4d)$ and the bound for $K_{k_i}$. When $k_i=0$, $M_i<2d/c\le2D/c$, so $M_i\rho\le2/c$. The positive $k_i$ also give divisibility of $\Delta G_i^h$ by $z^{\lceil k_i/2\rceil d}$.

<a id="part-degree-free-high-power-division-near-the-final-power"></a>

#### (iv) The final power

Let $d_*=\sum_h d_h,\ R_i=\prod_h R_i^h$ with the empty product one. Then $z^{d_*}-R_i=P_i U_i$ for uniformly bounded columns by the product difference identity. Put

$$
B_i=\prod_l \big(1-\psi_{\lceil M_i/e_l\rceil}
                              (z^{e_l}p_l(w))\big),\qquad
 S_i=z^D B_i R_i,\qquad S_{-1}=0
$$

 where $\psi_N$ is as in [Proposition 24.1.4](#proposition-uniform-corona-bounds-for-variation-near-finitely-many-moving-graphs). It follows that

<a id="equation-degree-free-high-power-division-near-branched-the-final-power"></a>

$$
a_i=S_i-S_{i-1}\in z^{n_i}\mathcal A,\qquad
 n_i=\max(D,\lfloor c M_i/16\rfloor),\qquad
 |a_i|\le C\min(M_i\rho,(M_i\rho)^{-1}) .
\tag{24.1.32}
$$

 For small $M_i\rho$, use [(24.1.31)](#equation-degree-free-high-power-division-near-branched-coherent-matrix-columns-3) at a minimizing first graph or $|1-\psi_N(t)|\le2N|1-t|$ at a minimizing second graph. If the minimum is $D^{-1}$ then $M_i\rho\ge1$. For large $M_i\rho$, take differences and use [(24.1.29)](#equation-degree-free-high-power-division-near-branched-coherent-matrix-columns), the preceding bound on $\Delta G_i^h$, and $|1-B_i|\le C/(M_i\rho)$. At $i=0$ boundedness suffices for the large side. The prefactor $z^D$ gives the indicated divisibility when $cM_i/16\le D$, including all zero-$k_i$ cases. At larger scales the powers in $\Delta G_i^h,\Delta P_i$ suffice, and $B_j-1$ is divisible by $z^{M_j}$. In particular $n_i\asymp_\delta M_i$.

Apply [(11.5.26)](semigroup-curves-and-concentrated-measures.md#equation-moving-factors-at-many-scales-an-estimate-simultaneous-in-the-scale) to [(24.1.32)](#equation-degree-free-high-power-division-near-branched-the-final-power) and use [(24.1.29)](#equation-degree-free-high-power-division-near-branched-coherent-matrix-columns) exactly as in [(24.1.24)](#equation-uniform-corona-bounds-for-variation-near-finitely-simultaneous-zeros-and-the-final-residual-2). With one common $k$ the total error for any finite sum can be made less than $1/8$, with one common column bound. The terminal identity is

$$
z^{D+d_*}=P_J z^D U_J+\sum_{i=0}^J a_i+
                          z^D(1-B_J)R_J .
$$

 The last term is bounded and divisible by $z^{M_J}$. Choose $J$ after $k$ to make the remaining two errors of the graph proof less than $1/8$ each.

For a **power** target a small error alone would not suffice. Here every error is divisible by $z^D$. To reach [(24.1.26)](#equation-degree-free-high-power-division-near-branched-the-assertion-and-its-limitation), apply [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with $n=D$ and upper exponent $2D+d_*$ to get

$$
z^D=F X+z^{2D+d_*} H,\qquad
                   \|X\|_\infty+\|H\|_\infty\le C(\delta,m,b).
$$

 In the preceding approximation of $z^{D+d_*}$, make the total absolute error less than $1/(2(1+\|H\|_\infty))$, by tightening the three tolerances using its **common** bound. Substitute the approximation multiplied by $z^D H$ into this identity. The result is $z^D=F T_0+z^D E$ with $\|E\|_\infty\le1/2$; divide by $1-E$. In fact the extra factor $z^D$ in this final substitution ensures divisibility even without tracking the powers in the error terms individually. This proves [(24.1.26)](#equation-degree-free-high-power-division-near-branched-the-assertion-and-its-limitation).

<a id="proposition-dispersion-on-arbitrary-lists-of-frequency-bands"></a>

### Proposition 24.1.6. Dispersion on arbitrary lists of frequency bands

This argument gives a quantitative consequence of the norming construction of [Proposition 39.1.1](localization-and-domination.md#proposition-a-norming-hankel-operator-and-simultaneous-cuts). The estimates in [Proposition 24.1.6(i)](#part-dispersion-on-arbitrary-lists-of-frequency-a-cut-identity-and-a-logarithmic-bound) are abstract and have sharp dependence on the number of selected bands. [Proposition 24.1.6(ii)](#part-dispersion-on-arbitrary-lists-of-frequency-a-consequence-with-the-power-costs-retained) uses the corona data and keeps the tolerances and the power budgets separate.

<a id="part-dispersion-on-arbitrary-lists-of-frequency-a-cut-identity-and-a-logarithmic-bound"></a>

#### (i) A cut identity and a logarithmic bound

Let $U,V$ be isometries, possibly on different Hilbert spaces, and let $D$ be a bounded operator with $D U=V^* D$. Put $P_n=I-U^nU^{*n},\ Q_n=I-V^nV^{*n}$, $n\ge0$. Exactly, for all $n\ge1$,

<a id="equation-dispersion-on-arbitrary-lists-of-frequency-bands-a-cut-identity-and-a-logarithmic"></a>

$$
\begin{aligned}
 \|(I-Q_n)D P_n\|&=\|D(P_{2n}-P_n)\|,\\
 \|Q_n D(I-P_n)\|&=\|(Q_{2n}-Q_n)D\|,\\
 a_n:=\|Q_n D-D P_n\|
   &=\max\{\|D(P_{2n}-P_n)\|,\ \|(Q_{2n}-Q_n)D\|\}.
 \end{aligned}
\tag{24.1.33}
$$

 Indeed $V^{*n}D P_n=D U^n P_n$, and $U^n P_n$ maps the low subspace isometrically onto the indicated difference. Apply the adjoint identity for the other side. The crossing blocks have orthogonal inputs and outputs. Write $a=\sup_n a_n$.

Let $I_1,\ldots,I_q$ be nonempty disjoint finite intervals of nonnegative integers in increasing order. Write $P_I=P_v-P_u$ for $I=[u,v)$, and similarly $Q_I$. Put $P_E=\sum P_{I_i}$, $Q_E=\sum Q_{I_i}$. Then

<a id="equation-dispersion-on-arbitrary-lists-of-frequency-bands-a-cut-identity-and-a-logarithmic-2"></a>

$$
\boxed{\qquad
    \|D P_E\|\le \max_i\|D P_{I_i}\|+
                        a\lceil\log_2 q\rceil .\qquad}
\tag{24.1.34}
$$

 The analogue holds for $\|Q_E D\|$. To prove this, split the list into two nearly equal parts at any integer cut between them. On the two-by-two array of the selected input and **all** output split at that cut, the off-diagonal part has norm at most $a$ by [(24.1.33)](#equation-dispersion-on-arbitrary-lists-of-frequency-bands-a-cut-identity-and-a-logarithmic). The diagonal parts have orthogonal inputs and outputs. Repeat inside the two intervals of the output, using the corresponding compressed crossing estimates. At most $\lceil\log_2 q\rceil$ levels are needed, and each last block is a compression of one column restriction. This proof permits arbitrary gaps and includes any unitary part of the output on the last side of every cut.

In particular for any $q$ selected dyadic octaves $[2^j,2^{j+1})$, $j\ge0$, the bound is $a(1+\lceil\log_2 q\rceil)$. If $\{0\}$ is included as a separate interval use $\max(a,\|D P_1\|)$ for the first term. For a unit $x$ with $\|D\|=1,\ \|D x\|^2\ge1-\rho^2$, and $y=D x$, we obtain

<a id="equation-dispersion-on-arbitrary-lists-of-frequency-bands-a-cut-identity-and-a-logarithmic-3"></a>

$$
\|P_E x\|\le\rho+\|D P_E\|,\qquad \|Q_E y\|\le \|Q_E D\|.
\tag{24.1.35}
$$

 In fact $\|x-D^*D x\|\le\rho$ by positivity. In particular if $\|P_E x\|\ge b>\rho+2a$ for a union of $q$ octaves and $a>0$, then $q\ge 2^{(b-\rho)/a-2}$. At $a=0$ every such finite union carries at most $\rho^2$ of the squared input norm.

The logarithm in [(24.1.34)](#equation-dispersion-on-arbitrary-lists-of-frequency-bands-a-cut-identity-and-a-logarithmic-2) is necessary even for Hankel matrices: in [(39.1.6)](localization-and-domination.md#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-matrix-hankel-obstruction) the $k=0$ block has norm one on an input supported on the $d$ octaves starting at $2^j$, while $a=O(1/\log d)$. Consequently one cannot replace $\log q$ by $o(\log q)$ with absolute constants. The script [calculation](../computations/hankel-cuts.py) checks the shifted matrix identity and the norming eigenvector at $3\le d\le5$. It also enumerates all offsets and all relevant integer cuts for $3\le d\le7$, with discrepancies in [(24.1.33)](#equation-dispersion-on-arbitrary-lists-of-frequency-bands-a-cut-identity-and-a-logarithmic) below $4\cdot10^{-16}$ in these tests. The proof above does not depend on the numerics.

<a id="part-dispersion-on-arbitrary-lists-of-frequency-a-consequence-with-the-power-costs-retained"></a>

#### (ii) A consequence with the power costs retained

Use the notation of [(39.1.1)](localization-and-domination.md#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-choice-of-tests-for-any)–[(39.1.2)](localization-and-domination.md#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-choice-of-tests-for-any-2), and normalize $D$ by its norm. Write $\lambda'=1/(K(F)\|D_{\rm old}\|)$, so for algebra columns $G$, $\|D U_{F G}\|\le\lambda'\|G\|_\infty$. Indeed $g F G-\lambda G$ is in the kernel and its products with the analytic space remain there. This bound also holds for $C_{F G}D$. For a positive ratio bound $r\ge1$ and $\epsilon>0$, denote by $B_\epsilon(r)$ a common column budget in [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) for $p=z,w$, $n<D_0$, $D_0/(n+1)\le r$, and $\|H\|_\infty\le s+\epsilon$. Here $s=S_z$, and the power $D_0$ is unrelated to the operator $D$. For each fixed $\epsilon$, the budget can be taken $C_\epsilon(1+\log(1+r))^\gamma$ as in [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible). Put

$$
t=\max(1,s+\epsilon),\qquad
 \alpha_\epsilon(r)=
        \sqrt{1-(1-\lambda'B_\epsilon(r))_+^2/t^2}.
$$

 For $I=[n,D_0)$ with this ratio bound,

<a id="equation-dispersion-on-arbitrary-lists-of-frequency-bands-a-consequence-with-the-power-costs"></a>

$$
\max\{\|D P_I\|,\ \|Q_I D\|\}\le\alpha_\epsilon(r).
\tag{24.1.36}
$$

 Indeed put $u=D^*v$ or $u=Dv$ on the respective sides for a unit vector $v$, and $T=U^*$ or $V^*$, respectively. Acting by [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) gives $\|T^n u\|\le t\|T^{D_0}u\|+ \lambda' B_\epsilon(r)$. Subtract the square of the lower bound for the second norm from the square of the first one. The difference is largest at first norm one, since $t\ge1$. The argument includes $n=0$.

Thus for any union of $q$ such intervals,

<a id="equation-dispersion-on-arbitrary-lists-of-frequency-bands-a-consequence-with-the-power-costs-2"></a>

$$
\begin{aligned}
 \|P_E x\|&\le\rho+\alpha_\epsilon(r)+
                              \alpha_{\epsilon'}(2)\lceil\log_2 q\rceil,\\
 \|Q_E y\|&\le\alpha_\epsilon(r)+
                              \alpha_{\epsilon'}(2)\lceil\log_2 q\rceil .
 \end{aligned}
\tag{24.1.37}
$$

 The tolerances in the two terms are independent. Under failure and $s\le1$, one may take $x=1$ in [(39.1.1)](localization-and-domination.md#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-choice-of-tests-for-any), $\rho=o(1)$, and $\epsilon,\epsilon'\downarrow0$ slowly, first fixing $r$. It is also valid for $r$ varying so long as $\lambda'B_\epsilon(r)\to0$. For instance [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) at the endpoint allows $\log(1+r)\le K(F)^A$ for any fixed $A>0$, by first taking a fixed positive $\gamma<1/A$ and then a slow diagonal in $\epsilon$. In this regime any fixed positive fraction of the squared norm requires exponentially many selected intervals in the reciprocal of the actual crossing bound $a$, by [(24.1.34)](#equation-dispersion-on-arbitrary-lists-of-frequency-bands-a-cut-identity-and-a-logarithmic-2)–[(24.1.36)](#equation-dispersion-on-arbitrary-lists-of-frequency-bands-a-consequence-with-the-power-costs). The same estimate holds for a sequence of disk automorphisms of either coordinate by precomposition in [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible).

These statements estimate all moving lists simultaneously, but lose a logarithm when the number of intervals is unrestricted. They do not give $s<1$. Example [(39.1.6)](localization-and-domination.md#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-matrix-hankel-obstruction) has no claimed scalar bidisk realization.

<a id="section-prefix-selection-and-ordered-variation"></a>

## 24.2. Prefix selection and ordered variation

Choosing a dyadic prefix by subdivision gives a pathwise estimate. The number of branches visited across different paths also enters the cost of selecting a common partition. Disk division with controlled variation is the one-variable input.

<a id="proposition-absolute-estimates-on-the-actual-leaves-of-disk-substitution-trees"></a>

### Proposition 24.2.1. Absolute estimates on the actual leaves of disk substitution trees

The inputs are [Proposition 19.2.2(v)](adaptive-disk-observations.md#part-connected-lifts-detected-by-a-summable-application-to-a-sufficient-criterion), [Proposition 19.2.7(i)](adaptive-disk-observations.md#part-moving-powers-disk-substitutions-and-finite-a-criterion-using-powers), [(19.2.41)](adaptive-disk-observations.md#equation-rounding-a-disk-partition-with-carleson-packing-statement)–[(19.2.43)](adaptive-disk-observations.md#equation-rounding-a-disk-partition-with-carleson-packing-statement-3), [Proposition 19.2.6(ii)](adaptive-disk-observations.md#part-constancy-of-adaptive-disk-observations-off-interpolating-sets-and-exceptional-regions) and the disk integral of [Lemma 19.1.3(ii)](adaptive-disk-observations.md#part-iterating-the-scalar-level-extension-by-domains-disk-integration-and-choices). This addresses the question after [(19.2.82)](adaptive-disk-observations.md#equation-using-disk-substitutions-as-inputs-to-further-what-the-graph-argument-does-and). It also works directly for queries on the original bidisk.

<a id="part-absolute-estimates-on-the-actual-leaves-statement"></a>

#### (i) Statement

Let $X$ be a countable disjoint union of full open bidisks, $A_X=H^\infty(X)$, $U_X$ the complement of the closure of the point evaluations in $M(A_X)$, and $C\subset U_X$ nonempty, compact and connected. A bounded scalar function is rigid if its character value is constant on every such continuum. A family is uniformly rigid when every assignment to countably many bidisks is rigid. A family of holomorphic maps $q$ into the open disk has **disk substitution** when all $H(q)$ are uniformly rigid, with arbitrary disk Schur functions $H$ varying by copy. A common finite bound on the $H$'s suffices by rescaling.

On each bidisk use an adaptive tree as in [Lemma 19.1.3(i)](adaptive-disk-observations.md#part-iterating-the-scalar-level-extension-by-the-assertion-and-a-recursive-class-of-parameters) with uniform depth $D$, overlap $B$ and partition bounds $K$ in [(19.1.17)](adaptive-disk-observations.md#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class). Each query is a function on the **full bidisk** from a family with disk substitution, allowed to depend on the copy and the preceding labels. The family condition is required also for arbitrary assignments and repetitions of the queries at a given depth. Finite unions of such families are allowed by partitioning the copies with finitely many idempotents. There is no [(19.1.21)](adaptive-disk-observations.md#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices-2) assumption for these queries.

There is a countable enlarged union $X'$ of full copies labeled by paths, allowing repetitions. Write $Y\subset X'$ for the union of the actual sets on the labeled copies cut out by

<a id="equation-absolute-estimates-on-the-actual-leaves-of-statement"></a>

$$
\theta_{\lambda}(q(x))>1/(4B)
             \quad\text{at each query along the path}.
\tag{24.2.1}
$$

 These sets lie in the usual leaves where the weights are positive. There is a compact connected $C'\subset U_{X'}$ projecting homeomorphically onto $C$ under restriction to the original functions. There are finitely many rigid $d_i\in A_{X'}$ and $b>0$ such that

<a id="equation-absolute-estimates-on-the-actual-leaves-of-statement-2"></a>

$$
\widehat d_i|_{C'}=0,\qquad
            \sum_i |d_i(x)|\ge b\quad (x\in X'\setminus Y).
\tag{24.2.2}
$$

 The list and the bound can depend on $C$ and the trees. For every $\psi\in C'$ one has

<a id="equation-absolute-estimates-on-the-actual-leaves-of-statement-3"></a>

$$
\psi(g)\in\overline{g(Y)}
                          \qquad(g\in A_{X'}).
\tag{24.2.3}
$$

 The same lift works for **all** scalar tests, including arbitrary bounded holomorphic families varying by path. In particular $\|g\|_Y\le\epsilon$ implies $|\psi(g)|\le\epsilon$, and a scalar lower bound in modulus also passes to every $\psi$. No common sequence of points realizing several free scalar values is asserted.

<a id="part-absolute-estimates-on-the-actual-leaves-one-free-scalar"></a>

#### (ii) One free scalar

Suppose a finite list of rigid $d_i\in A_X$ vanishes at a character $\chi$. Put $d(x)=\sum_i|d_i(x)|$. Then

<a id="equation-absolute-estimates-on-the-actual-leaves-of-one-free-scalar"></a>

$$
\inf_{x\in X}\big(|g(x)-\chi(g)|+d(x)\big)=0
                            \qquad(g\in A_X).
\tag{24.2.4}
$$

 Otherwise the row $g-\chi(g),d_1,\ldots,d_k$ has a uniform positive Euclidean gap on $X$, by finiteness. [Proposition 19.2.2(v)](adaptive-disk-observations.md#part-connected-lifts-detected-by-a-summable-application-to-a-sufficient-criterion) gives a bounded holomorphic inverse, contradicting the character values. In particular, a holomorphic $g$ with $|g|\le M d$ has $\chi(g)=0$. Applying [(24.2.4)](#equation-absolute-estimates-on-the-actual-leaves-of-one-free-scalar) on $X'$ proves [(24.2.3)](#equation-absolute-estimates-on-the-actual-leaves-of-statement-3) from [(24.2.2)](#equation-absolute-estimates-on-the-actual-leaves-of-statement-2), since every sufficiently good approximating point must be in $Y$.

<a id="part-absolute-estimates-on-the-actual-leaves-a-single-query"></a>

#### (iii) A single query

Write $X_1$ for the union of single disks indexed like $X$. By disk substitution all $\chi\in C$ induce one and the same character $\xi$ on $H^\infty(X_1)$, via $h\mapsto\chi(h(q))$. All disk data below can vary by copy. We construct a bounded linear map $T:A_{X\times\mathbb N}\to A_X$ such that

<a id="equation-absolute-estimates-on-the-actual-leaves-of-a-single-query"></a>

$$
\psi_\chi(h)=\chi(T(h))
\tag{24.2.5}
$$

 is a character projecting onto $\chi$, together with [(24.2.2)](#equation-absolute-estimates-on-the-actual-leaves-of-statement-2) for one step. Finite label sets can be padded by repeating a chosen label for unused indices and using zero coefficients there. In each case the map $\chi\mapsto\psi_\chi$ is continuous by [(24.2.5)](#equation-absolute-estimates-on-the-actual-leaves-of-a-single-query), with inverse on its image given by projection. Its image is in $U_{X\times\mathbb N}$, since projection takes point evaluations to point evaluations.

<a id="part-absolute-estimates-on-the-actual-leaves-interpolation"></a>

#### (iv) Interpolation

Suppose $\xi(B_0)=0$ for the Blaschke product of a family of uniformly interpolating lists $(v_j)$, with the conventions of [Proposition 19.2.6(ii)](adaptive-disk-observations.md#part-constancy-of-adaptive-disk-observations-off-interpolating-sets-and-exceptional-regions). Use $l_j$ from [(19.2.49)](adaptive-disk-observations.md#equation-constancy-of-adaptive-disk-observations-off-the-interpolating-sets-and-exceptional-regions), so $\sum |l_j|\le L^2$, and set

$$
T(h)(x)=\sum_j l_j(q(x))h_j(x).
$$

 The sums here and below are holomorphic by local normality of the partial sums and pointwise absolute convergence. For a fixed $x$, put $T_s(h)=\sum_j l_j(s)h_j(x)$ on its parameter disk. At every genuine node $v_i$ this equals $h_i(x)$. Hence the bounded disk functions

$$
T_s(hg)-T_s(h)T_s(g),\qquad T_s(\mathbf1)-1,\qquad
                      \sum_j l_j(s)\phi_{v_j}(s)
$$

 vanish at every node, where $\phi_v(s)=(s-v)/(1-\bar v s)$. Their moduli are bounded by $|B_0(s)|$ times, respectively, $(L^2+L^4)\|h\|\|g\|,\ 1+L^2,\ L^2$, by Blaschke division. Dummy indices have $l_j=0$ and may have $v_j=0$. Empty lists use $B_0=1$. Substitute $s=q(x)$ and apply [(24.2.4)](#equation-absolute-estimates-on-the-actual-leaves-of-one-free-scalar) with the rigid $B_0(q)$ annihilated throughout $C$. This proves multiplicativity, unitality and

$$
\psi_\chi\big((\phi_{v_j}(q))_j\big)=0.
$$

 Diagonal functions are preserved in character value because $T$ commutes with multiplication by them.

For each index choose a label $\lambda(j)$ with $\theta_{\lambda(j)}(v_j)\ge1/B$. By the gradient bound in [(19.1.17)](adaptive-disk-observations.md#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class) there is a uniform $r>0$ such that $|\phi_{v_j}(q)|<r$ implies [(24.2.1)](#equation-absolute-estimates-on-the-actual-leaves-of-statement), as in [Lemma 19.1.3(ii)](adaptive-disk-observations.md#part-iterating-the-scalar-level-extension-by-domains-disk-integration-and-choices). The indexed function $(\phi_{v_j}(q))_j$ is rigid by disk substitution on the enlarged union. It supplies [(24.2.2)](#equation-absolute-estimates-on-the-actual-leaves-of-statement-2).

<a id="part-absolute-estimates-on-the-actual-leaves-avoidance"></a>

#### (v) Avoidance

Otherwise use [Proposition 19.2.5](adaptive-disk-observations.md#proposition-rounding-a-disk-partition-with-carleson-packing) to round the partition into $\omega_j$, with closed exceptional region $E$ on each parameter disk. By [Proposition 19.2.6(ii)](adaptive-disk-observations.md#part-constancy-of-adaptive-disk-observations-off-interpolating-sets-and-exceptional-regions), $\xi$ misses the closure of evaluations of $E$ in $M(H^\infty(X_1))$. Thus there are finitely many $f_i\in H^\infty(X_1)$, annihilated by $\xi$, such that $\max_i |f_i|\ge b_0>0$ on $E$. Indeed take a basic neighborhood missing that compact set and subtract the character values of its defining functions. For empty $E$ use one zero function and $b_0=1$. Put $e(s)=\sum_i|f_i(s)|$.

Construct bounded holomorphic disk functions $\Omega_j$ satisfying

<a id="equation-absolute-estimates-on-the-actual-leaves-of-avoidance"></a>

$$
\sum_j|\Omega_j(s)-\omega_j(s)|\le M e(s),\qquad
        \sum_j|\Omega_j(s)|\le 1+M\|e\|_\infty=:P.
\tag{24.2.6}
$$

 On $E$ choose the first $i=i(v)$ with $|f_i(v)|\ge b_0$. Put

$$
D_{ij}(v)=\mathbf1_{\{i=i(v)\}}
           \partial_{\bar v}\omega_j(v)/f_i(v)
$$

 on the selected piece and zero everywhere else, with no division on unselected pieces. Then $\sum_i f_iD_{ij}=\partial_{\bar v}\omega_j$. By [(19.2.42)](adaptive-disk-observations.md#equation-rounding-a-disk-partition-with-carleson-packing-statement-2) there is a common admissible derivative density $\sigma$ with $\sum_j|D_{ij}(v)|\le b_0^{-1}\sigma(v)$. Use the Jones kernel of [Lemma 19.1.3(ii)](adaptive-disk-observations.md#part-iterating-the-scalar-level-extension-by-domains-disk-integration-and-choices) on the parameter disk and define

$$
V_{ij}(s)=\int K_\sigma(s,v)D_{ij}(v)\,dA(v),\qquad
       \Omega_j(s)=\omega_j(s)-\sum_i f_i(s)V_{ij}(s).
$$

 Equation [(19.1.20)](adaptive-disk-observations.md#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices) with the identity parameter gives holomorphy of $\Omega_j$. The absolute integral bound gives $\sum_j|V_{ij}(s)|\le M$ by summing under the absolute integral, with $M$ independent of the disk and the index $i$. This proves [(24.2.6)](#equation-absolute-estimates-on-the-actual-leaves-of-avoidance). The functions $V_{ij}$ themselves are never tested by a character.

Now take

$$
T(h)(x)=\sum_j\Omega_j(q(x))h_j(x),\qquad
 A(h)(x)=\sum_j\omega_j(q(x))h_j(x).
$$

 Thus $\|T\|\le P$ and $|T(h)-A(h)|\le M e(q)\|h\|$. Off $q^{-1}(E)$, $A$ selects one label and is pointwise multiplicative. On $q^{-1}(E)$ its multiplicative defect is at most $2\|h\|\|g\|$, while $e(q)\ge b_0$. Consequently

$$
|T(hg)-T(h)T(g)|
       \le \big(M(2+P)+2/b_0\big)e(q)\|h\|\|g\|,
       \qquad |T(\mathbf1)-1|\le M e(q).
$$

 The functions $f_i(q)$ are rigid and killed on $C$. Apply [(24.2.4)](#equation-absolute-estimates-on-the-actual-leaves-of-one-free-scalar) to the holomorphic defects to obtain a character in [(24.2.5)](#equation-absolute-estimates-on-the-actual-leaves-of-a-single-query), again preserving diagonal functions.

On the enlarged union take $h_j=\Omega_j(q)$. Off $q^{-1}(E)$ the selected weight is one, so $|A(h)-1|\le M e(q)$ by [(24.2.6)](#equation-absolute-estimates-on-the-actual-leaves-of-avoidance). On the exceptional preimage the bound $P+1$ suffices. Thus $|T(h)-1|\le [MP+M+(P+1)/b_0] e(q)$, and $\psi_\chi(h)=1$ by [(24.2.4)](#equation-absolute-estimates-on-the-actual-leaves-of-one-free-scalar). The rigid list on the enlarged union consists of the diagonal $f_i(q)$ and the indexed $1-\Omega_j(q)$. Each is killed throughout the lifted continuum. Where [(24.2.1)](#equation-absolute-estimates-on-the-actual-leaves-of-statement) fails for the chosen index $j$, [(19.2.42)](adaptive-disk-observations.md#equation-rounding-a-disk-partition-with-carleson-packing-statement-2) gives $\omega_j(q)=0$. Thus

$$
1\le |1-\Omega_j(q)|+M e(q),
$$

 which implies [(24.2.2)](#equation-absolute-estimates-on-the-actual-leaves-of-statement-2) with $b=1/\max(1,M)$. For padded indices use $\omega_j=\Omega_j=0$, so the same bound holds regardless of their assigned label.

<a id="part-absolute-estimates-on-the-actual-leaves-iteration-and-closure"></a>

#### (vi) Iteration and closure

Pad to a common depth by trivial one-label partitions. At each step apply [Proposition 24.2.1(iii)](#part-absolute-estimates-on-the-actual-leaves-a-single-query) on the current countable disjoint union of full bidisks. Every earlier separator is a bounded disk function of a query, with both assigned by copy. Its pullback to any further copies remains rigid by the arbitrary repetition hypothesis on disk substitution. Projection alone would only give that the preimage of $U_X$ lies outside the evaluation closure upstairs. Earlier vanishing persists by projection of the chosen continua. Concatenate all finite lists and use the minimum of their positive bounds. A point outside [(24.2.1)](#equation-absolute-estimates-on-the-actual-leaves-of-statement) fails at some step, so [(24.2.2)](#equation-absolute-estimates-on-the-actual-leaves-of-statement-2) holds. At depth zero the list can be empty and $Y=X$. This completes the proof of [(24.2.1)](#equation-absolute-estimates-on-the-actual-leaves-of-statement)–[(24.2.3)](#equation-absolute-estimates-on-the-actual-leaves-of-statement-3).

Here are consequences for families, always with uniform tree bounds at each fixed tolerance and the full assignment hypothesis for queries.

1. If on each actual leaf a global scalar $g$ is within $\epsilon$ of a bounded global scalar $h_{\rm label}$ on the indexed full copy, then

   <a id="equation-absolute-estimates-on-the-actual-leaves-of-iteration-and-closure"></a>

   $$
   |\chi(g)-\psi_\chi(h_{\rm label})|\le\epsilon.
   \tag{24.2.7}
   $$

    Use [(24.2.3)](#equation-absolute-estimates-on-the-actual-leaves-of-statement-3) on their difference. A uniform bound is needed for the indexed family over the union. In particular a bounded scalar family with actual-leaf oscillation tending to zero on such trees is uniformly rigid. Choose a constant from each nonempty leaf and zero for empty leaves. Every bounded copywise constant list is constant as a character value on the lifted continuum by uniform approximation by finite-range lists and connectedness. Thus the diameter is at most $2\epsilon$. The same argument works for uniformly rigid indexed approximants. A norm error of bounded holomorphic Hilbert columns on the leaves yields [(24.2.7)](#equation-absolute-estimates-on-the-actual-leaves-of-iteration-and-closure) after pairing with any bounded holomorphic indexed row of norm at most one, using the global scalar difference after pairing. The lift is independent of these rows.

2. Suppose an open-disk-valued family $p$ satisfies the alternatives [(19.1.18)](adaptive-disk-observations.md#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2) on the **actual** leaves of these trees, with $a>0$ arbitrarily small and $c(a)>0$ uniform over the family and the moving target $t$. Then $p$ has disk substitution. Indeed put $Q=\phi_t(p)$. Let $I$ be the copywise indicator of leaves assigned the lower bound $|Q|\ge c(a)$, choosing one alternative in cases of overlap. Its character value is constant and either zero or one on the lifted continuum. If one, apply [(24.2.3)](#equation-absolute-estimates-on-the-actual-leaves-of-statement-3) to $IQ+(1-I)$ to get $|\chi(Q)|\ge\min(c(a),1)$ throughout $C$. If zero, apply [(24.2.3)](#equation-absolute-estimates-on-the-actual-leaves-of-statement-3) to $(1-I)Q$ to get $|\chi(Q)|\le a$ throughout. A zero somewhere forces the second case at every tolerance. This gives property 2 of [Proposition 19.2.7(i)](adaptive-disk-observations.md#part-moving-powers-disk-substitutions-and-finite-a-criterion-using-powers), hence disk substitution. This closure can be iterated through any fixed finite number of stages.

3. A finite holomorphic row $F$ on $X$ with $0<\delta\le |F|\le1$ has a bounded holomorphic inverse if there is a tree as above with bounded indexed **global** columns $G_{\rm label}$ satisfying $|1-FG_{\rm label}|\le\tau<1$ on the corresponding actual leaves. Otherwise a character killing the row belongs to $U_X$ by the gap. Use this singleton for $C$ and [(24.2.3)](#equation-absolute-estimates-on-the-actual-leaves-of-statement-3) for the residual, a contradiction. A common bound on the indexed global columns, fixed $\tau<1$, row length, gap, tree and family hypotheses give a uniform inverse bound for the class by assembling a sequence of putative counterexamples on $X$. For algebra parents with the gap on the closed bidisk the dilation and scalar correction of [Lemma 19.1.3(i)](adaptive-disk-observations.md#part-iterating-the-scalar-level-extension-by-the-assertion-and-a-recursive-class-of-parameters) give the algebra conclusion in this class. Columns defined only on individual leaves require a further argument.

<a id="part-absolute-estimates-on-the-actual-leaves-limits-of-the-transfer"></a>

#### (vii) Limits of the transfer

By [(24.2.3)](#equation-absolute-estimates-on-the-actual-leaves-of-statement-3) each $\psi$ gives a well-defined contractive character on the uniform closure in $H^\infty(Y)$ of $A_{X'}|_Y$. In fact for any finite list $h=(h_1,\ldots,h_k)$ of rigid functions on $X'$ and one free $g\in A_{X'}$,

<a id="equation-absolute-estimates-on-the-actual-leaves-of-limits-of-the-transfer"></a>

$$
(\psi(g),\psi(h))\in
                         \overline{(g,h)(Y)}.
\tag{24.2.8}
$$

 Append $h_i-\psi(h_i)$ to the list [(24.2.2)](#equation-absolute-estimates-on-the-actual-leaves-of-statement-2) in [(24.2.4)](#equation-absolute-estimates-on-the-actual-leaves-of-one-free-scalar). This proves [(24.2.8)](#equation-absolute-estimates-on-the-actual-leaves-of-limits-of-the-transfer) and transfers any closed constraint on one free scalar and these rigid tests, including absolute estimates depending continuously on their values.

For several unrestricted bounded global scalars $g_1,\ldots,g_k$, applying [(24.2.3)](#equation-absolute-estimates-on-the-actual-leaves-of-statement-3) to each polynomial in them puts their character tuple in the rational hull of the compact closure of their joint range on $Y$. This says every polynomial evaluated at the tuple takes that value somewhere on the compact set. It gives no joint approximating sequence. Joint approximation for arbitrary finite lists, even at depth zero, would put the character in the closure of evaluations. The one-free-scalar argument [(24.2.4)](#equation-absolute-estimates-on-the-actual-leaves-of-one-free-scalar) does not prove it.

There is also an elementary obstruction to exact extension of all bounded data from a graph restricted to a leaf without a margin. Use $p(z,w)=z^2$ and the disk leaf $O=\{\Re s>0\}$, given by the positive set of $\theta(s)=\exp(-1/\Re s)$ for $\Re s>0$ and zero otherwise. The two weights $\theta,1-\theta$ satisfy [(19.1.17)](adaptive-disk-observations.md#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class) by bounded gradient. The bounded holomorphic function $\operatorname{sgn}(\Re z)$ on $p^{-1}(O)$ is constant on each of its two components. If $H(z,w,s)$ on $\mathbb D^2\times O$ extended it with norm $M$, the odd part in $z$ of $H(z,0,r^2)$ would have value one at $r$, for every $0<r<1$. Schwarz's lemma gives $1\le Mr$, impossible. This example does not exclude extension after a fixed shrinking of the leaf. Nor does it settle extension of characters to all of $H^\infty(Y)$.

The remaining division question is whether a useful uniform tree or a stronger transfer with genuinely local columns is available for arbitrary parents. Neither unrestricted approximation nor strictness follows here.

<a id="proposition-selecting-a-frequency-prefix-by-a-binary-subdivision"></a>

### Proposition 24.2.2. Selecting a frequency prefix by a binary subdivision

This replaces the absolute first-power hypothesis in [§23.7(xv)](trees-cuts-and-variation.md#subsection-oscillation-rational-ratios-and-chord-estimates-following-partial-sums-in-the-spectrum), [(23.7.18)](trees-cuts-and-variation.md#equation-oscillation-rational-ratios-and-chord-estimates-following-partial-sums-in-the-spectrum)–[(23.7.25)](trees-cuts-and-variation.md#equation-oscillation-rational-ratios-and-chord-estimates-the-number-of-changes-of-character) by two conditions. One uses products of adjacent block changes in a fixed subdivision. The other counts arbitrary disjoint changes and allows growth strictly below a square-root bound along just one subsequence. The terms need not be summable in absolute value with a common bound. We do not obtain either condition for unrestricted parents.

<a id="part-selecting-a-frequency-prefix-by-a-a-scalar-selection-lemma"></a>

#### (i) A scalar selection lemma

Use $X$ a countable disjoint union of open bidisks, $B=H^\infty(X)$. On every copy let $a_1,\dots,a_n$ be a finite ordered list of analytic functions. Lengths may vary without bound. Write $A_j=\sum_{i\le j}a_i,\ A_0=0,\ f=A_n$. Assume all prefixes uniformly bounded. A binary subdivision starts with $[0,n]$ and repeatedly splits an interval $[l,r]$ at an integer $l<j<r$ into $[l,j]$, $[j,r]$, stopping at unit intervals. At such a split use $L=A_j-A_l,\ R=A_r-A_j$. Suppose that on each copy one subdivision, independent of the point $x$, satisfies

<a id="equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma"></a>

$$
\sup_{x\in X}\left(\sum_{i=1}^n |a_i(x)|^3+
             \sum_{\rm splits}|L(x)R(x)|\right)<\infty .
\tag{24.2.9}
$$

 The empty list is allowed and contributes zero.

For every character $\chi$ with $\beta=\chi(f)\ne0$, there is an extension $\psi$ to the bounded holomorphic algebra of copies indexed by $i=1,\ldots,n$, and $t\in[0,1]$, such that

<a id="equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma-2"></a>

$$
\lambda=\psi\big((A_{i-1}+t a_i)_i\big),\qquad
                  |\lambda|>|\beta|/2,\quad\lambda\ne\beta .
\tag{24.2.10}
$$

 Thus [(23.7.20)](trees-cuts-and-variation.md#equation-oscillation-rational-ratios-and-chord-estimates-an-integral-that-detects-a-prefix) holds. An extension means that every function pulled back from the base keeps its character value. We may restrict to nonempty lists, since their indicator has value one by $\beta\ne0$. No estimate in terms of the numerical bound in [(24.2.9)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma) is needed for [(24.2.10)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma-2).

<a id="part-selecting-a-frequency-prefix-by-a-quotients-of-the-indexed-algebras"></a>

#### (ii) Quotients of the indexed algebras

For any such indexing by items (edges, splits, or endpoints), let $E$ be its bounded analytic algebra and $I$ the closed ideal generated by the diagonal pullbacks of $\ker\chi$. The characters on $D=E/I$ are exactly the lifts of $\chi$. A missing family can be ignored, or the quotient can be zero, in which case its contributions below vanish. For weights $u_j$ on the indexed copies with uniformly bounded pointwise $\sum |u_j|$, the formula

<a id="equation-selecting-a-frequency-prefix-by-a-binary-quotients-of-the-indexed-algebras"></a>

$$
H\longmapsto\chi\left(\sum_j u_j H_j\right)
\tag{24.2.11}
$$

 is a bounded functional factoring through $D$, by multiplicativity on diagonal factors. This use of the quotient norm will avoid any assumption on the distribution of the small terms in [(24.2.9)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma).

Suppose [(24.2.10)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma-2) fails. Normalize all vertex values by $\beta$. On indexed edges every lift gives the entire segment from its normalized start to its normalized end in

$$
K=\{|s|\le1/2\}\ \cup\ \{1\}.
$$

 Hence both endpoints lie in the same one of the two pieces. On indexed splits every lift gives each of the three normalized vertices in $K$ by pulling edge functions back to that vertex using an incident edge. The choices of edge and endpoint can vary by index, since characteristic functions of the two endpoint choices are idempotents. Thus the spectra of the individual vertex elements in their respective quotients are contained in $K$.

<a id="part-selecting-a-frequency-prefix-by-a-a-polynomial-telescoping-identity"></a>

#### (iii) A polynomial telescoping identity

Use $h_N$ the $N$-fold iterate of $h(s)=s^{10}(11-10s)$. It converges locally uniformly to zero near the small disk and to one near 1, with the derivatives of positive order tending to zero there. Indeed on $|s|\le0.55$ the modulus contracts by a fixed factor less than one, and $h(1)=1,\ h'(1)=0$. Define

$$
Q_N(s,t)=(h_N(t)-h_N(s))^3,\qquad
 H_N(s,t)=\frac{h_N(t)-h_N(s)}{t-s}.
$$

 The second expression is polynomial, including the diagonal. On a pair of small closed neighborhoods of the two pieces of $K$, $H_N$ stays uniformly bounded, tending uniformly to zero on pairs in the same piece. Use disjoint disks, the derivative estimate on each disk and the positive separation on the mixed pairs. For an internal split with normalized vertices $s,u,t$,

<a id="equation-selecting-a-frequency-prefix-by-a-binary-a-polynomial-telescoping-identity"></a>

$$
\begin{aligned}
 Q_N(s,t)-Q_N(s,u)-Q_N(u,t)
   &= (u-s)(t-u) J_N(s,u,t),\\
 J_N(s,u,t)&=3 H_N(s,u)H_N(u,t)\big(h_N(t)-h_N(s)\big).
 \end{aligned}
\tag{24.2.12}
$$

 On every triple of the two disks $J_N\to0$ uniformly. Either two adjacent vertices are in the same disk, or the first and last are in the same disk.

Consequently $J_N$ of the three vertex elements tends to zero **in the quotient norm** for the splits. For clarity, integrate the polynomial on the product of the two-circle contours against the three resolvents, one per variable. The formula follows from the single-variable Cauchy formula for powers, by expanding on a large circle and deforming to the two circles enclosing the spectrum. The resolvents on these fixed contours are bounded for these particular elements. No uniform bound over characters is needed.

For the edge quotient, $H_N(s,t)^3$ of the endpoint elements also tends to zero in norm. Indeed the spectral idempotents of $s,t$ for the disk about 1 are equal, since they have identical character values by the segment observation. To see equality, the products of each idempotent with one minus the other are idempotents with spectrum contained in $\{0\}$, hence zero. Here the idempotent is the resolvent integral over the corresponding circle divided by $2\pi i$. Its square identity follows by using two nested contours and the resolvent identity, and the character values follow by scalar integration. In the two-variable polynomial formula the mixed-circle contributions are therefore zero, by factoring first on each monomial into powers times the corresponding idempotents. The same-disk contributions tend to zero by the uniform estimate.

Sum [(24.2.12)](#equation-selecting-a-frequency-prefix-by-a-binary-a-polynomial-telescoping-identity) over the subdivision, including the edge contributions $Q_N(s,t)=(t-s)^3 H_N(s,t)^3$. After applying $\chi$ the left side at the root equals $Q_N(0,1)=1$. The sum on the right tends to zero by [(24.2.11)](#equation-selecting-a-frequency-prefix-by-a-binary-quotients-of-the-indexed-algebras) for weights $LR/\beta^2$ and $a_i^3/\beta^3$, respectively, using [(24.2.9)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma). This contradiction proves the selection lemma.

<a id="part-selecting-a-frequency-prefix-by-a-conditions-for-a-row"></a>

#### (iv) Conditions for a row

Fix $m,\delta$ and $\delta\le |F|\le1$ in Euclidean norm on the bidisk. Assume a representation of each entry by a uniformly rigid bounded scalar and at most $d$ ordered series as above. The following hypotheses have uniform bounds over the class, prior to choosing any copies or characters.

1. All prefixes are uniformly bounded. Every **suffix**, considered as a new list starting at zero, has a subdivision with [(24.2.9)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma), with one common finite bound. The subdivisions may depend on the suffix and copy.

2. For each $k$ let $V_k$ bound the sum of the moduli of the changes on any at most $k$ pairwise edge-disjoint intervals of a single list at the same point, uniformly over the class and the lists. Assume

   <a id="equation-selecting-a-frequency-prefix-by-a-binary-conditions-for-a-row"></a>

   $$
   \liminf_{k\to\infty} V_k/\sqrt k=0.
   \tag{24.2.13}
   $$

3. For each nonempty suffix and position $i$ in it, now writing $A,f$ relative to this suffix, assume there are bounded scalars $q_1,\ldots,q_b$, from uniformly rigid families, such that for all $0\le t\le1$

   <a id="equation-selecting-a-frequency-prefix-by-a-binary-conditions-for-a-row-2"></a>

   $$
   f-A_{i-1}-t a_i=\sum_{\ell=1}^b q_\ell U_{\ell,t},\qquad
          q_\ell A_{i-1},\quad q_\ell A_i
                    \ \text{belong to uniformly rigid families}.
   \tag{24.2.14}
   $$

    The number $b$ and all the functions including $U_{\ell,t}$ are uniformly bounded. Rigidity of a family includes arbitrary assignment and repetition on countable unions, as in [Proposition 19.2.2(v)](adaptive-disk-observations.md#part-connected-lifts-detected-by-a-summable-application-to-a-sufficient-criterion). This condition can hold even though the individual prefixes have no known uniform rigidity.

**Conclusion.** There is a common bounded holomorphic inverse budget. For parents in the bidisk algebra require the bounds on the closed bidisk, and an algebra inverse then costs at most twice the holomorphic budget. The finite-list statement also applies to uniform limits by making approximations for the individual rows with common parameters, provided the hypotheses and gap hold with common slack on the approximants.

<a id="part-selecting-a-frequency-prefix-by-a-proof-for-rows"></a>

#### (v) Proof for rows

It suffices to rule out a character killing $F$ on an arbitrary countable union of examples. Otherwise absence of a common budget would give a sequence with no bounded inverse on its union, and hence such a character by the maximal ideal theorem. For the algebra conclusion dilate a bounded inverse close enough to one for the individual parent and divide by its pairing with the undilated row, using uniform continuity as in [Lemma 19.1.3(i)](adaptive-disk-observations.md#part-iterating-the-scalar-level-extension-by-the-assertion-and-a-recursive-class-of-parameters).

Use $d\ge1$ by padding and put $D=md$. Choose a large $k$ along the subsequence in [(24.2.13)](#equation-selecting-a-frequency-prefix-by-a-binary-conditions-for-a-row), and put

<a id="equation-selecting-a-frequency-prefix-by-a-binary-proof-for-rows"></a>

$$
\epsilon=\frac{\delta}{32\sqrt{Dk}},\qquad
      V_k< \frac{k\epsilon}{2d\sqrt m}.
\tag{24.2.15}
$$

 At each stage on a union of labeled copies keep a character with row value $\mu$, initially zero, and express $F=c+B$, where $c$ contains the initial rigid entries and the prefixes already removed. The remainder $B$ is the list of remaining sums grouped into the row. The invariant for $c$ is that its character value stays fixed on any compact connected subset of $U$ containing this character, also after any further copying at a character above it. In fact each removed prefix will be frozen by a particular nonvanishing $q_\ell$ and its rigid product with that prefix. Those tests and their values are retained.

If $|\widehat B|<\epsilon$ at the current character, use the scalar

$$
g=\sum \bar\mu_j(F_j-\mu_j).
$$

 There is a compact connected subset of $K_g=\{\widehat g=0\}$ containing the current character and a new one with $|\mu'-\mu|=4\epsilon$, and with $|\widehat F-\mu|\le4\epsilon$ throughout. Indeed take the component at the current point in the latter closed region of $K_g$. Under the size estimate below this region misses the closure of evaluations by the gap. If the component missed the equality boundary, a clopen neighborhood in the region would also miss it by compactness and the component description in [Proposition 19.2.2(iii)](adaptive-disk-observations.md#part-connected-lifts-detected-by-a-summable-propagating-a-value-across-a-continuum). It would then be clopen in $K_g$, contradicting [§6.6(iv)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-an-isolated-part-of-a-principal-zero-set), [Lemma 6.6.2](structured-data-and-the-singular-reduction.md#lemma-an-isolated-part-of-a-principal-zero-set). Thus the change can be made within $U$. The tests for $c$ retain all their values. Hence the new value of $B$ has modulus at least $3\epsilon$, while

<a id="equation-selecting-a-frequency-prefix-by-a-binary-proof-for-rows-2"></a>

$$
|\mu'|^2=|\mu|^2+16\epsilon^2
\tag{24.2.16}
$$

 by $g=0$, including the initial case $\mu=0$. If the old remainder was already at least $\epsilon$, use that character without a change.

Now some remaining series has modulus of its character value $\beta$ at least $\epsilon/(d\sqrt m)$. Use [(24.2.10)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma-2) on this suffix. On the new indexed copies all earlier functions pull back and keep their character values. The remaining fractional tail has value $\beta-\lambda\ne0$, so by [(24.2.14)](#equation-selecting-a-frequency-prefix-by-a-binary-conditions-for-a-row-2) one $q_\ell$ has nonzero character value. One of $A_{i-1},A_i$ has character value of modulus greater than $|\beta|/2$ by the segment formula. Remove this prefix and add it to $c$. Its value is now frozen by the two tests in [(24.2.14)](#equation-selecting-a-frequency-prefix-by-a-binary-conditions-for-a-row-2) at the indicated $\ell$, without a quantitative lower bound on that nonzero value. Restrict if necessary to copies where the prefix is nonempty, whose indicator has value one. This is a selection. All the hypotheses for the remaining series persist.

Up to and including selection number $Dk$, even just after its possible change of character, one has $|\mu|^2\le16Dk\epsilon^2=\delta^2/64$ by [(24.2.16)](#equation-selecting-a-frequency-prefix-by-a-binary-proof-for-rows-2). In particular the gap used above is strict. If there were $Dk$ selections, some original series would have at least $k$ of them. On the final copies these $k$ changes use disjoint intervals of that list. Their character moduli total more than $k\epsilon/(2d\sqrt m)$. Multiply them by constant phases aligning the character values and sum. The supremum norm on these copies is at most $V_k$, contrary to [(24.2.15)](#equation-selecting-a-frequency-prefix-by-a-binary-proof-for-rows). As each step could be made, this proves the conclusion.

<a id="part-selecting-a-frequency-prefix-by-a-examples-and-checks"></a>

#### (vi) Examples and checks

**Frequency windows.** At position $i$ take an integer $n_i\ge1$. Suppose the $z$-degrees in all terms at positions $\le i$ are at most $C_0 n_i$, while those at positions $\ge i$ are at least $n_i$. No bound on the $w$-degrees is required. Use $q=z^{n_i}$. The quotient of the remaining fractional tail is bounded by the original tail bound by division in $z$ on each disk. For either prefix $A$, $qA$ has $z$-spectrum in $[n_i,(1+C_0)n_i]$, and is uniformly rigid by [§29.10(ix)](commuting-matrices.md#subsection-operator-products-and-pencils-strips-of-taylor-coefficients), [(29.10.6)](commuting-matrices.md#equation-operator-products-and-pencils-counting-one-band-and-changing-coordinates), [Proposition 19.1.4(i)](adaptive-disk-observations.md#part-contractive-words-rational-slices-and-one-setup-and-use-of-the-estimates) and [Proposition 19.2.6(i)](adaptive-disk-observations.md#part-constancy-of-adaptive-disk-observations-off-result). Indeed for $P=\sum_{k=n}^D z^k P_k(w)$, the matrix with entries $P_{i+j}(w)$, $0\le i<n,\ 0\le j\le D$, has norm at most $\|P\|_\infty$ by Fourier compression from modes $-j$ to $i$. Contract with the two normalized power vectors and multiply by $\sqrt{(D+1)/n}$, bounded in these windows. Each nonzero coefficient occurs exactly $n$ times. The roles of $z,w$ can be exchanged on other lists. The argument requires no gap for intermediate rows.

**Absolute sums.** If $\sum |a_i|\le K$ pointwise, then $V_k\le K$, the leaf sum is at most $K^3$ and the split sum is at most $K^2/2$ for every subdivision. Each pair of distinct positions occurs once on opposite sides of a split.

**A weaker bound than any fixed subquadratic variation.** For $n\ge2$ put $\alpha_n=1/(\sqrt n\log(en))$. Take

$$
a_j(z,w)=\alpha_n (z^{2^j}-z^{2^{j+1}}),
                     \qquad 1\le j\le n .
$$

 Every interval sum has modulus at most $2\alpha_n$, so for arbitrary subdivisions the split sum is at most $4n\alpha_n^2$ and the leaf sum at most $8n\alpha_n^3$. Also $V_k\le\sup_n 2\min(k,n)\alpha_n=o(\sqrt k)$, by splitting at $n=\sqrt k$. At a primitive cube root each change has modulus $\sqrt3\,\alpha_n$, so the sums of powers of any fixed order $0<p<2$ are unbounded over $n$. Interior suprema give the same lower bounds by continuity. These test the hypothesis on a given list. The final functions here telescope.

**A sufficient estimate.** For $1/2<\alpha\le1$, if all interval changes are at most $M((r-l)/n)^\alpha$, then balanced subdivisions for all suffixes give [(24.2.9)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma). At depth $j$ the lengths are at most $2n/2^j$ for splitting nodes and there are at most $2^j$ nodes. Sum a geometric series with ratio $2^{1-2\alpha}$. The leaf bound follows directly and $V_k\le M k^{1-\alpha}$ by concavity. This example uses one predetermined index metric.

Finally a uniform bound on $p$-variation for $1<p<2$ gives [(24.2.13)](#equation-selecting-a-frequency-prefix-by-a-binary-conditions-for-a-row) immediately by Hölder. A gap would remain in attempting to prove [(24.2.9)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma) just from that fact. At an unbalanced change, the product in [(24.2.12)](#equation-selecting-a-frequency-prefix-by-a-binary-a-polynomial-telescoping-identity) charges the smaller change to the first power. This is an issue even for balanced trees if the large change recurs down a chain. No uniform unrestricted estimate for [(24.2.9)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma) or [(24.2.13)](#equation-selecting-a-frequency-prefix-by-a-binary-conditions-for-a-row) is claimed. Using one free scalar outside these hypotheses also leaves a gap. The orthogonal step in [(24.2.16)](#equation-selecting-a-frequency-prefix-by-a-binary-proof-for-rows-2) can spend its whole change in that scalar, giving no selection in the controlled lists.

<a id="proposition-angular-derivatives-of-herglotz-slices-on-a-set-of-positive"></a>

### Proposition 24.2.3. Angular derivatives of Herglotz slices on a set of positive measure

We give a sufficient condition on a positive measure on the two-torus for the associated Cayley transform to satisfy [Proposition 19.1.4(iii)](adaptive-disk-observations.md#part-contractive-words-rational-slices-and-one-a-rational-degree-bound-in-one-variable), [(19.1.27)](adaptive-disk-observations.md#equation-contractive-words-rational-slices-and-one-state-a-rational-degree-bound-in-one-2) at every normalized level. It suffices to test a set of first angles of arbitrarily small positive Haar measure. The estimate is independent of the number of angular derivatives. Positivity and vanishing of the mixed moments by themselves do not give this coefficient bound.

<a id="part-angular-derivatives-of-herglotz-slices-on-statement"></a>

#### (i) Statement

Use $dm(e^{i\theta})=d\theta/(2\pi)$, $dm_2=dm\otimes dm$, and $\widehat\sigma(n)=\int\bar\eta^n\,d\sigma(\eta)$. Let $T$ be holomorphic on the bidisk with $\Re T\ge0$, let $p=(1-T)/(1+T)$, and use the positive Herglotz measure $\mu$ in

<a id="equation-angular-derivatives-of-herglotz-slices-on-a-statement"></a>

$$
\begin{aligned}
 \Re T(z,w)&=\int P_z(\xi)P_w(\eta)\,d\mu(\xi,\eta),\qquad
          P_z(\xi)=\frac{1-|z|^2}{|1-z\bar\xi|^2},\\
 \int \bar\xi^a\eta^b\,d\mu&=0\qquad(a,b\ge1).
 \end{aligned}
\tag{24.2.17}
$$

 Let $\nu$ be the first marginal and $\mu_\xi$ the conditional probabilities in the second coordinate. Write $\nu=\rho\,m+\nu_s$ for the Lebesgue decomposition, and use the finite measures $\sigma_\xi=\rho(\xi)\mu_\xi$ for Haar almost every $\xi$, taking zero when $\rho=0$. Their Fourier coefficients are the Haar densities of the absolutely continuous parts of the corresponding moment measures. No assumption is made that $\nu$ is Haar.

Fix an integer $d\ge1$. Suppose on a set of $\xi$ of **positive Haar measure** there is an integer $k\ge0$, possibly depending on $\xi$, such that

<a id="equation-angular-derivatives-of-herglotz-slices-on-a-statement-2"></a>

$$
\sum_{n\ge1} n^k\,\widehat{\sigma_\xi}(n)\,w^n
       \quad\text{is rational of degree at most }d.
\tag{24.2.18}
$$

 Here numerator and denominator both have degree at most $d$, allowing cancellation and zero. The condition may be imposed separately on each member of a family, with the same $d$. For $t\in\mathbb D$ put $\phi_t(v)=(v-t)/(1-\bar t v)$. Then

<a id="equation-angular-derivatives-of-herglotz-slices-on-a-statement-3"></a>

$$
\phi_t(p(z,w))=\sum_{n\ge0} c_{n,t}(z)w^n,\qquad
     \sup_{t,z\in\mathbb D}\sum_{n\ge0}|c_{n,t}(z)|
                    \le 1+16(1+\pi^{-1})d.
\tag{24.2.19}
$$

 No bound on $k$, mass, coefficients, imaginary constant in $T$, location of poles or reciprocal of the measure of the testing set is used. A purely imaginary constant $T$ is harmless. The choice of first and second coordinates can be reversed.

In fact $n^k$ in [(24.2.18)](#equation-angular-derivatives-of-herglotz-slices-on-a-statement-2) can be replaced by $L(in)$, where $L$ is a nonzero real polynomial with only real roots, constants allowed. For each member of the family allow any countable list of such polynomials from which the choice at $\xi$ is made. The list and all its degrees can vary by member. The power case follows by taking $L(X)=X^k$, as the scalar $i^k$ does not affect rationality.

By [(19.1.27)](adaptive-disk-observations.md#equation-contractive-words-rational-slices-and-one-state-a-rational-degree-bound-in-one-2)–[(19.1.28)](adaptive-disk-observations.md#equation-contractive-words-rational-slices-and-one-state-a-rational-degree-bound-in-one-3), [(24.2.19)](#equation-angular-derivatives-of-herglotz-slices-on-a-statement-3) gives the normalized partition test [(19.1.24)](adaptive-disk-observations.md#equation-contractive-words-rational-slices-and-one-state-setup-and-use-of-the-estimates) in the two independent coordinates. Thus nonconstant $p$ are admissible parameters of [Lemma 19.1.3(i)](adaptive-disk-observations.md#part-iterating-the-scalar-level-extension-by-the-assertion-and-a-recursive-class-of-parameters), [(19.1.18)](adaptive-disk-observations.md#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-2). In particular [(19.2.48)](adaptive-disk-observations.md#equation-constancy-of-adaptive-disk-observations-off-the-result) gives uniform rigidity. This means that on any countable disjoint union $X$ of bidisks, with one member on each copy, the character value is constant on each compact connected subset of the complement of the evaluation closure in $M(H^\infty(X))$. Arbitrary disk Schur postcompositions, varying by copy, have this same property as in [Proposition 19.2.7(i)](adaptive-disk-observations.md#part-moving-powers-disk-substitutions-and-finite-a-criterion-using-powers), with the constant convention there. By [Proposition 19.2.9(iii)](adaptive-disk-observations.md#part-using-disk-substitutions-as-inputs-to-induction-and-consequences), one can also insert two inputs with the disk substitution property into these independent parameters. The criterion [Proposition 19.2.2(v)](adaptive-disk-observations.md#part-connected-lifts-detected-by-a-summable-application-to-a-sufficient-criterion) therefore gives uniform division with one further arbitrary scalar, fixed row length, and a fixed positive Euclidean gap. For algebra parents this requires the gap on the **closed** bidisk and uses the usual dilation and scalar correction.

<a id="part-angular-derivatives-of-herglotz-slices-on-the-measure-and-the-boundary-equations"></a>

#### (ii) The measure and the boundary equations

For completeness, take weak limits along $r\uparrow1$ of the positive measures $\Re T(r\xi,r\eta)\,dm_2$, all of mass $\Re T(0,0)$. The product Poisson formula gives the first identity of [(24.2.17)](#equation-angular-derivatives-of-herglotz-slices-on-a-statement) and the Taylor expansion gives the second. The coefficients of the product Poisson integral determine all Fourier coefficients of the measure, giving uniqueness. Conversely, given a finite positive $\mu$ with the indicated mixed moments zero, the product Poisson expansion has only nonnegative frequencies in both variables and their conjugates. Doubling the nonconstant nonnegative terms and adding the real constant $\mu(\mathbb T^2)$ gives a holomorphic $T$ of the required real part, up to an arbitrary imaginary constant. The series converge absolutely on compact subbidisks.

Write $T(z,w)=T_0(z)+\sum_{n\ge1}a_n(z)w^n$, and set $\nu_n(E)=\int_{E\times\mathbb T}\bar\eta^n\,d\mu$. Comparing the positive $w$-frequencies gives

<a id="equation-angular-derivatives-of-herglotz-slices-on-a-the-measure-and-the-boundary-equations"></a>

$$
a_n(z)=2\int P_z(\xi)\,d\nu_n(\xi),\qquad
       |a_n(z)|\le 2\Re T_0(z),\qquad
       \lim_{r\uparrow1}a_n(r\xi)=2\widehat{\sigma_\xi}(n)
                    \quad\text{a.e.}
\tag{24.2.20}
$$

 The radial assertion holds simultaneously for all $n$ by Poisson differentiation. In detail, at a Lebesgue point of the density where the singular variation has derivative zero, the variation of $\nu_n-\widehat{\sigma_\xi}(n)m$ on arcs of radius $s$ about $\xi$ is $o(s)$, by the Lebesgue differentiation theorem for finite measures. With $h=1-r$, the kernel is bounded by $C h/(h+|\theta|)^2$ for angular displacement $|\theta|\le\pi$ and $r\ge1/2$. On the central arc of radius $h$ and dyadically doubled arcs within a fixed small radius the resulting bounds sum to at most a constant times the supremum of those variation-to-radius ratios. Outside the small radius the integral tends to zero. This proves the assertion.

<a id="part-angular-derivatives-of-herglotz-slices-on-propagating-rationality-from-positive-measure"></a>

#### (iii) Propagating rationality from positive measure

For a sequence $b_n,\ n\ge1$, its generating series is rational of degree at most $d$ precisely when all the determinants

<a id="equation-angular-derivatives-of-herglotz-slices-on-a-propagating-rationality-from-positive-measure"></a>

$$
\det(b_{m_i-j})_{1\le i\le d+1,\ 0\le j\le d}
                         =0 \quad (m_i>d)
\tag{24.2.21}
$$

 vanish. In one direction multiply by a denominator. Conversely the rows $(b_m,\ldots,b_{m-d})$, $m>d$, have a common nonzero annihilating column. The polynomial of its entries in ascending degree order multiplies the series to a polynomial of degree at most $d$. Any zero of the multiplier at zero can be canceled. This also proves measurability of the test for each fixed polynomial $L$.

By countability choose one $L$ for which the hypothesis holds on a set of positive measure. For each $n$ the function

$$
b_n(z)=\frac{L(in)a_n(z)}{1+T_0(z)}
$$

 is bounded holomorphic by [(24.2.20)](#equation-angular-derivatives-of-herglotz-slices-on-a-the-measure-and-the-boundary-equations), with a bound allowed to depend on $n,L$. For any fixed list in [(24.2.21)](#equation-angular-derivatives-of-herglotz-slices-on-a-propagating-rationality-from-positive-measure) its determinant is bounded holomorphic in $z$. Its radial limit is zero on the testing set up to a null set. Indeed the determinant before division has radial limit zero by [(24.2.20)](#equation-angular-derivatives-of-herglotz-slices-on-a-the-measure-and-the-boundary-equations)–[(24.2.21)](#equation-angular-derivatives-of-herglotz-slices-on-a-propagating-rationality-from-positive-measure), and $|1+T_0|\ge1$. Bounded analytic uniqueness now gives identically zero. To recall the argument, for a nonzero bounded holomorphic function remove any zero at zero, rescale to norm at most one, and apply the submean inequality to the logarithm of its modulus. The integrals of the negative logarithm on concentric circles are bounded above by its finite value at zero, contradicting Fatou's lemma on a positive-measure set of radial zeros.

Applying [(24.2.21)](#equation-angular-derivatives-of-herglotz-slices-on-a-propagating-rationality-from-positive-measure) at every interior $z$ proves that

<a id="equation-angular-derivatives-of-herglotz-slices-on-a-propagating-rationality-from-positive-measure-2"></a>

$$
\sum_{n\ge1} L(in)a_n(z)w^n
        \quad\text{is rational of degree at most }d .
\tag{24.2.22}
$$

 The common scalar $1+T_0(z)$ was restored here. There is no claim that the rational coefficients must admit simultaneous holomorphic choices in $z$.

<a id="part-angular-derivatives-of-herglotz-slices-on-uniform-variation-at-all-normalized-levels"></a>

#### (iv) Uniform variation at all normalized levels

Fix $z$ and $0<r<1$, write $D=\partial_\theta$, and set

$$
T(z,r e^{i\theta})=u(\theta)+iv(\theta).
$$

 By [(24.2.22)](#equation-angular-derivatives-of-herglotz-slices-on-a-propagating-rationality-from-positive-measure-2), $L(D)T$ on this circle is the restriction of a rational disk function of degree at most $d$, adding the constant $L(0)T_0$. Hence $D L(D)T$ is the restriction of a rational function of degree at most $2d$, by the quotient rule and the multiplier $iw$ before the $w$-derivative. The reduced denominator has no zero in the disk. Each of the real and imaginary parts on the circle either vanishes identically or has at most $4d$ distinct zeros. Indeed, after multiplying by the squared modulus of the denominator one has a real trigonometric polynomial of degree at most $2d$.

The number of monotonicity intervals of each of $u,v$ is at most $4d$, counting cyclically. To see this for $u$, start with $u'$ and apply each factor $D-\lambda$ of $L(D)$, $\lambda$ real. All intermediate real functions have mean zero by periodicity. A nonzero one cannot map to zero identically, since a periodic solution of $f'=\lambda f$ of mean zero is zero. Between every two consecutive zeros, including the wrapping interval, $e^{-\lambda\theta}f(\theta)$ has a derivative zero by Rolle's theorem. Thus the number of distinct zeros cannot decrease. These are real analytic periodic functions, so their zero counts are finite unless identically zero. The final output is the real part of $D L(D)T$. Its bound therefore applies to $u'$, unless $u$ is constant, which needs no estimate. The imaginary part gives the same conclusion for $v$. This counting step has no factor depending on the degree of $L$.

Every normalized disk map $f(w)=\phi_t(p(z,w))$ is, up to a constant of modulus one,

$$
\frac{T(z,w)-b-i y}{T(z,w)+b-i y},
          \qquad b+i y=\frac{1-t}{1+t},\quad b>0 .
$$

 On the circle,

<a id="equation-angular-derivatives-of-herglotz-slices-on-a-uniform-variation-at-all-normalized-levels"></a>

$$
|D f|\le
       \frac{2b|u'|}{(b+u)^2}
             +\frac{2b|v'|}{b^2+(v-y)^2}.
\tag{24.2.23}
$$

 Indeed the exact denominator is $(b+u)^2+(v-y)^2$, and $u\ge0$. On any interval of monotonicity of $u$, the first summand has integral in $d\theta$ at most $\int_0^\infty 2b/(b+x)^2\,dx=2$. The second has integral at most $2\pi$ on each monotonicity interval of $v$, by integrating the shifted kernel over the real line. It follows that

$$
r\int_{\mathbb T}|f'(r\eta)|\,dm(\eta)
                     \le 4(1+\pi^{-1})d .
$$

 Letting $r\uparrow1$ and using monotonicity of integral means of the derivative modulus yields the same bound for $\|f'\|_{H^1}$.

For clarity, if $f(w)=\sum c_n w^n$ then $\sum_{n\ge1}|c_n|\le4\|f'\|_{H^1}$. For $f'\not\equiv0$, choose $s\uparrow1$ avoiding its zero moduli. Factor $f'(sw)=U(w)V(w)$ by removing the finite Blaschke product of its zeros and taking a holomorphic square root of the zero-free factor, putting the Blaschke product into one of the two factors. This gives $\|U\|_2\|V\|_2=\int |f'(s\eta)|\,dm(\eta)$. Writing $U_i,V_j$ for their coefficients gives

$$
\sum_{n\ge1}|c_n|s^{n-1}
          \le \sum_{i,j\ge0}\frac{|U_i|\,|V_j|}{i+j+1}
          \le 4\|U\|_2\|V\|_2 .
$$

 For the last inequality use the Schur test with weights $(i+1)^{-1/2}$. The weighted row portions $j\le i$ and $j>i$ are each bounded by $2(i+1)^{-1/2}$, by summing $(j+1)^{-1/2}/(i+1)$ and $(j+1)^{-3/2}$, respectively. Pass to the limit and use $|c_0|\le1$ to get [(24.2.19)](#equation-angular-derivatives-of-herglotz-slices-on-a-statement-3).

<a id="part-angular-derivatives-of-herglotz-slices-on-examples-of-the-hypothesis"></a>

#### (v) Examples of the hypothesis

In each example impose [(24.2.17)](#equation-angular-derivatives-of-herglotz-slices-on-a-statement) as well. The following conditions on $\sigma_\xi$ only need to hold on a set of positive Haar measure in $\xi$. All statements about derivatives of measures use $D=d/d\theta$ in distributions, so $\widehat{D\sigma}(n)=in\,\widehat\sigma(n)$.

- At most $d$ atoms suffice with $k=0$. An atom of mass $a$ at $\lambda$ contributes $a\bar\lambda w/(1-\bar\lambda w)$. A constant Haar density can be added with no effect on these positive coefficients.

- More generally suppose $D^k\sigma_\xi$ is a sum of at most $d$ signed atoms, allowing an additional constant multiple of Haar. Then the same formula applied after differentiation gives [(24.2.18)](#equation-angular-derivatives-of-herglotz-slices-on-a-statement-2) with the same $d$, independent of $k$. For example take a periodic piecewise polynomial density of degree at most $k-1$ with at most $d$ knots, continuous through derivative order $k-2$ when $k\ge2$. Its derivative of order $k-1$ is piecewise constant, and one more derivative gives precisely atoms at the jumps. For $k=1$ the initial density itself can have jumps.

- If lower derivatives may also jump, take a piecewise polynomial density of bounded degree $e$ and at most $s$ knots, plus at most $a$ atoms. After $e+1$ derivatives, repeated distributional differentiation gives a sum at the knots of derivatives of atoms through order $e$, and derivatives of the original atoms of order $e+1$. For the derivative of order $j$ of an atom, the generating series for the positive frequencies is obtained by applying $(iw\partial_w)^j$ to the preceding single-atom formula. Its denominator divides $(1-\bar\lambda w)^{j+1}$, with numerator degree at most $j+1$ over that denominator, by differentiating the quotient. Hence $d=(e+1)s+(e+2)a$ suffices, increasing zero to one if necessary.

- For the polynomial $L$ version, suppose a periodic density has $s$ knots and is a solution of $L(D)f=0$ between them, with all one-sided derivatives finite and matching through order $\deg L-2$. Assume $\deg L\ge1$. Then $L(D)(f\,dm)$ consists only of the jumps in the next derivative, times the leading coefficient with the measure normalization. This gives the same bound with $d=\max(1,s)$. This includes real exponential polynomials with repeated real characteristic roots when the indicated matching conditions hold. The countable-choice requirement on $L$ remains in force.

Here is an explicit two-variable example for unbounded orders $k\ge1$. Let $f_1(e^{i\theta})=\mathbf1_{(0,\pi)}(\theta)-1/2$ for $\theta\in[0,2\pi)$. Let $f_k$ for $k>1$ be the mean-zero periodic primitive of $f_{k-1}$, which exists since the latter has mean zero. Thus

$$
D^k(f_k\,dm)=\frac{\delta_1-\delta_{-1}}{2\pi},
       \qquad \widehat f_k(n)=\frac{1-(-1)^n}{2\pi(in)^k}
                            \quad(n\ne0).
$$

 Take $0<c_k\le1/(2\|f_k\|_\infty)$ and define

$$
d\mu_k(\xi,\eta)=(1+c_k f_k(\xi\eta))\,dm_2(\xi,\eta).
$$

 The first marginal is Haar, the density lies between $1/2$ and $3/2$, and the nonconstant Fourier support is on the diagonal, so [(24.2.17)](#equation-angular-derivatives-of-herglotz-slices-on-a-statement) holds. Since $\widehat{\sigma_\xi}(n)=c_k\xi^n\widehat f_k(n)$ for $n\ge1$, [(24.2.18)](#equation-angular-derivatives-of-herglotz-slices-on-a-statement-2) holds with $d=2$ at every first angle. With real constant term $1$, the corresponding $T$ has $w$-coefficients $2c_k z^n\widehat f_k(n)$ for $n\ge1$. For fixed $z\ne0$ these are not the coefficients of a rational function. Indeed a finite denominator would give a nonzero constant-coefficient recurrence on a tail. After dividing out $z^n$, on each parity of $n$ it would give a sum of fixed multiples of $(n-j)^{-k}$ over shifts $j$ of the opposite parity, vanishing for infinitely many $n$. This rational identity forces each multiple to be zero by the distinct poles. Using both parities contradicts a nonzero denominator. The Cayley transform is nonrational there as well, by the inverse Möbius map. The example tests the degree hypothesis on the slices, without asserting failure of other methods for these particular functions of $zw$.

<a id="part-angular-derivatives-of-herglotz-slices-on-limits-of-the-coefficient-method"></a>

#### (vi) Limits of the coefficient method

The mixed moments and a uniformly bounded strictly positive density alone do not imply [(24.2.19)](#equation-angular-derivatives-of-herglotz-slices-on-a-statement-3) with any uniform constant. The following example also tests the real-root condition in [Proposition 24.2.3(i)](#part-angular-derivatives-of-herglotz-slices-on-statement). Start with $A_0=B_0=1$ and define

$$
A_{j+1}=A_j+w^{2^j} B_j,\qquad
      B_{j+1}=A_j-w^{2^j} B_j .
$$

 With $M=2^j$, both polynomials have coefficients of modulus one in exactly the degrees $0,\ldots,M-1$ by induction on the disjoint blocks. On the circle $|A_j|^2+|B_j|^2=2M$ by the parallelogram law. Put

$$
q_j(z,w)=\frac{z\,w^M A_j(w)}{2\sqrt{2M}},\qquad
      T_j=1+q_j,\qquad p_j=\frac{-q_j}{2+q_j}.
$$

 Then $|q_j|\le1/2$, $\mu_j=(1+\Re q_j) m_2$ satisfies [(24.2.17)](#equation-angular-derivatives-of-herglotz-slices-on-a-statement), and its density lies between $1/2$ and $3/2$. At $t=0$ the $w$-coefficients of $p_j$ in degrees $M,\ldots,2M-1$ are exactly those of $-q_j/2$, since higher powers start at $2M$. Their absolute sum is

<a id="equation-angular-derivatives-of-herglotz-slices-on-a-limits-of-the-coefficient-method"></a>

$$
\frac{|z|\sqrt M}{4\sqrt2}.
\tag{24.2.24}
$$

 This diverges even for $z=1/2$.

If nonreal roots were allowed without any further restriction in the $L$ version, take $L(X)=\prod_{n=M}^{2M-1}(X^2+n^2)$ on copy $j$. The positive conditional moments vanish off this band and $L(in)$ kills the band, so the tested generating series is identically zero. Thus [(24.2.24)](#equation-angular-derivatives-of-herglotz-slices-on-a-limits-of-the-coefficient-method) would contradict the extended coefficient conclusion even with $d=1$.

The $p_j$ themselves have disk substitution by [Proposition 19.2.7(ii)](adaptive-disk-observations.md#part-moving-powers-disk-substitutions-and-finite-products-positive-real-parts-and-sums), since $q_j$ is a product of disk Schur functions in the separate coordinates and $s\mapsto-s/(2+s)$ maps the disk into itself. The failure in [(24.2.24)](#equation-angular-derivatives-of-herglotz-slices-on-a-limits-of-the-coefficient-method) is specific to this sufficient estimate. A further test is whether one can replace the single derivative condition by an estimate after holomorphic changes of the second variable, with unbounded degrees allowed in those changes. No uniform test for all positive Herglotz measures, unrestricted approximation, or strict endpoint is established here.

<a id="proposition-variation-and-binary-trees-on-dyadic-frequency-bands"></a>

### Proposition 24.2.4. Variation and binary trees on dyadic frequency bands

This answers the subdivision question at the end of [Proposition 24.2.2(vi)](#part-selecting-a-frequency-prefix-by-a-examples-and-checks). For $1<p<2$, bounded pointwise $p$-variation gives [(24.2.13)](#equation-selecting-a-frequency-prefix-by-a-binary-conditions-for-a-row) but need not give the second sum in [(24.2.9)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma). The sharp growth in a fixed tree test, optimized over trees, is $(\log n)^{1-1/p}$. Even a probability on trees selected in advance cannot improve this order. We realize the lower bound with analytic polynomials satisfying the frequency condition and one admissible law for all trees. The obstruction concerns a given ordered list and the absolute values in [(24.2.9)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma).

<a id="part-variation-and-binary-trees-on-dyadic-quantifiers"></a>

#### (i) Quantifiers

Given increments $d_1,\ldots,d_n$, set $A_0=0,\ A_k=\sum_{j\le k}d_j$. Use

<a id="equation-variation-and-binary-trees-on-dyadic-frequency-quantifiers"></a>

$$
V_p(d)^p=\sup_{\mathcal I}\sum_{[l,r]\in\mathcal I}|A_r-A_l|^p,
 \qquad
 E_T(d)=\sum_{[l,r]\to [l,j],[j,r]\ \text{in }T}
                    |(A_j-A_l)(A_r-A_j)| .
\tag{24.2.25}
$$

 Here $\mathcal I$ consists of edge-disjoint intervals with integer endpoints. The ordered binary tree $T$ starts at $[0,n]$, splits at interior integer indices and ends at the $n$ unit intervals. We use the corresponding consecutive sets of leaves interchangeably with these intervals. Write $\mathcal T_n$ for all such trees, and $\log$ for the natural logarithm.

The scalar estimate, for $n\ge2$, is

<a id="equation-variation-and-binary-trees-on-dyadic-frequency-quantifiers-2"></a>

$$
\inf_{\pi\ {\rm probability\ on}\ \mathcal T_n}
          \ \sup_{V_p(d)\le1}\ \mathbb E_{T\sim\pi} E_T(d)
 \ \asymp_p\
 \min_{T\in\mathcal T_n}\ \sup_{V_p(d)\le1}E_T(d)
 \ \asymp_p\ (\log n)^{1-1/p}.
\tag{24.2.26}
$$

 The lower bound uses real increments. The upper bound allows complex ones. Allowing the tree to depend on the outcome gives a different estimate. Then $\sup_{V_p(d)\le1}\min_T E_T(d)$ is bounded independently of $n$.

For the analytic examples below, $d_j$ are bidisk polynomials with $z$-frequencies in $[2^j,2^{j+1})$, allowing zero terms. They satisfy $V_p(d(z,w))\le1$ on the closed bidisk. For arbitrarily large lengths $J$, one such list and a single strictly positive trigonometric polynomial $\rho$, with $\rho\,dm_2\in\mathcal P_z$, satisfy

<a id="equation-variation-and-binary-trees-on-dyadic-frequency-quantifiers-3"></a>

$$
\min_{T\in\mathcal T_J}
             \int_{\mathbb T^2} E_T(d(z,w))\,\rho(z,w)\,dm_2
                        \ge c_p(\log J)^{1-1/p}.
\tag{24.2.27}
$$

 The same integral values are attained on the monomial curves in [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice) and [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) for all sufficiently large degrees with any one fixed divergent envelope. In particular the chosen tree can depend on the whole list, the law and the degree. It must be the same tree at every evaluation point. A probability on trees independent of the evaluation point satisfies the same lower bound.

<a id="part-variation-and-binary-trees-on-dyadic-upper-bounds-and-the-cost-of-prescribing-the-tree"></a>

#### (ii) Upper bounds and the cost of prescribing the tree

Put $q=2/p\in(1,2)$. At an internal node let $t$ be the $p$-th power of the variation on its interval and $l,r$ the corresponding quantities for its children. Then $l+r\le t$ by disjointness. Write $\Psi=t^q-l^q-r^q$. One has

$$
2(q-1)lr\le\Psi\,t^{2-q}.
$$

 For $t>0$ put $x=l/t,\ y=r/t$. Use $y\le1-x$ and

$$
1-x^q-y^q\ge1-x^q-(1-x)^q\ge 2(q-1)x(1-x)\ge 2(q-1)xy .
$$

 The middle inequality uses $1-s^{q-1}\ge(q-1)(1-s)$ on $[0,1]$. When $t=0$ both changes vanish.

Each summand in $E_T$ is at most $(lr)^{1/p}$. Apply Hölder to the sum of $\Psi^{1/p}t^{(2-q)/p}$. The sum of $\Psi$ telescopes to at most $V_p(d)^2$. At any depth the intervals are edge-disjoint, so the sum of $t^q$ is at most $V_p(d)^2$ there. Since $(2-q)/(p-1)=q$, a tree of depth $D$ satisfies

<a id="equation-variation-and-binary-trees-on-dyadic-frequency-upper-bounds-and-the-cost-of"></a>

$$
E_T(d)\le[2(q-1)]^{-1/p}D^{1-1/p}V_p(d)^2.
\tag{24.2.28}
$$

 Splitting lengths as equally as possible gives $D=\lceil\log_2 n\rceil$.

For a direct deterministic lower bound choose a deepest leaf of depth $h\ge\log_2 n$, with increment $1$. Choose one leaf in each of the $h$ sibling subtrees along its path, give these leaves alternating signs **in their original left-to-right order** and magnitude $a=h^{-1/p}$, and set all other increments to zero. Each interval not containing the large increment has net change at most $a$, and at most $h$ such intervals in a disjoint collection can have nonzero change. Thus $V_p^p\le(1+a)^p+h a^p$. On every split on the path the sibling has net of modulus $a$, and the other child has net of modulus at least $1-a$. This gives $E_T\ge h a(1-a)$, of the required order as $h$ grows. The construction in [Proposition 24.2.4(iii)](#part-variation-and-binary-trees-on-dyadic-an-explicit-probability-against-all-trees) gives a positive lower bound for all $n\ge2$.

**Choosing after seeing one scalar path.** Put $w_j=V_p(d_1,\ldots,d_j)^p-V_p(d_1,\ldots,d_{j-1})^p$, using zero for the empty path. These weights are nonnegative and $V_p(d|_I)^p\le w(I)=\sum_{j\in I}w_j$ on every interval by disjointness. In each nonsingleton interval choose a weighted median leaf, so the two sides each have weight at most half that of the interval. For zero weight choose any leaf. Split into the left side, the median and the right side by at most two binary splits, omitting empty pieces. Recurse on the sides. Both split products are at most $w(I)^q$. At stage $k$ starting from zero the intervals are disjoint with maximum weight at most $2^{-k}V_p^p$. Hence

$$
\min_T E_T(d)\le
                       \frac{2V_p(d)^2}{1-2^{1-q}} .
$$

 For a polynomial list these weights depend on $(z,w)$ through pointwise absolute values. This last choice does not supply a common subdivision of the analytic functions.

<a id="part-variation-and-binary-trees-on-dyadic-an-explicit-probability-against-all-trees"></a>

#### (iii) An explicit probability against all trees

Take $n\ge2$ and put

$$
B=\lceil 3+2\log n\rceil,\qquad a=B^{-1/p}.
$$

 Choose a center $i$ uniformly among the $n$ leaves and put $d_i=1$. Independently for every $j\ne i$, conditional on $i$, mark $j$ with probability $1/(2|j-i|)$. If more than $B$ marks occur, discard all marks. Give the retained marks alternating signed increments $a,-a,a,\ldots$ in increasing order, and all other leaves apart from $i$ zero. This is a finite distribution independent of the tree. In every outcome

<a id="equation-variation-and-binary-trees-on-dyadic-frequency-an-explicit-probability-against-all-trees"></a>

$$
V_p(d)\le ((1+a)^p+Ba^p)^{1/p}\le3.
\tag{24.2.29}
$$

 At a node whose interval contains $i$, if the child away from $i$ contains exactly one retained mark, that split contributes at least $a(1-a)$.

Fix any internal node of a deterministic tree. Denote the larger and smaller child lengths by $l\ge r\ge1$, breaking ties arbitrarily. Consider centers in the larger child. For each $1\le d\le l$ there is one such center at distance $d$ from the closest leaf of the smaller child. Use only $d\ge d_0=\lceil r/2\rceil$. The expected number of marks in the smaller child before discarding is

$$
\mu_d=\sum_{s=0}^{r-1}\frac1{2(d+s)},\qquad
                         \frac r{6d}\le\mu_d\le\frac r{2d}\le1 .
$$

 For independent marks there, the probability of exactly one is at least $\mu_d e^{-2\mu_d}$. Indeed each mark probability is at most $1/2$, and $\log(1-x)\ge-2x$ on that interval. Sum the products of one success probability and all the other failure probabilities. Conditional on that event and the center, the marks outside this child are still independent with total expectation at most $\sum_{j=1}^{n-1}1/j\le1+\log n$, accounting for both sides of the center. By Markov's inequality the probability of retaining the single mark is at least $1/2$, since $B-1\ge2(1+\log n)$.

Consequently the probability of a contributing event as above at this node is at least

$$
\frac{e^{-2}r}{12n}\sum_{d=d_0}^l \frac1d.
$$

 The sum is at least $1/2$ using $d_0\le d\le r$, and at least $\log(l/r)$ by integral comparison. Thus

$$
\begin{aligned}
 H(l,r)&=(l+r)\log(l+r)-l\log l-r\log r\\
       &=l\log(1+r/l)+r\log(1+l/r)\\
       &\le r(2+\log(l/r))\le5r\sum_{d=d_0}^l \frac1d .
 \end{aligned}
$$

 The sum of $H(l,r)$ over the tree telescopes to $n\log n$. Taking expectations gives, simultaneously for every tree,

<a id="equation-variation-and-binary-trees-on-dyadic-frequency-an-explicit-probability-against-all-trees-2"></a>

$$
\mathbb E_d E_T(d)\ \ge\
                L_{p,n}=\frac{e^{-2}}{60}a(1-a)\log n .
\tag{24.2.30}
$$

 Here $B\ge5,\ a\le1/2,\ B\le8\log n$, so $L_{p,n}\ge(e^{-2}/120)8^{-1/p}(\log n)^{1-1/p}$.

For any probability $\pi$ on trees independent of the increments, average [(24.2.30)](#equation-variation-and-binary-trees-on-dyadic-frequency-an-explicit-probability-against-all-trees-2) over $\pi$, then interchange the **finite** sums. At least one deterministic outcome has $\mathbb E_\pi E_T(d)\ge L_{p,n}$. Divide its increments by three using [(24.2.29)](#equation-variation-and-binary-trees-on-dyadic-frequency-an-explicit-probability-against-all-trees). This proves the lower bound in [(24.2.26)](#equation-variation-and-binary-trees-on-dyadic-frequency-quantifiers-2) with loss nine. The explicit distribution has also established the reverse order needed for a common law in [(24.2.27)](#equation-variation-and-binary-trees-on-dyadic-frequency-quantifiers-3).

For clarity, the corresponding finite minimax implication could also be used for any finite collection of lists. If every probability on trees admits a list of expected energy at least $L$, then some probability on the lists gives every tree expected energy at least $L$. Otherwise the compact convex hull of the lists' payoff vectors $(E_T)_T$ and the closed orthant $[L,\infty)^{|\mathcal T_n|}$ are disjoint. Take closest points and the nonzero vector from the hull to the orthant. Minimization along segments shows its scalar products on the hull are strictly below its infimum of scalar products on the orthant. Its entries must be nonnegative since the orthant is unbounded in each positive coordinate. Normalizing the vector by its coordinate sum gives a probability on trees contradicting the hypothesis. In [(24.2.30)](#equation-variation-and-binary-trees-on-dyadic-frequency-an-explicit-probability-against-all-trees-2) the probability on lists is given directly.

**Independent numerical check.** At $p=3/2$ and $2\le n\le10$, enumerate the $n2^{n-1}$ choices of center and initial mark set with product probabilities as above, including the rule for excess marks. For each resulting list compute $v_0=0,\ v_r=\max_{l<r}(v_l+|A_r-A_l|^p)$, which gives $v_n=V_p^p$ since partition gaps can be filled. Separately average the products at each possible split to get $b_{l,j,r}=\mathbb E_d |(A_j-A_l)(A_r-A_j)|$. Compute $W_{l,l+1}=0$ and

$$
W_{l,r}=\min_{l<j<r}(W_{l,j}+W_{j,r}+b_{l,j,r})
$$

 by increasing length. This minimizes the expected energy over trees chosen in advance. With the unscaled increments of [(24.2.29)](#equation-variation-and-binary-trees-on-dyadic-frequency-an-explicit-probability-against-all-trees), the largest variation over these sizes was approximately $1.72852106$. At $n=10$ one gets $W_{0,10}\simeq0.35580936$, compared with $L_{p,10}\simeq0.00097382$. The checks use floating point and play no role in the proof.

<a id="part-variation-and-binary-trees-on-dyadic-realization-in-disjoint-frequency-bands"></a>

#### (iv) Realization in disjoint frequency bands

Let $(d^{(i)},\lambda_i)$, $1\le i\le M$, list the outcomes of [Proposition 24.2.4(iii)](#part-variation-and-binary-trees-on-dyadic-an-explicit-probability-against-all-trees) with their probabilities, so $M\le n2^{n-1}$. Here $i$ labels the entire outcome and the center may differ from $i$. Take

$$
j_0=1+\lceil\log_2(2M)\rceil,\qquad J=j_0+n-1\le4n,\qquad A=2^{J+2}.
$$

 Take the $M$ distinct $M$-th roots of unity $\xi_i$ and define

$$
l_i(s)=\left(\frac1M\sum_{k=0}^{M-1}(\bar\xi_i s)^k\right)^2,\qquad
 u_j(s)=s^{2^j}\frac1{2^{j-1}}\sum_{k=0}^{2^{j-1}-1}s^k .
$$

 Then $l_i(\xi_k)=\mathbf1_{i=k}$, and on the closed disk Fourier orthogonality gives

$$
\sum_i|l_i(s)|=\frac1M\sum_{k=0}^{M-1}|s|^{2k}\le1 .
$$

 For $j_0\le j\le J$ put

<a id="equation-variation-and-binary-trees-on-dyadic-frequency-realization-in-disjoint-frequency-bands"></a>

$$
C_j(s)=\frac1{25}\sum_{i=1}^M d^{(i)}_{j-j_0+1} l_i(s)u_j(\bar\xi_i s),
       \qquad \Delta_j(z,w)=w^A C_j(z/w).
\tag{24.2.31}
$$

 Use $C_j=\Delta_j=0$ for $1\le j<j_0$. The powers of $s$ lie in $[2^j,2^{j+1})$ because $2(M-1)\le2^{j-1}$ on the active range. Thus $\Delta_j$ is a homogeneous polynomial, with $w$-powers in $[A/2,A]$. At $w=0$ use this polynomial expression.

The factors $u_j$ control the variation away from the interpolation points. For $|s|\le1$ write $b=|1-s|$. The geometric sum and the estimate $|1-s^k|\le k b$ give

$$
|u_j(s)|\le\min(1,4/(2^j b)),\qquad
                         |1-u_j(s)|\le(3/2)2^j b .
$$

 At $b=0$ use $u_j(1)=1$. Summing two geometric series gives

<a id="equation-variation-and-binary-trees-on-dyadic-frequency-realization-in-disjoint-frequency-bands-2"></a>

$$
\sum_{j\ge1}|u_j(s)-\mathbf1_{\{2^j b\le1\}}|
                     \le 3+8=11 .
\tag{24.2.32}
$$

 For any one outcome in [(24.2.31)](#equation-variation-and-binary-trees-on-dyadic-frequency-realization-in-disjoint-frequency-bands) and any fixed $|s|\le1$, multiply the padded scalar increments by $u_j(\bar\xi_i s)$. The marked terms alone have net modulus at most $12a$ on any interval. Indeed the indicator in [(24.2.32)](#equation-variation-and-binary-trees-on-dyadic-frequency-realization-in-disjoint-frequency-bands-2) cuts the interval down to a possibly empty initial portion, on which alternating signs give the bound $a$, and the error costs at most $11a$. In a disjoint family of intervals at most $B$ avoiding the center contribute, and at most one containing the center contributes, with modulus at most $1+12a$. The variation of this multiplied sequence is therefore at most

$$
\big(B(12a)^p+(1+12a)^p\big)^{1/p}\le 12+1+12a\le25.
$$

 Minkowski's inequality for each fixed disjoint family and $\sum_i|l_i(s)|\le1$ give $V_p((C_j(s))_j)\le1$. On the torus $s=z/w$ the factor $w^A$ has modulus one and is common to all terms. Hence $V_p((\Delta_j(z,w))_j)\le1$ there. The inequality holds on the closed bidisk by applying the maximum principle to each scalar linear combination of a fixed family's interval changes with coefficient vector of dual norm at most one, then taking the suprema.

For $z=\xi_i w,\ |w|=1$, the sequence $(\Delta_j)$ equals $w^A/25$ times the padded outcome $d^{(i)}$. For any tree on $J$ leaves, deleting the initial zero leaves and contracting unary nodes yields a tree on the $n$ active positions independent of $i$. Removed splits have product zero and surviving products retain their values. Thus choosing label $i$ with probability $\lambda_i$, then $w$ Haar and $z=\xi_i w$, gives

<a id="equation-variation-and-binary-trees-on-dyadic-frequency-realization-in-disjoint-frequency-bands-3"></a>

$$
\mathbb E E_T(\Delta)\ge D:=L_{p,n}/625
                         \qquad (T\in\mathcal T_J) .
\tag{24.2.33}
$$

 This law annihilates $zA(\mathbb D^2)$ by rotation invariance under simultaneous rotation in both variables. Already the one-variable list $(C_j(s))$ disproves a uniform pointwise tree bound by evaluating at the $\xi_i$. Interior suprema have the same lower bounds by continuity.

<a id="part-variation-and-binary-trees-on-dyadic-a-strictly-positive-polynomial-density-and-the-curves"></a>

#### (v) A strictly positive polynomial density and the curves

On the torus the energy depends only on the ratio $s=z\bar w$, and equals $e_T(s)=E_T((C_j(s))_j)$. Use the Fejér kernel

$$
F_H(e^{i\theta})=\frac1H\left|\sum_{k=0}^{H-1} e^{ik\theta}\right|^2,\qquad
 \widetilde\rho_H(s)=\frac14+\frac34\sum_i\lambda_i F_H(\bar\xi_i s),
 \qquad \rho_H(z,w)=\widetilde\rho_H(z\bar w).
$$

 These are normalized with Haar probability. The two coordinate degrees of $\rho_H$ are at most $H-1$, and $1/4\le \rho_H\le1/4+3H/4\le H$. The law $\rho_H\,dm_2$ is in $\mathcal P_z$. In the independent Haar variables $s,w$, the monomial $z^a w^b=s^a w^{a+b}$ integrates to zero against $\widetilde\rho_H(s)$ whenever $a\ge1,\ b\ge0$, and polynomials are dense in the bidisk algebra.

One $H$ suffices for every tree by finiteness and the approximate identity property. An explicit sufficient choice is

<a id="equation-variation-and-binary-trees-on-dyadic-frequency-a-strictly-positive-polynomial-density-and"></a>

$$
JM2^{J+2}\,\frac{\pi(1+\log H)}H\le D/3 .
\tag{24.2.34}
$$

 Indeed each $C_j$ has coefficient absolute sum at most $M/25$ by [(24.2.31)](#equation-variation-and-binary-trees-on-dyadic-frequency-realization-in-disjoint-frequency-bands), hence angular derivative of modulus at most $M2^{j+1}/25$. A sum over any interval has derivative of modulus at most $M2^{J+2}/25$ and modulus at most one. Thus all $e_T$ are angular Lipschitz with constant at most $JM2^{J+2}$, counting at most $J-1$ products. For $|\theta|\le\pi$, $F_H(e^{i\theta})\le\min(H,\pi^2/(H\theta^2))$. Splitting at $\pi/H$ gives $\int|\theta| F_H\,dm\le\pi(1+\log H)/H$. The loss in smoothing the atomic average in [(24.2.33)](#equation-variation-and-binary-trees-on-dyadic-frequency-realization-in-disjoint-frequency-bands-3) is therefore at most $D/3$. Nonnegativity gives

$$
\int e_T\,\widetilde\rho_H\,dm
                     \ge (3/4)(D-D/3)=D/2 .
$$

 This proves [(24.2.27)](#equation-variation-and-binary-trees-on-dyadic-frequency-quantifiers-3) with $d=\Delta$. Since $\log J\le3\log n$ for $n\ge2$, one can take $c_p=3^{-(1-1/p)}e^{-2}8^{-1/p}/(120\cdot1250)$.

For any fixed envelope $L(N)\to\infty$ take $N>H$ with $L(N)\ge\max(H,4)$ after choosing $H$. The required bounds on degrees and density in [§11.1](semigroup-curves-and-concentrated-measures.md#section-reduction-to-moving-fibers) hold. On $(z,w)=(t^N,t^{N+1})$, $s=t^{-1}$. Thus the density and every energy pull back to $\widetilde\rho_H(t^{-1})$ and $e_T(t^{-1})$, preserving these integrals exactly. The curve density has degree at most $H-1$, so it annihilates all $t^Nh$ with $h\in A_{\Gamma_N}$. Every $\Delta_j$ pulls back to a polynomial with exponents in $\Gamma_N$. No approximation or exchange of a limit with a supremum over degrees is used.

<a id="part-variation-and-binary-trees-on-dyadic-scope-for-the-corona-question"></a>

#### (vi) Scope for the corona question

The list in [(24.2.31)](#equation-variation-and-binary-trees-on-dyadic-frequency-realization-in-disjoint-frequency-bands) and every suffix have interval changes bounded by one, $\sum_j|\Delta_j|^3\le1$, and sums of moduli of any $k$ disjoint changes bounded by $k^{1-1/p}=o(\sqrt k)$. These follow from $V_p\le1$. The frequency windows give [(24.2.14)](#equation-selecting-a-frequency-prefix-by-a-binary-conditions-for-a-row-2) as in [Proposition 24.2.2(vi)](#part-selecting-a-frequency-prefix-by-a-examples-and-checks), using [§29.10(ix)](commuting-matrices.md#subsection-operator-products-and-pencils-strips-of-taylor-coefficients), [(29.10.6)](commuting-matrices.md#equation-operator-products-and-pencils-counting-one-band-and-changing-coordinates). At position $i$ in the original indexing, the fractional tail is divisible by $q=z^{2^i}$. It is a convex combination of two interval sums, hence bounded by one. Division by $q$ preserves that bound by the disk maximum principle. Each indicated prefix times $q$ has $z$-spectrum in $[2^i,3\cdot 2^i]$. The whole sum is itself in one comparable frequency window in $w$.

In particular the data can occur in a row

$$
F=\left(\delta,\sqrt{1-\delta^2}\sum_j\Delta_j\right)
$$

 with $\delta\le |F|\le1$ on the closed bidisk for any fixed $0<\delta<1$. The split energy in its second entry acquires the fixed factor $1-\delta^2$. This row has the constant inverse column $(1/\delta,0)^{\mathsf t}$. The obstruction concerns deriving the absolute split bound for the specified representation, even in mean and even with randomized subdivisions independent of the evaluation point. It leaves the selection conclusion [(24.2.10)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma-2), other representations and the unrestricted corona question open. A further test is whether the signed sum in [(24.2.12)](#equation-selecting-a-frequency-prefix-by-a-binary-a-polynomial-telescoping-identity) can be controlled using relations among neighboring vertex values before absolute values are taken.

<a id="proposition-odd-powers-and-a-single-threshold-for-changes-in-supremum"></a>

### Proposition 24.2.5. Odd powers and a single threshold for changes in supremum norm

We give two refinements of [(24.2.9)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma)–[(24.2.16)](#equation-selecting-a-frequency-prefix-by-a-binary-proof-for-rows-2). The first weakens the absolute split estimate. The second uses only the number of disjoint changes above one threshold in supremum norm. Under [(24.2.14)](#equation-selecting-a-frequency-prefix-by-a-binary-conditions-for-a-row-2) the latter argument also bounds the oscillation on connected sets and permits one free scalar in a row. We distinguish these hypotheses from the pointwise variation in [(24.2.25)](#equation-variation-and-binary-trees-on-dyadic-frequency-quantifiers)–[(24.2.34)](#equation-variation-and-binary-trees-on-dyadic-frequency-a-strictly-positive-polynomial-density-and).

<a id="part-odd-powers-and-a-single-threshold-replacing-the-cubic-by-higher-odd-powers"></a>

#### (i) Replacing the cubic by higher odd powers

Use $X$ a countable disjoint union of open bidisks and $B=H^\infty(X)$. Each copy has a finite ordered list of holomorphic increments $a_i$, possibly empty, with $A_j=\sum_{i\le j}a_i,\ A_0=0,\ f=A_n$. The lengths may be unbounded. Require a common bound for all prefixes. A binary subdivision as in [Proposition 24.2.2(i)](#part-selecting-a-frequency-prefix-by-a-a-scalar-selection-lemma) is chosen on each copy independently of the evaluation point. At a split of $[l,k]$ at $j$ write $L=A_j-A_l,\ R=A_k-A_j$.

Fix an odd integer $r\ge3$. In [(24.2.9)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma) it suffices to assume

<a id="equation-odd-powers-and-a-single-threshold-for-replacing-the-cubic-by-higher-odd"></a>

$$
\sup_{x\in X}\left(
  \sum_i |a_i(x)|^r+
  \sum_{\rm splits}|L(x)R(x)(L(x)+R(x))|
                     (|L(x)|+|R(x)|)^{r-3}\right)<\infty .
\tag{24.2.35}
$$

 For $r=3$ read $(|L|+|R|)^0=1$, including when $L=R=0$. Then for every character $\chi$ with $\beta=\chi(f)\ne0$ there exist a character $\psi$ on the copies indexed by the edges $i$, extending $\chi$, and a single $t\in[0,1]$ with

<a id="equation-odd-powers-and-a-single-threshold-for-replacing-the-cubic-by-higher-odd-2"></a>

$$
\lambda=\psi\big((A_{i-1}+t a_i)_i\big),\qquad
                 |\lambda|>|\beta|/2,\qquad \lambda\ne\beta .
\tag{24.2.36}
$$

 This is [(24.2.10)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma-2). Hence in the row theorem of [Proposition 24.2.2(iv)](#part-selecting-a-frequency-prefix-by-a-conditions-for-a-row)–[Proposition 24.2.2(v)](#part-selecting-a-frequency-prefix-by-a-proof-for-rows) we can use [(24.2.35)](#equation-odd-powers-and-a-single-threshold-for-replacing-the-cubic-by-higher-odd) with a fixed $r$ and common bound for all suffixes in place of the subdivision hypothesis, retaining [(24.2.13)](#equation-selecting-a-frequency-prefix-by-a-binary-conditions-for-a-row), [(24.2.14)](#equation-selecting-a-frequency-prefix-by-a-binary-conditions-for-a-row-2) and the prefix bound. The selection and the inverse proof there do not require a lower bound on $|\beta-\lambda|$.

**Proof.** Suppose [(24.2.36)](#equation-odd-powers-and-a-single-threshold-for-replacing-the-cubic-by-higher-odd-2) fails. Discard empty lists by their copy indicator, since $\beta\ne0$. On either the edge or the split indexing let $E$ be the bounded holomorphic algebra of those copies and $D=E/I$, where $I$ is the closed ideal generated by pullbacks of $\ker\chi$. The character space of $D$ consists of the lifts. A bounded linear functional on $E$ of the form

$$
H\mapsto\chi\left(\sum_j u_j H_j\right)
$$

 factors through $D$ whenever the analytic weights satisfy $\sup_x\sum_j|u_j(x)|<\infty$, by multiplication by diagonal factors, as in [(24.2.11)](#equation-selecting-a-frequency-prefix-by-a-binary-quotients-of-the-indexed-algebras). The sums are finite per copy. A zero quotient gives zero contribution.

Normalize vertex elements by $\beta$. On each edge every lifted character gives its whole segment in $K=\{|s|\le1/2\}\cup\{1\}$, so both endpoints belong to the same piece. On split copies the three individual vertex spectra also lie in $K$, by choosing incident edges as in [Proposition 24.2.2(i)](#part-selecting-a-frequency-prefix-by-a-a-scalar-selection-lemma). Use the iterates $h_N$ of $h(s)=s^{10}(11-10s)$ and the polynomial divided difference $H_N(s,t)=(h_N(t)-h_N(s))/(t-s)$, including its derivative on the diagonal. On the two disjoint closed disks enclosing the pieces of $K$ used in [Proposition 24.2.2](#proposition-selecting-a-frequency-prefix-by-a-binary-subdivision), $H_N$ is uniformly bounded on all pairs and tends uniformly to zero on pairs in the same disk. Indeed $h$ contracts the modulus by a fixed factor on $|s|\le0.55$, and $h(1)=1,\ h'(1)=0$. Use slightly smaller closed disks for uniform derivative convergence.

For $Q_N(s,t)=(h_N(t)-h_N(s))^r$ and normalized split vertices $s,u,t$, set $a=h_N(u)-h_N(s),\ b=h_N(t)-h_N(u)$. Oddness gives

<a id="equation-odd-powers-and-a-single-threshold-for-replacing-the-cubic-by-higher-odd-3"></a>

$$
Q_N(s,t)-Q_N(s,u)-Q_N(u,t)
      =(a+b)^r-a^r-b^r
      =ab(a+b)\sum_{j=0}^{r-3} c_j a^j b^{r-3-j}.
\tag{24.2.37}
$$

 The homogeneous polynomial vanishes on $a=0,\ b=0,\ a+b=0$, hence has the indicated factorization. Each term on the right is a constant $c_j$ times

$$
\frac{L^{j+1}R^{r-2-j}(L+R)}{\beta^r}
       H_N(s,u)^{j+1}H_N(u,t)^{r-2-j}H_N(s,t).
$$

 The absolute sums of the first factors are uniformly bounded by [(24.2.35)](#equation-odd-powers-and-a-single-threshold-for-replacing-the-cubic-by-higher-odd) divided by $|\beta|^r$. The three divided differences in each product include one from every pair, so on every triple of disks one factor tends uniformly to zero. The products tend to zero **in the split quotient norm** by the product contour formula of [Proposition 24.2.2(i)](#part-selecting-a-frequency-prefix-by-a-a-scalar-selection-lemma). In detail, integrate the polynomials against the resolvents of the three vertex elements over the two circles in each variable. The contour formula follows by applying the single-variable formula to monomials. All resolvents on these fixed contours are bounded for these fixed elements.

On edges $Q_N(s,t)=(a_i/\beta)^r H_N(s,t)^r$. In the edge quotient the spectral idempotents of the two endpoints for the disk about 1 agree. They have the same values at every character, and for two such commuting idempotents each product of one with the complement of the other has spectrum contained in $\{0\}$, hence vanishes. The mixed-circle contributions in the two-variable formula are therefore zero by factoring on monomials. The same-circle integrals tend to zero. Thus $H_N(s,t)^r$ tends to zero in this quotient norm as well.

Sum [(24.2.37)](#equation-odd-powers-and-a-single-threshold-for-replacing-the-cubic-by-higher-odd-3) on all splits and include the edge contributions. At the root, applying $\chi$ gives $Q_N(0,1)=1$. The other side tends to zero by the quotient functionals with the displayed weights and $a_i^r/\beta^r$, a contradiction. The use of $r$ is fixed before $N\to\infty$.

<a id="part-odd-powers-and-a-single-threshold-stopping-at-one-threshold"></a>

#### (ii) Stopping at one threshold

For a subset $Y$ of one copy and $\rho>0$, let

<a id="equation-odd-powers-and-a-single-threshold-for-stopping-at-one-threshold"></a>

$$
N_Y(\rho)=\max_{\mathcal I}\#\mathcal I,\qquad
       \|A_v-A_u\|_Y>\rho\quad([u,v]\in\mathcal I),
\tag{24.2.38}
$$

 where the intervals are pairwise edge-disjoint with integer endpoints and the norm is the supremum over $Y$. Take zero for $Y$ empty. Different intervals can have different witnessing points. When $Y$ is the whole bidisk write $N_\infty(\rho)$, taking the supremum also over the lists in question. All prefixes remain uniformly bounded on the full copies.

**Single-threshold selection.** For a given $\beta=\chi(f)\ne0$, [(24.2.36)](#equation-odd-powers-and-a-single-threshold-for-replacing-the-cubic-by-higher-odd-2) follows already from

<a id="equation-odd-powers-and-a-single-threshold-for-stopping-at-one-threshold-2"></a>

$$
N_\infty(\rho)<\infty
                 \quad\text{for some }0<\rho<|\beta|/2.
\tag{24.2.39}
$$

 No pointwise variation hypothesis is needed here.

Indeed, from the current anchor $u$ take the first $v>u$ with $\|A_v-A_u\|_Y>\rho$. Make a block $[u,v-1]$ when nonempty, followed by the single crossing edge $[v-1,v]$, and begin again at $v$. If no such $v$ exists, retain any nonempty remaining block and finish. The empty list gives the empty pattern. There are at most $2N_Y(\rho)+1$ pieces, since the stopping intervals $[u,v]$ are edge-disjoint. Each piece is either a single distinguished edge or a block whose vertices are all within $\rho$ of its initial value on $Y$. In particular its endpoint change is at most $\rho$ in this latter case.

Apply this construction with $Y$ the entire copy. By [(24.2.39)](#equation-odd-powers-and-a-single-threshold-for-stopping-at-one-threshold-2) there are finitely many patterns of piece types and lengths of the compressed list, regardless of the positions in the original list. Partition the copies by pattern and restrict to the class whose indicator has character value one. Every selected vertex is a diagonal selection by copy of an endpoint of some edge, so its $\chi$-value belongs to $K_\beta=\{|s|\le|\beta|/2\}\cup\{\beta\}$ if [(24.2.36)](#equation-odd-powers-and-a-single-threshold-for-replacing-the-cubic-by-higher-odd-2) fails. To see this, choose the preceding edge with $t=1$ at positive vertices, or use $A_0=0$. The pullback by such a choice of one edge per copy followed by $\chi$ is an extension, ignoring the other copies by the indicator. On a distinguished edge the whole segment of character values lies in $K_\beta$. On any other piece the endpoint character values differ by at most $\rho<|\beta|/2$, the separation of the pieces of $K_\beta$. Neither type can change pieces, contradicting the finite path from $0$ to $\beta$.

In [Proposition 24.2.2(v)](#part-selecting-a-frequency-prefix-by-a-proof-for-rows) after choosing $k,\epsilon$ by [(24.2.15)](#equation-selecting-a-frequency-prefix-by-a-binary-proof-for-rows), the same threshold $0<\rho<\epsilon/(2d\sqrt m)$ works for all selected $\beta$. All suffix counts are bounded by those for the whole list. In fact [(24.2.14)](#equation-selecting-a-frequency-prefix-by-a-binary-conditions-for-a-row-2) gives a stronger conclusion at a single threshold.

**A weaker sufficient condition.** For selection here and for [Proposition 24.2.5(iii)](#part-odd-powers-and-a-single-threshold-oscillation-and-one-free-scalar) below we used only the endpoint change bound on small blocks. It suffices that the vertices on each copy can be grouped into at most $M$ classes of diameter at most $\rho$ in $\|\cdot\|_Y$, with $M$ uniform. From the current vertex jump forward to the last vertex of its class if this is a positive length jump. Then traverse the next edge if there is one and repeat. Each class is exhausted after one such step, so there are at most $2M$ pieces. This also works on suffixes since translation preserves distances. The stopping rule above gives such a cover at diameter $2\rho$ for a count at threshold $\rho$. Conversely a path alternating between two values at distance one has just two classes but can have arbitrarily many disjoint changes above $1/2$.

<a id="part-odd-powers-and-a-single-threshold-oscillation-and-one-free-scalar"></a>

#### (iii) Oscillation and one free scalar

Suppose for each edge of each full list we have the tests [(24.2.14)](#equation-selecting-a-frequency-prefix-by-a-binary-conditions-for-a-row-2) for that list, with uniform family bounds. Explicitly,

<a id="equation-odd-powers-and-a-single-threshold-for-oscillation-and-one-free-scalar"></a>

$$
f-A_{i-1}-t a_i=\sum_{\ell=1}^b q_\ell U_{\ell,t},
       \qquad q_\ell,\ q_\ell A_{i-1},\ q_\ell A_i
                       \ \text{uniformly rigid}.
\tag{24.2.40}
$$

 The $q_\ell$ at this edge are the same at $t=0,1$, which are the only two values needed. All quantities are bounded uniformly, including the number of tests. Uniform rigidity has the meaning of [Proposition 19.2.2(v)](adaptive-disk-observations.md#part-connected-lifts-detected-by-a-summable-application-to-a-sufficient-criterion), including arbitrary assignments and repetitions on countable unions. No suffix test is needed in this section.

Suppose $N_\infty(\rho)<\infty$, or use the uniform diameter cover of [Proposition 24.2.5(ii)](#part-odd-powers-and-a-single-threshold-stopping-at-one-threshold) at diameter $\rho$. Write $U_X$ for the complement of the closure of evaluations in $M(B)$. Then every compact connected $C\subset U_X$ satisfies

<a id="equation-odd-powers-and-a-single-threshold-for-oscillation-and-one-free-scalar-2"></a>

$$
\operatorname{diam}\widehat f(C)
                                     \le2\rho .
\tag{24.2.41}
$$

 In fact the same conclusion holds if on each copy there is a tree as in [Proposition 24.2.1(i)](#part-absolute-estimates-on-the-actual-leaves-statement), using queries with disk substitution, with a common finite bound for $N_Y(\rho)$ or for the number of classes at diameter $\rho$ on each actual leaf $Y$ of [(24.2.1)](#equation-absolute-estimates-on-the-actual-leaves-of-statement). The tree depth, disk partition bounds and query family hypotheses of [Proposition 24.2.1](#proposition-absolute-estimates-on-the-actual-leaves-of-disk-substitution-trees) must be uniform at the chosen threshold.

**Proof.** For the leaf assertion lift $C$ to $C'$ on the labeled full copies by [(24.2.1)](#equation-absolute-estimates-on-the-actual-leaves-of-statement)–[(24.2.3)](#equation-absolute-estimates-on-the-actual-leaves-of-statement-3), projecting onto $C$. For the ordinary assertion just take $C'=C$. Compress on each copy using its designated $Y$ as in [Proposition 24.2.5(ii)](#part-odd-powers-and-a-single-threshold-stopping-at-one-threshold). The positions now depend on the label. The pattern of piece types is again chosen from a finite set. The continuum selects one pattern by copywise idempotents, which have constant character values in $\{0,1\}$. Restrict to this pattern. Equivalently multiply the functions of interest by its indicator, using zero off it. In particular the character values of the endpoint changes on small blocks have modulus at most $\rho$ throughout $C'$, by [(24.2.3)](#equation-absolute-estimates-on-the-actual-leaves-of-statement-3) on those global differences. This is an application to one scalar at a time, with the same lift. Projection retains $\widehat f(C)$.

On every edge chosen by copy, the two endpoint functions on $C'$ are either **both constant**, possibly with different constants, or **both equal to $\widehat f$**. Indeed if some $q_\ell$ has nonzero value, that value and both products are constant by [(24.2.40)](#equation-odd-powers-and-a-single-threshold-for-oscillation-and-one-free-scalar), so divide by the nonzero constant. If all vanish then [(24.2.40)](#equation-odd-powers-and-a-single-threshold-for-oscillation-and-one-free-scalar) at $0,1$ gives equality with $\widehat f$. The same assertion applies after selecting a pattern, extending the tests by zeros on unused copies. Empty lists form their own class and there $f=0$.

If $\widehat f$ is nonconstant, every compressed vertex has exactly one of the two types, by an incident original edge. The endpoints of the whole compressed path have different types. A distinguished edge cannot effect a change of type. Thus on some small block the two endpoint functions are a constant and $\widehat f$ in some order. Their difference is bounded by $\rho$ throughout $C'$, proving [(24.2.41)](#equation-odd-powers-and-a-single-threshold-for-oscillation-and-one-free-scalar-2).

If the count or cover condition holds at arbitrarily small thresholds with uniform bounds at each fixed threshold, the family of totals is uniformly rigid. Even one threshold gives a division theorem. For $m\ge2$, let $F=(g,b)$ be holomorphic with $0<\delta\le|F|\le1$ on the bidisk, with $g$ an arbitrary scalar. Suppose every entry of $b$ is a uniformly rigid summand plus at most $d\ge1$ totals as in this section, with common bounds over the class, including the rigid summands. It suffices to have the count or cover condition and the test hypotheses at one common threshold with

<a id="equation-odd-powers-and-a-single-threshold-for-oscillation-and-one-free-scalar-3"></a>

$$
2d\sqrt{m-1}\,\rho<\delta .
\tag{24.2.42}
$$

 The trees may differ between totals. This requires neither [(24.2.13)](#equation-selecting-a-frequency-prefix-by-a-binary-conditions-for-a-row) nor [(24.2.35)](#equation-odd-powers-and-a-single-threshold-for-replacing-the-cubic-by-higher-odd).

Indeed on a countable union of such examples, a character killing the row would lie in $U_X$. Choose $t$ strictly between the two sides of [(24.2.42)](#equation-odd-powers-and-a-single-threshold-for-oscillation-and-one-free-scalar-3). The compact set

$$
\{\psi:\widehat g(\psi)=0,\ |\widehat b(\psi)|\le t\}
$$

 lies in $U_X$ by the gap. On its component at that character, [(24.2.41)](#equation-odd-powers-and-a-single-threshold-for-oscillation-and-one-free-scalar-2) and the triangle inequality give $|\widehat b|\le 2d\sqrt{m-1}\rho<t$. As in [Proposition 19.2.2(v)](adaptive-disk-observations.md#part-connected-lifts-detected-by-a-summable-application-to-a-sufficient-criterion), the component has a clopen neighborhood in this compact set missing the boundary $|\widehat b|=t$. This neighborhood is also clopen in the zero set of $\widehat g$, contrary to [§6.6(iv)](structured-data-and-the-singular-reduction.md#subsection-iteration-and-the-obstruction-to-density-an-isolated-part-of-a-principal-zero-set), [Lemma 6.6.2](structured-data-and-the-singular-reduction.md#lemma-an-isolated-part-of-a-principal-zero-set). Thus the row has a bounded holomorphic inverse. A sequence with unbounded costs would fail on its countable union, proving a common budget for the class with the stated uniform hypotheses. For parents in the bidisk algebra require the gap and upper bound on the closed bidisk. Radially dilate a bounded holomorphic inverse near one and divide by its pairing with the parent, using the parent's own uniform continuity as in [Proposition 24.2.2(v)](#part-selecting-a-frequency-prefix-by-a-proof-for-rows). This costs at most twice the holomorphic budget.

<a id="part-odd-powers-and-a-single-threshold-a-quantitative-comparison-with-variation"></a>

#### (iv) A quantitative comparison with variation

For the subdivision estimate itself one has the following sufficient condition. Assume $1<p<2$, $V_p(a(x))\le M$ pointwise in the sense of [(24.2.25)](#equation-variation-and-binary-trees-on-dyadic-frequency-quantifiers), with $M>0$. Write $\rho_j=M2^{-j}$. If

<a id="equation-odd-powers-and-a-single-threshold-for-a-quantitative-comparison-with-variation"></a>

$$
\sum_{j\ge1}\rho_{j-1}^{\,r-p}
                         \log(2+N_\infty(\rho_j))<\infty,
\tag{24.2.43}
$$

 there are common bounds in [(24.2.35)](#equation-odd-powers-and-a-single-threshold-for-replacing-the-cubic-by-higher-odd) for the lists and all their suffixes. For example if $\log(2+N_\infty(\rho))=O(\rho^{-s})$ near zero with $s\ge0$, any odd $r>p+s,\ r\ge3$ works. A common bound for the variation of any fixed finite positive order $q$ taken in the supremum norm gives $N_\infty(\rho)\le C\rho^{-q}$ by definition, and satisfies [(24.2.43)](#equation-odd-powers-and-a-single-threshold-for-a-quantitative-comparison-with-variation). This quantitative construction of trees is unnecessary for the direct selection in [Proposition 24.2.5(ii)](#part-odd-powers-and-a-single-threshold-stopping-at-one-threshold).

Start with the whole list, whose vertex diameter is at most $M$. At stage $j$ refine every nonsingleton block by the stopping rule of [Proposition 24.2.5(ii)](#part-odd-powers-and-a-single-threshold-stopping-at-one-threshold) with threshold $\rho_j$ in the full supremum norm. Encode its ordered partition by splitting the number of pieces as equally as possible until the pieces are separated, a binary tree of depth at most $\lceil\log_2(2N_\infty(\rho_j)+1)\rceil$. If the partition leaves the block intact there are no splits at this stage. Do not refine unit edges. Every remaining nonsingleton block has diameter at most $2\rho_j$. A block of identical vertices can be split arbitrarily at zero cost. Since each list is finite, decreasing thresholds eventually isolate every nonzero edge on that copy.

Within stage $j$, $|L|,|R|\le2\rho_{j-1}$. At a given binary depth counted from the start of this stage, the children across all blocks are edge-disjoint. For a fixed evaluation point,

$$
|LR(L+R)|(|L|+|R|)^{r-3}
     \le (4\rho_{j-1})^{r-p}2^{p-1}(|L|^p+|R|^p).
$$

 The sum of the last powers at that depth is at most $M^p$. Sum over depths and stages by [(24.2.43)](#equation-odd-powers-and-a-single-threshold-for-a-quantitative-comparison-with-variation), and use $\sum_i|a_i|^r\le M^r$. The same bounds apply to suffixes.

<a id="part-odd-powers-and-a-single-threshold-checks-on-the-strength-and-limits-of-the-two-tests"></a>

#### (v) Checks on the strength and limits of the two tests

**The extra powers can help when the counts are unbounded.** Fix $1<p<2$, $r\ge3$ odd, $h=1-1/p$ and $h/r<\gamma<h/2$. Use the lists of length $J$ in [(24.2.27)](#equation-variation-and-binary-trees-on-dyadic-frequency-quantifiers-3), multiplied by $\sigma_J=(\log J)^{-\gamma}$ for large $J$. On the whole list the least possible supremum of the split sum in [(24.2.9)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma) grows at least as $c_p(\log J)^{h-2\gamma}$, by the integrated lower bound there. For every suffix a length-balanced tree gives the split sum in [(24.2.35)](#equation-odd-powers-and-a-single-threshold-for-replacing-the-cubic-by-higher-odd) at most

$$
C_{p,r}\sigma_J^{\,r}(\log J)^h
$$

 by [(24.2.28)](#equation-variation-and-binary-trees-on-dyadic-frequency-upper-bounds-and-the-cost-of), since before scaling every interval change is at most one. The leaf bound follows from pointwise variation. These are uniform bounds.

To have unbounded full-copy counts at the same time, prepend $J$ terms $z^{2^i}l_i(w)$, $1\le i\le J$, using the cardinal polynomials on $J$-th roots of unity

$$
l_i(w)=\left(J^{-1}\sum_{k=0}^{J-1}(\overline{\xi_i} w)^k\right)^2.
$$

 They have absolute sum at most one by Fourier orthogonality and every term has supremum norm one. In the second list substitute $z\mapsto z^{2^J}$ to keep the dyadic windows of [Proposition 24.2.2(vi)](#part-selecting-a-frequency-prefix-by-a-examples-and-checks). This substitution preserves the supremum for each tree by surjectivity. Thus $N_\infty(\rho)\ge J$ for $0<\rho<1$. The first list has pointwise absolute sum at most one, so its split sum of $|LR|$ on any suffix is at most $1/2$ by [Proposition 24.2.2(vi)](#part-selecting-a-frequency-prefix-by-a-examples-and-checks). Joining the two blocks by a single split when both are present gives [(24.2.35)](#equation-odd-powers-and-a-single-threshold-for-replacing-the-cubic-by-higher-odd) uniformly on all suffixes. The original [(24.2.9)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma) requirement for all suffixes still fails on the second list. Pointwise $p$-variation is uniformly bounded by the triangle inequality after padding each block by zeros, so [(24.2.13)](#equation-selecting-a-frequency-prefix-by-a-binary-conditions-for-a-row) holds. This tests the given representations and the full-copy counts only.

**Pointwise variation alone still falls short of [(24.2.35)](#equation-odd-powers-and-a-single-threshold-for-replacing-the-cubic-by-higher-odd).** Use the unscaled lists of [Proposition 24.2.4(iii)](#part-variation-and-binary-trees-on-dyadic-an-explicit-probability-against-all-trees)–[Proposition 24.2.4(iv)](#part-variation-and-binary-trees-on-dyadic-realization-in-disjoint-frequency-bands). On each of the events counted in the proof of [(24.2.30)](#equation-variation-and-binary-trees-on-dyadic-frequency-an-explicit-probability-against-all-trees-2), before the factor $1/25$, the sibling has change of modulus $a$, the child containing the center has modulus at least $1-a$, and their parent has modulus at least $1-a$ by the alternating signs, with $a\le1/2$. Thus the summand in [(24.2.35)](#equation-odd-powers-and-a-single-threshold-for-replacing-the-cubic-by-higher-odd) there is at least $a(1-a)^{r-1}$. The same probability calculation as [(24.2.30)](#equation-variation-and-binary-trees-on-dyadic-frequency-an-explicit-probability-against-all-trees-2) gives expected split sum at least $2^{-(r-2)}L_{p,n}$. On the interpolating circles of [(24.2.31)](#equation-variation-and-binary-trees-on-dyadic-frequency-realization-in-disjoint-frequency-bands) this acquires a factor $25^{-r}$, with initial zero leaves removed as in [(24.2.33)](#equation-variation-and-binary-trees-on-dyadic-frequency-realization-in-disjoint-frequency-bands-3). For each fixed $r$ the resulting lower bound diverges. Hence the supremum over evaluation points cannot be uniformly bounded for any choice of trees. Also each active position can be the center, so every active term has supremum norm at least $1/25$. The full-copy count condition at small thresholds fails as well.

These examples leave open the selection assertion under pointwise $p$-variation alone. The leaf version suggests a different test, to control the number of large changes in supremum norm on adaptively chosen leaves with the uniform hypotheses of [Proposition 24.2.1](#proposition-absolute-estimates-on-the-actual-leaves-of-disk-substitution-trees). No such construction for unrestricted parents, or strict endpoint estimate, is proved here.

<a id="proposition-disk-division-preserving-the-variation-of-an-ordered-family"></a>

### Proposition 24.2.6. Disk division preserving the variation of an ordered family

We use [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [§6.5(viii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-removing-one-partition), [§23.7(xxii)](trees-cuts-and-variation.md#subsection-oscillation-rational-ratios-and-chord-estimates-counting-changes-of-a-fixed-size) and [Proposition 24.1.2(i)](#part-a-corona-bound-from-the-pointwise-a-single-power-with-the-scale-matched-to-the-row)–[Proposition 24.1.2(ii)](#part-a-corona-bound-from-the-pointwise-the-finite-chain). This gives disk division in a path algebra, a common power estimate for bidisk rows, and a sufficient condition for a product of corrections when the powers vary. The common power estimate alone does not justify that condition.

<a id="part-disk-division-preserving-the-variation-of-disk-division"></a>

#### (i) Disk division

For a finite list indexed by $0,\ldots,n$ and $1\le p<\infty$ write

<a id="equation-disk-division-preserving-the-variation-of-an-disk-division"></a>

$$
V_p(x)=\max_{\mathcal I}
 \left(\sum_{[i,j]\in\mathcal I}\|x_j-x_i\|^p\right)^{1/p},
 \qquad \|x\|_{p,*}=\sup_i\|x_i\|+V_p(x).
\tag{24.2.44}
$$

 Use edge-disjoint nondegenerate intervals. Use Euclidean, exterior or operator norms and take the variation at a single common point. For a bilinear product of norm one, $V_p(xy)\le\sup\|x\| V_p(y)+\sup\|y\| V_p(x)$, so [(24.2.44)](#equation-disk-division-preserving-the-variation-of-an-disk-division) is submultiplicative. For scalars of modulus at least $a>0$ one has $V_p(1/x)\le a^{-2}V_p(x)$.

Let $F_j(w)$ be holomorphic rows of length $m$ in one disk satisfying

<a id="equation-disk-division-preserving-the-variation-of-an-disk-division-2"></a>

$$
\delta\le |F_j(w)|\le b,\qquad V_p(F(w))\le L
                     \quad(w\in\mathbb D).
\tag{24.2.45}
$$

 There are bounded holomorphic columns $C_j(w)$ with

<a id="equation-disk-division-preserving-the-variation-of-an-disk-division-3"></a>

$$
F_j C_j=1,\qquad \sup_w\|C(w)\|_{p,*}
                 \le M=M(\delta,b,L,p,m).
\tag{24.2.46}
$$

 This is uniform over lengths. A common almost everywhere boundary bound suffices for the variation by Poisson integration of the lists of changes. The gap is required in the disk.

**Proof.** Use [§23.7(xxii)](trees-cuts-and-variation.md#subsection-oscillation-rational-ratios-and-chord-estimates-counting-changes-of-a-fixed-size) [(23.7.28)](trees-cuts-and-variation.md#equation-oscillation-rational-ratios-and-chord-estimates-the-statement-on-a-single-disk) in the ordinary vector version. We get a single partition as in [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives)–[(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) with oscillation of each $F_j$ at most $\delta/4$ on each support. Indeed the boundary count along the original order is at most $(L/s)^p$ at distance $s$ by [(24.2.44)](#equation-disk-division-preserving-the-variation-of-an-disk-division) and passage to radial limits for a finite list. Equivalently use the projections for $(1,F_j)$, whose distance is comparable to ordinary distance on this bounded set. The insertion proof of [(23.7.28)](trees-cuts-and-variation.md#equation-oscillation-rational-ratios-and-chord-estimates-the-statement-on-a-single-disk) needs the pointwise count along one order common to the boundary values, exactly as above. Write $\theta_\lambda$ for this partition and $\sigma$ for the common admissible majorant of $\sum_\lambda|\nabla\theta_\lambda|$.

Choose $w_\lambda$ on each nonempty support. On a neighborhood of that support use

$$
C^\lambda_j(w)=\frac{F_j(w_\lambda)^*}
                          {F_j(w) F_j(w_\lambda)^*}.
$$

 The denominator on the support has modulus at least $3\delta^2/4$, since the relative error from $|F_j(w_\lambda)|^2$ is at most $1/4$. At each $w$ there the list has [(24.2.44)](#equation-disk-division-preserving-the-variation-of-an-disk-division) norm bounded solely in terms of $b,L,\delta$ by the product and reciprocal rules. The same reference point works for all $j$. Put $Y=\sum_\lambda\theta_\lambda C^\lambda$, using zero for products off the supports. We have $F_jY_j=1$, $\|Y(w)\|_{p,*}\le C$ and $\|\bar\partial Y(w)\|_{p,*}\le C\sigma(w)$ by the triangle inequality.

Set

$$
U_j(w)=\int_{\mathbb D} K_\sigma(w,v)
                Y_j(v)\wedge\bar\partial Y_j(v)\,dA(v),
 \qquad C_j=Y_j-\iota_{F_j}U_j .
$$

 Use ordinary area, $\bar\partial=\partial/\partial\bar w$ in the data and $\iota_f(x\wedge y)=(fx)y-(fy)x$. The kernel is exactly [(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized). Its absolute integral against $\sigma$ is bounded independently of the list. Consequently $U$ is bounded in [(24.2.44)](#equation-disk-division-preserving-the-variation-of-an-disk-division) by the product rule under the integral. Distributionally $\bar\partial U_j=Y_j\wedge\bar\partial Y_j$ and $F_j\bar\partial Y_j=0$. Contraction gives $\bar\partial C_j=0$ and $F_j C_j=1$. The variation bound follows by one more product estimate.

For disk algebra data one can take disk algebra solutions at uniform cost. Evaluate the columns at $rw$ with $r<1$ close enough to one for all finitely many rows, so each $F_j(w) C_j(rw)$ is within $1/2$ of one. Divide each column by this pairing. Its reciprocal has controlled variation by the rule above. The holomorphic conclusion extends to lists indexed by the nonnegative integers by a diagonal Montel subsequence on the finite initial lists. All finite variation inequalities pass to that limit.

<a id="part-disk-division-preserving-the-variation-of-a-common-delay-on-the-bidisk"></a>

#### (ii) A common delay on the bidisk

Suppose [(24.2.45)](#equation-disk-division-preserving-the-variation-of-an-disk-division-2) holds on the bidisk for $F_j(z,w)$ holomorphic, and for a single integer $N\ge1$ we have

<a id="equation-disk-division-preserving-the-variation-of-an-a-common-delay-on-the-bidisk"></a>

$$
\sup_{z,w,j}|\partial_z F_j(z,w)|
                         \le b_1 N .
\tag{24.2.47}
$$

 There are bounded holomorphic columns with

<a id="equation-disk-division-preserving-the-variation-of-an-a-common-delay-on-the-bidisk-2"></a>

$$
F_j T_j=z^N,\qquad \sup_{z,w}\|T(z,w)\|_{p,*}\le M_1,
\tag{24.2.48}
$$

 where $M_1$ can additionally depend on $b_1$. For $z$-polynomials of degrees at most $DN$, [(24.2.47)](#equation-disk-division-preserving-the-variation-of-an-a-common-delay-on-the-bidisk) follows with $b_1=Db$ by Bernstein's inequality applied to scalar pairings.

At each of a finite net of points $z_\alpha$ take the disk inverses [(24.2.46)](#equation-disk-division-preserving-the-variation-of-an-disk-division-3) in $w$. On disks of radius $c/N$ about these points correct by division by $F_j(z,w) C_j(z_\alpha,w)$. The pairings are within $1/2$ of one by [(24.2.47)](#equation-disk-division-preserving-the-variation-of-an-a-common-delay-on-the-bidisk) for $c=c(b_1,M)>0$ small enough. These local holomorphic columns therefore have [(24.2.44)](#equation-disk-division-preserving-the-variation-of-an-disk-division) norms bounded uniformly by [(24.2.45)](#equation-disk-division-preserving-the-variation-of-an-disk-division-2)–[(24.2.46)](#equation-disk-division-preserving-the-variation-of-an-disk-division-3). Patch in $z$ using a smooth partition of unity of bounded overlap and gradients bounded by $C N$, obtained by normalizing bumps on a maximal $c/(4N)$-separated net. The resulting $Y$ is holomorphic in $w$, $F_jY_j=1$, and the list norms of $Y,\bar\partial_zY$ are bounded by $C,CN$ respectively.

Use the kernel of [Proposition 24.1.2(i)](#part-a-corona-bound-from-the-pointwise-a-single-power-with-the-scale-matched-to-the-row) in $z$:

$$
U_j(z,w)=\int_{\mathbb D}
 \frac{1-|\xi|^2}{\pi(z-\xi)(1-\bar\xi z)}
       \xi^N Y_j(\xi,w)\wedge\bar\partial_\xi Y_j(\xi,w)\,dA(\xi).
$$

 The absolute kernel integral without $\xi^N$ over $s/2<1-|\xi|\le s$ is at most $Cs$. Within distance $s$ integrate $C/|z-\xi|$, and at dyadic distances $R\ge s$ use $Cs/R^2$ on area $O(Rs)$. The list norm of the data is at most $CN e^{-Ns/2}$, and $\sum_{s=2^{-k},k\ge0}Ns e^{-Ns/2}$ is bounded. Thus $\|U(z,w)\|_{p,*}\le C$. The kernel gives the indicated $\bar\partial_z$ data, and dominated integration gives holomorphy in $w$. Put $T_j=z^NY_j-\iota_{F_j}U_j$. The two holomorphy conditions and [(24.2.48)](#equation-disk-division-preserving-the-variation-of-an-a-common-delay-on-the-bidisk-2) now follow as in [Proposition 24.2.6(i)](#part-disk-division-preserving-the-variation-of-disk-division).

For bidisk algebra rows with bounds on the closed bidisk one can also take $T_j$ in that algebra. Dilate each $T_j$ jointly and correct the error $z^N-F_jT_j(rz,rw)$ using any individual algebra inverse of $F_j$. Such inverses exist by the maximal ideal space of the bidisk algebra. The error tends uniformly to zero for fixed $N$ and the finite list by uniform continuity of the rows and the identity at the dilated point. Choose $r$ close enough for the correction list to have [(24.2.44)](#equation-disk-division-preserving-the-variation-of-an-disk-division) norm at most one, using $V_p(x)\le 2n^{1/p}\max_j\|x_j\|$. The choice of radius can depend on individual inverse norms.

<a id="part-disk-division-preserving-the-variation-of-different-powers-and-a-sufficient-estimate"></a>

#### (iii) Different powers and a sufficient estimate

Take a finite chain $F_0,\ldots,F_n$ of bidisk algebra rows with [(24.2.45)](#equation-disk-division-preserving-the-variation-of-an-disk-division-2) on the closed bidisk and $1\le p<2$. Suppose $F_0G_0=1$, $\|G_0\|_\infty\le K$. Let $N_i\ge1$ be arbitrary integers for $1\le i\le n$ and suppose

<a id="equation-disk-division-preserving-the-variation-of-an-different-powers-and-a-sufficient-estimate"></a>

$$
\begin{gathered}
F_i-F_{i-1}\in z^{N_i}A^{1\times m},\quad F_i T_i=z^{N_i},\quad T_i\in A^m, \\
\sup_{\mathbb T^2}\|(z^{-N_i}T_i)_{i=1}^n\|_{q,*}\le B, \quad p\le q<\infty,\quad 1/p+1/q>1.
\end{gathered}
\tag{24.2.49}
$$

 Then $F_n$ has a bidisk algebra inverse of norm bounded in terms of $K,L,B,p,q$. At $p=1$ the supremum part alone suffices by [(24.1.8)](#equation-a-corona-bound-from-the-pointwise-variation-the-finite-chain-2).

On the torus put $C_i=z^{-N_i}T_i$. Use

<a id="equation-disk-division-preserving-the-variation-of-an-different-powers-and-a-sufficient-estimate-2"></a>

$$
G_i=G_{i-1}- C_i(F_i-F_{i-1})G_{i-1}.
\tag{24.2.50}
$$

 This defines an algebra column by divisibility and $F_iG_i=1$ by induction. We bound it at each fixed torus point independently. Write $X_i(H)=C_i H G_{i-1}$ as a linear operator on row increments. On an interval $[a,b]$ use $X_{a+1},\ldots,X_b$ and the vertices $G_a,\ldots,G_b$. Then

$$
\sup\|X_i\|\le B\sup |G|,\qquad
          V_q(X)\le B(\sup|G|+V_p(G)).
$$

 For any subinterval $[u,v]$ the sum of $X_i(F_i-F_{i-1})$ there differs from $X_{u+1}(F_v-F_u)$ by at most $c_{p,q} V_q(X) V_p(F|_{[u,v]})$. Indeed in a left sum with $h\ge2$ remaining intervals, remove an interior vertex where the sum of the normalized $q$-th power of the preceding integrand change and $p$-th power of the following row change is at most $2/(h-1)$. Use the integrand $X_{j+1}$ at a left vertex $j$ and normalize by the corresponding variations, treating zero variation separately. The change of the sum is bounded by the product of variations times $(2/(h-1))^{1/p+1/q}$. These constants are summable.

Sum the $p$-th powers of this increment bound over any disjoint collection in $[a,b]$, including the leading term by the triangle inequality. The sum of $V_p(F|_{[u,v]})^p$ there is at most $V_p(F|_{[a,b]})^p$ by concatenation. With $D=2(1+c_{p,q})(1+B)$, [(24.2.50)](#equation-disk-division-preserving-the-variation-of-an-different-powers-and-a-sufficient-estimate-2) gives

$$
V_p(G|_{[a,b]})\le
       D\left(|G_a|+V_p(G|_{[a,b]})\right) V_p(F|_{[a,b]}).
$$

 Thus at variation at most $s=1/(2D)$ the modulus increases by a factor at most two from the start. Starting at $a$, take the first $v>a$ where variation exceeds $s$, handle through $v-1$ by this estimate and then the single step to $v$ at factor $1+BL$. Begin again at $v$. There are at most $(L/s)^p$ such crossings by disjointness. A final small block gives the bound $2K[2(1+BL)]^{(L/s)^p}$. The maximum principle gives the same bound on the bidisk. The subdivisions were used solely to estimate the specified analytic column. Their dependence on the torus point causes no analytic selection problem.

<a id="part-disk-division-preserving-the-variation-of-the-distinction-between-the-two-delay-assertions"></a>

#### (iv) The distinction between the two delay assertions

If all powers are equal and [(24.2.47)](#equation-disk-division-preserving-the-variation-of-an-a-common-delay-on-the-bidisk) holds, [(24.2.48)](#equation-disk-division-preserving-the-variation-of-an-a-common-delay-on-the-bidisk-2) supplies [(24.2.49)](#equation-disk-division-preserving-the-variation-of-an-different-powers-and-a-sufficient-estimate) with $q=p$. One can then also divide in one step since the total change is divisible by the same power. For increasing $N_i$ and [(24.2.47)](#equation-disk-division-preserving-the-variation-of-an-a-common-delay-on-the-bidisk) only at the individual $N_i$, applying [(24.2.48)](#equation-disk-division-preserving-the-variation-of-an-a-common-delay-on-the-bidisk-2) with the largest power does not give the divisibility in [(24.2.50)](#equation-disk-division-preserving-the-variation-of-an-different-powers-and-a-sufficient-estimate-2). On the other hand [(24.2.46)](#equation-disk-division-preserving-the-variation-of-an-disk-division-3) gives disk inverses of controlled variation for every fixed first coordinate, but offers no lower bound on their Fourier support in that coordinate.

Here is an obstruction to imposing that support by independent smoothings. Take $F_j=(1,0)$ and torus inverses $C_j=(1,c(z))^{\mathsf t}$ analytic in $w$, with identical second entries, so their variation is zero. For $1\le j\le n$ put $N_j=M^{2j}$ for a large even integer $M$. Choose a continuous $0\le c\le1$ on the circle, alternating between zero and one on successive closed sets

$$
2/(MN_j)\le|\arg z|\le M/(2N_j).
$$

 They are pairwise disjoint. The Fejér kernel $K_N(e^{it})=N^{-1}|\sum_{k=0}^{N-1} e^{ikt}|^2$ is bounded by $\min(N,\pi^2/(Nt^2))$ on $|t|\le\pi$. Its normalized integral off the indicated set for $N=N_j$ is at most $(2/\pi+2\pi)/M$. Hence the list of $K_{N_j}*c$ at one has $q$-variation at least $(n-1)^{1/q}/2$ for $M$ fixed large. Each smoothed column still inverts the row and has the required Fourier support. One may take the list of all intervening dyadic scales if $M$ is a power of two, since variation dominates that on the sublist.

These particular rows admit the constant choice $(1,0)^{\mathsf t}$. The example rules out an estimate for smoothing arbitrary lists based only on their variation and bound. It does not rule out a coordinated choice of the delayed solutions in [(24.2.49)](#equation-disk-division-preserving-the-variation-of-an-different-powers-and-a-sufficient-estimate). The unresolved case here is a chain of smooth first-variable frequency cutoffs as in [(24.1.9)](#equation-a-corona-bound-from-the-pointwise-variation-keeping-the-gap-at-every-intermediate) with a uniform pointwise $p$-variation bound in place of the first-power sum. No claim is made that this variation holds for unrestricted parents.

<a id="proposition-selection-in-a-variation-algebra-and-the-lifting-obstruction"></a>

### Proposition 24.2.7. Selection in a variation algebra and the lifting obstruction

We use the prefixes, masks and selection procedure of [(24.2.9)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma)–[(24.2.16)](#equation-selecting-a-frequency-prefix-by-a-binary-proof-for-rows-2) and pointwise variation as in [(24.2.25)](#equation-variation-and-binary-trees-on-dyadic-frequency-quantifiers). Compare the different sufficient conditions in [(24.2.35)](#equation-odd-powers-and-a-single-threshold-for-replacing-the-cubic-by-higher-odd)–[(24.2.43)](#equation-odd-powers-and-a-single-threshold-for-a-quantitative-comparison-with-variation).

- **Proved below.** Pointwise $p$-variation, $1<p<2$, suffices for selection in a Banach algebra of indexed functions. A linear telescope with a bounded functional replaces the binary subdivision.

- **Conditional application.** The row argument needs a selection on full copies with only finitely many constraints. We specify which constraints suffice. The usual moving power masks need not be in the variation algebra.

- **Obstruction.** Even matching just two specified base values during selection can fail on general open subsets of polydisks of growing dimension. The proof uses an obstruction to bounded holomorphic weights on a domain of finite paths.

- **Open.** The obstruction does not have the bidisk geometry or the frequency windows of [Proposition 24.2.2(vi)](#part-selecting-a-frequency-prefix-by-a-examples-and-checks). We obtain no disproof of selection there or of the corona theorem.

<a id="part-selection-in-a-variation-algebra-and-the-indexed-algebra"></a>

#### (i) The indexed algebra

Let $X$ be a countable disjoint union of open bidisks, $B=H^\infty(X)$. The scalar argument in this section and [Proposition 24.2.7(ii)](#part-selection-in-a-variation-algebra-and-selection-without-a-fixed-tree) also works for a countable union of open subsets of finite-dimensional complex spaces, with the dimensions allowed to vary. On each copy let $a_1,\ldots,a_n$ be holomorphic, $A_0=0,\ A_j=\sum_{i\le j}a_i,\ f=A_n$, with lengths allowed to vary without bound.

For a finite sequence of **values** $u$, write

$$
[u]_s=\sup_{\mathcal I}
 \left(\sum_{[l,j]\in\mathcal I}|u_j-u_l|^s\right)^{1/s},
$$

 using pairwise edge-disjoint intervals of its index set and zero for a singleton. For a list of **increments** $d$, let $V_s(d)$ be this seminorm of the prefixes, starting at zero. Suppose

<a id="equation-selection-in-a-variation-algebra-and-the-the-indexed-algebra"></a>

$$
1<p<2,\qquad \sup_{x\in X}V_p(a(x))\le M.
\tag{24.2.51}
$$

 In particular $|A_i|\le M$. Consider a character $\chi$ of $B$ with $\beta=\chi(f)\ne0$. We discard copies with empty lists by restricting to the indicator of nonempty lists, whose value under $\chi$ is one.

Use the full bounded holomorphic algebra $E$ of the copies indexed by edges $1\le i\le n$. For

$$
p\le r<\frac p{p-1}
$$

 use its subalgebra

<a id="equation-selection-in-a-variation-algebra-and-the-the-indexed-algebra-2"></a>

$$
E_r=\left\{H\in E:\|H\|_r=\|H\|_\infty+
               \sup_{x\in X}[(H_i(x))_{i=1}^n]_r<\infty\right\}.
\tag{24.2.52}
$$

 The exponents can include $r>2$. The usual two-term product difference gives submultiplicativity. For completeness take the uniform limit of a Cauchy sequence and pass to the limit on each fixed finite family of intervals in the bounds on its differences. This gives convergence in $\|\cdot\|_r$. The diagonal pullback of $B$ is isometric. The spectral radius here equals the supremum norm, by

$$
[H^k]_r\le k\|H\|_\infty^{k-1}[H]_r
$$

 pointwise in the base variable, and by evaluation for the reverse inequality. This norm information alone will not imply a lift of a character to $E$.

The normalized endpoint families $S_i=A_{i-1}/\beta$, $T_i=A_i/\beta$ belong to $E_r$ by [(24.2.51)](#equation-selection-in-a-variation-algebra-and-the-the-indexed-algebra) and $r\ge p$. Define

$$
L(H)=\chi\left(\sum_i a_iH_i\right).
$$

 This is a bounded linear functional on $E_r$. Indeed let $\alpha=1/p+1/r>1$. The discrete Young estimate used here is

<a id="equation-selection-in-a-variation-algebra-and-the-the-indexed-algebra-3"></a>

$$
\left|\sum_i a_i H_i\right|
   \le V_p(a)\left(\max_i|H_i|+
                  2^\alpha\sum_{j=1}^\infty j^{-\alpha}
                           [(H_i)_i]_r\right) .
\tag{24.2.53}
$$

 It is pointwise in $x$. On the vertices let $h_j=H_{j+1}$ for $0\le j<n$, $h_n=H_n$. Use the left sums of $h$ against $A$, initially on the full partition. For $k\ge2$ remaining intervals, at some interior vertex the sum of the normalized $p$-th power of the **following** $A$ change and the normalized $r$-th power of the **preceding** $h$ change is at most $2/(k-1)$. The normalizations divide the moduli by $V_p(a)$ and $[h]_r$ respectively, and the bound follows by averaging. A zero seminorm gives [(24.2.53)](#equation-selection-in-a-variation-algebra-and-the-the-indexed-algebra-3) directly. Deleting that vertex changes the sum by the product of those two changes up to sign. Its modulus is at most $V_p(a)[h]_r(2/(k-1))^\alpha$. Repeat and bound the final one-interval sum. This proves [(24.2.53)](#equation-selection-in-a-variation-algebra-and-the-the-indexed-algebra-3), with a constant independent of the number and distribution of the changes. Each sum is holomorphic since it is finite on each copy.

<a id="part-selection-in-a-variation-algebra-and-selection-without-a-fixed-tree"></a>

#### (ii) Selection without a fixed tree

<a id="claim-selection-without-a-fixed-tree"></a>

#### Claim 24.2.8.

 There exist $\varphi\in M(E_r)$ restricting to $\chi$ and a single $t\in[0,1]$ with

<a id="equation-selection-in-a-variation-algebra-and-the-selection-without-a-fixed-tree"></a>

$$
\lambda=\varphi((A_{i-1}+t a_i)_i),\qquad
                   |\lambda|>|\beta|/2,\qquad \lambda\ne\beta.
\tag{24.2.54}
$$

Let $I_r$ be the closed ideal generated by the diagonal copy of $\ker\chi$. The functional $L$ annihilates $I_r$ by [(24.2.53)](#equation-selection-in-a-variation-algebra-and-the-the-indexed-algebra-3) and multiplicativity on diagonal factors. Also $L(1)=\beta\ne0$, so the quotient $D_r=E_r/I_r$ is nonzero. Its characters give exactly the extensions in $E_r$. If [(24.2.54)](#equation-selection-in-a-variation-algebra-and-the-selection-without-a-fixed-tree) fails, at each character of $D_r$ the whole segment between the values of $S,T$ lies in

$$
K=\{|s|\le1/2\}\cup\{1\}.
$$

 Thus the two individual spectra are contained in $K$, and the two character values always belong to the same piece.

Use $h_N$ the $N$-fold iterate of $s^{10}(11-10s)$ and the polynomial

$$
H_N(s,t)=\frac{h_N(t)-h_N(s)}{t-s}
$$

 with derivative on the diagonal, as in [Proposition 24.2.2(i)](#part-selecting-a-frequency-prefix-by-a-a-scalar-selection-lemma). On a pair of disjoint closed disks enclosing the pieces of $K$, $h_N$ tends uniformly to zero on the first and one on the second, and $h_N'$ tends uniformly to zero on both. Indeed there is contraction in modulus on $|s|\le0.55$, and $1$ is a fixed point with derivative zero. Use slightly smaller disks for derivative convergence. Consequently $H_N$ tends uniformly to zero on pairs in the same disk.

In $D_r$ the two spectral idempotents for the disk about one agree, since their character values agree. For two such commuting idempotents each product of one with the complement of the other is idempotent with spectrum contained in $\{0\}$, hence zero. In the two-variable contour formula for $H_N(S,T)$, the mixed circles give zero by applying the one-variable formula on each monomial, which factors out these products of idempotents. The same-circle terms tend to zero in the quotient norm by uniform convergence and boundedness of the resolvents on the fixed circles. These are exactly the contour arguments of [Proposition 24.2.2(i)](#part-selecting-a-frequency-prefix-by-a-a-scalar-selection-lemma), now in $D_r$.

The bounded quotient functional must therefore give a limit of zero. But the linear telescope gives

$$
L(H_N(S,T))=\beta\chi\big(h_N(f/\beta)-h_N(0)\big)=\beta
$$

 for every $N$, proving [(24.2.54)](#equation-selection-in-a-variation-algebra-and-the-selection-without-a-fixed-tree). No norm bound on an arbitrary family of resolvents before passage to the quotient was used.

<a id="part-selection-in-a-variation-algebra-and-what-suffices-for-the-row-argument"></a>

#### (iii) What suffices for the row argument

Assume the row hypotheses of [Proposition 24.2.2(iv)](#part-selecting-a-frequency-prefix-by-a-conditions-for-a-row)–[Proposition 24.2.2(v)](#part-selecting-a-frequency-prefix-by-a-proof-for-rows) with [(24.2.51)](#equation-selection-in-a-variation-algebra-and-the-the-indexed-algebra) replacing its first hypothesis and with uniform bounds before the choice of examples. The same $M$ works on every suffix. For the sum of the moduli of any $k$ disjoint changes we have $V_k\le M k^{1-1/p}$, so [(24.2.13)](#equation-selecting-a-frequency-prefix-by-a-binary-conditions-for-a-row) holds. For clarity, with $A,f$ now relative to the suffix, the mask assumption [(24.2.14)](#equation-selecting-a-frequency-prefix-by-a-binary-conditions-for-a-row-2) is

<a id="equation-selection-in-a-variation-algebra-and-the-what-suffices-for-the-row-argument"></a>

$$
f-A_{i-1}-t a_i=\sum_{\ell=1}^b q_\ell U_{\ell,t},\qquad
    q_\ell,\quad q_\ell A_{i-1},\quad q_\ell A_i
                   \quad\text{uniformly rigid}.
\tag{24.2.55}
$$

 The numbers of masks and the norms are uniformly bounded. Each mask and the two products are constant as character values on compact connected subsets of the complement of the closure of evaluations on full copies, including arbitrary copying as in [Proposition 19.2.2(v)](adaptive-disk-observations.md#part-connected-lifts-detected-by-a-summable-application-to-a-sufficient-criterion). The functions in [(24.2.55)](#equation-selection-in-a-variation-algebra-and-the-what-suffices-for-the-row-argument) are in $E$.

Here is one **sufficient additional lifting hypothesis**. At each selection of [Proposition 24.2.2(v)](#part-selecting-a-frequency-prefix-by-a-proof-for-rows), after any change of character there, let $\chi$ be the current character and let the selected remaining series have $\beta=\chi(f)$ with $|\beta|\ge\epsilon/(d\sqrt m)$. For some $\varphi,t$ as in [(24.2.54)](#equation-selection-in-a-variation-algebra-and-the-selection-without-a-fixed-tree), require a character $\psi$ of the full indexed algebra $E$ with the following properties.

1. It preserves the current row value $\mu=\chi(F)$ and the values of all previously removed prefixes. Their chosen masks still have nonzero value. Those functions are now diagonal over the new index.

2. It preserves $\chi(f)$ and the two values $\varphi((A_{i-1})_i),\varphi((A_i)_i)$.

Then $\psi$ gives the fractional tail value $\beta-\lambda\ne0$, so [(24.2.55)](#equation-selection-in-a-variation-algebra-and-the-what-suffices-for-the-row-argument) supplies a nonzero mask. At least one endpoint has modulus $>|\beta|/2$ by convexity. In fact item 2 can be replaced directly by the existence at $\psi$ of such a large endpoint and a nonzero mask with its rigid product for that endpoint. The row argument needs no numerical lower bound for the mask value. Only finitely many values are involved at a step, even if the list lengths are unbounded.

To check sufficiency, select the large endpoint, restrict to the nonempty chosen prefix by its indicator, and add the prefix to the frozen part $c$ of $F=c+B$. A previously removed prefix stays fixed in each subsequent connected change because its chosen mask and the product with that prefix are rigid and its mask is nonzero. Earlier masks can change value at a new selection provided they stay nonzero there. The initial rigid part stays fixed on each connected change. Its value need not be tracked across a selection since $B$ is recalculated from the remaining sums on the new copies. The orthogonal change [(24.2.16)](#equation-selecting-a-frequency-prefix-by-a-binary-proof-for-rows-2) still applies whenever the remainder is small, since the current row value was retained.

More explicitly, take $D=md$ and $k,\epsilon$ as in [(24.2.15)](#equation-selecting-a-frequency-prefix-by-a-binary-proof-for-rows). Through $Dk$ selections the squared norm of the row's character value is at most $16Dk\epsilon^2=\delta^2/64$. Thus all the connected changes used in [Proposition 24.2.2(v)](#part-selecting-a-frequency-prefix-by-a-proof-for-rows) remain available inside the gap. At the last step some original list has $k$ removed prefixes on disjoint intervals with character moduli each $>\epsilon/(2d\sqrt m)$. Aligning phases contradicts $V_k<k\epsilon/(2d\sqrt m)$. This proves the uniform inverse conclusion of [Proposition 24.2.2](#proposition-selecting-a-frequency-prefix-by-a-binary-subdivision) **under the stated additional hypothesis**. As there, take a sequence of examples on a disjoint union in case of unbounded costs. For algebra parents with the bounds on the closed bidisk, dilate the bounded holomorphic inverse sufficiently close to one for each individual parent, then divide by its pairing with that parent at cost at most twice the holomorphic bound.

**Why [(24.2.54)](#equation-selection-in-a-variation-algebra-and-the-selection-without-a-fixed-tree) alone does not implement this proof.** Even for the $z$-frequency windows in [Proposition 24.2.2(vi)](#part-selecting-a-frequency-prefix-by-a-examples-and-checks) the masks $q_i=z^{2^i}$ have unbounded $r$-variation over growing lists, for every finite $r$. At a primitive cube root the values alternate with differences of modulus $\sqrt3$. Interior suprema give the same lower bounds by continuity. Nor can one simply extend the Young summation estimate to these masks. On copies with even $n$ take

$$
a_i=n^{-1/p}(z^{2^i}-z^{2^{i+1}}),\qquad 1\le i\le n .
$$

 Every interval change has modulus at most $2n^{-1/p}$, hence $V_p\le2$. These windows admit [(24.2.55)](#equation-selection-in-a-variation-algebra-and-the-what-suffices-for-the-row-argument) with the displayed $q_i$ by [Proposition 24.2.2(vi)](#part-selecting-a-frequency-prefix-by-a-examples-and-checks). Yet at a primitive cube root

$$
\sum_i a_iq_i=-\tfrac32 n^{1-1/p},
$$

 since $q_i^2=q_{i+1}$ and $q_iq_{i+1}=1$. This example only tests summation against the mask. The total itself telescopes.

<a id="part-selection-in-a-variation-algebra-and-an-obstruction-to-holomorphic-weights-on-finite-paths"></a>

#### (iv) An obstruction to holomorphic weights on finite paths

We now construct a general-domain counterexample to full selection. Keep $1<p<2$. For $n\ge3$ use the relatively open convex set in an affine hyperplane

$$
D_n=\left\{d\in\mathbb C^n:\ \sum_i d_i=1,\quad
                      V_p(d)<4,\quad \max_i|d_i|<1/2\right\}.
$$

 Here $A_i=\sum_{j\le i}d_j,\ P_i=A_i(1-A_i)$, including $P_0=P_n=0$. The variation is a norm by Minkowski on each disjoint family and detection of individual increments. Inserting zero increments leaves it unchanged, since a repeated vertex can be inserted or contracted in the interval test. We have $|A_i|<4,\ |P_i|<20$.

<a id="claim-an-obstruction-to-holomorphic-weights-on-finite-paths"></a>

#### Claim 24.2.9.

 There do not exist a common $C<\infty$ and holomorphic functions $W_i^n$ on $D_n$, $1\le i<n$, for all $n\ge3$, satisfying

<a id="equation-selection-in-a-variation-algebra-and-the-an-obstruction-to-holomorphic-weights-on"></a>

$$
\sum_{i=1}^{n-1}|W_i^n|\le C,\qquad
                \sum_{i=1}^{n-1} P_i W_i^n=1.
\tag{24.2.56}
$$

 All bounds here are pointwise on the stated domain.

<a id="part-selection-in-a-variation-algebra-and-coherent-limits-from-finite-ramsey-selection"></a>

#### (v) Coherent limits from finite Ramsey selection

Suppose [(24.2.56)](#equation-selection-in-a-variation-algebra-and-the-an-obstruction-to-holomorphic-weights-on) holds. For $3\le k\le n$ and $J=\{j_1<\cdots<j_k\}\subset\{1,\ldots,n\}$, insert $d\in D_k$ at the positions $J$, zeros elsewhere, and denote the resulting point of $D_n$ by $\iota_Jd$. On $D_k$ form the holomorphic gap vectors

$$
Y_l^{n,J}(d)=\sum_{i=j_l}^{j_{l+1}-1}
                              W_i^n(\iota_Jd),\qquad 1\le l<k .
$$

 Their absolute sum is at most $C$, and they satisfy $\sum_{l=1}^{k-1}P_l(d)Y_l^{n,J}(d)=1$. Indeed the prefixes are constant on each of these gaps, with $P_i=0$ outside the gaps.

We can take limits $Y_l^k$ for every $k\ge3$ that satisfy these two assertions and the following rule.

> If any zero markers outside a designated adjacent pair are deleted, the value of the gap between that pair is unchanged, with indices renumbered. A marker is a position in the $k$-term list, including a possible zero increment.

Here are details of the simultaneous choice. For each $k$ choose an increasing compact exhaustion $K_{k,h}$ of $D_k$ containing every compact subset eventually. For each integer $h\ge3$ and $3\le k\le h$, the family of possible gap vectors has a finite net of radius $1/h$ on $K_{k,h}$ in the uniform maximum norm. This follows from the uniform bound and normal families on $D_k$, independently of $n,J$. Color each $k$-subset $J$ by a nearest such net point, breaking ties in a fixed order. For sufficiently large $n=n_h$, the finite Ramsey theorem gives a subset $S_h$ of size $h$ homogeneous separately for all these subset sizes. Only finitely many color counts occur at stage $h$. One can successively shrink to homogeneous subsets for each size by choosing the required intermediate sizes backwards.

For completeness the finite Ramsey assertion for one size follows from the infinite assertion by a diagonal argument. If colorings avoiding a specified homogeneous size exist for arbitrarily large finite sets, restrict to initial segments and stabilize the finitely many colors there in turn, producing an infinite counterexample. For the infinite assertion use induction on subset size, the singleton case being infinite pigeonhole. Choose the least remaining point, and use the induction hypothesis to thin its infinite tail until all subsets of the given size starting with that point have the same color. Repeat within that tail. Infinitely many chosen points have the same associated color and form the required homogeneous set.

For each fixed $k$ take one $k$-subset of $S_h$ for $h\ge k$. Pass to a common subsequence giving locally uniform convergence for all $k$ by normal families and diagonalization. For fixed $k$ the vectors from every choice of such subsets have the same limit, since their distances on $K_{k,h}$ are at most $2/h$. In particular one may compare a subset with the one obtained by deleting a marker of value zero. Before the limit the inserted $n_h$-vectors are identical, and the designated sum has identical lower and upper indices whenever the deleted marker is outside its pair. This proves the rule. The domains after deletion are valid because variation is unchanged and fewer than three nonzero entries cannot sum to one under the strict size bound.

<a id="part-selection-in-a-variation-algebra-and-vanishing-and-first-derivatives-at-two-zero-markers"></a>

#### (vi) Vanishing and first derivatives at two zero markers

Fix a list in $D_k$ with $d_l=d_{l+1}=0$. Then

<a id="equation-selection-in-a-variation-algebra-and-the-vanishing-and-first-derivatives-at-two"></a>

$$
Y_l^k(d)=0.
\tag{24.2.57}
$$

 Indeed replace this pair by $M$ zero markers. Each of the $M-1$ intervening gaps has the original value by deleting all other newly inserted zeros. Their absolute sum is bounded by $C$ for all $M$.

For any other marker $j\notin\{l,l+1\}$, the derivatives on the affine hyperplane satisfy

<a id="equation-selection-in-a-variation-algebra-and-the-vanishing-and-first-derivatives-at-two-2"></a>

$$
D_{e_l-e_j}Y_l^k(d)=D_{e_{l+1}-e_j}Y_l^k(d)=0 .
\tag{24.2.58}
$$

 To prove the first equality take even $M$, put $b_s=(-1)^s M^{-1/p}$, $1\le s\le M$, and replace the zero pair by $M$ pairs

$$
(t b_s,0).
$$

 The sum is unchanged. The inserted perturbation has $V_p\le |t|$ since each interval sum has modulus at most $|t|M^{-1/p}$ and at most $M$ disjoint intervals can contribute. Thus a disk $|t|\le r_0$ with $r_0>0$ depending on $d$ and independent of $M$ lies inside the new domain. For example use $r_0=\min((4-V_p(d))/2,1/4)$. Denote the new list by $d(t)$. If $u_s$ is the first position of the $s$-th pair, put $Z_s(t)=Y_{u_s}^{k+2M-2}(d(t))$. The uniform bound on the absolute sum of gap values and Cauchy's formula give

$$
\sum_s|Z_s'(0)|\le C/r_0 .
$$

Write $j'$ for the old position $j$ after reindexing. Since $\sum_s b_s=0$, the perturbation direction is $\sum_s b_s(e_{u_s}-e_{j'})$. For the derivative of the $s$-th designated gap, every term from a different pair vanishes by [(24.2.57)](#equation-selection-in-a-variation-algebra-and-the-vanishing-and-first-derivatives-at-two), since both markers at the designated gap remain zero in that direction. For the term from its own pair, keep that pair and delete all other inserted pairs, whose values along this direction are zero. By the rule in [Proposition 24.2.7(v)](#part-selection-in-a-variation-algebra-and-coherent-limits-from-finite-ramsey-selection) the resulting one-variable function agrees with $Y_l^k(d+t(e_l-e_j))$ near zero. Consequently

$$
Z_s'(0)=b_s D_{e_l-e_j}Y_l^k(d).
$$

 But $\sum_s |b_s|=M^{1-1/p}\to\infty$. This proves the first equality in [(24.2.58)](#equation-selection-in-a-variation-algebra-and-the-vanishing-and-first-derivatives-at-two-2). Replacing the pairs by $(0,t b_s)$ proves the second. The use of $p>1$ is essential in this step.

<a id="part-selection-in-a-variation-algebra-and-the-uniform-ramp"></a>

#### (vii) The uniform ramp

Take $k\ge32$ and $d_i=1/k$. For each gap $l$ choose any other index $j\notin\{l,l+1\}$. Let $d^0$ be the ramp with the two adjacent entries set to zero and their mass transferred to $j$. Then $V_p(d^0)=1$ since the increments are nonnegative and sum to one. On

$$
d(t)=d^0+t(e_l+e_{l+1}-2e_j),\qquad |t|\le1/16,
$$

 the largest entry in modulus is at most $3/k+1/8<1/2$, the total is one, and the variation is at most $1+4|t|<4$. Equations [(24.2.57)](#equation-selection-in-a-variation-algebra-and-the-vanishing-and-first-derivatives-at-two)–[(24.2.58)](#equation-selection-in-a-variation-algebra-and-the-vanishing-and-first-derivatives-at-two-2) give a zero of order at least two for the gap function at zero. The maximum principle after division by $t^2$ gives

$$
|Y_l^k(d)|\le C(16/k)^2
$$

 at $t=1/k$. This holds for every gap of the same uniform ramp. Since $|P_l(d)|\le1/4$, the modulus of $\sum_l P_l(d)Y_l^k(d)$ tends to zero as $k\to\infty$, contradicting its value one. This proves the claim.

<a id="part-selection-in-a-variation-algebra-and-a-general-domain-example-with-no-full-selection"></a>

#### (viii) A general-domain example with no full selection

Use a row $g=(g_1,g_2)$ and columns $R_i\in\mathbb C^2$, $1\le i<n$, and form

<a id="equation-selection-in-a-variation-algebra-and-the-a-general-domain-example-with-no"></a>

$$
\Omega_n=\{(g,d,R):\ 1/2<|g|<2,\quad d\in D_n,\quad
         |R_i|<30,\quad gR_i=P_i(d)\ (1\le i<n)\}.
\tag{24.2.59}
$$

 Use Euclidean norms. These are complex manifolds since $g\ne0$ and one coordinate of each column can locally be eliminated. To work entirely with open subsets of polydisks use $\Omega_n^*=\Omega_n\cap\{g_1\ne0\}$ and the coordinates $g,d_1,\ldots,d_{n-1},(R_i)_2$, eliminating $d_n$ and all $(R_i)_1$. The inequalities are open conditions on bounded coordinates, so rescaling gives an open subset of a polydisk in dimension $2n$. Bounded holomorphic functions extend from $\Omega_n^*$ to $\Omega_n$ preserving their norm. Near $g_1=0$ use the chart $g_2\ne0$ eliminating all $(R_i)_2$, then one-variable removability in $g_1$ with the other coordinates as parameters by the Cauchy formula. The local extensions agree by density. These spaces are nonempty, as is also seen from the section below.

**No common inverse bound for $g$ on $\Omega_n^*$.** Suppose the inverse columns $G$ have a common bound $C$. Extend them to $\Omega_n$, preserving $gG=1$ by continuity. The unitary group $U(2)$ acts on this space by $U\cdot(g,d,R)=(gU^{-1},d,(UR_i)_i)$. The inequalities and equations in [(24.2.59)](#equation-selection-in-a-variation-algebra-and-the-a-general-domain-example-with-no) are invariant. Replace $G$ by the integral of $U^{-1}G(U\cdot x)$ against normalized Haar measure on $U(2)$. Each integrand solves the equation at $x$. The integral is holomorphic by local Cauchy integration and has the same bound. Invariance of Haar measure gives

$$
G(U\cdot x)=U G(x).
$$

At $g=(1,0)$ write $R_i=(P_i(d),Y_i)^{\mathsf t}$. All $\max_i|Y_i|\le1$ are allowed since $|P_i|<20$. At $Y=0$ put

$$
W_i^n(d)=\partial_{Y_i}G_2 .
$$

 These functions are holomorphic on $D_n$. Cauchy's estimate on the lines $Y_i=t v_i$ with $|v_i|=1$ gives $|\sum_i v_iW_i^n|\le C$. Taking the supremum over the phases gives the first assertion of [(24.2.56)](#equation-selection-in-a-variation-algebra-and-the-an-obstruction-to-holomorphic-weights-on).

For a skew-Hermitian matrix $X$, differentiation at the identity along $\exp(tX)$ for real $t$ gives

$$
DG(x)[-gX,0,(XR_i)_i]=XG(x).
$$

 Both sides are complex linear in $X$ because $G$ is holomorphic, and the formula therefore holds for $X=E_{21}$. Explicitly $E_{21}$ is half the difference of $\left(\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\right)$ and $i\left(\begin{smallmatrix}0&i\\i&0\end{smallmatrix}\right)$, the latter matrix before multiplication by $i$ also being skew-Hermitian. At the indicated section with $Y=0$, $-gE_{21}=0$ and $E_{21}R_i=(0,P_i)^{\mathsf t}$. Taking the second component gives

$$
\sum_i P_i W_i^n=G_1=1.
$$

 This contradicts [Proposition 24.2.7(iv)](#part-selection-in-a-variation-algebra-and-an-obstruction-to-holomorphic-weights-on-finite-paths). We only needed the differential of the compact group action, with no assertion of invariance of the domain under general complex matrices.

**Failure of full selection.** Now use $X=\bigsqcup_{n\ge3}\Omega_n^*$ in the open coordinates just described and $B=H^\infty(X)$. The ideal generated by $g_1,g_2$ is proper since otherwise its inverse on the union would supply the common bound just excluded. The maximal ideal theorem gives a character $\chi$ killing both entries. This row is uniformly bounded and has a positive gap. Scaling $g$ by $1/2$ gives the normalized bounds $1/4\le|g/2|\le1$ on these domains.

Use $a_i=d_i$ and $f=1$, so [(24.2.51)](#equation-selection-in-a-variation-algebra-and-the-the-indexed-algebra) holds with $M=4$, and $\beta=1$. On the full edge copies use $R_0=R_n=0$ as additional columns. If a character $\psi\in M(E)$ keeps just the two zero values of $g_1,g_2$, then

<a id="equation-selection-in-a-variation-algebra-and-the-a-general-domain-example-with-no-2"></a>

$$
\begin{aligned}
       \psi((A_{i-1})_i)\big(1-\psi((A_{i-1})_i)\big)&=0,\\
       \psi((A_i)_i)\big(1-\psi((A_i)_i)\big)&=0 .
 \end{aligned}
\tag{24.2.60}
$$

 Indeed $gR_{i-1}=P_{i-1},\ gR_i=P_i$ and both column families are uniformly bounded on these copies. The two values in [(24.2.60)](#equation-selection-in-a-variation-algebra-and-the-a-general-domain-example-with-no-2) belong to $\{0,1\}$ and must coincide, since $\|(d_i)_i\|_\infty\le1/2$. Thus no segment at any such character has a value of modulus $>1/2$ different from one. In particular [(24.2.10)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma-2) fails even when the only required base values are the two zeros. Characters retaining those zeros do exist, for example by restricting functions to the first edge on every copy and applying $\chi$.

In contrast [(24.2.54)](#equation-selection-in-a-variation-algebra-and-the-selection-without-a-fixed-tree) holds above this very $\chi$. Its character cannot be matched on the two endpoints and the two base functions by any character of $E$. The obstruction is also visible in [(24.2.60)](#equation-selection-in-a-variation-algebra-and-the-a-general-domain-example-with-no-2). Both $P$ families belong to $E_r$ by the endpoint formulas, and at least one has nonzero value at the selecting character by the segment condition and the increment bound. Yet both are in the ideal generated by the two diagonal functions in $E$. The columns in [(24.2.59)](#equation-selection-in-a-variation-algebra-and-the-a-general-domain-example-with-no) have only a supremum norm bound.

<a id="part-selection-in-a-variation-algebra-and-the-lifting-obstruction-and-unrestricted-division"></a>

#### (ix) The lifting obstruction and unrestricted division

The example rules out deducing the finite matching in [Proposition 24.2.7(iii)](#part-selection-in-a-variation-algebra-and-what-suffices-for-the-row-argument) solely from pointwise variation, holomorphicity on arbitrary domains and the supremum norm facts in [Proposition 24.2.7(i)](#part-selection-in-a-variation-algebra-and-the-indexed-algebra). The dimensions grow, the domains are restricted, and we have not supplied the uniformly rigid masks [(24.2.55)](#equation-selection-in-a-variation-algebra-and-the-what-suffices-for-the-row-argument) for them. In particular the example does not settle selection on full bidisks or matching under [(24.2.55)](#equation-selection-in-a-variation-algebra-and-the-what-suffices-for-the-row-argument).

For the frequency windows of [Proposition 24.2.2(vi)](#part-selecting-a-frequency-prefix-by-a-examples-and-checks) one concrete remaining test is to find, on full indexed copies, a character retaining the current row and earlier removed prefix values with all their selected masks nonzero, where one new endpoint has modulus $>|\beta|/2$ and $z^{n_i}$ has nonzero value. The powers then freeze this endpoint through [(24.2.55)](#equation-selection-in-a-variation-algebra-and-the-what-suffices-for-the-row-argument). A method using the variation algebra would need extra information about the bidisk or the frequency windows at precisely this step. The pointwise summation in [Proposition 24.2.7(ii)](#part-selection-in-a-variation-algebra-and-selection-without-a-fixed-tree) and the obstruction in [Proposition 24.2.7(viii)](#part-selection-in-a-variation-algebra-and-a-general-domain-example-with-no-full-selection) leave the unrestricted division estimate and the strict endpoint unresolved.

<a id="section-alternating-trees-partitions-and-common-costs"></a>

## 24.3. Alternating trees, partitions and common costs

Alternating observations can produce different decompositions of the same increment. Absolute interval costs are compared with signed Young sums. A local jump count then characterizes the existence of a common disk partition in the indicated prefix problem.

<a id="proposition-ordered-conditional-samples-on-alternating-trees"></a>

### Proposition 24.3.1. Ordered conditional samples on alternating trees (conditional)

Assume $S_z(m,\delta)\le1$ and the common two-axis tests of [Lemma 25.2.5](stopped-histories-and-physical-laws.md#lemma-two-stopped-coordinates), as required under failure. Rows have the original gap on the closed bidisk. Both marginals of the strictly positive polynomial test laws $\mu$ are Haar. In each direction we have [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). In particular, with one error row $E$ of second norm $o(1)$ we have $\int(F-E)G\,d\mu=0$ for every algebra column. We use the stronger conditional estimates in [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) to invoke [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber) in both directions.

<a id="part-ordered-conditional-samples-on-alternating-trees-orders-and-conclusions"></a>

#### (i) Orders and conclusions

On a **fixed finite bipartite tree** use one circle variable $\xi_v$ per vertex, of type $z$ or $w$. Draw one with Haar law, then draw neighbors outwards by the corresponding conditional distributions of $\mu$, independently given their predecessors. Denote the joint law by $\Pi$. Relative to product Haar its density is the product of the edge densities, so it is independent of the initial vertex and has edge marginals $\mu$. Write $L_{v,e}$ for the label of the sample across edge $e$ at vertex $v$, i.e. $U$ for $v$ of type $z$ and $V$ for type $w$. The labels at a vertex are independent uniforms conditional on its variable. No independence across vertices is needed.

Root the tree at an **edge** $e_0$. At each vertex $v$ the edge toward the root is its parent edge $p(v)$, equal to $e_0$ at either endpoint. All remaining incident edges are child edges. Let $\mathcal O$ be the event that the parent edge is latest at each vertex, i.e. its label there strictly exceeds every child label there. Write $F_0$ for the row evaluated at the root edge. Then

<a id="equation-ordered-conditional-samples-on-alternating-trees-orders-and-conclusions"></a>

$$
\sup_{\|G\|_{L^2(\Pi)}\le1}
           \left|\int_{\mathcal O} F_0G\,d\Pi\right|=o(1) .
\tag{24.3.1}
$$

 Columns are analytic in **all** variables in the algebra or its second norm closure. One may insert any fixed continuous function of all labels or any fixed step function on finitely many label boxes. In particular the product density on a path may alternate between the two disintegrations an arbitrary fixed number of times.

Alternatively root at a **vertex** $o$, dropping the order condition there and keeping the parent rule elsewhere. Write $\mathcal O_o$ for this event and $M_o=\max_{e\ni o} L_{o,e}$, zero if no children. If $o$ has type $z$ and $a$ is any moving algebra contraction of **all** the tree variables, the realization $U^0$ in [(25.2.8)](stopped-histories-and-physical-laws.md#equation-the-range-on-every-stopped-slice) satisfies

<a id="equation-ordered-conditional-samples-on-alternating-trees-orders-and-conclusions-2"></a>

$$
\int_{\mathcal O_o}
          (\Re U^0(\xi_o,a)-M_o)_+\,d\Pi=o(1).
\tag{24.3.2}
$$

 Use the symmetric formula with $V^0(a,\xi_o)$ for type $w$. This gives a comparison for substitutions of unbounded degree. The branch order below $o$ matters in the proof.

<a id="part-ordered-conditional-samples-on-alternating-trees-one-stop-per-vertex"></a>

#### (ii) One stop per vertex

At a vertex with children impose a fixed rational cut $0<t_v<1$, requiring all child labels there at most $t_v$, and the parent label greater than $t_v$ when a parent is present. At a vertex without children omit the cut, except that a vertex root can always have a cut. Denote the resulting event by $C$. Independently given all the variables, draw at each cut the appropriate Brownian hit $b_v$ of level $t_v$ conditional on exit $\xi_v$. The joint law is

$$
d\Lambda=d\Pi\prod_v P_{b_v}(\xi_v)\,d\beta_{t_v}(b_v)
$$

 with the product over cuts and the disk model appropriate to the type. Each kernel has mass one by [(25.1.19)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-2). For a vertex root with cut put $D_o=(\xi_o-b_o)/(1-\bar b_o\xi_o)$. For measurable algebra tests depending on **all the hits**, of joint second norm at most one, we claim

<a id="equation-ordered-conditional-samples-on-alternating-trees-one-stop-per-vertex"></a>

$$
\begin{array}{ll}
    \displaystyle\int_C F_0 G\,d\Lambda=o(1) &\text{for an edge root},\\[2mm]
    \displaystyle\int_C D_o G\,d\Lambda=o(1) &\text{for a vertex root with cut}.
 \end{array}
\tag{24.3.3}
$$

 The second formula uses scalar tests. No uniform pointwise bound on a conditional budget is imposed.

For each cut use its wandering function $W_{b_v}$ (called $V_b$ in [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber)) and its filter $Q_{b_v}$. On the parent edge replace the late indicator by $1-Q_{b_v}$. On each child edge replace the early indicator by $\bar W_{b_v}$, evaluated in the model based at $v$. Each individual replacement on the physical edge and its one hit has second norm error $o(1)$ by [(25.1.18)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by), [(25.1.21)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) and the comparison in [Proposition 25.1.3(v)](stopped-histories-and-physical-laws.md#part-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-same-label). The late factors are bounded by three. Each early factor has squared integral $t_v$ over its child variable with its physical conditional law for fixed hit and almost every parent variable. All choices can be made jointly measurable as there.

The **whole product** replacement has second norm error $o(1)$. Work from the leaves toward the root, processing all replacements at a given vertex before going to its parent. For an edge root process its two endpoints last in either order. In a telescoping error term, discard all bounded factors at a fixed cost and keep the one difference and the already inserted early factors. All inserted early factors point from a vertex to one of its children. None has the edge of the difference, and none points from a strict ancestor into the subtree being processed. In particular on the root edge itself neither endpoint ever inserts an early factor. Integrate squared factors from the outer leaves inwards. After integrating its descendants one may remove a child hit by its mass-one identity, then integrate the child variable using the conditional squared integral at most one. This leaves just the single-edge error after integrating unrelated variables. For a difference on a child edge remove its descendants first, retaining that child variable. This proves the assertion without a fourth moment of any wandering function. The same integration gives an absolute bound depending only on the tree for the second norm of the replacement product $J$.

For fixed hits eliminate all vertices except the root edge or vertex from the outside in. For a polynomial test the conditional integration of a child variable against the conjugate wandering function on its incoming edge gives an analytic coefficient at the parent, since

<a id="equation-ordered-conditional-samples-on-alternating-trees-one-stop-per-vertex-2"></a>

$$
\int u^l\overline{W_b(\xi,u)}\,d\mu_\xi(u)
                        =X(b)^*A_{u^l}(\xi)X(\xi),\quad l\ge0 .
\tag{24.3.4}
$$

 Here and below the coordinates in the notation are exchanged when needed. At the child itself the factor $P_c(\xi_{\rm child})(1-Q_c)$ from its own cut extends analytically in both edge variables by cancellation of the pole at $c$, as in [(25.1.26)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2). It is an algebra function for the fixed hit. If the child has no cut this factor is one. Thus it may be included **before** taking [(24.3.4)](#equation-ordered-conditional-samples-on-alternating-trees-one-stop-per-vertex-2). One justification using only second norms is to work throughout in the analytic closure for the reduced tree. Multiplication by a fixed canceled factor is bounded there. The map in [(24.3.4)](#equation-ordered-conditional-samples-on-alternating-trees-one-stop-per-vertex-2) is contractive between the full and reduced second norms by conditional Cauchy–Schwarz, and the bounded analytic coefficients of the remaining parent variable are approximable there by polynomials because its marginal is Haar. Fixed hits have bounded positive Poisson densities, with bounds allowed to depend on the test and the hit. This proves elimination by density.

For an edge root both remaining Poisson factors, if present, cancel against their own late factors. The result pairs to zero against $F-E$ by [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). In the original joint integral the $E$ term costs at most $\|G\|_2\|EJ\|_2=o(1)$, since conditional on the root edge the squared product has bounded integral by the same leaf estimate. For a vertex root the remaining factor $P_{b_o}D_o$ annihilates analytic functions on the circle by Poisson evaluation. These calculations prove [(24.3.3)](#equation-ordered-conditional-samples-on-alternating-trees-one-stop-per-vertex) after averaging. All products with the original test are integrable by the second norm estimates.

To insert the deterministic label factors stated after [(24.3.1)](#equation-ordered-conditional-samples-on-alternating-trees-orders-and-conclusions), first approximate continuous functions by polynomials and use the simultaneous bounded analytic realizations [(25.1.25)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the) on each physical edge, whose marginal is unchanged in $\Lambda$. For a box use continuous approximants in second mean, since every individual label has exactly uniform distribution. The errors on the original indicator integrals are bounded by Cauchy–Schwarz. Consequently finite unions and intersections of admissible cuts can be handled by subdividing into disjoint boxes, retaining one set of cuts for each piece and using the extra indicators as multipliers. A grid of mesh $1/k$ misses at most $O_{\rm tree}(1/k)$ of the ordered event by conditional independence at each vertex. First pass to the test limit for fixed $k$, then increase $k$. This proves [(24.3.1)](#equation-ordered-conditional-samples-on-alternating-trees-orders-and-conclusions). For the vertex version the same procedure keeps a prescribed root cut $t$, its hit and the original dependence of $G$ on this hit, while exhausting all other order conditions.

<a id="part-ordered-conditional-samples-on-alternating-trees-substitution-and-comparison"></a>

#### (iii) Substitution and comparison

Take a bounded algebra function $g$ of all variables, with $\|\Im g\|_\infty=o(1)$, and write $g_b$ for substitution of $b=b_o$ only into the root variable. By the vertex version with cut $t$,

<a id="equation-ordered-conditional-samples-on-alternating-trees-substitution-and-comparison"></a>

$$
\int_{\mathcal O_o\cap\{M_o\le t\}} |g-g_b|^2\,d\Lambda=o(1).
\tag{24.3.5}
$$

 Indeed use $G=(g-g_b)^2/D_o$, an algebra function for each hit by division, uniformly bounded on the torus, and $|u|^2=\Re u^2+2(\Im u)^2$. Only the root hit law need be retained here. Taking $g=U^0(\xi_o,a)$, [(25.2.8)](stopped-histories-and-physical-laws.md#equation-the-range-on-every-stopped-slice) bounds $\Re g_b$ by $t$ up to an error tending to zero in first mean, since the hit marginal is $\beta_t$ and the bound holds on the whole second disk. Use fixed upper grid endpoints for $M_o$, the global upper bound $1+o(1)$ on the last bin, and refine the grid after the limit. This proves [(24.3.2)](#equation-ordered-conditional-samples-on-alternating-trees-orders-and-conclusions-2), including $M_o=0$.

Now return to the edge root $(z,w)$, here denoting its actual variables. Remove the root edge and take any algebra contraction $a$ of the variables in the component of $z$, including $z$ itself. On $\mathcal O$, put $d=|w-a|$, $h(x)=\min(x,1/x)$ for $x>0$, $h(0)=0$. For dyadic $n\ge1$ take the arrays of [(39.2.19)](localization-and-domination.md#equation-analytic-substitution-and-distance-ordering-on-singular-direct-construction-at-the-reciprocal-distance) for this original parent, with delay $K n$, fixed $K\ge8$, and the slack tending to zero sufficiently slowly relative to the error in [(24.3.1)](#equation-ordered-conditional-samples-on-alternating-trees-orders-and-conclusions). Then

<a id="equation-ordered-conditional-samples-on-alternating-trees-substitution-and-comparison-2"></a>

$$
\Pi(\mathcal O\cap\{d=0\})+
         \int_{\mathcal O}\sum_n h(nd)|1-q_n(z,w)|\,d\Pi=o(1).
\tag{24.3.6}
$$

 This includes the star comparison in [(25.1.32)](stopped-histories-and-physical-laws.md#equation-distance-from-analytic-kernels-and-from-earlier-the-sample-of-largest-label), with a slow choice adapted to the tree. There is a symmetric statement for the other component. No extra parent row or moment assumption on the substituted law is needed.

Here are the details of the application of [Proposition 39.2.3](localization-and-domination.md#proposition-analytic-substitution-and-distance-ordering-on-singular-laws). Its [(39.2.6)](localization-and-domination.md#equation-localization-at-the-distance-to-a-graph) follows on the restricted measure from [(24.3.1)](#equation-ordered-conditional-samples-on-alternating-trees-orders-and-conclusions). The proofs of [(39.2.20)](localization-and-domination.md#equation-analytic-substitution-and-distance-ordering-on-singular-direct-construction-at-the-reciprocal-distance-2), [(39.2.21)](localization-and-domination.md#equation-analytic-substitution-and-distance-ordering-on-singular-direct-construction-at-the-reciprocal-distance-3) and [(39.2.16)](localization-and-domination.md#equation-analytic-substitution-and-distance-ordering-on-singular-statement-2) use just the fixed $(z,w)$ arrays and uniform-norm analytic columns after adjoining extra variables. In particular they work directly on this subprobability. For [(39.2.20)](localization-and-domination.md#equation-analytic-substitution-and-distance-ordering-on-singular-direct-construction-at-the-reciprocal-distance-2) the positive masks $\theta_{n/B}(a/w)$ from [(39.2.10)](localization-and-domination.md#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation) multiply $q_n(1-q_l)$ or $q_l(1-q_n)$, $l=n,2n$. The negative powers and the delayed lift of the complementary factor consume at most $4n$ powers and the masks have uniformly summable moduli. The same positivity, adjacent-scale comparison and two dyadic tails as there give an indicator $P$, zero at $d=0$, with

$$
\int_{\mathcal O}\sum_n h(nd)|q_n-P|\,d\Pi=o(1).
$$

 The sum $\sum_n\theta_n(a/w)q_n$ approximates $P$ in first mean on the event by [(39.2.21)](localization-and-domination.md#equation-analytic-substitution-and-distance-ordering-on-singular-direct-construction-at-the-reciprocal-distance-3), with bounded analytic finite truncations. By [(9.6.21)](curves-graphs-and-singular-inner-functions.md#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay) the difference $U^0(z,w)-U^0(z,a)$ splits to arbitrary uniform precision into $D_n$ divisible by $w^{r_n}$, $r_1=0,\ r_n=n$ otherwise, and $|D_n|\le C h(nd)$ (the first bound also works for $1<d\le2$ by increasing $C$). The auxiliary variables enter by substitution only. Inserting $q_n$ in this sum changes its pairing against $1-P$ on $\mathcal O$ by $o(1)$. Indeed replace $P$ by a bounded truncation on the bounded difference, then use [(24.3.1)](#equation-ordered-conditional-samples-on-alternating-trees-orders-and-conclusions) with the column $\sum J_n D_n/w^{r_n}$ times the complementary truncation, of norm at most $C'\sup_n\|J_n\|_\infty$. The inserted sum pairs to $o(1)$ by the indicator estimate. Thus

$$
\int_{\mathcal O}(1-P)\Re(U^0(z,w)-U^0(z,a))\,d\Pi=o(1).
$$

 By [(24.3.2)](#equation-ordered-conditional-samples-on-alternating-trees-orders-and-conclusions-2) on the $z$-component and the unchanged component marginal, the difference in this integral is at least $U(z,w)-M_z$ up to an error with vanishing first mean on $\mathcal O$. Here $M_z$ is the maximum child label at the root endpoint $z$. For fixed $\eta>0$, the mass on $\mathcal O$ with this positive gap below $\eta$ is at most $\eta$ by conditional uniformity given $z$ and the child samples there, discarding the other restrictions. Hence $\int_{\mathcal O}(1-P)\,d\Pi=o(1)$. This gives [(24.3.6)](#equation-ordered-conditional-samples-on-alternating-trees-substitution-and-comparison-2).

As in [(25.1.33)](stopped-histories-and-physical-laws.md#equation-distance-from-analytic-kernels-and-from-earlier-a-joint-quadratic-budget), for any fixed nonnegative integer $M$,

<a id="equation-ordered-conditional-samples-on-alternating-trees-substitution-and-comparison-3"></a>

$$
\sup_{(H_n)}\sum_n
          \left|\int_{\mathcal O} F_0 H_n\,d\Pi\right|=o(1),
 \qquad w^{Mn}H_n\in A_{\rm tree}^m,\quad
                 \int\sum_n |H_n|^2/h(nd)\,d\Pi\le1 .
\tag{24.3.7}
$$

 Use finite lists and zero numerator at zero weight. Insert the $q_n$ for $K\ge\max(8,M)$ and apply Cauchy–Schwarz with [(24.3.6)](#equation-ordered-conditional-samples-on-alternating-trees-substitution-and-comparison-2). The inserted sum with arbitrary phases is analytic with bounded second norm by $\sum h(nd)\le C$. Apply [(24.3.1)](#equation-ordered-conditional-samples-on-alternating-trees-orders-and-conclusions).

<a id="part-ordered-conditional-samples-on-alternating-trees-limits-of-the-conclusion"></a>

#### (iv) Limits of the conclusion

Every depth and branching count here is fixed before the test limit. At a star the order has probability the reciprocal of the number of edges. For a general tree the order can depend on the joint label law, so no product formula for the mass was used. The contraction in [(24.3.6)](#equation-ordered-conditional-samples-on-alternating-trees-substitution-and-comparison-2) does not see the opposite component. A cycle would have no leaf at which to use [(24.3.4)](#equation-ordered-conditional-samples-on-alternating-trees-one-stop-per-vertex-2). The result does not establish strictness. One possibility is to use the vertex comparison on paths to constrain the two labels of a cross pair, accounting for which incident edge is later at each internal vertex.

<a id="proposition-absolute-interval-costs-for-young-summation"></a>

### Proposition 24.3.2. Absolute interval costs for Young summation

The signed functional in [(24.2.53)](#equation-selection-in-a-variation-algebra-and-the-the-indexed-algebra-3) has a uniform bound in the Young range. We compute the optimal cost of representing that sum by holomorphic coefficients times interval changes, with absolute values taken before summation. The cost grows even if every interval is available and the coefficients can use both paths. This concerns universal formulas on finite-dimensional path balls. The lifting question on the bidisk remains open.

<a id="part-absolute-interval-costs-for-young-summation-the-estimate"></a>

#### (i) The estimate

Take $1<p<2,\ 1<q<\infty$. Write $d=(d_i)_{1\le i\le n}$ for increments, $A_j=\sum_{i=1}^j d_i$, and $h=(h_i)_{0\le i\le n}$ for values with $h_0=0$. Use $A_0=0$ and

$$
[h]_q=\max_{\mathcal I}\left(\sum_{[l,r]\in\mathcal I}
                         |h_r-h_l|^q\right)^{1/q},\qquad
 V_p(d)=[A]_p
$$

 over edge-disjoint nondegenerate intervals of integer vertices in $[0,n]$. These are norms on the two input spaces. Write $e=[l,r]$, $\partial e=\{l,r\}$ and $\Delta_e h=h_r-h_l$. The sums over $e$ below allow all $0\le l<r\le n$.

On the product of the complex open balls $V_p(d)<1,\ [h]_q<1$ ask for holomorphic functions $c_e(d,h)$ satisfying

<a id="equation-absolute-interval-costs-for-young-summation-the-estimate"></a>

$$
\sum_i d_i h_i=\sum_e c_e(d,h)\Delta_e h,\qquad
     \sum_e |c_e(d,h)\Delta_e h|\le C .
\tag{24.3.8}
$$

 Let $C_n(p,q)$ be the infimum of such constants. This is finite, for instance by using intervals $[0,i]$ with coefficients $d_i$. The signed left side of [(24.3.8)](#equation-absolute-interval-costs-for-young-summation-the-estimate) is bounded independently of $n$ for $1/p+1/q>1$, by the deletion proof of [(24.2.53)](#equation-selection-in-a-variation-algebra-and-the-the-indexed-algebra-3) with $H_i=h_i$. Including a value at zero normalizes the integrand. Subtracting a general initial value leaves one extra product, the value times $A_n$.

**Assertion.** For the range $p\le q<p/(p-1)$ used in [Proposition 24.2.7](#proposition-selection-in-a-variation-algebra-and-the-lifting-obstruction), as $n\to\infty$,

<a id="equation-absolute-interval-costs-for-young-summation-the-estimate-2"></a>

$$
C_n(p,q)\asymp_{p,q}
 \begin{cases}
    (\log n)^{1-1/q}, & q=p,\\[2mm]
    (\log n/\log\log n)^{1-1/q}, & p<q<p/(p-1).
 \end{cases}
\tag{24.3.9}
$$

 The lower bound in the second line holds for every $q>p$, and the first lower bound holds also for $1<q<p$ with the displayed exponent $1-1/q$. No sharpness assertion is made outside the stated Young range with $p\le q$. All logarithms are natural unless a base is specified.

The diagonal case has the growth found for predetermined binary subdivisions in [(24.2.26)](#equation-variation-and-binary-trees-on-dyadic-frequency-quantifiers-2). The present inputs vary independently. For $q>p$, the upper bound uses increasing numbers of children per split. The proof of the lower bound uses a common cut for tests at many scales.

<a id="part-absolute-interval-costs-for-young-summation-linearization-and-a-cut-estimate"></a>

#### (ii) Linearization and a cut estimate

Extract the coefficient of $st$ after substituting $(sd,th)$ in [(24.3.8)](#equation-absolute-interval-costs-for-young-summation-the-estimate). For inputs in the open balls one can integrate on $|s|=|t|=1$. Taking absolute values after integration and using [(24.3.8)](#equation-absolute-interval-costs-for-young-summation-the-estimate) inside the integral gives

<a id="equation-absolute-interval-costs-for-young-summation-linearization-and-a-cut-estimate"></a>

$$
\sum_i d_i h_i=\sum_e b_e(d)\Delta_e h,\qquad
  \sum_e|b_e(d)\Delta_e h|\le C V_p(d)[h]_q,\qquad
  b_e(d)=\sum_{i=1}^n b_{e,i}d_i .
\tag{24.3.10}
$$

 Indeed the coefficients are the first derivatives in $d$ at $(0,0)$, since the interval change already contributes a factor of $t$. The bound with the product of norms follows by homogeneity and passage to the radii of the open balls. The zero input cases are immediate. Conversely [(24.3.10)](#equation-absolute-interval-costs-for-young-summation-linearization-and-a-cut-estimate) suffices for [(24.3.8)](#equation-absolute-interval-costs-for-young-summation-the-estimate). Thus the optimization may use linear coefficients independent of $h$.

At a cut $1\le j\le n$ use $h_v=\mathbf1_{\{v\ge j\}}$, of variation one. Then

<a id="equation-absolute-interval-costs-for-young-summation-linearization-and-a-cut-estimate-2"></a>

$$
\sum_{e=[l,r]:\,l<j\le r}|b_e(d)|\le C V_p(d).
\tag{24.3.11}
$$

 For any set $I$ of $m$ distinct increment indices we have

<a id="equation-absolute-interval-costs-for-young-summation-linearization-and-a-cut-estimate-3"></a>

$$
\sum_{e=[l,r]:\,l<j\le r}\max_{i\in I}|b_{e,i}|
                         \le C D_p m^{1/p},
       \qquad D_p=\frac{2}{1-2^{1/2-1/p}},
\tag{24.3.12}
$$

 interpreting an empty maximum as zero.

To prove [(24.3.12)](#equation-absolute-interval-costs-for-young-summation-linearization-and-a-cut-estimate-3) put independent equiprobable signs at the indices in $I$, and zeros elsewhere. Conditioning on all signs except one and using the triangle inequality gives $\mathbb E|b_e(d)|\ge |b_{e,i}|$ for each $i\in I$. We check $\mathbb E V_p(d)\le D_p m^{1/p}$. Compress the zero increments and then pad by zeros to a power of two $N<2m$ for $m\ge1$. These operations preserve variation since repeated vertices can be inserted or deleted. For any disjoint test family decompose each consecutive set of increments into maximal dyadic subblocks. There are at most two blocks of each length in one interval, since a maximal block has its sibling outside or only partly inside the interval. By Minkowski over the lengths, the variation is at most

$$
2^{1-1/p}\sum_{k=0}^{\log_2 N}
       \left(\sum_{B\ {\rm dyadic},\ |B|=2^k}
                          \left|\sum_{i\in B} d_i\right|^p\right)^{1/p}.
$$

 At each length the blocks used are disjoint and the bound on the right is independent of the family. Each block sum has second moment at most $2^k$. Taking expectations by Jensen gives at most $2^{1-1/p}N^{1/p}\sum_{k\ge0}2^{k(1/2-1/p)}$. This proves the stated bound, and averaging [(24.3.11)](#equation-absolute-interval-costs-for-young-summation-linearization-and-a-cut-estimate-2) proves [(24.3.12)](#equation-absolute-interval-costs-for-young-summation-linearization-and-a-cut-estimate-3).

<a id="part-absolute-interval-costs-for-young-summation-nested-intervals-and-the-lower-bound"></a>

#### (iii) Nested intervals and the lower bound

Fix an integer $B\ge16$ divisible by 16 and $k\ge1$ with $B^{k-1}\le n/8$. Put $R_s=B^s$ for $0\le s<k$, and $J=\{i:n/4\le i\le 3n/4\}$ among the increment indices. We use $|J|\ge n/3$ for $n\ge8$. For $i\in J$ and each interval $e$, let $m_{e,i}$ count the radii $R_s$ such that exactly one endpoint of $e$ has distance at most $R_s$ from $i$.

For the unit increment $d=\mathbf e_i$, use the identity in [(24.3.10)](#equation-absolute-interval-costs-for-young-summation-linearization-and-a-cut-estimate) with $h_v=\mathbf1_{\{|v-i|\le R_s\}}$. Here $h_0=0$ and $h_i=1$. Taking absolute values and adding over $s$ gives

<a id="equation-absolute-interval-costs-for-young-summation-nested-intervals-and-the-lower-bound"></a>

$$
k\le\sum_e m_{e,i}|b_{e,i}| .
\tag{24.3.13}
$$

**The cost of counting each separating interval once.** Give independent equiprobable signs to the $k$ regions of vertices

$$
|v-i|\le R_0,\qquad R_{s-1}<|v-i|\le R_s\quad(1\le s<k)
$$

 and use zero outside. This $h$ has at most $2k$ changes between consecutive vertices, each interval change has modulus at most two, and thus $[h]_q\le2(2k)^{1/q}$. If $m_{e,i}\ge1$, the endpoint values either come from different signs or consist of a sign and zero. In either case $\mathbb E|\Delta_e h|=1$. Averaging [(24.3.10)](#equation-absolute-interval-costs-for-young-summation-linearization-and-a-cut-estimate) at $d=\mathbf e_i$ gives

<a id="equation-absolute-interval-costs-for-young-summation-nested-intervals-and-the-lower-bound-2"></a>

$$
\sum_{e:\,m_{e,i}\ge1}|b_{e,i}|
                                      \le2C(2k)^{1/q}.
\tag{24.3.14}
$$

**The excess from repeated counts.** We prove

<a id="equation-absolute-interval-costs-for-young-summation-nested-intervals-and-the-lower-bound-3"></a>

$$
\frac1{|J|}\sum_{i\in J}\sum_e(m_{e,i}-1)_+ |b_{e,i}|
                 \le96 C D_p\, B^{1/p-1} k^{1/p}.
\tag{24.3.15}
$$

 For each $i,e$ the separating radii are consecutive. Thus the excess counts the choices of $0\le s<k-1$ for which one endpoint $u$ is within $R_s$ of $i$ and the other endpoint $v$ has $|v-i|>B R_s$. The near endpoint $u$ is unique for each such choice.

Fix **one** cut $j\in\{1,\ldots,n\}$. For every $0\le s<k-1$ and each orientation $\sigma\in\{-1,1\}$ consider centers $i\in J$ such that

$$
B R_s/4\le \sigma(j-i)< B R_s/2 .
$$

 Keep the centers of one uniformly random residue class modulo $4R_s$ for each choice of $s,\sigma$. Let $I_j$ be the union of all kept centers. The ranges of distances are disjoint over the scales. Each range on one side contains at most $B/16$ kept centers because its length is $B R_s/4$ and $16$ divides $B$. Thus $|I_j|\le Bk$.

In this test count an excess occurrence $(i,e,s)$ if $i$ was kept at $s$ with $\sigma$ the sign of $v-i$. Then $j$ lies strictly between $u$ and $v$, so $e$ crosses the cut $j$ in [(24.3.12)](#equation-absolute-interval-costs-for-young-summation-linearization-and-a-cut-estimate-3). For each fixed $e$, **at most two occurrences** are counted. Indeed for a given near endpoint $u$,

$$
(B/4-1)R_s\le |j-u|\le (B/2+1)R_s .
$$

 These ranges are disjoint over the scales because $B\ge16$. The orientation is the sign of $j-u$. The centers kept for this scale and orientation have spacing at least $4R_s$, and at most one is within $R_s$ of $u$. This gives the assertion by using both endpoints of $e$.

Consequently the sum of $|b_{e,i}|$ over occurrences counted at $j$ is at most $2 C D_p(Bk)^{1/p}$ by [(24.3.12)](#equation-absolute-interval-costs-for-young-summation-linearization-and-a-cut-estimate-3). Conversely fix any excess occurrence. In the direction from $i$ toward $v$ there are exactly $B R_s/4$ integer cuts with the prescribed distances, all in $\{1,\ldots,n\}$ because they lie strictly between the endpoints. At each the probability of keeping $i$ is $1/(4R_s)$. Its expected multiplicity in the sum over all cuts is therefore $B/16$. Taking expectations and adding over $j$ proves

$$
\frac B{16}\sum_{i\in J}\sum_e(m_{e,i}-1)_+ |b_{e,i}|
                                      \le 2n C D_p(Bk)^{1/p}.
$$

 This proves [(24.3.15)](#equation-absolute-interval-costs-for-young-summation-nested-intervals-and-the-lower-bound-3). All sums and expectations are finite.

Average [(24.3.13)](#equation-absolute-interval-costs-for-young-summation-nested-intervals-and-the-lower-bound) over $J$ and use [(24.3.14)](#equation-absolute-interval-costs-for-young-summation-nested-intervals-and-the-lower-bound-2)–[(24.3.15)](#equation-absolute-interval-costs-for-young-summation-nested-intervals-and-the-lower-bound-3) to get

<a id="equation-absolute-interval-costs-for-young-summation-nested-intervals-and-the-lower-bound-4"></a>

$$
k\le C\left(2(2k)^{1/q}
                        +96 D_p B^{1/p-1} k^{1/p}\right).
\tag{24.3.16}
$$

 If $q\le p$, take $B=16$ and $k=1+\lfloor\log_B(n/8)\rfloor$. The right side is at most a constant times $C k^{1/q}$, proving the first lower bound. If $q>p$, set

$$
\tau=\frac{1/p-1/q}{1-1/p}>0,\qquad
       B=16\lceil(\log n)^\tau\rceil,\qquad
       k=1+\lfloor\log_B(n/8)\rfloor .
$$

 For large $n$, $k\asymp_{p,q}\log n/\log\log n$ and $B^{1-1/p}\ge k^{1/p-1/q}$, since $k\le\log n$. This proves the second lower bound. Only [(24.3.10)](#equation-absolute-interval-costs-for-young-summation-linearization-and-a-cut-estimate) was needed for this argument.

<a id="part-absolute-interval-costs-for-young-summation-matching-upper-bound-when"></a>

#### (iv) Matching upper bound when $p\le q<p/(p-1)$

Put $\alpha=1/p+1/q\in(1,2)$. Use an ordered subdivision with at most $B\ge2$ children at every split and depth $D=\lceil\log_B n\rceil$ for $n\ge2$. Such a tree is obtained by padding to $B^D$ leaves, then deleting the padding and suppressing unary nodes. At an interval $I=[l,r]$ write $d(I)=A_r-A_l$ and $r(I)=r$. At its children $I_a$,

<a id="equation-absolute-interval-costs-for-young-summation-matching-upper-bound-when"></a>

$$
\sum_a d(I_a) h_{r(I_a)}-d(I)h_r
                    =\sum_a d(I_a)(h_{r(I_a)}-h_r).
\tag{24.3.17}
$$

 Summing this formula gives [(24.3.10)](#equation-absolute-interval-costs-for-young-summation-linearization-and-a-cut-estimate) with the initial term $d([0,n])h_n$, an interval change since $h_0=0$, and the right sides of [(24.3.17)](#equation-absolute-interval-costs-for-young-summation-matching-upper-bound-when). A zero length interval is omitted. When several terms use the same interval in $h$, add their coefficients. These are linear in $d$. We bound the absolute sum before combining.

Normalize $V_p(d)=[h]_q=1$, the other cases following by scaling or vanishing. At each node $I$ let

$$
t=[A|_I]_p^p+[h|_I]_q^q,\qquad
    t_a=[A|_{I_a}]_p^p+[h|_{I_a}]_q^q,\qquad
    u=t-\max_a t_a.
$$

 The sum of the $t_a$ is at most $t$ by disjointness. Choose a maximizing child $I_*$ only to estimate [(24.3.17)](#equation-absolute-interval-costs-for-young-summation-matching-upper-bound-when). Its term is at most $t^{1/p}u^{1/q}$. Indeed the $q$-th power of the $h$ change from its right endpoint to $r$ can be added to the two variation costs of that child and the total is at most $t$. The other terms together cost at most $B^{1-1/p}u^{1/p}t^{1/q}$ by Hölder on their $d$ changes. This choice affects no coefficient in the formula.

For $\Psi=t^\alpha-\sum_a t_a^\alpha$ and $t>0$,

$$
\Psi\ge t^\alpha\big(1-(1-u/t)^{\alpha-1}\big)
                            \ge(\alpha-1)u\,t^{\alpha-1}
$$

 by the largest child bound and concavity. At $t=0$ all terms vanish. For either $v=p$ or $v=q$, this gives

$$
u^{1/v}t^{\alpha-1/v}
      \le(\alpha-1)^{-1/v}\Psi^{1/v}
                                      (t^\alpha)^{1-1/v}.
$$

 Over all splits, the sum of $\Psi$ telescopes to at most $2^\alpha$. At any depth the intervals are disjoint, giving $\sum t\le2$, hence $\sum t^\alpha\le2^\alpha$ there. Hölder over the splits now bounds the cost in [(24.3.10)](#equation-absolute-interval-costs-for-young-summation-linearization-and-a-cut-estimate) by

<a id="equation-absolute-interval-costs-for-young-summation-matching-upper-bound-when-2"></a>

$$
1+2^\alpha\left((\alpha-1)^{-1/q}D^{1-1/q}
          +(\alpha-1)^{-1/p}B^{1-1/p}D^{1-1/p}\right).
\tag{24.3.18}
$$

 For $q=p$ choose $B=2$. For $q>p$, take $\tau$ as in [Proposition 24.3.2(iii)](#part-absolute-interval-costs-for-young-summation-nested-intervals-and-the-lower-bound). For large $n$ set $B=\max(2,\lceil(\log n/\log\log n)^\tau\rceil)$. Both $D$ and $B^{1/\tau}$ are comparable to $\log n/\log\log n$, with constants depending on $p,q$. The two exponents balance since $(1+\tau)(1-1/p)=1-1/q$. This proves the upper bounds of [(24.3.9)](#equation-absolute-interval-costs-for-young-summation-the-estimate-2).

<a id="part-absolute-interval-costs-for-young-summation-checks-and-scope"></a>

#### (v) Checks and scope

- As a check on the multiplicity in [(24.3.15)](#equation-absolute-interval-costs-for-young-summation-nested-intervals-and-the-lower-bound-3), take $n=2048, B=16, k=3, i=1024$ and $e=[1024,1300]$. All three radii separate the endpoints. The two excess occurrences give respectively four and 64 allowed cuts, with retention probabilities $1/4$ and $1/64$, so both have expected multiplicity one. Both orientations can indeed occur at one cut. With the same radii, take $j=1024,\ e=[884,1164],\ s=1$. For centers $900,1148$, each near endpoint is at distance 16 and each far endpoint at distance $264>256$. Both cut distances are $124\in[64,128)$, so the two orientations can keep their respective centers simultaneously.

- At $p=1$, the coefficients on $[0,i]$ given by $d_i$ have cost at most one. At $q=1$, the coefficients on $[j-1,j]$ given by $\sum_{i\ge j}d_i$ have cost at most one by summation by parts. These cases explain the positive exponent assumptions in the lower bounds.

- A probability on finitely many formulas chosen independently of the input cannot improve the lower bound for expected absolute cost. Averaging their coefficients gives another holomorphic formula whose absolute cost is at most the expectation. All the intervals in the lower bound were available without a predetermined tree.

- The obstruction applies if one tries to prove the boundedness step of [Proposition 24.2.7(i)](#part-selection-in-a-variation-algebra-and-the-indexed-algebra)–[Proposition 24.2.7(ii)](#part-selection-in-a-variation-algebra-and-selection-without-a-fixed-tree) by a universal formula [(24.3.8)](#equation-absolute-interval-costs-for-young-summation-the-estimate) and then to treat each interval separately. The signed Young bound itself remains valid. The path space here has growing complex dimension. Choosing holomorphic coefficients separately for specific functions on the bidisk is a different question. Also, the divided differences used in the actual telescope have a prescribed dependence on the increments, whereas $h,d$ vary independently in [(24.3.8)](#equation-absolute-interval-costs-for-young-summation-the-estimate).

**First unproved step for the application.** For the $z$-frequency windows of [Proposition 24.2.2(vi)](#part-selecting-a-frequency-prefix-by-a-examples-and-checks), one still needs a full indexed character with the constraints of [Proposition 24.2.7(iii)](#part-selection-in-a-variation-algebra-and-what-suffices-for-the-row-argument), or another way to carry out the prefix selection and freezing. One possibility is to handle only $H_i=H_N(A_{i-1}/\beta,A_i/\beta)$ of [Proposition 24.2.7(ii)](#part-selection-in-a-variation-algebra-and-selection-without-a-fixed-tree). Under failure of [(24.2.10)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma-2) these divided differences tend to zero in the full indexed quotient. One would need to deduce that $\chi(\sum_i a_i H_i)\to0$ there using their special dependence on the prefixes and the bidisk hypotheses. The linear telescope would then give a contradiction for $\beta\ne0$. The proof above supplies neither that implication nor a counterexample on bidisks. No claim about unrestricted division or strictness follows.

<a id="lemma-branching-cost-of-the-jones-correction"></a>

### Lemma 24.3.3. Branching cost of the Jones correction

See [Proposition 24.2.6(i)](#part-disk-division-preserving-the-variation-of-disk-division), [(24.2.44)](#equation-disk-division-preserving-the-variation-of-an-disk-division)–[(24.2.46)](#equation-disk-division-preserving-the-variation-of-an-disk-division-3) and [Proposition 24.2.6(iii)](#part-disk-division-preserving-the-variation-of-different-powers-and-a-sufficient-estimate), [(24.2.50)](#equation-disk-division-preserving-the-variation-of-an-different-powers-and-a-sufficient-estimate-2) and [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [§23.7(xxii)](trees-cuts-and-variation.md#subsection-oscillation-rational-ratios-and-chord-estimates-counting-changes-of-a-fixed-size), [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives)–[(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized).

The disk argument in [Proposition 24.2.6](#proposition-disk-division-preserving-the-variation-of-an-ordered-family) uses a single partition and a single kernel for an ordered list. On a rooted tree there are two separate issues. A common partition for all rows can be too expensive, even for a star. With partitions varying along the tree, excellent estimates along each branch need not give a simultaneous variation estimate for the exterior-square primitive. We prove both obstructions and give two positive results about the inverse selection problem. The general inverse selection problem remains open.

<a id="part-branching-cost-of-the-jones-correction-formulation"></a>

#### (i) Formulation

Consider a finite rooted tree. A choice at a vertex is shared by all paths through it. For a root-to-leaf path $\lambda$ write

$$
V_{p,\lambda}(x)=
 \max_{\mathcal I}\left(\sum_{[u,v]\in\mathcal I}
               |x_v-x_u|^p\right)^{1/p},\qquad
 \|x\|_{p,\lambda}=\max_{v\in\lambda}|x_v|+V_{p,\lambda}(x),
$$

 using edge-disjoint nondegenerate intervals of the path. At a disk point $w$ all entries are evaluated at that same point. Norms on columns and exterior powers are Euclidean in their usual orthonormal bases. Write $dA$ for ordinary area, $dm$ for normalized angular measure, and $\bar\partial=\partial/\partial\bar w$.

For rows $F_v$ of length $m$, holomorphic in the disk, consider the hypotheses

<a id="equation-branching-cost-of-the-jones-correction-formulation"></a>

$$
\delta\le |F_v(w)|\le b,\qquad
 V_{p,\lambda}(F(w))\le L
           \qquad(w\in\mathbb D,\ v\text{ arbitrary},\ \lambda\text{ arbitrary}).
\tag{24.3.19}
$$

 The inverse question for $1<p<2$ asks for simultaneous bounded holomorphic columns $G_v$ with $F_vG_v=1$ and $\sup_{w,\lambda}\|G(w)\|_{q,\lambda}$ uniformly bounded for some $q<p/(p-1)$, $q\ge1$. All bounds should precede the tree and the rows.

Recall the disk construction. Use a smooth nonnegative partition of unity $(\theta_{vl})_l$ at vertex $v$, with bounded overlap, and a reference point $a_{vl}$ on each support. Require oscillation of $F_v$ at most $\delta/4$ on each support. Set

<a id="equation-branching-cost-of-the-jones-correction-formulation-2"></a>

$$
H_{vl}(w)=\frac{F_v(a_{vl})^*}{F_v(w)F_v(a_{vl})^*},
 \quad Y_v=\sum_l\theta_{vl}H_{vl},\quad
 D_v=Y_v\wedge\bar\partial Y_v,\quad
 \bar\partial U_v=D_v,\quad G_v=Y_v-\iota_{F_v}U_v .
\tag{24.3.20}
$$

 Here $\iota_f(x\wedge y)=(fx)y-(fy)x$. Thus $F_vY_v=1$, $\iota_{F_v}D_v=\bar\partial Y_v$, and the last column solves the analytic inverse equation whenever the primitive exists.

Call $\sigma\ge0$ admissible with constant $K$ if

<a id="equation-branching-cost-of-the-jones-correction-formulation-3"></a>

$$
(1-|w|)\sigma(w)\le K,\qquad
 \int_{\{r\zeta:\ \zeta\in I,\ 1-r\le |I|\}}\sigma\,dA\le K|I|
\tag{24.3.21}
$$

 for all arcs of normalized length $|I|$, including the full circle. If $\|D(w)\|_{1,\lambda}\le C\sigma_\lambda(w)$ on one path with [(24.3.21)](#equation-branching-cost-of-the-jones-correction-formulation-3), using the same Jones kernel [(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized) for that path gives $\sup_w\|U(w)\|_{1,\lambda}\le C'K$. This follows from the absolute integral bound there by the triangle inequality. The values at shared vertices obtained separately on different paths need not agree.

<a id="part-branching-cost-of-the-jones-correction-one-partition-for-the-entire-tree"></a>

#### (ii) One partition for the entire tree

Take a star with root row $(1,0)/2$ and leaf rows $(1,w^{2^j})/2$ for even $j$ from a fixed sufficiently large even $j_0$ through $j_0+2(n-1)$. These satisfy [(24.3.19)](#equation-branching-cost-of-the-jones-correction-formulation) with $\delta=1/2,\ b=1,\ L=1/2$ for every $p\ge1$. On each ray the $j$-th leaf row changes by more than $1/8$ between radii $1-2^{-j}$ and $1-2^{-j-2}$, since the modulus of the difference tends to $(e^{-1/4}-e^{-1})/2>1/8$.

For a common partition with oscillation at most $1/8$ for every row, the two lists of partition weights at those endpoints have disjoint positive supports. Their $\ell^1$ distance is two. The radial integral of $\sum_l|\nabla\theta_l|$ on each such interval is therefore at least two. The intervals have disjoint interiors, all radii exceed $1/2$, and integration in angle gives total area integral at least $2\pi n$. A common majorant in [(24.3.21)](#equation-branching-cost-of-the-jones-correction-formulation-3) must pay this cost. Every row has the same inverse $(2,0)^{\mathsf t}$.

<a id="part-branching-cost-of-the-jones-correction-varying-partitions-and-the-exterior-square-obstruction"></a>

#### (iii) Varying partitions and the exterior-square obstruction

<a id="claim-varying-partitions-and-the-exterior-square-obstruction"></a>

#### Claim 24.3.4.

 There is one fixed polynomial row of length three, with $1/2\le |F|\le1$, for which the following holds. For every $1\le q<\infty$ and $M\ge1$ there is a finite rooted tree, even with at most two children at each vertex, with $F_v=F$ throughout and partitions as in [(24.3.20)](#equation-branching-cost-of-the-jones-correction-formulation-2). They have five labels with common reference points. For every path there is a density $\sigma_\lambda$ with [(24.3.21)](#equation-branching-cost-of-the-jones-correction-formulation-3) such that

<a id="equation-branching-cost-of-the-jones-correction-varying-partitions-and-the-exterior-square"></a>

$$
\sup_w\|Y(w)\|_{1,\lambda}\le C,\quad
 \sum_l\|\nabla\theta_l(w)\|_{1,\lambda}
    +\|\bar\partial Y(w)\|_{1,\lambda}
    +\|D(w)\|_{1,\lambda}\le C\sigma_\lambda(w).
\tag{24.3.22}
$$

 The constants $C,K$ are independent of $q,M$. Yet every simultaneous choice of primitives in [(24.3.20)](#equation-branching-cost-of-the-jones-correction-formulation-2) satisfies

<a id="equation-branching-cost-of-the-jones-correction-varying-partitions-and-the-exterior-square-2"></a>

$$
\sup_{w,\lambda} V_{q,\lambda}(U(w))>M.
\tag{24.3.23}
$$

 This lower bound uses only the $23$ coordinate. It requires no linearity of the solution rule and no bound on any individual primitive.

<a id="part-branching-cost-of-the-jones-correction-normalized-local-inverses-and-a-single-perturbation"></a>

#### (iv) Normalized local inverses and a single perturbation

Fix $0<\tau<1$, $a_l=\tau e^{2\pi i l/5}$, $0\le l<5$, and set

$$
F(w)=\tfrac12(1,sw,sw^2),\qquad
 H_l(w)=\frac{2(1,s\bar a_l,s\bar a_l^2)^{\mathsf t}}
                    {1+s^2(w\bar a_l+w^2\bar a_l^2)}.
$$

 For sufficiently small fixed $s>0$ the gap and upper bound hold and the oscillation on the entire disk is at most $1/8$. These are the columns of [(24.3.20)](#equation-branching-cost-of-the-jones-correction-formulation-2). The last two entries of $H_l/(2s)$ tend uniformly on the closed disk as $s\downarrow0$ to $(\bar a_l,\bar a_l^2)$. These five points in $\mathbb C^2$ are affinely independent over $\mathbb R$. Indeed a real linear relation with sum of coefficients zero would kill all five Fourier modes $0,\pm1,\pm2$ on the fifth roots of unity. Hence for small fixed $s$ the map

$$
\{t\in\mathbb R^5:\ \sum_l t_l=0\}\longrightarrow\mathbb C^2,
 \qquad t\longmapsto\sum_l t_l((H_l)_2,(H_l)_3)
$$

 is real-linearly invertible at every $w$, with inverse and first derivatives uniformly bounded by compactness and smoothness. Fix this $s$.

Use the weights $1/5$ at inactive vertices and put $Y^0=\sum_l H_l/5$. At an active vertex with center $z$, depth $d=1-|z|\le1/8$, write $\xi=(w-z)/d$. Choose once a nonzero real radial $\phi\in C_c^\infty(\{|\xi|<1/8\})$. Perturb the last two entries of $Y^0$ by

<a id="equation-branching-cost-of-the-jones-correction-normalized-local-inverses-and-a-single"></a>

$$
x=\epsilon\phi(\xi),\qquad
                     y=\epsilon\bar\xi\phi(\xi).
\tag{24.3.24}
$$

 Apply the preceding real inverse to $(x,y)$ to obtain weight perturbations $t_l$. Take $\epsilon>0$ fixed small enough that all $|t_l|\le1/10$. Then $1/5+t_l$ are smooth strictly positive weights of sum one. Every reference point lies on its support. The weights equal $1/5$ outside $|w-z|<d/8$, are constant near the origin, and have gradients bounded by $C/d$ on that disk. The change in the first coordinate is $-swx-sw^2y$, by the inverse identity. Thus $Y$ is uniformly bounded and $|\bar\partial Y|+|D|\le C/d$ on the bump. Away from it $\bar\partial Y=D=0$.

The active $23$ coordinate satisfies

<a id="equation-branching-cost-of-the-jones-correction-normalized-local-inverses-and-a-single-2"></a>

$$
D_{23}=\bar\partial(Y^0_2 y-Y^0_3 x)
                    +x\bar\partial y-y\bar\partial x
       =\bar\partial(Y^0_2 y-Y^0_3 x)+\frac{\epsilon^2}{d}\phi(\xi)^2 .
\tag{24.3.25}
$$

 The first term is an exact derivative of a compactly supported smooth function. The second equality follows by cancelling the derivatives of $\phi$ and using $\bar\partial\bar\xi=1/d$. At inactive vertices $D=0$.

<a id="part-branching-cost-of-the-jones-correction-a-forced-change-on-an-outer-circle"></a>

#### (v) A forced change on an outer circle

Let $V$ be the difference of the $23$ primitive at an active vertex and that at any preceding inactive vertex on its path. Then $\bar\partial V=D_{23}$ as in [(24.3.25)](#equation-branching-cost-of-the-jones-correction-normalized-local-inverses-and-a-single-2). Distributional primitives have smooth representatives, by subtraction of a smooth local Cauchy transform followed by the distributional Cauchy–Riemann equation. For this regularity fact one may cut off the data locally and use the fundamental solution $1/(\pi w)$. A distribution killed by $\bar\partial$ is harmonic by applying $4\partial$, and hence smooth. If bounds are imposed almost everywhere, continuity gives them everywhere on each finite tree.

Take $0<a\le1/16$, $r=1-ad$, and

$$
h(w)=\frac{r^2-|z|^2}{(r-\bar z w/r)^2}.
$$

 This is analytic near the closed disk of radius $r$, which contains the bump in its interior. Its modulus on $w=r\zeta$ equals $P_{z/r}(\zeta)=(1-|z/r|^2)/|\zeta-z/r|^2$. Cauchy–Green gives

$$
\frac1{2\pi i}\int_{|w|=r} V(w)h(w)\,dw
  =\frac1\pi\int_{|w|<r}D_{23}(w)h(w)\,dA(w)
  =\frac{\epsilon^2d}{\pi}h(z)\int_{\mathbb C}\phi^2\,dA .
$$

 The exact term integrates to zero and radial averaging gives the last identity. Since $h(z)=r^2/(r^2-|z|^2)$ and $d h(z)/r\ge1/2$, we get

<a id="equation-branching-cost-of-the-jones-correction-a-forced-change-on-an-outer"></a>

$$
\int |V(r\zeta)|P_{z/r}(\zeta)\,dm(\zeta)
    \ge c_0:=\frac{\epsilon^2}{2\pi}\int_{\mathbb C}\phi^2\,dA>0.
\tag{24.3.26}
$$

 Decrease $\epsilon$ if needed for $c_0\le1$. Jensen gives the corresponding lower bound $c=c_0^q$ for the Poisson average of $|V|^q$.

<a id="part-branching-cost-of-the-jones-correction-a-finite-tree-chosen-before-the-primitives"></a>

#### (vi) A finite tree chosen before the primitives

Fix $q,M$ and use the $c$ just obtained. Choose

$$
0<a\le\min(1/16,c/(32M^q)),\qquad
 d_1=1/8,\quad d_{k+1}=a d_k,\qquad n>2M^q/c
$$

 with $n$ an integer. Start at an inactive root, then take one active child with center $z_1=1-d_1$. After each active vertex at level $k<n$, attach an inactive child, then give that child one active successor for each center of a finite angular net on $|w|=1-d_{k+1}$. Every angle is to lie within

<a id="equation-branching-cost-of-the-jones-correction-a-finite-tree-chosen-before-the"></a>

$$
\frac{c d_{k+1}}{8qM^q}
\tag{24.3.27}
$$

 of some angle of the net. Use $n$ active levels. To make the tree binary, replace each fan by a finite binary tree of inactive internal vertices ending in precisely those active successors. In both versions use as preceding inactive vertex for each active level the root for level one and the first inactive child after the previous active level thereafter. The intervals from those preceding vertices to the corresponding active ones are edge-disjoint. In particular the extra inactive vertices do not impose any agreement between their primitives.

On a branch with centers $z_k$, let

$$
\sigma_\lambda(w)=\sum_{k=1}^n
               d_k^{-1}\mathbf1_{\{|w-z_k|<d_k/8\}}.
$$

 The disks are disjoint since their radial depths range from $7d_k/8$ to $9d_k/8$. Hence the pointwise bound in [(24.3.21)](#equation-branching-cost-of-the-jones-correction-formulation-3) holds. Only $d_k\le2|I|$ can contribute on the testing box, and the area integral is at most $C\sum_{d_k\le2|I|}d_k\le C'|I|$ by geometric decay. This proves [(24.3.21)](#equation-branching-cost-of-the-jones-correction-formulation-3) uniformly. At each $w$ at most one active vertex differs in the weights and their gradients from the inactive values. The bounds of [Lemma 24.3.3(iv)](#part-branching-cost-of-the-jones-correction-normalized-local-inverses-and-a-single-perturbation) now give [(24.3.22)](#equation-branching-cost-of-the-jones-correction-varying-partitions-and-the-exterior-square) by counting at most two changes at that point. In particular the one-variation of the data can be estimated before knowing which branch will be used.

<a id="part-branching-cost-of-the-jones-correction-forcing-a-path-of-large-variation"></a>

#### (vii) Forcing a path of large variation

Suppose every path has $V_{q,\lambda}(U(w))\le M$ for all $w$. Along any partial path through $k$ active levels, let $V_j$ be the scalar difference in [Lemma 24.3.3(v)](#part-branching-cost-of-the-jones-correction-a-forced-change-on-an-outer-circle) for level $j$, and set

$$
S_k(w)=\sum_{j\le k}|V_j(w)|^q,\qquad S_0=0 .
$$

 The disjoint intervals give $S_k\le M^q$, by extending the path to a leaf. Earlier $V_j$ stay unchanged under every continuation. We show how to choose a continuation at level $k<n$ such that

<a id="equation-branching-cost-of-the-jones-correction-forcing-a-path-of-large-variation"></a>

$$
S_k(z_{k+1})\ge S_{k-1}(z_k)+c/2 .
\tag{24.3.28}
$$

Put $r=1-d_{k+1}$. For $k>1$ all preceding differences are holomorphic on and outside the circle of radius $R=1-d_{k-1}/2$ within the disk, by [(24.3.25)](#equation-branching-cost-of-the-jones-correction-normalized-local-inverses-and-a-single-2) and the radial support bounds. Thus $S_{k-1}$ is subharmonic on $R<|w|<r$. Its harmonic majorant there can be taken to be the Poisson extension from radius $r$ of $S_{k-1}$, plus

$$
M^q\,\frac{\log(r/|w|)}{\log(r/R)}.
$$

 On the inner circle the latter term alone suffices, and on the outer circle the extension has the required values. At $z_k$ the additional term is at most $8aM^q$, since $\log(r/|z_k|)\le 2d_k$ and $\log(r/R)\ge r-R\ge d_{k-1}/4$. Consequently

$$
\int S_{k-1}(r\zeta)P_{z_k/r}(\zeta)\,dm(\zeta)
                  \ge S_{k-1}(z_k)-c/4.
$$

 For $k=1$ this is immediate. By [(24.3.26)](#equation-branching-cost-of-the-jones-correction-a-forced-change-on-an-outer) at the current active vertex, the Poisson average of the new summand is at least $c$. Some point of the circle therefore has $S_k\ge S_{k-1}(z_k)+3c/4$.

At any point of this circle the disk of radius $d_{k+1}/2$ stays inside the unit disk and misses all bumps through level $k$, since $3d_{k+1}/2<7d_k/8$. The vector $(V_1,\ldots,V_k)$ is holomorphic on that disk and has $\ell^q$-norm at most $M$. Vector Cauchy estimation gives derivative norm at most $2M/d_{k+1}$. The difference of the $q$-th powers of two norms bounded by $M$ is at most $qM^{q-1}$ times the norm of the difference of the vectors. Thus $S_k$ on the circle is Lipschitz in angle with constant $2q M^q/d_{k+1}$, including when $q=1$. Passing to the net [(24.3.27)](#equation-branching-cost-of-the-jones-correction-a-finite-tree-chosen-before-the) loses at most $c/4$, proving [(24.3.28)](#equation-branching-cost-of-the-jones-correction-forcing-a-path-of-large-variation).

At $k=n$ use the circle $r=1-d_{n+1}$ once more. The averaging estimate gives a point with $S_n\ge S_{n-1}(z_n)+3c/4$, with no further branch choice required. Induction gives $S_n\ge nc/2>M^q$ there, a contradiction. This proves [(24.3.23)](#equation-branching-cost-of-the-jones-correction-varying-partitions-and-the-exterior-square-2). The tree had finite size fixed before the primitives were chosen. Only the test path and its final evaluation point used their values.

<a id="part-branching-cost-of-the-jones-correction-what-contraction-removes-in-this-example"></a>

#### (viii) What contraction removes in this example

For the fixed row put

$$
E_2=(-sw,1,0)^{\mathsf t},\qquad E_3=(-sw^2,0,1)^{\mathsf t},
 \qquad B=E_2\wedge E_3 .
$$

 They satisfy $FE_2=FE_3=0$, $\iota_F B=0$. With $\Delta Y=Y-Y^0=xE_2+yE_3$, the data split as

$$
D=\bar\partial(Y^0\wedge\Delta Y)+
                    B\,(x\bar\partial y-y\bar\partial x).
$$

 At each active vertex let $T$ be the Cauchy transform with kernel $1/(\pi(w-v))$ of $\epsilon^2 d^{-1}\phi((v-z)/d)^2$ against ordinary area. Use $T=0$ and $\Delta Y=0$ at inactive vertices. These scalar transforms are individually bounded uniformly, since the integral of $|w-v|^{-1}$ over a disk of radius $d/8$ is $O(d)$ uniformly in $w$, by splitting at distance $d$. Then

<a id="equation-branching-cost-of-the-jones-correction-what-contraction-removes-in-this-example"></a>

$$
U=Y^0\wedge\Delta Y+BT,\qquad
                  \iota_F U=\Delta Y,\qquad G=Y^0 .
\tag{24.3.29}
$$

 Indeed $F\Delta Y=0$ and $FY^0=1$. The distributional identity for the Cauchy kernel and [(24.3.25)](#equation-branching-cost-of-the-jones-correction-normalized-local-inverses-and-a-single-2) give the required equation for $U$. This realizes a uniformly controlled contracted correction even though [(24.3.23)](#equation-branching-cost-of-the-jones-correction-varying-partitions-and-the-exterior-square-2) forces large variation of the full primitive. The common holomorphic inverse $Y^0(w)$ is constant in the tree index. In particular the one-variation of $\iota_F U$ is uniformly bounded by [(24.3.22)](#equation-branching-cost-of-the-jones-correction-varying-partitions-and-the-exterior-square). The row also admits a single constant partition on the whole tree.

Thus the obstruction concerns passage from [(24.3.22)](#equation-branching-cost-of-the-jones-correction-varying-partitions-and-the-exterior-square) to simultaneous control of the exterior-square primitives for prescribed varying partitions. It does not preclude special partitions chosen jointly, a direct estimate after contraction, or an entirely different inverse construction.

<a id="part-branching-cost-of-the-jones-correction-positive-bounds-for-the-inverse-problem"></a>

#### (ix) Positive bounds for the inverse problem

<a id="part-branching-cost-of-the-jones-correction-a-bounded-number-of-changes-of-preferred-chain"></a>

#### (x) A bounded number of changes of preferred chain

At each nonleaf select one preferred child. The preferred edges partition the vertices into disjoint chains, allowing singleton chains. Suppose every root-to-leaf path uses at most $h$ nonpreferred edges. Taking the least possible such $h$ gives the usual Strahler number with leaves of rank zero. Indeed one continues into a child of highest rank, paying one for entry into each other child. If the largest rank is attained twice the parent rank increases by one, otherwise it stays at the maximum. This recursion follows by minimizing the worst count of nonpreferred edges below the current vertex.

Apply [(24.2.46)](#equation-disk-division-preserving-the-variation-of-an-disk-division-3) separately on each chain. Each is contained in a root-to-leaf path, so [(24.3.19)](#equation-branching-cost-of-the-jones-correction-formulation) supplies exactly its hypotheses. Write $A=A(\delta,b,L,p,m)$ for the bound in [(24.2.46)](#equation-disk-division-preserving-the-variation-of-an-disk-division-3). This defines one inverse per vertex. For a fixed branch at most $h+1$ chains are encountered. In any edge-disjoint family of intervals, those internal to chains contribute at most $(h+1)A^p$ to the sum of $p$-th powers. At most $h$ others cross nonpreferred edges and each change costs at most $2A$. Hence

<a id="equation-branching-cost-of-the-jones-correction-a-bounded-number-of-changes-of"></a>

$$
\|G(w)\|_{p,\lambda}
           \le A+\big((h+1)A^p+h(2A)^p\big)^{1/p}.
\tag{24.3.30}
$$

 This gives a uniform result for bounded $h$, including stars with arbitrarily many leaves.

<a id="part-branching-cost-of-the-jones-correction-any-exponent-in-the-young-range-suffices-for-the-original"></a>

#### (xi) Any exponent in the Young range suffices for the original exponent

Suppose [(24.3.19)](#equation-branching-cost-of-the-jones-correction-formulation) holds, $1<p<2$, and simultaneous holomorphic inverses $C_v$ are given with $\sup_{w,\lambda}\|C(w)\|_{q,\lambda}\le B$ for $1\le q<p/(p-1)$. If $q\le p$ the same columns already have the required $p$-variation bound. For $q>p$ set $G_o=C_o$ at the root and at each edge from $u$ to $v$ set

<a id="equation-branching-cost-of-the-jones-correction-any-exponent-in-the-young-range"></a>

$$
G_v=G_u-C_v(F_v-F_u)G_u .
\tag{24.3.31}
$$

 These are holomorphic and $F_vG_v=F_uG_u=1$. The rule uses only the parent value and the given data, so it gives the same column on all continuations through $v$.

Here are details of the uniform variation estimate. Work at a single $w$ on a single branch, with consecutive indices. On an interval $[a,b']$ of vertices let $X_i(H)=C_i H G_{i-1}$ for its edges. Write $W=V_p(G|_{[a,b']})$ and $J=\max_{[a,b']}|G|$. The product inequality and $V_q(G)\le V_p(G)$ give $\sup\|X\|\le BJ,\ V_q(X)\le B(J+W)$ on these edges. On each subinterval $[u,v]$ the sum $\sum_{u<i\le v}X_i(F_i-F_{i-1})$ differs from $X_{u+1}(F_v-F_u)$ by at most

$$
c_{p,q}V_q(X)V_p(F|_{[u,v]}),\quad
       c_{p,q}=2^\alpha\sum_{j\ge1}j^{-\alpha},\quad
                   \alpha=1/p+1/q>1.
$$

 As in [Proposition 24.2.6(iii)](#part-disk-division-preserving-the-variation-of-different-powers-and-a-sufficient-estimate), label each left endpoint $i$ by $X_{i+1}$. With $l\ge2$ intervals left, some interior vertex has sum of the normalized $q$-th power of the preceding label change and normalized $p$-th power of the following row change at most $2/(l-1)$. This follows by summing the two normalized powers over the interior vertices, using their respective variation bounds. Zero variation gives the estimate directly. Deleting that vertex changes the sum by at most the product of the variations times $(2/(l-1))^\alpha$. Repeat down to one interval.

Summing the resulting increment bounds in $\ell^p$ over any edge-disjoint family in $[a,b']$ uses $\sum V_p(F|_{[u,v]})^p\le V_p(F|_{[a,b']})^p$ by concatenation. Since $J\le |G_a|+W$, we get

$$
W\le D(|G_a|+W)V_p(F|_{[a,b']}),\qquad
                      D=2(1+c_{p,q})(1+B).
$$

 Whenever the row variation on this interval is at most $\rho=1/(2D)$, it follows that $W\le |G_a|$ and $J\le2|G_a|$. Beginning at $a$, take the first $v>a$ where the variation from $a$ exceeds $\rho$. Use the estimate through $v-1$, then bound the step to $v$ by the norm factor $1+BL$ from [(24.3.31)](#equation-branching-cost-of-the-jones-correction-any-exponent-in-the-young-range), and begin again there. The crossing intervals $[a,v]$ are edge-disjoint, hence their number is at most $N=\lfloor(L/\rho)^p\rfloor$. A possible final small interval gives

$$
\max |G|\le A_0=2B[2(1+BL)]^N,\qquad
 V_p(G)^p\le (N+1)A_0^p+N(2A_0)^p .
$$

 The last estimate separates intervals internal to small blocks from those using at least one crossing edge. Although the subdivision depends on the branch and $w$, [(24.3.31)](#equation-branching-cost-of-the-jones-correction-any-exponent-in-the-young-range) makes no use of it. This proves a simultaneous $p$-variation bound.

For $p=1$, even arbitrary uniformly bounded individual disk inverses suffice in [(24.3.31)](#equation-branching-cost-of-the-jones-correction-any-exponent-in-the-young-range). Existence with an individual bound $B$ follows from the singleton case of [(24.2.46)](#equation-disk-division-preserving-the-variation-of-an-disk-division-3). Indeed $\prod_i(1+B|F_i-F_{i-1}|)\le e^{BL}$ along a path. Thus $\sup|G|\le Be^{BL}$ and the sum of the moduli of the changes is at most $B^2Le^{BL}$.

<a id="part-branching-cost-of-the-jones-correction-remaining-question"></a>

#### (xii) Remaining question

For $1<p<2$, arbitrary branching and only [(24.3.19)](#equation-branching-cost-of-the-jones-correction-formulation), we have no uniform inverse estimate independent of $h$ in [(24.3.30)](#equation-branching-cost-of-the-jones-correction-a-bounded-number-of-changes-of). One can ask whether the contracted primitives $\iota_{F_v}U_v$ can be chosen with bounded variation in the Young range when [(24.3.22)](#equation-branching-cost-of-the-jones-correction-varying-partitions-and-the-exterior-square) holds for varying rows. Formula [(24.3.29)](#equation-branching-cost-of-the-jones-correction-what-contraction-removes-in-this-example) shows why the scalar lower bound [(24.3.26)](#equation-branching-cost-of-the-jones-correction-a-forced-change-on-an-outer) does not by itself settle that test. No unrestricted bidisk division or strict endpoint estimate follows here.

<a id="theorem-local-jump-counts-and-common-partitions"></a>

### Theorem 24.3.5. Local jump counts and common partitions

We characterize when dyadic frequency prefixes admit one disk partition in the first coordinate at every accuracy, with oscillation measured uniformly in the second coordinate. The input is a jump count on just a positive fraction of each arc, using the tail starting at its dyadic level. The positive fraction is fixed before the jump threshold. We give two applications, full character selection and analytic inverse columns of controlled variation.

We use the disk partitions, Jones kernel and ordered disk families of [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [§23.7(xxii)](trees-cuts-and-variation.md#subsection-oscillation-rational-ratios-and-chord-estimates-counting-changes-of-a-fixed-size), [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives)–[(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized), [(23.7.26)](trees-cuts-and-variation.md#equation-oscillation-rational-ratios-and-chord-estimates-counting-changes-of-a-fixed-size)–[(23.7.30)](trees-cuts-and-variation.md#equation-oscillation-rational-ratios-and-chord-estimates-the-two-differences-have-to-occur-2), the actual leaves in [(24.2.1)](#equation-absolute-estimates-on-the-actual-leaves-of-statement)–[(24.2.3)](#equation-absolute-estimates-on-the-actual-leaves-of-statement-3), the selection question in [(24.2.10)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma-2), [Proposition 24.2.2(vi)](#part-selecting-a-frequency-prefix-by-a-examples-and-checks) and [Proposition 24.2.7(ii)](#part-selection-in-a-variation-algebra-and-selection-without-a-fixed-tree)–[Proposition 24.2.7(iii)](#part-selection-in-a-variation-algebra-and-what-suffices-for-the-row-argument), [Proposition 24.2.7(ix)](#part-selection-in-a-variation-algebra-and-the-lifting-obstruction-and-unrestricted-division), and the disk inverse estimate [(24.2.44)](#equation-disk-division-preserving-the-variation-of-an-disk-division)–[(24.2.46)](#equation-disk-division-preserving-the-variation-of-an-disk-division-3). The new criterion concerns the bidisk with an additional hypothesis. It does not follow just from the pointwise variation in [Proposition 24.2.7](#proposition-selection-in-a-variation-algebra-and-the-lifting-obstruction).

<a id="part-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes"></a>

#### (i) A criterion for dyadic prefixes

On each bidisk take a finite list of bounded holomorphic scalars or rows $A_0,\dots,A_n$, using Euclidean norms. The lengths need not be uniformly bounded. Assume $A_0$ is independent of $z$ and for fixed $0<c\le C<\infty,\ M\ge1$,

<a id="equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes"></a>

$$
\|A_i\|_\infty\le M,\qquad
   \operatorname{spec}_z(A_i-A_{i-1})\subset[c2^i,C2^i]
                          \quad(1\le i\le n).
\tag{24.3.32}
$$

 Here the spectrum means the Taylor frequencies in the first coordinate. The windows may overlap. Boundary values in $z$ exist in supremum norm by polynomiality. No degree condition in $w$ is imposed.

Fix a nonempty subset $W\subset\mathbb D$ of the second coordinate on each copy, with $W=\mathbb D$ the default. Use

$$
\|A_i(z)\|_W=\sup_{w\in W}|A_i(z,w)|
$$

 and the corresponding norm of differences. This is the norm of the restriction to $W$ in the Banach space of bounded functions there. We can take any prescribed $W$ per copy, with all resulting bounds uniform. For $\zeta\in\mathbb T$, define

<a id="equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-2"></a>

$$
N_s(j,\zeta;W)=\max\left\{b:
   j\le l_1<r_1\le l_2<r_2\le\cdots\le l_b<r_b\le n,\
   \|A_{r_u}(\zeta)-A_{l_u}(\zeta)\|_W\ge s\quad(1\le u\le b)\right\}.
\tag{24.3.33}
$$

 Allow zero jumps, using zero also for $j\ge n$. The norm is continuous in $\zeta$ since the functions are polynomials with bounded coefficient functions, so the counts are measurable. Distinct jumps may use different witnessing $w$'s.

**Statement.** The following three assertions are equivalent uniformly over the given family. Here $m$ is normalized circle measure and arcs $J$ are dyadic in the angular coordinate modulo one, with $|J|=2^{-j}$, $j\ge0$.

1. For every $s>0$ there is $B_1(s)<\infty$ such that

   <a id="equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-3"></a>

   $$
   \int_J N_s(j,\zeta;W)\,dm(\zeta)\le B_1(s)|J| .
   \tag{24.3.34}
   $$

2. There is a **single** $0<\nu\le1$ such that for every $s>0$ there is $B_2(s)<\infty$ with the following property on every $J$. There is a measurable $E_J\subset J$, allowed to depend on $s$ and the copy, with

   <a id="equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-4"></a>

   $$
   |E_J|\ge\nu |J|,\qquad
                       N_s(j,\zeta;W)\le B_2(s)\quad(\zeta\in E_J).
   \tag{24.3.35}
   $$

3. For every $0<\epsilon<1$ there is a common $z$-disk partition on each copy satisfying

   <a id="equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-5"></a>

   $$
   \sup_{0\le i\le n}\ \sup_{z,z'\in\operatorname{supp}\theta_\lambda}
                   \|A_i(z)-A_i(z')\|_W\le\epsilon
                                            \quad\text{for all }\lambda.
   \tag{24.3.36}
   $$

    Use smooth nonnegative functions summing to one, locally finite, with bounded overlap of supports, constant on a disk about zero, and $\sum_\lambda|\nabla\theta_\lambda|\le\sigma$ with

   <a id="equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-6"></a>

   $$
   (1-|z|)\sigma(z)\le K,\qquad
      \int_{\{z=r\zeta:\ \zeta\in I,\ 1-r\le|I|\}}\sigma(z)\,dA(z)\le K|I|
   \tag{24.3.37}
   $$

    for all arcs $I$, including the circle, and ordinary area $dA$. The overlap, $K$ and the positive radius are uniform at fixed $\epsilon$.

The implication from 1 to 2 uses Markov's inequality with $\nu=1/2$ and $B_2(s)=2B_1(s)$, treating a zero mean separately. We prove the remaining implications. The proof from 2 to 3 uses $B_2$ at only one threshold for each $\epsilon$, chosen after $\nu$.

<a id="part-local-jump-counts-and-common-partitions-from-local-counts-to-the-common-partition"></a>

#### (ii) From local counts to the common partition

Use the boxes in [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives). For a dyadic interval $I$ of length $\ell=2^{-k}$, set

$$
B_I=\{e^{2\pi i(x+iy)}:\ x\in I,\quad \ell/2\le y\le\ell\}.
$$

 Use closed boxes in all oscillation tests. For $\epsilon$ in [(24.3.36)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-5) take $a=\epsilon/200$ and an integer $h\ge1$ large enough that

$$
4\pi C M 2^{-h}\le a,\qquad
                2M\exp(-\pi c\,2^{h+1})\le a .
$$

 Write $u(k)=\min(n,\max(0,k-h))$, $v(k)=\min(n,k+h)$, abbreviated $u,v$. Call $I$ exceptional if for some $u<i\le v$ and some $z\in B_I$,

$$
\|A_i(z)-A_u(z)\|_W>a.
$$

 Off the exceptional boxes, for every $\zeta\in I,\ z\in B_I$ and every index $i$,

<a id="equation-local-jump-counts-and-common-partitions-from-local-counts-to-the-common"></a>

$$
\|A_i(z)-A_{\min(i,u)}(\zeta)\|_W\le3a.
\tag{24.3.38}
$$

 Indeed $|z-\zeta|\le4\pi\ell$. For $1\le i\le u$ apply Bernstein's inequality to the polynomials of degree at most $C2^u$ paired with any unit vector at fixed $w$, extending the derivative bound to the disk. For $i=0$ there is no change. For the middle block use nonexceptionality. For $i>v$ the tail $A_i-A_v$ is bounded by $2M$ and divisible by $z^{\lceil c2^{v+1}\rceil}$. The disk maximum principle and $|z|\le e^{-\pi\ell}$ give the other chosen bound. This proves [(24.3.38)](#equation-local-jump-counts-and-common-partitions-from-local-counts-to-the-common).

<a id="part-local-jump-counts-and-common-partitions-charging-exceptional-boxes"></a>

#### (iii) Charging exceptional boxes

If $I$ is exceptional, choose a witnessing index $i$, a point $z$ and a $w\in W$ where the strict inequality holds. Choose a scalar unit pairing of $A_i-A_u$ there, and divide by $2M$, to get an analytic scalar $b$ of norm at most one with $|b(z)|>a/(2M)$. The logarithmic submean inequality gives

$$
\int_{\mathbb T}\log(1/|b|)\,d\omega_z
                                   \le \log(2M/a).
$$

 Here $\omega_z$ is harmonic measure. Its density with respect to $m$ on $I$ is at least $\kappa/\ell$ for $\kappa=(1-e^{-2\pi})/(16\pi^2)$, using $1-|z|^2\ge1-e^{-2\pi\ell}$ and the distance bound above. Hence on all but a set of measure at most $(\nu/4)|I|$,

<a id="equation-local-jump-counts-and-common-partitions-charging-exceptional-boxes"></a>

$$
\|A_i(\zeta)-A_u(\zeta)\|_W\ge s_0,\qquad
              s_0=2M\exp\left(-\frac{4\log(2M/a)}{\kappa\nu}\right).
\tag{24.3.39}
$$

 This step uses just the one $w$ fixed in that box. In particular it works without any regularity of $W$.

Set $s=\min(s_0,14a)$, $B=B_2(s)$. Make actual stops starting with the top box. The center of the last stopped box is the reference on a branch. Stop at a descendant $I$ when the list at its center $z_I$ differs from that at the reference by more than $20a$ in the maximum over $i$ of the $W$-norms. Reset the reference to $z_I$ at a stop. These rules apply also to exceptional boxes. The actual stops are defined independently of all $E_J$.

<a id="part-local-jump-counts-and-common-partitions-packing-on-a-testing-interval"></a>

#### (iv) Packing on a testing interval

Test on any $J$ of length $2^{-j}$ and take $E_J$ from [(24.3.35)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-4) at $s$. Retain the subtree over $J$ up to but excluding the maximal subintervals on which the density of $E_J$ is less than $\nu/2$. The excluded subtrees have roots of total length at most

$$
q|J|,\qquad q=\frac{1-\nu}{1-\nu/2}<1 ,
$$

 by applying the complementary density bound to those disjoint roots. Every retained interval has density at least $\nu/2$. Count the initial $h+1$ generations $j\le k\le j+h$ separately at a cost at most $(h+1)|J|$ for either collection of boxes.

Below those generations every retained exceptional box has a set of length at least $(\nu/4)|I|$ in $E_J\cap I$ witnessing [(24.3.39)](#equation-local-jump-counts-and-common-partitions-charging-exceptional-boxes). At a fixed such $\zeta$, each charged interval of indices $[u(k),i]$ lies in $[k-h,k+h]$, with $u(k)\ge j$. Indeed an exceptional box requires $u<n$. Group the levels $k$ by residue modulo $2h+1$. The index intervals are edge-disjoint within each group, so at most $(2h+1)B$ boxes can charge that $\zeta$, ignoring dyadic endpoints. Thus the sum of lengths of the retained exceptional intervals at these deeper levels is at most

$$
L_E |J|,\qquad L_E=4(2h+1)B/\nu .
$$

To count actual stops along a branch through $\zeta\in E_J$, consider consecutive runs of retained nonexceptional boxes below the initial generations. For each pair of consecutive actual stops in one run at levels $k<k'$, [(24.3.38)](#equation-local-jump-counts-and-common-partitions-from-local-counts-to-the-common) at the two centers gives some $i$ with

$$
\|A_{\min(i,u(k'))}(\zeta)-A_{\min(i,u(k))}(\zeta)\|_W>14a.
$$

 Necessarily $i>u(k)$, so this is a change on a subinterval of $[u(k),u(k')]$. The changes for all such pairs, also across different runs, are edge-disjoint because $u$ is nondecreasing. There are at most $B$ such pairs. If the number of exceptional boxes on the branch in this part of the tree is $e$, the first stop in each run and possible stops in exceptional boxes add at most $1+2e$. These counts may first be made to finite depth. Integrate over $E_J$ and use the density bound for each retained interval to obtain the length bound

$$
L_S |J|,\qquad L_S=2(1+B+2L_E)/\nu
$$

 for the deeper retained stops. There is no requirement that the stop defining the first reference lie inside $J$.

Begin the **count** again on each excluded root, keeping the actual stops and exceptional flags unchanged. The bounds form a geometric series. In every $J$ the sum of lengths of all stopped and exceptional intervals underneath, counted with possible duplication, is at most

<a id="equation-local-jump-counts-and-common-partitions-packing-on-a-testing-interval"></a>

$$
\frac{2(h+1)+L_E+L_S}{1-q}\,|J| .
\tag{24.3.40}
$$

<a id="part-local-jump-counts-and-common-partitions-smoothing"></a>

#### (v) Smoothing

Give a nonexceptional box the label of its most recent actual stop. By [(24.3.38)](#equation-local-jump-counts-and-common-partitions-from-local-counts-to-the-common) its internal oscillation is at most $6a$, and its center is within $20a$ of the reference. Thus boxes of the same such label have values within $26a$ of one common value. Subdivide each exceptional box into a bounded number of rectangles of diameter at most $c_1(a/M)\ell$ in the $(x,y)$ coordinates, with distinct new labels. Here and in the smoothing below $c_1>0$ may be chosen sufficiently small by the absolute Cauchy derivative bound $O(M/y)$ for the whole list in the maximum $W$-norm.

Use the smoothing of [§6.5(iii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-from-intervals-to-a-smooth-partition). In a fixed collar smooth the indicator functions of label regions using a common nonnegative mollifier of radius $c_1(a/M)y$, reducing $c_1$ if necessary. Each enlarged support gains at most $a$ in the distance from its old values. The resulting oscillation is at most $54a<\epsilon$. Only boundedly many comparable boxes and subrectangles meet a smoothing disk. The sum of absolute gradients is bounded by a constant times $1/y$, and is supported in thickened exceptional boxes and along the thickened edges of the stopped rectangles $I\times(0,|I|]$. In a testing box of width $b$, the integral of $dx\,dy/y$ over each such thickened box or top edge of length $\ell\lesssim b$ is $O(\ell)$. A vertical edge costs $O(\min(b,\ell))$, since its thickness is $O(y)$. Use [(24.3.40)](#equation-local-jump-counts-and-common-partitions-packing-on-a-testing-interval) on the smaller scales inside a fixed enlargement of the testing interval, covered by boundedly many dyadic intervals of length comparable to $b$. Larger dyadic endpoints lie on a common grid of spacing comparable to $b$ or larger, so only boundedly many different vertical lines matter there. The collar estimates transfer to [(24.3.37)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-6) since $y\asymp1-|z|$ there. Complete by a finite partition on the compact inner disk, constant near zero, and blend with distinct labels by a fixed radial cutoff as in [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives). The bounds use just $M,c,C,\epsilon,\nu,B_2(s)$. This proves [(24.3.36)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-5).

<a id="part-local-jump-counts-and-common-partitions-recovering-the-mean-jump-bound-from-a-partition"></a>

#### (vi) Recovering the mean jump bound from a partition

The low frequencies of the terminal function determine part of each prefix. An additional multiplier of integral zero recovers the rest, which allows overlap between consecutive frequency windows.

Choose real-line smooth compactly supported functions $H,Q$ with $H=1$ near zero, $\operatorname{supp}H\subset(-2c,2c)$, $H+Q=1$ on $[0,C]$ and $Q(0)=0$. For example subtract $H$ from a smooth compactly supported function identically one on a neighborhood of $[0,C]$ to get $Q$. Write $D_i$ for the multiplier $D(2^{-i}k)$ on the $z$-frequency $k$. Then

<a id="equation-local-jump-counts-and-common-partitions-recovering-the-mean-jump-bound-from"></a>

$$
A_i=H_i A_n+Q_i A_i,\quad 0\le i\le n.
\tag{24.3.41}
$$

 Indeed $H_i$ kills $A_n-A_i$, while the spectrum of $A_i$ is contained in $[0,C2^i]$.

For $D=H,Q$, $1\le u\le2$, let

$$
K_{D,u}(t)=\frac1{2\pi}\int_{\mathbb R}
                             e^{-its}e^{us}D(s)\,ds .
$$

 Integration by parts gives uniform rapid decay in $t$. Define finite constants

$$
L_D=\int_{\mathbb R}(1+|t|)^2
                            \sup_{1\le u\le2}|K_{D,u}(t)|\,dt .
$$

 For $r_i=2^{-i}$, write

$$
\mathcal T_{D,i}U(\zeta)
   =\int_1^2\int_{\mathbb R} K_{D,u}(t)
             U(e^{(-u+it)r_i}\zeta)\,dt\,du .
$$

 For a holomorphic polynomial $U$ this equals $D_i U(\zeta)$ by Fourier inversion on each monomial. The integral of $K_{Q,u}$ in $t$ is zero. We will also apply the integral to smooth, bounded, possibly nonholomorphic functions of $z$ with values in the normed space on $W$.

Fix $s>0$, and take [(24.3.36)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-5) at $0<\epsilon<1$ so small that $(L_H+L_Q)\epsilon\le s/4$. Choose $z_\lambda$ in each nonempty support and set

$$
B_i(z)=\sum_\lambda\theta_\lambda(z)A_i(z_\lambda).
$$

 These are locally finite sums, with $\|A_i-B_i\|_W\le\epsilon$ pointwise and real differential of operator norm at most $M\sigma$. By [(24.3.41)](#equation-local-jump-counts-and-common-partitions-recovering-the-mean-jump-bound-from),

<a id="equation-local-jump-counts-and-common-partitions-recovering-the-mean-jump-bound-from-2"></a>

$$
A_i(\zeta)=P_i(\zeta)+R_i(\zeta)+E_i(\zeta),\quad
 P_i=\mathcal T_{H,i}B_n,\quad R_i=\mathcal T_{Q,i}B_i,\quad
                       \|E_i\|_W\le s/4 .
\tag{24.3.42}
$$

 The same $B_n$ occurs in every $P_i$.

We claim for each dyadic $J$ at level $j\le n$ that

<a id="equation-local-jump-counts-and-common-partitions-recovering-the-mean-jump-bound-from-3"></a>

$$
\int_J\left(\sum_{i=j}^{n-1}\|P_{i+1}-P_i\|_W+
                          \sum_{i=j}^{n}\|R_i\|_W\right)dm
                   \le C_0 M K (L_H+L_Q)|J|
\tag{24.3.43}
$$

 for an absolute $C_0$. We detail the use of the area bound in [(24.3.37)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-6). For a nonnegative density and $\zeta\in J$, points of the form $e^{-\rho+i\tau(\rho)}\zeta$, $0<\rho\le2|J|$, $|\tau(\rho)|\le |t||J|$, lie in the Carleson box of a concentric enlargement of $J$ of length at most $4(1+|t|)|J|$, using the whole circle if necessary. This uses $1-e^{-\rho}\le\rho$. At each $\rho$, angular rotation preserves circle measure, and $dA=2\pi e^{-2\rho}d\rho\,dm$ in polar coordinates, with $e^{-2\rho}\ge e^{-4}$. Thus

<a id="equation-local-jump-counts-and-common-partitions-recovering-the-mean-jump-bound-from-4"></a>

$$
\int_J\int_0^{2|J|}\sigma(e^{-\rho+i\tau(\rho)}\zeta)\,d\rho\,dm(\zeta)
                      \le C_1 K(1+|t|)|J|
\tag{24.3.44}
$$

 for any such measurable $\tau$, with an absolute $C_1$. The estimate applies as well to subranges, with arbitrary admissible extension elsewhere.

For $P_{i+1}-P_i$ keep $u,t$ fixed and integrate the differential of $B_n$ along $e^{(-u+it)r}\zeta$, $r_{i+1}\le r\le r_i$. The speed is at most $2+|t|$. The ranges are disjoint up to their endpoints. After $\rho=ur$ we have $dr\le d\rho$ and $\tau(\rho)=t\rho/u$ on the relevant range $0<r\le |J|$. Apply [(24.3.44)](#equation-local-jump-counts-and-common-partitions-recovering-the-mean-jump-bound-from-4) and integrate against $|K_{H,u}(t)|\,dt\,du$ to get the first term of [(24.3.43)](#equation-local-jump-counts-and-common-partitions-recovering-the-mean-jump-bound-from-3).

For $R_i$ subtract $B_i(e^{-ur_i}\zeta)$ under the integral, using $\int K_{Q,u}(t)\,dt=0$. Integrate the differential along the arc from angle zero to $tr_i$ about the origin, giving the upper bound

$$
M\int_{\mathbb R}\sup_{1\le u\le2}|K_{Q,u}(t)|
       \int_0^{|t|}\int_1^2
           \sigma(e^{-ur_i+i\,\operatorname{sgn}(t)v r_i}\zeta)
                                       r_i\,du\,dv\,dt
$$

 for $\|R_i\|_W$. Now $\rho=ur_i$ gives $r_i\,du=d\rho$, and the ranges $[r_i,2r_i]$ have disjoint interiors over $i$. For fixed $v,t$ the rotations in [(24.3.44)](#equation-local-jump-counts-and-common-partitions-recovering-the-mean-jump-bound-from-4) can be taken piecewise constant on these ranges. Their angles have modulus at most $|t||J|$. The $v$ integral contributes $|t|$. This proves the second term of [(24.3.43)](#equation-local-jump-counts-and-common-partitions-recovering-the-mean-jump-bound-from-3). Averaging over $u$ in the multiplier representation was important in this step. An area bound for $\sigma$ would not by itself bound its traces on prescribed circles.

Each jump in [(24.3.33)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-2) now costs at least $s/2$ for the sum $P+R$. Across edge-disjoint intervals the changes of $P$ are bounded by its total variation and each endpoint of $R$ occurs at most twice. Thus

$$
\frac{s}{2}N_s(j,\zeta;W)
        \le\sum_{i=j}^{n-1}\|P_{i+1}-P_i\|_W+
                         2\sum_{i=j}^n\|R_i\|_W .
$$

 This gives [(24.3.34)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-3) with $B_1(s)=4C_0 M K(L_H+L_Q)/s$, with $K$ taken at the chosen accuracy. For $j>n$ the count is zero. This proves the equivalence.

As a check, if $C<2c$, one can take $H=1$ on $[0,C]$ as well as near zero, so $A_i=H_i A_n$. Then a partition at all accuracies just for $A_n$ in $W$-norm already implies [(24.3.34)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-3), by using only $P_i$ and the first estimate in [(24.3.43)](#equation-local-jump-counts-and-common-partitions-recovering-the-mean-jump-bound-from-3). The general proof uses [(24.3.36)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-5) for all prefixes.

<a id="part-local-jump-counts-and-common-partitions-earlier-leaves-rigidity-and-full-selection"></a>

#### (vii) Earlier leaves, rigidity and full selection

Use the common bounds in [(24.3.32)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes) on the full bidisks. The default hypothesis is [(24.3.34)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-3) or [(24.3.35)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-4) for $W=\mathbb D$. We also allow the following **earlier leaves**. On each copy first use a tree of disk partitions with the hypotheses of [Proposition 24.2.1(i)](#part-absolute-estimates-on-the-actual-leaves-statement), including common bounds on depth, overlap and partition constants and the uniform disk substitution property of the full-domain queries under arbitrary assignments and repetitions. For each resulting path let $Y$ be its actual set in the bidisk, using [(24.2.1)](#equation-absolute-estimates-on-the-actual-leaves-of-statement) for these earlier queries. Take

$$
W=\{w\in\mathbb D:\ (z,w)\in Y
                                      \text{ for some }z\}.
$$

 One may enlarge this $W$ inside the disk. Require [(24.3.34)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-3) or [(24.3.35)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-4) with the same bounds over all such nonempty paths. In this test $w$ ranges over the whole indicated subset independently of $\zeta$, and the $z$-polynomials are always taken on the full disk. Empty actual sets require no estimate and can be continued by trivial partitions. Taking no earlier queries gives the default case.

For each path append the partition in $z$ from [(24.3.36)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-5), choosing a reference $z_\lambda$ in each nonempty support. At every point of the new actual leaf one has

<a id="equation-local-jump-counts-and-common-partitions-earlier-leaves-rigidity-and-full-selection"></a>

$$
\sup_i |A_i(z,w)-A_i(z_\lambda,w)|\le\epsilon .
\tag{24.3.45}
$$

 Indeed that $w$ lies in $W$ and that $z$ belongs to the indicated support. To retain exactly the earlier actual sets, keep the original threshold at each earlier level in the proof of [Proposition 24.2.1(iii)](#part-absolute-estimates-on-the-actual-leaves-a-single-query), using its original overlap bound $B_k$ there and its own $1/(4B_k)$. That proof gives the separator for each such level before concatenation, and [Proposition 24.2.1(vi)](#part-absolute-estimates-on-the-actual-leaves-iteration-and-closure) takes the minimum of the positive lower bounds. No single equal threshold across levels is needed. As a stronger alternative, one may assume the hypotheses on the projections of the larger leaves where the earlier weights are positive, which works under any later choice of thresholds.

<a id="part-local-jump-counts-and-common-partitions-rigidity-and-a-free-entry"></a>

#### (viii) Rigidity and a free entry

For the family of totals $A_n$, and for any choice of one prefix per original copy, [(24.3.45)](#equation-local-jump-counts-and-common-partitions-earlier-leaves-rigidity-and-full-selection) suffices for uniform rigidity as defined in [Proposition 19.2.2(v)](adaptive-disk-observations.md#part-connected-lifts-detected-by-a-summable-application-to-a-sufficient-criterion). Indeed the reference functions are bounded global functions of $w$ alone, hence uniformly rigid by [Proposition 19.2.6(i)](adaptive-disk-observations.md#part-constancy-of-adaptive-disk-observations-off-result). Apply [(24.2.7)](#equation-absolute-estimates-on-the-actual-leaves-of-iteration-and-closure) to a compact connected set off the closure of evaluations on an arbitrary countable union. The diameter of the scalar values is at most $2\epsilon$, and $\epsilon$ is arbitrary. No variation assumption is used here.

Consequently a finite row of fixed length, gapped by $\delta>0$ and bounded above by one on the bidisk, has a uniform holomorphic inverse if all but one entry are such uniformly controlled totals, or sums of boundedly many of them and uniformly rigid terms. This uses [Proposition 19.2.2(v)](adaptive-disk-observations.md#part-connected-lifts-detected-by-a-summable-application-to-a-sufficient-criterion) on a sequence of possible counterexamples with common bounds. The hypotheses and trees may be different for different summands subject to the stated uniform controls. For parents in $A(\mathbb D^2)$ require the gap and upper bound on the closed bidisk. The usual dilation near one for each parent followed by division by its pairing with the undilated row gives an algebra inverse at most twice the holomorphic budget.

<a id="part-local-jump-counts-and-common-partitions-selection-with-every-base-value-preserved"></a>

#### (ix) Selection with every base value preserved

Now take scalar lists with $A_0=0$, $f=A_n$. Assume in addition the pointwise bound

<a id="equation-local-jump-counts-and-common-partitions-selection-with-every-base-value-preserved"></a>

$$
\sup_{z,w\in\mathbb D}
      \max_{\mathcal I}
       \left(\sum_{[l,r]\in\mathcal I}|A_r(z,w)-A_l(z,w)|^p
                         \right)^{1/p}\le L,\qquad 1\le p<\infty ,
\tag{24.3.46}
$$

 for edge-disjoint intervals, uniformly over the copies. This bound is required on the **full** bidisk also when earlier leaves are used. Let $X$ be any countable disjoint union of the copies, $B=H^\infty(X)$ and $\chi\in M(B)$ with $\beta=\chi(f)\ne0$. Restrict to nonempty lists, selected by their indicator. Let $E$ be the bounded holomorphic algebra on the union of copies indexed by edges $1\le i\le n$.

For any $0<b<1$ there are a character $\psi\in M(E)$ extending $\chi$ and a single $t\in[0,1]$ with

<a id="equation-local-jump-counts-and-common-partitions-selection-with-every-base-value-preserved-2"></a>

$$
\big|\psi((A_{i-1}+t(A_i-A_{i-1}))_i)\big|
                            =b|\beta|.
\tag{24.3.47}
$$

 In particular $b=3/4$ gives [(24.2.10)](#equation-selecting-a-frequency-prefix-by-a-binary-a-scalar-selection-lemma-2) in the full indexed algebra of [Proposition 24.2.2](#proposition-selecting-a-frequency-prefix-by-a-binary-subdivision), including the matching in [Proposition 24.2.7(iii)](#part-selection-in-a-variation-algebra-and-what-suffices-for-the-row-argument).

If $\chi$ lies in the closure of evaluations, take an approximating net of points. Eventually the modulus of the final value exceeds $b|\beta|$. The polygonal path of prefix values starts at zero and reaches that modulus on some edge. Use evaluation on that indexed copy and the corresponding fraction. Compactness in $M(E)\times[0,1]$ gives the assertion by taking a subnet.

Otherwise, after the $z$-partition of [(24.3.45)](#equation-local-jump-counts-and-common-partitions-earlier-leaves-rigidity-and-full-selection), append a $w$-partition from [§23.7(xxii)](trees-cuts-and-variation.md#subsection-oscillation-rational-ratios-and-chord-estimates-counting-changes-of-a-fixed-size) [(23.7.28)](trees-cuts-and-variation.md#equation-oscillation-rational-ratios-and-chord-estimates-the-statement-on-a-single-disk) for the simultaneous list $A_i(z_\lambda,w)$ at accuracy $\epsilon$. This is a bounded disk list of ordinary vectors as in that proof. The required counts at any threshold $s>0$ are at most $(L/s)^p$ on the disk by [(24.3.46)](#equation-local-jump-counts-and-common-partitions-selection-with-every-base-value-preserved), and pass to almost every boundary point by radial limits for each finite list. The partition constants are therefore uniform. The queries in the two appended levels are coordinates, so the hypotheses of [Proposition 24.2.1](#proposition-absolute-estimates-on-the-actual-leaves-of-disk-substitution-trees) persist. For each final label $\gamma$, choose $w_\gamma$ from the indicated $w$-support. The constants $a_{i,\gamma}=A_i(z_\lambda,w_\gamma)$ have common bound $M$, start at zero, and satisfy

$$
|A_i(z,w)-a_{i,\gamma}|\le2\epsilon
$$

 for every $i$ on that actual leaf. Assign zero constants on unused labels. We may choose nonempty supports whenever their labels are used on a nonempty actual leaf.

Apply [(24.2.1)](#equation-absolute-estimates-on-the-actual-leaves-of-statement)–[(24.2.3)](#equation-absolute-estimates-on-the-actual-leaves-of-statement-3) with the singleton $\{\chi\}$. It gives a character $\chi'$ on the full union of labeled copies preserving all base values and satisfying [(24.2.3)](#equation-absolute-estimates-on-the-actual-leaves-of-statement-3) on the final actual leaves. In particular $|\chi'((a_{n,\gamma})_\gamma)-\beta|\le2\epsilon$. Choose $2\epsilon<(1-b)|\beta|$. The indicator of the labels with $|a_{n,\gamma}|>b|\beta|$ has character value one. Otherwise the complementary indicator has value one and would bound $|\chi'((a_{n,\gamma})_\gamma)|$ by $b|\beta|$.

On those selected labels choose an edge $i_\gamma$ and $t_\gamma\in[0,1]$ where the constant polygon meets the circle of radius $b|\beta|$. Assign arbitrary choices on the other labels. Pull back each $H\in E$ to the full labeled copies by taking $H_{i_\gamma}$ there and then apply $\chi'$. This defines a character $\psi_\epsilon$ extending $\chi$. A character on bounded copywise constant lists takes a value in the closure of the entries, by taking the bounded reciprocal outside that closure. Thus $t_\epsilon=\chi'((t_\gamma)_\gamma)\in[0,1]$, and the character value of the selected constant polygon points has modulus $b|\beta|$, using the indicator of value one. By [(24.2.3)](#equation-absolute-estimates-on-the-actual-leaves-of-statement-3) applied to the scalar difference and by multiplicativity,

$$
\left|\ \big|\psi_\epsilon((A_{i-1}+t_\epsilon(A_i-A_{i-1}))_i)\big|
                                    -b|\beta|\ \right|\le2\epsilon .
$$

 This makes the fraction a single real number in the character formula. Although the auxiliary labels may change as $\epsilon$ tends to zero, $E$ is fixed. Take a cluster point in $M(E)\times[0,1]$. The evaluation in [(24.3.47)](#equation-local-jump-counts-and-common-partitions-selection-with-every-base-value-preserved-2) is continuous in these two variables since it is affine in the fraction with fixed bounded coefficients. This proves [(24.3.47)](#equation-local-jump-counts-and-common-partitions-selection-with-every-base-value-preserved-2).

For a suffix subtract its initial prefix and pad earlier positions by zero changes. This keeps [(24.3.32)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes) with at most twice the bound $M$, preserves [(24.3.46)](#equation-local-jump-counts-and-common-partitions-selection-with-every-base-value-preserved) and cannot increase any count [(24.3.33)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-2), by contracting the zero part to the initial prefix. In [(24.3.47)](#equation-local-jump-counts-and-common-partitions-selection-with-every-base-value-preserved-2) a positive modulus excludes a selected zero part by its indicator. Thus the original suffix also has the stated selection. For the masks of [Proposition 24.2.2(vi)](#part-selecting-a-frequency-prefix-by-a-examples-and-checks) one can take $q_i=z^{\lceil c2^i\rceil}$. The fractional tail is divisible by this power with uniformly bounded quotient, and the two prefix products lie in comparable $z$ windows. The power and the two products are uniformly rigid there. Taking $b=3/4$ makes the tail value nonzero, so $\psi((q_i)_i)\ne0$ and one endpoint has modulus at least $3|\beta|/4$. This supplies the required freezing step. No quantitative lower bound for this mask value is needed.

<a id="part-local-jump-counts-and-common-partitions-varying-holomorphic-inverse-columns"></a>

#### (x) Varying holomorphic inverse columns

For this section require [(24.3.34)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-3) or [(24.3.35)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-4) for $W=\mathbb D$ itself, without earlier restrictions. Take $A_i=F_i$ rows of fixed length $m$ satisfying [(24.3.32)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes), [(24.3.46)](#equation-local-jump-counts-and-common-partitions-selection-with-every-base-value-preserved) with Euclidean changes, and

$$
\delta\le |F_i(z,w)|\le M
                      \quad(0\le i\le n,\ z,w\in\mathbb D).
$$

 There are bounded holomorphic columns $G_i$ on the full bidisk such that

<a id="equation-local-jump-counts-and-common-partitions-varying-holomorphic-inverse-columns"></a>

$$
F_iG_i=1,\qquad
   \sup_{z,w}\left(\max_i |G_i(z,w)|+
       \max_{\mathcal I}
       \left(\sum_{[l,r]\in\mathcal I}|G_r(z,w)-G_l(z,w)|^p
             \right)^{1/p}\right)\le K_* .
\tag{24.3.48}
$$

 The bound depends only on $m,\delta,M,c,C,p,L$ and the uniform count data. In particular no negative powers in the first coordinate are required for these columns.

Write $\|\cdot\|_{p,*}$ for the pointwise list norm in parentheses, as in [(24.2.44)](#equation-disk-division-preserving-the-variation-of-an-disk-division). For any scalar, vector or exterior product of bilinear norm at most one, the list norm of the product is at most the product of the list norms, by writing each difference with two terms and using Minkowski. For scalars bounded away from zero by $a>0$, the variation of the reciprocals is bounded by $a^{-2}$ times the variation of the original list.

At any fixed first coordinate, [(24.2.46)](#equation-disk-division-preserving-the-variation-of-an-disk-division-3) supplies simultaneous disk inverses in $w$ bounded in this list norm by $M_0=M_0(m,\delta,M,p,L)$. Choose [(24.3.36)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-5) with $\epsilon<\min(1,1/(2M_0))$. At the representatives $z_\lambda$ take those disk inverses $C_i^\lambda(w)$. On the corresponding supports use

$$
D_i^\lambda(z,w)=
           \frac{C_i^\lambda(w)}{F_i(z,w)C_i^\lambda(w)} .
$$

 The denominator differs from one by at most $\epsilon M_0<1/2$. The columns are holomorphic on a neighborhood of the support times the $w$-disk, with the neighborhood in the $z$-disk obtained by continuity of the finite polynomial list in the supremum norm over $w$. Their list norms on the support are bounded by a common constant $K_1$ by the product and reciprocal bounds. The pointwise sum

$$
Y_i=\sum_\lambda\theta_\lambda(z)D_i^\lambda
$$

 uses zero extensions of products off the supports. It is smooth in $z$, holomorphic in $w$, satisfies $F_iY_i=1$ and obeys $\|Y\|_{p,*}\le K_1,\ \|\bar\partial_z Y\|_{p,*}\le K_1\sigma$, where $\bar\partial_z$ denotes $\partial/\partial\bar z$ in the data.

Use the Jones kernel $K_\sigma$ of [(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized) with [(24.3.37)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-6) in the first coordinate and ordinary area. Put

$$
U_i(z,w)=\int_{\mathbb D}K_\sigma(z,v)
          Y_i(v,w)\wedge\bar\partial_vY_i(v,w)\,dA(v),\qquad
                    G_i=Y_i-\iota_{F_i}U_i,
$$

 where $\iota_F(x\wedge y)=(Fx)y-(Fy)x$. The absolute kernel integral against $\sigma$ is bounded by a constant depending only on $K$. The list norm of $U$ is therefore uniformly bounded by Minkowski and the exterior product bound. The integral is holomorphic in $w$ by domination. Its distributional $\bar\partial_z$ equals the prescribed data, and $F_i\bar\partial_zY_i=0$. Hence $\bar\partial_zG_i=0$ and $F_iG_i=1$. One may use continuity of the integral locally, by the local bound on $\sigma$ near the pole and dominated convergence away from it as in [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives). Joint holomorphy follows from separate holomorphy. The list bound now follows from the contraction estimate and [(24.3.46)](#equation-local-jump-counts-and-common-partitions-selection-with-every-base-value-preserved), proving [(24.3.48)](#equation-local-jump-counts-and-common-partitions-varying-holomorphic-inverse-columns).

For $F_i\in A(\mathbb D^2)^{1\times m}$ with the same hypotheses on the closed bidisk, one can take all $G_i$ in that algebra with uniform list bound. For the individual finite list choose $r<1$ sufficiently near one that $F_i(z,w)G_i(rz,rw)$ differs from one by less than $1/2$ for every $i$ on the closed bidisk, by uniform continuity of the rows. Divide each dilated column by this pairing. The product and reciprocal rules give the new list bound with constants independent of the radius and list length. This procedure requires the gap at all the rows in this section. It gives no implication of the intermediate gaps from a terminal row alone.

<a id="part-local-jump-counts-and-common-partitions-tests-of-the-hypotheses"></a>

#### (xi) Tests of the hypotheses

Let $\xi_i$, $1\le i\le n$, be the distinct $n$-th roots of unity, and put

$$
l_i(w)=\left(\frac1n\sum_{k=0}^{n-1}(\bar\xi_i w)^k\right)^2.
$$

 Then $l_i(\xi_j)=\mathbf1_{\{i=j\}}$ and $\sum_i|l_i(w)|=n^{-1}\sum_{k=0}^{n-1}|w|^{2k}\le1$ on the closed disk by Fourier orthogonality, as in [Proposition 24.2.5(v)](#part-odd-powers-and-a-single-threshold-checks-on-the-strength-and-limits-of-the-two-tests). In both examples start at $A_0=0$ and use $W=\mathbb D$.

**Pointwise variation alone.** With $A_i-A_{i-1}=z^{2^i}l_i(w)$ one even has pointwise absolute sum at most one. On the whole $z$-circle every individual change has $W$-norm one by approaching $\xi_i$ in the disk. Thus at $s=1/2$ the count on the whole circle is $n$ everywhere. This violates [(24.3.34)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-3) and rules out uniform [(24.3.36)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-5). This example is already covered by the absolute sum criterion of [Proposition 24.2.2](#proposition-selecting-a-frequency-prefix-by-a-binary-subdivision). It tests the demand for one common first-coordinate partition.

**The local condition allows large counts near one point.** Now use

$$
A_i-A_{i-1}=z^{2^i}
                    \left(2^{-i}\sum_{v=0}^{2^i-1}z^v\right)l_i(w).
$$

 The windows lie in $[2^i,2^{i+1})$, and the same absolute sum bound holds. At $z=1$ every change again has $W$-norm one. For each $n$ the count at $1/2$ is $n$ on an open arc, by continuity. On any $J$ of length $2^{-j}$ remove the arc of normalized distance less than $2^{-j}/4$ from one. The remaining set has measure at least $|J|/2$. There $|1-\zeta|\ge 2^{-j}$ by the elementary sine bound. The geometric sum then gives

$$
\sum_{i>j}\|A_i(\zeta)-A_{i-1}(\zeta)\|_W
                                 \le \sum_{i>j}2^{1+j-i}=2.
$$

 Thus [(24.3.35)](#equation-local-jump-counts-and-common-partitions-a-criterion-for-dyadic-prefixes-4) holds with $\nu=1/2,\ B_2(s)=2/s$. No uniform essential supremum of the full count is needed. Either example can be used in the second entry of the gapped rows $(\delta,\sqrt{1-\delta^2}\,A_i)$, $0<\delta<1$, with all bounds on the closed bidisk.

**Remaining issue.** The first example shows that the pointwise variation in [(24.3.46)](#equation-local-jump-counts-and-common-partitions-selection-with-every-base-value-preserved) can coexist with persistent jumps after taking the supremum over $w$ before counting. The earlier-leaf version in [Theorem 24.3.5(vii)](#part-local-jump-counts-and-common-partitions-earlier-leaves-rigidity-and-full-selection) permits that supremum to be restricted using preceding labels. A related test for dyadic windows is whether one can construct uniformly bounded trees of such preceding labels at the needed precision, or remove the part already controlled by absolute sums and obtain the local counts for the remainder. No such reduction for general pointwise variation is proved here. Neither unrestricted uniform approximation nor the strict endpoint follows.

<a id="section-separation-on-the-singular-tests"></a>

## 24.4. Separation on the singular tests

In a limiting test the two frequency orders can be separated into rectangles. This changes which functions are analytic observations of the law. The construction under the non-strict slice hypothesis and failure should be distinguished from the unconditional finite-moment assertion in [Proposition 24.4.10](#proposition-preserving-the-degree-in-the-budget-measure).

<a id="proposition-reflected-complexes-and-the-order-of-the-two-frequency-distributions"></a>

### Proposition 24.4.1. Reflected complexes and the order of the two frequency distributions (conditional)

Fix a parent bidisk algebra row $F$, $\delta\le |F|\le1$, of fixed length $m\ge2$. This argument uses the Hilbert tests in [Proposition 11.4.3](semigroup-curves-and-concentrated-measures.md#proposition-finite-triangular-tests-with-an-exact-fixed-budget-formula) and the disk functions in [Proposition 36.1.1](normal-actions-at-the-slice-threshold.md#proposition-frequency-projections-on-approximate-null-vectors). The reflection statements in [Proposition 24.4.1(i)](#part-reflected-complexes-and-the-order-of-enough-inner-tests-with-a-normalization-that-preserves-the-scalar)–[Proposition 24.4.1(iii)](#part-reflected-complexes-and-the-order-of-exact-reflection) are unconditional. [Proposition 24.4.1(iv)](#part-reflected-complexes-and-the-order-of-a-frequency-inequality-uniform-over-moving-cuts) uses $S_z\le1$ and hypothetical failure. All Hardy spaces below have finite vector multiplicity with no uniform bound on the dimension. Transposes use fixed orthonormal bases and no conjugation.

<a id="part-reflected-complexes-and-the-order-of-enough-inner-tests-with-a-normalization-that-preserves-the-scalar"></a>

#### (i) Enough inner tests, with a normalization that preserves the scalar actions

In [(11.4.18)](semigroup-curves-and-concentrated-measures.md#equation-finite-triangular-tests-with-an-exact-fixed-statement-2) and [(11.4.19)](semigroup-curves-and-concentrated-measures.md#equation-finite-triangular-tests-with-an-exact-fixed-statement-3) one may use ordinary $z$-Hardy space with $w=S(z)$ a square **polynomial inner matrix** of arbitrary size. In [(11.4.18)](semigroup-curves-and-concentrated-measures.md#equation-finite-triangular-tests-with-an-exact-fixed-statement-2) the low projection is then the constant coefficient. For the easy inequality the coordinate $S$ is unitary on the circle, and a constant unit vector has a joint spectral probability in $\mathcal P_z$. For the opposite inequality complete the contraction $S_0$ in [(11.4.17)](semigroup-curves-and-concentrated-measures.md#equation-finite-triangular-tests-with-an-exact-fixed-statement) to a constant $2d$-square unitary $U_0$ with upper left block $S_0$. On the $t$-circle use

<a id="equation-reflected-complexes-and-the-order-of-the-enough-inner-tests-with-a-normalization"></a>

$$
t\begin{pmatrix}D(t)^{-1}&0\\0&t^L I\end{pmatrix}
 U_0\begin{pmatrix}D(t)&0\\0&t^L I\end{pmatrix},\qquad L\ge h+d.
\tag{24.4.1}
$$

 The upper left block is $C(t)$, analytic by triangularity, and all other blocks vanish through degree $h-1$. Thus this polynomial inner matrix gives the same adjoint test on the old first $h$ slots, including the adjoints of all algebra functions by approximation. Grouping powers of $t$ modulo $M$ makes $z=t^M$ the ordinary shift and the matrix a polynomial inner multiplier in $z$, since its multiplication is an isometry with square finite symbol. This also identifies the low slots.

For one such test, put $f_i=F_i(z,S(z))$ and $D_f=\sum f_i f_i^*$ on the circle. The $f_i$ are commuting normal matrices there and $\delta^2 I\le D_f\le I$. Use the ordinary norm on degree zero, and the boundary weight $D_f^k$ on the exterior coordinates of degree $k$. These norms are equivalent to the original ones with uniform constants in each degree. In degree $k$, the analytic space is ordinary vector Hardy space as a set. Applying the Wold identification for $z$ in each norm gives ordinary Hardy models and analytic symbols for every intertwining multiplier. The map of the models is multiplication by an invertible analytic matrix in each degree, since the underlying identity commutes with the shift in both directions. The boundary norms are identified pointwise by polarization against powers of $z$. In these coordinates the first Koszul map is a row $A:E_1\to E_0$ with

<a id="equation-reflected-complexes-and-the-order-of-the-enough-inner-tests-with-a-normalization-2"></a>

$$
AA^*=I\ \text{on the circle},\qquad
       AA^*\ge c^2 I\ \text{on the disk}, \quad \|A\|_\infty\le1.
\tag{24.4.2}
$$

 Indeed the pointwise coisometry is exactly the weight choice. For every fixed $z=b$, use a uniformly bounded disk inverse of $F(b,\cdot)$ on $S(b)$ and the bounded changes of norm. Here and below $c>0$ may decrease with $m,\delta$ only. The adjoint gap in the new norm is comparable with the old gap, with **no change in the target norm**. In particular it has the same singular sequences, in degree zero. Scalar algebra functions $g$ act by $g_k$ of norm $\le\|g\|_\infty$ in each degree and $g_0 A=A g_1$, since the boundary weights commute with the original scalar actions. This last feature is useful for the endpoint argument.

<a id="part-reflected-complexes-and-the-order-of-shortening-the-complex"></a>

#### (ii) Shortening the complex

Let $B:E_2'\to E_1$ be the inner symbol of the invariant subspace $\ker M_A$, obtained from its shift wandering space. Thus $M_B$ is an isometry onto this kernel. The original second Koszul multiplier in the new norms factors as $M_B M_L$ with $L$ analytic and uniformly bounded. This follows by applying the inverse isometry on the kernel, which intertwines shifts. Each fixed row has an algebra inverse, so the Koszul complex has an analytic homotopy with possibly large norm. In particular there is a multiplier projection onto the kernel, $I-G A$ with $A G=I$, and it factors through $M_B$. Consequently $B(b)$ maps onto $\ker A(b)$, and is injective at each $b$ because the projection followed by $M_B^{-1}$ on its range supplies an analytic left inverse. The same identities hold a.e. on the circle. In fact

<a id="equation-reflected-complexes-and-the-order-of-the-shortening-the-complex"></a>

$$
B^*B=I,\quad BB^*+A^*A=I\quad\text{on the circle},\qquad
              B(b)^*B(b)\ge c^2 I \quad(b\in\mathbb D).
\tag{24.4.3}
$$

 For the last assertion, the second Koszul symbol at $b$ maps onto $\ker A(b)$ with a uniformly bounded lift, by wedging with the frozen disk inverse of [Proposition 24.4.1(i)](#part-reflected-complexes-and-the-order-of-enough-inner-tests-with-a-normalization-that-preserves-the-scalar) and changing norms. Apply $L(b)$ to that lift and use injectivity.

Scalar actions on the kernel define analytic maps $g_2'$ with $g_1 B=B g_2'$, again contractive for unit ball $g$. For $g=F_i$, the Koszul identity on the kernel shows

<a id="equation-reflected-complexes-and-the-order-of-the-shortening-the-complex-2"></a>

$$
(F_i)_2'=L H_i B,\qquad \|H_i\|_\infty\le C_{m,\delta}.
\tag{24.4.4}
$$

 Here $H_i$ is wedge by the $i$-th basis vector from degree one to degree two, in the chosen coordinates. In particular singular vectors of the adjoint of $M_{B^{\mathsf T}}$ are singular for all the adjoints of the transposed scalar actions of $F_i$. The transpose is again a contractive functional calculus of $z$ and a contraction-valued analytic symbol, since the scalar actions commute. In the case $m=2$ one can take $B$ to be the whole normalized second map, since it is boundary isometric.

<a id="part-reflected-complexes-and-the-order-of-exact-reflection"></a>

#### (iii) Exact reflection

Write $\mathscr R=H^2(E_1)\ominus B H^2(E_2')$ and $P=M_A|_{\mathscr R}$, a bijection onto $H^2(E_0)$. Use a circle superscript for the complex $A^\circ=B^{\mathsf T}$, $B^\circ=A^{\mathsf T}$ and its corresponding space and operator. The reflected complex also has exact analytic splitting, by transposition. For any multiplicity put $JX(\zeta)=\bar\zeta\,\overline{X(\zeta)}$, an antiunitary exchange of the nonnegative and strictly negative halves. Define conjugate-linear maps

$$
W X=P_+(A^{\mathsf T}JX),\qquad VY=B^{\mathsf T} JY,\quad
           X\in H^2(E_0),\quad Y\in\mathscr R .
$$

 Then $W X\in\mathscr R^\circ$, $VY\in H^2(E_2')$, and

<a id="equation-reflected-complexes-and-the-order-of-the-exact-reflection"></a>

$$
\begin{aligned}
 \|WX\|^2&=\|X\|^2-\|P^*X\|^2,&
 \|VY\|^2&=\|Y\|^2-\|P Y\|^2,\\
 P^\circ W X&=-V P^* X,&
 (P^\circ)^*VY&=-W P Y.
\end{aligned}
\tag{24.4.5}
$$

 Indeed $P_-(A^{\mathsf T}JX)=J P^* X$, and the boundary isometry $A^{\mathsf T}$ gives the first norm and orthogonality by testing against $A^{\mathsf T}H^2$. Also $VY=J(B^*Y)$ is analytic by orthogonality to $BH^2$, with the second norm given by [(24.4.3)](#equation-reflected-complexes-and-the-order-of-the-shortening-the-complex). Apply $B^{\mathsf T}$ to $WX=A^{\mathsf T}JX-JP^*X$ for the first operator identity. For the second use $P_+J(BB^*Y)=P_+J(Y-A^*A Y)=-W P Y$.

In particular a singular pair $P^*X=\lambda Y,\ PY=\lambda X$, $0\le\lambda<1$, of unit vectors has reflected pair $(VY,-WX)/\sqrt{1-\lambda^2}$ at the identical singular value. The norm and operator identities work also for approximate pairs, with no assumption that the bottom spectral value is attained. Failure thus produces simultaneous singular vectors for the two adjoints, using $Y$ from the unitary polar part of $P^*$ applied to $X$. No assertion of a uniform bound follows just from this symmetry.

<a id="part-reflected-complexes-and-the-order-of-a-frequency-inequality-uniform-over-moving-cuts"></a>

#### (iv) A frequency inequality uniform over moving cuts

Assume now $S_z\le1$. Use either normalized row $R=A$ or $R=A^\circ$, and put $W_R X=P_+(R^{\mathsf T}JX)$. For unit vectors with $h=M_R^*X\to0$ set $m_X(N)=\sum_{j<N}\|X_j\|^2$ for $N\ge1$, using the same definition for any other analytic vector. Then

<a id="equation-reflected-complexes-and-the-order-of-the-a-frequency-inequality-uniform-over-moving"></a>

$$
\boxed{\quad c^2 m_X(N)-o(1)\ \le\ m_{W_R X}(N)\
                     \le\ m_X(N)+o(1)\quad}
\tag{24.4.6}
$$

 uniformly for **all** $N$, with $c$ from [(24.4.2)](#equation-reflected-complexes-and-the-order-of-the-enough-inner-tests-with-a-normalization-2)–[(24.4.3)](#equation-reflected-complexes-and-the-order-of-the-shortening-the-complex). More precisely for the low projection $P_N$, at any fixed $C<\infty$,

<a id="equation-reflected-complexes-and-the-order-of-the-a-frequency-inequality-uniform-over-moving-2"></a>

$$
\sup_{N\ge1}\|P_{\lceil CN\rceil}W_R(I-P_N)X\|=o(1).
\tag{24.4.7}
$$

 The same assertions hold on bounded vectors by normalization. These compare the ordinary, uncompressed Hardy frequencies.

Here are details of the proof. In the target scalar action of either row the vector is singular for the adjoints of the $F_i$, by [(24.4.4)](#equation-reflected-complexes-and-the-order-of-the-shortening-the-complex-2) in the reflected case and by the bounded normalization in the original case. Write $U=M_z,\ T=U^*$. Equation [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) applied with $n=N,D=2N$ gives $\|T^NX\|\le (1+\varepsilon)\|T^{2N}X\|+o_\varepsilon(1)$ uniformly, and $n=0,D=1$ gives the corresponding inequality at 0. It follows that [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3) holds. The same identity, with the slack tending slowly to zero, gives

$$
M_H^*T^NX=U^N T^NX+o(1)
$$

 by applying $T^N$ to the left and comparing norms with $\|T^NX\|$. Thus both pieces at every moving cut are singular for the scalar adjoints. They are singular for $M_R^*$ as well. Indeed apply $M_R^*$ to this approximation and move the adjoint of the target action of $H$ across it as the adjoint of the source action. It has norm at most $1+o(1)$, and $M_R^*T^NX=T^N h$.

For clarity about this last point, [(36.1.7)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) applies to **any** bounded analytic intertwiner $R$ of the scalar actions, whenever the target vector is singular for the scalar adjoints. It gives

<a id="equation-reflected-complexes-and-the-order-of-the-a-frequency-inequality-uniform-over-moving-3"></a>

$$
\big\|R(b)^{\mathsf T}\overline{X(b)}
       -b W_R X(b)-\overline{h(b)}\big\|\le d(b),\qquad
 \Big\|\sup_{b\ \mathrm{in\ a\ fixed\ cone}} d(b)\Big\|_{L^2}=o(1).
\tag{24.4.8}
$$

 Indeed $b W_R X(b)+\overline{h(b)}$ is the Poisson mean of $R^{\mathsf T}\overline X$. To see the bound, take $Q_b$ of [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) and write its target action as $Q$, its source action as $Q'$. Both equal $I$ at $b$. For every constant unit vector $v$, $\mathbb E_b\|(I-Q')v\|^2\le 2\varepsilon$ and the same holds for $Q$, using the containing disk at $1/2$. Insert $Q R=R Q'$ in the mean $\mathbb E_b[X^*R]$ and $Q$ in $\mathbb E_b[X^*]$. In each mean the replacement costs at most $C\varepsilon^{1/3}(\mathbb E_b\|X\|^{3/2})^{2/3}$ by Hölder. In $X^*Q=\sum_i X^*(F_i)_{\rm target}(G_b)_i$ the analytic terms evaluate exactly before and after multiplication by $R$. The other terms cost at most $C_m K_\varepsilon\mathbb E_b\|h_F\|$ in each mean, with $h_F$ the vector of scalar adjoint errors. This proves [(24.4.8)](#equation-reflected-complexes-and-the-order-of-the-a-frequency-inequality-uniform-over-moving-3) by the maximal theorem, choosing the slack slowly.

For $Z=(I-P_N)X$ the weighted sum $\sum r^{2j}\|Z_j\|^2=o(1)$ at $r=\exp(-1/N)$, uniformly by [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3) and the exponentially decreasing weights on successive octaves. Apply [(24.4.8)](#equation-reflected-complexes-and-the-order-of-the-a-frequency-inequality-uniform-over-moving-3) to $Z$ on that circle. The two analytic frequency halves $b W_R Z$ and $\overline{(M_R^*Z)(b)}$ are orthogonal in the angular integral. Consequently the weighted sum for $W_R Z$ is $o(1)$, which gives [(24.4.7)](#equation-reflected-complexes-and-the-order-of-the-a-frequency-inequality-uniform-over-moving-2). Contractivity on $P_NX$ gives the upper bound in [(24.4.6)](#equation-reflected-complexes-and-the-order-of-the-a-frequency-inequality-uniform-over-moving). For the lower bound take $r=\exp(-L/N)$, $L>0$ fixed. By [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3), $\sum r^{2j}\|X_j\|^2=m_X(N)+o_L(1)$ uniformly, splitting off the finitely many adjacent octaves and estimating the two tails. By [(24.4.8)](#equation-reflected-complexes-and-the-order-of-the-a-frequency-inequality-uniform-over-moving-3), the pointwise gap, and the global smallness of $h$,

$$
c^2 m_X(N)\le \sum r^{2j+2}\|(W_RX)_j\|^2+o_L(1)
                 \le m_{W_RX}(N)+e^{-2L}+o_L(1).
$$

 First take the singular limit and then let $L$ increase.

The upper deficit in [(24.4.6)](#equation-reflected-complexes-and-the-order-of-the-a-frequency-inequality-uniform-over-moving) can be expressed as the squared norm of the high frequencies of $W_R P_N X$, up to $o(1)$, by [(24.4.7)](#equation-reflected-complexes-and-the-order-of-the-a-frequency-inequality-uniform-over-moving-2), $M_R^*P_N X=o(1)$ and orthogonal splitting in [(24.4.5)](#equation-reflected-complexes-and-the-order-of-the-exact-reflection). The estimate does not prove that this loss is small uniformly, nor does it preclude two diffuse distributions. Both the non-strict endpoint and exclusion of failure at equality remain open.

<a id="proposition-a-lacunary-obstruction-to-recovering-the-two-exterior-sectors"></a>

### Proposition 24.4.2. A lacunary obstruction to recovering the two exterior sectors

The obstruction below concerns arbitrary symbols. It does not furnish an example of corona failure.

<a id="part-a-lacunary-obstruction-to-recovering-the-the-exact-pair-problem-for-a-homogeneous-test"></a>

#### (i) The exact pair problem for a homogeneous test

Write $z=t,w=tu$, with independent variables $t$ Haar and $u$ of law $\nu=W\,dm$, where $W$ is individually bounded above and below by positive numbers. Let $F=(f_1,f_2)$ be a bidisk algebra row with $\delta\le |F|\le1$ on the closed bidisk. Choose a fixed algebra inverse $G$. Take bounded inverses $H_t,H_z,H_w$ analytic in the indicated variable with the other variable fixed ($u,w,z$ respectively). They have uniform bounds by the disk corona theorem. Weakly measurable choices suffice. Alternatively use a finite cover of the parameter circle, correcting fixed disk solutions on each arc by division by their pairing and partitioning the parameter. Set $N=(-f_2,f_1)^T$ and write

$$
G-H_t=N C,\quad H_z-H_t=N B_z,\quad H_w-H_t=N B_w .
$$

 The coefficients are determinants of solution columns since $\det(H_t,N)=1$. Thus $C$ is analytic in $t$ and the two $B$'s are uniformly bounded. Also $C-B_z=\det(H_z,G)$ is analytic in $z$ and $C-B_w=\det(H_w,G)$ is analytic in $w$. In total slot $n$, $t^n u^k=z^{n-k}w^k$. Consequently for $n\ge0$

<a id="equation-a-lacunary-obstruction-to-recovering-the-two-the-exact-pair-problem-for-a"></a>

$$
C_n=P_{>n}(B_z)_n+P_{<0}(B_w)_n+p_n,\qquad
 p_n\in E_n=\operatorname{span}\{1,u,\ldots,u^n\}.
\tag{24.4.9}
$$

 The projections here are ordinary Haar Fourier projections in $u$.

Let $R$ be the square root of

<a id="equation-a-lacunary-obstruction-to-recovering-the-two-the-exact-pair-problem-for-a-2"></a>

$$
\sum_{n\ge0}{\rm dist}_{L^2(\nu)}^2
   \big(P_{>n}(B_z)_n+P_{<0}(B_w)_n,E_n\big).
\tag{24.4.10}
$$

 It equals the distance of $C$ to the physical Hardy space, by orthogonality in $t$ and completeness of the homogeneous polynomials. Every algebra inverse is $G+N h$ with $h$ in the algebra, by the same determinant identity. The infimum of their weighted norms lies between $\delta R-\|H_t\|_\infty$ and $R+\|H_t\|_\infty$. In particular a uniform bound for [(24.4.10)](#equation-a-lacunary-obstruction-to-recovering-the-two-the-exact-pair-problem-for-a-2) on these symbols is equivalent to uniform **exact Hilbert division of 1** for pairs on this family of weights. This does not identify a necessary criterion for approximate division.

<a id="part-a-lacunary-obstruction-to-recovering-the-arbitrary-bounded-symbols-give-an-unbounded-answer"></a>

#### (ii) Arbitrary bounded symbols give an unbounded answer

For every $d\ge1$ there are a strictly positive polynomial weight of integral one and a trigonometric polynomial $B_z(t,u)$, analytic in $t$ and of norm at most one, such that with $B_w=0$

<a id="equation-a-lacunary-obstruction-to-recovering-the-two-arbitrary-bounded-symbols-give-an-unbounded"></a>

$$
R\ge c\sqrt d.
\tag{24.4.11}
$$

 These symbols even admit a (nonuniformly bounded) $C$ satisfying the indicated three analyticity constraints. The construction does not give the determinant identities with a common corona row.

Fix an integer $L\ge64$ divisible by four, $N_j=L^j$, $n_j=N_j/4$. Use

$$
W_k=\prod_{l=1}^k(1+\tfrac12\cos(N_l\theta)),\quad
 u=e^{i\theta},\quad W_0=1,\quad W=W_d,\quad
 x_j=u^{2n_j}W_d .
$$

 Constant terms factor in products of polynomials of degrees at most two in their respective $u^{N_l}$, since the highest nonzero frequency dominates the sum of the preceding ones. In particular $\int W_k\,dm=1$. The Fourier support of $x_j$ misses $[0,n_j]$. Terms through $j-1$ have displacement at most $N_j/(L-1)$ and each later increment has displacement at least $N_j(1-1/(L-1))$. Thus $u^{2n_j}$ is a unit vector orthogonal to $E_{n_j}$ for the weight $W$. Moreover

<a id="equation-a-lacunary-obstruction-to-recovering-the-two-arbitrary-bounded-symbols-give-an-unbounded-2"></a>

$$
\operatorname{Re}\big(u^{-2n_j}P_{>n_j} x_j\big)
      =W_{j-1}+\tfrac12(W_d-W_{j-1})
      =\tfrac12(W_d+W_{j-1}).
\tag{24.4.12}
$$

 Indeed each later real increment has its positive and negative halves on the two separate sides of the gap after modulation.

There are disjoint measurable sets $D_j$ such that

<a id="equation-a-lacunary-obstruction-to-recovering-the-two-arbitrary-bounded-symbols-give-an-unbounded-3"></a>

$$
\sum_{j=1}^d\int_{D_j}W_{j-1}\,dm\ge c_0d.
\tag{24.4.13}
$$

 To see this, Taylor's theorem on $[-1/2,1/2]$ gives a positive polynomial majorant $1+x/4-c_1 x^2$ for $\sqrt{1+x/2}$ on $[-1,1]$, with an absolute $c_1>0$. Constant term factorization then gives $\int\sqrt{W_iW_j}\,dm\le(1-c_1/2)^{j-i}$ for $i<j$. Select indices $j=1,1+h,\ldots\le d$ with a fixed $h$ so large that the sum of positive powers of $(1-c_1/2)^h$ is at most $1/2$. Partition by the maximizing selected $W_{j-1}$, assigning ties to the first index and leaving the other sets empty. The difference between the sum and the maximum is at most the sum of pairwise minima, bounded in integral by half the number selected. This gives [(24.4.13)](#equation-a-lacunary-obstruction-to-recovering-the-two-arbitrary-bounded-symbols-give-an-unbounded-3).

Now take $B_z=\sum_j t^{n_j} u^{2n_j}\mathbf1_{D_j}(u)$. It has norm at most one. Pair the $j$-th projected coefficient with $u^{2n_j}$ for $W\,dm$, moving the projection to $x_j$ in Haar measure. By [(24.4.12)](#equation-a-lacunary-obstruction-to-recovering-the-two-arbitrary-bounded-symbols-give-an-unbounded-2) the real part is at least $\tfrac12\int_{D_j}W_{j-1}\,dm$. Summing and using Cauchy–Schwarz proves [(24.4.11)](#equation-a-lacunary-obstruction-to-recovering-the-two-arbitrary-bounded-symbols-give-an-unbounded). Convolving the indicators with the same angular Fejér kernel preserves the norm bound by positivity, and for each finite $d$ gives the assertion with polynomials by taking the order high enough. Taking $C_n=P_{>n}(B_z)_n$ at these slots and zero otherwise verifies the three analyticity constraints directly.

The same obstruction applies to smooth compactly supported Fourier multipliers equal to one on $[1.8,2.2]$ and zero outside $(1.5,2.5)$ in the variable $k/n_j$. Their adjoints on $x_j$ recover exactly $u^{2n_j}W_{j-1}$. In particular the failure in this test does not require a sharp edge. A proof based on [(24.4.9)](#equation-a-lacunary-obstruction-to-recovering-the-two-the-exact-pair-problem-for-a) for dense angular supports would have to use extra structure of the two symbols or a different approximation objective.

<a id="proposition-directional-energy-on-all-scales"></a>

### Proposition 24.4.3. Directional energy on all scales (conditional)

Use [(36.1.1)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests)–[(36.1.10)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4), in particular the maximal estimate [(36.1.7)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all). Thus $S_z\le1$ is assumed at the fixed gap and row length, and $x$ ranges over bounded singular sequences in the regular Hilbert tests. Write $p=z,w$ or $zw$ as there, $X\in H^2(W)$ for the Wold function and $\ell=\log(1/|b|^2),\ dA=dx\,dy/\pi$. The dimensions can vary freely.

For every analytic function $v:\mathbb D\to W$ of norm at most one, uniformly including choices depending on the test and on $X$,

<a id="equation-directional-energy-on-all-scales"></a>

$$
\boxed{\quad\int_{\mathbb D}\ell(b)
              |\langle X'(b),v(b)\rangle|^2\,dA(b)=o(1).\quad}
\tag{24.4.14}
$$

 The integral is over the entire disk. In fact a stronger statement holds. Use the coordinates $b=e^{2\pi i(t+iy)}$, $0\le t<1$, and the boxes $B_I=I\times[|I|/2,|I|)$ of dyadic arcs $I$. Use them for $|I|\le1/8$, ignoring the fixed compact disk by [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3). Give the boxes labels as follows. Choose a collection of dyadic stops including all top arcs of length $1/8$, with

$$
\sum_{L\subset I,\ L\ {\rm a\ stop}} |L|\le C_0 |I|.
$$

 On $B_I$ use any fixed unit vector $v_L$ attached to the smallest stop $L$ containing $I$. Then [(24.4.14)](#equation-directional-energy-on-all-scales) holds for the resulting piecewise constant directions, with uniformity at fixed $C_0$. One may also change the directions arbitrarily on a family of boxes of bounded packing by [Lemma 2.7.2](duality-and-the-slice-norm.md#lemma-what-the-slice-estimate-forces). We give a separate argument for the full sum, which need not be over a packing.

<a id="part-directional-energy-on-all-scales-a-scalar-hardy-estimate-at-a-moving-center"></a>

#### (i) A scalar Hardy estimate at a moving center

By [(36.1.7)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) with $g=a(p)$ there is a function $d(b)\ge0$ with nontangential maximal function $d^*$ of $L^2$ norm $o(1)$ for any fixed aperture, such that

<a id="equation-directional-energy-on-all-scales-a-scalar-hardy-estimate-at-a"></a>

$$
\|\mathbb E_b(a X^*)-a(b)X(b)^*\|\le d(b)
                         \qquad(\|a\|_\infty\le1).
\tag{24.4.15}
$$

 Only disk algebra tests are needed here. Choose a constant vector $v$ of norm at most one and put $f(t)=v^*(X(t)-X(b))$. For a disk automorphism $\phi_b$ interchanging zero and $b$, the analytic function $h=f\circ\phi_b$ has

<a id="equation-directional-energy-on-all-scales-a-scalar-hardy-estimate-at-a-2"></a>

$$
\|h\|_{H^q}\le C_q d(b),\qquad 0<q<1.
\tag{24.4.16}
$$

 Indeed the functional $a\mapsto\int a\bar h\,dm$ on the disk algebra has norm at most $d(b)$ by change of variables. Hahn–Banach and the measure representation give a complex measure of that variation bound. Testing on powers and conjugating shows that $h$ is the Cauchy transform of the conjugate measure with kernel $1/(1-t\bar u)$. For a positive summand of mass $M>0$ the transform $H$ has positive real part and $H(0)=M$. Apply the mean value property to $\Re H^q$, which dominates $\cos(\pi q/2)|H|^q$. Decompose the measure into four positive parts with unit complex coefficients to prove [(24.4.16)](#equation-directional-energy-on-all-scales-a-scalar-hardy-estimate-at-a-2).

<a id="part-directional-energy-on-all-scales-a-local-fractional-moment-of-the-square-function"></a>

#### (ii) A local fractional moment of the square function

For an arc $I$ in the grid let $b_I$ be the point at its midpoint and height $|I|$ in the above coordinates. With a fixed $v$ write

$$
e_J(v)=\frac1{|J|}\int_{B_J}\ell |v^* X'|^2\,dA,\qquad
 A_I(v)=\sum_{J\subset I} e_J(v)\mathbf1_J .
$$

 For a fixed $0<q<1$ one has

<a id="equation-directional-energy-on-all-scales-a-local-fractional-moment-of-the"></a>

$$
\int_I A_I(v)^{q/2}dm
                         \le C_q |I| d(b_I)^q.
\tag{24.4.17}
$$

 Use $f,h$ as in [Proposition 24.4.3(i)](#part-directional-energy-on-all-scales-a-scalar-hardy-estimate-at-a-moving-center) with $b=b_I$. On the tent of $I$, $\log(1/|\phi_b(t)|^2)\ge c\,\ell(t)/|I|$. This follows from $1-|\phi_b(t)|^2=(1-|b|^2)(1-|t|^2)/|1-\bar b t|^2$. Consequently Green's identity gives

$$
\int_{\cup_{J\subset I} B_J}\ell |f'|^2 |f|^{q-2}dA
                          \le C_q |I|\|h\|_{H^q}^q .
$$

 For justification apply Green after changing variable by $\phi_b$ to $(|h|^2+\epsilon)^{q/2}$, whose mixed derivative dominates $(q/2)^2(|h|^2+\epsilon)^{q/2-1}|h'|^2$, then take limits. The zero function is treated separately.

For $\eta\in I$, set $M_I(\eta)= \sup_{J\subset I,\ \eta\in J}\sup_{t\in B_J}|f(t)|$. Then $\int_I M_I^q dm\le C_q |I|\|h\|_{H^q}^q$. In fact $\phi_b$ takes the indicated truncated cones to cones of fixed aperture at $\phi_b(\eta)$, by the difference formula and $|1-\bar b t|,|1-\bar b\eta|\asymp |I|$. The boundary change of measure uses $P_b\asymp1/|I|$ on $I$. For $h$ the maximal bound follows by applying the ordinary $L^2$ maximal theorem to the Poisson majorant of $|h|^{q/2}$. Here $h\in H^2$ individually, so the majorant follows by subharmonicity and radial convergence.

In $A_I(v)$ insert $|f|^{q-2}$ in each integral, compensating outside the sum by $M_I^{2-q}$ as an upper bound. The integral of the modified sum is bounded by the Green estimate. Hölder with exponents $2/(2-q),2/q$ proves [(24.4.17)](#equation-directional-energy-on-all-scales-a-local-fractional-moment-of-the) by [(24.4.16)](#equation-directional-energy-on-all-scales-a-scalar-hardy-estimate-at-a-2).

<a id="part-directional-energy-on-all-scales-summing-with-changing-directions"></a>

#### (iii) Summing with changing directions

Let $e_J=e_J(v_{L(J)})$, with $L(J)$ the last stop, and $A_I=\sum_{J\subset I} e_J\mathbf1_J$. By subadditivity at power $r=q/2$, split this sum by labels and enlarge each group to a whole subtree with the group's fixed direction. For the group inherited at $I$ use the entire subtree of $I$; for each proper stop use its own subtree. Then [(24.4.17)](#equation-directional-energy-on-all-scales-a-local-fractional-moment-of-the) gives

<a id="equation-directional-energy-on-all-scales-summing-with-changing-directions"></a>

$$
\int_I A_I^r dm\le C_q\left(|I|d(b_I)^q+
            \sum_{L\subsetneq I,\ L\ {\rm stop}}|L|d(b_L)^q\right)
              \le C_{q,C_0}\int_I (d^*)^q dm .
\tag{24.4.18}
$$

 Indeed $d(b_L)\le\inf_L d^*$ with a fixed aperture. Integrate the packing inequality on maximal subintervals with this infimum above each level. This avoids a sum of conditional second moments over an arbitrarily deep chain.

For clarity, [(24.4.18)](#equation-directional-energy-on-all-scales-summing-with-changing-directions) controls the first moment as well. On the top arcs put $A=\sum_J e_J\mathbf1_J$, $Z=(M_{\rm dyad}((d^*)^q))^{1/r}$. Work first with a finite depth. Stop when the successive partial sum starting at the top first exceeds $\lambda>0$. On a stopping arc $I$ the earlier partial sum is at most $\lambda$. If $I$ contains a point with $Z\le\tau\lambda$, [(24.4.18)](#equation-directional-energy-on-all-scales-summing-with-changing-directions) bounds the measure on $I$ where $A_I>\lambda$ by $C\tau^r |I|$. It follows that

$$
m(A>2\lambda)\le m(Z>\tau\lambda)
                                    +C\tau^r m(A>\lambda).
$$

 Integrate and choose $\tau$ fixed and small. The maximal theorem at exponent $1/r>1$ and monotone convergence yield

<a id="equation-directional-energy-on-all-scales-summing-with-changing-directions-2"></a>

$$
\sum_J |J|e_J=\int A\,dm
                  \le C_{q,C_0}\int (d^*)^2dm=o(1).
\tag{24.4.19}
$$

 This proves the piecewise constant assertion with a bound depending only on the packing constant.

<a id="part-directional-energy-on-all-scales-consequences-and-limitation"></a>

#### (iv) Consequences and limitation

For analytic $v$ of norm at most one, the dyadic stopping argument of [§18.5(ix)](selection-composition-and-retractions.md#subsection-changing-local-solutions-the-pointwise-bound-stays-fixed), [(18.5.11)](selection-composition-and-retractions.md#equation-changing-local-solutions-the-pointwise-bound-stays-fixed-3)–[(18.5.13)](selection-composition-and-retractions.md#equation-changing-local-solutions-stopping-intervals-and-exceptional-boxes-2) gives, at fixed tolerance $\epsilon$, a packing of stops on which the last boundary means approximate $v$ within $\epsilon$, outside an exceptional packing. It uses Hilbert space martingale orthogonality, with no dimension factor. Use [(24.4.19)](#equation-directional-energy-on-all-scales-summing-with-changing-directions-2), [Lemma 2.7.2](duality-and-the-slice-norm.md#lemma-what-the-slice-estimate-forces) on the exceptional packing, and $\int\ell\|X'\|^2dA\le\|X\|^2$, then let $\epsilon\downarrow0$. This gives [(24.4.14)](#equation-directional-energy-on-all-scales). The same reasoning applies to directions given by a uniformly continuous function, with a common modulus, of any bounded analytic Hilbert space observation.

More generally if $R(b):W\to E$ has Hilbert–Schmidt norm at most one and is analytic in that Hilbert norm, then

<a id="equation-directional-energy-on-all-scales-consequences-and-limitation"></a>

$$
\int\ell\|R(b)X'(b)\|^2\,dA=o(1).
\tag{24.4.20}
$$

 Approximate by fixed Hilbert–Schmidt operators on the labels as above. On each label keep only the largest $k$ singular values. The operator norm of what is discarded is at most $1/\sqrt{k+1}$. Apply [(24.4.19)](#equation-directional-energy-on-all-scales-summing-with-changing-directions-2) for each of the $k$ right singular vector lists, then let $k\to\infty$ and the approximation tolerance decrease. In particular a nonzero singular sequence has vanishing normalized derivative energy in any bounded number of such directions, even chosen from the data. The estimate does not apply directly to $A_F(b)^*$ with its operator norm bound and unrestricted rank. No strictness conclusion follows yet.

<a id="proposition-normalized-directions-and-the-boundary-distribution-of-energy"></a>

### Proposition 24.4.4. Normalized directions and the boundary distribution of energy (conditional)

Assume the hypotheses of [Proposition 24.4.3](#proposition-directional-energy-on-all-scales), in particular the non-strict endpoint and a bounded singular sequence. Work with the same Wold functions $X$. No pointwise bound on $X$ is assumed.

<a id="part-normalized-directions-and-the-boundary-distribution-a-normalization-estimate"></a>

#### (i) A normalization estimate

Suppose $V(b):W\to W\otimes E$ is an arbitrary analytic contraction and write $V_i(b)$ for its components. Then

<a id="equation-normalized-directions-and-the-boundary-distribution-of-a-normalization-estimate"></a>

$$
\boxed{\quad\int_{\mathbb D}\ell\sum_i
       \frac{|\langle X',V_i X\rangle|^2}{\|X\|^2}\,dA=o(1).\quad}
\tag{24.4.21}
$$

 Set the integrand to zero at zeros of $X$. In particular $H=\|X\|$ has

<a id="equation-normalized-directions-and-the-boundary-distribution-of-a-normalization-estimate-2"></a>

$$
\int\ell|\nabla H|^2\,dA=o(1).
\tag{24.4.22}
$$

 Indeed away from zeros $|\nabla H|^2=|X^*X'|^2/\|X\|^2$.

Choose the scalar outer function $f$ with $|f|=(1+\|X\|^2)^{1/2}$ on the boundary. It has uniformly bounded $H^2$ norm and $1/f$ is bounded by one. Thus $a=X/f$ is an analytic vector of norm at most one. We use the bound

<a id="equation-normalized-directions-and-the-boundary-distribution-of-a-normalization-estimate-3"></a>

$$
\int_{\|a\|\le\tau}\ell\|X'\|^2dA\le C\tau
                            \qquad (0<\tau<1).
\tag{24.4.23}
$$

 In fact $\partial\bar\partial(\|a\|^2+\epsilon)^{1/2}\ge \|a'\|^2/(4\sqrt{\|a\|^2+\epsilon})$. Applying Green at each disk center and letting $\epsilon\downarrow0$ shows that $(1-|b|)\|a'\|^2/\|a\|\,dA$ is Carleson with bounded constant. Use the Green lower bound on each tent as in [(24.4.17)](#equation-directional-energy-on-all-scales-a-local-fractional-moment-of-the). With $\ell$ in place of $1-|b|$ this is still true, by the center-zero Green bound on the compact interior. Integrate against $|f|^2$ and use $X'=fa'+f'a$ to obtain [(24.4.23)](#equation-normalized-directions-and-the-boundary-distribution-of-a-normalization-estimate-3), with the identically zero case immediate.

On $\{\|a\|>\tau\}$ bound the left integral in [(24.4.21)](#equation-normalized-directions-and-the-boundary-distribution-of-a-normalization-estimate) by $\tau^{-2}\int\ell\sum_i|\langle X',V_i a\rangle|^2dA$. The columns $V_i a$ form a Hilbert–Schmidt operator of norm at most one analytic in that norm. The adjoint acts on $X'$. The proof of [(24.4.20)](#equation-directional-energy-on-all-scales-consequences-and-limitation) applies also to the adjoint of an analytic Hilbert–Schmidt contraction, by approximating the original operator and then taking adjoints label by label. This gives $o_\tau(1)$ for fixed $\tau$. On the complement the integrand is dominated by $\ell\|X'\|^2$ by contractivity. Use [(24.4.23)](#equation-normalized-directions-and-the-boundary-distribution-of-a-normalization-estimate-3) and then decrease $\tau$.

One can replace $V_i X$ in [(24.4.21)](#equation-normalized-directions-and-the-boundary-distribution-of-a-normalization-estimate) by any analytic array $Y_i$ satisfying $\sum_i\|Y_i(b)\|^2\le\|X(b)\|^2$ everywhere, since the argument needs only the bound for $Y_i/f$ and the pointwise domination on the small set. Analogous extensions hold for arrays given by a common uniformly continuous function of bounded analytic Hilbert observations after normalization.

<a id="part-normalized-directions-and-the-boundary-distribution-a-uniform-poisson-formula-in-norm"></a>

#### (ii) A uniform Poisson formula in norm

For every analytic self-map $\phi$ of the disk with $\phi(0)=0$ put $Z=X\circ\phi$. Then, uniformly in these maps,

<a id="equation-normalized-directions-and-the-boundary-distribution-of-a-uniform-poisson-formula-in-norm"></a>

$$
\boxed{\quad\left\|\|Z(\eta)\|^2-
      \int_{\mathbb D}\ell(b) P_b(\eta)\|Z'(b)\|^2dA(b)
          \right\|_{L^1(dm(\eta))}=o(1).\quad}
\tag{24.4.24}
$$

 The square on the first term is the boundary norm squared, and there is no square on the $L^1$ error. This includes every concentric circle with its own rescaled Poisson kernel, via $\phi(b)=r b$. It is a uniform norm estimate for the separate choices.

Indeed $Z$ has bounded Hardy norm by subordination. The left integral of [(24.4.22)](#equation-normalized-directions-and-the-boundary-distribution-of-a-normalization-estimate-2) with $Z$ substituted is no larger than for $X$. For nonconstant $\phi$, the area change of variables uses $\sum_{\phi(t)=b}\ell(t)\le\ell(b)$ for $b\ne0$, counting multiplicities. This follows from Jensen's formula on the bounded disk map $(b-\phi)/(1-\bar b\phi)$ at zero. The constant case is immediate.

Test against any real boundary function of norm at most one, with Poisson extension $u$. Use Green for $u\|Z\|^2$. The term with $\partial\bar\partial\|Z\|^2$ is exactly $\int\ell u\|Z'\|^2dA$. The center term is bounded by $\|X(0)\|^2=o(1)$. The remaining term is bounded in modulus by

$$
C\left(\int\ell\|Z\|^2|\nabla u|^2dA\right)^{1/2}
     \left(\int\ell|\nabla\|Z\||^2dA\right)^{1/2}=o(1).
$$

 The first factor is uniformly bounded. Apply the Green argument for Carleson measures from [Proposition 24.4.4(i)](#part-normalized-directions-and-the-boundary-distribution-a-normalization-estimate) to $u^2$, then the scalar embedding coordinatewise. These bounds also justify taking radii up to one, using radial Hardy convergence and bounded a.e. convergence for $u$ on the boundary. Take the supremum of the pairings to prove [(24.4.24)](#equation-normalized-directions-and-the-boundary-distribution-of-a-uniform-poisson-formula-in-norm).

For the original $\phi(b)=b$, and any scalar disk row $a$ of pointwise norm at most one, put $Y=M_{a(p)}^*X$. Then

<a id="equation-normalized-directions-and-the-boundary-distribution-of-a-uniform-poisson-formula-in-norm-2"></a>

$$
\left\|\|Y(\eta)\|^2-
      \int_{\mathbb D}\ell(b) P_b(\eta)|a(b)|^2
                                      \|X'(b)\|^2dA(b)\right\|_1=o(1).
\tag{24.4.25}
$$

 Indeed $Y$ is singular collectively, by adjoint commutation and the array norm. Use [(24.4.24)](#equation-normalized-directions-and-the-boundary-distribution-of-a-uniform-poisson-formula-in-norm) on the direct sum, and replace $Y'$ by the array $\bar a X'$ using [(36.1.9)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3) and Cauchy–Schwarz. The estimates on amplified singular sequences follow either by running the scalar disk argument with the enlarged multiplicity or by squared summation of the uniform singular-sequence bounds. For $a(t)=t^N$, [(24.4.25)](#equation-normalized-directions-and-the-boundary-distribution-of-a-uniform-poisson-formula-in-norm-2) gives the angular distribution of the squared norm of the tail at **every moving cutoff**, with the weight $|b|^{2N}$ in the integral. The angular variable is the chosen Wold coordinate. This does not identify a pointwise distribution in both physical coordinates.

Neither [(24.4.22)](#equation-normalized-directions-and-the-boundary-distribution-of-a-normalization-estimate-2) nor [(24.4.24)](#equation-normalized-directions-and-the-boundary-distribution-of-a-uniform-poisson-formula-in-norm) eliminates motion of the vector in its many directions. The operator-norm difficulty in [(36.1.15)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-the-remaining-operator-derivative-and-a) is unresolved.

<a id="proposition-a-frequency-obstruction-for-row-moments"></a>

### Proposition 24.4.5. A frequency obstruction for row moments

This is a limitation on a proposed extension of [(11.6.21)](semigroup-curves-and-concentrated-measures.md#equation-approximation-when-the-row-has-few-conditional-result). It also applies to the exact weight and semigroup conditions of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies). The rows here have elementary uniformly bounded inverses in the required full algebra.

<a id="part-a-frequency-obstruction-for-row-moments-rows-and-the-restricted-question"></a>

#### (i) Rows and the restricted question

Fix $0<a<1$, put $\beta_a(u)=(a-u)/(1-au)$, and take coprime integers $1\le M<D$. Write $u=w^D$ and

$$
F(z,w)=2^{-1/2}\big(w^M,\beta_a(u)\big).
$$

 The parent gap is at least $a/(2\sqrt2(1+a))$ since $|w|^M<a/2$ implies $|u|<a/2$. The supremum of the row norm is one. An inverse is

<a id="equation-a-frequency-obstruction-for-row-moments-rows-and-the-restricted-question"></a>

$$
(\sqrt2/a)(w^{D-M},1-au)^{\mathsf T}.
\tag{24.4.26}
$$

 Use the probability $P_a(w^D)\,dm(w)$, where $P_a$ is Poisson at $a$. All positive row moments with exponent of the first entry less than $D$ vanish. Indeed the rotations at fixed $u$ kill a nonzero exponent below $D$, and $\beta_a(a)=0$ kills the remaining moments. Identity [(24.4.26)](#equation-a-frequency-obstruction-for-row-moments-rows-and-the-restricted-question) needs an additional frequency.

For $0\le R<D$ allow a column whose $z$ frequencies are arbitrary nonnegative integers, with all $w$ frequencies in

$$
\Lambda_R=\{\ell+iM+jD:0\le\ell\le R,\ i,j\ge0\}
$$

 and take the $L^2$ closure. Thus all analytic powers of the row and $u$, even with arbitrary analytic $z$ coefficients, multiplied by any of $1,w,\ldots,w^R$, are available. Let

$$
h=\min\{k\ge1:\ kD=iM+\ell,\quad i\ge1,\quad 0\le\ell\le R\}.
$$

 In particular $1\le h\le M$. For product Haar in $z$ times the above probability in $w$, we have the two exact formulas

<a id="equation-a-frequency-obstruction-for-row-moments-rows-and-the-restricted-question-2"></a>

$$
\sup_{\|G\|_2\le1}\left|\int FG\right|=a^h/\sqrt2,\qquad
 \min_{FG=1}\|G\|_2^2=4a^{-2h}-2
\tag{24.4.27}
$$

 in this restricted class.

In fact, project onto functions of $u$. The conditional expectations of $w^M G_1$ and $G_2$ belong respectively to $u^h H$ and $H$, where $H=H^2(P_a\,dm)$. Each projection is contractive and the ranges lift isometrically, by multiplying by $w^{hD-M}$ for the first column entry and using functions of $u$ for the second. Thus for every budget the exact reduced problem is to approximate 1 by $(u^h A+\beta_a B)/\sqrt2$ with squared cost $\|A\|_H^2+\|B\|_H^2$. Multiplication by $u$ and by $\beta_a$ is isometric. Expectation evaluates at $a$, with norm one. This gives the first formula. Exact solution forces $A(a)=\sqrt2/a^h$ and

$$
\|B\|_H^2=\|\sqrt2-u^h A\|_H^2=\|A\|_H^2-2.
$$

 Take $A$ constant for equality. The resulting quotient for $B$ is analytic across $a$. This proves the second formula.

<a id="part-a-frequency-obstruction-for-row-moments-a-macroscopic-frequency-is-needed"></a>

#### (ii) A macroscopic frequency is needed

Take $M=F_{n-1}, D=F_n$, where $F_0=0,F_1=1$ are Fibonacci numbers and $n\ge4$. There are absolute $c,C>0$ such that

<a id="equation-a-frequency-obstruction-for-row-moments-a-macroscopic-frequency-is-needed"></a>

$$
cD/(R+1)\ \le\ h\ \le\ CD/(R+1).
\tag{24.4.28}
$$

 For the lower bound let $\alpha=(\sqrt5-1)/2$. We have $|M/D-\alpha|\le1/D^2$ by the convergent identity. At $kD=iM+\ell$, $0\le\ell\le R$, if $i>D$ the desired estimate follows at once. Otherwise $0\le k/i\le2$ and

$$
1/(4i^2)\le|\alpha-k/i|\le D^{-2}+R/(Di).
$$

 The first inequality follows by factoring $x^2+x-1$ at $k/i$. Thus $i\ge D/(4(R+1))$, and $k\ge i/2$. For the upper bound take $R=0$ separately. For $R\ge1$ use the least positive even $j\le n$ with $F_{n-j}\le R$. Then $F_j M+F_{n-j}=F_{j-1}D$ by the Fibonacci addition formula. If $j>2$, $R+1\le F_{n-j+2}$, so $F_{j-1}(R+1)\le F_n$ by the same addition formula. The case $j=2$ has $h=1$.

For $R=o(D)$ the restricted error at every fixed budget $K$ therefore tends to one, since it is at least $1-Ka^h/\sqrt2$. This statement uses an actual $L^2$ budget on the law. It does not impose a coefficient norm on an auxiliary algebra.

<a id="part-a-frequency-obstruction-for-row-moments-the-same-obstruction-for-inherited-concentrated-densities"></a>

#### (iii) The same obstruction for inherited concentrated densities

Let $p_b(u)=\sum_{|k|\le b} a^{|k|}u^k$, taking $b$ so large that $(1-\eta)P_a\le p_b\le(1+\eta)P_a$, $0<\eta<1/2$. Let $H_J$ be the mean-one Fejér kernel of degree $J$, mixed with proportion $1/(J+1)$ of the constant 1. Choose integers

$$
L>\max(bD,hD),\qquad N>JL+\max(bD,hD)+J+1 .
$$

 On the torus and then on the curve of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) use

<a id="equation-a-frequency-obstruction-for-row-moments-the-same-obstruction-for-inherited-concentrated"></a>

$$
\rho=p_b(w^D)\,H_J(z/w^L),\qquad d\nu=\rho\,d\tau_N .
\tag{24.4.29}
$$

 The parent density has integral one and belongs to $\mathcal P_z$. Every strictly negative $z$ frequency has strictly positive $w$ frequency. Both degrees are below $N$, so the curve law also lies in $\mathcal P_z$ by the frequency calculation of [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice). For any fixed envelope tending to infinity we may further increase $N$ to place the two degrees and both density bounds within that envelope.

For the norm calculation first replace $p_b$ by $P_a$, keeping $H_J$ and the curve. This comparison probability need not be a slice law. Given $w$, the unweighted curve has uniform conditional distribution on $z^{N+1}=w^N$, and the multiplier $H_J(z/w^L)$ has conditional mean one. Its conditional moment of order $q\ge0$ is a sum of terms

$$
\widehat H_J(r)w^{sN-rL},\quad |r|\le J,\quad
                        q+r=s(N+1).
$$

 At $q=0$ only the constant occurs. At $q>0$, $s=0$ gives exponent $qL$ and $s\ge1$ gives exponent at least $N-JL$. Both exceed $hD$. Consequently conditional projection to $u$ still gives the same two spaces with the same isometric lifts as before. This proves [(24.4.27)](#equation-a-frequency-obstruction-for-row-moments-rows-and-the-restricted-question-2) for the comparison probability, including closures of the restricted polynomials on the curve. Distinct torus monomials need not be independent on the curve for this argument.

Returning to $\nu$, equivalence of the norms preserves the closed spaces. Its minimum squared exact cost lies between $1-\eta$ and $1+\eta$ times the second number in [(24.4.27)](#equation-a-frequency-obstruction-for-row-moments-rows-and-the-restricted-question-2). Its restricted error is bounded below by

<a id="equation-a-frequency-obstruction-for-row-moments-the-same-obstruction-for-inherited-concentrated-2"></a>

$$
\sqrt{1-\eta}-K a^h/\sqrt2 .
\tag{24.4.30}
$$

 Hence the obstruction holds with $\eta\to0,\ R=o(D)$ and $J\to\infty$. These examples escape the uniform cell tail assumption [(11.1.10)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-the-order-of-the-choices-2). Indeed the unweighted variable $z/w^L$ is Haar on the curve since $N-L(N+1)\ne0$. The kernels $H_J$ tend to zero in Haar probability, and the other factor is uniformly bounded above. For fixed $T$, $\int_{\rho\le T}\rho\,d\tau_N\le\int\min(\rho,T)d\tau_N\to0$. Each conditional cell has one atom of mass $\rho/N$. All unrestricted budgets in [(24.4.26)](#equation-a-frequency-obstruction-for-row-moments-rows-and-the-restricted-question) remain uniform.

The same calculation also shows that the conditional row moments of bounded positive degree can be made uniformly small at fixed $z$ by taking $L$ and then $N$ sufficiently large. Indeed first uniformly approximate the finitely many row powers by polynomials in $w$. At each fixed $z$ all nonconstant $H_J$ terms then disappear under the $w$ average if $L$ exceeds the resulting bandwidth including $bD$. Taking $N$ larger than the final bandwidth gives the same average over the roots. The error is bounded by the uniform polynomial error plus the error from replacing $P_a$ by $p_b$.

This excludes a uniform extension based just on augmenting the row moments by sublinear initial frequencies in one coordinate. It does not restrict the allowed columns of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) itself.

<a id="proposition-separated-fourier-rectangles-for-the-singular-tests"></a>

### Proposition 24.4.6. Separated Fourier rectangles for the singular tests (conditional)

Conditional proof under $S_z(m,\delta)\le1$ and failure at that same pair. This is a frequency version of the change of test in [Proposition 25.4.8](stopped-histories-and-physical-laws.md#proposition-dyadic-rectangles-before-and-after-each-label). Its compression and its orders differ from [Proposition 24.3.1](#proposition-ordered-conditional-samples-on-alternating-trees). The two variables in one sample need not have Haar marginals. We give the argument directly with [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent).

<a id="part-separated-fourier-rectangles-for-the-singular-statement"></a>

#### (i) Statement

Let $F$ be a sequence of algebra rows with $\delta\le |F|\le1$ on the **closed bidisk** and let $\mu$ be probabilities with trigonometric polynomial densities and

<a id="equation-separated-fourier-rectangles-for-the-singular-tests-statement"></a>

$$
d=\sup_{\|G\|_\infty\le1}\left|\int FG\,d\mu\right|\to0
\tag{24.4.31}
$$

 for algebra columns. Under failure such examples exist by norming an inverse as in [Proposition 25.2.4(iv)](stopped-histories-and-physical-laws.md#part-fourier-mass-on-algebraic-curves-both-coordinates-in-the-dual-problem) and smoothing, or by [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). Keep each parent unchanged. For any **fixed** $k\ge2$ there are finite positive measures $\sigma_{ij}$, $1\le i,j\le k$, summing to a probability $\sigma$, and integers

<a id="equation-separated-fourier-rectangles-for-the-singular-tests-statement-2"></a>

$$
0=L_1<D_1<L_2<D_2<\cdots<L_k<D_k,\qquad
              D_i/L_{i+1}=o(1)\quad (i<k),
\tag{24.4.32}
$$

 and independently chosen $L'_j,D'_j$ for $w$, with the following properties.

- The density of $\sigma_{ij}$ is a nonnegative trigonometric polynomial with degrees at most $(D_i,D'_j)$. Masses $p_{ij}$ have each row sum and each column sum $1/k+o(1)$. The joint table is not specified.

- We have

  <a id="equation-separated-fourier-rectangles-for-the-singular-tests-statement-3"></a>

  $$
  \sup_{\|g\|_\infty\le1,\ g\in A}\left|\int g\,d(\sigma-\mu)\right|=o(1),
   \qquad
   \sup_{\substack{\|G\|_\infty\le1\\ z^{L_i}w^{L'_j}G\in A^m}}
                      \left|\int FG\,d\sigma_{ij}\right|=o(1).
  \tag{24.4.33}
  $$

   The shifts are simultaneous. There are measurable labels recovering the cell from its physical sample with total error probability $o(1)$. The labels can be tested by bounded algebra functions close to real indicators in second mean.

- With a probability $\Lambda\ge(1-o(1))\sigma$ and $\|\Lambda-\sigma\|_{\rm TV}=o(1)$ we have

  <a id="equation-separated-fourier-rectangles-for-the-singular-tests-statement-4"></a>

  $$
  \sup_{\substack{\|G\|_{L^2(\Lambda)}\le1\\ z^{L_i}w^{L'_j}G\in A^m}}
                     \left|\int FG\,d\sigma_{ij}\right|=o(1).
  \tag{24.4.34}
  $$

   Here $\Lambda$ is common to the cells. It may have additional frequencies. This extra measure in the budget is important.

All statements hold along one sequence with $k\to\infty$ sufficiently slowly, even with the errors in the fixed-grid assertions multiplied by any prescribed finite function of $k$. In particular the sum of the errors over all cells tends to zero with that choice. There is no rate relative to the degrees.

<a id="part-separated-fourier-rectangles-for-the-singular-global-thresholds-on-the-original-law"></a>

#### (ii) Global thresholds on the original law

In one coordinate choose for each $n\ge1$ analytic masks

<a id="equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law"></a>

$$
q_n\in z^{B n} A,\qquad z^n(1-q_n)=FJ_n,\qquad
  \sup_n\operatorname{dist}(q_n,[0,1])+d\sup_n\|J_n\|_\infty=o(1),
                   \qquad B\to\infty .
\tag{24.4.35}
$$

 The distance is uniform on the torus. For each fixed integer $B$ and designated accuracy use first the polynomial of [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent), then [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with $D=(B+1)n$ and sufficiently small slack. Apply the polynomial to the residual after removing $z^n$, factoring $1-h(v)$ by $1-v$. This uses costs depending on the two fixed parameters, uniformly in $n,F$. Take the parameters slowly since $d\to0$. Use the same parameters in either direction. Set $q_0=1$.

For $n\le Bm,\ m,n\ge1$, the product $q_m(1-q_n)$ is a row pairing with a column of norm at most $2\sup\|J_n\|_\infty$, by cancellation. It is within $o(1)$ of the real segment. Thus

<a id="equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law-2"></a>

$$
\int|q_m(1-q_n)|\,d\mu=o(1)
\tag{24.4.36}
$$

 uniformly over these indices. The diagonal case proves that $q_n$ is within $o(1)$ in second norm of the indicator $H_n=\mathbf1_{\Re q_n>1/2}$. For example first project onto the real segment and use $\min(t,1-t)\le2t(1-t)$. The indicators are decreasing up to $o(1)$ in mass, with symmetric difference of mass $o(1)$ for indices within factor $B$. Also $H_1=1$ up to $o(1)$ in mass. Indeed one may construct a comparison $q_*\in zA$ with $1-q_*=FJ_*$, the same range and slow budget properties by [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) at $n=0$. It is close to one in first mean by [(24.4.31)](#equation-separated-fourier-rectangles-for-the-singular-tests-statement), and $q_*(1-q_1)$ has vanishing first mean as above. Finally for $Bn$ larger than the first degree of the density, $\int q_n\,d\mu=0$, so $\int H_n\,d\mu=o(1)$. Both extreme assertions have symmetric versions.

For each $i<k$ let $N_i$ be the first positive integer for which $\mu(H_{N_i})\le1-i/k$. Then $\mu(H_{N_i})=1-i/k+o(1)$ by the adjacent-index estimate. The ratios $N_{i+1}/N_i$ exceed $B$ eventually. Choose $L_{i+1}=\lfloor\sqrt B\rfloor N_i$ and $D_i=\lceil B^{1/4}\rceil N_i$. At the last upper endpoint take any $N_k>L_k$ with $B N_k$ above the degree, and define $D_k$ in the same way. Use primes for the other coordinate. Let $I_i$ indicate the first index where $H_{N_i}$ is zero, with the last bin taking the remainder. Then

<a id="equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law-3"></a>

$$
I_i=q_{L_i}(1-q_{N_i})+o_{L^2(\mu)}(1).
\tag{24.4.37}
$$

 This follows from the finitely many nesting and comparison estimates, with $L_1=0$. In particular $I_i q_{N_i}=o_{L^2}(1)$, $I_i(1-q_{L_i})=o_{L^2}(1)$. Each product $I_i I'_j$ is approximated in second mean by the product $A_{ij}$ of the two analytic right sides, bounded in uniform norm and within uniform $o(1)$ of $[0,1]$. Define $\nu_{ij}=I_i I'_j\mu$. Its mass table satisfies the required marginal bounds.

<a id="part-separated-fourier-rectangles-for-the-singular-smoothing-without-losing-the-negative-shifts"></a>

#### (iii) Smoothing without losing the negative shifts

Write $\mathcal B_{ij}=z^{-L_i}w^{-L'_j} A$ with the uniform norm on the torus. The notation records the allowed negative powers. First the shifted row pairing in [(24.4.33)](#equation-separated-fourier-rectangles-for-the-singular-tests-statement-3) holds for $\nu_{ij}$. Replace its weight by $A_{ij}q_{L_i}q'_{L'_j}$ in first mean. The two high factors cancel all the allowed negative powers and [(24.4.31)](#equation-separated-fourier-rectangles-for-the-singular-tests-statement) applies. Moreover

<a id="equation-separated-fourier-rectangles-for-the-singular-tests-smoothing-without-losing-the-negative-shifts"></a>

$$
\sup_{\substack{g\in\mathcal B_{ij},\ \|g\|_\infty\le1\\
                \text{all first indices of }g\ \ge N_i}}
               \left|\int g\,d\nu_{ij}\right|=o(1),
\tag{24.4.38}
$$

 and likewise in the other coordinate. In this case replace the weight by $A_{ij}q'_{L'_j}(1-q_{N_i})$, use $z^{N_i}(1-q_{N_i})=FJ_{N_i}$, and apply [(24.4.31)](#equation-separated-fourier-rectangles-for-the-singular-tests-statement). The cost is at most a fixed multiple of $d\sup_n\|J_n\|_\infty$ plus a vanishing error. The Fourier support divisibility assertions follow by uniform polynomial approximation or Fejér means after shifting.

Let $T_D$ be positive Fejér averaging of degree $D$ in the first variable. Uniformly on the unit ball of $\mathcal B_{ij}$,

$$
\left|\int (I-T_{D_i})g\,d\nu_{ij}\right|=o(1).
$$

 Indeed split $g$ by a smooth cutoff equal to one through absolute frequency $N_i$ and zero from $2N_i$, with bounded convolution norm. The high part and its Fejér average satisfy [(24.4.38)](#equation-separated-fourier-rectangles-for-the-singular-tests-smoothing-without-losing-the-negative-shifts), since $L_i<N_i$. For the low part the uniform error tends to zero by the circle Bernstein inequality and $D_i/N_i\to\infty$. Explicitly split the Fejér integral at angular distance $(D_i N_i)^{-1/2}$, bounding translation on the inside by $C\sqrt{N_i/D_i}$ and the kernel mass outside by that same order. The other variable is just a parameter. Now use the analogous proof in $w$ and the contraction of Fejér averaging on the shifted spaces. With

$$
\sigma_{ij}=T_{D_i}T'_{D'_j}\nu_{ij}
$$

 we obtain the stronger comparison

<a id="equation-separated-fourier-rectangles-for-the-singular-tests-smoothing-without-losing-the-negative-shifts-2"></a>

$$
\sup_{g\in\mathcal B_{ij},\,\|g\|_\infty\le1}
       \left|\int g\,d(\sigma_{ij}-\nu_{ij})\right|=o(1).
\tag{24.4.39}
$$

 Apply this to $FG$ and to analytic tests to obtain [(24.4.33)](#equation-separated-fourier-rectangles-for-the-singular-tests-statement-3). Positivity and degree bounds are immediate. For every $a,b$, the analytic function $A_{ab}$ has second mean distance $o(1)$ from the scalar $\mathbf1_{(a,b)=(i,j)}$ on $\sigma_{ij}$. Apply [(24.4.39)](#equation-separated-fourier-rectangles-for-the-singular-tests-smoothing-without-losing-the-negative-shifts-2) to the **square** of the difference and use the uniform imaginary-part bound. Maximizing the real parts with fixed tie breaking recovers a cell as asserted. No variation comparison between $\nu_{ij}$ and $\sigma_{ij}$ is needed.

For [(24.4.34)](#equation-separated-fourier-rectangles-for-the-singular-tests-statement-4), use Hahn–Banach on the shifted column subspace for each pairing, and represent it on continuous columns by a vector measure of variation at most the corresponding error $e_{ij}$ of [(24.4.33)](#equation-separated-fourier-rectangles-for-the-singular-tests-statement-3). Add the variations to $\sigma$ and normalize by $1+\sum e_{ij}$ to form $\Lambda$. Cauchy–Schwarz gives the bound $\sqrt{e_{ij}(1+\sum e_{ab})}$. This also proves the diagonal assertion by fixing each grid and all required tolerances before taking the sequence index sufficiently large.

<a id="part-separated-fourier-rectangles-for-the-singular-balanced-powers-on-independent-pairs"></a>

#### (iv) Balanced powers on independent pairs

On $h$ independent pairs use Laurent polynomials in $(z_l,w_l)_{1\le l\le h}$ whose monomials satisfy

<a id="equation-separated-fourier-rectangles-for-the-singular-tests-balanced-powers-on-independent-pairs"></a>

$$
\sum_l a_l\ge0,\qquad\sum_l b_l\ge0
\tag{24.4.40}
$$

 for the respective powers. There is no bound on any degree in absolute value. Thus one can use arbitrary continuous functions of the phase ratios, together with analytic functions of the first pair. For fixed $h$, consider the unnormalized joint measure corresponding to the first sample having **strictly larger bin indices in both axes** than every other sample,

$$
\Theta=\sum_{i,j}\sigma_{ij}\otimes
               \left(\sum_{a<i,\, b<j}\sigma_{ab}\right)^{\otimes(h-1)}.
$$

 For $h=1$ use $\Theta=\sigma$. We have

<a id="equation-separated-fourier-rectangles-for-the-singular-tests-balanced-powers-on-independent-pairs-2"></a>

$$
\sup_{\|G\|_{L^2(\Lambda^{\otimes h})}\le1}
                  \left|\int F(z_1,w_1)G\,d\Theta\right|=o(1)
\tag{24.4.41}
$$

 over columns with [(24.4.40)](#equation-separated-fourier-rectangles-for-the-singular-tests-balanced-powers-on-independent-pairs) and their analytic-in-the-common-rotations closure in this second norm.

Indeed integrate the last $h-1$ pairs first in each summand. Each surviving power there in $z_l$ is at most $D_{i-1}$, in $w_l$ at most $D'_{j-1}$, **regardless of the sign or size in the other coordinate**. Hence the first pair has powers at least $-(h-1)D_{i-1},-(h-1)D'_{j-1}$, which are allowed in [(24.4.34)](#equation-separated-fourier-rectangles-for-the-singular-tests-statement-4) by [(24.4.32)](#equation-separated-fourier-rectangles-for-the-singular-tests-statement-2). Empty inner sums cost nothing for $h>1$. The second norm in $\Lambda$ after integration is at most $(1+o(1))^{(h-1)/2}$ by Cauchy–Schwarz and domination. Apply [(24.4.34)](#equation-separated-fourier-rectangles-for-the-singular-tests-statement-4) and sum over the fixed cells, or use the slow diagonal. Density proves the closure assertion, since $\Theta\le\sigma^{\otimes h}$. This proof also permits the two sums in [(24.4.40)](#equation-separated-fourier-rectangles-for-the-singular-tests-balanced-powers-on-independent-pairs) to use different subsets containing the first pair. In each axis compare only with the indices of those other pairs in its sum. Extra constraints on other variables can be discarded. Fixed positive coefficients on the included powers are allowed by the same calculation with fixed ratios.

Equivalently for a fixed finite graph take **independent pairs on edges**, allow constraints on summed powers incident to each vertex, and impose only the comparisons at the two ends of a specified edge carrying the row. Cycles and parallel edges are permitted. These are independent samples with a shared phase action, not the shared physical variables of [Proposition 24.3.1](#proposition-ordered-conditional-samples-on-alternating-trees). To read [(24.4.41)](#equation-separated-fourier-rectangles-for-the-singular-tests-balanced-powers-on-independent-pairs-2) as a labeled event on $\Lambda^{\otimes h}$, use the recovered labels in [Proposition 24.4.6(iii)](#part-separated-fourier-rectangles-for-the-singular-smoothing-without-losing-the-negative-shifts). The corresponding restricted measure differs from $\Theta$ in variation by $o(1)$, and both have bounded densities relative to $\Lambda^{\otimes h}$. Thus the difference costs $o(1)$ in the asserted second-norm test. None of the comparisons concerns the original unmodified product law.

<a id="part-separated-fourier-rectangles-for-the-singular-remaining-issue"></a>

#### (v) Remaining issue

For two parallel edges, dominance of the first in **both** indices can have vanishing probability for an oppositely ordered mass table. For separate arms, using disjoint extra pairs in the two sums, the conditional probability is the product of the corresponding marginal probabilities raised to the arm counts. For one extra on each arm the limiting mean is at least $1/6$ as $k\to\infty$, since for uniform $U,V$ one has $\mathbb E UV\ge1/6$ by $\mathbb E(U+V-1)^2\ge0$. Here one can spread each bin uniformly over its interval after correcting vanishing marginal discrepancies, or apply the same square inequality to the lower bin endpoints and use their first two moments. This lower bound does not by itself contradict [(24.4.41)](#equation-separated-fourier-rectangles-for-the-singular-tests-balanced-powers-on-independent-pairs-2).

One possibility is to exploit the arbitrary dependence on the phase ratios after the finite positive smoothing. One must retain the inequalities in both coordinates. On crossed cells, releasing a negative power in one coordinate can require a shift in the other sample beyond its whole degree. No strict gain or unrestricted approximation follows here.

<a id="proposition-prescribing-the-joint-law-of-the-two-orders"></a>

### Proposition 24.4.7. Prescribing the joint law of the two orders (conditional)

[Proposition 24.4.7(i)](#part-prescribing-the-joint-law-of-the-conditional-statements)–[Proposition 24.4.7(iii)](#part-prescribing-the-joint-law-of-the-making-the-errors-conditional-and-the-wold-norms-radial) assume failure for the fixed length and gap. The Brownian comparison also assumes $s=S_z(m,\delta)\le1$. Use Euclidean norms and normalized Haar measure. Write $A=A(\mathbb D^2)$. We use [Proposition 25.2.4(ii)](stopped-histories-and-physical-laws.md#part-fourier-mass-on-algebraic-curves-dispersing-one-finite-list-of-frequencies), [Proposition 25.2.4(iv)](stopped-histories-and-physical-laws.md#part-fourier-mass-on-algebraic-curves-both-coordinates-in-the-dual-problem), [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center), [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2), [(25.1.21)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) and [(24.4.35)](#equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law).

<a id="part-prescribing-the-joint-law-of-the-conditional-statements"></a>

#### (i) Conditional statements

Let $F_*\in A^{1\times m}$ run through a sequence with $\delta\le |F_*|\le1$ on the **closed bidisk** and infimum inverse costs $C_*\to\infty$. Every new row $F$ below is obtained by composing $F_*$ with a holomorphic self-map of the bidisk continuous on the closure and mapping it into the closed bidisk. The same inequalities hold and $C_F\le C_*$. Put $\lambda=1/C_*$.

For fixed $k\ge2$ there are common rows $F$ and $k^2$ **probability** densities $\rho_{ij}>0$ and row densities $V_{ij}$, all densities trigonometric polynomials, with both marginals of every $\rho_{ij}$ exactly Haar. They obey

<a id="equation-prescribing-the-joint-law-of-the-two-conditional-statements"></a>

$$
\begin{gathered}
  1\le L_1<D_1<L_2<D_2<\cdots<L_k<D_k,\qquad
          \max_{i<k} D_i/L_{i+1}\to0,\\
 \deg\rho_{ij}\le(D_i,D'_j),\qquad
 \operatorname{supp}\widehat V_{ij}\subset
               \{(a,b): a>L_i\ \text{or}\ b>L'_j\}.
\end{gathered}
\tag{24.4.42}
$$

 Use another such list with primes on the second axis. Thus $V_{ij}$ annihilates $z^{-L_i}w^{-L'_j}A^m$ by bilinear integration against Haar. In **each** direction we have

<a id="equation-prescribing-the-joint-law-of-the-two-conditional-statements-2"></a>

$$
\sup_z \|F-V_{ij}/\rho_{ij}\|_{L^r(\rho_{ij}(z,\cdot)dm)}
                 \le \lambda+o(\lambda)
\tag{24.4.43}
$$

 and symmetrically, with $r\ge2$ allowed to tend to infinity through finite values. Every convex combination with the same weights on the two lists satisfies [(24.4.43)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2) by Jensen and the ordinary unshifted annihilation. In particular $C_F/C_*\to1$, by pairing with inverses. The laws are singular tests as in [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). They are not asserted to belong to $\mathcal P_z$.

We can impose two additional conditions.

- The coefficient vectors $X_l$ of the Wold polynomial representing 1 for either coordinate of **any** mixture are pairwise orthogonal within that model. Thus $x(b)=\|X(b)\|^2$ is radial.

- Write $B=\max_{ij}\|\rho_{ij}\|_\infty$ and let $a$ be the maximum of the $L^2(dm)$ operator norms of the integral kernels $\rho_{ij}-1$. Then

  <a id="equation-prescribing-the-joint-law-of-the-two-conditional-statements-3"></a>

  $$
  a B^h\to0\qquad (h=1,2,\dots).
  \tag{24.4.44}
  $$

Now take $s\le1$, and any probability $\mathcal C$ on the unit square with uniform marginals. Use as weights $p_{ij}$ its masses on the successive equal $k$-by-$k$ grid. On adjoining the mixture index $(i,j)$, the two physical order labels $U,V$ of [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber) satisfy

<a id="equation-prescribing-the-joint-law-of-the-two-conditional-statements-4"></a>

$$
|U-i/k|+|V-j/k|\le 2/k
                 \quad\text{except with probability }o(1)
\tag{24.4.45}
$$

 for fixed $k$. In particular by a slow diagonal with $k\to\infty$ their joint distribution tends weakly to $\mathcal C$. This works for the rational comparisons of [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber) and also for the global frequency order of [Proposition 24.4.6](#proposition-separated-fourier-rectangles-for-the-singular-tests). For $\mathcal C$ given by $(t,1-t)$ the probability that one of two independent draws strictly wins both orders tends to zero. For $(t,t)$ the first draw wins both with limiting probability $1/2$.

The parent may change with the grid. This result does not determine the joint law of a preassigned sequence of parents and tests.

<a id="part-prescribing-the-joint-law-of-the-localizing-copies-and-shifting-the-annihilators"></a>

#### (ii) Localizing copies and shifting the annihilators

Fix one parent, grid and exponent, additive slack $\gamma>0$ in [(24.4.43)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2) and ratio bound $D_i/L_{i+1}<\eta$ for $0<\eta<1$. Ultimately take $\gamma=o(\lambda)$ and $\eta\downarrow0$. From the norming argument of [Proposition 25.2.4(iv)](stopped-histories-and-physical-laws.md#part-fourier-mass-on-algebraic-curves-both-coordinates-in-the-dual-problem) take a probability $\sigma$ and a row $v$ of norm one $\sigma$-almost everywhere such that

<a id="equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators"></a>

$$
(F_*-\lambda v)d\sigma
                      \ \text{annihilates } A^m.
\tag{24.4.46}
$$

 Indeed extend a norm-one functional on the quotient by the kernel of $F_*$, realizing $C_*$ on the inverse coset, to continuous boundary columns and write it as $v\,d\sigma$. Take inverses $Y_n$ of norms tending to $C_*$. Then $vY_n\to C_*$ in second mean, by the mean and upper bound on its modulus. Testing $G-Y_n F_*G$ proves [(24.4.46)](#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators).

Choose distinct points $\xi_i$ on the first circle and independently $\xi'_j$ on the second. In each coordinate take disjoint open arcs around its points. Choose peaks $b_i(z)=((1+\bar\xi_i z)/2)^d$ of modulus below $\epsilon/k$ off their respective arcs on the circle, and similarly $b'_j$. The tolerance $\epsilon>0$ is small using continuity of $F_*$. Take automorphisms

$$
\alpha_i(u)=\xi_i\frac{1-\tau_i+\omega u}{1+(1-\tau_i)\omega u},
                       \qquad 0<\tau_i<1 .
$$

 Choose the rotation so that $-\bar\omega$ is not a first marginal atom of $\sigma$. Use $\beta_j(v')$ with analogous choices on the other axis. Thus $\alpha_i\to\xi_i$ in marginal probability as $\tau_i\downarrow0$. Put

<a id="equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-2"></a>

$$
\phi(z)=\frac{\sum_i b_i(z)\alpha_i^{-1}(z)}{1+\epsilon},
 \qquad \psi(w)=\frac{\sum_j b'_j(w)\beta_j^{-1}(w)}{1+\epsilon},
 \qquad F_1=F_*(\phi,\psi).
\tag{24.4.47}
$$

 These are disk contractions by the circle bound on each map. Near $\xi_i$ where $|b_i-1|<\epsilon$ inside its arc, $|\phi(z)-\alpha_i^{-1}(z)|\le3\epsilon$ on the circle, independently of **all other** automorphisms.

Choose unscaled lower and upper integer bounds $l_i,d_i$ successively. Choose $l_1\ge1$, then $\tau_1$ sufficiently small, then $d_1>l_1$ sufficiently large. At every following position choose $l_i>10(d_{i-1}+1)/\eta$ before $\tau_i,d_i$. Make independent choices in the other coordinate. Here is the condition at a position. Let $(u,v')$ have law $\sigma$, $Z=\alpha_i(u)$, $W=\beta_j(v')$. Let $\theta,\theta'$ be independent random rotations with Fejér kernels of degrees $d_i,d'_j$, also independent of the original sample. Require

<a id="equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-3"></a>

$$
\| F_1(\theta Z,\theta'W)-F_*(u,v')\|_r<\gamma/4,\qquad
 \|(\bar\xi_i Z)^{l_i}(\bar\xi'_j W)^{l'_j}-1\|_r<\gamma/4.
\tag{24.4.48}
$$

 Choose $4\epsilon$ small enough for the modulus of continuity in both variables to give error below $\gamma/8$. Choose the exceptional probabilities sufficiently small using the bound 2 and the fixed finite $r$. For given $l_i$, concentration puts $Z$ inside a smaller neighborhood of the peak and makes $(\bar\xi_i Z)^{l_i}$ close to one outside this exceptional set. Then choose $d_i$ so that $\theta Z$ remains in the peak neighborhood and $|\alpha_i^{-1}(\theta Z)-u|<\epsilon$ with the required probability, by uniform continuity of this fixed inverse automorphism. Treat the other variable separately and use the union bound. No later $l,\tau,d$ is required to choose an earlier upper degree.

Let $P_{ij}$ be the density of $(\theta Z,\theta'W)$. Form $R_{ij}$ on the same output by weighting the input by

$$
(\bar\xi_i Z)^{l_i}(\bar\xi'_j W)^{l'_j}
                        (F_*(u,v')-\lambda v(u,v')).
$$

 Both densities have degrees at most $(d_i,d'_j)$ by convolution. Before rotation the unmodulated row measure annihilates $A^m$ by composition in [(24.4.46)](#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators). The modulation translates its spectrum, and rotation averaging only multiplies Fourier coefficients. Thus every frequency of $R_{ij}$ has $a>l_i$ or $b>l'_j$. Conditional Jensen and [(24.4.48)](#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-3), separating the term $\lambda v$ of unchanged norm, give

$$
\|F_1-R_{ij}/P_{ij}\|_{L^r(P_{ij})}
                                     \le\lambda+\gamma/2 .
$$

 For strict positivity mix a sufficiently small amount of the pair $(1,0)$ into every pair of densities, keeping this bound with $3\gamma/4$ in place of $\gamma/2$, by convexity. Retain the same notation.

<a id="part-prescribing-the-joint-law-of-the-making-the-errors-conditional-and-the-wold-norms-radial"></a>

#### (iii) Making the errors conditional and the Wold norms radial

Apply a simultaneous version of [Proposition 25.2.4(iv)](stopped-histories-and-physical-laws.md#part-fourier-mass-on-algebraic-curves-both-coordinates-in-the-dual-problem). We include the choices because the separation ratios and the order in [(24.4.44)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-3) matter. For each cell uniformly approximate $|F_1-R_{ij}/P_{ij}|^r P_{ij}$ by a trigonometric polynomial $S_{ij}$ to an error $\kappa$ so small that adding $3\kappa$ to $(\lambda+3\gamma/4)^r$ keeps it below $(\lambda+\gamma)^r$. Choose an integer $H\ge1$ with $a+Hb\ne0$ for the union of the nonzero frequencies of $P,R,S$ in all cells.

Use [Proposition 25.2.4(ii)](stopped-histories-and-physical-laws.md#part-fourier-mass-on-algebraic-curves-dispersing-one-finite-list-of-frequencies) [(25.2.25)](stopped-histories-and-physical-laws.md#equation-fourier-mass-on-algebraic-curves-dispersing-one-finite-list-of-frequencies)–[(25.2.26)](stopped-histories-and-physical-laws.md#equation-fourier-mass-on-algebraic-curves-dispersing-one-finite-list-of-frequencies-2) with degree one on the fixed list of these nonzero integers $a+Hb$. It supplies an algebra contraction $D$, unimodular on the torus, and trigonometric $W_j$ uniformly approximating $D^j$, with $W_0=1$, $W_{-j}=\bar W_j$. For $j\ne0$ the sum of absolute coefficients on **any** affine line is arbitrarily small, simultaneously with the approximation error. The proof takes products of powers of a fixed Blaschke factor on integer monomials, truncates the one-variable powers at a fixed multiple of the exponent and selects their monomial directions injectively on the resulting box. A line pulls back within that box to a set lying in an affine line, by the three-point determinant condition. Thus $O(n)$ coefficients each of size $O(n^{-h/3})$ suffice with fixed $h>3$.

For large integers $J,M$ use

$$
\Pi=(z^M w^J D,z^J w^M D^H),\qquad
 [T]=\sum_{a,b}\widehat T(a,b)z^{Ma+Jb}w^{Ja+Mb} W_{a+Hb}.
$$

 For each of the fixed polynomials this is uniformly close to $T\circ\Pi$, to arbitrary accuracy chosen **before** $J,M$. First choose $J$ larger than both degrees of all $W$'s. Then choose $M$ so large that $J$ times the largest old absolute index plus the maximum auxiliary degree is less than $M/2$. Every nonconstant input character gives output frequencies nonzero in **both** coordinates, also when one input coordinate is zero. Thus $[P]$ has both marginals Haar and $[S]$ integrates in either variable exactly to its old constant. Positivity and the slice error bounds with row $F_1\circ\Pi$ follow by uniform approximation with the fixed old positive minima, using $[P],[R]$ and the choice of $\kappa$. The new first degrees of the cell densities are at most $M(d_i+1)$, similarly for the second degrees. Each frequency of $[R]$ has first index at least $M(l_i+1/2)$ or second index at least $M(l'_j+1/2)$.

Finally compose this row and all transformed densities with $\pi_T=(z^T w,zw^T)$, for an integer $T$ arbitrarily large for the fixed transformed data. Denote the outputs by $F,\rho_{ij},V_{ij}$. All nonconstant transformed frequencies in $[P],[R],[S]$ still have both coordinates nonzero. The preceding **uniform** comparison with the error polynomials survives composition. This proves [(24.4.43)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2) since the constant terms of $[S]$ are unchanged. With

<a id="equation-prescribing-the-joint-law-of-the-two-making-the-errors-conditional-and-the"></a>

$$
L_i=TM l_i,\qquad D_i=TM(d_i+2)
\tag{24.4.49}
$$

 and the primed counterparts, [(24.4.42)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements) holds by taking $T$ sufficiently large to absorb the cross terms, using the margins $M/2$ and $M$. In both axes take the maximum new degree of any probability density below $T^2-1$ as well. The line bound for the nonconstant coefficients survives the invertible real linear change of frequencies. For the centered integral kernel, every absolute row and column sum of the Fourier matrix is bounded by this line bound. The Schur test gives the required small operator norm. Throughout, $B$ is at most $1+\max\|P_{ij}\|_\infty$, fixed **before** choosing the line bound. Taking this bound sufficiently small for each finite initial list of exponents gives [(24.4.44)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-3).

For any mixture the translations $(z,w)\mapsto(\alpha z,\alpha^{-T}w)$, $\alpha^{T^2-1}=1$, leave its density invariant. They act unitarily in the analytic closure, preserve 1 and the first wandering subspace, and conjugate the shift to $\alpha$ times itself. Its Wold expansion $1=\sum z^l X_l$ terminates at the first degree by testing against monomials above that degree, as in [Proposition 4.7.1(i)](extremal-probabilities.md#part-rescaling-a-projection-level-without-changing-a-new-test-at-a-stopping-level). The shift is pure by equivalence with the ordinary Hardy norm for this individual test. By uniqueness each $X_l$ transforms by $\alpha^{-l}$. The characters are distinct, so the coefficients are orthogonal. Interchange coordinates to get the other assertion.

<a id="part-prescribing-the-joint-law-of-the-identifying-the-physical-labels"></a>

#### (iv) Identifying the physical labels

Assume $s\le1$ from here. Fix a grid and mixture as in [Proposition 24.4.7(i)](#part-prescribing-the-joint-law-of-the-conditional-statements). Write $\mu$ for its physical law, $\widehat\mu$ for the joint law with the cell index, and $\mathcal H=\overline A^{L^2(\mu)}$, viewed also on the enlarged space. Fix $1\le a<k$ and let $e=\mathbf 1_{\{i\le a\}}$, $t=a/k$. For **every** $D_a<n\le L_{a+1}$,

<a id="equation-prescribing-the-joint-law-of-the-two-identifying-the-physical-labels"></a>

$$
e\perp z^n\mathcal H,\qquad
       \|1-e-q_n\|_{L^2(\widehat\mu)}=o(1),\qquad
       \left\|e-\sum_{l<n}z^l X_l\right\|_2=o(1).
\tag{24.4.50}
$$

 Indeed the perpendicularity follows from the exact degree of each early law. Use [(24.4.35)](#equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law) with the parameters increasing slowly enough that $(\lambda+\gamma)\sup_n\|J_n\|_\infty=o(1)$. On every early cell the mean of $q_n$ is zero by its delay. On every later cell the mean of $1-q_n=z^{-n}FJ_n$ tends to zero by [(24.4.42)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements)–[(24.4.43)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2). Uniform distance to the real segment turns these statements into the second-norm assertion. Since $q_n\in z^n\mathcal H$, projecting 1 onto the orthogonal complement of $z^n\mathcal H$ in the enlarged space proves the last assertion. All errors are uniform over that gap in indices.

Put $b_l=\|X_l\|^2$, $\sum b_l=1$. Thus both partial sums through $D_a$ and through $L_{a+1}-1$ of $b_l$ tend to $t$. Take $r_0=\exp(-1/\sqrt{D_a L_{a+1}})$. Then

$$
\sum_l b_l |r_0^{2l}-\mathbf1_{\{l\le D_a\}}|=o(1).
$$

 The low block uses $D_a/L_{a+1}\to0$, the middle block has vanishing mass and the high block has exponentially small multiplier. By [Proposition 24.4.7(iii)](#part-prescribing-the-joint-law-of-the-making-the-errors-conditional-and-the-wold-norms-radial), $x(b)=\sum_l b_l|b|^{2l}$. The level $t$ is attained on a circle of radius $r_t$ for all sufficiently late tests since $x(0)=o(1)$ by [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2) and $x(1)=1$. Replacing $r_0$ by $r_t$ costs only $|x(r_0)-t|=o(1)$ in this sum by monotonicity of all the summands $r^{2l}$.

For the Brownian first hit $b$ of level $t$, its law is uniform on that circle, and conditional on terminal point $(z,w)$ it is weighted by $P_b(z)$ as in [(25.1.19)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-2). The physical wandering vector for $X(b)$ is $\sum b^l X_l$, with $X_l$ here denoting the physical wandering functions. Therefore its conditional mean is exactly $\sum r_t^{2l}z^l X_l$, by the Poisson formula. By [(25.1.21)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) this mean differs from $\mathbf1_{\{U\le t\}}$ in second norm by $o(1)$. Use complex conjugation of that comparison if necessary. By orthogonality of the shifted wandering summands, the preceding weighted sum bound and [(24.4.50)](#equation-prescribing-the-joint-law-of-the-two-identifying-the-physical-labels) it differs from $e$ in second norm by $o(1)$ as well. This proves

<a id="equation-prescribing-the-joint-law-of-the-two-identifying-the-physical-labels-2"></a>

$$
\mathbf1_{\{U\le a/k\}}=\mathbf1_{\{i\le a\}}
                         +o_{L^2(\widehat\mu)}(1).
\tag{24.4.51}
$$

 The primed comparison is identical. Summing the finitely many error probabilities proves [(24.4.45)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-4).

For the first-crossing quantiles of [Proposition 24.4.6](#proposition-separated-fourier-rectangles-for-the-singular-tests), the high indicators at indices in [(24.4.50)](#equation-prescribing-the-joint-law-of-the-two-identifying-the-physical-labels) agree with $1-e$ up to vanishing mass. The high indicator at [Proposition 24.4.6](#proposition-separated-fourier-rectangles-for-the-singular-tests) crossing has this same asymptotic mass $1-t$, and the two are nested up to $o(1)$ by [(24.4.36)](#equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law-2) in whichever order their indices occur. Thus the crossing agrees too. For other admissible arrays with slow budgets use the mixed version of [(24.4.36)](#equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law-2), obtained by the identical cancellation between two arrays. This applies to the orders on this mixture before any further change of the law.

<a id="part-prescribing-the-joint-law-of-the-diagonal-and-limits"></a>

#### (v) Diagonal and limits

One may take $k$ through successive factorials. For each fixed $k$ all of its grid comparisons use rational levels, and [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber) constructs the physical labels using any increasing finite lists of rational levels with sufficiently slow refinement. Include the grid levels and the first $k$ terms of a fixed enumeration at this stage. The estimates for each finite list in [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber) hold along the fixed-grid sequence. Choose the sequence indices sufficiently far out that the total comparison errors on this finite family tend to zero, the total probabilities of mismatches in [(24.4.51)](#equation-prescribing-the-joint-law-of-the-two-identifying-the-physical-labels-2) in both axes tend to zero, and the preceding bounds through exponent $h=k$ in [(24.4.44)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-3) hold with error tending to zero. This yields the same fixed rational comparisons [(25.1.21)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) on the diagonal, hence the order statements of [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber) there. Alternatively any other labels satisfying [(25.1.21)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) there differ by $o(1)$ in probability by comparison on arbitrarily fine **fixed** rational grids. Sampling $\mathcal C$ conditionally on the same cell shows the asserted weak convergence by [(24.4.45)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-4). For two independent samples ties in either marginal have limiting probability zero, so the strict comparisons have the asserted limits.

In particular the conditional obstruction in [Proposition 24.4.7(i)](#part-prescribing-the-joint-law-of-the-conditional-statements) persists for arbitrary small centered correlations, with simultaneous shifts and second-norm budgets on the actual cell laws. Conversely one can choose a favorable joint law, for example the increasing diagonal, when testing a universal implication of failure. One possibility is to use [(24.4.44)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-3) to pass to simple graphs with physically shared variables and check the conditional second norms after fixing both ends of an edge. There is no proof here of failure, of the unrestricted estimate, or of a strict gain.

<a id="proposition-mixed-frequencies-in-the-original-cycle-test"></a>

### Proposition 24.4.8. Mixed frequencies in the original cycle test (conditional)

Assume $S_z(m,\delta)\le1$ and failure of a uniform inverse bound at that **same** pair $m,\delta$. This concerns the independent-sample test of [(24.4.40)](#equation-separated-fourier-rectangles-for-the-singular-tests-balanced-powers-on-independent-pairs)–[(24.4.41)](#equation-separated-fourier-rectangles-for-the-singular-tests-balanced-powers-on-independent-pairs-2) applied to the original singular law, before its replacement by positive Fourier rectangles. We construct examples where even the first two-sample cycle gives a large pairing. All changes of parent are by analytic substitutions in the closed bidisk. Neither the length nor the lower bound is weakened.

The inputs are [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent), [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center), the initial test package of [(25.2.24)](stopped-histories-and-physical-laws.md#equation-fourier-mass-on-algebraic-curves-statements-3), [Proposition 25.2.4(iv)](stopped-histories-and-physical-laws.md#part-fourier-mass-on-algebraic-curves-both-coordinates-in-the-dual-problem) and the disk phase estimate of [(25.2.18)](stopped-histories-and-physical-laws.md#equation-weak-correlation-on-every-root-rectangle-a-change-of-the-first-variable-2). We give the estimates for the masks, changes of variables and perturbations below.

<a id="part-mixed-frequencies-in-the-original-cycle-result"></a>

#### (i) Result

Write $A=A(\mathbb D^2)$, with normalized Haar measures $dm,dm_2$. Use rows $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the closed bidisk. The laws $\mu=\rho\,dm_2$ have strictly positive trigonometric polynomial densities, both marginals Haar and trigonometric polynomial rows $V$ annihilating $A^m$ by bilinear integration against Haar. Put $E=F-V/\rho$. We require

<a id="equation-mixed-frequencies-in-the-original-cycle-test-result"></a>

$$
\max\left\{\sup_z\int |E(z,w)|^2\rho(z,w)\,dm(w),
            \sup_w\int |E(z,w)|^2\rho(z,w)\,dm(z)\right\}=o(1).
\tag{24.4.52}
$$

 In particular with $H=\overline A^{L^2(\mu)}$, multiplication by the row satisfies $\|M_F^*1\|_{H^m}\le\|E\|_{L^2(\mu)}=o(1)$. Write

$$
T_\rho g(z)=\int g(w)\rho(z,w)\,dm(w),\qquad
 Pg=\int g\,dm.
$$

 The centered conditional operator is $T_\rho-P$ between unweighted circle second norms. The norm $\mathcal S^q$ is the $\ell^q$ norm of its singular values.

For a common moving positive integer $n$, let $p_z,p_w$ be the high indicators at $n$ from [Proposition 24.4.8(ii)](#part-mixed-frequencies-in-the-original-cycle-masks-and-their-stability). On two independent samples $x_a=(z_a,w_a)$, $a=1,2$, use

$$
\mathcal O=\{p_z(x_1)=p_w(x_1)=1,\quad
                 p_z(x_2)=p_w(x_2)=0\}.
$$

 There are tests satisfying [(24.4.52)](#equation-mixed-frequencies-in-the-original-cycle-test-result) such that the four single-sample cells each have mass $1/4+o(1)$, and Laurent polynomial columns $G$ with

<a id="equation-mixed-frequencies-in-the-original-cycle-test-result-2"></a>

$$
\begin{aligned}
 &\|G\|_{L^2(\mu^{\otimes2})}\le1,\qquad
       a_1+a_2\ge0,\quad b_1+b_2\ge0
     \quad\text{for every power }z_1^{a_1}z_2^{a_2}w_1^{b_1}w_2^{b_2},\\
 &\liminf\left|\int_{\mathcal O}F(x_1)G\,d\mu^{\otimes2}\right|
                                     \ge\frac{\delta^2}{256m}.
 \end{aligned}
\tag{24.4.53}
$$

 We give three versions, with different laws.

1. One monomial of modulus one suffices, and both sums of powers are zero.

2. Both sums can still be zero with $\|T_\rho-P\|_{\mathcal S^q}\to0$ for every fixed $q>4$, in particular with centered operator norm tending to zero. Here the test uses a growing number of monomials under one second-norm budget.

3. With both sums strictly positive one can have $\|G\|_\infty\le1$ and $\|T_\rho-P\|_{\mathcal S^q}\to0$ for every fixed $q>2$.

[Proposition 24.4.8(iii)](#part-mixed-frequencies-in-the-original-cycle-placing-the-masks-on-separate-angular-arcs) also gives a change of parent and law making the bin table asymptotically a product for every fixed number of equal bins. This is useful separately for the law replacement in [Proposition 24.4.6](#proposition-separated-fourier-rectangles-for-the-singular-tests).

<a id="part-mixed-frequencies-in-the-original-cycle-masks-and-their-stability"></a>

#### (ii) Masks and their stability

For $u=z,w$, the same $S_z$ bound applies by symmetry. Use the arrays of [(24.4.35)](#equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law)

<a id="equation-mixed-frequencies-in-the-original-cycle-test-masks-and-their-stability"></a>

$$
q_{u,n}\in u^{Bn}A,\qquad u^n(1-q_{u,n})=FJ_{u,n},\qquad
 \sup_{u,n}\operatorname{dist}(q_{u,n},[0,1])
        +\|E\|_{L^2(\mu)}\sup_{u,n}\|J_{u,n}\|_\infty=o(1),
\tag{24.4.54}
$$

 where $B\ge1$ may tend to infinity sufficiently slowly, and distances are uniform on the torus. For fixed $B$ and tolerance, [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) gives the delayed residual by taking powers $n,(B+1)n$. Apply the polynomial in [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) after removal of $u^n$, using $h(0)=0,\ h(1)=1$ and divisibility of $1-h(t)$ by $1-t$. The ellipse bound there gives arbitrary small distance to the segment, with lift bound independent of the parent and $n$. Then take the tolerances and $B$ slowly.

Set $p_{u,n}=\mathbf1_{\Re q_{u,n}>1/2}$ and $W_{u,n}=P_{H\ominus u^nH}1$. We have uniformly

<a id="equation-mixed-frequencies-in-the-original-cycle-test-masks-and-their-stability-2"></a>

$$
q_{u,n}=p_{u,n}+o_{L^2(\mu)}(1),\qquad
       1-q_{u,n}=W_{u,n}+o_{L^2(\mu)}(1).
\tag{24.4.55}
$$

 Indeed $q(1-q)=FJ(q/u^n)$ has integral $o(1)$, as $q/u^n$ is uniformly bounded. Its distance to the nonnegative real axis tends to zero uniformly, so its absolute first mean tends to zero. This gives the first assertion by proximity to $[0,1]$. For $g\in H$ of norm at most one, $\int (1-q)u^n g\,d\mu=o(1)$ by [(24.4.54)](#equation-mixed-frequencies-in-the-original-cycle-test-masks-and-their-stability) and the row adjoint bound, using density. The imaginary part of $q$ is uniformly small. Thus the projection of $1-q$ into $u^nH$ has vanishing norm. Since $q\in u^nH$, the other projection is precisely $W_{u,n}$. This proves the second assertion and shows independence of the particular sharp array in second mean.

At $n=1$ we also have $q_{u,1}\to1$ in second mean. Use the undelayed version of [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) to get $q_*\in u A,\ 1-q_*=FJ_*$, with the same proximity and slow cost. Its integral tends to one, hence $q_*\to1$ in second mean. The integral of $q_*(1-q_{u,1})$ tends to zero by cancellation of $u$, proving the assertion. In particular on the starting laws with subscript zero we can choose $h_u\in A$ such that

<a id="equation-mixed-frequencies-in-the-original-cycle-test-masks-and-their-stability-3"></a>

$$
\|h_u\|_\infty\le2,\qquad
             \|1-u h_u\|_{L^2(\rho_0\,dm_2)}=o(1).
\tag{24.4.56}
$$

<a id="part-mixed-frequencies-in-the-original-cycle-placing-the-masks-on-separate-angular-arcs"></a>

#### (iii) Placing the masks on separate angular arcs

Choose the initial package $F_0,\rho_0,V_0$ as in [(24.4.52)](#equation-mixed-frequencies-in-the-original-cycle-test-result), with $\|T_{\rho_0}-P\|_{\mathcal S^q}\to0$ for every fixed $q>2$. Here is a verification using the proof of [(25.2.24)](stopped-histories-and-physical-laws.md#equation-fourier-mass-on-algebraic-curves-statements-3) at exponent two. One phase suffices since we do not require the full curve condition.

For a parent $F_*$ of large least inverse cost $C$, norm the inverse coset modulo $\ker F_*$ in $A^m$ by a norm-one functional taking value $C$ there. Individual inverses exist by the maximal ideal space of the bidisk algebra. Extend the functional to continuous columns on the distinguished boundary and represent it as integration against $v\,d\sigma$ with $|v|=1$ almost everywhere and $\sigma$ a probability. Take inverses $Y_i$ of norms decreasing to $C$. Since $\int vY_i\,d\sigma=C$, we have $\int|vY_i-C|^2\,d\sigma\le\|Y_i\|_\infty^2-C^2\to0$. The functional vanishes on $G-Y_i F_*G$ for every algebra column $G$. Letting $i\to\infty$ proves that $(F_*-v/C)d\sigma$ annihilates the analytic columns.

Smooth $\sigma$ and the annihilating row measure by the same strictly positive product trigonometric approximate identity, getting a polynomial density $p>0$ and polynomial row $v_*$. Annihilation persists under rotations. With $C\to\infty$ and sufficiently fine smoothing, $\int |F_*-v_*/p|^2p\,dm_2=o(1)$. Indeed $v_*/p$ is the conditional average of $F_*-v/C$ at the old point given its randomly rotated point, so conditional Jensen and uniform continuity of the individual $F_*$ give the bound. Take a real trigonometric polynomial $S$ uniformly approximating $|F_*-v_*/p|^2p$ within a prescribed vanishing tolerance.

Fix these data. Choose a positive integer $h$ with $a+hb\ne0$ for every nonzero frequency $(a,b)$ of $p,v_*,S$. Let $D_t=b_r(zw)^t$ for $0<r<1$ fixed, with $b_r(v)=(v-r)/(1-rv)$. On the torus approximate each of the finitely many $D_t^{a+hb}$ by a trigonometric polynomial $Q_{a+hb}(zw)$ within $1/t$, with $Q_0=1$ and conjugate choices for negative powers. By the disk estimate proved in [Proposition 24.4.8(ix)](#part-mixed-frequencies-in-the-original-cycle-strictly-positive-sums-and-small-schatten-norms-down-to-every) below, all coefficients for nonzero powers tend uniformly to zero, using $t|a+hb|$ there. Set

$$
\Pi=(z^M w^J D_t,\ z^J w^M D_t^h),\qquad
 [U]=\sum_{a,b}\widehat U(a,b)
       z^{Ma+Jb} w^{Ja+Mb}Q_{a+hb}(zw).
$$

 Choose $J$ larger than every degree of the $Q$'s, then $M$ larger than $J$ times all old absolute indices plus those degrees. Every nonconstant term has both indices nonzero. Any positive old index remains positive in that coordinate. Thus $\rho_0=[p]$ has Haar marginals, $V_0=[v_*]$ annihilates analytic columns, and $[S]$ integrates to the old mean along either coordinate. The three brackets approximate their compositions with $\Pi$ uniformly as $t\to\infty$ with the old data fixed. In particular $\rho_0>0$ eventually and for $F_0=F_*\circ\Pi$, $|F_0-V_0/\rho_0|^2\rho_0$ differs from $[S]$ uniformly by at most the initial approximation tolerance plus $o_t(1)$. This gives [(24.4.52)](#equation-mixed-frequencies-in-the-original-cycle-test-result) by taking $t$ sufficiently large at each input. The closed-bidisk bounds persist under $\Pi$.

The kernel of each nonconstant summand of $[p]$ has operator norm at most its old coefficient modulus times $\max_i|\widehat Q_{a+hb}(i)|$, since the modes of $zw$ connect distinct input modes to distinct output modes and the other powers just shift indices. Thus $\|T_{\rho_0}-P\|$ tends to zero at fixed old input. The Hilbert–Schmidt norm stays bounded for that input by uniform approximation. The inequality $\|T\|_{\mathcal S^q}^q\le\|T\|^{q-2}\|T\|_{\mathcal S^2}^2$ and a diagonal choice down to $q=2+1/l$ at step $l$ give the stated simultaneous conclusion. We do not need a uniform upper bound on the old densities.

Fix $k\ge2$. Divide the circle into $k$ disjoint equal open arcs $A_j$ up to endpoints, numbered in order of increasing frequency. Use the same partition on both axes. We will obtain cut indices $n_1<\cdots<n_{k-1}$ such that

<a id="equation-mixed-frequencies-in-the-original-cycle-test-placing-the-masks-on-separate-angular"></a>

$$
p_{u,n_i}(z,w)=\sum_{j>i}\mathbf1_{A_j}(u)+o_{L^2(\mu)}(1)
                \quad (u=z,w,\ 1\le i<k).
\tag{24.4.57}
$$

 All fixed-index assertions below use the sequence of initial inputs. Constants in the construction may depend on the individual input. We use $k=2$ for [(24.4.53)](#equation-mixed-frequencies-in-the-original-cycle-test-result-2).

Take smooth $0\le\chi_j\le1$ supported in $A_j$ and equal to one off narrow boundary strips there. Their excluded total length tends to zero. Choose $c\ge1$ tending to infinity and integers $N_j\ge 2c$ with large successive ratios, specified below. Set $r_j=1-c/N_j$ and

$$
B_j(z)=\prod_{\xi^{N_j}=1,\ \xi\in A_j} b_{r_j\xi}(z),\qquad
 b_a(z)=\frac{z-a}{1-\bar a z},\qquad
 \pi(z)=z\prod_{j=1}^k B_j(z).
$$

 This finite Blaschke product fixes zero and preserves Haar by testing all characters. Put

$$
F=F_0(\pi(z),\pi(w)),\qquad
  \rho_*=\rho_0(\pi(z),\pi(w)),\qquad
  V_*=V_0(\pi(z),\pi(w)).
$$

 The new row satisfies the original closed-bidisk bounds, the marginals are Haar, and the conditional second-norm errors are bounded by the old ones. Every monomial of $V_0$ has a strictly positive power in at least one coordinate. In that coordinate its pullback still has only strictly positive powers, so $V_*$ still annihilates $A^m$. If $C_\pi$ is composition by $\pi$ on circle second norms, an isometry fixing constants, then

$$
T_{\rho_*}-P=C_\pi(T_{\rho_0}-P)C_\pi^* .
$$

 This follows by testing separated functions of the two coordinates, or by expansion of $\rho_0$. It preserves the nonzero singular values.

Smooth $\rho_*,V_*$ by a common product Fejér convolution to get trigonometric polynomials $\rho,V$. The smoothing degree is chosen after $\pi$, sufficiently large that $\|\rho/\rho_*-1\|_\infty=o(1)$, the conditional errors in [(24.4.52)](#equation-mixed-frequencies-in-the-original-cycle-test-result) still tend to zero, and $\|\rho-\rho_*\|_\infty=o(1)$. This is possible by continuity and the individual positive minimum. The marginals and annihilation remain exact. Smoothing the density corresponds to multiplying its Fourier matrix on both sides by diagonal contractions fixing constants. The centered Schatten bounds are retained.

<a id="part-mixed-frequencies-in-the-original-cycle-two-frequency-estimates"></a>

#### (iv) Two frequency estimates

On $\operatorname{supp}\chi_j$, every factor associated with roots outside $A_j$ has angular phase derivative bounded by $C_\chi(1-r)$ for a root of radius $r$, using $(1-r^2)/|e^{it}-r\xi|^2$ and the distance to those roots. The constants may depend on the strips and $k$. Each entire group outside the arc therefore costs $O_\chi(c)$. For the $j$-th group complete the product over all $N_j$-th roots, writing $C_j$ for the omitted product. The complete product is $b_{r_j^{N_j}}(z^{N_j})$ up to a unimodular factor. Its uniform distance to that factor times $z^{N_j}$ is $O(e^{-c})$, since $r_j^{N_j}\le e^{-c}$.

Consequently on the circle

<a id="equation-mixed-frequencies-in-the-original-cycle-test-two-frequency-estimates"></a>

$$
\chi_j\pi=z^{N_j}g_j+O(e^{-c}),\qquad
       \|g'_j\|_\infty\le C_{\chi,k}(1+c),\qquad
 \|P_{<n}(\chi_j\pi)\|_2
       \le C e^{-c}+\frac{C_{\chi,k}(1+c)}{N_j-n}
                                \quad(n<N_j).
\tag{24.4.58}
$$

 Here $g_j$ is $\chi_j z\prod_{\ell\ne j}B_\ell/C_j$ times the unimodular factor, the derivative is angular and $P_{<n}$ keeps all circle frequencies below $n$, including the negative ones. The last estimate is Parseval applied to $g'_j$. The full group has phase derivative bounded by $C N_j$ by the same complete-product formula. Positivity of the individual phase derivatives gives that bound on the $j$-th partial product. Thus for $u=z,w$,

<a id="equation-mixed-frequencies-in-the-original-cycle-test-two-frequency-estimates-2"></a>

$$
\|\partial_{\arg u}(\chi_j(u)\rho_*)\|_\infty
                       \le C_{\chi,k,\rho_0}(1+c+N_j).
\tag{24.4.59}
$$

 Large root counts on other arcs do not enter these derivative bounds.

For each initial input choose the strips, then $c$, then $N_1$, then successively $n_i$ sufficiently large compared with $C_{\chi,k,\rho_0}(1+c+N_i)$, followed by $N_{i+1}$ sufficiently large compared with $n_i+C_{\chi,k}(1+c)$. The ratios can exceed any prescribed finite factors for that input. The errors in [(24.4.58)](#equation-mixed-frequencies-in-the-original-cycle-test-two-frequency-estimates) at $n=n_i,\ j>i$ and the bounds in [(24.4.59)](#equation-mixed-frequencies-in-the-original-cycle-test-two-frequency-estimates-2) divided by $n_i$ for $j\le i$ can thereby be made $o(1)$.

<a id="part-mixed-frequencies-in-the-original-cycle-proof-of-the-mask-statement"></a>

#### (v) Proof of the mask statement

For $j>i$ use [(24.4.56)](#equation-mixed-frequencies-in-the-original-cycle-test-masks-and-their-stability-3) on the old law and pull back. In $L^2(\rho\,dm_2)$,

$$
\chi_j(u)
    =P_{\ge n_i}(\chi_j\pi)(u)\ h_u(\pi(z),\pi(w))+o(1).
$$

 Indeed the pullback error is controlled by relative smoothing accuracy, and the removed part by [(24.4.58)](#equation-mixed-frequencies-in-the-original-cycle-test-two-frequency-estimates), the Haar marginal and $\|h_u\|_\infty\le2$. The right side without the error belongs to $u^{n_i}H$, by polynomial approximation of the circle projection in its second norm and multiplication by the bounded algebra function. Pairing with $W_{u,n_i}$ and using [(24.4.55)](#equation-mixed-frequencies-in-the-original-cycle-test-masks-and-their-stability-2) gives $\int\chi_j(u)(1-p_{u,n_i})\,d\mu=o(1)$.

For $j\le i$ we have $\int\chi_j(u)q_{u,n_i}\rho\,dm_2=o(1)$. Replace $\rho$ by $\rho_*$ with uniform $o(1)$ error in the density. Only powers at most $-n_i$ of $\chi_j\rho_*$ in the $u$ coordinate enter the integral since $q_{u,n_i}\in u^{Bn_i}A$. Their Haar second norm tends to zero by [(24.4.59)](#equation-mixed-frequencies-in-the-original-cycle-test-two-frequency-estimates-2) and Parseval. The mask is uniformly bounded. Equation [(24.4.55)](#equation-mixed-frequencies-in-the-original-cycle-test-masks-and-their-stability-2) now gives $\int\chi_j(u)p_{u,n_i}\,d\mu=o(1)$. The excluded strips cost vanishing mass by the Haar marginals. This proves [(24.4.57)](#equation-mixed-frequencies-in-the-original-cycle-test-placing-the-masks-on-separate-angular).

The product table follows from the centered operator bound, since

<a id="equation-mixed-frequencies-in-the-original-cycle-test-proof-of-the-mask-statement"></a>

$$
\mu(A_j\times A_l)=1/k^2+o(1).
\tag{24.4.60}
$$

 For use in [Proposition 24.4.6](#proposition-separated-fourier-rectangles-for-the-singular-tests) one can take these cuts directly in place of the first-crossing quantiles there. They have the required masses and can be separated by ratios exceeding $B$ in [(24.4.54)](#equation-mixed-frequencies-in-the-original-cycle-test-masks-and-their-stability), chosen slowly using a prior upper bound on the conditional errors with slack for smoothing. The fixed-factor comparisons of [(24.4.36)](#equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law-2) hold for these cuts as well. Thus its cell smoothing retains the product masses for this changed parent.

<a id="part-mixed-frequencies-in-the-original-cycle-inserting-very-high-mixed-frequencies"></a>

#### (vi) Inserting very high mixed frequencies

Use $k=2$, $n=n_1$, $H_+=A_2\times A_2$, $H_-=A_1\times A_1$. Up to this point $\rho,V,\mu$ are the objects of [Proposition 24.4.8(iii)](#part-mixed-frequencies-in-the-original-cycle-placing-the-masks-on-separate-angular-arcs). The final laws in [(24.4.53)](#equation-mixed-frequencies-in-the-original-cycle-test-result-2) will be denoted by $\widetilde\mu=\widetilde\rho\,dm_2$. Choose a coordinate $f=F_j$ with

$$
\int_{H_+}|f|^2\,d\mu
                 \ge \delta^2\mu(H_+)/m
                 =\delta^2/(4m)+o(1).
$$

 Take continuous cutoffs $0\le u_\pm\le1$ supported inside $H_\pm$, agreeing with their indicators except within strips of vanishing marginal measure. Approximate $u_+\bar f,\ u_-$ by trigonometric polynomials $T_+,T_-$ to uniform error $o(1)$, using the same product Fejér averaging so that $|T_+|+|T_-|\le1$. Set $T=T_++T_-$. Then

<a id="equation-mixed-frequencies-in-the-original-cycle-test-inserting-very-high-mixed-frequencies"></a>

$$
A_+=\int_{H_+} f T\,d\mu=\int_{H_+}|f|^2\,d\mu+o(1),\qquad
   A_-=\int_{H_-}\bar T\,d\mu=1/4+o(1).
\tag{24.4.61}
$$

 The same holds using only $T_+$ in the first integral and only $T_-$ in the second.

All changes below are of the form

<a id="equation-mixed-frequencies-in-the-original-cycle-test-inserting-very-high-mixed-frequencies-2"></a>

$$
\widetilde\rho=\rho R,\quad \widetilde V=V R,\quad
      R=1+\sum_{\gamma}z^{D a_\gamma}w^{D b_\gamma}R_\gamma,
      \qquad a_\gamma b_\gamma<0.
\tag{24.4.62}
$$

 Here $R$ is strictly positive, the integers and trigonometric polynomials $R_\gamma$ in the finite sum are fixed before choosing $D$, and $D$ is taken as large as needed for that individual test. No uniform upper bound on $R$ over the sequence is required.

- For $D$ large all shifted terms in $\widetilde\rho,\widetilde V$ have strictly mixed signs in the two Fourier coordinates, so both Haar marginals and analytic annihilation are exact. The new error is exactly $E$. The changes to the two conditional integrals in [(24.4.52)](#equation-mixed-frequencies-in-the-original-cycle-test-result) tend uniformly to zero as $D\to\infty$ with the other data fixed. Indeed approximate each continuous coefficient $|E|^2\rho R_\gamma$ uniformly by a trigonometric polynomial. The shifted polynomial integrates to zero in either coordinate for large $D$. The finite sum of approximation errors can be prescribed arbitrarily small.

- Against each fixed integrable function, $\widetilde\rho$ converges weakly in this testing sense to $\rho$ as $D\to\infty$, by the Riemann–Lebesgue lemma. In particular the integrals measuring each error of [(24.4.57)](#equation-mixed-frequencies-in-the-original-cycle-test-placing-the-masks-on-separate-angular) squared can be preserved up to $o(1)$. Use the same masks for $F$, making the errors in [(24.4.52)](#equation-mixed-frequencies-in-the-original-cycle-test-result) small enough to keep [(24.4.54)](#equation-mixed-frequencies-in-the-original-cycle-test-masks-and-their-stability), since its costs are already fixed for the individual input. They then have [(24.4.55)](#equation-mixed-frequencies-in-the-original-cycle-test-masks-and-their-stability-2) for the new law as well. Other sharp arrays at these thresholds have the same indicators up to $o(1)$ in mass by comparison with the new $W_{u,n}$. The masses in [(24.4.60)](#equation-mixed-frequencies-in-the-original-cycle-test-proof-of-the-mask-statement) persist.

- Consequently for a unit second-norm test on the **new** product law, replacing $\mathcal O$ by the event $x_1\in H_+,\ x_2\in H_-$ costs $o(1)$ by Cauchy–Schwarz. This remains true for tests of growing supremum norm.

All limits in $D$ below are taken in this finite-data sense, with the resulting inequalities imposed to arbitrarily small errors before proceeding to the next input.

<a id="part-mixed-frequencies-in-the-original-cycle-a-single-monomial"></a>

#### (vii) A single monomial

Put $Z=z^D w^{-D}$, $R=1+\tfrac12\Re(ZT)$ and $G=e_j\overline{Z(x_1)}Z(x_2)$. The new density is positive, and the test has modulus one and both power sums zero. By independence the deterministic rectangle pairing is

$$
\left(\int_{H_+} f\bar Z\,d\widetilde\mu\right)
  \left(\int_{H_-} Z\,d\widetilde\mu\right)
                      =\tfrac1{16}A_+ A_-+o(1).
$$

 Indeed only the term without a fast phase survives in each factor, with coefficient $1/4$. This proves the claimed constant by [(24.4.61)](#equation-mixed-frequencies-in-the-original-cycle-test-inserting-very-high-mixed-frequencies). This version necessarily has a large conditional correlation. The second factor tends to $1/16$, whereas its product-of-marginals analogue tends to zero. The test in that factor separates as $\mathbf1_{A_1}(z)z^D$ times $\mathbf1_{A_1}(w)w^{-D}$.

<a id="part-mixed-frequencies-in-the-original-cycle-both-sums-zero-with-small-centered-operator-norm"></a>

#### (viii) Both sums zero with small centered operator norm

For an integer $l\ge2$ put $\eta=l^{-1/4}$ and use

<a id="equation-mixed-frequencies-in-the-original-cycle-test-both-sums-zero-with-small-centered"></a>

$$
Z_s=(z/w)^{D5^s}\quad(1\le s\le l),\qquad
 R=\prod_{s=1}^l\left(1+\eta\,\Re(Z_s T)\right).
\tag{24.4.63}
$$

 Every factor is positive. In the expansion, each digit vector $\varepsilon\in\{-1,0,1\}^l$ gives the phase $(z/w)^{D b(\varepsilon)}$, $b(\varepsilon)=\sum_s\varepsilon_s5^s$, and coefficient

$$
(\eta/2)^{d(\varepsilon)}T^{d_+}\bar T^{d_-},
$$

 where $d_\pm$ count the two nonzero signs and $d=d_++d_-$. The integers $b(\varepsilon)$ are distinct since at the highest differing digit the lower differences have sum in modulus at most $2\sum_{i<s}5^i<5^s$. This proves [(24.4.62)](#equation-mixed-frequencies-in-the-original-cycle-test-inserting-very-high-mixed-frequencies-2).

For sufficiently large $D$ the Fourier matrices of the density terms for different digit vectors have disjoint sets of row indices and disjoint sets of column indices. Indeed their unshifted widths are finite for fixed $l,T,\rho$, and both translations separate by at least $D$. In the operator convention the input Fourier indices may have their signs reversed, which preserves disjointness. Thus the nonzero digit vectors give orthogonal input and output blocks. The operator attached to $\rho T^{d_+}\bar T^{d_-}$ has norm at most one, since its absolute kernel is bounded by $\rho$, which is doubly stochastic. Its squared Hilbert–Schmidt norm is at most $\|\rho\|_2^2$ with Haar norm. Frequency translations are unitary on each side. Therefore

<a id="equation-mixed-frequencies-in-the-original-cycle-test-both-sums-zero-with-small-centered-2"></a>

$$
\|T_{\widetilde\rho}-T_\rho\|\le\eta/2,\qquad
 \|T_{\widetilde\rho}-T_\rho\|_{\mathcal S^q}^{q}
    \le\|\rho\|_2^2\left((1+2(\eta/2)^q)^l-1\right)
                    \quad(q\ge2).
\tag{24.4.64}
$$

 For the second inequality use the operator and Hilbert–Schmidt estimates on the unscaled blocks and sum their $q$-th powers including the scaling. For fixed $q>4$ the right side tends to zero with $l$ for each old input. Choose $l$ sufficiently large at input number $a$ for $q=4+1/a$, and then choose $D$. This gives the asserted centered bounds by [Proposition 24.4.8(iii)](#part-mixed-frequencies-in-the-original-cycle-placing-the-masks-on-separate-angular-arcs) and monotonicity of Schatten norms.

Use

$$
G_0=\frac{e_j}{\sqrt l}\sum_{s=1}^l
                               \overline{Z_s(x_1)}Z_s(x_2).
$$

 Each pair of power sums is zero. For $s\ne t$,

$$
\int\bar Z_s Z_t\,d\widetilde\mu
                       =(\eta/2)^2\int |T|^2\,d\mu .
$$

 The unique resonant digit vector has a plus at $s$ and a minus at $t$, and every other term integrates to zero exactly for large $D$ by finite Fourier support. Independence yields

$$
\|G_0\|_2^2
      =1+\frac1l\sum_{s\ne t}
                  \left|\int\bar Z_s Z_t\,d\widetilde\mu\right|^2
      \le1+(l-1)\eta^4/16\le17/16 .
$$

 Set $G=G_0/2$. For each $s$, the two one-sample factors of the rectangle pairing for the unscaled monomial tend as $D\to\infty$ to $(\eta/2)A_+$ and $(\eta/2)A_-$, respectively. The corresponding single nonzero digit is the unique resonant choice. The remaining finite terms tend to zero by the Riemann–Lebesgue lemma, also with the indicators present. Require the errors in the two factors to be at most $l^{-2}$ simultaneously, for the already fixed $l$. The summed pairing is then

$$
\frac{\sqrt l\,\eta^2}{8} A_+ A_-+o(1)
                      =\frac18 A_+ A_-+o(1).
$$

 This implies [(24.4.53)](#equation-mixed-frequencies-in-the-original-cycle-test-result-2) and in fact gives twice its lower bound. Neither the input norm estimate nor the event replacement charges a separate budget per monomial.

**Finite numerical check of the indexing only.** For the separate scalar model $\rho=T=1$, $l=2,\ldots,6$, start with coefficient one at zero. At step $s$ retain the old coefficients and add copies shifted by $\pm5^s$ with multiplier $\eta/2$. The resulting tables had $3^l$ distinct entries. Summing the squared coefficients at $5^s-5^t$ over $s,t$ and dividing by $l$ agreed with $1+(l-1)/(16l)$ within $9\cdot10^{-16}$ in double precision. This checks the expansion and normalization independently of the singular-law assumptions.

<a id="part-mixed-frequencies-in-the-original-cycle-strictly-positive-sums-and-small-schatten-norms-down-to-every"></a>

#### (ix) Strictly positive sums and small Schatten norms down to every $q>2$

We need analytic polynomials $P_t$ on one circle with

<a id="equation-mixed-frequencies-in-the-original-cycle-test-strictly-positive-sums-and-small-schatten"></a>

$$
\|P_t\|_\infty\le1,\qquad
     \min_{\mathbb T}|P_t|\longrightarrow1,\qquad
     \max_i|\widehat P_t(i)|\longrightarrow0.
\tag{24.4.65}
$$

 For completeness, take the $t$-th power of $b_r$ at a fixed $0<r<1$, then a sufficiently accurate Fejér mean, with uniform error at most $1/t$. For the power, write $b_r(e^{i\theta})=e^{i\psi(\theta)}$, where $\psi'=(1-r^2)/(1-2r\cos\theta+r^2)$. Off fixed small neighborhoods of $0,\pi,2\pi$, the derivative is strictly monotone on each of two intervals with $|\psi''|$ bounded below there. The part where $|t\psi'-i|\le\sqrt t$ has length $O(t^{-1/2})$ on each, uniformly in the integer $i$. On the remaining pieces integrate the phase $t\psi(\theta)-i\theta$ by parts, using monotonicity of the reciprocal derivative for the same bound. Shrink the excluded neighborhoods after taking $t\to\infty$. This proves the last assertion as in [(25.2.18)](stopped-histories-and-physical-laws.md#equation-weak-correlation-on-every-root-rectangle-a-change-of-the-first-variable-2). Fejér means preserve the upper bound and analyticity.

Let $D>\deg P_t$ and set

$$
Z_+=z^D w^{-2D}P_t(zw),\qquad Z_-=z^{2D}w^{-D}P_t(zw),
 \quad R=1+\tfrac12\Re(Z_+T_++Z_-T_-),\qquad
 G=e_j\overline{Z_+(x_1)}Z_-(x_2).
$$

 The bound $|T_+|+|T_-|\le1$ gives $R\ge1/2$, and [(24.4.62)](#equation-mixed-frequencies-in-the-original-cycle-test-inserting-very-high-mixed-frequencies-2) applies after fixing $t$. Every power sum of $G$ in either axis is $D+i_2-i_1>0$ for two exponents of $P_t$. Its supremum norm is at most one.

The kernel $P_t(zw)$ has operator norm $\max_i|\widehat P_t(i)|$ since its Fourier matrix sends distinct input modes to distinct output modes with these coefficients. The conjugate kernel has the same bound. Multiplication by a character shifts the input and output indices. Consequently the operator of $\widetilde\rho-\rho$ has norm at most

$$
C\left(\sum_{\pm}\sum_{a,b}
                    |\widehat{\rho T_\pm}(a,b)|\right)
                    \max_i|\widehat P_t(i)|.
$$

 The sum in parentheses is finite before $t$ is chosen. The Hilbert–Schmidt norm is at most $\|\rho\|_2$. Use the same interpolation and diagonal choice as at the beginning of [Proposition 24.4.8(iii)](#part-mixed-frequencies-in-the-original-cycle-placing-the-masks-on-separate-angular-arcs), now with $q=2+1/a$ at input $a$, taking $t$ sufficiently large and $D$ last.

The pairing factors as in [Proposition 24.4.8(vii)](#part-mixed-frequencies-in-the-original-cycle-a-single-monomial). Only the matching phase in each modulation contributes in the limit in $D$, giving

$$
\frac1{16}
 \left(\int_{H_+} f T_+ |P_t(zw)|^2\,d\mu\right)
 \left(\int_{H_-} \bar T_- |P_t(zw)|^2\,d\mu\right)+o(1).
$$

 The two distinct phase centers prevent any other cancellation, since all unshifted polynomials are fixed as $D\to\infty$. By [(24.4.65)](#equation-mixed-frequencies-in-the-original-cycle-test-strictly-positive-sums-and-small-schatten) and [(24.4.61)](#equation-mixed-frequencies-in-the-original-cycle-test-inserting-very-high-mixed-frequencies) this proves [(24.4.53)](#equation-mixed-frequencies-in-the-original-cycle-test-result-2) for the third version.

<a id="part-mixed-frequencies-in-the-original-cycle-a-limitation-of-the-zero-sum-method"></a>

#### (x) A limitation of the zero-sum method

In the third version the smallness can include

<a id="equation-mixed-frequencies-in-the-original-cycle-test-a-limitation-of-the-zero-sum"></a>

$$
\|T_{\widetilde\rho}-P\|\,\|\widetilde\rho\|_\infty^h\to0
                  \qquad(h=1,2,\ldots),
\tag{24.4.66}
$$

 as in [(24.4.44)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-3). Indeed in the initial dispersion the bound $1+\|p\|_\infty$ on $\|\rho_0\|_\infty$ can be fixed before choosing $t$. Carry it through the Blaschke products and smoothing, then allow another factor $3/2$ in [Proposition 24.4.8(ix)](#part-mixed-frequencies-in-the-original-cycle-strictly-positive-sums-and-small-schatten-norms-down-to-every). Both choices of spreading parameter can give an operator error smaller than any prescribed tolerance for this upper bound. Use a diagonal over $h$.

There is a direct reason why [Proposition 24.4.8(viii)](#part-mixed-frequencies-in-the-original-cycle-both-sums-zero-with-small-centered-operator-norm) cannot give [(24.4.66)](#equation-mixed-frequencies-in-the-original-cycle-test-a-limitation-of-the-zero-sum) together with its fixed angular low cell. Return to notation $\mu=\rho\,dm_2$ for any sequence satisfying [(24.4.52)](#equation-mixed-frequencies-in-the-original-cycle-test-result), [(24.4.54)](#equation-mixed-frequencies-in-the-original-cycle-test-masks-and-their-stability)–[(24.4.55)](#equation-mixed-frequencies-in-the-original-cycle-test-masks-and-their-stability-2), with $n\to\infty$. Suppose $a=\|T_\rho-P\|$, $C=\|\rho\|_\infty$ obey $a\sqrt C\to0$. Assume also that the simultaneous low event differs in mass by $o(1)$ in symmetric difference from a fixed product set $L=L_z\times L_w$. Then the pairing in [(24.4.53)](#equation-mixed-frequencies-in-the-original-cycle-test-result-2) tends to zero uniformly when **both power sums are zero**. No product form is needed for the simultaneous high event $H'$.

In fact the balanced tests here have the form $G=g(y)$, $y=x_2/x_1$ componentwise. The low event can first be replaced by $L$ at cost $o(1)$. With $\alpha=F\mathbf1_{H'}\rho,\ \beta=\mathbf1_L\rho$ the ratio density and the row to be integrated against $g$ are

$$
d(y)=\int\rho(x)\rho(xy)\,dm_2(x),\qquad
       h(y)=\int\alpha(x)\beta(xy)\,dm_2(x).
$$

 For Fourier convention $\widehat f(t)=\int x^{-t}f(x)\,dm_2(x)$, their coefficients are $|\widehat\rho(t)|^2$ and $\widehat\alpha(-t)\widehat\beta(t)$. Every nonconstant coefficient of $\rho$ has modulus at most $a$, so

$$
\|d-1\|_2^2\le a^2\|\rho\|_2^2\le a^2 C=o(1).
$$

 Also $\sup_t|\widehat\beta(t)-\widehat{\mathbf1_L}(t)|\le a$ by the product representation and the definition of $a$. Thus replacing $\beta$ by $\mathbf1_L$ in $h$ costs at most $a\|\alpha\|_2\le a\sqrt C=o(1)$ in Haar second norm. For each fixed frequency $t$, $\widehat\alpha(-t)=o(1)$, since the high indicator may be replaced by $q_{z,n}q_{w,n}$ up to $o(1)$ in first mean under $\mu$, and their delays cancel any fixed negative indices. The resulting analytic row pairing is $o(1)$ by [(24.4.52)](#equation-mixed-frequencies-in-the-original-cycle-test-result). As $|\widehat\alpha|\le1$ and $\widehat{\mathbf1_L}\in\ell^2$ is fixed, dominated convergence gives $\|h\|_2=o(1)$. Now $|h|\le d$, so

$$
\int |h|^2/d\,dm_2
           \le 2\|h\|_2^2+\int_{\{d<1/2\}}d\,dm_2=o(1),
$$

 using $\|d-1\|_2=o(1)$. Cauchy–Schwarz with $\int|g|^2 d\,dm_2\le1$ proves the assertion. This explains the distinction between the two power conditions in the presence of the additional bound. It does not give such a restriction for arbitrary moving low events.

<a id="part-mixed-frequencies-in-the-original-cycle-scope"></a>

#### (xi) Scope

The changes in [Proposition 24.4.8(vi)](#part-mixed-frequencies-in-the-original-cycle-inserting-very-high-mixed-frequencies) insert information at mixed frequencies of both signs, above any previously specified finite cutoff. The single-coordinate leaf test cannot use these frequencies in both samples at once. The cycle test can. Vanishing centered conditional operator norm still permits this phenomenon, including the case of zero total powers. The proof of [Proposition 24.4.8(viii)](#part-mixed-frequencies-in-the-original-cycle-both-sums-zero-with-small-centered-operator-norm) gives no vanishing $\mathcal S^4$ bound for that case. The stronger Schatten assertion of [Proposition 24.4.8(ix)](#part-mixed-frequencies-in-the-original-cycle-strictly-positive-sums-and-small-schatten-norms-down-to-every) uses strictly positive power sums. We do not impose [Proposition 25.2.4](stopped-histories-and-physical-laws.md#proposition-fourier-mass-on-algebraic-curves)'s entire algebraic-curve Fourier mass condition on the final law.

There is no conflict with [(24.4.41)](#equation-separated-fourier-rectangles-for-the-singular-tests-balanced-powers-on-independent-pairs-2). Its low cells have undergone a positive smoothing that limits their degrees separately in both coordinates. That step can remove the mixed frequencies used here. [Proposition 24.4.8(iii)](#part-mixed-frequencies-in-the-original-cycle-placing-the-masks-on-separate-angular-arcs) offers angular control of the masks before that smoothing. [Proposition 24.4.7](#proposition-prescribing-the-joint-law-of-the-two-orders) gives a separate construction with prescribed joint order law. One can ask whether a product table on the **smoothed** laws allows the crossed cells to be controlled using several independent samples and the separated degrees. These deductions are conditional on failure and the non-strict endpoint. They establish neither failure nor a strict endpoint estimate.

<a id="proposition-radial-labels-and-simultaneous-delayed-masks"></a>

### Proposition 24.4.9. Radial labels and simultaneous delayed masks (conditional)

Conditional proof under $s=S_z(m,\delta)\le1$ and failure for that same class. The objective is to compare the frequencies in [Proposition 24.4.6](#proposition-separated-fourier-rectangles-for-the-singular-tests) with the original physical order in [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber), allowing a measurable choice of frequency among arbitrarily many possibilities.

<a id="part-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions"></a>

#### (i) Hypotheses and conclusions

Fix $m$ and $0<\delta<1$, put $A=A(\mathbb D^2)$, and take rows $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the **closed bidisk**. All limits are along a sequence of tests. In the first coordinate assume [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) with the regularity of [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber). Thus $\mu$ has a strictly positive trigonometric polynomial density relative to product Haar, $d\mu=dm(\zeta)d\mu_\zeta(w)$ with normalized Haar $dm$, and there is an error row $E$ with

$$
\operatorname*{ess\,sup}_\zeta
    \left(\int |E|^2\,d\mu_\zeta\right)^{1/2}\le\rho\to0,\qquad
                 \int(F-E)G\,d\mu=0\quad(G\in A^m).
$$

 For simultaneous conclusions in both directions use [Lemma 25.2.5](stopped-histories-and-physical-laws.md#lemma-two-stopped-coordinates), requiring these conditions also with the coordinates exchanged. One may use a fixed finite list of laws at the same parent and take $\rho$ to be the largest error bound.

Use the first Wold model of $H=\overline A^{\,L^2(\mu)}$, with $X$ representing $1$, and put $x(c)=\|X(c)\|^2$. Here $X$ is a vector polynomial for each test, $x=1$ on the circle, $0\le x\le1$ in the disk, and $x(0)=o(1)$. Let $U=U(\zeta,w)$ be the label in [(25.1.21)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label), exactly uniform on $[0,1]$ given $\zeta$. Define

<a id="equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions"></a>

$$
\boxed{\quad a_0=0,\qquad a_n(\zeta)=\max_{0\le r\le1-1/n}x(r\zeta),\qquad
 N_z=\min\{n\ge1:U\le a_n(\zeta)\}.\quad}
\tag{24.4.67}
$$

 Use $\min\emptyset=\infty$, an event of probability zero since $a_n\uparrow1$. These are measurable quantities, and the conditional CDF of $N_z$ at $n\ge1$ is exactly $a_n$. The second coordinate uses $y,V,b_n(\omega),N_w$ in place of $x,U,a_n(\zeta),N_z$. The maximum in [(24.4.67)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions) enforces exact monotonicity.

For an integer $K\ge1$ consider arrays, over **all positive integers** $n$, satisfying

<a id="equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-2"></a>

$$
q_n\in z^{Kn} A,\qquad z^n(1-q_n)=FJ_n,\qquad J_n\in A^m,\qquad
 \sup_n\|\operatorname{dist}(q_n,[0,1])\|_\infty+
            \rho\sup_n\|J_n\|_\infty=o(1).
\tag{24.4.68}
$$

 All range estimates can be checked on the torus, since a closed convex range bound passes inside by Poisson integration. The lift budget here is slow relative to the error in [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). This implies the small-budget product in [(24.4.35)](#equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law) since $D_F(\mu)\le\rho$. The reverse comparison of these errors is not assumed.

For **every** array as in [(24.4.68)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-2), even if $\rho$ in its budget product is replaced by $d=D_F(\mu)=\sup_{\|G\|_\infty\le1,\ G\in A^m}|\int FG\,d\mu|$,

<a id="equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-3"></a>

$$
\sup_{n\ge1}\int|q_n-\mathbf1_{\{N_z>n\}}|^2\,d\mu=o(1).
\tag{24.4.69}
$$

 For a **suitable choice** in [(24.4.68)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-2) one has, for every fixed $\eta>0$,

<a id="equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-4"></a>

$$
\boxed{\quad
 \int\sup_{n\ge1}
    \mathbf1_{\{|U-a_n(\zeta)|>\eta\}}
             |q_n-\mathbf1_{\{N_z>n\}}|^2\,d\mu=o(1).
       \quad}
\tag{24.4.70}
$$

 Consequently for this choice

<a id="equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-5"></a>

$$
\boxed{\quad
 \int\sup_{n\ge1}\int |q_n-\mathbf1_{\{N_z>n\}}|^2\,
                     d\mu_\zeta(w)\,dm(\zeta)=o(1).
       \quad}
\tag{24.4.71}
$$

 All three conclusions hold for the rounded masks $\mathbf1_{\{\Re q_n>1/2\}}$ as well, since a wrong decision costs at least $1/4$ in the squared error. The choice in [(24.4.70)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-4) can serve the whole fixed finite list of laws in that coordinate, with each law's own $U,x,N_z$. One can let $K\to\infty$ sufficiently slowly. Use separate arrays on the two axes. The estimates are simultaneous, so a fixed number of factors on either axis may be compared by telescoping. There is no assertion of independence between labels on the two axes of one sample.

<a id="part-radial-labels-and-simultaneous-delayed-masks-radial-comparisons-with-a-stopped-point"></a>

#### (ii) Radial comparisons with a stopped point

We use [(25.4.31)](stopped-histories-and-physical-laws.md#equation-radial-and-dyadic-projection-levels-slow-variation-and-radial-order)–[(25.4.32)](stopped-histories-and-physical-laws.md#equation-radial-and-dyadic-projection-levels-slow-variation-and-radial-order-2). In particular for each fixed $0<R<1$, writing $\varrho$ for pseudohyperbolic distance, the two quantities

$$
e_R(\zeta)=
 \sup_{0\le r<1}\ \sup_{\varrho(c,r\zeta)\le R}|x(c)-x(r\zeta)|,
 \qquad
 v(\zeta)=\sup_{0\le r\le s\le1}(x(r\zeta)-x(s\zeta))_+
$$

 have Haar first means $o(1)$. Points on a radius whose depths $1-r$ have ratio between $1/L$ and $L$ have pseudohyperbolic distance at most $1-1/L$, for $L\ge1$. It follows that, for every fixed $L\ge1$,

<a id="equation-radial-labels-and-simultaneous-delayed-masks-radial-comparisons-with-a-stopped-point"></a>

$$
\int\sup_{n\ge1}(a_{\lceil Ln\rceil}-a_n)\,dm=o(1),\qquad
                      \int a_{\lceil L\rceil}\,dm=o(1).
\tag{24.4.72}
$$

 For the first bound compare the newly included radial segment to the old last point, using the ratio bound $L+1$. For the second compare to $0$ and use $x(0)=o(1)$.

Let $c$ be any Brownian stopping point before exit in the first disk, started at zero. Write $\beta$ for its law and $\zeta$ for the exit. Then the joint law is $d\beta(c)P_c(\zeta)dm(\zeta)$, and the exit is Haar. Put $d_c=1-|c|$. For fixed $M>1,\alpha>0$, the following implications hold **simultaneously over all** $n\ge1$, except on a set of that joint law of mass $o(1)$:

<a id="equation-radial-labels-and-simultaneous-delayed-masks-radial-comparisons-with-a-stopped-point-2"></a>

$$
\begin{array}{ll}
 n d_c\le M       &\Longrightarrow\quad x(c)\ge a_n(\zeta)-\alpha,\\
 n d_c\ge 1/M     &\Longrightarrow\quad x(c)\le a_n(\zeta)+\alpha .
 \end{array}
\tag{24.4.73}
$$

 Indeed $|\zeta-c|\le Ld_c$ except for probability $O(1/L)$ by the Poisson tail. On this event $c$ and $(1-d_c)\zeta$ have pseudohyperbolic distance bounded by $R_L<1$, since $|1-\bar c(1-d_c)\zeta|\le (L+1)d_c$ and the numerator in $1-\varrho^2$ is at least $d_c^2$. Replace $x(c)$ by $x((1-d_c)\zeta)$ with error at most $e_{R_L}$. In the first line, if $d_c\le1/n$, use $v$. If $1/n<d_c\le M/n$, compare with $x((1-1/n)\zeta)$ at fixed depth ratio and use $v$ for the maximum. In the second line, a depth at least $1/n$ is already included in the maximum. Otherwise compare at ratio at most $M$. The exceptional bounds are uniform in the stop. Take the sequence limit at fixed $L$, then $L\to\infty$. In particular [(24.4.73)](#equation-radial-labels-and-simultaneous-delayed-masks-radial-comparisons-with-a-stopped-point-2) applies to a hit defined using the profile of a different law in the list, with $x,a_n$ still those of the law being tested.

<a id="part-radial-labels-and-simultaneous-delayed-masks-arbitrary-masks-at-a-single-moving-index"></a>

#### (iii) Arbitrary masks at a single moving index

Let $P_{\ge n}$ be the orthogonal projection in $H$ onto $z^n H$, and $P_{<n}=I-P_{\ge n}$. Since $q_n\in z^nH$,

$$
\|P_{\ge n}1-q_n\|_2
 \le 2\|\Im q_n\|_\infty+\rho\|J_n\|_\infty .
$$

 In fact test $1-\bar q_n$ against $z^n h$ with $h\in A$ of second norm at most one. Replacing $\bar q_n$ by $q_n$ costs the first term. The integral left is $\int FJ_n h\,d\mu=\int EJ_n h\,d\mu$, giving the other term. Use density and isometry of the shift.

Take $r=e^{-1/n}$ and let $c$ be the first hit of this circle. Its angular law is Haar. Write $V_c$ for the physical wandering function of the constant vector $X(c)$, as in [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber). By [(36.1.11)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-the-projections-in-physical-space), the joint sample from the hit, exit and conditional physical law satisfies

$$
\mathbb E |P_{<n}1-V_c|^2
  =\sum_{k<n}(1-r^{2k})\|X_k\|^2+
          \sum_{k\ge n}r^{2k}\|X_k\|^2=o(1)
$$

 uniformly in $n$, where $X_k$ are the Taylor coefficients. Here [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) implies $\|M_F^*1\|\le\rho$, so [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3) applies. The two outside ranges $k<\lambda n,\ k>Ln$ cost at most $2\lambda+e^{-2L}$, and the intervening range meets boundedly many octaves for fixed $0<\lambda<1<L$.

By [(25.1.18)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by) and [(25.1.43)](stopped-histories-and-physical-laws.md#equation-changing-the-law-of-the-label-at-reading-the-label-at-arbitrary-stopping), $V_c$ differs from $\mathbf1_{\{U\le x(c)\}}$ by $o(1)$ in joint second norm. The first comparison is uniform at fixed $c$ under $P_c\,d\mu$. The second is between indicators. Now $1-e^{-1}\le n d_c\le1$, so [(24.4.73)](#equation-radial-labels-and-simultaneous-delayed-masks-radial-comparisons-with-a-stopped-point-2) shows $x(c)-a_n(\zeta)=o(1)$ in joint first mean. The threshold change costs exactly this mean absolute difference in squared norm, since $w$ is sampled from $\mu_\zeta$ independently of the hit given $\zeta$. This proves [(24.4.69)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-3) for [(24.4.68)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-2). The argument does not interchange the supremum over $n$ and the physical integral.

For the weaker budget assumption $d\sup_n\|J_n\|_\infty=o(1)$, take a comparison array $\widehat q_n$ with delay at least $n$ and the full [(24.4.68)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-2) budget, available by the default construction in [Proposition 24.4.9(vii)](#part-radial-labels-and-simultaneous-delayed-masks-combining-the-factors-and-preserving-the-exact-lift). As in [(24.4.36)](#equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law-2), $q_n(1-\widehat q_n)$ and $\widehat q_n(1-q_n)$ are row pairings with analytic columns, since the high factor cancels all $n$ negative powers needed for the other factor's lift. The moduli of their integrals are at most $2d\sup_n(\|J_n\|_\infty+\|\widehat J_n\|_\infty)=o(1)$. Both products are uniformly within $o(1)$ of $[0,1]$, so the integrals of their moduli are also $o(1)$. Subtract the products and use boundedness to get $\sup_n\int|q_n-\widehat q_n|^2d\mu=o(1)$, proving the extension.

<a id="part-radial-labels-and-simultaneous-delayed-masks-two-analytic-factors-for-a-level"></a>

#### (iv) Two analytic factors for a level

We construct the array giving [(24.4.70)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-4). Start with a fixed integer $K$, a fixed rational mesh of $[0,1]$ with interior levels $t$, and the fixed list of laws. Use one index $j$ per law and interior level. Denote their total number by $J$, set $D=K+J$, and take a fixed $M>2$, to be made large after $D$ is fixed. For each $j$ let $\beta_j$ be the law of the first hit of level $t$ in that law's first profile. The levels exceed all initial values for sufficiently late tests. Each hit set is compact in the disk for that test by polynomial continuity and unit boundary norm. The identity

<a id="equation-radial-labels-and-simultaneous-delayed-masks-two-analytic-factors-for-a-level"></a>

$$
\int P_c(\zeta)\,d\beta_j(c)=1
\tag{24.4.74}
$$

 holds everywhere on the circle by the exit law and continuity.

Use the Borel filters from [Proposition 25.1.3(v)](stopped-histories-and-physical-laws.md#part-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-same-label),

$$
Q_c=FG_c,\quad Q_c(c,w)=1,\qquad
 \sup_c\|\operatorname{dist}(Q_c,[0,1])\|_\infty+
                   \rho\sup_c\|G_c\|_\infty=o(1).
$$

 One common slow choice is allowed by [(25.1.43)](stopped-histories-and-physical-laws.md#equation-changing-the-law-of-the-label-at-reading-the-label-at-arbitrary-stopping). In particular, for each **target** law in the list, with its own $U,x$, and **every** $j$,

<a id="equation-radial-labels-and-simultaneous-delayed-masks-two-analytic-factors-for-a-level-2"></a>

$$
\int\!\int P_c(\zeta)
    |Q_c(\zeta,w)-\mathbf1_{\{U(\zeta,w)\le x(c)\}}|\,
                     d\beta_j(c)d\mu(\zeta,w)=o(1).
\tag{24.4.75}
$$

 Indeed [Proposition 25.1.3(v)](stopped-histories-and-physical-laws.md#part-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-same-label) gives the second norm approximation to the rounded filter uniformly at fixed $c$ under $P_c\,d\mu$. [(25.1.43)](stopped-histories-and-physical-laws.md#equation-changing-the-law-of-the-label-at-reading-the-label-at-arbitrary-stopping) applies to the Brownian stopping time defining $\beta_j$ even when this uses a different profile. Its error is integrated against the ordinary hit and exit law and the target conditional sample. This is the only comparison between different laws needed below.

<a id="part-radial-labels-and-simultaneous-delayed-masks-broad-poisson-kernels"></a>

#### (v) Broad Poisson kernels

Let $\widehat P_{c,n}$ be the convolution in the angular variable of $P_c$ with the square of the Fejér kernel of order $\lfloor n/2\rfloor+1$, normalized to have integral one after squaring. Use the convention that order $l$ means degree $l-1$. This is a positive trigonometric approximation of degree at most $n$. Its convolution kernel has first and second absolute angular moments bounded by $C/n,C/n^2$. Indeed the Fejér kernel before squaring is $l^{-1}|\sum_{h<l,\ h\ge0} e^{ihu}|^2$, bounded by $Cl(1+l|u|)^{-2}$ on $[-\pi,\pi]$ and at least $cl$ on $|u|\le1/l$. Hence the normalized square is bounded by $Cl(1+l|u|)^{-4}$. For the Poisson kernel itself,

$$
\left|\frac{P_c(\zeta e^{iu})}{P_c(\zeta)}-1\right|
             \le 2|u|/d_c+|u|^2/d_c^2
$$

 by comparing the two squared distances in the quotient, using $|\zeta e^{iu}-c|\ge d_c$. Thus for $nd_c\ge M$,

$$
|\widehat P_{c,n}-P_c|\le(C/M)P_c.
$$

 Define boundary functions

$$
B_{nj}=\int_{nd_c\ge M}\widehat P_{c,n}Q_c\,d\beta_j(c)
       =F\widetilde G_{nj},\qquad
 \widetilde G_{nj}=\int_{nd_c\ge M}\widehat P_{c,n}G_c\,d\beta_j(c).
$$

 Then $z^n\widetilde G_{nj}\in A^m$, and by [(24.4.74)](#equation-radial-labels-and-simultaneous-delayed-masks-two-analytic-factors-for-a-level)

<a id="equation-radial-labels-and-simultaneous-delayed-masks-broad-poisson-kernels"></a>

$$
\|\widetilde G_{nj}\|_\infty\le(1+C/M)\sup_c\|G_c\|_\infty,\qquad
 \|\operatorname{dist}(B_{nj},[0,1])\|_\infty\le C/M+o(1).
\tag{24.4.76}
$$

 The shifted integral is an algebra integral, using Borel choices in a separable algebra and the compactness for each individual hit law. The range bound here is on the torus since the factors can have negative powers.

<a id="part-radial-labels-and-simultaneous-delayed-masks-narrow-poisson-kernels"></a>

#### (vi) Narrow Poisson kernels

Put

$$
C_{nj}=\int_{nd_c\le1/M} P_c(1-Q_c)\,d\beta_j(c).
$$

 Its distance from $[0,1]$ is uniformly $o(1)$ by [(24.4.74)](#equation-radial-labels-and-simultaneous-delayed-masks-two-analytic-factors-for-a-level). As in [(25.1.26)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2), $P_c(1-Q_c)$ extends in $zA$ since

$$
P_c(\zeta)=\frac{(1-|c|^2)\zeta}{(\zeta-c)(1-\bar c\zeta)}
$$

 on the circle and $1-Q_c$ vanishes at $z=c$. Compactness gives $C_{nj}\in zA$. We need a much larger delay. Divide $1-Q_c$ by $(z-c)/(1-\bar c z)$, with quotient norm at most $1+o(1)$ by the boundary norm. For $b\in\mathbb D$,

$$
|C_{nj}(b,w)|\le(1+o(1))|b|
 \int_{nd_c\le1/M}\frac{1-|c|^2}{|1-\bar c b|^2}\,d\beta_j(c).
$$

 This is the estimate of [(25.2.10)](stopped-histories-and-physical-laws.md#equation-the-range-on-every-stopped-slice-a-bound-before-a-level-independent-2) restricted to the indicated centers. The integral over all centers of $(1-|c|^2|b|^2)/|1-\bar c b|^2$ equals one by Poisson extension of [(24.4.74)](#equation-radial-labels-and-simultaneous-delayed-masks-two-analytic-factors-for-a-level). On $|b|=e^{-1/(Dn)}$ the ratio of the two integrands is at most $2d_c/(1-|b|^2)\le C D/M$ on the narrow set. We obtain

$$
\sup_{|b|=e^{-1/(Dn)},\,|w|\le1}
                          |C_{nj}(b,w)|\le C D/M.
$$

Fix $\phi\in C^\infty_c(\mathbb R)$ equal to one on $[-1,1]$ and supported in $[-2,2]$, and let $S_l$ have multiplier $\phi(k/l)$ in the first coordinate. The boundary function $S_l C_{nj}$ is obtained from the values at radius $e^{-1/l}$ by the multiplier $e^{k/l}\phi(k/l)$. Its convolution norm is uniformly bounded. Indeed the kernel has pointwise bounds $Cl$ by summation and $C/(l|1-e^{iu}|^2)$ by two finite differences of the smooth compactly supported symbol. Integrating the minimum proves the assertion. With $l=Dn$ this gives

<a id="equation-radial-labels-and-simultaneous-delayed-masks-narrow-poisson-kernels"></a>

$$
H_{nj}=C_{nj}-S_{Dn}C_{nj}\in z^{Dn}A,\qquad
                     \|H_{nj}-C_{nj}\|_\infty\le C D/M .
\tag{24.4.77}
$$

 The subtraction enforces the delay. No lifting through $F$ is required of the subtracted part.

<a id="part-radial-labels-and-simultaneous-delayed-masks-combining-the-factors-and-preserving-the-exact-lift"></a>

#### (vii) Combining the factors and preserving the exact lift

Take a default array $q_n^0$ as in [(24.4.68)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-2) with delay $Dn$ and columns $J_n^0$. For clarity, use [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) with a polynomial $h(0)=0,\ h(1)=1$ mapping the disk of radius $1+\lambda$ into a small neighborhood of the real unit interval. The neighborhood tends to zero with the ellipse slack there. Apply [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with powers $n,(D+1)n$ and slack smaller than $\lambda$, obtaining $z^n(1-v_n)=FG_n^0$ with $v_n\in z^{Dn}A,\ \|v_n\|_\infty\le1+\lambda$. Then $q_n^0=h(v_n)$, $J_n^0=G_n^0[(1-h(v_n))/(1-v_n)]$ with the bracket evaluated as a polynomial. For fixed parameters the budget is independent of $n$, so the accuracy can decrease slowly relative to $\rho$.

Use any ordering of the $J$ indices and set

<a id="equation-radial-labels-and-simultaneous-delayed-masks-combining-the-factors-and-preserving-the"></a>

$$
A_n=1-(1-q_n^0)\prod_{j=1}^J(1-H_{nj}),\qquad
               q_n=A_n\prod_{j=1}^J(1-B_{nj}).
\tag{24.4.78}
$$

 Here $A_n\in z^{Dn}A$ since all nonconstant terms of the expansion contain a delayed factor. As $z^n B_{nj}\in A$, $q_n\in z^{(D-J)n}A=z^{Kn}A$. The identity $z^n(1-q_n)=FJ_n$ holds with

<a id="equation-radial-labels-and-simultaneous-delayed-masks-combining-the-factors-and-preserving-the-2"></a>

$$
J_n=J_n^0\prod_{j=1}^J(1-H_{nj})
        +\sum_{j=1}^J z^n A_n\widetilde G_{nj}
                                      \prod_{i<j}(1-B_{ni}).
\tag{24.4.79}
$$

 The $j$-th summand can use at most $jn$ negative powers before multiplication by $z^n A_n$, so every column belongs to $A^m$. This is an exact algebra identity by telescoping on the torus. At fixed $D,J$ and $M$ sufficiently large,

<a id="equation-radial-labels-and-simultaneous-delayed-masks-combining-the-factors-and-preserving-the-3"></a>

$$
\begin{aligned}
 \sup_n\|J_n\|_\infty
   &\le C_J\left(\sup_n\|J_n^0\|_\infty+\sup_c\|G_c\|_\infty\right),\\
 \sup_n\|\operatorname{dist}(q_n,[0,1])\|_\infty
   &\le C_J D/M+o_{J,D,M}(1).
 \end{aligned}
\tag{24.4.80}
$$

 These follow from [(24.4.76)](#equation-radial-labels-and-simultaneous-delayed-masks-broad-poisson-kernels)–[(24.4.77)](#equation-radial-labels-and-simultaneous-delayed-masks-narrow-poisson-kernels) by bounded products. For the range claim replace each input by a nearest real value in $[0,1]$ and telescope. The real formula maps the full input cube into $[0,1]$.

<a id="part-radial-labels-and-simultaneous-delayed-masks-simultaneous-errors-for-the-chosen-array"></a>

#### (viii) Simultaneous errors for the chosen array

Fix one target law $\mu$. Define the real functions

$$
\begin{aligned}
 B^*_{nj}(\zeta,w)&=\int_{nd_c\ge M}P_c(\zeta)
                  \mathbf1_{\{U(\zeta,w)\le x(c)\}}\,d\beta_j(c),\\
 H^*_{nj}(\zeta,w)&=\int_{nd_c\le1/M}P_c(\zeta)
                  \mathbf1_{\{U(\zeta,w)> x(c)\}}\,d\beta_j(c).
 \end{aligned}
$$

 They lie in $[0,1]$. By [(24.4.74)](#equation-radial-labels-and-simultaneous-delayed-masks-two-analytic-factors-for-a-level)–[(24.4.77)](#equation-radial-labels-and-simultaneous-delayed-masks-narrow-poisson-kernels), at each $j$

<a id="equation-radial-labels-and-simultaneous-delayed-masks-simultaneous-errors-for-the-chosen-array"></a>

$$
\int\sup_{n\ge1}
         (|B_{nj}-B^*_{nj}|+|H_{nj}-H^*_{nj}|)\,d\mu
                                 \le C D/M+o(1).
\tag{24.4.81}
$$

 Indeed in the term involving $Q_c$ take the absolute value inside the $c$-integral and discard the width restriction. The same integrable error in [(24.4.75)](#equation-radial-labels-and-simultaneous-delayed-masks-two-analytic-factors-for-a-level-2) dominates every index. The remaining two errors are uniform.

Fix $0<\eta<1$, take mesh less than $\eta/3$, and let $\alpha=\eta/4$. Write $p_j(\zeta)$ for the probability, under $P_c(\zeta)d\beta_j(c)$, that either implication of [(24.4.73)](#equation-radial-labels-and-simultaneous-delayed-masks-radial-comparisons-with-a-stopped-point-2) fails for **some** $n$. Thus $\int p_j\,dm=o(1)$. For fixed $(\zeta,w)$ the next estimates hold for all $n$ using exactly those errors.

- If $U<a_n-\eta$, choose an interior grid level $U+\alpha<t<a_n-\alpha$ belonging to the target law, with index $j$. Outside the exceptional centers, $x(c)=t$ forces $nd_c>M$ by the first line of [(24.4.73)](#equation-radial-labels-and-simultaneous-delayed-masks-radial-comparisons-with-a-stopped-point-2). Thus $B^*_{nj}\ge1-p_j(\zeta)$.

- If $U>a_n+\eta$, choose a target level $a_n+\alpha<t<U-\alpha$. Now $x(c)=t$ forces $nd_c<1/M$ by the second line, so $H^*_{nj}\ge1-p_j(\zeta)$. Moreover at **every** index $i$, on the broad set $nd_c\ge M$ one has $x(c)\le a_n+\alpha<U$ outside its exceptional centers. Hence $B^*_{ni}\le p_i(\zeta)$, even when the hit defining $\beta_i$ uses a different law.

To see the effect on [(24.4.78)](#equation-radial-labels-and-simultaneous-delayed-masks-combining-the-factors-and-preserving-the), first replace the default input by its nearest real value in $[0,1]$, and the other factors by $H^*,B^*$. For that real formula the first case makes the output at most $p_j$. The second makes it at least $1-p_j-\sum_i p_i$, by $1-\prod(1-u_i)\le\sum u_i$ for $u_i\in[0,1]$. Restore the inputs using [(24.4.81)](#equation-radial-labels-and-simultaneous-delayed-masks-simultaneous-errors-for-the-chosen-array) and telescoping. Squared errors are bounded by a fixed multiple of absolute errors for bounded outputs. Thus the left side of [(24.4.70)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-4) is at most

$$
C_J D/M+o_{J,D,M,\eta}(1).
$$

 There is no summation over $n$. This calculation proves the claim simultaneously for each law in the fixed list.

Choose a sequence of tolerances tending to zero. At each stage first fix $\eta$ tending to zero, the mesh, and $K$ (either fixed or increasing), hence $J,D$. Then take $M$ large enough for all fixed range and comparison errors, and take the test index sufficiently late for all remaining errors, including $\rho\sup_n\|J_n\|_\infty$ by [(24.4.80)](#equation-radial-labels-and-simultaneous-delayed-masks-combining-the-factors-and-preserving-the-3). Increasing the stage sufficiently slowly gives [(24.4.68)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-2) and [(24.4.70)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-4) for every fixed $\eta>0$, by monotonicity of the restricted supremum. Take a common diagonal for both axes when required.

For [(24.4.71)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-5), for each $n$ the conditional probability of $|U-a_n|\le\eta$ is at most $2\eta$. Bound the complement by the conditional integral of the supremum in [(24.4.70)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-4), take the supremum of the conditional errors over $n$, then integrate. The upper limit is at most $C\eta$, proving [(24.4.71)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-5) as $\eta\downarrow0$.

<a id="part-radial-labels-and-simultaneous-delayed-masks-partitions-independent-pairs-and-the-limits-on-cycles"></a>

#### (ix) Partitions, independent pairs and the limits on cycles

For every countable measurable partition $\{I_l\}$ of the first circle and arbitrary integers $n_l\ge1$, [(24.4.71)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-5) yields

<a id="equation-radial-labels-and-simultaneous-delayed-masks-partitions-independent-pairs-and-the-limits"></a>

$$
\sup_{\{I_l,n_l\}}\sum_l \int_{\{\zeta\in I_l\}}
          |q_{n_l}-\mathbf1_{\{N_z>n_l\}}|^2\,d\mu=o(1).
\tag{24.4.82}
$$

 More generally one may choose the index by any extra variable conditionally independent of $w$ given $\zeta$, since the conditional error is then an average of the errors under the supremum in [(24.4.71)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-5). A selector $n$ depending on the entire physical pair is allowed by [(24.4.70)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-4) if $\lim_{\eta\downarrow0}\limsup\Pr(|U-a_n|\le\eta)=0$. For example the supremum estimate does not justify selecting the very index $N_z$ at the transition.

For independent pairs at arbitrary laws satisfying the assumptions of [Proposition 24.4.9(i)](#part-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions), even [(24.4.69)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-3) suffices for

<a id="equation-radial-labels-and-simultaneous-delayed-masks-partitions-independent-pairs-and-the-limits-2"></a>

$$
q_{N_z^{(2)}}^{(1)}=\mathbf1_{\{N_z^{(1)}>N_z^{(2)}\}}
                         +o_{L^2(\mu^1\otimes\mu^2)}(1).
\tag{24.4.83}
$$

 Here the array on the left belongs to the first pair, evaluated at its own physical point. The assertion follows by conditioning on the second pair. For independent pairs one may use either axis on each side. At a common first fiber the comparison of the two $N_z$'s holds for conditionally independent samples by [(24.4.71)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-5) with the chosen arrays, and similarly for two $N_w$'s at a common second fiber. For any fixed $C\ge1$ the probability that the two indices are within a factor $C$ is $o(1)$ in these settings. Indeed the conditional probability for the first index at a fixed second index $n$ is

$$
a_{\lfloor Cn\rfloor}-a_{\lceil n/C\rceil-1}.
$$

 The first mean of the supremum over $n$ tends to zero by [(24.4.72)](#equation-radial-labels-and-simultaneous-delayed-masks-radial-comparisons-with-a-stopped-point). For $n\le2C$ use $a_{\lceil 2C^2\rceil}$, and otherwise the ratio of the two integer subscripts is at most $2C^2$. For samples at a common vertex with the same conditional law, the ordering of these indices therefore agrees with that of labels as in [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber) up to vanishing mass, by monotonicity in $U$ and the tie estimate.

Consequently on any fixed finite graph of independent physical pairs, including a cycle, the incident order comparisons in either axis can be read simultaneously by [(24.4.83)](#equation-radial-labels-and-simultaneous-delayed-masks-partitions-independent-pairs-and-the-limits-2). For comparisons of conditionally independent samples from one fiber in [Proposition 24.3.1](#proposition-ordered-conditional-samples-on-alternating-trees), use the chosen arrays and [(24.4.71)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-5). These are comparisons in probability or second norm, and the selected index can be merely measurable. Such substitution in an analytic array need not yield an analytic function in all graph variables.

In particular [Proposition 24.4.6](#proposition-separated-fourier-rectangles-for-the-singular-tests)'s finite frequency cuts on an original law satisfying [Proposition 24.4.9(i)](#part-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions) may use the events $N_z>n$ and $N_w>n'$ in place of the rounded masks, at vanishing error for any fixed list, using [(24.4.69)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-3). On increasing finite lists a slow diagonal is available. The proof does not transfer $N_z,N_w$ as physical functions to the smoothed law in [(24.4.39)](#equation-separated-fourier-rectangles-for-the-singular-tests-smoothing-without-losing-the-negative-shifts-2). That comparison tests an analytic class, and the original labels are measurable. Nor does the argument supply labels as in [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber) on a general [(24.4.31)](#equation-separated-fourier-rectangles-for-the-singular-tests-statement) law without the hypotheses of [Proposition 24.4.9(i)](#part-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions).

<a id="part-radial-labels-and-simultaneous-delayed-masks-failure-of-the-adaptive-estimate-for-arbitrary-masks"></a>

#### (x) Failure of the adaptive estimate for arbitrary masks

Conditionally on the same sequence of regular tests, begin with any array [(24.4.68)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-2), even with an increasing integer delay $K$. Fix $\epsilon>0$ tending to zero. For each individual test choose a finite list of distinct indices $n$ so large that $a_n\ge1-\epsilon$ everywhere, possible by continuity at the circle. The number of indices may be chosen arbitrarily large. For these indices set

$$
g_n(z)=\epsilon\log\frac{1}
    {1-(1-e^{-1/\epsilon})e^{-i\theta_n}z^{Kn}},
 \qquad       q'_n=q_n+(1-q_n)g_n ,
$$

 using the branch with logarithm zero at $z=0$. Keep $q'_n=q_n$ elsewhere. The power series gives $g_n\in z^{Kn}A$. Its real part is between $-\epsilon\log2$ and $1$, and its imaginary part has modulus at most $\pi\epsilon/2$, because the denominator is in the right half-plane with modulus in $[e^{-1/\epsilon},2]$. The new array satisfies [(24.4.68)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-2) with columns $J_n(1-g_n)$ on the changed list. The range bound follows by comparison with the same formula on the real unit square.

On the set where the angle of $e^{-i\theta_n}\zeta^{Kn}$ is within $e^{-1/\epsilon}$ of zero, the modulus of the denominator is at most $2e^{-1/\epsilon}$, hence $|1-g_n|\le C\epsilon$. There $|1-q'_n|\le C'\epsilon$ for **all** $w$. Choose the phases independently and uniformly. At each $\zeta$ the probability of missing every such set in a list of length $L$ is $(1-e^{-1/\epsilon}/\pi)^L$. With a finite sufficiently large $L$, averaging gives a deterministic choice covering at least half the first circle. Select the first covering index on the union and any index off it. This gives a finite measurable partition. On its covered part the desired target is zero with conditional probability at least $1-\epsilon$, so the left side of [(24.4.71)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-5) for $q'$ is at least

$$
\tfrac12(1-\epsilon)(1-C'\epsilon)^2 .
$$

 This refutes [(24.4.71)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-5) and [(24.4.82)](#equation-radial-labels-and-simultaneous-delayed-masks-partitions-independent-pairs-and-the-limits) for general arrays, and hence also [(24.4.70)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-4) as a statement for every array at every fixed $\eta>0$. It is consistent with [(24.4.69)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-3), where an index is chosen before the first angle. The obstruction concerns the choice of masks under hypothetical failure and makes no assertion of a counterexample to division.

<a id="part-radial-labels-and-simultaneous-delayed-masks-first-open-step"></a>

#### (xi) First open step

The radial labels allow arbitrary first-angle partitions at the level of physical errors. A missing implication for the cycle problem is a uniform analytic test after selecting a frequency from another incident sample. Even when all required comparisons are separated by large ratios, the selectors in [(24.4.83)](#equation-radial-labels-and-simultaneous-delayed-masks-partitions-independent-pairs-and-the-limits-2) need not preserve the balanced Fourier conditions of [(24.4.40)](#equation-separated-fourier-rectangles-for-the-singular-tests-balanced-powers-on-independent-pairs). A related question concerns the two-edge comparison with one selector replaced by bounded trigonometric approximants at the preceding sample's frequency, checking both negative-power allowances and the **sum** of column costs over all selected cells. The present proof also gives no positive lower bound on the probability of simultaneous dominance on two axes for an oppositely ordered joint table. Strictness and the full corona bound remain open.

<a id="proposition-preserving-the-degree-in-the-budget-measure"></a>

### Proposition 24.4.10. Preserving the degree in the budget measure (conditional)

The finite-moment lemma below is unconditional. Its application to [Proposition 24.4.6](#proposition-separated-fourier-rectangles-for-the-singular-tests) retains the original parent and removes the extra unrestricted-frequency probability in [(24.4.34)](#equation-separated-fourier-rectangles-for-the-singular-tests-statement-4). This changes the smoothed cells by vanishing total variation. As in [Proposition 24.4.6](#proposition-separated-fourier-rectangles-for-the-singular-tests) the change from the initial law to the smoothed cells need only be small on analytic tests.

<a id="part-preserving-the-degree-in-the-budget-an-exact-correction"></a>

#### (i) An exact correction

Write $A=A(\mathbb D^2)$, use normalized Haar measure $dm_2$ and Euclidean norms. Let $\|F\|_\infty\le1$, $F\in A^{1\times m}$. Let $p\ge0$ be a trigonometric polynomial of degrees $(D,D')$ (upper bounds), and $0\le L\le D,\ 0\le L'\le D'$ integers. Put

$$
e=\sup_{\|G\|_\infty\le1,\ z^L w^{L'} G\in A^m}
                         \left|\int FG p\,dm_2\right|.
$$

 For every $\tau>0$ there exist a strictly positive polynomial $P\ge p$ of degrees at most $(2D,2D')$ and a continuous row $V$ such that

<a id="equation-preserving-the-degree-in-the-budget-measure-an-exact-correction"></a>

$$
\begin{aligned}
 &\int(P-p)\,dm_2\le 9 e+\tau,\qquad
 \operatorname{supp}\widehat V\subset
              \{(a,b):a>L\ \text{or}\ b>L'\},\\
 &|FP-V|\le2(P-p),\qquad
   \int |F-V/P|^r P\,dm_2\le 2^r(9e+\tau)
                                      \quad(1\le r<\infty).
\end{aligned}
\tag{24.4.84}
$$

 If needed $V$ can be taken polynomial of unrestricted degree with arbitrarily small additional uniform error in $V/P$, preserving its support restriction.

Indeed Hahn–Banach on the shifted space gives a row measure $E$ of variation $e$ agreeing with $Fp\,dm_2$ on all these columns. In frequency notation

<a id="equation-preserving-the-degree-in-the-budget-measure-an-exact-correction-2"></a>

$$
\widehat E(a,b)=\widehat{Fp}(a,b)
                                  \quad(a\le L,\ b\le L').
\tag{24.4.85}
$$

 Within that quadrant the common coefficients vanish if $a<-D$ or $b<-D'$, by analyticity of $F$. For $D\ge1$ take $K_D=2\mathcal F_{2D-1}-\mathcal F_{D-1}$ with $\mathcal F_j$ the Fejér kernel of degree $j$. Its multiplier equals 1 for $|a|\le D$, including the endpoints. Let $B_D=2\mathcal F_{2D-1}+\mathcal F_{D-1}$. For $D=0$ take both kernels equal to 1. Define

$$
R=(K_D\otimes K_{D'})*E,\quad
     P=p+(B_D\otimes B_{D'})*|E|+\tau,\quad V=Fp-R.
$$

 The smoothed row $R$ preserves **all** of [(24.4.85)](#equation-preserving-the-degree-in-the-budget-measure-an-exact-correction-2), by the vanishing just noted. Thus $V$ has the required support. We have $|R|\le P-p$ by the kernel majorants and $\int(P-p)\le9e+\tau$. Now [(24.4.84)](#equation-preserving-the-degree-in-the-budget-measure-an-exact-correction) follows from $FP-V=F(P-p)+R$ and $0\le(P-p)/P\le1$. For the last assertion apply product Fejér averaging to $V$ sufficiently finely using $\min P>0$ for this one instance. No uniform polynomial degree for the row is asserted.

<a id="part-preserving-the-degree-in-the-budget-the-improved-cells"></a>

#### (ii) The improved cells

Assume failure with $s\le1$ and use any sequence satisfying [(24.4.31)](#equation-separated-fourier-rectangles-for-the-singular-tests-statement) with polynomial densities. The parents retain their original bounds $\delta\le|F|\le1$ on the closed bidisk. Use the global thresholds and the positive smoothed cells $\sigma_{ij}=p_{ij}\,dm_2$ of [Proposition 24.4.6(iii)](#part-separated-fourier-rectangles-for-the-singular-smoothing-without-losing-the-negative-shifts), temporarily using $p_{ij}$ for **densities**. At each fixed grid size $k$ their [(24.4.33)](#equation-separated-fourier-rectangles-for-the-singular-tests-statement-3) errors $e_{ij}\to0$. Apply [(24.4.84)](#equation-preserving-the-degree-in-the-budget-measure-an-exact-correction) to each with the same $\tau=o(1)$, then divide all $P_{ij},V_{ij}$ by the common sum of the new masses. Write $\widetilde\sigma_{ij}$ for the resulting positive measures and $\widetilde\sigma=\sum\widetilde\sigma_{ij}$. Then

<a id="equation-preserving-the-degree-in-the-budget-measure-the-improved-cells"></a>

$$
\sum_{ij}\|\widetilde\sigma_{ij}-\sigma_{ij}\|_{\rm TV}
               \le 2\sum_{ij}(9e_{ij}+\tau)=o(1),\qquad
 \deg\widetilde\sigma_{ij}\le(2D_i,2D'_j).
\tag{24.4.86}
$$

 Here variation is total mass of the absolute measure. The new degrees still satisfy [(24.4.32)](#equation-separated-fourier-rectangles-for-the-singular-tests-statement-2) for sufficiently late tests. The normalized rows obey the simultaneous support restriction of [(24.4.84)](#equation-preserving-the-degree-in-the-budget-measure-an-exact-correction) at $L_i,L'_j$, and the errors $E_{ij}=F-V_{ij}/P_{ij}$ satisfy

<a id="equation-preserving-the-degree-in-the-budget-measure-the-improved-cells-2"></a>

$$
|E_{ij}|\le2,\qquad
       \sum_{ij}\int|E_{ij}|^r\,d\widetilde\sigma_{ij}=o(1)
                                 \quad(1\le r<\infty).
\tag{24.4.87}
$$

 The rows here are continuous. For polynomial approximations replace the bound 2 by $2+o(1)$. [Proposition 24.4.6](#proposition-separated-fourier-rectangles-for-the-singular-tests)'s analytic moment comparison and recovery of the marks persist by [(24.4.86)](#equation-preserving-the-degree-in-the-budget-measure-the-improved-cells). For $1<q<\infty$, $r=q/(q-1)$, we have

<a id="equation-preserving-the-degree-in-the-budget-measure-the-improved-cells-3"></a>

$$
\left|\sum_{ij}\int FG_{ij}\,d\widetilde\sigma_{ij}\right|
 \le o(1)\left(\sum_{ij}\int|G_{ij}|^q\,d\widetilde\sigma_{ij}\right)^{1/q},
 \qquad z^{L_i}w^{L'_j}G_{ij}\in A^m.
\tag{24.4.88}
$$

 Indeed subtract the annihilating rows separately, then use Hölder on the marked space. This even allows the tests and their budgets to use the actual cell index. A slow diagonal gives these statements with $k\to\infty$ and any prescribed finite list of exponents at each stage. They concern unnormalized cell errors. Dividing by an arbitrarily small cell mass without further control is not justified.

<a id="part-preserving-the-degree-in-the-budget-conditioning-on-relative-phases"></a>

#### (iii) Conditioning on relative phases

Use independent marked samples with law $(\widetilde\sigma_{ij})$ on each of the edges of a fixed finite bipartite graph, allowing parallel edges. Pick a root edge with endpoints of types $z,w$. Let $C$ be the event on the marks that the root bin is strictly later in each coordinate than every other bin incident to the respective endpoint. There are no other order requirements. Change torus coordinates as follows. Keep the actual root variables $z,w$. For every other edge incident to the first root vertex replace its first variable by its ratio to $z$. For every other edge incident to the second replace its second variable by its ratio to $w$. Keep all other variables unchanged. Denote all the other parameters, including marks, by $y$. This transformation preserves product Haar on the continuous variables, since it is a rotation on each other circle for fixed $z,w$.

For fixed marks and $y$, the full density relative to the changed Haar variables has the form

$$
P_{ij}(z,w) Q_y(z,w),\qquad Q_y\ge0,
$$

 where $(i,j)$ is the root mark. On $C$, for sufficiently late tests the degrees of $Q_y$ in the root variables are at most $L_i/2,L'_j/2$. Indeed these degrees add over the other incident edges and [(24.4.86)](#equation-preserving-the-degree-in-the-budget-measure-the-improved-cells), [(24.4.32)](#equation-separated-fourier-rectangles-for-the-singular-tests-statement-2) give the bound even with any fixed small positive fraction instead of $1/2$. A missing predecessor at an endpoint means there are no other edges there on $C$. Thus for **each section** where its norm is defined, and $z^{\lfloor L_i/2\rfloor}w^{\lfloor L'_j/2\rfloor}G_y\in A^m$,

$$
\int V_{ij}G_y Q_y\,dm_2=0 .
$$

 Let $\mathbb E$ refer to the whole changed probability. Then

<a id="equation-preserving-the-degree-in-the-budget-measure-conditioning-on-relative-phases"></a>

$$
\left|\mathbb E\,\mathbf1_C F(z,w)G_y(z,w)\right|
    \le \left(\sum_{ij}\int |E_{ij}|^r\,d\widetilde\sigma_{ij}\right)^{1/r}
                 \big(\mathbb E\,\mathbf1_C|G_y|^q\big)^{1/q}.
\tag{24.4.89}
$$

 The tests may be arbitrary measurable functions of $y$ subject to these section and norm conditions. The estimate follows by integration of the exact zero and Hölder, using the original root marginal for the error. It passes to the restricted $L^q$ closure. Only the norm **on the event itself** is charged. At zero shifts this includes [(24.4.40)](#equation-separated-fourier-rectangles-for-the-singular-tests-balanced-powers-on-independent-pairs) on parallel edges and the two corresponding vertex constraints for general graphs. For instance one may let the analytic test depend on all other phase ratios, with no bound on their Fourier degrees.

In probability, on $C$, the conditional $r$-th mean of $|E_{ij}|$ given $y$ tends to zero for each fixed finite $r$. Explicitly, the mass of $y$'s in $C$ with conditional $r$-norm above $b>0$ is bounded by the sum in [(24.4.87)](#equation-preserving-the-degree-in-the-budget-measure-the-improved-cells-2) times $b^{-r}$. No positive lower bound on the probability of $C$, or uniform estimate for every $y$, follows. The statement uses the marks directly. Replacing the event by recovered labels in a small-error conclusion is also valid for bounded full-law $L^q$ norms on common admissible tests by Hölder. A norm measured only on the recovered event need not control the missed set.

The comparison with [Proposition 24.4.6](#proposition-separated-fourier-rectangles-for-the-singular-tests) governs positive smoothing **followed** by the correction. It gives no variation estimate at the initial unsmoothed law. Crossed pairs and a strict endpoint bound remain open.

<a id="section-masks-physical-orders-and-product-obstructions"></a>

## 24.5. Masks, physical orders and product obstructions

An order chosen for the model need not agree with the coordinate order of the original row. Multipliers implementing the latter can force cancellations or require changing the row. On simple graphs, successive transfers illustrate the effect of sharing a circle variable.

<a id="proposition-a-delayed-kernel-obstruction-after-contraction"></a>

### Proposition 24.5.1. A delayed kernel obstruction after contraction

We test the passage from a prescribed smooth inverse to a holomorphic column with a moving delay in [Proposition 24.2.6(ii)](#part-disk-division-preserving-the-variation-of-a-common-delay-on-the-bidisk)–[Proposition 24.2.6(iv)](#part-disk-division-preserving-the-variation-of-the-distinction-between-the-two-delay-assertions). The single scale kernel is from [Proposition 24.1.2(i)](#part-a-corona-bound-from-the-pointwise-a-single-power-with-the-scale-matched-to-the-row). In [Lemma 24.3.3(iii)](#part-branching-cost-of-the-jones-correction-varying-partitions-and-the-exterior-square-obstruction)–[Lemma 24.3.3(viii)](#part-branching-cost-of-the-jones-correction-what-contraction-removes-in-this-example) contraction removes the obstruction for the displayed data. Here the correction has only one exterior coordinate, and an obstruction survives contraction along a single chain.

**Results.** Even for smooth exact lifts with summable changes and summable normalized derivatives, any correction preserving a common power of the second variable can require variation of order $n^{1/q}$ after compensation for the delays. The integral of the maximum of the naturally scaled absolute kernels must then grow linearly in $n$. There is also no universal linear solver on the derivative data giving a uniform variation estimate, even allowing operations in both variables. These results concern prescribed lifts. The constant row in the proof has a constant inverse.

<a id="part-a-delayed-kernel-obstruction-after-contraction-setup-and-statement"></a>

#### (i) Setup and statement

Use the closed bidisk for the smooth data, normalized Haar measure $dm$ and ordinary area $dA$. Write $\bar\partial_z=\partial/\partial\bar z$. On a list of length $n$ use

<a id="equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement"></a>

$$
V_q(x)=\max_{\mathcal I}\left(\sum_{[l,r]\in\mathcal I}
                           |x_r-x_l|^q\right)^{1/q},\qquad
 \|x\|_{q,*}=\max_i|x_i|+V_q(x),
\tag{24.5.1}
$$

 where $\mathcal I$ ranges over edge-disjoint nondegenerate intervals of integer vertices and $1\le q<\infty$. Always evaluate the list at one common point before taking variation. Holomorphic outputs may be bounded holomorphic on the open bidisk, in which case boundary norms use almost everywhere limits on the torus.

Take $n\ge2,\ N_i=2^i,\ 1\le i\le n,\ A=9N_n$. All rows equal $F_i=(1,0)$, of norm one on the closed bidisk. For $Y_i=(1,h_i)^{\mathsf t}$ smooth in $z$ and holomorphic in $w$, the data $z^{N_i}Y_i\wedge\bar\partial_z Y_i$ have just one scalar coordinate $D_i=z^{N_i}\bar\partial_z h_i$. The desired correction satisfies

<a id="equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-2"></a>

$$
\bar\partial_z U_i=D_i,\qquad
 T_i=z^{N_i}h_i-U_i\in H^\infty(\mathbb D^2).
\tag{24.5.2}
$$

 Indeed $\iota_{(1,0)}(e_1\wedge e_2)=e_2$, so the delayed column is $(z^{N_i},T_i)^{\mathsf t}$. The compensated column on the torus is $(1,z^{-N_i}T_i)^{\mathsf t}$. We allow distributional solutions, using the representative in [(24.5.2)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-2). The formula makes $U_i$ holomorphic in $w$.

We give polynomials in $z,\bar z,w$ satisfying

<a id="equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-3"></a>

$$
F_iY_i=1,\qquad
 \sup_{\overline{\mathbb D}^2}\sum_i\left(
 |h_i|+\frac{|\partial_z h_i|+|\bar\partial_z h_i|}{N_i}\right)
 \le C_0,\qquad D_i\in w^A\mathbb C[z,\bar z,w],\quad C_0=5040 .
\tag{24.5.3}
$$

 In particular the one-variation of $Y$ is at most $2C_0$, and the normalized derivative lists have the same bound. For **every** solution of [(24.5.2)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-2) with

<a id="equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-4"></a>

$$
[w^l]U_i(z,w)=0\qquad(0\le l<A,\ z\in\mathbb D),
\tag{24.5.4}
$$

 one has

<a id="equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-5"></a>

$$
\begin{aligned}
 \operatorname*{ess\,sup}_{\mathbb T^2}
             V_q((z^{-N_i}T_i)_i)&\ge(n-1)^{1/q},\\
 \sup_{\mathbb D^2}\sum_i|T_i|&\ge n .
 \end{aligned}
\tag{24.5.5}
$$

 The coefficients in [(24.5.4)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-4) are Taylor coefficients at $w=0$. There is no linearity or causality assumption for [(24.5.5)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-5), and the $U_i$ can be chosen jointly after seeing the entire list. In [Proposition 24.5.1(vii)](#part-a-delayed-kernel-obstruction-after-contraction-linear-solvers-mixing-both-variables) we remove [(24.5.4)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-4) for a single linear rule applied to all rotations of the data. The example uses the matching derivative scales of [Proposition 24.2.6(ii)](#part-disk-division-preserving-the-variation-of-a-common-delay-on-the-bidisk) with a different power at each step. It imposes no restriction on derivatives in $w$.

<a id="part-a-delayed-kernel-obstruction-after-contraction-the-lifts-and-their-size"></a>

#### (ii) The lifts and their size

Write $N=N_i$ and define

<a id="equation-a-delayed-kernel-obstruction-after-contraction-the-lifts-and-their-size"></a>

$$
\begin{aligned}
 P_N(z,w)&=\frac1N\sum_{v=0}^{N-1}z^v w^{N-1-v},\\
 h_i^+&=P_N^2(5z^{4N}w^{A-8N}-4z^{5N}w^{A-9N}),\\
 h_i^-&=P_N^2(-5\bar z^{4N}w^A+4\bar z^{5N}w^{A+N}),\\
 h_i&=h_i^++h_i^-,\\
 D_i&=-20N z^N P_N^2\bar z^{4N-1}w^A(1-(\bar z w)^N).
 \end{aligned}
\tag{24.5.6}
$$

 The smallest $w$-exponent in the two brackets defining $h_i^+,h_i^-$ is $A-9N\ge0$. The derivative formula follows by differentiation. The minus superscript denotes the part using $\bar z$, with its signs included.

Put $d=|z-w|+1-|w|$. The geometric sum gives

$$
|P_N|\le\min(1,3/(Nd)),\qquad |\partial_z P_N|\le N/2.
$$

 In fact $N|z-w||P_N|\le2$ by telescoping and $N(1-|w|)|P_N|\le1$ by summing absolute values. The derivative estimate follows by summing $v/N$.

Let $B$ denote the sum of the two brackets multiplying $P_N^2$ in [(24.5.6)](#equation-a-delayed-kernel-obstruction-after-contraction-the-lifts-and-their-size). Factor out $w^{A-9N}$. The remaining four terms have degrees $5N,5N,13N,15N$ in $z,\bar z,w$ and vanish in sum at $z=w=\omega\in\mathbb T$. Choose $\omega=w/|w|$ for $w\ne0$ and any unit $\omega$ at zero. Both $|z-\omega|,|w-\omega|$ are at most $d$. Telescoping each monomial gives

$$
|B|\le170\min(1,Nd)
$$

 since $5\cdot5+4\cdot5+5\cdot13+4\cdot15=170$, and the absolute coefficient sum is 18. Also

$$
\partial_z B=20N z^{4N-1}w^{A-9N}(w^N-z^N),\quad
 \bar\partial_z B=-20N\bar z^{4N-1}w^A(1-(\bar z w)^N).
$$

 Each has modulus at most $40N\min(1,Nd)$, using $|1-\bar z w|\le 2d$. Consequently the summand in [(24.5.3)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-3) is bounded by

$$
\min(1,Nd)(250|P_N|^2+170|P_N|)
       \le1260\min(Nd,(Nd)^{-1}).
$$

 At $d=0$ use zero by the formulas. At $d>0$ the sum of the last minima over dyadic $N$ is at most four, by splitting at $Nd=1$. This proves [(24.5.3)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-3).

<a id="part-a-delayed-kernel-obstruction-after-contraction-separate-carleson-estimates"></a>

#### (iii) Separate Carleson estimates

Even before applying the delays, for every fixed $w$ the density

$$
\sigma_w(z)=\sum_i|\bar\partial_z h_i(z,w)|
$$

 satisfies the two bounds of [(24.3.21)](#equation-branching-cost-of-the-jones-correction-formulation-3) uniformly in $w,n$. For $r=|z|$ each summand is bounded by $40N r^{4N-1}|P_N|^2$. The sum without $|P_N|^2$ is $O((1-r)^{-1})$ by $r^{4N-1}\le e^{-N(1-r)}$ and dyadic summation, splitting at $N(1-r)=1$. On a Carleson box of normalized arc length $u$ and radial depth $u$, the terms with $N\le 1/u$ have sum at most $80/u$, and the area is at most $2\pi u^2$. For larger $N$ integrate over the whole disk. Orthogonality gives $\int|P_N(r\zeta,w)|^2\,dm(\zeta)\le1/N$. The radial integral of $r^{4N-1}r$ is at most $1/(4N)$, so each term costs at most $20\pi/N$. The sum over $N>1/u$ is at most $40\pi u$.

A single majorant for all $w$ already has total mass at least a constant times $n$. On $1/(4N)\le1-r\le1/(2N)$ take $z=r\zeta,\ w=\zeta$. Then $|P_N|\ge r^{N-1}$, $1-r^N\ge1-e^{-1/4}$ and $r^{6N-3}\ge e^{-6}$ by $\log(1-x)\ge-2x$ for $0\le x\le1/2$. The $i$-th density is at least a fixed positive multiple of $N$ throughout this annulus with that choice of $w$. The annuli have disjoint interiors and area comparable to $1/N$. Continuity also permits using the supremum over the open $w$-disk. Thus the separate bounds alone cannot supply a common density.

<a id="part-a-delayed-kernel-obstruction-after-contraction-diagonal-coefficients-after-the-correction"></a>

#### (iv) Diagonal coefficients after the correction

By [(24.5.4)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-4) and [(24.5.6)](#equation-a-delayed-kernel-obstruction-after-contraction-the-lifts-and-their-size) the holomorphic function $T_i-z^{N_i}h_i^+$ is divisible by $w^A$. This follows by taking the first $A$ Taylor coefficients, even though the two terms $z^{N_i}h_i^-$ and $U_i$ making up the difference are only smooth in $z$. On the diagonal $P_N(t,t)=t^{N-1}$, and the two terms of $h_i^+$ combine to $t^{A-2N_i-2}$. Hence

<a id="equation-a-delayed-kernel-obstruction-after-contraction-diagonal-coefficients-after-the-correction"></a>

$$
\begin{aligned}
 T_i(t,t)&=t^{A-N_i-2}+O(t^A),\\
 Q_i(z,w)&=z^{N_n-N_i}T_i(z,w),\\
 Q_i(t,t)&=t^{A+N_n-2N_i-2}+O(t^{A+N_n-N_i}).
 \end{aligned}
\tag{24.5.7}
$$

 The displayed orders refer to Taylor expansions at zero. They are all nonnegative, and each remainder starts strictly above the displayed leading term.

For $0<r<1$, coefficient extraction gives $\int|T_i(r\zeta,r\zeta)|\,dm(\zeta)\ge r^{A-N_i-2}$. Sum over $i$ and let $r$ tend to one to obtain the second assertion of [(24.5.5)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-5). For the first, put $b_i=A+N_n-2N_i-2$. The $b_i$ decrease strictly, so for $i\ge2$ the coefficient of $t^{b_i}$ in $Q_i(t,t)-Q_{i-1}(t,t)$ equals one. Hölder's inequality gives

<a id="equation-a-delayed-kernel-obstruction-after-contraction-diagonal-coefficients-after-the-correction-2"></a>

$$
\sum_{i=2}^n\int |Q_i(r\zeta,r\zeta)-Q_{i-1}(r\zeta,r\zeta)|^q
                        \,dm(\zeta)\ \ge\ \sum_{i=2}^n r^{q b_i}.
\tag{24.5.8}
$$

 The $\ell^q$-norm of this vector of differences at any interior point is bounded by the essential supremum of its boundary norm. Apply the scalar maximum principle for bounded holomorphic functions to each norm-one dual pairing, or use product Poisson integration. On the torus the common unimodular factor $z^{N_n}$ identifies these differences with the consecutive changes of $z^{-N_i}T_i$. Those changes are an allowed family in [(24.5.1)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement). Letting $r$ tend to one proves [(24.5.5)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-5). In particular this argument never restricts almost everywhere boundary values to a diagonal of zero Haar measure.

The order in $n$ of both bounds is sharp for these data. Take $U_i=z^{N_i}h_i^-$, so $T_i=z^{N_i}h_i^+$. Conditions [(24.5.2)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-2) and [(24.5.4)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-4) hold and $|T_i|\le9$. A collection in [(24.5.1)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement) has at most $n-1$ intervals, giving an upper bound $18(n-1)^{1/q}$ in the first estimate, and the sum in the second is at most $9n$.

<a id="part-a-delayed-kernel-obstruction-after-contraction-the-same-bounds-for-the-primitives"></a>

#### (v) The same bounds for the primitives

In fact the essential supremum on the torus of $\sum_i|U_i|$ is at least $n$, and that of $V_q((z^{-N_i}U_i)_i)$ is at least $(n-1)^{1/q}$. To check this use $h_i(\zeta,\zeta)=0$ for $\zeta\in\mathbb T$, by [(24.5.6)](#equation-a-delayed-kernel-obstruction-after-contraction-the-lifts-and-their-size). The boundary values of $Q_i$ are

$$
z^{N_n}h_i-z^{N_n-N_i}U_i.
$$

 Apply product Poisson integration to recover $Q_i$. The Poisson extensions of the first terms tend to zero uniformly at $(r\zeta,r\zeta)$ as $r$ tends to one, by continuity on the torus or the finite Fourier expansion. For each fixed $n$ this convergence holds in both $\ell^1$ and the $\ell^q$-norm of consecutive differences. The extensions of the second terms are bounded in these norms respectively by the two stated boundary suprema for $U$, by convexity and the common unimodular factor $z^{N_n}$. Use [(24.5.8)](#equation-a-delayed-kernel-obstruction-after-contraction-diagonal-coefficients-after-the-correction-2) for the second estimate. For the first use $\sum_i\int|Q_i(r\zeta,r\zeta)|\,dm(\zeta)\ge\sum_i r^{b_i}$ from [(24.5.7)](#equation-a-delayed-kernel-obstruction-after-contraction-diagonal-coefficients-after-the-correction). Let $r$ tend to one. Also $\sup_{\mathbb D^2}\sum_i|U_i|\ge n$ by radial limits on the torus.

<a id="part-a-delayed-kernel-obstruction-after-contraction-a-lower-bound-for-absolute-kernel-estimates"></a>

#### (vi) A lower bound for absolute kernel estimates

Suppose a correction satisfying [(24.5.2)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-2) and [(24.5.4)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-4) is represented by

$$
U_i(z,w)=\sum_{j=1}^n\int_{\mathbb D}
                      K_{ij}(z,\xi,w)D_j(\xi,w)\,dA(\xi).
$$

 Take absolutely convergent integrals. The usual kernels acting in $z$ alone preserve [(24.5.4)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-4) when integration commutes with extracting the first $A$ coefficients. This also holds for kernels holomorphic in $w$ under local integrable domination of the integrand on compact $w$-disks, by Cauchy's formula. For kernels depending on the input, the same condition suffices for the particular input [(24.5.6)](#equation-a-delayed-kernel-obstruction-after-contraction-the-lifts-and-their-size).

Use the cost

$$
\mathcal K=\sup_{z,w\in\mathbb D}\int_{\mathbb D}
       \max_j\left(N_j|\xi|^{N_j}\sum_i |K_{ij}(z,\xi,w)|\right)
                                                       dA(\xi).
$$

 Then

<a id="equation-a-delayed-kernel-obstruction-after-contraction-a-lower-bound-for-absolute-kernel"></a>

$$
\mathcal K\ge n/C_0.
\tag{24.5.9}
$$

 Indeed summing the absolute integrals and using [(24.5.3)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-3) inside gives $\sum_i|U_i(z,w)|\le C_0\mathcal K$. Use the last estimate in [Proposition 24.5.1(iv)](#part-a-delayed-kernel-obstruction-after-contraction-diagonal-coefficients-after-the-correction). A representation on the torus alone with the same boundary values for $U_i$ gives the same estimate for the boundary cost, using the essential supremum bound from below in [Proposition 24.5.1(iv)](#part-a-delayed-kernel-obstruction-after-contraction-diagonal-coefficients-after-the-correction). In that formulation one needs [(24.5.4)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-4) for the interior representatives in [(24.5.2)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-2).

In particular for kernels acting separately at each delay,

<a id="equation-a-delayed-kernel-obstruction-after-contraction-a-lower-bound-for-absolute-kernel-2"></a>

$$
\sup_{z,w}\int_{\mathbb D}\max_i
                   N_i|\xi|^{N_i}|K_i(z,\xi,w)|\,dA(\xi)
                           \ge n/C_0 .
\tag{24.5.10}
$$

 On the torus the maximum inside the integral is the supremum part of [(24.5.1)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement) for the list $k_i=z^{-N_i}\xi^{N_i}N_i K_i$. Thus no length-independent integral of the full list norm is possible. Even the integral of $V_q(k)$ alone diverges with $n$ if the first kernel has uniformly bounded absolute integral after this scaling, since $\max_i|k_i|\le |k_1|+V_q(k)$. The scaling by $N_i$ reflects the normalized derivative estimate supplied in [(24.5.3)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-3).

For comparison, the kernel of [Proposition 24.1.2](#proposition-a-corona-bound-from-the-pointwise-variation-of-smooth-frequency)

$$
K_i(z,\xi)=\frac{1-|\xi|^2}{\pi(z-\xi)(1-\bar\xi z)}
$$

 gives an upper bound $O(n)$ in [(24.5.10)](#equation-a-delayed-kernel-obstruction-after-contraction-a-lower-bound-for-absolute-kernel-2) for the interior cost. It solves [(24.5.2)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-2) by the Cauchy fundamental solution with a holomorphic factor equal to one at the pole and preserves [(24.5.4)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-4). Indeed on $s/2<1-|\xi|\le s$ its absolute integral is $O(s)$ uniformly in $z$. Within distance $s$ integrate $2/(\pi|z-\xi|)$, using $1-|\xi|^2\le 2|1-\bar\xi z|$. At dyadic distances $R\ge s$ use $O(s/R^2)$ on area $O(Rs)$, since $|1-\bar\xi z|\ge |z-\xi|$. The area bound follows by integrating arcs of length $O(R)$ on the circles in the annulus. Thus the individual scaled integral is bounded by a constant times $\sum_{s=2^{-l},\,l\ge0}Ns e^{-Ns/2}=O(1)$. Sum over $i$ to bound the maximum integral. This also bounds each $U_i$ individually for [(24.5.6)](#equation-a-delayed-kernel-obstruction-after-contraction-the-lifts-and-their-size).

<a id="part-a-delayed-kernel-obstruction-after-contraction-linear-solvers-mixing-both-variables"></a>

#### (vii) Linear solvers mixing both variables

A single complex-linear rule $D\mapsto U$ on the derivative data cannot yield a uniform variation bound on all these examples even if we drop [(24.5.4)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-4) and allow mixing of the indices and both variables. It suffices that the rule is linear on the span of the following finite orbit for this fixed $n$. It may depend on $n$, the delays and the fixed row. Its input is the derivative data, with no further use of the prescribed lifts in selecting $U$.

Choose an integer $M>2(A+3N_n)$. For $\omega^M=1$ set

$$
h_i^\omega(z,w)=h_i(z,\omega w),\qquad
 D_i^\omega(z,w)=D_i(z,\omega w).
$$

 These rotations keep [(24.5.3)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-3) with the same constants. Let $U^\omega$ be the outputs of the rule, and require [(24.5.2)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-2) for each rotated input. Write $T_i^\omega=z^{N_i}h_i^\omega-U_i^\omega$. We claim

<a id="equation-a-delayed-kernel-obstruction-after-contraction-linear-solvers-mixing-both-variables"></a>

$$
\max_{\omega^M=1}\operatorname*{ess\,sup}_{\mathbb T^2}
               V_q((z^{-N_i}T_i^\omega)_i)\ge(n-1)^{1/q}.
\tag{24.5.11}
$$

Undo the rotations and average,

$$
\widetilde U_i(z,w)=\frac1M\sum_{\omega^M=1}U_i^\omega(z,\bar\omega w),
 \qquad
 \widetilde T_i(z,w)=\frac1M\sum_{\omega^M=1}T_i^\omega(z,\bar\omega w).
$$

 This gives [(24.5.2)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-2) for the original data. In [(24.5.6)](#equation-a-delayed-kernel-obstruction-after-contraction-the-lifts-and-their-size) all $w$-degrees of the $D_i$ lie between $A$ and $A+3N_n-2$. Hence as functions of $\omega$ the data have only these cyclic Fourier modes. Complex linearity gives the same mode restriction for $U^\omega$, by finite Fourier projection on the orbit. Taking the coefficient of $w^l$ in the average for $\widetilde U_i$ multiplies the corresponding coefficient of $U_i^\omega$ by $\bar\omega^l$ before averaging. This vanishes for $0\le l<A$. Thus [(24.5.4)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-4) holds for the average. The variation of the compensated average is bounded by the largest variation in [(24.5.11)](#equation-a-delayed-kernel-obstruction-after-contraction-linear-solvers-mixing-both-variables) by the triangle inequality and invariance of the torus measure. Apply [(24.5.5)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-5) to conclude.

The same proof applies to real-linear rules on the real span of the orbit. In the real sine and cosine decomposition, the outputs may use the positive and negative modes of the data. Both sets avoid $0,\ldots,A-1$ modulo $M$ by the choice of $M$. Coefficients and averages are legitimate even for distributional outputs by the representatives from [(24.5.2)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-2), or by taking the finite Fourier projections distributionally first.

<a id="part-a-delayed-kernel-obstruction-after-contraction-variation-and-coordinated-choices"></a>

#### (viii) Variation and coordinated choices

The example has no row increments. With the prescribed $h_i$, choosing $U_i=z^{N_i}h_i$ gives $T_i=0$ and a constant compensated inverse. That choice uses the undifferentiated lifts and discards [(24.5.4)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-4). Alternatively one may start with $Y_i=(1,0)^{\mathsf t}$ throughout. The obstruction therefore concerns a proof using arbitrary prescribed lifts and derivative corrections of the indicated kind. The estimates [(24.5.3)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-3) alone do not suffice for that proof. No claim is made that the lifts in [(24.5.6)](#equation-a-delayed-kernel-obstruction-after-contraction-the-lifts-and-their-size) arise from the particular sampling and partition in [Proposition 24.2.6(ii)](#part-disk-division-preserving-the-variation-of-a-common-delay-on-the-bidisk).

The linearity restriction in [Proposition 24.5.1(vii)](#part-a-delayed-kernel-obstruction-after-contraction-linear-solvers-mixing-both-variables) is substantive. For these constant rows there is even a selection using only $D$ if one drops both linearity and [(24.5.4)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-4). For each $D$ admitting lifts as in [(24.5.3)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-3), select one such list $h'$ and put $U_i=z^{N_i}h_i'$. For any other admissible list $h$ giving that $D$, the difference $h_i-h'_i$ is holomorphic in both variables, by equality of the $\bar\partial_z$ data away from zero and continuity of their derivatives at zero. Thus $T_i=z^{N_i}(h_i-h'_i)$ obeys [(24.5.2)](#equation-a-delayed-kernel-obstruction-after-contraction-setup-and-statement-2) and the compensated one-variation is at most $4C_0$. This argument makes no assertion about varying rows.

The first open step for this approach is to exploit how local holomorphic inverses were selected before patching. A concrete test is whether one can choose them across scales so that a common high $w$-order of all the derivative data is accompanied by bounded variation of the lower $w$-coefficients of the compensated analytic parts, in the quotient by that high power. In [(24.5.7)](#equation-a-delayed-kernel-obstruction-after-contraction-diagonal-coefficients-after-the-correction) those lower coefficients alone force the large variation. The existence of coordinated delayed solutions in [(24.2.49)](#equation-disk-division-preserving-the-variation-of-an-different-powers-and-a-sufficient-estimate), unrestricted bidisk division and strictness remain open.

<a id="proposition-shared-circle-variables-on-simple-graphs"></a>

### Proposition 24.5.2. Shared circle variables on simple graphs (conditional)

We use [(24.4.42)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements)–[(24.4.44)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-3). This extends a conclusion of [(24.3.1)](#equation-ordered-conditional-samples-on-alternating-trees-orders-and-conclusions) to cycles on specially constructed laws, with only the comparisons touching the tested edge. Unlike [(24.4.89)](#equation-preserving-the-degree-in-the-budget-measure-conditioning-on-relative-phases), the variables are shared physical points. There is a sharper estimate for a matching. We detail the graph normalization because a vanishing correlation norm by itself would not control products of the unbounded densities.

<a id="part-shared-circle-variables-on-simple-graphs-marked-simple-graphs"></a>

#### (i) Marked simple graphs

Assume failure at fixed $m,\delta$, and start with any sequence of parents $F_*$ with $\delta\le|F_*|\le1$ on the closed bidisk and inverse costs $C_*\to\infty$. Put $\lambda=1/C_*$. Take the composed parents $F$ of [Proposition 24.4.7](#proposition-prescribing-the-joint-law-of-the-two-orders) with the same bounds. The degree lists, cell densities $\rho_{ij}$, rows $V_{ij}$, errors $E_{ij}=F-V_{ij}/\rho_{ij}$, and constants $a,B$ are those of [(24.4.42)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements)–[(24.4.44)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-3), with the exponent there tending to infinity. Let $Y$ be $\lambda$ times the composition of any original inverse of norm at most $(1+o(1))C_*$. Thus

$$
FY=\lambda,\qquad \|Y\|_\infty\le1+o(1).
$$

 For fixed grid and every fixed $1\le p<\infty$, uniformly on the cells,

<a id="equation-shared-circle-variables-on-simple-graphs-marked-simple-graphs"></a>

$$
\|E_{ij}/\lambda-Y^*\|_{L^p(\rho_{ij})}=o(1),\qquad
                 \||Y|-1\|_{L^p(\rho_{ij})}=o(1).
\tag{24.5.12}
$$

 Indeed $\int (E_{ij}/\lambda)Y\rho_{ij}\,dm_2=1$ by annihilation. The two factors have second norms at most $1+o(1)$, giving both claims in second mean, using the uniform bound for the second claim. For larger exponents use interpolation with the higher bounds of [(24.4.43)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2).

Let $\mathcal G$ be any **fixed finite simple bipartite graph**, one circle variable per vertex. Give each edge $e$ a prescribed mark $i_e,j_e$ in the grid. With $dm_{\mathcal G}$ product Haar and subscripts denoting evaluation on the corresponding pair with its mark, use the unnormalized law

$$
d\Pi=\prod_e\rho_e\,dm_{\mathcal G}.
$$

 Write $h$ for the number of edges. Condition by fixing the two variables at the ends of any one edge $e$. Uniformly in their values we have

<a id="equation-shared-circle-variables-on-simple-graphs-marked-simple-graphs-2"></a>

$$
\int\prod_{f\ne e}\rho_f\,dm_{\mathrm{others}}
                     =1+O_h(a B^h)=1+o(1).
\tag{24.5.13}
$$

 In fact replace by 1, one at a time, each edge factor with neither endpoint fixed. With all variables except that factor's two arguments held fixed the other factors split as a constant times one function of each argument, by simplicity. The product of the constant and the two supremum bounds is at most $B^h$. Integrating the centered factor against them costs at most $a B^h$ by the operator norm, with complex conjugations if necessary. The remaining factors are two disjoint stars, integrating to 1 by the Haar marginals and bipartiteness. This proves [(24.5.13)](#equation-shared-circle-variables-on-simple-graphs-marked-simple-graphs-2). Thus $\Pi$ has mass $1+o(1)$ and every edge marginal has density ratio $1+o(1)$ to its own law **uniformly**. The same telescoping without fixed vertices works for total mass, including the empty graph.

<a id="part-shared-circle-variables-on-simple-graphs-latest-edges"></a>

#### (ii) Latest edges

Call an edge a winner if its first mark strictly exceeds those of all other edges sharing its first endpoint and its second mark strictly exceeds those of all other edges sharing its second endpoint. At an endpoint of degree one the comparison is vacuous. The winners form a matching. Take any nonempty subset $S$ of them, $|S|=d$, and use tensor products of rows in a fixed order. For a measurable column $G$ with $m^d$ entries impose the following requirement for each $e\in S$. For almost all values of the other variables,

<a id="equation-shared-circle-variables-on-simple-graphs-latest-edges"></a>

$$
z_e^{\lfloor L_{i_e}/2\rfloor}
             w_e^{\lfloor L'_{j_e}/2\rfloor}G
           \quad\text{belongs to the bidisk algebra in }(z_e,w_e).
\tag{24.5.14}
$$

 There is no analyticity requirement on the vertices off the matching. Write $\mathbb E$ for normalized expectation under $\Pi$. For any fixed $1<q<\infty$,

<a id="equation-shared-circle-variables-on-simple-graphs-latest-edges-2"></a>

$$
\begin{aligned}
 \mathbb E\big[(\bigotimes_{e\in S} F_e)G\big]
      &=\mathbb E\big[(\bigotimes_{e\in S} E_e)G\big]\\
      &=\lambda^d\mathbb E\big[(\bigotimes_{e\in S} Y_e^*)G\big]
                         +o(\lambda^d)\|G\|_{L^q}.
 \end{aligned}
\tag{24.5.15}
$$

 Here and below a signed or complex $o$ term denotes an estimate in absolute value. In particular the norm of the first functional on the indicated unit ball is

<a id="equation-shared-circle-variables-on-simple-graphs-latest-edges-3"></a>

$$
(1+o(1))\lambda^d.
\tag{24.5.16}
$$

 All statements concern the given laws and finite graph. Only [(24.4.42)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements)–[(24.4.44)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-3) and their constructions have been used, with no $s\le1$ assumption thus far.

For the first equality replace the tested factors one at a time. At an edge $e$ the difference times its density equals $V_e$. All other tested row factors, including errors already inserted, are independent of the two variables by the matching property. The product of the other densities has degrees in those variables at most $h D_{i_e-1},h D'_{j_e-1}$, using zero when the corresponding mark is 1. These are at most $L_{i_e}/2,L'_{j_e}/2$ by separation. Hence the integral is zero by [(24.4.42)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements) and [(24.5.14)](#equation-shared-circle-variables-on-simple-graphs-latest-edges). For each test all densities are strictly positive continuous with bounded ratios for that test, so Fubini applies without uniform bounds. For the second equality telescope the tensor product after dividing by $\lambda^d$, using [(24.5.12)](#equation-shared-circle-variables-on-simple-graphs-marked-simple-graphs), [(24.5.13)](#equation-shared-circle-variables-on-simple-graphs-marked-simple-graphs-2) and Hölder with exponent $d q/(q-1)$ on each row factor. The upper bound follows. Take $G=\bigotimes Y_e$ for the lower bound since the pointwise pairing is $\lambda^d$ and its norm is at most $1+o(1)$. This also proves the result on the corresponding second or $q$-th norm closure.

For one winner this gives an assertion on most conditional laws given all remaining variables. For instance write $m_y$ for the conditional probability of its two variables. At every fixed $1<q<\infty$ the norms of the section functionals $G\mapsto\int FG\,dm_y$ on the $L^q(m_y)$ unit balls in [(24.5.14)](#equation-shared-circle-variables-on-simple-graphs-latest-edges), divided by $\lambda$, tend to one in probability. The lower bound uses $Y$ for every section. For the upper bound use the exact substitution of $E$ on each section, and [(24.5.12)](#equation-shared-circle-variables-on-simple-graphs-marked-simple-graphs)–[(24.5.13)](#equation-shared-circle-variables-on-simple-graphs-marked-simple-graphs-2) with exponent $q/(q-1)$ and Markov's inequality on the conditional moments. The conclusion is unchanged with arbitrary measurable cutoffs of the outside variables in the integrated estimate [(24.5.15)](#equation-shared-circle-variables-on-simple-graphs-latest-edges-2). This assertion requires no continuity of the cutoffs.

<a id="part-shared-circle-variables-on-simple-graphs-arbitrary-joint-law-on-each-edge"></a>

#### (iii) Arbitrary joint law on each edge

Assume also $s\le1$. Now use the marks randomly, with the weights $p_{ij}$ of [(24.4.45)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-4) multiplied over all edges before normalization. The resulting physical law has density proportional to the product of the mixture densities. By [(24.5.13)](#equation-shared-circle-variables-on-simple-graphs-marked-simple-graphs-2) the joint mark law is within $o(1)$ in variation of independent draws with the prescribed weights, uniformly for any table at a fixed grid. Every physical edge together with its own mark has law within $o(1)$ in variation of the marked single-edge mixture. By [(24.4.51)](#equation-prescribing-the-joint-law-of-the-two-identifying-the-physical-labels-2) the two labels of each edge of the **single-edge construction** therefore identify its two marks with total error probability $o(1)$ at each fixed grid. These labels remain functions of only their own two physical variables.

Let the grid tend to infinity by the slow diagonal of [Proposition 24.4.7(v)](#part-prescribing-the-joint-law-of-the-diagonal-and-limits). One may include all finite simple graphs by successively taking finite lists. For each graph the full label vector converges weakly to independent pairs, one pair of law $\mathcal C$ per edge. In particular the probability of a strict winner at a specified edge tends to

<a id="equation-shared-circle-variables-on-simple-graphs-arbitrary-joint-law-on-each-edge"></a>

$$
\int u^{d_z-1} v^{d_w-1}\,d\mathcal C(u,v)
\tag{24.5.17}
$$

 where $d_z,d_w$ are its endpoint degrees. Indeed all comparisons are between different independent edges with continuous individual marginals, so the boundaries have zero limiting probability. Simplicity makes the two sets of competitors disjoint. The same reasoning shows that mark-based and physical winners disagree with probability tending to zero. For the increasing diagonal law the answer is $1/(d_z+d_w-1)$.

For the marked winner events one may use [(24.5.15)](#equation-shared-circle-variables-on-simple-graphs-latest-edges-2) at **relative** accuracy $o(\lambda^d)$ by first fixing the grid and making the bounds uniform over the finitely many assignments. A test can depend on all marks. With common analytic tests on the unmarked law and a fixed full-law $L^q$ budget, passage to physical comparisons by Hölder costs only $o(1)$ in absolute terms. Thus for a specified edge, testing $F_e$ on the event that it wins physically at both ends gives $o(1)$ under these hypotheses, with arbitrary outside parameters as in [(24.5.14)](#equation-shared-circle-variables-on-simple-graphs-latest-edges) at zero shifts. No order restrictions on other vertices are needed. We have no estimate that the cost of misidentifying a physical mark is $o(\lambda^d)$.

<a id="part-shared-circle-variables-on-simple-graphs-deleting-a-vertex-and-testing-substitutions"></a>

#### (iv) Deleting a vertex and testing substitutions

For any one fixed mark assignment, deleting a vertex and taking the marginal on all the others changes the normalized law of the remaining graph by $o(1)$ in variation. To see this write

$$
H(\xi_1,\ldots,\xi_b)
                =\int\prod_{\nu=1}^b \rho_{e_\nu}(\xi_\nu,t)\,dm(t)
$$

 for the product of the incident factors integrated in the deleted variable, interchanging arguments as appropriate. Its Haar mean is 1 by the marginal conditions. Its Haar second moment is a graph integral with two separate copies of the deleted vertex and the same distinct neighbors. This is a simple graph, so the replacement argument of [(24.5.13)](#equation-shared-circle-variables-on-simple-graphs-marked-simple-graphs-2) gives $\int|H-1|^2=O_h(a B^{2h})$. Multiplying the first moment error by at most $B^h$ for the remaining graph is harmless by [(24.4.44)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-3). Normalization changes the result by $o(1)$.

In particular let $e=(z,w)$ be latest at the $z$ endpoint only, of mark $i,j$. Take any measurable family of disk algebra contractions $a_y(z)$ indexed by all variables other than $z,w$. With the **first** coordinate masks of [(24.4.35)](#equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law), chosen slowly relative to $\lambda$, we have

<a id="equation-shared-circle-variables-on-simple-graphs-deleting-a-vertex-and-testing-substitutions"></a>

$$
\mathbb E |q_{L_i}(z,w)-1|^2+
                    \mathbb E |q_{L_i}(z,a_y(z))|^2=o(1).
\tag{24.5.18}
$$

 For the first term apply [(24.4.42)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements) with the shift $L_i$, [(24.4.43)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2) and the near-real segment range as in [(24.4.50)](#equation-prescribing-the-joint-law-of-the-two-identifying-the-physical-labels), then [(24.5.13)](#equation-shared-circle-variables-on-simple-graphs-marked-simple-graphs-2). For the second term delete $w$. With all other variables fixed the new density has $z$-degree at most $h D_{i-1}< L_i$, taking the bound zero for $i=1$. The substituted function has $z$-delay at least $L_i$ and hence zero integral. Its uniform distance to the segment tends to zero on the whole closed bidisk by convexity and the maximum principle. Consequently the second moment tends to zero on the deleted graph, and the variation comparison gives the assertion. Neither the other vertices nor their marks need any ordering for this comparison.

If $e$ wins at **both** endpoints, [(24.5.15)](#equation-shared-circle-variables-on-simple-graphs-latest-edges-2) with $d=1$ additionally supplies the singular pairing estimate on most sections given $y$. For example no choice of the above contractions can place mass bounded away from zero on $w=a_y(z)$, already by [(24.5.18)](#equation-shared-circle-variables-on-simple-graphs-deleting-a-vertex-and-testing-substitutions). The two conclusions have different hypotheses.

This proves a shared-variable cycle statement on specially constructed laws. A parallel edge would join the same two fixed variables in [(24.5.13)](#equation-shared-circle-variables-on-simple-graphs-marked-simple-graphs-2), and would invalidate that argument. Simultaneous winners are disjoint, so [(24.5.16)](#equation-shared-circle-variables-on-simple-graphs-latest-edges-3) gives no multiplication of the inverse cost for multiple rows sharing one coordinate. One can ask whether additional relations exist between the errors on two competing edges. There is no unconditional contradiction or strict gain here.

<a id="proposition-zero-sums-for-physical-order-masks"></a>

### Proposition 24.5.3. Zero sums for physical order masks (conditional)

Conditional proof for the original independent-sample laws in [Proposition 24.4.8](#proposition-mixed-frequencies-in-the-original-cycle-test). The positive estimate for fixed product sets below only requires its stated test conditions. The constructions assume failure of uniform division and $s=S_z(m,\delta)\le1$ at the **same** pair. They use [Proposition 24.4.7(ii)](#part-prescribing-the-joint-law-of-the-localizing-copies-and-shifting-the-annihilators)–[Proposition 24.4.7(iv)](#part-prescribing-the-joint-law-of-the-identifying-the-physical-labels) and [(25.1.18)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by)–[(25.1.21)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label). We postpone the final monomial substitution in [Proposition 24.4.7](#proposition-prescribing-the-joint-law-of-the-two-orders) so that its radial argument applies directly.

<a id="part-zero-sums-for-physical-order-masks-two-conclusions"></a>

#### (i) Two conclusions

Use $A=A(\mathbb D^2)$, Euclidean norms, normalized Haar measures $dm,dm_2$, and rows $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the **closed bidisk**. The probability $\mu=\rho\,dm_2$ has strictly positive trigonometric polynomial density and both marginals Haar. Assume [(24.4.52)](#equation-mixed-frequencies-in-the-original-cycle-test-result), so there is a trigonometric polynomial row $V$ annihilating analytic columns by bilinear Haar integration, and $E=F-V/\rho$ has conditional second norms bounded by $\epsilon\to0$ uniformly in either coordinate. Let

$$
T_\rho g(z)=\int \rho(z,w)g(w)\,dm(w),\qquad Pg=\int g\,dm .
$$

 Use the Schatten norms of operators between the two unweighted circle second-norm spaces.

For independent $x_a=(z_a,w_a)$ with law $\mu$, write

$$
\mathcal I(\mathcal O,G)=
 \int \mathbf1_{\mathcal O} F(x_1)G(x_1,x_2)\,d\mu^{\otimes2}.
$$

 Test by Laurent polynomial columns of second norm at most one on the **whole** product law. Require **both sums zero** on every monomial, so $G=g(x_2/x_1)$ with componentwise ratios.

Take masks $q_{u,n}$ for $u=z,w$ as in [(24.4.54)](#equation-mixed-frequencies-in-the-original-cycle-test-masks-and-their-stability)–[(24.4.55)](#equation-mixed-frequencies-in-the-original-cycle-test-masks-and-their-stability-2), with $p_{u,n}=\mathbf1_{\{\Re q_{u,n}>1/2\}}$. Thus

$$
q_{u,n}\in u^n A,\quad u^n(1-q_{u,n})=FJ_{u,n},\quad
 \sup_{u,n}\|\operatorname{dist}(q_{u,n},[0,1])\|_\infty+
        \epsilon\sup_{u,n}\|J_{u,n}\|_\infty=o(1).
$$

 Greater delays are allowed. At a common $n\to\infty$ use $H'=\{p_{z,n}=p_{w,n}=1\}$, $L'=\{p_{z,n}=p_{w,n}=0\}$, and $\mathcal O_n=H'\times L'$.

- If $\mu(L'\triangle L)=o(1)$ for a fixed measurable product $L=L_z\times L_w$, then

  <a id="equation-zero-sums-for-physical-order-masks-two-conclusions"></a>

  $$
  \|T_\rho-P\|_{\mathcal S^4}=o(1)
            \quad\Longrightarrow\quad
         \sup_G|\mathcal I(\mathcal O_n,G)|=o(1).
  \tag{24.5.19}
  $$

   No product condition on $H'$ is used. Under the failure and endpoint hypotheses, [Proposition 24.4.8(viii)](#part-mixed-frequencies-in-the-original-cycle-both-sums-zero-with-small-centered-operator-norm) gives the opposite behavior with a fixed angular product low cell up to vanishing mass and convergence in every fixed $\mathcal S^q,\ q>4$. Thus the exponent four is sharp here.

- Under the same failure and endpoint hypotheses, there are sequences with

  <a id="equation-zero-sums-for-physical-order-masks-two-conclusions-2"></a>

  $$
  \|T_\rho-P\|\,\|\rho\|_\infty^h\to0\quad(h=1,2,\ldots),\qquad
   \|T_\rho-P\|_{\mathcal S^q}\to0\quad(2<q<\infty).
  \tag{24.5.20}
  $$

   The four single-sample joint mask cells have masses $1/4+o(1)$. Let $U_z,U_w$ be the two physical labels of [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber), each uniform given its own coordinate. Define $\mathcal O_{1/2}$ by both labels above $1/2$ at the first sample and both at most $1/2$ at the second. Define $\mathcal O_>$ by the two strict comparisons $U_u(x_1)>U_u(x_2)$, $u=z,w$. For one common $n\to\infty$ and the **same** monomial $G=e_j\overline{Z(x_1)}Z(x_2)$, where $Z=(z/w)^d,\ d\ge1$, we obtain

  <a id="equation-zero-sums-for-physical-order-masks-two-conclusions-3"></a>

  $$
  \liminf\ \min_{\mathcal O\in\{\mathcal O_n,\mathcal O_{1/2},\mathcal O_>\}}
               \Re\mathcal I(\mathcal O,G)
                   \ \ge\ \frac{9\delta^2}{2048m}.
  \tag{24.5.21}
  $$

   In particular $G$ has pointwise norm one. The conditional operator bound is on the whole single-sample law. The individual cells can retain large conditional correlations.

<a id="part-zero-sums-for-physical-order-masks-the-fourth-norm-with-a-fixed-product-low-set"></a>

#### (ii) The fourth norm with a fixed product low set

Replace $L'$ by $L$ at cost at most $\mu(L'\triangle L)^{1/2}$ by Cauchy–Schwarz on the original product law. Put $\alpha=F\mathbf1_{H'}\rho,\ \beta=\mathbf1_L\rho$. Write

$$
d_0(y)=\int\rho(x)\rho(xy)\,dm_2(x),\qquad
 h(y)=\int\alpha(x)\beta(xy)\,dm_2(x).
$$

 The ratio law has density $d_0$, and the new pairing is $\int h g\,dm_2$. For $\widehat a(t)=\int x^{-t}a(x)\,dm_2(x)$,

$$
\widehat d_0(t)=|\widehat\rho(t)|^2,\qquad
     \widehat h(t)=\widehat\alpha(-t)\widehat\beta(t).
$$

For a square-integrable kernel $a$, the entries of the matrix of $T_a$ in the two Fourier bases are its coefficients with one index reversed. For any such matrix $A_0$,

$$
\sum_{i,j}|(A_0)_{ij}|^4
 \le\sum_j\|A_0e_j\|^4
 \le\|A_0^*A_0\|_{\mathcal S^2}^2
 =\|A_0\|_{\mathcal S^4}^4 .
$$

 The second inequality retains only diagonal entries. Thus $\|d_0-1\|_2^2\le\|T_\rho-P\|_{\mathcal S^4}^4=o(1)$. Also

$$
\|\widehat{\beta-\mathbf1_L}\|_{\ell^4}
 \le \|M_{\mathbf1_{L_z}}(T_\rho-P)M_{\mathbf1_{L_w}}\|_{\mathcal S^4}
 \le \|T_\rho-P\|_{\mathcal S^4}=o(1)
$$

 by the ideal property. For each scalar component $\alpha_j$, its autocorrelation $\int\overline{\alpha_j(x)}\alpha_j(xy)\,dm_2(x)$ is bounded in modulus by $d_0(y)$. Parseval therefore gives $\|\widehat\alpha_j\|_{\ell^4}^4\le\|d_0\|_2^2$. Hölder on the coefficient product permits replacing $\beta$ by $\mathbf1_L$ in $h$ at cost $o(1)$ in Haar second norm.

For fixed $t$, $\widehat\alpha(-t)=o(1)$. Indeed replace $\mathbf1_{H'}$ by $q_{z,n}q_{w,n}$ at vanishing cost in first mean under $\mu$, by [(24.4.55)](#equation-mixed-frequencies-in-the-original-cycle-test-masks-and-their-stability-2). Eventually $x^t q_{z,n}q_{w,n}\in A$ with bounded norm by the two delays. Annihilation of $V$ and $\|E\|_{L^2(\mu)}\to0$ give the claim. Since $|\widehat\alpha(-t)|\le1$ and $\widehat{\mathbf1_L}\in\ell^2$ is fixed, dominated convergence now gives $\|h\|_{L^2(dm_2)}=o(1)$.

The squared norm of the test is $\int |g|^2d_0\,dm_2\le1$. Use the **original** $h$ with $\beta=\mathbf1_L\rho$ for the bound $|h|\le d_0$. Hence

<a id="equation-zero-sums-for-physical-order-masks-the-fourth-norm-with-a-fixed"></a>

$$
\int |h|^2/d_0\,dm_2
 \le 2\|h\|_{L^2(dm_2)}^2+
            \int_{\{d_0<1/2\}}d_0\,dm_2=o(1).
\tag{24.5.22}
$$

 The exceptional set has Haar mass at most $4\|d_0-1\|_2^2$. Weighted Cauchy–Schwarz proves [(24.5.19)](#equation-zero-sums-for-physical-order-masks-two-conclusions) without a uniform lower bound on the ratio density.

The same proof on $L'$ itself gives vanishing if the aggregate centered fourth norm tends to zero and

$$
\|T_{\mathbf1_{L'}\rho}-\mu(L')P\|_{\mathcal S^4}=o(1).
$$

 Indeed replace $\beta$ by $\mu(L')$ in the Haar second-norm calculation, leaving just $\widehat\alpha(0)\mu(L')$, and return to the actual $h$ in [(24.5.22)](#equation-zero-sums-for-physical-order-masks-the-fourth-norm-with-a-fixed). This also covers a fixed finite sum of losing subdensities satisfying these bounds separately.

At the other extreme, $\|T_\rho-P\|_{\mathcal S^2}=\|\rho-1\|_2\to0$ would be impossible for the singular tests themselves. By analyticity,

$$
\delta\le |F(0,0)|=\left|\int F\,dm_2\right|
          \le \|\rho-1\|_2+\epsilon ,
$$

 since $V$ has zero mean. Thus the range of exponents in [(24.5.20)](#equation-zero-sums-for-physical-order-masks-two-conclusions-2) is maximal.

<a id="part-zero-sums-for-physical-order-masks-four-groups-of-cells-and-one-mixed-frequency"></a>

#### (iii) Four groups of cells and one mixed frequency

Assume failure and $s\le1$ throughout the remaining sections. First fix an even $k=2r$. Use the construction of [Proposition 24.4.7](#proposition-prescribing-the-joint-law-of-the-two-orders) with the uniform weights $1/k^2$ and the same two lists of lower and upper indices on both axes. This is possible in [Proposition 24.5.3(ii)](#part-zero-sums-for-physical-order-masks-the-fourth-norm-with-a-fixed-product-low-set) there by taking common $l_i$, choosing the two automorphisms separately, and then taking $d_i$ sufficiently large for both approximations before advancing $l_{i+1}$. Write $b=(i,j')$ for a cell and partition the cells into

$$
H=\{i>r,\ j'>r\},\quad L_0=\{i\le r,\ j'\le r\},\quad
 M=\{i>r,\ j'\le r\},\quad C=\{i\le r,\ j'>r\}.
$$

 Each group has mass $1/4$ under this index law.

Stop [Proposition 24.4.7(iii)](#part-prescribing-the-joint-law-of-the-making-the-errors-conditional-and-the-wold-norms-radial) **before** its last composition by $\pi_T=(z^T w,zw^T)$. Denote the current row and cell densities by $F^0,\rho_b^0,V_b^0$. Put $\lambda=1/C_*\to0$ as in [Proposition 24.4.7](#proposition-prescribing-the-joint-law-of-the-two-orders), and use conditional errors of order $\lambda$ there. We use two details of the proof.

1. Uniformly in the cells, $|V_b^0|/\rho_b^0\le1+o(1)$. Before the bracket approximations in [Proposition 24.4.7](#proposition-prescribing-the-joint-law-of-the-two-orders), the row weight has modulus at most $1+\lambda$, so $|R_{ij}|\le(1+\lambda)P_{ij}$ there, also after admixture of $(1,0)$. The finite collection of positive minima is fixed before the uniform approximation errors are chosen.

2. There is a bound $B=1+\max_{ij}\|P_{ij}\|_\infty\ge1$ fixed before choosing the line dispersion in [Proposition 24.4.7](#proposition-prescribing-the-joint-law-of-the-two-orders). We can ensure $\|\rho_b^0\|_\infty\le B$ and make the sum of absolute Fourier coefficients on **each affine line** at most $\xi$, simultaneously for $\rho_b^0-1$ and every component of $V_b^0$. Indeed the old row has zero constant, and the list used in [Proposition 24.4.7](#proposition-prescribing-the-joint-law-of-the-two-orders) includes its nonconstant frequencies. We may take $\xi B^h\to0$ for each fixed $h$ by a diagonal over finite lists. We can require $\xi\to0$ as well.

For $b=(i,j')\in H$, put

<a id="equation-zero-sums-for-physical-order-masks-four-groups-of-cells-and-one"></a>

$$
W_b=\frac14-\frac{(i-r-1)r}{k^2},\qquad
 0\le W_b\le\frac14,\qquad
 \frac1{k^2}\sum_{b\in H}W_b=\frac{r+1}{32r}.
\tag{24.5.23}
$$

 The sum follows by adding $i-r-1=0,\ldots,r-1$ for each of $r$ second indices. As an independent count for $k=2,4,6,20,50$, enumerate all $(i,j')\in H$, then all $1\le u<i,\ 1\le v\le r$. Add $+1$ for $u\le r$ and $-1$ otherwise. The resulting integers multiplied by $32r$ agreed exactly with $(r+1)k^4$ in all five cases. Choose $j$ maximizing the weighted sum of energies

$$
E_{bj}=\int |F^0_j|^2\rho_b^0\,dm_2,\qquad
 \frac1{k^2}\sum_{b\in H} W_b E_{bj}
    \ \ge\ \frac{\delta^2}{m k^2}\sum_{b\in H}W_b .
$$

 Use this component for the entire construction. On $H$ choose trigonometric polynomials $A_b$ uniformly approximating $\overline{V_{b,j}^0}/\rho_b^0$ within $\xi/B$, possible by positivity and continuity on the torus for the individual data. On $L_0,M,C$ respectively put $A_b=1,-1,0$. With a positive integer $D$ write

$$
Z_0=(z/w)^D,\qquad R_b^0=1+\tfrac34\Re(Z_0 A_b).
$$

 For all sufficiently late inputs $1/8\le R_b^0\le2$. Choose $D$ arbitrarily large **after** fixing the preceding data. Each added term of $\rho_b^0 R_b^0$ and $V_b^0 R_b^0$ then has strictly mixed Fourier signs in the two coordinates. We will also impose finite integral tolerances on $D$ in [Proposition 24.5.3(vi)](#part-zero-sums-for-physical-order-masks-the-one-monomial-pairing).

Now take $T$ sufficiently large for **all** conditions of [Proposition 24.4.7(iii)](#part-prescribing-the-joint-law-of-the-making-the-errors-conditional-and-the-wold-norms-radial) on the unmodulated data, and so large that the mixed signs on all added terms survive the map $(a,b')\mapsto(Ta+b',a+Tb')$. Require both degrees of every new probability density after composition to be less than $T^2-1$. This is possible since each fixed finite frequency grows at most linearly in $T$. Set

$$
F=F^0\circ\pi_T,\quad Z=Z_0\circ\pi_T=(z/w)^{D(T-1)},\quad
 (\rho_b,V_b,R_b)=(\rho_b^0,V_b^0,R_b^0)\circ\pi_T ,
$$

 where the last composition acts on each function. Call $\rho_b,V_b$ the old cell data. The **new** law $\mu=\rho\,dm_2$ and annihilator are given by

<a id="equation-zero-sums-for-physical-order-masks-four-groups-of-cells-and-one-2"></a>

$$
\widetilde\rho_b=\rho_b R_b,\quad \widetilde V_b=V_b R_b,
 \qquad
    \rho=k^{-2}\sum_b\widetilde\rho_b,\qquad
    V=k^{-2}\sum_b\widetilde V_b.
\tag{24.5.24}
$$

 All densities are trigonometric polynomials, with strictly positive probability densities. Each cell still has Haar marginals, and each new row still annihilates analytic columns by the strict mixed signs. The new cell errors are exactly the old $F-V_b/\rho_b$. Their conditional second norms under the new cells are bounded by $\sqrt2$ times the old bounds in [(24.4.43)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2). Conditional Jensen for the mixture proves [(24.4.52)](#equation-mixed-frequencies-in-the-original-cycle-test-result) with $\epsilon=O(\lambda)$. The same length and gap hold by the substitutions of [Proposition 24.4.7](#proposition-prescribing-the-joint-law-of-the-two-orders). In particular all uses of the gap are on actual parents. The final substitution preserves integrals against product Haar, since the integer matrix of $\pi_T$ is invertible over the reals and takes every nonzero Fourier index to a nonzero index.

<a id="part-zero-sums-for-physical-order-masks-the-centered-conditional-operator"></a>

#### (iv) The centered conditional operator

Before composition, the change to the mixture density is $\tfrac34\Re(Z_0 K)$, where

$$
K=k^{-2}\left(
  \sum_{b\in H}\rho_b^0 A_b+
  \sum_{b\in L_0}(\rho_b^0-1)-
  \sum_{b\in M}(\rho_b^0-1)\right).
$$

 The constant cancellations use $|L_0|=|M|$. Up to uniform error at most $\xi$ we may replace each high summand by $\overline{V_{b,j}^0}$. The affine-line sums of the resulting kernel are at most $\xi$ by the triangle inequality. This remains so upon translating the frequencies by $Z_0$, taking the real part and composing with $\pi_T$, because affine lines pull back to affine lines under the invertible real transformation. Thus absolute row and column sums of the resulting Fourier matrix are bounded by $\xi$, giving the same operator bound by the Schur test. The uniform approximation error contributes at most $\xi$ in Hilbert–Schmidt norm. The old centered mixture has the line bound as well. This proves $\|T_\rho-P\|\le3\xi$. Since $\|\rho\|_\infty\le2B$ and

$$
\|T_\rho-P\|_{\mathcal S^q}^q
 \le \|T_\rho-P\|^{q-2}\|\rho-1\|_2^2
 \le (3\xi)^{q-2}\,2B \qquad(q>2),
$$

 we get [(24.5.20)](#equation-zero-sums-for-physical-order-masks-two-conclusions-2). In particular the exponent $q$ may be arbitrarily close to two after the sequence has been chosen.

<a id="part-zero-sums-for-physical-order-masks-identification-with-both-physical-orders"></a>

#### (v) Identification with both physical orders

On the enlarged space choose the cell uniformly, then sample from $\widetilde\rho_b\,dm_2$. We require comparisons with **physical** functions of the sample, since one cannot use the cell index as an analytic variable.

Use [(24.4.54)](#equation-mixed-frequencies-in-the-original-cycle-test-masks-and-their-stability) with the uniform budget chosen slowly so that $\lambda\sup_{u,n}\|J_{u,n}\|_\infty=o(1)$, available by $s\le1$ and its symmetric form. Fix $1\le a<k$ and $t=a/k$. In the first coordinate let $e=\mathbf1_{\{i\le a\}}$. For the old cells the common indices $D_a,L_{a+1}$ from [(24.4.49)](#equation-prescribing-the-joint-law-of-the-two-making-the-errors-conditional-and-the) satisfy $D_a/L_{a+1}\to0$. Uniformly for $D_a<n\le L_{a+1}$, [(24.4.50)](#equation-prescribing-the-joint-law-of-the-two-identifying-the-physical-labels) gives $1-q_{z,n}=e+o_{L^2}(1)$ on the enlarged old law. This uses only the old degree and shifted row assertions. By $R_b\le2$ it holds on the enlarged new law as well. In particular the same high indicator at that cut agrees with $1-e$ up to vanishing mass.

For $H_\mu=\overline A^{L^2(\mu)}$, now on the **new** physical law, we obtain

<a id="equation-zero-sums-for-physical-order-masks-identification-with-both-physical-orders"></a>

$$
W_n=P_{H_\mu\ominus z^n H_\mu}1
          =1-q_{z,n}+o_{L^2}(1)=e+o_{L^2}(1)
\tag{24.5.25}
$$

 on the enlarged new space. Indeed $q_{z,n}\in z^n H_\mu$. Testing $1-\bar q_{z,n}$ against $z^n g$ by bilinear integration for analytic $g$ of second norm one costs at most $2\|\Im q_{z,n}\|_\infty+\epsilon\|J_{z,n}\|_\infty$, by replacing $\bar q$ with $q$ and using the lift. Density proves the projection assertion, as in [(24.4.55)](#equation-mixed-frequencies-in-the-original-cycle-test-masks-and-their-stability-2). No orthogonality of the cell indicator to the shifted space for the new law has been assumed.

For clarity we give the radial argument on this law. Write $1=\sum_l z^l X_l$ with $X_l$ physical wandering functions. This Wold expansion is finite through the first degree of $\rho$, by testing against $z^n A$ beyond that degree. Purity follows by equivalence with the usual Hardy norm for each individual positive continuous density. The translations $(z,w)\mapsto(\alpha z,\alpha^{-T}w)$ for $\alpha^{T^2-1}=1$ leave the density invariant by [(24.5.24)](#equation-zero-sums-for-physical-order-masks-four-groups-of-cells-and-one-2). They preserve the wandering space, and uniqueness of the expansion gives character $\alpha^{-l}$ on $X_l$. All appearing characters are distinct by the choice of $T$. Thus the $X_l$ themselves are orthogonal, in addition to the usual orthogonality of $z^l X_l$. The profile of [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber) is

$$
x(c)=\left\|\sum_l c^l X_l\right\|^2=\sum_l b_l|c|^{2l},
 \qquad b_l=\|X_l\|^2,\quad \sum_l b_l=1 .
$$

 Since $W_n=\sum_{l<n}z^l X_l$, [(24.5.25)](#equation-zero-sums-for-physical-order-masks-identification-with-both-physical-orders) implies that both partial sums of $b_l$ through $D_a$ and through $L_{a+1}-1$ tend to $t$. Put $r_0=\exp(-1/\sqrt{D_a L_{a+1}})$. Then

$$
\sum_l b_l |r_0^{2l}-\mathbf1_{\{l\le D_a\}}|=o(1).
$$

 On the low block use $1-r_0^{2D_a}\to0$, on the middle block its vanishing mass, and on the high block $r_0^{2L_{a+1}}\to0$. As $x(0)=o(1)$ by [(25.1.18)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by) and $x(1)=1$, eventually the first hit of level $t$ is on a circle of radius $r_t$. Replacing $r_0$ by $r_t$ in the sum costs at most $|x(r_0)-t|=o(1)$ by monotonicity.

The unconditional hit is uniform on this circle. Given the physical sample $(z,w)$ its law has weight $P_c(z)$ by [(25.1.19)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-2). Thus by the Poisson formula the conditional mean of the physical wandering function $\sum_l c^l X_l$ at the hit is $\sum_l r_t^{2l}z^l X_l$. By [(25.1.21)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) and conditional Jensen this is within $o(1)$ in second norm of $\mathbf1_{\{U_z\le t\}}$, conjugating the comparison there if needed. By orthogonality of the shifted summands it is also within $o(1)$ of $W_{D_a+1}$, since the squares of the weight errors are bounded by their absolute values. Together with [(24.5.25)](#equation-zero-sums-for-physical-order-masks-identification-with-both-physical-orders) this gives

<a id="equation-zero-sums-for-physical-order-masks-identification-with-both-physical-orders-2"></a>

$$
\mathbf1_{\{U_z\le a/k\}}=\mathbf1_{\{i\le a\}}+o_{L^2}(1),
 \qquad
 \mathbf1_{\{U_w\le a/k\}}=\mathbf1_{\{j'\le a\}}+o_{L^2}(1).
\tag{24.5.26}
$$

 The second proof interchanges coordinates. This uses only fixed rational levels at fixed $k$. In particular one may take $n=D_r+1$ on **both** axes, tending to infinity by choice of the final substitution. The high and low events at this cut and at the half-level correspond to $H,L_0$, respectively, up to vanishing mass.

<a id="part-zero-sums-for-physical-order-masks-the-one-monomial-pairing"></a>

#### (vi) The one-monomial pairing

Take $G=e_j\overline{Z(x_1)}Z(x_2)$ with the component already chosen in [(24.5.23)](#equation-zero-sums-for-physical-order-masks-four-groups-of-cells-and-one). For a sample from new cell $b$, the two factors are

<a id="equation-zero-sums-for-physical-order-masks-the-one-monomial-pairing"></a>

$$
\begin{aligned}
 A_b^{(1)}
    &=\int F_j\bar Z\,\widetilde\rho_b\,dm_2
      =\tfrac38\mathbf1_H(b) E_{bj}+o(1),\\
 A_b^{(2)}
    &=\int Z\,\widetilde\rho_b\,dm_2
      =\tfrac38\big(\mathbf1_{L_0}(b)-\mathbf1_M(b)\big)+o(1).
 \end{aligned}
\tag{24.5.27}
$$

 Indeed calculate before $\pi_T$ by preservation of Haar. Expand $R_b^0=1+\tfrac38(Z_0 A_b+\bar Z_0\bar A_b)$. In the first factor only the term with $Z_0 A_b$ survives as $D\to\infty$, by the Riemann–Lebesgue lemma at fixed input. On $H$ its unscaled integral differs from $\int F_j^0\overline{V_{b,j}^0}\,dm_2$ by at most $\xi$. This latter integral differs from $E_{bj}$ by $O(\lambda)$ using [(24.4.43)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2) and Haar preservation by $\pi_T$ on the old data. On $L_0,M$ the unscaled integral is up to sign $\int F_j^0\rho_b^0\,dm_2=O(\lambda)$ by the same estimate and zero mean of $V_{b,j}^0$. On $C$ it vanishes. In the second factor the matched term is $\bar Z_0\bar A_b$, giving integral zero up to $\xi$ on $H$ by zero mean of $V_{b,j}^0$, and the indicated constants on the other groups. The errors from unmatched terms may all be made arbitrarily small by one $D$ before taking $T$.

Independence gives the product of the factors in [(24.5.27)](#equation-zero-sums-for-physical-order-masks-the-one-monomial-pairing) for each pair of cells. Changing the event by probability $\theta$ costs at most $\theta$ here since the integrand is bounded by one. For either half-cut event in [(24.5.21)](#equation-zero-sums-for-physical-order-masks-two-conclusions-3) the resulting real pairing equals

$$
\frac9{64}\frac1{k^2}\sum_{b\in H}\frac14 E_{bj}+o(1).
$$

 For $\mathcal O_>$, the two cell indices in an axis agree with probability $1/k$. Outside these ties and the errors of [(24.5.26)](#equation-zero-sums-for-physical-order-masks-identification-with-both-physical-orders-2), the event is given exactly by strict comparison of both indices. The contribution with ties is bounded by $2/k$. For a first cell $b=(i,j')\in H$, every cell in $L_0$ loses both comparisons, and exactly $(i-r-1)r$ cells of $M$ lose both. Thus the signed mass in [(24.5.27)](#equation-zero-sums-for-physical-order-masks-the-one-monomial-pairing) is $W_b$. The real pairing for the strict comparisons is at least

$$
\frac9{64}\frac1{k^2}\sum_{b\in H} W_b E_{bj}
                       -2/k-o(1).
$$

 The weighted sum is bounded below in [(24.5.23)](#equation-zero-sums-for-physical-order-masks-four-groups-of-cells-and-one) and is no greater than its counterpart with $1/4$ in the half-cut formula. This yields [(24.5.21)](#equation-zero-sums-for-physical-order-masks-two-conclusions-3) by a diagonal with even $k\to\infty$.

In detail, at each fixed grid use [Proposition 24.4.7](#proposition-prescribing-the-joint-law-of-the-two-orders) choices for a sequence of parents with $C_*\to\infty$. Set the old input data and $B$ before the dispersion accuracy, then approximate the high-cell ratios, then choose $D$, then $T$. The mask accuracies can tend to zero slowly relative to $\lambda$ independently of the cut. At diagonal step $l$ include the first $l$ interior rationals in an enumeration in addition to the grid levels in [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber). Take a sufficiently late input for that fixed grid to have vanishing total grid comparison errors, the comparisons in [(25.1.21)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) on this finite list to error at most $1/l$, the errors in [(24.5.27)](#equation-zero-sums-for-physical-order-masks-the-one-monomial-pairing) at most $1/l$, and $\xi B^h\le 1/l$ through $h=l$. This yields the genuine labels as in [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber) on the diagonal. Any other choice satisfying [(25.1.21)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) for each fixed rational level agrees in probability up to a difference tending to zero, by comparison on arbitrarily fine fixed rational grids. For independent samples the strict-comparison events then also agree up to vanishing probability by uniform marginals.

<a id="part-zero-sums-for-physical-order-masks-dependence-on-the-degrees"></a>

#### (vii) Dependence on the degrees

The negative modulation of the cross group cancels the low group's large mixed coefficient in the aggregate density. Its contribution to ordered pairs is smaller because fewer cross cells lose both comparisons. This proves a conditional obstruction to vanishing in the original cycle class even for one unit monomial. The argument provides no small conditional operator bound on a law restricted to the low event itself. In fact [(24.5.27)](#equation-zero-sums-for-physical-order-masks-the-one-monomial-pairing) gives a nonvanishing mixed coefficient there.

Modulation places terms of the low densities above their previous degree cutoffs. Consequently the proof does not refute a comparison on the positive rectangles of [(24.4.32)](#equation-separated-fourier-rectangles-for-the-singular-tests-statement-2)–[(24.4.34)](#equation-separated-fourier-rectangles-for-the-singular-tests-statement-4), nor does it preserve the per-cell bounds of [Proposition 24.5.2](#proposition-shared-circle-variables-on-simple-graphs). For a fixed number of losing cells satisfying the separate fourth-norm bounds, [Proposition 24.5.3(ii)](#part-zero-sums-for-physical-order-masks-the-fourth-norm-with-a-fixed-product-low-set) settles zero sums. One can ask whether the same bounds together with the degree cutoffs suffice for positive power sums on separated rectangles when both sums can grow with the degrees. The present estimates neither prove failure nor give a strict gain or a solution to the uniform division problem.

<a id="proposition-why-separated-laws-can-require-a-change-of-parent"></a>

### Proposition 24.5.4. Why separated laws can require a change of parent (conditional)

Assume failure for fixed length $m$ and $0<\delta<1$. [Proposition 24.5.4(i)](#part-why-separated-laws-can-require-a-two-uniform-lower-bounds)–[Proposition 24.5.4(iv)](#part-why-separated-laws-can-require-a-proof-of-the-lower-bounds) use no hypothesis on $s=S_z(m,\delta)$. [Proposition 24.5.4(vii)](#part-why-separated-laws-can-require-a-all-admissible-masks-on-the-interval)–[Proposition 24.5.4(viii)](#part-why-separated-laws-can-require-a-the-median-cell-is-forced-even-without-individual-haar-marginals) additionally assume $s\le1$. The question comes from [(24.4.42)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements)–[(24.4.43)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2), [(24.4.51)](#equation-prescribing-the-joint-law-of-the-two-identifying-the-physical-labels-2). Can one keep a given failing parent, separate two cells in first frequency, and retain Haar first marginals on both cells? Can the cells still mark the first half of the original order of [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber) if one drops the individual Haar condition?

<a id="part-why-separated-laws-can-require-a-two-uniform-lower-bounds"></a>

#### (i) Two uniform lower bounds

Write $A=A(\mathbb D^2)$, use normalized Haar measures and Euclidean norms, and put

$$
D_F^{(l)}(\nu)=\sup_{\substack{\|G\|_\infty\le1\\z^lG\in A^m}}
              \left|\int FG\,d\nu\right|,\qquad D_F=D_F^{(0)} .
$$

 Here $\nu$ is a probability on $\mathbb T^2$, and the columns are boundary functions. Write $C_F=\inf\{\|Y\|_\infty:Y\in A^m,\ FY=1\}$.

Under failure we construct a sequence of rows $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the **closed bidisk**, $C_F\to\infty$, and integers $n\to\infty,\ b\ge n$ with $b/n\to\infty$. The rows admit regular tests with both Haar marginals, both conditional errors of [(24.4.43)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2) at most $(1+o(1))/C_F$, and [(24.4.44)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-3). For some $c_0=c_0(m,\delta)>0$, for all sufficiently late inputs and **every** $\nu$ with Haar first marginal,

<a id="equation-why-separated-laws-can-require-a-change-two-uniform-lower-bounds"></a>

$$
\boxed{\qquad
 \nu\perp z^b A\ \Longrightarrow\ D_F(\nu)\ge c_0,\qquad
                                 D_F^{(n)}(\nu)\ge c_0 .
 \qquad}
\tag{24.5.28}
$$

 The notation $\nu\perp z^b A$ means $\int z^b g\,d\nu=0$ for all $g\in A$. In particular this holds if the first degree of a trigonometric density is less than $b$. The same bounds eventually hold along any sequence with first marginals converging weakly to Haar, with the annihilation assumption for the first one. In this extension the starting index can depend on the sequence.

For each such parent, a pair of laws as in [(24.4.42)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements)–[(24.4.43)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2) with first bounds $D_1<L_2$ is impossible along the sequence, even with only $o(1)$ error. Indeed, if $D_1<n$, the early law annihilates $z^b A$ and its unshifted test contradicts [(24.5.28)](#equation-why-separated-laws-can-require-a-change-two-uniform-lower-bounds). Otherwise $L_2\ge n$ and the late law contradicts [(24.5.28)](#equation-why-separated-laws-can-require-a-change-two-uniform-lower-bounds) by the shifted test. For clarity, the first test uses ordinary analytic columns, the second uses columns with $z^nG\in A^m$. In the second case $z^{L_2}w^{L'_j}G\in A^m$, so the row density integrates against $G$ to zero by [(24.4.42)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements). In both cases the integral with $F$ is bounded by the first mean of the error in [(24.4.43)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2). No restriction on the second marginal or an assignment of labels is needed for this obstruction. [Proposition 24.4.7](#proposition-prescribing-the-joint-law-of-the-two-orders) changes the parent before producing its separated laws.

<a id="part-why-separated-laws-can-require-a-two-arcs-and-an-analytic-approximation-with-long-delay"></a>

#### (ii) Two arcs and an analytic approximation with long delay

Use fixed opposite open semicircles $A_s,A_f$ covering the first circle apart from two endpoints. Take smooth circle functions $0\le\chi_s,\chi_f\le1$ supported compactly in their respective arcs, equal to one there except in strips about the endpoints whose widths tend to zero. Fix a closed subarc of positive length inside $A_f$ on which $\chi_f=1$ throughout.

For the input row $F_0$ used in [Proposition 24.5.4(iii)](#part-why-separated-laws-can-require-a-regular-tests-on-the-constructed-parents) we will take

<a id="equation-why-separated-laws-can-require-a-change-two-arcs-and-an-analytic-approximation"></a>

$$
F(z,w)=F_0(\pi(z),w),\qquad
       \pi(z)=z\prod_{\xi^N=1,\ \xi\in A_f}
                    \frac{z-r\xi}{1-r\bar\xi z},\qquad
                            r=1-c/N .
\tag{24.5.29}
$$

 Choose $c\to\infty$, then $n$ sufficiently large depending on the individual input and cutoffs as in [Proposition 24.5.4(iv)](#part-why-separated-laws-can-require-a-proof-of-the-lower-bounds), then $N>2c,2n$ arbitrarily large. Put $b=\lceil N/2\rceil$. In particular $b/n$ can exceed any prescribed finite factor for each input. These choices are independent of $\nu$.

We need a uniform version of the arc calculation in [(24.4.58)](#equation-mixed-frequencies-in-the-original-cycle-test-two-frequency-estimates). On a neighborhood of the support of $\chi_s$, the angular derivative of $\pi$ has modulus at most $C_\chi(1+c)$ independently of $N$. In fact a single factor contributes phase derivative $(1-r^2)/|z-r\xi|^2$, bounded there by $C_\chi c/N$, and the leading $z$ contributes one. On the support of $\chi_f$ the **omitted** factors satisfy the same estimate, including roots at endpoints. The product over all $N$ roots is

$$
\frac{z^N-r^N}{1-r^N z^N}.
$$

 On the circle it differs from $z^N$ by at most $2e^{-c}/(1-e^{-c})$. Dividing by the omitted product and including the leading $z$ therefore gives

$$
\chi_f\pi=z^N g+O(e^{-c}),\qquad
       \|g\|_\infty\le1,\qquad \|g'\|_\infty\le C_\chi(1+c),
$$

 where the prime denotes angular derivative. The factor $\chi_f$ is included in $g$. Replace $g$ by its Fejér mean of degree $\lfloor N/2\rfloor$. Its uniform error is at most $C C_\chi(1+c)\log(eN)/N$ by the first absolute angular moment of the kernel, using the bound $C\min(N,1/(N\theta^2))$ for $|\theta|\le\pi$. Multiplication by $z^N$ now gives a polynomial $Q$ with

<a id="equation-why-separated-laws-can-require-a-change-two-arcs-and-an-analytic-approximation-2"></a>

$$
Q\in z^b A,\qquad \|Q\|_\infty\le1,\qquad
                       \|\chi_f\pi-Q\|_\infty=o(1).
\tag{24.5.30}
$$

 This uses $N$ last. No smoothness across a boundary between the two arcs is required of the limiting indicators.

<a id="part-why-separated-laws-can-require-a-regular-tests-on-the-constructed-parents"></a>

#### (iii) Regular tests on the constructed parents

For completeness take $F_*$ with $C_*\to\infty$, $\lambda=1/C_*$, and obtain $F_0$, a positive probability density $\rho_0$ and a row density $V_0$ from any one cell of [Proposition 24.4.7(i)](#part-prescribing-the-joint-law-of-the-conditional-statements)–[Proposition 24.4.7(iii)](#part-prescribing-the-joint-law-of-the-making-the-errors-conditional-and-the-wold-norms-radial). In particular $C_{F_0}\le C_*$, $\rho_0,V_0$ are trigonometric polynomials, $V_0\,dm_2$ annihilates $A^m$ by bilinear pairing, and both marginals of $\rho_0$ are Haar. The row $F_0-V_0/\rho_0$ has conditional $L^p$ norms bounded by $\lambda+o(\lambda)$ in both directions for a chosen finite exponent $p\ge2$, which may grow along the sequence. The centered kernel $\rho_0-1$ has integral operator norm $a_0$ on $L^2(dm)$ satisfying $a_0\|\rho_0\|_\infty^h=o(1)$ for each fixed positive integer $h$.

The self-map in [(24.5.29)](#equation-why-separated-laws-can-require-a-change-two-arcs-and-an-analytic-approximation) preserves the parent gap and $C_F\le C_{F_0}$. The finite Blaschke product $\pi$ fixes zero, so it preserves Haar measure on the circle by the zero means of all its positive powers and their conjugates. Pull back both densities through $(\pi(z),w)$. The conditional estimates and marginals persist. Each frequency of $V_0$ has a strictly positive first or second index. In the former case its first factor after pullback belongs to $zA$, and in the latter case integration in the second coordinate still kills it against analytic columns. Thus the pulled-back row density annihilates $A^m$. The new centered operator, integrating in $w$, is the old one followed by the isometry of composition with $\pi$ in the first variable.

Finally smooth both pulled-back densities by product Fejér convolution, keeping $F$ unchanged. This preserves annihilation, both Haar marginals and strict positivity. Convolution does not increase the density maximum or the centered operator norm, since each translate acts on the operator by unitary translations in the two variables. For each input the two densities are continuous with strictly positive probability minimum. The uniform convergence of the two convolutions gives uniform convergence of the weighted $p$-th power error integrands for this fixed $p$. Take the degrees sufficiently large to add at most $o(\lambda)$ to the two conditional norm bounds. The resulting probability $\mu$ satisfies

<a id="equation-why-separated-laws-can-require-a-change-regular-tests-on-the-constructed-parents"></a>

$$
\lambda\le 1/C_F\le D_F(\mu)\le\lambda+o(\lambda).
\tag{24.5.31}
$$

 The middle inequality follows by testing inverses, the last by annihilation and the conditional error bound. This proves all the input assertions of [Proposition 24.5.4(i)](#part-why-separated-laws-can-require-a-two-uniform-lower-bounds). No separation of the smoothed degrees from $n,b$ was used.

<a id="part-why-separated-laws-can-require-a-proof-of-the-lower-bounds"></a>

#### (iv) Proof of the lower bounds

Let $C=C(m,\delta)\ge1$ bound the disk algebra inverses of every frozen slice of an admissible row, as in [Proposition 36.1.1(vii)](normal-actions-at-the-slice-threshold.md#part-frequency-projections-on-approximate-null-vectors-the-remaining-operator-derivative-and-a-quantitative-obstruction). To pass from the one-variable bounded holomorphic corona theorem to this statement, dilate a bounded holomorphic inverse into the disk algebra. Pairing with the undilated row differs uniformly from one by at most the inverse bound times the uniform dilation error of the row. Make this less than $1/2$ for the individual slice and divide by the pairing, allowing a factor two in $C$.

<a id="part-why-separated-laws-can-require-a-the-unshifted-test"></a>

#### (v) The unshifted test

Choose $Y(w)$ of norm at most $C$ inverting $F_0(0,w)$. Then

$$
1-F_0(u,w)Y(w)=u h(u,w),\qquad \|h\|_\infty\le1+C .
$$

 The quotient is in the algebra by vanishing at $u=0$, with the norm checked on the torus. By [(24.5.30)](#equation-why-separated-laws-can-require-a-change-two-arcs-and-an-analytic-approximation-2),

$$
\chi_f(1-FY)=Q h(\pi,w)+o_\infty(1)
                                     \in z^b A+o_\infty(1).
$$

 Fix a disk algebra function $H$ with $H(0)=1$ and $|H|\le1/[4(1+C)]$ wherever $\chi_f\ne1$, uniformly in the sequence. Indeed take a smooth nonnegative bump $\psi$ of positive mean supported in the interior of the fixed subarc in [Proposition 24.5.4(ii)](#part-why-separated-laws-can-require-a-two-arcs-and-an-analytic-approximation-with-long-delay). Let $\Psi$ be the analytic function whose real part is $\psi$ on the boundary and with $\Psi(0)=\int\psi\,dm$, obtained by doubling the strictly positive Fourier coefficients and retaining the constant. Set $H=\exp(t(\Psi-\Psi(0)))$ with $t>0$ sufficiently large. Write $M=\|H\|_\infty\ge1$, depending only on $C$ and fixed choices of arcs and bump.

For the first class in [(24.5.28)](#equation-why-separated-laws-can-require-a-change-two-uniform-lower-bounds) we have $\int H\,d\nu=1$ and $\int H\chi_f(1-FY)\,d\nu=o(1)$. The complementary integral with $1-\chi_f$ has modulus at most $1/4$ by construction. Thus

$$
\left|\int FHY\,d\nu\right|\ge3/4-o(1).
$$

 This also holds for marginal weak convergence to Haar, since $H$ is fixed. The test column has norm at most $CM$.

<a id="part-why-separated-laws-can-require-a-the-shifted-test"></a>

#### (vi) The shifted test

There is a column $G$ satisfying

<a id="equation-why-separated-laws-can-require-a-change-the-shifted-test"></a>

$$
z^nG\in A^m,\qquad \|G\|_\infty\le C,\qquad
                           \|FG-\chi_s\|_\infty=o(1).
\tag{24.5.32}
$$

 To see this, at each finite input select a piecewise constant field $Y_\eta(w)$ of disk algebra columns of norm at most $C$ with $\|F(\eta,\cdot)Y_\eta-1\|_\infty=o(1)$ uniformly in $\eta$. Use a finite partition into sufficiently short arcs and the inverse at one point of each arc. This partition may depend on $N$. Convolve $\chi_s(\eta)Y_\eta(w)$ in $\eta$ with the Fejér kernel of degree $n$ to obtain $G$. The norm and allowable negative powers are immediate from positivity and the finite Fourier expansion, with disk algebra coefficients in $w$.

Here $n$ can be chosen before $N$. In the comparison with the Fejér mean of $\chi_s$, the error from the pairing at $\eta$ is $o(1)$ by construction. The other error uses $|F(z,w)-F(\eta,w)|$ with $\eta$ in the support of $\chi_s$. If the angular distance is small enough that the joining short arc stays in the neighborhood from [Proposition 24.5.4(ii)](#part-why-separated-laws-can-require-a-two-arcs-and-an-analytic-approximation-with-long-delay), this difference is at most

$$
\omega_{F_0}(C_\chi(1+c)|\arg(z\bar\eta)|)
$$

 for the uniform modulus in the first coordinate. Choose a small angular cutoff using that modulus and the neighborhood. Then take $n$ large enough that the Fejér mass outside this cutoff is small and the uniform approximation error to $\chi_s$ is small. All these tolerances can tend to zero per input, independently of $N$, and the field is chosen afterwards. This proves [(24.5.32)](#equation-why-separated-laws-can-require-a-change-the-shifted-test).

With Haar first marginal we have $\int\chi_s\,d\nu=1/2+o(1)$. The same holds along weak convergence to Haar by squeezing between fixed inner subarcs and the closed semicircle, whose endpoints have zero limiting mass. Thus $|\int FG\,d\nu|\ge1/2-o(1)$. The two estimates prove [(24.5.28)](#equation-why-separated-laws-can-require-a-change-two-uniform-lower-bounds), for example with $c_0=1/(4CM)$.

<a id="part-why-separated-laws-can-require-a-all-admissible-masks-on-the-interval"></a>

#### (vii) All admissible masks on the interval

Now also assume $s\le1$. For **any** sequence of probabilities $\nu$ at these parents with $d=D_F(\nu)\to0$, no marginal condition yet, suppose for $n\le l\le b$ that

<a id="equation-why-separated-laws-can-require-a-change-all-admissible-masks-on-the-interval"></a>

$$
q_l\in z^l A,\qquad z^l(1-q_l)=FJ_l,\qquad J_l\in A^m,\qquad
 \sup_{n\le l\le b}
   \big(\|\operatorname{dist}(q_l,[0,1])\|_\infty+d\|J_l\|_\infty\big)=o(1).
\tag{24.5.33}
$$

 It suffices to use any subset of the interval, including a single moving index. Such arrays exist by [(24.4.35)](#equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law). Then

<a id="equation-why-separated-laws-can-require-a-change-all-admissible-masks-on-the-interval-2"></a>

$$
\sup_{n\le l\le b}\int
           \big(\chi_s|q_l|^2+\chi_f|1-q_l|^2\big)\,d\nu=o(1).
\tag{24.5.34}
$$

 This is a statement with the supremum outside the integral.

On the slow arc use [(24.5.32)](#equation-why-separated-laws-can-require-a-change-the-shifted-test) to get $\int\chi_s q_l\,d\nu=\int F Gq_l\,d\nu+o(1)=o(1)$, since $Gq_l\in A^m$ has norm at most $2C$. On the fast arc first take an auxiliary function in the old variable $u$,

$$
q_*=u h_*\in u A,\quad 1-q_*=F_0J_*,\quad
 \|h_*\|_\infty\le2,\quad
 \|\operatorname{dist}(q_*,[0,1])\|_\infty+d\|J_*\|_\infty=o(1).
$$

 Use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) at powers $0,1$. More explicitly take a polynomial $P$ fixing zero and one as in [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent), use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with slack within the enlargement of the unit disk for this polynomial, and apply $P$ to the residual $v=1-F_0Y_*\in u A$. The lift is $Y_*[(1-P(v))/(1-v)]$, with the bracket evaluated as a polynomial. The shrinking ellipse in [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) ensures the range condition. For fixed tolerance the budget is uniform over the parents, so decrease the tolerance sufficiently slowly for the given $d$. This choice uses $d$ of the **new law**. It needs no error estimate on an old law.

After composition, $\int(1-q_*(\pi,w))\,d\nu=o(1)$ by the pairing bound. The range condition gives $q_*(\pi,w)=1+o_{L^1(\nu)}(1)$. Thus

$$
\begin{aligned}
 \int\chi_f(1-q_l)\,d\nu
    &=\int Q h_*(\pi,w)(1-q_l)\,d\nu+o(1)\\
    &=\int F J_l (Q/z^l)h_*(\pi,w)\,d\nu+o(1)=o(1).
 \end{aligned}
$$

 The first step uses [(24.5.30)](#equation-why-separated-laws-can-require-a-change-two-arcs-and-an-analytic-approximation-2) and the second uses $l\le b$. In both arc estimates all errors are uniform over the indicated indices. For bounded quantities at distance $o(1)$ from $[0,1]$, the squared modulus is bounded by the real part plus $o(1)$, by projecting to that segment. This proves [(24.5.34)](#equation-why-separated-laws-can-require-a-change-all-admissible-masks-on-the-interval-2).

If the first marginal is Haar or tends weakly to Haar, the omitted strips have vanishing probability. We obtain

<a id="equation-why-separated-laws-can-require-a-change-all-admissible-masks-on-the-interval-3"></a>

$$
\sup_{n\le l\le b}\int|q_l-\mathbf1_{A_f}(z)|^2\,d\nu=o(1).
\tag{24.5.35}
$$

 For a regular test as in [Proposition 24.4.9(i)](#part-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions) at these parents write $x(c)=\|X(c)\|^2$ for the first Wold profile representing 1, $U$ for the label of [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber), and $a_l(\zeta)=\max_{0\le r\le1-1/l}x(r\zeta)$. Such tests have Haar first marginal and $D_F(\nu)=o(1)$. Choose a full array as in [(24.4.68)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-2). By [(24.4.69)](#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions-3), $q_l$ agrees in second mean with $\mathbf1_{\{U>a_l(\zeta)\}}$, uniformly for a preselected index. Conditional uniformity of $U$ makes the squared distance of this indicator from $\mathbf1_{A_f}$ exactly $\int|a_l-\mathbf1_{A_s}|\,dm$. By [(24.5.35)](#equation-why-separated-laws-can-require-a-change-all-admissible-masks-on-the-interval-3) and [(25.4.32)](stopped-histories-and-physical-laws.md#equation-radial-and-dyadic-projection-levels-slow-variation-and-radial-order-2),

<a id="equation-why-separated-laws-can-require-a-change-all-admissible-masks-on-the-interval-4"></a>

$$
\sup_{n\le l\le b}\int\Big(
   |a_l(\zeta)-\mathbf1_{A_s}(\zeta)|+
   |x((1-1/l)\zeta)-\mathbf1_{A_s}(\zeta)|\Big)\,dm(\zeta)=o(1).
\tag{24.5.36}
$$

 Indeed the radial maximum differs from the last value by at most the maximal downward radial variation there, in the sense of the second supremum in [(25.4.32)](stopped-histories-and-physical-laws.md#equation-radial-and-dyadic-projection-levels-slow-variation-and-radial-order-2). In particular no such sequence can have radial first Wold norms. The $L^1$ distance on each of these circles from any constant is at least $1/2-o(1)$.

<a id="part-why-separated-laws-can-require-a-the-median-cell-is-forced-even-without-individual-haar-marginals"></a>

#### (viii) The median cell is forced even without individual Haar marginals

Consider any two positive measures $\sigma_e,\sigma_l$ at these same $F$, with total a probability whose first marginal tends weakly to Haar. Suppose each mass is $1/2+o(1)$, the early measure has first degree at most $D$, and $D<L$ with

$$
D_F(\nu_e)=o(1),\qquad D_F^{(L)}(\nu_l)=o(1),
       \qquad \nu_i=\sigma_i/\sigma_i(\mathbb T^2),\quad i=e,l .
$$

 These conditions hold for the early and late halves of **any** fixed even grid satisfying [(24.4.32)](#equation-separated-fourier-rectangles-for-the-singular-tests-statement-2)–[(24.4.33)](#equation-separated-fourier-rectangles-for-the-singular-tests-statement-3) starting at a law with Haar first marginal. Indeed sum the fixed number of cells in the first $k/2$ rows and in the remaining rows respectively, use $D=D_{k/2},\ L=L_{k/2+1}$, and test the global approximation on analytic monomials in $z$. Conjugation gives the other marginal moments, hence weak convergence.

For the sample with its early or late mark $I$ we have

<a id="equation-why-separated-laws-can-require-a-change-the-median-cell-is-forced-even"></a>

$$
\Pr(\mathbf1_{\{I=e\}}\ne\mathbf1_{A_s}(z))=o(1).
\tag{24.5.37}
$$

 If $D<n$, take a mask at $n$ for $\nu_e$ with [(24.5.33)](#equation-why-separated-laws-can-require-a-change-all-admissible-masks-on-the-interval). Its mean under $\nu_e$ is zero by the degree and the delay, so it tends to zero in second mean. Equation [(24.5.34)](#equation-why-separated-laws-can-require-a-change-all-admissible-masks-on-the-interval-2) gives $\int\chi_f\,d\nu_e=o(1)$. The strips have vanishing mass for either normalized measure by domination by at most three times the total law. Hence $\sigma_e\{z\in A_f\}=o(1)$. If $D\ge n$, use [(24.5.32)](#equation-why-separated-laws-can-require-a-change-the-shifted-test) and $L\ge n$ to get $\int\chi_s\,d\nu_l=o(1)$, so $\sigma_l\{z\in A_s\}=o(1)$. In either case the complementary mismatch also vanishes since both the early event and $A_s$ have mass $1/2+o(1)$. The argument works along either subsequence.

In particular couple such a marked sample to **any** original regular test of [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber) at these parents, with first angles $z,\zeta$ tending to one another in probability. Since $\zeta$ is Haar, the semicircle indicators then agree up to $o(1)$ in probability. Conditional uniformity gives

$$
\Pr(\mathbf1_{\{I=e\}}\ne\mathbf1_{\{U\le1/2\}})
                                      =1/2+o(1).
$$

 The same conclusion holds after interchanging the two marks. Thus even a coupling preserving the first angle asymptotically cannot reproduce the original median order by these marks. Only the first marginal of the **sum** is required to approach Haar. The separate hypotheses are the marked masses, the early degree and the two pairing bounds.

The obstruction concerns reusing specified parents. It is consistent with the parent changes of [Proposition 24.4.7](#proposition-prescribing-the-joint-law-of-the-two-orders) and the frequency labels of [Proposition 24.4.6](#proposition-separated-fourier-rectangles-for-the-singular-tests). The first open step for a fixed-parent argument is to exploit the angularly varying orders while keeping the shifted test analytic. A concrete test is to replace global median cuts by separate cuts on the two semicircles and bound the total lift cost after approximating the two arc cutoffs, including their negative first powers. The estimates above give no such construction, no strict endpoint gain and no proof of failure.

<a id="proposition-the-negative-powers-after-conditional-averaging"></a>

### Proposition 24.5.5. The negative powers after conditional averaging (conditional)

[Proposition 24.5.5(i)](#part-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure-on-one-axis)–[Proposition 24.5.5(iii)](#part-the-negative-powers-after-conditional-averaging-keeping-the-residual-bounded-in-the-layer-argument) give unconditional estimates. [Proposition 24.5.5(iv)](#part-the-negative-powers-after-conditional-averaging-a-distance-estimate-for-averaged-columns)–[Proposition 24.5.5(vi)](#part-the-negative-powers-after-conditional-averaging-scattered-negative-modes-with-prescribed-slices) concern the regular tests of [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber) under hypothetical failure and $s=S_z(m,\delta)\le1$. In particular the obstruction below is conditional. It does not produce such tests independently.

Use $A=A(\mathbb D^2)$, normalized Haar measures, Euclidean norms, and $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the **closed bidisk**. The constants $C,c>0$ may change between displays and depend on $m,\delta$ unless specified. The underlying question is what becomes of the column in [(25.3.3)](stopped-histories-and-physical-laws.md#equation-division-on-losing-edges-and-the-exact-shared-physical-variables-2) after integrating out the competing edge of a star.

<a id="part-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure-on-one-axis"></a>

#### (i) Exponential error against a fixed measure on one axis

For every probability $\lambda$ on the first circle and $M\ge2$, one can choose $G\in A^m$, $r=1-FG$, with

<a id="equation-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure"></a>

$$
\|G\|_\infty\le CM,\qquad \|r\|_\infty\le C,\qquad
 \sup_{w\in\mathbb T}\|r(\cdot,w)\|_{L^2(\lambda)}
                                      \le C e^{-cM}.
\tag{24.5.38}
$$

 The roles can be exchanged. Two prescribed probabilities in opposite orientations can be handled together by multiplying the residuals. The measure in each orientation is fixed before choosing the column.

Here are the exponent details in [(13.3.55)](conditional-clusters-and-ambient-bounds.md#equation-ambient-approximation-for-product-probabilities-result)–[(13.3.61)](conditional-clusters-and-ambient-bounds.md#equation-ambient-approximation-for-product-probabilities-product-measures-and-three-budgets-2). Use the direct formula in [Lemma 13.4.2](conditional-clusters-and-ambient-bounds.md#lemma-polynomial-cost-for-a-list-of-poisson-widths) with the fields of [Lemma 22.1.3](fourier-projections-and-rectangles.md#lemma-two-one-variable-inverses). Put $D=\iota_F$. We have $FH_z=FH_w=1$, $H_w-H_z=DB$, the first and second columns analytic in their indicated variables and the bounded bivector $B$ having no coefficients negative in both variables. All three fields have uniform bounds. For $\|h\|_\infty\le4$ analytic, set

$$
U=hH_z+D P_{<0}^w(hB)=hH_w-D P_{\ge0}^w(hB).
$$

 The first expression has no negative $z$ modes and the second has no negative $w$ modes. This uses preservation of the missing quadrant under analytic multiplication, first for analytic polynomials and then by bounded approximation in product $L^2$. Also $FU=h$ by $D^2=0$.

For dyadic integers $p\ge4$ we have $\|U\|_p\le Cp\|h\|_p$ in product Haar measure. For a direct check let $\mathcal H$ be the circle Hilbert transform with zero constant and multiplier $-i\,\mathrm{sgn}(n)$. For real trigonometric $v$, taking the harmonic conjugate in $(v+i\mathcal H v)^2$ gives

$$
(\mathcal H v)^2=v^2-\left(\int v\right)^2+2\mathcal H(v\,\mathcal H v).
$$

 Starting at $p=2$, a real $L^p$ bound $C_p\ge1$ therefore gives a real $L^{2p}$ bound at most $2C_p+1$ by Hölder and the quadratic inequality. This proves $O(p)$ for dyadic $p$, also for complex data by splitting the two parts. Apply it in $w$ to the finitely many components of $hB$ and use the Hilbert transform formula for the Riesz projection.

In the graph norm $X_M(v)=|v|/M+|Fv|$ the part of $U$ on $|U|\le M$ has supremum at most five. On the complement $X_M(U)^2\le 25 |U|^p/M^p$. The simultaneous splitting of [§11.1](semigroup-curves-and-concentrated-measures.md#section-reduction-to-moving-fibers) has constants independent of $M,p$, since the splitting itself uses just the supremum and second norms. Its bounded analytic part $P$ thus satisfies

<a id="equation-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure-2"></a>

$$
\|P\|_\infty\le CM,\quad \|h-FP\|_\infty\le C,\quad
 \|h-FP\|_2\le C(Cp/M)^{p/2}\|h\|_p^{p/2}.
\tag{24.5.39}
$$

 This is the only input of [Proposition 13.3.9](conditional-clusters-and-ambient-bounds.md#proposition-ambient-approximation-for-product-probabilities) where the cost of product division enters. No uniform estimate for the weighted operators of [(13.1.5)](conditional-clusters-and-ambient-bounds.md#equation-higher-integrability-and-arbitrary-positive-powers-in-powers-of-the-base-estimate) is required here.

For clarity, in [Proposition 13.3.9(iii)](conditional-clusters-and-ambient-bounds.md#part-ambient-approximation-for-product-probabilities-product-measures-and-three-budgets) the first of the two square sums is bounded by an absolute constant. In the second,

$$
\sum_j 2^j\|h_j\|_p^p
 \le 4^{p-2}\sum_j 2^j \int d_j^2\,dm\le C4^{p-2}
$$

 by [(13.3.57)](conditional-clusters-and-ambient-bounds.md#equation-ambient-approximation-for-product-probabilities-a-one-variable-partition-with-two), with the same bound for the primed sum. Their product is square rooted in Cauchy–Schwarz. Thus one may use $\alpha=C(C_1 p/M)^{p/2}$ in [(13.3.60)](conditional-clusters-and-ambient-bounds.md#equation-ambient-approximation-for-product-probabilities-product-measures-and-three-budgets)–[(13.3.61)](conditional-clusters-and-ambient-bounds.md#equation-ambient-approximation-for-product-probabilities-product-measures-and-three-budgets-2), increasing the constants independently of $p$. The variation terms from [(13.3.59)](conditional-clusters-and-ambient-bounds.md#equation-ambient-approximation-for-product-probabilities-a-one-variable-partition-with-two-3) still cost $C\alpha$. In the convolution step the commutator is absorbed with $p,M,\alpha$ fixed. The subsequent separation gives ambient bounds $CM,C$ and product error $C\alpha$, then the finite convex combination in [Proposition 24.5.5(iv)](#part-the-negative-powers-after-conditional-averaging-a-distance-estimate-for-averaged-columns) gives the sectional estimate with the same bounds up to absolute slack. The dual step only tests the bounded analytic $P$ against absolutely continuous measures, allowing radial approximation there. The separated columns are in $A^m$. For large $M$ take the largest dyadic $p\le M/(2C_1)$, so $p>M/(4C_1)$. For bounded $M$ use the zero column and increase $C$. This proves [(24.5.38)](#equation-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure).

<a id="part-the-negative-powers-after-conditional-averaging-a-direct-interpolation-consequence"></a>

#### (ii) A direct interpolation consequence

Let $I(z),J(w)$ be finite Blaschke products of total degree $d$, with phases of degree zero allowed. There are $G\in A^m$ and $T\in IJ A$ with

<a id="equation-the-negative-powers-after-conditional-averaging-a-direct-interpolation-consequence"></a>

$$
T=1-FG,\qquad
 \|G\|_\infty\le C\log(e+d),\qquad \|T\|_\infty\le C.
\tag{24.5.40}
$$

 In fact [Proposition 24.5.5(iii)](#part-the-negative-powers-after-conditional-averaging-keeping-the-residual-bounded-in-the-layer-argument) improves the exponent on the first bound. We include this separate argument for the relation between the weight in [(24.5.38)](#equation-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure) and interpolation.

For $I$ of degree $n>0$ list its zeros $a_j$, with multiplicities. In $K_I=H^2\ominus I H^2$ take the orthonormal basis

$$
e_j(z)=\frac{\sqrt{1-|a_j|^2}}{1-\bar a_j z}
                  \prod_{i<j}\frac{z-a_i}{1-\bar a_i z}.
$$

 This follows successively from the one-zero evaluation kernel and $K_{UV}=K_U\oplus U K_V$ for inner $U,V$. On the boundary $\sum |e_j|^2=n\ell$, where $\ell=n^{-1}\sum P_{a_j}$ integrates to one. Use the outer $a$ with $|a|^2=\ell$, invertible in the disk algebra since $\log\ell$ is smooth. Apply [(24.5.38)](#equation-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure) to $\lambda=\ell\,dm$, getting $G_0,r$. Then

$$
L=a^{-1}P_{K_I}(ar),\qquad
       r-L\in IA,\qquad \|L\|_\infty\le C\sqrt n e^{-cM}.
$$

 Indeed the coefficients of the projection in $z$ are disk algebra functions of $w$. Use Cauchy–Schwarz in this basis and cancel $|a|=\sqrt\ell$. The vanishing jets in $z$ give divisibility in the algebra by successively dividing out the zeros, using Cauchy's formula near each zero. No uniform control of $a^{-1}$ is used. With $M=C'\log(e+n)$ we have $\|L\|_\infty\le1/2$. Take $G=G_0/(1-L)$ for the one-axis assertion. For the other axis repeat with $J$. Combine solutions by $G_1+(1-FG_1)G_2$, whose residual is the product. A constant factor needs no correction.

<a id="part-the-negative-powers-after-conditional-averaging-keeping-the-residual-bounded-in-the-layer-argument"></a>

#### (iii) Keeping the residual bounded in the layer argument

For some $0<\gamma<1$ depending only on $m,\delta$, the conclusion strengthens to

<a id="equation-the-negative-powers-after-conditional-averaging-keeping-the-residual-bounded-in-the"></a>

$$
1-FG=T\in IJ A,\qquad \|G\|_\infty\le C[\log(e+d)]^\gamma,
                         \qquad \|T\|_\infty\le C.
\tag{24.5.41}
$$

 [Theorem 33.1.2](size-and-rank-in-finite-tests.md#theorem-a-generator-of-arbitrary-finite-degree) gives a sublogarithmic bound on the **whole** solution for the augmented row $(I,F)$ with a gap on that row. Compare also [§30.2(iv)](cyclic-and-branched-covers.md#subsection-finite-interpolation-and-cyclic-covers-imposing-commutation-modulo-a-disk-function). Here the gap is on $F$. We use lifts through $F$ alone, beginning at the first positive layer, and arrange the first cutoff to belong to $IA$. This gives a degree-independent bound for the last coefficient $T/(IJ)$ along with the power saving. For coordinate powers [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) and [Proposition 11.1.6](semigroup-curves-and-concentrated-measures.md#proposition-every-positive-logarithmic-exponent) already give sharper residual bounds.

It suffices by multiplication to treat $I$ of degree $n>0$. In the disk write $d_z=1-|z|$ and

$$
H(z)=\sum_{i=1}^n
          \left(\frac{1-|z|^2}{|1-\bar a_i z|}\right)^{1/2}.
$$

 Use [(33.1.4)](size-and-rank-in-finite-tests.md#equation-the-dimension-of-nearly-singular-tests-counting-by-a-smooth-function-of)–[(33.1.6)](size-and-rank-in-finite-tests.md#equation-the-dimension-of-nearly-singular-tests-one-common-bound-at-every-level). In particular $H\le\sqrt2 n$, $|\nabla H|\le CH/d_z$, $1-|I|^2\le2\sqrt2 H$, and the densities $d_z^{-1}\mathbf1_{\{u\le H\le4u\}}$ have uniformly bounded Carleson box norms for all $u>0$. Recall the last estimate follows by integrating each summand of $H/d_z$ on a box $Q_L$ to get at most $C|L|$ times its value in $H$ at the center of the base angle and depth $|L|$. For the angular integral compare denominators when the center denominator exceeds $20|L|$, and otherwise integrate the inverse square root of angular distance. On the top half of each dyadic subbox $H$ is comparable to its value at that reference point by the gradient bound. Select the maximal subboxes with reference value $\le C_0 u$, covering the layer for large enough $C_0$. On them dominate the density by $H/(u d_z)$, then sum over disjoint bases.

Set $u_j=2^{j-1}u_*$ for $1\le j\le l$, stopping when $u_l\ge\sqrt2 n$. Take $u_*>0$ a sufficiently small absolute constant that $H\ge4u_*$ on $|I|\le3/4$. Let $\chi_j=\psi(H/u_j)$, with a smooth decreasing $\psi$ equal to one through 1 and zero from 2 onwards. Then $\chi_l=1$. Every $\bar\partial\chi_j$ is dominated by a constant times the layer density at $u_j$, and $\chi_{j+1}-\chi_j$ is supported on that layer. For $i<j$, $\chi_i(1-\chi_j)=0$. For $i=j$ this product is supported on the $i$-th layer. Each layer is compactly contained in the disk for the individual finite $I$.

Use the smooth inverse $a$ of **$F$** with values in the $w$-disk algebra from [Proposition 36.2.5(i)](normal-actions-at-the-slice-threshold.md#part-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact-identity). It satisfies $|a|+d_z|\bar\partial_z a|\le C$. It is obtained by patching normalized disk inverses on disks of radii comparable to $d_z$. For the following $\bar\partial_z$ equations use the integral of [§33.1(ii)](size-and-rank-in-finite-tests.md#subsection-the-dimension-of-nearly-singular-tests-the-bounded-correction-used-on-each-layer) on the indicated finite sums of layer densities. Its uniform bound follows there by splitting off a disk of radius $d_z/2$ and using the bound on $d_z$ times the density there, then integrating the exponential against a radial tail on the remaining part. The solutions are holomorphic in $w$ and continuous up to both boundaries for these compactly supported smooth data with disk algebra values. Indeed for each individual test the auxiliary measure is compactly supported in the disk. The Cauchy singularity is locally integrable uniformly in the evaluation point for these individual bounded densities, and away from it continuity follows under the integral. Smoothness in the interior for smooth data follows locally by subtracting a smooth Cauchy solution.

Choose uniformly bounded $v_j$ with $\bar\partial_z v_j=a\bar\partial_z\chi_j$, taking $v_l=0$. At $j=1$ take **$v_1=I y$**, where $\bar\partial_z y=a(\bar\partial_z\chi_1)/I$. On this support $|I|>3/4$ and the right side is extended by zero near the zeros. Thus

$$
b_j=\chi_j-Fv_j\in A,\quad b_l=1,\quad
     b_1=I(\chi_1/I-Fy)\in IA,\quad \sup_j\|b_j\|_\infty\le C.
$$

 The quotient at the first layer is analytic because its $\bar\partial_z$ derivative vanishes, and $\chi_1/I$ is zero near the zeros of $I$.

The consecutive differences $b_{j+1}-b_j$ for $j\ge1$ and all products $b_i(1-b_j)$ for $1\le i\le j$ have uniformly bounded lifts through $F$ as in [(33.1.7)](size-and-rank-in-finite-tests.md#equation-the-dimension-of-nearly-singular-tests-uniform-lifts-of-differences-and-products). Explicitly begin with, respectively,

$$
W=(\chi_{j+1}-\chi_j)a-v_{j+1}+v_j,\qquad
 W=\chi_i(1-\chi_j)a-(1-\chi_j)v_i+\chi_i v_j-(Fv_i)v_j .
$$

 Their pairings are the stated scalars. In the difference $\bar\partial_z W=(\chi_{j+1}-\chi_j)\bar\partial_z a$. In the product the derivative of $a$ has the displayed localized coefficient, and all other terms are bounded by a fixed multiple of the two layer densities. Hence $F\bar\partial_z W=0$, and solving $\bar\partial_z V=a\wedge\bar\partial_z W$ gives $W-DV\in A^m$ of the same pairing and uniformly bounded norm.

For $i<j<k$, let $L,R$ be lifts of $b_j-b_i,b_k-b_j$, respectively. With $v=\lambda(2b_j-1)$ use

$$
\frac{(1+v)L+(1-v)R}{1+\lambda}.
$$

 The scalar still to be lifted, multiplied by $1+\lambda$, is

$$
2\lambda\big[(1-b_j)(b_j-b_i)+ b_j(b_k-b_j)\big].
$$

 Both summands have bounded lifts by the ordered product bounds. The cost multiplier for $\max(\|L\|_\infty,\|R\|_\infty)$ is at most

$$
q=\frac{2\sqrt{1+\lambda^2(2\sup_j\|b_j\|_\infty+1)^2}}{1+\lambda}
$$

 using a fixed uniform upper bound in this formula. Choose $\lambda>0$ small so $1<q<2$. Balanced recursion on $l-1$ intervals gives a lift of $1-b_1$ of norm $C l^{\log_2 q}$, including all bounded additive costs. This is the reversed ordering of the two signs in [Proposition 36.2.5(iii)](normal-actions-at-the-slice-threshold.md#part-exact-division-from-a-carleson-integral-power-transfer), since here the cutoffs are increasing. As $l\le C\log(e+n)$, this proves [(24.5.41)](#equation-the-negative-powers-after-conditional-averaging-keeping-the-residual-bounded-in-the).

The same bound holds with the maximum group degree in each coordinate in place of its total degree for finitely many groups satisfying [(30.2.10)](cyclic-and-branched-covers.md#equation-finite-interpolation-and-cyclic-covers-separating-subfamilies-by-a-disk-equation), with constants also depending on the separation bound. In one variable this means that at each disk point omission of one group leaves the product bounded below by a fixed $\kappa>0$ in modulus. For any assignment of signs form the positive and negative group products $P,Q$. At least one has modulus $\ge\kappa$, so solve $P a+Q b=1$ in the disk algebra at uniform cost by disk division and radial approximation with correction. Then $Qb-Pa$ equals the assigned sign modulo each group. Its first sign coefficients $h_i$ have $\sum |h_i|^2\le C_\kappa$ by Bessel and are congruent to $\delta_{ij}$ modulo the $j$-th group. For the individual solutions $G_i$ take $G=\sum h_i^2G_i$. Both $\|G\|_\infty$ and $\|FG\|_\infty$ obey the corresponding individual bounds up to $C_\kappa$. The residual is divisible by the full product since different groups have no common zero. This argument permits an unbounded number of groups along a sequence.

<a id="part-the-negative-powers-after-conditional-averaging-a-distance-estimate-for-averaged-columns"></a>

#### (iv) A distance estimate for averaged columns

From here on assume $s\le1$ and a sequence of regular tests of [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) as in [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber). In detail $d\mu=dm(z)d\mu_z(w)$ has a positive trigonometric polynomial density for each test, and the error rows $E$ satisfy

$$
\operatorname*{ess\,sup}_z\|E(z,\cdot)\|_{L^2(\mu_z)}\le\rho\to0,
 \qquad \int (F-E)Y\,d\mu=0\quad(Y\in A^m).
$$

 Let $\mathcal H_\mu$ be the analytic closure in $L^2(\mu)$, and $U=U(z,w)$ the label of [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber), exactly uniform conditionally on $z$. Use $\chi_t=\mathbf1_{\{U\le t\}}$ for fixed rational $0<t<1$. For any fixed $f$ in the linear span of the corresponding step functions on $[0,1]$ and the constant function, there are uniformly bounded $g,h\in A$ with

$$
g=\overline{f(U)}+o_{L^2(\mu)}(1),\qquad
                  h=f(U)+o_{L^2(\mu)}(1)
$$

 by [(25.1.26)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2). The bounds may depend on the fixed function.

Suppose $B$ is a measurable column, possibly depending on the test, with

$$
\rho\|B\|_\infty=o(1),\qquad
                     FB=f(U)+o_{L^2(\mu)}(1).
$$

 For finite Blaschke products $I(z),J(w)$ put $\mathcal L_{I,J}=(IJ)^{-1}\mathcal H_\mu^m$ on the torus, so $\mathcal H_\mu^m\subset\mathcal L_{I,J}$. If $T=1-FG\in IJ A$ with $G\in A^m$, $\rho\|G\|_\infty=o(1)$ and $\|T\|_\infty\le C_0$ for a fixed positive $C_0$, then

<a id="equation-the-negative-powers-after-conditional-averaging-a-distance-estimate-for-averaged-columns"></a>

$$
\operatorname{dist}_{L^2(\mu)}(B,\mathcal L_{I,J})
                           \ge C_0^{-1}\|f\|_{L^2[0,1]}-o(1).
\tag{24.5.42}
$$

 Indeed $(F-E)gT$ annihilates $\mathcal L_{I,J}$ under the bilinear integral, first on algebra columns divided by $IJ$ and then by continuity. Its norm is at most $C_0(\|f\|_2+o(1))$. Its pairing with $B$ is

$$
\int gT f(U)\,d\mu+o(1)
  =\|f\|_2^2-\int g FG h\,d\mu+o(1)=\|f\|_2^2+o(1).
$$

 The $E B$ term is $O_f(C_0\rho\|B\|_\infty)$. In inserting $h$ we use $\|FG\|_\infty\le1+C_0$. In the final step replace $F$ by $E$ using [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center), for error at most $C_f\rho\|G\|_\infty$. This proves [(24.5.42)](#equation-the-negative-powers-after-conditional-averaging-a-distance-estimate-for-averaged-columns), trivially true if $f=0$. In particular the approximating analytic column inside $\mathcal L_{I,J}$ has **no budget restriction**.

There are three useful ranges.

- For $I=J=1$, take $T=1$. The lower bound has factor one.

- For arbitrary moving products of total degree $d$ such that $\rho[\log(e+d)]^\gamma\to0$, [(24.5.41)](#equation-the-negative-powers-after-conditional-averaging-keeping-the-residual-bounded-in-the) gives a positive constant factor. With the separated groups of [Proposition 24.5.5(iii)](#part-the-negative-powers-after-conditional-averaging-keeping-the-residual-bounded-in-the-layer-argument), $d$ can be the sum of the two maximum group degrees for fixed separation. This statement uses the uniform residual in [(24.5.41)](#equation-the-negative-powers-after-conditional-averaging-keeping-the-residual-bounded-in-the). A growing bound on both coefficients in the augmented equation would weaken the distance bound.

- For $I=z^n,J=w^k$, the factor is one up to $o(1)$ whenever $\log(e+n+k)\le\rho^{-a}$ for any fixed $a>0$. Apply [Proposition 11.1.6](semigroup-curves-and-concentrated-measures.md#proposition-every-positive-logarithmic-exponent) at initial power zero with any exponent $0<\beta<1/a$ in each orientation, omitting zero final powers. At fixed slack $\varepsilon$, multiply the residuals to get $\|T\|_\infty\le(1+\varepsilon)^2$ and $\|G\|_\infty\le C_{\beta,\varepsilon}[\log(e+n+k)]^\beta$. Use [(24.5.42)](#equation-the-negative-powers-after-conditional-averaging-a-distance-estimate-for-averaged-columns) and let $\varepsilon$ decrease after the sequence limit. No bound on $C_{\beta,\varepsilon}$ as $\varepsilon\downarrow0$ is needed.

<a id="part-the-negative-powers-after-conditional-averaging-the-star-and-the-pole-at-the-first-hit"></a>

#### (v) The star and the pole at the first hit

Use the two-edge law $d\Gamma_2=dm(z)d\mu_z(w)d\mu_z(w')$. With $\beta_t$ the first-hit probability of [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber) and $P_b(z)=(1-|b|^2)z/((z-b)(1-\bar b z))$ on the circle, write

<a id="equation-the-negative-powers-after-conditional-averaging-the-star-and-the-pole-at"></a>

$$
G_{ef,t}=\int P_b(z)H_b(z,w)(1-Q_b'(z,w'))\,d\beta_t(b),
 \qquad B_t(z,w)=\int G_{ef,t}(z,w,w')\,d\mu_z(w').
\tag{24.5.43}
$$

 Here $Q_b=FH_b$ and $Q_b'$ are filters as in [(25.3.3)](stopped-histories-and-physical-laws.md#equation-division-on-losing-edges-and-the-exact-shared-physical-variables-2)–[(25.3.4)](stopped-histories-and-physical-laws.md#equation-division-on-losing-edges-and-the-exact-shared-physical-variables-3), with both values one at first coordinate $b$ for every second coordinate. They can initially be the same filter. In particular the second factor cancels the pole before averaging in $w'$. As in [Proposition 25.3.1](stopped-histories-and-physical-laws.md#proposition-division-on-losing-edges-and-the-exact-limiting-error) choose accuracies tending to zero sufficiently slowly that the errors in [(25.3.4)](stopped-histories-and-physical-laws.md#equation-division-on-losing-edges-and-the-exact-shared-physical-variables-3) vanish and $\rho\sup_b\|H_b\|_\infty\to0$. For a finite list all choices can be made simultaneously. The probability identity $\int P_b(z)d\beta_t(b)=1$ of [(25.1.19)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-2) bounds the graph budget by $(1+o(1))\sup_b\|H_b\|_\infty$.

By Jensen in this kernel and [(25.3.4)](stopped-histories-and-physical-laws.md#equation-division-on-losing-edges-and-the-exact-shared-physical-variables-3) on each edge, $F(z,w)G_{ef,t}$ converges in second mean to $\chi_t(z,w)(1-\chi_t(z,w'))$. Conditional expectation contracts this norm. The conditional uniformity in $w'$ gives

$$
FB_t=(1-t)\chi_t+o_{L^2(\mu)}(1).
$$

 Thus [(24.5.42)](#equation-the-negative-powers-after-conditional-averaging-a-distance-estimate-for-averaged-columns) applies to $B=\sum_t c_t B_t$ with $f(u)=\sum_t c_t(1-t)\mathbf1_{\{u\le t\}}$ for every fixed finite list. In the factor-one cases the squared leading lower bound is

<a id="equation-the-negative-powers-after-conditional-averaging-the-star-and-the-pole-at-2"></a>

$$
\sum_{s,t} \overline{c_s}c_t(1-s)(1-t)\min(s,t).
\tag{24.5.44}
$$

 It is positive for nonzero coefficients at distinct levels, as follows by examining successive intervals of the step function. This applies to the original [(25.3.3)](stopped-histories-and-physical-laws.md#equation-division-on-losing-edges-and-the-exact-shared-physical-variables-2), with no adjustment of the slices. It also applies with $B_t$ replaced by its negative Fourier part $P_-^z B_t$. Indeed the density of $\mu_z$ is a trigonometric polynomial in both variables. Integration in $w'$ gives a finite Laurent sum in $z$ with coefficients in $A$, by taking the finitely many $w'$ coefficients of the graph column. Consequently $P_-^z B_t$ is a finite negative Laurent sum with disk algebra coefficients in $w$, and $B_t-P_-^z B_t\in A^m$. Here $P_-^z$ always denotes the strictly negative projection for **Haar** measure in $z$.

For the slice calculation let $J_b(w)$ be Borel disk algebra columns with $F(b,w)J_b(w)=1$ and $\sup_b\|J_b\|_\infty\le C_J$, allowed to vary with the test. Replace $H_b$ by

$$
\widetilde H_b=H_b+(\mathrm{Id}_m-H_bF)(J_b-H_b(b,\cdot)).
$$

 This has the same pairing and the prescribed slice. If initially $\sup_b\|H_b\|_\infty\le C_\alpha$, then the new bound is

$$
K_\alpha=C_\alpha+(1+C_\alpha)(C_J+C_\alpha).
$$

 Assume $\rho K_\alpha\to0$. Define the boundary columns

$$
A_t=\int P_b\widetilde H_b\,d\beta_t,\qquad
 S_t[J]=\int P_b J_b\,d\beta_t .
$$

 We have $A_t-S_t[J]\in z A^m$ by cancellation of $\widetilde H_b-J_b$ at $z=b$, and $FS_t[J]-1\in zA$ by the same argument. All integrals exist in the indicated continuous spaces. For each individual test the hit set is compact in the open disk, so division by $z-b$ after cancellation is uniformly bounded there for that test. One can use Bochner integration with the Borel selections of [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber) and the given $J_b$, in separable algebras. Boundary expansion now gives

<a id="equation-the-negative-powers-after-conditional-averaging-the-star-and-the-pole-at-3"></a>

$$
N_t[J]=P_-^z A_t=P_-^z S_t[J]
    =\int\frac{b}{z-b}J_b(w)\,d\beta_t(b)
    =\sum_{j\ge1}\bar z^j\int b^j J_b(w)\,d\beta_t(b).
\tag{24.5.45}
$$

 Both Fourier parts of $S_t[J]$ converge uniformly for each test by the same compactness. In particular $A_t-N_t[J]\in A^m$. The relation $FA_t=\chi_t+o_{L^2(\mu)}(1)$ follows from [(25.3.4)](stopped-histories-and-physical-laws.md#equation-division-on-losing-edges-and-the-exact-shared-physical-variables-3) and Jensen, independent of $J_b$. Apply [(24.5.42)](#equation-the-negative-powers-after-conditional-averaging-a-distance-estimate-for-averaged-columns) to $A_t$ and then remove its analytic part. This gives the corresponding bound for $N_t[J]$, with $f(u)=\mathbf1_{\{u\le t\}}$, also for finite linear combinations. It avoids assuming that $\rho\|N_t[J]\|_\infty\to0$.

One can relate the prescribed slices directly to actual graph columns in [(24.5.43)](#equation-the-negative-powers-after-conditional-averaging-the-star-and-the-pole-at). Use $\widetilde H_b$ there and allow an independently finer second filter $Q_b'$. Set $\theta_b(z)=\int Q_b'(z,w')\,d\mu_z(w')$. Then

$$
\int |\theta_b(z)-t|^2 P_b(z)\,d\beta_t(b)\,dm(z)
   \le \int |Q_b'(z,w')-\chi_t(z,w')|^2 P_b(z)\,d\beta_t(b)\,d\mu(z,w').
$$

 Denote the square root of the right side by $\sigma$. For $R_t=B_t-(1-t)A_t$ we have

<a id="equation-the-negative-powers-after-conditional-averaging-the-star-and-the-pole-at-4"></a>

$$
\max\left(\|R_t\|_{L^2(\mu)},\
                 \sup_w\|R_t(\cdot,w)\|_{L^2(dm_z)}\right)
                           \le K_\alpha \sigma .
\tag{24.5.46}
$$

 In fact pointwise $|R_t(z,w)|\le K_\alpha(\int|\theta_b(z)-t|^2 P_b(z)d\beta_t(b))^{1/2}$, independent of $w$. For each fixed first budget choose the second tolerance sufficiently fine before passing to sufficiently late tests by [(25.3.4)](stopped-histories-and-physical-laws.md#equation-division-on-losing-edges-and-the-exact-shared-physical-variables-3). Hence the product $K_\alpha\sigma$ can be made $o(1)$ along a slow diagonal of first budgets. Only the scalar norm of $Q_b'$ is charged to the graph column. A prescribed growing first budget would require a rate for this comparison.

<a id="part-the-negative-powers-after-conditional-averaging-scattered-negative-modes-with-prescribed-slices"></a>

#### (vi) Scattered negative modes with prescribed slices

There is a choice of slices in [(24.5.45)](#equation-the-negative-powers-after-conditional-averaging-the-star-and-the-pole-at-3) for which all negative coefficients together are exponentially small in sectional Haar norm. Choose $G,r$ of [(24.5.38)](#equation-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure) with $\lambda=dm_z$ and a parameter $M\ge2$. Choose Borel disk inverses $p_b(w)$ of $F(b,\cdot)$ with uniform bound $K_0$ by disk division. One may cover the compact hit set by finitely many neighborhoods on each of which a fixed inverse works after dividing by its pairing, and take the first such neighborhood. Put

$$
J_b=G(b,\cdot)+p_b r(b,\cdot).
$$

 These are exact disk inverses with $C_J\le CM$. Since $\int b^j G(b,w)d\beta_t(b)=0$ for $j\ge1$ by [(25.1.19)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-2) and analytic approximation, the contribution of $G$ to [(24.5.45)](#equation-the-negative-powers-after-conditional-averaging-the-star-and-the-pole-at-3) vanishes. Thus $N_t[J]=P_-^z D_t$ for

$$
D_t=\int P_b p_b(w)r(b,w)\,d\beta_t(b).
$$

 For every $w$, Jensen in [(25.1.19)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-2), integration in $z$ and submean give

<a id="equation-the-negative-powers-after-conditional-averaging-scattered-negative-modes-with-prescribed-slices"></a>

$$
\|N_t[J](\cdot,w)\|_{L^2(dm_z)}^2
 \le\|D_t(\cdot,w)\|_{L^2(dm_z)}^2
 \le K_0^2\int |r(b,w)|^2d\beta_t(b)
 \le K_0^2\int |r(z,w)|^2dm(z)\le C e^{-2cM}.
\tag{24.5.47}
$$

 For any $l$-dimensional subspace $V\subset L^2(dm_z)$, possibly varying with the test, write $\Pi_V$ for its Haar orthogonal projection componentwise. For a column $Y$ with continuous sections as here,

$$
\|\Pi_V Y\|_{L^2(\mu)}
             \le\sqrt l\,\sup_w\|Y(\cdot,w)\|_{L^2(dm_z)} .
$$

 Indeed use an orthonormal basis $\phi_j$ of $V$, Cauchy–Schwarz in its coefficients, and integrate $\sum|\phi_j(z)|^2$ using the Haar first marginal. Sectional continuity also makes the pointwise representatives in this estimate unambiguous up to a common null set in $z$.

With $\rho M\to0$ one may choose the first accuracy slowly so $\rho K_\alpha\to0$. By [(24.5.42)](#equation-the-negative-powers-after-conditional-averaging-a-distance-estimate-for-averaged-columns), [(24.5.45)](#equation-the-negative-powers-after-conditional-averaging-the-star-and-the-pole-at-3) and [(24.5.47)](#equation-the-negative-powers-after-conditional-averaging-scattered-negative-modes-with-prescribed-slices),

<a id="equation-the-negative-powers-after-conditional-averaging-scattered-negative-modes-with-prescribed-slices-2"></a>

$$
\operatorname{dist}_{L^2(\mu)}
       ((1-\Pi_V)N_t[J],\mathcal H_\mu^m)
                    \ge\sqrt t-C\sqrt l e^{-cM}-o(1).
\tag{24.5.48}
$$

 For example $M=\rho^{-1/2}$, $l\le e^{cM}$ are allowed at these slice representatives. In particular the bound holds after deleting any such number of negative frequencies, however scattered. It controls the actual projections of the representative, without asserting a lower bound against arbitrary different coefficients supported in those modes.

For the actual graph average built with these slices we have $P_-^z B_t=(1-t)N_t[J]+P_-^z R_t$. Applying the sectional estimate [(24.5.46)](#equation-the-negative-powers-after-conditional-averaging-the-star-and-the-pole-at-4) and Haar contraction **before** the finite-dimensional projection gives

<a id="equation-the-negative-powers-after-conditional-averaging-scattered-negative-modes-with-prescribed-slices-3"></a>

$$
\operatorname{dist}_{L^2(\mu)}
   ((1-\Pi_V)P_-^z B_t,\mathcal H_\mu^m)
 \ge (1-t)\sqrt t-C\sqrt l e^{-cM}-\sqrt l K_\alpha\sigma-o(1).
\tag{24.5.49}
$$

 Here the unprojected lower bound is obtained directly from [(24.5.44)](#equation-the-negative-powers-after-conditional-averaging-the-star-and-the-pole-at-2). We have used no uniform weighted bound for $P_-^z$. The comparison term can be made negligible with $M,l$ fixed before taking the accuracy and late-test limits, or with both growing sufficiently slowly. In particular one may subsequently take $M\to\infty,\ l\le e^{cM}$. No rate in $\rho$ is claimed for [(24.5.49)](#equation-the-negative-powers-after-conditional-averaging-scattered-negative-modes-with-prescribed-slices-3) with its comparison term omitted.

**Scope.** The uniform obstruction against arbitrary coefficients with prescribed Blaschke denominators is [(24.5.42)](#equation-the-negative-powers-after-conditional-averaging-a-distance-estimate-for-averaged-columns)–[(24.5.44)](#equation-the-negative-powers-after-conditional-averaging-the-star-and-the-pole-at-2). The scattered-mode assertion uses the specific projections and the chosen slice representatives. Neither argument estimates the optimal approximation of the pole part by a varying low-dimensional space with freely chosen coefficients and no restriction on the denominator. One can ask whether the moment conditions [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) force small correlations with every such space at bounded dimension, beyond the projections in [(24.5.48)](#equation-the-negative-powers-after-conditional-averaging-scattered-negative-modes-with-prescribed-slices-2)–[(24.5.49)](#equation-the-negative-powers-after-conditional-averaging-scattered-negative-modes-with-prescribed-slices-3). Unrestricted approximation, strictness, and the full theorem remain open.

<a id="proposition-chains-of-transfers-on-simple-graphs"></a>

### Proposition 24.5.6. Chains of transfers on simple graphs (conditional)

The argument applies under hypothetical failure, extending the mixed-frequency construction of [Lemma 25.3.4](stopped-histories-and-physical-laws.md#lemma-sharp-single-edge-error-on-trees-with-equal-branches) and the division argument of [Proposition 25.3.2](stopped-histories-and-physical-laws.md#proposition-division-on-the-marked-graphs-without-the-endpoint-assumption). A single family exhibits transmission of a loss along paths of any fixed length, including in simple graphs with cycles. The marked calculation requires no hypothesis on $s=S_z(m,\delta)$. Only the identification with physical orders uses $s\le1$.

<a id="part-chains-of-transfers-on-simple-graphs-the-finite-rule"></a>

#### (i) The finite rule

Take a fixed finite simple bipartite graph with $h$ edges, one circle variable at each vertex, type $z$ on one side and $w$ on the other. Each edge $f$ has two marks $i_f,j_f\in\{1,\ldots,k\}$, used at the respective endpoints. Give each possible pair of marks a direction, either $z\to w,\ w\to z$, or none. A directed edge will pass an available positive power from its input (tail) to its output (head). The table may vary with $k$. First use assignments with distinct marks at each vertex.

To test an edge $e$, start at each of its endpoints with $e$ designated as parent. Apply the following procedure.

- At a visited vertex $v$, if the parent loses to another edge at $v$, declare a loss.

- Otherwise follow **each** edge other than the parent whose output is $v$, going backwards to its input, with that edge as the new parent.

An edge survives if no loss is reachable. This can be implemented as a search on pairs (vertex, parent), retaining each pair only once. Write $W^\to$ for the survivors. Thus $W^\to$ is contained in the matching of strict winners. On a tree, requiring every parent to win, even beyond the vertices visited, is sufficient for survival as in [(24.3.1)](#equation-ordered-conditional-samples-on-alternating-trees-orders-and-conclusions). When all arrows go from $w$ to $z$ the visits from the first endpoint go just one step, as in [Lemma 25.3.4](stopped-histories-and-physical-laws.md#lemma-sharp-single-edge-error-on-trees-with-equal-branches).

Use normalized Haar measures and Euclidean norms. Fix an original sequence of algebra rows $F_*$ with $\delta\le|F_*|\le1$ throughout the **closed bidisk** and inverse cost $1/\lambda\to\infty$. There are composed parents $F$ with the same gap and length, inverse cost $(1+o(1))/\lambda$, and strictly positive trigonometric polynomial cell densities $\tilde\rho_{ij}$ with both marginals Haar. Use the law with density proportional to $\prod_f\tilde\rho_{i_f j_f}$. For this section call an assignment regular if its first indices are all distinct and its second indices are all distinct, including on disjoint edges.

For any nonempty fixed subset $S$ of edges write $a=|S|$, $F_S=\bigotimes_{e\in S}F_e$ and $d_b=|S\cap W^\to|$ for the assignment $b$. As $k\to\infty$ on a slow diagonal, the following estimates hold uniformly on the regular assignments. Denote normalized expectation by $\mathbb E_b$. For a single analytic column $G$ in all the variables, common to these assignments, we can achieve

<a id="equation-chains-of-transfers-on-simple-graphs-the-finite-rule"></a>

$$
\|G\|_\infty\le(1+o(1))C^a,\qquad
 \|\lambda^{-d_b}F_S G-c_b\|_{L^p(\mathbb E_b)}=o(1)
                                      \qquad(1\le p<\infty),
\tag{24.5.50}
$$

 where $C=C(m,\delta)\ge1$ bounds the frozen disk inverses as in [Proposition 25.3.2](stopped-histories-and-physical-laws.md#proposition-division-on-the-marked-graphs-without-the-endpoint-assumption) and $|c_b|\le1$ can be prescribed arbitrarily. Conversely, on the algebra unit ball of $L^q(\mathbb E_b)$, $1<q<\infty$, or the uniform unit ball,

<a id="equation-chains-of-transfers-on-simple-graphs-the-finite-rule-2"></a>

$$
|\mathbb E_b F_S G|\le(1+o(1))\lambda^{d_b}.
\tag{24.5.51}
$$

 In particular [(24.5.50)](#equation-chains-of-transfers-on-simple-graphs-the-finite-rule)–[(24.5.51)](#equation-chains-of-transfers-on-simple-graphs-the-finite-rule-2) determine the exponent even when several tested edges survive.

<a id="part-chains-of-transfers-on-simple-graphs-mixed-harmonics-and-choices"></a>

#### (ii) Mixed harmonics and choices

Use [Proposition 24.4.7(ii)](#part-prescribing-the-joint-law-of-the-localizing-copies-and-shifting-the-annihilators)–[Proposition 24.4.7(iii)](#part-prescribing-the-joint-law-of-the-making-the-errors-conditional-and-the-wold-norms-radial) with [(25.3.11)](stopped-histories-and-physical-laws.md#equation-division-on-the-marked-graphs-without-the-additional-choices-in)–[(25.3.13)](stopped-histories-and-physical-laws.md#equation-division-on-the-marked-graphs-without-the-a-column-for-a-loss). Put $L=\max(2,\lceil\log(k+1)\rceil)$, and use a modulation

<a id="equation-chains-of-transfers-on-simple-graphs-mixed-harmonics-and-choices"></a>

$$
R_f=L^{-1}+(1-L^{-1})\mathcal F_{L-1}(Z_f),\qquad
               Z_f=t_{\rm out}^{-C_f}t_{\rm in}^{n_f},
\tag{24.5.52}
$$

 where $\mathcal F_{L-1}$ is the normalized Fejér kernel of degree $L-1$, and each $t$ is the corresponding vertex variable. For an undirected entry put $R_f=1$. The exponents depend only on the cell, with the following choices. Use $D_{v,f},L_{v,f}$ for the old degree and lower shift bound of [(24.4.49)](#equation-prescribing-the-joint-law-of-the-two-making-the-errors-conditional-and-the) in the axis at vertex $v$ with the mark of $f$. In this notation $L$ without subscripts is only the Fejér parameter.

Before the final shear $\pi_T$, old density degrees on the two axes are bounded by $M(d_i+1),M(d'_j+1)$ for **both** the probability and row densities, by the common convolution and bracket bounds. Take the pre-shear harmonic $t_{\rm out}^{-D_f^0}t_{\rm in}^{B_f}$ with $B_f$ four times $M(d_i+2)$ or $M(d'_j+2)$ on the input axis. Take the positive integers $D_f^0$ for the different directed cells arbitrarily large successively, starting well above all pre-shear degrees and all $B_f$. After the common shear

<a id="equation-chains-of-transfers-on-simple-graphs-mixed-harmonics-and-choices-2"></a>

$$
C_f=T D_f^0-B_f,\quad n_f=T B_f-D_f^0,\qquad
                   3D_{{\rm in},f}<n_f<4D_{{\rm in},f}.
\tag{24.5.53}
$$

 Choose $T$ sufficiently large after the entire list. We may require $C_f$ larger than $100hL$ times every old degree bound and every $n_g$, and larger than $100hL$ times each previous $C_g$. Each $n_f$ is smaller than the next input shift bound whenever there is a next mark. Require all separated earlier degree bounds times $10hL$ to be negligible relative to the next shift bound, first fixing $k,h$. Increase $T$ to keep every final probability degree below $T^2-1$.

Write $\rho_f,V_f$ for the old final cell data. Use the new pair

$$
\tilde\rho_f=R_f\rho_f,\qquad \tilde V_f=R_f V_f .
$$

 Every added term has strictly mixed signs. Its positive frequency exceeds the corresponding shift bound because the positive addition is at least $3D_{v,f}$ and the old absolute degree is at most $D_{v,f}$. Thus Haar marginals and the support condition on $\tilde V_f$ in [(24.4.42)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements) persist. The probability degree condition in [(24.4.42)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements) is lost. The old error $E_f=F-V_f/\rho_f$ is unchanged. On each new cell we still have

<a id="equation-chains-of-transfers-on-simple-graphs-mixed-harmonics-and-choices-3"></a>

$$
\|E_f/\lambda-Y_*^*\|_p=o(1),\quad \|Y_*\|_\infty\le1+o(1),
                    \quad FY_*=\lambda,
\tag{24.5.54}
$$

 by [(24.5.12)](#equation-shared-circle-variables-on-simple-graphs-marked-simple-graphs) and $R_f\le L$, taking the input limit first for each grid. Here $Y_*$ is the normalized composed inverse. The conditional errors for the single-edge law on both axes tend to zero by [(24.4.43)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2). Testing [(24.5.54)](#equation-chains-of-transfers-on-simple-graphs-mixed-harmonics-and-choices-3) on any inverse gives the claimed cost comparison. Since all nonzero powers of $Z_f$ have zero integral under the old density, on each directed new cell we have

<a id="equation-chains-of-transfers-on-simple-graphs-mixed-harmonics-and-choices-4"></a>

$$
\int|1-Z_f|^2\tilde\rho_f\,dm_2
                       =2[1-(1-1/L)^2]\le4/L .
\tag{24.5.55}
$$

<a id="part-chains-of-transfers-on-simple-graphs-marginals-on-a-graph-with-cycles"></a>

#### (iii) Marginals on a graph with cycles

For every regular assignment and each fixed edge $e$, uniformly in its two endpoint values,

<a id="equation-chains-of-transfers-on-simple-graphs-marginals-on-a-graph-with-cycles"></a>

$$
\int\prod_{f\ne e} \tilde\rho_f\,dm_{\rm others}
                              =1+o(1).
\tag{24.5.56}
$$

 In fact expand all modulation polynomials into harmonics, whose total absolute coefficient sum in the product is at most $L^h$. In each integral replace by 1 the old density factors with neither endpoint fixed. By the proof of [(24.5.13)](#equation-shared-circle-variables-on-simple-graphs-marked-simple-graphs-2) the cost per replacement is at most $a_0 B^h$, where $B$ bounds the old densities and $a_0$ their maximum centered operator norm. The modulation characters split by vertex and do not affect this bound. Take $h L^h a_0 B^h\to0$. The remaining old densities form two stars with distinct outside endpoints, by simplicity and bipartiteness.

If a nonzero harmonic has an output at an outside vertex, take there the largest $C_f$ of these harmonics. Regularity makes the directed cells distinct. By [(24.5.53)](#equation-chains-of-transfers-on-simple-graphs-mixed-harmonics-and-choices-2) and the choice of the $C_f$'s that frequency dominates all other harmonics there and the possible single old density degree. The integral is zero. Hence any nonzero harmonic still contributing must have output fixed and input outside. At that input the edge itself is the only incident edge to a fixed endpoint. No other active harmonic can touch the input, and $n_f>D_{{\rm in},f}$ kills the term. Thus only zero harmonics remain. The stars integrate to 1. This proves [(24.5.56)](#equation-chains-of-transfers-on-simple-graphs-marginals-on-a-graph-with-cycles), and in particular each edge marginal has density ratio $1+o(1)$ to its own modified law after normalization. This argument does not require a small operator norm of the centered **modified** individual densities.

<a id="part-chains-of-transfers-on-simple-graphs-testing-on-survivors"></a>

#### (iv) Testing on survivors

For a surviving edge $e$, the visits in [Proposition 24.5.6(i)](#part-chains-of-transfers-on-simple-graphs-the-finite-rule) form two disjoint rooted trees with the endpoints of $e$ as roots. Moreover the sets of visited vertices for distinct survivors are disjoint. Indeed every arriving parent must be the unique highest edge at the vertex. Start all the searches at once, processing each reached vertex once, and consider a first attempted second arrival. At a root the only possible arriving edge is the root edge itself, excluded at its other endpoint. At a nonroot it must be the same directed edge from the same preceding vertex, which has already been processed by that operation. Neither is possible. Edges of the ambient graph other than the traversed ones may still join visited vertices.

Contract all tested rows on nonsurvivors into the analytic column. We claim that in the integral one can successively replace $F_e$ by $E_e$ on every remaining edge, exactly. Fix such a replacement. The difference inserts $\tilde V_e$ in place of the row times its density. The other previously inserted errors do not involve any of the visited variables of this search. Freeze variables outside this search, and use an analytic polynomial column first.

Expand the modulations on edges other than $e$. For a term contributing to the integral, on every traversed edge $f$ from a child $u$ to its predecessor $v$ the harmonic $Z_f^\ell$ must have $\ell\le0$. Prove this from the leaves upward. At $u$ each edge other than the parent that has output $u$ leads to a child already treated, so contributes frequency at least $-D_{u,g}$ there. For each edge $g$ with input $u$ the lower bound is $-(1+4L)D_{u,g}$ by [(24.5.53)](#equation-chains-of-transfers-on-simple-graphs-mixed-harmonics-and-choices-2), and undirected edges have the old bound. These edges all have earlier marks than $f$ at $u$. Their total negative allowance is less than $L_{u,f}$. If $\ell>0$, the contribution of $f$ at $u$ is at least $n_f-D_{u,f}>2D_{u,f}$, which forces zero integral in $u$. This proves the induction. The argument rules out Fourier terms without treating any discarded term as a positive measure.

At either root $v$ this same bound on the other edges gives total negative allowance less than $L_{v,e}$. Hence the shifted support condition on $\tilde V_e$ kills every term. This proves the replacement by uniform approximation and then by continuity in the full second norm, or any fixed finite $q>1$. Indeed all densities are strictly positive and continuous at each fixed input and the other inserted errors are bounded there. After all replacements the absolute integral on the unit ball is bounded by

$$
\prod_{e\in S\cap W^\to}
                       \|E_e\|_{L^{d_b q'}(\mathbb E_b)}
                      \le (1+o(1))\lambda^{d_b}
$$

 when $d_b>0$, by Hölder, [(24.5.54)](#equation-chains-of-transfers-on-simple-graphs-mixed-harmonics-and-choices-3), [(24.5.56)](#equation-chains-of-transfers-on-simple-graphs-marginals-on-a-graph-with-cycles), with $q'=1$ for the uniform unit ball. For $d_b=0$ the bound is one directly. This proves [(24.5.51)](#equation-chains-of-transfers-on-simple-graphs-the-finite-rule-2).

<a id="part-chains-of-transfers-on-simple-graphs-sending-a-power-along-a-path"></a>

#### (v) Sending a power along a path

Let $N$ be the least $C_f$ in the cell list when there are directed entries. In either choice of first variable $t$ on a tested edge, we can arrange a Laurent column $A_t$ with

<a id="equation-chains-of-transfers-on-simple-graphs-sending-a-power-along-a-path"></a>

$$
t^N A_t\in A^m,\qquad \|A_t\|_\infty\le C,\qquad
                       \|FA_t-1\|_\infty=o(1).
\tag{24.5.57}
$$

 As in [(25.3.47)](stopped-histories-and-physical-laws.md#equation-sharp-single-edge-error-on-trees-with-analytic-columns-off-the-marked-event), choose an angular tolerance $\alpha>0$ for the pre-shear row $F^0$ at accuracy $\tau\to0$. Impose $1/(\alpha\min_f D_f^0)\le\tau$ before choosing $T$. In the final variables take a piecewise constant field of frozen disk inverses in the other variable, with error $\le C\tau$ by continuity, and its Fejér mean of degree $N$ in $t$. For angular differences at most $\alpha/(2T)$, the variation of $F$ is at most $\tau$, and the remaining kernel mass is $O(T/(\alpha N))=O(\tau)$. This proves [(24.5.57)](#equation-chains-of-transfers-on-simple-graphs-sending-a-power-along-a-path).

On a regular assignment and for a tested edge with a loss already at an endpoint use the analytic column of [(25.3.14)](stopped-histories-and-physical-laws.md#equation-division-on-the-marked-graphs-without-the-a-column-for-a-loss-2). The norm is at most $C$ and the pairing is $1+o(1)$ in every fixed finite mean by [(24.5.56)](#equation-chains-of-transfers-on-simple-graphs-marginals-on-a-graph-with-cycles), [(25.3.11)](stopped-histories-and-physical-laws.md#equation-division-on-the-marked-graphs-without-the-additional-choices-in), [(25.3.13)](stopped-histories-and-physical-laws.md#equation-division-on-the-marked-graphs-without-the-a-column-for-a-loss), imposing the old errors arbitrarily small for each fixed $L$.

For a loss reachable only after one or more steps choose a shortest such path from an endpoint $x_0$, proceeding to $x_1,\ldots,x_r$ with edge $f_j$ of output $x_{j-1}$ and input $x_j$. At $x_r$ some edge $g$ is later than $f_r$. Use the column

<a id="equation-chains-of-transfers-on-simple-graphs-sending-a-power-along-a-path-2"></a>

$$
A_{x_0}\left(\prod_{j=1}^r\overline{Z_{f_j}}\right) H_g ,
      \qquad
      H_g=
      \begin{cases}
       (\bar\xi_{i_g} X_g)^{l_{i_g}}& x_r\text{ of type }z,\\
       (\bar\xi'_{j_g} Y_g)^{l'_{j_g}}& x_r\text{ of type }w .
      \end{cases}
\tag{24.5.58}
$$

 Here $X_g,Y_g$ are evaluated on edge $g$ as in [Proposition 25.3.2](stopped-histories-and-physical-laws.md#proposition-division-on-the-marked-graphs-without-the-endpoint-assumption). At $x_0$ we gain $C_{f_1}\ge N$, at an intermediate visit we gain $C_{f_{j+1}}>n_{f_j}$, and the final power in $H_g$ is at least $L_{x_r,g}>n_{f_r}$. These cancellations are valid even with repeated vertices, since the nonnegative net allowances for separate visits add. The column is analytic with norm at most $C$. The path uses at most $2h$ steps by the finite search rule. By [(24.5.55)](#equation-chains-of-transfers-on-simple-graphs-mixed-harmonics-and-choices-4)–[(24.5.57)](#equation-chains-of-transfers-on-simple-graphs-sending-a-power-along-a-path) and [(25.3.11)](stopped-histories-and-physical-laws.md#equation-division-on-the-marked-graphs-without-the-additional-choices-in), the second norm of the pairing error is at most $2r(1+o(1))/\sqrt L+o(1)$. The uniform bound then suffices for every fixed finite mean.

For each tested survivor use $Y_*$, whose pairing is exactly $\lambda$. Take the tensor product over the tested edges. Multiply by the prescribed scalar and glue the columns by the sum in [(25.3.15)](stopped-histories-and-physical-laws.md#equation-division-on-the-marked-graphs-without-the-getting-rid-of-dependence-on-the), putting the assignment columns zero on nonregular assignments. Indeed the full sum of absolute peak weights is at most $(1+\varepsilon)^{2h}$, and on a regular assignment its individual weight differs from one by $O_h(L^{1/p}\varepsilon)$ in $p$-th mean by [(24.5.56)](#equation-chains-of-transfers-on-simple-graphs-marginals-on-a-graph-with-cycles) and [(25.3.11)](stopped-histories-and-physical-laws.md#equation-division-on-the-marked-graphs-without-the-additional-choices-in). Require $\varepsilon=o(\lambda^h/L)$ at a finite exponent tending to infinity. Subtracting the absolute weight of this assignment bounds the cost of all other terms even after dividing by $\lambda^{d_b}$. This proves [(24.5.50)](#equation-chains-of-transfers-on-simple-graphs-the-finite-rule).

<a id="part-chains-of-transfers-on-simple-graphs-mixtures-and-actual-comparisons"></a>

#### (vi) Mixtures and actual comparisons

Take any grid weights $p_{ij}$ with all row and column sums $1/k$, and the single-pair density $\tilde\rho=\sum_{ij}p_{ij}\tilde\rho_{ij}$. The graph law is the normalized product of these densities. By expansion this amounts to drawing independent marks of law $p$ and reweighting by the product masses. On regular assignments these masses are $1+o(1)$ by [(24.5.56)](#equation-chains-of-transfers-on-simple-graphs-marginals-on-a-graph-with-cycles). The other assignments have original probability at most $h(h-1)/k$ by the union bound. Their masses are at most $L^h(1+o(1))$ by [(24.5.13)](#equation-shared-circle-variables-on-simple-graphs-marked-simple-graphs-2) on the **old** densities, with no distinctness assumption there. Thus the total mass tends to one, and the new mark probabilities differ from the independent probabilities by $o(1)$ in total variation.

At any fixed budget $K\ge2C^a$, for either the full uniform norm or the second norm on this whole graph law, we obtain

<a id="equation-chains-of-transfers-on-simple-graphs-mixtures-and-actual-comparisons"></a>

$$
\inf_G \mathbb E|1-F_S G|^2
                = \Pr_{\rm independent}(S\cap W^\to\ne\varnothing)+o(1).
\tag{24.5.59}
$$

 Put nonregular assignments aside, with any convention for the event on them. For the upper bound take $c_b=\mathbf1_{\{d_b=0\}}$ in [(24.5.50)](#equation-chains-of-transfers-on-simple-graphs-the-finite-rule), using the uniform bound on all other assignments. For the lower bound expand the square just on regular assignments with $d_b>0$. The integrated linear term is $O(\lambda K)$ by [(24.5.51)](#equation-chains-of-transfers-on-simple-graphs-the-finite-rule-2) at $q=2$ and Cauchy–Schwarz over assignments, and closure follows by continuity. This lower bound holds for every finite fixed $K$.

Assume additionally $s\le1$. For each fixed $k$, [Proposition 24.5.3(v)](#part-zero-sums-for-physical-order-masks-identification-with-both-physical-orders) applies to the present single-pair mixture. In detail:

- By conditional Jensen the row error of the mixture using the sum of the corresponding row densities has both conditional second norms $o(1)$, since each modulation is at most $L$ for this fixed grid and [(24.4.43)](#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2) holds. The mixture has both marginals Haar and the exact row annihilation. The high masks reading the old later cells at each cut $D_i<n\le L_{i+1}$ still do so in second mean by domination by $L$. Choose the lift budget slowly with its product with $\sqrt L\,(\lambda+o(\lambda))$ tending to zero.

- Therefore [(24.5.25)](#equation-zero-sums-for-physical-order-masks-identification-with-both-physical-orders) gives the early indicator by the wandering partial sum through $n-1$ for the new law, even though the old degree bound at that cut is lost. The new law is invariant under the rotations of order $T^2-1$ in [Proposition 24.5.3](#proposition-zero-sums-for-physical-order-masks) because all modulations were formed before the shear, and both new degrees are smaller than that order. The orthogonality and radial hitting argument there gives [(24.5.26)](#equation-zero-sums-for-physical-order-masks-identification-with-both-physical-orders-2) at all grid cuts, whose early probabilities are still $i/k,j/k$.

- Diagonalize with total probability of bin mismatch on the enlarged single-edge law tending to zero, summing over **all** cuts first. Thus even directions chosen by a changing table are recovered by the bins of the actual labels $U,V$ of [Proposition 25.1.3](stopped-histories-and-physical-laws.md#proposition-ordering-independent-samples-from-one-fiber). Equation [(24.5.56)](#equation-chains-of-transfers-on-simple-graphs-marginals-on-a-graph-with-cycles) and the negligible exceptional mass transfer that assertion to each edge. Graph probabilities in [(24.5.59)](#equation-chains-of-transfers-on-simple-graphs-mixtures-and-actual-comparisons) can equivalently be computed with these physical bins and directions. At any fixed $K$ the integrated linear error on a mismatched event is $o(1)$ by Cauchy–Schwarz. No error relative to $\lambda$ is asserted for this identification.

<a id="part-chains-of-transfers-on-simple-graphs-a-path-check"></a>

#### (vii) A path check

Test the end edge of a path of $h\ge2$ edges. Use uniform $p_{ij}=k^{-2}$, with direction $z\to w$ for even first marks and $w\to z$ otherwise. In the limit the comparisons are independent fair bits, as are the directions, independently of the comparisons. Indeed the first mark divided by $k$ and its parity converge jointly to an independent uniform and fair bit by the two Riemann sums. Different edges are independent and the two ends of an edge use independent label coordinates. Each comparison uses its own two coordinates. Ties disappear.

Thus the limiting probability $P_h$ in [(24.5.59)](#equation-chains-of-transfers-on-simple-graphs-mixtures-and-actual-comparisons) satisfies

$$
P_2=1/2,\qquad P_h=(1+P_{h-1})/4
                          \quad(h\ge3).
$$

 At the first vertex of degree two the tested edge must win. Given that, with probability $1/2$ the next edge points away and the search stops successfully. Otherwise one has to survive the shorter path. The limit as $h\to\infty$ is $1/3$, with the law limit taken first at each fixed length. As a separate finite check for $h=2,\ldots,9$, enumerate binary strings of length $2h-3$, with $h-1$ comparison bits followed by $h-2$ continuation bits. Fail at a zero comparison, stop successfully at the last positive comparison or at a zero continuation following a positive comparison. The success counts were $1,3,11,43,171,683,2731,10923$, agreeing with $2^{2h-3}P_h$.

A loss occurring only at the last comparison has positive probability $2^{-(2h-3)}$ for each such $h$. Hence these tests exhibit arbitrarily long chains. The event of [Proposition 24.3.1](#proposition-ordered-conditional-samples-on-alternating-trees) requiring every comparison has probability $2^{-(h-1)}$, and the local winning event has probability $1/2$. No claim is made that [(24.5.59)](#equation-chains-of-transfers-on-simple-graphs-mixtures-and-actual-comparisons) is the least possible error over all regular tests on a path. One possibility is to allow both directions on one cell. Simply multiplying modulations with small input and large output exponents in opposite directions creates a negative-negative frequency, invalidating the row support argument. The one-pair estimate and strictness remain open.

<a id="section-band-localization-and-directional-sums"></a>

## 24.6. Band localization and directional sums

On the numerical semigroup the right sides can be localized by frequency. The $H^p$ estimate here uses $1<p<\infty$ and the row hypotheses specified below. Its constants are allowed to depend on $p$.

<a id="subsection-band-localization-and-directional-sums-a-small-set-of-right-sides-carries-the-difficulty"></a>

### (i) A small set of right sides carries the difficulty

Consider the rows $f$ in [(28.9.1)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice)–[(28.9.3)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice-3) and write $H^p_{\Lambda_N}=\{a\in L^p({\mathbb T}):{\operatorname{supp}}\widehat a\subset\Lambda_N\}$. As before put $Z=t^N,\ W=t^{N+1}$ and $d=N^2-N-1$. For trigonometric polynomials set

$$
{\cal R}_N x(t)=x(Z,W),\qquad
    X_p=\{x\in L^p(\mathbb T^2): \widehat x(i,j)=0\text{ for }i\le0,\ j\le0\}.
$$

 Thus $X_p=zw M_p$, with the strict inequality in [§10.3(vi)](cofactors-and-the-analytic-correction.md#subsection-approach-regions-and-boundary-correction-two-slice-solutions-with-a-common-correction) shifted by one. Fix any sufficiently small absolute $\epsilon>0$.

<a id="theorem-a-small-set-of-right-sides-carries-the-difficulty"></a>

#### Theorem 24.6.1.

 For $1<p<\infty$, the equation $fb=a$ has a solution in $(H^p_{\Lambda_N})^m$ for every $a\in H^p_{\Lambda_N}$ with

<a id="equation-band-localization-and-directional-sums-a-small-set-of-right-sides"></a>

$$
\left\|b\right\|_p\le C(m,\delta,p)\left\|a\right\|_p
\tag{24.6.1}
$$

 uniformly in $N$. At $p=1$ there is a bounded linear construction $a\mapsto(b,x)$, uniform in $N$, with

<a id="equation-band-localization-and-directional-sums-a-small-set-of-right-sides-2"></a>

$$
\begin{aligned}
     &fb=a-t^d {\cal R}_N x,\qquad b\in(H^1_{\Lambda_N})^m,\\
     &x\in X_1,\qquad
       {\operatorname{supp}}\widehat x\subset\{(i,j): |i|,|j|\le 2\epsilon N\},\\
     &\left\|b\right\|_1+\left\|x\right\|_1\le C(m,\delta,\epsilon)\left\|a\right\|_1 .
 \end{aligned}
\tag{24.6.2}
$$

 Moreover $t^d {\cal R}_N x$ here is just a fixed smooth Fourier cutoff of $a$, specified below. All the other terms can be solved exactly.

For two entries, by [(28.9.12)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-what-the-disk-corona-theorem-controls-2), the uniform $p=1$ estimate on just the right sides $t^d{\cal R}_N x$ in [(24.6.2)](#equation-band-localization-and-directional-sums-a-small-set-of-right-sides-2) would give a uniform bounded inverse in $A_N$. The size of the box can be any fixed small proportion of $N$. Although it lies near a single missing exponent, the box allows both signs in each index.

<a id="subsection-band-localization-and-directional-sums-a-translated-square-of-frequencies"></a>

### (ii) A translated square of frequencies

We give the elementary estimates for these coordinates. All constants below may depend on fixed cutoff functions, $m,\delta,\epsilon$.

**Sampling.** If $x$ is a trigonometric polynomial supported in $|i|,|j|\le D$, $D\le c_0 N$ with $c_0$ sufficiently small, then

<a id="equation-band-localization-and-directional-sums-a-translated-square-of-frequencies"></a>

$$
\tfrac12\left\|x\right\|_p\le\left\|{\cal R}_N x\right\|_p\le 2\left\|x\right\|_p
                             \qquad(1\le p\le\infty).
\tag{24.6.3}
$$

 At fixed $Z$ the $N$ values of $W$ are equally spaced. Approximate $x(Z,\cdot)$ by the function equal to its left endpoint sample on each of the resulting arcs. The $L^p$ error is at most $2\pi/N$ times the $L^p$ norm of the angular derivative, by integration on each arc. The latter norm is at most $C D$ times the original norm by convolution with the differentiated smooth cutoff at scale $D$, whose kernel has $L^1$ norm $O(D)$ by the difference estimate of [§10.3(xii)](cofactors-and-the-analytic-correction.md#subsection-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target). Integrate in $Z$, or take a supremum. Distinct indices in the box give distinct frequencies, since the kernel of $(i,j)\mapsto Ni+(N+1)j$ is generated by $(N+1,-N)$.

**Membership in the semigroup.** For $|i|,|j|\le N/4$,

<a id="equation-band-localization-and-directional-sums-a-translated-square-of-frequencies-2"></a>

$$
d+iN+j(N+1)\in\Lambda_N
               \quad\Longleftrightarrow\quad i>0\ \text{or}\ j>0.
\tag{24.6.4}
$$

 Indeed $d=-N+(N-1)(N+1)=(N)(N)-(N+1)$. If $i>0$, the first representation leaves an exponent of $W$ at least $N-1+j$, and if $j>0$ the second leaves an exponent of $Z$ at least $N+i$. If both indices are nonpositive, [(28.9.8)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-one-finite-functional-for-two-entries) proves nonmembership. Thus a polynomial supported as in [(24.6.2)](#equation-band-localization-and-directional-sums-a-small-set-of-right-sides-2) and split into strictly positive $z$ frequencies and strictly positive $w$ frequencies can be solved piece by piece by [(28.9.16)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-an-estimate-for-shifted-right-sides). Each piece is divisible by a power of $W$ or $Z$ of order at least $\lfloor N/2\rfloor$ for large $N$, and division by that monomial preserves the circle norm.

<a id="subsection-band-localization-and-directional-sums-isolating-the-translated-square"></a>

### (iii) Isolating the translated square

Take $\epsilon$ so small that $20\epsilon<\min(c_0,1/4)$. Use the cutoff $\chi$ of [§10.3(xii)](cofactors-and-the-analytic-correction.md#subsection-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target). For an integer $k$ write $i(k),j(k)$ for the centered representatives of

$$
-(k-d)\pmod{N+1},\qquad k-d\pmod N
$$

 respectively, choosing either sign at a tie. Put

<a id="equation-band-localization-and-directional-sums-isolating-the-translated-square"></a>

$$
C_N(k)=\chi\left(\frac{i(k)}{\epsilon N}\right)
         \chi\left(\frac{j(k)}{\epsilon N}\right)
         \chi\left(\frac{k-d}{N^2/8}\right).
\tag{24.6.5}
$$

 Use the same letter for the Fourier multiplier. Also use $C_N^+$ with $2\epsilon$ in place of $\epsilon$ in the first two factors.

Each multiplier has bounded norm on all $L^p,\ 1\le p\le\infty$, uniformly in $N$. For the periodic factors use the absolutely summable Fourier series of a smooth function of period one, evaluated at the residue divided by its period. Two derivatives have a common bound for fixed $\epsilon$. Each exponential just rotates the input and multiplies by a constant of modulus one. The last factor uses the ordinary smooth cutoff estimate.

If the first two factors of $C_N^+$ are nonzero, then $k-d=i(k)N+j(k)(N+1)$ modulo $N(N+1)$. The small representative on the right has modulus below $N^2/8$ for large $N$, so the last factor retains it with weight one and kills all other representatives. Thus $C_N a=t^d {\cal R}_N x$ with exactly the support and norm properties in [(24.6.2)](#equation-band-localization-and-directional-sums-a-small-set-of-right-sides-2), by [(24.6.3)](#equation-band-localization-and-directional-sums-a-translated-square-of-frequencies)–[(24.6.4)](#equation-band-localization-and-directional-sums-a-translated-square-of-frequencies-2). This specifies $x$. For $1<p<\infty$, splitting $x$ by the strictly positive $z$ projection leaves a remainder with strictly positive $w$ frequencies. The one-variable Riesz bound, [(24.6.3)](#equation-band-localization-and-directional-sums-a-translated-square-of-frequencies) and [(28.9.16)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-an-estimate-for-shifted-right-sides) solve this part with [(24.6.1)](#equation-band-localization-and-directional-sums-a-small-set-of-right-sides).

At $p=1$, we will still need to deal with such a square produced by multiplying low coefficients of a solution by $f$. Its special product structure will allow [(10.3.15)](cofactors-and-the-analytic-correction.md#equation-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target) to be applied there.

<a id="subsection-band-localization-and-directional-sums-getting-past-the-origin-at-bounded-cost"></a>

### (iv) Getting past the origin at bounded cost

Assume $N$ large. Choose $\alpha<\epsilon/100$ and then $A_*>0$ as in the proof in [§28.9(vi)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-from-a-bidisk-theorem-to-the-disk-assertion), with $K=\lfloor\alpha N^2\rfloor$ and $R=\mathrm e^{-A_*/N^2}$. As there, lift $V_K f$ to an analytic polynomial row $P$. Lift $V_K a$ for the right side to an analytic polynomial $B$. The degrees are at most $2\alpha N$, and

$$
{\left\|P\right\|_{\infty}}\le 6,\quad \left\|B\right\|_p\le 6\left\|a\right\|_p,\quad
     \max_i |P_i(R^N z,R^{N+1}w)|\ge\delta/2
$$

 by [(24.6.3)](#equation-band-localization-and-directional-sums-a-translated-square-of-frequencies), [(28.9.6)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-recovering-a-polynomial-on-the-bidisk-2) and the same choice of constants as in [§28.9(v)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-from-a-disk-assertion-to-the-bidisk). The $V_K$ bound holds on every $L^p$ by its Fejér kernel formula.

By [§10.3(xv)](cofactors-and-the-analytic-correction.md#subsection-approach-regions-and-boundary-correction-what-the-bounded-correction-gives) there is a linear choice of $H\in H^p(\mathbb D^2)^m$ with norm at most $C_p\left\|a\right\|_p$, including $p=1$, such that

$$
P(R^N z,R^{N+1}w)H(z,w)=B(R^N z,R^{N+1}w).
$$

 Here $C_p$ includes dependence on the other fixed parameters. Let $D=\lceil K/N\rceil$, and truncate $H$ by $V_D$ in total degree, meaning convolution under simultaneous rotations. Set

$$
g(t)=({\cal R}_N V_D H)(t/R).
$$

 This is ${\cal R}_N B_0$ for an analytic polynomial column $B_0$ of degree at most $2D$, with $\left\|g\right\|_p+\left\|B_0\right\|_p\le C_p\left\|a\right\|_p$. Indeed restriction uses [(24.6.3)](#equation-band-localization-and-directional-sums-a-translated-square-of-frequencies), and enlargement by $1/R$ costs at most $R^{-2D(N+1)}$ by polynomial reversal and radial contraction. Apply [(24.6.3)](#equation-band-localization-and-directional-sums-a-translated-square-of-frequencies) once more in the reverse direction.

It follows by comparing coefficients through $K$ that $e=a-fg\in H^p_{\Lambda_N}$ has no terms there. The reason is that a monomial of total degree above $D$ restricts to order above $K$. This use of restriction only involves polynomials or formal coefficients, so it requires no trace theorem for $H^1$.

<a id="subsection-band-localization-and-directional-sums-solving-outside-the-square-and-inside-a-product"></a>

### (v) Solving outside the square and inside a product

Put $L=\lfloor\alpha N/16\rfloor$ and $e_0=(1-C_N)e$, using $1-C_N$ for the complementary Fourier multiplier. Write $k=iN+j(N+1)\in\Lambda_N$ canonically with $0\le j<N,\ i\ge0$. Multiply the coefficients of $e_0$ by a periodic smooth cutoff equal to one for distance of $j$ to $N\mathbb Z$ at most $L$, zero for distance at least $2L$. Call the output $e_Z$ and put $e_W=e_0-e_Z$. This is bounded on all $L^p$ as in [(24.6.5)](#equation-band-localization-and-directional-sums-isolating-the-translated-square).

Every term of $e_W$ has $j\ge L$. In $e_Z$, if $j<2L$, then $k>K$ forces $i\ge L$. If $j>N-2L$ and $i<L$, the pair $(i+1,j-(N-1))$ belongs to the square where $C_N=1$, so this coefficient is zero. Thus $e_Z/Z^L$ and $e_W/W^L$ are in $H^p_{\Lambda_N}$. Multiplying by the two columns of [(28.9.16)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-an-estimate-for-shifted-right-sides) solves $e_0$ with uniform bounds. For $1<p<\infty$, applying the argument after [(24.6.5)](#equation-band-localization-and-directional-sums-isolating-the-translated-square) to $C_N e$ completes [(24.6.1)](#equation-band-localization-and-directional-sums-a-small-set-of-right-sides).

**The extra step for $p=1$.** We need solve $-C_N(fg)$ since $C_N e=C_N a-C_N(fg)$. Put $C_N^+ f=t^d{\cal R}_N y$. By [(24.6.3)](#equation-band-localization-and-directional-sums-a-translated-square-of-frequencies)–[(24.6.5)](#equation-band-localization-and-directional-sums-isolating-the-translated-square), $y$ has entries in $X_\infty$ of uniformly bounded norm. We have exactly

$$
C_N(fg)=t^d{\cal R}_N
       \left[S_{\epsilon N}^{z} S_{\epsilon N}^{w}(y B_0)\right].
$$

 In fact each index in $g={\cal R}_N B_0$ shifts the two coordinates by at most $2D$. Subtracting it from any retained pair stays in the square where $C_N^+=1$. All these small pairs are unique by [(24.6.3)](#equation-band-localization-and-directional-sums-a-translated-square-of-frequencies).

Apply [(10.3.15)](cofactors-and-the-analytic-correction.md#equation-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target) to the entries of $y/(zw)$ and $B_0$, then multiply by $zw$. This splits $y B_0$ into parts strictly positive in $z$ or in $w$ with norms at most $C\left\|a\right\|_1$. The two smooth cutoffs preserve the signs. Use [(24.6.4)](#equation-band-localization-and-directional-sums-a-translated-square-of-frequencies-2) and [(28.9.16)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-an-estimate-for-shifted-right-sides) as before. This proves [(24.6.2)](#equation-band-localization-and-directional-sums-a-small-set-of-right-sides-2). For boundedly many small $N$, solve $a-C_N a$ by [(28.9.14)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-a-logarithmic-bound-for-all-finite). $\square$

<a id="subsection-band-localization-and-directional-sums-uniform-estimates-in-every-single-direction"></a>

### (vi) Uniform estimates in every single direction

The difficult part of [(24.6.2)](#equation-band-localization-and-directional-sums-a-small-set-of-right-sides-2) need not be split along the coordinate axes. We can solve it with a common bound whenever all the frequencies of $x$ lie in any one half-plane

<a id="equation-band-localization-and-directional-sums-uniform-estimates-in-every-single-direction"></a>

$$
p i+q j\ge0,\qquad p,q>0.
\tag{24.6.6}
$$

 Here we take $\epsilon$ sufficiently small in terms of $m,\delta$. The estimate is independent of $N,p,q$, and includes frequencies on the line. To specify the conclusion, there is a column $b$ in $(H^1_{\Lambda_N})^m$ with

<a id="equation-band-localization-and-directional-sums-uniform-estimates-in-every-single-direction-2"></a>

$$
fb=t^d{\cal R}_N x,\qquad
           \left\|b\right\|_1\le C(m,\delta,\epsilon)\left\|x\right\|_1 .
\tag{24.6.7}
$$

**A directional disk solution.** For a normalized bidisk row $B$ analytic past the closed bidisk with the corona lower bound, there is a bounded measurable column $D$ on $\mathbb T^2$ satisfying

<a id="equation-band-localization-and-directional-sums-uniform-estimates-in-every-single-direction-3"></a>

$$
BD=1,\quad {\left\|D\right\|_{\infty}}\le C,\quad
       {\operatorname{supp}}\widehat D\subset\{(0,0)\}\cup\{(i,j):pi+qj>0\}.
\tag{24.6.8}
$$

 For our finite test sets it suffices to take positive integers $p,q$. Indeed, if the ratio is irrational, the strict signs on a given finite set of nonzero indices persist for a nearby rational ratio.

Solve the disk problems for $B(s\zeta^p,t\zeta^q)$ with $s,t\in{\mathbb T}$. The choices $D_{s,t}(\zeta)$ can be made measurably with uniform bounds. A solution at one point of the parameter torus works in a neighborhood by dividing by its pairing with the new row, which stays within $1/2$ of one by uniform continuity. Use a finite cover and the first available neighborhood. Prescribe the same constant term $d_0$ with $B(0,0)d_0=1$, $|d_0|\le C$, by replacing each solution $D_*$ by $d_0+D_*(1-B(s\zeta^p,t\zeta^q)d_0)$. Using the resulting boundary functions set

$$
D(z,w)=\int_{\mathbb T} D_{z\bar\zeta^p,w\bar\zeta^q}(\zeta)\,dm(\zeta).
$$

 Fubini gives $BD=1$. The coefficient at $(i,j)$ uses the disk coefficient $pi+qj$, proving [(24.6.8)](#equation-band-localization-and-directional-sums-uniform-estimates-in-every-single-direction-3). $\square$

<a id="subsection-band-localization-and-directional-sums-a-correction-whose-norm-contracts"></a>

### (vii) A correction whose norm contracts

Choose a small fixed $\beta>0$ as in [§28.9(v)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-from-a-disk-assertion-to-the-bidisk), and set $K=\lfloor\beta N^2\rfloor$, $R=\exp(-A_*/N^2)$. Take $A_*$ large enough for [(28.9.6)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-recovering-a-polynomial-on-the-bidisk-2) and increase it later. Put $\sigma=\beta/100$, and take $0<\epsilon<\sigma/100$. In this proof the $\alpha$ used to obtain [(24.6.2)](#equation-band-localization-and-directional-sums-a-small-set-of-right-sides-2) can be chosen separately. Let $P$ lift $V_K f$ and $P_R(z,w)=P(R^Nz,R^{N+1}w)$. Then $P_R$ has norm at most 6 and lower bound $\delta/2$. We may take $\beta$ small enough for [(24.6.3)](#equation-band-localization-and-directional-sums-a-translated-square-of-frequencies) and uniqueness throughout all boxes of radius $4\beta N$.

For a finite Laurent polynomial $h$, use $h_R$ for the same dilation. For $x$ as in [(24.6.2)](#equation-band-localization-and-directional-sums-a-small-set-of-right-sides-2) and [(24.6.6)](#equation-band-localization-and-directional-sums-uniform-estimates-in-every-single-direction), set $y=D x_R$, where $D$ is from [(24.6.8)](#equation-band-localization-and-directional-sums-uniform-estimates-in-every-single-direction-3) for $P_R$ after normalization. Then $P_R y=x_R$, and $y$ has support in [(24.6.6)](#equation-band-localization-and-directional-sums-uniform-estimates-in-every-single-direction) with zero constant coefficient, hence lies in $X_1$. Indeed the component of $D$ on the line is constant and the constant coefficient of $x$ is zero. We have

$$
\left\|y\right\|_1\le C \mathrm e^{6A_*\epsilon}\left\|x\right\|_1 .
$$

 The dilation estimate follows by shifting the two indices to be nonnegative and using radial contraction. The reverse dilation on the same box has the same bound by reversing the indices.

Write $T_h=S_{hN}^z S_{hN}^w$ for the smooth cutoff in a square. Take $y'=T_\sigma y$ and $b_0=t^d{\cal R}_N(y'_{1/R})$. This belongs to $(H^1_{\Lambda_N})^m$ by [(24.6.4)](#equation-band-localization-and-directional-sums-a-translated-square-of-frequencies-2) and has norm at most $C_{\beta,A_*}\left\|x\right\|_1$ by [(24.6.3)](#equation-band-localization-and-directional-sums-a-translated-square-of-frequencies). If $e=t^d{\cal R}_N x-fb_0$, its part retained by [(24.6.5)](#equation-band-localization-and-directional-sums-isolating-the-translated-square) is

<a id="equation-band-localization-and-directional-sums-a-correction-whose-norm-contracts"></a>

$$
C_N e=t^d{\cal R}_N x',\qquad
       x'=\left[T_\epsilon\big(P_R(y-y')\big)\right]_{1/R}.
\tag{24.6.9}
$$

 Indeed $f-V_K f$ starts above $K$, whereas the offsets in $b_0$ are at most $5\sigma N^2$ in absolute value. Hence this tail cannot contribute in [(24.6.5)](#equation-band-localization-and-directional-sums-isolating-the-translated-square). In the remaining product the pairs are unique.

<a id="subsection-band-localization-and-directional-sums-why-the-exponential-factor-is-available"></a>

### (viii) Why the exponential factor is available

To contribute to the square in [(24.6.9)](#equation-band-localization-and-directional-sums-a-correction-whose-norm-contracts), an index of $P_R$ must have total degree at least $\sigma N/2$. In fact $y-y'$ vanishes where both absolute indices are at most $\sigma N$, and the final absolute indices are at most $2\epsilon N$. We may replace $P_R$ by

$$
P_R-(V_J P)_R,\qquad J=\lfloor\sigma N/8\rfloor ,
$$

 with total-degree truncation. The new row has norm at most $24\exp(-A_*\sigma/8)$, by vanishing through degree $J$ and common dilation by $R^N$ followed by a further contraction in $w$. The cutoffs have absolute norm bounds. We obtain

$$
\left\|x'\right\|_1\le C(m,\delta)
                  \exp\big(A_*(12\epsilon-\sigma/8)\big)\left\|x\right\|_1 .
$$

 For definiteness take $\epsilon<\sigma/200$. Choose $A_*$ so large that the last factor including the constant is at most $1/2$. Now $x'$ still satisfies [(24.6.6)](#equation-band-localization-and-directional-sums-uniform-estimates-in-every-single-direction), since $P_R$ has nonnegative indices. Its support is in the required box, with zero constant term by [(24.6.4)](#equation-band-localization-and-directional-sums-a-translated-square-of-frequencies-2).

All of $e$ is supported above $d-5\sigma N^2$, so $(1-C_N)e$ is solved with a uniform bound by the first paragraph of [§24.6(v)](#subsection-band-localization-and-directional-sums-solving-outside-the-square-and-inside-a-product), with $L$ any sufficiently small fixed proportion of $N$. This costs at most $C\left\|x\right\|_1$ including the bound on $b_0$. Iterate [(24.6.9)](#equation-band-localization-and-directional-sums-a-correction-whose-norm-contracts), summing the columns in $H^1_{\Lambda_N}$. For the finitely many smaller $N$ use [(28.9.14)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-a-logarithmic-bound-for-all-finite). This proves [(24.6.7)](#equation-band-localization-and-directional-sums-uniform-estimates-in-every-single-direction-2). $\square$

**A test that defeats the coordinate splitting.** If $K_J$ is the Fejér kernel of order $J$, let $x=K_J(z/w)-1$. It is in $X_1$, has norm at most 2 and satisfies [(24.6.6)](#equation-band-localization-and-directional-sums-uniform-estimates-in-every-single-direction) with $p=q=1$. Its projection to strictly positive $z$ frequencies has norm of order $\log J$. Indeed with $s=z/w$ it equals $s/(1-s)-s(1-s^J)/(J(1-s)^2)$. On $10/J\le|\arg s|\le1$ the first term dominates, and the upper bound follows by the same formula and the trivial $O(J)$ estimate. Thus [(24.6.7)](#equation-band-localization-and-directional-sums-uniform-estimates-in-every-single-direction-2) avoids a real loss in the coordinate procedure.

<a id="subsection-band-localization-and-directional-sums-curved-graphs-detect-a-loss"></a>

### (ix) Curved graphs detect a loss

One could hope to use [(24.6.7)](#equation-band-localization-and-directional-sums-uniform-estimates-in-every-single-direction-2) by decomposing every polynomial in $X_1$ into pieces satisfying [(24.6.6)](#equation-band-localization-and-directional-sums-uniform-estimates-in-every-single-direction), with different directions allowed in each piece and the sum of their norms controlled by $\left\|x\right\|_1$. This is impossible even with no degree restrictions on the pieces.

Fix $0<r<1$ and put $B(z)=z(z-r)/(1-rz)$. On $\mathbb T^2$ take the complex measure $\mu$ obtained by sending $z\,dm(z)$ to $(z,B(z))$. Then ${\left\|\mu\right\|}=1$ and

$$
\int z^i w^j\,d\mu=0 \quad (i,j\ge0)
$$

 by the disk mean formula. Product Fejér approximations to $\mu$ therefore belong to $X_1$, with norms at most one. Their weak-star limit is supported on the graph $\Gamma=\{(z,B(z)):z\in{\mathbb T}\}$.

<a id="claim-curved-graphs-detect-a-loss"></a>

#### Claim 24.6.2.

 Every finite measure $\nu$ supported in frequency in a closed half-plane [(24.6.6)](#equation-band-localization-and-directional-sums-uniform-estimates-in-every-single-direction), even with $p,q\ge0,\ p+q=1$, has $|\nu|(\Gamma)=0$. To see this, choose a nonnegative integrable function $k$ on the real line of integral one with Fourier support in $[-1,1]$, for example a normalized squared sinc function. Send $d\nu(z,w)k(t)\,dt$ by

$$
(z,w,t)\longmapsto (z\mathrm e^{-ipt},w\mathrm e^{-iqt},t)=(s,v,t)
$$

 to a measure $\lambda$. Then for $R>1$ and every bounded Borel function $h$ on the torus,

<a id="equation-band-localization-and-directional-sums-curved-graphs-detect-a-loss"></a>

$$
\int h(s,v)\mathrm e^{iRt}\,d\lambda=0 .
\tag{24.6.10}
$$

 For $h=s^a v^b$, with arbitrary integer exponents, a nonzero torus moment requires $pa+qb\le0$, so the time integral vanishes. Trigonometric density and uniqueness of measures prove [(24.6.10)](#equation-band-localization-and-directional-sums-curved-graphs-detect-a-loss).

For each $(s,v)$ the real equation $v\mathrm e^{iqt}=B(s\mathrm e^{ipt})$ has only isolated roots. Otherwise it is an identity by real analyticity, impossible for $p=0$ or $q=0$, and for $p,q>0$ it would make $B$ have constant angular speed on the circle.

<a id="subsection-band-localization-and-directional-sums-passing-to-weak-limits-of-directional-sums"></a>

### (x) Passing to weak limits of directional sums

The root set is covered by countably many Borel graphs $t=t_0(s,v)$ on Borel subsets of the torus. In fact, take the smallest root in each closed interval with rational endpoints when a root exists. The domain is closed by compactness, the minimum is Borel by the same argument, and isolation covers all roots.

In [(24.6.10)](#equation-band-localization-and-directional-sums-curved-graphs-detect-a-loss) insert $h(s,v)=g(s,v)\mathrm e^{-iRt_0(s,v)}$ on one such domain and zero elsewhere. Average from $R=2$ to $R=L$ and let $L\to\infty$. Bounded convergence gives the integral of $g$ on the graph equal to zero for every bounded Borel $g$. The restriction of $\lambda$ to that graph is therefore zero, also in variation. Taking the union and undoing the invertible change of variables proves the claim. $\square$

**Compactness argument.** Let ${\cal K}$ consist of the pairs $(p,\nu)$ with $0\le p\le1,\ q=1-p,\ {\left\|\nu\right\|}\le1$ satisfying the half-plane support condition. It is compact and metrizable for the ordinary and weak-star topologies. Indeed the vanishing required at any strictly forbidden index persists under passage to a limit. If the proposed bound were available, the approximations to $\mu$ would be barycenters of positive measures of uniformly bounded mass on ${\cal K}$, by putting the norm of each summand at its normalized pair. Take a weak-star limit of these positive measures. It represents $\mu$ by integration of the $\nu$'s against continuous tests, hence against bounded Borel tests by bounded convergence and the monotone class theorem. Each $\nu$ vanishes on $\Gamma$ in variation. This contradicts $\int_\Gamma\bar z\,d\mu=1$. $\square$

**Scope.** The example only obstructs a particular decomposition. For instance, with a row extending across the closed bidisk, the measure $\mu$ itself admits division by that row with bounded cost within the annihilating measures. Solve on the disk $z\mapsto(z,B(z))$, and multiply $z\,dm(z)$ by the resulting bounded analytic column before taking its image. The absence of a single straight direction causes no difficulty for that disk.

---

[Previous · Trees, cuts and variation](trees-cuts-and-variation.md) | [Next · Stopped histories and physical laws](stopped-histories-and-physical-laws.md)
