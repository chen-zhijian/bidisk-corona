# Chapter 25. Stopped histories and physical laws

[The bidisk corona problem](../README.md) · Volume V. Frequency geometry and ordered tests

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/fourier-geometry.html#chapter-stopped-histories-and-physical-laws) · [PDF](../books/fourier-geometry.pdf#page=294) · [LaTeX](../books/fourier-geometry.tex) · [Bibliography](../references.md)

A stopped observation records only the part of a history visible when a prescribed threshold is first reached. In a hypothetical failure model these observations constrain the distribution of the energy of an adjoint row. Results obtained under the non-strict slice bound concern the equality case. Several graph constructions require only failure.

- [§25.1 Labels, predictions and adaptive intervals](#section-labels-predictions-and-adaptive-intervals)
- [§25.2 Projection intervals and stopped coordinates](#section-projection-intervals-and-stopped-coordinates)
- [§25.3 Marked graphs and the cost of additional samples](#section-marked-graphs-and-the-cost-of-additional-samples)
- [§25.4 All-scale comparison and stopped pairs](#section-all-scale-comparison-and-stopped-pairs)
- [§25.5 The Volterra limit and analytic label kernels](#section-the-volterra-limit-and-analytic-label-kernels)

<a id="section-labels-predictions-and-adaptive-intervals"></a>

## 25.1. Labels, predictions and adaptive intervals

Ordering samples from a single fiber produces a label and a family of projections indexed by intervals of labels. Conditional mean errors, prediction errors from one coordinate and adjoint energy are distinct quantities. Keeping them separate permits changes in the law of a label while retaining the same row.

<a id="proposition-splitting-a-given-singular-test-along-an-adaptive-list"></a>

### Proposition 25.1.1. Splitting a given singular test along an adaptive list (conditional)

Use [Proposition 36.1.1](normal-actions-at-the-slice-threshold.md#proposition-frequency-projections-on-approximate-null-vectors) and [Proposition 36.1.2](normal-actions-at-the-slice-threshold.md#proposition-scalar-localization-on-the-limiting-null-space), with [(36.1.1)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests)–[(36.1.15)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-the-remaining-operator-derivative-and-a) and [(36.1.16)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate)–[(36.1.23)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-radial-dilations-of-the-original-row) as there. **Assume $S_z\le1$** at the length and lower gap of the original rows $F_j$. A nonzero limiting singular space requires failure. This argument does not establish that hypothesis or rule out failure.

<a id="part-splitting-a-given-singular-test-along-a-partition-in-the-derivative-model"></a>

#### (i) A partition in the derivative model

Let $p=z,w,zw$. A sequence of observations consists of finite disk algebra rows $b$, of variable length and supremum norm at most one. For given $0<\eta<1$, choose a finite measurable partition $E_\lambda$ of the disk with values $c_\lambda=b(v_\lambda)$, $v_\lambda\in\mathbb D$, so that

$$
\|b(t)-c_\lambda\|\le\eta\quad(t\in E_\lambda).
$$

 The partition can be chosen so that for **all** choices of signs the signed indicator $\sum_\lambda \pm{\bf1}_{E_\lambda}$ agrees off boxes of bounded packing with a smooth function satisfying [(36.1.16)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate), uniformly at this tolerance. Indeed take the labeling of the Whitney rectangles in [§18.5(ix)](selection-composition-and-retractions.md#subsection-changing-local-solutions-the-pointwise-bound-stays-fixed) before smoothing. The nonexceptional rectangles of a single stopping label have values uniformly close to its reference mean, and the exceptional rectangles have fixed further subdivisions. Use the edge and exceptional-box count of [(36.1.16)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate)–[(36.1.20)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-from-the-projected-derivative-to-a) with the Hilbert estimates [(18.5.11)](selection-composition-and-retractions.md#equation-changing-local-solutions-the-pointwise-bound-stays-fixed-3)–[(18.5.13)](selection-composition-and-retractions.md#equation-changing-local-solutions-stopping-intervals-and-exceptional-boxes-2) there in [§18.5](selection-composition-and-retractions.md#section-changing-local-solutions). Include the compact part by a fixed fine subdivision. Change labels arbitrarily on shared boundaries subject to the same oscillation bound. At smaller tolerance first choose actual values on nonempty labels, then merge labels by a finite net in their bounded finite-dimensional range, choosing a fresh representative from each merged set and allowing for the resulting increase in diameter. Smoothing the signs by the original local averaging still gives the claimed bounds. The counts do not depend on the size of the net.

Define the contraction $B:\mathcal H\to\bigoplus_\lambda\mathcal H$, in the Wold model for this $p$, by

$$
B_\lambda X=J^{-1}(0,\Pi({\bf1}_{E_\lambda}X')),\qquad
 BX=(B_\lambda X)_\lambda .
$$

 With $x$ satisfying [(36.1.1)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests) we claim

<a id="equation-splitting-a-given-singular-test-along-an-a-partition-in-the-derivative-model"></a>

$$
\sum_\lambda\|J B_\lambda X-(0,{\bf1}_{E_\lambda}X')\|^2=o(1),
 \qquad \|Bx\|^2=\|x\|^2+o(1).
\tag{25.1.1}
$$

 For any scalar bidisk algebra contractions $g$, write $T_g=M_g^*$ and let a superscript $\oplus$ denote repetition. Then

<a id="equation-splitting-a-given-singular-test-along-an-a-partition-in-the-derivative-model-2"></a>

$$
\|B T_gx-T_g^\oplus Bx\|=o(1),\qquad
 \|B^* T_g^\oplus y-T_g B^*y\|=o(1)
\tag{25.1.2}
$$

 whenever $\sum_\lambda\|y_\lambda\|^2\le1$ and $\sum_\lambda\|T_F y_\lambda\|^2=o(1)$, where $T_F$ is the column of row adjoints. In particular $B,B^*$ both preserve the limiting singular spaces and $B$ is an isometry there. These statements also hold componentwise for prior direct sums with partitions, coordinates and scalar multipliers chosen separately per prior component. In [(25.1.2)](#equation-splitting-a-given-singular-test-along-an-a-partition-in-the-derivative-model-2) the multipliers on new children repeat the parent multiplier.

To see this, [(36.1.17)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-2), [(36.1.20)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-from-the-projected-derivative-to-a) hold for every signed indicator as above, by discarding the bounded packing family on both $X$ and $T_gX$. Use [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3) and the Carleson packing conclusion of [Lemma 2.7.2](duality-and-the-slice-norm.md#lemma-what-the-slice-estimate-forces) for these singular vectors. Take independent signs $\epsilon_\lambda$ and write $V_\epsilon=\sum\epsilon_\lambda B_\lambda$. Then $V_\epsilon$ is selfadjoint by orthogonal compression, and [(25.1.1)](#equation-splitting-a-given-singular-test-along-an-a-partition-in-the-derivative-model) and the first part of [(25.1.2)](#equation-splitting-a-given-singular-test-along-an-a-partition-in-the-derivative-model-2) follow by averaging squares. For the second assertion use

$$
B^*y=\mathbb E_\epsilon V_\epsilon\sum_\lambda\epsilon_\lambda y_\lambda.
$$

 The two expected squared norms, for the signed input and for its adjoint error, are respectively bounded and $o(1)$. Uniformity follows by the same good and bad component argument as in [(36.1.21)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-a-one-coordinate-degree-bound-on). In detail, at arbitrary tolerance $\xi$ the commutator on unit inputs has norm at most $\xi$ for sufficiently small adjoint error along the sequence, uniformly over admissible signs and multipliers. The remaining signed inputs, where the error exceeds that fixed threshold times the norm, have expected squared norm $o(1)$. This also proves the prior direct sum assertion with no dependence on the number of components. Applying [(25.1.2)](#equation-splitting-a-given-singular-test-along-an-a-partition-in-the-derivative-model-2) to each entry of $F$ gives preservation of singularity in both directions. All limits here first fix $\eta$.

By [(36.1.9)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3) for disk rows and [(25.1.1)](#equation-splitting-a-given-singular-test-along-an-a-partition-in-the-derivative-model),

<a id="equation-splitting-a-given-singular-test-along-an-a-partition-in-the-derivative-model-3"></a>

$$
\left(\sum_\lambda
   \|T_{b(p)}(Bx)_\lambda-c_\lambda^*\otimes(Bx)_\lambda\|^2\right)^{1/2}
 \le\eta\|x\|+o(1).
\tag{25.1.3}
$$

 Indeed [(36.1.9)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3) applies in total squared norm to the new components, uniformly in row length. The pointwise difference on each derivative piece costs at most $\eta$, and the derivative projection errors have already been summed in [(25.1.1)](#equation-splitting-a-given-singular-test-along-an-a-partition-in-the-derivative-model).

<a id="part-splitting-a-given-singular-test-along-retention-of-earlier-observations"></a>

#### (ii) Retention of earlier observations

The forward intertwining in [(25.1.2)](#equation-splitting-a-given-singular-test-along-an-a-partition-in-the-derivative-model-2) is also uniform when $T_g$ is the adjoint of a **row** of arbitrary length and norm at most one, and $B$ on its output acts componentwise. First use [(36.1.18)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-3)–[(36.1.19)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-4) with an arbitrary unit column $f$ of matching size. Then $D_g$ has the bound [(36.1.7)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all), the vector $Y=T_gX$ is collectively singular by adjoint commutation, and its packing energy and compact terms remain small by the direct sum argument. All the integrals in [(36.1.19)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-4) use only Euclidean Cauchy–Schwarz and the norm bound for $f$. Thus [(36.1.17)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-2) holds for the row. The discarded packing sets cost $o(1)$ on $Y$ in total, and averaging signs gives the result. In particular the estimate is valid for each preceding observation row repeated across its descendants.

Compose $d$ such splittings, using any chosen one of the three coordinates and any disk observation at each node, depending on the previous labels. For fixed $d,\eta$ the total map $B_{\rm tree}$ has [(25.1.1)](#equation-splitting-a-given-singular-test-along-an-a-partition-in-the-derivative-model) in the norm sense and both intertwinings in [(25.1.2)](#equation-splitting-a-given-singular-test-along-an-a-partition-in-the-derivative-model-2) for repeated scalar multipliers. For the terminal vector $y=B_{\rm tree}x$ one has

<a id="equation-splitting-a-given-singular-test-along-an-retention-of-earlier-observations"></a>

$$
\left(\sum_{\lambda}
  \sum_{i=1}^d
  \|T_{b_{i,\lambda}(p_{i,\lambda})}y_\lambda
                -c_{i,\lambda}^*\otimes y_\lambda\|^2\right)^{1/2}
 \le \sqrt d\,\eta\|x\|+o(1).
\tag{25.1.4}
$$

 Here $\lambda$ now denotes a leaf, and the label at a step is repeated on all its descendants. At later steps each error in [(25.1.3)](#equation-splitting-a-given-singular-test-along-an-a-partition-in-the-derivative-model-3) is carried forward by contractions up to $o(1)$ by the row intertwining. The estimate also preserves all repeated scalar adjoint inner products on the limiting singular space, since the overall isometry intertwines on that space. Where the constant term of an observation is a vector, the splitting commutes exactly with tensoring by that vector.

If all $p_i$ are either $z$ or $w$, there exist points $(s_\lambda,t_\lambda)$ of the open bidisk with

<a id="equation-splitting-a-given-singular-test-along-an-retention-of-earlier-observations-2"></a>

$$
\sum_\lambda\|y_\lambda\|^2
   \sum_{i=1}^d
   \|b_{i,\lambda}(p_{i,\lambda}(s_\lambda,t_\lambda))
                         -c_{i,\lambda}\|^2
 \le (d+1)\eta^2\|x\|^2+o(1).
\tag{25.1.5}
$$

 For a leaf, stack the observation errors involving $z$ into one row of norm at most $2\sqrt d$, and likewise for $w$. Apply [(36.1.10)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4) to these rows, including empty groups with the zero convention, in total across all leaves. The cost for each group dominates its pointwise squared infimum times the squared leaf norm up to errors summing to $o(1)$. Choose both coordinates separately to within $\eta^2/2$ of their respective squared infima. No assertion about joint realization for three dependent coordinates is needed for [(25.1.5)](#equation-splitting-a-given-singular-test-along-an-retention-of-earlier-observations-2).

<a id="part-splitting-a-given-singular-test-along-consequences-for-successively-evaluated-operators"></a>

#### (iii) Consequences for successively evaluated operators

Use [(19.1.5)](adaptive-disk-observations.md#equation-an-auxiliary-disk-and-finite-lists-of-alternative-proof-of-a-known-application), now with $p_i$ chosen from $z,w,zw$ and disk algebra matrix contractions of arbitrary varying dimensions. Then on the singular space $\mathcal K$ in [(36.1.21)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-a-one-coordinate-degree-bound-on) **every scalar action obtained by a uniformly bounded number of these operations is central** in the $C^*$-algebra generated by all scalar bidisk actions. Finite sums with uniformly bounded scalar coefficients and fixed bounds on their lengths are included.

Indeed use [(25.1.4)](#equation-splitting-a-given-singular-test-along-an-retention-of-earlier-observations), with the next observation chosen as the next matrix applied to the selected vector at the preceding stage. For a product $a$ let $a_\lambda^0$ be the final frozen scalar. Telescoping as in [(19.1.5)](adaptive-disk-observations.md#equation-an-auxiliary-disk-and-finite-lists-of-alternative-proof-of-a-known-application) writes $a-a_\lambda^0$ as a sum of bounded analytic columns paired against the observation error rows on this leaf. Taking adjoints gives

<a id="equation-splitting-a-given-singular-test-along-an-consequences-for-successively-evaluated-operators"></a>

$$
\|B_{\rm tree}\pi(a)x-
     \operatorname{diag}(\bar a_\lambda^0) B_{\rm tree}x\|
 \le C\eta\|x\|
\tag{25.1.6}
$$

 on the ultraproduct, using the forward intertwining and [(25.1.4)](#equation-splitting-a-given-singular-test-along-an-retention-of-earlier-observations). Both intertwinings imply that $B_{\rm tree}^*\operatorname{diag}(\bar a_\lambda^0) B_{\rm tree}$ commutes on $\mathcal K$ with every $\pi(g)$ and every $\pi(g)^*$. Use the Hilbert space adjoints of the restricted intertwiners, which is legitimate by preservation in both directions. Since $B_{\rm tree}$ is isometric there, [(25.1.6)](#equation-splitting-a-given-singular-test-along-an-consequences-for-successively-evaluated-operators) and $\eta\downarrow0$ prove the assertion. No limit of the actual partitions is needed.

For a fixed-length row of such expressions using **only $z,w$**, a pointwise lower bound $\delta'$ is retained with the **same constant** on the limiting singular space. Take all products in a single tree. By [(25.1.5)](#equation-splitting-a-given-singular-test-along-an-retention-of-earlier-observations-2) and ordinary pointwise telescoping, the diagonal constants in [(25.1.6)](#equation-splitting-a-given-singular-test-along-an-consequences-for-successively-evaluated-operators) may be replaced at cost $O(\eta)\|x\|$ by actual joint values at $(s_\lambda,t_\lambda)$. The choice may depend on the input. Apply the pointwise gap and decrease $\eta$. The proof works for vector outputs of varying dimension as well when a uniformly bounded number of operator products start at vectors and end at vectors, by the row intertwining and the same telescoping.

The first two sections allow arbitrary fixed finite adaptive branching depth, with no bound on the number of labels. Uniformity in unrestricted depth and a way to treat general bidisk rows remain missing. This is a conditional localization of the **given** singular test. It is separate from the unconditional existence of some tests in [(19.1.4)](adaptive-disk-observations.md#equation-an-auxiliary-disk-and-finite-lists-of-tests-preserving-finite-lists-2).

<a id="proposition-entropy-factorization-of-the-unrestricted-weights"></a>

### Proposition 25.1.2. Entropy factorization of the unrestricted weights

All statements in [Proposition 25.1.2(i)](#part-entropy-factorization-of-the-unrestricted-weights-worst-error-at-a-fixed-budget)–[Proposition 25.1.2(iv)](#part-entropy-factorization-of-the-unrestricted-weights-exact-splitting-on-a-semigroup-curve) are unconditional. Use normalized Haar measure $m_2$ on the two-torus and $m_1$ on the circle, and the notation of [§11.1](semigroup-curves-and-concentrated-measures.md#section-reduction-to-moving-fibers). In particular $A=A(\mathbb D^2)$, the parent has fixed length and $\delta\le |F|\le1$ on the entire closed bidisk, and $b_K(F,\lambda)$ is the second norm error for 1 with column budget $K$ in the same law.

Use the following two classes of strictly positive trigonometric polynomial densities of mean one:

$$
\mathscr P=\{p:p\,dm_2\in\mathcal P_z\},\qquad
 \mathscr Q=\{q:q=1+\Re(zG),\ G\text{ an analytic polynomial}\}.
$$

 The nonconstant Fourier supports allowed in these classes are complementary. For every pair the product $pq$ still has mean one. Equivalently, every translate of one factor has integral one against every translate of the other.

<a id="part-entropy-factorization-of-the-unrestricted-weights-worst-error-at-a-fixed-budget"></a>

#### (i) Worst error at a fixed budget

For **every fixed** $F$ and $0<K<\infty$,

<a id="equation-entropy-factorization-of-the-unrestricted-weights-worst-error-at-a-fixed-budget"></a>

$$
\boxed{\qquad
       \sup_{\lambda\ {\rm probability}} b_K(F,\lambda)
           =\sup_{p\in\mathscr P,\ q\in\mathscr Q}
                                     b_K(F,pq\,dm_2).
             \qquad}
\tag{25.1.7}
$$

 All probabilities on the distinguished boundary occur on the left. The same assertion holds with the point moment in place of the slice moment and $zG$ replaced by any analytic polynomial with value zero at the origin. It holds also with the product moment and $zwG$ instead of $zG$. The right side needs no upper bound on either degree. The suprema at a given budget, including the one over the parents, can be tested on the curves in [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice) with inherited density $pq$. One may demand that $p,q,pq$ all satisfy the degree and size envelopes of that theorem for any one divergent envelope. Only $p$ is required to have the chosen moments.

It follows that uniform full corona division for this length and gap is equivalent to **one** $K<\infty$ with $\sup_{F,p,q} b_K(F,pq\,dm_2)<1$. Indeed for all probabilities the same bound, with a little slack and a small penalty on the quadratic cost, gives one pointwise estimate by finite-cover convex minimax as in [Proposition 11.4.10(ii)](semigroup-curves-and-concentrated-measures.md#part-local-laurent-budgets-on-the-semigroup-a-curve-test-resistant-to-the-initial-shifts). The penalty bounds the column and the strict error gives a uniform inverse. The converse follows by direct use of a uniform inverse. In particular the additional factor $q$ measures one difference between [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) and full inversion. Testing only $q=1$ at all tolerances gives $B_z=0$.

<a id="part-entropy-factorization-of-the-unrestricted-weights-approximating-any-positive-density"></a>

#### (ii) Approximating any positive density

Let $d\lambda=a\,dm_2$, $a$ strictly positive and continuous, $\int a=1$. Let $V_j$ be the real parts of polynomials in $z A$ of degrees at most $j$ in each variable. Maximize

$$
L(q)=\int\log q\,d\lambda
                    \quad (q\ge0,\ q-1\in V_j).
$$

 The feasible set is compact since the Fourier coefficients are bounded by the mean one, and the objective is upper semicontinuous by truncating the logarithm from below. There is a unique maximizer $q_j$, by strict concavity. It is strictly positive. Indeed a zero would give $\int 1/q_j\,d\lambda=\infty$, since at the minimum $q_j$ is bounded above by a constant times the square of the distance, and the real dimension is two. The right derivative toward 1 is then positive infinite by Fatou applied to the difference quotients, bounded below by $\log(1-t)/t$ for a fraction $0<t<1/2$. The optimum is finite since 1 is feasible. Stationarity gives

<a id="equation-entropy-factorization-of-the-unrestricted-weights-approximating-any-positive-density"></a>

$$
d\nu_j=d\lambda/q_j,\qquad
        \int v\,d\nu_j=0\quad(v\in V_j),\qquad \nu_j(\mathbb T^2)=1.
\tag{25.1.8}
$$

 The mass follows by taking $v=q_j-1$. Write $L_j=L(q_j)$; these values increase from at least zero and are bounded by $\int a\log a\,dm_2$ by Jensen on $q_j/a$. Let $L_\infty$ be their limit. Any weak cluster point $\nu$ of $\nu_j$ belongs to $\mathcal P_z$ by the moments. At every $k\le j$, $q_k\nu_j$ is a probability and

$$
\int\log\frac{d\lambda}{d(q_k\nu_j)}\,d\lambda=L_j-L_k .
$$

 For two probability densities $f,g$ the integral of $(\sqrt f-\sqrt g)^2$ is bounded by $\int f\log(f/g)$ by $-\log t\ge1-t$ on $t=\sqrt{g/f}$. Hence their full variation norm difference is at most twice the square root of this entropy by Cauchy–Schwarz. Take the subsequence limit at fixed $k$, using lower semicontinuity of the variation norm:

<a id="equation-entropy-factorization-of-the-unrestricted-weights-approximating-any-positive-density-2"></a>

$$
\|\lambda-q_k\nu\|_{\rm TV}
                          \le 2\sqrt{L_\infty-L_k}.
\tag{25.1.9}
$$

 The **same** law $\nu$ works for all $k$. In particular $\nu$ dominates $\lambda$ in the sense of absolute continuity. Also $q_k$ converges in $L^1(\nu)$ to $d\lambda/d\nu$. This proves uniqueness of the absolutely continuous part of any weak limit once this derivative is identified by the common sequence $q_k$ almost everywhere for $m_2$. No uniqueness of a possible singular remainder is needed.

For fixed $k$ smooth $\nu$ by a product Fejér kernel and add a vanishing Haar mixture to get $p\in\mathscr P$. The smoothed measures $q_k p\,dm_2$ have limiting distance from $\lambda$ at most the right side of [(25.1.9)](#equation-entropy-factorization-of-the-unrestricted-weights-approximating-any-positive-density-2). Indeed multiplying by fixed $q_k$ commutes with smoothing up to $o(1)$ in variation by uniform continuity, convolution contracts variation, and smoothing $\lambda$ converges in variation. Thus we have sequences $p_k\in\mathscr P$, $q_k\in\mathscr Q$ with

<a id="equation-entropy-factorization-of-the-unrestricted-weights-approximating-any-positive-density-3"></a>

$$
p_k q_k\longrightarrow a
                             \quad\text{in }L^1(m_2).
\tag{25.1.10}
$$

 The argument with the two other moment ideals in [Proposition 25.1.2(i)](#part-entropy-factorization-of-the-unrestricted-weights-worst-error-at-a-fixed-budget) is identical since their polynomials are dense and have mean zero. A convergence rate independent of $a$ has not been proved.

<a id="part-entropy-factorization-of-the-unrestricted-weights-the-fixed-budget-passage"></a>

#### (iii) The fixed-budget passage

For arbitrary probability $\lambda$ one first reduces to strictly positive continuous densities by the rotation argument in the proof of [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice). Rotating the competitors back, averaging, and using uniform continuity of the fixed row gives $b_K(F,\lambda)\le b_K(F,\lambda_{\rm smooth})+o(1)$. We give the next step separately since variation convergence of the weights alone need not bound the competing columns in a common Hardy space.

Fix $0<\eta<1$ and use the approximants of [(25.1.10)](#equation-entropy-factorization-of-the-unrestricted-weights-approximating-any-positive-density-3). Take

$$
b_k=((1-\eta)p_k+\eta)((1-\eta)q_k+\eta).
$$

 These are products of the required form, $b_k\ge\eta^2,\ b_k\ge(1-\eta)^2p_kq_k$. If the right side of [(25.1.7)](#equation-entropy-factorization-of-the-unrestricted-weights-worst-error-at-a-fixed-budget) is $B$, take columns $G_k$ of quadratic budget $K$ and error at most $B+1/k$ for these laws. They are bounded in ordinary $H^2(m_2)^m$ by $K/\eta$; take a weakly convergent subsequence with limit $G$ in this space. Set $r_k=\min(a,p_kq_k)$. Multiplication by $\sqrt{r_k}$ converges strongly on $L^2(m_2)$ to multiplication by $\sqrt a$ by [(25.1.10)](#equation-entropy-factorization-of-the-unrestricted-weights-approximating-any-positive-density-3) and boundedness by $\sqrt{\|a\|_\infty}$, first testing on bounded functions. Therefore weak lower semicontinuity of norms gives

$$
\|G\|_\lambda\le K/(1-\eta),\qquad
                       \|1-FG\|_\lambda\le B/(1-\eta).
$$

 Indeed apply the strong convergence to the **test** vectors in the dual pairings with the bounded weakly convergent columns and residuals. Use $(1-\eta)G$, whose error is at most $B+\eta$. Polynomials are dense here since $a$ is bounded above and below, with a final rescaling for the budget if needed. Send $\eta\downarrow0$. This proves [(25.1.7)](#equation-entropy-factorization-of-the-unrestricted-weights-worst-error-at-a-fixed-budget), including its fixed-budget order of quantifiers. For the curve assertion apply [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice) to each fixed polynomial product, using its transfer proof without a moment assumption. All three envelope requirements then hold eventually.

<a id="part-entropy-factorization-of-the-unrestricted-weights-exact-splitting-on-a-semigroup-curve"></a>

#### (iv) Exact splitting on a semigroup curve

Take $N\ge2,\ \Gamma=\langle N,N+1\rangle,\ C=N+\Gamma$; write $z=t^N,\ w=t^{N+1}$. The slice constraint on a circle density is that its Fourier coefficients on $C$ vanish. The largest positive integer outside $C$ is $N^2-1$, since the smallest member of $\Gamma$ in residue $j$ modulo $N$ is $j(N+1)$ for $0\le j<N$. Hence even a general circle probability with this moment condition has a trigonometric polynomial density.

For **any** strictly positive continuous circle density $a$ of mean one there is a unique splitting

<a id="equation-entropy-factorization-of-the-unrestricted-weights-exact-splitting-on-a-semigroup-curve"></a>

$$
a=pq,\qquad \widehat p|_C=0,\qquad
        {\rm supp}\,\widehat q\subseteq\{0\}\cup C\cup(-C),
                    \qquad \int p=\int q=1
\tag{25.1.11}
$$

 into strictly positive continuous factors. Maximize $\int a\log p\,dm_1$ over nonnegative normalized $p$ with the slice moments. These are polynomials of degree at most $N^2-1$. The argument of [Proposition 25.1.2(ii)](#part-entropy-factorization-of-the-unrestricted-weights-approximating-any-positive-density) in real dimension one gives a unique strictly positive maximizer. Stationarity in the **complementary** frequencies and in direction $p-1$ gives the requirements on $q=a/p$. Conversely these conditions give stationarity and the maximum by concavity. If $a$ itself satisfies the slice moments the splitting is $p=a,\ q=1$. Thus [(25.1.11)](#equation-entropy-factorization-of-the-unrestricted-weights-exact-splitting-on-a-semigroup-curve) alone adds no estimate to [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies).

For polynomial $a$, $q$ is analytic in an annulus around the circle, so its Fourier series is absolutely summable. Put

$$
H=1+2\sum_{j>0}\widehat q(j)t^j,\qquad
       u=(H-1)/(H+1).
$$

 Then $\Re H=q$ on the boundary, $\|u\|_\infty<1$, and $u\in z A_\Gamma$. Indeed $H-1\in z A_\Gamma$, and $(1+H)^{-1}$ is in $A_\Gamma$ by expanding in powers of $1-c(1+H)$ with a sufficiently small positive $c$. On the bidisk the same formulas apply for $q\in\mathscr Q$, with $H=1+zG,\ u\in zA$. In both settings

<a id="equation-entropy-factorization-of-the-unrestricted-weights-exact-splitting-on-a-semigroup-curve-2"></a>

$$
q=\frac{1-|u|^2}{|1-u|^2},\qquad
 \int P_{u}(\xi)\,p\,dm=1\quad(\xi\in\mathbb T),\qquad
 P_u(\xi)=\frac{1-|u|^2}{|\xi-u|^2},
\tag{25.1.12}
$$

 by integrating the positive powers of $u$ against the slice law. Here $m$ is the corresponding Haar measure. If $T$ is multiplication by $u$ on the analytic closure in $L^2(p\,dm)$ and $\Delta=(I-T^*T)^{1/2}$, then

$$
\|g\|_{pq}=\|\Delta(I-T)^{-1}g\|_p .
$$

 This follows by squaring, also componentwise for columns. There is no assertion of uniform boundedness of the resolvent as the weights vary. A curve $u$ need not have a contractive lift to the bidisk.

<a id="part-entropy-factorization-of-the-unrestricted-weights-two-necessary-scale-bounds-on-the-second-factor"></a>

#### (v) Two necessary scale bounds on the second factor

Now let $\mu=pq\,dm$ be as in [(25.1.12)](#equation-entropy-factorization-of-the-unrestricted-weights-exact-splitting-on-a-semigroup-curve-2), on the torus or the curve. More generally use the ideal $z^r A$ or $z^r A_\Gamma$ for any integer $r\ge1$. Use $\nu=p\,dm$ annihilating that ideal, and $u$ a contraction of norm strictly less than one in the same ideal, with $q=P_u(1)$. Let $\rho$ be the supremum of $|\int FG\,d\mu|$ over analytic columns of uniform norm at most one in the corresponding algebra. Thus the curve tests here include **all semigroup columns** of that norm. In particular the condition $\rho\to0$ holds if $K\to\infty$ and $b_K(F,\mu)\to1$, by testing phased small scalar multiples of the unit columns and using $\|F\|_\infty\le1$.

Suppose $z^D=FV_D$ at cost $A_D=\|V_D\|_\infty$, $D\ge1$. On the curve one can take $D=N-1$ with a common bound, by disk division on the parametrization and the conductor $N(N-1)$. On the torus such a bound is also available at some sufficiently large $D$ depending on the parent, by [Proposition 9.6.3(i)](curves-graphs-and-singular-inner-functions.md#part-a-graph-residual-in-terms-of-a-family-with-a-bounded-column-for-a-high-power). Then for $0\le n<D,\ T\ge16$ one has

<a id="equation-entropy-factorization-of-the-unrestricted-weights-two-necessary-scale-bounds-on-the"></a>

$$
\boxed{\quad
     \mu\{|H|\ge T\}
       \le C\,\frac{\lceil n/r\rceil}{T}
       + C\rho\left[A_D+
             (1+\log(1+D/(n+1)))^\gamma\right] .\quad}
\tag{25.1.13}
$$

 Here $H=(1+u)/(1-u)$, the constants are independent of the two factors, and $\gamma$ is as in [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible). This upper estimate is unconditional. If $s\le1$ any fixed positive exponent is allowed with its own constant.

Indeed [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) followed by the lift at $D$ gives a lift of $z^n$ with norm bounded by a constant times the bracket. Restriction is legitimate when the last lift is on the curve. In the polynomial

$$
\Phi_L(u)=1/L+(2/L)\sum_{1\le j<L}(1-j/L)u^j,\qquad
                         L=\lfloor T/8\rfloor,
$$

 the terms of indices $j<\lceil n/r\rceil$ have total norm at most $2\lceil n/r\rceil/L$. The remaining terms are $z^n$ times a contraction, by boundary division and the nonnegative coefficients of sum one. The real part of $\Phi_L$ is nonnegative by the squared Dirichlet sum on the circle and is at least $1/2$ on the event in [(25.1.13)](#equation-entropy-factorization-of-the-unrestricted-weights-two-necessary-scale-bounds-on-the), using $|1-u|\le2/T$ and $|1-u^j|\le j|1-u|$. Integrate. This proves the estimate, including $n=0$.

Assume $\rho\to0,\ \rho A_D\to0$. For $D/r\to\infty$,

<a id="equation-entropy-factorization-of-the-unrestricted-weights-two-necessary-scale-bounds-on-the-2"></a>

$$
r\,|H|/D\longrightarrow0
                      \quad\text{in }\mu\text{-probability}.
\tag{25.1.14}
$$

 Use $T=\epsilon D/r,\ n=\lfloor\eta D\rfloor$ for fixed $\epsilon,\eta>0,\ \eta<1$, and send $\eta$ to zero after the sequence limit. More generally one can take $T=D/(rR)\to\infty$ for any $R\ge1$ satisfying $\rho(1+\log(1+R))^\gamma\to0$, using $n=\lfloor\eta D/R\rfloor$ and the same limit order.

The opposite bound uses **$s\le1$**. In addition to $\rho\to0$ suppose $\rho(1+\log(1+r))^\gamma\to0$, with any one admissible exponent at this endpoint. Then

<a id="equation-entropy-factorization-of-the-unrestricted-weights-two-necessary-scale-bounds-on-the-3"></a>

$$
q\longrightarrow\infty
                     \quad\text{in }\mu\text{-probability}.
\tag{25.1.15}
$$

 Use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with $n=0,D=r$, then the polynomial [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent), to get $Q\in z^r A$ at distance $o(1)$ from $[0,1]$ with $1-Q=FJ,\ \rho\|J\|_\infty=o(1)$. For each fixed accuracy, polynomial division only multiplies the lift bound by a fixed constant, so decrease the accuracy slowly. Thus $\int|1-Q|\,d\mu=o(1)$, whereas $\int |Q|\,d\nu=o(1)$ by the moments. Their common mass $\int\min(1,q)\,d\nu$ tends to zero and bounds $\mu\{q\le M\}/M$ for every fixed $M\ge1$.

In particular the exact splitting on the curves of an unrestricted failure sequence at equality has $1\ll q\le|H|\ll N$ in the stated probability sense, with the improvement by $R$ above. Such a window need not be empty. The escape is measured in $\mu$, not Haar mass.

Numerical check for [(25.1.11)](#equation-entropy-factorization-of-the-unrestricted-weights-exact-splitting-on-a-semigroup-curve)–[(25.1.12)](#equation-entropy-factorization-of-the-unrestricted-weights-exact-splitting-on-a-semigroup-curve-2), separate from the proof. For $N=2,3,5,8,11$ used normalized positive densities $0.4+|P|^2/(2N^2)$ before normalization, with independent complex Gaussian coefficients of degree $N^2+3$ (NumPy generator seed 179). Maximized on the missing real cosine and sine modes by Newton steps with backtracking, on 8192 equally spaced nodes. The largest error among the mean of $q$, its missing Fourier coefficients, those of $u$ at the same positive indices, $\Re H-q$, and the integral in [(25.1.12)](#equation-entropy-factorization-of-the-unrestricted-weights-exact-splitting-on-a-semigroup-curve-2) at 120 phases was below $2.1\cdot10^{-14}$. Finite sampling provides no uniform estimate as $N$ grows.

<a id="proposition-ordering-independent-samples-from-one-fiber"></a>

### Proposition 25.1.3. Ordering independent samples from one fiber (conditional)

Assume $s=S_z(m,\delta)\le1$ and the tests [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). The gap and length are fixed on the original parent. Use a regular test law $d\mu=dm(\zeta)d\mu_\zeta(w)$, with positive polynomial density as allowed by smoothing there. All convergence statements refer to a sequence of such tests. This is an extension of [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2) and [Proposition 36.1.4](normal-actions-at-the-slice-threshold.md#proposition-transport-of-the-physical-measures). There is no dimension estimate on the Wold multiplicity.

<a id="part-ordering-independent-samples-from-one-fiber-statement"></a>

#### (i) Statement

There are Borel functions $U=U(\zeta,w)$ with **exactly uniform** distribution on $[0,1]$ under $\mu_\zeta$ for almost every $\zeta$. These are single-sample functions, common to all statements below. For each fixed $k\ge1$ use the law

$$
d\Gamma_k=dm(\zeta)\prod_{j=1}^k d\mu_\zeta(w_j),
              \quad U_j=U(\zeta,w_j),\quad F_j=F(\zeta,w_j).
$$

 Let $f\in L^2([0,1]^k)$ be **fixed** and supported on $\{t_i>\max_{j\ne i} t_j\}$, with the condition vacuous for $k=1$. Then

<a id="equation-ordering-independent-samples-from-one-fiber-statement"></a>

$$
\boxed{\quad
    \sup_{\|G\|_{L^2(\Gamma_k)}\le1}
       \left|\int f(U_1,\ldots,U_k) F_i G\,d\Gamma_k\right|
                                                 \longrightarrow0 .
    \quad}
\tag{25.1.16}
$$

 Here $G$ ranges over algebra columns in **all** $k+1$ variables, and by continuity their analytic closure. The only row factor required is on the latest sample. The norm on $G$ is on the full law. In particular with a fixed number of samples one may use any ordering event, integrating against the row on its last coordinate. The events have mass exactly $1/k!$ for any specified complete ordering. The claim allows no arbitrary moving oscillations of $f$. It is uniform on compact sets of such $L^2$ functions.

For comparison, [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) alone gives

<a id="equation-ordering-independent-samples-from-one-fiber-statement-2"></a>

$$
\left|\int (F_1\otimes\cdots\otimes F_k)\,G\,d\Gamma_k\right|
       \le ((1+\rho)^k-1)\|G\|_{L^2(\Gamma_k)} .
\tag{25.1.17}
$$

 In this formula use tensor columns. Replace each row by $F_j-E_j$, expanding the error and applying the conditional second norm bound and independence. The remaining term integrates to zero since for each nonnegative $l$ the moments $\int(F-E) w^l\,d\mu_\zeta$ are bounded analytic in $\zeta$ with zero constant by [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center), and one can first test with monomials. This simple argument provides all row factors together. We prove the single-row assertion below.

<a id="part-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-the-physical-point"></a>

#### (ii) A level is almost determined by the physical point

Use the pure first Wold model and [(36.1.31)](normal-actions-at-the-slice-threshold.md#equation-transport-of-the-physical-measures-error-conventions)–[(36.1.32)](normal-actions-at-the-slice-threshold.md#equation-transport-of-the-physical-measures-error-conventions-2) with common error $\tau\to0$. In particular $X$ represents the function 1, $x_b=\|X(b)\|^2,\ V_b$ is the physical wandering function of the **constant** vector $X(b)$, and $q_b$ is an indicator. We use

<a id="equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by"></a>

$$
\begin{gathered}
     \|q_b-V_b\|_{L^2(\mu_b)}\le\tau,\qquad
     \int(1-q_b)|v|^2d\mu_b\le\tau^2\|v\|^2
                         \quad(v\text{ wandering}),\\
     \|X(b)^*A_F(b)-L(b)\|\le\tau,\qquad
     d\mu_b=P_b(\zeta)d\mu,\quad x_0=o(1).
 \end{gathered}
\tag{25.1.18}
$$

 Here $L$ is the bounded analytic row obtained from $F-E$ in [(36.1.32)](normal-actions-at-the-slice-threshold.md#equation-transport-of-the-physical-measures-error-conventions-2). For each fixed wandering function $v$ the squared conditional norm equals $\|v\|^2$ almost everywhere. With the polynomial density $X$ is a vector polynomial and the $V_b$'s are in a common finite span for each individual test, as shown in [Proposition 4.7.1](extremal-probabilities.md#proposition-rescaling-a-projection-level-without-changing-the-gap). We may take jointly measurable versions. In particular $x_\zeta=1$ everywhere on the circle by continuity.

Fix $0<t<1$. Stop Brownian motion from zero at the first hit of $x_b=t$, for tests with $x_0<t$. Let $\beta_t$ be the law of this hit. It is supported in the open disk on a compact set for the individual test, by continuity at the circle. Given this point the eventual exit law is $P_b\,dm$. In particular

<a id="equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-2"></a>

$$
\int P_b(\zeta)\,d\beta_t(b)=1,\qquad
    \int \Re\frac{1+\bar b c}{1-\bar b c}\,d\beta_t(b)=1
                                                  \quad(c\in\mathbb D).
\tag{25.1.19}
$$

 The second equality is Poisson extension of the first. One can equivalently use harmonic measures of successive level domains. In this argument the history of finitely many hits, in increasing level order, also has conditional exit law $P_b\,dm$ given the history through its last hit $b$.

Draw $\zeta$ with Haar law, then two independent hits $b,c$ given $\zeta$, each with distribution $P_b(\zeta)d\beta_t(b)$ in its own variable, and $w$ independently with distribution $\mu_\zeta$. We claim

<a id="equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-3"></a>

$$
\mathbb E |V_b-V_c|^2=o(1).
\tag{25.1.20}
$$

 Here and below wandering functions are evaluated at $(\zeta,w)$. The estimate is uniform in all admissible levels. Write $s_b=1-|b|$. Restrict first to $s_b\ge s_c$ and $|\zeta-c|\le R s_c$ for fixed $R\ge2$. There

$$
P_b(\zeta)\le (1+R)^2
                     \Re\frac{1+\bar b c}{1-\bar b c},
$$

 since $|1-\bar b c|\le |1-\bar b\zeta|+R s_b$ and $|1-\bar b\zeta|\ge s_b$. For fixed $b,c$ integrate $(1-q_c)|V_b|^2$ with $P_c\,d\mu$ after making this replacement and dropping the restrictions. Its integral is at most $\tau^2 t$ by [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by). Thus by [(25.1.19)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-2) the restricted expectation is at most $(1+R)^2\tau^2$. On the part $|\zeta-c|>R s_c$, the integrand has conditional mean in $w$ at most $t$; the probability is $O(1/R)$ by the Poisson kernel and [(25.1.19)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-2). As $\mathbb E|q_b-V_b|^2\le\tau^2$, it follows that

$$
\mathbb E\mathbf1_{\{s_b\ge s_c\}}q_b(1-q_c)
                     \le C(R^2\tau^2+1/R).
$$

 On **any** event determined by $\zeta,b,c$, the two indicator integrals differ by at most $4\tau$, by replacing each indicator by the squared modulus of its wandering function, whose conditional integral is $t$. This gives the same bound plus $4\tau$ for the opposite mismatch on this half. Interchange $b,c$ for the other half. Take $R\to\infty$ after the sequence limit and use [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by). This proves [(25.1.20)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-3).

Consequently

$$
W_t(\zeta,w)=\int V_b(\zeta,w)P_b(\zeta)d\beta_t(b),
       \qquad B_t=\mathbf1_{\{\Re W_t\ge 1/2\}}
$$

 satisfy $\mathbb E|B_t-V_b|^2=o(1)$ for a single hit and its terminal physical point. Indeed use conditional variance in [(25.1.20)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-3), then round to the nearer indicator using [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by). In particular the conditional mass of $B_t$ differs from $t$ by $o(1)$ in first mean. The two extreme levels may use $B_0=0,\ B_1=1$.

<a id="part-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label"></a>

#### (iii) One exactly uniform label

For any fixed finite increasing list of interior levels, use the actual successive hits and one terminal point. The indicators $B_t$ are nested up to a set of $\mu$ measure $o(1)$: the mismatches for $q_b,q_c$ on successive hits cost at most $4\tau^2$ in [(36.1.34)](normal-actions-at-the-slice-threshold.md#equation-transport-of-the-physical-measures-one-transition-of-arbitrary-length-2), and the preceding comparison applies to each marginal. Replace each $B_t$ by the union through that level, leaving level zero empty and level one full. This gives nested sets $C_t$ with $\int|\mu_\zeta(C_t)-t|\,dm(\zeta)=o(1)$ for each listed $t$.

On a fiber order its points by the first index of entry into these sets, then by argument of $w$ in a fixed half-open interval. Let $U$ be the conditional probability of the part preceding the point. This is Borel by finite integration, and uniform conditionally by atomlessness on each piece. The initial segment $C_t$ agrees, up to null sets, with $\{U\le\mu_\zeta(C_t)\}$. Thus for each listed level the symmetric difference between $C_t$ and $\{U\le t\}$ has total mass $o(1)$.

Use the first $j$ interior rational levels in an enumeration, in increasing order for the hits. Let $j\to\infty$ sufficiently slowly that all the preceding comparisons on this list have errors tending to zero. Finitely many initial tests may use any conditional uniform label. We have, for **every fixed rational** $0<t<1$, with $b$ its hit,

<a id="equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label"></a>

$$
\mathbb E|\mathbf1_{\{U\le t\}}-\bar V_b|^2=o(1).
\tag{25.1.21}
$$

 Conjugation is allowed since the indicator is real. Formula [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) uses the original joint law of that hit and the terminal physical point. The label itself requires no path once it has been constructed.

<a id="part-ordering-independent-samples-from-one-fiber-conditioning-on-past-samples-without-losing-the-budget"></a>

#### (iv) Conditioning on past samples without losing the budget

For fixed $b$ we first record the following direct consequence of [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by), for any analytic column $D$ in the full closure:

<a id="equation-ordering-independent-samples-from-one-fiber-conditioning-on-past-samples-without-losing"></a>

$$
\left|\int(1-\bar V_b)F D\,d\mu_b\right|
                   \le (\tau+\rho)\|D\|_{L^2(\mu_b)}.
\tag{25.1.22}
$$

 If $Y$ is its Wold function, the integral equals $(L(b)-X(b)^*A_F(b))Y(b)+\int E D\,d\mu_b$, by the conditional boundary pairings and analyticity. Poisson averaging of the squared norm gives the estimate. One may start with polynomials and pass by density for fixed $b$.

Take a rational $a\in(0,1)$ and rational $0<t_j\le a$ for $j\ne i$. We prove [(25.1.16)](#equation-ordering-independent-samples-from-one-fiber-statement) for the box

<a id="equation-ordering-independent-samples-from-one-fiber-conditioning-on-past-samples-without-losing-2"></a>

$$
U_i>a,\qquad U_j\le t_j\quad(j\ne i).
\tag{25.1.23}
$$

 Include all these levels in one increasing list along a Brownian path, let $b$ be the hit at $a$ and $b_j$ the hits at $t_j$. Draw the terminal $\zeta$ and the $k$ independent samples. Replace the box indicator by

<a id="equation-ordering-independent-samples-from-one-fiber-conditioning-on-past-samples-without-losing-3"></a>

$$
(1-\bar V_b(\zeta,w_i))
                            \prod_{j\ne i}\bar V_{b_j}(\zeta,w_j).
\tag{25.1.24}
$$

 The error is $o(1)$ in the joint second norm. Indeed telescope and condition on the hits and exit. All unchanged factors have conditional second norm at most two in their own sample by wandering orthogonality, and [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) controls each changed factor after averaging. This also covers coincident levels. Multiplication by $F_i G$ and integration therefore cost $o(1)$ uniformly in the full unit budget, by Cauchy–Schwarz. No second norm of $|V_b|^2$ is needed.

Fix the history through $b$. Integrate $G$ against the earlier factors in [(25.1.24)](#equation-ordering-independent-samples-from-one-fiber-conditioning-on-past-samples-without-losing-3) in the variables $w_j,\ j\ne i$, using their own $\mu_\zeta$. This gives a column $D(\zeta,w_i)$. For a polynomial $G$ it belongs to the analytic closure because each conditional moment

$$
\int w^l\bar V_c\,d\mu_\zeta(w)
                      =X(c)^* A_{w^l}(\zeta)X(\zeta)
$$

 is bounded analytic in $\zeta$ for fixed $c$. Bounded analytic functions of $\zeta$ are in the closure by the Haar marginal. The norm of $D$ in $L^2(\mu_b)$ is at most the norm of $G$ in $L^2(P_b\,d\Gamma_k)$ by conditional Cauchy–Schwarz, since each fixed earlier wandering function has conditional squared norm $t_j$. This also proves the assertion by density for algebra columns.

Apply [(25.1.22)](#equation-ordering-independent-samples-from-one-fiber-conditioning-on-past-samples-without-losing) and then average in the history. The squared budget under $P_b\,d\Gamma_k$ averages to the original squared budget by [(25.1.19)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-2). This proves the assertion for [(25.1.23)](#equation-ordering-independent-samples-from-one-fiber-conditioning-on-past-samples-without-losing-2). For $k=1$ the same proof applies, or one may also use [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) at the full interval. Differences of such boxes give rational subboxes whose latest coordinate lies above all the other intervals. Their span is dense in the specified $L^2$ subspace by fine equal grids and omission of the ties. Conditional uniformity and independence give the exact norm $\|f(U_1,\ldots,U_k)\|_2=\|f\|_2$, so this approximation is uniform on the unit budget in $G$. This proves [(25.1.16)](#equation-ordering-independent-samples-from-one-fiber-statement) and the compact-set version.

In particular one can use arbitrarily many projection levels to define the ordering, with a limiting statement for a fixed number of samples. We have not obtained a common estimate over the whole unit ball of label functions, or for a growing number of samples. Nor does [(25.1.16)](#equation-ordering-independent-samples-from-one-fiber-statement) show that the original single-sample error is small.

<a id="part-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-same-label"></a>

#### (v) A bounded analytic realization of the same label

The labels above can be detected by a **single algebra function** $U^0\in zA$ such that

<a id="equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the"></a>

$$
\sup_{\mathbb T^2}\operatorname{dist}(U^0,[0,1])=o(1),
               \qquad \|U^0-U\|_{L^2(\mu)}=o(1).
\tag{25.1.25}
$$

 In particular for every fixed continuous $f$ on $[0,1]^k$ there are bounded algebra functions on the $k+1$ variables at distance $o(1)$ uniformly from the set of values of $f$, with second norm error $o(1)$ on $\Gamma_k$ from $f(U_1,\ldots,U_k)$. Their restriction at $z=0$ may be specified to equal $f(0,\ldots,0)$. Indeed use polynomial approximation on the real cube and correct the constant term, then substitute $U^0(z,w_j)$, passing to finer polynomials sufficiently slowly.

For the proof take the $Q_b$ behind [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by) with values within $o(1)$ of $[0,1]$ on the whole torus. This can be done from the outset by [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) with a slow accuracy choice, retaining $Q_b(b,w)=1$, the half-disk estimate and the bounds needed in [(36.1.31)](normal-actions-at-the-slice-threshold.md#equation-transport-of-the-physical-measures-error-conventions)–[(36.1.32)](normal-actions-at-the-slice-threshold.md#equation-transport-of-the-physical-measures-error-conventions-2), using the Borel choices there. The proof of [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2) gives $\|Q_b-q_b\|_{L^2(\mu_b)}=o(1)$ uniformly in $b$. For any fixed rational level $t$ define on the torus

$$
R_t=\int P_b(\zeta) Q_b(\zeta,w)\,
                                                    d\beta_t(b).
$$

 It takes values within $o(1)$ of $[0,1]$ by [(25.1.19)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-2). Moreover

<a id="equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2"></a>

$$
1-R_t\in zA,\qquad
        \|R_t-\mathbf1_{\{U\le t\}}\|_{L^2(\mu)}=o(1).
\tag{25.1.26}
$$

 Indeed on the circle

$$
P_b(\zeta)=\frac{(1-|b|^2)\zeta}
                                 {(\zeta-b)(1-\bar b\zeta)}.
$$

 Thus $P_b(1-Q_b)$ extends as an element of $zA$. The integral exists there since the hit set is compact in the open disk in this individual test and the choices are Borel in the separable algebra. The uniform norm of the result is controlled by the probability identity, independently of this compact set. The error estimate is conditional Jensen using [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label), [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by) and the comparison of $Q_b,q_b$.

Approximating $u=\int_0^1\mathbf1_{\{u>t\}}dt$ by equal meshes of interior rationals, use averages of $1-R_t$ for $U^0$, with the mesh tending to zero slowly. This proves [(25.1.25)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the). The pole cancellation applies to $1-Q_b$. It gives no bounded analytic lift of the average $R_t$ through $F$, since the individual column at $b$ need not vanish there.

<a id="proposition-distance-from-analytic-kernels-and-from-earlier-samples"></a>

### Proposition 25.1.4. Distance from analytic kernels and from earlier samples (conditional)

Assume $S_z(m,\delta)\le1$. Keep the original gap on $F$. Use normalized Haar $m_1$ in the first variable and analytic polynomials on any indicated number of variables. For $n=1,2,4,\ldots$ write $h(x)=\min(x,1/x)$ for $x>0$, $h(0)=0$.

<a id="part-distance-from-analytic-kernels-and-from-a-general-kernel-estimate"></a>

#### (i) A general kernel estimate

Suppose $\Lambda$ is a probability on $(z,w)$ with the first marginal $P_b\,dm_1$, for **any** $b\in\mathbb D$. Suppose $0\le\lambda\le\Lambda$ and

<a id="equation-distance-from-analytic-kernels-and-from-earlier-a-general-kernel-estimate"></a>

$$
\left|\int F G\,d\lambda\right|
                      \le e\|G\|_{L^2(\Lambda)},\qquad e\to0
\tag{25.1.27}
$$

 for all algebra columns. The budget on the right is the one for the larger law. Let $d\kappa_z(\mathbf v)$ be a probability kernel on any finite product of circles with all nonnegative multi-index moments boundary functions of bounded analytic functions of $z$ relative to Haar. The number of variables, law, kernel, parent and center are all allowed to move. Write

$$
d\Gamma=d\lambda(z,w)d\kappa_z(\mathbf v),\quad
 d\Pi=d\Lambda(z,w)d\kappa_z(\mathbf v),\quad
       d=|w-a(z,\mathbf v)|,
$$

 with **any** algebra contraction $a$ in the indicated variables, independent of $w$.

Take an array as in [(39.2.19)](localization-and-domination.md#equation-analytic-substitution-and-distance-ordering-on-singular-direct-construction-at-the-reciprocal-distance):

<a id="equation-distance-from-analytic-kernels-and-from-earlier-a-general-kernel-estimate-2"></a>

$$
q_n\in w^{Kn} A,\quad
   w^{r_n}(1-q_n)=F J_n,\quad r_1=0,\ r_n=n\ (n>1),\quad
   \sup_n\operatorname{dist}(q_n,[0,1])+
                                  e\sup_n\|J_n\|_\infty\to0 ,
\tag{25.1.28}
$$

 where the distance is uniform on the torus, $K\ge8$ is any fixed integer and $A=A(\mathbb D^2)$. Such a choice follows from [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) and [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) with fixed ratios and slowly decreasing slack. Then

<a id="equation-distance-from-analytic-kernels-and-from-earlier-a-general-kernel-estimate-3"></a>

$$
\boxed{\qquad
       \Gamma\{d=0\}+
       \int\sum_n h(nd)|1-q_n(z,w)|\,d\Gamma=o(1).
       \qquad}
\tag{25.1.29}
$$

 In particular the error is summed over **all** angular scales without a complexity term from the kernel.

First [(25.1.27)](#equation-distance-from-analytic-kernels-and-from-earlier-a-general-kernel-estimate) lifts to all the variables with the same $e$ and with $\Gamma,\Pi$ in place of $\lambda,\Lambda$. Indeed integrate a polynomial in $\mathbf v$ first. Its coefficients now involve bounded analytic functions of $z$. These can be approximated in $L^2(P_b\,dm_1)$ by analytic polynomials for fixed $b$, hence the integrated column is in the analytic closure. Jensen gives the bound, which extends by uniform approximation.

In particular we have [(39.2.6)](localization-and-domination.md#equation-localization-at-the-distance-to-a-graph) on the extended space, at most $e$, for the row $F(z,w)$. Apply the calculation [(39.2.19)](localization-and-domination.md#equation-analytic-substitution-and-distance-ordering-on-singular-direct-construction-at-the-reciprocal-distance)–[(39.2.21)](localization-and-domination.md#equation-analytic-substitution-and-distance-ordering-on-singular-direct-construction-at-the-reciprocal-distance-3) there to $u=a(z,\mathbf v)/w$. To be explicit, the proof uses the analytic masks $\theta_n(u)=\Phi_n(u)-\Phi_{2n}(u)$ of [Proposition 39.2.2](localization-and-domination.md#proposition-localization-at-the-distance-to-a-graph-on-the-actual). The negative powers of $w$ are absorbed by the delay in $q_n$, and auxiliary arrays can always be taken in $z,w$. There is no factor from the other variables in [(39.2.10)](localization-and-domination.md#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation) or [(39.2.14)](localization-and-domination.md#equation-localization-at-the-distance-to-a-graph-products-at-comparable-scales). Thus there is an indicator $P$, zero at $d=0$, such that

<a id="equation-distance-from-analytic-kernels-and-from-earlier-a-general-kernel-estimate-4"></a>

$$
\int\sum_n h(nd)|q_n-P|d\Gamma=o(1),\qquad
        \left\|P-\sum_{n\le L}\theta_n(u)q_n\right\|_{L^2(\Gamma)}
                                                        =o(1).
\tag{25.1.30}
$$

 Here and below choose a sufficiently large individual finite cutoff $L$. The sum in [(25.1.30)](#equation-distance-from-analytic-kernels-and-from-earlier-a-general-kernel-estimate-4) is in the extended algebra and has absolute bounded norm. Its approximation in first norm implies the stated second norm by boundedness.

It remains to show that $\int(1-P)d\Gamma=o(1)$. This step uses $B_z=0$, a consequence of the assumed non-strict endpoint. For every fixed $\eta>0$ there is an algebra column $Y(z,\mathbf v)$ with

<a id="equation-distance-from-analytic-kernels-and-from-earlier-a-general-kernel-estimate-5"></a>

$$
\|Y\|_{L^2(\Pi)}\le C_\eta,\qquad
                \|1-F(z,a)Y\|_{L^2(\Pi)}\le\eta.
\tag{25.1.31}
$$

 In fact the law sampled at $a$ over $P_b\,dm_1\,d\kappa_z$ is a slice moment law after mapping $z$ by a disk automorphism taking $b$ to 0 and spreading each interior $a$ by its Poisson probability in the second variable. Analyticity of the moments follows by polynomial approximation of $a^j$ and the boundary composition rule under the automorphism, or by the Poisson formula. The parent after this coordinate change has the original bounds. Apply $B_z=0$ on that torus law, then substitute $a$ and undo the automorphism. The norms decrease by Jensen. This gives [(25.1.31)](#equation-distance-from-analytic-kernels-and-from-earlier-a-general-kernel-estimate-5) with no uniform norm bound asserted for $Y$.

Denote the bounded sum in [(25.1.30)](#equation-distance-from-analytic-kernels-and-from-earlier-a-general-kernel-estimate-4) by $S$. In the pairing against $1-P$ one can replace it by $1-S$ as the weight, at cost $o(1)$ on any term of bounded second norm in $\Gamma$. In particular $\int (1-P) F(z,w)Y\,d\Gamma=o_\eta(1)$ by [(25.1.27)](#equation-distance-from-analytic-kernels-and-from-earlier-a-general-kernel-estimate). Use [(9.6.21)](curves-graphs-and-singular-inner-functions.md#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay) componentwise in the last argument of $F$, to write

$$
F(z,w)-F(z,a)=\sum_n D_n + \text{uniform error},
   \quad D_n\in w^{r_n} A_{\rm ext}^{1\times m},\qquad
                    |D_n|\le C_m h(nd).
$$

 The initial index is renamed 1, the sum is finite and the uniform error can be arbitrarily small. Here $A_{\rm ext}$ is the algebra on all variables. Inserting $q_n$ into this sum, after multiplying by $Y$, changes the pairing against $1-S$ by at most

$$
C_m e\sup_n\|J_n\|_\infty C_\eta.
$$

 Indeed the difference is $F(z,w)$ times the sum of the columns $J_n(D_n/w^{r_n})Y$, with a common bound on their pointwise sum of norms by $C_m\sup\|J_n\|_\infty |Y|$. Both the original and the inserted sums times $Y$ have bounded second norm at fixed $\eta$, so one may return to $1-P$. The inserted sum then pairs to $o_\eta(1)$ by Cauchy–Schwarz and [(25.1.30)](#equation-distance-from-analytic-kernels-and-from-earlier-a-general-kernel-estimate-4), since $\sum h(nd)|q_n-P|$ is uniformly bounded. Using [(25.1.31)](#equation-distance-from-analytic-kernels-and-from-earlier-a-general-kernel-estimate-5) gives $\limsup\int(1-P)d\Gamma\le\eta$. Send $\eta\downarrow0$. This proves [(25.1.29)](#equation-distance-from-analytic-kernels-and-from-earlier-a-general-kernel-estimate-3). The proof uses the large-law budget in [(25.1.27)](#equation-distance-from-analytic-kernels-and-from-earlier-a-general-kernel-estimate) precisely where an unbounded comparison column occurs.

<a id="part-distance-from-analytic-kernels-and-from-the-sample-of-largest-label"></a>

#### (ii) The sample of largest label

Return to [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) and the labels of [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber). Use its $\Gamma_k$, fixed $k\ge2$ and $E_i=\{U_i>\max_{j\ne i}U_j\}$. For any algebra contraction $a$ of $z$ and all the **other** samples, put $d=|w_i-a|$. In [(25.1.28)](#equation-distance-from-analytic-kernels-and-from-earlier-a-general-kernel-estimate-2) take $e=2\tau+\rho$, with the errors of [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by) and [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). Then

<a id="equation-distance-from-analytic-kernels-and-from-earlier-the-sample-of-largest-label"></a>

$$
\boxed{\quad
       \Gamma_k(E_i\cap\{d=0\})+
       \int_{E_i}\sum_n h(nd)|1-q_n(z,w_i)|d\Gamma_k=o(1).
            \quad}
\tag{25.1.32}
$$

 The same conclusion holds for $k=1$ with the vacuous ordering, by [Proposition 25.1.4(i)](#part-distance-from-analytic-kernels-and-from-a-general-kernel-estimate). The event in [(25.1.32)](#equation-distance-from-analytic-kernels-and-from-earlier-the-sample-of-largest-label) uses only the original uniform label, common to all $a$.

First impose $U_i>t,\ U_j\le t$ for all $j\ne i$, at a fixed interior rational $t$. Use the Brownian hit $b$ at $t$. Given $b$, one can replace these indicators in the integral, in **expected** first norm, by $1-q_b$ on sample $i$ and $|V_b|^2$ on each of the other samples. This follows from [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label), [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by), Cauchy–Schwarz and a telescoping product. Conditional on $b,\zeta$, all unchanged nonnegative factors have first norm at most one in their own sample. The integrand in [(25.1.32)](#equation-distance-from-analytic-kernels-and-from-earlier-the-sample-of-largest-label), including the equality term, is bounded by a common constant, so this replacement suffices.

Given $b$ take $\Lambda=\mu_b,\ \lambda=(1-q_b)\mu_b$. Equation [(25.1.22)](#equation-ordering-independent-samples-from-one-fiber-conditioning-on-past-samples-without-losing) and the first bound of [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by) give [(25.1.27)](#equation-distance-from-analytic-kernels-and-from-earlier-a-general-kernel-estimate) with the chosen $e$, independently of $b$. The remaining variables are integrated against a product of $k-1$ copies of the probability kernel

$$
|V_b|^2d\mu_\zeta/t.
$$

 Its moments are bounded analytic by the wandering property, since on the circle $\int w^l |V_b|^2d\mu_\zeta=X(b)^*A_{w^l}(\zeta)X(b)$. Thus [(25.1.29)](#equation-distance-from-analytic-kernels-and-from-earlier-a-general-kernel-estimate-3) applies, with overall mass factor $t^{k-1}$. There is no claim of small error for the replacement of indicators separately at **each** $b$. Uniformity is required only for [(25.1.29)](#equation-distance-from-analytic-kernels-and-from-earlier-a-general-kernel-estimate-3) after the replacement.

Finally the union of the displayed label boxes over an increasing finite list of rational cuts exhausts $E_i$ up to a null set, with masses independent of the test. Apply the bound to each box in a fixed list, then use boundedness of the integrand and send the mesh to zero. This proves [(25.1.32)](#equation-distance-from-analytic-kernels-and-from-earlier-the-sample-of-largest-label).

<a id="part-distance-from-analytic-kernels-and-from-a-joint-quadratic-budget"></a>

#### (iii) A joint quadratic budget

One consequence of [(25.1.32)](#equation-distance-from-analytic-kernels-and-from-earlier-the-sample-of-largest-label) together with [(25.1.16)](#equation-ordering-independent-samples-from-one-fiber-statement) is

<a id="equation-distance-from-analytic-kernels-and-from-earlier-a-joint-quadratic-budget"></a>

$$
\boxed{\quad
            \sup_{(H_n)}\sum_n
              \left|\int_{E_i} F_i H_n\,d\Gamma_k\right|=o(1)
                    \quad}
\tag{25.1.33}
$$

 over arbitrary finite lists, with

$$
w_i^{Mn} H_n\in A_{\rm ext}^m,\qquad
           \int\sum_n |H_n|^2/h(nd)\,d\Gamma_k\le1 .
$$

 Here $M\ge0$ is any fixed integer and $0/0=0$, with infinite cost for a nonzero numerator at zero denominator. Choose [(25.1.28)](#equation-distance-from-analytic-kernels-and-from-earlier-a-general-kernel-estimate-2) with $K\ge\max(M,8)$. Insert $q_n$; the error tends to zero by Cauchy–Schwarz and [(25.1.32)](#equation-distance-from-analytic-kernels-and-from-earlier-the-sample-of-largest-label) using the uniform boundedness of $q_n$. The inserted sum with arbitrary phases is analytic with bounded second norm on $\Gamma_k$ by $\sum h(nd)\le C$. Apply [(25.1.16)](#equation-ordering-independent-samples-from-one-fiber-statement) with the latest-label event. This proves [(25.1.33)](#equation-distance-from-analytic-kernels-and-from-earlier-a-joint-quadratic-budget). The argument also permits the costs in the denominator to be $h(nd)^\alpha$ for any fixed $\alpha>0$. Indeed its dyadic sum is uniformly bounded, and on $\epsilon\le nd\le1/\epsilon$ one uses [(25.1.32)](#equation-distance-from-analytic-kernels-and-from-earlier-the-sample-of-largest-label), while the sum of the remaining weights is $O_\alpha(\epsilon^\alpha)$.

These estimates use the continuation of the parent to the bidisk and the non-strict endpoint. They constrain a hypothetical failure sequence under [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). They do not give a strict bound on the total increase in [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2).

<a id="proposition-labels-and-derivative-energy"></a>

### Proposition 25.1.5. Labels and derivative energy (conditional)

This is conditional on the assumptions of [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber) (with notation [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by)–[(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2)). Use the pure $z$ model with $X$ representing 1, $x(b)=\|X(b)\|^2$, and

$$
u=\max(0,\min(1,\Re U^0)),\qquad
        \ell=\log(1/|b|^2),\quad dA=d(\Re b)d(\Im b)/\pi .
$$

 Thus $u-U=o(1)$ in $L^2(\mu)$. For **any moving scalar contraction** $g$ in the algebra let $y_g=M_g^*1$ and let $Z_g$ denote its Wold function. The following identity holds uniformly over all intervals $I\subset[0,1]$ and such $g$:

<a id="equation-labels-and-derivative-energy"></a>

$$
\boxed{\quad
 \int_{x\in I}\ell\|Z_g'\|^2dA
       =\int_{u\in I}|y_g|^2d\mu+o(1)\le |I|+o(1).
 \quad}
\tag{25.1.34}
$$

 For $g=1$ the upper bound is attained to within $o(1)$. This controls the sum through every region selected by the norm of $X$, regardless of how many radial scales it meets. On the right we use $u$, the real clipping of the analytic realization. Closeness of $u,U$ in the original second norm alone does not justify switching the two for arbitrary $y_g$.

<a id="part-labels-and-derivative-energy-an-increasing-clock"></a>

#### (i) An increasing clock

Use standard planar Brownian motion $B_s$ from zero, with generator $\Delta/2$, stopped at the first exit $T$. Write $\zeta=B_T$. For each individual test $X$ is a polynomial. Itô's formula gives

<a id="equation-labels-and-derivative-energy-an-increasing-clock"></a>

$$
a_s=2\int_0^{s\wedge T}\|X'(B_v)\|^2dv,\qquad
 x(B_{s\wedge T})=x(0)+a_s+M_s,\qquad
 \mathbb E\sup_{s\le T}|x(B_s)-a_s|^2=o(1).
\tag{25.1.35}
$$

 Indeed $x(0)=o(1)$, and the terminal second moment of the real martingale $M$ equals $\tfrac12\int\ell|\nabla x|^2dA=o(1)$ by [(24.4.22)](ordered-paths-and-singular-tests.md#equation-normalized-directions-and-the-boundary-distribution-of-a-normalization-estimate-2), since $\|X\|\le1$. Apply Doob's inequality. Here $2\mathbb E\int_0^T f(B_v)dv=\int\ell f\,dA$ for positive functions by the disk Green formula. In particular $a_T\to1$ in second norm. Push forward $da_s$ by $a_s$ path by path to obtain Lebesgue measure on $[0,a_T]$. By [(25.1.35)](#equation-labels-and-derivative-energy-an-increasing-clock), pushforward of $\ell\|X'\|^2dA$ by $x$ therefore tends weakly to uniform measure, also on intervals uniformly by a finite grid.

Let $b_t=B_{\sigma_t}$ be the first hit of $x=t$, for $x(0)<t<1$. The comparison of time cutoffs

<a id="equation-labels-and-derivative-energy-an-increasing-clock-2"></a>

$$
\mathbb E\int_0^T
       |\mathbf1_{\{s<\sigma_t\}}-\mathbf1_{\{x(B_s)\le t\}}|da_s
                                                       =o(1)
\tag{25.1.36}
$$

 is uniform in $t$. Indeed on a path with supremum error $d$ in [(25.1.35)](#equation-labels-and-derivative-energy-an-increasing-clock) the discrepancy requires $|a_s-t|\le d$ and costs at most $2d$.

<a id="part-labels-and-derivative-energy-the-image-of-a-prefix-of-the-label"></a>

#### (ii) The image of a prefix of the label

For fixed rational $t\in(0,1)$, let $Y_t$ be the Wold function of $R_t$ from [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2). With the conditional terminal sample drawn from $\mu_\zeta$, [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) and [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2) give

$$
\mathbb E\|Y_t(\zeta)-X(b_t)\|^2=o(1).
$$

 In detail the conditional squared norm of a physical analytic function agrees with that of its Wold function on the circle. Use a common full-measure set for $R_t$ and the finite span of the $V_b$'s. The terminal function of $X(b_t)$ in this comparison is $V_{b_t}$ with $b_t$ held fixed. Since the indicator is real, the conjugation in [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) makes no difference. For $JY=(Y(0),Y')$, the Green isometry, it follows that

<a id="equation-labels-and-derivative-energy-the-image-of-a-prefix-of"></a>

$$
JY_t=(0,\mathbf1_{\{x\le t\}}X')+o(1)
\tag{25.1.37}
$$

 in the full direct sum with $L^2(\ell dA)$. Indeed the squared norm of the preceding boundary difference is, after expectation, the sum of $\|Y_t(0)-X(0)\|^2$ and $2\mathbb E\int_0^T\|Y_t'(B_s)-\mathbf1_{s<\sigma_t}X'(B_s)\|^2ds$ by the martingale isometry, with the two real directions $1,i$. For an analytic Hardy function one can pass to the terminal value from inner circles by the Green isometry or polynomial approximation in $H^2$. Use [(25.1.36)](#equation-labels-and-derivative-energy-an-increasing-clock-2).

Consequently for every fixed polynomial $p$, in Wold notation,

<a id="equation-labels-and-derivative-energy-the-image-of-a-prefix-of-2"></a>

$$
J(M_{p(U^0)}X)=(0,p(x)X')+o(1).
\tag{25.1.38}
$$

 Approximate $p$ uniformly on the real interval by linear combinations of the rational prefixes and the constant, with coefficients fixed at any prescribed tolerance. Use [(25.1.25)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the)–[(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2) on the physical side and [(25.1.37)](#equation-labels-and-derivative-energy-the-image-of-a-prefix-of) on the derivative side. The same argument applies to any analytic vectors within $o(1)$ in second norm of $h(U)$ for fixed continuous $h$.

<a id="part-labels-and-derivative-energy-passing-through-the-adjoints"></a>

#### (iii) Passing through the adjoints

Let $\Pi$ be analytic projection for $\ell dA$, and set $V_\theta=J^{-1}(0,\Pi\theta\,\partial)$, where $\partial$ means analytic differentiation of the input vector. From [(36.1.17)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-2), [(36.1.20)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-from-the-projected-derivative-to-a) we may use $\theta=p(x)$ for fixed $p$, with

<a id="equation-labels-and-derivative-energy-passing-through-the-adjoints"></a>

$$
\|M_g^* V_\theta X-V_\theta Z_g\|=o(1),\qquad
       JV_\theta Z_g=(0,\theta Z_g')+o(1).
\tag{25.1.39}
$$

 Here $X,Z_g$ satisfy [(36.1.1)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests) since $M_F^*1=o(1)$ in norm by [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center), and analytic adjoints commute.

For clarity on the allowable symbols, $X$ is an analytic Hilbert space contraction, so the stops of [§18.5(ix)](selection-composition-and-retractions.md#subsection-changing-local-solutions-the-pointwise-bound-stays-fixed), [(18.5.11)](selection-composition-and-retractions.md#equation-changing-local-solutions-the-pointwise-bound-stays-fixed-3)–[(18.5.13)](selection-composition-and-retractions.md#equation-changing-local-solutions-stopping-intervals-and-exceptional-boxes-2) approximate $X$ to any fixed tolerance by the last dyadic boundary mean, outside a family of exceptional boxes of bounded packing. The argument uses the sum of the squared increments of Hilbert space martingales. On each exceptional box subdivide by a fixed factor depending on the tolerance and use values of $X$ at the subbox centers, using Cauchy's estimate. Apply $v\mapsto p(\|v\|^2)$ to the assigned constants and smooth on balls of radius a fixed small fraction of the depth. This uniformly approximates $p(x)$ by uniform continuity and Cauchy's estimate. The changed boxes have bounded packing by the edge count in [Proposition 36.1.2(ii)](normal-actions-at-the-slice-threshold.md#part-scalar-localization-on-the-limiting-null-from-the-projected-derivative-to-a-multiplication-operator) of Scalar localization, and the first derivative is bounded by a fixed multiple of the reciprocal depth. This gives [(36.1.16)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate) after constant rescaling, with constants independent of the Hilbert space dimension. Apply [(36.1.17)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-2),[(36.1.20)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-from-the-projected-derivative-to-a) before sending the tolerance to zero.

If $p^\#$ is obtained by conjugating coefficients, then $M_{p(U^0)}=M_{p^\#(U^0)}^*+o(1)$ in operator norm, by [(25.1.25)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the) and compression of multiplication. Thus it commutes to $o(1)$ with $M_g^*$. Applying [(25.1.38)](#equation-labels-and-derivative-energy-the-image-of-a-prefix-of-2)–[(25.1.39)](#equation-labels-and-derivative-energy-passing-through-the-adjoints) gives

<a id="equation-labels-and-derivative-energy-passing-through-the-adjoints-2"></a>

$$
J(M_{p(U^0)}Z_g)=(0,p(x)Z_g')+o(1).
\tag{25.1.40}
$$

 Taking squared norms proves the measure comparison for weights $|p|^2$ on both sides of [(25.1.34)](#equation-labels-and-derivative-energy), since $p(U^0)-p(u)=o(1)$ uniformly. The upper bound for that weight is $\int_0^1|p(t)|^2dt+o(1)$, by commuting the two operators and using contractivity of $M_g^*$ and [(25.1.25)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the). Approximate square roots of nonnegative continuous functions, then sandwich each fixed interval between continuous cutoffs and use the upper bound on neighborhoods of the endpoints. A finite grid gives uniformity over intervals with arbitrary endpoint conventions, including moving singletons. This proves [(25.1.34)](#equation-labels-and-derivative-energy).

<a id="part-labels-and-derivative-energy-a-stopped-version"></a>

#### (iv) A stopped version

For any fixed $t\in(0,1)$ we also have

<a id="equation-labels-and-derivative-energy-a-stopped-version"></a>

$$
\mathbb E\|Z_g(b_t)\|^2
           =\int_{u\le t}|y_g|^2d\mu+o(1).
\tag{25.1.41}
$$

 To check the clock change with this different derivative, set $dA_s^g=2\|Z_g'(B_s)\|^2ds$ up to exit. The harmonic extension of $A_g^* X$ has norm at most one and analytic derivative $Z_g'$. By the martingale isometry for that harmonic function its conditional future expected $A^g$ increment is at most one at each time, since the other Wirtinger derivative only adds to the squared variation. Consequently $\mathbb E(A_T^g)^2\le2\mathbb E A_T^g\le2$, by integrating the conditional bound against the adapted density of $dA_s^g$. Paths with [(25.1.35)](#equation-labels-and-derivative-energy-an-increasing-clock) error above fixed $\epsilon$ therefore cost $o(1)$ by Cauchy–Schwarz. On the other paths the discrepancy in [(25.1.36)](#equation-labels-and-derivative-energy-an-increasing-clock-2) requires $|x(B_s)-t|\le 2\epsilon$, costing at most $4\epsilon+o(1)$ in expectation by [(25.1.34)](#equation-labels-and-derivative-energy). Let $\epsilon$ decrease. Since $\|Z_g(0)\|=o(1)$ by [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3), the stopped isometry proves [(25.1.41)](#equation-labels-and-derivative-energy-a-stopped-version). Equivalently the physical analytic vector obtained by multiplying $y_g$ by a sufficiently slow continuous polynomial approximation to the prefix in $u$ has Wold terminal value within $o(1)$ in second mean of $Z_g(b_t)$, by [(25.1.40)](#equation-labels-and-derivative-energy-passing-through-the-adjoints-2) and the same comparison. This last statement uses a diagonal approximation to the step, with [(25.1.34)](#equation-labels-and-derivative-energy) controlling its transition band.

These conclusions concern tests already satisfying [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) and the non-strict endpoint. They give no lower bound on the energy of a chosen adjoint and no contradiction by themselves.

<a id="proposition-changing-the-law-of-the-label-at-the-same-parent"></a>

### Proposition 25.1.6. Changing the law of the label at the same parent (conditional)

Assume $S_z(m,\delta)\le1$ and the sequence [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center), with positive trigonometric polynomial laws. Use the notation of [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber) and [Proposition 25.1.5](#proposition-labels-and-derivative-energy). All assertions here are conditional. The row $F$ is unchanged. Norms of measures below are variation norms without a factor $1/2$.

<a id="part-changing-the-law-of-the-label-a-distribution-change"></a>

#### (i) A distribution change

Let $h\ge0$ be any fixed $L^1[0,1]$ function of integral one, and put $H(t)=\int_0^t h(r)dr$. There are new regular laws $\nu=d\nu_\zeta\,dm(\zeta)$ and errors satisfying [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) for the **same** $F$, such that

<a id="equation-changing-the-law-of-the-label-at-a-distribution-change"></a>

$$
\begin{aligned}
   \|\nu-h(U)\mu\|_{\rm TV}&=o(1),\\
   \int|U^\nu-H(U)|d\nu&=o(1),\\
   \mathbb E\sup_{s\le T}|x^\nu(B_s)-H(x(B_s))|&=o(1).
 \end{aligned}
\tag{25.1.42}
$$

 Here $x^\nu,U^\nu$ are the usual projection profile and uniform label for $\nu$, constructed afresh. For example one may retain only a fixed interior interval, renormalizing the law and the profile. In [(25.1.42)](#equation-changing-the-law-of-the-label-at-a-distribution-change) one may require strictly positive polynomial densities for each new test. There is also a useful stability claim. If another sequence for the same row already satisfies [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) with regular polynomial laws and the **first** conclusion, the other two follow. No bound on the densities relative to one another is assumed. The proof first treats this stability claim.

<a id="part-changing-the-law-of-the-label-reading-the-label-at-arbitrary-stopping-times"></a>

#### (ii) Reading the label at arbitrary stopping times

Write $q_c$ for the indicators in [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by), using a common sufficiently slow accuracy whenever there are multiple laws. For any stopping time $\sigma<T$ of the first disk Brownian motion from 0, possibly moving with the test, we have

<a id="equation-changing-the-law-of-the-label-at-reading-the-label-at-arbitrary-stopping"></a>

$$
\mathbb E\int
    |q_{B_\sigma}(\zeta,w)-\mathbf1_{\{U(\zeta,w)\le x(B_\sigma)\}}|
                                 d\mu_\zeta(w)=o(1) .
\tag{25.1.43}
$$

 Here $\zeta=B_T$. All estimates in [(25.1.43)](#equation-changing-the-law-of-the-label-at-reading-the-label-at-arbitrary-stopping) are uniform over such $\sigma$. Changing to any slower common filters is allowed by [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by), since the same $V_c$ works for both, also for $c=B_\sigma$ by the conditional exit law.

For proof, use a fixed finite rational grid of mesh $d$ including 0 and 1. Let $\sigma_v$ be the first hit of $x=v$ at the interior grid points, with $\sigma_0=0,\sigma_1=T$. Except on a set of path probability $o(1)$, [(25.1.35)](#equation-labels-and-derivative-energy-an-increasing-clock) gives $v-2d\le x(B_s)\le v+d$ between any two successive hits starting at $v$, using also $x(0)<d$. The upper bound uses continuity and the first hit of the next level. For each fixed interior grid point, set $b_v=B_{\sigma_v}$. By [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) and conditional uniformity,

$$
\mathbb E|\langle X(\zeta),X(b_v)\rangle-v|^2=o(1).
$$

 Indeed condition on the path and integrate the physical pairing between 1 and $V_{b_v}$ on that fiber. By Doob's inequality the same holds with the supremum between $\sigma_v$ and $T$ in place of terminal evaluation of the first argument. The stopped scalar process is a martingale on that interval with its initial direction frozen. At 0 the analogous bound follows from $x(0)=o(1)$.

For $c=B_\sigma$, on paths with $\sigma$ in the grid segment starting at $v$, the squared conditional distance of $V_c,V_{b_v}$ is exactly $\|X(c)-X(b_v)\|^2$. For the initial segment use $b_0=0$. Summing over the finitely many segments, this distance in squared mean is at most $d+o(1)$ by the preceding pairing estimate and the upper bound on $x(c)$. The finite span convention in [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by) justifies evaluating the conditional equalities even at path-dependent centers. Now use [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) for each grid hit, the first estimate of [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by) at $c$, and the conditional uniform law of $U$ for the final change of thresholds. The latter change costs at most $2d+o(1)$ in first mean. Let $d\to0$. This proves [(25.1.43)](#equation-changing-the-law-of-the-label-at-reading-the-label-at-arbitrary-stopping).

<a id="part-changing-the-law-of-the-label-comparing-the-profiles"></a>

#### (iii) Comparing the profiles

Suppose $\nu$ has the first property in [(25.1.42)](#equation-changing-the-law-of-the-label-at-a-distribution-change). Formula [(25.1.43)](#equation-changing-the-law-of-the-label-at-reading-the-label-at-arbitrary-stopping) for $\mu$ also holds with integration against $\nu_\zeta$ **and the original threshold and label**, since the errors are bounded, the exit has Haar law, and $\int_{\{h(U)>A\}}h(U)d\mu\to0$ uniformly as $A\to\infty$. By [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by) for the new law,

$$
\mathbb E\left|
     x^\nu(B_\sigma)-\int q_{B_\sigma}d\nu_\zeta
                           \right|=o(1)
$$

 uniformly in $\sigma<T$. Indeed integrate the squared modulus of the new wandering vector conditionally and use Cauchy–Schwarz with [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by). The preceding comparison and conditional uniformity give

<a id="equation-changing-the-law-of-the-label-at-comparing-the-profiles"></a>

$$
\sup_{\sigma<T}
       \mathbb E|x^\nu(B_\sigma)-H(x(B_\sigma))|=o(1).
\tag{25.1.44}
$$

 This implies the path supremum comparison in [(25.1.42)](#equation-changing-the-law-of-the-label-at-a-distribution-change). For fixed $\epsilon>0$ stop at the first discrepancy $\ge\epsilon$, capped by the first exit of a concentric disk of radius $r<1$. Each profile is continuous on the closed disk and equals 1 on the circle. Let $r\uparrow1$ for each test using the uniform stopping bound. This makes the probability of any discrepancy greater than $\epsilon$ tend to zero, which suffices by boundedness.

Finally for any fixed interior rational $t$, choose $v\in(0,1)$ with $H(v)=t$. At the old first hit of $v$, [(25.1.43)](#equation-changing-the-law-of-the-label-at-reading-the-label-at-arbitrary-stopping) holds in both readings. The new threshold can be replaced by $t$ by [(25.1.44)](#equation-changing-the-law-of-the-label-at-comparing-the-profiles) and conditional uniformity of $U^\nu$. The old event $U\le v$ agrees with $H(U)\le t$ up to negligible $\nu$ mass, since any additional plateau has zero mass under $h(U)\mu$. Thus each rational prefix of $U^\nu$ agrees in first mean with the same prefix of $H(U)$. A finite grid proves the label assertion in [(25.1.42)](#equation-changing-the-law-of-the-label-at-a-distribution-change).

<a id="part-changing-the-law-of-the-label-an-analytic-conditional-normalizer"></a>

#### (iv) An analytic conditional normalizer

For fixed rational $t\in(0,1)$ use $R_t$ of [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2). There exists $m_t\in H^\infty(\mathbb D)$ with

<a id="equation-changing-the-law-of-the-label-at-an-analytic-conditional-normalizer"></a>

$$
m_t(0)=t,\qquad
      \left\|m_t(\zeta)-\int R_t\,d\mu_\zeta\right\|_\infty=o(1).
\tag{25.1.45}
$$

 Here the norm is essential supremum in the first coordinate. For $Q_b=FG_b$ used to construct $R_t$, write

$$
l_b(\zeta)=\int(F-E)G_b\,d\mu_\zeta.
$$

 It is bounded analytic in the first coordinate with zero constant by [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center), and within $\rho\sup_c\|G_c\|_\infty=o(1)$ uniformly of $\int Q_b\,d\mu_\zeta$. On the level $x(b)=t$, [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2) gives $l_b(b)=t+o(1)$ uniformly by Poisson integration. Define

$$
m_t(\zeta)=t+\int P_b(\zeta)(l_b(\zeta)-l_b(b))\,d\beta_t(b).
$$

 The integrand is a bounded analytic boundary function vanishing at 0 by the same cancellation as [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2). For the fixed test the hit set is compact in the open disk, and a jointly measurable version is provided by the Borel choices of $G_b$ and the conditional integrals. Fubini on Fourier coefficients justifies the assertion without norm measurability in $H^\infty$. By [(25.1.19)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-2) the average error is uniform independently of this compact set. This proves [(25.1.45)](#equation-changing-the-law-of-the-label-at-an-analytic-conditional-normalizer).

<a id="part-changing-the-law-of-the-label-construction-for-a-prefix-or-tail"></a>

#### (v) Construction for a prefix or tail

Use $R=R_t,\ m=m_t$ or $R=1-R_t,\ m=1-m_t$. Let $r=\Re R$ and $M=\int r\,d\mu_\zeta$. With $\alpha\to0$ bounding the error in [(25.1.45)](#equation-changing-the-law-of-the-label-at-an-analytic-conditional-normalizer) and the distance of $R$ to the segment $[0,1]$ in uniform norm, choose $0<\eta\to0$ so slowly that $(\rho+\alpha)/\eta^4\to0$. Set

<a id="equation-changing-the-law-of-the-label-at-construction-for-a-prefix-or-tail"></a>

$$
a=\frac{r+\eta}{M+\eta},\qquad
       D=\frac{R+\eta}{m+\eta},\qquad d\nu=a\,d\mu .
\tag{25.1.46}
$$

 Then $c\eta\le a\le C/\eta$, the first marginal is exactly Haar, $D$ is a bounded analytic multiplier, and $\|a-D\|_\infty\le C\alpha/\eta^2$. The analytic inverse of $m+\eta$ is bounded by the real-part lower bound, which passes inside by Poisson integration. The error row

$$
E^\nu=F-(F-E)D/a
$$

 satisfies [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) under $\nu$. Indeed its conditional second norm is at most

$$
\rho/\sqrt{c\eta}+(1+\rho)\|a-D\|_\infty/\sqrt{c\eta}
                                                              =o(1)
$$

 by writing $aE^\nu=(a-D)F+DE$, or equivalently $aE^\nu=(a-D)(F-E)+aE$ with $a\le C/\eta$ and a suitably small absolute $c$. The annihilation follows by testing [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) against $DG$, using radial approximations for the bounded one-variable inverse and dominated convergence. By [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2) the numerator $r+\eta$ tends in first mean to the indicator of the chosen prefix or tail. Its conditional integral tends in first mean to the fixed positive mass of that event. Dividing by the conditional integral therefore gives convergence in variation to the normalized restriction. Explicitly for a positive density $d$ of conditional mass $m_d$, the conditional first norm of $d/m_d-d/p$ equals $|m_d-p|/p$ for constant $p>0$.

Smooth each new law and annihilating measure as in the proof of [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2), to variation error $o(1)$ in the law. This is possible by absolute continuity and test-by-test continuity of $F$. The conditional errors still tend to zero. Thus we may apply [Proposition 25.1.6(ii)](#part-changing-the-law-of-the-label-reading-the-label-at-arbitrary-stopping-times)–[Proposition 25.1.6(iii)](#part-changing-the-law-of-the-label-comparing-the-profiles) to each normalized restriction.

<a id="part-changing-the-law-of-the-label-interior-intervals-and-arbitrary-distributions"></a>

#### (vi) Interior intervals and arbitrary distributions

First restrict to the prefix at a positive rational $b<1$, then in that law to the tail at rational $a/b$, where $0<a<b$ are rational. In the intermediate law [(25.1.42)](#equation-changing-the-law-of-the-label-at-a-distribution-change) has already identified its label with $\min(U/b,1)+o(1)$ in first mean. The two tail events therefore agree in variation to $o(1)$ with the corresponding cut at $U=a$, by uniform distribution of the intermediate label. This constructs the normalized restriction to $(a,b]$. Endpoint intervals use just the first construction.

Finite convex combinations retain [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) by adding the annihilating measures with the same coefficients and taking the conditional weighted average of the errors. Jensen bounds the resulting conditional second norm by the largest individual bound. The laws are still positive polynomials. Approximate $h$ in first norm by nonnegative probability step functions on rational intervals. Choose successive fixed approximants sufficiently slowly along the sequence. The total variation error for the target change is the first norm error of the approximant by uniformity of $U$. This gives the first claim of [(25.1.42)](#equation-changing-the-law-of-the-label-at-a-distribution-change), and the stability argument completes the proof.

In particular a fixed fraction of the label can be removed from either end, or both, while retaining the original bidisk gap and the null test. This does not give a rate uniform in shrinking interval lengths. The projection growth may occupy arbitrarily many scales within each retained interval.

<a id="proposition-converting-average-errors-to-conditional-bounds"></a>

### Proposition 25.1.7. Converting average errors to conditional bounds

A change of measure that keeps the parent **exactly fixed**. It is independent of the value of $S_z$ and does not require a second bad law. Write $A=A(\mathbb D^2)$, and use variation norm without a half. Take $\|F\|_\infty\le1$ and any law $\mu=dm(\zeta)d\mu_\zeta(w)$ with Haar first marginal. Assume $E\in L^1(\mu)$ is a row with

<a id="equation-converting-average-errors-to-conditional-bounds"></a>

$$
\int(F-E)G\,d\mu=0\quad(G\in A^m),\qquad
  e(\zeta)=\|E\|_{L^2(\mu_\zeta)},\qquad
  0<\epsilon=\int\log(1+e)dm\le e^{-8}.
\tag{25.1.47}
$$

 Here the exponential in the numerical threshold uses the usual base of the natural logarithm. For $\epsilon=0$ no change is needed.

<a id="part-converting-average-errors-to-conditional-bounds-statement-and-construction"></a>

#### (i) Statement and construction

There is a Haar-first-marginal law $\nu$ satisfying [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) with this very same $F$, such that, for $L=\log(1/\epsilon)$,

<a id="equation-converting-average-errors-to-conditional-bounds-statement-and-construction"></a>

$$
\boxed{\qquad
         \|\nu-\mu\|_{\rm TV}\le C/L^2,\qquad
         \operatorname*{ess\,sup}_\zeta
               \|E^\nu\|_{L^2(\nu_\zeta)}\le C/L .
                  \qquad}
\tag{25.1.48}
$$

 If $\mu$ has a density, $\nu$ may be taken with strictly positive trigonometric polynomial density after enlarging $C$. In particular the hypothesis holds along any sequence with $\|M_F^*1\|_{L^2(\mu)}\to0$, taking the conjugate transpose of that projection for $E$. This observation requires no assumption about positive moments of $\mu$.

Let $d=\sqrt\epsilon$, and take the normalized scalar outer function $O$ with modulus $1/(1+e/d)$. It has norm at most one, satisfies $e|O|\le d$, and

$$
1-O(0)\le\int\log(1+e/d)dm\le\epsilon/d=d ,
$$

 by concavity of the logarithm. To get a multiplier close to a real weight, take

$$
B=\frac{-\log(1-(1-d)O)}{\log(1/d)},\qquad
 D=\sin^2(\pi B/2),\qquad D_0=D(0).
$$

 Use the branch real at positive arguments. Throughout the disk we have $-2\log(2)/L\le\Re B\le1,\ |\Im B|\le\pi/L$, and $1-2\log(2)/L\le B(0)\le1$. Thus $1-D_0=O(L^{-2})$ and $|D|\le C|O|$. For the last bound regard $D$ as a bounded analytic function of the disk variable $O$, vanishing at its origin, and use Schwarz.

On the circle let $a_0=\sin^2(\pi\Re B/2)$ and let $a$ be its clipping to $[L^{-2},1-L^{-2}]$. Taylor expansion to second order on the bounded strip gives

<a id="equation-converting-average-errors-to-conditional-bounds-statement-and-construction-2"></a>

$$
\begin{aligned}
   |\Re D-a|&\le C/L^2,\\
   |D-a|&\le (C/L)\sqrt{a(1-a)},\qquad
   \int(1-a)dm\le C/L^2.
 \end{aligned}
\tag{25.1.49}
$$

 Indeed the linear imaginary term has size at most $C\sqrt{a_0(1-a_0)}/L$, and the clipping ensures $\sqrt{a(1-a)}\ge c/L$. Use the mean $D_0$ for the last assertion. The vanishing endpoint derivatives in the sine formula are useful for the conditional second norm.

Fill the missing marginal with the product Haar law $m_2$:

<a id="equation-converting-average-errors-to-conditional-bounds-statement-and-construction-3"></a>

$$
d\nu=a\,d\mu+(1-a)dm_2,\qquad
       (F-E^\nu)d\nu=D(F-E)d\mu+(D_0-D)F\,dm_2 .
\tag{25.1.50}
$$

 Both summands on the right annihilate the algebra. For the first use radial approximations and [(25.1.47)](#equation-converting-average-errors-to-conditional-bounds), justified by the Haar marginal and integrability. The second uses analyticity and its zero at the origin of the first coordinate. The variation estimate follows from [(25.1.49)](#equation-converting-average-errors-to-conditional-bounds-statement-and-construction-2). On each fiber the conditional second norm of $E^\nu$ is at most

$$
\frac{|a-D|+|D|e}{\sqrt a}
          +\frac{|D-a|+|1-D_0|}{\sqrt{1-a}}\le C/L .
$$

 This follows either by conditional Jensen on the two labeled components or by domination of each component in $\nu$. Here $e|D|\le Cd$ and $dL=O(1/L)$. This proves [(25.1.48)](#equation-converting-average-errors-to-conditional-bounds-statement-and-construction). If the law is absolutely continuous, smooth as in [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2), with arbitrarily small further variation error and conditional error increment, keeping the first marginal exactly Haar.

<a id="part-converting-average-errors-to-conditional-bounds-two-variants"></a>

#### (ii) Two variants

If $\mu\in\mathcal P_z$, that is, it annihilates $zA$, one may use $\mu$ itself for the filler in [(25.1.50)](#equation-converting-average-errors-to-conditional-bounds-statement-and-construction-3), leaving the law unchanged. In fact one can then omit the sine and logarithm and use just $O$ in both slots to obtain the error $(1-O(0))F+OE$ of conditional second norm $\le 2d$. The annihilation of $(O(0)-O)F\,d\mu$ follows from the moment condition by radial approximation. This case is also limited by any individual bounded inverse on the slice $z=0$.

For a different application let $\sigma$ be a Haar-first law and let $r\ge0$ be bounded by a **fixed** constant, with $\int r\,d\sigma_\zeta=1$ a.e. Suppose

<a id="equation-converting-average-errors-to-conditional-bounds-two-variants"></a>

$$
\sup_{\|G\|_{L^2(\sigma)}\le1}
         \left|\int r F G\,d\sigma\right|=o(1),\quad G\in A^m.
\tag{25.1.51}
$$

 Then there are laws obeying [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) at variation distance $o(1)$ from $r\sigma$. In [(25.1.51)](#equation-converting-average-errors-to-conditional-bounds-two-variants) the denominator can be measured on the larger reference law. To see this, write the functional on the right as $\int E_1 Gd\sigma$ by Hilbert duality. Replace $r$ by $r'=(1-\eta)r+\eta$ where $\eta\downarrow0$ slowly. Relative to $r'\sigma$ we may use the error row

$$
E_2=((1-\eta)E_1+\eta F)/r',\qquad
      \|E_2\|_{L^2(r'\sigma)}
         \le\|E_1\|_{L^2(\sigma)}/\sqrt\eta+\sqrt\eta\to0 .
$$

 Apply [(25.1.48)](#equation-converting-average-errors-to-conditional-bounds-statement-and-construction). Again the conclusion can have positive polynomial densities if $\sigma$ is absolutely continuous.

In particular [(25.1.16)](#equation-ordering-independent-samples-from-one-fiber-statement) at $k=1$ and [(25.1.51)](#equation-converting-average-errors-to-conditional-bounds-two-variants) give a second construction of [(25.1.42)](#equation-changing-the-law-of-the-label-at-a-distribution-change) for bounded probability densities $h$ on the label. Pass to all fixed integrable densities by first-norm approximation and a slow diagonal. The label and path stability argument of [Proposition 25.1.6](#proposition-changing-the-law-of-the-label-at-the-same-parent) then applies. This proof does not need [(25.1.45)](#equation-changing-the-law-of-the-label-at-an-analytic-conditional-normalizer), which gives additional information on the original law.

The estimates here do not turn the logarithmic condition in [(25.1.47)](#equation-converting-average-errors-to-conditional-bounds) into an existence assertion for any given gapped row. The Haar marginal is essential to the construction as stated.

<a id="part-converting-average-errors-to-conditional-bounds-check-on-the-scalar-cutoff"></a>

#### (iii) Check on the scalar cutoff

For $L\ge8$ write $\pi B/2=x+iy$, so $|y|\le\pi^2/(2L)$, $|\sinh y|\le5.4/L$, $\cosh y\le1.2$. Then

$$
\Re D-a_0=-\cos(2x)\sinh^2 y,\quad
   |\Im D|=2\sqrt{a_0(1-a_0)}\,|\sinh y|\cosh y .
$$

 In particular 31 and 46 work for the first and second absolute constants in [(25.1.49)](#equation-converting-average-errors-to-conditional-bounds-statement-and-construction-2): use $a(1-a)\ge(1-L^{-2})L^{-2}$ and $a_0(1-a_0)\le a(1-a)$. As a separate numerical check, sampling $O=e^{i\theta}$ at zero and at 50000 geometrically spaced angles from $10^{-4}d$ to $\pi$, for $L=8,12,20,40,64$, gave maxima below 23 for $L^2|\Re D-a|$ and below 17 for $L|D-a|/\sqrt{a(1-a)}$. A bound of 12 for the latter fails at $L=8$. These samples are not needed for the inequalities.

<a id="proposition-predicting-label-weights-from-first-coordinate-stops"></a>

### Proposition 25.1.8. Predicting label weights from first-coordinate stops (conditional)

Assume [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center), strictly positive polynomial test densities, $S_z\le1$ at the original length and gap, and use $U,\sigma_t,b_t,\zeta$ as in [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber) and [Proposition 25.1.6](#proposition-changing-the-law-of-the-label-at-the-same-parent). The assertions refer to sequences of tests. Let $\mathcal F_s$ be the Brownian filtration. For a scalar circle function $a$ write $P_-a$ for its strictly negative Fourier projection and

$$
\Delta_t a=a(\zeta)-\mathbb E[a(\zeta)\mid\mathcal F_{\sigma_t}],
 \qquad
 {\cal N}(r)=
     \sup_{G\in A^m,\ \|G\|_{L^2(\mu)}\le1}
                \left|\int r\,F G\,d\mu\right| .
$$

 The conditional expectation is Poisson evaluation at the stopping point, even though the stop depends on the testing law.

<a id="part-predicting-label-weights-from-first-coordinate-a-necessary-condition-and-a-converse"></a>

#### (i) A necessary condition and a converse

Let $r=r(\zeta,w)$ be an arbitrary moving complex weight with $|r|\le1$, and put

$$
a_t(\zeta)=\int_{\{U\le t\}}r(\zeta,w)d\mu_\zeta(w).
$$

 Then

<a id="equation-predicting-label-weights-from-first-coordinate-stops-a-necessary-condition-and-a-converse"></a>

$$
{\cal N}(r)=o(1)\quad\Longrightarrow\quad
    \sup_{0<t<1}\|\Delta_t P_- a_t\|_2=o(1).
\tag{25.1.52}
$$

 Set $\sigma_t=0$ if $t\le x(0)$. For **real** $r$ the projection $P_-$ may be dropped. There is no requirement of a constant conditional mean.

The converse holds under the following approximation property. For $I_j=((j-1)/k,j/k]$ let

$$
c_j(\zeta)=k\int_{U\in I_j}r(\zeta,w)d\mu_\zeta(w).
$$

 Suppose

<a id="equation-predicting-label-weights-from-first-coordinate-stops-a-necessary-condition-and-a-converse-2"></a>

$$
\lim_{k\to\infty}\limsup_{\rm tests}
      \left\| r-\sum_{j=1}^k c_j(\zeta)\mathbf1_{\{U\in I_j\}}
                                                      \right\|_2=0.
\tag{25.1.53}
$$

 Then it suffices in [(25.1.52)](#equation-predicting-label-weights-from-first-coordinate-stops-a-necessary-condition-and-a-converse) to have convergence at **each fixed rational** level in $(0,1)$. For instance [(25.1.53)](#equation-predicting-label-weights-from-first-coordinate-stops-a-necessary-condition-and-a-converse-2) holds for any fixed finite sum of bounded moving coefficients of $\zeta$ times fixed square-integrable functions of $U$, provided the resulting weight is bounded by one. It also holds with a common modulus of continuity in $U$ for weights depending only on $\zeta,U$.

In particular, for a fixed $0\le a<b\le1$, with $|c|\le1$ and $c$ allowed to change with every test,

<a id="equation-predicting-label-weights-from-first-coordinate-stops-a-necessary-condition-and-a-converse-3"></a>

$$
\boxed{\quad
   {\cal N}(c(\zeta)\mathbf1_{\{a<U\le b\}})=o(1)
    \quad\Longleftrightarrow\quad
   \|\Delta_v P_- c\|_2=o(1)
             \quad\text{for every fixed } a<v<1 .
   \quad}
\tag{25.1.54}
$$

 There is no restriction at the lower endpoint itself. For $c=\bar\zeta^{\,n}$, $n\ge1$ moving, the right side means precisely $\mathbb E(1-|b_v|^{2n})=o(1)$ for each such $v$. The same condition works for $\Re\zeta^n$.

<a id="part-predicting-label-weights-from-first-coordinate-why-the-negative-frequencies-are-predicted"></a>

#### (ii) Why the negative frequencies are predicted

Let $Z\in H^2(\mathcal W)$ represent the analytic orthogonal projection of $\bar r$ in the physical space. Then $\|Z\|\le1$, and $\|M_F^*Z\|={\cal N}(r)$ in Wold notation. We need the uniform estimate

<a id="equation-predicting-label-weights-from-first-coordinate-stops-why-the-negative-frequencies-are-predicted"></a>

$$
\int\|Z(\zeta)\|^4dm(\zeta)\le 2.
\tag{25.1.55}
$$

 Indeed take the conditional pairings of $\bar r$ with the wandering functions. This gives a measurable vector $f(\zeta)$ of norm at most one since the conditional wandering map is an isometry. The common null set can be chosen using a countable dense family. Then $Z=P_+f$ by the definition of the Wold coefficients. For polynomial $f$, $P_+\|Z\|^2=P_+(Z^* f)$, since $Z^*(f-Z)$ has only negative frequencies. For real functions the full squared norm is at most twice the squared norm of their nonnegative projection. Thus $\int\|Z\|^4dm\le2\int\|Z\|^2dm\le2$. Use Fejér means and Fatou for general $f$.

Take any stopping time $\sigma<T$, $b=B_\sigma$, and use common filters $Q_b$ from [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2), sufficiently slow for both singular vectors $1,Z$. By the first line of [(36.1.4)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar),

<a id="equation-predicting-label-weights-from-first-coordinate-stops-why-the-negative-frequencies-are-predicted-2"></a>

$$
\mathbb E\|A_{Q_b}(\zeta)Z(\zeta)-Z(b)\|^2=o(1)
\tag{25.1.56}
$$

 uniformly over these stops. To verify the averaging, the terms $m_b,n_b$ in [(36.1.4)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar), for $Z$, have expectations $\|Z\|^2,\|M_F^*Z\|^2$ by the conditional exit law. Use Cauchy–Schwarz and the slow budget choice. Also $\mathbb E\|(I-A_{Q_b}(\zeta))X(b)\|^2=o(1)$ by the half-disk inequality at the constant input, or [(36.1.31)](normal-actions-at-the-slice-threshold.md#equation-transport-of-the-physical-measures-error-conventions) and its proof. The same is true with $A_{Q_b}^*$ in place of $A_{Q_b}$, since we can use [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) to make $Q_b$ uniformly close to the real segment. The difference of the operator and its adjoint is bounded by twice the imaginary uniform bound, by compression of multiplication. This also holds fiberwise, as follows by the conditional pairings. All filters may be chosen Borel as in [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by).

It follows that

<a id="equation-predicting-label-weights-from-first-coordinate-stops-why-the-negative-frequencies-are-predicted-3"></a>

$$
\mathbb E\left|X(b)^*Z(\zeta)-X(b)^*Z(b)\right|^2=o(1).
\tag{25.1.57}
$$

 Indeed insert $A_{Q_b}$ on $Z$, use [(25.1.56)](#equation-predicting-label-weights-from-first-coordinate-stops-why-the-negative-frequencies-are-predicted-2), and use [(25.1.55)](#equation-predicting-label-weights-from-first-coordinate-stops-why-the-negative-frequencies-are-predicted) with Cauchy–Schwarz on the error. The adjoint difference on $X(b)$ is uniformly bounded in norm and small in second mean, hence small in fourth mean. This argument does not assume that $Z$ is bounded pointwise.

Fix rational $0<t<1$. With $Y_t$ the Wold function of $R_t$ in [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2), we have $\mathbb E\|Y_t(\zeta)-X(b_t)\|^2=o(1)$, as in [(25.1.37)](#equation-labels-and-derivative-energy-the-image-of-a-prefix-of). Here $\|Y_t(\zeta)\|\le1+o(1)$. In conditional pairings,

$$
\overline{a_t(\zeta)}=Y_t(\zeta)^*f(\zeta)+o_{L^2(dm)}(1),
 \qquad
 P_+\overline{a_t}=P_+(Y_t^* Z)+o_{L^2(dm)}(1).
$$

 The first error uses the bound on $r$ and [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2). The second identity uses that $Y_t^*(f-Z)$ has only strict negative frequencies. If the filters in [(25.1.56)](#equation-predicting-label-weights-from-first-coordinate-stops-why-the-negative-frequencies-are-predicted-2) are slower than the original ones for $U$, [(25.1.57)](#equation-predicting-label-weights-from-first-coordinate-stops-why-the-negative-frequencies-are-predicted-3) is unchanged since $X(b_t)$ is intrinsic. By [(25.1.55)](#equation-predicting-label-weights-from-first-coordinate-stops-why-the-negative-frequencies-are-predicted) and [(25.1.57)](#equation-predicting-label-weights-from-first-coordinate-stops-why-the-negative-frequencies-are-predicted-3), $Y_t^*Z$ is within $o(1)$ in second mean of the variable $X(b_t)^*Z(b_t)$, measurable at $\sigma_t$.

For a scalar $u\in L^2(dm)$, conditional variance at any stopped point splits orthogonally between $P_+u$ and $P_-u$. Indeed after subtracting the respective Poisson values, the cross term integrates to zero by the mean value formula for a product of two analytic Hardy functions, after conjugating the negative part. Consequently $\|\Delta_t P_+u\|_2\le\|\Delta_t u\|_2$. Apply this to $Y_t^* Z$ and conjugate to obtain [(25.1.52)](#equation-predicting-label-weights-from-first-coordinate-stops-a-necessary-condition-and-a-converse) at each rational level. For real $a_t$ the two variance terms are equal. For uniformity use $\|a_t-a_s\|_\infty\le|t-s|$ by conditional uniformity of $U$, and $\|\Delta_t u\|_2\le\|\Delta_s u\|_2$ for $s\le t$ by ordering of the stopping times. A fixed rational grid and the bound $t$ near zero suffice.

<a id="part-predicting-label-weights-from-first-coordinate-testing-a-predictable-coefficient"></a>

#### (iii) Testing a predictable coefficient

For fixed rationals $0<v<w\le1$ suppose $|c|\le1$ and $\|\Delta_v P_-c\|_2=o(1)$. Then

<a id="equation-predicting-label-weights-from-first-coordinate-stops-testing-a-predictable-coefficient"></a>

$$
{\cal N}(c(\zeta)\mathbf1_{\{v<U\le w\}})=o(1).
\tag{25.1.58}
$$

 For the part $P_+c$, use the same fourth-norm bound as in [(25.1.55)](#equation-predicting-label-weights-from-first-coordinate-stops-why-the-negative-frequencies-are-predicted), and replace the indicator by $R_w-R_v$ with $R_1=1$. The difference tends to zero in fourth norm by boundedness and [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2). Hence the product error tends to zero in second norm. The replaced product is analytic in the closure, but we need its pairing against $FG$ with $G$ of unit second norm. In detail, [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) permits this multiplier: first test polynomial $G$ and approximate $P_+c$ in $H^2$ by polynomials. The bound on the integrated error is

$$
\left|\int E(P_+c)(R_w-R_v)G\,d\mu\right|
       \le (2+o(1))\rho\,\|P_+c\|_2\|G\|_{L^2(\mu)}
$$

 by conditional Cauchy–Schwarz and then Cauchy–Schwarz on the circle. This also gives the result by density.

For the other part, replace $(P_-c)(\zeta)$ by $C=\mathbb E[(P_-c)(\zeta)\mid\mathcal F_{\sigma_v}]$ at cost $o(1)$ in second mean. The fourth norms of $P_-c,C$ are bounded by [(25.1.55)](#equation-predicting-label-weights-from-first-coordinate-stops-why-the-negative-frequencies-are-predicted) for the scalar projection, the triangle inequality and Jensen. For either $j=v,w$ replace $\mathbf1_{\{U\le j\}}$ by $\bar V_{b_j}$ when $j<1$, or keep 1 at $j=1$. In this replacement $C$ can first be clipped at any large fixed bound, using [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) for the clipped part. For the remainder, the squared conditional norm in $w$ of either factor is at most one for almost every terminal point given the path. Thus the second norm cost of the remainder is at most twice the second norm of the tail of $C$, uniformly small. It follows that the replacement error after multiplication by $C$ is $o(1)$ in second mean. Use the difference of the two tails $1-\bar V_{b_j}$, using zero for the final tail. Given the path through $b_j$, [(25.1.22)](#equation-ordering-independent-samples-from-one-fiber-conditioning-on-past-samples-without-losing) bounds the resulting integral against $FG$ by $(\tau+\rho)|C|\|G\|_{L^2(\mu_{b_j})}$. Averaging costs at most $(\tau+\rho)\|C\|_2\|G\|_{L^2(\mu)}$ by the conditional exit law. This proves [(25.1.58)](#equation-predicting-label-weights-from-first-coordinate-stops-testing-a-predictable-coefficient).

<a id="part-predicting-label-weights-from-first-coordinate-the-approximation-step"></a>

#### (iv) The approximation step

Fix $k$. By [(25.1.52)](#equation-predicting-label-weights-from-first-coordinate-stops-a-necessary-condition-and-a-converse) at fixed rational points and the ordering of the stops, each $P_-c_j$, $j<k$, has prediction error $o_k(1)$ at $j/k$, using a difference of two prefixes and $a_0=0$. Apply [(25.1.58)](#equation-predicting-label-weights-from-first-coordinate-stops-testing-a-predictable-coefficient) to $c_j$ on the **next** interval $I_{j+1}$, and put zero on the first interval. For this new sum ${\cal N}=o_k(1)$. It approximates $r$ in the iterated limit of [(25.1.53)](#equation-predicting-label-weights-from-first-coordinate-stops-a-necessary-condition-and-a-converse-2). Indeed first approximate $r$ to fixed tolerance by a sum for some fixed grid $k_0$. Taking bin averages and shifting them right by one bin is a contraction from $L^2(\mu)$ to $L^2(\mu)$ by conditional uniformity. On the fixed $k_0$ sum the averaging and shift change values only within $2/k$ of its endpoints, with absolute error at most two. Let $k\to\infty$ after the test limit and then decrease the tolerance. The functional ${\cal N}$ is Lipschitz in the second norm by $|F|\le1$. This proves the converse. For [(25.1.54)](#equation-predicting-label-weights-from-first-coordinate-stops-a-necessary-condition-and-a-converse-3) note $a_t=|[0,t]\cap(a,b]|c$, which proves both directions.

The condition [(25.1.53)](#equation-predicting-label-weights-from-first-coordinate-stops-a-necessary-condition-and-a-converse-2) cannot be suppressed in this proof. Oscillations within the label or a dependence on $w$ invisible in these integrals need separate control. The criterion identifies some allowed and forbidden changes to bad tests. Its hypotheses do not include unrestricted quadratic approximation as a conclusion.

<a id="part-predicting-label-weights-from-first-coordinate-real-probability-changes-and-a-counterexample"></a>

#### (v) Real probability changes and a counterexample

Let $0\le r\le C$ with $\int r\,d\mu_\zeta=1$ a.e., for fixed $C$. With [(25.1.53)](#equation-predicting-label-weights-from-first-coordinate-stops-a-necessary-condition-and-a-converse-2) the following three assertions are equivalent, after harmless constant rescaling of the statements for weights in the unit ball:

<a id="equation-predicting-label-weights-from-first-coordinate-stops-real-probability-changes-and-a-counterexample"></a>

$$
\begin{array}{ll}
 {\rm (i)}&{\cal N}(r)=o(1),\\
 {\rm (ii)}&\|\Delta_t a_t\|_2=o(1)
                  \text{ at each fixed interior rational }t,\\
 {\rm (iii)}&\text{there are regular polynomial laws }\nu
           \text{ satisfying (11.1.19) for the same }F
                   \text{ with }\|\nu-r\mu\|_{\rm TV}=o(1).
 \end{array}
\tag{25.1.59}
$$

 [Proposition 25.1.8(i)](#part-predicting-label-weights-from-first-coordinate-a-necessary-condition-and-a-converse)–[Proposition 25.1.8(iv)](#part-predicting-label-weights-from-first-coordinate-the-approximation-step) prove the equivalence of (i),(ii). The implication (i) to (iii) is [(25.1.51)](#equation-converting-average-errors-to-conditional-bounds-two-variants). For (iii) to (ii), use common slow filters at the old hit $b_t$. By [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by) for the new law the terminal conditional mass $\int q_{b_t}\,d\nu_\zeta$ is within $o(1)$ in first mean of $x^\nu(b_t)$, which is measurable at that stop. By variation convergence, boundedness of $r$, and [(25.1.43)](#equation-changing-the-law-of-the-label-at-reading-the-label-at-arbitrary-stopping) in the old law the same mass equals $a_t(\zeta)+o(1)$ in first mean. All compared masses are bounded, so also in second norm. This proves (ii). In particular the equivalence avoids testing an unrestricted column directly against a variation difference, which would not be justified.

Here is a counterexample to (ii) implying (i) without [(25.1.53)](#equation-predicting-label-weights-from-first-coordinate-stops-a-necessary-condition-and-a-converse-2), on **any** sequence of tests being considered. Take an index $j$ with $\int |F_j|^2d\mu\ge\delta^2/m$, and set

$$
d_N(\zeta,w)=w^N F_j(\zeta,w),\qquad
     r_N=1+\tfrac14\left(\Re d_N-\int\Re d_Nd\mu_\zeta\right).
$$

 This density has conditional mean one and lies between $1/2$ and $3/2$. For each individual test the Riemann–Lebesgue lemma in the absolutely continuous $w$-fibers and dominated convergence give

$$
\left\|\int_{\{U\le t\}} d_N\,d\mu_\zeta\right\|_{L^2(dm)}
             \to0,\qquad \int d_N^2d\mu\to0
                                  \quad(N\to\infty).
$$

 The first convergence is uniform in $t$ by a finite grid and conditional uniformity. Take $N$ sufficiently large for each test, giving $a_t=t+o_{L^2}(1)$ uniformly. But the column $w^N e_j$ gives

$$
{\cal N}(r_N)\ge\left|\int r_N d_N\,d\mu\right|
                        \ge\delta^2/(8m)-o(1).
$$

 Since this column is bounded by one, (iii) also fails. Thus the prediction condition alone cannot control arbitrarily fine changes of measure, even with upper and lower density bounds. This example is conditional on the original sequence. It is not a counterexample to corona.

<a id="proposition-pathwise-domination-of-adjoint-energy"></a>

### Proposition 25.1.9. Pathwise domination of adjoint energy (conditional)

Assume [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) and $S_z\le1$. Use [Proposition 25.1.8](#proposition-predicting-label-weights-from-first-coordinate-stops) and [Proposition 25.1.5](#proposition-labels-and-derivative-energy). The same regularity assumptions apply. All laws have Haar first marginal. The label $U$ is the original exactly uniform one.

<a id="part-pathwise-domination-of-adjoint-energy-statement"></a>

#### (i) Statement

Allow a moving finite array $r=(r_i)$ of measurable functions, with

<a id="equation-pathwise-domination-of-adjoint-energy-statement"></a>

$$
\sum_i|r_i|^2\le1,\qquad
       \sum_i{\cal N}(r_i)^2=o(1).
\tag{25.1.60}
$$

 For scalar $r$ this is the null test in [Proposition 25.1.8](#proposition-predicting-label-weights-from-first-coordinate-stops). Denote the physical analytic projection of $\bar r$ by $y$, and its Wold function by $Z$, with squared norms summed in the array. In particular one may take **any** algebra row $g$ of pointwise norm at most one for $r$, of arbitrary length. Then $y_i=M_{g_i}^*1$, and the second condition follows from [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) by testing with $g_i G$, since $\sum_i\|g_i E\|_{L^2(\mu)}^2\le\rho^2$. On the stopped Brownian motion from zero put $Z_s=Z(B_s)$, $x_s=\|X(B_s)\|^2$, and

$$
A_s^Z=2\int_0^s\|Z'(B_v)\|^2dv,\qquad s\le T .
$$

 There is a joint control over **all** time intervals:

<a id="equation-pathwise-domination-of-adjoint-energy-statement-2"></a>

$$
\boxed{\begin{aligned}
  \mathbb E\sup_{0\le s\le v\le T}
    \left|\|Z_v-Z_s\|^2-(A_v^Z-A_s^Z)\right|&=o(1),\\
  \mathbb E\sup_{0\le s\le v\le T}
    \left(A_v^Z-A_s^Z-(x_v-x_s)\right)_+&=o(1).
 \end{aligned}}
\tag{25.1.61}
$$

 In particular

<a id="equation-pathwise-domination-of-adjoint-energy-statement-3"></a>

$$
\int\left(\int |y|^2d\mu_\zeta-1\right)_+dm(\zeta)=o(1),
      \qquad
      \mathbb E\sup_{s\le T}(\|Z_s\|^2-x_s)_+=o(1).
\tag{25.1.62}
$$

 One may choose the array afresh for each test. There is no pathwise supremum over different arrays in these formulas.

<a id="part-pathwise-domination-of-adjoint-energy-identifying-the-stopped-vector"></a>

#### (ii) Identifying the stopped vector

Write $P$ for physical analytic projection and let $[\,\cdot\,]$ carry an analytic vector to its Wold function. For fixed rational $0<t<1$ set

$$
W_t=[P(\mathbf1_{\{U\le t\}}\bar r)].
$$

 Use $W_0=0,\ W_1=Z$ and $\sigma_0=0,\sigma_1=T$. Then

<a id="equation-pathwise-domination-of-adjoint-energy-identifying-the-stopped-vector"></a>

$$
\mathbb E\|W_t(\zeta)-Z_{\sigma_t}\|^2=o(1).
\tag{25.1.63}
$$

 To see this use common slow filters for [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center), [(25.1.60)](#equation-pathwise-domination-of-adjoint-energy-statement) as in [(25.1.56)](#equation-predicting-label-weights-from-first-coordinate-stops-why-the-negative-frequencies-are-predicted-2). That formula and [(25.1.55)](#equation-predicting-label-weights-from-first-coordinate-stops-why-the-negative-frequencies-are-predicted) hold in the array space. For the former, sum [(36.1.4)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar) over components before Cauchy–Schwarz, using the total norm and total squared adjoint error. For the latter the conditional vector $f$ of the array still has norm at most one. The same filters work in [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2): changing to slower accuracy leaves the approximation to $U$ unchanged by [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by) and the common intrinsic $X(b_t)$.

Write $R=R_t$ and $b=b_t$. As $M_R$ differs from its adjoint by $o(1)$ in operator norm,

$$
M_R y=M_R^*y+o(1)
                    =P(\bar R\bar r)+o(1)=[\,\cdot\,]^{-1}W_t+o(1).
$$

 This uses exactly the pointwise bound on $r$. Moreover $\|(M_{R-R^2})y\|_2=o(1)$, by applying the same argument to $R-R^2$, which is uniformly almost real and tends to zero in $L^2(\mu)$. It follows that

<a id="equation-pathwise-domination-of-adjoint-energy-identifying-the-stopped-vector-2"></a>

$$
\begin{aligned}
  \mathbb E\int |Q_b-R|^2|y|^2\,d\mu_\zeta
       &\le\int(\Re R-|R|^2+o(1))|y|^2d\mu=o(1).
 \end{aligned}
\tag{25.1.64}
$$

 Indeed given the terminal point the average of $Q_b$ is $R$, and $|Q_b|^2\le\Re Q_b+o(1)$ uniformly. For the last bound replace the factor by $\Re(R-R^2)$ up to uniform $o(1)$, and use Cauchy–Schwarz. Thus the averaged filter can be used on $Z$ in [(25.1.56)](#equation-predicting-label-weights-from-first-coordinate-stops-why-the-negative-frequencies-are-predicted-2), proving [(25.1.63)](#equation-pathwise-domination-of-adjoint-energy-identifying-the-stopped-vector). At 0, $\|Z(0)\|=o(1)$: [(36.1.4)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar) with $b=0$ gives this since $L_Q(0)=0$ for each component, summing by the same inequality. At 1 the assertion is exact.

For later use, for any fixed rationals $0\le t<u\le1$,

<a id="equation-pathwise-domination-of-adjoint-energy-identifying-the-stopped-vector-3"></a>

$$
\|W_u-W_t\|_{L^4(dm)}^4\le2(u-t)^2,\qquad
 \mathbb E\left[\|(W_u-W_t)(\zeta)\|^2
                       \mid\mathcal F_{\sigma_t}\right]
       \le u-t+\|(W_u-W_t)(b_t)\|^2,
\tag{25.1.65}
$$

 where $b_0=0$. For the first, repeat [(25.1.55)](#equation-predicting-label-weights-from-first-coordinate-stops-why-the-negative-frequencies-are-predicted) on the conditional vector of the input, which has norm at most $\sqrt{u-t}$ by uniformity. For the second, the input vector has the same bound at the exit and analytic and strictly negative projections have orthogonal centered increments for every Poisson law as in [Proposition 25.1.9(ii)](#part-pathwise-domination-of-adjoint-energy-identifying-the-stopped-vector), also for Hilbert space values. The expectation of the final term is $o(1)$, by [(25.1.63)](#equation-pathwise-domination-of-adjoint-energy-identifying-the-stopped-vector), conditioning on $\mathcal F_{\sigma_t}$, and the martingale property of $Z_s$. This conditional variance bound is what gives the sharp factor one.

<a id="part-pathwise-domination-of-adjoint-energy-increment-bounds-on-a-finite-grid"></a>

#### (iii) Increment bounds on a finite grid

For any stopping time $\sigma<T$ the terminal frozen pairing satisfies

<a id="equation-pathwise-domination-of-adjoint-energy-increment-bounds-on-a-finite-grid"></a>

$$
\mathbb E\left|Z_\sigma^*(Z_T-Z_\sigma)\right|=o(1).
\tag{25.1.66}
$$

 Use [(25.1.56)](#equation-predicting-label-weights-from-first-coordinate-stops-why-the-negative-frequencies-are-predicted-2) and Cauchy–Schwarz as in [(25.1.57)](#equation-predicting-label-weights-from-first-coordinate-stops-why-the-negative-frequencies-are-predicted-3), this time with constant direction $Z_\sigma$ at the stop. Given the past, the squared mean of $(I-A_{Q_{B_\sigma}}^*)Z_\sigma$ is at most $o(1)\|Z_\sigma\|^2$, by the half-disk bound on constants and uniform almost reality. The expectation of the latter squared norm is at most one. This proves [(25.1.66)](#equation-pathwise-domination-of-adjoint-energy-increment-bounds-on-a-finite-grid). It holds with any later stopping time in place of $T$, by conditional expectation.

Fix a grid $t_j=j/k,\ 0\le j\le k$ and denote the hits by $\sigma_j$ in this section, including the two endpoints. Write $D_j=Z_{\sigma_j}-Z_{\sigma_{j-1}}$, $d_j=\|D_j\|^2$, and $h=1/k$. It follows from [(25.1.66)](#equation-pathwise-domination-of-adjoint-energy-increment-bounds-on-a-finite-grid) at the two ends of an earlier increment that distinct $D_j$ have inner products tending to zero in first mean for each fixed grid. Consequently squared distances between grid values equal the intervening sums of $d_j$ to $o_k(1)$ in first mean simultaneously on this grid.

We claim

<a id="equation-pathwise-domination-of-adjoint-energy-increment-bounds-on-a-finite-grid-2"></a>

$$
\mathbb E\max_{0\le i\le l\le k}
       \left(\sum_{i<j\le l} d_j-(l-i)h\right)_+
                                  \le C/\sqrt{k}+o_k(1).
\tag{25.1.67}
$$

 Subtract from each squared increment its conditional expectation at $\sigma_{j-1}$. By [(25.1.63)](#equation-pathwise-domination-of-adjoint-energy-identifying-the-stopped-vector) and [(25.1.65)](#equation-pathwise-domination-of-adjoint-energy-identifying-the-stopped-vector-3) the positive excess of that conditional expectation over $h$ has expectation $o_k(1)$ for each $j$. To control the centered differences in the maximal partial sums, clip $d_j$ above at a fixed absolute constant, say 4. They change in first mean by at most $C h^2+o_k(1)$, and the clipped second moments are at most $2 h^2+o_k(1)$. Indeed by [(25.1.63)](#equation-pathwise-domination-of-adjoint-energy-identifying-the-stopped-vector) each $d_j$ is within $o_k(1)$ in first mean of $\|(W_{t_j}-W_{t_{j-1}})(\zeta)\|^2$, whose second moment is at most $2h^2$. Use Lipschitz continuity of the clipped square and the positive tail function. The centered clipped differences are orthogonal martingale differences, so Doob's inequality gives a bound $C/\sqrt{k}+o_k(1)$ in first mean for their maximal partial sums. Differences of partial sums and the total clipping error give [(25.1.67)](#equation-pathwise-domination-of-adjoint-energy-increment-bounds-on-a-finite-grid-2).

The path oscillation in each grid segment is also controlled:

<a id="equation-pathwise-domination-of-adjoint-energy-increment-bounds-on-a-finite-grid-3"></a>

$$
\mathbb E\max_j\sup_{\sigma_{j-1}\le s\le\sigma_j}
          \|Z_s-Z_{\sigma_{j-1}}\|^2
                              \le C/\sqrt{k}+o_k(1).
\tag{25.1.68}
$$

 Within this segment the difference is the conditional expectation of $D_j$. Replace its terminal value by the $W$ difference in [(25.1.65)](#equation-pathwise-domination-of-adjoint-energy-identifying-the-stopped-vector-3) at cost $o_k(1)$ in the second norm of the maximal function by [(25.1.63)](#equation-pathwise-domination-of-adjoint-energy-identifying-the-stopped-vector) and Doob. The fourth moments of the maxima of the replacing martingales sum to $O(kh^2)=O(1/k)$ by [(25.1.65)](#equation-pathwise-domination-of-adjoint-energy-identifying-the-stopped-vector-3) and Doob. This proves [(25.1.68)](#equation-pathwise-domination-of-adjoint-energy-increment-bounds-on-a-finite-grid-3). All replacements here are on a **fixed** grid before increasing $k$.

<a id="part-pathwise-domination-of-adjoint-energy-from-grid-values-to-all-times-and-energy"></a>

#### (iv) From grid values to all times and energy

By [(25.1.55)](#equation-predicting-label-weights-from-first-coordinate-stops-why-the-negative-frequencies-are-predicted) and Doob, $\sup_{s\le T}\|Z_s\|$ has bounded fourth norm. Therefore [(25.1.68)](#equation-pathwise-domination-of-adjoint-energy-increment-bounds-on-a-finite-grid-3), the grid orthogonality and [(25.1.67)](#equation-pathwise-domination-of-adjoint-energy-increment-bounds-on-a-finite-grid-2), followed by [(25.1.35)](#equation-labels-and-derivative-energy-an-increasing-clock) to control the changes of $x_s$ within the grid segments, imply

<a id="equation-pathwise-domination-of-adjoint-energy-from-grid-values-to-all-times"></a>

$$
\begin{aligned}
 \mathbb E\sup_{s\le v\le T}
       (\|Z_v-Z_s\|^2-(x_v-x_s))_+&=o(1),\\
 \mathbb E\sup_{s\le v\le T}|Z_s^*(Z_v-Z_s)|&=o(1).
 \end{aligned}
\tag{25.1.69}
$$

 For the second line first use [(25.1.66)](#equation-pathwise-domination-of-adjoint-energy-increment-bounds-on-a-finite-grid) for every grid pair. To pass in either line, replace each time by the left end of its grid segment. The products of the oscillation in [(25.1.68)](#equation-pathwise-domination-of-adjoint-energy-increment-bounds-on-a-finite-grid-3) and the full maximum cost $O(k^{-1/4})+o_k(1)$ in first mean. The $x$ error costs $O(1/k)+o(1)$ by [(25.1.35)](#equation-labels-and-derivative-energy-an-increasing-clock) and continuity at hits. Now let $k\to\infty$. The second line shows uniformly that squared distances agree with increments of the squared norms in first mean.

We include a direct check for the clock of $Z$ which works in arbitrary array dimension. In Itô's formula

$$
\|Z_s\|^2=\|Z_0\|^2+A_s^Z+M_s,\qquad
        M_s=2\Re\int_0^s Z_v^*\,dZ_v ,
$$

 the maximal real martingale tends to zero in probability. Indeed, replace its integrand on the $j$-th segment by $Z_{\sigma_{j-1}}^*$. For any fixed grid the resulting maximal integral tends to zero in probability by [(25.1.66)](#equation-pathwise-domination-of-adjoint-energy-increment-bounds-on-a-finite-grid), or by [(25.1.69)](#equation-pathwise-domination-of-adjoint-energy-from-grid-values-to-all-times). The quadratic variation of the difference is at most four times the squared maximum oscillation in [(25.1.68)](#equation-pathwise-domination-of-adjoint-energy-increment-bounds-on-a-finite-grid-3) times $A_T^Z$, and $\mathbb E A_T^Z\le1$. Thus it tends to zero in probability in the iterated limit. A continuous local martingale with small quadratic variation is small in probability uniformly in time, by stopping at a fixed variation threshold and using the second-moment maximal inequality, then decreasing the threshold.

For first-mean convergence, the future expected $A^Z$ increment at each time is at most one, since $Z$ is the analytic projection of a conditional vector of norm at most one. This follows from the same orthogonal splitting as in [(25.1.65)](#equation-pathwise-domination-of-adjoint-energy-identifying-the-stopped-vector-3) and the stopped isometry. Hence $\mathbb E(A_T^Z)^2\le 2\mathbb E A_T^Z\le2$ by integrating the conditional estimate against the adapted density of $dA^Z$. The preceding display and the fourth-norm maximal bound now give uniform integrability of $\sup|M_s|$. This proves [(25.1.61)](#equation-pathwise-domination-of-adjoint-energy-statement-2) and [(25.1.62)](#equation-pathwise-domination-of-adjoint-energy-statement-3), since $Z_0=o(1)$. Hardy martingales here admit their continuous versions up to exit: one can approximate in second norm by polynomials and use Doob's inequality for uniform convergence along a subsequence.

The estimate has no positive lower constant for any nontrivial adjoint. For instance $r=F$ has $Z=o(1)$ although the original gap never disappears. Thus [(25.1.61)](#equation-pathwise-domination-of-adjoint-energy-statement-2) is an all-scale upper comparison, not a proof of strictness.

<a id="part-pathwise-domination-of-adjoint-energy-uniform-prediction-against-conditionally-bounded-columns"></a>

#### (v) Uniform prediction against conditionally bounded columns

There is a stronger version of [(25.1.52)](#equation-predicting-label-weights-from-first-coordinate-stops-a-necessary-condition-and-a-converse). Let $G=(G_i)$ be any array in the analytic closure with $\int |G|^2d\mu_\zeta\le1$ a.e., and put

$$
c_t(\zeta)=\int_{\{U\le t\}}\sum_i r_i G_i\,d\mu_\zeta.
$$

 Then

<a id="equation-pathwise-domination-of-adjoint-energy-uniform-prediction-against-conditionally-bounded-columns"></a>

$$
\sup_{0<t<1,\,G}\|\Delta_t P_- c_t\|_2=o(1).
\tag{25.1.70}
$$

 To prove this at a fixed rational $t$, denote the Wold function of $G$ by $Y$, an analytic contraction. The conditional vector of $\bar r\mathbf1_{\{U\le t\}}$ has analytic projection $W_t$, so $P_+\bar c_t=P_+(Y^* W_t)$ exactly. By [(25.1.63)](#equation-pathwise-domination-of-adjoint-energy-identifying-the-stopped-vector) replace $Y(\zeta)^*W_t(\zeta)$ in second mean by $Y(\zeta)^*Z_{\sigma_t}$. For any scalar analytic Hardy function $h$, this last variable pairs to zero against $h(\zeta)-h(b_t)$ in the complex Hilbert inner product, by conditioning at the hit and applying the Poisson formula to $Y h$. Take $h=P_+\bar c_t$. Pairing the original $Y^*W_t$ with the same increment gives exactly $\|\Delta_t h\|_2^2$ by the centered orthogonality in [Proposition 25.1.9(ii)](#part-pathwise-domination-of-adjoint-energy-identifying-the-stopped-vector). Thus $\|\Delta_t h\|_2=o(1)$. The finite grid argument now uses $\|c_t-c_s\|_\infty\le\sqrt{|t-s|}$, giving [(25.1.70)](#equation-pathwise-domination-of-adjoint-energy-uniform-prediction-against-conditionally-bounded-columns).

<a id="proposition-the-old-component-of-adaptive-adjoint-energy"></a>

### Proposition 25.1.10. The old component of adaptive adjoint energy (conditional)

Under the hypotheses of [Proposition 25.4.5](#proposition-energy-comparison-over-all-adaptive-intervals) there is a two-sided comparison after subtracting the gain in the adjoint projection on a specified earlier part of the physical law. A construction on the single first axis shows why a reverse estimate for the full gain needs further hypotheses. The construction changes the guaranteed parent gap from $\delta$ to $\delta/3$ and preserves the filters on the particular sequence. No strict endpoint estimate follows.

<a id="part-the-old-component-of-adaptive-adjoint-the-comparison"></a>

#### (i) The comparison

Write $A=A(\mathbb D^2)$, with Euclidean norms, normalized Haar measures and $\delta\le |F|\le1$ on the **closed bidisk**, at fixed length $m$. Use $S_z(m,\delta)\le1$ and the regular dual tests of [(25.4.9)](#equation-adaptive-pairs-of-stopped-histories-admissible-observations-and-the-law)–[(25.4.10)](#equation-adaptive-pairs-of-stopped-histories-a-decreasing-physical-event). In particular $(F-E)\mu\perp A^m$ in the bilinear pairing and $\|E\|_{2,\mu}=o(1)$. Take the joint histories there, nested in any finite chain $\mathcal F_i$, $0\le i\le n$. Before tilting by the density of $\mu$ at the exits, the conditional exit law given each history is product Poisson from the observed interior centers $b_i,c_i$. After tilting, the physical marginal is $\mu$ and the conditional law is

$$
\nu_i=P_{b_i}(z)P_{c_i}(w)\mu/\mu(P_{b_i}P_{c_i}).
$$

 All expectations below are after tilting. Use also the single-coordinate version with just $P_{b_i}$, as in [Proposition 25.4.5](#proposition-energy-comparison-over-all-adaptive-intervals). No bound on $n$ is assumed.

Use [(25.4.14)](#equation-one-fixed-subspace-for-all-pairs-of-a-fixed-subspace-and-an-explicit)–[(25.4.19)](#equation-one-fixed-subspace-for-all-pairs-of-the-corrected-row-has-exact-orthogonal-2). In $H=\overline A^{\,L^2(\mu)}$ put $K=H\ominus zwH$, or $H\ominus zH$ in the one-axis case. Let $Q_i$ be projection in the joint second norm onto the space $\mathcal K_i$ of history-measurable choices from $K$, acting entrywise. Use $\mathcal H_i$ for the corresponding choices from $H$. These projections are nested. At each history they use the current metric $\nu_i$ and the fixed complement $K$ of $D_iH$, where $D_i=\beta_{b_i}(z)\beta_{c_i}(w)$ with the second factor omitted for one axis and $\beta_b(z)=(z-b)/(1-\bar b z)$. Put

$$
X_i=Q_i1,\qquad Z_i=Q_i F^*,\qquad
 B_i^Y=\mathbb E[|Y_i|^2\mid\mathcal F_i],\qquad
 \Delta A_i^Y=\mathbb E[|Y_i-Y_{i-1}|^2\mid\mathcal F_{i-1}],
 \qquad A_0^Y=0.
$$

 Write $\Delta_{ij}A=A_j-A_i$. Take one common choice of analytic residuals as in [Proposition 25.4.3](#proposition-adaptive-pairs-of-stopped-histories) $q_i$ at the histories, with

$$
q_i\in D_i A,\quad 1-q_i=FY_i^{\rm slice},\quad
 \sup_i\|\operatorname{dist}(q_i,[0,1])\|_\infty=o(1).
$$

 The underlying slice columns can be obtained with slack and Borel choices on compact subdisks, using local correction as in [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) and a countable cover. Apply [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) to the residual on each axis, so it stays divisible by the slice factor and its complement still has a column through $F$. Multiply the two residuals for a pair. The accuracies tend to zero slowly enough that $\|E\|_2\sup_i\|Y_i^{\rm slice}\|_\infty=o(1)$. Here and below suprema for the choices include the possible histories. In particular

$$
q_i=1-X_i+o_2(1),\qquad q_i(1-q_i)=o_2(1)
$$

 at any stopping time of the chain, by [Proposition 25.4.3(ii)](#part-adaptive-pairs-of-stopped-histories-a-decreasing-physical-event) and [Proposition 25.4.5(ii)](#part-energy-comparison-over-all-adaptive-intervals-comparing-two-arbitrary-stops). All these optional assertions use the conditional-law hypothesis at the selected observations, obtained by partitioning over the possible indices. The error is uniform for a single selected observation.

Fix $0<h<1$, $M=\lceil h^{-2}\rceil$. Start the first block at $\tau=0$. End each block at the first $i>\tau$ for which

$$
p_i=\mathbb E[|X_i-X_\tau|^2\mid\mathcal F_i]\ge h
$$

 and use $n$ if there is no such index. Set $p_\tau=0$. Call the endpoint $\sigma$. Begin again at $\sigma$ until $n$ or the cap of $M$ blocks. These are stopping times because $p_i$ is an observable conditional integral on $\{\tau\le i\}$. On each block set

<a id="equation-the-old-component-of-adaptive-adjoint-energy-the-comparison"></a>

$$
W_i=Q_i[(1-q_\tau)F^*],\qquad
      \Delta A_i^O=\mathbb E[|W_i-W_{i-1}|^2\mid\mathcal F_{i-1}]
                 \quad(\tau<i\le\sigma).
\tag{25.1.71}
$$

 Concatenate these increments, starting at zero, and put them equal to zero after the cap. The two $W$'s on each edge use the same choice of $q_\tau$, also on the first edge after a new starting point. Equivalently use the increments of $(Q_i-Q_\tau)[(1-q_\tau)F^*]$. The clock $A^O$ measures the gain on the part already reached at the start of a block, up to the approximation in [Proposition 25.4.3](#proposition-adaptive-pairs-of-stopped-histories) of $1-q_\tau$ by an indicator.

Let $K_0\ge1$ be a disk corona bound with slack at $m,\delta$ and $c=(2K_0+K_0^2)^{-1}$, or $c=1/K_0$ on one axis. Then for $J=A^Z-A^O$,

<a id="equation-the-old-component-of-adaptive-adjoint-energy-the-comparison-2"></a>

$$
\boxed{\quad
 \limsup_{\rm tests}\mathbb E\max_{0\le i\le j\le n}
  \left\{(c^2\Delta_{ij}A^X-\Delta_{ij}J)_+
                  +(\Delta_{ij}J-\Delta_{ij}A^X)_+\right\}
       \le C\sqrt h .
 \quad}
\tag{25.1.72}
$$

 The constant is absolute. The test limit is uniform over the stated chains. Take it first for fixed $h$, then send $h$ to zero.

<a id="part-the-old-component-of-adaptive-adjoint-proof-including-a-terminal-jump-in-a-block"></a>

#### (ii) Proof, including a terminal jump in a block

Throughout this section $o_h(1)$ tends to zero at fixed $h$. Use the two bounded processes

$$
U_i=Q_i q_\tau,\quad \widehat p_i=B_i^U,\qquad
  G_i=B_i^Z-B_i^W,\qquad \tau\le i\le\sigma .
$$

 In the paired case an earlier vector need not have a uniformly bounded norm in a later metric. This is why we use $\widehat p$ and the difference of the two current conditional squares here. In particular we need no uniform upper bound on $p_i$ at the terminal jump.

At any stop $i$ in the block,

$$
U_i=X_i-X_\tau+o_2(1),\qquad
 Q_i(q_\tau F^*)=Q_i[F^*(X_i-X_\tau)]+o_2(1).
$$

 For the first identity project $q_\tau=1-X_\tau+o_2(1)$. For the second, $Q_i$ commutes with $q_\tau$ and $q_i$ up to operator norm $o(1)$ by [Proposition 25.4.5(ii)](#part-energy-comparison-over-all-adaptive-intervals-comparing-two-arbitrary-stops). Indeed both multipliers preserve the analytic space and its $D_i$-multiple, and have uniformly small imaginary part. Also $q_i Z_i=o_2(1)$ since $Q_i q_i Z_i=0$. Now use $X_i-X_\tau=q_\tau-q_i+o_2(1)$. Furthermore the two vectors $Q_i(q_\tau F^*)$ and $W_i$ have conditional inner product of first norm $o(1)$. After commuting the factors it suffices to bound $\|q_\tau(1-\bar q_\tau)Z_i\|_2$, which is $o(1)$ by commuting again onto the bounded input $F^*$ and using almost reality and $q_\tau(1-q_\tau)=o_2(1)$. Since the vectors sum to $Z_i$,

<a id="equation-the-old-component-of-adaptive-adjoint-energy-proof-including-a-terminal-jump-in"></a>

$$
\mathbb E|\widehat p_i-p_i|=o(1),\qquad
 \mathbb E\{(G_i-\widehat p_i)_++(c^2\widehat p_i-G_i)_+\}=o(1).
\tag{25.1.73}
$$

 For the latter use the conditional bounds $c,1$ on $u\mapsto Q_i(F^*u)$ for $u\in\mathcal K_i$, applied to $U_i$. The lower bound is in the current metric. As in [Proposition 25.4.5](#proposition-energy-comparison-over-all-adaptive-intervals), the two frozen disk columns $Y_b(w),Y_c(z)$ give $Y_b+(1-FY_b)Y_c$ of norm at most $2K_0+K_0^2$ inverting $F$ modulo $D_i A$. Compression of the analytic multipliers respects this product, so the compressed row times its adjoint is at least $c^2 I$. The same proof uses $Y_b$ alone on one axis.

The two positive violations in [(25.1.73)](#equation-the-old-component-of-adaptive-adjoint-energy-proof-including-a-terminal-jump-in) and $(\widehat p_i-p_i)_+$ are bounded because the three projected inputs defining $\widehat p,B^Z,B^W$ are bounded. Their maxima on the block tend to zero in second norm. Indeed stop at a first crossing of a fixed positive threshold or the endpoint and use [(25.1.73)](#equation-the-old-component-of-adaptive-adjoint-energy-proof-including-a-terminal-jump-in), then use boundedness. This applies also to the maximum over the at most $M$ blocks at fixed $h$. We have $\widehat p_\tau=0$ and $G_\tau=o_2(1)$.

On each block $\widehat p,B^Z,B^W$ are bounded nonnegative submartingales with predictable parts given by the conditional squared increments of their vectors. The projected input is fixed from $\tau$ onwards. On $\{\tau<i\le\sigma\}$ projection orthogonality to the earlier space can be tested against earlier bounded history multipliers. This proves the conditional square identity. The edge event is $\mathcal F_{i-1}$-measurable. For estimates on one block one may extend the scalar processes by zero before $\tau$ and hold them constant after $\sigma$. The nonnegative jump at entry preserves the submartingale property and is omitted from the block increments.

Concatenate the drifts of $\widehat p$ on the covered edges into $A^U$. There

<a id="equation-the-old-component-of-adaptive-adjoint-energy-proof-including-a-terminal-jump-in-2"></a>

$$
\mathbb E\sum_{\rm covered}|\Delta A_i^U-\Delta A_i^X|=o_h(1).
\tag{25.1.74}
$$

 In fact on a block, $\Delta U_i-\Delta X_i$ is $(Q_i-Q_{i-1})(q_\tau-1+X_\tau)$ on each included edge. The joint vector in parentheses has norm $o(1)$. The projections $Q_i-Q_{i-1}$ are mutually orthogonal, so summing the squared errors on this block costs $o(1)$, even after restriction to the edge events. This identity on an edge follows by localization since the multiplier $q_\tau$ and vector $X_\tau$ have become available by $i-1$. Cauchy–Schwarz and $\mathbb E A_n^X\le1$ give [(25.1.74)](#equation-the-old-component-of-adaptive-adjoint-energy-proof-including-a-terminal-jump-in-2). Likewise $\sum_{\rm blocks}\mathbb E p_\sigma\le1$ by stopped projection orthogonality for $X$. Consequently

$$
\sum_{\rm blocks}\mathbb E\widehat p_\sigma\le1+o_h(1),\qquad
 \mathbb E A_n^O
   =\sum_{\rm blocks}\mathbb E(B_\sigma^W-B_\tau^W)
   \le\mathbb E A_n^Z+o_h(1)\le1+o_h(1).
$$

 For the second inequality use $G_\sigma\ge-o(1)$ in first mean and $G_\tau=o_2(1)$ on each block.

Consider either $V=G-\widehat p$ or $V=c^2\widehat p-G$. It starts at $o_2(1)$, is at most $o_2(1)$ maximally, and is at least $-\widehat p-o_2(1)$ maximally by [(25.1.73)](#equation-the-old-component-of-adaptive-adjoint-energy-proof-including-a-terminal-jump-in). Thus it is bounded below by $-h-o_2(1)$ before the endpoint, even if the last step overshoots $h$. Raise **only the terminal value** to $\widetilde V_\sigma=\max(V_\sigma,-h)$. Elsewhere on the block let $\widetilde V=V$. This adds a nonnegative predictable drift, since the added process is a single nonnegative jump at $\sigma$. For empty blocks use no increments. We obtain

$$
\left\|\max_{\rm blocks,\ i}(|\widetilde V_i|-h)_+\right\|_2=o_h(1),
 \qquad
 \sum_{\rm blocks}\mathbb E|\widetilde V_\sigma|^2
       \le h\sum_{\rm blocks}\mathbb E\widehat p_\sigma+o_h(1).
$$

 The last estimate uses the negative part bounded by both $h$ and $\widehat p_\sigma+o_2(1)$. The positive part has vanishing maximal second norm.

Write $T$ for the concatenated predictable drift of $\widetilde V$ on covered edges. Its expected total variation $\mathbb E\operatorname{Var}(T)$ is at most $C+o_h(1)$ by the bounds on the three increasing parts above and the terminal addition of expected size at most $\mathbb E\widehat p_\sigma+o(1)$ per block. Its total variation is also bounded in second norm for fixed $h$, by the estimate for bounded submartingales in [Proposition 25.4.5(iii)](#part-energy-comparison-over-all-adaptive-intervals-passing-from-optional-pairs-to-cumulative-drift) applied blockwise, including the single-jump addition. Expanding scalar squares separately on the blocks now yields

$$
\mathbb E\sum_{\rm covered}|\Delta\widetilde V_i|^2
 \le \sum_{\rm blocks}\mathbb E|\widetilde V_\sigma|^2+
  2\mathbb E\left[\max_{\rm blocks,\ i}|\widetilde V_i|\,
                   {\rm Var}(T)\right]\le Ch+o_h(1).
$$

 Center the increments conditionally. They concatenate into martingale differences with maximal partial sum of first norm $\le C\sqrt h+o_h(1)$ by Doob. On any interval the sum of the actual $\widetilde V$ increments is at most $h+o_h(1)$ in maximal first mean. Indeed the first starting value is at least $-h-o_2(1)$, all block endpoints and the last partial endpoint are at most $o_2(1)$, and each new starting value is $o_2(1)$. There are at most $M$ blocks. Subtract the martingale and discard the added nonnegative drift. The two choices of $V$, followed by [(25.1.74)](#equation-the-old-component-of-adaptive-adjoint-energy-proof-including-a-terminal-jump-in-2), prove [(25.1.72)](#equation-the-old-component-of-adaptive-adjoint-energy-the-comparison-2) on covered edges.

If the cap leaves uncovered edges, $M$ endpoints have $p_\sigma\ge h$. The probability is at most $1/(Mh)$. On this event use $A_n^X+A_n^Z$ for the remaining interval loss. The second norms are bounded absolutely by [Proposition 25.4.5(iii)](#part-energy-comparison-over-all-adaptive-intervals-passing-from-optional-pairs-to-cumulative-drift), which costs at most $C\sqrt h$ in first mean. This finishes the proof of [(25.1.72)](#equation-the-old-component-of-adaptive-adjoint-energy-the-comparison-2).

A reverse comparison $\Delta A^Z\le C_1\Delta A^X$ in maximal positive-part first mean would give the same comparison for $A^O$ with constant $C_1-c^2$, up to the error in [(25.1.72)](#equation-the-old-component-of-adaptive-adjoint-energy-the-comparison-2). Conversely such a bound for $A^O$ with constant $C_2$ gives one for $A^Z$ with constant $1+C_2$. Use the order of limits of [(25.1.72)](#equation-the-old-component-of-adaptive-adjoint-energy-the-comparison-2) throughout.

<a id="part-the-old-component-of-adaptive-adjoint-finite-blaschke-products-between-two-profile-levels"></a>

#### (iii) Finite Blaschke products between two profile levels

For the obstruction below use the single first coordinate and the regular form of [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center)–[(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2). Here $d\mu=dm(\zeta)d\mu_\zeta(w)$ has strictly positive trigonometric polynomial density, and we assume the stronger conditional bound $\operatorname*{ess\,sup}_\zeta\|E\|_{L^2(\mu_\zeta)}=o(1)$. Only this one direction is needed. Under hypothetical failure take the tests of [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) from [§2.6(ii)](duality-and-the-slice-norm.md#subsection-conditional-variance-and-the-half-radius-one-row-for-finitely-many-rotations)–[§2.6(iii)](duality-and-the-slice-norm.md#subsection-conditional-variance-and-the-half-radius-replacing-the-moving-center) and [§2.6(xvii)](duality-and-the-slice-norm.md#subsection-conditional-variance-and-the-half-radius-why-the-haar-hypothesis-is-available)–[§2.6(xviii)](duality-and-the-slice-norm.md#subsection-conditional-variance-and-the-half-radius-averaging-a-single-marginal), [(2.6.21)](duality-and-the-slice-norm.md#equation-conditional-variance-and-the-half-radius-threshold-why-the-haar-hypothesis-is-available), then smooth **before** choosing any centers, as in the proof of [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2). Convolve $\mu$ and $(F-E)\mu$ by the same strictly positive polynomial approximate identity, and define the new error by subtracting the resulting vector density relative to the new law from $F$. The vanishing analytic moments and Haar first marginal persist. Conditional Jensen preserves the error bound for the transported $E$, and uniform continuity of this individual parent permits the conditional second norm of the change of $F$ to be made arbitrarily small. For the latter, average first over the original fiber and translation in the second coordinate, then in the first coordinate against the kernel with Haar first marginal. A product kernel suffices. No common degree or density bounds are needed. The argument below starts with these regular tests and does not replace them by singular limits.

Use the Wold model $H^2(K)$ for the first coordinate, $1\leftrightarrow X(b)$ in the notation for the analytic function representing $1$. Put $x(b)=\|X(b)\|^2$. In the single-axis metric $P_b\,d\mu$, projection of $1$ onto $K$ is the physical constant wandering vector $V_b$ represented by $X(b)$. This follows by Poisson evaluation against constant Wold vectors. In particular $X_i=V_{b_i}$ and $B_i^X=x(b_i)$. The norm of any fixed $v\in K$ is unchanged by any of these metrics, by orthogonality to its positive shifts. By [Proposition 4.7.1(i)](extremal-probabilities.md#part-rescaling-a-projection-level-without-changing-a-new-test-at-a-stopping-level), $X$ is polynomial for each regular law, since $M_z^{*k}1=0$ beyond the first degree of the density. Thus $x=1$ everywhere on the circle by continuity and the Haar first marginal. Also $x(0)=o(1)$ by [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2).

Let $b_r$ denote the first hit of $x=r$ on ordinary disk Brownian motion from zero, and $\beta_r$ its law, for $0<r<1$ fixed and tests late enough that $x(0)<r$. In this section the subscript $r$ on $\beta$ denotes a probability, distinct from the disk automorphisms above. The hitting set is compact in the open disk for each test. The strong Markov property gives the required Poisson exit law at each hit with the earlier histories included. The first path retains its ordinary law under the tilt because the first marginal is Haar.

For fixed $a>0$ and $0<v<1$ there are finite Blaschke products $B$, depending on the test, with

<a id="equation-the-old-component-of-adaptive-adjoint-energy-finite-blaschke-products-between-two-profile"></a>

$$
\boxed{\qquad
 \mathbb E|B(b_r)-e^{-a/2}|^2=o(1)\quad(0<r<v),\qquad
 \mathbb E(1-|B(b_s)|^2)=o(1)\quad(v<s<1).
 \qquad}
\tag{25.1.75}
$$

 One product works for any prescribed fixed finite sets of the indicated levels. No claim is made about its degree.

Use the kernels of [(25.2.10)](#equation-the-range-on-every-stopped-slice-a-bound-before-a-level-independent-2)–[(25.2.11)](#equation-the-range-on-every-stopped-slice-a-bound-before-a-level-independent-3), writing $K_{\rm p}$ to avoid confusion with the wandering space,

$$
K_{\rm p}(u,b)=\frac{1-|u|^2}{|1-\bar u b|^2},\qquad
 H_{\rm p}(u,b)=\frac{1-|u|^2|b|^2}{|1-\bar u b|^2},\qquad
 k_v(b)=\int K_{\rm p}(u,b)\,d\beta_v(u).
$$

 By [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by)–[(25.1.19)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-2), $\int H_{\rm p}(u,b)\,d\beta_v(u)=1$. We need

<a id="equation-the-old-component-of-adaptive-adjoint-energy-finite-blaschke-products-between-two-profile-2"></a>

$$
\mathbb E k_v(b_r)=o(1)\quad(r<v),\qquad k_v(0)=o(1).
\tag{25.1.76}
$$

 For the second assertion take the deterministic earlier center zero.

Here are details of the separated-level argument for [(25.1.76)](#equation-the-old-component-of-adaptive-adjoint-energy-finite-blaschke-products-between-two-profile-2). Use the indicator $e_b$ from [(36.1.31)](normal-actions-at-the-slice-threshold.md#equation-transport-of-the-physical-measures-error-conventions), so

$$
\|e_b-V_b\|_{2,P_b\mu}\le\varepsilon,\qquad
 \int(1-e_b)|y|^2 P_b\,d\mu\le\varepsilon^2\|y\|^2\quad(y\in K),
 \qquad\varepsilon=o(1).
$$

 For an earlier hit $b$ and later hit $u$ draw two independent histories **given the same exit** $\zeta$, with the physical second coordinate drawn from $\mu_\zeta$. Their center law relative to the product of the two marginal laws has density $H_{\rm p}(u,b)=\int P_uP_b\,dm$. Use the same convention if $b=0$. Write $s_z=1-|z|$ temporarily. For $\alpha>0$ on $D=\{s_u\ge\alpha s_b\}$ and $|\zeta-b|\le R s_b$, one has $P_u(\zeta)\le(1+R/\alpha)^2H_{\rm p}(u,b)$. Hence $\mathbb E\mathbf1_D(1-e_b)|V_u|^2$ is at most $(1+R/\alpha)^2\varepsilon^2+O(1/R)$. For the main term apply [(36.1.31)](normal-actions-at-the-slice-threshold.md#equation-transport-of-the-physical-measures-error-conventions) at $b$ with $y=V_u$ and integrate the density $H_{\rm p}$. For the exceptional angles the squared conditional norm of $V_u$ over $w$ equals $v$ almost everywhere by wandering orthogonality. The exceptional probability is $O(1/R)$ by the Poisson tail given $b$. All conditional pairings here can be taken in the common finite span of the coefficients of $X$ for the individual test. Replacing each indicator by the corresponding $|V|^2$ costs $O(\varepsilon)$ in first mean by the respective one-center marginals. Since $(1-e_b)e_u\ge e_u-e_b$, this bounds $(v-x(b))\Pr(D)$ by the displayed errors plus $O(\varepsilon)$ with $x(b)$ deterministic. The gap is bounded below. Take the test limit and then $R\to\infty$ to get $\Pr(D)=o(1)$ at fixed $\alpha$. On the complement $K_{\rm p}(u,b)/H_{\rm p}(u,b)\le2\alpha$, and this ratio never exceeds one. Sending $\alpha\downarrow0$ proves [(25.1.76)](#equation-the-old-component-of-adaptive-adjoint-energy-finite-blaschke-products-between-two-profile-2) in the independent product integral. This is the use of [(25.2.11)](#equation-the-range-on-every-stopped-slice-a-bound-before-a-level-independent-3).

To prove [(25.1.75)](#equation-the-old-component-of-adaptive-adjoint-energy-finite-blaschke-products-between-two-profile), take random zeros with finite intensity

$$
d\lambda(u)=a\,d\beta_v(u)/(1-|u|^2).
$$

 More explicitly, take a Poisson number of mean $\lambda(\mathbb D)$, then independent samples with law $\lambda/\lambda(\mathbb D)$, independently of the Brownian path. Normalize each Blaschke factor positive at zero. The hitting set misses zero. Use the constant one for the empty product. With $\mathbb E_0$ denoting the average over the zeros, the Poisson series gives

<a id="equation-the-old-component-of-adaptive-adjoint-energy-finite-blaschke-products-between-two-profile-3"></a>

$$
\begin{aligned}
  \mathbb E_0|B(b)|^2
   &=\exp\left(-a\int K_{\rm p}(b,u)\,d\beta_v(u)\right)
     =\exp\big(-a[1-|b|^2 k_v(b)]\big),\\
  \mathbb E_0 B(0)&=\exp\left(-a\int(1+|u|)^{-1}d\beta_v(u)\right).
 \end{aligned}
\tag{25.1.77}
$$

 Indeed the expected product of factors $f(u)$ is $\exp(\int(f-1)d\lambda)$ for $|f|\le1$, and $K_{\rm p}(b,u)+|b|^2 K_{\rm p}(u,b)=H_{\rm p}(u,b)$. The second line tends to $e^{-a/2}$ by $k_v(0)=o(1)$. For the earlier hits the first line tends in mean to $e^{-a}$ by [(25.1.76)](#equation-the-old-component-of-adaptive-adjoint-energy-finite-blaschke-products-between-two-profile-2). Optional sampling gives $\mathbb E B(b_r)=B(0)$ for every fixed product, proving the complex second-mean assertion after averaging over the zeros. For a later hit $b_s$ the average of the integral in the first exponent is $\int k_s(u)\,d\beta_v(u)=o(1)$ by [(25.1.76)](#equation-the-old-component-of-adaptive-adjoint-energy-finite-blaschke-products-between-two-profile-2) with $v<s$. This proves the later assertion in average. Choose a realization with the sum of the finitely many nonnegative errors at most twice its average, with the zero case immediate. All selected products are in the disk algebra.

<a id="part-the-old-component-of-adaptive-adjoint-a-conditional-obstruction-dispersed-over-many-steps"></a>

#### (iv) A conditional obstruction dispersed over many steps

Fix $0<t<1$. For each large integer $L$ take the $L$ successive intervals of equal length $L^{-2}$ in $[t,t+1/L]$, inside $(0,1)$. Among them choose one with expected $Z$-clock gain at most $1/L$. Indeed the total expected gain is at most one by projection orthogonality, and subdivision preserves the expected gain. This choice depends on the law and parent, not the path. Subdivide that interval into $L$ equal subintervals with successive levels $r_0,\dots,r_L$. Write $b_j$ now for $b_{r_j}$ and observe the nested histories through these hits. The finite chain may start at $b_0$, or one may include the initial origin and use the indicated subinterval. By the conditional square identity

<a id="equation-the-old-component-of-adaptive-adjoint-energy-a-conditional-obstruction-dispersed-over-many"></a>

$$
\Delta A_j^X=L^{-3},\qquad
             \mathbb E\sum_{j=1}^L\Delta A_j^Z\le1/L.
\tag{25.1.78}
$$

 The first formula follows from $B_j^X=r_j$, since the drift of $B^X$ is $A^X$.

For each midpoint $v$ of these subintervals take a product from [(25.1.75)](#equation-the-old-component-of-adaptive-adjoint-energy-finite-blaschke-products-between-two-profile) with $a=1/L$, with all endpoints included as the earlier and later levels. Let $\Phi$ be the product of the $L$ selected functions. All estimates are first made at fixed $L$. The choice among $L$ candidate intervals causes no limit issue since the list is finite. Put $\Phi_j=\Phi(b_j)$. Then

<a id="equation-the-old-component-of-adaptive-adjoint-energy-a-conditional-obstruction-dispersed-over-many-2"></a>

$$
\begin{aligned}
  |\Phi_j|^2&=e^{-(L-j)/L}+o_{1,L}(1),\\
  \mathbb E[|\Phi_j-\Phi_{j-1}|^2\mid\mathcal F_{j-1}]
    &=d_j+o_{1,L}(1),\qquad
     d_j=(1-e^{-1/L})e^{-(L-j)/L}.
 \end{aligned}
\tag{25.1.79}
$$

 Here $o_{p,L}(1)$ is in $L^p$ at fixed $L$. The product estimate uses contractivity and the first-mean errors for the individual squared moduli. The second line follows because $\Phi_j$ is a bounded martingale by optional sampling. In particular $\sum_j d_j=1-e^{-1}$ and $\max_j d_j\le1/L$.

Use a constant unitary $m\times m$ matrix $U_0$, for example the identity, and put

$$
C(z)=(2I+\Phi(z)U_0)/3,\qquad
 \widetilde F=F C,\qquad \widetilde E=E C.
$$

 Throughout the closed disk $C$ is a contraction with smallest singular value at least $1/3$, and $C^{-1}$ is in the matrix disk algebra with norm at most three by the convergent geometric series. Thus

<a id="equation-the-old-component-of-adaptive-adjoint-energy-a-conditional-obstruction-dispersed-over-many-3"></a>

$$
\delta/3\le|\widetilde F|\le1
       \quad\text{throughout the closed bidisk}.
\tag{25.1.80}
$$

 The length is unchanged. The dual annihilation of $(\widetilde F-\widetilde E)\mu$ follows by testing $(F-E)\mu$ against $C G$. All conditional error norms from the original law can only decrease. The same scalar slice filters are available using $C^{-1}Y^{\rm slice}$, with the budgets multiplied by at most three. In particular the proof of [(25.1.72)](#equation-the-old-component-of-adaptive-adjoint-energy-the-comparison-2) applies to this sequence, using $c/3$ on one axis by multiplying the frozen right inverse by $C^{-1}$ or compressing its product. No assertion $S_z(m,\delta/3)\le1$ about the whole enlarged class is needed. The hypotheses on the original sequence alone supply these filters. The profile and the $X$-clock are unchanged.

Let $\widetilde Z_j=Q_j\widetilde F^*$ and $C_j=C(b_j)$. We have, uniformly in $U_0$,

<a id="equation-the-old-component-of-adaptive-adjoint-energy-a-conditional-obstruction-dispersed-over-many-4"></a>

$$
\widetilde Z_j=C_j^* Z_j+o_{2,L}(1),\qquad
         B_j^Z\ge c^2 r_j-o(1),\quad B_j^Z\le1 .
\tag{25.1.81}
$$

 To check the first claim directly, let $a_0=(F-E)^*$. For $y\in\mathcal K_j^m$, the difference $(C-C_j)y$ belongs to $D_j\mathcal H_j^m$ since $C(z)-C(b_j)$ vanishes at $z=b_j$. The quotient by the one Blaschke factor is analytic in the disk algebra and uniformly bounded by two on the boundary. By [(25.4.18)](#equation-one-fixed-subspace-for-all-pairs-of-the-corrected-row-has-exact-orthogonal), $a_0$ annihilates this difference. Consequently $Q_j C^* a_0=C_j^*Q_j a_0$ exactly, using the commutation of the history matrix with the projection. The replacement of $a_0$ by $F^*$ costs at most $2\|E\|_{2,\mu}$ in joint second norm. This step is specific to dependence of $C$ on the first coordinate in the single-axis case.

For the second claim at an individual center $b$, the Wold vector of the projection of $F^*$ onto $K^m$ in the $P_b$-metric is $\mathbb E_b[A_F^*X]$, by testing against constant vectors using the fiber pairing in [§11.1](semigroup-curves-and-concentrated-measures.md#section-reduction-to-moving-fibers). Here $A_F$ is the Wold multiplier of $F$. By [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2) this differs by $o(1)$ uniformly from $A_F(b)^*X(b)$ at fixed length. The latter has norm at least $c\sqrt{x(b)}$ by compression of the frozen disk inverse as in [Proposition 25.1.10(ii)](#part-the-old-component-of-adaptive-adjoint-proof-including-a-terminal-jump-in-a-block). This verifies the uniform lower bound at the random centers. The upper bound is conditional projection contractivity. The pointwise bound here uses the stronger [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center).

Subtract consecutive values in [(25.1.81)](#equation-the-old-component-of-adaptive-adjoint-energy-a-conditional-obstruction-dispersed-over-many-4). The result is

$$
\Delta\widetilde Z_j
    = C_j^*\Delta Z_j+
       \tfrac13\overline{\Delta\Phi_j}\,U_0^*Z_{j-1}
        +o_{2,L}(1).
$$

 The summed expected squared norms of the first terms are at most $1/L$. For the second terms the key exact identity is

$$
\mathbb E[|Z_{j-1}|^2\mid\mathcal F_j]=B_{j-1}^Z .
$$

 Indeed $Z_{j-1}$ is an earlier history choice of wandering vector, and its conditional norm at every later first center is the unchanged $K^m$ norm. This uses the single-axis Haar setting explained in [Proposition 25.1.10(iii)](#part-the-old-component-of-adaptive-adjoint-finite-blaschke-products-between-two-profile-levels). Thus the predictable conditional square of the second term is $B_{j-1}^Z(d_j+o_{1,L}(1))/9$ by [(25.1.79)](#equation-the-old-component-of-adaptive-adjoint-energy-a-conditional-obstruction-dispersed-over-many-2), and the summed expected squares are bounded absolutely. Conditional expectation contracts the first norm. Expanding the squares and applying Cauchy–Schwarz on the sum gives

<a id="equation-the-old-component-of-adaptive-adjoint-energy-a-conditional-obstruction-dispersed-over-many-5"></a>

$$
\boxed{\quad
 \mathbb E\sum_{j=1}^L\left|
       \Delta A_j^{\widetilde Z}
       -\tfrac19 B_{j-1}^Z d_j\right|
             \le C_{\rm abs} L^{-1/2}+o_L(1).
 \quad}
\tag{25.1.82}
$$

 In particular

<a id="equation-the-old-component-of-adaptive-adjoint-energy-a-conditional-obstruction-dispersed-over-many-6"></a>

$$
\lim_{L\to\infty}\limsup_{\rm tests}
 \mathbb E\left[
 \left(\frac{c^2t(1-e^{-1})}{9}-
        \sum_{j=1}^L\Delta A_j^{\widetilde Z}\right)_+
                 +\max_{1\le j\le L}\Delta A_j^{\widetilde Z}
            \right]=0 .
\tag{25.1.83}
$$

 The whole $X$-clock interval has length $L^{-2}$. The conclusion uses conditional expected squares throughout. One can take a diagonal sequence after these fixed-$L$ estimates, with the error in [(25.1.82)](#equation-the-old-component-of-adaptive-adjoint-energy-a-conditional-obstruction-dispersed-over-many-5) tending to zero and all the stated dual and filter errors still vanishing. No interchange of the boundary limit of an individual parent with a sequence limit is involved.

Thus even inside a shrinking interior profile interval the adjoint clock can have a definite total gain dispersed over a growing number of steps. In [(25.1.72)](#equation-the-old-component-of-adaptive-adjoint-energy-the-comparison-2) this forces the old component to carry the gain, in the sense of the iterated bounds there. For example first take a diagonal sequence as above, then apply [(25.1.72)](#equation-the-old-component-of-adaptive-adjoint-energy-the-comparison-2) to it at each fixed $h$ and send $h$ to zero. A uniform reverse bound with any finite constant for all such modulations cannot follow just from the conditions preserved in [(25.1.80)](#equation-the-old-component-of-adaptive-adjoint-energy-a-conditional-obstruction-dispersed-over-many-3)–[(25.1.81)](#equation-the-old-component-of-adaptive-adjoint-energy-a-conditional-obstruction-dispersed-over-many-4), assuming the starting sequence exists.

<a id="part-the-old-component-of-adaptive-adjoint-an-additional-check-on-changes-of-direction"></a>

#### (v) An additional check on changes of direction

For $m\ge2$ the gain can also survive pointwise removal of the line spanned by the earlier physical vector. For suitable choices of the constant $U_0$,

<a id="equation-the-old-component-of-adaptive-adjoint-energy-an-additional-check-on-changes-of"></a>

$$
\liminf_{L\to\infty}\liminf_{\rm tests}
  \mathbb E\sum_{j=1}^L
  \operatorname{dist}\big(\Delta\widetilde Z_j,
                 \mathbb C\widetilde Z_{j-1}\big)^2
    \ \ge\ \frac{4}{81}(1-1/m)c^2t(1-e^{-1}).
\tag{25.1.84}
$$

 Here the distance is in $\mathbb C^m$ at the physical sample, with the span of zero equal to $\{0\}$. The expectation may also be written as the expectation of the sum of conditional expectations of these squared distances at the preceding observations.

Indeed write $v=Z_{j-1}$ pointwise, $u=U_0^*v$, $y=(2v+\bar\Phi_{j-1}u)/3$. The area of the parallelogram, or the two-vector Gram determinant, gives

$$
\operatorname{dist}(u,\mathbb C y)
       \ge (2/3)\operatorname{dist}(u,\mathbb C v)
$$

 since $\|y\|\le\|v\|$. Replacing $y$ by $\widetilde Z_{j-1}$ in the distance on the left costs at most $6\|y-\widetilde Z_{j-1}\|$. For $v\ne0$, the projection of $u$ onto $\mathbb C y$ has scalar coefficient of modulus at most $\|u\|/\|y\|\le3$. In the reverse comparison the coefficient is at most six if $\|y-\widetilde Z_{j-1}\|<\|y\|/2$, and outside this case the trivial distance bound by $\|u\|$ suffices. For $v=0$ there is no cost. Thus by [(25.1.81)](#equation-the-old-component-of-adaptive-adjoint-energy-a-conditional-obstruction-dispersed-over-many-4) and the increment formula, the errors in the summed squares are $O(L^{-1/2})+o_L(1)$ by the same second-norm estimate as for [(25.1.82)](#equation-the-old-component-of-adaptive-adjoint-energy-a-conditional-obstruction-dispersed-over-many-5).

Average over signed permutation matrices $U_0$ with uniform permutation and independent uniform signs. For any fixed $v$, $\mathbb E_{U_0}|\langle v,U_0^* v\rangle|^2=\|v\|^4/m$. Consequently the averaged squared distance of $u$ to $\mathbb C v$ is $(1-1/m)\|v\|^2$. The signed permutations do not enter $\Phi$ or $Z$. Apply [(25.1.79)](#equation-the-old-component-of-adaptive-adjoint-energy-a-conditional-obstruction-dispersed-over-many-2), the wandering norm identity and [(25.1.81)](#equation-the-old-component-of-adaptive-adjoint-energy-a-conditional-obstruction-dispersed-over-many-4) to the terms weighted by $|\Delta\Phi_j|^2$, and select a matrix attaining at least the average for the full sum. This gives [(25.1.84)](#equation-the-old-component-of-adaptive-adjoint-energy-an-additional-check-on-changes-of). The choice is made once per test and $L$.

<a id="part-the-old-component-of-adaptive-adjoint-control-on-simultaneous-subintervals"></a>

#### (vi) Control on simultaneous subintervals

The construction assumes hypothetical failure with $S_z(m,\delta)\le1$ to supply the starting tests. It gives neither an unconditional failing row nor a contradiction for the original class at the same gap. The full projection clock can be changed by an invertible one-variable matrix multiplier of uniformly bounded inverse norm. The calculation does not provide a reverse comparison for a specially selected representative of that family, or an upper bound for the coupled derivative integral of [(36.1.15)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-the-remaining-operator-derivative-and-a). The first unresolved estimate here is control of [(25.1.71)](#equation-the-old-component-of-adaptive-adjoint-energy-the-comparison) for a useful choice of the sequence. A concrete test is to minimize its total gain on a prescribed profile interval over invertible first-variable matrix contractions with a fixed inverse bound, tracking the loss of the compressed lower constant and requiring one choice for every subinterval in [(25.1.72)](#equation-the-old-component-of-adaptive-adjoint-energy-the-comparison-2). Even such control would need a further argument to establish strictness.

<a id="section-projection-intervals-and-stopped-coordinates"></a>

## 25.2. Projection intervals and stopped coordinates

Two stopped coordinates lead to tests on rectangles of labels. The weak correlation and Fourier reductions in [Proposition 25.2.3](#proposition-weak-correlation-on-every-root-rectangle) and [Proposition 25.2.4](#proposition-fourier-mass-on-algebraic-curves) do not assume failure. The simultaneous limiting conclusions in [Lemma 25.2.5](#lemma-two-stopped-coordinates) use both failure and the non-strict slice bound.

<a id="lemma-operator-loss-on-projection-intervals"></a>

### Lemma 25.2.1. Operator loss on projection intervals (conditional)

Assume [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) and $S_z\le1$, in the notation of [Proposition 25.1.9](#proposition-pathwise-domination-of-adjoint-energy). There are two components to the calculation. The first gives contraction relative to any of the singular arrays of [(25.1.60)](#equation-pathwise-domination-of-adjoint-energy-statement). The second uses the parent gap to show where a definite loss has to occur.

<a id="part-operator-loss-on-projection-intervals-adjoint-products-and-a-square-identity"></a>

#### (i) Adjoint products and a square identity

Let $r,Z$ obey [(25.1.60)](#equation-pathwise-domination-of-adjoint-energy-statement), and let $g$ be a matrix over the bidisk algebra of pointwise operator norm at most one. Use arbitrary compatible finite dimensions, possibly moving. In Wold notation put

$$
A=A_g,\quad Y=M_g^*Z,\qquad
      H=P_-(A^* Z).
$$

 Here $H$ is extended anti-analytically in the disk, and the projection is in the first variable. Then $Y$ also satisfies the array hypotheses. Its input prior to analytic projection is $g^*\bar r$, bounded in Euclidean norm by one. The total squared adjoint error does not increase by commutation of analytic adjoints and the matrix norm bound.

The following comparison has no lower constant assumption:

<a id="equation-operator-loss-on-projection-intervals-adjoint-products-and-a-square-identity"></a>

$$
\boxed{\qquad
       \mathbb E\sup_{s\le v\le T}
           \left((A_v^Y-A_s^Y)-(A_v^Z-A_s^Z)\right)_+=o(1).
                   \qquad}
\tag{25.2.1}
$$

 Here $A_s^Y,A_s^Z$ are the respective integrated derivative energies. The use of $A$ without superscript denotes the matrix symbol.

For the more precise identity fix the grid of $k$ equal label intervals. Write $b_j=B_{\sigma_{j/k}}$, $b_0=0$, $b_k=\zeta$, $Z_j=Z(b_j)$ for this calculation, and likewise for the other functions. Use $\Delta_j Z=Z_j-Z_{j-1}$, and set

$$
C_j=\Delta_j H-(A_j-A_{j-1})^* Z_{j-1}.
$$

 Conditionally on the past at $b_{j-1}$, this is the increment of an anti-analytic martingale. We have

<a id="equation-operator-loss-on-projection-intervals-adjoint-products-and-a-square-identity-2"></a>

$$
\begin{aligned}
   &\sum_{j=1}^k
     \mathbb E\|A_j^*\Delta_j Z-\Delta_j Y-C_j\|^2=o_k(1),\\
   &\lim_{k\to\infty}\limsup_{\rm tests}\mathbb E
    \max_{0\le i\le l\le k}
   \left|\sum_{i<j\le l}
     \big(\|A_j^*\Delta_j Z\|^2-\|\Delta_j Y\|^2-\|C_j\|^2\big)
                   \right|=0.
 \end{aligned}
\tag{25.2.2}
$$

 All limits with a subscript $k$ in the error mean that the grid is held fixed in the test limit. In particular if $A(b)A(b)^*\ge c^2 I$ at all centers including almost every exit point, the sum of the two latter squares lies between $c^2$ and 1 times the corresponding increment of $A^Z$, up to errors tending to zero in the indicated maximal first norm in the iterated limit.

<a id="part-operator-loss-on-projection-intervals-proof"></a>

#### (ii) Proof

The estimate [(36.1.7)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) gives, at each grid hit,

<a id="equation-operator-loss-on-projection-intervals-proof"></a>

$$
A_j^* Z_j=Y_j+H_j+o_{L^2}(1).
\tag{25.2.3}
$$

 For clarity, the matrix version follows by inserting the same scalar $A_{Q_b}$ when pairing against any constant unit vector in the input array. It commutes across $A_g$ and the conditional squared error on that constant is summed over entries with total input norm one. In the remaining pairing the $F$-adjoint error has its total array norm, since $G_b$ for the scalar filter is applied diagonally. Thus the bound in [(36.1.7)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) uses precisely $(\mathbb E_b\|Z\|^{3/2})^{2/3}$ and the Poisson integral of the total pointwise error norm. Their squared means at any hit are bounded by $\|Z\|_2^2$ and the squared adjoint error respectively by Jensen and the conditional exit law. The endpoint is exact. Subtraction gives the first line of [(25.2.2)](#equation-operator-loss-on-projection-intervals-adjoint-products-and-a-square-identity-2).

We give the maximal-sum detail, also useful below. Let $P_j$ be any analytic operator contraction on the first disk, of compatible size, chosen measurably using only the history through $b_{j-1}$. It suffices to use Borel polynomial choices, or bounded analytic ones with jointly measurable boundary functions. If $V$ is any other array satisfying [(25.1.60)](#equation-pathwise-domination-of-adjoint-energy-statement) in the same test, then

<a id="equation-operator-loss-on-projection-intervals-proof-2"></a>

$$
\lim_{k\to\infty}\limsup_{\rm tests}
       \mathbb E\max_{i\le l}
       \left|\sum_{i<j\le l} C_j^* P_j(b_j)\Delta_j V\right|=0.
\tag{25.2.4}
$$

 In fact the summands have conditional mean zero. After freezing the history, the row defining the first factor is analytic, as are the other factors, and the product vanishes at the starting point of the increment. Use the martingale property of analytic products. For the Hardy boundary limit one may first restrict to bounded functions on compact subdisks and then use the $L^2$ maximal bounds for $H,V$ and Cauchy–Schwarz. For the term with $Z_{j-1}$ use its conditional constancy and boundedness of $A,P_j$. The product is integrable, and the same bounds justify the conditional identity by truncating the earlier norms.

The sum of expected squared norms of $C_j$ is bounded in the fixed-grid limit by the first line of [(25.2.2)](#equation-operator-loss-on-projection-intervals-adjoint-products-and-a-square-identity-2) and martingale isometry. In addition if $h=1/k$, then

$$
\begin{aligned}
    \mathbb E(\|C_j\|^2-16)_+
       +\mathbb E(\|\Delta_j V\|^2-4)_+&\le C h^2+o_k(1),\\
    \mathbb E\min(\|C_j\|^4,16^2)
       +\mathbb E\min(\|\Delta_j V\|^4,4^2)&\le C h^2+o_k(1).
 \end{aligned}
$$

 Indeed replace the squared norms in first mean using the first line of [(25.2.2)](#equation-operator-loss-on-projection-intervals-adjoint-products-and-a-square-identity-2), [(25.1.63)](#equation-pathwise-domination-of-adjoint-energy-identifying-the-stopped-vector), and the fourth moments in [(25.1.65)](#equation-pathwise-domination-of-adjoint-energy-identifying-the-stopped-vector-3) for the replacing vector differences. The clipped powers and the excess functions are Lipschitz in the squared norms. One may therefore radially clip the two vectors at 4 and 2 in [(25.2.4)](#equation-operator-loss-on-projection-intervals-proof-2) at total first-norm cost $O(k^{-1/2})+o_k(1)$, by Cauchy–Schwarz on the sum and the first estimate. Recenter the products at the preceding stop, costing at most the same error since the original products were centered. The centered clipped terms have sum of second moments $O(1/k)+o_k(1)$ by the second estimate. Apply Doob's inequality and take differences of partial sums. This proves [(25.2.4)](#equation-operator-loss-on-projection-intervals-proof-2).

Take $P_j=I,\ V=Y$ to get the second line of [(25.2.2)](#equation-operator-loss-on-projection-intervals-adjoint-products-and-a-square-identity-2) by expansion, using Cauchy–Schwarz on the first-line error. Contraction gives the upper comparison on grid sums. Both $\sum\|\Delta_j Z\|^2$ and the corresponding sum for $Y$, over every subinterval of a fixed grid, equal the increments of the respective clocks up to $o_k(1)$ in first mean by [(25.1.61)](#equation-pathwise-domination-of-adjoint-energy-statement-2). Use monotonicity of both clocks and bound the increases across the two end segments using [(25.1.61)](#equation-pathwise-domination-of-adjoint-energy-statement-2) and the grid for $x$, with [(25.1.35)](#equation-labels-and-derivative-energy-an-increasing-clock) at zero. This gives [(25.2.1)](#equation-operator-loss-on-projection-intervals-adjoint-products-and-a-square-identity), first taking the test limit for each fixed grid and then sending $k$ to infinity.

<a id="part-operator-loss-on-projection-intervals-a-forced-change-in-the-original-row"></a>

#### (iii) A forced change in the original row

Take $Z=X,\ g=F$, so $Y=o(1)$ in Hardy norm. Each $A_j=A_F(b_j)$ has $A_j A_j^*\ge c_\delta^2 I$ for a fixed $c_\delta>0$, by the disk corona bound at the frozen first coordinate applied to the contraction $A_w(b_j)$. This holds also at the terminal point. It follows from [(25.2.2)](#equation-operator-loss-on-projection-intervals-adjoint-products-and-a-square-identity-2) that

<a id="equation-operator-loss-on-projection-intervals-a-forced-change-in-the-original"></a>

$$
\liminf_{k\to\infty}\liminf_{\rm tests}
        \mathbb E\sum_j\|C_j\|^2\ge c_\delta^2.
\tag{25.2.5}
$$

 More precisely each subinterval has the lower bound given after [(25.2.2)](#equation-operator-loss-on-projection-intervals-adjoint-products-and-a-square-identity-2). Against **any** predictable analytic choices $P_j$ as in [(25.2.4)](#equation-operator-loss-on-projection-intervals-proof-2) with fixed bound $K$, write

$$
e_j=(I-A_jP_j(b_j))\Delta_j X.
$$

 For each fixed $k$ the scalar $(\Delta_j X)^* A_jP_j(b_j)\Delta_j X$ has conditional expectation at the preceding stop of first norm $o_k(1)$, by the zero conditional expectation in [(25.2.4)](#equation-operator-loss-on-projection-intervals-proof-2) and the first line of [(25.2.2)](#equation-operator-loss-on-projection-intervals-adjoint-products-and-a-square-identity-2). Consequently

<a id="equation-operator-loss-on-projection-intervals-a-forced-change-in-the-original-2"></a>

$$
\begin{aligned}
  \mathbb E\sum_j\|e_j\|^2
      &=1+\mathbb E\sum_j\|A_jP_j(b_j)\Delta_j X\|^2+o_k(1),\\
  \lim_{k\to\infty}\limsup_{\rm tests}
       \mathbb E\max_{i\le l}
       \left(\frac{l-i}{k}-\sum_{i<j\le l}\|e_j\|^2\right)_+
      &=0.
 \end{aligned}
\tag{25.2.6}
$$

 Use [(25.2.4)](#equation-operator-loss-on-projection-intervals-proof-2) for the second line, and [(25.1.61)](#equation-pathwise-domination-of-adjoint-energy-statement-2),[(25.1.35)](#equation-labels-and-derivative-energy-an-increasing-clock) for the norms of $\Delta_j X$. The operators $P_j$ in this obstruction do not have to be scalar bidisk multipliers.

For each preceding point $a=b_{j-1}$ take a disk-algebra column $p_a(w)$ of norm at most $K=K(m,\delta)$ with $F(a,w)p_a(w)=1$. Borel choices follow from compact covers on which one inverse can be corrected by its scalar pairing, using slack in the fixed bound. Take $P_j(z)=p_a(A_w(z))$. At the end of the segment $I-A_jP_j(b_j)$ is the evaluation at $A_w(b_j)$ of $(F(a,w)-F(b_j,w))p_a(w)$. Thus [(25.2.6)](#equation-operator-loss-on-projection-intervals-a-forced-change-in-the-original-2) forces the physical change

<a id="equation-operator-loss-on-projection-intervals-a-forced-change-in-the-original-3"></a>

$$
\boxed{\quad
 \liminf_{\rm tests}\mathbb E\int
      \sum_{j=1}^k\mathbf1_{\{(j-1)/k<U\le j/k\}}
         |F(b_j,w)-F(b_{j-1},w)|^2\,d\mu_\zeta(w)
                              \ \ge K^{-2}\qquad(k\text{ fixed}).
       \quad}
\tag{25.2.7}
$$

 Indeed for the fixed history through $b_j$ the squared norm of $e_j$ is at most the conditional integral at the exit of

$$
K^2|F(b_j,w)-F(b_{j-1},w)|^2 |V_{b_j}-V_{b_{j-1}}|^2
$$

 by the Poisson bound on a Wold analytic function with the coefficients and constant input frozen at the hit. For $b_k=\zeta$ use the fiber pairing directly, setting $V_{b_k}=1$. The finite span of $X$ and approximation in the separable algebra permit simultaneous choices of the fiber pairings at the boundary, including the moving coefficients. In first mean the squared wandering difference can be replaced by the indicated interval event for every fixed grid, by [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label), the bound on the row, and Cauchy–Schwarz. At zero use $\|X(0)\|=o(1)$. The first line of [(25.2.6)](#equation-operator-loss-on-projection-intervals-a-forced-change-in-the-original-2) proves [(25.2.7)](#equation-operator-loss-on-projection-intervals-a-forced-change-in-the-original-3). On any fixed sublist of the $k$ intervals the same argument gives the corresponding fraction of $K^{-2}$.

For each individual test there is no assertion uniform in $k$ in [(25.2.7)](#equation-operator-loss-on-projection-intervals-a-forced-change-in-the-original-3). The test limit must come first. The row can vary with both the testing measure and the label. Consequently [(25.2.7)](#equation-operator-loss-on-projection-intervals-a-forced-change-in-the-original-3) is an obstruction to a small-change argument, not a contradiction from continuity at a single fixed boundary point.

<a id="proposition-the-range-on-every-stopped-slice"></a>

### Proposition 25.2.2. The range on every stopped slice (conditional)

Assume $S_z\le1$ and [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center), with the regularity and notation of [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber) and [Proposition 25.1.6](#proposition-changing-the-law-of-the-label-at-the-same-parent). The gap stays on the original row. All small errors below refer to the sequence of tests.

There is a choice of the analytic realization in [(25.1.25)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the) with

<a id="equation-the-range-on-every-stopped-slice"></a>

$$
\boxed{\quad
 \mathbb E\sup_{0\le s\le T}
     d_H\big(U^0(B_s,\overline{\mathbb D}),[0,x(B_s)]\big)=o(1).
       \quad}
\tag{25.2.8}
$$

 Here $d_H$ is Hausdorff distance in the complex plane, $T$ is first exit, $x(b)=\|X(b)\|^2$. In particular the full supremum on a slice recovers the pathwise profile up to $o(1)$ in maximal first mean. This uses the **entire** vertical disk, with no weight or excluded set in that disk. It does not assert uniform convergence over every center $b$ in the first disk.

<a id="part-the-range-on-every-stopped-slice-a-bound-before-a-level-independent-of-the-second-point"></a>

#### (i) A bound before a level, independent of the second point

Use the $R_t$'s of [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2) for any $x(0)<t<1$. For fixed $\eta>0$ we have, simultaneously for all these levels and all $s\le T$ with $x(B_s)\le t-\eta$,

<a id="equation-the-range-on-every-stopped-slice-a-bound-before-a-level-independent"></a>

$$
\|1-R_t(B_s,\cdot)\|_\infty\le D_\eta,\qquad
                      \mathbb E D_\eta=o(1).
\tag{25.2.9}
$$

 We construct a measurable majorant, so a measurability assumption on a continuum of choices of filters is unnecessary beyond the Borel choice used for the separate integrals.

Write $s_c=1-|c|$,

$$
H(c,b)=\frac{1-|c|^2|b|^2}{|1-\bar c b|^2},
    \qquad K(c,b)=\frac{1-|c|^2}{|1-\bar c b|^2}.
$$

 By pole cancellation and the disk Schwarz lemma applied in the first variable to $1-Q_c$, we have

<a id="equation-the-range-on-every-stopped-slice-a-bound-before-a-level-independent-2"></a>

$$
\|1-R_t(b,\cdot)\|_\infty\le (1+o(1)) |b|\,k_t(b),
          \qquad k_t(b)=\int K(c,b)d\beta_t(c).
\tag{25.2.10}
$$

 Indeed divide $1-Q_c$ by $(z-c)/(1-\bar c z)$ before multiplying by the rational formula for $P_c$ in [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2). The quotient has norm at most $1+o(1)$, independently of $c$. We have $K\le H$ and $\int H(c,b)d\beta_t(c)=1$. For each $b$ in the open disk $k_t(b)$ is nonincreasing in $t$, since

$$
(1-|b|^2)K(c,b)=1-\left|\frac{c-b}{1-\bar b c}\right|^2
$$

 is superharmonic in $c$ and the hit times are ordered.

Take any stopping time $\sigma<T$ with $b=B_\sigma$ and law $\lambda$. Draw $c$ independently given the common exit $\zeta$, with law $P_c(\zeta)d\beta_t(c)$, and then $w$ from $\mu_\zeta$. The joint density of $b,c$ relative to $\lambda\otimes\beta_t$ is $H(c,b)$, by the identity $\int P_b P_c\,dm=H(c,b)$. For every fixed $\alpha>0$,

<a id="equation-the-range-on-every-stopped-slice-a-bound-before-a-level-independent-3"></a>

$$
\Pr\{x(b)\le t-\eta,\ s_c\ge\alpha s_b\}=o(1).
\tag{25.2.11}
$$

 In fact, on $s_c\ge\alpha s_b,\ |\zeta-b|\le R s_b$ we have $P_c(\zeta)\le(1+R/\alpha)^2 H(c,b)$. As in the proof of [(25.1.20)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-3), integrate $(1-q_b)|V_c|^2$ over this event using [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by) with $P_b\,d\mu$ at fixed $b,c$, after replacing $P_c$ and dropping restrictions. The cost is at most $(1+R/\alpha)^2\tau^2$. The exceptional angles cost $O(1/R)$ since the conditional integral of $|V_c|^2$ is $t$, and the exit law given $b$ is $P_b\,dm$. Replacing $|V_c|^2$ by $q_c$ costs $O(\tau)$ in first mean. On the event of [(25.2.11)](#equation-the-range-on-every-stopped-slice-a-bound-before-a-level-independent-3), $q_c(1-q_b)\ge q_c-q_b$, whose integral there is at least $\eta$ times the probability minus $O(\tau)$, by the same replacement for both indicators and their respective conditional squared norms $t,x(b)$. This proves [(25.2.11)](#equation-the-range-on-every-stopped-slice-a-bound-before-a-level-independent-3) by taking $R$ large after the test limit. The estimates are uniform over stops and levels.

On $s_c<\alpha s_b$, $K/H\le2\alpha$. Hence

$$
\mathbb E\mathbf1_{\{x(b)\le t-\eta\}}k_t(b)=o(1)
$$

 uniformly, by [(25.2.11)](#equation-the-range-on-every-stopped-slice-a-bound-before-a-level-independent-3) and then $\alpha\downarrow0$. For each fixed level the path supremum on this restricted set tends to zero in first mean. Indeed $k_t,x$ are continuous and bounded, so stop at the first hit of the closed bad set for a fixed positive threshold, capped by exit from an inner disk. Let the inner radius increase to one for the individual test, using uniformity in the stop. At $T$ the restriction is empty. Finally choose a finite rational grid of mesh less than $\eta/3$. Replace any admissible $t$ by the grid level just below it, retaining slack $\eta/2$ and increasing $k_t$. This is valid for all sufficiently late tests since $x(0)\to0$. The finite maximum times the bound in [(25.2.10)](#equation-the-range-on-every-stopped-slice-a-bound-before-a-level-independent-2) is the required majorant.

<a id="part-the-range-on-every-stopped-slice-what-happens-on-the-part-of-the-law-already-reached"></a>

#### (ii) What happens on the part of the law already reached

For **any** sequence of bounded algebra functions $g$ of norm at most two with $\|\Im g\|_\infty=o(1)$, uniformly over first-disk stopping times $\sigma<T$,

<a id="equation-the-range-on-every-stopped-slice-what-happens-on-the-part-of"></a>

$$
\mathbb E\int_{\{U\le x(b)\}}
          |g(\zeta,w)-g(b,w)|^2d\mu_\zeta(w)=o(1),
                           \qquad b=B_\sigma .
\tag{25.2.12}
$$

 For a deterministic center, $D=g(z,w)-g(b,w)$ vanishes on the vertical slice at $b$. Thus $\int D^2 |V_b|^2 d\mu_b=0$ by the wandering moment identity, since the conditional analytic moments against $|V_b|^2$ are obtained by sandwiching the multiplier symbol between the same constant vectors. In particular

$$
\int |D|^2 |V_b|^2d\mu_b
                =2\int|\Im D|^2 |V_b|^2 d\mu_b
                \le8 x(b)\|\Im g\|_\infty^2 .
$$

 Apply the conditional exit law, then [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by) and [(25.1.43)](#equation-changing-the-law-of-the-label-at-reading-the-label-at-arbitrary-stopping) to replace $|V_b|^2$ by the indicator. This proves [(25.2.12)](#equation-the-range-on-every-stopped-slice-what-happens-on-the-part-of). The estimate is trivial for terminal stops on their terminal event. The formula does not put a supremum over future-dependent times inside the physical integral.

<a id="part-the-range-on-every-stopped-slice-proof-of"></a>

#### (iii) Proof of [(25.2.8)](#equation-the-range-on-every-stopped-slice)

Take $U^0$ to be the average of $1-R_t$ on an equal interior rational grid as in [(25.1.25)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the), refined sufficiently slowly to retain the approximation there. By [(25.2.9)](#equation-the-range-on-every-stopped-slice-a-bound-before-a-level-independent), the terms at $t\ge x(B_s)+\eta$ cost $o(1)$ in maximal first mean. Every other term has real part at most $1+o(1)$, and their fraction is at most $x(B_s)+\eta+o(1)$. Let $\eta\downarrow0$. This and the global distance bound in [(25.1.25)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the) give the inclusion of the image in a small neighborhood of the interval.

The reverse inclusion follows from [(25.2.12)](#equation-the-range-on-every-stopped-slice-what-happens-on-the-part-of) with $g=U^0$ and [(25.1.25)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the). At any stop $b$, the mean integral over $U\le x(b)$ of $|U-U^0(b,w)|^2$ is $o(1)$. If $\max_w\Re U^0(b,w)\le x(b)-d$ with $d>0$ fixed, then for late tests $x(b)\ge d/2$ and this integral on that path is at least $d^3/8$ by conditional uniformity on the last subinterval of length $d/2$. The probability is $o(1)$, uniformly in the stop. As before use continuity and first bad stops for the supremum, with the same bound at exit directly from [(25.1.25)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the). Also $U^0(z,0)$ is analytic with zero constant and uniformly small imaginary part. Its terminal second norm is $o(1)$ by the square identity, hence its maximal second norm is $o(1)$ by Doob's inequality. The slice is connected and all imaginary parts are uniformly small. This supplies the whole interval and proves [(25.2.8)](#equation-the-range-on-every-stopped-slice).

More generally for any disk-algebra map $h$ of the first disk into the closed second disk, even moving,

<a id="equation-the-range-on-every-stopped-slice-proof-of"></a>

$$
\mathbb E\sup_{s\le T}|U^0(B_s,h(B_s))|^2
                      \le 8\|\Im U^0\|_\infty^2=o(1).
\tag{25.2.13}
$$

 The same calculation applies. The supremum over $h$ cannot be moved inside the expectation, as [(25.2.8)](#equation-the-range-on-every-stopped-slice) shows. For any $\nu\in\mathcal P_z$ we also have $\int|U^0|^2d\nu\le2\|\Im U^0\|_\infty^2$ from its zero constant slice. The law [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) itself is not asserted to belong to $\mathcal P_z$.

<a id="proposition-weak-correlation-on-every-root-rectangle"></a>

### Proposition 25.2.3. Weak correlation on every root rectangle

An unconditional reduction of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies). Here the parent class is unchanged, including the same fixed $m,\delta$ on the **closed bidisk**, and we do not change the column budget. Throughout $dm$ denotes normalized Haar measure. For $2<q<\infty$ use $\mathcal S^q$ for the $\ell^q$ norm of the singular values of an operator.

<a id="part-weak-correlation-on-every-root-rectangle-what-can-be-imposed-at-no-cost-in-the-worst"></a>

#### (i) What can be imposed at no cost in the worst test

Take any $0<K<\infty,\ \eta>0,\ 2<q<\infty$. We may restrict the supremum of $b_K$ over $F,\nu\in\mathcal P_z$ (with $F$ understood to be the parent row) to strictly positive trigonometric densities $\rho$ in that class with

<a id="equation-weak-correlation-on-every-root-rectangle-what-can-be-imposed-at-no"></a>

$$
\boxed{\begin{gathered}
\|T_\rho-\mathbf1\otimes\mathbf1^*\|_{\mathcal S^q}\le\eta, \quad T_\rho f(z)=\int f(w)\rho(z,w)dm(w), \\
T_\rho:L^2(p\,dm)\longrightarrow L^2(dm), \quad p(w)=\int\rho(z,w)dm(z).
\end{gathered}}
\tag{25.2.14}
$$

 The rank-one term is expectation with respect to $p\,dm$. The same conclusion holds within $\mathcal P_0$, the laws representing the origin, then with $p=1$. In this latter statement the original supremum is also over $\mathcal P_0$. We need no uniform bound on the sizes or degrees of the densities.

We may also impose the analogous condition on **every** finite rectangle of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies), as follows. Write

$$
a=z^{N+1}=w^N,\quad
      Z_a=\{z:z^{N+1}=a\},\quad W_a=\{w:w^N=a\}.
$$

 Use uniform counting probabilities on the two sets and give their product weight $\rho(z,w)$. Both marginals relative to counting probability have densities $1,p(w)$, respectively, for the choices below. Write $T_a$ for conditional expectation from the second space to the first, and $P_a$ for the constant expectation in these norms. We may impose

<a id="equation-weak-correlation-on-every-root-rectangle-what-can-be-imposed-at-no-2"></a>

$$
\boxed{\qquad
              \sup_{a\in\mathbb T}
                \|T_a-P_a\|_{\mathcal S^q}\le\eta .
                     \qquad}
\tag{25.2.15}
$$

 This retains **the same supremum** over the curves as over the original laws, with $N$ arbitrarily large and the arbitrarily slow divergent envelope of [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice) there. The parameters $q,\eta$ can be fixed separately for every budget. No convergence rate in $N$ is prescribed.

Consequently for all square-integrable $f(w),g(z)$ on the curve one has

<a id="equation-weak-correlation-on-every-root-rectangle-what-can-be-imposed-at-no-3"></a>

$$
\left|\int \big(f-\mathbb E[f\mid a]\big)
             \overline{\big(g-\mathbb E[g\mid a]\big)}\,d\nu_N\right|
       \le\eta\|f-\mathbb E[f\mid a]\|_2
                \|g-\mathbb E[g\mid a]\|_2.
\tag{25.2.16}
$$

 Functions of the shared parameter have exact correlation one when equal and normalized. There is no analogue of [(25.2.14)](#equation-weak-correlation-on-every-root-rectangle-what-can-be-imposed-at-no) on the whole curve with only constants removed.

<a id="part-weak-correlation-on-every-root-rectangle-a-change-of-the-first-variable"></a>

#### (ii) A change of the first variable

Begin with a fixed strictly positive trigonometric density $P\,dm_2$ in $\mathcal P_z$, and write $p$ for its second marginal. Such laws suffice. For example, first smooth an arbitrary law by product Fejér convolution with a vanishing Haar mixture. Each rotated competitor can be pulled back to the original law and the columns averaged. Jensen gives the same budget and the error increases by at most $K(\mathbb E_\gamma\|F\circ\gamma-F\|_\infty^2)^{1/2}$, where $\gamma$ has this rotation law. This tends to zero for the individual $F$. The restrictions defining $\mathcal P_z,\mathcal P_0$ are preserved.

Let $0<r<1$ be fixed, $b(z)=(z-r)/(1-rz)$, and set

$$
\phi_n(z)=z\, b(z)^n,\qquad
         F_n(z,w)=F(\phi_n(z),w),\quad P_n=P(\phi_n(z),w).
$$

 The map preserves Haar on the circle. The conditional expectation of an algebra function $G(z,w)$ given $(\phi_n(z),w)=(u,w)$ for product Haar is analytic in $(u,w)$ in the Hardy space sense. Indeed its pairing with every $u^j,\ j\ge1$, by bilinear integration in $u$ vanishes because $\phi_n(0)=0$, and the other variable is unchanged. Equivalently check on monomials and tensor the two operators. For $zG$ the conditional expectation has zero constant in $u$ as well. Conditional expectation for the new density uses the same fibers. The positive upper and lower bounds for the individual density allow polynomial approximation of the descended column in second norm. Rescale approximants if necessary to enforce the budget. Jensen, and pullback in the other direction, give

<a id="equation-weak-correlation-on-every-root-rectangle-a-change-of-the-first-variable"></a>

$$
b_K(F_n,P_n\,dm_2)=b_K(F,P\,dm_2).
\tag{25.2.17}
$$

 The same moment calculation proves membership in the stated class for the new law.

For each fixed nonzero integer $j$,

<a id="equation-weak-correlation-on-every-root-rectangle-a-change-of-the-first-variable-2"></a>

$$
\sup_{a\in\mathbb Z}
                 |\widehat{\phi_n^j}(a)|\longrightarrow0.
\tag{25.2.18}
$$

 For completeness on the circle take $b(e^{it})=e^{i\psi(t)}$ with a continuous phase on the full parameter interval. Its derivative is $(1-r^2)/(1-2r\cos t+r^2)$. Outside fixed neighborhoods of $0,\pi,2\pi$, on each of the two closed remaining intervals the derivative is strictly monotone with second derivative of the phase bounded away from zero. The phase in the Fourier integral is $nj\psi(t)+(j-a)t$. Where its derivative has size at most $\sqrt n$ the length is $O_j(n^{-1/2})$ on each remaining interval. Elsewhere integrate by parts, using monotonicity of the reciprocal derivative on each piece, for the same bound. Then shrink the omitted neighborhoods. The estimates are uniform in $a$.

It follows, since $P$ has fixed finite spectrum, that

<a id="equation-weak-correlation-on-every-root-rectangle-a-change-of-the-first-variable-3"></a>

$$
\sup_{a\ne0}\left(\sum_d|\widehat P_n(a,d)|^2
                                      \right)^{1/2}=o(1),\qquad
          \|P_n\|_2=\|P\|_2 .
\tag{25.2.19}
$$

 Replace $P_n$ by a sufficiently long Fejér convolution $R$ in the **first variable alone**. The second marginal is unchanged. Preserve the moment restrictions, [(25.2.19)](#equation-weak-correlation-on-every-root-rectangle-a-change-of-the-first-variable-3) as upper bounds, and change $b_K$ by as little as desired for the individual $n$. The last assertion follows from uniform relative approximation, by scaling feasible columns in either direction and using $\|F_n\|_\infty\le1$. Henceforth $n,R$ are fixed.

<a id="part-weak-correlation-on-every-root-rectangle-separating-the-fourier-rows"></a>

#### (iii) Separating the Fourier rows

For a large integer $M$ put

$$
\pi_M(z,w)=(z^M w,w^M),\qquad
         \rho=R\circ\pi_M,\quad \widetilde F=F_n\circ\pi_M .
$$

 This is a holomorphic self-map of the bidisk and a Haar covering of its distinguished boundary. All gap and norm bounds are retained. A frequency $(a,d)$ becomes $(Ma,a+Md)$. When $M$ exceeds twice the degrees of $R$, old mixed frequencies with nonzero indices of opposite signs stay mixed, and second-only frequencies stay second-only. These are all the nonconstant frequencies possible. Thus $\rho\,dm_2\in\mathcal P_z$ and its second density is $p(w^M)$. For the origin subclass both marginals are Haar.

We have

<a id="equation-weak-correlation-on-every-root-rectangle-separating-the-fourier-rows"></a>

$$
\lim_{M\to\infty} b_K(\widetilde F,\rho\,dm_2)
                                 =b_K(F_n,R\,dm_2).
\tag{25.2.20}
$$

 Pullback gives the upper bound. Average near-minimizing columns on the kernel of the torus covering. They descend to $L^2(R\,dm_2)$ with budget at most $K$, and their errors for $F_n$ are no larger. The descended Fourier support satisfies $Ma\ge0,\ a+Md\ge0$, since those are the lifted indices and the original columns are analytic. Along any subsequence giving the lower limit take a further weakly convergent subsequence in the fixed weighted space. Fourier coefficients are continuous functionals since $R$ has a positive minimum. Each fixed index outside the analytic quadrant is eventually excluded. The limit therefore lies in the analytic closure with the same budget, and lower semicontinuity gives the other bound. There is no assertion that descent is analytic for fixed $M$.

For this fixed large $M$, form the kernel

$$
D(z,w)=\rho(z,w)-p(w^M).
$$

 On the two **unweighted** Haar spaces its nonzero singular values are exactly the nonzero numbers

<a id="equation-weak-correlation-on-every-root-rectangle-separating-the-fourier-rows-2"></a>

$$
\left(\sum_d|\widehat R(a,d)|^2\right)^{1/2},
                                  \qquad a\ne0.
\tag{25.2.21}
$$

 Indeed each output row has index $Ma$. Input indices $-(a+Md)$ are all distinct across these rows, by the degree restriction. The row norms are therefore the singular values. Their maximum tends to zero with $n$ and their squared sum is bounded by $\|P\|_2^2$. The $\ell^q$ norm tends to zero since $q>2$. Passing to the input space with weight $p(w^M)$ costs at most $(\min p)^{-1/2}$ by operator composition. This number was fixed **before** $n$ was chosen. The output on constants is zero and the operator is precisely the centered conditional expectation in [(25.2.14)](#equation-weak-correlation-on-every-root-rectangle-what-can-be-imposed-at-no). These arguments in order prove [(25.2.14)](#equation-weak-correlation-on-every-root-rectangle-what-can-be-imposed-at-no).

<a id="part-weak-correlation-on-every-root-rectangle-the-finite-rectangles"></a>

#### (iv) The finite rectangles

Choose $N$ so large that each of the degrees of $\rho$ is less than $N/2$. On the root rectangle the two marginal formulas follow by summing characters. Each collection of characters of indices in the original frequency range is orthonormal for uniform counting on its respective root set, for **every** $a$. Thus the unweighted kernel $D$ on these sets has exactly the same nonzero singular values [(25.2.21)](#equation-weak-correlation-on-every-root-rectangle-separating-the-fourier-rows-2), with the same bound after changing the input norm. This proves [(25.2.15)](#equation-weak-correlation-on-every-root-rectangle-what-can-be-imposed-at-no-2). For Haar $t$ the map $t\mapsto(t^N,t^{N+1})$ over $a=t^{N(N+1)}$ visits all pairs of roots with equal conditional weight by coprimality. The weighted law has the same uniform $a$ marginal. This proves [(25.2.16)](#equation-weak-correlation-on-every-root-rectangle-what-can-be-imposed-at-no-3) by conditional Cauchy–Schwarz. [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice) now gives the claimed fixed-budget transfer, including the degree and density envelope. In the origin subclass the same moment calculation transfers all analytic moments. Only the parent has the bidisk gap throughout.

At $q=2$ the unweighted squared sum in [(25.2.21)](#equation-weak-correlation-on-every-root-rectangle-separating-the-fourier-rows-2) is $\|R-p\|_2^2$, which need not be small. For Haar second marginal, a uniform upper bound on that sum would already give uniform integrability of the weights by Cauchy–Schwarz. The estimates here keep room for concentration. They give no single approximating column with a common budget for all these densities.

<a id="proposition-fourier-mass-on-algebraic-curves"></a>

### Proposition 25.2.4. Fourier mass on algebraic curves

An unconditional strengthening of [Proposition 25.2.3](#proposition-weak-correlation-on-every-root-rectangle). All data below are on the closed bidisk with the original length and lower bound, $\delta\le |F|\le1$. We give a version for [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) and another for the simultaneous two-axis dual test [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). The distinction between their moment conditions is essential.

For any fixed integer $d\ge1$ set

$$
{\cal C}_d(R)=\sup_{\substack{0\ne Q\in\mathbb R[X,Y]\\\deg Q\le d}}
       \sum_{(k,l)\ne(0,0),\ Q(k,l)=0}|\widehat R(k,l)|.
$$

 Use Euclidean norms for rows. In particular all affine lines are included, with every direction and translation.

<a id="part-fourier-mass-on-algebraic-curves-statements"></a>

#### (i) Statements

For **each** $K>0,\ \epsilon>0$ the supremum of $b_K$ over all parents and $\mathcal P_z$ is unchanged with the following restrictions on the parent density in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies):

<a id="equation-fourier-mass-on-algebraic-curves-statements"></a>

$$
\rho>0\text{ trigonometric polynomial},\quad
       p(w)=\int\rho(z,w)dm(z),\qquad
          {\cal C}_d(\rho-p)\le\epsilon\sqrt{\min p}.
\tag{25.2.22}
$$

 Here $\rho\,dm_2\in\mathcal P_z$, and the degree and density restrictions with any fixed divergent envelope and arbitrarily large $N$ are retained. In the origin subclass one has the corresponding assertion with $p=1$. The same restrictions also work on the torus before passing to the curves. The conclusions [(25.2.14)](#equation-weak-correlation-on-every-root-rectangle-what-can-be-imposed-at-no)–[(25.2.16)](#equation-weak-correlation-on-every-root-rectangle-what-can-be-imposed-at-no-3) with any prescribed exponent $q>2$ and tolerance can be imposed at the same time.

For the dual statement, write $M_*$ for the supremum over the parents of the infimum uniform inverse norm in the algebra. Fix any $1\le r<\infty$ and prescribed $d,\epsilon>0$ with $d$ integral. Use a positive trigonometric density $\rho$ with **both** marginal densities 1, and a row trigonometric polynomial $V$ annihilating all analytic columns under bilinear integration against Haar. Require

<a id="equation-fourier-mass-on-algebraic-curves-statements-2"></a>

$$
{\cal C}_d(\rho)+{\cal C}_d(V)<\epsilon.
\tag{25.2.23}
$$

 Then

<a id="equation-fourier-mass-on-algebraic-curves-statements-3"></a>

$$
\boxed{\quad
 \inf_{F,\rho,V}
 \max\left\{\sup_z\|E(z,\cdot)\|_{L^r(\rho(z,\cdot)dm)},
            \sup_w\|E(\cdot,w)\|_{L^r(\rho(\cdot,w)dm)}\right\}
              =1/M_*,\qquad E=F-V/\rho .
       \quad}
\tag{25.2.24}
$$

 One may also demand that each nonconstant frequency of either polynomial has **both** absolute coordinates larger than an arbitrary prescribed integer, and that $V$ annihilate columns after arbitrary negative shifts up to this integer in both variables.

**Conditional consequence.** Under failure, the same two-axis tests may take $r\to\infty$ through finite exponents. The two-coordinate conditional norm requirement was already available in [Theorem 7.5.2](right-sides-and-the-small-exponent-limit.md#theorem-the-reciprocal-of-the-exact-cost). The additional condition here controls every affine line and indeed every curve in the statement, and the parent and row lengths require no augmentation.

<a id="part-fourier-mass-on-algebraic-curves-dispersing-one-finite-list-of-frequencies"></a>

#### (ii) Dispersing one finite list of frequencies

We use the following elementary construction. Fix a finite list of nonzero integers $j$. Write $B(u)=(u-r_0)/(1-r_0u)$ with $0<r_0<1$ fixed. For all the listed $j$ the circle function $B(u)^{nj}$ has Fourier coefficients bounded by $C n^{-1/3}$, and the sum of their absolute values outside $[-C_0n,C_0n]$ is at most $C e^{-n}$ with $C_0$ sufficiently large. To check the first assertion use the phase proof of [(25.2.18)](#equation-weak-correlation-on-every-root-rectangle-a-change-of-the-first-variable-2), cutting out neighborhoods of radius $n^{-1/3}$ around $0,\pi,2\pi$. The absolute second derivative of the full phase on the remaining intervals is at least $c n^{2/3}$. The portion with derivative below $n^{1/3}$ in absolute value has length $O(n^{-1/3})$. Integrate by parts with monotone derivative on the other pieces. For the tail use Cauchy's coefficient bound on one circle of radius strictly between 1 and $1/r_0$ for positive $j$, and conjugation on the unit circle for negative $j$.

Put $L=(d+1)(d+2)/2$ and fix an integer $h>3(L-2)$, at least two. For each $n$ there is a $2\times h$ matrix $A$ of **positive integer** entries, injective on the box $\mathcal B=[-C_0n,C_0n]^h\cap\mathbb Z^h$, such that for any curve of degree at most $d$ in the definition, any translate $v+A\mathcal B$ has at most

<a id="equation-fourier-mass-on-algebraic-curves-dispersing-one-finite-list-of-frequencies"></a>

$$
(2C_0n+1)^{L-2}
\tag{25.2.25}
$$

 points on it. Round the box size upwards to an integer if necessary. Indeed for each $L$ affinely independent points in the box, require their projected points to have nonsingular evaluation matrix on the $L$ monomials of total degree at most $d$. This determinant is a nonzero polynomial in the entries of $A$. An affine projection can take those points to any prescribed set of $L$ points, and translation of the output preserves nonsingularity. An example of a nonsingular set is the integer triangle $i,j\ge0,\ i+j\le d$, by successive division by $Y,Y-1,\ldots$ of a vanishing polynomial. Require injectivity by the corresponding nonzero squared-distance polynomials. The product of finitely many nonzero polynomials cannot vanish throughout the positive integer grid, by induction on the number of variables. The preimages of the points of any one curve must now lie in an affine space of dimension at most $L-2$. Some coordinate projection of that dimension is injective there, giving [(25.2.25)](#equation-fourier-mass-on-algebraic-curves-dispersing-one-finite-list-of-frequencies).

Write the columns of $A$ as $(p_i,q_i)$ and take

$$
D(z,w)=\prod_{i=1}^h B(z^{p_i}w^{q_i})^n .
$$

 This is an algebra contraction unimodular on the torus. Replace $D^j$ there by the product $W_j$ of the individual truncated Fourier series above. Use $W_{-j}=\overline{W_j}$ and $W_0=1$. The uniform error is $O(e^{-n})$, for fixed $h$ and list. By injectivity each coefficient in the product is at most $C^h n^{-h/3}$. Consequently for **every** translate of the spectrum of $W_j$, $j\ne0$, the sum of the absolute coefficients on any of our curves is

<a id="equation-fourier-mass-on-algebraic-curves-dispersing-one-finite-list-of-frequencies-2"></a>

$$
O(n^{L-2-h/3})=o(1),
\tag{25.2.26}
$$

 even including the origin. No control of the size of the entries of $A$ is required.

<a id="part-fourier-mass-on-algebraic-curves-retaining-the-weighted-budget"></a>

#### (iii) Retaining the weighted budget

Begin with a fixed positive polynomial density $P$ in $\mathcal P_z$ with second marginal $p_0$. As in [Proposition 25.2.3(ii)](#part-weak-correlation-on-every-root-rectangle-a-change-of-the-first-variable) of Weak correlation these suffice. Take the first indices $a\ne0$ occurring in $P$ for the list in [Proposition 25.2.4(ii)](#part-fourier-mass-on-algebraic-curves-dispersing-one-finite-list-of-frequencies) here. For each fixed $n,A,D$ and a much larger $M$, put

<a id="equation-fourier-mass-on-algebraic-curves-retaining-the-weighted-budget"></a>

$$
\pi_M=(z^M D(z,w),w^M),\qquad
   \rho(z,w)=\sum_{a,b}\widehat P(a,b) z^{Ma}w^{Mb}W_a(z,w).
\tag{25.2.27}
$$

 For large $n$ this is positive by uniform approximation to $P\circ\pi_M$. Since in $P$ all terms with $a\ne0$ have $ab<0$, their frequencies remain strictly mixed for sufficiently large $M$. The terms with $a=0$ give precisely $p(w)=p_0(w^M)$. Thus we have exact normalization, the required moment condition and [(25.2.22)](#equation-fourier-mass-on-algebraic-curves-statements) by [(25.2.26)](#equation-fourier-mass-on-algebraic-curves-dispersing-one-finite-list-of-frequencies-2), since $\min p_0>0$ was fixed. The kernel $\rho-p$ has sums of absolute Fourier coefficients in each row and each column $o(1)$ by the line case, and bounded Hilbert–Schmidt norm by the uniform upper bound. The Schur test, then interpolation of the singular values as in [(25.2.21)](#equation-weak-correlation-on-every-root-rectangle-separating-the-fourier-rows-2), give all the stated correlation bounds upon taking $n$ large enough. Use the identical finite Fourier argument from [Proposition 25.2.4(iv)](#part-fourier-mass-on-algebraic-curves-both-coordinates-in-the-dual-problem) there on root rectangles.

Here $\pi_M$ is generally **not** a group covering. Nevertheless for fixed $n,A,D$ we have

<a id="equation-fourier-mass-on-algebraic-curves-retaining-the-weighted-budget-2"></a>

$$
\lim_{M\to\infty} b_K\big(F\circ\pi_M,
                       (P\circ\pi_M)dm_2\big)=b_K(F,P\,dm_2).
\tag{25.2.28}
$$

 Use the same infimum for the finite positive measures on the left, without normalizing. Haar pushed forward by $\pi_M$ tends weakly to Haar, since each nonconstant character gives a fixed continuous factor times a frequency tending to infinity. This and pullback of fixed columns with slack prove the upper bound. For the opposite bound take near-minimizing columns $G_M$ along a lower limit. They are bounded in unweighted second norm by the fixed positive minimum of $P$. On a subsequence the functionals

$$
T\longmapsto\int (T\circ\pi_M)^*G_M(P\circ\pi_M)dm_2
$$

 converge on a countable uniformly dense family of continuous columns, hence on all of them. The limit has norm at most $K$ in $L^2(P\,dm_2)$ by Cauchy–Schwarz and weak convergence of the pushforwards. Represent by a column $G$ there. Use the test $T=u^a v^b/P$ in each entry, in the old variables $u,v$. If $a<0$ or $b<0$, the corresponding coefficient of $G$ vanishes. In fact $(u^a v^b)\circ\pi_M$ has a fixed torus factor $D^a$ times the character at $(Ma,Mb)$. Approximating the fixed factor uniformly by trigonometric polynomials shows that the analytic projection tends to zero in unweighted second norm. Thus $G$ is analytic in the closure. Pairing the residuals with pullbacks of fixed continuous scalar tests gives $\|1-FG\|_{L^2(P)}$ at most the lower limit of their norms by the same duality. This proves [(25.2.28)](#equation-fourier-mass-on-algebraic-curves-retaining-the-weighted-budget-2).

Finally the uniform relative error of $\rho$ compared with $P\circ\pi_M$ tends to zero with $n$, independently of $M$. Scaling budgets as in [(25.2.19)](#equation-weak-correlation-on-every-root-rectangle-a-change-of-the-first-variable-3) transfers the conclusion to [(25.2.27)](#equation-fourier-mass-on-algebraic-curves-retaining-the-weighted-budget). The order is to choose $n$ for the tolerance and then $M$ for the fixed $n$. The parent $F\circ\pi_M$ retains the full closed bidisk gap. Take $N$ last using [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice). This proves the first statement.

<a id="part-fourier-mass-on-algebraic-curves-both-coordinates-in-the-dual-problem"></a>

#### (iv) Both coordinates in the dual problem

For a fixed row $F$ with infimum inverse cost $C_F$, choose a probability $\sigma$ and a row $v$ of norm one almost everywhere such that $(F-v/C_F)d\sigma$ annihilates the algebra columns. One proof is to norm an inverse in the quotient by the kernel of $F$, extend to continuous columns and represent by $v\,d\sigma$. Testing $G-YFG$ with any one inverse $Y$ gives the assertion. Smooth both measures by the same strictly positive product trigonometric approximate identity. This gives polynomials $P>0,R$, with $\int P=1$ and $R$ still annihilating. For any prescribed $\gamma>0$,

<a id="equation-fourier-mass-on-algebraic-curves-both-coordinates-in-the-dual-problem"></a>

$$
\|F-R/P\|_{L^r(P\,dm_2)}< C_F^{-1}+\gamma
\tag{25.2.29}
$$

 is obtained by sufficiently fine smoothing. Indeed apply conditional Jensen in the random rotation and uniform continuity of $F$, with $r$ finite and fixed here.

Take a uniform trigonometric approximation $S$ to the continuous function $|F-R/P|^r P$ within $\gamma$. Choose an integer $H$ so large that $a+Hb\ne0$ for all nonzero frequencies in $P,R,S$. Use these indices $j=a+Hb$ in [Proposition 25.2.4(ii)](#part-fourier-mass-on-algebraic-curves-dispersing-one-finite-list-of-frequencies). Choose $J$ larger than all absolute frequency coordinates of the $W_j$'s plus the prescribed shift cutoff. Then choose $M$ much larger than $J$ times the maximum input degrees plus the same widths and cutoff. Take the holomorphic map

$$
\Pi=(z^M w^J D,\ z^J w^M D^H).
$$

 For each polynomial $T=P,R,S$, put

$$
[T]=\sum_{a,b}\widehat T(a,b)
           z^{Ma+Jb} w^{Ja+Mb} W_{a+Hb}(z,w).
$$

 This approximates $T\circ\Pi$ uniformly within $O_T(e^{-n})$. Nonconstant frequencies have both absolute coordinates above the cutoff. Any positive old coordinate remains positive above the cutoff in the same coordinate, by dominance of $M$. Thus $\rho=[P]$ is positive for large $n$, with both marginals exactly one, and $V=[R]$ has the required annihilation even after the indicated shifts. Equation [(25.2.26)](#equation-fourier-mass-on-algebraic-curves-dispersing-one-finite-list-of-frequencies-2) gives [(25.2.23)](#equation-fourier-mass-on-algebraic-curves-statements-2). In addition every slice integral of $[S]$ in either direction is exactly its old constant $\int S\,dm_2$. The function $|F\circ\Pi-V/\rho|^r\rho$ is uniformly within $\gamma+o(1)$ of $[S]$, by the fixed positive minimum, for $n\to\infty$ with these old inputs fixed. This gives the two upper bounds in [(25.2.24)](#equation-fourier-mass-on-algebraic-curves-statements-3) by [(25.2.29)](#equation-fourier-mass-on-algebraic-curves-both-coordinates-in-the-dual-problem) and then $\gamma\downarrow0$. Finally vary the old parent. Pairing any actual solution for the new parent with the test gives the reverse inequality since $V$ annihilates all analytic columns. This proves [(25.2.24)](#equation-fourier-mass-on-algebraic-curves-statements-3).

The line bound in [(25.2.23)](#equation-fourier-mass-on-algebraic-curves-statements-2) also gives arbitrarily small centered correlation in $\mathcal S^q$ for each fixed $q>2$, by the same Schur estimate and the finite old upper bound in each approximation. All directions here are spectral directions. These restrictions do not make $\rho$ close to 1 in variation or in second norm. No statement about strictness of $S_z$ follows just from imposing them.

<a id="lemma-two-stopped-coordinates"></a>

### Lemma 25.2.5. Two stopped coordinates (conditional)

Assume $S_z(m,\delta)\le1$ and failure of a uniform inverse bound for that same class. By [(25.2.24)](#equation-fourier-mass-on-algebraic-curves-statements-3) or [§7.5](right-sides-and-the-small-exponent-limit.md#section-shifted-hardy-tests-and-conditional-errors), use [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) for a common regular law $\mu$, with both marginals Haar and both conditional second norm errors tending to zero. The endpoint is the same after exchanging the two coordinates. Use the two versions of [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber) and [Proposition 25.2.2](#proposition-the-range-on-every-stopped-slice).

Write $(\zeta,\omega)$ for the physical pair, $U,V$ for the labels of the first and second coordinate models, and $x,y$ for their profiles. Thus $U$ is uniform given $\zeta$ and $V$ uniform given $\omega$. No independence of the two labels is assumed.

<a id="part-two-stopped-coordinates-the-probability-space-and-four-events"></a>

#### (i) The probability space and four events

Conditionally on the physical pair, take independent first- and second-disk Brownian histories from zero given their respective exits $\zeta,\omega$. In each disk take any stopping time before exit adapted to that disk alone, varying with the test if desired. Denote the stopped histories by $h,k$, with stopped points $b,c$. Use $\lambda,\kappa$ for the separate laws of the histories. The common sampling law is

<a id="equation-two-stopped-coordinates-the-probability-space-and-four-events"></a>

$$
d\Lambda=d\lambda(h)d\kappa(k)
       P_b(\zeta)P_c(\omega)d\mu(\zeta,\omega).
\tag{25.2.30}
$$

 Indeed this is disintegration of the conditional exit laws on each disk, using the Haar marginals. In particular integrating out either history removes its Poisson factor. The histories themselves typically do **not** have product law after integrating out the physical variables.

Write

$$
A=\{U\le x(b)\},\quad B=\{V\le y(c)\},\qquad
  D_z=\frac{\zeta-b}{1-\bar b\zeta},\quad
  D_w=\frac{\omega-c}{1-\bar c\omega}.
$$

 In integrals let $A,B$ also stand for their indicators. For any $G=G_{h,k}(z,w)$ measurable in the histories and analytic in the bidisk algebra for fixed histories, of joint second norm at most one in [(25.2.30)](#equation-two-stopped-coordinates-the-probability-space-and-four-events), we have

<a id="equation-two-stopped-coordinates-the-probability-space-and-four-events-2"></a>

$$
\boxed{\begin{array}{rl}
 \displaystyle\int(1-A)(1-B)\,F G\,d\Lambda&=o(1),\\
 \displaystyle\int A(1-B)\,D_z G\,d\Lambda&=o(1),\\
 \displaystyle\int (1-A)B\,D_w G\,d\Lambda&=o(1),\\
 \displaystyle\int AB\,D_z D_w G\,d\Lambda&=o(1).
 \end{array}}
\tag{25.2.31}
$$

 The first line uses columns, the others scalars. The errors are uniform in the stops and the unit ball for the indicated **global** norm. The conclusions remain valid with an extra factor $f(U,V)$ for any fixed continuous $f$, or a fixed bounded step function on finitely many rectangles. Only the first line uses the row. The last three lines use moment conditions with different ideals.

<a id="part-two-stopped-coordinates-proof"></a>

#### (ii) Proof

Write $Q_b$ for the algebra filter on the first slice and $R_c$ for the one on the second. They have norms at most two and $Q_b(b,w)=R_c(z,c)=1$. Use $W_b$ for the physical wandering vector $X(b)$ in the first model and $W'_c$ for its counterpart in the second. We have

$$
\|Q_b-A\|_{L^2(\Lambda)}+\|W_b-A\|_{L^2(\Lambda)}
  +\|R_c-B\|_{L^2(\Lambda)}+\|W'_c-B\|_{L^2(\Lambda)}=o(1)
$$

 by [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by), [(25.1.43)](#equation-changing-the-law-of-the-label-at-reading-the-label-at-arbitrary-stopping) and the filter comparison, since each comparison uses just one history. For the first line of [(25.2.31)](#equation-two-stopped-coordinates-the-probability-space-and-four-events-2) replace the weight by $(1-Q_b)(1-R_c)$ in joint second norm. For fixed histories

$$
P_b(\zeta)(1-Q_b)P_c(\omega)(1-R_c)
$$

 extends to the algebra by cancellation of the two poles. Thus [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) replaces $F$ by $E$ exactly. The remaining bound is $9\|E\|_{L^2(\mu)}$ by the joint norm and [(25.2.30)](#equation-two-stopped-coordinates-the-probability-space-and-four-events).

In the second line replace $A(1-B)$ by $\overline{W_b}(1-R_c)$ in joint second norm. The cost is small by first changing the second factor while the first is still bounded, then changing the first against the bounded new second factor. For a fixed history in each disk absorb $P_c(1-R_c)$ into the analytic test. The resulting pairing against $\overline{W_b}D_z P_b$ is zero. Indeed the Poisson average of the conditional pairing with a constant Wold vector evaluates its analytic partner at $b$, where $D_z=0$. Exchange variables for the third line. In the fourth line replace $AB$ by $\overline{W_b}R_c$, and absorb $D_w P_c R_c$ into the test instead. This completes the proof. The calculations at fixed histories require no uniform bound on the norms after absorbing a Poisson factor. Integrability of the original averaged expressions follows directly by Cauchy–Schwarz in [(25.2.30)](#equation-two-stopped-coordinates-the-probability-space-and-four-events).

For a polynomial in the labels substitute their bounded analytic realizations $U^0,V^0$ from [(25.1.25)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the). The error tends to zero in joint second norm, since the physical marginal in [(25.2.30)](#equation-two-stopped-coordinates-the-probability-space-and-four-events) is $\mu$. This proves the extension to continuous $f$ by uniform approximation. For step functions smooth the finitely many cuts with cost tending to zero in second norm uniformly by the individual uniform label distributions. No bound on the joint density of the labels is needed.

<a id="part-two-stopped-coordinates-what-is-known-after-both-histories"></a>

#### (iii) What is known after both histories

For any sequence of algebra functions $g$ of norm at most two with $\|\Im g\|_\infty=o(1)$, we have

<a id="equation-two-stopped-coordinates-what-is-known-after-both-histories"></a>

$$
\begin{aligned}
   \int A|g(\zeta,\omega)-g(b,\omega)|^2d\Lambda
       +\int B|g(\zeta,\omega)-g(\zeta,c)|^2d\Lambda&=o(1),\\
   \int (A\vee B)
   |g(\zeta,\omega)-g(b,\omega)-g(\zeta,c)+g(b,c)|^2
                                      d\Lambda&=o(1).
 \end{aligned}
\tag{25.2.32}
$$

 The first line is [(25.2.12)](#equation-the-range-on-every-stopped-slice-what-happens-on-the-part-of). In the second line the mixed difference $D$ vanishes identically on both slices. Thus $D^2/(D_zD_w)$ extends to the bidisk algebra with bounded norm by successive division. On $AB$ use the last line of [(25.2.31)](#equation-two-stopped-coordinates-the-probability-space-and-four-events-2), and on the two mixed parts use the corresponding single division. This shows that the integral of $D^2$ on the union is $o(1)$, hence the same for $|D|^2$ by the uniformly small imaginary part. In particular

<a id="equation-two-stopped-coordinates-what-is-known-after-both-histories-2"></a>

$$
\int AB\left(|U-U^0(b,c)|^2+|V-V^0(b,c)|^2\right)d\Lambda=o(1).
\tag{25.2.33}
$$

 The formula determines both labels on this event up to a small integrated error. It does not assert that the event is itself measurable in the two histories.

<a id="part-two-stopped-coordinates-conditional-variation-on-each-mixed-part"></a>

#### (iv) Conditional variation on each mixed part

Fix $0\le f\le1$ of the type allowed after [(25.2.31)](#equation-two-stopped-coordinates-the-probability-space-and-four-events-2), and put $Z=A(1-B)f(U,V)$. With $\mathcal F$ the sigma field of the two histories, form the subprobability measure on the first circle

$$
\alpha_{\mathcal F}(H)
                      =\mathbb E_\Lambda[Z\mathbf1_{\{\zeta\in H\}}
                                         \mid\mathcal F].
$$

 Then, with variation without a factor $1/2$,

<a id="equation-two-stopped-coordinates-conditional-variation-on-each-mixed-part"></a>

$$
\boxed{\quad
    \mathbb E_\Lambda
       \|\alpha_{\mathcal F}
          -\alpha_{\mathcal F}(\mathbb T) P_b\,dm\|_{\rm TV}
                                      =o(1).
           \quad}
\tag{25.2.34}
$$

 There is a symmetric formula on $(1-A)B$ for the second circle. This is an assertion averaged over the histories, weighted by the event mass. It gives the corresponding assertion for the evolution of the first disk **after** the stop, since given the exit and the first history that evolution has the ordinary conditional Brownian law, unaffected by the other history or by functions of the physical pair.

For proof, the second line of [(25.2.31)](#equation-two-stopped-coordinates-the-probability-space-and-four-events-2) yields, with $\alpha=\alpha_{\mathcal F}$ and $m_\alpha=\alpha(\mathbb T)$,

$$
\mathbb E_\Lambda\,e_{\mathcal F}=o(1),\qquad
   e_{\mathcal F}=\sup_{\|h\|_{A(\mathbb D)}\le1}
                   \left|\int h\,d\alpha-m_\alpha h(b)\right|.
$$

 Indeed $(h-h(b))/D_z$ has norm at most two, and we can choose near-maximizers and phases measurably by a countable dense set. To pass to variation take a real trigonometric polynomial $0\le v\le1$, and an analytic polynomial $H$ with boundary real part $v$ and imaginary part zero at $b$. For $0<t<1$ the disk contraction $\exp(-tH)$ satisfies

$$
(1-e^{-t})\int v\,d\alpha
   \le \Re\int(1-\exp(-tH))\,d\alpha
   \le m_\alpha\,t\int v P_b\,dm+e_{\mathcal F}.
$$

 Hence the excess of $\alpha$ over $m_\alpha P_b\,dm$ on any such test is at most $C(t m_\alpha+e_{\mathcal F}/t)$. Positive Fejér approximation of continuous tests in $[0,1]$ and the equal masses give the variation bound. Take expectations and then $t\downarrow0$.

One consequence uses any fixed label box $I\times J$ and deterministic levels $s,t$ with $\sup I\le s,\ t\le\inf J$, both levels interior. Stop at their first hits in the two models. On this box [(25.2.34)](#equation-two-stopped-coordinates-conditional-variation-on-each-mixed-part) says that the first exit, even after conditioning on the other stopped history and the box, has Poisson law up to vanishing mass-weighted variation. The two earlier labels become recoverable by [(25.2.33)](#equation-two-stopped-coordinates-what-is-known-after-both-histories-2) once both stops have passed their upper thresholds. No unrestricted iterative conditioning on events of vanishing mass is used.

The last event in [(25.2.31)](#equation-two-stopped-coordinates-the-probability-space-and-four-events-2) only annihilates the product ideal at the two centers. In particular [(25.2.33)](#equation-two-stopped-coordinates-what-is-known-after-both-histories-2) does not prove that general complex rows can be replaced there by their values at $(b,c)$. The uniform estimate needed to contradict the change bound [(25.2.7)](#equation-operator-loss-on-projection-intervals-a-forced-change-in-the-original-3) remains open.

<a id="proposition-interior-tests-on-label-rectangles"></a>

### Proposition 25.2.6. Interior tests on label rectangles (conditional)

Conditional in the setting of [Lemma 25.2.5](#lemma-two-stopped-coordinates). Take fixed deterministic finite partitions into intervals of $[0,1]$ in the two labels. Write $I=(u_-,u_+]$, $J=(v_-,v_+]$, ignoring the null endpoints at zero, and $D=\{U\in I,\ V\in J\}$. On each path let $a,b$ be the first-disk hits of $u_-,u_+$, and $d,c$ the second-disk hits of $v_-,v_+$. Use the initial point for zero and the exit point for one. All expectations use the joint paths and exits of [(25.2.30)](#equation-two-stopped-coordinates-the-probability-space-and-four-events). We write $\mathcal F_{a,d}$ for the two earlier histories, and use the same convention for the other pairs. The laws can change along the tests.

<a id="part-interior-tests-on-label-rectangles-moving-four-evaluations"></a>

#### (i) Moving four evaluations

For **every** bidisk algebra function $g$ with uniform norm at most one chosen measurably from $\mathcal F_{a,d}$,

<a id="equation-interior-tests-on-label-rectangles-moving-four-evaluations"></a>

$$
\begin{aligned}
  \mathbb E\,\mathbf1_D g(\zeta,\omega)
   &=\mathbb E\,\mathbf1_D g(b,\omega)+o(1)\\
   &=\mathbb E\,\mathbf1_D g(\zeta,c)+o(1)\\
   &=\mathbb E\,\mathbf1_D g(b,c)+o(1).
 \end{aligned}
\tag{25.2.35}
$$

 Errors are uniform for these choices. In particular for all algebra columns $G$ of bounded uniform norm with the same allowed dependence,

<a id="equation-interior-tests-on-label-rectangles-moving-four-evaluations-2"></a>

$$
\boxed{\qquad\mathbb E\,\mathbf1_D F(b,c)G(b,c)=o(1).\qquad}
\tag{25.2.36}
$$

 The two one-coordinate evaluations in [(25.2.35)](#equation-interior-tests-on-label-rectangles-moving-four-evaluations) have the same conclusion. These are unnormalized statements for the original row evaluated on the original bidisk.

Indeed for the pair $(b,d)$ use the second line of [(25.2.31)](#equation-two-stopped-coordinates-the-probability-space-and-four-events-2) on the box with the test $(g(z,w)-g(b,w))/D_z$ of norm at most two. This gives the first equality and even permits dependence on $\mathcal F_{b,d}$ in this equality alone. Apply the third line at $(a,c)$ for the corresponding comparison with $g(\zeta,c)$. At $(b,c)$ the last line allows the mixed difference divided by $D_zD_w$, of norm at most four, so the last assertion follows by subtraction. Whenever an upper point is terminal the corresponding single or mixed difference is identically zero. At a lower level zero the restriction that the label be strictly above the beginning profile removes only $o(1)$ probability by $x(0),y(0)\to0$ and uniform marginal labels. The first line of [(25.2.31)](#equation-two-stopped-coordinates-the-probability-space-and-four-events-2) at $(a,d)$ gives [(25.2.36)](#equation-interior-tests-on-label-rectangles-moving-four-evaluations-2) upon using [(25.2.35)](#equation-interior-tests-on-label-rectangles-moving-four-evaluations) for $FG$. Multiplication by arbitrary phases from the two earlier histories is allowed, so these differences and the last pairing are also small in first norm after conditional expectation on the two earlier histories.

An additional identity holds if $b',c'$ are later grid hits than $b,c$. For $g$ of norm one now allowed to depend on $\mathcal F_{b,c}$, one has

<a id="equation-interior-tests-on-label-rectangles-moving-four-evaluations-3"></a>

$$
\mathbb E\mathbf1_D
   \{g(b',c')-g(b,c')-g(b',c)+g(b,c)\}=o(1).
\tag{25.2.37}
$$

 Use the mixed difference identity on the four upper pairs. Terms with terminal coordinates cancel. This is a conditional statement about mixed increments only.

<a id="part-interior-tests-on-label-rectangles-lower-bounds-at-the-crossing"></a>

#### (ii) Lower bounds at the crossing

Let $K_0$ be a common disk inverse bound with slack for the given $m,\delta$. Then

<a id="equation-interior-tests-on-label-rectangles-lower-bounds-at-the-crossing"></a>

$$
\begin{aligned}
   \mathbb E\mathbf1_D |F(b,c)-F(a,c)|^2
                           &\ge K_0^{-2}\Pr(D)-o(1),\\
   \mathbb E\mathbf1_D |F(b,c)-F(b,d)|^2
                           &\ge K_0^{-2}\Pr(D)-o(1).
 \end{aligned}
\tag{25.2.38}
$$

 For the first take $G=p_a(w)$ a disk inverse on $z=a$. By [(25.2.36)](#equation-interior-tests-on-label-rectangles-moving-four-evaluations-2),

$$
\mathbb E\mathbf1_D
       |(F(a,c)-F(b,c))p_a(c)|^2
       =\Pr(D)+\mathbb E\mathbf1_D|F(b,c)p_a(c)|^2+o(1).
$$

 The other direction follows identically. Borel choices of the disk columns are possible by local correction and compactness for the individual parent. In particular the sum over all boxes in any fixed grid has lower bound $K_0^{-2}-o(1)$ for **each** of the two squared changes.

There is a corresponding uniform-norm saturation test. Use a filter $Q=FH$ at the earlier product of slices, with $Q(a,w)=Q(z,d)=1$ and range uniformly within $\gamma>0$ of the real segment $[0,1]$, at column cost depending only on $\gamma,m,\delta$. This follows by the product of the two one-slice residuals $Q=1-(1-Q_a)(1-R_d)$ using [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) at sufficiently small tolerance. Then

<a id="equation-interior-tests-on-label-rectangles-lower-bounds-at-the-crossing-2"></a>

$$
\mathbb E\mathbf1_D |Q(b,c)|^2
                             \le C\gamma\Pr(D)+o_\gamma(1).
\tag{25.2.39}
$$

 Use $|Q|^2\le\Re Q+C\gamma$ for $0<\gamma<1$ and [(25.2.36)](#equation-interior-tests-on-label-rectangles-moving-four-evaluations-2). The filter may be chosen with $\gamma\downarrow0$ slowly, using the uniform bound for **unit** columns. The same holds at the three other evaluation pairs in [(25.2.35)](#equation-interior-tests-on-label-rectangles-moving-four-evaluations). Neither [(25.2.38)](#equation-interior-tests-on-label-rectangles-lower-bounds-at-the-crossing) nor [(25.2.39)](#equation-interior-tests-on-label-rectangles-lower-bounds-at-the-crossing-2) asserts that the two individual changes in [(25.2.38)](#equation-interior-tests-on-label-rectangles-lower-bounds-at-the-crossing) are large on the very same subevent.

<a id="part-interior-tests-on-label-rectangles-beginning-again-independently-after-both-hits"></a>

#### (iii) Beginning again independently after both hits

On each sample choose its own box $D$ and upper pair $b,c$ as above. Conditional on these data and the entire original sample, draw a fresh pair $(\hat\zeta,\hat\omega)$ independently with laws $P_b\,dm,P_c\,dm$ respectively, interpreting a boundary center as a point mass. Write $\sigma$ for the law of this pair. Then **exactly** both marginals are Haar. The law of the first history through the selected upper hit is the mixture of its individual stopped laws with weights $|I|$ because $U$ is uniform given the whole first path. The latter fact follows by sampling histories given exits. Each such stopped law followed by its Poisson kernel gives Haar. The second coordinate uses $V$ in the same way. No independence between the histories was required.

Uniformly over scalar unit algebra functions,

<a id="equation-interior-tests-on-label-rectangles-beginning-again-independently-after-both-hits"></a>

$$
\boxed{\quad
       \sup_{\|g\|_\infty\le1}
           \left|\int g\,d(\sigma-\mu)\right|=o(1),\qquad
       \sup_{\|G\|_\infty\le1}\left|\int FG\,d\sigma\right|=o(1).
                 \quad}
\tag{25.2.40}
$$

 Indeed take a product Poisson integral at each upper pair and sum [(25.2.35)](#equation-interior-tests-on-label-rectangles-moving-four-evaluations) over the fixed boxes, then use [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). More precisely the comparison holds box by box including the stated choices of $g$ measurable in the earlier histories. Also for any sequence $g$ of unit algebra functions with $\|\Im g\|_\infty=o(1)$,

<a id="equation-interior-tests-on-label-rectangles-beginning-again-independently-after-both-hits-2"></a>

$$
\mathbb E|g(\hat\zeta,\hat\omega)-g(\zeta,\omega)|^2=o(1).
\tag{25.2.41}
$$

 Use [(25.2.32)](#equation-two-stopped-coordinates-what-is-known-after-both-histories) to compare the original value to $g(b,c)$ on the corresponding box. For terminal coordinates use the single-coordinate comparison. To compare the fresh value to $g(b,c)$, the complex square of their difference has mean zero conditionally by product Poisson evaluation. Its absolute square thus has mean at most $8\|\Im g\|_\infty^2$. This gives [(25.2.41)](#equation-interior-tests-on-label-rectangles-beginning-again-independently-after-both-hits-2), in particular for the two label realizations after rescaling by a fixed constant.

For equal partitions the number of parts may tend to infinity on a sufficiently slow diagonal, by first establishing the separate uniform comparisons at each fixed grid. The two coordinates may subsequently be continued by independent Brownian motions at the selected upper hits. Marginally the full paths have the ordinary Brownian law, since their selected partition indices are independent of their own original paths. This construction does not imply small variation between the two joint physical laws. Nor does [(25.2.40)](#equation-interior-tests-on-label-rectangles-beginning-again-independently-after-both-hits) directly give a joint second-norm test on the new law.

<a id="proposition-restoring-both-conditional-errors"></a>

### Proposition 25.2.7. Restoring both conditional errors

An unconditional result at the **same parent**, extending [Proposition 25.1.7](#proposition-converting-average-errors-to-conditional-bounds). Write $A=A(\mathbb D^2)$, $\|F\|_\infty\le1$, with Euclidean norms. No positive gap is required. Let $\mu$ be probabilities on the torus with both marginals Haar. Use variation norm without a half. Assume along a sequence

<a id="equation-restoring-both-conditional-errors"></a>

$$
D_F(\mu)=\sup_{\|G\|_\infty\le1}
                        \left|\int FG\,d\mu\right|=o(1)
                         \quad(G\in A^m).
\tag{25.2.42}
$$

 For any fixed $1\le r<\infty$ there are probabilities $\nu$ with both marginals **exactly** Haar and rows $E$ such that

<a id="equation-restoring-both-conditional-errors-2"></a>

$$
\boxed{\begin{aligned}
   &\|\mu-\nu\|_{\rm TV}=o(1),\qquad
                      \int(F-E)G\,d\nu=0\quad(G\in A^m),\\
   &\|E\|_{L^\infty(\nu)}\le C,\qquad
       \max\left\{\operatorname*{ess\,sup}_z
                    \|E\|_{L^r(\nu_z)},
           \operatorname*{ess\,sup}_w\|E\|_{L^r(\nu^w)}\right\}
                                                        =o(1).
 \end{aligned}}
\tag{25.2.43}
$$

 Here $\nu_z,\nu^w$ are conditional probabilities. One sequence works for all fixed finite $r$. If the input laws have densities, the new ones can be taken with strictly positive trigonometric polynomial densities. For singular inputs no such variation approximation by densities is asserted.

<a id="part-restoring-both-conditional-errors-scalar-cutoffs-with-two-prescribed-small-sets"></a>

#### (i) Scalar cutoffs with two prescribed small sets

By Hahn–Banach extension and measure representation,

$$
F\,d\mu=d\xi+d\lambda,\qquad
     \xi\perp A^m,\quad \|\lambda\|_{\rm TV}=D_F(\mu).
$$

 The annihilation is bilinear. Put $\tau=|\lambda|$, with marginals $\tau_z,\tau_w$, both of vanishing total mass. We use cutoffs in the following form, where $0<t<1/10$ is fixed and limits in the construction are taken before decreasing $t$.

For any sets $Z$ of first-coordinate Haar measure $o(1)$, there is an analytic function $A_1$ bounded by two, with boundary values and a measurable $0\le a_1\le1$ such that

<a id="equation-restoring-both-conditional-errors-scalar-cutoffs-with-two-prescribed-small"></a>

$$
\begin{gathered}
  |A_1-a_1|\le C t\quad(m\text{-a.e.}),\qquad
  a_1\le C t\ \text{on }Z,\qquad |A_1|\tau_z\le C t\,m,\\
                 A_1(0)\to1,\qquad \int(1-a_1)dm\to0.
 \end{gathered}
\tag{25.2.44}
$$

 Values used against $\tau_z$ are limits along a sequence of radii, also valid for Haar. There is an identical construction $B_1,b_1$ for the second circle and its chosen set.

For details let $\alpha=t^{-1}(\tau_z+\mathbf1_Z m)$, and in the open disk let

$$
H(u)=\int\frac{\zeta+u}{\zeta-u}d\alpha(\zeta),
       \qquad O=(1+H)^{-1},\qquad
       A_1=\frac{-\log(1-(1-e^{-1/t})O)}{1/t}.
$$

 Use the branch real on positive arguments. We have $|O|\le1,\ O(0)\to1$. As a function of $O$ the last expression has norm at most two, vanishes at zero, has real part between $-t\log2$ and 1 and imaginary part bounded by $\pi t/2$. In particular $|A_1|\le2|O|$. Clip $\Re A_1$ to obtain $a_1$. Since $A_1(0)\to1$ for fixed $t$, the bounded analytic functions tend to one in boundary second norm here. For example $O$ has that property by contraction and its value at zero, then use continuity of the fixed function of $O$. This gives the integral conclusion.

We justify the radial convention also for singular $\lambda$. On the circle $|O(r\zeta)|\le(1+P_r\alpha(\zeta))^{-1}$ with the usual Poisson convolution. Along a subsequence of radii tending to one, $O(r\cdot)$ has its ordinary Hardy boundary values Haar-a.e., and the Poisson integral of the absolutely continuous part converges there to its density, by second and first norm convergence respectively. On the singular part the displayed upper bound tends to zero in first mean for that singular measure. Indeed take a compact Haar-null set carrying all but an arbitrarily small part of the singular mass. Partition into arcs of length comparable to $1-r$. On each arc $I$ meeting the compact set, $P_r\alpha\ge c\alpha(I)/(1-r)$, so the integral there against the singular part is at most $C(1-r)$. The total length of all such arcs tends to zero. On the omitted part use the bound one. A further subsequence therefore gives zero singular-a.e. This proves [(25.2.44)](#equation-restoring-both-conditional-errors-scalar-cutoffs-with-two-prescribed-small) including the stated measure domination. Any fixed finite list of cutoffs can share the radii. In particular their products with analytic tests can be integrated by bounded convergence against $\xi$, since $|\xi|\le\mu+\tau$.

<a id="part-restoring-both-conditional-errors-averaging-successive-enlargements"></a>

#### (ii) Averaging successive enlargements

Choose $J$ with $1/J\le t$, fixed for now. Begin with $Z_0=W_0=\varnothing$. At step $j$ choose $A_j,a_j$ and $B_j,b_j$ as in [(25.2.44)](#equation-restoring-both-conditional-errors-scalar-cutoffs-with-two-prescribed-small), using $Z_{j-1}$ and $W_{j-1}$. Form the increasing sets

<a id="equation-restoring-both-conditional-errors-averaging-successive-enlargements"></a>

$$
\begin{aligned}
  Z_j&=Z_{j-1}\cup
      \{z:\ \mathbb E_\mu[1-b_j(w)\mid z]>t\},\\
  W_j&=W_{j-1}\cup
      \{w:\ \mathbb E_\mu[1-a_j(z)\mid w]>t\}.
 \end{aligned}
\tag{25.2.45}
$$

 They have Haar measure $o(1)$ for each fixed $j$ by [(25.2.44)](#equation-restoring-both-conditional-errors-scalar-cutoffs-with-two-prescribed-small), the marginal assumptions and Markov's inequality. Write

$$
D=J^{-1}\sum_j A_j B_j,\qquad d=J^{-1}\sum_j a_j b_j,\qquad
  f(z)=J^{-1}\sum_j(1-a_j(z)),\quad g(w)=J^{-1}\sum_j(1-b_j(w)).
$$

 We have $|D-d|\le Ct$ Haar-a.e. in each coordinate off the fixed exceptional null sets, hence also $\mu$-a.e. Moreover $|D|\tau$ has both marginal measures bounded by $Ct\,m$ by [(25.2.44)](#equation-restoring-both-conditional-errors-scalar-cutoffs-with-two-prescribed-small). Most importantly,

<a id="equation-restoring-both-conditional-errors-averaging-successive-enlargements-2"></a>

$$
1-Ct\le \mathbb E_\mu[d\mid z]+f(z)\le1,\qquad
   1-Ct\le \mathbb E_\mu[d\mid w]+g(w)\le1.
\tag{25.2.46}
$$

 For the first, the deficit is the average of $a_j(z)\mathbb E_\mu[1-b_j\mid z]$. If $z\in Z_{j-1}$ the first factor is at most $Ct$. Outside $Z_j$ the second is at most $t$. Only one index can have $z\in Z_j\setminus Z_{j-1}$. The other direction is identical. This estimate does not require a mixing assumption on $\mu$, even on the exceptional sets.

<a id="part-restoring-both-conditional-errors-completing-both-marginals"></a>

#### (iii) Completing both marginals

Define algebra-annihilating scalar densities on the respective circles by

$$
L_z(z)=J^{-1}\sum_j(A_j(0)-A_j(z)),\qquad
       L_w(w)=J^{-1}\sum_j(B_j(0)-B_j(w)).
$$

 They are boundary values of bounded analytic functions vanishing at zero, and differ from $f,g$ respectively by at most $Ct$ for all sufficiently late tests. Also $\int(f+g)dm_2=o(1)$ at fixed $t$. Take

$$
\begin{aligned}
     \nu_0&=(d+t)\mu+(f+g+t)m_2+|D|\tau,\\
     \chi&=D\xi+(L_z+L_w)F\,m_2.
 \end{aligned}
$$

 The row $\chi$ annihilates the algebra by the radial convention in [Proposition 25.2.7(i)](#part-restoring-both-conditional-errors-scalar-cutoffs-with-two-prescribed-small-sets) and the zero constants. Both marginals of $\nu_0$ lie between $(1-Ct)m$ and $(1+Ct)m$ by [(25.2.46)](#equation-restoring-both-conditional-errors-averaging-successive-enlargements-2). Choose $B=1+C_1t$ above both upper bounds. Complete them to $B m$ by adding the product of the two positive deficiencies divided by their common mass, or zero for zero mass. Call this measure $\omega$ and put $\tilde\nu=\nu_0+\omega$. Each marginal of $\omega$ is bounded by $Ct\,m$.

As measures,

<a id="equation-restoring-both-conditional-errors-completing-both-marginals"></a>

$$
|F\tilde\nu-\chi|
               \le Ct(\mu+m_2)+|D|\tau+\omega
               \le C\tilde\nu .
\tag{25.2.47}
$$

 The first bound has both marginals at most $Ct\,m$. Thus for $\nu=\tilde\nu/B,\ E=d(F\tilde\nu-\chi)/d\tilde\nu$ the two conditional first norms are $O(t)$ and the conditional $r$ norms are at most $C t^{1/r}$ by the uniform bound in [(25.2.47)](#equation-restoring-both-conditional-errors-completing-both-marginals). Finally $\|\nu-\mu\|_{\rm TV}=O(t)+o(1)$ since $\int(1-d)d\mu\le\int(f+g)dm_2=o(1)$. Send $t$ down on a slow diagonal. This proves [(25.2.43)](#equation-restoring-both-conditional-errors-2).

If $\mu$ has a density, first smooth $\mu,\xi,\lambda$ with a common positive trigonometric approximate identity. The extra difference between $F$ at the two rotation points tends to zero in first norm for the individual test by uniform continuity, and the change of $\mu$ is arbitrarily small in variation with marginals fixed. Thus we can start with densities for all measures, including $\lambda$. Then the completed law has a density too. Smooth $\nu,(F-E)\nu$ once more in the same way. The resulting density may be made strictly positive polynomial with both marginals exactly one. Conditional Jensen preserves the conditional first norm bound up to a vanishing addition, since each input marginal is Haar and the change of the parent under the random rotation is bounded by its uniform modulus in both coordinates. The pointwise error remains bounded by $C+2$. This proves the regular version.

In particular the independently began again measures of [(25.2.40)](#equation-interior-tests-on-label-rectangles-beginning-again-independently-after-both-hits) satisfy [(25.2.42)](#equation-restoring-both-conditional-errors). They have densities, since conditioning on any one box gives either product Poisson smoothing, smoothing in one coordinate with the other absolutely continuous, or a restriction of the original regular law. Thus they can be perturbed in variation to regular simultaneous tests [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) for the same row. No assertion is made for $r=\infty$ in the vanishing conditional bound.

<a id="part-restoring-both-conditional-errors-a-rate"></a>

#### (iv) A rate

For $0<\epsilon=D_F(\mu)$ sufficiently small the construction can be taken with variation $O((\log(1/\epsilon))^{-1/2})$ and both conditional $r$ bounds $C(\log(1/\epsilon))^{-1/(2r)}$, with an absolute constant. Indeed if $s=\tau_z(\mathbb T)+m(Z)$ in [(25.2.44)](#equation-restoring-both-conditional-errors-scalar-cutoffs-with-two-prescribed-small), then

$$
\int(1-a_1)dm\le 1-A_1(0)
    =t\log\frac{1+e^{1/t}s/t}{1+s/t}
    \le e^{1/t}s .
$$

 Use the same estimate on the opposite circle. For $s_j=2\epsilon+m(Z_j)+m(W_j)$ equation [(25.2.45)](#equation-restoring-both-conditional-errors-averaging-successive-enlargements) gives $s_j\le(1+e^{1/t}/t)s_{j-1}$. Take $J=\lceil1/t\rceil$. All mean losses including $1-A_j(0),1-B_j(0)$ are at most $2\epsilon\exp(C/t^2)$. Taking $t=C_2/\sqrt{\log(1/\epsilon)}$ with a sufficiently large absolute $C_2$ makes this at most $2\sqrt\epsilon$. The stated bounds follow from [Proposition 25.2.7(iii)](#part-restoring-both-conditional-errors-completing-both-marginals). For density regularization allow the initial first norm $2\epsilon$ and arbitrarily small final smoothing losses. At zero error the unchanged law with $E=0$ suffices without regularization.

<a id="proposition-analytic-moments-and-the-stopped-histories"></a>

### Proposition 25.2.8. Analytic moments and the stopped histories (conditional)

Assume $S_z(m,\delta)\le1$. Consider two sequences of regular simultaneous [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) tests $\mu,\nu$ with the **same** respective parents. Assume

<a id="equation-analytic-moments-and-the-stopped-histories"></a>

$$
\Delta=\sup_{g\in A,\ \|g\|_\infty\le1}
                     \left|\int g\,d(\mu-\nu)\right|=o(1).
\tag{25.2.48}
$$

 Mere weak convergence against each fixed function is insufficient for the following proof. The assumptions hold for the original and the corrected independent continuation by [(25.2.40)](#equation-interior-tests-on-label-rectangles-beginning-again-independently-after-both-hits) and [(25.2.43)](#equation-restoring-both-conditional-errors-2). Use the labels and notation in [Lemma 25.2.5](#lemma-two-stopped-coordinates).

<a id="part-analytic-moments-and-the-stopped-histories-profile-and-label-stability"></a>

#### (i) Profile and label stability

For a single ordinary Brownian path $B$ in the first coordinate up to exit $T$,

<a id="equation-analytic-moments-and-the-stopped-histories-profile-and-label-stability"></a>

$$
\boxed{\quad
      \mathbb E\sup_{s\le T}|x^\mu(B_s)-x^\nu(B_s)|=o(1).
                       \quad}
\tag{25.2.49}
$$

 The analogous assertion holds for the second profile. For the first assertion the first-coordinate hypotheses alone suffice. Choose the same filters $Q_b$ sufficiently slowly for both tests. At any stop before exit with stopped history $h$, law $\lambda$ and point $b$, [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2) gives the two profiles within uniform $o(1)$ of the respective integrals of $P_b Q_b$. For any measurable $|e(h)|\le1$,

$$
\int e(h)P_b(\zeta)(1-Q_b(z,w))d\lambda(h)
$$

 on the torus has uniform norm at most three, since $\int P_b d\lambda=1$ almost everywhere. Restricted to $|b|\le r<1$ it belongs to $A$ by the pole cancellation in [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2), with the same bound. Omission of the other centers costs at most $3\lambda\{|b|>r\}$ in first norm for either law by its first marginal. Let $r\to1$ for each test. Thus the difference of the integrals of this function is at most $3\Delta$. Apply this to the sign of the profile difference, using also the identical marginals for the terms without $Q_b$. This proves an $o(1)$ first mean bound uniform over stops. Use continuity, the common boundary value 1 and the first-discrepancy argument of [(25.1.44)](#equation-changing-the-law-of-the-label-at-comparing-the-profiles) to prove [(25.2.49)](#equation-analytic-moments-and-the-stopped-histories-profile-and-label-stability).

For each fixed rational level, use the **same** hit of $x^\mu$ in both laws. Then the indicator in [(25.1.43)](#equation-changing-the-law-of-the-label-at-reading-the-label-at-arbitrary-stopping) for $\nu$ can be taken at that constant level instead of $x^\nu(b)$, at an integrated cost $o(1)$ by [(25.2.49)](#equation-analytic-moments-and-the-stopped-histories-profile-and-label-stability) and conditional uniformity. It follows by [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2) and its proof that the $R_t$ built using the first profile and common filters approximates both respective prefixes in their own second norms. Slowly refining the same grid gives common algebra realizations $U^0,V^0$ such that

<a id="equation-analytic-moments-and-the-stopped-histories-profile-and-label-stability-2"></a>

$$
\sum_{\xi=\mu,\nu}
      \big(\|U^0-U^\xi\|_{L^2(\xi)}
                  +\|V^0-V^\xi\|_{L^2(\xi)}\big)=o(1),
\tag{25.2.50}
$$

 with the same uniform distance to the real interval as in [(25.1.25)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the). In fact any uniformly bounded analytic realizations for $\mu$ with small imaginary parts work for $\nu$ too. The difference $D$ from the common one has $\int |D|^2 d\mu=o(1)$, hence $\int D^2d\nu=o(1)$ by [(25.2.48)](#equation-analytic-moments-and-the-stopped-histories). Its imaginary part is uniformly small. Thus $\int |D|^2d\nu=o(1)$. Consequently the two joint label laws agree up to $o(1)$ on fixed continuous tests and fixed rectangles, using polynomial approximation and their continuous individual distributions.

<a id="part-analytic-moments-and-the-stopped-histories-the-law-up-to-both-earlier-times"></a>

#### (ii) The law up to both earlier times

Use the same two single-disk stopping rules for the two tests, possibly varying with the sequence. Use the same notation $h,k,b,c$ for histories and stopped points, and $\Lambda_\xi$ for [(25.2.30)](#equation-two-stopped-coordinates-the-probability-space-and-four-events) with physical law $\xi$. In each law put

$$
L_\xi=\{U^\xi>x^\xi(b),\ V^\xi>y^\xi(c)\}.
$$

 For any fixed bounded rectangle step function $f$ on the two labels or fixed continuous $f$, and **all** measurable choices of unit algebra functions $G_{h,k}$,

<a id="equation-analytic-moments-and-the-stopped-histories-the-law-up-to-both-earlier"></a>

$$
\begin{aligned}
       &\int \mathbf1_{L_\mu} f(U^\mu,V^\mu)
                         G_{h,k}(\zeta,\omega)d\Lambda_\mu\\
       &\hspace{8mm}-
        \int \mathbf1_{L_\nu} f(U^\nu,V^\nu)
                         G_{h,k}(\zeta,\omega)d\Lambda_\nu
                                                     =o(1).
 \end{aligned}
\tag{25.2.51}
$$

 Indeed for a polynomial in the labels use [(25.2.50)](#equation-analytic-moments-and-the-stopped-histories-profile-and-label-stability-2) and replace the indicators by the product $(1-Q_b)(1-R_c)$ of the two common residuals from [(25.2.31)](#equation-two-stopped-coordinates-the-probability-space-and-four-events-2), in joint first mean. The remaining expression is the integral of the same bounded analytic function against $\mu-\nu$. It is obtained by integrating in $d\lambda(h)d\kappa(k)$ the product of the analytic label polynomial, $G_{h,k}$, and the two factors $P_b(1-Q_b),P_c(1-R_c)$. The torus bound is independent of the rules by the separate Poisson identities. Truncate the stopped points to compact subdisks for the algebra membership, then remove the truncations by [(25.2.30)](#equation-two-stopped-coordinates-the-probability-space-and-four-events), with cost bounded by a constant times the sum of the two omitted probabilities. This proves the assertion for polynomials. Approximate the other allowed functions as after [(25.2.31)](#equation-two-stopped-coordinates-the-probability-space-and-four-events-2).

As a consequence take $f$ to be a fixed label rectangle indicator, and stop at its two lower levels using the first law's profiles. On that rectangle one may drop $\mathbf1_{L_\xi}$ up to $o(1)$ for each law, by [(25.2.49)](#equation-analytic-moments-and-the-stopped-histories-profile-and-label-stability), the first hit property and conditional uniformity. At level zero use the initial point. Taking $G_{h,k}$ constant in the physical pair with arbitrary measurable dependence on histories gives

<a id="equation-analytic-moments-and-the-stopped-histories-the-law-up-to-both-earlier-2"></a>

$$
\left\|\operatorname{law}_\mu(h,k;\text{box})
             -\operatorname{law}_\nu(h,k;\text{box})\right\|_{\rm TV}
                                                         =o(1).
\tag{25.2.52}
$$

 These are subprobability laws, restricted to the label box without division by its mass. The stopping rules must be identical in the two laws. Closeness of profiles does not imply total variation closeness of paths cut at two differently defined first hits.

Thus one may begin again the exits independently **after** the two labels, restore [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) at negligible variation cost and retain the earlier stopped history laws in the sense of [(25.2.52)](#equation-analytic-moments-and-the-stopped-histories-the-law-up-to-both-earlier-2). The assertions do not extend the comparison to general bounded functions of the two terminal points.

<a id="lemma-minimum-adjoint-error-on-label-subspaces"></a>

### Lemma 25.2.9. Minimum adjoint error on label subspaces (conditional)

The first construction needs only failure of the uniform inverse bound. The assertions involving the labels or slice filters also assume $S_z(m,\delta)\le1$. Use $\lambda(F)$ for the reciprocal of the infimum algebra inverse norm of the parent. This quantity is positive for each fixed algebra row with the stated gap. As usual norms in the fibers are Euclidean.

<a id="part-minimum-adjoint-error-on-label-subspaces-a-regular-relative-normalization"></a>

#### (i) A regular relative normalization

Under failure one can choose regular simultaneous tests [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) with the following additional properties. Put $\lambda=\lambda(F)\to0$. There are algebra columns $g$ and error rows $E$ with

<a id="equation-minimum-adjoint-error-on-label-subspaces-a-regular-relative-normalization"></a>

$$
\begin{gathered}
   Fg=\lambda,\quad\|g\|_\infty\le1+o(1),\quad
        \int (F-E)G\,d\mu=0\quad(G\in A^m),\\
   \operatorname*{ess\,sup}_\zeta
    \left\{ \|E^*/\lambda-g\|_{L^2(\mu_\zeta)}
      +\||g|^2-1\|_{L^1(\mu_\zeta)}\right\}=o(1),
 \end{gathered}
\tag{25.2.53}
$$

 and the same assertion on the other axis. In particular the errors in [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) are at most $(1+o(1))\lambda$.

Indeed in [Proposition 25.2.4(iv)](#part-fourier-mass-on-algebraic-curves-both-coordinates-in-the-dual-problem) take an old row $F_0$ with $\lambda_0\to0$, and any $g_0$ with $F_0 g_0=\lambda_0,\ \|g_0\|_\infty\le1+o(1)$. Choose smoothing and all subsequent errors arbitrarily small relative to $\lambda_0^2$ at each old input. Use exponent two and include the continuous complex function $(F_0-R/P)g_0 P$ along with the error square when choosing the finite list of approximations in that construction. Its integral is exactly $\lambda_0$ because $R$ annihilates all analytic columns. Thus the new $F=F_0\circ\Pi,\ g'=g_0\circ\Pi$ have, uniformly on each axis,

$$
\int |E|^2d\mu_\zeta\le(1+o(1))\lambda_0^2,\qquad
      \int Eg'\,d\mu_\zeta=\lambda_0+o(\lambda_0).
$$

 Also $\lambda_0\le\lambda(F)\le\|E\|_2$ by pullback of inverses and the dual test, respectively. Expanding the conditional squared distance between $E^*/\lambda_0$ and $g'$ gives $o(1)$. The conditional second norm of $g'$ tends to one uniformly and the pointwise upper bound gives the absolute first norm assertion. Replace $g'$ by $g=(\lambda/\lambda_0)g'$. This proves [(25.2.53)](#equation-minimum-adjoint-error-on-label-subspaces-a-regular-relative-normalization) while retaining the same fixed parent length and gap.

<a id="part-minimum-adjoint-error-on-label-subspaces-a-relative-estimate-for-any-multiplier"></a>

#### (ii) A relative estimate for any multiplier

Use the Hilbert space $\mathcal H=\overline A^{\,L^2(\mu)}$. Write $P$ for its orthogonal projection in $L^2(\mu)$, also entrywise on columns. From [(25.2.53)](#equation-minimum-adjoint-error-on-label-subspaces-a-regular-relative-normalization)

$$
M_F^*1=P E^*=\lambda (g+o_{L^2}(1)),\qquad
       \|M_F^*v\|\ge\lambda\|v\|\quad(v\in\mathcal H).
$$

 The second assertion uses inverses approaching the infimum. For any bounded algebra functions $a$ of norm at most one, put $v_a=M_a^*1=P\bar a$. Commutation of adjoints gives

<a id="equation-minimum-adjoint-error-on-label-subspaces-a-relative-estimate-for-any-multiplier"></a>

$$
\lambda^{-1}M_F^*v_a=P(\bar a g)+o_{L^2}(1),\qquad
    \|v_a\|^2\le\lambda^{-2}\|M_F^*v_a\|^2
                         \le\int |a|^2d\mu+o(1).
\tag{25.2.54}
$$

 Thus an analytic multiplier whose conjugate is within $o(1)$ in second norm of the analytic space saturates both inequalities additively. If $\|v_a\|$ stays bounded below this is relative saturation of the minimum singular value, with error $o(\lambda)$ in norm.

In particular use the analytic realizations of the joint labels from [(25.1.25)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the) and [(25.2.30)](#equation-two-stopped-coordinates-the-probability-space-and-four-events). For any fixed continuous function $f(U,V)$ or a bounded step function on a fixed finite rectangle grid, there exist $v_f\in\mathcal H$ with

<a id="equation-minimum-adjoint-error-on-label-subspaces-a-relative-estimate-for-any-multiplier-2"></a>

$$
\|v_f-f(U,V)\|_2+
          \|\lambda^{-1}M_F^*v_f-g f(U,V)\|_2=o(1).
\tag{25.2.55}
$$

 Take $a$ approximating $\bar f$ with bounded norm and use [(25.2.54)](#equation-minimum-adjoint-error-on-label-subspaces-a-relative-estimate-for-any-multiplier) after rescaling. Both $f$ and $\bar f$ can be approximated by bounded polynomials of the two real labels in second norm, uniformly over the joint laws by conditional uniformity for the individual labels. Substitute the analytic realizations on a sufficiently slow diagonal. The product $g f(U,V)$ is itself within $o(1)$ of the analytic column space since the $g$'s are uniformly bounded. This proves [(25.2.55)](#equation-minimum-adjoint-error-on-label-subspaces-a-relative-estimate-for-any-multiplier-2) including the second assertion there. Projecting an arbitrary second norm approximant to $f$ and dividing its adjoint error by $\lambda$ would not justify this relative conclusion.

For the $k$ equal intervals of $U$ alone, the $\sqrt k$-normalized indicators are orthonormal, for every test. For each fixed $k$, [(25.2.55)](#equation-minimum-adjoint-error-on-label-subspaces-a-relative-estimate-for-any-multiplier-2) gives a $k$-dimensional subspace $L\subset\mathcal H$ such that

<a id="equation-minimum-adjoint-error-on-label-subspaces-a-relative-estimate-for-any-multiplier-3"></a>

$$
\lambda\|v\|\le\|M_F^*v\|\le(1+o_k(1))\lambda\|v\|
                                         \qquad(v\in L).
\tag{25.2.56}
$$

 Indeed use the corresponding finite list and its Gram matrices, with $\int_{U\in I} |g|^2d\mu=|I|+o(1)$ by [(25.2.53)](#equation-minimum-adjoint-error-on-label-subspaces-a-regular-relative-normalization). The allowed dimension therefore tends to infinity on a slow diagonal. For a fixed box of positive liminf mass one can also use the probability $|v_f|^2\mu/\|v_f\|^2$, where $f$ is its indicator. This is within $o(1)$ in variation of the conditional law on the box, and the adjoint error at 1 for this new law lies between $\lambda$ and $(1+o(1))\lambda$. Multiplication by $v_f/\|v_f\|$ identifies its analytic closure isometrically with a subspace of $\mathcal H$, so compression gives the upper bound. Marginals of this new law need not be Haar.

<a id="section-marked-graphs-and-the-cost-of-additional-samples"></a>

## 25.3. Marked graphs and the cost of additional samples

Marking edges specifies which observations precede a given sample. Under failure alone, the comparison can persist with arbitrarily many earlier samples in one arrangement and disappear after adding one child per leaf in another. The stronger projection statements require additional assumptions on the tests.

<a id="proposition-division-on-losing-edges-and-the-exact-limiting-error"></a>

### Proposition 25.3.1. Division on losing edges and the exact limiting error (conditional)

Assume $s=S_z(m,\delta)\le1$ and hypothetical failure at those parameters. Use algebra parents on the **closed bidisk** with Euclidean bounds $\delta\le |F|\le1$, normalized measures and the test hypotheses specified in each case.

<a id="part-division-on-losing-edges-and-the-approximation-convention"></a>

#### (i) Approximation convention

At a fixed finite bipartite graph write $F_e$ for the row at edge $e$ and $F_S=\bigotimes_{e\in S}F_e$ for a fixed nonempty subset $S$, in a fixed order. Each endpoint orders its incident samples. A **winner** is strictly latest at both ends, with the comparison vacuous at degree one. A **loser** has a strictly later competitor at a common endpoint. Ties can leave a third possibility, of vanishing mass in the limiting statements. Write $W$ for the set of winners.

For scalar targets $T$ of modulus at most one write $T\in\mathscr R(S)$ if for each $\epsilon>0$ there is a finite $K$ and for all sufficiently late tests an admissible column $G$ satisfying

<a id="equation-division-on-losing-edges-and-the-exact-approximation-convention"></a>

$$
\|G\|_\infty\le K,\qquad
 \|\operatorname{dist}(F_S G,[0,1])\|_\infty\le\epsilon,\qquad
                 \|F_S G-T\|_{L^2}\le\epsilon .
\tag{25.3.1}
$$

 The uniform norms are over the full torus. For shared variables use algebra columns in the vertex variables. For independent samples with common rotations use the uniform closure of Laurent polynomials with nonnegative summed powers at each vertex, the constraints of [(24.4.40)](ordered-paths-and-singular-tests.md#equation-separated-fourier-rectangles-for-the-singular-tests-balanced-powers-on-independent-pairs) at each vertex separately. This is a unital algebra including ordinary analytic functions. Pairings are bilinear.

Finite unions of indicators in $\mathscr R(\{e\})$ are again there. For $B_i=F_e G_i$ use $1-\prod(1-B_i)$, lifting by the telescoping columns $G_i\prod_{j<i}(1-B_j)$. For intersections of one event from each $\mathscr R(\{e\})$, $e\in S$, take the tensor product of the columns to obtain membership in $\mathscr R(S)$. Take sufficiently small tolerances for the fixed finite products. The real cube maps into the segment and telescoping controls both the range and the second norm. One may then approximate an indicator by these indicators to arbitrarily small limiting symmetric difference, choosing the finite approximation first. There is no charge of the column budget on the missed part, since the row pairing itself is bounded there.

<a id="part-division-on-losing-edges-and-the-shared-physical-variables"></a>

#### (ii) Shared physical variables

At a vertex of type $z$ with variable $z$, let two incident edges $e,f$ have other variables $w_e,w_f$. Each edge marginal is assumed equal up to $o(1)$ in variation to the regular law $\mu$ of [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber) satisfying [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). Use its first physical labels $U_e,U_f$. For fixed rational $0<t<1$,

<a id="equation-division-on-losing-edges-and-the-exact-shared-physical-variables"></a>

$$
\mathbf1_{\{U_e\le t<U_f\}}\in\mathscr R(\{e\}).
\tag{25.3.2}
$$

 No conditional independence is needed for this comparison.

Indeed let $\beta_t$ be the first-hit distribution for level $t$ in [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber). For each accuracy $\alpha>0$ choose the filters $Q_b=FH_b$, $Q_b(b,w)=1$, with uniform distance to $[0,1]$ at most $\alpha$ and $\sup_b\|H_b\|_\infty\le C_\alpha$ depending only on $m,\delta,\alpha$, using [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) at $0,1$, a disk automorphism and the polynomial of [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) on the residual. Use Borel choices as in [Proposition 25.1.3(v)](#part-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-same-label). Put

<a id="equation-division-on-losing-edges-and-the-exact-shared-physical-variables-2"></a>

$$
G_{ef,t}=\int P_b(z) H_b(z,w_e)
                       (1-Q_b(z,w_f))\,d\beta_t(b).
\tag{25.3.3}
$$

The factor $P_b(z)=(1-|b|^2)z/((z-b)(1-\bar b z))$ has its pole canceled by the last factor. Thus the integral belongs to the graph algebra, using the compact hit set in the individual disk and Bochner integration as in [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2). By [(25.1.19)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-2) its norm is at most $(1+\alpha)C_\alpha$. The pairing has distance $O(\alpha)$ to the segment, for $\alpha<1$, since it is a probability average on the torus of $Q_b(z,w_e)(1-Q_b(z,w_f))$.

On a single edge, in the joint law $P_b(z)d\beta_t(b)d\mu(z,w)$,

<a id="equation-division-on-losing-edges-and-the-exact-shared-physical-variables-3"></a>

$$
\lim_{\alpha\downarrow0}\limsup_{\rm tests}
      \mathbb E|Q_b-\mathbf1_{\{U\le t\}}|^2=0.
\tag{25.3.4}
$$

 This order of limits follows from [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by), [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) and [Proposition 25.1.3(v)](#part-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-same-label). Indeed if it failed, take $\alpha_j\downarrow0$ with bad tests arbitrarily late, so late that the conditional error in [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) times $C_{\alpha_j}$ tends to zero. The projection comparison [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2) then applies to these filters, with the same physical wandering functions as [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label), contradicting the supposed errors. The factor $P_b(z)d\beta_t(b)$ is a probability kernel even for the perturbed marginal and [(25.3.4)](#equation-division-on-losing-edges-and-the-exact-shared-physical-variables-3) transfers by boundedness. Use Jensen in that kernel in [(25.3.3)](#equation-division-on-losing-edges-and-the-exact-shared-physical-variables-2), then telescope the two bounded factors using the two marginal estimates. This proves [(25.3.2)](#equation-division-on-losing-edges-and-the-exact-shared-physical-variables) at a fixed accuracy chosen before the sequence index.

Use the symmetric construction with $V$ at vertices of type $w$ under the symmetric hypotheses. Suppose that at each relevant vertex the probability of a pair of incident labels in the same bin of an equal rational grid tends to zero in the iterated limit, first the sequence and then mesh to zero. Then by taking finite unions of [(25.3.2)](#equation-division-on-losing-edges-and-the-exact-shared-physical-variables) on a fine grid, and intersecting over $S$, we obtain

<a id="equation-division-on-losing-edges-and-the-exact-shared-physical-variables-4"></a>

$$
\mathbf1_{\{S\cap W=\emptyset\}}\in\mathscr R(S).
\tag{25.3.5}
$$

 Indeed a strict loss is witnessed by a separating cut unless the pair belongs to the same bin, up to null endpoints in the limit. At degree one there is no comparison, and the empty union is lifted by zero. This applies on stars of [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber), on the actual two-axis tree laws of [Proposition 24.3.1](ordered-paths-and-singular-tests.md#proposition-ordered-conditional-samples-on-alternating-trees) by conditional uniformity and independence at a vertex, and on the special simple graph laws of [Proposition 24.5.2](ordered-paths-and-singular-tests.md#proposition-shared-circle-variables-on-simple-graphs) by their marginal and label limits.

<a id="part-division-on-losing-edges-and-the-independent-pairs-and-common-rotations"></a>

#### (iii) Independent pairs and common rotations

Use either the original law of [(24.4.31)](ordered-paths-and-singular-tests.md#equation-separated-fourier-rectangles-for-the-singular-tests-statement) or its positive replacements [(24.4.33)](ordered-paths-and-singular-tests.md#equation-separated-fourier-rectangles-for-the-singular-tests-statement-3), [(24.4.86)](ordered-paths-and-singular-tests.md#equation-preserving-the-degree-in-the-budget-measure-the-improved-cells), on independent pairs $x_e=(z_e,w_e)$. Use a slow grid in [Proposition 24.4.6](ordered-paths-and-singular-tests.md#proposition-separated-fourier-rectangles-for-the-singular-tests) with $k\to\infty$ through factorials, and the global frequency marks there, recovered or actual. In the original law use the physical marks $I_i,I'_j$. Ensure on the diagonal that all finitely many fixed-grid comparisons used in [(24.4.36)](ordered-paths-and-singular-tests.md#equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law-2)–[(24.4.39)](ordered-paths-and-singular-tests.md#equation-separated-fourier-rectangles-for-the-singular-tests-smoothing-without-losing-the-negative-shifts-2), summed over that grid, have error tending to zero. The marginal bin masses have total discrepancy from uniform tending to zero. Thus for each fixed rational $t\in(0,1)$, a first-coordinate cut after bin $kt$ is defined eventually. With $n=N_{kt}$ the high indicator for this cut agrees in second mean with the mask $q_n$ of [(24.4.35)](ordered-paths-and-singular-tests.md#equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law). On the original law use first entry and nesting. On the smoothed cells apply [(24.4.39)](ordered-paths-and-singular-tests.md#equation-separated-fourier-rectangles-for-the-singular-tests-smoothing-without-losing-the-negative-shifts-2) to the analytic test $(q_n-c)^2$ with the desired constant $c$ on each cell and use the uniformly small imaginary part. The correction [(24.4.86)](ordered-paths-and-singular-tests.md#equation-preserving-the-degree-in-the-budget-measure-the-improved-cells) preserves the result.

For a **fixed** tolerance $\alpha$ use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) at powers $n,2n$ to choose

$$
u_n\in z^n A,\quad z^n(1-u_n)=FJ_n,\quad
         \|J_n\|_\infty\le C_\alpha,\quad
         \|\operatorname{dist}(u_n,[0,1])\|_\infty\le\alpha .
$$

 These masks read the same high indicator in the sense of the iterated limit [(25.3.4)](#equation-division-on-losing-edges-and-the-exact-shared-physical-variables-3). Indeed on the original law both $q_n(1-u_n)$ and $u_n(1-q_n)$ have integral tending to zero for fixed $\alpha$ by [(24.4.31)](ordered-paths-and-singular-tests.md#equation-separated-fourier-rectangles-for-the-singular-tests-statement) and cancellation of the powers. Their distances to the nonnegative segment are $O(\alpha)+o(1)$. Subtract and use boundedness to obtain the second-mean claim. On the new laws apply [(24.4.39)](ordered-paths-and-singular-tests.md#equation-separated-fourier-rectangles-for-the-singular-tests-smoothing-without-losing-the-negative-shifts-2) to $(u_n-c)^2$ on each cell as above and take $\alpha\downarrow0$. For a second-coordinate cut use the primed array.

For a first-coordinate competitor $f$ the column

<a id="equation-division-on-losing-edges-and-the-exact-independent-pairs-and-common-rotations"></a>

$$
G_{ef,t}=z_e^{-n} J_n(x_e) u_n(x_f)
\tag{25.3.6}
$$

 is admissible because the factor on $f$ supplies all $n$ powers in the **sum** at the common vertex. The column has norm at most $(1+\alpha)C_\alpha$, and $F_e G_{ef,t}=(1-u_n(x_e))u_n(x_f)$ approximates the indicator that $e$ is early and $f$ late at the cut. Finite unions over both types of competitors give [(25.3.5)](#equation-division-on-losing-edges-and-the-exact-shared-physical-variables-4) for these laws, including parallel edges. Indeed any fixed coarse grid can be used before the limit, and the probability of two independent marks agreeing on it in one coordinate is the reciprocal of its size plus $o(1)$. The construction reads the phases through allowed Laurent powers and does not use a measurable choice of a column by the marks.

<a id="part-division-on-losing-edges-and-the-the-exact-limiting-squared-error"></a>

#### (iv) The exact limiting squared error

Write $p=\Pr(S\cap W\ne\emptyset)$, allowed to vary with the sequence. Put $d_K$ equal to the infimum of the integrated squared error $\mathbb E|1-F_S G|^2$ under either $\|G\|_\infty\le K$ or $\|G\|_2\le K$ on the full law. In the second case one may take the corresponding analytic closure. We claim

<a id="equation-division-on-losing-edges-and-the-exact-the-exact-limiting-squared-error"></a>

$$
\lim_{K\to\infty}\limsup_{\rm tests}|d_K-p|=0
\tag{25.3.7}
$$

 in these settings.

1. The star of [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber), with any $S$. Here $p=|S|/h$ exactly for $h$ edges.

2. The special physical simple graph laws of [Proposition 24.5.2](ordered-paths-and-singular-tests.md#proposition-shared-circle-variables-on-simple-graphs), with any $S$, using its diagonal and both physical orders.

3. The independent samples with common phase rotations of [Proposition 25.3.1(iii)](#part-division-on-losing-edges-and-the-independent-pairs-and-common-rotations) **after** the correction in [(24.4.86)](ordered-paths-and-singular-tests.md#equation-preserving-the-degree-in-the-budget-measure-the-improved-cells), with any $S$. For the earlier [(24.4.33)](ordered-paths-and-singular-tests.md#equation-separated-fourier-rectangles-for-the-singular-tests-statement-3) smoothing alone we claim [(25.3.7)](#equation-division-on-losing-edges-and-the-exact-the-exact-limiting-squared-error) for the uniform budget.

The upper direction follows from [(25.3.5)](#equation-division-on-losing-edges-and-the-exact-shared-physical-variables-4) by the triangle inequality against the complement. For the lower direction we prove at every fixed $K$

<a id="equation-division-on-losing-edges-and-the-exact-the-exact-limiting-squared-error-2"></a>

$$
\mathbb E\,\mathbf1_{\{S\cap W\ne\emptyset\}}F_S G
                            =o(1)
\tag{25.3.8}
$$

 uniformly on the indicated ball. Expanding the squared error on the event gives $d_K\ge p-o(1)$.

On a star the latest sample is unique almost surely. For each possible latest edge in $S$, contract the column with all other tested rows. This gives an analytic column with norm at most the original budget. Apply [(25.1.16)](#equation-ordering-independent-samples-from-one-fiber-statement) and sum. In case 2 work first on the marks and split according to the first winner in $S$ in a fixed enumeration, not the first in label order. Use [(24.5.15)](ordered-paths-and-singular-tests.md#equation-shared-circle-variables-on-simple-graphs-latest-edges-2) for that single edge with the other rows contracted as before, and average using Cauchy–Schwarz. Pass to the physical comparisons with $o(1)$ cost at fixed full budget by [Proposition 24.5.2(iii)](ordered-paths-and-singular-tests.md#part-shared-circle-variables-on-simple-graphs-arbitrary-joint-law-on-each-edge). In case 3 use the same disjoint splitting, now applying [(24.4.89)](ordered-paths-and-singular-tests.md#equation-preserving-the-degree-in-the-budget-measure-conditioning-on-relative-phases) on any marked subset of the winning event. With the outside variables and phase ratios fixed all the other row factors are analytic in the two common rotations. For [(24.4.33)](ordered-paths-and-singular-tests.md#equation-separated-fourier-rectangles-for-the-singular-tests-statement-3) alone one can instead use its shifted uniform pairing after integrating the other variables of a fixed mark assignment. The surviving negative powers in the root variables are allowed by [(24.4.32)](ordered-paths-and-singular-tests.md#equation-separated-fourier-rectangles-for-the-singular-tests-statement-2), exactly as in [(24.4.41)](ordered-paths-and-singular-tests.md#equation-separated-fourier-rectangles-for-the-singular-tests-balanced-powers-on-independent-pairs-2), and the uniform norm costs at most $K$ times the other masses. Sum over the assignments at a fixed grid, choosing the slow diagonal so this total error still tends to zero. This proves [(25.3.8)](#equation-division-on-losing-edges-and-the-exact-the-exact-limiting-squared-error-2) and [(25.3.7)](#equation-division-on-losing-edges-and-the-exact-the-exact-limiting-squared-error).

<a id="part-division-on-losing-edges-and-the-consequences-and-limits"></a>

#### (v) Consequences and limits

For two independent parallel edges with common phase rotations, both rows and their tensor product admit [(25.3.1)](#equation-division-on-losing-edges-and-the-exact-approximation-convention) on the crossed event in the following precise sense. Its indicator belongs to $\mathscr R(\{1,2\})$ by [(25.3.5)](#equation-division-on-losing-edges-and-the-exact-shared-physical-variables-4), since ties cost $o(1)$. For each individual edge one can also lift exactly that indicator to arbitrary accuracy. Intersect the loss in the first coordinate of one edge with the loss in the second of the other by multiplying the corresponding scalar approximations, retaining a column for the desired row, and take the union of the two orientations. This upper construction already works on the original law. On the corrected law the limiting optimal tensor squared error is the probability of concordance up to $o(1)$ in the sense of [(25.3.7)](#equation-division-on-losing-edges-and-the-exact-the-exact-limiting-squared-error). For opposite orders the error tends to zero, for identical orders to one. Such joint limits are available by [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders) and the comparison in [Proposition 24.4.6](ordered-paths-and-singular-tests.md#proposition-separated-fourier-rectangles-for-the-singular-tests). On the original law [(25.3.8)](#equation-division-on-losing-edges-and-the-exact-the-exact-limiting-squared-error-2) for one winning edge is not generally available, as illustrated by [Proposition 24.4.8](ordered-paths-and-singular-tests.md#proposition-mixed-frequencies-in-the-original-cycle-test).

On the actual trees of [Proposition 24.3.1](ordered-paths-and-singular-tests.md#proposition-ordered-conditional-samples-on-alternating-trees), [(25.3.5)](#equation-division-on-losing-edges-and-the-exact-shared-physical-variables-4) holds for every $S$. For a single edge with both endpoints incident to other vertices, the construction does not remove [Proposition 24.3.1](ordered-paths-and-singular-tests.md#proposition-ordered-conditional-samples-on-alternating-trees)'s further order hypotheses from its lower bound on a general tree. In particular we have not asserted [(25.3.7)](#equation-division-on-losing-edges-and-the-exact-the-exact-limiting-squared-error) there in the absence of the additional hypotheses.

For one edge of a star the error can be made arbitrarily small by first choosing enough samples. This does not yield an inverse on the original pair. The other variables are drawn from a conditional law whose analytic moments need not be analytic in the common vertex. For example integrating [(25.3.3)](#equation-division-on-losing-edges-and-the-exact-shared-physical-variables-2) in $w_f$ leaves a conditional factor multiplying a Poisson pole. Analyticity of the averaged result does not follow from the pointwise cancellation before taking that conditional expectation. One possibility is to quantify the loss under this averaging for the actual limiting order decomposition. The unrestricted approximation and strict endpoint remain open.

<a id="proposition-division-on-the-marked-graphs-without-the-endpoint-assumption"></a>

### Proposition 25.3.2. Division on the marked graphs without the endpoint assumption (conditional)

Assume **failure alone** at fixed $m,\delta$. We refine the choice of the composed parents of [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders). This permits one bounded analytic column for all assignments of the marks. It gives the exponent of the norm of the testing functional even for products with losing edges and directed cycles. We use two features of the construction before dispersion, concentration near prescribed points and the scale of variation on the corresponding arcs. The latter plays the role of the slow arc in [(24.5.32)](ordered-paths-and-singular-tests.md#equation-why-separated-laws-can-require-a-change-the-shifted-test).

<a id="part-division-on-the-marked-graphs-without-estimates-with-a-common-column"></a>

#### (i) Estimates with a common column

Use probability Haar measures and Euclidean norms. Start with any sequence of bidisk algebra rows $F_*$ satisfying $\delta\le |F_*|\le1$ on the **closed bidisk** and with inverse costs $1/\lambda\to\infty$. Fix $C=C(m,\delta)\ge1$ bounding the disk algebra inverse norms of all frozen slices (allow slack to obtain an actual inverse, as in [Proposition 24.5.4(iv)](ordered-paths-and-singular-tests.md#part-why-separated-laws-can-require-a-proof-of-the-lower-bounds)). For any fixed grid size $k$ choose the rows $F$, positive polynomial densities $\rho_{ij}$ with both marginals Haar and all the other data of [(24.4.42)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements)–[(24.4.44)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements-3). Additional choices will be made below.

Use a finite simple bipartite graph of $h$ edges, with the shared circle variables and laws of [(24.5.13)](ordered-paths-and-singular-tests.md#equation-shared-circle-variables-on-simple-graphs-marked-simple-graphs-2). For an assignment $b=((i_e,j_e))_e$ let $\mathbb E_b$ denote expectation under normalized product density $\prod_e \rho_{i_e j_e}$. A **loss** at an endpoint means some other incident mark on that axis is strictly larger. Let $A_b$ consist of all edges having **no loss**. If there is a unique highest mark at each vertex of positive degree then $A_b=W_b$, the set of strict winners as defined in [Proposition 24.5.2](ordered-paths-and-singular-tests.md#proposition-shared-circle-variables-on-simple-graphs). For arbitrary ties a strict winner is still in $A_b$.

Fix a nonempty edge subset $S$, $a=|S|$, and the row $F_S=\bigotimes_{e\in S}F_e$. Write $d_b=|S\cap A_b|$. There is a **single** algebra column $G$ in the vertex variables such that

<a id="equation-division-on-the-marked-graphs-without-the-estimates-with-a-common-column"></a>

$$
\|G\|_\infty\le C^a(1+o(1)),\qquad
 \max_b\|\lambda^{-d_b}F_S G-1\|_{L^p(\mathbb E_b)}=o(1)
                      \qquad (1\le p<\infty).
\tag{25.3.9}
$$

 One may prescribe an arbitrary scalar of modulus at most one on the right instead of 1, independently for each assignment, with the same bound and a single column for the table. The norm constant has no dependence on $k,h$. The starting index and the choices of rows and laws can depend on them. No physical order comparison is assumed here.

In particular, when each vertex has a unique maximum, for the norm $D_{b,q}$ of $G\mapsto\mathbb E_b F_S G$ on algebra columns with full $L^q(\mathbb E_b)$ norm at most one, $1<q<\infty$, or on the uniform unit ball, we get

<a id="equation-division-on-the-marked-graphs-without-the-estimates-with-a-common-column-2"></a>

$$
(1-o(1))C^{-a}\lambda^{d_b}\le D_{b,q}
                   \le (1+o(1))\lambda^{d_b}.
\tag{25.3.10}
$$

 For the upper bound contract the nonwinning tested rows into the column and apply [(24.5.15)](ordered-paths-and-singular-tests.md#equation-shared-circle-variables-on-simple-graphs-latest-edges-2) on the remaining matching. At exponent zero use Hölder alone. If $S$ contains only strict winners, the sharper constant in [(24.5.16)](ordered-paths-and-singular-tests.md#equation-shared-circle-variables-on-simple-graphs-latest-edges-3) applies. For a general assignment with ties the upper exponent here is only the number of **strict** winners in $S$.

<a id="part-division-on-the-marked-graphs-without-additional-choices-in"></a>

#### (ii) Additional choices in [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders)

For a fixed input, fixed grid and fixed finite accuracy requests, write

$$
F=F_1(X,Y),\quad F_1(u,v)=F_*(\phi(u),\psi(v)),\quad
 (X,Y)=\Pi\circ\pi_T
$$

 as in [(24.4.47)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-2) and [Proposition 24.4.7(iii)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-making-the-errors-conditional-and-the-wold-norms-radial). In particular, before the final shear $\pi_T=(z^T w,zw^T)$, $\Pi=(z^M w^J D,z^J w^M D^H)$ with $D$ a rational inner function holomorphic past the closed bidisk. In this section $Y$ denotes the second coordinate of this map. Set $L_i=TM l_i$, $L'_j=TM l'_j$ as in [(24.4.49)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-making-the-errors-conditional-and-the).

We may impose, for the single-edge law $\rho_{ij}dm_2$,

<a id="equation-division-on-the-marked-graphs-without-the-additional-choices-in"></a>

$$
\begin{aligned}
 &X\in z^{TM}A,\quad Y\in w^{TM}A,\qquad
 \|(\bar\xi_i X)^{l_i}-1\|_p+
             \|(\bar\xi'_j Y)^{l'_j}-1\|_p=o(1),\\
 &\big\|B_i(X) B'_j(Y)-1\big\|_p\le \varepsilon,\qquad
 \sum_{u,v}|B_u(X)B'_v(Y)|\le(1+\varepsilon)^2
                                      \quad\text{on the torus}.
 \end{aligned}
\tag{25.3.11}
$$

 Here the $\xi_i,\xi'_j$ are the arc centers in [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders), $B_i,B'_j$ are the disk peaks denoted there by $b_i,b'_j$, and $\varepsilon>0$ can be arbitrarily small for the given input. We can also demand that on cell $i,j$ the sum of the absolute values of all the other peak products has $p$-norm at most $4\varepsilon$, by the last two estimates for $\varepsilon<1$. All these finite accuracy choices can be made for one arbitrarily large finite $p$ at each input.

There are positive numbers $\kappa_i,\kappa'_j$ and arcs $I_i,I'_j$ about the corresponding centers such that, with probability $1-o(1)$ on that cell, $X\in I_i,\ Y\in I'_j$. On this event,

<a id="equation-division-on-the-marked-graphs-without-the-additional-choices-in-2"></a>

$$
\begin{aligned}
 &\sup_{|\theta|\le\kappa_i/(TM)}
         |F(e^{\mathrm i\theta}z,w)-F(z,w)|=o(1),\\
 &\sup_{|\theta|\le\kappa'_j/(TM)}
         |F(z,e^{\mathrm i\theta}w)-F(z,w)|=o(1),\\
 &\min_{i<k} l_{i+1}\kappa_i\to\infty,\qquad
                 \min_{j<k} l'_{j+1}\kappa'_j\to\infty .
 \end{aligned}
\tag{25.3.12}
$$

 The following details ensure the order of the choices.

1. Fix all the peaks before the automorphisms, making the off-arc bounds and the slack in [(24.4.47)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-2) as small as needed, also for the original tolerances of [(24.4.48)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-3). For a given $l_i$, choose a small fixed arc $I_i$ about $\xi_i$ with closure inside its peak arc. There $B_i$ and $(\bar\xi_i u)^{l_i}$ are as close to 1 as desired, by continuity. Take $\tau_i$ small and then $d_i$ large so that the rotated point $\theta Z$ of [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders) lies in a still smaller arc with arbitrarily high probability. Retain [(24.4.48)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-3). This uses concentration as $\tau_i\downarrow0$ and then Fejér convergence. Treat the primed list independently.

2. On the larger peak arc the sum of the terms other than $B_i\alpha_i^{-1}$ in the numerator of [(24.4.47)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-2) is uniformly small on the circle, independently of the later automorphisms. Thus we can choose $0<\kappa_i<1$ so that the oscillation of $\phi$ at angular distances at most $4\kappa_i$ starting in $I_i$ is sufficiently small for the uniform continuity of the fixed $F_*$. Use continuity of the single known term, the distance to the arc boundary and the small off-arc error chosen in step 1. The desired oscillation error tends to zero. Choose $l_{i+1}$ sufficiently large **after** this choice and $d_i$, imposing both the separation of [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders) and the last line of [(25.3.12)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in-2). The second axis is independent.

3. The positive admixture in [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders) can be arbitrarily small. To transfer concentration to $X,Y$ choose continuous cutoffs on the old torus equal to one on the smaller arcs and supported in $I_i,I'_j$. Include uniform trigonometric approximations to their products with the old probability densities $P_{ij}$ in the finite list used for dispersion. Indeed the integral of such a product at $\Pi$ differs arbitrarily little from the old integral. Its polynomial approximation after composition is uniformly close to its bracket polynomial, whose constant coefficient is exactly the old mean by the frequency choices in [Proposition 24.4.7(iii)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-making-the-errors-conditional-and-the-wold-norms-radial). Replacing $P_{ij}\circ\Pi$ by $[P_{ij}]$ also costs arbitrarily little. The final shear preserves Haar integrals. This proves the required concentration, at accuracy as small as needed even for the $p$-th powers in [(25.3.11)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in). The divisibilities in [(25.3.11)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in) follow from the monomials.

4. The angular Lipschitz constants of $X,Y$ in their own variables are at most $3TM$, and those in their opposite variables can be bounded by $\eta TM$ with $\eta>0$ arbitrarily small. Indeed before the shear the two diagonal derivative bounds are $M+O(1)$, and the off-diagonal bounds are $O(1)$, with the constants depending only on $J,D,H$ already chosen. Apply the chain rule, choosing $M$ and then $T$ large. These are circle-valued maps on the torus, so integration along an arc gives the angular bounds. Require $\eta$ smaller than every $\kappa_i,\kappa'_j$. The choices of step 2 now give [(25.3.12)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in-2), including the effect on the other axis.

These steps are compatible with [(24.4.42)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements)–[(24.4.44)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements-3), including any fixed initial list of exponents in [(24.4.44)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements-3). The size of an upper bound for the old densities is known before requiring any line dispersion.

<a id="part-division-on-the-marked-graphs-without-a-column-for-a-loss"></a>

#### (iii) A column for a loss

For $i<k$ take $n=L_{i+1}$. There exists $R_i\in z^{-n} A^m$ on the torus such that

<a id="equation-division-on-the-marked-graphs-without-the-a-column-for-a-loss"></a>

$$
\|R_i\|_\infty\le C,\qquad
           \|F R_i-1\|_{L^p(\rho_{ij})}=o(1)\quad(1\le j\le k).
\tag{25.3.13}
$$

 Indeed take a piecewise constant field in the angle $\zeta$ of disk algebra inverses in $w$, using a finite partition by sufficiently short arcs for the fixed final row $F$. At each $\zeta$ the chosen column $J_\zeta$ satisfies $\|J_\zeta\|\le C$, $\|F(\zeta,\cdot)J_\zeta-1\|_\infty=o(1)$ by uniform continuity. Let $R_i$ be its Fejér mean of degree $n$ in that angle. The kernel is positive and normalized. On the event of [(25.3.12)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in-2), compare $F(z,w)$ and $F(\zeta,w)$ inside the integral. The part at angular distance at most $\kappa_i/(TM)$ costs $o(1)$ and the remaining mass is $O(1/(l_{i+1}\kappa_i))=o(1)$ by the Fejér kernel bound. Use the constant bound $1+C$ for the error on the exceptional event. This proves [(25.3.13)](#equation-division-on-the-marked-graphs-without-the-a-column-for-a-loss) for every fixed $p$, with arbitrary finite accuracy possible for each prescribed $p$. The primed version interchanges variables.

For a prescribed assignment and a tested edge $e$ losing in the first coordinate to edge $f$, with $i=i_e<i_f$, take the column

<a id="equation-division-on-the-marked-graphs-without-the-a-column-for-a-loss-2"></a>

$$
R_i(z_e,w_e)\,(\bar\xi_{i_f}X(z_f,w_f))^{l_{i_f}} .
\tag{25.3.14}
$$

 The common variable $z_e=z_f$ has delay at least $L_{i_f}\ge n$ in the second factor. Thus [(25.3.14)](#equation-division-on-the-marked-graphs-without-the-a-column-for-a-loss-2) belongs to the graph algebra and has norm at most $C$. Its pairing with $F_e$ tends to one in every fixed $L^p(\mathbb E_b)$ by [(25.3.11)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in), [(25.3.13)](#equation-division-on-the-marked-graphs-without-the-a-column-for-a-loss) and the marginal comparison [(24.5.13)](ordered-paths-and-singular-tests.md#equation-shared-circle-variables-on-simple-graphs-marked-simple-graphs-2). At a loss in the second coordinate use the primed data. Each loss can be assigned independently to either available endpoint and any later competitor. Products remain analytic even if edges supply powers for one another.

For an edge with no loss, take $\lambda$ times the composition of an original algebra inverse within a factor $1+o(1)$ of the infimum. Its pairing is identically $\lambda$ and its norm at most $1+o(1)$. Tensor the columns over $S$ to get $G_b$. The pairing divided by $\lambda^{d_b}$ is exactly the product of the losing pairings, so it tends to 1 in $p$-th mean without a rate requirement on [(25.3.13)](#equation-division-on-the-marked-graphs-without-the-a-column-for-a-loss).

<a id="part-division-on-the-marked-graphs-without-getting-rid-of-dependence-on-the-assignment"></a>

#### (iv) Getting rid of dependence on the assignment

For scalars $|c_b|\le1$ put

<a id="equation-division-on-the-marked-graphs-without-the-getting-rid-of-dependence-on-the"></a>

$$
U_b=\prod_e B_{i_e}(X_e) B'_{j_e}(Y_e),\qquad
                        G=\sum_b c_b U_b G_b .
\tag{25.3.15}
$$

 On the full graph torus the sum of absolute weights is at most $(1+\varepsilon)^{2h}$. On assignment $b$, $\|U_b-1\|_p=O_h(\varepsilon)$ by [(25.3.11)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in) and [(24.5.13)](ordered-paths-and-singular-tests.md#equation-shared-circle-variables-on-simple-graphs-marked-simple-graphs-2), and the $p$-norm of the sum of the other absolute weights is $O_h(\varepsilon)$ by subtracting $|U_b|$ from the full bound. We may take $\varepsilon=o(\lambda^a)$, at an exponent tending to infinity. After division by $\lambda^{d_b}$ the unwanted terms are still $o(1)$ in each fixed $p$-th mean. This proves [(25.3.9)](#equation-division-on-the-marked-graphs-without-the-estimates-with-a-common-column) with the prescribed scalars and hence [(25.3.10)](#equation-division-on-the-marked-graphs-without-the-estimates-with-a-common-column-2). No unbounded sums of inverse norms occur.

<a id="part-division-on-the-marked-graphs-without-uniform-budgets-and-limitations"></a>

#### (v) Uniform budgets and limitations

For any fixed finite list of graphs and grids all required accuracies can be imposed at once for a given grid by taking the most stringent finitely many choices. For slowly increasing $h,k$ and fixed $a$ one can take a diagonal, with a common budget $2C^a$. Set $c_b=1$ when $S\cap A_b=\emptyset$ and zero otherwise. If the assignment law puts $o(1)$ mass on ties at the maximum, we get

<a id="equation-division-on-the-marked-graphs-without-the-uniform-budgets-and-limitations"></a>

$$
F_S G=\mathbf1_{\{S\cap W_b=\emptyset\}}
                              +o_{L^2}(1).
\tag{25.3.16}
$$

 Here one may mix the normalized laws arbitrarily. Also one may normalize a mixture of the unnormalized laws, by [(24.5.13)](ordered-paths-and-singular-tests.md#equation-shared-circle-variables-on-simple-graphs-marked-simple-graphs-2) and the diagonal. At any fixed budget the reverse lower bound for integrated squared error is the probability of a tested strict winner minus $o(1)$, by contracting into one specified winner at each such assignment, applying [(24.5.15)](ordered-paths-and-singular-tests.md#equation-shared-circle-variables-on-simple-graphs-latest-edges-2) with $q=2$, and using Cauchy–Schwarz on the mixture. Thus the budget $2C^a$ suffices to achieve that limiting error on these special marked laws. For instance on a star of $h$ edges with independent uniform first marks take $k\gg h^2$. A single tested edge has squared error $1/h+o(1)$ at budget $2C$. No assumption on $s$ was needed.

When $s\le1$ one can also impose [(24.4.51)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-identifying-the-physical-labels-2) and use the physical comparisons of [Proposition 25.3.1](#proposition-division-on-losing-edges-and-the-exact-limiting-error) at absolute accuracy by the usual diagonal. The present construction does not give its uniform distance to the real segment on the whole torus. The relative assertion [(25.3.9)](#equation-division-on-the-marked-graphs-without-the-estimates-with-a-common-column) is for the prescribed marks only.

A difficulty in using the star estimate on the old pair is visible already in [(25.3.14)](#equation-division-on-the-marked-graphs-without-the-a-column-for-a-loss-2). Integrating the competitor against its conditional law can supply a function close to one on the boundary in second mean, while the analytic power delay used to cancel $z^{-n}$ is lost. One possibility is to estimate conditioning of the columns on successive subalgebras of the sampled graph and the size of this loss in the Fourier gaps. Neither division on the original single pair nor strictness is proved.

<a id="proposition-arbitrarily-many-earlier-samples-at-a-winning-edge"></a>

### Proposition 25.3.3. Arbitrarily many earlier samples at a winning edge (conditional)

Conditional proof under **failure alone** at fixed $m,\delta$. The uniform estimate below uses specially composed parents. The reduction to polynomials in conditional moments and the annulus estimate are independent of failure.

We use [(24.4.42)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements)–[(24.4.44)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements-3), [(24.5.12)](ordered-paths-and-singular-tests.md#equation-shared-circle-variables-on-simple-graphs-marked-simple-graphs)–[(24.5.16)](ordered-paths-and-singular-tests.md#equation-shared-circle-variables-on-simple-graphs-latest-edges-3) and [(25.3.9)](#equation-division-on-the-marked-graphs-without-the-estimates-with-a-common-column)–[(25.3.14)](#equation-division-on-the-marked-graphs-without-the-a-column-for-a-loss-2). The issue in [Proposition 25.3.1(v)](#part-division-on-losing-edges-and-the-consequences-and-limits) is that removing auxiliary variables by conditional expectation can introduce negative frequencies at the shared vertex. The number of variables can make a degree count unusable.

<a id="part-arbitrarily-many-earlier-samples-at-a-statement-and-order-of-the-choices"></a>

#### (i) Statement and order of the choices

Use normalized Haar measures $dm,dm_2$, Euclidean norms and the bidisk algebra $A=A(\mathbb D^2)$. Start with a sequence of rows $F_*\in A^{1\times m}$ with $\delta\le |F_*|\le1$ on the **closed bidisk** and infimum inverse costs $1/\lambda\to\infty$. Fix an integer $k\ge2$. We can choose the data in [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders), retaining the conclusions of [Proposition 25.3.2](#proposition-division-on-the-marked-graphs-without-the-endpoint-assumption) for fixed finite graphs, so that the following assertions hold. In particular $F$ is a composition of $F_*$ with a self-map of the closed bidisk, holomorphic inside. The gap is unchanged in the sense of the same two bounds. Write $Y$ for $\lambda$ times a composed inverse as in [Proposition 24.5.2](ordered-paths-and-singular-tests.md#proposition-shared-circle-variables-on-simple-graphs), so that $FY=\lambda$ and $\|Y\|_\infty\le1+o(1)$.

For a central cell $i,j$, give $(z,w)$ the law $\rho_{ij}\,dm_2$. A leaf at $z$ has variable $v$ with conditional law $\rho_{uv'}(z,v)\,dm(v)$ for a mark $u<i,\ 1\le v'\le k$. A leaf at $w$ has variable $t$ with conditional law $\rho_{u'v''}(t,w)\,dm(t)$ for $v''<j,\ 1\le u'\le k$. We call these leaves earlier. Each may also use a convex mixture of the indicated cells with fixed weights. The leaves are conditionally independent given the central pair. Both marginals of each cell are Haar. These are probability laws without any graph normalization error.

The central edge is a strict winner. In **each input**, after the data are fixed, allow any finite number of earlier leaves at either endpoint, including zero. Let $G$ be a column in the polydisk algebra on all these variables, with uniform norm on the full torus. Then

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-statement-and-order-of-the-choices"></a>

$$
\boxed{\quad
 \mathbb E FG=\lambda\mathbb E Y^*G+o(\lambda)\|G\|_\infty,\qquad
 \sup_{\|G\|_\infty\le1}|\mathbb E FG|=(1+o(1))\lambda .
 \quad}
\tag{25.3.17}
$$

 The error is uniform in the counts, marks and columns. Thus at every fixed uniform budget the infimum of $\mathbb E|1-FG|^2$, even over **all counts**, tends to one. Indeed expand the square for the lower bound and take zero for the upper bound.

In contrast, if an earlier cell is available, repeat just that cell at one endpoint. Let $C=C(m,\delta)\ge1$ be a uniform bound for disk algebra inverses of frozen one-variable rows, allowing slack as in [Proposition 24.5.4(iv)](ordered-paths-and-singular-tests.md#part-why-separated-laws-can-require-a-proof-of-the-lower-bounds). For every sufficiently late **individual** input and $1\le p<\infty$,

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-statement-and-order-of-the-choices-2"></a>

$$
\inf_{h\ge1}\ \inf_{\|G\|_{L^p}\le2C}
              \mathbb E|1-FG|^2=0 ,
\tag{25.3.18}
$$

 where the $h$ auxiliary leaves repeat the chosen cell. The columns are still in the full algebra. The count can depend on the individual data, $p$ and accuracy. This differs from the fixed-count $L^p$ conclusion of [Proposition 24.5.2](ordered-paths-and-singular-tests.md#proposition-shared-circle-variables-on-simple-graphs). A slow diagonal for any finite list of fixed graphs is consistent with [(25.3.18)](#equation-arbitrarily-many-earlier-samples-at-a-winning-statement-and-order-of-the-choices-2).

<a id="part-arbitrarily-many-earlier-samples-at-a-eliminating-sampling-for-a-uniform-budget"></a>

#### (ii) Eliminating sampling for a uniform budget

The following identity is general. Give the central variables any probability law. For each of finitely many types $a$, let $\sigma_a$ be a measurable probability kernel on the circle given these variables. Sample any finite number of independent leaves of each type conditionally on the central point. Set

$$
m_{a,l}=\int v^l\,d\sigma_a(v),\qquad l\ge1.
$$

 For a fixed nonnegative budget $K$, let $\mathcal D_K$ consist of column polynomials $P(z,w,(M_{a,l}))$ in nonnegative powers of the central variables and finitely many moment variables, with

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-eliminating-sampling-for-a-uniform-budget"></a>

$$
\sup_{z,w\in\mathbb T,\ \sigma'_a\in\mathcal P(\mathbb T)}
        \left|P\left(z,w,\left(\int v^l\,d\sigma'_a(v)\right)\right)\right|
                 \le K .
\tag{25.3.19}
$$

 Here each type has its own freely varying probability, the same for all its moment indices. The supremum includes probabilities unrelated to the actual kernels. For any bounded row $F$ on the central variables,

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-eliminating-sampling-for-a-uniform-budget-2"></a>

$$
\inf_{\text{finite counts}}\ \inf_{\|G\|_\infty\le K}
                       \mathbb E |1-FG|^2
    =\inf_{P\in\mathcal D_K}\mathbb E
                  |1-FP(z,w,(m_{a,l}))|^2 .
\tag{25.3.20}
$$

 On the left $G$ is in the polydisk algebra.

Indeed first use a polynomial column on the left. Integrating the leaves gives a polynomial in their moments by conditional independence. The uniform budget gives [(25.3.19)](#equation-arbitrarily-many-earlier-samples-at-a-winning-eliminating-sampling-for-a-uniform-budget) by integrating against any product probabilities, and conditional Jensen decreases the error. Polynomial approximation of algebra columns, rescaling to restore $K>0$, proves one inequality. For $K=0$ the assertion is immediate.

Conversely replace every moment of a given type by the corresponding empirical moment of the **same** list of $h$ leaves of that type. The result is an analytic polynomial, and [(25.3.19)](#equation-arbitrarily-many-earlier-samples-at-a-winning-eliminating-sampling-for-a-uniform-budget) bounds its norm at every tuple of boundary values. The conditional squared error of any empirical moment from its true moment is at most $1/h$. Since the fixed polynomial is Lipschitz on the finite unit polydisk in its arguments, its realized column converges in second mean to the right side's column. This proves [(25.3.20)](#equation-arbitrarily-many-earlier-samples-at-a-winning-eliminating-sampling-for-a-uniform-budget-2). The same argument applies to a fixed bounded central target in place of 1. The equality uses the infimum over all counts for the individual data. It gives no count uniform in a changing polynomial.

<a id="part-arbitrarily-many-earlier-samples-at-a-recovering-the-conjugate-of-a-vertex-with-a-finite-mean"></a>

#### (iii) Recovering the conjugate of a vertex with a finite-mean budget

Suppose an earlier leaf is attached at $z$, with density $\rho(z,v)$ from the specified cell. For all late inputs some moment

$$
m_l(z)=\int v^l\rho(z,v)\,dm(v)
$$

 has a strictly negative Fourier frequency in $z$. Otherwise, by the two Haar marginals, $\int z^a v^l\rho\,dm_2=0$ for every nonconstant analytic monomial. The integral of $F(z,v)$ would be $F(0,0)$ of norm at least $\delta$. But [(24.4.42)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements) annihilates constant columns and [(24.4.43)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2) gives $|\int F\rho\,dm_2|\le\lambda+o(\lambda)$. The contradiction also works on fixed convex mixtures.

Write $m_l(z)=\sum_{a\ge-d}c_a z^a$, a finite sum with $d>0,\ c_{-d}\ne0$. Then

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-recovering-the-conjugate-of-a-vertex"></a>

$$
\bar z=c_{-d}^{-1}
          \left(z^{d-1}m_l(z)-\sum_{a>-d}c_a z^{a+d-1}\right).
\tag{25.3.21}
$$

 Replacing $m_l$ by the empirical moment realizes $\bar z$ in the limit in every fixed finite mean. Indeed for the individual input all coefficients are fixed, the empirical moments have modulus at most one and converge in second mean, and boundedness gives all finite means. This also works for any finite Laurent polynomial in $z$ with disk algebra coefficients in $w$, by replacing each negative power by a power of [(25.3.21)](#equation-arbitrarily-many-earlier-samples-at-a-winning-recovering-the-conjugate-of-a-vertex). The resulting columns need not have a uniform bound as the input changes.

For any given input and tolerance take at each point of a sufficiently fine finite partition of the first circle the disk algebra inverse in $w$ for a representative point of the part. This gives a piecewise constant field of columns of norm at most $C$ whose pairing differs uniformly from one by arbitrarily little, by continuity of $F$. Convolve the field in the first variable with a Fejér kernel of sufficiently large degree for that input. The resulting Laurent column $R$ still has norm at most $C$, and $\|1-FR\|_\infty$ is arbitrarily small. To check the latter, compare the pairing inside the convolution with the pairing at the integration point, using uniform continuity on a short arc and small Fejér mass off it. Use [(25.3.21)](#equation-arbitrarily-many-earlier-samples-at-a-winning-recovering-the-conjugate-of-a-vertex) to realize $R$ in mean of order $\max(2,p)$ to arbitrary accuracy. This proves [(25.3.18)](#equation-arbitrarily-many-earlier-samples-at-a-winning-statement-and-order-of-the-choices-2). If only a leaf at $w$ is available, interchange the coordinates.

The issue in going from [(25.3.21)](#equation-arbitrarily-many-earlier-samples-at-a-winning-recovering-the-conjugate-of-a-vertex) to [(25.3.19)](#equation-arbitrarily-many-earlier-samples-at-a-winning-eliminating-sampling-for-a-uniform-budget) is the size on all probability moment sequences, including ones very different from the conditional law. The next estimate quantifies this loss.

<a id="part-arbitrarily-many-earlier-samples-at-a-a-bound-independent-of-the-number-of-leaves"></a>

#### (iv) A bound independent of the number of leaves

For a leaf at $z$ let $m_l(z)$ be the moment Laurent polynomials of its density. Call a closed annulus $r\le |z|\le1$, $0<r<1$, admissible for this leaf if at every point of the annulus the extended sequence $(m_l(z))_{l\ge1}$ consists of the positive moments of a probability on the circle. The same definition applies to leaves at $w$. If the density has Haar first marginal and finite second degree, a sufficient condition is

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-a-bound-independent-of-the-number"></a>

$$
1+2\Re\sum_{l\ge1}m_l(z)v^{-l}\ge0
                            \quad(|v|=1,\ r\le |z|\le1).
\tag{25.3.22}
$$

 This real density integrates to one and has the required moments. Only the moments have to be holomorphic in the interior of the annulus.

Suppose $r_z,r_w$ are common admissible inner radii on their respective sides. For a column $G$ of uniform norm one or less let $T(z,w)$ be its expectation over the leaves. It extends continuously to the product of the annuli, holomorphically inside, with norm at most one. For a polynomial this follows by substituting the Laurent moments. At each point the extended value is the average of the polynomial at the central arguments there against the product of the representing probabilities. Its bound follows by the maximum principle for the original polynomial. Uniform approximation gives the general assertion with the same bound, independently of the counts. On a side with no leaves $T$ extends to the full disk in that variable.

For $L\ge1$ the Laurent expression

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-a-bound-independent-of-the-number-2"></a>

$$
(\mathcal R_{r,L}T)(z)=r^L z^{-L}
             \int P_r(z\bar\zeta)\,\zeta^L T(r\zeta)\,dm(\zeta),
                         \qquad |z|=1,
\tag{25.3.23}
$$

 uses the normalized circle Poisson kernel $P_r$. It has norm at most $r^L$ when $T$ has norm at most one on the annulus. Its Fourier coefficient of index $a$ is $r^{L+|a+L|+a}\widehat T(a)$, by the Laurent expansion or uniform approximation from the polynomial case. Thus $I-\mathcal R_{r,L}$ removes all frequencies $a\le-L$. In either variable the same estimate holds with the other variable anywhere on its annulus. Apply the two differences successively to $T$ with indices $L,L'$, omitting the operation on an empty side. This gives a column $T_0$ with

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-a-bound-independent-of-the-number-3"></a>

$$
z^L w^{L'}T_0\in A^m,\qquad
           \|T-T_0\|_\infty\le2(r_z^L+r_w^{L'}).
\tag{25.3.24}
$$

 Use zero in place of the corresponding power on an empty side. Membership follows first for the Laurent polynomials and then by uniform limits. In particular there is no reciprocal annulus-width factor in [(25.3.24)](#equation-arbitrarily-many-earlier-samples-at-a-winning-a-bound-independent-of-the-number-3).

There is a direct character bound on a star with Haar center $z$ and earlier leaves there. For any analytic scalar $G$ of ambient norm at most $K$,

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-a-bound-independent-of-the-number-4"></a>

$$
\left|\mathbb E z^L G\right|\le K r_z^L,\qquad
                \|\bar z^L-G\|_2\ge(1-Kr_z^L)_+.
\tag{25.3.25}
$$

 Indeed the first expression reads the coefficient of index $-L$ of the conditional average, controlled on the inner circle. The second follows by testing with $z^L$. This argument also applies to $P$ under [(25.3.19)](#equation-arbitrarily-many-earlier-samples-at-a-winning-eliminating-sampling-for-a-uniform-budget) directly.

<a id="part-arbitrarily-many-earlier-samples-at-a-simultaneous-choices-before-dispersion"></a>

#### (v) Simultaneous choices before dispersion

We now construct admissible annuli with $r_z^{L_i},r_w^{L'_j}=o(\lambda)$ for **all** earlier marks. The second mark of an earlier first-coordinate leaf can be as large as $k$, even if $i=2$. The following modification of the smoothing in [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders) is useful for that reason.

Fix an individual input, $k$, a finite exponent $p\ge2$ and all finite tolerance requests in [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders) and [Proposition 25.3.2](#proposition-division-on-the-marked-graphs-without-the-endpoint-assumption). In particular fix the positive additive slack $\gamma$ in [(24.4.43)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2), the separation ratio bound, the peak and variation tolerances and the needed exceptional probabilities. Ultimately use $\gamma=o(\lambda)$, exponents tending to infinity and the choices of [Proposition 25.3.2(v)](#part-division-on-the-marked-graphs-without-uniform-budgets-and-limitations). The constants in this section may depend on all those fixed requests and the original input. They will be independent of the large base integer $l_1$ chosen below.

Recall the norming pair $\sigma,v_*$ of [(24.4.46)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators),

$$
(F_*-\lambda v_*)\,d\sigma\perp A^m,
                       \qquad |v_*|=1\quad\sigma\text{-a.e.}
$$

 Here $\sigma$ is a probability and the annihilation uses bilinear integration. Use distinct first centers $\xi_i$, second centers $\xi'_j$, disjoint fixed arcs on each axis and peaks $B_i,B'_j$ as in [(24.4.47)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-2), [(25.3.11)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in). Choose their off-arc bounds and scaling slack small for all the fixed tolerances, before choosing the automorphisms. Write $U,V$ for the input pair of law $\sigma$. As in [(24.4.47)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-2), put $Z_i=\alpha_i(U),\ W_j=\beta_j(V)$ for the concentrating disk automorphisms, and $F_1=F_*(\phi,\psi)$ for the row using the peak sums of their inverses.

<a id="part-arbitrarily-many-earlier-samples-at-a-degrees-and-concentration"></a>

#### (vi) Degrees and concentration

We may use identical index lists on both axes,

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-degrees-and-concentration"></a>

$$
l'_i=l_i,\qquad l_{i+1}=l_i^4,\qquad
           d'_i=d_i=2^{H_i}-1,\qquad
                   C_1 l_i\le 2^{H_i}<2 C_1 l_i,
\tag{25.3.26}
$$

 where $C_1\ge4$ is a sufficiently large fixed-input constant. Use the Fejér kernel $\mathcal F_N=N^{-1}|\sum_{q=0}^{N-1}\zeta^q|^2$ of degree $N-1$. For the random rotations of $Z_i,W_i$ use independent laws with common density

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-degrees-and-concentration-2"></a>

$$
f_i=(1-\alpha)\mathcal F_{2^{H_i}}+
               \frac{\alpha}{H_i+1}\sum_{a=0}^{H_i}\mathcal F_{2^a},
                     \qquad 0<\alpha<1/2.
\tag{25.3.27}
$$

 The small constant $\alpha$, also independent of $l_1$, is fixed so that the whole second part can be discarded within the required exceptional probabilities.

Here are details of the choices ensuring that [(25.3.26)](#equation-arbitrarily-many-earlier-samples-at-a-winning-degrees-and-concentration) is sufficient.

- For the automorphism $\alpha_i(u)=\xi_i(1-\tau_i+\omega u)/(1+(1-\tau_i)\omega u)$, choose the rotation $\omega$ so that $\Pr(|1+\omega U|<a_0)$ is as small as needed for some $a_0>0$. One can first choose $a_0$ small and average over rotations. Use an independent choice in the primed variable. For $\tau_i\le a_0/2$, off this exceptional set $|Z_i-\xi_i|\le4\tau_i/a_0$. Moreover the angular Lipschitz constant of $\alpha_i^{-1}$ on the circle is at most $2/\tau_i$, by its Poisson derivative.

- Take a small constant $a_1>0$ so that the arcs $I_i$ of angular radius $a_1/l_i$ about $\xi_i$ are well inside the fixed peak arcs. On $I_i$ the peak and the monomial $(\bar\xi_i u)^{l_i}$ differ from one by as little as required, using the fixed peak derivative and the bound $a_1$ on the multiplied angle. Put $\tau_i=a_2/l_i$, with $a_2>0$ so small that $Z_i$ lies within the inner quarter of $I_i$ off the exceptional set. Use common constants satisfying the primed requests as well.

- Take a rotation angle cutoff $a_3/l_i$, with $a_3>0$ small enough that the rotated point is in the inner half of $I_i$ and the inverse automorphism changes by as little as needed for [(24.4.48)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-3). For the main kernel the probability of exceeding this cutoff is at most $C l_i/(2^{H_i}a_3)$ by the usual Fejér tail bound from $\mathcal F_N(e^{it})\le C/(Nt^2)$ for $0<|t|\le\pi$. Choose $C_1$ accordingly. The extra probability is at most $\alpha$. The union bound in both coordinates and the pointwise bound 2 for the differences in [(24.4.48)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-3) give the two $p$-norm requests there. In the comparison with $F_1$ we used [(24.4.47)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-2) on each peak arc, where the other peaks have arbitrarily small total contribution independently of later automorphisms. The exceptional probabilities can be taken arbitrarily small for all the given finite powers.

- The angular variation request [(25.3.12)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in-2) may use $\kappa_i=a_4/l_i,\ \kappa'_i=a_4/l_i$ for a small $a_4>0$. On the larger fixed peak arc the main term in $\phi$ has angular derivative bounded by $C_2 l_i$, by the fixed peak and inverse derivative bounds. The other terms are uniformly small there. Choose $a_4$ using uniform continuity of the given $F_*$, simultaneously for the two variables. This gives the required old-coordinate oscillation over distances $4\kappa_i$ from $I_i$ and the primed counterpart. Now $l_{i+1}\kappa_i=a_4 l_i^3$ can be as large as required. Also $d_i/l_{i+1}=O(C_1/l_i^3)$. The small opposite-coordinate Lipschitz constants and the transfer of the concentration events are imposed later, as in [Proposition 25.3.2(ii)](#part-division-on-the-marked-graphs-without-additional-choices-in).

Thus all constants precede the final increase of $l_1$. The first $l_1$ in [(24.4.48)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-3) is free to be large. No new compactness assertion about the original failing sequence is needed.

<a id="part-arbitrarily-many-earlier-samples-at-a-an-estimate-for-one-side-of-the-spectrum"></a>

#### (vii) An estimate for one side of the spectrum

Let $P_{ij}$ be the density of the rotated pair. With $u,v$ boundary variables it is

$$
P_{ij}(u,v)=
       \int f_i(u\bar Z_i) f_j(v\bar W_j)\,d\sigma .
$$

 For the old row $R_{ij}$ use the same integrand with input weight

$$
(\bar\xi_i Z_i)^{l_i}(\bar\xi'_j W_j)^{l_j}
                          (F_*-\lambda v_*).
$$

 All degrees are as in [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders), since smoothing only multiplies Fourier coefficients. Composition in the norming identity, modulation and [(24.4.48)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-3) therefore give the same support for $R_{ij}$ and $L^p(P_{ij})$ error at most $\lambda+\gamma/2$ by conditional Jensen. No further positive admixture is necessary.

Write $H_{\max}=\max_i H_i,\ A_0=(H_{\max}+1)/\alpha$. For a trigonometric polynomial $f$, $f_-$ denotes its strictly negative Fourier part. The kernels have the estimates with absolute constants

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-an-estimate-for-one-side-of"></a>

$$
f_i\ge 1/A_0,\qquad |(f_i)_-|\le C A_0 f_i .
\tag{25.3.28}
$$

 The constant term of the admixture from $\mathcal F_1$ gives the first lower bound. At angle $|t|\le\pi$ the negative part of $\mathcal F_N$ is bounded by $C\min(N,1/|t|)$, by summing coefficients or using summation by parts on the decreasing coefficients $1-l/N$. At zero interpret the minimum as $N$. For $N=2^{H_i}$, the largest dyadic $M\le N$ with $M|t|\le\pi$ is comparable to $\min(N,1/|t|)$, and $\mathcal F_M(e^{it})\ge c M$ by the sine formula. Its term in the admixture proves the other assertion.

Define $P^\flat_{ij}$ by keeping exactly the old frequencies $(a,b)$ with $b<0$ or $b=0,\ a<0$. This tie rule is important after dispersion. Then

$$
P^\flat_{ij}(u,v)=\int\big[
           f_i(u\bar Z_i)(f_j)_-(v\bar W_j)
                           +(f_i)_-(u\bar Z_i)\big]\,d\sigma .
$$

 For $0\le s\le 1/d_i$ the change in either $f_i$ or $(f_i)_-$ on replacing the circle argument by $e^{-s}$ times it is at most $C s d_i^2$. Indeed each coefficient has modulus at most one and $|e^{-as}-1|\le e |a|s$ in the indicated range. Consequently

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-an-estimate-for-one-side-of-2"></a>

$$
\begin{aligned}
 |P^\flat_{ij}(e^{-s}u,v)-P^\flat_{ij}(u,v)|
   &\le C s d_i^2\left(A_0\int f_j(v\bar W_j)\,d\sigma+1\right)\\
   &\le C_3 s d_i^2 A_0^2 P_{ij}(u,v).
 \end{aligned}
\tag{25.3.29}
$$

 For the second inequality use $P_{ij}\ge A_0^{-2}$ and the first bound of [(25.3.28)](#equation-arbitrarily-many-earlier-samples-at-a-winning-an-estimate-for-one-side-of) on the first factor. Thus for

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-an-estimate-for-one-side-of-3"></a>

$$
s_i=c/(A_0^2 d_i^2)
\tag{25.3.30}
$$

 with a sufficiently small absolute $c>0$, the left side of [(25.3.29)](#equation-arbitrarily-many-earlier-samples-at-a-winning-an-estimate-for-one-side-of-2) is at most $P_{ij}(u,v)/16$ for $0\le s\le s_i$. With the other tie rule $a<0$ or $a=0,\ b<0$, the same estimate holds on moving $v$ inward by $s\le s_j$.

The dependence on the later, possibly very large $d_j$ in the first estimate is only through $H_{\max}$. For fixed $k$ and all preceding constants, $H_{\max}=O_k(\log(2C_1 l_1))$ as $l_1$ increases. In particular

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-an-estimate-for-one-side-of-4"></a>

$$
\min_{i<k} s_i l_{i+1}
       \ \ge\ \frac{c\alpha^2 l_1^2}{4C_1^2 (H_{\max}+1)^2}
                      \ \longrightarrow\ \infty
\tag{25.3.31}
$$

 at this fixed input. Take $l_1$ large enough for all preceding requirements and for $\exp(-s_i l_{i+1})$ to be below any specified positive tolerance, for instance $\lambda^2$ at late inputs. The same choice works in both directions simultaneously.

<a id="part-arbitrarily-many-earlier-samples-at-a-the-annuli-after-the-two-substitutions"></a>

#### (viii) The annuli after the two substitutions

Follow [Proposition 24.4.7(iii)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-making-the-errors-conditional-and-the-wold-norms-radial) with the preceding old data. The extra finite approximations below do not require line estimates on a different class of curves. Here are the details. To avoid confusing the integer used for the slope in [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders) with the smoothing indices $H_i$, write it as $h_0$. For

$$
(x,y)=(z^T w,zw^T),\qquad
       (U_0,V_0)=(x^M y^J D(x,y),\ x^J y^M D(x,y)^{h_0})
$$

 the actual row is $F=F_1(U_0,V_0)$. The final probability density is the sum of

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-the-annuli-after-the-two-substitutions"></a>

$$
\widehat P_{ij}(a,b)\,
                 x^{Ma+Jb} y^{Ja+Mb} W_{a+h_0 b}(x,y)
\tag{25.3.32}
$$

 over the old frequencies. As in [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders) choose $h_0$ so all nonconstant old frequencies in the finite list avoid $a+h_0 b=0$. The function $D$ is inner with unimodular boundary values, $W_0=1$ and $W_l$ are finite Laurent polynomial approximations to $D^l$ on the torus, using conjugates for negative $l$. Use the corresponding formula with $\widehat R_{ij}$ for the row density $V_{ij}$. Include the old error polynomials of [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders), and the cutoff approximations for [(25.3.11)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in)–[(25.3.12)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in-2).

The old probability minimum is at least $A_0^{-2}$, and its maximum and every old coefficient sum are now fixed. Choose the accuracy of the $W_l$ and their affine-line coefficient bounds as small as needed in [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders) and [Proposition 25.3.2](#proposition-division-on-the-marked-graphs-without-the-endpoint-assumption). In particular the new probability densities $\rho_{ij}$ on the torus can be required to differ from $P_{ij}(U_0,V_0)$ by less than $A_0^{-2}/100$. We will impose the same absolute comparison on the sublists in [(25.3.29)](#equation-arbitrarily-many-earlier-samples-at-a-winning-an-estimate-for-one-side-of-2) also at the moved arguments below. The composition variables $U_0,V_0$ have modulus one on the torus.

Choose $J$ larger than both degrees of every $W_l$. For sufficiently large $M$ the sign of the second frequency in the $x,y$ variables of every nonconstant term in [(25.3.32)](#equation-arbitrarily-many-earlier-samples-at-a-winning-the-annuli-after-the-two-substitutions) is the sign of $b$ if $b\ne0$, and of $a$ if $b=0$, including all auxiliary frequencies. In fact that frequency is $Ja+Mb$ plus an index of $W_l$. The first sign is given by the opposite rule. Both indices are nonzero, and after enlarging $T$ these signs persist in $z,w$, since the substitution maps $(f,g)$ to $(Tf+g,f+Tg)$. In particular the strictly negative part in $w$ of $\rho_{ij}$, denoted by $N_{ij}(z,w)$, is exactly [(25.3.32)](#equation-arbitrarily-many-earlier-samples-at-a-winning-the-annuli-after-the-two-substitutions) summed over the frequencies of $P^\flat_{ij}$. All nonconstant terms are absent from either marginal and the constant is one.

For boundary $z,w$, evaluate $N_{ij}$ at $(e^{-s/(TM)}z,w)$ for $0\le s\le s_i$. We claim that uniformly in these arguments

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-the-annuli-after-the-two-substitutions-2"></a>

$$
\left|N_{ij}(e^{-s/(TM)}z,w)-
                     P^\flat_{ij}(e^{-s}U_0,V_0)\right|
                            \le A_0^{-2}/100.
\tag{25.3.33}
$$

 On the right $U_0,V_0$ are always evaluated at the **boundary** pair. Indeed the scaled arguments of $W_l$ on the left are $e^{-s/M}x,e^{-s/(TM)}y$. Its change from boundary values tends uniformly to zero for these fixed Laurent polynomials as $M$ increases. The explicit monomial in [(25.3.32)](#equation-arbitrarily-many-earlier-samples-at-a-winning-the-annuli-after-the-two-substitutions) acquires the multiplier

$$
e^{-sa}\exp\{-s(Jb/M+Ja/(TM)+b/T)\}.
$$

 The second factor tends uniformly to one by taking $M$ and then $T$ large. Since the old list is finite and $s_i d_i\le1$, the first factor has modulus at most $e$. At the boundary, $W_l$ approximates $D^l$. Thus we obtain [(25.3.33)](#equation-arbitrarily-many-earlier-samples-at-a-winning-the-annuli-after-the-two-substitutions-2) by first imposing a sufficiently small uniform error for these approximations using the old absolute coefficient sums, then making the other two errors small. The same argument works in the other direction, with all choices made for both lists. This proof never evaluates a negative power of $D$ inside the bidisk.

Combining [(25.3.29)](#equation-arbitrarily-many-earlier-samples-at-a-winning-an-estimate-for-one-side-of-2) and [(25.3.33)](#equation-arbitrarily-many-earlier-samples-at-a-winning-the-annuli-after-the-two-substitutions-2), the real density

$$
1+2\Re N_{ij}(e^{-s/(TM)}z,w)
$$

 is strictly positive. Indeed at $s=0$ it equals $\rho_{ij}$ and is within $A_0^{-2}/100$ of $P_{ij}(U_0,V_0)$. Its change is at most $P_{ij}(U_0,V_0)/8+4A_0^{-2}/100$. This proves [(25.3.22)](#equation-arbitrarily-many-earlier-samples-at-a-winning-a-bound-independent-of-the-number) with inner radius $e^{-s_i/(TM)}$ at the first vertex. At the second vertex the corresponding radius is $e^{-s_j/(TM)}$. Convex mixtures retain positivity on any common annulus.

All remaining lower bounds on $M,T$ in [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders) and [Proposition 25.3.2](#proposition-division-on-the-marked-graphs-without-the-endpoint-assumption) can be imposed at the same time. In particular one first fixes the dispersion data from [Proposition 25.2.4(ii)](#part-fourier-mass-on-algebraic-curves-dispersing-one-finite-list-of-frequencies) using the already fixed upper density bound. The later choices preserve the line estimates, since monomial shifts translate lines and the final map on frequency pairs is invertible over the reals. They preserve the uniform error comparisons yielding [(24.4.43)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2) and the concentration in [(25.3.11)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in). The off-diagonal derivative bounds in [Proposition 25.3.2(ii)](#part-division-on-the-marked-graphs-without-additional-choices-in) can be made small after $D,J,h_0$ have been fixed. The final degree condition below $T^2-1$ can be satisfied as in [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders) since all pre-shear data are fixed before $T$. Thus the relative error in [(24.4.43)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2), [(24.4.44)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements-3), and the localization requests in [(25.3.11)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in)–[(25.3.12)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in-2) hold together with [(25.3.33)](#equation-arbitrarily-many-earlier-samples-at-a-winning-the-annuli-after-the-two-substitutions-2).

<a id="part-arbitrarily-many-earlier-samples-at-a-a-winning-edge-with-no-restriction-on-the-leaf-counts"></a>

#### (ix) A winning edge, with no restriction on the leaf counts

For the cell $i,j$ use $L_i=TMl_i,\ L'_j=TMl_j$ as in [(24.4.49)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-making-the-errors-conditional-and-the). At the first vertex with earlier leaves take $r_z=e^{-s_{i-1}/(TM)}$, since the $s_u$ decrease with $u$. Then

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-a-winning-edge-with-no-restriction"></a>

$$
r_z^{L_i}=e^{-s_{i-1}l_i}\le\lambda^2 .
\tag{25.3.34}
$$

 Similarly $r_w^{L'_j}\le\lambda^2$ when needed. If $i=1$ no earlier first leaf is allowed, and the corresponding side needs no operation. The same convention applies if $j=1$.

For $\|G\|_\infty\le1$ average the leaves to get $T$ and use [(25.3.24)](#equation-arbitrarily-many-earlier-samples-at-a-winning-a-bound-independent-of-the-number-3) with $L_i,L'_j$. By [(24.4.42)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements), $\int V_{ij}T_0\,dm_2=0$. With $E_{ij}=F-V_{ij}/\rho_{ij}$ and $\|V_{ij}\|_1\le1+\lambda+o(\lambda)$ from [(24.4.43)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2), it follows that

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-a-winning-edge-with-no-restriction-2"></a>

$$
\begin{aligned}
 \mathbb E FG
    &=\int F T\rho_{ij}\,dm_2\\
    &=\int E_{ij}T\rho_{ij}\,dm_2+O(\lambda^2)\\
    &=\lambda\mathbb E Y^*G+o(\lambda).
 \end{aligned}
\tag{25.3.35}
$$

 The final equality uses [(24.5.12)](ordered-paths-and-singular-tests.md#equation-shared-circle-variables-on-simple-graphs-marked-simple-graphs) on the single central cell. Explicitly $\int(E_{ij}/\lambda)Y\rho_{ij}\,dm_2=1$ by annihilation and $FY=\lambda$, and the second norms of both factors are at most $1+o(1)$. Expanding the squared norm of $E_{ij}/\lambda-Y^*$ gives $o(1)$. Thus the error is independent of all leaf choices. The matching lower norm bound uses $Y/\|Y\|_\infty$, which is independent of the leaves. This proves [(25.3.17)](#equation-arbitrarily-many-earlier-samples-at-a-winning-statement-and-order-of-the-choices). Also [(25.3.25)](#equation-arbitrarily-many-earlier-samples-at-a-winning-a-bound-independent-of-the-number-4) and [(25.3.34)](#equation-arbitrarily-many-earlier-samples-at-a-winning-a-winning-edge-with-no-restriction) imply that recovery of $\bar z^{L_i}$ with second-norm error at most $1/2$ from these earlier leaves requires ambient norm at least $1/(2\lambda^2)$, even though [(25.3.21)](#equation-arbitrarily-many-earlier-samples-at-a-winning-recovering-the-conjugate-of-a-vertex) gives recovery on the genuine laws in every fixed finite mean.

There is an immediate extension with a fixed simple graph in place of the central pair. Start with any prescribed marks on that graph and a fixed matching of $d$ strict winners. Attach arbitrarily many new degree-one leaves to endpoints of these winners, always earlier there. For the ambient uniform budget the conclusion

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-a-winning-edge-with-no-restriction-3"></a>

$$
\mathbb E[(\bigotimes F_e)G]
       =\lambda^d\mathbb E[(\bigotimes Y_e^*)G]+o(\lambda^d)\|G\|_\infty
\tag{25.3.36}
$$

 holds, with both products over this matching. Indeed take the tolerances in [(25.3.31)](#equation-arbitrarily-many-earlier-samples-at-a-winning-an-estimate-for-one-side-of-4) small enough that all powers in [(25.3.34)](#equation-arbitrarily-many-earlier-samples-at-a-winning-a-winning-edge-with-no-restriction) with exponent replaced by its integer half are $o(\lambda^d)$. This is possible before dispersion since $\lfloor TM l_i/2\rfloor\ge TM l_i/3$ for large data. Conditional expectation over the new leaves has the same annulus bound in each of the $2d$ variables simultaneously, by the product probability argument. Apply the subtraction [(25.3.23)](#equation-arbitrarily-many-earlier-samples-at-a-winning-a-bound-independent-of-the-number-2) using integer half shifts successively. The overall error is $o(\lambda^d)$ by the fixed number of subtractions and their operator norm bounds, retaining the bounds in the other annuli at every step. The averaged law on the original graph is exactly its original law, since each leaf integrates to one independently. Apply [(24.5.15)](ordered-paths-and-singular-tests.md#equation-shared-circle-variables-on-simple-graphs-latest-edges-2) there to the resulting column, which satisfies [(24.5.14)](ordered-paths-and-singular-tests.md#equation-shared-circle-variables-on-simple-graphs-latest-edges). Its norm is at most $1+o(1)$ for an initial unit column. Restoring the small difference on both sides proves [(25.3.36)](#equation-arbitrarily-many-earlier-samples-at-a-winning-a-winning-edge-with-no-restriction-3). For every fixed $d$ one can arrange these errors on a single sequence by taking the tolerances in [(25.3.31)](#equation-arbitrarily-many-earlier-samples-at-a-winning-an-estimate-for-one-side-of-4) smaller than every fixed power of $\lambda$ along a diagonal. No limit in the number of new leaves is used.

<a id="part-arbitrarily-many-earlier-samples-at-a-a-common-error-value-for-mixtures-with-specified-competitors"></a>

#### (x) A common error value for mixtures with specified competitors

Here is one application retaining the common column of [Proposition 25.3.2](#proposition-division-on-the-marked-graphs-without-the-endpoint-assumption). For $k\ge3$ fix marks $a,b$ strictly between 1 and $k$. Given the central sample, attach $h_z,h_w\ge1$ independent leaves of cell $a,b$ at the two endpoints, in the orientations of [Proposition 25.3.3(i)](#part-arbitrarily-many-earlier-samples-at-a-statement-and-order-of-the-choices). Give the central cell an arbitrary mixture table $\pi_{ij}$ supported on $i\ne a,\ j\ne b$. For **all** positive finite counts, at ambient budget $2C$,

<a id="equation-arbitrarily-many-earlier-samples-at-a-winning-a-common-error-value-for-mixtures"></a>

$$
\inf_{\|G\|_\infty\le 2C}\mathbb E|1-FG|^2
                        =\sum_{i>a,\ j>b}\pi_{ij}+o(1).
\tag{25.3.37}
$$

 Indeed each cell in this sum is a strict winner, so [(25.3.17)](#equation-arbitrarily-many-earlier-samples-at-a-winning-statement-and-order-of-the-choices) gives the lower bound by expanding the square on each such law. For the upper bound ignore all but the first leaf at each vertex. The remaining three-edge graph is a tree with its exact product law. Use [(25.3.9)](#equation-division-on-the-marked-graphs-without-the-estimates-with-a-common-column) with the central edge tested, taking prescribed scalar zero on winners and one on losers. There are no ties at the central endpoints, and the same column works on the whole table. The unused leaves integrate to one. The constants in both estimates are independent of the counts and table. Under a finite $L^p$ budget $2C$ the infimum over counts is instead zero, by the proof in [Proposition 25.3.3(iii)](#part-arbitrarily-many-earlier-samples-at-a-recovering-the-conjugate-of-a-vertex-with-a-finite-mean), which uses only uniform approximation of the frozen inverse on the central torus and the conditional empirical estimates.

This separates two choices of budget even after eliminating sampling by [(25.3.20)](#equation-arbitrarily-many-earlier-samples-at-a-winning-eliminating-sampling-for-a-uniform-budget-2). It also locates an obstruction to repeating earlier conditional samples as a way of dividing at a winner. The argument controls independent terminal leaves. A vertex with its own descendants can transmit negative powers of the vertex into the integrand before that vertex is integrated. The positive-moment continuation in [Proposition 25.3.3(iv)](#part-arbitrarily-many-earlier-samples-at-a-a-bound-independent-of-the-number-of-leaves) then does not suffice. One possibility is to allow paths of length two attached at the winning edge, checking whether one can preserve an admissible annulus when the intermediate variable carries the negative powers allowed by its children's conditional law. Neither a strict endpoint estimate nor failure of uniform division is proved here.

<a id="lemma-sharp-single-edge-error-on-trees-with-equal-branches"></a>

### Lemma 25.3.4. Sharp single-edge error on trees with equal branches (conditional)

At a center with $d$ neighbors each of degree $h$ and all further vertices leaves, the sharp universal lower bound on limiting integrated squared error for a specified central edge is $1/(d h^d)$. The assertion about physical orders assumes hypothetical failure and $s=S_z(m,\delta)\le1$ at the same fixed pair. We construct the attaining examples by changing the parents. The calculation with auxiliary marks uses failure alone.

<a id="part-sharp-single-edge-error-on-trees-tests-and-conclusions"></a>

#### (i) Tests and conclusions

Use normalized Haar measures, Euclidean norms and rows $F\in A^{1\times m}$, $A=A(\mathbb D^2)$, with $\delta\le |F|\le1$ on the **closed bidisk**. Use the regular two-axis tests of [Lemma 25.2.5](#lemma-two-stopped-coordinates) and [Proposition 24.3.1](ordered-paths-and-singular-tests.md#proposition-ordered-conditional-samples-on-alternating-trees). Their probability law $\mu=\rho\,dm_2$ has strictly positive trigonometric polynomial density and both marginals Haar. For one error row $E$, both conditional second norms tend uniformly to zero and $\int(F-E)G\,d\mu=0$ for every algebra column, as in [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). Under $s\le1$ write $U,V$ for the two physical labels in [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label), uniform given $z,w$ respectively.

Fix a finite bipartite tree $\mathcal T$ with one circle variable at each vertex, using the same letters for vertices and variables. Its law $\Pi_{\mathcal T}$ has density $\prod_f\rho(z_f,w_f)$ relative to product Haar. Write $e=(z,w)$ for the tested edge, $N(z)$ for the adjacent vertices, $d=\deg z$, $h_v=\deg v$ for $v\in N(z)$, and $f_v=(z,v)$. Thus $f_w=e$. The number of edges is $H$. Write $F_e=F(z,w)$.

Let $d_K$ be the infimum of $\mathbb E|1-F_eG|^2$ at either of the two budgets of [Proposition 25.3.1(iv)](#part-division-on-losing-edges-and-the-the-exact-limiting-squared-error). In one convention $G$ is a column in the algebra of **all** vertex variables with uniform norm at most $K$ on the full torus. In the other convention $G$ belongs to the analytic second-norm closure and has second norm at most $K$ on the **whole** tree law. Expectations refer to $\Pi_{\mathcal T}$, with marks adjoined where specified.

Let $\mathcal W$ require $e$ to be latest at its two ends. Define $\mathcal D$ by the following strict comparisons.

- At $z$, edge $e$ is latest for the first label $U$.

- At **every** $v\in N(z)$, edge $f_v$ is latest for the second label $V$.

There are no further comparisons in $\mathcal D$. Write $\mathcal O$ for the full event of [Proposition 24.3.1](ordered-paths-and-singular-tests.md#proposition-ordered-conditional-samples-on-alternating-trees), where at every vertex its edge toward $e$ is latest. Thus $\mathcal O\subseteq\mathcal D\subseteq\mathcal W$.

**Universal bound.** If every vertex is at distance at most two from $z$ and the $h_v$ all equal $h$, then for every such regular test sequence and every fixed $K<\infty$,

<a id="equation-sharp-single-edge-error-on-trees-with-tests-and-conclusions"></a>

$$
\liminf d_K\ \ge\ \liminf\Pr(\mathcal O)
        \ \ge\ \frac1{d h^d}.
\tag{25.3.38}
$$

 Here and below the tree is fixed before taking the sequence limit.

**Attainment and a more general formula.** For an arbitrary fixed tree we construct sequences with the joint vector of all physical labels converging in law to independent uniforms, and

<a id="equation-sharp-single-edge-error-on-trees-with-tests-and-conclusions-2"></a>

$$
\begin{gathered}
Q=\frac1d\prod_{v\in N(z)}\frac1{h_v},\qquad \Pr(\mathcal D)\to Q,\qquad \Pr(\mathcal W)\to\frac1{d h_w}, \\
\liminf d_K\ge Q\quad(0\le K<\infty),\qquad \lim d_K=Q\quad(K\ge 2C).
\end{gathered}
\tag{25.3.39}
$$

 Here $C=C(m,\delta)\ge1$ is a disk algebra inverse bound with slack as in [Proposition 24.5.4(iv)](ordered-paths-and-singular-tests.md#part-why-separated-laws-can-require-a-proof-of-the-lower-bounds). In fact a single algebra column per test satisfies $\|G\|_\infty\le C(1+o(1))$ and $F_eG=\mathbf1_{\mathcal D^c}+o_{L^2}(1)$. The sequence of laws can have centered conditional operator tending to zero in every fixed Schatten class of exponent $q>2$. For deeper trees no universal sharpness of $Q$ is claimed.

For $d=h=2$ with no further branches this gives a four-edge path. The limiting optimal error is $1/8$ at every fixed $K\ge2C$, while the local winning probability tends to $1/4$. Thus the extension of [(25.3.7)](#equation-division-on-losing-edges-and-the-exact-the-exact-limiting-squared-error) to all regular physical trees would be false under these hypotheses. The special graph assumptions of [Proposition 24.5.2](ordered-paths-and-singular-tests.md#proposition-shared-circle-variables-on-simple-graphs) matter.

<a id="part-sharp-single-edge-error-on-trees-universal-calculation"></a>

#### (ii) Universal calculation

The edge marginals are exactly $\mu$, by integrating leaves. At each vertex the incident neighbors are conditionally independent given that vertex, each with the single-edge conditional law. By [(24.3.1)](ordered-paths-and-singular-tests.md#equation-ordered-conditional-samples-on-alternating-trees-orders-and-conclusions) the integral of $F_eG$ on $\mathcal O$ is $o(1)$ uniformly for each fixed full-law budget. Expanding the squared residual on that event gives $d_K\ge\Pr(\mathcal O)-o(1)$.

For the equal branches in [(25.3.38)](#equation-sharp-single-edge-error-on-trees-with-tests-and-conclusions), condition on $z$ and its neighbors. Integrating out the other $h-1$ neighbors of each $v$ gives the weight $\prod_{v\in N(z)} V(z,v)^{h-1}$ for the comparisons there. The weight is symmetric under permutations of the $d$ branches. Given $z$ these branches are identically distributed and independent, and the first labels have no ties. Hence each specified branch wins at $z$ with exactly $1/d$ of the total weighted mass. Writing $A(z)=\mathbb E_\mu[V^{h-1}\mid z]$, we get

<a id="equation-sharp-single-edge-error-on-trees-with-universal-calculation"></a>

$$
\Pr(\mathcal O)=\Pr(\mathcal D)
    =\frac1d\int A(z)^d\,dm(z)
    \ge\frac1d\left(\int A\,dm\right)^d=\frac1{d h^d} .
\tag{25.3.40}
$$

 Only unconditional uniformity of $V$ is needed for the final integral. For unequal degrees and the same depth, replacing every exponent by $\max_v h_v-1$ gives the corresponding lower bound using the maximum degree.

A weaker explicit bound works at every finite depth. Reveal the pair on $e$ first, then process vertices outward from $e$, revealing all child variables of a vertex when it is processed. If the comparisons imposed so far have event $B$ of mass $p$, the next comparison at a vertex of degree $a$ changes the mass to $\mathbb E[\mathbf1_B X^{a-1}]$, where $X$ is its incoming label. This follows from conditional independence and uniformity of the new child labels. The unconditional law of $X$ is uniform, so the new mass is at least $\int_0^p x^{a-1}dx=p^a/a$, by moving the weight of $B$ to the initial interval. Iterating this lower bound from $p=1$ gives a positive bound on $\Pr(\mathcal O)$ for any fixed tree. No independence of $X$ and $B$ is needed.

<a id="part-sharp-single-edge-error-on-trees-cell-data-and-a-mixed-frequency-at-each-second-mark"></a>

#### (iii) Cell data and a mixed frequency at each second mark

For the construction assume failure alone until the physical comparisons in [Lemma 25.3.4(vi)](#part-sharp-single-edge-error-on-trees-physical-orders-and-passage-to-the-limit). Start with any sequence of parents $F_*$ with the same length and gap and inverse costs $1/\lambda\to\infty$. Fix $k\ge2$. Use [Proposition 24.4.7(ii)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-localizing-copies-and-shifting-the-annihilators)–[Proposition 24.4.7(iii)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-making-the-errors-conditional-and-the-wold-norms-radial) with the additional choices of [Proposition 25.3.2(ii)](#part-division-on-the-marked-graphs-without-additional-choices-in). All limits in [Lemma 25.3.4(iii)](#part-sharp-single-edge-error-on-trees-cell-data-and-a-mixed-frequency-at-each-second-mark)–[Lemma 25.3.4(v)](#part-sharp-single-edge-error-on-trees-analytic-columns-off-the-marked-event) are at fixed $k$ unless indicated. The old data before the last substitution $\pi_T=(z^Tw,zw^T)$ are

$$
F^0=F_1\circ\Pi,\qquad
        \rho^0_{ij}=[P_{ij}],\qquad V^0_{ij}=[R_{ij}]
                   \quad(1\le i,j\le k)
$$

 in the notation of [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders). Here $V^0_{ij}$ denotes a row density, distinct from the scalar label $V$. The map $\Pi$ is the inner map of that construction. The corresponding old data **after** $\pi_T$ are $F,\rho_{ij},V_{ij}$. All substitutions giving $F$ are algebra maps into the closed bidisk, preserving the parent gap. We will take $T$ last.

We specify the Fourier bounds on **both** densities. [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders) first chooses unscaled lists $l_i<d_i$ and $l'_j<d'_j$, separated so that $(d_i+2)/l_{i+1}\to0$ and $(d'_j+2)/l'_{j+1}\to0$. Before the bracket operation both $P_{ij},R_{ij}$ have degrees at most $(d_i,d'_j)$ by the Fejér convolution in [Proposition 24.4.7(ii)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-localizing-copies-and-shifting-the-annihilators). Every frequency $(a,b)$ of $R_{ij}$ satisfies $a>l_i$ or $b>l'_j$. In the bracket operation a frequency becomes

$$
(Ma+Jb,Ja+Mb)+(\alpha,\beta),
$$

 where $(\alpha,\beta)$ comes from the auxiliary polynomial $W_{a+H_0b}$ of [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders), writing $H_0$ for its auxiliary integer. The cross terms with the auxiliary corrections have absolute values below $M/2$ by the choice of $M$. Thus both old densities before $\pi_T$ have degrees at most $(M(d_i+1),M(d'_j+1))$, and every row frequency has first index at least $M(l_i+1/2)$ or second index at least $M(l'_j+1/2)$.

Put

$$
L_i=TM l_i,\qquad D_i=TM(d_i+2),\qquad
 L'_j=TM l'_j,\qquad D'_j=TM(d'_j+2).
$$

 Taking $T$ sufficiently large for all fixed preceding data, the transformation $(a,b)\mapsto(Ta+b,a+Tb)$ gives

<a id="equation-sharp-single-edge-error-on-trees-with-cell-data-and-a-mixed-frequency"></a>

$$
\deg\rho_{ij},\ \deg V_{ij}\le(D_i,D'_j),\qquad
 \operatorname{supp}\widehat V_{ij}\subset
          \{(a,b):a>L_i\ \text{or}\ b>L'_j\}.
\tag{25.3.41}
$$

 Indeed the cross terms after substitution have absolute values less than $TM/2$ by increasing $T$. The old conditional errors $E_{ij}=F-V_{ij}/\rho_{ij}$ have both conditional $r$-norms at most $\lambda+o(\lambda)$ by [(24.4.43)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2), with $r\to\infty$ through finite values. The old data also satisfy [(25.3.11)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in)–[(25.3.14)](#equation-division-on-the-marked-graphs-without-the-a-column-for-a-loss-2). Those choices precede the extra frequencies below, with every lower bound on the final $T$ retained.

Let $P=\max(2,\lfloor\sqrt k\rfloor)$ and $\mathcal F_{P-1}(\zeta)=P^{-1}|1+\zeta+\cdots+\zeta^{P-1}|^2$ on the circle. Put

$$
B_j=4M(d'_j+2),\qquad
 R_j^0(z,w)=P^{-1}+(1-P^{-1})\mathcal F_{P-1}(z^{-D_*}w^{B_j}).
$$

 The positive integer $D_*$ is chosen **after** the entire pre-substitution construction, including $F^0$. Require $D_*>4M\max_i(d_i+2)$. We impose one more lower bound on $D_*$ in [Lemma 25.3.4(v)](#part-sharp-single-edge-error-on-trees-analytic-columns-off-the-marked-event) using only $F^0$ and the requested accuracy. Set

<a id="equation-sharp-single-edge-error-on-trees-with-cell-data-and-a-mixed-frequency-2"></a>

$$
\begin{aligned}
 c_j&=TD_*-B_j,\qquad n_j=TB_j-D_*,\qquad Z_j=z^{-c_j}w^{n_j},\\
 R_j&=R_j^0\circ\pi_T=P^{-1}+(1-P^{-1})\mathcal F_{P-1}(Z_j),\\
 \widetilde\rho_{ij}&=\rho_{ij}R_j,\qquad
 \widetilde V_{ij}=V_{ij}R_j .
 \end{aligned}
\tag{25.3.42}
$$

 For sufficiently large $T$ we have simultaneously

<a id="equation-sharp-single-edge-error-on-trees-with-cell-data-and-a-mixed-frequency-3"></a>

$$
\min_j c_j\ge TD_*/2>2\max_iD_i,\qquad
         3D'_j<n_j<4D'_j,\qquad n_j<L'_{j+1}\quad(j<k),
\tag{25.3.43}
$$

 where the first two inequalities hold for the entire lists. The last uses the separation of the unscaled primed list for sufficiently late inputs. Require also both degrees of every $\widetilde\rho_{ij}$ below $T^2-1$, possible since all degrees grow at most linearly with $T$ for the fixed preceding data.

We record four consequences.

1. In every nonconstant harmonic $Z_j^\ell$ of $R_j$, the added frequencies of each density have strictly mixed signs, by [(25.3.41)](#equation-sharp-single-edge-error-on-trees-with-cell-data-and-a-mixed-frequency)–[(25.3.43)](#equation-sharp-single-edge-error-on-trees-with-cell-data-and-a-mixed-frequency-3). Thus the new probability densities have both marginals Haar, total mass one and strictly positive minima. In the row density, $\ell>0$ gives second index at least $n_j-D'_j>2D'_j>L'_j$, and $\ell<0$ gives first index at least $c_j-D_i>D_i>L_i$. The constant harmonic leaves the support condition unchanged. In particular $\widetilde V_{ij}$ still has the **shifted** annihilation in [(25.3.41)](#equation-sharp-single-edge-error-on-trees-with-cell-data-and-a-mixed-frequency). The second degree of $\widetilde\rho_{ij}$ is at most $D'_j+(P-1)n_j\le 5P D'_j$. We have no analogous first degree bound in terms of $D_i$ alone.

2. The new cell error is still $E_{ij}$ pointwise. Since $0<R_j\le P$, its conditional $r$-norms in the new cell are at most $P^{1/r}(\lambda+o(\lambda))$. Take the uniform mixture $\rho=k^{-2}\sum_{ij}\widetilde\rho_{ij}$, $V_{\rm row}=k^{-2}\sum_{ij}\widetilde V_{ij}$, and $E=F-V_{\rm row}/\rho$. Conditional Jensen gives the same bounds. Annihilation follows by linearity. This proves the regular test conditions and also gives $C_F\ge(1-o(1))/\lambda$ for the inverse cost, by pairing with inverses. The reverse upper bound $1/\lambda$ follows by composition.

3. On every new cell $\widetilde\mu_{ij}=\widetilde\rho_{ij}\,dm_2$,

   <a id="equation-sharp-single-edge-error-on-trees-with-cell-data-and-a-mixed-frequency-4"></a>

   $$
   \int |1-Z_j|^2\,d\widetilde\mu_{ij}
           =2\left[1-(1-P^{-1})^2\right]\le4/P.
   \tag{25.3.44}
   $$

    Indeed every nonzero integral power of $Z_j$ integrates to zero against the old density by [(25.3.41)](#equation-sharp-single-edge-error-on-trees-with-cell-data-and-a-mixed-frequency), [(25.3.43)](#equation-sharp-single-edge-error-on-trees-with-cell-data-and-a-mixed-frequency-3). The coefficient of $Z_j^{-1}$ in $R_j$ is $(1-P^{-1})^2$. This error is retained explicitly until $k\to\infty$.

4. Every old second-mean approximation on a cell passes to the new cell at cost at most $\sqrt P$ in norm. This is a fixed factor at fixed grid. In particular the approximations in [(25.3.11)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in), [(25.3.13)](#equation-division-on-the-marked-graphs-without-the-a-column-for-a-loss) apply to the new cells, and the global bounds on the peak weights and the columns do not change.

<a id="part-sharp-single-edge-error-on-trees-the-marked-lower-bound"></a>

#### (iv) The marked lower bound

Given an assignment $b=((i_f,j_f))_f$, use the tree law with density $\prod_f\widetilde\rho_{i_fj_f}(z_f,w_f)$ and denote its expectation by $\mathbb E_b$. Since every factor has both marginals Haar, removing leaves shows that the total mass is exactly one and the marginal on any specified edge is exactly its new cell. This holds separately for each assignment. Thus the tree law from $\rho$ is exactly the mixture with independent uniform pairs of marks on all edges.

Define $\mathcal D_k$ as in [Lemma 25.3.4(i)](#part-sharp-single-edge-error-on-trees-tests-and-conclusions) using $i$ at $z$ and $j$ at each $v\in N(z)$, all inequalities strict. For every $b\in\mathcal D_k$ we claim the exact identity, for sufficiently late inputs,

<a id="equation-sharp-single-edge-error-on-trees-with-the-marked-lower-bound"></a>

$$
\mathbb E_b F_eG=\mathbb E_b E_{i_ej_e}(z,w)G.
\tag{25.3.45}
$$

 First take a polynomial column in all variables. The difference is its Haar pairing with $\widetilde V_{i_ej_e}(z,w)$ times the other cell densities. Set $D_0=D'_0=0$. The separation at fixed $H,P$ gives

$$
H D_{i-1}< L_i,\qquad 5HP D'_{j-1}< L'_j
                       \quad(1\le i,j\le k).
$$

For each branch $f_v\ne e$ expand $R_{j_{f_v}}$ in harmonics. Any term containing a **positive** harmonic at this branch integrates to zero in $v$. Indeed, writing $j=j_{f_v}$, its second index including the old cell is at least $n_j-D'_j>2D'_j$. All other densities incident at $v$ have total second degree at most $5HP D'_{j-1}<L'_j$, since $f_v$ wins there. The tested row density does not depend on $v$, and the column contributes only nonnegative powers. This removes every term with such a positive harmonic, regardless of the other branches.

The remaining harmonics on these branches contribute only nonnegative first powers in their modulation factors. Their old densities together have first powers bounded below by $-H D_{i_e-1}$, since $e$ wins at $z$. At $w$ the total second degree of all other incident densities is at most $5HP D'_{j_e-1}$, since $e$ wins there. The factors on edges disjoint from the tested edge are independent of $z,w$. Consequently in the pairing against $\widetilde V_{i_ej_e}$ there is no term with first power below $-L_{i_e}$ or second power below $-L'_{j_e}$. The support property of [Lemma 25.3.4(iii)](#part-sharp-single-edge-error-on-trees-cell-data-and-a-mixed-frequency-at-each-second-mark) gives zero integral. This proves [(25.3.45)](#equation-sharp-single-edge-error-on-trees-with-the-marked-lower-bound) for polynomials. Approximation gives it for algebra columns and for the full-law analytic closure, since each fixed assignment has positive mixture weight and both functionals are continuous in its second norm.

By the edge marginal identity and [Lemma 25.3.4(iii)](#part-sharp-single-edge-error-on-trees-cell-data-and-a-mixed-frequency-at-each-second-mark),

$$
|\mathbb E_b F_eG|
       \le P^{1/r}(\lambda+o(\lambda))
                         \big(\mathbb E_b|G|^2\big)^{1/2}
                  \qquad (b\in\mathcal D_k).
$$

 For the common column on the mixture, sum with the assignment probabilities and use Cauchy–Schwarz. Thus on $\mathcal D_k$ the integral is $o(1)$ uniformly for either full-law budget at fixed $K$. In particular

<a id="equation-sharp-single-edge-error-on-trees-with-the-marked-lower-bound-2"></a>

$$
d_K\ge \Pr(\mathcal D_k)-o(1).
\tag{25.3.46}
$$

 No comparisons beyond $N(z)$ were used.

<a id="part-sharp-single-edge-error-on-trees-analytic-columns-off-the-marked-event"></a>

#### (v) Analytic columns off the marked event

Write $X,Y$ for the coordinates of $\Pi\circ\pi_T$, $\xi_i,\xi'_j$ for the centers and $B_i^{\rm pk},B_j^{\prime\,\rm pk}$ for the disk peaks of [(25.3.11)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in). We need one Laurent column with a negative first power allowance that may exceed every old scale. Specifically put $N=\min_j c_j$. We can arrange

<a id="equation-sharp-single-edge-error-on-trees-with-analytic-columns-off-the-marked-event"></a>

$$
z^N A_0\in A^m,\qquad
             \|A_0\|_\infty\le C,\qquad
             \|FA_0-1\|_\infty=o(1).
\tag{25.3.47}
$$

 All Laurent norms are on the torus.

For each fixed $F^0$ choose $0<a<1$ so that a change in both arguments by angular distances at most $a$ changes $F^0$ by at most $\tau$, where $\tau\downarrow0$ with the inputs. A change in the first argument of $F$ by at most $a/(2T)$ then changes its value by at most $\tau$, uniformly in the second argument on the circle. At the stage of choosing $D_*$, require $1/(aD_*)\le\tau$ in addition to the previous lower bound.

For the final $F$, take a finite partition of the first circle into sufficiently short arcs. On each choose the disk algebra inverse in $w$ at a representative first coordinate, yielding a piecewise constant field $J_\zeta$ with $\|J_\zeta\|_\infty\le C$ and $\|F(\zeta,\cdot)J_\zeta-1\|_\infty\le C\tau$ for all $\zeta$. This uses uniform continuity of the individual row. Use its first-coordinate Fejér mean of degree $N$ as $A_0$. The coefficients are finite linear combinations of the disk algebra columns. Positivity and mass one give the norm bound. The part of the kernel at angular distances greater than $a/(2T)$ has mass $O(T/(a(N+1)))=O(1/(aD_*))$, by the geometric sum bound on the Fejér kernel and [(25.3.43)](#equation-sharp-single-edge-error-on-trees-with-cell-data-and-a-mixed-frequency-3). On the remaining part the oscillation costs at most $C\tau$ in addition to the field error. This proves [(25.3.47)](#equation-sharp-single-edge-error-on-trees-with-analytic-columns-off-the-marked-event), with no lower bound on $D_*$ depending on the final $T$.

Now give each assignment a column $G_b$ of norm at most $C$. Use zero on $\mathcal D_k$. Set aside ties at the vertices involved, also using zero there. For a tie-free assignment outside $\mathcal D_k$ there are two possibilities.

- If $e$ loses at $z$ to $f$, use [(25.3.14)](#equation-division-on-the-marked-graphs-without-the-a-column-for-a-loss-2). Its old Laurent factor in $z,w$ has negative first allowance $L_{i_e+1}$, norm at most $C$ and row pairing tending to one in second norm on the old root cell by [(25.3.13)](#equation-division-on-the-marked-graphs-without-the-a-column-for-a-loss). The multiplier $(\bar\xi_{i_f}X_f)^{l_{i_f}}$ has first order at least $L_{i_f}\ge L_{i_e+1}$ in $z$, norm at most one and tends to one on the old cell of $f$ by [(25.3.11)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in). Thus the product is analytic. By [Lemma 25.3.4(iii)](#part-sharp-single-edge-error-on-trees-cell-data-and-a-mixed-frequency-at-each-second-mark) and the exact edge marginals, $\|F_eG_b-1\|_{L^2(\mathbb E_b)}=o(1)$.

- Otherwise some $f=f_v=(z,v)$, possibly $e$, loses at $v$ to $g=(u,v)$. Write $j=j_f<j_g$. Take

  <a id="equation-sharp-single-edge-error-on-trees-with-analytic-columns-off-the-marked-event-2"></a>

  $$
  G_b=A_0(z,w)\,z^{c_j}v^{-n_j}
                    \big(\bar\xi'_{j_g}Y(u,v)\big)^{l'_{j_g}} .
  \tag{25.3.48}
  $$

   Here $c_j\ge N$, and $Y(u,v)\in v^{TM}A$ in its own variables. Its power has order at least $L'_{j_g}\ge L'_{j+1}>n_j$ in $v$. This proves analyticity even when $v=w$. All factors after $A_0$ have modulus at most one on the torus. The middle monomial is $\overline{Z_j(z,v)}$, within $2/\sqrt P$ of one in second norm on the branch by [(25.3.44)](#equation-sharp-single-edge-error-on-trees-with-cell-data-and-a-mixed-frequency-4). The last factor is within $o(1)$ of one on the new cell of $g$ by [(25.3.11)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in) and [Lemma 25.3.4(iii)](#part-sharp-single-edge-error-on-trees-cell-data-and-a-mixed-frequency-at-each-second-mark). Hence

  $$
  \|F_eG_b-1\|_{L^2(\mathbb E_b)}
                           \le 2/\sqrt P+o(1).
  $$

   These estimates use the triangle inequality on the actual joint law, with no independence assertion about the middle and last factors.

Choose the first applicable competitor in a fixed enumeration. The assignment choices are now removed by [(25.3.15)](#equation-division-on-the-marked-graphs-without-the-getting-rid-of-dependence-on-the). Explicitly put

$$
W_b=\prod_f B_{i_f}^{\rm pk}(X_f) B_{j_f}^{\prime\,\rm pk}(Y_f),
            \qquad G=\sum_b W_b G_b .
$$

 This is a single algebra column. On the full torus $\sum_b|W_b|\le(1+\epsilon)^{2H}$, with $\epsilon\to0$ by the peak choices in [Proposition 25.3.2](#proposition-division-on-the-marked-graphs-without-the-endpoint-assumption). On assignment $b$, $\|W_b-1\|_2=o(1)$ by telescoping the bounded factors and using [(25.3.11)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in), [Lemma 25.3.4(iii)](#part-sharp-single-edge-error-on-trees-cell-data-and-a-mixed-frequency-at-each-second-mark) and the edge marginals. The norm of $\sum_{b'\ne b}|W_{b'}|$ there is $o(1)$ as well, by subtracting $|W_b|$ from the uniform bound. Therefore $\|G\|_\infty\le C(1+\epsilon)^{2H}$ and $\|G-G_b\|_{L^2(\mathbb E_b)}=o(1)$, uniformly over the finite assignment list. The probability of any tie among marks compared at a common vertex is $O_H(1/k)$. Altogether

<a id="equation-sharp-single-edge-error-on-trees-with-analytic-columns-off-the-marked-event-3"></a>

$$
\|F_eG-\mathbf1_{\mathcal D_k^c}\|_2
           \le 2/\sqrt P+O_H(k^{-1/2})+o(1)
\tag{25.3.49}
$$

 on the marked mixture. Analyticity here concerns all vertex variables simultaneously. There is no requirement on the uniform distance of the pairing to a real segment.

<a id="part-sharp-single-edge-error-on-trees-physical-orders-and-passage-to-the-limit"></a>

#### (vi) Physical orders and passage to the limit

Assume also $s\le1$. We justify that the labels of [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber) on the **new** physical mixture read the marks. This is the argument of [Proposition 24.5.3(v)](ordered-paths-and-singular-tests.md#part-zero-sums-for-physical-order-masks-identification-with-both-physical-orders), with domination by $P$ at fixed grid. The original first degrees in [(25.3.41)](#equation-sharp-single-edge-error-on-trees-with-cell-data-and-a-mixed-frequency) do not bound the new first degrees.

Use the masks of [(24.4.35)](ordered-paths-and-singular-tests.md#equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law) in each coordinate. In the first coordinate they obey $q_n\in z^n A$, $z^n(1-q_n)=FJ_n$, uniform distance to $[0,1]$ tending to zero, and $\lambda\sup_n\|J_n\|_\infty=o(1)$ by choosing the budget slowly. For $1\le a<k$ let $I=\mathbf1_{\{i\le a\}}$ be the indicator on a marked pair. On the old single-edge mixture, uniformly for $D_a<n\le L_{a+1}$, we have

$$
1-q_n=I+o_{L^2}(1).
$$

 Indeed $q_n$ has zero mean on each early cell by its delay, and $1-q_n$ has vanishing mean on every later cell by [(25.3.41)](#equation-sharp-single-edge-error-on-trees-with-cell-data-and-a-mixed-frequency) and the old conditional error bounds. Uniform proximity to the segment gives the second-norm conclusion. It passes to the new cells by domination at fixed $k$.

In the new physical space $\mathcal H=\overline A^{L^2(\mu)}$, put $W_n=P_{\mathcal H\ominus z^n\mathcal H}1$. Since $q_n\in z^n\mathcal H$, the norm of $W_n-(1-q_n)$ is bounded by

$$
2\|\Im q_n\|_\infty+\|E\|_{L^2(\mu)}\|J_n\|_\infty=o(1).
$$

 To see this, test $1-\overline{q_n}$ against $z^ng$ by bilinear integration with $\|g\|_2\le1$, replace $\overline{q_n}$ by $q_n$, then apply the lift and annihilation in [Lemma 25.3.4(iii)](#part-sharp-single-edge-error-on-trees-cell-data-and-a-mixed-frequency-at-each-second-mark). Density allows $g\in\mathcal H$. Thus $W_n=I+o_{L^2}(1)$ on the enlarged new space throughout the gap, without any degree hypothesis on the new early cells.

For completeness, write $1=\sum_l z^l X_l$ in the first Wold model, with $X_l$ physical wandering functions. The expansion is finite through the first degree of $\rho$ since $1\perp z^n\mathcal H$ above that degree. The shift is pure by equivalence to the usual Hardy norm for each fixed positive continuous density. By construction the density is invariant under $(z,w)\mapsto(\alpha z,\alpha^{-T}w)$ for $\alpha^{T^2-1}=1$. These unitaries preserve the wandering space, so uniqueness gives character $\alpha^{-l}$ on $X_l$. The degree bound below $T^2-1$ makes the characters distinct. Consequently the $X_l$ themselves are orthogonal and $x(b)=\|\sum b^l X_l\|^2=\sum b_l|b|^{2l}$, $b_l=\|X_l\|^2$.

For $t=a/k$, the sums of $b_l$ through $D_a$ and through $L_{a+1}-1$ both tend to $t$ by the projections just proved. With $r_0=\exp(-1/\sqrt{D_aL_{a+1}})$ it follows that

$$
\sum_l b_l |r_0^{2l}-\mathbf1_{\{l\le D_a\}}|=o(1)
$$

 by separation on the low and high blocks and vanishing mass in between. Since $x(0)=o(1)$ by [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by), $x(1)=1$, the level $t$ is eventually a circle of radius $r_t$. Replacing $r_0$ by $r_t$ costs at most $|x(r_0)-t|=o(1)$ in this bound by monotonicity. The first hit has uniform distribution on that circle and conditional weight given the sample equal to the Poisson kernel at $z$ by [(25.1.19)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-2). Its conditional wandering mean is therefore $\sum_l r_t^{2l} z^l X_l$. By [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) and conditional Jensen this differs from $\mathbf1_{\{U\le t\}}$ by $o(1)$ in second norm, conjugating the comparison if necessary. By orthogonality of the shifted summands and the last displayed bound it is also within $o(1)$ of $W_{D_a+1}$. Interchanging coordinates gives the second comparison. Hence

<a id="equation-sharp-single-edge-error-on-trees-with-physical-orders-and-passage-to-the"></a>

$$
\mathbf1_{\{U\le a/k\}}=\mathbf1_{\{i\le a\}}+o_{L^2}(1),
 \qquad
 \mathbf1_{\{V\le a/k\}}=\mathbf1_{\{j\le a\}}+o_{L^2}(1).
\tag{25.3.50}
$$

 The exact marked edge marginals transfer both comparisons to the tree.

Choose a slow diagonal $k\to\infty$, taking a sufficiently late input for each fixed grid. Include all grid levels and the first $k$ terms of an enumeration of the interior rationals in [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber) comparisons. Make the total grid mismatch probability in [(25.3.50)](#equation-sharp-single-edge-error-on-trees-with-physical-orders-and-passage-to-the) tend to zero, the errors in [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) for this finite list tend to zero, $P^{1/r}\to1$, the separation inequalities of [Lemma 25.3.4(iv)](#part-sharp-single-edge-error-on-trees-the-marked-lower-bound) valid and the vanishing errors in [Lemma 25.3.4(iii)](#part-sharp-single-edge-error-on-trees-cell-data-and-a-mixed-frequency-at-each-second-mark)–[Lemma 25.3.4(v)](#part-sharp-single-edge-error-on-trees-analytic-columns-off-the-marked-event) tend to zero. These are finite requirements at each stage. The resulting labels satisfy [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) at every fixed rational level. Other labels satisfying those same comparisons agree up to a difference tending to zero in probability, by taking arbitrarily fine fixed rational grids.

The physical labels now converge jointly to independent uniforms, since all the marks are independent and the error per label is at most $1/k$ outside the grid mismatches. The marked event $\mathcal D_k$ and the physical event $\mathcal D$ differ by vanishing probability, since ties of marks at the same vertex have vanishing probability. In the limiting independent family each vertex group uses disjoint label coordinates, giving the two probabilities in [(25.3.39)](#equation-sharp-single-edge-error-on-trees-with-tests-and-conclusions-2). Equations [(25.3.46)](#equation-sharp-single-edge-error-on-trees-with-the-marked-lower-bound-2), [(25.3.49)](#equation-sharp-single-edge-error-on-trees-with-analytic-columns-off-the-marked-event-3) give the two budget conclusions, with $C(1+o(1))\le2C$ eventually. Moreover

$$
\lim\mathbb E[\mathbf1_{\mathcal W} F_eG]
                     =\frac1{d h_w}-Q.
$$

 Thus for the four-edge path the proposed extension of [(25.3.8)](#equation-division-on-losing-edges-and-the-exact-the-exact-limiting-squared-error-2) fails by $1/8$ on a common bounded analytic column. This conclusion concerns absolute errors. No comparison to $o(\lambda)$ is needed in identifying the physical labels.

More generally replace the uniform cell weights by the $k\times k$ grid masses of a fixed law $\mathcal C$ on the unit square with uniform marginals. Take the independent product of these weights on edges. The proof is unchanged, omitting zero-weight assignments in the closure argument. Indeed the grid cuts in each axis still have mass $a/k$, all modified cells still have Haar marginals and ties across edges have the same bound. The limiting pairs are independent with law $\mathcal C$. The analogue of $Q$ is then

<a id="equation-sharp-single-edge-error-on-trees-with-physical-orders-and-passage-to-the-2"></a>

$$
\int v^{h_w-1}
      \prod_{t\in N(z)\setminus\{w\}}
        \left(\int_{\{x<u\}}y^{h_t-1}\,d\mathcal C(x,y)\right)
                           d\mathcal C(u,v).
\tag{25.3.51}
$$

 This follows by conditioning on the pair $(u,v)$ of $e$, then integrating the remaining comparisons at each neighbor. In the equal-degree case it still equals $1/(d h^d)$ by the symmetry argument of [Lemma 25.3.4(ii)](#part-sharp-single-edge-error-on-trees-universal-calculation) in the limiting independent family.

<a id="part-sharp-single-edge-error-on-trees-centered-conditional-operator"></a>

#### (vii) Centered conditional operator

The additional small norm assertion can be imposed in the same choices, also for [(25.3.51)](#equation-sharp-single-edge-error-on-trees-with-physical-orders-and-passage-to-the-2). Let $p_{ij}$ be the cell weights and $T_\rho g(z)=\int\rho(z,w)g(w)\,dm(w)$ on unweighted circle second-norm spaces. Write $T_1$ for the averaging operator. The kernel of $T_\rho-T_1$ is

$$
k^{-1}\sum_j(R_j-1)
                +\sum_{ij}p_{ij}(\rho_{ij}-1)R_j .
$$

 The frequencies $\ell(-D_*,B_j)$, $0<|\ell|<P$, are distinct for different $(\ell,j)$, by the first coordinate and the strictly increasing $B_j$. This persists after $\pi_T$. Each nonconstant coefficient of $R_j$ has modulus at most one. Thus the first term has squared Hilbert–Schmidt norm at most $2P/k$.

In [Proposition 24.4.7(iii)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-making-the-errors-conditional-and-the-wold-norms-radial) choose $B\ge1$ bounding the old density suprema before requesting a dispersion tolerance $\xi$. There the sum of absolute Fourier coefficients of each $\rho_{ij}-1$ on any affine line can be bounded by $\xi$, arbitrarily small, since $\pi_T$ is invertible on real frequency space. Multiplication by $R_j$ translates frequencies with sum of absolute coefficients at most $P$. Hence the second kernel has all Fourier matrix row and column absolute sums at most $P\xi$, and operator norm at most $P\xi$ by the Schur test. Its Hilbert–Schmidt norm is at most $P\sqrt B$ by $\|\rho_{ij}-1\|_2^2\le B$ and the triangle inequality. For $q>2$ its Schatten $q$-norm to power $q$ is at most

$$
(P\xi)^{q-2} P^2 B.
$$

 Require $P\xi\le1$ and this bound at $q=2+1/k$ at most $1/k$. This is possible before the bracket approximation and the choices of $M,D_*,T$. Together with $P/k\to0$ this proves $\|T_\rho-T_1\|_{\mathcal S^q}\to0$ for every fixed $q>2$. This argument gives no per-cell small correlation estimate. Indeed [(25.3.44)](#equation-sharp-single-edge-error-on-trees-with-cell-data-and-a-mixed-frequency-4) shows a large mixed coefficient on each individual modified cell.

<a id="part-sharp-single-edge-error-on-trees-checks-and-limits"></a>

#### (viii) Checks and limits

For the four-edge path with independent marks, the central and opposite comparisons at $e$ and the additional branch comparison involve three disjoint pairs of uniform integers. At grid size $k$ their simultaneous strict probabilities for the first two and for all three are $((k-1)/(2k))^2$ and $((k-1)/(2k))^3$. As a finite check, enumerate $0\le n<k^6$, take the six base-$k$ digits in increasing order of place, and test digits $1>2$, $3>4$, then also $5>6$, referring to positions. For $k=2,3,4,5,6,10$ the pairs of counts were $(4,1),(81,27),(576,216),(2500,1000),(8100,3375),(202500,91125)$, agreeing with these formulas times $k^6$. The finite check is independent of the analytic estimates.

The attempt to use just the two comparisons at the tested edge in the lower proof fails because an earlier branch can contribute a negative first power of size $c_j$. At its opposite endpoint a later competitor supplies enough positive second powers to absorb the cost $n_j$ in [(25.3.48)](#equation-sharp-single-edge-error-on-trees-with-analytic-columns-off-the-marked-event-2). This is exactly the additional case excluded in [(25.3.45)](#equation-sharp-single-edge-error-on-trees-with-the-marked-lower-bound). The construction keeps the shifted row annihilation but loses the first degree separation for the probability densities in [Proposition 24.5.2](ordered-paths-and-singular-tests.md#proposition-shared-circle-variables-on-simple-graphs). It leaves the original single-pair division problem and strictness open.

One possibility is to seek sharp lower bounds on deeper trees. [Proposition 24.3.1](ordered-paths-and-singular-tests.md#proposition-ordered-conditional-samples-on-alternating-trees) uses comparisons all the way to the leaves, while [(25.3.45)](#equation-sharp-single-edge-error-on-trees-with-the-marked-lower-bound) for the constructed law stops after the neighbors of $z$. At the next depth a further delay would need to travel back in the other direction without destroying either the shifted annihilation at the tested edge or the probability degrees used to eliminate the positive harmonics. Neither a universal shortening of the order conditions nor such a further transfer is proved here.

<a id="proposition-physical-adjoints-at-the-radial-labels"></a>

### Proposition 25.3.5. Physical adjoints at the radial labels (conditional)

Conditional proof under hypothetical failure and $s=S_z(m,\delta)\le1$ for the same class. The main conclusions [(25.3.52)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results) and [(25.3.53)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-2) identify the actual projected vector for **all moving disk contractions**, with separate analytic realizations for the stopped value and its conjugate. With a specific choice of labels, [(25.3.68)](#equation-physical-adjoints-at-the-radial-labels-multiplication-on-other-projected-vectors) also identifies their action on all projections of bounded coanalytic rows. They extend to two-variable rows under the explicit oscillation test [(25.3.54)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-3). No such test is assumed available for arbitrary parents.

<a id="part-physical-adjoints-at-the-radial-labels-setting-and-results"></a>

#### (i) Setting and results

Fix the length $m$ and $0<\delta<1$. Write $A=A(\mathbb D^2)$, use Euclidean norms, normalized Haar measures and a sequence of rows $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the **closed bidisk**. Use the regular tests [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) as in [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber). Thus $\mu$ has strictly positive trigonometric polynomial density, $d\mu=dm(\zeta)d\mu_\zeta(\omega)$ with Haar first marginal, and there are error rows $E$ with

$$
\operatorname*{ess\,sup}_{\zeta}
    \left(\int |E|^2d\mu_\zeta\right)^{1/2}\le\rho\to0,\qquad
 \int (F-E)G\,d\mu=0\quad(G\in A^m).
$$

 Let $H=\overline A^{\,L^2(\mu)}$, with orthogonal projection $P_H$ applied componentwise. Conjugation below is entrywise, with row or column orientation understood. The first Wold model sends $1$ to $X\in H^2(W)$, $W=H\ominus zH$, and $x(b)=\|X(b)\|^2$. As in [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by), $X$ is a polynomial for each test, $0\le x\le1$, $x|_{\mathbb T}=1$, $x(0)=o(1)$. Take **the original** $U(\zeta,\omega)$ of [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label), uniform on $[0,1]$ given $\zeta$.

Use ordinary planar Brownian motion $B$ from 0, stopped at exit $T$, with $\zeta=B_T$, then draw $\omega$ from $\mu_\zeta$. In particular $U$ is uniform given the entire path. Define

$$
\sigma_t=\inf\{s\le T:x(B_s)\ge t\},\qquad b_t=B_{\sigma_t},
 \qquad p_t(\zeta)=\zeta\min\{r\in[0,1]:x(r\zeta)\ge t\}.
$$

 Use $0$ for the two points when $t\le x(0)$, and take $\sigma_1=T,\ p_1(\zeta)=\zeta$. Continuity gives Borel choices, for example by the running maximum. Write $p=p_U(\zeta)$. The depth $1-|p|$ is positive almost surely.

For any moving disk algebra row $a$ of **arbitrary finite length** with $\|a\|_\infty\le1$,

<a id="equation-physical-adjoints-at-the-radial-labels-setting-and-results"></a>

$$
\boxed{\quad
 \|P_H\overline{a(\zeta)}-\overline{a(p)}\|_{L^2(\mu)}^2
       +\mathbb E|a(b_U)-a(p)|^2=o(1).
 \quad}
\tag{25.3.52}
$$

 All errors are uniform over this ball including the length. The conclusion also holds for $H^\infty$ rows, using Hardy boundary values. There are rows $L^+,L^-$ in the bidisk algebra with

<a id="equation-physical-adjoints-at-the-radial-labels-setting-and-results-2"></a>

$$
\begin{aligned}
  &\|L^+\|_\infty,\ \|L^-\|_\infty\le1+o(1),\qquad
     \|L^--\overline{L^+}\|_\infty=o(1),\\
  &\|L^+-a(p)\|_{L^2(\mu)}
      +\|L^--\overline{a(p)}\|_{L^2(\mu)}=o(1).
 \end{aligned}
\tag{25.3.53}
$$

 Uniform norms here may be taken on the entire closed bidisk. The near-conjugacy bound passes inside by product Poisson integration. There is no column norm estimate lifting either row through $F$.

For the two-coordinate extension assume [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) in both directions as in [Lemma 25.2.5](#lemma-two-stopped-coordinates). Use $V,y,c_t,q_t(\omega),q=q_V(\omega)$ for the second label, profile, Brownian and radial objects. Draw the two Brownian paths independently given the physical pair, conditioned on their respective exits. In each direction the one-coordinate law above is unchanged. The two labels need not be independent.

Take any moving bidisk algebra row $g$, again of arbitrary finite length and norm at most one. For the first direction set $f(b)=g(b,\cdot)$ in the normed space of disk algebra rows with supremum norm, and write

<a id="equation-physical-adjoints-at-the-radial-labels-setting-and-results-3"></a>

$$
\begin{aligned}
  t_j&=j/k,\qquad
  D_j(f)=\sup_{\sigma_{t_j}\le u,v\le \sigma_{t_{j+1}}}
                       \|f(B_u)-f(B_v)\|,\quad 0\le j<k,\\
  \Omega_k^z(g)&=\frac1k\sum_{j=0}^{k-1}\mathbb E D_j(f)^2,\qquad
  \lim_{k\to\infty}\limsup_{\rm tests}
        \big(\Omega_k^z(g)+\Omega_k^w(g)\big)=0 .
 \end{aligned}
\tag{25.3.54}
$$

 Use $g(\cdot,c)$ and the second path for $\Omega_k^w$. Under [(25.3.54)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-3),

<a id="equation-physical-adjoints-at-the-radial-labels-setting-and-results-4"></a>

$$
\boxed{\quad
 \|P_H\overline{g(\zeta,\omega)}-\overline{g(p,q)}\|_{L^2(\mu)}^2
       +\mathbb E|g(b_U,c_V)-g(p,q)|^2=o(1).
 \quad}
\tag{25.3.55}
$$

 Also [(25.3.53)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-2) holds with $g(p,q)$ in place of $a(p)$. The statements are uniform on any classes satisfying the last limit in [(25.3.54)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-3) with supremum over the classes inside the test limit.

In particular one may take

<a id="equation-physical-adjoints-at-the-radial-labels-setting-and-results-5"></a>

$$
g(z,w)=\sum_{\ell=1}^{d}a_\ell(z)e_\ell(w),
   \qquad \sup_z |a(z)|,\ \sup_w |e(w)|\le1
\tag{25.3.56}
$$

 for arbitrarily fast growing $d$. More generally it suffices that each slice map $f$ above satisfy $\|f(b)-f(b')\|\le\nu(\|a(b)-a(b')\|)$ for some moving disk algebra contraction $a$ with Hilbert values, with a common modulus $\nu(h)\to0$ at 0. Indeed $\sum_j\mathbb E D_j(a)^2\le16$ by applying Doob's second norm inequality to the increments of the bounded Hilbert martingale $a(B_s)$ on the successive stopped intervals. Their endpoint squared means sum to at most one by orthogonality. Split at any fixed oscillation threshold and then lower it. In [(25.3.56)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-5) one can take $\nu(h)=h$ by Cauchy–Schwarz. This same martingale estimate applies to $f=a$ in [(25.3.52)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results) without any second-coordinate assumptions.

<a id="part-physical-adjoints-at-the-radial-labels-a-deterministic-comparison-on-the-whole-cone-at-a-typical"></a>

#### (ii) A deterministic comparison on the whole cone at a typical label

Here $f$ is an analytic disk contraction with values in a normed space, continuous on the closed disk. Use just the first direction of [(25.3.54)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-3), with the corresponding $D_j(f)$. Write $d_b=1-|b|$. For each fixed $M\ge1$ we prove

<a id="equation-physical-adjoints-at-the-radial-labels-a-deterministic-comparison-on-the-whole"></a>

$$
\lim_{\lambda\downarrow0}\limsup_{\rm tests}
 \int_{\mathbb T}\int_0^1
   \sup_{\substack{b\in\mathbb D,\ |\zeta-b|\le M d_b\\
                             |x(b)-t|\le\lambda}}
      \|f(b)-f(p_t(\zeta))\|^2\,dt\,dm(\zeta)=0.
\tag{25.3.57}
$$

 Empty suprema are zero. Measurability follows by exhausting the open disk by compact disks, or by taking countable dense points after an arbitrarily small enlargement of both inequalities. The point is that a level set can extend over a very long interval of depths. Comparing just two centers of comparable depths would not suffice.

We use two original estimates. By [(25.1.35)](#equation-labels-and-derivative-energy-an-increasing-clock) the pathwise supremum over $u\le v\le T$ of $(x(B_u)-x(B_v))_+$ tends to zero in probability. By [(25.4.32)](#equation-radial-and-dyadic-projection-levels-slow-variation-and-radial-order-2), for each fixed $R<1$,

$$
e_R(\zeta)=\sup_{0\le r<1}\sup_{\varrho(c,r\zeta)\le R}
                    |x(c)-x(r\zeta)|,\qquad \int e_R\,dm=o(1)
$$

 where $\varrho$ is pseudohyperbolic distance. Thus any fixed number of points in a cone of fixed aperture, at depths within a fixed ratio, have profile differences $O(e_R(\zeta))$ with some fixed $R<1$. For example $|c-\zeta|\le C d_c$ gives $|1-\bar c(1-d_c)\zeta|\le(C+1)d_c$, hence $1-\varrho(c,(1-d_c)\zeta)^2\ge(C+1)^{-2}$, and radial points at comparable depths have bounded hyperbolic distance.

We detail the probability comparison. Fix $0<\epsilon<1$ and choose $0<\alpha<1/8$ sufficiently small that changing a point $a$ by at most $\alpha d_a$ changes $f$ in norm by at most $\epsilon/8$. This follows from Cauchy's estimate on the segment and is uniform in the target space. Suppose $|\zeta-a|\le M d_a$, $|a|\ge1/2$, and put $p_*=(1-h)\zeta$, $0<h\le d_a/4$. Conditional on the exit $\zeta$, there is probability at least $\gamma(M,\alpha)>0$ that the first hits of the two circles of radii $|a|,1-h$ are respectively within $\alpha d_a,\alpha h$ of $a,p_*$. Indeed for $r=|a|,\ l=1-h$ the conditional density at $r\xi,l\eta$ relative to $dm(\xi)dm(\eta)$ is

$$
P_{r\xi/l}(\eta)P_{l\eta}(\zeta).
$$

 This follows from the first-hit laws and the Markov property. On the indicated arcs the first numerator $1-r^2/l^2$ is at least a fixed multiple of $d_a$, its denominator is $O_M(d_a^2)$, and the second factor is at least a constant times $1/h$. The two arc lengths are bounded below by constant multiples of $\alpha d_a,\alpha h$. The formula is valid at **all** such radii for almost every exit in one version of the conditional path law. First impose the formulas for every rational pair. For continuous paths the first-hit times of positive radii are left-continuous in the radius, by monotonicity and continuity of the path up to the first hit. Approximate any pair from below and test weak convergence against continuous functions. This also justifies choices depending on the exit.

Fix $k\ge4$, and restrict to $t\in(t_j,t_{j+1}]$, $1\le j\le k-2$, with $\lambda<1/(16k)$. Outside a Haar exceptional set of size $o(1)$ for fixed $k,M$, all admissible $b$ and $p_t$ have modulus at least $1/2$, since $x(0)=o(1)$ and the profile on $|b|\le1/2$ is uniformly small by the same $e_R$ bound at 0. Put

$$
h=\tfrac14\min(d_b,d_{p_t}),\qquad
                     p_*=(1-h)\zeta.
$$

 The profile of $p_*$ is close to $t$ by comparison with the shallower of $b,p_t$, that is, the one with **smaller** depth. Each of the three points and its indicated $\alpha$-neighborhood have profiles within $1/(4k)$ of $t$ after enlarging the exceptional set by $o(1)$. Indeed only fixed depth ratios are used for this claim, with $p_*$ compared to the point of smaller depth, and each neighborhood compared to its own center. All these exclusions can be made simultaneously by $e_R$.

If $\|f(b)-f(p_t)\|>\epsilon$, at least one of these two points, say $a$, differs in value from $p_*$ by more than $\epsilon/2$. By the two-circle estimate, with conditional probability at least $\gamma(M,\alpha)$ there are path values differing by at least $\epsilon/4$ with both profiles within $1/(4k)$ of $t$. On the event of maximum path decrease less than $1/(4k)$, both times lie between $\sigma_{t_{j-1}}$ and $\sigma_{t_{j+2}}$ by continuity and the first-hit rule. Thus the indicator of a bad supremum at that exit and $t$, multiplied by $\gamma(M,\alpha)$, is at most the conditional probability of the exceptional path decrease plus that of

$$
D_{j-1}(f)+D_j(f)+D_{j+1}(f)\ge\epsilon/4 .
$$

 No path is selected after observing a bad center. This conditional upper bound is common to all candidates. Integrating over exits and levels gives a bad-set bound

$$
\frac2k+o_{k,M,\epsilon}(1)+
       \frac{C}{\gamma(M,\alpha)\epsilon^2 k}
                                   \sum_{j=0}^{k-1}\mathbb E D_j(f)^2 .
$$

 First take the test limit at fixed $k$, then take $\lambda$ to zero and $k$ arbitrarily large. Boundedness proves [(25.3.57)](#equation-physical-adjoints-at-the-radial-labels-a-deterministic-comparison-on-the-whole).

Given a first profile hit $b_t$, the exit has Poisson law $P_{b_t}dm$ for $t<1$. The probability that $|\zeta-b_t|>M d_{b_t}$ is $O(1/M)$ uniformly. Integrate in $t$, discard $t\le x(0)$, use [(25.3.57)](#equation-physical-adjoints-at-the-radial-labels-a-deterministic-comparison-on-the-whole) and then let $M\to\infty$. We obtain

<a id="equation-physical-adjoints-at-the-radial-labels-a-deterministic-comparison-on-the-whole-2"></a>

$$
\mathbb E\|f(b_U)-f(p)\|^2=o(1).
\tag{25.3.58}
$$

 Here uniformity of $U$ given the entire path is essential. In the simultaneous setting use [(25.3.58)](#equation-physical-adjoints-at-the-radial-labels-a-deterministic-comparison-on-the-whole-2) separately for both slice maps and the triangle inequality. The square of the change on moving either coordinate is bounded by the corresponding squared **supremum** norm difference, regardless of the other variable. This proves the Brownian comparisons in [(25.3.52)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results) and [(25.3.55)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-4). By the same argument the radial choice may be replaced in these formulas by any measurable choice having profile error $o(1)$ in probability and tight ratio $|\zeta-b|/d_b$, including choices depending on the physical pair or extra randomness. For example the first integer radius at which the running radial maximum reaches $U$ in [(24.4.67)](ordered-paths-and-singular-tests.md#equation-radial-labels-and-simultaneous-delayed-masks-hypotheses-and-conclusions) works, since the successive positive depths $1/n$ have ratios at most two, and the last radius is then within this depth ratio of $p$ except on $U\le x(0)$.

<a id="part-physical-adjoints-at-the-radial-labels-upper-hits-identify-the-projected-functional"></a>

#### (iii) Upper hits identify the projected functional

For fixed $k$, in the simultaneous case use $I_i=(t_i,t_{i+1}]$ and $D=\{U\in I_i,V\in I_j\}$. Write $a_-,b_+$ for the first-coordinate hits of $t_i,t_{i+1}$ and $d_-,c_+$ for the second-coordinate hits of $t_j,t_{j+1}$. Define $g_k^+=g(b_+,c_+)$, $g_k^-=g(a_-,d_-)$ on this box, and $g_*=g(p,q)$. For the disk case use just $D=\{U\in I_i\}$, $g_k^+=a(b_+), g_k^-=a(a_-), g_*=a(p)$. Terms involving a missing coordinate below are omitted. From [(25.3.58)](#equation-physical-adjoints-at-the-radial-labels-a-deterministic-comparison-on-the-whole-2) and the definition of [(25.3.54)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-3),

<a id="equation-physical-adjoints-at-the-radial-labels-upper-hits-identify-the-projected-functional"></a>

$$
\lim_{k\to\infty}\limsup_{\rm tests}
               \mathbb E\big(|g_k^+-g_*|^2+|g_k^--g_*|^2\big)=0 .
\tag{25.3.59}
$$

 For instance the first-direction comparison between the moving hit and either endpoint of its grid cell costs at most $\sum_i\mathbb E D_i(f)^2/k$ in squared mean by conditioning on the first path.

Without [(25.3.54)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-3), for each **fixed** grid and every moving row contraction,

<a id="equation-physical-adjoints-at-the-radial-labels-upper-hits-identify-the-projected-functional-2"></a>

$$
\sup_{\substack{G\in A^d\\\|G\|_{L^2(\mu)}\le1}}
          \left|\mathbb E\big[(g(\zeta,\omega)-g_k^+)G(\zeta,\omega)\big]\right|
                 =o_k(1),
\tag{25.3.60}
$$

 where $d$ is the output length and in the disk case the input row means $a(\zeta)$. The subscript $k$ denotes the test limit with $k$ held fixed.

For the disk case let $W_b$ denote the physical wandering function of the constant vector $X(b)$. On each interval multiply $G$ by the analytic realization of $\mathbf1_D$ from [(25.1.25)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the)–[(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2), with bounded supremum norm and error $o(1)$ in second norm. Insert $\mathbf1_{\{U\le t_{i+1}\}}$ before this replacement. For an interior upper level replace this latter indicator by $\overline{W_{b_+}}$ using [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label). Both changes cost $o(1)$ by Cauchy–Schwarz with the global budget, doing the bounded replacement first. Conditional on the upper hit, the pairing of $\overline{W_{b_+}}$ against the analytic function $(a(z)-a(b_+))G$ times the analytic realization is zero under $P_{b_+}\,d\mu$. Indeed Poisson evaluation of the conditional Wold pairing with a constant vector evaluates the other factor at $b_+$ in the model, where the scalar disk differences vanish. At upper level 1 the original difference is zero.

For the simultaneous case use the proof of [(25.2.35)](#equation-interior-tests-on-label-rectangles-moving-four-evaluations) with a change important for [(25.3.60)](#equation-physical-adjoints-at-the-radial-labels-upper-hits-identify-the-projected-functional-2). Take differences **only of $g$** and multiply the quotients by the unchanged physical column $G$. For the first single difference use

$$
\frac{g(z,w)-g(b_+,w)}{\beta_{b_+}(z)}\,G(z,w),
       \qquad \beta_b(z)=\frac{z-b}{1-\bar b z},
$$

 in the second line of [(25.2.31)](#equation-two-stopped-coordinates-the-probability-space-and-four-events-2) at $(b_+,d_-)$, with the box indicator as label weight. For the other single difference use the third line at $(a_-,c_+)$. For the mixed difference

$$
g(z,w)-g(b_+,w)-g(z,c_+)+g(b_+,c_+)
$$

 use the last line at $(b_+,c_+)$ after division by both Blaschke factors and multiplication by $G$. All quotients are analytic for fixed histories by the slice zeros. The row quotients have norm at most 2 or 4 by the torus formula. Consequently the scalar products with $G$ meet the required **joint second norm** budget after division by 2 or 4, since each history law has physical marginal $\mu$. There is no sum over the row length. At a lower zero level the extra exclusion due to positive initial profile costs $o(1)$ by conditional uniformity and Cauchy–Schwarz. Omit any difference in a coordinate whose upper hit is terminal. For every remaining difference the relevant indicator in [(25.2.31)](#equation-two-stopped-coordinates-the-probability-space-and-four-events-2) equals one on the box apart from the stated initial exclusion. Add the two single differences and subtract the mixed one, then sum over the fixed grid. This proves [(25.3.60)](#equation-physical-adjoints-at-the-radial-labels-upper-hits-identify-the-projected-functional-2).

By [(25.3.59)](#equation-physical-adjoints-at-the-radial-labels-upper-hits-identify-the-projected-functional)–[(25.3.60)](#equation-physical-adjoints-at-the-radial-labels-upper-hits-identify-the-projected-functional-2) and density, in either setting

<a id="equation-physical-adjoints-at-the-radial-labels-upper-hits-identify-the-projected-functional-3"></a>

$$
\left\|P_H\overline{g(\zeta,\omega)}
                       -P_H\overline{g_*}\right\|_2=o(1).
\tag{25.3.61}
$$

 We still need to justify removing the projection on the second term.

<a id="part-physical-adjoints-at-the-radial-labels-lower-hits-give-bounded-analytic-realizations"></a>

#### (iv) Lower hits give bounded analytic realizations

Use the first-direction filters $Q_b$ of [Proposition 25.1.3(v)](#part-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-same-label), with $Q_b(b,w)=1$ and range uniformly within $o(1)$ of $[0,1]$, and second-direction filters $R_c$ in the simultaneous case. At a lower level $t_i>0$ let $\beta_i$ be the distribution of $a_-$ in the first coordinate and define

$$
K_b(z,w)=P_b(\zeta)(1-Q_b(z,w))
                  \quad(z=\zeta\in\mathbb T).
$$

 Use the distinct notation $\beta_i$ for the hit law only in this section. For $i=0$ take $\beta_0=\delta_0,\ K_0=1$. For fixed $b$ the rational expression $P_b(\zeta)=(1-|b|^2)\zeta/((\zeta-b)(1-\bar b\zeta))$ shows that $K_b$ extends to $A$ by pole cancellation. For the second coordinate use laws $\gamma_j$ and factors $J_c=P_c(\omega)(1-R_c(z,w))$, similarly at 0. For an arbitrary bounded Borel row $h(b,c)$ of norm at most one put

<a id="equation-physical-adjoints-at-the-radial-labels-lower-hits-give-bounded-analytic-realizations"></a>

$$
T_{ij}(h)=\int K_b J_c\,h(b,c)\,d\beta_i(b)d\gamma_j(c).
\tag{25.3.62}
$$

 In one direction use $T_i(h)$ with $K_b$ alone. Use the Borel filter choices in [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber). These are integrals in the separable algebra for each test, since each fixed interior level hit set is compact in the open disk for that test. By [(25.1.19)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-2) the separate Poisson integrals of the two hit laws equal 1 pointwise on the torus. It follows uniformly that

$$
\|T_{ij}(h)\|_\infty\le1+o(1),\qquad
      \|T_{ij}(\bar h)-\overline{T_{ij}(h)}\|_\infty=o(1).
$$

 The product measure in [(25.3.62)](#equation-physical-adjoints-at-the-radial-labels-lower-hits-give-bounded-analytic-realizations) is the product of the **unweighted marginal hit laws**. The two Poisson factors inside the integrand implement the conditional path sampling given the physical pair in [(25.2.30)](#equation-two-stopped-coordinates-the-probability-space-and-four-events).

For each fixed box $D$ one has

<a id="equation-physical-adjoints-at-the-radial-labels-lower-hits-give-bounded-analytic-realizations-2"></a>

$$
\left\|\mathbf1_D
    \big(T_{ij}(h)-\mathbb E[h(a_-,d_-)\mid\zeta,\omega]\big)\right\|_2
         =o_k(1).
\tag{25.3.63}
$$

 Indeed replace each nontrivial $1-Q_b$ by $\mathbf1_{\{U>t_i\}}$ and $1-R_c$ by $\mathbf1_{\{V>t_j\}}$ in the conditional integral. The errors in joint second norm tend to zero by [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by), [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) and the filter estimate in the proof of [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2), using just the one-coordinate marginal for each. The unchanged factors are bounded after the Poisson weights have been put into the sampling law. Conditional Jensen proves [(25.3.63)](#equation-physical-adjoints-at-the-radial-labels-lower-hits-give-bounded-analytic-realizations-2), since the two new indicators equal one on $D$. In particular, this argument uses no lower bound on the mass of a box.

Take bounded analytic weights $\psi_i$ approximating $\mathbf1_{\{U\in I_i\}}$ in second norm with

$$
\sup_{\mathbb T^2}\sum_i|\psi_i|\le1+o_k(1),\qquad
 \sup_{\mathbb T^2}\sum_i|\Im\psi_i|=o_k(1).
$$

 To obtain these, first take continuous real functions in $[0,1]$ supported inside the respective intervals away from their endpoints, equal to one off arbitrarily short endpoint strips in each interval. Approximate on $[0,1]$ by real polynomials, then insert $U^0$ from [(25.1.25)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the). For each fixed approximation the range and second norm controls follow from [(25.1.25)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the) and the exact uniform law of $U$. Shrink the strips and polynomial error sufficiently slowly at fixed $k$. Use $\phi_j$ in the second direction in the same way.

Set $L_k^+=\sum_{i,j}\psi_i\phi_j T_{ij}(g)$ and $L_k^-=\sum_{i,j}\psi_i\phi_j T_{ij}(\bar g)$, taking only first-direction terms in the disk case. They satisfy the first line of [(25.3.53)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-2) at fixed $k$. By [(25.3.63)](#equation-physical-adjoints-at-the-radial-labels-lower-hits-give-bounded-analytic-realizations-2) and the bounded coefficients,

$$
\|L_k^+-\mathbb E[g_k^-\mid\zeta,\omega]\|_2=o_k(1),
$$

 and likewise for the conjugate. Use conditional Jensen and [(25.3.59)](#equation-physical-adjoints-at-the-radial-labels-upper-hits-identify-the-projected-functional) and take $k\to\infty$ on a sufficiently slow diagonal. This proves [(25.3.53)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-2), including the two-coordinate version. In particular $\|(I-P_H)\overline{g_*}\|_2=o(1)$. Together with [(25.3.61)](#equation-physical-adjoints-at-the-radial-labels-upper-hits-identify-the-projected-functional-3) this proves [(25.3.52)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results) and [(25.3.55)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-4).

For an $H^\infty$ row in [(25.3.52)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results), at each test first approximate it by a radial dilation in the disk algebra. The error tends to zero in Haar second norm on the boundary and in second norm at both sampled interior points by bounded convergence, since $U<1$ almost surely. Choose all errors $o(1)$ along the tests. This proves the assertion including [(25.3.53)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-2), with no change to the labels. The same proof works for values in a separable Hilbert space by finite-rank truncation before dilation.

<a id="part-physical-adjoints-at-the-radial-labels-the-full-first-coordinate-wold-process"></a>

#### (v) The full first-coordinate Wold process

For [(25.3.52)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results), let $Y=P_+(\bar a\otimes X)$ be the Wold function of $P_H\overline{a(\zeta)}$. For almost every $\zeta$ let $I_\zeta v\in L^2(\mu_\zeta)$ be the physical wandering function of $v\in W$, on the span of the coefficients of $X$. This is an isometry by shift orthogonality as in [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by). On this common finite span all pairings hold simultaneously, and componentwise $I_\zeta Y(\zeta)=P_H\overline{a(\zeta)}$ on the fiber, since $Y$ is a polynomial with coefficients in that span in each component. For every moving finite disk row as in [(25.3.52)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results),

<a id="equation-physical-adjoints-at-the-radial-labels-the-full-first-coordinate-wold-process"></a>

$$
\boxed{\quad
  \mathbb E\sup_{s\le T}
   \left\|I_\zeta Y(B_s)
      -\mathbf1_{\{U\le x(B_s)\}}\,\overline{a(p)}\right\|_{L^2(\mu_\zeta)}^2
                =o(1).
 \quad}
\tag{25.3.64}
$$

 The supremum is **outside** the fiber norm. The comparison with $\overline{a(b_U)}$ holds in the same sense by [(25.3.58)](#equation-physical-adjoints-at-the-radial-labels-a-deterministic-comparison-on-the-whole-2). In particular, uniformly over moving finite disk rows,

<a id="equation-physical-adjoints-at-the-radial-labels-the-full-first-coordinate-wold-process-2"></a>

$$
\mathbb E\sup_{s\le T}
   \left|\,\|Y(B_s)\|^2-
               \int_0^{x(B_s)} |a(p_t(\zeta))|^2dt\right|=o(1).
\tag{25.3.65}
$$

 This follows from conditional uniformity, Cauchy–Schwarz and the maximal second norm bound on $Y(B_s)$.

For proof put $X_s=X(B_{s\wedge T})$, $\tau_i=\sigma_{t_i}$, and form the martingale

$$
S_s=\sum_{i=0}^{k-1}\overline{a(b_{t_i})}\otimes
                       (X_{s\wedge\tau_{i+1}}-X_{s\wedge\tau_i}).
$$

 The increments carry coefficients measurable at their left stops. At $T$ use [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) on the grid and $I_\zeta X(\zeta)=1,\ x(0)=o(1)$ at the ends. Thus $I_\zeta S_T$ differs in joint second norm from $\overline{g_k^-}$ by $o_k(1)$. Equations [(25.3.52)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results) and [(25.3.59)](#equation-physical-adjoints-at-the-radial-labels-upper-hits-identify-the-projected-functional) and the isometries give

$$
\lim_{k\to\infty}\limsup_{\rm tests}
                 \mathbb E\sup_{s\le T}\|Y(B_s)-S_s\|^2=0
$$

 by Doob's inequality. No future information enters the martingale coefficients.

As in [(25.1.43)](#equation-changing-the-law-of-the-label-at-reading-the-label-at-arbitrary-stopping), for each fixed left grid point,

$$
\mathbb E\sup_{\tau_i\le s\le T}
       |\langle X_s,X_{\tau_i}\rangle-t_i|^2=o_k(1).
$$

 Indeed the terminal assertion follows by integrating the fiber comparison [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) against 1, and the pairing is a martingale from $\tau_i$ on with that direction frozen. At zero use $x(0)=o(1)$. Since $x(B_s)\le t_{i+1}$ through the next hit, expansion of the squared distance gives

$$
\mathbb E\max_i\sup_{\tau_i\le s\le\tau_{i+1}}
                   \|X_s-X_{\tau_i}\|^2\le 1/k+o_k(1).
$$

 The maximum of the finitely many pairing errors costs $o_k(1)$, and the deterministic $1/k$ term is taken only once. The same bound applies to $S_s-S_{\tau_i}$ on these intervals. For fixed $k$, $I_\zeta S_{\tau_i}$ differs from $\mathbf1_{\{U\le t_i\}}\overline{g_k^-}$ by $o_k(1)$ in joint second norm even with maximum over the grid outside the fiber norm, by [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label). Finally the maximum of $|x(B_s)-t_i|$ on the indicated intervals has expectation at most $1/k+o_k(1)$ by [(25.1.35)](#equation-labels-and-derivative-energy-an-increasing-clock). Conditional uniformity makes this a bound for the squared fiber error on changing the threshold against a bounded row. Use [(25.3.59)](#equation-physical-adjoints-at-the-radial-labels-upper-hits-identify-the-projected-functional) and let $k$ increase. This proves [(25.3.64)](#equation-physical-adjoints-at-the-radial-labels-the-full-first-coordinate-wold-process).

An independent normalization check is [(36.1.9)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3) on the vector 1. In fact the terminal comparison with $S_T$ gives this case directly. By Itô isometry the error on replacing the step coefficients in $S_T$ by $\overline{a(B_s)}$ in the stochastic integral against $dX_s$ has squared mean at most

$$
\mathbb E\sum_i D_i(a)^2 (A_{\tau_{i+1}}-A_{\tau_i}),
       \qquad A_s=2\int_0^{s\wedge T}\|X'(B_v)\|^2dv .
$$

 By [(25.1.35)](#equation-labels-and-derivative-energy-an-increasing-clock) each increment equals $1/k+o_k(1)$ in first mean, so the bound is at most $16/k+o_k(1)$. For $H^\infty$ data this calculation may first use radial dilation or use the bounded analytic martingale with its terminal value. The Green formula for planar Brownian motion with generator $\Delta/2$ now gives

$$
\|Y(0)\|^2+\int_{\mathbb D}
      \log(1/|b|^2)\|Y'(b)-\overline{a(b)}\otimes X'(b)\|^2\,dA_0(b)=o(1),
$$

 with $dA_0$ Euclidean area divided by $\pi$. The factor 2 in $A_s$ counts both real directions. This recovery of [(36.1.9)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3) uses the regular hypotheses and the vector 1. The original [(36.1.9)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3) holds in greater generality.

<a id="part-physical-adjoints-at-the-radial-labels-consequences"></a>

#### (vi) Consequences

For a scalar row $g$ covered by [(25.3.52)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results) or [(25.3.55)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-4), take $L^\pm$ above. Because $M_{L^-}=M_{L^+}^*+o(1)$ in operator norm on $H$ by compression, $M_{L^-}$ commutes up to $o(1)$ in operator norm with every moving scalar multiplier adjoint of norm at most one from the algebra unit ball. Therefore for **any** bidisk algebra contraction $h$,

<a id="equation-physical-adjoints-at-the-radial-labels-consequences"></a>

$$
\|P_H(\overline{gh})-L^- P_H\bar h\|_2=o(1).
\tag{25.3.66}
$$

 Indeed use $M_h^*P_H\bar g=P_H(\overline{gh})$, [(25.3.53)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-2) and the projection conclusion on 1, then commute. The multiplier on the right is the bounded analytic realization. Mere second norm closeness to $\overline{g_*}$ does not automatically permit its replacement against possibly unbounded $P_H\bar h$.

For a sequence of rows $g$ of the same length as $F$ satisfying [(25.3.54)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-3) with a fixed finite norm bound, rescaling [(25.3.55)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-4) yields

<a id="equation-physical-adjoints-at-the-radial-labels-consequences-2"></a>

$$
\delta\le \|F(p,q)-g(p,q)\|_{L^2(\mu)}
                  +\|F-g\|_{L^2(\mu)}+o(1).
\tag{25.3.67}
$$

 Indeed [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) gives $\|P_H\bar F\|_2\le\rho$, so the norm of $g(p,q)$ is at most the second term plus $o(1)$. Apply the original pointwise gap at $(p,q)$. In particular, approximating the parent only on the boundary test is insufficient for this argument unless one controls the interior discrepancy as well.

<a id="part-physical-adjoints-at-the-radial-labels-multiplication-on-other-projected-vectors"></a>

#### (vii) Multiplication on other projected vectors

There is an extension of [(25.3.66)](#equation-physical-adjoints-at-the-radial-labels-consequences) to actual physical multiplication. For this extension choose a particular version of labels as in [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber) once, independent of every row tested below. Let $u$ be $\Re U^0$ clipped to $[0,1]$, and let $U'$ be its conditional rank given $\zeta$, sorting ties by the argument of $\omega$ as in [Proposition 25.1.3(iii)](#part-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label). Similarly use $V'$ in the second direction. Write $p'=p_{U'}(\zeta),\ q'=q_{V'}(\omega)$ and put $g_*'=g(p',q')$ or $a(p')$ in the first disk alone.

Take $g$ as in [(25.3.55)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-4) or a disk algebra row as in [(25.3.52)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results), and **any** moving bidisk algebra row $h$ of norm at most one. Both lengths may grow freely. Then

<a id="equation-physical-adjoints-at-the-radial-labels-multiplication-on-other-projected-vectors"></a>

$$
\begin{aligned}
       &Y_h^{\rm ph}=P_H\bar h,\qquad d\nu_h=|Y_h^{\rm ph}|^2d\mu,\\
       &\boxed{\quad
        \|P_H\overline{g\otimes h}
                      -\overline{g_*'}\otimes Y_h^{\rm ph}\|_2=o(1).
        \quad}
 \end{aligned}
\tag{25.3.68}
$$

 When the lengths agree the formula also holds for contraction of the indices, with $\sum_\ell g_\ell h_\ell$ on the left and $\sum_\ell\overline{(g_*')_\ell}(Y_h^{\rm ph})_\ell$ as target. We prove this separately from taking a trace of the tensor error. If only the first-coordinate test is available, use the disk version for $g$. No oscillation control on $h$ enters.

<a id="part-physical-adjoints-at-the-radial-labels-conditional-second-norms"></a>

#### (viii) Conditional second norms

For a function $v$ on the torus write

$$
\|v\|_{4,2}=
  \left(\int\left(\int |v|^2d\mu_\zeta\right)^2dm(\zeta)\right)^{1/4}.
$$

 We have $\|P_H v\|_{4,2}\le C\|v\|_{4,2}$, uniformly for vector functions. Indeed choose a countable orthonormal basis of $W$. Its wandering functions are orthonormal on almost every fiber by shift orthogonality. The Wold boundary function of $P_H v$ is the nonnegative Riesz projection of the list of fiber pairings against that basis, by testing the Fourier coefficients on the shifts. This list has norm at most the conditional second norm of $v$. Conversely the fiber norm of an analytic vector equals the norm of its Wold boundary function almost everywhere by the same shift calculation. The scalar Riesz projection bound on fourth norms follows for example from the Hilbert transform square identity in [Proposition 24.5.5(i)](ordered-paths-and-singular-tests.md#part-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure-on-one-axis). Its Hilbert-valued extension follows by testing finite coordinate sums against independent random signs. Their expected fourth powers lie between the squared sum of squares and three times that number by expansion. Then pass to the limit. In particular $\|Y_h^{\rm ph}\|_{4,2}\le C$.

If $\theta\in A$ is uniformly bounded with $\|\Im\theta\|_\infty=o(1)$, then uniformly in $h$

<a id="equation-physical-adjoints-at-the-radial-labels-conditional-second-norms"></a>

$$
\|\theta Y_h^{\rm ph}-P_H(\bar h\,\theta)\|_2=o(1),
       \qquad \|\theta\|_{L^2(\nu_h)}\le\|\theta\|_{L^2(\mu)}+o(1).
\tag{25.3.69}
$$

 Indeed $M_\theta$ differs from its adjoint by $o(1)$ in operator norm and the adjoints commute, with the same bounds componentwise on Hilbert sums. This also applies to differences of two such approximants.

By atomlessness $U'$ is uniform given $\zeta$. Moreover the conditional distribution functions of $u$ are within $o(1)$ of the uniform distribution function in supremum distance in Haar first mean. For a fixed $\eta>0$ the distance is at most $\eta+\mu_\zeta\{|u-U|>\eta\}$ by conditional uniformity of $U$, and [(25.1.25)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the) controls the average. This distance also bounds $|U'-u|$ on the whole fiber, since the rank lies between the left and right distribution values. Consequently $U'-U=o(1)$ in $L^2(\mu)$, preserving [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label), and $\|U'-u\|_{L^2(\nu_h)}=o(1)$ by the mixed norm bound. The latter conclusion was not inferred from $\mu$-closeness alone.

By [(25.3.69)](#equation-physical-adjoints-at-the-radial-labels-conditional-second-norms) for fixed real polynomials in $U^0$ the pushforwards of $\nu_h$ by $u$ are asymptotically dominated on each fixed continuous nonnegative test by Lebesgue measure. Indeed approximate its square root by a real polynomial and use [(25.1.25)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the). This gives the same domination on fixed intervals by continuous majorization and also for $U'$. Hence the functions $\psi_i$ in [Proposition 25.3.5(iv)](#part-physical-adjoints-at-the-radial-labels-lower-hits-give-bounded-analytic-realizations) can be chosen to approximate $\mathbf1_{\{U'\in I_i\}}$ in second norm for **both** $\mu$ and $\nu_h$, uniformly in $h$, by the same continuous cutoff argument. The conclusions hold in the other direction when used. In particular for every $0\le v(\zeta)\le1$, even moving, at each fixed $k$

<a id="equation-physical-adjoints-at-the-radial-labels-conditional-second-norms-2"></a>

$$
\int v(\zeta)\mathbf1_{\{U'\in I_i\}}d\nu_h
             \le C |I_i|\,\|v\|_{L^2(dm)}+o_k(1).
\tag{25.3.70}
$$

 Replace the indicator by $|\psi_i|^2$ and use [(25.3.69)](#equation-physical-adjoints-at-the-radial-labels-conditional-second-norms) to replace $\psi_i Y_h^{\rm ph}$ by $P_H(\bar h\,\psi_i)$ in squared integrals. Apply Cauchy–Schwarz in $\zeta$ and the fourth norm estimate. The bound follows from $\|\psi_i\|_{4,2}^2=|I_i|+o_k(1)$, since the conditional squared norms of the indicators are exactly $|I_i|$, and the bounded approximants converge in joint second norm.

<a id="part-physical-adjoints-at-the-radial-labels-the-weighted-lower-hit-comparison"></a>

#### (ix) The weighted lower-hit comparison

We claim that with the same slow choices in [Proposition 25.3.5(iv)](#part-physical-adjoints-at-the-radial-labels-lower-hits-give-bounded-analytic-realizations), possibly slowed for the weighted label approximations,

<a id="equation-physical-adjoints-at-the-radial-labels-the-weighted-lower-hit-comparison"></a>

$$
\sup_{h}\|L^--\overline{g_*'}\|_{L^2(\nu_h)}=o(1).
\tag{25.3.71}
$$

 For fixed $k$ first restrict to the primed box $D'=\{U'\in I_i,V'\in I_j\}$. In [(25.3.62)](#equation-physical-adjoints-at-the-radial-labels-lower-hits-give-bounded-analytic-realizations) we may drop $1-Q_b$ from the conditional expectation on this box with error tending to zero in $L^2(\nu_h)$. Indeed the absolute error is at most a constant times

$$
\int P_b(\zeta)|Q_b|\,d\beta_i(b)
            \ \le\ \Re R_{t_i}+o(1),
$$

 where $R_{t_i}=\int P_b Q_b\,d\beta_i(b)$ is the analytic first-coordinate prefix from [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2), and the inequality uses uniform distance to $[0,1]$. At zero no factor is needed. This prefix tends to zero on $\{U'\in I_i\}$ in weighted second norm. In fact multiply it by $\psi_i$, use [(25.3.69)](#equation-physical-adjoints-at-the-radial-labels-conditional-second-norms) on the product and [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2) on $\mu$, then remove $\psi_i$ using its weighted approximation. The same holds for the second factor. This argument estimates the errors after conditional integration and does not assume [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) for an independently reweighted path law.

It remains to compare the unfiltered conditional expectation of the lower values with the target. For the first direction put

$$
v_i(\zeta)=\mathbb E\left[
        \sup_{t\in I_i}\|f(b_{t_i})-f(p_t(\zeta))\|^2
                                      \ \middle|\ \zeta\right] .
$$

 These are bounded by 4. We have

<a id="equation-physical-adjoints-at-the-radial-labels-the-weighted-lower-hit-comparison-2"></a>

$$
\lim_{k\to\infty}\limsup_{\rm tests}
                 \frac1k\sum_i\int v_i\,dm=0.
\tag{25.3.72}
$$

 Indeed the first and last cells cost at most $8/k$. For any other cell and late tests, outside a conditional-hit event of total probability $O(1/M)$ for that cell, $b_{t_i}$ is in the cone of aperture $M$. For **every** $s\in I_i$, both it and all $p_t,\ t\in I_i$, are candidates in [(25.3.57)](#equation-physical-adjoints-at-the-radial-labels-a-deterministic-comparison-on-the-whole) at $(\zeta,s)$ with $\lambda=1/k$. Thus the supremum of squared differences is bounded by four times the supremum there. Average over $s\in I_i$, sum with weights $1/k$, use [(25.3.57)](#equation-physical-adjoints-at-the-radial-labels-a-deterministic-comparison-on-the-whole) at fixed $M$, then increase $M$. The suprema here can use rational levels and endpoints by left continuity of the first radii at positive levels below one, adjoining 1 separately.

On the primed box, conditional Jensen and the slice norms bound the squared discrepancy by $2v_i(\zeta)+2v_j^{\,w}(\omega)$, using only the first term in one direction. Sum out the other label and apply [(25.3.70)](#equation-physical-adjoints-at-the-radial-labels-conditional-second-norms-2) to $v_i/4$ and its counterpart. Since $v_i^2\le4v_i$, Cauchy–Schwarz in $i$ and [(25.3.72)](#equation-physical-adjoints-at-the-radial-labels-the-weighted-lower-hit-comparison-2) give vanishing error in the indicated order. Combining this with the weighted label approximations proves [(25.3.71)](#equation-physical-adjoints-at-the-radial-labels-the-weighted-lower-hit-comparison).

Finally, acting by the adjoints for $h$ on $P_H\bar g$, replace this latter vector by $L^-$ using [(25.3.52)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results) or [(25.3.55)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-4) and [(25.3.53)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-2). Replace $L^-$ by the adjoint row action of $L^+$ on 1, commute through the adjoints for $h$, then replace the adjoint row action by multiplication by $L^-$ on $Y_h^{\rm ph}$. Both replacements cost $o(1)$ in operator norm by uniform near-conjugacy. For the tensor statement the operators are amplified by identities. For the contracted statement the first operation is $(u_\ell)\mapsto\sum_\ell M_{h_\ell}^*u_\ell$, a contraction since it is the adjoint of multiplication by the column $h$. After commutation use the analogous contraction estimate for the error row. Thus the constants are independent of both lengths. The final physical replacement follows from [(25.3.71)](#equation-physical-adjoints-at-the-radial-labels-the-weighted-lower-hit-comparison) in either case by pointwise Euclidean bounds. This proves [(25.3.68)](#equation-physical-adjoints-at-the-radial-labels-multiplication-on-other-projected-vectors). We have not shown this weighted assertion for every ordering that differs on a small set of the original law.

<a id="part-physical-adjoints-at-the-radial-labels-the-weighted-derivative-measure"></a>

#### (x) The weighted derivative measure

For a moving disk algebra row $a$ of arbitrary finite length and norm at most one, let $Z_h$ be the first Wold representative of $Y_h^{\rm ph}$. Then

<a id="equation-physical-adjoints-at-the-radial-labels-the-weighted-derivative-measure"></a>

$$
\int |a(p')|^2\,d\nu_h
    =\int_{\mathbb D} |a(b)|^2 \log(1/|b|^2)
                             \|Z_h'(b)\|^2\,dA_0(b)+o(1).
\tag{25.3.73}
$$

 Indeed use the norm in the tensor version of [(25.3.68)](#equation-physical-adjoints-at-the-radial-labels-multiplication-on-other-projected-vectors) and apply [(36.1.10)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4) to each component of $Y_h^{\rm ph}$. To justify summation, the sum of their squared norms is at most 1 and the sum of their squared row-adjoint errors is at most $\rho^2$, by adjoint commutation, contractivity of the row $h$, and [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). Components with error greater than $\sqrt{\rho}$ times their norm have total squared norm at most $\rho$. Both sides of [(36.1.10)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4) on those components are bounded by this quantity in total, by contraction and Green's identity. On the remaining nonzero components normalize and use the uniform $o(1)$ in [Proposition 36.1.1](normal-actions-at-the-slice-threshold.md#proposition-frequency-projections-on-approximate-null-vectors) for singular unit vectors, then restore their squared norms. One can first enlarge $\rho$ by a positive null sequence if needed. In particular the result also holds for moving cross pairings of two disk rows of matching lengths by polarization. No assertion of total variation convergence of these interior measures is implicit.

<a id="part-physical-adjoints-at-the-radial-labels-limitation"></a>

#### (xi) Limitation

The obstruction for the original row is concrete. By [(25.2.38)](#equation-interior-tests-on-label-rectangles-lower-bounds-at-the-crossing) with a fixed disk inverse bound $K_0$ for the frozen rows, each of $\Omega_k^z(F),\Omega_k^w(F)$ has test liminf at least $K_0^{-2}$ for every fixed grid. For the first direction sum that estimate over boxes, majorize the squared first change by $D_i(F(\cdot,\cdot))^2$ in the first slice norm, sum out $V$ and use uniformity of $U$ given the first path. The second direction is the same. Thus [(25.3.54)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-3) cannot simply be applied to a putative failure row. A remaining test is to find rows with small slice oscillations at the two sampled laws whose two errors in [(25.3.67)](#equation-physical-adjoints-at-the-radial-labels-consequences-2) sum to strictly less than $\delta$, or to control projected rows directly without the slice supremum. Neither step is proved here. The uniform approximation and strict endpoint questions remain open.

<a id="proposition-joint-projections-at-stopped-labels"></a>

### Proposition 25.3.6. Joint projections at stopped labels (conditional)

Assume failure of the uniform inverse bound at fixed length $m$ and gap $\delta$ together with $S_z(m,\delta)\le1$. The scalar joint projection formula holds for sums of products of two moving disk vectors with uniformly bounded Hilbert norms, in arbitrary dimensions. A conditional construction shows why extending the formula to all bounded operator products would require more precise control of the labels. Even a **scalar disk contraction of $zw$** can fail the formula for labels as in [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber) with the indicated choice of mesh.

<a id="part-joint-projections-at-stopped-labels-setting-and-projection-identity"></a>

#### (i) Setting and projection identity

Use the regular simultaneous tests of [Lemma 25.2.5](#lemma-two-stopped-coordinates) and [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center)–[(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2). Thus $A=A(\mathbb D^2)$, the rows $F\in A^{1\times m}$ satisfy $\delta\le |F|\le1$ on the **closed bidisk**, and $\mu$ has strictly positive trigonometric polynomial density against normalized Haar measure and both marginals Haar. The row error $E$ satisfies $\int(F-E)G\,d\mu=0$ for all $G\in A^m$, with conditional second norms tending uniformly to zero in both directions. Write $H=\overline A^{L^2(\mu)}$ and $P$ for its orthogonal projection, also componentwise. In particular

$$
\|PF^*\|_2\le\|E\|_2=o(1).
$$

Use [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by)–[(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label), [(25.1.25)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the)–[(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2) on both axes. Given the physical pair $(\zeta,\omega)$, sample conditionally independent disk Brownian paths from zero given the respective exits, as in [(25.2.30)](#equation-two-stopped-coordinates-the-probability-space-and-four-events). The physical label $U$ is exactly uniform given $\zeta$, hence independent of the entire first path. Likewise $V$ is independent of the second path. Neither independence is assumed for the pair of paths. Let $b_t,c_t$ be the first hits of the two continuous Wold profiles $x,y$ at level $t$, using the initial point for levels at or below the initial profile and the exit at 1. These evaluations are jointly measurable by the first passage construction using the continuous running maximum. The points $b_U,c_V$ need not occur at stopping times. Only deterministic levels are used in stopping arguments.

For a **fixed** equal grid of size $k$, on each label box

$$
D=\{u_-<U\le u_+,\ v_-<V\le v_+\}
$$

 use $a=b_{u_-},\ b=b_{u_+},\ d=c_{v_-},\ c=c_{v_+}$, as in [(25.2.35)](#equation-interior-tests-on-label-rectangles-moving-four-evaluations)–[(25.2.36)](#equation-interior-tests-on-label-rectangles-moving-four-evaluations-2). For a moving algebra row $g$ of arbitrary finite length with $\|g\|_\infty\le1$ write

$$
g_0=g(\zeta,\omega),\quad g_+=g(b,c),\quad g_-=g(a,d),
 \quad g_\circ=g(b_U,c_V),\qquad Y=Pg_0^*.
$$

 The second norm uses the full joint law. Allow any column $L$ given on each box by a measurable function $L_D$ of the two **lower** histories through $a,d$, with pointwise Hilbert norm at most one. Use bounded representatives on the whole history space. Then

<a id="equation-joint-projections-at-stopped-labels-setting-and-projection-identity"></a>

$$
\boxed{\quad
 \|g_+^*-L\|_2^2=\|Y-L\|_2^2+\|g_+^*-Y\|_2^2+o_k(1).
 \quad}
\tag{25.3.74}
$$

 Here $o_k(1)$ tends to zero along the singular tests with $k$ fixed, uniformly in the row, dimension and permitted column. The same conclusion holds with $g_+$ replaced by either $g(b,\omega)$ or $g(\zeta,c)$. For $F$, choosing $L=F_-^*$ gives for every fixed grid

<a id="equation-joint-projections-at-stopped-labels-setting-and-projection-identity-2"></a>

$$
\|F_+-F_-\|_2^2
             =\|F_+\|_2^2+\|F_-\|_2^2+o_k(1)
             \ \ge\ 2\delta^2-o_k(1).
\tag{25.3.75}
$$

 For this last conclusion alone, [(25.2.36)](#equation-interior-tests-on-label-rectangles-moving-four-evaluations-2) with the lower column suffices.

<a id="part-joint-projections-at-stopped-labels-proof-of-the-identity"></a>

#### (ii) Proof of the identity

First the physical conditional mean $\ell=\mathbb E[L\mid\zeta,\omega]$ admits columns $H_L\in A^{\dim L}$ with

<a id="equation-joint-projections-at-stopped-labels-proof-of-the-identity"></a>

$$
\|H_L\|_\infty\le1+o_k(1),\qquad
           \|\ell-H_L\|_2=o_k(1).
\tag{25.3.76}
$$

 The same assertion applies separately to the conjugate. For a single box integrate with respect to the two separate stopped path laws $\lambda,\kappa$ of [(25.2.30)](#equation-two-stopped-coordinates-the-probability-space-and-four-events), denoting the lower histories by $h,h'$. Form the boundary column

$$
T_D=\int L_D(h,h')\,P_a(\zeta)(1-Q_a(\zeta,\omega))\,
                  P_d(\omega)(1-R_d(\zeta,\omega))\,d\lambda(h)d\kappa(h').
$$

 Here $Q_a,R_d$ are the slice filters of [(25.2.31)](#equation-two-stopped-coordinates-the-probability-space-and-four-events-2) chosen uniformly within $o(1)$ of $[0,1]$ as in [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2). At a zero lower level use the entire corresponding factor equal to 1. The products $P_a(1-Q_a),P_d(1-R_d)$ extend to the algebra by cancellation, since $Q_a(a,w)=R_d(z,d)=1$. The nonzero lower hits are in compact subsets of the open disk for each late individual test. Thus the Borel choices give Bochner integrals in the separable algebra, with no common compactness required. The uniform norm of $T_D$ is at most $1+o(1)$ by the two mass-one identities [(25.1.19)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-2).

With both filter complements replaced by 1 the integral is the conditional mean of $L_D$ given the physical pair, by [(25.2.30)](#equation-two-stopped-coordinates-the-probability-space-and-four-events). On $D$ the second-norm difference tends to zero by conditional Jensen. Indeed the two filters approximate the respective prefixes $\mathbf1_{\{U\le u_-\}},\mathbf1_{\{V\le v_-\}}$ in joint second norm by [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) and the comparisons preceding [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2). Each prefix vanishes on the box and the factors are uniformly bounded. The separate laws in this integral are reference laws with the displayed Poisson factors. Unconditional independence of the two histories would generally be false.

To assemble the boxes, take the analytic first-axis prefix approximants $R_{i/k}^{z}$ of [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2) with $R_1^z=1$, and put

$$
W_i^z=R_{i/k}^{z}\prod_{\ell<i}(1-R_{\ell/k}^{z}),\qquad 1\le i\le k.
$$

 They approximate the cell indicators in second norm, sum to 1 and have $\sum_i |W_i^z|\le1+o_k(1)$ uniformly. The last bound follows by moving the finitely many inputs to the real segment, where the weights are nonnegative and sum to 1. Use the analogous $W_j^w$. The sum of $W_i^zW_j^w T_D$ gives [(25.3.76)](#equation-joint-projections-at-stopped-labels-proof-of-the-identity), with all errors independent of dimension.

Next, for any physical $h\in H^{\dim L}$ of second norm at most one,

<a id="equation-joint-projections-at-stopped-labels-proof-of-the-identity-2"></a>

$$
\mathbb E\,g_+h=\mathbb E\,g_0h+o_k(1),\qquad
 \mathbb E\,g_+L=\mathbb E\,g_0L+o_k(1).
\tag{25.3.77}
$$

 For the first assertion take algebra columns and then use density. Apply the last three lines of [(25.2.31)](#equation-two-stopped-coordinates-the-probability-space-and-four-events-2) on each box as in [(25.2.35)](#equation-interior-tests-on-label-rectangles-moving-four-evaluations), with the single and mixed differences of $g$ **multiplied by $h(z,w)$ left at the physical arguments**. In the first direction the scalar test at $(b,d)$ is

$$
\frac{g(z,w)-g(b,w)}{(z-b)/(1-\bar b z)}h(z,w).
$$

 Use the second direction at $(a,c)$ and the mixed difference divided by both Blaschke factors at $(b,c)$. The global second norms are at most $2,2,4$ by divisibility and the original physical marginal. The second assertion uses $L_D$ in place of $h$ on that box, measurable at every required pair of stops. A terminal upper point makes the corresponding difference zero. At lower level zero the event lost by using the initial profile has mass $o(1)$, and bounded row differences and Cauchy–Schwarz suffice. These comparisons give [(25.3.77)](#equation-joint-projections-at-stopped-labels-proof-of-the-identity-2) also for either single upper substitution.

On the whole law $\mathbb E\,g_0 h=\mathbb E\,Y^*h$ by projection. For $L$, [(25.3.76)](#equation-joint-projections-at-stopped-labels-proof-of-the-identity) gives

$$
\mathbb E\,g_0 L=\mathbb E\, g_0 H_L+o_k(1)
       =\mathbb E\,Y^* H_L+o_k(1)=\mathbb E\,Y^* L+o_k(1).
$$

 In particular taking $h=Y$ in [(25.3.77)](#equation-joint-projections-at-stopped-labels-proof-of-the-identity-2) shows that the cross term between $g_+^*-Y$ and $Y-L$ tends to zero. This proves [(25.3.74)](#equation-joint-projections-at-stopped-labels-setting-and-projection-identity). Projection was used only after summing the boxes.

<a id="part-joint-projections-at-stopped-labels-arbitrarily-long-hilbert-vectors-and-bounded-families"></a>

#### (iii) Arbitrarily long Hilbert vectors and bounded families

A sufficient condition for $\|Pg_0^*-g_\circ^*\|_2\to0$ is

<a id="equation-joint-projections-at-stopped-labels-arbitrarily-long-hilbert-vectors-and-bounded"></a>

$$
\lim_{k\to\infty}\limsup_{\rm tests}
       \big(\|g_+-g_-\|_2+\|g_\circ-g_-\|_2\big)=0.
\tag{25.3.78}
$$

 Indeed take $L=g_-^*$ in [(25.3.74)](#equation-joint-projections-at-stopped-labels-setting-and-projection-identity) and use the triangle inequality. Both $g_\circ^*$ and its conjugate then admit physical algebra approximants of supremum norm at most $1+o(1)$ and second-norm error $o(1)$. For this, $g_-^*$ is close to $Y$ in the iterated limit, hence close to its own physical conditional mean by minimality. Apply [(25.3.76)](#equation-joint-projections-at-stopped-labels-proof-of-the-identity) also to its conjugate and choose a slow diagonal. All conclusions apply after rescaling by a common constant.

For any moving disk algebra contraction $v$ taking values in a finite Hilbert space, optional sampling gives

<a id="equation-joint-projections-at-stopped-labels-arbitrarily-long-hilbert-vectors-and-bounded-2"></a>

$$
\mathbb E\|v(b)-v(a)\|^2=
  \frac1k\sum_{i=1}^k
       \mathbb E\|v(b_{i/k})-v(b_{(i-1)/k})\|^2\le\frac1k.
\tag{25.3.79}
$$

 Here $U$ is independent of the entire first path, and the martingale has squared terminal norm at most one in expectation. The bound with $b_U$ in place of $b$ follows by integrating over deterministic levels in each interval and applying the same martingale inequality up to its upper endpoint. The second direction is identical.

Consequently [(25.3.78)](#equation-joint-projections-at-stopped-labels-arbitrarily-long-hilbert-vectors-and-bounded) holds for any bounded algebra output with a fixed modulus of continuity in a fixed number of such disk vectors, on their actual ranges, uniformly over the sequence. Indeed use [(25.3.79)](#equation-joint-projections-at-stopped-labels-arbitrarily-long-hilbert-vectors-and-bounded-2), Chebyshev and boundedness for the exceptional set. For a multilinear contraction of $l$ vectors the two terms in [(25.3.78)](#equation-joint-projections-at-stopped-labels-arbitrarily-long-hilbert-vectors-and-bounded) separately cost at most $l/\sqrt k$ by telescoping. In particular for two disk algebra columns $u,v$ of norm at most one of the same arbitrary finite dimension $d$,

<a id="equation-joint-projections-at-stopped-labels-arbitrarily-long-hilbert-vectors-and-bounded-3"></a>

$$
\boxed{\quad
 \left\|P\overline{\sum_{j=1}^d u_j(\zeta)v_j(\omega)}
         -\overline{\sum_{j=1}^d u_j(b_U)v_j(c_V)}\right\|_2=o(1).
 \quad}
\tag{25.3.80}
$$

 There is no dependence on $d$ or on either degree. The transpose pairing is bilinear. Tensor products into a Hilbert space are also allowed. In the scalar case $d=1$ this gives the product of the two separate stopped actions directly. No multiplication of two merely second-norm approximations is needed.

For moving disk matrix contractions $A$, the assertion on every **fixed input direction per test** follows from [(25.3.79)](#equation-joint-projections-at-stopped-labels-arbitrarily-long-hilbert-vectors-and-bounded-2) applied to the resulting vector, uniformly in the choice of that unit direction. A Hilbert–Schmidt bound allows the whole matrix with that norm. More generally a factor in a bounded product may be tested in operator norm if

$$
\lim_{k\to\infty}\limsup_{\rm tests}
        \frac1k\sum_i\mathbb E
        \|A(b_{i/k})-A(b_{(i-1)/k})\|_{\rm op}^2=0.
$$

 For intermediate deterministic levels the estimate follows by conditional Jensen for the squared operator norm. Telescoping then applies to a fixed number of such factors acting on a Hilbert vector. The output in [(25.3.74)](#equation-joint-projections-at-stopped-labels-setting-and-projection-identity) is still measured in Hilbert norm.

The obstruction from [(25.3.75)](#equation-joint-projections-at-stopped-labels-setting-and-projection-identity-2) is quantitative. For any uniformly bounded approximating rows $g$ satisfying just the first term of [(25.3.78)](#equation-joint-projections-at-stopped-labels-arbitrarily-long-hilbert-vectors-and-bounded), [(25.3.77)](#equation-joint-projections-at-stopped-labels-proof-of-the-identity-2) and [(25.3.76)](#equation-joint-projections-at-stopped-labels-proof-of-the-identity) with the lower $g_-^*$ give $\mathbb E F_+g_+^*\to0$ in the iterated limit. Thus

<a id="equation-joint-projections-at-stopped-labels-arbitrarily-long-hilbert-vectors-and-bounded-4"></a>

$$
\liminf_{\rm tests}\|F-g\|_\infty^2\ \ge\
      \delta^2+\liminf_{k\to\infty}\liminf_{\rm tests}\|g_+\|_2^2.
\tag{25.3.81}
$$

 In particular a common approximation to accuracy strictly below $\delta$ of this type would exclude the assumed failure. Extending the stopped formula itself to arbitrary scalar bidisk contractions would also exclude it, by applying the formula to each of the fixed $m$ entries of $F$.

<a id="part-joint-projections-at-stopped-labels-a-growing-family-with-the-supremum-inside-the-expectation"></a>

#### (iv) A growing family with the supremum inside the expectation

Even on one axis the operator norm inside the second mean poses an obstruction. Use any of the radial Wold constructions of [Proposition 24.4.7(i)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-conditional-statements)–[Proposition 24.4.7(iv)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-identifying-the-physical-labels). For late tests $x(0)=o(1)$ and $x(r)=\sum_l p_l r^{2l}$ with $p_l\ge0,\ \sum_l p_l=1$. For $1/4\le t\le3/4$ let $r_t$ be the unique positive level radius. Then $r_{1/4}\ge1/3$ eventually, by $x(r)\le x(0)+r^2$, and $r_{3/4}<1$.

Conditional on the physical pair, the hit $b_U$ has the law on the circle of radius $r_U$ weighted by $P_{b_U}(\zeta)$ on this interval of labels. This follows by taking the conditional path law for the given exit. Equivalently disintegrate first at deterministic $t$, then use the independence of $U$ and the first path and the dependence of the sampled path on the physical pair only through $\zeta$. Thus

$$
\mathbb E[b_U^n\mid\zeta,\omega]=r_U^{2n}\zeta^n,\qquad
 \operatorname{Var}(b_U^n\mid\zeta,\omega)=r_U^{2n}-r_U^{4n}.
$$

 Take the matrix $A(z)=\operatorname{diag}(z,\ldots,z^D)$, with $D=\lceil1/(-\log r_{3/4})\rceil$. On the indicated event the physical index $n=\lceil1/(-\log r_U)\rceil$ satisfies $e^{-1}/3\le r_U^n\le e^{-1}$. For **every** physical matrix $Y_0$,

<a id="equation-joint-projections-at-stopped-labels-a-growing-family-with-the-supremum"></a>

$$
\mathbb E\|A(b_U)^*-Y_0\|_{\rm op}^2
        \ge \tfrac12(e^{-1}/3)^2(1-e^{-2}).
\tag{25.3.82}
$$

 Use its selected diagonal entry and the conditional variance. This includes the matrix of componentwise projections. It distinguishes the uniform direction estimate in [Proposition 25.3.6(iii)](#part-joint-projections-at-stopped-labels-arbitrarily-long-hilbert-vectors-and-bounded-families) from a pointwise supremum over a growing family.

<a id="part-joint-projections-at-stopped-labels-scalar-and-vector-obstructions-with-the-actual-tie-rule"></a>

#### (v) Scalar and vector obstructions with the actual [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber) tie rule

There exist simultaneous regular tests under the same failure hypothesis and choices of labels as in [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber), with moving algebra contractions $g$ of each of the following forms,

<a id="equation-joint-projections-at-stopped-labels-scalar-and-vector-obstructions-with-the"></a>

$$
\begin{array}{ll}
 \text{(i)} & g(z,w)=f(zw),\qquad f\in A(\mathbb D),\quad \|f\|_\infty\le1,\\
 \text{(ii)} & g(z,w)=u(w)^t A(z)u(w),\\
 \text{(iii)} & g(z,w)^t=B(z)u(w).
 \end{array}
\tag{25.3.83}
$$

 Here $u$ is a disk column contraction, $A,B$ disk matrix contractions in operator norm, $t$ denotes transpose, and the dimensions may grow. In each case

<a id="equation-joint-projections-at-stopped-labels-scalar-and-vector-obstructions-with-the-2"></a>

$$
\|P g_0^*\|_2\longrightarrow0,\qquad
       \liminf\|g_\circ\|_2^2\ge 1/8.
\tag{25.3.84}
$$

 The same tests also allow other choices of these symbols for which

<a id="equation-joint-projections-at-stopped-labels-scalar-and-vector-obstructions-with-the-3"></a>

$$
\|P g_0^*-g_0^*\|_2\to0,\quad \|g_0\|_2\to1,\qquad
               \liminf\|P g_0^*-g_\circ^*\|_2^2\ge1/4.
\tag{25.3.85}
$$

 These are conditional obstructions to the proposed extension for unspecified labels as in [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber). They use the latitude in how slowly the finite lists in [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber) are refined. The rows and laws vary together. No obstruction is claimed for a finer prescription tying each label to the frequencies of a prescribed symbol.

<a id="part-joint-projections-at-stopped-labels-the-test-family"></a>

#### (vi) The test family

Fix an even integer $h$ and take the diagonal mixture of $h$ cells of equal mass as in [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders). In this section limits with $h$ fixed are taken first. We give the modifications to that construction in detail. They keep both marginals Haar in **every** cell and make the two original concentration points visible by a single monomial. We do not require the small centered kernel norm [(24.4.44)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements-3).

Use the initial parents $F_*$, inverse costs $C_*\to\infty$, $\lambda=C_*^{-1}$, and the construction through the end of [Proposition 24.4.7(ii)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-localizing-copies-and-shifting-the-annihilators), at exponent 2 and slack $\gamma=o(\lambda)$. The two lists of centers can be taken identical,

$$
\xi_i=\xi'_i=\exp(\pi\mathrm i(i-1)/h),\qquad
                \gamma_i=\xi_i\xi'_i,\qquad i=1,\ldots,h .
$$

 Thus $\gamma_i$ are the $h$-th roots of unity. Use common lists $1\le l_1<d_1<l_2<\cdots<l_h<d_h$, $d_i/l_{i+1}\to0$, on both axes. At each position choose the common lower bound after both preceding upper bounds, then the two localizing automorphisms, then an upper bound sufficient for both Fejér rotations. Increasing that degree sufficiently preserves the required estimates by concentration of the Fejér kernels. Require also that the rotated points converge in probability to the specified centers by making the localizing parameters and then the rotation errors sufficiently small. The positive uniform admixture at the end of [Proposition 24.4.7(ii)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-localizing-copies-and-shifting-the-annihilators) tends to zero.

Explicitly the resulting row $F_1$ obeys the same closed-bidisk gap and upper bound. The diagonal pairs of polynomial densities $P_i,R_i$, probability and row respectively, have degrees at most $d_i$ in each coordinate. The spectral support of $R_i$ has first or second index strictly above $l_i$, and

$$
\|F_1-R_i/P_i\|_{L^2(P_i dm_2)}\le\lambda+3\gamma/4 .
$$

 Under $P_i dm_2$ the two coordinates tend in probability to $(\xi_i,\xi_i')$. These facts use the localized automorphisms and the modulation in [(24.4.46)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators)–[(24.4.48)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-3), before the auxiliary flattening in [Proposition 24.4.7(iii)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-making-the-errors-conditional-and-the-wold-norms-radial).

For each $i$ approximate $|F_1-R_i/P_i|^2P_i$ uniformly by a trigonometric polynomial $S_i$ with error far below $(\lambda+\gamma)^2-(\lambda+3\gamma/4)^2$, say less than one third of this difference. Take integers $M$, then $T$, large for all these fixed polynomials, and put

$$
\begin{aligned}
    \pi_N(z,w)&=(z^N w,zw^N),\qquad
    \Pi=\pi_M\circ\pi_T=(z^{A_0}w^{B_0},z^{B_0}w^{A_0}),\\
    A_0&=TM+1,\qquad B_0=T+M,\qquad J=A_0+B_0=(M+1)(T+1).
 \end{aligned}
$$

 Set $F=F_1\circ\Pi,\ \rho_i=P_i\circ\Pi,\ V_i=R_i\circ\Pi$ and $D_i=Jd_i,\ L_i=Jl_i$. Endow the physical pair with the average law of the $\rho_i\,dm_2$, retaining the cell index $I$ as an extra random variable. The composition is a surjective torus homomorphism preserving Haar measure. Under cell $i$, $(\zeta\omega)^J\to\gamma_i$ in probability.

To verify the frequency assertions, let $d_*$ bound both degrees of all the old polynomials, including the $S_i$. Choose $2 B_0(d_*+1)<J$ and $D_h<T^2-1$ by taking $M$ and then $T$ sufficiently large. An old nonconstant frequency $(a,b)$ goes to

$$
(Ja+B_0(b-a),\ Jb+B_0(a-b)).
$$

 Each coordinate has absolute value at least $B_0$, using the other term when the corresponding old index vanishes. A positive index above $l_i$ becomes an index above $L_i$. Thus the degree and support assertions of [(24.4.42)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements) hold, and every $\rho_i$ has both marginals Haar. The comparison with $S_i\circ\Pi$ gives [(24.4.43)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2) at bound $\lambda+\gamma$ by integrating in either direction. The mixture is a simultaneous regular test by Jensen and the unshifted annihilation. All powers defining $\Pi$ are positive, preserving the closed-bidisk hypothesis.

We can and do take $T$ large enough that in each cell the conditional distribution function of the normalized argument of either exit, given the other, differs uniformly from the uniform distribution function by $o_h(1)$. Integrating a nonconstant frequency over any initial arc in either direction costs at most $1/(\pi B_0)$. The finite sum of absolute coefficients of $P_i$ was fixed before $T$. For the same reason the joint distribution of the two normalized arguments in each cell tends weakly to uniform product measure, or one may use the conditional distribution estimate and the exact Haar marginal.

<a id="part-joint-projections-at-stopped-labels-radial-profiles-and-the-tie-rule"></a>

#### (vii) Radial profiles and the tie rule

The first Wold profile of the mixture is $x(r)=\sum_{l\ge0}p_l r^{2l}$ with $p_l=\|X_l\|^2,\ \sum p_l=1$, and likewise in the other direction. Indeed the final composition with $\pi_T$ preserves the translations $(z,w)\mapsto(\alpha z,\alpha^{-T}w)$ for $\alpha^{T^2-1}=1$. As in [Proposition 24.4.7(iii)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-making-the-errors-conditional-and-the-wold-norms-radial) the expansion of 1 terminates at degree $D_h<T^2-1$, and the distinct characters make the coefficient vectors orthogonal. The exchanged translations give the second direction.

For $i<h$, write $e_i=\mathbf1_{\{I\le i\}}$. For every $D_i<n\le L_{i+1}$,

<a id="equation-joint-projections-at-stopped-labels-radial-profiles-and-the-tie-rule"></a>

$$
\left\|e_i-\sum_{l<n}z^l X_l\right\|_2=o_h(1),\qquad
                      \sum_{l<n}p_l=i/h+o_h(1).
\tag{25.3.86}
$$

 Here the first identity uses the physical wandering functions and the enlarged space with the cell index. Indeed $e_i\perp z^n H$ by the degree bound. Use the analytic masks $q_n\in z^n A$ of [(24.4.35)](ordered-paths-and-singular-tests.md#equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law), with $z^n(1-q_n)=FJ_n$, range within $o(1)$ of $[0,1]$, and $(\lambda+\gamma)\sup_n\|J_n\|_\infty=o(1)$. These parameters can be taken sufficiently slowly by their uniformity in $n$. The mean of $q_n$ on each early cell vanishes by degree. On every later cell the mean of $1-q_n$ tends to zero by the shifted annihilation and error estimate. Hence $1-q_n=e_i+o_{L^2}(1)$. Projection onto $(z^n H)^\perp$ proves [(25.3.86)](#equation-joint-projections-at-stopped-labels-radial-profiles-and-the-tie-rule), as in [(24.4.50)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-identifying-the-physical-labels). The second direction is identical.

For $i<h$ let

$$
N_i=\lfloor\sqrt{d_i l_{i+1}}\rfloor,\qquad n_i=J N_i.
$$

 Eventually $D_i<n_i<L_{i+1}$, $D_i/n_i,n_i/L_{i+1}\to0$. Splitting the series at $D_i,L_{i+1}$ in [(25.3.86)](#equation-joint-projections-at-stopped-labels-radial-profiles-and-the-tie-rule) yields for every fixed $\alpha>0$

<a id="equation-joint-projections-at-stopped-labels-radial-profiles-and-the-tie-rule-2"></a>

$$
x(\exp(-\alpha/n_i)),\ y(\exp(-\alpha/n_i))
                                  \ \longrightarrow\ i/h .
\tag{25.3.87}
$$

 The low frequencies have multiplier uniformly near 1, the intervening block has vanishing mass and the high frequencies have multiplier uniformly near zero. By monotonicity, for any fixed $\eta>0$, uniformly for $t\le i/h-\eta$ we have $|b_t|^{n_i}\to0$, and uniformly for $t\ge i/h+\eta$ we have $|b_t|^{n_i}\to1$. Use large and small fixed $\alpha$ respectively, and then let $\alpha$ go to the corresponding limit. The same applies to $c_t$.

Use the construction of [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber) on the **coarser list** $2/h,4/h,\ldots,(h-2)/h$, with the stated argument tie rule. At a listed level $t=i/h$, its nested set $C_t$ from [Proposition 25.1.3(iii)](#part-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) differs from $\{I\le i\}$ by $o_h(1)$ in probability on the enlarged law. Here is the check. At the exact radius $r_t$ with $x(r_t)=t$, the sum

$$
\sum_l p_l\,|r_t^{2l}-\mathbf1_{\{l\le D_i\}}|
$$

 is $o_h(1)$. First use radius $\exp(-1/n_i)$ and the three blocks in [(25.3.87)](#equation-joint-projections-at-stopped-labels-radial-profiles-and-the-tie-rule-2). Moving to $r_t$ costs at most $|x(\exp(-1/n_i))-t|$ by monotonicity of every term. As in [Proposition 24.4.7(iv)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-identifying-the-physical-labels), conditional Poisson averaging of the wandering vector at this hit gives $\sum_l r_t^{2l}z^l X_l$. The orthogonality of the shifted terms and [(25.3.86)](#equation-joint-projections-at-stopped-labels-radial-profiles-and-the-tie-rule) identify it with $e_i$ up to vanishing second-norm error. The physical set $C_t$ agrees to vanishing error by [(25.1.20)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by-3) and the rounding and nesting in [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber). Use the same argument for the other coordinate.

Write $\theta$ for normalized argument in $[0,1)$. On either cell $I=2a-1,2a$ the tie rule gives, in probability at fixed $h$,

<a id="equation-joint-projections-at-stopped-labels-radial-profiles-and-the-tie-rule-3"></a>

$$
U=\frac{2a-2}{h}+\frac2h\theta(\omega)+o_h(1),\qquad
     V=\frac{2a-2}{h}+\frac2h\theta(\zeta)+o_h(1).
\tag{25.3.88}
$$

 Indeed the coarse block of index $a$ assigned by the first-coordinate nested sets has symmetric difference of mass $o_h(1)$ with the two indicated cells. Conditional on $\zeta$ that difference has first mean $o_h(1)$, uniformly bounding the error of all its initial-arc masses. The earlier blocks have total conditional mass $(2a-2)/h+o_{L^1}(1)$ by the same comparison and the exact Haar marginal of every cell. The initial-arc masses for the two genuine cells sum to $2\theta/h+o_h(1)$ by [Proposition 25.3.6(vi)](#part-joint-projections-at-stopped-labels-the-test-family). This is precisely the rank in the definition in [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber) of $U$. The calculation for $V$ uses the other marginal. The two displayed arguments have asymptotically independent uniform laws given any fixed cell by [Proposition 25.3.6(vi)](#part-joint-projections-at-stopped-labels-the-test-family). Formula [(25.3.88)](#equation-joint-projections-at-stopped-labels-radial-profiles-and-the-tie-rule-3) does not assert independence of $U,V$ unconditionally.

<a id="part-joint-projections-at-stopped-labels-bounded-symbols"></a>

#### (viii) Bounded symbols

Write $t=(zw)^J$ and define a selector column by

$$
s_i(z,w)=\frac1h\sum_{l=0}^{h-1}(\bar\gamma_i t)^l .
$$

 It satisfies $\sum_i|s_i|^2\le1$ by the discrete Fourier isometry. At the physical sample, $\|s-e_I^{\rm vec}\|_2=o_h(1)$ by [Proposition 25.3.6(vi)](#part-joint-projections-at-stopped-labels-the-test-family), where $e_I^{\rm vec}$ denotes the $I$-th coordinate vector. In particular $P\overline s$ is close to $e_I^{\rm vec}$ in the enlarged space. Indeed $\overline s$ is close to the analytic $s$ there. Along the slow diagonal below we also have

<a id="equation-joint-projections-at-stopped-labels-bounded-symbols"></a>

$$
s(b_U,c_V)=e_I^{\rm vec}+o_{L^2}(1).
\tag{25.3.89}
$$

 To see this, let

$$
u(w)=h^{-1/2}(w^{Jl})_{0\le l<h},\quad
 C(z)=\mathcal D\,\operatorname{diag}(z^{Jl})_{0\le l<h},
 \qquad \mathcal D_{il}=h^{-1/2}\bar\gamma_i^l.
$$

 Then $s=C(z)u(w)$. Although $C$ is an operator contraction, variation in its first argument here is controlled by the Hilbert vector $u(z)$, since

$$
\|(C(z)-C(z'))u(w)\|\le\|u(z)-u(z')\|.
$$

 Variation in the second argument costs at most $\|u(w)-u(w')\|$. Thus [(25.3.78)](#equation-joint-projections-at-stopped-labels-arbitrarily-long-hilbert-vectors-and-bounded) holds on **every** such diagonal by [(25.3.79)](#equation-joint-projections-at-stopped-labels-arbitrarily-long-hilbert-vectors-and-bounded-2), proving [(25.3.89)](#equation-joint-projections-at-stopped-labels-bounded-symbols). The radial version follows as well from [(25.3.54)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-3)–[(25.3.55)](#equation-physical-adjoints-at-the-radial-labels-setting-and-results-4) applied to this selector, using the same slice estimates.

For [(25.3.84)](#equation-joint-projections-at-stopped-labels-scalar-and-vector-obstructions-with-the-2) put $N_h=d_h+1,\ n_h=JN_h$, using the other $N_i,n_i$ from [Proposition 25.3.6(vii)](#part-joint-projections-at-stopped-labels-radial-profiles-and-the-tie-rule). Construct the three symbols in [(25.3.83)](#equation-joint-projections-at-stopped-labels-scalar-and-vector-obstructions-with-the) as

<a id="equation-joint-projections-at-stopped-labels-bounded-symbols-2"></a>

$$
g^{(1)}=\sum_i s_i^2(zw)^{n_i},\qquad
       g^{(2)}=\sum_i s_i^2 z^{n_i},\qquad
       (g^{(3)})^t=\operatorname{diag}(z^{n_i})s .
\tag{25.3.90}
$$

 The first is a disk polynomial in $zw$ of norm at most one on the disk by the selector norm bound. The second uses $A(z)=C(z)^t\operatorname{diag}(z^{n_i})C(z)$ and the third $B(z)=\operatorname{diag}(z^{n_i})C(z)$, both contractive. On the physical law they differ in second norm by $o_h(1)$ from $(\zeta\omega)^{n_I},\ \zeta^{n_I},\ e_I^{\rm vec}\zeta^{n_I}$ respectively, with orientations understood. Each of these idealized rows integrates to zero against **all** algebra columns by $n_i>D_i$ in the first direction of the corresponding cell. The second-norm error on the enlarged law controls the supremum over columns of physical second norm one by Cauchy–Schwarz. This proves the projection assertion of [(25.3.84)](#equation-joint-projections-at-stopped-labels-scalar-and-vector-obstructions-with-the-2).

On an odd cell $I=i=2a-1$, consider

$$
U>i/h+\eta,\qquad V>i/h+\eta .
$$

 For $0<\eta<1/h$, the probability conditional on this cell tends to $(1/2-h\eta/2)^2$ by [(25.3.88)](#equation-joint-projections-at-stopped-labels-radial-profiles-and-the-tie-rule-3). On this event both powers $|b_U|^{n_i},|c_V|^{n_i}$ tend uniformly to one by [(25.3.87)](#equation-joint-projections-at-stopped-labels-radial-profiles-and-the-tie-rule-2). By [(25.3.89)](#equation-joint-projections-at-stopped-labels-bounded-symbols) the measured norms of the three symbols differ by vanishing second mean along the diagonal from the norms obtained by keeping only the selected monomial. For either scalar sum this uses $\sum_i|s_i^2-(e_I^{\rm vec})_i^2|\le2\|s-e_I^{\rm vec}\|$. Summing over the odd cells gives the lower bound $1/8$ in [(25.3.84)](#equation-joint-projections-at-stopped-labels-scalar-and-vector-obstructions-with-the-2) by taking $h\eta\to0$.

For [(25.3.85)](#equation-joint-projections-at-stopped-labels-scalar-and-vector-obstructions-with-the-3) in [(25.3.90)](#equation-joint-projections-at-stopped-labels-bounded-symbols-2) replace every $n_i$ by $m_i=n_{i-1}$ for $i\ge2$, and put $m_1=0$. All norm and factorization assertions are unchanged. On cell $i$ with $i\ge2$, the mask $q_{m_i}$ from [(25.3.86)](#equation-joint-projections-at-stopped-labels-radial-profiles-and-the-tie-rule) tends to one in second norm on that cell, and so does its second-direction counterpart $q'_{m_i}$, since $m_i\le L_i$. Define $q_0=q'_0=1$. The physical conjugates of the idealized monomials on cell $i$ are therefore approximated by the algebra functions

$$
z^{-m_i}q_{m_i},\qquad
                   z^{-m_i}q_{m_i}\, w^{-m_i}q'_{m_i}
$$

 as appropriate. Divisibility makes these analytic and their norms are uniformly bounded. Multiply the respective functions by $s_i$ and sum for the scalar outputs, or use them as the $i$-th entries after multiplication by $s_i$ for the vector output. At fixed $h$ these algebra approximants converge in second mean to the physical conjugates by the selector estimates. This proves the two physical assertions in [(25.3.85)](#equation-joint-projections-at-stopped-labels-scalar-and-vector-obstructions-with-the-3). On even cells $I=i=2a$, the event $U<(i-1)/h-\eta$ has limiting conditional probability $1/2-h\eta/2$. There $|b_U|^{m_i}$ tends uniformly to zero by [(25.3.87)](#equation-joint-projections-at-stopped-labels-radial-profiles-and-the-tie-rule-2). This suffices even for the mixed monomial. The selected physical monomials have modulus one, so [(25.3.89)](#equation-joint-projections-at-stopped-labels-bounded-symbols) and the physical assertions give squared discrepancy at least $1/4$ in the limit.

For the precise diagonal take $h=2j!$ with $j\to\infty$, and $\eta=1/h^2$ in the two event estimates. The coarse lists in [Proposition 25.3.6(vii)](#part-joint-projections-at-stopped-labels-radial-profiles-and-the-tie-rule) are nested and include every fixed rational level eventually, hence can be successive initial segments of a rational enumeration in [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber). For each $h$ take the test index sufficiently far out for the finitely many comparisons in [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber) on that list, the concentration and frequency estimates, the physical approximations in both constructions, and the event probabilities and power bounds above, all with summed errors tending to zero. This ensures [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) at every fixed rational on the diagonal. Equations [(25.3.74)](#equation-joint-projections-at-stopped-labels-setting-and-projection-identity)–[(25.3.80)](#equation-joint-projections-at-stopped-labels-arbitrarily-long-hilbert-vectors-and-bounded-3) therefore apply to that sequence by taking their own fixed grid $k$ **after** the diagonal is defined. In particular the selector comparison [(25.3.89)](#equation-joint-projections-at-stopped-labels-bounded-symbols) does not apply a fixed-grid error estimate at $k=h$. Replacing $b_U,c_V$ by their radial counterparts in [Proposition 25.3.5](#proposition-physical-adjoints-at-the-radial-labels) gives [(25.3.84)](#equation-joint-projections-at-stopped-labels-scalar-and-vector-obstructions-with-the-2)–[(25.3.85)](#equation-joint-projections-at-stopped-labels-scalar-and-vector-obstructions-with-the-3) verbatim, since [(25.3.87)](#equation-joint-projections-at-stopped-labels-radial-profiles-and-the-tie-rule-2) concerns radii and the selector admits the radial comparison.

<a id="part-joint-projections-at-stopped-labels-scope-and-remaining-question"></a>

#### (ix) Scope and remaining question

The first identity of [(25.3.77)](#equation-joint-projections-at-stopped-labels-proof-of-the-identity-2) and the lower-hit integral in [(25.3.76)](#equation-joint-projections-at-stopped-labels-proof-of-the-identity) agree with the independent arguments of [(25.3.60)](#equation-physical-adjoints-at-the-radial-labels-upper-hits-identify-the-projected-functional-2)–[(25.3.63)](#equation-physical-adjoints-at-the-radial-labels-lower-hits-give-bounded-analytic-realizations-2). Here allowing arbitrary lower histories and testing the cross term gives [(25.3.74)](#equation-joint-projections-at-stopped-labels-setting-and-projection-identity) with the actual joint second norms. Condition [(25.3.78)](#equation-joint-projections-at-stopped-labels-arbitrarily-long-hilbert-vectors-and-bounded) only tests actual endpoint and intermediate increments, with no supremum over the unobserved variable. [Proposition 25.3.5](#proposition-physical-adjoints-at-the-radial-labels) also gives the radial version and, for its special rearranged labels, the multiplication rule [(25.3.68)](#equation-physical-adjoints-at-the-radial-labels-multiplication-on-other-projected-vectors). The examples above use the original argument tie rule. They do not refute [(25.3.68)](#equation-physical-adjoints-at-the-radial-labels-multiplication-on-other-projected-vectors) or any assertion for all finer choices.

The normality of moving disk functions of monomials in [(36.2.17)](normal-actions-at-the-slice-threshold.md#equation-moving-monomial-actions-and-delayed-slices-application-at-unchanged-gap) does not identify their physical action with evaluation at the product of the two independently chosen coordinate hits. Likewise [(9.5.52)](curves-graphs-and-singular-inner-functions.md#equation-an-auxiliary-row-on-large-product-disks-form-of-approximation)–[(9.5.59)](curves-graphs-and-singular-inner-functions.md#equation-an-auxiliary-row-on-large-product-disks-the-two-sharp-inequalities) concerns lower bounds on adjoint norms in terms of large product disks. The symbols in [(25.3.84)](#equation-joint-projections-at-stopped-labels-scalar-and-vector-obstructions-with-the-2) have no uniform positive gap. The conditional examples exploit an unresolved order **within** each small label interval, even though every fixed prefix comparison holds.

One possibility is to choose the order inside each such interval by simultaneous comparison against delayed masks at the actual symbol frequencies, and ask for one choice valid for all moving disk contractions of $zw$. The need for such a comparison cannot be discharged by [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) at fixed rational levels alone. No assertion of existence of a failure sequence, a strict endpoint estimate or a solution of the full corona problem follows.

<a id="proposition-a-change-of-the-uniform-error-at-depth-two"></a>

### Proposition 25.3.7. A change of the uniform error at depth two (conditional)

Assume hypothetical failure alone. In the setting of [Proposition 25.3.3](#proposition-arbitrarily-many-earlier-samples-at-a-winning-edge) the uniform obstruction for arbitrarily many earlier terminal leaves can disappear upon adding **one** earlier child per leaf. All comparisons still favor the edges toward the root. The number of branches grows with the input.

<a id="part-a-change-of-the-uniform-error-statement"></a>

#### (i) Statement

Use normalized Haar probabilities, Euclidean norms and the regular marked cells of [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders). Start with any sequence of algebra rows $F_*$ of fixed length $m$, $\delta\le |F_*|\le1$ on the **closed bidisk**, with infimum algebra inverse cost $1/\lambda\to\infty$. We make additional choices in [Proposition 25.3.2](#proposition-division-on-the-marked-graphs-without-the-endpoint-assumption) and [Proposition 25.3.3](#proposition-arbitrarily-many-earlier-samples-at-a-winning-edge). Take $k=2$. The composed row $F$ retains the same bounds and has cost $(1+o(1))/\lambda$. Denote the final probability cells by $\rho_{ij}$, both marginals Haar. Use

- the tested edge $(z,w)$ of cell $(2,2)$,

- any number $h$ of independent branches with intermediate variables $v_a$ and first edges $(z,v_a)$ of cell $(1,2)$,

- in the depth-two case one terminal vertex $t_a$ per branch and edge $(t_a,v_a)$ of cell $(2,1)$.

In each case use the product of the cell densities at the indicated pairs. It is a probability by removing leaves. Use $d_h^{(i)}(K)$ for the infimum of the **integrated squared error** $|1-F(z,w)G|^2$ over columns $G$ in the algebra of all vertex variables with **ambient uniform** norm at most $K$, at depth $i=1,2$. Then for each fixed $K<\infty$,

<a id="equation-a-change-of-the-uniform-error-at-statement"></a>

$$
\inf_{h\ge1}d_h^{(1)}(K)\longrightarrow 1 ,
    \qquad
      \inf_{h\ge1}d_h^{(2)}(C)\longrightarrow 0,
\tag{25.3.91}
$$

 where $C=C(m,\delta)\ge1$ is the bound with slack for genuine frozen disk inverses in [Proposition 25.3.2](#proposition-division-on-the-marked-graphs-without-the-endpoint-assumption). The same construction retains [(25.3.17)](#equation-arbitrarily-many-earlier-samples-at-a-winning-statement-and-order-of-the-choices) for **all** earlier terminal marks and mixtures in both orientations. At depth two, every fixed $h$ still gives $d_h^{(2)}(K)\to1$ by [Proposition 24.5.2](ordered-paths-and-singular-tests.md#proposition-shared-circle-variables-on-simple-graphs), or by degree counting. Indeed if $hD_1\le L_2$ all additional factors have at most this much total negative allowance in $z$ and none in $w$. The support assertion [(24.4.42)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements) permits replacement of $F$ by its cell error in the integral of $FG$, which is then $O(\lambda K)$.

Unlike [Proposition 24.5.6](ordered-paths-and-singular-tests.md#proposition-chains-of-transfers-on-simple-graphs), we do not modify the law by additional mixed frequencies. We use the small opposite-coordinate degrees in the original dispersion. The upper construction actually recovers a character $\bar z^{qTM}$ by an analytic algebra function of uniform norm at most one on the whole torus. The character supplies the pole allowance of a Laurent inverse.

<a id="part-a-change-of-the-uniform-error-changes-in-the-order-of-the-scales"></a>

#### (ii) Changes in the order of the scales

Use the notation and construction of [Proposition 25.3.3(v)](#part-arbitrarily-many-earlier-samples-at-a-simultaneous-choices-before-dispersion)–[Proposition 25.3.3(viii)](#part-arbitrarily-many-earlier-samples-at-a-the-annuli-after-the-two-substitutions), including [(25.3.26)](#equation-arbitrarily-many-earlier-samples-at-a-winning-degrees-and-concentration)–[(25.3.33)](#equation-arbitrarily-many-earlier-samples-at-a-winning-the-annuli-after-the-two-substitutions-2). In particular the inputs, grid, exponents, accuracy goals including the relative error in [(24.4.43)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2), old peaks, constants for the angular and concentration estimates, and a small admixture weight $0<\alpha<1/2$ are fixed first. For each such fixed list choose an integer $l_1$ as large as necessary. Use

<a id="equation-a-change-of-the-uniform-error-at-changes-in-the-order-of-the"></a>

$$
\begin{gathered}
    l_2=l_1^4,\qquad q=l_2^4,\qquad h=q^3,\\
     l'_1=q^{30},\qquad l'_2=(l'_1)^4 .
 \end{gathered}
\tag{25.3.92}
$$

 Use $q$ as a virtual next first shift after the last cell. In particular the angular estimate of [(25.3.12)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in-2) for mark 2 has $\kappa_2=a_4/l_2$ and $q\kappa_2\to\infty$, with $a_4>0$ fixed for this input list. This uses only the same continuity of the last inverse automorphism and the small off-arc terms as for mark 1. We retain the corresponding bounds after the two substitutions by increasing $M,T$ as in [Proposition 25.3.2](#proposition-division-on-the-marked-graphs-without-the-endpoint-assumption).

First and second degrees are given by [(25.3.26)](#equation-arbitrarily-many-earlier-samples-at-a-winning-degrees-and-concentration) with their respective lists. In the first axis keep [(25.3.27)](#equation-arbitrarily-many-earlier-samples-at-a-winning-degrees-and-concentration-2) unchanged. In the second axis use the same prescription at the primed scales except that **only for the cell $(2,1)$** replace $\alpha$ by $\alpha q^{-10}$. This is possible because the convolution of the probability and its row measure is chosen separately per cell, with identical convolution on both in that cell. The maps giving $F$ are common. The change can only reduce the discarded admixture in the old bounds on rotation error. All concentration, variation, and [(24.4.48)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-3) requirements of [Proposition 25.3.3(vi)](#part-arbitrarily-many-earlier-samples-at-a-degrees-and-concentration) are retained. In particular the estimates only improve as regards the discarded probability. Write $P_{ij}$ for these old probability densities. We have

<a id="equation-a-change-of-the-uniform-error-at-changes-in-the-order-of-the-2"></a>

$$
\left|c\right|\ge3/4,\qquad
 c=\int u P_{12}(u,v)\,dm_2,\qquad
     \int |v-\xi'_1|^2 P_{21}(u,v)\,dm_2=o(q^{-6}) .
\tag{25.3.93}
$$

 Here the second estimate needs a check beyond fixed-input concentration.

Indeed the first assertion follows already by the old concentration at $\xi_1$. For the second choose the rotation in the automorphism of the second input as in [Proposition 25.3.3(vi)](#part-arbitrarily-many-earlier-samples-at-a-degrees-and-concentration) but also require mean squared distance from its center at the first primed mark at most $8\tau'_1$, where $\tau'_1=a_2/l'_1$. Averaging in the rotation gives mean $2\tau'_1$ by the disk mean value formula. The exceptional set of rotations violating the new request has measure at most $1/4$. The probability request on the small denominator in [Proposition 25.3.3(vi)](#part-arbitrarily-many-earlier-samples-at-a-degrees-and-concentration) can fail on a set of rotations of measure less than $1/4$, by averaging and choosing $a_0$ sufficiently small before fixing the other constants. Choose a rotation after $l_1$ subject to both requests. The derivative bound and all other constants there are uniform in this choice. The squared displacement of a point under the main Fejér rotation has mean $2/2^{H'_1}$ by its first Fourier coefficient. The small admixture contributes at most $4\alpha q^{-10}$. This proves [(25.3.93)](#equation-a-change-of-the-uniform-error-at-changes-in-the-order-of-the-2), with an upper bound $O(q^{-30}+q^{-10})$ at fixed input. We take $l_1$ large enough that the estimates after multiplication by $q^6$ tend to zero on the diagonal.

For clarity, [(25.3.17)](#equation-arbitrarily-many-earlier-samples-at-a-winning-statement-and-order-of-the-choices) survives these choices. In a cell use $A_0$ in [(25.3.28)](#equation-arbitrarily-many-earlier-samples-at-a-winning-an-estimate-for-one-side-of)–[(25.3.30)](#equation-arbitrarily-many-earlier-samples-at-a-winning-an-estimate-for-one-side-of-3) equal to the maximum of $(H+1)/\alpha_{\rm used}$ over its two convolution factors. At fixed input this is $O(\log l_1)$ except at $(2,1)$, where it is $O(q^{10}\log l_1)$. Only cells of **first** index 1 can be earlier at a first vertex. For these [(25.3.31)](#equation-arbitrarily-many-earlier-samples-at-a-winning-an-estimate-for-one-side-of-4) has lower bound a positive fixed-input constant times $l_1^2/(\log l_1)^2$. At a second vertex the earlier cells have second index 1. Even the worse [(25.3.31)](#equation-arbitrarily-many-earlier-samples-at-a-winning-an-estimate-for-one-side-of-4) lower bound there is a positive fixed-input constant times

$$
(l'_1)^2/(q^{20}(\log l_1)^2).
$$

 Both tend to infinity. Take common annulus widths given by the smaller of the admissible widths for the relevant cells in each orientation. Since the accuracy in [(25.3.33)](#equation-arbitrarily-many-earlier-samples-at-a-winning-the-annuli-after-the-two-substitutions-2) is chosen after all these scales, every positivity request on the annuli can be imposed as in [Proposition 25.3.3(viii)](#part-arbitrarily-many-earlier-samples-at-a-the-annuli-after-the-two-substitutions). The two exponents can exceed any required multiple of $\log(1/\lambda)$. This proves [(25.3.34)](#equation-arbitrarily-many-earlier-samples-at-a-winning-a-winning-edge-with-no-restriction)–[(25.3.35)](#equation-arbitrarily-many-earlier-samples-at-a-winning-a-winning-edge-with-no-restriction-2) for the same laws, hence the first conclusion in [(25.3.91)](#equation-a-change-of-the-uniform-error-at-statement). The worse admissible first annulus for the exceptional cell is never used there. A common bound on all the factors at the start of the argument would lose this point.

<a id="part-a-change-of-the-uniform-error-a-statistic-of-the-intermediate-vertices"></a>

#### (iii) A statistic of the intermediate vertices

Write $x=z^T v,\ y=zv^T$ on an intermediate edge, and

$$
X=x^M y^J D(x,y),\qquad Y=x^J y^M D(x,y)^{H_0}
$$

 for the substitution of [Proposition 24.4.7(iii)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-making-the-errors-conditional-and-the-wold-norms-radial), using $H_0$ for its auxiliary slope. Include $uP_{12}(u,v)$ and $|v-\xi'_1|^2P_{21}(u,v)$ in the finite list for the bracket construction. All comparisons with these compositions can be required at any **absolute** accuracy after the old choices, before $J,M,T$. The constant term is retained, and every nonconstant bracket frequency has both components nonzero. Therefore

<a id="equation-a-change-of-the-uniform-error-at-a-statistic-of-the-intermediate-vertices"></a>

$$
\sup_z\left|\int X(z,v)\rho_{12}(z,v)\,dm(v)-c\right|\le q^{-3},
 \qquad
         \int |Y(t,v)-\xi'_1|^2\rho_{21}(t,v)\,dm_2=o(q^{-6}).
\tag{25.3.94}
$$

 For example, in the first assertion first compare $\rho_{12}$ uniformly to $P_{12}(X,Y)$, then compare $X P_{12}(X,Y)$ uniformly to its bracket, whose integral in $v$ is $c$ for every $z$. The second uses [(25.3.93)](#equation-a-change-of-the-uniform-error-at-changes-in-the-order-of-the-2) and the same argument with required additive error at most $q^{-8}$. All minima, maxima and old coefficient sums are known before these requirements, and we may retain all earlier line estimates.

Use an analytic polynomial $D_0$ of bidisk norm at most one uniformly within $q^{-3}$ of $D$, available by the algebra property and rescaling. Set

$$
\Theta(z,v)=v^M y^J D_0(x,y),\qquad
   A=\frac1h\sum_{a=1}^h\Theta(z,v_a).
$$

 Thus $z^{TM}\Theta$ approximates $X$. On the branch law, conditionally on $z$, the $v_a$ are independent with density $\rho_{12}(z,\cdot)$. Both $\Theta$ and $A$ have modulus at most one on the torus. By [(25.3.94)](#equation-a-change-of-the-uniform-error-at-a-statistic-of-the-intermediate-vertices) and conditional variance,

<a id="equation-a-change-of-the-uniform-error-at-a-statistic-of-the-intermediate-vertices-2"></a>

$$
\|A-c\bar z^{TM}\|_2\le h^{-1/2}+2q^{-3}.
\tag{25.3.95}
$$

 If $d_0$ bounds both degrees of $D_0$, the degrees of $\Theta$ are at most

<a id="equation-a-change-of-the-uniform-error-at-a-statistic-of-the-intermediate-vertices-3"></a>

$$
J+(T+1)d_0,\qquad M+TJ+(T+1)d_0
\tag{25.3.96}
$$

 in the first and second arguments, respectively. Each divided by $TM$ is arbitrarily small by taking $M$ and then $T$ large. The degree $d_0$ is known before either operation.

<a id="part-a-change-of-the-uniform-error-recovering-the-character-with-ambient-norm-one"></a>

#### (iv) Recovering the character with ambient norm one

On the closed disk use the continuous function

$$
\Psi(a)=\left(\frac{\bar c}{|c|}
                      \frac{a}{\max(1/2,|a|)}\right)^{q+1}.
$$

 It has modulus at most one and Lipschitz constant at most $4(q+1)$ by the triangle inequality and the power difference formula. Approximate it uniformly within $q^{-1}$ by a polynomial $P(a,\bar a)$ bounded by one on that disk, by real polynomial approximation and rescaling. Let $d$ bound its degree. This uses only $q,c$, so $d$ can be fixed before the dispersion. Consequently [(25.3.92)](#equation-a-change-of-the-uniform-error-at-changes-in-the-order-of-the) and [(25.3.95)](#equation-a-change-of-the-uniform-error-at-a-statistic-of-the-intermediate-vertices-2) give

$$
\|P(A,\bar A)-\bar z^{(q+1)TM}\|_2=o(1).
$$

 Take $M,T$ large enough that **both** bounds in [(25.3.96)](#equation-a-change-of-the-uniform-error-at-a-statistic-of-the-intermediate-vertices-3) multiplied by $d$ are less than $TM$, in addition to every other requirement. Form the torus function

<a id="equation-a-change-of-the-uniform-error-at-recovering-the-character-with-ambient-norm"></a>

$$
H=z^{TM}P(A,\bar A)
                      \prod_{a=1}^h \bar\xi'_1 Y(t_a,v_a).
\tag{25.3.97}
$$

 The conjugate term in $P$ uses at most $d$ copies of conjugated monomials from $\Theta$. At $z$ the negative allowance is absorbed by the first factor, and at every $v_a$ it is absorbed by $Y(t_a,v_a)\in v_a^{TM} A$. There are no negative powers at the $t_a$. Hence $H$ is an algebra function, uniformly bounded by one on the full torus. Each last edge has exactly its own cell marginal by the tree law. The product in [(25.3.97)](#equation-a-change-of-the-uniform-error-at-recovering-the-character-with-ambient-norm) differs from one in second norm by at most the sum of the $h=q^3$ individual errors of size $o(q^{-3})$ in [(25.3.94)](#equation-a-change-of-the-uniform-error-at-a-statistic-of-the-intermediate-vertices). Thus

<a id="equation-a-change-of-the-uniform-error-at-recovering-the-character-with-ambient-norm-2"></a>

$$
\|H-\bar z^{qTM}\|_2=o(1)
\tag{25.3.98}
$$

 as claimed. We keep both the normalization by $c$ and the conjugate variables of the statistic. Raising the unnormalized mean to the power $q$ can lose nearly all its magnitude. Replacing every occurrence of $\bar A$ separately by an approximation would also require a bound on the polynomial coefficients. Multiplication by the whole product in [(25.3.97)](#equation-a-change-of-the-uniform-error-at-recovering-the-character-with-ambient-norm) avoids this loss.

<a id="part-a-change-of-the-uniform-error-division-and-limitations"></a>

#### (v) Division and limitations

Take the Fejér mean $R\in z^{-qTM}A^m$ in [(25.3.13)](#equation-division-on-the-marked-graphs-without-the-a-column-for-a-loss), using the virtual next mark $q$ in [(25.3.92)](#equation-a-change-of-the-uniform-error-at-changes-in-the-order-of-the). Explicitly use a piecewise constant field of frozen disk inverses in $w$ of norm at most $C$ giving error $o(1)$ by continuity. In its convolution, on the arc event in [(25.3.12)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in-2) at mark 2 the local variation is $o(1)$ and the kernel mass outside the local interval of angular radius $\kappa_2/(TM)$ is $O(1/(q\kappa_2))$. The exceptional probability tends to zero. Thus $\|R\|_\infty\le C$ and $\|1-FR\|_{L^2(\rho_{22})}=o(1)$. Use the **analytic** column

$$
G=H\,(z^{qTM}R).
$$

 Its ambient norm is at most $C$. Since $z^{qTM} H$ is within $o(1)$ of one in the full second norm by [(25.3.98)](#equation-a-change-of-the-uniform-error-at-recovering-the-character-with-ambient-norm-2), its pairing with the tested row is within $o(1)$ of one. This proves the second conclusion of [(25.3.91)](#equation-a-change-of-the-uniform-error-at-statement). All degree and accuracy choices are made separately at each input, with the growing count fixed before dispersion. An arbitrarily fine polynomial approximation of the last factors in [(25.3.97)](#equation-a-change-of-the-uniform-error-at-recovering-the-character-with-ambient-norm), retaining their delays, is possible if polynomial columns are wanted.

The proof gives a reason why extending the positive-moment annulus from [Proposition 25.3.3](#proposition-arbitrarily-many-earlier-samples-at-a-winning-edge) through another level is problematic. If the conditional averages of all bounded analytic tests of one whole branch given $z$ extended by probabilities to a common annulus with $r^{qTM}=o(1)$, independent branches could be integrated there at norm one. The Laurent coefficient of index $-qTM$ of the average of [(25.3.97)](#equation-a-change-of-the-uniform-error-at-recovering-the-character-with-ambient-norm) would be at most $r^{qTM}$ by the inner-circle estimate of [(25.3.25)](#equation-arbitrarily-many-earlier-samples-at-a-winning-a-bound-independent-of-the-number-4). It tends to one by [(25.3.98)](#equation-a-change-of-the-uniform-error-at-recovering-the-character-with-ambient-norm-2). In this argument the probability extension must represent the analytically continued conditional moments of **all analytic monomials in a branch**. A bound on the original terminal kernel alone is insufficient.

The comparison is for marked laws. No identification of a growing intersection of physical order events is used. The number $h$ is far beyond the range of the fixed-graph lower bound. There is no analytic operation here for removing the extra variables and maintaining the division estimate. A further test is to bound the minimum number of branches needed for a fixed gain, between the degree lower obstruction $hD_1\le L_2$ and the sampling construction [(25.3.92)](#equation-a-change-of-the-uniform-error-at-changes-in-the-order-of-the). The unrestricted estimate and strictness remain unresolved.

<a id="proposition-counts-of-earlier-samples-for-different-norm-budgets"></a>

### Proposition 25.3.8. Counts of earlier samples for different norm budgets (conditional)

The annulus estimates and the analytic product below do not require failure. Their application at separated cell laws is conditional on failure alone, as in [Proposition 25.3.3](#proposition-arbitrarily-many-earlier-samples-at-a-winning-edge) and [Proposition 25.3.7](#proposition-a-change-of-the-uniform-error-at-depth-two). We obtain matching logarithmic exponents for the minimum number of branches, including when the norm exponent varies with the input.

<a id="part-counts-of-earlier-samples-for-different-conclusions"></a>

#### (i) Conclusions

Take the two-level marked laws of [Proposition 25.3.7](#proposition-a-change-of-the-uniform-error-at-depth-two) with the additional choices below. In particular the original algebra row has fixed length $m$ and $\delta\le |F_*|\le1$ throughout the **closed bidisk**, and inverse cost $1/\lambda\to\infty$. Its composition $F$ retains these bounds and cost up to relative $o(1)$. Use normalized Haar probabilities and Euclidean norms. The central edge has first shift allowance $L=L_2=TM l_2$. Each intermediate edge has first degree bound $D=D_1=TM(d_1+2)$ in its probability density. Put

$$
R=L/D=l_2/(d_1+2)\longrightarrow\infty .
$$

 For each $2\le p<\infty$ use the $L^p$ column budget on the **whole** tree law. For $p=\infty$ use the ambient uniform budget. Write $H_j(p)$ for the least positive branch count allowing integrated squared error at most $1/2$ with a column in the full graph algebra of budget $K=2C$ at depth $j=1,2$, or infinity if there is none. Here $C\ge1$ depends only on $m,\delta$ and bounds actual frozen disk inverses as in [Proposition 25.3.7](#proposition-a-change-of-the-uniform-error-at-depth-two). At depth one only the intermediate edges are attached. At depth two each has one terminal child. All marks favor the parent at the corresponding vertex.

For sufficiently late inputs we have

<a id="equation-counts-of-earlier-samples-for-different-norm-conclusions"></a>

$$
\begin{aligned}
      &c_0 pR\le H_1(p)\le pR^{1+o(1)}
                   &&(2\le p<\infty),\qquad H_1(\infty)=\infty,\\
      &c_0\min(pR,R^2)\le H_2(p)
                     \le \min(pR,R^2)R^{o(1)}
                   &&(2\le p\le\infty).
 \end{aligned}
\tag{25.3.99}
$$

 Use the usual infinite product convention here. The $o(1)$'s are independent of $p$, even for arbitrary finite $p$ chosen after the individual input. In particular depth two has exponent $1+\min(\alpha,1)$ in $R$ when $\log p/\log R\to\alpha\in[0,\infty]$. The upper constructions attain error tending to zero. For any smaller fixed positive target below one and any fixed budget at least $2C$ the same conclusions hold, with a possible change of the positive lower constant $c_0$. No assertion of a matching leading constant is made.

<a id="part-counts-of-earlier-samples-for-different-a-weighted-contour-estimate"></a>

#### (ii) A weighted contour estimate

Use the following general form, with positive continuous densities. The central probability $\rho(z,w)$ has first marginal Haar and

<a id="equation-counts-of-earlier-samples-for-different-norm-a-weighted-contour-estimate"></a>

$$
F\rho=V+E\rho,\qquad
   \operatorname{supp}\widehat V\subset\{(a,b):a>L\ \text{or}\ b>0\},
       \qquad \sup_z\left(\int |E|^2\rho\,dm(w)\right)^{1/2}
                   \le\epsilon,
\tag{25.3.100}
$$

 where $V$ is a row trigonometric polynomial and $|F|\le1$. Conditional on $z$ take $h$ independent branches with variables $x_a$, any fixed number of circle variables per branch. Their densities $B_a(z,x_a)$ are of degree at most $D$ in $z$, real positive on the torus, integrating to one in $x_a$ for every $z$. Write $B=\prod_a B_a$, and $\Pi$ for the full law with density $\rho B$.

Take $L,D$ to be positive integers. Fix $s>0,\ r=e^{-s}$, and suppose $Q_a(z,x_a)$ can replace $B_a(rz,x_a)$ in every analytic moment in $x_a$ for each boundary $z$, including the constant. Here $B_a(rz,x_a)$ denotes the Laurent continuation. For $p'=p/(p-1)$, with $p'=1$ at infinity, set

$$
A_a=\sup_z\left\|Q_a(z,\cdot)/B_a(z,\cdot)
                             \right\|_{L^{p'}(B_a(z,\cdot))}.
$$

 Then for every algebra column,

<a id="equation-counts-of-earlier-samples-for-different-norm-a-weighted-contour-estimate-2"></a>

$$
\left|\mathbb E_\Pi FG\right|\le
 \left(\epsilon+(1+\epsilon)e^{-s(L-hD/p)}
                            \prod_{a=1}^h A_a\right)\|G\|_{L^p(\Pi)} .
\tag{25.3.101}
$$

Indeed first take a polynomial column. Integrate in the central variable $w$ **before** moving the contour, putting

$$
U(z,x)=\int V(z,w)G(z,w,x)\,dm(w).
$$

 This is an analytic polynomial divisible by $z^L$, by [(25.3.100)](#equation-counts-of-earlier-samples-for-different-norm-a-weighted-contour-estimate), and $\|U\|_{L^p(B)}\le(1+\epsilon)\|G\|_{L^p(\Pi)}$ by conditional Cauchy–Schwarz and $p\ge2$. The term with $E$ costs at most $\epsilon\|G\|_{L^p(\Pi)}$. The remaining integral is unchanged on replacing $U B$ by $U(rz,x)B(rz,x)$, since only the constant coefficient is taken. By the moment assumption we can then use $\prod Q_a$. Hölder relative to $B$ costs at most the product of the $A_a$'s.

For each fixed $x$, factor $B(z,x)=|b(z)|^2$ on the circle by Fejér–Riesz, with $b$ an outer polynomial of degree at most $hD$. It has no closed-disk zeros. For $|u|\le1$, $|1-ru|^2\ge r|1-u|^2$. Factoring $b$ gives $|b(rz)|^2\ge r^{hD}|b(z)|^2$ on the circle. For finite $p$ apply the disk integral mean inequality to $z^{-L}U b^{2/p}$, using a holomorphic power. Thus

$$
\int |U(rz,x)|^p B(z,x)\,dm(z)
       \le r^{pL-hD}\int |U(z,x)|^p B(z,x)\,dm(z).
$$

 At infinity use $z^{-L}U$ directly. Integrating in $x$ proves [(25.3.101)](#equation-counts-of-earlier-samples-for-different-norm-a-weighted-contour-estimate-2), then approximate in the algebra. This avoids charging the degree of the central probability to the continuation. In particular one does not estimate an interior value of $G$ as if its weighted boundary norm decreased radially.

<a id="part-counts-of-earlier-samples-for-different-three-estimates-for-the-continuation"></a>

#### (iii) Three estimates for the continuation

First, for $p=\infty$ at any depth we may use the complex continuation itself and

<a id="equation-counts-of-earlier-samples-for-different-norm-three-estimates-for-the-continuation"></a>

$$
A_a\le \exp(C_0 D^2 s^2)
                            \qquad(0<sD\le1) .
\tag{25.3.102}
$$

 Here and below $C_0$ denotes positive absolute constants which may increase. To see this factor $B_a(z,x)=|b_x(z)|^2$ in $z$, with degree at most $D$. One may choose the normalized outer factors measurably by the Poisson integral of the logarithm and its conjugate. The vector $b(z)=(b_x(z))_x$ in $L^2(dx)$ has norm one at each circle point. Its norm on either side at logarithmic distance at most $2/D$ is at most $e^2$, by the maximum principle and the reversed polynomial. The same bound holds for $b(z e^u)$ for complex $|u|\le2/D$. Cauchy estimates or the Taylor series thus give

$$
\tfrac12(\|b(ze^s)\|^2+\|b(ze^{-s})\|^2)\le1+C_0 D^2s^2
$$

 by cancellation of the linear terms. The integral of the absolute value of the continued $B_a$ is at most this quantity by its factorization $b_x(ze^{-s})\overline{b_x(ze^s)}$. This proves [(25.3.102)](#equation-counts-of-earlier-samples-for-different-norm-three-estimates-for-the-continuation). With $s$ a small constant times $\min(1/D,L/(hD^2))$, [(25.3.101)](#equation-counts-of-earlier-samples-for-different-norm-a-weighted-contour-estimate-2) gives an exponential factor at most $\exp[-c\min(R,R^2/h)]$.

Second, suppose a branch has

<a id="equation-counts-of-earlier-samples-for-different-norm-three-estimates-for-the-continuation-2"></a>

$$
|B_a(rz,x)-B_a(z,x)|\le C_0sD\,B_a(z,x)
                        \qquad(0<sD\le c).
\tag{25.3.103}
$$

 Use $Q_a=B_a(rz,x)$ and decrease $c$ if necessary. Since the complex ratio has conditional mean one, its squared norm is at most $1+C_0^2s^2D^2$. Hence $A_a\le\exp(C_0^2s^2D^2)$ for all $p$ under consideration. When $h\le pR/2$, [(25.3.101)](#equation-counts-of-earlier-samples-for-different-norm-a-weighted-contour-estimate-2) again gives an exponential factor at most

<a id="equation-counts-of-earlier-samples-for-different-norm-three-estimates-for-the-continuation-3"></a>

$$
\exp[-c_1\min(R,R^2/h)]
\tag{25.3.104}
$$

 with a fixed positive $c_1$, by the same choice of $s$. For $p=\infty$ the condition on $h$ is automatic. This applies to any descendant law conditional only on the intermediate variable, however many descendants, since the extra density is unchanged during the continuation.

Third, suppose on terminal leaves we have a **real probability** choice $Q_a$ with

<a id="equation-counts-of-earlier-samples-for-different-norm-three-estimates-for-the-continuation-4"></a>

$$
|Q_a(z,x)-B_a(z,x)|\le W sD\, B_a(z,x)
            \quad\text{for }0<sD\le 1/(2W),\qquad W\ge1 .
\tag{25.3.105}
$$

 At $p=\infty$ then $A_a=1$. For $2\le p<\infty$, Taylor expansion of $t^{p'}$ on $[1/2,3/2]$ gives $A_a\le\exp(C_0 W^2s^2 D^2/p)$, by the mean-one identity and $p'-1=1/(p-1)$. For $h\le pR/2$ choose $s=c_2/(DW^2)$ with sufficiently small absolute $c_2>0$. The exponential factor in [(25.3.101)](#equation-counts-of-earlier-samples-for-different-norm-a-weighted-contour-estimate-2), including the $A_a$'s, is at most $\exp(-c_2 R/(4W^2))$. This is effective for terminal leaves even for $p$ far larger than $R$.

<a id="part-counts-of-earlier-samples-for-different-ensuring-the-two-relative-bounds"></a>

#### (iv) Ensuring the two relative bounds

Use the choices of [Proposition 25.3.7(ii)](#part-a-change-of-the-uniform-error-changes-in-the-order-of-the-scales), with $q_{\rm old}=l_2^4$ playing the role of $q$ there in the list and admixture choices, and with the following modification. In [(25.3.27)](#equation-arbitrarily-many-earlier-samples-at-a-winning-degrees-and-concentration-2) replace each Fejér kernel $\mathcal F_N$ of degree $N-1$ by the **paired** kernel

$$
K_N(e^{it})=\tfrac12\big(\mathcal F_N(e^{it})
                               +\mathcal F_N(e^{i(t+\pi/N)})\big).
$$

 It is nonnegative, has mass one, and $K_1=1$. The main rotation still meets the cutoff in [Proposition 25.3.3(vi)](#part-arbitrarily-many-earlier-samples-at-a-degrees-and-concentration) by increasing the fixed $C_1$, as its shift is $\pi/N$. Its mean squared displacement is $O(1/N)$ by the triangle inequality and the first Fourier coefficient of the original kernel. The estimates of [(25.3.28)](#equation-arbitrarily-many-earlier-samples-at-a-winning-an-estimate-for-one-side-of) persist by the unshifted half for the lower bounds and the shifted bound $C_0\min(N,1/|t|)$ for the absolute value of the negative part, using circle distances. Indeed for $|t|\ge2\pi/N$ the shifted distance is at least $|t|/2$, and for smaller distances the trivial bound $N$ suffices up to an absolute constant. Thus [(25.3.29)](#equation-arbitrarily-many-earlier-samples-at-a-winning-an-estimate-for-one-side-of-2)–[(25.3.35)](#equation-arbitrarily-many-earlier-samples-at-a-winning-a-winning-edge-with-no-restriction-2) and [(25.3.93)](#equation-a-change-of-the-uniform-error-at-changes-in-the-order-of-the-2)–[(25.3.94)](#equation-a-change-of-the-uniform-error-at-a-statistic-of-the-intermediate-vertices) continue to hold with adjusted constants.

For $-\pi\le t\le\pi$ we have

<a id="equation-counts-of-earlier-samples-for-different-norm-ensuring-the-two-relative-bounds"></a>

$$
K_N(e^{it})\ge c\,N/(1+N^2t^2),\qquad
 |K_N(e^{-u+it})-K_N(e^{it})|\le C_0 uN K_N(e^{it})
                      \quad(0\le uN\le1).
\tag{25.3.106}
$$

 For the first bound the two squared sine numerators sum to one, and the denominators are at most $C_0 N(|t|+1/N)^2$. Values at removable singularities follow by continuity. For the second bound use the Laurent expression $(2-\zeta^N-\zeta^{-N})/[N(2-\zeta-\zeta^{-1})]$ for each term. For $|t|\ge 2\pi/N$ its derivative in $u$ is bounded by $C_0(|t|^{-2}+(N|t|^3)^{-1})$, since the denominator without $N$ is bounded below in modulus by $c|t|^2$ and its derivative by $C_0|t|$. This uses $|1-\zeta||1-\zeta^{-1}|$ and the same estimates after the shift. At smaller $|t|$ the absolute coefficient sum with derivative costs at most $C_0 N^2$. These give [(25.3.106)](#equation-counts-of-earlier-samples-for-different-norm-ensuring-the-two-relative-bounds), also for $N=1$.

Consider cell $(1,2)$ and write $f,g$ for its old first and second rotation densities and $P$ for its old probability. Let $A_0$ be the larger of the two [(25.3.28)](#equation-arbitrarily-many-earlier-samples-at-a-winning-an-estimate-for-one-side-of) constants before absolute factors, thus $A_0=O(\log l_1)$ with the input fixed, since this cell has no reduced admixture. The argument of [(25.3.106)](#equation-counts-of-earlier-samples-for-different-norm-ensuring-the-two-relative-bounds) bounds the first derivative along the entire segment, giving

$$
|\partial_u f(e^{-u}z)|\le C_0 d_1 f(z),\qquad
 |\partial_u f_-(e^{-u}z)|\le C_0 d_1 A_0 f(z)
                     \quad(0\le u\le 1/(d_1+2)).
$$

 For the second estimate the differentiated negative Fejér part at each dyadic $N$ has coefficients $j(1-j/N)e^{uj}$, $1\le j<N$, of total variation including endpoints $O(N)$ by taking consecutive differences. Summation by parts gives $C_0N\min(N,1/|t|)$, valid for the shifted term as above. The lower estimate for $f$ by its dyadic admixture proves the claim.

Consequently, for the negative list $P^\flat$ in [Proposition 25.3.3(vii)](#part-arbitrarily-many-earlier-samples-at-a-an-estimate-for-one-side-of-the-spectrum),

$$
\begin{aligned}
 |\partial_u P(e^{-u}z,v)|&\le C_0d_1 P(z,v),\\
 |\partial_u P^\flat(e^{-u}z,v)|&\le C_0d_1 A_0^2 P(z,v).
 \end{aligned}
$$

 For the second bound differentiate the two terms under the integral there. Use $|g_-|\le C_0 A_0 g$ and $g\ge1/A_0$ to compare both to the original positive product.

These two estimates pass to the final density $B_1=\rho_{12}$ and its strictly negative part $N_1$ in the variable $v$, with $s=u/(TM)$ and $d_1$ replaced by $D$. To verify the derivative comparison, include the full and negative lists in [(25.3.32)](#equation-arbitrarily-many-earlier-samples-at-a-winning-the-annuli-after-the-two-substitutions)–[(25.3.33)](#equation-arbitrarily-many-earlier-samples-at-a-winning-the-annuli-after-the-two-substitutions-2). Each final frequency in $z$ divided by $TM$ is its old first index plus $o(1)$ uniformly on the finite list as first $M$, then $T$ are made large after $J$ and the auxiliary polynomials. Differentiation of its exponential in $u$ thus produces the old factor $-a e^{-ua}$ up to arbitrarily small error, summable over this fixed list. The comparison with powers of the inner function at the boundary is made before $J$ using the old absolute coefficient sums weighted by $1+|a|$. Request absolute errors below $1/100$ of the old minimum, for the derivatives and values. The tie rule of [(25.3.32)](#equation-arbitrarily-many-earlier-samples-at-a-winning-the-annuli-after-the-two-substitutions) identifies the second list exactly. This verifies the relative derivative estimates because the boundary density is within the same absolute tolerance of $P(X,Y)$.

The first estimate gives [(25.3.103)](#equation-counts-of-earlier-samples-for-different-norm-three-estimates-for-the-continuation-2). For the second, take

$$
Q_1(z,v)=1+2\Re N_1(rz,v).
$$

 As in [(25.3.22)](#equation-arbitrarily-many-earlier-samples-at-a-winning-a-bound-independent-of-the-number) it represents all nonnegative powers in $v$, since the constant term in $v$ is identically one. It satisfies [(25.3.105)](#equation-counts-of-earlier-samples-for-different-norm-three-estimates-for-the-continuation-4) with $W=C_0 A_0^2$ enlarged to at least one and hence is positive in the stated range. No positive continuation at depth two is required.

Now fix the earlier input data before increasing $l_1$. We have $R$ comparable to $l_1^3$ up to fixed-input positive factors, so arrange $R/W^2\to\infty$. We retain [(25.3.100)](#equation-counts-of-earlier-samples-for-different-norm-a-weighted-contour-estimate) with $\epsilon=\lambda+o(\lambda)$ by [(24.4.42)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements)–[(24.4.43)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2). At depth one use [(25.3.105)](#equation-counts-of-earlier-samples-for-different-norm-three-estimates-for-the-continuation-4), at depth two use [(25.3.103)](#equation-counts-of-earlier-samples-for-different-norm-three-estimates-for-the-continuation-2)–[(25.3.104)](#equation-counts-of-earlier-samples-for-different-norm-three-estimates-for-the-continuation-3). In either case

$$
\mathbb E_\Pi |1-FG|^2\ge1-2|\mathbb E_\Pi FG|
$$

 gives the lower bounds of [(25.3.99)](#equation-counts-of-earlier-samples-for-different-norm-conclusions) by choosing $c_0>0$ sufficiently small depending on the target and $K$. At depth one with infinite exponent the estimate from [(25.3.105)](#equation-counts-of-earlier-samples-for-different-norm-three-estimates-for-the-continuation-4) holds for all counts. All constants in [(25.3.103)](#equation-counts-of-earlier-samples-for-different-norm-three-estimates-for-the-continuation-2)–[(25.3.104)](#equation-counts-of-earlier-samples-for-different-norm-three-estimates-for-the-continuation-3) are absolute, independent of the original sequence.

<a id="part-counts-of-earlier-samples-for-different-an-analytic-product-for-finite-exponents"></a>

#### (v) An analytic product for finite exponents

Here is a general construction. Suppose each independent branch given $z$ gives an analytic scalar $b_a$ in its variables and $z$, bounded by one on the whole torus, divisible by $z^n$, with $\Re\mathbb E[b_a\mid z]\ge1/2$ for every $z$. For integer $Q\ge1$, every finite $p\ge2$ and $h\ge C_3 p Q$, there is an algebra function $B_*$ divisible by $z^{nQ}$ satisfying

<a id="equation-counts-of-earlier-samples-for-different-norm-an-analytic-product-for-finite-exponents"></a>

$$
\|1-B_*\|_{L^p(\Pi)}\le e^{-Q}.
\tag{25.3.107}
$$

 Only the full branch marginal and conditional independence are needed. In particular this statement has no dispersion hypothesis.

Take $\eta=c_3/p$ with a sufficiently small absolute $c_3>0$. For $|b|\le1$, the logarithmic series and Taylor's formula give

$$
|1-\eta b|^p\le 1-c_3\Re b+C_0 c_3^2 .
$$

 Thus the conditional $p$-th moment is at most $1-c_3/4$. Put $A(t)=\prod_{a=1}^h(1-\eta t b_a)$ and let $J(t)$ be the Taylor polynomial of $1/A(t)$ through degree $Q-1$ at zero. The homogeneous coefficients of $1-A(t)J(t)$ vanish below degree $Q$ and each term of degree $j$ is divisible by $z^{nj}$. Set $B_*=1-A(1)J(1)$. On a fixed small circle $|t|=\theta<1/2$, the reciprocal is bounded by $\exp(2\theta c_3 h/p)$. Consequently conditioning on $z$ gives

$$
\|1-B_*\|_p
       \le Q\theta^{-Q}\exp\{-(1/4-2\theta)c_3 h/p\}.
$$

 Take $\theta=1/32$ and an absolute $C_3$ sufficiently large. This proves [(25.3.107)](#equation-counts-of-earlier-samples-for-different-norm-an-analytic-product-for-finite-exponents). The product alone would not give the required order of vanishing.

<a id="part-counts-of-earlier-samples-for-different-achieving-the-exponents"></a>

#### (vi) Achieving the exponents

Use $X,Y$ for the final [Proposition 25.3.7](#proposition-a-change-of-the-uniform-error-at-depth-two) maps. In the old $(1,2)$ cell put

$$
c_*=\int (\bar\xi_1 u)^{l_1} P_{12}(u,v)\,dm_2 ,
                    \qquad |1-c_*|\le1/8 .
$$

 The latter holds by [(25.3.11)](#equation-division-on-the-marked-graphs-without-the-additional-choices-in) concentration before dispersion in [Proposition 25.3.2](#proposition-division-on-the-marked-graphs-without-the-endpoint-assumption), imposed using the paired kernel as above. For a number $b_0$ fixed at the given input before $l_1$, let

$$
Q=\left\lceil b_0\,l_2/l_1\right\rceil,
                \qquad n=TM l_1 .
$$

 Take $b_0\ge1$ so large on the input sequence that $b_0 a_4\to\infty$, using the variation constant of [Proposition 25.3.7(ii)](#part-a-change-of-the-uniform-error-changes-in-the-order-of-the-scales). We then have a Laurent column $R_0\in z^{-nQ}A^m$ with norm at most $C$ on the torus and $FR_0=1+o_{L^2(\rho_{22})}(1)$. This follows exactly as in [Proposition 25.3.7(v)](#part-a-change-of-the-uniform-error-division-and-limitations) by the Fejér mean of the frozen inverses, since the tail mass outside the variation arc is at most $O(l_2/(Q l_1 a_4))$.

Add the old polynomial $(\bar\xi_1 u)^{l_1} P_{12}$ to the bracket requests in [(25.3.94)](#equation-a-change-of-the-uniform-error-at-a-statistic-of-the-intermediate-vertices), with tolerance $Q^{-3}$. Thus $b_a=(\bar\xi_1 X(z,v_a))^{l_1}$ has conditional mean within $Q^{-3}$ of $c_*$ uniformly in $z$, and is divisible by $z^n$. Apply [(25.3.107)](#equation-counts-of-earlier-samples-for-different-norm-an-analytic-product-for-finite-exponents) with $h=\lceil C_3 pQ\rceil$. The column

$$
B_* R_0
$$

 is analytic, its $p$-norm is at most $C(1+e^{-Q})$, and the residual has second norm at most $\|1-FR_0\|_{L^2(\rho_{22})}+C e^{-Q}$. This proves the upper estimate for every finite $p$ at depth one and also at depth two by ignoring the terminal variables. The input choices were independent of $p$.

At depth two for the ambient budget repeat [(25.3.95)](#equation-a-change-of-the-uniform-error-at-a-statistic-of-the-intermediate-vertices-2)–[(25.3.98)](#equation-a-change-of-the-uniform-error-at-recovering-the-character-with-ambient-norm-2) with these specific changes. Take $h=\lceil b_1 Q^2\rceil$ with $b_1\ge1$ tending to infinity sufficiently slowly, fixed per input before $l_1$. Divide $b_a$ by $z^n$ and approximate the resulting function on each intermediate edge by

$$
\Theta(z,v)=\bar\xi_1^{l_1}\, v^{M l_1} y^{J l_1}
                                      D_0(x,y)
$$

 where $D_0$ is a contractive analytic polynomial within $Q^{-3}$ of the $l_1$-st power of the auxiliary inner function. Here $x=z^Tv,\ y=zv^T$. Its degrees relative to $TM$ are as small as desired by enlarging $M,T$ once the approximation is fixed. For the mean $A=h^{-1}\sum\Theta(z,v_a)$ we have

$$
\|A-c_*\bar z^n\|_2\le h^{-1/2}+2Q^{-3}.
$$

 Use the polynomial approximant of [Proposition 25.3.7(iv)](#part-a-change-of-the-uniform-error-recovering-the-character-with-ambient-norm-one) with $c_*,Q$ in place of $c,q$, error at most $1/Q$. In [(25.3.97)](#equation-a-change-of-the-uniform-error-at-recovering-the-character-with-ambient-norm) replace $z^{TM}$ by $z^n$. The degree of the polynomial approximant is known before the large monomial substitutions, so all negative powers are absorbed, as in [(25.3.96)](#equation-a-change-of-the-uniform-error-at-a-statistic-of-the-intermediate-vertices-3)–[(25.3.97)](#equation-a-change-of-the-uniform-error-at-recovering-the-character-with-ambient-norm). In particular the allowance at each intermediate variable is still $TM$. The terminal factors have individual second error $o(q_{\rm old}^{-3})$ by [(25.3.93)](#equation-a-change-of-the-uniform-error-at-changes-in-the-order-of-the-2)–[(25.3.94)](#equation-a-change-of-the-uniform-error-at-a-statistic-of-the-intermediate-vertices), which is $o(1/h)$ for our choices. The recovered character has error at most

$$
4(Q+1)(h^{-1/2}+2Q^{-3})+1/Q+o(1)=o(1).
$$

 Thus we have a norm-one analytic approximation to $\bar z^{nQ}$. Multiplying it by $z^{nQ}R_0$ gives the required column at budget $C$.

Finally $Q/R$ is bounded above by a fixed-input multiple of $b_0 C_1$, independently of increasing $l_1$. Increase $l_1$ sufficiently far at each input to have $b_1(1+Q/R)^2=R^{o(1)}$, as well as the earlier required limits. This proves both upper bounds in [(25.3.99)](#equation-counts-of-earlier-samples-for-different-norm-conclusions) simultaneously. The freedom to choose the degree ratio after the input constants is essential to this logarithmic statement.

<a id="part-counts-of-earlier-samples-for-different-scope"></a>

#### (vii) Scope

The comparison uses the **same** two cell laws on the first two edges and the same row at all exponents and counts for the individual input. For every fixed number of branches the testing error still tends to one. The estimates distinguish the large-count limits quantitatively. The lower bound [(25.3.101)](#equation-counts-of-earlier-samples-for-different-norm-a-weighted-contour-estimate-2) tests the full-law budget and does not transfer an estimate valid only for ambient bounds by formal interpolation. The calculations require no passage to physical bins on growing trees.

A further question is whether the finite-$p$ construction can be carried out with analytic functions of the original pair, eliminating the sampling variables. Conditional products in [(25.3.107)](#equation-counts-of-earlier-samples-for-different-norm-an-analytic-product-for-finite-exponents) become polynomials in a conditional moment depending on $z$, and averaging may introduce negative powers up to the sum of the branch degrees. The calculation does not remove those powers, prove the unrestricted estimate, or give strictness.

<a id="section-all-scale-comparison-and-stopped-pairs"></a>

## 25.4. All-scale comparison and stopped pairs

A local inverse and the moment law of a product ideal allow comparison on rectangles of many sizes. A common majorant can then be used on adaptive intervals. A bound for these comparisons does not imply a bound on total adjoint energy over all scales.

<a id="proposition-local-comparison-on-arbitrary-rectangles"></a>

### Proposition 25.4.1. Local comparison on arbitrary rectangles

No assumption on the slice endpoint or the polynomial degrees. This combines a local inverse with a moment law for a product ideal, even if the inverse has no small error off the specified rectangle. It compares all Borel tests inside at once, not only products.

<a id="part-local-comparison-on-arbitrary-rectangles-a-localization-for-the-product-of-the-coordinate-ideals"></a>

#### (i) A localization for the product of the coordinate ideals

Use $A=A(\mathbb D^2)$, $U=\beta_b(z), V=\beta_c(w)$ with $b,c\in\mathbb D$. Write $I=UV A$. Suppose $\nu$ is a probability on the torus and $R$ is a complex measurable function with

$$
R\nu\perp I,\qquad |R|\le K,\qquad |R-1|\le d<1
                            \quad\text{on }\operatorname{supp}\chi .
$$

 Here $K\ge1$ bounds $|R|$ everywhere up to null sets and $\chi\ge0$ is smooth in the two circle coordinates $U,V$. Put

$$
C_\chi=4\sum_{j,k\in\mathbb Z} (1+|j|)(1+|k|)
                                             |\widehat\chi(j,k)|.
$$

 For $\alpha=1-(2/\pi)\arcsin d,\ \beta=1-\alpha$ there exists a single probability $\sigma\perp I$ with

<a id="equation-local-comparison-on-arbitrary-rectangles-a-localization-for-the-product-of"></a>

$$
\boxed{\quad
  \int_E\chi\,d\nu\le
        2^\beta\alpha^{-\alpha}\frac{K C_\chi}{1-d}
                                   \,\sigma(E)^\alpha
                              \quad(E\ \text{Borel}).\quad}
\tag{25.4.1}
$$

 At $d=0$ the right side is interpreted literally. For a constant or a zero cutoff the claim holds with the same convention.

To see the localization, let $H\in a+I,\ \Re H>0,\ a>0$. At each fixed value of the second coordinate the analytic function in the first has real part positive and constant coefficient $a$. Its nonconstant Taylor coefficients are bounded by $2a$, using the Fourier coefficients of the real part. The analogous fact holds in the second coordinate, and hence also for all double coefficients. For a monomial $U^j V^k$ multiplying $H$, delete from $H$ all rows of indices $0,\ldots,-j$ if $j\le0$, likewise the columns $0,\ldots,-k$ if $k\le0$. The remainder after multiplication lies in $I$, by division in the disk algebra along each axis. The deleted part has norm at most $4a(1+|j|)(1+|k|)$. Indeed the union is the sum of the two strips minus their intersection. For both indices nonpositive the zero row and column are constant $a$ and the other entries on the axes vanish. This gives the bound $a(1+2|j|+2|k|+2|jk|)$ in that case. By absolute convergence of the smooth Fourier expansion,

<a id="equation-local-comparison-on-arbitrary-rectangles-a-localization-for-the-product-of-2"></a>

$$
\left|\int \chi H R\,d\nu\right|\le a K C_\chi ,
 \qquad
       \int \chi(\Re H-d|H|)\,d\nu\le a K C_\chi .
\tag{25.4.2}
$$

 This uses no positivity of $R$ outside the cutoff.

For $Z\in1+I,\ \Re Z>0$, use [(25.4.2)](#equation-local-comparison-on-arbitrary-rectangles-a-localization-for-the-product-of-2) with $H=Z^\alpha$ and $H=(Z/(t+Z))^\alpha$. As in [Proposition 39.3.6](localization-and-domination.md#proposition-one-law-at-the-critical-weak-exponent) one obtains, with $\tau=\chi\nu,\ A_0=K C_\chi/(1-d)$,

$$
\int \Re Z |Z|^{-\beta}d\tau\le A_0,\qquad
  \tau(|Z|\ge t)\le 2A_0(1+t)^{-\alpha}.
$$

 The layer argument [(39.3.32)](localization-and-domination.md#equation-one-law-at-the-critical-weak-exponent-a-simultaneous-critical-inequality-3) and its finite-list separation apply to any finite positive $\tau$, without normalization. They give [(25.4.1)](#equation-local-comparison-on-arbitrary-rectangles-a-localization-for-the-product-of). At $d=0$ integrate a majorant $H$ directly against $\tau$, use [(25.4.2)](#equation-local-comparison-on-arbitrary-rectangles-a-localization-for-the-product-of-2), and repeat separation for the linear tests.

<a id="part-local-comparison-on-arbitrary-rectangles-the-original-parent-and-a-moving-pair-of-arcs"></a>

#### (ii) The original parent and a moving pair of arcs

Let $F$ have the original gap $\delta$ and norm at most one on the closed bidisk. Suppose $(F-E)\mu\perp A^m,\ |E|\le\epsilon\le1$. Take two arcs $J,L$ in the original variables of lengths $h,k$ in turns, with $0<h,k\le1$. For a full circle one may use any center. With central points $\xi,\eta$, put

$$
b=(1-h)\xi,\qquad c=(1-k)\eta,\qquad
    W_{J,L}=hk\int P_b(z)P_c(w)\,d\mu .
$$

 This is strictly positive. Assume a single algebra column $Y$ with $\|Y\|_\infty\le B$ satisfies

$$
|1-FY|\le t\ \text{ on } J\times L
                 \quad\mu\text{-a.e.},\qquad d=t+\epsilon B<1.
$$

 Then there exist $\sigma\perp U V A$ and an absolute $C$ such that

<a id="equation-local-comparison-on-arbitrary-rectangles-the-original-parent-and-a-moving"></a>

$$
\boxed{\quad
 \mu(S)\le C\frac{1+B}{1-d}\,W_{J,L}\,\sigma(S)^\alpha
       \qquad(S\subset\tfrac12 J\times\tfrac12 L\ \text{Borel}).
       \quad}
\tag{25.4.3}
$$

 For a full circle the half may be replaced by the whole circle. Indeed $U P_b(z),V P_c(w)$ are analytic in their respective coordinates. Use the probability proportional to $P_bP_c\mu$, with $R=(F-E)Y$ and $K=1+2B$. On the original arcs one has $P_b\asymp1/h,\ P_c\asymp1/k$ by the formula for the Poisson kernel. In the transformed circle variables, the half arcs are separated from the complements of their parent arcs by an absolute positive distance, since the change of variable has derivatives $P_b,P_c$ in turns. Choose smooth cutoffs equal to one on the half arcs and supported in the arcs, with bounded $C_\chi$ in the transformed variables. Constants absorb $2^\beta\alpha^{-\alpha}$. This proves [(25.4.3)](#equation-local-comparison-on-arbitrary-rectangles-the-original-parent-and-a-moving), including when the Poisson normalizer is arbitrarily small.

The law in [(25.4.3)](#equation-local-comparison-on-arbitrary-rectangles-the-original-parent-and-a-moving) is itself dominated by a sum of one $U$-slice and one $V$-slice law by [(5.2.1)](dual-tests-and-two-coordinate-trace-costs.md#equation-sharp-rectangle-bounds-and-projections-for-product-a-domination-with-constant-one). In particular for $S=S_1\times S_2$ inside the half arcs,

<a id="equation-local-comparison-on-arbitrary-rectangles-the-original-parent-and-a-moving-2"></a>

$$
\mu(S)\le C\frac{1+B}{1-d} W_{J,L}
                   (|S_1|/h+|S_2|/k)^\alpha .
\tag{25.4.4}
$$

 The power of the sum agrees with the global critical exponent for that value of $d$. The same estimate controls nonproducts by their exact-law capacities, as in [(25.4.3)](#equation-local-comparison-on-arbitrary-rectangles-the-original-parent-and-a-moving).

For fixed lengths $h,k$ and separated grids of centers of mesh comparable to $h,k$, the sum of $W_{J,L}$ is bounded by an absolute constant. This follows on each axis from $h P_b\le C(1+\operatorname{dist}(z,\xi)/h)^{-2}$ in angular distance. One may sum [(25.4.3)](#equation-local-comparison-on-arbitrary-rectangles-the-original-parent-and-a-moving) with different inverses on each rectangle. A column frozen at a single point has cost at most $1/\delta$ and works whenever the row oscillation in the rectangle is at most $t\delta$. For polynomials of bidegree at most $(N,M)$ one can thus use $h\asymp t\delta/(1+N),\ k\asymp t\delta/(1+M)$ with sufficiently small absolute prefactors by Bernstein. Alternatively a slice inverse may permit a full arc in one coordinate. This uses only the gap of the parent.

The sum of these Poisson weights over many different scales is not controlled by the elementary fixed-grid argument. Also, even for identical scales, a positive analytic graph can have full mass under a slice law. These are two separate limitations of [(25.4.3)](#equation-local-comparison-on-arbitrary-rectangles-the-original-parent-and-a-moving).

<a id="proposition-simultaneous-local-slice-comparisons-at-all-scales"></a>

### Proposition 25.4.2. Simultaneous local slice comparisons at all scales

The common majorant of [Proposition 39.3.3](localization-and-domination.md#proposition-local-marginal-estimates-on-arcs-of-variable-length) can be used for the **entire law on each strip**, retaining the analytic moment conditions in the other variable. Variable lengths in one axis are allowed without any cost for the number of distinct lengths. A version with a small exceptional mass works under the conditional error assumption of [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center).

<a id="part-simultaneous-local-slice-comparisons-at-all-all-algebra-columns-with-the-same-majorant"></a>

#### (i) All algebra columns with the same majorant

Use the bidisk algebra $A$, a torus probability $\mu$ with first marginal $\mu_1$, and an integrable row $L$ of length $m$ satisfying

$$
L\mu\perp A^m,\qquad
    \mathbb E_\mu(|L|\mid z)\le K,\quad K\ge1.
$$

 There is a nonnegative $\Omega\in L^1(dm_1)$ depending only on $\mu_1$, of norm at most an absolute constant, with the following property. If $\mu_1$ is normalized Haar, one may take $\Omega=1$ up to absolute constants. For any arc $J$ of length $h>0$ in turns, center $\xi$, put $b=(1-h)\xi,\ U=\beta_b(z)$. Use a cutoff $0\le\chi\le1$ equal to one on the half arc, supported in $J$, with derivatives to order two bounded by $C_k h^{-k}$ in turns. For a full circle one may take $\chi=1$. Write $\Omega(J)=\int_J \Omega\,dm_1$. Then for any column $Y\in A^m,\ \|Y\|_\infty\le B$, and any $H\in a+UA,\ a>0,\ \Re H>0$, one has

<a id="equation-simultaneous-local-slice-comparisons-at-all-scales-all-algebra-columns-with-the-same"></a>

$$
\boxed{\qquad
     \left|\int \chi H L Y\,d\mu\right|
                    \le C K B\,a\,\Omega(J).
               \qquad}
\tag{25.4.5}
$$

To see this, let $D\in A^m$ and write $M_D$ for the analytic Poisson integral on the disk of the first marginal of $LD\mu$. This complex measure annihilates all nonnegative powers of $z$, hence the integral is analytic with zero constant. For $s\in\mathbb D$ one has

$$
M_D(s)=M_{D(s,\cdot)}(s).
$$

 For a monomial factor in $z$, multiplication of the measure by $z^n$ multiplies its Poisson integral by $s^n$, since there are only strictly positive frequencies. Approximate a general $D$ uniformly.

For $0<r<1$ let $g_r=P_r\mu_1$. Then $|M_D(rt)|\le K\|D\|_\infty g_r(t)$ on the circle. By subharmonicity of the square root and the Poisson maximal estimate used in [(39.3.15)](localization-and-domination.md#equation-local-marginal-estimates-on-arcs-of-variable-proof),

$$
|M_D(r\lambda t)|\le
        C K\|D\|_\infty (M\sqrt{g_r}(t))^2
                                  \quad (0\le\lambda<1),
$$

 where $M$ is the centered maximal operator. Use the pointwise lower limit of the squares on the right along any fixed sequence $r\uparrow1$ for $\Omega$. Fatou and the second norm maximal inequality prove integrability. The inequalities before taking limits are simultaneous for all columns. The identities at interior arguments give

$$
|M_D(s)|\le C K\,\Omega(t)\,\|D(s,\cdot)\|_\infty,
                  \qquad s=\lambda t .
$$

 This argument also treats a singular marginal.

For $D=HY$, the right half-plane bound in the first coordinate with $H(b,w)=a$ implies

$$
\|D(s,\cdot)\|_\infty\le
       C a B\, h/v,\qquad s=\exp(2\pi i(x+iv)),\
               \exp(2\pi i x)\in J,\quad 0<v\le h .
$$

 Indeed $H$ is at most $a(1+|U|)/(1-|U|)$ in modulus by Schwarz, and $1-|U(s)|^2=(1-|b|^2)(1-|s|^2)/|1-\bar b s|^2\gtrsim v/h$. In strip coordinates extend $\chi$ by

$$
\widetilde\chi(x,v)=
    (\chi(x)+iv\chi'(x))\,\psi(v/h),
$$

 using a fixed smooth height cutoff equal to one on $[0,1/3]$ and zero above $2/3$. Its antiholomorphic derivative is $O(v/h^2)$ on $J\times(0,h)$ and zero elsewhere. Integrate $\widetilde\chi(x,v)M_D(e^{2\pi i(x+iv)})$ by the Cauchy–Green formula over one period between heights $\tau>0$ and $h$. Periodic side terms cancel. The resulting area integral is bounded by

$$
C K aB \int_J \Omega\,dm_1\int_0^h (v/h^2)(h/v)\,dv.
$$

 As $\tau\downarrow0$, the boundary measure is the original marginal of $LD\mu$, by Poisson convergence against continuous functions. The change of the cutoff costs $o(1)$ at fixed data by bounded first norm of the Poisson integrals. This proves [(25.4.5)](#equation-simultaneous-local-slice-comparisons-at-all-scales-all-algebra-columns-with-the-same).

<a id="part-simultaneous-local-slice-comparisons-at-all-critical-comparison-and-exceptional-mass-comparison"></a>

#### (ii) Critical comparison and exceptional mass comparison

Write $R=LY,\ D_J=C K B\,\Omega(J)$ with the absolute constant of [(25.4.5)](#equation-simultaneous-local-slice-comparisons-at-all-scales-all-algebra-columns-with-the-same), and $\tau=\chi\mu$. If $|1-R|\le d<1$ on the support of $\chi$ up to null sets, the same proof as for [(25.4.1)](#equation-local-comparison-on-arbitrary-rectangles-a-localization-for-the-product-of) gives one probability $\sigma_J\perp UA$ with

<a id="equation-simultaneous-local-slice-comparisons-at-all-scales-critical-comparison-and-exceptional-mass-comparison"></a>

$$
\tau(E)\le 2^\beta\alpha^{-\alpha}\frac{D_J}{1-d}
                      \sigma_J(E)^\alpha
             \quad(E\text{ Borel}),\qquad
 \beta=(2/\pi)\arcsin d,\quad\alpha=1-\beta .
\tag{25.4.6}
$$

 The proof only uses [(25.4.5)](#equation-simultaneous-local-slice-comparisons-at-all-scales-all-algebra-columns-with-the-same) on the right half-plane tests in that argument. In particular $\int \chi(\Re H-d|H|)d\mu\le D_J a$. The case $D_J=0$ follows by taking $H=1$.

For an arbitrary $R$, let $e_J=\int\chi|1-R|^2d\mu$. For every $\theta>0$ there exists a probability $\sigma_J\perp UA$ such that

<a id="equation-simultaneous-local-slice-comparisons-at-all-scales-critical-comparison-and-exceptional-mass-comparison-2"></a>

$$
\boxed{\qquad
 \|(\tau-2(1+1/\theta) D_J\,\sigma_J)_+\|_{\rm TV}
                                  \le (1+\theta)e_J .
            \qquad}
\tag{25.4.7}
$$

 There is no endpoint hypothesis in this estimate. For $0\le f\le1$ continuous use [(39.3.22)](localization-and-domination.md#equation-domination-by-one-exact-moment-law-positive-majorants-and-sector-powers) for $Z\in a+UA,\ \Re Z>f,\ a>C_{UA}(f)$. Put $\eta=1/\theta,\ T=Z/(1+\eta Z)$. Then

$$
\Re T\ge \frac{\Re Z}{1+\eta\Re Z}\ge f/(1+\eta),
                \qquad \Re T\ge\eta|T|^2.
$$

 Thus $X=\int \Re T d\tau$ satisfies by [(25.4.5)](#equation-simultaneous-local-slice-comparisons-at-all-scales-all-algebra-columns-with-the-same)

$$
X\le D_J\,a/(1+\eta a)+\sqrt{X e_J/\eta}
            \le D_J a+X/2+e_J/(2\eta).
$$

 It follows that $\int f d\tau\le 2(1+1/\theta)D_J C_{UA}(f)+(1+\theta)e_J$. One law suffices for all such $f$. For a finite list take any convex combination, still in the class of tests, and separate the vector of lower bounds from the compact convex set of exact-law integrals if infeasible. Compactness then gives all the inequalities. Regularity gives the positive variation in [(25.4.7)](#equation-simultaneous-local-slice-comparisons-at-all-scales-critical-comparison-and-exceptional-mass-comparison-2).

For [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) take $L=F-E,\ K=1+\rho$. For any $\lambda>0$,

<a id="equation-simultaneous-local-slice-comparisons-at-all-scales-critical-comparison-and-exceptional-mass-comparison-3"></a>

$$
e_J\le (1+\lambda)\int\chi|1-FY|^2d\mu+
               (1+1/\lambda)\rho^2 B^2\mu_1(J).
\tag{25.4.8}
$$

 On any family of arcs of overlap at most $A_0$,

$$
\sum_J D_J\le C K B A_0,\qquad
      \sum_J\mu_1(J)\le A_0
$$

 with $B$ a common bound on the separate columns. Consequently [(25.4.7)](#equation-simultaneous-local-slice-comparisons-at-all-scales-critical-comparison-and-exceptional-mass-comparison-2)–[(25.4.8)](#equation-simultaneous-local-slice-comparisons-at-all-scales-critical-comparison-and-exceptional-mass-comparison-3) control the sum of all exceptional masses for variable lengths, with coefficient as close to one as desired on the total local squared residual. The mass coefficient of the exact laws depends on the chosen slack and on the common budget.

<a id="part-simultaneous-local-slice-comparisons-at-all-where-the-all-scale-statement-stops"></a>

#### (iii) Where the all-scale statement stops

For example, use a disk inverse frozen in the first coordinate at each arc with small oscillation of the row there uniformly in the second. This gives one uniform budget for [(25.4.8)](#equation-simultaneous-local-slice-comparisons-at-all-scales-critical-comparison-and-exceptional-mass-comparison-3) and makes the first term small. By continuity such a cover exists for each individual row, of bounded overlap and possibly arbitrarily small lengths. The comparison laws have first marginal $P_b\,dm_1$ at their **own** centers. Neither a uniform comparison to the law at zero nor an analytic gluing of all the local columns at the same budget follows. Hence the result does not by itself bound the increase in [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2) strictly below one. With the coordinates reversed the conditional bound on $L$ must be imposed in the reversed orientation.

<a id="proposition-adaptive-pairs-of-stopped-histories"></a>

### Proposition 25.4.3. Adaptive pairs of stopped histories (conditional)

Assume $S_z(m,\delta)\le1$ and a sequence of regular simultaneous tests [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) on both axes for this class, with both marginals Haar. Use [Lemma 25.2.5](#lemma-two-stopped-coordinates) and the pathwise range conclusion [(25.2.8)](#equation-the-range-on-every-stopped-slice). This argument allows either disk to be advanced on the basis of the **joint** history. A transition region remains when the rule can nearly predict a label.

<a id="part-adaptive-pairs-of-stopped-histories-admissible-observations-and-the-law"></a>

#### (i) Admissible observations and the law

Under a reference probability take independent planar Brownian motions from zero stopped at their circle exits $(\zeta,\omega)$. Work with a pair of observations $h$ with a sigma field $\mathcal F_h$, including both histories through interior points $b,c$ on the two paths. Require that, conditionally on $\mathcal F_h$ in the reference experiment, the joint exits have product Poisson law from $b,c$. For example one can advance one disk at a time, deciding from both observed histories which to run, and stopping it by a rule based on the new segment and all the previous observations. Any finite number of such steps works by conditioning and the strong Markov property. The number may be unbounded along the sequence. Extra independent randomization is allowed. For nested observations require inclusion of the sigma fields. The estimates below only use the stated conditional exit property and the availability of the histories.

Tilt the full path probability by the torus density of $\mu$ at the exits. Denote expectations for this tilted law by $\mathbb E$. Its physical marginal is $\mu$, and each full path separately has its ordinary law. The joint law of the histories and exits is

<a id="equation-adaptive-pairs-of-stopped-histories-admissible-observations-and-the-law"></a>

$$
d\Lambda=d\lambda(h)P_b(\zeta)P_c(\omega)
                                          d\mu(\zeta,\omega),
\tag{25.4.9}
$$

 where $\lambda$ is the reference law of the observations. In particular the two Poisson factors integrated against $\lambda$ give one for almost every pair of exits under Haar product, and hence under the regular law $\mu$. This is an exact all-scale summation. A uniform bound on either conditional density is not required. The same identities hold without regularity if the disintegration and integration-to-one property hold for the actual law.

Write $D_z=\beta_b(z), D_w=\beta_c(w), D=D_zD_w$. The analytic tests below may depend measurably on the joint observations. Their norms unless indicated otherwise are **joint** second norms in [(25.4.9)](#equation-adaptive-pairs-of-stopped-histories-admissible-observations-and-the-law). Use Borel choices with bounded uniform norm for each individual test when needed, or take limits by density. In all estimates the little-oh is uniform in the admissible observations.

<a id="part-adaptive-pairs-of-stopped-histories-a-decreasing-physical-event"></a>

#### (ii) A decreasing physical event

There are events $C_h$ measurable from the observations and exits with

<a id="equation-adaptive-pairs-of-stopped-histories-a-decreasing-physical-event"></a>

$$
\boxed{\begin{aligned}
   \sup_{\|Y\|_2\le1}|\mathbb E\,\mathbf1_{C_h} FY|&=o(1),\\
   \sup_{\|g\|_2\le1}|\mathbb E\,(1-\mathbf1_{C_h})Dg|&=o(1).
  \end{aligned}}
\tag{25.4.10}
$$

 For any two nested observations $h\prec k$,

<a id="equation-adaptive-pairs-of-stopped-histories-a-decreasing-physical-event-2"></a>

$$
\Pr(C_k\setminus C_h)=o(1).
\tag{25.4.11}
$$

 The second statement is uniform for each such comparison, without a sum over an increasing number of pairs.

Take the near-real slice columns from [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2) and [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent), and denote their scalar products with $F$ by $Q_b,R_c$. They are uniformly within $o(1)$ of $[0,1]$, equal to one on their respective slices. Put

$$
q_h=(1-Q_b)(1-R_c)\in DA,\qquad
          1-q_h=F Y_h .
$$

 Their column budgets can be chosen to grow so slowly that $\|E\|_{2,\mu}\sup_h\|Y_h\|_\infty=o(1)$, with the analogous bounds for each single filter. Use the same single filters at all observations in a given test. At fixed observations $P_bP_c q_h$ extends to the algebra by cancellation of the two poles. In particular

$$
\mathbb E q_h(1-q_h)=\mathbb E q_h E Y_h=o(1).
$$

 Since $q_h$ stays uniformly near $[0,1]$, this gives $q_h=\mathbf1_{C_h}+o_{L^2(\Lambda)}(1)$ for $C_h=\{\Re q_h>1/2\}$. For the first pairing in [(25.4.10)](#equation-adaptive-pairs-of-stopped-histories-a-decreasing-physical-event) use $P_bP_c q_h$, for the second use $P_bP_cD$ and $1-q_h=FY_h$, applying [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) at fixed observations in both cases. Cauchy–Schwarz in [(25.4.9)](#equation-adaptive-pairs-of-stopped-histories-admissible-observations-and-the-law) bounds the errors. For [(25.4.11)](#equation-adaptive-pairs-of-stopped-histories-a-decreasing-physical-event-2) use the **later** cancellation for $\mathbb E q_k(1-q_h)=\mathbb E q_k E Y_h=o(1)$; the earlier column is available at the later observations. This argument avoids multiplying the indicator approximation error by the growing column budget.

The squared norm of the projection of 1 onto the closure of the tests $Dg$ in the joint analytic space is $\Pr(C_h)+o(1)$, by [(25.4.10)](#equation-adaptive-pairs-of-stopped-histories-a-decreasing-physical-event) and $q_h\in DA$ fiberwise. Also $\Pr(C_h)$ gives the squared error of the displayed approximation column and a lower bound up to $o(1)$ on that of **every** column of fixed joint second norm, by [(25.4.10)](#equation-adaptive-pairs-of-stopped-histories-a-decreasing-physical-event) and testing against $\mathbf1_{C_h}$. For the latter assertion use $\|1-FY\|^2\ge2\Re\langle 1-FY,\mathbf1_{C_h}\rangle -\|\mathbf1_{C_h}\|^2$.

<a id="part-adaptive-pairs-of-stopped-histories-brackets-in-terms-of-both-physical-labels"></a>

#### (iii) Brackets in terms of both physical labels

Use the labels $U,V$, profiles $x,y$ and near-real realizations $U^0,V^0$ of [(25.2.8)](#equation-the-range-on-every-stopped-slice) on the two axes. For every fixed $\eta>0$,

<a id="equation-adaptive-pairs-of-stopped-histories-brackets-in-terms-of-both-physical"></a>

$$
\boxed{\begin{aligned}
  \Pr\big(C_h\cap\{U<x(b)-\eta\ \text{or } V<y(c)-\eta\}\big)
      &=o(1),\\
  \Pr\big(C_h^c\cap\{U>x(b)+\eta,\ V>y(c)+\eta\}\big)&=o(1).
 \end{aligned}}
\tag{25.4.12}
$$

 No freedom to choose an arbitrary future-dependent point from a path is used.

Indeed use a fixed fine grid of interior levels in the first coordinate of mesh below $\eta/3$ including the end gaps. When $x(b)\ge r$ for a grid level $r$, the first hit $d$ of $r$ is known from the observed history for all late tests, since $x(0)=o(1)$. At this ordinary single-coordinate hit $Q_d=\mathbf1_{\{U\le r\}}+o_{L^2}(1)$ under the full tilted law by [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by), [(25.1.43)](#equation-changing-the-law-of-the-label-at-reading-the-label-at-arbitrary-stopping) and [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2). The marginal law of the full first path and the physical pair is unchanged by the observation procedure. Inserting the observation event $\{x(b)\ge r\}$, the expectation of $q_h Q_d$ on that event is $o(1)$ by pole cancellation for $q_h$ and the budget of the column for $Q_d$. Thus the event $C_h,\ x(b)\ge r,\ U\le r$ has probability $o(1)$. The fixed grid and interchanged argument prove the first line of [(25.4.12)](#equation-adaptive-pairs-of-stopped-histories-brackets-in-terms-of-both-physical).

For the second put

$$
Z=U^0(z,w)-U^0(b,w),\qquad
      W=V^0(z,w)-V^0(z,c).
$$

 Both are uniformly bounded and almost real and $ZW\in DA$. Consequently $\mathbb E(1-\mathbf1_{C_h})|ZW|^2=o(1)$ by the second line of [(25.4.10)](#equation-adaptive-pairs-of-stopped-histories-a-decreasing-physical-event) applied to $(ZW)^2/D$ and almost reality. On the event in the second line of [(25.4.12)](#equation-adaptive-pairs-of-stopped-histories-brackets-in-terms-of-both-physical), both factors have modulus at least $\eta/2$ except for probability $o(1)$, by [(25.2.8)](#equation-the-range-on-every-stopped-slice) and the physical label approximations. The path supremum and the **whole disk** in the range upper bound in [(25.2.8)](#equation-the-range-on-every-stopped-slice) are essential. An estimate at each separate stopping time in one disk would not justify this step for the adaptive pair.

<a id="part-adaptive-pairs-of-stopped-histories-tests-on-the-regions-of-strict-separation"></a>

#### (iv) Tests on the regions of strict separation

Take $A_-=\{U<x(b)-\eta\},\ A_+=\{U>x(b)+\eta\}$ and $B_-,B_+$ in the second coordinate. In [(25.4.10)](#equation-adaptive-pairs-of-stopped-histories-a-decreasing-physical-event) one may insert any fixed bounded continuous function of $(U-x(b),V-y(c))$. Use uniform polynomial approximation on the real square, substituting $U^0,V^0$ for the labels, and Cauchy–Schwarz for the bounded approximation errors in second norm. One may also insert coordinatewise continuous cutoffs of the four quantities separately. For a continuous weight $0\le f\le1$ of this type supported on the region indicated, one has

<a id="equation-adaptive-pairs-of-stopped-histories-tests-on-the-regions-of-strict"></a>

$$
\begin{array}{ll}
 A_+B_+:&\mathbb E f FY=o(1),\\
 A_-B_+:&\mathbb E f D_z g=o(1),\\
 A_+B_-:&\mathbb E f D_w g=o(1),\\
 A_-B_-:&\mathbb E f D_zD_w g=o(1).
 \end{array}
\tag{25.4.13}
$$

 These are uniform on the joint unit balls of analytic tests. The first and fourth follow from [(25.4.12)](#equation-adaptive-pairs-of-stopped-histories-brackets-in-terms-of-both-physical). On $A_-B_+$ one has $\Re W\ge\eta/2$ except for probability $o(1)$. Choose real polynomials $p$ approximating a continuous function equal to $1/t$ there on the bounded positive range, extended continuously over the full real range. Apply the second line of [(25.4.10)](#equation-adaptive-pairs-of-stopped-histories-a-decreasing-physical-event) with the extra analytic factor $D_z W p(W)/D$, uniformly bounded for each fixed polynomial, and with the weight $f$. Use [(25.4.12)](#equation-adaptive-pairs-of-stopped-histories-brackets-in-terms-of-both-physical), then take the polynomial error to zero. This proves the second line, and the third follows by interchanging variables.

If the probabilities of being within $\eta$ of either threshold tend to zero as $\eta\downarrow0$ after the sequence limit, [(25.4.13)](#equation-adaptive-pairs-of-stopped-histories-tests-on-the-regions-of-strict) gives all four indicator tests of [(25.2.31)](#equation-two-stopped-coordinates-the-probability-space-and-four-events-2) by continuous cutoffs. This holds in particular when the profiles at the observations belong to fixed finite sets up to $o(1)$ in probability, by the uniform marginal labels. In general uniformity given the first path alone does not imply uniformity given both histories. No assertion here omits the transition region for arbitrary jointly chosen thresholds.

<a id="proposition-one-fixed-subspace-for-all-pairs-of-centers"></a>

### Proposition 25.4.4. One fixed subspace for all pairs of centers

Exact projection identities, with no gap, endpoint assumption, or dimension restriction. [Proposition 25.4.4(iii)](#part-one-fixed-subspace-for-all-pairs-the-corrected-row-has-exact-orthogonal-increments) applies them to the dual error in [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). They give a telescoping sum for arbitrary numbers of joint observations. The joint observation convention is that of [Proposition 25.4.3](#proposition-adaptive-pairs-of-stopped-histories).

<a id="part-one-fixed-subspace-for-all-pairs-a-fixed-subspace-and-an-explicit-analytic-formula"></a>

#### (i) A fixed subspace and an explicit analytic formula

For any torus probability $\mu$ put $H=\overline A^{\,L^2(\mu)}$, $S_z=M_z,\ S_w=M_w$ on $H$, and $T_j=S_j^*$ on $H$. In this argument $S_z$ as an operator denotes the isometry, not the slice coefficient. Put

$$
K=H\ominus zw H,\qquad
         D_{b,c}=\beta_b(z)\beta_c(w),\qquad
         d\mu_{b,c}=P_b(z)P_c(w)d\mu
                       \quad (b,c\in\mathbb D).
$$

 No normalization is used here. The norms on $H$ are equivalent for each pair. Then

<a id="equation-one-fixed-subspace-for-all-pairs-of-a-fixed-subspace-and-an-explicit"></a>

$$
\boxed{\quad H=K\ \oplus_{\mu_{b,c}}\ D_{b,c} H
                         \quad\text{for every } b,c.\quad}
\tag{25.4.14}
$$

 The subspace $K$ is literally the same set of functions, with its changing inner product. In fact $D_{b,c}P_bP_c=zw\,a_{b,c}$ where

$$
a_{b,c}=\frac{(1-|b|^2)(1-|c|^2)}
                  {(1-\bar b z)^2(1-\bar c w)^2}
$$

 is invertible in $A$. This proves [(25.4.14)](#equation-one-fixed-subspace-for-all-pairs-of-a-fixed-subspace-and-an-explicit) by orthogonality. A single factor works in exactly the same manner, as does any product of algebra inner functions with its product of Poisson weights in those functions.

Write $R_{b,c}$ for projection onto the second summand and $L_{b,c}=I-R_{b,c}$. In particular $R_{b,c}R_{a,d}=R_{b,c}$ and $L_{b,c}L_{a,d}=L_{a,d}$. For $T$ a contraction let $D_t(T)=T(I-tT)^{-1}$. Then, on the original $H$,

<a id="equation-one-fixed-subspace-for-all-pairs-of-a-fixed-subspace-and-an-explicit-2"></a>

$$
\begin{aligned}
 R_{b,c} f&=(z-b)(w-c)D_b(T_z)D_c(T_w)f,\\
 p_f(b,c):=\|R_{b,c}f\|^2_{\mu_{b,c}}
   &=(1-|b|^2)(1-|c|^2)\|D_b(T_z)D_c(T_w)f\|^2_\mu .
 \end{aligned}
\tag{25.4.15}
$$

 Thus the physical vectors of both projections are holomorphic in both centers. To prove the formula let $k_b=\sqrt{1-|b|^2}/(1-\bar b z)$ and define $k_c$ using $w$. Multiplication by $k_b k_c$ carries the weighted $H$ unitarily onto the original one. There $M_{\beta_b}^*M_{k_b}=\sqrt{1-|b|^2}D_b(T_z)$, since $(T_z-\bar b) (I-\bar b S_z)^{-1}=T_z$. Use this first with input $k_c f$. Commute $D_b(T_z)$ through $M_{\beta_c}^*$ and use the other identity. Multiply back by $D_{b,c}/(k_b k_c)$ for the first formula. This uses commutation of the two adjoints only.

The function $p_f$ is separately superharmonic. With $B_t(T)=T(I-tT)^{-2}$, the normalized Laplacian gives

$$
-\partial_b\bar\partial_b p_f=
  (1-|c|^2)\|(I-S_zT_z)B_b(T_z)D_c(T_w)f\|_\mu^2.
$$

 Indeed the negative Laplacian on the product $(1-|b|^2)\|D_b(T)h\|^2$ gives the difference of the squared norms of $B_b(T)h$ and $T B_b(T)h$. In both variables the signed mixed Laplacian is

<a id="equation-one-fixed-subspace-for-all-pairs-of-a-fixed-subspace-and-an-explicit-3"></a>

$$
\partial_b\bar\partial_b\partial_c\bar\partial_c p_f
      =\|v\|^2-\|T_zv\|^2-\|T_wv\|^2+\|T_zT_wv\|^2,\quad
                   v=B_b(T_z)B_c(T_w)f .
\tag{25.4.16}
$$

 The right side can be negative. Take Haar measure on the diagonal, $f=z^3,\ b=c=0$. Then $v=z$ in ordinary disk Hardy space and the value is $-1$. No positivity of a joint area measure follows from this identity.

<a id="part-one-fixed-subspace-for-all-pairs-exact-energy-on-histories"></a>

#### (ii) Exact energy on histories

Use a probability space of physical points and nested observations $\mathcal F_i,\ i=0,\ldots,n$, with conditional physical law $\nu_i=\mu_{b_i,c_i}/\mu_{b_i,c_i}(1)$. Here $\mu_{b,c}(1)$ denotes total mass. Write $R_i,L_i$ for the projections at the corresponding points. One may take the histories of [(25.4.9)](#equation-adaptive-pairs-of-stopped-histories-admissible-observations-and-the-law), or any nested experiments meeting this conditional law assumption. No bound on $n$ occurs below.

For $f\in H$ let $p_i=\|R_i f\|^2_{\nu_i}$. Then for $i\le j$,

<a id="equation-one-fixed-subspace-for-all-pairs-of-exact-energy-on-histories"></a>

$$
\boxed{\quad
  p_i-\mathbb E[p_j\mid\mathcal F_i]
      =\mathbb E[\|(L_j-L_i)f\|^2_{\nu_j}\mid\mathcal F_i].
                  \quad}
\tag{25.4.17}
$$

 Indeed $R_i f=R_j f+(L_j-L_i)f$ is an orthogonal decomposition in the **later** metric by [(25.4.14)](#equation-one-fixed-subspace-for-all-pairs-of-a-fixed-subspace-and-an-explicit). Apply the tower property to the earlier residual. In particular $(p_i)$ is a nonnegative supermartingale and the expected sum of the consecutive squared changes is exactly $\mathbb E p_0-\mathbb E p_n$. Optional subsequences of a finite list satisfy the same identities.

For the full Hilbert formulation use $L^2$ of observations and physical points on the same path space. Let $\mathcal H_i$ consist of the $\mathcal F_i$-measurable choices of functions in $H$, evaluated at the physical point with finite joint second norm. Similarly use $\mathcal K_i$ for $K$. Equivalently take the closures of bounded simple choices from countable dense subsets in the original norm. These descriptions agree by conditional integration, since the norms are equivalent at each pair. For example choose the first member within a prescribed conditional second norm, and truncate the index, using zero as the fallback. Such choices are measurable by the conditional norm integrals. Denote their orthogonal projections by $P_i,Q_i$, respectively. Both lists of spaces are increasing, with

$$
\mathcal H_i=\mathcal K_i\oplus D_i\mathcal H_i,
                \qquad D_i=D_{b_i,c_i}.
$$

 For policies with unbounded center depths one can first restrict to observations with both centers in a compact subdisk. The direct decomposition holds by the fiberwise formulas and contraction in the conditional norm. In particular $Q_i f=L_i f$ when $f$ is physical analytic and the physical marginal is $\mu$. The consecutive changes in [(25.4.17)](#equation-one-fixed-subspace-for-all-pairs-of-exact-energy-on-histories) are mutually orthogonal in full second norm.

<a id="part-one-fixed-subspace-for-all-pairs-the-corrected-row-has-exact-orthogonal-increments"></a>

#### (iii) The corrected row has exact orthogonal increments

Assume the law in [(25.4.9)](#equation-adaptive-pairs-of-stopped-histories-admissible-observations-and-the-law) at each observation, and $(F-E)\mu\perp A^m$ with finite second norms. Set $a=(F-E)^*$ on the physical space. Projections on columns act entrywise. Then

<a id="equation-one-fixed-subspace-for-all-pairs-of-the-corrected-row-has-exact-orthogonal"></a>

$$
\boxed{\quad P_i a=Q_i a,\qquad
       (P_j-P_i)a=(Q_j-Q_i)a\ \perp\mathcal H_i^m
                   \quad(i\le j).\quad}
\tag{25.4.18}
$$

 Indeed $a\perp D_i\mathcal H_i^m$ exactly at each observation by [(25.4.14)](#equation-one-fixed-subspace-for-all-pairs-of-a-fixed-subspace-and-an-explicit)'s pole cancellation, first for simple columns and then by continuity. Thus the assertion also holds with $F^*$ in place of $a$ with a **summed** error

<a id="equation-one-fixed-subspace-for-all-pairs-of-the-corrected-row-has-exact-orthogonal-2"></a>

$$
\sum_{i=1}^n
 \|[(P_i-P_{i-1})-(Q_i-Q_{i-1})] F^*\|^2
                                 \le 4\|E\|^2_{2,\mu}.
\tag{25.4.19}
$$

 This uses orthogonality for each of the two lists separately. In fact the difference between the two sums as vectors over any consecutive interval has norm at most $2\|E\|_{2,\mu}$. The same proof works for $a=(F-E)^*\bar g$ for a fixed scalar $g\in A$, with the corresponding error $\|E g\|_{2,\mu}$ for $F^*\bar g$.

The exact increments differ from simply projecting the current **change of the approximation of 1** through multiplication by $F^*$. The latter multiplier is anti-analytic. Even though $\mathcal K_i$ is invariant under the adjoints on $\mathcal H_i$, an earlier vector in $\mathcal K_{i-1}$ can acquire a new component when the adjoint is taken on the larger space. The estimate [(25.4.19)](#equation-one-fixed-subspace-for-all-pairs-of-the-corrected-row-has-exact-orthogonal-2) does not remove this term.

<a id="proposition-energy-comparison-over-all-adaptive-intervals"></a>

### Proposition 25.4.5. Energy comparison over all adaptive intervals (conditional)

Assume the slice coefficient $S_z(m,\delta)\le1$ and a sequence of regular dual tests as in [Proposition 25.4.3](#proposition-adaptive-pairs-of-stopped-histories). Only global second norm smallness of the row error is used, together with the disintegration [(25.4.9)](#equation-adaptive-pairs-of-stopped-histories-admissible-observations-and-the-law). Use the nested spaces and exact projections of [Proposition 25.4.4](#proposition-one-fixed-subspace-for-all-pairs-of-centers). All probabilities and norms below use the tilted path law.

<a id="part-energy-comparison-over-all-adaptive-intervals-an-all-interval-lower-bound"></a>

#### (i) An all-interval lower bound

For each test choose any finite increasing chain of joint observations $\mathcal F_i$, $0\le i\le n$, with no bound on its length as the tests vary. Require the history and reference conditional exit assumptions at each index. They pass to observations selected by stopping times of the chain by partitioning into their possible indices. Let $Q_i$ be the orthogonal projection onto $\mathcal K_i$ and put

$$
X_i=Q_i1,\qquad Z_i=Q_i F^*,
\qquad
       A_i^Y=\sum_{l=1}^i
            \mathbb E[|Y_l-Y_{l-1}|^2\mid\mathcal F_{l-1}]
                                \quad (Y=X,Z).
$$

 The projections are joint-space projections. In particular $X_i,Z_i$ as physical values need not be measurable in the history alone. Let $K_0\ge1$ be a disk corona bound with slack at the original gap and length, and put $c_*=(2K_0+K_0^2)^{-1}$. Then uniformly in these choices,

<a id="equation-energy-comparison-over-all-adaptive-intervals-an-all-interval-lower-bound"></a>

$$
\boxed{\quad
 \mathbb E\max_{0\le i\le j\le n}
    \big\{c_*^2(A_j^X-A_i^X)-(A_j^Z-A_i^Z)\big\}_+=o(1).
       \quad}
\tag{25.4.20}
$$

 The clocks are sums of **conditional expected** squares, not the individual realized squares. The same estimate holds for the single first coordinate with $K=H\ominus zH$, no tilt on the other axis, and $c_*=K_0^{-1}$, or with the roles reversed. In the single coordinate case the upper endpoint of the first clock accounts for the increase of the profile in [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2) in expectation when the observations run out to the boundary.

<a id="part-energy-comparison-over-all-adaptive-intervals-comparing-two-arbitrary-stops"></a>

#### (ii) Comparing two arbitrary stops

Let $i\le j$ be two stopping times of the chain. At each use the analytic residual $q_i,q_j$ of [(25.4.10)](#equation-adaptive-pairs-of-stopped-histories-a-decreasing-physical-event), bounded by $1+o(1)$ with imaginary parts uniformly $o(1)$. In the full square norm,

$$
R_i1=q_i+o(1),\qquad R_i1=1-X_i.
$$

 Indeed $q_i\in D_i\mathcal H_i$, and the second line of [(25.4.10)](#equation-adaptive-pairs-of-stopped-histories-a-decreasing-physical-event) shows that the projection of $1-q_i$ on this space is $o(1)$ by the indicator approximation. The single-coordinate proof uses $q_i=1-Q_{b_i}^{\rm slice}$ and only its single pole cancellation.

If a scalar multiplication $M_q$ preserves a closed subspace, the commutator with its orthogonal projection has norm at most $2\|\Im q\|_\infty$. In fact one off-diagonal block vanishes and the other is bounded by $\|M_q-M_q^*\|$. For $q_i$, this applies both to $\mathcal H_j$ and $D_j\mathcal H_j$, so that $\|[Q_j,M_{q_i}]\|=o(1)$. Also $q_i Z_i=o(1)$ in joint second norm. In fact $q_i\mathcal H_i\subset D_i\mathcal H_i$, so $Q_i q_i Z_i=0$, and use the commutator. These facts also apply at $j$. It follows that

<a id="equation-energy-comparison-over-all-adaptive-intervals-comparing-two-arbitrary-stops"></a>

$$
\boxed{\quad
     q_i(Z_j-Z_i)=Q_j F^*(X_j-X_i)+o_{L^2}(1).
                 \quad}
\tag{25.4.21}
$$

 Here the expression on the right means projection of pointwise multiplication of the scalar increment by the column $F^*$. To see the identity replace $X_j-X_i$ by $q_i-q_j$, commute each multiplier and use the two vanishing terms just proved.

The map $u\mapsto Q_j F^*u$ is bounded below by $c_*$ on $\mathcal K_j$. To check it at the current centers choose two disk columns $Y_b(w),Y_c(z)$ of norm at most $K_0$, inverting the slices. The column $Y=Y_b+(1-FY_b)Y_c$ satisfies $1-FY\in D_j A$ and $\|Y\|_\infty\le c_*^{-1}$. Choices may be made Borel by local correction for each parent. Compression to the orthogonal complement of the invariant subspace $D_j\mathcal H_j$ inside $\mathcal H_j$ respects products of analytic multipliers. Equivalently their adjoints on $\mathcal H_j$ preserve $\mathcal K_j$. The compressed product is the identity, giving the lower bound by adjoints. Use a single column in the one-axis case. Since $\mathcal K_i\subset\mathcal K_j$, [(25.4.21)](#equation-energy-comparison-over-all-adaptive-intervals-comparing-two-arbitrary-stops) yields

<a id="equation-energy-comparison-over-all-adaptive-intervals-comparing-two-arbitrary-stops-2"></a>

$$
c_*^2\|X_j-X_i\|^2\le\|Z_j-Z_i\|^2+o(1)
\tag{25.4.22}
$$

 uniformly for arbitrary pairs of stops. This argument does not replace the later adjoint by the earlier one. All small errors are on one pair of stops, without a factor counting the possible values.

<a id="part-energy-comparison-over-all-adaptive-intervals-passing-from-optional-pairs-to-cumulative-drift"></a>

#### (iii) Passing from optional pairs to cumulative drift

Write $B_i^Y=\mathbb E[|Y_i|^2\mid\mathcal F_i]$. These two processes are submartingales in $[0,1]$ by conditional projection and the pointwise bounds on the inputs. Their predictable increasing parts are exactly $A_i^Y$. Indeed orthogonality of the projection difference to the earlier space can be tested also against earlier bounded scalar history multipliers. This proves the assertion by conditional expansion of the square.

For $B=B^Z-c_*^2 B^X$, [(25.4.22)](#equation-energy-comparison-over-all-adaptive-intervals-comparing-two-arbitrary-stops-2) says

$$
\sup_{\tau\le\sigma}
           \mathbb E(B_\tau-B_\sigma)\le\varepsilon,\qquad
                        \varepsilon=o(1).
$$

 For clarity the following argument keeps all constants independent of the finite horizon. Define a bounded submartingale $L$ backwards by

$$
L_n=B_n,\qquad
  L_i=\min(B_i,\mathbb E[L_{i+1}\mid\mathcal F_i]).
$$

 At a stopping time $\tau$, the first contact $L=B$ at or after $\tau$ attains the conditional infimum of future stopped means. This follows from the recursion and optional sampling of the process stopped at contact. Consequently $D=B-L\ge0$ has $\mathbb E D_\tau\le \varepsilon$ at every stop. Stopping at its first crossing of $t$ gives $\Pr(\max_i D_i\ge t)\le\varepsilon/t$. In particular $\mathbb E\max_i D_i^2\le4\varepsilon$, using $D\le2$.

For any submartingale $S$ with $|S|\le1$ and increasing predictable part $A_0=0$, one has $\mathbb E A_n^2\le8$. Indeed

$$
\mathbb E A_n^2\le 2\mathbb E\sum_{i=1}^n A_i\Delta A_i
       =2\mathbb E\sum_{i=1}^n A_i\Delta S_i
       \le4\mathbb E A_n\le8
$$

 by predictability and summation by parts. Thus the drift $V=A^Z-c_*^2 A^X-A^L$ of $D$ has total variation bounded in second norm. Expand the scalar squares of $D$ and use $D_n=0$ to obtain

$$
\mathbb E\sum_i|\Delta D_i|^2
       \le 2\mathbb E\left[\max D_i
                        \sum_i|\Delta V_i|\right]\le C\sqrt\varepsilon .
$$

 The martingale part after subtracting its initial value has final squared norm bounded by the same quantity, since conditional centering decreases second norm. Doob's inequality therefore gives $\mathbb E\max_i|V_i|\le C\varepsilon^{1/4}$. As $A^L$ is increasing, [(25.4.20)](#equation-energy-comparison-over-all-adaptive-intervals-an-all-interval-lower-bound) follows. This step avoids summing the separate error terms of [(25.4.22)](#equation-energy-comparison-over-all-adaptive-intervals-comparing-two-arbitrary-stops-2).

<a id="part-energy-comparison-over-all-adaptive-intervals-scope"></a>

#### (iv) Scope

The same proof gives [(25.4.20)](#equation-energy-comparison-over-all-adaptive-intervals-an-all-interval-lower-bound) for each moving row with uniform compressed right inverse bound at the chosen product ideals, in place of $F$ in the definition of $Z$. The filters and law must still be supplied by the original hypothesis. Nothing in [(25.4.20)](#equation-energy-comparison-over-all-adaptive-intervals-an-all-interval-lower-bound) forces the second clock to have small total mass. For example the corrected row has the complementary description [(25.4.18)](#equation-one-fixed-subspace-for-all-pairs-of-the-corrected-row-has-exact-orthogonal) as an exact new component orthogonal to all earlier analytic choices, and its total input norm need not be small. A bound forcing small energy for enough of these tests would be needed to deduce strictness.

<a id="part-energy-comparison-over-all-adaptive-intervals-checks"></a>

#### (v) Checks

Independent finite checks used $w=z^r$, $r\in\{1,2,3,5,12\}$, with 150 normalized complex polynomials of degree at most 36. In the ordinary Hardy realization $T_w=T_z^r$, quadrature of the two Poisson weights on 1024 points checked the residual norm, first $r+1$ weighted moments, fixed complement, and composition in [(25.4.14)](#equation-one-fixed-subspace-for-all-pairs-of-a-fixed-subspace-and-an-explicit)–[(25.4.15)](#equation-one-fixed-subspace-for-all-pairs-of-a-fixed-subspace-and-an-explicit-2). A one-step check of [(25.4.17)](#equation-one-fixed-subspace-for-all-pairs-of-exact-energy-on-histories) used the mean over 56 disk-automorphism images of a circle of radius 0.4 in one coordinate selected at each pair. The maximum absolute discrepancies were below $10^{-12}$. On 300 binary trees of depth at most 12, backwards construction of two bounded submartingales and the contact recursion checked the displayed fourth-root rate against enumeration of the maximal cumulative deficit along every branch. These are diagnostics, not proofs or tests of the corona conjecture.

<a id="proposition-directional-projections-at-two-centers"></a>

### Proposition 25.4.6. Directional projections at two centers (conditional)

Use [(25.4.14)](#equation-one-fixed-subspace-for-all-pairs-of-a-fixed-subspace-and-an-explicit) and [(25.4.21)](#equation-energy-comparison-over-all-adaptive-intervals-comparing-two-arbitrary-stops). The first part holds for every torus probability. The operator estimate in the second part uses only an analytic function close to a real interval. The application in the last part is conditional on [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) and the non-strict endpoint.

<a id="part-directional-projections-at-two-centers-directions-before-and-after-dualization"></a>

#### (i) Directions before and after dualization

In the metric $P_b(z)P_c(w)\mu$ put

$$
U=\beta_b(z),\quad V=\beta_c(w),\quad
 S=H\ominus_{bc} UH,\qquad T=H\ominus_{bc} VH .
$$

 For $W_z=H\ominus zH,\ W_w=H\ominus wH$ in the original metric we have

<a id="equation-directional-projections-at-two-centers-directions-before-and-after-dualization"></a>

$$
S=(1-\bar c w)W_z,\quad T=(1-\bar b z)W_w,\qquad
 K=S\oplus UT=T\oplus VS.
\tag{25.4.23}
$$

 This follows by multiplication by the outer factors in [(25.4.15)](#equation-one-fixed-subspace-for-all-pairs-of-a-fixed-subspace-and-an-explicit-2) and single-coordinate pole cancellation.

For $f\in H$ let $X(b,c)=L_{b,c}f$. For a physical array $a\in L^2(\mu)$ orthogonal to $zwH$ entrywise, let $Z(b,c)=P_H^{bc}a$, with projection in the tilted metric. These are $K$-valued, respectively holomorphic and anti-holomorphic. For differences ending at $b,c$ and varying just the indicated coordinate,

<a id="equation-directional-projections-at-two-centers-directions-before-and-after-dualization-2"></a>

$$
\begin{array}{ll}
     \Delta_b X\in VS, &\Delta_c X\in UT,\\
     \Delta_b Z\in S,  &\Delta_c Z\in T.
 \end{array}
\tag{25.4.24}
$$

 Indeed in [(25.4.15)](#equation-one-fixed-subspace-for-all-pairs-of-a-fixed-subspace-and-an-explicit-2) the difference in $(z-b)D_b(T_z)$ takes values in $W_z$, since its image under $T_z$ is independent of $b$. This proves the first entry using $(w-c)W_z=VS$. Also

$$
Z=(1-\bar b z)(1-\bar c w)
           P_H\left(\frac a{(1-\bar b z)(1-\bar c w)}\right).
$$

 Here $P_H$ is the original projection, and $T_zP_H=P_H M_{\bar z}$. Hence $T_z[Z/(1-\bar c w)]=P_H[\bar z a/(1-\bar c w)]$ is independent of $b$. The remaining entries follow by exchange. The argument applies as well to $G^*a$ with $G$ analytic, since $G zwH\subset zwH$. Its tilted projection is the adjoint analytic multiplier on $H$ in that metric applied to $Z$.

In particular **for every analytic matrix multiplier**,

<a id="equation-directional-projections-at-two-centers-directions-before-and-after-dualization-3"></a>

$$
\langle G\Delta_b X,\Delta_c Z\rangle_{bc}=
  \langle G\Delta_c X,\Delta_b Z\rangle_{bc}=0.
\tag{25.4.25}
$$

 The same-direction term, for $\Delta_bX=(w-c)y,\ \Delta_bZ=(1-\bar c w)v$, is

<a id="equation-directional-projections-at-two-centers-directions-before-and-after-dualization-4"></a>

$$
\langle G\Delta_b X,\Delta_b Z\rangle_{bc}
       =(1-|c|^2)\langle A_{GV}(b)y,v\rangle_{W_z}.
\tag{25.4.26}
$$

 Here $A_g(b)$ is the compression of $g$ to $W_z$ in the metric $P_b\mu$. The inner product on $W_z$ is unchanged by $P_b$, since $z^n W_z\perp W_z$ for all $n>0$. Our conventions use a linear first argument. Complex conjugation of the multiplier in [(25.4.25)](#equation-directional-projections-at-two-centers-directions-before-and-after-dualization-3) would generally invalidate the assertion.

<a id="part-directional-projections-at-two-centers-a-uniform-operator-estimate"></a>

#### (ii) A uniform operator estimate

Use any of the tilted metrics, or any positive finite physical law. Write $P$ for the projection on any closed subspace invariant under $A$, or a difference of two such projections for nested subspaces. Allow finite arrays with entrywise projections. If $t\in A$ is within $\eta$ of $[0,1]$ and $G$ is an analytic matrix contraction with $\|tG^*-H_0\|_\infty\le d$ for an analytic matrix $H_0$, then

<a id="equation-directional-projections-at-two-centers-a-uniform-operator-estimate"></a>

$$
\|[P,M_t]\|\le4\eta,\qquad
     \|[P,M_G]M_t\|+\|[P,M_{G^*}]M_t\|
                           \le C(\eta+d).
\tag{25.4.27}
$$

 For a rectangular array the commutator uses the appropriate entrywise projection on each side. Indeed $tG$ is analytic and differs from $H_0^*$ by at most $d+2\eta$, so both off-diagonal blocks for an invariant space are bounded by $d+2\eta$, one of them zero. The adjoint estimate and the first commutator now give the claim by expanding products.

Suppose $t(z,c)=0$. For **all matrix polynomials** $G=G(V)$ of degree at most $n\ge1$, of uniform norm at most one, we may take

<a id="equation-directional-projections-at-two-centers-a-uniform-operator-estimate-2"></a>

$$
d\le C\eta\log(n+1).
\tag{25.4.28}
$$

 In fact write $t$ in the $V$ variable, leaving $z$ fixed. Its constant term is zero and its coefficients of orders $1,\dots,n-1$ are $2i$ times those of its imaginary part. Thus the partial polynomial $p$ of orders below $n$ has norm at most $C\eta\log(n+1)$, by integrating the absolute geometric sum bounded by $\min(n,C/|\theta|)$ for $-\pi<\theta<\pi$. Its coefficients are analytic in $z$. Use $H_0=((t-p)/V^n)(V^n G^*)$ on the torus. Both factors extend analytically. A corresponding statement holds for $t$ divisible by an arbitrary algebra inner $D$ and $DG^*$ analytic, with $d=0$. All these bounds hold in operator norm without summing over degrees, paths, matrix dimensions or physical points.

<a id="part-directional-projections-at-two-centers-consequences-for-an-interval-on-one-coordinate"></a>

#### (iii) Consequences for an interval on one coordinate

Use the joint observations of [(25.4.9)](#equation-adaptive-pairs-of-stopped-histories-admissible-observations-and-the-law), with the same second center $c$ at two nested stops $i,j$, and first centers $b_i,b_j$. Take $b=b_j$ in [(25.4.23)](#equation-directional-projections-at-two-centers-directions-before-and-after-dualization). Use $X=L1,\ a=(F-E)^*$ and the corrected $Z$ of [Proposition 25.4.6(i)](#part-directional-projections-at-two-centers-directions-before-and-after-dualization), so that [(25.4.21)](#equation-energy-comparison-over-all-adaptive-intervals-comparing-two-arbitrary-stops) still holds by contraction. Write $t=1-R_c^{\rm slice}$ for the near-real filter vanishing on $w=c$, and $\eta$ for its tube width. In the joint second norm,

<a id="equation-directional-projections-at-two-centers-consequences-for-an-interval-on-one"></a>

$$
\begin{aligned}
 dX&=X_j-X_i=q_i-q_j+o(1),\\
 dX&=q_i dX+o(1)=t dX+o(1),\\
 q_i dZ&=P_K^{bc}F^* dX+o(1),\qquad dZ=Z_j-Z_i.
 \end{aligned}
\tag{25.4.29}
$$

 Indeed [(25.4.11)](#equation-adaptive-pairs-of-stopped-histories-a-decreasing-physical-event-2) and the indicator approximation give the first multiplier assertion. The second follows since $q_i=(1-Q^{\rm slice}_{b_i})t$, so $t=1+o(1)$ in second norm on the earlier event, and $dX$ is approximated by a bounded indicator there.

For any $y\in K$, multiplication by $t$ sends $UT$ into $UVH$, and sends $H$ into $VH$. It commutes up to $O(\eta)$ with each projection in [(25.4.23)](#equation-directional-projections-at-two-centers-directions-before-and-after-dualization), by [(25.4.27)](#equation-directional-projections-at-two-centers-a-uniform-operator-estimate). Consequently

<a id="equation-directional-projections-at-two-centers-consequences-for-an-interval-on-one-2"></a>

$$
{\rm dist}_{bc}(t y,S)+{\rm dist}_{bc}(t y,VS)
                          \le C\eta\|y\|_{bc}.
\tag{25.4.30}
$$

 For instance the projection of $t y$ onto $UT$ is $t P_{UT}y+O(\eta)\|y\|$, whose main term is orthogonal to $K$. Its $K^\perp$ component is bounded by the commutator with $P_K$. Projection onto $T$ vanishes. These estimates persist in the joint norm.

Thus $dX$ and $q_i dZ$ lie within $o(1)$ of both spaces, using [(25.4.29)](#equation-directional-projections-at-two-centers-consequences-for-an-interval-on-one) and commutation with $t$ for the latter. For any $n$ with $\eta\log(n+1)=o(1)$, multiplying either vector by $G(V)$ **or by its adjoint** retains both conclusions uniformly for the contractions of [(25.4.28)](#equation-directional-projections-at-two-centers-a-uniform-operator-estimate-2), even chosen measurably at the later stop. In particular the compressed $V^n$ and its adjoint both preserve their norms up to $o(1)$. This uses [(25.4.27)](#equation-directional-projections-at-two-centers-a-uniform-operator-estimate) separately for $S$ and $VS$ together with $t$ acting as the identity on the vector. The estimates exchanged in the two axes hold as well.

The control is on an initial segment depending on the width. An arbitrary disk inverse frozen in the first coordinate need not have that degree in $V$. No conclusion here extends it to all analytic multipliers of the other coordinate.

<a id="proposition-radial-and-dyadic-projection-levels"></a>

### Proposition 25.4.7. Radial and dyadic projection levels (conditional)

Assume [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) and $S_z\le1$ as in [Proposition 25.1.5](#proposition-labels-and-derivative-energy). This argument uses only the properties in [(25.1.35)](#equation-labels-and-derivative-energy-an-increasing-clock) of the one-disk profile $x=\|X\|^2$, with $X$ a Hilbert-valued analytic polynomial of norm at most one and unit boundary norm. In particular $x(0)=o(1)$. All estimates hold in the other disk with its profile. Dyadic arc lengths use normalized Haar measure $m$. Write $d(a)=1-|a|$ and $\rho$ for pseudohyperbolic distance.

<a id="part-radial-and-dyadic-projection-levels-slow-variation-and-radial-order"></a>

#### (i) Slow variation and radial order

For each fixed $0<R<1$, set

$$
e_R(a)=\sup_{\rho(a,b)\le R}|x(b)-x(a)|.
$$

 For one ordinary disk Brownian motion $B$ from zero with exit time $T$,

<a id="equation-radial-and-dyadic-projection-levels-slow-variation-and-radial-order"></a>

$$
\mathbb E\sup_{s<T}e_R(B_s)=o(1),\qquad
 \mathbb E\sup_{0\le s\le t\le T}
                   (x(B_s)-x(B_t))_+=o(1).
\tag{25.4.31}
$$

 The second follows directly from [(25.1.35)](#equation-labels-and-derivative-energy-an-increasing-clock). For the first the expected terminal bracket of the martingale part of $x(B_s)$ is $o(1)$ by [(25.1.35)](#equation-labels-and-derivative-energy-an-increasing-clock). At any stop $a$ the conditional expected remaining bracket is the Green integral of $|\nabla x|^2$ at $a$, with the Brownian normalization. On pulling back by a disk automorphism taking zero to $a$, this controls the integral of the squared gradient of the pullback on the Euclidean disk of radius $(1+R)/2$, with a fixed positive coefficient. The pullbacks have uniformly bounded first and second derivatives there by Cauchy estimates on the vector functions. If $e_R(a)\ge\eta>0$, then at some point in the radius $R$ disk the gradient has size at least $\eta$ by the line segment estimate. Its square integral on the larger disk has a positive lower bound depending only on $R,\eta$, by the second derivative bound. Use the first hitting time of that oscillation threshold. For each test $e_R$ is continuous inside with zero limit at the boundary. This proves the first assertion.

There are also deterministic radial estimates

<a id="equation-radial-and-dyadic-projection-levels-slow-variation-and-radial-order-2"></a>

$$
\boxed{\quad
  \int\left\{\sup_{0\le r<1} e_R(r\zeta)+
   \sup_{0\le r\le s\le1}(x(r\zeta)-x(s\zeta))_+\right\}
                                      dm(\zeta)=o(1).
        \quad}
\tag{25.4.32}
$$

 For a radius $r<1$, the first hit $a$ of its circle has law $a=r\xi,\ dm(\xi)$, and conditionally on the exit $\zeta$, its law is $P_{r\zeta}(\xi)dm(\xi)$. This assertion can be used at a measurably selected **rational** radius given the exit, by countable partition. Except with probability $O(1/M)$ one has $|a-r\zeta|\le M(1-r)$ by integrating the Poisson kernel. The pseudohyperbolic distance is then bounded by a constant less than one depending only on $M$. If the first supremum in [(25.4.32)](#equation-radial-and-dyadic-projection-levels-slow-variation-and-radial-order-2) exceeds a fixed threshold, select a rational witness on that exit. A ball of fixed radius in the pseudohyperbolic metric about the witness lies in a possibly larger fixed ball about the path hit. Use [(25.4.31)](#equation-radial-and-dyadic-projection-levels-slow-variation-and-radial-order) and then $M\to\infty$. For a radial decrease use a rational pair of witnesses and the same argument at both radii, observing that the path hits are ordered. Continuity and the unit boundary values justify the countable selections. This proves [(25.4.32)](#equation-radial-and-dyadic-projection-levels-slow-variation-and-radial-order-2) without asserting a pathwise nontangential bound on Brownian motion.

<a id="part-radial-and-dyadic-projection-levels-a-nested-deterministic-grid"></a>

#### (ii) A nested deterministic grid

Use any translated dyadic system, fixed for each test, of half-open arcs, with root the circle. For an arc $I$ use $z_I=(1-|I|)\xi_I$ with $\xi_I$ its angular midpoint. Let $\mathcal D_t$ be the partition by the first arcs on each branch with $x(z_I)\ge t$, $0<t<1$. It is finite by the polynomial continuity for each test, and partitions for increasing $t$ refine one another. Write $I_t(\zeta)$ for its cell. The level zero uses the root. On an ordinary path let $a_t$ be the first hit of $x=t$, for levels above the starting value, with $a_0=0$. Let $\zeta$ be the exit. Then

<a id="equation-radial-and-dyadic-projection-levels-a-nested-deterministic-grid"></a>

$$
\begin{aligned}
   x(z_{I_t(\zeta)})&=t+o_{L^1}(1),\\
   \sup_{|r\zeta-z_{I_t(\zeta)}|\le M |I_t(\zeta)|,\
              1-r\ge |I_t(\zeta)|/M}
      |x(r\zeta)-t|&=o_{L^1}(1)\qquad(M\ge4\text{ fixed}).
 \end{aligned}
\tag{25.4.33}
$$

 The estimates are uniform for levels in compact subsets of $(0,1)$. Indeed the cell center, its parent center and the radial point of depth $|I_t|$ have bounded hyperbolic separation. The preceding cell was below level $t$. Apply [(25.4.32)](#equation-radial-and-dyadic-projection-levels-slow-variation-and-radial-order-2), also on the indicated compact hyperbolic neighborhood. At zero use $x(0)=o(1)$.

For $0\le t<s<1$ fixed, take either choice at each level, independently of the choice at the other level,

$$
d_t=d(a_t)\quad\text{or}\quad |I_t(\zeta)|,
     \qquad
     d_s=d(a_s)\quad\text{or}\quad |I_s(\zeta)|.
$$

 One may even draw the two path histories independently conditional on the **same** exit. Then

<a id="equation-radial-and-dyadic-projection-levels-a-nested-deterministic-grid-2"></a>

$$
d_s/d_t\longrightarrow0
                               \quad\text{in probability}.
\tag{25.4.34}
$$

 The conclusion is uniform when the two levels are separated by a fixed positive amount and both are in a fixed compact subinterval of $(0,1)$. Indeed $x((1-d_t)\zeta)=t+o(1)$ in probability in both cases. For a path hit this follows by the Poisson exit estimate $|a_t-\zeta|\le M d_t$ except for probability $O(1/M)$, and [(25.4.31)](#equation-radial-and-dyadic-projection-levels-slow-variation-and-radial-order) or [(25.4.32)](#equation-radial-and-dyadic-projection-levels-slow-variation-and-radial-order-2). If $d_s\ge d_t$, use the second term of [(25.4.32)](#equation-radial-and-dyadic-projection-levels-slow-variation-and-radial-order-2). If $d_s/d_t$ lies between a fixed positive number and one, use the first term of [(25.4.32)](#equation-radial-and-dyadic-projection-levels-slow-variation-and-radial-order-2). This gives [(25.4.34)](#equation-radial-and-dyadic-projection-levels-a-nested-deterministic-grid-2).

Two consequences will be useful. For $s>t$, the arc $I_t(\zeta)$ can be read with probability $1-o(1)$ from $a_s$, using the cell of $a_s/|a_s|$. Indeed the angular error is $o(|I_t|)$ in probability, and the relative boundary strips of width $\eta$ in the stopping partition have total Haar measure at most $2\eta$. Also for each fixed $M\ge1$,

<a id="equation-radial-and-dyadic-projection-levels-a-nested-deterministic-grid-3"></a>

$$
\max_{\substack{J\in\mathcal D_s\\
           {\rm dist}(J,I_t(\zeta))\le M |I_t(\zeta)|}}
              \min(1,|J|/|I_t(\zeta)|)=o_{\Pr}(1),
\tag{25.4.35}
$$

 where distances are shorter circular arc distances. To verify this, exclude the root case of $J$ for late tests. If such a $J$ has length at least $h |I_t|$ for a fixed $h>0$, then $z_J$ lies within bounded hyperbolic distance, depending on $M,h$, of $(1-|J|)\zeta$. Thus the latter has profile at least $s-o(1)$ by [(25.4.32)](#equation-radial-and-dyadic-projection-levels-slow-variation-and-radial-order-2). It cannot be radially earlier than the depth $|I_t|$ point by [(25.4.32)](#equation-radial-and-dyadic-projection-levels-slow-variation-and-radial-order-2)–[(25.4.33)](#equation-radial-and-dyadic-projection-levels-a-nested-deterministic-grid), and cannot be within a fixed depth ratio of it either. The suprema in [(25.4.32)](#equation-radial-and-dyadic-projection-levels-slow-variation-and-radial-order-2) make this argument simultaneous over the neighboring arcs.

<a id="part-radial-and-dyadic-projection-levels-what-remains-after-resampling-at-a-coarser-level"></a>

#### (iii) What remains after resampling at a coarser level

Let $a=a_t$, draw an exit independently with Poisson law $P_a dm$ given that center and all extra data. The marginal of this new exit is again Haar. The hit and new exit have their ordinary joint distribution. For $s>t$ fixed, conditional on all the extra data, the hit and the new exit's cell $I_s$, replace the new exit by uniform measure on $I_s$. Then the **joint** variation distance before and after replacement is $o(1)$. Indeed the distance is bounded by

<a id="equation-radial-and-dyadic-projection-levels-what-remains-after-resampling-at-a"></a>

$$
\mathbb E_a\int|P_a-\mathbb E_{\mathcal D_s}P_a|\,dm
                                =o(1).
\tag{25.4.36}
$$

 On arcs of length at most $\eta d(a)$, the relative oscillation of $P_a$ is $O(\eta)$ by the derivative of its logarithm. On the other arcs use twice their original mass, whose expectation tends to zero by [(25.4.34)](#equation-radial-and-dyadic-projection-levels-a-nested-deterministic-grid-2). This proof also works on subevents of the extra data with the **unnormalized** errors and the same majorant.

There is a continuous version. From the new exit draw a new ordinary history conditional on it, independently given the exit. Observe through $b=a_s$. Conditional on both the coarse data and this history, the exit law is $P_a P_b\,dm/M_{a,b}$, where $M_{a,b}=(1-|a|^2|b|^2)/|1-\bar a b|^2$. It differs from $P_b\,dm$ in variation by at most

<a id="equation-radial-and-dyadic-projection-levels-what-remains-after-resampling-at-a-2"></a>

$$
2\sqrt{\frac{|a|^2(1-|b|^2)}{1-|a|^2|b|^2}} .
\tag{25.4.37}
$$

 To check this take $z=(b+\xi)/(1+\bar b\xi)$ with $\xi$ Haar. The likelihood ratio becomes $|h(\xi)|^2$ for an analytic outer factor

$$
h(\xi)=\sqrt{\frac{1-|a|^2}{1-|a|^2|b|^2}}\,
                    \frac{1+\bar b\xi}{1-\overline{\beta_b(a)}\xi}.
$$

 Its second norm is one, by the displayed integral for $M_{a,b}$ or the geometric series. Since $\int |h|\ge h(0)$, Cauchy–Schwarz on $(|h|-1)(|h|+1)$ proves [(25.4.37)](#equation-radial-and-dyadic-projection-levels-what-remains-after-resampling-at-a-2). Its expectation is $o(1)$ by [(25.4.34)](#equation-radial-and-dyadic-projection-levels-a-nested-deterministic-grid-2). This comparison is with the new history, and without any conditioning on a fine label event of small probability. It does not give variation closeness before making the initial Poisson replacement.

<a id="proposition-dyadic-rectangles-before-and-after-each-label"></a>

### Proposition 25.4.8. Dyadic rectangles before and after each label (conditional)

Assume $S_z\le1$ and regular [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) in both coordinates at the original parent with both marginals Haar. Combine [Proposition 25.2.6](#proposition-interior-tests-on-label-rectangles) with [Proposition 25.4.7](#proposition-radial-and-dyadic-projection-levels). All limits initially hold for fixed finite grids. The dyadic partitions can have arbitrarily many cells even for a fixed grid.

<a id="part-dyadic-rectangles-before-and-after-each-a-measure-constant-on-deterministic-rectangles"></a>

#### (i) A measure constant on deterministic rectangles

Take fixed finite interval partitions of the labels, with $D=\{U\in I,\ V\in J\}$, $I=(a,b]$, $J=(d,c]$. Use $\mathcal D^z_s,\mathcal D^w_t$ of [(25.4.33)](#equation-radial-and-dyadic-projection-levels-a-nested-deterministic-grid), and denote by $R_{s,t}(\zeta,\omega)$ the product cell. Level zero uses the entire circle. For each $I$ ending below one choose a late level $r_I\in(b,1)$, and for each $J$ ending below one choose $l_J\in(c,1)$. Use the terminal level 1 otherwise, meaning no averaging on that coordinate.

There are positive subprobabilities $\sigma_D$ on the torus with the following properties:

<a id="equation-dyadic-rectangles-before-and-after-each-label-a-measure-constant-on-deterministic-rectangles"></a>

$$
\begin{aligned}
   \sigma_D(1)&=\mu(D),\\
   \sum_J(\sigma_{I,J})_z&=|I|m,\qquad
   \sum_I(\sigma_{I,J})_w=|J|m.
 \end{aligned}
\tag{25.4.38}
$$

 Subscripts $z,w$ denote marginals. The measure on each late cell of $(r_I,l_J)$ is constant relative to Haar product whenever both late levels are interior. With just one interior late level, that coordinate is conditionally uniform in its late arc even given the other variable.

For any early levels $s<a,\ t<d$, allowing zero also when the corresponding left endpoint is zero,

<a id="equation-dyadic-rectangles-before-and-after-each-label-a-measure-constant-on-deterministic-rectangles-2"></a>

$$
\boxed{\quad
 \sup_{\{g_B\}}
  \left|\int g_{R_{s,t}}\,d(\sigma_D-\mathbf1_D\mu)\right|=o(1),
 \qquad
       \sum_{B\in\mathcal D_s^z\times\mathcal D_t^w}
                   D_F(\sigma_D|_B)=o(1).
 \quad}
\tag{25.4.39}
$$

 Here $g_B$ ranges independently over the scalar unit ball of the bidisk algebra on each early rectangle. The argument of $g_{R_{s,t}}$ is the physical pair, and $D_F(\lambda)=\sup_{\|G\|_\infty\le1}|\int FG\,d\lambda|$ for algebra columns. In particular the early rectangle probabilities agree in total variation. Taking just the root gives the uniform analytic comparison and the dual test at the same parent. The sum of all $\sigma_D$ has both marginals exactly Haar.

<a id="part-dyadic-rectangles-before-and-after-each-construction-and-proof"></a>

#### (ii) Construction and proof

On $D$ take the independent Poisson begins again of [(25.2.40)](#equation-interior-tests-on-label-rectangles-beginning-again-independently-after-both-hits) at the two upper hits, using an unchanged exit at a terminal level. Denote this sublaw by $\theta_D$. The upper level index on each coordinate is independent of its own path by conditional uniformity of the label. Thus the two marginal sums in [(25.4.38)](#equation-dyadic-rectangles-before-and-after-each-label-a-measure-constant-on-deterministic-rectangles) hold for these sublaws. Now average on the two late partitions, conditionally independently given the cells, to obtain $\sigma_D$. The marginal sums are still exact, since the first grid is common to an entire row of boxes and the second to an entire column. By [(25.4.36)](#equation-radial-and-dyadic-projection-levels-what-remains-after-resampling-at-a),

<a id="equation-dyadic-rectangles-before-and-after-each-label-construction-and-proof"></a>

$$
\|\theta_D-\sigma_D\|_{\rm TV}=o(1).
\tag{25.4.40}
$$

 Indeed use the unrestricted ordinary hit law on each axis as a majorant before restriction to $D$, and take the sum of the two errors. Variation norms have no factor $1/2$.

For [(25.4.39)](#equation-dyadic-rectangles-before-and-after-each-label-a-measure-constant-on-deterministic-rectangles-2), predict the early cells from the histories at the lower hits, using [(25.4.34)](#equation-radial-and-dyadic-projection-levels-a-nested-deterministic-grid-2) and the arc prediction following it. The error probability is $o(1)$ both for the physical pair and for the two began again exits. For the latter statement, on each axis the unrestricted ordinary path through the upper hit followed by an independent Poisson exit still has the ordinary law of the earlier history and exit. Restricting to $D$ costs no more than the unrestricted error. In the root case nothing needs to be predicted. For the functions of the predicted cells apply [(25.2.35)](#equation-interior-tests-on-label-rectangles-moving-four-evaluations) and then the Poisson evaluation at both upper hits. This proves the comparison for $\theta_D$, and [(25.4.40)](#equation-dyadic-rectangles-before-and-after-each-label-construction-and-proof) transfers it. Apply [(25.2.36)](#equation-interior-tests-on-label-rectangles-moving-four-evaluations-2) with independent unit columns including phases on the predicted cells to get the second assertion. These bounds use a single joint prediction error, with no factor depending on the number of cells.

The box designation can also be recovered up to a probability $o(1)$ under $\sum_D\sigma_D$. Use $U^0,V^0$ of [(25.2.33)](#equation-two-stopped-coordinates-what-is-known-after-both-histories-2), clipping their real parts to the unit interval, then use the given box partition. For the original pair the recovery follows by uniformity of individual labels and their second norm approximations. Use [(25.2.41)](#equation-interior-tests-on-label-rectangles-beginning-again-independently-after-both-hits-2) and [(25.4.40)](#equation-dyadic-rectangles-before-and-after-each-label-construction-and-proof) for the new pair. This does not assert variation agreement between $\sigma_D$ and the old $\mathbf1_D\mu$.

<a id="part-dyadic-rectangles-before-and-after-each-point-values-at-further-levels"></a>

#### (iii) Point values at further levels

Fix a box $D$ with both upper endpoints interior. For $r_I\le s<1,\ l_J\le t<1$, write $E_{s,t}$ for averaging with respect to Haar on the product cells, and $C_{s,t}g$ for the step function taking the value $g(z_{I'},w_{J'})$ on each cell $I'\times J'$, using the dyadic centers of [(25.4.33)](#equation-radial-and-dyadic-projection-levels-a-nested-deterministic-grid). The averaging is also conditional expectation under $\sigma_D$ on positive cells by construction. Take any fixed list of $2k+1$ pairs of interior levels increasing strictly in both coordinates, beginning at the two late levels. Use $E_j,C_j$ for these operators in order, starting with $j=0$. Uniformly on scalar or finite vector analytic functions of norm at most one,

<a id="equation-dyadic-rectangles-before-and-after-each-label-point-values-at-further-levels"></a>

$$
\boxed{\quad
 \sum_{i=1}^k\int |C_{2i-1}g-E_{2i-1}g|^2d\sigma_D
                              \le C\,\mu(D)+o_k(1).
       \quad}
\tag{25.4.41}
$$

 The same estimate holds for independent choices of unit analytic functions on each **initial** cell, evaluating the function assigned there at the later centers of its descendants. The functions must be fixed across the list. Here $C$ is absolute, and the limit with subscript $k$ holds for a fixed list before increasing its length. No degree bound occurs.

<a id="part-dyadic-rectangles-before-and-after-each-proof-of-the-sampling-estimate"></a>

#### (iv) Proof of the sampling estimate

Write $p,q,h$ for the preceding, current and following pairs of levels of one of the triples in [(25.4.41)](#equation-dyadic-rectangles-before-and-after-each-label-point-values-at-further-levels). Let $B_p,B_q$ be the corresponding rectangles at a random point of the sublaw $\sigma_D$. Each marginal is dominated by Haar by [(25.4.38)](#equation-dyadic-rectangles-before-and-after-each-label-a-measure-constant-on-deterministic-rectangles). Thus by [(25.4.34)](#equation-radial-and-dyadic-projection-levels-a-nested-deterministic-grid-2) the later side lengths divided by the corresponding earlier ones tend to zero in probability. The point is outside relative boundary strips of width $\eta$ in the earlier partitions except on mass at most $4\eta$. It follows that the product Poisson law $\Pi_q$ from the centers of $B_q$ has mass $o(1)$ outside $B_p$ in first mean. Use the Poisson tail estimate in each coordinate and then $\eta\downarrow0$.

For any function bounded by one on $B_p$, the integral over $B_p$ against $\Pi_q$ changes by $o(1)$ in first mean when the function is replaced by its Haar averages on the $h$ rectangles. To see this, restrict first to the $h$ rectangles meeting the product of the arcs enlarged by $M$ times the respective side lengths of $B_q$. Off this list the product Poisson mass is $O(1/M)$. On this list, [(25.4.35)](#equation-radial-and-dyadic-projection-levels-a-nested-deterministic-grid-3) in each coordinate says that both ratios of fine to current side lengths tend uniformly to zero in probability. The logarithmic derivatives of the two kernels are bounded by a constant divided by the corresponding current length, so the relative oscillation of the density on all listed cells tends to zero in probability. The total variation estimate follows by boundedness of the integrated absolute error and then $M\to\infty$. All these first mean errors are also $o(1)$ in squared mean because the quantities are uniformly bounded.

Consequently

<a id="equation-dyadic-rectangles-before-and-after-each-label-proof-of-the-sampling-estimate"></a>

$$
C_q g-E_p g =
     \int_{B_p}(E_hg-E_pg)\,d\Pi_q+o_{L^2(\sigma_D)}(1).
\tag{25.4.42}
$$

 This uses analytic Poisson evaluation of the function assigned at the initial rectangle, which contains $B_p$. The integral on the right has absolute value bounded by $C M_z M_w(\mathbf1_{B_p}|E_hg-E_pg|)$ at the random point, where the two uncentered one-variable maximal operators use Haar measure. Indeed decompose the kernels into angular annuli of doubling radius starting with the side lengths of $B_q$. The annular upper bounds are summable multiples of averages on arcs containing the point. Equivalently the product averages are bounded by the iterated maximal operator. Its Haar second norm is bounded by the one-dimensional second norm estimate applied twice by Fubini. Apply this bound **separately on each $B_p$** after extending by zero, multiplying by the constant density there, and sum to obtain

$$
\|C_qg-E_qg\|_{L^2(\sigma_D)}^2
            \le C\|E_hg-E_pg\|_{L^2(\sigma_D)}^2+o(1).
$$

 We also used contraction of conditional expectations to bound $\|E_qg-E_pg\|$. The martingale differences on the intervals $[2i-2,2i]$ are orthogonal, and the input has squared norm at most $\mu(D)$. This proves [(25.4.41)](#equation-dyadic-rectangles-before-and-after-each-label-point-values-at-further-levels).

<a id="part-dyadic-rectangles-before-and-after-each-a-gap-and-a-dual-test-in-this-finite-model"></a>

#### (v) A gap and a dual test in this finite model

For $g=F$, every $C_{2i-1}F$ has Euclidean norm at least $\delta$, by the bidisk gap. Thus one may choose a single pair $j$ of levels from the odd list such that

<a id="equation-dyadic-rectangles-before-and-after-each-label-a-gap-and-a-dual-test"></a>

$$
\int (\delta-|E_j F|)_+^2d\sigma_D
                   \le C\mu(D)/k+o_k(1).
\tag{25.4.43}
$$

 Moreover $E_j F$ has mean of norm $o(1)$ in the following sense on **every early grid as in [(25.4.39)](#equation-dyadic-rectangles-before-and-after-each-label-a-measure-constant-on-deterministic-rectangles-2)**:

$$
\sum_{B\ {\rm early}}
                   \left|\int_B E_j F\,d\sigma_D\right|=o(1).
$$

 Use nesting and the constant column tests in [(25.4.39)](#equation-dyadic-rectangles-before-and-after-each-label-a-measure-constant-on-deterministic-rectangles-2). The chosen index can depend on the box. It can be chosen within any fixed open interval of levels strictly after the two late levels in each coordinate.

For the full algebra tests keep the uniform mixture of odd indices. For independent analytic unit columns $G_B$ on the early grid,

<a id="equation-dyadic-rectangles-before-and-after-each-label-a-gap-and-a-dual-test-2"></a>

$$
\left|\frac1k\sum_{i=1}^k
       \int C_{2i-1}(F G_{R_{s,t}})\,d\sigma_D\right|
               \le C\mu(D)/\sqrt k +o_k(1).
\tag{25.4.44}
$$

 Here one evaluates the column of the early cell at the same dyadic center pair as the row. Apply [(25.4.41)](#equation-dyadic-rectangles-before-and-after-each-label-point-values-at-further-levels) to the product and use Cauchy–Schwarz and [(25.4.39)](#equation-dyadic-rectangles-before-and-after-each-label-a-measure-constant-on-deterministic-rectangles-2). The choices are the same across the list of indices. Thus one can have both a small dual norm and the original pointwise gap on an interior finite measure. A sufficiently slow diagonal of finite grids and list lengths retains these conclusions, with errors summed over each grid before passing to the next one.

The conditional means in [(25.4.43)](#equation-dyadic-rectangles-before-and-after-each-label-a-gap-and-a-dual-test) can gain size on a small interval of **profile** levels between the early and late grids. The argument does not bound that gain. Uniform density on a cell after the label gives no uniform density on its ancestors before the label. This is the remaining obstacle to using these averages directly for strictness.

<a id="part-dyadic-rectangles-before-and-after-each-checks-of-the-two-input-computations"></a>

#### (vi) Checks of the two input computations

On 200 polynomial tests in the disk models $w=z^r$, $r=1,2,3,5,12$, with 1024 boundary points, [(25.4.24)](#equation-directional-projections-at-two-centers-directions-before-and-after-dualization-2) for the first coordinate and [(25.4.25)](#equation-directional-projections-at-two-centers-directions-before-and-after-dualization-3)–[(25.4.26)](#equation-directional-projections-at-two-centers-directions-before-and-after-dualization-4) gave absolute errors below $10^{-12}$. The tilted dual projection uses the **full** Hardy projection before multiplying back the two outer denominators. Truncating at index $r$ before this multiplication gives spurious nonzero cross terms. On 300 random pairs of centers of moduli below 0.987, quadrature on 32768 points checked [(25.4.37)](#equation-radial-and-dyadic-projection-levels-what-remains-after-resampling-at-a-2), the normalizer and change of variable (the last with relative scale one plus maximum density) within $10^{-11}$. For the radial model $X_k(z)=k^{-1/2}(z^{2^j})_{0\le j<k}$ the ratio of depths at profiles 0.75 and 0.25 decreased from about 0.100 at $k=6$ to $3.81\cdot10^{-6}$ at $k=36$. This tests the scale mechanism without constructing any failing corona row.

<a id="section-the-volterra-limit-and-analytic-label-kernels"></a>

## 25.5. The Volterra limit and analytic label kernels

Under the stated regularity and failure hypotheses the wandering vector of a coordinate shift yields a limiting integral operator on ordered labels. The Hilbert–Schmidt estimate controls a whole disk path. The resulting triangular projection also acts on joint kernels with an analytic coefficient.

<a id="lemma-the-analytic-half-of-the-wandering-state-and-its-volterra"></a>

### Lemma 25.5.1. The analytic half of the wandering state and its Volterra limit (conditional)

A necessary operator limit under $S_z\le1$ and failure, with a proof in Hilbert–Schmidt norm along the whole disk path. The ordered labels are those of [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber). The derivative and the approximation by a stochastic integral only require small directional covariance.

<a id="part-the-analytic-half-of-the-wandering-statement"></a>

#### (i) Statement

Take the regular tests of [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center)–[(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2), with strictly positive trigonometric polynomial density as in [Proposition 25.1.3](#proposition-ordering-independent-samples-from-one-fiber), $m,\delta$ fixed. The first marginal is Haar, the error has conditional second norm $\le\rho\to0$, $W$ is the wandering space of $M_z$, $X$ the Wold function of $1$. It is a vector polynomial for each such law, by orthogonality of $1$ to $z^n\mathcal H$ above the density degree. We use $x(b)=\|X(b)\|^2,\ x(0)=o(1),\ x(\zeta)=1$ on the circle. Write $J_\zeta:W\to L^2(\mu_\zeta)$ for the physical isometry taking constant wandering vectors to their fiber realizations. All Hilbert–Schmidt norms are denoted by a subscript $2$ on operators. Define

$$
P(t)=X(t)X(t)^*,\qquad
     H(b)=\widehat P(0)+2\sum_{n\ge1}\widehat P(n)b^n ,
                   \qquad |b|\le1 .
$$

 This is an analytic operator polynomial with nonnegative real part, $H(0)\ge0$. It has trace one. With $dA=dx\,dy/\pi,\ \ell(b)=\log(1/|b|^2)$,

<a id="equation-the-analytic-half-of-the-wandering-state-statement"></a>

$$
\|H(0)\|_2=o(1),\qquad
       \boxed{\quad\int\ell\|H'-2X'X^*\|_2^2dA=o(1).\quad}
\tag{25.5.1}
$$

Take disk Brownian motion $b_s$ of generator $\partial\bar\partial$ from zero, with exit $T$, $\zeta=b_T$. Use the label $U(\zeta,w)$ of [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label), exactly uniform on the unit interval given $\zeta$. For $0\le a\le1$ let $K_a^\zeta$ be the integral operator on $L^2(\mu_\zeta)$ with kernel

$$
2\mathbf1_{\{U(\zeta,v)<U(\zeta,w)\le a\}},
$$

 with output variable $w$, input $v$. Then

<a id="equation-the-analytic-half-of-the-wandering-state-statement-2"></a>

$$
\boxed{\quad
   \mathbb E\sup_{0\le s\le T}
     \|J_\zeta H(b_s)J_\zeta^*-K_{x(b_s)}^\zeta\|_2^2=o(1).
       \quad}
\tag{25.5.2}
$$

 The same terminal identification $J_\zeta$ is used throughout a path. This states convergence to twice the Volterra integral on the prefix, with zero action on the orthogonal complement of functions of the label. In particular the limiting squared norm at exit is 2. Operator norm convergence along a randomly sampled path follows as well. No uniformly small trace-norm error is asserted.

<a id="part-the-analytic-half-of-the-wandering-small-covariance-and-the-energy-identity"></a>

#### (ii) Small covariance and the energy identity

Define the positive covariance

$$
C(b)=\Re H(b)-X(b)X(b)^*
              =\mathbb E_b[(X-X(b))(X-X(b))^*].
$$

 Here $\mathbb E_b$ denotes Poisson averaging and $\Re$ on operators is the Hermitian part. We have $\operatorname{tr}C=1-x$ and

<a id="equation-the-analytic-half-of-the-wandering-state-small-covariance-and-the-energy-identity"></a>

$$
\kappa:=\sup_b\|C(b)\|_{\rm op}=o(1).
\tag{25.5.3}
$$

 Indeed in the last line of [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2) take the scalar disk contraction $g(z)=v^*(X(z)-X(b))/2$ for any unit vector $v$, and pair with $v$. The estimate is uniform. Also $\|C(b)\|_2^2\le\kappa$, giving the first assertion of [(25.5.1)](#equation-the-analytic-half-of-the-wandering-state-statement).

Since $\partial\bar\partial C=-X'X'^*$ and $C=0$ at exit, Green's identity for $\|C\|_2^2$ gives

$$
2\int\ell\|\partial C\|_2^2dA
          =2\int\ell X'^* C X'dA-\|C(0)\|_2^2\le2\kappa,
$$

 using $\int\ell\|X'\|^2=1-x(0)$. Now $2\partial C=H'-2X'X^*$, proving [(25.5.1)](#equation-the-analytic-half-of-the-wandering-state-statement). This derivation applies after recentering, with the pole of the Green function moved, since [(25.5.3)](#equation-the-analytic-half-of-the-wandering-state-small-covariance-and-the-energy-identity) is uniform and the boundary norm is unchanged.

For the path proof write $Z_s=X(b_s)$, $dR_s=\|X'(b_s)\|^2ds$, with all processes stopped at exit. The stochastic integral below is entrywise with predictable integrand $Z_s^*$ on the right. By the analytic Itô isometry, the occupation formula with density $\ell\,dA$ and the second-mean maximal inequality,

<a id="equation-the-analytic-half-of-the-wandering-state-small-covariance-and-the-energy-identity-2"></a>

$$
\mathbb E\sup_{s\le T}
       \left\|H(b_s)-2\int_0^s dZ_v\,Z_v^*\right\|_2^2=o(1).
\tag{25.5.4}
$$

 Indeed the expected squared terminal norm of the difference after subtracting the initial value is the integral in [(25.5.1)](#equation-the-analytic-half-of-the-wandering-state-statement). All calculations take place in the finite span of the coefficients of $X$ for each individual test.

<a id="part-the-analytic-half-of-the-wandering-first-passages-approximate-the-integral"></a>

#### (iii) First passages approximate the integral

Fix $k\ge2$. Let $\tau_j$ be the first hitting time of $x=j/k$, $1\le j<k$, on a tail with $x(0)<1/k$. Use $\tau_0=0,\ \tau_k=T$, and $Z_j^\circ=Z_{\tau_j}$. The endpoint increments $D_j=Z_{j+1}^\circ-Z_j^\circ$ satisfy

<a id="equation-the-analytic-half-of-the-wandering-state-first-passages-approximate-the-integral"></a>

$$
\mathbb E\|D_j\|^4\le C(k^{-2}+\kappa).
\tag{25.5.5}
$$

 For any vector chosen at $\tau_j$ of norm at most one, the second moment of its pairing with $D_j$, conditionally at that time, is at most $\kappa$, by conditional Jensen from the terminal value and [(25.5.3)](#equation-the-analytic-half-of-the-wandering-state-small-covariance-and-the-energy-identity). Apply this to $Z_j^\circ$, and use

$$
\|D_j\|^2=x(b_{\tau_{j+1}})-x(b_{\tau_j})
                                    -2\Re (Z_j^\circ)^*D_j.
$$

 The level difference is in $[0,1/k]$. The last level uses the actual terminal value of $X$.

Write $M_k=\max_j\sup_{\tau_j\le s\le\tau_{j+1}}\|Z_s-Z_j^\circ\|$. Doob's fourth moment inequality and [(25.5.5)](#equation-the-analytic-half-of-the-wandering-state-first-passages-approximate-the-integral) give $\mathbb E M_k^4\le C(k^{-1}+k\kappa)$. Replacing $Z_v^*$ by $(Z_j^\circ)^*$ in the integrand of [(25.5.4)](#equation-the-analytic-half-of-the-wandering-state-small-covariance-and-the-energy-identity-2) on that interval costs at most $C(k^{-1}+k\kappa)$ in expected squared supremum. Indeed the isometry and Doob reduce it to the sum of

$$
\mathbb E\int_{\tau_j}^{\tau_{j+1}}
                     \|Z_v-Z_j^\circ\|^2dR_v
                     \le \tfrac12\mathbb E\|D_j\|^4 .
$$

 Use Itô on the fourth power of the norm of the difference. Its drift is at least twice the integrand, since the squared norm has drift $dR$. Thus at the hits there is a simultaneous approximation by the partial sums

$$
2\sum_{i<j}D_i (Z_i^\circ)^* .
$$

 Between hits the extra summand has norm at most $2M_k$; also the difference between $x(b_s)$ and $j/k$ is at most $2M_k+x(0)$. None of these estimates assumes monotonicity between hits.

<a id="part-the-analytic-half-of-the-wandering-physical-identification"></a>

#### (iv) Physical identification

For fixed $k$, [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) gives, simultaneously for the listed $j$,

$$
J_\zeta Z_j^\circ=\mathbf1_{\{U\le j/k\}}+o_{L^2}(1)
$$

 in the law of the path and a terminal conditional sample. This includes zero by $x(0)=o(1)$ and one by $J_\zeta X(\zeta)=1$. The indicators are real, so the conjugation convention in [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) is immaterial. All the fiber norms are bounded by one. The rank-one norm formula now identifies the partial sums, in expected squared Hilbert–Schmidt norm, with kernels

$$
2\sum_{i<j}\mathbf1_{\{i/k<U(\zeta,w)\le(i+1)/k\}}
                                  \mathbf1_{\{U(\zeta,v)\le i/k\}} .
$$

 For any partial sum the squared error from $K_{j/k}^\zeta$ is at most $2/k$, the contribution of ties in a cell. Also $\|K_a^\zeta-K_c^\zeta\|_2^2=2|a^2-c^2|$. Insert the estimates of [Lemma 25.5.1(iii)](#part-the-analytic-half-of-the-wandering-first-passages-approximate-the-integral) and first pass along the tests with $k$ fixed, then send $k$ to infinity. This proves [(25.5.2)](#equation-the-analytic-half-of-the-wandering-state-statement-2).

As a check, $\int\|H(\zeta)\|_2^2dm=2-\|H(0)\|_2^2$ by Parseval, since $\operatorname{tr}P^2=1$. There is no contradiction with $\operatorname{tr}H=1$; the Volterra operator need not be of trace class. Changing the sign in the analytic Fourier projection would reverse the order in the kernel. The use of $dZ\,Z^*$ in [(25.5.4)](#equation-the-analytic-half-of-the-wandering-state-small-covariance-and-the-energy-identity-2) fixes this orientation independently.

A related question concerns the action of the **operator** Hardy projection on general kernels of the labels, including multiplication on the input by the actual row. It is essential to distinguish compression to the analytic fiber from a multiplier acting on the full physical fiber.

<a id="proposition-the-hardy-projection-on-label-kernels-and-the-effect-of"></a>

### Proposition 25.5.2. The Hardy projection on label kernels and the effect of the parent row (conditional)

Assume the regular failing tests at $S_z\le1$ in [Lemma 25.5.1](#lemma-the-analytic-half-of-the-wandering-state-and-its-volterra). We identify the entire Hilbert–Schmidt projection on **fixed** label kernels. The projection keeps the forward triangle. Multiplication by the actual parent row on the input puts **both** triangles on the analytic side. The Poisson statement below holds up to exit along one path, with moving multipliers.

<a id="part-the-hardy-projection-on-label-kernels-operators-and-conclusions"></a>

#### (i) Operators and conclusions

Keep $W,X,J_\zeta,U,b_s,T$ from [Lemma 25.5.1](#lemma-the-analytic-half-of-the-wandering-state-and-its-volterra). Use $\|\cdot\|_2$ on operators for the Hilbert–Schmidt norm. For $f\in L^2([0,1]^2)$ define $K_f^\zeta$ on the physical fiber by the kernel $f(U(\zeta,w),U(\zeta,v))$, output $w$, input $v$, and

$$
T_f(\zeta)=J_\zeta^*K_f^\zeta J_\zeta,\qquad
    f_a(u,v)=f(u,v)\mathbf1_{\{\max(u,v)\le a\}},\qquad
    f^+(u,v)=f(u,v)\mathbf1_{\{u>v\}} .
$$

 Let $\mathcal P$ mean Poisson extension of an operator-valued boundary function and $\Pi_+$ the orthogonal projection onto nonnegative frequencies in $L^2(dm;S_2)$, $S_2$ the Hilbert–Schmidt class. In that norm

<a id="equation-the-hardy-projection-on-label-kernels-and-operators-and-conclusions"></a>

$$
\boxed{\quad \Pi_+ T_f=T_{f^+}+o(1),\qquad
      \Pi_+(T_f A_F)=T_f A_F+o(1).\quad}
\tag{25.5.6}
$$

 In both cases the constant coefficient tends to zero. In particular the squared norm of the negative part of $T_f$ tends to $\|f-f^+\|_{L^2}^2$. Here $A_F$ is the Wold row symbol on the same law. On the full fiber $K_f^\zeta M_F$ need not act through the analytic input projection; the operator used is the one on the compressed input.

For every fixed $f$,

<a id="equation-the-hardy-projection-on-label-kernels-and-operators-and-conclusions-2"></a>

$$
\mathbb E\sup_{s\le T}\left\|
     J_\zeta(\mathcal P T_f)(b_s)J_\zeta^*
               -K_{f_{x(b_s)}}^\zeta\right\|_2^2=o(1).
\tag{25.5.7}
$$

 For arbitrary analytic operator contractions $B:W\to E$ (depending on the disk parameter) and any algebra row $g$ of supremum norm at most one, uniformly including finite lengths and moving spaces,

<a id="equation-the-hardy-projection-on-label-kernels-and-operators-and-conclusions-3"></a>

$$
\boxed{\quad
 \mathbb E\sup_{s\le T}\left\|
   \mathcal P(B T_f A_g)(b_s)
           -B(b_s)(\mathcal P T_f)(b_s) A_g(b_s)\right\|_2^2=o(1).
       \quad}
\tag{25.5.8}
$$

 All three statements are uniform over compact sets of kernels in the indicated second norm. The right multiplier in [(25.5.8)](#equation-the-hardy-projection-on-label-kernels-and-operators-and-conclusions-3) has the specified algebra form. With $g=F$ it may also be followed on the right by any analytic operator contraction. We take separable auxiliary spaces, and bounded analytic symbols with their strong boundary values. One may first take polynomials and use scalar disk dilations, or use the Hilbert boundary values on a countable dense family of inputs.

<a id="part-the-hardy-projection-on-label-kernels-a-direct-projection-proof"></a>

#### (ii) A direct projection proof

Write $Z_s=X(b_s)$ and use first hits $\tau_u$ as in [Lemma 25.5.1(iii)](#part-the-analytic-half-of-the-wandering-first-passages-approximate-the-integral), for fixed rational endpoints including zero and one. For $I=(a,b]$ write

$$
e_I(\zeta)=J_\zeta^*\mathbf1_{\{U\in I\}},\qquad
               D_I=Z_{\tau_b}-Z_{\tau_a}.
$$

 By [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label), $\mathbb E\|e_I-D_I\|^2=o(1)$, and also $\mathbb E\|J_\zeta e_I-\mathbf1_{\{U\in I\}}\|^2=o(1)$, using the best approximation in the isometric range. By [(25.1.26)](#equation-ordering-independent-samples-from-one-fiber-a-bounded-analytic-realization-of-the-2) there is an algebra function $\alpha_I$ of norm at most $1+o(1)$ approximating $\mathbf1_{\{U\in I\}}$ in $L^2(\mu)$, by differencing prefixes. The real interval bound on each prefix suffices. Thus

<a id="equation-the-hardy-projection-on-label-kernels-and-a-direct-projection-proof"></a>

$$
e_I=A_{\alpha_I}X+o_{L^2(dm;W)}(1),\qquad
             e_I^*=X^* A_{\alpha_I}+o_{L^2(dm;W^*)}(1).
\tag{25.5.9}
$$

 For the second relation use the conjugate of the scalar approximant on the physical fiber before projection; the target is real. These formulas use $J_\zeta X(\zeta)=1$ and $J_\zeta A_g(\zeta)=M_{g(\zeta,\cdot)}J_\zeta$ componentwise, which follow by shifting the conditional pairings in the Wold representation. All vector norms on the right, including the approximants, are bounded pointwise.

Take $f=\mathbf1_{I\times J}$ with $I$ later than $J$, disjoint. Then $T_f=e_I e_J^*$. Test against any analytic Hilbert–Schmidt function $R$ of second norm at most one in the bilinear trace pairing. We claim

<a id="equation-the-hardy-projection-on-label-kernels-and-a-direct-projection-proof-2"></a>

$$
\int e_J^*R e_I\,dm=o(1) .
\tag{25.5.10}
$$

 Replace $e_J$ by $D_J$ and $e_I$ by $A_{\alpha_I} X$. The errors are uniform by Cauchy–Schwarz. The first vector $D_J$ is known at $\tau_a$, the start of $I$. The analytic function $R A_{\alpha_I} X$ is conditionally averaged by evaluation at $b_{\tau_a}$. The vector $A_{\alpha_I}(b_{\tau_a})X(b_{\tau_a})$ is $o(1)$ in second mean, because the terminal vector approximates $D_I$, of conditional mean zero at $\tau_a$. The stopped $R$ still has second norm at most one. This proves [(25.5.10)](#equation-the-hardy-projection-on-label-kernels-and-a-direct-projection-proof-2), which is exactly smallness of the nonpositive projection. All uses of optional sampling here are for Hardy functions evaluated by their terminal conditional expectations.

Take adjoints for the other triangle. Disjoint rational rectangles span a dense subspace off the null diagonal. The operator norm as a map from kernel $L^2$ to $L^2(dm;S_2)$ is at most one, by conditional uniformity and compression. For any fixed kernel we even have

$$
\int\|J_\zeta T_f J_\zeta^*-K_f^\zeta\|_2^2dm=o(1)
$$

 by the indicator-vector approximation on rectangles and the same density argument. This proves the first projection claim and the limiting norm. It is independent of the stochastic integral proof of the orientation in [Lemma 25.5.1](#lemma-the-analytic-half-of-the-wandering-state-and-its-volterra).

For the second claim take **any** rectangle. By commutation on the scalar entries,

$$
T_f A_F=A_{\alpha_I}X\, X^* A_F A_{\alpha_J}^{\oplus m}
                                                     +o_{L^2(S_2)}(1).
$$

 On the boundary the row $X^*A_F$ is within $\rho$ of the bounded analytic row $L$ with $L(0)=0$ of [Lemma 40.5.3](harmonic-metrics-and-kernel-projections.md#lemma-pathwise-coupled-energy-and-a-signed-koszul-identity), by [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). This gives an analytic approximant with zero constant term. The same density argument gives the second part of [(25.5.6)](#equation-the-hardy-projection-on-label-kernels-and-operators-and-conclusions).

<a id="part-the-hardy-projection-on-label-kernels-simultaneous-poisson-comparison"></a>

#### (iii) Simultaneous Poisson comparison

For disjoint rational rectangles, $(\mathcal P T_f)(b_s)$ is within $o(1)$ in expected squared supremum of

$$
(Z_{s\wedge\tau_b}-Z_{s\wedge\tau_a})
       (Z_{s\wedge\tau_d}-Z_{s\wedge\tau_c})^*,
              \qquad I=(a,b],\quad J=(c,d] .
$$

 Indeed at exit use [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) as above. The displayed process is a martingale, since the two stochastic increments have disjoint active times. Doob's inequality gives the claim. Uniformly along the path, after applying $J_\zeta$, the stopped increment of $I$ approximates $\mathbf1_{\{U\in I,\ U\le x(b_s)\}}$ in expected squared supremum of fiber norms. To see this, take a fine fixed grid containing the endpoints. At grid hits this follows by [(25.1.21)](#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label), and between successive hits use $M_k$ from [Lemma 25.5.1(iii)](#part-the-analytic-half-of-the-wandering-first-passages-approximate-the-integral). The error in the squared norm of a prefix difference is precisely the difference of prefix lengths in absolute value. Pass along the sequence before refining the grid. Products of bounded vectors give [(25.5.7)](#equation-the-hardy-projection-on-label-kernels-and-operators-and-conclusions-2) for these rectangles. The extension to all kernels uses $\|\mathcal P T_f\|_2\le\|f\|_{L^2}$ everywhere and the same bound on compressed prefix kernels.

For [(25.5.8)](#equation-the-hardy-projection-on-label-kernels-and-operators-and-conclusions-3) the key estimate needs no grid. Write $\tau=o(1)$ for the uniform discrepancy in the last part of [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2), with arbitrary finite row lengths by the row version of the argument of [Proposition 36.1.1(ii)](normal-actions-at-the-slice-threshold.md#part-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar-hypothesis). To see the uniformity directly, use $Q_b$ of [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2). For every constant unit vector in the input of $A_g$, the Poisson second mean of $(I-A_{Q_b}^{\oplus d})v$ is $o(1)$, by the half-disk bound and the symbol value $I$ at $b$, summing with the squared norms of the components of $v$. Thus insertion of $A_{Q_b}$ after $X^*$ costs $o(1)$ by commutation and Cauchy–Schwarz. The row $X^* A_{Q_b}$ on the boundary is within $o(1)$ uniformly of an analytic row by [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) and the column budget. Hence the new mean is within $o(1)$ of $(\mathbb E_b X^*A_{Q_b})A_g(b)$. The same constant-vector argument gives $\mathbb E_b X^* A_{Q_b}=X(b)^*+o(1)$. For $P=X X^*$, any analytic operator contraction $B$, and algebra row $g$, we have

<a id="equation-the-hardy-projection-on-label-kernels-and-simultaneous-poisson-comparison"></a>

$$
\sup_b\|\mathcal P(B P A_g)(b)
                   - B(b)X(b)X(b)^*A_g(b)\|_2\le\sqrt{2\tau}.
\tag{25.5.11}
$$

 Each difference has trace norm at most two by the rank-one formula. Its operator norm is at most $\tau$. Indeed pair on the output with a unit vector $y$ and use the scalar factor $a(t)=y^* B(t)X(t)$ multiplying $g$ in the discrepancy estimate. For bounded analytic $a$ use $a(rt)$ first and pass to the limit by dominated convergence. The argument also proves the estimate with $g=F$ followed by any analytic contraction, using the bounded analytic row $L$ in place of $X^* A_F$ and its uniform disk discrepancy from [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by). In that case use $O(\rho+\tau')$ in place of $\tau$, for the error $\tau'$ in [(25.1.18)](#equation-ordering-independent-samples-from-one-fiber-a-level-is-almost-determined-by).

For a rectangle substitute $A_{\alpha_I}P A_{\alpha_J}$ for $T_f$ by [(25.5.9)](#equation-the-hardy-projection-on-label-kernels-and-a-direct-projection-proof), at cost $o(1)$ in second norm. In the Poisson extensions the maximal cost tends to zero by Doob, even after the bounded left and right multipliers. Apply [(25.5.11)](#equation-the-hardy-projection-on-label-kernels-and-simultaneous-poisson-comparison) first with $B A_{\alpha_I}$ and $\alpha_J g$, and again with $A_{\alpha_I}$ and $\alpha_J$, rescaling by the common bounds. With $g=F$ and an additional right contraction commute $\alpha_J$ through $F$ before using the stated version. This proves [(25.5.8)](#equation-the-hardy-projection-on-label-kernels-and-operators-and-conclusions-3). Density and finite nets give all the compact uniformities.

<a id="part-the-hardy-projection-on-label-kernels-what-the-projection-does-not-give"></a>

#### (iv) What the projection does not give

A uniform analytic pointwise inverse on the input would turn the second statement of [(25.5.6)](#equation-the-hardy-projection-on-label-kernels-and-operators-and-conclusions) into analyticity of the missing triangle and give a contradiction. The frozen disk inverses do not supply such an analytic symbol. Even for the off-diagonal rank-one rectangles neither the first statement nor [(25.5.8)](#equation-the-hardy-projection-on-label-kernels-and-operators-and-conclusions-3) gives permission to insert an arbitrary nonanalytic right multiplier. The order is essential, as the two opposite triangles have orthogonal limiting Hardy projections.

A further test is to use the triangular projection with several analytic rows and take operator products before projection. A useful bound would keep the full kernel norm instead of paying the number of cells, and would preserve the same parent when comparing both orientations.

<a id="proposition-joint-analytic-multipliers-on-the-two-label-kernels"></a>

### Proposition 25.5.3. Joint analytic multipliers on the two label kernels (conditional)

Under the regular tests and $S_z\le1$ of [Proposition 25.5.2](#proposition-the-hardy-projection-on-label-kernels-and-the-effect-of). The coefficient may depend analytically on the base and both leaves of the two-edge star, vary along the sequence and have increasing Hilbert dimension. There is no cost for the number of terms in a separated expansion.

<a id="part-joint-analytic-multipliers-on-the-two-the-operator-identities"></a>

#### (i) The operator identities

Let $g$ be any scalar tridisk algebra contraction, with variables $z,w,v$ in that order. Write $T_{f,g}=J_\zeta^* K_{f,g}^\zeta J_\zeta$, using the kernel

$$
f(U(\zeta,w),U(\zeta,v))\,g(\zeta,w,v)
$$

 on the fiber of [Proposition 25.5.2](#proposition-the-hardy-projection-on-label-kernels-and-the-effect-of). Take $f$ fixed in $L^2([0,1]^2)$. For a polynomial presentation $g=\sum_j p_j(z,w)q_j(z,v)$ write

$$
\Phi_g(b)Y=\sum_j A_{p_j}(b) Y A_{q_j}(b),
                      \qquad Y\in S_2(W).
$$

 This is an analytic contraction-valued function on the disk, independent of presentation and well defined by uniform extension. With $\Pi_{>0}$ the strictly positive frequency projection,

<a id="equation-joint-analytic-multipliers-on-the-two-label-the-operator-identities"></a>

$$
\begin{aligned}
   & T_{f,g}=\Phi_g T_f+o_{L^2(S_2)}(1),\\
   & \Pi_{>0}T_{f^+,g}=T_{f^+,g}+o_{L^2(S_2)}(1),\\
   & \Pi_{>0}(T_{f,g} A_F)=T_{f,g} A_F+o_{L^2(S_2)}(1).
\end{aligned}
\tag{25.5.12}
$$

 For any Hilbert-valued algebra contraction $g=(g_i)$ read the conclusions componentwise, with errors tending to zero **in the sum of squares**. All estimates are uniform over these $g$ and compact sets of $f$. For the Brownian disk path of [Proposition 25.5.2](#proposition-the-hardy-projection-on-label-kernels-and-the-effect-of),

<a id="equation-joint-analytic-multipliers-on-the-two-label-the-operator-identities-2"></a>

$$
\mathbb E\sup_{s\le T}\|
    (\mathcal P T_{f,g})(b_s)
          - \Phi_g(b_s)(\mathcal P T_f)(b_s)\|_2^2=o(1).
\tag{25.5.13}
$$

 Here and below the norm includes all Hilbert components. With $f=1$ there is an interior version uniform over the entire disk,

<a id="equation-joint-analytic-multipliers-on-the-two-label-the-operator-identities-3"></a>

$$
\sup_b\|(\mathcal P T_{1,g})(b)
             -\Phi_g(b)(X(b)X(b)^*)\|_2=o(1).
\tag{25.5.14}
$$

<a id="part-joint-analytic-multipliers-on-the-two-the-action-on-the-hilbertschmidt-class"></a>

#### (ii) The action on the Hilbert–Schmidt class

For a polynomial $g$, in boundary values $\Phi_g(\zeta)Y$ equals the compression by $J_\zeta$ of the kernel of $J_\zeta Y J_\zeta^*$ multiplied by $g(\zeta,w,v)$. This follows from the exact intertwining on the input and its adjoint $A_p=J_\zeta^*M_pJ_\zeta$ on the output. Hence the norm of the map is at most one by the isometry between kernels and Hilbert–Schmidt operators, also for the joint map with all components. The maximum principle for scalar pairings gives the interior bound. This also proves independence and uniform extension, first for finite component lists. Compactness of the range of a continuous Hilbert-valued symbol gives uniform finite-dimensional approximation for each symbol. A componentwise right factor $A_F$ changes the source of the kernel to $W^m$. Use $A_q^{\oplus m}$ on this side for the corresponding action $\Phi_g^{[m]}$. Its bound is unchanged and

$$
(\Phi_g Y)A_F=\Phi_g^{[m]}(Y A_F) .
$$

 The first identity of [(25.5.12)](#equation-joint-analytic-multipliers-on-the-two-label-the-operator-identities) follows from [Proposition 25.5.2(ii)](#part-the-hardy-projection-on-label-kernels-a-direct-projection-proof), which gives $J_\zeta T_f J_\zeta^*=K_f^\zeta+o_{L^2(S_2)}(1)$. The other two follow by multiplying the strictly analytic approximants of [(25.5.6)](#equation-the-hardy-projection-on-label-kernels-and-operators-and-conclusions) by these analytic contractions. This argument bounds errors in a growing list of outputs without summing their individual upper estimates.

<a id="part-joint-analytic-multipliers-on-the-two-joint-poisson-comparison"></a>

#### (iii) Joint Poisson comparison

For $f=1,\ T_1=XX^*$ exactly, and the first formula of [(25.5.12)](#equation-joint-analytic-multipliers-on-the-two-label-the-operator-identities) is exact. For clarity take scalar polynomial $g$ and let $(e_l)$ be an orthonormal basis of $W$. Define the analytic row in $z,v$

$$
a_l(z,v)= e_l^* A_{g(\cdot,\cdot,v)}(z)X(z).
$$

 Its pointwise Euclidean norm is at most one. At each boundary point, the rows $e_l^* T_{1,g}$ are precisely $X^* A_{a_l}$, by the separated formula. At $b$ the corresponding rows of $\Phi_g(b)(X(b)X(b)^*)$ are $X(b)^*A_{a_l}(b)$. Here scalar factors in $z$ alone act as scalar multiples of the identity in the Wold calculus. Apply the row discrepancy of [Proposition 25.5.2(iii)](#part-the-hardy-projection-on-label-kernels-simultaneous-poisson-comparison) to an arbitrary finite sublist of $a_l$. The norm of the resulting scalar-output row difference is the square root of the sum of squared norms of these component rows, hence gives the required Hilbert–Schmidt estimate. For analytic scalar coefficients in $z$ having only Hardy boundary values, insert their common radial dilates in $a_l$, leaving the variable $v$ alone. These rows are still contractive. For polynomials in $v$ bounded convergence on the finite coefficient lists justifies the boundary limit. With vector-valued $g$, use both indices $l,i$ in this test, since

$$
\sum_i \|A_{g_i(\cdot,\cdot,v)}(z)X(z)\|^2\le1 .
$$

 Taking all finite sublists and passing by uniform approximation proves [(25.5.14)](#equation-joint-analytic-multipliers-on-the-two-label-the-operator-identities-3).

For a rational rectangle $I\times J$, replace $T_{f,g}$ by $T_{1,g'}$, $g'=g\alpha_I(z,w)\alpha_J(z,v)$ of [Proposition 25.5.2(ii)](#part-the-hardy-projection-on-label-kernels-a-direct-projection-proof). Boundedness and the physical second norm estimates on the two indicators give an $o(1)$ error in second norm. Doob's inequality controls the maximal error of its Poisson extension. Apply [(25.5.14)](#equation-joint-analytic-multipliers-on-the-two-label-the-operator-identities-3) to $g'$ and to $\alpha_I\alpha_J$, with rescaling. The identity $\Phi_{g'}=\Phi_g\Phi_{\alpha_I\alpha_J}$ follows first on polynomials by commutation, then by continuity. This proves [(25.5.13)](#equation-joint-analytic-multipliers-on-the-two-label-the-operator-identities-2) for these rectangles. For general $f$, use linearity and the uniform bound $\|T_{f,g}(\zeta)\|_2\le\|f\|_{L^2}$ by conditional uniformity. The same bounds give compact uniformity.

<a id="part-joint-analytic-multipliers-on-the-two-scope"></a>

#### (iv) Scope

No inverse on the early output can remove $A_F$ on the late input in [(25.5.12)](#equation-joint-analytic-multipliers-on-the-two-label-the-operator-identities) just by commutation. In particular, a joint analytic coefficient solving on the earlier mark of an ordered pair is consistent with these conclusions. One possibility is to reconstruct a whole matrix of losing-edge inverses from a common bounded column and to keep operator norm control at every fixed finite grid.

---

[Previous · Ordered paths and singular tests](ordered-paths-and-singular-tests.md) | [Next · Ordered weights and exponents](ordered-weights-and-exponents.md)
