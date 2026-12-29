# Chapter 42. Open problems

[The bidisk corona problem](../README.md) · Volume VIII. Extremal structure and obstructions to uniformity

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/failure-structure.html#chapter-open-problems) · [PDF](../books/failure-structure.pdf#page=372) · [LaTeX](../books/failure-structure.tex) · [Bibliography](../references.md)

The full assertion can be reached through strictness in the slice model, a common lower bound on finite tests or uniform passage to the constant right side. Several intermediate estimates identify the required constants or reduce the test families. The following questions separate those reductions from what would suffice for a proof or a counterexample.

- [§42.1 The uniform bound and tests for failure](#section-the-uniform-bound-and-tests-for-failure)

<a id="section-the-uniform-bound-and-tests-for-failure"></a>

## 42.1. The uniform bound and tests for failure

The central question is [Open problem 1.1.3](the-uniform-problem.md#open-problem-uniform-inversion-on-the-bidisk). A positive resolution requires a common bound for each fixed length and gap. A negative resolution requires actual admissible data whose least inverse costs are unbounded at some fixed length and gap, or equivalent evidence such as failure of the adjoint lower bound in [Criterion 1.3.2](the-uniform-problem.md#criterion-the-matching-model). The obstructions below concern specific routes to these conclusions.

<a id="subsection-the-uniform-bound-and-tests-for-approximation-and-strictness"></a>

### (i) Approximation and strictness

<a id="open-problem-uniform-approximation-with-exact-moments"></a>

#### Open problem 42.1.1. Uniform approximation with exact moments

 Is $B_z=0$ for every $m,\delta$? Here $B_z$ uses the full supremum in [(1.2.2)](the-uniform-problem.md#equation-strictness-and-the-order-of-the-quantifiers-exact-interpolation-and-weighted-approximation-2). The reduction in [§11.1](semigroup-curves-and-concentrated-measures.md#section-reduction-to-moving-fibers) to laws on $(t^N,t^{N+1})$ retains a uniformity requirement in the allowed concentration. Estimates on families with uniform tails or specified gaps do not exhaust that supremum with a common budget.

The bound for mixed products in [Proposition 16.5.6](mixed-products-in-arbitrary-length.md#proposition-scalar-division-in-all-lengths-on-mixed-polynomial-products-without) allows every finite length and target one, but its constant uses the degree and positive upper and lower bounds for the factors, as well as the prescribed separation of their scales. The column can depend on the product. An estimate for a convex combination of measures cannot be inferred by averaging columns that are controlled on different supports.

<a id="open-problem-the-equality-case"></a>

#### Open problem 42.1.2. The equality case

 Can $S_z(m,\delta)=1$ occur? By [Proposition 1.2.3](the-uniform-problem.md#proposition-the-strict-and-non-strict-thresholds), excluding this possibility and proving [Open problem 42.1.1](#open-problem-uniform-approximation-with-exact-moments) together would prove the uniform theorem. The strict tolerance test [Criterion 1.2.4](the-uniform-problem.md#criterion-quadratic-tolerance) encodes both requirements. The positive assignments, likelihood bounds and overlap estimates of [Proposition 26.6.1](ordered-weights-and-exponents.md#proposition-analytic-weights-and-positive-assignments-on-growing-trees), [Proposition 26.6.2](ordered-weights-and-exponents.md#proposition-moving-all-four-endpoints-inside-the-assigned-event), [Proposition 26.6.3](ordered-weights-and-exponents.md#proposition-high-likelihood-on-the-chosen-path-and-its-coarse-cells), [Proposition 39.7.1](localization-and-domination.md#proposition-exponential-overlap-bound-under-a-relative-row-inequality) and [Proposition 39.7.2](localization-and-domination.md#proposition-relative-inequalities-on-positive-smoothings-and-two-prediction-tests) are conditional restrictions. They do not give a contradiction for an arbitrary extremal law.

In the distinct branch $s>1$, the relative count of [Theorem 35.5.3](singular-counts-and-inverse-moments.md#theorem-the-sharp-relative-singular-count-without-a-multiplicity-factor) uses an enlargement $L>s$. The concentration and rational-band statements [Proposition 35.6.1](singular-counts-and-inverse-moments.md#proposition-forward-counts-and-concentration-near-the-delayed-extremal-norm) and [Proposition 35.6.3](singular-counts-and-inverse-moments.md#proposition-rational-bands-at-the-original-extremal-error-and-a-prescribed) concern extremal sequences. In the notation of [Proposition 35.6.3](singular-counts-and-inverse-moments.md#proposition-rational-bands-at-the-original-extremal-error-and-a-prescribed), the degree $n$ and the budget $K$ satisfy $h[1+\log(1+n)]^\gamma\to0$, $K\to\infty$, $hK\to0$. Removing these restrictions or replacing the extremal laws by arbitrary probabilities is outside the conclusion.

<a id="subsection-the-uniform-bound-and-tests-for-finite-quotients-and-operator-tests"></a>

### (ii) Finite quotients and operator tests

<a id="open-problem-global-lower-bound-in-the-matching-model"></a>

#### Open problem 42.1.3. Global lower bound in the matching model

 Does the adjoint lower bound on the tree in [Theorem 32.2.5](cycles-and-matchings.md#theorem-uniform-division-on-the-tree-and-local-lower-bounds-on) extend uniformly to the finite quotients used there? Equivalently, can the costs in [(1.3.1)](the-uniform-problem.md#equation-finite-formulations-and-the-missing-estimates-a-cyclic-permutation-and-a-matching) be bounded independently of the admissible parent? The normalized localization estimate can lose almost the entire lower bound, and the tested derivative energies can grow even for rows with a simple inverse, as in [Proposition 32.3.1](cycles-and-matchings.md#proposition-sharp-loss-in-localization-of-the-hardy-quadratic-form) and [Proposition 32.3.2](cycles-and-matchings.md#proposition-unbounded-energy-of-the-actual-koszul-words-and-cancellation-of). Neither example is a sequence of diverging $C_F$.

The exact commutant in [Lemma 32.6.1](cycles-and-matchings.md#lemma-the-exact-analytic-commutant-of-the-normal-ratio-model) admits uniform division under the chain hypotheses of [Proposition 32.6.2](cycles-and-matchings.md#proposition-uniform-division-in-the-exact-commutant-on-geometric-layers). The comparisons in [Proposition 32.6.3](cycles-and-matchings.md#proposition-a-limit-on-comparisons-with-geometric-chains), [Proposition 32.6.4](cycles-and-matchings.md#proposition-geometric-comparisons-on-the-bottom-spectral-band-of-actual-matchings) and [Proposition 32.7.1](cycles-and-matchings.md#proposition-full-cost-on-matchings-with-no-nonconstant-power-branch) show limits of transporting these bounds. Disk intertwiners leave a cyclic jet space untreated in [Lemma 32.7.3](cycles-and-matchings.md#lemma-disk-comparisons-miss-the-entire-cyclic-jet-space). The coefficient transport estimates of [Proposition 31.5.2](cyclic-jets-and-extremal-polynomials.md#proposition-coefficient-transport-for-the-two-extremal-polynomials) and [Proposition 31.5.3](cyclic-jets-and-extremal-polynomials.md#proposition-transport-at-each-approximation-scale-of-an-algebra-row) apply to actual extremizers, whereas the failure of the stronger moment implication in [Proposition 31.5.4](cyclic-jets-and-extremal-polynomials.md#proposition-a-lacunary-test-for-the-strong-second-moment) tests the rotational information alone.

<a id="open-problem-fixed-angles-in-a-derivative-comparison"></a>

#### Open problem 42.1.4. Fixed angles in a derivative comparison

 In the notation of [Criterion 37.5.1](matrix-quotients-and-derivative-tests.md#criterion-rotation-averaging-and-an-interval-criterion-for-the-fixed-angle), must $D(A,X)$ and $P(A,X)$ tend uniformly to zero as $d(X)\to0$, for contractive analytic $A$ and $\|X\|\le1$ with arbitrary finite dimensions? This is a sufficient comparison to investigate within the specified auxiliary model. The rotation average is bounded by

$$
\int_{\mathbb T}\big(D(A_\zeta,X)^2+P(A_\zeta,X)^2\big)\,dm(\zeta)
       \le C d(X)^2 .
$$

 It gives no estimate at a prescribed angle. In [Lemma 37.5.2](matrix-quotients-and-derivative-tests.md#lemma-bounded-completion-of-the-localized-columns) the localized columns have a common bounded completion agreeing through the cut $e(j,r)=j+Cr$. Entries beyond the cut act on later rows in [(37.5.4)](matrix-quotients-and-derivative-tests.md#equation-rotation-averaging-and-an-interval-criterion-for-exact-reduction-to-finite-lower-triangular-2). Their contribution on the selected intervals has no proved smallness bound. The comparison for the auxiliary factor would also require a transfer to the original multiplicity space.

<a id="subsection-the-uniform-bound-and-tests-for-the-singular-generator"></a>

### (iii) The singular generator

<a id="open-problem-the-right-side-at-exponent-zero"></a>

#### Open problem 42.1.5. The right side at exponent zero

 Under the gap for $(h,F)$ in [Remark 1.3.3](the-uniform-problem.md#remark-the-limit-at-zero), does $1$ belong to the algebraic ideal generated by $h$ and the entries of $F$ in $H^\infty(\mathbb D^2)$? In the complementary idempotent formulation this asks whether the class of $E$ in [Theorem 6.4.1](structured-data-and-the-singular-reduction.md#theorem-a-singular-inner-function-and-a-complementary-idempotent) vanishes. The positive exponent bound and the strict slice criterion involve different data. Neither permits a direct passage to zero exponent by exchanging limits.

The outstanding uniformity in each formulation is part of its mathematical statement. In particular no numerical test on fixed dimensions and no lower bound for a restricted family of trial inverses decides the unrestricted problem.

---

[Previous · Tensor powers and ordered lifts](tensor-powers-and-ordered-lifts.md)
