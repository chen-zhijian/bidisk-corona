# Chapter 20. Stochastic tests and representing laws

[The bidisk corona problem](../README.md) · Volume IV. Analytic disks, interpolation and selection

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/analytic-selection.html#chapter-stochastic-tests-and-representing-laws) · [PDF](../books/analytic-selection.pdf#page=281) · [LaTeX](../books/analytic-selection.tex) · [Bibliography](../references.md)

An equality of analytic moments can be transported through a sequence of transitions. At each step the change in the chosen inverse must obey an additional variance or variation bound. We give estimates for several transition laws and a construction using Brownian motion. Two examples at the end identify losses in replacing general laws by disk tests.

- [§20.1 Mixed moments and holomorphic derivatives](#section-mixed-moments-and-holomorphic-derivatives)
- [§20.2 Logarithmic moment bounds](#section-logarithmic-moment-bounds)
- [§20.3 Transport through representing measures](#section-transport-through-representing-measures)
- [§20.4 Analytic moments along successive transitions](#section-analytic-moments-along-successive-transitions)
- [§20.5 Tilted transitions and cusp laws](#section-tilted-transitions-and-cusp-laws)
- [§20.6 Synchronized Brownian selection](#section-synchronized-brownian-selection)
- [§20.7 Flat jets, cutoffs and fractional means](#section-flat-jets-cutoffs-and-fractional-means)

<a id="section-mixed-moments-and-holomorphic-derivatives"></a>

## 20.1. Mixed moments and holomorphic derivatives

For two finite lists of functions the mixed moment matrix satisfies a bound of order $(nm)^{1/6}$. The geometric mean of the list lengths therefore enters to the power $1/3$. Jensen probabilities admit a bound independent of both lengths.

Let $\mu$ be a probability on ${\mathbb T^2}$ representing the origin for the bidisk algebra. Thus every nonconstant analytic monomial has integral zero. Consider two lists of positive integers with $p_{i+1}\ge16p_i$ and $q_{j+1}\ge16q_j$, of lengths $n,m$ respectively. Define matrices

$$
C_{ij}=\int_{{\mathbb T^2}}\bar z^{p_i}w^{q_j}{\,d}\mu,\qquad
                                M_{ij}=|C_{ij}|.
$$

 The two marginals are Haar, so $C$ is an $\ell^2$ contraction by orthogonality. We ask how large the norm can become on taking entrywise absolute values.

<a id="theorem-mixed-moments-and-holomorphic-derivatives"></a>

#### Theorem 20.1.1.

 With an absolute constant,

<a id="equation-mixed-moments-and-holomorphic-derivatives"></a>

$$
\boxed{\quad
                    \left\|M\right\|_{2\to2}\le C_0(nm)^{1/6} .\quad}
\tag{20.1.1}
$$

 For $n=m$ this gives $C_0 n^{1/3}$, improving the elementary $n^{1/2}$ bound. For Jensen probabilities we prove an absolute bound in [§20.1(xi)](#subsection-mixed-moments-and-holomorphic-derivatives-absolute-values-for-jensen-probabilities).

**The derivative question.** A uniform bound in [(20.1.1)](#equation-mixed-moments-and-holomorphic-derivatives) is equivalent to a particular integral estimate for functions with a holomorphic derivative bound, even if control of the antiholomorphic first derivatives is imposed as well. [Theorem 20.1.2](#theorem-a-derivative-estimate-with-holomorphic-data) specifies the estimate and its restriction to mixed polynomials.

A bound of this type comes from corona rows. The equivalence does not identify an arbitrary function satisfying such an estimate with corona data. We do not establish a dimension-free bound for general representing probabilities or the full bidisk corona theorem.

<a id="subsection-mixed-moments-and-holomorphic-derivatives-giving-the-two-coordinates-separate-lists"></a>

### (i) Giving the two coordinates separate lists

Use two lists of circles $X_1,\ldots,X_n$ and $Y_1,\ldots,Y_m$. Call a list frequency positive if its last nonzero entry is positive. In this finite model impose that the expectation of a monomial vanishes when both list frequencies are positive or zero, with at least one positive. In particular each list has product Haar law, by also conjugating the identities.

From the measure $\mu$ in [§20.1](#section-mixed-moments-and-holomorphic-derivatives) form the following nonnegative density on the two lists relative to product Haar probability:

$$
\int_{{\mathbb T^2}}
               \prod_i(1+{\operatorname{Re}}(\bar X_i z^{p_i}))
               \prod_j(1+{\operatorname{Re}}(\bar Y_j w^{q_j})){\,d}\mu(z,w).
$$

 It integrates to one. In testing the vanishing rule, only exponents $-1,0,1$ at each position need be considered. For these, the sign of the weighted sum of exponents in each list is determined by the last nonzero entry by geometric growth. Thus the property of $\mu$ proves the rule, and

<a id="equation-mixed-moments-and-holomorphic-derivatives-giving-the-two-coordinates-separate-lists"></a>

$$
{\mathbb E}\,\bar X_i Y_j=C_{ij}/4 .
\tag{20.1.2}
$$

**Conversely.** For a probability on the lists with the rule above, first convolve its density or measure by product Fejér kernels. The rule is preserved and the mixed moments converge to the original ones. For each polynomial density substitute $X_i=z^{L^i},Y_j=w^{L^j}$ for an integer $L\ge16$ large relative to all degrees. Every nonzero list frequency retains the sign of its last nonzero entry. Thus the new density on ${\mathbb T^2}$ represents the origin, and the desired moments agree exactly for the polynomial density by taking $L$ large enough also for the products with $\bar X_i Y_j$. Consequently the two uniform bound questions are equivalent up to an absolute factor.

<a id="subsection-mixed-moments-and-holomorphic-derivatives-the-zero-conditional-product"></a>

### (ii) The zero conditional product

Let $\mathcal F_{ij}$ denote the information through $i$ in the first list and $j$ in the second. The vanishing rule implies

<a id="equation-mixed-moments-and-holomorphic-derivatives-the-zero-conditional-product"></a>

$$
{\mathbb E}[X_iY_j\mid\mathcal F_{i-1,j-1}]=0 .
\tag{20.1.3}
$$

 Indeed multiplying by any trigonometric polynomial in the past leaves the last nonzero entry in each list positive. Density gives the conditional identity.

Fix a cell $i,j$, abbreviate conditional expectation given $\mathcal F_{i-1,j-1}$ by $E$, and set

$$
\begin{aligned}
    a&=EX_i,&  A&={\mathbb E}[X_i\mid\mathcal F_{i-1,j}],&
           s&=E|A|,& d&=s-|a|,\\
    b&=EY_j,&  B&={\mathbb E}[Y_j\mid\mathcal F_{i,j-1}],&
           t&=E|B|,& e&=t-|b|.
 \end{aligned}
$$

 Thus $EA=a,\ EB=b$. For fixed $i$ the successive $a,A$ are adjacent terms of a bounded complex martingale in $j$, beginning at zero. Similarly $b,B$ are steps in $i$ for fixed $j$. Hence

<a id="equation-mixed-moments-and-holomorphic-derivatives-the-zero-conditional-product-2"></a>

$$
\sum_j{\mathbb E} d\le1,\qquad \sum_i{\mathbb E} e\le1,
\tag{20.1.4}
$$

 where the variables are understood at the current cell.

Define the raw conditional correlation $r=E[X_i\bar Y_j]$. The two key estimates use both the direction and the modulus of a complex conditional mean. We will use

<a id="equation-mixed-moments-and-holomorphic-derivatives-the-zero-conditional-product-3"></a>

$$
|r|^2\le8s d,\qquad |r|^2\le8t e,\qquad
                 |ab|\le E|A-a|,\quad |ab|\le E|B-b|.
\tag{20.1.5}
$$

 For the last two inequalities write $E[(A-a)Y_j]=-ab$ and $E[(B-b)X_i]=-ab$ by [(20.1.3)](#equation-mixed-moments-and-holomorphic-derivatives-the-zero-conditional-product). The first two need the cancellation of a conjugate term, as proved next.

<a id="subsection-mixed-moments-and-holomorphic-derivatives-two-convex-functions-of-a-conditional-mean"></a>

### (iii) Two convex functions of a conditional mean

Choose an argument $\theta$ of $a$, using zero if it vanishes. By [(20.1.3)](#equation-mixed-moments-and-holomorphic-derivatives-the-zero-conditional-product), $E[\bar A\bar Y_j]=0$, so

$$
|r|=\left|E[(A-e^{2i\theta}\bar A)\bar Y_j]\right|
                              \le 2 E|{\operatorname{Im}}(e^{-i\theta} A)|.
$$

 Now $|{\operatorname{Im}} u|^2\le2|u|(|u|-{\operatorname{Re}} u)$. Cauchy–Schwarz gives the first estimate of [(20.1.5)](#equation-mixed-moments-and-holomorphic-derivatives-the-zero-conditional-product-3), and exchanging the lists gives the second.

For $\lambda>0$ use

$$
f_\lambda(u)=(\lambda^2+|u|^2)^{1/2},
          \qquad D_\lambda=E f_\lambda(A)-f_\lambda(a).
$$

 Telescoping gives $\sum_j{\mathbb E} D_\lambda\le1$ in every row. For $s\le2\lambda$ we claim

<a id="equation-mixed-moments-and-holomorphic-derivatives-two-convex-functions-of-a-conditional"></a>

$$
|ab|^2\le C\lambda D_\lambda.
\tag{20.1.6}
$$

 For $|a|\le2\lambda$, the difference $f_\lambda(a+u)-f_\lambda(a)-df_\lambda(a)[u]$ is at least $c |u|^2/(\lambda+|u|)$. Indeed the least eigenvalue of the real Hessian at $v$ is $\lambda^2/(\lambda^2+|v|^2)^{3/2}$. Integrate the second derivative on the initial part $0\le x\le\min(1/2,\lambda/(2|u|))$ of the segment $a+xu$, where it is at least $c |u|^2/\lambda$ in the direction $u$. The zero case is immediate.

Take $u=A-a$. The linear term averages to zero. Since $E|u|\le2s\le4\lambda$, Cauchy–Schwarz gives $(E|u|)^2\le C\lambda D_\lambda$. Now [(20.1.5)](#equation-mixed-moments-and-holomorphic-derivatives-the-zero-conditional-product-3) gives [(20.1.6)](#equation-mixed-moments-and-holomorphic-derivatives-two-convex-functions-of-a-conditional). The same argument with $B,b,t$ gives the corresponding column estimate.

<a id="subsection-mixed-moments-and-holomorphic-derivatives-small-means-and-large-changes"></a>

### (iv) Small means and large changes

We estimate the operator norm of the nonnegative matrix with entries ${\mathbb E}|r|$, which dominates $|{\mathbb E}\bar X_i Y_j|$ entrywise. In each cell split the expectation by events known to the joint past. Entrywise domination suffices throughout since these are nonnegative matrices. We use the elementary bound by the square root of the product of the maximum row sum and maximum column sum, by Cauchy–Schwarz.

Both the row and the column square sums of ${\mathbb E}|r|$ are at most 8 by [(20.1.4)](#equation-mixed-moments-and-holomorphic-derivatives-the-zero-conditional-product-2)–[(20.1.5)](#equation-mixed-moments-and-holomorphic-derivatives-the-zero-conditional-product-3). Also the matrix $({\mathbb E}\bar X_i Y_j)$ is a contraction, so its entrywise absolute value has norm at most $\sqrt{\min(n,m)}$ by the Hilbert–Schmidt norm. This proves the desired bound for this latter matrix if $n\ge m^2$ or $m\ge n^2$. Assume henceforth $n\le m^2,\ m\le n^2$.

**Large changes.** On $|a|<s/2$, $|r|\le s\le2d$, so the corresponding matrix of absolute expectations has row sums at most 2. Its column sums are at most $\sqrt{8n}$. The resulting norm is at most $C n^{1/4}\le C(nm)^{1/6}$. Similarly handle $|b|<t/2$.

**Small means.** Choose thresholds

$$
s_0=(m/n^2)^{1/3},\qquad t_0=(n/m^2)^{1/3}.
$$

 On $s<s_0$ the squared Hilbert–Schmidt norm is at most $8ns_0$ by [(20.1.4)](#equation-mixed-moments-and-holomorphic-derivatives-the-zero-conditional-product-2)–[(20.1.5)](#equation-mixed-moments-and-holomorphic-derivatives-the-zero-conditional-product-3) and Jensen. On $t<t_0$ it is at most $8mt_0$. Both norm bounds are $C(nm)^{1/6}$. Discarding overlaps between events only reduces these estimates.

<a id="subsection-mixed-moments-and-holomorphic-derivatives-when-both-means-are-large"></a>

### (v) When both means are large

In the remaining part we have $|a|\ge s/2,\ |b|\ge t/2$. Use the events $E_{\lambda,\eta}$ where also

$$
\lambda\le s<2\lambda,\qquad
                      \eta\le t<2\eta ,
$$

 for $\lambda=2^k s_0,\eta=2^l t_0,\ k,l\ge0$. Include endpoints by the indicated half-open intervals. On such an event [(20.1.6)](#equation-mixed-moments-and-holomorphic-derivatives-two-convex-functions-of-a-conditional) implies

$$
D_\lambda\ge c\lambda\eta^2 .
$$

 Thus, writing $\mathbf1_E$ for the indicator of this part at the current cell, we have in each row

$$
\sum_j {\mathbb E}\mathbf1_E\le C/(\lambda\eta^2),
                  \qquad \sum_j{\mathbb E}(\mathbf1_E|r|^2)\le16\lambda
$$

 by telescoping and [(20.1.4)](#equation-mixed-moments-and-holomorphic-derivatives-the-zero-conditional-product-2)–[(20.1.5)](#equation-mixed-moments-and-holomorphic-derivatives-the-zero-conditional-product-3). Hence by Cauchy–Schwarz $\sum_j{\mathbb E}(\mathbf1_E|r|)\le C/\eta$. Interchanging the lists gives the column bound $C/\lambda$. The norm of the matrix on this part is therefore at most $C/\sqrt{\lambda\eta}$.

The geometric sum of these norm bounds is at most

$$
\frac C{\sqrt{s_0 t_0}}=C(nm)^{1/6}.
$$

 This proves the estimate on the two lists. Apply [(20.1.2)](#equation-mixed-moments-and-holomorphic-derivatives-giving-the-two-coordinates-separate-lists) to obtain [Theorem 20.1.1](#theorem-mixed-moments-and-holomorphic-derivatives). $\square$

**Which part of the model is used?** The proof needs [(20.1.3)](#equation-mixed-moments-and-holomorphic-derivatives-the-zero-conditional-product) and the unit moduli of the variables. The preliminary contraction bound uses orthonormality within each list. Alternatively for the very unequal sizes one could use [(20.1.4)](#equation-mixed-moments-and-holomorphic-derivatives-the-zero-conditional-product-2)–[(20.1.5)](#equation-mixed-moments-and-holomorphic-derivatives-the-zero-conditional-product-3) directly with a constant factor. The uniform estimate on the two-list model has yet to be proved or disproved here.

<a id="subsection-mixed-moments-and-holomorphic-derivatives-a-derivative-estimate-with-holomorphic-data"></a>

### (vi) A derivative estimate with holomorphic data

For smooth $u$ write $\mathcal L_u(v)=\sum_{k,l}u_{z_k\bar z_l}v_k\bar v_l$ where $(z_1,z_2)=(z,w)$. For a holomorphic Hilbert space valued map $G$ the Levi form of $\left\|G\right\|^2$ is $\left\|dG(v)\right\|^2$.

In this section take

<a id="equation-mixed-moments-and-holomorphic-derivatives-a-derivative-estimate-with-holomorphic-data"></a>

$$
V=\sum_{i,j} c_{ij}\bar z^{p_i}w^{q_j}
\tag{20.1.7}
$$

 with the lists in [§20.1](#section-mixed-moments-and-holomorphic-derivatives). Consider either of the bounds

<a id="equation-mixed-moments-and-holomorphic-derivatives-a-derivative-estimate-with-holomorphic-data-2"></a>

$$
\begin{aligned}
     |\mathcal L_V(v)|&\le\left\|dG(v)\right\|^2,\\
     |{\bar\partial} V(\bar v)|^2+|\mathcal L_V(v)|&\le\left\|dG(v)\right\|^2
 \end{aligned}
\tag{20.1.8}
$$

 for every tangent vector at every interior point. For the first allow $\left\|G\right\|_{H^2}\le1$, and for the second require ${\left\|G\right\|_{\infty}}\le1$. Allow arbitrary Hilbert spaces. For each condition ask for an absolute estimate

<a id="equation-mixed-moments-and-holomorphic-derivatives-a-derivative-estimate-with-holomorphic-data-3"></a>

$$
\left|\int_{{\mathbb T^2}} V{\,d}\mu\right|\le C
\tag{20.1.9}
$$

 for all representing probabilities in [§20.1](#section-mixed-moments-and-holomorphic-derivatives).

<a id="theorem-a-derivative-estimate-with-holomorphic-data"></a>

#### Theorem 20.1.2.

 The following three assertions are equivalent.

1. The norms of $M$ in [Theorem 20.1.1](#theorem-mixed-moments-and-holomorphic-derivatives) are uniformly bounded over all sizes.

2. Estimate [(20.1.9)](#equation-mixed-moments-and-holomorphic-derivatives-a-derivative-estimate-with-holomorphic-data-3) holds under the first bound of [(20.1.8)](#equation-mixed-moments-and-holomorphic-derivatives-a-derivative-estimate-with-holomorphic-data-2).

3. Estimate [(20.1.9)](#equation-mixed-moments-and-holomorphic-derivatives-a-derivative-estimate-with-holomorphic-data-3) holds under the second bound of [(20.1.8)](#equation-mixed-moments-and-holomorphic-derivatives-a-derivative-estimate-with-holomorphic-data-2).

For the third assertion it suffices to assume [(20.1.9)](#equation-mixed-moments-and-holomorphic-derivatives-a-derivative-estimate-with-holomorphic-data-3) for polynomial maps $G$ with each component a constant multiple of a power of one coordinate. The three optimal bounds are comparable up to absolute factors. [Theorem 20.1.1](#theorem-mixed-moments-and-holomorphic-derivatives) gives [(20.1.9)](#equation-mixed-moments-and-holomorphic-derivatives-a-derivative-estimate-with-holomorphic-data-3) with a factor $C(nm)^{1/6}$ under either hypothesis.

<a id="subsection-mixed-moments-and-holomorphic-derivatives-a-product-majorant-for-all-coefficients"></a>

### (vii) A product majorant for all coefficients

Assume the first estimate in [(20.1.8)](#equation-mixed-moments-and-holomorphic-derivatives-a-derivative-estimate-with-holomorphic-data-2) with $G=\sum_{k,l\ge0}g_{kl}z^k w^l$, and define

$$
A_i^2=\sum_{k,l}(k/p_i)^2 e^{-2k/p_i}\left\|g_{kl}\right\|^2,\qquad
   B_j^2=\sum_{k,l}(l/q_j)^2 e^{-2l/q_j}\left\|g_{kl}\right\|^2 .
$$

 Then

<a id="equation-mixed-moments-and-holomorphic-derivatives-a-product-majorant-for-all-coefficients"></a>

$$
\sum_i A_i^2+\sum_j B_j^2\le C\left\|G\right\|_{H^2}^2 .
\tag{20.1.10}
$$

 Indeed the sum of $u^2e^{-2u}$ over any geometrically separated list of positive $u$'s is bounded. Split at 1 and sum a geometric series and an exponential tail.

At radii $r=e^{-1/p_i},s=e^{-1/q_j}$ the absolute mixed derivative $|V_{w\bar z}|$ has mean at least

$$
|c_{ij}| p_i q_j r^{p_i-1}s^{q_j-1}
                              \ge e^{-2}|c_{ij}|p_i q_j
$$

 by taking one Fourier coefficient. Use the tangent vector $(a/p_i,b/q_j)$ with arbitrary $a,b>0$. Integrating the first bound of [(20.1.8)](#equation-mixed-moments-and-holomorphic-derivatives-a-derivative-estimate-with-holomorphic-data-2) and applying Parseval to $G_z,G_w$ gives

$$
e^{-2}|c_{ij}|a b\le 2 e^2(a^2 A_i^2+b^2 B_j^2).
$$

 Here each differentiated variable contributes at most $e$ from replacing the power with exponent one less. The term $V_{w\bar z}$ is the only Levi entry of $V$. Varying $a/b$ gives

<a id="equation-mixed-moments-and-holomorphic-derivatives-a-product-majorant-for-all-coefficients-2"></a>

$$
|c_{ij}|\le C A_i B_j .
\tag{20.1.11}
$$

 The zero cases follow by limits. Now the absolute value in [(20.1.9)](#equation-mixed-moments-and-holomorphic-derivatives-a-derivative-estimate-with-holomorphic-data-3) is at most $C\sum A_i M_{ij}B_j$. This proves the first implication by [(20.1.10)](#equation-mixed-moments-and-holomorphic-derivatives-a-product-majorant-for-all-coefficients), as well as the stated estimate from [Theorem 20.1.1](#theorem-mixed-moments-and-holomorphic-derivatives). The second implication is immediate by restriction.

<a id="subsection-mixed-moments-and-holomorphic-derivatives-encoding-a-matrix-in-a-mixed-polynomial"></a>

### (viii) Encoding a matrix in a mixed polynomial

Given $M$, choose nonnegative unit vectors $a,b$ with $\sum a_i M_{ij} b_j=\left\|M\right\|_{2\to2}$. This is possible by entrywise nonnegativity. Choose unimodular $\omega_{ij}$ so $\omega_{ij} C_{ij}=M_{ij}$. Set

$$
W=\sum_{i,j} a_i b_j\omega_{ij}
                                     \bar z^{p_i}w^{q_j}.
$$

 Its integral against the original $\mu$ is $\left\|M\right\|_{2\to2}$.

To address also the first-derivative condition, we will use $d\ge m$ copies on disjoint intervals of exponents, where $m$ counts the $w$-indices. First approximate $\mu$ by a representing probability with nonnegative polynomial density $P$ by product Fejér convolution. Take it close enough that $\int W P{\,d}{m_2}$ differs from $\left\|M\right\|_{2\to2}$ by at most any prescribed $\epsilon>0$.

Choose $L$ an integer so large that the lists $L^r p_i,\ L^r q_j$, $1\le r\le d$, separately retain the gaps of [§20.1](#section-mixed-moments-and-holomorphic-derivatives). Also require $L>4(1+D)$, where $D$ bounds the absolute frequencies in each coordinate of $P,W,WP$. Define

<a id="equation-mixed-moments-and-holomorphic-derivatives-encoding-a-matrix-in-a-mixed"></a>

$$
\widetilde V=\frac1d\sum_{r=1}^d W(z^{L^r},w^{L^r}),
       \qquad d\nu=\prod_{r=1}^d P(z^{L^r},w^{L^r}){\,d}{m_2} .
\tag{20.1.12}
$$

 All nonconstant frequencies of $P$ have strictly opposite signs. In the product the last nonconstant factor determines both signs. Hence $\nu$ represents the origin. The same separation for products using $WP$ in one position shows

$$
\int \widetilde V{\,d}\nu=\int W P{\,d}{m_2}.
$$

 Indeed only the terms constant separately in each position can give frequency zero.

<a id="subsection-mixed-moments-and-holomorphic-derivatives-two-pointwise-derivative-sums"></a>

### (ix) Two pointwise derivative sums

Index the new lists in increasing order by $P_k,Q_l$. Write $u_k=a_i/\sqrt d$ at $P_k=L^r p_i$ and $v_l=b_j/\sqrt d$ at $Q_l=L^r q_j$. Then $u,v$ each have square sum 1. The coefficient matrix $D$ of $\widetilde V$ in these lists satisfies

<a id="equation-mixed-moments-and-holomorphic-derivatives-two-pointwise-derivative-sums"></a>

$$
|D_{kl}|\le u_k v_l,\qquad
           \sum_l |D_{kl}|=u_k\sum_{j=1}^m b_j/\sqrt d\le u_k .
\tag{20.1.13}
$$

 In the second bound only one copy is present in a given row. This is the reason for the repetition.

Smooth the weights by

$$
U_k^2=\sum_h 2^{-|k-h|}u_h^2
$$

 and likewise take $V_l^2$ from $v$. We have $U_k\ge u_k$, $\sum U_k^2\le3$, and ratios of consecutive $U_k$'s lie between $1/\sqrt2$ and $\sqrt2$. The analogous facts hold for the other list. Consequently

<a id="equation-mixed-moments-and-holomorphic-derivatives-two-pointwise-derivative-sums-2"></a>

$$
\left(\sum_k u_k P_k t^{P_k-1}\right)^2
               \le C \sum_k U_k^2 P_k^2 t^{2P_k-2}
                                          \qquad(0\le t\le1).
\tag{20.1.14}
$$

 To verify this for $0<t<1$, replace $u_k$ by $U_k$ on the left and split at $P_k\log(1/t)=1$. In the lower part, after factoring out $t^{-1}$, the exponentials are between $e^{-1}$ and 1 and the $U_k P_k$ grow geometrically. The upper part decreases geometrically, since for a ratio $\rho\ge16$ in the powers the term ratio is at most $\sqrt2\rho e^{1-\rho}$. Take limits for the endpoints. The same proof applies to the second coordinate.

<a id="subsection-mixed-moments-and-holomorphic-derivatives-the-map-uses-only-powers-of-one-coordinate"></a>

### (x) The map uses only powers of one coordinate

Define the polynomial vector

$$
G(z,w)=\frac1{\sqrt6}
                 \big((U_k z^{P_k})_k,\,(V_l w^{Q_l})_l\big).
$$

 It has norm at most 1 throughout the bidisk. Write $A(z)^2=\sum U_k^2 P_k^2 |z|^{2P_k-2}$, and define $B(w)^2$ analogously. For $h\in\mathbb C^2$,

$$
6\left\|dG(h)\right\|^2=A(z)^2|h_1|^2+B(w)^2|h_2|^2.
$$

 The product bound of [(20.1.13)](#equation-mixed-moments-and-holomorphic-derivatives-two-pointwise-derivative-sums) and [(20.1.14)](#equation-mixed-moments-and-holomorphic-derivatives-two-pointwise-derivative-sums-2) give

$$
|\mathcal L_{\widetilde V}(h)|
                 \le C A(z)B(w)|h_1 h_2|\le C'\left\|dG(h)\right\|^2 .
$$

 By the row-sum bound of [(20.1.13)](#equation-mixed-moments-and-holomorphic-derivatives-two-pointwise-derivative-sums) and [(20.1.14)](#equation-mixed-moments-and-holomorphic-derivatives-two-pointwise-derivative-sums-2),

$$
|{\bar\partial}\widetilde V(\bar h)|
                    \le C A(z)|h_1|\le C'{\left\|dG(h)\right\|} .
$$

 Thus an absolute positive multiple of $\widetilde V$ satisfies the stronger bound in [(20.1.8)](#equation-mixed-moments-and-holomorphic-derivatives-a-derivative-estimate-with-holomorphic-data-2). Apply assertion 3 to $\nu$ in [(20.1.12)](#equation-mixed-moments-and-holomorphic-derivatives-encoding-a-matrix-in-a-mixed), then let $\epsilon\downarrow0$. This bounds $\left\|M\right\|_{2\to2}$ by an absolute multiple of the constant in assertion 3 and proves [Theorem 20.1.2](#theorem-a-derivative-estimate-with-holomorphic-data). $\square$

**If only the mixed derivative is imposed.** There is no need to enlarge the lists in that case. Use $W$ itself, take $d=1$ in the weight construction without changing the original powers, and use just the first bound of [(20.1.13)](#equation-mixed-moments-and-holomorphic-derivatives-two-pointwise-derivative-sums). One obtains

<a id="equation-mixed-moments-and-holomorphic-derivatives-the-map-uses-only-powers-of"></a>

$$
|\mathcal L_W(h)|\le C\left\|dG(h)\right\|^2
\tag{20.1.15}
$$

 for a polynomial map of norm at most one, without approximating the original representing measure.

<a id="subsection-mixed-moments-and-holomorphic-derivatives-absolute-values-for-jensen-probabilities"></a>

### (xi) Absolute values for Jensen probabilities

Suppose the probability $\mu$ on ${\mathbb T^2}$ satisfies

$$
u(0,0)\le\int u{\,d}\mu
$$

 for every function continuous on the closed bidisk and plurisubharmonic inside. This Jensen condition implies the representing property by taking real parts of holomorphic polynomials with either sign.

<a id="corollary-absolute-values-for-jensen-probabilities"></a>

#### Corollary 20.1.3.

 For all these probabilities the matrix $M$ in [§20.1](#section-mixed-moments-and-holomorphic-derivatives) has uniformly bounded norm independently of both sizes.

Indeed choose the original $W$ from [§20.1(viii)](#subsection-mixed-moments-and-holomorphic-derivatives-encoding-a-matrix-in-a-mixed-polynomial). With [(20.1.15)](#equation-mixed-moments-and-holomorphic-derivatives-the-map-uses-only-powers-of) the real-valued polynomial

$$
C\left\|G\right\|^2-{\operatorname{Re}} W
$$

 is plurisubharmonic. Its value at zero is zero. The Jensen inequality gives

$$
\left\|M\right\|_{2\to2}=\int{\operatorname{Re}} W{\,d}\mu
                                    \le C\int\left\|G\right\|^2{\,d}\mu\le C.
$$

 For example this applies to boundary laws of finite Blaschke product pairs with common center $(0,0)$, by subharmonic averaging on the disk. It also applies to limits and mixtures of these probabilities.

**Arbitrary representing probabilities.** For the polynomial symbols of [Theorem 20.1.2](#theorem-a-derivative-estimate-with-holomorphic-data) the uniform bound on the absolute values would amount to an estimate of a possible Jensen defect. Positivity of the Levi form in [(20.1.15)](#equation-mixed-moments-and-holomorphic-derivatives-the-map-uses-only-powers-of) alone does not allow the Jensen step with an arbitrary representing probability. Nor does the original contraction bound on $C$ give that step. [Theorem 20.1.1](#theorem-mixed-moments-and-holomorphic-derivatives) exploits a further property, the conditional identity [(20.1.3)](#equation-mixed-moments-and-holomorphic-derivatives-the-zero-conditional-product), under which the still size-dependent bound is valid.

<a id="subsection-mixed-moments-and-holomorphic-derivatives-a-restriction-on-matchings-of-powers"></a>

### (xii) A restriction on matchings of powers

For any matching $\mathcal I$ of cells, meaning no repetition of a first or a second index, [(20.1.10)](#equation-mixed-moments-and-holomorphic-derivatives-a-product-majorant-for-all-coefficients)–[(20.1.11)](#equation-mixed-moments-and-holomorphic-derivatives-a-product-majorant-for-all-coefficients-2) give

<a id="equation-mixed-moments-and-holomorphic-derivatives-a-restriction-on-matchings-of-powers"></a>

$$
\sum_{(i,j)\in\mathcal I}|c_{ij}|
                               \le C\left\|G\right\|_{H^2}^2 .
\tag{20.1.16}
$$

 This estimate needs only the first inequality of [(20.1.8)](#equation-mixed-moments-and-holomorphic-derivatives-a-derivative-estimate-with-holomorphic-data-2). It also holds for any polynomial in $\bar z,w$ on taking just the indicated coefficients, since the proof in [§20.1(vii)](#subsection-mixed-moments-and-holomorphic-derivatives-a-product-majorant-for-all-coefficients) extracts individual Fourier coefficients. If the support is a union of $l$ matchings, [(20.1.16)](#equation-mixed-moments-and-holomorphic-derivatives-a-restriction-on-matchings-of-powers) bounds even the uniform norm by $Cl\left\|G\right\|_{H^2}^2$.

The polynomial $V_n$ of [§17.6](analytic-disks-and-extensions.md#section-disk-tests-with-bounded-levi-control) has $n^2$ coefficients $1/n$ on a single matching. That argument gives

$$
|{\bar\partial} V_n(\bar v)|^2+|\mathcal L_{V_n}(v)|
                                    \le C\mathcal L_{\Psi_n}(v)
$$

 for a plurisubharmonic function $0\le\Psi_n\le2$. The first term by itself is controlled by a map $G$ of bounded supremum norm, using the powers of $z$ alone. But a holomorphic derivative bound for the second term forces $\left\|G\right\|_{H^2}^2\ge c n$ by [(20.1.16)](#equation-mixed-moments-and-holomorphic-derivatives-a-restriction-on-matchings-of-powers).

For the converse estimate, form a holomorphic map with two components $z^p/\sqrt n$ and $w^q/\sqrt n$ for each pair $p,q$ in the support. Its squared norm is at most $2n$. For the Levi bound use

$$
\frac{pq}{n}|z|^{p-1}|w|^{q-1}|v_1 v_2|
          \le \frac1{2n}\big(p^2|z|^{2p-2}|v_1|^2
                          +q^2|w|^{2q-2}|v_2|^2\big).
$$

 Thus the change in the type of potential has a sharp quantitative effect on this family.

<a id="subsection-mixed-moments-and-holomorphic-derivatives-why-the-holomorphic-bound-arises"></a>

### (xiii) Why the holomorphic bound arises

Let $F=(f,g)$ be holomorphic with $\delta\le|F|\le1$ on the bidisk. Put $s=|F|^2$, $p=(\bar f,\bar g)^{\mathsf T}/s$ and

$$
\alpha=p_1{\bar\partial} p_2-p_2{\bar\partial} p_1
                    =(\bar f{\bar\partial}\bar g-\bar g{\bar\partial}\bar f)/s^2 .
$$

 We have $f\alpha={\bar\partial} p_2$ and $g\alpha=-{\bar\partial} p_1$ from $Fp=1$. These give local primitives of $\alpha$ wherever the corresponding function is nonzero. Any primitive $u$ of $\alpha$ for ${\bar\partial}$ satisfies

<a id="equation-mixed-moments-and-holomorphic-derivatives-why-the-holomorphic-bound-arises"></a>

$$
|{\bar\partial} u(\bar v)|^2+|\mathcal L_u(v)|
                            \le C_\delta\left\|dF(v)\right\|^2 .
\tag{20.1.17}
$$

 Indeed the numerator of $\alpha$ is antiholomorphic in its coefficients and bounded on $\bar v$ by $|F|{\left\|dF(v)\right\|}$. Its holomorphic derivative vanishes, so the second estimate follows from differentiating $s^{-2}$ and using $|\partial s(v)|\le|F|{\left\|dF(v)\right\|}$.

A bounded primitive on the bidisk gives an inverse $p-(-g,f)^{\mathsf T}u$. The issue is to find one bounded independently of the complexity of the functions, for example starting with polynomials and a fixed $\delta$.

[Theorem 20.1.2](#theorem-a-derivative-estimate-with-holomorphic-data) studies [(20.1.17)](#equation-mixed-moments-and-holomorphic-derivatives-why-the-holomorphic-bound-arises) for a special class of mixed polynomials, replacing $F$ by arbitrary Hilbert space valued data, and testing means at one point. A uniform estimate in that theorem would still leave the passage to unrestricted primitives and to the full uniform distance. Conversely, large regular norms in the matrix problem would obstruct an estimate based solely on [(20.1.17)](#equation-mixed-moments-and-holomorphic-derivatives-why-the-holomorphic-bound-arises) for general Hilbert data. They would not in themselves supply a pair $f,g$ violating the corona theorem.

<a id="section-logarithmic-moment-bounds"></a>

## 20.2. Logarithmic moment bounds

A vanishing rule on the two lists allows a logarithmic estimate on sums of mixed moments. Choosing phases after evaluating the expectations bounds the sum of their absolute values. The order in which the weights and the random variables are chosen is part of the assertion.

Let $\mu$ be a probability on ${\mathbb T^2}$ representing the origin for the bidisk algebra. Given two lists of positive integers with $p_{i+1}\ge16p_i,\ q_{j+1}\ge16q_j$, of lengths $n,m$, put

$$
M_{ij}={\left|\int\bar z^{p_i} w^{q_j}
                                                     {\,d}\mu\right|}.
$$

 This is the matrix of the absolute values of mixed moments. Its Euclidean operator norm satisfies

<a id="equation-logarithmic-moment-bounds"></a>

$$
\boxed{\quad \left\|M\right\|_{2\to2}
                                   \le C\log^2(2+n+m) .\quad}
\tag{20.2.1}
$$

 The constant is absolute. This improves the power bound in [§20.1](#section-mixed-moments-and-holomorphic-derivatives). That argument connects the dimension-free question to an integral estimate for potentials whose Levi forms are controlled by squared norms of holomorphic derivatives.

**The main idea.** After fixed prefixes in two ordered lists, the representing property imposes a condition on the joint distribution of the remaining variables. The two conditional marginal densities can rarely be large at the same sample. We prove this using two analytic functions with arguments in a narrow sector.

This gives a random ordering of the two lists. Each rectangle of indices in which one list comes first can be estimated by comparison with an independent Haar distribution on the later part, except for one row or column. A binary partition takes care of the ordering.

The proof also works for certain history-dependent weights. The absolute bound for arbitrary sizes and the original bidisk corona question remain unsettled here.

<a id="subsection-logarithmic-moment-bounds-two-lists-with-a-vanishing-rule"></a>

### (i) Two lists with a vanishing rule

Consider two lists $X_1,\ldots,X_n$ and $Y_1,\ldots,Y_m$ of circle coordinates with joint probability $\nu$. A list frequency is called positive if its last nonzero entry is positive. Assume that the expectation of each monomial is zero when both frequencies are positive or zero and at least one is positive. Each list by itself then has product Haar law.

For the result in this model let $a_i$ be a complex function of $X_1,\ldots,X_{i-1}$ alone and $b_j$ of $Y_1,\ldots,Y_{j-1}$ alone. These may be measurable. Assume

$$
\sum_i|a_i|^2\le1,\qquad
                              \sum_j|b_j|^2\le1
$$

 almost surely. For any fixed complex matrix $s_{ij}$ with $|s_{ij}|\le1$, put $N=n+m$ and

$$
T=\sum_{i,j}s_{ij}\overline{a_i X_i}\, b_j Y_j.
$$

<a id="theorem-two-lists-with-a-vanishing-rule"></a>

#### Theorem 20.2.1.

 There is an absolute constant with

<a id="equation-logarithmic-moment-bounds-two-lists-with-a-vanishing-rule"></a>

$$
{\mathbb E_{\nu}} |T|\le C\log^2(2+N).
\tag{20.2.2}
$$

 In particular, choose the phases of $s_{ij}$ to bound the sum of the absolute values of the individual expectations by the right side. For [(20.2.1)](#equation-logarithmic-moment-bounds) the weights $a_i,b_j$ are fixed.

We first prove this for nonnegative trigonometric polynomial densities relative to product Haar measure. This makes the conditional densities explicit. For the general case, convolve the law by product Fejér kernels, preserving the vanishing rule and the two Haar marginals. After proving [(20.2.2)](#equation-logarithmic-moment-bounds-two-lists-with-a-vanishing-rule) use continuous approximation in $L^2$ in each individual list to justify convergence of the integrals, as detailed in [§20.2(x)](#subsection-logarithmic-moment-bounds-using-the-fixed-marginals).

<a id="subsection-logarithmic-moment-bounds-two-possible-changes-of-measure"></a>

### (ii) Two possible changes of measure

Write $P$ for the polynomial density of $\nu$. Let $\mathcal F_{ij}$ be the information in the first $i$ and first $j$ variables of the respective lists. Write $P_{ij}$ for the mean of $P$ in all remaining variables under product Haar measure. In particular

$$
P_{n,m}=P,\qquad P_{i,0}=P_{0,j}=1 .
$$

 At a random sample of $\nu$ all $P_{ij}$ are positive almost surely. At a fixed pair of prefixes, the conditional densities of the future of the first list and of the future of the second list, taken separately with respect to their own product Haar measures, are

<a id="equation-logarithmic-moment-bounds-two-possible-changes-of-measure"></a>

$$
D_X=\frac{P_{n,j}}{P_{ij}},\qquad
                 D_Y=\frac{P_{i,m}}{P_{ij}}.
\tag{20.2.3}
$$

 A future of length zero just gives density 1.

Let $f$ and $g$ be polynomials of the respective future lists using only positive list frequencies and a constant term, denoted by $f_0,g_0$. Write $E$ for integration under the joint conditional law in this cell. Then

<a id="equation-logarithmic-moment-bounds-two-possible-changes-of-measure-2"></a>

$$
E(fg)=f_0 E g+g_0 E f-f_0 g_0 .
\tag{20.2.4}
$$

 Indeed $(f-f_0)(g-g_0)$ times any trigonometric polynomial of the prefixes has integral zero by the vanishing rule. This holds simultaneously for every pair of such future monomials, by countability. Consequently at almost every prefix it holds for arbitrary coefficients depending on that prefix, and for uniform limits of the indicated polynomials. There is no condition here that the two futures be independent.

**Conditional estimate.** For $L\ge1$ we claim

<a id="equation-logarithmic-moment-bounds-two-possible-changes-of-measure-3"></a>

$$
\mathbb P_\nu(D_X\ge L,\ D_Y\ge L\mid\mathcal F_{ij})
                                                \le C L^{-1/2}.
\tag{20.2.5}
$$

 The estimate will be applied at every pair of prefixes.

<a id="subsection-logarithmic-moment-bounds-a-test-with-small-constant-term"></a>

### (iii) A test with small constant term

Fix a pair of prefixes where [(20.2.4)](#equation-logarithmic-moment-bounds-two-possible-changes-of-measure-2) holds. For either of the densities $D$ in [(20.2.3)](#equation-logarithmic-moment-bounds-two-possible-changes-of-measure), take $H$ to have constant term 1 and twice the positive list frequencies of $D$. These are polynomials on their own respective lists, and ${\operatorname{Re}} H=D\ge0$. Form

$$
f=\left(\frac H{H+L}\right)^{1/2}.
$$

 Use the continuous principal root with value zero at zero. This belongs to the uniform closure of the positive-frequency algebra, with constant term $(1+L)^{-1/2}$. Indeed $1/(H+L)$ can be approximated by a geometric series after dividing $H+L$ by a sufficiently large positive number, since its real part is at least $L$. For the square root, first add a positive $\epsilon$ to the argument. The binomial series after a similar rescaling is then valid, and one may pass uniformly to $\epsilon=0$. Constant terms multiply on the algebra, since positive list frequencies are closed under addition.

The ratio $H/(H+L)$ lies in the closed disk of center $1/2$ and radius $1/2$. If $D\ge L$, its real part is at least $1/2$, so its modulus is at least $1/2$ and its argument in absolute value is at most $\pi/4$.

Use the two resulting functions $f,g$ in [(20.2.4)](#equation-logarithmic-moment-bounds-two-possible-changes-of-measure-2). Each has modulus at most 1 and argument in $[-\pi/4,\pi/4]$ when nonzero. Thus ${\operatorname{Re}}(fg)\ge0$ everywhere, and ${\operatorname{Re}}(fg)\ge1/(2\sqrt2)$ if both densities are at least $L$. On the other hand [(20.2.4)](#equation-logarithmic-moment-bounds-two-possible-changes-of-measure-2) gives ${\operatorname{Re}} E(fg)\le2/\sqrt{1+L}$, which proves [(20.2.5)](#equation-logarithmic-moment-bounds-two-possible-changes-of-measure-3). $\square$

The argument applies to very concentrated densities. Only their integral and positivity entered the construction of the test functions.

<a id="subsection-logarithmic-moment-bounds-comparing-prefix-densities"></a>

### (iv) Comparing prefix densities

Define the two sequences of running maxima

$$
A_i=\max_{k\le i}P_{k,m},\qquad
          B_j=\max_{l\le j}P_{n,l},
$$

 including index zero. Except on an event of probability at most $C(2+N)^2 L^{-1/2}$, the following inequalities hold simultaneously at all indicated indices:

<a id="equation-logarithmic-moment-bounds-comparing-prefix-densities"></a>

$$
\begin{aligned}
   A_i&\le L P_{i,m},& B_j&\le L P_{n,j},\\
   \min(P_{i,m},P_{n,j})&\le L P_{ij}. &&
 \end{aligned}
\tag{20.2.6}
$$

 Indeed for $k\le i$, $\mathbb P_\nu(P_{k,m}>L P_{i,m})\le1/L$ by integrating $P_{i,m}$ on this event and using that $P_{k,m}$ has integral one. Use the same argument in the other list. The second line follows from [(20.2.5)](#equation-logarithmic-moment-bounds-two-possible-changes-of-measure-3) after averaging. Apply a union bound.

At each such sample merge the $n+m$ indices in increasing order of their values $A_i,B_j$, keeping the original order within each list and using any fixed consistent rule for ties. If index $i$ of the first list occurs before index $j$ of the second, then

<a id="equation-logarithmic-moment-bounds-comparing-prefix-densities-2"></a>

$$
P_{i,m}\le L^2 P_{ij}.
\tag{20.2.7}
$$

 Indeed $P_{i,m}\le A_i\le B_j\le L P_{n,j}$, and use [(20.2.6)](#equation-logarithmic-moment-bounds-comparing-prefix-densities). The reverse ordering gives $P_{n,j}\le L^2 P_{ij}$.

**Interpreting [(20.2.7)](#equation-logarithmic-moment-bounds-comparing-prefix-densities-2).** On variables consisting of the first $i$ of the $X$'s and all $Y$'s, the true density is $P_{i,m}$. A comparison law with density $P_{ij}$ leaves the rest of the $Y$'s independent Haar. For any event $E$ on these variables,

<a id="equation-logarithmic-moment-bounds-comparing-prefix-densities-3"></a>

$$
\mathbb P_\nu(E,\ P_{i,m}\le L^2P_{ij})
                                        \le L^2\mathbb P_{P_{ij}}(E).
\tag{20.2.8}
$$

 The event defining the whole ordering need not be observable on these variables. Only the ratio condition is used in [(20.2.8)](#equation-logarithmic-moment-bounds-comparing-prefix-densities-3).

<a id="subsection-logarithmic-moment-bounds-sums-with-coefficients-depending-on-the-past"></a>

### (v) Sums with coefficients depending on the past

Put $D=2+N,\ \rho=D^{-8}$. Let $\xi_l$ be independent Haar circles and $u_l$ complex coefficients measurable in the previous circles, with $\sum_l|u_l|^2\le1$ almost surely. For $x\ge1$,

<a id="equation-logarithmic-moment-bounds-sums-with-coefficients-depending-on-the"></a>

$$
{\mathbb P}\left({\left|\sum_l u_l\xi_l\right|}>
             x\left((\sum_l|u_l|^2)^{1/2}+\rho\right)\right)
                           \le C\log D\,\exp(-c x^2).
\tag{20.2.9}
$$

 The same estimate holds with conjugate circles.

Indeed for real $\theta$ the conditional exponential moment of $\theta{\operatorname{Re}}(u_l\xi_l)$ is at most $\exp(\theta^2|u_l|^2/2)$, by symmetry and $\cosh v\le\exp(v^2/2)$. Iteration gives

$$
{\mathbb E}\exp\left(\theta{\operatorname{Re}}\sum_l u_l\xi_l
                                -\tfrac12\theta^2\sum_l|u_l|^2
                       \right)\le1 .
$$

 On the event $\sum|u_l|^2\le R^2$, a real part at least $yR$ thus has probability at most $\exp(-y^2/2)$ by taking $\theta=y/R$. Use the two signs and the imaginary part as well.

Split the size $(\sum_l|u_l|^2)^{1/2}$ into the interval $[0,\rho]$ and dyadic ranges up to 1. The preceding estimate with the upper endpoint as $R$ proves [(20.2.9)](#equation-logarithmic-moment-bounds-sums-with-coefficients-depending-on-the). The same proof works conditionally on other information independent of the new circles.

For index intervals $I,J$ in the original lists, use

$$
u(I)=\left(\sum_{i\in I}|a_i|^2\right)^{1/2},\qquad
     v(J)=\left(\sum_{j\in J}|b_j|^2\right)^{1/2}.
$$

 We keep these as the realized sizes, which will be summed in the binary partition.

<a id="subsection-logarithmic-moment-bounds-a-rectangle-with-its-first-list-earlier"></a>

### (vi) A rectangle with its first list earlier

Write $T(I,J)$ for the part of $T$ on $I\times J$. Take $L=D^{24}$ in [(20.2.6)](#equation-logarithmic-moment-bounds-comparing-prefix-densities) and $x=C_1\sqrt{\log D}$ in [(20.2.9)](#equation-logarithmic-moment-bounds-sums-with-coefficients-depending-on-the), large enough that the right side of [(20.2.9)](#equation-logarithmic-moment-bounds-sums-with-coefficients-depending-on-the) is at most $D^{-70}$ for every $D\ge4$. By the first Haar marginal and [(20.2.9)](#equation-logarithmic-moment-bounds-sums-with-coefficients-depending-on-the), outside a set of probability at most $D^3 D^{-70}$,

<a id="equation-logarithmic-moment-bounds-a-rectangle-with-its-first-list"></a>

$$
|U_l(I)|\le x(u(I)+\rho),\qquad
                     U_l(I)=\sum_{k\in I}s_{kl}\overline{a_k X_k}
\tag{20.2.10}
$$

 for all $I,l$, by a union bound. Use the analogous event in the other list too.

Suppose all first-list indices of $I$ precede all second-list indices of $J$ in the order of [§20.2(iv)](#subsection-logarithmic-moment-bounds-comparing-prefix-densities). Put $i=\max I,\ j=\min J$. The part with second index $j$ has magnitude at most $x(u(I)+\rho)v(J)$. We now estimate the remainder $T(I,J\setminus\{j\})$.

For each fixed $I,J$, under the comparison density $P_{ij}$, freeze the first $i$ variables of the first list and the first $j$ variables of the second. All the $U_l(I)$ are then known. Where their bounds [(20.2.10)](#equation-logarithmic-moment-bounds-a-rectangle-with-its-first-list) for this $I$ hold, divide them by $x(u(I)+\rho)$ and apply [(20.2.9)](#equation-logarithmic-moment-bounds-sums-with-coefficients-depending-on-the) to the coefficients

$$
b_l\,\frac{U_l(I)}{x(u(I)+\rho)},\qquad
                           l\in J\setminus\{j\}.
$$

 They depend only on the past of the new Haar variables and the frozen information. Their square sum is at most one and at most $v(J)^2$. Thus, with comparison probability of failure at most $D^{-70}$ on [(20.2.10)](#equation-logarithmic-moment-bounds-a-rectangle-with-its-first-list) for this $I$,

$$
|T(I,J\setminus\{j\})|
                           \le x^2 (u(I)+\rho)(v(J)+\rho).
$$

<a id="subsection-logarithmic-moment-bounds-allowing-the-order-to-depend-on-the-sample"></a>

### (vii) Allowing the order to depend on the sample

The failure event just bounded, intersected with [(20.2.10)](#equation-logarithmic-moment-bounds-a-rectangle-with-its-first-list) for this $I$ only, is measurable in the first $i$ first-list variables and all second-list variables. The ratio condition in [(20.2.8)](#equation-logarithmic-moment-bounds-comparing-prefix-densities-3) holds under the order assumption and [(20.2.6)](#equation-logarithmic-moment-bounds-comparing-prefix-densities). Thus by [(20.2.8)](#equation-logarithmic-moment-bounds-comparing-prefix-densities-3) the true probability of this failure together with the ratio condition is at most $L^2 D^{-70}=D^{-22}$. We pay this for at most $D^4$ choices of intervals. The reverse order is identical, separating the earliest index of the later list and using the other comparison law.

Putting the estimates together, except on an event of probability at most $C D^{-10}$, we have

<a id="equation-logarithmic-moment-bounds-allowing-the-order-to-depend-on"></a>

$$
\boxed{\quad
             |T(I,J)|\le C\log D\,(u(I)+\rho)(v(J)+\rho)
                   \quad}
\tag{20.2.11}
$$

 simultaneously for all nonempty index intervals such that every member of one interval precedes every member of the other. We used $x\ge1$ and included the single separated row or column in this bound.

**Two details of the argument.** We conditioned on a fixed set of indices under each comparison law. We never assumed that the future variables are independent after conditioning on the full random order. Both the order and the interval pairs to be used next may depend on all the variables, which is why we proved the simultaneous estimate [(20.2.11)](#equation-logarithmic-moment-bounds-allowing-the-order-to-depend-on).

Also, by separating the first term of the later interval we use the ratio at exactly the pair $i,j$ for which the order comparison is available. No bound on the size of an individual increase of $P_{k,m}$ or $P_{n,l}$ is needed. The argument therefore works for arbitrary nonnegative trigonometric polynomial densities satisfying the vanishing rule, regardless of degree.

<a id="subsection-logarithmic-moment-bounds-only-a-logarithmic-number-of-levels"></a>

### (viii) Only a logarithmic number of levels

At a sample satisfying [(20.2.11)](#equation-logarithmic-moment-bounds-allowing-the-order-to-depend-on), split the merged list into two halves, differing in size by at most one. The pairs separated by the split are precisely the following rectangles with empty factors omitted:

- first-list indices on the left with second-list indices on the right,

- first-list indices on the right with second-list indices on the left.

They are products of intervals in the original lists because the order was preserved within each list. Each meets the ordering requirement of [(20.2.11)](#equation-logarithmic-moment-bounds-allowing-the-order-to-depend-on). Repeat the procedure within each half until singleton lists remain. Every pair occurs in just one rectangle, at the split first separating its two indices.

At any depth of the construction the first-list intervals of the rectangles are pairwise disjoint, as are the second-list intervals. Hence

$$
\sum_{\rm level} u(I)v(J)
        \le\left(\sum_{\rm level} u(I)^2\right)^{1/2}
             \left(\sum_{\rm level} v(J)^2\right)^{1/2}\le1 .
$$

 The terms using $\rho$ add at most $3N\rho$ at that depth. There are at most $\lceil\log_2 N\rceil$ levels. Thus [(20.2.11)](#equation-logarithmic-moment-bounds-allowing-the-order-to-depend-on) proves

<a id="equation-logarithmic-moment-bounds-only-a-logarithmic-number-of-levels"></a>

$$
\mathbb P_\nu\{|T|>C\log^2 D\}\le C' D^{-10}.
\tag{20.2.12}
$$

 At all other samples the elementary bound $|T|\le\sqrt{nm}$ suffices to obtain [(20.2.2)](#equation-logarithmic-moment-bounds-two-lists-with-a-vanishing-rule). This completes the proof for polynomial densities. $\square$

The two logarithms have distinct sources. Bounding each rectangle uses a tail estimate in each list with simultaneous control of the choices. Summation of the rectangles uses the depth of the binary partition.

<a id="subsection-logarithmic-moment-bounds-large-values-of-the-full-sum"></a>

### (ix) Large values of the full sum

There is also a deviation bound with an arbitrary parameter $u\ge1$. Take

$$
L=D^{24}e^{4u},\qquad
                x=C_2\sqrt{\log D+u}
$$

 in place of the choices in [§20.2(vi)](#subsection-logarithmic-moment-bounds-a-rectangle-with-its-first-list-earlier). The probability of failure of [(20.2.6)](#equation-logarithmic-moment-bounds-comparing-prefix-densities) becomes at most $C D^{-10}e^{-2u}$. With a sufficiently large absolute $C_2$, the right side of [(20.2.9)](#equation-logarithmic-moment-bounds-sums-with-coefficients-depending-on-the) is at most $D^{-70}e^{-12u}$. Thus even after multiplication by $L^2$ in [(20.2.8)](#equation-logarithmic-moment-bounds-comparing-prefix-densities-3) and summing the rectangles, the additional probability of failure is at most $C D^{-18}e^{-4u}$. The first-list and second-list exceptions from [(20.2.10)](#equation-logarithmic-moment-bounds-a-rectangle-with-its-first-list) are smaller as well.

The binary summation in [§20.2(viii)](#subsection-logarithmic-moment-bounds-only-a-logarithmic-number-of-levels) now gives

<a id="equation-logarithmic-moment-bounds-large-values-of-the-full-sum"></a>

$$
\mathbb P_\nu\{|T|>C(\log D+u)\log D\}
                                   \le C' D^{-10}e^{-2u}.
\tag{20.2.13}
$$

 For example, for $p\ge1$,

<a id="equation-logarithmic-moment-bounds-large-values-of-the-full-sum-2"></a>

$$
\left\|T\right\|_{L^p(\nu)}
                           \le C\big(\log D+p\big)\log D.
\tag{20.2.14}
$$

 To see this, divide the excess over $C\log^2 D$ by $C\log D$ and take its positive part. The resulting variable has an exponential tail with absolute constants by [(20.2.13)](#equation-logarithmic-moment-bounds-large-values-of-the-full-sum), so its moments of integer order $l\ge1$ are bounded by $C_3^l l!$ by integration. Take $l=\lceil p\rceil$.

This estimate concerns the entire random sum, even though the matrix problem in [§20.2](#section-logarithmic-moment-bounds) uses only its expectation. It requires that the weights depend on their own earlier variables. Allowing them to depend on the other list would affect both the first marginal estimate [(20.2.10)](#equation-logarithmic-moment-bounds-a-rectangle-with-its-first-list) and the comparison argument for the other order.

<a id="subsection-logarithmic-moment-bounds-using-the-fixed-marginals"></a>

### (x) Using the fixed marginals

For arbitrary $\nu$ with the vanishing rule, let $\nu_l$ be its convolutions with product Fejér kernels. These probabilities preserve the vanishing rule and both product Haar marginals, and converge weakly to $\nu$. For the bounded measurable weights in [§20.2(i)](#subsection-logarithmic-moment-bounds-two-lists-with-a-vanishing-rule), the laws of $T$ under $\nu_l$ converge weakly to its law under $\nu$.

Indeed each individual factor $a_i X_i$ or $b_jY_j$ can be approximated in its own marginal $L^2$ by continuous functions of norm at most one. The error of each product in $L^1$ is bounded by the sum of the two marginal errors, uniformly over all the measures here. For fixed finite sizes this gives uniform approximation of $T$ in $L^1$ by bounded continuous sums. Using bounded Lipschitz tests proves the claim. Consequently [(20.2.2)](#equation-logarithmic-moment-bounds-two-lists-with-a-vanishing-rule) and [(20.2.14)](#equation-logarithmic-moment-bounds-large-values-of-the-full-sum-2) pass to the limit by boundedness, and [(20.2.12)](#equation-logarithmic-moment-bounds-only-a-logarithmic-number-of-levels)–[(20.2.13)](#equation-logarithmic-moment-bounds-large-values-of-the-full-sum) by the open-set inequality. This proves [Theorem 20.2.1](#theorem-two-lists-with-a-vanishing-rule) in full.

For the original bidisk measure $\mu$, form on the two lists the density

$$
\int\prod_i(1+{\operatorname{Re}}(\bar X_i z^{p_i}))
                 \prod_j(1+{\operatorname{Re}}(\bar Y_j w^{q_j})){\,d}\mu(z,w).
$$

 It integrates to one. Nonzero frequency entries in this density are only $1,-1$. Geometric growth makes the last nonzero entry in each list determine the sign of the corresponding sum of powers with signs. Thus the representing property gives the vanishing rule, and

$$
{\mathbb E_{\nu}}\,\bar X_i Y_j
                           =\tfrac14\int\bar z^{p_i}w^{q_j}{\,d}\mu .
$$

 Use nonnegative unit vectors $a,b$ attaining $\left\|M\right\|_{2\to2}$ and choose the phases $s_{ij}$ in [(20.2.2)](#equation-logarithmic-moment-bounds-two-lists-with-a-vanishing-rule) to make the terms of the expectation nonnegative. This proves [(20.2.1)](#equation-logarithmic-moment-bounds). $\square$

<a id="subsection-logarithmic-moment-bounds-testing-a-mixed-derivative"></a>

### (xi) Testing a mixed derivative

Here is one consequence of [(20.2.1)](#equation-logarithmic-moment-bounds), using the coefficient estimate of [§20.1(vii)](#subsection-mixed-moments-and-holomorphic-derivatives-a-product-majorant-for-all-coefficients). For the exponents in [§20.2](#section-logarithmic-moment-bounds), let

$$
V(z,w)=\sum_{i,j} c_{ij}\bar z^{p_i}w^{q_j}.
$$

 Suppose $G$ is a holomorphic map into a Hilbert space, of Hardy $H^2$ norm at most one, such that

$$
|V_{w\bar z}(z,w)|\,|v_1 v_2|
                         \le\left\|dG(z,w)v\right\|^2
                  \qquad ((z,w)\in{\mathbb D^2},\ v\in\mathbb C^2).
$$

 Then for every representing probability in [§20.2](#section-logarithmic-moment-bounds),

<a id="equation-logarithmic-moment-bounds-testing-a-mixed-derivative"></a>

$$
{\left|\int V{\,d}\mu\right|}
                                       \le C\log^2(2+n+m).
\tag{20.2.15}
$$

 Indeed that coefficient estimate gives $|c_{ij}|\le C A_i B_j$ with the two vectors $A,B$ nonnegative of bounded square sum. Apply [(20.2.1)](#equation-logarithmic-moment-bounds). For Jensen probabilities the estimate has an absolute constant, by [§20.1(xi)](#subsection-mixed-moments-and-holomorphic-derivatives-absolute-values-for-jensen-probabilities).

The same argument proves that removing the size dependence from [(20.2.15)](#equation-logarithmic-moment-bounds-testing-a-mixed-derivative) is equivalent to removing it from [(20.2.1)](#equation-logarithmic-moment-bounds). It also explains how a bound involving a squared holomorphic derivative arises for a corona pair. The mixed polynomials tested by [(20.2.15)](#equation-logarithmic-moment-bounds-testing-a-mixed-derivative) are a special class. A bound on these integrals, even uniform in the sizes, would leave the uniform distance to analytic functions for general corona data to be addressed.

The ordering argument used only the vanishing rule and positivity. It indicates one specific limitation on representing measures beyond the contraction property of their signed matrices, but it does not resolve the bidisk corona problem.

<a id="section-transport-through-representing-measures"></a>

## 20.3. Transport through representing measures

The transport criterion specifies a solution at each step, a conditional mean and a conditional estimate on the squared increment. These assumptions isolate a local selection problem. The criterion alone does not provide the required choices for arbitrary representing laws.

Let $A$ be the bidisk algebra. Let $F\in A^m$ be a row with $\delta\le |F|\le1$ on the closed bidisk. A probability $\mu$ represents $x$ if $\int a{\,d}\mu=a(x)$ for all $a\in A$.

**The estimate.** For a class of representing probabilities constructed by successive transitions we prove that a measurable column $Z$ exists with

<a id="equation-transport-through-representing-measures"></a>

$$
\begin{gathered}
    FZ=1\quad\mu\text{-almost everywhere},\qquad p_x=F(x)^*/|F(x)|^2,\\
    \int aZ{\,d}\mu=a(x)p_x \quad(a\in A),\\
    \boxed{\quad\int|Z-p_x|^2{\,d}\mu
         \le C_\delta\int|F-F(x)|^2{\,d}\mu .\quad}
 \end{gathered}
\tag{20.3.1}
$$

 The constant is independent of the number of transitions. They may use analytic images of product Haar probability with a density between $1/2$ and $2$ that preserves the analytic means. The precise condition is in [§20.3(i)](#subsection-transport-through-representing-measures-a-sequence-of-random-points).

**Application.** We construct such transitions for products of positive densities with widely separated mixed frequencies. For explicit examples, division is uniformly bounded even though every decomposition using the two tests in [§22.6](fourier-projections-and-rectangles.md#section-hankel-forms-and-analytic-disks) costs at least $c\sqrt n$.

**Scope.** The moment condition in [(20.3.1)](#equation-transport-through-representing-measures) is weaker than analyticity of $Z$. The application obtains division for a larger family of boundary measures. A uniform result for all annihilating measures remains open.

<a id="subsection-transport-through-representing-measures-a-sequence-of-random-points"></a>

### (i) A sequence of random points

On a filtered probability space with information $\mathcal F_0,\ldots,\mathcal F_N$ let $X_j\in{\overline{\mathbb D}^{\,2}}$ be adapted, with $X_0=x$ fixed. Put $F_j=F(X_j)$, $a_j=a(X_j)$ and $p_j=F_j^*/|F_j|^2$. Use $\mathbb E_{j-1}$ for conditional expectation given $\mathcal F_{j-1}$. Assume

<a id="equation-transport-through-representing-measures-a-sequence-of-random-points"></a>

$$
\mathbb E_{j-1}a_j=a_{j-1}
                         \quad(a\in A,\quad 1\le j\le N).
\tag{20.3.2}
$$

 Then the law $\mu$ of $X_N$ represents $x$. Write

$$
v_j=\mathbb E_{j-1}|F_j-F_{j-1}|^2,\qquad
                   V={\mathbb E}|F_N-F_0|^2=\sum_j{\mathbb E} v_j .
$$

<a id="theorem-division-along-an-adapted-sequence-of-columns"></a>

#### Theorem 20.3.1. Division along an adapted sequence of columns (conditional)

 Suppose at each step there is an $\mathcal F_j$-measurable column $U_j$ such that, for one common constant $K$,

<a id="equation-transport-through-representing-measures-a-sequence-of-random-points-2"></a>

$$
F_j U_j=1,\qquad
   \mathbb E_{j-1}(a_j U_j)=a_{j-1}p_{j-1},\qquad
   \mathbb E_{j-1}|U_j-p_{j-1}|^2\le K^2 v_j .
\tag{20.3.3}
$$

 Then [(20.3.1)](#equation-transport-through-representing-measures) holds with constant $C(\delta,K)$.

<a id="theorem-a-sufficient-analytic-transition-rule"></a>

#### Theorem 20.3.2. A sufficient analytic transition rule

 A sufficient condition for [(20.3.2)](#equation-transport-through-representing-measures-a-sequence-of-random-points)–[(20.3.3)](#equation-transport-through-representing-measures-a-sequence-of-random-points-2) with $K=K(\delta)$ is the following transition rule. Given the past, take a map $\phi\in A^2$ with values in ${\overline{\mathbb D}^{\,2}}$, $\phi(0)=X_{j-1}$, and take $X_j=\phi(\xi)$. The conditional law of $\xi\in{\mathbb T^2}$ has density $W$ relative to Haar probability $dm$ with

<a id="equation-transport-through-representing-measures-a-sequence-of-random-points-3"></a>

$$
1/2\le W\le2,\qquad
                     \int bW{\,d} m=b(0)\quad(b\in A).
\tag{20.3.4}
$$

 The map and density may be chosen measurably from the past. The step information includes $\xi$. More generally any fixed bounds $0<c\le W\le C$ suffice, with dependence on $c,C$.

<a id="subsection-transport-through-representing-measures-the-correction-as-an-exterior-product"></a>

### (ii) The correction as an exterior product

Write $\iota_f$ for contraction by a row $f$. Thus $\iota_f(u\wedge v)=(fu)v-(fv)u$ and $f\iota_f(u\wedge v)=0$. Use the Hilbert norm on second exterior powers, with orthonormal basis $e_r\wedge e_s$ for $r<s$. Contraction has norm at most $|f|$ by unitary coordinates.

Define

$$
d_j=p_j\wedge U_j,\qquad
       S_j=\sum_{l=1}^j d_l,\qquad
       Y_j=p_j+\iota_{F_j} S_j ,
$$

 with $S_0=0$. Since $\iota_{F_j} d_j=U_j-p_j$,

<a id="equation-transport-through-representing-measures-the-correction-as-an-exterior-product"></a>

$$
F_jY_j=1,\qquad
                   Y_j=U_j+\iota_{F_j}S_{j-1}.
\tag{20.3.5}
$$

 Taking the conditional mean after multiplication by $a_j$ gives $\mathbb E_{j-1}(a_jY_j)=a_{j-1}Y_{j-1}$. Indeed [(20.3.3)](#equation-transport-through-representing-measures-a-sequence-of-random-points-2) gives the first term, and [(20.3.2)](#equation-transport-through-representing-measures-a-sequence-of-random-points) applies to every entry of $aF$ in the second. In particular ${\mathbb E}(a_N Y_N)=a_0 p_0$.

**Two estimates for $d_j$.** With constants depending only on $\delta,K$, we have

<a id="equation-transport-through-representing-measures-the-correction-as-an-exterior-product-2"></a>

$$
\mathbb E_{j-1}|d_j|^2\le C v_j,\qquad
                    |\mathbb E_{j-1}d_j|\le C v_j .
\tag{20.3.6}
$$

 The first follows from $d_j=p_j\wedge(U_j-p_j)$, [(20.3.3)](#equation-transport-through-representing-measures-a-sequence-of-random-points-2) and Lipschitz continuity of $p(f)=f^*/|f|^2$ on $\delta\le|f|\le1$. For the second expand

$$
\begin{aligned}
       d_j={}&p_{j-1}\wedge(U_j-p_{j-1})
          +(p_j-p_{j-1})\wedge p_{j-1}\\
          &+(p_j-p_{j-1})\wedge(U_j-p_{j-1}).
 \end{aligned}
$$

 The first term has zero conditional mean. For the third use conditional Cauchy–Schwarz. The middle term is estimated in [§20.3(iii)](#subsection-transport-through-representing-measures-a-square-bound-for-the-accumulated-means).

<a id="subsection-transport-through-representing-measures-a-square-bound-for-the-accumulated-means"></a>

### (iii) A square bound for the accumulated means

The real Taylor expansion of $p(f)$ at $F_{j-1}$ has remainder bounded by $C_\delta|F_j-F_{j-1}|^2$. For distances below $\delta/2$ this follows by bounded second derivatives, and for larger distances it follows directly by boundedness of $p$ and its first derivative at the starting point. The real-linear term has conditional mean zero by [(20.3.2)](#equation-transport-through-representing-measures-a-sequence-of-random-points). Hence ${\left|\mathbb E_{j-1}(p_j-p_{j-1})\right|}\le C_\delta v_j$, completing [(20.3.6)](#equation-transport-through-representing-measures-the-correction-as-an-exterior-product-2).

The martingale of rows satisfies, for every $i$,

<a id="equation-transport-through-representing-measures-a-square-bound-for-the-accumulated"></a>

$$
\mathbb E_i\sum_{j>i}v_j
         =\mathbb E_i|F_N-F_i|^2
         =\mathbb E_i|F_N|^2-|F_i|^2\le1 .
\tag{20.3.7}
$$

 In particular $v_i\le1$, and since $v_i$ is known at time $i-1$,

<a id="equation-transport-through-representing-measures-a-square-bound-for-the-accumulated-2"></a>

$$
{\mathbb E}\left(\sum_j v_j\right)^2
       =\sum_i{\mathbb E}\left(v_i^2+2v_i\mathbb E_i\sum_{j>i}v_j\right)
       \le3V .
\tag{20.3.8}
$$

 The centered differences $d_j-\mathbb E_{j-1}d_j$ are orthogonal in $L^2$, so [(20.3.6)](#equation-transport-through-representing-measures-the-correction-as-an-exterior-product-2) bounds the squared norm of their sum by $CV$. The sum of conditional means has the same bound by [(20.3.6)](#equation-transport-through-representing-measures-the-correction-as-an-exterior-product-2) and [(20.3.8)](#equation-transport-through-representing-measures-a-square-bound-for-the-accumulated-2). Thus ${\mathbb E}|S_N|^2\le C V$.

Since $|F_N|\le1$,

$$
{\mathbb E}|Y_N-p_0|^2\le2{\mathbb E}|p_N-p_0|^2+2{\mathbb E}|S_N|^2\le C V .
$$

 Now set $Z(X_N)={\mathbb E}(Y_N\mid X_N)$, using a measurable version on the closed bidisk. Conditioning [(20.3.5)](#equation-transport-through-representing-measures-the-correction-as-an-exterior-product) at $N$ preserves the equation. It also preserves all the tested moments and decreases the squared error. This proves [(20.3.1)](#equation-transport-through-representing-measures). $\square$

<a id="subsection-transport-through-representing-measures-a-prescribed-value-at-the-center"></a>

### (iv) A prescribed value at the center

Write $H={H^2({\mathbb D^2})}$. We use the ordinary Hardy space corona estimate on the bidisk. For a row $f\in A^m$ with $\delta\le|f|\le1$ and $h\in H$, there is $g\in H^m$ with

<a id="equation-transport-through-representing-measures-a-prescribed-value-at-the-center"></a>

$$
fg=h,\qquad
                      \left\|g\right\|_2\le C_\delta\left\|h\right\|_2 .
\tag{20.3.9}
$$

 For a direct proof in these norms, see [§22.1(iv)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-two-one-variable-inverses)–[§22.1(x)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families) with a constant scalar subspace. See also Trent on Hardy space corona estimates [[47]](../references.md#ref-trent-hardy).

In the setting of [(20.3.4)](#equation-transport-through-representing-measures-a-sequence-of-random-points-3), take $f=F\circ\phi$, $p=p(f(0))$ and $h=1-fp$. Then $h(0)=0$. In [(20.3.9)](#equation-transport-through-representing-measures-a-prescribed-value-at-the-center), $f(0)g(0)=0$, so replace $g$ by

$$
g_1=g-\iota_f(p\wedge g(0)).
$$

 It has the same pairing with $f$, it vanishes at zero and $\left\|g_1\right\|_2\le(1+1/\delta)\left\|g\right\|_2$. Take $U_j=p+g_1(\xi)$ with boundary values on ${\mathbb T^2}$. Equation [(20.3.4)](#equation-transport-through-representing-measures-a-sequence-of-random-points-3) extends to $H$ by polynomial density and boundedness of $W$. Thus it gives [(20.3.2)](#equation-transport-through-representing-measures-a-sequence-of-random-points) and the moments of [(20.3.3)](#equation-transport-through-representing-measures-a-sequence-of-random-points-2) using $(a\circ\phi)(p+g_1)$. Also

$$
\int |g_1|^2 W{\,d} m
          \le C_\delta \left\|1-fp\right\|_2^2
          \le C'_\delta \int|f-f(0)|^2 W{\,d} m ,
$$

 using both bounds on the density. This proves [(20.3.3)](#equation-transport-through-representing-measures-a-sequence-of-random-points-2).

For measurability choose $g=M_f^*(M_f M_f^*)^{-1}h$, where $M_f:H^m\to H$ is multiplication by the row. It depends continuously on $f$ in the uniform norm by [(20.3.9)](#equation-transport-through-representing-measures-a-prescribed-value-at-the-center). A measurable $L^2$-valued map has jointly measurable representatives, for instance by approximation with simple functions with summable errors. $\square$

<a id="subsection-transport-through-representing-measures-a-prescribed-terminal-distribution"></a>

### (v) A prescribed terminal distribution

Take integers $4\le a_j\le b_j$, $4\mid a_j$, $a_{j+1}\ge16 b_j$, for $1\le j\le N$ with the gap condition used up to $N-1$. Let $G_j$ be Laurent polynomials of norm at most 1 on ${\mathbb T^2}$, with support

<a id="equation-transport-through-representing-measures-a-prescribed-terminal-distribution"></a>

$$
a_j/2\le -k\le2 b_j,\qquad
                    a_j/2\le l\le2 b_j .
\tag{20.3.10}
$$

 Take real $|\beta_j|\le1/4096$. Set

$$
D_0=1,\qquad D_j=\prod_{i=1}^j (1+\beta_i{\operatorname{Re}} G_i),
                 \qquad {\,d}\mu=D_N{\,d} m .
$$

 Any nonconstant term in the expansion has opposite frequency signs, determined by the last active factor. Indeed the earlier frequencies have absolute values at most $2\sum_{i<j}b_i\le 2a_j/15<a_j/4$. Thus $\mu$ represents zero.

<a id="theorem-a-prescribed-terminal-distribution"></a>

#### Theorem 20.3.3.

 The probability $\mu$ satisfies [(20.3.1)](#equation-transport-through-representing-measures) with $x=0$ and a constant independent of the polynomials, the gaps and $N$.

**Intermediate radii.** Put $r_0=0,\ r_N=1$, and $r_j=\exp(-1/b_j)$ for $0<j<N$. For a Laurent polynomial $D$ and $t>0$ let $\mathsf D_t D$ multiply the coefficient at $(k,l)$ by $t^{|k|+|l|}$. We will realize a process $X_j=r_j(\zeta_j,\eta_j)$ whose angles have density

<a id="equation-transport-through-representing-measures-a-prescribed-terminal-distribution-2"></a>

$$
W_j=\mathsf D_{1/r_j}D_j\qquad(j\ge1).
\tag{20.3.11}
$$

 In particular $W_N=D_N$. The operation in [(20.3.11)](#equation-transport-through-representing-measures-a-prescribed-terminal-distribution-2) need not preserve positivity on arbitrary inputs. Positivity here will follow from positive transition probabilities, beginning at $X_0=0$.

<a id="subsection-transport-through-representing-measures-exact-low-frequencies-in-a-finite-kernel"></a>

### (vi) Exact low frequencies in a finite kernel

Fix a step $j$. Write $\rho=r_{j-1}$, $r=r_j$, $s=\rho/r$ and $h=a_j/4$. Use the Poisson kernel

$$
\mathsf P_u(x)=\frac{1-u^2}{(1-ux)(1-u/x)}
$$

 also on the annulus $u<|x|<1/u$, where its Laurent coefficients are $u^{|k|}$. For $u=0$ it is 1. For $t=r$ or $1/r$ put $A_1=\rho t,\ A_2=\rho/t$ and form

$$
\begin{aligned}
 L_b^t(x)&=\mathsf P_\rho(tx)
             (1-(A_1 x)^b)(1-(A_2/x)^b),\\
 L^t(x)&=\frac{L_{2h}^t(x)-\rho^{2h} L_h^t(x)}{1-\rho^{2h}} .
 \end{aligned}
$$

 Geometric sums give degree $<2h$ in absolute value. For $|k|<b$, the coefficient of $L_b^t$ is $\rho^{|k|}t^k(1-\rho^{2(b-|k|)})$. Consequently

<a id="equation-transport-through-representing-measures-exact-low-frequencies-in-a-finite"></a>

$$
{\widehat{L^t}}(k)=\rho^{|k|}t^k\qquad (|k|<h).
\tag{20.3.12}
$$

 Use the coefficient 1 at zero when $\rho=0$.

**A pointwise estimate.** For $|x|=1$,

<a id="equation-transport-through-representing-measures-exact-low-frequencies-in-a-finite-2"></a>

$$
|L^t(x)|\le4\,\mathsf P_s(x).
\tag{20.3.13}
$$

 Indeed $s^h\le e^{-15/4}$ when $\rho>0$, by $s\le\exp(-1/b_{j-1}+1/b_j)$ and the gap. Also $(1-\rho^2)/(1-s^2)\le16/15$ by concavity of $1-e^{-u}$. One denominator parameter in $\mathsf P_\rho(tx)$ is $s$, the other is $v=\rho r\le s$. The quotient $|1-sx|/|1-vx|\le2$ by the triangle inequality. Bounding the remaining factors gives [(20.3.13)](#equation-transport-through-representing-measures-exact-low-frequencies-in-a-finite-2), since $(32/15)(1+e^{-15/4})^2(1+e^{-15/2})/(1-e^{-15/2})<4$. For $\rho=0$ the result holds directly.

<a id="subsection-transport-through-representing-measures-preserving-every-analytic-moment"></a>

### (vii) Preserving every analytic moment

Given the previous angles $(u,v)$ use $(z,w)$ for the new angles and write

<a id="equation-transport-through-representing-measures-preserving-every-analytic-moment"></a>

$$
\begin{aligned}
    P&=\mathsf P_s(z/u)\mathsf P_s(w/v),\\
    Q&=L^{\,r}(z/u)L^{\,1/r}(w/v),\\
    K_j(u,v;z,w)&=P+\beta_j {\operatorname{Re}}\big[Q\,G_j(rz,w/r)\big].
 \end{aligned}
\tag{20.3.14}
$$

 At the initial step take $(u,v)=(1,1)$. All these formulas concern functions on circles. Evaluation of Laurent polynomials away from circles uses the Laurent variables, so a negative power of $rz$ means its reciprocal power.

The mixed support of $G_j$ gives

$$
|G_j(rz,w/r)|\le r^{-4b_j}\le e^4 .
$$

 Indeed it is an ordinary polynomial of degree at most $2b_j$ in each of $1/z,w$, evaluated after enlarging both radii by $1/r$. The bound follows by reversing the polynomial in each variable and applying the maximum principle. By [(20.3.13)](#equation-transport-through-representing-measures-exact-low-frequencies-in-a-finite-2),

<a id="equation-transport-through-representing-measures-preserving-every-analytic-moment-2"></a>

$$
\tfrac12 P\le K_j\le 2P ,
                 \qquad 16e^4/4096<1/2.
\tag{20.3.15}
$$

 Since the absolute degrees of the two kernels in $Q$ are strictly below $a_j/2$, the added part of [(20.3.14)](#equation-transport-through-representing-measures-preserving-every-analytic-moment) has strictly mixed signs in the new variables. In particular $K_j{\,d} m$ is a probability and

<a id="equation-transport-through-representing-measures-preserving-every-analytic-moment-3"></a>

$$
\int a(rz,rw) K_j(u,v;z,w){\,d} m(z,w)
                           =a(\rho u,\rho v)\qquad(a\in A).
\tag{20.3.16}
$$

 This is the Poisson identity for the first part. For the second part no nonnegative pair of frequencies can give a constant term after multiplication.

<a id="subsection-transport-through-representing-measures-why-the-intermediate-densities-telescope"></a>

### (viii) Why the intermediate densities telescope

At the first step $P=Q=1$, so [(20.3.14)](#equation-transport-through-representing-measures-preserving-every-analytic-moment) gives exactly [(20.3.11)](#equation-transport-through-representing-measures-a-prescribed-terminal-distribution-2), by the frequency signs of $G_1$. At a later step suppose the previous density is $W_{j-1}=\mathsf D_{1/\rho}D_{j-1}$. Integrating $P$ in [(20.3.14)](#equation-transport-through-representing-measures-preserving-every-analytic-moment) against this density yields $\mathsf D_{1/r}D_{j-1}$, since $s/\rho=1/r$.

Every frequency of $D_{j-1}$ is below $a_j/4=h$ in absolute value in both coordinates. Consequently [(20.3.12)](#equation-transport-through-representing-measures-exact-low-frequencies-in-a-finite) gives the exact identity

$$
\int Q\,W_{j-1}(u,v){\,d} m(u,v)=D_{j-1}(rz,w/r).
$$

 Indeed the factors $\rho^{|k|+|l|}$ cancel those of $\mathsf D_{1/\rho}$, leaving $r^{k-l}$. All monomials of $D_{j-1}G_j$ have negative first and positive second frequency by [(20.3.10)](#equation-transport-through-representing-measures-a-prescribed-terminal-distribution) and the gaps. On these frequencies $r^{k-l}=r^{-|k|-|l|}$. It follows that the integral of the second part of [(20.3.14)](#equation-transport-through-representing-measures-preserving-every-analytic-moment) is

$$
\beta_j\mathsf D_{1/r}(D_{j-1}{\operatorname{Re}} G_j),
$$

 where $\mathsf D_{1/r}$ commutes with conjugation. Adding the two parts proves [(20.3.11)](#equation-transport-through-representing-measures-a-prescribed-terminal-distribution-2) by induction.

**Using [Theorem 20.3.2](#theorem-a-sufficient-analytic-transition-rule).** For a fixed parent take a product $\psi$ of disk automorphisms sending zero to $(su,sv)$. Then $\psi$ takes Haar probability to $P{\,d} m$. Use the map $\phi=r\psi$ and density $W=(K_j/P)\circ\psi$ in [(20.3.4)](#equation-transport-through-representing-measures-a-sequence-of-random-points-3). The bounds follow from [(20.3.15)](#equation-transport-through-representing-measures-preserving-every-analytic-moment-2). For the means, $K_j{\,d} m$ represents $(su,sv)$ on the unit bidisk by the same mixed frequency argument as [(20.3.16)](#equation-transport-through-representing-measures-preserving-every-analytic-moment-3). Test it against $b\circ\psi^{-1}$, $b\in A$. This proves [(20.3.4)](#equation-transport-through-representing-measures-a-sequence-of-random-points-3). These choices depend measurably on the parent. [Theorem 20.3.1](#theorem-division-along-an-adapted-sequence-of-columns) and [Theorem 20.3.2](#theorem-a-sufficient-analytic-transition-rule) now prove [Theorem 20.3.3](#theorem-a-prescribed-terminal-distribution). $\square$

<a id="subsection-transport-through-representing-measures-a-family-of-annihilating-measures"></a>

### (ix) A family of annihilating measures

For a complex measure $\sigma$ on ${\mathbb T^2}$, write $\sigma\perp A$ if $\int a{\,d}\sigma=0$ for all $a\in A$. Use this notation componentwise for vector measures, with total variation computed in Euclidean norm.

<a id="corollary-a-family-of-annihilating-measures"></a>

#### Corollary 20.3.4.

 Suppose $\mu_1,\mu_2$ are terminal laws on ${\mathbb T^2}$ from [Theorem 20.3.2](#theorem-a-sufficient-analytic-transition-rule) with the same initial point $x$. For each $a\in A$ the measure $\sigma=a(\mu_1-\mu_2)$ admits a vector measure $Y$ satisfying

<a id="equation-transport-through-representing-measures-a-family-of-annihilating-measures"></a>

$$
FY=\sigma,\quad Y\perp A,\quad
       \left\|Y\right\|_{\rm TV}\le C_\delta\left(
                 \left\|a\right\|_{L^2(\mu_1)}+\left\|a\right\|_{L^2(\mu_2)}\right).
\tag{20.3.17}
$$

 For absolutely continuous laws the column has a density. For a single law, the corresponding statement holds with $\sigma=a\mu_1$ if $a(x)=0$.

Take the columns $Z_1,Z_2$ of [(20.3.1)](#equation-transport-through-representing-measures) and set $Y=a Z_1\mu_1-a Z_2\mu_2$. The equation and the vanishing moments follow from [(20.3.1)](#equation-transport-through-representing-measures), since the right sides at $x$ agree for every product of $a$ and a test. The norm estimate follows by Cauchy–Schwarz and $\left\|Z_i\right\|_{L^2(\mu_i)}\le C_\delta$. The one-law version follows in the same way. $\square$

In particular take $x=0$, $a=1$, $\mu_2=m$ and $\mu_1=\mu$ of [Theorem 20.3.3](#theorem-a-prescribed-terminal-distribution). For every $B\in C({\mathbb T^2})$ we obtain

<a id="equation-transport-through-representing-measures-a-family-of-annihilating-measures-2"></a>

$$
{\left|\int B{\,d}(\mu-m)\right|}\le C_\delta\,
                   \operatorname{dist}_{C({\mathbb T^2};\mathbb C^m)}(F^{\mathsf T} B,A^m).
\tag{20.3.18}
$$

 Indeed integrate against $Y$ after subtracting an arbitrary analytic column. This estimate tests all continuous symbols, without any small-variance requirement on the symbol.

<a id="subsection-transport-through-representing-measures-a-lower-bound-for-the-earlier-costs"></a>

### (x) A lower bound for the earlier costs

Use $N=n\ge2$, $a_j=16^{2+(j-1)n}$ and $b_j=16^{1+jn}$. For $1\le i\le n$ put

$$
X_{ji}=\bar z^{a_j16^{i-1}}w^{b_j16^{1-i}},\qquad
       B=\frac1n\sum_{j,i}X_{ji}.
$$

 Here $X_{ji}$ denotes a monomial, separate from the process $X_j$. With $v=n^{-1/2},\ u=\sqrt{1-v^2}$, let

$$
G_j=\left[\prod_{i=1}^n
               \begin{pmatrix}u&vX_{ji}\\-v\bar X_{ji}&u\end{pmatrix}
                    \right]_{12}.
$$

 Unitarity gives ${\left\|G_j\right\|_{\infty}}\le1$. The odd alternating words have first frequency dominated by the last index and second frequency dominated by the first index. As the smaller powers sum to less than $1/15$ of the largest, [(20.3.10)](#equation-transport-through-representing-measures-a-prescribed-terminal-distribution) holds. Take all $\beta_j=\beta=1/4096$ in [Theorem 20.3.3](#theorem-a-prescribed-terminal-distribution). The coefficient of $X_{ji}$ in $G_j$ is $vu^{n-1}$. There are no other contributions to its pairing with the density, by uniqueness of sums of the powers with these small signed digits. Thus

<a id="equation-transport-through-representing-measures-a-lower-bound-for-the-earlier"></a>

$$
\int B{\,d}(\mu-m)=\frac{\beta\sqrt n}{2}(1-1/n)^{(n-1)/2}
                               \ge\frac{\beta\sqrt n}{2\sqrt e}.
\tag{20.3.19}
$$

 This $B$ is precisely $V_n$ from [§22.6(viii)](fourier-projections-and-rectangles.md#subsection-hankel-forms-and-analytic-disks-many-blocks-with-bounded-square-sum). By [(22.6.1)](fourier-projections-and-rectangles.md#equation-hankel-forms-and-analytic-disks) there, all unit disk tests and all unit tests of the Hankel factorization have bounded pairing with $B$, uniformly in $n$. Thus [(20.3.19)](#equation-transport-through-representing-measures-a-lower-bound-for-the-earlier) requires cost at least $c\sqrt n$ for decomposing $\mu-m$ by those tests, even allowing weak-star limits. Yet [(20.3.17)](#equation-transport-through-representing-measures-a-family-of-annihilating-measures) gives division at bounded cost for the whole measure.

<a id="subsection-transport-through-representing-measures-an-implication-for-the-two-entry-problem"></a>

### (xi) An implication for the two-entry problem

For a polynomial pair $F$ satisfying the hypotheses in [§20.3](#section-transport-through-representing-measures), suppose every $\sigma\perp A$ of variation one has $FY=\sigma,\ Y\perp A,\ \left\|Y\right\|_{\rm TV}\le C_\delta$. Then the uniform bidisk corona estimate for pairs follows.

Indeed take an arbitrary solution $G\in A^2$ of $FG=1$, available since every character of $A$ is evaluation on the closed bidisk. On ${\mathbb T^2}$, write

$$
p=F^*/|F|^2,\qquad J=(-f_2,f_1)^{\mathsf T},
                  \qquad G=p+J b ,
$$

 where $b$ is continuous. By the tested equation and annihilation,

$$
0=\int\det(G,{\,d} Y)
         =\int\det(p,{\,d} Y)-\int b{\,d}\sigma .
$$

 Hence $\operatorname{dist}_{C({\mathbb T^2})}(b,A)\le C_\delta/\delta$ by duality. Subtracting $J$ times an approximant from $G$ gives a solution of uniformly bounded norm on ${\mathbb T^2}$, hence on the bidisk. Dilation, polynomial approximation and normal limits give the same assertion for general bounded analytic data, after a fixed relaxation of the bounds.

**The gap.** Equation [(20.3.17)](#equation-transport-through-representing-measures-a-family-of-annihilating-measures) controls certain annihilating measures through the costs of their representations. Those costs may exceed total variation. No uniform decomposition of arbitrary $\sigma$ into such measures has been established here. The difference matters even if the class of transitions is enlarged. For instance [(20.3.1)](#equation-transport-through-representing-measures) alone for all representing probabilities would still require an argument handling the phase and norm of a general annihilating measure in this approach.

The construction in [§20.3(ii)](#subsection-transport-through-representing-measures-the-correction-as-an-exterior-product)–[§20.3(v)](#subsection-transport-through-representing-measures-a-prescribed-terminal-distribution) uses conditional analytic moments and square summability of the changes of $F$. It leaves the full problem, including its form with the fixed singular generator of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices), open.

<a id="section-analytic-moments-along-successive-transitions"></a>

## 20.4. Analytic moments along successive transitions

Analyticity of the row along the process permits a direct estimate. The gap is required on the whole bidisk at each step for almost every history. A bound just at the sampled points would lose the disk estimates used in the argument.

We strengthen the $L^2$ result of [§20.3](#section-transport-through-representing-measures). In a finite process let $F_j$ be a row of length $m$, with $\delta\le |F_j|\le1$. At each step, given the past, the row varies analytically on a new bidisk, retaining the bounds throughout that bidisk. The next point has a density between $1/2$ and 2 relative to Haar probability on the distinguished boundary, preserving analytic means.

**Result.** There is a measurable column $Z$ on the final probability space such that

<a id="equation-analytic-moments-along-successive-transitions"></a>

$$
\boxed{\quad F_N Z=1,\qquad |Z|\le C_{\delta,m},\qquad
                      {\mathbb E}(a_N Z)=a_0\, F_0^*/|F_0|^2 .\quad}
\tag{20.4.1}
$$

 The last condition holds simultaneously for all bounded scalar processes $a$ analytic at each step, as defined in [§20.4(i)](#subsection-analytic-moments-along-successive-transitions-analyticity-along-the-process). The bound is independent of the number of steps. Analyticity of the column itself is a separate question.

**Method.** We test the equation with a row $\alpha$ analytic at each step. A local analytic lifting controls the change in the scalar pairing by a quantity quadratic on small changes and linear on large changes. The sum of these quantities for $\alpha\wedge F$ is controlled by its terminal first moment.

**Application.** One obtains $L^1$ boundary division for all the analytic multiples of the mixed products of densities in [§20.3](#section-transport-through-representing-measures). A quantitative decomposition question for general complex measures remains.

<a id="subsection-analytic-moments-along-successive-transitions-analyticity-along-the-process"></a>

### (i) Analyticity along the process

Write $A=A({\mathbb D^2})$ for the bidisk algebra and $dm$ for normalized Haar measure on ${\mathbb T^2}$, or on a single circle when indicated. Consider $N$ successive samples $\xi_j\in{\mathbb T^2}$, with the natural filtration $\mathcal F_j$ and trivial $\mathcal F_0$. Write $\mathbb E_j$ for conditional expectation. Given the past, the next sample has a measurable density $W_j$ satisfying

<a id="equation-analytic-moments-along-successive-transitions-analyticity-along-the-process"></a>

$$
c\le W_j\le C,\qquad
               \int b W_j{\,d} m=b(0)\quad(b\in A) .
\tag{20.4.2}
$$

 Here $c>0,\ C<\infty$ are fixed. Constants below may depend on them, along with $m,\delta$.

Call a bounded scalar process analytic if its initial value is constant and, given the past, $a_j=b(\xi_j)$ with $b\in A,\ b(0)=a_{j-1}$, allowing measurable dependence of $b$ on the past. Use this definition entrywise for vectors. The terminal values form an algebra $\mathcal B$, since the processes are martingales by [(20.4.2)](#equation-analytic-moments-along-successive-transitions-analyticity-along-the-process) and multiplication preserves the defining condition. We use equality almost surely.

<a id="theorem-analyticity-along-the-process"></a>

#### Theorem 20.4.1.

 Suppose $F$ is analytic in this sense. Require that the row at the start, and the analytic row on the whole closed bidisk at each step for almost every past, have norm between $\delta$ and 1. Then [(20.4.1)](#equation-analytic-moments-along-successive-transitions) holds.

For a row $f$ with these bounds write $p(f)=f^*/|f|^2$. Put $p_j=p(F_j)$. We will prove the following inequality for every analytic row $\alpha$ of the same length:

<a id="equation-analytic-moments-along-successive-transitions-analyticity-along-the-process-2"></a>

$$
\boxed{\quad
       |{\mathbb E}(\alpha_N p_N)-\alpha_0 p_0|
                   \le K\,{\mathbb E}|\alpha_N\wedge F_N| .\quad}
\tag{20.4.3}
$$

 Exterior powers have the Hilbert norm in the usual orthonormal basis. Norms of vectors are Euclidean.

<a id="subsection-analytic-moments-along-successive-transitions-a-single-bounded-column-for-all-tests"></a>

### (ii) A single bounded column for all tests

Here is why [(20.4.3)](#equation-analytic-moments-along-successive-transitions-analyticity-along-the-process-2) suffices. Define a functional on the subspace of $L^1$ of exterior two-forms consisting of $\alpha_N\wedge F_N$, with $\alpha_N\in\mathcal B^m$, by the rule

$$
\alpha_N\wedge F_N
         \ \longmapsto\ \alpha_0p_0-{\mathbb E}(\alpha_N p_N).
$$

 It is well defined and has norm at most $K$ by [(20.4.3)](#equation-analytic-moments-along-successive-transitions-analyticity-along-the-process-2). The Hahn–Banach theorem and $L^1$ duality give a bounded bivector $B$, $|B|\le K$, representing this functional by bilinear evaluation and expectation. Define $Z$ by

$$
u Z=u p_N+(u\wedge F_N)(B)
                              \quad\text{for every row }u .
$$

 It is a measurable column of norm at most $1/\delta+K$. Putting $u=F_N$ gives $F_N Z=1$. For $u=\alpha_N$ take expectations and use the defining functional. In particular, using $a_N$ in a single coordinate gives the moment equations in [(20.4.1)](#equation-analytic-moments-along-successive-transitions).

**The quantity to be summed.** For $t>0$ and vectors $v$, write

$$
\Theta_t(v)=\min\{|v|,\ |v|^2/t\},\qquad \Theta_0(v)=|v|.
$$

 We use the estimates, with absolute constants,

<a id="equation-analytic-moments-along-successive-transitions-a-single-bounded-column-for-all"></a>

$$
\begin{aligned}
   \Theta_t(u+v)&\le4(\Theta_t(u)+\Theta_t(v)),\\
   |v|s&\le C\big(\Theta_t(v)+t s^2\big)\qquad(0\le s\le2).
  \end{aligned}
\tag{20.4.4}
$$

 For the first, double the larger norm and use monotonicity. For the second, use the linear bound if $|v|\ge t$, and the elementary inequality on a product of two numbers otherwise. Both hold also at $t=0$. Constants inside $\Theta_t$ can be moved outside at cost at most the larger of a constant and its square.

<a id="subsection-analytic-moments-along-successive-transitions-matching-an-exterior-product"></a>

### (iii) Matching an exterior product

Let $f,\alpha\in A^m$ be rows with $\delta\le|f|\le1$ and $Q=\alpha\wedge f$. We need a row $b$ with analytic $H^1$ components such that

<a id="equation-analytic-moments-along-successive-transitions-matching-an-exterior-product"></a>

$$
b\wedge f=Q,\qquad
        \int\Theta_t(b){\,d} m\le C_{\delta,m}\int\Theta_t(Q){\,d} m
                         \qquad(t\ge0).
\tag{20.4.5}
$$

 The same $b$ works for all $t$. We use the following boundary lemma, proved in [§22.1(iv)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-two-one-variable-inverses). Let ${\mathcal Z},{\mathcal W}$ denote the bounded functions analytic in the first or second variable, respectively. There exist columns $H_z\in\mathcal Z^m$, $H_w\in\mathcal W^m$ and a bounded bivector $P$, with bounds depending only on $\delta,m$, such that

<a id="equation-analytic-moments-along-successive-transitions-matching-an-exterior-product-2"></a>

$$
fH_z=fH_w=1,\qquad
    H_w-H_z=\iota_f P,\qquad
                {\widehat{P}}(k,l)=0\quad(k<0,\ l<0).
\tag{20.4.6}
$$

 Here $\iota_f(v\wedge w)=(fv)w-(fw)v$.

Form the two rows $b_z=\alpha-(\alpha H_z)f,\ b_w=\alpha-(\alpha H_w)f$. The first is analytic in the first variable, the second in the second. They satisfy

$$
b_z\wedge f=b_w\wedge f=Q,\qquad
    |b_z|+|b_w|\le C|Q|,\qquad b_w-b_z=Q(P)f .
$$

 Indeed $b_z v=Q(v,H_z)$, and $\alpha(\iota_f P)=-Q(P)$. It suffices to write $Q(P)=U+V$, with $U$ analytic in the first variable, $V$ in the second, and the bound of [(20.4.5)](#equation-analytic-moments-along-successive-transitions-matching-an-exterior-product) on both. Then

$$
b=b_z+Uf=b_w-Vf
$$

 has both analyticity conditions and satisfies [(20.4.5)](#equation-analytic-moments-along-successive-transitions-matching-an-exterior-product) by [(20.4.4)](#equation-analytic-moments-along-successive-transitions-a-single-bounded-column-for-all). For the splitting we work componentwise.

<a id="subsection-analytic-moments-along-successive-transitions-two-square-sums-on-the-circle"></a>

### (iv) Two square sums on the circle

We prove the splitting, including the estimate at intermediate $t$. The $H^1$ part uses the argument of [§10.3(xii)](cofactors-and-the-analytic-correction.md#subsection-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target).

Let $S_L$ on one circle have multiplier $\chi(n/L)$, where $\chi$ is smooth, even, one on $[-1,1]$ and zero outside $(-2,2)$. Put $L=1,2,4,\ldots$ and write $D_L$ for any fixed smooth multiplier $d(n/L)$ supported away from zero with compact support. For $\gamma>0$ fixed,

<a id="equation-analytic-moments-along-successive-transitions-two-square-sums-on-the-circle"></a>

$$
\begin{aligned}
     \sum_L\left\|D_L g\right\|_2^2&\le C\left\|g\right\|_2^2,\\
     \sum_L\int |S_{\gamma L}g|^2 |D_L k|^2{\,d} m
                  &\le C_\gamma\left\|g\right\|_2^2\left\|k\right\|_{\infty}^2 .
 \end{aligned}
\tag{20.4.7}
$$

 The second also holds with $|D_L k|$ replaced by $\eta_L*|D_L k|$, where $\eta_L(x)=L(1+L|x|)^{-4}$ in normalized angles.

The first follows by bounded overlap. Smooth kernels above are bounded by $C\eta_L$, by summation by parts four times and the elementary $O(L)$ bound. For an arc $I$,

$$
\sum_{L^{-1}\le |I|}\int_I |D_L k|^2{\,d} m
                    \le C |I|\left\|k\right\|_{\infty}^2.
$$

 Use the first sum on $k\mathbf1_{2I}$. The rest is bounded pointwise on $I$ by $C(L|I|)^{-3}{\left\|k\right\|_{\infty}}$. For the convolved version dominate the square by $C\eta_L*|D_L k|^2$, using the arc bound on $2I$ and the same kernel tail outside $2I$. Finally $|S_{\gamma L}g(x)|\le C_\gamma{\mathcal M} g(y)$ whenever $|x-y|\le1/L$, by summing the kernel on doubled arcs. Here ${\mathcal M}$ is the arc maximal function. Sum the arc estimates over the components of $\{{\mathcal M} g>s/C_\gamma\}$ and integrate against $2s{\,d} s$. The $L^2$ maximal inequality proves [(20.4.7)](#equation-analytic-moments-along-successive-transitions-two-square-sums-on-the-circle).

<a id="subsection-analytic-moments-along-successive-transitions-one-operator-for-two-endpoint-estimates"></a>

### (v) One operator for two endpoint estimates

Let $\Delta_L$ have multiplier $\mathbf1_{\{n<0\}}(\chi(n/L)-\chi(2n/L))$. For a bounded $k$ on the circle use

$$
T_k a=\sum_L(S_{2L}a)\Delta_L k .
$$

 We claim

<a id="equation-analytic-moments-along-successive-transitions-one-operator-for-two-endpoint-estimates"></a>

$$
\left\|T_k a\right\|_p\le C{\left\|k\right\|_{\infty}}\left\|a\right\|_p
                              \qquad(a\in H^p,\ p=1,2).
\tag{20.4.8}
$$

 We first estimate finite sums. Write $A_L=S_{L/32}$, $B_L=S_{4L}$, $E_L=B_L-A_L$.

For $p=2$, the part with $A_L a$ in place of $S_{2L}a$ has bounded overlap of output frequencies and is bounded by [(20.4.7)](#equation-analytic-moments-along-successive-transitions-two-square-sums-on-the-circle). Pair the remaining sum with $g\in L^2$ bilinearly. It only uses $S_{8L}g$, since the absolute output frequencies are at most $6L$. Apply Cauchy–Schwarz to $(S_{2L}-A_L)a$ and $(S_{8L}g)\Delta_L k$ and use both estimates [(20.4.7)](#equation-analytic-moments-along-successive-transitions-two-square-sums-on-the-circle).

For $p=1$ write $a=bc$ by disk factorization, $\left\|b\right\|_2\left\|c\right\|_2=\left\|a\right\|_1$. Nonnegative frequencies give exactly

$$
S_{2L}(bc)=(A_L b)(A_L c)+
        S_{2L}\big((E_L b)(B_L c)+(A_L b)(E_L c)\big).
$$

 For the first term pair against $g\in L^\infty$. Only frequencies of $g$ in $[3L/8,2L]$ occur, so insert a smooth cutoff $\widetilde D_L$ equal to one there, supported on $[L/4,3L]$. Apply [(20.4.7)](#equation-analytic-moments-along-successive-transitions-two-square-sums-on-the-circle) to the two factors $(A_L b)\Delta_L k,\ (A_L c)\widetilde D_L g$. For the term with $E_L b$ sum absolute integrals, bounded by

$$
C\sum_L\int|E_L b|\,|B_L c|(\eta_L*|\Delta_L k|){\,d} m
                      \le C\left\|b\right\|_2\left\|c\right\|_2{\left\|k\right\|_{\infty}}
$$

 by [(20.4.7)](#equation-analytic-moments-along-successive-transitions-two-square-sums-on-the-circle). The last term uses the same argument with $A_L b$. For polynomials the late terms sum in $L^2$ by telescoping, and density proves [(20.4.8)](#equation-analytic-moments-along-successive-transitions-one-operator-for-two-endpoint-estimates). $\square$

<a id="subsection-analytic-moments-along-successive-transitions-a-cutoff-preserving-one-analytic-direction"></a>

### (vi) A cutoff preserving one analytic direction

For $t>0$, $a\in H^\infty({\mathbb D})$, let $H$ be analytic with real part the Poisson extension of $\max(1,|a|/t)$ and real value at zero. Take $\phi=1/H$, so $|\phi|\le1$ and $|a\phi|\le\min(|a|,t)$ on the circle. Also

$$
\left\|1-\phi\right\|_2^2\le 2(1-\phi(0))
               \le (2/t)\int_{\{|a|>t\}}|a|{\,d} m .
$$

 Thus $a_2=a\phi,\ a_1=a(1-\phi)$ satisfy

$$
\left\|a_1\right\|_1+t^{-1}\left\|a_2\right\|_2^2
                               \le C\int\Theta_t(a){\,d} m.
$$

 For the first norm use the trivial bound on $|a|>t$ and Cauchy–Schwarz on the complement with the preceding estimate. Both pieces are analytic. By [(20.4.4)](#equation-analytic-moments-along-successive-transitions-a-single-bounded-column-for-all) and [(20.4.8)](#equation-analytic-moments-along-successive-transitions-one-operator-for-two-endpoint-estimates), for ${\left\|k\right\|_{\infty}}\le1$,

<a id="equation-analytic-moments-along-successive-transitions-a-cutoff-preserving-one-analytic-direction"></a>

$$
\int\Theta_t(T_k a){\,d} m
            \le4\left(\left\|T_k a_1\right\|_1+t^{-1}\left\|T_k a_2\right\|_2^2\right)
            \le C\int\Theta_t(a){\,d} m .
\tag{20.4.9}
$$

 At $t=0$ use [(20.4.8)](#equation-analytic-moments-along-successive-transitions-one-operator-for-two-endpoint-estimates) directly.

For a scalar entry $a$ of $Q$ and the corresponding $k$ of $P$, apply the operator in the first variable for fixed boundary $w$. Set $V=T_k a,\ U=ak-V$. Every negative first frequency of $ak$ is matched, since $\Delta_L k$ has frequencies of modulus at most $2L$ and $S_{2L}$ retains all nonnegative frequencies up to $2L$. Each term of $V$ is analytic in $w$ by [(20.4.6)](#equation-analytic-moments-along-successive-transitions-matching-an-exterior-product-2). These claims pass by $L^2$ convergence using [(20.4.8)](#equation-analytic-moments-along-successive-transitions-one-operator-for-two-endpoint-estimates), first for polynomial inputs. Integrate [(20.4.9)](#equation-analytic-moments-along-successive-transitions-a-cutoff-preserving-one-analytic-direction) in $w$ and sum over the finitely many entries after rescaling $k$. This proves the splitting and [(20.4.5)](#equation-analytic-moments-along-successive-transitions-matching-an-exterior-product). $\square$

<a id="subsection-analytic-moments-along-successive-transitions-estimating-the-change-of-the-pairing"></a>

### (vii) Estimating the change of the pairing

Fix the past and write $f,\alpha\in A^m$ for the new rows, $f_0,\alpha_0$ for their center values, and $E$ for the next average against $W{\,d} m$ in [(20.4.2)](#equation-analytic-moments-along-successive-transitions-analyticity-along-the-process). Use $p=p(f),\ p_0=p(f_0)$ and

$$
R=\alpha\wedge f,\quad t=|R_0|,\quad
      d=\alpha_0-(\alpha_0 p_0)f_0,\quad
                     Q=(\alpha-d)\wedge f .
$$

 Then $|d|\le t/\delta$ by orthogonal projection, $Q(0)=0$, and $Q=R-R_0-d\wedge(f-f_0)$. Consequently [(20.4.4)](#equation-analytic-moments-along-successive-transitions-a-single-bounded-column-for-all) gives

<a id="equation-analytic-moments-along-successive-transitions-estimating-the-change-of-the-pairing"></a>

$$
\Theta_t(Q)\le C_\delta\big(
                   \Theta_t(R-R_0)+t|f-f_0|^2\big).
\tag{20.4.10}
$$

 At $t=0$ the second term vanishes and $Q=R$.

Take $b$ from [(20.4.5)](#equation-analytic-moments-along-successive-transitions-matching-an-exterior-product) for $\alpha-d$. Then $\alpha-d-b=g f$ for a scalar analytic $H^1$ function $g$. Indeed multiply by any bidisk algebra inverse of $f$ to get $g$, using $(\alpha-d-b)\wedge f=0$. Such an inverse exists by the description of the characters of $A$. No bound on it is used. The mean identity [(20.4.2)](#equation-analytic-moments-along-successive-transitions-analyticity-along-the-process) extends to $H^1$ by boundedness of the density and polynomial approximation. It applies to $b$ entrywise and to $g$. Hence

$$
E(\alpha p)-\alpha_0p_0=E[(d+b)(p-p_0)].
$$

 For $d$ use $|E(p-p_0)|\le C_\delta E|f-f_0|^2$ by real Taylor expansion and $E f=f_0$. For $b$ use $|p-p_0|\le C_\delta|f-f_0|$ and [(20.4.4)](#equation-analytic-moments-along-successive-transitions-a-single-bounded-column-for-all), then [(20.4.5)](#equation-analytic-moments-along-successive-transitions-matching-an-exterior-product) with both density bounds and [(20.4.10)](#equation-analytic-moments-along-successive-transitions-estimating-the-change-of-the-pairing). We obtain

<a id="equation-analytic-moments-along-successive-transitions-estimating-the-change-of-the-pairing-2"></a>

$$
\boxed{\quad |E(\alpha p)-\alpha_0p_0|
       \le C'\big(E\Theta_t(R-R_0)+t E|f-f_0|^2\big).\quad}
\tag{20.4.11}
$$

 Only the inequality is used conditionally, so the auxiliary functions chosen in this proof need no joint selection.

<a id="subsection-analytic-moments-along-successive-transitions-paying-for-a-change-by-the-norm-increase"></a>

### (viii) Paying for a change by the norm increase

We prove for every vector $R$ in the bidisk algebra and every density [(20.4.2)](#equation-analytic-moments-along-successive-transitions-analyticity-along-the-process) that

<a id="equation-analytic-moments-along-successive-transitions-paying-for-a-change-by-the"></a>

$$
E\Theta_{|R_0|}(R-R_0)
                           \le C'(E|R|-|R_0|),\quad R_0=R(0).
\tag{20.4.12}
$$

 First take one Haar circle and a bounded scalar analytic $a$ there with mean $a_0$, $t=|a_0|$, $L=\int|a|{\,d} m$. If $L\ge2t$, use $L+t\le3(L-t)$. Otherwise use disk factorization $a=bc$ with $\left\|b\right\|_2^2=\left\|c\right\|_2^2=L$. Then

$$
\left\|b-b_0\right\|_2^2+\left\|c-c_0\right\|_2^2
               =2L-|b_0|^2-|c_0|^2\le2(L-t).
$$

 Expand $a-a_0$ into $b_0(c-c_0)+c_0(b-b_0)+(b-b_0)(c-c_0)$. In $\Theta_t$ use the quadratic bound on the first two terms, since $|b_0|^2,|c_0|^2\le L<2t$, and the linear bound on the product. This proves the scalar result.

For vectors one may use the same factorization $R=bc$ with $b$ scalar and $c$ a vector. For a nonzero vector take $b$ outer with modulus $|R|^{1/2}$. The components of $c=R/b$ are in $H^2$ by the Smirnov theorem since their boundary values are square integrable. The logarithm for the outer function is integrable by a nonzero component and the upper bound. Now $\left\|b\right\|_2^2=\left\|c\right\|_2^2=\int |R|{\,d} m$ and the same proof works with $|c_0|$ the vector norm. The identically zero case is immediate.

<a id="subsection-analytic-moments-along-successive-transitions-two-successive-circle-means"></a>

### (ix) Two successive circle means

For vectors $x,y,z$ we use

<a id="equation-analytic-moments-along-successive-transitions-two-successive-circle-means"></a>

$$
\Theta_{|x|}(z-x)
            \le C\big(\Theta_{|x|}(y-x)+\Theta_{|y|}(z-y)\big).
\tag{20.4.13}
$$

 If $|y|\le2|x|$, use [(20.4.4)](#equation-analytic-moments-along-successive-transitions-a-single-bounded-column-for-all) and comparison of denominators. If $|y|>2|x|$, the first term on the right equals $|y-x|\ge|y|/2$. It absorbs a change $|z-y|\le|y|$ up to an absolute factor. For a larger change the second term is linear. These cases include zero denominators with the convention in [§20.4(ii)](#subsection-analytic-moments-along-successive-transitions-a-single-bounded-column-for-all-tests).

Apply [(20.4.13)](#equation-analytic-moments-along-successive-transitions-two-successive-circle-means) to $R(0,0), R(z,0), R(z,w)$. Use the circle inequality in $w$ and then in $z$ to get

$$
\int\Theta_{|R_0|}(R-R_0){\,d} m
                      \le C\left(\int |R|{\,d} m-|R_0|\right)
$$

 on the product Haar torus. To pass to [(20.4.2)](#equation-analytic-moments-along-successive-transitions-analyticity-along-the-process), take a real linear functional $\ell$ of norm at most one attaining $\ell(R_0)=|R_0|$. Then

$$
E|R|-|R_0|=E(|R|-\ell(R))
           \ge c\int (|R|-\ell(R)){\,d} m
           =c\left(\int|R|{\,d} m-|R_0|\right) .
$$

 The upper density bound controls the left side of [(20.4.12)](#equation-analytic-moments-along-successive-transitions-paying-for-a-change-by-the). This proves [(20.4.12)](#equation-analytic-moments-along-successive-transitions-paying-for-a-change-by-the). $\square$

**Summing.** For any bounded analytic process $R_j$ as in [§20.4(i)](#subsection-analytic-moments-along-successive-transitions-analyticity-along-the-process), write $\Delta R_j=R_j-R_{j-1}$. Taking conditional estimates [(20.4.12)](#equation-analytic-moments-along-successive-transitions-paying-for-a-change-by-the) and telescoping gives

<a id="equation-analytic-moments-along-successive-transitions-two-successive-circle-means-2"></a>

$$
\sum_{j=1}^N{\mathbb E}\Theta_{|R_{j-1}|}(\Delta R_j)
                                \le C'{\mathbb E} |R_N| .
\tag{20.4.14}
$$

 We will also use a first-moment maximal estimate. We include a proof to specify the dependence on [(20.4.14)](#equation-analytic-moments-along-successive-transitions-two-successive-circle-means-2).

<a id="subsection-analytic-moments-along-successive-transitions-a-first-moment-maximal-inequality"></a>

### (x) A first-moment maximal inequality

Let $S_j=\max_{i\le j}|R_i|$. We claim

<a id="equation-analytic-moments-along-successive-transitions-a-first-moment-maximal-inequality"></a>

$$
{\mathbb E} S_N\le C''{\mathbb E}|R_N|.
\tag{20.4.15}
$$

 Split each $\Delta R_j$ into $u_j$ on $\{|\Delta R_j|>|R_{j-1}|\}$ and $v_j$ on its complement. Center both conditionally, denoting the results by $u'_j,v'_j$. They sum to $\Delta R_j$. By [(20.4.14)](#equation-analytic-moments-along-successive-transitions-two-successive-circle-means-2),

$$
\sum_j{\mathbb E}|u'_j|\le2\sum_j{\mathbb E}|u_j|\le C{\mathbb E}|R_N|,
      \qquad
   \sum_j{\mathbb E}\,\frac{|v'_j|^2}{S_{j-1}}
         \le\sum_j{\mathbb E}\,\frac{|v_j|^2}{S_{j-1}}\le C{\mathbb E}|R_N| .
$$

 On the event $S_{j-1}=0$ the small part and its conditional mean are zero. Use value zero there for the quotients.

The martingale $T_k=\sum_{j\le k}v'_j/\sqrt{S_{j-1}}$ has ${\mathbb E}\max_k|T_k|^2\le C{\mathbb E}|R_N|$ by orthogonality and the $L^2$ maximal inequality. By summation by parts with nondecreasing coefficients,

$$
\max_k\left|\sum_{j\le k}v'_j\right|
                       \le2\sqrt{S_N}\max_k|T_k| .
$$

 Using Cauchy–Schwarz and $|R_0|\le{\mathbb E}|R_N|$, we get

$$
{\mathbb E} S_N\le C{\mathbb E}|R_N|
                        +C\sqrt{{\mathbb E} S_N}\sqrt{{\mathbb E}|R_N|}.
$$

 Absorb half of the left side to prove [(20.4.15)](#equation-analytic-moments-along-successive-transitions-a-first-moment-maximal-inequality). $\square$

The constants in [(20.4.14)](#equation-analytic-moments-along-successive-transitions-two-successive-circle-means-2)–[(20.4.15)](#equation-analytic-moments-along-successive-transitions-a-first-moment-maximal-inequality) use just the two bounds in [(20.4.2)](#equation-analytic-moments-along-successive-transitions-analyticity-along-the-process). In particular no Jensen property is assumed for the conditional laws. Positivity of the norm defect in the change of law was enough.

<a id="subsection-analytic-moments-along-successive-transitions-the-energy-of-the-row"></a>

### (xi) The energy of the row

For the rows $F,\alpha$ define

$$
R_j=\alpha_j\wedge F_j,\qquad
                  e_j=\mathbb E_{j-1}|F_j-F_{j-1}|^2 .
$$

 The $R_j$'s form an analytic process. The conditional energy identity for $F$ is

<a id="equation-analytic-moments-along-successive-transitions-the-energy-of-the-row"></a>

$$
\mathbb E_i\sum_{j>i} e_j
                  =\mathbb E_i|F_N|^2-|F_i|^2\le1 .
\tag{20.4.16}
$$

 It follows just by expanding the squares using the martingale property and telescoping.

For each $s>0$ take the first $i$ with $|R_i|>s$, using $+\infty$ if none. Applying [(20.4.16)](#equation-analytic-moments-along-successive-transitions-the-energy-of-the-row) on each event where that first time is $i$, we get

$$
{\mathbb E}\sum_{j=1}^N \mathbf1_{\{|R_{j-1}|>s\}} e_j
                                      \le{\mathbb P}(S_N>s).
$$

 Integrating with respect to $s$ and using [(20.4.15)](#equation-analytic-moments-along-successive-transitions-a-first-moment-maximal-inequality) gives

<a id="equation-analytic-moments-along-successive-transitions-the-energy-of-the-row-2"></a>

$$
\sum_{j=1}^N {\mathbb E}(|R_{j-1}|e_j)
                           \le {\mathbb E} S_N\le C{\mathbb E}|R_N|.
\tag{20.4.17}
$$

 Take the conditional inequality [(20.4.11)](#equation-analytic-moments-along-successive-transitions-estimating-the-change-of-the-pairing-2) at each step, and sum the expectations. The two terms on the right are controlled by [(20.4.14)](#equation-analytic-moments-along-successive-transitions-two-successive-circle-means-2) and [(20.4.17)](#equation-analytic-moments-along-successive-transitions-the-energy-of-the-row-2), respectively. Consequently

$$
{\left|{\mathbb E}(\alpha_N p_N)-\alpha_0 p_0\right|}
                      \le C{\mathbb E}|\alpha_N\wedge F_N|.
$$

 The functional argument in [§20.4(ii)](#subsection-analytic-moments-along-successive-transitions-a-single-bounded-column-for-all-tests) proves the theorem. $\square$

**What the proof supplies.** The constant is stable through any finite number of analytic steps with the indicated conditional laws. Only a bounded measurable column is produced by duality. It need not be the last value of a process analytic along the same steps.

<a id="subsection-analytic-moments-along-successive-transitions-an-endpoint-division-estimate"></a>

### (xii) An endpoint division estimate

Let $X_j$ be an analytic process of points of ${\overline{\mathbb D}^{\,2}}$, starting at $x$, with terminal law $\mu$. Namely each step is an analytic map from the closed bidisk into itself with prescribed center. Take a fixed bidisk algebra row $f$ with $\delta\le|f|\le1$. Then $F_j=f(X_j)$ has the required hypotheses. Condition $Z$ in [(20.4.1)](#equation-analytic-moments-along-successive-transitions) on $X_N$ to obtain a column $Z_\mu$ on the closed bidisk such that

<a id="equation-analytic-moments-along-successive-transitions-an-endpoint-division-estimate"></a>

$$
f Z_\mu=1\quad\mu\text{-a.e.},\qquad
       \left\|Z_\mu\right\|_{L^\infty(\mu)}\le C',\qquad
       \int a Z_\mu{\,d}\mu=a(x)p(f(x))\quad(a\in A).
\tag{20.4.18}
$$

**Boundary laws.** For two such measures $\mu,\nu$ on ${\mathbb T^2}$ starting at the same $x$, take $a\in A$ and put $\sigma=a(\mu-\nu)$. A vector measure $Y$ exists with

<a id="equation-analytic-moments-along-successive-transitions-an-endpoint-division-estimate-2"></a>

$$
fY=\sigma,\qquad Y\perp A,\qquad
   \left\|Y\right\|_{\rm TV}\le C'\left(\int |a|{\,d}\mu+\int |a|{\,d}\nu\right).
\tag{20.4.19}
$$

 Use $Y=a Z_\mu\mu-a Z_\nu\nu$, testing [(20.4.18)](#equation-analytic-moments-along-successive-transitions-an-endpoint-division-estimate) on products. Here $Y\perp A$ means that every entry integrates every element of $A$ to zero. The one-measure version holds for $a\mu$ if $a(x)=0$.

In particular, one can take $\nu$ to be Haar probability and $\mu$ any of the products of mixed densities of [Theorem 20.3.3](#theorem-a-prescribed-terminal-distribution). [§20.3(v)](#subsection-transport-through-representing-measures-a-prescribed-terminal-distribution)–[§20.3(ix)](#subsection-transport-through-representing-measures-a-family-of-annihilating-measures) realize the required transitions by rescaled disk automorphisms and densities between $1/2$ and 2. The bound in [(20.4.19)](#equation-analytic-moments-along-successive-transitions-an-endpoint-division-estimate-2) uses first moments of the multiplier, improving the two second-moment norms in [(20.3.17)](#equation-transport-through-representing-measures-a-family-of-annihilating-measures).

<a id="subsection-analytic-moments-along-successive-transitions-what-would-suffice-for-pairs"></a>

### (xiii) What would suffice for pairs

Continue with the point process of [§20.4(xii)](#subsection-analytic-moments-along-successive-transitions-an-endpoint-division-estimate) and let $a_j$ be any bounded scalar analytic process with $a_0=0$, ${\mathbb E}|a_N|\le1$. Suppose $X_N$ lies on ${\mathbb T^2}$. Define a measure by

$$
\int g{\,d}\sigma={\mathbb E}(a_N g(X_N))
                                       \quad(g\in C({\mathbb T^2})).
$$

 The scalar need not be a function of $X_N$. This measure annihilates $A$ by the product property. Using the original column of [(20.4.1)](#equation-analytic-moments-along-successive-transitions), define a vector measure by $\int g{\,d} Y={\mathbb E}(a_N g(X_N) Z)$. Then

$$
fY=\sigma,\qquad Y\perp A,\qquad \left\|Y\right\|_{\rm TV}\le C'.
$$

 The last two assertions follow by using $a_j g(X_j)$ in [(20.4.1)](#equation-analytic-moments-along-successive-transitions) for analytic $g$, and by the bound on $Z$.

With fixed density bounds [(20.4.2)](#equation-analytic-moments-along-successive-transitions-analyticity-along-the-process), these same conclusions hold for every measure in the weak-star closed absolutely convex hull of the displayed tests. Indeed take the same linear combinations of the vector measures, then use weak-star compactness and continuity of multiplication by $f$.

If this hull contained a fixed positive multiple of the entire unit ball of annihilating measures, the bidisk corona theorem for pairs would follow by the determinant argument in [§20.3(xi)](#subsection-transport-through-representing-measures-an-implication-for-the-two-entry-problem). The weight estimate concerns the chosen process before taking its image on ${\mathbb T^2}$. We have no decomposition of an arbitrary complex measure with the required norm bound. Also, for a general measure representing a point, the existence of a process satisfying [(20.4.2)](#equation-analytic-moments-along-successive-transitions-analyticity-along-the-process) with common density bounds has not been established here. These distinctions leave the full problem in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) unresolved.

<a id="section-tilted-transitions-and-cusp-laws"></a>

## 20.5. Tilted transitions and cusp laws

Tilting a transition changes the variance bookkeeping. A uniform bound for lifted cusp transitions and the marginal identity give bounded inverse moments on the indicated modulated products. The ratios of the exponents in the cusp parametrization enter the hypotheses.

<a id="proposition-a-tilted-variation-estimate-for-bounded-solutions-with-moments"></a>

### Proposition 20.5.1. A tilted variation estimate for bounded solutions with moments

An extension of [Theorem 20.4.1](#theorem-analyticity-along-the-process). There is **no lower bound or upper bound on the sampling densities**, and the laws need not have densities. The replacement hypothesis is a bounded solution with moments for one step at a time. It is essential to the argument. This does not by itself give the corona theorem.

<a id="part-a-tilted-variation-estimate-for-bounded-setup-and-result"></a>

#### (i) Setup and result

Use finitely many transitions. At each fixed past use a unital algebra of bounded scalar functions with a character denoted by $a\mapsto a_0$, and sample by a probability with $E a=a_0$ for this algebra. A process in the test algebra has its next value in this algebra and its preceding value as the character value. Assume measurability, bounded processes and a deterministic initial value. The scalar test processes form a unital algebra under pointwise operations. This includes the point processes of [§20.4](#section-analytic-moments-along-successive-transitions) with any representing probabilities.

Let the test process $F$ be a row of length $m$, with $\delta\le|F_j|\le1$ for all times. At a fixed past write $f=F_j,\ f_0=F_{j-1}$. Assume there is a column $H$ measurable on this one step with

<a id="equation-a-tilted-variation-estimate-for-bounded-solutions-setup-and-result"></a>

$$
fH=1,\qquad |H|\le K,\qquad E[aH]=a_0 c
                       \quad\text{for every test }a .
\tag{20.5.1}
$$

 Here $c$ may depend on the past and the step. A common $K$ is used. We only need existence at almost every past for the conditional inequalities. With $p(v)=v^*/|v|^2$, there is a single terminal measurable column $Z$ with

<a id="equation-a-tilted-variation-estimate-for-bounded-solutions-setup-and-result-2"></a>

$$
\boxed{\quad F_N Z=1,\quad \|Z\|_\infty\le C_\delta(1+K),
            \qquad \mathbb E[a_N Z]=a_0p(F_0)\quad}
\tag{20.5.2}
$$

 for every test process. Here $a_0$ in [(20.5.2)](#equation-a-tilted-variation-estimate-for-bounded-solutions-setup-and-result-2) denotes the initial value. The constant does not depend on the length of the process or the row. The conclusion concerns terminal moments and does not assert that $Z$ is a test process.

<a id="part-a-tilted-variation-estimate-for-bounded-the-change-of-measure"></a>

#### (ii) The change of measure

Take a row test process $\alpha$, and use $R=\alpha\wedge f,\ R_0=\alpha_0\wedge f_0$ on one step. Use Euclidean exterior norms and bilinear evaluation of a two-form on a bivector. Put

$$
t=|R_0|,\quad \Delta=f-f_0,\quad D=E|R|-t,\quad
               V=E|R||\Delta|^2 .
$$

 For $t>0$ set $v=R_0/t,\ b=\langle R,v\rangle$ with the first argument linear. Use $v=b=0$ for $t=0$. We have $Eb=t,\ E(b\Delta)=0,\ E(R\otimes\Delta)=0$. Moreover

<a id="equation-a-tilted-variation-estimate-for-bounded-solutions-the-change-of-measure"></a>

$$
\begin{aligned}
    \big||R|-b\big|^2 &\le 2|R|(|R|-\Re b),\\
    |R-v\bar b| &\le 2\sqrt{2|R|(|R|-\Re b)} .
 \end{aligned}
\tag{20.5.3}
$$

 For the second inequality compare both vectors to $|R|v$, using the first. The zero case also holds. Consequently

$$
E|R||f|^2-t|f_0|^2
 =V+D|f_0|^2+2\Re E[(|R|-b)\Delta f_0^*]
 \ \ge\ \tfrac12 V-4D .
$$

 Thus over the entire process

<a id="equation-a-tilted-variation-estimate-for-bounded-solutions-the-change-of-measure-2"></a>

$$
\sum_j \mathbb E D_j\le\mathbb E|R_N|,\qquad
   \boxed{\ \sum_j\mathbb E V_j\le10\mathbb E|R_N|\ }.
\tag{20.5.4}
$$

 The use of the **new** modulus in $V$ matters. No maximal inequality or subunit power of the modulus occurs.

<a id="part-a-tilted-variation-estimate-for-bounded-the-local-pairing"></a>

#### (iii) The local pairing

Put $p=p(f),\ p_0=p(f_0)$ and $Y=p_0-H\Delta p_0$. By [(20.5.1)](#equation-a-tilted-variation-estimate-for-bounded-solutions-setup-and-result),

$$
fY=1,\quad E[aY]=a_0p_0,\quad |Y-p_0|\le (K/\delta)|\Delta|.
$$

 Since $(\alpha\wedge f)(p\wedge Y)=\alpha p-\alpha Y$, we get

$$
E[\alpha p]-\alpha_0p_0=E[R(p\wedge Y)].
$$

 Expand $p\wedge Y=p_0\wedge Y+(p-p_0)\wedge p_0+(p-p_0)\wedge(Y-p_0)$. The first term pairs to zero by the moments of $Y$. The third costs at most $C_\delta K V$. For the second write

$$
p-p_0=A\Delta^{\mathsf T}+B\overline{\Delta}^{\mathsf T}
              + O_\delta(|\Delta|^2),\qquad
                        \|A\|+\|B\|\le C_\delta .
$$

 Use bounded derivatives near $f_0$ and a crude bound if $|\Delta|\ge\delta/2$. The complex linear part pairs to zero. In the conjugate linear part subtract $v\bar b$ from $R$, since $E(\bar b\,\overline\Delta)=0$. By [(20.5.3)](#equation-a-tilted-variation-estimate-for-bounded-solutions-the-change-of-measure) and Cauchy–Schwarz the resulting pairing costs at most $C_\delta\sqrt{DV}$. Hence

<a id="equation-a-tilted-variation-estimate-for-bounded-solutions-the-local-pairing"></a>

$$
|E[\alpha p]-\alpha_0p_0|
            \le C_\delta((1+K)V+\sqrt{DV}).
\tag{20.5.5}
$$

 Summing by [(20.5.4)](#equation-a-tilted-variation-estimate-for-bounded-solutions-the-change-of-measure-2) and Cauchy–Schwarz proves

$$
|\mathbb E[\alpha_Np(F_N)]-\alpha_0 p(F_0)|
                    \le C_\delta(1+K)\mathbb E|R_N| .
$$

 Hahn–Banach and $L^1$ duality on the terminal two-forms give a bounded bivector $B_N$ representing the negative of the left pairing before absolute values, as in [§20.4(ii)](#subsection-analytic-moments-along-successive-transitions-a-single-bounded-column-for-all-tests). Define $u Z=u p(F_N)+(u\wedge F_N)B_N$ for every row $u$. This proves [(20.5.2)](#equation-a-tilted-variation-estimate-for-bounded-solutions-setup-and-result-2), including the single-entry case.

The argument even allows

<a id="equation-a-tilted-variation-estimate-for-bounded-solutions-the-local-pairing-2"></a>

$$
\sum_j\mathbb E[\,|R_j|\,|F_j-F_{j-1}|^2\, |H_j|\,]
                     \le K'\mathbb E |R_N|
\tag{20.5.6}
$$

 in place of a common pointwise bound, provided the step choices are measurable and the moments used above hold. The choices in [(20.5.6)](#equation-a-tilted-variation-estimate-for-bounded-solutions-the-local-pairing-2) may depend on the row test $\alpha$, since the dual argument needs only the bound. Replace $K$ by $K'$ in the terminal estimate.

<a id="part-a-tilted-variation-estimate-for-bounded-bidisk-laws-of-unbounded-concentration"></a>

#### (iv) Bidisk laws of unbounded concentration

Let $\mathcal A=A(\mathbb D^2)$. For every $d\ge1$ and every disk algebra map $q$ of the closed disk into itself, consider a representing probability for the origin on the set $w^d=q(z)$. Necessarily $q(0)=0$. The set can be taken in the closed bidisk. The row $f$ at this step is in $\mathcal A^{1\times m}$ with the parent gap $\delta\le|f|\le1$ on the whole closed bidisk. It can be a composition with any bidisk algebra map into the closed bidisk.

There is a bidisk algebra column $H$, of norm bounded only in terms of $d,m,\delta$, with $fH=1$ on the set. Indeed evaluate $w$ at the cyclic shift $S(z)e_i=e_{i+1}$ for $0\le i<d-1,\ S(z)e_{d-1}=q(z)e_0$. This contraction gives a disk algebra matrix row $A(z)=f(z,S(z))$ by polynomial approximation. At each $z$ a scalar disk corona solution in $w$, evaluated at this contraction, gives a right inverse of norm $\le C_{m,\delta}$ by disk contractivity. The one-variable disk algebra version follows from the bounded analytic theorem by dilation and scalar correction. Hence $AA^*\ge C_{m,\delta}^{-2}I$. The maximal minors have squared sum $\det AA^*$, and the disk corona theorem for that finite row followed by the adjugate formula supplies a disk algebra column $h=(h_i)_{i=1}^m$ with $A h=e_0$, of controlled norm. Put $H_i(z,w)=\sum_{k<d} w^k(h_i)_k(z)$. Evaluation at any root gives the claimed equation because $(1,w,\ldots,w^{d-1})S=w(1,w,\ldots,w^{d-1})$. The norm loss here is at most $\sqrt d$ on top of the matrix cost.

This proves [(20.5.1)](#equation-a-tilted-variation-estimate-for-bounded-solutions-setup-and-result). It holds also on any union of a bounded number of these sets in either coordinate order, with bounded $d$, by combining solutions via $H_1+(1-fH_1)H_2$. The law need only represent the origin on the union. In particular an arbitrary law on a coprime monomial curve $(t^a,t^b)$ representing the origin is allowed whenever $\min(a,b)$ is bounded. This includes both weighted cusps of [Theorem 4.3.1](extremal-probabilities.md#theorem-fractional-means-separate-process-laws-from-origin-measures), which violate every fractional mean inequality of exponent in $(0,1)$. It also allows their rotations and their convolutions with probability laws on the torus. For mixtures, first normalize to $p_0$ as above on each component, and apply the dual inequality to their mixture. Equivalently sample the component as an auxiliary variable and condition the output on the resulting point.

One may alternate any number of these steps with the bounded-density steps of [§20.4](#section-analytic-moments-along-successive-transitions) with fixed bounds, using its one-step conclusion. The terminal constant in [(20.5.2)](#equation-a-tilted-variation-estimate-for-bounded-solutions-setup-and-result-2) is independent of the number of alternations. For a process of points ending on the distinguished boundary, conditioning $a_N Z$ on the terminal point gives a vector measure $Y$ satisfying $FY=\sigma,\ Y\perp\mathcal A,\ \|Y\|_{\rm TV}\le C_\delta(1+K)$ for $a_0=0,\ \mathbb E|a_N|\le1,\ \sigma=(X_N)_*(a_N\,d\mathbb P)$. These conclusions persist on the weak-star closed absolute convex hull by compactness and continuity of $F$.

No estimate independent of the higher branch count for an arbitrary graph law, nor a decomposition of all annihilators by the enlarged hull, has been proved here.

<a id="proposition-a-uniform-bound-on-lifted-cusp-transitions"></a>

### Proposition 20.5.2. A uniform bound on lifted cusp transitions

Use the boundary decomposition [Lemma 22.1.3](fourier-projections-and-rectangles.md#lemma-two-one-variable-inverses) and the dual argument of [Proposition 20.5.1](#proposition-a-tilted-variation-estimate-for-bounded-solutions-with-moments). All constants below may depend on $m,\delta$. The gap is always $\delta\le |F|\le1$ on the full closed bidisk for the row $F\in\mathcal A^{1\times m}$, $\mathcal A=A(\mathbb D^2)$. Write $m_2$ for product Haar probability, $m_1$ for circle Haar. Use $\hat\mu(i,j)=\int z^{-i}w^{-j}d\mu$.

<a id="part-a-uniform-bound-on-lifted-cusp-laws-and-statements"></a>

#### (i) Laws and statements

Let $a,b$ be coprime positive integers. Let $u$ be a circle variable with a probability density $D(u)$, a nonnegative trigonometric polynomial of degree $g$ whose nonzero frequencies other than zero are in the gaps of $\langle a,b\rangle$ and their negatives. Lift this law to the torus by uniform independent choices of roots

<a id="equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements"></a>

$$
z^n=u^a,\qquad w^l=u^b ,
\tag{20.5.7}
$$

 for arbitrary positive integers $n,l$. Denote the probability by $\mu$. Assume $g/a\le C_0$. Then

<a id="equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements-2"></a>

$$
\boxed{\quad FZ=1,\quad \|Z\|_{L^\infty(\mu)}\le C_{m,\delta,C_0},
       \qquad \int h Z\,d\mu=h(0,0)p(F(0,0))
                       \quad(h\in\mathcal A).\quad}
\tag{20.5.8}
$$

 Here $p(f)=f^*/|f|^2$. There is no dependence on $n,l,a,b$ or the number of roots. In particular this applies to $(a,b,D)=(2,3,1-\Re u)$ and $(3,4,1-\Re u^5)$ of [Theorem 4.3.1](extremal-probabilities.md#theorem-fractional-means-separate-process-laws-from-origin-measures). There is no bound on $\|D\|_\infty$ assumed. Interchanging coordinates replaces $g/a$ by $g/b$.

There is an interior-point version. Fix $(x,y)\in\mathbb D^2$ and $P=P_x(z)P_y(w)$ its product Poisson density. Choose a trigonometric polynomial $0\le A<P$ on the torus, with $P-A$ strictly positive. It can approximate $P$ uniformly as closely as desired. Put

<a id="equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements-3"></a>

$$
\nu=A\mu+(P-A)m_2 .
\tag{20.5.9}
$$

 For $n,l$ sufficiently large in terms of $x,y,A$ with $l\ge(b/a)\deg_w A$, [(20.5.8)](#equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements-2) holds with $\nu$ in place of $\mu$ and $(x,y)$ in place of $0$, with the **same uniform dependence**. Rotations of the lifted law are also allowed. The constraints on $n,l$ here are lower bounds, with no comparison between them. At the origin one may take $A=P=1$ with zero remainder and every $n,l$. The conclusions are about measurable solutions and analytic moments, without an analytic solution asserted.

<a id="part-a-uniform-bound-on-lifted-cusp-two-spectral-facts"></a>

#### (ii) Two spectral facts

The nonconstant frequencies of $\mu$ are strictly mixed, with both absolute indices at least $n,l$, respectively. Indeed they are at $(nh,lk)$ with $ah+bk$ in the support of $\widehat D$. In particular $\mu$ represents the origin. Choose $n>8\deg_z A,\ l>8\deg_w A$ for [(20.5.9)](#equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements-3). Then $\nu-Pm_2=A(\mu-m_2)$ has only strictly mixed frequencies, still with both absolute indices larger than $3n/4,3l/4$ respectively. Hence $\nu$ represents $(x,y)$. For every analytic polynomial tensor $R$,

<a id="equation-a-uniform-bound-on-lifted-cusp-transitions-two-spectral-facts"></a>

$$
\widehat{R\nu}(i,j)=\widehat{RPm_2}(i,j)
                  \qquad(i\le n/2,\ j\le0).
\tag{20.5.10}
$$

 Indeed convolution with the analytic quadrant cannot reach the indicated rectangle from either mixed region. This extends by uniform approximation. Rotations do not affect the supports.

For a second fact use the following sampling of the lifted law. Take $t$ on the circle with density $D(t^{nl})$, take independently $\xi^n=\omega^l=1$ uniformly, and set

$$
z=\xi t^{al},\qquad w=\omega t^{bn}.
$$

 Conditional on $u=t^{nl}$ this gives precisely [(20.5.7)](#equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements). For a fixed pair of labels choose a bounded disk algebra solution $Y(t)$ of $F(\xi t^{al},\omega t^{bn})Y(t)=1$ by disk corona and dilation, with common norm at most $K_{m,\delta}$. There are only finitely many labels. Such an auxiliary column inside an integral need not be a function of $z,w$ alone. For the Haar remainder use a bounded solution $Y=H_z$ analytic in $z$, as in [Proposition 20.5.2(iii)](#part-a-uniform-bound-on-lifted-cusp-an-auxiliary-hardy-inverse-centered-at).

Given any analytic test row $\alpha$, put $R=\alpha\wedge F$. With these auxiliary choices form a row measure $\sigma$ on the torus by pushforward with density $(\alpha Y)F-\alpha$ on the two pieces of [(20.5.9)](#equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements-3). Then

<a id="equation-a-uniform-bound-on-lifted-cusp-transitions-two-spectral-facts-2"></a>

$$
\sigma\wedge F=-R\nu,\qquad \|\sigma\|_{\rm TV}
               \le K_{m,\delta}\int|R|\,d\nu=K_{m,\delta} L .
\tag{20.5.11}
$$

 Indeed the density on a test column $v$ is $R(Y,v)$. Its part on $A\mu$ has no frequencies

<a id="equation-a-uniform-bound-on-lifted-cusp-transitions-two-spectral-facts-3"></a>

$$
i< -C_1 n,\qquad j\le0,
\tag{20.5.12}
$$

 where one can take $C_1=2+C_0$ under $l\ge(b/a)\deg_w A$. Indeed every nonzero coefficient from this piece satisfies

$$
al\,i+bn\,j\ge -gnl-al\deg_z A-bn\deg_w A
$$

 by analyticity in $t$. For $A=1$ there is no such issue. For [(20.5.9)](#equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements-3) we will use $l\ge (b/a)\deg_w A$ in addition to the degree restrictions above.

<a id="part-a-uniform-bound-on-lifted-cusp-an-auxiliary-hardy-inverse-centered-at"></a>

#### (iii) An auxiliary Hardy inverse centered at $x$

It suffices first to take $F,\alpha$ polynomial. Use [Lemma 22.1.3](fourier-projections-and-rectangles.md#lemma-two-one-variable-inverses) to take bounded columns $H_z,H_w$, analytic in the indicated coordinate, and a bounded bivector $B$ with

$$
F H_z=F H_w=1,\qquad H_w-H_z=\iota_F B,\qquad
                \hat B(i,j)=0\quad(i<0,\ j<0).
$$

 All three bounds are uniform. Put

<a id="equation-a-uniform-bound-on-lifted-cusp-transitions-an-auxiliary-hardy-inverse-centered-at"></a>

$$
T_0=P^z_{<0}B,\qquad T=T_0-\int P_x T_0\,dm_1(z),\qquad
                   H=H_w-\iota_F T .
\tag{20.5.13}
$$

 The projection is the orthogonal one in the first circle variable. Then $T$ is analytic in $w$, $B-T$ is analytic in $z$, and $H=H_z+\iota_F(B-T)$ belongs to ordinary product $H^2$ with $F H=1$. The individual bound

$$
\|T\|_{L^\infty_w L^2_z}+\|H\|_{L^\infty_w L^2_z}
                         \le C(1+\|P_x\|_2)
$$

 suffices for tails. Importantly, $|H(x,y)|\le C$ uniformly. To see this integrate [(20.5.13)](#equation-a-uniform-bound-on-lifted-cusp-transitions-an-auxiliary-hardy-inverse-centered-at) against $P$. In the term with $T$ subtract $F(x,w)$ from $F(z,w)$ by the centering. The function $P_x(z)(F(z,w)-F(x,w))$ has only strictly positive first frequencies by the Poisson formula applied to $z^k(F(z,w)-F(x,w))$, $k\ge0$. The pairing with $T$ therefore equals its pairing with $B$, bounded by $2\|B\|_\infty$ up to the fixed exterior norm constant.

Let $H_s=H(sz,sw)$. Then $F H_s\to1$ uniformly as $s\uparrow1$. Indeed the $L^\infty_w L^2_z$ estimate gives $\|H_s\|_\infty=O_x((1-s)^{-1/2})$ by Poisson smoothing. Use $\|F-F(s\cdot,s\cdot)\|_\infty=O_F(1-s)$ at this fixed polynomial row.

<a id="part-a-uniform-bound-on-lifted-cusp-a-cutoff-applied-before-the-wedge-product"></a>

#### (iv) A cutoff applied before the wedge product

Let $\chi$ be a fixed smooth compactly supported multiplier on the line equal to one on $[-C_1,1]$. Apply $\chi(i/n)$ in $z$ to $\sigma$ to get $b_1\,dm_2$. This is an individually bounded density since the $w$ marginals are bounded and we convolve in $z$ with a trigonometric polynomial. Its first norm is $\le C_{C_1} L$ by [(20.5.11)](#equation-a-uniform-bound-on-lifted-cusp-transitions-two-spectral-facts-2) and uniform integrability of the scaled smooth kernels, which follows by two summations by parts. The first frequencies of $b_1$ are bounded below by $-C_2 n$ for fixed $C_2$ depending only on $C_1$.

Define $E_1$ to be the part, at first indices $i<-C_1 n$, of $(1-\chi(i/n))$ applied to the Haar remainder of $\sigma$. It is zero if that remainder is absent. Otherwise

<a id="equation-a-uniform-bound-on-lifted-cusp-transitions-a-cutoff-applied-before-the-wedge"></a>

$$
\|E_1\|_{L^1_w L^2_z}\le o_{x,y,A}(1)\,L
\tag{20.5.14}
$$

 as $n\to\infty$, uniformly over $F,\alpha$. Indeed write the remainder as $Q(z,w)(P-A)$ with $Q=(\alpha H_z)F-\alpha$ analytic in $z$, $|Q|\le C|R|$. At each $w$ and $i<-\deg_z A$ its coefficient is bounded by

$$
C P_y(w)|x|^{|i|}(1-|x|)^{-1}
                                   \|R(\cdot,w)\|_{L^1_z}
$$

 by convolution with the Poisson coefficients. Sum the squares and use $\int |R|dm_2\le L/\min(P-A)$. Thus $n$ can be chosen so large that the right side of [(20.5.14)](#equation-a-uniform-bound-on-lifted-cusp-transitions-a-cutoff-applied-before-the-wedge) times $1+\|P_x\|_2$ is at most $L$. This choice is made before the row or test.

By [(20.5.12)](#equation-a-uniform-bound-on-lifted-cusp-transitions-two-spectral-facts-3) the remaining part of $\sigma-b_1m_2-E_1m_2$ has no indices $i\le n,\ j\le0$. It pairs to zero with every $H_s$ and still has this spectral exclusion after taking the wedge with $F$. Hence

<a id="equation-a-uniform-bound-on-lifted-cusp-transitions-a-cutoff-applied-before-the-wedge-2"></a>

$$
\lim_{s\uparrow1}\int \sigma H_s
             =\int b_1 H\,dm_2 + O(L),
\tag{20.5.15}
$$

 by Hardy convergence and [(20.5.14)](#equation-a-uniform-bound-on-lifted-cusp-transitions-a-cutoff-applied-before-the-wedge). Here and below $O(L)$ has uniform constant. By definition of $\sigma$, uniform convergence of $F H_s$ and the representing law, the left side is the auxiliary integral of $\alpha Y$ minus $\alpha(x,y)H(x,y)$.

Set $\tau=b_1\wedge F$, of first norm at most $C L$. The term with $H_w$ in $\int b_1 H$ costs $O(L)$. The other term, up to sign, is $\int \tau T$. The sign follows from $b_1\iota_F B=-(b_1\wedge F)(B)$. We have

<a id="equation-a-uniform-bound-on-lifted-cusp-transitions-a-cutoff-applied-before-the-wedge-3"></a>

$$
\widehat{\tau}(i,j)=-\widehat{RP}(i,j)-\widehat{E_1\wedge F}(i,j)
                               \quad(i\le n/2,\ j\le0),
\tag{20.5.16}
$$

 by [(20.5.10)](#equation-a-uniform-bound-on-lifted-cusp-transitions-two-spectral-facts), [(20.5.11)](#equation-a-uniform-bound-on-lifted-cusp-transitions-two-spectral-facts-2) and the spectral exclusion. Applying the cutoff to $\sigma$ before multiplying by $F$ ensures both this identity and the lower support bound for $\tau$.

<a id="part-a-uniform-bound-on-lifted-cusp-bounding-the-pairing"></a>

#### (v) Bounding the pairing

Let $S$ have an even smooth first multiplier $\theta(i/n)$, equal to one for $|i|\le n/4$, zero for $|i|\ge n/2$. In pairing $(1-S)\tau$ against $T$ only strictly positive first frequencies of $(1-S)\tau$ occur. Their first norm is $O(L)$. Indeed on $i\ge-C_2 n$ the multiplier $\mathbf 1_{i>0}(1-\theta(i/n))$ is the restriction of one minus a fixed smooth compactly supported multiplier at scale $n$, extending the complementary cutoff to equal one through $[-C_2,0]$. For these strictly positive frequencies replace $T$ by $B$ without changing the pairing. This proves the high-frequency bound.

For $S\tau$ use [(20.5.16)](#equation-a-uniform-bound-on-lifted-cusp-transitions-a-cutoff-applied-before-the-wedge-3), since $T$ is analytic in $w$. The error term costs $O(L)$ by [(20.5.14)](#equation-a-uniform-bound-on-lifted-cusp-transitions-a-cutoff-applied-before-the-wedge) and contraction up to a fixed constant on the mixed norm. Put $r(z)=R(z,y)$ and $c=r(x)$. Integrating in $w$ gives

$$
\int S(RP) T\,dm_2
             =\int S(P_x r)(z)\,T(z,y)\,dm_1(z).
$$

 On taking just $j=0$ in [(20.5.16)](#equation-a-uniform-bound-on-lifted-cusp-transitions-a-cutoff-applied-before-the-wedge-3) we see $\|S(P_x r)\|_1\le C L$, since $S\tau$ and the error have that bound. Also $|c|\le L$ by representation. Split $P_x r=cP_x+P_x(r-c)$. The latter term has only strictly positive frequencies, so after $S$ it pairs against $B(z,y)$ in the sense of the Poisson average in the second variable, of uniform bound. Its first norm after $S$ is $O(L)$. For the $c$ term the centering gives

$$
\int S P_x\ T(\cdot,y)\,dm_1
          =\int (S-I)P_x\ T_0(\cdot,y)\,dm_1.
$$

 This is bounded uniformly by choosing $n$ large enough in terms of $x$, since the second norm of the first factor tends to zero and the second factor has uniformly bounded second norm. For $x=0$ the expression is zero at every $n$. This proves $\big|\int\tau T\big|\le C L$.

Finally $|\alpha p(F)-\alpha Y|\le C |R|$ pointwise on the sampling space by the exterior product identity. At the center, $|\alpha(x,y)(H(x,y)-p(F(x,y)))|\le C|c|$ by the bound for $H(x,y)$. Equation [(20.5.15)](#equation-a-uniform-bound-on-lifted-cusp-transitions-a-cutoff-applied-before-the-wedge-2) therefore gives

<a id="equation-a-uniform-bound-on-lifted-cusp-transitions-bounding-the-pairing"></a>

$$
\left|\int \alpha p(F)d\nu-\alpha(x,y)p(F(x,y))\right|
                                \le C\int|\alpha\wedge F|d\nu.
\tag{20.5.17}
$$

 Uniform approximation of $\alpha,F$ with a fixed small slack in the gap and upper bound proves this for algebra rows. The dual argument of [(20.5.2)](#equation-a-tilted-variation-estimate-for-bounded-solutions-setup-and-result-2) gives [(20.5.8)](#equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements-2). No boundary evaluation of an arbitrary Hardy function at the singular law has been used.

<a id="part-a-uniform-bound-on-lifted-cusp-consequences-and-scope"></a>

#### (vi) Consequences and scope

For fixed $a,b,D$, a prescribed interior point, and any $\eta>0$, choose $A$ with $\int(P-A)dm_2<\eta$ before taking large $n,l$. Then the law of $(z^n,w^l)$ under [(20.5.9)](#equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements-3) contains the cusp law of $(u^a,u^b)$ with mass $\int A\,dm_2>1-\eta$. Indeed averaging $A$ over the independent roots leaves exactly its constant coefficient. All constants in [(20.5.8)](#equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements-2) were fixed before $\eta$. On compact sets of starting points, a common continuous choice of $A$ and common lower thresholds suffice, by uniform Poisson approximation, a fixed positive remainder and the geometric tails above.

Together with [(20.5.2)](#equation-a-tilted-variation-estimate-for-bounded-solutions-setup-and-result-2), this allows arbitrarily many high-power cusp transitions, at bounded cost in analytic moments. In [(20.5.7)](#equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements) choosing $n=l=1,\ a=N,\ b=N+1$ gives a direct moment estimate for semigroup parameter laws of degree $g\le C_0 N$ representing zero. The upper bound on $g/a$ need not hold with a fixed constant in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies). Also [(20.5.8)](#equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements-2) does not require membership of $Z$ in the closure of analytic columns. Neither the unrestricted quadratic bound nor strictness follows at this stage.

<a id="proposition-bounded-inverse-moments-on-products-of-modulated-cusp-laws"></a>

### Proposition 20.5.3. Bounded inverse moments on products of modulated cusp laws

Combine [Proposition 20.5.1](#proposition-a-tilted-variation-estimate-for-bounded-solutions-with-moments) and [Proposition 20.5.2](#proposition-a-uniform-bound-on-lifted-cusp-transitions) with the marginal identity of [(20.3.11)](#equation-transport-through-representing-measures-a-prescribed-terminal-distribution-2)–[(20.3.16)](#equation-transport-through-representing-measures-preserving-every-analytic-moment-3). Use $m_2$ for Haar probability on the torus. The gap $\delta\le|F|\le1$ is on the full closed bidisk, $F\in\mathcal A^{1\times m}$.

<a id="part-bounded-inverse-moments-on-products-of-a-modulated-factor"></a>

#### (i) A modulated factor

Take the base law $\lambda$ of $(t^a,t^b)$ under $D(t)\,dm_1(t)$ as in [(20.5.7)](#equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements), $g/a\le C_0$. In particular the uniform diagonal $a=b=1,\ D=1$ is permitted. Let $\Phi(z,w;u,v)$ be a nonnegative trigonometric polynomial on the four-torus with mean one in $u,v$ at every $z,w$. Use

<a id="equation-bounded-inverse-moments-on-products-of-modulated-a-modulated-factor"></a>

$$
W(z,w)=\int \Phi(z,w;z^n/\xi,w^l/\omega)\,d\lambda(\xi,\omega),
             \qquad J=1+\beta(W-1),\qquad 0\le\beta<1 .
\tag{20.5.18}
$$

 Here $n,l$ can be taken as large as required after $\Phi,\beta$. All nonconstant frequencies of $W$ have strictly mixed signs with both absolute indices at least $n-d,l-d$ respectively, for $d$ the maximum degree in the first pair of $\Phi$ and $n,l>d$. This follows by expanding the last pair and using the mixed support of the nonconstant coefficients of $\lambda$. Thus $J$ is a strictly positive origin density. No uniform lower or upper bound on $J$ is assumed.

For an interior point $(x,y)$, let $P=P_x P_y$ and $0\le A<P$ as in [(20.5.9)](#equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements-3). Then

<a id="equation-bounded-inverse-moments-on-products-of-modulated-a-modulated-factor-2"></a>

$$
(P+A(W-1))m_2
\tag{20.5.19}
$$

 represents $(x,y)$ and has property [(20.5.8)](#equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements-2) there, with the same dependence on $C_0,m,\delta$. Take $n>8(d+\deg_z A),\ l>8(d+\deg_w A),\ l\ge(b/a)(d+\deg_w A)$ and the lower thresholds for the tails of [(20.5.14)](#equation-a-uniform-bound-on-lifted-cusp-transitions-a-cutoff-applied-before-the-wedge) and [Proposition 20.5.2(v)](#part-a-uniform-bound-on-lifted-cusp-bounding-the-pairing). None depend on the data row.

Indeed write $\mu_{u,v}$ for [(20.5.7)](#equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements) with $z^n=u t^a,\ w^l=v t^b$. The following is an identity of measures:

$$
W m_2=\int \Phi(z,w;u,v)\,\mu_{u,v}\,dm_2(u,v).
$$

 It follows by Haar change of variables at each $t$, using the uniform independent roots. Apply the proof of [(20.5.8)](#equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements-2) with $A\Phi(\cdot,\cdot;u,v)$ in place of $A$ on each such piece, then integrate the pieces before the cutoff. For clarity, the low rectangle in [(20.5.10)](#equation-a-uniform-bound-on-lifted-cusp-transitions-two-spectral-facts) holds for the whole law [(20.5.19)](#equation-bounded-inverse-moments-on-products-of-modulated-a-modulated-factor-2) by the mixed support just proved. For [(20.5.11)](#equation-a-uniform-bound-on-lifted-cusp-transitions-two-spectral-facts-2) the first norm bound uses positivity and the pointwise exterior identity on each piece. For [(20.5.12)](#equation-a-uniform-bound-on-lifted-cusp-transitions-two-spectral-facts-3) the first-pair degrees are increased by at most $d$, absorbed in the displayed thresholds. The auxiliary disk solutions can be chosen measurably in the rotations. For fixed $n,l$, take Borel roots, and view the disk data as continuous functions of the two resulting phases. On the compact phase torus use a finite cover with fixed disk solutions $Y_i$ at centers. At nearby parameters use $Y_i/(fY_i)$, where $f$ is the new disk row and $|fY_i|\ge1/2$ on the closed disk, taking the first valid patch. The integrated measure has a bounded density for each fixed set of parameters. The remainder $P-A$ and [(20.5.14)](#equation-a-uniform-bound-on-lifted-cusp-transitions-a-cutoff-applied-before-the-wedge) are unchanged. This proves [(20.5.19)](#equation-bounded-inverse-moments-on-products-of-modulated-a-modulated-factor-2) by [(20.5.13)](#equation-a-uniform-bound-on-lifted-cusp-transitions-an-auxiliary-hardy-inverse-centered-at)–[(20.5.17)](#equation-a-uniform-bound-on-lifted-cusp-transitions-bounding-the-pairing). As before the thresholds may be uniform on compact sets when the polynomial approximations have common degree and a common positive minimum of $P-A$.

<a id="part-bounded-inverse-moments-on-products-of-exact-finite-products-with-one-bound"></a>

#### (ii) Exact finite products with one bound

Choose a sequence of factors $J_j$ as in [(20.5.18)](#equation-bounded-inverse-moments-on-products-of-modulated-a-modulated-factor), each with its own parameters but a common $C_0$. Inductively choose $n_j,l_j$ sufficiently large relative to the earlier choices and the new parameters. All restrictions on the new pair are lower bounds. For every prefix $D_k=\prod_{j\le k}J_j$ one obtains a probability $D_km_2$ representing the origin and satisfying

<a id="equation-bounded-inverse-moments-on-products-of-modulated-exact-finite-products-with-one-bound"></a>

$$
FZ=1,\qquad \|Z\|_\infty\le C_{m,\delta,C_0},\qquad
       \int hZ D_k\,dm_2=h(0,0)p(F(0,0))\quad (h\in\mathcal A).
\tag{20.5.20}
$$

 The constant is independent of the length, the modulations, the concentrations, and the powers. The same holds for weak limits of the products. The construction realizes each finite product by point processes with the one-step bound of [(20.5.1)](#equation-a-tilted-variation-estimate-for-bounded-solutions-setup-and-result).

Here are the choices and proof. Let $\mathcal T_c$ multiply the Fourier coefficients at $(i,j)$ by $c^{|i|+|j|}$. Put $D_0=1$ and start at radius zero. At a step with previous radius $\rho<1$ and angles $(u,v)$, write $r\in(\rho,1]$ for the next radius and $(z,w)$ for the new angles. When $\rho=0$ use $u=v=1$. Write

$$
P_s=P_{su}(z)P_{sv}(w),\qquad s=\rho/r.
$$

 Choose a real polynomial $A=A(z/u,w/v)$ close to $P_\rho$ from below, with a strictly positive remainder. Here $P_\rho$ in this notation means $P_{\rho u}(z)P_{\rho v}(w)$. Choose an integer $h$ at least the two degrees of the previous product $D_*$, and use

$$
Q=\sum_{|i|,|j|\le h}
             \rho^{|i|+|j|} r^{i-j}(z/u)^i(w/v)^j .
$$

 At $r=1$, $Q$ is real and approximates $P_\rho$ uniformly as $h\to\infty$. The choices of $A,h$ are made before the new powers $n,l$. Take the powers large enough for [(20.5.19)](#equation-bounded-inverse-moments-on-products-of-modulated-a-modulated-factor-2) uniformly for $r$ in a fixed short interval ending at 1, with $A<P_s$ there, and so $n-d,l-d>2h$. Write $W-1=\Re G$ with $G$ supported at negative first and positive second indices. Use the transition density

<a id="equation-bounded-inverse-moments-on-products-of-modulated-exact-finite-products-with-one-bound-2"></a>

$$
K=P_s+\beta\Re[Q\,G(rz,w/r)] .
\tag{20.5.21}
$$

 All terms added to $P_s$ have strictly mixed signs. Thus the transition represents $(su,sv)$ on the angles. For a global test the new value $h_1(rz,rw)$ has preceding mean $h_1(\rho u,\rho v)$.

To check positivity and the uniform one-step estimate, arrange

<a id="equation-bounded-inverse-moments-on-products-of-modulated-exact-finite-products-with-one-bound-3"></a>

$$
\left|\beta\Re[Q\,G(rz,w/r)]-\beta A(W-1)\right|
                                   \le (1-\beta)P_s/2 .
\tag{20.5.22}
$$

 At $r=1$ this holds with $1/4$ instead of $1/2$ by choosing $A,h$ above with the required accuracy, using $\|W-1\|_\infty\le1+\|\Phi\|_\infty$ independent of the powers and $\min P_\rho>0$. After fixing the powers it holds for all $r$ sufficiently close to 1 by compactness and continuity, with $A<P_s$ still true. Thus $K$ is a mixture of [(20.5.19)](#equation-bounded-inverse-moments-on-products-of-modulated-a-modulated-factor-2) with coefficient $\beta$ and a representing density $K'$ satisfying $P_s/2\le K'\le 3P_s/2$. For $K'$ conjugate by the two disk automorphisms carrying zero to $su,sv$ respectively. The law in these coordinates represents zero and its density is between $1/2$ and $3/2$. Use [Theorem 20.4.1](#theorem-analyticity-along-the-process) for one step and the pulled back row $F(rz,rw)$, still gapped on the full parameter bidisk. The output can be centered at $p(F(\rho u,\rho v))$ by the correction in [Proposition 20.5.3(iii)](#part-bounded-inverse-moments-on-products-of-the-separated-law-and-arbitrary-weighted-tests) of [(20.5.1)](#equation-a-tilted-variation-estimate-for-bounded-solutions-setup-and-result)–[(20.5.5)](#equation-a-tilted-variation-estimate-for-bounded-solutions-the-local-pairing). Both components now have uniform bounds and the same prescribed moments, so their mixture does also, by linearity of the dual inequality.

Inductively the new angular density is $\mathcal T_{1/r}(D_* J)$. The first term of [(20.5.21)](#equation-bounded-inverse-moments-on-products-of-modulated-exact-finite-products-with-one-bound-2) gives $\mathcal T_{1/r}D_*$ since the previous angular density is $\mathcal T_{1/\rho}D_*$ for $\rho>0$. The integral of $Q$ against the previous angular law is exactly $D_*(rz,w/r)$, by the degree restriction and cancellation of the factors $\rho^{|i|+|j|}$. All frequencies of $D_*G$ have negative first and positive second indices, so $r^{i-j}=r^{-|i|-|j|}$ on this product. Taking the real part gives precisely the remaining marginal. For $\rho=0$ both computations use $D_*=Q=P_s=1$.

At each step retain a choice $r<1$ sufficiently close to 1 to allow further steps. To terminate at any prefix simply use $r=1$ at its last step, leaving every previous choice unchanged. Formula [(20.5.2)](#equation-a-tilted-variation-estimate-for-bounded-solutions-setup-and-result-2) and conditioning on the terminal point now prove [(20.5.20)](#equation-bounded-inverse-moments-on-products-of-modulated-exact-finite-products-with-one-bound). For a weak limit take a weak-star cluster point of the vector measures $Z D_km_2$ for fixed $F$. Its total variation on each Borel set is bounded by the same constant times the limiting law there, by testing continuous vector functions. The Radon–Nikodym derivative gives the required solution with moments, using continuity of $F$ and the tests.

For the resulting law $\nu$, every $a$ in the $L^1(\nu)$ closure of the algebra with $\int a\,d\nu=0$ has $a\nu\perp\mathcal A$, and $Y=aZ\nu$ satisfies

<a id="equation-bounded-inverse-moments-on-products-of-modulated-exact-finite-products-with-one-bound-4"></a>

$$
FY=a\nu,\qquad Y\perp\mathcal A,\qquad
                \|Y\|_{\rm TV}\le C_{m,\delta,C_0}\|a\|_1 .
\tag{20.5.23}
$$

 This follows first by [(20.5.20)](#equation-bounded-inverse-moments-on-products-of-modulated-exact-finite-products-with-one-bound) on the algebra and then by first-norm approximation, subtracting the means.

<a id="part-bounded-inverse-moments-on-products-of-the-separated-law-and-arbitrary-weighted-tests"></a>

#### (iii) The separated law and arbitrary weighted tests

One can choose $\nu$ satisfying [(20.5.20)](#equation-bounded-inverse-moments-on-products-of-modulated-exact-finite-products-with-one-bound) and [(20.5.23)](#equation-bounded-inverse-moments-on-products-of-modulated-exact-finite-products-with-one-bound-4), the separation in [(4.3.27)](extremal-probabilities.md#equation-one-exceptional-set-for-every-fixed-bound-simultaneous-separation), and simultaneously **the second assertion** of [(4.3.31)](extremal-probabilities.md#equation-one-exceptional-law-models-every-weighted-analytic-simultaneous-conclusion) and its consequences [(4.3.33)](extremal-probabilities.md#equation-one-exceptional-law-models-every-weighted-analytic-simultaneous-conclusion-3) and the essential gap formula. The first assertion of [(4.3.31)](extremal-probabilities.md#equation-one-exceptional-law-models-every-weighted-analytic-simultaneous-conclusion), with the substitutions alone, is not used or asserted here.

For the separation stages take $(a,b,D)=(3,4,1-\Re t^5)$. Choose $\Phi$ independent of its first pair, a product of Fejér kernels on the rotation torus, and add an arbitrarily small Haar part by $1-\beta$. As the kernels concentrate and $\beta\uparrow1$, the unpowered densities tend weakly to the indicated cusp law. Exactly as in [(4.3.6)](extremal-probabilities.md#equation-fractional-means-separate-process-laws-from-origin-amplification-and-the-semigroup-envelope), for the fixed exponent $q<1$ of each separation stage one thus obtains a fixed positive polynomial origin density $\rho_0$ satisfying the strict fractional mean inequality in [Proposition 4.3.3(ii)](extremal-probabilities.md#part-small-analytic-components-separate-the-signed-a-finite-family-on-independent-variables). Each factor $\rho_0(z^k,w^k)$ is [(20.5.18)](#equation-bounded-inverse-moments-on-products-of-modulated-a-modulated-factor) with $n=l=k$.

In that construction choose the amplitude, number of rows, number of iterations and approximations on independent variables before the powers. In particular $L_j$ in [(4.3.28)](extremal-probabilities.md#equation-one-exceptional-set-for-every-fixed-bound-multiplying-the-test-by-a-fixed) and all the estimates in [(4.3.30)](extremal-probabilities.md#equation-one-exceptional-set-for-every-fixed-bound-multiplying-the-test-by-a-fixed-3) are available independently of the individual powers. Choose the outer $M_j$ in [(4.3.29)](extremal-probabilities.md#equation-one-exceptional-set-for-every-fixed-bound-multiplying-the-test-by-a-fixed-2) above the degree of the previous product and above $L_j$. At each individual substitution increase $m_{ih}$ to meet the additional lower bounds of [Proposition 20.5.3(ii)](#part-bounded-inverse-moments-on-products-of-exact-finite-products-with-one-bound) above with $n=l=M_jm_{ih}$. The choices in [(4.3.19)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-realization-by-bidisk-polynomials)–[(4.3.26)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-5) already permit successive lower bounds on these integers. Choose the intermediate radii after each factor. The previous products do not affect the required integral of $B_j$ by the root average at $M_j$, and the later products preserve it by the growing frequency gaps. This gives [(4.3.27)](extremal-probabilities.md#equation-one-exceptional-set-for-every-fixed-bound-simultaneous-separation) with [(20.5.20)](#equation-bounded-inverse-moments-on-products-of-modulated-exact-finite-products-with-one-bound). In particular $z\nu$ has the bounded annihilator division [(20.5.23)](#equation-bounded-inverse-moments-on-products-of-modulated-exact-finite-products-with-one-bound-4) even though all fixed-bound signed hulls assign zero variation to the set carrying it.

Between separation stages use the diagonal base $a=b=1,\ D=1$. The trigonometric polynomial

$$
P(z,w;t)=1+2\Re\sum_{k=1}^L r(z,w)^k t^k
$$

 in [(4.3.36)](extremal-probabilities.md#equation-one-exceptional-law-models-every-weighted-analytic-inserting-an-arbitrary-test) is strictly positive on the full three-torus. Take $\beta<1$ so close to 1 that $1-\beta<\min P$, and

$$
\Phi(z,w;u,v)=1+(P(z,w;u/v)-1)/\beta.
$$

 This is positive and normalized. With $n=l=N$, [(20.5.18)](#equation-bounded-inverse-moments-on-products-of-modulated-a-modulated-factor) gives exactly $J=P(z,w;z^N/w^N)$. The parameters $\epsilon,r,L,\beta$ are all fixed before $N$, which can meet the bounds in [Proposition 20.5.3(ii)](#part-bounded-inverse-moments-on-products-of-exact-finite-products-with-one-bound) as well as the approximation requirements of [(4.3.36)](extremal-probabilities.md#equation-one-exceptional-law-models-every-weighted-analytic-inserting-an-arbitrary-test)–[(4.3.37)](extremal-probabilities.md#equation-one-exceptional-law-models-every-weighted-analytic-inserting-an-arbitrary-test-2). The countable scheduling and tail estimate [(4.3.34)](extremal-probabilities.md#equation-one-exceptional-law-models-every-weighted-analytic-projection-continuity-in-the-needed-directions) are therefore unchanged for these insertions. This proves the simultaneous assertion. The common $C_0=5/3$ suffices for every stage.

<a id="part-bounded-inverse-moments-on-products-of-quantifier-left-open"></a>

#### (iv) Quantifier left open

The measurable $Z$ for a given $F$ is shared by all the analytic multipliers of [(20.5.23)](#equation-bounded-inverse-moments-on-products-of-modulated-exact-finite-products-with-one-bound-4). The transfer of arbitrary probabilities uses **squared** moduli of high-frequency polynomials. It does not show that an arbitrary signed annihilator can be approximated at bounded cost by $a\nu$ with $a$ in the analytic first-norm closure. In fact, on this fixed $\nu$ these tests alone cannot give all annihilators even by weak-star closed linear span. The frequencies with second index $1$ in $\nu$ stabilize after finitely many factors, uniformly in the first index, because each later change has both absolute indices bigger than one. Thus there is $D_1<\infty$ so that $\hat\nu(i,j)=0$ for $i<-D_1,\ j\le1$, using also that $\nu$ represents the origin. The same vanishing holds for $a\nu$, by convolution and first-norm approximation. But $\bar z^{D_1+1}w\,m_2$ for integer $D_1$ is an annihilator violating it. The hypotheses here give neither $\|M_F^{\nu *}x\|\gtrsim\|x\|$ for arbitrary $x$, nor a solution $Z$ in $\mathcal H_\nu$. In particular this construction does not establish $B_z=0$ or $S_z<1$.

<a id="section-synchronized-brownian-selection"></a>

## 20.6. Synchronized Brownian selection

Using the same Brownian path for two lifts controls their difference and gives continuity of a selected disk solution at the relevant scale. This conclusion in [Proposition 20.6.1](#proposition-a-synchronized-brownian-selection-for-disk-corona-rows) does not assert holomorphic dependence on a second parameter. The graph tests examine how closely a specific choice can be matched within the permitted angular range.

<a id="proposition-a-synchronized-brownian-selection-for-disk-corona-rows"></a>

### Proposition 20.6.1. A synchronized Brownian selection for disk corona rows

We use the infinitesimal form of the rule in [(17.2.32)](analytic-disks-and-extensions.md#equation-an-analytic-staircase-a-smooth-rule-for-the-one), with the balls in [(18.1.3)](selection-composition-and-retractions.md#equation-holomorphic-selection-a-formula-with-a-prescribed-value). For continuous time a negative curvature term controls the difference of two lifts on the same Brownian path. This gives a single choice of disk solutions with a uniform scale-dependent continuity estimate. There is no holomorphic dependence on a second parameter asserted here.

<a id="part-a-synchronized-brownian-selection-for-disk-statement-and-convention"></a>

#### (i) Statement and convention

Let $f$ range over all holomorphic rows in one disk, with $m$ entries and $\delta\le |f|\le1$. For every fixed $0<\alpha<1$ there is a rule $f\mapsto Y_f$ with

<a id="equation-a-synchronized-brownian-selection-for-disk-corona-statement-and-convention"></a>

$$
fY_f=1,\qquad \|Y_f\|_\infty\le C,\qquad
 |Y_f(t)-Y_g(t)|
      \le C\min\left(1,\left(\frac{h}{1-|t|}\right)^\alpha\right),
 \qquad
       h=\sup_{z\in\mathbb D}(1-|z|)\,|f(z)-g(z)| .
\tag{20.6.1}
$$

 All columns are holomorphic in the disk variable. The constant depends only on $m,\delta,\alpha$. In particular the choice is continuous in the compact-open topology, since the tail defining $h$ is uniformly small. The loss in the denominator in [(20.6.1)](#equation-a-synchronized-brownian-selection-for-disk-corona-statement-and-convention) matters. For example for the rows $f_\lambda(z)=F(z,\lambda z)$ with an admissible bidisk parent and $|\lambda|=1$, it gives [(20.6.1)](#equation-a-synchronized-brownian-selection-for-disk-corona-statement-and-convention) with $h$ replaced by $C|\lambda-\mu|$, by the Cauchy derivative estimate on segments of radius $\le|z|$.

Let $Z$ be complex Brownian motion from zero with $dZ\,d\bar Z=ds,\ (dZ)^2=0$, generator $\partial\bar\partial$ in time $s$. Stop at the exit $T$ of the disk. Write $\tau_r$ for the first hit of radius $1-r$, $0<r<1$. We use the harmonic measure of the disk and the occupation formula

$$
\mathbb E\int_0^T b(Z_s)\,ds
                         =\int_{\mathbb D} \ell b\,dA,\qquad
           \ell=\log(1/|z|^2),
$$

 with normalized area, for nonnegative functions. This is the disk Green formula for the indicated generator; up to $\tau_r$ one can use the full formula as an upper bound. All stochastic calculations can first be made up to $\tau_r$ and a bounded time and then localized. The region strictly inside the stopping circle has bounded coefficients for each fixed $f,r$.

<a id="part-a-synchronized-brownian-selection-for-disk-the-bounded-process"></a>

#### (ii) The bounded process

At $z=Z_s$ use the notation

$$
S=|f|^2,\quad p=f^*/S,\quad \Pi=I-p f,\quad
 R^2=M^2 S(1+S),\quad a=f',\quad
 \eta=\partial\log R^2,\quad \kappa=\partial\bar\partial\log R^2 .
$$

 Then

<a id="equation-a-synchronized-brownian-selection-for-disk-corona-the-bounded-process"></a>

$$
\eta=(a f^*)(1/S+1/(1+S)),\qquad
 \kappa=|a\Pi|^2/S+\frac{|a|^2}{1+S}
                -\frac{|a f^*|^2}{(1+S)^2}
           \ge |a\Pi|^2/S+|a|^2/4 .
\tag{20.6.2}
$$

 Start $C_f(0)=p(0)$. For $v=C_f-p$, take the complex Itô equation

<a id="equation-a-synchronized-brownian-selection-for-disk-corona-the-bounded-process-2"></a>

$$
d C_f=\left(-p a C_f+\eta v+
                           \frac{a v}{S R^2}v\right)dZ .
\tag{20.6.3}
$$

 It has a unique local solution by local Lipschitz continuity. The defect $f C_f-1$ satisfies a linear equation with coefficient $\eta+a v/(S R^2)$ times $dZ$, hence vanishes identically. Thus $\Pi v=v$ and $p\perp v$.

For large $M=M(\delta)$ or larger, $|v|\le R$ up to exit. In fact let $D=|C_f|^2-1/S-R^2=|v|^2-R^2$. Its $dZ$ coefficient is $(\eta+a v/(S R^2))D$, and the $d\bar Z$ coefficient is the conjugate. Its drift is

$$
\frac{|a C_f|^2}{S}
    +\left|\eta+\frac{a v}{S R^2}\right|^2 |v|^2
     -\partial\bar\partial(1/S)- R^2(|\eta|^2+\kappa) .
$$

 At $D=0$ it is at most $R^2(|a\Pi|^2/S-\kappa)+C_\delta(M+1)|a|^2$. By [(20.6.2)](#equation-a-synchronized-brownian-selection-for-disk-corona-the-bounded-process) this is negative by a fixed multiple of $M^2|a|^2$ for $M$ large. By continuity on the compact ranges after normalizing $a$ to unit size, the drift stays nonpositive on a band about zero. It is zero when $a=0$. This proves invariance: the real linear noise term proportional to $D$ can be removed by dividing by its strictly positive stochastic exponential. The quotient has nonpositive drift and no noise while in that band, so cannot cross zero from below. This also rules out explosion of the local equation. Thus $C_f$ is a bounded martingale with terminal value $C_f(T)$.

Choose the boundary value of $Y_f$ to be $\mathbb E(C_f(T)\mid Z_T)$. This is bounded and analytic in the sense of boundary values: $Z^j C_f$ is a bounded martingale for $j\ge1$, so all negative coefficients vanish. The holomorphic Poisson extension gives the column. For the inverse identity, $f(Z_s)$ is the conditional expectation of its bounded disk boundary function at $Z_T$; hence $f(Z_s)$ converges to that function at exit. Passing to the limit in $f(Z_s)C_f(s)=1$ and conditioning gives $fY_f=1$. These arguments use neither a randomized choice of a pre-existing inverse nor a pathwise boundary limit independent of the path.

<a id="part-a-synchronized-brownian-selection-for-disk-stability-up-to-a-stopping-circle"></a>

#### (iii) Stability up to a stopping circle

Choose an even integer $q>3$ with $1-1/q\ge\alpha$, fix $1/2<\beta<1$, and allow $M$ to increase depending on these parameters and the gap. Use the same $Z$ for $f,g$, set $U=C_f-C_g,\ w=f-g,\ u=1-|z|$, and keep the unmarked coefficients for $f$. We will show, uniformly in boundary directions $\xi$ and $0<r\le1/2$,

<a id="equation-a-synchronized-brownian-selection-for-disk-corona-stability-up-to-a-stopping-circle"></a>

$$
\mathbb E\!\left[ |U_{\tau_r}|^q P_\xi(Z_{\tau_r})\right]
                  \le C \min\{1,(h/r)^q\},\qquad
 P_\xi(z)=\frac{1-|z|^2}{|1-\bar\xi z|^2}.
\tag{20.6.4}
$$

 Here $h$ is as in [(20.6.1)](#equation-a-synchronized-brownian-selection-for-disk-corona-statement-and-convention). Cauchy's formula gives

$$
|w|\le h/u,\quad |w'|\le C h/u^2,\quad
                                 |a|+|g'|\le C/u .
$$

 Subtract [(20.6.3)](#equation-a-synchronized-brownian-selection-for-disk-corona-the-bounded-process-2) to write

$$
dU=(\eta U+L)\,dZ,\qquad
 L=-p a U+L_1+L_2,\quad
 |L_1|\le C_\delta M^{-1}|a||U|,\qquad |L_2|\le C_{\delta,M} h/u^2.
$$

 Indeed vary the old column first with $f,a$ fixed. The quadratic term has Lipschitz constant $C_\delta |a|/M$ on the ball of radius $C_\delta M$. The remaining terms vary by $C_{\delta,M}(|w'|+(|a|+|g'|)|w|)$, by the explicit formulas with denominators bounded away from zero. Also $fU=-w C_g$, so in $-p a U$ we may replace $U$ by $\Pi U$ at the expense of an additional $L_2$ term.

Write $H=|U|^2/R^2$. Its $dZ$ coefficient is $b=U^* L/R^2$, and its drift is $d_0=|L|^2/R^2-\kappa H$ by differentiating the weight. By [(20.6.2)](#equation-a-synchronized-brownian-selection-for-disk-corona-the-bounded-process) there is an absolute $c_0>0$ such that

<a id="equation-a-synchronized-brownian-selection-for-disk-corona-stability-up-to-a-stopping-circle-2"></a>

$$
\begin{aligned}
 d_0&\le -c_0 |a|^2 H+C_{\delta,M}h^2/u^4,\\
 |b|&\le C_\delta M^{-1}|a| H
                       +C_{\delta,M}\sqrt H\, h/u^2 .
 \end{aligned}
\tag{20.6.5}
$$

 For the first line the main square costs $|a\Pi|^2 H/S$, the $L_1$ terms cost $O_\delta(M^{-1})|a|^2 H$, and the cross term with $L_2$ is absorbed by a small fraction of the remaining negative square and a multiple of $h^2/u^4$. In the second line use $U^*p=\overline{fU}/S$ to estimate the main term. No Lipschitz constant depending on $M$ is used on the first term in that line.

Put $P=P_\xi$. Then

$$
|\partial\log P|=(1-|z|^2)^{-1},\qquad
        \partial\bar\partial P^\beta
                =-\beta(1-\beta)P^\beta/(1-|z|^2)^2.
$$

 For $l=q/2$, the drift of $P^\beta H^l$ is bounded above by

<a id="equation-a-synchronized-brownian-selection-for-disk-corona-stability-up-to-a-stopping-circle-3"></a>

$$
-c P^\beta H^l/u^2+C P^\beta h^q/u^{q+2}.
\tag{20.6.6}
$$

 To check this, divide the drift by $P^\beta$. It is the sum of $lH^{l-1}d_0,\ l(l-1)H^{l-2}|b|^2$, the displayed negative weight term times $H^l/P^\beta$ when written using $\partial\bar\partial P^\beta$, and a cross term of size at most $2l\beta H^{l-1}|b|/u$. By [(20.6.5)](#equation-a-synchronized-brownian-selection-for-disk-corona-stability-up-to-a-stopping-circle-2) and $|a|\le C/u$, terms with no $h$ other than the negative ones cost $O_{\delta,l}(1/M)H^l/u^2$. Choose $M$ large after fixing $\beta,l,\delta$. The other positive terms are bounded by constants times $H^{l-1}h^2/u^4$ and $H^{l-1/2}h/u^3$, so Young's inequality with a small coefficient gives [(20.6.6)](#equation-a-synchronized-brownian-selection-for-disk-corona-stability-up-to-a-stopping-circle-3), including at $H=0$.

Stop and take expectations. Since $H(0)^{1/2}\le C h$, the bound is

$$
\mathbb E[P^\beta H^l]_{\tau_r}
         \le C h^q\left(1+\int_{|z|\le1-r}
                     \ell(z) P_\xi(z)^\beta u^{-q-2} dA(z)\right)
         \le C h^q r^{1-\beta-q}.
$$

 The angular mean of $P^\beta$ is $\le C_\beta u^{1-\beta}$ for $\beta>1/2$, by integrating the kernel, and $\ell\lesssim u$ near the boundary. On the stopping circle $P\le2/r$, so $P\le(2/r)^{1-\beta}P^\beta$, proving [(20.6.4)](#equation-a-synchronized-brownian-selection-for-disk-corona-stability-up-to-a-stopping-circle) with the second alternative. The bound by a constant follows from boundedness and harmonicity of $P$.

<a id="part-a-synchronized-brownian-selection-for-disk-comparing-successive-circles"></a>

#### (iv) Comparing successive circles

For $t\in\mathbb D$ put $v_0=1-|t|$ and

$$
K_t(z)=\frac{1-|t|^2|z|^2}{|1-\bar t z|^2},\qquad
           A_r=\mathbb E\big[K_t(Z_{\tau_r})U_{\tau_r}\big].
$$

 The kernel is the harmonic extension in $z$ of the boundary Poisson kernel at $t$; in particular it is a probability mixture of the $P_\xi$. Hence [(20.6.4)](#equation-a-synchronized-brownian-selection-for-disk-corona-stability-up-to-a-stopping-circle) holds with $K_t$ as weight. For $0<r\le v_0/2$ we claim

<a id="equation-a-synchronized-brownian-selection-for-disk-corona-comparing-successive-circles"></a>

$$
|A_{r/2}-A_r|\le C\min\{1,h/r\}(r/v_0)^{1-1/q}.
\tag{20.6.7}
$$

 Write $X=Z_{\tau_r}, Y=Z_{\tau_{r/2}}$. By optional sampling the difference is $\mathbb E[(K_t(Y)-K_t(X)) U_{\tau_{r/2}}]$. The first factor in weighted Hölder's inequality comes from [(20.6.4)](#equation-a-synchronized-brownian-selection-for-disk-corona-stability-up-to-a-stopping-circle) at $Y$. With $q'=q/(q-1)$ the remaining estimate needed is

$$
\mathbb E |K_t(Y)-K_t(X)|^{q'} K_t(Y)^{1-q'}
                                                     \le C r/v_0 .
$$

 The angle of $X$ is Haar; the increment $\theta$ to the angle of $Y$ is independent of it and has Poisson density of radius $(1-r)/(1-r/2)$, bounded by $C r/(r^2+\theta^2)$ on $[-\pi,\pi]$. For $|\theta|\le v_0$, the two kernel values differ by at most $C(r+|\theta|) K_t(Y)/v_0$, by the logarithmic derivatives of the Poisson kernel with denominator scale at least $v_0$. Average in the orientation, using mean 1, and integrate $((r+|\theta|)/v_0)^{q'}$ against the indicated density on this interval. The result is $O_q(r/v_0)$ since $q'>1$. For $|\theta|>v_0$ the ratio $K_t(X)/K_t(Y)\le C (|\theta|/v_0)^2$, by comparison of numerators and the triangle inequality for denominators. The orientation mean of the integrand is then at most $C(1+(|\theta|/v_0)^{2(q'-1)})$, using mean 1 of each kernel. Its integral against the increment density is $O_q(r/v_0)$ since $2(q'-1)<1$. This proves [(20.6.7)](#equation-a-synchronized-brownian-selection-for-disk-corona-comparing-successive-circles).

At $r_0=v_0/2$, $|A_{r_0}|\le C\min(1,h/v_0)$. Sum [(20.6.7)](#equation-a-synchronized-brownian-selection-for-disk-corona-comparing-successive-circles) over $r=2^{-j}r_0$. For $h<v_0$ the two geometric sums split at $r=h$ give $C(h/v_0)^{1-1/q}$. For $h\ge v_0$ boundedness suffices. As $r\downarrow0$, $A_r$ tends to $Y_f(t)-Y_g(t)$ by bounded martingale convergence and continuity of the fixed harmonic kernel. This finishes [(20.6.1)](#equation-a-synchronized-brownian-selection-for-disk-corona-statement-and-convention).

<a id="part-a-synchronized-brownian-selection-for-disk-what-this-supplies"></a>

#### (v) What this supplies

In the rotating family $F(t,\lambda t)$ the low radial information in the selected inverse is thus stable when the angle changes much less than $1-|t|$. For $f=g$ the same rule gives identical columns, and for a constant row the process stays at its initial column. Neither the pointwise balls nor [(20.6.1)](#equation-a-synchronized-brownian-selection-for-disk-corona-statement-and-convention) force nonnegative angular Fourier indices. One possibility is to truncate angular frequencies on each dyadic disk band with an explicit bound on the high-frequency tail. The cost of summing errors in the supremum norm across the bands must be tracked.

<a id="theorem-a-logarithmic-angular-allowance-for-uniform-division"></a>

### Theorem 20.6.2. A logarithmic angular allowance for uniform division

A consequence of the disk selection in [Proposition 20.6.1](#proposition-a-synchronized-brownian-selection-for-disk-corona-rows). We work with radial coordinate $t$ and angular coordinate $\lambda$, so the bidisk boundary is $(z,w)=(t,t\lambda)$. The desired frequency range in $t^n\lambda^j$ is $0\le j\le n$. No claim about that full restriction is made below.

<a id="part-a-logarithmic-angular-allowance-for-uniform-statement"></a>

#### (i) Statement

Let $m,\delta>0$ be fixed, $m$ integral, and $F$ a holomorphic row in the bidisk with $\delta\le |F|\le1$. Fix $0<\alpha<1$ and a nondecreasing sequence $L_k\ge1$, $k\ge0$, such that

$$
\sum_{k\ge0}L_k^{-\alpha}=S<\infty .
$$

 There are constants $C,D$ depending only on $m,\delta,\alpha,S$ and a column $G(t,\lambda)$, holomorphic in $|t|<1$ and continuous in $\lambda\in\mathbb T$ there, with

<a id="equation-a-logarithmic-angular-allowance-for-uniform-division-statement"></a>

$$
F(t,t\lambda)G(t,\lambda)=1,\quad \|G\|_\infty\le C,
       \qquad [t^n\lambda^j]G=0\quad\text{if }\
       \begin{cases}
       j\ne0 & (n=0),\\
       |j|> D n L_{\lfloor\log_2 n\rfloor} & (n\ge1).
       \end{cases}
\tag{20.6.8}
$$

 In particular the angular degree bound may be taken to be $D_\eta n(1+\log n)^{1+\eta}$ for any fixed $\eta>0$. For $F$ continuous on the closed bidisk one may require $G$ continuous up to $|t|=1$ as well, at a factor two cost. All assertions are uniform over the original parents.

<a id="part-a-logarithmic-angular-allowance-for-uniform-proof"></a>

#### (ii) Proof

Put $Y(t,\lambda)=Y_{f_\lambda}(t)$ in [(20.6.1)](#equation-a-synchronized-brownian-selection-for-disk-corona-statement-and-convention) with $f_\lambda(t)=F(t,t\lambda)$. Its common value at zero is $p(0)$ by the martingale construction. Choose a smooth cutoff $\chi$ on the real line equal to one on $[-1,1]$, zero outside $(-2,2)$. On positive integers use the partition $\chi(n)$ at $k=0$, and $\chi(2^{-k}n)-\chi(2^{1-k}n)$ at $k\ge1$. Write $Y_k$ for the corresponding disk polynomial bands. On $|t|\le1$ they satisfy

<a id="equation-a-logarithmic-angular-allowance-for-uniform-division-proof"></a>

$$
\|Y_k\|_\infty\le C_0,\qquad
      |Y_k(t,\lambda)-Y_k(t,\mu)|\le
             C_0 (2^k |\lambda-\mu|)^\alpha .
\tag{20.6.9}
$$

 Indeed on $|t|=1$ apply the band multiplier to $Y(r_k t,\cdot)$ with $r_k=\exp(-2^{-k})$, compensating by multiplying the symbol by $\exp(2^{-k} n)$. The positive-frequency support for $k\ge1$ has $2^{k-1}<n<2^{k+1}$. The resulting multipliers have uniformly integrable kernels, by rescaling a smooth function supported away from zero and using two finite differences. The first band consists of $n=1$. Apply [(20.6.1)](#equation-a-synchronized-brownian-selection-for-disk-corona-statement-and-convention) at $r_k$ and the maximum principle to obtain [(20.6.9)](#equation-a-logarithmic-angular-allowance-for-uniform-division-proof).

For $D\ge4$ convolve the $k$-th band in $\lambda$ with the Fejér probability kernel of degree

$$
d_k=\left\lfloor D\,2^{k-1}L_{\max(k-1,0)}\right\rfloor .
$$

 Call the new polynomial $V_k$. The angular $\alpha$-moment of the kernel is $\le C_\alpha(d_k+1)^{-\alpha}$, by integrating the bound $C(d_k+1)/(1+(d_k+1)^2\theta^2)$ on $[-\pi,\pi]$. Thus

$$
\sum_k\|Y_k-V_k\|_\infty
                                  \le C_\alpha C_0 D^{-\alpha} S.
$$

 Choose $D$ large enough to make this less than $1/2$. Then $V=Y-\sum_k(Y_k-V_k)$ is bounded and has precisely the required support inclusion, since its Taylor coefficients are the common constant and those of $\sum V_k$. These identities hold locally uniformly in the disk. Put $G=V\sum_{a\ge0}(1-F(t,t\lambda)V)^a$. The series converges uniformly. The support restriction is preserved under products, since $n\mapsto n L_{\lfloor\log_2 n\rfloor}$ is superadditive on positive integers by monotonicity of $L_k$, and the parent has $0\le j\le n$. This proves [(20.6.8)](#equation-a-logarithmic-angular-allowance-for-uniform-division-statement). For the logarithmic version choose $L_k=(k+1)^{1+\eta}$ and $\alpha>1/(1+\eta)$.

For a continuous parent use $G(rt,\lambda)$ at $r<1$ close to one, and divide by its pairing with $F(t,t\lambda)$. The pairing is within $1/2$ of 1 by uniform continuity of $F$, so the support and norm conclusions follow by the same argument.

<a id="part-a-logarithmic-angular-allowance-for-uniform-limitation"></a>

#### (iii) Limitation

With a constant $L_k$ the error estimate here is not summable. With a growing $L_k$ the bound does not imply convergence at any fixed pair $(t,\lambda)$ with $0<|t|<1,\ |\lambda|\ne1$ by the absolute majorant test. For instance a series with terms $2^{-k} t^{2^k}\lambda^{\lfloor 2^k L_k\rfloor}$ has the allowed support and converges uniformly for $|t|\le1,\ |\lambda|=1$, yet its terms do not tend to zero at any $t\ne0,\ |\lambda|>1$ if $L_k\to\infty$. This example tests the support inference only. A linear allowance with a fixed coefficient would already give division in a fixed two-sided angular annulus varying as a power of $|t|$, by the maximum principle along the two extremal slopes. Neither step gives the two original axes. One can ask whether the error can be paired against a functional annihilating the linear cone without adding absolute uniform errors at each scale.

<a id="proposition-a-graph-test-that-detects-the-brownian-selection"></a>

### Proposition 20.6.3. A graph test that detects the Brownian selection

This result concerns an obstruction to one use of [Proposition 20.6.1](#proposition-a-synchronized-brownian-selection-for-disk-corona-rows). The examples have a constant algebra inverse. They test the specific selected inverse, including its nonlinear dependence on the row.

<a id="part-a-graph-test-that-detects-the-statement"></a>

#### (i) Statement

Fix $m=2,\ 0<\delta<1$ and fix any sufficiently large finite ball parameter $M$ in [(20.6.3)](#equation-a-synchronized-brownian-selection-for-disk-corona-the-bounded-process-2). There is a number $b>0$, depending on this choice and the gap, with the following property. For each real $D\ge1$ there is a polynomial row $F$ on the bidisk, $\delta\le |F|\le1$, such that

<a id="equation-a-graph-test-that-detects-the-brownian-statement"></a>

$$
\inf_{V} \sup_{|t|<1,\ |\lambda|=1}
          |Y_{F(\cdot,\lambda\cdot)}(t)-V(t,\lambda)|\ge b,
\tag{20.6.10}
$$

 where $V$ is bounded, holomorphic in $t$, continuous in $\lambda$ for $|t|<1$, with all frequencies $t^n\lambda^j$ satisfying $|j|\le D n$. We do not even require $V$ to solve a division equation. This excludes a uniform approximation of this selection by spaces of increasing linear allowance. It does not exclude a bounded inverse in any such space.

Choose $\delta<a<1$, an integer $L>D$ sufficiently large, $J=L$ and $n_i=R^i$ for a fixed large integer $R$ to be specified. Set $N_i=4L n_i$ and use the profile from [Proposition 22.7.5](fourier-projections-and-rectangles.md#proposition-failure-of-uniform-square-estimates-for-smooth-fourier-cuts),

<a id="equation-a-graph-test-that-detects-the-brownian-statement-2"></a>

$$
h_n(q)=\frac{(1-q^n)^2}{n(1-q)},\qquad
 B(t,\lambda)=\sum_{i=1}^J t^{N_i} h_{n_i}(t\lambda^L),
 \qquad F(t,t\lambda)=(a+\epsilon B,\epsilon B).
\tag{20.6.11}
$$

 This is a bidisk polynomial since $N_i-(L-1)r\ge0$ for $0\le r<2n_i$. On the circle $|h_n(q)|\le\min(n|1-q|,4/(n|1-q|))$, so $B$ is uniformly bounded on the two-torus by two geometric sums. The same bound holds inside the bidisk by maximum modulus. Choose $\epsilon>0$ sufficiently small independently of $L$. The gap and upper bound hold, and $(1/a,-1/a)^t$ is an inverse.

Put $\xi=\bar\lambda^L$. Every admissible $V$ has mean $V(0)$ on $t=r\xi$, $\lambda$ Haar, at every $0<r<1$. Indeed all nonconstant radial terms have angular indices $j-Ln<0$ there. We show the second component of the selected inverse, initially zero, has a positive real boundary value bounded below uniformly at $t=\xi$ for every $\lambda$. The mechanism is a second-order term of the equation. It is important to control its remainder uniformly through all $L$ scales.

<a id="part-a-graph-test-that-detects-the-an-occupation-estimate"></a>

#### (ii) An occupation estimate

In this section keep $\lambda$ fixed and write $B(z)=B(z,\lambda)$, $u=1-|z|,\ d=|\xi-z|$, $P=P_\xi$ as in [(20.6.4)](#equation-a-synchronized-brownian-selection-for-disk-corona-stability-up-to-a-stopping-circle). Set

$$
H(z)=|B'(z)|^2+|B(z)||B'(z)|/u,\qquad
      G_y(z)=\log\left|\frac{1-\bar y z}{y-z}\right|^2 .
$$

 With normalized area $dA$, there are absolute constants independent of $L,\lambda$ such that

<a id="equation-a-graph-test-that-detects-the-brownian-an-occupation-estimate"></a>

$$
\int G_0 P |B'|^2\,dA\ge c>0,\qquad
    \sup_{y\in\mathbb D}\int G_y(z)\frac{P(z)}{P(y)}
                                  H(z)\,dA(z)\le C .
\tag{20.6.12}
$$

 The Green kernel is in the normalization of [Proposition 20.6.1](#proposition-a-synchronized-brownian-selection-for-disk-corona-rows), including for a process starting at $y$, by the disk Green formula.

For the upper bound let $A_n=\min(nd,(nd)^{-1})$ and $b_n=\min((nd)^2,(nd)^{-1})$. A single summand of $B$ is bounded by $C e^{-N_i u} A_{n_i}$ and its derivative by

$$
C e^{-N_i u/2} (N_i+1/d) A_{n_i}.
$$

 Indeed for $nd\le1$ use the polynomial form of $h_n$ and its derivative bound $C n$, and for $nd\ge1$ differentiate the fraction. Group products by their larger index $i$ and use $\sum_{j\le i} A_{n_j}\le C\min(1,n_i d)$. Then

$$
H\le C\sum_{i=1}^J e^{-N_i u/2} b_{n_i}
           \left((N_i+1/d)^2+(N_i+1/d)/u\right).
$$

 In particular

$$
\int \frac{u^2}{d^2} H\,dA\le C J/L .
$$

 For each term use $u/d\le1$ and $\int_{\mathbb T}b_n/d^2\,dm\le C n$ at fixed radius, by $d\asymp u+|\arg(z/\xi)|$, then integrate $(1+N_i u)^2 e^{-N_i u/2}$ in $u$.

On $|z-y|\ge|\xi-y|/2$ use $G_y(z)\le(1-|y|^2)(1-|z|^2)/|y-z|^2$. The kernel $G_y P/P(y)$ is bounded by $C u^2/d^2$. On the remaining region write $D_y=|\xi-y|$, so $d\asymp D_y,\ u\le 2D_y,\ P/P(y)\le C u/(1-|y|)$. On $|z|\ge1/2$ the circular mean of $G_y$ is $-2\log\max(|y|,|z|)\le C(1-|y|)$. Thus for each $n=n_i$ its contribution on this region is bounded by $C\min((nD_y)^2,(nD_y)^{-1})$, since

$$
\int_0^{2D_y} e^{-N_i u/2}
       \left(u (N_i+1/D_y)^2+(N_i+1/D_y)\right)\,du\le C .
$$

 For $N_iD_y\le1$ bound directly, and otherwise use exponential integration. The resulting sum is bounded. On $|z|<1/2$ the function $H$ is uniformly bounded by the polynomial estimates or Cauchy's inequality. The integral of $G_y P/P(y)$ there is uniformly bounded, using the same circular mean formula and $P(y)\ge(1-|y|)/2$, splitting at $|y|=1/2$. This proves the upper bound.

For the lower bound take disjoint regions

$$
1/N_i\le u\le 2/N_i,\qquad
                1/n_i\le\arg(z/\xi)\le 2/n_i .
$$

 There $|h_{n_i}(z/\xi)|\ge c_1$ since $n_i\arg(z/\xi)\in[1,2]$ and $n_i d\asymp1$. The carrier derivative in summand $i$ has magnitude at least $c_2 N_i$, while the other derivative there costs $C n_i$. For $j<i$ the bounds above give total derivative $O(N_i/R)$, by $A_{n_j}\le C n_j/n_i$. For $j>i$ the bound is $C N_i\sum_{l\ge1}(1+R^l)e^{-R^l/2}$. Choose $R$ large, and a lower threshold on $L$, to obtain $|B'|\ge c_3 N_i$. On each region $G_0 P\ge c u^2/d^2$, giving a contribution $\ge c n_i/N_i$. Summing proves [(20.6.12)](#equation-a-graph-test-that-detects-the-brownian-an-occupation-estimate).

<a id="part-a-graph-test-that-detects-the-conditioning-the-path-and-changing-the-column-coordinate"></a>

#### (iii) Conditioning the path and changing the column coordinate

Use $Z,\tau_r$ from [Proposition 20.6.1](#proposition-a-synchronized-brownian-selection-for-disk-corona-rows). On the stopped process change probability by density $P(Z_{\tau_r})$, of mean one. Denote this expectation by $\mathbb E_\xi$, suppressing the stopping depth. The laws are consistent up to earlier stopping times. Under this law

$$
dZ=dW+\bar\partial\log P(Z)\,ds,\qquad
          |\bar\partial\log P|=(1-|Z|^2)^{-1},
$$

 with $W$ a complex continuous martingale up to the stop and the same brackets as in [Proposition 20.6.1](#proposition-a-synchronized-brownian-selection-for-disk-corona-rows). This follows by multiplying the compensated process by $P(Z)$, applying the product rule and using the bounded stopped coefficients, first on bounded time intervals. Expected occupation integrals are the original ones weighted by $P(Z_s)$, by optional sampling. Thus [(20.6.12)](#equation-a-graph-test-that-detects-the-brownian-an-occupation-estimate) yields

<a id="equation-a-graph-test-that-detects-the-brownian-conditioning-the-path-and-changing-the"></a>

$$
\mathbb E_\xi I_r\le C,\quad
       \mathbb E_\xi I_r^2\le 2C^2,\qquad
       I_r=\int_0^{\tau_r} H(Z_s)\,ds .
\tag{20.6.13}
$$

 Indeed the remaining conditional expected integral at any prior time is bounded by the supremum in [(20.6.12)](#equation-a-graph-test-that-detects-the-brownian-an-occupation-estimate), by the Markov property and positivity. Order the two integration times for the second moment.

Write $b=\epsilon B(Z)$ locally in this paragraph and use $C$ for the column process. For $f=(a+b,b)$ the equation is $dC=T(b,\bar b,C)\,db$ under the original law, with $C_0=(1/a,0)^t$. Here $T$ is [(20.6.3)](#equation-a-synchronized-brownian-selection-for-disk-corona-the-bounded-process-2) with derivative row $(1,1)$, smooth in $b,\bar b$ and polynomial in $C$ on the fixed bounded range of [Proposition 20.6.1](#proposition-a-synchronized-brownian-selection-for-disk-corona-rows). Define $T_0(C)=T(0,0,C)$. Use the holomorphic polynomial

$$
\Phi(b,C)=C-b T_0(C)+\frac{b^2}{2}
               \big((D_C T_0)T_0-\partial_b T(0,0,C)\big).
$$

 The transformed process $U=\Phi(b,C)$ has differential

<a id="equation-a-graph-test-that-detects-the-brownian-conditioning-the-path-and-changing-the-2"></a>

$$
dU=\left(A(C)\bar b+O(|b|^2)\right)\,db,\qquad
                A(C)=\partial_{\bar b}T(0,0,C).
\tag{20.6.14}
$$

 The constant and the pure $b$ terms of $\Phi_b+\Phi_C T$ cancel, and there is no Itô second derivative since all complex brackets without conjugation vanish. The identity of differentials persists under the stopped change of probability including its drift. The remainders and Lipschitz bounds in this calculation depend only on the fixed $a,\delta,M$. At $C=C_0$,

<a id="equation-a-graph-test-that-detects-the-brownian-conditioning-the-path-and-changing-the-3"></a>

$$
A_2(C_0)=-\frac1{a^2}\left(\frac2a+
                                             \frac a{1+a^2}\right)<0 .
\tag{20.6.15}
$$

 Indeed $p_2=\bar b/|f|^2$, $v=0$ at $b=0,C=C_0$, and the second component of $-p(1,1)C+\eta v$ contributes $-1/a^3-\eta(0)/a^2$, with $\eta(0)=1/a+a/(1+a^2)$. The quadratic term in $v$ contributes zero.

The coefficient of $dZ$ in [(20.6.14)](#equation-a-graph-test-that-detects-the-brownian-conditioning-the-path-and-changing-the-2) is bounded by $C_1\epsilon^2 |B||B'|$. Under $\mathbb E_\xi$ its compensated martingale part has expected squared maximum $\le C_2\epsilon^4$ by the second-moment maximal inequality, boundedness of $B$ and [(20.6.13)](#equation-a-graph-test-that-detects-the-brownian-conditioning-the-path-and-changing-the). Its drift has total variation at most $C_3\epsilon^2 I_r$. Hence

<a id="equation-a-graph-test-that-detects-the-brownian-conditioning-the-path-and-changing-the-4"></a>

$$
\mathbb E_\xi\sup_{s\le\tau_r}|U_s-C_0|^2\le C_4\epsilon^4,\qquad
    \mathbb E_\xi\sup_{s\le\tau_r}|C_s-C_0|^2\le C_5\epsilon^2,
\tag{20.6.16}
$$

 the last inequality by the polynomial change of coordinate. In particular [(20.6.13)](#equation-a-graph-test-that-detects-the-brownian-conditioning-the-path-and-changing-the), [(20.6.14)](#equation-a-graph-test-that-detects-the-brownian-conditioning-the-path-and-changing-the-2), Cauchy–Schwarz and [(20.6.16)](#equation-a-graph-test-that-detects-the-brownian-conditioning-the-path-and-changing-the-4) give

<a id="equation-a-graph-test-that-detects-the-brownian-conditioning-the-path-and-changing-the-5"></a>

$$
\mathbb E_\xi (U_{\tau_r}-C_0)
    =\epsilon^2 A(C_0)\mathbb E_\xi
          \int_0^{\tau_r}\overline B B'\bar\partial\log P\,ds
                                      +O(\epsilon^3).
\tag{20.6.17}
$$

 For the error, multiply the bounded coefficient times $\epsilon^2 I_r$ by $\sup |C-C_0|+\epsilon$, then take expectations. This avoids a sum of one uniform error for each band.

<a id="part-a-graph-test-that-detects-the-boundary-values"></a>

#### (iv) Boundary values

Itô's formula for $|B(Z)|^2$ under the weighted law, with $B(0)=0$, gives

$$
2\Re\mathbb E_\xi\int_0^{\tau_r}\overline B B'
                 \bar\partial\log P\,ds
      =\mathbb E_\xi |B(Z_{\tau_r})|^2
                        -\mathbb E_\xi\int_0^{\tau_r}|B'|^2\,ds .
$$

 At fixed $L,\lambda$ the first term tends to zero as $r\downarrow0$: the angle has Poisson law of radius $1-r$ centered at $\xi$ and $B(\xi)=0$. This also shows that $\mathbb E_\xi(U_{\tau_r}-C_{\tau_r})\to0$ by the formula for $\Phi$. The second term with its minus sign tends to $-\int G_0 P |B'|^2\,dA$ by monotone convergence in the original probability.

To identify $\lim_r\mathbb E_\xi C_{\tau_r}$, denote by $V_s$ the $dZ$ coefficient of $C$ under the original law. It is bounded for each fixed polynomial and independent of the stopping depth. The product rule gives

$$
\mathbb E_\xi C_{\tau_r}
      = C_0+\mathbb E\int_0^{\tau_r} V_s\bar\partial P(Z_s)\,ds .
$$

 The limit equals the radial boundary value of the selected inverse at $\xi$. In fact the formula with $K_{s'\xi}$ of [Proposition 20.6.1](#proposition-a-synchronized-brownian-selection-for-disk-corona-rows) in place of $P$, first taking $r\downarrow0$ at fixed $s'<1$, gives its value at $s'\xi$. For $1/2\le s'<1$ the derivatives of the kernels are bounded by $C/|\xi-z|^2$ and converge to $\bar\partial P$. The dominating function is integrable for the Green measure $G_0\,dA$. This proves the identification at every tested point without using almost-everywhere radial limits on a moving graph.

By [(20.6.12)](#equation-a-graph-test-that-detects-the-brownian-an-occupation-estimate), [(20.6.15)](#equation-a-graph-test-that-detects-the-brownian-conditioning-the-path-and-changing-the-3) and [(20.6.17)](#equation-a-graph-test-that-detects-the-brownian-conditioning-the-path-and-changing-the-5) the real part of the second boundary component is at least $c_4\epsilon^2-C_6\epsilon^3$. Choose $\epsilon$ small enough for a positive lower bound and the parent gap. The constants are independent of $L,\lambda$. Integrate in $\lambda$ using bounded convergence and compare with the value at zero. For every admissible $V$ this difference is zero, so twice the distance in [(20.6.10)](#equation-a-graph-test-that-detects-the-brownian-statement) bounds the positive quantity from below. This proves [(20.6.10)](#equation-a-graph-test-that-detects-the-brownian-statement).

The obstruction is already visible for parents with a direction of constant inversion. The tilted path calculation applies whenever the first antiholomorphic derivative of the lifted coefficient at the initial column is nonzero in the tested direction. One can ask whether changing the initial column or the rule can remove the effect on all such graphs while retaining exact division and a uniform norm bound.

<a id="proposition-continuation-at-an-exit-point-and-a-constraint-on-disk"></a>

### Proposition 20.6.4. Continuation at an exit point and a constraint on disk lifts

A necessary condition on local stochastic rules for pairs. It makes the graph effect of [Proposition 20.6.3](#proposition-a-graph-test-that-detects-the-brownian-selection) unavoidable for the class below. The proof attaches a second disk by a moving automorphism. It does not require a universal invariant family of balls as an input.

<a id="part-continuation-at-an-exit-point-and-class-and-result"></a>

#### (i) Class and result

Fix $0<\delta<1$, write $S=|f|^2,\ p=f^*/S,\ v=C-p$ when $fC=1$. Suppose that on all holomorphic disk rows $f$ of length two with $\delta<|f|<1$ on a neighborhood of the closed disk we use the equation

<a id="equation-continuation-at-an-exit-point-and-a-class-and-result"></a>

$$
dC=T(f,C)[f']\,dZ,\quad C_0=p(f(0)),\qquad
 T(f,C)[a]=-p(aC)+v\{\eta(S)(a p)+k(S)(a v)\},
\tag{20.6.18}
$$

 with smooth complex-valued $\eta,k$ for $\delta^2<S<1$. Use the Brownian convention of [Proposition 20.6.1](#proposition-a-synchronized-brownian-selection-for-disk-corona-rows). Assume that for all these profiles the processes exist and have a common almost sure bound $K$ up to exit. The inverse constraint is preserved by the equation. The polynomial formula can be used on all columns for purposes of local existence.

This form includes the smooth unitarily equivariant rules that preserve the constraint, are complex linear in the row increment and holomorphic in the free column variable on the entire fiber. Indeed rotate $f$ to $(\sqrt S,0)$. The first coordinate of the differential is forced. Rotating the free coordinate $v_2$ by $e^{i\theta}$ rotates $a_2$ by $e^{-i\theta}$. Hence the coefficient of $a_1$ in the second coordinate has degree one in $v_2$, and that of $a_2$ degree two by their Taylor series. The initial column depending equivariantly only on the starting row must be $p$.

For every $S\in(\delta^2,1)$ there is a positive finite $R(S)$, the supremum of $|v|^2$ at exit over the supports specified below, such that

<a id="equation-continuation-at-an-exit-point-and-a-class-and-result-2"></a>

$$
\begin{gathered}
 \eta(S)=S R'(S)/R(S)\ \text{is real},\qquad
 k(S)=1/(S R(S)),\\
 R'(S)\ge R(S)/S+2/S^2,\qquad
 \eta(S)>1.
 \end{gathered}
\tag{20.6.19}
$$

 In particular [(20.6.10)](#equation-a-graph-test-that-detects-the-brownian-statement) holds for the rule [(20.6.18)](#equation-continuation-at-an-exit-point-and-a-class-and-result) with its terminal conditioning as in [Proposition 20.6.1](#proposition-a-synchronized-brownian-selection-for-disk-corona-rows), with a positive constant allowed to depend on the rule. The disk gap and uniform bound requirements are important. There is no statement here about disk solutions that use nonlocal information.

<a id="part-continuation-at-an-exit-point-and-exit-supports-and-continuation"></a>

#### (ii) Exit supports and continuation

For every profile let $(f(Z_T),C_T)$ have its joint law at disk exit $T$. Let $\mathcal R$ be the union of these supports followed by closure within $\delta<|f|<1,\ fC=1,\ |C|\le K$. The frozen-row fiber at each $f$ is nonempty by the constant profile, compact and equivariant. Every support point for one profile can be realized with a specified exit direction in the joint support including $Z_T$, by compactness. Precompose by a rotation to take this direction to 1. Rotational invariance and the complex-linear differential give the same law after this identification.

The two continuation facts used below are these.

- From a state $(f_*,C_*)\in\mathcal R$, along every sufficiently short straight row segment in the shell, deterministic transport $dC=T(f,C)[df]$ takes the state to another state of $\mathcal R$. One can concatenate segments while the ordinary differential equation stays bounded in the shell.

- Let $g$ be a new disk profile with $g(-1)=f_*$, and suppose its deterministic transport along $[-1,0]$ from $C_*$ is defined with finite range and ends at $C_1$. Start [(20.6.18)](#equation-continuation-at-an-exit-point-and-a-class-and-result) on $g$ at $C_1$ instead of its prescribed initial column. Its path is bounded by $K$ almost surely and its joint exit state belongs to $\mathcal R$ almost surely.

Here are details justifying the use of supports and the boundedness in the second assertion. First take the state in the support of a single profile $f$ at 1. With $0<r<1$ set

$$
\phi_r(z)=\frac{z-r}{1-rz},\qquad
 h_r(z)=f(z)+g(\phi_r(z))-f_* .
$$

 It is an admissible profile for $r$ sufficiently close to 1. Away from $1$, $\phi_r\to-1$ locally uniformly up to the circle, and near $1$ the $f$ term stays uniformly close to $f_*$. Compactness of the two closed-disk row ranges in the open shell proves the claim. In the second coordinate chart $w=\phi_r(z)$, the profile $h_r(\phi_r^{-1}(w))$ tends in $C^1$ to $g(w)$ on compact sets of the closed disk missing $-1$.

We record the elementary support details to handle the shrinking region in the first chart.

1. For any tolerance, on a circle of radius $s<1$ sufficiently near 1 the process for $f$ can first hit that circle near $1$ with column near $C_*$ with positive probability. This follows by almost sure convergence at exit and the joint support. For fixed $s$ the same open test, slightly enlarged, holds for $h_r$ as $r\uparrow1$, by uniform convergence of coefficients and initial values on the smaller disk. For clarity, on compact ranges truncate the column coefficients outside a larger ball to be globally Lipschitz. The second-moment maximal inequality for the stochastic integrals and Gronwall's inequality give convergence in probability uniformly on bounded time intervals. Increase the deterministic time cutoff to cover the stopping time, which is almost surely finite. The known bound makes truncation immaterial.

2. On a fixed profile the process starting from an interior point can with positive probability follow any specified piecewise smooth interior path and its deterministic transport to prescribed accuracy in arbitrarily short time, provided this transport stays finite. Parametrize the path on a unit interval and run it in time $\varepsilon$. Add its deterministic velocity to the Brownian driver. The law on the finite interval is equivalent to the original one by the exponential density for a deterministic square-integrable drift (or use polygonal paths and the ordinary translated Gaussian increments with unchanged bridges). On rescaling time, the noise has coefficient $\sqrt\varepsilon$, so the same maximal inequality and the ordinary integral estimate with the path speed give convergence in probability to the prescribed transport. Use a compact neighborhood of the path and truncate before passing to the limit. This also works from a sufficiently small open neighborhood of a starting state. The probabilities need not be bounded below as $r\uparrow1$.

3. Apply this steering after the hit in step 1. Join to the real point $s$ by a short path, then follow the diameter from $s$ to $r$, the point corresponding to $w=0$. On the short joining path in $|z|\le s$ the derivatives of $h_r$ are bounded by the bound for $f'$ plus one for sufficiently large $r$. On the diameter, the variation of $f$ is at most $(1-s)\|f'\|_\infty$, whereas $\phi_r$ runs from $\phi_r(s)\to-1$ to 0. Continuous dependence for the ordinary equation in row variation norm shows that the transported column can be made arbitrarily close to $C_1$. Indeed one compares to the path $g\circ\phi_r$, with uniformly bounded total variation, an error of size $O_f(1-s)$ in values and variation, and the missing initial segment tending to zero. The tolerance for the final steering in the physical disk can be arbitrarily small after $r$ is fixed, so its endpoint can be taken as close to 0 as desired in the $w$ chart.

4. Continue from such states with ordinary Brownian motion. Under the automorphism the driver changes to complex Brownian motion with the conformal time change $d\tau=|\phi_r'(Z)|^2 ds$, by the complex brackets and harmonicity. The chain rule gives exactly [(20.6.18)](#equation-continuation-at-an-exit-point-and-a-class-and-result) for $h_r\circ\phi_r^{-1}$. Equivalently this follows by applying the inverse automorphism to the new driver. The strong Markov property applies at the first stop followed by the prescribed finite steering time on its positive-probability event. Conditional on almost every resulting state, the future has the bound $K$ and its exit pair lies in $\mathcal R$, since these properties hold for the original profile $h_r$. Choose such a state for each successively smaller tolerance. The future laws converge, with column cutoff outside $K+1$, to the law for $g$ started at $C_1$. To see this, couple the new drivers by the same Brownian increments. Exit times from starting points tending to 0 converge almost surely to the exit time from 0, since the path immediately visits the exterior after reaching the circle, by the one-dimensional normal projection. The limiting path up to exit stays a positive distance from $-1$ almost surely by compactness and the nonatomic exit law. Localize away from that point and at a bounded time, and apply step 1's estimate on the common time interval. On the vanishing remaining time the localized bounded coefficients give a vanishing error in probability by the same inequality. Then remove the localization. Hence the limit stays within $K$, so the column cutoff is inactive, and the exit pair belongs to the relatively closed set $\mathcal R$. No positive lower bound on the probability of attachment was used.

For the deterministic transport assertion take $g$ affine along the new diameter with its endpoints the two prescribed rows, for a sufficiently short segment. Steer in the second chart from 0 nearly to 1, and finish by Brownian exit. For a fixed smooth profile the latter column displacement tends to zero in probability as the starting point tends to 1 by the expected exit time $1-|w|^2$ and a stopped coefficient bound. The exit location tends to 1 in probability. This yields the endpoint in $\mathcal R$ by closure. For a state in the closure of the original supports use approaching states, replacing $g$ by $g+f_*^{(j)}-f_*$ at each attachment. Ordinary continuous dependence and the bounded-coefficient argument in step 4 prove both assertions in the limit.

<a id="part-continuation-at-an-exit-point-and-consequences-of-the-continuation"></a>

#### (iii) Consequences of the continuation

Define $R(S)=\max\{|v|^2:(f,C)\in\mathcal R\}$ for each fixed row of squared length $S$; this is independent of its direction by equivariance. It is positive. From $(f,p)$ with $f=(\sqrt S,0)$, transport along a small segment with increment in the second row coordinate. At the start the column differential is zero, while the second component of $p$ changes to first order by the conjugate of the second increment divided by $S$. A subsequent real radial change restores the length and keeps the free component nonzero.

On $f=(\ell,0)$, radial complex transport satisfies

$$
d v_2=\eta(|\ell|^2)v_2\,d\ell/\ell .
$$

 Short segments and their reverses preserve the endpoint fibers bijectively, since for these segments the equation is linear on the free component. Thus their multipliers give the same ratio for the maximal radii. Along the positive real line this gives smoothness and $S R'/R=\Re\eta$. Along an imaginary infinitesimal displacement of $\ell=\sqrt S$ the derivative of this radial maximum is zero, giving $\Im\eta=0$.

Now start at a maximizing column with $v=(0,\sqrt{R(S)})^t$. Move along $(\sqrt S,x)$ with complex increment $dx$ at $x=0$. The differential of $|v|^2$ there is

$$
2\Re\left[\sqrt{R(S)}(k(S)R(S)-1/S)\,dx\right].
$$

 Since the upper bound $R(S+|x|^2)$ changes only to second order, this must vanish in every direction. It gives the value of $k$ in [(20.6.19)](#equation-continuation-at-an-exit-point-and-a-class-and-result-2).

<a id="part-continuation-at-an-exit-point-and-the-stochastic-restriction"></a>

#### (iv) The stochastic restriction

Write $L(S)=1/S+R(S)$. For any fixed row $f$, maximizing $C$, and row direction $a$, let $g(z)=f+\epsilon a z(z+1)$. This stays in the shell for small $\epsilon$. From $-1$ to 0 it goes out and retraces a straight segment, so the deterministic transport there returns the same $C$. Apply [Proposition 20.6.4(ii)](#part-continuation-at-an-exit-point-and-exit-supports-and-continuation) to start at the center with that column. The exit norm squared is bounded by $L(|g|^2)$. Taking expectation and using Itô's formula at small $\epsilon$ gives

<a id="equation-continuation-at-an-exit-point-and-a-the-stochastic-restriction"></a>

$$
\|T(f,C)[a]\|^2\le L'(S)|a|^2+L''(S)|a f^*|^2 .
\tag{20.6.20}
$$

 In detail the mean column square is $L(S)$ plus the integral in expectation of $\epsilon^2|2Z+1|^2\|T(g,C_s)[a]\|^2$. The common bound and smoothness give $C_s\to C$ in probability up to exit by the maximal inequality. Divide the increase by $\epsilon^2$ and use dominated convergence for time times probability, noting the exit time has finite mean. The limit is $2\|T(f,C)[a]\|^2$, by the mean square of $z(z+1)$ on the circle. The mean increase of $L(|g|^2)$ divided by $\epsilon^2$ tends to twice the right side in [(20.6.20)](#equation-continuation-at-an-exit-point-and-a-the-stochastic-restriction) by Taylor expansion, since the mean and pure second moment of $z(z+1)$ vanish.

Taking $f=(\sqrt S,0)$, $a=(0,1)$ gives $L'\ge R/S+1/S^2$, or [(20.6.19)](#equation-continuation-at-an-exit-point-and-a-class-and-result-2). Retaining both directions gives the stronger restriction

<a id="equation-continuation-at-an-exit-point-and-a-the-stochastic-restriction-2"></a>

$$
S R\,\eta'(S)\left(\frac{\eta(S)-1}{S}
                            -\frac{2}{S^2 R}\right)
                          \ge\frac{(1+\eta(S))^2}{S^2}.
\tag{20.6.21}
$$

 Indeed in variables $\alpha=a p,\ \beta=a v$, $|a|^2=S|\alpha|^2+|\beta|^2/R$, and the left side of [(20.6.20)](#equation-continuation-at-an-exit-point-and-a-the-stochastic-restriction) is $|\alpha+\beta|^2/S+R|\eta\alpha+k\beta|^2$. The two diagonal entries of the difference of forms are the two factors on the left in [(20.6.21)](#equation-continuation-at-an-exit-point-and-a-the-stochastic-restriction-2), with off-diagonal entry $-(1+\eta)/S$. Both diagonals must be positive.

<a id="part-continuation-at-an-exit-point-and-the-graph-effect"></a>

#### (v) The graph effect

For [(20.6.11)](#equation-a-graph-test-that-detects-the-brownian-statement-2) compute $T((a+b,b),C)[(1,1)]$ in the notation of [Proposition 20.6.3(iii)](#part-a-graph-test-that-detects-the-conditioning-the-path-and-changing-the-column-coordinate). Its second-coordinate derivative in $\bar b$ at $b=0,\ C=(1/a,0)^t$ is

$$
-(1+\eta(a^2))/a^3 <0 .
$$

 All smooth polynomial-in-column estimates there apply on a fixed compact range by the common path bound. The polynomial coordinate change, occupation estimates and identification of the boundary test in [Proposition 20.6.3](#proposition-a-graph-test-that-detects-the-brownian-selection) apply without alteration. This proves [(20.6.10)](#equation-a-graph-test-that-detects-the-brownian-statement) for every rule in [Proposition 20.6.4(i)](#part-continuation-at-an-exit-point-and-class-and-result).

The path bound is stronger than boundedness of an analytic solution after conditioning. Formula [(20.6.20)](#equation-continuation-at-an-exit-point-and-a-the-stochastic-restriction) comes from an exit-state maximum and may not be imposed on an arbitrary solution chosen for each whole row. Thus the obstruction does not apply to the unrestricted corona problem. One further question is whether a family of local rules with parameters changing with the aperture could have a common path bound and escape the graph estimates. The constants in [Proposition 20.6.3](#proposition-a-graph-test-that-detects-the-brownian-selection) involve derivatives of the rule, while [(20.6.21)](#equation-continuation-at-an-exit-point-and-a-the-stochastic-restriction-2) is a one-sided curvature restriction.

<a id="lemma-one-parent-for-all-bounded-equivariant-lifts"></a>

### Lemma 20.6.5. One parent for all bounded equivariant lifts

The constants and the order of choice in [Proposition 20.6.4](#proposition-continuation-at-an-exit-point-and-a-constraint-on-disk) can be strengthened. We take the same parent for the entire class of rules with a prescribed path bound. A slowly varying first coordinate samples a range of moduli on the graph. Squaring the angular profile of [Proposition 20.6.3](#proposition-a-graph-test-that-detects-the-brownian-selection) makes a first-derivative occupation integral uniformly bounded.

<a id="part-one-parent-for-all-bounded-equivariant-simultaneous-lower-bound"></a>

#### (i) Simultaneous lower bound

Fix $0<\delta<1,\ K<\infty$. For every $D\ge1$ there is one bidisk polynomial pair $F$ with $\delta\le|F|\le1$ and an algebra inverse of norm $\le C_\delta$ such that for **each** rule [(20.6.18)](#equation-continuation-at-an-exit-point-and-a-class-and-result) satisfying its hypotheses with bound $K$, the conditioned inverse $Y$ for $F(t,t\lambda)$ satisfies [(20.6.10)](#equation-a-graph-test-that-detects-the-brownian-statement) with the same $b=b(\delta,K)>0$. Moreover the same test gives the lower bound on every convex combination of these inverses, with weights independent of $(t,\lambda)$. Rules may be chosen after seeing $F$, but one uses the same rule for all angles of that parent. A common bound on the derivatives of the rules is not assumed.

On each fixed closed interval strictly inside $(\delta^2,1)$, $\eta,k$ of [(20.6.18)](#equation-continuation-at-an-exit-point-and-a-class-and-result) are bounded in terms of that interval and $\delta,K$. Indeed $R\le K^2$ and $R(S)\ge S/\delta^4-1/S$ by integrating $(R/S)'\ge2/S^3$ from [(20.6.19)](#equation-continuation-at-an-exit-point-and-a-class-and-result-2). Thus $k$ is bounded. Also $\eta>1$ is increasing by [(20.6.21)](#equation-continuation-at-an-exit-point-and-a-the-stochastic-restriction-2) and $\int\eta(S)\,dS/S$ on a slightly larger interval is bounded by the endpoint difference of $\log R$. This proves the assertion. In what follows all squared row lengths lie in one such compact interval.

Choose $a_0=(1+\delta)/2$ and small $\tau>0$, and put $A(t)=a_0+\tau t$. As in [(20.6.11)](#equation-a-graph-test-that-detects-the-brownian-statement-2) choose $L>D$ a sufficiently large integer, $J=L,\ n_i=n_1 R_0^{i-1},\ N_i=8L n_i$, with $R_0$ a fixed large integer and $n_1$ a large integer. Set

<a id="equation-one-parent-for-all-bounded-equivariant-lifts-simultaneous-lower-bound"></a>

$$
B(t,\lambda)=\sum_{i=1}^J t^{N_i} h_{n_i}(t\lambda^L)^2,\qquad
 F(t,t\lambda)=(A(t)+\epsilon B(t,\lambda),\epsilon B(t,\lambda)).
\tag{20.6.22}
$$

 The angular polynomial now has degree $<4n_i$ in its argument. The same support and geometric sum checks as in [Proposition 20.6.3](#proposition-a-graph-test-that-detects-the-brownian-selection) prove polynomial admissibility for $\tau,\epsilon$ small. The inverse $(1,-1)^t/A(t)$ is available. We keep $\tau$ small but fixed while decreasing $\epsilon$, then take $n_1\ge\epsilon^{-2}$, increasing it if needed.

<a id="part-one-parent-for-all-bounded-equivariant-occupation-bounds"></a>

#### (ii) Occupation bounds

Use $u,d,\xi,P,G_y,\mathbb E_\xi$ as in [Proposition 20.6.3](#proposition-a-graph-test-that-detects-the-brownian-selection). All estimates involving the path are uniform over the stops $\tau_r$ there. Suppress $\lambda$ in $B$. Put

$$
H=|B'|^2+|B'|/u+1/u,\qquad
 \mathcal N(H)=\sup_{y\in\mathbb D}
       \int G_y P H\,dA/P(y).
$$

 Then

<a id="equation-one-parent-for-all-bounded-equivariant-lifts-occupation-bounds"></a>

$$
\mathcal N(H)\le C,\quad \int G_0 P |B'|^2\,dA\ge c,\quad
      \int G_0 P |B|/u\,dA\le C/N_1 .
\tag{20.6.23}
$$

 Indeed the bound on the derivative of one profile becomes $C e^{-N_i u/2}(N_i+1/d)\min((n_i d)^2,(n_i d)^{-1})$ by the product rule. The majorant in [Proposition 20.6.3(ii)](#part-a-graph-test-that-detects-the-an-occupation-estimate) for its $H$ therefore works for both derivative terms here, using the same grouping for the square. Denote this rotation-invariant majorant relative to $\xi$ by $H_*(z,\xi)$. For $1/u$ use the same Green split there. The far-region integral is bounded by integrating $Cu/d^2$, and in the near region the circular mean estimate gives $C\int_0^{2|\xi-y|}du$ outside $|z|<1/2$. On that interior disk use the bounded-integrand estimate there. The lower bound uses the same windows since $|h_{n_i}|^2\ge c$ on them. For the last assertion $|B|\le C e^{-N_1 u/2}$ by the geometric bound, and the mean of $P$ is 1. We will also use

<a id="equation-one-parent-for-all-bounded-equivariant-lifts-occupation-bounds-2"></a>

$$
\int G_0 P\, d^{1/2} H_*\,dA\le C n_1^{-1/2}.
\tag{20.6.24}
$$

 Here $d^{1/2}$ is the square root of distance. On $|z|\ge1/2$ use the proof of [(20.6.12)](#equation-a-graph-test-that-detects-the-brownian-an-occupation-estimate) with $\int b_n/d^{3/2}\,dm\le C n^{1/2}$ in place of $\int b_n/d^2\,dm\le C n$, giving $C n^{1/2}/N$ per term. On the inner disk the majorant is exponentially small in $N_1$ by its explicit formula.

For an adapted scalar $X_s$ write $\|X\|_*=(\mathbb E_\xi\sup_{s\le\tau_r}|X_s|^2)^{1/2}$. When $b_s\ge0$ has remaining conditional expected integral $\le C$ at every stopping time, we use

<a id="equation-one-parent-for-all-bounded-equivariant-lifts-occupation-bounds-3"></a>

$$
\mathbb E_\xi\int |X|^2 b_s ds\le C\|X\|_*^2,\qquad
   \left\|\int |X| b_s ds\right\|_{L^2(\mathbb P_\xi)}
                                                \le 2C\|X\|_* .
\tag{20.6.25}
$$

 The first estimate follows by integrating first-hit bounds for the running maximum in its squared level, for the continuous processes used here. For the second, pair with a bounded terminal random variable, condition it at each time, and apply Cauchy–Schwarz with the first estimate to $X$ and that martingale, then the second-moment maximal inequality. The same first-hit proof applies to the martingale using its right-continuous version. By the Markov argument of [(20.6.13)](#equation-a-graph-test-that-detects-the-brownian-conditioning-the-path-and-changing-the) we can use $H(Z_s)$ for $b_s$. In particular stochastic integration of $X$ times an adapted coefficient bounded by $1+|B'|$ against $dZ$ has $\|\cdot\|_*$ bounded by $C\|X\|_*$: use the first estimate for its martingale part and the second for its drift. For integrand bounded by $|B|$ alone this bound improves to $C N_1^{-1/2}$, by [(20.6.23)](#equation-one-parent-for-all-bounded-equivariant-lifts-occupation-bounds) for the martingale and the ordered second moment as in [(20.6.13)](#equation-a-graph-test-that-detects-the-brownian-conditioning-the-path-and-changing-the) for the drift, with $|B|/u\le C H$.

<a id="part-one-parent-for-all-bounded-equivariant-uniform-expansion-of-the-second-component"></a>

#### (iii) Uniform expansion of the second component

Along the path put $b=\epsilon B,\ S=|(A+b,b)|^2$. The inverse constraint gives $C_1=1/A+O(|b|)$, and $p_2=\bar b/S,\ v_1=-b v_2/(A+b)$. Using the bounds of [Lemma 20.6.5(i)](#part-one-parent-for-all-bounded-equivariant-simultaneous-lower-bound) in [(20.6.18)](#equation-continuation-at-an-exit-point-and-a-class-and-result) yields the exact differential with bounded remainders

<a id="equation-one-parent-for-all-bounded-equivariant-lifts-uniform-expansion-of-the-second-component"></a>

$$
dC_2=O(|C_2|+|b|)\,dA(Z)
       +\left(-\frac{1+\eta(S)}{A S}\bar b
                  +O(|C_2|+|b|^2)\right)\,db .
\tag{20.6.26}
$$

 Here $dA(Z)=\tau\,dZ$ denotes the differential of the analytic function $A$, as distinct from normalized area in the integrals. For the second coefficient use $p_1+p_2=1/A+O(|b|)$ and $|v_2|^2\le C(|C_2|+|b|^2)$. No derivative of $\eta$ occurs.

Since $C_2(0)=0$, [(20.6.25)](#equation-one-parent-for-all-bounded-equivariant-lifts-occupation-bounds-3) applied to the stochastic integrals gives

$$
\|C_2\|_*\le C(\tau+\epsilon)\|C_2\|_*
                             +C(\epsilon^2+\tau\epsilon N_1^{-1/2}).
$$

 The constants are independent of $\tau,\epsilon$ sufficiently small, by the fixed compact interval in [Lemma 20.6.5(i)](#part-one-parent-for-all-bounded-equivariant-simultaneous-lower-bound). Choose $\tau,\epsilon$ small enough to absorb the first term. With $n_1\ge\epsilon^{-2}$ this gives $\|C_2\|_*\le C\epsilon^2$. Consequently

<a id="equation-one-parent-for-all-bounded-equivariant-lifts-uniform-expansion-of-the-second-component-2"></a>

$$
\mathbb E_\xi C_2(\tau_r)=
     -\epsilon^2\mathbb E_\xi\int_0^{\tau_r}
       \frac{1+\eta(S)}{A S}\overline B B'\bar\partial\log P\,ds
                            +O((\tau+\epsilon)\epsilon^2).
\tag{20.6.27}
$$

 In estimating the error the term $\tau\epsilon N_1^{-1/2}$ is at most $\tau\epsilon^2$. The bound holds uniformly for all angles.

Put $s_\xi=|A(\xi)|^2$. After integration in Haar $\lambda$, the coefficient inside [(20.6.27)](#equation-one-parent-for-all-bounded-equivariant-lifts-uniform-expansion-of-the-second-component-2) may be replaced by the positive real number

$$
c_\xi=\frac{1+\eta(s_\xi)}{a_0 s_\xi}
$$

 at an error in the mean of at most

<a id="equation-one-parent-for-all-bounded-equivariant-lifts-uniform-expansion-of-the-second-component-3"></a>

$$
C\epsilon^2\{\tau+\epsilon+
            C_\tau(\sqrt\epsilon+\epsilon^{-1/2}n_1^{-1/2})\}.
\tag{20.6.28}
$$

 In fact the denominator costs $O(\tau+\epsilon)$ uniformly. When $d\le\epsilon$, $|S-s_\xi|\le C\epsilon$. Monotonicity bounds the numerator difference by $\eta(s_\xi+C\epsilon)-\eta(s_\xi-C\epsilon)$. Its mean over $\lambda$ is $\le C_\tau\sqrt\epsilon$: the law of $s_\xi=a_0^2+\tau^2+2a_0\tau\Re\xi$ gives mass $\le C_\tau\sqrt\epsilon$ to every interval of length $2C\epsilon$, by the elementary cosine distribution, and the total variation of $\eta$ on the chosen interval is bounded. Integrate this difference against $d\eta$ by Fubini, equivalently averaging the indicators of the intervals. The remaining absolute path integral is bounded by [(20.6.23)](#equation-one-parent-for-all-bounded-equivariant-lifts-occupation-bounds) uniformly in $\lambda$. On $d>\epsilon$ use boundedness and [(20.6.24)](#equation-one-parent-for-all-bounded-equivariant-lifts-occupation-bounds-2) with factor $\epsilon^{-1/2}$. This proves [(20.6.28)](#equation-one-parent-for-all-bounded-equivariant-lifts-uniform-expansion-of-the-second-component-3) without a uniform modulus of continuity of the rules.

<a id="part-one-parent-for-all-bounded-equivariant-the-common-test"></a>

#### (iv) The common test

As in [Proposition 20.6.3(iv)](#part-a-graph-test-that-detects-the-boundary-values),

$$
\lim_{r\downarrow0}\Re\mathbb E_\xi
       \int_0^{\tau_r}\overline B B'\bar\partial\log P\,ds
                          =-\tfrac12\int G_0 P |B'|^2\,dA .
$$

 The right side is $\le-c$ by [(20.6.23)](#equation-one-parent-for-all-bounded-equivariant-lifts-occupation-bounds). The radial boundary identification of [Proposition 20.6.3](#proposition-a-graph-test-that-detects-the-brownian-selection) applies separately for every fixed polynomial and rule. All limiting means are justified by the common path bound and the occupation estimate. Since $c_\xi$ is bounded below by a positive constant, first choose $\tau$ sufficiently small, then $\epsilon$ sufficiently small depending on $\tau$, and $n_1\ge\epsilon^{-2}$. We obtain

<a id="equation-one-parent-for-all-bounded-equivariant-lifts-the-common-test"></a>

$$
\lim_{\rho\uparrow1}\Re\int_{\mathbb T}
                         Y_2(\rho\bar\lambda^L,\lambda)\,dm(\lambda)
                                           \ge c_0\epsilon^2 .
\tag{20.6.29}
$$

 All choices are uniform over rules. Subtract the zero initial second coordinate and use the mean identity in [Proposition 20.6.3(i)](#part-a-graph-test-that-detects-the-statement) for every comparison column. This proves [Lemma 20.6.5(i)](#part-one-parent-for-all-bounded-equivariant-simultaneous-lower-bound) with $b=c_0\epsilon^2/2$. The mean is linear and has the indicated sign for all choices, so convex averaging preserves the obstruction.

This test targets approximation of a prescribed inverse. The test on an actual inverse distance for the original parent is small, since the displayed inverse of [(20.6.22)](#equation-one-parent-for-all-bounded-equivariant-lifts-simultaneous-lower-bound) is analytic in the bidisk. In particular, a lower bound for division based on the rejected frequencies of an arbitrary fiber solution would need to control changes by the kernel of the row.

<a id="section-flat-jets-cutoffs-and-fractional-means"></a>

## 20.7. Flat jets, cutoffs and fractional means

The cutoff example rules out a centered variance estimate even where a signed drift remains bounded. The fractional-mean example rules out the proposed disk decomposition for every fixed finite enlargement. The separating symbols there are Laurent polynomials and even a constant row can occur. The construction gives no divergent inverse cost.

<a id="proposition-a-cutoff-variance-obstruction-and-division-on-analytic-disks"></a>

### Proposition 20.7.1. A cutoff variance obstruction and division on analytic disks

Adversarial test for [Proposition 4.6.4](extremal-probabilities.md#proposition-polynomial-centers-and-inverse-columns-for-minimal-moment-measures) and [Proposition 4.6.5](extremal-probabilities.md#proposition-cancellation-without-a-positive-transition-between-moment-measures). A tempting way to estimate a second centered moment would replace one of the two multipliers by a smooth frequency cutoff using [(4.6.30)](extremal-probabilities.md#equation-polynomial-centers-and-inverse-columns-for-minimal-exact-short-multiplier-tests), then estimate its squared deviation from the center in the same norm as the other factor. This fails for every fixed compact frequency cutoff equal to one near zero. The failure occurs on a class where the signed drift is uniformly bounded.

<a id="part-a-cutoff-variance-obstruction-and-division-failure-of-the-variance-estimate"></a>

#### (i) Failure of the variance estimate

Fix $0<\eta\le1$ and a continuous function $\Theta$ of compact support on $\mathbb R^2$, equal to one near the origin. On torus polynomials use the Fourier multiplier $P_N$ with symbol $\Theta(k/N,l/N)$. This includes smooth compact cutoffs with an arbitrarily large fixed plateau, as in [(4.6.30)](extremal-probabilities.md#equation-polynomial-centers-and-inverse-columns-for-minimal-exact-short-multiplier-tests). For every positive integer $s$ there are

- a polynomial $F=(f,0)$ of gap at least $1/4$ and bound $3/4$ on the whole closed bidisk, with support in $k,l\ge\kappa(k+l)$ for some $\kappa>0$ independent of $s$,

- measures $\mu,\nu=F\wedge\mu$ annihilating $A_\eta$, with $\|\nu\|=1$, and common minimum measures for [Proposition 4.6.4](extremal-probabilities.md#proposition-polynomial-centers-and-inverse-columns-for-minimal-moment-measures),

such that $E_N=0$ for **every** dyadic $N\ge1$, yet for $s$ distinct such scales

<a id="equation-a-cutoff-variance-obstruction-and-division-on-failure-of-the-variance-estimate"></a>

$$
\int |P_N F-b_N|^2d\rho\ \ge c>0 .
\tag{20.7.1}
$$

 The constants may depend on the cutoff and fixed parameters. The actual $F$ equals $b_N$ on the common lift. The row has an explicit original inverse $(1/f,0)^T$ of norm at most four.

Choose $(a,b)=(1,2)$ or $(2,3)$ so that $\Theta$ differs at two points of the strictly positive quadrant on the same line $a x+b y=\text{constant}$. Otherwise it is invariant along segments in both independent directions and locally constant on this quadrant, which contradicts the two assumptions on $\Theta$. By interchanging the points and approximating all parameters by dyadic rationals choose points

$$
P=(u,v),\qquad P'=P+\tau(-b,a),\qquad \tau>0 ,
$$

 still strictly positive and with unequal values. Take a small positive dyadic rational $\sigma$ so that the segments of displacements $r(-b,a)$ from each point for $0\le r\le2\sigma$ remain interior and the differences of the cutoff values there lie within one quarter of $|\Theta(P)-\Theta(P')|$ of $\Theta(P)-\Theta(P')$.

For $N$ dyadic large enough to clear the denominators, set $\lambda=z^{-b}w^a$ and

$$
g_N=z^{Nu}w^{Nv}(1-\lambda^{N\tau})
                    \left(\frac1{N\sigma}\sum_{j=0}^{N\sigma-1}\lambda^j\right)^2.
$$

 This is an original polynomial and its support has the asserted fixed positive angular margin by compactness of the two segments. It vanishes on $\Gamma(t)=(t^a,t^b)$. On that curve $P_N g_N$ is a scalar of modulus at least $3|\Theta(P)-\Theta(P')|/4$ times $t^{N(au+bv)}$. Indeed the coefficients of the square are nonnegative and sum to one, so the scalar is a convex combination of the indicated differences.

Choose $N_1,\ldots,N_s$ increasing dyadically with ratios large enough that at each cutoff $P_{N_j}$ all earlier packets are preserved and all later ones killed. This uses compactness away from zero of the two segments. The sum of $|g_{N_j}|$ on the torus is bounded independently of $s$. At circular distance $\theta>0$ of $\lambda$ from one the bound for each packet is $C\min(N_j\theta,(N_j\theta)^{-2})$ by the geometric sum and the vanishing factor, and at $\theta=0$ all vanish. Take

$$
f=\tfrac12+c_0\sum_{j=1}^s g_{N_j}
$$

 with fixed $c_0>0$ sufficiently small. The maximum principle gives $|f-1/2|\le1/4$ on the closed bidisk.

Let $\nu=\Gamma_*(t\,dm(t))$ with normalized circle Haar $m$, identifying the determinant coordinate with scalars, and $\mu=(0,2\nu)$. These give the claimed identity and norms since $f\circ\Gamma=1/2$ and the two exponents are coprime. To check annihilation, for each allowed frequency

$$
ak+bl=a(k+l)+(b-a)l\ge(a-\eta)(k+l)\ge0.
$$

 For the moment measure of [Proposition 4.6.4](extremal-probabilities.md#proposition-polynomial-centers-and-inverse-columns-for-minimal-moment-measures) we have $V=v_*\nu$ with a constant nonzero vector $v_*$. A norming polynomial is $w/z$ times a constant dual unit vector supporting $v_*$, since $w/z=t$ on this curve. Thus $m_N=\mathcal N(v_*)$ at all scales and the actual $V$ is a minimum measure at each one. Its variation $\rho=\mathcal N(v_*)\Gamma_*m$ works throughout. The shift identity $S_i v_*=(1/2,0)_i v_*$ and [(4.6.25)](extremal-probabilities.md#equation-polynomial-centers-and-inverse-columns-for-minimal-setup-and-conclusion) give $b_N=(1/2,0)$ almost everywhere on this lift for any norming choices. This proves [(20.7.1)](#equation-a-cutoff-variance-obstruction-and-division-on-failure-of-the-variance-estimate). The signed residuals of [(4.6.35)](extremal-probabilities.md#equation-cancellation-without-a-positive-transition-between-moment-statement-2) vanish pointwise on this example by the inverse normalization in [(4.6.25)](extremal-probabilities.md#equation-polynomial-centers-and-inverse-columns-for-minimal-setup-and-conclusion).

<a id="part-a-cutoff-variance-obstruction-and-division-a-sufficient-decomposition-for-the-signed-test"></a>

#### (ii) A sufficient decomposition for the signed test

The raw drift has a uniform bound on any single analytic disk of the following type. Take a disk algebra map $\Phi=(\phi,\psi)$ to the closed bidisk with both coordinates unimodular on the boundary, and a finite two-vector measure $\theta$ on the circle satisfying

$$
\theta\perp A(\mathbb D),\qquad
                         (F\circ\Phi)\wedge\theta=0 .
$$

 For a pair the second condition is automatic. Take any $J_N$ as in [(4.6.34)](extremal-probabilities.md#equation-cancellation-without-a-positive-transition-between-moment-statement). Then

<a id="equation-a-cutoff-variance-obstruction-and-division-on-a-sufficient-decomposition-for-the-signed"></a>

$$
\left|\sum_{N_1\le N<N_2}
           \int d(\Phi_*\theta)[J_N,J_{2N}]\right|
                              \le C\|\theta\| .
\tag{20.7.2}
$$

 To see this, choose a disk algebra inverse $G$ of $F\circ\Phi$ with uniform bound by disk corona division, with slack as in [Proposition 21.2.3](local-cells-and-extension-metrics.md#proposition-scalar-disk-distances-for-a-single-operator-observation). In the following identity the original multipliers are composed with $\Phi$:

$$
\theta[J_N,J_{2N}]
         =(FJ_N)\theta[G,J_{2N}]-(FJ_{2N})\theta[G,J_N].
$$

 This follows from the wedge assumption and $FG=1$ on that disk. After integration the factors $FJ$ can each be replaced by one. Their remainders contain enough powers of $\phi\psi$ to absorb the delay of the other column, leaving disk algebra multipliers. Now telescope.

For a general $\mu\perp A_\eta$, assume its $\nu=F\wedge\mu$ is a weak-star limit of finite sums of these pushforwards, with a uniform bound $M$ on the sum of the variations of the input measures. Then

$$
\left|\int (J_{N_2}-J_{N_1})\cdot d\mu\right|
                         \le CM.
$$

 Indeed the raw difference is the sum in [(20.7.2)](#equation-a-cutoff-variance-obstruction-and-division-on-a-sufficient-decomposition-for-the-signed) with $\nu$ in place of the pushforward by the determinant formula and [(4.6.34)](extremal-probabilities.md#equation-cancellation-without-a-positive-transition-between-moment-statement). Test the approximations against the fixed continuous columns for the finite interval before passing to any larger interval. Thus $M\le C'\|\nu\|$ would be sufficient for the signed estimate. The example of [Proposition 20.7.1(i)](#part-a-cutoff-variance-obstruction-and-division-failure-of-the-variance-estimate) already has this property on one disk. The estimate requires no assertion that a minimum measure in [Proposition 4.6.4](extremal-probabilities.md#proposition-polynomial-centers-and-inverse-columns-for-minimal-moment-measures) has a disk decomposition. For unrestricted symbols at zero enlargement [Proposition 31.2.3](cyclic-jets-and-extremal-polynomials.md#proposition-common-divisor-tests-do-not-control-general-one-sided-distance) obstructs uniform disk testing. The obstruction for prescribed finite enlargement is given in [Proposition 20.7.2](#proposition-fractional-means-with-long-flat-jets-and-disk-tests-in). The distinction between unrestricted symbols and actual minors is essential in [Theorem 27.4.3](mixed-splitting-and-changes-of-cone.md#theorem-common-weighted-inverses-in-a-larger-cone-and-on-inner).

<a id="proposition-fractional-means-with-long-flat-jets-and-disk-tests-in"></a>

### Proposition 20.7.2. Fractional means with long flat jets and disk tests in every finite cone

The disk decomposition after [(20.7.2)](#equation-a-cutoff-variance-obstruction-and-division-on-a-sufficient-decomposition-for-the-signed) fails for every fixed finite enlargement, even for scalar determinant measures of constant rows. The separating symbols are general Laurent polynomials. No large inverse costs are obtained.

<a id="part-fractional-means-with-long-flat-jets-results"></a>

#### (i) Results

For this argument allow **any** $0\le\eta<\infty$ in

$$
\Lambda_\eta=\{(k,l)\in\mathbb Z^2:\ n=k+l\ge0,\ k,l\ge-\eta n\},
 \qquad A_\eta=\overline{\operatorname{span}}\{z^k w^l:(k,l)\in\Lambda_\eta\}
$$

 on the torus with uniform closure. Let $m_2$ be product Haar probability, $m$ circle Haar probability, $A_1^{\rm disk}=A(\mathbb D)$. A probability on the torus will be called representing if it integrates all nonconstant monomials of $\Lambda_\eta$ to zero.

For every $0<q<1$, every integer $H\ge1$, and any $0<\kappa<1/2$, the following hold.

1. There exists a disk polynomial $f=1+O(t^{H+1})$ at zero with

   <a id="equation-fractional-means-with-long-flat-jets-and-results"></a>

   $$
   \int |f|^q (1-\Re t)\,dm(t)<1.
   \tag{20.7.3}
   $$

2. There are strictly positive trigonometric polynomial representing densities $\rho_0$ and original bidisk polynomials $a$ with constant one, every other frequency satisfying $k,l>\kappa(k+l),\ k+l>H$, with $\int |a|^q\rho_0\,dm_2$ arbitrarily small.

3. There are strictly positive trigonometric polynomial representing densities $\rho$ and Laurent polynomials $R\in C(\mathbb T_z,A_1^{\rm disk}(w))$ such that

   <a id="equation-fractional-means-with-long-flat-jets-and-results-2"></a>

   $$
   \left|\int R(\rho-1)\,dm_2\right|\longrightarrow\infty,\qquad
      \sup_{\Phi}\operatorname{dist}_{C(\mathbb T)}
                             (R\circ\Phi,A_1^{\rm disk})\le C .
   \tag{20.7.4}
   $$

    Here $\Phi=(\phi,\psi)$ ranges over disk algebra maps to the closed bidisk with $\phi$ unimodular on the circle. In fact the stronger common-divisor tests [(31.2.12)](cyclic-jets-and-extremal-polynomials.md#equation-common-divisor-tests-do-not-control-general-statement-2) hold. In particular $\operatorname{dist}_{C(\mathbb T^2)}(R,A_\eta)\to\infty$.

The first assertion extends the one missing derivative construction in [Theorem 4.3.1(ii)](extremal-probabilities.md#part-fractional-means-separate-process-laws-from-one-measure-failing-every-subunit-power). The second and third use no restriction on the size of the degrees. The opening $\eta$ is fixed before choosing the data.

<a id="part-fractional-means-with-long-flat-jets-the-flat-jet"></a>

#### (ii) The flat jet

Take a small $x>0$, $b=e^{-x}$, and put

$$
B(t)=\frac{b-t}{b(1-bt)},\qquad
   U(t)=\exp\left(q\sum_{j=1}^{H}\frac{\sinh(jx)}{j}t^j\right).
$$

 Let $P_\lambda$ be the Taylor polynomial through $H$ of $(1-\lambda t)U(t)$ for $0<\lambda\le1$. At $\lambda=1$,

$$
P_1=1+(q\sinh x-1)t+\sum_{j=2}^H c_jt^j,\qquad
               c_j=O_{H,q}(x^2).
$$

 Indeed the coefficients of orders $1,\ldots,H$ of $U$ are $qx+O_{H,q}(x^2)$. The affine polynomial has minimum modulus $q\sinh x$ on the closed disk for small $x$. Therefore $P_1$ is zero free there, as is $P_\lambda$ for fixed sufficiently small $x$ and $\lambda<1$ sufficiently close to one.

Set

$$
f_\lambda=B\left(P_\lambda/(1-\lambda t)\right)^{2/q}
$$

 with logarithm of the quotient zero at zero. This is holomorphic past the closed disk. Its local logarithm at zero vanishes through order $H$, since $\log B=-2\sum_{j\ge1}\sinh(jx)t^j/j$ near zero and the quotient agrees with $U$ through those orders. The zero of $B$ away from the origin causes no problem for the local calculation. On the circle $|B|=e^x$. By dominated convergence using $|1-t|^2/|1-\lambda t|^2\le1/\lambda$,

<a id="equation-fractional-means-with-long-flat-jets-and-the-flat-jet"></a>

$$
\begin{aligned}
  \lim_{\lambda\uparrow1}\int |f_\lambda|^q(1-\Re t)\,dm
       &=\frac{e^{qx}}2\int |P_1|^2dm\\
       &=\frac{e^{qx}}2\left(1+(1-q\sinh x)^2+O_{H,q}(x^4)\right)\\
       &=1-\frac{q(1-q^2)}6x^3+O_{H,q}(x^4).
 \end{aligned}
\tag{20.7.5}
$$

 The additional jet conditions cost order four because they add squares of coefficients of order at least two in $x$. Fix $x$ first and then $\lambda$. Taylor truncation of $f_\lambda$ gives [(20.7.3)](#equation-fractional-means-with-long-flat-jets-and-results) with its prescribed initial coefficients.

<a id="part-fractional-means-with-long-flat-jets-the-cone-and-the-spectrum-of-the-row-of-carriers"></a>

#### (iii) The cone and the spectrum of the row of carriers

Choose an integer $M>\eta+1$. The image of $(1-\Re t)dm(t)$ on $(t^M,t^{M+1})$ is representing. A nonconstant monomial of $\Lambda_\eta$ has $n\ge1$, and on the curve its exponent is $Mn+l\ge (M-\eta)n>1$.

All sufficiently large integers $j$ have the form

$$
j=Mk+(M+1)l,\qquad k,l>\kappa'(k+l),\quad k+l>H
$$

 where $\kappa<\kappa'<1/2$ is fixed. In fact choose $n$ nearest to $j/(M+1/2)$, let $l=j-Mn,\ k=n-l$, and observe $|l-n/2|\le(M+1/2)/2$. Take the jet length in [(20.7.3)](#equation-fractional-means-with-long-flat-jets-and-results) large enough for this representation of every nonconstant term. Lift $f$ termwise to an original polynomial $a$ with these frequency properties. It then satisfies the strict inequality against the indicated representing measure. Convolve that measure with sufficiently fine product Fejér kernels, and mix in a small positive Haar part. This gives a strictly positive trigonometric polynomial density $\rho_0$ with the same representation and strict inequality. In particular every nonzero frequency of $\rho_0$ lies strictly outside **both** closed real cones of $\Lambda_\eta$ and $-\Lambda_\eta$, by reality and the representation property.

The power substitution argument for the arbitrarily small integral is as follows. Use products of $a(z^{m_i},w^{m_i})$ and of $\rho_0(z^{m_i},w^{m_i})$ with successively sufficiently large positive integers $m_i$. Every nonzero frequency of a new density factor dominates the finite previous support, keeping the sum strictly outside both cones. It cannot produce a new constant, so the product is a representing probability density. The nonconstant parent frequencies stay in the required inner cone by addition. For any prescribed number of factors, the integral of the product of the corresponding $|a|^q\rho_0$ can be made arbitrarily close to the product of their means. Approximate each continuous factor uniformly by a trigonometric polynomial before taking the powers, and impose sufficient separation to keep all nonconstant frequency tuples away from zero. The single mean is strictly less than one. This proves assertion 2.

<a id="part-fractional-means-with-long-flat-jets-separation-with-a-disk-bound"></a>

#### (iv) Separation with a disk bound

Use [Proposition 4.3.3(ii)](extremal-probabilities.md#part-small-analytic-components-separate-the-signed-a-finite-family-on-independent-variables)–[Proposition 4.3.3(iv)](extremal-probabilities.md#part-small-analytic-components-separate-the-signed-controlling-the-levi-form-and-the-gradient) with the single strict inequality of [Proposition 20.7.2(iii)](#part-fractional-means-with-long-flat-jets-the-cone-and-the-spectrum-of-the-row-of-carriers), and any $0<p<q$. We spell out why its construction works here. The lower threshold for $p$ in the signed process application of [Proposition 4.3.3](extremal-probabilities.md#proposition-small-analytic-components-separate-the-signed-process-hull) is not needed for the disk estimate below. Use $r\downarrow0$ in place of that argument's small amplitude parameter. On independent copies with law $\rho_0\,dm_2$, write $\beta=\int |a|^p\rho_0\,dm_2<1$, $n=\lfloor r^{-(p+q)/2}\rfloor$ and choose $l$ with $\beta^l\le r^{q-p}$. The row cutoffs [(4.3.16)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-a-finite-family-on-independent-variables) keep the sum of terminal $p$-powers at most three. Their expectations satisfy [(4.3.18)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-a-finite-family-on-independent-variables-3) since the unrestricted product, stopped on reaching the fixed small threshold $\tau$, has $q$-power a supermartingale. The probability of reaching $\tau$ is at most $(r/\tau)^q$, and the remaining expected $p$-power is at most $r^p\beta^l$. Thus the mean squared initial cutoff in each row is at least $1-O(nr^q)$. This tends to one.

After the finite approximations in [(4.3.19)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-realization-by-bidisk-polynomials), substitute successive powers $m_{ij}$ as in [(4.3.20)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-realization-by-bidisk-polynomials-2). Impose also at each new density factor the two strict cone exclusions of [Proposition 20.7.2(iii)](#part-fractional-means-with-long-flat-jets-the-cone-and-the-spectrum-of-the-row-of-carriers) for all sums with the earlier support. This is a finite lower bound on the new power. The product density $\rho$ remains representing. Exact agreement of the cutoff squared means follows from the additional separation for the finite Fourier products in [Proposition 4.3.3(iii)](extremal-probabilities.md#part-small-analytic-components-separate-the-signed-realization-by-bidisk-polynomials). The carriers $A_i=r(zw)^{k_i}\widehat C_i$ and the products $f_i=A_i R_i$ are analytic and satisfy [(4.3.21)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-realization-by-bidisk-polynomials-3). The strict margin of the frequencies of $a-1$ even permits keeping the nonconstant frequencies of these $A_i,f_i$ in $k,l>\kappa(k+l)$ by choosing the carrier and substitution powers sufficiently large after the earlier Laurent coefficients. No such margin for $|A_i|^2$ is asserted.

The additional choices [(4.3.22)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the)–[(4.3.24)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-3) remain available in that order. The powers of $zw$ can make the next carrier small on the preceding interior set, the two auxiliary diagonal powers can then dominate the derivative on the outer part, and the $m_{ij}$ can then make $f_i-A_i$ arbitrarily small in first derivatives on the current interior set. The last fact uses positivity of **both** exponents of each nonconstant term of $a$. Thus [(4.3.25)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-4)–[(4.3.26)](extremal-probabilities.md#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-5) give, after fixed rescaling,

$$
g=c_p r^{p-2}\sum_i |A_i|^2,\qquad
     0\le\Psi\le1,\quad \mathcal L g\le\mathcal L\Psi,\quad
            |\partial g|^2\le\mathcal L\Psi .
$$

 Here $\Psi$ is the smooth plurisubharmonic function from that construction, and the inequalities are in every complex direction. Also $g(0)=0$. Hence $\int g\,dm_2\le1$ by submeans for $\Psi-g$, while $\int g\rho\,dm_2\ge (3c_p/4)nr^p\to\infty$.

These are exactly the hypotheses used in [Proposition 31.2.3(iii)](cyclic-jets-and-extremal-polynomials.md#part-common-divisor-tests-do-not-control-two-uniform-disk-estimates)–[Proposition 31.2.3(v)](cyclic-jets-and-extremal-polynomials.md#part-common-divisor-tests-do-not-control-returning-to-the-one-sided-question) for its disk estimates and the one-sided approximation. In particular on every disk the Dirichlet estimate from $\mathcal L\Psi$ controls the Green integrals of both the Laplacian and the first derivatives of the restricted $g$, giving a uniformly bounded disk distance by [(31.2.14)](cyclic-jets-and-extremal-polynomials.md#equation-common-divisor-tests-do-not-control-general-two-uniform-disk-estimates). The same compressed Gram argument gives [(31.2.12)](cyclic-jets-and-extremal-polynomials.md#equation-common-divisor-tests-do-not-control-general-statement-2) since the carriers are analytic. Applying the first disk estimate on the vertical fibers and a finite partition of unity in the first circle, then product Fejér means, gives the Laurent polynomial $R$ with $\|R-g\|\le C$ on $\mathbb T\times\overline{\mathbb D}$. This proves [(20.7.4)](#equation-fractional-means-with-long-flat-jets-and-results-2) and its common-divisor extension, since the weights there have pointwise absolute sum at most one. Finally $(\rho-1)m_2\perp A_\eta$ and has variation at most two. This proves the distance assertion.

<a id="part-fractional-means-with-long-flat-jets-scope-for-the-drift"></a>

#### (v) Scope for the drift

For the scalar two-vector coordinate $\nu=(\rho-1)m_2$, any decomposition as in [Proposition 20.7.1(ii)](#part-a-cutoff-variance-obstruction-and-division-a-sufficient-decomposition-for-the-signed-test) with variation bound $M_*$ would give $|\int R\,d\nu|\le C M_*$, by restricting to each disk, subtracting a disk algebra approximant, and passing to the weak-star limit against this fixed continuous test. Thus $M_*$ cannot be bounded uniformly. These $\nu$ are admissible as $F\wedge\mu$ with the single fixed row $F=(1,0)$, $\mu=(0,\nu)$. That row has inverse cost one. In particular the construction cannot disprove [(4.6.35)](extremal-probabilities.md#equation-cancellation-without-a-positive-transition-between-moment-statement-2)'s remaining signed estimate or any inversion theorem. The use of arbitrary separating symbols rather than the minors of actual delayed inverses is material here.

---

[Previous · Adaptive disk observations](adaptive-disk-observations.md) | [Next · Local cells and extension metrics](local-cells-and-extension-metrics.md)
