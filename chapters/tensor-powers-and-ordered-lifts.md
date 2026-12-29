# Chapter 41. Tensor powers and ordered lifts

[The bidisk corona problem](../README.md) · Volume VIII. Extremal structure and obstructions to uniformity

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/failure-structure.html#chapter-tensor-powers-and-ordered-lifts) · [PDF](../books/failure-structure.pdf#page=260) · [LaTeX](../books/failure-structure.tex) · [Bibliography](../references.md)

Shifting a row by analytic parameters creates a family of equations for derivatives of an inverse. A tensor power keeps track of multiple copies of the row. Ordered derivatives keep track also of the sequence of differentiations and the choice of initial column. We compare their costs and use exterior algebra to descend through the possible degrees.

- [§41.1 Shift families and tensor costs](#section-shift-families-and-tensor-costs)
- [§41.2 Ordered derivatives and the critical trace radius](#section-ordered-derivatives-and-the-critical-trace-radius)
- [§41.3 Exterior descent and finite-rank extrema](#section-exterior-descent-and-finite-rank-extrema)
- [§41.4 Noncommuting moments and infinite ordered lifts](#section-noncommuting-moments-and-infinite-ordered-lifts)
- [§41.5 Gaps in the derivative moments](#section-gaps-in-the-derivative-moments)

<a id="section-shift-families-and-tensor-costs"></a>

## 41.1. Shift families and tensor costs

A family of individually bounded inverses can give a holomorphic family on a smaller parameter disk. A prescribed value at the center adds a compatibility condition. For pairs a spectral hole in the corrected trace has consequences for every tensor power of order at least two.

<a id="proposition-holomorphic-shift-families-and-inverse-costs-of-every-tensor-power"></a>

### Proposition 41.1.1. Holomorphic shift families and inverse costs of every tensor power

We use a family of individually bounded inverses, with no compatibility assumption between parameters. Our construction gives one holomorphic family on a smaller parameter polydisk. For two entries it recovers the selection without a power loss of [Proposition 40.1.7(iii)](harmonic-metrics-and-kernel-projections.md#part-stability-under-analytic-row-perturbations-a-stronger-conclusion-for-pairs), now with several independent parameters. For any fixed length the exponent of the original inverse cost needed for **all** tensor powers is bounded. The price also involves the radius of stability. We keep these two dependences separate.

<a id="part-holomorphic-shift-families-and-inverse-costs-selection-estimate"></a>

#### (i) Selection estimate

Let $A=A(\mathbb D^2)$, $C=C(\overline{\mathbb D}^2)$, with their uniform norms, and use Euclidean norms for numerical columns and exterior vectors. Let $m\ge2$, $d\ge1$, $F,H_j\in A^{1\times m}$, with $\delta\le |F|\le 1$ throughout the closed bidisk and $\|H_j\|_\infty\le1$. For complex independent parameters set

$$
R(t)=F-\sum_{j=1}^d t_jH_j,\qquad
       0<r\le\delta/(4d).
$$

 Assume that for every $|t|_\infty\le 2r$ there is a column $Y_t\in A^m$ satisfying $R(t)Y_t=1,\ \|Y_t\|_\infty\le M$, with $M\ge1$. Then there is a holomorphic $A^m$-valued function $Y(z)$ on a neighborhood of $|z|_\infty\le r/4$ with

<a id="equation-holomorphic-shift-families-and-inverse-costs-of-selection-estimate"></a>

$$
\boxed{\qquad
       R(z)Y(z)=1,\qquad
       \sup_{|z|_\infty\le r/4}\|Y(z)\|_\infty
             \le C_{m,d,\delta} M (1+rM)^{2\min(d,m-2)} .
       \qquad}
\tag{41.1.1}
$$

 The entries of $H_j$ need no degree or derivative bounds. Only uniform algebra norms on the original bidisk appear. This proof also works for a closed unital subalgebra of continuous functions on a compact space when the stated algebra inverses are given.

For $d=m,\ H_j=e_j^t$ this implies, for **all** $n\ge1$, algebra columns $D_n$ in the symmetric part of $(\mathbb C^m)^{\otimes n}$ with

<a id="equation-holomorphic-shift-families-and-inverse-costs-of-selection-estimate-2"></a>

$$
\boxed{\quad
       F^{\otimes n}D_n=1,\qquad
       \|D_n\|_\infty\le
       C_{m,\delta} M(1+rM)^{2m-4}
              (4/r)^{n-1}.
       \quad}
\tag{41.1.2}
$$

 The tensor row lists ordered products, including repetitions. Before final symmetrization of the new column, contraction in its distinguished slot gives exactly the preceding symmetric column.

<a id="part-holomorphic-shift-families-and-inverse-costs-smooth-choices-and-a-quotient-complex"></a>

#### (ii) Smooth choices and a quotient complex

On a neighborhood of $|t|_\infty\le r$ choose a smooth $A^m$-valued $Y_0(t)$ with

<a id="equation-holomorphic-shift-families-and-inverse-costs-of-smooth-choices-and-a-quotient-complex"></a>

$$
R(t)Y_0(t)=1,\qquad
      \|Y_0(t)\|_\infty\le 2M,\qquad
      \|\partial_{\bar t_j}Y_0(t)\|_\infty\le C_d M^2 .
\tag{41.1.3}
$$

 Indeed use a smooth partition of unity at side length $c_d/M$ in real parameter coordinates. For example normalize translates on this lattice of one scaled nonnegative smooth bump positive on the unit cube and supported in the doubled cube. The overlap is bounded in terms of $d$, and first derivatives are bounded by $C_d M$. For each relevant cube pick a parameter $u$ from its support meeting $|t|_\infty\le 2r$. On the support the local solution $Y_u/(1+(R(t)-R(u))Y_u)$ is holomorphic and bounded by $2M$ for small enough $c_d$, by geometric series in $A$. Blend those local solutions. Only cubes meeting a neighborhood inside $|t|_\infty\le 2r$ are needed. The use of support points instead of lattice centers permits $rM$ arbitrarily small.

Let $\iota_t=\iota_{R(t)}$ denote exterior contraction by the indicated row, with no conjugation, and $\iota_j'=\iota_{H_j}$. These are well defined on the quotient spaces of $C$-valued exterior vectors by their $A$-valued subspaces. The quotient is a module over $A$. We take products in $C$ **before** passing to the quotient, indicated by brackets. Put

$$
p=F^*/|F|^2,\qquad p_t=p/(R(t)p),
             \qquad U=\bar\partial Y_0 .
$$

 Here $p_t$ is $C^m$-valued and holomorphic in the parameters up to the larger closed polydisk, with norm at most $2/\delta$, and $R(t)p_t=1$. We have $\iota_t U=0,\ \bar\partial U=0$.

Use the exterior product separately in the vector and differential-form slots, with the two slots commuting. For $1\le j\le m-1$ form the quotient-valued $(0,j-1)$-forms with exterior vector degree $j+1$

$$
C_j=[p_t\wedge Y_0\wedge U^{j-1}].
$$

 Here $U^0=1$. They satisfy

<a id="equation-holomorphic-shift-families-and-inverse-costs-of-smooth-choices-and-a-quotient-complex-2"></a>

$$
\begin{aligned}
      \iota_t C_1&=-[p_t],\\
      \iota_t C_j&=-\bar\partial C_{j-1}\quad(2\le j\le m-1),\\
      \bar\partial C_{m-1}&=0,\qquad
      \|C_j\|\le C_{m,d,\delta}M^{2j-1} .
  \end{aligned}
\tag{41.1.4}
$$

 The bounds are coefficientwise. For the contractions the term $Y_0\wedge U^{j-1}$ is algebra-valued, and the other term is $-p_t\wedge U^{j-1}$. For the last differential the expression $p_t\wedge U^{m-1}$ is unchanged on replacing $p_t$ by $Y_0$, since each vector coefficient of $U$ and their difference $p_t-Y_0$ lies in the same pointwise kernel of dimension $m-1$. Thus this last expression is algebra-valued. This top-degree cancellation saves a power of $M^2$ in the selection.

<a id="part-holomorphic-shift-families-and-inverse-costs-integrals-over-parameter-faces"></a>

#### (iii) Integrals over parameter faces

A direct integral formula keeps the radius factor $r^2$ at each step. For $S\subset\{1,\ldots,d\}$ in increasing order, write $\iota'_S$ for the product of the $\iota_j'$ in that order, with the rightmost applied first. Write $L_S$ for the product of the following coordinate integrals, acting on coefficients $B(t)$:

$$
\begin{array}{ll}
 j\in S:&\displaystyle\int_{|t_j|<r} B(t)\,\frac{dA(t_j)}{\pi},\\[4pt]
 j\notin S:&\displaystyle\frac1{2\pi i}\int_{|t_j|=r}
                               B(t)\frac{dt_j}{t_j-z_j}.
 \end{array}
$$

 Use ordinary planar area for $dA$ and positive boundary orientation. Each integral is taken only once in its coordinate. Smoothness justifies all the iterated integrals and the following identity by the planar Stokes formula:

<a id="equation-holomorphic-shift-families-and-inverse-costs-of-integrals-over-parameter-faces"></a>

$$
L_S((t_j-z_j)B)=L_{S\cup\{j\}}
                         (\partial_{\bar t_j}B)\quad(j\notin S).
\tag{41.1.5}
$$

 Vector integration commutes with constant bounded linear maps, so the identity can be checked on scalar functionals.

Write $(C_j)_S$ for the coefficient at the ordered differential indexed by $S$. For $0\le k\le b_0=\min(d,m-2)$ put

$$
B_k(z)=\sum_{|S|=k}\iota'_S L_S\big((C_{k+1})_S\big).
$$

 These are quotient-valued bivectors holomorphic for $|z|_\infty<r$, with bounds $C_{m,d,\delta}r^{2k}M^{2k+1}$ on $|z|_\infty\le r/2$. For $k\ge1$ put

$$
E_k(z)=\sum_{|S|=k}\iota'_S L_S
                           \big((\bar\partial C_k)_S\big)
$$

 through $k=b_0+1$, so the last $E_k$ vanishes by lack of indices or by [(41.1.4)](#equation-holomorphic-shift-families-and-inverse-costs-of-smooth-choices-and-a-quotient-complex-2). Then

<a id="equation-holomorphic-shift-families-and-inverse-costs-of-integrals-over-parameter-faces-2"></a>

$$
\begin{aligned}
       \iota_z B_0&=-[p_z]+E_1,\\
       \iota_z B_k&=(-1)^{k+1} E_k+E_{k+1}
                                  \qquad(1\le k\le b_0).
 \end{aligned}
\tag{41.1.6}
$$

 Indeed move $\iota_z$ past the $k$ contractions, paying $(-1)^k$, and write $\iota_z=\iota_t+\sum_j(t_j-z_j)\iota'_j$. The first contribution uses [(41.1.4)](#equation-holomorphic-shift-families-and-inverse-costs-of-smooth-choices-and-a-quotient-complex-2) and at $k=0$ the Cauchy formula for $p_t$. In the rest, indices in $S$ contribute zero. If $j$ occupies position $l$ of the enlarged set, moving the appended contraction to its position costs $(-1)^{k+1-l}$. The total sign $(-1)^{l-1}$ is exactly the differential sign in [(41.1.5)](#equation-holomorphic-shift-families-and-inverse-costs-of-integrals-over-parameter-faces) after collecting the terms. This proves [(41.1.6)](#equation-holomorphic-shift-families-and-inverse-costs-of-integrals-over-parameter-faces-2).

Consequently, with $w_0=1,\ w_k=(-1)^k w_{k-1}$, the bivector $B=\sum_{k=0}^{b_0}w_k B_k$ satisfies

$$
\iota_z B=-[p_z],\qquad
 \sup_{|z|_\infty\le r/2}\|B(z)\|
                 \le C_{m,d,\delta} M (1+rM)^{2b_0}.
$$

 Lift its Taylor coefficients to continuous bivectors with norms at most twice the quotient norms. Cauchy estimates and the product geometric series give a holomorphic lift $\widetilde B$ on $|z|_\infty<r/2$, bounded on $|z|_\infty\le r/4$ by at most $2^{d+1}$ times the preceding bound. Define

$$
Y(z)=p_z+\iota_z\widetilde B(z).
$$

 It is algebra-valued by the quotient identity, holomorphic into that closed subspace, and $R(z)Y(z)=1$ by $\iota_z^2=0$. This proves [(41.1.1)](#equation-holomorphic-shift-families-and-inverse-costs-of-selection-estimate). In particular no bounded linear section of the quotient map was required.

<a id="part-holomorphic-shift-families-and-inverse-costs-all-tensor-powers-with-the-same-prefactor"></a>

#### (iv) All tensor powers with the same prefactor

Take $H_j=e_j^t$, $1\le j\le m=d$. Write $Y=\sum_{k\ge0} Y^{[k]}$ in homogeneous terms. Then

<a id="equation-holomorphic-shift-families-and-inverse-costs-of-all-tensor-powers-with-the-same"></a>

$$
F Y^{[0]}=1,\qquad
           F Y^{[k]}(z)=z^t Y^{[k-1]}(z)\quad(k\ge1).
\tag{41.1.7}
$$

 These are polynomial identities with coefficients in $A$. Substituting $z=F^t$ into each **polynomial** gives $F Y^{[k]}(F^t)=1$ for every $k$. We never evaluate the infinite series there.

Make a tensor $V_{k+1}$ from $Y^{[k]}$ by taking the output as the first slot and sharing the coefficient at $z^\alpha$ equally among the $\binom{k}{\alpha}$ words with that count in the remaining slots. Let $D_{k+1}$ be the full orthogonal symmetrization. Polynomial evaluation proves $F^{\otimes(k+1)}D_{k+1}=1$, and [(41.1.7)](#equation-holomorphic-shift-families-and-inverse-costs-of-all-tensor-powers-with-the-same) says contracting the first slot of $V_{k+1}$ by $F$ gives $D_k$, with $D_0=1$. Indeed the remaining slots are symmetric and their polynomial is $z^tY^{[k-1]}(z)$ at $k\ge1$.

At each point $x$ of the closed bidisk use Parseval in the independent parameters at radius $r/4$. This gives the stronger simultaneous bound

<a id="equation-holomorphic-shift-families-and-inverse-costs-of-all-tensor-powers-with-the-same-2"></a>

$$
\sup_x\sum_{k\ge0}(r/4)^{2k}|D_{k+1}(x)|^2
 \le \sup_x\sum_{k\ge0}(r/4)^{2k}|V_{k+1}(x)|^2
 \le C_{m,\delta}^2 M^2(1+rM)^{4m-8}.
\tag{41.1.8}
$$

 Each squared coefficient in the tensor norm carries weight $1/\binom{k}{\alpha}\le1$ compared to the polynomial coefficient. This proves [(41.1.2)](#equation-holomorphic-shift-families-and-inverse-costs-of-selection-estimate-2) without a dimension factor depending on $n$.

<a id="part-holomorphic-shift-families-and-inverse-costs-consequences-for-selected-parents-and-a-test-for-the-converse"></a>

#### (v) Consequences for selected parents and a test for the converse

**Conditional consequence.** Suppose uniform inversion fails for the class $m,\delta$. Choose the parents of [(40.1.39)](harmonic-metrics-and-kernel-projections.md#equation-stability-under-analytic-row-perturbations-choosing-the-rows), with preserved closed bidisk gap $\delta-o(1)$. Let $M_*=1/\lambda\to\infty$ be the infimum inverse cost at the selected row, $q=(1+\log M_*)(1+\log(1+\log M_*))^2$. In [(41.1.1)](#equation-holomorphic-shift-families-and-inverse-costs-of-selection-estimate)–[(41.1.2)](#equation-holomorphic-shift-families-and-inverse-costs-of-selection-estimate-2) we may use gap $\delta/2$, $M=3M_*$ and $r=c/q$ for sufficiently small class constant $c>0$. Indeed $2dr$ fits in the shift radius of [(40.1.39)](harmonic-metrics-and-kernel-projections.md#equation-stability-under-analytic-row-perturbations-choosing-the-rows) and there is slack in the inverse budget. For every $n$ on this same sequence the infimum algebra inverse cost $M_n$ of $F^{\otimes n}$ satisfies

<a id="equation-holomorphic-shift-families-and-inverse-costs-of-consequences-for-selected-parents-and-a"></a>

$$
M_*\le M_n\le
          \min\left\{M_*^n,\ C M_*^{2m-3} q^{-(2m-4)}
                                       (C' q)^{n-1}\right\}.
\tag{41.1.9}
$$

 Contracting all but one slot gives the lower bound and tensoring individual near-minimal inverses gives the first upper bound. Thus $M_n/M_*^n\to0$ for each $n>2m-3$, and even uniformly for $n\ge2m-2$ since $C' q/M_*\to0$. For pairs this applies already to $n=2$.

For example in every Hilbert representation by a completely contractive unital homomorphism $\pi$, and every unit vector $x$,

<a id="equation-holomorphic-shift-families-and-inverse-costs-of-consequences-for-selected-parents-and-a-2"></a>

$$
\left(\sum_{i_1,\ldots,i_n}
        \|\pi(F_{i_1})^*\cdots\pi(F_{i_n})^*x\|^2\right)^{1/2}
       \ge 1/M_n .
\tag{41.1.10}
$$

 This follows by applying the adjoint of an algebra inverse identity. In particular the selected rows do not admit even one unit vector for which the left side stays $O(M_*^{-n})$ at any fixed $n>2m-3$. This does not require any norming hypothesis on that vector.

In the other direction take any single algebra tensor $D$ solving $F^{\otimes n}D=1$, $\|D\|_\infty\le K$, and $0<s<1$ with $s^n K<1$. For $|z|_2\le s$ one gets a holomorphic solution for $F-z^t$ at cost

<a id="equation-holomorphic-shift-families-and-inverse-costs-of-consequences-for-selected-parents-and-a-3"></a>

$$
\frac{K}{(1-s)(1-s^n K)} .
\tag{41.1.11}
$$

 Indeed telescope $F^{\otimes n}-(z^t)^{\otimes n}$ one slot at a time against $D$, leaving the differing slot free. The column has norm at most $K\sum_{j=0}^{n-1}s^j$, and division by $1-(z^t)^{\otimes n}D$ is by a geometric series. The lead cost $K$ persists.

One can ask whether a failure sequence must contain a unit vector with size $O(M_*^{-n})$ in [(41.1.10)](#equation-holomorphic-shift-families-and-inverse-costs-of-consequences-for-selected-parents-and-a-2) for $n=2m-2$, or more generally $o(M_*^{-(2m-3)}q^{2m-3-n})$. The minimum on a single step does not by itself give such repeated smallness. Another test is to improve the coefficient in [(41.1.1)](#equation-holomorphic-shift-families-and-inverse-costs-of-selection-estimate) by controlling the top quotient form for stable shifts. The holomorphic family here is not shown to have a near-minimizing central value. Its derivative cannot be identified with a division of the specified minimizing column in [Proposition 40.3.2](harmonic-metrics-and-kernel-projections.md#proposition-two-perturbations-and-the-first-projection). These results neither give a uniform bound for $M_*$ nor establish strictness.

<a id="proposition-tensor-inverse-costs-and-the-range-of-the-pair-trace"></a>

### Proposition 41.1.2. Tensor inverse costs and the range of the pair trace (conditional)

Under hypothetical failure for pairs, a spectral hole in the corrected trace forces a lower bound on the cost of **every** tensor power of order at least two. At the limiting radius of [Proposition 40.3.3](harmonic-metrics-and-kernel-projections.md#proposition-the-inverse-law-and-distances-at-two-shifts-of-the), the bound is twice the one obtained from symmetrization alone. At the other extreme, if the elementary bound is approached at orders going to infinity, the exact phase and the pair have a prescribed product law in the limit. No slice assumption is made.

<a id="part-tensor-inverse-costs-and-the-range-setup-and-conclusions"></a>

#### (i) Setup and conclusions

Use the selected pairs of [(40.1.39)](harmonic-metrics-and-kernel-projections.md#equation-stability-under-analytic-row-perturbations-choosing-the-rows) with any fixed gap $\delta>0$ strictly below the starting gap. Eventually $\delta\le |F|\le1$ on the entire closed bidisk. Let $M_n$ be the infimum algebra inverse cost of the full ordered tensor row $F^{\otimes n}$, with Hilbert tensor norms, as in [(41.1.2)](#equation-holomorphic-shift-families-and-inverse-costs-of-selection-estimate-2), [(41.1.9)](#equation-holomorphic-shift-families-and-inverse-costs-of-consequences-for-selected-parents-and-a). Write $M=M_1\to\infty,\ \lambda=1/M$. Use the law $\mu$, integration $\ell$, $H=\overline{A(\mathbb D^2)}^{L^2(\mu)}$, $P=P_H,\ Q=I-P$, phase $h$, trace $T$ and distance $D$ of [Proposition 36.2.1(i)](normal-actions-at-the-slice-threshold.md#part-a-norming-phase-and-its-analytic-attainment-in-the-analytic-closure) and [§33.2(i)](size-and-rank-in-finite-tests.md#subsection-trace-powers-and-probability-measures-rows-with-controlled-constant-perturbations)–[§33.2(v)](size-and-rank-in-finite-tests.md#subsection-trace-powers-and-probability-measures-powers-with-no-linear-term). In particular $|h|=1,\ h\perp H$. Use the polylogarithmic bound $\Lambda=C_\delta(1+\log M)(1+\log(1+\log M))^2$ of [Proposition 36.2.1](normal-actions-at-the-slice-threshold.md#proposition-a-norming-phase-and-its-analytic-powers-in-operator-norm), increased by a fixed factor as needed. Put

$$
K_n=\frac{M_n}{\sqrt n\,M D},\qquad n\ge2.
$$

 We have $D\ge\sqrt{1-\lambda^2/\delta^2}$ on a tail. In fact for every algebra scalar $a'$ the row $U-a'F$ in [§33.2](size-and-rank-in-finite-tests.md#section-trace-powers-and-probability-measures) has supremum norm at least one, by rotation and the definition of $M$. On the torus its squared norm is at most $\|h_0-a'\|_\infty^2+\lambda^2/\delta^2$, by orthogonality of $R_0$ to $F$. Take the infimum and use the maximum principle.

Fix $0\le\beta<1$. Suppose

<a id="equation-tensor-inverse-costs-and-the-range-of-setup-and-conclusions"></a>

$$
Tg=d+F Y,\qquad g\in H\cap L^\infty(\mu),\
      \|g\|_\infty\le1,\quad Y\in H\oplus H,\quad
      \|Y\|_2\le M^\beta,\qquad d\ge0.
\tag{41.1.12}
$$

 For the spectral test of [Proposition 40.4.2(i)](harmonic-metrics-and-kernel-projections.md#part-angular-resolvents-and-the-first-missing-results), take $B=T+F D_1$ with the allowed budget $M^\beta$, let $d$ be the distance of zero from its spectrum in $H\cap L^\infty$, and use $g=d B^{-1},\ Y=-D_1g$ when $d>0$. These satisfy [(41.1.12)](#equation-tensor-inverse-costs-and-the-range-of-setup-and-conclusions) by the spectral norm identity of [Proposition 40.3.3(i)](harmonic-metrics-and-kernel-projections.md#part-the-inverse-law-and-distances-at-statements-and-order-of-limits). At $d=0$ the zero choice works. No common bound on $B$ is needed.

For all sufficiently late pairs $d\le 0.6$. Write

$$
t=\frac d{1-d^2},\qquad \tau=\min(t,1/2),\qquad
     A(\tau)=\frac{2}{1+\sqrt{1-4\tau^2}} .
$$

 Then simultaneously, uniformly in the choices at each row,

<a id="equation-tensor-inverse-costs-and-the-range-of-setup-and-conclusions-2"></a>

$$
\boxed{\qquad
    K_n\ge1,\qquad
    K_n\ge A(\tau)-C_{\beta,\delta}\frac{\log\Lambda}{\log M}
                       \quad(n\ge2).
 \qquad}
\tag{41.1.13}
$$

 At any fixed limiting $0<d< x_*=\sqrt2-1$, the limiting lower bound $A(t)$ is **strict**, with explicit slack in [Proposition 41.1.2(iv)](#part-tensor-inverse-costs-and-the-range-strict-improvement-for-a-fixed-interior-radius). In particular for $s\downarrow0,\ (\log\Lambda/\log M)^2=o(s)$, the mean-distance hypothesis of [(40.4.14)](harmonic-metrics-and-kernel-projections.md#equation-angular-resolvents-and-the-first-missing-phase-results) forces

<a id="equation-tensor-inverse-costs-and-the-range-of-setup-and-conclusions-3"></a>

$$
\boxed{\qquad M_n\ge(2-O(\sqrt s))\sqrt n\, M D
                     \qquad\text{for every }n\ge2 .\qquad}
\tag{41.1.14}
$$

 Indeed the pointwise supremum of the distances is 1-Lipschitz in the center, so at the origin a near-maximizer gives $d\ge x_*-O(s)$. This use of the mean does not need the angular coefficient estimates of [Proposition 40.4.2](harmonic-metrics-and-kernel-projections.md#proposition-angular-resolvents-and-the-first-missing-phase-moment).

In the opposite direction, if $\inf_{n\ge2}K_n\to1$, the origin supremum tends to zero at every fixed $\beta<1$, and the power defects of [(40.2.21)](harmonic-metrics-and-kernel-projections.md#equation-a-positive-commutator-test-for-the-pair-setup-and-statement-3) vanish as in [Proposition 41.1.2(v)](#part-tensor-inverse-costs-and-the-range-consequences-at-the-elementary-bound) below. If in fact $K_n\to1$ along some orders $n\to\infty$, then

<a id="equation-tensor-inverse-costs-and-the-range-of-setup-and-conclusions-4"></a>

$$
\boxed{\qquad
     (F,h)_*\mu\ \longrightarrow\
        \sigma_{S^3}\otimes m_{\mathbb T},\qquad
      \|Q(h^k p(F,\bar F))\|_2\longrightarrow0\quad(k\ge2)
       \quad}
\tag{41.1.15}
$$

 for each fixed $k$ and polynomial $p$. Here $S^3\subset\mathbb C^2$ has uniform probability, $m_{\mathbb T}$ is normalized Haar measure, and the convergence of probabilities is weak. The conclusion holds for the law in [Proposition 36.2.1](normal-actions-at-the-slice-threshold.md#proposition-a-norming-phase-and-its-analytic-powers-in-operator-norm) itself.

<a id="part-tensor-inverse-costs-and-the-range-extracting-a-trace-correction-from-a-symmetric-inverse"></a>

#### (ii) Extracting a trace correction from a symmetric inverse

For a symmetric algebra tensor $C_n$ satisfying $F^{\otimes n}C_n=1$ define its contractions

$$
C_j=F^{\otimes(n-j)}\mathbin{\lrcorner} C_n
                 \quad(1\le j\le n),\qquad
       K=\lambda\|C_n\|_\infty/(\sqrt n D).
$$

 The remaining indices stay symmetric. Any algebra inverse can first be symmetrized orthogonally without increasing the norm. Pointwise let $r=|F|,\ e=F^*/r,\ k=(-f_2,f_1)^t/r$, an orthonormal basis for the column space. In the orthonormal symmetric basis indexed by the number $l$ of $k$ slots, the corresponding coefficient of $C_j$ is that of $C_n$ times

$$
r^{n-j}\sqrt{\binom jl/\binom nl}
                       \quad(0\le l\le j).
$$

 Indeed only words with all contracted slots of type $e$ survive. The coefficient at $l=0$ in $C_j$ is exactly $r^{-j}$. Thus, for any row length by grouping all tensors according to the number of slots perpendicular to $e$,

<a id="equation-tensor-inverse-costs-and-the-range-of-extracting-a-trace-correction-from-a"></a>

$$
|C_j|^2\le r^{-2j}+\frac jn r^{2(n-j)}
                                        (|C_n|^2-r^{-2n}).
\tag{41.1.16}
$$

 In particular the infimum of $\|C_n-(F^*/|F|^2)^{\otimes n}\|_\infty/\sqrt n$ over symmetric algebra inverses is nondecreasing with $n$, even with a common scalar weight in that norm. The subtracted tensor is a continuous pointwise inverse. No analyticity is needed for this subtraction.

For pairs use $J=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$, and identify $C_2$ with its symmetric matrix. Put

$$
U_n=\lambda C_1^t J=\lambda F C_2 J,\qquad
        h_n=U_n F^*/r^2.
$$

 Then $F\wedge U_n=\lambda$ and $U_n=h_n F+R_0$ with **the same** perpendicular remainder as $U$ of [§33.2](size-and-rank-in-finite-tests.md#section-trace-powers-and-probability-measures). By the $l=1$ coefficient at $j=1$,

<a id="equation-tensor-inverse-costs-and-the-range-of-extracting-a-trace-correction-from-a-2"></a>

$$
|h_n|\le D K\, r^{n-2}.
\tag{41.1.17}
$$

 There is an algebra scalar $a_n$ with $U-U_n=a_n F$. This follows by dividing locally by a nonvanishing entry, using the wedge equality and the closed gap. On the law set $T_n=(a_n-a)/D$ with $a$ of [Proposition 36.2.1](normal-actions-at-the-slice-threshold.md#proposition-a-norming-phase-and-its-analytic-powers-in-operator-norm), and put

$$
Z=\bar h\,h_n/D=1-\bar h T_n .
$$

 In particular $\ell(Z)=1,\ |Z|\le K r^{n-2}$, proving $K\ge1$.

There is a controlled algebra column $L_n$ such that

<a id="equation-tensor-inverse-costs-and-the-range-of-extracting-a-trace-correction-from-a-3"></a>

$$
T_n=T+F L_n,\qquad
           \|L_n\|_\infty\le C_\delta(\Lambda+K).
\tag{41.1.18}
$$

 Indeed $U=F\operatorname{adj}N$ for the derivative matrix of [(33.2.7)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises-2)–[(33.2.8)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises-3), with $\|N\|_\infty\le C_\delta\Lambda$ and $\operatorname{tr}N=2T_*$. The matrix $\operatorname{adj}N-\lambda C_2J-a_n I$ has each column killed by $F$, hence each column is an algebra multiple of $(-f_2,f_1)^t$. The multipliers are bounded by $C_\delta(\Lambda+K)$ by the gap, [(41.1.16)](#equation-tensor-inverse-costs-and-the-range-of-extracting-a-trace-correction-from-a) at $j=2$, and the defining identity of $a_n$. Take traces. The term $C_2J$ has trace zero by symmetry, so $2(T_*-a_n)$ is $F$ times a column of the indicated size. This proves [(41.1.18)](#equation-tensor-inverse-costs-and-the-range-of-extracting-a-trace-correction-from-a-3). The order $n=1$ alone does not give such a symmetric matrix.

<a id="part-tensor-inverse-costs-and-the-range-the-weighted-moment-bound"></a>

#### (iii) The weighted moment bound

It suffices for [(41.1.13)](#equation-tensor-inverse-costs-and-the-range-of-setup-and-conclusions-2) to consider $K\le3$. We use [(36.2.2)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities) and [(40.2.22)](harmonic-metrics-and-kernel-projections.md#equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real), which give

$$
\big|\ell(h^j y)-(j+1)\ell(T^j y)\big|
   \le M^{-1}\Lambda^{j+2}\|y\|_2,\qquad
 |\ell(FX)|\le C M^{-1}\|X\|_2
$$

 for analytic second norm inputs. At $j=1,\ y=g$ these imply $d\le1/2+o(1)$ independently of $K$. Set $z=hg$, so $|z|\le1$. For integers $j\ge1$,

<a id="equation-tensor-inverse-costs-and-the-range-of-the-weighted-moment-bound"></a>

$$
\begin{aligned}
   \ell(z^j)&=(j+1)d^j+
                     O((j+1)^2 M^{\beta-1}\Lambda^{j+3}),\\
   \ell(Z z^j)&=d^j+
                     O((j+1)^2 M^{\beta-1}\Lambda^{j+3}),\\
   \ell(Z^2 z)&=o(1).
 \end{aligned}
\tag{41.1.19}
$$

 For the first identity replace $(Tg)^j$ by $d^j$ under the integral by telescoping, using [(41.1.12)](#equation-tensor-inverse-costs-and-the-range-of-setup-and-conclusions) and the row bound. For the second subtract $\ell(h^{j-1}T_n g^j)$ from the first integral. The subtracted quantity is $j\ell(T^{j-1}T_n g^j)$ up to the trace error, with $\|T_n\|_\infty\le1+K$. Replace $T_n$ by $T$ by [(41.1.18)](#equation-tensor-inverse-costs-and-the-range-of-extracting-a-trace-correction-from-a-3), then telescope again. For the third expand the square. The last term $\ell(\bar h T_n^2 g)$ vanishes exactly by orthogonality. Both of the first two identities at $j=0$ are exact.

Write $w=(z-d)/(1-dz)$. For

$$
N_0=\left\lfloor\frac{(1-\beta)\log M}
                                          {16\log\Lambda}\right\rfloor
$$

 the following estimates hold for $0\le j\le2N_0$, with errors exponentially small in $N_0$:

<a id="equation-tensor-inverse-costs-and-the-range-of-the-weighted-moment-bound-2"></a>

$$
\ell(w^j)=\mathbf1_{j=0}+t\,\mathbf1_{j=1}
                         +O(e^{-cN_0}),\qquad
       \ell(Z w^j)=\mathbf1_{j=0}+O(e^{-cN_0}).
\tag{41.1.20}
$$

 To see this, use [(41.1.19)](#equation-tensor-inverse-costs-and-the-range-of-the-weighted-moment-bound) through degree $8N_0$ in $z$, which costs at most $O(M^{-(1-\beta)/3})$ per moment on a tail. Each Taylor coefficient of $w(z)^j$ is bounded by one on the unit disk in the Cauchy estimate. For the tail use the circle of radius $R=1.1$, on which $\sup |w|\le (R-d)/(1-Rd)$. Since $d\le1/2+o(1)$, this is at most $1.36$ eventually and $1.36^2<R^8$. Hence even after multiplication of coefficients by $1+l$ at degree $l$, the tail is exponentially small. The ideal functionals on analytic polynomials $p$ are $p(d)+d p'(d)$ and $p(d)$, respectively. Their values give [(41.1.20)](#equation-tensor-inverse-costs-and-the-range-of-the-weighted-moment-bound-2).

For any real polynomial $p(w)=\sum_{j=0}^{N_0}c_j w^j$ with $c_0=1,\ |c_j|\le1$, use the harmonic majorant of $|p|^2$ with its boundary values and [(41.1.20)](#equation-tensor-inverse-costs-and-the-range-of-the-weighted-moment-bound-2):

$$
1-O(e^{-c'N_0})\le |\ell(Zp(w)^2)|
   \le K\ell(|p(w)|^2)
   \le K\left(\sum c_j^2+2t\sum_{j=0}^{N_0-1}c_j c_{j+1}
                                     +O(e^{-c'N_0})\right).
$$

 Take $a_0\in[0,1]$ given by $\tau=a_0/(1+a_0^2)$ and $c_j=(-a_0)^j(1-j/(N_0+1))$. Since consecutive products are nonpositive, replace $t$ by $\tau$ in the upper bound. Setting $c_{N_0+1}=0$, the resulting quadratic form is

$$
\frac{1+\sum_{j=1}^{N_0+1}(c_j+a_0 c_{j-1})^2}{1+a_0^2}
                     \le\frac{1+1/(N_0+1)}{1+a_0^2}.
$$

 Thus $K\ge1+a_0^2-O(1/N_0)$. This proves [(41.1.13)](#equation-tensor-inverse-costs-and-the-range-of-setup-and-conclusions-2) after taking the infimum. It also applies to a growing order with no loss in the errors. The calculation uses only finitely many moments before each limit.

<a id="part-tensor-inverse-costs-and-the-range-strict-improvement-for-a-fixed-interior-radius"></a>

#### (iv) Strict improvement for a fixed interior radius

Suppose $d\to d_0\in(0,x_*)$. In this section use $d=d_0$, $t=d/(1-d^2)$, $a_0\in(0,1)$ as above and $A=1+a_0^2$ for the **limiting** constants. Let $K$ be any finite subsequential limit of $K_n$ at any moving orders. Define

$$
c_d=\frac{(1-a_0^2)^3(a_0-d)}{(1+a_0^2)(1-da_0)},\qquad
   L=\frac{4a_0}{1-a_0}+\frac{1+d}{1-d}.
$$

 Here $a_0>d$ by comparing $d/(1+d^2)$ and $t$. Then

<a id="equation-tensor-inverse-costs-and-the-range-of-strict-improvement-for-a-fixed-interior"></a>

$$
\boxed{\quad
       \frac KA-1\ \ge\
         \frac{K c_d^2}
           {(1+a_0)^2(2\sqrt2+L\sqrt{1-a_0^2}/a_0)^2}>0 .
          \quad}
\tag{41.1.21}
$$

 For bounded $K$ larger than 3 the moment estimates of [Proposition 41.1.2(iii)](#part-tensor-inverse-costs-and-the-range-the-weighted-moment-bound) at fixed degrees hold unchanged except for constants. Use near-minimal symmetric inverses and a joint weak limit of $w,Z$. In the limit $z=(w+d)/(1+dw)$, $|Z|\le K$, $\mathbb E Z^2z=0$, and

$$
\mathbb E p(w)=p(0)+t p'(0),\qquad
    \mathbb E Z p(w)=p(0)
$$

 for functions analytic near the closed disk. Let $u\in\mathbb T$ be conditionally Poisson at $w$, with a point mass at boundary points. Its law is $(1+2t\Re u)\,dm(u)$ by these moments and $\mathbb E|u-w|^2=\mathbb E(1-|w|^2)$.

Put $b(w)=(1+a_0 w)/(1+a_0\bar w)$, of modulus one. For $\phi(w)=(1+a_0 w)^{-2}$, the harmonic majorant of $|\phi|$ with equal boundary values is

$$
H_0(w)=\frac{\Re((1-a_0w)/(1+a_0w))}{1-a_0^2}.
$$

 Thus $\mathbb E H_0=1/A$, by integrating $H_0(u)$ against the given density, and $\mathbb E Z\phi=1$. Write $\Delta=K/A-1$. Subtraction gives

$$
\Delta=\mathbb E\left[|\phi(w)|
     \left(K-\Re(Z\overline{b(w)})
       +\frac{K a_0^2}{1-a_0^2}(1-|w|^2)\right)\right].
$$

 Both terms in parentheses are nonnegative. Consequently

$$
\mathbb E |Z-K b(w)|^2\le 2K(1+a_0)^2\Delta,\qquad
 \mathbb E|u-w|^2\le(1+a_0)^2(1-a_0^2)\Delta/(K a_0^2).
$$

 The function $b(w)^2 z(w)$ is $L$-Lipschitz on the closed disk, by the quotient rule. On the circle,

$$
\mathbb E[b(u)^2 z(u)]
      =\int_{\mathbb T}
        \frac{u(1+a_0u)^3}{(1+a_0^2)(u+a_0)}
                          \frac{u+d}{1+du}\,dm(u)=-c_d ,
$$

 by the residue at $-a_0$. Compare $K^2$ times this integral with $\mathbb E Z^2 z(w)=0$. The absolute difference is bounded by $K^2 L(\mathbb E|u-w|^2)^{1/2}+2K(\mathbb E|Z-Kb(w)|^2)^{1/2}$. This yields [(41.1.21)](#equation-tensor-inverse-costs-and-the-range-of-strict-improvement-for-a-fixed-interior). In particular the third identity in [(41.1.19)](#equation-tensor-inverse-costs-and-the-range-of-the-weighted-moment-bound) supplies a strict improvement over the two linear functionals at every fixed interior radius.

<a id="part-tensor-inverse-costs-and-the-range-consequences-at-the-elementary-bound"></a>

#### (v) Consequences at the elementary bound

Suppose there are orders $n\ge2$ and symmetric inverses with $K\to1$, which is equivalent to $\inf_{n\ge2}K_n\to1$ when choices can vary. Then

$$
\|T_n\|_2^2=\ell(|Z|^2)-1\le K^2-1,\qquad
       \|Z-1\|_2=\|T_n\|_2 .
$$

 By [(41.1.18)](#equation-tensor-inverse-costs-and-the-range-of-extracting-a-trace-correction-from-a-3) and [(40.2.22)](harmonic-metrics-and-kernel-projections.md#equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real), for each $0<b<1$,

<a id="equation-tensor-inverse-costs-and-the-range-of-consequences-at-the-elementary-bound"></a>

$$
\max_{2\le j\le b\log M/\log\Lambda}\frac{j-1}j\|Q h^j\|_2
                 \le\|T_n\|_2+o(1),\qquad
          \|P\bar h\|_2\le 2\|T_n\|_2+o(1).
\tag{41.1.22}
$$

 Indeed in $C_{j-1}T$ replace $T$ by $T_n$, where $C_i v=Q(h^i v)$ in the notation of [Proposition 40.2.2](harmonic-metrics-and-kernel-projections.md#proposition-a-positive-commutator-test-for-the-pair-phase-and-its). The error is $O(M^{-1}\Lambda^{j+1})$, as is the comparison to $(j-1)C_j1/j$. In $P\bar T$ use $\|M_F^*J_0\|\le C/M$ with $J_0 v=P\bar v$ and the symmetric antilinear pairing of $J_0$, so replacing $T$ costs $O(M^{-1}\Lambda)$. Then apply [(40.2.22)](harmonic-metrics-and-kernel-projections.md#equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real) at 1.

Now assume in addition $n\to\infty$. By [(41.1.17)](#equation-tensor-inverse-costs-and-the-range-of-extracting-a-trace-correction-from-a-2) and $\ell Z=1$, $r\to1$ in probability. In [(41.1.16)](#equation-tensor-inverse-costs-and-the-range-of-extracting-a-trace-correction-from-a) at a fixed $j$ the part of $\lambda C_j/D$ with $l\ge2$ has norm at most

$$
K\sqrt{\frac{j(j-1)}{n-1}},
$$

 using the contraction coefficients from [Proposition 41.1.2(ii)](#part-tensor-inverse-costs-and-the-range-extracting-a-trace-correction-from-a-symmetric-inverse). The part at $l=0$ has norm $\lambda r^{-j}/D$. For $l=1$, the component of $\lambda C_1/D$ perpendicular to $e$ is exactly $-h Z(-f_2,f_1)^t$, by rotating $U_n$ back. Each free position for this component in $\lambda C_j/D$ therefore contributes this column with $j-1$ other slots $F^*/r^2$, by contraction to $C_1$. All these expressions are uniformly bounded at fixed $j$ by the gap. Since $Z\to1$ in second norm and $r\to1$, the entries of $-\lambda C_j/D$ approximate in second norm the functions

$$
h\sum_{a=1}^j k_{i_a}'\prod_{l\ne a}\bar f_{i_l},
                 \qquad k'=(-f_2,f_1)^t .
$$

 The approximants are uniformly bounded algebra functions at every fixed order.

For polynomials in $x=(x_1,x_2)$ and $\bar x$, put

$$
\mathcal L=-x_2\partial_{\bar x_1}
                          +x_1\partial_{\bar x_2}.
$$

 The preceding functions, multiplied by analytic monomials, show that $h(\mathcal L p)(F,\bar F)$ has uniformly bounded analytic approximants in second norm for **every fixed polynomial** $p$. Orthogonality to $h$ gives $\ell((\mathcal L p)(F,\bar F))\to0$. Any limiting probability $\nu$ of $F$ on the sphere thus annihilates both $\mathcal L p$ and the conjugate field applied to $p$. It is invariant under the flows of $\mathcal L+\overline{\mathcal L}$ and $i(\mathcal L-\overline{\mathcal L})$. Indeed the flows are real linear rotations, so the integral of a polynomial along a flow has zero derivative by testing on the composed polynomial. Extend by uniform density. In real coordinates the fields act on $x$ by $A x=(-\bar x_2,\bar x_1)$ and $B x=-i A x$. Both square to $-I$ and $AB=-BA=-iI$. Their commutator field also has vanishing integral on all polynomials, by testing each derivative on the other, so the flow of $AB$ preserves $\nu$ as well. At any unit $x$ the three vectors $Ax,Bx,ABx$ are an orthonormal real tangent frame. The group they generate has open orbits by the inverse function theorem, hence acts transitively by connectedness. Its compact closure consists of orthogonal transformations, so the unique invariant probability is normalized sphere area, by averaging over this compact group.

Finally products of two derivatives span all polynomial restrictions on the sphere. The product rule gives

$$
2p(\mathcal L q)(\mathcal L r')
    =\mathcal L(pq)\mathcal L r'
        +\mathcal L(pr')\mathcal L q-\mathcal L(qr')\mathcal L p .
$$

 Both $x_1,x_2$ are derivatives up to sign, and $1=(x_1\bar x_1+x_2\bar x_2)^2$ on the sphere. This proves the assertion by expansion. Products of any fixed $k\ge2$ derivatives also span all polynomial restrictions, by repeatedly using $1=x_1\bar x_1+x_2\bar x_2$ before representing the remaining coefficient with two derivatives. The errors from restriction to the sphere tend to zero in second norm since $r\to1$. Multiplication of finitely many of the uniformly bounded analytic approximants now proves the projection claim of [(41.1.15)](#equation-tensor-inverse-costs-and-the-range-of-setup-and-conclusions-4). Pairing with $h$ gives $\ell(h^{k-1}p(F,\bar F))\to0$ at every $k\ge2$. Conjugation gives the negative powers, proving the product law by polynomial density.

<a id="part-tensor-inverse-costs-and-the-range-limits-of-the-result"></a>

#### (vi) Limits of the result

The new cost obstruction concerns the leading $\sqrt n M D$ scale. The simultaneous upper estimate of [Proposition 41.1.1](#proposition-holomorphic-shift-families-and-inverse-costs-of-every-tensor-power) for pairs permits a factor growing like $(C\Lambda)^{n-1}$ over $M$. In particular it does not imply that any $K_n$ approaches one or even stays below two. The origin distance test uses [(41.1.12)](#equation-tensor-inverse-costs-and-the-range-of-setup-and-conclusions) on the law, and the argument supplies no uniformly bounded correction attaining a positive distance. The product law is a conditional requirement, with no contradiction to the closed bidisk gap proved. One can ask whether the simultaneous holomorphic family in [Proposition 41.1.1](#proposition-holomorphic-shift-families-and-inverse-costs-of-every-tensor-power) can reduce $K_2$ by optimizing the symmetric derivative while allowing the center to vary. Another is to test the tangential approximants of [Proposition 41.1.2(v)](#part-tensor-inverse-costs-and-the-range-consequences-at-the-elementary-bound) against the scalar bidisk realization at orders where $K_n$ remains bounded above one. In that regime $Z$ can be complex, and the vanishing moments against $\mathcal L p$ with weight $Z$ alone would not imply spherical invariance.

<a id="proposition-transport-of-kernels-and-the-cost-of-holomorphic-shifts"></a>

### Proposition 41.1.3. Transport of kernels and the cost of holomorphic shifts

We give a criterion for a holomorphic algebra inverse under independent coordinate shifts. For length at least three, even lifting a single fixed coordinate on the moving kernels forces a full inverse. At a single parameter, simultaneous linear lifts force a quadratic bound by a trace identity. For a different class of shifts defined by exterior cycles we obtain holomorphic selection through any prescribed central inverse, with no power loss in the inverse cost when the exterior data are bounded.

Use $A=A(\mathbb D^2)\subset C=C(\overline{\mathbb D}^2)$ with uniform norms, Euclidean vector and exterior norms, and pointwise matrix operator norms. Assume $m\ge2$ and $\delta\le |F|\le1$ on the **closed** bidisk for the algebra row $F$ of length $m$. Contraction and transposition have no conjugation. The only nonanalytic coefficients used below are explicitly continuous in the bidisk variable. All holomorphic parameter maps with values in $A$ or $C$ use the Banach norms. Write $K_R=\{U\in A^m:R U=0\}$. All individual rows for which we take kernels below have algebra right inverses. In the bidisk algebra this follows from the gap by the character description, or one can use the given inverses. No bound for such an inverse is implicit.

<a id="part-transport-of-kernels-and-the-cost-a-single-direction-over-the-coordinate-polydisk"></a>

#### (i) A single direction over the coordinate polydisk

First let $R=R(t)=F-t^t$, $t\in\mathbb C^m$, $|t|_\infty\le r\le\delta/(4m)$. Consider an algebra row $h$, $\|h\|_\infty\le1$, independent of $t$. Suppose at each $t$ there is an $A$-linear map

$$
V_t:K_R\longrightarrow A^m,\quad
          R V_t U=hU,\quad \|V_t\|\le B .
$$

 The only parameter regularity needed is that the tensors

<a id="equation-transport-of-kernels-and-the-cost-of-a-single-direction-over-the-coordinate"></a>

$$
E_t(v,w)=V_t\big((Rv)w-(Rw)v\big)
\tag{41.1.23}
$$

 on pairs of basis vectors be holomorphic for $|t|_\infty<r$. For $m\ge3$, there is a holomorphic $A^{m\times m}$-valued function $D$ on this open polydisk with

<a id="equation-transport-of-kernels-and-the-cost-of-a-single-direction-over-the-coordinate-2"></a>

$$
\boxed{\quad R D=h,\qquad
       \sup_{|t|_\infty\le r/2}\|D(t)\|_\infty
               \le C_{m,\delta}(1+B)/r .\quad}
\tag{41.1.24}
$$

 In particular $h=e_j^t$ for **one** $j$ gives an inverse in column $j$. Conversely $R D=h$ gives the lifts by restriction of $D$. Equivalently one can seek just an alternating algebra tensor $E_t$ with holomorphic coefficients satisfying

$$
R E_t(v,w)=(Rv)hw-(Rw)hv,\qquad E_t(K_R,K_R)=0 .
$$

 In fact $V_t U=E_t(p_t,U)$ on the kernel, with $p_t$ as below. To see this, first use any algebra inverse in place of $p_t$. The vanishing on kernel pairs shows independence of the inverse and gives [(41.1.23)](#equation-transport-of-kernels-and-the-cost-of-a-single-direction-over-the-coordinate) by decomposing both inputs along that inverse. Pointwise, the algebra kernel spans the whole numerical kernel by applying the projection along this same inverse to basis vectors. Thus replacing the inverse by $p_t$ preserves the value pointwise. This bounds $B$ by $C_{m,\delta}$ times a bound for the finitely many entries of $E_t$.

Here are the trace calculations. Suppress $t$ and form the algebra row

$$
G(v)=\sum_k (E(v,e_k))_k .
$$

 For $U\in K_R$ one has $G(U)=-R V_t U=-hU$. Hence $G+h=bR$ for a scalar $b\in A$, by applying this identity on the kernel after subtracting a right inverse times $Rv$. This scalar is holomorphic in $t$, with norm at most $C_{m,\delta}(1+B)$. Indeed one can compute it as $(G+h)p_t$, with $p=F^*/|F|^2,\ p_t=p/(R(t)p)$ a $C^m$-valued holomorphic map of norm at most $2/\delta$. The algebra-valued conclusion holds for each parameter separately, hence holomorphy holds in the closed subspace.

For a fixed basis vector $u$ form the matrix

$$
Z_u(v)=E(v,u)+u(hv)-(hu)v .
$$

 Its columns are in $K_R$, directly by [(41.1.23)](#equation-transport-of-kernels-and-the-cost-of-a-single-direction-over-the-coordinate). Antisymmetry gives

$$
\operatorname{tr}Z_u=-G(u)+(1-m)hu=(2-m)hu-bRu .
$$

 Differentiation of $R Z_u=0$ gives $R\partial_{t_k} Z_u=e_k^t Z_u$, so

$$
(2-m)hu
         =R\left(bu+\sum_k(\partial_{t_k} Z_u)e_k\right).
$$

 The Cauchy estimate on the half polydisk proves [(41.1.24)](#equation-transport-of-kernels-and-the-cost-of-a-single-direction-over-the-coordinate-2). In length two the coefficient is zero. This is consistent with the two-entry construction in [Proposition 41.1.3(iv)](#part-transport-of-kernels-and-the-cost-common-exterior-cycles).

For example, suppose $A(t,z)$ is a $C^{m\times m}$-valued holomorphic function on the product of two open coordinate polydisks of radius $r$, with norm at most $B_0$, such that

<a id="equation-transport-of-kernels-and-the-cost-of-a-single-direction-over-the-coordinate-3"></a>

$$
A(t,t)=I,\qquad A(t,z)K_{R(t)}\subset K_{R(z)} .
\tag{41.1.25}
$$

 Here and below this inclusion requires **algebra-valued** outputs on the kernel. The symbol $A(t,z)$ denotes a matrix and $A$ without arguments denotes the algebra. Differentiate in $z_j$ at $z=t$. The resulting matrix on $K_{R(t)}$ gives $V_t$ for $h=e_j^t$ with norm at most $2B_0/r$ on $|t|_\infty\le r/2$. The algebra and holomorphy conditions follow by differentiation and [(41.1.23)](#equation-transport-of-kernels-and-the-cost-of-a-single-direction-over-the-coordinate). Consequently

<a id="equation-transport-of-kernels-and-the-cost-of-a-single-direction-over-the-coordinate-4"></a>

$$
\boxed{\quad
       M(F)\le K(r/4)\le C_{m,\delta} B_0/r^2\quad(m\ge3).
       \quad}
\tag{41.1.26}
$$

 Here $M(F)$ is the infimum algebra inverse norm and $K(a)$ the inverse cost for $F-a t^t$ in the joint polydisk algebra, as in [Proposition 41.1.5(i)](#part-two-exponents-for-a-failure-sequence-limits). The family on the smaller closed polydisk is in that algebra after rescaling by Taylor approximation. Conversely a joint inverse $Y(z)$ on the radius $r$ polydisk gives $A(t,z)=I+Y(z)(R(t)-R(z))$ at cost at most $1+2\sqrt m\,r\sup\|Y\|_\infty$. Thus the logarithm of the infimum transport cost on radius $r$ is at least $\log K(r/4)-O_{m,\delta}(1+\log(1/r))$ and at most $\log K(r)+O_m(1)$. No comparability of $K(r)$ with $K(r/4)$ is assumed.

<a id="part-transport-of-kernels-and-the-cost-all-directions-at-one-point"></a>

#### (ii) All directions at one point

There is a separate obstruction without derivatives in $t$. Suppose $m\ge3$, $B,L\ge1$. Require just **one** $A$-linear map $V:K_F\to A^m$ of norm at most $B$ with $F V U=U_j$, for a fixed index $j$. For each $U\in K_F$ and each $k$ suppose $U_k=F D_k$ at cost $\|D_k\|_\infty\le L\|U\|_\infty$, with no linearity for these latter choices. Then

<a id="equation-transport-of-kernels-and-the-cost-of-all-directions-at-one-point"></a>

$$
\boxed{M(F)\le C_{m,\delta} B L .}
\tag{41.1.27}
$$

 In particular if there are such linear lifts of norm at most $B$ for all $j$, then $M(F)\le C_{m,\delta}B^2$ in every length at least three. This applies at the center to the derivatives in $z$ of a transport just from $K_F$ to the moving kernels, with no other starting point given.

Use the trace calculation of [Proposition 41.1.3(i)](#part-transport-of-kernels-and-the-cost-a-single-direction-over-the-coordinate-polydisk) at a single point, with $h=e_j^t,\ u=e_j$. It gives a scalar $b$ and a kernel matrix $Z_u$ of norms at most $C_{m,\delta}B$ with

$$
(2-m)=b F_j+\operatorname{tr}Z_u .
$$

 The diagonal entry $(Z_u e_k)_k$ equals $F D_k$ at cost at most $C_{m,\delta}BL$ by the second hypothesis applied separately to each column. Summing and dividing proves [(41.1.27)](#equation-transport-of-kernels-and-the-cost-of-all-directions-at-one-point).

There is a version involving only a finite list of kernel columns, without any prior map $V$. Suppose $E(v,w)$ is a bounded alternating algebra tensor as in [Proposition 41.1.3(i)](#part-transport-of-kernels-and-the-cost-a-single-direction-over-the-coordinate-polydisk) with $t=0,\ h=e_j^t$. Then

<a id="equation-transport-of-kernels-and-the-cost-of-all-directions-at-one-point-2"></a>

$$
\boxed{\quad
      |2-m|\ M(F)
      \ \le\ C_{m,\delta}(1+\|E\|_\infty)
               + \sum_k \inf_{F D=(Z_{e_j}e_k)_k}\|D\|_\infty .
      \quad}
\tag{41.1.28}
$$

 Here the tensor norm can be the largest entry norm and $Z_{e_j}$ is formed from $E$ by the displayed formula in [Proposition 41.1.3(i)](#part-transport-of-kernels-and-the-cost-a-single-direction-over-the-coordinate-polydisk). This follows from the same trace calculation with arbitrary slack. The term $k=j$ vanishes because $E(e_j,e_j)=0$. Thus for a tensor of size $o(M(F))$ and $M(F)\to\infty$, at least one of the other $m-1$ entries costs $\gtrsim_m M(F)$ to divide. Conversely a choice $E(v,w)=Y((Fv)w_j-(Fw)v_j)$ with $FY=1$ always exists, of size at most $2\|Y\|_\infty$. For this choice $Z_{e_j}(v)=Y((Fv)-F_jv_j)+e_jv_j-v$.

On the selected failing sequence of [Proposition 40.3.1(iii)](harmonic-metrics-and-kernel-projections.md#part-bounded-kernel-columns-detecting-first-powers-consequences-for-bounded-relations) there is a stronger obstruction if the first projection stays positive. Use an original exact norming law, $\lambda=M(F)^{-1}$, $g$ the normalized minimizing column, $Jf=P_X\bar f$ on the analytic second norm closure $X$, and $b_*=\lambda l(1+\log l)^2$, $l=1+\log(1/\lambda)$. Assume here that all the linear lifts $V_j$ of norm at most $B$ exist. Every $U\in K_F$ of norm at most one satisfies

$$
\left|\int U_j\,d\nu\right|
           =\left|\int F V_j U\,d\nu\right|\le\lambda B
$$

 by $M_F^*1=\lambda g$. Applying [(40.3.5)](harmonic-metrics-and-kernel-projections.md#equation-bounded-kernel-columns-detecting-first-powers-consequences-for-bounded-relations) at $x=1$ and $h=e_j^t$, with the limiting convention of that section, gives

<a id="equation-transport-of-kernels-and-the-cost-of-all-directions-at-one-point-3"></a>

$$
\|Jg\|_2^2\le C_m'(\lambda B+b_*) .
\tag{41.1.29}
$$

 Here $C_m'$ may depend on the original class. This implication is conditional and does not assume a positive lower bound on the first projection.

<a id="part-transport-of-kernels-and-the-cost-selection-by-averaging-a-transport"></a>

#### (iii) Selection by averaging a transport

Return to the general shifts of [Proposition 41.1.1(i)](#part-holomorphic-shift-families-and-inverse-costs-selection-estimate),

$$
R(t)=F-\sum_{j=1}^d t_j H_j,\qquad
       \|H_j\|_\infty\le1,\qquad 0<r\le\delta/(4d).
$$

 Assume every $|t|_\infty\le2r$ has an algebra inverse $Y_t$ of cost at most $M$, with $M\ge1$. Suppose a transport satisfying [(41.1.25)](#equation-transport-of-kernels-and-the-cost-of-a-single-direction-over-the-coordinate-3) exists on a neighborhood of the product of the closed radius $r$ polydisks with bound $B_0$ on that product. Here both parameters have length $d$. On the distinguished boundary at radius $r$ choose piecewise continuous algebra inverses $Y_t$ of norm at most $2M$. This is possible by a finite cover by local holomorphic choices $Y_u/(1+(R(t)-R(u))Y_u)$, using geometric series and a finite measurable subdivision subordinate to the cover. Define

$$
\widehat Y(z)=\int_{|t_j|=r}
                   A(t,z)Y_t\prod_{j=1}^d\frac{dt_j}{2\pi i(t_j-z_j)} .
$$

 This Bochner integral is $C^m$-valued and holomorphic in $z$ on the open radius $r$ polydisk. For fixed $z$, both

$$
[A(t,z)Y_t]_{C^m/A^m},\qquad R(z)A(t,z)Y_t
$$

 are independent of the choice of inverse at $t$ by [(41.1.25)](#equation-transport-of-kernels-and-the-cost-of-a-single-direction-over-the-coordinate-3). Thus they extend holomorphically in $t$ over the entire integration polydisk by taking the local choices. Cauchy's formula evaluates them at $t=z$ as zero and one, respectively. Passing the quotient and the row through the integral proves

<a id="equation-transport-of-kernels-and-the-cost-of-selection-by-averaging-a-transport"></a>

$$
\widehat Y(z)\in A^m,\quad R(z)\widehat Y(z)=1,\qquad
          \sup_{|z|_\infty\le r/2}\|\widehat Y(z)\|_\infty
                        \le 2^{d+1} B_0 M .
\tag{41.1.30}
$$

 No bounded linear section of the quotient was used.

If $A(s,z)A(t,s)=A(t,z)$ on all $C^m$, one may prescribe any algebra inverse $Y_*$ at any one point $z_*$ with $|z_*|_\infty\le r/2$, $\|Y_*\|_\infty\le M_*$. Add to $\widehat Y(z)$ the kernel column $A(z_*,z)(Y_*-\widehat Y(z_*))$. The result is holomorphic, interpolates $Y_*$, and has bound

<a id="equation-transport-of-kernels-and-the-cost-of-selection-by-averaging-a-transport-2"></a>

$$
B_0(2^{d+2}M+M_*)
\tag{41.1.31}
$$

 on the half polydisk. Indeed the transported integral at $z_*$ has integrand $A(t,z)Y_t$ with the original Cauchy kernel at $z_*$, saving a second factor $B_0$. The full matrix composition law matters here, since $Y_t$ is not in the kernel.

<a id="part-transport-of-kernels-and-the-cost-common-exterior-cycles"></a>

#### (iv) Common exterior cycles

For each $\alpha$ in a fixed finite list let $Z_\alpha$ be an algebra exterior vector of degree $m-2$. Suppose

<a id="equation-transport-of-kernels-and-the-cost-of-common-exterior-cycles"></a>

$$
\iota_F Z_\alpha=\iota_{H_j}Z_\alpha=0\quad\text{for every }j,\alpha,
 \qquad
 H_j v=\sum_\alpha[Z_\alpha\wedge v_{j\alpha}\wedge v],\qquad
 S=\max_j\sum_\alpha\|Z_\alpha\|_\infty\|v_{j\alpha}\|_\infty
\tag{41.1.32}
$$

 with algebra columns $v_{j\alpha}$, where brackets denote the standard top coefficient. Then [(41.1.30)](#equation-transport-of-kernels-and-the-cost-of-selection-by-averaging-a-transport) and [(41.1.31)](#equation-transport-of-kernels-and-the-cost-of-selection-by-averaging-a-transport-2) hold with

<a id="equation-transport-of-kernels-and-the-cost-of-common-exterior-cycles-2"></a>

$$
B_0=2+4dr S/\delta .
\tag{41.1.33}
$$

 In particular for uniformly bounded $S$ there is no extra power of $M$, and one can interpolate an arbitrarily near-minimal central inverse without controlling any differences between the given inverses. The norm on the whole parameter polydisk need not be near-minimal. For one cycle in $\ker\iota_F$ the other contraction conditions in [(41.1.32)](#equation-transport-of-kernels-and-the-cost-of-common-exterior-cycles) are automatic by simplicity, as in [Proposition 40.3.4(ii)](harmonic-metrics-and-kernel-projections.md#part-uniform-division-of-exterior-products-of-a-scalar-class-independent-of-the-solution). For $m=2$ take the scalar $Z=1$ and use the alternating form to represent all rows, with $S\le1$.

Write $p,p_t$ as in [Proposition 41.1.3(i)](#part-transport-of-kernels-and-the-cost-a-single-direction-over-the-coordinate-polydisk) using the present $R$, and

$$
\begin{aligned}
    v_\alpha(t,z)&=\sum_j(z_j-t_j)v_{j\alpha},\quad
      \Omega=R(t)-R(z),\\
    d_{t,\alpha}(U)&=[Z_\alpha\wedge p_t\wedge U],\\
    A(t,z)U&= U+\sum_\alpha v_\alpha(t,z)d_{t,\alpha}(U).
 \end{aligned}
$$

 The continuous matrix is holomorphic in both parameters on a neighborhood of the required closed product, equals the identity on the diagonal, and has norm at most $1+4drS/\delta$ there on the closed product. For $U\in K_{R(t)}$ each $d_{t,\alpha}(U)$ belongs to $A$. Indeed $Z_\alpha\in\bigwedge^{m-2}\ker R(t)$ pointwise by splitting off a right inverse. Replace $p_t$ in the determinant by any algebra inverse. The difference is a top wedge in an $(m-1)$-dimensional kernel and vanishes. This is where the common cycles ensure the algebra condition.

First suppose some two-by-two minor of $F,H_j$ for some $j$ is not identically zero. Its nonzero points are dense in the closed bidisk, by holomorphicity in the interior and continuity. At any such point all $Z_\alpha$ are proportional, since they lie in the top exterior power of the common kernel of these two independent rows. Write $Z_\alpha=c_\alpha Z$ there with $Z$ a generator of that line. If all $Z_\alpha$ are zero then all $H_j$ vanish there by [(41.1.32)](#equation-transport-of-kernels-and-the-cost-of-common-exterior-cycles), a contradiction, so $Z$ satisfies all the contraction conditions. Put $v=\sum_\alpha c_\alpha v_\alpha(t,z)$ and $d_t(U)=[Z\wedge p\wedge U]/(R(t)p)$. At this point

$$
\Omega U=[Z\wedge v\wedge U],\qquad
     A(t,z)U=U+v d_t(U),\qquad \Omega v=0 .
$$

 For $R(t)U=0$, decomposing $v$ along $p_t$ and the kernel gives $\Omega U=(R(t)v)d_t(U)$. Since $R(z)v=R(t)v$, this proves $R(z)A(t,z)U=0$. On **all** vectors $U$ and for any intermediate $s$, one has

$$
d_s(A(t,s)U)=d_t(U).
$$

 Indeed $[Z\wedge p\wedge v(t,s)]=-(R(t)-R(s))p$, where $v(t,s)=\sum_\alpha c_\alpha v_\alpha(t,s)$. Substitution gives the identity and additivity of $v(t,s)+v(s,z)=v(t,z)$ gives the full composition law. Everything required of the displayed matrix extends by continuity to all points. The pointwise generator and the $c_\alpha$ were only used to check identities, with no analytic choice required.

If all such minors vanish identically, then $H_j=a_j F$ with $a_j=H_j p$ algebra-valued by replacement of $p$ by an algebra inverse of $F$, and $\|a_j\|_\infty\le1/\delta$. All kernels agree, so the identity matrix suffices. This proves [(41.1.33)](#equation-transport-of-kernels-and-the-cost-of-common-exterior-cycles-2).

<a id="part-transport-of-kernels-and-the-cost-a-partial-set-of-exterior-directions"></a>

#### (v) A partial set of exterior directions

Let $d=p_0+d_1$, $p_0,d_1\ge1$. Split the parameters into the first $p_0$ and the remaining $d_1$ coordinates. Assume that for **each** frozen choice $|s|_\infty\le2r$ of the remaining parameters, [(41.1.32)](#equation-transport-of-kernels-and-the-cost-of-common-exterior-cycles) holds for the first $p_0$ directions and base $F_s=F-\sum_{j>p_0}s_j H_j$, with the same bound $S$. No continuity in $s$ of these data is assumed. Then on the radius $r/16$ polydisk in all parameters one obtains a holomorphic inverse of norm at most

<a id="equation-transport-of-kernels-and-the-cost-of-a-partial-set-of-exterior-directions"></a>

$$
\boxed{\qquad
 C_{m,d,\delta} M_1(1+r M_1)^{2\min(d_1,m-2)},\qquad
 M_1=2^{p_0+1}(2+8p_0rS/\delta)M .
 \qquad}
\tag{41.1.34}
$$

 For bounded $S$ the dependence on $M$ improves on [(41.1.1)](#equation-holomorphic-shift-families-and-inverse-costs-of-selection-estimate) whenever $d_1<\min(d,m-2)$. This last assertion concerns the exponent for large $rM$.

Indeed $|F_s|\ge\delta/2$, and for first parameters of radius $r$ the row displacement has norm at most $\delta/4$. Thus the continuous inverses $p_t$ from the proof of [Proposition 41.1.3(iv)](#part-transport-of-kernels-and-the-cost-common-exterior-cycles) are bounded by $4/\delta$ on a closed product of the needed radii and holomorphic in the first parameters on a neighborhood. With the actual individual inverses supplied on the original full polydisk, [(41.1.30)](#equation-transport-of-kernels-and-the-cost-of-selection-by-averaging-a-transport) gives a first-parameter holomorphic inverse of cost $M_1$ on the half polydisk at each frozen $s$. It belongs after rescaling to the joint algebra on the original bidisk and these first parameters by Taylor approximation.

Apply [(41.1.1)](#equation-holomorphic-shift-families-and-inverse-costs-of-selection-estimate) to this joint algebra with base $(F-\sum_{j\le p_0} t_j H_j)/2$, other directions $H_j/2$, gap $\delta/4$, and radius $r/4$. The base upper bound is at most one and the gap is at least $(\delta-p_0 r/2)/2$. The radius condition $r/4\le\delta/(16d_1)$ holds and individual inverses of cost $2M_1$ are already available. Undoing the normalization gives [(41.1.34)](#equation-transport-of-kernels-and-the-cost-of-a-partial-set-of-exterior-directions). This second stage does not assert interpolation.

For the full independent coordinate shifts in length $m\ge3$, the common cycles in [(41.1.32)](#equation-transport-of-kernels-and-the-cost-of-common-exterior-cycles) would have to be zero, by contraction with all the coordinate rows. More generally [(41.1.24)](#equation-transport-of-kernels-and-the-cost-of-a-single-direction-over-the-coordinate-2) precludes uniformly bounded holomorphic lifts of even one fixed coordinate on the moving kernels of a selected failing sequence at inverse polylogarithmic radius. The first open estimate is a smaller **power** bound for those lifts, for instance $B\le M(F)^{2m-3-\epsilon}$ with fixed $\epsilon>0$ on that radius. By [(41.1.24)](#equation-transport-of-kernels-and-the-cost-of-a-single-direction-over-the-coordinate-2) this would improve the prefactor of [(41.1.2)](#equation-holomorphic-shift-families-and-inverse-costs-of-selection-estimate-2) up to polylogarithms, after taking a smaller parameter polydisk. A concrete test is whether one can choose the alternating tensor in [(41.1.23)](#equation-transport-of-kernels-and-the-cost-of-a-single-direction-over-the-coordinate) holomorphically by correcting the constant lift $v(hw)-w(hv)$ to vanish whenever both inputs are in the kernel. Its contraction with $R$ already has the required value, but the vanishing does not follow in length at least three. Neither a general improvement for independent coordinates nor strictness is proved here.

<a id="proposition-projective-evaluation-and-the-cost-of-graph-localization"></a>

### Proposition 41.1.4. Projective evaluation and the cost of graph localization

We test analytic separation of the critical points in [(19.4.42)](adaptive-disk-observations.md#equation-variable-products-and-a-limit-of-local-an-everywhere-nonconstant-product-escaping-the). A dimension-free positive operator estimate limits the combined amount of localization by arbitrarily many analytic columns, including tensor powers of the evaluation. This applies even when the requested lower bound is only at the critical points. [Proposition 41.1.4(ix)](#part-projective-evaluation-and-the-cost-of-removing-a-power-of-the-defect-for-analytic-columns) sharpens the defect exponent for analytic columns and gives a finite Blaschke counterexample to the same sharpening for positive kernels. In the other direction, a partition using lines instead of evaluation vectors improves the exponent of [(30.7.41)](cyclic-and-branched-covers.md#equation-uniform-graph-differences-with-one-critical-factor-statement) from two to one.

For [(19.4.42)](adaptive-disk-observations.md#equation-variable-products-and-a-limit-of-local-an-everywhere-nonconstant-product-escaping-the) with $j$ added powers, the resulting scalar graph bound for **every** opposite disk contraction is $O_{m,\delta}(\log(2+j))$, independent of all exponents. This is also the order of the least gradient cost of the partitions specified below. The lower estimates are for localization methods. The actual scalar division cost could stay bounded.

<a id="part-projective-evaluation-and-the-cost-of-evaluation-lines-and-a-positive-operator-bound"></a>

#### (i) Evaluation lines and a positive operator bound

Throughout $B$ is a nonconstant finite Blaschke product of degree $d$. Use [(30.6.1)](cyclic-and-branched-covers.md#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature)–[(30.6.2)](cyclic-and-branched-covers.md#equation-degree-free-division-for-the-inner-derivative-the-normalized-kernel-and-its-curvature-2) and write

$$
E=E_B,\quad L=EE^*=\frac{1-|B|^2}{(1-|z|^2)|O_B|},\quad
 W=E^*E/L,\quad h=\frac{(1-|z|^2)|B'|}{1-|B|^2},\quad u=1-h^2 .
$$

 Here $E$ is the model evaluation row divided by $\sqrt{O_B}$, with $O_B$ the zero-free part of $B'$. The projection $W$ is smooth up to the circle, rank one and of Hilbert–Schmidt norm one. We use ordinary area, $\Delta=4\partial\bar\partial$, and

$$
\Delta_h=(1-|z|^2)^2\Delta,\quad dA_h=\frac{dA}{(1-|z|^2)^2},
 \quad \mathcal G_a f=\frac1{2\pi}\int_{\mathbb D}
               \log(1/\rho(a,z))f(z)\,dA_h(z).
$$

 The subscript on the first two operators denotes the hyperbolic metric. Write $D(z,r)$ for the open pseudohyperbolic disk, $\rho$ for its distance function, $d_H=\operatorname{arctanh}\rho$ for hyperbolic distance, $P_z(\xi)=(1-|z|^2)/|\xi-z|^2$ for the Poisson kernel, and $dm$ for Haar probability. The evaluation kernel identity and the curvature identity give

<a id="equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator"></a>

$$
\|W(z)W(w)\|=\left(\frac{1-\rho(z,w)^2}
                       {1-\rho(B(z),B(w))^2}\right)^{1/2},
 \qquad \Delta_h\log L=4u,\qquad
               4\mathcal G_a u=\log(1/L(a)).
\tag{41.1.35}
$$

 The kernel norm is the absolute inner product of unit spanning vectors. The last equality uses $L=1$ on the circle. More generally $\mathcal G_a\Delta_h V\le\sup V-V(a)$ for a smooth bounded subharmonic function, by the centered circle mean formula on disks exhausting the unit disk.

Our main test estimate, in positive operator order, is

<a id="equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator-2"></a>

$$
\boxed{\quad
       \mathcal G_a\!\left(u^2\,\frac{P_z(\xi)}{P_a(\xi)} W(z)\right)
                        \le C I_d \quad
               (a\in\mathbb D,\ \xi\in\mathbb T).
 \quad}
\tag{41.1.36}
$$

 All constants in [(41.1.36)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator-2) are absolute. We use operator norm for a product of projections in [(41.1.35)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator)–[(41.1.36)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator-2) and write $|W_1-W_2|$ for Hilbert–Schmidt distance in the partition arguments. The proof uses a square on the derivative defect and the geometry of evaluation lines at widely separated distances from $\xi$.

**One centered area estimate.** In disk coordinates centered at any point $b$, with $b$ at zero, one has

<a id="equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator-3"></a>

$$
\int_{\mathbb D}u(z)^2\,dA(z)\le C u(0),\qquad
     u(z)\le C_r u(0)\quad (|z|\le r<1).
\tag{41.1.37}
$$

 Here and below $u$ in changed coordinates is the defect of the changed map. Postcompose by an automorphism and rotate to have $B(z)=z v(z)$ with $|v|\le1,\ v(0)=h(0)$. Since $h=|v+zv'|/(1+|z|^2(1-|v|^2)/(1-|z|^2))$, Schwarz–Pick applied to $v$ gives

$$
1-h(z)\le 1-|v|+|z|\,|v'|+\frac{|z|^2(1-|v|^2)}{1-|z|^2}
            \le C\,\frac{1-|v|^2}{1-|z|^2}.
$$

 Taking $d\nu=\Re(1-v)\,dm$ on the circle yields

$$
u(z)\le C\min\left(1,\int_{\mathbb T}|\zeta-z|^{-2}\,d\nu(\zeta)\right),
               \qquad \|\nu\|=1-h(0)\le u(0).
$$

 This proves the compact-disk bound. Here $v$ is regular on the closed disk.

For the area estimate use dyadic intervals in turns, including the circle. Put $a_I=\min(1,\nu(I)/|I|^2)$, using half-open intervals. Then

$$
\sum_I |I|^2 a_I^2\le C\|\nu\|.
$$

 Indeed stop on the first intervals with $\nu(I)\ge |I|^2$. Their entire descendant trees, inclusive, cost at most twice their total mass. On unstopped intervals the cost $\nu(I)^2/|I|^2$ is at most half the sum of the two children's **untruncated** costs. A first stopped child of an unstopped parent has mass at most four times its squared length, so its untruncated cost is at most four times its mass. Summing through a finite generation also costs at most a constant times the mass on the last unstopped generation. Pass to the limit.

On the Whitney box above $I$ of depth between $|I|/2$ and $|I|$, the truncated potential in the preceding display for $u$ is at most

$$
C\sum_{J\supseteq I} b_J,\qquad
 b_J=\min(1,\nu(3J)/|J|^2).
$$

 Use concentric angular enlargements of the successive ancestors, with circular convention. Points in $3J$ outside the triple of the preceding smaller ancestor have distance at least $c|J|$ from the point of the box, and depth supplies this bound in the first term. The sum of $|J|^2 b_J^2$ is bounded as before by using the two neighbors and $J$ itself. By Cauchy–Schwarz bound the square of the ancestor sum by $C\sum_{k\ge0}(3/2)^k b_{I^{(k)}}^2$, omitting nonexistent ancestors. At generation distance $k$ the total squared lengths of the descendants of $J$ equal $2^{-k}|J|^2$. Summation now proves [(41.1.37)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator-3).

**Proof of [(41.1.36)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator-2).** Change coordinates to $a=0,\ \xi=1$. Under a disk automorphism the ratio of Poisson kernels transforms into the corresponding ratio in the new coordinates, $dA_h$ is invariant, and the pulled-back projections still satisfy [(41.1.35)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator) with the changed map. On $|z|\le1/2$ boundedness of $P_z(1)$ and the integrable logarithm suffice. Elsewhere replace $\log(1/|z|)$ by $C(1-|z|^2)$, thus majorizing the scalar measure by

$$
d\mu=C u(z)^2\,\frac{dA(z)}{|1-z|^2}.
$$

 Use the upper half plane coordinate $Z=i(1+z)/(1-z)$. Up to the same absolute constant this is $u(Z)^2 dA(Z)/|Z+i|^2$. Let

$$
\mathcal A_k=\{2^k\le |Z|<2^{k+1},\ \Im Z>0\},\qquad
 b_k=i2^k,\qquad e_k=u(b_k)\quad (k\in\mathbb Z).
$$

 By [(41.1.37)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator-3), $\mu(\mathcal A_k)\le C e_k$. Indeed the area Jacobian for the disk coordinate centered at $b_k$ is $4(2^k)^2/|Z+i2^k|^4$, comparable with $2^{-2k}$ on the shell. The compact-disk bound in [(41.1.37)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator-3), used in reverse, gives $u\ge c e_k$ on the imaginary-axis segment from $b_k$ to $b_{k+1}$.

For $Z\in\mathcal A_k,\ Z'\in\mathcal A_l,\ l\ge k+2$,

$$
d_H(Z,b_k)+d_H(b_k,b_l)+d_H(b_l,Z')
                                  \le d_H(Z,Z')+C .
$$

 To check this use $\cosh d_H(U,V)=|U-\bar V|/(2\sqrt{\Im U\Im V})$. The product of the three coshes on the left is at most $C 2^l/\sqrt{\Im Z\Im Z'}$, and the single cosh on the right is at least a constant times this latter scale by the shell separation. Since $e^d/2\le\cosh d\le e^d$, this proves the comparison. The image distance is bounded by the length of the image of this broken geodesic. On its axial part the length decreases by at least $c\sum_{j=k}^{l-1}e_j$ since $1-h\ge u/2$ and the successive axial lengths are $(\log 2)/2$. The two other legs cannot increase in length. By [(41.1.35)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator),

$$
\|W(Z)W(Z')\|\le C\exp\left(-c\sum_{j=k}^{l-1} e_j\right).
$$

 For a pair of nearby shells the norm is at most one. Consequently

$$
\sup_Z\int\|W(Z)W(Z')\|\,d\mu(Z')\le C.
$$

 Indeed on each side the series $\sum e_l\exp(-c\sum e_j)$ is bounded by telescoping the exponentials, with the possible inclusion or exclusion of an endpoint costing an absolute factor as $0\le e_j\le1$.

Choose measurable unit spanning vectors $v_Z$ for the projections. On any finite truncation the Gram operator with kernel $\langle v_{Z'},v_Z\rangle$ on $L^2(\mu)$ has norm at most $C$ by the symmetric integral bound. The analysis map $w\mapsto\langle w,v_Z\rangle$ therefore has squared norm at most $C$. Exhaust the shells, obtaining $\int W\,d\mu\le CI_d$, which proves [(41.1.36)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator-2).

<a id="part-projective-evaluation-and-the-cost-of-analytic-columns-tensor-powers-and-moving-replacements"></a>

#### (ii) Analytic columns, tensor powers and moving replacements

Let $A(z)$ be analytic, valued in $\mathbb C^d\otimes\mathcal H$, with $\mathcal H$ an arbitrary finite-dimensional Hilbert space and $A\in H^2$. By Poisson averaging of $A$, Jensen for each fixed projection and [(41.1.36)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator-2),

<a id="equation-projective-evaluation-and-the-cost-of-graph-analytic-columns-tensor-powers-and-moving"></a>

$$
\boxed{\quad
 \mathcal G_a\left(u^2\|(W\otimes I)A\|^2\right)
    \le C\int_{\mathbb T}\|A(\xi)\|^2 P_a(\xi)\,dm(\xi).
 \quad}
\tag{41.1.38}
$$

 The same holds with $W^{\otimes n}\otimes I$ for any $n\ge1$ on the corresponding space, by positive order on the first factor. Independent choices of $n$ and the other dimensions can be made in direct sums. This includes arbitrary matrices of analytic columns with the Hilbert–Schmidt squared norm on the right. It also includes symmetric tensors by restriction. In particular a single analytic contraction into this direct sum has total right-hand side at most $C$. There is no factor for the number of columns.

The total defect mass sampled in [(41.1.38)](#equation-projective-evaluation-and-the-cost-of-graph-analytic-columns-tensor-powers-and-moving) satisfies

<a id="equation-projective-evaluation-and-the-cost-of-graph-analytic-columns-tensor-powers-and-moving-2"></a>

$$
\tfrac1{12}\log(1/L(a))
                 \le \mathcal G_a u^2\le\tfrac14\log(1/L(a)).
\tag{41.1.39}
$$

 For the lower bound center the input at a point and the output at zero, writing $B(z)=\alpha z+\beta z^2+\cdots$. Then $|\beta|\le1-|\alpha|^2$ by Schwarz–Pick on $B(z)/z$, and the $z\bar z$ coefficient in $h^2$ equals $4|\beta|^2-2|\alpha|^2(1-|\alpha|^2)$. Thus $\Delta_h u\ge 8u-24u^2$. Since $u=0$ at the circle and is smooth on the closed disk (use $h^2=|C_B|^2/L^2$), the Green mean formula gives $8\mathcal G_a u-24\mathcal G_a u^2\le-u(a)$. Now use [(41.1.35)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator).

There are related tests for replacements and output windows. Fix $\beta>0$. For a second nonconstant finite Blaschke product $Q$ let

$$
s_Q=L_Q^\beta(1-\rho(B,Q)^2)^{1/4}.
$$

 For a finite list $\Lambda\subset\mathbb D$ satisfying $\sup_v\sum_{\lambda\in\Lambda}(1-\rho(v,\lambda)^2)\le D_0$ put

$$
s_\Lambda=\sum_{\lambda\in\Lambda}(1-\rho(B,\lambda)^2)^2 .
$$

 If $w_i=\|A_i\|^2$ with $A_i$ analytic Hilbert columns and the lists or maps fixed for each $i$, then

<a id="equation-projective-evaluation-and-the-cost-of-graph-analytic-columns-tensor-powers-and-moving-3"></a>

$$
\begin{aligned}
 \mathcal G_a\left(u^2\sum_i w_i s_{Q_i}\right)
      &\le C_\beta\sup_z\sum_i w_i L_{Q_i}^\beta ,\\
 \mathcal G_a\left(h^2\sum_i w_i s_{\Lambda_i}\right)
      &\le C_{D_0}\sup_z\sum_i w_i .
 \end{aligned}
\tag{41.1.40}
$$

 These tests are uniform in the choice of the analytic weights.

For the first one put

$$
T=-\log(1-\rho(B,Q)^2),\qquad \Psi=1-\exp(-T/4).
$$

 At any point normalize input and both outputs by automorphisms, using a common output automorphism, so that $B(0)=0,\ Q(0)=t\in[0,1)$. Write $b=B'(0),\ q=Q'(0)/(1-t^2)$. Differentiation of $\log|1-\bar B Q|^2-\log(1-|B|^2)-\log(1-|Q|^2)$ yields

$$
\partial T(0)=t(q-b),\quad
 \Delta_h T(0)/4=(1-t^2)|q-b|^2+t^2(|q|^2+|b|^2)\ge(h_Q-h)^2.
$$

 In particular $|\nabla_h T|^2\le2\Delta_h T$ for $|\nabla_h V|=(1-|z|^2)|\nabla V|$. Thus $\Delta_h\Psi\ge e^{-T/4}\Delta_h T/8$. For $V_Q=L_Q^\beta e^\Psi$ we have

$$
\Delta_h\log V_Q\ge c_\beta e^{-T/4}u^2 ,
$$

 since $1-h_Q^2+(h_Q-h)^2\ge c(1-h^2)^2$. The logarithm of a nonzero analytic column's squared norm is subharmonic away from its zeros by Cauchy–Schwarz, so $\Delta_h(w_i V_{Q_i})\ge c_\beta w_i s_{Q_i}u^2$, extending across zeros by continuity. Sum and apply the Green inequality to obtain the first bound.

For the second take

$$
U_\Lambda=\sum_{\lambda\in\Lambda}
                (|\phi_\lambda(B)|^2-1),\qquad
      V_\Lambda=\exp(U_\Lambda),\qquad
      \phi_\lambda(v)=(v-\lambda)/(1-\bar\lambda v).
$$

 Then $-D_0\le U_\Lambda\le0,\ \Delta_h U_\Lambda=4h^2 s_\Lambda$. Use the same argument with $w_i V_{\Lambda_i}$.

<a id="part-projective-evaluation-and-the-cost-of-lower-bounds-including-tests-only-on-critical-points"></a>

#### (iii) Lower bounds, including tests only on critical points

Combine the three kinds of analytic tests into

$$
\mathcal S=\sum_i\|(W^{\otimes n_i}\otimes I)A_i\|^2
           +\sum_j w_j s_{Q_j}+\sum_l w_l s_{\Lambda_l},
 \qquad n_i\ge1,
$$

 where each family is finite of unrestricted size. Use as budget

$$
K=\sup_z\left(\sum_i\|A_i\|^2+\sum_j w_j L_{Q_j}^\beta
                                  +\sum_l w_l\right).
$$

 Fix $0<R_0<1,\ e_0>0$. As in [Proposition 19.4.2(vii)](adaptive-disk-observations.md#part-variable-products-and-a-limit-of-a-necessary-packing-bound-for-local-replacements) count the critical points $c$ of $B$ with multiplicity for which

$$
\sup_{z\in D(c,R_0)}\rho(B(z),B(c))\ge e_0 .
$$

 Then

<a id="equation-projective-evaluation-and-the-cost-of-graph-lower-bounds-including-tests-only-on"></a>

$$
\boxed{\qquad
   \sup_a \sum_{c\ {\rm counted}}(1-\rho(a,c)^2)\mathcal S(c)
                 \le C_{\beta,D_0,R_0,e_0} K .
 \qquad}
\tag{41.1.41}
$$

To prove this first decrease all tensor powers to the first projection, retaining the other factors in the auxiliary Hilbert space. This only increases the left side. For a counted $c$ work in disk coordinates at $c$. There is an absolute $r_0\in(0,1/2)$ on whose disk $u\ge1/2$ since $h(c)=0$, by Schwarz's lemma twice and Cauchy estimates on the centered map. On this disk the scalar projection of the row $E$ onto the direction at $c$ has modulus at least $\sqrt{(1-r_0^2)L}$ by [(41.1.35)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator). Divide the composed row by this nonvanishing analytic projection. Its norm is between one and $(1-r_0^2)^{-1/2}$, with norm one at $c$. Thus submean applied to multiplication of each composed $A_i$ by this row gives

$$
\|(W(c)\otimes I)A_i(c)\|^2
          \le C\int_{D(c,r_0)} u^2\|(W\otimes I)A_i\|^2\,dA_h .
$$

 For $s_{Q_j}$ use submean on $w_j L_{Q_j}^\beta$, which is subharmonic, and comparability of $1-\rho(B,Q_j)^2$ throughout that disk by Schwarz–Pick, the triangle inequality for $d_H$ and the formula $1-\rho^2=1/\cosh^2 d_H$. This gives the corresponding local estimate with $u^2 w_j s_{Q_j}$ on the right.

For the lists, $s_{\Lambda_l}$ is likewise comparable there. A concentric annulus of radii in $[r_0/3,2r_0/3]$, of uniformly positive width, exists on which $h\ge c_0>0$, where the bounds may depend on $R_0,e_0$. Indeed every local normal limit of the centered maps (center both input and output) is nonconstant by the oscillation test on a fixed compact disk. Its derivative has no zeros on some closed annulus in the indicated range with positive width. Uniform convergence on that annulus and compactness prove the assertion by contradiction. Integrate the circle submean inequality for $w_l$ over those radii. This yields the local estimate with $h^2 w_l s_{\Lambda_l}$ on the right.

The disks $D(c,r_0)$ have bounded overlap with multiplicities. If the count in some disk became unbounded, center the input at its center and the output at the corresponding image. A counted critical point in the disk forces nonconstancy of every local limit by the same oscillation argument in a slightly larger compact disk (the required radius can depend on $R_0,r_0$). Derivatives then have bounded zero count in the given disk by the argument principle on a larger circle avoiding limit zeros. On each such disk $1-\rho(a,c)^2\le C(1-\rho(a,z)^2)\le C'\log(1/\rho(a,z))$. Summing the local bounds and using [(41.1.38)](#equation-projective-evaluation-and-the-cost-of-graph-analytic-columns-tensor-powers-and-moving),[(41.1.40)](#equation-projective-evaluation-and-the-cost-of-graph-analytic-columns-tensor-powers-and-moving-3) proves [(41.1.41)](#equation-projective-evaluation-and-the-cost-of-graph-lower-bounds-including-tests-only-on).

**Consequences.** Write $D_*=\sup_a\sum_{B'(c)=0}(1-\rho(a,c)^2)$ with multiplicity and $M_B=1+\log(1/\inf L)$. For a family with the above oscillation test at all critical points,

<a id="equation-projective-evaluation-and-the-cost-of-graph-lower-bounds-including-tests-only-on-2"></a>

$$
1+D_*\asymp M_B .
\tag{41.1.42}
$$

 One direction follows from [(30.6.33)](cyclic-and-branched-covers.md#equation-optimal-averaging-into-the-model-commutant-the-critical-point-condition-for-uniform). For the reverse sum $1-\rho(a,c)^2$ on the same bounded-overlap disks with $u\ge1/2$ and apply [(41.1.35)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator). In particular any uniform lower bound $\mathcal S(c)\ge\tau>0$ on the critical points forces $K\ge c\tau D_*$. Without the list terms and with a lower bound throughout the disk one always has $K\ge c_\beta\tau M_B$, without the oscillation assumption, directly by [(41.1.38)](#equation-projective-evaluation-and-the-cost-of-graph-analytic-columns-tensor-powers-and-moving)–[(41.1.40)](#equation-projective-evaluation-and-the-cost-of-graph-analytic-columns-tensor-powers-and-moving-3) and $\mathcal S\le K$.

A fixed positive lower length and a fixed upper distance less than one for a replacement give a fixed positive $s_Q$. An image within a fixed radius less than one of a list gives a fixed positive $s_\Lambda$. Thus one may require only a lower bound on the total analytic weight attaining such conditions. No separation of labels is needed. Bounds apply also to tensor tests retaining at least one evaluation projection and any additional contractive factors. On diagonal graph pairs $B(x)=B(y)$ the columns may depend analytically on both $x,y$ and the projection can be taken on either side, by restricting to $x=y=z$. This tests only schemes requiring coverage there.

For a signed synthesis $\sum_i\langle(W^{\otimes n_i}\otimes I)A_i,D_i\rangle$ with both families analytic of total squared norm at most $K_A,K_D$, respectively, absolute value at least $\tau$ on every counted point implies $K_A K_D\ge c\tau^2 D_{\rm counted}^2$, where $D_{\rm counted}$ is the corresponding packing supremum. Apply Cauchy–Schwarz twice and [(41.1.41)](#equation-projective-evaluation-and-the-cost-of-graph-lower-bounds-including-tests-only-on) to both families, using idempotence. If the second family is merely bounded pointwise in the same squared norm, only $K_A K_D\ge c\tau^2 D_{\rm counted}$ follows by applying [(41.1.41)](#equation-projective-evaluation-and-the-cost-of-graph-lower-bounds-including-tests-only-on) to the first. In particular direct analytic contraction of the normalized row with a single column to a scalar of modulus at least one at these points costs at least $c\sqrt{D_{\rm counted}}$ in column norm. This last statement uses $E/\sqrt L$ only to measure sizes at the test points.

<a id="part-projective-evaluation-and-the-cost-of-a-gradient-obstruction-without-a-bound-on-overlap"></a>

#### (iv) A gradient obstruction without a bound on overlap

Call a nonnegative density $\sigma$ admissible at cost $K\ge1$ if $(1-|z|)\sigma\le K$ and $\int_{S_I}\sigma dA\le K|I|$ on all tents of depth the normalized arc length $|I|$, including the full disk. Let $(\theta_i)$ be any finite smooth nonnegative disk partition of unity with $\sum_i|\nabla\theta_i|$ admissible at cost $K$. On each support in the open disk require one of the following conditions, with common fixed positive thresholds $\lambda,\eta$.

1. For some unit column $v_i$, $|Ev_i|^2\ge\lambda L$.

2. For a replacement as in [Proposition 41.1.4(ii)](#part-projective-evaluation-and-the-cost-of-analytic-columns-tensor-powers-and-moving-replacements), $s_{Q_i}\ge\eta$.

3. For a list as in [Proposition 41.1.4(ii)](#part-projective-evaluation-and-the-cost-of-analytic-columns-tensor-powers-and-moving-replacements), $s_{\Lambda_i}\ge\eta$.

Then

<a id="equation-projective-evaluation-and-the-cost-of-graph-a-gradient-obstruction-without-a-bound"></a>

$$
K\ge c M_B
\tag{41.1.43}
$$

 if either no lists are used, or $B$ has the oscillation bound of [Proposition 41.1.4(iii)](#part-projective-evaluation-and-the-cost-of-lower-bounds-including-tests-only-on-critical-points) at every point of the disk. The constant may depend on the fixed thresholds, $\beta,D_0$ and in the latter case $R_0,e_0$. It is independent of the overlap. This extends the bounded-overlap obstruction for uniformly nonconstant maps in [Proposition 19.4.2(vii)](adaptive-disk-observations.md#part-variable-products-and-a-limit-of-a-necessary-packing-bound-for-local-replacements).

For the first type take $V_i=\log L-\log|Ev_i|^2$. It is smooth near the support, has $\Delta_h V_i=4u$, and both $|V_i|$ and $|\nabla_h V_i|$ are bounded there. To see the derivative bound use $|Ev_i|^2/L=v_i^* W v_i$ and

<a id="equation-projective-evaluation-and-the-cost-of-graph-a-gradient-obstruction-without-a-bound-2"></a>

$$
|\nabla W|^2=\Delta\log L,\qquad
        |\Delta W|\le 2\Delta\log L
\tag{41.1.44}
$$

 in Hilbert–Schmidt norm. Indeed in unitary coordinates at any point divide the row by its first component to write $(1,g)$ locally with $g=0$ at the point. There $\Delta\log L=4|g'|^2$. The off-diagonal entries of $W$ have derivatives from $g,g^*$ alone, giving the asserted gradient identity. The Laplacian is block diagonal with blocks $-4|g'|^2$ and $4(g')^*g'$.

For the second and third types take respectively $V_{Q_i}$ and $V_{\Lambda_i}$ from [Proposition 41.1.4(ii)](#part-projective-evaluation-and-the-cost-of-analytic-columns-tensor-powers-and-moving-replacements). Their Laplacians are bounded below on the supports by $c u^2,\ c h^2$, respectively. The functions and their hyperbolic gradients are bounded there. For the second use $L_Q\ge\eta^{1/\beta}$, the Schur row formula for $L_Q$, the centered Cauchy estimate and the formulas for $T$. For the third use $|\nabla_h|\phi_\lambda(B)|^2|\le 2(1-|\phi_\lambda(B)|^2)$ and sum.

For these choices we claim

<a id="equation-projective-evaluation-and-the-cost-of-graph-a-gradient-obstruction-without-a-bound-3"></a>

$$
\mathcal G_a\sum_i\theta_i\Delta_h V_i
                                      \le C(1+K).
\tag{41.1.45}
$$

 Change coordinates so $a=0$. The transformed gradient sum $\widetilde\sigma$ has $(1-|z|)\widetilde\sigma\le C K$, and $\int\widetilde\sigma dA\le CK$. Indeed the last integral in the original coordinates tests the original density against $(1-|a|^2)/|1-\bar a z|^2$, bounded by summation over doubled tents starting at depth $1-|a|$. On the radius-$r$ disk put $J=\log(r/|z|)$ and integrate by parts to get

$$
\int J\sum_i\theta_i\Delta V_i\,dA
 =\int J\Delta\left(\sum_i\theta_i V_i\right)dA
   +\int\nabla J\cdot\sum_i V_i\nabla\theta_i\,dA
   -\int J\sum_i\nabla\theta_i\cdot\nabla V_i\,dA .
$$

 Products on the supports extend smoothly by zero where necessary. The formula follows by integrating the divergence of $V_i\nabla\theta_i$, with zero boundary term at the circle and vanishing inner term on shrinking circles. The first integral on the right is bounded by the circle mean identity. The others cost $O(K)$ since $|\nabla J|=1/|z|$ and $J/(1-|z|)$ are bounded off the centered half disk and have integrable singularities within it. Pass to $r\uparrow1$ by nonnegativity on the left.

Without lists, [(41.1.45)](#equation-projective-evaluation-and-the-cost-of-graph-a-gradient-obstruction-without-a-bound-3) dominates $c\mathcal G_a u^2$, proving [(41.1.43)](#equation-projective-evaluation-and-the-cost-of-graph-a-gradient-obstruction-without-a-bound) by [(41.1.39)](#equation-projective-evaluation-and-the-cost-of-graph-analytic-columns-tensor-powers-and-moving-2). With lists it dominates $c\mathcal G_a\min(u^2,h^2)$. Where $h\ge1/2$, this minimum is at least $u^2/4$. At each $z$ with $h(z)\le1/2$, under the uniform oscillation assumption,

$$
\int_{D(z,1/2)}\min(u^2,h^2)\,dA_h\ge c'>0.
$$

 Otherwise a subsequential centered limit would be nonconstant, have derivative modulus at most $1/2$ at zero, and satisfy $h\in\{0,1\}$ throughout the half disk, impossible. Integrate this inequality against $\log(1/\rho(a,z))$ for $\rho(a,z)\ge3/4$. The logarithm there is comparable with its values across $D(z,1/2)$ by the distance triangle inequality. Interchanging the integrals gives a bound by $C\mathcal G_a\min(u^2,h^2)$, since fixed-radius disks have bounded hyperbolic area. The excluded centered disk costs an absolute constant for $u^2$. Thus [(41.1.39)](#equation-projective-evaluation-and-the-cost-of-graph-analytic-columns-tensor-powers-and-moving-2) again gives [(41.1.43)](#equation-projective-evaluation-and-the-cost-of-graph-a-gradient-obstruction-without-a-bound).

<a id="part-projective-evaluation-and-the-cost-of-improving-the-upper-bound-for-scalar-graph-division"></a>

#### (v) Improving the upper bound for scalar graph division

Fix $m\ge1,\ 0<\delta<1$, write $A=A(\mathbb D^2)$, and let $F\in A^{1\times m}$ satisfy $\delta\le |F|\le1$ in Euclidean norm on the **closed bidisk**. Take $B=B(x)$ as above and any disk algebra contraction $t=t(y)$. For $0<p\le1$ and $f\in A$ with $|f(x,y)|\le L(x)^p$ there exist $G\in A^m,\ H\in A(\mathbb D^3)$, with $H$ polynomial in the last variable, such that

<a id="equation-projective-evaluation-and-the-cost-of-graph-improving-the-upper-bound-for-scalar"></a>

$$
\boxed{\begin{aligned}
        f&=FG+H(x,y,t(y))-H(x,y,B(x)),\\
        \|G\|_\infty+\|H\|_\infty&\le C_{m,\delta}/p.
 \end{aligned}}
\tag{41.1.46}
$$

 Taking $p=1/M_B$ and rescaling gives cost $C_{m,\delta}M_B$ for **every** $f$ in the closed unit ball of $A$. By [(30.6.33)](cyclic-and-branched-covers.md#equation-optimal-averaging-into-the-model-commutant-the-critical-point-condition-for-uniform) this is at most $C'_{m,\delta}(1+D_*)$. As in [Proposition 30.7.5(viii)](cyclic-and-branched-covers.md#part-uniform-graph-differences-with-one-critical-consequences-and-limits) one can evaluate the identity in the scalar functional calculus on the finite-cover model to obtain commuting analytic matrix right inverses at the same cost. The angular decomposition there also applies with the same cost.

We give the changes to the proof of [Proposition 30.7.5](cyclic-and-branched-covers.md#proposition-uniform-graph-differences-with-one-critical-factor) and specify the inputs to its unchanged analytic steps. Put $q=p/3$ and use

$$
V=L^q,\quad U=(V,VW),\quad \mu=q^{-1}\Delta V.
$$

 The Euclidean and Hilbert–Schmidt derivatives satisfy

<a id="equation-projective-evaluation-and-the-cost-of-graph-improving-the-upper-bound-for-scalar-2"></a>

$$
\Delta V=qV\Delta\log L+|\nabla V|^2/V,\qquad
 |\nabla U|^2+|\Delta U|\le C\mu,\qquad
                  |\nabla\sqrt V|^2\le q\mu/4 .
\tag{41.1.47}
$$

 Use [(41.1.44)](#equation-projective-evaluation-and-the-cost-of-graph-a-gradient-obstruction-without-a-bound-2), $V\le1$ and $2|\nabla V||\nabla W|\le|\nabla V|^2/V+V|\nabla W|^2$ for the mixed term. Thus $(1-|x|)\mu(x)dA(x)$ is Carleson at cost $C/q$ by the bounded subharmonic estimate of [Proposition 30.6.1(ii)](cyclic-and-branched-covers.md#part-degree-free-division-for-the-inner-a-uniform-integral-over-many-levels). For Brownian motion started anywhere in the disk and stopped at circle exit the expected number of disjoint time intervals with increments of $U$ of norm at least $s$, $0<s\le1$, is at most $C/(q s^2)$. This includes intervals selected after seeing the path. Indeed the mean integral of $\mu$ along the path is at most $2/q$ by the generator $\Delta/2$ and $0\le V\le1$. At each successive first displacement $s/3$ begin the count again. The squared displacement before this stop has Laplacian at most $C\mu$ by [(41.1.47)](#equation-projective-evaluation-and-the-cost-of-graph-improving-the-upper-bound-for-scalar-2). Sum the stopped mean identities, truncating the number of stops first, and use that every interval as stated contains a completed stop after its left endpoint and through its right endpoint. This is the proof of [(30.7.44)](cyclic-and-branched-covers.md#equation-uniform-graph-differences-with-one-critical-factor-a-weighted-packing-estimate-2) with the new potential.

**Boxes and marks.** Use the boxes of [Proposition 30.7.5(iii)](cyclic-and-branched-covers.md#part-uniform-graph-differences-with-one-critical-a-weighted-packing-estimate) in angular turns and depth $v=1-|x|$, for dyadic bases of length $l\le1/16$,

$$
Q_I=I\times[l/2,l],\quad T_I=4I\times[l/8,2l],\quad
 T_I^+=6I\times[l/16,3l].
$$

 Use closed boxes in suprema. Let $x_I$ be the midpoint at depth $3l/4$, $R_I=\sup_{T_I} L$. Choose a small absolute $e>0$ as in [Proposition 41.1.4(vi)](#part-projective-evaluation-and-the-cost-of-injective-charts-and-completion-of), then $\kappa=e/100$. Say $I$ is good if

$$
\inf_{T_I} V\ge0.9 R_I^q,\qquad
                  \operatorname{osc}_{T_I} W\le\kappa .
$$

 For every bad interval

<a id="equation-projective-evaluation-and-the-cost-of-graph-improving-the-upper-bound-for-scalar-3"></a>

$$
\int_{T_I^+}\mu\,dA\ge c R_I^q.
\tag{41.1.48}
$$

To check [(41.1.48)](#equation-projective-evaluation-and-the-cost-of-graph-improving-the-upper-bound-for-scalar-3), suppose the ratio on the left to $R_I^q$ tends to zero on examples, allowing $q$ to vary. Set $v_0=V/R_I^q$. Rescale lengths by $l$. All the rectangles have fixed comparable dimensions with uniform smooth polar coordinate changes, and the smaller rectangle has a fixed margin in the larger. By [(41.1.47)](#equation-projective-evaluation-and-the-cost-of-graph-improving-the-upper-bound-for-scalar-2) and scaled Poincaré, $\sqrt{v_0}$ differs from its average over the larger rectangle by $o(1)$ in scaled $L^2$. The average is at most $1+o(1)$ by comparison on $T_I$, and at least $1-o(1)$ by the submean inequality at a maximizer on $T_I$ since $\sqrt{v_0}$ is subharmonic. The same submean inequality gives $\sup\sqrt{v_0}\le 1+o(1)$ on any intermediate rectangle still at a fixed margin from the outer boundary.

Also $\int_{T_I^+}v_0\Delta\log L\,dA=o(1)$. Throughout $T_I^+$, $l^2\Delta\log L$ is comparable with $u$ by [(41.1.35)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator). Therefore $u$ tends to zero in scaled $L^1$, using $v_0\to1$ in scaled $L^1$. It tends to zero uniformly on an intermediate rectangle by the local comparisons of [(41.1.37)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator-3), since every point there has a fixed-radius pseudodisk in the larger rectangle. This gives $\operatorname{osc}_{T_I} W=o(1)$ by [(41.1.44)](#equation-projective-evaluation-and-the-cost-of-graph-a-gradient-obstruction-without-a-bound-2). Finally $l^2\Delta\log v_0=q l^2\Delta\log L=o(1)$ uniformly on the intermediate rectangle. Apply Harnack with a vanishing error to the nonnegative function $\sup_{\rm intermediate}\log v_0-\log v_0$, whose value at the maximizer in $T_I$ is $o(1)$. Explicitly, on a disk of radius $c l$ in the intermediate region its harmonic extension from the boundary differs by $o(1)$ by comparison with a constant times the quadratic disk potential. The positive harmonic Harnack estimate on half disks thus propagates the small value across $T_I$ by a uniformly bounded chain. Hence $\inf_{T_I}v_0\to1$, contradicting badness.

Mark all starting intervals of length $1/16$. With $P$ the last marked proper ancestor of $I$, mark $I$ if $P$ or $I$ is bad, or if

$$
|W(x_I)-W(x_P)|>e\quad\text{or}\quad
                               R_I^q>2 R_P^q .
$$

 Assign $Q_I$ to its latest mark, including itself. We claim

<a id="equation-projective-evaluation-and-the-cost-of-graph-improving-the-upper-bound-for-scalar-4"></a>

$$
\sum_{\substack{I\subseteq J\\ I\ {\rm marked}}}
                       |I|R_I^p\le C |J|/q
\tag{41.1.49}
$$

 for all dyadic $J$. First marks inside $J$ are disjoint. Bad marks obey this estimate by [(41.1.48)](#equation-projective-evaluation-and-the-cost-of-graph-improving-the-upper-bound-for-scalar-3), bounded overlap of $T_I^+$, $R_I^p\le R_I^q$ and the Carleson estimate in an enlarged tent. For good children $I$ of a bad mark $P$, $0.9 R_I^q\le V(x_I)\le R_P^q$ since $x_I\in T_P$, so their combined cost is bounded by $C |P|R_P^p$.

For two remaining consecutive marks $P,I$ inside $J$, both good, and any $a\in Q_P,\ b\in Q_I$,

$$
|U(a)-U(b)|\ge c e R_I^q .
$$

 The test on sizes gives this in the first entry when $R_I^q>2 R_P^q$. Otherwise the two projections differ by at least $e-2\kappa$, so use $V(b)|W(b)-W(a)|\le |V(b)W(b)-V(a)W(a)|+|V(b)-V(a)|$. For $|J|\le1/16$ start Brownian motion at $x_J$ and take first hits of circles at the center depths for $P$ and $I$. The event of hits above their respective middle halves and exit above $I$ has probability at least $c|I|/|J|$, by the same Poisson estimate as [Proposition 30.7.5(iii)](cyclic-and-branched-covers.md#part-uniform-graph-differences-with-one-critical-a-weighted-packing-estimate). From a hit over the ancestor of length $s$ to a descendant circle of length at most $s/2$, the radial gap is at least $3s/8$ and all distances to the descendant subarc are $O(s)$, giving density at least $c/s$. The exit step costs a fixed factor. Use the strong Markov property, omitting the first transition when $P=J$. Successful events correspond to nested $I$'s by their exit condition, with disjoint time-segment interiors because each pair is consecutive in the marking order. For $2^{-k-1}<R_I^q\le2^{-k}$ the expected count is thus at most $C2^{2k}/q$ by [(41.1.47)](#equation-projective-evaluation-and-the-cost-of-graph-improving-the-upper-bound-for-scalar-2) and the displacement estimate. Multiply by $2^{-3k}\ge R_I^p$ and sum the geometric series. Larger testing intervals follow by summing the starting tents. This proves [(41.1.49)](#equation-projective-evaluation-and-the-cost-of-graph-improving-the-upper-bound-for-scalar-4).

<a id="part-projective-evaluation-and-the-cost-of-injective-charts-and-completion-of"></a>

#### (vi) Injective charts and completion of [(41.1.46)](#equation-projective-evaluation-and-the-cost-of-graph-improving-the-upper-bound-for-scalar)

Use the smoothing of [Proposition 30.7.5(iv)](cyclic-and-branched-covers.md#part-uniform-graph-differences-with-one-critical-a-partition-with-individually-controlled-labels) with a fixed sufficiently small constant in the smoothing radius $c v$. In addition to membership in $T_I$, each point in the smoothed support from $Q_I$ has its closed pseudodisk of some fixed absolute radius $r>0$ contained in $T_I$. This follows from the angular and radial margins in the box definitions, since the depth is comparable with $l$ and the radii are bounded below away from zero. Fix this radius before choosing $e$ in [Proposition 41.1.4(v)](#part-projective-evaluation-and-the-cost-of-improving-the-upper-bound-for-scalar-graph-division).

Here are the inputs and bounds for that smoothing. The cells before smoothing are the tent of a mark minus the disjoint tents of its next marks. Smoothing by a common nonnegative compactly supported normalized mollifier in angular turns and depth gives bounded overlap and derivative sum $O(1/v)$. For each individual label its derivative is admissible at absolute cost by the edge estimate of [Proposition 30.7.5(iv)](cyclic-and-branched-covers.md#part-uniform-graph-differences-with-one-critical-a-partition-with-individually-controlled-labels). The neighborhoods of the sides and tops have widths $O(v)$. Inside a testing tent of length $s$, bases of length at most $2s$ each cost at most a constant times their length, and the relevant disjoint bases lie in a fixed enlargement of the testing arc. Longer bases contribute only sides with boundedly many distinct endpoints in that enlargement by the dyadic grid. The parent tent contributes by the same bounds.

Use the two cutoffs of [Proposition 30.7.5(iv)](cyclic-and-branched-covers.md#part-uniform-graph-differences-with-one-critical-a-partition-with-individually-controlled-labels), removing depths at least $1/32$ and at most $\tau_0$, with transitions respectively in $[1/64,1/32]$ and $[\tau_0,2\tau_0]$ for $0<\tau_0<1/512$. Only finitely many labels remain. For a good label $P$ and every contributing $I$ we have

$$
\sup_{T_I}|W-W(x_P)|\le e+\kappa,\qquad
  \sup_{T_I}L^p\le 8R_P^p .
$$

 For a bad label only its own box contributes and $L^p\le R_P^p$. The weighted gradient sum is admissible at cost $C/q$ by [(41.1.49)](#equation-projective-evaluation-and-the-cost-of-graph-improving-the-upper-bound-for-scalar-4). Indeed in a testing tent of length $s$, labels of length at most $8s$ cost in total at most $C\sum_P |P|R_P^p$ on a fixed enlargement of the arc, by the individual estimate. Cover the enlargement by boundedly many comparable dyadic arcs, using the full circle if necessary. Only boundedly many longer labels occur there. All contributing boxes have length at most $3s$. Group them by their common-length ancestors of length in $[3s,6s]$, or at starting length if smaller. Only boundedly many groups occur. Within each, any label strictly above that ancestor must be the ancestor's latest mark. The two radial cutoff gradients have absolute admissible cost after summation by the original partition identity.

Refine bad labels by smooth local grids of mesh $c_{m,\delta}|P|$, and supply the central and outer missing radial weights by grids of fixed sufficiently small mesh and mesh $c\tau_0$ respectively, exactly as in [Proposition 30.7.5(iv)](cyclic-and-branched-covers.md#part-uniform-graph-differences-with-one-critical-a-partition-with-individually-controlled-labels). Each refined support has a bounded holomorphic inverse of $F$ on a neighborhood times the full other disk by freezing an $x$-value, taking a disk inverse in $y$ and dividing by its pairing. Choose $\tau_0$ small enough by uniform continuity of this particular $F$ and of $W$ up to the circle. All grid supports can have oscillation of $W$ below $1/10$, by [(41.1.44)](#equation-projective-evaluation-and-the-cost-of-graph-a-gradient-obstruction-without-a-bound-2) on the first two types and by this last choice on the outer strip. The extra gradient cost on bad labels is at most $C_{m,\delta}|P|R_P^p$ per label, and these supports meet the testing tent only at lengths $O(s)$. The outer strip derivative sum $O(1/\tau_0)$ is admissible at absolute cost. Hence the resulting smooth partition $(\theta_i)$ has overlap at most $N=N(m,\delta)$, and

<a id="equation-projective-evaluation-and-the-cost-of-graph-injective-charts-and-completion-of"></a>

$$
L^p\sum_i|\nabla\theta_i|
                        \text{ is admissible at cost }C_{m,\delta}/q.
\tag{41.1.50}
$$

 Each good label retains its individual absolute derivative estimate and compact support. Put $b=1/(8N)$ and use $\omega_i=\psi(\theta_i)/\sum_j\psi(\theta_j)$ for a smooth cutoff in $[0,1]$ zero through $2b$ and one from $4b$ onward. The denominator is at least one, [(41.1.50)](#equation-projective-evaluation-and-the-cost-of-graph-injective-charts-and-completion-of) persists and $\operatorname{supp}\omega_i\subset\{\theta_i>b\}$.

**Charts.** For a good label $P$, $a=x_P$, take

$$
\mathcal U=\{x:\ \sup_{z\in\overline{D(x,r)}}
                                   |W(z)-W(a)|<4e\}.
$$

 This open set contains the compact support of its $\theta_i$ by the margin above. Normalize the row $E$ in coordinates with first direction $E(a)/\sqrt{L(a)}$, dividing by the first entry to write $(1,g)$. This entry is nonzero throughout the open disk by [(41.1.35)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator). Then

$$
|W(z)-W(a)|^2=\frac{2|g(z)|^2}{1+|g(z)|^2}.
$$

 For $x\in\mathcal U$ this gives $|g|\le C e$ throughout $D(x,r)$. Cauchy's estimate after centering at $x$ gives $(1-|x|^2)|g'(x)|\le C e/r$, so $u(x)\le C(e/r)^2$ by [(41.1.35)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator) and $\Delta\log(1+|g|^2)\le4|g'|^2$. Choose $e>0$ sufficiently small in terms of the fixed $r$ to force $h>2/3$ there, and $1-(8e)^2/2>0.95$.

Each component of $\mathcal U$ is simply connected. For any Jordan curve inside it the projective bound holds strictly and uniformly on the closed $r$-disks centered along the curve. On the interior of the curve it holds by the maximum principle on $g$. For an interior point $x$ and a point $z$ of $\overline{D(x,r)}$ outside the Jordan region, a hyperbolic geodesic from $x$ to $z$ meets the curve at a point $x'$ with $\rho(x',z)\le r$. Thus the same strict uniform bound holds on the whole closed disk, and the Jordan interior lies in the component.

For any two chart points, even in different components,

$$
\frac{1-\rho(x,x')^2}{1-\rho(B(x),B(x'))^2}
    =1-|W(x)-W(x')|^2/2>0.95 .
$$

 If the images agree for distinct points, this forces $\rho(x,x')\le\sqrt{0.05}$, whereas removing the two zeros of $\phi_{B(x)}\circ B$ gives $h(x)\le\rho(x,x')$, impossible. Hence $B$ is injective and unbranched throughout the chart. This verifies [(30.7.49)](cyclic-and-branched-covers.md#equation-uniform-graph-differences-with-one-critical-factor-injectivity-and-transport-of-cutoffs). The conditions of its [(30.7.50)](cyclic-and-branched-covers.md#equation-uniform-graph-differences-with-one-critical-factor-injectivity-and-transport-of-cutoffs-2) are now satisfied. On $V_1=B(\mathcal U)$ with inverse $\lambda$, the cutoff $\Theta=\theta_i\circ\lambda$ extended by zero has compact support and uniformly admissible gradient. Indeed the derivative transforms by $1/h$ in the hyperbolic metric, and the Poisson test of the gradient at each $B(x_0)$ is bounded by the original test at $x_0$ by changing variables and using the last ratio. Tests centered on $V_1$ suffice by using the maximal dyadic subintervals in the testing arc whose upper Whitney boxes meet $V_1$, as in [(30.7.50)](cyclic-and-branched-covers.md#equation-uniform-graph-differences-with-one-critical-factor-injectivity-and-transport-of-cutoffs-2). The components of $V_1$ and $t^{-1}(V_1)$ are simply connected, the latter by the argument principle on Jordan interiors. This step is used for the disk corona theorem and is why the radius condition was included in $\mathcal U$.

**Analytic steps.** Apply [Proposition 30.7.5(vi)](cyclic-and-branched-covers.md#part-uniform-graph-differences-with-one-critical-a-local-graph-solution-retaining-the-image-variable) [(30.7.51)](cyclic-and-branched-covers.md#equation-uniform-graph-differences-with-one-critical-factor-a-local-graph-solution-retaining-the)–[(30.7.54)](cyclic-and-branched-covers.md#equation-uniform-graph-differences-with-one-critical-factor-a-local-graph-solution-retaining-the-4) on each good label with this $V_1,\lambda,\Theta,b$. It uses the disk inverse of $F(\lambda(t(y)),y)$ on $t^{-1}(V_1)$, Borel tube extensions [(30.7.42)](cyclic-and-branched-covers.md#equation-uniform-graph-differences-with-one-critical-factor-disk-estimates) and the two cutoffs of $\Theta$ with separated transitions. Their costs are uniform by the individual gradient bound just proved. This gives uniformly bounded holomorphic $G_i(x,y),D_i(x,y,v)$ on $\theta_i(x)>b$ times the other disks, satisfying

$$
FG_i=1+D_i(x,y,B(x)),\qquad D_i(x,y,t(y))=0.
$$

 The last-variable continuation through the circle there holds for each label since the transported cutoffs have compact support. This includes the separate construction there for constant unimodular $t$. On each frozen label use the inverse with $D_i=0$.

Multiply each pair by $f\omega_i$ and sum, denoting the resulting functions by $G_0,D_0$. Their $\bar\partial_x$ derivatives $u_0,d_0$ are dominated by $C_{m,\delta} L^p\sum|\nabla\omega_i|$ by the hypothesis on $f$. At each integration point $a$ choose a Borel disk inverse $V_a(y)$ of $F(a,y)$ with the uniform bound of [Proposition 30.7.5(ii)](cyclic-and-branched-covers.md#part-uniform-graph-differences-with-one-critical-disk-estimates). The data for the common Jones correction in $x$, suppressing $y$, are

$$
\begin{aligned}
 \widetilde u(a,x)&=V_a d_0(a,B(x))+
             (F(x)V_a)u_0(a)-V_a(F(x)u_0(a)),\\
 \widetilde d(a,x,v)&=(F(x)V_a)d_0(a,v).
 \end{aligned}
$$

 They match the derivatives at $x=a$, since $F(a)u_0(a)=d_0(a,B(a))$, and satisfy $F(x)\widetilde u(a,x)=\widetilde d(a,x,B(x))$ and $\widetilde d(a,x,t)=0$. Subtraction of their kernel integrals as in [(30.7.55)](cyclic-and-branched-covers.md#equation-uniform-graph-differences-with-one-critical-factor-global-correction-and-algebra-approximation) gives the identity of [(41.1.46)](#equation-projective-evaluation-and-the-cost-of-graph-improving-the-upper-bound-for-scalar) by the holomorphic parameter rule there. The bound is $C_{m,\delta}/q$ by [(41.1.50)](#equation-projective-evaluation-and-the-cost-of-graph-injective-charts-and-completion-of), the only varying cost. The continuation in the last variable remains bounded for each instance by finiteness of the labels, using the same kernel independent of that variable and a possibly instance-dependent multiple of the same density.

Finally use the dilation and polynomial approximation of [Proposition 30.7.5(vii)](cyclic-and-branched-covers.md#part-uniform-graph-differences-with-one-critical-global-correction-and-algebra-approximation). Comparing $r t(y)$ with $t(ry)$ and $r B(x)$ with $B(rx)$ as $r\uparrow1$ costs an error tending uniformly to zero by the instance-dependent last-variable derivative bound. Approximate the dilated last-variable function by a polynomial with algebra coefficients, and absorb the remaining error into $G$ at cost at most one using an individual algebra inverse of $F$. The latter exists by the closed gap and the maximal ideal space of the bidisk algebra. This order of choices proves [(41.1.46)](#equation-projective-evaluation-and-the-cost-of-graph-improving-the-upper-bound-for-scalar), with no uniform degree or dilation requirement.

Taking $p=1/M_B$ also gives a partition in [(41.1.43)](#equation-projective-evaluation-and-the-cost-of-graph-a-gradient-obstruction-without-a-bound) of cost at most $C M_B$ using only type 1 with $\lambda=1/2$. Indeed $L^p\ge e^{-1}$ and each good or refined support lies in the indicated directional chart. To see that this upper constant can be absolute fix $m=1,\delta=1/2,F=1$ just for the partition construction. Together with [(41.1.43)](#equation-projective-evaluation-and-the-cost-of-graph-a-gradient-obstruction-without-a-bound) this gives matching orders for the minimum gradient cost with only these evaluation charts, for every $B$.

<a id="part-projective-evaluation-and-the-cost-of-matching-analytic-weights-for-the-projective-test"></a>

#### (vii) Matching analytic weights for the projective test

The loss in [(41.1.38)](#equation-projective-evaluation-and-the-cost-of-graph-analytic-columns-tensor-powers-and-moving)–[(41.1.39)](#equation-projective-evaluation-and-the-cost-of-graph-analytic-columns-tensor-powers-and-moving-2) for lower bounds throughout the disk is sharp in the following sense. There are finitely many scalar analytic weights $a_i$, $|a_i|\le1$, and fixed unit columns $v_i\in\mathbb C^d$, such that

<a id="equation-projective-evaluation-and-the-cost-of-graph-matching-analytic-weights-for-the-projective"></a>

$$
\boxed{\quad
       \sup_z\sum_i |a_i(z)|^2\le C M_B,\qquad
       \inf_z\max_i |a_i(z)|^2\,\|W(z)v_i\|^2\ge c>0.
 \quad}
\tag{41.1.51}
$$

 Take $A_i=a_i v_i$ to compare with [(41.1.38)](#equation-projective-evaluation-and-the-cost-of-graph-analytic-columns-tensor-powers-and-moving). These columns even have a single large summand at each point. We prove the assertion without an interpolation theorem.

Use the dyadic marks of [Proposition 41.1.4(v)](#part-projective-evaluation-and-the-cost-of-improving-the-upper-bound-for-scalar-graph-division) at $p=1/M_B$, so the unweighted packing

$$
\sum_{P\subseteq J,\ P\ {\rm marked}}|P|
                       \le K_0 |J|,\qquad K_0=C M_B\ge1
$$

 holds by [(41.1.49)](#equation-projective-evaluation-and-the-cost-of-graph-improving-the-upper-bound-for-scalar-4). Keep the original boxes without smoothing, all the way to the boundary. To use a finite family, at a sufficiently small common terminal size $s_0$ put a mark on **every** interval of that size, increasing the packing constant by at most one, and give that mark all descendants. Choose $s_0$ so the oscillation of $W$ on each terminal tent is below $1/10$. Use this finite system henceforth and enlarge $K_0$ accordingly. For each mark $P$ take $v_P$ spanning $W(x_P)$. Every box $Q_I$ of its label satisfies $\|W(z)v_P\|\ge c$ there. For a good nonterminal label this follows from the oscillation tests, and for a terminal label from the choice of size. In a bad nonterminal box use [(41.1.35)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator) and $\sup_{z\in Q_P}\rho(z,x_P)\le r_*<1$, by the comparable depths and angular diameters.

For $\xi\in\mathbb T$ put, with distance in turns,

$$
b_I(\xi)=\left(1+\frac{\operatorname{dist}(\xi,I)}{|I|}\right)^{-2},
   \qquad T_s(\xi)=\sum_{P\ {\rm marked},\,|P|\le s} b_P(\xi),
$$

 and choose the positive boundary weight

$$
\psi_P(\xi)=\sup_{\text{boxes }I\text{ with label }P}
                            b_I(\xi)\exp(-T_{|I|}(\xi)/K_0).
$$

 In this supremum omit all boxes smaller than $s_0$, so a terminal label has just its own term. We use the whole terminal tent for the lower bound below.

For every $\xi$,

<a id="equation-projective-evaluation-and-the-cost-of-graph-matching-analytic-weights-for-the-projective-2"></a>

$$
\sum_P\psi_P(\xi)\le C K_0.
\tag{41.1.52}
$$

 Choose a maximizing box $I_P$ of each label. Group them by $j K_0\le T_{|I_P|}<(j+1)K_0$, $j\ge0$. In a nonempty group let $s$ be the largest chosen length. The terms with $|P|\le s$ have total $b_{I_P}$ at most $T_s<(j+1)K_0$ by nesting. For the other terms take the ancestors $J$ of $I_P$ of length $s$. They are distinct for distinct such $P$, because a label coming strictly from above $J$ must be the last mark at $J$. Thus their total $b_{I_P}$ is at most $\sum_{|J|=s} b_J\le C$, by summing inverse squares along the grid. Multiply by $e^{-j}$ and sum. This proves [(41.1.52)](#equation-projective-evaluation-and-the-cost-of-graph-matching-analytic-weights-for-the-projective-2).

For $z\in Q_I$,

<a id="equation-projective-evaluation-and-the-cost-of-graph-matching-analytic-weights-for-the-projective-3"></a>

$$
\int P_z\log b_I\,dm\ge-C,\qquad
      \int P_z T_{|I|}\,dm\le C K_0.
\tag{41.1.53}
$$

 The first follows by integrating the logarithm against the Poisson bound of scale $|I|$. For the second, $b_P\le C |P|P_{x_P}$. Convolution with $P_z$, for $|P|\le|I|$, bounds the contribution by

$$
C\,\frac{|P|}{|I|}\left(1+
               \frac{\operatorname{dist}(\arg z,\operatorname{mid} P)}
                    {|I|}\right)^{-2}
$$

 using angular turns for both arguments. This follows also by the Poisson convolution identity, whose resulting radial parameter is $|z|\,|x_P|$. Sum on doubled arcs about the direction of $z$, starting at $|I|$, by the mark packing. It gives total lengths at most $C K_0\,2^k|I|$ on arcs of length $2^k|I|$, since contributing bases have length at most $|I|$ and can be covered with their arcs by a bounded number of comparable dyadic intervals. For an entire terminal tent the first bound in [(41.1.53)](#equation-projective-evaluation-and-the-cost-of-graph-matching-analytic-weights-for-the-projective-3) still holds by Poisson decay off the base arc, and the second even holds pointwise on the boundary since $T_{s_0}$ is just a single grid sum.

Take the outer functions $a_P$ with $|a_P|^2=\psi_P$ on the circle, equivalently $\log|a_P(z)|^2=\int P_z\log\psi_P\,dm$. The boundary weights are positive continuous for this finite construction. Jensen and [(41.1.52)](#equation-projective-evaluation-and-the-cost-of-graph-matching-analytic-weights-for-the-projective-2) give the upper bound, and [(41.1.53)](#equation-projective-evaluation-and-the-cost-of-graph-matching-analytic-weights-for-the-projective-3) gives $|a_P|\ge c'>0$ on every box of label $P$, including the whole terminal tent. Add one constant weight with $v$ spanning $W(0)$ for the central region $|z|\le1-1/16$, using [(41.1.35)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator) again. This proves [(41.1.51)](#equation-projective-evaluation-and-the-cost-of-graph-matching-analytic-weights-for-the-projective). If desired one can take disk algebra weights by uniform approximation of each log modulus on the circle by real trigonometric polynomials and exponentiating their analytic completions, rescaling down by a common absolute constant.

<a id="part-projective-evaluation-and-the-cost-of-size-of-the-estimates-on"></a>

#### (viii) Size of the estimates on [(19.4.42)](adaptive-disk-observations.md#equation-variable-products-and-a-limit-of-local-an-everywhere-nonconstant-product-escaping-the)

Write $B(z)=z\prod_{i=1}^j\phi_{\beta_i}(z^{n_i})$ with $\beta_i=1-1/n_i$. For all positive integer choices,

<a id="equation-projective-evaluation-and-the-cost-of-graph-size-of-the-estimates-on"></a>

$$
\inf L_B\ge c(1+j)^{-2},\qquad
 L_B(0)\le(1+j/2)^{-1},\qquad
                    M_B\asymp\log(2+j).
\tag{41.1.54}
$$

 The second assertion follows as in [Proposition 19.4.2(viii)](adaptive-disk-observations.md#part-variable-products-and-a-limit-of-an-everywhere-nonconstant-product-escaping-the-partition-method) from $|B'|\ge1+j/2$ on the circle and the zero at zero. For the first it is useful to remove the common input derivative **before** estimating tails. At $a\in\mathbb D$, since the zero-free factor $O_B$ has boundary modulus $|B'|$, one has

$$
\log(1/L_B(a))=
 \int_{\mathbb T}\log\left[
 \frac{1-|a|^2}{1-|B(a)|^2}
 \left(1+\sum_{i=1}^j
       \frac{n_i(1-\beta_i^2)}{|1-\beta_i\zeta^{n_i}|^2}\right)\right]
                                                   P_a(\zeta)\,dm(\zeta).
$$

 The prefactor is at most one. With $n=n_i,\ \beta=\beta_i$, each summand including the prefactor is bounded by

$$
C\,\frac{|1-\beta a^n|^2}{|1-\beta\zeta^n|^2}.
$$

 For $|a|^n\le1/4$ use $n(1-\beta^2)\le2$. Otherwise factor out the displayed ratio and observe that the remaining coefficient is

$$
\frac{n(1-|a|^2)}{1-|a|^{2n}}\,
          \frac{1-|\phi_\beta(a^n)|^2}{1-|B(a)|^2}\le16
$$

 by the geometric sum and the product structure. Under $P_a\,dm$ the variable $\zeta^n$ has Poisson law at $v=a^n$, by its moments. Write it as $(v+\xi)/(1+\bar v\xi)$ with $\xi$ Haar. The unsquared ratio is then

$$
\frac{|1+\bar v\xi|}{|1-\overline{\phi_v(\beta)}\xi|}.
$$

 Thus each weighted summand $Y_i$ has tail at most $C t^{-1/2}$ for $t\ge1$, by the angular length of $\{|1-\bar b\xi|<r\}$, which is $O(r)$ uniformly for $|b|\le1$. This also holds for the initial summand from the factor $z$. No independence is needed. Integrating the individual tails up to $t$ gives

$$
\mathbb P\left(\sum_{i=0}^jY_i>t\right)
       \le\sum_{i=0}^j\mathbb E\min(1,Y_i/t)\le C(1+j)t^{-1/2}.
$$

 Integrating the minimum of one and this bound against $dt/t$ on $[1,\infty)$ bounds the mean positive logarithm by $2\log(1+j)+C'$. This proves [(41.1.54)](#equation-projective-evaluation-and-the-cost-of-graph-size-of-the-estimates-on).

In fact if $n_{i+1}\ge2 n_i$, which can be imposed during the choices in [Proposition 19.4.2(viii)](adaptive-disk-observations.md#part-variable-products-and-a-limit-of-an-everywhere-nonconstant-product-escaping-the-partition-method), then $L_B(0)\asymp (1+j)^{-2}$. For large $j$ take the last $\lfloor j/2\rfloor$ indices. There $n_i\ge j$, so for $1\le t\le j$ each event

$$
A_i=\{\xi=e^{2\pi i s}:\ \|n_i s\|_{\mathbb R/\mathbb Z}
                                                  \le 1/(4t)\}
$$

 implies $|B'(\xi)|\ge c t^2$ by the angular derivative formula. The events have common probability $p_0=1/(2t)$ under Haar measure. For $i<l$ the intersection has probability at most $p_0^2+C p_0 n_i/n_l$. On each of the $n_i$ arcs of $A_i$, complete periods of $A_l$ contribute their exact proportion, while either partial period contributes at most $p_0/n_l$. Thus the count has variance at most $C j p_0$ by the geometric ratios. Its mean is at least $c j p_0$, so $\mathbb P(|B'|<c t^2)\le C t/j$. Integrating the negative part of $\log(|B'|/(c j^2))$ with $t=j e^{-s/2}$, using $|B'|\ge1$ once $t<1$ and $c\le1$, gives $\int\log|B'|\ge2\log j-C$. This is the claimed refinement by $B(0)=0$.

For the choices in [Proposition 19.4.2](adaptive-disk-observations.md#proposition-variable-products-and-a-limit-of-local-replacement) satisfying [(19.4.43)](adaptive-disk-observations.md#equation-variable-products-and-a-limit-of-local-an-everywhere-nonconstant-product-escaping-the-2), every point has the fixed oscillation bound. Therefore $D_*\asymp\log(2+j)$ for large $j$ by [(41.1.42)](#equation-projective-evaluation-and-the-cost-of-graph-lower-bounds-including-tests-only-on-2). In particular [(41.1.41)](#equation-projective-evaluation-and-the-cost-of-graph-lower-bounds-including-tests-only-on) and [(41.1.51)](#equation-projective-evaluation-and-the-cost-of-graph-matching-analytic-weights-for-the-projective) give matching logarithmic orders for the least **squared column budget** for projective coverage even if coverage is requested only at the critical points. The same lower order holds if mixed with the replacement and window tests of [Proposition 41.1.4(ii)](#part-projective-evaluation-and-the-cost-of-analytic-columns-tensor-powers-and-moving-replacements). By [(41.1.43)](#equation-projective-evaluation-and-the-cost-of-graph-a-gradient-obstruction-without-a-bound),[(41.1.50)](#equation-projective-evaluation-and-the-cost-of-graph-injective-charts-and-completion-of) the least admissible gradient cost of the specified partitions allowing evaluation charts with $\lambda=1/2$ is also comparable with $\log(2+j)$. In contrast, [(41.1.46)](#equation-projective-evaluation-and-the-cost-of-graph-improving-the-upper-bound-for-scalar) is only an **upper** bound of this order for graph division, for every $t$, in particular $t=B$.

<a id="part-projective-evaluation-and-the-cost-of-removing-a-power-of-the-defect-for-analytic-columns"></a>

#### (ix) Removing a power of the defect for analytic columns

There is a distinction between the positive kernel estimate and the analytic test. In fact

<a id="equation-projective-evaluation-and-the-cost-of-graph-removing-a-power-of-the-defect"></a>

$$
\boxed{\quad
 \mathcal G_a\left(u\|(W\otimes I)A\|^2\right)
    \le C\int_{\mathbb T}\|A(\xi)\|^2 P_a(\xi)\,dm(\xi)
 \quad}
\tag{41.1.55}
$$

 with the hypotheses of [(41.1.38)](#equation-projective-evaluation-and-the-cost-of-graph-analytic-columns-tensor-powers-and-moving). All the tensor consequences hold by the same positive order. Yet replacing $u^2$ by $u$ in [(41.1.36)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator-2) is false. The extra argument for [(41.1.55)](#equation-projective-evaluation-and-the-cost-of-graph-removing-a-power-of-the-defect) uses analyticity before passing to boundary weights.

**Proof of [(41.1.55)](#equation-projective-evaluation-and-the-cost-of-graph-removing-a-power-of-the-defect).** Center at $a=0$, pulling back the row, projections and column by the input automorphism. As in [Proposition 41.1.4(i)](#part-projective-evaluation-and-the-cost-of-evaluation-lines-and-a-positive-operator-bound) only [(41.1.35)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator) and local holomorphic frames for the row are required, and the centered column has squared Hardy norm equal to the integral on the right. Suppress the auxiliary identity on the projections. For each angle $\xi$, along $z=r\xi$, the distance comparison on a single geodesic yields

$$
\|W(r\xi)W(s\xi)\|\le
    2\exp\left(-\tfrac12\int_r^s u(t\xi)\frac{dt}{1-t^2}\right)
                                                  \quad(0<r<s<1).
$$

 Thus on this ray

<a id="equation-projective-evaluation-and-the-cost-of-graph-removing-a-power-of-the-defect-2"></a>

$$
\int_0^1 u(r\xi)W(r\xi)\frac{dr}{1-r^2}\le C I_d
\tag{41.1.56}
$$

 by the same symmetric Gram bound as [Proposition 41.1.4(i)](#part-projective-evaluation-and-the-cost-of-evaluation-lines-and-a-positive-operator-bound), now integrating an exponential against its cumulative measure. This bound applies directly to the boundary vector $A_*(\xi)$ at that angle. We need to control the interior values $A_r(\xi)=A(r\xi)$.

It suffices to prove the estimate for analytic polynomials after centering, by Hardy approximation and Fatou. For each such column put $X=u W A$ and

$$
E_0=\int_{\mathbb T}\int_{1/2}^1
             u(r\xi)\|W(r\xi) A_r(\xi)\|^2\frac{dr}{1-r}\,dm(\xi).
$$

 This is finite for each instance by smoothness up to the circle and $u=0$ there. We claim

<a id="equation-projective-evaluation-and-the-cost-of-graph-removing-a-power-of-the-defect-3"></a>

$$
\int_{1/2}^1\left(\|X_r\|_2^2+(1-r)^2\|\partial_\theta X_r\|_2^2\right)
                         \frac{dr}{1-r}
                  \le C(E_0+\|A\|_{H^2}^2),\qquad \xi=e^{i\theta}.
\tag{41.1.57}
$$

 For the derivative estimate fix a center $z$. On $D(z,1/4)$ write $W=e^*e/|e|^2$ with $e$ the original analytic row divided by its scalar component in the unit direction at $z$. Then $1\le |e|\le C$ by [(41.1.35)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator), and $e A$ is analytic there with norm comparable with $\|W A\|$. Moreover $|\nabla_h u|\le4u$. Indeed in the expansion used in [(41.1.39)](#equation-projective-evaluation-and-the-cost-of-graph-analytic-columns-tensor-powers-and-moving-2) the gradient norm at the center equals $4|\alpha\beta|\le4(1-|\alpha|^2)$. The derivative of $e^*/|e|^2$ at the center is bounded in the hyperbolic metric by the Cauchy estimate on $e$. Using $X=u(e^*/|e|^2)(eA)$, and the local square mean estimate on both value and derivative of the analytic $e A$, gives

$$
|\nabla_h X(z)|^2\le C u(z)^2
                     \int_{D(z,1/4)}\|W A\|^2\,dA_h .
$$

 This argument uses only dimension-free Hilbert space Cauchy estimates. Integrate over $r\ge1/2$ against $dr\,dm/(1-r)$, comparable there to $(1-|z|)dA_h(z)$. The depth and $u$ are comparable within these disks by [(41.1.37)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator-3), so Fubini bounds the result by $C E_0$ plus the contribution of a compact interior annulus, at most $C\|A\|_{H^2}^2$. This proves [(41.1.57)](#equation-projective-evaluation-and-the-cost-of-graph-removing-a-power-of-the-defect-3) since $|X|\le\sqrt u\|W A\|$.

By the definition of $X$, $E_0$ is the integral of $\langle X_r,A_r\rangle$ with this same radial and angular measure. Replacing $A_r$ by $A_*$ makes the integral at most $C\sqrt{E_0}\|A\|_{H^2}$ in absolute value by Cauchy–Schwarz and [(41.1.56)](#equation-projective-evaluation-and-the-cost-of-graph-removing-a-power-of-the-defect-2). For the difference, if $A=\sum_n A_n z^n$, Parseval and Cauchy–Schwarz bound the absolute value by

$$
C(E_0+\|A\|_{H^2}^2)^{1/2}
  \left(\sum_{n\ge1}\|A_n\|^2
      \int_{1/2}^1\frac{(1-r^n)^2}{1+n^2(1-r)^2}\frac{dr}{1-r}\right)^{1/2}.
$$

 Here the first factor uses [(41.1.57)](#equation-projective-evaluation-and-the-cost-of-graph-removing-a-power-of-the-defect-3) for the Fourier coefficients of $X_r$ with weights $1+n^2(1-r)^2$. Each last integral is bounded by $\int_0^\infty \min(1,s)^2/(1+s^2)\,ds/s$ using $s=n(1-r)$. This proves $E_0\le C\|A\|_{H^2}^2$. The centered Green measure on $r\ge1/2$ is comparable to the radial measure used for $E_0$, and the center costs at most a constant times the Hardy norm squared by the integrable logarithm and bounded point evaluations. This proves [(41.1.55)](#equation-projective-evaluation-and-the-cost-of-graph-removing-a-power-of-the-defect).

**Counterexample to the positive kernel endpoint.** Work at $a=0,\ \xi=1$ in $Z=i(1+z)/(1-z)$. First take the half-plane self-map $Z\mapsto Z^p$ with $p=1-\epsilon,\ 0<\epsilon<1/100$, taking arguments in $(0,\pi)$, and express it as a disk map $b$ by the same Cayley coordinates. For

$$
Z=R e^{i(\pi-\theta)},\qquad
     4\le R\le e^{1/\epsilon},\quad \epsilon\le\theta\le1/4 ,
$$

 we have

$$
h_b=\frac{p\sin\theta}{\sin(\theta+\epsilon(\pi-\theta))},\quad
  1-h_b^2\ge c\,\epsilon/\theta,\quad
  \frac{1-\rho(0,z)^2}{1-\rho(b(0),b(z))^2}
              \ge c R^{-\epsilon}
                   \frac{\sin\theta}{\sin(\theta+\epsilon(\pi-\theta))}
              \ge c'>0 .
$$

 The first bound uses the half-plane metric and a lower bound on the derivative of sine in this range. The distance ratio follows from $1-\rho(U,V)^2=4\Im U\Im V/|U-\bar V|^2$ in the half plane and $b(0)$ corresponding to $i^p$. By [(41.1.35)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator) this ratio for any finite Blaschke map is exactly the scalar tested by a unit spanning vector of $W(0)$ against $W(z)$. The measure $\log(1/|z|)P_z(1)dA_h$ dominates $c\,dA(Z)/|Z+i|^2$. On the displayed region, integrating the product of the last two lower bounds against it gives at least

$$
c\int_4^{e^{1/\epsilon}}\frac{dR}{R}
                      \int_{\epsilon}^{1/4}\frac{\epsilon}{\theta}
                                                     \,d\theta
                   \ \ge\ c'\log(1/\epsilon)
$$

 for sufficiently small $\epsilon$.

For each fixed $\epsilon$ the region is compactly contained in the half plane. Approximate $b$ locally uniformly with all first derivatives there by nonconstant finite Blaschke products. For completeness, recursively set $b_0=b,\ a_k=b_k(0),\ b_{k+1}=\phi_{a_k}(b_k)/z$ while $|a_k|<1$. These are Schur functions by Schwarz's lemma. If a unimodular constant occurs, reconstruction already gives a finite Blaschke product. Otherwise at step $N$ substitute a unimodular constant and invert recursively by $b_k=\phi_{a_k}^{-1}(z b_{k+1})$. This gives finite Blaschke products with their first $N$ Taylor coefficients matching $b$, hence local uniform convergence by boundedness, and derivative convergence by Cauchy's formula. All integrands on the compact region converge uniformly, including the distance ratio, since the limiting map has image inside the disk. Thus finite Blaschke examples themselves force unbounded positive kernel constants with the single power $u$.

**Sharp positive-kernel rate.** In fact for $0<\tau\le1$,

<a id="equation-projective-evaluation-and-the-cost-of-graph-removing-a-power-of-the-defect-4"></a>

$$
\sup_{B,a,\xi}\left\|\mathcal G_a\left(
       u^{1+\tau}\frac{P_z(\xi)}{P_a(\xi)} W(z)\right)\right\|
                         \asymp \frac1\tau
\tag{41.1.58}
$$

 over the same finite Blaschke maps. In the preceding example replace the angular integrand by $(\epsilon/\theta)^{1+\tau}$. Its integral is $\epsilon[1-(4\epsilon)^\tau]/\tau$. Take $\epsilon$ small enough at each $\tau$ that $(4\epsilon)^\tau\le1/2$, then make the finite approximation, giving the lower bound.

For the upper bound in [(41.1.37)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator-3) use exponent $\alpha=1+\tau$ on $u$. The unstopped dyadic costs are now $\nu(I)^\alpha |I|^{2-2\alpha}$. The sum of the two untruncated child costs is at least $2^{\alpha-1}$ times the parent cost by convexity. The first stopped children still have untruncated costs at most four times their masses, and the truncated descendant estimate is unchanged. Thus summing costs gives $C\|\nu\|/(1-2^{-\tau})$. For the ancestor sum use

$$
(\sum_{k\ge0} b_k)^\alpha
               \le C\sum_{k\ge0}(3/2)^k b_k^\alpha
$$

 by Jensen with probability weights proportional to $(2/3)^k$, using $\alpha-1\le1$. The geometric sum over descendant lengths is unchanged. This proves the centered area bound $C u(0)/\tau$. The shell argument of [Proposition 41.1.4(i)](#part-projective-evaluation-and-the-cost-of-evaluation-lines-and-a-positive-operator-bound) now uses masses at most $C e_k/\tau$ with the same exponential correlation bound, proving [(41.1.58)](#equation-projective-evaluation-and-the-cost-of-graph-removing-a-power-of-the-defect-4).

**Scope.** An operator-valued analytic matrix with only a spectral norm bound need not have a uniformly bounded sum of squared column norms. The analytic obstruction here uses the latter budget or an equivalent contraction into a Hilbert direct sum. We have no implication from a graph identity to the pointwise positive coverage in [(41.1.41)](#equation-projective-evaluation-and-the-cost-of-graph-lower-bounds-including-tests-only-on). The logarithmic estimate leaves open whether cancellations in the actual graph correction give a uniform bound. A related test on the diagonal pairs is whether a holomorphic matrix with only operator-norm control can transport one disk inverse through all branch collisions while its scalar compression remains bounded on the entire bidisk. No such construction or implication for strictness at $S_z=1$ is proved here.

<a id="proposition-two-exponents-for-a-failure-sequence-and-a-fixed-tensor"></a>

### Proposition 41.1.5. Two exponents for a failure sequence and a fixed tensor replacement (conditional)

Assume failure. The limits here are subsequential, and involve **algebra** inverse costs. A fixed tensor replacement stays on the bidisk. A holomorphic shift family is measured in a larger algebra. We record separately what persists for the replacements.

<a id="part-two-exponents-for-a-failure-sequence-limits"></a>

#### (i) Limits

Take the stable failing sequence of [Proposition 40.1.7(i)](harmonic-metrics-and-kernel-projections.md#part-stability-under-analytic-row-perturbations-choosing-the-rows) at length $m\ge2$ and original gap $\delta$, as in [Proposition 41.1.1(v)](#part-holomorphic-shift-families-and-inverse-costs-consequences-for-selected-parents-and-a-test-for-the-converse). Thus the rows satisfy $\delta-o(1)\le |F|\le1$ on the whole closed bidisk. Denote infimum inverse costs by

$$
M_n=M(F^{\otimes n}),\quad M=M_1\to\infty,\quad
 K(r)=M(F-r t^t),\qquad t\in\overline{\mathbb D}^{\,m}.
$$

 In the last definition use the polydisk algebra in $2+m$ variables and restrict to $0\le r\le\delta/(4\sqrt m)$, after dropping an initial segment. The individual inverse costs are finite by the character description of the polydisk algebra (a character is determined by the coordinates and they have modulus at most one). Joint solutions restrict by $t\mapsto a t$, $0\le a\le1$, so $K$ is increasing in the weak sense and $K(0)=M$. Put $q=(1+\log M)(1+\log(1+\log M))^2$.

There is a single subsequence with all of the limits

$$
\alpha_n=\lim\frac{\log M_n}{\log M}\quad(n\ge1),\qquad
 \phi(a)=\lim\frac{\log K(M^{-a})}{\log M}\quad(a>0).
$$

 They satisfy

<a id="equation-two-exponents-for-a-failure-sequence-and-limits"></a>

$$
\begin{gathered}
 1=\alpha_1\le\alpha_n\le\alpha_{n+1}\le 2m-3,\qquad
 \alpha_{n+k}\le\alpha_n+\alpha_k,\\
 \sup_{n\ge1}(\alpha_n-(n-1)a)\ \le\ \phi(a)\
      \le\inf_{k:\ ka>\alpha_k}\alpha_k,\\
 \boxed{\quad \lim_{a\downarrow0}\phi(a)
                       =\lim_{n\to\infty}\alpha_n=:A_\infty .\quad}
 \end{gathered}
\tag{41.1.59}
$$

 In particular $\phi(a)=1$ for $a>1$. No continuity at $a=1$ is presumed.

Indeed submultiplicativity follows by tensoring and monotonicity by contraction. Use [(41.1.9)](#equation-holomorphic-shift-families-and-inverse-costs-of-consequences-for-selected-parents-and-a) for the uniform ceiling at every fixed $n$. The same construction [(41.1.1)](#equation-holomorphic-shift-families-and-inverse-costs-of-selection-estimate) gives $K(c/q)\le C M^{2m-3} q^{-(2m-4)}$ at a sufficiently small class constant $c>0$. The resulting holomorphic algebra-valued functions on a neighborhood of the parameter polydisk belong, after rescaling, to the joint algebra by Taylor approximation. First take a diagonal subsequence for $n$ and positive rational $a$. Monotonicity in $a$ gives convergence wherever the rational left and right limits agree. The remaining open jump intervals in the range are disjoint, hence at most countable. Take a further diagonal subsequence there.

For any joint inverse apply the homogeneous coefficient argument [(41.1.7)](#equation-holomorphic-shift-families-and-inverse-costs-of-all-tensor-powers-with-the-same)–[(41.1.8)](#equation-holomorphic-shift-families-and-inverse-costs-of-all-tensor-powers-with-the-same-2) on smaller radii and then take their limit. With the converse [(41.1.11)](#equation-holomorphic-shift-families-and-inverse-costs-of-consequences-for-selected-parents-and-a-3) this gives

<a id="equation-two-exponents-for-a-failure-sequence-and-limits-2"></a>

$$
\begin{aligned}
       r^{n-1} M_n&\le K(r),\\
       K(r)&\le\frac{M_k}{(1-\sqrt m\,r)
                                 (1-(\sqrt m\,r)^k M_k)}
           \quad\text{if }(\sqrt m\,r)^k M_k<1 .
 \end{aligned}
\tag{41.1.60}
$$

 The converse uses near-minimal algebra inverses with strict slack. Pass to logarithms with $r=M^{-a}$ for fixed indices. The set of $k$'s on the right in [(41.1.59)](#equation-two-exponents-for-a-failure-sequence-and-limits) contains every sufficiently large integer. The lower bound for each fixed $n$ as $a\downarrow0$ now gives the equality.

<a id="part-two-exponents-for-a-failure-sequence-uniform-estimates-after-a-fixed-change-of-row"></a>

#### (ii) Uniform estimates after a fixed change of row

Given $\tau>0$, on this sequence choose one fixed $n$ so large that $A_\infty<(1+\tau/2)\alpha_n$. In fact an index depending only on $m,\tau$ suffices for a finite range of powers as described below. Set $G=F^{\otimes n}$, $L=M_n$. For this first choice we have

<a id="equation-two-exponents-for-a-failure-sequence-and-uniform-estimates-after-a-fixed-change"></a>

$$
M(G^{\otimes j})\le L^{1+\tau}
                \quad\text{eventually for each fixed } j.
\tag{41.1.61}
$$

 The order here allows the start of the tail to depend on $j$. For any fixed $a>0$ we also have

<a id="equation-two-exponents-for-a-failure-sequence-and-uniform-estimates-after-a-fixed-change-2"></a>

$$
\boxed{\qquad
 M(G-L^{-a}u^t)\le L^{1+\tau},\qquad
         u\in\overline{\mathbb D}^{\,m^n}
 \qquad}
\tag{41.1.62}
$$

 eventually, in the joint algebra. To prove it take one fixed integer $j$ with $ja>1+\tau$, use the strict exponent slack in [(41.1.61)](#equation-two-exponents-for-a-failure-sequence-and-uniform-estimates-after-a-fixed-change) for this $j$, and apply the second inequality of [(41.1.60)](#equation-two-exponents-for-a-failure-sequence-and-limits-2) to $G$, with dimension $m^n$. Both denominator factors tend to one. The row $G$ has norm at most one, gap at least $\delta^n-o(1)$, and $L\to\infty$. Orthogonal identification of its symmetric subspace with $\mathbb C^{\binom{n+m-1}{m-1}}$ is possible throughout, by projecting inverse columns onto that subspace in the ordered convention and using the corresponding dual coordinates. The Euclidean cost is unchanged at the center.

For [(41.1.62)](#equation-two-exponents-for-a-failure-sequence-and-uniform-estimates-after-a-fixed-change-2) alone, including [(41.1.61)](#equation-two-exponents-for-a-failure-sequence-and-uniform-estimates-after-a-fixed-change) through any prescribed finite $j_0$, one may fix $j\ge\max(2,j_0)$ as above and an integer $h$ with $(1+\tau/2)^h>2m-3$. One of $n=1,j,\ldots,j^{h-1}$ satisfies $\alpha_{jn}<(1+\tau/2)\alpha_n$ by multiplication of the successive ratios. This gives the same proof with $n\le j^{h-1}$. Thus the length and gap loss for this conclusion can be bounded in advance. Substitution $u=L^a W^t$ in a single joint inverse works for **every** bidisk algebra perturbation $W$ of $G$ of Euclidean supremum norm at most $L^{-a}$, by uniform approximation. One can retain the budget $L^{1+\tau}$ for a chosen inverse by the slack just proved.

<a id="part-two-exponents-for-a-failure-sequence-an-obstruction-to-upgrading-the-conclusion-at-the-center"></a>

#### (iii) An obstruction to upgrading the conclusion at the center

For the original $F$, let $\nu$ be an exact norming law as in [Proposition 40.3.2(i)](harmonic-metrics-and-kernel-projections.md#part-two-perturbations-and-the-first-projection-estimates), $X=\overline{A(\mathbb D^2)}^{L^2(\nu)}$, $Jv=P_X\bar v$, $\lambda=M^{-1}$. The unit minimizing column $g$ satisfies $M_F^*1=\lambda g$, $Fg=\lambda$. For $D$ a two-slot inverse set $Y=\lambda D F^t$, using the matrix of its ordered coefficients. Then $FY=\lambda$, so $\langle Y,g\rangle=1$ and

$$
\|Y-g\|_2^2\le\lambda^2\|D\|_\infty^2-1,\qquad
       \|JY\|_2\le\lambda^2\|D\|_\infty .
$$

 The second inequality follows row by row by taking adjoints of the multiplier products at $1$, and summing using the Hilbert–Schmidt norm of $D$. Consequently

<a id="equation-two-exponents-for-a-failure-sequence-and-an-obstruction-to-upgrading-the-conclusion"></a>

$$
\|Jg\|_2\le\sqrt{(M_2/M)^2-1}+M_2/M^2 .
\tag{41.1.63}
$$

 This also holds with $F$ replaced by $G$ and its own exact law. Even a ratio $M_2/M$ bounded away from one by a constant is compatible with equal logarithmic exponents. For instance the numerical arrays $M_n=M\,2^{n-1}$ for $M\ge2$ obey monotonicity, submultiplicativity and [(41.1.9)](#equation-holomorphic-shift-families-and-inverse-costs-of-consequences-for-selected-parents-and-a) for large $M$, with $\alpha_n=1$. This checks a limitation of the estimates only and makes no realizability assertion. The argument has not obtained an almost isometric holomorphic extension at the center, and does not yield a uniform inverse. One possibility is to select the radius itself by descent and estimate the first projection on norming laws of that enlarged row.

<a id="proposition-descent-in-the-parameter-radius-and-the-first-adjoint"></a>

### Proposition 41.1.6. Descent in the parameter radius and the first adjoint (conditional)

Assume failure. The row in the conclusion has the original length and uses $m$ additional coordinates. Its first projection tends to zero even for length greater than two. This is a result for that enlarged algebra. The estimates use a common holomorphic choice at every given size of perturbation. No continuity of a choice as the size varies is required.

<a id="part-descent-in-the-parameter-radius-and-choice-of-the-row"></a>

#### (i) Choice of the row

Let $F$ be the selected bidisk parents in [Proposition 41.1.5(i)](#part-two-exponents-for-a-failure-sequence-limits), with the notation $K(r), M, q$ there. Put $R=c/q$ with the small fixed constant in that section and $H=2m-3$. For all sufficiently large $M$,

$$
M\le K(r)\le C M^H q^{-(H-1)}
                      \qquad(0\le r\le R).
$$

 The reciprocal inverse cost is Lipschitz in the row norm by a geometric series as in [Proposition 40.1.7(i)](harmonic-metrics-and-kernel-projections.md#part-stability-under-analytic-row-perturbations-choosing-the-rows), so $K$ is continuous on this interval. Set $D=\log(K(R)/M)\ge0$,

$$
Q=4(1+D)/R,\qquad
       r\in\arg\max_{0\le y\le R}\{\log K(y)-Q y\}.
$$

 Comparison with zero gives $0\le r\le R/4$, and

<a id="equation-descent-in-the-parameter-radius-and-the-choice-of-the-row"></a>

$$
K(r+u)\le e^{Qu}K(r)\qquad(0\le u\le R-r).
\tag{41.1.64}
$$

 In particular $Q=O_{m,\delta}(q\log M)$, and $Q=O_\delta(q)$ for pairs.

Let $B=F-r t^t$ on the joint polydisk, $\lambda=1/K(r)\le1/M$, $b=\lambda Q=o(1)$. It has gap $\delta-o(1)$ and upper bound $1+o(1)$. If desired divide by $1+\sqrt m\,r$ to have upper bound one. This divides $\lambda$ by the same factor and leaves the normalized column and the normalized adjoint unchanged. The unscaled convention is used below.

For any $0<u\le1/Q$ we have a joint algebra column $Y(\xi)$, including another independent polydisk $|\xi|_\infty\le1$ of length $m$, with

<a id="equation-descent-in-the-parameter-radius-and-the-choice-of-the-row-2"></a>

$$
(B-u\xi^t)Y(\xi)=\lambda,\qquad
              \|Y\|_\infty\le e^{2Qu}.
\tag{41.1.65}
$$

 In an inverse at radius $r+u$ with slack factor $e^{Qu}$, substitute $(rt+u\xi)/(r+u)$ and multiply by $\lambda$. Write $Y_0=Y(0)$, and $Y_i=\partial_{\xi_i}Y(0)$, $1\le i\le m$. Then

<a id="equation-descent-in-the-parameter-radius-and-the-choice-of-the-row-3"></a>

$$
BY_0=\lambda,\qquad BY_i=u(Y_0)_i .
\tag{41.1.66}
$$

 Thus every $Y_i$ is associated with the **same** central value. Applying the coefficient argument of [Proposition 41.1.1(iv)](#part-holomorphic-shift-families-and-inverse-costs-all-tensor-powers-with-the-same-prefactor) at $u=1/Q$ gives symmetric tensor inverses at all orders with

<a id="equation-descent-in-the-parameter-radius-and-the-choice-of-the-row-4"></a>

$$
M(B^{\otimes n})\le e^2 K(r)Q^{n-1}\qquad(n\ge1).
\tag{41.1.67}
$$

 All costs in [(41.1.67)](#equation-descent-in-the-parameter-radius-and-the-choice-of-the-row-4) are in the $2+m$ coordinate algebra. Substitution at $\xi=0$ or taking a coefficient there does not require a further enlargement.

<a id="part-descent-in-the-parameter-radius-and-two-tests-of-the-taylor-coefficients"></a>

#### (ii) Two tests of the Taylor coefficients

Work on $X=\overline{A(\mathbb D^{2+m})}^{L^2(\nu)}$ for any probability on the closed joint polydisk. Use $M_f$ for multiplication by an analytic array, with adjoint given by compressed conjugate transpose. Write $T=M_B^*/\lambda$. For unit $x\in X$ put $d=\|Tx\|^2-1\ge0$, by testing against inverses arbitrarily close to the optimal cost. Denote $S(V)=V^t$ for a column $V$.

For the central column in [(41.1.65)](#equation-descent-in-the-parameter-radius-and-the-choice-of-the-row-2),

<a id="equation-descent-in-the-parameter-radius-and-the-two-tests-of-the-taylor-coefficients"></a>

$$
\begin{aligned}
  \|M_{S(Y_0)}^*x\|^2
         &\le (\lambda/u)^2\big(e^{4Qu}(1+d)-1\big),\\
  \|M_{Y_0}x-Tx\|^2
         &\le e^{4Qu}-1+d .
 \end{aligned}
\tag{41.1.68}
$$

 For the first line, integrate the squared norm of $M_{Y(\xi)}^*Tx$ on the parameter torus. Parseval bounds the sum of the squares of its constant and first coefficients by $e^{4Qu}(1+d)$. The constant equals $x$, and [(41.1.66)](#equation-descent-in-the-parameter-radius-and-the-choice-of-the-row-3) gives $M_{Y_i}^*Tx=(u/\lambda) M_{(Y_0)_i}^*x$. For the second use $\langle M_{Y_0}x,Tx\rangle=1$. The same two statements hold for any unital completely contractive Hilbert representation of the joint algebra since the argument uses just multiplication and column bounds. We have used no general dilation theorem in more than two coordinates.

Now take any $G\in (X\cap L^\infty)^m$ with $|G|\le1$ a.e. and $BG=c_0\lambda$, $0<c_0\le1$. These entries act by multiplication on $X$ by density of the algebra. Then

<a id="equation-descent-in-the-parameter-radius-and-the-two-tests-of-the-taylor-coefficients-2"></a>

$$
\boxed{\quad
   \|M_{S(G)}^*x\|\le
      \frac{\lambda}{u}\sqrt{e^{4Qu}(1+d)-1}
       +\sqrt{e^{4Qu}-1+d}+\sqrt{d+2(1-c_0)} .
          \quad}
\tag{41.1.69}
$$

 Indeed $\|M_Gx-Tx\|^2\le d+2(1-c_0)$ and $\|M_{S(G-Y_0)}^*x\|\le\|(G-Y_0)x\|_2$ by ambient multiplication. This latter comparison is used for the probability representation. In particular, at $u=\lambda$, the squared bound is at most $C(b+d+1-c_0)$. All constants in this last estimate can be absolute for $b\le1$.

On every exact norming law for $B$ the normalized minimizing column $g$ satisfies $T1=g,\ |g|=1,\ Bg=\lambda$. For clarity these facts in the larger algebra follow by the separation proof of [Proposition 4.4.2(i)](extremal-probabilities.md#part-an-exact-norming-law-and-two-exact-attainment-in-one-weighted-analytic-space). Separate the convex upper family of continuous majorants of $|V|^2$ for $BV=\lambda$ from the open set with maximum less than one on the joint torus. The separating functional is positive by upward closure and can be normalized to a probability. In the resulting $X$ correct approximants by a fixed algebra inverse. Hence the least second norm remains one. Near-optimal algebra columns converge by orthogonal minimization to $g$ with $|g|=1$ almost everywhere. The map $\lambda M_B^*(M_BM_B^*)^{-1}$ is a contraction by the algebra bound and sends $1$ to $g$. Equality of the norm at $1$ gives $M_BM_B^*1=\lambda^2 1$, hence $T1=g$. This reasoning applies on any law with the same infimum. Thus, with $Jv=P_X\bar v$,

<a id="equation-descent-in-the-parameter-radius-and-the-two-tests-of-the-taylor-coefficients-3"></a>

$$
\boxed{\quad \|Jg\|_2^2\le C b .\quad}
\tag{41.1.70}
$$

 By commuting adjoints and the contraction of the row $S(g)$, the summed squares for all ordered words at any length $n\ge1$ obey the same bound, uniformly in $n$.

<a id="part-descent-in-the-parameter-radius-and-what-a-bidisk-restriction-would-require"></a>

#### (iii) What a bidisk restriction would require

For the original row $F$ take its own exact norming law and write $g_F,J_F,\lambda_F=1/M$ in its probability representation. A direct calculation at the center with a joint inverse at radius $v>0$ yields

<a id="equation-descent-in-the-parameter-radius-and-the-what-a-bidisk-restriction-would-require"></a>

$$
\boxed{\quad
       \|J_F g_F\|_2\le(1+\lambda_F/v)
                       \sqrt{(K(v)/M)^2-1}.
                 \quad}
\tag{41.1.71}
$$

 Indeed multiply the inverse by $\lambda_F$, use [(41.1.66)](#equation-descent-in-the-parameter-radius-and-the-choice-of-the-row-3) with $B=F,u=v$, and apply [(41.1.68)](#equation-descent-in-the-parameter-radius-and-the-two-tests-of-the-taylor-coefficients) at $x=1,d=0$ with $e^{2Qu}$ replaced by the actual normalized norm. Now $Tx=g_F$, so the second term of [(41.1.68)](#equation-descent-in-the-parameter-radius-and-the-two-tests-of-the-taylor-coefficients) measures the distance to the exact column. Let the slack tend to zero. In particular a positive lower bound on the first projection requires a definite relative increase already at radius $v=\lambda_F$. It does not require a power increase there.

Restricting an inverse to $t=0$ only shows its central cost is at most $K(r)$. The enlarged norming law can be correlated in the shift coordinates and the base, and the identity at its constant vector reads

$$
M_F^*1=\lambda g+r P_X\bar t.
$$

 There is no estimate here making the last term $o(\lambda)$ or identifying that law with a bidisk norming law for $F$. Thus [(41.1.70)](#equation-descent-in-the-parameter-radius-and-the-two-tests-of-the-taylor-coefficients-3) does not improve the original three-entry bound in [Proposition 40.4.3](harmonic-metrics-and-kernel-projections.md#proposition-exterior-defect-and-the-three-entry-first-projection) by restriction. One possibility is to choose an interval with small **relative** growth of $K$, use holomorphicity to estimate all nonconstant parameter coefficients on the projected law, and quantify the remaining cost of removing $rP_X\bar t$.

<a id="section-ordered-derivatives-and-the-critical-trace-radius"></a>

## 41.2. Ordered derivatives and the critical trace radius

The first derivative and the centered lift lead to a critical radius for a trace test. Keeping the tensor slots in order gives a triangular system. Unequal weights can improve estimates on all quadratic-norm analytic inputs, including unbounded ones, for an initial part of that system.

<a id="proposition-one-derivative-on-the-base-bidisk"></a>

### Proposition 41.2.1. One derivative on the base bidisk (conditional)

We keep the constant and linear equations for a joint shift inverse from [Proposition 41.1.6](#proposition-descent-in-the-parameter-radius-and-the-first-adjoint), with a uniform square budget on the base. This gives a spectral test, including a comparison with the first projection at an original norming law, and an exact expression for the extra term in the new norming equation.

<a id="part-one-derivative-on-the-base-bidisk-cost-and-duality"></a>

#### (i) Cost and duality

Let $F\in A^{1\times m}$, $A=A(\mathbb D^2)$, with $0<\delta\le |F|\le1$ throughout the closed bidisk. Use Euclidean norms on all tensors, so the norm on matrices is Hilbert–Schmidt. Write $M,M_2,K(s)$ as in [Proposition 41.1.5](#proposition-two-exponents-for-a-failure-sequence-and-a-fixed-tensor) for this row (only use $K(s)$ for $\sqrt m\,s<\delta$). For $s>0$ define

$$
L(s)=\inf\left\{\|(|Y|^2+|V|^2)^{1/2}\|_\infty:
          FY=1,\ FV=sY^t,\ Y\in A^m,\ V\in A^{m\times m}\right\}.
$$

 The free index of $V$ is its column index. Then

<a id="equation-one-derivative-on-the-base-bidisk-cost-and-duality"></a>

$$
\max(M,s M_2)\le L(s)\le
  \min\{M\sqrt{1+s^2M^2},\,\sqrt{1+s^2}M_2,\, K(s)\}.
\tag{41.2.1}
$$

 Omit the last upper bound when $K$ is not in use. For the lower bound $V/s$ is a two-slot inverse. For the upper bounds use $V=s YY^t$, or $V=sD,\ Y=D^t F^t$ with $D$ a two-slot inverse, or take the constant and linear coefficients of a joint inverse by Parseval. The infima allow arbitrarily small slack.

For each torus probability $\mu$ put $X=\overline A^{L^2(\mu)}$, $Jv=P_X\bar v$, $T=M_F^*:X\to X^m,\ A_0=T^*T$. Use the same symbol $A_0$ entrywise on columns. Thus $M^{-2} I\le A_0\le I$ by testing near-optimal algebra inverses. There is the exact identity

<a id="equation-one-derivative-on-the-base-bidisk-cost-and-duality-2"></a>

$$
\boxed{\qquad L(s)^{-2}=
       \min_{\mu}\left\langle
            A_0(A_0+s^2 I)^{-1}T1,T1
                        \right\rangle .\qquad}
\tag{41.2.2}
$$

 Use first-argument linear pairings. For a fixed law the least norm of the pair in the two equations is unchanged upon passing to $X$. In fact, correct an approximating $Y$ using a fixed algebra inverse of $F$, then correct $V$ columnwise by the same inverse times the remaining errors. The least squared norm of $V$ for fixed $Y$ is $s^2\langle A_0^{-1}Y,Y\rangle$, by the least solutions $sT A_0^{-1}Y_i$. Thus the reciprocal squared cost for this law is

<a id="equation-one-derivative-on-the-base-bidisk-cost-and-duality-3"></a>

$$
\inf_{x\in X:\ \langle x,1\rangle=1}
    \left\langle A_0(A_0+s^2 I)^{-1}Tx,Tx\right\rangle .
\tag{41.2.3}
$$

 Indeed, this is the constrained minimum for the positive invertible operator $M_F(I+s^2 A_0^{-1})^{-1}T$, whose inverse quadratic form at $1$ is the squared solution cost. In particular the expression in [(41.2.2)](#equation-one-derivative-on-the-base-bidisk-cost-and-duality-2) is always at least $L(s)^{-2}$.

Separate the continuous upper majorants of $|Y|^2+|V|^2$ for feasible algebra pairs from the open set of functions with maximum strictly below $L(s)^2$ on the torus. As in [Proposition 4.4.2(i)](extremal-probabilities.md#part-an-exact-norming-law-and-two-exact-attainment-in-one-weighted-analytic-space), convexity and upward closure give a positive separating probability $\mu$, which attains the full paired cost. Set $\lambda=1/L(s)$. The unique minimizing pair normalized by $\lambda$, denoted $g,V_0$, satisfies

<a id="equation-one-derivative-on-the-base-bidisk-cost-and-duality-4"></a>

$$
Fg=\lambda,\quad FV_0=s g^t,\quad |g|^2+|V_0|^2=1
                                   \quad\mu\text{-a.e.}
\tag{41.2.4}
$$

 The last identity follows from convergence in second norm of normalized uniform near-minimizers by orthogonal minimization. To verify that $x=1$ suffices here, the quadratic form in [(41.2.3)](#equation-one-derivative-on-the-base-bidisk-cost-and-duality-3) is at least $\lambda^2 I$ as an operator bound: multiply any near-minimizing uniform pair by a scalar analytic input to solve with that right hand side, and apply the same least-norm formula. Thus the inverse form is at most $\lambda^{-2} I$, with equality on $1$, proving [(41.2.2)](#equation-one-derivative-on-the-base-bidisk-cost-and-duality-2). The same proof works for any law attaining the paired cost.

<a id="part-one-derivative-on-the-base-bidisk-the-additional-term"></a>

#### (ii) The additional term

Use any law attaining the paired cost. Let $d=\|V_0\|_2^2$ and $x=s A_0^{-1}g$, a column with $m$ entries. Then, with $z=\lambda x$,

<a id="equation-one-derivative-on-the-base-bidisk-the-additional-term"></a>

$$
\begin{aligned}
   T1&=\lambda g+s z,\quad
     T x_i=(V_0)_{\cdot i},\qquad
     z_i=P_X\big(g^*(V_0)_{\cdot i}\big),\\
   \|z\|^2&\le\min\{(M/L(s))^2 d,\ d(1-d)\},
                   \qquad \langle z,g\rangle=(\lambda/s)d .
  \end{aligned}
\tag{41.2.5}
$$

 Indeed $\lambda T1=(I+s^2 A_0^{-1})\lambda^2 g$ follows from the least solution formula and equality at $1$ in [(41.2.3)](#equation-one-derivative-on-the-base-bidisk-cost-and-duality-3), or equivalently $g=\lambda^{-1} (I+s^2 A_0^{-1})^{-1}T1$. The $T x_i$ identity follows by minimum norm for the second equation, and $M_g^*T=\lambda I$ gives the projection. For the estimates use $T^*T\ge M^{-2}I$ and $\int |g|^2 |V_0|^2\le d(1-d)$ by [(41.2.4)](#equation-one-derivative-on-the-base-bidisk-cost-and-duality-4). Finally $d=s^2\langle A_0^{-1}g,g\rangle$.

The last identity implies, on putting $\ell=\|T1\|$,

<a id="equation-one-derivative-on-the-base-bidisk-the-additional-term-2"></a>

$$
\begin{aligned}
  \ell^2&=\lambda^2(1+d)+s^2\|z\|^2,\qquad \ell\ge1/M,\\
  \|Jg\|^2&\le \ell^2/s^2
    \le (1+d)(\lambda/s)^2+
           \min\{(M/L(s))^2d,\ d(1-d)\}.
 \end{aligned}
\tag{41.2.6}
$$

 For the middle bound use $sJg=P_X(V_0^*T1)$ and [(41.2.4)](#equation-one-derivative-on-the-base-bidisk-cost-and-duality-4). More generally for $u\in X$

<a id="equation-one-derivative-on-the-base-bidisk-the-additional-term-3"></a>

$$
s J(ug)=P_X\!\left(V_0^*
             \big[\lambda g+s(V_0^t\bar g)\big]\bar u\right).
\tag{41.2.7}
$$

 First take algebra $u$ and commute adjoints in $s g^t=FV_0$, then drop the intermediate projections against analytic multipliers and use [(41.2.5)](#equation-one-derivative-on-the-base-bidisk-the-additional-term). The formula passes by continuity, since all factors in the bracket on the right are bounded. Also, at every point of differentiability of $\log L(s)$ with respect to $\log s$,

<a id="equation-one-derivative-on-the-base-bidisk-the-additional-term-4"></a>

$$
\frac{d\log L(s)}{d\log s}=d .
\tag{41.2.8}
$$

 Indeed for this fixed law the minimal cost as a function of $s^2$, squared, is the infimum of affine functions $\|Y\|^2+s^2\langle A_0^{-1}Y,Y\rangle$ over $FY=1$, and its derivative there is the slope at the minimizer. This follows by testing each minimizer at the other parameter and using continuity of the minimizer from the invertible operator formula. The law touches the global cost from below. Thus at differentiability the derivatives agree, giving [(41.2.8)](#equation-one-derivative-on-the-base-bidisk-the-additional-term-4). The global log cost is nondecreasing and 1-Lipschitz in $\log s$ by rescaling $V$, hence absolutely continuous on bounded intervals.

In particular for every $u\in X$, including unbounded inputs, [(41.2.7)](#equation-one-derivative-on-the-base-bidisk-the-additional-term-3) yields

<a id="equation-one-derivative-on-the-base-bidisk-the-additional-term-5"></a>

$$
\|J(ug)\|_2
                \le\left(\frac{\lambda}{2s}
                             +\frac{2}{3\sqrt3}\right)\|u\|_2 .
\tag{41.2.9}
$$

 Maximize $|V_0|\,|g|$ and $|V_0|^2 |g|$ under [(41.2.4)](#equation-one-derivative-on-the-base-bidisk-cost-and-duality-4). This holds without selecting any special parents. The $d(1-d)$ in [(41.2.6)](#equation-one-derivative-on-the-base-bidisk-the-additional-term-2) is still useful when $d$ is small, as is the ratio $M/L(s)$ when the second equation is expensive.

<a id="part-one-derivative-on-the-base-bidisk-consequences-for-testing-the-original-law"></a>

#### (iii) Consequences for testing the original law

Write $g_F,J_F,T_F,A_F$ for the normalized minimizing column and the corresponding $J,T,A_0$ on an **original** exact law for $F$. Thus $T_F1=g_F/M$, $|g_F|=1$. Let $p=\|J_F g_F\|^2$. For $s>0$,

<a id="equation-one-derivative-on-the-base-bidisk-consequences-for-testing-the-original-law"></a>

$$
\boxed{\quad
     \frac{M^2}{L(s)^2}
       \le 1-s^2\langle(A_F+s^2 I)^{-1}g_F,g_F\rangle
       \le 1-\frac{s^2 p}{M^{-2}+s^2}.
       \quad}
\tag{41.2.10}
$$

 Use that law in [(41.2.2)](#equation-one-derivative-on-the-base-bidisk-cost-and-duality-2). To see the last inequality, take any unit column $v\in X^m$ of the original law. We have $\|J_F v\|\le1$ and $\|T_F J_F v\|\le1/M$ with entrywise use of $T_F$, by $T_F J_F v_i=P_X(\bar v_i g_F)/M$, first for algebra inputs and then by continuity. Also the supremum of $|\langle g_F,J_F v\rangle|$ is $\sqrt p$ by the symmetric bilinear integral. Use Cauchy–Schwarz with the two powers $1/2,-1/2$ of $A_F+s^2 I$. In particular [(41.2.10)](#equation-one-derivative-on-the-base-bidisk-consequences-for-testing-the-original-law) improves the right side of the bound on $p$ obtained by simply squaring [(41.1.71)](#equation-descent-in-the-parameter-radius-and-the-what-a-bidisk-restriction-would-require), since $L(s)\le K(s)$ where the latter is used.

There is also a useful consequence on a moving range of parameters. Along any sequence with $M\to\infty$ and

$$
\log(M_2/M)=o(\log M),
$$

 choose $0<a<b<1$. By [(41.2.1)](#equation-one-derivative-on-the-base-bidisk-cost-and-duality), [(41.2.8)](#equation-one-derivative-on-the-base-bidisk-the-additional-term-4) and integration in log scale there is a differentiability point $s\in[M^{-b},M^{-a}]$ with

$$
d\le\frac{\log(M_2/M)+\tfrac12\log(1+M^{-2a})}
                        {(b-a)\log M}=o(1).
$$

 This holds for pairs selected by [Proposition 40.1.7](harmonic-metrics-and-kernel-projections.md#proposition-stability-under-analytic-row-perturbations), by [(41.1.9)](#equation-holomorphic-shift-families-and-inverse-costs-of-consequences-for-selected-parents-and-a). In every dimension [(41.1.61)](#equation-two-exponents-for-a-failure-sequence-and-uniform-estimates-after-a-fixed-change) gives a version with arbitrary fixed positive tolerance by first replacing the row by a suitable fixed tensor power. For that replacement one uses its own $M,M_2$ and chooses the tolerance in [(41.1.61)](#equation-two-exponents-for-a-failure-sequence-and-uniform-estimates-after-a-fixed-change) small compared with $b-a$. The paired law thus has $\|g\|_2^2=1-d$, $\|Jg\|^2\le d+2M^{-2+2b}$ and $\|T1\|\le \sqrt{2}/M+s\sqrt d$. The projection and the unnormalized adjoint are both small when the tolerance vanishes.

This does not show $\|T1\|=(1+o(1))/M$: the term $s\sqrt d$ can be much larger than $1/M$. Nor is $\lambda$ necessarily $(1-o(1))/M$. In [(41.2.5)](#equation-one-derivative-on-the-base-bidisk-the-additional-term), $P_X$ cannot be dropped before taking the norm of $z$, and the equality [(41.2.7)](#equation-one-derivative-on-the-base-bidisk-the-additional-term-3) uses only multiplication of analytic tests. In particular one cannot iterate [(41.2.7)](#equation-one-derivative-on-the-base-bidisk-the-additional-term-3) with a nonanalytic test containing a factor $\bar V_0$. One possibility is to use both the quadratic identity for $\ell$ and the constraint $Tz_i=\lambda(V_0)_{\cdot i}$ to force a better relative bound or construct a second near-minimal vector.

<a id="proposition-centered-shift-families-and-the-critical-trace-radius"></a>

### Proposition 41.2.2. Centered shift families and the critical trace radius (conditional)

Assume pair failure. The first-order relative cost of a holomorphic shift family is bounded below by **three times** the radial lower bound if the corrected trace has a hole approaching the limit in [Proposition 41.1.2](#proposition-tensor-inverse-costs-and-the-range-of-the-pair-trace) and the center is sufficiently close to minimal. Away from the coordinate axes there is a further strict gain. We use the unsymmetrized coefficients as well as the symmetric tensors from [Proposition 41.1.1(iv)](#part-holomorphic-shift-families-and-inverse-costs-all-tensor-powers-with-the-same-prefactor). The center condition matters. This is a test on a lift, not an assertion that the infimum in [Proposition 41.1.5](#proposition-two-exponents-for-a-failure-sequence-and-a-fixed-tensor) has such a center.

<a id="part-centered-shift-families-and-the-critical-two-choices-of-norming-law"></a>

#### (i) Two choices of norming law

Let $F$ be selected pairs as in [Proposition 40.1.7](harmonic-metrics-and-kernel-projections.md#proposition-stability-under-analytic-row-perturbations), with $M\to\infty$ the infimum inverse cost, $\lambda=1/M$, and $\delta\le r=|F|\le1$ on the whole closed bidisk for a fixed $\delta>0$ below the original gap. Write $q=(1+\log M)(1+\log(1+\log M))^2,\ \Lambda=C_\delta q$. In both versions below use the row $U$ and half-trace $T_*$ of [(33.2.7)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises-2)–[(33.2.8)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises-3), with $F\wedge U=\lambda$, and set $J=\left(\begin{smallmatrix}0&1\\-1&0\end{smallmatrix}\right)$. Thus if $F Y=\lambda$ for a column, its rotated row $Y^tJ$ has this same wedge. Put $h_0=UF^*/r^2,\ R_0=U-h_0F$. Use either of the following laws $\mu$, with $\ell$ denoting integration, $H$ the second norm closure of the algebra and $\mathcal B=H\cap L^\infty(\mu)$.

- In the **phase version**, use [Proposition 36.2.1(i)](normal-actions-at-the-slice-threshold.md#part-a-norming-phase-and-its-analytic-attainment-in-the-analytic-closure) with exactly its $a,D,h,T,\mu$. Set the weight $b=D r$.

- In the **ordinary inverse version**, use any exact norming law $\mu$ of [(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic)–[(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2), with its minimizing column $G$. Put $D=1,\ b=1$, and $U-aF=G^t J$. This defines $a\in\mathcal B$ by the wedge identity and gap, by first using the approximants of [(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic). Set $h=h_0-a,\ T=T_*-a$.

In either version

<a id="equation-centered-shift-families-and-the-critical-trace-two-choices-of-norming-law"></a>

$$
h=(h_0-a)/D,\quad T=(T_*-a)/D,\quad
        |h|D r=b(1+O_\delta(\lambda^2)),\qquad
    |\ell(y/h)|\le C_\delta\lambda^2\|y\|_2\quad(y\in H).
\tag{41.2.11}
$$

 Indeed the phase version has $|h|=1$ and exact annihilation. In the ordinary version $|h|^2 r^2=1-\lambda^2/r^2$, by $|G|=1$ and $|R_0|=\lambda/r$. Also $\ell(\bar h r^2 y)=0$ by orthogonality of $G$ to the kernel columns $(FJ)^t y$, which proves [(41.2.11)](#equation-centered-shift-families-and-the-critical-trace-two-choices-of-norming-law). Both $h$ and $1/h$ are uniformly bounded.

The extra trace hypothesis is

<a id="equation-centered-shift-families-and-the-critical-trace-two-choices-of-norming-law-2"></a>

$$
Tg=d+F Y',\quad g\in\mathcal B,\quad |hg|\le1,\qquad
   Y'\in H\oplus H,\quad \|Y'\|_2\le M^\beta,\quad
   d\longrightarrow x_*=\sqrt2-1,\quad 0\le\beta<1.
\tag{41.2.12}
$$

 Here $d$ is real. In the phase version this includes [(41.1.12)](#equation-tensor-inverse-costs-and-the-range-of-setup-and-conclusions) at the critical limit, in particular under the mean-distance hypothesis of [Proposition 40.4.2(i)](harmonic-metrics-and-kernel-projections.md#part-angular-resolvents-and-the-first-missing-results). In the ordinary version the different $|h|$ must be used. For instance it suffices there to have $\|g\|_\infty\le\delta$, together with the rest of [(41.2.12)](#equation-centered-shift-families-and-the-critical-trace-two-choices-of-norming-law-2).

<a id="part-centered-shift-families-and-the-critical-the-estimate"></a>

#### (ii) The estimate

Let $\rho\to0$ with $M\rho/\Lambda^p\to\infty$ for every fixed $p>0$. This includes $\rho\asymp 1/q$ and $\rho=M^{-\gamma}$ for any fixed $0<\gamma<1$. Choose any constant unitary $2\times2$ matrix $Q$, allowed to vary with the row. Let $Y(t)$ be a joint algebra column, with $t\in\overline{\mathbb D}^2$ the extra parameters, satisfying

<a id="equation-centered-shift-families-and-the-critical-trace-the-estimate"></a>

$$
(F-\rho t^t Q^*)Y(t)=\lambda,\qquad
    \sup_{x\in\mathbb T^2}|Y(0)(x)|/b(x)\le1+o(\rho),\qquad
    C=\sup_{x,t}|Y(t)(x)|/b(x) .
\tag{41.2.13}
$$

 The last supremum uses the base torus and closed parameter polydisk. In the ordinary version this is exactly the joint algebra norm. The weighted convention in the phase version uses $b$ at the unperturbed base. For the ordinary version the centered columns may be chosen from [(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic). For the phase version one may rotate back the algebra rows $U-a_l F$ approximating the extremizer in [Proposition 36.2.1](normal-actions-at-the-slice-threshold.md#proposition-a-norming-phase-and-its-analytic-powers-in-operator-norm), since their weighted norms are at most $1+O_\delta(\lambda^2)+o_l(1)$. These facts concern the center only.

Define $\kappa(v)=(1-v)/(1+v)$ and $v=|FQ|_\infty=\max_i|(FQ)_i|$. Pass to a subsequence with $(C-1)/\rho\to\alpha<\infty$, and take joint weak limits of the variables used below. Then without [(41.2.12)](#equation-centered-shift-families-and-the-critical-trace-two-choices-of-norming-law-2),

<a id="equation-centered-shift-families-and-the-critical-trace-the-estimate-2"></a>

$$
\alpha\left(1-\lim\ell(\kappa(v))\right)\ge1 .
\tag{41.2.14}
$$

 Under [(41.2.12)](#equation-centered-shift-families-and-the-critical-trace-two-choices-of-norming-law-2), set $z=hg,\ w=(z-x_*)/(1-x_*z)$. In the limit $w$ has law $(1+\Re w)\,dm(w)$ on the circle with normalized Haar measure $m$. Write $\mathbb E$ for this joint limit with $v$. The stronger conclusion is

<a id="equation-centered-shift-families-and-the-critical-trace-the-estimate-3"></a>

$$
\boxed{\qquad
 \alpha\left(1-\mathbb E\left[
            \kappa(v)\frac{1-\Re w}{1+\Re w}\right]\right)
                    \ge 3 .
 \qquad}
\tag{41.2.15}
$$

 The integral uses the limiting law, with a null point at $-1$. In particular $C\ge1+(3-o(1))\rho$, and equality to first order requires $v\to1$ in probability. For a fixed $Q$ this concentrates $FQ$ on the two coordinate circles.

Even with $Q$ selected **before** choosing the lift one gets a strict improvement. At each row choose $Q$ to maximize the expectation in [(41.2.15)](#equation-centered-shift-families-and-the-critical-trace-the-estimate-3) with the ratio truncated at a fixed level $L$, before passage to limits. By averaging over unitaries, some such choice forces the bound

<a id="equation-centered-shift-families-and-the-critical-trace-the-estimate-4"></a>

$$
\liminf\frac{C-1}{\rho}\ \ge\
  \frac{3}{\,8\displaystyle\int_{1/\sqrt2}^1 u^2/(1+u)\,du\,}
\tag{41.2.16}
$$

 if $L$ increases sufficiently slowly. Equivalently the right side with arbitrary fixed slack holds using sufficiently large fixed $L$. Indeed for fixed $F$, $v$ under Haar rotation has the law of $r\max(\sqrt X,\sqrt{1-X})$ with $X$ uniform on $[0,1]$, by normalizing two independent complex Gaussians. Since $r\le1$, its mean $\kappa$ is bounded below by the value at $r=1$. The denominator in [(41.2.16)](#equation-centered-shift-families-and-the-critical-trace-the-estimate-4) is the mean of $1-\kappa$ there. The truncated ratio has limiting mean tending to one as $L$ increases. For slowly increasing $L$ one can instead maximize the **untruncated limiting integral** over constant $Q$ after taking the joint limit of $(F,w)$. To justify the full-sequence bound without any uniform integrability in the prelimit, the following selection works. For each integer $j$ choose a continuous truncation $a_j$ of the ratio on the closed disk (cap at $j$, including the value $j$ at $-1$). For fixed $j$ the integrals of $a_j(w)\kappa(v)$ converge along any joint limit. Their tails in the limit are bounded by $\mathbb E[(a_\infty(w)-a_j(w))]\to0$, independently of $Q$. Choose $L\to\infty$ so slowly that for every fixed $j$ the prelimit integrals of $a_L(w)-a_j(w)$ tend to this same tail mean, by diagonal convergence of $\ell(a_L)$ to one. This proves [(41.2.16)](#equation-centered-shift-families-and-the-critical-trace-the-estimate-4) using [(41.2.15)](#equation-centered-shift-families-and-the-critical-trace-the-estimate-3) and then $j\to\infty$. Without [(41.2.12)](#equation-centered-shift-families-and-the-critical-trace-two-choices-of-norming-law-2) the same denominator with numerator one follows by maximizing $\ell(\kappa(v))$ in [(41.2.14)](#equation-centered-shift-families-and-the-critical-trace-the-estimate-2).

<a id="part-centered-shift-families-and-the-critical-coefficients-of-a-radial-substitution"></a>

#### (iii) Coefficients of a radial substitution

Work on a subsequence with bounded upper slope. Set

$$
H(\zeta)=\frac{Y(t)^t J F^*}{D r^2 h},\qquad
                   t^t=\zeta FQ,\quad |\zeta|\le1 .
$$

 Here the letter $H$ with argument denotes a scalar function, distinct from the space $H$. It satisfies $|H|\le C'=C(1+O_\delta(\lambda^2))$, with the constant chosen for an upper bound. The same estimate with the central bound gives $|H(0)|\le1+o(\rho)$. For every $\zeta$ the rotated row differs from $(1-\rho\zeta)^{-1}U$ by an algebra multiple of $F$, uniformly bounded by the gap. Hence [(41.2.11)](#equation-centered-shift-families-and-the-critical-trace-two-choices-of-norming-law) gives

<a id="equation-centered-shift-families-and-the-critical-trace-coefficients-of-a-radial-substitution"></a>

$$
\ell H(\zeta)=(1-\rho\zeta)^{-1}+O_\delta(\lambda^2),\qquad
     \|H(0)-1\|_2=o(\sqrt\rho),\quad
     \|1-\Re H(0)\|_1=o(\rho).
\tag{41.2.17}
$$

 In particular $\alpha\ge1$. These comparisons use only bounded multipliers. The last two follow by integrating the uniform center estimate and using the first one at zero.

Write $H(\zeta)=\sum_{k\ge0}H_k\zeta^k$. We claim, under [(41.2.12)](#equation-centered-shift-families-and-the-critical-trace-two-choices-of-norming-law-2), for every fixed polynomial $p$ and fixed $k\ge1$,

<a id="equation-centered-shift-families-and-the-critical-trace-coefficients-of-a-radial-substitution-2"></a>

$$
\begin{aligned}
    \ell(p(w))&\longrightarrow p(0)+\tfrac12 p'(0),\\
    \ell((H_k/\rho)p(w))&\longrightarrow
          \mathbf1_{k=1}\left(p(0)-\tfrac12p'(0)\right).
 \end{aligned}
\tag{41.2.18}
$$

 The vanishing at $k\ge2$ uses the relations between consecutive orders.

First the estimates of [Proposition 36.2.1](normal-actions-at-the-slice-threshold.md#proposition-a-norming-phase-and-its-analytic-powers-in-operator-norm) and [(40.2.22)](harmonic-metrics-and-kernel-projections.md#equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real) used here hold also in the ordinary version, in the following form for each fixed $j$:

<a id="equation-centered-shift-families-and-the-critical-trace-coefficients-of-a-radial-substitution-3"></a>

$$
\left|\ell(h^j y)-(j+1)\ell(T^j y)\right|
    \le C_j\lambda\Lambda^{j+3}\|y\|_2,\qquad
     |\ell(FX)|\le C_\delta\lambda\|X\|_2 .
\tag{41.2.19}
$$

 The last estimate in the ordinary version is [(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2). For the first one use the polynomial identity [(33.2.11)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-powers-with-no-linear-term-3), dividing by $h$, multiplying by $y\in H$ and integrating. In detail, $h^{j+1}-(j+1)hT^j+jT^{j+1}$ differs from an analytic multiplier by at most $C_j\lambda\Lambda^{j+2}$, and that multiplier is bounded by $C_j\Lambda^{j+2}$. The proof via [(33.2.8)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises-3)–[(33.2.10)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-powers-with-no-linear-term-2) there uses only the fixed bounds on $a,D^{-1},h$, the trace-zero matrix, and the perpendicular error, so holds with the present $a,D$ as well. Equivalently substitute the bounded approximants to $a$ from [(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic) into those polynomial identities at each row and take an almost everywhere limit. The extra terms divided by $h$ are bounded after integration by [(41.2.11)](#equation-centered-shift-families-and-the-critical-trace-two-choices-of-norming-law).

Consequently $\ell(z^j)\to(j+1)x_*^j$, by replacing $Tg$ by $d$ through telescoping inside [(41.2.19)](#equation-centered-shift-families-and-the-critical-trace-coefficients-of-a-radial-substitution-3) with $y=g^j$. The row error is $O_j(\lambda M^\beta\Lambda^{j+2})$. On applying the fixed disk automorphism to $z$ this gives the first line of [(41.2.18)](#equation-centered-shift-families-and-the-critical-trace-coefficients-of-a-radial-substitution-2), by uniform polynomial approximation and the functional $p(x_*)+x_*p'(x_*)$. For a limiting law of $w$, replacing each value by its Poisson probability, with a point mass at the boundary, therefore yields density $1+\Re w$. This forces the law itself to be on the circle, since positive mass on any smaller closed disk would give a uniform positive density lower bound. This also proves the marginal assertion in [Proposition 41.2.2(ii)](#part-centered-shift-families-and-the-critical-the-estimate).

To handle the second line, expand $Y(t)$ in the variables $u^t=t^t Q^*$ near zero as $\sum_{k\ge0}\rho^k V_k(u)$ with $V_k$ homogeneous of degree $k$. Then

$$
F V_0=\lambda,\quad F V_k(u)=u^t V_{k-1}(u),\qquad
              F V_k(F^t)=\lambda .
$$

 Use the fully symmetric tensor $C_{k+1}$ of the polynomial $u^t V_k(u)$, in the convention of [(41.1.7)](#equation-holomorphic-shift-families-and-inverse-costs-of-all-tensor-powers-with-the-same)–[(41.1.8)](#equation-holomorphic-shift-families-and-inverse-costs-of-all-tensor-powers-with-the-same-2). It satisfies $F^{\otimes(k+1)}C_{k+1}=\lambda$, and for fixed $k$ its norm is $O_{k,\delta}(\rho^{-k})$ by Cauchy on the $u$-polydisk of radius $1/2$. Put

$$
X_{k+1}=F^{\otimes k}\mathbin{\lrcorner} C_{k+1},\qquad
     Z_{k+1}=\frac{X_{k+1}^t J F^*}{D r^2 h}.
$$

 Differentiating the homogeneous polynomial at $F^t$ gives

$$
(k+1)X_{k+1}=V_k(F^t)+k X_k\quad(k\ge1).
$$

 Indeed the term differentiating $V_k$ there is the gradient of $F V_k(u)=u^tV_{k-1}(u)$. Thus $Z_1=H_0$ and

<a id="equation-centered-shift-families-and-the-critical-trace-coefficients-of-a-radial-substitution-4"></a>

$$
H_k/\rho=\rho^{k-1}((k+1)Z_{k+1}-k Z_k).
\tag{41.2.20}
$$

 This uses only homogeneous polynomials at $F^t$, even when the Taylor series there is outside its domain of convergence in the rotated variables. Equality of the scalar Taylor coefficients follows near $\zeta=0$.

For $l\ge2$, exactly as in [(41.1.18)](#equation-tensor-inverse-costs-and-the-range-of-extracting-a-trace-correction-from-a-3), one has

$$
Z_l=1-T_l/h,\qquad T_l=T+F L_l,\qquad
       \|T_l\|_\infty+\|L_l\|_\infty
                 \le C_{l,\delta}(\Lambda+\rho^{1-l}).
$$

 For clarity, contract $C_l$ down to the symmetric matrix $E_l$ using $l-2$ copies of $F$. Write $U-X_l^t J=a_l F$ and $T_l=(a_l-a)/D$. The matrix $\operatorname{adj}N-E_lJ-a_l I$, using [(33.2.8)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises-3), has both columns in the algebra kernel of $F$, hence multiples of $(FJ)^t$ with bounds from the gap. Its trace is $2(T_*-a_l)$ since $E_l$ is symmetric. This proves the asserted correction estimate.

For fixed $l\ge2,\ j\ge0$ it follows that

<a id="equation-centered-shift-families-and-the-critical-trace-coefficients-of-a-radial-substitution-5"></a>

$$
\ell(Z_l z^j)=d^j+
 O_{l,j,\delta}\big(\lambda\Lambda^{2j+6}
                         (M^\beta+\rho^{1-l})\big).
\tag{41.2.21}
$$

 At zero use [(41.2.11)](#equation-centered-shift-families-and-the-critical-trace-two-choices-of-norming-law). Otherwise subtract $\ell(h^{j-1}T_l g^j)$ from $\ell(z^j)$. In this subtracted integral use [(41.2.19)](#equation-centered-shift-families-and-the-critical-trace-coefficients-of-a-radial-substitution-3), then replace $T_l$ by $T$ using the row bound, **before** telescoping the factors $Tg$. Hence the two growing budgets in [(41.2.21)](#equation-centered-shift-families-and-the-critical-trace-coefficients-of-a-radial-substitution-5) are additive. In [(41.2.20)](#equation-centered-shift-families-and-the-critical-trace-coefficients-of-a-radial-substitution-4) these errors vanish since $\lambda\Lambda^{2j+6}/\rho\to0$. For $k=1$ also use [(41.2.17)](#equation-centered-shift-families-and-the-critical-trace-coefficients-of-a-radial-substitution) on $Z_1$. This proves the required comparison on polynomial tests in $z$. To use $p(w)$, note that $|H_k|\le 2(C'-\Re H_0)$ pointwise for $k\ge1$, by taking a Fourier coefficient of the nonnegative function $C'-\Re H$ on the parameter circle. Thus the first norms of $H_k/\rho$ are bounded, and uniform polynomial approximation in $z$ is legitimate. This proves [(41.2.18)](#equation-centered-shift-families-and-the-critical-trace-coefficients-of-a-radial-substitution-2).

<a id="part-centered-shift-families-and-the-critical-a-positive-measure-from-the-shift-family"></a>

#### (iv) A positive measure from the shift family

On the product of the base law and the parameter circle take the positive measure

$$
\frac{C'-\Re H(\zeta)}{\rho}\,d\mu\,dm(\zeta).
$$

 Its base marginal differs in variation from $\alpha\,\mu$ by $o(1)$, by [(41.2.17)](#equation-centered-shift-families-and-the-critical-trace-coefficients-of-a-radial-substitution). Its angular marginal tends uniformly in density to $(\alpha-\Re\zeta)\,dm(\zeta)$. Pointwise the density relative to the product probability is at least

<a id="equation-centered-shift-families-and-the-critical-trace-a-positive-measure-from-the-shift"></a>

$$
\kappa(v)\frac{C'-\Re H(0)}{\rho}.
\tag{41.2.22}
$$

 For $v<1$ this is the disk Harnack inequality on the line of parameters through $FQ/v$, using $C'$ as an upper bound on the entire parameter polydisk in the scalar expression for $H$. When $v=1$ the claim is positivity. Integrate and use the angular marginal at $\zeta=1$ to prove [(41.2.14)](#equation-centered-shift-families-and-the-critical-trace-the-estimate-2).

Under [(41.2.12)](#equation-centered-shift-families-and-the-critical-trace-two-choices-of-norming-law-2), push the measures to $(w,\zeta)$ and take a weak limit $\nu$. Its $w$ marginal is $\alpha f(w)\,dm(w)$ with $f(w)=1+\Re w$. By [(41.2.22)](#equation-centered-shift-families-and-the-critical-trace-a-positive-measure-from-the-shift) it dominates

$$
\alpha\,B(w) f(w)\,dm(w)\,dm(\zeta),\qquad
                   B(w)=\mathbb E[\kappa(v)\mid w].
$$

 For any analytic polynomial $p$, [(41.2.18)](#equation-centered-shift-families-and-the-critical-trace-coefficients-of-a-radial-substitution-2) gives

<a id="equation-centered-shift-families-and-the-critical-trace-a-positive-measure-from-the-shift-2"></a>

$$
\int \bar\zeta^k p(w)\,d\nu
           =-\tfrac12\mathbf1_{k=1}\left(p(0)-\tfrac12p'(0)\right)
                                       \quad(k\ge1).
\tag{41.2.23}
$$

 Indeed the conjugate half of $\Re H$ gives zero at these frequencies. The variables are on the two circles in this limit.

For real $-1<\xi<0$ let $G_\xi(w)$ be the conditional mean under $\nu$ of $(1+\xi\bar\zeta)/(1-\xi\bar\zeta)$ given $w$, using the conditional probability. It is bounded for each fixed $\xi$, and $\Re G_\xi\ge B$ by the domination above and the Poisson integral of one. By summing [(41.2.23)](#equation-centered-shift-families-and-the-critical-trace-a-positive-measure-from-the-shift-2),

$$
\int p(w) f(w)G_\xi(w)\,dm(w)
        =(1-\xi/\alpha)p(0)+\tfrac12(1+\xi/\alpha)p'(0).
$$

 In fact $G_\xi$ has no negative Fourier modes. First $2w f G_\xi=(1+w)^2 G_\xi$ has none, by testing on powers of degree at least two. Divide by $(1+t w)^2$ for $0<t<1$, retaining this support, and let $t\uparrow1$. The ratios are bounded by $1/t$ in modulus, so the support passes by dominated convergence. The constant and first analytic coefficients of $G_\xi$ are consequently $1+\xi/\alpha$ and $-4\xi/\alpha$, by comparing those of $2w f G_\xi$. Therefore

$$
1+\frac{3\xi}{\alpha}
       =\int (1-\Re w)\Re G_\xi\,dm(w)
       \ge\int (1-\Re w) B(w)\,dm(w).
$$

 Letting $\xi\downarrow-1$ in this numerical inequality proves [(41.2.15)](#equation-centered-shift-families-and-the-critical-trace-the-estimate-3). No convergence of the conditional functions at the last parameter was assumed.

<a id="part-centered-shift-families-and-the-critical-what-the-center-condition-buys"></a>

#### (v) What the center condition buys

The coefficient three cannot be improved by just [(41.2.23)](#equation-centered-shift-families-and-the-critical-trace-a-positive-measure-from-the-shift-2), the two prescribed marginals and positivity when the extra term of [(41.2.15)](#equation-centered-shift-families-and-the-critical-trace-the-estimate-3) vanishes. Indeed at $\alpha=3$ take

$$
d\nu=f(w)\,dm(w)\left[(1+\Re\zeta)\,dm(\zeta)
                                      +2\,d\delta_{-\bar w}(\zeta)\right].
$$

 The $w$ marginal is $3f\,dm$. The angular marginal is $(3-\Re\zeta)\,dm$ by changing variables. In the $k=1$ moment the two contributions are $\tfrac12(p(0)+p'(0)/2)$ and $-p(0)$, since $\int w p f\,dm=p(0)/2$. At $k\ge2$ both vanish.

If the center condition is dropped and the upper slope is bounded, [(41.2.17)](#equation-centered-shift-families-and-the-critical-trace-coefficients-of-a-radial-substitution) still gives $H_0\to1$ in second norm, so the polynomial moment calculation [(41.2.18)](#equation-centered-shift-families-and-the-critical-trace-coefficients-of-a-radial-substitution-2) remains valid. But the base marginal of the positive measure need no longer approach $\alpha\,\mu$ in variation. At the level of the formal angular marginal and [(41.2.23)](#equation-centered-shift-families-and-the-critical-trace-a-positive-measure-from-the-shift-2) alone, even

$$
(1-\Re w)(1-\Re\zeta)\,dm(w)\,dm(\zeta)
$$

 is a solution at $\alpha=1$, by direct integration. Neither formal example asserts realizability by bidisk pairs. In particular, any lift with slope strictly below three along the critical regime must have a central cost exceeding one by at least a positive multiple of $\rho$ on a tail, by taking subsequences in [(41.2.13)](#equation-centered-shift-families-and-the-critical-trace-the-estimate)–[(41.2.15)](#equation-centered-shift-families-and-the-critical-trace-the-estimate-3).

[Proposition 41.1.6](#proposition-descent-in-the-parameter-radius-and-the-first-adjoint) provides a common lift for each added radius but need not provide this central accuracy on the base. Even an upper bound $1+C q\rho$ permits a diverging slope as $M\to\infty$. A further test is whether an excess central cost can be moved into an analytic correction of the trace at acceptable budget, or whether near-minimal choices for nested parameter disks can constrain the missing base marginal. Neither the critical trace hypothesis nor a sufficiently sharp upper bound for these centered lifts has been derived from failure alone.

<a id="proposition-ordered-derivatives-and-simultaneous-estimates-on-a-bidisk-law"></a>

### Proposition 41.2.3. Ordered derivatives and simultaneous estimates on a bidisk law

We use a finite triangular system of equations on the original bidisk. It has ordered tensor slots. We prove exact formulas for the adjoints of all powers of the parent at a single probability, and projection decay for the **entire** normalized minimizing array at a selected scale. The row length and the gap of the parent stay fixed. The number of slots in the constraints increases. No uniform bound for the cost of the first inverse is obtained.

<a id="part-ordered-derivatives-and-simultaneous-estimates-on-the-system"></a>

#### (i) The system

Write $A=A(\mathbb D^2)$. Take an algebra row $F$ of length $m$, with $0<\delta\le |F|\le1$ on the closed bidisk. Use $E_l=(\mathbb C^m)^{\otimes l}$ in ordered Euclidean coordinates, $E_0=\mathbb C$, and let $M_n$ be the infimum algebra inverse cost of $F^{\otimes n}$, $M=M_1$. Contraction $F$ acts on the leftmost slot.

For an integer $k\ge1$ and $0<s<1$ let $L=L_k(s)$ be the infimum uniform Euclidean norm of the whole array $Y=(Y_0,\ldots,Y_k)$, $Y_l\in A\otimes E_{l+1}$, subject to

$$
F Y_0=1,\qquad F Y_l=sY_{l-1}\quad(1\le l\le k).
$$

 This is [Proposition 41.2.1](#proposition-one-derivative-on-the-base-bidisk) at $k=1$. We do not impose symmetry. For $1\le n\le k+1$,

<a id="equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-system"></a>

$$
s^{n-1} M_n\le L\le (1-s^2)^{-1/2} M_{k+1}.
\tag{41.2.24}
$$

 Use $Y_{n-1}/s^{n-1}$ as a tensor inverse, and in the other direction contract the first $k-l$ slots of one $(k+1)$-slot inverse and multiply by $s^l$ at level $l$. The array norm is the Euclidean direct sum, both here and below.

As in [Proposition 41.2.1(i)](#part-one-derivative-on-the-base-bidisk-cost-and-duality), separate continuous majorants on the torus of $\sum |Y_l|^2$ from functions strictly below $L^2$ to obtain a probability $\mu$ realizing the full cost in second norm. For any such law define $X=\overline A^{L^2(\mu)}$, $P=P_X,\ J u=P\bar u,\ T=M_F^*$, extended entrywise so $T$ prepends one slot. Its $n$-fold iteration $T^n$ is the adjoint of multiplication by $F^{\otimes n}$, with norm at most one. Set $\lambda=L^{-1}$. The normalized minimum $G$ satisfies

<a id="equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-system-2"></a>

$$
F G_0=\lambda,\quad F G_l=s G_{l-1},\quad
                    \sum_{l=0}^k |G_l|^2=1\quad\mu\text{-a.e.}
\tag{41.2.25}
$$

 To pass to $X$ correct approximating algebra arrays successively from $0$ up to $k$, using a single fixed algebra inverse. All errors go to zero at this fixed finite system. Normalized uniform near-minimizers converge in second norm by orthogonal minimization, so the pointwise square sum is at most one and has integral one.

The function $\log L_k(s)$ is nondecreasing and $k$-Lipschitz as a function of $\log s$, by multiplying level $l$ by the $l$-th power of the ratio. Wherever it is differentiable,

<a id="equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-system-3"></a>

$$
d=\frac{d\log L_k(s)}{d\log s}
                      =\sum_{l=0}^k l\|G_l\|_2^2
\tag{41.2.26}
$$

 on every attaining law. Indeed the second norm minimum on a fixed law touches from below. In fixed coordinates $s^{-l}Y_l$ the feasible set is fixed and the quadratic weights are $s^{2l}$. For positive $s$ the minimizer varies continuously by equivalence of nearby norms and orthogonal minimization: minimizers for nearby parameters are norm bounded and form a minimizing family for the limiting weights. Testing each minimizer at the other parameter proves the derivative formula, which transfers at a contact point of differentiability.

<a id="part-ordered-derivatives-and-simultaneous-estimates-on-the-adjoint-formulas-and-the-last-level"></a>

#### (ii) The adjoint formulas and the last level

Let $\mathcal B$ be the bounded linear map with components $F Y_l-sY_{l-1}$ and $Y_{-1}=0$. It is onto the second norm array space of levels $0,\ldots,k$ with values in $E_l$, by the same successive solution. Put $e=(1,0,\ldots,0)$ and $Z=\lambda^2(\mathcal B\mathcal B^*)^{-1}e$. Then

<a id="equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-adjoint-formulas-and-the-last"></a>

$$
Z_0=1,\qquad T Z_l=\lambda G_l+s Z_{l+1}
                   \quad(0\le l\le k),\qquad Z_{k+1}=0 .
\tag{41.2.27}
$$

 Indeed $\mathcal B^* Z=\lambda G$ by the minimum property. The compression of $(\mathcal B\mathcal B^*)^{-1}$ to level zero is at most $L^2 I$ by multiplying uniform near-minimizers by a scalar second norm input. Equality holds on $1$, giving $Z_0=1$.

For $a$ valued in $E_h$ and $b$ in $E_{h+j}$ let $[a^* b]$ contract the first $h$ slots of $b$ against $\bar a$. Then

<a id="equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-adjoint-formulas-and-the-last-2"></a>

$$
\begin{aligned}
  Z_j&=P\sum_{l=0}^{k-j}[G_l^*G_{l+j}],\\
  \|Z_j\|_2^2&\le\int e_j\,d\mu,\qquad
             e_j=\sum_{l=j}^k |G_l|^2,\qquad
             \int e_j\,d\mu\le d/j\quad(1\le j\le k).
 \end{aligned}
\tag{41.2.28}
$$

 In this and subsequent estimates define $d$ by the sum in [(41.2.26)](#equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-system-3) even without differentiability. To prove the formula start with $\lambda Z_j=M_{G_0}^*T Z_j$, acting on the first slot and leaving $j$ slots. Substitute [(41.2.27)](#equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-adjoint-formulas-and-the-last) and replace $s M_{G_0}^*$ on the next term by $M_{G_1}^*T$, since $F G_1=sG_0$. Iterating gives exactly the displayed formula, with no term beyond $G_k$. The adjoints here are compressions since the bounded entries of $G$ in $X$ are multipliers. Cauchy–Schwarz and [(41.2.25)](#equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-system-2) bound the squared length before compression by $e_j$.

Write $Z_j=0$ for $j>k$. Iterating [(41.2.27)](#equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-adjoint-formulas-and-the-last) gives, for **all** $n\ge1$,

<a id="equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-adjoint-formulas-and-the-last-3"></a>

$$
T^n1=\lambda\sum_{i=0}^{\min(k,n-1)}
                  s^i T^{n-1-i}G_i+s^n Z_n.
\tag{41.2.29}
$$

 Consequently for $1\le j\le k$,

<a id="equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-adjoint-formulas-and-the-last-4"></a>

$$
\begin{aligned}
    s^{-j}\|T^j1\|&\le
                \lambda s^{-j}/(1-s)+\sqrt{d/j},\\
    \boxed{\quad\sum_{l=0}^k\|J G_l\|^2
          \le \left(\lambda s^{-j}/(1-s)+\sqrt{d/j}\right)^2
                                     +\frac{d}{k-j+1} .\quad}
 \end{aligned}
\tag{41.2.30}
$$

 For $l\le k-j$, use $F^{\otimes j}G_{l+j}=s^j G_l$ on the first $j$ slots. Thus $s^j JG_l$ is the compression of contraction of $T^j1$ against $\overline{G_{l+j}}$, leaving $l+1$ slots. Summing the squared bounds uses $\sum_l |G_{l+j}|^2\le1$ **pointwise**. The rest of the sum uses the integral tail in [(41.2.28)](#equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-adjoint-formulas-and-the-last-2). In particular there is no multiplicative loss in the number of words or levels.

<a id="part-ordered-derivatives-and-simultaneous-estimates-on-symmetry-after-applying-the-adjoints"></a>

#### (iii) Symmetry after applying the adjoints

The left side of [(41.2.29)](#equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-adjoint-formulas-and-the-last-3) is symmetric. Symmetrize the right side by orthogonal projection. For $h=i+1\le n$, the term $T^{n-h} G_i$ is the analytic compression of $\bar F^{\otimes(n-h)}\otimes G_i$, identifying the transposed conjugate row with a column. Resolve the last $h$ slots along $e=F^*/|F|$ and perpendicular to it. The component of $G_i$ with no perpendicular slots is $s^i\lambda |F|^{-h} e^{\otimes h}$ by [(41.2.25)](#equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-system-2). On components with $l\ge1$ perpendicular slots the norm of symmetrizing after prepending $n-h$ copies of $e$ is at most $\sqrt{\binom hl/\binom nl}\le\sqrt{h/n}$. Indeed test against unit symmetric tensors in that component. The fraction of their squared mass with all $l$ perpendicular positions among the last $h$ is the indicated ratio, by exchangeability of positions. The components remain orthogonal. See also [(41.1.16)](#equation-tensor-inverse-costs-and-the-range-of-extracting-a-trace-correction-from-a) for the adjoint pointwise calculation.

For $s\le\min(1/2,\sqrt{\delta/2})$ this gives

<a id="equation-ordered-derivatives-and-simultaneous-estimates-on-a-symmetry-after-applying-the-adjoints"></a>

$$
\boxed{\quad
 \frac1{M_n}\ \le\ \|T^n1\|\ \le\
   \frac{\lambda}{\sqrt n}(\|G_0\|_2+C s)
         +\frac{2\lambda^2}{\delta}
         +s^n\|Z_n\|_2\qquad(n\ge1). \quad}
\tag{41.2.31}
$$

 Here the longitudinal sum is bounded by $\lambda^2\sum_{i\ge0}s^{2i}\delta^{-i-1}$, using $|F|^{n-h}\le1$. The other positive-index sum uses $\sum_{i\ge1}\sqrt{i+1}s^i\le Cs$. For the lower bound test $T^n1$ against an algebra inverse. Thus the same probability gives the factor $1/\sqrt n$ in a simultaneous adjoint bound at every order above $k$, with the displayed absolute second-order term.

<a id="part-ordered-derivatives-and-simultaneous-estimates-on-selection-with-an-explicit-rate"></a>

#### (iv) Selection with an explicit rate

**Conditional consequence.** Under failure at fixed $m,\delta_0$, take the bidisk sequence of [Proposition 41.1.1(v)](#part-holomorphic-shift-families-and-inverse-costs-consequences-for-selected-parents-and-a-test-for-the-converse) with gap $\delta=\delta_0/2$ on a tail. Put $k=\lfloor\sqrt{\log M}\rfloor$. The bound [(41.1.9)](#equation-holomorphic-shift-families-and-inverse-costs-of-consequences-for-selected-parents-and-a) gives $\log M_{k+1}\le(2m-3+o(1))\log M$. For $2/k\le a\le 1/4$ take $s=M^{-a}$ so $s\to0$ uniformly. Integrating [(41.2.26)](#equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-system-3) and using [(41.2.24)](#equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-system) gives

$$
\int_{2/k}^{1/4} a\, d(M^{-a})\,\frac{da}{a}
                          \le 2m-4+o(1).
$$

 Choose a differentiability point with $a d\le C_m/\log k$ and set $j=\lfloor1/(2a)\rfloor$. Then $j\le k/4,\ j\ge1/(4a)$, $\lambda s^{-j}\le M^{-1/2}$. Thus at the selected scale, on every attaining law,

<a id="equation-ordered-derivatives-and-simultaneous-estimates-on-a-selection-with-an-explicit-rate"></a>

$$
\boxed{\quad
      \sum_{l=0}^k\|J G_l\|^2+
       s^{-2j}\|T^j1\|^2=O_{m,\delta_0}(1/\log\log M).
           \quad}
\tag{41.2.32}
$$

 In particular $\|J(G^{\otimes h})\|^2$ has this upper bound simultaneously for all integers $h\ge1$ by commutation of the entrywise adjoints and the contractive row $G^t$. The first projection here includes all levels. They have total squared norm one. Also $\sum_l\|F G_l\|^2\le \lambda^2+s^2$, with the row acting on the first slot at each level.

<a id="part-ordered-derivatives-and-simultaneous-estimates-on-simultaneous-logarithmic-optimality-at-growing-orders"></a>

#### (v) Simultaneous logarithmic optimality at growing orders

There is another selection, without an asserted rate in [(41.2.32)](#equation-ordered-derivatives-and-simultaneous-estimates-on-a-selection-with-an-explicit-rate). Take the subsequence and $A_\infty$ of [(41.1.59)](#equation-two-exponents-for-a-failure-sequence-and-limits). Let $H=2m-3$. By diagonal selection take integers $k\to\infty,\ k\le\sqrt{\log M}$ with

$$
\log M_{2k}/\log M\le A_\infty+o(1).
$$

 Indeed at each fixed $k$ wait for the bound with error $1/k$ on the tail, as well as the stated size constraint. For $4H/k\le a\le 8H/k,\ s=M^{-a}$, [(41.2.24)](#equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-system) gives **uniformly**

$$
\log L_k(s)/\log M=A_\infty+o(1).
$$

 For the lower bound first fix $n$, use $s^{n-1} M_n$, take the lower limit and then increase $n$. Integrate [(41.2.26)](#equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-system-3) on this interval as above to find a differentiability point with $d=o(k)$. At $j=\lfloor k/(16H)\rfloor$, [(41.2.30)](#equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-adjoint-formulas-and-the-last-4) gives the vanishing in [(41.2.32)](#equation-ordered-derivatives-and-simultaneous-estimates-on-a-selection-with-an-explicit-rate) with right side $o(1)$. Meanwhile $\sqrt n\, s^n/\lambda=o(1)$ uniformly for $k/2\le n\le 2k$, since $s^n\le M^{-2H}$. Thus on a **single** bidisk law

<a id="equation-ordered-derivatives-and-simultaneous-estimates-on-a-simultaneous-logarithmic-optimality-at-growing-orders"></a>

$$
\begin{gathered}
     M_n^{-1}\le\|T^n1\|\le
          (\|G_0\|_2+o(1))\lambda/\sqrt n,\qquad
     \frac{-\log\|T^n1\|}{\log M}
       =\frac{\log M_n}{\log M}+o(1)=A_\infty+o(1)
                  \quad(k/2\le n\le2k).
 \end{gathered}
\tag{41.2.33}
$$

 Use [(41.2.31)](#equation-ordered-derivatives-and-simultaneous-estimates-on-a-symmetry-after-applying-the-adjoints), $M_n\le M_{2k}$, and $A_\infty\ge1$. The upper bound involving $\|G_0\|$ is additive inside the parentheses.

The selected laws need not attain the cost for $F$ alone. In [(41.2.27)](#equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-adjoint-formulas-and-the-last), $T1=\lambda G_0+s Z_1$, and $d=o(k)$ gives no useful smallness for $Z_1$ on the scale $1/(sM)$. In particular [(41.2.33)](#equation-ordered-derivatives-and-simultaneous-estimates-on-a-simultaneous-logarithmic-optimality-at-growing-orders) does not say that an original minimum repeats with a factor $M^{-1}$ at each step. The normalized array can carry most mass at nonzero levels. One possibility is to change the ratios between the levels and analyze the simultaneous near-minimum conditions for the block operator and its translates. The first unproved comparison for the original law remains relative control at level zero.

<a id="lemma-sublinear-gluing-by-ordered-cuts-of-a-carleson-density"></a>

### Lemma 41.2.4. Sublinear gluing by ordered cuts of a Carleson density (conditional)

The cost of gluing in one coordinate can be made strictly sublinear in the Carleson norm when the local bounds are fixed. We first apply this to scalar graph division. The result uses the charts of [Proposition 41.1.4(v)](#part-projective-evaluation-and-the-cost-of-improving-the-upper-bound-for-scalar-graph-division)–[Proposition 41.1.4(vi)](#part-projective-evaluation-and-the-cost-of-injective-charts-and-completion-of), whose gradient cost can have a matching obstruction. The improvement comes **after** the charts have been chosen. It uses ordered weights from [Proposition 26.1.4(ii)](ordered-weights-and-exponents.md#part-exponential-weights-at-many-ordered-cuts-the-discrete-exponential-estimate)–[Proposition 26.1.4(iv)](ordered-weights-and-exponents.md#part-exponential-weights-at-many-ordered-cuts-recursion-for-the-two-division-estimates) with a change that permits transitions where the diagonal products need not have controlled lifts.

<a id="part-sublinear-gluing-by-ordered-cuts-of-graph-bound"></a>

#### (i) Graph bound

Fix $m\ge1,\ 0<\delta<1$, use Euclidean norms, and let $F\in A^{1\times m}$, $A=A(\mathbb D^2)$, have $\delta\le|F|\le1$ on the **closed** bidisk. Use $x,y$ in either coordinate order. Let $B(x)$ be a nonconstant finite Blaschke product and $t(y)$ any disk algebra contraction. For the zero-free outer factor $O_B$ of $B'$, use

$$
L_B(x)=\frac{1-|B(x)|^2}{(1-|x|^2)|O_B(x)|},\qquad
 M_B=1+\log(1/\inf L_B).
$$

 As in [(41.1.35)](#equation-projective-evaluation-and-the-cost-of-graph-evaluation-lines-and-a-positive-operator), $L_B$ is positive, smooth up to the circle and at most one.

**Assertion.** There exist $0<\gamma<1,\ C<\infty$ depending only on $m,\delta$ such that for $0<p\le1,\ f\in A,\ |f(x,y)|\le L_B(x)^p$, one can find $G\in A^m,\ H\in A(\mathbb D^3)$, the latter polynomial in its last variable, with

<a id="equation-sublinear-gluing-by-ordered-cuts-of-a-graph-bound"></a>

$$
\boxed{\quad
 f=FG+H(x,y,t(y))-H(x,y,B(x)),\qquad
 \|G\|_\infty+\|H\|_\infty\le C p^{-\gamma}.
 \quad}
\tag{41.2.34}
$$

 Consequently **every** algebra target of norm at most one has this representation at cost $C' M_B^\gamma$, by taking $p=1/M_B$ and using $L_B^p\ge e^{-1}$. This improves the linear dependence in [(41.1.46)](#equation-projective-evaluation-and-the-cost-of-graph-improving-the-upper-bound-for-scalar). The degree of $H$ remains unrestricted. No estimate on the quotient of the difference by $B-t$ is needed.

**Conditional strengthening.** Under $S_z(m,\delta)\le1$ the same bounds hold for every $\gamma>0$, with constants allowed to depend on $\gamma$. [Lemma 41.2.4(vii)](#part-sublinear-gluing-by-ordered-cuts-of-conditional-refinement-at-the-non-strict-endpoint)–[Lemma 41.2.4(viii)](#part-sublinear-gluing-by-ordered-cuts-of-sharp-recentering-and-its-limitation) prove this by recentering the analytic masks in the quotient by the closed parent ideal.

In particular the graph cost for [(19.4.42)](adaptive-disk-observations.md#equation-variable-products-and-a-limit-of-local-an-everywhere-nonconstant-product-escaping-the) with $j$ factors added to the identity is $O_{m,\delta}((\log(2+j))^\gamma)$ by [(41.1.54)](#equation-projective-evaluation-and-the-cost-of-graph-size-of-the-estimates-on), including equal maps on the two sides. For its uniformly nonconstant examples this is little-oh of the least admissible gradient cost for the partitions specified in [(41.1.43)](#equation-projective-evaluation-and-the-cost-of-graph-a-gradient-obstruction-without-a-bound) and of the least squared column budget for the projective tests there with fixed lower threshold. Those lower bounds are for intermediate constructions.

<a id="part-sublinear-gluing-by-ordered-cuts-of-ordered-cutoffs-for-an-arbitrary-density"></a>

#### (ii) Ordered cutoffs for an arbitrary density

Call a nonnegative density $\sigma$ on the $x$-disk admissible at cost $K$ if

$$
v\sigma(x)\le K,\qquad \int_{S_I}\sigma\,dA\le K|I|,
   \qquad v=1-|x| ,
$$

 where $I$ ranges over circle arcs in turns including the whole circle, $S_I$ is the tent of depth $|I|$, and $dA$ is ordinary area. Bounds on densities are understood almost everywhere with representatives chosen accordingly.

Suppose $\sigma$ satisfies the **pointwise** test at cost one and the **tent** test at cost $M\ge1$. For any integer $n\ge\max(2,M)$ there are locally Lipschitz functions $0\le\chi_i\le1,\ 0\le i\le n$, such that

<a id="equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density"></a>

$$
\begin{gathered}
 \chi_0=1,\qquad \chi_n=0,\qquad
                         (1-\chi_i)\chi_j=0\quad(i<j),\\
 |\nabla\chi_i|,\qquad
              (\chi_{i-1}-\chi_i)\sigma\quad(1\le i\le n)
 \quad\text{are individually admissible at absolute cost}.
 \end{gathered}
\tag{41.2.35}
$$

 In particular the differences are nonnegative. The cutoffs can switch order of traversal many times along a radius. The displayed nesting is at each point of the disk.

**Construction.** On $0<v<1/2$ write $x=(1-v)e^{2\pi i u}$ and write $\sigma(u,v)$ in these coordinates. Here $du\,dv$ and $dA$ are comparable. Fix a smooth nonnegative mollifier of mass one supported on $(-1/8,1/8)$ and let $k_v$ be its dilation to scale $v$ on the circle. Define

<a id="equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density-2"></a>

$$
\begin{aligned}
   q(u,v)&=(k_v*\sigma(\cdot,v))(u),\qquad
   q^+(u,v)=v^{-1}\int_{|w-u|\le v/8}\sigma(w,v)\,dw,\\
   R(u,v)&=\int_v^{1/2}q(u,t)\,dt .
 \end{aligned}
\tag{41.2.36}
$$

 Distances in $u$ are circular. Set $R=0$ for $v\ge1/2$. Thus $R$ is locally Lipschitz and

$$
0\le q\le1/v,\quad
 q+v|\partial_u q|\le C q^+\le C'/v,\quad
 |\partial_uR(u,v)|\le C\int_v^{1/2}q^+(u,t)\,\frac{dt}{t}\le C'/v,
 \quad \partial_v R=-q
$$

 on the outer annulus, using almost-everywhere derivatives. For each $u$ the rank $R$ increases weakly towards the circle.

Let $d_n(s)=\operatorname{dist}(s,2n\mathbb Z)\in[0,n]$. For $0\le b\le n,\ h\ge1$, write

$$
E(b,h)=\{(u,v):|d_n(R(u,v))-b|\le h\}.
$$

 The following bounds are uniform in $b,n$:

<a id="equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density-3"></a>

$$
\int_{S_I\cap E(b,h)}
       (\sigma+|\nabla R|)\,dA\le C(h+1)|I| .
\tag{41.2.37}
$$

First prove this for $q$ on the outer annulus. Fix $u\in I$, $l=|I|,\ l'=\min(l,1/2)$. The variation of $R(u,\cdot)$ on $0<v<l'$ is $V(u)=\int_0^{l'}q(u,v)\,dv$, finite for almost every $u$. Changing variable to $R$ against $q\,dv$ gives at most $4h(1+V(u)/(2n))$ on the indicated set since a period of length $2n$ has allowed length at most $4h$. This substitution also follows by integrating the derivative of a primitive of the periodic indicator, first away from the boundary. By convolution and the tent bound on an arc enlarged by $l/8$ on each side, $\int_I V\le C M l$. Since $M\le n$, the claimed integral follows.

The same estimate holds for $\sigma$ and $q^+$ there. For $\sigma$, distribute its mass at $(w,v)$ by $k_v(u-w)\,du$. On the support of the distribution, $|R(w,v)-R(u,v)|\le C$ by the angular derivative bound. The function $d_n$ is 1-Lipschitz. Thus mass from the specified set is counted in $q$ on the enlarged arc with $h$ increased by an absolute constant. For $q^+$ integrate first in $u$ and use the same argument back to $\sigma$, the convolution kernel having bounded mass. Enlargements may use the whole circle. The case of $\sigma$ in $v\ge1/2$ costs an absolute constant when $l\ge1/2$ by the pointwise bound.

It remains to bound the angular derivative of $R$. In [(41.2.36)](#equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density-2) the part of its derivative bound from $t>l'$ contributes $O(l)$ after integration, by $q^+\le C/t$. For $v\le t\le l'$, group by $2^{-k-1}t<v\le 2^{-k}t,\ k\ge0$. At those depths

$$
0\le R(u,v)-R(u,t)\le(k+1)\log 2 .
$$

 Thus if $v$ qualifies, $t$ qualifies for $E(b,h+(k+1)\log 2)$. Interchanging the integrations gives at most

$$
C\sum_{k\ge0}2^{-k}
          \int_I\int_0^{l'}\mathbf1_{E(b,h+(k+1)\log 2)}(u,t)
                                   q^+(u,t)\,dt\,du
               \le C'(h+1)l .
$$

 The factor comes from the length in $v$ divided by $t$. This proves [(41.2.37)](#equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density-3).

Finally fix a smooth increasing cutoff $\psi$ in $[0,1]$, zero on $(-\infty,-1/4]$ and one on $[1/4,\infty)$. For $0<i<n$ use

$$
\chi_i=\psi(d_n(R)-i) .
$$

 With the prescribed constant endpoints, the strict ordered products in [(41.2.35)](#equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density) vanish. The gradients are bounded by $C|\nabla R|$ where $|d_n(R)-i|\le1/4$. Each difference is supported in $E(i,2)$, including both ends. Equations [(41.2.36)](#equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density-2)–[(41.2.37)](#equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density-3) prove [(41.2.35)](#equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density).

<a id="part-sublinear-gluing-by-ordered-cuts-of-analytic-masks-and-strictly-ordered-products"></a>

#### (iii) Analytic masks and strictly ordered products

Use the disk kernel and Borel inverse of [Proposition 30.7.5(ii)](cyclic-and-branched-covers.md#part-uniform-graph-differences-with-one-critical-disk-estimates). Precisely, $V(a,y)$ is bounded by $C_{m,\delta}$, Borel in $a$ and holomorphic in $y$, with $F(a,y)V(a,y)=1$, by disk inversion and freezing on a countable cover of the $a$-disk. For a density $\tau$ admissible at cost $K$, write

$$
\mathcal J_\tau D=\int_{\mathbb D} K_\tau(x,a)D(a,x,y)\,dA(a).
$$

 Use [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized) and [(19.1.20)](adaptive-disk-observations.md#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices). For Borel data bounded by $C_0\tau(a)$, holomorphic in $x,y$ and any other output parameters, this is continuous in the open domain with norm at most $C C_0 K$, holomorphic in parameters other than $x$, and has distributional $\bar\partial_x$ derivative $D(x,x,y)$. We use only the parameter $x$ itself in the kernel. All densities are locally bounded. The estimates also hold for Euclidean output by the absolute integral bound.

Use [(41.2.35)](#equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density), take $\tau_i=|\nabla\chi_i|$ and set

$$
U_i=\mathcal J_{\tau_i}[V(a,y)\bar\partial\chi_i(a)],
            \qquad p_i=\chi_i-FU_i .
$$

 Use $U_0=U_n=0$. Since $F\bar\partial_x U_i=\bar\partial\chi_i$, these $p_i$ are bounded holomorphic, $p_0=1,\ p_n=0$, and

<a id="equation-sublinear-gluing-by-ordered-cuts-of-a-analytic-masks-and-strictly-ordered-products"></a>

$$
|2p_i-1|\le S_0,\qquad \|U_i\|_\infty\le C_{m,\delta},
          \qquad S_0=1+2C_{m,\delta}.
\tag{41.2.38}
$$

 Here $C_{m,\delta}$ in $S_0$ can be taken to be the absolute cost constant of [(41.2.35)](#equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density) times the absolute Jones kernel constant times the disk inverse bound.

For $i<j$ the exact pointwise identity

$$
p_j(1-p_i)=F A_{ij},\qquad
       A_{ij}=\chi_j U_i-(1-p_i)U_j
$$

 uses $\chi_j(1-\chi_i)=0$. The derivative $u=\bar\partial_x A_{ij}$ is bounded by $C_{m,\delta}(\tau_i+\tau_j)$ by the product rule. This expression only multiplies a Jones primitive by a locally Lipschitz or holomorphic function, so the product rule follows by local approximation of the Lipschitz factor or mollification of the primitive. Moreover $Fu=0$. Take measurable representatives holomorphic in $y$ by the explicit derivative formulas. Correct $A_{ij}$ by subtracting the Jones integral at density $\tau_i+\tau_j$ with data

$$
(F(x,y)V(a,y))u(a,y)-V(a,y)(F(x,y)u(a,y)).
$$

 They have zero pairing with $F(x,y)$ and agree with $u$ when $a=x$, almost everywhere. Here and in [Lemma 41.2.4(v)](#part-sublinear-gluing-by-ordered-cuts-of-sublinear-correction-of-smooth-data) a common exceptional null set in $a$ can be used by testing a countable dense set of the other variables and using holomorphy. This yields

<a id="equation-sublinear-gluing-by-ordered-cuts-of-a-analytic-masks-and-strictly-ordered-products-2"></a>

$$
p_j(1-p_i)=F W_{ij},\qquad W_{ij}\in H^\infty(\mathbb D^2)^m,
       \quad\|W_{ij}\|_\infty\le C_{m,\delta}\quad(i<j).
\tag{41.2.39}
$$

 There is no assertion about $p_i(1-p_i)$. A transition region of $\chi_i$ could extend through many scales where $\sigma$ is small.

<a id="part-sublinear-gluing-by-ordered-cuts-of-leaving-out-the-nearest-two-indices"></a>

#### (iv) Leaving out the nearest two indices

Take any bounded holomorphic list as in [(41.2.38)](#equation-sublinear-gluing-by-ordered-cuts-of-a-analytic-masks-and-strictly-ordered-products)–[(41.2.39)](#equation-sublinear-gluing-by-ordered-cuts-of-a-analytic-masks-and-strictly-ordered-products-2), with the same bounds. For

<a id="equation-sublinear-gluing-by-ordered-cuts-of-a-leaving-out-the-nearest-two-indices"></a>

$$
1-\frac4\pi\arctan(1/S_0)<\gamma<1
\tag{41.2.40}
$$

 and a sufficiently large fixed integer $N$ depending on $S_0,\gamma$, if $n=N^r,\ r\ge1$, then

<a id="equation-sublinear-gluing-by-ordered-cuts-of-a-leaving-out-the-nearest-two-indices-2"></a>

$$
1=F W+\sum_{j=1}^n g_j(p_{j-1}-p_j),\qquad
     \|W\|_\infty+\sup_{x,y}\sum_j|g_j(x,y)|\le C_{m,\delta,\gamma}n^\gamma .
\tag{41.2.41}
$$

 The outputs here are bounded holomorphic. We give the change to [(26.1.24)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights)–[(26.1.27)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-recursion-for-the-two-division-estimates).

For a strictly increasing subsequence of $N+1$ indices, denote its values in order by $z_0,\ldots,z_N$, extending by the fixed value $1$ at indices $i<0$ and $0$ at indices $i>N$. This convention is used even at an internal recursive node. Take $S>S_0$, put

$$
b(z)=\frac4\pi\arctan((2z-1)/S),\qquad
                    a=\frac4\pi\arctan(1/S).
$$

 Then $|\Re b|\le1$ on $|2z-1|\le S_0$ by the branch of arctangent at zero, and $b(1)=a,\ b(0)=-a$. For $1\le j\le N$, $0<\lambda<1/2$, set

<a id="equation-sublinear-gluing-by-ordered-cuts-of-a-leaving-out-the-nearest-two-indices-3"></a>

$$
h_j=\exp\left(\lambda\sum_{\ell=2}^N
          \frac{b(z_{j-\ell})-b(z_{j+\ell-1})-2a}{\ell}\right).
\tag{41.2.42}
$$

 The sum starts at **two**. Apply [(26.1.23)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-the-discrete-exponential-estimate) to the real numbers $\Re b(z_i)$. The proof there works unchanged for this extension. Indeed use the indicated real numbers on the intervals centered at the integers $1-N,\ldots,2N-1$, with zero outside their union. The support length, bound one, and principal-value comparison with the discrete sum are unchanged. Equivalently, in the upper half-plane the Cauchy integral $V(z)=\int u(t)/(z-t)\,dt$ of this step function has $|\Im V|\le\pi,\ |V(\mathrm i N)|\le3$. The positive harmonic function $\Re e^{\lambda V}$ dominates $\cos(\pi\lambda)e^{\lambda\Re V}$. Its boundary Poisson integral at $\mathrm i N$ is at most its value there by Fatou, with density at least $c/N$ on $[0,N]$. On each $[j-9/10,j-3/4]$ the boundary real part of $V$ differs from the discrete sum before normalization, including $\ell=1$, by $O(1)$. The nearest intervals have bounded principal values there, the paired coefficients have errors $O(\ell^{-2})$ for $\ell\ge2$, and all unpaired intervals have distance comparable to $N$ or larger. This proves the same exponential estimate. Omitting $\ell=1$ changes the real sum by at most four, including its normalization. Therefore

$$
\sum_{j=1}^N |h_j|\le P=C_\lambda N^{1-2\lambda a},
                    \qquad C_\lambda\ge1 .
$$

 Choose $S$ close enough to $S_0$, then $\lambda$ close enough to $1/2$ that $1-2\lambda a<\gamma$, then $N\ge3$ so large that $1<P<N^\gamma$.

At the ordered vertex $z_i=1$ for $i<j$ and $z_i=0$ otherwise, $h_j=1$. For every $j$, including $j=1,N$ by the fixed extension, $h_j$ is independent of $z_{j-1}$ and $z_j$. Telescope $1-h_j$ from this vertex to the actual values one index at a time. The coefficients are bounded holomorphic divided differences, by integration of first derivatives along segments in the fixed product of disks. Each left factor $1-z_i$, $i\le j-2$, multiplied by $z_{j-1}-z_j$ is a difference of two strictly ordered products as in [(41.2.39)](#equation-sublinear-gluing-by-ordered-cuts-of-a-analytic-masks-and-strictly-ordered-products-2). Each right factor $z_i,\ i\ge j+1$, works by writing the difference as $(1-z_j)-(1-z_{j-1})$.

This gives

$$
z_0-z_N=\sum_{j=1}^N h_j(z_{j-1}-z_j)+F W',
                  \qquad \|W'\|_\infty\le C_{m,\delta,S,\lambda,N}
$$

 for every selected subsequence.

Apply this at the endpoints of the $N$ equal subintervals of $[0,n]$, then recursively inside them. At depth $k$ the sum of the absolute values of the path weights is at most $P^k$ pointwise. Weighting each internal correction by its path thus costs at most a constant times $\sum_{k<r}P^k$, and the leaf weights at most $P^r$. This proves [(41.2.41)](#equation-sublinear-gluing-by-ordered-cuts-of-a-leaving-out-the-nearest-two-indices-2). Taking the exact power $N^r$ in [(41.2.35)](#equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density) avoids repeated indices.

<a id="part-sublinear-gluing-by-ordered-cuts-of-sublinear-correction-of-smooth-data"></a>

#### (v) Sublinear correction of smooth data

Here is the precise gluing statement. Work first in the open disks. Suppose $f$ is bounded holomorphic and $G_0(x,y),D_0(x,y,z)$ are bounded, locally smooth in $x$ and holomorphic in the other variables. Assume

$$
FG_0=f+D_0(x,y,B(x)),\qquad D_0(x,y,t(y))=0 .
$$

 Let $A_0>0,\ M\ge1$, and let the three supremum norms be at most $A_0$. For a density $\sigma$ as in [Lemma 41.2.4(ii)](#part-sublinear-gluing-by-ordered-cuts-of-ordered-cutoffs-for-an-arbitrary-density) assume

<a id="equation-sublinear-gluing-by-ordered-cuts-of-a-sublinear-correction-of-smooth-data"></a>

$$
|\bar\partial_xG_0(x,y)|+|\bar\partial_xD_0(x,y,z)|
                                      \le A_0\sigma(x) .
\tag{41.2.43}
$$

 To cover constant unimodular $t$ and obtain algebra outputs, suppose also that $D_0$ and its indicated derivative have the same bounds on $|z|<1+c_{\rm inst}$ with $A_0$ replaced by an instance-dependent finite bound and $c_{\rm inst}>0$ allowed to depend on the instance. The extension is still holomorphic in the other variables and locally smooth in $x$. Then for any $\gamma$ as in [(41.2.40)](#equation-sublinear-gluing-by-ordered-cuts-of-a-leaving-out-the-nearest-two-indices) there are bounded holomorphic $G,H$ with

<a id="equation-sublinear-gluing-by-ordered-cuts-of-a-sublinear-correction-of-smooth-data-2"></a>

$$
f=FG+H(x,y,t(y))-H(x,y,B(x)),\qquad
       \|G\|_\infty+\|H\|_\infty\le C_{m,\delta,\gamma}A_0 M^\gamma .
\tag{41.2.44}
$$

 The last-variable continuation with an instance-dependent bound persists. For $f\in A$ there are algebra outputs as in [(41.2.34)](#equation-sublinear-gluing-by-ordered-cuts-of-a-graph-bound) with the estimate [(41.2.44)](#equation-sublinear-gluing-by-ordered-cuts-of-a-sublinear-correction-of-smooth-data-2) after increasing the constant. The norm in these estimates uses just the unit disks.

Take the least $n=N^r$, $r\ge1$, with $n\ge M$, so $n\le NM$. Use [(41.2.35)](#equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density), [(41.2.38)](#equation-sublinear-gluing-by-ordered-cuts-of-a-analytic-masks-and-strictly-ordered-products) and put $b_i=\chi_{i-1}-\chi_i$ for $1\le i\le n$. Each adjacent difference has a preliminary pair

$$
Y_i=b_iG_0-f(U_{i-1}-U_i),\qquad Z_i=b_iD_0 ,
$$

 of norm at most $C_{m,\delta}A_0$. Direct substitution gives

$$
F Y_i=f(p_{i-1}-p_i)+Z_i(x,y,B(x)),\qquad Z_i(x,y,t(y))=0 .
$$

 Its derivatives $u=\bar\partial_x Y_i,\ d=\bar\partial_x Z_i$ are bounded by $C_{m,\delta}A_0$ times the density

$$
\tau=b_i\sigma+\tau_{i-1}+\tau_i
$$

 admissible at absolute cost by [(41.2.35)](#equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density). Indeed $U_i$ has derivative $V\bar\partial\chi_i$ and $f$ is holomorphic. Thus $Fu=d(x,y,B(x))$ and $d(x,y,t(y))=0$ almost everywhere.

Use [(30.7.55)](cyclic-and-branched-covers.md#equation-uniform-graph-differences-with-one-critical-factor-global-correction-and-algebra-approximation), suppressing $y$, with the two data

$$
\begin{aligned}
   \widetilde u(a,x)&=V(a)d(a,B(x))+
       (F(x)V(a))u(a)-V(a)(F(x)u(a)),\\
   \widetilde d(a,x,z)&=(F(x)V(a))d(a,z).
 \end{aligned}
$$

 These are holomorphic in the output variables at fixed $a$, agree with the derivatives at $a=x$ almost everywhere, and satisfy $F(x)\widetilde u(a,x)=\widetilde d(a,x,B(x))$, $\widetilde d(a,x,t)=0$. Their norms are at most $C_{m,\delta}A_0\tau(a)$. Subtract the respective integrals $\mathcal J_\tau$ from $Y_i,Z_i$. This gives holomorphic $G_i,H_i$ with

$$
f(p_{i-1}-p_i)=FG_i+H_i(x,y,t(y))-H_i(x,y,B(x)),
            \qquad \|G_i\|_\infty+\|H_i\|_\infty\le C_{m,\delta}A_0 .
$$

 For the continuation the derivative $d$ on the larger disk has an instance-dependent multiple of the same majorant. The integral kernel for the second datum is independent of $z$, so it preserves the claimed continuation.

Now multiply [(41.2.41)](#equation-sublinear-gluing-by-ordered-cuts-of-a-leaving-out-the-nearest-two-indices-2) by $f$ and take

$$
G=fW+\sum_i g_i G_i,\qquad
                    H=\sum_i g_i H_i .
$$

 The pointwise first-norm bound suffices in both sums, proving [(41.2.44)](#equation-sublinear-gluing-by-ordered-cuts-of-a-sublinear-correction-of-smooth-data-2) since $n\le NM$. No algebra approximation was used for the $p_i$, the products, or the individual bands.

When $f\in A$, dilate both outputs simultaneously in all variables by $\rho\uparrow1$. In the identity for $f(\rho x,\rho y)$, the compositions at $t(\rho y),B(\rho x)$ can be replaced by those at $\rho t(y),\rho B(x)$ with uniform error tending to zero, by the last-variable derivative bound from the continuation and uniform continuity of $B,t$. The same is true for replacing the dilations of $F,f$ by the originals. Approximate the dilated $H$ by a polynomial in the last variable with algebra coefficients. The remaining algebra error can be made so small that multiplying it by an individual algebra inverse of $F$ costs at most $A_0$. Such an inverse exists by the gap and the maximal ideal space of $A$. Add that correction to the column, and take the polynomial approximation error itself below $A_0$. This proves the asserted exact algebra version.

<a id="part-sublinear-gluing-by-ordered-cuts-of-application-checks-and-remaining-issue"></a>

#### (vi) Application, checks and remaining issue

Apply [Proposition 41.1.4(v)](#part-projective-evaluation-and-the-cost-of-improving-the-upper-bound-for-scalar-graph-division)–[Proposition 41.1.4(vi)](#part-projective-evaluation-and-the-cost-of-injective-charts-and-completion-of) through its construction of the local pairs, before its final correction. The following are precisely the inputs used.

- There is a finite smooth partition $(\omega_i)$ in $x$ with

  $$
  \sum_i|\nabla\omega_i|\le C_{m,\delta}/v,\qquad
         \int_{S_I} L_B^p\sum_i|\nabla\omega_i|\,dA
                                       \le (C_{m,\delta}/p)|I|.
  $$

   The second estimate is [(41.1.50)](#equation-projective-evaluation-and-the-cost-of-graph-injective-charts-and-completion-of) after the cutoff change there. For the first, smoothing at radius $c v$ gives this bound on the summed derivatives by integrating the absolute derivative of the common mollifier against the original partition. The radial cutoff strips, the refined grids in a bad box of comparable depth and the outer grid at mesh $c\tau_0$ for $v\le2\tau_0$ also give this pointwise bound. Overlap is bounded, and taking the cutoff of each label and renormalizing preserves the estimate by the positive lower bound one on the denominator. The pointwise constant is independent of $p$.

- On a neighborhood of each support in the open disk, times the remaining disks, the bounded holomorphic pairs $(X_i,D_i)$ there satisfy $FX_i=1+D_i(x,y,B(x)),\ D_i(x,y,t(y))=0$ with bounds $C_{m,\delta}$. Each $D_i$ has bounded continuation in the last variable to a larger disk for this instance. These are the transported chart construction of [(30.7.51)](cyclic-and-branched-covers.md#equation-uniform-graph-differences-with-one-critical-factor-a-local-graph-solution-retaining-the)–[(30.7.54)](cyclic-and-branched-covers.md#equation-uniform-graph-differences-with-one-critical-factor-a-local-graph-solution-retaining-the-4) checked in [Proposition 41.1.4(vi)](#part-projective-evaluation-and-the-cost-of-injective-charts-and-completion-of) and the frozen inverses with $D_i=0$. The chart argument includes constant unimodular $t$.

Set $G_0=f\sum_i\omega_i X_i,\ D_0=f\sum_i\omega_i D_i$, using zero extension of the cutoff products. Their derivatives in [(41.2.43)](#equation-sublinear-gluing-by-ordered-cuts-of-a-sublinear-correction-of-smooth-data) cost at most $C_{m,\delta} L_B^p\sum_i|\nabla\omega_i|$ since $f$ is holomorphic and has the prescribed majorant. The same inequality holds on a common larger disk for $D_0$ with an instance-dependent constant by finiteness. Thus take $\sigma=L_B^p\sum_i|\nabla\omega_i|/C_1$ with $C_1\ge1$ fixed by the pointwise estimate, $A_0=C_{m,\delta}$ sufficiently large and $M=C'_{m,\delta}/p\ge1$. All requirements of [(41.2.44)](#equation-sublinear-gluing-by-ordered-cuts-of-a-sublinear-correction-of-smooth-data-2) hold. Fix any one $\gamma$ from [(41.2.40)](#equation-sublinear-gluing-by-ordered-cuts-of-a-leaving-out-the-nearest-two-indices) before $p,B,t,F$. This proves [(41.2.34)](#equation-sublinear-gluing-by-ordered-cuts-of-a-graph-bound).

As in [Proposition 30.7.5(viii)](cyclic-and-branched-covers.md#part-uniform-graph-differences-with-one-critical-consequences-and-limits) the same improved cost is available in the angular decomposition, by applying [(9.6.21)](curves-graphs-and-singular-inner-functions.md#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay) to the polynomial in the last variable. For the commuting matrix inverse with $f=1$, evaluation at the finite-cover contraction $W(y)=S_B(t(y))$ annihilates the difference by $B(W)=tI$. Complete contractivity at each $y$ bounds the column and all blocks commute with $W$. The resulting bound $C M_B^\gamma$ can be combined by taking the smaller with the independent degree bound of [(30.7.58)](cyclic-and-branched-covers.md#equation-uniform-graph-differences-with-one-critical-factor-consequences-and-limits-3).

**Checks and limit.** In [(41.2.35)](#equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density), a cut need not have its whole transition region covered by a family of bounded packing. For example a radial density can vanish for a very long logarithmic interval after reaching a transition value. This is why both omission of the nearest term and the fixed extension outside every recursive list in [(41.2.42)](#equation-sublinear-gluing-by-ordered-cuts-of-a-leaving-out-the-nearest-two-indices-3) matter. Also one cannot infer a uniformly bounded number of bands by eliminating rare long paths. For $\sigma=v^{-1}$ on $e^{-k}/2<v<1/2$ and zero elsewhere, the pointwise cost is one and its total integral is comparable to $k$. Any nonnegative partition with each weighted density of bounded tent cost needs at least $c k$ members by summing the whole-disk tests. This last example checks the density lemma alone and gives no lower bound on division.

For $B=x^d$ one has $\inf L_B=1/d$ by the geometric series formula. Even at $t=0$ the resulting bound for the constant target grows like a positive power of $1+\log d$. No strictness or uniform division for the unrestricted class follows. One possibility is to improve the analytic weights for the particular lists $p_i=\chi_i-FU_i$ of [(41.2.38)](#equation-sublinear-gluing-by-ordered-cuts-of-a-analytic-masks-and-strictly-ordered-products). At present the estimate on their joint range in [(41.2.42)](#equation-sublinear-gluing-by-ordered-cuts-of-a-leaving-out-the-nearest-two-indices-3) uses only the individual norm bounds, and [(41.2.39)](#equation-sublinear-gluing-by-ordered-cuts-of-a-analytic-masks-and-strictly-ordered-products-2) is used only for the error terms.

<a id="part-sublinear-gluing-by-ordered-cuts-of-conditional-refinement-at-the-non-strict-endpoint"></a>

#### (vii) Conditional refinement at the non-strict endpoint

Assume now $s=S_z(m,\delta)\le1$ in [§11.1(i)](semigroup-curves-and-concentrated-measures.md#subsection-reduction-to-moving-fibers-which-estimate-would-solve-the-problem). Then [(41.2.34)](#equation-sublinear-gluing-by-ordered-cuts-of-a-graph-bound) holds for **every** $\gamma>0$ with a constant depending on $m,\delta,\gamma$. More generally the same improvement holds in [(41.2.44)](#equation-sublinear-gluing-by-ordered-cuts-of-a-sublinear-correction-of-smooth-data-2). It suffices to consider $0<\gamma<1$.

The new point is that the list in [Lemma 41.2.4(iii)](#part-sublinear-gluing-by-ordered-cuts-of-analytic-masks-and-strictly-ordered-products) can be replaced by one with

<a id="equation-sublinear-gluing-by-ordered-cuts-of-a-conditional-refinement-at-the-non-strict"></a>

$$
|2p_i-1|\le 1+\epsilon
\tag{41.2.45}
$$

 for any fixed $\epsilon>0$, retaining the lifts and derivatives at costs depending also on $\epsilon$. In particular the exponent in [(41.2.40)](#equation-sublinear-gluing-by-ordered-cuts-of-a-leaving-out-the-nearest-two-indices) can be chosen arbitrarily small. This uses the mixed estimate of [(19.3.2)](adaptive-disk-observations.md#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-map-2) and the quotient of [(36.4.44)](normal-actions-at-the-slice-threshold.md#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action). We include the regularity and representation needed to apply those results.

**Minor changes to the cutoffs.** First truncate the input to [(41.2.36)](#equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density-2) to $\sigma_\eta=\mathbf1_{\{v\ge\eta\}}\sigma$, $0<\eta<1/4$. For these cutoffs apply [(41.2.35)](#equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density) with $\sigma_\eta$ only. There is no assertion of a uniform tent bound per band on the omitted part. The resulting $R$ is Lipschitz on the closed disk, since the angular derivative bound is now $C/\max(v,\eta)$. Write $\chi_i^0$ for the resulting cutoffs of [Lemma 41.2.4(ii)](#part-sublinear-gluing-by-ordered-cuts-of-ordered-cutoffs-for-an-arbitrary-density). Smooth each of them with a fixed smooth probability bump $j$ in the unit disk, setting

$$
\chi_i(x)=\int\chi_i^0(x+\lambda(1-|x|^2)w)\,j(w)\,dA(w)
$$

 for a small absolute $\lambda<1/16$. The change in $d_n(R)$ from the center to every sampled point is less than $1/16$ by the pointwise gradient estimate on $R$, on choosing $\lambda$ small. Thus the transition of each inner label stays within $5/16$ of its own level, so strict nesting and the support bound $E(i,2)$ for differences persist. The functions are Lipschitz on the closed disk, with an individual constant, and

<a id="equation-sublinear-gluing-by-ordered-cuts-of-a-conditional-refinement-at-the-non-strict-2"></a>

$$
|\nabla\chi_i(x)|\le
          C v^{-2}\int_{|w-x|<2\lambda v}|\nabla\chi_i^0(w)|\,dA(w).
\tag{41.2.46}
$$

 Indeed differentiate the sampled argument with bounded Jacobian and change variables, using Lipschitz regularity or smooth approximation. This bound preserves absolute admissibility by comparable depths and Fubini on a fixed enlargement of each tent. These $\chi_i$ therefore still have [(41.2.35)](#equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density).

Choose $V(a,y)$ in the disk algebra in $y$ for every $a$ with the same type of bound. Each frozen disk inverse can be dilated and divided by its pairing, using uniform continuity of that individual disk row and taking dilation close enough. On a finite cover of the closed $a$-disk take the first frozen choice divided by its new pairing with the row at $a$. The Jones integrals for $U_i$ in [Lemma 41.2.4(iii)](#part-sublinear-gluing-by-ordered-cuts-of-analytic-masks-and-strictly-ordered-products) are then continuous on the closed bidisk, using the individual boundedness of $\tau_i$. As in [Theorem 30.7.7(iii)](cyclic-and-branched-covers.md#part-one-regular-side-at-each-blaschke-a-gluing-lemma-for-graph-equations), the kernel formula [(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized) is bounded by $C/|x-a|$ and continuous in $x$ off $a$ up to the circle. Indeed the real exponential is bounded above by the Carleson test at $a$, and the exponent integral with bounded density is continuous by deleting a small disk at the boundary point, using $|1-x\bar\xi|\ge|x-\xi|$. The same deletion proves continuity of the final integral by dominated convergence off that disk, also when $y$ varies. Thus the $p_i$ from [Lemma 41.2.4(iii)](#part-sublinear-gluing-by-ordered-cuts-of-analytic-masks-and-strictly-ordered-products) are now in $A$.

**Mixed representation of the primitives.** In any sequence of these constructions choose one index $i$ at each instance. Suppress both indices and write $U,\chi,\chi^0,p$ for the data. Use $s'$ for the independent disk point replacing $x$ in $U$. For every fixed tolerance, $U(s',y)$ can be uniformly approximated on the closed bidisk within that tolerance by

<a id="equation-sublinear-gluing-by-ordered-cuts-of-a-conditional-refinement-at-the-non-strict-3"></a>

$$
H(s',y)\overline{b(s')},
 \qquad H\ \text{an algebra matrix},\quad b\ \text{a disk algebra column},
\tag{41.2.47}
$$

 with operator and Euclidean bounds fixed before varying the instance. The column length may vary. We detail the adaptation of [Proposition 36.4.7(iv)](normal-actions-at-the-slice-threshold.md#part-mixed-disk-functions-and-analytic-lifts-mixed-approximation-of-the-square-roots-of-a-disk-partition) and [Proposition 19.3.4(iii)](adaptive-disk-observations.md#part-local-graph-cancellation-and-extension-on-local-cutoffs-and-the-graph-factor)–[Proposition 19.3.4(iv)](adaptive-disk-observations.md#part-local-graph-cancellation-and-extension-on-uniform-approximation-preserving-the-zero-graph). Only the derivative $\bar\partial_{s'} U=V(s',y)\bar\partial\chi(s')$ is needed.

Use the Whitney mesh of [Proposition 36.4.7(iv)](normal-actions-at-the-slice-threshold.md#part-mixed-disk-functions-and-analytic-lifts-mixed-approximation-of-the-square-roots-of-a-disk-partition) with centers $a_j$, depths $y_j=1-|a_j|$, cells inside $|s'-a_j|\le y_j/16$ and disks $Q_j=\{|s'-a_j|\le y_j/2\}$ of bounded overlap. This is a disjoint grid up to null sets, of mesh a small fixed fraction of depth on each dyadic annulus, with a finite central mesh. Set

$$
\alpha_j=y_j^{-1}\int_{Q_j}|\nabla\chi^0|\,dA .
$$

 Then $|\bar\partial_{s'}U|\le C_{m,\delta}\alpha_j/y_j$ on cell $j$ by [(41.2.46)](#equation-sublinear-gluing-by-ordered-cuts-of-a-conditional-refinement-at-the-non-strict-2). The point masses $\sum_j\alpha_j(1-|a_j|^2)\delta_{a_j}$ have bounded Carleson box constant by bounded overlap and [(41.2.35)](#equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density) on enlarged tents. Retain finitely many cells to a sufficiently small depth. The Cauchy potential $W_0(s',y)$ of the derivative on the omitted collar has arbitrarily small uniform norm at this individual instance, since the derivative is bounded and the integral of $1/|s'-w|$ over area $a$ is $O(\sqrt a)$, by splitting at radius $\sqrt a$. It is continuous up to the boundary and holomorphic in $y$ by the same deletion argument. Omit zero weights.

By [(36.4.4)](normal-actions-at-the-slice-threshold.md#equation-damped-analytic-peaks-and-a-dichotomy-for-a-bounded-analytic-row-for-packed) in the form of [(36.4.65)](normal-actions-at-the-slice-threshold.md#equation-mixed-disk-functions-and-analytic-lifts-of-mixed-approximation-of-the-square-roots-3), for the retained cells there are disk algebra functions $e_j$ satisfying

$$
|e_j|\le2,\qquad \sum_j\alpha_j |e_j|^2\le C,\qquad
                       |e_j|\ge c>0\ \text{on cell }j .
$$

 Use $w_j(s')=(s'-a_j)/(1-\bar a_j s')$, $s_j=w_j^{-1}$. In the transformed cell put

$$
g_j(w,y)=
    \frac{(\bar\partial_{s'}U)(s_j(w),y)\overline{s_j'(w)}}
                      {\alpha_j e_j(s_j(w))^4}
$$

 and extend by zero. Since $|s_j'|\le C y_j$ on these fixed compact subdisks, the densities are uniformly bounded. Their Cauchy potentials $W_j(w,y)=\pi^{-1}\int g_j(v,y)/(w-v)\,dA(v)$ are bounded with a common modulus $Ch\log(e/h)$ in $w$ on $[-1,1]^2$ for distances $h\le1/2$, by splitting the integral at distance $2h$. For each $w$ they are in the disk algebra in $y$, by domination and the explicit derivative. We have

$$
U(s',y)-W_0(s',y)-\sum_j\alpha_j e_j(s')^4 W_j(w_j(s'),y)
                       \in A^m
$$

 with uniform bound, by cancellation of the derivatives on the cells and the sum of squared peak bounds. The chain derivative $\overline{w_j'(s')}$ cancels $\overline{s_j'(w_j(s'))}$.

On the square approximate the $W_j$ at common accuracy by polynomials in $w,\bar w$ of common bounded degree and bounded disk algebra coefficients in $y$, using tensor Bernstein polynomials and the common modulus. The error after summation is uniformly controlled by $\sum\alpha_j|e_j|^4\le4C$. In each summand insert $1-(1-|e_j|^2/4)^L$ with fixed $L$ sufficiently large. This costs $O(1/L)$ for fixed polynomial bounds by $\sup_{0\le u\le4}u(1-u/4)^L\le4/(L+1)$. Expanding now gives, up to constants, terms

$$
\sum_j
      \big(\sqrt{\alpha_j}\,e_j^{4+k} w_j^a c_j(y)\big)
                   \overline{\big(\sqrt{\alpha_j}\,e_j^k w_j^b\big)}
                     \qquad(k\ge1)
$$

 with bounded vector coefficients $c_j$. The first factor gives matrix columns of bounded summed squared norms and the second a bounded column by the same peak estimate. Concatenate these finitely many terms and the analytic remainder, omitting the small $W_0$. This proves [(41.2.47)](#equation-sublinear-gluing-by-ordered-cuts-of-a-conditional-refinement-at-the-non-strict-3) with the required order of uniformity.

<a id="part-sublinear-gluing-by-ordered-cuts-of-sharp-recentering-and-its-limitation"></a>

#### (viii) Sharp recentering and its limitation

For clarity, use $\mathcal Q=\ell^\infty(A)/\overline{F\ell^\infty(A^m)}$ on the chosen sequence. The normalized disk parameters $\beta_c(x)=(x-c)/(1-\bar c x)$ act unitarily on the singular spaces of [Proposition 36.4.6(i)](normal-actions-at-the-slice-threshold.md#part-universal-analytic-lifts-of-normal-adjoints-quotient-and-all-law-action). Indeed $s\le1$, coordinate interchange and disk automorphisms give

$$
1=F X+\beta_c(x)Y,\quad
                \|Y\|_\infty\le1+\xi,\quad
                \|X\|_\infty\le K_\xi
$$

 for every fixed $\xi>0$, uniformly in $c,F$. Divide the residual by the inner parameter using the torus norm. On the singular spaces the adjoint action of $FX$ vanishes, so the action of $\beta_c(x)$ is an invertible contraction with inverse norm at most $1+\xi$ for every $\xi>0$. This holds for all regular laws and subsequences, as required by [Proposition 19.3.1](adaptive-disk-observations.md#proposition-a-sharp-mixed-calculus-with-arbitrary-analytic-dependence-on-the).

With [(41.2.47)](#equation-sublinear-gluing-by-ordered-cuts-of-a-conditional-refinement-at-the-non-strict-3) at tolerance $\eta>0$, the scalar mixed symbol

$$
2p(s',y)-1+2F(s',y)H(s',y)\overline{b(s')}
$$

 has supremum norm at most $1+2\eta$ on the independent variables $s',x,y$. Indeed replacing the mixed column by $U(s',y)$ gives $2\chi(s')-1$. Apply [(19.3.2)](adaptive-disk-observations.md#equation-a-sharp-mixed-calculus-with-arbitrary-analytic-the-map-2) with disk parameter $x$, appending the constant column entry for the analytic term. The second term of its analytic lift is a product by $F(x,y)$ of a bounded algebra column, since the sharp of $b$ has a bounded representative. The first term gives $[2p-1]$. By [(36.4.44)](normal-actions-at-the-slice-threshold.md#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action),

$$
\|[2p-1]\|_{\mathcal Q}\le1+2\eta .
$$

 Let $\eta$ decrease to zero, keeping the sequence fixed. For every $\epsilon>0$ there is therefore a common finite $K_\epsilon$ such that $p$ at any individual index of any list here admits $Y\in A^m$ with

$$
\|Y\|_\infty\le K_\epsilon,\qquad
                       \|2(p-FY)-1\|_\infty\le1+\epsilon .
$$

 Otherwise choose a sequence of violations at increasing integer budgets. The quotient inequality on this very sequence supplies a bounded array of columns with error below $1+\epsilon$, a contradiction after dividing the correcting array by two. The uniform bound for individual choices allows their simultaneous use on a list of any finite length.

**Removing the truncation.** For a fixed list, construct the smoothed cutoffs and their Jones primitives also without truncation. These satisfy the full [(41.2.35)](#equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density) by [(41.2.46)](#equation-sublinear-gluing-by-ordered-cuts-of-a-conditional-refinement-at-the-non-strict-2) in the open disk. Use a common choice of $V$ and denote the truncated constructions by superscript $\eta$. As $\eta\downarrow0$, the cutoffs $\chi_i^\eta$ are eventually identical to $\chi_i$ on each compact subdisk, by [(41.2.36)](#equation-sublinear-gluing-by-ordered-cuts-of-a-ordered-cutoffs-for-an-arbitrary-density-2) and the local smoothing. Therefore

$$
U_i^\eta+Y_i^\eta-U_i
$$

 is eventually holomorphic on that subdisk times the open $y$-disk, by cancellation of the two derivatives. The functions are uniformly bounded on the bidisk. By a diagonal Montel subsequence, common to the finite list, the limits are bounded holomorphic columns $Y_i$. Passing to the limit in the adjusted masks gives $|2(p_i-FY_i)-1|\le1+\epsilon$, now with the original smoothed, untruncated data. The column bound is at most $K_\epsilon+2C_{m,\delta}$.

Keep both endpoint masks fixed. At each other index replace $p_i$ by $p_i-FY_i$, $U_i$ by $U_i+Y_i$. The derivative of $U_i$ is unchanged, [(41.2.39)](#equation-sublinear-gluing-by-ordered-cuts-of-a-analytic-masks-and-strictly-ordered-products-2) follows again with a constant depending on $\epsilon$, and the adjacent differences in [Lemma 41.2.4(v)](#part-sublinear-gluing-by-ordered-cuts-of-sublinear-correction-of-smooth-data) have the same estimates with that dependence. Now choose $\epsilon$ so small that $1-(4/\pi)\arctan(1/(1+\epsilon))<\gamma$, and then $S,\lambda,N$ as in [Lemma 41.2.4(iv)](#part-sublinear-gluing-by-ordered-cuts-of-leaving-out-the-nearest-two-indices). This proves the conditional assertion of [Lemma 41.2.4(vii)](#part-sublinear-gluing-by-ordered-cuts-of-conditional-refinement-at-the-non-strict-endpoint).

The argument does not control $K_\epsilon$ as $\epsilon\downarrow0$, or the fixed branching size in [Lemma 41.2.4(iv)](#part-sublinear-gluing-by-ordered-cuts-of-leaving-out-the-nearest-two-indices) as $\gamma\downarrow0$. Thus even conditionally it gives no bounded-cost conclusion by letting the exponent tend to zero.

<a id="proposition-the-initial-jet-slope-and-two-resolvents"></a>

### Proposition 41.2.5. The initial jet slope and two resolvents (conditional)

We identify the initial slope of the cost in [Proposition 41.2.1](#proposition-one-derivative-on-the-base-bidisk) at an original law. We then bound the cost itself for small relative parameter, without interchanging that derivative with a limit of parents. At length three the leading upper coefficient is $1/4$. [Proposition 41.2.5(ix)](#part-the-initial-jet-slope-and-two-a-uniform-gain-at-every-relative-parameter) gives a separate gain uniform over all relative parameters, a strict factor in the two-slot cost and a bound for all finite ordered systems. The estimates on selected parents are necessary conditions under failure alone.

<a id="part-the-initial-jet-slope-and-two-notation-and-statements"></a>

#### (i) Notation and statements

For $F\in A^{1\times m}$ with $A=A(\mathbb D^2)$, $0<\delta'\le |F|\le1$ throughout the closed bidisk, use $M$ for its infimum algebra inverse norm and $\lambda=M^{-1}$. Define

$$
\begin{aligned}
 L(s)&=\inf_{FY=1,\ FV=sY^t}
                \big\|(|Y|^2+|V|^2)^{1/2}\big\|_\infty,\\
 R(u)&=L(\lambda\sqrt u)^2/M^2,\qquad u\ge0.
 \end{aligned}
$$

 Here $Y,V$ are algebra arrays with Euclidean norms, hence the Hilbert–Schmidt matrix norm. The symbol $\lambda$ always refers to $M$, even at a law attaining the paired cost. For any torus probability $\mu$, use second norms and first-argument linear inner products. Put

$$
\begin{gathered}
 X=\overline A^{L^2(\mu)},\quad Jv=P_X\bar v,\quad B=J^2,\quad
 T=M_F^*/\lambda,\qquad C=(T^*T)^{-1},\\
 x=T1,\qquad d=\|x\|^2-1 .
 \end{gathered}
$$

 The operators $B,C$ are positive contractions on $X$, extended entrywise. In fact $B=P_X P_{\bar X}|_X$, and $T^*T\ge I$ by testing algebra near-inverses. In particular $d\ge0$. On an original exact norming law, i.e. one attaining the inverse cost $M$ in second norm, $x=g$ is the normalized minimal column with $Fg=\lambda,\ |g|=1$. See [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects). For a positive contraction use

$$
f_\tau(t)=\frac{t}{1+\tau-t},\qquad \tau>0 .
$$

For each fixed row we prove

<a id="equation-the-initial-jet-slope-and-two-resolvents-notation-and-statements"></a>

$$
\boxed{\quad R'(0+)=
       \max_{\text{original exact laws}}\langle Cg,g\rangle .\quad}
\tag{41.2.48}
$$

 In particular $R'(0+)\ge\|Jg\|^2$ at every such law.

For the remaining results take the selected parents of [Proposition 40.1.7(i)](harmonic-metrics-and-kernel-projections.md#part-stability-under-analytic-row-perturbations-choosing-the-rows) for any failing class $m\ge2,\delta>0$, before pullback. They retain a closed bidisk gap $\delta-o(1)$. Put

$$
q=(1+\log M)(1+\log(1+\log M))^2,\quad b=\lambda q\to0.
$$

 Constants may depend on the starting class. Uniformly for sufficiently small $u\ge0$ on a tail,

<a id="equation-the-initial-jet-slope-and-two-resolvents-notation-and-statements-2"></a>

$$
\boxed{\quad
       R(u)\le1+\frac{m-2}{m-1}\,u+
                     O\big(u b^{2/3}+u^2\big).
             \quad}
\tag{41.2.49}
$$

 For $m=2$ one already gets $R(u)\le1+O(b^2 u)$ for every $u\ge0$ by [(40.1.43)](harmonic-metrics-and-kernel-projections.md#equation-stability-under-analytic-row-perturbations-a-stronger-conclusion-for-pairs). Indeed take algebra $G$ with $FG=\lambda$ of bound arbitrarily close to one and lift each entry through $F$ at cost $O(q)$ for the second equation. For $m=3$ we improve [(41.2.49)](#equation-the-initial-jet-slope-and-two-resolvents-notation-and-statements-2) to

<a id="equation-the-initial-jet-slope-and-two-resolvents-notation-and-statements-3"></a>

$$
\boxed{\quad R(u)\le\frac{1+\sqrt{1+u}}2+
             O\left(\frac{u}{\log(1/(b+u))}\right).
         \quad}
\tag{41.2.50}
$$

 In particular the slope for three entries is at most $1/4+O(1/\log(1/b))$. We give spectral bounds behind these results, including a power error in the alternating projection estimate of [(40.3.62)](harmonic-metrics-and-kernel-projections.md#equation-a-logarithmic-penalty-and-the-full-series-results).

<a id="part-the-initial-jet-slope-and-two-differentiation-at-an-original-law"></a>

#### (ii) Differentiation at an original law

Let $p_\mu$ be the least norm solution in $X^m$ of $Fp_\mu=\lambda$. The fixed-law normalized squared jet cost is

$$
R_\mu(u)=\min_{FY=\lambda,\ Y\in X^m}
             \{\|Y\|^2+u\langle CY,Y\rangle\}.
$$

 Indeed $\langle CY,Y\rangle$ is the least squared norm for $FW=\lambda Y^t$ in $X^{m\times m}$, by the least lifts $TC Y_i$. The same formula holds for any number of entries of the target. Fixed algebra inverses correct errors on approximating algebra arrays in these equations, first $Y$, then $W$. [Proposition 41.2.1(i)](#part-one-derivative-on-the-base-bidisk-cost-and-duality) by separation and [(41.2.2)](#equation-one-derivative-on-the-base-bidisk-cost-and-duality-2) gives both

<a id="equation-the-initial-jet-slope-and-two-resolvents-differentiation-at-an-original-law"></a>

$$
R(u)=\max_\mu R_\mu(u),\qquad
 R(u)^{-1}=\min_\mu\left\langle (I+uC)^{-1}x,x\right\rangle.
\tag{41.2.51}
$$

 Both extrema over laws in [(41.2.51)](#equation-the-initial-jet-slope-and-two-resolvents-differentiation-at-an-original-law) use torus probabilities. In particular $1\le R(u)\le1+u$.

At any fixed law $R_\mu'(0+)=\langle Cp_\mu,p_\mu\rangle$. Indeed testing at $p_\mu$ gives an upper bound, and the minimizers for $u\downarrow0$ converge to $p_\mu$ by orthogonal minimization for the first term. Testing at an original exact law gives the lower derivative bound in [(41.2.48)](#equation-the-initial-jet-slope-and-two-resolvents-notation-and-statements).

For the upper bound take $u_i\downarrow0$ realizing the upper limit of difference quotients and laws $\mu_i$ maximizing the first expression of [(41.2.51)](#equation-the-initial-jet-slope-and-two-resolvents-differentiation-at-an-original-law). Pass to a weakly converging subsequence with limit $\mu$. Then $\|p_{\mu_i}\|^2\to1$ by $1\le R(u_i)\le(1+u_i)\|p_{\mu_i}\|^2\le1+u_i$. The map $\nu\mapsto\|p_\nu\|^2$ is upper semicontinuous as the infimum over fixed feasible algebra columns. Hence $\mu$ is original exact.

For any algebra $Y$ with $FY=\lambda$, the map $\nu\mapsto\langle C_\nu Y,Y\rangle_\nu$ is upper semicontinuous by the algebra lift formula for this fixed target. Choose such a $Y$ arbitrarily close to $g=p_\mu$ in second norm at $\mu$. Then

$$
\|Y-p_{\mu_i}\|_{\mu_i}^2=
       \int |Y|^2\,d\mu_i-\|p_{\mu_i}\|_{\mu_i}^2
               \longrightarrow\|Y-g\|_\mu^2.
$$

 Since $C_{\mu_i}$ are contractions, approximating in this order gives

$$
\limsup_i\frac{R(u_i)-1}{u_i}
 \le\limsup_i\langle C_{\mu_i}p_{\mu_i},p_{\mu_i}\rangle_{\mu_i}
 \le\langle C_\mu g,g\rangle_\mu .
$$

 This proves [(41.2.48)](#equation-the-initial-jet-slope-and-two-resolvents-notation-and-statements), including attainment.

On an original law $B\le C$. Indeed $TJv=P_X(g\bar v)$, first on algebra inputs by commuting adjoints, then by continuity. Thus $\|C^{-1/2}Jv\|\le\|v\|$. Taking the adjoint, using symmetry of the antilinear $J$, gives $C^{-1/2} B C^{-1/2}\le I$. In particular [(41.2.51)](#equation-the-initial-jet-slope-and-two-resolvents-differentiation-at-an-original-law) gives the whole spectral comparison

<a id="equation-the-initial-jet-slope-and-two-resolvents-differentiation-at-an-original-law-2"></a>

$$
1-R(u)^{-1}\ge
      \langle uC(I+uC)^{-1}g,g\rangle
      \ge\langle uB(I+uB)^{-1}g,g\rangle
\tag{41.2.52}
$$

 by inverse order. This also proves the assertion after [(41.2.48)](#equation-the-initial-jet-slope-and-two-resolvents-notation-and-statements).

<a id="part-the-initial-jet-slope-and-two-two-angular-modes-and-a-uniform-bound"></a>

#### (iii) Two angular modes and a uniform bound

Use the comparison underlying [(40.1.46)](harmonic-metrics-and-kernel-projections.md#equation-phase-averaging-the-perturbed-adjoint-an-estimate-on-all-weighted-analytic-2) on the selected parents. For an algebra row $h$ of supremum norm at most $D\ge1$, let $H=M_h^*$ and integrate in the phase of $t$, $|t|=r/D$, $0<r\le1/4$. Then $\|(T-tH)v\|\ge a_r\|v\|$, with $a_r=1-C_* b r$, by the descent bound in [Proposition 40.1.7](harmonic-metrics-and-kernel-projections.md#proposition-stability-under-analytic-row-perturbations) for $F-\lambda\bar t h$. The same bound holds if $h$ is a second norm limit of such rows. Indeed a subsequence converges pointwise a.e., with a common bound, so compressed conjugate multiplication converges strongly.

Use $v=1+t y+\bar t z$, $y,z\in X$. The four modes of the output are

$$
x-|t|^2 H z,\qquad t(Ty-H1),\qquad \bar t Tz,\qquad -t^2 Hy .
$$

 Parseval, division by $|t|^2$, and $\|H\|\le D$ give, with $\rho=a_r^2-r^2\in(0,1)$ on a tail,

<a id="equation-the-initial-jet-slope-and-two-resolvents-two-angular-modes-and-a-uniform"></a>

$$
\begin{aligned}
 2\Re\langle h x,z\rangle-\|Tz\|^2+\rho\|z\|^2
   &\le\|Ty-H1\|^2-\rho\|y\|^2\\
   &\qquad + O\big(D^2(d/r^2+b/r)\big).
 \end{aligned}
\tag{41.2.53}
$$

 Here $h x$ denotes the scalar row-column product in $X$. Maximizing in $z$ gives the quadratic form of $(C^{-1}-\rho I)^{-1}$ at $h x$.

Take $D=1$, $h=e_j^t$, $r=\max(b^{1/3},d^{1/4})$ for $b+d$ sufficiently small, and put $\epsilon=b^{2/3}+\sqrt d$. Write $\mathcal K=\ker M_F$ in $X^m$. The range of $T$ is $\mathcal K^\perp$ since it is bounded below. Choose $Ty=P_{\mathcal K^\perp}e_j$, omit the nonpositive term, and sum over $j$. For $\tau=C_0\epsilon$ with $C_0$ sufficiently large we get

<a id="equation-the-initial-jet-slope-and-two-resolvents-two-angular-modes-and-a-uniform-2"></a>

$$
\langle f_\tau(C)x,x\rangle
              \le\sum_j\|P_\mathcal K e_j\|^2+O(\epsilon)
              \le m-2+O(\epsilon).
\tag{41.2.54}
$$

 Indeed $1-\rho=O(\epsilon)$, so $t/(1-\rho t)\ge f_\tau(t)$ on $[0,1]$.

To verify the last inequality, take algebra columns $G$ with $FG=\lambda$ and bounds tending to one at the individual parent. Use $Q=F^*F/|F|^2$. The columns of $Q$ and $xG^*$ are orthogonal in the ambient space to $\mathcal K$. For the latter assertion pair $x$ against a kernel column multiplied by $G_j$. Hence

$$
\sum_j\|P_\mathcal K e_j\|^2
 \le\|I-Q-xG^*\|^2
 \le m-1+(1+d)\|G\|_\infty^2-2+
                       O_\delta(\lambda\sqrt{1+d}).
$$

 Use $\int G^*x=1$ and $|QG|=\lambda/|F|$, then let the bound decrease to one.

Jensen's inequality on the spectral measure at $x$, of mass $1+d$, gives

$$
\langle Cx,x\rangle
                    \le (m-2)/(m-1)+O(\epsilon).
$$

 Indeed for $v=\langle Cx,x\rangle,\ w=1+d$, the lower bound for the left side of [(41.2.54)](#equation-the-initial-jet-slope-and-two-resolvents-two-angular-modes-and-a-uniform-2) is $wv/((1+\tau)w-v)$. Take a minimizing law for the second formula of [(41.2.51)](#equation-the-initial-jet-slope-and-two-resolvents-differentiation-at-an-original-law). On this law $d\le u$ by $(I+u C)^{-1}\ge(1+u)^{-1}I$ and $R(u)\ge1$. For all sufficiently small $u$, therefore,

$$
R(u)^{-1}\ge1+d-u\langle Cx,x\rangle
       \ge 1-\frac{m-2}{m-1}u-O(u b^{2/3}+u^2),
$$

 using $d-O(u\sqrt d)\ge-O(u^2)$. Invert to obtain [(41.2.49)](#equation-the-initial-jet-slope-and-two-resolvents-notation-and-statements-2). This proof is uniform in the attaining law.

<a id="part-the-initial-jet-slope-and-two-a-power-error-on-original-laws"></a>

#### (iv) A power error on original laws

Let $h$ be a row of second norm at most one and global bound $D\ge1$ in the sense of [Proposition 41.2.5(iii)](#part-the-initial-jet-slope-and-two-two-angular-modes-and-a-uniform-bound). On an original exact law write

$$
a=hg,\quad Q_g=\frac{(F^*-\lambda g)(F^*-\lambda g)^*}{|F|^2-\lambda^2},
 \quad\Pi_g=I-gg^*-Q_g,\quad \epsilon=(bD^2)^{2/3}.
$$

 For sufficiently small $\epsilon$ we have, with $\tau=C_0\epsilon$,

<a id="equation-the-initial-jet-slope-and-two-resolvents-a-power-error-on-original-laws"></a>

$$
\boxed{\quad
   \langle [f_\tau(C)+f_\tau(B)]a,a\rangle
                        \le\|h\Pi_g\|^2+O(\epsilon).
       \quad}
\tag{41.2.55}
$$

 Since $B\le C$, inverse order gives $f_\tau(B)\le f_\tau(C)$. Thus twice the $B$ series of [(40.3.62)](harmonic-metrics-and-kernel-projections.md#equation-a-logarithmic-penalty-and-the-full-series-results) is controlled here with a power error.

Use [(41.2.53)](#equation-the-initial-jet-slope-and-two-resolvents-two-angular-modes-and-a-uniform) at $r=(bD^2)^{1/3}$, so $d=0$, $1-\rho=O(\epsilon)$ and the additive error is $O(\epsilon)$. Write $P_X Q_g h^*=Ty_0+k$ with $k\in\mathcal K$. For $U\in\mathcal K$, $\|Q_g U\|\le C_\delta\lambda\|U\|$, so $\|k\|=O(\lambda)$. Also $M_g^*T=I,\ M_g^*P_X Q_g h^*=0$, giving $\|y_0\|\le\|k\|$. Here $M_g$ multiplies scalar inputs by the bounded analytic column $g$.

Use $y=Jw+y_0$ with arbitrary $w\in X$. By $TJw=P_X(g\bar w)$,

$$
\begin{aligned}
  \|Ty-H1\|^2-\rho\|y\|^2
     &\le\|h\Pi_g\|^2+\|w-a\|^2-\rho\|Jw\|^2
                          +O(\lambda(1+\|w\|))\\
     &\le\|h\Pi_g\|^2+\|w-a\|^2-\rho\langle Bw,w\rangle+
                          \epsilon\|w\|^2+O(\epsilon).
 \end{aligned}
$$

 For the first line drop the projection before taking the norm of $g(\bar w-\bar a)-\Pi_g h^*$ and use pointwise orthogonality. For the second use $\lambda\le\epsilon$. Minimize the quadratic in $w$ by $w=((1+\epsilon)I-\rho B)^{-1}a$. Moving the minimum to the left adds the form at $a$ with scalar function

$$
\frac1{1+\epsilon-\rho t}-1
     =\frac{\rho}{(1+\epsilon)^2}
           \frac{t}{1-\rho t/(1+\epsilon)}-\frac{\epsilon}{1+\epsilon}
     \ \ge\ f_\tau(t)-\epsilon .
$$

 It suffices to take $1+\tau\ge(1+\epsilon)^2/\rho$. Maximizing in $z$ as before now gives [(41.2.55)](#equation-the-initial-jet-slope-and-two-resolvents-a-power-error-on-original-laws). In particular by Jensen and $\|a\|^2+\|h\Pi_g\|^2=\|h\|^2-\|h Q_g\|^2$,

$$
\langle Ca,a\rangle
          \le\tfrac14(\|h\|^2-\|h Q_g\|^2)+O(\epsilon).
$$

 Indeed if $w=\|a\|^2>0,\ v=\|h\Pi_g\|^2+O(\epsilon)$ is a nonnegative upper bound for the right side, Jensen gives $(1+\tau)wv/(w+v)$ as an upper bound. This is a scalar contraction estimate. The following argument at length three obtains $1/4$ for the entire column.

<a id="part-the-initial-jet-slope-and-two-a-bound-on-all-laws-close-to-the-minimum-in"></a>

#### (v) A bound on all laws close to the minimum in length three

Take $m=3$, $\ell=\log(1/(b+d))$ sufficiently large, $\tau=C_0/\ell$ for a sufficiently large class constant and $\eta=e^{-\ell/2}$. We prove

<a id="equation-the-initial-jet-slope-and-two-resolvents-a-bound-on-all-laws-close"></a>

$$
\boxed{\quad
 \Big\langle\big[f_\tau(C)+f_\tau(B)+C(C+\eta I)^{-1}\big]x,x\Big\rangle
                         \le1+O(1/\ell).
    \quad}
\tag{41.2.56}
$$

 Two changes from [Proposition 40.4.3(ii)](harmonic-metrics-and-kernel-projections.md#part-exterior-defect-and-the-three-entry-keeping-algebra-kernel-columns)–[Proposition 40.4.3(iii)](harmonic-metrics-and-kernel-projections.md#part-exterior-defect-and-the-three-entry-the-analytic-vector-and-the-missing-spectral-cost) are important. We use least lifts through $F$ in two places, and the law need only satisfy the displayed smallness condition on $d$. We give the estimates allowing this change of law.

Take $G\in A^3$ with $FG=\lambda,\ \|G\|_\infty\le1+b$. Since $\langle G,x\rangle=1$,

$$
\|G-x\|\le C e^{-\ell/2},\qquad
       \|\,|G|-1\,\|\le C e^{-\ell/2}.
$$

 For the latter bound use $\|G\|^2\ge1/(1+d)$ by Cauchy–Schwarz and $(1+b-|G|)^2\le(1+b)^2-|G|^2$. With $Q=F^*F/|F|^2$, choose a measurable unit vector $v$ by normalizing $(I-Q)G$, using any measurable unit vector in the kernel on its zero set (normalize the first nonzero projected coordinate vector). Since $|QG|\le C_\delta\lambda$,

$$
\|G-v\|+\|x-v\|\le C e^{-\ell/2}.
$$

 Use the pointwise rank-one projections $P=v v^*,\ Q,\ \Pi=I-P-Q$. The analytic multiplier is $G$. The vector $v$ serves only for pointwise comparisons.

<a id="part-the-initial-jet-slope-and-two-perturbed-columns-and-the-variance-estimate"></a>

#### (vi) Perturbed columns and the variance estimate

For each coordinate row $h=e_j^t$, use all dyadic radii $r_i$ in $[e^{-\ell/8},e^{-\ell/16}]$, in decreasing order starting with $i=0$, with $n\asymp\ell$ terms. By [(40.3.10)](harmonic-metrics-and-kernel-projections.md#equation-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic) choose algebra contractions $G_i(\theta)$ for the four phases $\theta^4=1$ with

$$
(F-\lambda r_i\theta h)G_i(\theta)=(1-C_* b r_i)\lambda .
$$

 Write $\mathbb E_\theta,\mathbb E_i$ for the uniform averages and set

$$
\begin{gathered}
  B_{i,j'}=\mathbb E_\theta\bar\theta^{j'}G_i(\theta),\quad
  U_i(\theta)=(G_i(\theta)-v)/r_i,\quad
  W_i=B_{i,1}/r_i,\quad V_i=B_{i,-1}/r_i,\quad
  Z_i=-V_i+G h B_{i,-2},\\
  E_i=\mathbb E_\theta\|U_i(\theta)\|^2,\qquad
  \sigma_i=r_i^{-2}\mathbb E_\theta\int(1-|G_i(\theta)|^2).
 \end{gathered}
$$

 Then $FZ_i=0,\ FW_i=\lambda h B_{i,0}$ by Fourier coefficients. Pairing $G_i(\theta)$ against $x$ gives $1-C_* b r_i+r_i\theta\int h G_i(\theta)$. Replacing $x$ by $v$ costs $O(e^{-\ell/2})$ in this pairing. Consequently

$$
E_i+\sigma_i=2C_* b/r_i-2\Re\int h V_i+
                               O(e^{-\ell/2}/r_i^2).
$$

 All $E_i+\sigma_i$ are bounded, since $\|V_i\|\le\sqrt{E_i}$. Parseval gives $\|B_{i,0}-v\|+\|B_{i,-2}\|\le C r_i$, hence $\|Z_i+V_i\|\le Cr_i$.

Average $W_i,Z_i$ over the scales as columns for the three rows, denoting the resulting matrices by $W',Z$. For each row write $U=\mathbb E_i U_i$, and let $\Delta$ be the sum over rows of $\mathbb E_i[\sigma_i+\mathbb E_\theta\|U_i(\theta)-U(\theta)\|^2]$. Define

$$
W=W'+G(G-\mathbb E_i B_{i,0}^{\rm diag})^t ,
$$

 where the $j$-th entry of $B_{i,0}^{\rm diag}$ is $e_j^t B_{i,0}$ for the perturbation of row $e_j^t$. This correction has second norm $O(e^{-\ell/16})$. In what follows $O(e^{-c\ell})$ permits a smaller fixed positive $c$ at each occurrence. Parseval on $U$ and the variance identity for the $U_i$'s give

<a id="equation-the-initial-jet-slope-and-two-resolvents-perturbed-columns-and-the-variance-estimate"></a>

$$
\begin{gathered}
   FW=\lambda G^t,\qquad FZ=0,\qquad
              \|W\|_\infty+\|Z\|_\infty\le C e^{\ell/8},\\
   \|W\|^2+\|Z\|^2+\Delta
                    \le2\Re\int\operatorname{tr}Z+O(e^{-c\ell}).
 \end{gathered}
\tag{41.2.57}
$$

 In particular both matrices have bounded second norms. These are algebra matrices even though the reference $v$ used to measure the variance is only measurable.

Put $A_1=Z^*v$ and $D_1=(v^*W)^t$, both columns. We claim

<a id="equation-the-initial-jet-slope-and-two-resolvents-perturbed-columns-and-the-variance-estimate-2"></a>

$$
\|D_1-A_1\|\le C(\ell^{-1}+\sqrt{\Delta/\ell}).
\tag{41.2.58}
$$

 This is the variance argument of [(40.3.68)](harmonic-metrics-and-kernel-projections.md#equation-a-logarithmic-penalty-and-the-full-series-a-variance-bound-for-the-tangency) with the unit vector $v$. For completeness, before averaging, in each coordinate put

$$
L_i=\frac2{r_i}\mathbb E_\theta\bar\theta
                [1-\Re(v^*G_i(\theta))]=-(v^*W_i+V_i^*v).
$$

 We have $|L_i|\le4/r_i$. With $k(i)=\lfloor i/2\rfloor$, split $|L_i|\le M_i+R'_i$ where

$$
\begin{aligned}
 M_i&=2r_i\mathbb E_\theta |U_{k(i)}|^2,\\
 R'_i&=\min\{4/r_i,\ 2r_i\mathbb E_\theta |U_i-U_{k(i)}|^2+
                      r_i^{-1}\mathbb E_\theta(1-|G_i|^2)\}.
 \end{aligned}
$$

 Indeed $2(1-\Re(v^*G_i))=|G_i-v|^2+1-|G_i|^2$. By the bounds $|U_{k(i)}|\le 2/r_{k(i)}$ and $E_{k(i)}\le C$, $\|M_i\|\le C r_i/r_{k(i)}$. The sum of these norms is bounded. Also $\|R'_i\|_1\le r_i d_i$ with $d_i=2\mathbb E_\theta\|U_i-U_{k(i)}\|^2+\sigma_i$, and $\sum_i d_i\le C n\Delta$ by subtracting the common $U$ and using multiplicity at most two. For $i\ge j$, $\int R'_i R'_j\le4d_i\,2^{j-i}$. Thus $\|\mathbb E_i R'_i\|\le C\sqrt{\Delta/n}$. Replacing the mean of $-V_i$ by the corresponding column of $Z$, and $W'$ by $W$, costs $O(e^{-c\ell})$. This proves [(41.2.58)](#equation-the-initial-jet-slope-and-two-resolvents-perturbed-columns-and-the-variance-estimate-2).

<a id="part-the-initial-jet-slope-and-two-retaining-both-resolvents"></a>

#### (vii) Retaining both resolvents

Since $x=T1$, the algebra identities [(41.2.57)](#equation-the-initial-jet-slope-and-two-resolvents-perturbed-columns-and-the-variance-estimate) imply

$$
P_X(Z^*x)=0,\qquad
          P_{\bar X}((x^*W)^t-G)=0 .
$$

 Test by multiplying each column of $Z,W$ by an arbitrary algebra scalar before pairing with $x$. The bounds in [(41.2.57)](#equation-the-initial-jet-slope-and-two-resolvents-perturbed-columns-and-the-variance-estimate) and $\|x-v\|\le Ce^{-\ell/2}$ now give

$$
\|P_X A_1\|+\|P_{\bar X}(D_1-G)\|\le C e^{-c\ell}.
$$

 In particular $\int\operatorname{tr}(PZ)=\langle v,A_1\rangle=O(e^{-c\ell})$ by replacing $v$ by $G$. As $QZ=0$, completing the square in [(41.2.57)](#equation-the-initial-jet-slope-and-two-resolvents-perturbed-columns-and-the-variance-estimate) yields

<a id="equation-the-initial-jet-slope-and-two-resolvents-retaining-both-resolvents"></a>

$$
\|W\|^2+\|A_1\|^2+\Delta+\|\Pi(Z-I)\|^2\le1+O(e^{-c\ell}).
\tag{41.2.59}
$$

For the $B$ term set $A_2=(I-P_X)A_1$. By [(41.2.58)](#equation-the-initial-jet-slope-and-two-resolvents-perturbed-columns-and-the-variance-estimate-2) and the last projection estimates, for $\tau=C_0/\ell$ with $C_0$ large,

$$
\|A_1\|^2+\Delta/3+O(1/\ell)
       \ge\|A_2\|^2+\tau^{-1}\|P_{\bar X}(A_2-G)\|^2
       \ge\langle f_\tau(B)G,G\rangle.
$$

 The last inequality is the Hilbert minimum of [Proposition 40.3.7(iv)](harmonic-metrics-and-kernel-projections.md#part-a-logarithmic-penalty-and-the-full-summing-all-alternating-projections). Indeed with $U_0=P_{\bar X}|_{X^\perp}$, the minimum over $A_2\in X^\perp$ is the form of $(U_0U_0^*+\tau I)^{-1}$ at $P_{\bar X}G$. Conjugation takes $U_0U_0^*$ to $I-B$, and $P_{\bar X}G$ to $JG$, giving the stated form.

For the $C$ term write $r_0=M_G^*W$, applying the adjoint to each column and listing the outputs as a column. Replacing $G$ by $v$ in the compressed products costs $O(e^{-c\ell})$, so $\|r_0\|\le C(\ell^{-1}+\sqrt{\Delta/\ell})$ by [(41.2.58)](#equation-the-initial-jet-slope-and-two-resolvents-perturbed-columns-and-the-variance-estimate-2) and the estimate of $P_X A_1$. For any column $y\in X^3$,

$$
\langle G,y\rangle=\langle W,Ty\rangle
     =\langle W,(T-M_G)y\rangle+\langle r_0,y\rangle .
$$

 Here the new slot is the first slot, so columns are paired with columns. Since $T^*M_G=I$ and $\|G\|_\infty\le1+b$,

$$
\|(T-M_G)y\|^2
           \le\langle(C^{-1}-I+3b I)y,y\rangle.
$$

 Use Cauchy–Schwarz with the extra slot $\sqrt{\tau/2}\,y$, and $3b\le\tau/2$, to get

$$
\begin{aligned}
  \|W\|^2+\Delta/3+O(1/\ell)
      &\ge\|W\|^2+2\tau^{-1}\|r_0\|^2\\
      &\ge\langle(C^{-1}-I+\tau I)^{-1}G,G\rangle
       \ge\langle f_\tau(C)G,G\rangle .
 \end{aligned}
$$

 The first inequality uses $C_0$ sufficiently large. For the last use $1-t+\tau t\le1-t+\tau$. In both resolvents one can replace $G$ by $x$ for an exponentially small error, since their norms are at most $1/\tau$.

<a id="part-the-initial-jet-slope-and-two-exterior-term-and-cost"></a>

#### (viii) Exterior term and cost

Set $e=G\operatorname{tr}Z-ZG\in A^3$. Its entries are sums of two by two minors of $G$ and the columns of $Z$. By [(40.3.37)](harmonic-metrics-and-kernel-projections.md#equation-uniform-division-of-exterior-products-of-near-statement-2) with a kernel column and a coordinate vector, each such minor lifts through $F$ at algebra cost $O(q e^{\ell/8})$. Here $FG=\lambda,\ \|G\|_\infty\le2,\ FZ=0$ as algebra identities. Thus the least lift formula gives

$$
\|C^{1/2}e\|\le C_* b e^{\ell/8}\le C_* e^{-7\ell/8}.
$$

 This uses the division itself, before applying the adjoint to $1$.

Write $\mathcal D(Y)=v\operatorname{tr}(\Pi Y)-\Pi Yv$. Since $QZ=0$, the $P$ terms cancel in $v\operatorname{tr}Z-Zv$, giving $\mathcal D(Z)$. The difference from $e$ is $O(e^{-c\ell})$ in second norm by [(41.2.57)](#equation-the-initial-jet-slope-and-two-resolvents-perturbed-columns-and-the-variance-estimate). Pointwise

$$
|\mathcal D(Y)|^2=|\Pi Y|_{\rm HS}^2-|\Pi YQ|_{\rm HS}^2 .
$$

 Indeed $\Pi$ has rank one and the two terms of $\mathcal D(Y)$ are orthogonal. Also $\mathcal D(I)=v$. Therefore

$$
\begin{aligned}
   \|\Pi(Z-I)\|^2+O(e^{-c\ell})
      &\ge\|e-x\|^2+\eta^{-1}\|C^{1/2}e\|^2\\
      &\ge \langle C(C+\eta I)^{-1}x,x\rangle,
 \end{aligned}
$$

 where the minimum in the last inequality is attained at $\eta(C+\eta I)^{-1}x$. Together with [Proposition 41.2.5(vii)](#part-the-initial-jet-slope-and-two-retaining-both-resolvents) and [(41.2.59)](#equation-the-initial-jet-slope-and-two-resolvents-retaining-both-resolvents) this proves [(41.2.56)](#equation-the-initial-jet-slope-and-two-resolvents-a-bound-on-all-laws-close).

For $u\ge0$, set $K=1+\tau+\eta$. For $0<t\le1$,

$$
\frac{t/(1+ut)}{f_\tau(t)+t/(t+\eta)}
     =\frac{(1+\tau-t)(t+\eta)}{K(1+ut)}
     \le \frac1{(1+\sqrt{1+u})^2}+O(\tau+\eta).
$$

 Use $\max_{0\le t\le1} t(1-t)/(1+ut)=(1+\sqrt{1+u})^{-2}$. The corresponding product inequality holds at zero too. For small $u$ use the law minimizing the second formula in [(41.2.51)](#equation-the-initial-jet-slope-and-two-resolvents-differentiation-at-an-original-law), which satisfies $d\le u$. Integrate the inequality against the spectral measure of $C$ at $x$, and omit the nonnegative $B$ term in [(41.2.56)](#equation-the-initial-jet-slope-and-two-resolvents-a-bound-on-all-laws-close). This yields

$$
R(u)^{-1}\ge 1+d-\frac{u}{(1+\sqrt{1+u})^2}
                 -O\left(\frac{u}{\log(1/(b+u))}\right).
$$

 Dropping $d$ and inverting gives [(41.2.50)](#equation-the-initial-jet-slope-and-two-resolvents-notation-and-statements-3).

<a id="part-the-initial-jet-slope-and-two-a-uniform-gain-at-every-relative-parameter"></a>

#### (ix) A uniform gain at every relative parameter

There is another use of the two modes in [Proposition 41.2.5(iii)](#part-the-initial-jet-slope-and-two-two-angular-modes-and-a-uniform-bound). This time keep a fixed, nonzero radius and the full dependence on the defect $d$. For $m\ge3$ set

$$
k=m-2,\qquad c_m=\frac{\sqrt{1+4km}-1}{2k}>1,
             \qquad k c_m^2+c_m=m .
$$

 There is a constant $c_*>c_m$ depending only on $m$ such that on a tail

<a id="equation-the-initial-jet-slope-and-two-resolvents-a-uniform-gain-at-every-relative"></a>

$$
\boxed{\quad
   T^*(I+u C)^{-1}T\ \ge\ (1+u/c_*)^{-1} I
      \quad\text{on every law for all }u\ge0 .
     \quad}
\tag{41.2.60}
$$

 In particular $R(u)\le1+u/c_*$ for **every** $u$, and for the two-slot infimum algebra inverse cost of [Proposition 41.1.5](#proposition-two-exponents-for-a-failure-sequence-and-a-fixed-tensor),

<a id="equation-the-initial-jet-slope-and-two-resolvents-a-uniform-gain-at-every-relative-2"></a>

$$
M_2\le M^2/\sqrt{c_*}.
\tag{41.2.61}
$$

 Use $s M_2\le L(s)$ and send $u\to\infty$ at each fixed parent. Equivalently [(41.2.60)](#equation-the-initial-jet-slope-and-two-resolvents-a-uniform-gain-at-every-relative) at infinity gives $\|T^2 a\|^2\ge c_*\|a\|^2$ for every test vector, with the second $T$ acting entrywise. Indeed multiply by $u$ and take the limit using bounded $C^{-1}=T^*T$ at the fixed parent. At $m=3$, $c_3=(\sqrt{13}-1)/2$.

To prove the operator inequality take any unit $a\in X$, and for this section put

$$
x=Ta,\quad w=\|x\|^2=1+d,\quad y=d/w\in[0,1).
$$

 Use [(41.2.53)](#equation-the-initial-jet-slope-and-two-resolvents-two-angular-modes-and-a-uniform) starting at $a$ in place of $1$, so $H1$ there becomes $Ha$. The radius can be any fixed $r<1$ by [(40.1.46)](harmonic-metrics-and-kernel-projections.md#equation-phase-averaging-the-perturbed-adjoint-an-estimate-on-all-weighted-analytic-2), since $\rho=(1-C_* b r)^2-r^2>0$ eventually. Write $t=r^2$. As in [(41.2.54)](#equation-the-initial-jet-slope-and-two-resolvents-two-angular-modes-and-a-uniform-2), choose the positive-mode output $Ty'$ to be the projection of $e_j a$ onto $\mathcal K^\perp$, omit the nonpositive term and maximize in the other mode. Summing over $j$ now gives

<a id="equation-the-initial-jet-slope-and-two-resolvents-a-uniform-gain-at-every-relative-3"></a>

$$
\begin{aligned}
  \left\langle C(I-\rho C)^{-1} x,x\right\rangle
     &\le \sum_j\|P_\mathcal K(e_j a)\|^2+
                   m d/t+O_m(b/r)\\
     &\le k+y+m d/t+O_{m,\delta}(\lambda/\sqrt w+b/r).
 \end{aligned}
\tag{41.2.62}
$$

 The coefficient $m d/t$ comes from the exact constant loss $m(w-a_r^2)/r^2$. For the last line use $a(I-Q)-xG^*/w$ as the comparison matrix from [Proposition 41.2.5(iii)](#part-the-initial-jet-slope-and-two-two-angular-modes-and-a-uniform-bound). Indeed $\langle G a,x\rangle=1$, and $x=Ta$ is still orthogonal to analytic kernel columns. The term containing $QG$ is bounded by $C_\delta\lambda/\sqrt w$ by Cauchy–Schwarz. As $\|G\|_\infty$ tends to one, the other terms have upper limit at most $m-1+1/w-2/w=k+y$. There is no multiplier bound on $a$ or $x$.

Divide [(41.2.62)](#equation-the-initial-jet-slope-and-two-resolvents-a-uniform-gain-at-every-relative-3) by $w$, recalling $k\ge1$. In the probability spectral measure of $C$ at $x/\sqrt w$, the mean of $v(s)=s/(1-\rho s)$ is at most

$$
A=(k+y)(1-y)+m y/t+K_{m,\delta,t} b .
$$

 Now $(1+us)^{-1}=1-u v(s)/(1+(\rho+u)v(s))$, a decreasing convex function of $v(s)$. Consequently

<a id="equation-the-initial-jet-slope-and-two-resolvents-a-uniform-gain-at-every-relative-4"></a>

$$
\langle (I+uC)^{-1}x,x\rangle
                \ge\frac{w}{1+u/(\rho+1/A)} .
\tag{41.2.63}
$$

 For $w\le2$ we show $w(\rho+1/A)\ge c_*$. Put

$$
y_*=\frac{m}{(m+k c_m)^2},\qquad t=c_m y_* .
$$

 This gives $0<t<1$, since $1<c_m<2$ and $m\ge3$. As a function of $y$,

$$
1-t+\frac1{k+m y/t}
               \ \ge\ c_m(1-y),\qquad 0\le y<1.
$$

 Indeed at $y_*$ the derivative is $-c_m$, and equality of the values follows from $1+c_m/(m+k c_m)=c_m$. Use the tangent line of this strictly convex function. Now $(k+y)(1-y)=k-(k-1)y-y^2\le k$, strictly at $y_*>0$. Hence

$$
c'=\min_{0\le y\le1/2}
          \frac{1-t+1/((k+y)(1-y)+m y/t)}{1-y}
                         >c_m .
$$

 Take $c_*=(c_m+\min(2,c'))/2$. For $w\le2$ the claim follows on a tail by uniform continuity and $\rho=1-t+O_m(b)$. For $w>2$ use instead the elementary $\langle(I+uC)^{-1}x,x\rangle\ge w/(1+u)$, already enough for [(41.2.60)](#equation-the-initial-jet-slope-and-two-resolvents-a-uniform-gain-at-every-relative). For $w\le2$, [(41.2.63)](#equation-the-initial-jet-slope-and-two-resolvents-a-uniform-gain-at-every-relative-4) gives an inverse scalar upper bound $w^{-1}+u/c_*\le1+u/c_*$. This proves [(41.2.60)](#equation-the-initial-jet-slope-and-two-resolvents-a-uniform-gain-at-every-relative) without a bound on $u$ in terms of $M$.

The same inequality controls the finite ordered systems $L_j(s)$ of [Proposition 41.2.3](#proposition-ordered-derivatives-and-simultaneous-estimates-on-a-bidisk-law) with **all** levels using the ratio $s=\lambda\sqrt u$. More precisely, for every $j\ge0$,

<a id="equation-the-initial-jet-slope-and-two-resolvents-a-uniform-gain-at-every-relative-5"></a>

$$
L_j(s)^2/M^2\le
                    \sum_{i=0}^j u^i c_*^{-\lceil i/2\rceil}.
\tag{41.2.64}
$$

 Here $L_0=M$ and one can use the same defining equations at $s\ge1$. To see this, let $Q_j$ give the minimal squared array norm as a form on scalar right sides $a\in X$ at the normalized equations $T^*Y_0=a,\ T^*Y_i=\sqrt u\,Y_{i-1}$. Eliminate the tail. The entrywise action on the remaining ordered slots gives

$$
Q_0=C,\qquad Q_{j+1}=[T^*(I+u Q_j)^{-1}T]^{-1}.
$$

 This follows by minimizing the form of $I+u Q_j$ at $Y_0$ under $T^*Y_0=a$. If $Q_j\le D_j I$ then $Q_{j+1}\le(1+u D_j)C$, and hence by [(41.2.60)](#equation-the-initial-jet-slope-and-two-resolvents-a-uniform-gain-at-every-relative) $Q_{j+2}\le(1+u(1+uD_j)/c_*)I$. The initial bounds are $D_0=1,\ D_1=1+u/c_*$, yielding the displayed sum by induction. At each finite $j$ the law attaining the algebra cost exists by [Proposition 41.2.3(i)](#part-ordered-derivatives-and-simultaneous-estimates-on-the-system), giving [(41.2.64)](#equation-the-initial-jet-slope-and-two-resolvents-a-uniform-gain-at-every-relative-5) by testing at $a=1$. In particular the right side is bounded uniformly in all finite $j$ whenever $u^2<c_*$, by $(1+u/c_*)/(1-u^2/c_*)$. This argument does not assert a common minimizing algebra array at infinite depth.

For the unequal ratios $s_1,\ldots,s_j>0$ of [Proposition 41.2.6(i)](#part-unequal-weights-and-an-operator-estimate-weighted-identities) the same proof gives

<a id="equation-the-initial-jet-slope-and-two-resolvents-a-uniform-gain-at-every-relative-6"></a>

$$
L^2/M^2\le\sum_{i=0}^j c_*^{-\lceil i/2\rceil}
                 (M^i S_i)^2,\qquad S_i=\prod_{p=1}^i s_p .
\tag{41.2.65}
$$

 Indeed an adjacent pair contributes the recursion $1+u_1(1+u_2 D_{\rm tail})/c_*$, where $u_p=M^2 s_p^2$ and the tail starts at the third ratio. This finite bound alone does not furnish both small relative excess and the small factor $1/(L S_{2h})$ in [(41.2.69)](#equation-unequal-weights-and-an-operator-estimate-on-geometric-decrease). For instance if the right side of [(41.2.65)](#equation-the-initial-jet-slope-and-two-resolvents-a-uniform-gain-at-every-relative-6) is at most two, then $L S_{2h}\le 2M^{1-2h}c_*^{h/2}$ for every $1\le 2h\le j$.

<a id="part-the-initial-jet-slope-and-two-comparison-at-a-positive-slope"></a>

#### (x) Comparison at a positive slope

On original exact laws in length three, [(41.2.56)](#equation-the-initial-jet-slope-and-two-resolvents-a-bound-on-all-laws-close) implies a constraint on the joint size of the two first projections. For $p=\|Jg\|^2$ Jensen gives $\langle f_\tau(B)g,g\rangle\ge p/(1+\tau-p)$. Using the last scalar comparison at $u=0$ gives

$$
4\langle Cg,g\rangle+\frac{p}{1+\tau-p}
                         \le1+O(1/\log(1/b)).
$$

 Here $p\le\langle Cg,g\rangle$ by [Proposition 41.2.5(ii)](#part-the-initial-jet-slope-and-two-differentiation-at-an-original-law). In particular a sequence attaining slope $1/4$ must have $p\to0$ on every original law attaining that slope. The converse is not obtained. The more precise bound for $p$ alone in [Proposition 40.4.3](harmonic-metrics-and-kernel-projections.md#proposition-exterior-defect-and-the-three-entry-first-projection) follows also by $C\ge B$ in [(41.2.56)](#equation-the-initial-jet-slope-and-two-resolvents-a-bound-on-all-laws-close).

The sharper argument in [Proposition 41.2.5(v)](#part-the-initial-jet-slope-and-two-a-bound-on-all-laws-close-to-the-minimum-in) loses uniformity once $d$ is no longer small. In particular the comparison $d\le u$ cannot justify using [(41.2.56)](#equation-the-initial-jet-slope-and-two-resolvents-a-bound-on-all-laws-close) for $u\to\infty$. The spectral bounds on $g$ at $d=0$ still permit mass at a fixed small positive spectral value. The all-parameter estimate of [Proposition 41.2.5(ix)](#part-the-initial-jet-slope-and-two-a-uniform-gain-at-every-relative-parameter) gives a fixed factor in $M_2/M^2$ and leaves its vanishing unresolved at length three or higher. One possibility is to retain the discarded negative term in [(41.2.62)](#equation-the-initial-jet-slope-and-two-resolvents-a-uniform-gain-at-every-relative-3) and analyze the two simultaneous near-equalities for the angle operator and the kernel projection, or to detect a new obstruction from the discrepancy between $B$ and $C$ at positive slope. No strict slice estimate or resolution of the full problem is claimed.

<a id="proposition-unequal-weights-and-an-operator-estimate-on-the-bidisk-law"></a>

### Proposition 41.2.6. Unequal weights and an operator estimate on the bidisk law

We modify the ordered equations of [Proposition 41.2.3](#proposition-ordered-derivatives-and-simultaneous-estimates-on-a-bidisk-law). The gain here is a bound for **all second norm analytic inputs**, including unbounded ones, applied to an initial segment of the array carrying almost all the mass. Both the law and array are on the bidisk. We give the finite estimate first. This also gives a logarithmic bound on the first component alone for any individually gapped parent, with no stability assumption. That component can have small norm.

<a id="part-unequal-weights-and-an-operator-estimate-weighted-identities"></a>

#### (i) Weighted identities

Use the notation of [Proposition 41.2.3(i)](#part-ordered-derivatives-and-simultaneous-estimates-on-the-system)–[Proposition 41.2.3(ii)](#part-ordered-derivatives-and-simultaneous-estimates-on-the-adjoint-formulas-and-the-last-level), including $M,n,k,E_l,T,X,P,J$. Fix $0<r_i\le1/2$, $1\le i\le k$. Set

$$
S_p=\prod_{i=1}^p r_i,\quad S_0=1,\qquad
    R_{p,j}=S_{p+j}/S_p\quad(0\le p\le k-j).
$$

 In the uniform infimum $L$ replace $F Y_l=sY_{l-1}$ by $F Y_l=r_l Y_{l-1}$ for $1\le l\le k$, retaining $F Y_0=1$. Then

<a id="equation-unequal-weights-and-an-operator-estimate-on-weighted-identities"></a>

$$
M\le L\le (4/3)^{1/2}M_{k+1}
\tag{41.2.66}
$$

 by the same contraction, using $Y_l=S_l$ times the corresponding partial contraction of the last inverse. Write $\lambda=1/L$. On any probability attaining the second norm cost, take the normalized minimum $G$, with $\sum|G_l|^2=1$ almost everywhere, $F G_0=\lambda,\ F G_l=r_l G_{l-1}$. Existence and the full-cost property follow exactly as for [(41.2.25)](#equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-system-2), since all weights are fixed and positive. The compression argument for [(41.2.27)](#equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-adjoint-formulas-and-the-last) now gives

$$
Z_0=1,\quad T Z_l=\lambda G_l+r_{l+1}Z_{l+1}
             \ (0\le l<k),\qquad T Z_k=\lambda G_k.
$$

 For $1\le j\le k$ we obtain

<a id="equation-unequal-weights-and-an-operator-estimate-on-weighted-identities-2"></a>

$$
\begin{aligned}
 W_j&=\sum_{p=0}^{k-j}
                \frac{R_{p,j}}{S_j}[G_p^*G_{p+j}],
          & Z_j&=P W_j,\\
 T^j1&=P B_j,\qquad
 B_j=\lambda\sum_{i=0}^{j-1} S_i
     \bar F^{\otimes(j-1-i)}\otimes G_i+S_j W_j .
 \end{aligned}
\tag{41.2.67}
$$

 Here $[G_p^*G_{p+j}]$ contracts the first $p+1$ slots of $G_{p+j}$ and $\bar F$ is regarded as a column. For the first formula start with $\lambda Z_j=M_{G_0}^*T Z_j$. After term $p$, substituting $M_{G_{p+1}}^*T=r_{p+1}M_{G_p}^*$ introduces the factor $r_{j+p+1}/r_{p+1}$ on the next term. Their product is $R_{p,j}/S_j$ at term $p$. The last term uses $T Z_k=\lambda G_k$. Iterating from $Z_0$ gives the next formula with the usual analytic compression.

For $0\le l\le k-j$ and any $u\in X$ one therefore has

<a id="equation-unequal-weights-and-an-operator-estimate-on-weighted-identities-3"></a>

$$
J(uG_l)=P\bigg(\frac{\bar u}{R_{l,j}}\,
                \overline{G_{l+j}}\mathbin{\lrcorner}_j B_j\bigg),
\tag{41.2.68}
$$

 where the last operation contracts the first $j$ slots with $B_j$, without further conjugation. Indeed $F^{\otimes j} G_{l+j}=R_{l,j}G_l$ on the first slots. Use [(41.2.67)](#equation-unequal-weights-and-an-operator-estimate-on-weighted-identities-2) and drop the intermediate projection against analytic multipliers. First take algebra $u$, then use density and the boundedness of all displayed coefficients at this fixed system. Formula [(41.2.68)](#equation-unequal-weights-and-an-operator-estimate-on-weighted-identities-3) leaves the possibly unbounded input outside the uncompressed coefficients.

<a id="part-unequal-weights-and-an-operator-estimate-geometric-decrease"></a>

#### (ii) Geometric decrease

Take $r_i=s e^{-ti}$, $0<s\le1/2,\ t>0$. Choose integers $h,D$ with $1\le D\le h,\ 2h+D\le k$, and suppose $thD\le C_0$. Write $G_{<D}$ for the column of levels $0,\ldots,D-1$. Then for every $u\in X$,

<a id="equation-unequal-weights-and-an-operator-estimate-on-geometric-decrease"></a>

$$
\boxed{\quad
 \|J(u G_{<D})\|\le C(C_0)
   \left(\frac{\lambda}{S_{2h}}+
          \frac{\sqrt{D(1+(th)^{-1})}}{h}\right)\|u\|_2 .
                  \quad}
\tag{41.2.69}
$$

 The constant is independent of dimension and of the choice of attaining probability.

Indeed $R_{p,j}=S_j e^{-tpj}$. Apply [(41.2.68)](#equation-unequal-weights-and-an-operator-estimate-on-weighted-identities-3) and average its representatives before compression over $h\le j<2h$. The factor $S_j/R_{l,j}$ is at most $e^{2C_0}$ for $l<D$. For each $j$ the Euclidean norm over these $l$ of the term using $B_j-S_jW_j$, before multiplication by $\bar u$, is bounded pointwise by $2e^{2C_0}\lambda/S_{2h}$ since $\sum |G_{j+l}|^2\le1$, $\sum_i S_i\le2$. For the other part, pointwise,

$$
\left(\sum_{j=h}^{2h-1}|W_j|^2\right)^{1/2}
 \le \sum_{p=0}^k e^{-thp}|G_p|
          \left(\sum_{j=h}^{2h-1}|G_{p+j}|^2\right)^{1/2}
 \le(1-e^{-2th})^{-1/2}.
$$

 Take levels above $k$ to be zero. The first inequality is the triangle inequality on the direct sum of the different tensor spaces. At each $l$ Cauchy–Schwarz in $j$ bounds the averaged representative by $e^{2C_0}/(h\sqrt{1-e^{-2th}})$, since $\sum_j |G_{l+j}|^2\le1$. Sum the squares over $l<D$, multiply by $\bar u$, take second norm and project. This proves [(41.2.69)](#equation-unequal-weights-and-an-operator-estimate-on-geometric-decrease).

For example for arbitrary $F$ with $M$ large take $h=\lfloor(\log M)/16\rfloor,\ k=3h,\ D=1,\ s=1/2,\ t=1/h$. Then

$$
S_{2h}=2^{-2h}\exp(-2h-1)\ge M^{-1/2}
$$

 for sufficiently large $M$. Hence on the associated laws

<a id="equation-unequal-weights-and-an-operator-estimate-on-geometric-decrease-2"></a>

$$
\|J(uG_0)\|\le C(\log M)^{-1}\|u\|_2.
\tag{41.2.70}
$$

 The normalization is $FG_0=1/L$. It is important here that $L$, not $M$, fixes the pairing.

<a id="part-unequal-weights-and-an-operator-estimate-a-segment-of-asymptotically-full-mass"></a>

#### (iii) A segment of asymptotically full mass

**Conditional consequence.** Under failure take the selected parents of [Proposition 41.1.1(v)](#part-holomorphic-shift-families-and-inverse-costs-consequences-for-selected-parents-and-a-test-for-the-converse), with fixed $m$ and gap at least half the original gap. There is a choice of weights with $k=\lfloor\sqrt{\log M}\rfloor$ and $D\to\infty$ such that simultaneously on all attaining laws, for $U=G_{<D}$,

<a id="equation-unequal-weights-and-an-operator-estimate-on-a-segment-of-asymptotically-full-mass"></a>

$$
\boxed{\quad
    1-\|U\|_2^2=O((\log\log M)^{-2/3}),\qquad
    \|J(u U)\|\le C(\log\log M)^{-1/3}\|u\|_2\quad(u\in X).
               \quad}
\tag{41.2.71}
$$

 The first coordinate block satisfies $F G_0=1/L$, and $\sum_{l<D}\|F G_l\|_2^2\le L^{-2}+s^2\to0$. Also $|U|\le1$ almost everywhere. All entries are simultaneous second norm limits of a unit ball of algebra columns, by scaling the near-minimizers of the full system.

To select the weights let $B=(\log k)^{1/3}$, and use

$$
2/k\le a\le1/\sqrt k,\qquad s=M^{-a},\qquad t=B a^2 .
$$

 Write $d=\sum l\|G_l\|^2$. At every differentiability point of the log cost along this family,

$$
-\frac{d}{da}\log L
          =(\log M)d+B a\sum_l l(l+1)\|G_l\|^2
          \ge(\log M)d .
$$

 Indeed scale out $S_l$ in the feasible set. The argument for [(41.2.26)](#equation-ordered-derivatives-and-simultaneous-estimates-on-a-the-system-3) applies to these smooth positive weights and the log cost is Lipschitz on the fixed compact interval by the same comparison. At a given differentiability point the inequality holds for every attaining law. From [(41.2.66)](#equation-unequal-weights-and-an-operator-estimate-on-weighted-identities) and [(41.1.9)](#equation-holomorphic-shift-families-and-inverse-costs-of-consequences-for-selected-parents-and-a), $\log L$ lies between $\log M$ and $(2m-3+o(1))\log M$ uniformly on the interval. Integrating the negative derivative and using $\int da/a=\tfrac12\log k-\log 2$, select a differentiability point with $a d\le C_m/\log k$ on all such laws.

Now use $h=\lfloor1/(8a)\rfloor,\ D=\lfloor h/B\rfloor$. Then $2h+D\le k$, $h\asymp1/a,\ D\asymp h/B,\ thD\le1$, and $1/(th)=O(h/B)$. Also

$$
\log(1/S_{2h})=2ha\log M+B a^2 h(2h+1)
                    \le\tfrac14\log M+O(B).
$$

 Thus $\lambda/S_{2h}\le M^{-1/2}$ eventually and [(41.2.69)](#equation-unequal-weights-and-an-operator-estimate-on-geometric-decrease) gives $O(1/B)$. The lost squared mass is at most $d/D=O(B/\log k)$, as required.

<a id="part-unequal-weights-and-an-operator-estimate-scope"></a>

#### (iv) Scope

Equivalently the operator bound in [(41.2.71)](#equation-unequal-weights-and-an-operator-estimate-on-a-segment-of-asymptotically-full-mass) is

$$
\left|\int u\,v^t U\,d\mu\right|
            \le C(\log\log M)^{-1/3}\|u\|_2\|v\|_2
$$

 for arbitrary analytic second norm scalars $u$ and columns $v$ of the matching size. This follows directly by testing the projection. It also bounds $\|J(u U^{\otimes n})\|$ by the same right side as [(41.2.71)](#equation-unequal-weights-and-an-operator-estimate-on-a-segment-of-asymptotically-full-mass) for every $n\ge1$, by the contraction of the row of entries of $U$. The proof does not yield a bound against the integral of $|u|\,|v|$.

In [(41.2.71)](#equation-unequal-weights-and-an-operator-estimate-on-a-segment-of-asymptotically-full-mass) the large component can be a level strictly above zero. When it is, contracting down to $G_0$ divides by $S_l$. Conversely, forcing $r_1$ so small that a prescribed central inverse extends at negligible cost can destroy the $\lambda/S_{2h}$ estimate. One possibility is to study how much of the logarithmic variation is concentrated in that first ratio and to compare two triangular systems with a common terminal segment. No identification with an original exact norming law or claim of strictness is made.

<a id="proposition-a-radial-identity-centered-lifts-and-the-direction-of-a"></a>

### Proposition 41.2.7. A radial identity, centered lifts and the direction of a critical pair (conditional)

Assume pair failure and on a trace hypothesis. We obtain three refinements of [Proposition 41.2.2](#proposition-centered-shift-families-and-the-critical-trace-radius). For a lift which stays bounded on a fixed larger parameter polydisk the relative slope at scale $1/q$ exceeds three by at least $c/(1+\log q)^2$ given the quantitative hypotheses in [Proposition 41.2.7(iii)](#part-a-radial-identity-centered-lifts-and-gain-at-the-selection-radius). At scales $o(q^{-2})$ of a single lift bounded up to $c/q$, the coefficient becomes $2+\sqrt5$ even in a prescribed frame. Finally, saturation of the tensor estimate of [Proposition 41.1.2](#proposition-tensor-inverse-costs-and-the-range-of-the-pair-trace) forces conditional moments of the projective direction of the pair, strengthening the slope bounds in **every** frame. At orders tending to infinity even a bounded normalized tensor cost implies a bound on the relative entropy of the product of Haar and uniform projective measures against the joint law reweighted to Haar.

<a id="part-a-radial-identity-centered-lifts-and-setup"></a>

#### (i) Setup

Throughout use the selected rows $F$ of [Proposition 40.1.7](harmonic-metrics-and-kernel-projections.md#proposition-stability-under-analytic-row-perturbations) with a fixed gap $0<\delta\le r=|F|\le1$ on the closed bidisk, the inverse cost $M\to\infty,\ \lambda=M^{-1}$, and $q=(1+\log M)(1+\log(1+\log M))^2,\ \Lambda=C_\delta q$. Use either of the two norming laws of [Proposition 41.2.2(i)](#part-centered-shift-families-and-the-critical-two-choices-of-norming-law) with exactly the notation there. In particular $H$ is the closure of the algebra in second norm on the law $\mu$, $\mathcal B=H\cap L^\infty(\mu)$, and $\ell$ is integration. The row and derivative matrix $U,N_*$ are those in [(33.2.7)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises-2)–[(33.2.8)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises-3), where $N_*$ denotes the matrix called $N$ there. Thus

$$
F\wedge U=\lambda,\quad U=F\operatorname{adj}N_*,\quad
 T_*=\tfrac12\operatorname{tr}N_*,\quad T=(T_*-a)/D,\quad
 h=(UF^*/r^2-a)/D,\quad J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.
$$

 The weight $b$ is $Dr$ for [Proposition 36.2.1](normal-actions-at-the-slice-threshold.md#proposition-a-norming-phase-and-its-analytic-powers-in-operator-norm), and one for the ordinary inverse law of [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects). For both versions $D,D^{-1},h,h^{-1},b,b^{-1}$ are bounded, $|h|Dr=b(1+O_\delta(\lambda^2))$, and [(41.2.11)](#equation-centered-shift-families-and-the-critical-trace-two-choices-of-norming-law), [(41.2.19)](#equation-centered-shift-families-and-the-critical-trace-coefficients-of-a-radial-substitution-3) give

<a id="equation-a-radial-identity-centered-lifts-and-the-setup"></a>

$$
\begin{aligned}
 |\ell(y/h)|&\le C_\delta\lambda^2\|y\|_2,\qquad
 |\ell(FX)|\le C_\delta\lambda\|X\|_2,\\
 |\ell(h^j y)-(j+1)\ell(T^j y)|
      &\le \lambda\Lambda^{j+4}\|y\|_2,\qquad j\ge0.
 \end{aligned}
\tag{41.2.72}
$$

 Here $y\in H,X\in H^2$ (two entries). The exponential choice of constants in the last bound follows directly by dividing [(33.2.11)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-powers-with-no-linear-term-3) at $j+1$ by $h$ and using the first bound, as in [Proposition 41.2.2(iii)](#part-centered-shift-families-and-the-critical-coefficients-of-a-radial-substitution). Both the error and the norm of the analytic multiplier there cost at most a fixed base to the power $j+2$ times $q^{j+2}$. We increase $C_\delta$ once.

Assume [(41.2.12)](#equation-centered-shift-families-and-the-critical-trace-two-choices-of-norming-law-2), namely

$$
Tg=d+F Y',\quad g\in\mathcal B,\quad |hg|\le1,\quad
 \|Y'\|_2\le M^\beta,\quad Y'\in H^2,\quad
 0\le\beta<1,\qquad d\to x=\sqrt2-1,\quad d\ \text{real}.
$$

 Write $z=hg,\ w=(z-x)/(1-xz)$. The limiting law of $w$ is $f\,dm,\ f(w)=1+\Re w$, on the unit circle by [(41.2.18)](#equation-centered-shift-families-and-the-critical-trace-coefficients-of-a-radial-substitution-2), with normalized Haar measure $m$. When convenient we instead use $w_d=(z-d)/(1-dz)$, with $\|w_d-w\|_\infty=o(1)$. Set $t_d=d/(1-d^2)$.

For any constant unitary $Q$, possibly changing with the row, let $Y(t)$ be a joint algebra column solving

$$
(F-t^t Q^*)Y(t)=\lambda,\qquad
 C(s)=\sup_{u\in\mathbb T^2,\ |t|_\infty\le s}|Y(t)(u)|/b(u).
$$

 The parameter here has radius $s$. Use $v=|FQ|_\infty$. We call $Y$ centered at scale $\rho$ if $C(0)\le1+o(\rho)$.

<a id="part-a-radial-identity-centered-lifts-and-an-identity-along-a-radial-segment"></a>

#### (ii) An identity along a radial segment

Let $0<\rho<R<1/2,\ C(R)=O(1)$. Substitute $t^t=\tau FQ,\ |\tau|\le\rho$, pointwise in the base variables, and write

$$
U_\tau=Y(t)^tJ,\qquad H_\tau=U_\tau F^*/(D r^2 h),\qquad
 Z_*=1-T/h .
$$

 Then

<a id="equation-a-radial-identity-centered-lifts-and-the-an-identity-along-a-radial-segment"></a>

$$
\boxed{\quad
 H_\tau=(1-\tau)H_0+
  \big[(1-\tau)^{-1}-(1-\tau)\big]Z_*+F L_\tau/h,\quad
 \|L_\tau\|_\infty\le C|\tau|(\Lambda+(R-\rho)^{-1}) .
 \quad}
\tag{41.2.73}
$$

 Here $L_\tau$ is an algebra column, holomorphic in $\tau$. Constants in the estimates about $Y$ may depend on its stated larger-radius bound.

Indeed $F\wedge U_\tau=\lambda/(1-\tau)$, so $U_\tau=U/(1-\tau)-a_\tau F$ for a uniformly bounded algebra scalar, by local division and the gap. Use shift coordinates $u^t=t^tQ^*$, and at $u^t=\tau F$ let $N_\tau$ have rows $-\partial_{u_i}(Y(t)^tJ)$. Cauchy gives $\|N_\tau\|_\infty=O((R-\rho)^{-1})$, with an absolute factor for changing coordinates. Differentiating the wedge equation and using the two-by-two adjugate gives

$$
(1-\tau)F\operatorname{adj}N_\tau=U_\tau,\quad
 U_\tau'=-F N_\tau,\qquad
 a_\tau'=a_\tau/(1-\tau)+\operatorname{tr}N_\tau .
$$

 For the last identity use $N_\tau+\operatorname{adj}N_\tau=(\operatorname{tr}N_\tau)I$. The columns of

$$
\operatorname{adj}N_\tau-
       \operatorname{adj}N_* /(1-\tau)^2+a_\tau I/(1-\tau)
$$

 are in the kernel of $F$, hence algebra multiples of $(FJ)^t$ bounded by $C(\Lambda+(R-\rho)^{-1})$. These divisions are holomorphic in $\tau$ by the same local formulas. Taking traces gives

$$
a_\tau'=2T_* /(1-\tau)^2-a_\tau/(1-\tau)+F B_\tau
$$

 with the same bound on $B_\tau$. Integration gives

$$
a_\tau=(1-\tau)a_0+
  \big[(1-\tau)^{-1}-(1-\tau)\big]T_*+
        (1-\tau)F\int_0^\tau B_s/(1-s)\,ds .
$$

 Substitution proves [(41.2.73)](#equation-a-radial-identity-centered-lifts-and-the-an-identity-along-a-radial-segment). In particular the last term is divided by $h$ only on the law. The formula makes no assertion that $1/h$ belongs to the algebra.

For later use, the following consequences of [(41.2.72)](#equation-a-radial-identity-centered-lifts-and-the-setup) hold for all $j\ge0$, increasing $\Lambda$ if necessary:

<a id="equation-a-radial-identity-centered-lifts-and-the-an-identity-along-a-radial-segment-2"></a>

$$
\begin{aligned}
 \ell(z^j)&=(j+1)d^j+O\big(\lambda M^\beta\Lambda^{2j+8}\big),\\
 \ell(Z_* z^j)&=d^j+O\big(\lambda M^\beta\Lambda^{2j+8}\big),\\
 |\ell((F L/h) z^j)|&\le\lambda\Lambda^{2j+8}\|L\|_2
                                \qquad(L\in H^2).
 \end{aligned}
\tag{41.2.74}
$$

 For $j\ge1$ compare with the powers of $Tg$ by [(41.2.72)](#equation-a-radial-identity-centered-lifts-and-the-setup) at $j,j-1$, and telescope $(Tg)^j-d^j$ using the row estimate and the single controlled difference $F Y'$. In the last line use [(41.2.72)](#equation-a-radial-identity-centered-lifts-and-the-setup) at $j-1$ with $y=FLg^j$, then use its row estimate on $T^{j-1}FLg^j$. At $j=0$ use the first bound of [(41.2.72)](#equation-a-radial-identity-centered-lifts-and-the-setup). All growing powers are absorbed by a fixed increase of the exponential base.

<a id="part-a-radial-identity-centered-lifts-and-gain-at-the-selection-radius"></a>

#### (iii) Gain at the selection radius

Put $B=1+\log q$. Fix constants $c_1,c_2,c_3>0$ and consider

$$
c_1/q\le\rho\le c_2/q,\quad R=(1+c_3)\rho,\quad C(R)=O(1),
 \quad C(0)\le1+O(\rho^2),\qquad |d-x|\le B^{-10}.
$$

 Then for some $c>0$ and all sufficiently late rows,

<a id="equation-a-radial-identity-centered-lifts-and-the-gain-at-the-selection-radius"></a>

$$
\frac{C(\rho)-1}{\rho}\ge3+c B^{-2}.
\tag{41.2.75}
$$

 The constant can depend on the fixed data, including the upper bounds in the hypotheses. No special choice of frame is required.

Set $C'=C(\rho)(1+C_\delta\lambda^2)$ large enough to bound $|H_\tau|$ for $|\tau|\le\rho$, and $\alpha=(C'-1)/\rho$. It suffices to work on indices with $\alpha\le4$, and we may take $\alpha\ge2$ eventually by [(41.2.15)](#equation-centered-shift-families-and-the-critical-trace-the-estimate-3). From [(41.2.17)](#equation-centered-shift-families-and-the-critical-trace-coefficients-of-a-radial-substitution) and the sharper center bound we get

$$
\|1-\Re H_0\|_1=O(\rho^2),\qquad \|H_0-1\|_2=O(\rho).
$$

 The first follows by separating positive and negative parts, the second by expanding the square. Define

$$
B_0=(C'-\Re H_0)/\rho,\qquad
 A=B_0-(H_{-\rho}-H_0)/\rho.
$$

 Then $\Re A\ge0,\ B_0\ge0,\ \|B_0-\alpha\|_1=O(\rho)$. Crucially,

<a id="equation-a-radial-identity-centered-lifts-and-the-gain-at-the-selection-radius-2"></a>

$$
|A|\le K+E,\qquad K=C_1 B,\quad E\ge0,\qquad \ell(E)=O(B\rho).
\tag{41.2.76}
$$

 Indeed each nonconstant coefficient of $H_{\rho\zeta}$ in $\zeta$ has modulus at most $2\rho B_0$, by a Fourier coefficient of $C'-\Re H_{\rho\zeta}$. Beyond $C_2 B$ coefficients use the larger-radius Cauchy bound $O((1+c_3)^{-k})$. Choose $C_2$ so the sum of that tail is at most $\rho$. This proves [(41.2.76)](#equation-a-radial-identity-centered-lifts-and-the-gain-at-the-selection-radius-2) with $K\ge B$, using $E=(1+2\lceil C_2 B\rceil)|B_0-\alpha|$.

By [(41.2.73)](#equation-a-radial-identity-centered-lifts-and-the-an-identity-along-a-radial-segment),

$$
A=B_0-H_0+\frac{2+\rho}{1+\rho} Z_*-
                F L_{-\rho}/(\rho h),\qquad
             \|L_{-\rho}/\rho\|_\infty=O(q).
$$

 Consequently for integers $0\le j\le B^{12}$ one has

<a id="equation-a-radial-identity-centered-lifts-and-the-gain-at-the-selection-radius-3"></a>

$$
\begin{aligned}
 \ell(w_d^j)
   &=\mathbf1_{j=0}+t_d\mathbf1_{j=1}+o(B^{-50}),\\
 \ell(A w_d^j)
   &=(\alpha+1)\mathbf1_{j=0}
                    +(\alpha-1)t_d\mathbf1_{j=1}+o(B^{-50}).
 \end{aligned}
\tag{41.2.77}
$$

 Here and below the error at these degrees is uniform. To verify this directly, $B_0-H_0$ differs from $\alpha-1$ in first norm by $O(\rho)$. In the other terms and the first line expand $w_d(z)^j$ through degree $\lceil B^{14}\rceil$. Every Taylor coefficient has modulus at most one on using the unit disk. The tail in uniform norm, and at $d$ with its first derivative, is $O(\exp(-c' B^{14}))$ by Cauchy at radius $1.1$, where the modulus is at most $C^{B^{12}}$. Even a factor $O(q)$ is harmless here. The truncated errors in [(41.2.74)](#equation-a-radial-identity-centered-lifts-and-the-an-identity-along-a-radial-segment-2) tend to zero faster than any fixed power of $1/B$, since $B^{14}\log\Lambda=o(\log M)$ and $\beta<1$ is fixed. The ideal functionals are $p(d)+d p'(d)$ and $p(d)$ respectively for $1,Z_*$. This gives [(41.2.77)](#equation-a-radial-identity-centered-lifts-and-the-gain-at-the-selection-radius-3).

On an auxiliary probability space let $u$ be a circle point with conditional Poisson law at $w_d$, taking a point mass at a boundary value. We keep $A,E$ from the base. Thus [(41.2.77)](#equation-a-radial-identity-centered-lifts-and-the-gain-at-the-selection-radius-3) holds with $u$ in place of $w_d$. Put $\tau=B^{-8}$, $s=1-\tau$ and

$$
p_s(u)=-\frac{(1-u)^2}{(1+s u)^2},\qquad
       a_s(u)=\frac{|1-u|^2}{|1+s u|^2}.
$$

 From [(41.2.77)](#equation-a-radial-identity-centered-lifts-and-the-gain-at-the-selection-radius-3) we obtain

<a id="equation-a-radial-identity-centered-lifts-and-the-gain-at-the-selection-radius-4"></a>

$$
\Re\mathbb E[A p_s(u)]
  =-(\alpha+1)+2(1+s)(\alpha-1)t_d+o(B^{-3})
  =\alpha-3+o(B^{-2}).
\tag{41.2.78}
$$

 Also

$$
\mathbb E |1+s u|^{-2}=O(1),\qquad
  \mathbb E |1+s u|^{-4}=O(\tau^{-1}).
$$

 Indeed each of these tests and $p_s$ may be integrated with the first two Fourier modes prescribed in [(41.2.77)](#equation-a-radial-identity-centered-lifts-and-the-gain-at-the-selection-radius-3), up to $o(B^{-3})$. For the real tests use conjugation as well. Their full sums of absolute coefficients are $O(\tau^{-4})$ by the geometric expansions, and the tails beyond $B^{12}$ cost $O(\tau^{-4}e^{-c' B^4})$, by taking $s$ to $\sqrt s$ in the absolute sums. This also absorbs the bound on $\mathbb E|A|$. For the real tests the resulting integrals have density $1+2t_d\Re u$, bounded in absolute value by $C(|1+u|^2+B^{-10})$. Now $|1+s u|^2=\tau^2+s|1+u|^2$. Integration in angular distance $y$ from $-1$ gives the two bounds by comparison with $(y^2+B^{-10})/(\tau^2+y^2)^j,\ j=1,2$.

On the circle one has $|p_s-a_s|\le 8\tau |1+s u|^{-3}$ by subtracting their numerators over the common denominator. Cauchy–Schwarz and [(41.2.76)](#equation-a-radial-identity-centered-lifts-and-the-gain-at-the-selection-radius-2) therefore give

$$
|\mathbb E[A(p_s-a_s)]|
       \le C K\sqrt\tau+O(\tau^{-2}B\rho)=o(B^{-2}).
$$

 Finally $\mathbb E\Re A=\alpha+1+o(1)$, and at most one unit of this mass is in $|1-u|\le c_0/K$, for sufficiently small fixed $c_0>0$. Indeed if $b'=c_0/K$, the Poisson kernel at $1-b'$ is at least $1/(4b')$ there, and its mean is at most three on a tail by [(41.2.77)](#equation-a-radial-identity-centered-lifts-and-the-gain-at-the-selection-radius-3) and its geometric expansion. Use [(41.2.76)](#equation-a-radial-identity-centered-lifts-and-the-gain-at-the-selection-radius-2) and $12 c_0<1/2$. On the complement $a_s\ge c_0^2/(4K^2)$. Positivity of $\Re A$ now gives $\Re\mathbb E[Aa_s]\ge c'/K^2$. Combine with [(41.2.78)](#equation-a-radial-identity-centered-lifts-and-the-gain-at-the-selection-radius-4) and $(C'-C(\rho))/\rho=o(B^{-2})$ to prove [(41.2.75)](#equation-a-radial-identity-centered-lifts-and-the-gain-at-the-selection-radius).

<a id="part-a-radial-identity-centered-lifts-and-a-slope-bound-for-the-same-family-at-small-radii"></a>

#### (iv) A slope bound for the same family at small radii

Assume $M\rho/\Lambda^p\to\infty$ for each fixed $p>0$, $C(0)\le1+o(\rho)$, $C(R)=O(1)$ and $\rho=o(R^2)$, with $R<1/2$. This includes $R=c/q,\ \rho=o(q^{-2})$ subject to the indicated lower size requirement on $\rho$. No rate in $d\to x$ is needed. Put

$$
\alpha_*=2+\sqrt5,\qquad a_*=1/\alpha_*,\qquad
 W(w)=\frac{|1-a_* w|^2}{1+a_*^2}.
$$

 Along a subsequence with $(C(\rho)-1)/\rho\to\alpha<\infty$, take a joint limiting law of $F,w,v$. Then

<a id="equation-a-radial-identity-centered-lifts-and-the-a-slope-bound-for-the-same"></a>

$$
\boxed{\qquad
       \alpha\int W(w)\,\mathbb E[v\mid w]\,dm(w)
                    \ge \alpha_* .
       \qquad}
\tag{41.2.79}
$$

 The integral uses Haar measure, equivalent to $f\,dm$. In particular the slope is at least $\alpha_*$ and equality requires $v=1$ almost surely in every such limit.

To prove this, at each base point put

$$
\mathcal H(t)=Y(t)^t J F^*/(D r^2 h),\qquad l=H'_0
$$

 where the derivative in $l$ is with respect to $\tau$ in [Proposition 41.2.7(ii)](#part-a-radial-identity-centered-lifts-and-an-identity-along-a-radial-segment). For any parameter direction $e$ with $|e|_\infty\le1$, Cauchy gives

$$
\mathcal H(\rho e)=H_0+\rho\,\mathcal H'(0)e+O(\rho^2/R^2).
$$

 Take real parts and maximize over all complex phases and directions. Since $l$ corresponds to direction $(FQ)^t$, we have $|l|\le \alpha v+E$ with $E\ge0,\ \ell(E)\to0$. Indeed the upper bound before multiplication by $v$ is $(C'-\Re H_0)/\rho+O(\rho/R^2)$, with $C'$ as in [Proposition 41.2.7(iii)](#part-a-radial-identity-centered-lifts-and-gain-at-the-selection-radius) and $\|1-\Re H_0\|_1=o(\rho)$ by [(41.2.17)](#equation-centered-shift-families-and-the-critical-trace-coefficients-of-a-radial-substitution). Also $\|H_0-1\|_2=o(1)$. Differentiating [(41.2.73)](#equation-a-radial-identity-centered-lifts-and-the-an-identity-along-a-radial-segment) gives

$$
l=-H_0+2Z_*+F L'_0/h,\qquad
         \|L'_0\|_\infty\le C(\Lambda+R^{-1}).
$$

 Thus by [(41.2.74)](#equation-a-radial-identity-centered-lifts-and-the-an-identity-along-a-radial-segment-2), $\ell(l z^j)=(1-j)d^j+o(1)$ for each fixed $j\ge0$. The errors tend to zero by the lower size hypothesis. Since $\ell(|l|)$ is bounded we may pass to polynomial tests of $w$ by uniform analytic polynomial approximation in $z$. Equivalently the functional on $z$ is $p(x)-x p'(x)$. Hence

$$
\ell(l p(w))\longrightarrow p(0)-p'(0)/2.
$$

 For the limit one may clip $l$ to $|l|\le\alpha v$ with $o(1)$ first norm error and take a further joint weak limit. Let $L(w)$ be its conditional mean. It satisfies $|L|\le\alpha\mathbb E[v\mid w]$. The preceding moment identity implies $L$ has no negative Fourier modes and

$$
L(0)=-1,\qquad L'(0)=4.
$$

 Indeed $(1+w)^2 L=2w f L$ has no negative modes and has constant and linear coefficients $-1,2$. Divide by $(1+t w)^2$ and let $t\uparrow1$ by dominated convergence as in [Proposition 41.2.2(iv)](#part-centered-shift-families-and-the-critical-a-positive-measure-from-the-shift-family). Here values and derivatives at zero refer to the analytic extension. With $\phi(w)=(w-a_*)/(1-a_* w)$, one has

$$
\int \bar\phi L\,W\,dm
  =\frac{1}{1+a_*^2}\int(\bar w-2a_*+a_*^2 w)L\,dm
  =\frac{4+2a_*}{1+a_*^2}=\alpha_*.
$$

 Taking absolute values proves [(41.2.79)](#equation-a-radial-identity-centered-lifts-and-the-a-slope-bound-for-the-same). If $\alpha=\alpha_*$, equality forces $L=\alpha_*\phi$ and the clipped $l$ itself has this value almost surely, by equality in the disk bound on its conditional mean.

There is a further tradeoff with the symmetric tensor from **this** derivative. In the coordinates $u^t=t^t Q^*$, write $Y=Y(0)+V u+\cdots$. Then $F V=Y(0)^t$ and $E_2=(V+V^t)/2$ satisfies $F^{\otimes2}E_2=\lambda$, identifying the matrix with the tensor. Put

<a id="equation-a-radial-identity-centered-lifts-and-the-a-slope-bound-for-the-same-2"></a>

$$
Z_2=F E_2 J F^*/(D r^2 h)
                       =(l+H_0)/2 .
\tag{41.2.80}
$$

 In the phase version define $K_2'=\|E_2\|_\infty/(\sqrt2 D)$ using the Hilbert–Schmidt norm. Since $|Z_2|\le K_2'$ by [(41.1.17)](#equation-tensor-inverse-costs-and-the-range-of-extracting-a-trace-correction-from-a-2), $\alpha=\alpha_*$ forces

$$
\liminf K_2'\ge \left\|\frac{1+\alpha_*\phi}{2}\right\|_\infty
                  =\frac{2}{1-a_*}.
$$

 For the converse, if $K_2'\to2$, [Proposition 41.2.7(v)](#part-a-radial-identity-centered-lifts-and-projective-moments-forced-by-the-tensor-bound) shows $Z_2\to2w$ in second norm. Then $L=4w-1$ forces $\alpha\ge5$, by the essential supremum on the circle. This concerns the tensor furnished by the lift. The optimal tensor cost alone need not control the size of $E_2$.

<a id="part-a-radial-identity-centered-lifts-and-projective-moments-forced-by-the-tensor-bound"></a>

#### (v) Projective moments forced by the tensor bound

Here use the **phase version**. Suppose there are orders $n\ge2$, allowed to vary, and symmetric algebra tensors $E_n$ satisfying

$$
F^{\otimes n}E_n=\lambda,\qquad
       K=\frac{\|E_n\|_\infty}{\sqrt n D}\longrightarrow2 .
$$

 This includes saturation of [(41.1.13)](#equation-tensor-inverse-costs-and-the-range-of-setup-and-conclusions-2) at the critical radius by taking near-minimizers. Take any joint limit of $F,w$. Write $\widehat F=F/r$ and let $u$ range over constant unit columns of length two. For every fixed $p\ge1$ with $n\ge p+1$ eventually we have

<a id="equation-a-radial-identity-centered-lifts-and-the-projective-moments-forced-by-the-tensor"></a>

$$
\boxed{\qquad
      \mathbb E\big[|\widehat F u|^{2p}\mid w\big]=\frac1{p+1}.
       \qquad}
\tag{41.2.81}
$$

 If $n\to\infty$, the projective direction has the law induced by uniform probability on the complex unit sphere, independently of $w$. This asserts nothing about the common scalar phase of $F$.

**Proof.** Write $E_j$ for the contraction with $n-j$ copies of $F$, $1\le j\le n$, and set $Z=E_1^t J F^*/(D r^2 h)$, agreeing with [(41.2.80)](#equation-a-radial-identity-centered-lifts-and-the-a-slope-bound-for-the-same-2) at order two. By [Proposition 41.1.2(ii)](#part-tensor-inverse-costs-and-the-range-extracting-a-trace-correction-from-a-symmetric-inverse)–[Proposition 41.1.2(iii)](#part-tensor-inverse-costs-and-the-range-the-weighted-moment-bound), $|Z|\le K r^{n-2}$ and $\ell(Zp_0(w))\to p_0(0)$ for every analytic polynomial $p_0$. For the latter use [(41.1.19)](#equation-tensor-inverse-costs-and-the-range-of-the-weighted-moment-bound) at fixed powers of $z$ and uniform approximation. If $Z_\circ$ is a limiting conditional mean given $w$, the same division by $(1+t w)^2$ as in [Proposition 41.2.7(iv)](#part-a-radial-identity-centered-lifts-and-a-slope-bound-for-the-same-family-at-small-radii) shows $Z_\circ$ is analytic with $Z_\circ(0)=0,\ Z_\circ'(0)=2$. Its bound two forces $Z_\circ=2w$ by the Schwarz lemma. The modulus saturates the disk bound, so the limiting variable equals its conditional mean. Taking all subsequences proves

<a id="equation-a-radial-identity-centered-lifts-and-the-projective-moments-forced-by-the-tensor-2"></a>

$$
\|Z-2w\|_2\longrightarrow0 .
\tag{41.2.82}
$$

 In particular $r\to1$ in probability if $n\ge3$ eventually.

We use one entry of each contracted tensor. With $k'=(-f_2,f_1)^t$, for fixed $j\le n$ the entries of $-E_j/D$ differ in second norm by $o(1)$ from

<a id="equation-a-radial-identity-centered-lifts-and-the-projective-moments-forced-by-the-tensor-3"></a>

$$
h Z\sum_{a=1}^j k'_{i_a}
                       \prod_{l\ne a}\frac{\bar f_{i_l}}{r^2}.
\tag{41.2.83}
$$

 Indeed the component of $E_1$ perpendicular to $F^*$ is $-DhZ k'$, and the formula gives the components with one perpendicular slot by symmetry and contraction. The all-parallel component of $E_j$ has norm $\lambda r^{-j}=o(1)$. For the rest use the coefficient formula in [(41.1.16)](#equation-tensor-inverse-costs-and-the-range-of-extracting-a-trace-correction-from-a). The norm of the one-perpendicular component of $E_n$ is $\sqrt n D\,r^{2-n}|Z|$, so its squared norm divided by $nD^2$ tends to four in first norm by [(41.2.82)](#equation-a-radial-identity-centered-lifts-and-the-projective-moments-forced-by-the-tensor-2) and the pointwise upper bound $K^2$. All other components together have squared norm $o(nD^2)$ after integration. On contraction to $j$, squared coefficients in the components with at least two perpendicular slots decrease by a factor at most $j/n$. This proves [(41.2.83)](#equation-a-radial-identity-centered-lifts-and-the-projective-moments-forced-by-the-tensor-3), including for bounded orders. Also $\|E_j\|_\infty=O_{j,\delta}(1)$ by [(41.1.16)](#equation-tensor-inverse-costs-and-the-range-of-extracting-a-trace-correction-from-a).

First let $s_1=|f_1|^2/r^2$, and set $P_p(s)=s^p-p s^{p-1}(1-s)$. Taking the entry with $p$ indices one and one index two in [(41.2.83)](#equation-a-radial-identity-centered-lifts-and-the-projective-moments-forced-by-the-tensor-3) and multiplying by $f_1^{p-1}$ gives an analytic approximant $y_p$ satisfying

<a id="equation-a-radial-identity-centered-lifts-and-the-projective-moments-forced-by-the-tensor-4"></a>

$$
\|y_p-h Z P_p(s_1)\|_2\to0,\qquad
              y_p=F X_p,\qquad \|X_p\|_\infty=O_{p,\delta}(\Lambda^2).
\tag{41.2.84}
$$

 For $p\ge2$ the factor $f_1^{p-1}$ alone gives the last assertion. For $p=1$, every entry of $E_2$ is a row multiple of this cost. In fact $U-E_1^tJ=a_nF$ and the matrix $\operatorname{adj}N_*-E_2J-a_nI$ has kernel columns of cost $O_\delta(\Lambda)$, as in [(41.1.18)](#equation-tensor-inverse-costs-and-the-range-of-extracting-a-trace-correction-from-a-3). Its trace gives $2(T_*-a_n)$ as a row multiple of that cost. The entries of $T_* I-N_*$ are row multiples of cost $O_\delta(\Lambda^2)$ by [(33.2.7)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises-2)–[(33.2.8)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises-3). Since $\operatorname{adj}N_*=2T_*I-N_*$, the assertion follows.

By the last line of [(41.2.74)](#equation-a-radial-identity-centered-lifts-and-the-an-identity-along-a-radial-segment-2), $\ell(y_p p_0(w)/h)\to0$ for every analytic polynomial $p_0$. For the passage from powers of $z$ to $p_0(w)$ use the bounded norm of $y_p$. From [(41.2.82)](#equation-a-radial-identity-centered-lifts-and-the-projective-moments-forced-by-the-tensor-2)–[(41.2.84)](#equation-a-radial-identity-centered-lifts-and-the-projective-moments-forced-by-the-tensor-4) it follows that the **real** function $D_p(w)=\mathbb E[P_p(s_1)\mid w]$ satisfies

$$
\int w f(w) D_p(w) p_0(w)\,dm(w)=0 .
$$

 Thus $(1+w)^2D_p$ has no nonpositive Fourier modes. Dividing as in [Proposition 41.2.7(iv)](#part-a-radial-identity-centered-lifts-and-a-slope-bound-for-the-same-family-at-small-radii) shows $D_p$ has no nonpositive modes either. Reality forces $D_p=0$. This gives $(p+1)\mathbb E[s_1^p\mid w]=p\,\mathbb E[s_1^{p-1}\mid w]$, proving the stated moments for the first coordinate.

Any $u$ is the first column of a determinant-one unitary $Q_0$. In [(41.2.83)](#equation-a-radial-identity-centered-lifts-and-the-projective-moments-forced-by-the-tensor-3) apply $Q_0^*$ in each free slot. This replaces $F$ by $FQ_0$ since $Q_0^* k'(F)=k'(FQ_0)$, and preserves the controlled row representations in [(41.2.84)](#equation-a-radial-identity-centered-lifts-and-the-projective-moments-forced-by-the-tensor-4). The argument therefore applies to $s_1=|\widehat F u|^2$ without any change of law or trace. Intersecting the full-measure sets for a countable dense family and using continuity gives the identities for all $u$ together. For all orders these identities determine the law of $\widehat F^*\widehat F$: compare coefficients as polynomials in $u,\bar u$ after homogeneous extension, then use polynomial density on the compact matrix range. Uniform sphere probability has these moments since the squared modulus of one coordinate is uniform on $[0,1]$, by normalizing two independent complex Gaussians. This proves [(41.2.81)](#equation-a-radial-identity-centered-lifts-and-the-projective-moments-forced-by-the-tensor) and its independence assertion.

<a id="part-a-radial-identity-centered-lifts-and-a-domination-estimate-without-saturation"></a>

#### (vi) A domination estimate without saturation

Still use the phase version. Suppose now $n\to\infty$ but only $K\to K_0<\infty$, with no requirement that $K_0=2$. Put $P=\widehat F^*\widehat F$ and let $\sigma$ be its law for uniform sphere probability. Take a joint limit of $F,w,Z$. For every continuous function $a_1$ on the compact space of rank-one orthogonal projections in dimension two, the boundary function

$$
D_{a_1}(w)=\frac{\mathbb E[Z a_1(P)\mid w]}{2w}
$$

 has no negative Fourier modes and satisfies

<a id="equation-a-radial-identity-centered-lifts-and-the-a-domination-estimate-without-saturation"></a>

$$
D_{a_1}(0)=\int a_1\,d\sigma,\qquad
       |D_{a_1}(w)|\le \tfrac12 K_0\,\mathbb E[|a_1(P)|\mid w] .
\tag{41.2.85}
$$

 In particular, even when the conditional mean of $Z$ has modulus strictly less than $K_0$, every analytic polynomial $p_0$ gives the positive measure inequality

<a id="equation-a-radial-identity-centered-lifts-and-the-a-domination-estimate-without-saturation-2"></a>

$$
\int |p_0(w)|^2\,\operatorname{Law}(P\mid w)\,dm(w)
       \ \ge\ \frac{2|p_0(0)|^2}{K_0}\,\sigma .
\tag{41.2.86}
$$

 Notice the change to Haar from the actual marginal $f\,dm$.

Indeed [(41.2.83)](#equation-a-radial-identity-centered-lifts-and-the-projective-moments-forced-by-the-tensor-3) still holds for each fixed $j$. In [(41.1.16)](#equation-tensor-inverse-costs-and-the-range-of-extracting-a-trace-correction-from-a) the squared contraction factor for at least two perpendicular slots is at most $j(j-1)/(n(n-1))$, enough to absorb the $O(n D^2)$ squared bound without using [(41.2.82)](#equation-a-radial-identity-centered-lifts-and-the-projective-moments-forced-by-the-tensor-2). Equations [(41.2.84)](#equation-a-radial-identity-centered-lifts-and-the-projective-moments-forced-by-the-tensor-4) and the rotation argument still hold, with $Z$ left in place. Thus for $S=|\widehat F u|^2$ and fixed $p\ge1$ we obtain

$$
\int f(w)\mathbb E[Z P_p(S)\mid w] p_0(w)\,dm(w)=0 .
$$

 Writing $B_p=\mathbb E[Z P_p(S)\mid w]$, we find $(1+w)^2 B_p=2w f B_p$ has zero modes at every frequency below two. By the division argument of [Proposition 41.2.7(iv)](#part-a-radial-identity-centered-lifts-and-a-slope-bound-for-the-same-family-at-small-radii), $B_p$ does too. Hence $D_{P_p(S)}$ is analytic with constant term zero. For $a_1=1$, the comparison with $p_0(0)$ in [Proposition 41.2.7(v)](#part-a-radial-identity-centered-lifts-and-projective-moments-forced-by-the-tensor-bound) still applies, so $D_1$ is analytic with constant term one. The same recurrence and polarization as in [Proposition 41.2.7(v)](#part-a-radial-identity-centered-lifts-and-projective-moments-forced-by-the-tensor-bound) yield [(41.2.85)](#equation-a-radial-identity-centered-lifts-and-the-a-domination-estimate-without-saturation) for polynomial tests on $P$. The pointwise bound comes directly from $|Z|\le K_0$, and uniform approximation extends the claim to continuous tests. Integrating $p_0(w)^2D_{a_1}(w)$ for $a_1\ge0$ and taking absolute values proves [(41.2.86)](#equation-a-radial-identity-centered-lifts-and-the-a-domination-estimate-without-saturation-2). There is no assertion of pointwise domination by $\sigma$ at almost every $w$.

In fact, put $\nu=dm(w)\operatorname{Law}(P\mid w)$ and $\pi=dm\otimes\sigma$. Then

<a id="equation-a-radial-identity-centered-lifts-and-the-a-domination-estimate-without-saturation-3"></a>

$$
\pi\ll\nu,\qquad
          \int \log\frac{d\pi}{d\nu}\,d\pi
                               \le\log(K_0/2).
\tag{41.2.87}
$$

 In particular $\sigma\ll\operatorname{Law}(P\mid w)$ for almost every $w$, a statement about null sets with no uniform bound on the density. The order of the two measures in [(41.2.87)](#equation-a-radial-identity-centered-lifts-and-the-a-domination-estimate-without-saturation-3) matters.

To see this, for a positive continuous function $b_1$ on the circle one can replace $|p_0|^2$ in [(41.2.86)](#equation-a-radial-identity-centered-lifts-and-the-a-domination-estimate-without-saturation-2) by $b_1$ and $|p_0(0)|^2$ by $\exp\int\log b_1\,dm$. Approximate $\log b_1$ uniformly by real trigonometric polynomials $2\Re L_0$ with $L_0$ analytic polynomial, then approximate $\exp L_0$ uniformly on the closed disk by polynomials. Apply this inequality on the cells of a finite Borel partition of projection space with functions $b_1$ chosen independently on each cell. Sum and use convexity of the exponential with weights the $\sigma$-masses. Taking the functions to be the values of $e^{G(w,P)}$ at a selected projection in each cell and letting the mesh tend to zero gives

$$
\int e^G\,d\nu\ge (2/K_0)\exp\int G\,d\pi
$$

 for all real continuous $G$ on the product. It extends to bounded Borel $G$ by approximation in first norm for $\nu+\pi$ with the same uniform bound, using regularity of the two measures. A growing positive multiple of the indicator of a $\nu$-null set proves absolute continuity. For $D_0=d\pi/d\nu$, take $G$ to be $\log D_0$ clipped to $[-j,j]$, with value $-j$ at zero. Then $\int e^G\,d\nu\le1+e^{-j}$. The negative part of $\log D_0$ is $\pi$-integrable by $t\log(1/t)\le1/e$ on $[0,1]$, so passage to the limit proves [(41.2.87)](#equation-a-radial-identity-centered-lifts-and-the-a-domination-estimate-without-saturation-3). The conditional assertion follows by integrating $D_0(w,P)$ against the conditional law on a countable determining family of projection tests and using the common first marginal.

<a id="part-a-radial-identity-centered-lifts-and-consequences-and-limits"></a>

#### (vii) Consequences and limits

Under the saturation hypothesis of [Proposition 41.2.7(v)](#part-a-radial-identity-centered-lifts-and-projective-moments-forced-by-the-tensor-bound), already at $n\ge3$ on a tail, [(41.2.81)](#equation-a-radial-identity-centered-lifts-and-the-projective-moments-forced-by-the-tensor) yields for any limiting frame

$$
\mathbb E[v\mid w]\le v_2=
       \sqrt{\frac{1+1/\sqrt3}{2}}<1.
$$

 Indeed take $S=|\widehat F Q e_1|^2$, so $\mathbb E[(2S-1)^2\mid w]=1/3$ and $v\le\sqrt{(1+|2S-1|)/2}$. Use conditional Cauchy–Schwarz and concavity. Varying frames pass to subsequences by compactness. If $n\to\infty$, one can instead use

$$
v_\infty=4\int_{1/\sqrt2}^1 u^2\,du
$$

 by the full conditional law. With $v_0=v_2$ or $v_\infty$ respectively, the lower bound in [(41.2.79)](#equation-a-radial-identity-centered-lifts-and-the-a-slope-bound-for-the-same) therefore improves to $\alpha_*/v_0$ for the slope. Even for an arbitrary centered lift under just the scale hypotheses of [(41.2.15)](#equation-centered-shift-families-and-the-critical-trace-the-estimate-3) and convexity of $(1-v)/(1+v)$ give the lower bound $3(1+v_0)/(2v_0)>3$. Here we used $\int(1-\Re w)\,dm(w)=1$. In particular the axis concentration necessary for equality in [(41.2.15)](#equation-centered-shift-families-and-the-critical-trace-the-estimate-3) is incompatible with this tensor saturation.

For $n\to\infty$ and merely $K\to K_0<\infty$, put

$$
\kappa_\infty=4\int_{1/\sqrt2}^1
                          \frac{1-u}{1+u}\,u\,du>0 .
$$

 Then [(41.2.86)](#equation-a-radial-identity-centered-lifts-and-the-a-domination-estimate-without-saturation-2) gives the strict bounds, in every frame,

<a id="equation-a-radial-identity-centered-lifts-and-the-consequences-and-limits"></a>

$$
\alpha\ge
 \begin{cases}
  \displaystyle \frac{3}{1-\kappa_\infty/K_0}
            &\text{under the hypotheses of Proposition 41.2.2},\\[5pt]
  \displaystyle \frac{\alpha_*}
       {1-2(1-v_\infty)/(K_0(1+a_*^2))}
            &\text{under the hypotheses of Proposition 41.2.7(iv)}.
 \end{cases}
\tag{41.2.88}
$$

 Indeed $\widehat v=|\widehat F Q|_\infty$ is a continuous function of $P$ for fixed limiting $Q$, and $v\le\widehat v$. Take $p_0=(1-w)/\sqrt2$ and $a_1=\kappa(\widehat v)$, where $\kappa(v)=(1-v)/(1+v)$, in [(41.2.86)](#equation-a-radial-identity-centered-lifts-and-the-a-domination-estimate-without-saturation-2) and use [(41.2.15)](#equation-centered-shift-families-and-the-critical-trace-the-estimate-3). For the second bound take $p_0=(1-a_*w)/\sqrt{1+a_*^2}$ and $a_1=1-\widehat v$, then use [(41.2.79)](#equation-a-radial-identity-centered-lifts-and-the-a-slope-bound-for-the-same). The constants $v_\infty,\kappa_\infty$ are the respective sphere means by the uniform squared-coordinate law. These inequalities only use a bounded sequence of normalized tensor costs at orders going to infinity.

The larger-radius hypothesis in [Proposition 41.2.7(iii)](#part-a-radial-identity-centered-lifts-and-gain-at-the-selection-radius)–[Proposition 41.2.7(iv)](#part-a-radial-identity-centered-lifts-and-a-slope-bound-for-the-same-family-at-small-radii) is attainable with a prescribed near-minimal center, without any bound on the slope. For the selected pairs the shift stability of [Proposition 40.1.7](harmonic-metrics-and-kernel-projections.md#proposition-stability-under-analytic-row-perturbations) and [(41.1.1)](#equation-holomorphic-shift-families-and-inverse-costs-of-selection-estimate) give a joint column normalized by $\lambda$, bounded on a polydisk of radius $c_\delta/q$ in any chosen frame. At zero its difference from a prescribed bounded normalized column is $(FJ)^t$ times a bounded algebra scalar by the gap. Add or subtract the same scalar times $((F-t^t Q^*)J)^t$ throughout the family to prescribe the center. In the ordinary version take a near-minimal inverse normalized by $\lambda$, and in the phase version use the approximants in [Proposition 41.2.2(ii)](#part-centered-shift-families-and-the-critical-the-estimate) with weighted cost $1+O_\delta(\lambda^2)$. Taking the near-minimization slack small enough gives the center hypotheses used here. Cauchy still allows slopes of order $q$. No upper bound of the required size, near saturation of the tensor cost, or critical trace witness has been deduced from failure. One possibility is to seek bounds on the projective law from [(41.2.84)](#equation-a-radial-identity-centered-lifts-and-the-projective-moments-forced-by-the-tensor-4) when the controlled orders stay bounded and the normalized costs exceed two. For a growing order the available upper bound in [Proposition 41.1.1](#proposition-holomorphic-shift-families-and-inverse-costs-of-every-tensor-power) still permits the normalized cost to diverge, so [(41.2.88)](#equation-a-radial-identity-centered-lifts-and-the-consequences-and-limits) leaves that regime open.

<a id="section-exterior-descent-and-finite-rank-extrema"></a>

## 41.3. Exterior descent and finite-rank extrema

Under failure the selected rows have vanishing normalized tensor cost in every fixed degree at least the row length by [Proposition 41.3.3](#proposition-descent-through-exterior-degrees-and-the-mth-tensor-cost). In length three [Proposition 41.3.2](#proposition-a-bound-of-one-sixth-and-a-scalar-constraint-on) gives an upper limit of $1/6$ for the squared first projection. A weighted perturbation in [Proposition 41.3.6](#proposition-a-weighted-perturbation-excludes-the-scalar-extremum-in-length-three) excludes equality even after optimizing over the original exact laws. The proof gives no numerical size for the strict gap.

<a id="proposition-a-second-moment-excludes-the-three-entry-extremum"></a>

### Proposition 41.3.1. A second moment excludes the three-entry extremum (conditional)

Assume failure only. We use the **original** exact norming laws of [Proposition 40.3.2(i)](harmonic-metrics-and-kernel-projections.md#part-two-perturbations-and-the-first-projection-estimates) on the selected parents of [Proposition 40.1.7](harmonic-metrics-and-kernel-projections.md#proposition-stability-under-analytic-row-perturbations) at $m=3$. We obtain

<a id="equation-a-second-moment-excludes-the-three-entry"></a>

$$
\boxed{\qquad \limsup \|Jg\|_2^2\le 0.1713
                                      <3-2\sqrt2 .\qquad}
\tag{41.3.1}
$$

 This improves the limiting bound in [Proposition 40.4.3](harmonic-metrics-and-kernel-projections.md#proposition-exterior-defect-and-the-three-entry-first-projection). The strict improvement concerns a projection estimate, not the slice endpoint itself. A key distinction is that the vanishing second-norm projection of $g_i g_j$ by itself gives no control when it is tested against a product of two varying second norm inputs.

<a id="part-a-second-moment-excludes-the-three-the-smaller-space-and-a-bounded-representative-for-products"></a>

#### (i) The smaller space and a bounded representative for products

Let the original closed bidisk gap be $\delta>0$, so that $\delta-o(1)\le |F|\le1$ on the whole closed bidisk, $\lambda=1/M(F)\to0$ and $b=\lambda(1+\log(1/\lambda))(1+\log(1+\log(1/\lambda)))^2\to0$. At each parent use its exact probability $\nu$, $X=\overline{A(\mathbb D^2)}^{L^2(\nu)}$, $J u=P_X\bar u$, and minimizing column $g=M_F^*1/\lambda$, $Fg=\lambda,\ |g|=1$ almost everywhere. Use first-argument linear inner products.

Take the Hilbert ultraproduct of [Proposition 40.3.5(i)](harmonic-metrics-and-kernel-projections.md#part-representing-a-first-projection-by-an-claim-and-limit-convention)–[Proposition 40.3.5(ii)](harmonic-metrics-and-kernel-projections.md#part-representing-a-first-projection-by-an-representation) along a subsequence realizing the limsup. Use $\mathcal X$ for the analytic space and the **smaller** $\mathcal H$ of [Proposition 40.3.5](harmonic-metrics-and-kernel-projections.md#proposition-representing-a-first-projection-by-an-analytic-kernel-matrix), generated in second norm by global limits with a common uniform bound along the sequence. Denote by $\mathcal L_b$ the closed subspace of the ambient second norm ultraproduct generated by all uniformly essentially bounded sequences, with no analyticity constraint. Thus $\mathcal H\subset\mathcal L_b$, and $\mathcal L_b$ is invariant under conjugation and multiplication by uniformly bounded sequences. Write integrals for ultralimits of pairings, including bilinear ones. The operation $J$ on $\mathcal X$ is coordinatewise, with $\langle v,Ju\rangle=\int vu$.

For **any** $U\in\mathcal X^3$, we claim

<a id="equation-a-second-moment-excludes-the-three-entry-the-smaller-space-and-a-bounded"></a>

$$
\left|\int (g^t U)^2\right|
               \le 6\,\operatorname{dist}(U,\mathcal L_b^3)^2 .
\tag{41.3.2}
$$

 To prove it, fix indices $i,j$ and $r>0$, as large as desired but independent of the sequence. Use the four phases in [Proposition 40.3.2(ii)](harmonic-metrics-and-kernel-projections.md#part-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic-coefficient) with row $h=g_i e_j^t$. For clarity, although [(40.3.10)](harmonic-metrics-and-kernel-projections.md#equation-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic) there was stated for $r\le1/4$, the construction for each fixed $r>0$ works on a sufficiently late tail: the displacement is at most $\lambda r$, and the descent estimate of [Proposition 40.1.7(i)](harmonic-metrics-and-kernel-projections.md#part-stability-under-analytic-row-perturbations-choosing-the-rows) gives relative loss at most $Cbr$, with strict slack by increasing $C$. For the global limit $h$ use the weak passage of [Proposition 40.3.2(ii)](harmonic-metrics-and-kernel-projections.md#part-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic-coefficient). Thus there are global contractions $G(\theta)$ with

$$
(F-\lambda r\theta h)G(\theta)=(1-Cbr)\lambda
                          \quad (\theta=1,i_{\mathbb C},-1,-i_{\mathbb C}).
$$

 Here $i_{\mathbb C}$ denotes the imaginary unit. Write $G_a=\mathbb E_\theta\bar\theta^a G(\theta)$. By pairing with $g$, the unit bounds and [(40.1.40)](harmonic-metrics-and-kernel-projections.md#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the),

$$
\mathbb E\|G(\theta)-g\|_2^2
      \le 2Cbr-2r\Re\int hG_{-1}\,d\nu=O(br).
$$

 Indeed $hG_{-1}=g_i(G_{-1})_j$ retains one $g$ factor with a global contraction as coefficient. This estimate uses no small-$r$ Taylor approximation.

Put $V=G_1/r$, so $F V=\lambda hG_0$. At the individual law, for any two inputs $u,v\in X$,

$$
\int g_i g_j u v\,d\nu
       =\int B_{ij}uv\,d\nu,\qquad
       B_{ij}=g_i(g_j-(G_0)_j)+g^*V .
$$

 Indeed $\int hG_0\, f\,d\nu=\int g^*V f\,d\nu$ for algebra $f$ by the exact adjoint at $1$. Both coefficients are bounded. Approximate the two inputs separately in second norm, so their product converges in first norm. Now $\|B_{ij}\|_\infty\le 2+1/r$ and $\|B_{ij}\|_2\to0$. Multiplication by this coefficient therefore kills $\mathcal L_b$ in the ultraproduct. Subtract the orthogonal projections of $U_i,U_j$ onto $\mathcal L_b$ on the **right hand side only**. Summing over both indices costs at most $3(2+1/r)\operatorname{dist}(U,\mathcal L_b^3)^2$. Send $r\to\infty$ after the sequence limit. This proves [(41.3.2)](#equation-a-second-moment-excludes-the-three-entry-the-smaller-space-and-a-bounded).

<a id="part-a-second-moment-excludes-the-three-two-defects-of-the-analytic-representative"></a>

#### (ii) Two defects of the analytic representative

Hereafter $U=Jg,\ p=\|U\|^2,\ x=JU$. We have $\int g^tU=\langle g,x\rangle=p$. Use $T=T(U)$, $A=T^*g$, $e=g\operatorname{tr}T-Tg$ of [(40.3.45)](harmonic-metrics-and-kernel-projections.md#equation-representing-a-first-projection-by-an-analytic-representation) and [(40.4.36)](harmonic-metrics-and-kernel-projections.md#equation-exterior-defect-and-the-three-entry-first-the-linear-map-and-its-projected-2). We need

<a id="equation-a-second-moment-excludes-the-three-entry-two-defects-of-the-analytic-representative"></a>

$$
\begin{gathered}
      T\in\mathcal H^{3\times3},\quad
      A\perp\mathcal X^3,\quad e\in\ker J,\quad
      \int t\operatorname{tr}T=\int t\,g^t U\quad(t\in\mathcal H),\\
      \|e\|^2+\tfrac12\|2A-(\bar U-x)\|^2
                              \le (p-\|x\|^2)/2 .
 \end{gathered}
\tag{41.3.3}
$$

 We specify why the smaller space suffices. In [Proposition 40.3.5(ii)](harmonic-metrics-and-kernel-projections.md#part-representing-a-first-projection-by-an-representation) use its original construction for each uniformly bounded generating direction and fixed auxiliary $\rho>0$. Use the closed kernel space generated by sequences with **algebra kernel approximants** of a common bound. The outputs at fixed $\rho$ belong to that space: approximate the input directions by algebra directions within vanishing second norm, and in the kernel correction use algebra minimizing columns with exact pairing and norm at most two approaching $g$, as in [Proposition 40.4.3(ii)](harmonic-metrics-and-kernel-projections.md#part-exterior-defect-and-the-three-entry-keeping-algebra-kernel-columns). The perturbed solutions for algebra input are algebra columns by the strict slack. The bound can depend on $\rho$ but is uniform in the parent. Weak closure as $\rho\downarrow0$ and the linear choice and adjoint in [Proposition 40.3.5(ii)](harmonic-metrics-and-kernel-projections.md#part-representing-a-first-projection-by-an-representation) then give [(40.3.45)](harmonic-metrics-and-kernel-projections.md#equation-representing-a-first-projection-by-an-analytic-representation) in this kernel space. For generators the minors forming $e$ have zero limiting $J$ by [(40.3.37)](harmonic-metrics-and-kernel-projections.md#equation-uniform-division-of-exterior-products-of-near-statement-2) with the exact kernel approximants and a bounded normalized inverse, as in [(40.4.33)](harmonic-metrics-and-kernel-projections.md#equation-exterior-defect-and-the-three-entry-first-keeping-algebra-kernel-columns-2). Extend by second norm closure. The inequality uses $\|e\|\le\|\Pi T\|$ by the rank-one calculation [(40.4.34)](harmonic-metrics-and-kernel-projections.md#equation-exterior-defect-and-the-three-entry-first-the-analytic-vector-and-the-missing) and the completion of the square in [(40.4.36)](harmonic-metrics-and-kernel-projections.md#equation-exterior-defect-and-the-three-entry-first-the-linear-map-and-its-projected-2). Thus we need no assertion that the larger space from [Proposition 40.3.6](harmonic-metrics-and-kernel-projections.md#proposition-growing-direction-bounds-and-a-finite-kernel-minimization) consists of uniformly integrable sequences.

Let $\gamma=\sqrt2-1,\ c=\gamma/\sqrt2$. Define

$$
E=e-cg+x/\sqrt2,\qquad
      \Delta=2A-\bar U+x,\qquad \sigma^2=\gamma^2-p .
$$

 Then

<a id="equation-a-second-moment-excludes-the-three-entry-two-defects-of-the-analytic-representative-2"></a>

$$
\boxed{\qquad 2\|E\|^2+\|\Delta\|^2\le\sigma^2,\qquad
           |I|\le12\sigma^2,\quad I=\int(g^t U)^2 .\qquad}
\tag{41.3.4}
$$

 In fact $\langle e,g\rangle=p$ by the trace test at $1$ and $A\perp\mathcal X^3$. Also $\langle e,x\rangle=0$ since $Je=0$. Expanding the first left side, the $\|x\|^2$ terms cancel by [(41.3.3)](#equation-a-second-moment-excludes-the-three-entry-two-defects-of-the-analytic-representative), and the remaining upper bound is $p+2c^2-(4c+2\sqrt2 c)p=\gamma^2-p$. This also proves nonnegativity of $\sigma^2$. Both $A$ and $e$ belong to $\mathcal L_b^3$ by their formulas and the choice of $\mathcal H$. Hence the distance of $\bar U$ from this subspace is at most $\sqrt2\|E\|+\|\Delta\|\le\sqrt2\sigma$. Apply [(41.3.2)](#equation-a-second-moment-excludes-the-three-entry-the-smaller-space-and-a-bounded).

<a id="part-a-second-moment-excludes-the-three-centered-cancellations"></a>

#### (iii) Centered cancellations

Subtract means and set

$$
\begin{aligned}
  w&=\operatorname{tr}T-p,\quad d=g^t U-p,\quad
  k=g^*x-p,\quad y=d-2w,\\
  f&=g^*E-\int g^*E,\qquad a=\Delta^*g-\int\Delta^*g .
 \end{aligned}
$$

 In particular $w\in\mathcal H,\ d,y\in\mathcal X$, while $k,f,a$ need not be analytic. We have $2\|f\|^2+\|a\|^2\le\sigma^2$. The identities needed are

<a id="equation-a-second-moment-excludes-the-three-entry-centered-cancellations"></a>

$$
\begin{aligned}
 y&=\bar k+\sqrt2 k-2 f-a,\\
 \int t k&=-\sqrt2\int t w+\sqrt2\int t f,\qquad
       \int t\bar k=\int t d &&(t\in\mathcal X),\\
       \int t d&=\int t w &&(t\in\mathcal H).
 \end{aligned}
\tag{41.3.5}
$$

 Indeed $g^*e=\operatorname{tr}T-A^*g$, and $2 A^*g=g^t U-x^*g+\Delta^*g$. These give the first line. Since $A\perp\mathcal X^3$, the term $A^*g$ annihilates every $t\in\mathcal X$ under the bilinear integral. This gives the formula for $k$. Also $\langle tg,x\rangle=\int t g^t U$ by $x=JU$, proving the formula for $\bar k$. The last identity is the trace test. Thus no test on all of $\mathcal X$ has been inferred from that trace test.

Taking $t=w$ in the last equation gives $\int w y=-\int w^2$ and therefore

<a id="equation-a-second-moment-excludes-the-three-entry-centered-cancellations-2"></a>

$$
\int y^2=\int d^2=I-p^2 .
\tag{41.3.6}
$$

 For $t\in\mathcal X$ put $R(t)=\int t(\sqrt2 f-2\bar f-\bar a)$, so that

$$
|R(t)|\le C_0\sigma\|t\|,\qquad
             C_0=\sqrt{(1+\sqrt2)^2+1}<2.62 .
$$

 Conjugate the first line of [(41.3.5)](#equation-a-second-moment-excludes-the-three-entry-centered-cancellations) and integrate against $t$. The remaining two lines imply

<a id="equation-a-second-moment-excludes-the-three-entry-centered-cancellations-3"></a>

$$
\langle t,y\rangle=\sqrt2\int t(d-w)+R(t),\quad
 |\langle w,y\rangle|\le C_0\sigma\|w\|,\quad
 \|y\|^2=\sqrt2\left(I-p^2-\int w^2\right)+R(y).
\tag{41.3.7}
$$

 The last equality uses $\int y(d-w)=\int y^2+\int yw$. At $\sigma=0$ these relations would force $\|y\|^2\ge p^2,\ \|w\|^2\ge p^2+\|y\|^2/\sqrt2$ and $\langle w,y\rangle=0$, incompatible with $\|d\|^2\le p-p^2$.

<a id="part-a-second-moment-excludes-the-three-a-quantitative-separation"></a>

#### (iv) A quantitative separation

Write $Y=\|y\|,\ W=\|w\|$. The same argument with errors gives

<a id="equation-a-second-moment-excludes-the-three-entry-a-quantitative-separation"></a>

$$
\begin{aligned}
    Y^2&\ge p^2-12\sigma^2,\\
    W^2&\ge p^2-12\sigma^2+Y^2/\sqrt2-C_0\sigma Y/\sqrt2,\\
    p&\ge p^2+Y^2+4W^2-4C_0\sigma W .
 \end{aligned}
\tag{41.3.8}
$$

 Use [(41.3.6)](#equation-a-second-moment-excludes-the-three-entry-centered-cancellations-2), the real part of [(41.3.7)](#equation-a-second-moment-excludes-the-three-entry-centered-cancellations-3), and $\|g^tU\|^2\le p$ with $d=y+2w$. If $p\ge0.1713$ then $\sigma^2<0.000273,\ \sigma<0.01653$. The first line gives $Y>0.161$, the second gives $W>0.198$ using $1/\sqrt2>0.707,\ C_0/\sqrt2<1.86$. Both quadratics in the lower bounds are increasing from the indicated thresholds. The last line would imply

$$
p\ge 0.1713^2+0.161^2+4(0.198)^2-4(2.62)(0.01653)(0.198)
            >0.1777>\gamma^2,
$$

 a contradiction. This proves [(41.3.1)](#equation-a-second-moment-excludes-the-three-entry) for every choice of original laws along the selected sequence.

The smaller bound still allows $\|Jg\|$ bounded away from zero. The proof uses two analytic inputs in the second moment and makes no claim about higher products without added integrability. One possibility is to use the matrix of second moments $\int g_i g_j U_l U_k$ and its contractions against the kernel representative to remove the scalar loss in [(41.3.8)](#equation-a-second-moment-excludes-the-three-entry-a-quantitative-separation). Another is to exploit the same bounded-annihilator calculation for projections of higher powers against two arbitrary inputs.

<a id="proposition-a-bound-of-one-sixth-and-a-scalar-constraint-on"></a>

### Proposition 41.3.2. A bound of one sixth and a scalar constraint on the analytic matrix (conditional)

Assume failure in row length three. For the selected rows and the **original exact laws** of [Proposition 41.3.1](#proposition-a-second-moment-excludes-the-three-entry-extremum), the estimate improves to

<a id="equation-a-bound-of-one-sixth-and-a"></a>

$$
\boxed{\displaystyle
          \limsup \|Jg\|_2^2\le \frac16 .}
\tag{41.3.9}
$$

 The proof keeps three positive semidefinite quadratic forms. In the equality case there is a scalar $u$ of constant real part $1/6$ in the limiting analytic space, with a prescribed imaginary variance and a matrix identity in [Proposition 41.3.2(iv)](#part-a-bound-of-one-sixth-and-necessary-conditions-at-equality). [Proposition 41.3.2(v)](#part-a-bound-of-one-sixth-and-an-obstruction-to-one-sided-approximation-of-the-scalar) gives a quantitative obstruction to approximating this scalar with real parts bounded below. The argument does not imply the projection vanishes or exclude equality.

<a id="part-a-bound-of-one-sixth-and-the-limiting-spaces-and-the-analytic-representative"></a>

#### (i) The limiting spaces and the analytic representative

Take the parents of [Proposition 40.1.7](harmonic-metrics-and-kernel-projections.md#proposition-stability-under-analytic-row-perturbations) at fixed $m=3$, with a fixed starting gap $\delta>0$, $\delta-o(1)\le |F|\le1$ throughout the closed bidisk, and normalized inverse pairing $\lambda\to0$. Set

$$
b=\lambda(1+\log(1/\lambda))(1+\log(1+\log(1/\lambda)))^2\to0 .
$$

 Use any exact probabilities from [Proposition 40.3.2(i)](harmonic-metrics-and-kernel-projections.md#part-two-perturbations-and-the-first-projection-estimates) with $X=\overline{A(\mathbb D^2)}^{L^2(\nu)}$, $Jv=P_X\bar v$, $M_F^*1=\lambda g,\ Fg=\lambda,\ |g|=1$ almost everywhere. All inner products are linear in the first argument. Take the Hilbert ultraproduct along any subsequence realizing the limsup. Use the spaces $\mathcal X,\mathcal H,\mathcal L_b$ and conventions of [Proposition 41.3.1(i)](#part-a-second-moment-excludes-the-three-the-smaller-space-and-a-bounded-representative-for-products). Thus $\mathcal X$ is the ultraproduct of the $X$'s, $\mathcal H$ is the closed span of global analytic limits with **common** uniform bounds along the sequence, and $\mathcal L_b$ is the closed span of sequences with common essential bounds, without analyticity. In particular $\mathcal H\subset\mathcal L_b$. The integral denotes the ultralimit of integrals, including bilinear pairings. All real and imaginary parts below are operations on the ambient second norm space, via coordinatewise conjugation. Norms are second norms, using Hilbert–Schmidt norms on matrices.

Write

$$
U=Jg,\quad p=\|U\|^2,\quad D=\bar U,\quad x=JU=P_{\mathcal X}D,
 \qquad P=gg^*,\quad Q=\frac{(F^*-\lambda g)(F^*-\lambda g)^*}
                                      {|F|^2-\lambda^2},
       \quad \Pi=I-P-Q .
$$

 Here $Q$ is defined before taking limits on a sufficiently late tail. Then $\int g^t U=p$, and $P,Q,\Pi$ are mutually orthogonal rank-one projections. By [(40.3.45)](harmonic-metrics-and-kernel-projections.md#equation-representing-a-first-projection-by-an-analytic-representation), [(40.4.34)](harmonic-metrics-and-kernel-projections.md#equation-exterior-defect-and-the-three-entry-first-the-analytic-vector-and-the-missing)–[(40.4.36)](harmonic-metrics-and-kernel-projections.md#equation-exterior-defect-and-the-three-entry-first-the-linear-map-and-its-projected-2) and [Proposition 41.3.1(ii)](#part-a-second-moment-excludes-the-three-two-defects-of-the-analytic-representative) there is a matrix $T\in\mathcal H^{3\times3}$ such that

<a id="equation-a-bound-of-one-sixth-and-a-the-limiting-spaces-and-the-analytic"></a>

$$
\begin{aligned}
 QT&=0,\quad A=T^*g\perp\mathcal X^3,\quad
 e=g\operatorname{tr}T-Tg\in\mathcal H^3,\quad Je=0,\\
 \int\operatorname{tr}(H T)&=\int U^t H g
                         \qquad(H\in\mathcal H^{3\times3}),\\
 \mathcal E&=\|e\|^2+2\|A\|^2-2\Re\langle D,A\rangle
                          \le-\|\Pi T Q\|^2\le0 .
 \end{aligned}
\tag{41.3.10}
$$

 The last inequality uses $\|\Pi T\|^2=\|e\|^2+\|\Pi TQ\|^2$ and the second inequality of [(40.3.45)](harmonic-metrics-and-kernel-projections.md#equation-representing-a-first-projection-by-an-analytic-representation).

For clarity about the space in this use of the representation, take the closed linear span of kernel matrices admitting algebra kernel approximants at common bounds. For fixed auxiliary $\rho$ in [Proposition 40.3.5(ii)](harmonic-metrics-and-kernel-projections.md#part-representing-a-first-projection-by-an-representation) and common bound $B$ of the input, one may first approximate the input rows by algebra rows at that same bound with vanishing second norm error along the sequence. For each of the finitely many perturbation scales the solving columns may be chosen in the algebra by the strict slack of [(40.3.10)](harmonic-metrics-and-kernel-projections.md#equation-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic). Only the kernel correction in $Z_r$ of [Proposition 40.3.2(ii)](harmonic-metrics-and-kernel-projections.md#part-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic-coefficient) then needs approximation. Replace $g$ there by normalized algebra inverses of bound two with exact pairing $\lambda$ converging to $g$ in second norm at that parent. This preserves the kernel equation, as in [Proposition 40.4.3(ii)](harmonic-metrics-and-kernel-projections.md#part-exterior-defect-and-the-three-entry-keeping-algebra-kernel-columns). The resulting global bounds $O(B\rho^{-1/2})$ can depend on $\rho$. The weak limit as $\rho\downarrow0$ in [(40.3.46)](harmonic-metrics-and-kernel-projections.md#equation-representing-a-first-projection-by-an-analytic-representation-2), followed by the linear choice and its adjoint, stays in the indicated closed subspace. On each generator, [(40.3.37)](harmonic-metrics-and-kernel-projections.md#equation-uniform-division-of-exterior-products-of-near-statement-2) gives the estimate [(40.4.33)](harmonic-metrics-and-kernel-projections.md#equation-exterior-defect-and-the-three-entry-first-keeping-algebra-kernel-columns-2) for the minors in $e$ with cost $O(b)$ times the fixed bound. This passes by second norm closure. In particular both $A$ and $e$ belong to $\mathcal L_b^3$. No identification of $\mathcal H$ with $\mathcal X\cap\mathcal L_b$ is used.

<a id="part-a-bound-of-one-sixth-and-a-second-moment-after-orthogonal-splitting"></a>

#### (ii) A second moment after orthogonal splitting

Let $U_b=P_{\mathcal L_b}U,\ U_s=U-U_b,\ S=\|U_s\|^2$. Both $\mathcal L_b$ and its orthogonal complement are preserved by uniformly bounded multipliers, since the conjugate multipliers are uniformly bounded too. Both spaces are also invariant under conjugation. We claim

<a id="equation-a-bound-of-one-sixth-and-a-a-second-moment-after-orthogonal-splitting"></a>

$$
\left|\int (g^t U_b)^2\right|\le\sqrt3\, S .
\tag{41.3.11}
$$

 This estimates the part in $\mathcal L_b$ separately. Neither of the two inputs after splitting is assumed to belong to $\mathcal X$.

In fact take the coefficients $B_{ij}$ of [Proposition 41.3.1(i)](#part-a-second-moment-excludes-the-three-the-smaller-space-and-a-bounded-representative-for-products) at any fixed $r>0$, keeping the dependence of the solutions on $i,j$ explicit. There are uniformly bounded columns $G_0^{ij},V^{ij}$ with $|G_0^{ij}|\le1,\ |V^{ij}|\le1/r$ and

$$
B_{ij}=g_i g_j-g_i(G_0^{ij})_j+g^*V^{ij},
 \qquad
       \int g_i g_j U_i U_j=\int B_{ij}U_i U_j,
 \qquad \|B_{ij}\|_2\to0
$$

 where the last norm refers to the individual laws. Indeed at displacement $\lambda r$ the descent comparison in [Proposition 40.1.7(i)](harmonic-metrics-and-kernel-projections.md#part-stability-under-analytic-row-perturbations-choosing-the-rows) costs $O(br)$ in relative loss for each fixed $r$, and [(40.1.40)](harmonic-metrics-and-kernel-projections.md#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the) controls the term retaining a $g_i$ factor, as in [Proposition 41.3.1](#proposition-a-second-moment-excludes-the-three-entry-extremum). The pairing holds for the two second norm analytic inputs by approximating both before the ultralimit, since the coefficients are bounded and the products converge in first norm. Each $B_{ij}$ acts as zero on $\mathcal L_b$ by the common essential bound and the vanishing second norms.

Sum the pairings. On the right only $U_s$ contributes. On the left the mixed terms vanish by the reducing spaces above. Cancel $\int(g^t U_s)^2$ from both sides. The remaining terms have total modulus at most

$$
\int \left(\sum_i |g_i||U_{s,i}|\right)
                     \left(\sum_j |U_{s,j}|\right)
      +\frac1r\int\left(\sum_j |U_{s,j}|\right)^2
          \le(\sqrt3+3/r)S .
$$

 Pointwise inequalities here and below are applied to representatives before taking limits. Let $r\to\infty$ **after** taking the sequence limit to obtain [(41.3.11)](#equation-a-bound-of-one-sixth-and-a-a-second-moment-after-orthogonal-splitting).

Set $D_b=\bar U_b$, and introduce centered scalars and perpendicular vectors by

<a id="equation-a-bound-of-one-sixth-and-a-a-second-moment-after-orthogonal-splitting-2"></a>

$$
\begin{aligned}
 d&=g^t U_b-p,\qquad w=\operatorname{tr}T-p,\qquad V=g^*A,\\
 D_b&=g(p+\bar d)+B,\qquad
 A=gV+C,\qquad e=g(p+w-\bar V)+L .
 \end{aligned}
\tag{41.3.12}
$$

 Here $B,C,L$ have zero $P$-component. For the last decomposition use $g^*e=\operatorname{tr}T-A^*g$. The means vanish for $d,w,V$, by the reducing spaces, the trace test with $H=I$ and $A\perp\mathcal X^3$. Moreover

<a id="equation-a-bound-of-one-sixth-and-a-a-second-moment-after-orthogonal-splitting-3"></a>

$$
\begin{aligned}
  \langle d,V\rangle&=\langle w,V\rangle=0,\qquad
                   \int dw=\int w^2,\\
   I_b&=p^2+\int d^2,\qquad |I_b|\le\sqrt3 S,\qquad
      p-p^2=S+\|d\|^2+\|B\|^2 .
 \end{aligned}
\tag{41.3.13}
$$

 For the first two pairings, $V\perp\mathcal X$ since $gt\in\mathcal X^3$ for $t\in\mathcal X$. The full scalar $g^tU-p$ is analytic and the omitted part is orthogonal to $V\in\mathcal L_b$. Similarly the trace test with $H=wI$ gives the bilinear identity, because $w\in\mathcal H\subset\mathcal L_b$. The last line uses [(41.3.11)](#equation-a-bound-of-one-sixth-and-a-a-second-moment-after-orthogonal-splitting) and orthogonal splitting. These steps do not test [(41.3.10)](#equation-a-bound-of-one-sixth-and-a-the-limiting-spaces-and-the-analytic) by $dI$.

<a id="part-a-bound-of-one-sixth-and-three-positive-forms"></a>

#### (iii) Three positive forms

For a scalar $t$ put $t_R=\Re t,\ t_I=\Im t$. Define three real quantities

$$
\begin{aligned}
 Q_0&=3\|B-2C+4L/3\|^2+\tfrac23\|L\|^2,\\
 Q_R&=\|2d_R+w_R-5V_R\|^2+9\|w_R-V_R\|^2,\\
 Q_I&=2\|d_I-w_I+V_I\|^2 .
 \end{aligned}
$$

 Then the following exact identity holds in the limiting spaces:

<a id="equation-a-bound-of-one-sixth-and-a-three-positive-forms"></a>

$$
\boxed{\qquad
    Q_0+Q_R+Q_I
      =3(p-6p^2)+6\mathcal E+\Re I_b-3S .
       \qquad}
\tag{41.3.14}
$$

For verification, $\langle D_b,e\rangle=0$ since $Je=0$ and $e\in\mathcal L_b^3$. Also $\langle A,e\rangle=0$. By [(41.3.12)](#equation-a-bound-of-one-sixth-and-a-a-second-moment-after-orthogonal-splitting-2)–[(41.3.13)](#equation-a-bound-of-one-sixth-and-a-a-second-moment-after-orthogonal-splitting-3) the resulting real equations and the energy read

<a id="equation-a-bound-of-one-sixth-and-a-three-positive-forms-2"></a>

$$
\begin{aligned}
 0&=p^2+\Re\int w^2+\Re\langle B,L\rangle,\\
 0&=-\Re\int V^2+\Re\langle C,L\rangle,\\
 \mathcal E
  &=p^2+\|w\|^2+3\|V\|^2-2\Re\int(w+d)V
                    +\|L\|^2+2\|C\|^2-2\Re\langle B,C\rangle .
 \end{aligned}
\tag{41.3.15}
$$

 The energy may use $D_b$ in place of $D$, as $A\in\mathcal L_b^3$. Expanding the three squares in $Q_R+Q_I$ gives

$$
\begin{aligned}
 Q_R+Q_I={}&3\|d\|^2+6\|w\|^2+18\|V\|^2
          -12\Re\int(w+d)V\\
       &+\Re\int d^2+8\Re\int w^2+16\Re\int V^2 .
 \end{aligned}
$$

 Here $4\Re\int dw$ was included in the $w^2$ term and the other cross terms $-8\Re\langle d,V\rangle-16\Re\langle w,V\rangle$ vanished. Adding $Q_0$ gives $8\Re\langle B,L\rangle-16\Re\langle C,L\rangle$ among its terms. Substitution from [(41.3.15)](#equation-a-bound-of-one-sixth-and-a-three-positive-forms-2) and then [(41.3.13)](#equation-a-bound-of-one-sixth-and-a-a-second-moment-after-orthogonal-splitting-3) proves [(41.3.14)](#equation-a-bound-of-one-sixth-and-a-three-positive-forms). Equivalently the three matrices in variable orders $(B,C,L),(d_R,w_R,V_R),(d_I,w_I,V_I)$ are

$$
\begin{pmatrix}3&-6&4\\-6&12&-8\\4&-8&6\end{pmatrix},\qquad
 \begin{pmatrix}4&2&-10\\2&10&-14\\-10&-14&34\end{pmatrix},\qquad
 \begin{pmatrix}2&-2&2\\-2&2&-2\\2&-2&2\end{pmatrix}.
$$

 Their positivity follows from the displayed squares without numerical estimates.

Consequently

<a id="equation-a-bound-of-one-sixth-and-a-three-positive-forms-3"></a>

$$
Q_0+Q_R+Q_I+6\|\Pi TQ\|^2+(3-\sqrt3)S
                          \le3p(1-6p).
\tag{41.3.16}
$$

 This proves [(41.3.9)](#equation-a-bound-of-one-sixth-and-a), including the case $p=0$.

<a id="part-a-bound-of-one-sixth-and-necessary-conditions-at-equality"></a>

#### (iv) Necessary conditions at equality

Suppose $p=1/6$ in the ultraproduct. Then $U=U_b$, $\Pi TQ=0$ and all three forms vanish. In particular $B=2C,\ L=0$, and

$$
V_R=w_R,\qquad d_R=2w_R,\qquad d_I=w_I-V_I .
$$

 Put $u=p+w-\bar V=p+2w-d$. As $S=0$, $d\in\mathcal X$ here, and $u\in\mathcal X$ with real part $p$. Our conclusions include

<a id="equation-a-bound-of-one-sixth-and-a-necessary-conditions-at-equality"></a>

$$
\boxed{\begin{aligned}
   &u,\bar u\in\mathcal X\cap\mathcal L_b,\qquad
        \int u=p,\quad \|u-p\|^2=p^2,\\
   &e=gu,\quad x=g\bar u,\quad Jx=2p\,U,\quad J^2x=2p\,x,\\
   &2T-gU^t=u(2\Pi-P).
 \end{aligned}}
\tag{41.3.17}
$$

 Indeed $e=gu$ and $D-2A=g(p+\bar d-2V)=g\bar u=2pg-e$ by the real equations. Since $A\perp\mathcal X^3$, the last vector equals $x$. Now $Je=0$ gives both identities for $J$ and $\|x\|^2=\langle g,J^2x\rangle=2p^2$, proving the variance. Also $\Pi Tg=0$ by $e=gu$, so $\Pi T=\Pi T\Pi=u\Pi$ by rank one and $\operatorname{tr}(\Pi T)=u$. Combine $T=gA^*+\Pi T$ and $2A=D-g\bar u$ to obtain the matrix identity.

One can take the full matrix of bilinear second moments with analytic coefficients. Let $R=2\Pi-P$, a bounded Hermitian matrix, and $R_{ij}$ its entries. For every $h$ in the generating family of $\mathcal H$, of any common global bound, and for all indices,

<a id="equation-a-bound-of-one-sixth-and-a-necessary-conditions-at-equality-2"></a>

$$
\int h\,u^2 R_{ij}R_{kl}=0 .
\tag{41.3.18}
$$

 Indeed the coefficient argument of [Proposition 41.3.2(ii)](#part-a-bound-of-one-sixth-and-a-second-moment-after-orthogonal-splitting) gives $\int h\,g_i g_k U_j U_l=0$ since $U=U_b$, and multiplication by $h$ preserves both $\mathcal X$ and $\mathcal L_b$. In the product of the two corresponding entries of $2T-gU^t$, both mixed integrals with weight $h$ equal $\int h T_{ij}T_{kl}$ before their factors $-2$, by [(41.3.10)](#equation-a-bound-of-one-sixth-and-a-the-limiting-spaces-and-the-analytic) with a single entry of $hT$ in the test. Here $hT\in\mathcal H^{3\times3}$ since products of global limits are global limits with product bound and the fixed multiplier is bounded. This cancels the term with coefficient four. The identity also holds with the second matrix entry conjugated by interchanging its indices. Only two second norm inputs occur.

<a id="part-a-bound-of-one-sixth-and-an-obstruction-to-one-sided-approximation-of-the-scalar"></a>

#### (v) An obstruction to one-sided approximation of the scalar

As $\operatorname{tr}R=1$, [(41.3.18)](#equation-a-bound-of-one-sixth-and-a-necessary-conditions-at-equality-2) implies $\int h u^2=0$ for the same $h$. In particular, although $u\in\mathcal X$, **no sequence of these generators converges to $u$ in second norm with real parts uniformly bounded below on the laws**. Their global bounds may grow arbitrarily from one generator to the next.

For a quantitative version take representatives $u_n$ and set

$$
\Omega(K)=\lim_{\mathcal U}\int_{\{|u_n|>K\}} |u_n|^2\,d\nu_n
$$

 with the chosen ultrafilter $\mathcal U$. Then $\Omega(K)\to0$ since $u\in\mathcal L_b$. Indeed for every uniformly bounded approximant $v$, if $K$ exceeds twice its bound the tail is at most $4\|u-v\|^2$. With $M\ge0$ and $\Re h\ge-M$ almost everywhere at each index,

<a id="equation-a-bound-of-one-sixth-and-a-an-obstruction-to-one-sided-approximation"></a>

$$
2p^3\le \sqrt2\,p(K+2p)\|u-h\|+(M+p)\Omega(K)
                         \qquad(K>0).
\tag{41.3.19}
$$

 To see this, $u^2=2pu-|u|^2$ in first norm by [(41.3.17)](#equation-a-bound-of-one-sixth-and-a-necessary-conditions-at-equality), so $\int h|u|^2=2p\int h u$. Also $\int u^2=0$. It follows that

$$
2p^3=\int |u|^2(p-\Re h)+2p\Re\int u(h-u).
$$

 On $|u_n|\le K$ bound the first integral by $K\|u\|\,\|u-h\|$ in the limit, using $\Re u=p$ in second norm. On the complement use the one-sided bound. Finally $\|u\|=\sqrt2 p$. Choosing $K$ large at fixed $M$ proves the obstruction.

The constraints do not justify testing with $uU$ as an analytic second norm input. Even $u,U\in\mathcal L_b$ does not bound the second norm of their product. Nor is the one-sided approximation ruled out by [(41.3.19)](#equation-a-bound-of-one-sixth-and-a-an-obstruction-to-one-sided-approximation) known to follow from membership in $\mathcal X$. One possibility is to produce such approximants using the signs in the perturbation estimates of [Proposition 40.3.2](harmonic-metrics-and-kernel-projections.md#proposition-two-perturbations-and-the-first-projection). The bound $1/6$ still permits a positive first projection, and no full division theorem is claimed.

<a id="proposition-descent-through-exterior-degrees-and-the-mth-tensor-cost"></a>

### Proposition 41.3.3. Descent through exterior degrees and the mth tensor cost (conditional)

Assume failure alone. On the selected algebra parents the normalized cost of every tensor power of degree at least the row length tends to zero. This lowers the first degree of vanishing in [(41.1.9)](#equation-holomorphic-shift-families-and-inverse-costs-of-consequences-for-selected-parents-and-a) from $2m-2$ to $m$. We also obtain a criterion for vanishing at degree two in terms of the cost of lifting individual kernel entries. The criterion is unresolved for $m\ge3$.

<a id="part-descent-through-exterior-degrees-and-the-statement-and-normalized-norms"></a>

#### (i) Statement and normalized norms

Use [Proposition 40.1.7(i)](harmonic-metrics-and-kernel-projections.md#part-stability-under-analytic-row-perturbations-choosing-the-rows), [(40.1.39)](harmonic-metrics-and-kernel-projections.md#equation-stability-under-analytic-row-perturbations-choosing-the-rows) for a failing class $m\ge2,\delta>0$. Write $A=A(\mathbb D^2)$ and use its supremum norm with Euclidean tensor and exterior norms. The selected rows $F\in A^{1\times m}$ satisfy $\delta-o(1)\le |F|\le1$ on the whole closed bidisk. Let $M_n$ be the infimum algebra inverse norm of $F^{\otimes n}$, and write

$$
M=M_1\to\infty,\quad \lambda=1/M,\quad
 q=(1+\log M)(1+\log(1+\log M))^2,\quad b=q/M,\quad H=F/\lambda .
$$

 In particular the infimum inverse norm of $H$ is one. For every algebra row $h$ of norm at most one and every complex $t$ of modulus at most $c_0/b$ the infimum inverse norm of $H-th$ is at most two. Indeed the perturbation of $F$ has norm at most $c_0/q$, and the perturbed row retains a gap of at least $\delta/2$ on a tail. All constants below may depend on the class and $c_0$.

On this same sequence we prove

<a id="equation-descent-through-exterior-degrees-and-the-mth-statement-and-normalized-norms"></a>

$$
\boxed{\quad
          \frac{M_n}{M^n}
             \le \left(C b^{\,3^{2-m}}\right)^{\lfloor n/m\rfloor},
                           \qquad n\ge1 .
       \quad}
\tag{41.3.20}
$$

 In particular $M_3\le C M^{8/3}q^{1/3}$ in length three. For high orders one should take the minimum with [(41.1.9)](#equation-holomorphic-shift-families-and-inverse-costs-of-consequences-for-selected-parents-and-a). No upper bound on degrees in relation to $M$ occurs in [(41.3.20)](#equation-descent-through-exterior-degrees-and-the-mth-statement-and-normalized-norms).

For scalar $a\in A$ let

$$
P_n(a)=\inf_{H^{\otimes n}Y=a}\|Y\|_\infty,\qquad
 P_0(a)=\|a\|_\infty .
$$

 Use ordered slots and algebra coefficients. Then $P_n(1)=M_n/M^n$, and for $n\ge1$

<a id="equation-descent-through-exterior-degrees-and-the-mth-statement-and-normalized-norms-2"></a>

$$
\lambda^n\|a\|_\infty\le P_n(a)\le P_{n-1}(a),\quad
 P_n(H_i a)\le P_{n-1}(a),\quad
 P_n(a v)\le P_n(a)\|v\|_\infty\quad(v\in A).
\tag{41.3.21}
$$

 The first lower bound uses $|H|\le1/\lambda$. Tensoring with a near-inverse of $H$, or with the coordinate vector $e_i$, gives the next two estimates. Scalar multiplication gives the last. The norms are equivalent at each fixed parent, so algebra-valued integrals obey the triangle inequality for $P_n$. Similarly $P_{n+j}(a v)\le P_n(a)P_j(v)$. It therefore suffices for [(41.3.20)](#equation-descent-through-exterior-degrees-and-the-mth-statement-and-normalized-norms) to treat $n=m$.

<a id="part-descent-through-exterior-degrees-and-the-exterior-tests"></a>

#### (ii) Exterior tests

Contraction $\iota_H$ is linear, without conjugation. Call an algebra exterior vector a cycle if $\iota_H Z=0$. We use arbitrary exterior vectors without requiring any factorization. Scalars are cycles of degree zero.

For $1\le k\le m-1,\ n\ge0$, put

$$
\begin{aligned}
 E_{k,n}&=\sup P_n([Z\wedge g]_J),\\
 D_{k,n}&=\sup P_n([W]_J).
 \end{aligned}
$$

 Here $J$ runs over increasing $k$-subsets of coordinate indices, the brackets extract the indicated coefficient, $Z,W$ are algebra cycles of degrees $k-1,k$ respectively and norm at most one, and $Hg=1,\ \|g\|_\infty\le2,\ g\in A^m$. All choices can vary with the parent. We have

<a id="equation-descent-through-exterior-degrees-and-the-mth-exterior-tests"></a>

$$
\begin{aligned}
     D_{k,n}&\le m E_{k+1,n-1}
                    &&(1\le k\le m-2,\ n\ge1),\\
     P_{n+1}(1)&\le m E_{1,n} &&(n\ge0),\\
     E_{m-1,1}&\le C b .
 \end{aligned}
\tag{41.3.22}
$$

 Indeed $W=\iota_H(g\wedge W)$ by the antiderivation rule. Each coefficient is a sum of at most $m$ terms treated by [(41.3.21)](#equation-descent-through-exterior-degrees-and-the-mth-statement-and-normalized-norms-2). Apply the same rule to $1=Hg$ for the second line. For the last line $Z$ has degree $m-2$ and the coefficient equals, up to sign, the top coefficient of $Z\wedge e_j\wedge g$ for the omitted index $j$. By [(40.3.37)](harmonic-metrics-and-kernel-projections.md#equation-uniform-division-of-exterior-products-of-near-statement-2) and $\iota_F Z=0$, it is $F Y$ with $\|Y\|_\infty\le C q$. Thus $P_1$ costs at most $C\lambda q$. This includes $m=2$.

<a id="part-descent-through-exterior-degrees-and-the-one-scalar-shift-with-an-error-in-the-original-kernel"></a>

#### (iii) One scalar shift with an error in the original kernel

For any $1\le k\le m-1,\ n\ge1$ we claim that

<a id="equation-descent-through-exterior-degrees-and-the-mth-one-scalar-shift-with-an-error"></a>

$$
E_{k,n}\le C\big(R^{-1}+R^2D_{k,n}\big)
                         \qquad (2\le R\le c/b)
\tag{41.3.23}
$$

 with $c>0$ sufficiently small. Fix a test $Z,g,J$. Define the algebra row $h$ by $h v=[Z\wedge v]_J$. Then $\|h\|_\infty\le1$, since exterior multiplication by a vector has operator norm at most its length.

Choose a smooth algebra-column-valued $G(t)$ on a neighborhood of $|t|\le R$ with

<a id="equation-descent-through-exterior-degrees-and-the-mth-one-scalar-shift-with-an-error-2"></a>

$$
(H-t h)G(t)=1,\qquad \|G(t)\|_\infty+\|\partial_{\bar t}G(t)\|_\infty\le C,
 \qquad G(t)=\frac{g}{1-t h g}\quad(|t|\le r_0)
\tag{41.3.24}
$$

 for an absolute $r_0>0$. For details, cover the parameter disk by lattice centers of mesh $1/100$ at distance at most $1/10$ from it, taking $c\le c_0/2$. At each center $u$ use an algebra inverse $Y$ of $H-u h$ of norm at most three and extend by $Y/(1-(t-u)hY)$ for $|t-u|<1/10$. These choices are holomorphic and uniformly bounded there. Use smooth bump functions equal to one within $1/50$ of the respective centers and supported within $1/20$, normalized by their sum. The sum is at least one near the disk, and overlap and first derivatives are bounded independently of its radius. This partition preserves the equation. Blend the result near the origin with the indicated local choice using a fixed smooth cutoff equal to one within $r_0=1/100$ and supported within $2r_0$. This proves [(41.3.24)](#equation-descent-through-exterior-degrees-and-the-mth-one-scalar-shift-with-an-error-2).

Write $a_t=hG(t)$ and $U_t=\partial_{\bar t}G(t)$. We have

$$
HG(t)=1+t a_t,\quad H U_t=t hU_t,\qquad
 \Theta_t=(1+t a_t)U_t-t(hU_t)G(t).
$$

 Consequently

$$
H\Theta_t=0,\qquad
       h\Theta_t=\partial_{\bar t} a_t,\qquad
       \|\Theta_t\|_\infty\le C(1+|t|).
$$

 The key cancellation is $h\Theta_t=(1+t a_t)hU_t-t(hU_t)a_t$. Thus $Z\wedge\Theta_t$ is a cycle for the original row and

<a id="equation-descent-through-exterior-degrees-and-the-mth-one-scalar-shift-with-an-error-3"></a>

$$
P_n(\partial_{\bar t}a_t)\le C(1+|t|)D_{k,n}.
\tag{41.3.25}
$$

 On the outer circle [(41.3.21)](#equation-descent-through-exterior-degrees-and-the-mth-statement-and-normalized-norms-2) gives

$$
P_n(a_t)\le\frac{1}{R}\left(\sum_i P_{n-1}(G_i(t))+P_n(1)\right)
                        \le C/R .
$$

 Cauchy–Green on the disk gives the claimed estimate at zero, since the area contribution is at most $C D_{k,n}\int_0^R(1+r)\,dr$. This argument can be applied after any scalar continuous functional and then by duality in $P_n$. All integrations are at the fixed parent.

<a id="part-descent-through-exterior-degrees-and-the-iteration-and-tests-on-powers"></a>

#### (iv) Iteration and tests on powers

Write $\beta_k=3^{-(m-1-k)}$. Then

<a id="equation-descent-through-exterior-degrees-and-the-mth-iteration-and-tests-on-powers"></a>

$$
E_{k,m-k}\le C b^{\beta_k}\quad (1\le k\le m-1),\qquad
     D_{k,m-k}\le C b^{3\beta_k}\quad (1\le k\le m-2).
\tag{41.3.26}
$$

 Start with $E_{m-1,1}$ from [(41.3.22)](#equation-descent-through-exterior-degrees-and-the-mth-exterior-tests). If the first estimate holds at $k+1$, then the second at $k$ follows from [(41.3.22)](#equation-descent-through-exterior-degrees-and-the-mth-exterior-tests) since $\beta_{k+1}=3\beta_k$. Use $R=b^{-\beta_k}$ in [(41.3.23)](#equation-descent-through-exterior-degrees-and-the-mth-one-scalar-shift-with-an-error), admissible on a tail because $\beta_k\le1/3$ here. This proves the first estimate at $k$. Finally $P_m(1)\le m E_{1,m-1}$, proving [(41.3.20)](#equation-descent-through-exterior-degrees-and-the-mth-statement-and-normalized-norms).

For example any algebra $k$-vector $V$ with $1\le k\le m-2$ satisfies

<a id="equation-descent-through-exterior-degrees-and-the-mth-iteration-and-tests-on-powers-2"></a>

$$
P_{m-k}([V]_J)
 \le C\left(b^{3\beta_k}\|V\|_\infty+
                 b^{\beta_k}\|\iota_H V\|_\infty\right).
\tag{41.3.27}
$$

 Indeed $V-g\wedge\iota_H V$ is a cycle of norm at most $\|V\|_\infty+2\|\iota_H V\|_\infty$. Use $D$ on this term and $E$ on $g\wedge\iota_H V$, since $\iota_H^2=0$.

There is extra decay for higher powers. For fixed positive integer $p$, the coefficient of $t^{p-1}$ in $a_t$ near zero is $a_0^p$, by [(41.3.24)](#equation-descent-through-exterior-degrees-and-the-mth-one-scalar-shift-with-an-error-2). Apply Cauchy–Green on the annulus $r_0\le|t|\le R$ to $a_t/t^p$. By [(41.3.25)](#equation-descent-through-exterior-degrees-and-the-mth-one-scalar-shift-with-an-error-3) and the outer-circle estimate,

<a id="equation-descent-through-exterior-degrees-and-the-mth-iteration-and-tests-on-powers-3"></a>

$$
P_n(a_0^p)
 \le C\left(R^{-p}
         +D_{k,n}\int_{r_0}^R(1+r)r^{1-p}\,dr\right).
\tag{41.3.28}
$$

 For $k\le m-2,\ n=m-k,\ R=b^{-\beta_k}$, this yields the following bounds for $a_0=[Z\wedge g]_J$.

<a id="equation-descent-through-exterior-degrees-and-the-mth-iteration-and-tests-on-powers-4"></a>

$$
P_{m-k}(a_0^p)\le C_{m,\delta,p}
 \begin{cases}
 b^{p\beta_k},&p=1,2,\\
 b^{3\beta_k}\log(1/b),&p=3,\\
 b^{3\beta_k},&p\ge4 .
 \end{cases}
\tag{41.3.29}
$$

 For $k=1$ we may take $a_0=h g$ for any algebra contraction row $h$. Indeed use the same $G,\Theta$ and bound $P_n(h\Theta)$ by summing over the $m$ coordinates, using [(41.3.21)](#equation-descent-through-exterior-degrees-and-the-mth-statement-and-normalized-norms-2). In particular [(41.3.29)](#equation-descent-through-exterior-degrees-and-the-mth-iteration-and-tests-on-powers-4) holds for any monomial $g_{j_1}\cdots g_{j_p}$ at fixed $p$. To see this, use $h=p^{-1}\sum_{\ell=1}^p \xi_\ell e_{j_\ell}^t$ and extract the coefficient of $\xi_1\cdots\xi_p$ on the parameter torus. It equals $p!p^{-p}$ times the desired monomial including when indices repeat.

For another formulation let $m\ge3,\ Fg'=c'\lambda,\ 1/2\le c'\le1$, where $g'$ is an algebra contraction. For all $p\ge4$ simultaneously and all contraction algebra rows $V$ on the ordered $p$-fold tensor product,

<a id="equation-descent-through-exterior-degrees-and-the-mth-iteration-and-tests-on-powers-5"></a>

$$
P_{m-1}( V (g')^{\otimes p})\le C b^{3\beta_1}.
\tag{41.3.30}
$$

 Apply the monomial estimate to $g=g'/c'$ only at order four. Contract $V$ with the remaining $p-4$ copies of $g'$, leaving at most $m^4$ algebra coefficients each bounded by one. This avoids growth with the moving order.

<a id="part-descent-through-exterior-degrees-and-the-the-missing-degree-at-length-three"></a>

#### (v) The missing degree at length three

Define the single-slot normalized cost

$$
\kappa=D_{1,1}
    =\sup_{K\in A^m,\ FK=0,\ \|K\|_\infty\le1}
                    \max_i P_1(K_i).
$$

 The same argument proves

<a id="equation-descent-through-exterior-degrees-and-the-mth-the-missing-degree-at-length-three"></a>

$$
\frac{M_2}{M^2}\le C\left(b+\kappa^{1/3}\right).
\tag{41.3.31}
$$

 Use [(41.3.23)](#equation-descent-through-exterior-degrees-and-the-mth-one-scalar-shift-with-an-error) at $k=n=1$ with $R=\min(\kappa^{-1/3},c/b)$, interpreting the first entry as infinity at zero. If $R<2$ the estimate is trivial on a tail by $M_2\le M^2$. Otherwise use $R^2\kappa\le\kappa^{1/3}$ and [(41.3.22)](#equation-descent-through-exterior-degrees-and-the-mth-exterior-tests). The test concerns the scalar lift of each individual kernel entry, with choices allowed to depend arbitrarily on that entry. It requires no common linear lift or holomorphic family of lifts as in [Proposition 41.1.3(i)](#part-transport-of-kernels-and-the-cost-a-single-direction-over-the-coordinate-polydisk)–[Proposition 41.1.3(ii)](#part-transport-of-kernels-and-the-cost-all-directions-at-one-point).

In particular suppose $m=3$ and $M_2/M^2\ge\epsilon>0$ along a subsequence. At every sufficiently late such row there is a bounded kernel column $K$ of norm at most one and an index $i$ such that

<a id="equation-descent-through-exterior-degrees-and-the-mth-the-missing-degree-at-length-three-2"></a>

$$
\inf_{FY=K_i}\|Y\|_\infty\ge c_\epsilon M,\qquad
  \inf_{F^{\otimes2}Y=K_i}\|Y\|_\infty\le C M q .
\tag{41.3.32}
$$

 The first follows from [(41.3.31)](#equation-descent-through-exterior-degrees-and-the-mth-the-missing-degree-at-length-three) and the definition of supremum. The second holds for every such entry by [(41.3.26)](#equation-descent-through-exterior-degrees-and-the-mth-iteration-and-tests-on-powers). Thus the one-slot cost would be comparable to the full inverse cost while the two-slot cost of the same entry could exceed it by at most a polylogarithmic factor.

In any unital completely contractive Hilbert representation $a\mapsto M_a$, use $T=M_H^*$ and let $T^n$ act by ordered iteration on each output entry. For all $x$,

$$
\|M_a^* x\|\le P_n(a)\|T^n x\|.
$$

 This is the adjoint of the defining lift identity, followed by the infimum. In particular [(41.3.20)](#equation-descent-through-exterior-degrees-and-the-mth-statement-and-normalized-norms) forces $\|T^m x\|\ge c b^{-3^{2-m}}\|x\|$. In length three we have for every algebra $g$ as in [Proposition 41.3.3(ii)](#part-descent-through-exterior-degrees-and-the-exterior-tests) and every admissible $K$ in [(41.3.32)](#equation-descent-through-exterior-degrees-and-the-mth-the-missing-degree-at-length-three-2)

<a id="equation-descent-through-exterior-degrees-and-the-mth-the-missing-degree-at-length-three-3"></a>

$$
\max_i\|M_{K_i}^*x\|\le C b\|T^2 x\|,\qquad
     \max_i\|M_{g_i}^*x\|\le C b^{1/3}\|T^2 x\| .
\tag{41.3.33}
$$

 Yet the matrix of vectors $U_{ij}=M_{g_j}^*T_i x$, $T_i=M_{H_i}^*$, satisfies

$$
\sum_i U_{ii}=x,\qquad
   \sum_{ij}\|U_{ij}\|^2\le 4\|Tx\|^2,\qquad
   \sum_{ij}\|T U_{ij}\|^2\le4\|T^2 x\|^2 .
$$

 The trace uses $Hg=1$. The other bounds use commutation of adjoints and the row of entries $g_j$ having norm at most two. Thus even if the entries $M_{g_j}^*x$ tend to zero for unit vectors with bounded $\|T^2x\|$, their first $T$-images cannot all tend to zero. Testing at $Tx$ in [(41.3.33)](#equation-descent-through-exterior-degrees-and-the-mth-the-missing-degree-at-length-three-3) would involve $\|T^3 x\|$, which must diverge.

<a id="part-descent-through-exterior-degrees-and-the-growth-on-a-single-vector-and-a-detectable-kernel-moment"></a>

#### (vi) Growth on a single vector and a detectable kernel moment

There is a stronger form of [(41.3.20)](#equation-descent-through-exterior-degrees-and-the-mth-statement-and-normalized-norms) at the level of the individual representation. Let $x$ be a unit vector, put $t_j=\|T^j x\|$, $t_0=1$, and $\tau_x(a)=\langle M_a x,x\rangle$, linear in $a$. The numbers $t_j$ are nondecreasing since $H$ has inverses of norms arbitrarily close to one. Then

<a id="equation-descent-through-exterior-degrees-and-the-mth-growth-on-a-single-vector-and"></a>

$$
\boxed{\quad
       t_m\prod_{j=2}^{m-1} t_j^{\,2\cdot3^{m-1-j}}\ \ge\ c/b .
       \quad}
\tag{41.3.34}
$$

 In particular at length three,

$$
t_2^2 t_3\ge c/b .
$$

 If $t_2$ stays bounded, the required growth in $t_3$ is of order at least $M/q$, compared to the elementary upper bound $M t_2$. This improves the lower bound $c b^{-1/3}$ from [(41.3.20)](#equation-descent-through-exterior-degrees-and-the-mth-statement-and-normalized-norms) in that regime.

To prove [(41.3.34)](#equation-descent-through-exterior-degrees-and-the-mth-growth-on-a-single-vector-and), for $1\le k\le m-1$ form $e_k,d_k$ by the same suprema as $E_{k,n},D_{k,n}$ but replacing $P_n(a)$ in both by

$$
\max_{i_1,\ldots,i_k} |\tau_x(H_{i_1}\cdots H_{i_k} a)| .
$$

 These scalar tests are bounded by $t_k\|a\|_\infty$. The same contraction identity as in [(41.3.22)](#equation-descent-through-exterior-degrees-and-the-mth-exterior-tests) gives

$$
1\le m e_1,\qquad d_k\le m e_{k+1}\quad(k\le m-2),
                \qquad e_{m-1}\le C b t_m .
$$

 In the last estimate use the actual one-slot lift through $H$ of norm at most $C b$, introducing a further factor $H_i$ inside the scalar test. For $k\le m-2$ the proof of [(41.3.23)](#equation-descent-through-exterior-degrees-and-the-mth-one-scalar-shift-with-an-error) gives

<a id="equation-descent-through-exterior-degrees-and-the-mth-growth-on-a-single-vector-and-2"></a>

$$
e_k\le C\big(t_{k+1}/R_k+R_k^2 d_k\big),
                       \qquad 2\le R_k\le c/b .
\tag{41.3.35}
$$

 Indeed on the boundary use $a_t=(HG(t)-1)/t$, so the tested bound is $C(t_{k+1}+t_k)/R_k$. The area estimate uses $Z\wedge\Theta_t$ itself, before taking absolute values, with exactly the original product of $k$ factors of $H$. This proves [(41.3.35)](#equation-descent-through-exterior-degrees-and-the-mth-growth-on-a-single-vector-and-2).

For $m=2$ the base and top estimates suffice. Otherwise iteration gives

$$
1\le C_1\left(
    \sum_{k=1}^{m-2}\frac{t_{k+1}}{R_k}\prod_{s<k} R_s^2+
       b t_m \prod_{s=1}^{m-2}R_s^2\right).
$$

 Choose a large constant $A_0\ge2$ with $C_1(m-2)/A_0\le1/2$ and define the numbers $R_k=A_0 t_{k+1}\prod_{s<k}R_s^2$ in increasing index order. If all fit within $c/b$, this gives $b t_m\prod_s R_s^2\ge1/(2C_1)$. If any exceeds $c/b$, the same product is at least $c^2/b$ by $t_m\ge1$, without invoking [(41.3.35)](#equation-descent-through-exterior-degrees-and-the-mth-growth-on-a-single-vector-and-2) outside its range. Expanding the product,

$$
\prod_{s=1}^{m-2} R_s^2
                =\prod_{j=2}^{m-1}(A_0 t_j)^{2\cdot3^{m-1-j}},
$$

 which proves [(41.3.34)](#equation-descent-through-exterior-degrees-and-the-mth-growth-on-a-single-vector-and).

There is a separate conclusion for $m\ge3$ when $t_2\le B_0$, with $B_0\ge1$ fixed. Use only [(41.3.35)](#equation-descent-through-exterior-degrees-and-the-mth-growth-on-a-single-vector-and-2) at $k=1$ with $R_1=C_2 B_0$ for a sufficiently large class constant $C_2$, admissible on a tail depending on $B_0$. Since $e_1\ge1/m$, there is an algebra kernel column $K$ of norm at most one for which the numerical matrix

<a id="equation-descent-through-exterior-degrees-and-the-mth-growth-on-a-single-vector-and-3"></a>

$$
L_{ij}=\tau_x(H_i K_j),\qquad
      \operatorname{tr} L=0,\qquad \max_{ij}|L_{ij}|\ge c B_0^{-2}
\tag{41.3.36}
$$

 has a large entry. The trace vanishes by $HK=0$. Choosing one column within half the supremum suffices. Equivalently there are a constant unit column $u$ and a constant unit row $h$ with $hu=0$ and

$$
|\tau_x((H u)(hK))|\ge c' B_0^{-2}.
$$

 For off-diagonal entries use coordinate choices. The differences $L_{ii}-L_{jj}$ are sums of two such tests, using $u=(e_i\pm e_j)/\sqrt2,\ h=(e_i^t\mp e_j^t)/\sqrt2$. Each diagonal entry is the average of these differences by trace zero.

For example, if $M_2/M^2\ge\epsilon$, apply [(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2) at each individual tensor row $F^{\otimes2}$. On any of its exact norming laws, $x=1$ gives $t_2=M^2/M_2\le1/\epsilon$. The tensor row is an algebra row with a positive closed bidisk gap and supremum bound one, as required. In length three [(41.3.36)](#equation-descent-through-exterior-degrees-and-the-mth-growth-on-a-single-vector-and-3) holds on that very law even though every bounded kernel column has small individual projections by [(41.3.33)](#equation-descent-through-exterior-degrees-and-the-mth-the-missing-degree-at-length-three-3). In fact, for the column of [(41.3.36)](#equation-descent-through-exterior-degrees-and-the-mth-growth-on-a-single-vector-and-3) and $P_X$ the projection onto the analytic closure on this law,

$$
\max_j\|P_X\overline{K_j}\|_2\le C b/\epsilon,\qquad
 \max_{ij}\left|\int H_i K_j\right|\ge c\epsilon^2 .
$$

 This tests the first moments after multiplication by the normalized row. It does not assert a small bound for that multiplication.

<a id="part-descent-through-exterior-degrees-and-the-scope"></a>

#### (vii) Scope

The uniform constant gain at degree two in [(41.2.61)](#equation-the-initial-jet-slope-and-two-resolvents-a-uniform-gain-at-every-relative-2) remains distinct from vanishing. One possibility is to estimate the single-slot kernel cost in [(41.3.31)](#equation-descent-through-exterior-degrees-and-the-mth-the-missing-degree-at-length-three) on the same selected rows, or to contradict the trace identity above by controlling the first images of the small columns in [(41.3.33)](#equation-descent-through-exterior-degrees-and-the-mth-the-missing-degree-at-length-three-3). The argument here does not infer a smaller-degree limit solely from a larger-degree one. Neither strictness nor a full inverse bound is obtained.

<a id="proposition-a-gaussian-estimate-for-simultaneous-symmetric-derivatives"></a>

### Proposition 41.3.4. A Gaussian estimate for simultaneous symmetric derivatives (conditional)

Assume failure. We give a bound on the original bidisk for a simultaneous system whose relative weights **increase** like the square root of the order. This uses commutation, and the normal direction of the row saves one full dimension. The bound applies on every law. It yields a near-isometric holomorphic family at small relative radius and a factorial gain for tensors. For large relative radii the polynomial bound of [Proposition 41.1.1](#proposition-holomorphic-shift-families-and-inverse-costs-of-every-tensor-power) is preferable for the individual tensor costs.

<a id="part-a-gaussian-estimate-for-simultaneous-symmetric-system-and-result"></a>

#### (i) System and result

Use the selected bidisk algebra rows of [Proposition 40.1.7(i)](harmonic-metrics-and-kernel-projections.md#part-stability-under-analytic-row-perturbations-choosing-the-rows) with fixed length $m\ge2$, closed bidisk gap $\delta-o(1)>0$, upper bound one and inverse cost $M\to\infty$. Set

$$
\lambda=M^{-1},\qquad q=(1+\log M)(1+\log(1+\log M))^2,
         \qquad b=\lambda q.
$$

 All numerical vector norms are Euclidean, matrix and tensor norms are square sums in ordered slots. Write $E_i=\operatorname{Sym}^i\mathbb C^m$, $E_0=\mathbb C$, and $P_i$ for orthogonal symmetrization on $i$ slots. For integer $k\ge1$, $t\ge1$, consider algebra arrays with

<a id="equation-a-gaussian-estimate-for-simultaneous-symmetric-derivatives-system-and-result"></a>

$$
\begin{gathered}
 Y_i\in A(\mathbb D^2)\otimes\mathbb C^m\otimes E_i,\qquad
 FY_0=1,\quad
 FY_i=\lambda\sqrt{i/t}\ P_i Y_{i-1}\quad (1\le i\le k).
 \end{gathered}
\tag{41.3.37}
$$

 The new slot of $Y_i$ is distinguished. Only the remaining $i$ slots are symmetric. The symmetrization on the right is essential. This is a different constraint from the ordered one of [Proposition 41.2.3](#proposition-ordered-derivatives-and-simultaneous-estimates-on-a-bidisk-law).

On a tail with constants depending only on the starting class, put

$$
D=1-\frac{m-1}{t}-C b\sqrt{(k+m)/t}.
$$

 Whenever $D>0$, the following bound holds:

<a id="equation-a-gaussian-estimate-for-simultaneous-symmetric-derivatives-system-and-result-2"></a>

$$
\boxed{\qquad
   \inf_{\text{(41.3.37)}}\ \left\|\left(\sum_{i=0}^k |Y_i|^2\right)^{1/2}
               \right\|_\infty \le M/\sqrt D .
          \qquad}
\tag{41.3.38}
$$

 In particular on this range, for the algebra inverse cost $M_{k+1}$ of $F^{\otimes(k+1)}$,

<a id="equation-a-gaussian-estimate-for-simultaneous-symmetric-derivatives-system-and-result-3"></a>

$$
M_{k+1}\le M^{k+1}\sqrt{\frac{t^k}{k!\,D}} .
\tag{41.3.39}
$$

 Indeed contract [(41.3.37)](#equation-a-gaussian-estimate-for-simultaneous-symmetric-derivatives-system-and-result) successively by copies of $F$, which does not see symmetrization. The column $M^k\sqrt{t^k/k!}\,P_{k+1}Y_k$ is an inverse.

<a id="part-a-gaussian-estimate-for-simultaneous-symmetric-a-family-of-inequalities-on-any-law"></a>

#### (ii) A family of inequalities on any law

Fix any torus probability $\mu$. Denote $X=\overline{A(\mathbb D^2)}^{L^2(\mu)}$ and $P=P_X$, acting also on arrays. Write $T=M_F^*/\lambda:X\longrightarrow X^m$. It is the compression of multiplication by $F^*/\lambda$. For every $w\in\mathbb C^m$ and $a\in X$,

<a id="equation-a-gaussian-estimate-for-simultaneous-symmetric-derivatives-a-family-of-inequalities-on-any"></a>

$$
\|(T-w)a\|^2\ge (1-C b |w|)\|a\|^2.
\tag{41.3.40}
$$

 Here $w$ acts by the constant column. For $b|w|$ small apply the descent comparison in [Proposition 40.1.7(i)](harmonic-metrics-and-kernel-projections.md#part-stability-under-analytic-row-perturbations-choosing-the-rows) at the algebra displacement $-\lambda w^*$. Testing by a near-minimal algebra inverse of the shifted row gives the lower bound for its multiplier adjoint. Increase $C$ to make the right side nonpositive outside this range. In particular no choice of inverse depending measurably on $w$ is needed.

Take independent centered complex Gaussian coordinates $z_j$ with density $(\pi t)^{-1}e^{-|z_j|^2/t}$ in the plane. In what follows $\|\cdot\|$ includes the Gaussian integral as well as the law. For a holomorphic $X$-valued polynomial $a(z)$ of degree at most $k$, put

$$
w=\bar z/t,\qquad
 V=(T-\partial)a,\qquad U=(\partial-w)a,\qquad
            \partial=(\partial_{z_1},\ldots,\partial_{z_m})^t.
$$

 Each component of $U$ is orthogonal in $z$ to every holomorphic polynomial, and for almost every base point,

<a id="equation-a-gaussian-estimate-for-simultaneous-symmetric-derivatives-a-family-of-inequalities-on-any-2"></a>

$$
\mathbb E_z\, U U^* = t^{-1} I_m\ \mathbb E_z |a|^2 .
\tag{41.3.41}
$$

 Indeed integration by parts gives $(\partial_{z_j}-\bar z_j/t)^*=-\partial_{\bar z_j}$ on polynomials. Apply this adjoint to holomorphic tests and to $U_i$. Thus $\|U\|^2=m\|a\|^2/t$.

Use the gap and the pointwise rank-one projection $Q=F^*F/|F|^2$. Correct the test by

$$
h=\lambda P(F U/|F|^2).
$$

 This is analytic in the base in the sense of $X$. We have

<a id="equation-a-gaussian-estimate-for-simultaneous-symmetric-derivatives-a-family-of-inequalities-on-any-3"></a>

$$
Th=P Q U,\qquad \|h\|\le C_\delta\lambda\|U\|,
   \qquad \|U-Th\|^2\le (m-1)\|a\|^2/t .
\tag{41.3.42}
$$

 For the identity use $P F^* P=P F^*$ by analyticity of $F$. For the bound use $U-Th=P(I-Q)U$ and [(41.3.41)](#equation-a-gaussian-estimate-for-simultaneous-symmetric-derivatives-a-family-of-inequalities-on-any-2). Both $h$ and $Th$ retain orthogonality to holomorphic polynomials in $z$. So does $w h$, by moving that conjugate coordinate to the test. Consequently

$$
\|(T-w)(a-h)\|^2=\|V\|^2+\|U-Th+wh\|^2 .
$$

For completeness, on holomorphic polynomials of degree at most $k$, multiplication by $|w|$ has norm at most $\sqrt{(k+m)/t}$, as follows by integrating monomials. On $U$ we need only

$$
\||w|U\|\le C_m \sqrt{(k+m)/t}\ \|U\|.
$$

 To check this, decompose $a$ into monomials $z^\alpha$ and apply $\partial_j-\bar z_j/t$ to each. For a fixed $j$ the outputs from different $\alpha$'s are orthogonal even after radial weighting, by the separate rotations. In coordinates other than $j$ the mean of $|z_i|^2/t$ under the squared output is $\alpha_i+1$. In coordinate $j$ the output for exponent $n$ is $z_j^{n-1}(n-|z_j|^2/t)$, with the continuous interpretation at $n=0$. Its mean of $s=|z_j|^2/t$ is $n+2$, by integrating $s^{n-1}(n-s)^2 e^{-s}$, also valid at zero exponent. Thus the squared bound holds even with $(k+m+1)/t$. It follows by the base compression that $\||w|h\|\le C_{m,\delta}\lambda\sqrt{(k+m)/t}\ \|U\|$.

Assume $b\sqrt{(k+m)/t}\le1$, as we may when $D>0$. Integrate [(41.3.40)](#equation-a-gaussian-estimate-for-simultaneous-symmetric-derivatives-a-family-of-inequalities-on-any) with input $a-h$. By orthogonality $\|a-h\|^2\ge\|a\|^2$, and $\int |w|\,|a-h|^2\le C_{m,\delta}\sqrt{(k+m)/t}\,\|a\|^2$ by Cauchy–Schwarz. The last term $wh$ on the output costs $O_{m,\delta}(\lambda\sqrt{(k+m)/t})\|a\|^2$ in the squared estimate by [(41.3.42)](#equation-a-gaussian-estimate-for-simultaneous-symmetric-derivatives-a-family-of-inequalities-on-any-3) and $t\ge1$. We obtain

<a id="equation-a-gaussian-estimate-for-simultaneous-symmetric-derivatives-a-family-of-inequalities-on-any-4"></a>

$$
\|V\|^2\ge D\|a\|^2.
\tag{41.3.43}
$$

 Keeping the full uncorrected $U$ would give $m$ in place of $m-1$.

<a id="part-a-gaussian-estimate-for-simultaneous-symmetric-passing-to-simultaneous-algebra-solutions"></a>

#### (iii) Passing to simultaneous algebra solutions

Write $a(z)=\sum_{i=0}^k Z_i^t z^{\otimes i}/\sqrt{i!\,t^i}$ with $Z_i\in X\otimes E_i$. This is an isometric identification by Gaussian monomial integration. Differentiation acts by $\sqrt{i/t}$ times the inclusion $E_i\hookrightarrow\mathbb C^m\otimes E_{i-1}$ at positive level $i$. Thus [(41.3.43)](#equation-a-gaussian-estimate-for-simultaneous-symmetric-derivatives-a-family-of-inequalities-on-any-4) reads

$$
\sum_{i=0}^k \left\|T Z_i-\sqrt{(i+1)/t}\ Z_{i+1}\right\|^2
                     \ge D\sum_{i=0}^k \|Z_i\|^2,\qquad Z_{k+1}=0.
$$

 The map on the left before squaring is the adjoint of the system operator in [(41.3.37)](#equation-a-gaussian-estimate-for-simultaneous-symmetric-derivatives-system-and-result) divided by $\lambda$. Its lower bound proves existence in $X$ for **all** right sides, at norm cost at most $M/\sqrt D$ times the second norm of the right side. In particular use $1$ at level zero and zero otherwise.

On each fixed law approximate this solution by algebra arrays, correcting all equation errors successively by multiplication by a fixed algebra inverse, as in [Proposition 41.2.3(i)](#part-ordered-derivatives-and-simultaneous-estimates-on-the-system). The correction tends to zero in second norm at this fixed finite system. To pass to the uniform norm, the continuous real functions pointwise majorizing $\sum |Y_i|^2$ for some feasible algebra array form a convex upper set on the torus. If the uniform infimum exceeded $M/\sqrt D$, separate the set from the open lower set strictly below an intermediate squared constant. The separator is positive and normalizes to a probability, contradicting the second norm bound. The maximum principle transfers the uniform array estimate to the closed bidisk, proving [(41.3.38)](#equation-a-gaussian-estimate-for-simultaneous-symmetric-derivatives-system-and-result-2).

<a id="part-a-gaussian-estimate-for-simultaneous-symmetric-evaluation-as-a-holomorphic-family"></a>

#### (iv) Evaluation as a holomorphic family

Let $R\ge0$ and

$$
\omega=R (tR^2)^{k/2}/\sqrt{k!\,D}<1 .
$$

 On the Euclidean ball $|u|\le R$, the infimum joint norm of algebra-valued holomorphic solutions of $(F-\lambda u^t)H(u)=1$ on a neighborhood of the ball is at most

<a id="equation-a-gaussian-estimate-for-simultaneous-symmetric-derivatives-evaluation-as-a-holomorphic-family"></a>

$$
\frac{M\exp(tR^2/2)}{\sqrt D(1-\omega)}.
\tag{41.3.44}
$$

 Indeed use arrays arbitrarily close to the bound in [(41.3.38)](#equation-a-gaussian-estimate-for-simultaneous-symmetric-derivatives-system-and-result-2) and put

$$
H_0(u)=\sum_{i=0}^k\frac{t^{i/2}}{\sqrt{i!}}\,
                            Y_i[u^{\otimes i}],
$$

 contracting the last $i$ slots bilinearly. Cauchy–Schwarz gives the exponential factor, and [(41.3.37)](#equation-a-gaussian-estimate-for-simultaneous-symmetric-derivatives-system-and-result) telescopes leaving only $-\lambda t^{k/2}u^tY_k[u^{\otimes k}]/\sqrt{k!}$ as error in the pairing. Its norm is at most $\omega$ plus arbitrarily small slack. Divide by the pairing in the algebra using a geometric series, valid on a neighborhood by strictness. In particular the same construction applies to analytic algebra substitutions that land in this ball.

For fixed $R>0,\ t>m-1$, take $k\to\infty$ slowly with $b\sqrt{k}\to0$. The upper limit of the cost divided by $M$ is at most $\exp(tR^2/2)/\sqrt{1-(m-1)/t}$. For small fixed $R$ choose $t=\sqrt{m-1}/R$, giving $1+\sqrt{m-1}\,R+O_m(R^2)$ as $R\downarrow0$ after the sequence limit. This uses only the bidisk and constant shifts for [(41.3.40)](#equation-a-gaussian-estimate-for-simultaneous-symmetric-derivatives-a-family-of-inequalities-on-any). At large $R$ the exponential bound need not be competitive with [Proposition 41.1.1](#proposition-holomorphic-shift-families-and-inverse-costs-of-every-tensor-power).

These estimates concern relative shifts of physical size $\lambda R$. They do not permit sending $R$ to infinity while keeping the cost near $M$. One possibility is to vary the Gaussian variance with the order, or use a non-Gaussian weight, and to keep the gain from the non-normal analytic directions in [(41.3.42)](#equation-a-gaussian-estimate-for-simultaneous-symmetric-derivatives-a-family-of-inequalities-on-any-3). Such a gain would need a uniform estimate on every law in the separation argument. The present estimates do not establish strictness.

<a id="proposition-one-order-earlier-on-vectors-near-the-first-minimum"></a>

### Proposition 41.3.5. One order earlier on vectors near the first minimum (conditional)

Assume failure. [Proposition 41.3.3](#proposition-descent-through-exterior-degrees-and-the-mth-tensor-cost) gives divergence of the normalized adjoint at order $m$ on **all** unit vectors. For $m\ge3$ we get the same power of divergence at order $m-1$ on bottom vectors. There is a tradeoff off the bottom. The proof constructs one bounded algebra lift and one signed kernel test before choosing the law.

<a id="part-one-order-earlier-on-vectors-near-statements"></a>

#### (i) Statements

Use the selected parents of [Proposition 40.1.7(i)](harmonic-metrics-and-kernel-projections.md#part-stability-under-analytic-row-perturbations-choosing-the-rows) for a failing class of length $m\ge3$ and fixed positive gap $\delta$. Write

$$
H=F/\lambda,\quad \lambda=1/M,\quad
 b=M^{-1}(1+\log M)(1+\log(1+\log M))^2,\quad
 \alpha=3^{3-m}.
$$

 Here $M\to\infty$ is the infimum algebra inverse cost of $F$, $\delta-o(1)\le|F|\le1$ on the closed bidisk. On the torus analytic closures or the finite commuting contraction pairs of [Proposition 40.3.1(i)](harmonic-metrics-and-kernel-projections.md#part-bounded-kernel-columns-detecting-first-powers-uniform-kernel-test) put

$$
T=M_H^*,\quad C=(T^*T)^{-1},\qquad
   d=\|Tx\|^2-1,\quad \tau(a)=\langle M_a x,x\rangle
$$

 for a unit vector $x$. Use ordered iteration on every slot for $T^n$, with Hilbert square sums. We have $T^*T\ge I$ by the algebra inverse bound. Constants depend only on the class. On a tail, uniformly in the representations and vectors,

<a id="equation-one-order-earlier-on-vectors-near-the-statements"></a>

$$
\boxed{\quad
 \frac{\|Tx\|^4}{\|T^2x\|^2}
       \le\langle C Tx,Tx\rangle
       \le C_1\big(d+b^\alpha\|T^{m-1}x\|\big).
       \quad}
\tag{41.3.45}
$$

 In particular,

<a id="equation-one-order-earlier-on-vectors-near-the-statements-2"></a>

$$
\boxed{\quad \|T^{m-1}x\|\ge c_1
      \min\{d^{-1/2},b^{-3^{2-m}}\} .\quad}
\tag{41.3.46}
$$

 Use $+\infty$ for the first argument at zero defect. This diverges whenever $d\to0$, without a rate assumption on the defect. For $m=3$ and $d=0$,

$$
\|T^21\|\ge c_1 b^{-1/3}
$$

 on every original exact law, with input $x=1$. More generally on these laws we will also have

<a id="equation-one-order-earlier-on-vectors-near-the-statements-3"></a>

$$
\|Jg_\nu\|^2\le\langle Cg_\nu,g_\nu\rangle
                 \le C_1 b^\alpha\|T^{m-1}1\|
\tag{41.3.47}
$$

 for the original normalized minimizing column $g_\nu$ and $Jv=P_X\bar v$. The upper bound is useful only with an upper estimate on the iterated adjoint.

<a id="part-one-order-earlier-on-vectors-near-a-signed-estimate-for-a-simultaneous-lift"></a>

#### (ii) A signed estimate for a simultaneous lift

Put $c=1-b$ and fix an algebra contraction column $g$ with $Hg=c$, possible by strict slack. There exist an algebra matrix $W$ and a matrix $K$ of algebra kernel columns, both of pointwise Hilbert–Schmidt norm at most a class constant, such that

<a id="equation-one-order-earlier-on-vectors-near-the-a-signed-estimate-for-a-simultaneous"></a>

$$
\begin{gathered}
          HW=g^t,\qquad HK=0,\\
   \boxed{\quad
         \sum_j\|M_{W_j}x\|^2 + c_2\Re\tau(\operatorname{tr}K)
                                  \le C_2(d+b)
         \quad}
 \end{gathered}
\tag{41.3.48}
$$

 with $c_2>0$, where $W_j$ denotes column $j$. This holds **simultaneously** in the representations. We give the details because a signed bound for multiplier adjoints of the entries of $g$ alone would not suffice.

Take a fixed small $r>0$, the same for all coordinates. For $h=e_j^t$ choose the four algebra contractions of [Proposition 40.3.1(ii)](harmonic-metrics-and-kernel-projections.md#part-bounded-kernel-columns-detecting-first-powers-four-perturbed-inverses), with

$$
(H-r\theta h)G(\theta)=1-C_* b r,\qquad \theta^4=1 ,
  \qquad G_a=\mathbb E_\theta\bar\theta^a G(\theta).
$$

 These exist by the descent estimate with slack. Put

$$
K_j=G_{-1}-(r/c)g hG_{-2},\qquad
  W_j=G_1/r+c^{-1}g\,h(g-G_0).
$$

 The two algebra identities are exact by the Fourier equations. The bounds follow at fixed $r$.

For verification let $N$ denote multiplication in the normal dilation as in [Proposition 40.3.1](harmonic-metrics-and-kernel-projections.md#proposition-bounded-kernel-columns-detecting-first-powers), and use

$$
E=r^{-2}\mathbb E_\theta\|N_{G(\theta)-g}x\|^2,\quad
 D=\|M_{hg}^*x\|^2,\quad e^2=d+2b.
$$

 The estimates of [Proposition 40.3.1(ii)](harmonic-metrics-and-kernel-projections.md#part-bounded-kernel-columns-detecting-first-powers-four-perturbed-inverses) before its last absorption give

$$
\sqrt D\le (1+r)\sqrt E+e/r,\qquad
 E+(4/r)\Re\tau(hK_j)
       \le C b/r+4e^2/r^2+8r\sqrt{DE}.
$$

 In the first one use $H(G_1/r)=hG_0$, $Tx-N_gx$ of norm at most $e$, and Parseval. In the second one average the squared distances to $Tx$ and use $|\tau(hG_{-1})-\tau(hK_j)|\le2r^2\sqrt{DE}$. Thus $\tfrac12 E+(4/r)\Re\tau(hK_j)\le C_r(b+d)$ on choosing $r$ sufficiently small and absorbing $8e\sqrt E$ by a square. On the other hand $\|M_{W_j}x\|\le(1+2r)\sqrt E$ by the definition of $W_j$, Parseval in the dilation and compression. Multiply the estimate with $\tfrac12 E$ by $2(1+2r)^2$, then sum over $j$ to prove [(41.3.48)](#equation-one-order-earlier-on-vectors-near-the-a-signed-estimate-for-a-simultaneous).

<a id="part-one-order-earlier-on-vectors-near-lift-cost-and-iteration"></a>

#### (iii) Lift cost and iteration

For any scalar $y$ the minimum squared norm of a lift through $M_H=T^*$ is $\langle Cy,y\rangle$, by the minimizing lift $TCy$. This formula holds entrywise. The columns $M_{W_j}x$ lift the entries of $M_g x$, while $\|Tx-M_gx\|\le e$ and $\|C\|\le1$. Consequently

<a id="equation-one-order-earlier-on-vectors-near-the-lift-cost-and-iteration"></a>

$$
\langle C Tx,Tx\rangle +2c_2\Re\tau(\operatorname{tr}K)
                              \le C_3(d+b).
\tag{41.3.49}
$$

 By [(41.3.26)](#equation-descent-through-exterior-degrees-and-the-mth-iteration-and-tests-on-powers) at $k=1$, every entry of $K$ lifts through $H^{\otimes(m-1)}$ at cost $O(b^\alpha)$. In detail $D_{1,m-1}\le C b^{3\beta_1}$ and $3\beta_1=\alpha$. This uses only the kernel-column bound and $HK=0$, with a fixed rescaling. By the adjoint of the lift identity and complete contractivity,

$$
|\tau(\operatorname{tr}K)|\le C b^\alpha\|T^{m-1}x\|.
$$

 Also $b\le b^\alpha\|T^{m-1}x\|$. This proves the upper bound of [(41.3.45)](#equation-one-order-earlier-on-vectors-near-the-statements). The lower bound uses Cauchy–Schwarz with $C^{1/2}Tx$ and $C^{-1/2}Tx$, the latter of norm $\|T^2x\|$. In particular with $L=\|T^{m-1}x\|\ge\|T^2x\|$,

$$
1\le C_1 (d L^2+b^\alpha L^3).
$$

 At least one summand pays half the left side. This proves [(41.3.46)](#equation-one-order-earlier-on-vectors-near-the-statements-2). On the original laws $T1=g_\nu$ and $J^2\le C$ by [Proposition 41.2.5(ii)](#part-the-initial-jet-slope-and-two-differentiation-at-an-original-law), proving [(41.3.47)](#equation-one-order-earlier-on-vectors-near-the-statements-3).

<a id="part-one-order-earlier-on-vectors-near-scope-of-the-estimates"></a>

#### (iv) Scope of the estimates

At $m=3$, if a subsequence had $M_2/M^2\ge\epsilon>0$, take a law attaining the tensor inverse cost and $x=1$. Then $\|T^2x\|=M^2/M_2\le1/\epsilon$ by the exact norming identity for the tensor row, with no additional selection. Hence [(41.3.45)](#equation-one-order-earlier-on-vectors-near-the-statements) forces

$$
\|Tx\|^2-1\ \ge\ \epsilon^2/C_1-b/\epsilon .
$$

 Such a law stays uniformly away from attaining the original minimum in this adjoint test. This conclusion does not say that such laws are impossible. In particular one cannot pass the $d=0$ estimate of [(41.3.46)](#equation-one-order-earlier-on-vectors-near-the-statements-2) from the law for $F$ to a law for $F^{\otimes2}$.

The proof of [(41.3.49)](#equation-one-order-earlier-on-vectors-near-the-lift-cost-and-iteration) uses a fixed algebra lift of all the coordinates at once. To improve the all-vector estimate, one possibility is to keep the defect with its exact coefficient in the phase inequalities and exploit the small action of **all** bounded kernel columns on a vector with bounded $\|T^{m-1}x\|$. An estimate forcing its defect to vanish would contradict [(41.3.46)](#equation-one-order-earlier-on-vectors-near-the-statements-2). No such conclusion, uniform inverse or strict slice estimate is established here.

<a id="proposition-a-weighted-perturbation-excludes-the-scalar-extremum-in-length-three"></a>

### Proposition 41.3.6. A weighted perturbation excludes the scalar extremum in length three (conditional)

Assume hypothetical failure, for the selected parents at $m=3$ and the **original exact laws** of [Proposition 41.3.2](#proposition-a-bound-of-one-sixth-and-a-scalar-constraint-on). There is a strict gap below one sixth,

<a id="equation-a-weighted-perturbation-excludes-the-scalar-extremum"></a>

$$
\boxed{\qquad \limsup\|Jg\|_2^2<1/6 .\qquad}
\tag{41.3.50}
$$

 The inequality holds with the supremum over the choices of those laws taken before the limsup. The proof gives no numerical size of the gap. It also gives a matrix inequality with a weight from the large space $\mathcal X\cap\overline{\mathcal X}$, where the bar means conjugation. The weight need not be bounded or approximable by sequences of a common global bound.

<a id="part-a-weighted-perturbation-excludes-the-scalar-the-weighted-estimate"></a>

#### (i) The weighted estimate

Use the notation and Hilbert ultraproduct convention of [Proposition 41.3.2(i)](#part-a-bound-of-one-sixth-and-the-limiting-spaces-and-the-analytic-representative), [Proposition 41.3.2(ii)](#part-a-bound-of-one-sixth-and-a-second-moment-after-orthogonal-splitting). In particular we use [Proposition 40.1.7](harmonic-metrics-and-kernel-projections.md#proposition-stability-under-analytic-row-perturbations) parents of fixed starting gap $\delta>0$, of gap $\delta-o(1)$ and upper bound one throughout the closed bidisk, with reciprocal inverse cost $\lambda\to0$ and the stated perturbation comparison. The exact probabilities $\nu$ and minimizing columns satisfy

$$
X=\overline{A(\mathbb D^2)}^{L^2(\nu)},\qquad
 M_F^*1=\lambda g,\quad Fg=\lambda,\quad |g|=1\quad\text{a.e.}
$$

 Write $\mathcal X$ for the ultraproduct of the $X$'s, $Jv=P_{\mathcal X}\bar v$ on $\mathcal X$, and $B=J^2$ there. Use $J$ and $B$ componentwise on columns. Norms and inner products are in the ambient second norm ultraproduct, with Hilbert–Schmidt matrix norms and first argument linear. Put

$$
\mathcal N=\ker(J|_{\mathcal X^3}),\qquad
 K=\mathbf1_{(0,1]}(B)\quad\text{on }\mathcal X^3.
$$

 Thus $K$ projects off $\mathcal N$ within $\mathcal X^3$. All distances to $\mathcal N$ use the ambient space. This cutoff is taken on the limiting space.

Use the rank-one projections $P=gg^*, Q,\Pi=I-P-Q$ of [Proposition 41.3.2(i)](#part-a-bound-of-one-sixth-and-the-limiting-spaces-and-the-analytic-representative), where $Q$ is the projection onto $F^*-\lambda g$ before passing to the limit. As in [(40.4.34)](harmonic-metrics-and-kernel-projections.md#equation-exterior-defect-and-the-three-entry-first-the-analytic-vector-and-the-missing), put

$$
\mathcal D(Y)=g\,\operatorname{tr}(\Pi Y)-\Pi Yg,
          \qquad \rho_H=\mathcal D(H^*).
$$

 For any sequence of three by three bidisk algebra matrices $H$ of a common uniform bound, and any $h$ with **both** $h,\bar h\in\mathcal X$, we have

<a id="equation-a-weighted-perturbation-excludes-the-scalar-extremum-the-weighted-estimate"></a>

$$
\boxed{\begin{aligned}
  2\sum_{j\ge1}\|J^j(hHg)\|^2
   &+\max\{\operatorname{dist}(h\rho_H,\mathcal N)^2,
                  \operatorname{dist}(\bar h\rho_H,\mathcal N)^2\}\\
   &\le \|hH\Pi\|^2 .
 \end{aligned}}
\tag{41.3.51}
$$

 The matrices here denote actual bounded sequences used for multiplication. On the full ambient ultraproduct a sequence small in second norm need not be small as a multiplier.

For $H=I$, $a=hg$ and $a'=\bar h g$ belong to $\mathcal X^3$. In particular

<a id="equation-a-weighted-perturbation-excludes-the-scalar-extremum-the-weighted-estimate-2"></a>

$$
2\sum_{j\ge1}\|J^j a\|^2+
        \max\{\|Ka\|^2,\|Ka'\|^2\}\le\|h\|^2,
    \qquad
   \boxed{\ \|J(hg)\|^2\le (3-2\sqrt2)\|h\|^2.\ }
\tag{41.3.52}
$$

 Indeed, on $0<t<1$, $t/[2t/(1-t)+1]\le3-2\sqrt2$ by $(t-(\sqrt2-1))^2\ge0$. Use the spectral measure of $B$ at $a$, where finiteness excludes an atom at one. At zero both contributions vanish.

<a id="part-a-weighted-perturbation-excludes-the-scalar-products-of-two-analytic-inputs"></a>

#### (ii) Products of two analytic inputs

The basic observation on each law is that for any $D\in X^3$ of finite essential bound with $FD=\lambda c$, $c$ bounded, one has

<a id="equation-a-weighted-perturbation-excludes-the-scalar-extremum-products-of-two-analytic-inputs"></a>

$$
\int (g^*D-c)\,v w\,d\nu=0 \qquad (v,w\in X).
\tag{41.3.53}
$$

 This follows from the exact adjoint at $1$ on multiplying $D$ by an algebra scalar. Approximate $v,w$ separately by such scalars in second norm. The products converge in first norm. In applications the coefficient is uniformly bounded at every fixed perturbation scale. Thus both $h,\bar h$ can be used as the two inputs in the limit. Even if representatives of $h$ in $X$ have conjugates outside $X$, those conjugates agree in limiting second norm with a sequence in $X$. This suffices against one other second norm input and a uniformly bounded coefficient.

We also need a weighted form of the exterior estimate. Let $Z$ be a kernel matrix, $FZ=0$, admitting algebra kernel approximants of common bound $D_0$ as in [Proposition 41.3.2(i)](#part-a-bound-of-one-sixth-and-the-limiting-spaces-and-the-analytic-representative). Here and below common bounds can depend on a fixed scale. Then

<a id="equation-a-weighted-perturbation-excludes-the-scalar-extremum-products-of-two-analytic-inputs-2"></a>

$$
h\,\mathcal D(Z),\ \bar h\,\mathcal D(Z)\in\mathcal N.
\tag{41.3.54}
$$

 In fact $\|QZ\|_\infty\le C_\delta\lambda D_0$, so $\mathcal D(Z)$ agrees with $g\operatorname{tr}Z-Zg$ even after multiplying by either weight. That analytic vector consists of sums of two by two minors of $g$ with columns of $Z$. Each such minor $L$ satisfies on the individual law

$$
\left|\int L v w\,d\nu\right|
                 \le C bD_0\|v\|_2\|w\|_2,\qquad
       b=\lambda(1+\log(1/\lambda))(1+\log(1+\log(1/\lambda)))^2 .
$$

 Indeed for algebra kernel approximants and normalized algebra inverses approaching $g$ with bound two, [(40.3.37)](harmonic-metrics-and-kernel-projections.md#equation-uniform-division-of-exterior-products-of-near-statement-2) gives $L=FD$ at cost $C bD_0/\lambda$. Apply [(41.3.53)](#equation-a-weighted-perturbation-excludes-the-scalar-extremum-products-of-two-analytic-inputs) with $c=L/\lambda$. Pass to the approximants' limit at that fixed parent using their uniform bounds and first norm integrability of $vw$, for instance along an almost everywhere convergent subsequence. Use $v=h$ or $\bar h$ and any $w\in\mathcal X$ in the limit to get [(41.3.54)](#equation-a-weighted-perturbation-excludes-the-scalar-extremum-products-of-two-analytic-inputs-2), since $b\to0$. The weighted vectors are analytic in second norm because the factors multiplying the weights are bounded analytic sequences. No product of three arbitrary second norm inputs has been used.

<a id="part-a-weighted-perturbation-excludes-the-scalar-applying-the-perturbation-with-a-weight"></a>

#### (iii) Applying the perturbation with a weight

We prove [(41.3.51)](#equation-a-weighted-perturbation-excludes-the-scalar-extremum-the-weighted-estimate) with the sign convention of [Proposition 40.3.7](harmonic-metrics-and-kernel-projections.md#proposition-a-logarithmic-penalty-and-the-full-series-of-alternating-projections). The zero case is immediate. Normalize $\|h\|=1$ and scale $H$ so each row is an algebra contraction. Use one row $f$ at a time. At fixed $0<r\le1/4$, take algebra contractions $G(\theta)$ from [(40.3.10)](harmonic-metrics-and-kernel-projections.md#equation-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic), for the four fourth roots of unity, with

$$
FG(\theta)=\lambda(1-C_0 br+r\theta fG(\theta)).
$$

 Write $G_j=\mathbb E_\theta\bar\theta^jG(\theta)$ and

$$
W_r=G_1/r,\qquad V_r=G_{-1}/r,\qquad
 Z_r=-V_r+g fG_{-2}.
$$

 Then $FW_r=\lambda fG_0,\ FZ_r=0$. The strict slack allows the algebra choices at fixed scale on a tail, and replacing $g$ just in the correction by normalized algebra inverses of bound two gives algebra kernel approximants to $Z_r$, bounded by $1/r+2$. All estimates in the rest of this section are **after the sequence limit for each fixed scale**. In particular the term $b/r$ has vanished.

Use [(41.3.53)](#equation-a-weighted-perturbation-excludes-the-scalar-extremum-products-of-two-analytic-inputs) with $v=h,w=\bar h$ in the perturbation equation. Parseval and the two pointwise unit bounds give

<a id="equation-a-weighted-perturbation-excludes-the-scalar-extremum-applying-the-perturbation-with-a-weight"></a>

$$
\begin{aligned}
 E_r&=r^{-2}\mathbb E_\theta\|h(G(\theta)-g)\|^2\\
    &=\|h W_r\|^2+\|hV_r\|^2+
        r^{-2}(\|h(G_0-g)\|^2+\|hG_{-2}\|^2)\\
    &\le -2\Re\int |h|^2 f V_r\le 2\sqrt{E_r}.
 \end{aligned}
\tag{41.3.55}
$$

 In particular $E_r\le4$ and $\|h(Z_r+V_r)\|\le2r$. The weighted projection equations are

$$
P_{\mathcal X}\overline{h(g^*W_r)}=J(h fG_0),
                    \qquad h Z_r^*g\perp\mathcal X .
$$

 For the first, integrate $h(g^*W_r-fG_0)v$ with $v\in\mathcal X$, and for the second integrate $\bar h\,g^*Z_r v$, using [(41.3.53)](#equation-a-weighted-perturbation-excludes-the-scalar-extremum-products-of-two-analytic-inputs) in both cases. The conjugate weight in the second test is essential.

Average over $r=2^{-j}$ for $n\le j<2n$, $n\ge2$. The tangency estimate with this weight is

<a id="equation-a-weighted-perturbation-excludes-the-scalar-extremum-applying-the-perturbation-with-a-weight-2"></a>

$$
\left\|h\mathbb E_r(g^*W_r-Z_r^*g)\right\|
                          \le C n^{-1/2}.
\tag{41.3.56}
$$

 Indeed $L_r=-(g^*W_r+V_r^*g)=(2/r)\mathbb E_\theta\bar\theta  [1-\Re(g^*G(\theta))]$. The bracket is nonnegative. Its average integral with weight $|h|^2$ is $-r^2\Re\int|h|^2 fV_r\le2r^2$, by the same pairing. Thus $\int |h|^2|L_r|\le4r$, and $\|L_r\|_\infty\le4/r$ at the individual laws. The absolute cross inner products of $hL_r,hL_s$ cost at most $16\min(r/s,s/r)$. Summing and replacing $-V_r$ by $Z_r$ proves [(41.3.56)](#equation-a-weighted-perturbation-excludes-the-scalar-extremum-applying-the-perturbation-with-a-weight-2). In these weighted expressions the integrals use representatives before taking the limit and uniformly essentially bounded coefficients at each fixed scale.

Assemble the row averages as columns of $W,Z$, and put $A=h Z^*g$. The estimates just obtained and convexity give as $n\to\infty$

<a id="equation-a-weighted-perturbation-excludes-the-scalar-extremum-applying-the-perturbation-with-a-weight-3"></a>

$$
\begin{aligned}
  &\|hW\|^2+\|h Z\|^2\le 2\Re\int |h|^2\operatorname{tr}(H Z)+o(1),\\
  &\|hW\|\ge\|A\|-o(1),\qquad A\perp\mathcal X^3,\qquad
      P_{\mathcal X}\bar A=J(hHg)+o(1).
 \end{aligned}
\tag{41.3.57}
$$

 All weighted norms on the left are bounded independently of $n$ by [(41.3.55)](#equation-a-weighted-perturbation-excludes-the-scalar-extremum-applying-the-perturbation-with-a-weight). The projection error uses [(41.3.56)](#equation-a-weighted-perturbation-excludes-the-scalar-extremum-applying-the-perturbation-with-a-weight-2) and $\|hf(G_0-g)\|\le2r$.

Since $QZ=0$ in the limit even with this weight, split $Z=PZ+\Pi Z$. The first part contributes zero to the integral because $\langle hHg,A\rangle=0$. Also $\|hPZ\|=\|A\|$. Completing the square in [(41.3.57)](#equation-a-weighted-perturbation-excludes-the-scalar-extremum-applying-the-perturbation-with-a-weight-3) gives

<a id="equation-a-weighted-perturbation-excludes-the-scalar-extremum-applying-the-perturbation-with-a-weight-4"></a>

$$
2\|A\|^2+\|h\Pi(Z-H^*)\|^2\le\|hH\Pi\|^2+o(1).
\tag{41.3.58}
$$

 For each $n$, [(41.3.54)](#equation-a-weighted-perturbation-excludes-the-scalar-extremum-products-of-two-analytic-inputs-2) and the pointwise bound $|\mathcal D(Y)|\le|\Pi Y|_{\rm HS}$ from the rank-one calculation in [Proposition 40.4.3](harmonic-metrics-and-kernel-projections.md#proposition-exterior-defect-and-the-three-entry-first-projection) apply to the second term. It dominates each squared distance in [(41.3.51)](#equation-a-weighted-perturbation-excludes-the-scalar-extremum-the-weighted-estimate), since either $h$ or $\bar h$ gives the very same norm on the left.

In fact this term dominates $\sum_i\operatorname{dist}(h_i\rho_H,\mathcal N)^2$ for **any finite list** $h_i\in\mathcal X$ with representatives satisfying $\sum_i|h_i|^2\le |h|^2$ almost everywhere at each index. For this assertion the $h_i$ may be represented by ambient sequences defining those elements of $\mathcal X$. Their conjugates need not lie in $\mathcal X$. The proof of [(41.3.54)](#equation-a-weighted-perturbation-excludes-the-scalar-extremum-products-of-two-analytic-inputs-2) needs just $h_i\in\mathcal X$ for $h_i\mathcal D(Z)\in\mathcal N$, and then one sums the pointwise bounds before taking the sequence limit.

To finish, $v=\bar A$ lies in $(\overline{\mathcal X}^{\,3})^\perp$. Let $C$ be the orthogonal projection onto $\mathcal X^3$ restricted to this domain. Then $CC^*=I-B$. For $\tau>0$, $(CC^*+\tau I)^{-1/2}C$ is a contraction, so

$$
\|A\|^2\ge\langle(I-B+\tau I)^{-1}Cv,Cv\rangle .
$$

 First send $n\to\infty$ using [(41.3.57)](#equation-a-weighted-perturbation-excludes-the-scalar-extremum-applying-the-perturbation-with-a-weight-3), then $\tau\downarrow0$. The resulting lower bound for the liminf is $\sum_{j\ge1}\|J^j(hHg)\|^2$ by expanding the resolvent and increasing the positive coefficients to one, as in [Proposition 40.3.7(iv)](harmonic-metrics-and-kernel-projections.md#part-a-logarithmic-penalty-and-the-full-summing-all-alternating-projections). This proves [(41.3.51)](#equation-a-weighted-perturbation-excludes-the-scalar-extremum-the-weighted-estimate) and the finite list strengthening. No weak limit of an unbounded product or exchange of a discontinuous spectral projection with the sequence limit is required.

<a id="part-a-weighted-perturbation-excludes-the-scalar-the-first-projection-and-the-equality-case"></a>

#### (iv) The first projection and the equality case

Write $U=Jg,\ x=JU,\ p=\|U\|^2$, and put $\mathcal R=\mathcal X\cap\overline{\mathcal X}$. One consequence of [(41.3.52)](#equation-a-weighted-perturbation-excludes-the-scalar-extremum-the-weighted-estimate-2) is the following defect inequality, valid for every such sequence irrespective of extremality,

<a id="equation-a-weighted-perturbation-excludes-the-scalar-extremum-the-first-projection-and-the-equality"></a>

$$
\boxed{\quad \operatorname{dist}(x,g\mathcal R)^2
                            \ge \|x\|^2-(3-2\sqrt2)p .\quad}
\tag{41.3.59}
$$

 Indeed $h\mapsto gh$ is an isometry and the absolute pairing of $x$ with $gh$ equals $|\langle J(gh),U\rangle|$ by symmetry of $J$. Projecting onto $g\mathcal R$ gives the result. In particular if $x\in g\mathcal R$ and $\|x\|^2=2p^2$, then $p\le(3-2\sqrt2)/2$.

Suppose now the limsup in [(41.3.50)](#equation-a-weighted-perturbation-excludes-the-scalar-extremum) were $1/6$, the largest value permitted by [Proposition 41.3.2](#proposition-a-bound-of-one-sixth-and-a-scalar-constraint-on). Take a subsequence realizing it and a free ultrafilter. By [(41.3.17)](#equation-a-bound-of-one-sixth-and-a-necessary-conditions-at-equality) one would have

$$
p=1/6,\qquad x=g\bar u,\qquad
                   u,\bar u\in\mathcal X,\qquad \|x\|^2=2p^2 .
$$

 This contradicts [(41.3.59)](#equation-a-weighted-perturbation-excludes-the-scalar-extremum-the-first-projection-and-the-equality). Equivalently $Jx=2p U$ would give a ratio $\|J(\bar u g)\|^2/\|\bar u\|^2=1/3$ in [(41.3.52)](#equation-a-weighted-perturbation-excludes-the-scalar-extremum-the-weighted-estimate-2). The argument works on any law sequence, in particular by selecting at each parent a law within a vanishing error of the supremum. If one allows multiple sequences with the same gap and descent constants, the gap in the limiting bound is uniform over those sequences by selecting one sufficiently late row and law from each purported countersequence, with $\lambda\to0$, the gap slack tending to zero, and the same descent estimates. These are the only sequence hypotheses used here and in [Proposition 41.3.2](#proposition-a-bound-of-one-sixth-and-a-scalar-constraint-on).

The proof avoids any analytic functional calculus on $u$, including the one-sided approximation excluded by [(41.3.19)](#equation-a-bound-of-one-sixth-and-a-an-obstruction-to-one-sided-approximation). The real-part property there gives both $u$ and $\bar u$ as second norm analytic inputs. The equality of their squared moduli makes both available for the very same transverse error in [(41.3.58)](#equation-a-weighted-perturbation-excludes-the-scalar-extremum-applying-the-perturbation-with-a-weight-4).

There is no conclusion here that the first projection vanishes. One possibility is to estimate the distance of $x$ to $g\mathcal R$ using the linear family of kernel representatives for several inputs. Control only of the real part of a single approximant in second norm does not give a projection onto the intersection $\mathcal R$. Any quantitative use of approximate membership would also need to track its error at the perturbation scales before sending those scales to zero.

<a id="proposition-controlling-every-partial-contraction-in-the-exterior-descent"></a>

### Proposition 41.3.7. Controlling every partial contraction in the exterior descent (conditional)

Assume failure. We strengthen [Proposition 41.3.3](#proposition-descent-through-exterior-degrees-and-the-mth-tensor-cost) by tracking the **intermediate ordered lifts**. The initial inverse can be prescribed. This gives a sublinear gain relative to the elementary cost of the whole finite array, and permits errors in every step of the adjoint iteration. No symmetry is imposed on the lifts.

<a id="part-controlling-every-partial-contraction-in-the-statement"></a>

#### (i) Statement

Take $H=F/\lambda$, $\lambda=1/M$, $b=q/M$, $q=(1+\log M)(1+\log(1+\log M))^2$ for the selected failing sequence in [Proposition 40.1.7(i)](harmonic-metrics-and-kernel-projections.md#part-stability-under-analytic-row-perturbations-choosing-the-rows). The fixed row length is $m\ge3$. The closed bidisk bounds are $\delta-o(1)\le |F|\le1$ with fixed $\delta>0$. All arrays below have entries in the bidisk algebra, with supremum of the Euclidean norm in ordered tensor slots. Each $H$ contracts the first slot. Put $\beta=3^{2-m}$.

For every inverse $g$ of $H$ with $\|g\|_\infty\le2$ and every $1\le S\le b^{-\beta}$, there are arrays $Y_j$ in $j+1$ slots satisfying

<a id="equation-controlling-every-partial-contraction-in-the-exterior-statement"></a>

$$
\boxed{\begin{gathered}
      Y_0=g,\qquad H Y_j=Y_{j-1}\quad(1\le j\le m-1),\\
      \|Y_j\|_\infty\le C S^{3^j-1}\quad(0\le j\le m-2),
             \qquad\|Y_{m-1}\|_\infty\le C/S .
 \end{gathered}}
\tag{41.3.60}
$$

 Here and below constants depend only on the original class. For instance at $m=3$, one can lift the prescribed column to a matrix of norm at most $C S^2$ and **this same matrix** through $H$ to a third tensor of norm at most $C/S$.

At $S=b^{-\beta}$ the final tensor gives the $m$-slot estimate of [(41.3.20)](#equation-descent-through-exterior-degrees-and-the-mth-statement-and-normalized-norms). In contrast, starting with only its norm bound and contracting backwards directly can charge $\|H\|_\infty\le M$ at every step and need not give the prescribed $g$.

<a id="part-controlling-every-partial-contraction-in-the-chains-for-coefficients-of-exterior-vectors"></a>

#### (ii) Chains for coefficients of exterior vectors

We use cycles and coefficient notation of [(41.3.22)](#equation-descent-through-exterior-degrees-and-the-mth-exterior-tests). A chain of length $n$ for a scalar $a$ means tensors $B_j$ in $j$ slots, $B_0=a,\ HB_j=B_{j-1}$ for $1\le j\le n$. Chains add and can be multiplied by the same algebra scalar at every level. On fixing a parent, chains with given positive norm allowances in each slot define a norm on scalar inputs by the infimum of the maximum of the ratios of the norms to the allowances. This norm is equivalent to the algebra norm if the level zero allowance is included. Indeed tensor powers of any fixed inverse yield chains. Thus estimates on chains pass to continuous integrals of **inputs** by the triangle inequality, with no selection of lifts depending continuously on the input.

For $1\le k\le m-1,\ n=m-k$, let

$$
a=[Z\wedge g]_J,\quad |J|=k,\quad
  \iota_H Z=0,\quad \deg Z=k-1,\quad \|Z\|_\infty\le1 .
$$

 Allow all the inverses $g$ of [Proposition 41.3.7(i)](#part-controlling-every-partial-contraction-in-the-statement). We claim there is a chain for $a$ with

<a id="equation-controlling-every-partial-contraction-in-the-exterior-chains-for-coefficients-of-exterior-vectors"></a>

$$
\|B_j\|_\infty\le C S^{3^j-1}\quad (0\le j<n),\qquad
   \|B_n\|_\infty\le C/S,\qquad 1\le S\le b^{-3^{1-n}} .
\tag{41.3.61}
$$

 For $n=1$, use [(40.3.37)](harmonic-metrics-and-kernel-projections.md#equation-uniform-division-of-exterior-products-of-near-statement-2): a coefficient of $Z\wedge g$ has a lift through $H$ of norm $O(b)$, and $b\le1/S$. The input norm is bounded by two.

Suppose $n\ge2$, and apply [(41.3.61)](#equation-controlling-every-partial-contraction-in-the-exterior-chains-for-coefficients-of-exterior-vectors) at $k+1$ using $S^3$, which fits the allowed range there. Every coefficient of a unit $k$-cycle $W$ has a chain of length $n$ with

<a id="equation-controlling-every-partial-contraction-in-the-exterior-chains-for-coefficients-of-exterior-vectors-2"></a>

$$
\|B_0\|_\infty\le1,\quad
    \|B_j\|_\infty\le C S^{3^j-3}\quad(1\le j<n),\qquad
    \|B_n\|_\infty\le C/S^3 .
\tag{41.3.62}
$$

 Indeed $W=\iota_H(g\wedge W)$. Use the first lift given by the appropriate signed coefficients of $g\wedge W$, retaining the first lifted index as the **last** slot in every later tensor. On those coefficients use the chains at $k+1$, with a sign from switching $g$ and $W$ if needed. A fixed number of entries costs only a class constant.

For the original $Z$ form $hv=[Z\wedge v]_J$. Use [(41.3.24)](#equation-descent-through-exterior-degrees-and-the-mth-one-scalar-shift-with-an-error-2) on $|s|\le R=2S$, with $G(0)=g$. Here $n\ge2$ ensures $2S\le 2b^{-1/3}\le c/b$ on a tail. Write $a_s=hG(s)$, $U_s=\partial_{\bar s}G(s)$. The construction by uniformly overlapping disks of fixed small radius gives

$$
(H-sh)G(s)=1,\qquad
       \|G(s)\|_\infty+\|U_s\|_\infty\le C .
$$

 By Cauchy–Green the input $a=a_0$ is the boundary average of $a_s$ minus the area integral of $\partial_{\bar s}a_s/s$ with measure $dA(s)/\pi$.

- On the circle, $a_s=H(G(s)-g)/s$, so the first lift has norm at most $C/R$. Lift successively by prepending $g$. This gives $O_m(1/R)$ at every positive level, while the input itself has norm $O(1)$.

- In the disk,

  $$
  \partial_{\bar s}a_s=[Z\wedge\Theta_s]_J,\qquad
    \Theta_s=(1+s a_s)U_s-s(hU_s)G(s).
  $$

   Indeed $H\Theta_s=0$, $h\Theta_s=hU_s$. The $k$-vector $Z\wedge\Theta_s$ is a cycle of norm $O(1+|s|)$, so its coefficient has the estimates in [(41.3.62)](#equation-controlling-every-partial-contraction-in-the-exterior-chains-for-coefficients-of-exterior-vectors-2) scaled by that factor. At positive levels integration costs at most $C\int_0^R(1+r)\,dr\le C' S^2$. This gives $C S^{3^j-1}$ for $1\le j<n$ and $C/S$ at $n$.

For precision at level zero one may first use the norm of chains with allowance $S^2$ there and the intended allowances at the other levels. The input of the resulting chain is $a_0$ exactly, hence its level zero norm is at most two regardless of that intermediate allowance. The area integral can first omit a disk of radius tending to zero, by integrability in the fixed norm. Take a chain within constant slack of the infimum. This proves [(41.3.61)](#equation-controlling-every-partial-contraction-in-the-exterior-chains-for-coefficients-of-exterior-vectors), and taking $k=1,\ Z=1$ on each coordinate of $g$ proves [(41.3.60)](#equation-controlling-every-partial-contraction-in-the-exterior-statement).

<a id="part-controlling-every-partial-contraction-in-the-weighted-arrays-and-inexact-adjoint-orbits"></a>

#### (iii) Weighted arrays and inexact adjoint orbits

For $1\le r\le1/b$ choose

$$
S=r^\beta
$$

 in [(41.3.60)](#equation-controlling-every-partial-contraction-in-the-exterior-statement). This gives

<a id="equation-controlling-every-partial-contraction-in-the-exterior-weighted-arrays-and-inexact-adjoint-orbits"></a>

$$
\left\|\left(\sum_{j=0}^{m-1} r^{2j}|Y_j|^2\right)^{1/2}
                       \right\|_\infty
                         \le C r^{m-1-\beta} .
\tag{41.3.63}
$$

 Indeed $S^{3^j}\le r$ for $j\le m-2$ and $j+1\le m-1$. Equivalently the system of [Proposition 41.2.3](#proposition-ordered-derivatives-and-simultaneous-estimates-on-a-bidisk-law) at physical ratio $\lambda r$ and depth $m-1$, with prescribed algebra initial inverse $M g$, costs at most $C M r^{m-1-\beta}$. The value $r^{m-1}$ in the elementary relative bound comes from taking powers of $g$.

For a unital completely contractive representation as in [Proposition 41.3.3(v)](#part-descent-through-exterior-degrees-and-the-the-missing-degree-at-length-three) let $T=M_H^*$. Take vectors $Z_j$ with $j$ ordered slots, $Z_0=x$, $Z_m=0$, and set $e_j=T Z_j-Z_{j+1}$ for $0\le j<m$. For $1\le S\le b^{-\beta}$,

<a id="equation-controlling-every-partial-contraction-in-the-exterior-weighted-arrays-and-inexact-adjoint-orbits-2"></a>

$$
\boxed{\quad
  \|x\|\le C\left(\sum_{j=0}^{m-2} S^{3^j-1}\|e_j\|
                                   +S^{-1}\|e_{m-1}\|\right).
       \quad}
\tag{41.3.64}
$$

 Indeed $\sum_{j=0}^{m-1}M_{Y_j}^*e_j=x$ by [(41.3.60)](#equation-controlling-every-partial-contraction-in-the-exterior-statement), since $M_{Y_j}^* T=M_{Y_{j-1}}^*$ for $j\ge1$. Complete contractivity and the triangle inequality give the claim. On the exact orbit take $Z_j=T^j x$ through $j=m-1$ and $S=b^{-\beta}$. One recovers the lower bound $c b^{-\beta}\|x\|$ for $\|T^m x\|$. The tradeoff here applies even when the intermediate vectors are not exact iterates. For $m=3$ it gives, for instance,

$$
\|x\|\le C\big(\|Tx-y\|+S^2\|Ty-z\|+S^{-1}\|Tz\|\big).
$$

 A direct substitution of approximate iterates in [(41.3.34)](#equation-descent-through-exterior-degrees-and-the-mth-growth-on-a-single-vector-and) could cost powers of $M$ on the errors.

<a id="part-controlling-every-partial-contraction-in-the-limitation-of-a-single-polynomial"></a>

#### (iv) Limitation of a single polynomial

A prescribed central value is useful for comparisons on the original exact laws. Summing the homogeneous terms on a relative shift ball $|u|\le r$ leaves a residual bounded by $C r^m/S$. Thus [(41.3.63)](#equation-controlling-every-partial-contraction-in-the-exterior-weighted-arrays-and-inexact-adjoint-orbits) alone does not give a small residual for growing $r$. Taking $S$ of order $r^m$ when admissible does give a joint inverse by dividing by the pairing, but pays $C r^{m/\beta-2}$ in the relative column bound from the penultimate term. One possibility is to treat the boundary contribution and the cycle contribution of the chain estimates at different depths to control **all** orders jointly, with smaller growth. The weighted bound here is for a finite depth. It does not force the original inverse cost to be bounded.

<a id="section-noncommuting-moments-and-infinite-ordered-lifts"></a>

## 41.4. Noncommuting moments and infinite ordered lifts

The infinite ordered construction keeps the initial column prescribed by the selection. For a hypothetical selected sequence of pairs, [Theorem 41.4.3](#theorem-commutator-corrections-for-shifts-of-a-pair) permits operator shifts of size $o(\sqrt M)$ in the normalized problem when they commute with both entries. The trace correction accounts for the leading commutator.

<a id="proposition-noncommuting-moments-of-pointwise-zero-products"></a>

### Proposition 41.4.1. Noncommuting moments of pointwise zero products (conditional)

Assume failure alone. We strengthen [(41.3.36)](#equation-descent-through-exterior-degrees-and-the-mth-growth-on-a-single-vector-and-3) to simultaneous spectral and commutator constraints. [Proposition 41.4.1(iii)](#part-noncommuting-moments-of-pointwise-zero-products-retaining-the-shifted-row-at-length-three) gives a separate improvement to the growth tradeoff in [(41.3.34)](#equation-descent-through-exterior-degrees-and-the-mth-growth-on-a-single-vector-and) at length three.

<a id="part-noncommuting-moments-of-pointwise-zero-products-directional-tests"></a>

#### (i) Directional tests

Use the selected parents of [Proposition 40.1.7(i)](harmonic-metrics-and-kernel-projections.md#part-stability-under-analytic-row-perturbations-choosing-the-rows), [(40.1.39)](harmonic-metrics-and-kernel-projections.md#equation-stability-under-analytic-row-perturbations-choosing-the-rows) under failure of a class of length $m\ge3$ with fixed starting gap $\delta>0$. Write $A=A(\mathbb D^2)$, with Euclidean norms, and take

$$
\begin{gathered}
F\in A^{1\times m},\quad \delta-o(1)\le |F|\le 1 \text{ on the closed bidisk}, \\
M=\inf_{FY=1}\|Y\|_\infty\to\infty, \quad H=M F,\quad b=(1+\log M)(1+\log(1+\log M))^2/M.
\end{gathered}
$$

 In any completely contractive unital Hilbert representation $a\mapsto M_a$ take a unit vector $x$, $T=M_H^*$, $t_j=\|T^j x\|$ by ordered iteration, $\tau(a)=\langle M_a x,x\rangle$ linear in $a$. Then $1=t_0\le t_1\le t_2\le\cdots$ by near-inverses of $H$.

For an algebra column $V\in A^m$ define the numerical matrix

$$
L(V)_{ij}=\tau(H_i V_j),\qquad
       \mathcal K=\{K\in A^m:HK=0,\ \|K\|_\infty\le1\}.
$$

 Thus $\operatorname{tr} L(K)=0$ and pointwise $(H^t K^t)(H^t U^t)=0$ whenever $K,U\in\mathcal K$. The transpose has no conjugation. For fixed $B\ge1$, on a tail depending only on $B$ and the class, we prove

<a id="equation-noncommuting-moments-of-pointwise-zero-products-directional-tests"></a>

$$
\boxed{\quad t_2\le B\ \Longrightarrow\
     \exists K,U\in\mathcal K:\quad
       \rho(L(K))\ge c_B,\qquad
       \|[L(K),L(U)]\|_{\rm op}\ge c_B .
       \quad}
\tag{41.4.1}
$$

 Here $\rho$ is spectral radius and $c_B>0$ may depend on the class. The same first column works in both tests.

Choose $g\in A^m,\ Hg=1,\ \|g\|_\infty\le2$. Write $D=L(g)$, so $\operatorname{tr}D=1$. We have $\|L(V)\|_{\rm op}\le t_1\|V\|_\infty$ by testing $\tau((H\bar u)(v^t V))$ with constant unit vectors $u,v$ and using the adjoint of the first factor. Uniformly in such $u,v$ and $2\le R\le c/b$,

<a id="equation-noncommuting-moments-of-pointwise-zero-products-directional-tests-2"></a>

$$
|u^*D v|\le C\left(\frac{t_2}{R}
                       +R^2\sup_{K\in\mathcal K}|u^* L(K)v|\right).
\tag{41.4.2}
$$

 Indeed take $h=v^t$ in [(41.3.24)](#equation-descent-through-exterior-degrees-and-the-mth-one-scalar-shift-with-an-error-2). Its smooth algebra columns $G(s)$ solve $(H-s h)G(s)=1$, equal $g$ at zero and have $G,\partial_{\bar s}G$ uniformly bounded on $|s|\le R$. The fixed mesh construction there works by [(40.1.39)](harmonic-metrics-and-kernel-projections.md#equation-stability-under-analytic-row-perturbations-choosing-the-rows). Put $a_s=hG(s), V_s=\partial_{\bar s}G(s)$. Then

$$
\Theta_s=(1+s a_s)V_s-s(hV_s)G(s),\quad
 H\Theta_s=0,\quad \partial_{\bar s}a_s=h\Theta_s,\quad
 \|\Theta_s\|_\infty\le C(1+|s|).
$$

 On the outer circle $a_s=(HG(s)-1)/s$, so $|\tau((H\bar u)a_s)|\le C(t_2+t_1)/R$. The barred derivative of this scalar function is $u^* L(\Theta_s)v$. Cauchy–Green at zero now proves [(41.4.2)](#equation-noncommuting-moments-of-pointwise-zero-products-directional-tests-2).

<a id="part-noncommuting-moments-of-pointwise-zero-products-spectral-radius-and-commutator"></a>

#### (ii) Spectral radius and commutator

If [(41.4.1)](#equation-noncommuting-moments-of-pointwise-zero-products-directional-tests) fails, take a sequence of late parents and vectors with $t_2\le B$ where the supremum of the smaller of the two quantities tends to zero. Pass to a subsequence where $D\to D_0$ and the compact sets $\overline{L(\mathcal K)}$ converge in Hausdorff distance to a compact set $S_0$. These sets lie in the closed ball of radius $B$ in finite dimensional matrix space. For instance extract uniformly converging distance functions on this ball by finite nets, and take the zero set of their limit. Compactness then gives Hausdorff convergence. The set $S_0$ is convex, balanced and traceless. Put $S=\operatorname{span}_{\mathbb C} S_0$. Every element of $S$ is a positive scalar multiple of an element of $S_0$, by convexity and balance.

We have

<a id="equation-noncommuting-moments-of-pointwise-zero-products-spectral-radius-and-commutator"></a>

$$
D_0 v\in S v\quad\text{for all }v,\qquad
                 \operatorname{tr}D_0=1 .
\tag{41.4.3}
$$

 Indeed if $u$ is orthogonal to $S v$, pass to the limit in [(41.4.2)](#equation-noncommuting-moments-of-pointwise-zero-products-directional-tests-2) at fixed $R$, then send $R$ to infinity. This proves the inclusion by finite dimensional orthogonality. Take an eigenvector of $D_0$ with eigenvalue of modulus at least $1/m$. By [(41.4.3)](#equation-noncommuting-moments-of-pointwise-zero-products-spectral-radius-and-commutator) some matrix of $S$ has this same eigenvector and eigenvalue, hence is nonnilpotent.

Suppose $S$ commutative. Split the space into joint generalized eigenspaces for a basis of $S$, successively decomposing for each basis element since the others preserve each generalized eigenspace. On block $j$ of size $n_j$ all matrices $L\in S$ can be put in common upper triangular form with constant diagonal $\chi_j(L)$. Indeed commuting complex matrices have a common eigenvector by successively restricting eigenspaces, then one continues on the quotient. The constant diagonal follows from the single eigenvalue of each basis element on the block.

By [(41.4.3)](#equation-noncommuting-moments-of-pointwise-zero-products-spectral-radius-and-commutator), $D_0$ preserves the blocks and their triangular flags. For each choice of one coordinate $i_j$ per block let $v$ be the sum of those basis vectors. Choose $L\in S$ with $D_0 v=L v$. Reading the coefficient at $i_j$ in block $j$ gives $(D_0)_{i_j i_j}=\chi_j(L)$. Thus

$$
\sum_j n_j(D_0)_{i_j i_j}
                     =\sum_j n_j\chi_j(L)=0 .
$$

 Average uniformly over independent choices of the $i_j$'s. This gives $\operatorname{tr}D_0=0$, a contradiction.

Take $L_0\in S$ nonnilpotent and $L_1,L_2\in S$ with nonzero commutator. For all sufficiently small complex $s$, $L_0+sL_1$ remains nonnilpotent since its $m$-th power is nonzero. Except for at most one $s$ it fails to commute with $L_2$. Rescale these two matrices into $S_0$ by positive constants. Approximate them along the sequence by two actual kernel moments. Continuity of the spectral radius in finite dimension and of the commutator norm contradicts the assumed sequence. This proves [(41.4.1)](#equation-noncommuting-moments-of-pointwise-zero-products-directional-tests).

<a id="part-noncommuting-moments-of-pointwise-zero-products-retaining-the-shifted-row-at-length-three"></a>

#### (iii) Retaining the shifted row at length three

For $m=3$ one can strengthen [(41.3.34)](#equation-descent-through-exterior-degrees-and-the-mth-growth-on-a-single-vector-and) to

<a id="equation-noncommuting-moments-of-pointwise-zero-products-retaining-the-shifted-row-at-length"></a>

$$
t_2 t_3+t_2^3\ge c/b .
\tag{41.4.4}
$$

 Take $h=e_i^t$ in [Proposition 41.4.1(i)](#part-noncommuting-moments-of-pointwise-zero-products-directional-tests), $H_s=H-s h$, and retain $G(s),V_s$. Then $H_s V_s=0,\ H_s G(s)=1$. Every coefficient of $G(s)\wedge V_s$ lifts through $H_s$ at cost $C b$ by [(40.3.37)](harmonic-metrics-and-kernel-projections.md#equation-uniform-division-of-exterior-products-of-near-statement-2). To check uniformity, use there the row $F_s=H_s/M$ with the same normalization $1/M$. For $R\le c/b$ with sufficiently small $c$, a further row displacement of norm at most $c/(M b)$ fits inside [(40.1.39)](harmonic-metrics-and-kernel-projections.md#equation-stability-under-analytic-row-perturbations-choosing-the-rows) by the triangle inequality. The gap is at least $\delta/2$ on a tail. The proof of [(40.3.37)](harmonic-metrics-and-kernel-projections.md#equation-uniform-division-of-exterior-products-of-near-statement-2) for a cycle uses only this common radius of bounded inverses, this gap and the given bounded normalized column. It does not require the normalization to be the exact reciprocal minimum at the shifted row. Equivalently apply the integral [(40.3.41)](harmonic-metrics-and-kernel-projections.md#equation-uniform-division-of-exterior-products-of-near-divided-differences-in-the-parameter) there at parameters zero with row $F_s$, cycle $V_s$ divided by a fixed bound and coordinate $v$ for the omitted index. The cost through $F_s$ is $O(M b)$, as claimed after normalization.

Contract the bivector by $H_s$ to get $V_s$. In its $i$-th component the contraction uses only $H_j$ with $j\ne i$, unchanged by the shift. Thus for every $l$

$$
|\tau(H_l h V_s)|\le C b(t_3+|s|t_2).
$$

 Indeed each summand has two original factors $H_l H_j$ and one factor of $H_s$ from its lift. Expand only this last factor and test by the appropriate ordered adjoint. No parameter regularity of the lift is needed. Cauchy–Green on $\tau(H_l a_s)$ now gives

$$
|\tau(H_l g_i)|\le C(t_2/R+b R t_3+b R^2 t_2).
$$

 Sum over $l=i$ and use $Hg=1$. Take $R=C_1 t_2$ with a sufficiently large class constant to absorb the first term. If $R>c/b$, $t_2^3$ alone suffices on a tail. Otherwise substitution proves [(41.4.4)](#equation-noncommuting-moments-of-pointwise-zero-products-retaining-the-shifted-row-at-length). Since $t_3\ge t_2\ge1$, [(41.4.4)](#equation-noncommuting-moments-of-pointwise-zero-products-retaining-the-shifted-row-at-length) implies [(41.3.34)](#equation-descent-through-exterior-degrees-and-the-mth-growth-on-a-single-vector-and) up to constants. It gives $t_3\ge c'/(b t_2)$ when $b t_2^3$ is sufficiently small.

<a id="part-noncommuting-moments-of-pointwise-zero-products-scope-and-first-open-step"></a>

#### (iv) Scope and first open step

If the infimum inverse cost $M_2$ for $F^{\otimes2}$ satisfies $M_2/M^2\ge\epsilon>0$, every exact norming law for that tensor row has $t_2=M^2/M_2\le1/\epsilon$ at $x=1$, by [(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2). The tensor row has positive closed bidisk gap and supremum bound one. Thus [(41.4.1)](#equation-noncommuting-moments-of-pointwise-zero-products-directional-tests) would hold on every such law. At length three this coexists with $\|P_X\overline{V_j}\|_2\le C b/\epsilon$ for all $V\in\mathcal K$, by [(41.3.33)](#equation-descent-through-exterior-degrees-and-the-mth-the-missing-degree-at-length-three-3), with $X$ the analytic closure. No first-slot norming assumption is made.

Pointwise zero products do not force their averaged matrices to commute. A remaining test is to control the commutator in [(41.4.1)](#equation-noncommuting-moments-of-pointwise-zero-products-directional-tests) using the tensor norming identities and the small projections above. Neither this control nor a stronger pure power than $t_3\gtrsim b^{-1/3}$ for all vectors is established. The vanishing of $M_2/M^2$ at length three and strictness remain open.

<a id="proposition-infinite-ordered-lifts-and-operator-perturbations-of-the-normalized-row"></a>

### Proposition 41.4.2. Infinite ordered lifts and operator perturbations of the normalized row (conditional)

Assume a selected failure sequence. This completes the investigation of ordered chains begun in [Proposition 41.3.7](#proposition-controlling-every-partial-contraction-in-the-exterior-descent). The shifts may fail to commute with one another. They must commute with the entries of the represented row. All estimates here concern the normalized inverse problem.

<a id="part-infinite-ordered-lifts-and-operator-perturbations-statement"></a>

#### (i) Statement

Use [Proposition 41.3.3(i)](#part-descent-through-exterior-degrees-and-the-statement-and-normalized-norms)–[Proposition 41.3.3(iii)](#part-descent-through-exterior-degrees-and-the-one-scalar-shift-with-an-error-in-the-original-kernel) and the selection of [Proposition 40.1.7(i)](harmonic-metrics-and-kernel-projections.md#part-stability-under-analytic-row-perturbations-choosing-the-rows). For fixed $m\ge2,\delta>0$ take $F\in A^{1\times m}$, $A=A(\mathbb D^2)$, $\delta-o(1)\le |F|\le1$ on the closed bidisk, with inverse norm infimum $M\to\infty$. Write

$$
H=M F,\quad q=(1+\log M)(1+\log(1+\log M))^2,\quad b=q/M,\qquad
 p=(5\cdot3^{m-2}-5)/2 .
$$

 The selection ensures inverse cost at most two for $H-sh$ whenever the algebra row $h$ has norm at most one and $|s|\le c_0/b$. Constants below may depend on the fixed class. On a tail, for every

$$
1\le r\le c b^{-1/(p+2)},\qquad Hg=1,\quad \|g\|_\infty\le2 ,
$$

 there exist algebra tensors $Y_j$ with $j+1$ ordered slots such that

<a id="equation-infinite-ordered-lifts-and-operator-perturbations-of-statement"></a>

$$
\boxed{\quad Y_0=g,\qquad H Y_{j+1}=Y_j\quad(j\ge0),\qquad
       \sum_{j\ge0} r^j\|Y_j\|_\infty\le C r^p .\quad}
\tag{41.4.5}
$$

 Here each contraction is in the first slot and each norm is the supremum of the Euclidean tensor norm. No coefficient symmetry is asserted. At $m=2$ the bound is constant on a ball of radius $c b^{-1/2}$. At $m=3$ the exponent is five and the radius is $c b^{-1/7}$.

<a id="part-infinite-ordered-lifts-and-operator-perturbations-finite-depth-with-constants-independent-of-depth"></a>

#### (ii) Finite depth with constants independent of depth

At any fixed depth $n\ge1$, for a scalar input $a\in A$ let

$$
L_n(a)=\inf\left\{\sum_{j=1}^n r^{j-1}\|B_j\|_\infty:
   B_0=a,\quad H B_j=B_{j-1}\ (1\le j\le n)\right\}.
$$

 Write $L=L_n(1)$, and use $L_n(1;g)$ when $B_1=g$ is prescribed. At fixed parent, depth and radius, the unrestricted norm is equivalent to the algebra norm by the first contraction and powers of any inverse. In particular $1\le L<\infty$. Triangle inequalities for continuous integrals are available without choosing continuous lifts. If $H V=a$, using $V$ and then prefixing to $V$ the tensors of a chain for $1$ gives

$$
L_n(a)\le \|V\|_\infty(1+r L).
$$

 Alternatively $L_n(a)\le\|V\|_\infty+r\sum_i L_n(V_i)$ by lifting the coordinates with the first index retained as the last slot. Both constructions truncate the added chains at depth $n-1$.

Use the tests in [(41.3.22)](#equation-descent-through-exterior-degrees-and-the-mth-exterior-tests), replacing $P_n$ by $L_n$. Thus $E_k$ is the supremum of $L_n([Z\wedge g]_J)$ over all allowed $g$, cycles $Z$ of degree $k-1$ and norm at most one, and increasing $k$-subsets $J$. A cycle means $\iota_H Z=0$. Let $D_k$ use coefficients of cycles of degree $k$ and norm at most one. The two lifting procedures give

<a id="equation-infinite-ordered-lifts-and-operator-perturbations-of-finite-depth-with-constants-independent-of"></a>

$$
\begin{aligned}
  L\le L_n(1;g)&\le 2+m r E_1,\\
  D_k&\le C(1+r E_{k+1})\qquad(1\le k\le m-2),\\
  E_{m-1}&\le C b(1+r L).
 \end{aligned}
\tag{41.4.6}
$$

 Indeed $W=\iota_H(g\wedge W)$ supplies the first lift of a cycle coefficient. The final estimate uses the $O(b)$ first lift from [(40.3.37)](harmonic-metrics-and-kernel-projections.md#equation-uniform-division-of-exterior-products-of-near-statement-2) as in [(41.3.22)](#equation-descent-through-exterior-degrees-and-the-mth-exterior-tests).

For $1\le k\le m-2$ set $h v=[Z\wedge v]_J$. On $|s|\le R_k$, $2\le R_k\le c_1/b$, use the smooth family of [(41.3.24)](#equation-descent-through-exterior-degrees-and-the-mth-one-scalar-shift-with-an-error-2), with $G(0)=g$, $(H-sh)G(s)=1$, and both $G$ and $U_s=\partial_{\bar s}G$ uniformly bounded. Write $a_s=hG(s)$. On the circle $a_s=H(G(s)-g)/s$, so $L_n(a_s)\le C(1+rL)/R_k$. In the disk,

$$
\partial_{\bar s} a_s=[Z\wedge\Theta_s]_J,\qquad
 \Theta_s=(1+s a_s)U_s-s(hU_s)G(s),\qquad H\Theta_s=0.
$$

 This follows by applying $H$ and $h$ to the displayed expression. Since $Z\wedge\Theta_s$ is a cycle of norm at most $C(1+|s|)$, Cauchy–Green at zero and [(41.4.6)](#equation-infinite-ordered-lifts-and-operator-perturbations-of-finite-depth-with-constants-independent-of) give

<a id="equation-infinite-ordered-lifts-and-operator-perturbations-of-finite-depth-with-constants-independent-of-2"></a>

$$
E_k\le C\left(\frac{1+rL}{R_k}+R_k^2(1+r E_{k+1})\right).
\tag{41.4.7}
$$

 The disk integral costs at most $C D_k\int_0^{R_k}(1+t)\,dt$. The estimate holds at each finite depth, including one.

<a id="part-infinite-ordered-lifts-and-operator-perturbations-absorption-and-extension"></a>

#### (iii) Absorption and extension

Choose $A_0\ge2$, put $w_1=r$, and take

$$
R_k=A_0 r w_k,\qquad w_{k+1}=r R_k^2 w_k .
$$

 Then $w_k=C_{A_0,k}r^{\ell_k}$, $\ell_1=1,\ \ell_{k+1}=3+3\ell_k$, so $\ell_k=(5\cdot3^{k-1}-3)/2$ and $\ell_{m-1}=p+1$. Substituting [(41.4.7)](#equation-infinite-ordered-lifts-and-operator-perturbations-of-finite-depth-with-constants-independent-of-2) in [(41.4.6)](#equation-infinite-ordered-lifts-and-operator-perturbations-of-finite-depth-with-constants-independent-of) yields

<a id="equation-infinite-ordered-lifts-and-operator-perturbations-of-absorption-and-extension"></a>

$$
L_n(1;g)\le C_m\left(1+
  \sum_{k=1}^{m-2} w_k\left(\frac{1+rL}{R_k}+R_k^2\right)
                  +w_{m-1} b(1+rL)\right).
\tag{41.4.8}
$$

 The constant here does not depend on $A_0$. For $m=2$ the sum is empty. Choose $A_0$ large first so the boundary fractions together cost at most $L/4$, using $1+rL\le2rL$. Then choose $c_2>0$ small so the final term costs at most $L/4$ for $r\le c_2 b^{-1/(p+2)}$. In this range each radius is admissible on a tail, since $1+\ell_k<p+2$ when $k\le m-2$. Finally $w_k R_k^2=w_{k+1}/r\le C r^p$. As $L\le L_n(1;g)$, absorption proves $L_n(1;g)\le C r^p$ independently of $n$.

Take $c=c_2/2$ and use a chain at radius $2r$, of depth $n$ so large that $r^n\|B_n\|_\infty\le1/2$. This is possible since the weighted sum with the prescribed first column is at most $C(2r)^p$ with constant slack, giving $r^n\|B_n\|_\infty\le C 2^{1-n}r(2r)^p$. For $l\ge0,\ 1\le j\le n$, define

$$
Y_{ln+j-1}=B_j\otimes B_n^{\otimes l}.
$$

 At each join $H B_1=1$ gives the preceding tensor exactly. The sum at radius $r$ is bounded by the cost of the first block times the geometric series with ratio $r^n\|B_n\|_\infty$. This proves [(41.4.5)](#equation-infinite-ordered-lifts-and-operator-perturbations-of-statement) inside the algebra.

<a id="part-infinite-ordered-lifts-and-operator-perturbations-operator-substitution"></a>

#### (iv) Operator substitution

Let $\pi:A\to B(\mathcal H)$ be a unital completely contractive representation. Suppose $\|[U_1,\ldots,U_m]\|\le r$ in operator row norm and $U_i\pi(H_a)=\pi(H_a)U_i$ for all $i,a$. Define a column by

$$
V(U)_a=\sum_{j\ge0}\ \sum_{i_1,\ldots,i_j}
 U_{i_1}\cdots U_{i_j}\pi(Y_{j,a i_1\ldots i_j}).
$$

 Then

<a id="equation-infinite-ordered-lifts-and-operator-perturbations-of-operator-substitution"></a>

$$
(\pi(H)-U)V(U)=I,\qquad V(0)=\pi(g),\qquad
                          \|V(U)\|\le C r^p .
\tag{41.4.9}
$$

 Indeed the row of words of length $j$ has norm at most $r^j$ by iteration. Its direct sum over $a$ acts on the represented tensor column of norm at most $\|Y_j\|_\infty$, proving absolute convergence by levels. Multiplication by $\pi(H)$ moves through the words and contracts the first tensor index. Thus each term of positive degree becomes $U$ times the preceding column term, in precisely the written order. The constant term gives $I$. Neither commutation between the $U_i$ nor commutation with all the coefficients of the lifts was used.

For pairs, use the largest permitted $r$ and let $u=\|[U_1,U_2]\|\le r$. The positive degrees cost at most $C u/r$. Taking initial inverses with norms decreasing to one bounds the infimum cost by $1+C\sqrt b\,u$. These bounds are for $H=MF$. For the original row the inverse still costs a factor $M$, and the allowed perturbation radius in its original scale is $r/M$. The construction gives no uniform bound on $M$, and supplies no strict slice estimate.

<a id="theorem-commutator-corrections-for-shifts-of-a-pair"></a>

### Theorem 41.4.3. Commutator corrections for shifts of a pair (conditional)

For a selected failing sequence of pairs, the cost of a right inverse stays at most $1+o(1)$ for arbitrary operator shifts of size $o(\sqrt M)$ commuting with both entries. The trace primitive absorbs the leading commutator, and a second trace identity bounds the terminal error. No conclusion about the existence of a failing sequence follows.

<a id="part-commutator-corrections-for-shifts-of-a-statement"></a>

#### (i) Statement

Use [Proposition 40.1.7(i)](harmonic-metrics-and-kernel-projections.md#part-stability-under-analytic-row-perturbations-choosing-the-rows), [(40.1.39)](harmonic-metrics-and-kernel-projections.md#equation-stability-under-analytic-row-perturbations-choosing-the-rows) for $m=2$. Thus $A=A(\mathbb D^2)$, $\delta-o(1)\le|F|\le1$ on the closed bidisk, $M\to\infty$ is the infimal algebra inverse norm, $\lambda=1/M,\ H=F/\lambda$ and $q=(1+\log M)(1+\log(1+\log M))^2$. Fix any $Hg=1,\ \|g\|_\infty\le2$. Let $\pi$ be a unital completely contractive representation of $A$ on a Hilbert space and $A_1,A_2$ bounded operators with

$$
[A_i,\pi(H_k)]=0\quad(1\le i,k\le2),\qquad
 L=\pi(H)-(A_1,A_2),\quad K=[A_1,A_2],\quad t=\lambda\|K\|.
$$

 No other commutations are required. Fix $0<\eta<1$. Uniformly for

$$
1\le r\le M^{1-\eta},\qquad \|(A_1,A_2)\|\le r,\qquad
 t\le c_{\eta,\delta}\log M/\log\log M ,
$$

 with sufficiently small positive $c_{\eta,\delta}$, there is a right inverse $Y$ of $L$ with

<a id="equation-commutator-corrections-for-shifts-of-a-pair-statement"></a>

$$
\boxed{\ \|Y\|\le(1+o(1))\|g\|_\infty
                 \frac{\exp(a t)-1}{a t},\qquad
     a=\|g^{\mathsf T}J F^*/|F|^2\|_\infty,\qquad
     J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.\ }
\tag{41.4.10}
$$

 The quotient at zero is one. For $t=o(1)$ we get $\|Y-\pi(g)\|=o(1)$. In particular $a\le4/\delta$ eventually and $t\le2r^2/M$. Taking $\eta=1/3$ gives a bounded cost for every $r=O(\sqrt M)$, and the claimed upper bound at $o(\sqrt M)$ by prescribing a near-minimal $g$. These estimates concern right inverses in operators.

<a id="part-commutator-corrections-for-shifts-of-a-trace-identities-for-the-prescribed-inverse"></a>

#### (ii) Trace identities for the prescribed inverse

Use [(33.2.2)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-lifting-the-dependence-on-the-shifts), [(33.2.7)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises-2)–[(33.2.11)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-powers-with-no-linear-term-3), [(33.2.14)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-a-better-cost-for-powers-of-3) without subtracting a center or dividing by a distance. Here are the details to track constants. By [(40.1.39)](harmonic-metrics-and-kernel-projections.md#equation-stability-under-analytic-row-perturbations-choosing-the-rows) and the determinant quotient lift in [(33.2.2)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-lifting-the-dependence-on-the-shifts), there is a holomorphic algebra column $G(x)$ for $|x|_\infty<c/q$ with

$$
(F+x)G(x)=\lambda,\qquad G(0)=g,\qquad \|G(x)\|_\infty\le C.
$$

 Indeed in that construction choose $g/\lambda$ as the inverse at zero, use inverse norms at most $3M$ on the larger polydisk and multiply the final column by $\lambda$. Shrink $c$ by a fixed factor. Write $U(x)=G(x)^{\mathsf T}J,\ U=U(0),\ h=UF^*/|F|^2,\ R=U-hF$. Then $\|R\|_\infty\le C\lambda,\ |hF|\le|g|$ by orthogonal projection and $F\wedge U=\lambda$. Put

$$
N_{i\bullet}=\partial_i U(0),\quad T=\tfrac12\operatorname{tr}N,\quad
 B=TI-N,\quad D=TI+B,\quad u=h-T .
$$

 The first derivatives of $(F+x)\wedge U(x)=\lambda$ give $U=FD$. The second derivatives express $2N_{12},-2N_{21},N_{22}-N_{11}$ as $-F\wedge\partial_{ij}U(0)$ for $ij=11,22,12$, respectively. Thus $T,B,D,u$ are $O(q)$, and every entry of $B$ has an algebra lift through $F$ of norm $O(q^2)$.

For $\Lambda=C_\delta q$ sufficiently large and $n\ge1$, there are algebra columns $X_n,Z_n$ with norms $\le\Lambda^{n+3}$, both zero at $n=1$, satisfying in closed bidisk sup norm

<a id="equation-commutator-corrections-for-shifts-of-a-pair-trace-identities-for-the-prescribed-inverse"></a>

$$
\begin{aligned}
 h^n-nhT^{n-1}+(n-1)T^n&=F X_n+O(\lambda\Lambda^{n+3}),\\
 T^n-nh^{n-1}T+(n-1)h^n&=F Z_n+O(\lambda\Lambda^{n+3}).
 \end{aligned}
\tag{41.4.11}
$$

 Indeed $FB=uF+R,\ B^2=P I$ with $P=F C_1,\ \|C_1\|\le C q^3$ by trace zero and the entry lifts. Thus $(P-u^2)F=uR+RB$, giving $P-u^2=O(\lambda q)$. Telescoping yields $u^k=FB^{k-2}C_1+O(\lambda(Cq)^{k+1})$ for $k\ge2$ and $h^l F=FD^l+O(\lambda(Cq)^l)$ for $l\ge1$. Expand $(T+u)^n$ and $(h-u)^n$, respectively, using these replacements on all terms with $k\ge2$ powers of $u$. Binomial sums and the uniform bound on $h$ are absorbed by increasing $C_\delta$.

<a id="part-commutator-corrections-for-shifts-of-a-a-symmetrized-substitution-with-one-leading-defect"></a>

#### (iii) A symmetrized substitution with one leading defect

For $j\ge0$ set

$$
c_j=\frac{-jT^{j+1}+FX_{j+1}}{j+1},\qquad
 P_j(z)=T^jG(-\lambda z)+c_j J(F-\lambda z)^{\mathsf T}.
$$

 Then $(H-z)P_j(z)=T^j$. The first line of [(41.4.11)](#equation-commutator-corrections-for-shifts-of-a-pair-trace-identities-for-the-prescribed-inverse) and $P_j(0)^{\mathsf T}J=T^j U+c_j F$ give

<a id="equation-commutator-corrections-for-shifts-of-a-pair-a-symmetrized-substitution-with-one-leading"></a>

$$
\|P_j(0)\|\le\|g\|_\infty a^j/(j+1)+C\lambda\Lambda^{j+5},
 \qquad P_0(0)=g .
\tag{41.4.12}
$$

 The matrix $V$ of linear coefficient columns equals $-\lambda(T^j D+c_j I)J$, since $JN^{\mathsf T}=DJ$. Its norm is $O(\lambda\Lambda^{j+5})$. Each coefficient $P_{j,\alpha}$ of degree $n\ge2$ has norm $\le C\Lambda^j(\lambda\Lambda)^n$ by Cauchy.

Let $S_\alpha$ average all words in the operators with multiplicities $\alpha$. For every $W$ commuting with both $\pi(H_i)$ form the column

$$
Q_j(W)=\sum_\alpha S_\alpha W\pi(P_{j,\alpha}).
$$

 Operator factors act diagonally on columns. Order matters here. The sum converges absolutely since $r\lambda\Lambda=o(1)$, and differs from $W\pi(P_j(0))$ by at most $C\|W\|r\lambda\Lambda^{j+5}$. The commutative coefficient identity gives

$$
LQ_j(W)=W\pi(T^j)-
 \sum_{\alpha,k}(A_kS_\alpha-S_{\alpha+e_k})W\pi((P_{j,\alpha})_k).
$$

 At degree $n\ge1$ the difference of words has norm at most $n r^{n-1}\|K\|$, by inserting the leading letter into a uniformly random position of a uniformly random word and swapping adjacent letters. Hence degrees $n\ge2$ together cost at most $C\|W\| t r\lambda\Lambda^{j+5}$ by summing $2(n+1)$ terms per degree. Degree zero vanishes. The signed degree one term is

$$
\tfrac12 K W\pi(V_{21}-V_{12})
 =\lambda K W\pi(T^{j+1}+c_j)
 =\frac{\lambda K W}{j+1}\pi(T^{j+1}+F X_{j+1}),
$$

 using $\operatorname{tr}B=0$. Subtract $\lambda^2 K W\pi(X_{j+1})/(j+1)$ from $Q_j(W)$ to obtain $\widetilde Q_j(W)$. This cancels the $FX_{j+1}$ term and gives

<a id="equation-commutator-corrections-for-shifts-of-a-pair-a-symmetrized-substitution-with-one-leading-2"></a>

$$
\begin{aligned}
 L\widetilde Q_j(W)
 &=W\pi(T^j)+\lambda K W\pi(T^{j+1})/(j+1)
     +O(\|W\|t r\lambda\Lambda^{j+5}),\\
 \|\widetilde Q_j(W)-W\pi(P_j(0))\|
 &\le C\|W\|(1+t) r\lambda\Lambda^{j+5}.
 \end{aligned}
\tag{41.4.13}
$$

 In particular the new letters multiply on the left of $W$, which need not commute with either letter.

<a id="part-commutator-corrections-for-shifts-of-a-closing-the-recurrence"></a>

#### (iv) Closing the recurrence

Take $d=\lfloor\eta\log M/(4\log\Lambda)\rfloor$, $W_j=(-\lambda K)^j/j!$. Each $W_j$ commutes with the two required entries, and $\|W_j\|\le t^j/j!$. Use

$$
Y_*=\sum_{j=0}^{d-1}\widetilde Q_j(W_j)+\lambda W_d\pi(Z_d).
$$

 The first line of [(41.4.13)](#equation-commutator-corrections-for-shifts-of-a-pair-a-symmetrized-substitution-with-one-leading-2) telescopes, and the last column removes the large divisible part of $T^d$. In fact

$$
LY_*=I-W_d\pi(T^d-FZ_d)+O((1+t)e^t r\lambda\Lambda^{d+6}).
$$

 The second line of [(41.4.11)](#equation-commutator-corrections-for-shifts-of-a-pair-trace-identities-for-the-prescribed-inverse) bounds $\|T^d-FZ_d\|$ by $q C_\delta'{}^d+C\lambda\Lambda^{d+3}$, for a constant $C_\delta'\ge1$. Only the analytic difference is passed through $\pi$. For small enough $c_{\eta,\delta}$ we have $e C_\delta' t/d\le1/2$ eventually, so this contribution is at most $q2^{-d}+C e^t\lambda\Lambda^{d+3}=o(1)$. All the displayed accumulated errors are $o(1)$ because $\Lambda^{d+6}\le M^{\eta/4+o(1)}$, $r\lambda\le M^{-\eta}$ and $(1+t)e^t=M^{o(1)}$.

By [(41.4.12)](#equation-commutator-corrections-for-shifts-of-a-pair-a-symmetrized-substitution-with-one-leading) and [(41.4.13)](#equation-commutator-corrections-for-shifts-of-a-pair-a-symmetrized-substitution-with-one-leading-2) the norm of $Y_*$ is at most $\|g\|_\infty\sum_{j\ge0}(a t)^j/(j+1)!+o(1)$. Removing the initial term bounds its distance to $\pi(g)$ by the corresponding sum from $j=1$ plus $o(1)$. Right multiplication by $(LY_*)^{-1}$ proves [(41.4.10)](#equation-commutator-corrections-for-shifts-of-a-pair-statement) since $\|g\|_\infty\ge1$. For $t=o(1)$ this last adjustment costs $o(1)$ in norm.

The proof uses the trace-zero identity for pairs. It gives no sharpness claim for commutator growth and does not supply uniform inverses of the original $F$.

<a id="section-gaps-in-the-derivative-moments"></a>

## 41.5. Gaps in the derivative moments

A spectral gap in the tested moments can be removed from the degree ratio. In [Proposition 41.5.1](#proposition-division-with-prescribed-gaps-in-the-tested-moments) the loss grows exponentially with the number of gaps, independently of their lengths. Under $s\le1$, [Lemma 41.5.2](#lemma-cubic-splitting-and-one-test-for-a-union-of-gaps) uses one near-real slice budget and one polynomial supported on their union. Both the polynomial and column are chosen before the probability.

<a id="proposition-division-with-prescribed-gaps-in-the-tested-moments"></a>

### Proposition 41.5.1. Division with prescribed gaps in the tested moments

This result concerns actual rows, all finite lengths. Spectral gaps in a norming law can be removed from the degree ratio in delayed division. The cost below is exponential in the **number** of gaps, with base arbitrarily close to $s$ for one coordinate and $s^2$ for total degree. The length of a gap is free. The conclusion also applies to small moments with an explicit error.

<a id="part-division-with-prescribed-gaps-in-the-statement"></a>

#### (i) Statement

Fix $m,\delta$ and $F\in A^{1\times m}$ with $\delta\le |F|\le1$ throughout the closed bidisk. Work in one of two gradings. With $r=1$ use degree in $z$, allowing arbitrary disk-algebra coefficients in $w$. With $r=2$ use total degree. Write $I_a$ for the closed ideal of degrees at least $a$, including $I_0=A$. A band $[a,b)$ includes just the integer degrees from $a$ through $b-1$. Denote the corresponding spectral subspace for a union $U$ of bands by $A[U]$.

If $s=S_z<1$, use uniform inversion. Otherwise fix

$$
S>s^r,\qquad \gamma>1-\tfrac2\pi\arcsin(1/s).
$$

 Use arbitrary integer endpoints

$$
b_0=0< a_1<b_1\le a_2<b_2\le\cdots\le a_g<b_g\le a_{g+1}=N,
       \quad N\ge1 .
$$

 Allow $g=0$. Put $U=\bigcup_{i=1}^g[a_i,b_i)$ and

$$
L_i=1+\log(1+a_{i+1}/(1+b_i)),\quad 0\le i\le g .
$$

 Then there is an algebra identity

<a id="equation-division-with-prescribed-gaps-in-the-tested-statement"></a>

$$
\boxed{\quad
       1=FJ+P+Q,\qquad P\in A[U],\quad Q\in I_N,\qquad
       \|J\|\le C\sum_{i=0}^g S^i L_i^\gamma,\qquad
       \|P\|+\|Q\|\le C S^g .
       \quad}
\tag{41.5.1}
$$

 All unmarked norms are uniform. Constants depend only on $m,\delta,S,\gamma$. In particular the column bound is at most $C S^g \max_i L_i^\gamma$. The two endpoints of each removed band can be arbitrarily far apart.

For a torus probability $\sigma$ let $d_\sigma$ denote any bound in

$$
\left|\int F V\,d\sigma\right|
                       \le d_\sigma\|V\|_\infty\qquad(V\in A^m)
$$

 and let $\beta_\sigma(X)=\sup_{V\in X,\|V\|_\infty\le1}|\int V\,d\sigma|$. Then

<a id="equation-division-with-prescribed-gaps-in-the-tested-statement-2"></a>

$$
1\le C d_\sigma\sum_{i=0}^g S^i L_i^\gamma
                   + C S^g\{\beta_\sigma(A[U])+\beta_\sigma(I_N)\}.
\tag{41.5.2}
$$

 For [Proposition 31.1.4](cyclic-jets-and-extremal-polynomials.md#proposition-extremal-polynomials-and-the-number-of-active-rays) one may take $d_\sigma=1/L_p(F)$ and $N=p-1$, with zero last term, in either grading. For an exact norming law one may take $d_\sigma=1/C_F$. If every $Q\in I_N$ lifts through $F$ at norm at most $K\|Q\|$, the last $\beta_\sigma(I_N)$ is at most $K d_\sigma$. In particular take $N=6d(F)$ in total degree by [Proposition 31.4.3(iii)](cyclic-jets-and-extremal-polynomials.md#part-finite-resolution-for-algebra-rows-and-compact-convergence-for-one-fixed-parent), or $N=2d(F)$ in the one-coordinate case. Thus if all the moments on $U$ vanish on the relevant law, the actual full cost or grid cost is at most $C S^g\max_i L_i^\gamma$. For a polynomial parent of bidegree at most $d$, [(31.4.1)](cyclic-jets-and-extremal-polynomials.md#equation-a-sharp-quadratic-rate-for-the-cyclic-statement) also passes the grid conclusion at $p\ge40d$ to the full cost.

<a id="part-division-with-prescribed-gaps-in-the-uniform-cuts-and-their-ordered-differences"></a>

#### (ii) Uniform cuts and their ordered differences

Choose $s<t<S^{1/r}$, and use [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) on each coordinate $x$. For $a\ge1$ take

$$
x^a(1-v_a^x)=F G_a^x,\qquad v_a^x\in x^a A,\qquad
        \|v_a^x\|\le t,\qquad \|G_a^x\|\le C .
$$

 Let $u_a^x=(1-v_a^x)/(1-v_a^x/t^2)$. It has norm at most $t$, by checking the scalar circle of radius $t$. Its complement belongs to $x^a A$, and $x^a u_a^x$ lifts at bounded cost. Put $p_0=1$ and

$$
p_a=1-\prod_x u_a^x\quad (a\ge1)
$$

 with the product over just $z$ or over $z,w$ according to the grading. Then $p_a\in I_a,\ \|1-p_a\|\le t^r$.

For $a\ge1,\ l\ge0,\ V\in I_l$, we have

<a id="equation-division-with-prescribed-gaps-in-the-tested-uniform-cuts-and-their-ordered-differences"></a>

$$
V(1-p_a)=F X,\quad
     \|X\|\le C[1+\log(1+a/(l+1))]^\gamma\|V\|.
\tag{41.5.3}
$$

 For the first grading, factor $V=z^l V'$. If $l<a$, use [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) for $z^l$ up to $z^a$, then the lift of $z^a u_a^z$. If $l\ge a$, that lift by itself suffices. In total degree put $v=\lfloor l/3\rfloor$. When $v\ge1$ split $V=(I-V_{v,z})V+V_{v,z}V$, where $V_{v,z}=2\mathcal F_{2v}-\mathcal F_v$ denotes convolution in $z$, with $\widehat{\mathcal F_m}(j)=(1-|j|/m)_+$. The first part is divisible by $z^v$ and the second by $w^v$, with respective norm bounds $4\|V\|,3\|V\|$. Use the one-axis proof in each part and multiply by the unused factor. Since $v+1\ge(l+1)/3$, the estimate follows. If $v=0$ simply use the first coordinate at exponent zero. There is no claim that an arbitrary total-degree target is divisible by a single specified monomial.

For $0\le l\le a$ the difference $p_l-p_a$ consequently lifts at cost bounded by $C[1+\log(1+a/(l+1))]^\gamma$. Indeed use $p_l(1-p_a)-p_a(1-p_l)$ and [(41.5.3)](#equation-division-with-prescribed-gaps-in-the-tested-uniform-cuts-and-their-ordered-differences). The second term is zero if $l=0$, and otherwise costs a constant.

<a id="part-division-with-prescribed-gaps-in-the-passing-through-one-gap"></a>

#### (iii) Passing through one gap

Choose a fixed integer $R\ge2$ with $(R+1)t^r/(R-1)\le S$. At $[a,b)=[a_i,b_i)$, let $k=\lfloor b/2\rfloor,\ c=\lfloor k/R\rfloor$. If $c<a$, reset $c=a,\ E=0$ and skip the operation. Otherwise define the multiplier by convolution in the grading variable

$$
K=\frac{k\mathcal F_k-c\mathcal F_c}{k-c},
                       \qquad E=K*p_a .
$$

 For total degree rotate $z,w$ together. The kernel has mass one, degree below $k$, multiplier one through $c$, and first norm at most $(R+1)/(R-1)$. Thus

$$
E\in A[[a,k)],\quad p_a-E\in I_c,\quad
                         \|1-E\|\le S .
$$

 Here $A[[a,k)]$ means the subspace for that single half-open band. In both cases $c\ge a,\ c+1\ge b/(4R)$, and

<a id="equation-division-with-prescribed-gaps-in-the-tested-passing-through-one-gap"></a>

$$
p_a-E-(1-E)p_c
          =(p_a-E)(1-p_c)-p_c(1-p_a)=F Z,\qquad \|Z\|\le C.
\tag{41.5.4}
$$

 This follows by [(41.5.3)](#equation-division-with-prescribed-gaps-in-the-tested-uniform-cuts-and-their-ordered-differences), including the zero difference in the skipped case. The full cost of the passage is independent of $b/a$.

<a id="part-division-with-prescribed-gaps-in-the-assembly-and-checks"></a>

#### (iv) Assembly and checks

Start at $p_0=1$ with $T_0=1,\ c_0=0$. For $1\le i\le g$, move from $T_{i-1}p_{c_{i-1}}$ to $T_{i-1}p_{a_i}$ by [Proposition 41.5.1(ii)](#part-division-with-prescribed-gaps-in-the-uniform-cuts-and-their-ordered-differences), paying $C\|T_{i-1}\| L_{i-1}^\gamma$ in the column since $c_{i-1}+1\gtrsim_R b_{i-1}+1$. Apply [(41.5.4)](#equation-division-with-prescribed-gaps-in-the-tested-passing-through-one-gap) multiplied by $T_{i-1}$. Set

$$
P_i=T_{i-1}E_i,\qquad T_i=T_{i-1}(1-E_i).
$$

 The remaining target is $T_i p_{c_i}$. Inductively $\|T_i\|\le S^i$ and $T_{i-1}$ has degree below $a_i$, since after every stage $T_i$ has degree below $b_i$. Indeed at a non-skipped gap $a_i\le k/R$, so $a_i+k\le b_i$. This proves $P_i\in A[[a_i,b_i)]$. No later factor multiplies this discarded term. Finally pass from $c_g$ to $N$ by [Proposition 41.5.1(ii)](#part-division-with-prescribed-gaps-in-the-uniform-cuts-and-their-ordered-differences), leaving $Q=T_g p_N$. The discarded sum is exactly $P=1-T_g$, of norm at most $1+S^g$. This proves [(41.5.1)](#equation-division-with-prescribed-gaps-in-the-tested-statement) and integration proves [(41.5.2)](#equation-division-with-prescribed-gaps-in-the-tested-statement-2).

As a finite algebra check take $R=2$, endpoints $[1,20),[21,200),[222,230),[230,2000)$, skipping the third gap. In [(41.5.4)](#equation-division-with-prescribed-gaps-in-the-tested-passing-through-one-gap) take formal inputs $p_a$ with coefficients $\sin(17l+0.3)/(1+l)$ for $a\le l<b+3$ and $p_c$ with coefficients $\sin(1.7l+0.9)/(1+l)$ for $c\le l<2c+15$. Convolution of coefficient lists gave the discarded degrees at most $9,108,1107$ at the three nontrivial steps, with no leakage below their lower endpoints. The largest coefficient mismatch between the two expressions before $FZ$ after multiplication by $T_{i-1}$ was below $2\cdot10^{-17}$. The analytic lifts in the proof use the specified row cuts.

The bound is uniform if the number of gaps and the remaining ratios are bounded. A law occupying every scale still has the original loss. At $s=1$ the base can be arbitrarily close to one, but its constants are uncontrolled here. Under that equality hypothesis, the nearly real cuts in [Lemma 41.5.2](#lemma-cubic-splitting-and-one-test-for-a-union-of-gaps) allow a binary recursion for a list of errors on a single law.

<a id="lemma-cubic-splitting-and-one-test-for-a-union-of-gaps"></a>

### Lemma 41.5.2. Cubic splitting and one test for a union of gaps (conditional)

Conditional proof at $s=S_z\le1$. This is a quantitative improvement of [Proposition 41.5.1](#proposition-division-with-prescribed-gaps-in-the-tested-moments) in that branch. It works for total degree as well as a single axis. The cost now uses one near-real slice budget at a tolerance depending logarithmically on the number of gaps. All their errors are tested by **one polynomial in the removed bands**. The polynomial and column are chosen before the probability.

<a id="part-cubic-splitting-and-one-test-for-statement"></a>

#### (i) Statement

Use $F,m,\delta,I_l,A[U],N,g,[a_i,b_i),L_i$ and the two gradings of [Proposition 41.5.1](#proposition-division-with-prescribed-gaps-in-the-tested-moments). Assume $s\le1$ and write $\mathcal N(e)$ for [(3.5.58)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-budget-and-conclusion), namely one plus the infimum of the uniform column budget $K\ge1$ giving $1-FV\in zA$ with distance to $[0,1]$ at most $e$ on the closed bidisk. Use

$$
L=\max_{0\le i\le g} L_i,\qquad
       T=1+\log(2+g)+\log(1+\log L),\qquad
       B=\mathcal N(c/T)+1+\log T .
$$

 There are constants $c,C>0$ depending only on the row class and a polynomial in the grading variable $P\in A[U]$ with $\|1-P\|\le 2$, such that for every torus probability $\sigma$

<a id="equation-cubic-splitting-and-one-test-for-a-statement"></a>

$$
\boxed{\qquad
       1\le C\left( B d_\sigma+
                    \beta_\sigma(I_N)+\Re\int P\,d\sigma\right) .
       \qquad}
\tag{41.5.5}
$$

 Use any $d_\sigma$ as in [(41.5.2)](#equation-division-with-prescribed-gaps-in-the-tested-statement-2). The polynomial in the one-axis grading has disk-algebra coefficients in the other variable. One can prescribe $\|1-P\|\le1+\epsilon$ for fixed $\epsilon>0$, allowing constants to depend on that choice.

For example, take an actual grid law as in [Proposition 31.1.4](cyclic-jets-and-extremal-polynomials.md#proposition-extremal-polynomials-and-the-number-of-active-rays) with $N=p-1$. If the moments on the union vanish then $L_p(F)\le C B$. For the exact law with $N$ large enough for the uniform high-power lift of [Proposition 41.5.1(i)](#part-division-with-prescribed-gaps-in-the-statement), vanishing gives $C_F\le C B$. In either case the same bounds hold for $\beta_\sigma(A[U])$ smaller than a fixed constant depending only on the class, by $\|P\|\le3$. No error proportional to the number of gaps multiplies that last test. Without gaps the tolerance in [(41.5.5)](#equation-cubic-splitting-and-one-test-for-a-statement) has the triple logarithm of [Proposition 3.5.7](finite-budgets-and-relaxed-moments.md#proposition-binary-division-with-a-nearly-real-slice-budget) for large $N$.

<a id="part-cubic-splitting-and-one-test-for-scalar-inequality-for-the-split"></a>

#### (ii) Scalar inequality for the split

On $\Omega_e=\{p:\operatorname{dist}(p,[0,1])\le e\}$ for sufficiently small $e>0$, use the middle cutoff of [Proposition 3.5.7(iii)](finite-budgets-and-relaxed-moments.md#part-binary-division-with-a-nearly-real-scalar-functions-on-the-thin-neighborhood). In explicit form

$$
h=\exp(-1/(8e)),\qquad y=\exp((p-1/2)/(4e)),\qquad
 q(p)=\frac{y-h}{(1-h)(1+y)},\qquad
 R(p)=\frac{q(p)(1-q(p))}{p(1-p)} .
$$

 Thus $q(0)=0,\ q(1)=1$, and the functions including the removable values of $R$ are holomorphic in a neighborhood. For absolute $c_0,c_1>0,\ \eta=\exp(-c_0/e)$,

<a id="equation-cubic-splitting-and-one-test-for-a-scalar-inequality-for-the-split"></a>

$$
\begin{aligned}
 |1-q|+c_1 |q|,\quad |q|+c_1 |1-q|&\le1+C\eta ,\\
 |q|^2+|1-q|^2+c_1|R|&\le1+C\eta .
 \end{aligned}
\tag{41.5.6}
$$

 Indeed $q$ differs by $O(h)$ from $u=y/(1+y)$ and $|\arg y|\le1/4$. Hence $\Re(u\overline{1-u})\ge\cos(1/4)|u|\,|1-u|$. This gives the first line by taking the projection of $u+(1-u)$ on either of its summands. For the second, use

$$
|u|^2+|1-u|^2=1-2\Re(u\overline{1-u}).
$$

 When $1/4\le\Re p\le3/4$, $|R|\le16|q||1-q|$. To the left, $q(0)=0$ and the derivative along the segment from zero is $O(e^{-1}\exp(-1/(16e)))$. To the right use $1-q(1)=0$ and the derivative on the segment from one. Thus $|R|=O(\eta)$ in the two end regions, for example with $c_0=1/32$. This proves [(41.5.6)](#equation-cubic-splitting-and-one-test-for-a-scalar-inequality-for-the-split).

<a id="part-cubic-splitting-and-one-test-for-the-ideal-and-the-two-endpoints-of-an-interval"></a>

#### (iii) The ideal and the two endpoints of an interval

At every needed index $j\ge1$ choose a cut $p_j\in I_j$ valued in $\Omega_e$ so that

<a id="equation-cubic-splitting-and-one-test-for-a-the-ideal-and-the-two-endpoints"></a>

$$
V(1-p_j)=F X,\qquad \|X\|\le C B_e\|V\|,
 \qquad V\in I_l,\quad j\le2(l+1),\quad
 B_e=\mathcal N(c_2 e)+1+\log(1/e).
\tag{41.5.7}
$$

 For a single coordinate take $v_j^x\in x^j A,\ x^j(1-v_j^x)=F G_j^x$ from [(3.5.60)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-short-intervals-from) at $j,2j$, with tolerance $e/4$ and $\|G_j^x\|\le C B_e$. In either grading use $p_j=1-\prod_x(1-v_j^x)$ on the chosen axes. Its distance to the interval is at most $e$ by replacing the one or two factors by numbers in $[0,1]$. As in [Proposition 41.5.1(ii)](#part-division-with-prescribed-gaps-in-the-uniform-cuts-and-their-ordered-differences) split a total-order $l$ target at $\lfloor l/3\rfloor$. Each resulting axis exponent $v$ satisfies $j\le6(v+1)$. If $v<j$, first lift $x^v$ up to $x^j$ at a fixed bounded ratio and fixed slack by [(3.5.60)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-short-intervals-from), then apply the lift at $j$. If $v\ge j$ use the latter directly. This proves [(41.5.7)](#equation-cubic-splitting-and-one-test-for-a-the-ideal-and-the-two-endpoints), including the exponent-zero cases.

Put $q_j=q(p_j)$ and $q_0=1$. Then $q_j\in I_j$ since $q(0)=0$, and $1-q_j$ may replace $1-p_j$ in [(41.5.7)](#equation-cubic-splitting-and-one-test-for-a-the-ideal-and-the-two-endpoints) by the bounded quotient $(1-q(p))/(1-p)$, using the same derivative estimate near one. Take a fixed lift

$$
F Z_j=p_j(1-p_j),\qquad \|Z_j\|\le C B_e .
$$

 For any indices $i<j<b$ the targets $D_{i,b}=q_i(1-q_b)$ obey

<a id="equation-cubic-splitting-and-one-test-for-a-the-ideal-and-the-two-endpoints-2"></a>

$$
\begin{aligned}
 D_{i,b}={}&(1-q_b)(1-q_j)^2 D_{i,j}
       +q_i q_j^2 D_{j,b}
       + F\big(3 q_i(1-q_b)R(p_j) Z_j\big).
 \end{aligned}
\tag{41.5.8}
$$

 This follows from $1=(1-q_j)^3+q_j^3+3q_j(1-q_j)$. The sum of absolute values of the two child coefficients plus $c_3$ times the norm of the correction column divided by $B_e$ is at most $1+C\eta$, pointwise, by [(41.5.6)](#equation-cubic-splitting-and-one-test-for-a-scalar-inequality-for-the-split) and a fixed sufficiently small $c_3>0$. Both endpoints are retained in this identity. No pole in either coordinate is used.

Use any ordered list from 0 to $N$ with $l_*$ adjacent pairs. Apply [(41.5.8)](#equation-cubic-splitting-and-one-test-for-a-the-ideal-and-the-two-endpoints-2) at a middle list index in each interval. If each leaf admits $D_{i,b}=FJ_{i,b}+Y_{i,b}$ with $\|J_{i,b}\|\le C B_e$, then

<a id="equation-cubic-splitting-and-one-test-for-a-the-ideal-and-the-two-endpoints-3"></a>

$$
1-q_N=FJ+\sum_{\rm leaves} W_{i,b}Y_{i,b},\qquad
  \frac{\|J\|}{B_e}+\left\|\sum_{\rm leaves}|W_{i,b}|\right\|
                 \le C\exp(C\eta\log(2l_*)).
\tag{41.5.9}
$$

 Indeed take products of the child coefficients for the $W$'s. For the column bound take a starting bound $C_* B_e$ dominating both the leaf bounds and $B_e/c_3$, and induct pointwise, multiplying that bound by $1+C\eta$ per depth. The depth is at most $\lceil\log_2 l_*\rceil$. This accounts for all internal corrections without summing one full budget per level.

<a id="part-cubic-splitting-and-one-test-for-the-gap-leaves-and-one-bounded-test"></a>

#### (iv) The gap leaves and one bounded test

Fix a small absolute parameter $\tau>0$, to be decreased below. Take an integer $R_0=\lceil (g+1)/\tau\rceil$, at least two. At each gap put $k_i=\lfloor b_i/2\rfloor,\ c_i=\lfloor k_i/R_0\rfloor$. If $c_i\le a_i$, set $c_i=a_i$, $E_i=0$ and give this gap no special leaf. Otherwise make $[a_i,c_i]$ a single leaf, and set

$$
E_i=\frac{k_i\mathcal F_{k_i}-c_i\mathcal F_{c_i}}
                         {k_i-c_i}* q_{a_i}.
$$

 This has degrees in $[a_i,k_i)$, and $q_{a_i}-E_i\in I_{c_i}$. Thus

$$
D_{a_i,c_i}=FJ_{a_i,c_i}+ E_i(1-q_{c_i}),
                   \qquad\|J_{a_i,c_i}\|\le C B_e
$$

 by [(41.5.7)](#equation-cubic-splitting-and-one-test-for-a-the-ideal-and-the-two-endpoints). Fill the intervals from $c_i$ to $a_{i+1}$, with $c_0=0$, by doubling, starting from zero with 1 and stopping without overshoot. Ignore pairs of equal endpoints. At all these leaves [(41.5.7)](#equation-cubic-splitting-and-one-test-for-a-the-ideal-and-the-two-endpoints) gives $Y_{i,b}=0$ and the required column bound. Since $c_i+1\ge b_i/(4R_0)$,

$$
l_*\le C(g+1)(L+\log(2R_0)).
$$

 Now choose $e=c_4/T$ with $c_4$ sufficiently small depending on $\tau$. Then $\eta(g+1)\le\tau$ and $\eta\log(2 l_*)\le1$, using the definition of $T$. Thus $B_e\le C B$ with $c$ in [Lemma 41.5.2(i)](#part-cubic-splitting-and-one-test-for-statement) suitably small. By [(41.5.9)](#equation-cubic-splitting-and-one-test-for-a-the-ideal-and-the-two-endpoints-3)

<a id="equation-cubic-splitting-and-one-test-for-a-the-gap-leaves-and-one-bounded"></a>

$$
1=FJ+q_N+Y,\quad \|J\|\le C B,\quad
                     |Y|\le C\max_i |E_i|.
\tag{41.5.10}
$$

 For $g=0$ the maximum is interpreted as zero.

Every kernel defining $E_i$ has mass one and first norm at most $1+2/(R_0-1)$. Using its absolute value and [(41.5.6)](#equation-cubic-splitting-and-one-test-for-a-scalar-inequality-for-the-split) yields

$$
|1-E_i|+c_1 |E_i|\le1+C(\eta+R_0^{-1}).
$$

 Consequently

<a id="equation-cubic-splitting-and-one-test-for-a-the-gap-leaves-and-one-bounded-2"></a>

$$
P=1-\prod_{i=1}^g(1-E_i),\qquad
       \|1-P\|\le 1+C\tau,\quad
       c_1\max_i |E_i|\le\Re P+C\tau .
\tag{41.5.11}
$$

 For the last inequality bound one factor by the preceding estimate and all others by $1+C(\eta+R_0^{-1})$, and use $1-|\prod(1-E_i)|\le\Re P$. The product has the spectral property of [Proposition 41.5.1(iv)](#part-division-with-prescribed-gaps-in-the-assembly-and-checks). Indeed $P=\sum_i E_i\prod_{j<i}(1-E_j)$, and the preceding product has degree below $a_i$, so each summand is supported within the indicated original gap. Now integrate [(41.5.10)](#equation-cubic-splitting-and-one-test-for-a-the-gap-leaves-and-one-bounded) and apply [(41.5.11)](#equation-cubic-splitting-and-one-test-for-a-the-gap-leaves-and-one-bounded-2). The constants multiplying $\tau$ in that application are absolute, since the sum of leaf weights in [(41.5.9)](#equation-cubic-splitting-and-one-test-for-a-the-ideal-and-the-two-endpoints-3) is uniformly bounded and $\|1-q_j\|\le1+C\eta$. Choose $\tau$ so that this constant error is below $1/2$, and also so that the prescribed norm tolerance in [Lemma 41.5.2(i)](#part-cubic-splitting-and-one-test-for-statement) holds. After absorption the three terms on the right of [(41.5.5)](#equation-cubic-splitting-and-one-test-for-a-statement) have positive coefficients $C_1,C_2,C_3$. Set $C=\max C_i$ and use $(C_3/C)P$ as the polynomial of [(41.5.5)](#equation-cubic-splitting-and-one-test-for-a-statement). This preserves the spectral and norm conditions by convexity and does not require a sign for the integral. This proves [(41.5.5)](#equation-cubic-splitting-and-one-test-for-a-statement).

<a id="part-cubic-splitting-and-one-test-for-tests-and-remaining-issue"></a>

#### (v) Tests and remaining issue

For a scalar arithmetic check use $p=i/1000+\mathrm{i}\,j e/10$ with integer $-10\le i\le1010,\ -10\le j\le10$ inside $\Omega_e$. For $e=0.04,0.02,0.01,0.005,0.0025$, evaluate the explicit formulas with $R$ at the endpoints given by $h/(4e(1-h^2))$. The cubic identity had error below $8\cdot10^{-16}$. The maximum of $|q|^2+|1-q|^2+|R|/20-1$ decreased from $0.02075$ or less at the first tolerance to below $4\cdot10^{-11}$ at the fourth. The analytic estimates in [Lemma 41.5.2(ii)](#part-cubic-splitting-and-one-test-for-scalar-inequality-for-the-split) account for intermediate points and the limit.

The conditional estimate still allows divergence through $\mathcal N(c/T)$, even for a highly sparse union. Also, the polynomial $P$ need not have small expectation on an unrestricted norming law. The sector estimate cannot just be made exact on an open neighborhood, since $|1-q|\le1,\ q(0)=0$ there would force constancy. A further test is whether the dependence on the number of gaps can be reduced using the common row instead of treating the cut values as free scalar parameters.

---

[Previous · Harmonic metrics and kernel projections](harmonic-metrics-and-kernel-projections.md) | [Next · Open problems](open-problems.md)
