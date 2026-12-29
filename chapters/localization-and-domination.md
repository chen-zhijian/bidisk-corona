# Chapter 39. Localization and domination

[The bidisk corona problem](../README.md) · Volume VIII. Extremal structure and obstructions to uniformity

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/failure-structure.html#chapter-localization-and-domination) · [PDF](../books/failure-structure.pdf#page=78) · [LaTeX](../books/failure-structure.tex) · [Bibliography](../references.md)

A relative norming inequality compares a row functional with the integral of the size of the testing column under the same law. This permits more localization than an absolute bound by the uniform norm. The chapter develops the comparison on arcs, rectangles and reweighted slice laws, then uses conditional information to measure the cost of the localization.

- [§39.1 Norming Hankel operators and localized tests](#section-norming-hankel-operators-and-localized-tests)
- [§39.2 Geometric order and graph localization](#section-geometric-order-and-graph-localization)
- [§39.3 Delayed marginals on arcs](#section-delayed-marginals-on-arcs)
- [§39.4 Prescribed constraints and balanced cuts](#section-prescribed-constraints-and-balanced-cuts)
- [§39.5 Rectangular costs and conditional information](#section-rectangular-costs-and-conditional-information)
- [§39.6 Mass, smoothing and complex slice laws](#section-mass-smoothing-and-complex-slice-laws)
- [§39.7 Relative overlap and prediction tests](#section-relative-overlap-and-prediction-tests)

<a id="section-norming-hankel-operators-and-localized-tests"></a>

## 39.1. Norming Hankel operators and localized tests

A norming Hankel operator places several frequency cuts on a common space. A row version of the test dispenses with the choice of an inverse. The scalar damping example illustrates how an invertible row can be missed by a restricted test.

<a id="proposition-a-norming-hankel-operator-and-simultaneous-cuts"></a>

### Proposition 39.1.1. A norming Hankel operator and simultaneous cuts (conditional)

The first part uses only a hypothetical failure for fixed $m,\delta$. The projection conclusion in [Proposition 39.1.1(ii)](#part-a-norming-hankel-operator-and-simultaneous-a-uniform-operator-estimate-at-equality) assumes $S_z\le1$ at those parameters. Throughout, $A=A(\mathbb D^2)$ and the row $F$ satisfies $\delta\le |F|\le1$ on the closed bidisk.

<a id="part-a-norming-hankel-operator-and-simultaneous-a-choice-of-tests-for-any-fixed-row-length"></a>

#### (i) A choice of tests for any fixed row length

Let $K=K(F)$ be the infimum of algebra supremum norms in $FG=1$. It is finite for each row by the maximal ideal theorem. Consider a sequence with $K\to\infty$, write $\lambda=1/K$, and take algebra columns $g$ with $Fg=\lambda,\ \|g\|_\infty\le1+o(1)$. There are probabilities $\sigma$ on the torus, having positive polynomial densities if desired, with

<a id="equation-a-norming-hankel-operator-and-simultaneous-cuts-a-choice-of-tests-for-any"></a>

$$
\inf\{\|Y\|_{L^2(\sigma)}:Y\in A^m,\ FY=\lambda\}=1+o(1).
\tag{39.1.1}
$$

 Indeed use the convex separation of continuous pointwise majorants of squared solution norms from the open set below $1-\epsilon$. The separating functional is positive since the majorants are upward closed. Normalize it and let $\epsilon\downarrow0$ along the sequence. To impose regularity use the smoothing and rotational transfer in [Proposition 11.4.3(iv)](semigroup-curves-and-concentrated-measures.md#part-finite-triangular-tests-with-an-exact-passing-from-disk-multipliers-to-the-two-suprema) for each fixed row. More explicitly, if arbitrarily fine positive approximate identities allowed norms below the original infimum by a fixed amount, average to find a rotation tending to the identity retaining a fixed improvement. Correct the rotated row error by the fixed algebra inverse of the original row. This contradicts the original infimum.

Write $\mathcal H=\overline A^{L^2(\sigma)}$, $\mathcal R=\ker M_F\subset\mathcal H^m$, and $\mathcal L=L^2(\sigma;\mathbb C^m)\ominus\mathcal R$. Let $U_a$ denote multiplication by $a\in A$ on $\mathcal H$, and $C_a=P_\mathcal L M_a|_\mathcal L$. These compressions form a contractive representation because $\mathcal R$ is invariant. Set

$$
D=P_\mathcal L M_g|_\mathcal H .
$$

 Then

<a id="equation-a-norming-hankel-operator-and-simultaneous-cuts-a-choice-of-tests-for-any-2"></a>

$$
\begin{aligned}
  &\|D\|\le1+o(1),\qquad D1=g+o(1),\qquad \|D1\|=1+o(1),\\
  &D U_a=C_a D,\qquad
    D U_{F_i}=C_{F_i}D=\lambda P_\mathcal L J_i|_\mathcal H .
 \end{aligned}
\tag{39.1.2}
$$

 Here $J_i$ inserts in the $i$-th component. The first line follows from [(39.1.1)](#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-choice-of-tests-for-any) by Pythagoras, since algebra solutions are dense among Hilbert solutions by approximation and correction by a fixed inverse. The second follows from $F_i g-\lambda e_i\in\ker M_F$. In particular $\|D^*D1-1\|=o(1)$ by the norm bound. Though $D$ takes values in $\mathcal H^m\ominus\mathcal R$, using the larger space $\mathcal L$ makes $C_p^*$ an isometry for any inner coordinate $p=z,w$. Put $U=U_p,\ V=C_p^*$, so $D U=V^* D$. This is the Hankel identity. On the pure shift parts the matrix of $D$ is constant on each anti-diagonal.

Projection onto the unitary part of $V$ contributes $o(1)$ in operator norm. To see this choose an individual $N$ with $p^N=FZ$ at uniformly bounded cost by [Proposition 24.1.1(i)](ordered-paths-and-singular-tests.md#part-uniform-division-along-chains-of-powers-a-finite-chain-for-one-row). Then $\|V^{*N}D\|=\|D U^N\|\le C\lambda$ by [(39.1.2)](#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-choice-of-tests-for-any-2). The same argument applies to any unitary part in the source, though $U$ is pure for regular measures.

For a pair one may alternatively take the scalar symbol of [§20.3(xi)](stochastic-tests-and-representing-laws.md#subsection-transport-through-representing-measures-an-implication-for-the-two-entry-problem). Normalize the symbol by its distance to $A$ and subtract an algebra approximant to approach norm one. The distance diverges under failure by the displayed correction there. Multiplying that symbol by either entry of $F$ gives distance $o(1)$ to $A$, by the defining decomposition. A norming annihilating measure and projection onto $\mathcal H^\perp$ then give a scalar Hankel operator of norm tending to one with the smallness in [(39.1.2)](#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-choice-of-tests-for-any-2). The column construction above avoids choosing a phase or imposing any conclusion about analytic powers of it.

<a id="part-a-norming-hankel-operator-and-simultaneous-a-uniform-operator-estimate-at-equality"></a>

#### (ii) A uniform operator estimate at equality

Assume $S_z\le1$. For either coordinate, let $P_N=I-U^N U^{*N}$ and $Q_N=I-V^N V^{*N}$. Then

<a id="equation-a-norming-hankel-operator-and-simultaneous-cuts-a-uniform-operator-estimate-at-equality"></a>

$$
\boxed{\quad\sup_{N\ge1}\|Q_N D-D P_N\|\to0,\qquad
 \sup_{N\ge1}\big(\|D(P_{2N}-P_N)\|+
                    \|(Q_{2N}-Q_N)D\|\big)\to0 .\quad}
\tag{39.1.3}
$$

 Also $\|D P_1\|+\|Q_1 D\|\to0$. All are operator norms, including on inputs which need not themselves be singular.

Here is a direct verification. Write $T=U^*$ or $T=V^*=C_p$. On the first space take the adjoint action $R_a=U_a^*$, and on the second take $R_a=C_a$, so $R_p=T$. These commuting families have the same bounds under [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), since the identity can also be used after conjugation of scalars. On the first side consider any $u=D^*v$ with $\|v\|\le1$, and on the second $u=Dv$ with $\|v\|\le1$. In both cases $\|R_{F_i}u\|\le\lambda$. Choose $F G_N+p^{2N}H_N=p^N$ with $\|H_N\|\le1+o(1)$, $\lambda\sup_N\|G_N\|=o(1)$ by [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) and a slow diagonal choice independent of $N$. Put $a_N=p^N H_N$. Then

$$
T^N R_{a_N}u=T^N u+o(1),\qquad
        \|R_{a_N}u\|\le(1+o(1))\|T^N u\|.
$$

 The projection onto the range of $T^{*N}$ is $T^{*N}T^N$. Pythagoras gives

<a id="equation-a-norming-hankel-operator-and-simultaneous-cuts-a-uniform-operator-estimate-at-equality-2"></a>

$$
R_{a_N}u=T^{*N}T^N u+o(1).
\tag{39.1.4}
$$

 Also $\|T^N u\|\le(1+o(1))\|T^{2N}u\|+o(1)$, giving the octave estimates. Use $n=0,D=1$ in [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) for the first slots. All errors are uniform on the indicated unit balls. Taking adjoints on the first side of [(39.1.4)](#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-uniform-operator-estimate-at-equality-2) gives

$$
D(I-P_N)=D U_{a_N}+o(1)=C_{a_N}D+o(1)=(I-Q_N)D+o(1).
$$

 This proves [(39.1.3)](#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-uniform-operator-estimate-at-equality).

In particular if $X=1,\ Y=D1$, then

<a id="equation-a-norming-hankel-operator-and-simultaneous-cuts-a-uniform-operator-estimate-at-equality-3"></a>

$$
\sup_N |\|P_N X\|^2-\|Q_N Y\|^2|\to0,\qquad
 \sup_N\| Q_N Y-g P_N X\|\to0 .
\tag{39.1.5}
$$

 Indeed $D^*Q_N Y=P_N D^*D X+o(1)=P_N X+o(1)$. The first equality of [(39.1.5)](#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-uniform-operator-estimate-at-equality-3) follows by pairing with $X$; the second follows by Pythagoras applied to $P_\mathcal L(g P_N X)$ and [(39.1.3)](#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-uniform-operator-estimate-at-equality). These are matching cumulative distributions for a particular norming pair, with the second frequency counted in the **opposite** shift. They do not assert matching ordinary Hardy frequencies of $1$ and the analytic vector $g$ on $\mathcal H^m$.

<a id="part-a-norming-hankel-operator-and-simultaneous-a-matrix-hankel-obstruction"></a>

#### (iii) A matrix Hankel obstruction

The combination of the Hankel identity, the two operator estimates in [(39.1.3)](#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-uniform-operator-estimate-at-equality), and norm attainment does not imply vanishing of the whole operator. Here is an explicit finite-rank example, with both shift multiplicities $d$. It does **not** implement [(39.1.2)](#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-choice-of-tests-for-any-2) for bidisk rows.

For $d\ge3$ use $L_j=2^j,\ 1\le j\le d$. Let $A_d$ have zero diagonal and entries $1/|i-j|$ off it. Its norm is comparable with $\log d$, by the maximum row sum and the test on the constant vector. Write $B=A_d/\|A_d\|$. On $H^2(\mathbb C^d)$ use the Hankel matrix with $(i,j)$ entry at time indices $a,b\ge0$ given by

<a id="equation-a-norming-hankel-operator-and-simultaneous-cuts-a-matrix-hankel-obstruction"></a>

$$
B_{ij}\,\mathbf1_{\{a+b=L_i+L_j\}}.
\tag{39.1.6}
$$

 Each input coefficient is at $b=L_j+k$ for a unique integer $k$. For this $k$ the output lies at $a=L_i-k$, giving precisely the compression of $B$ to the indicated nonnegative indices. Distinct $k$'s are orthogonal in both domain and range. The norm is one, attained in the $k=0$ block.

On the full index list the norm of the rectangle $1\le i\le h< j\le d$ in $A_d$ is bounded independently of $h,d$. After reversal of the rows this is a submatrix of $(1/(s+t+1))_{s,t\ge0}$. Use Schur weights $(s+1)^{-1/2}$, splitting the sum at $t=s$. The same bound holds on the transpose. An individual row or column also has bounded Euclidean norm. For a cut $a<N\le b$, in the offset $k$ block we need

$$
k\le L_i<N+k,\qquad L_j\ge N-k,\qquad L_j\ge-k .
$$

 For $k\le0$ the lists are ordered across the cut at $N$. For $0<k<N/2$ their overlap is confined to $[N-k,N+k)$, containing at most two powers of two. For $k\ge N/2$ all the allowed rows are in $[k,N+k)$, again containing at most two powers of two. Thus these crossing rectangles have norm $O(1/\log d)$ in $B$, by using the ordered estimate and the boundedly many single rows. The reverse crossing follows by transposition and changing the sign of $k$. This proves the first estimate of [(39.1.3)](#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-uniform-operator-estimate-at-equality) for [(39.1.6)](#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-matrix-hankel-obstruction). For an octave $N\le b<2N$ one has $N-k\le L_j<2N-k$. If $k<N/2$ there are at most two such powers. If $k\ge N/2$ there can be many columns, but $L_j< 3N/2$ while $L_i\ge k\ge N/2$. Use the ordered rectangle and boundedly many overlapping indices as above. This and transposition prove the other estimate of [(39.1.3)](#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-uniform-operator-estimate-at-equality). At time zero there is at most one column or row for each offset. This proves all the assertions.

More quantitatively, a band of $l$ consecutive dyadic slots can be controlled on either side of an arbitrary operator with [(39.1.3)](#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-uniform-operator-estimate-at-equality) by $O(\sqrt l)$ times the largest octave bound, by Cauchy–Schwarz. For [(39.1.6)](#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-matrix-hankel-obstruction) the full norm remains one. Thus any exclusion of failure from [(39.1.3)](#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-uniform-operator-estimate-at-equality) needs more than the two one-variable cut estimates, even at the operator level. In [(39.1.2)](#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-choice-of-tests-for-any-2) there are two commuting coordinates, a common scalar row with gap, and a column of analytic multipliers.

<a id="proposition-localized-tests-on-the-high-projections"></a>

### Proposition 39.1.2. Localized tests on the high projections (conditional)

Assume $s(m,\delta)=S_z(m,\delta)\le1$. Use regular tests [(36.1.1)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests), [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3), [(36.1.11)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-the-projections-in-physical-space)–[(36.1.14)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail-3) and [Proposition 36.1.2(iv)](normal-actions-at-the-slice-threshold.md#part-scalar-localization-on-the-limiting-null-a-one-coordinate-degree-bound-on-a-moving-tail). Thus $A=A(\mathbb D^2)$, $\delta\le|F|\le1$ on the closed bidisk, $\mathcal H$ is the closure of $A$ in $L^2(\sigma)$ for a probability of bounded positive density and bounded reciprocal, and $x\in\mathcal H$, $\|x\|\le1$, $\|M_F^*x\|\to0$ along a sequence. The bounds on the densities can vary without restriction.

<a id="part-localized-tests-on-the-high-projections-a-local-first-norm-estimate"></a>

#### (i) A local first-norm estimate

For $p=z,w$ write $E_k^p=M_{p^k}M_{p^k}^*$ on $\mathcal H$. At arbitrary moving integers $S,R\ge1$ put

$$
y=E_S^z E_R^w x,\qquad \lambda=|y|^2\sigma,\qquad
        D_F(\kappa)=\sup_{\|G\|_\infty\le1,G\in A^m}
                                     \left|\int FG\,d\kappa\right|.
$$

 For a grid of $S$ equal half-open arcs in $z$ and $R$ in $w$, translated independently and uniformly in the two angles, the rectangles $B$ satisfy

<a id="equation-localized-tests-on-the-high-projections-a-local-first-norm-estimate"></a>

$$
\boxed{\quad \mathbb E\sum_B D_F(\lambda|_B)=o(1).\quad}
\tag{39.1.7}
$$

 Here and below the conclusions hold for **every** pair of moving scales, equivalently with a supremum over scales of the nonnegative errors. One coordinate projection and grid can be omitted together. The order of the projections can be reversed.

For each fixed integer $k>0$, the vector $z^{kS}w^{kR}y$ has adjoint error $o(1)$. Indeed in the limiting null space the two projections commute, and on their intersection each power acts as the inverse of its adjoint and preserves both projections by [(36.1.12)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail)–[(36.1.14)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail-3) and [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3). One can take any subsequence and free ultrafilter in this argument. It follows that

<a id="equation-localized-tests-on-the-high-projections-a-local-first-norm-estimate-2"></a>

$$
\sup_{Q\in z^{-kS}w^{-kR}A^m,\ \|Q\|_{\infty,\mathbb T^2}\le1}
                         \left|\int FQ\,d\lambda\right|=o_k(1),
\tag{39.1.8}
$$

 by pairing $M_F(z^{kS}w^{kR}Qy)$ with $z^{kS}w^{kR}y$. The notation on the right means a limit along the tests at fixed $k$.

Replace each indicator $\mathbf 1_B$ by its convolution $\psi_B$ with a product of normalized squared Fejér kernels of degrees at most $kS,kR$, respectively, taking $k\ge4$. They have first absolute angular moments $O(1/(kS))$ and $O(1/(kR))$. This follows from the pointwise bound $CL(1+L|t|)^{-4}$ at order $L$. Their translates form a positive averaging operator and $\sum_B\psi_B=1$. At a fixed torus point, a displacement $(t,u)$ changes the cell with probability at most $C(S|t|+R|u|)$ over the grid shifts. Hence

$$
\mathbb E\int\sum_B|\psi_B-\mathbf1_B|d\lambda\le C/k .
$$

 For a given grid choose unit ball columns $G_B$ and phases to approximate the sum of suprema. Then $Q=\sum_B\psi_B G_B$ satisfies the constraints in [(39.1.8)](#equation-localized-tests-on-the-high-projections-a-local-first-norm-estimate-2). The approximation slack can be arbitrary, and the suprema are measurable by separability. Take the upper limit at fixed $k$ and then $k\to\infty$. No factor from the number of rectangles occurs.

<a id="part-localized-tests-on-the-high-projections-converting-the-test-and-measuring-conditional-concentration"></a>

#### (ii) Converting the test and measuring conditional concentration

For any torus probability $\kappa$ with $D_F(\kappa)=b$ there is a probability $\kappa'$ satisfying

<a id="equation-localized-tests-on-the-high-projections-converting-the-test-and-measuring-conditional"></a>

$$
\|\kappa'-\kappa\|_{\rm TV}\le2b,\qquad
   \left|\int FG\,d\kappa'\right|\le
          2\sqrt b\,\|G\|_{L^2(\kappa')}\quad(G\in A^m).
\tag{39.1.9}
$$

 The variation norm here is the mass of the variation. In fact Hahn–Banach and the vector measure representation give a row measure $\xi$ representing the functional on algebra columns, $\|\xi\|=b$. Set $\kappa'=(\kappa+|\xi|)/(1+b)$. The functional in [(39.1.9)](#equation-localized-tests-on-the-high-projections-converting-the-test-and-measuring-conditional) is represented on these columns by $(\xi+F|\xi|)/(1+b)$, giving both estimates.

In particular for each fixed $d$ the mass-weighted mean of the covering errors of the restrictions in [(39.1.7)](#equation-localized-tests-on-the-high-projections-a-local-first-norm-estimate) satisfies

<a id="equation-localized-tests-on-the-high-projections-converting-the-test-and-measuring-conditional-2"></a>

$$
\mathbb E\sum_{B:\lambda(B)>0}
       \lambda(B)e_d(F,\lambda|_B/\lambda(B))
                          \ge c_{m,\delta,d}\|y\|^2-o(1)
\tag{39.1.10}
$$

 in both orientations, with $c_{m,\delta,d}>0$. Indeed [(13.2.46)](conditional-clusters-and-ambient-bounds.md#equation-a-uniform-ambient-bound-for-approximation-on-an-ambient-bound) with tolerance $1/2$ gives $D_F\ge1/(2K)$ if $e_d$ is at most its threshold. This implication does not need [(39.1.9)](#equation-localized-tests-on-the-high-projections-converting-the-test-and-measuring-conditional).

Here is a complementary upper estimate for a single selected atom or degree cell per coarse cell. Write $d\lambda=d\lambda_1(z) \,d\lambda_z(w)$ with probability conditionals when the mass is positive. For **any** grid of $R$ equal arcs $I$,

<a id="equation-localized-tests-on-the-high-projections-converting-the-test-and-measuring-conditional-3"></a>

$$
\int\sum_I\sup_{\omega\in I}\lambda_z(\{\omega\})
                                             d\lambda_1(z)=o(1).
\tag{39.1.11}
$$

 If the row has degree at most $D$ in $w$, and $s(m,\delta/4)\le1$, then

<a id="equation-localized-tests-on-the-high-projections-converting-the-test-and-measuring-conditional-4"></a>

$$
\boxed{\quad \int\sum_I\max_l\lambda_z(I\cap J_l)
                                             d\lambda_1(z)=o(1),\quad}
\tag{39.1.12}
$$

 where $J_l$ is any grid of $D+1$ equal arcs. This bounds selection of any arc of that length per $I,z$ up to a factor three. The corresponding results hold with the variables exchanged and the projections unchanged. In this regular setting [(39.1.11)](#equation-localized-tests-on-the-high-projections-converting-the-test-and-measuring-conditional-3) itself is automatic from absolute continuity. The proof below gives the analogous estimate for restrictions with singular marginals whenever [(39.1.7)](#equation-localized-tests-on-the-high-projections-a-local-first-norm-estimate) is known.

Indeed for a probability with $D_F\to0$, [(39.1.9)](#equation-localized-tests-on-the-high-projections-converting-the-test-and-measuring-conditional) and [(38.8.18)](power-tests-and-norming-laws.md#equation-nonconcentration-at-all-projection-levels-result-2)–[(38.8.19)](power-tests-and-norming-laws.md#equation-nonconcentration-at-all-projection-levels-result-3) give the vanishing of the integrated largest conditional atom or degree cell. Both quantities are Lipschitz for variation norm. For the cells use the supremum over Borel selectors, and for atoms take the decreasing limit for nested dyadic partitions, by compactness and continuity from above on shrinking balls. For every tolerance the implication therefore holds below some fixed threshold on $D_F$. Apply this to normalized restrictions. The other rectangles have total expected mass $o(1)$ by [(39.1.7)](#equation-localized-tests-on-the-high-projections-a-local-first-norm-estimate). Summing the unnormalized estimates over the first-coordinate arcs just integrates over the first marginal, leaving exactly the expressions above for a randomly shifted second grid. Each arc of a shifted grid meets at most two arcs of the given grid, using consistent half-open conventions. Splitting the intersections and bounding each chosen mass by the appropriate maximum on the shifted grid proves the assertion for any fixed grid with a factor of at most two.

A uniformly bounded number of comparable adjacent cells per selector is harmless. In particular, [(39.1.12)](#equation-localized-tests-on-the-high-projections-converting-the-test-and-measuring-conditional-4) forces $\|E_R^w x\|\to0$ for $R\ge c(D+1)$ with fixed $c>0$. The estimates do not bound sums over varying cutoff scales, and they do not exclude a distribution of mass over arbitrarily many well separated scales.

<a id="proposition-a-row-hankel-condition-for-arbitrary-concentrated-laws"></a>

### Proposition 39.1.3. A row Hankel condition for arbitrary concentrated laws

Use [Proposition 5.5.4](dual-tests-and-two-coordinate-trace-costs.md#proposition-changing-a-representing-law-by-a-mixed-toeplitz-resolvent) and the boundary lemma [(22.1.5)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses). The test below involves just the parent row and the law, without a choice of inverse. There is no hypothesis on the slice endpoint.

Let $F\in A(\mathbb D^2)^{1\times m}$ have the bounds $\delta\le|F|\le1$ on the **closed bidisk** and $\nu\in\mathcal P_z$. With the notation of [(5.5.14)](dual-tests-and-two-coordinate-trace-costs.md#equation-changing-a-representing-law-by-a-mixed-the-commutator), define

<a id="equation-a-row-hankel-condition-for-arbitrary-concentrated"></a>

$$
L(z)=\sup_{d\ne0}
    \frac{\|P_{\ge0}^w(F(z,\cdot)d)\|_{L^2(\nu_z)}}
         {\|d\|_{L^2(dm_w)}} ,
\tag{39.1.13}
$$

 over negative-frequency vector polynomials in $w$. In the numerator evaluate the continuous function on the fiber. The supremum can use rational complex coefficients, hence is measurable. The value $+\infty$ is allowed.

<a id="part-a-row-hankel-condition-for-arbitrary-uniform-approximation"></a>

#### (i) Uniform approximation

For $M\ge2$ there is an analytic column $Y$ in the $L^2(\nu)$ closure of the algebra satisfying, on a.e. fiber,

<a id="equation-a-row-hankel-condition-for-arbitrary-concentrated-uniform-approximation"></a>

$$
\|Y\|_{\nu_z}\le C\log(eM),\qquad
  \|1-FY\|_{\nu_z}\le
           C\log(eM)\min(1,L(z)/\sqrt M).
\tag{39.1.14}
$$

 Constants depend only on $m,\delta$. Consequently a family of rows and laws has a common budget in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) at every positive tolerance if

<a id="equation-a-row-hankel-condition-for-arbitrary-concentrated-uniform-approximation-2"></a>

$$
\liminf_{T\to\infty}
       \log\log(e^e+T)\ \sup_{F,\nu}m\{z:L(z)>T\}=0 .
\tag{39.1.15}
$$

 This includes uniform integrability of $\log\log(e^e+L)$ under the first marginal. It applies to the curve law itself, using its exact conditional weights, with no loss in the number of roots or their spacing. The budget depends on a common bound as in [(39.1.15)](#equation-a-row-hankel-condition-for-arbitrary-concentrated-uniform-approximation-2), not on an individual member. At fixed $L\le L_0$ the budget in [(39.1.14)](#equation-a-row-hankel-condition-for-arbitrary-concentrated-uniform-approximation) is logarithmic in $e+L_0/\varepsilon$, by taking $M$ a sufficiently large fixed power of that number when $0<\varepsilon<1$.

To see how [(39.1.15)](#equation-a-row-hankel-condition-for-arbitrary-concentrated-uniform-approximation-2) suffices, set $M=T^4$, $T\ge2$. On the good fibers the error in [(39.1.14)](#equation-a-row-hankel-condition-for-arbitrary-concentrated-uniform-approximation) is $O(\log(eT)/T)$. Put $B=C_1\log(eM)\ge2$, choosing $C_1$ to dominate both bounds, and multiply $Y$ by a disk outer function $a(z)$ of modulus one on the good set and $B^{-2}$ elsewhere, with $a(0)>0$. Equivalently take the exponential of the negative Herglotz integral of $2\log B$ times the bad-set indicator. The boundary moduli follow by Poisson convergence. This multiplier preserves the analytic closure by boundedness and the first marginal. One has

$$
\|1-a\|_2^2\le 2(1-a(0))\le4m\{L>T\}\log B,\qquad
     \|a(1-FY)\|_{\nu}\le C\log(eT)/T+B^{-1}.
$$

 Use $1-FaY=1-a+a(1-FY)$ and [(39.1.15)](#equation-a-row-hankel-condition-for-arbitrary-concentrated-uniform-approximation-2) to choose one $T$. Approximate the resulting column by the algebra with slack. On the curve $(t^N,t^{N+1})$ its restriction has frequencies in $\langle N,N+1\rangle$, with exactly the required measured norm and error. The same calculation works for every such law without any restriction to a curve.

<a id="part-a-row-hankel-condition-for-arbitrary-proof-of"></a>

#### (ii) Proof of [(39.1.14)](#equation-a-row-hankel-condition-for-arbitrary-concentrated-uniform-approximation)

Take the bounded $H_z,H_w,B_0$ of [(22.1.5)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses), and let $D=\iota_F$ be exterior contraction. The ordinary product Hardy column

$$
G=H_z+D P_{<0}^w B_0=H_w-D P_{\ge0}^w B_0,\qquad FG=1
$$

 is analytic in $z$ by the first expression (no negative-negative coefficients of $B_0$), and in $w$ by the second. In addition

<a id="equation-a-row-hankel-condition-for-arbitrary-concentrated-proof-of"></a>

$$
\int \exp(c|G(z,w)|)\,dm(w)\le C
\tag{39.1.16}
$$

 for a.e. $z$. Here and below the bound is for a single choice of $G$, simultaneously on all the indicated fibers. Indeed for a real input $u$ with $|u|\le1$, the analytic disk function $f$ with real part the Poisson extension of $u$ and $f(0)$ real has its imaginary part equal to the conjugate function. For $0<c<\pi/2$, integrate $\Re \exp(\pm i c f)$ on each smaller circle. It has mean at most one and is at least $\cos(c)\exp(\mp c\Im f)$. Pass to boundary values by Fatou, using an a.e. convergent subsequence from the $L^2$ convergence of the conjugate functions. This proves exponential integrability of both Riesz projections, with rescaled constants. Apply to real and imaginary parts in the fixed exterior basis and use Hölder.

Take $b=(M-1)/(M+1)$. Since $(\nu_b)_z$ is a probability of density at most $M$, [(39.1.16)](#equation-a-row-hankel-condition-for-arbitrary-concentrated-proof-of) gives

$$
\|G\|_{(\nu_b)_z}\le C\log(eM).
$$

 For example integrate the tail $\min(1,CM e^{-ct})$ against $2t\,dt$. Set $Y=Q_bG$. By [(5.5.12)](dual-tests-and-two-coordinate-trace-costs.md#equation-changing-a-representing-law-by-a-mixed-the-identity) this is an analytic column with the first bound of [(39.1.14)](#equation-a-row-hankel-condition-for-arbitrary-concentrated-uniform-approximation). Since $Q_b1=1$, [(5.5.14)](dual-tests-and-two-coordinate-trace-costs.md#equation-changing-a-representing-law-by-a-mixed-the-commutator) yields

$$
\|1-FY\|_{\nu_z}
       \le \frac{1-b}{\sqrt{1-b^2}} L(z)\|G\|_{(\nu_b)_z}
       = M^{-1/2} L(z)\|G\|_{(\nu_b)_z}
$$

 where $L(z)<\infty$. The bound $1+\|Y\|_{\nu_z}$ holds on every good fiber of disintegration even at $L=\infty$. This proves [(39.1.14)](#equation-a-row-hankel-condition-for-arbitrary-concentrated-uniform-approximation).

<a id="part-a-row-hankel-condition-for-arbitrary-direct-bounds-and-a-distinction-from-density-control"></a>

#### (iii) Direct bounds and a distinction from density control

For a bounded conditional density $\rho(z,w)$, one may take $L(z)\le\|\rho(z,\cdot)\|_\infty^{1/2}$. A different bound is

<a id="equation-a-row-hankel-condition-for-arbitrary-concentrated-direct-bounds-and-a-distinction-from"></a>

$$
L(z)^2\le\int_{\mathbb T}\int_{\mathbb T}
         \frac{|F(z,w)-F(z,u)|^2}{|w-u|^2}\,dm(u)\,d\nu_z(w).
\tag{39.1.17}
$$

 Indeed the columns of the operator on monomials are the tails $\sum_{j\ge k}F_j(z)w^{j-k}$ for $k\ge1$, written as continuous remainders. At fixed $w$ they are the Taylor coefficients in $u$ of $(F(z,w)-F(z,u))/(w-u)$. To justify the norm bound when the displayed integral at $w$ is finite, multiply the boundary quotient by $w-u$ and compare negative Fourier coefficients. Their recursion has constant modulus and hence they vanish by square summability. The nonnegative coefficients then satisfy the asserted recursion. Apply Parseval, integrate, and bound the operator norm by the Hilbert–Schmidt norm. In particular [(39.1.15)](#equation-a-row-hankel-condition-for-arbitrary-concentrated-uniform-approximation-2) can be checked by this expression independently of the support or density of $\nu_z$.

The criterion uses the actual parent $F$. It does not follow from the bidisk gap alone. The companion example has large [(39.1.13)](#equation-a-row-hankel-condition-for-arbitrary-concentrated) despite a simple uniformly bounded scalar inverse. Neither [(39.1.15)](#equation-a-row-hankel-condition-for-arbitrary-concentrated-uniform-approximation-2) nor the bounded-density criterion is claimed to be necessary.

<a id="proposition-bounded-damping-can-miss-an-invertible-scalar-row"></a>

### Proposition 39.1.4. Bounded damping can miss an invertible scalar row

Unconditional counterexample to a stronger lifting assertion. It concerns even the restricted semigroup tests [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies). The row itself has a uniformly bounded inverse.

Use [(5.5.11)](dual-tests-and-two-coordinate-trace-costs.md#equation-changing-a-representing-law-by-a-mixed)–[(5.5.14)](dual-tests-and-two-coordinate-trace-costs.md#equation-changing-a-representing-law-by-a-mixed-the-commutator). For $\nu\in\mathcal P_0$ allow the two orientations, reflecting either coordinate to define $C,Q_b,\nu_b$. We ask for a column approximating division of 1 by $F$ of the more special form

<a id="equation-bounded-damping-can-miss-an-invertible-scalar"></a>

$$
Y=\sum_i Q_{b_i}^{(i)} g_i,\qquad
       \sum_i\|g_i\|_{\nu_{b_i}^{(i)}}\le K,\qquad
                       |b_i|\le r<1,
\tag{39.1.18}
$$

 where the superscript chooses an orientation, the inputs are in ordinary product Hardy space and $K$ is fixed. Allow any count and norm limits. This is stronger than a budget in $L^2(\nu)$ by [(5.5.12)](dual-tests-and-two-coordinate-trace-costs.md#equation-changing-a-representing-law-by-a-mixed-the-identity).

For every $0<a<1$ take the scalar rows and monomials

$$
F=\frac{1+a p}{1+a},\qquad p=(zw)^D,\qquad
      D=n^2,\qquad n\to\infty .
$$

 They have constant axes and the closed-bidisk gap $(1-a)/(1+a)$. There are laws from [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) with the strongest failure of [(11.1.10)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-the-order-of-the-choices-2) such that, for any $K$ and even moving $r$ satisfying $n(1-r)\to\infty$,

<a id="equation-bounded-damping-can-miss-an-invertible-scalar-2"></a>

$$
\liminf\inf_{Y\ {\rm in}\ (39.1.18)}
                      \|1-FY\|_\nu\ge a(1-a)>0.
\tag{39.1.19}
$$

 The same bound holds for mixtures in [(39.1.18)](#equation-bounded-damping-can-miss-an-invertible-scalar) with the stated uniform control on $|b_i|$. The proof also gives a necessary order $1-r=O_K(1/n)$ at a fixed error below $a(1-a)$.

<a id="part-bounded-damping-can-miss-an-invertible-the-weights-and-their-low-moments"></a>

#### (i) The weights and their low moments

Put $s=1-1/n,\ l=n^4$, and take $N>2l+10D$. Use

$$
\rho(z,w)=1+2\Re\sum_{k=1}^l s^k(z\bar w)^k,\qquad
          d\nu=\rho\,d\tau_N ,
 \qquad (z,w)=(t^N,t^{N+1}),\quad t\ \text{Haar under }\tau_N .
$$

 The error relative to the full Poisson kernel in absolute value is at most $2s^{l+1}/(1-s)$, so for large $n$ the weight is between $1/(3n)$ and $3n$. We may increase $N$ to accommodate any prescribed divergent envelope in [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice). The product law $\rho\,dm_2$ and $\nu$ both represent the origin, by the Fourier support, and have mass one.

For each fixed $T$, the mass on $\rho>T$ tends to one. Indeed $t=w/z$ is Haar before weighting. The arc $|\arg t|\le n^{-1/2}$ has unweighted measure tending to zero, and off the arc the Poisson tail is $O(n^{-1/2})$ by integrating $C/(n|\arg t|^2)$. The uniform truncation error is negligible. At fixed $z$ each half-open cell of length $1/N$ in turns contains one root of weight $\rho/N$. This proves the assertion about [(11.1.10)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-the-order-of-the-choices-2).

In either orientation the symbol satisfies

<a id="equation-bounded-damping-can-miss-an-invertible-scalar-the-weights-and-their-low-moments"></a>

$$
[z^j v^k]\theta=[z^j v^k](s z v)
              \quad\text{if } j\le 2D\ \text{or } k\le 2D .
\tag{39.1.20}
$$

 In the first orientation compute $\int z^{-j}w^k\,d\nu$. It can be nonzero only when $|(k-j)N+k|\le l$. If one index is at most $2D$, this forces $j=k$, since a larger $k$ than $j$ costs at least $N$, and for $j>k$ the expression has modulus at least $N-k$. The diagonal moment is $s^k$ in the indicated range. In the opposite orientation the expression is $(k-j)N-j$; the same conclusion follows or one can use conjugation and interchange of the indices. Thus the Herglotz series agrees with $(1+s z v)/(1-s z v)$ on either initial strip, and formal series division preserves this agreement. This proves [(39.1.20)](#equation-bounded-damping-can-miss-an-invertible-scalar-the-weights-and-their-low-moments).

<a id="part-bounded-damping-can-miss-an-invertible-exact-norm-of-a-pairing"></a>

#### (ii) Exact norm of a pairing

In either orientation, let $e_j=z^{D+j}w^{D-j}$ for $0\le j\le D$, using the local coordinate order. Then $e_0=p$. By [(39.1.20)](#equation-bounded-damping-can-miss-an-invertible-scalar-the-weights-and-their-low-moments),

$$
Ce_j=s e_{j+1}\ (j<D),\quad Ce_D=0,\quad
                  C^*C e_j=s^2 e_j\ (j<D).
$$

 For the adjoint, only terms with $z$-degree at most $2D$ enter, which explains the two strips in [(39.1.20)](#equation-bounded-damping-can-miss-an-invertible-scalar-the-weights-and-their-low-moments). Use the polynomial $h=\sum_{j=0}^D s^j e_j$, so $(I-C)h=p$. For $g=(I-b C)u$, polarizing [(5.5.12)](dual-tests-and-two-coordinate-trace-costs.md#equation-changing-a-representing-law-by-a-mixed-the-identity) gives

$$
\langle Q_b g,p\rangle_\nu
       =\langle u,(I-C^*C)h\rangle_2,\qquad
       \|g\|_{\nu_b}^2=\langle (I-|b|^2 C^*C)u,u\rangle_2 .
$$

 All $u\in\mathscr H$ are allowed. Hence the exact squared norm of this functional on the input ball of radius one is

<a id="equation-bounded-damping-can-miss-an-invertible-scalar-exact-norm-of-a-pairing"></a>

$$
\boxed{\displaystyle
       \frac{(1-s^2)(1-s^{2D})}{1-|b|^2s^2}+s^{2D}.}
\tag{39.1.21}
$$

 This follows by diagonalizing on the orthonormal list $e_j$. The positive denominator operator is bounded below by $1-|b|^2$ and the list spans a reducing subspace for it.

Under [(39.1.18)](#equation-bounded-damping-can-miss-an-invertible-scalar) the pairing of $Y$ with $p$ is at most $K$ times the square root of [(39.1.21)](#equation-bounded-damping-can-miss-an-invertible-scalar-exact-norm-of-a-pairing) evaluated at $r$. It tends to zero in the range of [(39.1.19)](#equation-bounded-damping-can-miss-an-invertible-scalar-2). On the other hand $\langle 1/F,p\rangle_\nu=-(1+a)a$ by the geometric series, since $p$ has Haar law. Use $\|1-FY\|_\nu\ge(1-a)\|1/F-Y\|_\nu/(1+a)$. This proves [(39.1.19)](#equation-bounded-damping-can-miss-an-invertible-scalar-2) and the quantitative necessity on $r$ follows from the same inequality and [(39.1.21)](#equation-bounded-damping-can-miss-an-invertible-scalar-exact-norm-of-a-pairing).

For comparison, [(39.1.13)](#equation-a-row-hankel-condition-for-arbitrary-concentrated) is at least $c_a\sqrt n$ on every good fiber. The constant part of the row contributes zero. The monomial part maps the first $D$ negative modes isometrically in ordinary Haar norm onto the polynomials through degree $D-1$, up to its scalar factor and rotation. Test with the desired output $n^{-1/2}\sum_{j<n}(\bar z w)^j$. Its conditional squared norm is $n^{-1}\sum_{i,j<n}s^{|i-j|}\ge n s^{n-1}$ by the low moments just computed.

There is no lower bound here for unrestricted columns. The actual inverse has norm at most $(1+a)/(1-a)$ for every test and is itself in the algebra on restriction to the curve.

<a id="section-geometric-order-and-graph-localization"></a>

## 39.2. Geometric order and graph localization

Distances to analytic graphs give an order on the relevant scales. A relative radial approximation can be made without the endpoint hypothesis. The sharper localization and overlap statements use the value of the slice coefficient, with a separate extremal phase argument for $s>1$.

<a id="proposition-relative-radial-approximation-with-arbitrary-test-laws"></a>

### Proposition 39.2.1. Relative radial approximation with arbitrary test laws

Unconditional. This combines the decomposition [(9.6.21)](curves-graphs-and-singular-inner-functions.md#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay) with [(11.5.26)](semigroup-curves-and-concentrated-measures.md#equation-moving-factors-at-many-scales-an-estimate-simultaneous-in-the-scale). The only gap is on the parent row $F\in A^{1\times m}$, $\delta\le |F|\le1$ on the closed bidisk, $A=A(\mathbb D^2)$. No graph moments or density bounds are needed.

<a id="part-relative-radial-approximation-with-arbitrary-test-a-pointwise-estimate"></a>

#### (i) A pointwise estimate

Take at most $b$ disk algebra contractions $t_j(z),p_l(z)$ in total, possibly none. On the torus let

$$
d=\min\big(\{1\}\cup\{|w-t_j(z)|\}_j
                     \cup\{|1-wp_l(z)|\}_l\big),\qquad
 h(u)=\min(u,1/u),\quad h(0)=0 .
$$

 For each dyadic $n=1,2,4,\ldots$ choose an integer $1\le L_n\le k n$, where $k\ge1$ is an integer. Write

$$
W=\sum_{n=1,2,4,\ldots} h(nd)
           |F(z,w)-F(z,e^{-1/L_n}w)|.
$$

 For every $\xi>0$ there is one column $J\in A^{m\times1}$ with

<a id="equation-relative-radial-approximation-with-arbitrary-test-laws-a-pointwise-estimate"></a>

$$
\boxed{\qquad
       \|J\|_\infty\le C_b(1+\log(k+2))^\gamma,\qquad
       |1-FJ|\le C_b W+\xi\quad\text{on }\mathbb T^2 .
       \qquad}
\tag{39.2.1}
$$

 The constants depend also on $m,\delta$, with $0<\gamma<1$ from [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible). The term $\xi$ includes all terminal errors. The series converges pointwise and is bounded by an absolute constant.

For each $t_j$, take a disk algebra inverse $U_j(z)$ of $F(z,t_j(z))$ with the common disk bound, and put $D^j=1-FU_j$. By [(9.6.21)](curves-graphs-and-singular-inner-functions.md#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay), to arbitrary uniform accuracy, $D^j=\sum_n D^j_n$, with the first index renamed $1$ from $0$ there. For $n\ge2$, $D^j_n\in w^n A$. For each $p_l$, use the identity with a dyadic terminal $M$:

$$
1=(1-B_2(u_l))+
      \sum_{2\le n<M}\big(B_n(u_l)-B_{2n}(u_l)\big)+B_M(u_l),
 \quad u_l=wp_l(z),\quad B_n(v)=n^{-1}\sum_{i=n}^{2n-1}v^i .
$$

 All sums over scales are dyadic. With index $1$ for the initial term, each nonterminal array satisfies

$$
|D^j_n|\le C h(n d_j),\qquad
        d_j=|w-t_j|\ \text{or}\ |1-wp_l|
$$

 also for the second type. This follows from the geometric sum and telescoping powers, using $d_j\le2$ at the initial term. For the terminal we have $|B_M|\le1,\ B_M\in w^M A$. Use an extra constant array with its only term $1$ at $n=1$ and $d_j=1$. Take $M$ larger than all the first-type decompositions.

Expand the product of all the nonterminal sums. Let $a_n$ be the sum of products with largest index $n$. Then

<a id="equation-relative-radial-approximation-with-arbitrary-test-laws-a-pointwise-estimate-2"></a>

$$
|a_n|\le C_b h(nd),\qquad
              a_n\in w^n A\quad(n\ge2).
\tag{39.2.2}
$$

 Indeed when $nd\le1$, sum the array attaining $d$ up to $n$ using the small-argument bound and sum all the other arrays absolutely. When $nd>1$, sum over the choice of an array attaining $n$. Its term costs at most $C/(nd)$. Group every product with a terminal into $T\in w^M A$, $\|T\|_\infty\le C_b$. There is $U$ of common bound with $1-FU=\prod_j D^j$, by telescoping the first-type product. Thus $1=FU+\sum_n a_n+T$ to arbitrary prescribed uniform accuracy, including when either list is empty.

For $n\ge2$, use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) in $w$ with exponents $n,n+L_n$, slack one, and [(24.1.6)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale):

$$
F G_n+w^{n+L_n}H_n=w^n,\qquad
       F(z,e^{-1/L_n}w)V_n=w^{L_n}.
$$

 The radial row retains the gap and has $w$-derivative bounded by $C L_n$ by Cauchy's estimate. The columns $V_n$ and functions $H_n$ have fixed bounds and $\|G_n\|_\infty\le C(1+\log(k+2))^\gamma$. For $n=1$ use exponents $0,L_1$ in the first equation. With $r_n=n$ for $n\ge2,\ r_1=0$, set

$$
C_n=(a_n/w^{r_n})G_n+a_n H_n V_n,\qquad
       a_n-FC_n=a_n H_n(F(z,e^{-1/L_n}w)-F)V_n .
$$

 The torus sum of the column norms is bounded by the budget in [(39.2.1)](#equation-relative-radial-approximation-with-arbitrary-test-laws-a-pointwise-estimate), by [(39.2.2)](#equation-relative-radial-approximation-with-arbitrary-test-laws-a-pointwise-estimate-2). Treat $T$ by the same argument at $M$ with smoothing exponent $M$, irrespective of the schedule in $W$. Its error is arbitrarily small by continuity for the particular parent as $M\to\infty$, after fixing the first-type approximations. This proves [(39.2.1)](#equation-relative-radial-approximation-with-arbitrary-test-laws-a-pointwise-estimate).

<a id="part-relative-radial-approximation-with-arbitrary-test-consequences-and-quantifiers"></a>

#### (ii) Consequences and quantifiers

Let $\nu$ run over any family of probabilities paired with the parents. The schedules and lists can depend on the pair. If, for fixed $b$,

<a id="equation-relative-radial-approximation-with-arbitrary-test-laws-consequences-and-quantifiers"></a>

$$
\lim_{k\to\infty}\ \sup_{(F,\nu)}
              \inf_{\text{lists and schedules}}\|W\|_{L^2(\nu)}=0,
\tag{39.2.3}
$$

 then the quadratic error tends uniformly to zero with the budget. The column even has the uniform norm budget in [(39.2.1)](#equation-relative-radial-approximation-with-arbitrary-test-laws-a-pointwise-estimate). For fixed lists and schedules it works for **all** laws at once with their own bounds. In particular this gives [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) on any such subfamily of the semigroup tests by composition with $v\mapsto(v^N,v^{N+1})$. The composed column is in the closed semigroup algebra by polynomial approximation. The uniform norm version of [(39.2.3)](#equation-relative-radial-approximation-with-arbitrary-test-laws-consequences-and-quantifiers), or just one uniform bound strictly below $1/C_b$, gives exact uniform division by dividing by the resulting pairing.

One sufficient condition uses the relative radial modulus

$$
\Omega_j=\sup_{0\le u\le d/j}
                     |F(z,w)-F(z,e^{-u}w)|.
$$

 With $L_n=kn$, $0<\lambda\le1$,

<a id="equation-relative-radial-approximation-with-arbitrary-test-laws-consequences-and-quantifiers-2"></a>

$$
W\le C(\lambda+\Omega_{k\lambda}) .
\tag{39.2.4}
$$

 Sum the terms $nd<\lambda$ geometrically and on the others use $1/(kn)\le d/(k\lambda)$. Thus uniform convergence of this modulus in measure under the actual laws suffices, by boundedness. This includes arbitrary concentration at $d=0$. The assumption in [(24.1.18)](ordered-paths-and-singular-tests.md#equation-uniform-corona-bounds-for-variation-near-finitely-statement) implies the uniform modulus condition. The latter can also hold with no common bound in [(24.1.18)](ordered-paths-and-singular-tests.md#equation-uniform-corona-bounds-for-variation-near-finitely-statement) for any fixed number of graphs. For example take $F=(1/2,w^q/(2\log(q+2)))$ for integers $q\ge1$. The tail in $q$ has small amplitude and each initial finite segment is uniformly continuous. At a fixed $z$ a bounded number of centers cannot approach all $w$ on the circle, where the derivative norm grows like $q/\log q$. For the second type use $|1-wp|=|\bar w-p|$ on the circle. Radial limits in $w$ give the same obstruction to the interior derivative bound. The example has an elementary inverse.

If unit tests $x\in\mathcal H_\sigma$ satisfy $\|M_F^* x\|\to0$, let $\mu=|x|^2\sigma$. Integrating [(39.2.1)](#equation-relative-radial-approximation-with-arbitrary-test-laws-a-pointwise-estimate) against $\mu$ yields, for every fixed $b$ and $k$,

<a id="equation-relative-radial-approximation-with-arbitrary-test-laws-consequences-and-quantifiers-3"></a>

$$
\liminf\ \inf_{\text{lists and schedules}}
                         \int W\,d\mu\ge 1/C_b .
\tag{39.2.5}
$$

 Indeed $|\int FJ\,d\mu|\le\|J\|_\infty\|M_F^*x\|$. The same conclusion holds for moving $k$ provided $(1+\log(k+2))^\gamma\|M_F^*x\|\to0$. This imposes relative oscillation at arbitrarily large fixed multiples of the reciprocal distance scale on every singular sequence. A positive lower bound on an integral does not force the full mass to oscillate. Neither [(39.2.3)](#equation-relative-radial-approximation-with-arbitrary-test-laws-consequences-and-quantifiers) for all admissible laws nor any strict endpoint follows.

<a id="proposition-localization-at-the-distance-to-a-graph-on-the-actual"></a>

### Proposition 39.2.2. Localization at the distance to a graph, on the actual singular laws (conditional)

Assume $S_z(m,\delta)\le1$. Use the algebra $A=A(\mathbb D^2)$, parent rows with $\delta\le |F|\le1$ on the closed bidisk and torus probabilities $\mu$ satisfying

<a id="equation-localization-at-the-distance-to-a-graph"></a>

$$
\rho=D_F(\mu)=
           \sup_{\|G\|_\infty\le1,\ G\in A^m}
                       \left|\int FG\,d\mu\right|\longrightarrow0.
\tag{39.2.6}
$$

 All rows, laws and graphs can move along the sequence. This includes the laws of singular tests and [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). There is **no moment hypothesis** on $\mu$.

Take $u=t(z)/w$ or $u=wp(z)$ with any disk algebra contraction $t$ or $p$, and put $d=|1-u|$. In this argument all positive indices $n,m,k$ used for scales run through the powers of two starting at one. Write $h(v)=\min(v,1/v)$ for $v>0,\ h(0)=0$.

<a id="part-localization-at-the-distance-to-a-localization-on-singular-laws"></a>

#### (i) Localization on singular laws

Suppose an array of algebra functions $q_n$ satisfies

<a id="equation-localization-at-the-distance-to-a-graph-localization-on-singular-laws"></a>

$$
q_n\in w^{2n}A,\qquad w^{r_n}(1-q_n)=FJ_n,\quad
  0\le r_n\le C_*n,\quad
  {\rm dist}(q_n,[0,1])\le\epsilon,\quad
  \epsilon+\rho\sup_n\|J_n\|_\infty\to0 .
\tag{39.2.7}
$$

 Here $C_*<\infty$ is fixed and the powers are integers. We may choose such arrays with $r_n=n$ and **any** fixed larger multiple in the first condition, by [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) and [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent). For each accuracy use the polynomial first and then [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with sufficiently small slack and the required fixed ratio, factoring $1-P(v)$ by $1-v$. Its finite bound is uniform in $n$, so decrease the accuracy slowly as $\rho\to0$.

We prove

<a id="equation-localization-at-the-distance-to-a-graph-localization-on-singular-laws-2"></a>

$$
\boxed{\quad \mu(d=0)+
             \int\sum_{n} h(nd)|1-q_n|\,d\mu\to0 .\quad}
\tag{39.2.8}
$$

 In particular for every fixed $M$ and any finite array of columns $H_n$ on the torus with $w^{Mn}H_n\in A^m,\ |H_n|\le h(nd)$, we have

<a id="equation-localization-at-the-distance-to-a-graph-localization-on-singular-laws-3"></a>

$$
\boxed{\quad
          \sup_{(H_n)}\sum_n\left|\int F H_n\,d\mu\right|
                            \longrightarrow0 .\quad}
\tag{39.2.9}
$$

 Take $M$ a nonnegative integer. The cost of negative powers of $w$ can vary from point to point through **all scales**. To get [(39.2.9)](#equation-localization-at-the-distance-to-a-graph-localization-on-singular-laws-3) choose $q_n$ with the larger delay if needed. After inserting the $q_n$, sum with arbitrary unimodular coefficients, using $\sum h(nd)\le C$ and [(39.2.6)](#equation-localization-at-the-distance-to-a-graph). The insertion error is bounded by [(39.2.8)](#equation-localization-at-the-distance-to-a-graph-localization-on-singular-laws-2).

<a id="part-localization-at-the-distance-to-a-the-positive-partition-and-its-saturation"></a>

#### (ii) The positive partition and its saturation

Let $\Phi_k$ be the analytic polynomial with real constant term and real part $|k^{-1}\sum_{j=0}^{k-1}v^j|^2$ on the unit circle. Thus $\Phi_1=1$. Write $\theta_k=\Phi_k-\Phi_{2k}$. On the circle its real part is $\frac12|k^{-1}\sum_{j=0}^{k-1}v^j|^2(1-\Re v^k)$. Hence $\theta_k=\psi_k/2$ in [(9.6.24)](curves-graphs-and-singular-inner-functions.md#equation-summing-all-scales-on-an-arbitrary-analytic-a-positive-estimate-from-the-graph-2). On the closed disk we have

<a id="equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation"></a>

$$
\begin{gathered}
    \Re\theta_k\ge0,\qquad |\theta_k(u)|\le C h(kd),\qquad
    \Re\theta_k(u)\ge c_\alpha>0
                      \quad(\alpha\le kd\le1/4),\\
           \sum_k\theta_k(u)=\mathbf1_{d>0},\qquad
           \sum_k|\theta_k(u)|\le C.
 \end{gathered}
\tag{39.2.10}
$$

 Indeed $|\Phi_k(v)|\le C/(k|1-v|)$ by taking differences of the tent coefficients, and $\Phi_k(1)=1$. Also $\deg\theta_k\le2k-1$ and $\Re\theta_1(u)=(1-\Re u)/2\ge d^2/4$.

Fix any dyadic $B\ge1$, and form

$$
Q=\sum_k\theta_k(u)q_{Bk}.
$$

 Each partial sum is analytic since the negative powers in $u=t/w$ are canceled, and the sums are uniformly bounded by [(39.2.10)](#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation). The pointwise sum suffices. Its real part is bounded above by $1+O(\epsilon)$, by replacing each $q$ by its nearest point $q^+$ on $[0,1]$. The main assertion is

<a id="equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation-2"></a>

$$
\int(1-Q)\,d\mu=o(1).
\tag{39.2.11}
$$

 This is an assertion about the integral of the complex sum. It will imply the needed absolute estimates by positivity.

Use [(9.6.21)](curves-graphs-and-singular-inner-functions.md#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay) with an inverse on the graph as in [(9.6.27)](curves-graphs-and-singular-inner-functions.md#equation-summing-all-scales-on-an-arbitrary-analytic-common-quadratic-approximation-and-the-uniform-2) to write, up to arbitrarily small uniform error,

<a id="equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation-3"></a>

$$
1=FU+\sum_n D_n,\qquad
        \|U\|_\infty\le C,\quad |D_n|\le C h(nd),\quad
        D_n\in w^{s_n} A,\qquad s_1=0,\ s_n=n\ (n\ge2).
\tag{39.2.12}
$$

 The sum is finite and the initial index in [(9.6.21)](curves-graphs-and-singular-inner-functions.md#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay) is renamed 1. For $u=wp$ use $1=(1-B_2(u))+\sum_{2\le n<L} (B_n(u)-B_{2n}(u))+B_L(u)$ from [Proposition 39.2.1](#proposition-relative-radial-approximation-with-arbitrary-test-laws). Here $B_n(v)=n^{-1}\sum_{n\le j<2n}v^j$ for $n\ge2$. The last term is $w^L$ times a contraction. For all sufficiently large dyadic $L$, depending on the individual row, $w^L=FV_L$ with a common bound, as proved in [Proposition 9.6.3(i)](curves-graphs-and-singular-inner-functions.md#part-a-graph-residual-in-terms-of-a-family-with-a-bounded-column-for-a-high-power) by polynomial approximation and the individual inverse. Absorb the terminal term in $FU$. Thus [(39.2.12)](#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation-3) also holds for this orientation.

Fix a large dyadic $A_0$ and choose an integer $K>C_* B A_0+3$. Take an auxiliary array $p_n'$ with

$$
p_n'\in w^{Kn}A,\quad w^{s_n}(1-p_n')=F L_n,\quad
    {\rm dist}(p_n',[0,1])\le\epsilon',\qquad
           \epsilon'+\rho\sup_n\|L_n\|_\infty=o(1).
$$

 This follows as for [(39.2.7)](#equation-localization-at-the-distance-to-a-graph-localization-on-singular-laws), using exponents $0,K$ at $1$. Multiplying [(39.2.12)](#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation-3) by $1-Q$ and inserting these factors yields

<a id="equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation-4"></a>

$$
\int(1-Q)\,d\mu
                =\int\sum_n D_n p_n'(1-Q)\,d\mu+o(1).
\tag{39.2.13}
$$

 Indeed $\sum_n(D_n/w^{s_n})L_n$ has norm at most $C\sup\|L_n\|_\infty$ by the pointwise sum in [(39.2.12)](#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation-3). For products by $Q$ first use bounded partial sums, then dominated convergence separately at each test. Let the uniform error in [(39.2.12)](#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation-3) tend to zero along the sequence.

At $d=0$ every $D_n$ vanishes. Elsewhere expand $1-Q$ as $\sum_k\theta_k(u)(1-q_{Bk})$. The absolute contribution in [(39.2.13)](#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation-4) from $k/n\notin[1/A_0,A_0]$ is bounded by $C(1+\log A_0)/A_0$, uniformly. In fact for each fixed dyadic ratio $a\ge1$, $\sum_n h(nd)h(and)\le C(1+\log a)/a$ by splitting at $nd=1/a,1$, and use the same bound for $1/a$.

<a id="part-localization-at-the-distance-to-a-products-at-comparable-scales"></a>

#### (iii) Products at comparable scales

For each of the finitely many remaining ratios $k/n$, write $V_n=p_n'(1-q_{Bk})$ where the indicated $k$ exists. This is within $C(\epsilon+\epsilon')$ of $[0,1]$. For every dyadic $C_0\ge1$, at $n\ge C_0$,

$$
\theta_{n/C_0}(u)V_n
     =F\,\theta_{n/C_0}(u)\,(p_n'/w^{r_{Bk}})J_{Bk}.
$$

 The column on the right is analytic because $r_{Bk}\le C_*B A_0 n,\ \deg\theta_{n/C_0}<2n$. The pointwise sum of its norms is at most $C\sup\|J_j\|_\infty$ on the torus by [(39.2.10)](#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation). Thus [(39.2.6)](#equation-localization-at-the-distance-to-a-graph), arbitrary phases and replacement by the nearest real numbers give

<a id="equation-localization-at-the-distance-to-a-graph-products-at-comparable-scales"></a>

$$
\int\sum_{n\ge C_0}
            \Re\theta_{n/C_0}(u)\,|V_n|\,d\mu=o(1).
\tag{39.2.14}
$$

 For each fixed small index we can also use $\theta_1$ by the same divisibility. Consequently $\int\sum_n h(nd)|V_n|\,d\mu=o(1)$. Indeed discard $nd<\lambda$ and $nd>L$ at total pointwise cost $C(\lambda+1/L)$. On the middle choose dyadic $C_0\ge4L$ and apply [(39.2.14)](#equation-localization-at-the-distance-to-a-graph-products-at-comparable-scales) and [(39.2.10)](#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation) with $\alpha=\lambda/C_0$. For $n<C_0$ use $d^2/4$ and Cauchy–Schwarz. Take the sequence limit before shrinking $\lambda$ and increasing $L$.

This proves that each comparable ratio contributes $o(1)$ to [(39.2.13)](#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation-4). Take the sequence limit at fixed $B,A_0,K$ and then $A_0\to\infty$; the left side is independent of $A_0,K$. This proves [(39.2.11)](#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation-2).

<a id="part-localization-at-the-distance-to-a-recovering-the-whole-mass"></a>

#### (iv) Recovering the whole mass

Take real parts in [(39.2.11)](#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation-2). By [(39.2.10)](#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation) we obtain

$$
\mu(d=0)+\int\sum_k\Re\theta_k(u)(1-q_{Bk}^+)\,d\mu=o(1)
$$

 for **each** fixed dyadic $B$. The same is true with $|1-q_{Bk}|$ since $\sum|\theta_k|\le C$. As after [(39.2.14)](#equation-localization-at-the-distance-to-a-graph-products-at-comparable-scales), on $\lambda\le nd\le L,\ n\ge B$ use $B\ge4L,\ k=n/B$. For any remaining fixed $n$ use $B=n,\ k=1$, and then discard both tails. This proves [(39.2.8)](#equation-localization-at-the-distance-to-a-graph-localization-on-singular-laws-2), hence [(39.2.9)](#equation-localization-at-the-distance-to-a-graph-localization-on-singular-laws-3).

The result controls near-real filters in **physical mass** on the given laws. It does not yet produce a bounded column on a general test with small error. The endpoint hypothesis is essential to this proof of the filters, and no contradiction to $S_z=1$ under failure has been obtained.

<a id="proposition-analytic-substitution-and-distance-ordering-on-singular-laws"></a>

### Proposition 39.2.3. Analytic substitution and distance ordering on singular laws (conditional)

Assume $S_z(m,\delta)\le1$ and [(39.2.6)](#equation-localization-at-the-distance-to-a-graph). Rows have the original gap on the bidisk. Write $A_j=A(\mathbb D^j)$ and $A=A_2$. We allow **every moving** $a=a(z,w)\in A$ with $\|a\|_\infty\le1$. Set

$$
u_a=a/w,\qquad d_a=|w-a|\quad\text{on the torus}.
$$

 For $H\in A_3$, write $H_a=H(z,w,a(z,w))$ and $H_w=H(z,w,w)$.

<a id="part-analytic-substitution-and-distance-ordering-on-statement"></a>

#### (i) Statement

For each $a$ there are Borel indicators $P_a$ with the following properties. The errors tend to zero along the tests uniformly over the indicated choices. All integrals use the **same** $\mu$.

- $P_a$ is approximated in $L^1(\mu)$ by elements of $A$ of absolute bounded norm. Moreover

  <a id="equation-analytic-substitution-and-distance-ordering-on-singular-statement"></a>

  $$
  D_F(P_a\mu)+D_F((1-P_a)\mu)=o(1).
  \tag{39.2.15}
  $$

- The complementary part is unchanged by substitution in bounded analytic tests, even with the original variables retained:

  <a id="equation-analytic-substitution-and-distance-ordering-on-singular-statement-2"></a>

  $$
  \sup_{\|H\|_{A_3}\le1}
        \left|\int (1-P_a)(H_a-H_w)\,d\mu\right|=o(1).
  \tag{39.2.16}
  $$

   In particular $D_{F(z,a)}((1-P_a)\mu)=o(1)$.

- The full norm of the difference is

  <a id="equation-analytic-substitution-and-distance-ordering-on-singular-statement-3"></a>

  $$
  \sup_{\|H\|_{A_3}\le1}\left|\int(H_a-H_w)\,d\mu\right|
                         =2\int P_a\,d\mu+o(1).
  \tag{39.2.17}
  $$

   The test giving the lower bound has values near opposite constants on the selected part.

- For every fixed $C\ge1$ and arbitrary contractions $a,b$,

  <a id="equation-analytic-substitution-and-distance-ordering-on-singular-statement-4"></a>

  $$
  \boxed{\quad
          \mu\{P_a=1,\ P_b=0,\ d_a\le C d_b\}=o(1).
          \quad}
  \tag{39.2.18}
  $$

   No ordering is required on the complement of this event. Thus where the two distances are comparable, the two indicators agree up to vanishing mass.

For a graph $a=t(z)$, the disk theorem and [(39.2.16)](#equation-analytic-substitution-and-distance-ordering-on-singular-statement-2) give $\int P_a\,d\mu\to1$, as in [(39.2.8)](#equation-localization-at-the-distance-to-a-graph-localization-on-singular-laws-2). This also holds if $F(z,a)$ has any uniformly bounded algebra inverse. For $a=w$, $P_a=0$. We make no assertion that $P_a$ is constant for general maps.

<a id="part-analytic-substitution-and-distance-ordering-on-direct-construction-at-the-reciprocal-distance"></a>

#### (ii) Direct construction at the reciprocal distance

Use $h,\theta_n,\Phi_n$ and the dyadic index convention of [(39.2.10)](#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation). For a fixed integer $K\ge8$, choose factors as in [(39.2.7)](#equation-localization-at-the-distance-to-a-graph-localization-on-singular-laws) with

<a id="equation-analytic-substitution-and-distance-ordering-on-singular-direct-construction-at-the-reciprocal-distance"></a>

$$
q_n\in w^{Kn}A,\qquad w^{r_n}(1-q_n)=FJ_n,\quad
     r_1=0,\quad r_n=n\ (n\ge2).
\tag{39.2.19}
$$

 We fix one default array with $K=8$ for all maps. At $d_a>0$ let $N_a$ be the least positive dyadic index with $N_a d_a\ge1$. It satisfies $1\le N_a d_a\le2$. Take $P_a=\mathbf1_{\{\Re q_{N_a}\ge1/2\}}$, with $P_a=0$ at $d_a=0$. For **any** array in [(39.2.19)](#equation-analytic-substitution-and-distance-ordering-on-singular-direct-construction-at-the-reciprocal-distance), including one with larger fixed $K$ and its own slow choice of accuracy, we claim

<a id="equation-analytic-substitution-and-distance-ordering-on-singular-direct-construction-at-the-reciprocal-distance-2"></a>

$$
\int\sum_n h(n d_a)|q_n-P_a|\,d\mu=o(1).
\tag{39.2.20}
$$

Here are the details. If $q,\widetilde q$ are two such arrays, then for $l=n,2n$, both $q_n(1-\widetilde q_l)$ and $\widetilde q_l(1-q_n)$ are within $o(1)$ of $[0,1]$. For either product $V_n$ we have $\int\sum_n h(nd_a)|V_n|\,d\mu=o(1)$. Indeed for $n\ge B$, $B$ fixed dyadic, $\theta_{n/B}(u_a)V_n$ is $F$ times an analytic column: use the lift of the complementary factor and cancel the negative powers by the delay in the first factor. At most $2n+2n$ powers are required. The column norms sum to at most $C\sup_n(\|J_n\|_\infty+\|\widetilde J_n\|_\infty)$ pointwise on the torus by [(39.2.10)](#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation). [(39.2.6)](#equation-localization-at-the-distance-to-a-graph) and positivity imply the estimate first with $\Re\theta_{n/B}$, then with $h(nd_a)$ as in [(39.2.14)](#equation-localization-at-the-distance-to-a-graph-products-at-comparable-scales), including the finitely many small indices by $\theta_1$. Only analyticity and contraction of $a(z,w)$ were used. In particular this works with $q=\widetilde q$ and $l=n$, proving the corresponding vanishing for the distance of $q_n$ to $\{0,1\}$, since $\min(|v|,|1-v|)\le2|v(1-v)|$.

Subtract the two products to get vanishing for $|q_n-\widetilde q_l|$ with the same weights. For any fixed dyadic ratio of the indices, telescope along adjacent indices. Weights $h(nd_a)$ change by at most a fixed factor at bounded ratios. On $\lambda\le nd_a\le L$, $N_a/n$ has only finitely many possible values. Compare with the default factor at $N_a$, then use its distance to $\{0,1\}$. The two tails cost $O(\lambda+1/L)$ in total. This proves [(39.2.20)](#equation-analytic-substitution-and-distance-ordering-on-singular-direct-construction-at-the-reciprocal-distance-2).

By [(39.2.10)](#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation), [(39.2.20)](#equation-analytic-substitution-and-distance-ordering-on-singular-direct-construction-at-the-reciprocal-distance-2) and the chosen value at $d_a=0$,

<a id="equation-analytic-substitution-and-distance-ordering-on-singular-direct-construction-at-the-reciprocal-distance-3"></a>

$$
Q_a=\sum_n\theta_n(a/w)q_n=P_a+o_{L^1(\mu)}(1).
\tag{39.2.21}
$$

 Each partial sum is an algebra function of uniformly bounded norm. The pointwise sums can be replaced by finite sums with arbitrarily small additional first norm error, separately at each test. This proves [(39.2.15)](#equation-analytic-substitution-and-distance-ordering-on-singular-statement) by [(39.2.6)](#equation-localization-at-the-distance-to-a-graph), including multiplication by any unit algebra column. More generally a fixed number of these indicators and their complements may be multiplied together and used as bounded analytic factors in the integral, up to $o(1)$ on uniformly bounded integrands.

<a id="part-analytic-substitution-and-distance-ordering-on-transport-and-the-sharp-norm"></a>

#### (iii) Transport and the sharp norm

The decomposition [(9.6.21)](curves-graphs-and-singular-inner-functions.md#equation-summing-all-scales-on-an-arbitrary-analytic-an-angular-decomposition-with-a-delay) applies to $H_w-H_a$ for the entire unit ball of $A_3$. Hold $(z,w)$ fixed as parameters while making the smooth cutoffs in the **last** variable. Evaluate the result at $w,a(z,w)$. The algebraic cancellations still give $D_n\in w^{r_n}A$, with $|D_n|\le C h(nd_a)$, to arbitrary uniform approximation by a finite sum. The first index is renamed 1. Insert the factors $q_n$ in this sum. The difference is $F$ times a column of norm at most $C\sup\|J_n\|_\infty$. Pair it with $1-Q_a$ by bounded partial sums, using [(39.2.6)](#equation-localization-at-the-distance-to-a-graph) and [(39.2.19)](#equation-analytic-substitution-and-distance-ordering-on-singular-direct-construction-at-the-reciprocal-distance), to obtain $o(1)$. The original difference of the two sums has bounded norm, so the replacement of $Q_a$ by $P_a$ costs $o(1)$. The remaining sum after insertion paired with $1-P_a$ is $o(1)$ by [(39.2.20)](#equation-analytic-substitution-and-distance-ordering-on-singular-direct-construction-at-the-reciprocal-distance-2). This proves [(39.2.16)](#equation-analytic-substitution-and-distance-ordering-on-singular-statement-2). For the assertion about the row use $H(z,w,v)=F(z,v)G(z,w)$ and [(39.2.15)](#equation-analytic-substitution-and-distance-ordering-on-singular-statement).

For [(39.2.17)](#equation-analytic-substitution-and-distance-ordering-on-singular-statement-3) the upper bound now follows. For the lower bound use finite sums in the three variables

$$
Q(z,w,v)=\sum_{n\le L}\theta_n(v/w)q_n(z,w).
$$

 These are analytic after cancellation. They vanish at $v=w$, and can be chosen with $Q_a=P_a+o_{L^1}(1)$, here denoting the substitution of the finite sum. On the full tridisk $-C\epsilon\le\Re Q\le1+C\epsilon$ by [(39.2.10)](#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation), the near-real property and the maximum principle. Their norms have an absolute bound. Compose with

$$
v\longmapsto
             \tan\left(\frac{\pi}{2}\frac{v-1/2}{1+2C\epsilon}\right).
$$

 The modulus is at most one since the real part of the argument lies in $[-\pi/4,\pi/4]$. This is a bounded analytic test with limits $-1,1$ at $0,1$ and bounded derivative on the relevant strip. Thus its integral difference tends to $2\int P_a\,d\mu$ up to $o(1)$. This proves [(39.2.17)](#equation-analytic-substitution-and-distance-ordering-on-singular-statement-3).

<a id="part-analytic-substitution-and-distance-ordering-on-ordering-on-an-arbitrary-event"></a>

#### (iv) Ordering on an arbitrary event

For $J\ge1$ fixed use

$$
U_n(v)=\frac1J\sum_{j=1}^J(1-\Phi_{2^j n}(v)).
$$

 On the disk $0\le\Re U_n\le1,\ |\Im U_n|\le C/J$. Indeed $\Re\Phi_L$ is harmonic with boundary values in $[0,1]$, and $|\Im\Phi_L(v)|\le C h(L|1-v|)$ by the tent difference estimate at long distances and the derivative bound at one. Also $|U_{2n}-U_n|\le C/J$ by telescoping. If $n|1-v|\ge1/C$, then $|1-U_n(v)|\le C'/J$ with $C'$ depending only on $C$.

Take [(39.2.19)](#equation-analytic-substitution-and-distance-ordering-on-singular-direct-construction-at-the-reciprocal-distance) with $K>2^J+4$. The functions

$$
H(z,w,v)=\sum_n \theta_n(a/w)\,q_n\, U_n(v/w)
$$

 are interpreted by finite truncation and bounded convergence. Every partial sum is analytic on the tridisk by the delay, uniformly bounded by [(39.2.10)](#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation), and zero at $v=w$. Apply [(39.2.16)](#equation-analytic-substitution-and-distance-ordering-on-singular-statement-2) for $b$ and then [(39.2.20)](#equation-analytic-substitution-and-distance-ordering-on-singular-direct-construction-at-the-reciprocal-distance-2) for $a$. We obtain

<a id="equation-analytic-substitution-and-distance-ordering-on-singular-ordering-on-an-arbitrary-event"></a>

$$
\int (1-P_b)P_a
           \sum_n\theta_n(u_a) U_n(u_b)\,d\mu=o_J(1).
\tag{39.2.22}
$$

 At $d_a>0$, the sum differs from $U_{N_a}(u_b)$ by at most $C''/J$, because $\sum_n h(nd_a)|\log_2(n/N_a)|\le C'''$ and [(39.2.10)](#equation-localization-at-the-distance-to-a-graph-the-positive-partition-and-its-saturation) holds. The latter $U$ has nonnegative real part everywhere and real part at least $1-C'/J$ wherever $d_a\le C d_b$. At $d_a=0$ the factor $P_a$ is zero. Take real parts in [(39.2.22)](#equation-analytic-substitution-and-distance-ordering-on-singular-ordering-on-an-arbitrary-event), pass to the sequence limit at fixed $J$ and then let $J\to\infty$. This proves [(39.2.18)](#equation-analytic-substitution-and-distance-ordering-on-singular-statement-4).

Thus the ordering uses only a bounded number of algebra operations per fixed smoothing parameter, with no count of the angular scales. These are restrictions on a putative failure sequence at equality. They do not yet rule it out.

<a id="proposition-exact-overlap-of-the-actual-tests-with-binomial-graph-laws"></a>

### Proposition 39.2.4. Exact overlap of the actual tests with binomial graph laws (conditional)

Assume $S_z(m,\delta)\le1$. Use arbitrary torus probabilities $\mu$ and parents with the original length and gap, with $\rho=D_F(\mu)\to0$ as in [(39.2.6)](#equation-localization-at-the-distance-to-a-graph). No moment, marginal or density assumptions are imposed on $\mu$. Take

$$
v=w^d,\quad t=z^l,\quad u=v/t,\quad g=v-\eta t,\quad
     d,l\ge1,\quad 0\le\eta\le1,\quad I=\overline{gA}.
$$

 All parameters can vary. Absorb phases by rotation. Let $\mathcal C_I$ be the cone of finite positive torus measures annihilating $I$, and $\mathcal P_I$ its probabilities. Write $b_I(\mu)$ for the supremum of $|\int R\,d\mu|$ over the uniform unit ball of $I$. Total variation uses full mass, and $\|\lambda\wedge\nu\|$ denotes common mass.

Divide $\mu$ as follows, using the two power indicators constructed in [Proposition 39.2.4(i)](#part-exact-overlap-of-the-actual-tests-power-indicators).

- $H$ is the part high in $w^d$, of mass $h$.

- $C$ is low in $w^d$ and high in $z^l$, of mass $c$.

- $A_0$ is low in both, of mass $a=1-h-c$.

These are restrictions to disjoint sets, with no change of the underlying law. Let $P_\eta$ denote the probability on the unit circle of density $p_\eta(u)=(1-\eta^2)/|1-\eta u|^2$ relative to normalized Haar $m$ if $\eta<1$, and a unit mass at 1 for $\eta=1$. Then

<a id="equation-exact-overlap-of-the-actual-tests-with"></a>

$$
\boxed{\quad
 \begin{aligned}
   b_I(\mu)&=h+\eta c+o(1),\\
   \sup_{\nu\in\mathcal P_I}\|\mu\wedge\nu\|
          &= a+\|c\,m\wedge (1-a)P_\eta\|+o(1),\\
   \inf_{\nu\in\mathcal C_I}\|\mu-\nu\|_{\rm TV}
          &= h+c\,\tfrac4\pi\arctan\eta+o(1).
 \end{aligned}\quad}
\tag{39.2.23}
$$

 The distance to probabilities is twice one minus twice their maximal common mass. When $c=1$, this distance is $(4/\pi)\arcsin\eta+o(1)$, whereas the distance to the cone uses the arctangent. At $\eta=1$ the defect is $1-a+o(1)$ and the probability overlap is $a+o(1)$. At $\eta=0$ they are $h+o(1)$ and $1-h+o(1)$.

<a id="part-exact-overlap-of-the-actual-tests-power-indicators"></a>

#### (i) Power indicators

Take $Q_w\in I$ by [(9.6.41)](curves-graphs-and-singular-inner-functions.md#equation-a-sharp-coefficient-for-delayed-division-on) with a power threshold $r_w=\lceil d/N\rceil$, composing with the polynomial of [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) as in [(9.6.49)](curves-graphs-and-singular-inner-functions.md#equation-a-sharp-coefficient-for-delayed-division-on-weighted-and-projection-consequences-2). Take $Q_z$ by [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) and [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) in $z$, at $r_z=\lceil l/N\rceil$. For fixed $N$ and accuracy we can require

$$
\begin{gathered}
    Q_w\in w^{Nd}A\cap I,\qquad Q_z\in z^{Nl}A,\qquad
      w^{r_w}(1-Q_w)=F G_w,\quad z^{r_z}(1-Q_z)=F G_z,\\
    {\rm dist}(Q_w,[0,1])+{\rm dist}(Q_z,[0,1])\le\epsilon .
 \end{gathered}
$$

 Use $L=N^2$ in [(9.6.41)](curves-graphs-and-singular-inner-functions.md#equation-a-sharp-coefficient-for-delayed-division-on). Send $N\to\infty,\epsilon\downarrow0$ slowly so $\rho(\|G_w\|_\infty+\|G_z\|_\infty)\to0$. Then $\int Q_j(1-Q_j)d\mu=o(1)$ by the powers and [(39.2.6)](#equation-localization-at-the-distance-to-a-graph). Thus $Q_j$ is within $o(1)$ in $L^1(\mu)$ of the indicator $B_j=\mathbf1_{\{\Re Q_j\ge1/2\}}$ by real rounding. Use $B_w,\ (1-B_w)B_z,\ (1-B_w)(1-B_z)$ for the three parts. Any other choices with these bounds give the same indicators in mass up to $o(1)$ by testing both cross products $Q_j(1-Q'_j), Q'_j(1-Q_j)$.

All three restrictions still have $D_F=o(1)$ by replacing the indicators by the bounded analytic factors. On a part low in $w^d$ the integral of any unit element of $w^k A$ is $o(1)$ for $k\ge r_w$, by using the factor $1-Q_w$ and the column $G_w$, including the factor in the other coordinate. Likewise at $z^l$. In particular for fixed integer $j\ge0$ and arbitrary bounded $S\in A$,

<a id="equation-exact-overlap-of-the-actual-tests-with-power-indicators"></a>

$$
\int v u^j S\,dC=o(1).
\tag{39.2.24}
$$

 Insert $Q_z$ at $o(1)$ cost on $C$, cancel the negative $z$-powers, and use the low-$w$ assertion. The same proof gives $\int u^j\,dC=o(1)$ for $j\ge1$. Thus the pushforward of $C$ by $u$ has asymptotically the moments of $c\,m$.

For **every** $\nu\in\mathcal C_I$ of bounded mass,

<a id="equation-exact-overlap-of-the-actual-tests-with-power-indicators-2"></a>

$$
\int |Q_w|\,d\nu=o(1),\qquad
    \int u^j Q_z\,d\nu=\eta^j\int Q_z\,d\nu\quad(j\ge1\ \text{fixed})
\tag{39.2.25}
$$

 eventually. The first assertion follows from near-reality and $Q_w\in I$; for the second cancel the powers in $(u^j-\eta^j)Q_z$ to obtain divisibility by $g$. Replacing $Q_z$ by its real clipping $Q_z^+\in[0,1]$ costs $o(1)$ in the moments.

<a id="part-exact-overlap-of-the-actual-tests-defect-and-approximation-by-positive-measures"></a>

#### (ii) Defect and approximation by positive measures

For $R\in I$ of norm at most one use [(9.6.51)](curves-graphs-and-singular-inner-functions.md#equation-the-low-coefficients-of-a-root-graph-unconditional-proof) with parameter $t(z)=\eta z^l$. On $A_0$ its integral is $o(1)$, and on $C$ it is bounded by $(1+\xi)\eta c+o_\xi(1)$. Indeed for fixed $\xi$ the cutoff exponent is eventually at least $r_w$. This gives the upper bound in the first line of [(39.2.23)](#equation-exact-overlap-of-the-actual-tests-with). Also [(5.5.1)](dual-tests-and-two-coordinate-trace-costs.md#equation-overlap-with-positive-moment-laws-positive-correction-of-approximate-moments) approximates $A_0$ to $o(1)$ in variation by a measure in $\mathcal C_I$ of mass $a$, since product Haar belongs to the cone.

For the lower bound let $\tau>0$. Uniformly in $\eta$ there exists a polynomial $p$ of bounded degree depending only on $\tau$, with $p(0)=\eta,\ p(\eta)=0$ and $\sup_{\mathbb T}|p|\le1+\tau$. Indeed take $(\eta-u)\sum_{j=0}^{K-1}(\eta r u)^j$ with fixed $r<1$ near one and $K$ large, using $\sup_{\mathbb T}|(\eta-u)/(1-\eta r u)| =(1+\eta)/(1+\eta r)$. The last formula follows by differentiating the squared ratio in $\Re u$. The algebra function

$$
Q_w+(1-Q_w)Q_z p(u)
$$

 belongs to $I$ once the negative powers cancel and has norm at most $1+\tau+o(1)$ by the near-interval property. Its integral is $h+\eta c+o_\tau(1)$ by [(39.2.24)](#equation-exact-overlap-of-the-actual-tests-with-power-indicators). This proves the defect formula.

Suppose next along a subsequence that $\eta\to\eta_0<1$. There is a measure in $\mathcal C_I$ within $o(1)$ in variation of $p_\eta(u)C$, with mass $c$. Indeed this last measure has mass $c+o(1)$ by the moments. If $\|R\|\le1$ in $I$, write $R=gS$, $\|S\|\le(1-\eta)^{-1}$. The ideal is closed before taking closure here, by the torus lower bound on $|g|$. On the torus

$$
p_\eta(u)R=(1-\eta^2)v S/(1-\eta u).
$$

 Apply [(39.2.24)](#equation-exact-overlap-of-the-actual-tests-with-power-indicators) to every fixed truncation and control the tail uniformly by geometric decay. The defect tends to zero, so [(5.5.1)](dual-tests-and-two-coordinate-trace-costs.md#equation-overlap-with-positive-moment-laws-positive-correction-of-approximate-moments) and an $o(1)$ change of mass give the assertion. In particular for $c$ bounded below, one may use any fixed bounded mass $D$ instead by comparing to $(D/c)p_\eta(u)C$.

<a id="part-exact-overlap-of-the-actual-tests-optimizing-the-overlap"></a>

#### (iii) Optimizing the overlap

Pass to subsequences so that the three masses and $\eta$ converge. In this paragraph use the same letters for their limits. Given comparison measures $\nu$ of mass tending to $M\le2$, pass to a further subsequence on which $\int Q_z^+\,d\nu\to D$, with $0\le D\le M$. By [(39.2.25)](#equation-exact-overlap-of-the-actual-tests-with-power-indicators-2) their common mass with $H$ vanishes. Their common mass with $A_0$ is at most $\min(a,M-D)+o(1)$, since $Q_z^+$ is close to zero there in the measure $A_0$. Their common part with $C$, pushed forward by $u$, has subsequential weak limits dominated by both $c\,m$ and $D P_\eta$. For the second domination replace this common part by its product with $Q_z^+$ at $o(1)$ cost, and use [(39.2.25)](#equation-exact-overlap-of-the-actual-tests-with-power-indicators-2) and density of trigonometric polynomials. Thus the limiting common mass is bounded by

<a id="equation-exact-overlap-of-the-actual-tests-with-optimizing-the-overlap"></a>

$$
\min(a,M-D)+\|c\,m\wedge D P_\eta\| .
\tag{39.2.26}
$$

 For $M=1$ this is maximized at $D=1-a$ since the wedge term is increasing and 1-Lipschitz in $D$. For the distance to the cone we need only $M\le2$, as zero has cost one. Subtract twice [(39.2.26)](#equation-exact-overlap-of-the-actual-tests-with-optimizing-the-overlap) from $1+M$. The lower bound for the distance is

$$
h+\inf_{D\ge0}\|c\,m-DP_\eta\|_{\rm TV}.
$$

 These bounds are attained in the limit when $\eta<1,\ c>0$ by using the two positive approximations of [Proposition 39.2.4(ii)](#part-exact-overlap-of-the-actual-tests-defect-and-approximation-by-positive-measures), summing the measure of mass $a$ and the appropriate mass on $C$. Their mutual leakage costs only $o(1)$ since the approximated measures are on disjoint parts. Integrals of the continuous minima or absolute differences converge by the moments on $C$. If $c=0$ or $\eta=1$, the wedge term is zero. Use only the approximation to $A_0$ and fill missing probability mass by product Haar when necessary. The wedge expression is continuous at $\eta=1$ since $P_\eta$ tends to a point mass and $m$ is nonatomic, by splitting inside and outside a small arc around 1.

For $0<\eta<1,\ c>0$ the minimizer is $D=c(1-\eta^2)/(1+\eta^2)$. Indeed the arc where $D p_\eta>c$ has angle from the center to an endpoint $\alpha=\pi/2-2\arctan\eta$ and Poisson mass $1/2$, by the half-angle substitution. This gives zero derivative of the convex distance. The minimum is $c(1-2\alpha/\pi)$. At $D=c=1$ the corresponding half-angle is $\arccos\eta$, with Poisson mass $1-\arccos\eta/\pi$. These evaluations and the endpoints give [(39.2.23)](#equation-exact-overlap-of-the-actual-tests-with).

The scalar distance evaluations were also checked by midpoint quadrature on $2^{19}$ points at eight radii from zero to 0.998. The largest absolute error was below $2\cdot10^{-9}$. The upper bounds and limiting argument above are analytic. The profile does not itself exclude a sequence with the stated singularity hypothesis.

<a id="proposition-an-extremal-phase-at-all-graph-scales"></a>

### Proposition 39.2.5. An extremal phase at all graph scales (conditional)

This argument treats **$s=S_z>1$**. Put $r=1/s,\ d_0=\sqrt{1-r^2}$. Use the parent gap $\delta\le |F|\le1$ on the closed bidisk and $A=A(\mathbb D^2)$. Let $x$ be an extremal sequence of unit vectors in $\mathcal H=\overline{A}^{L^2(\sigma)}$, with

$$
\alpha(0)\to0,\qquad \|U^*x\|\to r,\qquad
         U=M_z,\qquad \alpha(k)=\|M_F^* U^k x\| .
$$

 The torus law $\sigma$, row and all data may move. Put $u=(I-UU^*)x,\ \mu=|x|^2\sigma,\ \nu=|u|^2\sigma/\|u\|^2$. As in [(38.8.1)](power-tests-and-norming-laws.md#equation-an-extremal-evaluation-formula-with-moving-laurent-a-common-function-at-the-moving) there is a Schur function $H\in zA$ satisfying

<a id="equation-an-extremal-phase-at-all-graph-scales"></a>

$$
H x=(x-u)/r+o_{L^2(\sigma)}(1),\qquad
        \int(1-|H|^2)d\mu=o(1),\qquad
         \nu=d_0^{-2}|1-rH|^2\mu+o_{\rm TV}(1).
\tag{39.2.27}
$$

 In particular the last two laws have comparable bounded density factors up to $o(1)$ in variation. The phase $H$ can be chosen independently of the graphs and scales.

<a id="part-an-extremal-phase-at-all-graph-the-scale-of-a-moving-group-of-graphs"></a>

#### (i) The scale of a moving group of graphs

Take a positive integer $D$ with $\alpha(D)\to0$. This includes $D=1$ by [(11.1.12)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible-2). Any bounded enlargement is permitted by [(11.1.12)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible-2). For fixed $b\ge1$, take arbitrary $1\le d_i\le D$ and any disk algebra contractions $t_i=t_i(w)$. Let $a_i$ be the largest dyadic integer $\le D/d_i$. On the torus let

$$
v_i=t_i(w)/z^{d_i},\qquad
       d=\min(1,\min_i a_i|1-v_i|),\qquad
       h(t)=\min(t,1/t),\quad h(0)=0 .
$$

 Thus $nD$ when $nd$ is of order one is comparable to $\max(D,\max_i d_i/|1-v_i|)$. Indices $n$ below are dyadic starting at 1.

Take Schur functions $p_n$ satisfying, for a common $r'\to r$, integers $K\to\infty$ and a fixed $C_0$,

<a id="equation-an-extremal-phase-at-all-graph-scales-the-scale-of-a-moving-group"></a>

$$
p_n\in z^{KnD}A,\qquad z^{l_n}(r'-p_n)=FG_n,\qquad
    0\le l_n\le C_0 nD,\qquad
                \alpha(D)\sup_n\|G_n\|_\infty\to0.
\tag{39.2.28}
$$

 We can use $l_n=nD$ by [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), taking $r'=1/(s+\epsilon)$, with slack decreasing and $K$ increasing sufficiently slowly. There is no common upper bound on the graph orders. Then

<a id="equation-an-extremal-phase-at-all-graph-scales-the-scale-of-a-moving-group-2"></a>

$$
\boxed{\quad
      \mu\{d=0\}+\int\sum_n h(nd)|p_n-H|^2\,d\mu=o(1).
      \quad}
\tag{39.2.29}
$$

 The same holds under $\nu$ by [(39.2.27)](#equation-an-extremal-phase-at-all-graph-scales). In particular a possibly very small distance selects the same phase in physical space. It is important here that the delay factor can grow in [(39.2.28)](#equation-an-extremal-phase-at-all-graph-scales-the-scale-of-a-moving-group).

For **any** fixed $M$ and finite array $g_n$ satisfying $z^{MnD}g_n\in A,\ |g_n|\le h(nd)$, set $g=\sum_n g_n$. With $P$ the projection in $L^2(\sigma)$ onto $\mathcal H$, we have uniformly

<a id="equation-an-extremal-phase-at-all-graph-scales-the-scale-of-a-moving-group-3"></a>

$$
\boxed{\quad
   y=P(\bar g x),\qquad
       \|M_F^* y\|+\|(M_H^*-rI)y\|=o(1).
      \quad}
\tag{39.2.30}
$$

 For fixed $j\ge1$,

<a id="equation-an-extremal-phase-at-all-graph-scales-the-scale-of-a-moving-group-4"></a>

$$
\int g H^j d\mu=r^j\int g\,d\mu+o(1),\qquad
                         \int g H^j d\nu=o(1).
\tag{39.2.31}
$$

 These are statements about the original spaces and laws. No shift invariance of $\sigma$ or purity assumption is used.

<a id="part-an-extremal-phase-at-all-graph-geometric-averaging-of-complex-masks"></a>

#### (ii) Geometric averaging of complex masks

Write $\Phi_k$ as in [Proposition 9.6.7](curves-graphs-and-singular-inner-functions.md#proposition-sharp-residual-and-weighted-coefficients-on-finite-unions-of-graphs). Put $Z_n=\prod_i(1-\Phi_{a_i n}(v_i))$, $Z_{1/2}=0$, $\theta_n=Z_n-Z_{n/2}$. The argument of [(9.6.45)](curves-graphs-and-singular-inner-functions.md#equation-a-sharp-coefficient-for-delayed-division-on-different-orders-and-one-angular-decomposition-2) with $J=1$ gives

<a id="equation-an-extremal-phase-at-all-graph-scales-geometric-averaging-of-complex-masks"></a>

$$
\sum_n\theta_n=\mathbf1_{d>0},\quad
       |\theta_n|\le C_b h(nd),\qquad z^{bnD}\theta_n\in A.
\tag{39.2.32}
$$

 The first estimate follows by bounding the factor attaining the minimum when $nd\le1$, and expanding a product difference with $|\Phi_k(v)|\le C/(k|1-v|)$ otherwise. The cap at one permits a constant bound at $n=1$. The $\theta_n$ need not have positive real part.

Here is a useful refinement of the averaging in [(9.6.36)](curves-graphs-and-singular-inner-functions.md#equation-sharp-residual-and-weighted-coefficients-on-finite-masks-whose-absolute-sum-is-as). Fix $0<t<(\log 2)/2$. For $i\in\mathbb Z$ use

$$
R_i=\tanh(t/2)e^{-t|i|},\qquad
       W_i=\sum_{k\ge0}R_{i-k}\theta_{2^k}.
$$

 In each array fold all indices $i\le0$ into $i=0$ after the indicated convolution. On $d>0$ let $m\ge0$ be the least integer with $2^m d\ge1$. Put $\beta_i=R_{i-m}$ with the same folding. Thus

<a id="equation-an-extremal-phase-at-all-graph-scales-geometric-averaging-of-complex-masks-2"></a>

$$
\sum_{i\ge0} W_i=\sum_{i\ge0}\beta_i=1,\qquad
      |W_i-\beta_i|\le C_b t\beta_i,\qquad
      \beta_i\ge c t h(2^i d).
\tag{39.2.33}
$$

 Indeed before folding, $|R_{i-k}/R_{i-m}-1|\le t|k-m|e^{t|k-m|}$ and $|\theta_{2^k}|\le C_b 2^{-|k-m|}$. Sum their product, and then fold. Define both arrays as zero at $d=0$. In particular the total absolute sum is at most $1+C_b t^2$ for $t$ small by Taylor expansion at 1 and the exact sum. More useful will be the relative error itself.

For fixed integer $J\ge1$, first set $R_{i-k}=0$ when $|i-k|>J$, then convolve and fold to get $W_i^J$. No renormalization is needed. Pointwise

<a id="equation-an-extremal-phase-at-all-graph-scales-geometric-averaging-of-complex-masks-3"></a>

$$
\sum_{i\ge0}|W_i^J-W_i|\le C_b e^{-tJ},\quad
      |W_i^J|\le C_{b,J}h(2^i d),\qquad z^{b2^J 2^i D} W_i^J\in A .
\tag{39.2.34}
$$

 The folded first term uses only $k\le J$. All estimates so far are deterministic on the torus.

<a id="part-an-extremal-phase-at-all-graph-the-extremal-pairing"></a>

#### (iii) The extremal pairing

Set $Q^J=\sum_{i\ge0}W_i^J p_{2^i}$. For fixed $t,J$ the partial sums are in $zA$ eventually along the tests by [(39.2.28)](#equation-an-extremal-phase-at-all-graph-scales-the-scale-of-a-moving-group), [(39.2.34)](#equation-an-extremal-phase-at-all-graph-scales-geometric-averaging-of-complex-masks-3). They have a common absolute bound on the torus, and pointwise convergence suffices. We claim

<a id="equation-an-extremal-phase-at-all-graph-scales-the-extremal-pairing"></a>

$$
\limsup\left|\int (r'-Q^J)\,d\mu\right|
                                   \le C_b e^{-tJ}.
\tag{39.2.35}
$$

 Here and below constants also allow fixed row parameters. We give details because the lift bounds in [(39.2.28)](#equation-an-extremal-phase-at-all-graph-scales-the-scale-of-a-moving-group) can grow.

Use [(9.6.42)](curves-graphs-and-singular-inner-functions.md#equation-a-sharp-coefficient-for-delayed-division-on-a-difference-with-a-bounded-lift)–[(9.6.44)](curves-graphs-and-singular-inner-functions.md#equation-a-sharp-coefficient-for-delayed-division-on-different-orders-and-one-angular-decomposition) with coordinates exchanged. For any prescribed uniform error write

$$
z^D\simeq F X+\sum_n B_n,\qquad
           |B_n|\le C_b h(nd),\quad B_n\in z^{s_n}A,
              \quad s_1=D,\ s_n=nD/2\ (n\ge2).
$$

 Indeed use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) at $D,2D+\sum_i d_i$, insert [(9.6.43)](curves-graphs-and-singular-inner-functions.md#equation-a-sharp-coefficient-for-delayed-division-on-a-difference-with-a-bounded-lift-2) and group the angular blocks with $k\le a_i$ at $n=1$, $k=a_i n$ otherwise. The only size requirement in this grouping is $D/2<a_i d_i\le D$. All bounds including that of $X$ are common, and the sum is finite at each test.

Multiply by $r'-Q^J$ and pair the result times $x$ with $U^D x$. The left pairing is the integral in [(39.2.35)](#equation-an-extremal-phase-at-all-graph-scales-the-extremal-pairing). The term with $FX$ costs $O(\alpha(D))$ using partial sums and then dominated convergence. In the remaining finite sum one may replace $B_n$ by $B_n p'_n$ with $p'_n\in z^{K'nD}A,\ \|p'_n\|_\infty\le s+1$, and $z^{s_n}(1-p'_n)=F L_n$ of common column bound by [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) for any fixed integer $K'$. The cost tends to zero for fixed $K'$ since $\sum |B_n|\le C_b$ and the difference is $F$ times $\sum (B_n/z^{s_n}) L_n$, still multiplied by $r'-Q^J$.

At $d=0$ all $B_n$ vanish. Elsewhere replace $r'-Q^J$ by $\sum_i W_i^J(r'-p_{2^i})$ at cost $O_b(e^{-tJ})$ by [(39.2.34)](#equation-an-extremal-phase-at-all-graph-scales-geometric-averaging-of-complex-masks-3). Fix a large dyadic $L$, then choose $K'>(C_0+b2^J)L$. Terms $2^i\le Ln$ in the double sum are $F$ times the analytic columns

$$
B_n(p'_n/z^{l_{2^i}}) W_i^J G_{2^i}.
$$

 Their total norm is at most $C_b\sup_n\|G_n\|_\infty$ by absolute summation. Thus the pairing tends to zero by [(39.2.28)](#equation-an-extremal-phase-at-all-graph-scales-the-scale-of-a-moving-group), without multiplying this growing bound by a phase approximation error. The other terms are bounded in absolute sum by $C_{b,J}(1+\log L)/L$ by [(39.2.34)](#equation-an-extremal-phase-at-all-graph-scales-geometric-averaging-of-complex-masks-3) and the dyadic product estimate of [(9.6.39)](curves-graphs-and-singular-inner-functions.md#equation-sharp-residual-and-weighted-coefficients-on-finite-a-uniform-algebraic-assertion-for-arbitrary-3). Let the test index tend to infinity before $L\to\infty$, and take arbitrarily small uniform error in the finite sum. This proves [(39.2.35)](#equation-an-extremal-phase-at-all-graph-scales-the-extremal-pairing).

Since $Q^J x\perp u$, [(39.2.27)](#equation-an-extremal-phase-at-all-graph-scales) gives $\int Q^J\bar H\,d\mu=r^{-1}\int Q^J\,d\mu+o(1)$. Use [(39.2.34)](#equation-an-extremal-phase-at-all-graph-scales-geometric-averaging-of-complex-masks-3), [(39.2.35)](#equation-an-extremal-phase-at-all-graph-scales-the-extremal-pairing) and let $J\to\infty$ **after** the test limit, at fixed $t$. This proves

$$
\int\sum_{i\ge0} W_i p_{2^i}\bar H\,d\mu=1+o(1).
$$

 No analytic assertion about the sum with untruncated $W_i$ is required. Write

$$
E=\int\sum_i\beta_i |p_{2^i}-H|^2\,d\mu.
$$

 By [(39.2.33)](#equation-an-extremal-phase-at-all-graph-scales-geometric-averaging-of-complex-masks-2), replacing $W_i$ by $\beta_i$ costs at most $C_b t\sqrt E$ in this last integral with $p_{2^i}\bar H$: subtract $H$ from each $p_{2^i}$ in the difference using the equal sums. Taking real parts and using $1-\Re(p\bar H)\ge |p-H|^2/2$ yields

$$
\mu\{d=0\}+E/2\le C_b t\sqrt E+o(1).
$$

 Thus $\limsup E\le C_b t^2$ and the weighted sum in [(39.2.29)](#equation-an-extremal-phase-at-all-graph-scales-the-scale-of-a-moving-group-2) has upper limit at most $C_b t$. Let $t\downarrow0$. This gives [(39.2.29)](#equation-an-extremal-phase-at-all-graph-scales-the-scale-of-a-moving-group-2) including the graph mass. A bound only linear in $t$ for $E$ would not justify this step.

<a id="part-an-extremal-phase-at-all-graph-the-adjoint-assertion"></a>

#### (iv) The adjoint assertion

For any admissible array set $V=\sum_n g_n p_n$. For all sufficiently late tests it is in $zA$ and $\|V\|_\infty\le C$. By [(39.2.29)](#equation-an-extremal-phase-at-all-graph-scales-the-scale-of-a-moving-group-2), Cauchy–Schwarz and the bounded pointwise weight sum,

$$
\|V-gH\|_{L^2(\mu)}=o(1),\qquad
                 \|V\bar H-g\|_{L^2(\mu)}=o(1).
$$

 For every unit $f\in\mathcal H$,

$$
\langle f,y\rangle=\langle gf,x\rangle
       =\langle Vf,Hx\rangle+o(1)
       =r^{-1}\langle Vf,x\rangle+o(1)
       =r^{-1}\langle Hf,y\rangle+o(1).
$$

 Use [(39.2.27)](#equation-an-extremal-phase-at-all-graph-scales) and $Vf\perp u$. In the same calculation with $f=Ff_0$, $\|f_0\|\le1$, the third pairing is $O(\alpha(0))$ by analyticity and the bound on $V$. All errors are uniform in these vectors. This proves [(39.2.30)](#equation-an-extremal-phase-at-all-graph-scales-the-scale-of-a-moving-group-3). Iterate the identity on $f=x,Hx,\ldots$ for the first formula of [(39.2.31)](#equation-an-extremal-phase-at-all-graph-scales-the-scale-of-a-moving-group-4). For the second use $\langle g H^j u,u\rangle=\langle V H^{j-1}u,u\rangle+o(1)$ by [(39.2.27)](#equation-an-extremal-phase-at-all-graph-scales) and the comparison of laws. The right pairing vanishes since $V\in zA$.

The hypothesis $\alpha(D)\to0$ still restricts the starting scale. Finer **local** scales $nD$ used here do not require $\alpha(nD)\to0$. This does not establish either endpoint.

<a id="part-an-extremal-phase-at-all-graph-check-on-the-deterministic-mask-estimate"></a>

#### (v) Check on the deterministic mask estimate

A numerical check used three factors with $a_i=1$ on a permuted grid of circle, radial and interior points, keeping $d>10^{-15}$. The scale index ranged from 0 through 83. The final output index included the geometric upper tail of the truncated input. For $t=0.3,0.15,0.075,0.0375,0.01875$ the largest values of $(\sum_i|W_i|-1)/t^2$ on this grid were about $1.69,2.08,2.31,2.46,2.54$. The proof of [(39.2.33)](#equation-an-extremal-phase-at-all-graph-scales-geometric-averaging-of-complex-masks-2) does not use the computation.

<a id="section-delayed-marginals-on-arcs"></a>

## 39.3. Delayed marginals on arcs

Allow the lengths of arcs and both powers to vary. The domination statements seek one exact moment law for the different delayed estimates. They concern a first-norm moment tolerance, distinct from the quadratic tolerance in the strictness criterion.

<a id="proposition-sparse-marginals-and-extraction-at-two-moving-centers"></a>

### Proposition 39.3.1. Sparse marginals and extraction at two moving centers

The bounds below do **not** assume $S_z\le1$. The delay is for the parent with gap $\delta$ on the closed bidisk. All constants can depend on this gap, the length and the indicated delay budget.

<a id="part-sparse-marginals-and-extraction-at-two-positive-real-analytic-functions-have-cheap-lifts-at-a-small"></a>

#### (i) Positive-real analytic functions have cheap lifts at a small mean

Use $A=A(\mathbb D^2)$ and $c_F(a)=\inf_{FY=a}\|Y\|_\infty$ over algebra columns. Let $U=\beta_b(z)=(z-b)/(1-\bar b z)$. Assume

$$
\delta\le |F|\le1,\qquad c_F(U^N)\le B,\quad N\ge1 .
$$

 In particular at $b=0$ this last bound holds for all parents of degree at most $N$ in $z$, with any other degree, by the delayed estimate recalled in [Proposition 8.6.8](delayed-division-and-powers.md#proposition-changing-a-disk-map-at-the-scale-of-a-delayed). Choose $0<\gamma<1$ as in [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible). Write

$$
W_N(p)=(1+\log(1+Np))^\gamma .
$$

 Under $S_z\le1$ any fixed $\gamma>0$ is allowed.

Suppose $f\in A,\ \|f\|_\infty\le1$, and either $\Re f\ge0,\ \sup_w |f(b,w)|\le p$, or $\sup_w\int |f(\zeta,w)|P_b(\zeta)dm(\zeta)\le p$. Then

<a id="equation-sparse-marginals-and-extraction-at-two-moving-positive-real-analytic-functions-have-cheap"></a>

$$
\boxed{\quad c_F(f)\le C_B W_N(p).\quad}
\tag{39.3.1}
$$

 The proof actually needs only that every $U$-Taylor coefficient of order below $N$ has norm at most $2p$. For positive real part this follows by taking Fourier coefficients of the real part on each disk section, with constant term controlled separately. The other hypothesis bounds the coefficients directly.

Indeed work in the $U$ coordinate. By [(8.6.49)](delayed-division-and-powers.md#equation-changing-a-disk-map-at-the-scale-proof), for $0\le k<N$ one has $c_F(U^k)\le C_B W_N(1/(k+1))$. For $0<p\le1$ take $j=\min(N,\lfloor1/p\rfloor)$, use the first $j$ coefficients, and divide the remainder by $U^j$. The quotient has norm at most $1+2jp\le3$ by the boundary bound. The cost is at most

$$
C_B\left(2p\sum_{k=0}^{j-1}W_N(1/(k+1))
              +3W_N(1/(j+1))\right)\le C'_B W_N(p).
$$

 For the last comparison group $k+1$ between $2^{-l-1}j$ and $2^{-l}j$, of cardinality at most $2^{-l}j$. The logarithmic factor costs at most $C(1+l)^\gamma W_N(1/j)$, and either $j=N$ or $1/j\le2p$. At $p=0$ use the high power, and at $p>1$ use the cost at $k=0$.

<a id="part-sparse-marginals-and-extraction-at-two-arbitrary-borel-sets-without-an-interval-count"></a>

#### (ii) Arbitrary Borel sets, without an interval count

Work in $H_\nu=\overline A^{L^2(\nu)}$, for any torus probability $\nu$, and let $h\in H_\nu$. Write $e_h=\|M_F^*h\|$ and $d\kappa=|h|^2d\nu$. For every Borel set $L$ on the first circle,

<a id="equation-sparse-marginals-and-extraction-at-two-moving-arbitrary-borel-sets-without-an-interval"></a>

$$
\boxed{\quad
    \kappa_z(L)\le C_B e_h\|h\|\, W_N(P_b m(L)).\quad}
\tag{39.3.2}
$$

 Here $P_b m(L)=\int_L P_b\,dm$. Indeed for any analytic $f$ in [(39.3.1)](#equation-sparse-marginals-and-extraction-at-two-moving-positive-real-analytic-functions-have-cheap), $\left|\int f\,d\kappa\right|\le C_B e_h\|h\| W_N(p)$ by testing with a lift times $h$. For compact $L$ choose a smooth $0\le v\le1$ equal to one on $L$, with $p=\int vP_b\,dm$ arbitrarily close to $P_b m(L)$. Take a disk algebra $J$ with $\Re J=v$ on the circle and $J(b)=p$, and set $f=J/(1+J)$. Then $|f|^2\le\Re f\le1,\ f(b)\le p$, and $\Re f\ge1/2$ on $L$. Use [(39.3.1)](#equation-sparse-marginals-and-extraction-at-two-moving-positive-real-analytic-functions-have-cheap) and regularity. The same estimate for a probability $\kappa$ holds with $e_h\|h\|$ replaced by its uniform dual error $\sup_{\|G\|_\infty\le1}|\int FG\,d\kappa|$.

For example, if $\|h\|=1,\ e_h\to0$, any moving sets of fixed positive $\kappa_z$-mass $s_0$ require

<a id="equation-sparse-marginals-and-extraction-at-two-moving-arbitrary-borel-sets-without-an-interval-2"></a>

$$
N P_b m(L)\ \ge\
      \exp\big((s_0/(C_B e_h))^{1/\gamma}-1\big)-1.
\tag{39.3.3}
$$

 This is a marginal statement in delay coordinates. It does not control the number or location of atoms in a conditional law given the other coordinate. For the conditional question see [Proposition 38.8.4](power-tests-and-norming-laws.md#proposition-nonconcentration-at-all-projection-levels) and the improvement following [(8.6.52)](delayed-division-and-powers.md#equation-changing-a-disk-map-at-the-scale-a-consequence-at-the-original-gap), both using $S_z\le1$.

<a id="part-sparse-marginals-and-extraction-at-two-relative-bounds-on-each-rare-pair"></a>

#### (iii) Relative bounds on each rare pair

Use $(F-E)\mu\perp A^m,\ |E|\le\epsilon$, and set

$$
V=\beta_c(w),\quad D=UV,\qquad
 \nu=\frac{P_b(z)P_c(w)\mu}{\int P_bP_c\,d\mu},\qquad
         h=M_D^*1\text{ on }H_\nu,\qquad t=\|h\|^2 .
$$

 For **every** pair of centers with the stated delay and **all** Borel side sets $L,M$, write $p=P_b m(L)$, $q=P_c m(M)$. Then

<a id="equation-sparse-marginals-and-extraction-at-two-moving-relative-bounds-on-each-rare-pair"></a>

$$
\boxed{\quad
 \sqrt{\nu(L\times M)}\le
       \sqrt{(1-t)(p+q)}
       +C_B \big(\epsilon\sqrt t\,W_N(p)\big)^{1/2}.\quad}
\tag{39.3.4}
$$

 This follows from [(5.2.3)](dual-tests-and-two-coordinate-trace-costs.md#equation-sharp-rectangle-bounds-and-projections-for-product-a-relative-all-center-inequality-for)–[(5.2.4)](dual-tests-and-two-coordinate-trace-costs.md#equation-sharp-rectangle-bounds-and-projections-for-product-a-relative-all-center-inequality-for-2) and [(39.3.2)](#equation-sparse-marginals-and-extraction-at-two-moving-arbitrary-borel-sets-without-an-interval) on $h$. In particular, if $Np=O(1)$, $\epsilon\to0$, and $p+q\to0$, the rectangle has vanishing **normalized** mass. There is no assumption about the delay in the second variable, and no lower bound on the normalizer. The same conclusion holds for $p$ larger as long as $\epsilon W_N(p)\to0$.

<a id="part-sparse-marginals-and-extraction-at-two-the-opposite-moment-condition-on-an-enlargement"></a>

#### (iv) The opposite moment condition on an enlargement

There is a stronger conclusion for $p\to0$, $\epsilon\to0,\ \epsilon W_N(p)\to0$ along any sequence. For arbitrary such $L$ there are Borel $L'$ with

<a id="equation-sparse-marginals-and-extraction-at-two-moving-the-opposite-moment-condition-on-an"></a>

$$
\begin{gathered}
 P_b m(L')=o(1),\qquad \nu_z(L\setminus L')=o(1),\\
 \sup_{g\in A,\ \|g\|_\infty\le1}
 \left|\int_{\{z\in L'\}} V g\,d\nu\right|=o(1).
 \end{gathered}
\tag{39.3.5}
$$

 One may include all of $L$ by a further change of vanishing mass. Thus the part extracted from a sparse first marginal has the **second** slice moments, up to vanishing variation error by [(5.5.1)](dual-tests-and-two-coordinate-trace-costs.md#equation-overlap-with-positive-moment-laws-positive-correction-of-approximate-moments) after normalizing when that part has mass bounded below. The second marginal of this part differs in variation from its mass times $P_c\,dm$ by $o(1)$, also without a lower bound on the mass by a subsequence argument.

To prove [(39.3.5)](#equation-sparse-marginals-and-extraction-at-two-moving-the-opposite-moment-condition-on-an) approximate $L$ by a compact subset up to $o(1)$ of $\nu_z$, choose $v,J$ as in [Proposition 39.3.1(ii)](#part-sparse-marginals-and-extraction-at-two-arbitrary-borel-sets-without-an-interval-count) for that compact subset, and let $p_0=J(b)$, choosing $p_0\le p+o(1/N)$ with error also $o(1)$. Choose integers $j\to\infty$ so slowly that $2^{2j}p_0\to0,\ \epsilon W_N(2^{2j}p_0)\to0$; this is possible by the logarithm in $W_N$. For $j\le l\le 2j$ put

$$
f_l=\frac{2^l J}{1+2^l J},\qquad
                 L_l=\{2^l|J|\ge1\}.
$$

 The pointwise sum $\sum_{l=j}^{2j}|f_l-\mathbf1_{L_l}|$ is bounded by an absolute constant, by the two geometric series and $\Re J\ge0$. Choose $l$ with this individual error $O(1/j)$ in $L^1(\nu_z)$. On $L_l$, $\Re f_l\ge |f_l|^2\ge1/4$, and consequently $P_b m(L_l)\le4 f_l(b)\le4\cdot2^{2j}p_0$.

Write $1=x+Uy+Dh$ in $H_\nu$ with $x\in K_U,\ y\in K_V$ as in [Proposition 5.2.1(i)](dual-tests-and-two-coordinate-trace-costs.md#part-sharp-rectangle-bounds-and-projections-for-a-domination-with-constant-one) of Sharp rectangles. On $L'=L_l$, the squared norm of $x$ is $o(1)$ by its Poisson marginal. The squared norm there of $h$ is also $o(1)$, by [(39.3.1)](#equation-sparse-marginals-and-extraction-at-two-moving-positive-real-analytic-functions-have-cheap) applied to $f_l$ and [(5.2.3)](dual-tests-and-two-coordinate-trace-costs.md#equation-sharp-rectangle-bounds-and-projections-for-product-a-relative-all-center-inequality-for), since $\Re f_l\ge1/4$ there. Thus $\|\mathbf1_{L'}(1-Uy)\|_2=o(1)$, and $\mathbf1_{L'}\nu$ differs from $\mathbf1_{L'} |y|^2\nu$ by $o(1)$ in variation. To replace the last indicator by $f_l$, use also the $O(1/j)$ estimate on $L'^c$. On that complement

$$
\int_{L'^c}|f_l|^2|y|^2d\nu
 \le 3\int_{L'^c}|f_l|^2(1+|x|^2+|h|^2)d\nu=o(1).
$$

 The three terms use respectively the indicator error, the Poisson marginal and the same positive-real lift. Cauchy–Schwarz now controls the first power. Finally $\int f_l Vg |y|^2d\nu=0$ by $y\in K_V$. This proves [(39.3.5)](#equation-sparse-marginals-and-extraction-at-two-moving-the-opposite-moment-condition-on-an), with no exchange of a limit and a supremum over the two centers. The result concerns the enlarged set, not a general restriction inside that set.

No estimate here removes the growth when the delay is very large relative to the inverse dual error. In particular [(39.3.3)](#equation-sparse-marginals-and-extraction-at-two-moving-arbitrary-borel-sets-without-an-interval-2) does not contradict the known possible rate bounds on the full inverse cost.

<a id="proposition-sector-estimates-for-delayed-marginals"></a>

### Proposition 39.3.2. Sector estimates for delayed marginals

No hypothesis on $S_z$. The assumption on the test in this argument is **pointwise** dual error. The conclusion for arbitrary small sets has no additive error, unlike [(39.3.2)](#equation-sparse-marginals-and-extraction-at-two-moving-arbitrary-borel-sets-without-an-interval) for a general Hilbert vector.

Let $A=A(\mathbb D^2)$, $\delta\le |F|\le1$ on the closed bidisk, and let $\mu$ be a torus probability with

$$
(F-E)\mu\perp A^m,\qquad |E|\le\epsilon
                                      \quad\mu\text{-a.e.}
$$

 These include an exact inverse norming law at the reciprocal inverse cost, and the regular laws in [Proposition 40.1.9](harmonic-metrics-and-kernel-projections.md#proposition-joint-tests-for-a-row-and-its-inverse). Let $U\in A$ be inner and suppose $F Y_N=U^N$, $N\ge1,\ \|Y_N\|_\infty\le B$. Write $d=\epsilon B$ and $b_j=c_F(U^j)$ for the algebra division costs. Choose any $a\in A$ with $|a|\le1$ and any nonnegative continuous $u$ with $au\in A,\ \int u\,d\mu>0$. Normalize $\nu=u\mu/\int u\,d\mu$. Let $\sigma$ be the probability on the circle obtained by mapping $\nu$ by $D=Ua$, replacing each interior value by its Poisson law and keeping each boundary value as an atom. Thus analytic moments are preserved. We use normalized Haar measure $m_1$.

<a id="part-sector-estimates-for-delayed-marginals-an-analytic-measure-after-a-shift-with-small-argument"></a>

#### (i) An analytic measure after a shift, with small argument

Apply the same map and Poisson replacement to the complex measure

$$
(1-\bar U^N E Y_N)\nu
$$

 and call the answer $\rho$. Then

<a id="equation-sector-estimates-for-delayed-marginals-an-analytic-measure-after-a-shift"></a>

$$
\begin{gathered}
    |d\rho/d\sigma-1|\le d,\qquad
                  \widehat\rho(-j)=0\quad(j\ge N),\\
    |\widehat\sigma(-j)|\le\epsilon b_j\quad(1\le j<N),
    \qquad \widehat\tau(n)=\int t^{-n}\,d\tau(t).
 \end{gathered}
\tag{39.3.6}
$$

 Indeed multiply the lifted identity at $N$ by $U^{j-N} a^j u$, analytic when $j\ge N$. Use the identity at $j$ for the lower moments, with $a^j u$ analytic, then take an infimum. Domination passes through a probability kernel. All constants are relative to the normalized probability. For $u=1$ one also has $1\le\epsilon b_0$.

Set $\theta=\arcsin d$ for $0\le d<1$. For every integer $l\ge2$ with $l\theta<\pi/2$ the probability has a density and

<a id="equation-sector-estimates-for-delayed-marginals-an-analytic-measure-after-a-shift-2"></a>

$$
\boxed{\quad
 \left\|\frac{d\sigma}{dm_1}\right\|_l
   \le
   \frac{C N^{1/2-1/l}
      (1+N d^2+\epsilon^2\sum_{j=1}^{N-1} b_j^2)^{1/2}}
        {(1-d)\cos(l\theta)^{1/l}} .
       \quad}
\tag{39.3.7}
$$

 The numerical constant $C$ is independent of $l$. If $U=\beta_b(z)$ is a coordinate automorphism then [(8.6.49)](delayed-division-and-powers.md#equation-changing-a-disk-map-at-the-scale-proof) gives $\sum_{0\le j<N} b_j^2\le C_B N$ by dyadic grouping. Thus in the untilted case, for **any** $a$, and $ld\le1/2$,

<a id="equation-sector-estimates-for-delayed-marginals-an-analytic-measure-after-a-shift-3"></a>

$$
\left\|\frac{d\sigma}{dm_1}\right\|_l
      \le C_B\epsilon N^{1-1/l},\qquad
 \boxed{\quad \sigma(L)\le C_B\epsilon
                       (N m_1(L))^{1-1/l} .\quad}
\tag{39.3.8}
$$

 In particular arbitrary Borel null sets are excluded, and the exponent can approach one with the pointwise error. The power $N$ is a delay for the **original** parent. It need not be the degree of the map $a$, which need not even be rational.

For the proof convolve $\rho,\sigma$ by the same Fejér kernel of arbitrary order, writing $f,g$ for the two densities. Thus $g\ge0,\ |f-g|\le dg$, and $f$ has no frequency $\le-N$. The complex number $f$ is in the sector of half-angle $\theta$ around the positive ray. Hence

$$
(1-d)^l\cos(l\theta)\int g^l\,dm_1\le\Re\int f^l\,dm_1 .
$$

 For a bound independent of the smoothing order, put $h_n=e^{-n/N}|\hat f(n)|$. Since $g$ is real, [(39.3.6)](#equation-sector-estimates-for-delayed-marginals-an-analytic-measure-after-a-shift) bounds $|\hat f(n)|$ by $\epsilon b_{|n|}+d$ for $0<|n|<N$, and by $2d$ for $n\ge N$, using the vanishing coefficient on the negative side. The zero term is at most $1+d$. With $D_0^2=1+Nd^2+ \epsilon^2\sum_{j=1}^{N-1} b_j^2$, it follows by Cauchy–Schwarz and geometric summation that

$$
\|h\|_2\le C D_0,\qquad
             \|h\|_1\le C\sqrt N D_0 .
$$

 The exponential weights cancel on a zero sum of indices. Thus $|\int f^l|\le(h^{*l})_0\le\|h\|_2^2\|h\|_1^{l-2}$. Pass to a weakly convergent subsequence in $L^l$, identified by continuous tests. This proves [(39.3.7)](#equation-sector-estimates-for-delayed-marginals-an-analytic-measure-after-a-shift-2), without assuming a density to begin with.

<a id="part-sector-estimates-for-delayed-marginals-centering-and-the-single-power-case"></a>

#### (ii) Centering and the single-power case

For $l\ge2$ even and $ld\le1/16$,

<a id="equation-sector-estimates-for-delayed-marginals-centering-and-the-single-power-case"></a>

$$
\left\|\frac{d\sigma}{dm_1}-1\right\|_l
    \le C N^{1/2-1/l}
         \left(Nd^2+\epsilon^2\sum_{j=1}^{N-1}b_j^2\right)^{1/2}
                          + C l d .
\tag{39.3.9}
$$

 In fact in the preceding proof let $T$ be the real trigonometric polynomial of degree below $N$ whose negative coefficients are those of $f$ and whose constant is $\Re\hat f(0)$. Parseval and the bound of a trigonometric polynomial by the square root of its number of terms times its second norm give the first term on the right for $\|T-1\|_l$. Write $f-T=x+iy$ with real $x,y$. This is analytic with purely imaginary constant. Thus $\int (x+iy)^l=(i\int y)^l$. For $X=\|x\|_l,\ Y=\|y\|_l$, the binomial theorem and Hölder give $X^l\le Y^l+(X+Y)^l-X^l$. This implies $X\le 4lY$, since otherwise $2\le(4l)^{-l}+\exp(1/4)$. Here $Y\le d\|g\|_l$. Consequently $\|g-T\|_l\le (4l+2)d\|g\|_l$. Absorb this term using $\|g\|_l\le1+\|g-1\|_l$ and pass to the limit. In particular taking $N=1$ with the inner function replaced by the single delayed power $U^N$ gives for every such normalized tilt

<a id="equation-sector-estimates-for-delayed-marginals-centering-and-the-single-power-case-2"></a>

$$
\boxed{\quad
 \left\|\frac{d\,{\rm Bal}((U^N a)_*\nu)}{dm_1}-1\right\|_l
                    \le C l d.\quad}
\tag{39.3.10}
$$

 Here ${\rm Bal}$ denotes the Poisson replacement above. The same conclusion holds for every scalar function of the form $U^N a$ under the untilted law. For a coordinate power the statement with $N$ replaced by $k$ and $d$ replaced by $\epsilon c_F(U^k)$ applies whenever the latter is small enough, with end cases by taking slack and a limit.

For example if $U=\beta_b(z)$ with the indicated delayed bound, $a=\beta_c(w)\,a_0(z,w)$ and $u=P_c(w)$, one can take arbitrary disk centers, arbitrary Schur $a_0$ and no lower bound on the $w$-Poisson normalizer. If $a$ has both coordinate factors then one can use the product Poisson tilt. These are estimates for a positive analytic product. Reversing one phase would destroy the analytic multipliers in [(39.3.6)](#equation-sector-estimates-for-delayed-marginals-an-analytic-measure-after-a-shift).

<a id="part-sector-estimates-for-delayed-marginals-an-exact-shape-and-a-sharp-exponent-for-the-moment"></a>

#### (iii) An exact shape and a sharp exponent for the moment hypothesis

Suppose $d<1/\sqrt2$. By [(39.3.7)](#equation-sector-estimates-for-delayed-marginals-an-analytic-measure-after-a-shift-2) at $l=2$, write $d\rho=f\,dm_1,\ d\sigma=g\,dm_1$. Define the real function $\psi=\arg f$ where $f\ne0$ and zero elsewhere. It satisfies $|\psi|\le\theta<\pi/4$. Let $H$ be the analytic exponential whose logarithm has imaginary part the Poisson integral of $\psi$ and real part zero at zero. Then

<a id="equation-sector-estimates-for-delayed-marginals-an-exact-shape-and-a-sharp"></a>

$$
\begin{gathered}
         f=H P,\qquad P\ge0\text{ a trigonometric polynomial
                                  of degree below }N,\\
       (1-d)g\le |H|P\le(1+d)g ,\\
  \int |H|^{\pm v}P_b\,dm_1
         \le\sec(v\theta)\,|H(b)|^{\pm v}
                  \quad (0<v,\ v\theta<\pi/2,\ b\in\mathbb D).
 \end{gathered}
\tag{39.3.11}
$$

 To check the construction, the real and imaginary parts of the analytic logarithm converge in boundary second norm by their Fourier coefficients. Along a radial subsequence they converge almost everywhere. The positive harmonic functions $\Re H^{\pm v}$ dominate $\cos(v\theta)|H|^{\pm v}$. Poisson integration on smaller circles and Fatou give the estimates. In particular $H,1/H$ have bounded radial second norms, so their boundary values are analytic second norm functions by Parseval, identified on that subsequence. Now $P=f/H$ is nonnegative, integrable, and has no frequency $\le-N$, by analytic polynomial approximation of $1/H$ in second norm. Reality supplies the other side of the cutoff. These arguments also prove [(39.3.11)](#equation-sector-estimates-for-delayed-marginals-an-exact-shape-and-a-sharp) without a regularity assumption on the angle at its jumps.

In the one-sided moment model [(39.3.6)](#equation-sector-estimates-for-delayed-marginals-an-analytic-measure-after-a-shift), the sector threshold for integrability cannot in general be increased. For $0<d<1$ write $\beta=2\arcsin(d)/\pi$. On the boundary take $H(t)=((1+t)/(1-t))^\beta$, with the branch real positive on the real interval. Its argument is $\pm\arcsin d$ off two points. The boundary values are integrable and have no negative frequencies by radial approximation, using $|1-r e^{ix}|^{-\beta}\le C |x|^{-\beta}$ near zero for $r\ge1/2$. Put $Z=\int |H|\,dm_1$, $g=|H|/Z$, $f=H\cos(\arcsin d)/Z$. Then $|f-g|=dg$ and $f$ has the required vanishing for $N=1$. But $g\notin L^{1/\beta}$. This checks sharpness of the sector obstruction, not realizability as a gapped corona norming law. In particular it does not disprove [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies).

<a id="proposition-local-marginal-estimates-on-arcs-of-variable-length"></a>

### Proposition 39.3.3. Local marginal estimates on arcs of variable length

The data can have arbitrary degrees. There is no assumption on $S_z$ and no delay cost in the local result. We use the same pointwise dual hypothesis as in [Proposition 39.3.2](#proposition-sector-estimates-for-delayed-marginals), with $\epsilon\le1$. Write $m_1$ for normalized circle measure and $|I|=m_1(I)$.

<a id="part-local-marginal-estimates-on-arcs-of-a-simultaneous-localization-lemma"></a>

#### (i) A simultaneous localization lemma

Let $\sigma$ be a circle probability. There is a positive measure $\Omega$ of mass at most an absolute constant, the same for all the experiments below. Consider an arc $I$ of length at most $1/8$ and a complex measure $\rho_I$ satisfying

$$
\widehat\rho_I(-k)=0\quad(k\ge1),\qquad
 |\rho_I|\le K\sigma,\qquad
 |\rho_I-\sigma|\le d\,\sigma\quad\text{on }I,\qquad K\ge1 .
$$

 For every even $p\ge2$ with $pd\le c_0$, for an absolute $c_0>0$, one has $\sigma=g\,dm_1$ on $\tfrac12 I$ and

<a id="equation-local-marginal-estimates-on-arcs-of-variable-a-simultaneous-localization-lemma"></a>

$$
|I|^{1-1/p}\|g\|_{L^p(\frac12 I)}
                       \le C K\,\Omega(\bar I).
\tag{39.3.12}
$$

 Moreover on the angular interval for $\tfrac12 I$ there is a real analytic $R_I$ with

<a id="equation-local-marginal-estimates-on-arcs-of-variable-a-simultaneous-localization-lemma-2"></a>

$$
\begin{aligned}
 \sup |R_I^{(k)}|&\le C K\,\Omega(\bar I) |I|^{-1}
                                      k!(C/|I|)^k\quad(k\ge0),\\
 |I|^{1-1/p}\|g-R_I\|_{L^p(\frac12 I)}
                         &\le C p d K\,\Omega(\bar I).
 \end{aligned}
\tag{39.3.13}
$$

 No compatibility of the different $\rho_I$ is required. For a collection with overlap of the **closed** arcs at most $A_0$, and Borel $L_I\subset \tfrac12 I$ with $|L_I|\le\eta |I|$, this gives

<a id="equation-local-marginal-estimates-on-arcs-of-variable-a-simultaneous-localization-lemma-3"></a>

$$
\boxed{\quad\sum_I\sigma(L_I)
                   \le C A_0 K\,\eta^{1-1/p}.\quad}
\tag{39.3.14}
$$

 The scaled local errors in [(39.3.13)](#equation-local-marginal-estimates-on-arcs-of-variable-a-simultaneous-localization-lemma-2) sum to at most $C p d K A_0$. A sum of ordinary Poisson tails of masses at the different scales need not have a scale-free bound. The common majorant in this argument uses analyticity.

<a id="part-local-marginal-estimates-on-arcs-of-proof"></a>

#### (ii) Proof

Convolve all measures with a common nonnegative smooth approximate identity supported in an arc tending to zero. First work with one smoothing order. Denote the smooth densities of the images of $\sigma,\rho_I$ by $g,G$. The latter is analytic, and $|G|\le K g$. For each fixed arc and all large orders one has $|G-g|\le d g$ on $\tfrac78 I$. Write $M$ for the Hardy–Littlewood maximal operator on the circle and $W=(M\sqrt g)^2$. Then

<a id="equation-local-marginal-estimates-on-arcs-of-variable-proof"></a>

$$
\sup_{0<r<1}|G(rt)|\le C K W(t),\qquad
                       \int W\,dm_1\le C .
\tag{39.3.15}
$$

 Indeed apply subharmonicity to $|G|^{1/2}$ and sum the Poisson upper bounds over concentric dyadic arcs. For the second inequality the weak first norm estimate for $M$ follows by covering a compact subset of a level set with finitely many qualifying arcs, selecting disjoint ones in decreasing length and tripling. Apply this estimate at height $s/2$ to $\sqrt g\,\mathbf1_{\sqrt g>s/2}$ and integrate with density $2s\,ds$ to obtain the second norm estimate. All bounds apply to the same $W$.

For $1/2\le a<b\le7/8$ take a real smooth cutoff between zero and one equal to one on $\tfrac{a+b}2 I$, supported in $bI$. Let $B$ be the analytic function whose boundary imaginary part is the cutoff times $\Im G$, with purely imaginary constant. By the binomial argument of [(39.3.9)](#equation-sector-estimates-for-delayed-marginals-centering-and-the-single-power-case),

<a id="equation-local-marginal-estimates-on-arcs-of-variable-proof-2"></a>

$$
\sup_{0<r\le1}\|B(r\,\cdot)\|_p
                \le C p d\|g\|_{L^p(bI)} .
\tag{39.3.16}
$$

 The boundary values are smooth by the Fourier series. In angular strip coordinates $t=e^{2\pi i x}$, extend $H=G-B$ by Schwarz reflection across the real interval $\tfrac{a+b}2 I$, since $H$ is real there.

Put $h=c(b-a)|I|$ with a sufficiently small absolute $c$. At $x$ in $aI$ the disk of radius $2h$ is in this reflection region. By the area mean estimate and reflection one has, for every point within distance $h/2$ of $x$,

$$
|H|\le \frac{C K}{h}\int_I W\,dm_1+
   \frac{C}{h^2}\int_0^{2h}\int_{x-2h}^{x+2h}
                  |B(e^{2\pi i(y+iv)})|\,dy\,dv .
$$

 Here and below the analytic functions on the left are written in strip coordinates. For the second term use the triangle inequality for integrals in $L^p(dx)$, first for translates and then for the heights. Its norm as a function of $x$ is at most $C p d\|g\|_{L^p(bI)}$. There is **no** factor $(b-a)^{-1}$ on this term. Compare $g$ with $G=H+B$ on $aI$. For $X(a)=|I|^{1-1/p}\|g\|_{L^p(aI)}$ this gives

$$
X(a)\le\frac{C K}{b-a}\int_I W\,dm_1
                                 + C p d\,X(b).
$$

 Start at $a=3/4$ and use successive values $7/8-2^{-j}/8,\ j=0,1,\ldots$. Take $c_0$ so small that $C p d\le1/4$. Since the smooth $g$ is bounded for each fixed order, the remainder tends to zero. This proves the estimate even on $\tfrac34 I$.

Use the preceding reflection once more, with $a=1/2$, $b=3/4$. The double integral after the factor $C/h^2$ is pointwise at most $C h^{-1/p}p d\|g\|_{L^p(bI)}$ by Hölder at each height and [(39.3.16)](#equation-local-marginal-estimates-on-arcs-of-variable-proof-2). Thus $H$ is bounded on a complex neighborhood of the half interval of width $c' |I|$ by $C K |I|^{-1}\int_I W$. Its restriction $R_I$ satisfies [(39.3.13)](#equation-local-marginal-estimates-on-arcs-of-variable-a-simultaneous-localization-lemma-2) by Cauchy's formula and $|g-G|\le d g$, [(39.3.16)](#equation-local-marginal-estimates-on-arcs-of-variable-proof-2).

Choose a common subsequence along which $W\,dm_1$ converges weakly to $\Omega$, using [(39.3.15)](#equation-local-marginal-estimates-on-arcs-of-variable-proof). For each experiment, the upper limit of $\int_I W$ is at most $\Omega(\bar I)$. Weak compactness in $L^p$ on $\tfrac34 I$ identifies the local density by continuous tests supported there. Local uniform compactness of the $H$'s on the smaller neighborhood and lower semicontinuity prove [(39.3.13)](#equation-local-marginal-estimates-on-arcs-of-variable-a-simultaneous-localization-lemma-2). Further subsequences for an individual experiment do not change $\Omega$. This proves the simultaneous assertion. If $\sigma$ already has a density $g$, one can take $\Omega=(M\sqrt g)^2dm_1$, by first norm convergence of the smoothed densities and second norm continuity of the maximal operator on their square roots.

<a id="part-local-marginal-estimates-on-arcs-of-local-inverses-with-no-regular-dependence-required"></a>

#### (iii) Local inverses, with no regular dependence required

Let $D\in A$ be inner and $u\ge0$ continuous with $Du\in A,\ \int u\,d\mu>0$. Take the normalized tilt $\nu$ from Sector estimates and $\sigma=D_*\nu$. For each arc allow a different $Y_I\in A^m$, $\|Y_I\|_\infty\le B_0,\ B_0\ge1$. It suffices that

<a id="equation-local-marginal-estimates-on-arcs-of-variable-local-inverses-with-no-regular-dependence"></a>

$$
\mathbb E_\nu\big(|1-FY_I|\mid D=t\big)\le\tau
                              \quad\sigma\text{-a.e. on }I .
\tag{39.3.17}
$$

 Then [(39.3.12)](#equation-local-marginal-estimates-on-arcs-of-variable-a-simultaneous-localization-lemma)–[(39.3.14)](#equation-local-marginal-estimates-on-arcs-of-variable-a-simultaneous-localization-lemma-3) hold with $K=2B_0$ and $d=\tau+\epsilon B_0$. Indeed $\rho_I=D_*((F-E)Y_I\nu)$ satisfies the hypotheses, since $D^k u$ is analytic on the torus for $k\ge1$. The estimates also hold if only the absolute value of the conditional mean residual in [(39.3.17)](#equation-local-marginal-estimates-on-arcs-of-variable-local-inverses-with-no-regular-dependence) is bounded by $\tau$.

For $D=\beta_b(z)$ the disk corona bound gives a common $B_0$, depending only on the parent gap and length, for a solution frozen at any one value of this coordinate. If the oscillation of the row on the corresponding arc, uniformly in the other variable, is at most $\tau/B_0$, [(39.3.17)](#equation-local-marginal-estimates-on-arcs-of-variable-local-inverses-with-no-regular-dependence) follows. Continuity gives such arcs locally at every point, with radii depending on the individual input. Consequently the marginal is absolutely continuous for all sufficiently small $\epsilon$, without a polynomial degree assumption. For each fixed $p$ as above one also has a global $L^p$ density by a finite cover, without a uniform global norm claim from that cover.

For $D=z$ and degree at most $N\ge1$ in $z$, Bernstein gives [(39.3.17)](#equation-local-marginal-estimates-on-arcs-of-variable-local-inverses-with-no-regular-dependence) for frozen inverses on arcs of length $c\tau/(B_0 N)$. A bounded-overlap enlargement and [(39.3.13)](#equation-local-marginal-estimates-on-arcs-of-variable-a-simultaneous-localization-lemma-2) show that for translations $|s|\le c'\tau/(B_0 N)$, in turns,

<a id="equation-local-marginal-estimates-on-arcs-of-variable-local-inverses-with-no-regular-dependence-2"></a>

$$
\int |g(t e^{2\pi i s})-g(t)|\,dm_1(t)
          \le C_{B_0}\left(\tau+\epsilon B_0+
                                            N|s|/\tau\right).
\tag{39.3.18}
$$

 Use $p=2$, cover by quarter arcs, apply the derivative bound for $k=1$ to the middle term through $R_I$, and use [(39.3.13)](#equation-local-marginal-estimates-on-arcs-of-variable-a-simultaneous-localization-lemma-2) on the two errors. Choose $\tau,\epsilon$ small enough for the hypothesis on $d$. The same proof works on variable arcs with a fixed fractional shift on each and bounded overlap of the enlargements. There is no sum over the number of distinct lengths in [(39.3.14)](#equation-local-marginal-estimates-on-arcs-of-variable-a-simultaneous-localization-lemma-3) or this argument.

These results control a single marginal at a time. Even exactly Haar marginals can coexist with a law on an increasing graph. No estimate here controls the masses inside all conditional cells of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies).

<a id="proposition-domination-by-one-exact-moment-law"></a>

### Proposition 39.3.4. Domination by one exact moment law

This applies to arbitrary closed ideals and also to the semigroup algebra in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies). It concerns the **first norm** moment tolerance, not the quadratic tolerance in [(3.3.4)](finite-budgets-and-relaxed-moments.md#equation-quadratic-moment-tolerance-on-the-semigroup-three-different-cases). No slice endpoint assumption.

Let $A$ be a unital uniform algebra of continuous functions on a compact metric space $X$, $I$ a proper closed ideal. Measures are probabilities unless indicated. Set

$$
{\cal P}_I=\{\sigma:\sigma\perp I\},\quad
 {\cal P}_{I,d}=\{\nu:|\int h\,d\nu|\le d\int |h|\,d\nu
                                      \quad(h\in I)\},\quad
 C_I(f)=\sup_{\sigma\in{\cal P}_I}\int f\,d\sigma .
$$

 Write $C_I(L)=C_I(\mathbf1_L)$ for Borel sets. The parameter $0\le d<1$ gives

$$
\beta=\frac{2}{\pi}\arcsin d,\qquad
          \alpha_*=1-\beta,\qquad p_*=1/\beta
$$

 with $p_*=\infty$ at zero.

<a id="part-domination-by-one-exact-moment-law-a-single-law-and-the-critical-set-bound"></a>

#### (i) A single law, and the critical set bound

For any $\nu\in{\cal P}_{I,d}$ and any $1<p<p_*$ there exists **one** $\sigma\in{\cal P}_I$, allowed to depend on $p,\nu,I$, with

<a id="equation-domination-by-one-exact-moment-law-a-single-law-and-the-critical"></a>

$$
\boxed{\quad
      \nu\ll\sigma,\qquad
      \left\|\frac{d\nu}{d\sigma}\right\|_{L^p(\sigma)}
          \le C_{p,d}=\frac{1+d}{1-d/\sin(\pi/(2p))} .
      \quad}
\tag{39.3.19}
$$

 For $p\ge2,\ pd\le c_0$ one may replace the right side by

<a id="equation-domination-by-one-exact-moment-law-a-single-law-and-the-critical-2"></a>

$$
1+C p d^2
\tag{39.3.20}
$$

 with absolute constants. In particular at $p=2$ in this range the centered ratio has second norm at most $C d$. There is also the following **endpoint** estimate, now with a supremum over the exact laws for each individual set:

<a id="equation-domination-by-one-exact-moment-law-a-single-law-and-the-critical-3"></a>

$$
\boxed{\qquad
   \nu(L)\le \frac{1+d}{1-d}
      \left(\frac{1+\alpha_*}{2\alpha_*}\right)^{\alpha_*}
        C_I(L)^{\alpha_*},\qquad L\text{ Borel}.
       \qquad}
\tag{39.3.21}
$$

 In particular the leading constant in this set estimate tends to one as $d\to0$. The exponent cannot be increased in general, and strong $L^{p_*}$ in [(39.3.19)](#equation-domination-by-one-exact-moment-law-a-single-law-and-the-critical) fails in general for $0<d<1$.

<a id="part-domination-by-one-exact-moment-law-positive-majorants-and-sector-powers"></a>

#### (ii) Positive majorants and sector powers

The exact laws exist. For example a character vanishing on $I$ has a norm-one extension to $C(X)$ with value one at one, hence a representing probability. For continuous $f\ge0$ and $a>C_I(f)$ one can choose

<a id="equation-domination-by-one-exact-moment-law-positive-majorants-and-sector-powers"></a>

$$
Z\in a+I,\qquad \Re Z>f .
\tag{39.3.22}
$$

 Otherwise separate the affine real subspace from the open cone $f+C(X)_{++}$ in the real continuous functions. The resulting nonzero positive functional annihilates $\Re I$ and after normalization contradicts the choice of $a$. Functions of $Z$ holomorphic on the open right half-plane used below belong to $A$ and are congruent modulo $I$ to their values at $a$. Indeed one disk centered at a sufficiently large positive real number, of radius strictly smaller than that center, contains $Z(X)$ and $a$ in its interior. Use Taylor series there.

By first norm duality there is a complex measurable $e$ with $|e|\le d,\ (1-e)\nu\perp I$. Take $\alpha=1-1/p$, so $\cos(\alpha\pi/2)>d$. For $\Re z>0$,

$$
\Re z^\alpha\ge(\Re z)^\alpha,\qquad
       \Re z^\alpha\ge\cos(\alpha\pi/2)|z|^\alpha .
$$

 The first follows from concavity of $\log\cos$ on the argument interval. Thus

$$
\begin{aligned}
  (1-d/\cos(\alpha\pi/2))\int f^\alpha d\nu
    &\le\Re\int (1-e)Z^\alpha d\nu\\
    &=a^\alpha\Re\int(1-e)d\nu\le(1+d)a^\alpha .
 \end{aligned}
$$

 Taking $a\downarrow C_I(f)$ gives $\int f^\alpha d\nu\le C_{p,d}\, C_I(f)^\alpha$.

Here is why this yields a **single** law. Require $\int f d\sigma\ge C_{p,d}^{-1/\alpha} (\int f^\alpha d\nu)^{1/\alpha}$ for all nonnegative continuous $f$. For a finite list the inequalities are simultaneously feasible on the compact convex set of exact laws. Indeed, by real separation it suffices to check nonnegative linear combinations. For $0<\alpha<1$ the positive functional $f\mapsto(\int f^\alpha d\nu)^{1/\alpha}$ is superadditive on the cone, by normalizing the summands to value one and using concavity, with zero terms harmless. Apply the last displayed estimate to the combined test. Compactness gives the assertion for all $f$. Using $f=|g|^{1/\alpha}$ gives the dual $L^p$ norm by density of the continuous functions. This proves [(39.3.19)](#equation-domination-by-one-exact-moment-law-a-single-law-and-the-critical).

<a id="part-domination-by-one-exact-moment-law-quadratic-improvement-for-small-d"></a>

#### (iii) Quadratic improvement for small d

Take $a=1$ by scaling the majorant, and write $\gamma=(1+\alpha)/2,\ r=\alpha/\gamma,\ W=Z^\gamma$. For $p\ge2$ one has $2/3\le r<1$. The scalar inequality

<a id="equation-domination-by-one-exact-moment-law-quadratic-improvement-for-small-d"></a>

$$
1-r+r\Re W-(\Re Z)^\alpha\ \ge\
          \frac{c}{p}\frac{|W-1|^2}{1+|W|}
\tag{39.3.23}
$$

 holds pointwise. To check it put $t=|W|,\ u=|\arg Z|$, $x=(\Re Z)^\gamma=t(\cos u)^\gamma$. The real tangent gap $1-r+rx-x^r$ is at least $c(1-r)(x-1)^2/(1+x)$. On $[0,2]$ integrate the second derivative $r(1-r)x^{r-2}$ from one. Above two use the gap at two and the derivative $r(1-2^{r-1})\ge c(1-r)$ there. In addition

$$
\Re W-x=t\{\cos(\gamma u)-(\cos u)^\gamma\}
                              \ge c(1-\gamma)t u^2 .
$$

 Indeed the derivative of the difference in braces is $\gamma[(\cos u)^{\gamma-1}\sin u-\sin(\gamma u)]$. Integrating the second term of the nonnegative split $((\cos u)^{\gamma-1}-1)\sin u+                   \sin u-\sin(\gamma u)$ on $0\le u\le\pi/4$ gives the asserted quadratic bound there and a constant multiple of $1-\gamma$ thereafter. Finally $|W-x|\le C t u$, $x\le t$, and both $1-r,1-\gamma$ are comparable to $1/p$. This proves [(39.3.23)](#equation-domination-by-one-exact-moment-law-quadratic-improvement-for-small-d).

Write $A_0=\int |W-1|^2/(1+|W|)\,d\nu$ and $D_0=\int |W-1|d\nu$. Then $D_0^2\le A_0(2+D_0)$, so $D_0\le 2\sqrt{A_0}+A_0$. Since $W-1\in I$, integrating [(39.3.23)](#equation-domination-by-one-exact-moment-law-quadratic-improvement-for-small-d) bounds the desired mean by $1+dD_0-c A_0/p$. For $pd\le c/2$ this is at most $1+C p d^2$ by maximizing a quadratic in $\sqrt{A_0}$. Rescale and apply the same single-law argument as before.

<a id="part-domination-by-one-exact-moment-law-at-the-critical-exponent"></a>

#### (iv) At the critical exponent

Write $\alpha=\alpha_*,\ \eta=(1-\alpha)/(2\alpha)$. Take a compact set $L$ and $a>C_I(L)$. There is a continuous nonnegative majorant of $\mathbf1_L$ whose exact-law supremum is strictly below $a$. For instance use a sequence of continuous functions decreasing to the indicator. The closed sets of exact laws on which their integrals are at least $a$ decrease to the empty set by compactness and bounded convergence. Take [(39.3.22)](#equation-domination-by-one-exact-moment-law-positive-majorants-and-sector-powers) for this majorant, and put

$$
T=\frac{Z}{1+\eta Z}.
$$

 Pointwise on $X$, $\Re[(1-e)T^\alpha]\ge0$. In fact for right half-plane $t$,

$$
\Re t^\alpha-d|t|^\alpha
             \ge (1-d)\frac{\Re t}{|t|^{1-\alpha}} .
$$

 For $0\le u<\pi/2$, the ratio $(\cos(\alpha u)-\cos(\alpha\pi/2))/\cos u$ is at least its value at zero. Write it as the weighted mean of $\alpha\sin(\alpha v)/\sin v$ over $[u,\pi/2]$ with weight $\sin v$. This integrand is nondecreasing since $v\cot v$ is nonincreasing.

On $L$, $\Re Z\ge1$, so

$$
(1+2\eta)\Re T\ge 1+\eta(1+\eta)|T|^2 .
$$

 Minimizing the resulting bound for $\Re T/|T|^{1-\alpha}$ over $|T|>0$ gives $(1+\eta)^{-\alpha}$, attained at $|T|=1/(1+\eta)$, with the case $\eta=0$ immediate. Integration now gives

$$
(1-d)(1+\eta)^{-\alpha}\nu(L)\le
       (1+d)(a/(1+\eta a))^\alpha .
$$

 Let $a\downarrow C_I(L)$ and use inner regularity of $\nu$ for Borel $L$. This proves [(39.3.21)](#equation-domination-by-one-exact-moment-law-a-single-law-and-the-critical-3). For sharpness use the last example of Sector estimates on the disk with $I=zA(\mathbb D)$. The only exact law is Haar and the density has size comparable to $|x|^{-\beta}$ at angle zero. Thus the mass of a short centered arc is comparable to its length to the power $\alpha_*$. The same example on the bidisk is obtained by adjoining a constant boundary coordinate and looking at the first marginal for $I=zA$.

<a id="part-domination-by-one-exact-moment-law-simultaneous-relative-rectangles-at-the-original-gap"></a>

#### (v) Simultaneous relative rectangles at the original gap

Use the setting of [(39.3.6)](#equation-sector-estimates-for-delayed-marginals-an-analytic-measure-after-a-shift) and write $U=\beta_b(z)$, $V=\beta_c(w)$. If $F Y=U^n,\ \|Y\|_\infty\le B$, $\epsilon B=d<1$, take **any** $u\ge0$ continuous with $UVu\in A$ and the normalized tilt $\nu$ as there. Then

$$
(1-\bar U^n E Y)\nu\perp U^{n+1}V A ,
$$

 by cancellation, since $UVu$ is analytic. Consequently [(39.3.19)](#equation-domination-by-one-exact-moment-law-a-single-law-and-the-critical)–[(39.3.21)](#equation-domination-by-one-exact-moment-law-a-single-law-and-the-critical-3) apply with this product ideal. In particular, with $C_d$ the constant in [(39.3.21)](#equation-domination-by-one-exact-moment-law-a-single-law-and-the-critical-3),

<a id="equation-domination-by-one-exact-moment-law-simultaneous-relative-rectangles-at-the-original"></a>

$$
\boxed{\quad
  \nu(L\times M)\le C_d
       \left((n+1)\int_L P_b\,dm_1+\int_M P_c\,dm_1
                                                    \right)^{\alpha_*}.
       \quad}
\tag{39.3.24}
$$

 Use [(5.2.1)](dual-tests-and-two-coordinate-trace-costs.md#equation-sharp-rectangle-bounds-and-projections-for-product-a-domination-with-constant-one) for the exact laws. This includes $u=P_bP_c$, regardless of the size of the normalizer. The estimate holds with the roles of the coordinates interchanged. More generally an inner delay $D$, an inner tilt factor $T$ with $Tu\in A$ and $FY=D$ give the exact ideal $DT A$ for the comparison law, with the same constants. For a fixed $u$ a single comparison law in [(39.3.19)](#equation-domination-by-one-exact-moment-law-a-single-law-and-the-critical) controls all sets at its exponent. At $u=1$ one may omit the tilt factor.

There is a version with **joint** constraints. Suppose $U=z,\ V=w$, and $F Y_z=z^n,\ F Y_w=w^k$ with both costs at most $B$. A first norm tolerance on the **sum** $z^n A+w^k A$ does not follow by a triangle inequality on arbitrary decompositions at those same powers. [Proposition 39.3.5](#proposition-simultaneous-domination-at-both-power-cutoffs) treats the required simultaneous estimate separately.

<a id="part-domination-by-one-exact-moment-law-exact-inverse-cost-after-a-moment-restriction"></a>

#### (vi) Exact inverse cost after a moment restriction

For the original pointwise test $\mu$, take any $I$ with $\mu\in{\cal P}_{I,d}$. In [(39.3.19)](#equation-domination-by-one-exact-moment-law-a-single-law-and-the-critical) use its single law $\sigma$, let $q=p/(p-1)$. For **every** algebra column $G$,

<a id="equation-domination-by-one-exact-moment-law-exact-inverse-cost-after-a-moment"></a>

$$
1\le C_{p,d}
        \left(\|1-FG\|_{L^q(\sigma)}
                          +\epsilon\|G\|_{L^q(\sigma)}\right).
\tag{39.3.25}
$$

 Indeed integrate $1=(1-FG)+FG$ against $\mu$, replace $F$ by $E$ in the last term and use Hölder. Thus if $\epsilon$ is the reciprocal full inverse cost, and there is an inner delayed solution costing $o(1/\epsilon)$, one may restrict to a probability with the exact delayed moments and retain a fraction tending to one of the full cost for exact inverses. This holds even in a norm $L^{q_j}$ with $q_j\downarrow1$, by taking $p_j\to\infty,\ p_j d_j\to0$. The law may depend on that choice. This statement does not substitute the slice ideal for an unbounded delay.

<a id="proposition-simultaneous-domination-at-both-power-cutoffs"></a>

### Proposition 39.3.5. Simultaneous domination at both power cutoffs

No hypothesis on $S_z$. Use [Proposition 39.3.4](#proposition-domination-by-one-exact-moment-law). Here the frequency restriction is on both axes at once. The law and both powers may move. No claim of a fixed upper bound on the powers is used.

<a id="part-simultaneous-domination-at-both-power-cutoffs-a-weaker-hypothesis-sufficient-for-the-same-set-exponent"></a>

#### (i) A weaker hypothesis sufficient for the same set exponent

In the notation there use the condition

<a id="equation-simultaneous-domination-at-both-power-cutoffs-a-weaker-hypothesis-sufficient-for-the"></a>

$$
\left|\int D g\,d\nu\right|\le d\int|g|\,d\nu
         \quad (D\in I,\ \|D\|_\infty\le1,\ g\in A),\qquad
                                  0\le d<1 .
\tag{39.3.26}
$$

 This is implied by the first norm condition. Under [(39.3.26)](#equation-simultaneous-domination-at-both-power-cutoffs-a-weaker-hypothesis-sufficient-for-the) both [(39.3.19)](#equation-domination-by-one-exact-moment-law-a-single-law-and-the-critical) and [(39.3.21)](#equation-domination-by-one-exact-moment-law-a-single-law-and-the-critical-3) still hold **with the same constants**. For any $a>0,\ H\in a+I,\ \Re H>0$, take

$$
D=(H-a)/(H+a),\qquad g=H+a .
$$

 The multiplier is in the unit ball of $I$, by the same functional calculus as in [(39.3.22)](#equation-domination-by-one-exact-moment-law-positive-majorants-and-sector-powers). Hence

<a id="equation-simultaneous-domination-at-both-power-cutoffs-a-weaker-hypothesis-sufficient-for-the-2"></a>

$$
\int(\Re H-d|H|)\,d\nu\le(1+d)a .
\tag{39.3.27}
$$

 Use $H=Z^\alpha$ with constant $a^\alpha$ in place of $a$ for the proof of [(39.3.19)](#equation-domination-by-one-exact-moment-law-a-single-law-and-the-critical), and $H=T^\alpha$ with constant $(a/(1+\eta a))^\alpha$ in the critical proof. All other steps go through. In particular one needs no common choice of a complex correcting factor in [(39.3.26)](#equation-simultaneous-domination-at-both-power-cutoffs-a-weaker-hypothesis-sufficient-for-the). The quadratic improvement [(39.3.20)](#equation-domination-by-one-exact-moment-law-a-single-law-and-the-critical-2) need not survive.

For $D$ Schur in $I$, [(39.3.26)](#equation-simultaneous-domination-at-both-power-cutoffs-a-weaker-hypothesis-sufficient-for-the) also implies that the Poisson replacement of $D_*\nu$ belongs to the first norm disk class $\mathcal L_d$ used in [Theorem 3.2.1](finite-budgets-and-relaxed-moments.md#theorem-first-norm-budgets-and-inexact-moments). Indeed apply [(39.3.26)](#equation-simultaneous-domination-at-both-power-cutoffs-a-weaker-hypothesis-sufficient-for-the) with $g=h(D)$, $h$ in the disk algebra, and use $|h|\le P[|h|]$ inside the disk. Boundary values are unchanged. It follows that **all limits** in [(3.2.25)](finite-budgets-and-relaxed-moments.md#equation-general-ideals-and-a-sharp-power-for-arbitrary-collections) are unchanged on replacing the first norm moment hypothesis by [(39.3.26)](#equation-simultaneous-domination-at-both-power-cutoffs-a-weaker-hypothesis-sufficient-for-the). The lower bounds apply by inclusion. The upper arguments there use just this one-disk property of the Schur residual at each pair, including the bound for one common uniform column. This also works in the corresponding first norm semigroup comparison for the principal inner ideal of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies), where the two moment conditions coincide.

<a id="part-simultaneous-domination-at-both-power-cutoffs-from-exact-lifts-on-the-unit-ball-of-an-ideal"></a>

#### (ii) From exact lifts on the unit ball of an ideal

Let $F$ have the bidisk gap $\delta$ and length $m$ as before. Use $(F-E)\mu\perp A^m,\ |E|\le\epsilon$. Put

$$
B_F(I)=\sup\{c_F(D):D\in I,\ \|D\|_\infty\le1\}.
$$

 Then $\mu$ satisfies [(39.3.26)](#equation-simultaneous-domination-at-both-power-cutoffs-a-weaker-hypothesis-sufficient-for-the) at $d=\epsilon B_F(I)$ when this is below one, by testing with $Y_D g$ where $FY_D=D$ and taking an infimum. More generally the normalized tilt by $u\ge0$ continuous with $Tu\in A$, $T$ inner, satisfies [(39.3.26)](#equation-simultaneous-domination-at-both-power-cutoffs-a-weaker-hypothesis-sufficient-for-the) for $TI$ with **the same** $d$. For $TD$ use $TuY_D g$. No linear selection of the columns is required.

Here is the power consequence. Take two coordinate automorphisms $U=\beta_b(z),\ V=\beta_c(w)$. Allow any fixed number $J$ of nonconstant monomials $D_i=U^{n_i}V^{k_i}$, with nonnegative moving exponents. Suppose for $B\ge1$

$$
\max_i c_F(D_i)\le B.
$$

 Take any fixed $R\ge1$ and let $I$ be the closed ideal generated by the monomials $U^{\lceil n_i/R\rceil}V^{\lceil k_i/R\rceil}$. Then

<a id="equation-simultaneous-domination-at-both-power-cutoffs-from-exact-lifts-on-the-unit"></a>

$$
B_F(I)\le C_{m,\delta,J} B
                          (1+\log(1+R))^\gamma .
\tag{39.3.28}
$$

 The exponent $\gamma<1$ is that of [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible). It may be any fixed positive number at $S_z\le1$. The estimate is pointwise in $R$, so one can also let $R$ grow subject to the displayed loss.

To prove this, first reduce the exponents to $l_i=\lceil\lceil n_i/R\rceil/2\rceil$, $s_i=\lceil\lceil k_i/R\rceil/2\rceil$. For a positive $n_i$, [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) in the automorphism coordinates gives $U^{l_i}=F G+U^{n_i}H$ with $\|H\|_\infty$ bounded and $\|G\|_\infty\le C(1+\log(1+R))^\gamma$. Take the trivial identity at equal exponents, also for zero. Use the analogous identity for $V^{s_i}$. In the product first replace just the first factor, then the second in the term still to be lifted. This keeps the loss linear in the logarithmic power. Finish with the given lift of $D_i$.

For each rounded exponent $n\ge1$ use a smooth high cutoff in its own coordinate, zero below $\lceil n/2\rceil$ and one at and above $n$, with absolute operator norm bound in the algebra. This follows by subtracting a de la Vallée Poussin low cutoff from the identity with integer rounding, or by averaging the Dirichlet sums of orders $\lceil n/2\rceil-1,\ldots,n-1$, a difference of two Fejér means with bounded coefficients. Use identity factors at zero exponent. Denote by $H_i$ the product of the two high cutoffs for generator $i$. Every unit $D\in I$ satisfies

$$
D=\sum_i H_i\prod_{l<i}(1-H_l)D .
$$

 Check it on coefficients supported in one of the upper quadrants, then use that Taylor coefficients in these coordinates are continuous functionals. The summands are uniformly bounded for fixed $J$ and divisible by $U^{l_i}V^{s_i}$ with no increase of norm on division. This proves [(39.3.28)](#equation-simultaneous-domination-at-both-power-cutoffs-from-exact-lifts-on-the-unit).

In particular when $c_F(z^n),c_F(w^k)\le B$, the same single probability $\sigma$ obtained by [(39.3.19)](#equation-domination-by-one-exact-moment-law-a-single-law-and-the-critical), with $d=C_{m,\delta}\epsilon B<1$ and a chosen admissible $p$, satisfies

<a id="equation-simultaneous-domination-at-both-power-cutoffs-from-exact-lifts-on-the-unit-2"></a>

$$
\begin{gathered}
       \sigma\perp z^n A+w^k A,\qquad
       \mu\ll\sigma,\quad
       \|d\mu/d\sigma\|_{L^p(\sigma)}\le C_{p,d},\\
    1\le C_{p,d}
       \left(\|1-FG\|_{L^q(\sigma)}
                   +\epsilon\|G\|_{L^q(\sigma)}\right),
             \qquad q=p/(p-1),\quad G\in A^m .
 \end{gathered}
\tag{39.3.29}
$$

 One may reduce both exponents by the indicated ratio at the loss in [(39.3.28)](#equation-simultaneous-domination-at-both-power-cutoffs-from-exact-lifts-on-the-unit). In the case $p\ge2$, $\|\mu-\sigma\|_{\rm TV}\le   (C_{p,d}^{p/(p-1)}-1)^{1/2}$ by interpolating the ratio between its first and $p$-th norms. For example take $p$ fixed and $d\downarrow0$, or $p\to\infty$ and $p d\to0$. If $\epsilon$ is the reciprocal full inverse cost, the restricted cost in [(39.3.29)](#equation-simultaneous-domination-at-both-power-cutoffs-from-exact-lifts-on-the-unit-2) for an exact solution is at least the fraction $C_{p,d}^{-1}$ of the full cost, simultaneously on the joint moment law. The same statement holds for weighted total-degree ideals contained in the displayed monomial region.

In a polynomial example with degrees $N,M\ge1$, use the two fixed delayed costs recalled in [(8.6.48)](delayed-division-and-powers.md#equation-changing-a-disk-map-at-the-scale). Then for a failure sequence of such parents and reciprocal costs $\epsilon_j\to0$, one may require both cutoffs at $\lceil N_j/R_j\rceil,\lceil M_j/R_j\rceil$ with $\epsilon_j(1+\log(1+R_j))^\gamma\to0$. This permits $R_j$ tending to infinity very fast, but it does not allow the deletion of either cutoff for arbitrarily large degrees.

<a id="part-simultaneous-domination-at-both-power-cutoffs-why-the-joint-hypothesis-makes-a-difference"></a>

#### (iii) Why the joint hypothesis makes a difference

The following boundary example distinguishes [(39.3.26)](#equation-simultaneous-domination-at-both-power-cutoffs-a-weaker-hypothesis-sufficient-for-the) from the first norm condition even for a sum of two coordinate ideals. It also checks that no general quadratic improvement is available for [(39.3.26)](#equation-simultaneous-domination-at-both-power-cutoffs-a-weaker-hypothesis-sufficient-for-the).

Fix $0<d<1$, $w=\beta_d(z)=(z-d)/(1-dz)$, and let $\mu$ be the image of Haar measure by this graph. For the ideal $I=zA+wA$, every unit $D\in I$ satisfies $|D(0,-d)|\le d$ by Schwarz on the second axis. Integration on this graph evaluates the algebra at $(0,-d)$. Hence

$$
\left|\int Dg\,d\mu\right|
               \le d|g(0,-d)|\le d\int |g|d\mu .
$$

 The first norm moment tolerance on $z A$ is zero and on $w A$ is at most $d$, using $|w|=1$ on the boundary. But

$$
h=(1-dz)w-z\in I,\qquad h=-d
                                    \quad\mu\text{-a.e.}
$$

 forces the joint first norm tolerance to equal **one**. Likewise $h^{n+k-1}\in z^n A+w^k A$ forces that tolerance to equal one for any positive powers, although the individual tolerances are at most zero and $d^k$. By convolution using a small positive approximate identity, the separate bounds persist and the joint lower bound approaches one for each fixed pair of powers, even on strictly positive polynomial densities. Indeed the separate inequalities are invariant under rotations and positive combinations. Test the joint lower bound with the same fixed power of $h$.

Both marginals of any exact law for $I=zA+wA$ are Haar. On the graph a submeasure of such a law has first density at most both 1 and $|\beta_d'|$, by the circle change of variable. Thus the mass of the graph is at most $\int\min(1,P_d)dm_1\le1-d/2$, using $\int |1-P_d|dm_1\ge d$ by the first Fourier coefficient. Hölder now forces $\|d\mu/d\sigma\|_p\ge (1-d/2)^{-(1-1/p)}$ whenever the ratio exists. This rules out $1+O_p(d^2)$ in [(39.3.19)](#equation-domination-by-one-exact-moment-law-a-single-law-and-the-critical) under [(39.3.26)](#equation-simultaneous-domination-at-both-power-cutoffs-a-weaker-hypothesis-sufficient-for-the) alone. This example is not a pointwise dual failure example for a gapped parent.

<a id="proposition-one-law-at-the-critical-weak-exponent"></a>

### Proposition 39.3.6. One law at the critical weak exponent

This strengthens the subcritical single-law result of [Proposition 39.3.4](#proposition-domination-by-one-exact-moment-law) and the simultaneous power result of [Proposition 39.3.5](#proposition-simultaneous-domination-at-both-power-cutoffs). It needs only [(39.3.26)](#equation-simultaneous-domination-at-both-power-cutoffs-a-weaker-hypothesis-sufficient-for-the), with the same compact uniform algebra and proper closed ideal. The comparison probability below is independent of the exponent, set, test and column.

<a id="part-one-law-at-the-critical-weak-a-simultaneous-critical-inequality"></a>

#### (i) A simultaneous critical inequality

Let $0<d<1$, and put

$$
\beta=(2/\pi)\arcsin d,\quad \alpha=1-\beta,\quad
  A_d=(1+d)/(1-d),\quad K_d=A_d\,2^\beta\,\alpha^{-\alpha}.
$$

 If [(39.3.26)](#equation-simultaneous-domination-at-both-power-cutoffs-a-weaker-hypothesis-sufficient-for-the) holds for $\nu$, there exists one probability $\sigma\perp I$ such that

<a id="equation-one-law-at-the-critical-weak-exponent-a-simultaneous-critical-inequality"></a>

$$
\boxed{\qquad \nu(E)\le K_d\,\sigma(E)^\alpha
                                   \quad(E\text{ Borel}).\qquad}
\tag{39.3.30}
$$

 At $d=0$ use $\sigma=\nu$. Thus the ratio $f=d\nu/d\sigma$ has weak $L^{1/\beta}$ bound $K_d$, with $K_d=1+O(d)$ as $d\downarrow0$. The exponent is best possible even on the disk as in [(39.3.21)](#equation-domination-by-one-exact-moment-law-a-single-law-and-the-critical-3). The prefactor is not claimed optimal. The graph in Both cutoffs shows a loss of at least order $d$ under [(39.3.26)](#equation-simultaneous-domination-at-both-power-cutoffs-a-weaker-hypothesis-sufficient-for-the).

For the proof use any $Z\in1+I,\ \Re Z>0$. By [(39.3.27)](#equation-simultaneous-domination-at-both-power-cutoffs-a-weaker-hypothesis-sufficient-for-the-2) for $Z^\alpha$, and the critical sector inequality from [(39.3.21)](#equation-domination-by-one-exact-moment-law-a-single-law-and-the-critical-3),

$$
\int \Re Z\,|Z|^{-\beta}d\nu\le A_d.
$$

 For $t>0$ apply the same argument to $T=Z/(t+Z)\in 1/(t+1)+I$. On $\{|Z|\ge t\}$, $|T|\le1$ and $2\Re T-1=(|Z|^2-t^2)/|t+Z|^2\ge0$. Consequently

<a id="equation-one-law-at-the-critical-weak-exponent-a-simultaneous-critical-inequality-2"></a>

$$
\nu(|Z|\ge t)\le 2 A_d (1+t)^{-\alpha}.
\tag{39.3.31}
$$

 Write $R=2 A_d$. For any Borel $E$ with $v=\nu(E)$,

<a id="equation-one-law-at-the-critical-weak-exponent-a-simultaneous-critical-inequality-3"></a>

$$
\int_E |Z|^{-\beta}d\nu\ge
       \int_0^{(v/R)^{\beta/\alpha}}
                       (v-Rs^{\alpha/\beta})\,ds
             =\alpha R^{-\beta/\alpha}v^{1/\alpha}.
\tag{39.3.32}
$$

 This is layer integration using [(39.3.31)](#equation-one-law-at-the-critical-weak-exponent-a-simultaneous-critical-inequality-2). In particular, the one weight in [(39.3.32)](#equation-one-law-at-the-critical-weak-exponent-a-simultaneous-critical-inequality-3) works simultaneously for all the sets.

For $h\ge0$ continuous put $L(h)=\int_0^\infty\nu(h>s)^{1/\alpha}ds$. Given finitely many $h_i$ and $a_i\ge0$ put $h=\sum_i a_i h_i$. For every $b>C_I(h)$ use [(39.3.22)](#equation-domination-by-one-exact-moment-law-positive-majorants-and-sector-powers) to choose $Z\in1+I$ with $b\Re Z>h$. Apply [(39.3.32)](#equation-one-law-at-the-critical-weak-exponent-a-simultaneous-critical-inequality-3) to each superlevel set of each $h_i$. Then

$$
\alpha R^{-\beta/\alpha}\sum_i a_i L(h_i)
 \le\int h |Z|^{-\beta}d\nu\le b A_d .
$$

 Taking the infimum in $b$ proves $K_d^{-1/\alpha}\sum_i a_i L(h_i)\le C_I(h)$. By finite dimensional separation against an upper orthant, some exact law meets $\int h_i\,d\sigma\ge K_d^{-1/\alpha}L(h_i)$ simultaneously. Compactness gives one such law for all nonnegative continuous $h$. Approximate the indicator of each compact set from above by functions decreasing to it, and use inner regularity of $\nu$ on Borel sets. This proves [(39.3.30)](#equation-one-law-at-the-critical-weak-exponent-a-simultaneous-critical-inequality). It is important here that the majorant was chosen for the combined test. A supremum over laws for each separate set would not prove [(39.3.30)](#equation-one-law-at-the-critical-weak-exponent-a-simultaneous-critical-inequality).

<a id="part-one-law-at-the-critical-weak-consequences-for-concentrated-laws"></a>

#### (ii) Consequences for concentrated laws

The decreasing rearrangement satisfies $f^*(s)\le K_d s^{-\beta}$ for $0<s<1$, by applying [(39.3.30)](#equation-one-law-at-the-critical-weak-exponent-a-simultaneous-critical-inequality) to $\{f>t\}$. In particular the same $\sigma$ satisfies

<a id="equation-one-law-at-the-critical-weak-exponent-consequences-for-concentrated-laws"></a>

$$
\|f\|_p\le K_d(1-p\beta)^{-1/p},
                        \qquad 1\le p<1/\beta .
\tag{39.3.33}
$$

 Even if $p\beta\le r_0$ for any fixed $r_0<1$ and $p$ grows, this is $1+O_{r_0}(d)$ as $d\to0$. Moreover

<a id="equation-one-law-at-the-critical-weak-exponent-consequences-for-concentrated-laws-2"></a>

$$
\|(f-1)_+\|_{L^p(\sigma)}\le C_{r_0}p d
              \quad(1\le p,\ p\beta\le r_0,\ d\le1/2).
\tag{39.3.34}
$$

 Indeed integrate $(K_d e^{\beta u}-1)^p e^{-u}$ on $u>0$ and use $e^{\beta u}-1\le\beta u e^{\beta u}$. The $p$-th root of $\int_0^\infty u^p e^{-(1-r_0)u}du$ is at most $C_{r_0}p$, by extracting the supremum of $u^p e^{-(1-r_0)u/2}$. This proves [(39.3.34)](#equation-one-law-at-the-critical-weak-exponent-consequences-for-concentrated-laws-2). Since $\int f\,d\sigma=1$, the total variation norm of the difference is $O(d)$ for small $d$. Under [(39.3.26)](#equation-simultaneous-domination-at-both-power-cutoffs-a-weaker-hypothesis-sufficient-for-the) the negative part need not satisfy [(39.3.34)](#equation-one-law-at-the-critical-weak-exponent-consequences-for-concentrated-laws-2) for $p>1$, by the graph example, since any comparison law places mass at least $d/2$ off that graph.

If $(F-E)\nu\perp A^m,\ |E|\le\epsilon$, all columns simultaneously satisfy

<a id="equation-one-law-at-the-critical-weak-exponent-consequences-for-concentrated-laws-3"></a>

$$
1\le K_d\int_0^\infty
     \sigma\big(|1-FG|+\epsilon|G|>s\big)^\alpha\,ds.
\tag{39.3.35}
$$

 Integrate the two terms together against $\nu$ and use [(39.3.30)](#equation-one-law-at-the-critical-weak-exponent-a-simultaneous-critical-inequality). This version reaches the conjugate endpoint in the Lorentz norm. In [(39.3.29)](#equation-simultaneous-domination-at-both-power-cutoffs-from-exact-lifts-on-the-unit-2) one may also use [(39.3.33)](#equation-one-law-at-the-critical-weak-exponent-consequences-for-concentrated-laws) instead of $C_{p,d}$ for the same law at all subcritical exponents. In particular choose $p=r_0/\beta$ for small $d$. The retained fraction of exact inverse cost is $1-O_{r_0}(d)$ in a norm $L^q$ with $q=1+O_{r_0}(d)$.

The same result holds at any normalized tilt with [(39.3.26)](#equation-simultaneous-domination-at-both-power-cutoffs-a-weaker-hypothesis-sufficient-for-the) for the tilted ideal. Use [(39.3.35)](#equation-one-law-at-the-critical-weak-exponent-consequences-for-concentrated-laws-3) there only if the additional pointwise annihilation at the tilted law holds, or on substituting tests with the appropriate factor. Neither a fixed slice nor a uniformly bounded shift follows from these estimates.

<a id="section-prescribed-constraints-and-balanced-cuts"></a>

## 39.4. Prescribed constraints and balanced cuts

Prescribing linear constraints in a localized test incurs a factorization cost. In the relaxed moment problem, [Proposition 39.4.3](#proposition-relaxed-moments-after-finite-rank-removal) shows that discarding a fixed number of directions on the specified side leaves the limiting worst error unchanged. The number removed must be fixed in taking that limit.

<a id="proposition-nearly-real-rank-in-ordered-bands-and-angular-windows"></a>

### Proposition 39.4.1. Nearly real rank in ordered bands and angular windows (conditional)

Conditional proof under $S_z(m,\delta)\le1$. We use the shifted relative test directly. On an analytic Hankel operator, every bounded number of upper and lower frequency cuts can be taken in any order up to a small **operator norm** error. The common comparison operator is itself Hankel and has an exact small row adjoint. This gives exponential count growth within each such block. Adaptive cuts in successive axes give many blocks separated at their first differing band on a single law. A further estimate sums their ranks across angular windows, with no lower bound on the individual window masses.

The starting points are [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements), [Proposition 3.5.1(ii)](finite-budgets-and-relaxed-moments.md#part-large-subspaces-of-nearly-real-functions-narrow-weighted-comparison)–[Proposition 3.5.1(iii)](finite-budgets-and-relaxed-moments.md#part-large-subspaces-of-nearly-real-functions-applying-the-comparison-and-taking-the-real-subspace), [(26.1.3)](ordered-weights-and-exponents.md#equation-simultaneous-tilts-and-operator-bounds-on-frequency-a-simultaneous-separation-at-one-scale)–[(26.1.7)](ordered-weights-and-exponents.md#equation-simultaneous-tilts-and-operator-bounds-on-frequency-operator-version-for-an-entire-subspace-2) and [Proposition 24.4.6(ii)](ordered-paths-and-singular-tests.md#part-separated-fourier-rectangles-for-the-singular-global-thresholds-on-the-original-law). The angular window argument in [Proposition 39.4.1(vi)](#part-nearly-real-rank-in-ordered-bands-proof) uses the penalty in [Proposition 3.5.3(ii)](finite-budgets-and-relaxed-moments.md#part-uniformly-bounded-columns-and-nearly-disjoint-penalizing-arbitrary-extra-mass). The angular statements differ from the general comparison by common mass in [Proposition 3.5.5](finite-budgets-and-relaxed-moments.md#proposition-common-mass-forces-many-almost-real-directions-on-the-comparison). Here the test on each normalized window has a prescribed analytic shift.

<a id="part-nearly-real-rank-in-ordered-bands-ordered-cuts"></a>

#### (i) Ordered cuts

Fix $m,\delta$, let $A=A(\mathbb D^2)$, and require $\delta\le |F|\le1$ on the closed bidisk, with $F\in A^{1\times m}$ and Euclidean norms. Suppose that a torus probability $\rho$ satisfies

<a id="equation-nearly-real-rank-in-ordered-bands-and-ordered-cuts"></a>

$$
\left|\int \Delta F G\,d\rho\right|
                 \le\lambda\int |G|\,d\rho \qquad(G\in A^m).
\tag{39.4.1}
$$

 For the delays use products of two finite Blaschke products, one per axis, with unimodular constants allowed. In particular $\Delta$ is such a product. Work on $X=\overline A^{L^2(\rho)}$, with

$$
E_D=P_{DX},\qquad J=P_X|_{\overline X}:\overline X\to X ,
$$

 where $\overline X$ denotes conjugate functions and the inner product is linear in its first input. Every such delay acts isometrically on $X$.

Fix $A_0,\gamma>0$ and a finite bound on list length. Allow $\Delta$ and each member of the list to have up to

$$
M=\exp(\lambda^{-A_0})
$$

 distinct zeros counted separately by axis, with arbitrary multiplicities. Take a list of signed products $D_i$, using the signs to specify

$$
P_i=E_{D_i^2}\quad(+),\qquad P_i=I-E_{D_i^2}\quad(-).
$$

 For any permutation put $S_\pi=P_{\pi(k)}\cdots P_{\pi(1)}E_{\Delta^2}$. The empty list is allowed. Let $W$ range over the operators

$$
S_\pi J,\qquad S_\pi J\,\overline{S_\sigma^*}
$$

 with independent orders and the **same** list. The bar denotes the operator on conjugate functions. For every fixed $0<a<b<1$ and all sufficiently small $\lambda>0$,

<a id="equation-nearly-real-rank-in-ordered-bands-and-ordered-cuts-2"></a>

$$
\boxed{\quad n_{W_2}(a)\ \ge\
             \exp(c\lambda^{-1/\gamma})\,n_{W_1}(b)
                  \qquad\text{for any two choices}.\quad}
\tag{39.4.2}
$$

 Counts include the threshold and may be infinite. Constants here depend only on the fixed data, including $a,b$ and the list length bound. We do not assume that the projections commute. For $\Delta=1$ opposite signs at $D,U$ with $D\mid U$ give the exact band $E_{D^2}-E_{U^2}$ when placed together. Bands on different axes may be interlaced instead.

<a id="part-nearly-real-rank-in-ordered-bands-the-analytic-comparison"></a>

#### (ii) The analytic comparison

Use a common choice of masks $q_D$, one for each allowed product including $\Delta$. We can require

<a id="equation-nearly-real-rank-in-ordered-bands-and-the-analytic-comparison"></a>

$$
q_D\in D^2 A,\qquad
 \operatorname{dist}(q_D,[0,1])\le\eta,\qquad
 D(1-q_D)=F G_D,\qquad \|G_D\|_\infty\le K,\qquad
                       \eta+\lambda K=o(1).
\tag{39.4.3}
$$

 All little-oh terms refer to $\lambda\downarrow0$, uniformly over the allowed data. For $\Delta=1$ and other constant products use the mask one. At $S_z=1$ apply [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) with $P=D,\ Q=D^2$, taking each available multiplicity in $P$. For preceding multiplicity $k$, the ratio $2k/(k+1)$ is at most two. Thus for each fixed slack, the budget is at most $C[1+\log(1+M)]^\beta$ with any fixed $0<\beta<1/A_0$. Apply the polynomial of [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) to $D^2H$, first fixing the desired distance, then taking the slack sufficiently small. The ellipse in [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) shrinks to the segment, the polynomial vanishes at zero and its difference from one factors by $1-t$. This preserves the budget up to a fixed factor. Let $\eta$ decrease sufficiently slowly. At $S_z<1$ use uniform inversion with zero mask for nonconstant products. The proof below only needs [(39.4.3)](#equation-nearly-real-rank-in-ordered-bands-and-the-analytic-comparison) until additional transfers are specified.

For $f\in A$ put $H_f\bar v=P_X(\bar f\bar v)$, so $\langle u,H_f\bar v\rangle=\int fuv\,d\rho$. Let

$$
\chi=q_\Delta\prod_{i:+}q_{D_i}
                         \prod_{i:-}(1-q_{D_i}).
$$

 We claim

<a id="equation-nearly-real-rank-in-ordered-bands-and-the-analytic-comparison-2"></a>

$$
\sup_W\|W-H_\chi\|=o(1),\qquad
       \|M_F^*H_\chi\|\le\lambda\|\chi\|_\infty
                            \le(1+o(1))\lambda .
\tag{39.4.4}
$$

 The relative estimate extends to products of two analytic second-norm functions, one a column, by approximation and Cauchy–Schwarz. Since $\chi/\Delta\in A$ has the same boundary modulus as $\chi$, this proves the second assertion exactly.

For the first assertion, if $\|f\|_\infty\le C$ and $Df\in\Delta A$, then

$$
E_{D^2}H_f=H_{q_D f}+O_C(\eta+\lambda K).
$$

 Indeed $H_{q_D f}=M_{q_D}^*H_f$, whereas $M_{q_D}^*$ differs from $M_{q_D}$ by at most $2\eta$ by compression on the torus. The range of $M_{q_D}$ is in $D^2 X$. Also $E_{D^2}H_{(1-q_D)f}$ has norm at most $C\lambda K$, by pairing against $D^2u$ and using $D^2(1-q_D)f=F G_D D f$ in [(39.4.1)](#equation-nearly-real-rank-in-ordered-bands-and-ordered-cuts). Start with $D=\Delta,\ f=1$, and thereafter every accumulated $f$ is in $\Delta^2 A$. Subtraction gives the low cuts. This proves the first assertion for $S_\pi J$.

Moreover $E_{\Delta^2} H_\chi=H_\chi+o(1)$ and $P_iH_\chi=H_\chi+o(1)$ for every $i$. For a high factor use $M_{q_D}^*=M_{q_D}+O(\eta)$ on the form with that factor removed. For a low factor use the preceding pairing with $f$ equal to the remaining product, still divisible by $\Delta$. Thus $S_\sigma H_\chi=H_\chi+o(1)$. Transpose the symmetric form to get $H_\chi\,\overline{S_\sigma^*}=H_\chi+o(1)$. This proves [(39.4.4)](#equation-nearly-real-rank-in-ordered-bands-and-the-analytic-comparison-2).

As in [Proposition 3.5.1](finite-budgets-and-relaxed-moments.md#proposition-large-subspaces-of-nearly-real-functions-for-every-norming-law), $H_\chi$ intertwines multiplication by each conjugate coordinate with the corresponding analytic adjoint. In particular $N H_\chi H_\chi^* N^*\le H_\chi H_\chi^*$ for either coordinate adjoint $N$. Apply [Proposition 3.5.1(ii)](finite-budgets-and-relaxed-moments.md#part-large-subspaces-of-nearly-real-functions-narrow-weighted-comparison) with error bound $2\lambda$ and intermediate fixed thresholds $a<a'<b'<b$. It gives $n_{H_\chi}(a')\ge C^{-1}\exp(c'\lambda^{-1/\gamma}) n_{H_\chi}(b')$. Spectral comparison with the strict slack in [(39.4.4)](#equation-nearly-real-rank-in-ordered-bands-and-the-analytic-comparison-2) proves [(39.4.2)](#equation-nearly-real-rank-in-ordered-bands-and-ordered-cuts-2), reducing the exponential constant.

<a id="part-nearly-real-rank-in-ordered-bands-one-positive-cell"></a>

#### (iii) One positive cell

Write $B_D=\{\Re q_D>1/2\}$. Define the cell

$$
C=B_\Delta\cap\bigcap_{i:+} B_{D_i}
                                \cap\bigcap_{i:-} B_{D_i}^c .
$$

 There is a uniform approximation $\|\chi-1_C\|_{1,\rho}=o(1)$. First $\int q_\Delta(1-q_\Delta)d\rho=o(1)$ by [(39.4.1)](#equation-nearly-real-rank-in-ordered-bands-and-ordered-cuts) with the factor $q_\Delta/\Delta^2$. Project the mask to the segment and use $\min(t,1-t)\le2t(1-t)$ there. This gives $\|q_\Delta-1_{B_\Delta}\|_1=o(1)$. For any other mask use

$$
q_\Delta q_D(1-q_D)=\Delta F G_D
                                    (q_\Delta/\Delta)(q_D/D).
$$

 Replacing $q_\Delta$ by its indicator after integration gives the same rounding estimate on $B_\Delta$, which suffices. All analytic quotients here have the original sup norm since the factors divided out are inner. Also

<a id="equation-nearly-real-rank-in-ordered-bands-and-one-positive-cell"></a>

$$
\rho(B_\Delta)=\|E_{\Delta^2}1\|^2+o(1)
\tag{39.4.5}
$$

 by the first cut estimate on $J\bar 1=1$, since $H_{q_\Delta}\bar 1=M_{q_\Delta}^*1=q_\Delta+O_{L^2}(\eta)$.

Fix $p,\epsilon\in(0,1)$. If $\rho(C)\ge p$, all choices $W$ have count at $1-\epsilon$ at least $\exp(c\lambda^{-1/\gamma})$. More precisely there is a real space $V\subset X$ of at least this real dimension, with a basis orthonormal over the complex numbers, such that for each unit vector $v\in V$

<a id="equation-nearly-real-rank-in-ordered-bands-and-one-positive-cell-2"></a>

$$
\begin{aligned}
   &\|\Im v\|_2+\|1_{C^c}v\|_2+
         \|(I-E_{\Delta^2})v\|_2+\sum_i\|(I-P_i)v\|_2\le\epsilon,\\
   &\|M_F^*v\|\le(1+\epsilon)\lambda,\qquad
             \inf_{FG=1}\int |G||v|^2d\rho\ge(1-\epsilon)/\lambda .
\end{aligned}
\tag{39.4.6}
$$

 Constants can also depend on $p,\epsilon$. The word estimates only concern fixed length.

Indeed $H_\chi$ has norm at least $1-o(1)$ by testing on $\chi$ in both inputs, since $\int\chi^3d\rho=\rho(C)+o(1)=\int|\chi|^2d\rho+o(1)$. This and [(39.4.2)](#equation-nearly-real-rank-in-ordered-bands-and-ordered-cuts-2) give the count. Apply [Proposition 3.5.1(ii)](finite-budgets-and-relaxed-moments.md#part-large-subspaces-of-nearly-real-functions-narrow-weighted-comparison)–[Proposition 3.5.1(iii)](finite-budgets-and-relaxed-moments.md#part-large-subspaces-of-nearly-real-functions-applying-the-comparison-and-taking-the-real-subspace) to $H_\chi$ itself at $1-h$ for a sufficiently small **fixed** $h>0$, starting at $1-h/2$. The real space from the symmetric form has

$$
\Re\int\chi v^2d\rho\ge1-h,\qquad
          v=H_\chi y,\qquad \|y\|\le(1-h)^{-1}
$$

 for every unit vector. The preimage bound follows from the left singular subspace. For the first inequality in [(39.4.6)](#equation-nearly-real-rank-in-ordered-bands-and-one-positive-cell-2), each factor of $\chi$ is uniformly close to $[0,1]$, and the product has modulus at most $1/2+o(1)$ on $C^c$. Thus $\int_{C^c}|v|^2d\rho\le2h+o(1)$. If $t$ is a nearest point of the segment to $\chi$, then

$$
\int \left((1-t)|v|^2+2t|\Im v|^2\right)\,d\rho\le h+o(1)
$$

 which controls the imaginary part. The projections follow from the preimage bound and the proof of [(39.4.4)](#equation-nearly-real-rank-in-ordered-bands-and-the-analytic-comparison-2). The second line follows from [(39.4.4)](#equation-nearly-real-rank-in-ordered-bands-and-the-analytic-comparison-2) and application of [(39.4.1)](#equation-nearly-real-rank-in-ordered-bands-and-ordered-cuts) to $(\chi/\Delta)Gv^2$ for $FG=1$, by second-norm approximation. Small $\lambda$ is taken after $h$.

<a id="part-nearly-real-rank-in-ordered-bands-many-anisotropic-cells-on-one-probability"></a>

#### (iv) Many anisotropic cells on one probability

Suppose now that $\rho$ is absolutely continuous and $\|E_{\Delta^2}1\|^2\ge p_0>0$. Fix integers $q\ge2,\ d\ge1$. Use a rooted tree of depth $d$ with $q$ successors per internal node. At each internal node one may choose **any** nonconstant product $R$ of total degree at most $M$, independently of the other nodes and even after the earlier cuts. We obtain $q$ disjoint bands there,

<a id="equation-nearly-real-rank-in-ordered-bands-and-many-anisotropic-cells-on-one-probability"></a>

$$
\begin{gathered}
        P_j= E_{R^{2l_j}}-E_{R^{2n_j}},\qquad
      0=l_1<n_1<l_2<n_2<\cdots<l_q<n_q,\\
        l_{j+1}/(n_j+1)\ge\sqrt M\quad (j<q).
 \end{gathered}
\tag{39.4.7}
$$

 For **every** leaf take the two signs for each band on the path. The corresponding cell has mass $\rho(B_\Delta)q^{-d}+o(1)$, so [(39.4.6)](#equation-nearly-real-rank-in-ordered-bands-and-one-positive-cell-2) holds in each leaf, as do the counts for any orders at $1-\epsilon$. The constants now depend also on the fixed tree size and $p_0$. For depth two take the first axis at the root and the second independently for each first-axis band. This gives all $q^2$ blocks, with the second list adapted to the first band. We do not claim all cells of a single Cartesian grid have mass.

To prove this consider any parent cell $C_0\subset B_\Delta$ already constructed, starting with $B_\Delta$, and set $s(n)=\rho(C_0\cap B_{R^n})$. It starts at $\rho(C_0)$. It is decreasing up to a uniform $o(1)$ since for $m\ge n$

$$
\int q_\Delta q_{R^m}(1-q_{R^n})d\rho=o(1)
$$

 by dividing $q_{R^m}$ by $R^n$ and using [(39.4.1)](#equation-nearly-real-rank-in-ordered-bands-and-ordered-cuts). Replace the masks by their indicators on $B_\Delta$ to bound the mass of the exceptional difference there, even before restricting to $C_0$.

If $n<m\le M(n+1)$, the same holds in reverse. At $S_z=1$ use [Theorem 8.7.2](delayed-division-and-powers.md#theorem-analytic-weights-for-arbitrary-blaschke-delays) with $P=R^n,\ Q=R^{m-n}$ and fixed slack, obtaining

$$
R^n=F U+R^m V,\qquad \lambda\|U\|_\infty=o(1),\qquad
                       \|V\|_\infty\le2 .
$$

 Indeed a root of multiplicity $r$ in $R$ contributes ratio $(m-n)r/(nr+1)\le M^2$ since $r\le M$. There are at most $M$ roots, so the logarithm in [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) is $O(1+\log M)$ with fixed auxiliary exponent. Use the same $\beta<1/A_0$ as before. At $S_z<1$ uniform inversion suffices. Now use

$$
R^n(1-q_{R^m})=F[U(1-q_{R^m})+V G_{R^m}]
$$

 and multiply by $q_\Delta(q_{R^n}/R^n)$. Thus $|s(m)-s(n)|=o(1)$ over this entire range, including the first step from zero.

Finally $s(n)\le o(1)$ for some arbitrarily large $n$. For fixed data the bounded analytic functions $q_\Delta q_{R^n}$ tend to zero on compact subsets of the open bidisk because of the factor $R^{2n}$. Thus their integrals against $\rho$ tend to zero by testing against trigonometric polynomials and then approximating the density in first norm. Use the uniform indicator approximation again. There is no uniform bound on the last index.

Choose $n_j$ for $j<q$ at the first crossing below or at $(1-j/q)\rho(C_0)$. These values are accurate up to $o(1)$ by the adjacent estimate. Successive crossings satisfy $n_{j+1}>M(n_j+1)$ by the longer comparison, since each parent has a fixed positive mass lower bound. Take $n_q$ sufficiently far with the same spacing and $s(n_q)=o(1)$. Set $l_{j+1}=\lceil\sqrt M(n_j+1)\rceil$. The children $C_0\cap B_{R^{l_j}}\cap B_{R^{n_j}}^c$ have the claimed masses by the two comparisons. These physical sets may have $o(1)$ overlaps. The **bands** are orthogonal among siblings. Iteration to the fixed depth proves [(39.4.7)](#equation-nearly-real-rank-in-ordered-bands-and-many-anisotropic-cells-on-one-probability). Unit vectors from different leaf spaces have inner product bounded in modulus by $4\epsilon$ by projection at their first split and [(39.4.6)](#equation-nearly-real-rank-in-ordered-bands-and-one-positive-cell-2). Hence one may also make their real sum direct by choosing $\epsilon$ small compared with the fixed number of leaves.

<a id="part-nearly-real-rank-in-ordered-bands-angular-windows-and-summing-ranks"></a>

#### (v) Angular windows and summing ranks

Let $\nu$ satisfy [(39.4.1)](#equation-nearly-real-rank-in-ordered-bands-and-ordered-cuts) with $\Delta=1$, as in [(3.5.22)](finite-budgets-and-relaxed-moments.md#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-statements). For any continuous $u\ge0$ on the torus with $\Delta u\in A$ on the boundary, the probability $\rho=u\nu/\int u\,d\nu$, if defined, satisfies [(39.4.1)](#equation-nearly-real-rank-in-ordered-bands-and-ordered-cuts) with that $\Delta$, by using $(\Delta u)G$. There is no charge for the normalization. For a partition of unity with common denominator $\Delta$, write $m_i=\int u_i\,d\nu$, $\rho_i=u_i\nu/m_i$, discarding zero masses. Then

$$
\sum_i m_i(1-\|E_{\Delta^2}^{(\rho_i)}1\|^2)
                         \le 1-\|E_{\Delta^2}^{(\nu)}1\|^2 .
$$

 Indeed minimize the squared distance to $\Delta^2 A$ separately in each window. If $\Delta$ has **total degree** at most $M$, the right side is $o(1)$. In [Theorem 8.7.2](delayed-division-and-powers.md#theorem-analytic-weights-for-arbitrary-blaschke-delays) take $P=1,\ Q=\Delta^2$ with slack tending to zero sufficiently slowly. This gives $1=F U+\Delta^2 V,\ \lambda\|U\|_\infty=o(1),\ \|V\|_\infty\le 1+o(1)$. The mean of $\Delta^2 V$ under $\nu$ is $1+o(1)$, hence its distance to one tends to zero in second norm. For $S_z<1$ no such unshifted law exists at sufficiently small $\lambda$, by testing a uniform inverse. Thus for absolutely continuous $\nu$ all but $o(1)$ of the window mass admits [(39.4.7)](#equation-nearly-real-rank-in-ordered-bands-and-many-anisotropic-cells-on-one-probability) with $p_0=1/2$. This omission estimate does not count the windows.

Here is a bound that **does** count individual windows. Fix $p,\tau\in(0,1)$. Let $u_i$ now be any finite family of continuous nonnegative functions with $\sum_i u_i\le1$, with possibly different denominators $\Delta_i$ satisfying the distinct-root bound, and $m_i>0$. Use arbitrary lists as in [Proposition 39.4.1(i)](#part-nearly-real-rank-in-ordered-bands-ordered-cuts) for each $\rho_i$, with a fixed common bound on their lengths, giving cells $C_i$. Keep any windows with

<a id="equation-nearly-real-rank-in-ordered-bands-and-angular-windows-and-summing-ranks"></a>

$$
\rho_i(C_i)\ge p,\qquad
                     \int(1-u_i)d\rho_i\le h_0 .
\tag{39.4.8}
$$

 Here $h_0>0$ is sufficiently small in terms of the fixed data. Take a **common sublist** of the signed products occurring in each retained list, possibly empty. For the operators $W$ of [Proposition 39.4.1(i)](#part-nearly-real-rank-in-ordered-bands-ordered-cuts) on the original law $\nu$ with this sublist and terminal shift one, we have

<a id="equation-nearly-real-rank-in-ordered-bands-and-angular-windows-and-summing-ranks-2"></a>

$$
\boxed{\quad n_W(1-\tau)\ge
              \#\{\text{retained windows}\}
                             \exp(c\lambda^{-1/\gamma}).\quad}
\tag{39.4.9}
$$

 The cells and masks for the individual lists are taken from [(39.4.3)](#equation-nearly-real-rank-in-ordered-bands-and-the-analytic-comparison) and [Proposition 39.4.1(iii)](#part-nearly-real-rank-in-ordered-bands-one-positive-cell). The constants and the smallness threshold on $\lambda$ are independent of the number of windows and their masses. This statement also applies with no absolute continuity assumption.

<a id="part-nearly-real-rank-in-ordered-bands-proof"></a>

#### (vi) Proof

In each retained window use the analytic space with norm in $\omega_i=(2-u_i)\rho_i$, and the symmetric form with numerator $\int \chi_i v w\,d\rho_i$, where $\chi_i$ is its product mask. Call the corresponding operator $H_i$. The two analytic closures have equivalent norms since $\rho_i\le\omega_i\le2\rho_i$. The operator $H_i$ intertwines as before and $\|M_F^*H_i\|\le(1+o(1))\lambda$, since $\rho_i\le\omega_i$. The two inputs $\chi_i$ show

$$
\|H_i\|\ \ge\
       \frac{\rho_i(C_i)-o(1)}{\rho_i(C_i)+(1+o(1))h_0+o(1)}.
$$

 Choose a sufficiently small fixed $h>0$, then $h_0$ small enough in terms of $hp$, then $\lambda$ small enough for this ratio to exceed $1-h/2$. Apply [Proposition 3.5.1](finite-budgets-and-relaxed-moments.md#proposition-large-subspaces-of-nearly-real-functions-for-every-norming-law) as in [Proposition 39.4.1(iii)](#part-nearly-real-rank-in-ordered-bands-one-positive-cell) at $1-h$, obtaining a real space $V_i$ of dimension at least $\exp(c'\lambda^{-1/\gamma})$ with $\Re\int\chi_i v_i^2d\rho_i\ge1-h$ for unit vectors in $\omega_i$. For such vectors we have

<a id="equation-nearly-real-rank-in-ordered-bands-and-proof"></a>

$$
\begin{aligned}
   &\int(1-u_i)|v_i|^2d\rho_i\le h+o(1),\\
   &\|\Im v_i\|_{2,\rho_i}+\|(1-L_i)v_i\|_{2,\rho_i}
                                               =O(\sqrt h)+o(1),\\
   &\|E_{D^2}^{(\rho_i)}v_i\|_{2,\rho_i}
                       =O(\sqrt h)+o(1)\quad(D\text{ a low factor}),
 \end{aligned}
\tag{39.4.10}
$$

 where $L_i$ is $q_{\Delta_i}$ times just the high factors. The first line follows from the norm penalty and $|\chi_i|\le1+o(1)$. For the second use the segment estimate in [Proposition 39.4.1(iii)](#part-nearly-real-rank-in-ordered-bands-one-positive-cell) and the fact that the product of all the rounded factors in $[0,1]$ is at most the product of just the high ones, including the initial mask. For the last line $v_i=H_i y_i,\ \|y_i\|\le(1-h)^{-1}$. Against $D^2 f$ the pairing in $\omega_i$ is bounded by $O(\lambda K)\|f\|_{2,\rho_i}$ as follows. Write $f_i$ for the product after deleting the chosen low factor. Then $D^2\chi_i=\Delta_i F G_D D (f_i/\Delta_i)$ with analytic uniformly bounded $f_i/\Delta_i$. Changing the pairing to $\rho_i$ costs at most $(\sqrt h+o(1))\|f\|_{2,\rho_i}$ by the first line. This proves [(39.4.10)](#equation-nearly-real-rank-in-ordered-bands-and-proof).

For a tuple in $\bigoplus_{\mathbb R} V_i$ with $\sum_i\|v_i\|_{2,\omega_i}^2=1$, put

$$
x=\sum_i u_i v_i/\sqrt{m_i},\qquad
        y=\sum_i u_i L_i v_i/\sqrt{m_i}.
$$

 The map to $x$ has norm at most one from the direct sum of the $L^2(\rho_i)$ spaces by pointwise Jensen, including a zero input with leftover weight. Consequently $\|y-x\|_{2,\nu}+\|\Im y\|_{2,\nu}=O(\sqrt h)+o(1)$. Also

$$
0\le \sum_i\|v_i\|_{2,\rho_i}^2-\|x\|_{2,\nu}^2
             \le 2\sum_i\int(1-u_i)|v_i|^2d\rho_i.
$$

 This is the pointwise variance identity followed by $|a-b|^2\le2|a|^2+2|b|^2$ for distinct inputs. Thus $\|y\|_{2,\nu}=1+O(\sqrt h)+o(1)$.

Each term of $y$ belongs to $X_\nu$ and to every common high range $D^2 X_\nu$. Indeed $u_i L_i$ is analytic with these factors because $\Delta_i u_i$ is analytic, and approximation in $\rho_i$ suffices since $u_i^2\le u_i$. For a common low factor $D$ and $\|f\|_{2,\nu}\le1,\ f\in X_\nu$,

$$
|\langle D^2 f,x\rangle_\nu|
       \le (O(\sqrt h)+o(1))\left(\sum_i m_i\|f\|_{2,\rho_i}^2\right)^{1/2}
       \le O(\sqrt h)+o(1)
$$

 by [(39.4.10)](#equation-nearly-real-rank-in-ordered-bands-and-proof), homogeneity and Cauchy–Schwarz. The same estimate holds for $y$. Thus $W\bar y=y+O(\sqrt h)+o(1)$ in second norm, since every factor and its adjoint in the finite products nearly fixes $y$, and $J\bar y$ differs from $y$ by at most $2\|\Im y\|$. All errors are uniform on the real unit sphere of the direct sum.

Choose $h$ so the relative error is strictly less than $\tau$. The real map to $y$ is injective and projection of the conjugate image to the right singular subspace at $1-\tau$ is also injective. Its complex dimension is at least half the real dimension. Absorb that factor in the exponential constant to get [(39.4.9)](#equation-nearly-real-rank-in-ordered-bands-and-angular-windows-and-summing-ranks-2).

<a id="part-nearly-real-rank-in-ordered-bands-example-and-limits"></a>

#### (vii) Example and limits

For a rectangular grid of $a,b$ equal angular intervals, smooth the interval indicators in the two axes by positive Fejér kernels of degrees $N-1,T-1$, then multiply across axes. This is a partition of unity with $\Delta=z^{N-1}w^{T-1}$. When $a/N+b/T=o(1)$ rotations of the grids can ensure $\sum_i m_i\int(1-u_i)d\rho_i=o(1)$ for any given $\nu$. Indeed average over independent uniform rotations. The expected sum is the Haar integral of $1-\sum_i u_i^2$, bounded by the sum of the two one-axis deficits. On one axis the deficit is bounded by twice the summed first-norm errors against the interval indicators. These errors are bounded in sum by the Fejér average of $C\min(1,a|t|)$ for angular translation $t$, which is $O(\sqrt{a/N})$ by splitting at $1/\sqrt{aN}$ and using the tail bound $C/(Nt^2)$. The other axis is identical. For $N+T\le M$ the total omitted mass in the two window tests tends to zero, using the empty list for the initial cell in [(39.4.8)](#equation-nearly-real-rank-in-ordered-bands-and-angular-windows-and-summing-ranks). With larger degrees one must check the initial high mass separately.

The number of good windows need not follow from their total mass. The cut estimates control fixed-length products and yield approximate joint localization, with no projection onto the exact intersection of noncommuting ranges. Nor do the quantile arguments give a uniform growth rate for tree depth. One possibility is to bound the counts in [(39.4.9)](#equation-nearly-real-rank-in-ordered-bands-and-angular-windows-and-summing-ranks-2) from above on a common band using the analytic moment matrices of the windows, allowing the products in both possible orders. No such upper estimate incompatible with [(39.4.9)](#equation-nearly-real-rank-in-ordered-bands-and-angular-windows-and-summing-ranks-2) has been proved here. The strict endpoint and the full theorem remain open.

<a id="proposition-factoring-every-target-through-prescribed-linear-constraints-modulo-the-parent"></a>

### Proposition 39.4.2. Factoring every target through prescribed linear constraints modulo the parent (conditional)

We give an exact algebra identity at logarithmic power cost. Two features are that the constraints need not define ideals, and that the number of components of the target does not enter the bounds. The main input is the singular count in [Proposition 3.5.1(ii)](finite-budgets-and-relaxed-moments.md#part-large-subspaces-of-nearly-real-functions-narrow-weighted-comparison). We use a **complex vector measure** and different penalties in the two inputs of its bilinear form. This also removes the relative first-norm hypothesis for a scalar conclusion of [Proposition 3.5.3](finite-budgets-and-relaxed-moments.md#proposition-uniformly-bounded-columns-and-nearly-disjoint-witnesses-on-the-same).

<a id="part-factoring-every-target-through-prescribed-linear-exact-statements"></a>

#### (i) Exact statements

Let $A=A(\mathbb D^2)$. Fix $m,\delta$, and consider algebra parents $F$ of length $m$ satisfying $\delta\le |F|\le1$ everywhere on the closed bidisk. Use Euclidean norms including for flattened arrays, so that matrices use Hilbert–Schmidt length unless explicitly indicated otherwise. Fix one of the following choices of $\gamma,L$.

- Unconditionally take any exponent $\gamma$ of [(35.3.18)](singular-counts-and-inverse-moments.md#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results) and a sufficiently large $L$ depending only on the fixed data. There are such exponents below one.

- Under $S_z(m,\delta)\le1$ take **any** $\gamma>0$ and **any** $L>1$.

Given any positive integers $d,n$, take complex linear subspaces $Y\subset A,\ Z\subset A^d$ each of complex codimension at most $n$, any two probabilities $\pi_1,\pi_2$ on the closed bidisk, and any target $p\in A^d$ of uniform norm at most one. The subspaces may be specified just on polynomials, using polynomial codimension. Then for a finite length $l$ there are polynomials $u_j\in Y,\ v_j\in Z,\ 1\le j\le l$, and an algebra array $G$ of size $m\times d$, with

<a id="equation-factoring-every-target-through-prescribed-linear-constraints-exact-statements"></a>

$$
\begin{aligned}
      p&=FG+\sum_j u_j v_j,\qquad
       \|G\|_\infty\le C [1+\log(1+n)]^\gamma,\\
    \sup_x\sum_j |u_j(x)|^2&\le L,\qquad
    \sup_x\sum_j |v_j(x)|^2\le L,\\
    \left\|\sum_j a_j u_j\right\|_{2,\pi_1}^2
           &\le n^{-1}|a|^2,\qquad
    \left\|\sum_j a_j v_j\right\|_{2,\pi_2}^2
           \le n^{-1}|a|^2\quad(a\in\mathbb C^l).
 \end{aligned}
\tag{39.4.11}
$$

 We identify rows and columns by transpose, without conjugating entries. The cost constant depends on the fixed data only, in particular **not** on $d$, the subspaces, the probabilities or the target. The length $l$ is unrestricted. When $d=1,\ Z=Y,\ \pi_2=\pi_1$, one may require **$v_j=u_j$**. For example

<a id="equation-factoring-every-target-through-prescribed-linear-constraints-exact-statements-2"></a>

$$
1=FG+B^{\mathsf T}B,\qquad B=(u_j)_j,\qquad
   \|B\|_\infty^2\le L,\qquad
            \left\|\int BB^*d\pi_1\right\|_{\rm op}\le1/n .
\tag{39.4.12}
$$

 Thus both factors of each product can be made to satisfy all the linear conditions exactly, including conditions on derivatives or prescribed moments. They may depend on the parent and target.

<a id="part-factoring-every-target-through-prescribed-linear-a-dual-construction-with-two-penalties"></a>

#### (ii) A dual construction with two penalties

Choose $0<b<1$ for which the comparison in [Proposition 3.5.1(ii)](finite-budgets-and-relaxed-moments.md#part-large-subspaces-of-nearly-real-functions-narrow-weighted-comparison) holds and $bL>1$. In the unconditional case fix a permitted $b$ first, then require $L>1/b$. The comparison used is the following. On a separable Hilbert space with commuting contractions $S_i$, write $N_i=S_i^*,\ R=F(S_1,S_2)$. For an operator $H$ into that space with $N_i HH^* N_i^*\le HH^*$, $\|R^*H\|\le\lambda$, and a nonzero singular count at $t$, we have

<a id="equation-factoring-every-target-through-prescribed-linear-constraints-a-dual-construction-with-two-penalties"></a>

$$
n_H(bt)\ge C_0^{-1}\exp(c_0(t/\lambda)^{1/\gamma}).
\tag{39.4.13}
$$

 Here $0<t\le1,\ \lambda>0$. We only use it when $t$ is bounded below. It allows an arbitrary Hilbert space in the domain, and follows from the positive weight in [Proposition 3.5.1](finite-budgets-and-relaxed-moments.md#proposition-large-subspaces-of-nearly-real-functions-for-every-norming-law) even if $\|H\|$ is large. Alternatively scale $H,t,\lambda$ by a common factor at most one to make $H$ contractive. Its application to a coordinate multiplier with $d$ copies uses $R=M_F$ on the copies, so $R^*$ acts separately on all of them.

Fix small constants $\alpha,\sigma,\kappa>0$, and a number $L_1<L$ with

<a id="equation-factoring-every-target-through-prescribed-linear-constraints-a-dual-construction-with-two-penalties-2"></a>

$$
L_1\,\frac{b(1-\sigma)}{(1+3\alpha)(1+\sigma)}
                  >1,\qquad \frac{L_1}{1-\kappa}<L .
\tag{39.4.14}
$$

 These choices do not depend on $n,d$. Let $D$ be any complex $d$-vector measure of total variation one on the closed bidisk. Write

$$
s=\Re\int p^{\mathsf T}dD,\qquad
      \lambda_D=\sup_{\|G\|_\infty\le1}
                      \left|\int (FG)^{\mathsf T} dD\right|.
$$

 In this section suppose $s\ge\kappa$ and $\lambda_D\le\lambda_*$, where $\lambda_*>0$ will be fixed below. By Hahn–Banach there is an $m\times d$ matrix measure $E$, of variation $\lambda_D$ in the Euclidean length, representing this last functional on algebra arrays.

Take arbitrary additional probabilities $\rho_1,\rho_2$ on the closed bidisk. For $i=1,2$ put

$$
\mu_i=\rho_i+\alpha\pi_i+\alpha|D|+\alpha |E|/\lambda_*,
 \qquad X_i=\overline A^{L^2(\mu_i)} .
$$

 Each has mass at most $1+3\alpha$. Define $H:\overline{X_1}\to X_2^d$ by

$$
\langle v,H\bar u\rangle_{\mu_2}=\int u\,v^{\mathsf T}dD .
$$

 The inner product is first argument linear. The form has norm at most $1/\alpha$ by Cauchy–Schwarz. The map intertwines multiplication by the conjugate coordinates on the domain into the coordinate adjoints on the range, giving the inequalities on $HH^*$. Moreover,

$$
\left|\int u(FG)^{\mathsf T} dD\right|
        \le\int |u||G|d|E|
        \le(\lambda_*/\alpha)\|u\|_{2,\mu_1}\|G\|_{2,\mu_2}.
$$

 First use algebra inputs to substitute $uG$, then use density. In particular $\|R^*H\|\le\lambda_*/\alpha$. Testing on $u=1,v=p$ detects a singular value at or above $t=s/(1+3\alpha)$, in the spectral count sense. Indeed a unit vector attaining at least $t$ in norm precludes a zero spectral projection on $[t,\infty)$.

Let $k=\lceil C_1 n\rceil$ with $C_1$ sufficiently large as specified below. For

$$
\lambda_*=\frac{c_1}{[1+\log(1+n)]^\gamma}
$$

 choose $c_1>0$ sufficiently small that [(39.4.13)](#equation-factoring-every-target-through-prescribed-linear-constraints-a-dual-construction-with-two-penalties) at $\lambda_*/\alpha$ gives count at least $k+4n$ for all $n\ge1$. This is possible since $t\ge\kappa/(1+3\alpha)$. The subspace on the input side has an isometric map to the output side via the polar part of $H$. Take $k+4n$ orthonormal inputs $\bar u_j$ there and corresponding orthonormal outputs $v_j$. Then for each pair

$$
\Re\int u_j v_j^{\mathsf T}dD\ge bt .
$$

 The same statement holds for any simultaneous real unit combination of the two lists, since it is the quadratic form of $(H^*H)^{1/2}$ on the combined input.

Approximate both finite lists by polynomials in the indicated Hilbert norms with sum of squared errors arbitrarily small. This controls the synthesis errors in operator norm, including on complex combinations. The form changes by arbitrarily little on all real unit combinations, by its norm bound. Impose the linear equations for membership of the **polynomial combinations** in $Y,Z$ on the common real coefficients. They cost at most $4n$ real dimensions. Choose $k$ orthonormal real coefficient vectors satisfying them. Thus no continuity of the defining functionals was needed. Denote the two resulting polynomial lists after division by $\sqrt{k}$ by $U=(U_j)$, $V=(V_j)$. With sufficiently small approximation errors they satisfy

<a id="equation-factoring-every-target-through-prescribed-linear-constraints-a-dual-construction-with-two-penalties-3"></a>

$$
\begin{aligned}
   \Re\int\left(\sum_j U_j V_j\right)^{\mathsf T}dD
                      &\ge (1-\sigma)b t,\\
   \int|U|^2d\rho_1,\ \int|V|^2d\rho_2
                      &\le 1+\sigma/2,\\
   \left\|\sum a_j U_j\right\|_{2,\pi_1}^2,\quad
   \left\|\sum a_j V_j\right\|_{2,\pi_2}^2
                      &\le \frac{2}{\alpha k}|a|^2 .
 \end{aligned}
\tag{39.4.15}
$$

 For the second line use the sum of the squared Hilbert lengths after normalization. For the last line use the original orthonormal lists and $\mu_i\ge\alpha\pi_i$.

For the square version take equal additional laws $\rho_1=\rho_2$ and the same $Y,\pi$ on both sides. The form is symmetric even for complex $D$. On the high subspace take real orthonormal vectors fixed by the conjugation in [Proposition 3.5.1(iii)](finite-budgets-and-relaxed-moments.md#part-large-subspaces-of-nearly-real-functions-applying-the-comparison-and-taking-the-real-subspace), so that $u_j=v_j$ and the real unit combinations satisfy the same bound. Indeed $T u=H\bar u$ is symmetric antilinear, $T^2$ is positive self-adjoint and on that subspace $(T^2)^{-1/2}T$ is an antiunitary involution. Its fixed space spans the subspace over the complex numbers and gives the lower quadratic form bound. Approximate using identical lists.

<a id="part-factoring-every-target-through-prescribed-linear-uniform-control-and-separation"></a>

#### (iii) Uniform control and separation

Fix $D$ as in [Proposition 39.4.2(ii)](#part-factoring-every-target-through-prescribed-linear-a-dual-construction-with-two-penalties). Consider all polynomial lists satisfying the subspace conditions and the first and last lines of [(39.4.15)](#equation-factoring-every-target-through-prescribed-linear-constraints-a-dual-construction-with-two-penalties-3). Form the pairs of continuous functions $(|U|^2,|V|^2)$. Their set is convex by stacking lists with square roots of convex weights. In particular the synthesis bound survives by the triangle inequality and Cauchy–Schwarz over blocks. The pair set meets the open set of pairs strictly below $1+\sigma$ everywhere. Otherwise separation from this downward closed open set gives positive measures on the two copies with total mass one. Normalize each nonzero measure to be $\rho_i$, choosing any probability if its mass vanishes. The middle line of [(39.4.15)](#equation-factoring-every-target-through-prescribed-linear-constraints-a-dual-construction-with-two-penalties-3) contradicts separation. For the square version use just one copy.

Multiply both lists by $\sqrt{L_1/(1+\sigma)}$. We have proved that for each such $D$ there is a product sum $P=\sum u_j v_j$ satisfying

<a id="equation-factoring-every-target-through-prescribed-linear-constraints-uniform-control-and-separation"></a>

$$
\Re\int P^{\mathsf T}dD\ \ge\ s,\qquad
       |u|^2,|v|^2\le L_1,\qquad
       \text{squared synthesis norms}\le (1-\kappa)/n .
\tag{39.4.16}
$$

 Here we used [(39.4.14)](#equation-factoring-every-target-through-prescribed-linear-constraints-a-dual-construction-with-two-penalties-2) and fixed $C_1$ large enough for $2L_1/(\alpha C_1)\le1-\kappa$. These choices precede that of $c_1$. The class of product sums with the last two bounds is again convex by stacking and contains zero.

Let $\mathcal S$ be the sums $FG+P$ with $\|G\|_\infty\le1/\lambda_*$ and these bounds on $P$, including all polynomial conditions. This convex set meets the open uniform ball of radius $\kappa$ about $p$. Otherwise separation in the continuous vector functions gives a variation-one $D$ with

$$
s\ge\kappa+\lambda_D/\lambda_*+
                             \sup_P\Re\int P^{\mathsf T}dD .
$$

 Since $s\le1$, this is within the range of [Proposition 39.4.2(ii)](#part-factoring-every-target-through-prescribed-linear-a-dual-construction-with-two-penalties) and contradicts [(39.4.16)](#equation-factoring-every-target-through-prescribed-linear-constraints-uniform-control-and-separation). This gives an approximation with error strictly below $\kappa$, uniformly for every unit target with the **same** constraints, norms and probabilities.

Apply this conclusion to each successive residual divided by $\kappa^j$, starting with $j=0$. Multiply the two polynomial lists of step $j$ by $\kappa^{j/2}$ each, and its array by $\kappa^j$. Stacking any finite initial segment gives the bounds in [(39.4.11)](#equation-factoring-every-target-through-prescribed-linear-constraints-exact-statements) by [(39.4.14)](#equation-factoring-every-target-through-prescribed-linear-constraints-a-dual-construction-with-two-penalties-2), summing the squared synthesis bounds using Cauchy–Schwarz across the blocks. The array cost is at most $1/((1-\kappa)\lambda_*)$. Choose the number of steps large enough that the remaining residual times the norm of **one individual algebra inverse** of $F$ is at most one. Such an inverse exists by the maximal ideal description of the bidisk algebra and the closed gap. Its outer product with the residual corrects the equation exactly at additional cost at most one. This step can depend on the parent without affecting the budget, and changes no polynomial list. This proves [(39.4.11)](#equation-factoring-every-target-through-prescribed-linear-constraints-exact-statements)–[(39.4.12)](#equation-factoring-every-target-through-prescribed-linear-constraints-exact-statements-2).

<a id="part-factoring-every-target-through-prescribed-linear-consequences-and-limitations"></a>

#### (iv) Consequences and limitations

For $S_z\le1$, take $d=1,p=1$ in the square case. For **all** probabilities $\nu$ on the closed bidisk at once we have

<a id="equation-factoring-every-target-through-prescribed-linear-constraints-consequences-and-limitations"></a>

$$
\Re\int B^{\mathsf T}B\,d\nu
       \ge1-C[1+\log(1+n)]^\gamma D_F(\nu),\qquad
 D_F(\nu)=\sup_{\|G\|_\infty\le1}\left|\int FG\,d\nu\right| .
\tag{39.4.17}
$$

 Given fixed tolerance, first take $L>1$ sufficiently close to one, then $n=\lfloor\exp(c\lambda^{-1/\gamma})\rfloor$ with small enough $c>0$. For small $\lambda>0$, $B/\sqrt L$ satisfies the near-real conclusion of [Proposition 3.5.3](finite-budgets-and-relaxed-moments.md#proposition-uniformly-bounded-columns-and-nearly-disjoint-witnesses-on-the-same) simultaneously for all $D_F(\nu)\le\lambda$. Its covariance bound is on **one prescribed probability** $\pi_1$, which can be any of those laws or a different law. For a fixed list of $k$ probabilities take their average, at cost $k/n$ on each. In particular [Proposition 3.5.5](finite-budgets-and-relaxed-moments.md#proposition-common-mass-forces-many-almost-real-directions-on-the-comparison) holds with $D_F(\nu)\le\lambda$ in place of its relative hypothesis by taking $\pi_1=\nu$, including its delayed application by the same uniform dual bound. This relaxation does not give relative estimates for normalized tilts.

If $Y$ is an ideal of codimension at most $n$, [(39.4.12)](#equation-factoring-every-target-through-prescribed-linear-constraints-exact-statements-2) puts the residual in the algebraic square of $Y$, with explicit control of a square representation. Even for a subspace with no multiplication invariance one can require all factors to vanish against any prescribed $n$ linear tests. The estimate does not imply that the residual is small in supremum norm. Pointwise it may be close to one along the entire difficult part of the law, while its directions vary. Requiring small covariance for every probability at once would force a small pointwise bound by testing atoms. The finite-codimension argument gives no such assertion. One can ask whether [(39.4.11)](#equation-factoring-every-target-through-prescribed-linear-constraints-exact-statements) can be iterated with increasing constraints without paying for the full intermediate length, or used to force cancellation through a bounded matrix of extra equations.

<a id="proposition-relaxed-moments-after-finite-rank-removal"></a>

### Proposition 39.4.3. Relaxed moments after finite rank removal

We enlarge the class in [(3.3.4)](finite-budgets-and-relaxed-moments.md#equation-quadratic-moment-tolerance-on-the-semigroup-three-different-cases) by ignoring any fixed number of directions on just one side of a delayed Hankel form. The limiting worst error is unchanged. The rate in [Proposition 35.3.7](singular-counts-and-inverse-moments.md#proposition-variable-costs-of-ordered-cuts-and-local-spectral-counts) permits moving dimensions in the necessary conditions for saturation. These concern the **actual** laws in the direct criterion, including all laws with the same analytic moments. The two Hilbert space thresholds differ, and a family with positive polynomial densities realizes both. The example tests these law conditions alone.

<a id="part-relaxed-moments-after-finite-rank-removal-a-larger-class-with-exactly-the-same-answer"></a>

#### (i) A larger class with exactly the same answer

Use $A=A(\mathbb D^2)$, normalized Haar measures, Euclidean norms and fixed $m,\delta$. All parents $F\in A^{1\times m}$ satisfy $\delta\le |F|\le1$ throughout the closed bidisk. Put $s=S_z(m,\delta)$ as in [§11.1](semigroup-curves-and-concentrated-measures.md#section-reduction-to-moving-fibers). When $s\ge1$ write $a=1/s$, and for $0\le r\le1$ put

$$
E=E(s,r)=
 \begin{cases}
   \sqrt{(1-r^2)(1-a^2)}+ra,&r<a,\\
   1,&r\ge a .
 \end{cases}
$$

 When $s<1$ set $E=0$. The slice bound is finite.

Let $D\ge1,\ k\ge0$ be integers. Use $B=z^D$, or allow $B=(zw)^D$ as well if $s\le1$. For torus probabilities $\mu,\nu$, write $\mu\sim\nu$ when $\int f\,d\mu=\int f\,d\nu$ for every $f\in A$. Put

<a id="equation-relaxed-moments-after-finite-rank-removal-a-larger-class-with-exactly-the"></a>

$$
\begin{aligned}
 N_\nu(H)&=\sup_{\mu\sim\nu}\|H\|_{2,\mu},\\
 b_k(B,\nu)&=\inf_{Y}\ \sup_{\substack{Q\in Y,\ \|Q\|_\infty\le1\\
                         H\in A,\ N_\nu(H)\le1}}
                          \left|\int BQH\,d\nu\right| ,
 \end{aligned}
\tag{39.4.18}
$$

 where $Y\subset\mathbb C[z]$ ranges over complex linear subspaces of codimension at most $k$. This number depends only on analytic moments. It is at most $\|P_{\overline{zA}}1\|_{2,\nu}$, the original quadratic moment tolerance, since $\|BQH\|_{2,\nu}\le1$. Closures and projections involving laws always use their second norm.

For fixed $D,k$ the limiting worst integrated error over $b_k(B,\nu)\le r$ is

<a id="equation-relaxed-moments-after-finite-rank-removal-a-larger-class-with-exactly-the-2"></a>

$$
\boxed{\quad
 \lim_{K\to\infty}
 \sup_{F,\nu}\ \inf_{\|G\|_{q,\nu}\le K}
                         \int |1-FG|^p\,d\nu=E^2
 \qquad (1\le p<\infty,\ 1\le q\le\infty).\quad}
\tag{39.4.19}
$$

 The infimum uses algebra columns. The upper bound uses uniform column norms. Columns may depend on the law. The same formula holds on the curves in [Theorem 3.3.2(iv)](finite-budgets-and-relaxed-moments.md#part-quadratic-moment-tolerance-on-the-semigroup-keeping-the-same-answer-directly-on) with the original envelope and degree requirements, with either or both of its quadratic tolerances replaced by [(39.4.18)](#equation-relaxed-moments-after-finite-rank-removal-a-larger-class-with-exactly-the) on the torus or on the curve law pushed to the torus. In that statement take the original semigroup columns and norms in the infimum. Both versions of [(39.4.18)](#equation-relaxed-moments-after-finite-rank-removal-a-larger-class-with-exactly-the) coincide there by analytic quadrature.

Here is the rank interpretation. Given a complex measure $\theta$, let

<a id="equation-relaxed-moments-after-finite-rank-removal-a-larger-class-with-exactly-the-3"></a>

$$
\mathcal R_B(\theta)=\operatorname{rank}
       \left[(Q,H)\longmapsto\int BQH\,d\theta\right],
            \qquad Q\in\mathbb C[z],\ H\in A .
\tag{39.4.20}
$$

 This is algebraic rank, allowing infinity. One may equivalently use polynomials in both inputs. A sum of $k$ laws each supported on a single vertical circle has rank at most $k$, even with arbitrary second-coordinate measures. Rank at most $k$ gives a left kernel of codimension at most $k$. In particular

<a id="equation-relaxed-moments-after-finite-rank-removal-a-larger-class-with-exactly-the-4"></a>

$$
b_k(B,\nu)\le
  \inf_{\mathcal R_B(\theta)\le k}
   \left\|1-\frac{d\theta}{d\nu}\right\|_{2,\nu}
 \le\|P_{\overline{zA}}1\|_{2,\nu}.
\tag{39.4.21}
$$

 Use absolutely continuous competitors in this display. For the first inequality use that kernel in [(39.4.18)](#equation-relaxed-moments-after-finite-rank-removal-a-larger-class-with-exactly-the), then Cauchy–Schwarz. For the second, $g=P_{\overline{zA}}1$ gives $\theta=(1-\bar g)\nu$ of rank zero. The older class can be strictly smaller. A point mass has original tolerance one and $b_1=0$.

<a id="part-relaxed-moments-after-finite-rank-removal-uniform-costs-for-the-constrained-lift"></a>

#### (ii) Uniform costs for the constrained lift

Assume $s\ge1$. Use $\Lambda_\tau$ from [(35.3.53)](singular-counts-and-inverse-moments.md#equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs), defined using the original one-slice budget. For $T\ge1$ set

<a id="equation-relaxed-moments-after-finite-rank-removal-uniform-costs-for-the-constrained-lift"></a>

$$
{\cal B}_s(T)=1+\inf_{0<\tau\le1}
 \begin{cases}
 \Lambda_\tau\,\tau^{-1/2}\log(eT)\exp(C\sqrt\tau\log T),&s=1,\\
 \Lambda_\tau\log^2(e/\tau)\, T^{1-(2/\pi)\arcsin(1/s)+C_s\tau}
                \log(eT),&s>1 .
 \end{cases}
\tag{39.4.22}
$$

 Choose the exponent constants sufficiently large for [(35.3.65)](singular-counts-and-inverse-moments.md#equation-variable-costs-of-ordered-cuts-and-local-independent-tolerances-in-the-delay-equation-2), [(35.3.67)](singular-counts-and-inverse-moments.md#equation-variable-costs-of-ordered-cuts-and-local-independent-tolerances-in-the-delay-equation-4). This profile is nondecreasing, and ${\cal B}_s(cT)\le C_{c,s}{\cal B}_s(T)$ for fixed $c\ge1$, by comparison at each $\tau$. At $s=1$ it admits every positive power as an upper bound with power-dependent constant. If in addition the one-slice budget $Q(\tau)$ of [Proposition 35.3.7](singular-counts-and-inverse-moments.md#proposition-variable-costs-of-ordered-cuts-and-local-spectral-counts) satisfies $Q(\tau)\le C_\beta\tau^{-\beta}$, it is $O_\beta([\log(eT)]^{2+2\beta})$ by taking $\tau=1/\log^2(eT)$.

For every fixed $\eta>0$ and every $Y$ in [(39.4.18)](#equation-relaxed-moments-after-finite-rank-removal-a-larger-class-with-exactly-the) one has

<a id="equation-relaxed-moments-after-finite-rank-removal-uniform-costs-for-the-constrained-lift-2"></a>

$$
\begin{gathered}
1=FG+B Q H,\quad Q\in Y,\quad \|Q\|_\infty\le1,\quad \|H\|_\infty\le s+\eta, \\
\|G\|_\infty\le C_\eta{\cal B}_s(T),\quad T=1+\log(1+D+k).
\end{gathered}
\tag{39.4.23}
$$

 Here $G,H$ are in the algebra. We give details of the change of cost and the position of the fixed delay.

For a one-axis finite Blaschke product of degree at most $D+k$, the same coefficient and budget bounds hold by [Theorem 8.7.2(iii)](delayed-division-and-powers.md#part-analytic-weights-for-arbitrary-blaschke-delays-partition-by-fractional-powers)–[Theorem 8.7.2(vi)](delayed-division-and-powers.md#part-analytic-weights-for-arbitrary-blaschke-delays-recovering-grouped-denominators-and-limitations) at target one. Indeed take all preceding powers zero. In that proof $R\le (4/3)(D+k)^{1/\alpha}$ by [(8.7.27)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-partition-by-fractional-powers)–[(8.7.28)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-partition-by-fractional-powers-2) and [Proposition 39.4.3(vi)](#part-relaxed-moments-after-finite-rank-removal-sharp-tests-on-actual-laws), for fixed small $\alpha>0$ chosen using the slack. The local monomial degrees are at most $C_\eta(1+D+k)^{1/\alpha}$. Thus use [(35.3.65)](singular-counts-and-inverse-moments.md#equation-variable-costs-of-ordered-cuts-and-local-independent-tolerances-in-the-delay-equation-2) or [(35.3.67)](singular-counts-and-inverse-moments.md#equation-variable-costs-of-ordered-cuts-and-local-independent-tolerances-in-the-delay-equation-4) at exponent zero on the left of the power equation, after disk automorphism, with fixed smaller coefficient slack. Their column bound is $C_\eta{\cal B}_s(T)$ by the scaling just checked, choosing within twice the infimum. The analytic partition costs at most $\sec(\pi\alpha)$, and [(8.7.29)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-a-small-correction-modulo-an-inner) with the final division by $1-U$ enlarges the column bound by a fixed factor. This preserves the prescribed coefficient slack as in [Theorem 8.7.2(v)](delayed-division-and-powers.md#part-analytic-weights-for-arbitrary-blaschke-delays-the-geometric-bound-and-exact-gluing). At $s=1$ a further $w^D$ can be included by multiplying the residuals at smaller slack. For residuals $P_i=1-FG_i$ this uses $1-P_1P_2=F(G_1+P_1G_2)$.

To get $Q$ use the sphere of degree at most $k$ in [Proposition 3.5.6(ii)](finite-budgets-and-relaxed-moments.md#part-single-products-exact-moments-and-bounded-a-simultaneous-zero-lemma)–[Proposition 3.5.6(iii)](finite-budgets-and-relaxed-moments.md#part-single-products-exact-moments-and-bounded-polynomial-delays-with-continuous-lifts). For every truncation parameter $J$ its contractive polynomials $Q_J$ transform with weight one and have bounded degree for that $J$. Thus [(3.5.47)](finite-budgets-and-relaxed-moments.md#equation-single-products-exact-moments-and-bounded-balanced-a-simultaneous-zero-lemma) imposes the $k$ linear equations of $Y$, padding with zeros. Pass to a convergent subsequence of sphere parameters as $J\to\infty$. The polynomials converge to a Blaschke product $Q_0$ of degree at most $k$ off the finite exceptional boundary set as in [Proposition 3.5.6](finite-budgets-and-relaxed-moments.md#proposition-single-products-exact-moments-and-bounded-balanced-cuts), locally uniformly there. Use the preceding estimate for **$B Q_0$**. The difference $B(Q_0-Q_J)H$ has a lift at bounded additional cost by the peak correction in [Proposition 3.5.6(iii)](finite-budgets-and-relaxed-moments.md#part-single-products-exact-moments-and-bounded-polynomial-delays-with-continuous-lifts). Indeed it is uniformly bounded and small off arbitrary neighborhoods of finitely many vertical circles. The disk inverses and disjoint peaks there give a uniformly bounded column $U$ with $|1-FU|$ arbitrarily small near those circles. Correct this difference $E_J$ with $U E_J+V(1-FU)E_J$, where $V$ is an individual algebra inverse. Choose the local accuracy for this $V$, then $J$ large on the subsequence, making the second summand bounded by one on the torus. This retains $H$, and $Q=Q_J\in Y$ exactly. No continuity of $Y$ or bound on the degree after truncation is needed. It is important at $s>1$ to include $z^D$ before lifting, since multiplying two separate residuals would pay for $s$ twice.

<a id="part-relaxed-moments-after-finite-rank-removal-proof-of-the-error-formula"></a>

#### (iii) Proof of the error formula

For $s<1$ use uniform inversion. For $s\ge1$ the upper estimate is trivial at $r\ge a$. Suppose $r<a$, choose $s'=s+\eta$, $a'=1/s'$ and $r<t<a'$. In [(39.4.18)](#equation-relaxed-moments-after-finite-rank-removal-a-larger-class-with-exactly-the) choose a $Y$ with its supremum at most $t$ and use [(39.4.23)](#equation-relaxed-moments-after-finite-rank-removal-uniform-costs-for-the-constrained-lift-2). Put

$$
W=BQH/s',\quad
 A_0=\sqrt{(1-t^2)/(1-a'^2)},\quad d=a'-t/A_0,\quad
 y=(1-dW)^{-1}.
$$

 Then $0<d<1,\ \|W\|_\infty\le1$. Since $Wy=BQ(Hy/s')$,

$$
\left|\int Wy\,d\nu\right|\le t N_\nu(y).
$$

 In the expansion of $\int |1+dWy|^2d\mu$ the linear term is the same for all $\mu\sim\nu$. Consequently

<a id="equation-relaxed-moments-after-finite-rank-removal-proof-of-the-error-formula"></a>

$$
N_\nu(y)^2\le1+2dt N_\nu(y)+d^2 N_\nu(y)^2,\qquad
                         N_\nu(y)\le A_0 .
\tag{39.4.24}
$$

 The second inequality uses the positive root. As in [(3.3.5)](finite-budgets-and-relaxed-moments.md#equation-quadratic-moment-tolerance-on-the-semigroup-explicit-upper-bound), set

$$
f(x)=\left(\frac{1-da'}{1-dx}\right)^{2/p},\qquad
           G'=G\frac{1-f(W)}{1-s'W}.
$$

 Use the analytic power positive at zero and remove the singularity at $a'$. For fixed $s',t,p$ the multiplier is uniformly bounded, and the residual $f(W)$ has integrated $p$-th power at most $(1-da')^2 A_0^2=E(s',t)^2$ on every equivalent law. Sending the slacks to zero gives the upper answer. In particular at fixed slacks the column cost is $C_{s',t,p}{\cal B}_s(T)$, uniformly in the dimensions and laws.

The lower estimate follows from the inclusion of all original tolerance-$r$ laws and [(3.3.4)](finite-budgets-and-relaxed-moments.md#equation-quadratic-moment-tolerance-on-the-semigroup-three-different-cases). On the curves the parametrized probabilities have the same analytic moments as the torus polynomial law. Indeed, after multiplying an analytic monomial by the density, both frequency indices are greater than $-N$, so no nonzero multiple of $(N+1,-N)$ survives. This identity extends by uniform approximation. A $t^N$-multiple of a restricted algebra function is an allowed test in [(3.3.9)](finite-budgets-and-relaxed-moments.md#equation-quadratic-moment-tolerance-on-the-semigroup-keeping-the-same-answer-directly-on). Thus the original simultaneous conditions imply [(39.4.18)](#equation-relaxed-moments-after-finite-rank-removal-a-larger-class-with-exactly-the), and either new bound gives our upper estimate on the parametrized probability. Restrict $G'$ to the curve. This proves [(39.4.19)](#equation-relaxed-moments-after-finite-rank-removal-a-larger-class-with-exactly-the-2) also with the indicated curve conventions, using [Theorem 3.3.2(iv)](finite-budgets-and-relaxed-moments.md#part-quadratic-moment-tolerance-on-the-semigroup-keeping-the-same-answer-directly-on) for its lower bound. No identity of quadratic integrals by analytic quadrature was used.

<a id="part-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-bounds"></a>

#### (iv) A necessary pair of singular value bounds

**Conditional consequence.** Suppose $s\ge1,\ 0<r<1$. Consider a sequence of parents and laws $\nu$ satisfying the original quadratic tolerance $r$. Take $h\downarrow0$ such that

<a id="equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value"></a>

$$
\liminf\|1-FJ\|_{2,\nu}\ge E
 \quad\text{for every sequence of columns with }h\|J\|_\infty\to0 .
\tag{39.4.25}
$$

 This is a saturation assumption on the **error norm**. It holds in particular on the direct curves for $\|P_hu\|\to E$ in the notation of [Criterion 35.1.4(vi)](singular-counts-and-inverse-moments.md#part-ranks-in-narrow-singular-value-intervals-saturation-of-the-relaxed-test-and-the-fourier-tail). Indeed compression of $1-FJ$ gives $u-RM_Ju$, and projection to $P_h$ loses at most $h\|J\|_\infty$ from $\|P_hu\|$. Alternatively for the full analytic closure take $P_h=\mathbf1_{[0,h^2]}(M_FM_F^*)$ and $u=1$. For a sequence selected directly using [(3.3.4)](finite-budgets-and-relaxed-moments.md#equation-quadratic-moment-tolerance-on-the-semigroup-three-different-cases) at growing budgets $K_j$ one may take $h_j=1/K_j$. For the curve argument in this paragraph $\nu$ is the pushed-forward curve law.

Allow $D,k$ to move, subject to

<a id="equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-2"></a>

$$
h{\cal B}_s(1+\log(1+D+k))\longrightarrow0 .
\tag{39.4.26}
$$

 At $s=1$ with the extra polynomial rate in [Proposition 39.4.3(ii)](#part-relaxed-moments-after-finite-rank-removal-uniform-costs-for-the-constrained-lift) this includes $\log\log(e^e+D+k)=o(h^{-1/(2+2\beta)})$. Without it, every $D+k\le\exp(h^{-p_0})$ with fixed $p_0>0$ is allowed at $s=1$.

For a probability $\mu$ let $X_\mu=\overline A^{L^2(\mu)}$ and $Z_\mu=\overline{\mathbb C[z]}^{L^2(\mu)}$. Define $J_B$ by the bilinear form $(u,v)\mapsto\int Buv\,d\mu$ on $X_\mu\times X_\mu$, using a conjugate Hilbert space on the input and the usual operator convention. Let $J_B^z$ denote restriction to $Z_\mu$ in the first variable. Write $a_{k+1}$ for the infimum of the norm restricted to closed subspaces of codimension at most $k$ in the input. With $r_*=\min(r,a)$, we have

<a id="equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-3"></a>

$$
\boxed{\quad
 b_k(B,\nu)\ge r_*-o(1),\qquad
 a_{k+1}(J_B^z)\ge r_*-o(1),\qquad
 a_{k+1}(J_B)\ge r_*/E-o(1).
 \quad}
\tag{39.4.27}
$$

 Both singular bounds hold for **every** $\mu\sim\nu$, with no tolerance required on $\mu$. They also hold when $\|\mu-\nu\|_{A^*}=o(1)$, meaning the norm of the difference on the uniform algebra unit ball. Thus they use no comparison of $L^2$ norms of arbitrary functions under a change of measure. With fixed strict slack below either threshold these imply at least $k+1$ singular directions. In particular at $s=1,\ r=1/2$ the thresholds are $1/2$ and $1$. For $r<a$ the first inequality gives $b_k=r+o(1)$ and equality up to $o(1)$ throughout [(39.4.21)](#equation-relaxed-moments-after-finite-rank-removal-a-larger-class-with-exactly-the-4).

For the first bound, a subsequence with $b_k\le t<r_*$ would give a fixed-slack uniform upper estimate strictly below $E$ by [Proposition 39.4.3(iii)](#part-relaxed-moments-after-finite-rank-removal-proof-of-the-error-formula) and [(39.4.26)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-2). This contradicts [(39.4.25)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value). The second bound for equivalent laws follows at once by pulling a codimension $k$ condition in $Z_\mu$ back to the polynomials in [(39.4.18)](#equation-relaxed-moments-after-finite-rank-removal-a-larger-class-with-exactly-the). We prove the stronger form and the last bound together.

First take $r<a$. Use the formulas of [Proposition 39.4.3(iii)](#part-relaxed-moments-after-finite-rank-removal-proof-of-the-error-formula) with **$t=r$**, and [(39.4.23)](#equation-relaxed-moments-after-finite-rank-removal-uniform-costs-for-the-constrained-lift-2) with any chosen $Y$. Here [(39.4.24)](#equation-relaxed-moments-after-finite-rank-removal-proof-of-the-error-formula) follows directly from the original tolerance on $\nu$ and the same supremum argument. Define

$$
U=y/A_0,\quad V=WU,\quad e=(1-da')A_0,\quad
       L=(H/s')U,\qquad V=B Q L .
$$

 We have

<a id="equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-4"></a>

$$
U=A_0^{-1}+dV,\qquad eU=1-FJ,\qquad
       J=G\frac{1-(1-da')/(1-dW)}{1-s'W} .
\tag{39.4.28}
$$

 The quotient again has a removable singularity. All $U,V,L$ are bounded by $1/r$ in uniform norm since $A_0(1-d)=A_0(1-a')+r$. For each fixed slack $\eta$, $h\|J\|_\infty\to0$ by [(39.4.26)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-2). Let $\eta\downarrow0$ sufficiently slowly to retain this estimate for every choice involved, since the bounds are uniform in $Y$. We obtain

<a id="equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-5"></a>

$$
\|U\|_{2,\nu}\to1,\qquad
 \|V\|_{2,\nu}\to1,\qquad
 V=g/r+o_{L^2(\nu)}(1),\qquad g=P_{\overline{zA}}1 .
\tag{39.4.29}
$$

 Indeed [(39.4.24)](#equation-relaxed-moments-after-finite-rank-removal-proof-of-the-error-formula), [(39.4.25)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value) and $e\to E>0$ give the first conclusion. For the rest, the normalized quadratic expansion gives

$$
1-\|U\|_2^2
 = \frac{2d}{A_0}\left(r-\Re\int V\,d\nu\right)
                      + d^2(1-\|V\|_2^2).
$$

 Both terms are nonnegative and $d$ has a positive limit. If $s>1$, $A_0$ stays bounded and this proves $\Re\int V\to r$. At $s=1$ this identity alone loses that conclusion. Instead $\|eU\|_\infty\le e/r=1+o(1)$, and asymptotic minimality gives

<a id="equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-6"></a>

$$
\int (1-eU)|U|^2\,d\nu\longrightarrow0 .
\tag{39.4.30}
$$

 For this, vary the residual $eU$ by any fixed complex multiple of $(1-eU)U$. These are still residuals at columns of cost $o(1/h)$ by [(39.4.28)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-4). Expansion of the squared norm, first with small positive and negative real multiples and then with imaginary multiples, proves [(39.4.30)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-6) by [(39.4.25)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value). The same reasoning gives [(39.4.30)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-6) at $s>1$. At $s=1$ it follows that $\int |1-eU|^2 |eU|^2\,d\nu=o(1)$ by expanding and using the uniform bound on $eU$. Thus $\int eU\,d\nu\to r^2$, since $\int |eU|( |1-eU| )d\nu=o(1)$ and $\int |eU|^2\to r^2$. Now $U-V=o(1)$ uniformly at $s=1$, giving $\int V\to r$. In both cases use $V\in zA$ and $\|g\|_2\le r$ to conclude [(39.4.29)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-5).

Fix one preliminary lift with no conditions and write $U_0$ for its $U$. For every other lift at the same parameters we have $U_0-U=o_{L^2(\nu)}(1)$ by [(39.4.29)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-5). Moreover

<a id="equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-7"></a>

$$
\int U_0 V\,d\nu
 =\int U V\bar g\,d\nu+o(1)
 =r\int U|U|^2\,d\nu+o(1)
 \longrightarrow r/E .
\tag{39.4.31}
$$

 Here $UV\in zA$, $|V|\le|U|$ with both norms tending to one, and the final equality uses [(39.4.30)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-6). This is the gain over the one-axis bound.

For the first-input condition on $J_B$ require $U_0 Q$ to lie in the prescribed subspace of $X_\mu$. These are at most $k$ complex linear equations on $Q$. Test the pairing with $U_0Q,L$. For $J_B^z$ require $Q$ in the input subspace and test with $Q,L$. The two analytic pairings transfer from $\nu$ by [(39.4.31)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-7) and [(39.4.29)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-5), since all factors are uniformly bounded. To control norms even for approximate equivalence, note the pointwise inequality

$$
|U|^2\le
           \frac{2\Re U/A_0-1/A_0^2}{1-d^2}.
$$

 This follows from $|U-1/A_0|\le d|U|$. The right side is a real part of an analytic function uniformly bounded for fixed $r>0$, since $A_0(1-d)\ge r$. Its integral on $\nu$ is at most one by $\Re\int V\le r$. The same reasoning applies to $U_0$. Hence $\|U_0 Q\|_{2,\mu},\|L\|_{2,\mu}\le1+o(1)$, as required.

If $r\ge a$, $E=1$. Use [(39.4.23)](#equation-relaxed-moments-after-finite-rank-removal-uniform-costs-for-the-constrained-lift-2) and $W=BQH/s'$ with slack decreasing slowly. Varying the trivial residual $1$ by fixed multiples of $1-s'W=FG$ at these budgets gives $\int W\,d\nu\to a$ by [(39.4.25)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value). Use $Q,H/s'$ as the two inputs for either bound, pulling the equations back to $Q$. This completes [(39.4.27)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-3).

<a id="part-relaxed-moments-after-finite-rank-removal-distance-and-distribution"></a>

#### (v) Distance and distribution

At $s=1,\ 0<r<1$, under [(39.4.25)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value)–[(39.4.26)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-2),

<a id="equation-relaxed-moments-after-finite-rank-removal-distance-and-distribution"></a>

$$
\begin{aligned}
 \inf_{\mathcal R_B(\theta)\le k}\|\nu-\theta\|_{A^*}
  &=\inf_{\mathcal R_B(\theta)\le k}\|\nu-\theta\|_{\rm TV}
      =r^2+o(1),\\
 \inf_{\mathcal R_B(\theta)\le k,\ \theta\ {\rm probability}}
             \|\nu-\theta\|_{A^*}
  &=\inf_{\mathcal R_B(\theta)\le k,\ \theta\ {\rm probability}}
             \|\nu-\theta\|_{\rm TV}=2r^2+o(1).
 \end{aligned}
\tag{39.4.32}
$$

 Total variation is the full mass norm. This extends the rank-zero high-frequency test in [(35.1.31)](singular-counts-and-inverse-moments.md#equation-ranks-in-narrow-singular-value-intervals-what-the-direct-test-forces-on-2), and the second-norm distance with the larger competitor class has already been given in [(39.4.21)](#equation-relaxed-moments-after-finite-rank-removal-a-larger-class-with-exactly-the-4), [(39.4.27)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-3).

Indeed take the left kernel of [(39.4.20)](#equation-relaxed-moments-after-finite-rank-removal-a-larger-class-with-exactly-the-3) for $Y$. The function $V=BQL$ of [Proposition 39.4.3(iv)](#part-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-bounds) annihilates $\theta$, and $\int V\,d\nu\to r$. Set $P=A_0(1-d)V=(1-d)W/(1-dW)$, of norm at most one. Its integral tends to $r^2$, and $\|2P-1\|_\infty\le1+2(1-d)/(1+d)$ by the image disk under this fractional map. Test with $P$, or with $2P-1$ for probabilities. For the upper estimates, [(39.4.29)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-5)–[(39.4.30)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-6) give $\|g-eU\|_2=o(1)$ and $\int |g||1-g|\,d\nu=o(1)$ by Cauchy–Schwarz. Thus $\int |g|\,d\nu\to r^2$, using $\big||g|-|g|^2\big|\le |g||1-g|$. Use $(1-\bar g)\nu$ for the first bound. The measure $|1-g|^2\nu$ annihilates $zA$, since $(1-g)zA\subset\overline{zA}$ in $L^2(\nu)$ and $1-g\perp\overline{zA}$. Its mass tends to $1-r^2$. Normalizing it costs $r^2+o(1)$ more after the original difference from $\nu$, whose variation is at most $r^2+o(1)$ by expanding $|g+(1-g)|^2$. This proves the second line.

A distribution check for $s>1,\ 0<r<a$ explains the examples below. Write

$$
A_*=\sqrt{(1-r^2)/(1-a^2)},\quad d_*=a-r/A_*,\quad c=rE .
$$

 Every $W$ selected as in [Proposition 39.4.3(iv)](#part-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-bounds) has limiting law on the circle

<a id="equation-relaxed-moments-after-finite-rank-removal-distance-and-distribution-2"></a>

$$
d\lambda(\xi)=(1-r^2)\frac{|1-d_*\xi|^2}{|1-a\xi|^2}\,dm(\xi)
    =\left(1-\frac ca+\frac ca P_a(\xi)\right)dm(\xi) ,
\tag{39.4.33}
$$

 where $P_a$ is the Poisson density. Indeed $U$ is bounded below in modulus, and [(39.4.29)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-5) gives $\int (1-|W|^2)d\nu=o(1)$. In any weak limit we therefore have $|W|=1$. For $m_j=\lim\int W^j\,d\nu$ along that subsequence, use $W^j\in zA$ at $j\ge1$ and $\bar g=r\bar W\bar U+o_{L^2}(1)$. This yields $m_1=r(A_*^{-1}+d_* r)=c$. For $j\ge1$,

$$
m_{j+1}-d_*m_j
  =\lim\int W^j(W-d_*)\,\bar g\,d\nu=(r/A_*)m_j.
$$

 Hence $m_j=c a^{j-1}$ for $j\ge1$. These moments and their conjugates determine the circle law. The two expressions in [(39.4.33)](#equation-relaxed-moments-after-finite-rank-removal-distance-and-distribution-2) agree by expansion, using $a-c=(1-r^2)d_*$. This is a statement about an analytic phase, with no independence hypothesis on the coordinates.

<a id="part-relaxed-moments-after-finite-rank-removal-sharp-tests-on-actual-laws"></a>

#### (vi) Sharp tests on actual laws

Use any **model parameters** $0<r<a<1$ in [(39.4.33)](#equation-relaxed-moments-after-finite-rank-removal-distance-and-distribution-2), with $E=\sqrt{(1-r^2)(1-a^2)}+ra$. They do not assert a value for any corona constant. For $M\ge D$ put

$$
t=(zw)^M,\qquad O(t)=\sqrt{1-r^2}\,\frac{1-d_*t}{1-at},\qquad
                      d\nu_M=|O(t)|^2 dm_2 .
$$

 Use either $B=z^D$ or $B=(zw)^D$ in the following law computations, independently of the earlier lift hypotheses. We have

<a id="equation-relaxed-moments-after-finite-rank-removal-sharp-tests-on-actual-laws"></a>

$$
\begin{aligned}
 &\|P_{\overline{zA}}1\|_{2,\nu_M}=r,\qquad
   r\left(1-\frac{k}{M-D+1}\right)\le b_k(B,\nu_M)\le r ,\\
 &a_{k+1}(J_B^z)=r,\qquad
   a_{k+1}(J_B)=r/E \qquad(0\le k<M-D+1),
 \end{aligned}
\tag{39.4.34}
$$

 with the two Hilbert forms taken for $\nu_M$. In particular, an argument using just large values of these counts and of $b_k$ cannot rule out saturation. At $a\uparrow1$ the thresholds converge to $r,1$.

For the first equality take $g=r t/[A_*(1-d_*t)]$. Its squared norm is $r^2$ by cancellation in the density. It belongs to $zA$, and $\int z^i w^j(1-\bar g)d\nu_M=0$ for $i\ge1,\ j\ge0$. Both terms vanish unless $i=j=M n$. For $n\ge1$ the first integral is $ca^{n-1}$, and the second is

$$
\frac{r(1-r^2)}{A_*}\,\frac{1-d_*a}{1-a^2}a^{n-1}
             = ca^{n-1}.
$$

 This proves the projection formula.

For the Hilbert bounds, multiplication by $O(t)$ is unitary from $X_{\nu_M}$ onto the ordinary Hardy space on the bidisk. Its inverse is multiplication by $1/O(t)$, bounded for each fixed pair of model parameters. In the new variables the pairing is $\int B f g\,\overline{O(t)}/O(t)\,dm_2$. For $n\ge1$ the integral of $t^n$ against this symbol is $ca^{n-1}/O(a)^2$, by integrating $t^n/O(t)^2$ against $\nu_M$ and using [(39.4.33)](#equation-relaxed-moments-after-finite-rank-removal-distance-and-distribution-2). All other analytic monomials of strictly positive total degree have zero integral except these powers.

Decompose each Hardy input as an orthogonal sum of $z^{p_1}w^{p_2} f_p(t)$ with $p\in\mathbb N_0^2,\ \min(p_1,p_2)<M$. This is just the unique monomial decomposition, and its squared norm is $\sum_p\|f_p\|_{H^2(\mathbb D)}^2$. If $b$ is the exponent pair of $B$, an interaction requires $b+p+q=(\ell M,\ell M)$ with $\ell\ge1$. This is a partial matching, since two matching indices on one side would differ by a multiple of $(M,M)$. A matched pair contributes

$$
\frac{ca^{\ell-1}}{O(a)^2}\, f_p(a)g_q(a).
$$

 The formula follows first for polynomials, then by continuity. Cauchy–Schwarz and the norm $1/\sqrt{1-a^2}$ of disk evaluation bound the full form by $c/[O(a)^2(1-a^2)]=r/E$. The $M-D+1$ indices $p=(i,0)$, $0\le i\le M-D$, each have a partner $q=(M-D-i,M-b_2)$ with $\ell=1$. Take normalized evaluation kernels on these matched indices. The resulting diagonal pairing proves the matching lower bound up to the stated dimension.

For the first input restricted to $Z_{\nu_M}$, the marginal of $z$ is Haar. Its basis vector $z^i$ gives the profile $O(t)$ at $p=(i,0)$ after the unitary map. Thus that input evaluation costs $O(a)$ in place of $1/\sqrt{1-a^2}$, and the bound becomes $c/(O(a)\sqrt{1-a^2})=r$. The same matching attains it. This proves both Hilbert statements.

To check the stronger norm in [(39.4.18)](#equation-relaxed-moments-after-finite-rank-removal-a-larger-class-with-exactly-the), fix any $Y$ and take the polynomials of the sphere construction in [Proposition 39.4.3(ii)](#part-relaxed-moments-after-finite-rank-removal-uniform-costs-for-the-constrained-lift) converging in Haar second norm to a Blaschke product of degree $\le k$. This convergence follows from boundedness and pointwise convergence off the finite exceptional set. For one such $Q(z)=\sum_i q_i z^i$, write $l=M-D+1$ and

$$
R=z^{M-D}w^{M-b_2}
           \sum_{i=0}^{l-1}(1-i/l)\bar q_i z^{-i},\qquad
                     H=\frac{R}{A_*(1-d_*t)} .
$$

 The Fejér average ensures $\|R\|_\infty\le1$ and the shift makes it analytic. All $\mu\sim\nu_M$ have the same circle law for $t$ by analytic moments, so $N_{\nu_M}(H)\le1$ by [(39.4.33)](#equation-relaxed-moments-after-finite-rank-removal-distance-and-distribution-2). Integrating first in the $z$-angle at fixed $t$, which is Haar by the change of variables $z,zw$ and the density, gives

$$
\int BQH\,d\nu_M=r\sum_{i=0}^{l-1}(1-i/l)|q_i|^2 .
$$

 Here $\int t/[A_*(1-d_*t)]\,d\nu_M=r$ by the moments. For Blaschke coefficients $q_i^0$, $\sum |q_i^0|^2=1$ and $\sum i |q_i^0|^2\le k$, since this last sum is the circle integral of $zQ_0'\bar Q_0$, the winding number. Passing to that limit gives the lower bound in [(39.4.34)](#equation-relaxed-moments-after-finite-rank-removal-sharp-tests-on-actual-laws).

<a id="part-relaxed-moments-after-finite-rank-removal-smoothing-and-scope"></a>

#### (vii) Smoothing and scope

The tests can be made admissible for the simultaneous degree, envelope and moment requirements on the direct curves. First fix $a,r,M,D,k$, then take a Fejér mean in the $t$-angle of $|O(t)|^2$. Write $\rho$ for the resulting density on the torus. This is an average of rotations in $z$, so the tolerance $r$ persists by Cauchy–Schwarz in the averaging probability. On the curve, $t$ becomes the $(2N+1)M$-th power of the disk variable. Before smoothing the same formula for $g$ gives the projection onto the closure of the positive disk powers, by the calculation of the moments in [Proposition 39.4.3(vi)](#part-relaxed-moments-after-finite-rank-removal-sharp-tests-on-actual-laws) with $Mn$ replaced by $(2N+1)Mn$. Rotations in the phase are realized by circle rotations of that disk variable. The averaged law therefore has tolerance at most $r$ even on the entire positive disk ideal, in particular on $t_{\rm curve}^N A_{\Gamma_N}$.

For fixed parameters the smoothed density differs from $|O|^2$ by arbitrarily little in **relative uniform norm**, by strict positivity and uniform Fejér convergence. This changes both torus approximation numbers in [(39.4.34)](#equation-relaxed-moments-after-finite-rank-removal-sharp-tests-on-actual-laws) by arbitrarily little. Indeed the Hilbert norms are then within factors $(1\pm\epsilon)^{1/2}$, the underlying closed subspaces as sets are the same, and the bilinear difference is at most $\epsilon$ times the product of the old norms. The lower bound on $b_k$ also survives with arbitrarily small loss. The particular $H$ used there still has $N_{\rho\,dm_2}(H)\le(1+\epsilon)^{1/2}$ by its scalar majorant and the fixed phase distribution for all equivalent laws. Its pairing loses at most $\epsilon$ by Cauchy–Schwarz with the old law. Rescale this one test. We have made no continuity assertion for the entire infimum in [(39.4.18)](#equation-relaxed-moments-after-finite-rank-removal-a-larger-class-with-exactly-the).

After this smoothing, choose $N$ sufficiently large to have both degrees $<N$ and $\le N^{1/4}$, and $N^{-1/4}\le\rho\le N^{1/4}$. The pushed-forward curve and torus polynomial probability then agree on analytic moments, so the same $b_k$ bound holds there. One can take $M-D+1\to\infty,\ k=o(M-D+1)$, with $a\uparrow1$ for the limiting thresholds, always choosing the smoothing accuracy after these parameters and $N$ last.

These are laws with large counts and large distance from the rank-restricted class, even though the $z$-marginal on the torus is Haar. They can be paired, for example, with the constant row $(1,0,\ldots,0)$, which has zero optimal error already at budget one. They do not realize [(39.4.25)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value). Thus excluding low rank is insufficient on its own to prove a strict gain below $1/4$. One possibility is to use the simultaneous constrained phase approximation [(39.4.29)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-5) and the parent identity [(39.4.28)](#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-4) to rule out a law whose dominant singular directions admit the explicit matching structure of [Proposition 39.4.3(vi)](#part-relaxed-moments-after-finite-rank-removal-sharp-tests-on-actual-laws). No such exclusion, or uniform upper bound for all parents and all laws, is proved here.

<a id="section-rectangular-costs-and-conditional-information"></a>

## 39.5. Rectangular costs and conditional information

For two prescribed marginals, [Theorem 39.5.1](#theorem-exact-exponential-estimates-using-a-prescribed-marginal) gives one exact algebra inverse with exponential integrability in either variable uniformly in the other. The column can depend on the marginals. In [Theorem 39.5.3](#theorem-balanced-rectangular-costs-on-one-fixed-probability) both residuals are charged to one fixed probability. This permits the use of a single table of conditional mutual informations across a partition.

<a id="theorem-exact-exponential-estimates-using-a-prescribed-marginal"></a>

### Theorem 39.5.1. Exact exponential estimates using a prescribed marginal

Fix any finite row length. We construct a single exact algebra inverse with exponential integrability in a prescribed marginal, uniformly in the other variable. The estimate also holds simultaneously with the two variables reversed and a second prescribed marginal. We then obtain a necessary entropy bound on relative norming laws. The projection estimate below also applies to the finite mixed polynomials of [Proposition 31.3.5](cyclic-jets-and-extremal-polynomials.md#proposition-a-common-mixed-fourier-field-for-all-finite-rectangles-and).

<a id="part-exact-exponential-estimates-using-a-prescribed-statements"></a>

#### (i) Statements

Use the bidisk algebra $A$, $F\in A^{1\times m}$, $\delta\le|F|\le1$ on the closed bidisk and normalized Haar measures. There are $c,C>0$ depending only on $m,\delta$ such that for **any** probabilities $\rho,\lambda$ on the two circles there is one $G\in A^m$ with

<a id="equation-exact-exponential-estimates-using-a-prescribed-marginal-statements"></a>

$$
\begin{gathered}
 FG=1,\qquad
 \sup_{w\in\overline{\mathbb D}}\int \exp(c|G(z,w)|)\,d\rho(z)
 +\sup_{z\in\overline{\mathbb D}}\int \exp(c|G(z,w)|)\,d\lambda(w)
 \le C .
 \end{gathered}
\tag{39.5.1}
$$

 Compare [(24.5.38)](ordered-paths-and-singular-tests.md#equation-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure), which has an ambient norm budget and exponentially small residual. Here the identity is exact and we have no ambient norm budget. The choice of $G$ can depend on both probabilities.

For a torus probability $\sigma$ write $I_\sigma(Z;W)=D(\sigma\Vert\sigma_Z\otimes\sigma_W)$, using relative entropy with natural logarithms, $+\infty$ in the absence of absolute continuity. We have

<a id="equation-exact-exponential-estimates-using-a-prescribed-marginal-statements-2"></a>

$$
\inf_{FG=1}\int |G|\,d\sigma\le C(1+I_\sigma(Z;W)).
\tag{39.5.2}
$$

 In particular any law with $\left|\int FJ\,d\sigma\right|\le h\int|J|\,d\sigma$ for every algebra column $J$ has $I_\sigma(Z;W)\ge c/h-C$. This includes the laws of [(31.3.28)](cyclic-jets-and-extremal-polynomials.md#equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of) and in particular [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects) at $h=1/C_F$.

<a id="part-exact-exponential-estimates-using-a-prescribed-circle-lemma"></a>

#### (ii) Circle lemma

Let $p>0$ be any continuous probability density on the circle. There is a positive continuous $a\ge\sqrt p$ such that

<a id="equation-exact-exponential-estimates-using-a-prescribed-marginal-circle-lemma"></a>

$$
\|a\|_2\le C,\qquad
 \left(\mathop{\rlap{\kern0.15em-}\int}\nolimits_I a^{4/3}\right)^{3/4}\le C\inf_I a
                       \quad\text{for every arc }I .
\tag{39.5.3}
$$

 Indeed let $M$ be the uncentered arc maximal operator and $K\ge1$ an $L^{3/2}$ bound. Set $a^{4/3}=\sum_{j\ge0}(2K)^{-j}M^j(p^{2/3})$. The series converges uniformly since $M$ preserves the supremum bound, and $M$ preserves continuity by translation. Its $L^{3/2}$ norm is at most 2 and $M(a^{4/3})\le 2K a^{4/3}$. The maximal bounds here and below follow, for instance, by covering a compact subset of a strict level set by finitely many averaging arcs, greedily retaining longest disjoint arcs whose triples cover the subset. This gives the weak first-norm estimate. At height $t$ apply it only to the part with $|f|>t/2$, and integrate $r t^{r-1}$ to get the strong $L^r$ estimate for $r>1$.

For any measurable scalar $f$ with $|f|\le a$, let $H=P_{<0}f$, the strictly negative Fourier projection. Then

<a id="equation-exact-exponential-estimates-using-a-prescribed-marginal-circle-lemma-2"></a>

$$
\int a^2\exp(c|H|/a)\,dm\le C.
\tag{39.5.4}
$$

 Constants in this section are absolute. With $H_I$ denoting the mean on $I$, we first check

<a id="equation-exact-exponential-estimates-using-a-prescribed-marginal-circle-lemma-3"></a>

$$
H_{\mathbb T}=0,\quad \|H\|_2\le C,\quad
       \mathop{\rlap{\kern0.15em-}\int}\nolimits_I |H-H_I|\le C_0\inf_I a.
\tag{39.5.5}
$$

 For the last claim split $f$ on $3I$ and its complement. The projection is bounded in $L^{4/3}$ by duality from the elementary fourth-norm calculation of [Proposition 24.5.5(i)](ordered-paths-and-singular-tests.md#part-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure-on-one-axis). Thus the average absolute value of the local projection on $I$ is at most $C(\mathop{\rlap{\kern0.15em-}\int}\nolimits_{3I} a^{4/3})^{3/4}$. For the other part the difference of kernel values at any two points of $I$ is bounded by $C|I|/\operatorname{dist}(\cdot,I)^2$, by differentiating the geometric series kernel away from its pole, or first its Abel sums. Sum on doubled arcs to bound its oscillation by $C\sum_{j\ge1}2^{-j}\mathop{\rlap{\kern0.15em-}\int}\nolimits_{2^{j+1}I} a$. Enlargements stop at the whole circle. Both bounds give [(39.5.5)](#equation-exact-exponential-estimates-using-a-prescribed-marginal-circle-lemma-3) by [(39.5.3)](#equation-exact-exponential-estimates-using-a-prescribed-marginal-circle-lemma).

Here are details of the weighted tail implication. Put $E_k=\{2^{k-1}<a\le2^k\}$ for integers $k$. Work on a dyadic subdivision of the circle. For each $k$ stop first when $|H_I|>2^k$, retaining only intervals meeting $E_k$. The sum of their lengths is at most $m\{MH>2^k\}$. The root has mean zero. Every parent of a retained interval has mean oscillation at most $C_0 2^k$, so an overshoot costs at most $2C_0 2^k$. From each retained $I$ stop on first descendants $J$ with $|H_J-H_I|>A_0 2^k$, where $A_0\ge2C_0+1$, again retaining only those meeting $E_k$. Their total length is at most $|I|/2$ by [(39.5.5)](#equation-exact-exponential-estimates-using-a-prescribed-marginal-circle-lemma-3) and the same overshoot bound holds. Iteration and dyadic differentiation give, for $t$ above an absolute threshold,

$$
m(E_k\cap\{|H|/a>t\})\le C e^{-ct} m\{MH>2^k\}.
$$

 Indeed, outside generation $j+1$ the size on that level is at most $(1+2C_0+j(A_0+2C_0))2^k$ almost everywhere. Use $\sum_k2^{2k}m\{MH>2^k\}\le C\|MH\|_2^2\le C$ to obtain an exponential tail with weight $a^2$. Integration at a smaller exponent proves [(39.5.4)](#equation-exact-exponential-estimates-using-a-prescribed-marginal-circle-lemma-2). The argument works for any fixed finite-dimensional vector by testing components, with constants allowed to depend on dimension.

Choose an analytic invertible disk algebra function $D$ with $a/2\le|D|\le2a$ on the circle. Approximate $\log a$ uniformly by a real trigonometric polynomial and exponentiate an analytic polynomial with that real part. Thus for any field $b$ with $|b|\le C_1$, uniformly in that choice,

<a id="equation-exact-exponential-estimates-using-a-prescribed-marginal-circle-lemma-4"></a>

$$
\int p\exp\big(c|D^{-1}P_{<0}(Db)|\big)\,dm
                           \le C.
\tag{39.5.6}
$$

 Here $c,C$ may depend on $C_1$ and dimension. Neither the minimum of $p$ nor its maximum enters.

<a id="part-exact-exponential-estimates-using-a-prescribed-division-and-passage-to-the-algebra"></a>

#### (iii) Division and passage to the algebra

Use the fields of [Lemma 22.1.3](fourier-projections-and-rectangles.md#lemma-two-one-variable-inverses), [(22.1.5)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses) as in [Proposition 31.3.5(ii)](cyclic-jets-and-extremal-polynomials.md#part-a-common-mixed-fourier-field-for-boundary-construction). Thus $FH_z=FH_w=1,\ H_w-H_z=dB,\ d=\iota_F$, both columns are analytic in the named variable, and the bounded $B$ has no strictly negative-negative spectrum. For $D$ of [Theorem 39.5.1(ii)](#part-exact-exponential-estimates-using-a-prescribed-circle-lemma) in the first variable use

<a id="equation-exact-exponential-estimates-using-a-prescribed-marginal-division-and-passage-to-the-algebra"></a>

$$
J=H_w-d D^{-1}P^z_{<0}(DB)
       =H_z+d D^{-1}P^z_{\ge0}(DB).
\tag{39.5.7}
$$

 The negative first modes of $DB$ have nonnegative second modes. The first expression is analytic in $w$, the second in $z$. We get $J\in H^2(dm_2)^m,\ FJ=1$ and

$$
\int \exp(c|J(z,w)|)p(z)\,dm(z)\le C
                         \quad\text{for almost every }w
$$

 by [(39.5.6)](#equation-exact-exponential-estimates-using-a-prescribed-marginal-circle-lemma-4). All constants here are independent of $p$.

Now prescribe the probability $\rho$, fix a radius $0<r<1$, and use $p=P_r*\rho$ in this construction. Write $J_r(z,w)=J(rz,rw)$ for the dilation of the resulting analytic column. By convexity and the product Poisson kernels, for every $|w|\le1$

$$
\int \exp(c|J_r(z,w)|)\,d\rho(z)\le C .
$$

 Dilation in $z$ generates exactly $p\,dm$. Dilation in $w$ averages the almost-everywhere bound. With a fixed individual algebra inverse $J_*$ put

$$
G=J_r+J_*(F_r-F)J_r .
$$

 Then $FG=F_rJ_r=1$, $G\in A^m$ and $|G|\le2|J_r|$ for a sufficiently large radius, by uniform convergence $F_r\to F$ for this row. This proves the first sectional assertion alone.

For simultaneity, separate on the disjoint union of two copies of the circle the convex upper set of continuous majorants of the two sectional integrals in [(39.5.1)](#equation-exact-exponential-estimates-using-a-prescribed-marginal-statements), over all exact inverses, from the open set of functions everywhere less than $C'$. Convexity follows from convexity of the exponential of the norm. If disjoint, separation gives a positive probability on the union for which every inverse has averaged cost at least $C'$. The resulting torus test is of the form

$$
\sigma=t\rho\otimes\lambda'+(1-t)\rho'\otimes\lambda
              \le 2 (t\rho+(1-t)\rho')\otimes
                                      ((\lambda+\lambda')/2)
$$

 for circle probabilities $\rho',\lambda'$. Apply the first assertion with first marginal $t\rho+(1-t)\rho'$. This contradicts the bound for $C'>2C$. Extend the circle estimates to the disks by subharmonicity. Finally Jensen applied under $\sigma$ to the logarithm of $\exp(c|G|)/(d\sigma/d\tau)$, with $\tau=\sigma_Z\otimes\sigma_W$, gives $c\int|G|\,d\sigma\le I_\sigma(Z;W)+\log\int\exp(c|G|)\,d\tau$ at finite entropy. This proves [(39.5.2)](#equation-exact-exponential-estimates-using-a-prescribed-marginal-statements-2).

<a id="part-exact-exponential-estimates-using-a-prescribed-checks-and-limit-of-this-test"></a>

#### (iv) Checks and limit of this test

At a product law the entropy is zero, including two singular marginals. For a mixture of $q$ products it is at most $\log q$ by adjoining the mixture label and conditional independence. More directly, the first assertion with first marginal the weighted mixture controls the exponential integral on that mixture by $Cq$, since each component with its own weight is dominated by a product using this common first marginal. For a nonatomic graph law the entropy may be infinite even when disk methods give cheap division.

The first missing inference is a restriction on dependence in the specific frequency scales where the row is hard. To test this, use [(39.5.6)](#equation-exact-exponential-estimates-using-a-prescribed-marginal-circle-lemma-4) directly on $Q-Q'$ from [(31.3.36)](cyclic-jets-and-extremal-polynomials.md#equation-a-common-mixed-fourier-field-for-all-statement). The analytic correction for each local product can be different, since [(31.3.39)](cyclic-jets-and-extremal-polynomials.md#equation-a-common-mixed-fourier-field-for-all-statement-4) annihilates a shifted algebra. Smooth at the two upper endpoints and localize at the lower endpoints before using entropy.

<a id="proposition-local-exponential-corrections-and-information-inside-a-rectangle"></a>

### Proposition 39.5.2. Local exponential corrections and information inside a rectangle

The entropy in [Theorem 39.5.1](#theorem-exact-exponential-estimates-using-a-prescribed-marginal) can be counted only between the two ends of each interval in a finite rectangular test. We give a single correction which works on **every** coarse cell, with a separate prescribed distribution in each such cell. It also controls the supremum over each fine cell. The correction is a trigonometric polynomial, so no absolute continuity assumption on the testing law is needed.

<a id="part-local-exponential-corrections-and-information-inside-formulation"></a>

#### (i) Formulation

Use the finite endpoints of [Proposition 31.3.5](cyclic-jets-and-extremal-polynomials.md#proposition-a-common-mixed-fourier-field-for-all-finite-rectangles-and), $0\le a<b<\infty,\ 0\le c<e<\infty$ integers. Use the following numbers of cells on the first and second circles, respectively:

$$
L=2^{\lfloor\log_2(a+1)\rfloor},\quad B_0=2^{\lceil\log_2 b\rceil},
 \qquad K=2^{\lfloor\log_2(c+1)\rfloor},\quad E_0=2^{\lceil\log_2 e\rceil}.
$$

 Use equal nested cells with arbitrary common origin on each circle, half open for probabilities. Write $u,v$ for the coarse cells at $L,K$, and $x,y$ for the fine cells at $B_0,E_0$. For a continuous field $T$ write $|T|_{xy}=\sup_{\bar x\times\bar y}|T|$.

Let $Q,Q'$ be the polynomials of [(31.3.36)](cyclic-jets-and-extremal-polynomials.md#equation-a-common-mixed-fourier-field-for-all-statement). We only need that their bidegrees are at most $8b,8e$, $Q$ is analytic in $w$, $Q'$ is analytic in $z$, and $\|Q-Q'\|_\infty\le C_0$. The following estimate works for any such pair in a fixed finite-dimensional space. The constants depend only on dimension, $C_0$, and the fixed cutoff.

For **each** coarse pair $(u,v)$ prescribe probabilities $\rho_{uv}$ on the $x\subset u$, and $\lambda_{uv}$ on the $y\subset v$. There exists a common polynomial $W$ of bidegrees at most $16b,16e$ with both indices bounded below by $-a,-c$, respectively, such that

<a id="equation-local-exponential-corrections-and-information-inside-a-formulation"></a>

$$
\begin{aligned}
  \sup_{u,v}\sup_{y\subset v}
       \sum_{x\subset u}\rho_{uv}(x)\exp(c_0|Q-W|_{xy})&\le C,\\
  \sup_{u,v}\sup_{x\subset u}
       \sum_{y\subset v}\lambda_{uv}(y)\exp(c_0|Q-W|_{xy})&\le C .
 \end{aligned}
\tag{39.5.8}
$$

 In particular $W\in z^{-a}w^{-c}A_2$ for the bivectors in [(31.3.36)](cyclic-jets-and-extremal-polynomials.md#equation-a-common-mixed-fourier-field-for-all-statement).

For any probability $\mu$ write $U,V,X,Y$ for the four cell indices and set

$$
\mathcal I_\mu[a,b;c,e]=I_\mu(X;Y\mid U,V).
$$

 This is the average of the finite relative entropies of the conditional joint fine-cell laws against the products of their conditional marginals. Then

<a id="equation-local-exponential-corrections-and-information-inside-a-formulation-2"></a>

$$
\begin{gathered}
 \inf_{W\in z^{-a}w^{-c} A_2}\int |Q-W|\,d\mu
                    \le C(1+\mathcal I_\mu[a,b;c,e]),
\end{gathered}
\tag{39.5.9}
$$

<a id="equation-local-exponential-corrections-and-information-inside-a-formulation-3"></a>

$$
\begin{gathered}
 \boxed{\quad \mathcal I_\mu[a,b;c,e]\ \ge\
                    c_1/h-C(1+\kappa)\quad\text{under (31.3.28)} .\quad}
 \end{gathered}
\tag{39.5.10}
$$

 Here constants for the row may depend also on $m,\delta$. By entropy of a finite set the left side of [(39.5.10)](#equation-local-exponential-corrections-and-information-inside-a-formulation-3) is at most $\log\min(B_0/L,E_0/K)$. The estimate distinguishes dependence between the two fresh groups of digits from dependence already visible at the two lower endpoints.

<a id="part-local-exponential-corrections-and-information-inside-localization-and-construction"></a>

#### (ii) Localization and construction

It suffices first to get just the first line of [(39.5.8)](#equation-local-exponential-corrections-and-information-inside-a-formulation). All distances on circles are in turns. For a coarse grid with $L$ cells, at the centers $\zeta_i$, take

$$
p_i(z)=\left|\frac1L\sum_{k=0}^{L-1}(z/\zeta_i)^k\right|^2 .
$$

 They sum to one by root averaging, have degrees at most $a$, and are bounded by $C(1+L\,\operatorname{dist}(z,\zeta_i))^{-2}$. Write $q_j$ for the analogous second partition. Compare the higher power used in [(11.6.2)](semigroup-curves-and-concentrated-measures.md#equation-local-product-measures-and-exact-weighted-division-analytic-analysis-and-synthesis-factors).

For each fine first cell $x$, let $P_x$ be the Poisson kernel with center direction its midpoint and radius $1-1/b$, and likewise $P_y$ at radius $1-1/e$. Use the conventions at $b=1$ or $e=1$, giving the constant 1. With $d(i,u)=1+$ circular index distance, we have

<a id="equation-local-exponential-corrections-and-information-inside-a-localization-and-construction"></a>

$$
\int P_x p_i\,dm\le C d(i,u)^{-2}\quad(x\subset u),
 \qquad \int P_y q_j\,dm\le C d(j,v)^{-2}\quad(y\subset v).
\tag{39.5.11}
$$

 For bounded index distance use the unit mass. Otherwise the center separation is comparable to $d(i,u)/L$. Within half the separation of the Poisson center use the decay of $p_i$. Outside use $P_x\le C L^2/(b\,d(i,u)^2)$ and $\int p_i=1/L,\ L\le b$. This proves the first bound and the other is identical.

For the smooth multiplier $S=S^z_{8b} S^w_{8e}$ of [Lemma 31.3.3](cyclic-jets-and-extremal-polynomials.md#lemma-free-jet-costs-as-distances-of-frequency-bands-of-one), its kernel at any point of $\bar x\times\bar y$ is bounded in absolute value by $C_* P_x P_y$ as a function of the integration variables. Indeed the first kernel is at most $Cb/(1+b\,\operatorname{dist})^2$ by the trivial sum and two finite differences, and the center changes by at most $1/b$. The Poisson kernel has the matching two-sided estimate. The same applies to the other factor. Also $SQ=Q$.

For each $i,j$ form a strictly positive continuous first density

$$
f_{ij}=\sum_{u,v} r_{ij,uv} f_{uv}^*,\qquad
  f_{uv}^*=\sum_{x\subset u}\rho_{uv}(x)P_x,\qquad
  r_{ij,uv}=\frac{d(i,u)^{-2}d(j,v)^{-2}}
                  {\sum_{u',v'}d(i,u')^{-2}d(j,v')^{-2}} .
$$

 The denominator lies between 1 and an absolute constant. For $D$ chosen by [Theorem 39.5.1(ii)](#part-exact-exponential-estimates-using-a-prescribed-circle-lemma) using $f_{ij}$, let

<a id="equation-local-exponential-corrections-and-information-inside-a-localization-and-construction-2"></a>

$$
W_{ij}=D^{-1}P_{\ge0}^z(DQ),\qquad
 Q-W_{ij}=D^{-1}P_{<0}^z(D(Q-Q')) .
\tag{39.5.12}
$$

 In the second identity $Q'$ has nonnegative first frequencies. In the first formula $W_{ij}$ belongs to the bidisk algebra because $Q$ is analytic in $w$, and the part removed from $DQ$ has finitely many first frequencies. By [(39.5.6)](#equation-exact-exponential-estimates-using-a-prescribed-marginal-circle-lemma-4)

$$
\int f_{uv}^*(z)\exp(c_2|Q-W_{ij}|(z,w))\,dm(z)
                         \le C/r_{ij,uv}\quad\text{for every }w .
$$

 Now take

$$
W=S\sum_{i,j}p_i q_j W_{ij} .
$$

 This is a polynomial with the claimed lower and upper frequency bounds. Using $SQ=Q$, positivity of the partitions and the absolute kernel estimate, Jensen gives

$$
\exp(c_0|Q-W|_{xy})
       \le\sum_{i,j}\int P_x P_y p_i q_j
                    \exp(\theta c_2 |Q-W_{ij}|)\,dm_2
$$

 when $c_0=\theta c_2/C_*$. The estimate is uniform over points in the closed cell before taking its supremum. Take $\theta=1/8$. Averaging in $x$ with $\rho_{uv}$ replaces $P_x$ by $f_{uv}^*$. At each $w$, Hölder with $p_i\le1$, [(39.5.11)](#equation-local-exponential-corrections-and-information-inside-a-localization-and-construction) and [(39.5.12)](#equation-local-exponential-corrections-and-information-inside-a-localization-and-construction-2) bounds the first integration in the term $i,j$ by

$$
C d(i,u)^{-2(1-\theta)} r_{ij,uv}^{-\theta}.
$$

 The second integration supplies $C d(j,v)^{-2}$. The double sum is bounded uniformly since the powers of $d(i,u),d(j,v)$ are $-2+4\theta,-2+2\theta$, both strictly below $-1$. This proves the first line of [(39.5.8)](#equation-local-exponential-corrections-and-information-inside-a-formulation).

<a id="part-local-exponential-corrections-and-information-inside-simultaneity-entropy-and-checks"></a>

#### (iii) Simultaneity, entropy, and checks

For the two lines together, use finite convex separation as in [Theorem 39.5.1(iii)](#part-exact-exponential-estimates-using-a-prescribed-division-and-passage-to-the-algebra). Every weighted average of the proposed constraints, with nonnegative weights summing to 1, is integration of $\exp(c_0|Q-W|_{xy})$ against a probability on the fine pairs. Conditional on any coarse pair of positive mass this law is

$$
t_{uv}\rho_{uv}\otimes\lambda'_{uv}
         +(1-t_{uv})\rho'_{uv}\otimes\lambda_{uv},
$$

 where the primed probabilities and $t_{uv}$ can depend on the weights. Apply the first line with first probabilities $t_{uv}\rho_{uv}+(1-t_{uv})\rho'_{uv}$ to get an average at most $2C$, using the two second probabilities separately. The supremum of a norm is convex, hence so is each constraint. Separating the convex upper set from the open box with all coordinates less than $3C$ would violate this averaged bound.

For [(39.5.9)](#equation-local-exponential-corrections-and-information-inside-a-formulation-2) prescribe the two conditional marginals of $\mu$ at each coarse pair, arbitrarily filling empty pairs. The conditional product average of the exponential is bounded by [(39.5.8)](#equation-local-exponential-corrections-and-information-inside-a-formulation). Jensen with the finite likelihood ratio, as in [(39.5.2)](#equation-exact-exponential-estimates-using-a-prescribed-marginal-statements-2), gives the bound $c_0^{-1}(\log C+I(X;Y\mid U=u,V=v))$ for the conditional expectation of $|Q-W|_{XY}$. Average over the coarse pairs. In [(31.3.37)](cyclic-jets-and-extremal-polynomials.md#equation-a-common-mixed-fourier-field-for-all-statement-2) take $v=1$ and this one $W$, and use $\|d\|\le1$ pointwise to get [(39.5.10)](#equation-local-exponential-corrections-and-information-inside-a-formulation-3). Thus neither [(31.3.39)](cyclic-jets-and-extremal-polynomials.md#equation-a-common-mixed-fourier-field-for-all-statement-4) nor smoothing the law of the row equation is required.

As a check, arbitrary dependence **inside** each fine pair, including deterministic graphs there, has no effect on the estimate. If the fine indices are conditionally independent given the two coarse indices, the cost in [(39.5.9)](#equation-local-exponential-corrections-and-information-inside-a-formulation-2) stays bounded even when the coarse indices are identical and have unbounded entropy. In particular the lower test needs substantial dependence within both specified ranges. For one fixed law the sum of the block informations on separated rectangles can be compared to total information. The current difficulty is that [Proposition 31.3.6](cyclic-jets-and-extremal-polynomials.md#proposition-separated-rectangles-with-common-lower-tests-in-both-directions) supplies different laws. One possibility is to track the change of density in the minimization of [Theorem 31.3.1](cyclic-jets-and-extremal-polynomials.md#theorem-splitting-a-hard-interval-into-two-on-the-same-parent) and compare the entire list to the original norming law.

<a id="theorem-balanced-rectangular-costs-on-one-fixed-probability"></a>

### Theorem 39.5.3. Balanced rectangular costs on one fixed probability (conditional)

We can keep one original probability, with no tilting at any step. Instead of propagating the relative test [(31.3.28)](cyclic-jets-and-extremal-polynomials.md#equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of), we charge the two residuals in the primal problem throughout. This gives a partition of one finite table of conditional mutual informations. At $S_z\le1$ the factor lost per split can be made arbitrarily close to $2^{1/p}$ in the $p$-th norm.

<a id="part-balanced-rectangular-costs-on-one-fixed-costs-and-the-split"></a>

#### (i) Costs and the split

Fix the row class $m,\delta$, put $s=S_z(m,\delta)$, use $1\le p\le\infty$, and write $p'$ for the conjugate exponent. Fix an arbitrary torus probability $\sigma$. At finite endpoints $0\le a\le b,\ 0\le c\le e$ put

<a id="equation-balanced-rectangular-costs-on-one-fixed-probability-costs-and-the-split"></a>

$$
K_p(a,b;c,e)=\inf_{z^a w^c=FJ+z^bU+w^eV}
          \big\|\, |J|+\kappa|U|+\kappa |V|\,\big\|_{L^p(\sigma)}.
\tag{39.5.13}
$$

 Use algebra inputs and a common $\kappa\ge1$ below. Write $M_p=\inf_{FJ=1}\|J\|_{p,\sigma}$. Then $K_p\le M_p$ by multiplying a solution by the two lower powers. For sufficiently large $b,e$ depending only on the individual row, $K_p(0,b;0,e)=M_p$, simultaneously in $p,\sigma$. Indeed by [Proposition 37.1.1(i)](matrix-quotients-and-derivative-tests.md#part-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts) every sufficiently high power in either variable lifts at uniform cost $K_0$. Replace $z^b U,w^e V$ by their lifts times $U,V$ and take $\kappa\ge K_0$.

Restrict endpoints to the list $0,2,4,8,\ldots$. There are $A_0,D>1$ and $\kappa\ge1$, depending only on the fixed class, which work simultaneously for all $p$. For $s\le1$ both $A_0,D$ may be prescribed arbitrarily close to one from above, with $\kappa$ chosen afterwards. If $K=K_p(a,b;c,e)>2^{1/p}A_0 D\kappa$, one can split at an interior endpoint of the list, **in either specified variable**, with both child costs at least

<a id="equation-balanced-rectangular-costs-on-one-fixed-probability-costs-and-the-split-2"></a>

$$
\frac{K}{2^{1/p}A_0 D}.
\tag{39.5.14}
$$

For the proof, fix any first split $d$ and let $n=d-a$. Use a cut

$$
u\in z^n A,\qquad z^n(1-u)=FG,\qquad
                   \|u\|\le B,\quad\|G\|\le B_1
$$

 as in [(31.3.5)](cyclic-jets-and-extremal-polynomials.md#equation-splitting-a-hard-interval-into-two-on-the-two-children). In particular if $s\le1$ we may impose $\operatorname{dist}(u,[0,1])\le\eta$ for any prescribed $\eta>0$. Given two child representations with subscripts $l,r$, multiply the left by $1-u$ and the right by $u/z^n$ and add. The new column and two residual coefficients are

$$
(1-u)J_l+z^a G U_l+(u/z^n)J_r,\quad
            (u/z^n) U_r,\quad (1-u)V_l+(u/z^n)V_r .
$$

 Writing $X_l,X_r$ for the two pointwise costs in [(39.5.13)](#equation-balanced-rectangular-costs-on-one-fixed-probability-costs-and-the-split), the new pointwise cost is at most

$$
\max(|1-u|,B_1/\kappa)X_l+|u|X_r
                     \le A_0\max(X_l,X_r).
$$

 Here $A_0$ bounds the sum of the two coefficients, possible with $A_0=1+2\eta+B_1/\kappa$ for the interval cuts. In general take $A_0>1+2B+B_1/\kappa$. Therefore

<a id="equation-balanced-rectangular-costs-on-one-fixed-probability-costs-and-the-split-3"></a>

$$
K\le A_0\|(K_l,K_r)\|_{\ell^p}.
\tag{39.5.15}
$$

 Take approximants separately and then pass to the infima. This only uses the maximum inside the integral before the elementary two-term estimate.

The left cost $K_l(d)=K_p(a,d;c,e)$ increases weakly with $d$ by absorbing extra powers into its first residual. It begins at most $\kappa$ for $d=a$, and ends at $K$. At consecutive entries $j,j'$ of the list one has $K_l(j')\le D K_l(j)$. Indeed take $z^j=FL+z^{j'}H$ with $\|L\|\le B_2,\ \|H\|\le B_3$ uniformly, by bounded-ratio transfers (including $0$ to $2$). Then replace $z^j U$ by $F L U+z^{j'}H U$. We need $D\ge\max(1,B_2/\kappa+B_3)$. At $s=1$ take $B_3=1+\eta$ by [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results), and at $s<1$ use uniform inversion. In the general case [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) suffices. Choose $\kappa$ large after these bounds.

Take the last $d$ with $K_l(d)\le K/(2^{1/p}A_0)$. It exists and precedes $b$, and the jump bound gives $K_l(d)>K/(2^{1/p}A_0 D)>\kappa$, so $d>a$. For finite $p$, [(39.5.15)](#equation-balanced-rectangular-costs-on-one-fixed-probability-costs-and-the-split-3) yields $K_r(d)\ge K/(2^{1/p}A_0)$. For $p=\infty$ choose the strict threshold $K_l(d)<K/A_0$ instead, with a non-strict lower bound from the next entry. This proves [(39.5.14)](#equation-balanced-rectangular-costs-on-one-fixed-probability-costs-and-the-split-2). Interchanging variables gives exactly the same argument.

<a id="part-balanced-rectangular-costs-on-one-fixed-a-finite-partition-using-the-original-law"></a>

#### (ii) A finite partition using the original law

For any integer depth $l$ with

$$
M_p>\kappa (2^{1/p}A_0 D)^l ,
$$

 start at a large finite root as in [Theorem 39.5.3(i)](#part-balanced-rectangular-costs-on-one-fixed-costs-and-the-split). Split each node by [(39.5.14)](#equation-balanced-rectangular-costs-on-one-fixed-probability-costs-and-the-split-2) with axis choices allowed to vary at each node. For $q=2^l$, all leaves satisfy

<a id="equation-balanced-rectangular-costs-on-one-fixed-probability-a-finite-partition-using-the-original"></a>

$$
K_p\ge M_p q^{-1/p-\xi},\qquad \xi=\log_2(A_0 D)>0 .
\tag{39.5.16}
$$

 The constants and $\xi$ can be chosen independently of $p,\sigma$. No change of law or comparison between two laws is used. At a norming law as in [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects) of $F$, $M_p=C_F=M$ for every $p$, by the relative test at an exact inverse and the individual sup-norm infimum.

In particular at $s\le1$, for any $P,\epsilon>0$ with $\epsilon<1$, choose a fixed finite $p$ sufficiently large and $\xi$ sufficiently small. For every sufficiently large $M$ we can take at least $M^P$ leaves at cost at least $M^{1-\epsilon}$ in that **fixed** $p$-th norm on the same original law. For instance use $l=\lceil P\log_2 M\rceil$ and $P(1/p+\xi)<\epsilon$. In the first norm the factor $q^{-1}$ in [(39.5.16)](#equation-balanced-rectangular-costs-on-one-fixed-probability-a-finite-partition-using-the-original) remains. Unconditionally for every fixed $p$ we can take $q\ge M^\alpha$ with all costs at least $\sqrt M$ for some fixed $\alpha>0$.

<a id="part-balanced-rectangular-costs-on-one-fixed-what-the-information-table-must-contain"></a>

#### (iii) What the information table must contain

For $p=1$, [(31.3.41)](cyclic-jets-and-extremal-polynomials.md#equation-a-common-mixed-fourier-field-for-all-passing-to-genuine-algebra-jets) followed by [(39.5.9)](#equation-local-exponential-corrections-and-information-inside-a-formulation-2) gives for every finite nondegenerate rectangle and every $\sigma$

<a id="equation-balanced-rectangular-costs-on-one-fixed-probability-what-the-information-table-must-contain"></a>

$$
K_1(a,b;c,e)\le C\big(1+\kappa+\mathcal I_\sigma[a,b;c,e]\big).
\tag{39.5.17}
$$

 Indeed subtract $z^a w^c dW$ from the column in [(31.3.41)](cyclic-jets-and-extremal-polynomials.md#equation-a-common-mixed-fourier-field-for-all-passing-to-genuine-algebra-jets). This is an analytic kernel column and the residuals stay uniformly bounded. On our list of endpoints the grid sizes of [Proposition 39.5.2](#proposition-local-exponential-corrections-and-information-inside-a-rectangle) are $L=\max(1,a), K_{\rm grid}=\max(1,c), B_0=b,E_0=e$.

With fixed dyadic origins let $Z_i,W_j$ denote the entire prefixes of $i,j$ bits, starting with the trivial prefix. Write $t(0)=0,\ t(d)=\log_2 d$ for positive list entries. Put

$$
m_{ij}=I_\sigma(Z_i;W_j\mid Z_{i-1},W_{j-1})
                                    \quad(i,j\ge1).
$$

 These numbers are nonnegative and at most $\log2$. For the leaf with endpoints $a,b,c,e$ we have

<a id="equation-balanced-rectangular-costs-on-one-fixed-probability-what-the-information-table-must-contain-2"></a>

$$
\mathcal I_\sigma[a,b;c,e]
            =\sum_{t(a)<i\le t(b),\ t(c)<j\le t(e)}m_{ij}.
\tag{39.5.18}
$$

 Indeed nested prefixes and the entropy chain rule give the rectangular difference of $I_\sigma(Z_i;W_j)$ at the four corners, both for a single entry and for the entire block. Equivalently expand each mutual information using the entropies of the joint prefixes. Thus the leaves partition a **single** table, in any order of cuts. All origins work with the same endpoints and costs. For each $i$, $\sum_j m_{ij}\le\log2$ by telescoping in $j$, and analogously for columns.

This directly forces many large disjoint blocks of one law under large first cost. But summing [(39.5.17)](#equation-balanced-rectangular-costs-on-one-fixed-probability-what-the-information-table-must-contain) with [(39.5.16)](#equation-balanced-rectangular-costs-on-one-fixed-probability-a-finite-partition-using-the-original) at $p=1$ gives only a term of order $M_1 q^{-\xi}$ before subtracting the constant charges. For $p>1$ a large cost need not force a large expected information. The relevant quantity is the **probability** of a high information density on each block and the possibility of common caps on the costs. One possibility is to smooth an exact sectional solution of [Theorem 39.5.1](#theorem-exact-exponential-estimates-using-a-prescribed-marginal) or an ambient approximate solution of [Proposition 24.5.5](ordered-paths-and-singular-tests.md#proposition-the-negative-powers-after-conditional-averaging) at the upper endpoints, and control the two residual coefficients pointwise on each fine cell.

<a id="proposition-probability-of-large-information-at-the-actual-rectangular-cost"></a>

### Proposition 39.5.4. Probability of large information at the actual rectangular cost

We give a capped version of the test of [Proposition 39.5.2](#proposition-local-exponential-corrections-and-information-inside-a-rectangle) using the ambient approximation of [Proposition 24.5.5](ordered-paths-and-singular-tests.md#proposition-the-negative-powers-after-conditional-averaging). It works directly on algebra jets. In particular we can bound the probability of a large information density, including for **all** leaves together at a choice of partition made in advance.

<a id="part-probability-of-large-information-at-the-the-information-variable"></a>

#### (i) The information variable

Take $M=C_F$, the row and finite nondegenerate endpoints of [Theorem 39.5.3](#theorem-balanced-rectangular-costs-on-one-fixed-probability), and any torus probability $\sigma$. Use the dyadic coarse and fine cells of [Proposition 39.5.2](#proposition-local-exponential-corrections-and-information-inside-a-rectangle) with arbitrary fixed origins. Write $p_{xy},p_{uv},p_{xv},p_{uy}$ for the corresponding probabilities, using $x\subset u,\ y\subset v$. Put

<a id="equation-probability-of-large-information-at-the-actual-the-information-variable"></a>

$$
L_R=\log\frac{p_{xy}p_{uv}}{p_{xv}p_{uy}}
                \quad\text{on a fine cell of positive mass},
\tag{39.5.19}
$$

 where $R=[a,b]\times[c,e]$. Values on null cells are immaterial. Its expectation is $\mathcal I_\sigma[R]$. Under $\Pi_R$, use the same coarse-pair distribution and the product of the two conditional fine marginals inside every coarse pair. Then $\exp L_R$ is the likelihood ratio of the actual fine law with respect to $\Pi_R$ on its support, and $\sigma(L_R<-t)\le e^{-t}$ for $t\ge0$. On the endpoints of [Theorem 39.5.3](#theorem-balanced-rectangular-costs-on-one-fixed-probability) the variables [(39.5.19)](#equation-probability-of-large-information-at-the-actual-the-information-variable) themselves add exactly under any sequence of rectangular splits, by cancellation of the four logarithms.

For every $t\ge2$ there is a representation as in [(39.5.13)](#equation-balanced-rectangular-costs-on-one-fixed-probability-costs-and-the-split) whose cost $X_R=|J|+\kappa|U|+\kappa|V|$ satisfies

<a id="equation-probability-of-large-information-at-the-actual-the-information-variable-2"></a>

$$
\begin{gathered}
   X_R(z,w)\le C\kappa(t+M B_R(x,y))
                \quad ((z,w)\in\bar x\times\bar y),\\
         0\le B_R\le1,\qquad \mathbb E_{\Pi_R} B_R\le C e^{-c_0 t}.
 \end{gathered}
\tag{39.5.20}
$$

 The same last estimate holds conditionally on each positive coarse pair, even with the fine second cell fixed and the first averaged in the conditional first marginal. Constants in [(39.5.20)](#equation-probability-of-large-information-at-the-actual-the-information-variable-2) depend only on $m,\delta$ and the fixed cutoffs. For every $1\le p<\infty$ this yields

<a id="equation-probability-of-large-information-at-the-actual-the-information-variable-3"></a>

$$
K_p(R)\le C\kappa\left(t+M\big[\sigma(L_R>c_1 t)
                                  +C e^{-c_1 t}\big]^{1/p}\right)
                       \qquad(c_1=c_0/2).
\tag{39.5.21}
$$

 In fact use $B_R^p\le B_R$, changing law only where $L_R\le c_1t$.

<a id="part-probability-of-large-information-at-the-from-an-exact-delayed-solution-to-a-jet"></a>

#### (ii) From an exact delayed solution to a jet

Here is a useful pointwise form of [(31.3.29)](cyclic-jets-and-extremal-polynomials.md#equation-rectangular-jet-costs-and-a-two-coordinate-rectangular-data-and-a-correction-of-2) combined with smoothing. Suppose $Y\in A^m$ satisfies $FY=z^a w^c$. Then there is a jet as in [(39.5.13)](#equation-balanced-rectangular-costs-on-one-fixed-probability-costs-and-the-split) with

<a id="equation-probability-of-large-information-at-the-actual-from-an-exact-delayed-solution-to"></a>

$$
X_R\le C\kappa\left(1+\int P_x P_y |Y|\,dm_2\right)
                                 \quad\text{on }\bar x\times\bar y,
\tag{39.5.22}
$$

 with $P_x,P_y$ from [Proposition 39.5.2](#proposition-local-exponential-corrections-and-information-inside-a-rectangle). Indeed take $T=S_b^z S_e^w Y$ in the notation of [Lemma 31.3.3](cyclic-jets-and-extremal-polynomials.md#lemma-free-jet-costs-as-distances-of-frequency-bands-of-one). The analytical error $E=z^a w^c-FT=F(Y-T)$ belongs to $z^b A+w^e A$ by the missing Taylor coefficients. Set

$$
E_0=S^z_{b/2}E,\qquad E_1=E-E_0,\qquad r=\lceil b/2\rceil .
$$

 Then $E_0\in w^e A,\ E_1\in z^r A$. With $z^r=FJ_0+z^b U_0$ at uniform cost, use

$$
J=T+J_0 E_1/z^r,\quad
             U=U_0 E_1/z^r,\quad V=E_0/w^e .
$$

 At $r=b$ use $J_0=0,\ U_0=1$. On the torus $|E|\le1+|T|$. The absolute kernels at $b,b/2$ in $z$ are dominated by a fixed multiple of the Poisson kernel at radius $1-1/b$ and likewise for $e$ in $w$. For $b=1$ both first kernels have bounded absolute size. The convolution of two of these Poisson kernels in $z$ has radius $(1-1/b)^2$, at comparable depth. Moving the centers to the fine midpoints costs a uniform factor. Hence $|T|+|E_0|+|E_1|$ is bounded by $C$ times the parenthesis in [(39.5.22)](#equation-probability-of-large-information-at-the-actual-from-an-exact-delayed-solution-to), proving it. This proof does not apply an unsmoothed Fourier projection to the error on $\sigma$.

<a id="part-probability-of-large-information-at-the-the-capped-approximation"></a>

#### (iii) The capped approximation

Use $p_i,q_j,r_{ij,uv},f^*_{uv},f_{ij}$ of [Proposition 39.5.2(ii)](#part-local-exponential-corrections-and-information-inside-localization-and-construction) with $\rho_{uv}$ the conditional first probabilities on the fine cells, filled arbitrarily at empty pairs. By [(24.5.38)](ordered-paths-and-singular-tests.md#equation-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure) choose $G_{ij}\in A^m$ with

$$
\|G_{ij}\|_\infty\le Ct,\quad
       b_{ij}=1-FG_{ij},\quad \|b_{ij}\|_\infty\le C,\qquad
       \sup_w\int f_{ij}|b_{ij}(\cdot,w)|\,dm\le Ce^{-c_2 t}.
$$

 The last bound follows from the corresponding second norm. Take an individual algebra inverse $G_*$ with $\|G_*\|\le2M$. The column

$$
Y=z^a w^c\sum_{i,j}p_i q_j(G_{ij}+G_* b_{ij})
$$

 is in the algebra since the negative indices of each partition are offset by the monomial. It has pairing $z^a w^c$. In [(39.5.22)](#equation-probability-of-large-information-at-the-actual-from-an-exact-delayed-solution-to) its contribution is at most $Ct+CM B_R(x,y)$ up to constants, where

$$
B_R(x,y)=C_3^{-1}\sum_{i,j}
                              \int P_x P_y p_i q_j |b_{ij}|\,dm_2
$$

 and $C_3\ge1$ bounds all residuals. This gives the first line of [(39.5.20)](#equation-probability-of-large-information-at-the-actual-the-information-variable-2) and $0\le B_R\le1$.

For $y\subset v$ held fixed and $x$ averaged under $\rho_{uv}$, replace $P_x$ by $f^*_{uv}$. In the first integration use $|b_{ij}|\le C_3^{1-\theta}|b_{ij}|^\theta$, $\theta=1/8$, and Hölder. The term $i,j$ after both integrations is bounded by

$$
C e^{-c_2\theta t}\,
                  d(i,u)^{-2+4\theta}d(j,v)^{-2+2\theta}
$$

 by [(39.5.11)](#equation-local-exponential-corrections-and-information-inside-a-localization-and-construction) and $f_{ij}\ge r_{ij,uv} f_{uv}^*$. Summing proves the remaining assertion of [(39.5.20)](#equation-probability-of-large-information-at-the-actual-the-information-variable-2). Thus the large ambient term is proportional to the original row cost $M$, regardless of the degrees or size of the grids. There is no claim of a cap proportional to the possibly much smaller $K_p(R)$.

<a id="part-probability-of-large-information-at-the-consequences-for-the-same-law"></a>

#### (iv) Consequences for the same law

On a leaf with $K_p(R)=k\ge4C\kappa$, take $t=k/(2C\kappa)$ in [(39.5.21)](#equation-probability-of-large-information-at-the-actual-the-information-variable-3), with the same $C$ enlarged if needed. Then

<a id="equation-probability-of-large-information-at-the-actual-consequences-for-the-same-law"></a>

$$
\sigma\{L_R>c k/\kappa\}
               \ \ge\ (k/(2C\kappa M))^p-Ce^{-c k/\kappa}.
\tag{39.5.23}
$$

 For example on the balanced leaves of [Theorem 39.5.3](#theorem-balanced-rectangular-costs-on-one-fixed-probability) at a norming law as in [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects), $k\ge M q^{-1/p-\xi}$. For $s\le1$, given $P,\epsilon>0$, $0<\epsilon<1$, one can use $M^P\le q<2M^P$ leaves with a fixed finite $p$, and on **each** leaf obtain for sufficiently large $M$

<a id="equation-probability-of-large-information-at-the-actual-consequences-for-the-same-law-2"></a>

$$
\sigma\{L_R>M^{1-\epsilon}\}
                                  \ge c q^{-1-\epsilon}.
\tag{39.5.24}
$$

 Choose $p$ so $P/p<\epsilon/3$, then $\xi$ so $P\xi<\epsilon/3$ and $p\xi<\epsilon$. Fixed constants may depend on these choices.

For a simultaneous bound take **any** binary recursive partition of a sufficiently large root as in [Theorem 39.5.3](#theorem-balanced-rectangular-costs-on-one-fixed-probability), with $q$ leaves and maximal depth $l$. Use [(39.5.20)](#equation-probability-of-large-information-at-the-actual-the-information-variable-2) at every leaf and glue the actual jets using the pointwise bound of [(39.5.15)](#equation-balanced-rectangular-costs-on-one-fixed-probability-costs-and-the-split-3). The root cost is at most $A_0^l\max_R X_R$. Replace the two root residuals by high-power lifts as in [Theorem 39.5.3](#theorem-balanced-rectangular-costs-on-one-fixed-probability). If $\sigma$ is a norming law as in [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects), testing this exact inverse gives

<a id="equation-probability-of-large-information-at-the-actual-consequences-for-the-same-law-3"></a>

$$
M\le C\kappa A_0^l\left(
               t+M\left[\sigma\{\max_R L_R>c_1t\}
                                  +Cq e^{-c_1 t}\right]\right).
\tag{39.5.25}
$$

 Indeed on the complement of the indicated event use $\max B_R\le\sum B_R$ with the individual likelihood bounds. Elsewhere use $\max B_R\le1$. Thus if $s\le1$, for any $P,\epsilon>0,\ \epsilon<1$, for all sufficiently large $M$ and every such partition with $l\le P\log_2 M$,

<a id="equation-probability-of-large-information-at-the-actual-consequences-for-the-same-law-4"></a>

$$
\sigma\{\max_R L_R>M^{1-\epsilon}\}
                                         \ge M^{-\epsilon}.
\tag{39.5.26}
$$

 Choose $A_0$ with $P\log_2 A_0<\epsilon/2$, and then $t=M/(2C\kappa A_0^l)$. All constants precede $M$. The event may depend on the partition.

The estimates test more than the sum of expected informations. They still allow the responsible leaf to vary with the sampled point. In particular [(39.5.24)](#equation-probability-of-large-information-at-the-actual-consequences-for-the-same-law-2) cannot be summed as if the events were disjoint. One can ask whether many simultaneous leaf costs are compatible with a law in which large information is carried on a different part of the space for each leaf, retaining the analytic structure of the cuts and one common row.

<a id="section-mass-smoothing-and-complex-slice-laws"></a>

## 39.6. Mass, smoothing and complex slice laws

Smoothing on a selected rectangle retains the conditional information needed for a likelihood estimate. Under the hypotheses of [Proposition 39.6.4](#proposition-assigned-mass-at-the-scale-of-the-inverse-cost) a fixed fraction of the assigned mass must encounter a log likelihood comparable to the inverse cost. Local comparison by complex measures and recovery of positive slice laws answer different questions about that mass.

<a id="proposition-vanishing-overlap-with-arbitrary-reweightings-of-slice-laws"></a>

### Proposition 39.6.1. Vanishing overlap with arbitrary reweightings of slice laws (conditional)

A new conditional restriction at $S_z\le1$. The law need only have small **absolute** parent moments. Its common mass with **every** reweighting of a slice law tends uniformly to zero. The point is to estimate oscillation of a moving analytic first moment on each arc by a power strictly below one of a single fixed density. The strict inequality makes the maximal estimate integrable even when the marginal weights are concentrated on many scales.

<a id="part-vanishing-overlap-with-arbitrary-reweightings-of-statement"></a>

#### (i) Statement

Use the row class $F\in A^{1\times m},\ \delta\le|F|\le1$ on the closed bidisk and any nonconstant algebra inner function $p$. Assume that for each $b\in\mathbb D$ there is a column $G_b\in A^m$ such that

<a id="equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement"></a>

$$
q_b=1-FG_b\in\beta_b(p)A,\qquad
 \sup\operatorname{dist}(q_b,[0,1])\le\epsilon,\qquad
 \|G_b\|_\infty\le K,\qquad \beta_b(t)=(t-b)/(1-\bar b t).
\tag{39.6.1}
$$

 No choice measurable in $b$ is required. Use $0<\epsilon<1,\ K\ge1$. Under $S_z(m,\delta)\le1$, the hypothesis holds for arbitrary fixed $\epsilon$ with a uniform $K$ for $p=z,w$ by the slice conclusion [Proposition 3.5.7(i)](finite-budgets-and-relaxed-moments.md#part-binary-division-with-a-nearly-real-budget-and-conclusion) and disk automorphisms. For $zw$ use the near-unit residual in the justification of [(14.3.26)](angular-interpolation.md#equation-a-logarithmic-cost-for-wandering-directions-setup-and-bound) followed by the same polynomial as in [Proposition 3.5.7](finite-budgets-and-relaxed-moments.md#proposition-binary-division-with-a-nearly-real-slice-budget). The proof below uses only [(39.6.1)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement).

Let $\sigma$ be any torus probability, write

$$
h=\sup_{\|J\|_\infty\le1}\left|\int FJ\,d\sigma\right|,
$$

 and let $\rho$ be a torus probability annihilating $pA$. Then $p_*\rho=dm$, circle Haar. For every $g\ge0$ of Haar integral one put $\tau=g(p)\rho$. With $\wedge$ the lesser density relative to a common dominating measure, we have the absolute-constant estimate

<a id="equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement-2"></a>

$$
\boxed{\quad \|\sigma\wedge\tau\|
                                \le C(\epsilon+Kh)^{1/5} .\quad}
\tag{39.6.2}
$$

 There are no restrictions on the density of $p_*\sigma$ or on $g$. In particular for a sequence with $h\to0$ and [(39.6.1)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement) at every fixed tolerance, take that limit first, then decrease the tolerance. The common mass tends to zero uniformly in both $g,\rho$. Compare [(4.7.38)](extremal-probabilities.md#equation-relative-laws-after-reweighting-one-inner-coordinate-arbitrary-change-of-the-marginal)–[(4.7.39)](extremal-probabilities.md#equation-relative-laws-after-reweighting-one-inner-coordinate-arbitrary-change-of-the-marginal-2), which use a relative inequality, and [(14.3.35)](angular-interpolation.md#equation-outer-functions-and-an-ambient-bound-for-the-estimate-with-a-slice-hypothesis)–[(14.3.36)](angular-interpolation.md#equation-outer-functions-and-an-ambient-bound-for-the-estimate-with-a-slice-hypothesis-2) for approximation in a reweighted law.

<a id="part-vanishing-overlap-with-arbitrary-reweightings-of-local-estimate-for-analytic-densities-near-a-ray"></a>

#### (ii) Local estimate for analytic densities near a ray

Write $r=2/3$, and $\|\cdot\|_{r,b}$ for the $r$-quasinorm against the probability $P_b\,dm$. For $H\in H^1(\mathbb D)$, at each $b$ there is a number $c_b\ge0$, which can be taken zero if $H(b)=0$, such that

<a id="equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-local-estimate-for-analytic-densities-near"></a>

$$
\|H-c_b\|_{r,b}
          \le C\|H\|_{r,b}^{1/2}
                        \|\operatorname{dist}(H,[0,\infty))\|_{r,b}^{1/2}.
\tag{39.6.3}
$$

 To see this, precompose with the involution taking zero to $b$. The new function belongs to $H^1$ for each fixed $b$, by composing a harmonic majorant of its modulus, and its boundary distribution is the desired Poisson distribution. We work now at zero. Factor the nonzero function as $H=B u^2$, with $B$ inner and $u$ the analytic square root of the outer factor, in $H^2$. The zero function is immediate. On the boundary

$$
|Bu-\bar u|^2=2(|H|-\Re H)
                       \le 4\operatorname{dist}(H,[0,\infty)).
$$

 Thus the difference is small in $L^{2r}$. Since $2r=4/3>1$, the nonnegative and strictly negative projections are bounded there by the elementary fourth-norm computation of [Proposition 24.5.5(i)](ordered-paths-and-singular-tests.md#part-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure-on-one-axis) and duality. Applying these projections to $Bu-\bar u$ gives

$$
\|Bu-\overline{u(0)}\|_{2r}
              +\|u-u(0)\|_{2r}
        \le C\|\operatorname{dist}(H,[0,\infty))\|_r^{1/2}.
$$

 Multiply out $H-|u(0)|^2$ using these two errors and use Hölder at $2r$ for the factors, including $|u(0)|\le\|u\|_{2r}$. This proves the estimate with $c_0=|u(0)|^2$. If $H(0)=0$, the first error bounds $|u(0)|$ by taking the mean. This bounds $|u(0)|^2$ by the right side of [(39.6.3)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-local-estimate-for-analytic-densities-near) and permits $c_0=0$. The quasi-triangle inequalities used here follow from subadditivity of the $r$-th power. Transport back to $b$.

The use of the nonnegative **ray** is essential for the square identity estimate. Merely small imaginary part in a quasinorm of order less than one is not the same assertion.

<a id="part-vanishing-overlap-with-arbitrary-reweightings-of-fixed-majorants-for-all-the-moving-tests"></a>

#### (iii) Fixed majorants for all the moving tests

Put $\nu=\sigma\wedge\tau$, $p_*\nu=s\,dm$, $0\le s\le g$, and let $f$ be the density of the absolutely continuous part of $p_*\sigma$. Then $s\le f$. By uniform-norm Hahn–Banach and the representation of continuous linear functionals by measures, there is a row measure $\mathcal E$ of total variation $h$ such that $(F\sigma-\mathcal E)$ annihilates all algebra columns. For $h>0$ let $f_1$ be the density of the absolutely continuous part of $p_*(|\mathcal E|/h)$, with $f_1=0$ for $h=0$. Write $f_0=f+f_1$, so $\int f_0\le2$. We do not require $\mathcal E\ll\sigma$.

For each $b$, the complex measure

$$
p_*\big((F\sigma-\mathcal E)G_b\big)
$$

 has all nonnegative analytic moments zero. By the F. and M. Riesz theorem it has an analytic $H^1$ density $H_b$, with $H_b(0)=0$. Take absolutely continuous parts after pushing forward. With $\lambda=\epsilon+Kh$, we get

<a id="equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-fixed-majorants-for-all-the-moving"></a>

$$
\begin{aligned}
 \operatorname{dist}(H_b(t),[0,f(t)])&\le\lambda f_0(t),\\
 \Re H_b(t)&\ge s(t)-g(t)R_b(t)-\lambda f_0(t),\\
          R_b(t)&=\int |q_b|\,d\rho_t,\qquad
                   \int P_b R_b\,dm\le C\epsilon .
 \end{aligned}
\tag{39.6.4}
$$

 Here $\rho_t$ are the conditional probabilities of $\rho$ over $p=t$. Indeed $FG_b=1-q_b$ is within $\epsilon$ of $[0,1]$, and on the part $\nu$ its real part is at least $1-|q_b|$. The latter absolute error pushes to a density dominated by $gR_b$ because $\nu\le\tau$. For the last inequality, $P_b(p)q_b$ has integral zero on $\rho$: on the circle $P_b(t)\beta_b(t)=(1-|b|^2)t/(1-\bar b t)^2$. Thus $|q_b|\le\Re q_b+2\epsilon$ suffices. All pointwise assertions are almost everywhere for the particular $b$. We will need only countably many.

Assume $\lambda$ small, since otherwise [(39.6.2)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement-2) follows from the total mass. By [(39.6.3)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-local-estimate-for-analytic-densities-near) applied separately to each $H_b$, there is a $c_b\ge0$, with $c_0=0$, such that

<a id="equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-fixed-majorants-for-all-the-moving-2"></a>

$$
\|H_b-c_b\|_{r,b}\le C\sqrt\lambda\,\|f_0\|_{r,b}.
\tag{39.6.5}
$$

 In particular there is a **single integrable majorant** for the size factor at all arcs. Let $A=(\mathcal M f_0^r)^{1/r}$ with the uncentered arc maximal operator. Then

$$
\int A\,dm\le C,\qquad
          \|f_0\|_{r,b_I}\le C\inf_I A
$$

 for the point $b_I$ below the midpoint of an arc $I$ at depth its length in turns. The first assertion uses the strong $L^{1/r}$ maximal estimate as in [Theorem 39.5.1(ii)](#part-exact-exponential-estimates-using-a-prescribed-circle-lemma). The second follows by decomposing the Poisson kernel into doubled arcs, with coefficients bounded by $C2^{-j}$ on their normalized averages. We have $f_0\le A$ almost everywhere.

<a id="part-vanishing-overlap-with-arbitrary-reweightings-of-level-sets"></a>

#### (iv) Level sets

Put $R=\lambda^{-1/5}$. Discard the set where $A>R s$ or $g>R s$, at cost at most $C/R$ in the integral of $s$. At each dyadic height $T=2^k$ let

$$
E_k=\{ T\le s<2T,\ A\le R s,\ g\le R s\}.
$$

 We show

<a id="equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-level-sets"></a>

$$
m(E_k)\le C\alpha\,m\{f_0\ge T/8\},
                           \qquad \alpha=C_0\lambda^{1/5},
\tag{39.6.6}
$$

 where $C_0$ is a sufficiently large absolute constant. Assume $\lambda$ small enough that $\alpha<1/4$.

Take any dyadic interval $I$ on which $m(E_k\cap I)\ge\alpha |I|$, and use $b=b_I$. Then $\|f_0\|_{r,b}\le C R T$. The proportion of $I$ where $|H_b-c_b|>T/8$ is at most $C(R\sqrt\lambda)^r=C\lambda^{1/5}$ by [(39.6.5)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-fixed-majorants-for-all-the-moving-2). The same bound holds on the dyadic parent of $I$, if present, since $P_b$ there is bounded below by a fixed multiple of the reciprocal parent length. On $I$ the proportion with $R_b>1/(8R)$ is at most $C R\epsilon$ by [(39.6.4)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-fixed-majorants-for-all-the-moving). Choose $C_0$ large. Some point in $E_k\cap I$ avoids both exceptions and satisfies all the density bounds. There $\Re H_b\ge T-2RT/(8R)-2\lambda R T$, so $c_b\ge T/2$ for small $\lambda$. In particular $I$ cannot be the whole circle, since $c_0=0$. On most of its parent, say at least half, $|H_b|\ge3T/8$, and hence $f_0\ge T/8$ by [(39.6.4)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-fixed-majorants-for-all-the-moving).

Take the maximal intervals with the stated $E_k$ density. They cover $E_k$ up to a null set by differentiation. Among their parents keep the maximal ones. These are disjoint, each has $E_k$ density below $\alpha$ by the original maximality, and each has $f_0\ge T/8$ on at least half its length. This proves [(39.6.6)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-level-sets). Now

$$
\int s\,dm\le C/R+\sum_k 2^{k+1}m(E_k)
                  \le C/R+C\alpha\int f_0\,dm\le C\lambda^{1/5}.
$$

 The dyadic height sum is bounded pointwise by a geometric series. This finishes [(39.6.2)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement-2).

<a id="part-vanishing-overlap-with-arbitrary-reweightings-of-scope"></a>

#### (v) Scope

The singular part of $p_*\sigma$ cannot contribute to the overlap with $\tau$, and was never assumed absent. At the other extreme $g$ may be supported on arbitrarily short arcs. A direct first-norm maximal bound on $f_0$ in [Proposition 39.6.1(iii)](#part-vanishing-overlap-with-arbitrary-reweightings-of-fixed-majorants-for-all-the-moving-tests) would introduce an uncontrolled logarithm, hence the analytic factorization step.

The conclusion excludes positive common mass, even when $\sigma$ has an unrelated second component of comparable size. It does not prove existence of such common mass on a general failure law. A related question concerns separation with an arbitrary extra cost measure. The variation probability of a singular Hilbert vector has small **absolute** parent moments, which is enough for [(39.6.2)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement-2). This should yield near-contractive residuals small on each reweighted class.

<a id="lemma-near-contractive-residuals-for-reweighted-slice-laws"></a>

### Lemma 39.6.2. Near-contractive residuals for reweighted slice laws (conditional)

Assume [(39.6.1)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement) at every fixed tolerance. We keep a uniform norm bound arbitrarily near one on the residual while achieving arbitrarily small error on a prescribed reweighting of **all** the base laws. This strengthens the ambient estimate [(14.3.36)](angular-interpolation.md#equation-outer-functions-and-an-ambient-bound-for-the-estimate-with-a-slice-hypothesis-2) in this respect. At $p=z,w$ the prescribed marginal may also have a singular part, with completely arbitrary conditionals there.

<a id="part-near-contractive-residuals-for-reweighted-slice-a-general-separation-statement"></a>

#### (i) A general separation statement

Let $\mathcal T$ be a nonempty compact convex set of torus probabilities (weak star topology). Let $F$ be a bidisk algebra row as in [Proposition 39.6.1](#proposition-vanishing-overlap-with-arbitrary-reweightings-of-slice-laws). Suppose that for all torus probabilities $\sigma$ and all $\tau\in\mathcal T$

<a id="equation-near-contractive-residuals-for-reweighted-slice-laws-a-general-separation-statement"></a>

$$
\|\sigma\wedge\tau\|\le C_0(\epsilon+K h_\sigma)^{1/5},\qquad
       h_\sigma=\sup_{\|J\|_\infty\le1}\left|\int FJ\,d\sigma\right|.
\tag{39.6.7}
$$

 For $L\ge1,\ 0<\eta\le1/4$, assume $K\ge1,\ 0<\epsilon\le c\eta^{10}L^{-5}$ with $c=c(C_0)>0$. There is a column $G\in A^m$ with

<a id="equation-near-contractive-residuals-for-reweighted-slice-laws-a-general-separation-statement-2"></a>

$$
\|1-FG\|_\infty^2+
          L\sup_{\tau\in\mathcal T}\|1-FG\|_{2,\tau}^2\le1+C\eta,
       \qquad \|G\|_\infty\le C L^5\eta^{-10}K .
\tag{39.6.8}
$$

 The constants depend only on $C_0$. No upper bound on the degree or on an individual inverse enters.

Fix two arbitrary probabilities $\mu,\nu$, and a member $\tau$ of $\mathcal T$. Use the analytic closure $X$ in the second norm of

$$
\Lambda=\mu+L\tau+\eta\nu .
$$

 For a unit vector $x\in X$, let $d\sigma_x=|x|^2d\Lambda$. Then

<a id="equation-near-contractive-residuals-for-reweighted-slice-laws-a-general-separation-statement-3"></a>

$$
h_{\sigma_x}\le\|M_F^*x\|,\qquad
       \sqrt L\int|x|d\tau\le\int\sqrt{d\sigma_x\,d\tau}
                       \le\sqrt{2\|\sigma_x\wedge\tau\|}.
\tag{39.6.9}
$$

 The first inequality uses the column $Jx\in X^m$, of norm at most one when $\|J\|_\infty\le1$. The second follows from $\Lambda\ge L\tau$, and the last from Cauchy–Schwarz on the smaller and larger of the two densities. Thus

<a id="equation-near-contractive-residuals-for-reweighted-slice-laws-a-general-separation-statement-4"></a>

$$
\begin{aligned}
 |\langle 1,x\rangle_X|
 &\le\sqrt{1+\eta}+\sqrt{2LC_0}\,
                    (\epsilon+K\|M_F^*x\|)^{1/10}\\
 &\le 1+C\eta+C L^5\eta^{-9}K\|M_F^*x\| .
 \end{aligned}
\tag{39.6.10}
$$

 This uses the elementary linear majorant of the concave tenth power at a positive threshold. By homogeneity insert $\|x\|$ on the constant term for arbitrary $x$. Separating in $X$ from the sum of the error ball and the image of the column ball gives an approximant to 1 with error at most $1+C\eta$ and column norm at most $B=C L^5\eta^{-9}K$ in the second norm of $\Lambda$. One may either use weak compactness of the balls or allow slack. Approximate by algebra columns, adjusting the constants. In particular, with $\beta=\eta^2/B^2$,

$$
\inf_{G\in A^m}\left(\int |1-FG|^2\,d(\mu+L\tau)
                       +\beta\int |G|^2\,d\nu\right)\le1+C\eta
$$

 since $\int |G|^2d\nu\le B^2/\eta$ for that approximant. The estimate holds uniformly in $\mu,\nu,\tau$. Minimax on their compact convex product gives the same bound with the three separate suprema inside the infimum. Indeed the expression is continuous affine in the laws and continuous convex in the algebra column. Allow slack $\eta$ and use $\beta^{-1/2}=B/\eta$. This proves [(39.6.8)](#equation-near-contractive-residuals-for-reweighted-slice-laws-a-general-separation-statement-2).

<a id="part-near-contractive-residuals-for-reweighted-slice-application-with-a-prescribed-marginal"></a>

#### (ii) Application with a prescribed marginal

For each of a fixed finite list of inner functions $p_i$ with [(39.6.1)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement) at every tolerance, choose a fixed $g_i\ge0,\ \int g_i dm=1$. Consider

<a id="equation-near-contractive-residuals-for-reweighted-slice-laws-application-with-a-prescribed-marginal"></a>

$$
\mathcal T_i=\{ g_i(p_i)\rho:\ \rho\perp p_i A,\quad
                                     \rho\text{ a torus probability}\}.
\tag{39.6.11}
$$

 The sets considered are nonempty. Each is compact convex. For compactness the mapping on the base laws is weak-star continuous, by approximating $g_i$ in first norm by continuous functions and using the common Haar marginal. The convex hull of the finite union is compact since each member uses just one element per set with mixture coefficients in a compact simplex. For nonnegative densities $\min(x,\sum y_i)\le\sum\min(x,y_i)$, so [(39.6.7)](#equation-near-contractive-residuals-for-reweighted-slice-laws-a-general-separation-statement) follows from [(39.6.2)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement-2) with $C_0$ enlarged by at most the list size. Use a common $K$ over the list. The same conclusion holds with any compact convex family each member of which is dominated by $D$ times a member of this hull, at additional factor $D\ge1$ in $C_0$.

For $p_i=z$ or $w$ one may replace Haar density $g_i$ in [(39.6.11)](#equation-near-contractive-residuals-for-reweighted-slice-laws-application-with-a-prescribed-marginal) by an arbitrary prescribed probability $\lambda_i=g_i dm+\lambda_i^s$. Use the family of sums

<a id="equation-near-contractive-residuals-for-reweighted-slice-laws-application-with-a-prescribed-marginal-2"></a>

$$
g_i(p_i)\rho+\tau_s,\qquad (p_i)_*\tau_s=\lambda_i^s ,
\tag{39.6.12}
$$

 where $\tau_s$ is positive, otherwise unrestricted. The family is again compact convex. The absolutely continuous part uses [(39.6.2)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement-2) after normalizing its mass, omitting a zero part. The singular part of the marginal of $\sigma$ has mass at most $C h_\sigma$ in this case. To see this for $p_i=z$, take the error row measure $\mathcal E$ of [Proposition 39.6.1(iii)](#part-vanishing-overlap-with-arbitrary-reweightings-of-fixed-majorants-for-all-the-moving-tests). For every algebra column $J$, $z_*((F\sigma-\mathcal E)J)$ has zero analytic moments and hence vanishes on the singular support. Use a Borel Haar null set $S$ carrying the singular part of $z_*\sigma$. On $z\in\mathbb T$ choose a uniformly bounded column $V(z,\cdot)$, continuous in $z$ in disk algebra norm, with $FV=1$. This follows from uniform disk division at each boundary parameter and a partition of unity after local correction. Approximate it uniformly by sums of products of continuous functions of $z$ with algebra columns in $w$. The vanishing on $S$ thus gives

$$
\sigma(z\in S)=\int_{z\in S} d\mathcal E\, V
                               \le C h_\sigma
$$

 in absolute value. The other axis is symmetric. This extends [(39.6.7)](#equation-near-contractive-residuals-for-reweighted-slice-laws-a-general-separation-statement) since $h_\sigma\le1$.

Consequently, assuming $S_z\le1$, for any fixed $0<\alpha<1$ the budget can be chosen uniformly so a **single** column satisfies

<a id="equation-near-contractive-residuals-for-reweighted-slice-laws-application-with-a-prescribed-marginal-3"></a>

$$
\|1-FG\|_\infty\le1+\alpha,\qquad
             \sup_{\tau\in\mathcal T}\|1-FG\|_{2,\tau}\le\alpha
\tag{39.6.13}
$$

 for the families just described with $z,w,zw$, restricting the singular additions to the two axes. Choose $L$ sufficiently large and $\eta$ small, then $\epsilon$, and then $K$ from [(39.6.1)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement). The fixed densities and singular measures may vary arbitrarily from row to row. The choice of column may depend on them, and is independent of the base laws in [(39.6.11)](#equation-near-contractive-residuals-for-reweighted-slice-laws-application-with-a-prescribed-marginal) and of all conditionals in the singular part. For instance with $p=z$ and an arbitrary first marginal this handles all its products with arbitrary second laws at once, and many additional dependent laws.

One may also replace the supremum bound in [(39.6.13)](#equation-near-contractive-residuals-for-reweighted-slice-laws-application-with-a-prescribed-marginal-3) by

<a id="equation-near-contractive-residuals-for-reweighted-slice-laws-application-with-a-prescribed-marginal-4"></a>

$$
\sup\operatorname{dist}(1-FG,[0,1])\le\alpha
\tag{39.6.14}
$$

 while keeping the second-norm bound. Use the polynomial of [Proposition 3.5.7(i)](finite-budgets-and-relaxed-moments.md#part-binary-division-with-a-nearly-real-budget-and-conclusion) fixing zero and one and taking $|v|\le1+\xi$ into this neighborhood, for some $\xi>0$. Apply [(39.6.13)](#equation-near-contractive-residuals-for-reweighted-slice-laws-application-with-a-prescribed-marginal-3) first with tolerance small enough for its disk and for the bound on the polynomial divided by $v$. The resulting $1-\mathrm{polynomial}(1-FG)$ has an algebra lift by the other divided difference at one.

<a id="part-near-contractive-residuals-for-reweighted-slice-checks-and-scope"></a>

#### (iii) Checks and scope

For a varying $\tau$ with no prescribed marginal, the union over all marginal profiles need not be convex. The argument would need [(39.6.7)](#equation-near-contractive-residuals-for-reweighted-slice-laws-a-general-separation-statement) on its **entire convex hull**. With point masses allowed in [(39.6.12)](#equation-near-contractive-residuals-for-reweighted-slice-laws-application-with-a-prescribed-marginal-2) that hull already contains all finite laws, so replacing the optimization order would decide the full problem. No such interchange was made. For $L=1$ the extra term of [(39.6.8)](#equation-near-contractive-residuals-for-reweighted-slice-laws-a-general-separation-statement-2) costs little at large inverse cost because every uniformly budgeted residual then has supremum tending at least to one.

The same proof in the reverse direction at the qualitative level is useful. If [(39.6.14)](#equation-near-contractive-residuals-for-reweighted-slice-laws-application-with-a-prescribed-marginal-4) and small second norm hold at every fixed tolerance with uniform budget on a family, then for any law with $h_\sigma\to0$, $FG$ has first norm at most $2\alpha+h_\sigma\|G\|_\infty$ on $\sigma$, using its distance to the real interval. Integrating $1\le |FG|+|1-FG|$ over the common part of $\sigma,\tau$ shows its mass tends to zero. Thus vanishing overlap captures precisely the separation needed for such a convex family, up to the order of limits. A further test is the effect on saturation in the quadratic-moment problem, where only part of a hard law can remain outside a slice base.

<a id="proposition-positive-smoothing-on-the-rectangle-chosen-by-the-cuts"></a>

### Proposition 39.6.3. Positive smoothing on the rectangle chosen by the cuts (conditional)

Assume $S_z(m,\delta)\le1$. We keep a single law of small absolute parent moments. The analytic cuts assign each observation to an interval on each axis. On each resulting rectangle the finer two coordinates must have diverging conditional log likelihood, in probability on **the assigned part**. We prove this by transporting the absolute moment condition to an array of positive laws. This also allows comparison to nonproduct base laws.

<a id="part-positive-smoothing-on-the-rectangle-chosen-quantifiers-and-assignment"></a>

#### (i) Quantifiers and assignment

Let $F$ be a bidisk algebra row with $\delta\le |F|\le1$ on the whole closed bidisk, $\sigma$ a torus probability. Extend the notation

$$
h(\lambda)=\sup_{\|J\|_\infty\le1}\left|\int FJ\,d\lambda\right|,
                  \qquad h=h(\sigma)
$$

 to finite positive laws, testing algebra columns. Use $0<\eta<1/8$. For each endpoint $d>0$ in the first variable take [(31.3.5)](cyclic-jets-and-extremal-polynomials.md#equation-splitting-a-hard-interval-into-two-on-the-two-children) at the **absolute** exponent, as in [Proposition 31.3.2](cyclic-jets-and-extremal-polynomials.md#proposition-simultaneous-analytic-interpolation-on-growing-interval-partitions):

<a id="equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment"></a>

$$
E_d\in z^d A,\qquad z^d(1-E_d)=FG_d,\qquad
 \operatorname{dist}(E_d,[0,1])\le\eta,\qquad \|G_d\|_\infty\le K .
\tag{39.6.15}
$$

 Take analogous $\widetilde E_d$ in the other variable, with common $K=K(\eta,m,\delta)\ge1$, by [(3.5.60)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-short-intervals-from). Use $E_0=\widetilde E_0=1$. At sufficiently large terminal endpoints depending on the individual row use zero by [Proposition 37.1.1(i)](matrix-quotients-and-derivative-tests.md#part-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts). Put $D_d=\{\Re E_d\ge1/2\}$, and likewise $\widetilde D_d$.

For a finite rectangle $R=[a,b]\times[c,e]$ of [Proposition 39.5.2](#proposition-local-exponential-corrections-and-information-inside-a-rectangle) put

$$
A_R=(D_a\setminus D_b)\cap(\widetilde D_c\setminus\widetilde D_e),
 \qquad P=E_a(1-E_b)\widetilde E_c(1-\widetilde E_e),\qquad
                     \alpha={\bf1}_{A_R}\sigma .
$$

 Write $\xi=\eta+Kh$. With constants depending only on the row class and fixed cutoffs,

<a id="equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment-2"></a>

$$
\int |P-{\bf1}_{A_R}|\,d\sigma\le C\xi,\qquad
      \sigma(D_j\setminus D_i)\le C\xi\quad(j\ge i).
\tag{39.6.16}
$$

 Indeed $E_j(1-E_i)$ has a lift of norm at most $2K$ when $j\ge i>0$. First take $j=i$. On projecting $E_i$ to $v\in[0,1]$, the product changes by $O(\eta)$, and the distance of $v$ to its nearer endpoint is at most $2v(1-v)$. Thus the first-norm error of $E_i$ from its indicator is $O(\xi)$. Now use the ordered product, or the four factors of $P$, with these errors. The same proof works for the other axis. For $0\le i<j\le B(i+1)$ we also have $\sigma(D_i\setminus D_j)\le C_B\xi$. In fact use $z^i=FX+z^jY$ with coefficients uniformly bounded in terms of $B$, and multiply by $(E_i/z^i)(1-E_j)$, with the quotient one at zero. This gives the required lift via [(39.6.15)](#equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment).

Use [Proposition 39.5.2](#proposition-local-exponential-corrections-and-information-inside-a-rectangle) partitions $p_u,q_v$ of degrees at most $a,c$, indexed by the coarse cells, centered at their midpoints. They are nonnegative and sum to one in each variable. Let $\mathcal P_b^z,\mathcal P_e^w$ denote ordinary Poisson convolution at radii $1-1/b,1-1/e$, acting on functions or measures. Our first assertion is

<a id="equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment-3"></a>

$$
\boxed{\quad \pi_{uv}=\mathcal P_b^z\mathcal P_e^w(p_u q_v\alpha),
                    \qquad \sum_{u,v}h(\pi_{uv})\le C\xi .\quad}
\tag{39.6.17}
$$

 There is no dependence on either grid size. In particular the weights here are applied **before** positive smoothing. We do not claim small moments for restrictions to arbitrary subsets of $A_R$.

<a id="part-positive-smoothing-on-the-rectangle-chosen-the-smoothing-estimate"></a>

#### (ii) The smoothing estimate

Test [(39.6.17)](#equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment-3) with arbitrary $J_{uv}$ of norm at most one. Phases may be included independently to estimate the sum. Write $H_{uv}=FJ_{uv}$. The integral in question is the sum of the integrals of $p_u q_v\mathcal P_b^z\mathcal P_e^w H_{uv}$ on $\alpha$. By [(39.6.16)](#equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment-2) we may replace $\alpha$ by $P\sigma$ at total cost $C\xi$. For the unsmoothed terms $P\sum p_u q_v J_{uv}$ is an algebra column of bounded norm, since $P$ pays both lower shifts. These terms cost $Ch$.

For the difference from the identity use

$$
I-\mathcal P_b^z\mathcal P_e^w
                =(I-\mathcal P_b^z)+(I-\mathcal P_e^w)\mathcal P_b^z .
$$

 In the first term, on analytic inputs of sup norm at most one, split $I-\mathcal P_b^z$ into a term of norm $O(1)$ supported in first frequencies at least $b/2$, and terms supported at frequencies at least $d$ of norm $O(d/b)$ for dyadic $1\le d\le b$, with bounded repetition. For a direct verification let $B$ be the largest dyadic integer at most $b$. Use $I-S_B$, the differences $S_{2d}-S_d$ from $1$ up to $B$, and $S_1$, with the cutoffs of [Lemma 31.3.3](cyclic-jets-and-extremal-polynomials.md#lemma-free-jet-costs-as-distances-of-frequency-bands-of-one). Apply $I-\mathcal P_b^z$ to each. The last piece loses its constant and starts at one. For polynomials bounded by $C$ of degree at most $4d$, radial displacement by $1/b$ costs $Cd/b$ by the circle Bernstein bound, also obtained by differentiating the reproducing smooth cutoff. The first piece has the asserted uniform bound including $b=1$.

For one such piece $T H_{uv}$ of norm at most $A_d$ and initial frequency $d$, write

$$
\begin{aligned}
 P\sum p_u q_v\,T H_{uv}
 &=z^d(1-E_b) W,\\
 W&= E_a\widetilde E_c(1-\widetilde E_e)
                  \sum p_u q_v\,z^{-d}T H_{uv}.
 \end{aligned}
$$

 Here $W\in A$, $\|W\|_\infty\le C A_d$, by the two lower powers and the positive partitions. Use the upper piece with $d=B$. The identity

$$
z^d=FX+z^bY,\qquad \|X\|\le C(1+\log(b/d)),\quad \|Y\|\le C
$$

 follows from [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) or [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) with fixed slack, using the trivial identity at equality. Thus $z^d(1-E_b)$ has lift $X(1-E_b)+Y G_b$. The total moment cost is bounded by

$$
Ch\left(K+1+\sum_{1\le d\le B\ {\rm dyadic}}
                   (d/b)(1+K+\log(b/d))\right)\le CKh.
$$

 The second difference uses the same proof in the other variable, since $\mathcal P_b^z H_{uv}$ is still an analytic contraction. This proves [(39.6.17)](#equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment-3). In particular a positive kernel need not have any exactly flat part in frequency. The displacement on a low band compensates for the cost of lifting that band.

<a id="part-positive-smoothing-on-the-rectangle-chosen-comparison-on-cells"></a>

#### (iii) Comparison on cells

For each coarse pair choose any probability $\tau_{uv}$ of the form $g(p)\rho$ in [Proposition 39.6.1](#proposition-vanishing-overlap-with-arbitrary-reweightings-of-slice-laws) for $p=z$, where the reweighting and base may both vary with the pair. One can instead use $w$ or $zw$ wherever [(39.6.1)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement) holds. Write $p_{uv}=\sigma(u\times v)$ and use $K'$ from [(39.6.1)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement) at tolerance $\epsilon$. Then

<a id="equation-positive-smoothing-on-the-rectangle-chosen-by-comparison-on-cells"></a>

$$
\sum_{u,v}\|\pi_{uv}\wedge(p_{uv}\tau_{uv})\|
                     \le C(\epsilon+K'\xi)^{1/5}.
\tag{39.6.18}
$$

 For a nonzero summand let $s_{uv}=\|\pi_{uv}\|$ and $t_{uv}=\max(s_{uv},p_{uv})$. Bounding by $t_{uv}$ times the overlap of the two probabilities would introduce $t_{uv}/s_{uv}$ in the moment error. Here $s_{uv}$ may be much smaller than $p_{uv}$. To handle this, apply [(39.6.2)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement-2) with the first measure divided by $t_{uv}$ **as a subprobability**. Its proof works without change: both densities $f,g$ have mass at most one, the majorant in [Proposition 39.6.3(iii)](#part-positive-smoothing-on-the-rectangle-chosen-comparison-on-cells) has integral at most two and the Hahn–Banach error has variation $h(\pi_{uv})/t_{uv}$. This proves the summand bound $C t_{uv}(\epsilon+K'h(\pi_{uv})/t_{uv})^{1/5}$ with zero terms omitted. Sum using concavity, $\sum t_{uv}\le2$, and [(39.6.17)](#equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment-3).

For the product comparison use $\tau_{uv}$ with the two conditional fine marginals of $\sigma$ in $u,v$, made uniform by Haar on each fine arc. These product laws are allowed in [(39.6.18)](#equation-positive-smoothing-on-the-rectangle-chosen-by-comparison-on-cells), using Haar in the first variable as base and the prescribed second marginal, then reweighting the first variable. On $\bar x\times\bar y$, $x\subset u,\ y\subset v$, the density of $\pi_{uv}$ is at least

$$
c B_0 E_0\,\alpha(x\times y).
$$

 Indeed $p_u,q_v\ge4/\pi^2$ throughout their own cells by the sine formula, and the two Poisson kernels are bounded below by $c b,c e$ between any points of the same fine arcs, including at parameter one. Here $B_0,E_0$ are the fine grid sizes of [Proposition 39.5.2](#proposition-local-exponential-corrections-and-information-inside-a-rectangle) and each is at most twice the corresponding upper exponent. On the same fine pair the density of $p_{uv}\tau_{uv}$ is $B_0 E_0 p_{xv}p_{uy}/p_{uv}$ on positive coarse pairs, in the notation of [Proposition 39.5.4](#proposition-probability-of-large-information-at-the-actual-rectangular-cost). Therefore, for $L_R$ as in [(39.5.19)](#equation-probability-of-large-information-at-the-actual-the-information-variable), every $T\ge0$ satisfies

<a id="equation-positive-smoothing-on-the-rectangle-chosen-by-comparison-on-cells-2"></a>

$$
\boxed{\quad \sigma(A_R\cap\{L_R\le T\})
                   \le C e^T(\epsilon+K'\xi)^{1/5} .\quad}
\tag{39.6.19}
$$

 On such cells the conditional product mass is at least $e^{-T}$ times the actual mass, which in turn dominates the assigned mass. This checks the order of the likelihood ratio. In [(39.6.18)](#equation-positive-smoothing-on-the-rectangle-chosen-by-comparison-on-cells) one may also vary the comparison probability within its allowed class at every coarse pair to maximize overlap. There is no convex hull over profiles at a single pair.

<a id="part-positive-smoothing-on-the-rectangle-chosen-consequences-and-limits"></a>

#### (iv) Consequences and limits

For $h\to0$ choose $\eta\to0$ slowly so $K(\eta)h\to0$. First let $\xi\to0$ with $\epsilon$ fixed in [(39.6.19)](#equation-positive-smoothing-on-the-rectangle-chosen-by-comparison-on-cells-2), then let $\epsilon\to0$. Thus for every fixed $T$, uniformly over the endpoints, $\sigma(A_R\cap\{L_R\le T\})\to0$. On any fixed finite recursive partition from zero to sufficiently large terminal endpoints, the events $A_R$ for its leaves cover the space and are disjoint up to $o(1)$ by [(39.6.16)](#equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment-2). This follows also by following the binary decisions, since for the finitely many comparable cuts violations of inclusion have total probability $o(1)$. Hence the likelihood on the leaf selected by the decisions tends to $+\infty$ in probability. Slowly increasing finite lists are possible by a diagonal choice. For a single given rectangle the statement is meaningful even if other rectangles are not tested.

One may ensure positive assigned mass on each of any fixed number of leaves. For example split a current rectangle of mass $p>0$ by the first dyadic endpoint where the assigned left mass reaches $p/2$, including zero and two as initial choices when appropriate. Here the left mass counts $A_R\setminus D_j$ in a first split. At the outer endpoints it is zero and $p$. The comparison at consecutive endpoints in [Proposition 39.6.3(i)](#part-positive-smoothing-on-the-rectangle-chosen-quantifiers-and-assignment) bounds its jumps by $C\xi$, regardless of how many endpoints were passed. The two child events differ from the corresponding parts of $A_R$ by $O(\xi)$ using [(39.6.16)](#equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment-2) only at the chosen split. Thus each has mass $p/2+O(\xi)$, and the split is interior for small $\xi$ and $p$ bounded below. Repeat in the axis of choice. This selection is separate from [Theorem 39.5.3](#theorem-balanced-rectangular-costs-on-one-fixed-probability), where the quantity balanced is a primal cost.

The test of [(39.6.19)](#equation-positive-smoothing-on-the-rectangle-chosen-by-comparison-on-cells-2) is qualitative in the large likelihood because $K'$ depends on $\epsilon$. No estimate relating its threshold to $1/h$ follows from the limit as stated. Also the assignment permits different samples to select different leaves. One possibility is to use the original relative norming condition of [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects) on each assignment, so that a **positive fraction** can be required at likelihood of order $C_F$, and to ask whether the hard laws on the different assignments can be combined.

<a id="proposition-assigned-mass-at-the-scale-of-the-inverse-cost"></a>

### Proposition 39.6.4. Assigned mass at the scale of the inverse cost (conditional)

Take a norming law of [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects) and the near-real assignment of [Proposition 39.6.3](#proposition-positive-smoothing-on-the-rectangle-chosen-by-the-cuts). A fixed fraction of the assigned mass must see log likelihood comparable to the original inverse cost, even in tests with additional analytic factors. The norm bounds on the pairing and on the column must be kept separate when transferring the law.

<a id="part-assigned-mass-at-the-scale-of-statement"></a>

#### (i) Statement

Use [(39.6.15)](#equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment)–[(39.6.17)](#equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment-3) with $s=S_z(m,\delta)\le1$, $M=C_F$ and a law satisfying

<a id="equation-assigned-mass-at-the-scale-of-the-statement"></a>

$$
M\left|\int FJ\,d\sigma\right|\le\int |J|\,d\sigma
                                  \quad\text{for all }J\in A^m .
\tag{39.6.20}
$$

 Such a law is supplied by [(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic)–[(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2). It has $h=1/M$ by taking inverses with norm tending to $M$. The proof also works with any parameter $1\le M\le C_F$ in [(39.6.20)](#equation-assigned-mass-at-the-scale-of-the-statement), using $\xi=\eta+K/M$. Fix $k\ge0$ integral, and take

$$
v\in z^{-ka}w^{-kc}A,\qquad \|v\|_\infty\le1.
$$

 Let $L_R$ be [(39.5.19)](#equation-probability-of-large-information-at-the-actual-the-information-variable) formed with $\sigma$. For $2\le t\le M$ we have

<a id="equation-assigned-mass-at-the-scale-of-the-statement-2"></a>

$$
\boxed{\quad
 \left|\int_{A_R}v\,d\sigma\right|
   \le C\frac{t}{M}\int_{A_R}|v|\,d\sigma
     + C\int_{A_R\cap\{L_R>c_0t\}} |v|\,d\sigma
     + C e^{-c_0t}+ C_k\xi .\quad}
\tag{39.6.21}
$$

 Only the last constant depends on $k$. Constants are independent of all endpoints, grid origins, $\eta$, the choice of cuts obeying [(39.6.15)](#equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment), and $M$. In particular for sufficiently large $M$ and some $c_1,c_2>0$,

<a id="equation-assigned-mass-at-the-scale-of-the-statement-3"></a>

$$
\sigma(A_R\cap\{L_R>c_1 M\})
           \ge c_2\sigma(A_R)-C(\xi+e^{-c_1 M}).
\tag{39.6.22}
$$

 Take $k=0,\ v=1,\ t=M/(2C)$ with $C\ge1$. The same comparison holds with both masses weighted by any nonnegative trigonometric contraction of degrees at most $ka,kc$, with the error constant depending on $k$. More generally use a $v$ whose integral on $A_R$ is close to its absolute integral. In [(39.6.21)](#equation-assigned-mass-at-the-scale-of-the-statement-2) one may replace $L_R$ by the likelihood computed under $\alpha/\|\alpha\|$ when $\alpha={\bf1}_{A_R}\sigma\ne0$, keeping the same costs. This uses different auxiliary columns.

<a id="part-assigned-mass-at-the-scale-of-transport-of-bounded-pairings"></a>

#### (ii) Transport of bounded pairings

In [(39.6.17)](#equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment-3) write $p_i,q_j$ for the coarse partitions and $\mathcal P=\mathcal P_b^z\mathcal P_e^w$. For any array of algebra columns with $\|J_{ij}\|_\infty\le B$, $\|FJ_{ij}\|_\infty\le D$, one has

<a id="equation-assigned-mass-at-the-scale-of-the-transport-of-bounded-pairings"></a>

$$
\left|\int_{A_R}v\sum p_i q_j\mathcal P(FJ_{ij})\,d\sigma\right|
 \le \frac1M\int_{A_R}|v|\sum p_i q_j |J_{ij}|\,d\sigma
                         +C_k(D+B/M)\xi .
\tag{39.6.23}
$$

 Indeed replace the indicator by $P^{k+1}$ from [Proposition 39.6.3](#proposition-positive-smoothing-on-the-rectangle-chosen-by-the-cuts), with first-norm error $C_k\xi$ by telescoping powers. The unsmoothed expression pairs $F$ against $P^{k+1}v\sum p_i q_j J_{ij}$, an algebra column since the $k$ extra copies of $P$ pay both shifts of $v$. Apply [(39.6.20)](#equation-assigned-mass-at-the-scale-of-the-statement), then undo the power replacement in the absolute integral at cost $C_k B\xi/M$. For the smoothing error apply [Proposition 39.6.3(ii)](#part-positive-smoothing-on-the-rectangle-chosen-the-smoothing-estimate) to the bounded inputs $FJ_{ij}$, multiplying the analytic coefficient $W$ in that proof by $P^k v$ of norm at most $C_k$. This costs $C_k D K/M$, completing the proof.

In particular at $B$ proportional to $M$ there is no error $B\xi$. Such an error would render the result ineffective. One cannot get [(39.6.23)](#equation-assigned-mass-at-the-scale-of-the-transport-of-bounded-pairings) by testing [(39.6.17)](#equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment-3) directly on a large column.

<a id="part-assigned-mass-at-the-scale-of-a-residual-small-at-low-likelihood"></a>

#### (iii) A residual small at low likelihood

Use the first marginal probabilities $\rho_{uv}$ on the fine cells, conditioned on the coarse pair under $\sigma$, and arbitrary choices for empty pairs. Form $f_{ij},f^*_{uv},r_{ij,uv}$ as in [Proposition 39.5.2(ii)](#part-local-exponential-corrections-and-information-inside-localization-and-construction). The notation $u,v$ in cell subscripts denotes cells, separate from the analytic factor. Choose $J_{ij}$ by [(24.5.38)](ordered-paths-and-singular-tests.md#equation-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure) with parameter $t$, so

$$
\|J_{ij}\|_\infty\le Ct,\quad b_{ij}=1-FJ_{ij},\quad
 \|b_{ij}\|_\infty\le C,\quad
                  \sup_w\int |b_{ij}(\cdot,w)| f_{ij}\,dm
                                                     \le C e^{-c t}.
$$

 Put $B_*=\sum p_i q_j\mathcal P|b_{ij}|$, so $0\le B_*\le C$. For each $y\subset v$ and coarse pair,

<a id="equation-assigned-mass-at-the-scale-of-the-a-residual-small-at-low-likelihood"></a>

$$
\sum_{x\subset u}\rho_{uv}(x)
                          \sup_{\bar x\times\bar y}B_*
                                       \le C e^{-c' t}.
\tag{39.6.24}
$$

 To check this, bound $p_i q_j\le C d(i,u)^{-2}d(j,v)^{-2}$ on the cell as in [Proposition 39.5.2](#proposition-local-exponential-corrections-and-information-inside-a-rectangle). Move both Poisson centers to the fine midpoints at uniform cost. Averaging the first kernel gives $f^*_{uv}$, so the bound for the remaining integral is

$$
C\min(1,e^{-ct}/r_{ij,uv})
       \le C e^{-ct/4} d(i,u)^{1/2}d(j,v)^{1/2}.
$$

 Sum the two exponents $-3/2$, giving [(39.6.24)](#equation-assigned-mass-at-the-scale-of-the-a-residual-small-at-low-likelihood). This estimate has the coarse partitions **outside** the smoothing, as required in [(39.6.23)](#equation-assigned-mass-at-the-scale-of-the-transport-of-bounded-pairings).

The conditional product distribution of the fine pairs thus gives expectation at most $C e^{-c't}$ to the displayed cell supremum. On $L_R\le c_0 t$ the fine law of $\sigma$ is dominated by $e^{c_0t}$ times that product within each coarse pair. Take $c_0=c'/2$. On the rest use $B_*\le C$. Since $|v|\le1$, this shows

$$
\int_{A_R}|v| B_*\,d\sigma
            \le C e^{-c_0t}+ C\int_{A_R\cap\{L_R>c_0t\}} |v|\,d\sigma .
$$

 Use $1=\sum p_i q_j\mathcal P(FJ_{ij}+b_{ij})$ with [(39.6.23)](#equation-assigned-mass-at-the-scale-of-the-transport-of-bounded-pairings). This proves [(39.6.21)](#equation-assigned-mass-at-the-scale-of-the-statement-2). To use the assigned law in the likelihood, form the auxiliary probabilities with that law throughout [Proposition 39.6.4(iii)](#part-assigned-mass-at-the-scale-of-a-residual-small-at-low-likelihood). The small error then has an additional factor $\sigma(A_R)$. Formula [(39.6.23)](#equation-assigned-mass-at-the-scale-of-the-transport-of-bounded-pairings) still uses [(39.6.20)](#equation-assigned-mass-at-the-scale-of-the-statement) for the original law.

<a id="part-assigned-mass-at-the-scale-of-interpretation"></a>

#### (iv) Interpretation

For any fixed number of leaves balanced as in [Proposition 39.6.3(iv)](#part-positive-smoothing-on-the-rectangle-chosen-consequences-and-limits), the contribution at the scale $M$ is a fixed fraction on **each assigned event** as $\xi\to0$. The events are asymptotically disjoint, so the sum of these contributions is bounded below independently of the chosen fixed depth. For arbitrary $t\to\infty,\ t=o(M)$, [(39.6.21)](#equation-assigned-mass-at-the-scale-of-the-statement-2) also says that the integral functional of the whole assigned law on the indicated shifted algebra can be approximated in norm by integration against a bounded **complex** density on the high likelihood part. Indeed extend the estimate $|\ell(v)|\le C\int_H|v|d\sigma+o(1)\|v\|_\infty$ from the diagonal in $L^1({\bf1}_H\sigma)\oplus C(\mathbb T^2)$ by Hahn–Banach, with $H=A_R\cap\{L_R>c_0t\}$. No positivity of this replacement or small variation of the discarded probability follows.

In particular a general factor $v$ cannot be chosen to be the indicator of low likelihood without checking its frequencies or an approximation by the allowed functions. [Proposition 39.6.3](#proposition-positive-smoothing-on-the-rectangle-chosen-by-the-cuts) excludes that part in the limit at **fixed** likelihood. The problem at growing likelihood is to separate it with small analytic cost or to exploit positivity in the moment restriction.

<a id="proposition-dyadic-passage-through-conditional-masses-and-moving-poisson-overlap"></a>

### Proposition 39.6.5. Dyadic passage through conditional masses and moving Poisson overlap (conditional)

We give a quantitative first-norm alternative to the all-level argument [Proposition 38.8.4](power-tests-and-norming-laws.md#proposition-nonconcentration-at-all-projection-levels). This works with the absolute moment defect, without a regular base law or a wandering-space hypothesis. It controls the amount of any moving Poisson component in a hard law, and even components dominated by exponentially large multiples of such kernels. Hypotheses on the availability of near-real slice tests are explicit.

<a id="part-dyadic-passage-through-conditional-masses-and-formulation"></a>

#### (i) Formulation

Use the closed-bidisk row class $m,\delta$, a probability $\sigma$ on the torus, and

$$
h=\sup_{\|J\|_\infty\le1}|\int FJ\,d\sigma|.
$$

 Assume [(39.6.1)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement) with $p=z,\ 0<\epsilon<1/8,\ K\ge1$, and set $\xi=\epsilon+Kh$. At $S_z\le1$ we have this for each fixed tolerance with a uniform budget. Write $\sigma=\sigma_1(dt)\sigma_t(dw)$. Let $\Pi_c$ be the Poisson law at $c\in\mathbb D$, and a point mass when $c\in\mathbb T$.

There is an absolute $a>0$ with the following property. Given any probability $\tau=\tau_1(dt)\tau_t(dw)$ suppose its conditional law is a mixture of at most $d$ probabilities, each dominated by $\exp(a/\epsilon)\Pi_c$ for its **own** $c$. The centers, widths, mixing weights and dominated distributions can all vary measurably in $t$. Then

<a id="equation-dyadic-passage-through-conditional-masses-and-moving-formulation"></a>

$$
\boxed{\qquad
       \|\sigma\wedge\tau\|\le C_{m,\delta}\,d\,\xi^{1/15} .\qquad}
\tag{39.6.25}
$$

 There is no dependence on the first marginal of either measure. Comparison can be in the other direction by assuming [(39.6.1)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement) for $w$. A whole conditional law need not have a finite decomposition for the estimate on a **common part**. For fixed $d$, on sequences with $h\to0$ and the uniform budgets at every tolerance, take this limit first and then $\epsilon\downarrow0$.

The proof will give conditional partitions with the following property. For $\xi$ sufficiently small one may use an integer $J\ge2$ comparable to $\xi^{-1/15}$. Outside first coordinates of $\sigma_1$-mass $O_{m,\delta}(1/J)$, there are at most $2J$ functions $Q_l(t,\cdot)$ in the disk algebra with range in the $2\epsilon$-neighborhood of $[0,1]$, selected measurably. After deleting conditional mass $O(1/J)$ they are each within $1/8$ of binary values, which increase weakly in the order of the functions. Each resulting pattern has conditional mass $O(1/J)$. The functions are chosen before the comparison law. Compare [(38.8.22)](power-tests-and-norming-laws.md#equation-nonconcentration-at-all-projection-levels-splitting-the-terminal-fiber) and the single-component approximation [(13.4.7)](conditional-clusters-and-ambient-bounds.md#equation-moving-poisson-laws-without-a-common-width-result).

<a id="part-dyadic-passage-through-conditional-masses-and-interval-centers"></a>

#### (ii) Interval centers

Use the row error measure $\mathcal E$, the density $f$ of the absolutely continuous part of $\sigma_1$, and $f_0=f+f_1,\ A_*=(\mathcal M f_0^r)^{1/r}$, $r=2/3$, of [Proposition 39.6.1(iii)](#part-vanishing-overlap-with-arbitrary-reweightings-of-fixed-majorants-for-all-the-moving-tests) with $p=z$. Thus $\int A_*\,dm\le C$, and on each dyadic interval $I$ with center point $b_I$ at depth $|I|$ in turns,

$$
\|f_0\|_{r,b_I}\le C\inf_I A_*,\qquad
                   P_{b_I}\ge c/|I|\quad\text{on }I.
$$

 The singular mass of $\sigma_1$ is $O_{m,\delta}(h)$ by [Lemma 39.6.2(ii)](#part-near-contractive-residuals-for-reweighted-slice-application-with-a-prescribed-marginal). All statements below at fixed first coordinates concern the absolutely continuous part. Use a common full-measure set for countably many tests.

For each $I$ take $Q_I=FG_I=1-q_{b_I}$ from [(39.6.1)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement), so $1-Q_I$ vanishes at $z=b_I$. We may use $2K,2\epsilon$ and arrange for this particular row that $Q_I$ is uniformly close to 1 on $I\times\mathbb T$ as $|I|\to0$. Indeed choose a single $u<1$ sufficiently close to one so that $K\sup |F(z,w)-F(uz,w)|\le\epsilon/100$, and replace

$$
G_I(z,w)\ \text{by}\
             G_I(uz,w)/\big(F(b_I,w)G_I(ub_I,w)\big).
$$

 The denominator is within $\epsilon/100$ of one. The new pairing is within $\epsilon$ of the old one at $(uz,w)$, with the required slice value exactly one. Uniform equicontinuity in the first coordinate follows by the fixed dilation, the column bound and continuity of $F$. The rate is allowed to depend on this row. Division by the vanishing factor $z-b_I$ of $1-Q_I$ is valid in the algebra.

Write $\langle R\rangle(t)=\int R(t,w)d\sigma_t(w)$ and $u_I\in[0,1]$ for the nearest point of $[0,1]$ to $Q_I$ on the torus. For some constants $c_I\ge0$, with $c_{\mathbb T}=0$, we have, for **any** other interval $L$, including $L=I$,

<a id="equation-dyadic-passage-through-conditional-masses-and-moving-interval-centers"></a>

$$
\begin{aligned}
  \|f\langle u_I\rangle-c_I\|_{r,b_I}
                         &\le C\sqrt{\xi}\|f_0\|_{r,b_I},\\
  \|f\langle u_L(1-u_I)\rangle\|_{r,b_I}
                         &\le C\sqrt{\xi}\|f_0\|_{r,b_I}.
 \end{aligned}
\tag{39.6.26}
$$

 For the first line use [(39.6.3)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-local-estimate-for-analytic-densities-near) on the analytic density of $z_*((F\sigma-\mathcal E)G_I)$. This differs from $f\langle u_I\rangle$ by at most $C\xi f_0$. Its value at zero vanishes. For the second use $G_L(1-Q_I)$; the density also vanishes at $b_I$, since multiplication by $1-Q_I$ factors through $z-b_I$ with the remaining column in the algebra. The product $Q_L(1-Q_I)$ differs from $u_L(1-u_I)$ by $O(\epsilon)$, and the column costs $O(K)$. This gives [(39.6.26)](#equation-dyadic-passage-through-conditional-masses-and-moving-interval-centers) including the choice of zero constant in the second line. The estimates are for each pair, with no assertion on the norm of a supremum over $L$.

For dyadic neighbors consisting of a child $I$ and its parent $L$, on any point $t\in I$ of the good set,

<a id="equation-dyadic-passage-through-conditional-masses-and-moving-interval-centers-2"></a>

$$
|c_I-c_L|\le C\sqrt{\xi}\, A_*(t).
\tag{39.6.27}
$$

 Indeed compare both first estimates on $I$, using the parent Poisson lower bound there as well. The absolute difference of the two conditional means times $f$ is at most the sum of the two cross products in the second estimate. The reverse cross product uses the parent as its center. This proves [(39.6.27)](#equation-dyadic-passage-through-conditional-masses-and-moving-interval-centers-2) by the quasi-triangle inequality in normalized $L^r(I)$. For almost every $t$, along shrinking intervals containing $t$,

<a id="equation-dyadic-passage-through-conditional-masses-and-moving-interval-centers-3"></a>

$$
\limsup |c_I-f(t)|\le C\sqrt{\xi}\, A_*(t).
\tag{39.6.28}
$$

 Use the terminal uniform convergence in [Proposition 39.6.5(ii)](#part-dyadic-passage-through-conditional-masses-and-interval-centers), differentiation of $f$ in first mean, and the first estimate of [(39.6.26)](#equation-dyadic-passage-through-conditional-masses-and-moving-interval-centers) restricted to $I$. These two assertions use only **local** errors, with no sum over the number of scales traversed.

<a id="part-dyadic-passage-through-conditional-masses-and-summing-over-all-heights"></a>

#### (iii) Summing over all heights

Assume $\xi$ sufficiently small, $J=\lfloor\xi^{-1/15}\rfloor$. Discard $A_*>J f$ at cost $C/J$ in $f\,dm$. At each dyadic height $T=2^k$, $k\in\mathbb Z$, consider

$$
E_T=\{T\le f<2T,\ A_*\le Jf\}.
$$

 For each integer $1\le l\le 2J$, stop down the dyadic tree at the first interval with $c_I\ge lT/J$, keeping those meeting $E_T$ in positive measure. These intervals are disjoint for each $l,T$. On such an interval the overshoot is at most $C\sqrt{\xi}\,JT$ by [(39.6.27)](#equation-dyadic-passage-through-conditional-masses-and-moving-interval-centers-2). In particular two levels cannot be crossed at once. Every earlier level was reached on a unique strict ancestor. At almost every $t\in E_T$, the number $n$ of levels reached satisfies

<a id="equation-dyadic-passage-through-conditional-masses-and-moving-summing-over-all-heights"></a>

$$
f(t)-nT/J\le T/J+C\sqrt{\xi}\,JT
\tag{39.6.29}
$$

 by [(39.6.28)](#equation-dyadic-passage-through-conditional-masses-and-moving-interval-centers-3), also if all levels are reached. There may be decreases between levels. We use only the order of **first** crossings.

For each retained interval the first line of [(39.6.26)](#equation-dyadic-passage-through-conditional-masses-and-moving-interval-centers) implies $f\ge T/(2J)$ on at least half its length. In fact $c_I\ge T/J$ and the exceptional proportion is at most $C(\sqrt\xi J^2)^r<1/2$ for small $\xi$. Thus for each $l$,

<a id="equation-dyadic-passage-through-conditional-masses-and-moving-summing-over-all-heights-2"></a>

$$
\sum_T\sum_{I\ {\rm retained\ at}\ l,T} T |I|
                     \le2\sum_T T\,m\{f\ge T/(2J)\}\le C J,
\tag{39.6.30}
$$

 by a pointwise geometric sum. Set $\gamma=J^{-2}$. In each retained $I$ delete from $E_T\cap I$ the points where any of the following exceeds $\gamma T$:

$$
|f\langle u_I\rangle-c_I|,\qquad
      f\langle u_I(1-u_I)\rangle,\qquad f\langle u_L(1-u_I)\rangle ,
$$

 with $L$ the preceding first crossing, omitting the last term at $l=1$. It is fixed on this interval, so [(39.6.26)](#equation-dyadic-passage-through-conditional-masses-and-moving-interval-centers) applies. By that estimate the deleted length is at most $C(\sqrt\xi J/\gamma)^r |I|$. Its cost in the law summed over all heights and levels is at most

$$
C J^2(\sqrt\xi J^3)^{2/3}
                                  =C J^4\xi^{1/3}\le C/J .
$$

 Thus these deletions and the initial exceptional sets meet the stated bound.

At a remaining first coordinate use $Q_l=Q_{I_l}$ for its successive crossings. The mean of the binary variable ${\bf1}_{u_{I_l}\ge1/2}$ is within $C(\gamma+\sqrt\xi J)$ of $lT/(Jf)$. This follows from the overshoot and $\min(u,1-u)\le2u(1-u)$. The conditional probability of any single backward step is at most $4\gamma$, by the cross product. Also the probability that $Q_l$ differs from the indicated endpoint by more than $1/8$ is at most $C\gamma$, since $2\epsilon$ is small. Discarding all these failures costs $C J\gamma$. The two extreme monotone patterns have mass $O(1/J)$ by the first mean and [(39.6.29)](#equation-dyadic-passage-through-conditional-masses-and-moving-summing-over-all-heights) at the last mean. For each other pattern use the difference of adjacent binary means, adding back the probability of that backward step. This proves the conditional partition assertion. In particular it requires no measurable disintegration by a level varying continuously in $t$.

<a id="part-dyadic-passage-through-conditional-masses-and-poisson-concentration"></a>

#### (iv) Poisson concentration

For a disk algebra function $Q$ with $|\Im Q|\le2\epsilon$, both analytic functions

$$
\exp\big(\pm(Q-Q(c))/(8\epsilon)\big)
$$

 have real part at least $\cos(1/2)$ times their modulus, and value one at $c$. Their means under $\Pi_c$ are one. Hence

<a id="equation-dyadic-passage-through-conditional-masses-and-moving-poisson-concentration"></a>

$$
\Pi_c\{|Q-Q(c)|>1/4\}\le C\exp(-a_0/\epsilon)
\tag{39.6.31}
$$

 for some absolute $a_0>0$ when $\epsilon$ is small. The imaginary difference is at most $4\epsilon$, so one can use the real threshold $1/8$. The boundary point case is immediate. Choose $a=a_0/2$. Every allowed component except for mass $C J\exp(-a/\epsilon)$ therefore differs from its fixed vector of center values by at most $1/4$ in each of the at most $2J$ positions. Among the retained binary patterns it can meet at most one there, since $2(1/8+1/4)<1$.

To pass to the two laws, at each good first coordinate keep the at most $d$ patterns so selected, together with the conditional exceptional set of $\sigma_t$. The $\sigma$-mass used is at most $C(d+1)/J$ including the bad coordinates. The $\tau$-mass outside is at most $C J\exp(-a/\epsilon)$ on the common first coordinates. For precision, use the lesser first marginal $\sigma_1\wedge\tau_1$ to choose simultaneous versions of the conditional descriptions, keeping the $\sigma_1$-full good-or-discarded set and ignoring any remaining singular part of $\tau_1$ relative to $\sigma_1$. Equivalently disintegrate both laws relative to $\sigma_1+\tau_1$ and estimate the lesser conditional densities by the first law on the selected sets and the second on their complements. The latter exponential error is $O(1/J)$ since $\epsilon\le\xi$. This proves [(39.6.25)](#equation-dyadic-passage-through-conditional-masses-and-moving-formulation), enlarging the constant for the remaining values of $\xi$.

<a id="part-dyadic-passage-through-conditional-masses-and-scope"></a>

#### (v) Scope

For any prescribed finite list of the comparison laws, [Lemma 39.6.2(i)](#part-near-contractive-residuals-for-reweighted-slice-a-general-separation-statement) now gives uniform-budget approximation with near-contractive, and then near-real, residual under $S_z\le1$. For this qualitative assertion choose $\epsilon$ sufficiently small for the list and then use the corresponding $K$. Indeed the proof of [(39.6.9)](#equation-near-contractive-residuals-for-reweighted-slice-laws-a-general-separation-statement-3)–[(39.6.10)](#equation-near-contractive-residuals-for-reweighted-slice-laws-a-general-separation-statement-4) works with the fifteenth power root in [(39.6.25)](#equation-dyadic-passage-through-conditional-masses-and-moving-formulation), using the thirtieth power root after taking the Hellinger integral and changing the budget accordingly. A fixed convex class with the same component bound also works. Optimizing over arbitrary mixtures of a moving number of different comparison laws would require a new estimate. The conclusion neither gives a rate for $K(\epsilon)$ nor excludes arbitrarily many components.

The passage through levels uses a single coordinate. The labels were obtained without a Wold model and were tested at the actual conditional laws, including atomic parts. One can ask whether the conditional pattern must also be typical under the first marginal in a cell where the analytic density is nearly constant, allowing the use of the same absence of overlap on restricted laws.

<a id="proposition-local-comparison-by-complex-slice-measures-in-a-sector"></a>

### Proposition 39.6.6. Local comparison by complex slice measures in a sector (conditional)

We extend [(39.6.2)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement-2) to laws having local comparisons which can change completely from one arc to the next. An entropy bound is enough. The comparison may use the **variation** of a complex measure in a fixed strict sector with analytic conditional moments. The aperture restriction is tested below.

<a id="part-local-comparison-by-complex-slice-measures-local-condition-and-overlap"></a>

#### (i) Local condition and overlap

Use $F,p,\sigma,h,\epsilon,K$ from [Proposition 39.6.1(i)](#part-vanishing-overlap-with-arbitrary-reweightings-of-statement) with [(39.6.1)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement), and $\xi=\epsilon+Kh$. A comparison kernel on the fibers $p=t$ is obtained as follows. Let $B_t$ be measurable finite complex measures there, with $\int\|B_t\|\,dm(t)<\infty$, nonzero for a.e. $t$, and

<a id="equation-local-comparison-by-complex-slice-measures-in-local-condition-and-overlap"></a>

$$
|\arg(dB_t/d|B_t|)|\le\pi/2-\theta,\qquad
     t\longmapsto\int v\,dB_t\ \in H^1(\mathbb T)\quad (v\in A).
\tag{39.6.32}
$$

 Here $0<\theta\le\pi/2$ is fixed, and $A$ is the bidisk algebra. We take $\lambda_t=|B_t|/\|B_t\|$. For example a probability $\rho$ annihilating $pA$ has Haar marginal and its conditionals qualify. More generally one may multiply them by any $W\in\overline A^{L^1(\rho)}$ whose values satisfy the sector condition and which gives nonzero conditional norm a.e. Indeed each moment of the approximants has vanishing strictly negative frequencies by $\rho\perp pA$, and the moments converge in first norm. Taking $W=(1-\psi)^{-\alpha}$ with any algebra $\|\psi\|<1$ and any fixed $0<\alpha<1$ allows constants independent of the distance of the range of $\psi$ from one. Positive convex mixtures of normalized kernels are also allowed in the local condition.

Write $\tau=\int g(t)\tau_t\,dm(t)$ for a probability on the torus, $p=t$, $g$ arbitrary, specifying conditionals on the zero set of $g$ to suit the condition. There are constants $a_\theta>0,\ C_\theta<\infty$ as follows. Suppose on each dyadic interval $I$, including the whole circle, one can choose a comparison kernel or a fixed mixture of them, $\lambda^I$, with

<a id="equation-local-comparison-by-complex-slice-measures-in-local-condition-and-overlap-2"></a>

$$
\frac1{|I|}\int_I
      \|(\tau_t-\exp(a_\theta/\epsilon)\lambda_t^I)_+\|\,dm(t)
                         \le\omega .
\tag{39.6.33}
$$

 Here the positive part is the excess of two measures, and mixing coefficients in each such mixture are independent of $t$. Then

<a id="equation-local-comparison-by-complex-slice-measures-in-local-condition-and-overlap-3"></a>

$$
\boxed{\quad\|\sigma\wedge\tau\|
                   \le C_\theta(\xi^{1/5}+\sqrt\omega).\quad}
\tag{39.6.34}
$$

 In particular if the mean of the conditional relative entropies on each such interval is bounded by $D$, for the respective comparisons, one may take $\omega=C_\theta\epsilon(D+1)$. For probability densities $u=d\tau_t/d\lambda_t^I$ the integral of $u\log u$ over $u<1$ is at least $-1/e_{\rm nat}$, while on $u>\exp(a_\theta/\epsilon)$ the integrand dominates $a_\theta u/\epsilon$. This proves the assertion, with infinite entropy when absolute continuity fails. A selection of one of $d$ fixed kernels depending arbitrarily on $t$ also works with $\omega=0$ when $d\le\exp(a_\theta/\epsilon)$, by comparing to the uniform mixture. For general $S_z\le1$ use [(39.6.1)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement) at any fixed small tolerance for $p=z,w,zw$, first sending $h$ to zero with this budget fixed.

<a id="part-local-comparison-by-complex-slice-measures-exponential-estimate-on-the-fibers"></a>

#### (ii) Exponential estimate on the fibers

For $b\in\mathbb D$, set $q=q_b$ from [(39.6.1)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement) and $u=\theta/(2\epsilon)$. The two boundary functions

$$
D(t)=\int dB_t,\qquad
                   N(t)=\int e^{u q}dB_t
$$

 are in $H^1$, and their analytic values at $b$ agree since $e^{u q}-1\in\beta_b(p)A$. They lie in the sector of half-angle $\pi/2-\theta/2$, by $|\Im q|\le\epsilon$, and have strictly positive real part in the disk by Poisson averaging. The analytic square root $V=\sqrt{N/D}$ with the difference of the two arguments halved has

$$
V(b)=1,\qquad \Re V\ge\sin(\theta/2)|V|,\qquad
      |V(t)|\ge\left(\sin(\theta/2)
                        \int e^{u\Re q}d\lambda_t\right)^{1/2}
$$

 on the boundary for the last inequality. This uses $|D(t)|\le\|B_t\|$ and the sector lower bound on the real part of the numerator. The mean against $P_b$ of the boundary real part of $V$ is at most one, by positivity and Fatou applied on expanding circles. No inverse norm or outer assumption on $D$ is used. It follows, by bounding a probability by its square root, that

<a id="equation-local-comparison-by-complex-slice-measures-in-exponential-estimate-on-the-fibers"></a>

$$
\int P_b(t)\lambda_t\{\Re q>1/4\}\,dm(t)
                          \le C_\theta e^{-\theta/(16\epsilon)}.
\tag{39.6.35}
$$

 Mixtures retain this estimate by positivity. With $a_\theta=\theta/32$, [(39.6.33)](#equation-local-comparison-by-complex-slice-measures-in-local-condition-and-overlap-2) and the Poisson lower bound on $I$ give

<a id="equation-local-comparison-by-complex-slice-measures-in-exponential-estimate-on-the-fibers-2"></a>

$$
\frac1{|I|}\int_I \tau_t\{\Re q_{b_I}>1/4\}\,dm(t)
                         \le\omega+C_\theta e^{-a_\theta/\epsilon}.
\tag{39.6.36}
$$

 Only this last statement on a single interval at a time will be needed.

<a id="part-local-comparison-by-complex-slice-measures-the-level-argument-with-an-exceptional-probability"></a>

#### (iii) The level argument with an exceptional probability

As in [Proposition 39.6.1(iii)](#part-vanishing-overlap-with-arbitrary-reweightings-of-fixed-majorants-for-all-the-moving-tests)–[Proposition 39.6.1(iv)](#part-vanishing-overlap-with-arbitrary-reweightings-of-level-sets) put $p_*(\sigma\wedge\tau)=s\,dm$, take $f_0$ and the maximal majorant $A_*$ there of bounded first norm, and use the densities $H_b$ with constants $c_b$ as in [(39.6.5)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-fixed-majorants-for-all-the-moving-2), $c_0=0$. The absolute error in the row pairing is still bounded by $Kh f_0$ after taking absolutely continuous parts. If $B_b(t)=\tau_t\{\Re q_b>1/4\}$, the new lower bound is

$$
\Re H_b(t)\ge \tfrac34(s(t)-g(t)B_b(t))
                                               -\xi f_0(t).
$$

 Indeed we may integrate over the common measure away from the exceptional set, and on all remaining mass use $\Re(1-q_b)\ge-\epsilon$. The upper bound $|H_b|\le(1+\xi) f_0$ holds as before.

Take $R=(\xi^{1/5}+\sqrt\omega)^{-1}$, assuming $R$ large depending on $\theta$. On the level $T\le s<2T$ retain the points with $A_*,g\le Rs$. The total discarded integral of $s$ is $O(1/R)$. If an interval $I$ has retained proportion at least $C_\theta'/R$, then $\|f_0\|_{r,b_I}\le C R T,\ r=2/3$. The proportions where $|H_{b_I}-c_{b_I}|>T/8$ on $I$ or on its parent are at most $C(R\sqrt\xi)^r\le C/R$, by [(39.6.5)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-fixed-majorants-for-all-the-moving-2). The proportion in $I$ where $B_{b_I}>1/(8R)$ is at most $C_\theta R(\omega+e^{-a_\theta/\epsilon})\le C_\theta''/R$ by [(39.6.36)](#equation-local-comparison-by-complex-slice-measures-in-exponential-estimate-on-the-fibers-2). Thus some retained point avoids both tests if $C_\theta'$ is chosen sufficiently large. Since $g\le Rs$, it gives $c_{b_I}\ge T/2$ for $R$ large. The whole circle cannot qualify. At least half the parent has $f_0\ge T/8$. Maximal parents and the geometric sum over dyadic $T$ now bound the retained integral by $C_\theta R^{-1}\int f_0\,dm$, exactly as for [(39.6.6)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-level-sets). This proves [(39.6.34)](#equation-local-comparison-by-complex-slice-measures-in-local-condition-and-overlap-3).

When the errors $\omega$ can be made uniformly small as $\epsilon\downarrow0$, [Lemma 39.6.2(i)](#part-near-contractive-residuals-for-reweighted-slice-a-general-separation-statement) gives simultaneous near-real residuals small in second norm on any compact convex family obeying these hypotheses, using the additional constant error in the Hellinger estimate before the choice of budget. Explicitly choose $L,\eta$ there, make $C_\theta\sqrt L\,\omega^{1/4}\le\eta$, and then impose the other tolerance requirement there at the same $\epsilon$.

<a id="part-local-comparison-by-complex-slice-measures-a-test-at-the-limiting-angle"></a>

#### (iv) A test at the limiting angle

For the tail argument the strict aperture matters. With $p=z,\ b=0$, take Haar conditionals in $w$, $B_t(dw)=(1-r t w)^{-1}dm(w)$, $r\uparrow1$. Put $L=\log(1/(1-r))$. The analytic test

$$
q(z,w)=\log(1/(1-rzw))/L
$$

 lies in $zA$ within $C/L$ of $[0,1]$, using the principal logarithm. It even comes from $1-FG$ for $F=1$. The integral of $|1-r t w|^{-1}$ is comparable to $L$, using the angular distance to $tw=1$. The part at angular distances between $1-r$ and $(1-r)^{1/2}$ is also comparable to $L$, and has $\Re q>1/4$ for large $L$. Hence [(39.6.35)](#equation-local-comparison-by-complex-slice-measures-in-exponential-estimate-on-the-fibers) cannot hold uniformly just from positive real part. This example only defeats the auxiliary tail assertion for the chosen tests. In particular it has an immediate exact inverse.

The main missing point is finding such local comparisons for unrestricted laws. Even with the exponential allowance the hypothesis must hold down to all needed scales. One can ask whether one can obtain a different source of the tail bound using the positivity of the particular norming row on conditioned submeasures, or force many disjoint failures of the comparison by the successive levels in [Proposition 39.6.5](#proposition-dyadic-passage-through-conditional-masses-and-moving-poisson-overlap).

<a id="proposition-positive-slice-laws-at-the-actual-cuts-of-an-arbitrary"></a>

### Proposition 39.6.7. Positive slice laws at the actual cuts of an arbitrary probability (conditional)

We convert a small absolute row functional to an approximation by positive **exact** slice laws, one for each selected center. No global regularity, relative defect or outer normalization of the first marginal is required. The new estimate is local in a power below one, so its size has one common integrable maximal bound. The Hilbert calculation is related to [(36.1.4)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar)–[(36.1.6)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar-3).

<a id="part-positive-slice-laws-at-the-actual-the-statement"></a>

#### (i) The statement

Use the notation of [Proposition 39.6.1](#proposition-vanishing-overlap-with-arbitrary-reweightings-of-slice-laws), with [(39.6.1)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement), $p$ algebra inner, $\sigma$ an arbitrary torus probability, $h$ its absolute defect for $F$, and $\xi=\epsilon+Kh\le1$. Put $Q_b=1-q_b=FG_b$. Take the row measure $\mathcal E$ there of variation $h$ with $F\sigma-\mathcal E$ annihilating all algebra columns, and put

$$
\Lambda=\sigma+K|\mathcal E|,\qquad
       \mathcal H=\overline A^{L^2(\Lambda)},\qquad
       W=\mathcal H\ominus p\mathcal H .
$$

 Write $X\in H^2(W)$ for the pure part of $1$ in the Wold decomposition for the isometry $M_p$. The unitary summand is allowed. For $a\in W$ denote its physical realization by $\widetilde a$. Put

$$
\Phi_b=\widetilde{X(b)},\quad d_b=\|X(b)\|^2,\qquad
                   \rho^b=|\Phi_b|^2\Lambda .
$$

 Then $\rho^b$ is positive of mass $d_b$ and annihilates $pA$. Its $p$-marginal is $d_b\,dm$. These assertions are exact, including when $d_b=0$, by orthogonality to $p\mathcal H$.

Disintegrate the absolutely continuous parts over $p=t$, writing $\sigma(dt,ds)=dm(t)\,\sigma[t](ds)$ there, with the marginal density $f(t)$ **included** in $\sigma[t]$. Likewise use $\rho^b[t]$ and $\Lambda[t]$. Let $f_1$ denote the absolutely continuous density for $|\mathcal E|/h$, using zero if $h=0$, and $f_0=f+f_1$. Set

$$
r=2/3,\quad \|u\|_{a,b}=(\int P_b |u|^a dm)^{1/a},\qquad
                     B_b=\|f_0\|_{r,b}.
$$

 Let $u_b$ be a nearest point in $[0,1]$ to $Q_b$, and $D_b=\{\Re Q_b\ge1/2\}$. Then, with absolute constants,

<a id="equation-positive-slice-laws-at-the-actual-cuts-the-statement"></a>

$$
\begin{aligned}
 \left\|\left(\int |Q_b-\Phi_b|^2d\Lambda[t]\right)^{1/2}
                                      \right\|_{2r,b}
                    &\le C\xi^{1/6}\sqrt{B_b},\\
 \boxed{\quad\left\|\,\|\mathbf1_{D_b}\sigma[t]-\rho^b[t]\|_{\rm TV}
                                      \right\|_{r,b}
                    \le C\xi^{1/6} B_b .\quad}
\end{aligned}
\tag{39.6.37}
$$

 The second assertion holds with $u_b$ in place of the indicator. In [Proposition 39.6.5](#proposition-dyadic-passage-through-conditional-masses-and-moving-poisson-overlap) with $p=z$, the same $\Lambda$ works for the dilated and corrected tests on taking $2K,2\epsilon$ at the start. In particular $\sup_{I\ni t} B_{b_I}$ has bounded first norm by [Proposition 39.6.1(iii)](#part-vanishing-overlap-with-arbitrary-reweightings-of-fixed-majorants-for-all-the-moving-tests). The use of $P_b f_0$ in place of this power mean would lose the maximal estimate.

<a id="part-positive-slice-laws-at-the-actual-pairings-in-the-two-summands"></a>

#### (ii) Pairings in the two summands

The Wold decomposition writes $\mathcal H$ as the sum of $\bigoplus_{j\ge0}p^j W$ and $\mathcal H_u=\bigcap_{j\ge0}p^j\mathcal H$, and each algebra multiplier leaves the latter invariant. For pure vectors the physical pairing pushed to $p=t$ equals the boundary $H^2(W)$ pairing times Haar. Its cross pairing with any unitary vector vanishes as a measure. Indeed this follows on all Fourier coefficients by shifting one factor by powers of $p$, using the reducing decomposition, and then by uniqueness. In particular the density of the squared physical norm of any vector on the absolutely continuous part equals the sum of the pure squared norm function and the unitary squared norm density.

Fix $b$, abbreviate $Q=Q_b,\ G=G_b$, and define the scalar complex measure

$$
M=(F\sigma-\mathcal E)G.
$$

 Its density relative to $\Lambda$ is bounded, and

<a id="equation-positive-slice-laws-at-the-actual-cuts-pairings-in-the-two-summands"></a>

$$
|dM/d\Lambda|^2\,d\Lambda
                        \le |Q|^2d\sigma+K\,d|\mathcal E| .
\tag{39.6.38}
$$

 This is convexity of the square on the two summands. Its pairing without conjugation with every vector in $\mathcal H$ vanishes by continuity. For every $y\in\mathcal H$, $p_*(y M)$ therefore has an analytic first-norm density with zero constant term by the F. and M. Riesz theorem. For $y\in\mathcal H_u$ it is identically zero, since even multiplication by negative powers keeps $y$ in $\mathcal H$.

Call the density for $y=1$ simply $H$, and the row of densities on $W$ call $L$. Thus

<a id="equation-positive-slice-laws-at-the-actual-cuts-pairings-in-the-two-summands-2"></a>

$$
H=L X,\qquad
      \|L(t)\|^2\le j(t)+Kh f_1(t),\qquad
          j(t)=\int |Q|^2d\sigma[t].
\tag{39.6.39}
$$

 For the inequality use [(39.6.38)](#equation-positive-slice-laws-at-the-actual-cuts-pairings-in-the-two-summands) and conditional Cauchy on each unit wandering vector, of squared conditional norm one. Use a countable dense set of vectors to obtain a simultaneous bound. Thus $L$ is an analytic Hardy row in second norm. The identity follows by first testing finite sums $p^j\widetilde a_j$ in the pure summand, then by first-norm continuity, with no contribution from $\mathcal H_u$. On the other hand the pure function $Y$ of $Q\cdot1$ has $Y(b)=X(b)$, by $Q-1\in\beta_b(p)A$ and the reducing decomposition. In particular none of these identities asserts that $1$ belongs to the pure summand.

<a id="part-positive-slice-laws-at-the-actual-nearly-sharp-evaluation-in-a-power-greater-than-one"></a>

#### (iii) Nearly sharp evaluation in a power greater than one

From [(39.6.3)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-local-estimate-for-analytic-densities-near)–[(39.6.5)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-fixed-majorants-for-all-the-moving-2), there is $c=c_b\ge0$ with

<a id="equation-positive-slice-laws-at-the-actual-cuts-nearly-sharp-evaluation-in-a-power"></a>

$$
\|H-c\|_{r,b}+|H(b)-c|\le C\sqrt\xi B_b,\qquad
        \left\|\,\int u_b\,d\sigma[t]-c\,\right\|_{r,b}
                                      \le C\sqrt\xi B_b .
\tag{39.6.40}
$$

 The point estimate uses subharmonicity. The density from $G(1-Q)$ vanishes at $b$, just as in [(39.6.26)](#equation-dyadic-passage-through-conditional-masses-and-moving-interval-centers), so $\|\int u_b(1-u_b)d\sigma[t]\|_{r,b}\le C\sqrt\xi B_b$. Hence

$$
\|j-c\|_{r,b}+
 \left\|\,\int\big||Q|^2-\mathbf1_{D_b}\big|d\sigma[t]\right\|_{r,b}
                                            \le C\sqrt\xi B_b .
$$

 Indeed $|Q|^2$ differs from $u_b^2$ by $O(\epsilon)$ and $\min(u_b,1-u_b)\le2u_b(1-u_b)$. Also $c\le C B_b$.

Let $V(t)$ be $Y(t)$ with one extra coordinate equal to the nonnegative square root of the unitary squared norm density of $Q\cdot1$. Then

$$
\|V(t)\|^2=\int |Q|^2d\Lambda[t]\le j(t)+4Kh f_1(t).
$$

 Put $s=2r=4/3,\ E=C\xi^{r/2} B_b^r$. By the power inequality $|u^r-v^r|\le|u-v|^r$ for nonnegative numbers, [(39.6.39)](#equation-positive-slice-laws-at-the-actual-cuts-pairings-in-the-two-summands-2), and analytic evaluation at $b$,

$$
\|L(b)\|^s\le c^r+E,\quad
 d_b^r\le\int P_b\|V\|^s dm\le c^r+E,\qquad
                   |H(b)|^r\ge c^r-E .
$$

 But $|H(b)|^{2r}\le \|L(b)\|^s d_b^r$. Thus $d_b^r\ge c^r-3E$ by division when $c^r>E$, and trivially otherwise.

For $a=(X(b),0)$ we have $\int P_b\Re\langle V-a,a\rangle dm=0$. Apply the inequality

<a id="equation-positive-slice-laws-at-the-actual-cuts-nearly-sharp-evaluation-in-a-power-2"></a>

$$
\|v\|^s-\|a\|^s-s\|a\|^{s-2}\Re\langle v-a,a\rangle
    \ \ge\ \frac{s(s-1)}2\,
          \frac{\|v-a\|^2}{(\|v\|+\|a\|)^{2-s}} .
\tag{39.6.41}
$$

 It follows by integrating the lower bound for the real Hessian along the segment, or by first adding a positive constant inside the squared norms and passing to the limit. Use the continuous zero conventions. Integrate against $P_b$ to bound the last quotient in first mean by $CE$. Hölder with exponents $2/s,\ 2/(2-s)$ yields

$$
\|V-a\|_{s,b}
          \le C E^{1/2}\big(\|V\|_{s,b}+\|a\|\big)^{1-s/2}
          \le C\xi^{1/6} B_b^{1/2}.
$$

 By the conditional pairing statement this is the first line of [(39.6.37)](#equation-positive-slice-laws-at-the-actual-cuts-the-statement). For the second use Cauchy in each fiber on the difference of the squares of $Q,\Phi_b$, and Hölder on the base at exponent $2r$ for the two factors. The added term $|Q|^2 K|\mathcal E|$ has marginal density of $r$-quasinorm at most $4Kh B_b$, and the indicator error was already estimated. This proves [(39.6.37)](#equation-positive-slice-laws-at-the-actual-cuts-the-statement).

<a id="part-positive-slice-laws-at-the-actual-scope-of-this-representation"></a>

#### (iv) Scope of this representation

In particular it is the selected part of the **actual** law that is close, locally and in total variation on fibers, to a slice law whose mass is almost the constant in [(39.6.26)](#equation-dyadic-passage-through-conditional-masses-and-moving-interval-centers). No choice of the comparator depends on a test function after choosing the cut. For $\sigma$ already satisfying $M_F^*1=o(1)$ in its own analytic space, [(36.1.4)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar)–[(36.1.5)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar-2) give related bounds in the Poisson second mean with an error involving that adjoint's local second mean. Here only the absolute functional is used, and no loss from the maximal function of a first power is incurred.

The laws $\rho^b$ can differ completely at nonadjacent centers. At $b=0$ [(39.6.40)](#equation-positive-slice-laws-at-the-actual-cuts-nearly-sharp-evaluation-in-a-power) permits $c=0$, and the local assertion provides no positive lower bound on the full overlap in [Proposition 39.6.1](#proposition-vanishing-overlap-with-arbitrary-reweightings-of-slice-laws). One possibility is to exploit the fact that every $\Phi_b$ is in a single wandering space. Its squared modulus gives a probability after normalization and all their mutual fiber inner products are constant. How many directions are needed to represent a substantial fraction of these cut masses in the order of limits of [Proposition 39.6.5](#proposition-dyadic-passage-through-conditional-masses-and-moving-poisson-overlap)?

<a id="section-relative-overlap-and-prediction-tests"></a>

## 39.7. Relative overlap and prediction tests

The overlap estimate in [Proposition 39.7.1](#proposition-exponential-overlap-bound-under-a-relative-row-inequality) absorbs a relative error when its coefficient times the cut budget is sufficiently small. The absolute error still enters a power loss. The linear penalty in [Proposition 39.7.3](#proposition-linear-penalty-duality-for-relative-overlap) provides a dual formulation. In [Proposition 39.7.4](#proposition-pointwise-power-transfer-and-products-of-moving-zeros) multiplicity of factors and the number of their centers have different bounds.

<a id="proposition-exponential-overlap-bound-under-a-relative-row-inequality"></a>

### Proposition 39.7.1. Exponential overlap bound under a relative row inequality (conditional)

The argument applies under the near-real slice hypothesis. We separate the coefficient of the relative error from the absolute error in [Proposition 39.6.1](#proposition-vanishing-overlap-with-arbitrary-reweightings-of-slice-laws). A sufficiently small **fixed** relative coefficient times the cut budget is absorbed in a sector. Only the absolute error enters the power loss. This also gives a bound at a single tolerance with its actual budget.

<a id="part-exponential-overlap-bound-under-a-relative-quantifiers"></a>

#### (i) Quantifiers

Use $F,p$ and the slice tests [(39.6.1)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement). Write $\eta$ for the tolerance of these tests, $K\ge1$ for their bound, $q_b=1-FG_b\in\beta_b(p)A$, with $\operatorname{dist}(q_b,[0,1])\le\eta$ on the whole closed bidisk, for each $b\in\mathbb D$. Let $\sigma$ be a torus probability and suppose for all algebra columns

<a id="equation-exponential-overlap-bound-under-a-relative-row-quantifiers"></a>

$$
\left|\int FJ\,d\sigma\right|
                   \le \lambda\int |J|\,d\sigma+\epsilon\|J\|_\infty ,
             \qquad \lambda,\epsilon\ge0.
\tag{39.7.1}
$$

 There exist absolute constants $c_*,c,C>0$ such that for $0<\eta\le c_*,\ K\lambda\le c_*$, every probability $\rho\perp pA$, and any first density $g\ge0,\ \int g\,dm=1$,

<a id="equation-exponential-overlap-bound-under-a-relative-row-quantifiers-2"></a>

$$
\boxed{\qquad
          \|\sigma\wedge(g(p)\rho)\|
                   \le C\left(e^{-c/\eta}+(K\epsilon)^{3/40}\right).
              \qquad}
\tag{39.7.2}
$$

 In particular at $M=C_F\ge K/c_*$ a norming probability from [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects) satisfies this with no second term. There is no rate assumption on the growth of $K$. Under $S_z\le1$ the slice input holds at each fixed tolerance for $p=z,w$, and also for $zw$ by [Proposition 39.6.1(i)](#part-vanishing-overlap-with-arbitrary-reweightings-of-statement). The fixed row, its probability and all constants in [(39.7.1)](#equation-exponential-overlap-bound-under-a-relative-row-quantifiers) refer to the same parent.

The comparison in [(39.7.2)](#equation-exponential-overlap-bound-under-a-relative-row-quantifiers-2) can be replaced by any $g(t)\tau_t\,dm(t)$ on the fibers $p=t$ such that for every dyadic interval $I$, with center point $b_I$ at radial depth $|I|$ in turns,

<a id="equation-exponential-overlap-bound-under-a-relative-row-quantifiers-3"></a>

$$
\frac1{|I|}\int_I \tau_t\{\Re q_{b_I}>1/4\}\,dm(t)\le \omega .
\tag{39.7.3}
$$

 In this case add $C\omega^{3/40}$ to the right hand side. By [(39.6.35)](#equation-local-comparison-by-complex-slice-measures-in-exponential-estimate-on-the-fibers)–[(39.6.36)](#equation-local-comparison-by-complex-slice-measures-in-exponential-estimate-on-the-fibers-2) this includes its local sector comparisons, even with an exceptional probability, with constants depending on the prescribed aperture.

<a id="part-exponential-overlap-bound-under-a-relative-multipliers-and-sector-bounds"></a>

#### (ii) Multipliers and sector bounds

Fix a large absolute $L$, for example $1024$, and set

$$
u(q)=\frac1{1+\exp((q-1/2)/(L\eta))},\qquad
    a(q)=\frac{u(q)-u(1)}{u(0)-u(1)},\qquad
    \mu=C_0\exp(-c_0/\eta).
$$

 The constants in $\mu$ are chosen so all the following exponential remainders are bounded by it, with $c_0>0$ small. For instance take $c_0=1/(16L)$. The denominator in the normalization is positive and tends to 1. On the neighborhood of [(39.6.1)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement),

<a id="equation-exponential-overlap-bound-under-a-relative-row-multipliers-and-sector-bounds"></a>

$$
\begin{aligned}
  &a(0)=1,\quad a(1)=0,\quad |a|\le 2,\quad
    \operatorname{dist}(a,S_{1/L})\le\mu,\quad
                 |a-1|\le\mu\quad(\Re q\le1/4),\\
  &\left|\frac{a(q)}{1-q}\right|\le C_1(|a(q)|+\mu),\qquad
          S_\theta=\{r e^{iv}:r\ge0,\ |v|\le\theta\}.
 \end{aligned}
\tag{39.7.4}
$$

 Indeed the exponential lies in $S_{1/L}$. Adding 1 and inverting keeps the sector, with modulus at most 1. The normalization error is exponentially small. For $\Re q\le3/4$ use $|1-q|\ge1/4$, and elsewhere integrate the exponentially small derivative to 1. The quotient is holomorphic with the removable value.

Extending the functional on the diagonal in $L^1(\sigma)\oplus C(\mathbb T^2)$ with the costs in [(39.7.1)](#equation-exponential-overlap-bound-under-a-relative-row-quantifiers) gives a row $E$ of norm at most $\lambda$ almost everywhere for $\sigma$, and a row measure $\mathcal E$ of variation at most $\epsilon$, with $(F-E)\sigma-\mathcal E$ annihilating all algebra columns. Use the corresponding single space if either coefficient vanishes. Write $f\,dm$ and $f_1\,dm$ for the absolutely continuous parts of $p_*\sigma$ and $p_*(|\mathcal E|/\epsilon)$, respectively, using zero in the latter at $\epsilon=0$. Put $f_0=f+f_1$. Thus $\int f_0\le2$.

The measure obtained by multiplying this annihilator by $G_b a(q_b)/(1-q_b)$ and pushing to $p=t$ has all analytic moments zero, hence analytic first-norm density $H_b$ with $H_b(0)=0$ by the one-variable measure theorem. With

$$
\Delta=\mu+K\epsilon+\omega,\qquad \theta=1/32 ,
$$

 taking absolutely continuous parts gives for small enough $c_*$ and $\Delta\le1$

<a id="equation-exponential-overlap-bound-under-a-relative-row-multipliers-and-sector-bounds-2"></a>

$$
\operatorname{dist}(H_b,S_\theta)\le C_2\Delta f_0,\qquad
                   |H_b|\le C_2 f_0 .
\tag{39.7.5}
$$

 Indeed the pointwise value from $(F-E)\sigma$ is $a(q_b)$ plus an error of modulus at most $C_1\lambda K(|a(q_b)|+\mu)$. The part proportional to $|a|$ fits inside the larger sector up to $O(\mu)$ by [(39.7.4)](#equation-exponential-overlap-bound-under-a-relative-row-multipliers-and-sector-bounds). This estimate passes to fiber integrals by convexity of the sector. The absolute error costs $C_3 K\epsilon f_1$. Furthermore for the common mass with the comparison law write $s\,dm=p_*(\sigma\wedge\tau)$, where $\tau=g(t)\tau_t\,dm(t)$. Then

<a id="equation-exponential-overlap-bound-under-a-relative-row-multipliers-and-sector-bounds-3"></a>

$$
\Re H_b\ge \tfrac12(s-g B_b)-C_3\Delta f_0,\qquad
                    B_b(t)=\tau_t\{\Re q_b>1/4\}.
\tag{39.7.6}
$$

 On the common part outside that set use $|a-1|\le\mu$ and the error estimate. On the rest the same sector argument gives the lower bound $-C_3\mu$ on the first summand. For $\tau_t=\rho_t$ one can take $\omega\le C_4\mu$ in [(39.7.3)](#equation-exponential-overlap-bound-under-a-relative-row-quantifiers-3). In fact $e^{q_b/(2\eta)}-1\in\beta_b(p)A$, so

$$
\int P_b(p)e^{q_b/(2\eta)}\,d\rho=1
$$

 by $P_b(t)\beta_b(t)=(1-|b|^2)t/(1-\bar b t)^2$. Taking real parts gives $\int P_b B_b\,dm\le e^{-1/(8\eta)}/\cos(1/2)$, proving the assertion.

<a id="part-exponential-overlap-bound-under-a-relative-straightening-a-small-sector-locally"></a>

#### (iii) Straightening a small sector locally

For each fixed $b$, project the argument of $H_b$ to $[-\theta,\theta]$ using argument zero at zero, obtaining $\phi$. Take the analytic Poisson integral $\Phi$ with real part the Poisson extension of $\phi$, with $\Im\Phi(b)=0$, and let $D=\exp(i\Phi)$. Then $|D(b)|=1,\ |\arg D|\le\theta$, and the boundary argument equals $\phi$ almost everywhere. The real parts of $D^{16}$ and $D^{-16}$ dominate $\cos(16\theta)$ times their moduli throughout the disk. Thus $D,1/D$ are in $H^{16}$, and

<a id="equation-exponential-overlap-bound-under-a-relative-row-straightening-a-small-sector-locally"></a>

$$
\int P_b |D|^{\pm16}dm\le 2.
\tag{39.7.7}
$$

 Use circle means and Fatou, or the positive harmonic functions at $b$. The boundary quotient $J=H_b/D$ has distance to the positive ray at most $C_2\Delta f_0/|D|$. Indeed the nearest ray in the sector is the chosen one, allowing its vertex.

Write $r=2/3,\ r_0=4/5,\ B=\|f_0\|_{r_0,b}$, with Poisson probability in the norms. Hölder using $1/r=1/r_0+1/4$ gives

$$
\|J\|_{r,b}\le C_5 B,\quad
            \|\operatorname{dist}(J,[0,\infty))\|_{r,b}
                                                   \le C_5\Delta B.
$$

 There is a real $d\ge0$, zero if $b=0$, such that

<a id="equation-exponential-overlap-bound-under-a-relative-row-straightening-a-small-sector-locally-2"></a>

$$
\|J-d\|_{r,b}\le C_6\sqrt\Delta\, B .
\tag{39.7.8}
$$

 For the use of [(39.6.3)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-local-estimate-for-analytic-densities-near) here, one must check the Hardy exponent after division. Factor $H_b=B_1 u^2$ with inner $B_1$, $u\in H^2$, omitting the zero case. Then $J=B_1 v^2,\ v=u/\sqrt D\in H^{32/17}$ by [(39.7.7)](#equation-exponential-overlap-bound-under-a-relative-row-straightening-a-small-sector-locally). After centering at $b$, both $v,B_1v$ belong to $H^{4/3}$, which suffices. Project $B_1v-\bar v$ to nonnegative and negative frequencies, using

$$
|B_1v-\bar v|^2=2(|J|-\Re J).
$$

 This bounds $\|B_1v-\overline{v(0)}\|_{4/3}$ and $\|v-v(0)\|_{4/3}$ by $C\|\operatorname{dist}(J,[0,\infty))\|_r^{1/2}$ in the centered variables. Multiplying the factors as in [Proposition 39.6.1](#proposition-vanishing-overlap-with-arbitrary-reweightings-of-slice-laws) proves [(39.7.8)](#equation-exponential-overlap-bound-under-a-relative-row-straightening-a-small-sector-locally-2) with $d=|v(0)|^2$. When $J$ vanishes at the center, one can choose $d=0$ by the same estimates, using the mean of the first difference when $v(0)\ne0$. Thus first-norm boundary integrability of the quotient has not been presumed.

<a id="part-exponential-overlap-bound-under-a-relative-level-argument"></a>

#### (iv) Level argument

Use $A_*=(\mathcal M f_0^{r_0})^{1/r_0}$ as in [Proposition 39.6.1(iii)](#part-vanishing-overlap-with-arbitrary-reweightings-of-fixed-majorants-for-all-the-moving-tests). It has bounded first norm, dominates $f_0$ almost everywhere and satisfies $B\le C_7\inf_I A_*$ at $b=b_I$. Take $R=\Delta^{-1/10}$, assuming it sufficiently large. Discard $A_*>Rs$ or $g>Rs$ at total common mass $O(1/R)$. For a dyadic $T>0$ let $E_T$ be the remaining set with $T\le s<2T$.

Suppose $I$ has proportion at least $1/R$ in $E_T$. Then $B\le C_8 RT$. On $I$, the proportions of the sets

$$
\{B_b>1/(8R)\},\qquad \{|D|>R^{1/4}\},\qquad
               \{|J-d|>T/(16 R^{1/4})\}
$$

 are at most $C R\omega,\ C R^{-4},\ C(\sqrt\Delta R^{5/4})^{2/3}$, respectively. These sum to $o(1/R)$ by the choice of $R$. At a remaining point of $E_T\cap I$, [(39.7.6)](#equation-exponential-overlap-bound-under-a-relative-row-multipliers-and-sector-bounds-3) yields $\Re H_b\ge T/4$ for $R$ large. Consequently $d\ge T/(8 R^{1/4})$, excluding the whole-circle interval since $d=0$ there.

On the dyadic parent of $I$, the same exceptional bound up to a constant holds for $|J-d|$ since $P_b$ is bounded below there by a constant divided by the parent length. By [(39.7.7)](#equation-exponential-overlap-bound-under-a-relative-row-straightening-a-small-sector-locally) one also has $|D|\ge c_1>0$ outside a set of parent proportion $<1/4$ for an absolute $c_1$. So at least half the parent satisfies $f_0\ge c_2 T/R^{1/4}$ by [(39.7.5)](#equation-exponential-overlap-bound-under-a-relative-row-multipliers-and-sector-bounds-2). Take maximal intervals meeting the proportion threshold and then maximal members among their parents. As in [Proposition 39.6.1](#proposition-vanishing-overlap-with-arbitrary-reweightings-of-slice-laws) these parents are disjoint, have proportion less than $1/R$ and cover $E_T$ up to null sets. Thus

$$
m(E_T)\le 2R^{-1}m\{f_0\ge c_2 T/R^{1/4}\}.
$$

 Sum $2T m(E_T)$ geometrically in $T$ and add the discarded mass. The result is $C R^{-3/4}=C\Delta^{3/40}$, which proves both assertions. For bounded $R$ use the trivial unit mass bound.

With a purely absolute error this proof gives a smaller power of the error than [Proposition 39.6.1](#proposition-vanishing-overlap-with-arbitrary-reweightings-of-slice-laws). Its gain is that the tolerance costs an exponential and the small relative coefficient does not occur in the final loss. For a relative inequality on positive smoothings of [Proposition 26.6.3](ordered-weights-and-exponents.md#proposition-high-likelihood-on-the-chosen-path-and-its-coarse-cells) and the error that remains in comparison with [(39.7.1)](#equation-exponential-overlap-bound-under-a-relative-row-quantifiers) at $\epsilon=0$, see [Proposition 39.7.2](#proposition-relative-inequalities-on-positive-smoothings-and-two-prediction-tests).

<a id="proposition-relative-inequalities-on-positive-smoothings-and-two-prediction-tests"></a>

### Proposition 39.7.2. Relative inequalities on positive smoothings and two prediction tests (conditional)

The argument applies under the near-real cut hypotheses. The error proportional to $K/M$ in [(26.6.19)](ordered-weights-and-exponents.md#equation-high-likelihood-on-the-chosen-path-and-positive-smoothing-at-the-actual-labels) can be made relative to the **smoothed** law. The remaining error is small in a norm that charges the pairing separately from the column. This permits the exponential overlap estimate at a growing slice budget.

<a id="part-relative-inequalities-on-positive-smoothings-and-keeping-the-column-inside-the-positive-integral"></a>

#### (i) Keeping the column inside the positive integral

Use [Proposition 26.6.2](ordered-weights-and-exponents.md#proposition-moving-all-four-endpoints-inside-the-assigned-event) with the same notation and $K\ge1$. Fix a noncollapsed leaf and write $r=1-1/B,\ s=1-1/D$. For analytic $Y$, put $Y^\circ=Y(rz,sw)$. Then $\mathcal P Y=Y^\circ$ on the torus. Write $\pi_{ij}=\mathcal P(p_i q_j\alpha_R)$ as in [Proposition 26.6.3](ordered-weights-and-exponents.md#proposition-high-likelihood-on-the-chosen-path-and-its-coarse-cells) and set

$$
\lambda=C_0 K/M
$$

 with $C_0$ a sufficiently large constant depending only on the original row class. For arbitrary arrays of algebra columns,

<a id="equation-relative-inequalities-on-positive-smoothings-and-two-keeping-the-column-inside-the-positive"></a>

$$
\boxed{\quad
 \left|\sum_{i,j}\int FJ_{ij}\,d\pi_{ij}\right|
       \le \lambda\sum_{i,j}\int |J_{ij}|\,d\pi_{ij}
        +C_1d_R\big(\max_{i,j}\|FJ_{ij}\|_\infty+
                            \lambda\max_{i,j}\|J_{ij}\|_\infty\big).
 \quad}
\tag{39.7.9}
$$

 In particular the first term uses output measures, with no total variation comparison between $\alpha_R$ and its smoothing.

Indeed the proof of [Proposition 26.6.2(iii)](ordered-weights-and-exponents.md#part-moving-all-four-endpoints-inside-the-relative-smoothing-with-enlarged-test-shifts), applied to the row input $F$ with constant array, gives an algebra matrix $L$ such that

$$
T_R(F^\circ-F)=FL,\qquad \|L\|_\infty\le C_2 K .
$$

 One can apply it entrywise with the fixed length. Let $V=\sum p_i q_j J_{ij}^\circ$. Then $T_R V$ is analytic by the two lower shifts and the degrees of the partitions. The exact identity

$$
P_R T_R^2 F^\circ V=F P_R(T_R I+L) T_R V
$$

 has column on the right bounded pointwise on the torus by

$$
C_3 K|P_R|\sum p_i q_j |J_{ij}^\circ|
                  \le C_3 K|P_R|\sum p_i q_j\mathcal P|J_{ij}| .
$$

 The left integrand without $P_R T_R^2$ is bounded by $\max\|FJ_{ij}\|_\infty$, since $F^\circ J_{ij}^\circ=\mathcal P(FJ_{ij})$. Integrate against $\sigma$, apply [(39.6.20)](#equation-assigned-mass-at-the-scale-of-the-statement), and replace $P_R T_R^2$ on the left and $|P_R|$ on the right by the indicator of $B_R$ using [(26.6.11)](ordered-weights-and-exponents.md#equation-moving-all-four-endpoints-inside-the-assigned-setup-and-movement-3) and [(26.6.7)](ordered-weights-and-exponents.md#equation-analytic-weights-and-positive-assignments-on-growing-the-positive-law). This proves [(39.7.9)](#equation-relative-inequalities-on-positive-smoothings-and-two-keeping-the-column-inside-the-positive). The term $\lambda\|J\|_\infty$ has retained the small coefficient even on the replacement error.

<a id="part-relative-inequalities-on-positive-smoothings-and-exponential-overlap-on-the-array"></a>

#### (ii) Exponential overlap on the array

Now use [(39.6.1)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement) at tolerance $\eta'$ and cost $K'$, for instance with $p=z$. These parameters are separate from the tree parameters. Suppose $\eta'$ is sufficiently small and

<a id="equation-relative-inequalities-on-positive-smoothings-and-two-exponential-overlap-on-the-array"></a>

$$
C_0 K K'/M\le c_*
\tag{39.7.10}
$$

 as in [Proposition 39.7.1](#proposition-exponential-overlap-bound-under-a-relative-row-inequality). Index all positive smoothings by $a=(R,i,j)$, write $s_a=\|\pi_a\|$, and use a comparison law $\tau_a=g_a(p)\rho_a$ with $\rho_a\perp pA$, normalized as in [Proposition 39.7.1](#proposition-exponential-overlap-bound-under-a-relative-row-inequality). The choices are independent on each index. Then

<a id="equation-relative-inequalities-on-positive-smoothings-and-two-exponential-overlap-on-the-array-2"></a>

$$
\boxed{\quad
     \sum_a\|\pi_a\wedge(s_a\tau_a)\|
        \le C_4\left(e^{-c/\eta'}+
                         ((l+1)\mu)^{3/40}\right)=:\mathcal E .
 \quad}
\tag{39.7.11}
$$

 A version with other nonnegative comparison masses $t_a$ uses $T=\sum_a\max(s_a,t_a)$, and has right side

<a id="equation-relative-inequalities-on-positive-smoothings-and-two-exponential-overlap-on-the-array-3"></a>

$$
C_4\big(T e^{-c/\eta'}+
                    T^{37/40}((l+1)\mu)^{3/40}\big).
\tag{39.7.12}
$$

 One may use either orientation subject to [(39.7.10)](#equation-relative-inequalities-on-positive-smoothings-and-two-exponential-overlap-on-the-array).

Here are details of the absolute errors. Hahn–Banach on the diagonal with the three norms in [(39.7.9)](#equation-relative-inequalities-on-positive-smoothings-and-two-keeping-the-column-inside-the-positive), using the maximum norms over the finite array in the last two terms, gives for each $a$ an annihilating row measure

<a id="equation-relative-inequalities-on-positive-smoothings-and-two-exponential-overlap-on-the-array-4"></a>

$$
(F-E_a)\pi_a - F\,d\nu_a-d\mathcal D_a ,
        \quad |E_a|\le\lambda\ \ \pi_a\text{-a.e.},\quad
  \sum_a(\|\nu_a\|+\|\mathcal D_a\|/\lambda)
                           \le C_5\sum_R d_R .
\tag{39.7.13}
$$

 Here $\nu_a$ is a scalar complex measure, $\mathcal D_a$ a row measure, and the notation $F\,d\nu_a$ denotes the row measure with density $F$. To obtain the annihilator for each index, extend the array functional on $(J_{ij},FJ_{ij},J_{ij})$ separately at each leaf and test one index at a time. In the dual of a finite maximum norm the variations sum. Thus [(39.7.13)](#equation-relative-inequalities-on-positive-smoothings-and-two-exponential-overlap-on-the-array-4) carries no factor counting coefficients.

In [Proposition 39.7.1(ii)](#part-exponential-overlap-bound-under-a-relative-multipliers-and-sector-bounds), testing this row by $G_b a(q_b)/(1-q_b)$, with $a(\cdot)$ the scalar there, the last two measures contribute variation dominated by

$$
2|\nu_a|+C_6 K'|\mathcal D_a|
                  \le C_7\big(|\nu_a|+|\mathcal D_a|/\lambda\big).
$$

 The first measure on this line uses $FG_b=1-q_b$. Consequently the proof of [(39.7.5)](#equation-exponential-overlap-bound-under-a-relative-row-multipliers-and-sector-bounds-2)–[(39.7.8)](#equation-exponential-overlap-bound-under-a-relative-row-straightening-a-small-sector-locally-2) applies to $\pi_a/m_a,\ m_a=\max(s_a,t_a)>0$, using as extra majorant the density of the absolutely continuous pushforward of the normalized measure $|\nu_a|+|\mathcal D_a|/\lambda$, with zero convention. The added term in $\Delta$ is only $C_7(\|\nu_a\|+\|\mathcal D_a\|/\lambda)/m_a$. Both compared measures can be subprobabilities since all bounds on masses in the level proof are upper bounds, and $t_a\tau_a/m_a\le\tau_a$. Multiply the estimate by $m_a$ and sum by concavity with exponent $3/40$, using $\sum d_R\le C(l+1)\mu$. This proves [(39.7.12)](#equation-relative-inequalities-on-positive-smoothings-and-two-exponential-overlap-on-the-array-3) and hence [(39.7.11)](#equation-relative-inequalities-on-positive-smoothings-and-two-exponential-overlap-on-the-array-2). Replacing [(39.7.13)](#equation-relative-inequalities-on-positive-smoothings-and-two-exponential-overlap-on-the-array-4) by a single error measure of the same total variation would lose a factor $K'$.

<a id="part-relative-inequalities-on-positive-smoothings-and-what-the-comparison-controls-on-the-actual-assignments"></a>

#### (iii) What the comparison controls on the actual assignments

Use the notation of [Proposition 26.6.3](ordered-weights-and-exponents.md#proposition-high-likelihood-on-the-chosen-path-and-its-coarse-cells) on the fine pairs $x,y$ and their parents $u,v$. Let $T_0\ge0$. First, uniformly in the two grid origins and with the assigned conditional likelihood,

<a id="equation-relative-inequalities-on-positive-smoothings-and-two-what-the-comparison-controls-on-the"></a>

$$
\sum_R \alpha_R\{L_R^{\gamma_R}\le T_0\}
                       \le C_8 e^{T_0}\mathcal E .
\tag{39.7.14}
$$

 In fact take the product of the two conditional fine marginals of $\alpha_R$ given $u,v$, uniformized by Haar inside each arc, as $\tau_{R,u,v}$. This is an allowed reweighted law. The corresponding $s_{R,u,v}\ge c_1\alpha_R(u,v)$ by the lower partition bounds of [Proposition 39.6.3(iii)](#part-positive-smoothing-on-the-rectangle-chosen-comparison-on-cells). Also the smoothing has density at least $c_2 N_1 N_2 \alpha_R(x,y)$ on each such fine cell pair, where $N_1,N_2$ are the two fine grid sizes. The comparison density on the indicated low set is at least $c_1 e^{-T_0}N_1 N_2\alpha_R(x,y)$. Integrate the lesser density and sum.

There is a different bound for the original likelihood. Define

$$
P_R^z(x,v)=\frac{\alpha_R(x,v)}{\sigma(x,v)},\qquad
           P_R^w(u,y)=\frac{\alpha_R(u,y)}{\sigma(u,y)}
$$

 with zero convention. These probabilities predict the assigned event using a fine coordinate and the other coarse coordinate. They are distinct from the analytic product $P_R$ of [Proposition 26.6.1](ordered-weights-and-exponents.md#proposition-analytic-weights-and-positive-assignments-on-growing-trees). Then

<a id="equation-relative-inequalities-on-positive-smoothings-and-two-what-the-comparison-controls-on-the-2"></a>

$$
\boxed{\quad
       \sum_R\int_{\{L_R^\sigma\le T_0\}}(P_R^z+P_R^w)\,d\alpha_R
                            \le C_9 e^{T_0}\mathcal E .\quad}
\tag{39.7.15}
$$

 Only the $p=z$ input is needed, since both product comparisons are allowed in this orientation. For the first take the first fine marginal of $\alpha_R$ given the coarse pair and the second fine marginal of $\sigma$ given that pair. With the mass $s_{R,u,v}$ the comparison cell probability is at least

$$
c_1 \alpha_R(x,v)\frac{\sigma(u,y)}{\sigma(u,v)}
       \ \ge\ c_1 e^{-T_0} P_R^z(x,v)\,\sigma(x,y)
       \ \ge\ c_1 e^{-T_0} P_R^z(x,v)\,\alpha_R(x,y)
$$

 on the indicated cells. Use the same lower bound on the smoothing as for [(39.7.14)](#equation-relative-inequalities-on-positive-smoothings-and-two-what-the-comparison-controls-on-the). The second term exchanges the marginals. All outer sums in this section omit collapsed and null leaves as in [Proposition 26.6.3](ordered-weights-and-exponents.md#proposition-high-likelihood-on-the-chosen-path-and-its-coarse-cells). Taking both marginals from $\sigma$ instead costs comparison mass $\sigma(u,v)$ for each index, whose sum can be the leaf count. Bound [(39.7.12)](#equation-relative-inequalities-on-positive-smoothings-and-two-exponential-overlap-on-the-array-3) describes that loss.

For example take $\eta'=\eta\downarrow0$ sufficiently slowly under $S_z\le1$ and failure, so [(39.7.10)](#equation-relative-inequalities-on-positive-smoothings-and-two-exponential-overlap-on-the-array) holds. With $l\le \exp(c_3/\eta)$ for sufficiently small fixed $c_3$, $\mathcal E\le C\exp(-c_4/\eta)$. The conditional likelihood is then at least $c_4/(2\eta)$ except for exponentially small assigned mass. For the original likelihood the same conclusion holds outside a set of exponentially small assigned mass **or** points where both one-sided predictions are below $\exp(-c_4/(4\eta))$, by [(39.7.15)](#equation-relative-inequalities-on-positive-smoothings-and-two-what-the-comparison-controls-on-the-2). This does not amount to a uniform lower bound of order $M$ on that likelihood. The unresolved case includes an assignment that is rare when either coordinate alone is refined. One can ask whether the analytic form of the assignment constrains this simultaneous rarity. For a dual criterion with a linear penalty see [Proposition 39.7.3](#proposition-linear-penalty-duality-for-relative-overlap).

<a id="proposition-linear-penalty-duality-for-relative-overlap"></a>

### Proposition 39.7.3. Linear penalty duality for relative overlap

A penalty linear in both the pointwise residual and the column allows a positive relative law to be recovered by testing the dual equation against the residual itself. Varying the weight of a prescribed class of laws then bounds the total cost. The column budget does not have to be multiplied by a power of the desired error in this passage.

<a id="part-linear-penalty-duality-for-relative-overlap-a-quantitative-principle-at-one-row"></a>

#### (i) A quantitative principle at one row

Let $F$ be any algebra row as in [Proposition 39.6.1](#proposition-vanishing-overlap-with-arbitrary-reweightings-of-slice-laws), $\mathcal T$ a nonempty weak-star compact convex class of torus probabilities, and $\beta>0$. For $J\in A^m$ use the Euclidean norm. Define

$$
\begin{aligned}
    D_\beta&=\sup\left\{\|\sigma\wedge\tau\|:\ \tau\in\mathcal T,\
       \sigma\text{ a probability},\
       \left|\int FJ\,d\sigma\right|\le\beta\int |J|\,d\sigma
                                  \text{ for all }J\in A^m\right\},\\
   Q(G)&=\big\|\,|1-FG|+\beta|G|\,\big\|_\infty,\qquad
   W(G)=\sup_{\tau\in\mathcal T}\int |1-FG|\,d\tau,\qquad
   V(u)=\inf_{G\in A^m}\big(Q(G)+uW(G)\big).
 \end{aligned}
$$

 The empty supremum for the overlap is zero. The ambient norm can be taken on the torus or the whole closed bidisk by subharmonicity. Write $d=D_\beta$. For every fixed $0<u\le1$ and **every** minimizing sequence $G_n$ at $u$,

<a id="equation-linear-penalty-duality-for-relative-overlap-a-quantitative-principle-at-one-row"></a>

$$
\boxed{\qquad u\limsup_n W(G_n)\le V(u)d .\qquad}
\tag{39.7.16}
$$

 Consequently, with absolute constants and the continuous convention at zero,

<a id="equation-linear-penalty-duality-for-relative-overlap-a-quantitative-principle-at-one-row-2"></a>

$$
V(1)\le 1+C d\log(e_{\rm nat}/d),\qquad
                \limsup_n W(G_n)\le 2d\quad (u=1).
\tag{39.7.17}
$$

 A converse for each column with $Q(G)\le1+s,\ s\ge0$, is

<a id="equation-linear-penalty-duality-for-relative-overlap-a-quantitative-principle-at-one-row-3"></a>

$$
D_{\beta/2}\le 2s+W(G).
\tag{39.7.18}
$$

<a id="part-linear-penalty-duality-for-relative-overlap-the-dual-equation-and-a-positive-law"></a>

#### (ii) The dual equation and a positive law

Fix $u$. Since the norm in $Q$ is the supremum over probabilities $\mu$, convex minimax with the compact pair $(\mu,\tau)$ gives a maximizing pair such that

<a id="equation-linear-penalty-duality-for-relative-overlap-the-dual-equation-and-a-positive"></a>

$$
V(u)=\inf_{G\in A^m}\left(\int|1-FG|\,d\nu+
                                     \beta\int |G|\,d\mu\right),
                      \qquad \nu=\mu+u\tau .
\tag{39.7.19}
$$

 Indeed the objective is continuous affine in the two laws and continuous convex in the algebra column. The infimum as a function of the laws is upper semicontinuous. With this pair fixed, use distance to the linear subspace of $(-FJ,J)$ in the sum of the two first-norm spaces with the displayed weights. Hahn–Banach gives a measurable scalar $\phi$, $|\phi|\le1$ for $\nu$, and row $\psi$, $|\psi|\le1$ for $\mu$, with

<a id="equation-linear-penalty-duality-for-relative-overlap-the-dual-equation-and-a-positive-2"></a>

$$
\int\phi\,d\nu=V(u),\qquad
        \int \phi FJ\,d\nu=\beta\int\psi J\,d\mu\quad(J\in A^m).
\tag{39.7.20}
$$

 The phase is chosen to give the real value. This argument uses only the closure of the linear space, with no attainment assumption on $G$.

Take a minimizing sequence for the **original** functional $Q+uW$, and put $q_n=1-FG_n$. The fixed-pair functional in [(39.7.19)](#equation-linear-penalty-duality-for-relative-overlap-the-dual-equation-and-a-positive) is between $V(u)$ and the original objective. Hence

<a id="equation-linear-penalty-duality-for-relative-overlap-the-dual-equation-and-a-positive-3"></a>

$$
W(G_n)-\int |q_n|\,d\tau\longrightarrow0,\qquad
     \int (|q_n|-\Re(\phi q_n))\,d\nu\longrightarrow0.
\tag{39.7.21}
$$

 For the first conclusion use $u>0$ and nonnegativity of both losses from replacing the suprema. For the second use [(39.7.20)](#equation-linear-penalty-duality-for-relative-overlap-the-dual-equation-and-a-positive-2), with the other loss $\beta\int(|G_n|-\Re\psi G_n)d\mu$ nonnegative. The inequality

$$
\big|\,|q_n|-\phi q_n\big|^2
                       \le 2|q_n|(|q_n|-\Re\phi q_n)
$$

 shows $\||q_n|\nu-\phi q_n\nu\|_{\rm TV}\to0$, since $\int |q_n|d\nu$ stays bounded. Apply [(39.7.20)](#equation-linear-penalty-duality-for-relative-overlap-the-dual-equation-and-a-positive-2) to the analytic column $q_n J$. It follows that

$$
\left|\int FJ\,|q_n|\,d\nu\right|
                \le\beta\int |J|\,|q_n|\,d\mu+o(1)\|FJ\|_\infty .
$$

Pass along a subsequence realizing the limsup and take weak-star limits $\pi$ of $|q_n|\nu$ and $\alpha$ of $u|q_n|\tau$. We have

<a id="equation-linear-penalty-duality-for-relative-overlap-the-dual-equation-and-a-positive-4"></a>

$$
\|\pi\|\le V(u),\qquad 0\le\alpha\le\pi,\qquad
    \alpha\le uV(u)\tau,\qquad
         \left|\int FJ\,d\pi\right|\le\beta\int |J|\,d(\pi-\alpha).
\tag{39.7.22}
$$

 Indeed $\|q_n\|_\infty\le V(u)+o(1)$, and the limit tests are continuous. If $\pi\ne0$, then $\pi/\|\pi\|$ is a relative law in $D_\beta$. Also $\alpha/V(u)$ is dominated by this probability and by $\tau$ since $u\le1$. Thus $u\limsup W(G_n)=\|\alpha\|\le V(u)d$, and the zero case is immediate. This proves [(39.7.16)](#equation-linear-penalty-duality-for-relative-overlap-a-quantitative-principle-at-one-row). The stronger last inequality in [(39.7.22)](#equation-linear-penalty-duality-for-relative-overlap-the-dual-equation-and-a-positive-4) retains the full common submeasure on which the relative cost need not be charged.

<a id="part-linear-penalty-duality-for-relative-overlap-integrating-the-estimate-and-checking-the-converse"></a>

#### (iii) Integrating the estimate and checking the converse

For $0<u\le1/2$, test $V(2u)$ with a minimizing sequence at $u$. By [(39.7.16)](#equation-linear-penalty-duality-for-relative-overlap-a-quantitative-principle-at-one-row),

$$
V(2u)-V(u)\le V(u)d\le 2d ,
$$

 using the zero column in the last inequality. Thus $V(1)\le1+2^{-k}+2kd$ for every integer $k\ge0$. This proves [(39.7.17)](#equation-linear-penalty-duality-for-relative-overlap-a-quantitative-principle-at-one-row-2) by taking $k=\lceil\log_2(1/d)\rceil$ for positive $d$, or sending $k\to\infty$ when $d=0$.

For [(39.7.18)](#equation-linear-penalty-duality-for-relative-overlap-a-quantitative-principle-at-one-row-3), take any relative law at $\beta/2$. Then

$$
(\beta/2)\int |G|\,d\sigma\le s,\qquad
            \int |1-FG|\,d\sigma\ge1-s .
$$

 Indeed integrate the pointwise bound and use $\Re\int FG\le(\beta/2)\int |G|$. Hence $\int(1+s-|1-FG|)\,d\sigma\le2s$ with nonnegative integrand. Integrate $1\le (1+s-|1-FG|)+|1-FG|$ on the common part with $\tau$, proving the assertion.

<a id="part-linear-penalty-duality-for-relative-overlap-application-to-prescribed-marginal-profiles"></a>

#### (iv) Application to prescribed marginal profiles

In [Lemma 39.6.2(ii)](#part-near-contractive-residuals-for-reweighted-slice-application-with-a-prescribed-marginal) use a fixed finite list of families [(39.6.11)](#equation-near-contractive-residuals-for-reweighted-slice-laws-application-with-a-prescribed-marginal) there with [(39.6.1)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement) at tolerance $\eta$ and common budget $K$. Each has one prescribed density and arbitrary base law. Allow the singular additions [(39.6.12)](#equation-near-contractive-residuals-for-reweighted-slice-laws-application-with-a-prescribed-marginal-2) there for the coordinate axes. Take $\mathcal T$ their convex hull and $n$ the list size. For sufficiently small fixed $c_1>0$ depending only on the row class set $\beta=c_1/K$. By [Proposition 39.7.1](#proposition-exponential-overlap-bound-under-a-relative-row-inequality),

<a id="equation-linear-penalty-duality-for-relative-overlap-application-to-prescribed-marginal-profiles"></a>

$$
D_\beta\le C n e^{-c/\eta}.
\tag{39.7.23}
$$

 For the singular additions, the singular part of the corresponding marginal of $\sigma$ vanishes. Indeed write $(F-E)\sigma\perp A^m$, $|E|\le\beta$, by first-norm Hahn–Banach. Pushing after multiplication by any algebra column kills the singular part by F. and M. Riesz. On its supporting base null set use the continuous family of disk inverses in [Lemma 39.6.2(ii)](#part-near-contractive-residuals-for-reweighted-slice-application-with-a-prescribed-marginal), approximated by sums of continuous functions of the base times algebra columns, to get mass $\le C\beta$ times the same mass. Choose $C\beta<1$. For a mixed law use subadditivity of the lesser density against a sum, dropping mixture coefficients for upper bounds. The finite union convex hull uses only one element from each compact convex class, so it is compact.

Thus, for $n\le\exp(c_2/\eta)$ with $c_2$ sufficiently small, there is **one** $G\in A^m$ with

<a id="equation-linear-penalty-duality-for-relative-overlap-application-to-prescribed-marginal-profiles-2"></a>

$$
\boxed{\quad
      |1-FG|+\frac{c_1}{K}|G|\le 1+C e^{-c_3/\eta}
               \quad\text{on the closed bidisk},\qquad
       \sup_{\tau\in\mathcal T}\int |1-FG|\,d\tau
                                  \le C e^{-c_3/\eta}.
    \quad}
\tag{39.7.24}
$$

 Take a near minimizer at $u=1$ with slack smaller than the right hand error, absorbing the logarithm in [(39.7.17)](#equation-linear-penalty-duality-for-relative-overlap-a-quantitative-principle-at-one-row-2) into the exponent. In particular for a prescribed first marginal, all products with arbitrary second marginals qualify. Conditional on $S_z\le1$, this holds uniformly at each small $\eta$ with $K$ the single-slice budget at that tolerance. The pointwise column term permits powers of the residual: for $q=1-FG$, $e_0=C e^{-c_3/\eta}$, and any $k\ge1$,

$$
|q|^k+\frac{c_1}{K}|G|\sum_{j=0}^{k-1}|q|^j
                  \le 1+ e_0\sum_{j=0}^{k-1}|q|^j
                  \le 1+k e_0(1+e_0)^{k-1}.
$$

 The corresponding column is $G\sum_{j<k}q^j$.

The cost is linear in $K$ for these conclusions. No estimate on $K$ itself is made. A residual much smaller than one on an arbitrary law is not proved. For instance for a class containing a relative norming law at $\beta/2$, [(39.7.18)](#equation-linear-penalty-duality-for-relative-overlap-a-quantitative-principle-at-one-row-3) prohibits small $s,W$ together. One possibility is to use the defect-weighted estimate [(39.7.24)](#equation-linear-penalty-duality-for-relative-overlap-application-to-prescribed-marginal-profiles-2) directly at many conditional choices and compare it to the log likelihood scale $M$.

<a id="proposition-pointwise-power-transfer-and-products-of-moving-zeros"></a>

### Proposition 39.7.4. Pointwise power transfer and products of moving zeros (conditional)

Assume $S_z\le1$. A weighted form of the recursion of [Proposition 3.5.7](finite-budgets-and-relaxed-moments.md#proposition-binary-division-with-a-nearly-real-slice-budget) permits many terminal factors from either axis. All statements concern one original row from the fixed whole-bidisk class. The large permitted multiplicity and the smaller permitted number of centers have different origins.

<a id="part-pointwise-power-transfer-and-products-of-single-axis-and-a-starting-power"></a>

#### (i) Single axis and a starting power

Use $\mathcal N(\cdot)$ from [(3.5.58)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-budget-and-conclusion). For small $\eta>0$ write

$$
K_\eta=C_0\big(\mathcal N(c_0\eta)+1+\log(1/\eta)\big),\quad
              \mu=C_1 e^{-c_1/\eta},\quad
      D_*(\eta)=\exp\big(\exp(\exp(c_2/\eta))\big)
$$

 where $c_0,c_1,c_2>0$ are sufficiently small, $c_2<c_1$. Use a coordinate $Z=z$ or $w$, or its transform by a disk automorphism. For arbitrary integers $0\le n<D,\ D/(n+1)\le D_*(\eta)$, there are an algebra column $G$ and scalar $r\in Z^D A$ with

<a id="equation-pointwise-power-transfer-and-products-of-moving-single-axis-and-a-starting-power"></a>

$$
\boxed{\quad Z^n(1-r)=FG,\qquad
        |r|+\frac{c_3}{K_\eta}|G|\le 1+C_2\mu\quad
                       \text{on the closed bidisk} .\quad}
\tag{39.7.25}
$$

 In particular the remaining power can be taken to be $n+D$. On the torus the construction has the stronger pointwise bound

<a id="equation-pointwise-power-transfer-and-products-of-moving-single-axis-and-a-starting-power-2"></a>

$$
|G|\le C_3 K_\eta(|1-r|+\mu).
\tag{39.7.26}
$$

 The constants are independent of the automorphism, powers and row. For a disk automorphism change variables on the parent, solve with the coordinate, and compose back. We prove the case $Z=z$.

<a id="part-pointwise-power-transfer-and-products-of-terminal-weight-in-a-binary-split"></a>

#### (ii) Terminal weight in a binary split

Use $n=a_0<\ldots<a_l=D$ with adjacent ratios $a_{j+1}\le 2(a_j+1)$, chosen by doubling as in [Proposition 3.5.7](finite-budgets-and-relaxed-moments.md#proposition-binary-division-with-a-nearly-real-slice-budget), and $l\le C(1+\log(1+D/(n+1)))$. For **every** $1\le j\le l$, including the terminal index, take

$$
p_j\in z^{a_j}A,\qquad z^{a_j}(1-p_j)=F G_j,\qquad
      \|G_j\|_\infty\le K_\eta,\qquad
                  \operatorname{dist}(p_j,[0,1])\le\eta
$$

 using [(3.5.60)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-short-intervals-from) with the pair $(a_j,2a_j)$. Take $q,h_0,h_1,D_0,A_0$ from [(3.5.61)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-scalar-functions-on-the-thin-neighborhood) there, $q_j=q(p_j)$. Enlarge the exponential remainder $\mu$ as needed, still with a positive $c_1$. In addition to [(3.5.61)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-scalar-functions-on-the-thin-neighborhood) we have

<a id="equation-pointwise-power-transfer-and-products-of-moving-terminal-weight-in-a-binary-split"></a>

$$
\begin{aligned}
  &|1-q_j|\le 1+\mu,\qquad
          |q_j|+c_4|1-q_j|\le1+C_4\mu ,\\
  &|(1-q_j)/(1-p_j)|\le C_4(|1-q_j|+\mu).
 \end{aligned}
\tag{39.7.27}
$$

 In fact $q=s_{1/2}$ there. For its unnormalized logistic the second bound in the first line is the sector estimate for the two complementary fractions. Normalization costs an exponential. For the last bound split at $\Re p_j=3/4$, using the denominator on the left and the derivative of the exponentially small tail on the right.

For each interval $[i,b]$ in the balanced tree construct $L_{i,b}$ with $FL_{i,b}=1-q_b$ and $z^{a_i}L_{i,b}\in A^m$, measuring it on the torus. For the adjacent case use $z^{a_i}=FX+z^{a_b}Y$ at bounded cost as in [Proposition 3.5.7](finite-budgets-and-relaxed-moments.md#proposition-binary-division-with-a-nearly-real-slice-budget), and take

$$
z^{a_i}L_{i,b}=X(1-q_b)+Y G_b\frac{1-q_b}{1-p_b}.
$$

 This gives $|L_{i,b}|\le C_5 K_\eta (|1-q_b|+\mu)$. At a split $i<j<b$ use precisely [(3.5.62)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-keeping-the-terminal-residual-in-the):

$$
L_{i,b}=h_1(p_j)L_{j,b}
        +(1-q_b)h_0(p_j)L_{i,j}
        +(1-q_b)D_0(p_j)z^{-a_j}G_j .
$$

 The two factors $h_1,D_0$ vanish at zero, paying for the poles at $j$. Applying $F$ gives the required identity by the definition of $D_0$.

Put $w_b=|1-q_b|+\mu$ at each point. If the child estimates are $B w_b$ and $B w_j$, with $B\ge A_0 K_\eta$, then the parent is bounded by

$$
B w_b\big(|h_1|+(1+2\mu)|h_0|+A_0^{-1}|D_0|\big)
                          \le B w_b(1+C_6\mu).
$$

 Here $w_j\le1+2\mu$, and the final bound uses [(3.5.61)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-scalar-functions-on-the-thin-neighborhood). Thus the multiplier on $C_5 K_\eta$, after increasing $C_5$ at the leaves, is at most $(1+C_6\mu)^{\lceil\log_2 l\rceil}$. It stays bounded since $\log l\le C_7+\exp(c_2/\eta)$ under our hypothesis. Take $G=z^n L_{0,l}$, $r=q_l$, giving [(39.7.26)](#equation-pointwise-power-transfer-and-products-of-moving-single-axis-and-a-starting-power-2). Since $q(0)=0$ the delay is present, and [(39.7.27)](#equation-pointwise-power-transfer-and-products-of-moving-terminal-weight-in-a-binary-split) gives [(39.7.25)](#equation-pointwise-power-transfer-and-products-of-moving-single-axis-and-a-starting-power) on the torus. The sum of norms has the maximum principle in each variable.

<a id="part-pointwise-power-transfer-and-products-of-products-near-real-residuals-and-simultaneous-law-tests"></a>

#### (iii) Products, near-real residuals and simultaneous law tests

Let

$$
I(z,w)=\prod_{j=1}^{d}\beta_{\alpha_j}(Z_j)^{D_j},\qquad
   Z_j\in\{z,w\},\quad |\alpha_j|<1,\quad 1\le D_j\le D_*(\eta),
   \qquad d\le\exp(c_5/\eta),
$$

 for sufficiently small $c_5>0$. The points can repeat or approach one another at arbitrary rates. There are $G\in A^m,\ r=1-FG\in I A$ such that

<a id="equation-pointwise-power-transfer-and-products-of-moving-products-near-real-residuals-and-simultaneous"></a>

$$
|r|+\beta|G|\le1+\epsilon_0,\qquad
           \beta=c_6/K_\eta,\qquad \epsilon_0=C_8 e^{-c_7/\eta}.
\tag{39.7.28}
$$

 Indeed use [(39.7.25)](#equation-pointwise-power-transfer-and-products-of-moving-single-axis-and-a-starting-power) at $n=0$ and multiply the residuals. For two columns $G_1,G_2$ and residuals $r_1,r_2$, use $G_1+r_1G_2$. If the respective bounds are $1+\epsilon_1,1+\epsilon_2$, the new bound is

$$
\beta |G_1|+|r_1|(\beta|G_2|+|r_2|)
                           \le (1+\epsilon_1)(1+\epsilon_2).
$$

 Therefore $(1+C_2\mu)^d-1$ is still exponentially small, with exponent reduced. The count here is the number of terms **before** expanding powers.

One can include [(39.7.24)](#equation-linear-penalty-duality-for-relative-overlap-application-to-prescribed-marginal-profiles-2) tests with up to $\exp(c_5/\eta)$ prescribed marginal profiles on the coordinate axes, decreasing $c_5,c_6,c_7$ as necessary. Indeed [(39.6.1)](#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement) holds by the definition of $\mathcal N$ and coordinate automorphisms. Include the column of [(39.7.24)](#equation-linear-penalty-duality-for-relative-overlap-application-to-prescribed-marginal-profiles-2) as an extra factor. The product of the suprema of the other residuals is bounded, so [(39.7.28)](#equation-pointwise-power-transfer-and-products-of-moving-products-near-real-residuals-and-simultaneous) holds together with

<a id="equation-pointwise-power-transfer-and-products-of-moving-products-near-real-residuals-and-simultaneous-2"></a>

$$
\sup_{\tau\in\mathcal T}\int |r|\,d\tau
                                         \le\epsilon_0 .
\tag{39.7.29}
$$

 This includes all products with a prescribed marginal, and the larger compact convex list class of [Proposition 39.7.3(iv)](#part-linear-penalty-duality-for-relative-overlap-application-to-prescribed-marginal-profiles) with singular additions on the axes.

There is also $G'\in A^m$ of norm $\le C_9 K_\eta$ with $r'=1-FG'\in I A$ and

<a id="equation-pointwise-power-transfer-and-products-of-moving-products-near-real-residuals-and-simultaneous-3"></a>

$$
\operatorname{dist}(r',[0,1])\le C_{10}\eta,\qquad
          \sup_{\tau\in\mathcal T}\int |r'|\,d\tau
                                         \le C_{10}\epsilon_0 .
\tag{39.7.30}
$$

 To check the cost, take $t=2\epsilon_0$, small, $L=\log((1+t)/t)$, and

$$
f(v)=\frac{\log(1+t)-\log(1+t-v)}{L},
              \qquad G'=G\frac{1-f(r)}{1-r},\qquad r'=f(r).
$$

 Use the principal logarithm. On $|v|\le1+\epsilon_0$ the logarithm has argument in the right half-plane in the sense that $\Re(1+t-v)\ge t/2$. Thus the range of $f$ is within $C/L$ of $[0,1]$ by bounding the modulus of $1+t-v$ between $t/2$ and 4, and the absolute argument by $\pi/2$. We have $f(0)=0,\ f(1)=1$ with the corresponding removable quotients. For $|1-r|\ge t/2$, [(39.7.28)](#equation-pointwise-power-transfer-and-products-of-moving-products-near-real-residuals-and-simultaneous) gives $\beta|G|\le |1-r|+\epsilon_0\le2|1-r|$, sufficient since $|f|$ is bounded. For $|1-r|<t/2$, use $|f'|\le2/(tL)$ on the segment and $\beta|G|\le t$. This gives the claimed cost. Since $|f(v)|\le C|v|$ by the derivative bound near zero and boundedness elsewhere, the first-norm assertion follows from [(39.7.29)](#equation-pointwise-power-transfer-and-products-of-moving-products-near-real-residuals-and-simultaneous-2). Also $L\ge c/\eta$ on a sufficiently small tolerance range.

This is a control in terms of the single-slice budget, with the additive logarithm in $K_\eta$ retained. It does not apply with an unbounded number of centers at a fixed budget, nor does it bound $\mathcal N$ as the tolerance decreases. In particular it does not imply uniform inversion. One can ask whether a sequence of such factorizations can reduce the loss at the expense of a summable part of the pointwise column term.

---

[Previous · Power tests and norming laws](power-tests-and-norming-laws.md) | [Next · Harmonic metrics and kernel projections](harmonic-metrics-and-kernel-projections.md)
