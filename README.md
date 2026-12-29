# The bidisk corona problem

[Read online](https://chen-zhijian.github.io/bidisk-corona/) · [Index of results](https://chen-zhijian.github.io/bidisk-corona/results.html) · [Open problems](chapters/open-problems.md) · [Bibliography](references.md) · [Complete edition](https://chen-zhijian.github.io/bidisk-corona/bidisk-corona.zip)

For a bounded holomorphic row $F$ of length $m$ on $\mathbb D^2$ with $0<\delta\le |F|\le 1$, does there exist a bounded holomorphic column $G$ satisfying $FG=1$ and $\|G\|_\infty\le C(m,\delta)$? **The general question remains open.**

The volumes develop exact reformulations, estimates under restrictions on data or measures, and deductions from hypotheses about extremal laws. The missing uniformity is described in [Open problem 1.1.3](chapters/the-uniform-problem.md#open-problem-uniform-inversion-on-the-bidisk) and [Chapter 42](chapters/open-problems.md). The arguments are presented for independent mathematical evaluation.

## Citation conventions

The three numbers in a statement reference give the chapter, section and position. Equations have separate counters and numbers in parentheses. Tables and figures also have their own counters. Roman numerals in parentheses locate proof subdivisions.

A conditional mark († in the PDFs) applies to the indicated deduction requiring a further assumption. A proved criterion may still have an unverified hypothesis. For instance, [Criterion 1.2.4](chapters/the-uniform-problem.md#criterion-quadratic-tolerance) equates uniform inversion to a strict bound on the squared error at a fixed moment tolerance. At tolerance $1/2$ the required bound is strictly below $1/4$.

## Volumes

### Volume I. Uniform inversion and extremal laws

[Online](https://chen-zhijian.github.io/bidisk-corona/volumes/extremal-laws.html) · [PDF](books/extremal-laws.pdf) · [LaTeX](books/extremal-laws.tex)

An individual row in the bidisk algebra has a bounded inverse as soon as its entries have no common zero on the closed bidisk. The corona problem asks for a bound valid simultaneously for every row of a prescribed length and gap. This volume identifies probabilities that detect the least norm and relates the uniform residual on a slice to a quadratic error and a conditional variance.

A distinction between two thresholds governs the argument. Weighted approximation with exact moments would bound the slice residual by one. To invert, one needs a strict inequality. Allowing a controlled moment error gives a test sensitive to strictness. At tolerance $1/2$, the required bound on the **squared** error is strictly less than $1/4$. The test is exact. Its unrestricted estimate remains open.

- [1. The uniform problem](chapters/the-uniform-problem.md)
- [2. Duality and the slice norm](chapters/duality-and-the-slice-norm.md)
- [3. Finite budgets and relaxed moments](chapters/finite-budgets-and-relaxed-moments.md)
- [4. Extremal probabilities](chapters/extremal-probabilities.md)
- [5. Dual tests and two-coordinate trace costs](chapters/dual-tests-and-two-coordinate-trace-costs.md)

### Volume II. Singular generators, ideals and delayed equations

[Online](https://chen-zhijian.github.io/bidisk-corona/volumes/singular-generators.html) · [PDF](books/singular-generators.pdf) · [LaTeX](books/singular-generators.tex)

In a row containing one prescribed generator, the zero set of that generator is only part of the data. The rate of decay nearby and the norm of a lift from the quotient can decide whether the restricted problem already contains the general one. We describe this distinction for functions of a product, then treat changes of the right side, powers of inner functions and division along graphs.

The model singular inner function $h=\exp(-(1+zw)/(1-zw))$ has no zeros inside the bidisk. Positive powers of $h$ admit estimates as right sides in a Bézout equation. Passing to the constant right side would require uniform control as the exponent decreases to zero. The comparison in [Theorem 7.7.6](chapters/right-sides-and-the-small-exponent-limit.md#theorem-boundary-cost-and-a-sharper-reverse-test-for-the-fixed) makes the cost of this passage explicit for a fixed substitution.

- [6. Structured data and the singular reduction](chapters/structured-data-and-the-singular-reduction.md)
- [7. Right sides and the small-exponent limit](chapters/right-sides-and-the-small-exponent-limit.md)
- [8. Delayed division and powers](chapters/delayed-division-and-powers.md)
- [9. Curves, graphs and singular inner functions](chapters/curves-graphs-and-singular-inner-functions.md)
- [10. Cofactors and the analytic correction](chapters/cofactors-and-the-analytic-correction.md)

### Volume III. Approximation and weighted division

[Online](https://chen-zhijian.github.io/bidisk-corona/volumes/weighted-division.html) · [PDF](books/weighted-division.pdf) · [LaTeX](books/weighted-division.tex)

A weighted approximation asks for a small quadratic error with a common bound on the column. A related division problem asks for equality in a weighted Hardy space. The two costs are different. Even when an analytic column solves the equation exactly and has controlled second norm, its uniform norm may depend on the row.

The first reduction replaces arbitrary slice laws by measures on monomial curves. The rest of the volume gives positive results under restrictions on concentration, motion or frequency support. Two useful conclusions at opposite ends of this range are [Theorem 13.5.2](chapters/conditional-clusters-and-ambient-bounds.md#theorem-all-width-mixtures-on-arbitrarily-many-dyadic-covers) for mixtures of smoothed root laws and [Proposition 16.5.6](chapters/mixed-products-in-arbitrary-length.md#proposition-scalar-division-in-all-lengths-on-mixed-polynomial-products-without) for products of positive trigonometric polynomials. Neither class exhausts the test probabilities.

- [11. Semigroup curves and concentrated measures](chapters/semigroup-curves-and-concentrated-measures.md)
- [12. Porous direction sets](chapters/porous-direction-sets.md)
- [13. Conditional clusters and ambient bounds](chapters/conditional-clusters-and-ambient-bounds.md)
- [14. Angular interpolation](chapters/angular-interpolation.md)
- [15. Fourier support and analytic square functions](chapters/fourier-support-and-analytic-square-functions.md)
- [16. Mixed products in arbitrary length](chapters/mixed-products-in-arbitrary-length.md)

### Volume IV. Analytic disks, interpolation and selection

[Online](https://chen-zhijian.github.io/bidisk-corona/volumes/analytic-selection.html) · [PDF](books/analytic-selection.pdf) · [LaTeX](books/analytic-selection.tex)

On each analytic disk there are many inverse columns. A proof by restriction must select columns compatible on all the disks used in the construction. We treat interpolation, composition and analytic continuation as ways of enforcing that compatibility. Probabilistic selection gives additional estimates on how a chosen inverse changes when the disk changes.

The finite-dimensional formulation in [Criterion 21.1.3](chapters/local-cells-and-extension-metrics.md#criterion-a-plurisubharmonic-extension-test-on-finite-jet-duals) asks for plurisubharmonic functions with a specified translation law and a constant independent of the dimension. Several simple potential functions fail necessary tests even on families admitting a common inverse. The obstruction concerns the proposed potential, leaving the existence of other potentials open.

- [17. Analytic disks and extensions](chapters/analytic-disks-and-extensions.md)
- [18. Selection, composition and retractions](chapters/selection-composition-and-retractions.md)
- [19. Adaptive disk observations](chapters/adaptive-disk-observations.md)
- [20. Stochastic tests and representing laws](chapters/stochastic-tests-and-representing-laws.md)
- [21. Local cells and extension metrics](chapters/local-cells-and-extension-metrics.md)

### Volume V. Frequency geometry and ordered tests

[Online](https://chen-zhijian.github.io/bidisk-corona/volumes/fourier-geometry.html) · [PDF](books/fourier-geometry.pdf) · [LaTeX](books/fourier-geometry.tex)

Order enters the problem twice. The Taylor indices of the data may lie in a family of ordered rectangles. Alternatively, a sequence of conditional observations can be ordered to measure how a hypothetical obstruction develops. Bounds for one ordering need not survive a change of order.

In the division estimates, varying a weight simultaneously at many cuts improves the exponent of a logarithm. In the limiting tests, an order can produce a triangular Fourier projection. We distinguish cost in a model with independent coordinates from the cost of an analytic inverse for a single bidisk row.

- [22. Fourier projections and rectangles](chapters/fourier-projections-and-rectangles.md)
- [23. Trees, cuts and variation](chapters/trees-cuts-and-variation.md)
- [24. Ordered paths and singular tests](chapters/ordered-paths-and-singular-tests.md)
- [25. Stopped histories and physical laws](chapters/stopped-histories-and-physical-laws.md)
- [26. Ordered weights and exponents](chapters/ordered-weights-and-exponents.md)
- [27. Mixed splitting and changes of cone](chapters/mixed-splitting-and-changes-of-cone.md)

### Volume VI. Finite models, jets and coverings

[Online](https://chen-zhijian.github.io/bidisk-corona/volumes/finite-models.html) · [PDF](books/finite-models.pdf) · [LaTeX](books/finite-models.tex)

Which finite tests retain the inverse norm? We compare polynomial relations, analytic matrices in one variable, cyclic jets and a model specified by a permutation cycle and a perfect matching. In each case one must identify the allowable data, the norm of the test and the uniformity needed as the dimension grows.

An operator row can have well behaved local inverses and still have large analytic division cost. To use such an example against the bidisk assertion one would have to realize it with the required scalar row and the prescribed gap. The last chapter examines what survives that additional restriction.

- [28. Finite tests and polynomial relations](chapters/finite-tests-and-polynomial-relations.md)
- [29. Commuting matrices](chapters/commuting-matrices.md)
- [30. Cyclic and branched covers](chapters/cyclic-and-branched-covers.md)
- [31. Cyclic jets and extremal polynomials](chapters/cyclic-jets-and-extremal-polynomials.md)
- [32. Cycles and matchings](chapters/cycles-and-matchings.md)

### Volume VII. Spectral estimates and analytic operator calculus

[Online](https://chen-zhijian.github.io/bidisk-corona/volumes/spectral-estimates.html) · [PDF](books/spectral-estimates.pdf) · [LaTeX](books/spectral-estimates.tex)

If the adjoint of a finite test has a small singular value, how much of the spectrum must be small? Estimates of ranks, traces and singular value ratios give quantitative answers. A normalized trace can stay bounded while the lowest singular value tends to zero. Even estimates for every fixed moment leave a question about concentration on exceptional vectors.

The second part studies multiplication on spaces formed from those vectors. Scalar actions, matrix substitutions and their adjoints have different lifting properties. The final interval criterion concerns a free auxiliary Hilbert space. Its bounded completion leaves a tail that is uncontrolled in the required estimate.

- [33. Size and rank in finite tests](chapters/size-and-rank-in-finite-tests.md)
- [34. Operator ideals and matrix errors](chapters/operator-ideals-and-matrix-errors.md)
- [35. Singular counts and inverse moments](chapters/singular-counts-and-inverse-moments.md)
- [36. Normal actions at the slice threshold](chapters/normal-actions-at-the-slice-threshold.md)
- [37. Matrix quotients and derivative tests](chapters/matrix-quotients-and-derivative-tests.md)

### Volume VIII. Extremal structure and obstructions to uniformity

[Online](https://chen-zhijian.github.io/bidisk-corona/volumes/failure-structure.html) · [PDF](books/failure-structure.pdf) · [LaTeX](books/failure-structure.tex)

What would a sequence of rows with unbounded inverse costs have to look like? One can study a probability attaining the norm of an individual row, a regular testing sequence or a law selected after perturbing the row. The information retained by these choices differs. We indicate when an assertion holds on the original norming law and when the proof changes the data.

Several conclusions are unconditional estimates for a single row. Others are necessary consequences of failure at fixed length and gap, sometimes with an additional hypothesis on the slice coefficient. No sequence with the required divergent costs is constructed. The final chapter collects the main unresolved implications.

- [38. Power tests and norming laws](chapters/power-tests-and-norming-laws.md)
- [39. Localization and domination](chapters/localization-and-domination.md)
- [40. Harmonic metrics and kernel projections](chapters/harmonic-metrics-and-kernel-projections.md)
- [41. Tensor powers and ordered lifts](chapters/tensor-powers-and-ordered-lifts.md)
- [42. Open problems](chapters/open-problems.md)

## Supplementary calculations

The [finite calculations](https://chen-zhijian.github.io/bidisk-corona/computations.html) illustrate the estimates on individual examples. Each Python file uses NumPy and includes its inputs.

- [Projection penalties at fixed budget](computations/exact-penalties.py) · [Proposition 3.2.3](chapters/finite-budgets-and-relaxed-moments.md#proposition-penalties-for-general-ideals-and-the-sharp-projection-bound)
- [Quadratic moments and angles](computations/quadratic-moments.py) · [Proposition 3.3.1](chapters/finite-budgets-and-relaxed-moments.md#proposition-the-exact-angle-for-inexact-quadratic-moments)
- [A moving zero on a semigroup curve](computations/moving-zero.py) · [Proposition 5.1.4](chapters/dual-tests-and-two-coordinate-trace-costs.md#proposition-a-moving-interior-zero-at-the-last-gap)
- [Triangular supports and quotient metrics](computations/triangular-tests.py) · [Proposition 11.4.3](chapters/semigroup-curves-and-concentrated-measures.md#proposition-finite-triangular-tests-with-an-exact-fixed-budget-formula)
- [Tangential interpolation on rectangles](computations/rectangle.py) · [Proposition 11.4.5](chapters/semigroup-curves-and-concentrated-measures.md#proposition-a-finite-rectangle-for-the-original-weighted-test)
- [Reciprocal semigroup matrices](computations/reciprocal-semigroup-matrices.py) · [Theorem 11.4.7](chapters/semigroup-curves-and-concentrated-measures.md#theorem-reciprocal-matrices-for-the-weighted-semigroup-test)
- [Shifted Hankel matrices](computations/hankel-cuts.py) · [(39.1.6)](chapters/localization-and-domination.md#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-matrix-hankel-obstruction)
- [Frequency bands and cuts](computations/hankel-bands.py) · [(26.1.9)](chapters/ordered-weights-and-exponents.md#equation-simultaneous-tilts-and-operator-bounds-on-frequency-a-quantitative-constraint-on-the-number-2)
- [Analytic matrix rotations](computations/matrix-rotations.py) · [Proposition 27.1.1](chapters/mixed-splitting-and-changes-of-cone.md#proposition-lacunary-inner-pairs-beyond-bounded-products-of-matrix-factors)
- [Weighted matrix copies](computations/weighted-matrix-copies.py) · [Lemma 35.1.1](chapters/singular-counts-and-inverse-moments.md#lemma-many-simultaneous-copies-of-the-weighted-spectral-test)
