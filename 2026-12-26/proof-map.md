# The bidisk corona problem

## Results and proof locations through 26 December 2026

[Overview](index.html) · [Guide PDF](bidisk-corona-research-record-2026-12-26.pdf) · [Working proofs PDF](bidisk-corona-working-proofs-2026-12-26.pdf) · [Reader search](index.html#search) · [Files](index.html#files)

Research paused after R259. These are working proofs subject to independent checking. An implication, a conditional result and an example testing an intermediate inequality have different scopes. The full theorem remains unresolved in this record.

For fixed row length and gap, uniform weighted quadratic approximation (B_z = 0) is equivalent to the non-strict slice bound (S_z ≤ 1). Uniform bounded division is equivalent to strictness (S_z < 1). Equality under hypothetical failure is the missing case in the passage between them.

### Where to start

- [Normalization](index.html#G03) and [the weighted curve test](index.html#G04). Keep the gap on the parent row and one budget for every N, row and density at each precision. In [P01](index.html#P01), compare pages 5, 12, 20 and 28.
- [Estimates beyond the cell tail](index.html#G06) and [the escaping example](index.html#G10). The later atomic and finite-width results have additional hypotheses.
- [Final investigation](index.html#G14). The ambient bound is independent of width ratios and may depend on both list bounds. See [R259 (CW1)](index.html#R259-eq-CW1).
- [Crossing estimates](index.html#G22) and [the adaptive interval comparison](index.html#G26). At equality the first loses its strict gain. The second gives only one side of the required control.
- [The separate Theorem D limit](index.html#G29) and [the remaining questions](index.html#G30).
- [Original chronological list](proofs/notes/2026-12-26-research-index.md), [moving finite fibers](proofs/notes/2026-12-24-moving-fibers.md) and [power transfer](proofs/notes/2026-12-24-power-transfer.md).

Each identifier opens the reader. File links in this map also work without JavaScript. Three-digit bracket references in the drafts point to the A series. Numbers in round brackets are local to their source.

## Guide by topic

### Question and reductions

- [G01](index.html#G01) · [The bidisk corona problem](bidisk-corona-research-record-2026-12-26.pdf#page=1) · **Overview**. What uniform division would mean and which parts of the argument remain open.
- [G02](index.html#G02) · [How to read the record](bidisk-corona-research-record-2026-12-26.pdf#page=2) · **Reading guide**. Identifiers, source locations, status conventions and the route through the final investigations.
- [G03](index.html#G03) · [Three assertions to keep separate](bidisk-corona-research-record-2026-12-26.pdf#page=3) · **Equivalence**. The uniform quadratic test, the non-strict slice bound and the strict threshold for inversion.
- [G04](index.html#G04) · [Why the curve still tests the bidisk](bidisk-corona-research-record-2026-12-26.pdf#page=4) · **Reduction**. Equation (3) with the original bidisk gap and a single budget for all degrees and admissible densities.
- [G05](index.html#G05) · [How the tail enters the proof](bidisk-corona-research-record-2026-12-26.pdf#page=5) · **Restricted estimate**. The mass tail in (10), the order of choices and the obstruction from highly concentrated fibers.

### Concentrated probabilities

- [G06](index.html#G06) · [Many directions at one width](bidisk-corona-research-record-2026-12-26.pdf#page=6) · **Restricted estimate**. Porous angular supports, unrestricted masses, one common width and arbitrary root degree.
- [G07](index.html#G07) · [Which Hardy closure is controlled?](bidisk-corona-research-record-2026-12-26.pdf#page=7) · **Restricted estimate**. An exact solution for a specified weighted Hardy closure and the dependence on the width count.
- [G08](index.html#G08) · [One band of arbitrary height](bidisk-corona-research-record-2026-12-26.pdf#page=8) · **Restricted estimate**. Weighted approximation for a Schur polynomial in one relative frequency band, including singular laws.
- [G09](index.html#G09) · [From bands to many scales](bidisk-corona-research-record-2026-12-26.pdf#page=9) · **Restricted estimate**. Sampling the band estimate and summing moment laws whose scales are sufficiently separated.
- [G10](index.html#G10) · [A solved family beyond fixed band covers](bidisk-corona-research-record-2026-12-26.pdf#page=10) · **Limitation**. A solvable family whose mass escapes every fixed threshold and every bounded band cover of the specified kind.
- [G11](index.html#G11) · [Polynomial cost for conditional points](bidisk-corona-research-record-2026-12-26.pdf#page=11) · **Quantitative bound**. An explicit polynomial budget for measurable finite conditional supports with a controlled uncovered mass.
- [G12](index.html#G12) · [Why a fixed ratio now suffices](bidisk-corona-research-record-2026-12-26.pdf#page=12) · **Restricted estimate**. A common ambient bound for doubling scales of atomic laws with local counts and vanishing initial moments.
- [G13](index.html#G13) · [One column at every first coordinate](bidisk-corona-research-record-2026-12-26.pdf#page=13) · **Restricted estimate**. One column works at every first coordinate for a prescribed probability in the other coordinate.
- [G14](index.html#G14) · [Poisson widths with arbitrary ratios](bidisk-corona-research-record-2026-12-26.pdf#page=14) · **Restricted estimate**. Arbitrary ratios of Poisson widths, with fixed bounds on both the number of widths and the conditional list length.

### Duality and moment errors

- [G15](index.html#G15) · [The penalty at a finite budget](bidisk-corona-research-record-2026-12-26.pdf#page=15) · **Identity**. A dual formula for the error at one budget, plus the comparison between first and second norms.
- [G16](index.html#G16) · [First moments and first-norm budgets](bidisk-corona-research-record-2026-12-26.pdf#page=16) · **Reduction**. First norms on the same curves and the distinct effect of a first-norm tolerance on moments.
- [G17](index.html#G17) · [A tolerance that detects equality](bidisk-corona-research-record-2026-12-26.pdf#page=17) · **Conditional criterion**. The finite-budget angle and the strict improvement that would be needed at a quadratic tolerance.
- [G18](index.html#G18) · [Encoding the tests without losing the budget](bidisk-corona-research-record-2026-12-26.pdf#page=18) · **Reduction**. One weighted space encodes the tests. Its uniform lower bound is still an open requirement.

### Finite tests, special rows and delays

- [G19](index.html#G19) · [What a finite calculation can establish](bidisk-corona-research-record-2026-12-26.pdf#page=19) · **Finite criterion**. Nilpotent models, a curve matrix and the projection estimate still needed uniformly in size.
- [G20](index.html#G20) · [Full bounds with additional hypotheses](bidisk-corona-research-record-2026-12-26.pdf#page=20) · **Special cases**. Which frequency, variation and degree hypotheses on the parent row lead to uniform bounds.
- [G21](index.html#G21) · [One orientation and the cost of delay](bidisk-corona-research-record-2026-12-26.pdf#page=21) · **Conditional estimate**. Graph ideals in one orientation, delayed powers and the dependence on the initial delay.
- [G22](index.html#G22) · [Crossing the two coordinates](bidisk-corona-research-record-2026-12-26.pdf#page=22) · **Conditional estimate**. Failure with a slice coefficient above one rules out joint saturation and improves the product bound.
- [G23](index.html#G23) · [Moving delays before the budget limit](bidisk-corona-research-record-2026-12-26.pdf#page=23) · **Conditional estimate**. Crossed moving delays with controlled relative sizes, and graph products with fixed counts.

### Equality and tests of generality

- [G24](index.html#G24) · [Why a slice becomes an indicator](bidisk-corona-research-record-2026-12-26.pdf#page=24) · **Necessary condition**. The Poisson slice under hypothetical failure and the nonuniform approach to the boundary.
- [G25](index.html#G25) · [A necessary integral over all scales](bidisk-corona-research-record-2026-12-26.pdf#page=25) · **Necessary condition**. The maximal defect estimate and the lower bound on a derivative integral over the whole disk.
- [G26](index.html#G26) · [What holds on all adaptive intervals](bidisk-corona-research-record-2026-12-26.pdf#page=26) · **One-sided estimate**. Adaptive interval comparison under the stated path hypotheses, with no upper bound on total adjoint energy.
- [G27](index.html#G27) · [Concentration, actions and missing mass](bidisk-corona-research-record-2026-12-26.pdf#page=27) · **Necessary conditions**. Excluding concentrated parts of singular tests and identifying what can still disperse over scales.
- [G28](index.html#G28) · [Why the target matters](bidisk-corona-research-record-2026-12-26.pdf#page=28) · **Limitation**. A two-term target can retain the general difficulty even where division of one has a uniform bound.

### Remaining limits

- [G29](index.html#G29) · [The independent limit in Theorem D](bidisk-corona-research-record-2026-12-26.pdf#page=29) · **Independent limit**. Theorem D needs bounded costs as the exponent tends to zero. Changing the ideal also changes the limits.
- [G30](index.html#G30) · [What the record leaves unresolved](bidisk-corona-research-record-2026-12-26.pdf#page=30) · **Open questions**. The missing uniform budget, equality under failure, the separate direct limit and the scope of the counterexamples.

## Supplementary papers

### [P01](index.html#P01) · Moving fibers and the bidisk corona endpoint

The parent gap, the slow degree envelope, the cell tail, powers and equality tests. Start on pages 5, 12, 20 and 28.

[PDF, 28 pages](output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.pdf) · [TeX](output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)

### [P02](index.html#P02) · Porous directions and weighted corona division

Weighted division for porous angular labels, the analytic extension step and the boundary of the method.

[PDF, 19 pages](output/pdf/porous-directions-and-weighted-corona-division.pdf) · [TeX](output/pdf/porous-directions-and-weighted-corona-division.tex) · [Source package](output/pdf/porous-directions-and-weighted-corona-division-source.zip)

### [P03](index.html#P03) · One bidisk law for all weighted corona tests

One exceptional probability tests the full uniform approximation question. The conclusion depends on the supremum over parent rows.

[PDF, 26 pages](output/pdf/one-bidisk-law-for-all-weighted-corona-tests.pdf) · [TeX](output/pdf/one-bidisk-law-for-all-weighted-corona-tests.tex) · [Source package](output/pdf/one-bidisk-law-for-all-weighted-corona-tests-source.zip)

### [P04](index.html#P04) · Finite budgets and inexact moments in corona division

A fixed-budget dual formula, a first-norm comparison and quantitative dependence on moment errors.

[PDF, 19 pages](output/pdf/finite-budgets-and-inexact-moments-in-corona-division.pdf) · [TeX](output/pdf/finite-budgets-and-inexact-moments-in-corona-division.tex) · [Source package](output/pdf/finite-budgets-and-inexact-moments-in-corona-division-source.zip)

## Working proofs in order of investigation

- [R001–R021 · Sampling, finite tests and variation](#group-01)
- [R022–R056 · Porous angles and weighted division](#group-02)
- [R057–R072 · Changing tests and one exceptional law](#group-03)
- [R073–R095 · Dual tests and physical measures](#group-04)
- [R096–R112 · Positive kernels and moving disk levels](#group-05)
- [R113–R141 · Structured rows and semigroup matrices](#group-06)
- [R142–R160 · Clusters, scales and localized tests](#group-07)
- [R161–R178 · Harmonic metrics and graph ideals](#group-08)
- [R179–R201 · Labels, stopped histories and analytic kernels](#group-09)
- [R202–R214 · Penalties and inexact moments](#group-10)
- [R215–R234 · All scales and normal actions](#group-11)
- [R235–R241 · Conditional gain on crossing the coordinates](#group-12)
- [R242–R250 · Targets, mixed frequencies and one band](#group-13)
- [R251–R259 · Mixtures and ambient bounds](#group-14)

<a id="group-01"></a>

### R001–R021 · Sampling, finite tests and variation

The opening drafts separate the parent degree from the sampling error, track the physical projection at equality and develop triangular, variation and moving graph tests.

Read with [G04](index.html#G04), [G05](index.html#G05), [G19](index.html#G19), [G20](index.html#G20), [G25](index.html#G25).

#### [R001](index.html#R001) · Concentrated densities on the numerical semigroup curves

Sampling estimate (C2) independent of the parent degree. Uniform weighted product Koszul division with a bounded number of graph factors, arbitrary root degree (C3)–(C8).

[Proof pp. 3–7](bidisk-corona-working-proofs-2026-12-26.pdf#page=3) · [Original Markdown](proofs/notes/2026-12-26-concentrated-weights.md) · Equations [C1](index.html#R001-eq-C1), [C2](index.html#R001-eq-C2), [C3](index.html#R001-eq-C3), [C4](index.html#R001-eq-C4), [C5](index.html#R001-eq-C5), [C6](index.html#R001-eq-C6), [C7](index.html#R001-eq-C7), [C8](index.html#R001-eq-C8), [C9](index.html#R001-eq-C9)

#### [R002](index.html#R002) · Frequency projections on approximate null vectors

At equality. (P7) maximal Poisson discrepancy for intertwiners, (P11) physical selection for moving cuts, (P15) necessary operator derivative lower bound.

> **Editorial note.** The lower bound is necessary for the stated failure tests. An upper bound below it, uniform over all scales, is missing.

[Proof pp. 8–13](bidisk-corona-working-proofs-2026-12-26.pdf#page=8) · [Original Markdown](proofs/notes/2026-12-26-physical-projections.md) · Equations [P1](index.html#R002-eq-P1), [P2](index.html#R002-eq-P2), [P3](index.html#R002-eq-P3), [P4](index.html#R002-eq-P4), [P5](index.html#R002-eq-P5), [P6](index.html#R002-eq-P6), [P7](index.html#R002-eq-P7), [P8](index.html#R002-eq-P8), [P9](index.html#R002-eq-P9), [P10](index.html#R002-eq-P10), [P11](index.html#R002-eq-P11), [P12](index.html#R002-eq-P12), [P13](index.html#R002-eq-P13), [P14](index.html#R002-eq-P14), [P15](index.html#R002-eq-P15)

#### [R003](index.html#R003) · Scalar localization on the limiting null space

At equality. Disk actions are central on singular vectors, with the gap retained on tails for bounded relative frequencies and radial dilations (L6)–(L8).

[Proof pp. 14–18](bidisk-corona-working-proofs-2026-12-26.pdf#page=14) · [Original Markdown](proofs/notes/2026-12-26-scalar-localization.md) · Equations [L1](index.html#R003-eq-L1), [L2](index.html#R003-eq-L2), [L3](index.html#R003-eq-L3), [L4](index.html#R003-eq-L4), [L5](index.html#R003-eq-L5), [L6](index.html#R003-eq-L6), [L7](index.html#R003-eq-L7), [L8](index.html#R003-eq-L8)

#### [R004](index.html#R004) · Uniform division along chains of powers

Moving powers have nested bounded support idempotents in the quotient by the row. (D4) obstructs a free holomorphic interpolation rule. (D5) identifies the dilation ideal.

[Proof pp. 19–21](bidisk-corona-working-proofs-2026-12-26.pdf#page=19) · [Original Markdown](proofs/notes/2026-12-26-power-chains.md) · Equations [D1](index.html#R004-eq-D1), [D2](index.html#R004-eq-D2), [D3](index.html#R004-eq-D3), [D4](index.html#R004-eq-D4), [D5](index.html#R004-eq-D5)

#### [R005](index.html#R005) · Concentrated moving directions and polynomial remainders

Uniform clustered directions of spread comparable with reciprocal degree, including an approximate normality criterion in a flag model.

[Proof pp. 22–26](bidisk-corona-working-proofs-2026-12-26.pdf#page=22) · [Original Markdown](proofs/notes/2026-12-26-clustered-directions.md) · Equations [H1](index.html#R005-eq-H1), [H2](index.html#R005-eq-H2), [H3](index.html#R005-eq-H3), [H4](index.html#R005-eq-H4), [H5](index.html#R005-eq-H5), [H6](index.html#R005-eq-H6), [H7](index.html#R005-eq-H7)

#### [R006](index.html#R006) · Finite triangular tests with an exact fixed-budget formula

Exact finite triangular matrix tests for every budget and for the full inverse cost, (T1)–(T9).

[Proof pp. 27–30](bidisk-corona-working-proofs-2026-12-26.pdf#page=27) · [Original Markdown](proofs/notes/2026-12-26-triangular-tests.md) · Equations [T1](index.html#R006-eq-T1), [T2](index.html#R006-eq-T2), [T3](index.html#R006-eq-T3), [T4](index.html#R006-eq-T4), [T5](index.html#R006-eq-T5), [T6](index.html#R006-eq-T6), [T7](index.html#R006-eq-T7), [T8](index.html#R006-eq-T8), [T9](index.html#R006-eq-T9), [T10](index.html#R006-eq-T10)

#### [R007](index.html#R007) · Cutting the triangular tests and a limitation of comparison with product spaces

Tail inequalities for triangular tests, and a limitation on uniformly controlled analytic families of intertwiners.

[Proof pp. 31–33](bidisk-corona-working-proofs-2026-12-26.pdf#page=31) · [Original Markdown](proofs/notes/2026-12-26-triangular-cuts.md) · Equations [J1](index.html#R007-eq-J1), [J2](index.html#R007-eq-J2), [J3](index.html#R007-eq-J3), [J4](index.html#R007-eq-J4), [J5](index.html#R007-eq-J5), [J6](index.html#R007-eq-J6), [J7](index.html#R007-eq-J7)

#### [R008](index.html#R008) · An auxiliary disk and finite lists of observations

Uniform inversion from localized augmented rows. Fixed finite adaptive scalar observations and a product application.

[Proof pp. 34–36](bidisk-corona-working-proofs-2026-12-26.pdf#page=34) · [Original Markdown](proofs/notes/2026-12-26-auxiliary-disk.md) · Equations [A1](index.html#R008-eq-A1), [A2](index.html#R008-eq-A2), [A3](index.html#R008-eq-A3), [A4](index.html#R008-eq-A4), [A5](index.html#R008-eq-A5)

#### [R009](index.html#R009) · Splitting a given singular test along an adaptive list

At equality. Simultaneous conditioning of a given singular vector on bounded-depth observations. Arbitrary finite branching.

[Proof pp. 37–39](bidisk-corona-working-proofs-2026-12-26.pdf#page=37) · [Original Markdown](proofs/notes/2026-12-26-adaptive-localization.md) · Equations [I1](index.html#R009-eq-I1), [I2](index.html#R009-eq-I2), [I3](index.html#R009-eq-I3), [I4](index.html#R009-eq-I4), [I5](index.html#R009-eq-I5), [I6](index.html#R009-eq-I6)

#### [R010](index.html#R010) · Relative changes of the extremal tail across arbitrary moving bands

Assuming failure and S_z greater than one. Uniform bounds on the odds of the extremal frequency tails on comparable scales.

[Proof pp. 40–41](bidisk-corona-working-proofs-2026-12-26.pdf#page=40) · [Original Markdown](proofs/notes/2026-12-26-extremal-odds.md) · Equations [R1](index.html#R010-eq-R1), [R2](index.html#R010-eq-R2), [R3](index.html#R010-eq-R3), [R4](index.html#R010-eq-R4), [R5](index.html#R010-eq-R5)

#### [R011](index.html#R011) · Weighted transfer on nested cyclic grids

Weighted division under cyclic symmetry with nested grids of divisible orders, including mixtures.

[Proof pp. 42–43](bidisk-corona-working-proofs-2026-12-26.pdf#page=42) · [Original Markdown](proofs/notes/2026-12-26-nested-grids.md) · Equations [G1](index.html#R011-eq-G1), [G2](index.html#R011-eq-G2), [G3](index.html#R011-eq-G3), [G4](index.html#R011-eq-G4)

#### [R012](index.html#R012) · Reflected complexes and the order of the two frequency distributions

Finite polynomial inner matrix tests, normalized coinner and inner complexes, and reflection (K5). At equality, two frequency distributions satisfy (K6)–(K8).

[Proof pp. 44–47](bidisk-corona-working-proofs-2026-12-26.pdf#page=44) · [Original Markdown](proofs/notes/2026-12-26-reflected-complexes.md) · Equations [K1](index.html#R012-eq-K1), [K2](index.html#R012-eq-K2), [K3](index.html#R012-eq-K3), [K4](index.html#R012-eq-K4), [K5](index.html#R012-eq-K5), [K6](index.html#R012-eq-K6), [K7](index.html#R012-eq-K7), [K8](index.html#R012-eq-K8)

#### [R013](index.html#R013) · A common weighted solution operator and variable-width mixtures

Smooth paraproduct correction for mixtures of positive graph factors of arbitrary degrees. Uniform mixed commutator estimate (U5).

[Proof pp. 48–51](bidisk-corona-working-proofs-2026-12-26.pdf#page=48) · [Original Markdown](proofs/notes/2026-12-26-paraproduct-weights.md) · Equations [U1](index.html#R013-eq-U1), [U2](index.html#R013-eq-U2), [U3](index.html#R013-eq-U3), [U4](index.html#R013-eq-U4), [U5](index.html#R013-eq-U5), [U6](index.html#R013-eq-U6), [U7](index.html#R013-eq-U7), [U8](index.html#R013-eq-U8), [U9](index.html#R013-eq-U9)

#### [R014](index.html#R014) · Derivative energy near the unimodular levels of an inner function

Uniform derivative energy bound for model-space vectors on the region where an inner function has modulus near one (M1).

[Proof pp. 52–54](bidisk-corona-working-proofs-2026-12-26.pdf#page=52) · [Original Markdown](proofs/notes/2026-12-26-model-space-energy.md) · Equations [M1](index.html#R014-eq-M1), [M2](index.html#R014-eq-M2), [M3](index.html#R014-eq-M3), [M4](index.html#R014-eq-M4), [M5](index.html#R014-eq-M5), [M6](index.html#R014-eq-M6)

#### [R015](index.html#R015) · Common solution operators for weights built from one arbitrary inner function

One arbitrary inner function in positive weight factors. Uniform shell paraproduct bound (N2).

[Proof pp. 55–58](bidisk-corona-working-proofs-2026-12-26.pdf#page=55) · [Original Markdown](proofs/notes/2026-12-26-inner-paraproducts.md) · Equations [N1](index.html#R015-eq-N1), [N2](index.html#R015-eq-N2), [N3](index.html#R015-eq-N3), [N4](index.html#R015-eq-N4), [N5](index.html#R015-eq-N5), [N6](index.html#R015-eq-N6)

#### [R016](index.html#R016) · A corona bound from the pointwise variation of smooth frequency cutoffs

Uniform full division under bounded pointwise total variation of smooth frequency cutoffs. Power inversion at the cutoff scale (V1).

[Proof pp. 59–61](bidisk-corona-working-proofs-2026-12-26.pdf#page=59) · [Original Markdown](proofs/notes/2026-12-26-frequency-variation.md) · Equations [V1](index.html#R016-eq-V1), [V2](index.html#R016-eq-V2), [V3](index.html#R016-eq-V3), [V4](index.html#R016-eq-V4), [V5](index.html#R016-eq-V5), [V6](index.html#R016-eq-V6)

#### [R017](index.html#R017) · Moving factors at many scales

Simultaneous approximate division for a bounded array of targets of varying orders (W1).

[Proof pp. 62–63](bidisk-corona-working-proofs-2026-12-26.pdf#page=62) · [Original Markdown](proofs/notes/2026-12-26-moving-products.md) · Equations [W1](index.html#R017-eq-W1), [W2](index.html#R017-eq-W2)

#### [R018](index.html#R018) · Ordered iteration and analytic cutoffs

Factorial bound on ordered residual products. Exact inversion in peak derivative classes.

[Proof pp. 64–65](bidisk-corona-working-proofs-2026-12-26.pdf#page=64) · [Original Markdown](proofs/notes/2026-12-26-peak-chains.md) · Equations [O1](index.html#R018-eq-O1), [O2](index.html#R018-eq-O2), [O3](index.html#R018-eq-O3), [O4](index.html#R018-eq-O4), [O5](index.html#R018-eq-O5), [O6](index.html#R018-eq-O6)

#### [R019](index.html#R019) · Uniform corona bounds for variation near finitely many moving graphs

Full uniform division for rows with derivative controlled by distance to finitely many analytic graphs or peaks (Q1).

[Proof pp. 66–68](bidisk-corona-working-proofs-2026-12-26.pdf#page=66) · [Original Markdown](proofs/notes/2026-12-26-graph-variation.md) · Equations [Q1](index.html#R019-eq-Q1), [Q2](index.html#R019-eq-Q2), [Q3](index.html#R019-eq-Q3), [Q4](index.html#R019-eq-Q4), [Q5](index.html#R019-eq-Q5), [Q6](index.html#R019-eq-Q6), [Q7](index.html#R019-eq-Q7), [Q8](index.html#R019-eq-Q8)

#### [R020](index.html#R020) · Degree-free high-power division near branched graphs

Arbitrary root degrees in the graph derivative bound. Only division of the corresponding high power (B1). Scalarization (B2)–(B3).

[Proof pp. 69–71](bidisk-corona-working-proofs-2026-12-26.pdf#page=69) · [Original Markdown](proofs/notes/2026-12-26-branched-variation.md) · Equations [B1](index.html#R020-eq-B1), [B2](index.html#R020-eq-B2), [B3](index.html#R020-eq-B3), [B4](index.html#R020-eq-B4), [B5](index.html#R020-eq-B5), [B6](index.html#R020-eq-B6), [B7](index.html#R020-eq-B7)

#### [R021](index.html#R021) · A martingale correction for moving directions

Martingale correction of disk inverses on moving directions (M3), and quadratic approximation when the cell labels have a summable bandwidth loss.

[Proof pp. 72–75](bidisk-corona-working-proofs-2026-12-26.pdf#page=72) · [Original Markdown](proofs/notes/2026-12-26-martingale-inverses.md) · Equations [M2](index.html#R021-eq-M2), [M3](index.html#R021-eq-M3), [M4](index.html#R021-eq-M4), [M5](index.html#R021-eq-M5), [M6](index.html#R021-eq-M6), [M7](index.html#R021-eq-M7), [M8](index.html#R021-eq-M8)

<a id="group-02"></a>

### R022–R056 · Porous angles and weighted division

Starting with Cantor directions, these arguments reach arbitrary masses on uniformly porous angular sets. Exact division in the stated Hardy closures, energy estimates and the projection obstruction have different conclusions.

Read with [G06](index.html#G06), [G07](index.html#G07), [G25](index.html#G25), [P02](index.html#P02).

#### [R022](index.html#R022) · A family of direction measures with arbitrarily many populated scales

Cantor example with exponentially many distinct directions and positive analytic polynomial labels.

[Proof pp. 77–78](bidisk-corona-working-proofs-2026-12-26.pdf#page=77) · [Original Markdown](proofs/notes/2026-12-26-cantor-directions.md) · Equations [C9](index.html#R022-eq-C9)

#### [R023](index.html#R023) · Positive densities with a Cantor tree of moving peaks

Ultra-thin Poisson neighborhoods of the finite Cantor trees. See 31–32 for arbitrary common widths.

[Proof pp. 79–82](bidisk-corona-working-proofs-2026-12-26.pdf#page=79) · [Original Markdown](proofs/notes/2026-12-26-cantor-weights.md) · Equations [C10](index.html#R023-eq-C10), [C11](index.html#R023-eq-C11), [C12](index.html#R023-eq-C12), [C13](index.html#R023-eq-C13), [C14](index.html#R023-eq-C14), [C15](index.html#R023-eq-C15), [C16](index.html#R023-eq-C16)

#### [R024](index.html#R024) · Exact division on the high slots of a smoothed angular measure

Uniform outer polynomial and reciprocal approximation (Z1) and weighted high slots for monomial motion. See 29.

[Proof pp. 83–84](bidisk-corona-working-proofs-2026-12-26.pdf#page=83) · [Original Markdown](proofs/notes/2026-12-26-high-weighted-slots.md) · Equations [Z1](index.html#R024-eq-Z1), [Z2](index.html#R024-eq-Z2), [Z3](index.html#R024-eq-Z3)

#### [R025](index.html#R025) · Local polynomial labels on the moving direction tree

Level-dependent bounds on Cantor labels stable under angular smoothing.

[Proof pp. 85–88](bidisk-corona-working-proofs-2026-12-26.pdf#page=85) · [Original Markdown](proofs/notes/2026-12-26-local-cantor-labels.md) · Equations [E1](index.html#R025-eq-E1), [E2](index.html#R025-eq-E2), [E3](index.html#R025-eq-E3), [E4](index.html#R025-eq-E4), [E5](index.html#R025-eq-E5), [E6](index.html#R025-eq-E6)

#### [R026](index.html#R026) · Removing the width restriction for monomial motion

All common Poisson widths on Cantor trees under monomial motion. Superseded by 29–32.

[Proof pp. 89–91](bidisk-corona-working-proofs-2026-12-26.pdf#page=89) · [Original Markdown](proofs/notes/2026-12-26-all-cantor-widths.md) · Equations [E7](index.html#R026-eq-E7), [E8](index.html#R026-eq-E8), [E9](index.html#R026-eq-E9), [E10](index.html#R026-eq-E10), [E11](index.html#R026-eq-E11), [E12](index.html#R026-eq-E12)

#### [R027](index.html#R027) · Collective power transfer and record increases

Collective power transfer for Hilbert arrays and a selection lemma. At equality, centrality for rectangular band products.

[Proof pp. 92–94](bidisk-corona-working-proofs-2026-12-26.pdf#page=92) · [Original Markdown](proofs/notes/2026-12-26-collective-powers.md) · Equations [C1](index.html#R027-eq-C1), [C2](index.html#R027-eq-C2), [C3](index.html#R027-eq-C3), [C4](index.html#R027-eq-C4), [C5](index.html#R027-eq-C5)

#### [R028](index.html#R028) · A norming Hankel operator and simultaneous cuts

Norming Hankel operator for any row length. At equality, operator-norm estimates in (H3). (H6) is an abstract obstruction to one-shift arguments.

[Proof pp. 95–97](bidisk-corona-working-proofs-2026-12-26.pdf#page=95) · [Original Markdown](proofs/notes/2026-12-26-hankel-cuts.md) · Equations [H1](index.html#R028-eq-H1), [H2](index.html#R028-eq-H2), [H3](index.html#R028-eq-H3), [H4](index.html#R028-eq-H4), [H5](index.html#R028-eq-H5), [H6](index.html#R028-eq-H6)

#### [R029](index.html#R029) · Weighted division for inner powers by successive coarsening

Division at high powers of either of two arbitrary bidisk inner functions under a smoothed ratio weight (Z4). High-slot division for arbitrary inner motion (Z6).

[Proof pp. 98–99](bidisk-corona-working-proofs-2026-12-26.pdf#page=98) · [Original Markdown](proofs/notes/2026-12-26-inner-weighted-slots.md) · Equations [Z4](index.html#R029-eq-Z4), [Z5](index.html#R029-eq-Z5), [Z6](index.html#R029-eq-Z6)

#### [R030](index.html#R030) · Positive-frequency labels on porous sets

Spectral-gap uniqueness on porous sets, uniform polynomial cell labels, and smoothed doubling estimates (P16)–(P20).

[Proof pp. 100–102](bidisk-corona-working-proofs-2026-12-26.pdf#page=100) · [Original Markdown](proofs/notes/2026-12-26-porous-labels.md) · Equations [P16](index.html#R030-eq-P16), [P17](index.html#R030-eq-P17), [P18](index.html#R030-eq-P18), [P19](index.html#R030-eq-P19), [P20](index.html#R030-eq-P20)

#### [R031](index.html#R031) · Quadratic approximation on porous doubling directions

Uniform quadratic approximation on porous doubling angular laws for any inner motion and common Poisson width including zero (P21).

[Proof pp. 103–105](bidisk-corona-working-proofs-2026-12-26.pdf#page=103) · [Original Markdown](proofs/notes/2026-12-26-porous-directions.md) · Equations [P21](index.html#R031-eq-P21), [P22](index.html#R031-eq-P22), [P23](index.html#R031-eq-P23), [P24](index.html#R031-eq-P24)

#### [R032](index.html#R032) · Arbitrarily many roots over porous doubling directions

Extension to arbitrarily many equally weighted roots (BR1). Uses 20, 24, 29–31. (BR10) explains removal of the last power without a degree loss.

[Proof pp. 106–110](bidisk-corona-working-proofs-2026-12-26.pdf#page=106) · [Original Markdown](proofs/notes/2026-12-26-branched-porous-directions.md) · Equations [BR1](index.html#R032-eq-BR1), [BR2](index.html#R032-eq-BR2), [BR3](index.html#R032-eq-BR3), [BR4](index.html#R032-eq-BR4), [BR5](index.html#R032-eq-BR5), [BR6](index.html#R032-eq-BR6), [BR7](index.html#R032-eq-BR7), [BR8](index.html#R032-eq-BR8), [BR9](index.html#R032-eq-BR9), [BR10](index.html#R032-eq-BR10)

#### [R033](index.html#R033) · Dispersion on arbitrary lists of frequency bands

Sharp logarithmic cost for cumulative Hankel cuts on arbitrary lists of intervals (SC2). Conditional quantitative dispersion of witnesses at equality.

[Proof pp. 111–112](bidisk-corona-working-proofs-2026-12-26.pdf#page=111) · [Original Markdown](proofs/notes/2026-12-26-selected-octaves.md) · Equations [SC1](index.html#R033-eq-SC1), [SC2](index.html#R033-eq-SC2), [SC3](index.html#R033-eq-SC3), [SC4](index.html#R033-eq-SC4), [SC5](index.html#R033-eq-SC5)

#### [R034](index.html#R034) · Exponential angular degree reduction on a porous support

Exponential degree reduction on a porous support by extremal interpolation nodes, with no control in the gaps (AC1).

[Proof pp. 113–114](bidisk-corona-working-proofs-2026-12-26.pdf#page=113) · [Original Markdown](proofs/notes/2026-12-26-porous-compression.md) · Equations [AC1](index.html#R034-eq-AC1), [AC2](index.html#R034-eq-AC2), [AC3](index.html#R034-eq-AC3), [AC4](index.html#R034-eq-AC4)

#### [R035](index.html#R035) · Arbitrary angular masses on uniformly porous supports

Arbitrary angular masses on porous supports at zero width. Orthogonal polynomial bands, commutator estimate, and scalarized inverse (AB1)–(AB8).

[Proof pp. 115–118](bidisk-corona-working-proofs-2026-12-26.pdf#page=115) · [Original Markdown](proofs/notes/2026-12-26-orthogonal-angular-blocks.md) · Equations [AB1](index.html#R035-eq-AB1), [AB2](index.html#R035-eq-AB2), [AB3](index.html#R035-eq-AB3), [AB4](index.html#R035-eq-AB4), [AB5](index.html#R035-eq-AB5), [AB6](index.html#R035-eq-AB6), [AB7](index.html#R035-eq-AB7), [AB8](index.html#R035-eq-AB8)

#### [R036](index.html#R036) · Quantitative localized labels on porous supports

Localized positive polynomials with errors decaying on the porous set and explicit growth in its gaps (PL1)–(PL8).

[Proof pp. 119–121](bidisk-corona-working-proofs-2026-12-26.pdf#page=119) · [Original Markdown](proofs/notes/2026-12-26-localized-porous-labels.md) · Equations [PL1](index.html#R036-eq-PL1), [PL2](index.html#R036-eq-PL2), [PL3](index.html#R036-eq-PL3), [PL4](index.html#R036-eq-PL4), [PL5](index.html#R036-eq-PL5), [PL6](index.html#R036-eq-PL6), [PL7](index.html#R036-eq-PL7), [PL8](index.html#R036-eq-PL8)

#### [R037](index.html#R037) · Arbitrary masses and every common Poisson width on porous supports

Uniform quadratic approximation for arbitrary angular masses on uniformly porous supports, every common Poisson width, every inner motion and any number of roots (PA1).

[Proof pp. 122–124](bidisk-corona-working-proofs-2026-12-26.pdf#page=122) · [Original Markdown](proofs/notes/2026-12-26-porous-all-masses.md) · Equations [PA1](index.html#R037-eq-PA1), [PA2](index.html#R037-eq-PA2), [PA3](index.html#R037-eq-PA3)

#### [R038](index.html#R038) · A lacunary obstruction to recovering the two exterior sectors

For pairs, (RP1)–(RP2) express exact weighted division in the homogeneous family by angular exterior sectors. (RP3)–(RP5) exhibit loss of order √d for general bounded symbols even with the three analyticity constraints, using strictly positive finite Riesz products. No common row is supplied.

> **Editorial note.** The obstruction concerns recovery of the exterior sectors by projection. It supplies no counterexample to the corona theorem.

[Proof pp. 125–126](bidisk-corona-working-proofs-2026-12-26.pdf#page=125) · [Original Markdown](proofs/notes/2026-12-26-riesz-projection.md) · Equations [RP1](index.html#R038-eq-RP1), [RP2](index.html#R038-eq-RP2), [RP3](index.html#R038-eq-RP3), [RP4](index.html#R038-eq-RP4), [RP5](index.html#R038-eq-RP5)

#### [R039](index.html#R039) · Directional energy on all scales

Assuming the non-strict endpoint, (DE1)–(DE7) give vanishing derivative energy of singular vectors in any directions chosen along a tree of bounded packing, including analytic vectors and analytic Hilbert–Schmidt tests, uniformly on the entire disk.

[Proof pp. 127–129](bidisk-corona-working-proofs-2026-12-26.pdf#page=127) · [Original Markdown](proofs/notes/2026-12-26-directional-energy.md) · Equations [DE1](index.html#R039-eq-DE1), [DE2](index.html#R039-eq-DE2), [DE3](index.html#R039-eq-DE3), [DE4](index.html#R039-eq-DE4), [DE5](index.html#R039-eq-DE5), [DE6](index.html#R039-eq-DE6), [DE7](index.html#R039-eq-DE7)

#### [R040](index.html#R040) · Normalized directions and the boundary distribution of energy

(NE1) normalized directions, (NE2) vanishing total scalar norm-gradient energy, (NE4)–(NE5) identify boundary squared norms in L¹ with the Poisson averages of derivative energy, uniformly including every disk self-map fixing zero. Conditional on the non-strict endpoint.

[Proof pp. 130–131](bidisk-corona-working-proofs-2026-12-26.pdf#page=130) · [Original Markdown](proofs/notes/2026-12-26-normalized-energy.md) · Equations [NE1](index.html#R040-eq-NE1), [NE2](index.html#R040-eq-NE2), [NE3](index.html#R040-eq-NE3), [NE4](index.html#R040-eq-NE4), [NE5](index.html#R040-eq-NE5)

#### [R041](index.html#R041) · An extremal evaluation formula with moving Laurent bandwidth

Under S_z>1, every scale N with α(N) tending to zero has a common h in z^(4N)A. (ET3)–(ET4) compute the optimal residual on targets P(z,h), with moving Laurent support and a slowly growing budget. (ET5) controls all projected conditional moments through the chosen scale.

[Proof pp. 132–134](bidisk-corona-working-proofs-2026-12-26.pdf#page=132) · [Original Markdown](proofs/notes/2026-12-26-extremal-targets.md) · Equations [ET1](index.html#R041-eq-ET1), [ET2](index.html#R041-eq-ET2), [ET3](index.html#R041-eq-ET3), [ET4](index.html#R041-eq-ET4), [ET5](index.html#R041-eq-ET5)

#### [R042](index.html#R042) · A large subspace version of the extremal formula

(LS1)–(LS5) extend the formula to quadratic data on an evaluation subspace of relative codimension o(1), using an exact Poisson substitution bound and three trace estimates. At least (1−o(1))(2N+1) almost null directions follow in the restricted probability test.

[Proof pp. 135–136](bidisk-corona-working-proofs-2026-12-26.pdf#page=135) · [Original Markdown](proofs/notes/2026-12-26-large-subspace.md) · Equations [LS1](index.html#R042-eq-LS1), [LS2](index.html#R042-eq-LS2), [LS3](index.html#R042-eq-LS3), [LS4](index.html#R042-eq-LS4), [LS5](index.html#R042-eq-LS5)

#### [R043](index.html#R043) · A uniform bound for arrays with few changes in each dyadic interval

Unconditional from [036]. (GS1) replaces the number of distinct array rows by the maximal number per dyadic interval about any cut. Includes uniform division for shifts with exponentially increasing cumulative delays. (GS4) disproves an averaging bound.

[Proof pp. 137–139](bidisk-corona-working-proofs-2026-12-26.pdf#page=137) · [Original Markdown](proofs/notes/2026-12-26-geometric-staircases.md) · Equations [GS1](index.html#R043-eq-GS1), [GS2](index.html#R043-eq-GS2), [GS3](index.html#R043-eq-GS3), [GS4](index.html#R043-eq-GS4)

#### [R044](index.html#R044) · Clusters and a limitation of the staircase estimate

Finite nesting costs linearly in depth. A Cantor set of changes in both axes gives logarithmic growth for the support projection, excluded for pairs by [036, (22)].

[Proof pp. 140–141](bidisk-corona-working-proofs-2026-12-26.pdf#page=140) · [Original Markdown](proofs/notes/2026-12-26-cantor-staircases.md) · Equations [CS1](index.html#R044-eq-CS1), [CS2](index.html#R044-eq-CS2)

#### [R045](index.html#R045) · An extension estimate in sloping Fourier bands

For a pair, a bounded extension of the negative-first field after a smooth high angular cutoff agrees on an entire sloping half-plane. Local row counts control all crossings in one band.

[Proof pp. 142–143](bidisk-corona-working-proofs-2026-12-26.pdf#page=142) · [Original Markdown](proofs/notes/2026-12-26-sloping-bands.md) · Equations [SB1](index.html#R045-eq-SB1), [SB2](index.html#R045-eq-SB2), [SB3](index.html#R045-eq-SB3)

#### [R046](index.html#R046) · Simultaneous approximation on porous directions and product Haar measure

One physical column for a porous angular law of any common width and product Haar. The two pieces use bounded concentrating polynomials, a mixed Lp estimate and a slower angular interpolation schedule.

[Proof pp. 144–147](bidisk-corona-working-proofs-2026-12-26.pdf#page=144) · [Original Markdown](proofs/notes/2026-12-26-porous-with-background.md) · Equations [PB1](index.html#R046-eq-PB1), [PB2](index.html#R046-eq-PB2), [PB3](index.html#R046-eq-PB3), [PB4](index.html#R046-eq-PB4), [PB5](index.html#R046-eq-PB5), [PB6](index.html#R046-eq-PB6), [PB7](index.html#R046-eq-PB7), [PB8](index.html#R046-eq-PB8), [PB9](index.html#R046-eq-PB9)

#### [R047](index.html#R047) · Local angular norms and masking the high slots

Localized mixed circle norms, sharp log growth at the sampling scale, exact high division retaining dyadic moments and relative masks.

[Proof pp. 148–151](bidisk-corona-working-proofs-2026-12-26.pdf#page=148) · [Original Markdown](proofs/notes/2026-12-26-local-angular-norms.md) · Equations [LN1](index.html#R047-eq-LN1), [LN2](index.html#R047-eq-LN2), [LN3](index.html#R047-eq-LN3), [LN4](index.html#R047-eq-LN4), [LN5](index.html#R047-eq-LN5), [LN6](index.html#R047-eq-LN6), [LN7](index.html#R047-eq-LN7), [LN8](index.html#R047-eq-LN8)

#### [R048](index.html#R048) · A martingale formula with any fixed order of cancellation

An arbitrary order telescoping correction, conditional moment bounds on the polynomial root extensions and a retained sum for high targets.

[Proof pp. 152–155](bidisk-corona-working-proofs-2026-12-26.pdf#page=152) · [Original Markdown](proofs/notes/2026-12-26-higher-martingale.md) · Equations [HM1](index.html#R048-eq-HM1), [HM2](index.html#R048-eq-HM2), [HM3](index.html#R048-eq-HM3), [HM4](index.html#R048-eq-HM4), [HM5](index.html#R048-eq-HM5), [HM6](index.html#R048-eq-HM6), [HM7](index.html#R048-eq-HM7)

#### [R049](index.html#R049) · A localized correction for a narrower porous law

Quantitative angular polynomials with variable degree fraction and negligible leakage of a finer correction.

[Proof pp. 156–158](bidisk-corona-working-proofs-2026-12-26.pdf#page=156) · [Original Markdown](proofs/notes/2026-12-26-fine-angular-extension.md) · Equations [FE1](index.html#R049-eq-FE1), [FE2](index.html#R049-eq-FE2), [FE3](index.html#R049-eq-FE3), [FE4](index.html#R049-eq-FE4), [FE5](index.html#R049-eq-FE5)

#### [R050](index.html#R050) · Uniform weighted approximation for any fixed number of Poisson widths

One column simultaneously for any fixed number of (possibly very different) widths, independent supports within a common degree and motion. Starts at target 1 without a power estimate.

[Proof pp. 159–161](bidisk-corona-working-proofs-2026-12-26.pdf#page=159) · [Original Markdown](proofs/notes/2026-12-26-finite-widths.md) · Equations [FW1](index.html#R050-eq-FW1), [FW2](index.html#R050-eq-FW2), [FW3](index.html#R050-eq-FW3), [FW4](index.html#R050-eq-FW4), [FW5](index.html#R050-eq-FW5)

#### [R051](index.html#R051) · A common exact Hardy solution for every width at finitely many graphs

Arbitrarily many widths at each of finitely many moving Schur centers, including measurable mixtures. A common exact solution has uniform conditional square means and specified graph traces.

[Proof pp. 162–165](bidisk-corona-working-proofs-2026-12-26.pdf#page=162) · [Original Markdown](proofs/notes/2026-12-26-all-graph-widths.md) · Equations [GW1](index.html#R051-eq-GW1), [GW2](index.html#R051-eq-GW2), [GW3](index.html#R051-eq-GW3), [GW4](index.html#R051-eq-GW4), [GW4a](index.html#R051-eq-GW4a), [GW5](index.html#R051-eq-GW5), [GW6](index.html#R051-eq-GW6), [GW7](index.html#R051-eq-GW7), [GW8](index.html#R051-eq-GW8)

#### [R052](index.html#R052) · All widths for inner fibers and an interchange of the two variables

(IG2)–(IG9) extend GW to an arbitrary inner function on one side under a condition on the other. Includes uniform approximation for every Clark fiber and all powered numerator weights.

[Proof pp. 166–170](bidisk-corona-working-proofs-2026-12-26.pdf#page=166) · [Original Markdown](proofs/notes/2026-12-26-inner-graph-widths.md) · Equations [IG1](index.html#R052-eq-IG1), [IG2](index.html#R052-eq-IG2), [IG3](index.html#R052-eq-IG3), [IG4](index.html#R052-eq-IG4), [IG5](index.html#R052-eq-IG5), [IG6](index.html#R052-eq-IG6), [IG7](index.html#R052-eq-IG7), [IG8](index.html#R052-eq-IG8), [IG9](index.html#R052-eq-IG9)

#### [R053](index.html#R053) · Exact division on a porous set of directions

(XP1) exact division in the Hardy closure of porous directions, uniform for first root block targets. The exterior correction (XP12) uses arbitrary order and ignores growth outside the singular support.

[Proof pp. 171–175](bidisk-corona-working-proofs-2026-12-26.pdf#page=171) · [Original Markdown](proofs/notes/2026-12-26-exact-porous-division.md) · Equations [XP1](index.html#R053-eq-XP1), [XP2](index.html#R053-eq-XP2), [XP3](index.html#R053-eq-XP3), [XP4](index.html#R053-eq-XP4), [XP5](index.html#R053-eq-XP5), [XP6](index.html#R053-eq-XP6), [XP7](index.html#R053-eq-XP7), [XP8](index.html#R053-eq-XP8), [XP9](index.html#R053-eq-XP9), [XP10](index.html#R053-eq-XP10), [XP11](index.html#R053-eq-XP11), [XP12](index.html#R053-eq-XP12)

#### [R054](index.html#R054) · Centering the negative frequencies on a moving root fiber

(CB1)–(CB8) control centered product Hardy solutions on angular root arcs, including fixed-cell fourth moments and the low-slot products with the ambient inverse.

[Proof pp. 176–178](bidisk-corona-working-proofs-2026-12-26.pdf#page=176) · [Original Markdown](proofs/notes/2026-12-26-centered-fiber-bands.md) · Equations [CB1](index.html#R054-eq-CB1), [CB2](index.html#R054-eq-CB2), [CB3](index.html#R054-eq-CB3), [CB4](index.html#R054-eq-CB4), [CB5](index.html#R054-eq-CB5), [CB6](index.html#R054-eq-CB6), [CB7](index.html#R054-eq-CB7), [CB8](index.html#R054-eq-CB8)

#### [R055](index.html#R055) · Exact division with a smoothed porous law and a Haar background

(SP1) gives exact division simultaneously for one arbitrary Poisson width on a porous law and Haar. (SP4) and (SP6) control the change of angle uniformly for every fixed row length and arbitrary root degree.

[Proof pp. 179–182](bidisk-corona-working-proofs-2026-12-26.pdf#page=179) · [Original Markdown](proofs/notes/2026-12-26-exact-smoothed-porous.md) · Equations [SP1](index.html#R055-eq-SP1), [SP2](index.html#R055-eq-SP2), [SP3](index.html#R055-eq-SP3), [SP4](index.html#R055-eq-SP4), [SP5](index.html#R055-eq-SP5), [SP6](index.html#R055-eq-SP6), [SP7](index.html#R055-eq-SP7), [SP8](index.html#R055-eq-SP8), [SP9](index.html#R055-eq-SP9), [SP10](index.html#R055-eq-SP10), [SP11](index.html#R055-eq-SP11)

#### [R056](index.html#R056) · Common exact solutions at finitely many porous widths

(EF1)–(EF6) Common exact first-root-block solution for finitely many widths. Cost linear in occupied dyadic intervals for one law, power 3/2 for the supremum over porous centers.

[Proof pp. 183–185](bidisk-corona-working-proofs-2026-12-26.pdf#page=183) · [Original Markdown](proofs/notes/2026-12-26-exact-finite-widths.md) · Equations [EF1](index.html#R056-eq-EF1), [EF2](index.html#R056-eq-EF2), [EF3](index.html#R056-eq-EF3), [EF4](index.html#R056-eq-EF4), [EF5](index.html#R056-eq-EF5), [EF6](index.html#R056-eq-EF6)

<a id="group-03"></a>

### R057–R072 · Changing tests and one exceptional law

R058 studies an extra saturation hypothesis excluded later by R235. The other reductions lead to one probability carrying the weighted tests, with uniform lower control still required.

Read with [G18](index.html#G18), [G22](index.html#G22), [P03](index.html#P03).

#### [R057](index.html#R057) · Ring products and the angles of the moving projections

(RP1)–(RP3) Uniform coefficient for fixed finite Blaschke b on all z^N under failure. Sharpness of upper bound equivalent to supremal projection angle. Extends the single-ring calculation.

[Proof pp. 187–189](bidisk-corona-working-proofs-2026-12-26.pdf#page=187) · [Original Markdown](proofs/notes/2026-12-26-rings-and-projections.md) · Equations [RP1](index.html#R057-eq-RP1), [RP2](index.html#R057-eq-RP2), [RP3](index.html#R057-eq-RP3), [RP4](index.html#R057-eq-RP4), [RP5](index.html#R057-eq-RP5)

#### [R058](index.html#R058) · Simultaneous extremality for the two coordinates

(JS1)–(JS7) Conditional on simultaneous product saturation at s>1. Orthogonal two-shift orbit, conditional Gram tests, two-parameter moving-band residual formula.

> **Editorial note.** The extra saturation hypothesis (JS1) is subsequently excluded by R235 in the stated regime. This earlier calculation remains conditional.

[Proof pp. 190–192](bidisk-corona-working-proofs-2026-12-26.pdf#page=190) · [Original Markdown](proofs/notes/2026-12-26-joint-saturation.md) · Equations [JS1](index.html#R058-eq-JS1), [JS2](index.html#R058-eq-JS2), [JS3](index.html#R058-eq-JS3), [JS4](index.html#R058-eq-JS4), [JS5](index.html#R058-eq-JS5), [JS6](index.html#R058-eq-JS6), [JS7](index.html#R058-eq-JS7)

#### [R059](index.html#R059) · A local reflection formula on the whole disk

(LR1)–(LR8) Conditional joint pointwise reflection in both Hardy spaces and uniformly contractive local lifts up to vanishing slack. Common nontangential maximal errors.

[Proof pp. 193–195](bidisk-corona-working-proofs-2026-12-26.pdf#page=193) · [Original Markdown](proofs/notes/2026-12-26-local-reflection.md) · Equations [LR1](index.html#R059-eq-LR1), [LR2](index.html#R059-eq-LR2), [LR3](index.html#R059-eq-LR3), [LR4](index.html#R059-eq-LR4), [LR5](index.html#R059-eq-LR5), [LR6](index.html#R059-eq-LR6), [LR7](index.html#R059-eq-LR7), [LR8](index.html#R059-eq-LR8)

#### [R060](index.html#R060) · Exact smooth inverses with radial derivative bounds

(AI1)–(AI6) Exact smooth annular inverses, arbitrary radial exponent q>1 under the endpoint. Radial L¹ plus boundary bound equivalent up to constants to full cost. Dual test can use the norming vectors.

[Proof pp. 196–199](bidisk-corona-working-proofs-2026-12-26.pdf#page=196) · [Original Markdown](proofs/notes/2026-12-26-annular-inverses.md) · Equations [AI1](index.html#R060-eq-AI1), [AI2](index.html#R060-eq-AI2), [AI3](index.html#R060-eq-AI3), [AI4](index.html#R060-eq-AI4), [AI5](index.html#R060-eq-AI5), [AI6](index.html#R060-eq-AI6)

#### [R061](index.html#R061) · Transferring a product slice to a point by a finite torus covering

(CT1)–(CT6) Finite covering reduces arbitrary product slices to origin representing probabilities and a one-point constraint. Same quadratic budget. Relaxed gap and length.

[Proof pp. 200–202](bidisk-corona-working-proofs-2026-12-26.pdf#page=200) · [Original Markdown](proofs/notes/2026-12-26-cone-transfer.md) · Equations [CT1](index.html#R061-eq-CT1), [CT2](index.html#R061-eq-CT2), [CT3](index.html#R061-eq-CT3), [CT4](index.html#R061-eq-CT4), [CT5](index.html#R061-eq-CT5), [CT6](index.html#R061-eq-CT6)

#### [R062](index.html#R062) · Point coefficients and exact equalities on a normalized class

(PC1)–(PC2) Equality of all four tests at each fixed budget on a strict-gap, constant-axis class. Quadratic and uniform point relation for arbitrary families. Both Haar marginals and sparse mixed frequencies suffice in (3).

[Proof pp. 203–204](bidisk-corona-working-proofs-2026-12-26.pdf#page=203) · [Original Markdown](proofs/notes/2026-12-26-point-coefficients.md) · Equations [PC1](index.html#R062-eq-PC1), [PC2](index.html#R062-eq-PC2)

#### [R063](index.html#R063) · Two-coordinate residuals on the normalized class

(QR1)–(QR5) Under s>1 for the normalized family, simultaneous first defect for z, w and zw. Sharp formula for analytic approximation of shifted polynomial targets on all independent root labels with a single total budget.

[Proof pp. 205–206](bidisk-corona-working-proofs-2026-12-26.pdf#page=205) · [Original Markdown](proofs/notes/2026-12-26-quadrant-residuals.md) · Equations [QR1](index.html#R063-eq-QR1), [QR2](index.html#R063-eq-QR2), [QR3](index.html#R063-eq-QR3), [QR4](index.html#R063-eq-QR4), [QR5](index.html#R063-eq-QR5)

#### [R064](index.html#R064) · Jensen defects of the semigroup tests

(JD1)–(JD4) Only the Haar parametrization is Jensen on a coprime monomial curve. Arbitrarily large logarithmic violations survive smooth positive densities, spectral sparsity and transfer. Strictly improved elementary point bound on Jensen laws via the bidisk gap.

[Proof pp. 207–208](bidisk-corona-working-proofs-2026-12-26.pdf#page=207) · [Original Markdown](proofs/notes/2026-12-26-jensen-defects.md) · Equations [JD1](index.html#R064-eq-JD1), [JD2](index.html#R064-eq-JD2), [JD3](index.html#R064-eq-JD3), [JD4](index.html#R064-eq-JD4)

#### [R065](index.html#R065) · Local product measures and exact weighted division at a prescribed scale

(LM1)–(LM6) Exact high-power division for arbitrary one-coordinate Poisson smoothing, including singular other marginals. Sublogarithmic exact scalar cost, finite bandwidth case and derivative-free semigroup transfer with the order of axis agreement.

[Proof pp. 209–212](bidisk-corona-working-proofs-2026-12-26.pdf#page=209) · [Original Markdown](proofs/notes/2026-12-26-localized-product-measures.md) · Equations [LM1](index.html#R065-eq-LM1), [LM2](index.html#R065-eq-LM2), [LM3](index.html#R065-eq-LM3), [LM4](index.html#R065-eq-LM4), [LM5](index.html#R065-eq-LM5), [LM6](index.html#R065-eq-LM6)

#### [R066](index.html#R066) · Stopping arcs for weighted division, including arbitrary grid masses

(SA1)–(SA8) A common analytic decomposition with exponential estimates on all dyadic tails. Exact division on arbitrary finite stopping arcs with local logarithmic mass and low-frequency residual costs, also directly on semigroup grids.

[Proof pp. 213–216](bidisk-corona-working-proofs-2026-12-26.pdf#page=213) · [Original Markdown](proofs/notes/2026-12-26-stopping-arc-division.md) · Equations [SA1](index.html#R066-eq-SA1), [SA2](index.html#R066-eq-SA2), [SA3](index.html#R066-eq-SA3), [SA4](index.html#R066-eq-SA4), [SA5](index.html#R066-eq-SA5), [SA6](index.html#R066-eq-SA6), [SA7](index.html#R066-eq-SA7), [SA8](index.html#R066-eq-SA8)

#### [R067](index.html#R067) · Holomorphic selection of a power at different angular depths

(HS1)–(HS9) Analytic partition of true solutions at different powers. Variable depth via a pluriharmonic majorant or a single Haar coordinate. Any fixed positive depth moment suffices under the non-strict endpoint with a common bound on the local logarithmic crowding.

[Proof pp. 217–220](bidisk-corona-working-proofs-2026-12-26.pdf#page=217) · [Original Markdown](proofs/notes/2026-12-26-holomorphic-scale-selection.md) · Equations [HS1](index.html#R067-eq-HS1), [HS2](index.html#R067-eq-HS2), [HS3](index.html#R067-eq-HS3), [HS4](index.html#R067-eq-HS4), [HS5](index.html#R067-eq-HS5), [HS6](index.html#R067-eq-HS6), [HS7](index.html#R067-eq-HS7), [HS8](index.html#R067-eq-HS8), [HS9](index.html#R067-eq-HS9)

#### [R068](index.html#R068) · Fractional means separate process laws from origin measures

(FM1)–(FM6) Fixed sampling bounds in [062] force fractional Jensen inequalities. Explicit weighted cusps violate all subunit powers. Products obstruct even bounded domination by process laws in the polynomial or semigroup tests. Uses Borovitskiy Theorem 4.

[Proof pp. 221–223](bidisk-corona-working-proofs-2026-12-26.pdf#page=221) · [Original Markdown](proofs/notes/2026-12-26-fractional-means.md) · Equations [FM1](index.html#R068-eq-FM1), [FM2](index.html#R068-eq-FM2), [FM3](index.html#R068-eq-FM3), [FM4](index.html#R068-eq-FM4), [FM5](index.html#R068-eq-FM5), [FM6](index.html#R068-eq-FM6)

#### [R069](index.html#R069) · A class of bounded tests on the signed process hull

(ST1)–(ST8) Bounded signed process tests via a plurisubharmonic majorant of first and second derivatives, a two-sided mean gain and weighted one-variable splittings.

[Proof pp. 224–226](bidisk-corona-working-proofs-2026-12-26.pdf#page=224) · [Original Markdown](proofs/notes/2026-12-26-signed-process-tests.md) · Equations [ST1](index.html#R069-eq-ST1), [ST2](index.html#R069-eq-ST2), [ST3](index.html#R069-eq-ST3), [ST4](index.html#R069-eq-ST4), [ST5](index.html#R069-eq-ST5), [ST6](index.html#R069-eq-ST6), [ST7](index.html#R069-eq-ST7), [ST8](index.html#R069-eq-ST8)

#### [R070](index.html#R070) · Small analytic components separate the signed process hull

(SC1)–(SC12) Negative answer to [062, §7] for every fixed pair of sampling bounds. Tiny components shrink in fractional mean. Their earlier squared amplitudes separate even the signed hull. Does not resolve corona.

[Proof pp. 227–230](bidisk-corona-working-proofs-2026-12-26.pdf#page=227) · [Original Markdown](proofs/notes/2026-12-26-small-analytic-components.md) · Equations [SC1](index.html#R070-eq-SC1), [SC2](index.html#R070-eq-SC2), [SC3](index.html#R070-eq-SC3), [SC4](index.html#R070-eq-SC4), [SC5](index.html#R070-eq-SC5), [SC6](index.html#R070-eq-SC6), [SC7](index.html#R070-eq-SC7), [SC8](index.html#R070-eq-SC8), [SC9](index.html#R070-eq-SC9), [SC10](index.html#R070-eq-SC10), [SC11](index.html#R070-eq-SC11), [SC12](index.html#R070-eq-SC12)

#### [R071](index.html#R071) · One exceptional set for every fixed-bound signed process hull

(EL1)–(EL4) A single representing measure carried by a boundary pluripolar set null for all fixed-bound signed process hulls and all Jensen laws at points off the distinguished boundary.

[Proof pp. 231–233](bidisk-corona-working-proofs-2026-12-26.pdf#page=231) · [Original Markdown](proofs/notes/2026-12-26-one-exceptional-law.md) · Equations [EL1](index.html#R071-eq-EL1), [EL2](index.html#R071-eq-EL2), [EL3](index.html#R071-eq-EL3), [EL4](index.html#R071-eq-EL4)

#### [R072](index.html#R072) · One exceptional law models every weighted analytic space

(UW1)–(UW9) This same law recovers every origin approximation test by power substitution at the original budget, and every weighted analytic space by weakly null targets with the multipliers fixed. Includes the essential inverse cost.

[Proof pp. 234–238](bidisk-corona-working-proofs-2026-12-26.pdf#page=234) · [Original Markdown](proofs/notes/2026-12-26-universal-weighted-model.md) · Equations [UW1](index.html#R072-eq-UW1), [UW2](index.html#R072-eq-UW2), [UW3](index.html#R072-eq-UW3), [UW4](index.html#R072-eq-UW4), [UW5](index.html#R072-eq-UW5), [UW6](index.html#R072-eq-UW6), [UW7](index.html#R072-eq-UW7), [UW8](index.html#R072-eq-UW8), [UW9](index.html#R072-eq-UW9)

<a id="group-04"></a>

### R073–R095 · Dual tests and physical measures

Tilted laws, frequency moments and changes of level lead to nonconcentration on hypothetical singular tests. Read R093 with the stated gap at each degree.

Read with [G24](index.html#G24), [G27](index.html#G27).

#### [R073](index.html#R073) · A tilted variation estimate for bounded solutions with moments

(TV1)–(TV6) Bounded inverses with analytic moments compose at a cost independent of the number of transitions. An absolute-variation estimate weighted at the new point replaces the fractional maximal inequality. Includes arbitrary representing laws on bounded-order branched covers and their mixtures.

[Proof pp. 240–242](bidisk-corona-working-proofs-2026-12-26.pdf#page=240) · [Original Markdown](proofs/notes/2026-12-26-tilted-variation.md) · Equations [TV1](index.html#R073-eq-TV1), [TV2](index.html#R073-eq-TV2), [TV3](index.html#R073-eq-TV3), [TV4](index.html#R073-eq-TV4), [TV5](index.html#R073-eq-TV5), [TV6](index.html#R073-eq-TV6)

#### [R074](index.html#R074) · A uniform bound on lifted cusp transitions

(LC2), (LC3) Uniform bounded inverse moments on independently lifted cusps, with g/a bounded. An interior transition uses a low polynomial times the lift plus a Poisson remainder. The cost has no dependence on the numbers of roots.

[Proof pp. 243–246](bidisk-corona-working-proofs-2026-12-26.pdf#page=243) · [Original Markdown](proofs/notes/2026-12-26-lifted-cusp-transitions.md) · Equations [LC1](index.html#R074-eq-LC1), [LC2](index.html#R074-eq-LC2), [LC3](index.html#R074-eq-LC3), [LC4](index.html#R074-eq-LC4), [LC5](index.html#R074-eq-LC5), [LC6](index.html#R074-eq-LC6), [LC7](index.html#R074-eq-LC7), [LC8](index.html#R074-eq-LC8), [LC9](index.html#R074-eq-LC9), [LC10](index.html#R074-eq-LC10), [LC11](index.html#R074-eq-LC11)

#### [R075](index.html#R075) · Bounded inverse moments on products of modulated cusp laws

(MP1)–(MP6) The moment estimate persists on arbitrarily long, sufficiently separated products of modulated cusp laws. One such product has both (EL1) and the arbitrary-weight transfer with the two signs. A fixed slice of its spectrum shows that the analytic multiples of this single law do not generate all annihilators.

[Proof pp. 247–250](bidisk-corona-working-proofs-2026-12-26.pdf#page=247) · [Original Markdown](proofs/notes/2026-12-26-modulated-cusp-products.md) · Equations [MP1](index.html#R075-eq-MP1), [MP2](index.html#R075-eq-MP2), [MP3](index.html#R075-eq-MP3), [MP4](index.html#R075-eq-MP4), [MP5](index.html#R075-eq-MP5), [MP6](index.html#R075-eq-MP6)

#### [R076](index.html#R076) · Every annihilator by two families of circles

(TC1)–(TC8) Arbitrary signed annihilators by two families of circles with total variation cost at most two and a law as close to the plus family as desired. Identifies the two extra low-frequency terms. A restricted signed moment criterion for pairs.

[Proof pp. 251–253](bidisk-corona-working-proofs-2026-12-26.pdf#page=251) · [Original Markdown](proofs/notes/2026-12-26-two-circle-annihilators.md) · Equations [TC1](index.html#R076-eq-TC1), [TC2](index.html#R076-eq-TC2), [TC3](index.html#R076-eq-TC3), [TC4](index.html#R076-eq-TC4), [TC5](index.html#R076-eq-TC5), [TC6](index.html#R076-eq-TC6), [TC7](index.html#R076-eq-TC7), [TC8](index.html#R076-eq-TC8)

#### [R077](index.html#R077) · The last gap, analytic moments and the full corona estimate

(LG1)–(LG12) One cosine at the last gap tests full corona for every row length. Exact semigroup comparison for every single gap and uniform moment bound a fixed fraction below the top. At the density zero the moment condition adds exactly one frequency. Simultaneous isometric lifting of vector annihilators by analytic first-norm multipliers.

[Proof pp. 254–258](bidisk-corona-working-proofs-2026-12-26.pdf#page=254) · [Original Markdown](proofs/notes/2026-12-26-last-gap-moments.md) · Equations [LG1](index.html#R077-eq-LG1), [LG2](index.html#R077-eq-LG2), [LG3](index.html#R077-eq-LG3), [LG4](index.html#R077-eq-LG4), [LG5](index.html#R077-eq-LG5), [LG6](index.html#R077-eq-LG6), [LG7](index.html#R077-eq-LG7), [LG8](index.html#R077-eq-LG8), [LG9](index.html#R077-eq-LG9), [LG10](index.html#R077-eq-LG10), [LG11](index.html#R077-eq-LG11), [LG12](index.html#R077-eq-LG12)

#### [R078](index.html#R078) · A uniform obstruction when two large powers almost agree

(NP1) Analytic processes with fixed bounded positive densities cannot approximate two moments of the last-gap probabilities, uniformly in the number of steps.

[Proof pp. 259–261](bidisk-corona-working-proofs-2026-12-26.pdf#page=259) · [Original Markdown](proofs/notes/2026-12-26-nearly-equal-powers.md) · Equations [NP1](index.html#R078-eq-NP1), [NP2](index.html#R078-eq-NP2), [NP3](index.html#R078-eq-NP3), [NP4](index.html#R078-eq-NP4), [NP5](index.html#R078-eq-NP5), [NP6](index.html#R078-eq-NP6), [NP7](index.html#R078-eq-NP7), [NP8](index.html#R078-eq-NP8), [NP9](index.html#R078-eq-NP9), [NP10](index.html#R078-eq-NP10)

#### [R079](index.html#R079) · Two nearby sets of roots and inverse agreement

(SA1)–(SA6) Exact comparison up to constants for two shifted root grids with one cosine, in terms of one-sided inverse agreement at small angles.

[Proof pp. 262–263](bidisk-corona-working-proofs-2026-12-26.pdf#page=262) · [Original Markdown](proofs/notes/2026-12-26-small-angle-moments.md) · Equations [SA1](index.html#R079-eq-SA1), [SA2](index.html#R079-eq-SA2), [SA3](index.html#R079-eq-SA3), [SA4](index.html#R079-eq-SA4), [SA5](index.html#R079-eq-SA5), [SA6](index.html#R079-eq-SA6)

#### [R080](index.html#R080) · Positive index tests for nearly agreeing inverses

(PF1)–(PF8) Dual norm for small-angle inverse agreement for pairs. Near-positive Fourier indices in both variables and a counterexample for unstructured symbols.

[Proof pp. 264–265](bidisk-corona-working-proofs-2026-12-26.pdf#page=264) · [Original Markdown](proofs/notes/2026-12-26-positive-frequency-tests.md) · Equations [PF1](index.html#R080-eq-PF1), [PF2](index.html#R080-eq-PF2), [PF3](index.html#R080-eq-PF3), [PF4](index.html#R080-eq-PF4), [PF5](index.html#R080-eq-PF5), [PF6](index.html#R080-eq-PF6), [PF7](index.html#R080-eq-PF7), [PF8](index.html#R080-eq-PF8)

#### [R081](index.html#R081) · Scalar selection in both coordinates at the non-strict endpoint

(SP1)–(SP7) Conditional on S_z at most one and d positive. At arbitrary moving scales, the scalar near-positive Fourier density is selected in physical space by a high analytic multiplier, separately in both variables.

[Proof pp. 266–269](bidisk-corona-working-proofs-2026-12-26.pdf#page=266) · [Original Markdown](proofs/notes/2026-12-26-scalar-physical-selection.md) · Equations [SP1](index.html#R081-eq-SP1), [SP2](index.html#R081-eq-SP2), [SP3](index.html#R081-eq-SP3), [SP4](index.html#R081-eq-SP4), [SP5](index.html#R081-eq-SP5), [SP6](index.html#R081-eq-SP6), [SP7](index.html#R081-eq-SP7)

#### [R082](index.html#R082) · Transport of the physical measures

(TM1)–(TM6) Conditional on (19) and the non-strict endpoint. Positive transport on the full physical torus, including nonanalytic tests. The accumulated variation error on J adapted exits is at most 8τ√J + 16Jτ² for the squared increments.

[Proof pp. 270–271](bidisk-corona-working-proofs-2026-12-26.pdf#page=270) · [Original Markdown](proofs/notes/2026-12-26-transport-of-the-physical-measures.md) · Equations [TM1](index.html#R082-eq-TM1), [TM2](index.html#R082-eq-TM2), [TM3](index.html#R082-eq-TM3), [TM4](index.html#R082-eq-TM4), [TM5](index.html#R082-eq-TM5), [TM6](index.html#R082-eq-TM6)

#### [R083](index.html#R083) · Rescaling a projection level without changing the gap

(RL1)–(RL6) Conditional on (19) and the non-strict endpoint. Rescaling a level domain gives a new (19) with unchanged bidisk gap. The normalized profile is preserved up to uniform error, including integrated derivative energy against arbitrary bounded analytic disk rows.

[Proof pp. 272–274](bidisk-corona-working-proofs-2026-12-26.pdf#page=272) · [Original Markdown](proofs/notes/2026-12-26-rescaling-a-projection-level.md) · Equations [RL1](index.html#R083-eq-RL1), [RL2](index.html#R083-eq-RL2), [RL3](index.html#R083-eq-RL3), [RL4](index.html#R083-eq-RL4), [RL5](index.html#R083-eq-RL5), [RL6](index.html#R083-eq-RL6)

#### [R084](index.html#R084) · The cost on analytic subdomains

(AC1)–(AC8) Conditional cost bound for arbitrary analytic pullbacks. A fixed fraction of the full cost persists wherever the norming profile has substantial increase. The multiplicity of a list is unrestricted under the Poisson sum bound.

[Proof pp. 275–277](bidisk-corona-working-proofs-2026-12-26.pdf#page=275) · [Original Markdown](proofs/notes/2026-12-26-cost-on-analytic-subdomains.md) · Equations [AC1](index.html#R084-eq-AC1), [AC2](index.html#R084-eq-AC2), [AC3](index.html#R084-eq-AC3), [AC4](index.html#R084-eq-AC4), [AC6](index.html#R084-eq-AC6), [AC7](index.html#R084-eq-AC7), [AC8](index.html#R084-eq-AC8)

#### [R085](index.html#R085) · The sharp relative cost for pairs on pullbacks

(RC1)–(RC7) Conditional on S_z at most one and failure for pairs. Exact scalar annihilators of pullback algebras and a sharp cost ratio for the relative norm |u|/|F|, using a common norming measure.

[Proof pp. 278–280](bidisk-corona-working-proofs-2026-12-26.pdf#page=278) · [Original Markdown](proofs/notes/2026-12-26-sharp-relative-cost-for-pairs.md) · Equations [RC1](index.html#R085-eq-RC1), [RC2](index.html#R085-eq-RC2), [RC3](index.html#R085-eq-RC3), [RC4](index.html#R085-eq-RC4), [RC5](index.html#R085-eq-RC5), [RC6](index.html#R085-eq-RC6), [RC7](index.html#R085-eq-RC7)

#### [R086](index.html#R086) · Annular inverse costs and slow variation

(AV1)–(AV6) Conditional annular cost lower bounds and slow variation of the worst relative cost for pairs in the logarithmic depth, including two independent depths. Does not imply boundedness.

[Proof pp. 281–283](bidisk-corona-working-proofs-2026-12-26.pdf#page=281) · [Original Markdown](proofs/notes/2026-12-26-annular-cost-and-slow-variation.md) · Equations [AV1](index.html#R086-eq-AV1), [AV2](index.html#R086-eq-AV2), [AV3](index.html#R086-eq-AV3), [AV4](index.html#R086-eq-AV4), [AV5](index.html#R086-eq-AV5), [AV6](index.html#R086-eq-AV6)

#### [R087](index.html#R087) · A bounded conditional inverse for every monomial

(MC1)–(MC6) A uniform exact conditional inverse over any monomial of automorphisms vanishing at the origin. Approximate null vectors must stay away from every single-variable profile. Includes the uniform separation of the extremal phase and a scalar comparison model.

[Proof pp. 284–285](bidisk-corona-working-proofs-2026-12-26.pdf#page=284) · [Original Markdown](proofs/notes/2026-12-26-monomial-conditional-inverses.md) · Equations [MC1](index.html#R087-eq-MC1), [MC2](index.html#R087-eq-MC2), [MC3](index.html#R087-eq-MC3), [MC4](index.html#R087-eq-MC4), [MC5](index.html#R087-eq-MC5), [MC6](index.html#R087-eq-MC6)

#### [R088](index.html#R088) · Approximation when the row has few conditional values

(FV1) Uniform b_K approximation when the conditional values of F, at the required accuracy, concentrate near a fixed number of points. No analytic labels, separation or individual lower masses. Uses a finite-rank test with a plurisubharmonic maximum at rank changes.

[Proof pp. 286–290](bidisk-corona-working-proofs-2026-12-26.pdf#page=286) · [Original Markdown](proofs/notes/2026-12-26-finitely-many-conditional-values.md) · Equations [FV1](index.html#R088-eq-FV1), [FV2](index.html#R088-eq-FV2), [FV3](index.html#R088-eq-FV3), [FV4](index.html#R088-eq-FV4), [FV5](index.html#R088-eq-FV5), [FV6](index.html#R088-eq-FV6), [FV7](index.html#R088-eq-FV7), [FV8](index.html#R088-eq-FV8)

#### [R089](index.html#R089) · A mean inequality for analytic matrices of unrestricted size

(DM1)–(DM7) A determinant estimate for missing scalar means with growing analytic matrix size.

[Proof pp. 291–293](bidisk-corona-working-proofs-2026-12-26.pdf#page=291) · [Original Markdown](proofs/notes/2026-12-26-determinant-means.md) · Equations [DM1](index.html#R089-eq-DM1), [DM2](index.html#R089-eq-DM2), [DM3](index.html#R089-eq-DM3), [DM4](index.html#R089-eq-DM4), [DM5](index.html#R089-eq-DM5), [DM6](index.html#R089-eq-DM6), [DM7](index.html#R089-eq-DM7)

#### [R090](index.html#R090) · Homogeneous moment estimates and exact restricted inverses

(HM1)–(HM5) Homogeneous gluing, arbitrary first marginals and weighted exact division when each fiber meets a fixed number of small row balls.

[Proof pp. 294–296](bidisk-corona-working-proofs-2026-12-26.pdf#page=294) · [Original Markdown](proofs/notes/2026-12-26-homogeneous-moment-estimates.md) · Equations [HM1](index.html#R090-eq-HM1), [HM2](index.html#R090-eq-HM2), [HM3](index.html#R090-eq-HM3), [HM4](index.html#R090-eq-HM4), [HM5](index.html#R090-eq-HM5)

#### [R091](index.html#R091) · Concentrated masses at a scale determined by the parent row

(CM1)–(CM7) Uniform approximation under a conditional cube-root mass sum. A square-root condition for bounded dual sequences and a removable remainder.

[Proof pp. 297–300](bidisk-corona-working-proofs-2026-12-26.pdf#page=297) · [Original Markdown](proofs/notes/2026-12-26-concentrated-cell-masses.md) · Equations [CM1](index.html#R091-eq-CM1), [CM2](index.html#R091-eq-CM2), [CM3](index.html#R091-eq-CM3), [CM4](index.html#R091-eq-CM4), [CM5](index.html#R091-eq-CM5), [CM6](index.html#R091-eq-CM6), [CM7](index.html#R091-eq-CM7)

#### [R092](index.html#R092) · Fractional estimates for the projection errors

(FP1)–(FP6) Conditional fractional projection errors via the real part of a fractional power with a cut on the positive ray. Maximal estimate for arbitrary starting vectors.

[Proof pp. 301–303](bidisk-corona-working-proofs-2026-12-26.pdf#page=301) · [Original Markdown](proofs/notes/2026-12-26-fractional-projection-errors.md) · Equations [FP1](index.html#R092-eq-FP1), [FP2](index.html#R092-eq-FP2), [FP3](index.html#R092-eq-FP3), [FP4](index.html#R092-eq-FP4), [FP5](index.html#R092-eq-FP5), [FP6](index.html#R092-eq-FP6)

#### [R093](index.html#R093) · Nonconcentration at all projection levels

(AN1)–(AN6) Conditional exclusion of positive atomic fiber mass on either axis, on the same arbitrary test laws. The degree-cell estimate uses the endpoint at a smaller gap. Summed errors across all absolute projection heights.

> **Editorial note.** Check the gap carefully. The cell estimate for degree D uses the non-strict bound at a smaller gap than the atom estimate.

[Proof pp. 304–306](bidisk-corona-working-proofs-2026-12-26.pdf#page=304) · [Original Markdown](proofs/notes/2026-12-26-all-level-nonconcentration.md) · Equations [AN1](index.html#R093-eq-AN1), [AN2](index.html#R093-eq-AN2), [AN3](index.html#R093-eq-AN3), [AN4](index.html#R093-eq-AN4), [AN5](index.html#R093-eq-AN5), [AN6](index.html#R093-eq-AN6)

#### [R094](index.html#R094) · Scalar filters without a common parent row

(SF1)–(SF5) Explicit regular laws and genuine bidisk filters give all projection identities for z,w,zw with full growth and separate conditional annihilation errors. No common parent is supplied.

[Proof pp. 307–309](bidisk-corona-working-proofs-2026-12-26.pdf#page=307) · [Original Markdown](proofs/notes/2026-12-26-scalar-filters-without-a-common-row.md) · Equations [SF1](index.html#R094-eq-SF1), [SF2](index.html#R094-eq-SF2), [SF3](index.html#R094-eq-SF3), [SF4](index.html#R094-eq-SF4), [SF5](index.html#R094-eq-SF5)

#### [R095](index.html#R095) · A critical example for determinant means

(CD1)–(CD2) Nearly interval-valued analytic filters with every fixed product moment, a uniform bordering error and sharp k^(−k) minor decay still allow mean one. Abstract obstruction for (DM3).

[Proof pp. 310–311](bidisk-corona-working-proofs-2026-12-26.pdf#page=310) · [Original Markdown](proofs/notes/2026-12-26-critical-determinant-example.md) · Equations [CD1](index.html#R095-eq-CD1), [CD2](index.html#R095-eq-CD2)

<a id="group-05"></a>

### R096–R112 · Positive kernels and moving disk levels

Finite rectangles recover a moment problem. The disk arguments give bounds for specified expressions and stable reflections. Fixed size and fixed degree are separate hypotheses.

Read with [G19](index.html#G19), [G20](index.html#G20).

#### [R096](index.html#R096) · Two squares and delayed inner rows

(IC1)–(IC4) Two-square completion with polynomial degree growth and reduction to delayed polynomial boundary-inner rows at a fixed quadratic budget.

[Proof pp. 313–315](bidisk-corona-working-proofs-2026-12-26.pdf#page=313) · [Original Markdown](proofs/notes/2026-12-26-two-squares-and-inner-rows.md) · Equations [IC1](index.html#R096-eq-IC1), [IC2](index.html#R096-eq-IC2), [IC3](index.html#R096-eq-IC3), [IC4](index.html#R096-eq-IC4)

#### [R097](index.html#R097) · The Agler defect at two moving scales

(AG1)–(AG4) Isometric Agler identity on every analytic space. Conditional defect bound at two arbitrary moving scales and exact mixed terms by disk derivative energies.

[Proof pp. 316–318](bidisk-corona-working-proofs-2026-12-26.pdf#page=316) · [Original Markdown](proofs/notes/2026-12-26-agler-defect-at-moving-scales.md) · Equations [AG1](index.html#R097-eq-AG1), [AG2](index.html#R097-eq-AG2), [AG3](index.html#R097-eq-AG3), [AG4](index.html#R097-eq-AG4)

#### [R098](index.html#R098) · Analytic averages from a point extremum

(DA1)–(DA6) Analytic family of positive averages for an extremal point residual. Simultaneous moment inequalities on tensor powers. A branched curve tests the derivation inference.

[Proof pp. 319–320](bidisk-corona-working-proofs-2026-12-26.pdf#page=319) · [Original Markdown](proofs/notes/2026-12-26-moments-of-the-residual-disk.md) · Equations [DA1](index.html#R098-eq-DA1), [DA2](index.html#R098-eq-DA2), [DA3](index.html#R098-eq-DA3), [DA4](index.html#R098-eq-DA4), [DA5](index.html#R098-eq-DA5), [DA6](index.html#R098-eq-DA6)

#### [R099](index.html#R099) · An exact norming law and two complementary defects

(EN1)–(EN4) Exact norming measure and column in the analytic closure. Complementary Agler defects on the same space, a scalar compression formula for inner pairs.

[Proof pp. 321–322](bidisk-corona-working-proofs-2026-12-26.pdf#page=321) · [Original Markdown](proofs/notes/2026-12-26-exact-norming-law-and-defects.md) · Equations [EN1](index.html#R099-eq-EN1), [EN2](index.html#R099-eq-EN2), [EN3](index.html#R099-eq-EN3), [EN4](index.html#R099-eq-EN4)

#### [R100](index.html#R100) · Why smooth pointwise inverse fibers cannot give one more disk lift

(PF1) Smooth pointwise families of inverse values for pairs cannot continue every boundary column through a further disk. Includes an affine example for [016].

[Proof pp. 323–325](bidisk-corona-working-proofs-2026-12-26.pdf#page=323) · [Original Markdown](proofs/notes/2026-12-26-pointwise-inverse-fibers.md) · Equations [PF2](index.html#R100-eq-PF2), [PF3](index.html#R100-eq-PF3)

#### [R101](index.html#R101) · Exact trace loss on a small parameter disk

(WT1)–(WT2) Exact optimum of a scalar weighted trace problem at small radii. Disk automorphism graph, explicit lift and linear loss in the affine example.

[Proof pp. 326–327](bidisk-corona-working-proofs-2026-12-26.pdf#page=326) · [Original Markdown](proofs/notes/2026-12-26-weighted-trace-on-a-small-disk.md) · Equations [WT1](index.html#R101-eq-WT1), [WT2](index.html#R101-eq-WT2)

#### [R102](index.html#R102) · The first mixed moment of a slice law

(FM1)–(FM2) The first slice moment and distance to disk algebra. Equality exactly for affine Blaschke data. First variation of the scalar trace cost.

[Proof pp. 328–329](bidisk-corona-working-proofs-2026-12-26.pdf#page=328) · [Original Markdown](proofs/notes/2026-12-26-the-first-mixed-moment.md) · Equations [FM1](index.html#R102-eq-FM1), [FM2](index.html#R102-eq-FM2)

#### [R103](index.html#R103) · A finite rectangle for the original weighted test

(FR1)–(FR7) A finite positive matrix of size d(e+1) tests both uniform questions for polynomial rows of degrees d,e. Rational inner law with control of both dimensions. Budget loss only by a fixed factor.

[Proof pp. 330–332](bidisk-corona-working-proofs-2026-12-26.pdf#page=330) · [Original Markdown](proofs/notes/2026-12-26-a-finite-rectangle-test.md) · Equations [FR1](index.html#R103-eq-FR1), [FR2](index.html#R103-eq-FR2), [FR3](index.html#R103-eq-FR3), [FR4](index.html#R103-eq-FR4), [FR5](index.html#R103-eq-FR5), [FR6](index.html#R103-eq-FR6), [FR7](index.html#R103-eq-FR7)

#### [R104](index.html#R104) · Finite kernel duality for the two costs

(FD1)–(FD7) Exact finite kernel dual, contractive rational transfer, one scalar parameter for R, rank restriction for optimizers, equivalent two-shift matrix inequality. Numerical checks of (FR5)–(FR6).

[Proof pp. 333–335](bidisk-corona-working-proofs-2026-12-26.pdf#page=333) · [Original Markdown](proofs/notes/2026-12-26-finite-kernel-duality.md) · Equations [FD1](index.html#R104-eq-FD1), [FD2](index.html#R104-eq-FD2), [FD3](index.html#R104-eq-FD3), [FD4](index.html#R104-eq-FD4), [FD5](index.html#R104-eq-FD5), [FD6](index.html#R104-eq-FD6), [FD7](index.html#R104-eq-FD7)

#### [R105](index.html#R105) · Moment rectangles and contraction tangents

(MR1)–(MR3) Exact semidefinite representation of slice moments in any rectangle. First moment equal to a trace norm maximum over contraction tangents of dimension at most 2d−1.

[Proof pp. 336–337](bidisk-corona-working-proofs-2026-12-26.pdf#page=336) · [Original Markdown](proofs/notes/2026-12-26-moment-rectangles-and-tangents.md) · Equations [MR1](index.html#R105-eq-MR1), [MR2](index.html#R105-eq-MR2), [MR3](index.html#R105-eq-MR3)

#### [R106](index.html#R106) · A square and cube estimate for the first mixed moment

(SC1)–(SC6) Universal strict improvement of the first mixed moment lower factor 1/2 by recovery of a phase from its analytic square and cube. Upper limit 2/π from a logarithmic family.

[Proof pp. 338–340](bidisk-corona-working-proofs-2026-12-26.pdf#page=338) · [Original Markdown](proofs/notes/2026-12-26-square-cube-phase-estimate.md) · Equations [SC1](index.html#R106-eq-SC1), [SC2](index.html#R106-eq-SC2), [SC3](index.html#R106-eq-SC3), [SC4](index.html#R106-eq-SC4), [SC5](index.html#R106-eq-SC5), [SC6](index.html#R106-eq-SC6)

#### [R107](index.html#R107) · Uniform division on moving levels

(UL1)–(UL6) Character test for arbitrary moving powers. Uniform levels and conditional inverses for fixed-depth products and compositions, including any number of zeros near porous hulls. Failure prevents omitting the level restriction.

[Proof pp. 341–344](bidisk-corona-working-proofs-2026-12-26.pdf#page=341) · [Original Markdown](proofs/notes/2026-12-26-uniform-division-on-moving-levels.md) · Equations [UL1](index.html#R107-eq-UL1), [UL2](index.html#R107-eq-UL2), [UL3](index.html#R107-eq-UL3), [UL4](index.html#R107-eq-UL4), [UL5](index.html#R107-eq-UL5), [UL6](index.html#R107-eq-UL6)

#### [R108](index.html#R108) · Disk rows of unbounded length as auxiliary generators

(DR1)–(DR7) Unconditional finiteness criterion for auxiliary disk rows of unbounded finite length on z,w,zw. Uniform interpolating factors and a self-contained fourth-power disk estimate. Sharp cost at the non-strict endpoint.

[Proof pp. 345–348](bidisk-corona-working-proofs-2026-12-26.pdf#page=345) · [Original Markdown](proofs/notes/2026-12-26-disk-rows-of-unbounded-length.md) · Equations [DR1](index.html#R108-eq-DR1), [DR2](index.html#R108-eq-DR2), [DR3](index.html#R108-eq-DR3), [DR4](index.html#R108-eq-DR4), [DR5](index.html#R108-eq-DR5), [DR6](index.html#R108-eq-DR6), [DR7](index.html#R108-eq-DR7)

#### [R109](index.html#R109) · Two-variable inner functions from products and automorphisms

(IP1)–(IP6) Full uniform levels for fixed expressions including every stable multiaffine reflection. Under the non-strict endpoint, sharp power costs and moving projection estimates.

[Proof pp. 349–351](bidisk-corona-working-proofs-2026-12-26.pdf#page=349) · [Original Markdown](proofs/notes/2026-12-26-inner-products-and-automorphisms.md) · Equations [IP2](index.html#R109-eq-IP2), [IP3](index.html#R109-eq-IP3), [IP4](index.html#R109-eq-IP4), [IP5](index.html#R109-eq-IP5), [IP6](index.html#R109-eq-IP6)

#### [R110](index.html#R110) · Selecting a regular boundary scale without an endpoint hypothesis

(RS1)–(RS5) Analytic selection and finite spectral calculus recenter a singular sequence away from any bounded number of exceptional points. No endpoint hypothesis.

[Proof pp. 352–354](bidisk-corona-working-proofs-2026-12-26.pdf#page=352) · [Original Markdown](proofs/notes/2026-12-26-selecting-regular-boundary-scales.md) · Equations [RS1](index.html#R110-eq-RS1), [RS2](index.html#R110-eq-RS2), [RS3](index.html#R110-eq-RS3), [RS4](index.html#R110-eq-RS4), [RS5](index.html#R110-eq-RS5)

#### [R111](index.html#R111) · Uniform inversion on levels of stable reflections of bounded bidegree

(BI1)–(BI10) Uniform all-level inversion for stable reflections of any fixed bidegree via symmetric boundary levels, regular-scale selection and analytic extension of the remaining factors.

[Proof pp. 355–359](bidisk-corona-working-proofs-2026-12-26.pdf#page=355) · [Original Markdown](proofs/notes/2026-12-26-bounded-bidegree-inner-levels.md) · Equations [BI1](index.html#R111-eq-BI1), [BI2](index.html#R111-eq-BI2), [BI3](index.html#R111-eq-BI3), [BI4](index.html#R111-eq-BI4), [BI5](index.html#R111-eq-BI5), [BI6](index.html#R111-eq-BI6), [BI7](index.html#R111-eq-BI7), [BI8](index.html#R111-eq-BI8), [BI9](index.html#R111-eq-BI9), [BI10](index.html#R111-eq-BI10)

#### [R112](index.html#R112) · Sharp stable reflection costs assuming the non-strict endpoint

(SR1)–(SR5) Assuming S_z≤1 the cost for stable reflections of bounded bidegree is at most one. Matrix powers and a scale selection preserving positive loss.

[Proof pp. 360–364](bidisk-corona-working-proofs-2026-12-26.pdf#page=360) · [Original Markdown](proofs/notes/2026-12-26-sharp-stable-reflection-costs.md) · Equations [SR1](index.html#R112-eq-SR1), [SR2](index.html#R112-eq-SR2), [SR3](index.html#R112-eq-SR3), [SR4](index.html#R112-eq-SR4), [SR5](index.html#R112-eq-SR5)

<a id="group-06"></a>

### R113–R141 · Structured rows and semigroup matrices

The drafts analyze separated frequencies, repair intermediate rows and isolate a small-singular-value test. The final gap on the bidisk row is retained.

Read with [G19](index.html#G19), [G20](index.html#G20).

#### [R113](index.html#R113) · A frequency obstruction for row moments

(MO1)–(MO5) Exact cost and obstruction for arbitrary row powers with a sublinear band of extra frequencies, including concentrated inherited semigroup densities. Full inverse bounded.

[Proof pp. 366–368](bidisk-corona-working-proofs-2026-12-26.pdf#page=366) · [Original Markdown](proofs/notes/2026-12-26-a-frequency-obstruction-for-row-moments.md) · Equations [MO1](index.html#R113-eq-MO1), [MO2](index.html#R113-eq-MO2), [MO3](index.html#R113-eq-MO3), [MO4](index.html#R113-eq-MO4), [MO5](index.html#R113-eq-MO5)

#### [R114](index.html#R114) · Scalar factors at all projection heights

(SH1)–(SH13) Under the non-strict endpoint and d>0 for pairs. Scalar Hardy factors recover Poisson values on both coordinates. All-scale vanishing of the squared first-norm derivative with the true mass denominator. The determinant derivative must lose every conditional exponent above two.

[Proof pp. 369–374](bidisk-corona-working-proofs-2026-12-26.pdf#page=369) · [Original Markdown](proofs/notes/2026-12-26-scalar-factors-at-all-projection-heights.md) · Equations [SH1](index.html#R114-eq-SH1), [SH2](index.html#R114-eq-SH2), [SH3](index.html#R114-eq-SH3), [SH4](index.html#R114-eq-SH4), [SH5](index.html#R114-eq-SH5), [SH6](index.html#R114-eq-SH6), [SH7](index.html#R114-eq-SH7), [SH8](index.html#R114-eq-SH8), [SH9](index.html#R114-eq-SH9), [SH10](index.html#R114-eq-SH10), [SH11](index.html#R114-eq-SH11), [SH12](index.html#R114-eq-SH12), [SH13](index.html#R114-eq-SH13)

#### [R115](index.html#R115) · Critical values on separate parts of a Blaschke cover

(BC1)–(BC8) Arbitrarily many separate inverse groups with independent critical value controls. A sequence satisfying the new condition violates every fixed global oscillation bound. Applies to 52 on either side.

[Proof pp. 375–378](bidisk-corona-working-proofs-2026-12-26.pdf#page=375) · [Original Markdown](proofs/notes/2026-12-26-local-critical-values.md) · Equations [BC1](index.html#R115-eq-BC1), [BC2](index.html#R115-eq-BC2), [BC3](index.html#R115-eq-BC3), [BC4](index.html#R115-eq-BC4), [BC5](index.html#R115-eq-BC5), [BC6](index.html#R115-eq-BC6), [BC7](index.html#R115-eq-BC7), [BC8](index.html#R115-eq-BC8)

#### [R116](index.html#R116) · Two finite covers with different local choices of coordinate

(TC1)–(TC7) Bounded-depth subdivisions with local choice of the regular side. A star of slit disks defeats every fixed depth with a fixed lower radius bound. Angularly separated copies still admit uniform division.

[Proof pp. 379–382](bidisk-corona-working-proofs-2026-12-26.pdf#page=379) · [Original Markdown](proofs/notes/2026-12-26-two-covers.md) · Equations [TC1](index.html#R116-eq-TC1), [TC2](index.html#R116-eq-TC2), [TC3](index.html#R116-eq-TC3), [TC4](index.html#R116-eq-TC4), [TC5](index.html#R116-eq-TC5), [TC6](index.html#R116-eq-TC6), [TC7](index.html#R116-eq-TC7)

#### [R117](index.html#R117) · Correlated Poisson tests for a determinant

(CP1)–(CP11) Conditional localization of the all-scale obstruction from 114 to arbitrary correlated Poisson centers with the two zeros. Higher-moment divergence even for analytic masks with just integrated errors.

[Proof pp. 383–385](bidisk-corona-working-proofs-2026-12-26.pdf#page=383) · [Original Markdown](proofs/notes/2026-12-26-correlated-poisson-tests.md) · Equations [CP1](index.html#R117-eq-CP1), [CP2](index.html#R117-eq-CP2), [CP3](index.html#R117-eq-CP3), [CP4](index.html#R117-eq-CP4), [CP5](index.html#R117-eq-CP5), [CP6](index.html#R117-eq-CP6), [CP7](index.html#R117-eq-CP7), [CP8](index.html#R117-eq-CP8), [CP9](index.html#R117-eq-CP9), [CP10](index.html#R117-eq-CP10), [CP11](index.html#R117-eq-CP11)

#### [R118](index.html#R118) · An auxiliary row on large product disks

(PD1)–(PD9) Auxiliary costs from the limiting supremum on product disks for sums of bounded products of one-variable matrices. No restriction on the intermediate dimensions.

[Proof pp. 386–388](bidisk-corona-working-proofs-2026-12-26.pdf#page=386) · [Original Markdown](proofs/notes/2026-12-26-auxiliary-rows-on-product-disks.md) · Equations [PD1](index.html#R118-eq-PD1), [PD2](index.html#R118-eq-PD2), [PD3](index.html#R118-eq-PD3), [PD4](index.html#R118-eq-PD4), [PD5](index.html#R118-eq-PD5), [PD6](index.html#R118-eq-PD6), [PD7](index.html#R118-eq-PD7), [PD8](index.html#R118-eq-PD8), [PD9](index.html#R118-eq-PD9)

#### [R119](index.html#R119) · Trace class slices and uniform bidisk division

(TS1)–(TS5) Trace norm factorization of one-variable Hankel matrices. Uniform inverse with one arbitrary entry and the rest satisfying the slice bound. Includes arbitrary other degree and fixed rational slice degree.

[Proof pp. 389–391](bidisk-corona-working-proofs-2026-12-26.pdf#page=389) · [Original Markdown](proofs/notes/2026-12-26-trace-class-slices.md) · Equations [TS1](index.html#R119-eq-TS1), [TS2](index.html#R119-eq-TS2), [TS3](index.html#R119-eq-TS3), [TS4](index.html#R119-eq-TS4), [TS5](index.html#R119-eq-TS5)

#### [R120](index.html#R120) · Lacunary inner pairs beyond bounded products of matrix factors

(LP1)–(LP9) Lacunary pairs with a uniform inverse and a fixed obstruction to every bounded-length monomial matrix product approximation of every unit direction. Paley estimate for a nested chain.

[Proof pp. 392–395](bidisk-corona-working-proofs-2026-12-26.pdf#page=392) · [Original Markdown](proofs/notes/2026-12-26-lacunary-inner-pairs.md) · Equations [LP1](index.html#R120-eq-LP1), [LP2](index.html#R120-eq-LP2), [LP3](index.html#R120-eq-LP3), [LP4](index.html#R120-eq-LP4), [LP5](index.html#R120-eq-LP5), [LP6](index.html#R120-eq-LP6), [LP7](index.html#R120-eq-LP7), [LP8](index.html#R120-eq-LP8), [LP9](index.html#R120-eq-LP9)

#### [R121](index.html#R121) · Separated analytic matrix rotations

(MR1)–(MR7) Analytic matrix rotations of arbitrary depth. Block Paley estimate with pointwise row and column bounds. Telescoping gives a uniform right inverse in the separated setting.

[Proof pp. 396–398](bidisk-corona-working-proofs-2026-12-26.pdf#page=396) · [Original Markdown](proofs/notes/2026-12-26-separated-analytic-matrix-rotations.md) · Equations [MR1](index.html#R121-eq-MR1), [MR2](index.html#R121-eq-MR2), [MR3](index.html#R121-eq-MR3), [MR4](index.html#R121-eq-MR4), [MR5](index.html#R121-eq-MR5), [MR6](index.html#R121-eq-MR6), [MR7](index.html#R121-eq-MR7)

#### [R122](index.html#R122) · Tail inverses and projection energy for scalar rotations

(TE1)–(TE10) Exact division for scalar rotations with individual diagonal bounds and final gap, via simultaneous projection energies for the two sides. Explicit polynomial delays suffice with the final gap alone. A fixed-gap family with product minimum tending to zero.

[Proof pp. 399–402](bidisk-corona-working-proofs-2026-12-26.pdf#page=399) · [Original Markdown](proofs/notes/2026-12-26-tail-inverses-and-projection-energy.md) · Equations [TE1](index.html#R122-eq-TE1), [TE2](index.html#R122-eq-TE2), [TE3](index.html#R122-eq-TE3), [TE4](index.html#R122-eq-TE4), [TE5](index.html#R122-eq-TE5), [TE6](index.html#R122-eq-TE6), [TE7](index.html#R122-eq-TE7), [TE8](index.html#R122-eq-TE8), [TE9](index.html#R122-eq-TE9), [TE10](index.html#R122-eq-TE10)

#### [R123](index.html#R123) · Matrix tail energy and a bound independent of the kernel dimension

(ME1)–(ME4) Matrix version of tail energy with arbitrary kernel dimension. A determinant of the smaller block controls both inverse tails.

[Proof pp. 403–404](bidisk-corona-working-proofs-2026-12-26.pdf#page=403) · [Original Markdown](proofs/notes/2026-12-26-matrix-tail-energy.md) · Equations [ME1](index.html#R123-eq-ME1), [ME2](index.html#R123-eq-ME2), [ME3](index.html#R123-eq-ME3), [ME4](index.html#R123-eq-ME4)

#### [R124](index.html#R124) · Uniform corona division for separated frequency rectangles

(FRa1)–(FRa12) Uniform algebra inversion on widely separated frequency rectangles. Each requires one bounded coordinate ratio or a scale-matched delayed equation. Two-increment expansion and dual projection estimates for all weights.

[Proof pp. 405–409](bidisk-corona-working-proofs-2026-12-26.pdf#page=405) · [Original Markdown](proofs/notes/2026-12-26-separated-frequency-rectangles.md) · Equations [FRa1](index.html#R124-eq-FRa1), [FRa2](index.html#R124-eq-FRa2), [FRa3](index.html#R124-eq-FRa3), [FRa4](index.html#R124-eq-FRa4), [FRa5](index.html#R124-eq-FRa5), [FRa6](index.html#R124-eq-FRa6), [FRa7](index.html#R124-eq-FRa7), [FRa8](index.html#R124-eq-FRa8), [FRa9](index.html#R124-eq-FRa9), [FRa10](index.html#R124-eq-FRa10), [FRa11](index.html#R124-eq-FRa11), [FRa12](index.html#R124-eq-FRa12)

#### [R125](index.html#R125) · Failure of uniform square estimates for smooth Fourier cuts

(SC1)–(SC5) Two simultaneous origin graphs defeat the square estimate for smooth directional frequency cuts, even if directions are chosen afresh at each scale. Strictly positive densities and semigroup tests. The row has an easy inverse.

> **Editorial note.** This example concerns smooth cutoffs. Read the later exterior correction for the positive result under its additional hypotheses.

[Proof pp. 410–411](bidisk-corona-working-proofs-2026-12-26.pdf#page=410) · [Original Markdown](proofs/notes/2026-12-26-smooth-cuts-on-graphs.md) · Equations [SC1](index.html#R125-eq-SC1), [SC2](index.html#R125-eq-SC2), [SC3](index.html#R125-eq-SC3), [SC4](index.html#R125-eq-SC4), [SC5](index.html#R125-eq-SC5)

#### [R126](index.html#R126) · Averaging frequency boundaries in corona division

(AV1)–(AV12) Uniform corona estimate using (11) and averaging the nonlinear boundary construction over group endpoints. A projected square estimate on a chain suffices, or the pointwise squared sum. The partial rows must retain a gap on the bidisk.

[Proof pp. 412–415](bidisk-corona-working-proofs-2026-12-26.pdf#page=412) · [Original Markdown](proofs/notes/2026-12-26-averaging-frequency-boundaries.md) · Equations [AV1](index.html#R126-eq-AV1), [AV2](index.html#R126-eq-AV2), [AV3](index.html#R126-eq-AV3), [AV4](index.html#R126-eq-AV4), [AV5](index.html#R126-eq-AV5), [AV6](index.html#R126-eq-AV6), [AV7](index.html#R126-eq-AV7), [AV8](index.html#R126-eq-AV8), [AV9](index.html#R126-eq-AV9), [AV10](index.html#R126-eq-AV10), [AV11](index.html#R126-eq-AV11), [AV12](index.html#R126-eq-AV12)

#### [R127](index.html#R127) · Repairing partial rows by a single delayed entry

(RP1)–(RP9) Removes the gap on partial rows in (AV1) under (AV3) by adding a polynomial entry. The weighted small-value estimate (RP7) uses only fixed power ratios and the parent gap.

[Proof pp. 416–418](bidisk-corona-working-proofs-2026-12-26.pdf#page=416) · [Original Markdown](proofs/notes/2026-12-26-repairing-partial-rows.md) · Equations [RP1](index.html#R127-eq-RP1), [RP2](index.html#R127-eq-RP2), [RP3](index.html#R127-eq-RP3), [RP4](index.html#R127-eq-RP4), [RP5](index.html#R127-eq-RP5), [RP6](index.html#R127-eq-RP6), [RP7](index.html#R127-eq-RP7), [RP8](index.html#R127-eq-RP8), [RP9](index.html#R127-eq-RP9)

#### [R128](index.html#R128) · Small relative gaps and the cost of the partial rows

(SG1)–(SG6) Uniform algebra inverse under arbitrarily small fixed relative gaps in both coordinates with (SG2), including arbitrarily large common jumps in a fixed cone. Pointwise quadratic variation criterion for cone spectra without gaps.

[Proof pp. 419–420](bidisk-corona-working-proofs-2026-12-26.pdf#page=419) · [Original Markdown](proofs/notes/2026-12-26-small-relative-gaps.md) · Equations [SG1](index.html#R128-eq-SG1), [SG2](index.html#R128-eq-SG2), [SG3](index.html#R128-eq-SG3), [SG4](index.html#R128-eq-SG4), [SG5](index.html#R128-eq-SG5), [SG6](index.html#R128-eq-SG6)

#### [R129](index.html#R129) · Successive rectangles with arbitrary jumps between them

(GR1)–(GR5) Nonconstant initial row and arbitrarily small proportional delayed powers. Grouping via [033] permits arbitrary jumps between uniformly bounded rectangles, no restriction on slopes.

[Proof pp. 421–423](bidisk-corona-working-proofs-2026-12-26.pdf#page=421) · [Original Markdown](proofs/notes/2026-12-26-grouping-small-gaps.md) · Equations [GR1](index.html#R129-eq-GR1), [GR2](index.html#R129-eq-GR2), [GR3](index.html#R129-eq-GR3), [GR4](index.html#R129-eq-GR4), [GR5](index.html#R129-eq-GR5)

#### [R130](index.html#R130) · Correcting the exterior recurrence in the kernel of the final row

(EK1)–(EK13) Exterior-square kernel correction removes (SG2), provided individual steps have delayed inverses. The parent gap suffices for arbitrarily many rectangles with any fixed positive relative gap in both axes and just one bounded width per block, alternating freely. Uses [033], 127 and the projection estimate of 128.

[Proof pp. 424–428](bidisk-corona-working-proofs-2026-12-26.pdf#page=424) · [Original Markdown](proofs/notes/2026-12-26-exterior-kernel-correction.md) · Equations [EK1](index.html#R130-eq-EK1), [EK2](index.html#R130-eq-EK2), [EK3](index.html#R130-eq-EK3), [EK4](index.html#R130-eq-EK4), [EK5](index.html#R130-eq-EK5), [EK6](index.html#R130-eq-EK6), [EK7](index.html#R130-eq-EK7), [EK8](index.html#R130-eq-EK8), [EK9](index.html#R130-eq-EK9), [EK10](index.html#R130-eq-EK10), [EK11](index.html#R130-eq-EK11), [EK12](index.html#R130-eq-EK12), [EK13](index.html#R130-eq-EK13)

#### [R131](index.html#R131) · A pair symbol for general rows of length two and a test on its spectral tails

(PS1)–(PS5) A sum of determinants for unrestricted polynomial pairs, exact minimum cost for each weighted target and the spectral tail test for approximation at 1.

[Proof pp. 429–430](bidisk-corona-working-proofs-2026-12-26.pdf#page=429) · [Original Markdown](proofs/notes/2026-12-26-pair-symbol-and-weighted-spectra.md) · Equations [PS1](index.html#R131-eq-PS1), [PS2](index.html#R131-eq-PS2), [PS3](index.html#R131-eq-PS3), [PS4](index.html#R131-eq-PS4), [PS5](index.html#R131-eq-PS5)

#### [R132](index.html#R132) · Reciprocal matrices for the weighted semigroup test

(RM1)–(RM11) Exact finite spectral criterion for (3) with all row lengths. For pairs, the complementary space has reciprocal weight and the two determinant matrices are transposes. Includes finite checks.

> **Editorial note.** The small-singular-value condition is a target for uniform estimates. A calculation at one dimension cannot establish it.

[Proof pp. 431–433](bidisk-corona-working-proofs-2026-12-26.pdf#page=431) · [Original Markdown](proofs/notes/2026-12-26-reciprocal-semigroup-matrices.md) · Equations [RM1](index.html#R132-eq-RM1), [RM2](index.html#R132-eq-RM2), [RM3](index.html#R132-eq-RM3), [RM4](index.html#R132-eq-RM4), [RM5](index.html#R132-eq-RM5), [RM6](index.html#R132-eq-RM6), [RM7](index.html#R132-eq-RM7), [RM8](index.html#R132-eq-RM8), [RM9](index.html#R132-eq-RM9), [RM10](index.html#R132-eq-RM10), [RM11](index.html#R132-eq-RM11)

#### [R133](index.html#R133) · Uniform division with a matrix parameter on root curves

(MP1)–(MP5) Analytic matrix parameters of fixed dimension on root curves, with constants independent of the number of roots and finite row length. Uniform division on conditional laws with at most k uniformly distributed root sets, measurable labels allowed.

[Proof pp. 434–437](bidisk-corona-working-proofs-2026-12-26.pdf#page=434) · [Original Markdown](proofs/notes/2026-12-26-matrix-parameters-on-root-curves.md) · Equations [MP1](index.html#R133-eq-MP1), [MP2](index.html#R133-eq-MP2), [MP3](index.html#R133-eq-MP3), [MP4](index.html#R133-eq-MP4), [MP5](index.html#R133-eq-MP5)

#### [R134](index.html#R134) · Division modulo a polynomial relation in the grouped variable

(PR1)–(PR7) A bounded analytic homotopy modulo a monic polynomial of fixed degree in the grouped parameter, by a scalar resultant and a central element in a Banach algebra. Both weight changes apply without analytic labels or separated roots.

[Proof pp. 438–441](bidisk-corona-working-proofs-2026-12-26.pdf#page=438) · [Original Markdown](proofs/notes/2026-12-26-polynomial-relations-on-grouped-variables.md) · Equations [PR1](index.html#R134-eq-PR1), [PR2](index.html#R134-eq-PR2), [PR3](index.html#R134-eq-PR3), [PR4](index.html#R134-eq-PR4), [PR5](index.html#R134-eq-PR5), [PR6](index.html#R134-eq-PR6), [PR7](index.html#R134-eq-PR7)

#### [R135](index.html#R135) · Narrow peaks and large degree

(NP1)–(NP6) Arbitrary worst tests are retained by escaping all fixed cell thresholds in (10). Unrestricted probabilities can also be tested on reciprocals of tiny perturbations of a two-term monic polynomial, with growing degree.

[Proof pp. 442–444](bidisk-corona-working-proofs-2026-12-26.pdf#page=442) · [Original Markdown](proofs/notes/2026-12-26-narrow-peaks-and-large-degree.md) · Equations [NP1](index.html#R135-eq-NP1), [NP2](index.html#R135-eq-NP2), [NP3](index.html#R135-eq-NP3), [NP4](index.html#R135-eq-NP4), [NP5](index.html#R135-eq-NP5), [NP6](index.html#R135-eq-NP6)

#### [R136](index.html#R136) · Many rotations of one tiny quadratic graph

(TG1)–(TG3) Either sign of products of arbitrarily many tiny univalent quadratic graph factors is universal for unrestricted weighted tests. The centers are rotations of a single shape at one common arbitrarily small scale.

[Proof pp. 445–446](bidisk-corona-working-proofs-2026-12-26.pdf#page=445) · [Original Markdown](proofs/notes/2026-12-26-tiny-quadratic-graphs.md) · Equations [TG1](index.html#R136-eq-TG1), [TG2](index.html#R136-eq-TG2), [TG3](index.html#R136-eq-TG3)

#### [R137](index.html#R137) · Uniform division for laws with finite-rank conditional moment tails

(RM1)–(RM4) recover an analytic recurrence from bounded conditional Hankel tail rank and prove uniform division, including singular laws by Poisson contraction.

[Proof pp. 447–449](bidisk-corona-working-proofs-2026-12-26.pdf#page=447) · [Original Markdown](proofs/notes/2026-12-26-rational-conditional-moments.md) · Equations [RM1](index.html#R137-eq-RM1), [RM2](index.html#R137-eq-RM2), [RM3](index.html#R137-eq-RM3), [RM4](index.html#R137-eq-RM4)

#### [R138](index.html#R138) · Forced variation of frozen disk inverses along the diagonal

(FD1)–(FD4) force large derivative, residual and change of line for every frozen disk inverse on disjoint scales, even with constant diagonal data and uniform polynomial inverses.

[Proof pp. 450–451](bidisk-corona-working-proofs-2026-12-26.pdf#page=450) · [Original Markdown](proofs/notes/2026-12-26-frozen-disk-inverses.md) · Equations [FD1](index.html#R138-eq-FD1), [FD2](index.html#R138-eq-FD2), [FD3](index.html#R138-eq-FD3), [FD4](index.html#R138-eq-FD4)

#### [R139](index.html#R139) · Higher integrability and arbitrary positive powers in the base estimate

(LP1)–(LP5) Fiberwise all-degree estimates in every finite Hardy exponent above one, with bounded positive powers of arbitrary monomial factors and mixtures.

[Proof pp. 452–454](bidisk-corona-working-proofs-2026-12-26.pdf#page=452) · [Original Markdown](proofs/notes/2026-12-26-lp-paraproduct-weights.md) · Equations [LP1](index.html#R139-eq-LP1), [LP2](index.html#R139-eq-LP2), [LP3](index.html#R139-eq-LP3), [LP4](index.html#R139-eq-LP4), [LP5](index.html#R139-eq-LP5)

#### [R140](index.html#R140) · Grouped homotopies and reciprocal weights for every finite Hardy exponent above one

(GH1)–(GH5) Extend (PR7) in physical Lp by root sampling and a pointwise analytic homotopy at zero. Fixed conditional Hankel rank and starting index give uniform Lp division for every fixed 1<p<∞.

[Proof pp. 455–457](bidisk-corona-working-proofs-2026-12-26.pdf#page=455) · [Original Markdown](proofs/notes/2026-12-26-lp-grouped-homotopies.md) · Equations [GH1](index.html#R140-eq-GH1), [GH2](index.html#R140-eq-GH2), [GH3](index.html#R140-eq-GH3), [GH4](index.html#R140-eq-GH4), [GH5](index.html#R140-eq-GH5)

#### [R141](index.html#R141) · A common inverse for rational conditional laws with moving widths

(CB1)–(CB7) One inverse in the simultaneous analytic completion for arbitrary widths and mixtures about roots of a monic analytic polynomial. Includes singular laws, relative Lᵃ costs and single-law assertions with arbitrary first marginal.

[Proof pp. 458–460](bidisk-corona-working-proofs-2026-12-26.pdf#page=458) · [Original Markdown](proofs/notes/2026-12-26-common-conditional-budgets.md) · Equations [CB1](index.html#R141-eq-CB1), [CB2](index.html#R141-eq-CB2), [CB3](index.html#R141-eq-CB3), [CB4](index.html#R141-eq-CB4), [CB5](index.html#R141-eq-CB5), [CB6](index.html#R141-eq-CB6), [CB7](index.html#R141-eq-CB7)

<a id="group-07"></a>

### R142–R160 · Clusters, scales and localized tests

Scaled approximation and transfer among root grids cover families with escaping cell tails. Local cluster counts and other restrictions remain in force.

Read with [G05](index.html#G05), [G09](index.html#G09), [G10](index.html#G10), [G13](index.html#G13).

#### [R142](index.html#R142) · A relative cell mass bound with a common exact semigroup column

(RCM1)–(RCM5) One exact semigroup column for relative cell masses with a fixed Lᵃ bound (a>1). Positive trigonometric examples in (3) have tail mass one in the limit and unbounded ratio to the reference.

[Proof pp. 462–464](bidisk-corona-working-proofs-2026-12-26.pdf#page=462) · [Original Markdown](proofs/notes/2026-12-26-relative-cell-mass-estimate.md) · Equations [RCM1](index.html#R142-eq-RCM1), [RCM2](index.html#R142-eq-RCM2), [RCM3](index.html#R142-eq-RCM3), [RCM4](index.html#R142-eq-RCM4), [RCM5](index.html#R142-eq-RCM5)

#### [R143](index.html#R143) · A small target on an analytic set of roots at a finer angular scale

(ST1)–(ST8) Scale the ordered tuple argument to D roots sampled in R cells for targets of product energy O(D/R), including a degree bound.

[Proof pp. 465–467](bidisk-corona-working-proofs-2026-12-26.pdf#page=465) · [Original Markdown](proofs/notes/2026-12-26-scaled-tuple-approximation.md) · Equations [ST1](index.html#R143-eq-ST1), [ST2](index.html#R143-eq-ST2), [ST3](index.html#R143-eq-ST3), [ST4](index.html#R143-eq-ST4), [ST5](index.html#R143-eq-ST5), [ST6](index.html#R143-eq-ST6), [ST7](index.html#R143-eq-ST7), [ST8](index.html#R143-eq-ST8)

#### [R144](index.html#R144) · Passing from a narrow neighborhood to a smaller target

(TR1)–(TR8) One transfer from a root law at scale R to targets of size D/T under a tight angular coupling at T. Iterates for a fixed number of links, with two terminal criteria.

[Proof pp. 468–471](bidisk-corona-working-proofs-2026-12-26.pdf#page=468) · [Original Markdown](proofs/notes/2026-12-26-transfer-between-root-scales.md) · Equations [TR1](index.html#R144-eq-TR1), [TR2](index.html#R144-eq-TR2), [TR3](index.html#R144-eq-TR3), [TR4](index.html#R144-eq-TR4), [TR5](index.html#R144-eq-TR5), [TR6](index.html#R144-eq-TR6), [TR7](index.html#R144-eq-TR7), [TR8](index.html#R144-eq-TR8)

#### [R145](index.html#R145) · Terminal estimates and curved laws with a fixed number of clustering steps

(CL1)–(CL4) Verify terminal estimates and construct multilevel weights satisfying (3) with a uniform approximation budget and limiting ordinary tail mass one.

[Proof pp. 472–474](bidisk-corona-working-proofs-2026-12-26.pdf#page=472) · [Original Markdown](proofs/notes/2026-12-26-cluster-laws-and-terminal-estimates.md) · Equations [CL1](index.html#R145-eq-CL1), [CL2](index.html#R145-eq-CL2), [CL3](index.html#R145-eq-CL3), [CL4](index.html#R145-eq-CL4)

#### [R146](index.html#R146) · A high power approximated at its local mass scale by analytic polynomials

(HC1)–(HC4) The conditional Herglotz transform gives a small analytic target at the actual n-cell mass scale, valid even on singular fibers, and a necessary pairing obstruction.

[Proof pp. 475–476](bidisk-corona-working-proofs-2026-12-26.pdf#page=475) · [Original Markdown](proofs/notes/2026-12-26-moment-cutoffs-for-high-powers.md) · Equations [HC1](index.html#R146-eq-HC1), [HC2](index.html#R146-eq-HC2), [HC3](index.html#R146-eq-HC3), [HC4](index.html#R146-eq-HC4)

#### [R147](index.html#R147) · Recovering separated clusters from analytic moments

(RR1)–(RR9) Recover separated, equal-mass cluster centers to accuracy o(1/T) using a polynomial with analytic coefficients from conditional moments. The logarithmic derivative bounds all additional roots. Includes a cutoff test.

[Proof pp. 477–480](bidisk-corona-working-proofs-2026-12-26.pdf#page=477) · [Original Markdown](proofs/notes/2026-12-26-recovering-separated-clusters.md) · Equations [RR1](index.html#R147-eq-RR1), [RR2](index.html#R147-eq-RR2), [RR3](index.html#R147-eq-RR3), [RR4](index.html#R147-eq-RR4), [RR5](index.html#R147-eq-RR5), [RR6](index.html#R147-eq-RR6), [RR7](index.html#R147-eq-RR7), [RR8](index.html#R147-eq-RR8), [RR9](index.html#R147-eq-RR9)

#### [R148](index.html#R148) · A transfer from separated clusters with no analytic labeling assumption

(DC1)–(DC7) Transfer to the parameter D/T with no analytic labeling or monic center polynomial assumed in (RR1), by a weighted single-sheet sum and (HC1). Constants independent of center counts and spatial distribution.

[Proof pp. 481–483](bidisk-corona-working-proofs-2026-12-26.pdf#page=481) · [Original Markdown](proofs/notes/2026-12-26-division-on-separated-clusters.md) · Equations [DC1](index.html#R148-eq-DC1), [DC2](index.html#R148-eq-DC2), [DC3](index.html#R148-eq-DC3), [DC4](index.html#R148-eq-DC4), [DC5](index.html#R148-eq-DC5), [DC6](index.html#R148-eq-DC6), [DC7](index.html#R148-eq-DC7)

#### [R149](index.html#R149) · A uniform ambient bound for approximation on angular patches

(BP1)–(BP4) Uniformly bounded analytic columns on laws with a bounded conditional covering count for the row. A Fejér partition gives Laurent columns with a negative cutoff proportional to the number of cells. No moment assumption.

[Proof pp. 484–485](bidisk-corona-working-proofs-2026-12-26.pdf#page=484) · [Original Markdown](proofs/notes/2026-12-26-bounded-extension-on-patches.md) · Equations [BP1](index.html#R149-eq-BP1), [BP2](index.html#R149-eq-BP2), [BP3](index.html#R149-eq-BP3), [BP4](index.html#R149-eq-BP4)

#### [R150](index.html#R150) · Weighted approximation from local counts and conditional mass tails

(LC1)–(LC8) Multiscale approximation from bounded local counts and tight angular errors, with arbitrary measurable centers and arbitrary cluster weights satisfying scaled cell bounds. One budget for any fixed number of transitions.

[Proof pp. 486–488](bidisk-corona-working-proofs-2026-12-26.pdf#page=486) · [Original Markdown](proofs/notes/2026-12-26-approximation-from-local-cluster-counts.md) · Equations [LC1](index.html#R150-eq-LC1), [LC2](index.html#R150-eq-LC2), [LC3](index.html#R150-eq-LC3), [LC4](index.html#R150-eq-LC4), [LC5](index.html#R150-eq-LC5), [LC6](index.html#R150-eq-LC6), [LC7](index.html#R150-eq-LC7), [LC8](index.html#R150-eq-LC8)

#### [R151](index.html#R151) · Localized tests on the high projections

(LT1)–(LT6) At the non-strict endpoint, the singular test on a joint high projection localizes in variation dual norm on all translated grids in expectation. Conditional degree-cell concentration vanishes relative to moving coarse cells with the smaller-gap hypothesis.

[Proof pp. 489–490](bidisk-corona-working-proofs-2026-12-26.pdf#page=489) · [Original Markdown](proofs/notes/2026-12-26-localized-singular-tests.md) · Equations [LT1](index.html#R151-eq-LT1), [LT2](index.html#R151-eq-LT2), [LT3](index.html#R151-eq-LT3), [LT4](index.html#R151-eq-LT4), [LT5](index.html#R151-eq-LT5), [LT6](index.html#R151-eq-LT6)

#### [R152](index.html#R152) · Overlap with positive moment laws

(OL1) positive moment correction. (OL2)–(OL5) conditional sharp overlap with laws annihilating a bounded number of moving monomials.

[Proof pp. 491–493](bidisk-corona-working-proofs-2026-12-26.pdf#page=491) · [Original Markdown](proofs/notes/2026-12-26-overlap-with-positive-moment-laws.md) · Equations [OL1](index.html#R152-eq-OL1), [OL2](index.html#R152-eq-OL2), [OL3](index.html#R152-eq-OL3), [OL4](index.html#R152-eq-OL4), [OL5](index.html#R152-eq-OL5)

#### [R153](index.html#R153) · A limit on extending the overlap formula by individual cuts

(OS1)–(OS2) counterexample to the growing-corner inference from separate projections without a common corona row.

[Proof pp. 494–495](bidisk-corona-working-proofs-2026-12-26.pdf#page=494) · [Original Markdown](proofs/notes/2026-12-26-an-obstruction-at-growing-staircases.md) · Equations [OS1](index.html#R153-eq-OS1), [OS2](index.html#R153-eq-OS2)

#### [R154](index.html#R154) · Ideal separation on arbitrary laws

(IS1)–(IS3) conditional overlap for arbitrary approximate annihilating probabilities and all ideals between comparable corners, including total degree.

[Proof pp. 496–497](bidisk-corona-working-proofs-2026-12-26.pdf#page=496) · [Original Markdown](proofs/notes/2026-12-26-ideal-separation-on-arbitrary-laws.md) · Equations [IS1](index.html#R154-eq-IS1), [IS2](index.html#R154-eq-IS2), [IS3](index.html#R154-eq-IS3)

#### [R155](index.html#R155) · Changing a representing law by a mixed Toeplitz resolvent

(MR1)–(MR5) A contractive transfer from damped mixed moment laws to any law in P_z. Exact lost norm, composition and Hankel commutator, including singular output.

[Proof pp. 498–500](bidisk-corona-working-proofs-2026-12-26.pdf#page=498) · [Original Markdown](proofs/notes/2026-12-26-changing-the-law-by-a-mixed-resolvent.md) · Equations [MR1](index.html#R155-eq-MR1), [MR2](index.html#R155-eq-MR2), [MR3](index.html#R155-eq-MR3), [MR4](index.html#R155-eq-MR4), [MR5](index.html#R155-eq-MR5)

#### [R156](index.html#R156) · A row Hankel condition for arbitrary concentrated laws

(RH1)–(RH5) Uniform approximation in (3) from a row Hankel bound on the actual fibers. An outer function permits exceptional first coordinates and a log-log tail.

[Proof pp. 501–502](bidisk-corona-working-proofs-2026-12-26.pdf#page=501) · [Original Markdown](proofs/notes/2026-12-26-a-row-hankel-bound-for-concentrated-laws.md) · Equations [RH1](index.html#R156-eq-RH1), [RH2](index.html#R156-eq-RH2), [RH3](index.html#R156-eq-RH3), [RH4](index.html#R156-eq-RH4), [RH5](index.html#R156-eq-RH5)

#### [R157](index.html#R157) · Bounded damping can miss an invertible scalar row

(BD1)–(BD4) Exact obstruction on the semigroup curves to uniformly bounded lifts from laws damped away from the boundary, even allowing both orientations and an invertible scalar row.

[Proof pp. 503–504](bidisk-corona-working-proofs-2026-12-26.pdf#page=503) · [Original Markdown](proofs/notes/2026-12-26-bounded-damping-misses-an-invertible-row.md) · Equations [BD1](index.html#R157-eq-BD1), [BD2](index.html#R157-eq-BD2), [BD3](index.html#R157-eq-BD3), [BD4](index.html#R157-eq-BD4)

#### [R158](index.html#R158) · Changing a disk map at the scale of a delayed solution

(CH1)–(CH5) Exact lifts under analytic changes at the scale of a delayed solution, with sublogarithmic growth beyond it. The nonconcentration and localization estimates need only the original gap.

[Proof pp. 505–506](bidisk-corona-working-proofs-2026-12-26.pdf#page=505) · [Original Markdown](proofs/notes/2026-12-26-small-changes-of-the-disk-map.md) · Equations [CH1](index.html#R158-eq-CH1), [CH2](index.html#R158-eq-CH2), [CH3](index.html#R158-eq-CH3), [CH4](index.html#R158-eq-CH4), [CH5](index.html#R158-eq-CH5)

#### [R159](index.html#R159) · Conditional separation after Poisson smoothing

(CS1)–(CS6) At the non-strict endpoint, conditional separation from every analytic probability kernel in the disk dual norm after smoothing. The comparison uses the actual first marginal of the test.

[Proof pp. 507–509](bidisk-corona-working-proofs-2026-12-26.pdf#page=507) · [Original Markdown](proofs/notes/2026-12-26-conditional-separation-after-smoothing.md) · Equations [CS1](index.html#R159-eq-CS1), [CS2](index.html#R159-eq-CS2), [CS3](index.html#R159-eq-CS3), [CS4](index.html#R159-eq-CS4), [CS5](index.html#R159-eq-CS5), [CS6](index.html#R159-eq-CS6)

#### [R160](index.html#R160) · Distributions between two arbitrary moving cutoffs

(MCF1)–(MCF4) Between any two moving cutoff frequencies, conditional fine cell masses vanish relative to the coarse mass but dominate the uniform ratio in measure. Kernel comparisons localize as well.

[Proof pp. 510–511](bidisk-corona-working-proofs-2026-12-26.pdf#page=510) · [Original Markdown](proofs/notes/2026-12-26-distribution-between-moving-cutoffs.md) · Equations [MCF1](index.html#R160-eq-MCF1), [MCF2](index.html#R160-eq-MCF2), [MCF3](index.html#R160-eq-MCF3), [MCF4](index.html#R160-eq-MCF4)

<a id="group-08"></a>

### R161–R178 · Harmonic metrics and graph ideals

These notes analyze projections and delayed equations along graphs. In R163 the commuting model lacks the required scalar corona row. R173 and R174 distinguish unions from unbounded root degrees.

Read with [G21](index.html#G21), [G30](index.html#G30).

#### [R161](index.html#R161) · Harmonic metrics for dual tests

(HM1)–(HM6) Dimension-free Green energy in the harmonic fiber metric and control of the dual Koszul error. A diagonal example isolates the necessary commutator. The forward derivative on the remaining term is uncontrolled.

[Proof pp. 513–514](bidisk-corona-working-proofs-2026-12-26.pdf#page=513) · [Original Markdown](proofs/notes/2026-12-26-harmonic-metrics-on-dual-tests.md) · Equations [HM1](index.html#R161-eq-HM1), [HM2](index.html#R161-eq-HM2), [HM3](index.html#R161-eq-HM3), [HM4](index.html#R161-eq-HM4), [HM5](index.html#R161-eq-HM5), [HM6](index.html#R161-eq-HM6)

#### [R162](index.html#R162) · An extremal vector at every center

(EC1)–(EC6) Under s>1, a single extremal Schur multiplier has a lower bound on one fixed vector at every center up to an L² maximal error. A joint norm inequality with a lifted vector yields local rigidity at both extreme norms.

[Proof pp. 515–516](bidisk-corona-working-proofs-2026-12-26.pdf#page=515) · [Original Markdown](proofs/notes/2026-12-26-extremal-vector-at-every-center.md) · Equations [EC1](index.html#R162-eq-EC1), [EC2](index.html#R162-eq-EC2), [EC3](index.html#R162-eq-EC3), [EC4](index.html#R162-eq-EC4), [EC5](index.html#R162-eq-EC5), [EC6](index.html#R162-eq-EC6)

#### [R163](index.html#R163) · A slow vector on commuting symbols

(SV1)–(SV2) Commuting inner symbols realize a slow vector with non-vanishing total energy despite local rigidity. The scalar multiplier has zeros and cannot give the ideal family (EC1).

> **Editorial note.** The commuting symbols in this example lack a gapped scalar corona row.

[Proof pp. 517–518](bidisk-corona-working-proofs-2026-12-26.pdf#page=517) · [Original Markdown](proofs/notes/2026-12-26-slow-vector-on-commuting-symbols.md) · Equations [SV1](index.html#R163-eq-SV1), [SV2](index.html#R163-eq-SV2)

#### [R164](index.html#R164) · One nilpotent contraction and a scaled power

(SP1)–(SP5) Exact tests for both costs on a single nilpotent contraction and a scaled power, any decay schedule. The comparison with h-slot tests loses at most η in the minimum adjoint norm, independent of dimension and height.

[Proof pp. 519–521](bidisk-corona-working-proofs-2026-12-26.pdf#page=519) · [Original Markdown](proofs/notes/2026-12-26-one-nilpotent-and-a-scaled-power.md) · Equations [SP1](index.html#R164-eq-SP1), [SP2](index.html#R164-eq-SP2), [SP3](index.html#R164-eq-SP3), [SP4](index.html#R164-eq-SP4), [SP5](index.html#R164-eq-SP5)

#### [R165](index.html#R165) · A disk lift with one loss on a scaled power graph

(GL1)–(GL6) Explicit positive-kernel lift of arbitrary disk data from the scaled power graph. Full division is equivalent to beating a strict constant at the reciprocal growth rate. Finite checks for these and the preceding formulas.

[Proof pp. 522–524](bidisk-corona-working-proofs-2026-12-26.pdf#page=522) · [Original Markdown](proofs/notes/2026-12-26-disk-lift-on-a-scaled-power-graph.md) · Equations [GL1](index.html#R165-eq-GL1), [GL2](index.html#R165-eq-GL2), [GL3](index.html#R165-eq-GL3), [GL4](index.html#R165-eq-GL4), [GL5](index.html#R165-eq-GL5), [GL6](index.html#R165-eq-GL6)

#### [R166](index.html#R166) · A graph residual in terms of the slice coefficient

(GR1)–(GR4) Exact equality between the scaled graph residual and the slice coefficient for exponents admitting bounded lifts. General ideal projection formula and the resulting weighted error baseline under failure.

[Proof pp. 525–527](bidisk-corona-working-proofs-2026-12-26.pdf#page=525) · [Original Markdown](proofs/notes/2026-12-26-graph-residual-and-slice-coefficient.md) · Equations [GR1](index.html#R166-eq-GR1), [GR2](index.html#R166-eq-GR2), [GR3](index.html#R166-eq-GR3), [GR4](index.html#R166-eq-GR4)

#### [R167](index.html#R167) · Projection onto a moving power graph at the non-strict endpoint

(PG1)–(PG5) Projection profile on all moving power graphs away from the outer circle under S_z≤1. The one-coordinate parts decay at the outer circle, both-high part in phase average. A common budget through η=1 on the class in (GR1).

[Proof pp. 528–530](bidisk-corona-working-proofs-2026-12-26.pdf#page=528) · [Original Markdown](proofs/notes/2026-12-26-projection-on-moving-power-graphs.md) · Equations [PG1](index.html#R167-eq-PG1), [PG2](index.html#R167-eq-PG2), [PG3](index.html#R167-eq-PG3), [PG4](index.html#R167-eq-PG4), [PG5](index.html#R167-eq-PG5)

#### [R168](index.html#R168) · Summing all scales on an arbitrary analytic graph

(AS1)–(AS8) Unconditional angular decomposition with summable bounds and a one-sided delay. Conditional on S_z≤1, the same sharp coefficient on every analytic graph w=a(z) with one bounded column giving common quadratic approximation on all graph moment laws. Finite checks included.

[Proof pp. 531–534](bidisk-corona-working-proofs-2026-12-26.pdf#page=531) · [Original Markdown](proofs/notes/2026-12-26-angular-sum-on-any-analytic-graph.md) · Equations [AS1](index.html#R168-eq-AS1), [AS2](index.html#R168-eq-AS2), [AS3](index.html#R168-eq-AS3), [AS4](index.html#R168-eq-AS4), [AS5](index.html#R168-eq-AS5), [AS6](index.html#R168-eq-AS6), [AS7](index.html#R168-eq-AS7), [AS8](index.html#R168-eq-AS8)

#### [R169](index.html#R169) · Scaled graphs through the outer circle

(OC1)–(OC6) Under S_z≤1, all h and a≤η≤1 on z^h=ηw in one budget. Exact residual and weighted constants under failure. Extension under delayed powers with subexponential growth.

[Proof pp. 535–537](bidisk-corona-working-proofs-2026-12-26.pdf#page=535) · [Original Markdown](proofs/notes/2026-12-26-through-the-outer-circle.md) · Equations [OC1](index.html#R169-eq-OC1), [OC2](index.html#R169-eq-OC2), [OC3](index.html#R169-eq-OC3), [OC4](index.html#R169-eq-OC4), [OC5](index.html#R169-eq-OC5), [OC6](index.html#R169-eq-OC6)

#### [R170](index.html#R170) · Relative radial approximation with arbitrary test laws

(RR1)–(RR5) Unconditional pointwise error bound by radial changes at the distance scale for finitely many moving graphs and peaks. Arbitrary laws, one budget and a necessary lower bound on singular tests.

[Proof pp. 538–539](bidisk-corona-working-proofs-2026-12-26.pdf#page=538) · [Original Markdown](proofs/notes/2026-12-26-relative-radial-approximation.md) · Equations [RR1](index.html#R170-eq-RR1), [RR2](index.html#R170-eq-RR2), [RR3](index.html#R170-eq-RR3), [RR4](index.html#R170-eq-RR4), [RR5](index.html#R170-eq-RR5)

#### [R171](index.html#R171) · Localization at the distance to a graph, on the actual singular laws

(DL1)–(DL9) At S_z≤1, actual singular laws see near-real delayed factors as one at the reciprocal graph-distance scale. Uniform physical mass estimate over all scales and a corresponding Laurent test. No graph moments.

[Proof pp. 540–542](bidisk-corona-working-proofs-2026-12-26.pdf#page=540) · [Original Markdown](proofs/notes/2026-12-26-localization-at-the-distance-to-a-graph.md) · Equations [DL1](index.html#R171-eq-DL1), [DL2](index.html#R171-eq-DL2), [DL3](index.html#R171-eq-DL3), [DL4](index.html#R171-eq-DL4), [DL5](index.html#R171-eq-DL5), [DL6](index.html#R171-eq-DL6), [DL7](index.html#R171-eq-DL7), [DL8](index.html#R171-eq-DL8), [DL9](index.html#R171-eq-DL9)

#### [R172](index.html#R172) · Analytic substitution and distance ordering on singular laws

(AT1)–(AT8) At S_z≤1, any analytic disk substitution splits the actual law into a part invisible to all trivariate analytic tests and a maximally separated part. Exact ordering in mass on any region of comparable distances.

[Proof pp. 543–545](bidisk-corona-working-proofs-2026-12-26.pdf#page=543) · [Original Markdown](proofs/notes/2026-12-26-analytic-substitution-on-singular-laws.md) · Equations [AT1](index.html#R172-eq-AT1), [AT2](index.html#R172-eq-AT2), [AT3](index.html#R172-eq-AT3), [AT4](index.html#R172-eq-AT4), [AT5](index.html#R172-eq-AT5), [AT6](index.html#R172-eq-AT6), [AT7](index.html#R172-eq-AT7), [AT8](index.html#R172-eq-AT8)

#### [R173](index.html#R173) · Sharp residual and weighted coefficients on finite unions of graphs

(SGR1)–(SGR6) Unconditional sharp equality S=S_z and B=B_z for every fixed number of arbitrary analytic graph factors, repetitions allowed. The product of any finite number of substitution idempotents has quotient norm ≤S_z. Averaged masks and sharp constraint correction.

[Proof pp. 546–549](bidisk-corona-working-proofs-2026-12-26.pdf#page=546) · [Original Markdown](proofs/notes/2026-12-26-sharp-cost-on-unions-of-graphs.md) · Equations [SGR1](index.html#R173-eq-SGR1), [SGR2](index.html#R173-eq-SGR2), [SGR3](index.html#R173-eq-SGR3), [SGR4](index.html#R173-eq-SGR4), [SGR5](index.html#R173-eq-SGR5), [SGR6](index.html#R173-eq-SGR6)

#### [R174](index.html#R174) · A sharp coefficient for delayed division on moving root graphs

(RG1)–(RG9) Unconditional residual bound S_z for a delayed target w^h on arbitrary fixed products of moving root graphs, h at least a fixed fraction of the largest order. One bounded column for all graph-moment laws with error B_z+τ. Under S_z≤1 both high parts vanish in the projection onto a binomial graph, uniformly in phase.

[Proof pp. 550–553](bidisk-corona-working-proofs-2026-12-26.pdf#page=550) · [Original Markdown](proofs/notes/2026-12-26-sharp-delayed-division-on-root-graphs.md) · Equations [RG1](index.html#R174-eq-RG1), [RG2](index.html#R174-eq-RG2), [RG3](index.html#R174-eq-RG3), [RG4](index.html#R174-eq-RG4), [RG5](index.html#R174-eq-RG5), [RG6](index.html#R174-eq-RG6), [RG7](index.html#R174-eq-RG7), [RG8](index.html#R174-eq-RG8), [RG9](index.html#R174-eq-RG9)

#### [R175](index.html#R175) · The low coefficients of a root graph

(LCG1)–(LCG5) Unconditional graph cost comparison with the two remainders w^d,t(z). Exact classification of scaled binomial graph coefficients under S_z≤1 by the costs of the joint and single low parts.

[Proof pp. 554–555](bidisk-corona-working-proofs-2026-12-26.pdf#page=554) · [Original Markdown](proofs/notes/2026-12-26-the-low-coefficients-of-a-root-graph.md) · Equations [LCG1](index.html#R175-eq-LCG1), [LCG2](index.html#R175-eq-LCG2), [LCG3](index.html#R175-eq-LCG3), [LCG4](index.html#R175-eq-LCG4), [LCG5](index.html#R175-eq-LCG5)

#### [R176](index.html#R176) · Exact overlap of the actual tests with binomial graph laws

(BO1)–(BO4) At S_z≤1, sharp ideal defect, maximal overlap with graph probabilities and variation distance to the cone for every moving scaled binomial graph. The angular Poisson measures give different arctangent and arcsine laws.

[Proof pp. 556–558](bidisk-corona-working-proofs-2026-12-26.pdf#page=556) · [Original Markdown](proofs/notes/2026-12-26-exact-overlap-on-binomial-graphs.md) · Equations [BO1](index.html#R176-eq-BO1), [BO2](index.html#R176-eq-BO2), [BO3](index.html#R176-eq-BO3), [BO4](index.html#R176-eq-BO4)

#### [R177](index.html#R177) · An extremal phase at all graph scales

(EA1)–(EA9) At S_z>1, recover one extremal phase at every reciprocal graph-distance scale, allowing several moving root graphs. Geometric smoothing gives a relative first-order error and quadratic absolute-sum loss. Adjoint annihilation holds for the sum of localized Laurent tests.

[Proof pp. 559–562](bidisk-corona-working-proofs-2026-12-26.pdf#page=559) · [Original Markdown](proofs/notes/2026-12-26-an-extremal-phase-at-all-graph-scales.md) · Equations [EA1](index.html#R177-eq-EA1), [EA2](index.html#R177-eq-EA2), [EA3](index.html#R177-eq-EA3), [EA4](index.html#R177-eq-EA4), [EA5](index.html#R177-eq-EA5), [EA6](index.html#R177-eq-EA6), [EA7](index.html#R177-eq-EA7), [EA8](index.html#R177-eq-EA8), [EA9](index.html#R177-eq-EA9)

#### [R178](index.html#R178) · Local Laurent budgets on the semigroup curves

(LB1)–(LB11) The original limiting B_z survives a choice of moving negative shifts and unlimited sums of graph groups under one relative budget directly in (3). Without the moment constraint the analogous limiting coefficient is one under failure. Allows every D=o(min(N,L(N))).

[Proof pp. 563–566](bidisk-corona-working-proofs-2026-12-26.pdf#page=563) · [Original Markdown](proofs/notes/2026-12-26-local-laurent-budgets-on-the-semigroup.md) · Equations [LB1](index.html#R178-eq-LB1), [LB2](index.html#R178-eq-LB2), [LB3](index.html#R178-eq-LB3), [LB4](index.html#R178-eq-LB4), [LB5](index.html#R178-eq-LB5), [LB6](index.html#R178-eq-LB6), [LB7](index.html#R178-eq-LB7), [LB8](index.html#R178-eq-LB8), [LB9](index.html#R178-eq-LB9), [LB10](index.html#R178-eq-LB10), [LB11](index.html#R178-eq-LB11)

<a id="group-09"></a>

### R179–R201 · Labels, stopped histories and analytic kernels

Conditional sampling tests, perturbations and model spaces constrain the row together with its inverse. The blocks of R198 do not commute.

Read with [G26](index.html#G26), [G27](index.html#G27).

#### [R179](index.html#R179) · Entropy factorization of the unrestricted weights

(EF1)–(EF8) Fixed-budget reduction for all laws to products of two complementary densities. Exact entropy splitting on the curves. Quantitative upper tail of the analytic factor and escape of its mass under the non-strict endpoint.

[Proof pp. 568–571](bidisk-corona-working-proofs-2026-12-26.pdf#page=568) · [Original Markdown](proofs/notes/2026-12-26-entropy-factorization-of-the-weights.md) · Equations [EF1](index.html#R179-eq-EF1), [EF2](index.html#R179-eq-EF2), [EF3](index.html#R179-eq-EF3), [EF4](index.html#R179-eq-EF4), [EF5](index.html#R179-eq-EF5), [EF6](index.html#R179-eq-EF6), [EF7](index.html#R179-eq-EF7), [EF8a](index.html#R179-eq-EF8a), [EF8b](index.html#R179-eq-EF8b)

#### [R180](index.html#R180) · Ordering independent samples from one fiber

(OSF1)–(OSF11) Under (19) and S_z≤1, one conditionally uniform physical label with a bounded analytic realization. For independent samples from one fiber, joint L² annihilation needs just the row on the latest sample. Proof via path comparison and conditioning on the earlier hits.

[Proof pp. 572–575](bidisk-corona-working-proofs-2026-12-26.pdf#page=572) · [Original Markdown](proofs/notes/2026-12-26-order-on-conditional-fiber-samples.md) · Equations [OSF1](index.html#R180-eq-OSF1), [OSF2](index.html#R180-eq-OSF2), [OSF3](index.html#R180-eq-OSF3), [OSF4](index.html#R180-eq-OSF4), [OSF5](index.html#R180-eq-OSF5), [OSF6](index.html#R180-eq-OSF6), [OSF7](index.html#R180-eq-OSF7), [OSF8](index.html#R180-eq-OSF8), [OSF9](index.html#R180-eq-OSF9), [OSF10](index.html#R180-eq-OSF10), [OSF11](index.html#R180-eq-OSF11)

#### [R181](index.html#R181) · Distance from analytic kernels and from earlier samples

(AK1)–(AK7) At the non-strict endpoint, reciprocal-distance estimates against arbitrary analytic probability kernels, and against analytic functions of all earlier conditional samples. A single relative L² budget permits negative powers of the latest sample over all scales.

[Proof pp. 576–578](bidisk-corona-working-proofs-2026-12-26.pdf#page=576) · [Original Markdown](proofs/notes/2026-12-26-distance-from-analytic-kernels-and-earlier-samples.md) · Equations [AK1](index.html#R181-eq-AK1), [AK2](index.html#R181-eq-AK2), [AK3](index.html#R181-eq-AK3), [AK4](index.html#R181-eq-AK4), [AK5](index.html#R181-eq-AK5), [AK6](index.html#R181-eq-AK6), [AK7](index.html#R181-eq-AK7)

#### [R182](index.html#R182) · Labels and derivative energy

Conditional (LE1) transfers the derivative energy of each moving adjoint to the physical analytic label uniformly over intervals. (LE2) and (LE8) give a path version.

[Proof pp. 579–581](bidisk-corona-working-proofs-2026-12-26.pdf#page=579) · [Original Markdown](proofs/notes/2026-12-26-labels-and-derivative-energy.md) · Equations [LE1](index.html#R182-eq-LE1), [LE2](index.html#R182-eq-LE2), [LE3](index.html#R182-eq-LE3), [LE4](index.html#R182-eq-LE4), [LE5](index.html#R182-eq-LE5), [LE6](index.html#R182-eq-LE6), [LE7](index.html#R182-eq-LE7), [LE8](index.html#R182-eq-LE8)

#### [R183](index.html#R183) · Changing the law of the label at the same parent

(CLL1) arbitrary fixed changes of label distribution preserve (19) at the same parent and change its whole projection path by the CDF. Includes an essential-supremum analytic normalizer (CLL4).

[Proof pp. 582–585](bidisk-corona-working-proofs-2026-12-26.pdf#page=582) · [Original Markdown](proofs/notes/2026-12-26-changing-the-law-of-the-label.md) · Equations [CLL1](index.html#R183-eq-CLL1), [CLL2](index.html#R183-eq-CLL2), [CLL3](index.html#R183-eq-CLL3), [CLL4](index.html#R183-eq-CLL4), [CLL5](index.html#R183-eq-CLL5)

#### [R184](index.html#R184) · Converting average errors to conditional bounds

(ACB1)–(ACB5) At fixed F, a logarithmic average error with Haar first marginal yields (19) up to a vanishing law change. No endpoint or existing bad law needed. Includes cutoff checks.

[Proof pp. 586–588](bidisk-corona-working-proofs-2026-12-26.pdf#page=586) · [Original Markdown](proofs/notes/2026-12-26-converting-average-errors-to-conditional-bounds.md) · Equations [ACB1](index.html#R184-eq-ACB1), [ACB2](index.html#R184-eq-ACB2), [ACB3](index.html#R184-eq-ACB3), [ACB4](index.html#R184-eq-ACB4), [ACB5](index.html#R184-eq-ACB5)

#### [R185](index.html#R185) · Predicting label weights from first-coordinate stops

(PLW1)–(PLW8) Necessary prediction at every stopping level, also sufficient under approximation by fixed label partitions. Characterizes real normalized law changes. High w modulation disproves the converse without control inside bins.

[Proof pp. 589–592](bidisk-corona-working-proofs-2026-12-26.pdf#page=589) · [Original Markdown](proofs/notes/2026-12-26-predicting-label-weights.md) · Equations [PLW1](index.html#R185-eq-PLW1), [PLW2](index.html#R185-eq-PLW2), [PLW3](index.html#R185-eq-PLW3), [PLW4](index.html#R185-eq-PLW4), [PLW5](index.html#R185-eq-PLW5), [PLW6](index.html#R185-eq-PLW6), [PLW7](index.html#R185-eq-PLW7), [PLW8](index.html#R185-eq-PLW8)

#### [R186](index.html#R186) · Pathwise domination of adjoint energy

(PAE1)–(PAE11) All-interval domination of the path energy of projected bounded singular arrays by x increments, with constant one and unrestricted finite length. Prediction against the conditional analytic unit ball.

[Proof pp. 593–596](bidisk-corona-working-proofs-2026-12-26.pdf#page=593) · [Original Markdown](proofs/notes/2026-12-26-pathwise-domination-of-adjoint-energy.md) · Equations [PAE1](index.html#R186-eq-PAE1), [PAE2](index.html#R186-eq-PAE2), [PAE3](index.html#R186-eq-PAE3), [PAE4](index.html#R186-eq-PAE4), [PAE5](index.html#R186-eq-PAE5), [PAE6](index.html#R186-eq-PAE6), [PAE7](index.html#R186-eq-PAE7), [PAE8](index.html#R186-eq-PAE8), [PAE9](index.html#R186-eq-PAE9), [PAE10](index.html#R186-eq-PAE10), [PAE11](index.html#R186-eq-PAE11)

#### [R187](index.html#R187) · Operator loss on projection intervals

(OLP1)–(OLP7) Full path comparison for successive matrix adjoints, anti-analytic loss and predictable operator tests. The row must change by a definite amount on each fixed label interval in the associated weighted second norm.

[Proof pp. 597–599](bidisk-corona-working-proofs-2026-12-26.pdf#page=597) · [Original Markdown](proofs/notes/2026-12-26-operator-loss-on-projection-intervals.md) · Equations [OLP1](index.html#R187-eq-OLP1), [OLP2](index.html#R187-eq-OLP2), [OLP3](index.html#R187-eq-OLP3), [OLP4](index.html#R187-eq-OLP4), [OLP5](index.html#R187-eq-OLP5), [OLP6](index.html#R187-eq-OLP6), [OLP7](index.html#R187-eq-OLP7)

#### [R188](index.html#R188) · The range on every stopped slice

(RSS1)–(RSS6) Under (19) and s≤1, the whole vertical range of one near-real algebra label recovers [0,x] in maximal first mean. Earlier slices are uniformly suppressed for every later level, and on earlier samples near-real multipliers change little.

[Proof pp. 600–602](bidisk-corona-working-proofs-2026-12-26.pdf#page=600) · [Original Markdown](proofs/notes/2026-12-26-the-range-on-every-stopped-slice.md) · Equations [RSS1](index.html#R188-eq-RSS1), [RSS2](index.html#R188-eq-RSS2), [RSS3](index.html#R188-eq-RSS3), [RSS4](index.html#R188-eq-RSS4), [RSS5](index.html#R188-eq-RSS5), [RSS6](index.html#R188-eq-RSS6)

#### [R189](index.html#R189) · Weak correlation on every root rectangle

(WR1)–(WR8) The fixed-budget worst error in (3) is unchanged when conditional expectation after removing the shared parameter has arbitrarily small Schatten q norm, q>2, on every finite root rectangle. Original length and parent gap.

[Proof pp. 603–605](bidisk-corona-working-proofs-2026-12-26.pdf#page=603) · [Original Markdown](proofs/notes/2026-12-26-weak-correlation-on-every-root-rectangle.md) · Equations [WR1](index.html#R189-eq-WR1), [WR2](index.html#R189-eq-WR2), [WR3](index.html#R189-eq-WR3), [WR4](index.html#R189-eq-WR4), [WR5](index.html#R189-eq-WR5), [WR6](index.html#R189-eq-WR6), [WR7](index.html#R189-eq-WR7), [WR8](index.html#R189-eq-WR8)

#### [R190](index.html#R190) · Fourier mass on algebraic curves

(FAC1)–(FAC8) Simultaneous small absolute Fourier mass on all curves of bounded algebraic degree without changing the fixed-budget worst test or dual limit. Two-axis conditional errors with both Haar marginals. Analytic maps and moment truncations keep the same parent gap and length.

[Proof pp. 606–609](bidisk-corona-working-proofs-2026-12-26.pdf#page=606) · [Original Markdown](proofs/notes/2026-12-26-fourier-mass-on-algebraic-curves.md) · Equations [FAC1](index.html#R190-eq-FAC1), [FAC2](index.html#R190-eq-FAC2), [FAC3](index.html#R190-eq-FAC3), [FAC4](index.html#R190-eq-FAC4), [FAC5](index.html#R190-eq-FAC5), [FAC6](index.html#R190-eq-FAC6), [FAC7](index.html#R190-eq-FAC7), [FAC8](index.html#R190-eq-FAC8)

#### [R191](index.html#R191) · Two stopped coordinates

(TSC1)–(TSC5) Under (19) in both directions and s≤1, the two stopped histories give one dual test and three moment conditions according to which labels are reached. Joint recovery of both earlier labels and conditional Poisson laws on mixed events.

[Proof pp. 610–612](bidisk-corona-working-proofs-2026-12-26.pdf#page=610) · [Original Markdown](proofs/notes/2026-12-26-two-stopped-coordinates.md) · Equations [TSC1](index.html#R191-eq-TSC1), [TSC2](index.html#R191-eq-TSC2), [TSC3](index.html#R191-eq-TSC3), [TSC4](index.html#R191-eq-TSC4), [TSC5](index.html#R191-eq-TSC5)

#### [R192](index.html#R192) · Interior tests on label rectangles

(ITR1)–(ITR7) Conditional passage from the physical test to both interior hits of each upper rectangle. Two row change bounds and independent product Poisson continuation with both marginals Haar.

[Proof pp. 613–615](bidisk-corona-working-proofs-2026-12-26.pdf#page=613) · [Original Markdown](proofs/notes/2026-12-26-interior-tests-on-label-rectangles.md) · Equations [ITR1](index.html#R192-eq-ITR1), [ITR2](index.html#R192-eq-ITR2), [ITR3](index.html#R192-eq-ITR3), [ITR4](index.html#R192-eq-ITR4), [ITR5](index.html#R192-eq-ITR5), [ITR6](index.html#R192-eq-ITR6), [ITR7](index.html#R192-eq-ITR7)

#### [R193](index.html#R193) · Restoring both conditional errors

(RCE1)–(RCE6) Unconditional simultaneous correction at the same parent from small uniform dual error to both conditional Lʳ errors, finite r, with total variation control and exact Haar marginals. Quantitative logarithmic rate.

[Proof pp. 616–618](bidisk-corona-working-proofs-2026-12-26.pdf#page=616) · [Original Markdown](proofs/notes/2026-12-26-restoring-both-conditional-errors.md) · Equations [RCE1](index.html#R193-eq-RCE1), [RCE2](index.html#R193-eq-RCE2), [RCE3](index.html#R193-eq-RCE3), [RCE4](index.html#R193-eq-RCE4), [RCE5](index.html#R193-eq-RCE5), [RCE6](index.html#R193-eq-RCE6)

#### [R194](index.html#R194) · Analytic moments and the stopped histories

(AMS1)–(AMS5) Conditional stability of both profiles, labels and earlier histories under convergence in the dual norm of the bidisk algebra for the same parent, including independent continuation after (RCE2).

[Proof pp. 619–620](bidisk-corona-working-proofs-2026-12-26.pdf#page=619) · [Original Markdown](proofs/notes/2026-12-26-analytic-moments-and-the-stopped-histories.md) · Equations [AMS1](index.html#R194-eq-AMS1), [AMS2](index.html#R194-eq-AMS2), [AMS3](index.html#R194-eq-AMS3), [AMS4](index.html#R194-eq-AMS4), [AMS5](index.html#R194-eq-AMS5)

#### [R195](index.html#R195) · Minimum adjoint error on label subspaces

(MAS1)–(MAS4) Two-axis relative norming at the exact parent inverse cost. Adjoint singular values stay within a factor 1+o(1) of the minimum on subspaces of growing dimension under s≤1.

[Proof pp. 621–622](bidisk-corona-working-proofs-2026-12-26.pdf#page=621) · [Original Markdown](proofs/notes/2026-12-26-minimum-adjoint-error-on-label-subspaces.md) · Equations [MAS1](index.html#R195-eq-MAS1), [MAS2](index.html#R195-eq-MAS2), [MAS3](index.html#R195-eq-MAS3), [MAS4](index.html#R195-eq-MAS4)

#### [R196](index.html#R196) · A second model in the analytic kernel

(AKM1)–(AKM9) In the analytic column kernel the anti-analytic direction matches the original analytic one uniformly at all centers, with the same physical labels up to the normalized inverse factor. Pointwise lifts depend on the center.

[Proof pp. 623–625](bidisk-corona-working-proofs-2026-12-26.pdf#page=623) · [Original Markdown](proofs/notes/2026-12-26-a-second-model-in-the-analytic-kernel.md) · Equations [AKM1](index.html#R196-eq-AKM1), [AKM2](index.html#R196-eq-AKM2), [AKM3](index.html#R196-eq-AKM3), [AKM4](index.html#R196-eq-AKM4), [AKM5](index.html#R196-eq-AKM5), [AKM6](index.html#R196-eq-AKM6), [AKM7](index.html#R196-eq-AKM7), [AKM8](index.html#R196-eq-AKM8), [AKM9](index.html#R196-eq-AKM9)

#### [R197](index.html#R197) · A single harmonic map into the analytic kernel

(HKT1)–(HKT7) At s≤1 under failure, one harmonic contraction intertwines the two models up to o(1) uniformly, with conditional transport to every later stopping point and a definite error for bounded predictable analytic choices.

[Proof pp. 626–628](bidisk-corona-working-proofs-2026-12-26.pdf#page=626) · [Original Markdown](proofs/notes/2026-12-26-harmonic-transport-into-the-kernel.md) · Equations [HKT1](index.html#R197-eq-HKT1), [HKT2](index.html#R197-eq-HKT2), [HKT3](index.html#R197-eq-HKT3), [HKT4](index.html#R197-eq-HKT4), [HKT5](index.html#R197-eq-HKT5), [HKT6](index.html#R197-eq-HKT6), [HKT7](index.html#R197-eq-HKT7)

#### [R198](index.html#R198) · A noncommuting complex with harmonic transport

(NCK1)–(NCK8) An analytic matrix complex realizes a near-minimum inverse, inner kernel, uniform pointwise bounds and anti-analytic transport. The two blocks have a definite commutator on the test vector. No scalar bidisk counterexample.

> **Editorial note.** The example uses noncommuting disk matrix blocks. It does not realize the scalar bidisk hypotheses.

[Proof pp. 629–632](bidisk-corona-working-proofs-2026-12-26.pdf#page=629) · [Original Markdown](proofs/notes/2026-12-26-a-noncommuting-kernel-complex.md) · Equations [NCK1](index.html#R198-eq-NCK1), [NCK2](index.html#R198-eq-NCK2), [NCK3](index.html#R198-eq-NCK3), [NCK4](index.html#R198-eq-NCK4), [NCK5](index.html#R198-eq-NCK5), [NCK6](index.html#R198-eq-NCK6), [NCK7](index.html#R198-eq-NCK7), [NCK8](index.html#R198-eq-NCK8)

#### [R199](index.html#R199) · Stability under analytic row perturbations

(SAP1)–(SAP6) Under failure, select parents stable against all analytic row perturbations with gap δ−o(1). First and second variations restrict the normalized inverse. Pair entries divide by F at cost O(log(1/λ)(1+log log(1/λ))²). Transfer of dual tests to both marginals Haar.

[Proof pp. 633–635](bidisk-corona-working-proofs-2026-12-26.pdf#page=633) · [Original Markdown](proofs/notes/2026-12-26-stability-under-analytic-row-perturbations.md) · Equations [SAP1](index.html#R199-eq-SAP1), [SAP2](index.html#R199-eq-SAP2), [SAP3](index.html#R199-eq-SAP3), [SAP4](index.html#R199-eq-SAP4), [SAP5](index.html#R199-eq-SAP5), [SAP6](index.html#R199-eq-SAP6)

#### [R200](index.html#R200) · Phase averaging the perturbed adjoint

(PAA1)–(PAA7) Uniform phase-averaged adjoint variation on every weighted analytic space. Large projections of the inverse require a second Koszul lifting cost comparable to the full cost. Finite chain with the terminal term retained.

[Proof pp. 636–637](bidisk-corona-working-proofs-2026-12-26.pdf#page=636) · [Original Markdown](proofs/notes/2026-12-26-phase-averaging-the-perturbed-adjoint.md) · Equations [PAA1](index.html#R200-eq-PAA1), [PAA2](index.html#R200-eq-PAA2), [PAA3](index.html#R200-eq-PAA3), [PAA4](index.html#R200-eq-PAA4), [PAA5](index.html#R200-eq-PAA5), [PAA6](index.html#R200-eq-PAA6), [PAA7](index.html#R200-eq-PAA7)

#### [R201](index.html#R201) · Joint tests for a row and its inverse

(JRI1)–(JRI7) A positive polynomial L¹ norming test with pointwise dual error arbitrarily close to λ for every algebra row. Joint pointwise errors for F and its normalized inverse on simultaneous regular laws under failure. Hilbert change with variation control.

[Proof pp. 638–640](bidisk-corona-working-proofs-2026-12-26.pdf#page=638) · [Original Markdown](proofs/notes/2026-12-26-joint-tests-for-a-row-and-its-inverse.md) · Equations [JRI1](index.html#R201-eq-JRI1), [JRI2](index.html#R201-eq-JRI2), [JRI3](index.html#R201-eq-JRI3), [JRI4](index.html#R201-eq-JRI4), [JRI5](index.html#R201-eq-JRI5), [JRI6](index.html#R201-eq-JRI6), [JRI7](index.html#R201-eq-JRI7)

<a id="group-10"></a>

### R202–R214 · Penalties and inexact moments

Finite-budget duality and sharp errors distinguish first-norm tolerance from quadratic tolerance. The Hankel example tests one auxiliary estimate.

Read with [G15](index.html#G15), [G16](index.html#G16), [G17](index.html#G17), [P04](index.html#P04).

#### [R202](index.html#R202) · First norm budgets and inexact moments

(FNM1)–(FNM9) At unchanged parent gap and length the limiting first norm budget and residual on (3) equal B_z². All finite residual powers and all budgets from first to uniform have an exact formula even with inexact moments. Uses 201 and a phase from the square of the wandering vector.

[Proof pp. 642–646](bidisk-corona-working-proofs-2026-12-26.pdf#page=642) · [Original Markdown](proofs/notes/2026-12-26-first-norm-budgets-and-inexact-moments.md) · Equations [FNM1](index.html#R202-eq-FNM1), [FNM2](index.html#R202-eq-FNM2), [FNM3](index.html#R202-eq-FNM3), [FNM4](index.html#R202-eq-FNM4), [FNM5](index.html#R202-eq-FNM5), [FNM6](index.html#R202-eq-FNM6), [FNM7](index.html#R202-eq-FNM7), [FNM8](index.html#R202-eq-FNM8), [FNM9](index.html#R202-eq-FNM9)

#### [R203](index.html#R203) · Exact quadratic penalties at a fixed budget

(EQP1)–(EQP8) Exact quadratic formula at each fixed budget, threshold for exact restricted division, and conversion of first norm to quadratic error with additive K/L on the square. An augmented row gives exactly equivalent extremal probabilities.

[Proof pp. 647–650](bidisk-corona-working-proofs-2026-12-26.pdf#page=647) · [Original Markdown](proofs/notes/2026-12-26-exact-penalties-at-a-fixed-budget.md) · Equations [EQP1](index.html#R203-eq-EQP1), [EQP2](index.html#R203-eq-EQP2), [EQP3](index.html#R203-eq-EQP3), [EQP4](index.html#R203-eq-EQP4), [EQP5](index.html#R203-eq-EQP5), [EQP6](index.html#R203-eq-EQP6), [EQP7](index.html#R203-eq-EQP7), [EQP8](index.html#R203-eq-EQP8)

#### [R204](index.html#R204) · Penalties for general ideals and the sharp projection bound

(PGI1)–(PGI7) Finite penalty theorem for every proper closed ideal. Two variations give an exact law, sharp projection bounds and a constant-vector formula with numerical matrix checks.

[Proof pp. 651–653](bidisk-corona-working-proofs-2026-12-26.pdf#page=651) · [Original Markdown](proofs/notes/2026-12-26-penalties-for-general-ideals.md) · Equations [PGI1](index.html#R204-eq-PGI1), [PGI2](index.html#R204-eq-PGI2), [PGI3](index.html#R204-eq-PGI3), [PGI4](index.html#R204-eq-PGI4), [PGI5](index.html#R204-eq-PGI5), [PGI6](index.html#R204-eq-PGI6), [PGI7](index.html#R204-eq-PGI7)

#### [R205](index.html#R205) · General ideals and a sharp power for moment errors

(SPE1)–(SPE3) The first norm power theorem extends to arbitrary ideals using the positive ratio of exact probabilities. Sharp exponent 1−(2/π)arcsin r in the disk constant for fixed moment error r.

[Proof pp. 654–656](bidisk-corona-working-proofs-2026-12-26.pdf#page=654) · [Original Markdown](proofs/notes/2026-12-26-sharp-power-for-moment-errors.md) · Equations [SPE1](index.html#R205-eq-SPE1), [SPE2](index.html#R205-eq-SPE2), [SPE3](index.html#R205-eq-SPE3)

#### [R206](index.html#R206) · Fast powers and the finite graph penalty

(FGP1)–(FGP8) Exact finite graph penalty for powers growing in both coordinates. A pointwise ball transform gives the weight. One-sided graph lower bound can be strict, with an explicit fixed-gap example. The unconstrained initial ideal gives a scalar formula.

[Proof pp. 657–660](bidisk-corona-working-proofs-2026-12-26.pdf#page=657) · [Original Markdown](proofs/notes/2026-12-26-fast-powers-and-the-finite-graph-penalty.md) · Equations [FGP1](index.html#R206-eq-FGP1), [FGP2](index.html#R206-eq-FGP2), [FGP3](index.html#R206-eq-FGP3), [FGP4](index.html#R206-eq-FGP4), [FGP5](index.html#R206-eq-FGP5), [FGP6](index.html#R206-eq-FGP6), [FGP7](index.html#R206-eq-FGP7), [FGP8](index.html#R206-eq-FGP8)

#### [R207](index.html#R207) · Inner scalar tests for the last gap

(IST1)–(IST6) Exact limiting coefficient criterion on finite Blaschke products of degree at most the last gap. Explicit first norm comparison, two-sided bilinear matrix tests, and simultaneous near reversal of the singular component.

[Proof pp. 661–664](bidisk-corona-working-proofs-2026-12-26.pdf#page=661) · [Original Markdown](proofs/notes/2026-12-26-inner-scalar-tests-for-the-last-gap.md) · Equations [IST1](index.html#R207-eq-IST1), [IST2](index.html#R207-eq-IST2), [IST3](index.html#R207-eq-IST3), [IST4](index.html#R207-eq-IST4), [IST5](index.html#R207-eq-IST5), [IST6](index.html#R207-eq-IST6)

#### [R208](index.html#R208) · A moving interior zero at the last gap

(MIZ1)–(MIZ4) Moving interior zero, full tail mass, exact limiting norm errors and uniform detection of the missing gap for this phase.

[Proof pp. 665–667](bidisk-corona-working-proofs-2026-12-26.pdf#page=665) · [Original Markdown](proofs/notes/2026-12-26-a-moving-interior-zero-at-the-last-gap.md) · Equations [MIZ1](index.html#R208-eq-MIZ1), [MIZ2](index.html#R208-eq-MIZ2), [MIZ3](index.html#R208-eq-MIZ3), [MIZ4](index.html#R208-eq-MIZ4)

#### [R209](index.html#R209) · Simultaneous tilts and operator bounds on frequency bands

(STH1)–(STH9) From pointwise error, separation simultaneously under normalized tilts at every scale and every pair of centers. Hankel operator estimates on whole bands and a logarithmic loss in the number of octaves.

[Proof pp. 668–670](bidisk-corona-working-proofs-2026-12-26.pdf#page=668) · [Original Markdown](proofs/notes/2026-12-26-simultaneous-tilts-and-hankel-bands.md) · Equations [STH1](index.html#R209-eq-STH1), [STH2](index.html#R209-eq-STH2), [STH3](index.html#R209-eq-STH3), [STH4](index.html#R209-eq-STH4), [STH5](index.html#R209-eq-STH5), [STH6](index.html#R209-eq-STH6), [STH7](index.html#R209-eq-STH7), [STH8](index.html#R209-eq-STH8), [STH9](index.html#R209-eq-STH9)

#### [R210](index.html#R210) · Sharpness of the Hankel band loss and a scalar test

(HBL1)–(HBL3) The band loss is sharp for symmetric matrix Hankel contractions with a fixed unit vector. The scalar comparison probabilities in 94 violate the new operator estimate.

> **Editorial note.** Sharpness is for the specified class of symmetric Hankel contractions.

[Proof pp. 671–672](bidisk-corona-working-proofs-2026-12-26.pdf#page=671) · [Original Markdown](proofs/notes/2026-12-26-sharpness-of-the-hankel-band-loss.md) · Equations [HBL1](index.html#R210-eq-HBL1), [HBL2](index.html#R210-eq-HBL2), [HBL3](index.html#R210-eq-HBL3)

#### [R211](index.html#R211) · Sharp rectangle bounds and projections for product ideals

(SRB1)–(SRB7) Domination of product moment laws by a sum of single laws with coefficient one. Sharp Poisson rectangle bound and all-center projection on normalized tilts of pointwise dual tests.

[Proof pp. 673–675](bidisk-corona-working-proofs-2026-12-26.pdf#page=673) · [Original Markdown](proofs/notes/2026-12-26-sharp-rectangle-bounds-for-product-ideals.md) · Equations [SRB1](index.html#R211-eq-SRB1), [SRB2](index.html#R211-eq-SRB2), [SRB3](index.html#R211-eq-SRB3), [SRB4](index.html#R211-eq-SRB4), [SRB5](index.html#R211-eq-SRB5), [SRB6](index.html#R211-eq-SRB6), [SRB7](index.html#R211-eq-SRB7)

#### [R212](index.html#R212) · The exact angle for inexact quadratic moments

(AQM1)–(AQM3) Exact finite-budget angle formula with inexact quadratic moments for arbitrary closed ideals. Control of the multiplier at each optimizer.

[Proof pp. 676–678](bidisk-corona-working-proofs-2026-12-26.pdf#page=676) · [Original Markdown](proofs/notes/2026-12-26-the-exact-angle-for-inexact-quadratic-moments.md) · Equations [AQM1](index.html#R212-eq-AQM1), [AQM2](index.html#R212-eq-AQM2), [AQM3](index.html#R212-eq-AQM3)

#### [R213](index.html#R213) · Quadratic moment tolerance on the semigroup

(QMS1)–(QMS6) Worst limiting residual at second norm moment tolerance r, also on (3). All finite residual powers, first to uniform budgets. The cases s<1, s=1 and s>1 give different answers for 0<r<1.

[Proof pp. 679–682](bidisk-corona-working-proofs-2026-12-26.pdf#page=679) · [Original Markdown](proofs/notes/2026-12-26-quadratic-moment-tolerance-on-the-semigroup.md) · Equations [QMS1](index.html#R213-eq-QMS1), [QMS2](index.html#R213-eq-QMS2), [QMS3](index.html#R213-eq-QMS3), [QMS4](index.html#R213-eq-QMS4), [QMS5](index.html#R213-eq-QMS5), [QMS6](index.html#R213-eq-QMS6)

#### [R214](index.html#R214) · Penalized angle and simultaneous exact inverses

(PAI1)–(PAI6) Penalty and exact simultaneous inverse costs for quadratic moment tolerance from one real-variable function. Exact asymptotic penalty profile and normalized inverse under s≤1 and failure. Numerical checks.

[Proof pp. 683–685](bidisk-corona-working-proofs-2026-12-26.pdf#page=683) · [Original Markdown](proofs/notes/2026-12-26-penalized-angle-and-simultaneous-exact-inverses.md) · Equations [PAI1](index.html#R214-eq-PAI1), [PAI2](index.html#R214-eq-PAI2), [PAI3](index.html#R214-eq-PAI3), [PAI4](index.html#R214-eq-PAI4), [PAI5](index.html#R214-eq-PAI5), [PAI6](index.html#R214-eq-PAI6)

<a id="group-11"></a>

### R215–R234 · All scales and normal actions

The two-center calculation leads to a comparison on all adaptive intervals. A one-sided bound on conditional squares leaves the total adjoint energy uncontrolled.

Read with [G24](index.html#G24), [G25](index.html#G25), [G26](index.html#G26), [G27](index.html#G27).

#### [R215](index.html#R215) · Sparse marginals and extraction at two moving centers

(SME1)–(SME5) Sparse marginals without an interval count from a delay, arbitrary Hilbert vectors and extraction of the opposite moment law on a small enlargement. No endpoint assumption.

[Proof pp. 687–689](bidisk-corona-working-proofs-2026-12-26.pdf#page=687) · [Original Markdown](proofs/notes/2026-12-26-sparse-marginals-and-two-center-extraction.md) · Equations [SME1](index.html#R215-eq-SME1), [SME2](index.html#R215-eq-SME2), [SME3](index.html#R215-eq-SME3), [SME4](index.html#R215-eq-SME4), [SME5](index.html#R215-eq-SME5)

#### [R216](index.html#R216) · Sector estimates for delayed marginals

(SEM1)–(SEM6) No additive error on tiny marginal sets with pointwise dual error. Centered estimates for Schur products under relative tilts, polynomial times an analytic exponential, and a sharp scalar example.

[Proof pp. 690–692](bidisk-corona-working-proofs-2026-12-26.pdf#page=690) · [Original Markdown](proofs/notes/2026-12-26-sector-estimates-for-delayed-marginals.md) · Equations [SEM1](index.html#R216-eq-SEM1), [SEM2](index.html#R216-eq-SEM2), [SEM3](index.html#R216-eq-SEM3), [SEM4](index.html#R216-eq-SEM4), [SEM5](index.html#R216-eq-SEM5), [SEM6](index.html#R216-eq-SEM6)

#### [R217](index.html#R217) · Local marginal estimates on arcs of variable length

(LMA1)–(LMA7) A common positive measure controls local marginal regularity on all variable arcs with a local row inverse, with a real analytic approximation and translation estimate.

[Proof pp. 693–695](bidisk-corona-working-proofs-2026-12-26.pdf#page=693) · [Original Markdown](proofs/notes/2026-12-26-local-marginals-on-arcs-of-variable-length.md) · Equations [LMA1](index.html#R217-eq-LMA1), [LMA2](index.html#R217-eq-LMA2), [LMA3](index.html#R217-eq-LMA3), [LMA4](index.html#R217-eq-LMA4), [LMA5](index.html#R217-eq-LMA5), [LMA6](index.html#R217-eq-LMA6), [LMA7](index.html#R217-eq-LMA7)

#### [R218](index.html#R218) · Domination by one exact moment law

(DEL1)–(DEL7) First norm moment error gives one exact law with a density ratio in every individually chosen subcritical exponent. Quadratic improvement, sharp critical set exponent, two-center rectangles, and retention of inverse cost.

[Proof pp. 696–699](bidisk-corona-working-proofs-2026-12-26.pdf#page=696) · [Original Markdown](proofs/notes/2026-12-26-domination-by-one-exact-moment-law.md) · Equations [DEL1](index.html#R218-eq-DEL1), [DEL2](index.html#R218-eq-DEL2), [DEL3](index.html#R218-eq-DEL3), [DEL4](index.html#R218-eq-DEL4), [DEL5](index.html#R218-eq-DEL5), [DEL6](index.html#R218-eq-DEL6), [DEL7](index.html#R218-eq-DEL7)

#### [R219](index.html#R219) · Simultaneous domination at both power cutoffs

(SDB1)–(SDB4) Weaker moment hypothesis from the cost on an ideal. Joint power cutoffs with one comparison probability. A graph rules out arbitrary passage from separate to joint first norm tolerances and quadratic improvement.

[Proof pp. 700–702](bidisk-corona-working-proofs-2026-12-26.pdf#page=700) · [Original Markdown](proofs/notes/2026-12-26-simultaneous-domination-at-both-power-cutoffs.md) · Equations [SDB1](index.html#R219-eq-SDB1), [SDB2](index.html#R219-eq-SDB2), [SDB3](index.html#R219-eq-SDB3), [SDB4](index.html#R219-eq-SDB4)

#### [R220](index.html#R220) · One law at the critical weak exponent

(CWE1)–(CWE6) One exact law gives the sharp weak exponent and all smaller exponents simultaneously. Linear upper deviations for growing p and retention of inverse cost in an L^q norm with q−1 of order d.

[Proof pp. 703–704](bidisk-corona-working-proofs-2026-12-26.pdf#page=703) · [Original Markdown](proofs/notes/2026-12-26-one-law-at-the-critical-weak-exponent.md) · Equations [CWE1](index.html#R220-eq-CWE1), [CWE2](index.html#R220-eq-CWE2), [CWE3](index.html#R220-eq-CWE3), [CWE4](index.html#R220-eq-CWE4), [CWE5](index.html#R220-eq-CWE5), [CWE6](index.html#R220-eq-CWE6)

#### [R221](index.html#R221) · Local comparison on arbitrary rectangles

(LCR1)–(LCR4) Local comparison on rectangles to a law with product-ideal moments. Fourier cancellation gives the critical weak exponent on all subsets, with a summable cost on a fixed grid.

[Proof pp. 705–706](bidisk-corona-working-proofs-2026-12-26.pdf#page=705) · [Original Markdown](proofs/notes/2026-12-26-local-comparison-on-arbitrary-rectangles.md) · Equations [LCR1](index.html#R221-eq-LCR1), [LCR2](index.html#R221-eq-LCR2), [LCR3](index.html#R221-eq-LCR3), [LCR4](index.html#R221-eq-LCR4)

#### [R222](index.html#R222) · Simultaneous local slice comparisons at all scales

(ALS1)–(ALS4) One integrable majorant controls the full strip comparison over arcs of arbitrary lengths, with critical set bound or an exceptional mass controlled by the local quadratic error including the conditional dual error of (19).

[Proof pp. 707–709](bidisk-corona-working-proofs-2026-12-26.pdf#page=707) · [Original Markdown](proofs/notes/2026-12-26-simultaneous-local-slice-comparisons-at-all-scales.md) · Equations [ALS1](index.html#R222-eq-ALS1), [ALS2](index.html#R222-eq-ALS2), [ALS3](index.html#R222-eq-ALS3), [ALS4](index.html#R222-eq-ALS4)

#### [R223](index.html#R223) · Adaptive pairs of stopped histories

(APH1)–(APH5) Adaptive stopped pairs with the choice of coordinate allowed to use both histories. Nested singular events and four tests away from the two moving thresholds.

[Proof pp. 710–712](bidisk-corona-working-proofs-2026-12-26.pdf#page=710) · [Original Markdown](proofs/notes/2026-12-26-adaptive-pairs-of-stopped-histories.md) · Equations [APH1](index.html#R223-eq-APH1), [APH2](index.html#R223-eq-APH2), [APH3](index.html#R223-eq-APH3), [APH4](index.html#R223-eq-APH4), [APH5](index.html#R223-eq-APH5)

#### [R224](index.html#R224) · One fixed subspace for all pairs of centers

(FSP1)–(FSP6) One fixed physical subspace under all pairs of Poisson weights, a joint analytic residual, exact energy telescoping, and a summed adjoint error independent of the number of observations. The mixed Laplacian can have either sign.

[Proof pp. 713–714](bidisk-corona-working-proofs-2026-12-26.pdf#page=713) · [Original Markdown](proofs/notes/2026-12-26-one-fixed-subspace-for-all-pairs-of-centers.md) · Equations [FSP1](index.html#R224-eq-FSP1), [FSP2](index.html#R224-eq-FSP2), [FSP3](index.html#R224-eq-FSP3), [FSP4](index.html#R224-eq-FSP4), [FSP5](index.html#R224-eq-FSP5), [FSP6](index.html#R224-eq-FSP6)

#### [R225](index.html#R225) · Energy comparison over all adaptive intervals

(EAI1)–(EAI3) At S_z≤1 a uniform all-interval lower bound compares the projected row and the projection of 1 on arbitrary finite adaptive chains. Snell envelopes remove the count of optional pairs. Includes finite Hardy and binary tree checks.

> **Editorial note.** The estimate holds simultaneously over the indicated adaptive intervals. Its direction leaves the upper bound on the total adjoint energy open.

[Proof pp. 715–717](bidisk-corona-working-proofs-2026-12-26.pdf#page=715) · [Original Markdown](proofs/notes/2026-12-26-energy-comparison-over-all-adaptive-intervals.md) · Equations [EAI1](index.html#R225-eq-EAI1), [EAI2](index.html#R225-eq-EAI2), [EAI3](index.html#R225-eq-EAI3)

#### [R226](index.html#R226) · Directional projections at two centers

(DPC1)–(DPC8) Exact cross-coordinate orthogonality and operator estimates for all matrix polynomials of degree n with error O(η log(n+1)) after a near-real slice multiplier.

[Proof pp. 718–719](bidisk-corona-working-proofs-2026-12-26.pdf#page=718) · [Original Markdown](proofs/notes/2026-12-26-directional-projections-at-two-centers.md) · Equations [DPC1](index.html#R226-eq-DPC1), [DPC2](index.html#R226-eq-DPC2), [DPC3](index.html#R226-eq-DPC3), [DPC4](index.html#R226-eq-DPC4), [DPC5](index.html#R226-eq-DPC5), [DPC6](index.html#R226-eq-DPC6), [DPC7](index.html#R226-eq-DPC7), [DPC8](index.html#R226-eq-DPC8)

#### [R227](index.html#R227) · Radial and dyadic projection levels

(RDP1)–(RDP7) Under (19) and S_z≤1 the radial and dyadic profiles give the same order at separated levels. Uniformity on later cells in total variation after one Poisson restart.

[Proof pp. 720–722](bidisk-corona-working-proofs-2026-12-26.pdf#page=720) · [Original Markdown](proofs/notes/2026-12-26-radial-and-dyadic-projection-levels.md) · Equations [RDP1](index.html#R227-eq-RDP1), [RDP2](index.html#R227-eq-RDP2), [RDP3](index.html#R227-eq-RDP3), [RDP4](index.html#R227-eq-RDP4), [RDP5](index.html#R227-eq-RDP5), [RDP6](index.html#R227-eq-RDP6), [RDP7](index.html#R227-eq-RDP7)

#### [R228](index.html#R228) · Dyadic rectangles before and after each label

(DRA1)–(DRA7) Conditional finite grids with exact marginal sums. The same parent is a dual test on each earlier partition and its means have a near gap on some later partitions. Uniform averaged sampling bound.

[Proof pp. 723–726](bidisk-corona-working-proofs-2026-12-26.pdf#page=723) · [Original Markdown](proofs/notes/2026-12-26-dyadic-rectangles-before-and-after-each-label.md) · Equations [DRA1](index.html#R228-eq-DRA1), [DRA2](index.html#R228-eq-DRA2), [DRA3](index.html#R228-eq-DRA3), [DRA4](index.html#R228-eq-DRA4), [DRA5](index.html#R228-eq-DRA5), [DRA6](index.html#R228-eq-DRA6), [DRA7](index.html#R228-eq-DRA7)

#### [R229](index.html#R229) · A norming phase and its analytic powers in operator norm

(NPO1)–(NPO5) Exact norming phase on the analytic closure for shifted pairs. Operator estimates for the powers and the induced derivation, with its action on the row entries. Failure assumption only.

[Proof pp. 727–728](bidisk-corona-working-proofs-2026-12-26.pdf#page=727) · [Original Markdown](proofs/notes/2026-12-26-the-phase-in-operator-norm.md) · Equations [NPO1](index.html#R229-eq-NPO1), [NPO2](index.html#R229-eq-NPO2), [NPO3](index.html#R229-eq-NPO3), [NPO4](index.html#R229-eq-NPO4), [NPO5](index.html#R229-eq-NPO5)

#### [R230](index.html#R230) · Vanishing cross terms for normal actions

(VC1)–(VC6) Under the non-strict endpoint, a larger invariant space forces mixed terms to vanish for disk actions. Applies to general rows and to all controlled powers of the scalar phase for pairs.

[Proof pp. 729–731](bidisk-corona-working-proofs-2026-12-26.pdf#page=729) · [Original Markdown](proofs/notes/2026-12-26-vanishing-cross-terms-for-normal-actions.md) · Equations [VC1](index.html#R230-eq-VC1), [VC2](index.html#R230-eq-VC2), [VC3](index.html#R230-eq-VC3), [VC4](index.html#R230-eq-VC4), [VC5](index.html#R230-eq-VC5), [VC6](index.html#R230-eq-VC6)

#### [R231](index.html#R231) · Moving monomial actions and delayed slices

(MDA1)–(MDA7) Dispersion above the first slot gives central normal disk actions and division with a delayed target. Applies under S_z≤1 to all moving monomials of automorphisms, including arbitrary exponents and disk contractions. Checked 300 finite examples of the graph, correction and Wold identities.

[Proof pp. 732–734](bidisk-corona-working-proofs-2026-12-26.pdf#page=732) · [Original Markdown](proofs/notes/2026-12-26-moving-monomial-actions-and-delayed-slices.md) · Equations [MDA1](index.html#R231-eq-MDA1), [MDA2](index.html#R231-eq-MDA2), [MDA3](index.html#R231-eq-MDA3), [MDA4](index.html#R231-eq-MDA4), [MDA5](index.html#R231-eq-MDA5), [MDA6](index.html#R231-eq-MDA6), [MDA7](index.html#R231-eq-MDA7)

#### [R232](index.html#R232) · Recursive inner tests and an exactness obstruction

(RIT1)–(RIT5) Character and normality criterion for delayed division with small absolute error. Fixed-depth iteration allowing unbounded degrees. Under failure shifted powers exclude an exact lift despite the all-scale test when S_z≤1.

[Proof pp. 735–736](bidisk-corona-working-proofs-2026-12-26.pdf#page=735) · [Original Markdown](proofs/notes/2026-12-26-recursive-inner-tests-and-an-exactness-obstruction.md) · Equations [RIT2](index.html#R232-eq-RIT2), [RIT4](index.html#R232-eq-RIT4), [RIT5](index.html#R232-eq-RIT5)

#### [R233](index.html#R233) · Exact division from a Carleson integral

(ECI1)–(ECI6) Exact lifts via a scalar Carleson integral. Under a uniform angular gap for transformed zeros, arbitrary multiplicities and fixed products, sublogarithmic bounds for positive delays. Under S_z≤1 every positive logarithmic exponent and near-unit last coefficient.

[Proof pp. 737–739](bidisk-corona-working-proofs-2026-12-26.pdf#page=737) · [Original Markdown](proofs/notes/2026-12-26-exact-division-from-a-carleson-integral.md) · Equations [ECI1](index.html#R233-eq-ECI1), [ECI2](index.html#R233-eq-ECI2), [ECI3](index.html#R233-eq-ECI3), [ECI4](index.html#R233-eq-ECI4), [ECI5](index.html#R233-eq-ECI5), [ECI6](index.html#R233-eq-ECI6)

#### [R234](index.html#R234) · Regular spectral bands of two disk inputs

(RSB1)–(RSB5) Normality passes to arbitrarily large diagonal selections. Interpolation retains the full input gap on every interior power band of either of two disk inputs. The remaining dispersed part can still carry a defect.

[Proof pp. 740–742](bidisk-corona-working-proofs-2026-12-26.pdf#page=740) · [Original Markdown](proofs/notes/2026-12-26-regular-spectral-bands-of-two-disk-inputs.md) · Equations [RSB1](index.html#R234-eq-RSB1), [RSB3](index.html#R234-eq-RSB3), [RSB4](index.html#R234-eq-RSB4), [RSB5](index.html#R234-eq-RSB5)

<a id="group-12"></a>

### R235–R241 · Conditional gain on crossing the coordinates

The strict improvement on the product estimate assumes a slice coefficient above one. The treatment of moving delays keeps their relative lengths under control.

Read with [G22](index.html#G22), [G23](index.html#G23).

#### [R235](index.html#R235) · A strict loss bound for crossing a graph

(CL1)–(CL10) At s>1, a quantitative strict improvement S_{zw}<s², also for up to D vertical slices crossed with one arbitrary graph. Excludes (JS1) in 58. Uses the one-variable finite-output matrix corona theorem on the actual wandering profile.

> **Editorial note.** This gain assumes the slice coefficient is greater than one. It rules out (JS1) in R058 in that regime.

[Proof pp. 744–746](bidisk-corona-working-proofs-2026-12-26.pdf#page=744) · [Original Markdown](proofs/notes/2026-12-26-strict-loss-bound-for-crossing-a-graph.md) · Equations [CL1](index.html#R235-eq-CL1), [CL2](index.html#R235-eq-CL2), [CL3](index.html#R235-eq-CL3), [CL4](index.html#R235-eq-CL4), [CL5](index.html#R235-eq-CL5), [CL6](index.html#R235-eq-CL6), [CL7](index.html#R235-eq-CL7), [CL8](index.html#R235-eq-CL8), [CL9](index.html#R235-eq-CL9), [CL10](index.html#R235-eq-CL10)

#### [R236](index.html#R236) · Strict loss for crossing several moving graphs

(CM1)–(CM10) Strict product bound for a bounded number of slices times any fixed number of arbitrary moving analytic graphs. Recentered Poisson estimates, angular localization and finite-dimensional disk corona.

[Proof pp. 747–750](bidisk-corona-working-proofs-2026-12-26.pdf#page=747) · [Original Markdown](proofs/notes/2026-12-26-strict-loss-for-crossing-several-moving-graphs.md) · Equations [CM1](index.html#R236-eq-CM1), [CM2](index.html#R236-eq-CM2), [CM3](index.html#R236-eq-CM3), [CM4](index.html#R236-eq-CM4), [CM5](index.html#R236-eq-CM5), [CM6](index.html#R236-eq-CM6), [CM7](index.html#R236-eq-CM7), [CM8](index.html#R236-eq-CM8), [CM9](index.html#R236-eq-CM9), [CM10](index.html#R236-eq-CM10)

#### [R237](index.html#R237) · A degree-independent gap after the budget limit

(DG1)–(DG11) Uniform gain below s² for the product coefficient of finite Blaschke factors in the two variables, supremum over degrees after taking each budget limit. Uses packets and just the scalar-output disk inverse.

> **Editorial note.** The supremum over degrees follows the budget limit. Check R240 separately for delays allowed to move before that limit.

[Proof pp. 751–755](bidisk-corona-working-proofs-2026-12-26.pdf#page=751) · [Original Markdown](proofs/notes/2026-12-26-a-degree-independent-gap-after-the-budget-limit.md) · Equations [DG1](index.html#R237-eq-DG1), [DG2](index.html#R237-eq-DG2), [DG3](index.html#R237-eq-DG3), [DG4](index.html#R237-eq-DG4), [DG5](index.html#R237-eq-DG5), [DG6](index.html#R237-eq-DG6), [DG7](index.html#R237-eq-DG7), [DG8](index.html#R237-eq-DG8), [DG9](index.html#R237-eq-DG9), [DG10](index.html#R237-eq-DG10), [DG11](index.html#R237-eq-DG11)

#### [R238](index.html#R238) · A common product for moving graph values

(GP1)–(GP7) Degree-independent strict product loss for a Blaschke product in one coordinate crossed with any fixed count of arbitrary moving graphs in the other. Common product through all graph values and a squared comparison with the two disk factors.

[Proof pp. 756–758](bidisk-corona-working-proofs-2026-12-26.pdf#page=756) · [Original Markdown](proofs/notes/2026-12-26-a-common-product-for-moving-graph-values.md) · Equations [GP1](index.html#R238-eq-GP1), [GP2](index.html#R238-eq-GP2), [GP3](index.html#R238-eq-GP3), [GP4](index.html#R238-eq-GP4), [GP5](index.html#R238-eq-GP5), [GP6](index.html#R238-eq-GP6), [GP7](index.html#R238-eq-GP7)

#### [R239](index.html#R239) · Moving graphs reduced to disk products

(MPG1)–(MPG6) Exact equality at fixed D between the supremum over graph counts and the supremum over degrees of the opposite Blaschke product. A polynomial with two prescribed values gives a finite-budget gluing estimate.

[Proof pp. 759–760](bidisk-corona-working-proofs-2026-12-26.pdf#page=759) · [Original Markdown](proofs/notes/2026-12-26-moving-graphs-reduced-to-disk-products.md) · Equations [MPG1](index.html#R239-eq-MPG1), [MPG2](index.html#R239-eq-MPG2), [MPG3](index.html#R239-eq-MPG3), [MPG4](index.html#R239-eq-MPG4), [MPG5](index.html#R239-eq-MPG5), [MPG6](index.html#R239-eq-MPG6)

#### [R240](index.html#R240) · Strict gain for two moving delays

(MDG1)–(MDG8) Strict gain below s² at s>1 with arbitrary moving added powers D≤C(n+1), B≤C(k+1) for target z^n w^k. Continuous Fejér packets and physical Bernstein derivative. One exact algebra budget for each C and tolerance.

> **Editorial note.** At equality the coefficient available here is one. The strict gain above one does not rule out equality under failure.

[Proof pp. 761–763](bidisk-corona-working-proofs-2026-12-26.pdf#page=761) · [Original Markdown](proofs/notes/2026-12-26-strict-gain-for-two-moving-delays.md) · Equations [MDG1](index.html#R240-eq-MDG1), [MDG2](index.html#R240-eq-MDG2), [MDG3](index.html#R240-eq-MDG3), [MDG4](index.html#R240-eq-MDG4), [MDG5](index.html#R240-eq-MDG5), [MDG6](index.html#R240-eq-MDG6), [MDG7](index.html#R240-eq-MDG7), [MDG8](index.html#R240-eq-MDG8)

#### [R241](index.html#R241) · Graph products in both orientations

(BOG1)–(BOG7) Arbitrary fixed counts of graph factors in both orientations have a common strict improvement over s² when s>1. Includes repetitions and overlapping graphs. Same bound on products of substitution idempotents.

[Proof pp. 764–766](bidisk-corona-working-proofs-2026-12-26.pdf#page=764) · [Original Markdown](proofs/notes/2026-12-26-graph-products-in-both-orientations.md) · Equations [BOG1](index.html#R241-eq-BOG1), [BOG2](index.html#R241-eq-BOG2), [BOG3](index.html#R241-eq-BOG3), [BOG4](index.html#R241-eq-BOG4), [BOG5](index.html#R241-eq-BOG5), [BOG6](index.html#R241-eq-BOG6), [BOG7](index.html#R241-eq-BOG7)

<a id="group-13"></a>

### R242–R250 · Targets, mixed frequencies and one band

A target with two terms can carry the full weighted test. One relative Schur band gives a positive estimate, and the paraproduct example limits one method of extension.

Read with [G08](index.html#G08), [G09](index.html#G09), [G28](index.html#G28).

#### [R242](index.html#R242) · Two independent Poisson parameters

(TP1)–(TP5) Entropy splitting as independent Poisson parameters. Frequency restrictions for analytic tests and a uniform small exceptional set of phases at the endpoint.

[Proof pp. 768–769](bidisk-corona-working-proofs-2026-12-26.pdf#page=768) · [Original Markdown](proofs/notes/2026-12-26-two-independent-poisson-parameters.md) · Equations [TP1](index.html#R242-eq-TP1), [TP2](index.html#R242-eq-TP2), [TP3](index.html#R242-eq-TP3), [TP4](index.html#R242-eq-TP4), [TP5](index.html#R242-eq-TP5)

#### [R243](index.html#R243) · A Laplace test and its loss at all scales

(LT1)–(LT6) Analytic multiplier test via unweighted bidisk H². A Laplace family can lose all projected energy even on real parts of polynomials of zw alone, for which the optimized test is exact.

[Proof pp. 770–772](bidisk-corona-working-proofs-2026-12-26.pdf#page=770) · [Original Markdown](proofs/notes/2026-12-26-a-laplace-test-and-its-loss-at-all-scales.md) · Equations [LT1](index.html#R243-eq-LT1), [LT2](index.html#R243-eq-LT2), [LT3](index.html#R243-eq-LT3), [LT4](index.html#R243-eq-LT4), [LT5](index.html#R243-eq-LT5), [LT6](index.html#R243-eq-LT6)

#### [R244](index.html#R244) · Rigidity and two dual problems for the multiplier test

(RD1)–(RD5) Exact operator and entropy duals for the multiplier test and the scalar majorant. Full recovery iff log q has no mixed Fourier terms. An explicit analytic real part loses over 1/18000.

[Proof pp. 773–775](bidisk-corona-working-proofs-2026-12-26.pdf#page=773) · [Original Markdown](proofs/notes/2026-12-26-rigidity-and-two-duals-for-the-multiplier-test.md) · Equations [RD1](index.html#R244-eq-RD1), [RD2](index.html#R244-eq-RD2), [RD3](index.html#R244-eq-RD3), [RD4](index.html#R244-eq-RD4), [RD5](index.html#R244-eq-RD5)

#### [R245](index.html#R245) · A dyadic polynomial transfer for concentrated weights

(DP1)–(DP8) A dyadic identity converts vD analytic and a relative denominator estimate to exact Hilbert division for Q. Includes concentrated positive real parts with one relative degree budget, and all inputs after adding Haar.

[Proof pp. 776–778](bidisk-corona-working-proofs-2026-12-26.pdf#page=776) · [Original Markdown](proofs/notes/2026-12-26-a-dyadic-polynomial-transfer-for-concentrated-weights.md) · Equations [DP1](index.html#R245-eq-DP1), [DP2](index.html#R245-eq-DP2), [DP3](index.html#R245-eq-DP3), [DP4](index.html#R245-eq-DP4), [DP5](index.html#R245-eq-DP5), [DP6](index.html#R245-eq-DP6), [DP7](index.html#R245-eq-DP7), [DP8](index.html#R245-eq-DP8)

#### [R246](index.html#R246) · Two terms at the critical input scale

(CT1)–(CT4) Two terms at the critical square-root scale on the same real-part laws of relative degree two recover arbitrary finite-budget tests uniformly. A two-sided multiplier comparison is impossible.

> **Editorial note.** The two-term right side is crucial. The estimate for the constant right side in R245 has a different scope.

[Proof pp. 779–781](bidisk-corona-working-proofs-2026-12-26.pdf#page=779) · [Original Markdown](proofs/notes/2026-12-26-two-terms-at-the-critical-input-scale.md) · Equations [CT1](index.html#R246-eq-CT1), [CT2](index.html#R246-eq-CT2), [CT3](index.html#R246-eq-CT3), [CT4](index.html#R246-eq-CT4)

#### [R247](index.html#R247) · A positive factor and a moving polynomial remainder

(PF1)–(PF8) A polynomial commutator bound, block Hardy estimate, and outer-root formula for the monic remainder with cost independent of absolute degree.

[Proof pp. 782–785](bidisk-corona-working-proofs-2026-12-26.pdf#page=782) · [Original Markdown](proofs/notes/2026-12-26-a-positive-factor-and-a-moving-polynomial-remainder.md) · Equations [PF1](index.html#R247-eq-PF1), [PF2](index.html#R247-eq-PF2), [PF3](index.html#R247-eq-PF3), [PF4](index.html#R247-eq-PF4), [PF5](index.html#R247-eq-PF5), [PF6](index.html#R247-eq-PF6), [PF7](index.html#R247-eq-PF7), [PF8](index.html#R247-eq-PF8)

#### [R248](index.html#R248) · Mixed Schur polynomials in one frequency band

(MB1)–(MB5) Uniform quadratic approximation in Haar and a mixed conditional Schur law supported in a band [s,D] at fixed D/s. No common divisor, number of exponents or peak-height bound.

[Proof pp. 786–789](bidisk-corona-working-proofs-2026-12-26.pdf#page=786) · [Original Markdown](proofs/notes/2026-12-26-mixed-schur-polynomials-in-one-frequency-band.md) · Equations [MB1](index.html#R248-eq-MB1), [MB2](index.html#R248-eq-MB2), [MB3](index.html#R248-eq-MB3), [MB4](index.html#R248-eq-MB4), [MB5](index.html#R248-eq-MB5)

#### [R249](index.html#R249) · Singular bands and direct semigroup sampling

(SB1)–(SB6) Closed Schur ball with singular conditional laws. Direct curve sampling and a family escaping the uniform tail bound.

[Proof pp. 790–792](bidisk-corona-working-proofs-2026-12-26.pdf#page=790) · [Original Markdown](proofs/notes/2026-12-26-singular-bands-and-direct-semigroup-sampling.md) · Equations [SB1](index.html#R249-eq-SB1), [SB2](index.html#R249-eq-SB2), [SB3](index.html#R249-eq-SB3), [SB4](index.html#R249-eq-SB4), [SB5](index.html#R249-eq-SB5), [SB6](index.html#R249-eq-SB6)

#### [R250](index.html#R250) · Necessity of bandwidth for the paraproduct

(NO1) The auxiliary paraproduct can grow at least as the fourth root of the bandwidth ratio, already on a mixed monomial symbol. No counterexample to corona.

> **Editorial note.** Growth is for the designated paraproduct. It limits that method, with no negative conclusion about general division.

[Proof p. 793](bidisk-corona-working-proofs-2026-12-26.pdf#page=793) · [Original Markdown](proofs/notes/2026-12-26-necessity-of-bandwidth-for-the-paraproduct.md) · Equations [NO1](index.html#R250-eq-NO1)

<a id="group-14"></a>

### R251–R259 · Mixtures and ambient bounds

Separated scales, a polynomial budget for conditional points, all dyadic atomic scales, product probabilities and a fixed list of Poisson widths. The last estimate depends on the list length.

Read with [G09](index.html#G09), [G10](index.html#G10), [G11](index.html#G11), [G12](index.html#G12), [G13](index.html#G13), [G14](index.html#G14).

#### [R251](index.html#R251) · Summing separated conditional corrections

(SC1)–(SC9) Simultaneous analytic correction on unboundedly many separated laws. General local row approximation and local mass hypotheses. Uniform ambient bound.

[Proof pp. 795–797](bidisk-corona-working-proofs-2026-12-26.pdf#page=795) · [Original Markdown](proofs/notes/2026-12-26-summing-separated-conditional-corrections.md) · Equations [SC1](index.html#R251-eq-SC1), [SC2](index.html#R251-eq-SC2), [SC3](index.html#R251-eq-SC3), [SC4](index.html#R251-eq-SC4), [SC5](index.html#R251-eq-SC5), [SC6](index.html#R251-eq-SC6), [SC7](index.html#R251-eq-SC7), [SC8](index.html#R251-eq-SC8), [SC9](index.html#R251-eq-SC9)

#### [R252](index.html#R252) · Fixed ratios for many conditional laws

(FR1)–(FR4) The separation ratio can be chosen independently of all the weights. Rational level sets and a dyadic summation control two different errors.

[Proof pp. 798–799](bidisk-corona-working-proofs-2026-12-26.pdf#page=798) · [Original Markdown](proofs/notes/2026-12-26-fixed-ratios-for-many-conditional-laws.md) · Equations [FR1](index.html#R252-eq-FR1), [FR2](index.html#R252-eq-FR2), [FR3](index.html#R252-eq-FR3), [FR4](index.html#R252-eq-FR4)

#### [R253](index.html#R253) · Multiple widths in the separated sampling estimate

(MW1)–(MW4), (MW5)–(MW6) Sampling for arbitrary widths on separated moment laws, via bounded individual corrections and a choice of density thresholds.

[Proof pp. 800–802](bidisk-corona-working-proofs-2026-12-26.pdf#page=800) · [Original Markdown](proofs/notes/2026-12-26-multiple-widths-in-the-separated-sampling-estimate.md) · Equations [MW1](index.html#R253-eq-MW1), [MW2](index.html#R253-eq-MW2), [MW3](index.html#R253-eq-MW3), [MW4](index.html#R253-eq-MW4), [MW5](index.html#R253-eq-MW5), [MW6](index.html#R253-eq-MW6)

#### [R254](index.html#R254) · Vanishing overlap with boundedly many bands

(VO1)–(VO3) A solved family with vanishing overlap with every fixed finite sum of (SB3) majorants. Mass above each fixed threshold in (10) tends to one.

> **Editorial note.** This example escapes the specified band covers and the uniform tail but still admits the weighted estimate.

[Proof pp. 803–804](bidisk-corona-working-proofs-2026-12-26.pdf#page=803) · [Original Markdown](proofs/notes/2026-12-26-vanishing-overlap-with-boundedly-many-bands.md) · Equations [VO1](index.html#R254-eq-VO1), [VO2](index.html#R254-eq-VO2), [VO3](index.html#R254-eq-VO3)

#### [R255](index.html#R255) · A polynomial budget for conditional points

(PB1)–(PB8) Ambient budget C [d log(e d/ε) / ε]² for d conditional points. A maximum over all scaled minors controls the loss at changes of rank, with a quantitative mass tail.

[Proof pp. 805–808](bidisk-corona-working-proofs-2026-12-26.pdf#page=805) · [Original Markdown](proofs/notes/2026-12-26-a-polynomial-budget-for-conditional-points.md) · Equations [PB1](index.html#R255-eq-PB1), [PB2](index.html#R255-eq-PB2), [PB3](index.html#R255-eq-PB3), [PB4](index.html#R255-eq-PB4), [PB5](index.html#R255-eq-PB5), [PB6](index.html#R255-eq-PB6), [PB7](index.html#R255-eq-PB7), [PB8](index.html#R255-eq-PB8)

#### [R256](index.html#R256) · All dyadic scales of conditional atoms

(DA1)–(DA8) Uniform ambient estimate on conditional atomic laws at every dyadic scale, arbitrary weights. Polynomial patch costs absorb interactions with earlier masks.

> **Editorial note.** The count per cell and the moment conditions on each atomic law remain essential hypotheses of the statement.

[Proof pp. 809–811](bidisk-corona-working-proofs-2026-12-26.pdf#page=809) · [Original Markdown](proofs/notes/2026-12-26-all-dyadic-scales-of-conditional-atoms.md) · Equations [DA1](index.html#R256-eq-DA1), [DA2](index.html#R256-eq-DA2), [DA3](index.html#R256-eq-DA3), [DA4](index.html#R256-eq-DA4), [DA5](index.html#R256-eq-DA5), [DA6](index.html#R256-eq-DA6), [DA7](index.html#R256-eq-DA7), [DA8](index.html#R256-eq-DA8)

#### [R257](index.html#R257) · Ambient approximation for product probabilities

(AP1)–(AP7) Simultaneous uniform-in-z approximation against one prescribed second-coordinate law, arbitrary product probabilities and bounded residual. Both orientations can be required together.

> **Editorial note.** The column may depend on the prescribed probability in the second coordinate. Uniformity is over all first coordinates.

[Proof pp. 812–814](bidisk-corona-working-proofs-2026-12-26.pdf#page=812) · [Original Markdown](proofs/notes/2026-12-26-ambient-approximation-for-product-probabilities.md) · Equations [AP1](index.html#R257-eq-AP1), [AP2](index.html#R257-eq-AP2), [AP3](index.html#R257-eq-AP3), [AP4](index.html#R257-eq-AP4), [AP5](index.html#R257-eq-AP5), [AP6](index.html#R257-eq-AP6), [AP7](index.html#R257-eq-AP7)

#### [R258](index.html#R258) · Uniform local errors for a delayed target

(UL1)–(UL3) Uniformly small local mean squares at all angular centers for a delayed target, with an ambient bound and one correction preserving exact frozen inverses.

[Proof p. 815](bidisk-corona-working-proofs-2026-12-26.pdf#page=815) · [Original Markdown](proofs/notes/2026-12-26-uniform-local-errors-for-a-delayed-target.md) · Equations [UL1](index.html#R258-eq-UL1), [UL2](index.html#R258-eq-UL2), [UL3](index.html#R258-eq-UL3)

#### [R259](index.html#R259) · A fixed list of conditional Poisson widths

(CW1)–(CW2) Ambient estimate with boundedly many moving conditional points or Poisson probabilities whose widths come from a fixed-length list, with arbitrary ratios. Final investigation before the pause.

> **Editorial note.** The budget depends on both list bounds. The argument gives no estimate uniform in the number of different widths. Research was paused here.

[Proof pp. 816–818](bidisk-corona-working-proofs-2026-12-26.pdf#page=816) · [Original Markdown](proofs/notes/2026-12-26-a-fixed-list-of-conditional-poisson-widths.md) · Equations [CW1](index.html#R259-eq-CW1), [CW2](index.html#R259-eq-CW2)

## Earlier papers

[December 24 reader](output/pdf/bidisk-corona-2026-12-24/index.html) · [Full earlier proof map](output/pdf/bidisk-corona-2026-12-24/proof-map.md) · [1,804-page collection](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf)

### [A001](index.html#A001) · What analytic disks can see in the bidisk corona problem

**Limitation**. A three-entry example separates testing on individual analytic disks from the bidisk inverse cost. The lower bound of the data varies with the example.

[PDF, 13 pages](output/pdf/bidisk-corona-2026-12-24/notes/001-analytic-disk-tests.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/001-analytic-disk-tests.tex) · [Collected pp. 25–37](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=25)

### [A002](index.html#A002) · Analytic extension from a random staircase

**Estimate**. Extends compatible data on downward-closed random sets of pairs of depths. Tracks which analytic conditions survive a change of history.

[PDF, 22 pages](output/pdf/bidisk-corona-2026-12-24/notes/002-analytic-staircase-extension.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/002-analytic-staircase-extension.tex) · [Collected pp. 38–59](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=38)

### [A003](index.html#A003) · The bidisk corona problem on a hyperbolic strip

**Special case**. Solves the problem for rows whose nonconstant Taylor indices satisfy R ≤ kl ≤ BR, with a bound independent of R.

[PDF, 33 pages](output/pdf/bidisk-corona-2026-12-24/notes/003-bidisk-hyperbolic-strip.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/003-bidisk-hyperbolic-strip.tex) · [Collected pp. 60–92](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=60)

### [A004](index.html#A004) · Moment bounds on the bidisk for all finite corona rows

**Estimate**. Bounds analytic moments of a probability detecting the division cost of a polynomial row, including under changes of variables.

[PDF, 10 pages](output/pdf/bidisk-corona-2026-12-24/notes/004-bidisk-moment-bounds.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/004-bidisk-moment-bounds.tex) · [Collected pp. 93–102](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=93)

### [A005](index.html#A005) · Approximate squares and cubes in the bidisk corona problem

**Criterion**. Relates the two-generator problem to a quantitative modulus for approximating a function from its square and cube. The required general modulus is open.

[PDF, 20 pages](output/pdf/bidisk-corona-2026-12-24/notes/005-bidisk-squares-and-cubes.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/005-bidisk-squares-and-cubes.tex) · [Collected pp. 103–122](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=103)

### [A006](index.html#A006) · A singular generator in the bidisk corona problem

**Reduction**. The long working note. Sections 1–7 give the singular-generator reduction and idempotent. Sections 31–37 treat constrained Taylor coefficients. Use the outline for later routes.

[PDF, 164 pages](output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex) · [Collected pp. 123–286](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=123)

### [A007](index.html#A007) · Commuting inner operators with pointwise commuting inverses

**Limitation**. Tests the passage from pointwise commuting inverses of inner operators to analytic solutions. The example uses a larger operator class.

[PDF, 8 pages](output/pdf/bidisk-corona-2026-12-24/notes/007-commuting-inner-operators.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/007-commuting-inner-operators.tex) · [Collected pp. 287–294](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=287)

### [A008](index.html#A008) · Uniform corona estimates for structured data on the polydisk and ball

**Reduction**. Theorem D in section 7 classifies fixed disk factors in the product variable. Its rescaling gives the route to the singular exponential used in 087 and 098.

[PDF, 18 pages](output/pdf/bidisk-corona-2026-12-24/notes/008-corona-estimates.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/008-corona-estimates.tex) · [Collected pp. 295–312](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=295)

### [A009](index.html#A009) · Propagation of bidisk corona estimates in parameter spaces

**Criterion**. Studies how solvability propagates in holomorphic parameter families. Separates the scalar quotient argument for pairs from higher exterior degrees.

[PDF, 12 pages](output/pdf/bidisk-corona-2026-12-24/notes/009-corona-parameter-families.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/009-corona-parameter-families.tex) · [Collected pp. 313–324](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=313)

### [A010](index.html#A010) · Bounded approximate identities in bidisk corona quotients

**Estimate**. Constructs bounded approximate identities for ideals generated by one-coordinate functions in the corona quotient.

[PDF, 24 pages](output/pdf/bidisk-corona-2026-12-24/notes/010-corona-quotient-ideals.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/010-corona-quotient-ideals.tex) · [Collected pp. 325–348](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=325)

### [A011](index.html#A011) · The dimension of a nearly singular bidisk corona test

**Reduction**. Gives dimension bounds for small singular values and the finite interpolation route to the full theorem. Compare 083 and 085.

[PDF, 16 pages](output/pdf/bidisk-corona-2026-12-24/notes/011-corona-test-dimension.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/011-corona-test-dimension.tex) · [Collected pp. 349–364](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=349)

### [A012](index.html#A012) · Two directional estimates on a family of rectangles

**Limitation**. Tests a proposed rule assigning a mixed increment to a coordinate on a family of oppositely nested grids.

[PDF, 15 pages](output/pdf/bidisk-corona-2026-12-24/notes/012-directional-splitting.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/012-directional-splitting.tex) · [Collected pp. 365–379](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=365)

### [A013](index.html#A013) · Finite commuting inner matrices and the bidisk corona test

**Limitation**. Finite rational inner matrices separate pointwise commuting solutions from uniformly bounded analytic choices. Compare 042 and 043.

[PDF, 12 pages](output/pdf/bidisk-corona-2026-12-24/notes/013-finite-commuting-matrices.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/013-finite-commuting-matrices.tex) · [Collected pp. 380–391](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=380)

### [A014](index.html#A014) · Frequency windows and the bidisk corona problem

**Special case**. Controls separated frequency rectangles under summability and width conditions. Compare 024 and 033.

[PDF, 13 pages](output/pdf/bidisk-corona-2026-12-24/notes/014-frequency-windows.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/014-frequency-windows.tex) · [Collected pp. 392–404](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=392)

### [A015](index.html#A015) · A holomorphic function measuring boundary distance

**Special case**. Gives division estimates when a holomorphic function with positive real part measures boundary distance on specified bands.

[PDF, 20 pages](output/pdf/bidisk-corona-2026-12-24/notes/015-holomorphic-boundary-distance.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/015-holomorphic-boundary-distance.tex) · [Collected pp. 405–424](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=405)

### [A016](index.html#A016) · Holomorphic selection on disks and the bidisk

**Limitation**. Examines analytic selections with prescribed values on disks and the additional requirement for a single global selection.

[PDF, 14 pages](output/pdf/bidisk-corona-2026-12-24/notes/016-holomorphic-selection.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/016-holomorphic-selection.tex) · [Collected pp. 425–438](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=425)

### [A017](index.html#A017) · Analytic interpolation on a hyperbolic strip

**Estimate**. Builds an interpolant modulo higher hyperbolic frequencies with a bounded sum. Supplies technical material for strip estimates.

[PDF, 16 pages](output/pdf/bidisk-corona-2026-12-24/notes/017-hyperbolic-interpolation.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/017-hyperbolic-interpolation.tex) · [Collected pp. 439–454](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=439)

### [A018](index.html#A018) · Interpolation at incomparable rectangles

**Estimate**. Interpolates mixed increments at incomparable depth pairs in the two-list model, with quantitative size assumptions.

[PDF, 10 pages](output/pdf/bidisk-corona-2026-12-24/notes/018-incomparable-rectangles.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/018-incomparable-rectangles.tex) · [Collected pp. 455–464](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=455)

### [A019](index.html#A019) · Inner functions and the bidisk corona problem

**Reduction**. Reduces the general test to special inner rows. Includes rational inner approximations that retain prescribed initial coefficients.

[PDF, 16 pages](output/pdf/bidisk-corona-2026-12-24/notes/019-inner-corona-tests.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/019-inner-corona-tests.tex) · [Collected pp. 465–480](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=465)

### [A020](index.html#A020) · The cost of changing local solutions on the bidisk

**Estimate**. Controls the cost of changing local solutions. For one free entry and a finite span of the other slices it gives a sublinear power of the span dimension.

[PDF, 23 pages](output/pdf/bidisk-corona-2026-12-24/notes/020-local-corona-solutions.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/020-local-corona-solutions.tex) · [Collected pp. 481–503](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=481)

### [A021](index.html#A021) · Uniform matrix inverses on branched covers

**Estimate**. Constructs bounded matrix solutions after substitution on branched cyclic covers. Commuting with the substituted shift is an additional restriction.

[PDF, 16 pages](output/pdf/bidisk-corona-2026-12-24/notes/021-matrix-inverses-on-branched-covers.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/021-matrix-inverses-on-branched-covers.tex) · [Collected pp. 504–519](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=504)

### [A022](index.html#A022) · Polynomial relations in the matrix test for the bidisk

**Special case**. Gives sufficient algebraic relations for analytic inverse coefficients in the commuting matrix setting.

[PDF, 11 pages](output/pdf/bidisk-corona-2026-12-24/notes/022-matrix-polynomial-relations.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/022-matrix-polynomial-relations.tex) · [Collected pp. 520–530](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=520)

### [A023](index.html#A023) · One atomic singular inner function in the bidisk corona problem

**Reduction**. Encodes the full row problem using a single exponential plus small entire perturbations in a half-plane variable.

[PDF, 19 pages](output/pdf/bidisk-corona-2026-12-24/notes/023-one-atomic-inner-function.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/023-one-atomic-inner-function.tex) · [Collected pp. 531–549](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=531)

### [A024](index.html#A024) · Oppositely ordered frequency blocks in the bidisk corona problem

**Special case**. Treats blocks whose first and second frequencies move in opposite orders. Check the stated widths and separation before applying it.

[PDF, 22 pages](output/pdf/bidisk-corona-2026-12-24/notes/024-opposite-frequency-blocks.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/024-opposite-frequency-blocks.tex) · [Collected pp. 550–571](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=550)

### [A025](index.html#A025) · An obstruction for the pointwise inverse in the bidisk matrix test

**Limitation**. A derivative estimate on the pointwise matrix inverse fails even for a row with a constant inverse column.

[PDF, 6 pages](output/pdf/bidisk-corona-2026-12-24/notes/025-pointwise-matrix-inverse.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/025-pointwise-matrix-inverse.tex) · [Collected pp. 572–577](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=572)

### [A026](index.html#A026) · Solving on a positive fraction of the first tree

**Reduction**. Reduces full solvability to a positive-probability stopping condition in two lists or to a scalar denominator condition.

[PDF, 23 pages](output/pdf/bidisk-corona-2026-12-24/notes/026-positive-fraction-test.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/026-positive-fraction-test.tex) · [Collected pp. 578–600](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=578)

### [A027](index.html#A027) · Powers and measures in the bidisk corona problem

**Necessary condition**. Extracts restrictions on powers, moments and marginal concentration from hypothetical failure for pairs.

[PDF, 14 pages](output/pdf/bidisk-corona-2026-12-24/notes/027-powers-and-measures.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/027-powers-and-measures.tex) · [Collected pp. 601–614](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=601)

### [A028](index.html#A028) · Powers and projections for a bidisk extremal measure

**Necessary condition**. Relates projections onto powers of two inner functions in an extremal measure to approximately nested sets and controls doubling.

[PDF, 16 pages](output/pdf/bidisk-corona-2026-12-24/notes/028-powers-and-projections.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/028-powers-and-projections.tex) · [Collected pp. 615–630](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=615)

### [A029](index.html#A029) · Rotation bounds for the bidisk corona problem

**Estimate**. Studies rotations and substitutions in the disk model with missing Taylor coefficients. Tracks the effect of degree and angular concentration.

[PDF, 13 pages](output/pdf/bidisk-corona-2026-12-24/notes/029-rotation-bounds.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/029-rotation-bounds.tex) · [Collected pp. 631–643](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=631)

### [A030](index.html#A030) · Scalar corona equations on cyclic covers

**Estimate**. Gives a logarithmic cost for a shifted equation on a cyclic cover. The power of the logarithm is improved in 037.

[PDF, 13 pages](output/pdf/bidisk-corona-2026-12-24/notes/030-scalar-corona-on-cyclic-covers.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/030-scalar-corona-on-cyclic-covers.tex) · [Collected pp. 644–656](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=644)

### [A031](index.html#A031) · Sharp interpolation tests for the bidisk corona problem

**Criterion**. Tests the exact interpolation loss at a fixed radius and its relation to solvability for pairs and higher rows.

[PDF, 19 pages](output/pdf/bidisk-corona-2026-12-24/notes/031-sharp-corona-interpolation.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/031-sharp-corona-interpolation.tex) · [Collected pp. 657–675](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=657)

### [A032](index.html#A032) · Stopping rectangles and the bidisk corona problem

**Necessary condition**. Studies the character associated with failure in two lists, with rectangles stopped in each possible order.

[PDF, 13 pages](output/pdf/bidisk-corona-2026-12-24/notes/032-stopping-rectangles.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/032-stopping-rectangles.tex) · [Collected pp. 676–688](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=676)

### [A033](index.html#A033) · Successive frequency blocks in the bidisk corona problem

**Special case**. Bounds solutions for consecutive frequency blocks under quantitative separation assumptions.

[PDF, 16 pages](output/pdf/bidisk-corona-2026-12-24/notes/033-successive-frequency-blocks.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/033-successive-frequency-blocks.tex) · [Collected pp. 689–704](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=689)

### [A034](index.html#A034) · Two tree tests for the bidisk corona problem

**Reduction**. Transfers the full problem to two ordered lists of circle variables and gives a branching formulation.

[PDF, 13 pages](output/pdf/bidisk-corona-2026-12-24/notes/034-two-tree-tests.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/034-two-tree-tests.tex) · [Collected pp. 705–717](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=705)

### [A035](index.html#A035) · Weighted solutions and the size of finite corona tests

**Estimate**. Combines weighted division on fibers with a degree-dependent estimate for one finite Blaschke generator. Also contains a finite interpolation argument.

[PDF, 25 pages](output/pdf/bidisk-corona-2026-12-24/notes/035-weighted-corona-tests.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/035-weighted-corona-tests.tex) · [Collected pp. 718–742](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=718)

### [A036](index.html#A036) · Fourier subspaces and the bidisk corona problem

**Reduction**. Gives a Fourier subspace model and a logarithmic bound in the number of changes. Section 8 checks a proposed projection identity by example.

[PDF, 19 pages](output/pdf/bidisk-corona-2026-12-24/notes/036-fourier-subspaces.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/036-fourier-subspaces.tex) · [Collected pp. 743–761](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=743)

### [A037](index.html#A037) · Bounds on cyclic covers and finite interpolation sets

**Estimate**. Improves the shifted cyclic-cover estimate to a power below one of the logarithmic factor and treats finite interpolation.

[PDF, 11 pages](output/pdf/bidisk-corona-2026-12-24/notes/037-cyclic-cover-interpolation.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/037-cyclic-cover-interpolation.tex) · [Collected pp. 762–772](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=762)

### [A038](index.html#A038) · Variation of a corona row and the cost of division

**Special case**. Controls division using variation along chords. The pair estimate is linear in its variation parameter.

[PDF, 15 pages](output/pdf/bidisk-corona-2026-12-24/notes/038-variation-and-division.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/038-variation-and-division.tex) · [Collected pp. 773–787](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=773)

### [A039](index.html#A039) · Shifted division and local costs on the bidisk

**Reduction**. Identifies limiting costs of shifted right sides with local costs near the distinguished boundary.

[PDF, 15 pages](output/pdf/bidisk-corona-2026-12-24/notes/039-shifted-division-local-costs.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/039-shifted-division-local-costs.tex) · [Collected pp. 788–802](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=788)

### [A040](index.html#A040) · Exponential right sides and the singular corner

**Reduction**. Uses two exponential shifts to compare division with local estimates near a singular corner.

[PDF, 10 pages](output/pdf/bidisk-corona-2026-12-24/notes/040-exponential-right-sides.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/040-exponential-right-sides.tex) · [Collected pp. 803–812](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=803)

### [A041](index.html#A041) · Prescribing an analytic slice in the bidisk corona problem

**Limitation**. Shows that an arbitrary prescribed slice inverse need not continue with controlled norm and analyzes the infinitesimal constraint.

[PDF, 13 pages](output/pdf/bidisk-corona-2026-12-24/notes/041-prescribing-an-analytic-slice.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/041-prescribing-an-analytic-slice.tex) · [Collected pp. 813–825](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=813)

### [A042](index.html#A042) · Commuting inner matrices and polynomial inverse coefficients

**Limitation**. Adds polynomial conditions on inverse coefficients to the commuting inner matrix examples. Compare 013.

[PDF, 24 pages](output/pdf/bidisk-corona-2026-12-24/notes/042-inner-matrices-with-polynomial-inverses.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/042-inner-matrices-with-polynomial-inverses.tex) · [Collected pp. 826–849](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=826)

### [A043](index.html#A043) · Commuting solutions on prescribed disk sequences

**Limitation**. Studies what solutions modulo prescribed disk sequences imply for global analytic and commuting inverse coefficients.

[PDF, 13 pages](output/pdf/bidisk-corona-2026-12-24/notes/043-commuting-solutions-on-prescribed-sequences.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/043-commuting-solutions-on-prescribed-sequences.tex) · [Collected pp. 850–862](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=850)

### [A044](index.html#A044) · Hankel forms and boundary division on the bidisk

**Criterion**. Uses Hankel forms and boundary densities to test division. Includes a loss for a particular one-variable procedure.

[PDF, 15 pages](output/pdf/bidisk-corona-2026-12-24/notes/044-hankel-forms-and-boundary-division.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/044-hankel-forms-and-boundary-division.tex) · [Collected pp. 863–877](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=863)

### [A045](index.html#A045) · Trace powers and a probability measure in the bidisk corona problem

**Necessary condition**. In the two-entry setting derives constraints on high powers, quotient elements and norming measures after selecting stable shifts.

[PDF, 17 pages](output/pdf/bidisk-corona-2026-12-24/notes/045-trace-powers-and-corona-measures.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/045-trace-powers-and-corona-measures.tex) · [Collected pp. 878–894](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=878)

### [A046](index.html#A046) · Scalar corona equations for Banach space data and bidisk averages

**Estimate**. Studies a disk equation for Banach space data via a change of weight, using a Hilbert space disk bound, and applies it to averages of bidisk slices.

[PDF, 18 pages](output/pdf/bidisk-corona-2026-12-24/notes/046-banach-corona-and-bidisk-averages.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/046-banach-corona-and-bidisk-averages.tex) · [Collected pp. 895–912](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=895)

### [A047](index.html#A047) · Removing zeros from the scalar bidisk corona tests

**Estimate**. Bounds a scalar conditional equation with extra zeros by a sublinear power of a logarithmic ratio.

[PDF, 15 pages](output/pdf/bidisk-corona-2026-12-24/notes/047-removing-zeros-from-corona-tests.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/047-removing-zeros-from-corona-tests.tex) · [Collected pp. 913–927](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=913)

### [A048](index.html#A048) · Monomial curves and the inverse radius in the bidisk corona problem

**Estimate**. Estimates the norm of extension from monomial curves in terms of an inverse radius.

[PDF, 18 pages](output/pdf/bidisk-corona-2026-12-24/notes/048-monomial-curves-and-corona-costs.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/048-monomial-curves-and-corona-costs.tex) · [Collected pp. 928–945](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=928)

### [A049](index.html#A049) · Exact conditional division for Cesaro kernels on the bidisk

**Special case**. Obtains an exact conditional pairing equal to one for specific Cesàro kernels on monomial levels.

[PDF, 13 pages](output/pdf/bidisk-corona-2026-12-24/notes/049-conditional-division-for-cesaro-kernels.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/049-conditional-division-for-cesaro-kernels.tex) · [Collected pp. 946–958](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=946)

### [A050](index.html#A050) · Powers of a coordinate and analytic disks in the bidisk corona problem

**Criterion**. Relates division by powers of a coordinate in a quotient to the pair problem. Examines what disk and winding tests imply.

[PDF, 13 pages](output/pdf/bidisk-corona-2026-12-24/notes/050-coordinate-powers-and-analytic-disks.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/050-coordinate-powers-and-analytic-disks.tex) · [Collected pp. 959–971](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=959)

### [A051](index.html#A051) · Theorem D with a nonzero right side and a multiplicative retraction

**Reduction**. Under the large disk hypothesis, membership of any nonzero separated product in the indicated closed ideal suffices. Includes a multiplicative retraction.

[PDF, 19 pages](output/pdf/bidisk-corona-2026-12-24/notes/051-theorem-D-and-nonzero-right-sides.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/051-theorem-D-and-nonzero-right-sides.tex) · [Collected pp. 972–990](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=972)

### [A052](index.html#A052) · Taylor matrices of nonzero elements of a bidisk corona ideal

**Necessary condition**. Derives restrictions on Taylor matrices of nonzero elements of a closed ideal if full solvability fails.

[PDF, 18 pages](output/pdf/bidisk-corona-2026-12-24/notes/052-taylor-matrices-of-corona-ideals.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/052-taylor-matrices-of-corona-ideals.tex) · [Collected pp. 991–1008](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=991)

### [A053](index.html#A053) · A one-sided Fourier criterion for the bidisk corona problem

**Criterion**. Combines a prescribed diagonal average with a one-sided Fourier defect. Both conditions are needed in the stated reduction.

[PDF, 15 pages](output/pdf/bidisk-corona-2026-12-24/notes/053-one-sided-fourier-corona-criterion.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/053-one-sided-fourier-corona-criterion.tex) · [Collected pp. 1009–1023](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1009)

### [A054](index.html#A054) · Disk compositions and a simultaneous bidisk retraction

**Reduction**. Builds a common composition and retraction for a family of disk characters.

[PDF, 13 pages](output/pdf/bidisk-corona-2026-12-24/notes/054-disk-compositions-and-retractions.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/054-disk-compositions-and-retractions.tex) · [Collected pp. 1024–1036](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1024)

### [A055](index.html#A055) · Analytic disk tests on bands and separated groups of exponents

**Estimate**. Compares disk tests with bidisk distances on selected bands and ordered groups of exponents.

[PDF, 18 pages](output/pdf/bidisk-corona-2026-12-24/notes/055-analytic-disks-on-bands-and-groups.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/055-analytic-disks-on-bands-and-groups.tex) · [Collected pp. 1037–1054](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1037)

### [A056](index.html#A056) · A gap between analytic disks and the bidisk with bounded Levi control

**Limitation**. Constructs mixed polynomials with bounded disk tests and growing bidisk distance, including under the stated Levi control.

[PDF, 14 pages](output/pdf/bidisk-corona-2026-12-24/notes/056-analytic-disks-and-bounded-levi-control.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/056-analytic-disks-and-bounded-levi-control.tex) · [Collected pp. 1055–1068](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1055)

### [A057](index.html#A057) · Mixed moments of representing measures and holomorphic derivative bounds

**Estimate**. Relates lacunary mixed moments of representing probabilities to conditional means on two lists and to holomorphic derivative bounds.

[PDF, 14 pages](output/pdf/bidisk-corona-2026-12-24/notes/057-mixed-moments-and-holomorphic-derivatives.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/057-mixed-moments-and-holomorphic-derivatives.tex) · [Collected pp. 1069–1082](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1069)

### [A058](index.html#A058) · A logarithmic bound for mixed moments of representing probabilities

**Estimate**. Obtains a squared-logarithm bound in a two-list mixed-moment problem by changing the order of the future variables.

[PDF, 12 pages](output/pdf/bidisk-corona-2026-12-24/notes/058-ordering-mixed-moments.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/058-ordering-mixed-moments.tex) · [Collected pp. 1083–1094](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1083)

### [A059](index.html#A059) · Combining analytic disks with Hankel form tests on the bidisk

**Limitation**. Combining the stated disk and Hankel tests still misses a growing factor for mixed polynomial symbols.

[PDF, 11 pages](output/pdf/bidisk-corona-2026-12-24/notes/059-analytic-disks-and-hankel-form-tests.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/059-analytic-disks-and-hankel-form-tests.tex) · [Collected pp. 1095–1105](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1095)

### [A060](index.html#A060) · Transport of corona solutions through representing measures

**Estimate**. Gives a transition rule for transporting solutions through representing probabilities, with a quadratic variation bound.

[PDF, 12 pages](output/pdf/bidisk-corona-2026-12-24/notes/060-transport-through-representing-measures.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/060-transport-through-representing-measures.tex) · [Collected pp. 1106–1117](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1106)

### [A061](index.html#A061) · A fixed sequence of weighted Hardy space tests for Theorem D

**Reduction**. A fixed sequence of positive weights with Haar marginals recovers the full cost after a prescribed composition.

[PDF, 14 pages](output/pdf/bidisk-corona-2026-12-24/notes/061-fixed-weighted-tests-for-theorem-D.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/061-fixed-weighted-tests-for-theorem-D.tex) · [Collected pp. 1118–1131](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1118)

### [A062](index.html#A062) · Bounded solutions with analytic moments along successive bidisk transitions

**Estimate**. Constructs bounded terminal solutions matching analytic moments for successive bidisk transitions under density bounds.

[PDF, 14 pages](output/pdf/bidisk-corona-2026-12-24/notes/062-bounded-solutions-with-analytic-moments.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/062-bounded-solutions-with-analytic-moments.tex) · [Collected pp. 1132–1145](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1132)

### [A063](index.html#A063) · Normalized Schatten bounds for analytic splittings

**Estimate**. Obtains normalized Schatten estimates for exact analytic complexes below the critical exponent. Compare the endpoint obstruction in 084.

[PDF, 17 pages](output/pdf/bidisk-corona-2026-12-24/notes/063-normalized-schatten-bounds-for-analytic-splittings.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/063-normalized-schatten-bounds-for-analytic-splittings.tex) · [Collected pp. 1146–1162](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1146)

### [A064](index.html#A064) · Trace bounds for finite bidisk tests

**Estimate**. Characterizes Hardy division via trace inequalities with two positive weights and bounds an average of squared inverse singular values.

[PDF, 10 pages](output/pdf/bidisk-corona-2026-12-24/notes/064-trace-bounds-for-finite-bidisk-tests.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/064-trace-bounds-for-finite-bidisk-tests.tex) · [Collected pp. 1163–1172](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1163)

### [A065](index.html#A065) · Approximate consecutive powers and triangle coverings

**Special case**. Treats approximate consecutive powers under zero or covering restrictions. Compare the unrestricted modulus in 005.

[PDF, 13 pages](output/pdf/bidisk-corona-2026-12-24/notes/065-approximate-powers-and-triangle-coverings.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/065-approximate-powers-and-triangle-coverings.tex) · [Collected pp. 1173–1185](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1173)

### [A066](index.html#A066) · Conditional errors and shifted Hardy tests for Theorem D

**Reduction**. Encodes inverse costs using conditional errors and Fourier shifts for a fixed singular function, composition and weights.

[PDF, 20 pages](output/pdf/bidisk-corona-2026-12-24/notes/066-conditional-errors-and-shifted-tests-for-theorem-D.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/066-conditional-errors-and-shifted-tests-for-theorem-D.tex) · [Collected pp. 1186–1205](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1186)

### [A067](index.html#A067) · Simultaneous bounds for analytic matrix solutions

**Estimate**. Combines a bound in operator norm and one in an auxiliary matrix norm into a single analytic solution under the stated hypotheses.

[PDF, 14 pages](output/pdf/bidisk-corona-2026-12-24/notes/067-simultaneous-bounds-for-analytic-matrix-solutions.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/067-simultaneous-bounds-for-analytic-matrix-solutions.tex) · [Collected pp. 1206–1219](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1206)

### [A068](index.html#A068) · Subgaussian matrix errors and a bidisk distance

**Limitation**. Shows that normalized matrix norms can miss a growing bidisk distance. The examples are mixed symbols.

[PDF, 15 pages](output/pdf/bidisk-corona-2026-12-24/notes/068-subgaussian-matrix-errors-and-a-bidisk-distance.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/068-subgaussian-matrix-errors-and-a-bidisk-distance.tex) · [Collected pp. 1220–1234](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1220)

### [A069](index.html#A069) · A single moment sequence for the bidisk corona problem

**Reduction**. Uses one formal moment sequence and finite jets, together with a fixed composition, to recover the corona cost.

[PDF, 19 pages](output/pdf/bidisk-corona-2026-12-24/notes/069-one-moment-sequence-for-the-bidisk-corona-problem.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/069-one-moment-sequence-for-the-bidisk-corona-problem.tex) · [Collected pp. 1235–1253](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1235)

### [A070](index.html#A070) · Polynomial nilpotent matrix tests for the bidisk corona problem

**Reduction**. Uses polynomial matrices similar to nilpotent shifts and analyzes the resulting bilinear tests.

[PDF, 14 pages](output/pdf/bidisk-corona-2026-12-24/notes/070-polynomial-nilpotent-matrices-and-the-bidisk-corona-problem.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/070-polynomial-nilpotent-matrices-and-the-bidisk-corona-problem.tex) · [Collected pp. 1254–1267](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1254)

### [A071](index.html#A071) · One perturbation of the Hardy shifts detects every bidisk corona cost

**Reduction**. Encodes all costs with a fixed perturbation of the two Hardy shifts and a holomorphic composition.

[PDF, 15 pages](output/pdf/bidisk-corona-2026-12-24/notes/071-a-single-perturbation-of-the-hardy-shifts.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/071-a-single-perturbation-of-the-hardy-shifts.tex) · [Collected pp. 1268–1282](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1268)

### [A072](index.html#A072) · Affine pencils and the bidisk corona problem

**Reduction**. Passes to affine pencils with two endpoint slopes and describes associated Fourier and translation estimates.

[PDF, 17 pages](output/pdf/bidisk-corona-2026-12-24/notes/072-affine-pencils-and-the-bidisk-corona-problem.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/072-affine-pencils-and-the-bidisk-corona-problem.tex) · [Collected pp. 1283–1299](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1283)

### [A073](index.html#A073) · A Cauchy integral test for bidisk corona rows

**Criterion**. Writes the obstruction for two generators as a Cauchy integral test, retaining the algebraic constraints on the symbols.

[PDF, 17 pages](output/pdf/bidisk-corona-2026-12-24/notes/073-a-cauchy-integral-test-for-bidisk-corona-rows.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/073-a-cauchy-integral-test-for-bidisk-corona-rows.tex) · [Collected pp. 1300–1316](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1300)

### [A074](index.html#A074) · Division with prescribed congruences on the bidisk

**Estimate**. Studies simultaneous Hardy division with congruences along a chain of inner functions. The general uniform multiplier step remains separate.

[PDF, 17 pages](output/pdf/bidisk-corona-2026-12-24/notes/074-division-with-prescribed-congruences-on-the-bidisk.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/074-division-with-prescribed-congruences-on-the-bidisk.tex) · [Collected pp. 1317–1333](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1317)

### [A075](index.html#A075) · One representing measure for the bidisk corona problem

**Reduction**. A single singular representing probability and a weakly null sequence recover the cost via a weighted Hardy space. The right sides vary.

[PDF, 20 pages](output/pdf/bidisk-corona-2026-12-24/notes/075-one-representing-measure-for-the-bidisk-corona-problem.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/075-one-representing-measure-for-the-bidisk-corona-problem.tex) · [Collected pp. 1334–1353](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1334)

### [A076](index.html#A076) · Removing the rank-one term in a bidisk corona test

**Reduction**. Removes a rank-one term in the model of 075 and retains an edge cost in the formula.

[PDF, 18 pages](output/pdf/bidisk-corona-2026-12-24/notes/076-removing-the-rank-one-term-in-a-bidisk-corona-test.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/076-removing-the-rank-one-term-in-a-bidisk-corona-test.tex) · [Collected pp. 1354–1371](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1354)

### [A077](index.html#A077) · Two fixed inner functions for the bidisk corona problem

**Reduction**. Two fixed inner functions and a composition give a submodule and quotient model for the essential minimum modulus.

[PDF, 24 pages](output/pdf/bidisk-corona-2026-12-24/notes/077-two-fixed-inner-functions-for-the-bidisk-corona-problem.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/077-two-fixed-inner-functions-for-the-bidisk-corona-problem.tex) · [Collected pp. 1372–1395](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1372)

### [A078](index.html#A078) · Weighted Hardy projections and bidisk corona estimates

**Estimate**. Identifies the squared Hilbert–Schmidt overlap of weighted projections with a mixed Fourier energy of the log weight under its hypotheses.

[PDF, 12 pages](output/pdf/bidisk-corona-2026-12-24/notes/078-weighted-hardy-projections-and-bidisk-corona-estimates.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/078-weighted-hardy-projections-and-bidisk-corona-estimates.tex) · [Collected pp. 1396–1407](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1396)

### [A079](index.html#A079) · Disjoint analytic graphs and the bidisk corona problem

**Reduction**. Uses finite unions of disjoint analytic graphs in a Hardy space model. The uniform estimate on the graph spaces is open.

[PDF, 14 pages](output/pdf/bidisk-corona-2026-12-24/notes/079-disjoint-analytic-graphs-and-the-bidisk-corona-problem.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/079-disjoint-analytic-graphs-and-the-bidisk-corona-problem.tex) · [Collected pp. 1408–1421](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1408)

### [A080](index.html#A080) · Selecting matrix inner functions by degree

**Tool**. Selects a matrix inner function of controlled degree annihilating a list of linear functionals. Used in the finite-test argument.

[PDF, 12 pages](output/pdf/bidisk-corona-2026-12-24/notes/080-selecting-matrix-inner-functions-by-degree.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/080-selecting-matrix-inner-functions-by-degree.tex) · [Collected pp. 1422–1433](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1422)

### [A081](index.html#A081) · A rank-one defect and the bidisk corona problem

**Reduction**. Translates failure into a rank-one defect for equations in a matrix sequence quotient over a character.

[PDF, 13 pages](output/pdf/bidisk-corona-2026-12-24/notes/081-a-rank-one-defect-and-the-bidisk-corona-problem.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/081-a-rank-one-defect-and-the-bidisk-corona-problem.tex) · [Collected pp. 1434–1446](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1434)

### [A082](index.html#A082) · Singular value ratios in the bidisk corona problem

**Estimate**. Controls changes of singular values using a logarithm of the ratio of their indices. Followed by 083 and 085.

[PDF, 16 pages](output/pdf/bidisk-corona-2026-12-24/notes/082-singular-value-ratios-in-the-bidisk-corona-problem.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/082-singular-value-ratios-in-the-bidisk-corona-problem.tex) · [Collected pp. 1447–1462](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1447)

### [A083](index.html#A083) · A spectral estimate for finite bidisk corona tests

**Estimate**. Obtains a power below one of the logarithm of the index ratio. See 085 for the explicit gap-dependent exponent with a secondary factor.

[PDF, 24 pages](output/pdf/bidisk-corona-2026-12-24/notes/083-a-spectral-estimate-for-finite-bidisk-corona-tests.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/083-a-spectral-estimate-for-finite-bidisk-corona-tests.tex) · [Collected pp. 1463–1486](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1463)

### [A084](index.html#A084) · The critical Schatten exponent for analytic splittings

**Limitation**. Supplies sharp growth examples for general exact analytic complexes and failure of a strong normalized Schatten endpoint. Scalar bidisk realizability is separate.

[PDF, 16 pages](output/pdf/bidisk-corona-2026-12-24/notes/084-the-critical-schatten-exponent-for-analytic-splittings.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/084-the-critical-schatten-exponent-for-analytic-splittings.tex) · [Collected pp. 1487–1502](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1487)

### [A085](index.html#A085) · The power of the logarithm in finite corona tests

**Estimate**. Proves a singular-value ratio bound and develops the interpolation step. Note 093 removes the secondary logarithm at the same spectral gap.

[PDF, 28 pages](output/pdf/bidisk-corona-2026-12-24/notes/085-the-power-of-the-logarithm-in-finite-corona-tests.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/085-the-power-of-the-logarithm-in-finite-corona-tests.tex) · [Collected pp. 1503–1530](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1503)

### [A086](index.html#A086) · Moving slice measures and the bidisk corona problem

**Estimate**. Introduces conditional Hankel singular values and bordered minors for moving slices. Its first-power estimate is strengthened in 088.

[PDF, 18 pages](output/pdf/bidisk-corona-2026-12-24/notes/086-moving-slice-measures-and-the-bidisk-corona-problem.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/086-moving-slice-measures-and-the-bidisk-corona-problem.tex) · [Collected pp. 1531–1548](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1531)

### [A087](index.html#A087) · Right sides for a fixed generator in the bidisk corona problem

**Estimate**. Separates the two coefficient costs for the singular generator. Sections 23–24 identify the exact limit and the failure of the absolute estimate. Note 093 improves the rate.

[PDF, 27 pages](output/pdf/bidisk-corona-2026-12-24/notes/087-right-sides-for-a-fixed-generator-in-the-bidisk-corona-problem.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/087-right-sides-for-a-fixed-generator-in-the-bidisk-corona-problem.tex) · [Collected pp. 1549–1575](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1549)

### [A088](index.html#A088) · A sublinear bound for moving slices in the bidisk corona problem

**Estimate**. Uses a stopped resolvent argument for moving-slice estimates. Includes some infinite-rank conditional laws and the inverse-cost identity. See 095 for a sharper exponent in the stated range.

[PDF, 24 pages](output/pdf/bidisk-corona-2026-12-24/notes/088-a-sublinear-bound-for-moving-slices-in-the-bidisk-corona-problem.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/088-a-sublinear-bound-for-moving-slices-in-the-bidisk-corona-problem.tex) · [Collected pp. 1576–1599](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1576)

### [A089](index.html#A089) · Combining vertical and horizontal slices in the bidisk corona problem

**Estimate**. Controls all analytic moments with one column and combines two directions of moving slices. Note 095 further improves the exponent for its range of gaps.

[PDF, 12 pages](output/pdf/bidisk-corona-2026-12-24/notes/089-combining-vertical-and-horizontal-slices-in-the-bidisk-corona-problem.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/089-combining-vertical-and-horizontal-slices-in-the-bidisk-corona-problem.tex) · [Collected pp. 1600–1611](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1600)

### [A090](index.html#A090) · Cuts for approximate consecutive powers on the bidisk

**Special case**. Gives a Dini modulus for approximate consecutive powers with coordinate-slice defect zeros and some moving zeros. For pairs the general geometry of the defect remains open.

[PDF, 20 pages](output/pdf/bidisk-corona-2026-12-24/notes/090-cuts-for-approximate-powers-on-the-bidisk.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/090-cuts-for-approximate-powers-on-the-bidisk.tex) · [Collected pp. 1612–1631](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1612)

### [A091](index.html#A091) · Annulus extensions and gluing for the bidisk corona problem

**Criterion**. Extends annulus data, treats defects supported on product levels and gives uniform inverses on individual strips. A joint Carleson bound for successive differences would solve the remaining gluing problem.

[PDF, 18 pages](output/pdf/bidisk-corona-2026-12-24/notes/091-annulus-extensions-and-gluing-for-the-bidisk-corona-problem.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/091-annulus-extensions-and-gluing-for-the-bidisk-corona-problem.tex) · [Collected pp. 1632–1649](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1632)

### [A092](index.html#A092) · Fractional tests and sublogarithmic corona inverses

**Estimate**. Assembles a single holomorphic inverse with sublogarithmic boundary growth from shifted equations. Includes fractional operator and kernel tests. Use 093 for the improved growth rate.

[PDF, 15 pages](output/pdf/bidisk-corona-2026-12-24/notes/092-fractional-tests-and-sublogarithmic-corona-inverses.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/092-fractional-tests-and-sublogarithmic-corona-inverses.tex) · [Collected pp. 1650–1664](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1650)

### [A093](index.html#A093) · Resolvent averages and pure power corona estimates

**Estimate**. Removes the secondary logarithm in 085, 087 and 092. The coefficient of h is bounded uniformly, while the bound for the other column grows as a power of 1 + log(1/a).

[PDF, 23 pages](output/pdf/bidisk-corona-2026-12-24/notes/093-resolvent-averages-and-pure-power-corona-estimates.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/093-resolvent-averages-and-pure-power-corona-estimates.tex) · [Collected pp. 1665–1687](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1665)

### [A094](index.html#A094) · A weak Schatten endpoint for analytic corona complexes

**Estimate**. Establishes a weak Schatten bound for one analytic splitting and for right inverses under a gap condition on the next map. The operator norm bound still depends on dimension.

[PDF, 23 pages](output/pdf/bidisk-corona-2026-12-24/notes/094-a-weak-schatten-endpoint-for-analytic-corona-complexes.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/094-a-weak-schatten-endpoint-for-analytic-corona-complexes.tex) · [Collected pp. 1688–1710](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1688)

### [A095](index.html#A095) · Matrix weights for moving slice corona tests

**Estimate**. Improves the moving-slice exponent by using two spectral gaps. The estimate controls all analytic moments with one column and retains dependence on conditional rank.

[PDF, 23 pages](output/pdf/bidisk-corona-2026-12-24/notes/095-matrix-weights-for-moving-slice-corona-tests.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/095-matrix-weights-for-moving-slice-corona-tests.tex) · [Collected pp. 1711–1733](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1711)

### [A096](index.html#A096) · Conditional variance and the half-radius threshold

**Criterion**. Identifies worst conditional variation with a disk radius. A value below one half suffices for a uniform inverse. Under failure, equality at one half is equivalent to the slice endpoint S_z = 1.

[PDF, 20 pages](output/pdf/bidisk-corona-2026-12-24/notes/096-conditional-variance-and-the-half-radius-threshold.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/096-conditional-variance-and-the-half-radius-threshold.tex) · [Collected pp. 1734–1753](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1734)

### [A097](index.html#A097) · Fractional kernels and hyperbolic disk images

**Reduction**. Proves a dichotomy for fractional kernels. Uniform hyperbolic movement gives estimates with an exponent loss. Collapse recovers the full inverse cost after composition.

[PDF, 28 pages](output/pdf/bidisk-corona-2026-12-24/notes/097-fractional-kernels-and-hyperbolic-disk-images.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/097-fractional-kernels-and-hyperbolic-disk-images.tex) · [Collected pp. 1754–1781](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1754)

### [A098](index.html#A098) · The slice endpoint and constant disk limits

**Conditional result**. Reduces the slice endpoint to vanishing of a weighted projection. Under failure and the endpoint hypothesis, computes sharp costs for powers and translated exponentials. Gives a converse near the outer circle.

[PDF, 23 pages](output/pdf/bidisk-corona-2026-12-24/notes/098-the-slice-endpoint-and-constant-disk-limits.pdf) · [TeX](output/pdf/bidisk-corona-2026-12-24/notes/098-the-slice-endpoint-and-constant-disk-limits.tex) · [Collected pp. 1782–1804](output/pdf/bidisk-corona-2026-12-24/bidisk-corona-collected-notes.pdf#page=1782)
