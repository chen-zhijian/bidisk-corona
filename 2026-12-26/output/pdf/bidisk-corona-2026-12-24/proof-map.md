# Proof dependencies and limits

**Bidisk corona problem · 24 December 2026**  
[Short research brief](RESTART.md) · [Guide](bidisk-corona-research-guide.pdf) · [Offline catalog](index.html)

These are dependencies among the arguments in this collection. A result recorded as a reduction or estimate remains a research draft. No claim of independent verification, publication or priority is made.

## 1. Logical map of the slice problem

Fix finite row length $m$, lower bound $\delta>0$, upper bound one and Euclidean norms. Let $U$ mean a uniform solution bound for the class. Let $E$ mean $S_z\le1$. See [guide pp. 2–4](bidisk-corona-research-guide.pdf#page=2) for the definitions.

| Scope | Statement in the drafts | Location and proof idea |
|---|---|---|
| All classes | $U\iff S_z=0\iff S_z<1$ | [098 p. 2](notes/098-the-slice-endpoint-and-constant-disk-limits.pdf#page=2). Divide by $1-zY$ at a strict margin. |
| All classes | $U\iff V_K<1/2$ for some common finite budget above the disk bound | [096 pp. 1–6](notes/096-conditional-variance-and-the-half-radius-threshold.pdf). Minimax, rotated copies, a common center and division. |
| Assuming failure of $U$ | $S_z=V+1/(4V)$, $V\ge1/2$, $S_z^2=1+A_z^2$ | [096 pp. 6–10](notes/096-conditional-variance-and-the-half-radius-threshold.pdf#page=6). Disk transformations and the projection onto the complement of $z\mathcal H_\sigma$. |
| Assuming failure of $U$ | $E\iff S_z=1\iff V=1/2\iff A_z=0\iff\omega(0+)=0$ | [098 pp. 3–4](notes/098-the-slice-endpoint-and-constant-disk-limits.pdf#page=3) and [guide p. 4](bidisk-corona-research-guide.pdf#page=4). Use every weighted space, with vectors allowed to vary. |
| Assuming failure of $U$ | $D(c)\ge\max(S_z,1/\lvert c\rvert)$ for $0<\lvert c\rvert<1$ | [098 pp. 20–21](notes/098-the-slice-endpoint-and-constant-disk-limits.pdf#page=20). Rescale toward $h=0$ for one bound. For the other, move one zero to the origin and divide by $z$. |
| Assuming failure of $U$ and $E$ | The translated family with $r\le\lvert c\rvert<1$ has limiting coefficient cost $1/r$ for $0<r<1$. | [098 p. 22](notes/098-the-slice-endpoint-and-constant-disk-limits.pdf#page=22). Use the constant-limit theorem on a subsequence with convergent translating parameters. |
| Assuming failure of $U$ | $E\iff\liminf_{\lvert c\rvert\to1}D(c)=1$ | Combine the two preceding lines. This equivalence does not prove $E$. |

**Point of logic.** A uniform estimate makes $S_z=V=A_z=0$ and leaves no sequence of nearly singular unit vectors. Thus seeking $S_z=1$ without the failure assumption would conflict with the desired uniform conclusion. An argument by contradiction needs an additional step ruling out the endpoint under failure.

## 2. Reading note 098 in dependency order

| Local pages | What is used | What to check if adapting the proof |
|---|---|---|
| [2–4](notes/098-the-slice-endpoint-and-constant-disk-limits.pdf#page=2) | A fixed algebra inverse for each admissible row, exact error correction in $L^2(\sigma)$, and separation of continuous majorants | Uniformity comes from the penalized norm estimate. The correcting inverse may depend on the row before taking the infimum. |
| [5–6](notes/098-the-slice-endpoint-and-constant-disk-limits.pdf#page=5) | $E$, disk automorphisms, regularization and Wold decomposition | Keep $s>1$ fixed until after taking limits along nearly singular vectors. The constant for the other coefficient can blow up as $s\downarrow1$. |
| [7–9](notes/098-the-slice-endpoint-and-constant-disk-limits.pdf#page=7) | Derivative kernels, conditional Cauchy–Schwarz, maximal estimates, Carleson packing | The supremum is over collections with a fixed packing bound. The entire dyadic tree fails that bound. |
| [10–11](notes/098-the-slice-endpoint-and-constant-disk-limits.pdf#page=10) | The mass of each frequency interval from $n$ to $2n-1$, stability under commuting adjoints, normalized kernel evaluations | Include the coefficient at zero. The proof uses commutation of $M_z^*,M_w^*$. It does not assume $M_zM_w^*=M_w^*M_z$. |
| [12–13](notes/098-the-slice-endpoint-and-constant-disk-limits.pdf#page=12) | A family of fixed finite output length and simultaneous constant limits of rescaled disk rows | The lower bound needs failure only. Allowing a zero constant limit forces infinite cost for the family. |
| [14–18](notes/098-the-slice-endpoint-and-constant-disk-limits.pdf#page=14) | Vanishing packed energy, localization near simultaneous constant values, Jensen's formula and the logarithmic Bergman projection | The upper bound uses $E$ and planar area zero for every coordinate projection of the constant-limit set. The derivative term uses this hypothesis in (22)–(24). |
| [19–20](notes/098-the-slice-endpoint-and-constant-disk-limits.pdf#page=19) | Powers, automorphisms and normal limits | The equality for fixed $c\ne0$ concerns bounds strictly above the stated infimum. No rate for the required budget is supplied. |
| [21–23](notes/098-the-slice-endpoint-and-constant-disk-limits.pdf#page=21) | One zero for the converse, and invariance of the normalized derivative for uniformity over translates | The full uncountable annular family is treated by a contradiction sequence. Its constant-limit set cannot simply be assumed to have area zero. |

### A finite test for proposed estimates

Let $P=P_{\ker M_z^*}$. If $FG+zY=1$ holds with uniform budgets $K,s>0$, taking adjoints gives
$$
 1\le K\|M_F^*x\|+s\sqrt{1-\|Px\|^2}
 \qquad(\|x\|=1).
$$
Consequently $\omega(t)^2\le1-(1-Kt)_+^2/s^2$ whenever the test set is nonempty. In the other direction [guide p. 4](bidisk-corona-research-guide.pdf#page=4) gives budgets from an upper bound on $\omega(t)$. Under failure, taking the limit gives
$$
 \omega(0+)=\frac{A_z}{\sqrt{1+A_z^2}}.
$$
This calculation supplies a check on any proposed rate. It gives no decay on its own.

## 3. The exact link to Theorem D

1. **Choose the generator.** [008 §7](notes/008-corona-estimates.pdf#page=11) gives the fixed-generator alternative in the bidisk. Use $p=zw$ and $h=\exp(-(1+p)/(1-p))$. The label “Theorem D” refers to this note.
2. **Keep the rescaling fixed.** For $F=R\circ\Psi$, [087 p. 24](notes/087-right-sides-for-a-fixed-generator-in-the-bidisk-corona-problem.pdf#page=24) gives $M(R)=M((F,h))=\lim_{a\downarrow0}M_a$. Here $M_a$ is the optimal joint column norm for target $h^a$. The map $\Psi$ is fixed before the row and $\Psi\circ A_j\to\mathrm{id}$, $h\circ A_j\to0$ locally uniformly.
3. **Apply the improved estimates.** [087 §§3–6](notes/087-right-sides-for-a-fixed-generator-in-the-bidisk-corona-problem.pdf#page=4) gives the signed identity. [087 §§13–20](notes/087-right-sides-for-a-fixed-generator-in-the-bidisk-corona-problem.pdf#page=14) transfers a disk-complex bound through the two commuting pencils, annulus extension, finite interpolation and separate coefficient norms. [093 §§10–11](notes/093-resolvent-averages-and-pure-power-corona-estimates.pdf#page=15) gives the improved power $L^\gamma$, $L=1+\log(1/a)$. [092 §§2–4](notes/092-fractional-tests-and-sublogarithmic-corona-inverses.pdf#page=3) assembles holomorphic solutions with controlled growth.
4. **Identify the missing bound.** The coefficient $H_a$ of $h$ stays bounded. For the existing family it would suffice to bound $G_a$ on some sequence $a_j\downarrow0$. One may also construct a different family with both coefficients bounded along such a sequence. For existence, constants may depend on the fixed $R$.

### Three possible ways to close this step

| Approach | Available statement | Missing estimate |
|---|---|---|
| Signed integral | [087 (9)](notes/087-right-sides-for-a-fixed-generator-in-the-bidisk-corona-problem.pdf#page=6) and [093 (15)](notes/093-resolvent-averages-and-pure-power-corona-estimates.pdf#page=15) separate the transition and full sublevel terms. | Control the last signed term uniformly as $a\downarrow0$ for the special disk complexes. The full absolute embedding has infinite cost at target one by [087 §24](notes/087-right-sides-for-a-fixed-generator-in-the-bidisk-corona-problem.pdf#page=25). |
| Overlapping strips | [091 §12](notes/091-annulus-extensions-and-gluing-for-the-bidisk-corona-problem.pdf#page=17) gives inverses of common norm on each strip separately. | Choose all inverses so the density of successive differences satisfies [091 (6)](notes/091-annulus-extensions-and-gluing-for-the-bidisk-corona-problem.pdf#page=5). A uniform bound on individual differences loses control over the number of strips. |
| Algebraic quotient | [006 pp. 1–11](notes/006-bidisk-theorem-D.pdf) constructs $1=E_0+hU_0+FV_0$ and $hE_0=FD_0$. Hence $F(E_0G_a+D_0H_a)=h^aE_0$. | Show $E_0$ is in the norm closure of the ideal generated by $F$, or find bounded dividing columns along a sequence. Local convergence of $h^aE_0$ alone does not give this. |

## 4. Which draft to use for each estimate

| Topic | Earlier arguments | Later result or boundary of the method |
|---|---|---|
| Finite interpolation | [082](notes/082-singular-value-ratios-in-the-bidisk-corona-problem.pdf), [083](notes/083-a-spectral-estimate-for-finite-bidisk-corona-tests.pdf), [085](notes/085-the-power-of-the-logarithm-in-finite-corona-tests.pdf) | [093](notes/093-resolvent-averages-and-pure-power-corona-estimates.pdf) gives $s_k\le C_\kappa[1+\log(k/j)]^\gamma s_j$ in **increasing** order. A dimension-free lower bound for $s_1$ is missing. |
| Analytic splittings | [063](notes/063-normalized-schatten-bounds-for-analytic-splittings.pdf), [084](notes/084-the-critical-schatten-exponent-for-analytic-splittings.pdf) | [094](notes/094-a-weak-schatten-endpoint-for-analytic-corona-complexes.pdf) obtains the weak endpoint in **decreasing** singular-value order. Sharp examples in general complexes need not arise from scalar bidisk rows. |
| Moving slice measures | [086](notes/086-moving-slice-measures-and-the-bidisk-corona-problem.pdf), [088](notes/088-a-sublinear-bound-for-moving-slices-in-the-bidisk-corona-problem.pdf), [089](notes/089-combining-vertical-and-horizontal-slices-in-the-bidisk-corona-problem.pdf) | [095 pp. 1–2](notes/095-matrix-weights-for-moving-slice-corona-tests.pdf) gives the improved exponent for its stated disk gap. The order of the conditional law can still enter. The two-direction construction in 089 is a separate operation. |
| Approximate powers | [005 pp. 6–9](notes/005-bidisk-squares-and-cubes.pdf#page=6), [065](notes/065-approximate-powers-and-triangle-coverings.pdf) | [090](notes/090-cuts-for-approximate-powers-on-the-bidisk.pdf) treats coordinate-slice defects and [091 pp. 13–16](notes/091-annulus-extensions-and-gluing-for-the-bidisk-corona-problem.pdf#page=13) treats entire product levels and some weighted variants. The unrestricted Dini criterion concerns pairs. |
| Fractional tests | [092](notes/092-fractional-tests-and-sublogarithmic-corona-inverses.pdf), [093 §12](notes/093-resolvent-averages-and-pure-power-corona-estimates.pdf#page=19) | [097 pp. 2–3](notes/097-fractional-kernels-and-hyperbolic-disk-images.pdf#page=2) gives a hyperbolic movement dichotomy. The estimate in the moving case can diverge as the fractional exponent tends to zero. |
| Fixed Hardy spaces | [061](notes/061-fixed-weighted-tests-for-theorem-D.pdf), [066](notes/066-conditional-errors-and-shifted-tests-for-theorem-D.pdf), [069](notes/069-one-moment-sequence-for-the-bidisk-corona-problem.pdf), [075](notes/075-one-representing-measure-for-the-bidisk-corona-problem.pdf), [079](notes/079-disjoint-analytic-graphs-and-the-bidisk-corona-problem.pdf) | Varying test vectors or right sides are essential. Do not substitute one constant pairing against a representing measure. |
| Individual disks | [001](notes/001-analytic-disk-tests.pdf), [056](notes/056-analytic-disks-and-bounded-levi-control.pdf), [059](notes/059-analytic-disks-and-hankel-form-tests.pdf) | Read the lower-bound hypotheses before inferring anything about the uniform problem. These examples separate the specified tests. The full theorem remains unresolved here. |

For other earlier approaches consult the seven topic filters in the [catalog](index.html). The [JSON file](catalog.json) gives every local section and both volume ranges where applicable.

## 5. Power transfer and quadratic approximation

The [guide supplement](bidisk-corona-research-guide.pdf#page=17) incorporates the recovered argument in `checkpoints/notes/2026-12-24-power-transfer.md` in the project workspace. It replaces the use of the penalty sequence for the lower quadratic bound with a direct identity at each finite budget. The logic is as follows.

1. **Projection identity, [pp. 17–18](bidisk-corona-research-guide.pdf#page=17).** For $N\ge1$, replace the projection in $\omega$ by $P_N=P_{\ker(M_z^*)^N}$. Write $B_{N,K}$ for the worst least $L^2(\nu)$ error over $F$ and probabilities annihilating $z^N\mathcal A$, with column norm at most $K$ in that same space. Then

$$
 B_{N,K}=\sup_{0<t\le1}\{\omega_N(t)-Kt\}.
$$

For one direction pass from a test vector $x$ to the measure $\lvert P_Nx\rvert^2\sigma/\|P_Nx\|^2$ when that projection is nonzero. For the other, $1$ belongs to the kernel on the restricted space, so duality for distance to the image of a ball applies. This avoids a limiting interchange between $\sigma$ and the column. Under failure, [098 (3)](notes/098-the-slice-endpoint-and-constant-disk-limits.pdf#page=3) gives $B_N^2=1-S_{z^N}^{-2}$ for $B_N=\lim_K B_{N,K}$.

2. **Finite data, [pp. 19–20](bidisk-corona-research-guide.pdf#page=19).** Average the candidate column after convolution of the probability. The error increases by at most $K e_l(F)$ for fixed $F$, where $e_l(F)\to0$. Polynomials and positive trigonometric polynomial densities suffice. The density condition at $N=1$ is positivity of $1+2\operatorname{Re}\sum_{j=1}^d f_j(\zeta)\bar w^j$ with analytic polynomial $f_j$. In the finite version the column degree goes to infinity before taking the supremum over data degrees. Uniformity is needed in $K$ across those data for a prescribed error.
3. **Powers, [pp. 21–23](bidisk-corona-research-guide.pdf#page=21).** Combine [028 (29)](notes/028-powers-and-projections.pdf#page=15) with [093 (18)](notes/093-resolvent-averages-and-pure-power-corona-estimates.pdf#page=18) or [097 (19)](notes/097-fractional-kernels-and-hyperbolic-disk-images.pdf#page=19) at the identity disk map. Use $d=D-n$, $r=\exp(-\tau/d)$ and $j=\lceil Ld\rceil$. The average $T$ lies in $z^{d+1}\mathcal A$. Identity (A5) divides only $T$ by $z^d$ and keeps the error multiplied by the bounded auxiliary coefficient. This gives $S_{z^N}=S_z$ for each $N$, sharpening [096 §13](notes/096-conditional-variance-and-the-half-radius-threshold.pdf#page=14).
4. **Order of limits, [p. 24](bidisk-corona-research-guide.pdf#page=24).** Under failure, $\sup_N B_{N,K}=1$ at each finite $K$ by changing an arbitrary nearly singular test to the probability $\lvert x\rvert^2\sigma$ and then smoothing. In contrast $\sup_N B_N=\sqrt{1-S_z^{-2}}$. With budgets $K[1+\log(1+N)]^\gamma$ the supremum tends to $B_z$ as $K\to\infty$. This follows by scaling the first column in (A3) and using the vanishing moment of the residual.

**Two useful checks for a proposed solution.** An estimate for a single density with a budget depending on its minimum is insufficient for $B_z=0$. A constant budget making $B_{N,K}$ strictly below one by a uniform margin for every $N$ would already rule out failure by (A6).

## 6. Review checklist

- In [085 §12](notes/085-the-power-of-the-logarithm-in-finite-corona-tests.pdf#page=13) and [087 §8](notes/087-right-sides-for-a-fixed-generator-in-the-bidisk-corona-problem.pdf#page=9), keep the derivative of the conjugate transpose of the reflected anti-analytic vector. The archived arguments include this term and the corresponding energy bound. The related disk proofs in 085–088 retain the reflected derivative.
- In [079 §9](notes/079-disjoint-analytic-graphs-and-the-bidisk-corona-problem.pdf#page=11) retain the factor of two in the product rescaling. In [036 §8](notes/036-fourier-subspaces.pdf#page=19), check pointwise kernel projections separately from Hardy division.
- Distinguish fixed $n$ with a budget depending on $n$ from a simultaneous bound over all $n$. In particular [096 §13](notes/096-conditional-variance-and-the-half-radius-threshold.pdf#page=14) does not give common budgets for arbitrary powers.
- Keep the full bidisk admissible row class separate from the joint-gap hypotheses on $(F,h)$, and from the fixed composition $F=R\circ\Psi$. Existence for each fixed row and a common norm bound for a whole class can require different arguments.
- When changing an estimate, record the theorem or equation, exact data class, order of suprema and limits, which constants are uniform, and which later results depend on the change. Check the zero and near-boundary regimes separately.

## 7. Archive checks

The guide has 24 pages and the 98 individual drafts have 1,780 pages. Page content streams, page boxes and page labels in both combined volumes were compared with the individual documents. All 1,804 pages of the collection and 168 pages of the selected volume rendered in the file checks. The full PDF has 1,907 bookmarks and eight internal equation jumps. External links are retained as part of the originals, with no claim of current accessibility. These file checks do not certify the mathematics.
