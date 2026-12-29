# Chapter 32. Cycles and matchings

[The bidisk corona problem](../README.md) · Volume VI. Finite models, jets and coverings

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/finite-models.html#chapter-cycles-and-matchings) · [PDF](../books/finite-models.pdf#page=311) · [LaTeX](../books/finite-models.tex) · [Bibliography](../references.md)

The discrete model in [Theorem 32.2.2](#theorem-one-permutation-cycle-and-a-perfect-matching) replaces a pair of variables by one cycle, a perfect matching and a disk parameter. A lower bound for all the resulting Hardy adjoints would settle the problem. The tree, individual paths and particular commutants admit estimates. We identify what prevents these estimates from passing immediately to the full finite model.

- [§32.1 Derivative traces and prescribed powers](#section-derivative-traces-and-prescribed-powers)
- [§32.2 One cycle, a matching and the tree comparison](#section-one-cycle-a-matching-and-the-tree-comparison)
- [§32.3 Localization and dyadic intervals](#section-localization-and-dyadic-intervals)
- [§32.4 Varying slopes and folded paths](#section-varying-slopes-and-folded-paths)
- [§32.5 Positive harmonic resolvents and complementary frames](#section-positive-harmonic-resolvents-and-complementary-frames)
- [§32.6 Commutants and geometric layers](#section-commutants-and-geometric-layers)
- [§32.7 Branch-free matchings, collisions and disk comparisons](#section-branch-free-matchings-collisions-and-disk-comparisons)

<a id="section-derivative-traces-and-prescribed-powers"></a>

## 32.1. Derivative traces and prescribed powers

A prescribed power imposes identities on the matrix derivative without uniformly bounding its trace. Neither a divergent trace nor large moving derivatives alone force failure of division. A commutator estimate and a flat inner factor give positive results in the indicated classes.

<a id="lemma-an-unbounded-derivative-trace-with-the-prescribed-matrix-power"></a>

### Lemma 32.1.1. An unbounded derivative trace with the prescribed matrix power

We give a counterexample to a proposed summation in the wandering-vector problem. It uses the actual power relation of [Theorem 31.1.3](cyclic-jets-and-extremal-polynomials.md#theorem-polynomial-inner-matrices-with-a-prescribed-power), including cyclicity. No bad corona row is obtained.

<a id="part-an-unbounded-derivative-trace-with-the-two-derivative-tests"></a>

#### (i) Two derivative tests

Take positive probability weights on all $n$-th roots of unity $\lambda$, forming $\beta$, and take the law $(z,w)=(\zeta,\zeta\lambda)$ with independent Haar $\zeta$. It represents the origin. On its analytic closure model $z$ by the disk shift in $t$ and $w$ by an $n$-by-$n$ analytic matrix $B(t)$, with $e$ the constant vector for 1. Then $B$ is polynomial inner, $B(t)^n=t^n I$, and $e$ is cyclic for $B(0)$. Use normalized area $dA$, $\ell(t)=\log(1/|t|^2)$. A possible test of differentiation after a moving frozen multiplier is

$$
\mathcal M(B,e)=\int_{\mathbb D}\ell(t)
   \sup_{h\in A(\mathbb D),\ \|h\|_\infty\le1}
                  \|B'(t)h(B(t))e\|^2\,dA(t).
$$

 The supremum here is inside the integral. It is bounded above by

<a id="equation-an-unbounded-derivative-trace-with-the-prescribed-two-derivative-tests"></a>

$$
\mathcal S(B,e)=\sum_{j\ge0}\int_{\mathbb D}\ell(t)
                          \|B'(t)B(t)^j e\|^2\,dA(t)
\tag{32.1.1}
$$

 by the coefficient second norm and Cauchy–Schwarz. For the polynomial case this comparison is direct and the general one follows by dilation and approximation. We show

<a id="equation-an-unbounded-derivative-trace-with-the-prescribed-two-derivative-tests-2"></a>

$$
\sup_{n,\beta}\mathcal S(B,e)=\infty .
\tag{32.1.2}
$$

 The statement does not assert the divergence of $\mathcal M$. Each individual test with fixed $h$ outside the integral is bounded independently of $n,\beta$, even for all matrix inner $B$. Indeed the analytic vectors $h(B)e,\ B h(B)e$ have norm at most 1, and $B'h(B)e=(Bh(B)e)'-B(h(B)e)'$. The first derivative identity $\int\ell\|v'\|^2=\|v\|_{H^2}^2-\|v(0)\|^2$ gives a bound of 4 by the triangle inequality. The test of [(32.1.1)](#equation-an-unbounded-derivative-trace-with-the-prescribed-two-derivative-tests) allows an arbitrary moving unit vector of coefficients instead of a single moving Schur function, and also sums the squared singular values.

<a id="part-an-unbounded-derivative-trace-with-the-explicit-coefficient-formula"></a>

#### (ii) Explicit coefficient formula

Use the orthonormal polynomials $p_i$, positive leading coefficient, for $\beta$ as in [(14.1.12)](angular-interpolation.md#equation-finite-angular-duality-and-a-scalar-recurrence-scalar-parameters), starting with $p_0=1$. Put

$$
U_{il}=\langle\lambda p_l,p_i\rangle_\beta,\qquad
 c_{lj}=\langle\lambda^j,p_l\rangle_\beta .
$$

 With inner product linear in the first variable, $U$ is unitary and upper Hessenberg. The decomposition in [Proposition 14.1.1](angular-interpolation.md#proposition-large-angular-degrees-in-the-quotient-on-rotating-lines) gives wandering basis $\zeta^i p_i(\lambda)$, $0\le i<n$. In these coordinates

$$
B_{il}(t)= U_{il}t^{l+1-i},\qquad
 (B^j e)_l=t^{j-l}c_{lj}.
$$

 Zero coefficients with negative exponents are omitted. In particular $B(0)$ is the forward weighted shift with strictly positive subdiagonal, $e=e_0$, proving cyclicity. The boundary diagonal unitary change of basis gives innerness and the power identity follows from the root support. Consequently

<a id="equation-an-unbounded-derivative-trace-with-the-prescribed-explicit-coefficient-formula"></a>

$$
\int\ell\|B' B^j e\|^2dA
    =\sum_{0\le i\le\min(j,n-1)}
     \left|\sum_{l=i}^{\min(j,n-1)}
            \frac{l+1-i}{j+1-i}\,U_{il}c_{lj}\right|^2 .
\tag{32.1.3}
$$

 This uses $\int\ell |t|^{2(j-i)}dA=(j+1-i)^{-2}$. For any fixed finite list of $j$'s below $n-1$ the formula depends continuously on the moments through the largest $j+1$ on the positive definite locus. It is also valid at those orders for infinite-support laws.

<a id="part-an-unbounded-derivative-trace-with-the-a-new-group-of-contributions"></a>

#### (iii) A new group of contributions

Start with any prescribed reflection coefficients $\alpha_1,\ldots,\alpha_d$ of moduli less than 1, allowing the empty list. Extend them by zeros first. By [Proposition 14.1.4(iv)](angular-interpolation.md#part-exact-division-on-intervals-of-the-passing-to-actual-intervals) the resulting law is $d\lambda_d=|p_d^*|^{-2}dm_1$, with $p_d^*(\lambda)=\lambda^d\overline{p_d(\lambda)}$ on the circle. Write

<a id="equation-an-unbounded-derivative-trace-with-the-prescribed-a-new-group-of-contributions"></a>

$$
b_s=\langle\lambda^{d+s},p_d\rangle_{\lambda_d}
        =\int\lambda^s/\overline{p_d^*}\,dm_1,\qquad
                            \sum_{s\ge0}|b_s|^2=1 .
\tag{32.1.4}
$$

 Indeed $1/p_d^*$ is analytic on the closed disk and the Haar integral of its squared modulus is 1. Choose $S$ so that $\sum_{0\le s\le S}|b_s|^2\ge3/4$.

Insert a coefficient $\alpha_L=1/2$ at $L>d+S+1$ with all other coefficients after $d$ through $L+S+1$ zero. For $j=L-1+s,\ 0\le s\le S$, look in [(32.1.3)](#equation-an-unbounded-derivative-trace-with-the-prescribed-explicit-coefficient-formula) at outputs $0\le i\le d$. For $l\ge d$ in that sum the only column with a contribution is $l=L-1$. In fact the other columns in this range are pure forward shifts by [(14.1.12)](angular-interpolation.md#equation-finite-angular-duality-and-a-scalar-recurrence-scalar-parameters), and

$$
\lambda p_{L-1}=\tfrac12 p_d^*+\tfrac{\sqrt3}2 p_L,\qquad
 p_{L-1}=\lambda^{L-1-d}p_d,\qquad c_{L-1,j}=b_s .
$$

 The last equality uses the unchanged moments through $d+S<L$. Thus this column contributes $\tfrac12 b_s$ times the unit coefficient vector of $p_d^*$, with its $i$-th entry multiplied by $(L-i)/(L+s-i)\to1$. The remaining columns $l<d$ together have norm $O_d(1/(L-d))$ in the displayed output, since all raw coefficients have modulus at most 1 and the numerators are at most $d$. Summing the retained squares as $L\to\infty$ gives a lower limit at least $3/16$. Choose a finite $L$ giving at least $1/8$.

Iterate with the new prefix through $L+S+1$. Future choices do not change any old term since only the prescribed moments are used. After $k$ steps the sum of finitely many terms is at least $k/8$. Take the final zero-tail law, a positive continuous density by [Proposition 14.1.4](angular-interpolation.md#proposition-exact-division-on-intervals-of-the-angular-recurrence). Approximate it weakly by its positive samples on all $n$-th roots, normalized to mass one. For sufficiently large $n$ the retained sum is at least $k/9$ by continuity of the finite Gram calculations. This proves [(32.1.2)](#equation-an-unbounded-derivative-trace-with-the-prescribed-two-derivative-tests-2) in the stated class.

<a id="part-an-unbounded-derivative-trace-with-the-check-on-the-flat-case-and-missing-inference"></a>

#### (iv) Check on the flat case and missing inference

For equal weights $B$ is a cyclic shift with the single return weight $t^n$; only $j=n-1+kn$ contributes and the value in [(32.1.3)](#equation-an-unbounded-derivative-trace-with-the-prescribed-explicit-coefficient-formula) is $1/(k+1)^2$. This also checks powers past one cycle. In [Lemma 32.1.1(iii)](#part-an-unbounded-derivative-trace-with-the-a-new-group-of-contributions) the first contribution of a new group with $s=0$ can decay, since $|b_0|=\prod_{j\le d}\sqrt{1-|\alpha_j|^2}$. The divergent trace depends on keeping the other $s$'s and using the full second norm in [(32.1.4)](#equation-an-unbounded-derivative-trace-with-the-prescribed-a-new-group-of-contributions).

One can ask whether the same vectors can be paired by a single Schur function at each parameter. For the main coefficient of one late reflection, the second norm in [(32.1.4)](#equation-an-unbounded-derivative-trace-with-the-prescribed-a-new-group-of-contributions) would be replaced by a first-norm upper bound involving $1/|p_d^*|$. A claim for the actual moving Schur supremum must justify the summation with that restriction.

<a id="proposition-a-moving-schur-bound-despite-divergence-of-the-derivative-trace"></a>

### Proposition 32.1.2. A moving Schur bound despite divergence of the derivative trace

[Lemma 32.1.1](#lemma-an-unbounded-derivative-trace-with-the-prescribed-matrix-power) shows a loss on replacing a moving disk contraction by all coefficient directions and summing. Here is a uniform estimate with the moving contraction retained on the widely separated examples, with a check on the actual finite-root matrices.

<a id="part-a-moving-schur-bound-despite-divergence-single-step-estimate-from-the-reflection-recurrence"></a>

#### (i) Single-step estimate from the reflection recurrence

Use the notation of [Lemma 32.1.1](#lemma-an-unbounded-derivative-trace-with-the-prescribed-matrix-power), allowing also a law on infinitely many angular points, with decomposition by orthonormal polynomials on the analytic angular closure. In the infinite case $B$ is an isometric multiplier on the disk with the infinite wandering space. It is given by the same matrix: multiplication by $w$ on the analytic closure is an isometry commuting with $z$, and its coefficients on the wandering basis give the displayed matrix in [Lemma 32.1.1](#lemma-an-unbounded-derivative-trace-with-the-prescribed-matrix-power). In particular $\|B(t)\|\le1$ in the disk.

Suppose the nonzero reflection indices in [(14.1.12)](angular-interpolation.md#equation-finite-angular-duality-and-a-scalar-recurrence-scalar-parameters) are $L_1<\cdots<L_k$ with $L_i\ge2L_{i-1}$, taking $L_0=0$, and $\alpha_{L_i}=a_i$. For now take a finite list with $|a_i|<1$ and subsequent zeros. Define $b_i=\int |p_{L_i-1}|\,d\beta$. Then

<a id="equation-a-moving-schur-bound-despite-divergence-of-single-step-estimate-from-the-reflection"></a>

$$
\mathcal M(B,e)\le C\sum_i |a_i|^2 b_i^2.
\tag{32.1.5}
$$

 For $h$ a disk algebra contraction, the $l$-th coordinate of $h(B(t))e$ is

$$
t^{-l}\int h(t\lambda)\overline{p_l(\lambda)}
                                             \,d\beta(\lambda).
$$

 Indeed this holds on powers by [Lemma 32.1.1](#lemma-an-unbounded-derivative-trace-with-the-prescribed-matrix-power), with removable singularity at zero. The maximum principle and the boundary values give a uniform bound $\int|p_l|\,d\beta$. This estimate uses the Schur norm. By [(14.1.12)](angular-interpolation.md#equation-finite-angular-duality-and-a-scalar-recurrence-scalar-parameters) the derivative comes only from columns $L_i-1$, with upper part $a_i p_{L_i-1}^*=a_i p_{L_{i-1}}^*$ in orthonormal coordinates before insertion of the powers. Its derivative vector has norm at most

$$
|a_i|L_i\, |t|^{L_i-L_{i-1}-1}.
$$

 The subdiagonal is constant. Sum these bounds against $b_i$. The integrated cross coefficient for $i,j$, after removing $|a_i a_j|b_i b_j$, is

$$
\frac{4L_iL_j}{(L_i-L_{i-1}+L_j-L_{j-1})^2}
                    \le16\,2^{-|i-j|}.
$$

 The formula follows by radial integration with $\ell$, also for exponent zero. The summable row bound gives [(32.1.5)](#equation-a-moving-schur-bound-despite-divergence-of-single-step-estimate-from-the-reflection).

<a id="part-a-moving-schur-bound-despite-divergence-a-spacing-rule-with-uniform-constant"></a>

#### (ii) A spacing rule with uniform constant

For the prefix through $L_{i-1}=d$ let $D_{i-1}=\int |1/p_d^*|dm_1$, $D_0=1$, with Haar probability on the angular circle. Choose $L_i$ sufficiently large after this prefix and $a_i$, so that

<a id="equation-a-moving-schur-bound-despite-divergence-of-a-spacing-rule-with-uniform-constant"></a>

$$
|b_i-D_{i-1}|\le 2^{-i},\qquad
        |D_i-\chi(a_i)D_{i-1}|\le 2^{-i},\qquad
 \chi(a)=\int\frac{\sqrt{1-|a|^2}}{|1-\bar a u|}\,dm_1(u).
\tag{32.1.6}
$$

 The first inequality is required for **all** future extensions. It holds because $|p_{L_i-1}|=|p_d|$ on the circle, and every extension agrees in moments through $L_i-1$ with the prefix zero-tail law $|p_d^*|^{-2}dm_1$. Approximate $|p_d|$ uniformly by trigonometric polynomials. For the second use the exact update

$$
D_i=\int\frac{1}{|p_d^*|}
    \frac{\sqrt{1-|a_i|^2}}
         {|1-\bar a_i\,\lambda^{L_i-d}p_d/p_d^*|}\,dm_1.
$$

 The second factor has angular average $\chi(a_i)$ in its rotating argument. For fixed $a_i$ its uniform trigonometric approximation and ordinary Fourier coefficient decay give the limit in [(32.1.6)](#equation-a-moving-schur-bound-despite-divergence-of-a-spacing-rule-with-uniform-constant). These arguments give a finite threshold, and the rule permits *any larger* next index. Each $D_i\le1$ by Cauchy–Schwarz and the zero-tail law.

The factor $\chi(a)$ is the integral of the square root of the Poisson density $P_a$. From its first moment and Cauchy–Schwarz,

$$
|a|\le\int|P_a-1|\le
    \|\sqrt{P_a}-1\|_2\|\sqrt{P_a}+1\|_2
                 \le 2\sqrt{2(1-\chi(a))}.
$$

 Therefore $|a_i|^2 D_{i-1}\le8(D_{i-1}-D_i+2^{-i})$. It follows that

<a id="equation-a-moving-schur-bound-despite-divergence-of-a-spacing-rule-with-uniform-constant-2"></a>

$$
\sum_i |a_i|^2 b_i^2\le C,\qquad
                          \mathcal M(B,e)\le C.
\tag{32.1.7}
$$

 All final constants are absolute. The spacing may be much larger than doubling, and depends on the actual prefix and next parameter. The same result holds for infinite lists obeying the rule. Each bound for the prefix columns holds in the final law, the derivative series is locally absolutely summable by the radial powers, and the scalar majorant in [Proposition 32.1.2(i)](#part-a-moving-schur-bound-despite-divergence-single-step-estimate-from-the-reflection-recurrence) has bounded integrated square by increasing finite sums.

<a id="part-a-moving-schur-bound-despite-divergence-finite-roots-with-cyclic"></a>

#### (iii) Finite roots with cyclic $B(0)$

For every integer $k$ there exist $n$ and strictly positive weights on all $n$-th roots of unity such that

<a id="equation-a-moving-schur-bound-despite-divergence-of-finite-roots-with-cyclic"></a>

$$
\mathcal M(B,e)\le C,\qquad
                  \mathcal S(B,e)\ge k/10 .
\tag{32.1.8}
$$

 In particular the power and cyclicity conditions are those in [Lemma 32.1.1](#lemma-an-unbounded-derivative-trace-with-the-prescribed-matrix-power). The following order of construction matters.

Choose the first $k$ nonzero reflections as in [Lemma 32.1.1(iii)](#part-an-unbounded-derivative-trace-with-the-a-new-group-of-contributions) with modulus $1/2$. Impose [(32.1.6)](#equation-a-moving-schur-bound-despite-divergence-of-a-spacing-rule-with-uniform-constant) as well, which allows increasing each new index after the old choices. After the final finite group in [(32.1.3)](#equation-an-unbounded-derivative-trace-with-the-prescribed-explicit-coefficient-formula) insert zeros out to $q-1$ for a sufficiently large $q$, and take a last reflection of modulus 1 at $q$. This is a law on $q$ distinct angular points: extend the isometry of polynomial multiplication in degrees through $q-2$ to a unitary on degrees through $q-1$, using the final phase, as in [Proposition 14.1.3](angular-interpolation.md#proposition-finite-angular-duality-and-a-scalar-recurrence) after [(14.1.13)](angular-interpolation.md#equation-finite-angular-duality-and-a-scalar-recurrence-scalar-parameters-2). The vector 1 is cyclic by the powers, giving $q$ simple eigenvalues and positive masses. All prescribed finite moments through $q-1$ are unchanged. The finite version of [(14.1.12)](angular-interpolation.md#equation-finite-angular-duality-and-a-scalar-recurrence-scalar-parameters) ends with $\lambda p_{q-1}=\alpha_q p_{q-1}^*$. Thus [(32.1.5)](#equation-a-moving-schur-bound-despite-divergence-of-single-step-estimate-from-the-reflection) still applies including the last reflection, for which $q\ge2L_k$ and $b_{k+1}\le1$ suffice. The earlier first-norm estimates in [(32.1.6)](#equation-a-moving-schur-bound-despite-divergence-of-a-spacing-rule-with-uniform-constant) hold for every extension. The retained trace sum is at least $k/8$.

Approximate just these $q$ distinct points by distinct $n$-th roots as $n\to\infty$, retaining their masses. In the $q$-dimensional model all polynomial coefficients of $B$ converge by continuity of Gram–Schmidt at positive definite Gram matrices. At each interior $t$, $B(t)$ has spectral radius $|t|$, since for $t\ne0$ it is similar to $t U$ by the diagonal powers in [Lemma 32.1.1](#lemma-an-unbounded-derivative-trace-with-the-prescribed-matrix-power) and at zero it is nilpotent. Hence $h(B(t))$ depends continuously on the matrix **uniformly for the disk Schur ball** by integrating the resolvent on a circle of radius strictly between $|t|$ and 1. The integrands in $\mathcal M$ are dominated by a fixed constant times $\ell(t)$ at fixed $q$, since the degrees and the entry bounds are fixed. This proves convergence of $\mathcal M$ by dominated convergence. The supremum is measurable by polynomial approximation from a countable dense set in the disk algebra unit ball. The retained trace terms converge as well. Fix $n>q$ sufficiently large.

Now add positive mass on all the missing $n$-th roots, letting the total added mass tend to zero and rescaling the old masses. Pass to a subsequential limit of the $n$-by-$n$ unitary Hessenberg matrices. The top left $q$-by-$q$ corner converges to the preceding unitary by continuity of the orthonormal polynomials through $q-1$. Thus the limit is block diagonal by unitarity, and the same is true of the corresponding $B$'s coefficientwise. The first block contains $e$. The relation $B(t)^n=t^n I$ persists everywhere in this last limit, so the same resolvent argument and dominated convergence, now at fixed $n$, give the previous moving estimate with arbitrarily small slack. Retaining the finite trace lower bound with slack gives [(32.1.8)](#equation-a-moving-schur-bound-despite-divergence-of-finite-roots-with-cyclic).

Merely taking positive samples of an infinite zero-tail density at all roots, as suffices for the trace **lower** bound in [Lemma 32.1.1](#lemma-an-unbounded-derivative-trace-with-the-prescribed-matrix-power), gives no such automatic convergence of the moving supremum. It controls fixed initial coefficients. The degrees near the last return are not fixed in that limit. The two-stage finite construction above avoids needing any estimate for such uncontrolled columns.

<a id="part-a-moving-schur-bound-despite-divergence-scope"></a>

#### (iv) Scope

This exhibits a genuine distinction between the two tests; it does not prove the general moving estimate. The proof uses only the derivative of $B$ itself, not the derivative of every $F(t,B(t))$ or an analytic lift of the pointwise inverses. One possibility is to retain the cancellation in the derivative of a scalar function of $B$, first on the same widely separated laws. Bounds depending on the degree of the scalar function are not sufficient for the corona application.

<a id="proposition-a-commutator-bound-and-division-after-a-flat-initial-jet"></a>

### Proposition 32.1.3. A commutator bound and division after a flat initial jet

We enlarge the moving test of [Lemma 32.1.1](#lemma-an-unbounded-derivative-trace-with-the-prescribed-matrix-power)–[Proposition 32.1.2](#proposition-a-moving-schur-bound-despite-divergence-of-the-derivative-trace) to derivatives of scalar bidisk functions, with arbitrary analytic input vectors. There is an independent division estimate for the same matrices. We keep the dependence on the order of first variation.

<a id="part-a-commutator-bound-and-division-after-the-bound-for-the-commutator"></a>

#### (i) The bound for the commutator

Take $p\ge2$, $B$ satisfying [(31.1.13)](cyclic-jets-and-extremal-polynomials.md#equation-polynomial-inner-matrices-with-a-prescribed-power-the-class), $B(t)^p=t^p I$, and $d\in[1,p]$ an integer such that $B(t)-B(0)=O(t^d)$. Write $\mathcal H=H^2(\mathbb C^p)$, use normalized disk area and $\ell(t)=\log(1/|t|^2)$. For a scalar bidisk algebra contraction $f$, put $A_f(t)=f(t,B(t))$. For a disk algebra contraction $h$, put $H(t)=h(B(t))$. All these matrix functions are contractive by boundary diagonalization. We claim

<a id="equation-a-commutator-bound-and-division-after-a-the-bound-for-the-commutator"></a>

$$
\|[A_f'(t),H(t)]\|
    \le C\min\{p|t|^{d-1},(1-|t|)^{-1}\}.
\tag{32.1.9}
$$

 In particular, for every $x\in\mathcal H$,

<a id="equation-a-commutator-bound-and-division-after-a-the-bound-for-the-commutator-2"></a>

$$
\int_{\mathbb D}\ell(t)\sup_h\|A_f'(t)h(B(t))x(t)\|^2\,dA(t)
     \le C (1+\log(p/d))\|x\|_{\mathcal H}^2 .
\tag{32.1.10}
$$

 For the equal-weight $p$-root model of [Theorem 31.1.3(iv)](cyclic-jets-and-extremal-polynomials.md#part-polynomial-inner-matrices-with-a-prescribed-boundary-derivative-constraint) one can take $d=p$. These estimates allow arbitrary degrees even in $w$. The second argument $h$ moves inside the integral. The first argument $f$ stays fixed.

For polynomials use $tD\Theta=\Theta B$ and $n=p-1$ as in [Theorem 31.1.3](cyclic-jets-and-extremal-polynomials.md#theorem-polynomial-inner-matrices-with-a-prescribed-power). On the boundary, differentiation gives

$$
A_f'=\Theta^{-1}\operatorname{diag}\big((f(t,\lambda_i t))'\big)\Theta
                              +[A_f,\Theta^{-1}\Theta'] .
$$

 The diagonal term in this basis commutes with $H$, and $\|\Theta^{-1}\Theta'\|\le n$ there by [(31.1.17)](cyclic-jets-and-extremal-polynomials.md#equation-polynomial-inner-matrices-with-a-prescribed-power-boundary-derivative-constraint) and the derivative bound on the inner $\Theta$ of degree at most $n$. Thus the commutator has boundary norm at most $4n$. Its order at zero is at least $d-1$: the derivative with respect to the explicit first argument commutes with $H$ everywhere, and every term left has a factor $B'$. Apply the maximum principle after division by $t^{d-1}$. Interior Cauchy estimates on $A_f$ give the other term. Approximate in both algebras, first on the boundary for the undifferentiated calculus and then locally in the disk for its derivatives. This proves [(32.1.9)](#equation-a-commutator-bound-and-division-after-a-the-bound-for-the-commutator).

For [(32.1.10)](#equation-a-commutator-bound-and-division-after-a-the-bound-for-the-commutator-2), $\int\ell\|A_f'x\|^2\le4\|x\|^2$ by differentiating $A_fx$, as in [Lemma 32.1.1(i)](#part-an-unbounded-derivative-trace-with-the-two-derivative-tests). The remaining commutator acts on $x$, whose second radial means are bounded by $\|x\|^2$. To check the logarithm, the maximum principle on radius $R=(1+|t|)/2$ with the Cauchy estimate also gives

$$
\|[A_f',H]\|\le C(1-|t|)^{-1} e^{-(d-1)(1-|t|)/2}.
$$

 On $r=|t|\le1/2$ use just Cauchy's estimate. On $1/2<r<1$, put $u=1-r$. Integrate $Cp^2u$ on $u<1/p$ and $C e^{-(d-1)u}/u$ on the rest, splitting at $1/d$. This gives [(32.1.10)](#equation-a-commutator-bound-and-division-after-a-the-bound-for-the-commutator-2). The pointwise suprema are measurable by separability.

<a id="part-a-commutator-bound-and-division-after-a-separate-division-estimate"></a>

#### (ii) A separate division estimate

Let $F$ be any parent in $A(\mathbb D^2)^{1\times m}$ with fixed $m$ and $0<\delta\le \lvert F\rvert\le1$ on the entire closed bidisk and $K(B)$ be the Hardy right inverse cost of [Theorem 31.1.3](cyclic-jets-and-extremal-polynomials.md#theorem-polynomial-inner-matrices-with-a-prescribed-power). For any transfer exponent available in [(35.3.18)](singular-counts-and-inverse-moments.md#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results),

<a id="equation-a-commutator-bound-and-division-after-a-a-separate-division-estimate"></a>

$$
K(B)\le C(1+\log(p/d))^\gamma .
\tag{32.1.11}
$$

 In fact it suffices for this assertion that **the row** $A_F(t)=F(t,B(t))$ agree to order $d$ (difference in $t^d$) with a contractive analytic row having Hardy right inverse cost $\le K_0$, allowing dependence on $K_0$.

In the setting of [Proposition 32.1.3(i)](#part-a-commutator-bound-and-division-after-the-bound-for-the-commutator) use $F(t,B(0))$ for this comparison. Since $B(0)^p=0$, the isometry in [Proposition 14.1.4(ii)](angular-interpolation.md#part-exact-division-on-intervals-of-the-haar-division-and-an-auxiliary-contraction) with $T=B(0)$ intertwines its adjoint with the backward shift. The product Haar right inverse of [Proposition 14.1.4(ii)](angular-interpolation.md#part-exact-division-on-intervals-of-the-haar-division-and-an-auxiliary-contraction) applied to $F(t,u)$, tensored with $\mathbb C^p$, gives the required adjoint lower bound on the embedded space, hence a Hardy right inverse. This uses the undistorted parent in the two independent coordinates $t,u$.

Given $x\in\mathcal H$, solve the comparison equation with $\|y\|\le K_0\|x\|$. Then

$$
x-A_F y=t^d v,\qquad \|v\|\le(1+K_0)\|x\|.
$$

 For $d<n=p-1$ use $t^d=F G+t^n b$ from [Proposition 35.3.3](singular-counts-and-inverse-moments.md#proposition-a-localized-rank-estimate-at-the-reciprocal-power-transfer-exponent), evaluated at $(t,B(t))$. Apply to $v$. The $G$ cost has the asserted bound, and the remaining term is $t^n v_1$ with $\|v_1\|\le C\|v\|$. For $d\ge n$ start with that remaining form directly. The tail can be solved at uniform cost. Indeed for $u=\Theta v_1$ use the scalar disk inverses of $F(t,\lambda_i t)$ separately on its coordinates, producing a column $U$ with $\operatorname{diag}(F(t,\lambda_i t))U=u$ in the componentwise row notation. Then $(I_m\otimes t^n\Theta^{-1})U$ solves for $t^n v_1$ because of the intertwining. The multiplier $t^n\Theta^{-1}$ is analytic and inner by [Theorem 31.1.3(i)](cyclic-jets-and-extremal-polynomials.md#part-polynomial-inner-matrices-with-a-prescribed-the-class). This proves [(32.1.11)](#equation-a-commutator-bound-and-division-after-a-a-separate-division-estimate), including the two shortest cases.

An approximate form uses $r=\exp(-1/d)$. It suffices that on $|t|=r$ the difference from the comparison row have norm at most $1/(2e K_0)$. Indeed the compression of this difference to the first $d$ coefficients has norm at most $e$ times that circle bound: conjugate the compression of the radially contracted function by $\operatorname{diag}(1,r,\ldots,r^{d-1})$ with the inverse on the left. The compressed comparison right inverse exists by adjoint invariance, and perturbation gives a right inverse of norm $\le 2K_0$ on these coefficients. Use its polynomial output on the initial part of $x$, and continue as above. No estimate on $\|B(t)-B(0)\|$ alone was substituted for closeness of the full row.

<a id="part-a-commutator-bound-and-division-after-tests-and-limits"></a>

#### (iii) Tests and limits

For the equal-weight grid the factor $t^{p-1}$ in [(32.1.9)](#equation-a-commutator-bound-and-division-after-a-the-bound-for-the-commutator) can also be seen by reducing powers of $B$ modulo $p$ with $B^p=t^p I$. Differentiating the scalar coefficients commutes with $H$; each reduced matrix power has only a constant part and a part multiplied by $t^p$. The boundary argument controls the whole commutator without summing the reduced coefficients.

For general [(31.1.13)](cyclic-jets-and-extremal-polynomials.md#equation-polynomial-inner-matrices-with-a-prescribed-power-the-class) the first variation can have order 1. Even in the homogeneous model of [Lemma 32.1.1](#lemma-an-unbounded-derivative-trace-with-the-prescribed-matrix-power), the $(0,0)$ entry of $B$ has a term linear in $t$ if the first angular moment is nonzero. Neither [(32.1.10)](#equation-a-commutator-bound-and-division-after-a-the-bound-for-the-commutator-2) nor [(32.1.11)](#equation-a-commutator-bound-and-division-after-a-a-separate-division-estimate) gives a dimension-free bound then. Nor is [(32.1.11)](#equation-a-commutator-bound-and-division-after-a-a-separate-division-estimate) inferred from [(32.1.10)](#equation-a-commutator-bound-and-division-after-a-the-bound-for-the-commutator-2). The latter estimate concerns differentiation with a scalar multiplier in the disk calculus, and does not on its own control the derivative applied to the minimal pointwise inverse. One can ask whether the commutator itself has a bounded integrated moving norm for arbitrary angular profiles or detects a genuine obstruction.

<a id="proposition-unbounded-moving-derivatives-with-uniform-division-on-the-input"></a>

### Proposition 32.1.4. Unbounded moving derivatives with uniform division on the input

We give a counterexample to a uniform estimate in the full matrix class of [Theorem 31.1.3](cyclic-jets-and-extremal-polynomials.md#theorem-polynomial-inner-matrices-with-a-prescribed-power). This resolves the unrestricted moving test, including the extra cyclicity and prescribed power. The matrices here use varying generators on the rays. [Proposition 32.1.2](#proposition-a-moving-schur-bound-despite-divergence-of-the-derivative-trace)'s more restrictive homogeneous angular question remains distinct.

<a id="part-unbounded-moving-derivatives-with-uniform-division-result"></a>

#### (i) Result

Use $p$-by-$p$ polynomial inner matrices $B$ with $B^p=t^p I$ and $B(0)$ cyclic, and normalized area and $\ell$ as in [Proposition 32.1.3](#proposition-a-commutator-bound-and-division-after-a-flat-initial-jet). There are arbitrarily large $p$, such $B$, and unit vectors $e$ cyclic for $B(0)$, for which **both**

<a id="equation-unbounded-moving-derivatives-with-uniform-division-on-result"></a>

$$
\begin{aligned}
 \int\ell\ \max_{0\le j<p}\|B' B^j e\|^2\,dA&\ge c\log p,\\
 \int\ell\ \max_{0\le j<p}\|[B', B^j] e\|^2\,dA&\ge c\log p.
 \end{aligned}
\tag{32.1.12}
$$

 In particular even the powers as moving disk contractions attain the order of the squared estimate [(32.1.10)](#equation-a-commutator-bound-and-division-after-a-the-bound-for-the-commutator-2) for $d=1$, with the **fixed** scalar $f(z,w)=w$. For the commutator use [(32.1.9)](#equation-a-commutator-bound-and-division-after-a-the-bound-for-the-commutator) with the radial integration in [Proposition 32.1.3](#proposition-a-commutator-bound-and-division-after-a-flat-initial-jet). For every fixed row length and gap we can at the same time ensure, for **all** parents $F$ and $v\in H^2(\mathbb D)$,

<a id="equation-unbounded-moving-derivatives-with-uniform-division-on-result-2"></a>

$$
F(t,B(t)) y(t)=v(t)e,\qquad
        \|y\|_{H^2(\mathbb C^p)^m}\le C(m,\delta)\|v\|_{H^2}.
\tag{32.1.13}
$$

 The solution may depend on the parent. Thus the large moving cost need not give a bad inverse for that input.

<a id="part-unbounded-moving-derivatives-with-uniform-division-delays-on-a-cycle"></a>

#### (ii) Delays on a cycle

Fix $k\ge2$, let $s_i=4^{i-1}$ for $1\le i\le k$, $S=\sum s_i$, and $p=16\cdot4^k$, $n=p-1$. Index the basis $e_j$ by $0\le j<p$ cyclically. Put

$$
c_j=\sum_{\substack{1\le i\le k\\j<i}}s_i
       -\sum_{\substack{1\le i\le k\\p-1-j<i}}s_i,\qquad
 l_j=j+c_j,\qquad d_j=1+l_j-l_{j+1}.
$$

 Here $l_0=S,\ l_{p-1}=p-1-S$, all $0\le l_j\le n$. The nonnegative integers $d_j$ sum to $p$, with $d_{i-1}=s_i$ for $1\le i\le k$, a reflected group at the other end, and $d_{p-1}=p-2S$. In the Fourier basis $u_j=(\lambda_a^j/\sqrt p)_a$ of the $p$-th roots, $D=\operatorname{diag}(\lambda_a)$ has $D u_j=u_{j+1}$. Put

$$
\mathcal L=\bigoplus_j t^{l_j}H^2 u_j,\qquad
 \Theta e_j=t^{l_j}u_j,\qquad
 B_* e_j=t^{d_j} e_{j+1}.
$$

 Then $tD\Theta=\Theta B_*$, and $B_*^p=t^p I$. This limiting $B_*(0)$ is **not** cyclic.

Write $D_i=\sum_{a=1}^i s_a$. For $1\le i\le k$,

$$
B_*' B_*^{i-1} e_0=s_i t^{D_i-1}e_i,\qquad
 [B_*',B_*^{i-1}]e_0=(s_i-s_1)t^{D_i-1}e_i.
$$

 Use the disjoint annuli $1\le -s_i\log |t|\le2$. For the first expression the integral there is

$$
4\int_1^2 u\, e^{-2D_i u/s_i}\,du\ge c_0>0
$$

 since $D_i/s_i\le4/3$. For $i\ge2$ the second gives at least $9/16$ of this. Both estimates in [(32.1.12)](#equation-unbounded-moving-derivatives-with-uniform-division-on-result) follow for the limit.

<a id="part-unbounded-moving-derivatives-with-uniform-division-placing-this-cycle-in-the-closure-of-the-required-class"></a>

#### (iii) Placing this cycle in the closure of the required class

Work modulo $t^n\mathcal H$ in $\mathcal H=H^2(\mathbb C^p)$, restoring the whole tail whenever taking a subspace of $\mathcal H$. Start at $\mathcal L_0=\bigoplus_j t^j H^2 u_j$. The orbit under invertible diagonal analytic jets in the ray coordinates consists exactly of the $\mathcal L_a$ of [Theorem 31.1.3](cyclic-jets-and-extremal-polynomials.md#theorem-polynomial-inner-matrices-with-a-prescribed-power), by multiplication of the constant generator $u_0$ by the jet. Its closure in the finite Grassmannian is invariant under each such fixed invertible jet.

Make steps $r=k,k-1,\ldots,1$, in that order. At the start of step $r$ the offsets $c_j$ are as in [Proposition 32.1.4(ii)](#part-unbounded-moving-derivatives-with-uniform-division-delays-on-a-cycle) with just $i>r$ included. Thus on $j<r$ they are $C=\sum_{i>r}s_i$, and on $j\ge p-r$ they are $-C$. Set

$$
b=p-r,\qquad a=b-2C-s_r .
$$

 In particular $a\ge p/2$ and $a\ge2S$. Use the invertible jet $I+R t^a D^b$ and let $R\to+\infty$. It is diagonal in ray coordinates with constant term identity.

Here are the basis changes proving exactly what this limit does. For $j\ge r$, the target angular index is $j-r$, and $l_j+a\ge l_{j-r}$ by $|c_j|\le S$. For $j<r$ the target is $j+b$ and

$$
l_j+a=l_{j+b}-s_r .
$$

 Thus only the monomials of degrees $l_j,\ldots,l_j+s_r-1$ in these first $r$ coordinates have an image term outside the old subspace. For any monomial whose extra term lies inside the old subspace, that extra term is fixed by the jet modulo $t^n$, since $2a\ge n$, and can be subtracted. The exceptional monomials are replaced in the limit by the $s_r$ new monomials immediately below $l_{j+b}$, by dividing their images by $R$. They are distinct and outside the old space. This raises $l_j$ by $s_r$ for $j<r$, lowers $l_{j+b}$ by $s_r$ there, and changes no other thresholds. It proves the induction in the orbit closure, with constant dimension. In particular the desired $\mathcal L$ is in this closure. Successive limits can be approximated by single orbit elements in this finite-dimensional Grassmannian.

Choose orbit elements converging to $\mathcal L$. Their projections converge in norm, and so do the projections on their wandering spaces by $P_L-M_t P_L M_t^*$. Choose orthonormal bases of these spaces converging to the indicated columns of $\Theta$, by projection and Gram–Schmidt. The resulting inner $\Theta_\nu$ converge uniformly on the closed disk since the degrees are bounded by $n$ at this fixed $p$. By [(31.1.14)](cyclic-jets-and-extremal-polynomials.md#equation-polynomial-inner-matrices-with-a-prescribed-power-the-class-2) we obtain actual [(31.1.13)](cyclic-jets-and-extremal-polynomials.md#equation-polynomial-inner-matrices-with-a-prescribed-power-the-class) matrices $B_\nu$ with convergence of coefficients and derivatives to those of $B_*$, using $B_\nu=\Theta_\nu^* tD\Theta_\nu$ on the circle. Unit cyclic vectors $e_\nu\to e_0$ can be chosen since the cyclic determinant polynomial for each $B_\nu(0)$ is nonzero on a dense set. Retain [(32.1.12)](#equation-unbounded-moving-derivatives-with-uniform-division-on-result) with slack by convergence of the finitely many integral tests. This argument does not assert that cyclicity is a closed condition.

<a id="part-unbounded-moving-derivatives-with-uniform-division-a-simultaneous-division-check"></a>

#### (iv) A simultaneous division check

Let $B_{\rm fl}$ be the cycle with all its delay $p$ at $j=p-1$. With $\Delta_0=0,\ \Delta_j=\sum_{a=0}^{j-1}d_a$, the inner diagonal matrix $Q=\operatorname{diag}(t^{\Delta_j})$ satisfies

$$
B_* Q=Q B_{\rm fl},\qquad Q e_0=e_0 .
$$

 At the last edge this uses $\sum d_j=p$. By [(32.1.11)](#equation-a-commutator-bound-and-division-after-a-a-separate-division-estimate) with $d=p$, division on the flat cycle for $v e_0$ costs at most $C(m,\delta)\|v\|$. Multiplying all outputs by $Q$ gives this same cost on $B_*$ for that input. This argument also works from any one coordinate after cyclic reindexing.

For the actual matrices, uniformly over the parents, on the circle

$$
\|F(t,B_\nu)-F(t,B_*)\|\le2\|\Theta_\nu-\Theta\|.
$$

 This follows by unitary conjugation of the common diagonal row on the rays, whose norm is at most 1. Use the solution for $B_*$ on $B_\nu$ and correct the residual for input $v e_\nu$ by [(32.1.11)](#equation-a-commutator-bound-and-division-after-a-a-separate-division-estimate) with $d=1$. The residual norm is at most $(\|e_\nu-e_0\|+2 C(m,\delta)\|\Theta_\nu-\Theta\|_\infty)\|v\|$. For each fixed $p$ we can make this so small that even after multiplication by the bound in [(32.1.11)](#equation-a-commutator-bound-and-division-after-a-a-separate-division-estimate) the extra cost is at most $\|v\|$, simultaneously for all parents. This proves [(32.1.13)](#equation-unbounded-moving-derivatives-with-uniform-division-on-result-2).

<a id="part-unbounded-moving-derivatives-with-uniform-division-limits"></a>

#### (v) Limits

The monomial construction uses the crossing of a gap selected by a different power on each radial annulus. Every fixed power still obeys the bound in [Lemma 32.1.1(i)](#part-an-unbounded-derivative-trace-with-the-two-derivative-tests). The same moving test on homogeneous angular laws does not follow from the construction, which changes the generating jets on the rays. Also the flat comparison for individual coordinates does not combine into a bound for general superpositions by simply adding those solutions. One can ask whether the all-input problem on such delay cycles can be related exactly to the scalar monomial subspaces of [§22.1](fourier-projections-and-rectangles.md#section-fourier-subspaces-and-finite-sections), including an estimate in terms of the number of delay changes.

<a id="section-one-cycle-a-matching-and-the-tree-comparison"></a>

## 32.2. One cycle, a matching and the tree comparison

The matching model retains the full inverse cost. The corresponding infinite tree permits uniform division, and local normal comparison gives a sufficient condition for related Hardy estimates. A bound valid on the tree alone does not handle all returns in a finite cycle.

<a id="proposition-scalar-staircases-and-delay-cycles"></a>

### Proposition 32.2.1. Scalar staircases and delay cycles

The large moving tests of [Proposition 32.1.4](#proposition-unbounded-moving-derivatives-with-uniform-division-on-the-input) can coexist with uniform Hardy division on **all** inputs. We also identify the general scalar staircase problem inside the closure used there. This distinction matters because [Theorem 22.1.1](fourier-projections-and-rectangles.md#theorem-exact-division-cost-on-finite-arrays-of-fourier-subspaces) requires coefficient subspaces of arbitrary dimension.

<a id="part-scalar-staircases-and-delay-cycles-equality-at-a-fixed-parent"></a>

#### (i) Equality at a fixed parent

Let $F$ be any admissible parent in the bidisk algebra. Write $K$ for the Hardy right inverse cost of a row, equivalently the reciprocal lower norm of its Hilbert adjoint. On closed invariant subspaces this cost is finite by the individual algebra inverse. Define the following suprema of $K$.

- $K_{\rm st}$ uses the restrictions of multiplication by $F$ to scalar upper sets in $\mathbb N^2$, that is, the closed spans of the corresponding monomials in $H^2$. Both coordinate increments preserve each set.

- $K_{\rm path}$ uses $F(t,C(t))$ on $H^2(\mathbb C^q)$, with $C e_j=t^{d_j} e_{j+1}$ for $0\le j<q-1$, $C e_{q-1}=0$, and arbitrary integers $d_j\ge0$.

- $K_{\rm cyc}$ uses cycles $B e_j=t^{d_j}e_{j+1}$ of length $p$ with $d_j\ge0,\ \sum d_j=p$, taking indices cyclically.

- $K_{\rm sym}$ restricts the cycles to those of [Proposition 32.1.4(ii)](#part-unbounded-moving-derivatives-with-uniform-division-delays-on-a-cycle) with **arbitrary** $k\ge1$ and $s_i\ge0$ integral and any $p\ge 8(k+S+1)$, $S=\sum s_i$. Only the delays from that construction enter, with the length now free.

Then

<a id="equation-scalar-staircases-and-delay-cycles-equality-at-a-fixed-parent"></a>

$$
K_{\rm st}=K_{\rm path}=K_{\rm cyc}=K_{\rm sym}.
\tag{32.2.1}
$$

 Every cycle in the last family lies in the coefficientwise closure of actual [(31.1.13)](cyclic-jets-and-extremal-polynomials.md#equation-polynomial-inner-matrices-with-a-prescribed-power-the-class) at that same length. This follows from [Proposition 32.1.4(iii)](#part-unbounded-moving-derivatives-with-uniform-division-placing-this-cycle-in-the-closure-of-the-required-class): the displayed size condition on $p$ guarantees $a\ge p/2,\ a\ge2S$ at every step, and a step with $s_r=0$ is unnecessary.

For the path equality, at each nonempty $w$-level $j$ of a staircase the allowed $z$-degrees start at some $a_j$, nonincreasing in $j$. Ignore leading empty levels. Identify $z^{l+a_j} w^j$ with $t^l e_j$. The delays are $a_j-a_{j+1}$, and every finite path occurs on an initial segment by taking $a_{q-1}=0$ and continuing with zeros. The adjoints on the initial segment agree exactly with those for the path by forward invariance of the omitted tail. Finite-level targets are dense. This proves equality.

To bound cycles by paths, take the bilateral shift chain with $j\in\mathbb Z$ and $p$-periodic delays. For a finite-coordinate polynomial input to the adjoint and a polynomial row, a finite path containing all backward steps gives exactly the same norm. For $F$ pass by uniform approximation: all these pairs of shifts admit the contractive calculus, either by the monomial models (with Laurent powers on the bilateral chain), or boundary evaluation of the shift matrices. More explicitly, on the bilateral chain take successively longer finite paths containing the input. Polynomial approximation shows convergence of their adjoint norms for $F$, so the lower bound for $F$ passes. Now Fourier transform in the number of periods. This gives the direct integral of the cycles with an extra phase on the last edge. The lower bound holds at **every** phase by continuity of the adjoint on each fixed input, first for polynomial symbols and then for $F$. Take phase one.

Finally, for a path of length $q\ge2$ use $k=q-1,\ s_i=d_{i-1}$ in the last family. Given a polynomial input supported on this initial path, take $p$ large enough that $p-2S$ is greater than its $t$-degree. Every backward step past index zero then vanishes because of the delay at $p-1$; earlier adjoint steps only decrease the $t$-degree. Thus on these inputs the full adjoint for the cycle agrees exactly with that for the path, by polynomials and uniform approximation. The one-site path embeds by adding a site. Density gives $K_{\rm path}\le K_{\rm sym}$. The opposite inclusion needed in [(32.2.1)](#equation-scalar-staircases-and-delay-cycles-equality-at-a-fixed-parent) is immediate.

<a id="part-scalar-staircases-and-delay-cycles-strengthening"></a>

#### (ii) Strengthening [(32.1.13)](#equation-unbounded-moving-derivatives-with-uniform-division-on-result-2)

On the specific examples with $s_i=4^{i-1},\ p=16\cdot4^k$ of [Proposition 32.1.4](#proposition-unbounded-moving-derivatives-with-uniform-division-on-the-input), the matrices in [(32.1.12)](#equation-unbounded-moving-derivatives-with-uniform-division-on-result) may be chosen so that

<a id="equation-scalar-staircases-and-delay-cycles-strengthening"></a>

$$
K(B)\le C(m,\delta)\qquad\text{for all parents}.
\tag{32.2.2}
$$

 We use [(22.7.1)](fourier-projections-and-rectangles.md#equation-a-uniform-bound-for-arrays-with-few-the-bound)–[(22.7.3)](fourier-projections-and-rectangles.md#equation-a-uniform-bound-for-arrays-with-few-truncating-multiplication-by-a-bounded-function-2), which concern the number of row changes on each dyadic annulus about a chosen cut. This is where the particular delays matter.

Delete the last edge of the limit cycle to get a path $C$. Split its indices into the first half and the second half. On the first half the cumulative delays $D_j$ from the start there have distinct positive values $1,1+4,\ldots,S$. In the notation of [Proposition 22.7.1(iv)](fourier-projections-and-rectangles.md#part-a-uniform-bound-for-arrays-with-a-family-of-shifts-with-unrestricted-multiplicity) take the threshold $-D_j$ at level $j$, extending by the final constant threshold. Their distinct positive distances from zero increase by a factor at least four, and the dyadic count in [(22.7.1)](fourier-projections-and-rectangles.md#equation-a-uniform-bound-for-arrays-with-few-the-bound) with cut zero is bounded. Thus division on this first path has a uniform cost after projecting off the extension. For the second half take cumulative delays from its own start. They stay zero at first, then increase by $s_k,s_{k-1},\ldots,s_1$, ending at $S$. For thresholds $-D_j$ the distinct positive distances from the cut $-S$ are again among $1,1+4,\ldots,S$. The convention using distance plus one on the right changes the dyadic count by at most an absolute factor. This gives the same uniform conclusion. In both applications only a bounded number of distinct rows occurs on each dyadic interval, counting the zero row as well.

The full path row is block lower triangular with these two diagonal rows, because the second half is forward invariant. Its norm is at most 1 by the contraction calculus at each $t$ (or by the staircase realization). Solve the first part, subtract its output in the second part, and solve the remaining second part. This has uniform cost. Now $F(t,B_*)$ differs from the path row by a term divisible by $t^{p-2S}$, by the omitted edge. This follows first for polynomials and then by uniform approximation. For the passage to [(31.1.13)](cyclic-jets-and-extremal-polynomials.md#equation-polynomial-inner-matrices-with-a-prescribed-power-the-class) matrices $B_\nu$ use the approximate comparison of [Proposition 32.1.3(ii)](#part-a-commutator-bound-and-division-after-a-separate-division-estimate), or the following direct argument. The tail $t^{p-1}$ has uniform division on $B_*$ by $t^{p-1}\Theta^{-1}$ just as in [Proposition 32.1.3](#proposition-a-commutator-bound-and-division-after-a-flat-initial-jet), since the thresholds lie in $[0,p-1]$. Apply that proof with the path as comparison and $d=p-2S\ge p/2$ to obtain uniform division on $B_*$. By [Proposition 32.1.4(iv)](#part-unbounded-moving-derivatives-with-uniform-division-a-simultaneous-division-check) the actual rows converge in multiplier norm uniformly over all parents for fixed $p$, so the adjoint lower bound persists up to a factor two. This proves [(32.2.2)](#equation-scalar-staircases-and-delay-cycles-strengthening) simultaneously with [(32.1.12)](#equation-unbounded-moving-derivatives-with-uniform-division-on-result).

[(22.7.4)](fourier-projections-and-rectangles.md#equation-a-uniform-bound-for-arrays-with-few-a-family-of-shifts-with-unrestricted) already gives a nondecaying energy example on a noncyclic path. [Proposition 32.1.4](#proposition-unbounded-moving-derivatives-with-uniform-division-on-the-input) and [(32.2.2)](#equation-scalar-staircases-and-delay-cycles-strengthening) put the growing **integrated maximum** and its commutator version inside the exact prescribed-power class, with uniform division preserved. A proof using the algebraic identities of [Theorem 31.1.3](cyclic-jets-and-extremal-polynomials.md#theorem-polynomial-inner-matrices-with-a-prescribed-power) alone cannot require a uniform estimate for either maximum.

<a id="part-scalar-staircases-and-delay-cycles-remaining-distinction"></a>

#### (iii) Remaining distinction

The path identification at a fixed parent is exact. For vector coefficient subspaces of [§22.1](fourier-projections-and-rectangles.md#section-fourier-subspaces-and-finite-sections) the corresponding edge entries are inner matrices recording inclusions of two nested shift-invariant spaces. They need not be simultaneously diagonal in the intermediate fibers. Uniform scalar estimates, even if proved, would still need a passage through these changes of basis. One possibility is to realize general finite coefficient arrays by products of elementary orthogonal projection delays and identify what estimate at just one delay per edge would suffice.

<a id="theorem-one-permutation-cycle-and-a-perfect-matching"></a>

### Theorem 32.2.2. One permutation cycle and a perfect matching

There is a discrete test of the **full** cost with only one type of two-coordinate operation. We avoid any inference that orthogonal projections at different edges commute.

<a id="part-one-permutation-cycle-and-a-perfect-exact-test"></a>

#### (i) Exact test

Let $N$ be even and $S_N e_i=e_{i+1\bmod N}$. Let $\tau$ be a perfect matching of its indices, also denoting by $\tau$ the permutation matrix interchanging the two endpoints of every matched pair. Form

<a id="equation-one-permutation-cycle-and-a-perfect-matching-exact-test"></a>

$$
C_\tau(t)=S_N\left(\frac{I+\tau}2+t\frac{I-\tau}2\right),
 \qquad
 K_p(F;\tau)=
 \left(\inf_{\|x\|_{H^2(\mathbb C^N)}=1}
         \|M_{F(t,C_\tau(t)^p)}^*x\|\right)^{-1}.
\tag{32.2.3}
$$

 For every fixed admissible parent $F$ of any length and $p\ge2$, with $L_p$ of [(31.1.7)](cyclic-jets-and-extremal-polynomials.md#equation-an-exact-jet-cost-on-one-cyclic-the-finite-target-and-the-limit),

<a id="equation-one-permutation-cycle-and-a-perfect-matching-exact-test-2"></a>

$$
L_p\le\sup_{N,\tau} K_p(F;\tau)\le C_F,\qquad
             C_F=\lim_{p\to\infty}\sup_{N,\tau} K_p(F;\tau).
\tag{32.2.4}
$$

 The lower bound works even if for this $p$ every matched distance must be divisible by an arbitrarily prescribed multiple $L$ of $p^2$, with $L\mid N$. One can in particular make every matched cyclic distance as large as desired. No restriction on the size needed for $N$ is asserted.

The upper bound holds since $C_\tau$ is unitary on the circle, by evaluating any algebra inverse in the same calculus. The limit then follows from the lower bound by [(31.1.8)](cyclic-jets-and-extremal-polynomials.md#equation-an-exact-jet-cost-on-one-cyclic-the-finite-target-and-the-limit-2). Consequently a uniform Hardy lower bound for $F(t,C_\tau(t))$ with **first power** for all parents of the given class is already equivalent to the uniform corona theorem for that class. Indeed $F(t,w^p)$ is in the same class on the whole closed bidisk. At a fixed parent the power is retained in [(32.2.4)](#equation-one-permutation-cycle-and-a-perfect-matching-exact-test-2).

<a id="part-one-permutation-cycle-and-a-perfect-an-exact-finite-cycle-with-one-rank-one-projection-per"></a>

#### (ii) An exact finite cycle with one rank-one projection per edge

Start from any $p$-by-$p$ matrix $B$ of [(31.1.13)](cyclic-jets-and-extremal-polynomials.md#equation-polynomial-inner-matrices-with-a-prescribed-power-the-class). Write $T_P(t)=I-P+tP$. Then

<a id="equation-one-permutation-cycle-and-a-perfect-matching-an-exact-finite-cycle-with-one"></a>

$$
B(t)=U T_{P_{p-1}}(t)\cdots T_{P_0}(t),
                   \qquad U^p=I,
\tag{32.2.5}
$$

 where $U=B(1)$ and all $P_i$ project orthogonally onto lines. To see this, $\det B$ is a unimodular constant times $t^p$ by the power identity. Take any line of the kernel at zero, divide off its factor on the right, and repeat. Each division is analytic since the pole in $T_P^{-1}=I-P+t^{-1}P$ cancels. The determinant order drops by one, and the new matrix is polynomial inner. At order zero it and its analytic inverse are contractive in the disk, hence it is a constant unitary.

Use a cycle of $p^2$ layers with fiber $\mathbb C^p$ and, on edge $bp+j$ to the next layer, put $T_{P_j}$, except that at $j=p-1$ put $U T_{P_j}$. All layers are indexed starting at zero. The resulting inner matrix $W(t)$ has $W^p$ on layers divisible by $p$ equal to the cyclic shift of $p$ layers with common weight $B(t)$. These layers reduce $W^p$, and within them the constant-in-layer subspace reduces it with restriction $B(t)$. These reducing spaces are fixed in $t$. Thus the Hardy cost of $F(t,W^p)$ is at least $K(B)$ of [Theorem 31.1.3](cyclic-jets-and-extremal-polynomials.md#theorem-polynomial-inner-matrices-with-a-prescribed-power).

By constant unitary changes of basis on the layers remove every $U$, conjugating $P_j$ to $U^{-b}P_j U^b$ on edge $bp+j$: take old coordinates equal to $U^b$ times new there. The last edge is consistent because $U^p=I$. We have only factors $T_P$ on the edges. Write $q=p^2$.

<a id="part-one-permutation-cycle-and-a-perfect-simultaneous-approximation-by-matchings"></a>

#### (iii) Simultaneous approximation by matchings

For any finite list of orthogonal projections $P_i$ on a fixed $\mathbb C^d$, there are even sizes $D$, isometries $J:\mathbb C^d\to\mathbb C^D$, and perfect matchings $\tau_i$ on the **same** $D$ indices such that

<a id="equation-one-permutation-cycle-and-a-perfect-matching-simultaneous-approximation-by-matchings"></a>

$$
\max_i\|\tau_i J-J(I-2P_i)\|\to0.
\tag{32.2.6}
$$

 Here the sequence depends only on the finite list. Use rotation-invariant probability on the complex unit sphere and the isometry $v\mapsto\sqrt d\,\langle v,u\rangle$ into its second norm (linear in $v$). Reflection $R_i=I-2P_i$ acts on these functions by the change $u\mapsto R_i u$. The isometry follows by unitary invariance and trace.

Partition the sphere into finitely many measurable cells of diameter at most $\epsilon$, with positive masses $w_a$, up to null sets, and fix a representative $u_a$ in each. Make $D_a$ copies of $u_a$, where $\sum D_a=D$, $D$ is even and $D_a$ is a floor or ceiling of $D w_a$. Use the map with coordinate $\sqrt{d/D}\,\langle v,u_a\rangle$ on each copy. Its Gram matrix tends to identity as $\epsilon\to0$ and $D$ is taken sufficiently large for each partition, by the sphere integral and the uniform Lipschitz bound at fixed $d$.

For each $i$ use the symmetric table $w_{ab}=\Pr\{u\text{ in }a,\ R_i u\text{ in }b\}$, with row sums $w_a$. Between distinct cells match $\lfloor D w_{ab}\rfloor$ pairs, counting each unordered pair of cells once. Within a cell use the largest even number of copies no greater than $D w_{aa}$ and match them in pairs. The number used from $a$ is at most $\lfloor D w_a\rfloor$. The total remaining is even and bounded by a constant times the square of the number of cells. Pair those copies arbitrarily. At every prescribed pair, the representatives satisfy $\|R_i u_a-u_b\|\le2\epsilon$, and at the leftover pairs use 2. This proves [(32.2.6)](#equation-one-permutation-cycle-and-a-perfect-matching-simultaneous-approximation-by-matchings) for the approximate isometry. Correcting by the inverse square root of its Gram matrix changes it by $o(1)$, so the conclusion holds for isometries. The common map is unaffected by the separate choices of the matchings.

Apply this with $d=p$ to the $q$ edges of [Theorem 32.2.2(ii)](#part-one-permutation-cycle-and-a-perfect-an-exact-finite-cycle-with-one-rank-one-projection-per). Replace each $T_{P_i}$ by $T_{(I-\tau_i)/2}$, obtaining a cycle $\widetilde W$ on $q$ layers with fiber $\mathbb C^D$. The layerwise isometry $J_q$ approximately intertwines the two inner matrices **and their adjoints** uniformly on the circle, by [(32.2.6)](#equation-one-permutation-cycle-and-a-perfect-matching-simultaneous-approximation-by-matchings) and self-adjointness of the projections. The same holds for the $p$-th powers and for $F$ evaluated there, by polynomial approximation at fixed $p,F$. The circle estimates pass to the Hardy adjoints by projection, since $J_q$ is constant. Testing on $J_q x$ for any unit Hardy input $x$ gives in the limit a lower bound on the supremum of these costs by the cost before replacement. Increasing dimension causes no loss in the approximation of $F$, by boundary unitarity.

<a id="part-one-permutation-cycle-and-a-perfect-one-cycle-in-place-of-parallel-shifts"></a>

#### (iv) One cycle in place of parallel shifts

The forward permutation in $\widetilde W$ has $D$ cycles of length $q$. Fix $D$ and take a length $R$ divisible by $L$, tending to infinity. On layers $0,\ldots,R-1$ repeat the matchings with period $q$. The forward permutation preserves the fiber index until the final edge, where it increments this index modulo $D$ on returning to layer zero. In the enumeration $aR+j$ with $a$ the fiber index and $j$ the layer, it is exactly $S_{DR}$, and every matched distance is divisible by $R$. The matchings always act **before** the forward step.

With no increment at the final edge, periodic repetition of a vector from the $q$ layers, normalized by $\sqrt{q/R}$, gives an exact reducing copy of $\widetilde W$. With the increment it gives an approximate one. The errors in either intertwining on this copy have operator norm at most $2\sqrt{q/R}$ on the circle, since only one layer contributes. As in [Theorem 32.2.2(iii)](#part-one-permutation-cycle-and-a-perfect-simultaneous-approximation-by-matchings) this suffices for the Hardy adjoints with fixed parent and power. Taking $R\to\infty$, then the approximation in [Theorem 32.2.2(iii)](#part-one-permutation-cycle-and-a-perfect-simultaneous-approximation-by-matchings) arbitrarily fine, then taking the supremum over $B$ in [(31.1.16)](cyclic-jets-and-extremal-polynomials.md#equation-polynomial-inner-matrices-with-a-prescribed-power-exact-limit) proves [(32.2.4)](#equation-one-permutation-cycle-and-a-perfect-matching-exact-test-2).

<a id="part-one-permutation-cycle-and-a-perfect-checks-and-direction"></a>

#### (v) Checks and direction

At $t=1$ the two-coordinate factor is identity and at $t=-1$ it interchanges a pair. At $t=0$ it averages the two coordinates. It acts by 1 on their sum and by $t$ on their difference. The absolute values of the two entries in a row can have sum greater than 1 on the circle; an argument by scalar stochastic domination throughout the disk would therefore need a further estimate. The reduction uses only the linear Hilbert action, and does not purport to approximate noncommuting reflections in norm by commuting ones. One possibility is to distinguish the effects of successive matchings by the geometry of their pairs, and to check what counts of the noncommuting steps allow uniform division.

<a id="proposition-hardy-division-from-local-normal-approximations"></a>

### Proposition 32.2.3. Hardy division from local normal approximations

We give a sufficient estimate for all lengths in the disk matrix formulation. It uses the derivative of the row itself. The unbounded moving test in [Proposition 32.1.4](#proposition-unbounded-moving-derivatives-with-uniform-division-on-the-input) is not required.

<a id="part-hardy-division-from-local-normal-approximations-statement"></a>

#### (i) Statement

Let $E$ be a finite-dimensional complex Hilbert space, $A=(A_1,\ldots,A_m)$ a row of matrix functions holomorphic on a neighborhood of the closed disk with $\|A_j\|\le1$ on the disk, commuting pointwise. Suppose that at every point of the closed disk there are $B_j$ of norm $\le K$ with $\sum A_j B_j=I$ and every $B_j$ commuting with every $A_i$. No regularity of this selection is assumed.

Put $u=1-|t|$. Assume that at each interior $t$ there are $2m$ matrices $N_j,D_j$ in one commutative self-adjoint matrix algebra (allowed to depend on the point) such that

<a id="equation-hardy-division-from-local-normal-approximations-statement"></a>

$$
\max_j(\|A_j(t)-N_j\|+\|u A_j'(t)-D_j\|)\le\epsilon(u),\qquad
    0\le\epsilon\le C_0,\qquad J^2=\int_0^1\epsilon(u)^2\,\frac{du}{u}<\infty .
\tag{32.2.7}
$$

 Then for every $x\in H^2(E)$ there is $y\in H^2(E)^m$ with

<a id="equation-hardy-division-from-local-normal-approximations-statement-2"></a>

$$
A y=x,\qquad \|y\|\le C(1+J^2)\|x\|.
\tag{32.2.8}
$$

 Here $C$ depends only on $m,K,C_0$, independent of matrix size. It suffices in [(32.2.7)](#equation-hardy-division-from-local-normal-approximations-statement) to have at each $t$ an analytic row on $|s-t|<u/2$ taking all its entries in one such algebra and approximating $A(s)$ to $\epsilon(u)$ throughout this disk, up to an absolute change in constants. This follows at once by Cauchy's formula.

<a id="part-hardy-division-from-local-normal-approximations-energy-for-words-of-operators"></a>

#### (ii) Energy for words of operators

On $\mathcal E=\bigoplus_{k=0}^m E\otimes\bigwedge^k\mathbb C^m$ let $d=\sum A_j\otimes\iota_j$ be the Koszul differential, $\iota_j$ contraction by the $j$-th basis covector. We have $d^2=0$ and at every point $dL+Ld=I$ with $L=\sum B_j\otimes(e_j\wedge\,\cdot\,)$. Thus

$$
S=dd^*+d^*d\ge c(m,K)I,\qquad T=d^* S^{-1},\qquad dT+Td=I .
$$

 Indeed pair the first homotopy with a unit vector to bound 1 by $mK(\|dv\|+\|d^*v\|)$; $d$ commutes with $S$. These formulas give a smooth $T$ without differentiating $L$.

Call an undifferentiated word any product of a bounded fixed number of $d,d^*,S^{-1}$ and constant operators on the exterior factor of norm at most one, including identities and degree projections. Constants below may depend on this fixed number. With normalized area, $\ell=\log(1/|t|^2)$, for such a word $V$ and an analytic or anti-analytic vector $f$ of finite boundary second norm,

<a id="equation-hardy-division-from-local-normal-approximations-energy-for-words-of-operators"></a>

$$
\int\ell\big(\|d' V f\|^2+\|(d')^* V f\|^2\big)\,dA
               \le C (1+J^2)\|f\|_{L^2(\mathbb T)}^2 .
\tag{32.2.9}
$$

 For a single component put $Z=A_j'\otimes I$. Both $Z,Z^*$ commute past $V$ at cost at most $C\epsilon(u)/u$ in operator norm. In fact $u A_j'$ and $A_i,A_i^*$ are within $\epsilon$ of commuting operators of bounded norm, by Cauchy's estimate and [(32.2.7)](#equation-hardy-division-from-local-normal-approximations-statement). For $S^{-1}$ use $[Z,S^{-1}]=-S^{-1}[Z,S]S^{-1}$. Similarly

$$
|\|Zf\|-\|Z^*f\||\le 2\epsilon(u)\|f\|/u
$$

 by normality of $D_j$. For analytic $f$, $\int\ell\|Z f\|^2\le4\|f\|^2$ follows by differentiating $(A_j\otimes I) f$ and using $\int\ell\|f'\|^2=\|f\|^2-\|f(0)\|^2$. For anti-analytic $f$ the same assertion with $Z^*$ follows by conjugation, using the analytic transpose. The extra error has integrated square at most $C(C_0^2+J^2)\|f\|^2$, by the radial means and $\ell\le C u$ for $|t|\ge1/2$. This proves [(32.2.9)](#equation-hardy-division-from-local-normal-approximations-energy-for-words-of-operators) after finite summation.

<a id="part-hardy-division-from-local-normal-approximations-one-moment-equation"></a>

#### (iii) One moment equation

It suffices to treat polynomial $x$ in degree zero. Put

$$
v=T x,\qquad g=T(\bar\partial T)x .
$$

 Thus $d v=x,\ d\bar\partial v=0,\ d g=\bar\partial v$. The second equation uses holomorphy of $d$, and the last uses the homotopy. For every analytic polynomial row $h$ acting on degree two we have

<a id="equation-hardy-division-from-local-normal-approximations-one-moment-equation"></a>

$$
\left|\int_{\mathbb D} h g\,dA\right|
                  \le C (1+J^2)\|x\|_2\|h\|_2 .
\tag{32.2.10}
$$

 Indeed integrate as $\int \ell\,\partial(t h g)\,dA$, since $\partial\ell=-1/t$, the outer boundary term vanishes and the small circular boundary term tends to zero. The terms with $h$ or $h'$ multiplying $g$ are bounded by Cauchy–Schwarz and [(32.2.9)](#equation-hardy-division-from-local-normal-approximations-energy-for-words-of-operators), since $\bar\partial T$ is a sum of words with one $(d')^*$, and $\int\ell(\|h\|^2+\|h'\|^2)\le2\|h\|_2^2$.

When the derivative hits $x$, use $\int\ell\|x'\|^2\le\|x\|_2^2$ and move the single differentiated letter, with its preceding word, to $h^*$, which is anti-analytic. All other terms are of the form

$$
h V_0 Z_1 V_1 Z_2 V_2 x,
       \qquad \{Z_1,Z_2\}=\{d',(d')^*\}
$$

 with order allowed to vary. This follows by the inverse derivative formula for $S^{-1}$; no second derivative of a holomorphic entry occurs since $\partial(d')^*=0$. Pair $Z_1^* V_0^* h^*$ with the other side and apply [(32.2.9)](#equation-hardy-division-from-local-normal-approximations-energy-for-words-of-operators) there and to $Z_2 V_2 x$, using boundedness of $V_1$. This proves [(32.2.10)](#equation-hardy-division-from-local-normal-approximations-one-moment-equation).

By Hilbert duality choose a degree-two boundary vector $b$ with $\|b\|_2\le C(1+J^2)\|x\|_2$ and

$$
\int_{\mathbb T} t h b\,dm
                          =\int_{\mathbb D} h g\,dA
$$

 for every such $h$. This is the bounded functional on $t H^2$ with row values, using the bilinear pairing. For any polynomial row $a$ on degree one, the identity also applies to $h=a d$ by uniform approximation and smoothness of $g$. Hence

$$
\int_{\mathbb T} t a(v-d b)\,dm
        =\int_{\mathbb D} a(\bar\partial v-d g)\,dA=0
$$

 by Stokes with the indicated normalizations. Thus $y=v-d b$ on the boundary is analytic, $d y=x$, and it has [(32.2.8)](#equation-hardy-division-from-local-normal-approximations-statement-2). When $m=1$ degree two is zero and the same formulas apply. General $x$ follows by polynomial approximation and weak compactness.

<a id="part-hardy-division-from-local-normal-approximations-use-and-gap"></a>

#### (iv) Use and gap

For $A=F(t,W(t))$ with $F$ an algebra parent and $W$ a matrix inner polynomial, pointwise commuting inverses come from the scalar disk corona solutions for each frozen first variable evaluated at the contraction $W(t)$. One may apply the proof to polynomial parents with a fixed smaller gap, and pass to the limit if the constants in [(32.2.7)](#equation-hardy-division-from-local-normal-approximations-statement) are uniform under approximation. The hypotheses on the derivative or on a whole small disk are important. Normality just on the boundary has no quantitative rate uniform over the matrices. One can ask whether frequency concentration of all powers of $W$ yields [(32.2.7)](#equation-hardy-division-from-local-normal-approximations-statement) without dependence on the degree of $F$.

<a id="proposition-dyadic-derivative-deviations-of-inner-powers"></a>

### Proposition 32.2.4. Dyadic derivative deviations of inner powers

[Proposition 32.2.3](#proposition-hardy-division-from-local-normal-approximations) gives uniform division on the following matrix class for all parent lengths. The hypothesis is on the powers of just the matrix inner function and the estimate is uniform in both degrees of the row. We use positive slope; the constants are allowed to depend on it.

<a id="part-dyadic-derivative-deviations-of-inner-powers-result"></a>

#### (i) Result

Take a finite square polynomial inner function $W(t)$ and $c>0$. For dyadic $M=1,2,4,\ldots$ put

<a id="equation-dyadic-derivative-deviations-of-inner-powers-result"></a>

$$
\Delta_M=M^{-1}\sup_{|t|=1}
          \|t(W^M)'(t)-c M W(t)^M\|,\qquad
 J^2=\sum_M\Delta_M^2 .
\tag{32.2.11}
$$

 For every algebra parent of length $m$ and closed-bidisk gap $\delta$, the Hardy right inverse cost satisfies

<a id="equation-dyadic-derivative-deviations-of-inner-powers-result-2"></a>

$$
K(F(t,W(t)))\le C_{m,\delta,c}(1+J^2).
\tag{32.2.12}
$$

 In particular if all dyadic powers have Taylor indices within $C M^\alpha$ of $cM$, for any fixed $0\le\alpha<1$, there is a bound depending only on $m,\delta,c,C,\alpha$. Indeed multiply the boundary polynomial by $t^{-\lfloor cM\rfloor}$. It has frequencies in $[-D,D]$, $D=\lceil C M^\alpha\rceil+1$, and norm 1. Its angular derivative has norm at most $C' D$: extend in complex angle, bound by $e^{D|\Im\theta|}$ by the maximum principle on either side, and use Cauchy's estimate. Thus $\Delta_M\le C'' M^{\alpha-1}$. The square sum in [(32.2.11)](#equation-dyadic-derivative-deviations-of-inner-powers-result) allows other rates too.

<a id="part-dyadic-derivative-deviations-of-inner-powers-passing-from-one-power-at-a-time-to-bounded-polynomials"></a>

#### (ii) Passing from one power at a time to bounded polynomials

Put $E_M=M^{-1}\sum_{L\le M} L\Delta_L$ with dyadic indices. By convolution with the geometric sequence, $\sum E_M^2\le4 J^2$. For a scalar polynomial $g$ of degree at most $2M$ the analytic function

$$
\mathcal D_g(t)=t(g(W(t)))'-c W(t) g'(W(t))
$$

 satisfies

<a id="equation-dyadic-derivative-deviations-of-inner-powers-passing-from-one-power-at-a"></a>

$$
\|\mathcal D_g\|_\infty
                               \le C M E_M\|g\|_\infty .
\tag{32.2.13}
$$

 The constant is absolute. Estimating all its Taylor terms separately could lose a factor growing with $M$.

Fix a boundary point. Write $V=W(t)$, $H=tW'(t)V^*-cI$, self-adjoint by boundary unitarity. Put $\mathcal U Z=VZV^*$ and $S_j=\sum_{a=0}^{j-1}\mathcal U^a H$, $S_0=0$. The product rule gives $S_j=(t(W^j)'-c j W^j)V^{*j}$. For $j\le M$, binary decomposition into intervals of dyadic lengths, each length used at most once, gives $\|S_j\|\le M E_M$. Now

$$
H=(I-\mathcal U)X+Y,\qquad X=\frac1M\sum_{j=0}^{M-1} S_j,\qquad
                           Y=S_M/M .
$$

 The derivative of the polynomial map $V\mapsto g(V)$ in direction $HV$ is exactly $\mathcal D_g$. The first part gives $[X,g(V)]$. For the second part differentiate $g(e^{izY}V)$ at $z=0$. On $|z|=1/(2M\|Y\|)$ its norm is at most $e\|g\|_\infty$, by applying the contraction inequality after scaling the argument by $e^{-1/(2M)}$ and using the polynomial growth bound outside the unit circle. The case $Y=0$ needs no estimate. Thus the derivative in direction $YV$ has norm $\le2e M\Delta_M\|g\|_\infty$. This proves [(32.2.13)](#equation-dyadic-derivative-deviations-of-inner-powers-passing-from-one-power-at-a) on the circle and then in the disk.

<a id="part-dyadic-derivative-deviations-of-inner-powers-freezing-the-unitary-on-a-local-disk"></a>

#### (iii) Freezing the unitary on a local disk

Choose $M_0$ dyadic with $\Delta_{M_0}\le\eta_c$ and $\log M_0\le C_c(1+J^2)$, possible by counting if $J<\infty$. Take $\eta_c>0$ sufficiently small below. For $0<u=1-|t|\le1/(8 M_0)$, $\zeta=t/|t|$, and $|s-t|<u/2$, define

$$
V_s=(s/\zeta)^c W(\zeta)
$$

 by the local branch with argument near zero. For $g$ as above,

<a id="equation-dyadic-derivative-deviations-of-inner-powers-freezing-the-unitary-on-a-local"></a>

$$
\|g(W(s))-g(V_s)\|\le C u M E_M\|g\|_\infty .
\tag{32.2.14}
$$

 Use a path from $\zeta$ along the circle to $s/|s|$ and then radially to $s$, of length $O(u)$. On it $|s/\xi|\le1$. The derivative in $\xi$ of $g((s/\xi)^c W(\xi))$ is $\mathcal D_{g_\xi}(\xi)/\xi$ where $g_\xi(w)=g((s/\xi)^c w)$ is frozen in taking $\mathcal D$. Its norm on the scalar disk is at most $\|g\|_\infty$. This proves [(32.2.14)](#equation-dyadic-derivative-deviations-of-inner-powers-freezing-the-unitary-on-a-local).

We also have

<a id="equation-dyadic-derivative-deviations-of-inner-powers-freezing-the-unitary-on-a-local-2"></a>

$$
\|W(s)^a\|+\|V_s^a\|\le C_c e^{-c' u a}
                                             \quad(a\ge0).
\tag{32.2.15}
$$

 For the first term, take the radial path from $s/|s|$ to $s$ and $g(w)=w^{M_0}$. In [(32.2.13)](#equation-dyadic-derivative-deviations-of-inner-powers-passing-from-one-power-at-a) for this one monomial the bound is $M_0\Delta_{M_0}$ directly. Writing $v=1-|s|$ gives

$$
\|W(s)^{M_0}\|\le |s|^{c M_0}+2v M_0\eta_c
                              \le1-c'' v M_0 ,
$$

 since $0<v M_0<1$ and $1-e^{-c x}\ge(1-e^{-c})x$ there. Choose $2\eta_c<(1-e^{-c})/2$. Iterate in groups of $M_0$ and use contraction on the leftover factors. The $V_s$ assertion is direct. This step uses the smallness of just one dyadic deviation.

For a scalar contraction $f$ in the bidisk algebra, split $f(s,w)$ into smooth dyadic $w$-pieces $g_M(w)$, the first supported up to 2 and each other one on $[M/2,2M]$, all of norm bounded absolutely. For example use a smooth even cutoff equal to one through 1 and zero past 2, at scale 1 followed by successive dyadic differences. The circle kernel norms are uniformly bounded by summation by parts. For $M\ge4$ factor $g_M=w^{M/4} w^{M/4} b_M$; $\|b_M\|_\infty=\|g_M\|_\infty$. Compare the three factors successively using [(32.2.14)](#equation-dyadic-derivative-deviations-of-inner-powers-freezing-the-unitary-on-a-local). At each difference there is at least one remaining large power, so [(32.2.15)](#equation-dyadic-derivative-deviations-of-inner-powers-freezing-the-unitary-on-a-local-2) gives

<a id="equation-dyadic-derivative-deviations-of-inner-powers-freezing-the-unitary-on-a-local-3"></a>

$$
\|f(s,W(s))-f(s,V_s)\|
           \le C_c\sum_M u M e^{-c' u M/4} E_M=:\epsilon_1(u).
\tag{32.2.16}
$$

 The two small scales are absorbed by increasing the constant. The equality of the summation with the original analytic calculus follows by uniform approximation, or first take $f$ polynomial. The error estimate holds also for all $s$ in the indicated local disk with the same central $u$. The square integral of $\epsilon_1$ against $du/u$ from 0 to 1 is at most $C_c J^2$: the sum of $u M e^{-c' u M/4}$ is uniformly bounded, so apply weighted Cauchy–Schwarz and integrate each weight.

<a id="part-dyadic-derivative-deviations-of-inner-powers-completing-the-estimate"></a>

#### (iv) Completing the estimate

For fixed $t$ the comparison row $F(s,V_s)$ is analytic throughout the local disk and belongs to the commutative self-adjoint algebra generated by the one unitary $W(\zeta)$. Its entries are contractive. Take the lesser of 2 and the bound [(32.2.16)](#equation-dyadic-derivative-deviations-of-inner-powers-freezing-the-unitary-on-a-local-3), and then Cauchy's estimate, to get [(32.2.7)](#equation-hardy-division-from-local-normal-approximations-statement) with an absolute $C_0$. For $u>1/(8M_0)$ compare to zero and use the ordinary Cauchy bound; the additional square integral is $O(1+\log M_0)$. At each point of the closed disk the commuting right inverse condition of [Proposition 32.2.3](#proposition-hardy-division-from-local-normal-approximations) follows by scalar disk division of the frozen row followed by the contraction calculus. In the disk algebra formulation use dilation and uniform continuity to correct the scalar pairing, with a harmless enlargement of the disk constant. This proves [(32.2.12)](#equation-dyadic-derivative-deviations-of-inner-powers-result-2) by [Proposition 32.2.3](#proposition-hardy-division-from-local-normal-approximations) for polynomial parents. Approximate an algebra parent by polynomial contractions of gap at least $\delta/2$ and pass by the boundary contraction calculus to the adjoint lower bound. All constants remain uniform.

The argument also applies to matrices merely holomorphic near the closed disk and inner there. For [Theorem 32.2.2](#theorem-one-permutation-cycle-and-a-perfect-matching)'s linear matrices the quantities in [(32.2.11)](#equation-dyadic-derivative-deviations-of-inner-powers-result) are deviations of sums of successive conjugates of one projection. Nondecaying deviations on a common reducing summand with a different scalar slope need not be bad for division. A further test is to separate the common slopes and estimate what happens on the remaining part.

<a id="theorem-uniform-division-on-the-tree-and-local-lower-bounds-on"></a>

### Theorem 32.2.5. Uniform division on the tree and local lower bounds on finite covers

For the matching test of [Theorem 32.2.2](#theorem-one-permutation-cycle-and-a-perfect-matching) we prove uniform division in the regular representation of the infinite group with only the involution relation. This class is not the class of all finite quotients. We give a precise consequence for finite quotients, including arbitrarily large neighborhoods and a localization test.

<a id="part-uniform-division-on-the-tree-and-tree-calculation"></a>

#### (i) Tree calculation

Let $\Gamma=\langle s,a\mid a^2=1\rangle$, the free product of an infinite cyclic group and a two-element group. Use the word metric with letters $s,s^{-1},a$ and edges by left multiplication. With left regular unitaries $U=\lambda_s,\ R=\lambda_a$ on $E=\ell^2(\Gamma)$, put

$$
W(t)=U((I+R)/2+t(I-R)/2).
$$

 Then for every $m,\delta$ and every admissible parent,

<a id="equation-uniform-division-on-the-tree-and-local-tree-calculation"></a>

$$
M_{F(t,W(t))} M_{F(t,W(t))}^*\ge c_{m,\delta} I
                      \quad\text{on }H^2(E).
\tag{32.2.17}
$$

 Indeed [(32.2.11)](#equation-dyadic-derivative-deviations-of-inner-powers-result) with $c=1/2$ has $\Delta_M\le M^{-1/2}$. We verify this without a dimension count.

Write $R_j=U^j R U^{-j}$ for $j\ge1$, $V_j=(I+R_j)/2+t(I-R_j)/2$, and $Q_j=V_1\cdots V_j$, $Q_0=I$. On the circle $W^M=Q_M U^M$, so

<a id="equation-uniform-division-on-the-tree-and-local-tree-calculation-2"></a>

$$
t(W^M)' W^{*M}-\tfrac M2 I
                 =-\tfrac12\sum_{j=1}^M Z_j,\qquad
                     Z_j=Q_{j-1}R_j Q_{j-1}^* .
\tag{32.2.18}
$$

 Use the trace $\operatorname{tr}_0 X=\langle X\delta_1,\delta_1\rangle$ on the algebra generated by the left translations. For finite sums this takes the identity coefficient and is tracial by direct multiplication; extend by norm continuity. The $R_j$'s are involutions, and any nonempty reduced word in them has zero trace by the normal form in $\Gamma$: consecutive different indices leave a nonzero power of $s$ between their $a$'s.

The $Z_j$'s have that same property. Induct on the largest index $j$. The algebra generated by the preceding $Z_i$'s equals that generated by the preceding $R_i$'s, by the triangular conjugations. Conjugate a reduced word containing $Z_j$ by $Q_{j-1}^*$ on the left and $Q_{j-1}$ on the right. It becomes a product of $R_j$'s separated by elements of the preceding algebra of trace zero, since the intervening nonempty reduced words have trace zero by induction. End factors may have scalar parts. Expand the intervening factors into reduced words of previous indices only, with no constant by their zero trace. Every term still contains $R_j$, hence has trace zero. This works on the circle with the same constants for every $t$.

For the self-adjoint sum $Z=\sum_{j=1}^M Z_j$, $\operatorname{tr}_0 Z^{2l}\le 4^l M^l$, by counting sequences returning to the identity. In the cancellation stack there are $l$ pushes and $l$ pops, at most $2^{2l}$ placements, at most $M$ choices per push and a forced choice per pop. Hence $\|Z\|\le2\sqrt M$. To justify the last step, any nonzero continuous positive spectral cutoff of $Z$ has positive trace: its square root commutes with right translations and if it killed $\delta_1$ it would kill the basis. Apply this to a cutoff where $|Z|$ would exceed $2\sqrt M$ and use the moments. This proves the assertion about [(32.2.11)](#equation-dyadic-derivative-deviations-of-inner-powers-result).

The proofs [Proposition 32.2.3](#proposition-hardy-division-from-local-normal-approximations)–[Proposition 32.2.4](#proposition-dyadic-derivative-deviations-of-inner-powers) apply on this separable Hilbert space as written with operator-norm holomorphic functions for the initial polynomial parents. In particular the homotopy has a uniform lower bound on $S$, so the inverse is a bounded smooth operator; the pointwise disk inverses evaluated at a contraction use the single-contraction polynomial inequality and uniform approximation. The commutative self-adjoint algebra in [(32.2.16)](#equation-dyadic-derivative-deviations-of-inner-powers-freezing-the-unitary-on-a-local-3) is generated by a unitary, with norm estimates by the spectral theorem. All finite expansions in [Proposition 32.2.3](#proposition-hardy-division-from-local-normal-approximations) count only exterior degrees and letters. Hilbert space duality, vector-valued Stokes by scalar pairings, and the limit by uniform approximation remain valid. This proves [(32.2.17)](#equation-uniform-division-on-the-tree-and-local-tree-calculation). It also applies to $F(t,W(t)^p)$ with **unchanged** constants, by using the parent $F(t,w^p)$.

<a id="part-uniform-division-on-the-tree-and-exact-finite-quotient-requirement"></a>

#### (ii) Exact finite-quotient requirement

Given any prescribed positive integer $R_0$, one may replace the supremum in [(32.2.4)](#equation-one-permutation-cycle-and-a-perfect-matching-exact-test-2), retaining the two inequalities and the limit, by the supremum in the left regular representations of finite quotients of $\Gamma$ with **no nonidentity reduced word of length $\le R_0$** in the kernel. The length may be prescribed separately for every $p,F$. Here $s$ in a quotient can have several cycles on the underlying set.

To see this, take any finite matching example. It is a transitive permutation representation because of the single cycle. The finite permutation group it generates has the given representation in its regular representation, by lifting functions on cosets of a point stabilizer with the isometric normalization. We can also find a finite quotient separating every nonidentity word through $R_0$. Take the ball of radius $R_0$ in $\Gamma$, complete the partial permutation for left multiplication by $s$ to a permutation by matching unused domain and range, and complete that for $a$ to an involution by fixing any remaining points. The image group is finite, and all the indicated words move the identity vertex. Use the image of $\Gamma$ in the product of this group with the preceding permutation group. Its regular representation contains that of the preceding group by lifting along the quotient map. All the subrepresentations reduce the generating unitaries, so the Hardy adjoint lower norm on the larger space is at most the one being tested. The upper cost bound still follows from boundary unitarity.

Thus the required global estimate survives adding arbitrarily large relation-length constraints. No converse implication from the infinite regular lower bound has been assumed.

<a id="part-uniform-division-on-the-tree-and-a-quantitative-localization-consequence"></a>

#### (iii) A quantitative localization consequence

Take a polynomial parent of $w$-degree at most $d\ge1$, and let $T=M_{F(t,W^p)}M_{F(t,W^p)}^*$ in one such finite quotient. Choose $0<c<1$ in [(32.2.17)](#equation-uniform-division-on-the-tree-and-local-tree-calculation) and $0\le h^2<c$, $P_h=\mathbf1_{[0,h^2]}(T)$. For the projection $Q_B$ onto the group coordinates of any ball of radius $r$, with all Hardy coefficients allowed, one has

<a id="equation-uniform-division-on-the-tree-and-local-a-quantitative-localization-consequence"></a>

$$
\|P_h Q_B\|\le
             \left(\frac{1-c}{1-h^2}\right)^l
        \qquad\text{if}\quad 2(r+4p d\,l)\le R_0 .
\tag{32.2.19}
$$

 Each $W$ or adjoint step uses words of length at most two. Hardy projections change no group index. Hence $I-T$ has propagation at most $4p d$. For input in the ball, through $l$ applications the entire computation lifts to the tree without collisions by the stated length condition, translating the center by right multiplication. At exact equality the only identifications within the larger ball are those already present in the free product, since two different words of its radius would yield a forbidden word of length at most twice the radius. On the tree the same positive contraction $I-T$ has norm at most $1-c$ by [(32.2.17)](#equation-uniform-division-on-the-tree-and-local-tree-calculation) and the parent bound. Thus $\|(I-T)^l Q_B\|\le(1-c)^l$. On the range of $P_h$ this power has lower norm at least $(1-h^2)^l$, proving [(32.2.19)](#equation-uniform-division-on-the-tree-and-local-a-quantitative-localization-consequence).

A small singular subspace must therefore give very little mass to each such ball. There can be extremely many balls. The regular representation of a finite quotient also has an invariant constant vector on which $W(t)$ is identity, so the positive-slope test [(32.2.11)](#equation-dyadic-derivative-deviations-of-inner-powers-result) fails on the whole finite space even when the local neighborhoods are very large. The constants themselves have uniform disk division. The first missing estimate is to handle delocalized nonconstant vectors, or to derive a local comparison strong enough to reconstruct a global lower bound.

<a id="section-localization-and-dyadic-intervals"></a>

## 32.3. Localization and dyadic intervals

In [Proposition 32.3.1](#proposition-sharp-loss-in-localization-of-the-hardy-quadratic-form) the additive localization error can approach $1-\delta^2$ even for rows with scalar reciprocals. Derivative estimates for the actual exterior products also have counterexamples. The dyadic reduction in [Lemma 32.3.3](#lemma-division-from-the-costs-on-dyadic-intervals) instead uses the true costs of the compressed equations on the intervals.

<a id="proposition-sharp-loss-in-localization-of-the-hardy-quadratic-form"></a>

### Proposition 32.3.1. Sharp loss in localization of the Hardy quadratic form

The normalized partition estimate retains the full Hardy adjoint. Its additive error can approach $1-\delta^2$ on a single irreducible summand of growing dimension, uniformly over the partitions in the test. The parents in the example have scalar reciprocals.

<a id="part-sharp-loss-in-localization-of-the-which-bound-would-suffice"></a>

#### (i) Which bound would suffice

Use $A=A(\mathbb D^2)$, $\delta\le |F|\le1$ on the closed bidisk, with $m$ entries and Euclidean norms. Let $G$ be a finite quotient of $\Gamma=\langle s,a\mid a^2=1\rangle$ with no nonidentity word of length $\le R_0$ in the kernel. Use left regular $U,R$ for $s,a$, word distance by left edges and

$$
W(t)=U(P_++tP_-),\qquad P_\pm=(I\pm R)/2,\qquad
 A_F=M_{F(t,W(t)^p)},\quad D=A_F^*,\quad T=D^*D.
$$

 Take $p\ge1$, $F$ polynomial of second degree at most $d\ge1$, $q=pd$. The domain of $D$ is $H^2(\ell^2(G))$. The constant **group** subspace reduces these operators with the appropriate row multiplicities, and there $W=1$, so disk division suffices. A uniform positive lower bound on $D$ on its group orthogonal complement would suffice for the full theorem. The relation length can depend on the parent and $p$.

Here are checks on that implication, referring to the original [Theorem 31.1.2](cyclic-jets-and-extremal-polynomials.md#theorem-an-exact-jet-cost-on-one-cyclic-half-of-a), [Theorem 31.1.3](cyclic-jets-and-extremal-polynomials.md#theorem-polynomial-inner-matrices-with-a-prescribed-power), [Theorem 32.2.2](#theorem-one-permutation-cycle-and-a-perfect-matching) and [Theorem 32.2.5](#theorem-uniform-division-on-the-tree-and-local-lower-bounds-on). For $n=p-1,\ p\ge2$, the jet cost $L_p$ uses total degrees $<n$. The $p$-th roots distinguish every coefficient on a fixed homogeneous level by discrete Fourier inversion. This bounds every Taylor coefficient by the minimizing column norm. On a subsequence realizing the lower limit, diagonal convergence of coefficients passes every fixed compression on every limiting ray $w=\lambda z,\ |\lambda|=1$ to a contraction times that lower limit. Increasing Hardy truncations, kernel evaluation and the maximum principle on equiradial tori give the same bidisk bound. Dilation followed by division by $F G_r=1+(F-F_r)G_r$ gives algebra solutions, proving $L_p\to C_F$.

At a minimizing jet, finite convex averaging of the active squared-norm differentials gives zero on feasible directions by strict separation and compactness. Absorb the square roots of the weights into the vectors $v_{ij}$ on the rays. The outer factors with squared moduli $\epsilon/p+\sum_j |v_{ij}|^2$ have jets $a_i$ with nonzero constant terms. Applying the column $(v_{ij}/b_i)_j$ **after** truncating $G_i b_i$ to degree $<n$ bounds the averaged test from above by $\|G a\|^2$ in the jet norm. Since $\|a\|^2\le1+\epsilon$ and the jets act injectively on $a$, solving for target $a$ in its cyclic space costs at least $L_p/\sqrt{1+\epsilon}$ relative to that target. This is the lower direction in [(31.1.9)](cyclic-jets-and-extremal-polynomials.md#equation-an-exact-jet-cost-on-one-cyclic-one-generating-vector-suffices).

Adjoining the full tail $t^n H^2$ to this cyclic space gives the invariant space of [Theorem 31.1.3](cyclic-jets-and-extremal-polynomials.md#theorem-polynomial-inner-matrices-with-a-prescribed-power). Its wandering basis is polynomial of degree $\le n$ and has identity boundary Gram matrix by orthogonality of shifts. The local generating matrix is $\operatorname{diag}(a_i)(\lambda_i^j)\operatorname{diag}(t^j)$, $0\le j<p$. Its inverse has at most an order $n$ pole. It spans the required jet module and the full tail over germs, giving cyclicity at zero in the wandering coordinates. Conversely the primitive normalized eigenrows in [(31.1.15)](cyclic-jets-and-extremal-polynomials.md#equation-polynomial-inner-matrices-with-a-prescribed-power-converse) have nonzero pairing at zero with the cyclic vector, giving the same pole bound for $\Theta^{-1}$ and the same module. The jet space is co-invariant **within the enlarged space**. Thus it tests the Hardy adjoint in [(31.1.16)](cyclic-jets-and-extremal-polynomials.md#equation-polynomial-inner-matrices-with-a-prescribed-power-exact-limit).

For $B^p=t^pI$ there are $p$ right kernel divisions by line factors since the determinant order is $p$. On $p^2$ layers the constant vectors among the layers divisible by $p$ reduce the $p$-step shift to $B$. The terminal unitary $B(1)$ disappears in constant layer bases because $B(1)^p=I$. In [(32.2.6)](#equation-one-permutation-cycle-and-a-perfect-matching-simultaneous-approximation-by-matchings) the symmetric cell counts for each reflection use at most $\lfloor D_0 w_i\rfloor$ of the $D_0$ sphere samples in cell $i$, with $O((\#\text{cells})^2)$ unused in total. Gram correction gives one isometry common to the reflections. The reflections are self-adjoint, so both boundary intertwinings hold. Repetition of the layers to length $L$ divisible by $p^2$, with a fiber increment on the last edge only, has both errors $\le2p/\sqrt L$ on the repeated copy. The matching precedes the shift. The isometries are constant in $t$ and commute with Hardy projection. Take $L\to\infty$ first, then refine the sphere approximation, then take the supremum over $B$, then $p\to\infty$ at fixed $F$. All passages to polynomials in these intertwinings are at fixed parent and power by boundary unitarity. The reverse cost bound uses evaluation of any algebra inverse on the boundary.

The finite permutation image embeds its transitive permutation action in its regular action by normalized lifting from cosets. Taking the image in a product with a quotient separating the ball through $R_0$ preserves the earlier representation by lifting along a surjection. The extra quotient exists by completing the two partial permutations on that ball, using fixed points for any unmatched involution vertices. This proves the claimed freedom of $R_0$. First powers suffice for a uniform estimate by using $F(t,w^p)$, which retains the whole gap. Polynomial approximation with slack, for instance after normalization with gap $\delta/2$, suffices for the algebra parents.

<a id="part-sharp-loss-in-localization-of-the-partition-estimate"></a>

#### (ii) Partition estimate

Let $\chi=(\chi_i)$ be a finite real partition with $\sum_i\chi_i(g)^2=1$, each supported in some radius $r$ ball. Use the same letters for multipliers and write $Jx=(\chi_i x)_i$. Put

$$
L_\chi=\max_{g,\ b\in\{s,s^{-1},a\}}\|\chi(bg)-\chi(g)\|_2 .
$$

 Write $D^\oplus$ for the direct sum and $J_m$ for the column version of $J$. Then

<a id="equation-sharp-loss-in-localization-of-the-hardy-partition-estimate"></a>

$$
\|D^\oplus J-J_m D\|\le 2e q L_\chi,\qquad
 \left|\mathcal E_\chi(x)\right|
 \le (13e+4e^2) q^2 L_\chi^2\|x\|^2,
\tag{32.3.1}
$$

 where the **signed** difference is exactly

<a id="equation-sharp-loss-in-localization-of-the-hardy-partition-estimate-2"></a>

$$
\begin{aligned}
 \mathcal E_\chi(x)&=\sum_i\|D\chi_i x\|^2-\|Dx\|^2\\
 &=-\tfrac12\sum_{g,h}\|\chi(g)-\chi(h)\|^2
                  \operatorname{Re}\langle T_{gh}x_h,x_g\rangle .
 \end{aligned}
\tag{32.3.2}
$$

 Here $T_{gh}$ acts on the entire scalar Hardy space. This follows by expanding the form. In particular one cannot replace the Hardy adjoint by pointwise multiplication by the conjugate symbol.

For [(32.3.1)](#equation-sharp-loss-in-localization-of-the-hardy-partition-estimate) fix $|t|=1$, write $V=W(t),\ \widetilde V=V^\oplus$ and $E=\widetilde V J-J V,\ E'=J^*\widetilde V-VJ^*$. A generator has intertwining error $\le L_\chi$, and the factor $P_++tP_-$ has error at most $L_\chi$ since $|1-t|/2\le1$. Thus $\|E\|,\|E'\|\le2 L_\chi$, using adjoints also. The compression $J^*E$ is bounded by $5 L_\chi^2/2$. Indeed the coefficients of $U,UR$ in $V$ have modulus $\le1$, and for a permutation the compression multiplies each nonzero entry by the dot product of the two partition values. The losses at the two distances are at most $L_\chi^2/2,2L_\chi^2$.

Put $f(v)=F(t,v^p)$. For a block diagonal contraction $B$ and strictly upper block operator $K$, the coefficient of $z^k$ in $f(B+zK)$ has norm at most $e(q\|K\|)^k$ for $k=1,2$. Indeed on $|z|=(q\|K\|)^{-1}$ the operator norm of the argument is at most $1+1/q$. Use the single-contraction inequality for rows after scaling, with the polynomial exterior bound by reversal, and then Cauchy. The same holds for the adjoint-coefficient column. The case $K=0$ is immediate. The row inequality follows as well by a single unitary dilation and compression entrywise.

A two-block coefficient with diagonal $(\widetilde V^*,V^*)$ and upper block $\widetilde V^* J-JV^*$ telescopes to the adjoint intertwining error. Hardy projection gives the first assertion. To bound $J^* f(\widetilde V) J_m-f(V)$, telescope once with $E$. For each monomial of degree $j$ this gives

$$
\sum_{b+c=j-1} J^*\widetilde V^b E V^c
 =\sum_{b+c=j-1} V^b (J^*E) V^c+
      \sum_{a+b+c=j-2} V^a E'\widetilde V^b E V^c .
$$

 These are exactly the first coefficient with upper block $J^*E$ and the second coefficient in three blocks with consecutive upper entries $E',E$ and zero corner. Thus the compression error is bounded by $(5 e q/2+4 e q^2)L_\chi^2$. These estimates pass to the Hardy multipliers and their compressed adjoints. Expanding the square of $J_m D x+(D^\oplus J-J_m D)x$, the cross term uses the compression just estimated. This proves [(32.3.1)](#equation-sharp-loss-in-localization-of-the-hardy-partition-estimate).

There is no piece count in [(32.3.1)](#equation-sharp-loss-in-localization-of-the-hardy-partition-estimate). For $H$-fold overlap and individual edge differences at most $b/r$, $r>0$, one can use $L_\chi^2\le 2H b^2/r^2$. If $2(r+2q)\le R_0$, each localized **adjoint** lifts isometrically to the tree including its output. The tree lower bound of [Theorem 32.2.5](#theorem-uniform-division-on-the-tree-and-local-lower-bounds-on) with constant $c$ gives

<a id="equation-sharp-loss-in-localization-of-the-hardy-partition-estimate-3"></a>

$$
\|Dx\|^2\ge c\|x\|^2-\mathcal E_\chi(x).
\tag{32.3.3}
$$

 The tree bound applies with unchanged constants to the powered parent. In [(32.2.18)](#equation-uniform-division-on-the-tree-and-local-tree-calculation-2) the prior conjugating products are unitary on the circle. The reduced words between consecutive occurrences of the largest involution index have zero trace by induction even after the common conjugation. Thus the identity coefficient vanishes, giving the $4^l M^l$ moment bound by counting pushes and pops. Right translations make the identity trace faithful, so $\Delta_M\le M^{-1/2}$ in [Proposition 32.2.4](#proposition-dyadic-derivative-deviations-of-inner-powers). The argument of [Proposition 32.2.3](#proposition-hardy-division-from-local-normal-approximations) on this space uses only Hilbert duality, operator norm differentiation and finite exterior degrees, with the positive lower bound on the homotopy Laplacian independent of dimension. These facts allow the separable tree space in [(32.3.3)](#equation-sharp-loss-in-localization-of-the-hardy-partition-estimate-3).

<a id="part-sharp-loss-in-localization-of-the-sharp-additive-obstruction-on-nonconstant-vectors"></a>

#### (iii) Sharp additive obstruction on nonconstant vectors

For fixed $0<\delta<1$, there are polynomial parents with gap $\delta$, $p=1$, finite quotients with arbitrarily prescribed minimum relation lengths and Hardy unit vectors $x$ perpendicular to constants such that

<a id="equation-sharp-loss-in-localization-of-the-hardy-sharp-additive-obstruction-on-nonconstant-vectors"></a>

$$
\|Dx\|^2\longrightarrow\delta^2,\qquad
       \inf_\chi\sum_i\|D\chi_i x\|^2\longrightarrow 1 .
\tag{32.3.4}
$$

 The infimum includes **all** partitions as in [Proposition 32.3.1(ii)](#part-sharp-loss-in-localization-of-the-partition-estimate) with $2(r+2d)\le R_0$. The vectors can lie in irreducible group summands of dimension tending to infinity.

First let $V_0=P_+U^*$ on the tree. For every unit vector $y$,

$$
\operatorname{Re}\langle (I-V_0)y,y\rangle
 =\tfrac14(\|(I-U^*)y\|^2+\|(I-RU^*)y\|^2)\ge \gamma,\qquad
 \gamma=(3-2\sqrt2)/8.
$$

 In fact the tree adjacency $U+U^*+R$ has upper form bound $2\sqrt2$ by orienting edges away from the root and using edge bounds $|y_{\rm parent}|^2/\sqrt2+\sqrt2|y_{\rm child}|^2$ for twice the absolute product. The root coefficient $3/\sqrt2$ is smaller. The Dirichlet form $3I-U-U^*-R$ equals the first squared difference plus half $\|(I-R)y\|^2$, and the latter norm is at most the sum of the two norms displayed. This proves the estimate. Consequently $\|(I-u V_0)^{-1}\|\le1/\gamma$ for $0<u<1$, by the form bound and the Neumann series.

Let $\alpha=(1+\delta)/2,\ \beta=(1-\delta)/2$ and

$$
b_u(w)=\frac{u-w}{1-u w},\qquad f_{u,d}(w)=\alpha+\beta\,\mathcal F_d b_u(w),
$$

 where $\mathcal F_d$ is the degree $d$ Fejér mean with weights $1-j/(d+1)$. Take $F=(f_{u,d},0,\ldots,0)$. It has $\operatorname{Re} f_{u,d}\ge\delta,\ |f_{u,d}|\le1$ throughout the disk by positivity. The error of the mean is bounded by $(1+u)/((d+1)(1-u))$ by summing the absolute Taylor coefficients with weights $j/(d+1)$. It has the same bound at any contraction. On the tree,

$$
\|f_{u,d}(V_0)-I\|
 \le\beta\left(2(1-u)/\gamma+\frac{1+u}{(d+1)(1-u)}\right)
$$

 by $b_u(V_0)-I=-(1-u)(I+V_0)(I-uV_0)^{-1}$. For Hardy inputs constant in $t$, the adjoint acts exactly by this polynomial in $W(0)^*$, since coefficients are real. Every localization of such an input still has Hardy degree zero, and the tree estimate applies by lifting.

For the other direction use the finite group generated on $\mathbb C^n$ by cyclic shift $U$ and the diagonal sign $R$ with one negative entry. All coordinate sign changes are conjugates, so the action is irreducible by coordinate projections and transitivity. For the flat unit vector $y$, $\|(P_+U^*-I)y\|=1/\sqrt n$. Hence

$$
\|(f_{u,d}(P_+U^*)-\delta I)y\|
 \le\beta\left(\frac{1+u}{(d+1)(1-u)}+\frac{1+u}{(1-u)\sqrt n}\right).
$$

 This uses $b_u(1)=-1$ and telescoping the powers against $y$. The representation embeds in its finite regular representation, for example by the coefficient functions of a nonzero fixed vector with Gram operator scalar by irreducibility, normalized isometrically. Lift along the product quotient of [Proposition 32.3.1(i)](#part-sharp-loss-in-localization-of-the-which-bound-would-suffice) to obtain any required $R_0$. The intertwiner is constant in $t$, and the Hardy input $x$ is the lift of $y$ in degree zero. It is orthogonal to the invariant vectors for $n>1$.

For integers $k\to\infty,\ k\ge2$, take $u=1-1/k,\ d=k^2,\ n=k^4$, then any $R_0\ge4d$ as large as desired, and form the product quotient. The localized lower estimate is uniform in the partitions and their upper estimate is one by contractivity and normalization. This proves [(32.3.4)](#equation-sharp-loss-in-localization-of-the-hardy-sharp-additive-obstruction-on-nonconstant-vectors). On these scalar parents $1/f_{u,d}$ has norm $\le1/\delta$, so $1-\delta^2$ is also an upper bound for the additive difference on every unit vector.

<a id="part-sharp-loss-in-localization-of-the-scope"></a>

#### (iv) Scope

Any common tree constant for the full class is $\le\delta^2$ by the constant row. For $\delta<1/\sqrt2$, even the exact signed localization error in [(32.3.3)](#equation-sharp-loss-in-localization-of-the-hardy-partition-estimate-3) can exceed this common constant on nonconstant vectors, however large the injectivity radius. This rules out uniform absorption by an absolute error smaller than that constant on the whole complement. It leaves open an argument restricted to hypothetical vectors with $\|Dx\|$ very small or exploiting stronger estimates depending on the parent and vector. In particular [(32.3.4)](#equation-sharp-loss-in-localization-of-the-hardy-sharp-additive-obstruction-on-nonconstant-vectors) gives no example of divergence of $C_F$. The derivative estimate in [Proposition 32.2.3](#proposition-hardy-division-from-local-normal-approximations) faces a separate obstruction on the Hardy inputs in [Proposition 32.3.2](#proposition-unbounded-energy-of-the-actual-koszul-words-and-cancellation-of).

<a id="proposition-unbounded-energy-of-the-actual-koszul-words-and-cancellation-of"></a>

### Proposition 32.3.2. Unbounded energy of the actual Koszul words and cancellation of a moment

We test [(32.2.9)](#equation-hardy-division-from-local-normal-approximations-energy-for-words-of-operators)–[(32.2.10)](#equation-hardy-division-from-local-normal-approximations-one-moment-equation) for the finite models of [Theorem 32.2.2](#theorem-one-permutation-cycle-and-a-perfect-matching)–[Theorem 32.2.5](#theorem-uniform-division-on-the-tree-and-local-lower-bounds-on). The example has two entries and uses a fixed row on the powered matrices. Both orientations of the derivative can fail for analytic inputs and for anti-analytic inputs, with the inverse Laplacians in place. Even one integrated term of the proof of [(32.2.10)](#equation-hardy-division-from-local-normal-approximations-one-moment-equation) need not be bounded. The complete moment in this example has a bounded primitive.

<a id="part-unbounded-energy-of-the-actual-koszul-statements-and-algebra"></a>

#### (i) Statements and algebra

Fix $0<\delta<1,\ a=\delta,\ 0<b\le\min(a/8,\sqrt{1-a^2})$, and $F=(a,bw)$. Use $A=(aI,b B(t))$ and let

<a id="equation-unbounded-energy-of-the-actual-koszul-words-statements-and-algebra"></a>

$$
\begin{gathered}
 d_1=A,\qquad d_2=(-b B,aI)^{\mathsf{col}},\qquad
 S_0=d_1 d_1^*=a^2 I+b^2 B B^*,\quad S_2=d_2^*d_2=a^2 I+b^2 B^*B,\\
 T_0=d_1^* S_0^{-1},\qquad T_1=S_2^{-1}d_2^*,\qquad
 G=T_1\bar\partial T_0=ab S_2^{-1}(B')^* S_0^{-1}.
 \end{gathered}
\tag{32.3.5}
$$

 The column notation stacks operators without transposing their entries. These are the degree blocks in [Proposition 32.2.3](#proposition-hardy-division-from-local-normal-approximations), using $d_2^*d_1^*=0$. Write $d\lambda=\ell\,dA$ with normalized disk area and $\ell=\log(1/|t|^2)$.

For integers $n$ tending to infinity there are $p$, perfect matchings with $B=C_\tau^p$, and also finite regular quotients with $B=W^p$ and arbitrarily large prescribed minimum relation length, with the following properties. For unit analytic polynomial input $x$ in degree zero and unit anti-analytic polynomial input $y$ in degree two, all boundary norms being second norms, **each** of

<a id="equation-unbounded-energy-of-the-actual-koszul-words-statements-and-algebra-2"></a>

$$
\begin{array}{ll}
 \| (d_1')^* S_0^{-1}x\|_{L^2(d\lambda)},&
 \| d_1' d_1^* S_0^{-1} x\|_{L^2(d\lambda)},\\
 \|d_2' S_2^{-1}y\|_{L^2(d\lambda)},&
 \|(d_2')^* d_2 S_2^{-1} y\|_{L^2(d\lambda)}
 \end{array}
                      \quad\text{is at least } c_{a,b}\log n.
\tag{32.3.6}
$$

 In fact $\|Gx\|_{L^2(d\lambda)},\|G^*y\|_{L^2(d\lambda)}$ have the same lower bound. For a unit analytic polynomial row $h$ in degree two we can arrange

<a id="equation-unbounded-energy-of-the-actual-koszul-words-statements-and-algebra-3"></a>

$$
\left|\int_{\mathbb D} (t h)' G x\,d\lambda\right|
                      \ge c_{a,b}\log n.
\tag{32.3.7}
$$

 All three inputs $x,y,h^*$ can be orthogonal to the constant group subspace and arbitrarily close to invariant under each generator in boundary second norm. The tolerance may be prescribed for each $n$ before $p$ is chosen.

The complete moment admits the following estimate on **every** such model,

<a id="equation-unbounded-energy-of-the-actual-koszul-words-statements-and-algebra-4"></a>

$$
\Psi=(b/a)B^* S_0^{-1},\qquad \bar\partial\Psi=G,\qquad
 \left|\int h G x\,dA\right|=\left|\int_{\mathbb T} t h\Psi x\,dm\right|
                  \le b a^{-3}\|h\|_2\|x\|_2 .
\tag{32.3.8}
$$

 Indeed $I-b^2 B^* S_0^{-1} B=a^2 S_2^{-1}$. Apply Stokes. Thus [(32.3.7)](#equation-unbounded-energy-of-the-actual-koszul-words-statements-and-algebra-3) forces cancellation with the other terms in $\int \ell\,\partial(t h G x)\,dA$. This is the exact derivative splitting of [Proposition 32.2.3](#proposition-hardy-division-from-local-normal-approximations). The algebra inverse $(1/a,0)^{\mathsf T}$ also works with the same budget for every powered parent $(a,bw^p)$, all of which satisfy the full bidisk gap.

<a id="part-unbounded-energy-of-the-actual-koszul-a-matrix-estimate-with-the-resolvents-retained"></a>

#### (ii) A matrix estimate with the resolvents retained

For size $j\ge2$ let $K_j$ have entries $1/(i-l)$ for $i\ne l$, zero diagonal, and $H_j=\mathrm i K_j/\pi$. Thus $H_j$ is Hermitian contractive, by compressing the Fourier multiplier with symbol $\mathrm i(\pi-\theta)$ on $0<\theta<2\pi$ for $K_j$, as seen by integration. Set $u_j=H_j e_j,\ \rho=b/a$. For $0\le v\le1$ put

$$
M_j(v)=I+\rho^2 H_j\operatorname{diag}(1,\ldots,1,v^2)H_j^* .
$$

 Then, with ${\bf 1}$ the unnormalized vector of ones,

<a id="equation-unbounded-energy-of-the-actual-koszul-words-a-matrix-estimate-with-the-resolvents"></a>

$$
-\mathrm i\, u_j^* M_j(v)^{-1}{\bf 1}\ \ge\
             \frac{1}{2\pi}\sum_{l=1}^{j-1}\frac1l.
\tag{32.3.9}
$$

 In particular the left side is real. To prove this take $D=\operatorname{diag}(1,\ldots,j)$, $R=(I-\eta K_j)^{-1}$ for $0\le\eta\le\rho/\pi$. Then

$$
[D,K_j]={\bf 1}{\bf 1}^{\mathsf T}-I,\qquad
 [D,R]=\eta(R{\bf 1}{\bf 1}^{\mathsf T}R-R^2).
$$

 The diagonal gives $(R{\bf 1})_i(R^{\mathsf T}{\bf 1})_i=(R^2)_{ii}$ for $\eta>0$. Skew symmetry gives $\|R\|\le1,\ \|R-I\|\le1/8$, so each product is at least $3/4$. Both real factors are positive by continuity from zero. At $\eta=\rho/\pi$, $M_j(1)^{-1}=(R+R^{\mathsf T})/2$. Thus every entry of $M_j(1)^{-1}{\bf 1}$ is at least $1/2$, proving the claim at $v=1$ by the signs in the last column. Removing $\rho^2(1-v^2)u_j u_j^*$ from $M_j(1)$ divides the tested scalar by $1-\rho^2(1-v^2)u_j^*M_j(1)^{-1}u_j$, which lies in $(0,1]$. This proves [(32.3.9)](#equation-unbounded-energy-of-the-actual-koszul-words-a-matrix-estimate-with-the-resolvents).

A numerical check independent of the diagonal calculation is to iterate $x\mapsto{\bf 1}\pm K_j x/(8\pi)$ separately from ones for 40 steps and average the two outputs. For $j=4,16,64,256,512$, pairing with $-\mathrm i\,u_j^*$ gives about $0.5811,1.0515,1.5017,1.9510,2.1772$ at $v=1$. The proof uses the identity above at arbitrary size.

<a id="part-unbounded-energy-of-the-actual-koszul-a-polynomial-inner-matrix-and-separated-scales"></a>

#### (iii) A polynomial inner matrix and separated scales

Fix $n\ge4$. Dilate $H_n$ to the Hermitian involution

$$
U=\begin{pmatrix}H_n&(I-H_n^2)^{1/2}\\(I-H_n^2)^{1/2}&-H_n\end{pmatrix}.
$$

 For integers $L\to\infty$ take $a_i=L^{2i-1},\ b_i=L^{2i}$ for $1\le i\le n$, and $a_i=b_i=L^{2n+1}$ for $n<i\le2n$. Define

$$
B=D_a(t) U D_b(t),\quad D_a(t)=\operatorname{diag}(t^{a_i}),\quad
 D_b(t)=\operatorname{diag}(t^{b_i}),\qquad
 x_i(t)=t^{a_i}/\sqrt n,\quad h_i(t)=-\mathrm i\,t^{b_i-1}/\sqrt n
$$

 on the first $n$ coordinates, with $x_i,h_i=0$ elsewhere. These test vectors have unit norm. On $t=r e^{\mathrm i\theta}$ the factors of $B$ separate into radial matrices and diagonal phases. In particular $(\Psi x)_j(t)=e^{-\mathrm i b_j\theta}(\Psi x)_j(r)$.

For $j\le n$ and fixed $s>0$ use $r=e^{-s/b_j},\ v=e^{-s}$. As $L\to\infty$, $D_a(r)$ tends to the projection onto the first $j$ coordinates and $D_b(r)$ to the projection onto the first $j-1$ plus $v e_j e_j^*$. Thus on the first $j$ coordinates $S_0(r)\to a^2 M_j(v)$, with a decoupled $a^2 I$ on the rest. Also

<a id="equation-unbounded-energy-of-the-actual-koszul-words-a-polynomial-inner-matrix-and-separated"></a>

$$
(\Psi x)_j(r)\ \longrightarrow\
       \frac{b}{a^3\sqrt n}\,v\, u_j^* M_j(v)^{-1}{\bf 1}.
\tag{32.3.10}
$$

 For $j=1$ interpret this as zero. The limits follow by finite matrix multiplication and the lower bound $S_0\ge a^2 I$.

Integrate [(32.3.7)](#equation-unbounded-energy-of-the-actual-koszul-words-statements-and-algebra-3) by parts with $\bar\partial$ using [(32.3.8)](#equation-unbounded-energy-of-the-actual-koszul-words-statements-and-algebra-4) and $\bar\partial\ell=-1/\bar t$. The outer boundary term vanishes and the inner one is $O(r|\log r|)$ for fixed polynomials. The resulting integral is

$$
\int_{\mathbb D}\frac{(t h)'\Psi x}{\bar t}\,dA
 =\frac{-2\mathrm i}{\sqrt n}
       \sum_{j=1}^n b_j\int_0^1 r^{b_j-1}(\Psi x)_j(r)\,dr
 =\frac{-2\mathrm i}{\sqrt n}\sum_{j=1}^n
       \int_0^\infty e^{-s}(\Psi x)_j(e^{-s/b_j})\,ds.
$$

 By boundedness of $\Psi$ and $x$ the limit passes through the integral at fixed $n$. Equations [(32.3.9)](#equation-unbounded-energy-of-the-actual-koszul-words-a-matrix-estimate-with-the-resolvents)–[(32.3.10)](#equation-unbounded-energy-of-the-actual-koszul-words-a-polynomial-inner-matrix-and-separated) give a real lower bound $c_{a,b} n^{-1}\sum_{j=2}^n\log j$ in the limit. This proves [(32.3.7)](#equation-unbounded-energy-of-the-actual-koszul-words-statements-and-algebra-3) for sufficiently large $L$ with slack. Since $\|(t h)'\|_{L^2(d\lambda)}=1$ by integration of monomials, it proves the assertion for $Gx$ and hence the first entry of [(32.3.6)](#equation-unbounded-energy-of-the-actual-koszul-words-statements-and-algebra-2) by [(32.3.5)](#equation-unbounded-energy-of-the-actual-koszul-words-statements-and-algebra).

For the second entry of [(32.3.6)](#equation-unbounded-energy-of-the-actual-koszul-words-statements-and-algebra-2) the expression is $b^2 B' B^* S_0^{-1} x$. On the same scale

$$
r B'(r)/b_j \ \longrightarrow\ v u_j e_j^* .
$$

 Indeed $c\,e^{-sc}\to0$ for $c\to0$ or $c\to\infty$, with $c$ any individual exponent divided by $b_j$. The angular dependence of the norm drops out, since $B'(t)$ has the two phases of $B$ and one additional scalar phase $e^{-\mathrm i\theta}$. Consequently the norm of $r d_1'd_1^* S_0^{-1}x/b_j$ tends to

$$
\frac{b^2}{a^2\sqrt n}\, v^2 \|u_j\|\,
                      |u_j^* M_j(v)^{-1}{\bf 1}|.
$$

 For $j\ge2$, $\|u_j\|\ge 1/\pi$. Use $1\le s\le2$ for each $j$, giving disjoint annuli. The integrated squared norm on that annulus is exactly the integral of the scaled squared norm against $4s\,ds$, since $\ell=2s/b_j$. Fatou and [(32.3.9)](#equation-unbounded-energy-of-the-actual-koszul-words-a-matrix-estimate-with-the-resolvents) now give a squared lower limit $c_{a,b} n^{-1}\sum_{j=2}^n\log^2 j$.

Include $C=B^{\mathsf T}$ as a second direct summand and take $y=\bar x$ there. Then $S_2(C)=\overline{S_0(B)},\ S_0(C)=\overline{S_2(B)}$, so $G(C)^* y=\overline{G(B)x}$. Also $b^2(C')^* C S_2(C)^{-1} y=\overline{b^2 B' B^* S_0(B)^{-1}x}$. This proves the two anti-analytic assertions. In particular the estimates use the actual degree blocks of $d,d^*,S^{-1}$ with the derivative applied on the indicated side. The good bare orientations $B'x,(B')^*y$ do obey the ordinary product-rule bound $2$ in $L^2(d\lambda)$. Inserting the words changes that test.

<a id="part-unbounded-energy-of-the-actual-koszul-transfer-and-almost-invariant-inputs"></a>

#### (iv) Transfer and almost invariant inputs

We detail the transfer since a general inner-matrix example alone would not establish failure in the requested models. Fix $n$, then fix a sufficiently large finite $L$ for the preceding strict bounds. Write $\widehat B=B\oplus B^{\mathsf T}$. It has the form

$$
\widehat B(t)=U_0 T_{Q_{P-1}}(t)\cdots T_{Q_0}(t),\qquad
          U_0^2=I,\qquad T_Q(t)=I-Q+tQ,
$$

 for some $P$, using arbitrary orthogonal projections. Indeed the constant is $U_0=U\oplus U^{\mathsf T}$. Each diagonal delay is a product of such factors on the coordinates with exponent above successive thresholds. Commute the left delay through $U_0$ by conjugation. Add $k$ identity factors on the right and put $p=P+k$. These first $k$ edges act trivially on the fiber.

Take $2p$ layers in two blocks of length $p$, repeating this product with $U_0$ applied at the end of each block. A complete group of $p$ steps starting at any of the first $k$ sites in either block has weight $\widehat B$. Thus the isometry repeating one vector on all these $2k$ sites with factor $1/\sqrt{2k}$ intertwines both the $p$-th power and its adjoint with $\widehat B,\widehat B^*$. Remove $U_0$ as in [Theorem 32.2.2(ii)](#part-one-permutation-cycle-and-a-perfect-an-exact-finite-cycle-with-one-rank-one-projection-per) by the fixed basis $U_0^b$ on block $b=0,1$. In the new coordinates the reflection on each padded site is identity. The pure forward shift changes a repeated vector by at most $\sqrt{2/k}$ times its norm, by counting endpoints of the two intervals. This estimate uses $P\ge1$.

Use [(32.2.6)](#equation-one-permutation-cycle-and-a-perfect-matching-simultaneous-approximation-by-matchings) simultaneously for all these projections, with one refinement. The sample isometry can be chosen with image orthogonal to the all-ones vector in the sample fiber. Before Gram correction subtract its projection onto constants. The norm of the removed map tends to zero because the sphere coordinates have mean zero and the cell approximation converges at fixed fiber dimension. The Gram correction preserves the orthogonality. Matching permutations preserve constants, so the same intertwining errors tend to zero. The padded reflections therefore almost fix the embedded inputs. Repeat the resulting cycle of layers over a long multiple of $2p$ and increment the sample index on the last edge as in [Theorem 32.2.2(iv)](#part-one-permutation-cycle-and-a-perfect-one-cycle-in-place-of-parallel-shifts). The extra intertwining error of the forward shift and adjoint is at most $2\sqrt{2p/\text{length}}$ on the repeated copy. Orthogonality to the global constant is exact. The operation is now a single cycle with a perfect matching acting before it.

For clarity, these approximations preserve all the lower estimates just proved. At fixed $n,L,k,p$ the isometries are independent of $t$. Both boundary intertwinings for the powered matrices hold with arbitrarily small errors by telescoping. Their differences are polynomials, or adjoints of polynomials, of degree $\le p$. Bounding each coefficient by the boundary error gives convergence also for derivatives on the closed disk at fixed $p$. Finite products preserve both intertwinings, and inverses of $S_0,S_2$ do so by the inverse identity and the common bound $a^{-2}$. This gives convergence of the integrals, with $x,y$ transported by the isometry and $h$ by its adjoint on the right. The fixed test polynomials and their derivatives have finite norms and $\int\ell\,dA=1$. Choose $k$ for the desired invariance tolerance, then the sample approximation and repetition length with sufficient accuracy for both the tolerance and the strict estimates.

Finally use normalized coset lifting to the finite regular representation, then the product quotient of [Theorem 32.2.5(ii)](#part-uniform-division-on-the-tree-and-exact-finite-quotient-requirement) for any prescribed relation length. These reducing embeddings preserve the estimates exactly, including closeness to invariant vectors in the sense $\|(U-I)f\|_2,\|(R-I)f\|_2$ small for each stated $f$. They preserve orthogonality to constants. All constructions are finite at each $n$.

<a id="part-unbounded-energy-of-the-actual-koszul-checks-and-open-implication"></a>

#### (v) Checks and open implication

On a constant group summand $B=I$ and every tested derivative vanishes. More generally, for a reducing summand of dimension $D$, any word of [Proposition 32.2.3](#proposition-hardy-division-from-local-normal-approximations) with a fixed number of undifferentiated letters in these rows has norm bounded in terms of $a,b$ and the length. The integral of $\|B'\|^2\|f\|^2$ with $d\lambda$ is at most $4D^2\|f\|_2^2$, by summing the scalar product-rule bound for each entry against each coordinate, conjugating anti-analytic inputs. This controls all the tests on arbitrary direct sums of uniformly bounded dimensions. Thus small fixed-dimensional quotients alone cannot produce [(32.3.6)](#equation-unbounded-energy-of-the-actual-koszul-words-statements-and-algebra-2). The almost invariance in [Proposition 32.3.2(iv)](#part-unbounded-energy-of-the-actual-koszul-transfer-and-almost-invariant-inputs) is with respect to the generators, and the powers can be very long relative to the inverse of the tolerance.

The complete estimate [(32.2.10)](#equation-hardy-division-from-local-normal-approximations-one-moment-equation) for general parents, or another construction of Hardy right inverses on the full finite class, remains open. Even a bound on the **integrated** term [(32.3.7)](#equation-unbounded-energy-of-the-actual-koszul-words-statements-and-algebra-3) taken separately would be too strong. A direct approach must use cancellations or change the choice of primitive. A related question concerns a two-entry row without a constant coordinate, retaining the full integrated moment before any square estimate. The present row supplies no obstruction to division.

<a id="lemma-division-from-the-costs-on-dyadic-intervals"></a>

### Lemma 32.3.3. Division from the costs on dyadic intervals

Fix any finite row length. For an ordered array of invariant coefficient spaces, it suffices to solve the equations compressed separately to dyadic intervals. There is no charge for the number of intervals or for the number of internal changes beyond the true costs of the compressed equations. We use [Lemma 22.1.3](fourier-projections-and-rectangles.md#lemma-two-one-variable-inverses) and [(22.7.2)](fourier-projections-and-rectangles.md#equation-a-uniform-bound-for-arrays-with-few-truncating-multiplication-by-a-bounded-function).

<a id="part-division-from-the-costs-on-dyadic-the-complete-moment-for-a-pair"></a>

#### (i) The complete moment for a pair

For orientation, suppose the parent is a polynomial pair with the closed-bidisk gap and $B(t)$ a polynomial inner matrix. Use $A_i=F_i(t,B(t))$, $d_1=(A_1,A_2)$, $d_2=(-A_2,A_1)^{\mathsf{col}}$ in [Proposition 32.2.3](#proposition-hardy-division-from-local-normal-approximations). Let $J$ be any algebra inverse of $F$, also writing $J_i=J_i(t,B(t))$ after evaluation. Put

$$
S_0=d_1d_1^*,\quad S_2=d_2^*d_2,\quad T_0=d_1^*S_0^{-1},
 \quad T_1=S_2^{-1}d_2^*,\qquad
 \Phi=J_1(T_0)_2-J_2(T_0)_1.
$$

 Then

<a id="equation-division-from-the-costs-on-dyadic-intervals-the-complete-moment-for-a-pair"></a>

$$
T_0-J=d_2\Phi,\qquad
  \bar\partial\Phi=T_1\bar\partial T_0
   =S_2^{-1}(A_2'A_1-A_1'A_2)^* S_0^{-1}.
\tag{32.3.11}
$$

 Indeed $A_i$ commute with $J_j$, $A J=A T_0=I$, $T_1 d_2=I$ and $d_2^* d_1^*=0$. This calculation needs no commutation with adjoints. Thus the moment in [(32.2.10)](#equation-hardy-division-from-local-normal-approximations-one-moment-equation) is exactly $\int_{\mathbb T} t h\Phi x\,dm$ by Stokes on subdisks and continuity. On the circle the symbol is the spectral evaluation at $B(t)$ of $J\wedge (F^*/|F|^2)$. In the integrand we may replace this scalar symbol by $J\wedge G_w$, with error in the moment at most $K(\delta^{-1}+K)\|h\|_2\|x\|_2$, for $G_w$ of [Proposition 21.2.3](local-cells-and-extension-metrics.md#proposition-scalar-disk-distances-for-a-single-operator-observation) of cost $K$. Indeed the difference of the two pointwise inverses lies in the same one-dimensional kernel as $J-G_w$. The estimate is independent of $J$. This identifies the term surviving [Proposition 32.3.2](#proposition-unbounded-energy-of-the-actual-koszul-words-and-cancellation-of)'s cancellation. Below we estimate division by solving on separate intervals, without estimating individual derivative words for a long chain.

<a id="part-division-from-the-costs-on-dyadic-the-interval-estimate"></a>

#### (ii) The interval estimate

Let $H_j\subset L^2(\mathbb T_z;E)$ be closed, invariant under multiplication by $z$, and increasing with $j\in\mathbb Z$. The Hilbert space $E$ is arbitrary. Put

$$
\mathcal H=\bigoplus_{j\in\mathbb Z} w^j H_j .
$$

 For $F\in A(\mathbb D^2)^{1\times m}$ with $\delta\le|F|\le1$ on the whole closed bidisk let $K_{\mathcal H}$ be the least Hardy division cost. For each finite integer interval $I$ let $P_I$ cut out its $w$-frequencies and $K_I$ denote the cost of $P_I F$ from $(P_I\mathcal H)^m$ onto $P_I\mathcal H$, with zero cost on the zero space. Take a partition $\mathcal I$ of $\mathbb Z$ into finite intervals and set

$$
L=\sup_I K_I,\qquad
 Z=\sup_{\|b\|_\infty\le1}
        \left\|\sum_{I<J}P_I M_b P_J\right\|_{2\to2}
$$

 on scalar torus functions, testing finite Fourier sums. Then

<a id="equation-division-from-the-costs-on-dyadic-intervals-the-interval-estimate"></a>

$$
K_{\mathcal H}\le C_{m,\delta}(1+Z)(1+L).
\tag{32.3.12}
$$

 In particular $Z\le C$ for the dyadic intervals on both sides of any cut as in [Proposition 22.7.1(i)](fourier-projections-and-rectangles.md#part-a-uniform-bound-for-arrays-with-the-bound). Refining each into at most $M$ subintervals costs at most $C(1+\log(1+M))$ for $Z$. These assertions use precisely [(22.7.2)](fourier-projections-and-rectangles.md#equation-a-uniform-bound-for-arrays-with-few-truncating-multiplication-by-a-bounded-function), with the Fourier variable now $w$. The proof there groups intervals, independent of any equal-row property for this multiplier estimate. The same bound applies to $E$-valued inputs by tensoring. An individual algebra inverse already gives finiteness of the local costs by multiplication on the interval and truncation of later levels.

One cannot infer $L\le K_{\mathcal H}$ from compression. For $\mathcal H=L^2(\mathbb T^2)$ and $F=(\delta,\sqrt{1-\delta^2}\,w)$,

<a id="equation-division-from-the-costs-on-dyadic-intervals-the-interval-estimate-2"></a>

$$
K_{\mathcal H}=1,\qquad K_I=1/\delta
\tag{32.3.13}
$$

 on each nonempty finite interval. The first identity uses pointwise inversion on the torus. The second follows by testing the first level of the interval and using the constant inverse column.

<a id="part-division-from-the-costs-on-dyadic-proof-of-the-upper-bound"></a>

#### (iii) Proof of the upper bound

Use $H_z,H_w,B_0$ for the two columns and bivector field in [(22.1.5)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses), with $d=\iota_F$, so $H_w-H_z=dB_0$ and $B_0$ has no coefficient with both indices negative. The fields are bounded in terms of $m,\delta$. Let $f\in\mathcal H$ have finitely many $w$-levels and write $f_I=P_I f$. Choose $g_I\in (P_I\mathcal H)^m$ with $P_I Fg_I=f_I,\ \|g_I\|\le L\|f_I\|$, by the Hilbert minimum. Put

$$
r_I=Fg_I-f_I,\qquad l_I=1+\max I .
$$

 All $w$-frequencies of $r_I$ are at least $l_I$, and every coefficient belongs to $H_{l_I-1}$ by nesting and $z$-invariance. Write $P_{<l}$ and $P_{\ge l}$ for the corresponding half-line projections. An exact correction is

<a id="equation-division-from-the-costs-on-dyadic-intervals-proof-of-the-upper-bound"></a>

$$
u_I=H_z r_I+d\,P_{<l_I}(B_0 r_I)
    =H_w r_I-d\,P_{\ge l_I}(B_0 r_I).
\tag{32.3.14}
$$

 The second expression has frequencies at least $l_I$. In the first expression all coefficients lie in $H_{l_I-1}$. Indeed only negative $w$-indices of $B_0$ contribute inside the projection, and their $z$-indices are nonnegative. The claims follow first for polynomial fields with the indicated supports, then by bounded Fejér approximation and strong convergence on fixed second-norm inputs. Hence $u_I\in\mathcal H^m$, and $Fu_I=r_I$ by $d^2=0$.

For $g=\sum g_I$, orthogonality gives $\|g\|\le L\|f\|$, so $\|\sum r_I\|\le (1+L)\|f\|$. For any scalar multiplier $b$, the sum $\sum_I P_{<l_I}(b P_I v)$ has norm at most $(Z+1)\|b\|_\infty\|v\|$, adding the block diagonal to the strict triangle. Apply this to the entries of $B_0 F$ on $g$ and of $B_0$ on $f$, using

$$
\sum_I P_{<l_I}(B_0 r_I)=
        \sum_I P_{<l_I}\big((B_0F)P_I g-B_0 P_I f\big).
$$

 Thus $\sum u_I$ has the required bound. The column $g-\sum u_I$ solves for $f$. Density and weak compactness give [(32.3.12)](#equation-division-from-the-costs-on-dyadic-intervals-the-interval-estimate) on all inputs.

<a id="part-division-from-the-costs-on-dyadic-application-to-chains"></a>

#### (iv) Application to chains

For a sequence of polynomial inner matrices $U_j(z)$ on the same fiber at $j\ge0$, set $\Theta_0=I,\ \Theta_{j+1}=\Theta_j U_j^*$ on the circle and $H_j=\Theta_j H^2(E)$, with $H_j=0$ for negative $j$. The unitary coordinates from the copies of $H^2(E)$ give $z$ as the ordinary shift and $w$ as a forward shift with weight $U_j(z)$ at edge $j$. Nesting follows from $\Theta_j=\Theta_{j+1}U_j$. Compression to an interval gives exactly the path using the internal edges and zero at the last edge. This assertion uses only forward propagation, first for polynomial parents and then by uniform approximation. No joint diagonalization of the weights is used.

For finite paths use the same construction on the given levels and continue the last space constantly. Projection of a solution for a zero-extended target solves on the initial path, since later levels cannot feed back. One can instead truncate a dyadic interval at the last level and take a separate partition on the remaining constant part. A related question concerns uniform division on single blocks with substantial variation of the delays, for example increments of a quadratic. Such blocks can have arbitrarily many distinct rows in both directions. See [Proposition 32.4.1](#proposition-uniform-division-on-paths-with-varying-local-slopes) for varying slopes on paths, [Proposition 32.4.2](#proposition-local-changes-of-the-operator-averages-in-a-matching) for local operator averages and [Proposition 32.4.3](#proposition-folding-a-single-path-and-exact-division-on-cyclic-matchings) for a single cycle.

<a id="section-varying-slopes-and-folded-paths"></a>

## 32.4. Varying slopes and folded paths

A path may have varying slope and noncommuting weights. Extension followed by a correction at the first level gives a path bound. Folding the path in [Proposition 32.4.3](#proposition-folding-a-single-path-and-exact-division-on-cyclic-matchings) treats the specified cycles with monomial product, including an example where the sufficient operator-average test grows.

<a id="proposition-uniform-division-on-paths-with-varying-local-slopes"></a>

### Proposition 32.4.1. Uniform division on paths with varying local slopes

Fix any finite row length. This extends the use of [Proposition 32.2.3](#proposition-hardy-division-from-local-normal-approximations) to a changing slope, including paths of noncommuting weights. The uniform estimate on a path uses an extension to the left, followed by an exact correction of the solution at the starting level. [Lemma 32.3.3](#lemma-division-from-the-costs-on-dyadic-intervals) allows a change of scale between dyadic intervals.

<a id="part-uniform-division-on-paths-with-varying-a-path-theorem"></a>

#### (i) A path theorem

Take $n\ge1$ and square inner matrices $U_0(t),\ldots,U_{n-1}(t)$ of the same size, holomorphic on a neighborhood of the closed disk. Write

$$
V_{j,l}=U_{j+l-1}\cdots U_j,\qquad
  A_{j,l}=\sum_{i=j}^{j+l-1}a_i .
$$

 Use the path $P(t)$ on levels $0,\ldots,n$ with forward edge $U_j(t)$ from $j$ to $j+1$ and zero on the last level. Fix $C\ge1,\ 0\le\alpha<1,\ 0<\beta\le1$. Assume that for some $c>0$ and real $a_j$,

<a id="equation-uniform-division-on-paths-with-varying-local-a-path-theorem"></a>

$$
\begin{aligned}
 & c\le a_j\le Cc,\qquad |a_i-a_j|\le Cc(|i-j|/n)^\beta,\\
 &\sup_{|t|=1}\|t V_{j,l}'(t)-A_{j,l}V_{j,l}(t)\|
                  \le C c l^\alpha
           \qquad(0\le j<j+l\le n).
\end{aligned}
\tag{32.4.1}
$$

 For any bidisk algebra row $F$ of length $m$ with $\delta\le|F|\le1$ on the whole closed bidisk the Hardy right inverse cost satisfies

<a id="equation-uniform-division-on-paths-with-varying-local-a-path-theorem-2"></a>

$$
K(F(t,P(t)))\le C_*(m,\delta,C,\alpha,\beta).
\tag{32.4.2}
$$

 In particular there is no dependence on the size of the matrices, $n,c$, or the degrees in $F$. Powers of the path can be used by taking $F(t,w^p)$. Subproduct order is as displayed. A sufficient condition for the derivative estimate, with a change of constants when $c\ge1$, is support of the Taylor indices of $V_{j,l}$ in $[A_{j,l}-Cc l^\alpha,A_{j,l}+Cc l^\alpha]$, by the trigonometric polynomial bound of [Proposition 32.2.4(i)](#part-dyadic-derivative-deviations-of-inner-powers-result).

We first treat polynomial parents. The calculus on a path is contractive on scalar polynomials in the bidisk norm, by the single-contraction inequality on each frozen disk. The same holds for the bilateral chain below. Thus uniform approximation by polynomial rows, with a fixed smaller gap and harmless rescaling, passes the lower bound for the Hardy adjoint to the algebra case.

<a id="part-uniform-division-on-paths-with-varying-extension-and-radial-decay"></a>

#### (ii) Extension and radial decay

We may freely replace $t$ everywhere by $t^Q$ for an integer $Q$, including in the parent, whose first argument becomes $t^Q$. The derivative bound in [(32.4.1)](#equation-uniform-division-on-paths-with-varying-local-a-path-theorem) scales with $Q$, as do $a_j,c$. A solution for an input supported on multiples of $Q$ projects onto those multiples since the row has only such powers. Removing this substitution on that subspace is isometric. Take $Q$ so large that the rescaled $c\ge100(n+1)$. Round each rescaled $a_j$ to the nearest integer. The new error in the sum over $l$ indices is at most $l\le n\le c$, and $c n^{-\beta}\ge1$ absorbs the rounding in the Hölder bound. We retain the letters $c,C$ allowing $c$ to be halved and $C$ increased by a fixed factor.

Extend to all integer levels. Use $a_j=a_0=d$ for $j<0$ and $j\ge2n$, and interpolate from $a_{n-1}$ to $a_0$ linearly on the intervening right segment, rounding to integers. Use $U_j(t)=t^{a_j}I$ on every added edge. The slope bounds hold on all levels with a changed $C$, since the added linear part has slope at most $Cc/n$, with rounding absorbed as above. The derivative estimate holds on all intervals, since only one contiguous intersection with the original path contributes to the error. This is an extension of matrix functions and numerical slopes separately.

Let $W$ be the bilateral forward shift with these matrix weights on $\mathcal E=\ell^2(\mathbb Z;E)$, $E$ the original fiber. It is operator-norm holomorphic near the closed disk, contractive on it and unitary on the circle. For $0<r\le1,\ |\zeta|=1$, integration of the derivative of $r^{-A_{j,l}}V_{j,l}(r\zeta)$, using the maximum principle on the error in [(32.4.1)](#equation-uniform-division-on-paths-with-varying-local-a-path-theorem), gives

<a id="equation-uniform-division-on-paths-with-varying-local-extension-and-radial-decay"></a>

$$
\|V_{j,l}(r\zeta)-r^{A_{j,l}}V_{j,l}(\zeta)\|
 \le C l^{\alpha-1}(1-r^{A_{j,l}}).
\tag{32.4.3}
$$

 Choose a fixed $l_0$ with $C l_0^{\alpha-1}\le1/2$. The products of length $l_0$ have norm at most $1-(1-r^{c l_0})/2$. Iteration and contractivity imply, with constants depending only on [(32.4.1)](#equation-uniform-division-on-paths-with-varying-local-a-path-theorem) apart from $c$,

<a id="equation-uniform-division-on-paths-with-varying-local-extension-and-radial-decay-2"></a>

$$
\|W(s)^l\|\le C_1\exp[-c_1 l\min(c(1-|s|),1)] .
\tag{32.4.4}
$$

 The equality of the norm of a power with the supremum over starting sites follows from orthogonality of its outputs on distinct sites. This argument needs no lower bound on the order at zero of an individual edge.

<a id="part-uniform-division-on-paths-with-varying-a-commutator-estimate-near-the-circle"></a>

#### (iii) A commutator estimate near the circle

Put $A_i(t)=F_i(t,W(t))$, $u=1-|t|$. We will use the following estimate for the letters

$$
A_i(t),\quad u A_i'(t),\quad A_i(t)^*,\quad u A_i'(t)^* .
$$

 For any two of them $Y,Z$ there is a common bounded nonnegative function $\varepsilon$ such that

<a id="equation-uniform-division-on-paths-with-varying-local-a-commutator-estimate-near-the-circle"></a>

$$
\|[Y,Z]\|\le\varepsilon(u),\qquad
             \int_0^{2/c}\varepsilon(u)\,\frac{du}{u}\le C_2 .
\tag{32.4.5}
$$

 The letters are bounded by contractivity and Cauchy's estimate. All constants below are independent of the number of sites, $c$ and the matrix size.

Fix $0<u\le2/c,\ \zeta=t/|t|,\ M=1/(cu)$, and allow $|s-t|\le u/4$. Thus $M\ge1/2$. For a slope $b\in[c,Cc]$ use the comparison

$$
W_b(s)=(s/\zeta)^b W(\zeta).
$$

 Only integer slopes will be needed. All the corresponding letters for the row $F(s,W_b(s))$ at $t$, including their adjoints, belong to the commutative self-adjoint algebra generated by one unitary.

Here is the local change of basis. For an interval of sites starting at $j$, take the block diagonal $D$ with first block identity and block at $j+h$ equal to

<a id="equation-uniform-division-on-paths-with-varying-local-a-commutator-estimate-near-the-circle-2"></a>

$$
D_{j+h}(s)=(s/\zeta)^{-bh}\,V_{j,h}(s)V_{j,h}(\zeta)^* .
\tag{32.4.6}
$$

 Then $U_i(s)D_i(s)=D_{i+1}(s)(s/\zeta)^b U_i(\zeta)$ for internal edges. For $1\le h\le M$, if the slopes on the segment differ from $b$ by at most $c\sigma$, then

<a id="equation-uniform-division-on-paths-with-varying-local-a-commutator-estimate-near-the-circle-3"></a>

$$
\|D_{j+h}(s)-I\|\le C_3 (h^\alpha+h\sigma)/M .
\tag{32.4.7}
$$

 Indeed $s$ can be joined to $\zeta$ by the straight segment of length $O(u)$, in the closed disk with modulus at least $1-2u$. On it the scalar power with negative exponent costs at most $\exp(C u c h)$, bounded at these lengths. Differentiate [(32.4.6)](#equation-uniform-division-on-paths-with-varying-local-a-commutator-estimate-near-the-circle-2) along the segment, using [(32.4.1)](#equation-uniform-division-on-paths-with-varying-local-a-path-theorem) by the maximum principle and $|A_{j,h}-bh|\le c h\sigma$. This proves [(32.4.7)](#equation-uniform-division-on-paths-with-varying-local-a-commutator-estimate-near-the-circle-3). The estimate also holds with changed constants for $h\le2M$. For concatenated segments the new error from identity is at most the product of one plus the separate errors minus one. Indeed the block for the concatenation is the product of the block for the last segment and the earlier block conjugated by the unitaries at $\zeta$ of that last segment.

If $M\ge n$, use $b=d$ and take $D_i=I$ for $i\le0$, continuing by [(32.4.6)](#equation-uniform-division-on-paths-with-varying-local-a-commutator-estimate-near-the-circle-2) through $2n$ and then constantly to the right. By [(32.4.7)](#equation-uniform-division-on-paths-with-varying-local-a-commutator-estimate-near-the-circle-3) with $\sigma\le C$, the supremum of the errors is at most $C_4 n/M$. When this is below $1/2$, the inverse differs from identity by at most twice that error and $W(s)=D W_b(s)D^{-1}$. The same identity holds for $F_i(s,W(s))$. Comparing with the normal model on this disk and using Cauchy's estimate for the derivatives gives the bound $C_5 n/M$ in [(32.4.5)](#equation-uniform-division-on-paths-with-varying-local-a-commutator-estimate-near-the-circle). When $C_4 n/M\ge1/2$ the same bound with a larger constant follows from the individual letter norms.

For $1\le M<n$, choose

$$
0<\gamma<\min(1-\alpha,\beta/(1+\beta)),\quad
 R=\min(M,n/M)^\gamma,\qquad L=\lceil MR\rceil .
$$

 Consider a block of $L$ consecutive sites and its enlargement by $3L$ on each side. Freeze $b$ at the first slope of the enlarged block. There $\sigma\le C'(L/n)^\beta$. Concatenate at most $C'R$ pieces of length at most $\lfloor M\rfloor$ in [(32.4.6)](#equation-uniform-division-on-paths-with-varying-local-a-commutator-estimate-near-the-circle-2), with [(32.4.7)](#equation-uniform-division-on-paths-with-varying-local-a-commutator-estimate-near-the-circle-3) starting anew on each piece. As $R M^{\alpha-1}$ and $R(L/n)^\beta$ are bounded, this gives

<a id="equation-uniform-division-on-paths-with-varying-local-a-commutator-estimate-near-the-circle-4"></a>

$$
\max_i\|D_i-I\|\le C_6 e_M,\qquad
   e_M=M^{-(1-\alpha-\gamma)}
                  +(M/n)^{\beta-\gamma(1+\beta)} .
\tag{32.4.8}
$$

 The estimate is uniform on the local disk in $s$. In what follows, if $C_6 e_M\ge1/2$ one can use the trivial bound by $C' e_M$ on the commutator. Otherwise the inverse blocks have the same approximation up to a factor two.

In the second argument of each $F_i$ take a smooth low cutoff equal to one through $\lfloor L/2\rfloor$ and zero above $L$, with uniformly bounded circle kernel norm. For example take the difference of twice the Fejér mean of length $2k$ and the mean of length $k=\lfloor L/2\rfloor$, using multipliers $(1-|j|/k)_+$ at length $k$. For $L<4$ the commutator bound is trivial as $M\le4$. The tail is divisible by $w^k$, with quotient of uniformly bounded bidisk norm by the maximum principle. By [(32.4.4)](#equation-uniform-division-on-paths-with-varying-local-extension-and-radial-decay-2), on the local disk the resulting error in each evaluated symbol is at most $C_7 e^{-c_7 R}$, also for the frozen model since $b\ge c$. Cauchy's estimate gives the same bound up to constants for the scaled derivatives. This uses $1-|s|\ge3u/4$.

The cut polynomials and their derivatives have propagation at most $L$ in the site variable. Compressed to the enlarged block, their undifferentiated evaluations at $s$ are related by the similarity [(32.4.6)](#equation-uniform-division-on-paths-with-varying-local-a-commutator-estimate-near-the-circle-2), since every forward path connecting two sites there stays inside. The error estimate [(32.4.8)](#equation-uniform-division-on-paths-with-varying-local-a-commutator-estimate-near-the-circle-4) and the norm bound on the cut polynomial therefore give compressed difference at most $C e_M$, likewise for the scaled derivatives at $t$ by Cauchy and then for adjoints. Products of two such letters applied on the original block stay in its enlargement, including all intermediate sites. The two frozen cut letters commute on the whole chain. Thus the cut commutator on inputs supported on that block has norm at most $C e_M$. Tile the integer line by disjoint blocks of length $L$. Their enlargements overlap at most seven times, so Cauchy–Schwarz gives the same bound up to a fixed factor for the full cut commutator. Restore the tails at cost $C e^{-c_7 R}$.

Consequently [(32.4.5)](#equation-uniform-division-on-paths-with-varying-local-a-commutator-estimate-near-the-circle) holds with $C(n/M)$ for $M\ge n$, $C(e_M+e^{-c_7 R})$ for $1\le M<n$, and a constant on $[1/2,1]$. Each has bounded integral against $dM/M$ on its specified range, for the exponential term by splitting at $\sqrt n$. This proves [(32.4.5)](#equation-uniform-division-on-paths-with-varying-local-a-commutator-estimate-near-the-circle).

<a id="part-uniform-division-on-paths-with-varying-analytic-division-on-the-interior"></a>

#### (iv) Analytic division on the interior

We record an elementary fact. For any fixed $r_0<1$ one has a uniformly bounded analytic inverse $J(t,w)$ of $F(t,w)$ for $|t|<1,\ |w|<r_0$, with the bound allowed to depend on $m,\delta,r_0$. To see this, take a slightly larger compact $w$-disk. At each of its centers use a disk algebra inverse in $t$, then divide by the pairing for nearby $w$. Cauchy's estimate in $w$ and the uniform disk bound give a common positive radius of validity with a uniform norm. Use a finite cover and smooth partition in $w$ to obtain $V$, analytic in $t$, with $FV=1$, and $V,\bar\partial_w V$ bounded. Apply the one-variable Cauchy transform to $V\wedge\bar\partial_w V$ times a smooth cutoff equal to one on a neighborhood of the desired smaller disk, supported inside the cover. Its kernel $1/(\pi w)$ is locally integrable in plane area, giving a bounded primitive $B$ analytic in $t$. Then $J=V-\iota_F B$ works, since $\iota_F(V\wedge\bar\partial_w V)=\bar\partial_w V$.

By [(32.4.4)](#equation-uniform-division-on-paths-with-varying-local-extension-and-radial-decay-2) on $u\ge1/c$, the powers are bounded by $C_1 e^{-c_1 l}$. Choose $e^{-c_1}<r_1<r_0<1$. Taylor coefficients in $w$ of $J$ have norm at most $C r_1^{-l}$, uniformly in $t$. Thus $J(t,W(t))=J_*(t)$ converges in operator norm, is uniformly bounded and analytic on $u>1/c$ and satisfies $A J_*=I$ there. The pairing follows by absolute convergence and multiplication by the polynomial row. The inverse is needed only in this inner disk.

<a id="part-uniform-division-on-paths-with-varying-integration-and-the-hardy-solution"></a>

#### (v) Integration and the Hardy solution

Use the commuting row $A$, Koszul differential $d_A$, Laplacian $S$ and canonical homotopy $T=d_A^*S^{-1}$ of [Proposition 32.2.3](#proposition-hardy-division-from-local-normal-approximations), denoting the parts from degrees zero and one by $T_0,T_1$. Here $d$ in [Proposition 32.4.1(ii)](#part-uniform-division-on-paths-with-varying-extension-and-radial-decay) was the constant integer slope. The pointwise commuting inverse assumption of [Proposition 32.2.3](#proposition-hardy-division-from-local-normal-approximations) follows by scalar disk inversion in $w$ at each fixed $t$, followed by the contraction calculus. Thus $S$ is bounded below uniformly. [Theorem 32.2.5(i)](#part-uniform-division-on-the-tree-and-tree-calculation) explains the Hilbert space version. For clarity, we give the changes in [(32.2.9)](#equation-hardy-division-from-local-normal-approximations-energy-for-words-of-operators)–[(32.2.10)](#equation-hardy-division-from-local-normal-approximations-one-moment-equation).

On $u\le2/c$ the word estimates [(32.2.9)](#equation-hardy-division-from-local-normal-approximations-energy-for-words-of-operators) hold with a uniform constant. Indeed, for $Z=A_i'$ or its adjoint, the commutator with any fixed length word in $d_A,d_A^*, S^{-1}$ and exterior factors costs $C\varepsilon(u)/u$ by [(32.4.5)](#equation-uniform-division-on-paths-with-varying-local-a-commutator-estimate-near-the-circle) and the inverse commutator identity. Also

$$
\big|\|A_i' f\|^2-\|(A_i')^* f\|^2\big|
                        \le\varepsilon(u)\|f\|^2/u^2 .
$$

 These give [(32.2.9)](#equation-hardy-division-from-local-normal-approximations-energy-for-words-of-operators) on this ring by commuting the derivative to the input, using the good orientation for analytic or anti-analytic inputs as in [Proposition 32.2.3](#proposition-hardy-division-from-local-normal-approximations), and integrating errors with $\ell=\log(1/|t|^2)\le C u$ on the ring. The radial second means are bounded by the boundary second norm squared, and $\varepsilon+\varepsilon^2$ is integrable against $du/u$ by [(32.4.5)](#equation-uniform-division-on-paths-with-varying-local-a-commutator-estimate-near-the-circle).

Let $\chi=1$ for $u\le 5/(4c)$, $\chi=0$ for $u\ge7/(4c)$, with a smooth transition and $|\nabla\chi|\le Cc$. Use

$$
V_0=\chi T_0+(1-\chi)J_*,\qquad
     T_1\bar\partial V_0=
      \chi T_1\bar\partial T_0+(\bar\partial\chi)T_1(T_0-J_*).
$$

 Then $A V_0=I$. For analytic polynomial inputs $x$ and rows $h$ test the last display in $\int h(T_1\bar\partial V_0)x\,dA_{\rm area}$ with normalized area. The transition term has operator norm $O(c)$ on a ring of thickness $O(1/c)$, so the integral costs $C\|h\|_2\|x\|_2$. For the first term apply exactly the integration by parts of [(32.2.10)](#equation-hardy-division-from-local-normal-approximations-one-moment-equation), writing the integral as that of $\ell\,\partial(t h\chi T_1\bar\partial T_0 x)$. All terms with $\chi$ undifferentiated cost $C\|h\|_2\|x\|_2$ by the ring estimates on words and the ordinary Hardy derivative energy. In particular when two derivatives fall on operator factors, one derivative with its word acts on the anti-analytic input $h^*$. The extra term with $\partial\chi$ costs the same by $\ell=O(1/c)$, $\|\bar\partial T_0\|=O(c)$ on the transition ring and its thickness. This proves the complete moment estimate.

As in [Proposition 32.2.3](#proposition-hardy-division-from-local-normal-approximations), $d_A T_1\bar\partial V_0=\bar\partial V_0$, by the degree-one homotopy and $d_A\bar\partial V_0=0$. Hilbert duality gives a degree-two boundary vector $b$ of norm at most $C\|x\|_2$ with $\int t h b\,dm=\int h(T_1\bar\partial V_0)x\,dA_{\rm area}$. Stokes against polynomial rows in degree one shows $V_0x-d_A b$ has analytic boundary values. This solves $A y=x$ with $\|y\|_2\le C\|x\|_2$ on the bilateral chain, by density and weak compactness.

<a id="part-uniform-division-on-paths-with-varying-removing-all-negative-sites"></a>

#### (vi) Removing all negative sites

Give the bilateral equation a target supported in $0,\ldots,n$. Let $y$ be the solution just obtained and $v$ its restriction to negative sites, extended by zero. Write $S_{\mathbb Z}$ for the bilateral unweighted shift, and

$$
A^0(t)=F(t,t^d S_{\mathbb Z}).
$$

 The vector $A^0 v$ has no negative sites. Indeed on those outputs only negative inputs and edges are used, so the result agrees there with $Ay$. On the nonnegative sites $A^0$ is the ordinary product Hardy multiplication by the gapped row $F(t,t^d w)$ after Fourier identification. Ordinary product Hardy division, for instance [§22.1](fourier-projections-and-rectangles.md#section-fourier-subspaces-and-finite-sections) with a quadrant, gives a column $q$ supported on nonnegative sites with $A^0 q=A^0 v$ and $\|q\|\le C\|v\|$, tensoring with $E$.

Now $v-q$ is a degree-one cycle for $A^0$ on the whole bilateral space. Under Fourier transformation of the site variable, divide by the disk rows $F(t,t^d\lambda)$, $|\lambda|=1$. Choose uniformly bounded inverses measurable in $\lambda$ by a finite local cover and partition as in [Proposition 21.2.3](local-cells-and-extension-metrics.md#proposition-scalar-disk-distances-for-a-single-operator-observation), using continuity for each fixed polynomial parent. Wedging each inverse on the left of the cycle gives a degree-two $b_0$ with $d_{A^0} b_0=v-q$ and $\|b_0\|\le C\|v\|$. It is analytic in $t$ in the Hilbert space sense.

Consequently $y-d_A b_0$ still solves the bilateral equation and vanishes on negative sites, since $d_A b_0=d_{A^0} b_0$ on those sites. Its norm is bounded by $C\|x\|$. Truncate this solution to $0,\ldots,n$. The output on the retained levels is unchanged, by forward propagation and absence of negative inputs. This proves [(32.4.2)](#equation-uniform-division-on-paths-with-varying-local-a-path-theorem-2), after undoing the substitution of [Proposition 32.4.1(ii)](#part-uniform-division-on-paths-with-varying-extension-and-radial-decay). The correction is needed because the preceding negative levels can contribute to the start of the path.

<a id="part-uniform-division-on-paths-with-varying-consequences-and-checks"></a>

#### (vii) Consequences and checks

For a path of monomial delays $U_j(t)=t^{d_j}I$, the second condition of [(32.4.1)](#equation-uniform-division-on-paths-with-varying-local-a-path-theorem) is exactly $|\sum_{i=j}^{j+l-1}(d_i-a_i)|\le C c l^\alpha$. Take $D_j=j^2,\ j\ge0,\ d_j=D_{j+1}-D_j=2j+1$. On every dyadic interval $N\le j<2N$ the internal edges satisfy [(32.4.1)](#equation-uniform-division-on-paths-with-varying-local-a-path-theorem) with $a_j=d_j,\ c=N$, fixed $C$, $\beta=1$ and zero error. The level zero stands separately. Applying [(32.3.12)](#equation-division-from-the-costs-on-dyadic-intervals-the-interval-estimate) with the cut at 1 gives uniform Hardy division on

<a id="equation-uniform-division-on-paths-with-varying-local-consequences-and-checks"></a>

$$
\overline{\operatorname{span}}\{
                    z^a w^j:j\ge0,\ a\ge-j^2\}
                       \quad\text{in }L^2(\mathbb T^2).
\tag{32.4.9}
$$

 The single sites have the disk bound at $w=0$. Finite initial segments follow by projection. For $D_j=\lfloor j^\kappa\rfloor$, fixed $\kappa\ge1$, take $a_j=(j+1)^\kappa-j^\kappa$ on the same blocks. First and second derivative estimates on $[N,2N]$ give the slope and Lipschitz bounds with $c$ comparable to $N^{\kappa-1}$, and the summed rounding error is at most one. Constants can depend on $\kappa$. This also proves the estimate for arbitrary block scales whenever the internal edges of each dyadic interval satisfy [(32.4.1)](#equation-uniform-division-on-paths-with-varying-local-a-path-theorem) with common $C,\alpha,\beta$. No hypothesis on the joining edges is needed in [(32.3.12)](#equation-division-from-the-costs-on-dyadic-intervals-the-interval-estimate).

As a matrix check, take arbitrary orthogonal projections $Q_j$ and $T_Q=I-Q+tQ$ with $U_{2j}=t^{2j+1}T_{Q_j}$, $U_{2j+1}=t^{2j+2}T_{I-Q_j}$. Complete consecutive pairs contribute a scalar extra delay of one. In any subproduct the leftover factors at the two ends contribute at most two to the boundary derivative error about the slope sequence $a_i=i+1+1/2$, by the product rule and boundary unitarity. Hence the same dyadic conclusion holds for these weights without a commutation assumption across pairs.

For a numerical check of [(32.4.6)](#equation-uniform-division-on-paths-with-varying-local-a-commutator-estimate-near-the-circle-2), multiply these last weights by $t^N$, take $n=2N+1$ and $Q_j$ the rank-one projection onto $(\cos(1.21j),\sin(1.21j))$. For $N=3,8,32,128,512$, at $\zeta=1,\ s=1-1/(nN),\ b=N+1.5$, form each $D_h=s^{-bh}V_{0,h}(s)$ by prefix products. The maximum Frobenius norm of $U_i(s)D_i-s^b D_{i+1}$ over the edges was below $5\cdot10^{-16}$ in double precision. The algebraic identity covers general boundary phases and dimensions.

For a contrasting test, in the lifted matching chain with every edge $C_\tau(t)$, on the common constant vector the product derivative is zero at all powers. A positive lower slope in [(32.4.1)](#equation-uniform-division-on-paths-with-varying-local-a-path-theorem) would force $l\le C l^\alpha$, impossible for arbitrarily long paths at fixed constants. Even after removing constants there can be two reducing pieces with different speeds. For example the shift on an even cycle and the antipodal matching commute. On nonconstant even and odd characters of the shift the speeds are respectively zero and one for cycle length at least four. Both pieces themselves have disk division. Thus [(32.4.1)](#equation-uniform-division-on-paths-with-varying-local-a-path-theorem) is a sufficient test and does not resolve the general matching problem. An extension must account for slope changes across invariant directions or failing concentration on arbitrarily many length scales.

<a id="proposition-local-changes-of-the-operator-averages-in-a-matching"></a>

### Proposition 32.4.2. Local changes of the operator averages in a matching

We obtain a sufficient estimate on the linear matrices of [Theorem 32.2.2](#theorem-one-permutation-cycle-and-a-perfect-matching) and [Theorem 32.2.5](#theorem-uniform-division-on-the-tree-and-local-lower-bounds-on). It permits different speeds in directions that need not reduce the pencil. The proof estimates commutators for the whole parent, using a local comparison with an operator average rather than a scalar speed.

<a id="part-local-changes-of-the-operator-averages-the-estimate"></a>

#### (i) The estimate

Let $U$ be unitary and $P$ an orthogonal projection on a finite-dimensional or separable Hilbert space. Let

$$
W(t)=U(I-P+tP),\quad H=UPU^*,\quad V=W(\zeta),\quad
 \mathcal U X=V X V^*,\qquad |\zeta|=1 .
$$

 One can first separate any common reducing summand on which $W$ is constant unitary. That part has uniform disk division by the spectral theorem and disk inverses as in [Proposition 32.4.1(vi)](#part-uniform-division-on-paths-with-varying-removing-all-negative-sites). On the remaining space take the following functions of $\zeta$, for dyadic $M$ starting at 1,

$$
\mathcal A_M=M^{-1}\sum_{j=0}^{M-1}\mathcal U^j,\qquad
  D_M=\mathcal A_M H,\qquad r_M=\|D_M-D_{2M}\|,\qquad
  b_M=\mathbf1_{\{\inf D_M<\kappa\}},
$$

 where $\inf D_M$ denotes the bottom of the spectrum and $0<\kappa<1$ is fixed. Assume

<a id="equation-local-changes-of-the-operator-averages-in-the-estimate"></a>

$$
B=\sup_{I\subset\mathbb T}
          \frac1{|I|}\int_I\sum_{M\ge 1/|I|}(r_M+b_M)\,dm <\infty ,
\tag{32.4.10}
$$

 using arcs with normalized length, including the circle. Then, for every $m,\delta$ and parent $F$ of this length and gap on the closed bidisk, for every integer $p\ge1$,

<a id="equation-local-changes-of-the-operator-averages-in-the-estimate-2"></a>

$$
K(F(t,W(t)^p))\le C_{m,\delta,\kappa}(1+B).
\tag{32.4.11}
$$

 Here $K$ is the Hardy division cost. The sum concerns successive dyadic changes of positive contractions $D_M$, with no specified common limit and no fixed choice of eigenvectors. For the power assertion use the admissible parent $F(t,w^p)$. It suffices by approximation to prove the claim for polynomial parents with $p=1$.

<a id="part-local-changes-of-the-operator-averages-an-averaging-identity-with-a-small-change-of-basis"></a>

#### (ii) An averaging identity with a small change of basis

Use $C_M=\mathcal A_M D_M$, and put $E_M=\sum_{L\le M}(L/M)^{1/2} r_L$ with dyadic indices. Then

<a id="equation-local-changes-of-the-operator-averages-in-an-averaging-identity-with-a-small"></a>

$$
\begin{aligned}
   &\|C_M-D_M\|\le C E_M,\qquad
          \|(I-\mathcal U) C_M\|\le2 r_M/M,\\
   &H-C_M=(I-\mathcal U)X_M+R_M,\qquad
      \|X_M\|\le C M E_M,\quad \|R_M\|\le C E_M.
 \end{aligned}
\tag{32.4.12}
$$

 For the first bound, for $0\le j\le M$,

$$
(I-\mathcal U^j)D_M=M^{-1}(I-\mathcal U^M)
                                   \sum_{i=0}^{j-1}\mathcal U^i H .
$$

 Split the sum into consecutive blocks using the binary digits of $j$. Each contribution of length $L$ before division by $M$ is at most $L\|(I-\mathcal U^M)D_L\|\le 2L\sum_{L\le J\le M}r_J$, by telescoping to $D_M$ and $(I-\mathcal U^M)D_M=2(D_M-D_{2M})$. Sum the geometric weights, then average in $j$. The bound on $(I-\mathcal U)C_M$ follows by cancellation of the internal terms.

Next $D_L-D_{2L}=(L/2)(I-\mathcal U) C_L$, so take

$$
X_M=\tfrac12\sum_{L<M}L(C_L-C_M),\qquad
 R_M=D_M-C_M+\tfrac{M-1}{2}(I-\mathcal U)C_M.
$$

 The bound on $R_M$ is immediate. For $X_M$ the sum of $L\|D_L-D_M\|$ is $O(M E_M)$, and $\sum_{L<M} L E_L\le C M E_M$, by summing the geometric weights in reverse order. The first bound of [(32.4.12)](#equation-local-changes-of-the-operator-averages-in-an-averaging-identity-with-a-small) at $L,M$ now gives the required estimate. All constants in this section are absolute.

<a id="part-local-changes-of-the-operator-averages-at-one-boundary-point-and-one-scale"></a>

#### (iii) At one boundary point and one scale

Take $t=(1-u)\zeta,\ 0<u\le1/4$, and dyadic $M$ with $1/2<uM\le1$. Use $|s-t|\le u/4$, write $\lambda_s=s/\zeta-1$, and put

$$
A_s=W(s)=(I+\lambda_s H)V,\quad
  T_s=(I+\lambda_s C_M)V,\quad J_s=I+\lambda_s X_M .
$$

 Suppose $b_M=0$. Since $C_M\ge\kappa I$, $\|T_s\|\le1-\frac34\kappa u$ by scalar convexity. We also have

<a id="equation-local-changes-of-the-operator-averages-in-at-one-boundary-point-and-one"></a>

$$
\|A_s^l\|+\|T_s^l\|\le C_\kappa e^{-c_\kappa u l}.
\tag{32.4.13}
$$

 In fact $A_s^M V^{*M}$ is the ordered product with projections $\mathcal U^i H,\ 0\le i<M$, in increasing order from left to right. Apply it to $y_0$, writing $y_{j+1}=(I+\lambda_s Q_j)y_j,\ Q_j=\mathcal U^{M-1-j}H$. The squared norm loss is $(1-|s|^2)\sum_j\|Q_j y_j\|^2$. Also

$$
\kappa M\|y_0\|^2\le\sum_j\|Q_j y_0\|^2
       \le 2(1+M^2|\lambda_s|^2)\sum_j\|Q_j y_j\|^2
$$

 by summing increments and Cauchy–Schwarz. As $M u>1/2$ and $M|\lambda_s|\le5/4$, the power has norm at most a constant strictly below one. This proves [(32.4.13)](#equation-local-changes-of-the-operator-averages-in-at-one-boundary-point-and-one).

From [(32.4.12)](#equation-local-changes-of-the-operator-averages-in-an-averaging-identity-with-a-small),

<a id="equation-local-changes-of-the-operator-averages-in-at-one-boundary-point-and-one-2"></a>

$$
\begin{aligned}
  \|J_s-I\|&\le C E_M,\\
  A_s J_s-J_s T_s&=
       \big[\lambda_s R_M+
           \lambda_s^2(H\mathcal U X_M-X_M C_M)\big] V ,
                  \qquad \|A_s J_s-J_s T_s\|\le C u E_M .
 \end{aligned}
\tag{32.4.14}
$$

 For contractions $A,T$ with [(32.4.13)](#equation-local-changes-of-the-operator-averages-in-at-one-boundary-point-and-one) and any $J$, scalar polynomial $f$ of disk norm at most one, one has

<a id="equation-local-changes-of-the-operator-averages-in-at-one-boundary-point-and-one-3"></a>

$$
\|f(A)J-J f(T)\|\le C_\kappa u^{-1}\|AJ-JT\| .
\tag{32.4.15}
$$

 Indeed integrate $f(\xi)(\xi-A)^{-1}(AJ-JT)(\xi-T)^{-1}$ around the unit circle with $d\xi/(2\pi\mathrm i)$. On taking scalar pairings the integrated squared norms of the two resolvent vectors cost at most $C_\kappa/u$ times their squared input norms by Parseval and [(32.4.13)](#equation-local-changes-of-the-operator-averages-in-at-one-boundary-point-and-one), including for the adjoint resolvent. Cauchy–Schwarz proves the claim. It follows that $\|f(A_s)-f(T_s)\|\le C_\kappa E_M$, without inverting $J_s$.

For $s,v$ in the indicated disk,

$$
\|[T_s,T_v^*]\|\le C u\,\|(I-\mathcal U)C_M\|
                             \le C u^2 E_M.
$$

 Indeed $T_s T_v^*$ is the polynomial $(I+\lambda_s C_M)(I+\bar\lambda_v C_M)$ and $T_v^* T_s$ is its conjugate by $V^*$ on the left. Apply [(32.4.15)](#equation-local-changes-of-the-operator-averages-in-at-one-boundary-point-and-one-3) twice to obtain $\|[f(T_s),g(T_v)^*]\|\le C_\kappa E_M$ for any two scalar polynomial contractions, using the conjugated coefficients for $T_v^*$. The commutator without adjoint needs an estimate as well. Here

$$
[T_s,T_v]=(\lambda_s-\lambda_v)(C_M-\mathcal U C_M)V^2 ,
$$

 so the same proof applies. Substituting $A_s,A_v$ in the two commutators now costs at most $C_\kappa E_M$ in total.

<a id="part-local-changes-of-the-operator-averages-energy-and-the-local-summability-requirement"></a>

#### (iv) Energy and the local summability requirement

Apply the estimates with $f=F_i(s,\cdot),\ g=F_j(v,\cdot)$. The symbols are holomorphic in $s,v$ before taking adjoints. Cauchy estimates separately in these variables or their conjugates bound every commutator among

$$
F_i(t,W(t)),\quad u\,\frac{d}{dt}F_i(t,W(t))
                         \quad\text{and their adjoints}
$$

 by $C_\kappa (E_M+b_M)$ on the radial interval assigned to $M$. In the bad case $b_M=1$ use the bounded norms of the letters from the start. For $u>1/4$ the trivial bounds suffice.

Here is the needed measure check. From [(32.4.10)](#equation-local-changes-of-the-operator-averages-in-the-estimate),

$$
\int_I\sum_{M\ge1/|I|}(E_M+b_M)\,dm\le C(1+B)|I|.
$$

 Indeed the terms with $L\ge1/|I|$ in $E_M$ sum with bounded multiplicity after weighting. For smaller $L$ substitute $r_L\le1$ and sum both geometric series across the cutoff. Thus the measure $(E_M+b_M)\,du\,dm(\zeta)/u$ with the above $M=M(u)$, $u\le1/4$, has mass at most $C(1+B)|I|$ over $\zeta\in I,\ u\le |I|$. The possible additional comparable scale costs an absolute constant.

It follows that squared norms of analytic or anti-analytic polynomial inputs integrate against this measure at a cost $C(1+B)$ times their boundary second norm squared. For a direct proof, the Poisson bound for the norm on the disk at $t$ is at most $C$ times the infimum of the boundary Hardy–Littlewood maximal function of the norm on the arc of radius $u$ about $\zeta$, by summing dyadic annuli. Each superlevel set lies in the union of the boxes on components of the corresponding maximal superlevel set. Apply the preceding mass bound, integrate the squared levels and use the circle maximal inequality.

The argument of [Proposition 32.4.1(v)](#part-uniform-division-on-paths-with-varying-integration-and-the-hardy-solution) now gives [(32.2.9)](#equation-hardy-division-from-local-normal-approximations-energy-for-words-of-operators) on the entire disk with squared constant $C_{m,\delta,\kappa}(1+B)$. In detail, commutation past a fixed word costs $C(E_M+b_M)/u$ in norm, and reversal of the derivative orientation costs $C(E_M+b_M)/u^2$ in squared norm. The weighted area is $O(u)$ times area near the boundary and $(E_M+b_M)^2\le C(E_M+b_M)$. In the inner disk all letter derivatives are bounded and the logarithmic weight has finite integral. Use the pointwise commuting inverses from the frozen disk and the original [(32.2.10)](#equation-hardy-division-from-local-normal-approximations-one-moment-equation) argument on the entire disk. This proves [(32.4.11)](#equation-local-changes-of-the-operator-averages-in-the-estimate-2).

<a id="part-local-changes-of-the-operator-averages-checks-in-finite-quotients"></a>

#### (v) Checks in finite quotients

For an irreducible two-dimensional example take a rotation $U$ of angle $\pi/4$ and $P$ projection onto the first coordinate. The pair $U,I-2P$ gives a finite dihedral image and this representation occurs in its regular representation. Here $D_2\ge(1-1/\sqrt2)I/2$ since the two generating rank-one projections have unit vectors with absolute inner product $1/\sqrt2$, at every $\zeta$. The same lower bound persists for every dyadic $M\ge2$ by averaging. The two eigenvalues of $V$ have separation at least $\sqrt2$, as $|\operatorname{tr}V|\le\sqrt2$ and both have modulus one. The off-diagonal entries of $D_M$ in this basis are $O(1/M)$ by geometric summation, the diagonal entries independent of $M$. This gives [(32.4.10)](#equation-local-changes-of-the-operator-averages-in-the-estimate) for a fixed positive $\kappa$. At $\zeta=-1$, $V^2=I$, so the limiting $D_2$ has distinct eigenvalues. No scalar speed in [(32.2.11)](#equation-dyadic-derivative-deviations-of-inner-powers-result) works on this summand, since $t(W^M)'W^{*M}/M=D_M$ on the boundary.

Conversely $B$ in [(32.4.10)](#equation-local-changes-of-the-operator-averages-in-the-estimate) can grow on a nonconstant summand of actual single-cycle matchings even with $D_2\ge I/2$. For dyadic $M=2,4,\ldots,2^k$ concatenate words of length $2M$, consisting of $M$ alternating bits $0,1$ and then $M$ ones. Use the full word periodically with period $N$. Take $N$ sites each with four labels, and a shift $U$ forwarding the sites, incrementing the label modulo four on the last edge. This is one cycle. At a zero use the matching swapping labels two apart. At a one use the matching interchanging $0,1$ and $2,3$. With $P=(I-\tau)/2$ the site lines spanned by $(1,-1,1,-1)$ form a common reducing sum, orthogonal to constants. The weights there are the indicated bits as delay exponents, with a minus sign at the seam. Thus $D_M$ is diagonal with the averages on the preceding $M$ edges, independently of $\zeta$. Every two adjacent bits include a one. At the end of the word of length $2M$, the averages over the last $M,2M$ edges are $1,3/4$, so $r_M\ge1/4$ and $B\ge k/4$. [Theorem 32.2.5](#theorem-uniform-division-on-the-tree-and-local-lower-bounds-on)'s coset embedding preserves this summand in regular quotients with arbitrarily prescribed relation length.

This last example has no claim of large division cost. It can be controlled by breaking the period into its geometrically growing pieces and applying interval estimates if one also handles repeated periods and the seam. It establishes the loss for the sufficient test. The next missing step is a bound on the actual solution cost without the sum of operator norms in [(32.4.10)](#equation-local-changes-of-the-operator-averages-in-the-estimate), in particular when changes occur on different pieces at every scale.

<a id="proposition-folding-a-single-path-and-exact-division-on-cyclic-matchings"></a>

### Proposition 32.4.3. Folding a single path and exact division on cyclic matchings

A cycle with a monomial product costs at most a constant times the cost on one path with the last edge deleted. We give a bound for the whole single-cycle matching in [Proposition 32.4.2(v)](#part-local-changes-of-the-operator-averages-checks-in-finite-quotients) at all powers and lengths, despite the growing lower bound for the operator-average test there.

<a id="part-folding-a-single-path-and-exact-from-a-path-to-a-cycle-at-a-fixed-parent"></a>

#### (i) From a path to a cycle at a fixed parent

Let $U_j(t)$ be square polynomial inner matrices on the same finite-dimensional fiber $E$, $0\le j<N$, $N\ge1$. Assume

<a id="equation-folding-a-single-path-and-exact-division-from-a-path-to-a-cycle"></a>

$$
U_{N-1}\cdots U_0=t^D V
            \qquad(D\ge0\text{ integral},\ V\text{ constant unitary}).
\tag{32.4.16}
$$

 Write $W$ for the cyclic forward shift on these $N$ sites with the indicated weights, $P$ for the path obtained by setting its last edge to zero. With a fixed parent $F$ of length $m$ and gap $\delta$ on the whole closed bidisk,

<a id="equation-folding-a-single-path-and-exact-division-from-a-path-to-a-cycle-2"></a>

$$
K(F(t,W(t)))\le C_{m,\delta}(1+K(F(t,P(t)))).
\tag{32.4.17}
$$

 The orientation of the product matters. We need [(32.4.16)](#equation-folding-a-single-path-and-exact-division-from-a-path-to-a-cycle) only starting at site zero. Both costs are Hardy right inverse costs. In particular [(32.4.17)](#equation-folding-a-single-path-and-exact-division-from-a-path-to-a-cycle-2) holds for a powered substitution by using $F(t,w^p)$ on both sides of the inequality.

<a id="part-folding-a-single-path-and-exact-tail-solution"></a>

#### (ii) Tail solution

Put $B_0=I,\ B_j=U_{j-1}\cdots U_0$ for $1\le j<N$. Each $B_j$ has degree at most $D$, since $t^D B_j^*=V^* U_{N-1}\cdots U_j$ on the circle. Write $t=s^N$. Define the block diagonal Laurent polynomial $Z(s)$ by $Z_j=s^{-Dj}B_j(s^N)$, and let $S$ be the constant cyclic shift with identity on all but the closing edge, where the weight is $V$. Then

$$
W(s^N)Z(s)=Z(s)s^D S,\qquad
          s^{ND}Z,\ s^{ND}Z^{-1}\quad\text{are analytic inner}.
$$

 Indeed the first identity holds edge by edge, with [(32.4.16)](#equation-folding-a-single-path-and-exact-division-from-a-path-to-a-cycle) on the last edge. Each exponent of $Z$ lies in $[-ND,ND]$ and $Z^{-1}=Z^*$ on the circle.

For any input $v(t)$, solve for $s^{ND}Z^{-1}v(s^N)$ using $F(s^N,s^D S)$. Diagonalize the constant unitary $S$ and use the disk corona bound on each eigenvalue separately. Multiplication on each output component by $s^{ND}Z$ gives a solution with row $F(s^N,W(s^N))$ for target $s^{2ND}v(s^N)$. Project to powers divisible by $N$ and undo the substitution. Thus $t^{2D}v$ costs at most $C_{m,\delta}\|v\|$ on the cycle. This suffices by itself if $D=0$.

<a id="part-folding-a-single-path-and-exact-initial-coefficients"></a>

#### (iii) Initial coefficients

For $D>0$, repeat the weights in a one-sided infinite path starting at site zero, writing $\widetilde W$ for its forward shift. Given $x$ on the cycle, extend it by zero outside the first $N$ sites as $\widetilde x$. Solve $F(t,P)g=x$ on the path of $N$ sites, again extending the solution by zero. Put

$$
r=F(t,\widetilde W)g-\widetilde x .
$$

 The vector $r$ starts at site $N$ with norm bounded by $C_m\|g\|+\|x\|$. Use the circle coordinates of [Lemma 32.3.3(iv)](#part-division-from-the-costs-on-dyadic-application-to-chains), $\Theta_0=I,\ \Theta_{j+1}=\Theta_j U_{j\bmod N}^*$, so $H_j=\Theta_j H^2(E)$. In these coordinates the row is multiplication by $F(t,w)$, and every coefficient of $r$ is in $H_{N-1}$, by nesting and $t$-invariance. Hence solve for $r$ in

$$
\bigoplus_{j\ge N} w^j H_{N-1}
$$

 by ordinary product Hardy division, after factoring out $w^N\Theta_{N-1}$. This gives a column $v$ of norm at most $C_{m,\delta}\|r\|$ supported on these levels. In the path coordinates, at each site $j\ge3N$ its entries are divisible by $t^{2D}$. Indeed $\Theta_j^*\Theta_{N-1}$ is the forward product from edge $N-1$ through $j-1$, containing the two entire periods with edge indices $N,\ldots,3N-1$. These factors contribute $t^{2D}$ by [(32.4.16)](#equation-folding-a-single-path-and-exact-division-from-a-path-to-a-cycle).

In the path coordinates $g-v$ solves for $\widetilde x$. Reduce it modulo $t^{2D}$ by orthogonal projection onto those first $2D$ Taylor coefficients. It now has fewer than or equal to $3N$ occupied sites, all in the first three periods. Fold them by addition on each residue class modulo $N$, at cost at most $\sqrt3$. This solves for $x$ modulo $t^{2D}$ on the cycle. In detail for each monomial of the parent and finite input the residue sum intertwines the two forward shifts, since the weights repeat. Terms divisible by $t^{2D}$ never enter the lower Taylor coefficients. For polynomial parents take the residue sum on all finitely many output sites. For algebra parents approximate by polynomials, taking polynomials in the row before folding. For the fixed finite input, only finitely many steps can contribute to those Taylor coefficients, since any sufficiently long interval contains two full periods. This finite cutoff justifies the passage even though folding on arbitrary square-summable sequences is unbounded.

The folded column has norm at most $C_{m,\delta}(1+K(F(t,P)))\|x\|$. Its remaining error is $t^{2D}$ times a vector of at most that order, by contractivity of the cyclic calculus componentwise. Apply the tail solution to the error. This proves [(32.4.17)](#equation-folding-a-single-path-and-exact-division-from-a-path-to-a-cycle-2).

<a id="part-folding-a-single-path-and-exact-all-four-labels-of-the-example"></a>

#### (iv) All four labels of the example

Use the word, single-cycle shift $U$, matching $\tau$ and $W=U((I+\tau)/2+t(I-\tau)/2)$ of [Proposition 32.4.2(v)](#part-local-changes-of-the-operator-averages-checks-in-finite-quotients), with $k$ arbitrary. Then

<a id="equation-folding-a-single-path-and-exact-division-all-four-labels-of-the-example"></a>

$$
K(F(t,W(t)^p))\le C_{m,\delta}
         \quad\text{for every }p\ge1,\ k\ge1,\ F.
\tag{32.4.18}
$$

 On the four labels the following orthogonal vectors are simultaneous eigenvectors of both possible matchings,

$$
(1,1,1,1),\quad (1,-1,1,-1),\quad
       (1,1,-1,-1),\quad (1,-1,-1,1).
$$

 On the first vector all delays are zero. On the second, the delays are the bits and the label increment at the seam has sign minus. On the third the delays are the complementary bits, on the fourth they are all one. The label increment sends the third to minus the fourth and the fourth to the third. After normalization the last two lines thus give one cycle of length $2N$, with one complementary period followed by an all-one period, up to signs at their junctions. This verifies the orthogonal decomposition also for adjoints.

It remains to bound the path costs of one original or complementary period, and of the all-one period. On the sites of each half of each word, take the internal path without the outgoing edge from the last site. The alternating halves of either type satisfy [(32.4.1)](#equation-uniform-division-on-paths-with-varying-local-a-path-theorem) with $c=a_j=1/2$, $\alpha=0$, since every consecutive interval has discrepancy at most one. All-one halves have constant unit slope. All-zero halves have uniform division by compressing ordinary product Hardy multiplication to the initial levels in the second variable. A finite path of either full word sequence then has uniform cost by [(32.3.12)](#equation-division-from-the-costs-on-dyadic-intervals-the-interval-estimate). To verify the partition bound, for a word starting with size $M$ the preceding words have total length $2M-4$. The two half-intervals in coordinates $j+4$ are $[2M,3M)$ and $[3M,4M)$. Thus they refine the dyadic partition by at most a factor two with a translated cut. Extend the last space constantly as in [Lemma 32.3.3](#lemma-division-from-the-costs-on-dyadic-intervals) if needed. For the path on $2N$ sites, solve the first and then the second period, subtracting the forward contribution before the second solve. The matrix of the row is block lower triangular and has norm bounded by $C_m$, so the two solves have uniform combined cost. Constant scalar signs on path edges can also be removed by a constant diagonal unitary.

Both nontrivial cycles satisfy [(32.4.16)](#equation-folding-a-single-path-and-exact-division-from-a-path-to-a-cycle) by their scalar monomial weights. Apply [(32.4.17)](#equation-folding-a-single-path-and-exact-division-from-a-path-to-a-cycle-2) with $F(t,w^p)$. The all-zero component uses only disk division. This proves [(32.4.18)](#equation-folding-a-single-path-and-exact-division-all-four-labels-of-the-example) without any bound depending on the number of dyadic changes measured in [Proposition 32.4.2](#proposition-local-changes-of-the-operator-averages-in-a-matching). It applies to the embedded copies in regular quotients and makes no assertion on other summands of those quotients.

<a id="part-folding-a-single-path-and-exact-scope-of-the-reduction"></a>

#### (v) Scope of the reduction

The exact cycle of $p^2$ sites in [Theorem 32.2.2(ii)](#part-one-permutation-cycle-and-a-perfect-an-exact-finite-cycle-with-one-rank-one-projection-per) has [(32.4.16)](#equation-folding-a-single-path-and-exact-division-from-a-path-to-a-cycle) with $D=p,\ V=I$ because its ordered product is $B(t)^p=t^p I$. Hence its use in testing full inversion can be replaced, up to the constant in [(32.4.17)](#equation-folding-a-single-path-and-exact-division-from-a-path-to-a-cycle-2), by one path of $p^2$ sites with the final edge omitted, still with the powered parent. The simple half-intervals used in [(32.4.18)](#equation-folding-a-single-path-and-exact-division-all-four-labels-of-the-example) have no established counterparts for the general noncommuting line projections of [Theorem 32.2.2](#theorem-one-permutation-cycle-and-a-perfect-matching). In particular a uniform bound on these single paths would already be decisive. The cost of the auxiliary paths remains bounded above by $C_F$ for the respective parent via the contraction calculus. The proof does not require a uniform estimate on their number of dyadic changes.

<a id="section-positive-harmonic-resolvents-and-complementary-frames"></a>

## 32.5. Positive harmonic resolvents and complementary frames

Above the spectrum, resolvents yield dimension-independent moment estimates. A continuation bound and two energy bounds become relevant near the bottom of the spectrum. The complementary matrix examples test these requirements on larger classes. In [Proposition 32.5.4](#proposition-a-normal-boundary-ratio-with-two-nearly-isometric-frames) the entries nearly commute and the space is infinite dimensional.

<a id="proposition-positive-harmonic-resolvents-and-the-forced-pole-in-koszul-division"></a>

### Proposition 32.5.1. Positive harmonic resolvents and the forced pole in Koszul division (conditional)

This result concerns the finite matrix formulation of [Proposition 32.2.3](#proposition-hardy-division-from-local-normal-approximations). This gives dimension-independent energy and moment bounds for real spectral parameters above the spectrum. It also gives a necessary instability of the moments under continuation in the spectral parameter if the lower bound fails. No bound for that continuation is assumed.

<a id="part-positive-harmonic-resolvents-and-the-forced-a-real-interval-with-uniform-control"></a>

#### (i) A real interval with uniform control

Take a finite graded Hilbert space in degrees $0,\ldots,m$, an analytic differential $d(t)$ of degree $-1$ holomorphic past the closed disk, $d^2=0,\ \|d\|\le M$, $M\ge1$. Let

$$
D=d+d^*,\quad S=D^2=dd^*+d^*d,\qquad cI\le S\le M^2I \quad(c>0).
$$

 The upper bound follows by the orthogonality of the ranges of $d,d^*$, and their initial spaces. The lower one holds for the Koszul differential of [Proposition 32.2.3(ii)](#part-hardy-division-from-local-normal-approximations-energy-for-words-of-operators) with $c=(2m^2K^2)^{-1}$. The entrywise commuting inverses used there need only exist pointwise.

Use $t$ for the disk variable, $z$ for the spectral parameter, $e=(d')^*$, and

$$
R_z=(S-zI)^{-1},\qquad T_z=d^*R_z,\qquad U_z=dR_z .
$$

 They are defined for $z\in\Omega=\mathbb C\setminus[c,M^2]$. Both $d,d^*$ commute with $S$. With $dA_0=dx\,dy/\pi,\ \ell=\log(1/|t|^2)$ write $\|v\|_G^2=\int_{\mathbb D}\ell\|v\|^2dA_0$. If $X$ is analytic or anti-analytic with finite Hardy second norm and $Z=d'$ or $e$, then for **real** $z\ge4M^2$

<a id="equation-positive-harmonic-resolvents-and-the-forced-pole-a-real-interval-with-uniform-control"></a>

$$
\boxed{\quad
 \sqrt z\,\|Z R_z X\|_G+\|Z T_z X\|_G+\|Z U_z X\|_G
                      \le C_m\|X\|_2 .\quad}
\tag{32.5.1}
$$

 These bounds require no estimate on the frequencies, commutators or dimension. In fact they do not use $c$ for this range of $z$.

For $\tau=\sqrt z$ let $B=(\tau I-D)^{-1}>0$. Then $\partial B=B d' B,\ \bar\partial B=B e B$. Direct differentiation for analytic $X$ gives

<a id="equation-positive-harmonic-resolvents-and-the-forced-pole-a-real-interval-with-uniform-control-2"></a>

$$
\partial\bar\partial (X^* B X)
   =\|B^{1/2}(X'+d' B X)\|^2+\|B^{1/2}e B X\|^2 .
\tag{32.5.2}
$$

 For anti-analytic $X$ interchange $d',e$ and replace $X'$ by $\bar\partial X$. Integrate against $\ell\,dA_0$. For polynomial inputs the left side gives the boundary mean less the value at zero and is at most $(\tau-M)^{-1}\|X\|_2^2$. Now $B\ge(\tau+M)^{-1}I$, and the differentiated input has $G$-norm at most $\|X\|_2$. This bounds $\|Z B X\|_G$ by $(1+\sqrt3)\|X\|_2$. Since

$$
B=-(\tau R_z+T_z+U_z),
$$

 the three terms after applying $Z$ have different exterior degrees for a homogeneous input. Decompose a general input by degree. Approximation and Fatou give [(32.5.1)](#equation-positive-harmonic-resolvents-and-the-forced-pole-a-real-interval-with-uniform-control). The same proof works on any real interval $z\ge (1+\epsilon)M^2$ with constants depending also on $\epsilon>0$.

<a id="part-positive-harmonic-resolvents-and-the-forced-the-two-moments"></a>

#### (ii) The two moments

Define $g_z=T_z e R_z$ of degree $2$ and $r_z=R_z e R_z$ of degree $1$. Then

<a id="equation-positive-harmonic-resolvents-and-the-forced-pole-the-two-moments"></a>

$$
dT_z+T_zd=I+zR_z,\qquad
 \bar\partial T_z=d g_z-g_z d-z r_z .
\tag{32.5.3}
$$

 Indeed $\bar\partial T_z=eR_z-T_z(de+ed)R_z$, which gives the second identity. At zero $g_0=T_0\bar\partial T_0$, since $T_0^2=0$.

For analytic polynomial rows $h$ and columns $X$ of the appropriate degrees, for real $z\ge4M^2$,

<a id="equation-positive-harmonic-resolvents-and-the-forced-pole-the-two-moments-2"></a>

$$
\begin{aligned}
 \left|\int h g_z X\,dA_0\right| &\le C_{m,M} z^{-1}\|h\|_2\|X\|_2,\\
 \left|\int h r_z X\,dA_0\right| &\le C_{m,M} z^{-3/2}\|h\|_2\|X\|_2 .
 \end{aligned}
\tag{32.5.4}
$$

 Suppress $z$. Use $\partial R=-R d'T-T d'R,\ \partial T=-T d'T,\ \partial e=0$. In particular

$$
\begin{aligned}
 \partial g&=-T d'T eR-T eR d'T-T eT d'R,\\
 \partial r&=-R d'T eR-T d'R eR-R eR d'T-R eT d'R .
 \end{aligned}
$$

 Here the letter immediately before $d'R$ in $\partial R$ is $T$, as follows from $R d^*=T$. Integrate $\ell\,\partial(t h g X)$ as in [Proposition 32.2.3(iii)](#part-hardy-division-from-local-normal-approximations-one-moment-equation), and likewise for $r$. In every twice differentiated term move the first differentiated letter and preceding factor to $h^*$. Apply [(32.5.1)](#equation-positive-harmonic-resolvents-and-the-forced-pole-a-real-interval-with-uniform-control) at each end since $T^*=U,\ R^*=R$ on the real interval. The middle factor costs $C_M/z$, and for $r$ at least one end includes $R$ giving $C_m/\sqrt z$. In the once differentiated terms use [(32.5.1)](#equation-positive-harmonic-resolvents-and-the-forced-pole-a-real-interval-with-uniform-control) at the end away from the differentiated input, and the ordinary $C_M/z$ estimate at the other end. The $G$-norms of either input and its first derivative are bounded by its boundary second norm. This proves [(32.5.4)](#equation-positive-harmonic-resolvents-and-the-forced-pole-the-two-moments-2) and also applies to inputs analytic past the circle.

<a id="part-positive-harmonic-resolvents-and-the-forced-a-necessary-failure-of-bounded-continuation"></a>

#### (iii) A necessary failure of bounded continuation

Let $X$ be an analytic polynomial of degree zero in the grading with $\|X\|_2=1$. On the circle let

$$
p=P_+(d^*X),\qquad \rho=\|p\|_2,\qquad y=d^*X-p,\qquad t a=y^* .
$$

 Here $P_+$ keeps nonnegative Fourier modes, so $a$ is an analytic row, holomorphic past the circle, with $\|a\|_2\le M$. Since $t a d=-p^*d$, we have $\|a d\|_2\le M\rho$. Put

$$
B_X(z)=\int_{\mathbb T} t a T_z X\,dm,\qquad
 \Psi_X(z)=\int_{\mathbb D} a d g_z X\,dA_0,\qquad
 L_X(z)=\int_{\mathbb D} a r_z X\,dA_0 .
$$

 All three functions are holomorphic on $\Omega$ for each datum. Stokes and [(32.5.3)](#equation-positive-harmonic-resolvents-and-the-forced-pole-the-two-moments) give

<a id="equation-positive-harmonic-resolvents-and-the-forced-pole-a-necessary-failure-of-bounded-continuation"></a>

$$
B_X(z)=\Psi_X(z)-z L_X(z).
\tag{32.5.5}
$$

 There is a probability $\mu_X$ on $[c,M^2]$, the boundary average of the spectral measures of $S(t)$ at $X(t)$, for which

<a id="equation-positive-harmonic-resolvents-and-the-forced-pole-a-necessary-failure-of-bounded-continuation-2"></a>

$$
\left|B_X(z)-\int\frac{s}{s-z}\,d\mu_X(s)\right|
              \le\frac{M\rho}{\operatorname{dist}(z,[c,M^2])}.
\tag{32.5.6}
$$

 Indeed $dT_zX=SR_zX$ and $t a=X^*d-p^*$.

Consider a sequence with fixed $m,M,c$ and $\rho\to0$. Unit polynomial inputs suffice by density for any failure of the uniform lower Hardy adjoint estimate. Pass to a subsequence with $\mu_X$ converging weakly to $\mu$. Then

<a id="equation-positive-harmonic-resolvents-and-the-forced-pole-a-necessary-failure-of-bounded-continuation-3"></a>

$$
\begin{array}{ll}
  \Psi_X(0)\to 1,&\\
  \displaystyle\Psi_X(z)\to0,\qquad
  L_X(z)\to -\frac1z\int\frac{s}{s-z}\,d\mu(s)
                     & (z\ge4M^2,\ z\text{ real}).
 \end{array}
\tag{32.5.7}
$$

 The second line follows from [(32.5.4)](#equation-positive-harmonic-resolvents-and-the-forced-pole-the-two-moments-2) with $h=ad$ and [(32.5.5)](#equation-positive-harmonic-resolvents-and-the-forced-pole-a-necessary-failure-of-bounded-continuation)–[(32.5.6)](#equation-positive-harmonic-resolvents-and-the-forced-pole-a-necessary-failure-of-bounded-continuation-2). The indicated limit continues meromorphically to $\Omega$, with a simple pole at zero of residue $-1$.

In particular neither family $\Psi_X$ nor $L_X$ can be locally bounded on a connected open subset of $\Omega$ containing zero and a nontrivial interval of this real ray. Local boundedness would give a holomorphic subsequential limit by Montel. For $\Psi_X$ the identity theorem directly contradicts the value at zero. For $L_X$ use [(32.5.5)](#equation-positive-harmonic-resolvents-and-the-forced-pole-a-necessary-failure-of-bounded-continuation)–[(32.5.6)](#equation-positive-harmonic-resolvents-and-the-forced-pole-a-necessary-failure-of-bounded-continuation-2), or the nonremovable pole. A uniform local estimate for just one of these two families on such a region would suffice. For $\Psi_X$ it is the moment with the small row $a d$ that matters. A bound for the full bilinear form away from the real ray is stronger.

For the finite matching models of [Theorem 32.2.2](#theorem-one-permutation-cycle-and-a-perfect-matching), take the Koszul differential of $F(t,C_\tau(t)^p)$. For polynomial parents with fixed whole-bidisk gap, the disk inverses at frozen $t$ applied to the contraction $C_\tau(t)^p$ give the required pointwise hypothesis, with the disk algebra version or its dilated scalar correction as in [Proposition 32.2.3](#proposition-hardy-division-from-local-normal-approximations). Thus a uniform connected-region estimate as above for those data would exclude small adjoint norms. No such estimate follows from [(32.5.1)](#equation-positive-harmonic-resolvents-and-the-forced-pole-a-real-interval-with-uniform-control) on a real ray alone.

<a id="part-positive-harmonic-resolvents-and-the-forced-checks-and-remaining-question"></a>

#### (iv) Checks and remaining question

For the scalar pair $d_1=(a_0,b_0t),\ d_2=(-b_0t,a_0)^{\mathsf T}$ with positive constants, $X=1$, the boundary row is $(0,b_0)$. One gets $L_X=b_0^2/[(a_0^2-z)(a_0^2+b_0^2-z)]$, $\Psi_X=a_0^2 L_X,\ B_X=b_0^2/(a_0^2+b_0^2-z)$, confirming the sign and the normalization. Sending $a_0$ to zero loses the pointwise gap.

For a separate matrix check take

$$
W(t)=\begin{pmatrix}.31+.19\sin t&.21\cos t\\ .16\sin t&.18\cos t\end{pmatrix},
 \quad A_1=.64I+.12W,\quad A_2=.11I+W^2 .
$$

 At $t=.09j,\ 0\le j<50,\ z=0,-.3,4,10$, form the full eight-dimensional Koszul matrices. Compare the derivatives from $\partial S=d'd^*+d^*d'$ and $\bar\partial S=de+ed$ by the ordinary inverse rule against [(32.5.3)](#equation-positive-harmonic-resolvents-and-the-forced-pole-the-two-moments) and the displayed $\partial T,\partial g,\partial r$ formulas. The maximum Frobenius discrepancy was below $2\cdot10^{-16}$. This is an algebra test only.

The missing step is to reach zero with control of the actual associated moments. Real positivity in [(32.5.2)](#equation-positive-harmonic-resolvents-and-the-forced-pole-a-real-interval-with-uniform-control-2) is essential to the argument given here. A candidate continuation must account for both grades of the derivative, and for the part of $d^*X$ removed by the Hardy projection. A symmetric test and a limitation of the resulting normalized complexes appear in [Proposition 32.5.2](#proposition-a-symmetric-diagonal-test-and-a-forced-energy-for-all) and [Example 32.5.3](#example-a-nearly-isometric-complementary-matrix-counterexample).

<a id="proposition-a-symmetric-diagonal-test-and-a-forced-energy-for-all"></a>

### Proposition 32.5.2. A symmetric diagonal test and a forced energy for all lengths (conditional)

We work in the finite models of [Theorem 32.2.2](#theorem-one-permutation-cycle-and-a-perfect-matching). We normalize the row and its kernel separately and combine them into a complex of length two, even when the original row has more entries. The same Hardy vector can then be used at **both** ends of the moment of [Proposition 32.5.1](#proposition-positive-harmonic-resolvents-and-the-forced-pole-in-koszul-division). The test gives an exact scalar integral and forces two large energies under failure.

For background on inner co-analytic complements see Treil, §2 [[44]](../references.md#ref-treil-matrix). We prove the needed normalizations and extremal assertions here. The extra pointwise lower bound on the kernel frame in this application uses the original Koszul differential.

<a id="part-a-symmetric-diagonal-test-and-a-uniform-normalization"></a>

#### (i) Uniform normalization

Fix $m\ge2,\ 0<\delta<1$, a polynomial parent $F$ with $\delta\le|F|\le1$ on the whole closed bidisk, and the even dimension $N$, matching $\tau$ and power $p\ge1$ of [Theorem 32.2.2](#theorem-one-permutation-cycle-and-a-perfect-matching). Put $n=mN$,

$$
D_1(t)=F(t,C_\tau(t)^p):\mathbb C^n\longrightarrow\mathbb C^N,\qquad
 \beta=\inf_{\|x\|_{H^2}=1}\|M_{D_1}^*x\|.
$$

 Write $D_2$ for the next Koszul map. There is $c=c(m,\delta)>0$, which we take $\le1$, such that on the closed disk

<a id="equation-a-symmetric-diagonal-test-and-a-forced-uniform-normalization"></a>

$$
D_1D_1^*\ge cI,\qquad D_1^*D_1+D_2D_2^*\ge cI,\qquad
   \|D_1\|,\|D_2\|\le1.
\tag{32.5.8}
$$

 Indeed [Proposition 32.2.3(ii)](#part-hardy-division-from-local-normal-approximations-energy-for-words-of-operators) applies using the frozen disk corona solutions at the contraction $C_\tau(t)^p$. On the boundary joint unitary diagonalization of the argument reduces the estimates to the scalar Koszul maps. In particular $D_1D_1^*\ge\delta^2 I$ there, and the norm bounds extend by the maximum principle.

There are rational matrices $P,A_0,K_0$ holomorphic past the circle, with $P$ square of size $N$ invertible throughout the closed disk, such that

<a id="equation-a-symmetric-diagonal-test-and-a-forced-uniform-normalization-2"></a>

$$
\begin{gathered}
 D_1=P A_0,\qquad \|P\|_\infty\le1,\qquad \|P^{-1}\|_\infty\le\delta^{-1},
 \qquad \operatorname{ran} K_0(t)=\ker A_0(t),\\
 A_0 A_0^*=I_N,\quad K_0^* K_0=I_{n-N}\quad (|t|=1),\\
 A_0 A_0^*\ge cI_N,\quad K_0^* K_0\ge cI_{n-N}\quad (|t|\le1).
 \end{gathered}
\tag{32.5.9}
$$

 Here and below a rational matrix holomorphic past the circle is holomorphic in a neighborhood of the closed disk.

For details, a strictly positive square trigonometric polynomial $W$ of degree $l$ has the form $O^*O$ on the circle with $O$ an analytic polynomial, invertible on the closed disk. Indeed the shift on the analytic closure for the weight $W$ is a pure isometry with wandering dimension the matrix size, by equivalence of norms and the constant-coefficient quotient. Its unitary identification with standard vector Hardy space intertwines the shifts. In the ordinary norms that map and its inverse are bounded analytic multipliers, since they commute with the shift (apply to constants and polynomials, then to adjoints on reproducing kernels). Thus the multiplier $O$ gives $W=O^*O$ by testing all monomial pairs. From $O=O^{-*}W$ no frequencies above $l$ occur, and bounded invertibility gives invertibility through the boundary. Transpose to factor $D_1D_1^*=P P^*$ and use $A_0=P^{-1}D_1$. The maximum principle and [(32.5.8)](#equation-a-symmetric-diagonal-test-and-a-forced-uniform-normalization) give the asserted bounds.

A polynomial basis matrix $V$ of the kernel on the closed disk, with polynomial left inverse, is obtained by diagonalizing $D_1$ by unimodular polynomial row and column operations. One can reduce entries in the pivot row and column by division with remainder, switching to a nonzero remainder of lower degree whenever one occurs. Clear the pivot row and column and repeat on the remaining rectangle. All $N$ pivots are nonzero everywhere on the closed disk by [(32.5.8)](#equation-a-symmetric-diagonal-test-and-a-forced-uniform-normalization). Use the last $n-N$ columns of the right transformation. Factor $V^*V=O^*O$ and put $K_0=VO^{-1}$. Then $D_2=K_0 E$ with $E$ analytic past the circle by the polynomial left inverse of $V$. On the circle $\|E\|\le1$, hence the same holds inside. Consequently $K_0 K_0^*\ge D_2D_2^*$, which is bounded below by $cI$ on $\ker D_1$ as a quadratic form. This gives the last bound in [(32.5.9)](#equation-a-symmetric-diagonal-test-and-a-forced-uniform-normalization-2).

<a id="part-a-symmetric-diagonal-test-and-a-a-length-two-complex-and-a-common-extremizer"></a>

#### (ii) A length-two complex and a common extremizer

Define

$$
A=\begin{pmatrix}A_0&0\\0&K_0^{\mathsf T}\end{pmatrix},\qquad
 J=\begin{pmatrix}0&-I_n\\I_n&0\end{pmatrix},\qquad K=J A^{\mathsf T}.
$$

 Thus $A$ has size $n$ by $2n$. We have

$$
AK=0,\quad \operatorname{ran}K=\ker A,\quad
 K^*K=(AA^*)^{\mathsf T},\quad cI\le AA^*\le I
$$

 and $AA^*=I,\ A^*A+KK^*=I$ on the circle. Use $d_1=A,d_2=K$. Its square Laplacian satisfies $cI\le S\le I$ on all grades since the two middle ranges are orthogonal complements.

Let $G=M_A M_A^*$ on $H^2(\mathbb C^n)$, $\lambda^2=\inf\operatorname{spec}G$, $r=\sqrt{1-\lambda^2}$. Then

<a id="equation-a-symmetric-diagonal-test-and-a-forced-a-length-two-complex-and-a"></a>

$$
0<\beta\le\lambda\le\beta/\delta .
\tag{32.5.10}
$$

 If $r>0$ there are unit Hardy columns $X,b$ analytic past the circle, of sizes $n,2n$, with the following identities. For a boundary vector write $\mathcal C v=\bar t\,\bar v$.

<a id="equation-a-symmetric-diagonal-test-and-a-forced-a-length-two-complex-and-a-2"></a>

$$
\boxed{\begin{aligned}
 GX&=\lambda^2 X,\qquad M_A^*X=\lambda b,\qquad A b=\lambda X,\\
 A^* X&=\lambda b-rJ\mathcal C b,\qquad K^* b=r\mathcal C X,\qquad
                         |b|=|X|\quad\text{on the circle}.
 \end{aligned}}
\tag{32.5.11}
$$

 The normalization of $b$ and the common $X$ in the two conjugation equations will matter.

Both diagonal blocks of $A$ have analytic right inverses on a neighborhood of the closed disk by the construction of [(32.5.9)](#equation-a-symmetric-diagonal-test-and-a-forced-uniform-normalization-2), so $\lambda>0$. Moreover $I-G=H^*H$ for $H X=P_- A^* X$, by boundary co-isometry. This Hankel operator is compact by polynomial approximation. If $r>0$ the bottom is attained. Every vector in this eigenspace is analytic past the circle since $X=r^{-2}H^*H X$ and the Taylor coefficients of $A$ decay geometrically. The same is true of $P_+ A^* X$.

For any such $X$ set $p_0=P_+ A^* X,\ y=A^* X-p_0,\ q=K^* p_0=-K^*y$. Thus $q$ has only strictly negative modes, $A p_0=\lambda^2 X,\ A y=r^2 X$. Put $Z=\mathcal C q$. The identity

$$
p_0=\lambda^2 A^*X+K q
 \quad\Longrightarrow\quad
 J\mathcal C p_0=\lambda^2 K\mathcal C X-A^* Z
$$

 gives $M_A^* Z=\lambda^2 J\mathcal C y$ by taking nonnegative modes. Now $A J\mathcal C y=-\mathcal C K^*y=Z$, so $GZ=\lambda^2 Z$, and

$$
K^* M_A^* Z=\lambda^2\mathcal C A y=\lambda^2 r^2\mathcal C X .
$$

 Thus $X\mapsto Z/(\lambda r)$ is an anti-linear involution on the bottom eigenspace. It interchanges the two blocks by the displayed form of $A,K$. Hence both blocks have the same lower norm when $\lambda<1$, and also when $\lambda=1$ since both are contractions. From $M_{D_1}=M_P M_{A_0}$ and [(32.5.9)](#equation-a-symmetric-diagonal-test-and-a-forced-uniform-normalization-2) we obtain [(32.5.10)](#equation-a-symmetric-diagonal-test-and-a-forced-a-length-two-complex-and-a).

Choose a unit vector fixed by the involution, by adding a vector to its image or doing this after multiplying the vector by $i$. With $b=p_0/\lambda$ we get $q=\lambda r\mathcal C X,\ J\mathcal C y=r b$. Since $(J\mathcal C)^2=-I$, this yields [(32.5.11)](#equation-a-symmetric-diagonal-test-and-a-forced-a-length-two-complex-and-a-2). The norm identity follows from $b^*J\overline b=0$ and $|A^* X|=|X|$.

<a id="part-a-symmetric-diagonal-test-and-a-the-diagonal-moment"></a>

#### (iii) The diagonal moment

For $z\notin[c,1]$ put

$$
Y=AA^*,\quad R_z=(Y-zI)^{-1},\qquad
 \Delta=A'J A^{\mathsf T},\qquad
 I_X(z)=\int_{\mathbb D} X^{\mathsf T} R_z^{\mathsf T}
                      \overline{\Delta}\,R_z X\,dA_0 .
$$

 The bar on $\Delta$ conjugates entries, with no transpose. Differentiating $A J A^{\mathsf T}=0$ shows $\Delta=\Delta^{\mathsf T}$. The moment of [Proposition 32.5.1](#proposition-positive-harmonic-resolvents-and-the-forced-pole-in-koszul-division) from degree zero to two is precisely $g_z=R_z^{\mathsf T}\overline{\Delta}R_z$ since $K^*(A')^*=\Delta^*$.

For [(32.5.11)](#equation-a-symmetric-diagonal-test-and-a-forced-a-length-two-complex-and-a-2), the analytic row of [Proposition 32.5.1](#proposition-positive-harmonic-resolvents-and-the-forced-pole-in-koszul-division) is $a=r b^{\mathsf T}J$. Thus $aK=-\lambda r X^{\mathsf T}$ while the boundary moment is exactly $r^2/(1-z)$. The latter follows from $Y=I$ on the boundary and $\|y\|_2=r$. We obtain

<a id="equation-a-symmetric-diagonal-test-and-a-forced-the-diagonal-moment"></a>

$$
\frac{r^2}{1-z}=-\lambda r I_X(z)-z L_X(z),\qquad
 \boxed{\quad I_X(0)=-r/\lambda .\quad}
\tag{32.5.12}
$$

 For real $z\ge4$, [(32.5.4)](#equation-positive-harmonic-resolvents-and-the-forced-pole-the-two-moments-2) gives $|I_X(z)|\le C/z$ with an absolute constant. Thus only a symmetric quadratic integral is needed. If $r=0$, [(32.5.10)](#equation-a-symmetric-diagonal-test-and-a-forced-a-length-two-complex-and-a) already gives $\beta\ge\delta$.

In particular, a uniform estimate on $|I_X(0)|$ for one such vector per model directly bounds the inverse cost in [Theorem 32.2.2](#theorem-one-permutation-cycle-and-a-perfect-matching). Even local uniform bounds on $\lambda I_X(z)$ along a connected open region in $\mathbb C\setminus[c,1]$ meeting zero and a nontrivial real interval above 4 suffice, by [(32.5.7)](#equation-positive-harmonic-resolvents-and-the-forced-pole-a-necessary-failure-of-bounded-continuation-3). The same reasoning uses a region meeting the real interval and containing a closed contour about zero with zero in its interior and the spectral interval outside the contour, by Cauchy's formula. One may use the models at every power, or just first powers over **all** polynomial parents, using $F(t,w^p)$. For disk algebra data use uniform polynomial approximation and scaling with a fixed smaller gap, then scalar correction of the inverse as in [Proposition 40.5.1(i)](harmonic-metrics-and-kernel-projections.md#part-the-commutant-orbit-at-the-bottom-rows-laws-and-the-selection). A negative sequence must come from the stated original data.

<a id="part-a-symmetric-diagonal-test-and-a-a-quantitative-energy-forced-on-that-vector"></a>

#### (iv) A quantitative energy forced on that vector

Keep $r>0$, abbreviate $R=R_0,\ T=A^*R,\ g=g_0$, and set

$$
u=T X,\qquad w=X'-A'u .
$$

 For $\ell=\log(1/|t|^2)$ as in [Proposition 32.5.1](#proposition-positive-harmonic-resolvents-and-the-forced-pole-in-koszul-division),

<a id="equation-a-symmetric-diagonal-test-and-a-forced-a-quantitative-energy-forced-on-that"></a>

$$
\begin{aligned}
 \partial u&=T w,\qquad \bar\partial u=K g X,\qquad
 \partial(R X)=R w,\\
 \int\ell(\|\partial u\|^2-\|\bar\partial u\|^2)dA_0
                 &=1-\|u(0)\|^2,\\
 \min\left(\int\ell\|\partial u\|^2 dA_0,\
           \int\ell\|\bar\partial u\|^2 dA_0\right)
                 &\ge \frac r{2\lambda}-C_c .
 \end{aligned}
\tag{32.5.13}
$$

 Indeed $A u=X$ and $A^*RA+K(K^*K)^{-1}K^*=I$, giving the first line by differentiation. Since $\|u\|^2=X^* R X$, its $\partial$ derivative is $X^* R w$. Apply $\bar\partial$, using $\bar\partial w=-A'\bar\partial u$ and $\bar\partial u=(I-TA)(A')^* R X$. This gives the difference of squared norms in the second line pointwise as $\partial\bar\partial\|u\|^2$. Integrate and use $\|u\|_2=1$.

Finally

$$
I_X(0)=\int\ell\big(X^{\mathsf T}g X+2t w^{\mathsf T} g X\big)dA_0,
 \qquad
 w^{\mathsf T}g X=-(\partial u)^{\mathsf T}J\,\bar\partial u .
$$

 Use integration by parts as in [Proposition 32.5.1](#proposition-positive-harmonic-resolvents-and-the-forced-pole-in-koszul-division) and symmetry in the two factors $RX$. The second identity uses $J K=-A^{\mathsf T}$. The first term in the integral is bounded by $C_c$ since $\|g\|\le C_c/(1-|t|)$ by Cauchy's estimate and the radial means of $\|X\|^2$ are at most one. The second term is bounded by the sum of the two energies. Their difference is bounded by $1+c^{-1}$ by the middle line of [(32.5.13)](#equation-a-symmetric-diagonal-test-and-a-forced-a-quantitative-energy-forced-on-that). This proves the claim.

<a id="part-a-symmetric-diagonal-test-and-a-sign-check-and-gap"></a>

#### (v) Sign check and gap

Test the symmetric formulas directly with $A=(a_1,b_1t^{2k+1})$, $a_1,b_1>0,\ a_1^2+b_1^2=1,\ k\ge0$. The bottom has $\lambda=a_1,\ r=b_1$ and $X=i t^k,\ b=(X,0)^{\mathsf T}$ satisfy [(32.5.11)](#equation-a-symmetric-diagonal-test-and-a-forced-a-length-two-complex-and-a-2). Direct radial integration gives

$$
I_X(z)=-\frac{a_1 b_1}{(a_1^2-z)(1-z)} .
$$

 It confirms the phase in [(32.5.12)](#equation-a-symmetric-diagonal-test-and-a-forced-the-diagonal-moment). Taking $a_1\to0$ would lose the fixed pointwise gap.

For a block check, take $a,b_1>0,\ l=(a^2+b_1^2)^{1/2}<1,\ d_0=(1-l^2)^{1/2}$, and

$$
A_0=(a,b_1t,d_0t^2),\qquad
 K_0^{\mathsf T}=\begin{pmatrix}
 -b_1t/l&a/l&0\\-a d_0t^2/l&-b_1 d_0t/l&l
 \end{pmatrix}.
$$

 The first block has bottom $a^2$ attained at 1, and the fixed vector of [Proposition 32.5.2(ii)](#part-a-symmetric-diagonal-test-and-a-a-length-two-complex-and-a-common-extremizer) obtained from that eigenvector is $X=2^{-1/2}(1,b_1/(rl),a d_0t/(rl))^{\mathsf T}$, $r=(1-a^2)^{1/2}$. All scalar integrands for the diagonal moment, the two energies and the integration by parts formula are radial by the displayed powers. At $(a,b_1)=(.3,.6),(.7,.5),(.08,.95),(.51,.03)$ integrate in $|t|^2=s^6$, $0\le s\le1$, by composite Simpson quadrature with 2400 equal subintervals and transformed integrands zero at $s=0$. The discrepancies in [(32.5.12)](#equation-a-symmetric-diagonal-test-and-a-forced-the-diagonal-moment) at zero, the energy difference and the integration by parts formula were below $5\cdot10^{-12}$. This numerical check involves a nondiagonal $K_0^*K_0$ in the interior.

An estimate on either of the two energies in [(32.5.13)](#equation-a-symmetric-diagonal-test-and-a-forced-a-quantitative-energy-forced-on-that) that is $o(1/\lambda)$ as $\lambda\downarrow0$, uniformly on these extremizers at fixed $c$, would suffice. The formula for their difference does not give such an estimate. The normalization can change the frequency scales, so no estimate on unnormalized symbols is automatically available for the new matrices.

<a id="example-a-nearly-isometric-complementary-matrix-counterexample"></a>

### Example 32.5.3. A nearly isometric complementary matrix counterexample

The estimates required after [Proposition 32.5.2](#proposition-a-symmetric-diagonal-test-and-a-forced-energy-for-all) cannot hold for all the normalized complexes in [Proposition 32.5.2(ii)](#part-a-symmetric-diagonal-test-and-a-a-length-two-complex-and-a-common-extremizer) using just their two pointwise lower bounds, co-isometry on the circle and symplectic symmetry. This example is for an abstract matrix class. It does not provide bidisk parents.

<a id="part-a-nearly-isometric-complementary-matrix-counterexample-matrices-and-singular-value"></a>

#### (i) Matrices and singular value

For $n\ge2,\ \epsilon>0$, number coordinates $0,\ldots,n-1$. Put

$$
H_{ij}=\frac{1}{1+|i-j|},\qquad T=\epsilon H,\qquad
 L L^{\mathsf T}=I+T^2,\qquad B=L^{-1}
$$

 with $L$ real lower triangular of positive diagonal. Let $p_i=2^i$, $D(t)=\operatorname{diag}(t^{p_i})$. Use polynomial continuations at 0 in

$$
L(t)=D(t)L D(t)^{-1},\qquad B(t)=D(t) B D(t)^{-1},\qquad
 T(t)=t D(t)T D(t),
$$

 where a letter without argument denotes its constant matrix. All these continuations are polynomial by triangularity for $L,B$. Define

$$
A(t)= B(t)[\,I,\ T(t)\,],\quad J=\begin{pmatrix}0&-I\\I&0\end{pmatrix},
 \quad K(t)=J A(t)^{\mathsf T}.
$$

 Then with an absolute $C$ we have

<a id="equation-a-nearly-isometric-complementary-matrix-counterexample-matrices-and-singular-value"></a>

$$
\begin{gathered}
 AK=0,\qquad \operatorname{ran}K=\ker A,\qquad
 K^* K=(AA^*)^{\mathsf T},\\
 (1+C\epsilon^2)^{-1}I\le AA^*\le I\quad(|t|\le1),\qquad
 AA^*=I\quad(|t|=1),
\end{gathered}
\tag{32.5.14}
$$

<a id="equation-a-nearly-isometric-complementary-matrix-counterexample-matrices-and-singular-value-2"></a>

$$
\begin{gathered}
 \boxed{\quad
 \inf_{\|X\|_{H^2}=1}\|M_A^* X\|=\lambda
                   =(1+\epsilon^2\|H\|^2)^{-1/2}.\quad}
 \end{gathered}
\tag{32.5.15}
$$

 Here $\|H\|\asymp 1+\log n$ by the constant unit vector and the maximum row sum. Thus even $\epsilon=(1+\log n)^{-1/2}$ gives both pointwise lower bounds tending to one and the Hardy lower bound tending to zero.

Indeed $T(t)$ is symmetric and $B(t)$ invertible. On the circle $I+T(t)T(t)^*=L(t)L(t)^*$. This proves the algebraic assertions, boundary co-isometry and upper bound, and $\binom{L(t)}{0}$ is a right inverse of norm $\|L\|=\lambda^{-1}$. This gives the lower half of [(32.5.15)](#equation-a-nearly-isometric-complementary-matrix-counterexample-matrices-and-singular-value-2).

Choose a real unit vector $x$ with $T x=\theta x,\ \theta=\epsilon\|H\|$, possible by entrywise positivity and the variational principle. Then $B^{\mathsf T}B x=\lambda^2 x$, $v=B x/\lambda$ is unit, and $B^{\mathsf T}v=\lambda x$. On the circle take

$$
X(t)=i D(t)v,\qquad b(t)=i\binom{D(t)x}{0}
$$

 with the two blocks stacked. Direct multiplication gives

$$
A^* X=\lambda b-rJ\mathcal C b,\qquad A b=\lambda X,\qquad
 K^*b=r\mathcal C X,\qquad r=\lambda\theta,\quad
                  \mathcal C f=\bar t\,\overline f .
$$

 Here $K^* b$ uses $-\overline{tD(t) B T D(t)}\,iD(t)x$. The second block of $A^* X$ has only strictly negative modes. This proves [(32.5.15)](#equation-a-nearly-isometric-complementary-matrix-counterexample-matrices-and-singular-value-2) and gives precisely [(32.5.11)](#equation-a-symmetric-diagonal-test-and-a-forced-a-length-two-complex-and-a-2).

<a id="part-a-nearly-isometric-complementary-matrix-counterexample-a-uniform-variance-estimate"></a>

#### (ii) A uniform variance estimate

For a boundary matrix $U$ write $\mathcal P_t U$ for its Poisson integral. We claim

<a id="equation-a-nearly-isometric-complementary-matrix-counterexample-a-uniform-variance-estimate"></a>

$$
0\le \mathcal P_t(T(\cdot)T(\cdot)^*)-T(t)T(t)^*
                                             \le C\epsilon^2 I .
\tag{32.5.16}
$$

 By transpose the other orientation has the same estimate. Remove $\epsilon^2$ throughout the proof. Rotation of the argument conjugates the variance by a diagonal unitary, so use $t=e^{-u},\ u>0,\ h_i=u2^i$.

We record two bounds. The rows of $H^2$ have uniformly bounded Euclidean norms since

$$
(H^2)_{ij}\le C\frac{1+\log(1+|i-j|)}{1+|i-j|}.
$$

 For distance $d=|i-j|\ge1$, sum first within distance $d/2$ of either endpoint, bounding the other factor by $2/d$. Outside both intervals the sum is bounded by an inverse-square tail. At $d=0$ use the square sum directly. Also the rectangular block of $H$ across any one index cut has operator norm bounded by an absolute constant. Reversing the left indices gives entries $1/(2+a+b)$, $a,b\ge0$. The Schur test uses weights $(1+a)^{-1/2}$, by splitting the sum over $b$ at $a+1$.

The variance is positive semidefinite by integration of the centered square. Its entries after removing $\epsilon^2$ are

<a id="equation-a-nearly-isometric-complementary-matrix-counterexample-a-uniform-variance-estimate-2"></a>

$$
V_{ij}=e^{-|h_i-h_j|}
 \sum_l H_{il}H_{jl}\left(1-e^{-2(\min(h_i,h_j)+h_l+u)}\right).
\tag{32.5.17}
$$

 Separate the low indices $h_i\le1$ from the high indices. For the low-low block all entries are nonnegative and bounded above by

$$
4h_i(H^2)_{ij}
  +2\sum_{l\ {\rm low}}h_l H_{il}H_{jl}
  +\sum_{l\ {\rm high}} H_{il}H_{jl}.
$$

 Use $\min(h_i,h_j)+u\le 2 h_i$ and $1-e^{-s}\le\min(s,1)$. The first matrix has bounded Hilbert–Schmidt norm by the row estimate and $\sum_{\rm low}h_i^2\le4/3$. The second has bounded norm by the column square sums of $H$ and $\sum_{\rm low}h_l\le2$. The third is bounded by the rectangular estimate squared. Entrywise majorization by a nonnegative matrix implies the norm bound by taking absolute values of the test vectors.

In the high-high block the diagonal is bounded by $(H^2)_{ii}$. For $i>j$ the entries are bounded by $e^{-h_i/2}(H^2)_{ij}$ since $h_i\ge2h_j$. The strict lower part thus has bounded Hilbert–Schmidt norm, by $\sum_{\rm high} e^{-h_i}\le\sum_{k\ge0}e^{-2^k}$. Reflect for the upper part. Finally positivity controls the cross term by the geometric mean of the two diagonal block forms. This proves [(32.5.16)](#equation-a-nearly-isometric-complementary-matrix-counterexample-a-uniform-variance-estimate), including zero by continuity.

Using the boundary identity and the same variance positivity for $L$,

$$
L(t)L(t)^*
  \le I+\mathcal P_t(T(\cdot)T(\cdot)^*)
  \le (1+C\epsilon^2)(I+T(t)T(t)^*).
$$

 Multiply by $B(t)$ and its adjoint to finish [(32.5.14)](#equation-a-nearly-isometric-complementary-matrix-counterexample-matrices-and-singular-value).

<a id="part-a-nearly-isometric-complementary-matrix-counterexample-what-fails-and-what-is-retained"></a>

#### (iii) What fails and what is retained

For the full differential $d_1=A,\ d_2=K$ of this example [(32.5.12)](#equation-a-symmetric-diagonal-test-and-a-forced-the-diagonal-moment) gives

$$
I_X(0)=-\epsilon\|H\| .
$$

 The Laplacian is uniformly gapped for $0<\epsilon\le1$, so both energies in [(32.5.13)](#equation-a-symmetric-diagonal-test-and-a-forced-a-quantitative-energy-forced-on-that) diverge as $\epsilon\|H\|\to\infty$. The obstruction of [Proposition 32.5.1](#proposition-positive-harmonic-resolvents-and-the-forced-pole-in-koszul-division) occurs for these complexes, even when the spectral interval of every pointwise Laplacian shrinks to $\{1\}$. This precludes continuation by a perturbation argument relying on the closeness of those Laplacians to the identity alone. The same construction also shows why the two bounds [(32.5.16)](#equation-a-nearly-isometric-complementary-matrix-counterexample-a-uniform-variance-estimate) cannot by themselves give a uniform Hardy Hankel norm. For $X_1=D(t)x$, $P_- T(\cdot)^* X_1=\theta\bar t\,\overline{D(t)}x$ on the circle.

In the two-entry finite bidisk model the ratio of the second block to the first, in the order $D_{1,1}^{-1}D_{1,2}$ wherever defined, is normal on the circle by simultaneous diagonalization at the unitary $C_\tau(t)^p$. Normalization on the left preserves the ratio. For the displayed split of our $A$ the ratio is $T(t)$. On the circle its two squares in the opposite orders are $D(t)T^2D(t)^*$ and $D(t)^*T^2D(t)$, distinct at generic $t$ by the off-diagonal entries. Thus this construction does not pass even that test in the given coordinates. This observation alone does not rule out all changes of coordinates or other realizations. No matching or gapped parent producing the low norms has been established.

As a numerical check at $\epsilon=1,\ n=4,8,16,32$, ordinary Cholesky factorization followed by power iteration gives $\lambda$ approximately $0.41107,0.30319,0.22975,0.18055$. The maximum Frobenius error in $BB^{\mathsf T}+(BT)(BT)^{\mathsf T}=I$ was below $5\cdot10^{-15}$. A sample using $u=2^{-k/2},\ -5\le k\le2n+10$ and 40 inverse power steps for $A(e^{-u})A(e^{-u})^*$ gave estimated minimum singular values $0.571,0.552,0.544,0.540$, respectively. The proof of uniformity uses [(32.5.17)](#equation-a-nearly-isometric-complementary-matrix-counterexample-a-uniform-variance-estimate-2), independently of the sampling.

<a id="proposition-a-normal-boundary-ratio-with-two-nearly-isometric-frames"></a>

### Proposition 32.5.4. A normal boundary ratio with two nearly isometric frames

We give a construction after [Example 32.5.3](#example-a-nearly-isometric-complementary-matrix-counterexample). Here the analytic operators act on a **separable infinite-dimensional** space. Both entries of the co-inner row, and their ratio, are normal on the circle. The entries almost commute, with error tending to zero even in supremum norm. They do not commute exactly. The construction tests the hypotheses of the matrix approach, with no assertion of realization by bidisk data.

<a id="part-a-normal-boundary-ratio-with-two-the-result"></a>

#### (i) The result

For $0<a<1,\ 0<\epsilon\le1$, set

$$
h(w)=4-\log(1-aw),\qquad d=h(1)=4+\log(1/(1-a)).
$$

 We construct bounded analytic $P,S$ on the disk, with bounded analytic inverse of $P$, and put

$$
A=[A_1,A_2]=P^{-1}[I,S],\qquad K=\binom{-S}{I}P^{-1}.
$$

 There is an absolute $C$ such that

<a id="equation-a-normal-boundary-ratio-with-two-nearly-the-result"></a>

$$
\begin{gathered}
 AK=0,\quad\operatorname{ran}K=\ker A,\quad
 (1+C\epsilon^2)^{-1}I\le AA^*,\,K^*K\le I,\\
 AA^*=K^*K=I\quad\text{on the circle},\qquad
 A_1,A_2,S=A_1^{-1}A_2\ \text{normal there},\\
 \sup_{t\in\mathbb D}\|[A_1(t),A_2(t)]\|\le C\epsilon,\qquad
 \boxed{\quad \inf_{\|X\|_{H^2}=1}\|M_A^*X\|
                         =(1+\epsilon^2 d^2)^{-1/2}.\quad}
 \end{gathered}
\tag{32.5.18}
$$

 All boundary identities use strong operator limits, also for adjoints. Taking $\epsilon=d^{-1/2}$ and $a\uparrow1$ gives a vanishing Hardy lower norm.

The analytic normal-boundary ratio itself has

<a id="equation-a-normal-boundary-ratio-with-two-nearly-the-result-2"></a>

$$
\begin{aligned}
 0&\le\mathcal P_t(S S^*)-S(t)S(t)^*\le C\epsilon^2 I,\\
 0&\le\mathcal P_t(S^* S)-S(t)^*S(t)\le C\epsilon^2 I,\\
 \|f\mapsto P_-S^* f\|_{H^2\to L^2}&=\epsilon d ,
 \end{aligned}
\tag{32.5.19}
$$

 where $\mathcal P_t$ takes boundary Poisson means. Thus even for an analytic symbol normal on the circle the two Poisson variances do not in this class control its Hankel norm uniformly.

<a id="part-a-normal-boundary-ratio-with-two-a-shift-and-its-phases"></a>

#### (ii) A shift and its phases

Let $E=\ell^2(\mathbb Z)$ in the index $i$, $U e_i=e_{i+1}$, $G=h(U)$, $H=|G|=(G^*G)^{1/2}$. Under Fourier series $G,H$ are scalar multiplications by $h,|h|$. The real Taylor coefficients of $h$ imply $G^{\mathsf T}=G^*$ and $H^{\mathsf T}=H$. Put

$$
p_i=0\ (i\le0),\qquad p_i=2^i\ (i>0),\qquad
 D(\zeta)e_i=\zeta^{p_i}e_i\quad (|\zeta|=1).
$$

 On $\mathcal H=\ell^2(\mathbb Z;E)$ with layer index $s$, let $S(\zeta)$ send layer $s$ to $s+1$, with the following block multiplied by $\epsilon$:

<a id="equation-a-normal-boundary-ratio-with-two-nearly-a-shift-and-its-phases"></a>

$$
\begin{array}{c|c}
 s\ge1&D G D^*\\
 s=0&D H D\\
 s\le-1&D^*G^*D .
 \end{array}
\tag{32.5.20}
$$

 All entry frequencies are nonnegative, since $G$ is lower triangular. In particular on the negative half of the $i$-axis the middle block can have frequency zero. The map $\zeta\mapsto S(\zeta)$ is strongly continuous, as is its adjoint. Poisson integration defines a bounded analytic function with these strong boundary values. Indeed each scalar matrix entry has this property, and the uniform bound gives operator norm analyticity inside by Cauchy integration of scalar pairings.

Let $V(\zeta)$ be block diagonal, $D$ on $s\ge1$, $D^*$ on $s\le0$. Then $S(\zeta)=V(\zeta)S(1)V(\zeta)^*$. At $\zeta=1$ all three kinds of weights have both squares equal to $H^2$ before scaling. Thus $S(1)$ is normal by the bilateral shift formula. This proves normality everywhere on the circle.

<a id="part-a-normal-boundary-ratio-with-two-variance-estimates"></a>

#### (iii) Variance estimates

Here are details of [(32.5.19)](#equation-a-normal-boundary-ratio-with-two-nearly-the-result-2). Remove $\epsilon$ and use real $t=e^{-u}$, $u>0$, by rotation. We handle the blocks of [(32.5.20)](#equation-a-normal-boundary-ratio-with-two-nearly-a-shift-and-its-phases) separately. In the central block we may replace $H$ by $\Re G$ at a cost bounded by an absolute constant in the square root of either variance norm. Indeed $\Re h\ge4-\log 2>0,\ |\Im h|\le\pi/2$, so $\||G|-\Re G\|\le\pi/2$. Apply the triangle inequality in the centered boundary second norm on each fixed vector and on the adjoint side.

For $D G D^*$, $D^*G^*D$ and $D(\Re G)D$ write the block as $(C_{ij}\zeta^{m_{ij}})_{ij}$. We have

$$
|C_{ij}|\le C_0/(1+|i-j|),\quad
 m_{ij}=p_i+p_j,\ p_i-p_j,\ \text{or }p_j-p_i
$$

 with one choice per block and nonnegative powers on its support. Put $h_i=u p_i$ in this section. The $ij$ entry of the variance in the first orientation is

<a id="equation-a-normal-boundary-ratio-with-two-nearly-variance-estimates"></a>

$$
e^{-|h_i-h_j|}\sum_l C_{il}\overline{C_{jl}}
            \left(1-e^{-2u\min(m_{il},m_{jl})}\right),
\tag{32.5.21}
$$

 omitting products with zero factors. This follows by comparing Poisson means of the product and products of Poisson means. The other orientation is the same test after transposing entries and conjugating the resulting form.

Use the estimates of [Example 32.5.3(ii)](#part-a-nearly-isometric-complementary-matrix-counterexample-a-uniform-variance-estimate) on $Q_{ij}=(1+|i-j|)^{-1}$, now on $\mathbb Z$. Its off-diagonal blocks across a cut have uniformly bounded operator norms, and the entrywise sums $R_{ij}=\sum_l Q_{il}Q_{jl}$ have uniformly square-summable rows by exactly the same estimates. There is no assertion that $Q$ is a bounded operator on the whole space. For $h_i,h_j\le1$ the absolute value in [(32.5.21)](#equation-a-normal-boundary-ratio-with-two-nearly-variance-estimates) is bounded by a constant times

$$
h_i R_{ij}
        +\sum_{h_l\le1}h_l Q_{il}Q_{jl}
        +\sum_{h_l>1}Q_{il}Q_{jl}.
$$

 Indeed $\min(m_{il},m_{jl})\le p_i+p_l$. The first term has bounded Hilbert–Schmidt norm, the second is a sum of rank-one forms with bounded total norm, and the third is controlled by the cut estimate. The infinitely many $h_i=0$ add nothing to the geometric sums. For $h_i,h_j>1$ use the bounded diagonal and $e^{-h_i/2}R_{ij}$ below it, up to constants, as in [Example 32.5.3](#example-a-nearly-isometric-complementary-matrix-counterexample). Positivity supplies the cross block estimate. This proves both variance bounds by continuity also at zero.

<a id="part-a-normal-boundary-ratio-with-two-the-two-frames"></a>

#### (iv) The two frames

Use a scalar analytic $\ell$ with $\ell(0)>0$, real Taylor coefficients, holomorphic and zero-free through the closed disk and

$$
|\ell|^2=1+\epsilon^2|h|^2
                 \quad\text{on the circle}.
$$

 For example let $f(\theta)=\frac12\log(1+\epsilon^2|h(e^{i\theta})|^2)$ and set $\ell=\exp(\widehat f(0)+2\sum_{k>0}\widehat f(k) w^k)$. The real even boundary function is real analytic for each $a<1$, so the series converges past the circle. Put $L=\ell(U)$ and define $P$ on the boundary with blocks $D L D^*$ for $s\ge1$, $D^* L^* D$ for $s\le0$. This and the reciprocal construction using $1/\ell$ extend analytically as in [Proposition 32.5.4(ii)](#part-a-normal-boundary-ratio-with-two-a-shift-and-its-phases). They are inverse by boundary multiplication and uniqueness. On the circle,

$$
PP^*=P^*P=I+S S^*=I+S^* S .
$$

 Thus $AA^*=K^*K=I$ there, and in the disk both are at most $I$. The variance argument of [Example 32.5.3](#example-a-nearly-isometric-complementary-matrix-counterexample), applied to $P P^*$ and $P^*P$ separately, gives the lower bounds from [(32.5.19)](#equation-a-normal-boundary-ratio-with-two-nearly-the-result-2). The kernel and range identities follow from the displayed formulas for $A,K$.

To check normality and commutation first conjugate by $V(\zeta)^*$ and take Fourier series in $i$. The first entry is diagonal in $s$ with scalar weights $1/\ell$ on the positive side and $1/\overline\ell$ on the other side. The second entry is a bilateral scalar weighted shift in $s$ with weights of common modulus $\epsilon |h|/|\ell|$ at each Fourier parameter. Thus both are normal. Only the edge $0\to1$ contributes to the commutator. Its norm is bounded by $\sup|1/\ell-1/\overline\ell|$. It is nonzero, since $h$ has no zeros and $\ell$ is nonconstant.

For the uniform smallness, we give the phase estimate. On $0<\theta\le\pi$,

$$
|f'(\theta)|\le C\epsilon/\theta
$$

 by $|\frac{d}{d\theta}h(e^{i\theta})|\le C/\theta$ and the derivative of $\frac12\log(1+\epsilon^2 x^2)$. The imaginary part of the displayed logarithm of $\ell$ on the circle is the conjugate function of $f$ with zero mean. By the evenness of $f$, subtracting $f(\theta)$ gives its absolute value bounded by a constant times

$$
\int_0^\pi |f(u)-f(\theta)|
                    \frac{\sin\theta}{|\cos u-\cos\theta|}\,du .
$$

 This formula follows by the two cotangent kernels at $\theta\pm u$, or by radial summation of the Fourier series. For $0<\theta\le\pi/2$ use $C\theta/|u^2-\theta^2|$ for the kernel. Substitution $v=u/\theta$ gives a bound $C\epsilon\int_0^\infty|\log v|/|v^2-1|\,dv$. For $\theta>\pi/2$ use bounded kernel and the integrated logarithm on $u\le\pi/4$, and on $u>\pi/4$ use the Lipschitz bound $C\epsilon$ and kernel at most $C/|u-\theta|$. This proves a uniform $C\epsilon$ bound. As $|\ell|\ge1$, it gives the same order for the commutator, extending inside by analyticity.

<a id="part-a-normal-boundary-ratio-with-two-testing-the-middle-edge"></a>

#### (v) Testing the middle edge

Let $x$ be a unit vector supported on $i>0$, and set $f(\zeta)=D(\zeta)x$ on layer 1 with all other layers zero. Then

$$
M_P^*f=D L^*x \ \text{on layer 1},\qquad
 S^* f=\epsilon D^* H x \ \text{on layer 0}.
$$

 The first identity uses $p_i\ge0$ everywhere. Take $x$ successively equal to $k^{-1/2}$ on $1,\ldots,k$, zero elsewhere. Since $\|(U-I)x\|\to0$, we have $\|(H-dI)x\|\to0$ by trigonometric approximation of the continuous multiplier $|h|$. Consequently

$$
\|M_P^*f\|^2=1+\epsilon^2\|Hx\|^2\longrightarrow 1+\epsilon^2d^2,\quad
 \|M_S^* f\|\to0,\qquad \|P_- S^* f\|\to\epsilon d .
$$

 The nonnegative part in the second conclusion comes only from $i\le0$. This gives the Hankel equality by the trivial upper bound. Also $M_A^* M_P^*f=(f,M_S^* f)$, and $\binom{P}{0}$ is a right inverse of norm $\sqrt{1+\epsilon^2d^2}$. This proves [(32.5.18)](#equation-a-normal-boundary-ratio-with-two-nearly-the-result). The limit in $k$ is taken at fixed $a,\epsilon$.

<a id="part-a-normal-boundary-ratio-with-two-scope-and-checks"></a>

#### (vi) Scope and checks

For a separate scalar check of the phase bound use $a=1-e^{-n}$ with $n=2,4,6$, $\epsilon=0.5,0.2,0.05$. Convolving samples of $f$ on 4096 equal angles with the discrete conjugate kernel $2\cot(\pi j/4096)/4096$ at odd offsets $j$, zero at even offsets, gave maximum absolute phase divided by $\epsilon$ below $0.72$ in all nine tests. The proof is independent of discretization.

The large Hankel interaction survives the normal ratio and both entries separately normal on the boundary. In the original matrix formulation they have to commute at every point. The small error for these entries is on exactly the edge used for the test. Also the layers are bilateral, the multiplicity is infinite and the powers $p_i$ are unbounded. This does not give the finite models in [Theorem 32.2.2](#theorem-one-permutation-cycle-and-a-perfect-matching) or scalar parent gaps. One can ask whether the central interaction persists for commuting entries after imposing a scalar analytic realization. For the exact analytic commutant of this particular shift see [Lemma 32.6.1](#lemma-the-exact-analytic-commutant-of-the-normal-ratio-model) and [Proposition 32.6.2](#proposition-uniform-division-in-the-exact-commutant-on-geometric-layers).

<a id="section-commutants-and-geometric-layers"></a>

## 32.6. Commutants and geometric layers

Exact commutation for the particular shift in [Lemma 32.6.1](#lemma-the-exact-analytic-commutant-of-the-normal-ratio-model) identifies its analytic commutant with the bidisk algebra. Geometric chains give division for that shift with its prescribed powers. The comparison obstructions extend to spectral subspaces near the full cost of a fixed row. They do not supply a sequence of increasing inverse costs.

<a id="lemma-the-exact-analytic-commutant-of-the-normal-ratio-model"></a>

### Lemma 32.6.1. The exact analytic commutant of the normal ratio model

The shift of [Proposition 32.5.4](#proposition-a-normal-boundary-ratio-with-two-nearly-isometric-frames) imposes a strong restriction once commutation is exact. Its analytic commutant is isometrically the bounded analytic functions on the bidisk. Pointwise row lower bounds see the whole bidisk.

<a id="part-the-exact-analytic-commutant-of-the-statement-and-convention"></a>

#### (i) Statement and convention

Use $a,h,d,G,H,U,E,\mathcal H,S,V$ of [Proposition 32.5.4](#proposition-a-normal-boundary-ratio-with-two-nearly-isometric-frames), $0<a<1$, and put

$$
W(t)=S(t)/(\epsilon d).
$$

 In this argument one can replace $p_i=2^i$ for $i>0$ by **any** nondecreasing nonnegative integral sequence, zero for $i\le0$, with unbounded positive jumps. Use [(32.5.20)](#equation-a-normal-boundary-ratio-with-two-nearly-a-shift-and-its-phases) and its analytic extension with these powers. We do not use the variance bounds. The layer index is $s$, the index in $E=\ell^2(\mathbb Z)$ is $i$. A bounded analytic operator means a bounded holomorphic function of $t\in\mathbb D$ with values in $\mathcal B(\mathcal H)$.

For every such operator $B$ with $B(t) W(t)=W(t) B(t)$ there is a unique $f\in H^\infty(\mathbb D^2)$ such that

<a id="equation-the-exact-analytic-commutant-of-the-normal-statement-and-convention"></a>

$$
B(t)=f(t,W(t)).
\tag{32.6.1}
$$

 This expression uses the bounded analytic calculus described below. Conversely all $f$ act in this way. For any finite row $\mathbf B$ of such operators and its scalar row $F$, for each $t\in\mathbb D$,

<a id="equation-the-exact-analytic-commutant-of-the-normal-statement-and-convention-2"></a>

$$
\begin{aligned}
 \|\mathbf B(t)\|&=\sup_{w\in\mathbb D}|F(t,w)|,\\
 \inf_{\|v\|=1}\|\mathbf B(t)^*v\|&\le\inf_{w\in\mathbb D}|F(t,w)| .
 \end{aligned}
\tag{32.6.2}
$$

 Here the adjoint is at a point. Hardy division is a separate question.

<a id="part-the-exact-analytic-commutant-of-the-restriction-from-the-boundary"></a>

#### (ii) Restriction from the boundary

Take boundary operators of $B$. Scalar matrix elements have bounded analytic boundary functions. Since the space is separable, one may take a common full measure set for a countable dense family and use the uniform bound to get weak operator boundary limits. The boundary $W(\zeta)$ and its adjoint have strong radial limits by the strong continuity in [Proposition 32.5.4](#proposition-a-normal-boundary-ratio-with-two-nearly-isometric-frames). Hence the products commute there. Put

$$
C(\zeta)=V(\zeta)^*B(\zeta)V(\zeta),\qquad W_0=W(1).
$$

 Then $C$ commutes with $W_0$, a fixed normal operator. It also commutes with $W_0^*$. Indeed the entire operator function $e^{zW_0^*} C e^{-zW_0^*}$ is bounded by rewriting the two exponents with the added terms $-\bar z W_0,\bar z W_0$, respectively, giving unitary conjugation. Apply Liouville to scalar entries and differentiate at zero. In particular every layer block $C_{jk}$ commutes with $H$, since $|W_0|$ acts by $H/d$ on all layers.

Under Fourier series in $i$, $H$ is multiplication by $|h|$, strictly decreasing as a function of $\theta$ on $0<\theta<\pi$, $w=e^{i\theta}$. In fact for $h=x+iy$,

$$
(|h|^2)'=\frac{2a}{|1-ae^{i\theta}|^2}
               \big(-x\sin\theta+y(\cos\theta-a)\big).
$$

 Here $x>3$, $y>0$, and if $\cos\theta>a$ use $y\le a\sin\theta/(1-a\cos\theta)$ and $a(\cos\theta-a)\le1-a\cos\theta$. Thus $H$ has just the two reflected parameters $w,\bar w$ at almost every spectral value. Each block of $C$ is of the form

$$
M_c+M_e R,\qquad (Rf)(w)=f(\bar w)
$$

 for scalar bounded measurable multipliers depending on $j,k,\zeta$. Indeed on $0<\theta<\pi$ group the two values of a function as a two-vector. The commutation implies commutation with multipliers by interval indicators there, by bounded approximation in the functional calculus, hence with every scalar multiplication. Applying the operator to the two constant vectors gives the two columns of a matrix multiplier, bounded almost everywhere by the operator norm by testing localized constant vectors. This also gives measurable choices in $\zeta$, by taking measurable representatives for these vector images. Consequently, with Fourier coefficients in $w$, the $i,l$ entry of this block is

<a id="equation-the-exact-analytic-commutant-of-the-normal-restriction-from-the-boundary"></a>

$$
c_{i-l}(\zeta)+e_{i+l}(\zeta).
\tag{32.6.3}
$$

 Each coefficient sequence tends to zero in $L^2(d\zeta)$ at both ends by Parseval and integration.

For $j,k\ge1$, [(32.6.3)](#equation-the-exact-analytic-commutant-of-the-normal-restriction-from-the-boundary) times $\zeta^{p_i-p_l}$ has no negative frequencies in $\zeta$. Fix $i-l=b<0$. Take $l\to+\infty$ along jumps so $p_l-p_i\to+\infty$. Then $e_{i+l}\to0$, and every fixed Fourier coefficient of $c_b$ must vanish. Fixing $i+l=b$ instead and taking $l\to+\infty$ kills every $e_b$ by the same argument. Thus the positive-positive blocks are multipliers analytic in $w$. Their $w$-coefficients are analytic in $\zeta$ as well, by taking $i,l\le0$ with the prescribed difference.

For $j,k\le0$ the exponent is $-p_i+p_l$. Take $i\to+\infty$ in the two arguments just given. These blocks are multipliers anti-analytic in $w$, with coefficients analytic in $\zeta$. For $j\le0<k$ the exponent is $-p_i-p_l$. Fixing the difference and then the sum, and taking $i\to+\infty$, kills both sets of coefficients. All these conclusions hold simultaneously almost everywhere by countability.

<a id="part-the-exact-analytic-commutant-of-the-the-remaining-coefficients"></a>

#### (iii) The remaining coefficients

The unitary part $Q=W_0 |W_0|^{-1}$ sends layer $s$ to $s+1$ with scalar multiplier $q_s$ in $w$ equal to

$$
g=h/|h|\quad(s\ge1),\qquad 1\quad(s=0),
                \qquad \bar g\quad(s\le-1).
$$

 The inverse of $|W_0|$ is bounded for each fixed $a$. Since $C$ commutes with $Q$,

$$
C_{j+1,k+1}=M_{q_j} C_{j,k} M_{\overline{q_k}} .
$$

 The zero corner in [Lemma 32.6.1(ii)](#part-the-exact-analytic-commutant-of-the-restriction-from-the-boundary) implies $C_{j,k}=0$ for every $j<k$. Every other block is a scalar multiplication by translating it into the positive-positive quadrant. For fixed $b=j-k\ge0$, divide its multiplier by $\prod_{s=k}^{j-1}q_s$. The resulting $\alpha_b(\zeta,w)$ is independent of $k$. Thus $\alpha_b g^b$ is analytic and $\alpha_b\bar g^b$ anti-analytic in $w$. Dividing the former by $h^b$ and the latter by $\bar h^b$, using bounded invertibility of $h$, gives the same function. It must be constant in $w$. Therefore

<a id="equation-the-exact-analytic-commutant-of-the-normal-the-remaining-coefficients"></a>

$$
C_{k+b,k}(\zeta)=b_b(\zeta)\,(W_0^b)_{k+b,k},\qquad
                     b_b=\alpha_b(d/|h|)^b.
\tag{32.6.4}
$$

 The scalar $b_b$ is analytic in $\zeta$ by taking the $w$-constant coefficient in any positive-positive block and multiplying by $(d/h(0))^b$. Its norm is at most $\|B\|_\infty$ since $\|(|h|/d)^b\|_\infty=1$.

For clarity, diagonal unitary conjugation along $s$ removes the unimodular weights $q_s$. Fourier series in $s$ then identify $W_0$ with multiplication by $(|h(w)|/d)\xi$, $|\xi|=1$. Under the same transformation the operator in [(32.6.4)](#equation-the-exact-analytic-commutant-of-the-normal-the-remaining-coefficients) is multiplication by

<a id="equation-the-exact-analytic-commutant-of-the-normal-the-remaining-coefficients-2"></a>

$$
\sum_{b\ge0} b_b(\zeta)(|h(w)|\xi/d)^b .
\tag{32.6.5}
$$

 Indeed $|h|/d<1$ almost everywhere, and one can first restrict to $|h|/d\le r<1$, where the series converges in norm. Thus the indicated function is bounded by $\|B\|_\infty$ almost everywhere. For almost every $\zeta$ these radii approach 1 through a full measure set of $w$'s. The scalar maximum principle gives the same bound on $\sum_{b\ge0} b_b(\zeta) v^b$ for $|v|<1$. Taking the analytic extensions of the coefficients in $\zeta$ yields

$$
f(t,v)=\sum_{b\ge0} b_b(t) v^b
$$

 with supremum norm at most $\|B\|_\infty$. The same construction for a finite row uses its Euclidean norm throughout, by testing linear combinations.

<a id="part-the-exact-analytic-commutant-of-the-interior-calculus-and-passage-from-the-circle"></a>

#### (iv) Interior calculus and passage from the circle

For every fixed $|t|<1$, $W(t)^{*k}\to0$ strongly. On any finitely supported family of layers the adjoints eventually move all vectors to the nonpositive layers. Thereafter the coefficient operator at each backward step is $h(U_{\bar t})/d$ where

$$
U_{\bar t}e_i=\bar t^{\,p_{i+1}-p_i}e_{i+1}.
$$

 The shift powers converge strongly to zero since $p_i\to+\infty$ at the positive end. The coefficients of $h/d$ form a probability on nonnegative integers, with positive mass away from zero. In its $k$-fold convolution the mass on every fixed finite interval tends to zero by the binomial formula. This proves the stated strong convergence by the contraction bound and density.

For $T=W(t)$ the map $v\mapsto ((I-TT^*)^{1/2}T^{*j}v)_{j\ge0}$ is an isometry by telescoping, and sends $T^*$ to the backward shift restricted to the image. This gives the contractive matrix calculus for disk algebra functions by compression of Hardy multiplication, and for bounded analytic functions by radial limits with strong convergence of the adjoints. In the latter assertion, the adjoints on Hardy polynomials use only finitely many Taylor coefficients, with a uniform operator bound. This also proves the same continuity for any uniformly bounded compact-open convergence, and multiplicativity by multiplying the strongly converging adjoints.

For $0<r<1$, let $f_r(t,v)=f(rt,rv)$. Polynomial approximation gives an analytic operator $f_r(t,W(t))$ with boundary values obtained by the same substitution. By [(32.6.5)](#equation-the-exact-analytic-commutant-of-the-normal-the-remaining-coefficients-2) and scalar radial limits of all the coefficients, these boundary values converge strongly, also for the adjoints, to $B(\zeta)$ almost everywhere. Indeed $|h|/d<1$ almost everywhere, and the multipliers are uniformly bounded. Taking Poisson means gives [(32.6.1)](#equation-the-exact-analytic-commutant-of-the-normal-statement-and-convention) by the interior calculus. Conversely the same argument with any bounded analytic $f$ and its boundary coefficients constructs the analytic commuting operator, and yields strong convergence for the multipliers and their Hardy adjoints on passage from $f_r$. For example first use pointwise dominated convergence on the boundary on a countable dense set of input vectors and then on square-integrable functions, followed by Hardy projection.

<a id="part-the-exact-analytic-commutant-of-the-testing-every-disk-point"></a>

#### (v) Testing every disk point

For each fixed $|t|<1$, $W(t)^*$ has every $\bar v,\ |v|<1$, as an approximate eigenvalue.

First, on indices $i$ far to the negative side all the phases are zero in the exponent. On finitely many layers and finite $i$-support, translating toward $-\infty$ identifies $W(t)^*$ in norm on those test vectors with the translated action of $W_0^*$. To verify this, truncate the scalar convolution multipliers $h,\bar h,|h|$ uniformly by trigonometric polynomials, keeping the one-sided supports where required. The error is bounded uniformly by boundary unitarity of the phase matrices and Poisson integration. For the truncations the actions agree after sufficient translation. By [(32.6.5)](#equation-the-exact-analytic-commutant-of-the-normal-the-remaining-coefficients-2) for $W_0$, the approximate spectrum thus contains the full annulus

$$
\min |h|/d\le |v|\le1 .
$$

 One may take localized $L^2$ tests in the multiplication representation first and approximate by finitely supported vectors before translating.

Second, choose $i\to+\infty$ with $p_i-p_{i-1}\to\infty$. In the adjoint on layers $s\ge2$, the coefficient at $e_i$ tends in norm on that input to $(4/d)e_i$ in layer $s-1$, since every lower index in the adjoint carries a factor of size at most $|t|^{p_i-p_{i-1}}$. On layer 1 the backward middle edge tends to zero on $e_i$ by the factor $|t|^{p_i}$. Thus on vectors of the form $e_i$ in each of finitely many positive layers the limit action is the scalar backward unilateral shift times $4/d$. Take truncated eigenvectors of that shift. This fills $|v|<4/d$, which overlaps the annulus since $|h(-1)|<4$.

Applying a bounded analytic function of $W(t)$ preserves each such approximate adjoint eigenvector at $|v|<1$, with eigenvalue conjugate to the function value. Indeed divide the difference from that value by the coordinate minus $v$, a bounded analytic function for this fixed interior point, and use the commuting calculus. Testing all entries on a common vector sequence proves [(32.6.2)](#equation-the-exact-analytic-commutant-of-the-normal-statement-and-convention-2) by contractivity for the upper bound. It also gives uniqueness in [(32.6.1)](#equation-the-exact-analytic-commutant-of-the-normal-statement-and-convention).

In particular, a row of the form $[B,BS]$ with $B$ analytic and commuting with $S$, of norm at most one, can have pointwise lower bound at most $(1+\epsilon^2 d^2)^{-1/2}$. Its scalar row has the form $(f,\epsilon d\, v f)$. Take the maximum principle in $v$ and then evaluate at $v=0$ in [(32.6.2)](#equation-the-exact-analytic-commutant-of-the-normal-statement-and-convention-2). The constant scalar $f=(1+\epsilon^2d^2)^{-1/2}$ attains this upper bound for the best uniform pointwise gap. Thus exact commutation prevents the direct replacement of the first entry in [Proposition 32.5.4](#proposition-a-normal-boundary-ratio-with-two-nearly-isometric-frames) with this same ratio, even if a loss in the pointwise bound by a fixed factor were permitted.

This does not settle the adjoint estimate for arbitrary commuting rows. For the original powers $2^i$ the layer phases have an additional geometric separation to exploit.

<a id="proposition-uniform-division-in-the-exact-commutant-on-geometric-layers"></a>

### Proposition 32.6.2. Uniform division in the exact commutant on geometric layers

We lift the estimate [(22.7.1)](fourier-projections-and-rectangles.md#equation-a-uniform-bound-for-arrays-with-few-the-bound)–[(22.7.3)](fourier-projections-and-rectangles.md#equation-a-uniform-bound-for-arrays-with-few-truncating-multiplication-by-a-bounded-function-2) to a single contraction acting on a chain. This proves a uniform Hardy estimate for every analytic row in the commutant of the shift of [Proposition 32.5.4](#proposition-a-normal-boundary-ratio-with-two-nearly-isometric-frames) with its original powers, by [Lemma 32.6.1](#lemma-the-exact-analytic-commutant-of-the-normal-ratio-model). No claim of a bound independent of the density of an arbitrary chain is made.

<a id="part-uniform-division-in-the-exact-commutant-lifting-a-chain"></a>

#### (i) Lifting a chain

Let $T$ be a contraction on a Hilbert space $E$ and $E_j\subset E$, $j\in\mathbb Z$, an increasing family of closed $T$-invariant subspaces. Write

$$
\mathcal L(E_j)=\left\{\sum_{j\in\mathbb Z} t^j x_j\in L^2(\mathbb T;E):x_j\in E_j\right\}.
$$

 For some integer $h$, assume that there are at most $M$ distinct $E_j$'s on each interval

$$
2^n\le j-h+1<2^{n+1}\quad(j\ge h),\qquad
  2^n\le h-j<2^{n+1}\quad(j<h),\qquad n\ge0.
$$

 For $F\in A(\mathbb D^2)^{1\times m}$ with $\delta\le |F|\le1$ throughout the closed bidisk let $L_F$ act from $\mathcal L(E_j)^m$ to $\mathcal L(E_j)$ by $F(t,T)$. Then

<a id="equation-uniform-division-in-the-exact-commutant-on-lifting-a-chain"></a>

$$
\|L_F^* x\|\ge c\|x\|,\qquad
     c=\left[C_{m,\delta}(1+\log(1+M))\right]^{-1}.
\tag{32.6.6}
$$

 Equivalently division has cost at most $c^{-1}$ in this space. Indeed a linear right inverse of norm at most $c^{-1}$ is $L_F^*(L_F L_F^*)^{-1}$. Conversely the existence of preimages with that bound implies the adjoint inequality by pairing against $x$.

Take $\widetilde E=E\oplus\ell^2_{\mathbb N}(E)$ and

$$
\widetilde T(x,f_1,f_2,\ldots)
       =(T x,(I-T^*T)^{1/2} x,f_1,f_2,\ldots).
$$

 This is an isometry, leaves each $\widetilde E_j=E_j\oplus\ell^2_{\mathbb N}(E)$ invariant, and satisfies $P\widetilde T=T P$ for the first projection. Put $D'=\widetilde E\ominus\widetilde T\widetilde E$. Extend $\widetilde T$ to a unitary $U$ on $\widehat E=\widetilde E\oplus\ell^2_{\mathbb N}(D')$ by

$$
U(v,d_1,d_2,\ldots)=(\widetilde T v+d_1,d_2,\ldots).
$$

 The orthogonal decomposition defining $D'$ gives both isometry and surjectivity. This dilation gives the matrix norm bound for polynomial substitution in $T,\widetilde T$ by restriction and compression from $U$, also with $t$ fixed. It justifies all subsequent norm limits for disk algebra rows.

Form the array of subspaces of $\widehat E$

$$
E'_{jb}=U^{-b}\widetilde E_j\quad(b\ge0),\qquad
          E'_{jb}=0\quad(b<0).
$$

 These increase in both indices because $U\widetilde E_j\subset\widetilde E_j$. Entire rows have the same count as the original chain. Identify $\mathcal L(\widetilde E_j)\otimes H^2(u)$ unitarily with the array space of [Proposition 22.7.1](fourier-projections-and-rectangles.md#proposition-a-uniform-bound-for-arrays-with-few-changes-in-each) by sending $t^j u^b y$ to $t^j u^b U^{-b} y$ for $y\in\widetilde E_j$, $b\ge0$. In the tensor coordinates, multiplication by $t$ remains the first shift, and multiplication by $u$ acts as $\widetilde T\otimes S_u$. [Proposition 22.7.1](fourier-projections-and-rectangles.md#proposition-a-uniform-bound-for-arrays-with-few-changes-in-each) gives [(32.6.6)](#equation-uniform-division-in-the-exact-commutant-on-lifting-a-chain) for this tensor substitution.

Test the adjoint on $x\otimes k_\rho$, $x\in\mathcal L(\widetilde E_j)$, where $k_\rho$ is the normalized kernel at $0<\rho<1$ and $S_u^* k_\rho=\rho k_\rho$. Each monomial gives exactly the adjoint of the corresponding monomial in $t,\rho\widetilde T$ acting on $x$, tensored with $k_\rho$. Uniform polynomial approximation and the dilation bound give the assertion for $F$ and then at $\rho=1$ by a norm limit. Finally the first projection coefficient by coefficient is a coisometry from $\mathcal L(\widetilde E_j)$ onto $\mathcal L(E_j)$ intertwining both variables. Testing the lifted row adjoint on its isometric adjoint image gives [(32.6.6)](#equation-uniform-division-in-the-exact-commutant-on-lifting-a-chain).

<a id="part-uniform-division-in-the-exact-commutant-the-exactly-commuting-rows"></a>

#### (ii) The exactly commuting rows

Use $W(t),V(\zeta),W_0,\mathcal H$ of [Lemma 32.6.1](#lemma-the-exact-analytic-commutant-of-the-normal-ratio-model). Write $V(\zeta)e_{s,i}=\zeta^{q_{s,i}}e_{s,i}$, with $q_{s,i}=p_i$ for $s\ge1$ and $-p_i$ for $s\le0$. Boundary multiplication by $V^*$ maps $H^2(t;\mathcal H)$ unitarily onto the chain space for

$$
E_j=\overline{\mathrm{span}}\{e_{s,i}:j\ge -q_{s,i}\}.
$$

 Take $T=W_0$, a contraction. Every nonzero matrix entry goes from smaller or equal $q$ to larger or equal $q$. This follows from lower triangularity of $G$ on positive layers, upper triangularity of $G^*$ on negative layers, and the direction of the middle edge in [(32.5.20)](#equation-a-normal-boundary-ratio-with-two-nearly-a-shift-and-its-phases). Thus each $E_j$ is invariant. The conjugation takes the Hardy multipliers $t,W(t)$ to $t,T$ on this chain.

For $p_i=2^i$ at $i>0$ and $p_i=0$ otherwise, the cut $h=0$ works with $M=2$. On the negative interval the only possible change level is $-2^n$, and on the nonnegative interval $[2^n-1,2^{n+1}-2]$ at most one positive power can occur, with the singleton at zero harmless. In particular the infinite multiplicities and the parameter $0<a<1$ of [Proposition 32.5.4](#proposition-a-normal-boundary-ratio-with-two-nearly-isometric-frames) do not affect the constant. More generally take any powers permitted in [Lemma 32.6.1](#lemma-the-exact-analytic-commutant-of-the-normal-ratio-model) with the displayed count of distinct subspaces at some cut.

Suppose an analytic row $\mathbf B=(B_1,\ldots,B_m)$ commutes entry by entry with $W$, and

$$
\|\mathbf B(t)\|\le1,\qquad \mathbf B(t)\mathbf B(t)^*\ge\delta^2 I
                  \quad (|t|<1).
$$

 Then

<a id="equation-uniform-division-in-the-exact-commutant-on-the-exactly-commuting-rows"></a>

$$
\|M_{\mathbf B}^* X\|\ge c\|X\|
                      \quad(X\in H^2(t;\mathcal H)).
\tag{32.6.7}
$$

 Indeed ([(32.6.1)](#equation-the-exact-analytic-commutant-of-the-normal-statement-and-convention)–2) give a scalar row $F\in H^\infty(\mathbb D^2)^{1\times m}$ of norm at most one with gap $\delta$ on the entire open bidisk. For $F_r(t,v)=F(rt,rv)$, $0<r<1$, the closed bidisk hypotheses hold. Apply [(32.6.6)](#equation-uniform-division-in-the-exact-commutant-on-lifting-a-chain) and conjugate back to obtain [(32.6.7)](#equation-uniform-division-in-the-exact-commutant-on-the-exactly-commuting-rows) for $F_r(t,W(t))$. The adjoints converge strongly as $r\uparrow1$ by [Lemma 32.6.1(iv)](#part-the-exact-analytic-commutant-of-the-interior-calculus-and-passage-from-the-circle). Alternatively test a finite sum of vector-valued Hardy kernels and use strong adjoint convergence in the interior calculus there, then use the uniform bound and density. This proves [(32.6.7)](#equation-uniform-division-in-the-exact-commutant-on-the-exactly-commuting-rows). The same proof only needs the scalar gap when the scalar representation is already given.

<a id="part-uniform-division-in-the-exact-commutant-a-distance-consequence"></a>

#### (iii) A distance consequence

Return to the original powers, take $\epsilon=d^{-1/2}$ and let $a\uparrow1$ in [Proposition 32.5.4](#proposition-a-normal-boundary-ratio-with-two-nearly-isometric-frames). Let $c_0$ be $c$ of [(32.6.6)](#equation-uniform-division-in-the-exact-commutant-on-lifting-a-chain) for $m=2,\delta=1/4,M=2$. For all $a$ sufficiently near 1, the analytic row $A$ in [(32.5.18)](#equation-a-normal-boundary-ratio-with-two-nearly-the-result) has distance at least $\min(1/4,c_0)$ in supremum norm from the two-entry rows commuting with $W$. Indeed its pointwise lower bound is then at least $3/4$, while its Hardy lower norm is less than $c_0$. A row within $1/4$ would have norm at most 2 and pointwise lower bound at least $1/2$, hence by [(32.6.7)](#equation-uniform-division-in-the-exact-commutant-on-the-exactly-commuting-rows) applied after division by 2 would have Hardy lower norm at least $2c_0$. The difference of Hardy lower norms is at most the supremum norm of the row difference.

This separates the near-commutation example from exact commutation with this prescribed shift. The count hypothesis in [Proposition 32.6.2(i)](#part-uniform-division-in-the-exact-commutant-lifting-a-chain) is still substantial. If $E=\ell^2(\mathbb Z;E^0)$, $T$ is the bilateral shift of that index, and $E_j=\bigoplus_b E^0_{jb}$ for an arbitrary increasing Fourier array of [§22.1](fourier-projections-and-rectangles.md#section-fourier-subspaces-and-finite-sections), then $\mathcal L(E_j)$ realizes exactly that array and its two coordinate multipliers. Removing the count from [(32.6.6)](#equation-uniform-division-in-the-exact-commutant-on-lifting-a-chain) in general would give the full uniform theorem by [Theorem 22.1.1](fourier-projections-and-rectangles.md#theorem-exact-division-cost-on-finite-arrays-of-fourier-subspaces).

<a id="proposition-a-limit-on-comparisons-with-geometric-chains"></a>

### Proposition 32.6.3. A limit on comparisons with geometric chains

This strengthens the obstruction in [(11.4.30)](semigroup-curves-and-concentrated-measures.md#equation-cutting-the-triangular-tests-and-a-limitation-allowing-analytic-comparison-operators)–[(11.4.33)](semigroup-curves-and-concentrated-measures.md#equation-cutting-the-triangular-tests-and-a-limitation-a-scalar-inequality). It rules out a direct uniform comparison on whole spaces, even with arbitrary positive first powers, mixing of residue classes and the geometric chain estimates of [Proposition 32.6.2](#proposition-uniform-division-in-the-exact-commutant-on-geometric-layers). It does not rule out a comparison on vectors of small adjoint error.

<a id="part-a-limit-on-comparisons-with-geometric-a-trace-estimate"></a>

#### (i) A trace estimate

For every $n\ge2$ there are integers

$$
0=A_0<A_1<\cdots<A_{n-1},\qquad A_j-A_{j-1}\ge2,
          \qquad \log(2+A_{n-1})\le C\log^2(2n)
$$

 with the following property. For any positive integer $p$, on $H^2(t;\mathbb C^n)$ take the pair

$$
M_{t^p},\ M_{C_p},\qquad C_p(t)e_j=t^{p(A_j-A_{j-1})}e_{j-1}
                \quad(1\le j<n),\quad C_p e_0=0 .
$$

 This is a delay path of [Proposition 32.2.1](#proposition-scalar-staircases-and-delay-cycles) with the order reversed. It embeds in [(11.4.17)](semigroup-curves-and-concentrated-measures.md#equation-finite-triangular-tests-with-an-exact-fixed-statement) on the active positions $p A_j-j$, using infinite Hardy time.

For each $\alpha$, take a chain $\mathcal L(E_l^\alpha)$ of [Proposition 32.6.2](#proposition-uniform-division-in-the-exact-commutant-on-geometric-layers), with bound $M$ on the count per dyadic interval. Cuts can vary. Let $T_\alpha$ be any contraction preserving the chain, $q_\alpha\ge1$ any integer and $\psi_\alpha$ any bidisk algebra contraction. Write $s$ for the source circle. Suppose a family of bounded operators $X_\alpha$ from these spaces into the target satisfies

<a id="equation-a-limit-on-comparisons-with-geometric-chains-a-trace-estimate"></a>

$$
\begin{aligned}
   M_{t^p}X_\alpha &= X_\alpha M_{s^{q_\alpha}},\\
   M_{C_p}X_\alpha &= X_\alpha M_{\psi_\alpha(s,T_\alpha)},\qquad
            \sum_\alpha X_\alpha X_\alpha^*\le I .
 \end{aligned}
\tag{32.6.8}
$$

 Then for every $0\le r<p$

<a id="equation-a-limit-on-comparisons-with-geometric-chains-a-trace-estimate-2"></a>

$$
\boxed{\displaystyle
       \sum_{j<n}\sum_\alpha\|X_\alpha^*(t^r e_j)\|^2
                      \le C M\log^3(2n).}
\tag{32.6.9}
$$

 All constants denoted by $C$ are absolute. It suffices to prove the assertion on finite subfamilies.

A uniform lower bound on $\sum X_\alpha X_\alpha^*$ in [(32.6.8)](#equation-a-limit-on-comparisons-with-geometric-chains-a-trace-estimate), with bounded $M$, would transfer uniform Hardy division by applying [Proposition 32.6.2](#proposition-uniform-division-in-the-exact-commutant-on-geometric-layers) to $F(s^{q_\alpha},\psi_\alpha(s,u))$ and testing the adjoints. Indeed the parent gap is preserved on the entire bidisk. The left side of [(32.6.9)](#equation-a-limit-on-comparisons-with-geometric-chains-a-trace-estimate-2) would then be at least a fixed positive multiple of $n$. The failure already on these inputs has no direct implication for the division bound. In fact on the first $p$ coefficients the actual row adjoint for $F(t^p,C_p(t))$ acts by the constant $F(0,0)^*$, of lower norm at least $\delta$.

<a id="part-a-limit-on-comparisons-with-geometric-a-maximal-estimate-with-translated-samples"></a>

#### (ii) A maximal estimate with translated samples

Put $k=\lceil\log(2n)\rceil$. Choose the $A_j$ so that any two equal sums of $k$ of them, repetitions allowed, have identical multisets. Induct from $A_0=0$. Each equality with different multiplicities of the next integer forbids at most one value, with at most $n^{2k}$ ordered choices of terms. Equal multiplicities reduce to the previous property by cancelling and padding by zeros. Thus the next gap may be taken between 2 and $2+n^{2k}$, proving the size bound.

Suppose $\Sigma\subset\mathbb Z$ has at most $B$ points per dyadic interval of [Proposition 32.6.2](#proposition-uniform-division-in-the-exact-commutant-on-geometric-layers) at an arbitrary integer cut $h$. For finitely supported scalar coefficients,

<a id="equation-a-limit-on-comparisons-with-geometric-chains-a-maximal-estimate-with-translated-samples"></a>

$$
\int_{\mathbb T}\sup_{|v|\le1}
         \left|\sum_{j<n,\ l\in\Sigma}
                  c_{jl}z^{l-A_j}v^j\right|^2 dm(z)
        \le C B\log^3(2n)\sum_{j,l}|c_{jl}|^2 .
\tag{32.6.10}
$$

 Reversing all $z$-exponents is allowed by reflection. Take a grid of $O(n)$ points on the unit circle controlling the supremum in $v$ up to factor 2 by the polynomial Bernstein inequality. Equivalently for $|v|=1$ the derivative is at most $en$ times the maximum, by Cauchy on disks of radius $1/n$ and the exterior maximum principle. The squared $L^2$ norm of the maximum on the grid is bounded by the maximum squared $L^{2k}$ norm times the grid size to the power $1/k$, an absolute factor.

Write $D=1+A_{n-1}$. First take a single $l$. At each grid point the $2k$-th moment is at most $k!(\sum_j |c_{jl}|^2)^k$, by orthogonality and uniqueness of sums. Indeed for each ordered tuple there are at most $k!$ other tuples in the same frequency, so Cauchy–Schwarz in each frequency gives the assertion. The number of $l$'s with $|l-h|\le 4kD$ is at most $CB(1+\log(kD))$. Cauchy–Schwarz in $l$ therefore gives [(32.6.10)](#equation-a-limit-on-comparisons-with-geometric-chains-a-maximal-estimate-with-translated-samples) on this part.

For the remaining $l$'s, separate signs of $l-h$, partition by dyadic magnitude $2^a\le |l-h|<2^{a+1}$, and split into $O(B\log(2k))$ lists with successive magnitudes in each list increasing by at least $4k$. Indeed each annulus for one sign has at most $2B$ points. Use the positions within it, and take the exponent $a$ modulo $\lceil\log_2(8k)\rceil$. In any one list equality of two sums of $k$ terms $l-A_j$ forces the same multiset of $l$'s. Otherwise cancel common $l$'s and take the largest remaining $|l-h|$, say $R$. Its net contribution has magnitude at least $R$, the smaller ones contribute at most $2kR/(4k)$, and the $A_j$ discrepancy is at most $kD<R/4$. The $kh$'s cancel. Consequently the $j$ multisets agree too. Each ordered tuple has at most $(k!)^2$ partners, giving a squared maximal bound $C k^2\sum |c_{jl}|^2$ on this list. Sum by Cauchy–Schwarz over the lists. Since $\log(kD)=O(\log^2(2n))$, this proves [(32.6.10)](#equation-a-limit-on-comparisons-with-geometric-chains-a-maximal-estimate-with-translated-samples).

<a id="part-a-limit-on-comparisons-with-geometric-packing-arbitrary-first-powers"></a>

#### (iii) Packing arbitrary first powers

Suppress $\alpha$. We may work in a separable coefficient space. For clarity, in a nonseparable case take the countably many Fourier coefficients of the images under $X^*$ of a target basis. Enlarge their closed span to a separable reducing subspace for $T$ and all the projections onto $E_l$ by applying the countably many finite words in these operators and their adjoints. Restrict the source accordingly. Also replace its coefficient space by $\overline{\bigcup_l E_l}$, invariant for $T$, restricting $T$ to this space.

Group the powers $s^{qa+b}$ as $z^a e_b$, $0\le b<q$, and $t^{pa+r}$ as $z^a e_r$, $0\le r<p$. On the source the chain becomes

$$
L_a=\bigoplus_{b=0}^{q-1}E_{qa+b}
$$

 in the sum of $q$ copies of $E$. Its change set $\Sigma=\{a:L_a\ne L_{a-1}\}$ has $B\le C M$ points per dyadic interval about $\lfloor h/q\rfloor$, where $h$ was the original cut. In detail, the original change set has at most $M$ points per interval by monotonicity. Each new change comes from an old one at $l$ with $q(a-1)<l\le qa+q-1$. Each $l$ can occur for at most two $a$'s. On an annulus of size $2^i$ about the new cut with $2^i\ge8$, these $l$'s are on the same side of the old cut at distances between $q2^i/2$ and $3q2^i$. A bounded number of old annuli suffices. Smaller annuli have bounded cardinality.

The second source multiplier is now a boundary operator $\Psi(z)$. For $z=e^{i\theta}$, $0\le\theta<2\pi$, define the unitary

$$
U(\theta)_{\nu b}=q^{-1/2}\exp(ib(\theta+2\pi\nu)/q),
                          \quad 0\le\nu,b<q .
$$

 It sends the residue vectors to the values on the $q$ roots divided by $\sqrt q$. Thus

<a id="equation-a-limit-on-comparisons-with-geometric-chains-packing-arbitrary-first-powers"></a>

$$
\Psi(z)=U(\theta)^*\operatorname{diag}_{\nu}
       \psi(\exp(i(\theta+2\pi\nu)/q),T)\,U(\theta),\qquad
       \|U'(\theta)\|\le1.
\tag{32.6.11}
$$

 The formula holds first on Laurent polynomials by evaluation and then by continuity. The second target multiplier is the direct sum over $r$ of the same path with edge weights $z^{A_j-A_{j-1}}$.

In packed coordinates $X$ is the restriction of a boundary multiplier $B(z)$ from the coefficient space to $\mathbb C^{pn}$. Indeed it intertwines the first shifts, so extend it to $z^{-d}\mathcal L(L_a)$ by $z^{-d} X z^d$ for $d\ge0$. This is consistent and bounded on the increasing union, dense in the full source $L^2$ by the choice of $E$. The extension commutes with the bilateral shift and its inverse. It is a multiplier by applying it to constant vectors and testing their scalar polynomial multiples, then using separability. For a finite family extend the entire row operator this way. Hence $\sum_\alpha B_\alpha B_\alpha^*\le I$ almost everywhere. The second relation in [(32.6.8)](#equation-a-limit-on-comparisons-with-geometric-chains-a-trace-estimate) extends to the full spaces by the same shifts. In particular the row $b_{j,r}$ of $B$ satisfies

<a id="equation-a-limit-on-comparisons-with-geometric-chains-packing-arbitrary-first-powers-2"></a>

$$
b_{j,r}(z)=z^{-A_j} b_{0,r}(z)\Psi(z)^j .
\tag{32.6.12}
$$

<a id="part-a-limit-on-comparisons-with-geometric-the-projection-and-the-uniform-bound"></a>

#### (iv) The projection and the uniform bound

The adjoint image of a constant target vector lies in the kernel of the adjoint first shift on the packed source. This space has coefficient at $l$ in $L_l\ominus L_{l-1}$, hence only indices in $\Sigma$. Test $X^* e_{j,r}$ there by vectors with coefficients $c_{jl}\in L_l\ominus L_{l-1}$, finitely supported. By [(32.6.12)](#equation-a-limit-on-comparisons-with-geometric-chains-packing-arbitrary-first-powers-2), the sum of the pairings, up to conjugation, is

$$
\int b_{0,r}(z)\sum_{j,l} z^{l-A_j}\Psi(z)^j c_{jl}\,dm(z).
$$

 We claim

<a id="equation-a-limit-on-comparisons-with-geometric-chains-the-projection-and-the-uniform-bound"></a>

$$
\int\left\|\sum_{j,l} z^{l-A_j}\Psi(z)^j c_{jl}\right\|^2dm(z)
             \le C M\log^3(2n)\sum_{j,l}\|c_{jl}\|^2 .
\tag{32.6.13}
$$

 This only uses the support $\Sigma$. Dilate $T$ to a unitary as in [Proposition 32.6.2](#proposition-uniform-division-in-the-exact-commutant-on-geometric-layers) and embed the coefficients isometrically in each residue coordinate. By disk algebra approximation, [(32.6.11)](#equation-a-limit-on-comparisons-with-geometric-chains-packing-arbitrary-first-powers) for the powers of $\Psi$ is the corresponding compression of the powers formed with that unitary. Drop the final projection and the unitary on the left in [(32.6.11)](#equation-a-limit-on-comparisons-with-geometric-chains-packing-arbitrary-first-powers). In a spectral representation of the fixed unitary dilation, the remaining diagonal powers are scalar $v_\nu(z,\lambda)^j$ with $|v_\nu|\le1$, where $\lambda$ is the spectral variable. If $U(\theta)$ on the right were a fixed matrix $V$, apply [(32.6.10)](#equation-a-limit-on-comparisons-with-geometric-chains-a-maximal-estimate-with-translated-samples) to each $\nu$ and each spectral component with coefficients $(V c_{jl})_\nu$, then integrate the spectral variable. This gives the square root of [(32.6.13)](#equation-a-limit-on-comparisons-with-geometric-chains-the-projection-and-the-uniform-bound) times $\|V\|$. For the varying matrix use

$$
U(\theta)=U(0)+\int_0^{2\pi}
                              \mathbf1_{\{\theta>y\}} U'(y)\,dy .
$$

 The same fixed-matrix estimate applies after multiplication by the indicator by dropping it from the norm. Minkowski and $\|U'\|\le1$ give an absolute loss at most $1+2\pi$ in the norm, independently of $q$. This proves [(32.6.13)](#equation-a-limit-on-comparisons-with-geometric-chains-the-projection-and-the-uniform-bound).

Cauchy–Schwarz and Hilbert space duality now give

$$
\sum_{j<n}\|X^* e_{j,r}\|^2
                 \le C M\log^3(2n)\int\|b_{0,r}(z)\|^2\,dm(z).
$$

 Sum in the family and use the boundary row bound of [Proposition 32.6.3(iii)](#part-a-limit-on-comparisons-with-geometric-packing-arbitrary-first-powers). Undoing the packing proves [(32.6.9)](#equation-a-limit-on-comparisons-with-geometric-chains-a-trace-estimate-2).

The dependence on the fixed exponent $p$ on the target side has disappeared because all delays were chosen divisible by $p$. The source powers were unrestricted. The result only treats [(32.6.8)](#equation-a-limit-on-comparisons-with-geometric-chains-a-trace-estimate), which uses a prescribed first coordinate and an intertwining of the second operator itself. Applying a comparison solely to particular row symbols or using information about the error vector may give very different results.

**Finite checks.** For $n=2,3,5,8,14,18$, choose the least allowed integer at each step of [Proposition 32.6.3(ii)](#part-a-limit-on-comparisons-with-geometric-a-maximal-estimate-with-translated-samples). One can enumerate the forbidden values as $(x-y)/b$ with $1\le b\le k$, $x$ an old $k$-sum and $y$ an old $(k-b)$-sum, by cancelling and padding. The final numbers of distinct $k$-sums were $3,6,35,120,2380,5985$, respectively, equal to $\binom{n+k-1}k$. The last value of $A_{n-1}$ for $n=18$ was 87658. For the annulus conversion in [Proposition 32.6.3(iii)](#part-a-limit-on-comparisons-with-geometric-packing-arbitrary-first-powers), the two integer endpoints of $q(a-1)<l\le qa+q-1$ passed the stated bounds for $-566\le a\le566$ on the annuli of size at least 8, for $q=1,2,3,17,99$ and $h=-198,-1,0,11,988$. The arguments above do not depend on these finite checks. The restriction to the bottom spectral subspace is treated in [Proposition 32.6.4](#proposition-geometric-comparisons-on-the-bottom-spectral-band-of-actual-matchings).

<a id="proposition-geometric-comparisons-on-the-bottom-spectral-band-of-actual-matchings"></a>

### Proposition 32.6.4. Geometric comparisons on the bottom spectral band of actual matchings

The limitation in [Proposition 32.6.3](#proposition-a-limit-on-comparisons-with-geometric-chains) persists on spectral subspaces near the full inverse cost, in the one-cycle perfect-matching class itself. The argument uses [(32.2.4)](#equation-one-permutation-cycle-and-a-perfect-matching-exact-test-2). It is unconditional at the cost of each fixed parent. It produces no sequence of costs tending to infinity.

<a id="part-geometric-comparisons-on-the-bottom-spectral-quantifiers"></a>

#### (i) Quantifiers

Fix $F\in A(\mathbb D^2)^{1\times m}$, $\delta\le |F|\le1$ on the whole closed bidisk. Write $\beta=1/C_F>0$. Given

$$
M\ge1,\qquad \epsilon>0,\quad \rho>0,\quad n_0\ge1,
$$

 there are $H\ge2$, an even $N$, a perfect matching $\tau$, and $n\ge n_0$ orthonormal vectors $y_j$ in $H^2(t;\mathbb C^N)$ with the following properties. Set $W(t)=C_\tau(t)$ as in [Theorem 32.2.2](#theorem-one-permutation-cycle-and-a-perfect-matching), $R=M_{F(t,W(t)^H)}$. With $\mathbf1$ the vector constant in the $N$ sites,

<a id="equation-geometric-comparisons-on-the-bottom-spectral-band-quantifiers"></a>

$$
\begin{aligned}
 RR^*&\ge\beta^2 I,\qquad
 y_j\in H^2(t;\mathbf1^\perp)\cap
          \operatorname{ran}\mathbf1_{[\beta^2,(\beta+\epsilon)^2]}(RR^*),\\
             \frac1n\sum_{j<n}\sum_\alpha\|X_\alpha^* y_j\|^2
                    &\le \rho .
 \end{aligned}
\tag{32.6.14}
$$

 Here the last assertion is simultaneous for **every** family of operators from the sources of [(32.6.8)](#equation-a-limit-on-comparisons-with-geometric-chains-a-trace-estimate) satisfying

<a id="equation-geometric-comparisons-on-the-bottom-spectral-band-quantifiers-2"></a>

$$
M_t X_\alpha=X_\alpha M_{s^{q_\alpha}},\qquad
 M_{W^H}X_\alpha=X_\alpha M_{\psi_\alpha(s,T_\alpha)},\qquad
                          \sum_\alpha X_\alpha X_\alpha^*\le I .
\tag{32.6.15}
$$

 The count in [Proposition 32.6.2](#proposition-uniform-division-in-the-exact-commutant-on-geometric-layers) is at most $M$ on each source. This includes comparisons intertwining $W$ itself by raising the source symbol to the $H$-th power. After $H$ is chosen, all matched distances may be required divisible by any prescribed positive integer, also dividing $N$.

Thus even a family chosen using the parent and the entire bottom band cannot give uniform positive coverage of every vector there by [(32.6.15)](#equation-geometric-comparisons-on-the-bottom-spectral-band-quantifiers-2). A different family for each individual vector is a separate issue. Using the first power $W$ and the parent $F(t,w^H)$ gives exactly the same row. This parent has the same gap and inverse cost. One direction is substitution. Conversely average an inverse over the $H$-th roots acting in $w$, then descend the resulting invariant column through $w^H$. The descent is in the algebra by uniform polynomial approximation and averaging, with the same norm.

<a id="part-geometric-comparisons-on-the-bottom-spectral-replicating-a-test"></a>

#### (ii) Replicating a test

Any finite inner matrix on the disk substituted for the second variable gives the row-adjoint lower bound $\beta$, by substituting an arbitrary algebra inverse and taking its norm infimum. Fix $0<\eta<\epsilon$, to be made small in [Proposition 32.6.4(v)](#part-geometric-comparisons-on-the-bottom-spectral-projection-to-the-true-spectral-band). Choose

$$
Y(t)=C_{\tau_0}(t)^b\quad\text{of size }d,\qquad
                      x\in H^2(t;\mathbb C^d)
$$

 with $b\ge2$, $x$ a unit vector polynomial of degree $D$, such that $\|M_{F(t,Y)}^* x\|\le\beta+\eta/4$. This is possible by [(32.2.4)](#equation-one-permutation-cycle-and-a-perfect-matching-exact-test-2) and polynomial density. Approximate $F$ within $\eta/8$ in row norm by a polynomial $P=\sum_{k=0}^a P_k(t)w^k$ with $a\ge1$ allowed to exceed the actual degree. Set $K=\sum_k\|P_k\|_\infty$. Choose $L>a$ with $K\sqrt{2a/L}\le\eta/4$, and put $B=L+a$.

For each $n\ge2$ take $A_j$ of [Proposition 32.6.3](#proposition-a-limit-on-comparisons-with-geometric-chains) and put $D_l=A_{\lfloor l/B\rfloor}$ for $0\le l<nB$. We construct a matching and constant isometries $V_l:\mathbb C^d\to\mathbf1^\perp$ with mutually orthogonal ranges satisfying

<a id="equation-geometric-comparisons-on-the-bottom-spectral-band-replicating-a-test"></a>

$$
V_{l-1}^* W(t)^H=t^{D_l-D_{l-1}}Y(t)V_l^*,
                       \qquad 1\le l<nB.
\tag{32.6.16}
$$

 The orientation is important. Each backward step of the Hardy adjoint increases $l$.

Grant [(32.6.16)](#equation-geometric-comparisons-on-the-bottom-spectral-band-replicating-a-test) for now and put

$$
x_j=L^{-1/2}\sum_{i=0}^{L-1}V_{jB+i}x,\qquad 0\le j<n .
$$

 These are orthonormal. For every $v$ in their span,

<a id="equation-geometric-comparisons-on-the-bottom-spectral-band-replicating-a-test-2"></a>

$$
\|R^*v\|\le(\beta+\eta)\|v\|.
\tag{32.6.17}
$$

 Indeed for the polynomial $P$, at most $a$ backward steps starting in a copy stay within its $B$ sites, so all scalar delays used by these steps are zero. The adjoint outputs from distinct copies are orthogonal. At sites $jB+i$, $a\le i<L$, the output on $x_j$ is the embedded $L^{-1/2}M_{P(t,Y)}^*x$, by [(32.6.16)](#equation-geometric-comparisons-on-the-bottom-spectral-band-replicating-a-test) and taking the Hardy adjoint of each analytic monomial. At the remaining at most $2a$ sites its norm is at most $K/\sqrt L$ by the contraction bound. This proves [(32.6.17)](#equation-geometric-comparisons-on-the-bottom-spectral-band-replicating-a-test-2) by the choices of $P,L,x$, using the approximation both at $Y$ and at $W^H$. No dependence of these choices on $n$ is needed.

<a id="part-geometric-comparisons-on-the-bottom-spectral-realization-by-one-cycle"></a>

#### (iii) Realization by one cycle

Take $H\ge b+\max_{1\le l<nB}(D_l-D_{l-1})$. Use a cyclic list of $J$ layers, $J>nBH$, with fiber

$$
\mathbb C^d\otimes\mathbb C^2\otimes\mathbb C^2 .
$$

 Choose $J$ divisible by the prescribed integer. The copy of $\mathbb C^d$ in each layer is obtained by tensoring with $u_+\otimes u_-$, where $u_\pm=2^{-1/2}(1,\pm1)^{\mathsf T}$. Its vectors sum to zero. Put $V_l$ at layer $(nB-1-l)H$, before a final permutation of all sites.

Each elementary edge first acts by $(I+\sigma)/2+t(I-\sigma)/2$ with a perfect matching $\sigma$ within the layer, then by a permutation of the fiber to the next layer. On the chosen copy one may act by any of the following three matrices, with the orthogonal complement mapped to the next orthogonal complement.

- Use $C_{\tau_0}(t)$ by matching in the first factor according to $\tau_0$ and permuting that factor by the cyclic shift.

- Use $I$ by matching via the flip in the second factor and taking the identity permutation.

- Use $tI$ by matching via the flip in the third factor and taking the identity permutation.

On the $H$ edges from $V_l$ to $V_{l-1}$, use $b$ copies of the first choice, $D_l-D_{l-1}$ of the third, and fill the rest by the second. This proves [(32.6.16)](#equation-geometric-comparisons-on-the-bottom-spectral-band-replicating-a-test) on the full input space since the layer shift has a unique incoming layer and the copies reduce the indicated edge products. On the unused edges take arbitrary matchings. Choose the remaining permutations so that the product of all fiber permutations over one tour of the layers is a single $4d$-cycle. This is possible by assigning the last unused permutation after all the others. The full forward permutation is then one $N=4dJ$ cycle. Enumerate along it to get exactly $S_N$, carrying the matching and the $V_l$'s by the same permutation. Matched endpoints in a common layer have indices congruent modulo $J$. The construction leaves [(32.6.16)](#equation-geometric-comparisons-on-the-bottom-spectral-band-replicating-a-test) unchanged and uses no approximation at this step.

<a id="part-geometric-comparisons-on-the-bottom-spectral-trace-on-the-replicated-tests"></a>

#### (iv) Trace on the replicated tests

For the unprojected vectors we have

<a id="equation-geometric-comparisons-on-the-bottom-spectral-band-trace-on-the-replicated-tests"></a>

$$
\sum_{j<n}\sum_\alpha\|X_\alpha^*x_j\|^2
                  \le C M Ld (D+1)^2\log^3(2n).
\tag{32.6.18}
$$

 Use [Proposition 32.6.3(iii)](#part-a-limit-on-comparisons-with-geometric-packing-arbitrary-first-powers) with $p=1$ and suppress $\alpha$ initially. Write $Z(t)$ for the boundary multiplier of $X$ in packed coordinates, $\Psi(t)$ for the second source symbol [(32.6.11)](#equation-a-limit-on-comparisons-with-geometric-chains-packing-arbitrary-first-powers). Fix $0\le i<L$, $Z_i=V_i^*Z$. The boundary intertwining, [(32.6.16)](#equation-geometric-comparisons-on-the-bottom-spectral-band-replicating-a-test) and unitarity of $Y$ give

<a id="equation-geometric-comparisons-on-the-bottom-spectral-band-trace-on-the-replicated-tests-2"></a>

$$
V_{jB+i}^*Z=t^{-A_j}(Y^*)^{jB} Z_i \Psi^{jB}.
\tag{32.6.19}
$$

 Indeed a step from $l-1$ to $l$ left multiplies by $t^{-(D_l-D_{l-1})}Y^*$ and right multiplies by $\Psi$.

The vector $X^* V_{jB+i}x$ belongs to the kernel of the $(D+1)$-st power of the packed first shift adjoint. Its coefficient at $l$ belongs to $L_l\ominus L_{l-D-1}$ in the notation of [Proposition 32.6.3](#proposition-a-limit-on-comparisons-with-geometric-chains). Therefore its indices lie in $\Sigma+\{0,\ldots,D\}$, where $\Sigma$ is the packed change set. Apply [(32.6.10)](#equation-a-limit-on-comparisons-with-geometric-chains-a-maximal-estimate-with-translated-samples) on this union by assigning each index to one translate, using the translated cut there, and Cauchy–Schwarz over the $D+1$ translates. The squared bound costs at most an additional $D+1$.

Test the adjoint images for this $i$ against finite vectors with coefficients $c_{jl}$ on these indices. By [(32.6.19)](#equation-geometric-comparisons-on-the-bottom-spectral-band-trace-on-the-replicated-tests-2) their summed pairing is the integral of

$$
\sum_{j,l} t^{l-A_j}
                 (Y^{jB}x)^* Z_i \Psi^{jB}c_{jl}.
$$

 Pair $Z_i$ in the Hilbert–Schmidt norm with the sum of operators

$$
\sum_{j,l} t^{l-A_j}
                        (\Psi^{jB}c_{jl})(Y^{jB}x)^* .
$$

 This is a trace pairing without conjugating the displayed sum. Its squared Hilbert–Schmidt norm integrated in $t$ is bounded by

$$
C M(D+1)\log^3(2n)\|x\|_\infty^2\sum_{j,l}\|c_{jl}\|^2 .
$$

 To verify the assertion, first dilate the source $T_\alpha$ as in [(32.6.13)](#equation-a-limit-on-comparisons-with-geometric-chains-the-projection-and-the-uniform-bound), dropping the final projection. Apply [(32.6.11)](#equation-a-limit-on-comparisons-with-geometric-chains-packing-arbitrary-first-powers), dropping the outer unitary on the left and freezing the inner one by the derivative integral of [Proposition 32.6.3(iv)](#part-a-limit-on-comparisons-with-geometric-the-projection-and-the-uniform-bound). For a fixed matrix in its place, in each source spectral component the power contributes $v^{jB}$ with $|v|\le1$. At each $t$, in an orthonormal eigenbasis of $Y(t)$, the row factor contributes $\bar\lambda^{jB}$ times the conjugate component of $x(t)$. Sum squares in this basis by bounding the scalar polynomial with phase $(v\bar\lambda)^B$ by its supremum on the disk, times $\|x(t)\|^2$ for the squared bound. This pointwise estimate avoids any choice of measurable eigenbasis. Now [(32.6.10)](#equation-a-limit-on-comparisons-with-geometric-chains-a-maximal-estimate-with-translated-samples) applies in each source component exactly as in [(32.6.13)](#equation-a-limit-on-comparisons-with-geometric-chains-the-projection-and-the-uniform-bound). The derivative integral costs only an absolute factor.

Hence, by Cauchy–Schwarz and duality, the squared adjoint norms summed in $j$ are at most the stated factor times $\int\|Z_i\|_{\rm HS}^2\,dm$, without the coefficient sum. The sum of these integrals over $\alpha$ is at most $d$ by the boundary row bound of [Proposition 32.6.3](#proposition-a-limit-on-comparisons-with-geometric-chains). Finally $\|x\|_\infty^2\le D+1$, and Cauchy–Schwarz in the normalized sum over $i<L$ proves [(32.6.18)](#equation-geometric-comparisons-on-the-bottom-spectral-band-trace-on-the-replicated-tests).

<a id="part-geometric-comparisons-on-the-bottom-spectral-projection-to-the-true-spectral-band"></a>

#### (v) Projection to the true spectral band

The constant site vector reduces every $W(t)$ and every $W(t)^*$, so its Hardy orthogonal complement reduces $RR^*$. The row lower bound of [Proposition 32.6.4(ii)](#part-geometric-comparisons-on-the-bottom-spectral-replicating-a-test) gives the first inequality in [(32.6.14)](#equation-geometric-comparisons-on-the-bottom-spectral-band-quantifiers). Let $P_0$ be the spectral projection in [(32.6.14)](#equation-geometric-comparisons-on-the-bottom-spectral-band-quantifiers), and $J_0:\mathbb C^n\to H^2$ the isometry with columns $x_j$. By [(32.6.17)](#equation-geometric-comparisons-on-the-bottom-spectral-band-replicating-a-test-2),

$$
\|(I-P_0)J_0\|^2\le
       \frac{(\beta+\eta)^2-\beta^2}{(\beta+\epsilon)^2-\beta^2}
                    =u^2 .
$$

 Choose $\eta$ before all the constructions so $u<1/2$ and $8u^2\le\rho/2$. The polar isometry of $P_0 J_0$ has columns $y_j$ in the asserted space and differs from $J_0$ by at most $u+1-\sqrt{1-u^2}\le 2u$ in norm. Thus the averaged squared norm in [(32.6.14)](#equation-geometric-comparisons-on-the-bottom-spectral-band-quantifiers) is bounded by twice [(32.6.18)](#equation-geometric-comparisons-on-the-bottom-spectral-band-trace-on-the-replicated-tests) divided by $n$, plus $8u^2$, using the contraction in [(32.6.15)](#equation-geometric-comparisons-on-the-bottom-spectral-band-quantifiers-2). After fixing $\eta,d,L,D$, choose $n\ge n_0$ large enough for the first contribution to be at most $\rho/2$, then $H,J,N$ as above.

This construction allows a failure sequence, if one exists, to be placed on arbitrarily large subspaces invisible in this averaged sense, with $\epsilon,\rho$ tending to zero in any prescribed order at each fixed parent. The obstruction also holds with $\beta=1$ for a constant unit row, where the spectral projection is the identity. It is an obstruction to reconstruction by [(32.6.15)](#equation-geometric-comparisons-on-the-bottom-spectral-band-quantifiers-2), not a criterion for failure.

**Check of [(32.6.16)](#equation-geometric-comparisons-on-the-bottom-spectral-band-replicating-a-test).** Use $d=4,\tau_0=(0\ 2)(1\ 3), b=2, n=3, B=3, A=(0,2,5), H=5, J=50$. On each specified group of five edges put the first-factor operations first, then the third-factor flips, then the second-factor flips. Fill by second-factor flips. Choose the final fiber permutation to make the full product the standard 16-cycle, with the third bit fastest and the first factor slowest. Starting at site 0 and following the forward permutation gave one cycle of length 800, and all matching pairs in that enumeration had differences divisible by 50. Iterating the transpose of the full step on the four embedded basis vectors at each of the eight destination layers gave the transpose of [(32.6.16)](#equation-geometric-comparisons-on-the-bottom-spectral-band-replicating-a-test) with zero coordinate discrepancy at $t=-3/2,-1,-1/2,0,1/4,1/2,1,3/2$. These are dyadic arithmetic checks of degree at most five.

<a id="section-branch-free-matchings-collisions-and-disk-comparisons"></a>

## 32.7. Branch-free matchings, collisions and disk comparisons

Modifying two pairs in a matching can preserve the full supremum at each fixed row and power while excluding the proposed comparison on nonconstant vectors. Disk division controls a subspace outside the finite collision problem. In [Lemma 32.7.3](#lemma-disk-comparisons-miss-the-entire-cyclic-jet-space) all exact disk intertwiners together still miss the cyclic jet half that carries the unresolved cost.

<a id="proposition-full-cost-on-matchings-with-no-nonconstant-power-branch"></a>

### Proposition 32.7.1. Full cost on matchings with no nonconstant power branch

In the setting of [Theorem 32.2.2](#theorem-one-permutation-cycle-and-a-perfect-matching) a change in two pairs makes the comparison obstruction exact on every vector orthogonal to the constants. We preserve the supremum for **each fixed parent and power**. Unlike [Proposition 32.6.4](#proposition-geometric-comparisons-on-the-bottom-spectral-band-of-actual-matchings) we use adjacent pairs here. We do not impose the divisibility of all matched distances there.

<a id="part-full-cost-on-matchings-with-no-statements"></a>

#### (i) Statements

Write $W(t)=S_N((I+\tau)/2+t(I-\tau)/2)$ for a single cycle and a perfect matching. Let $W_\perp$ denote restriction to the orthogonal complement of the vector of site constants, reducing all these matrices. Consider the subclass satisfying

<a id="equation-full-cost-on-matchings-with-no-nonconstant-statements"></a>

$$
\begin{gathered}
  N>4,\quad 4\mid N,\qquad
  S_N\tau\text{ has cycle lengths }1,1,N-2,\\
  \text{two matched pairs have distance 1, all other matched
             distances are divisible by 4.}
 \end{gathered}
\tag{32.7.1}
$$

 For every fixed admissible parent $F$ and integer $p\ge1$,

<a id="equation-full-cost-on-matchings-with-no-nonconstant-statements-2"></a>

$$
\sup_{N,\tau} K_p(F;\tau)=
 \sup_{\text{(32.7.1)}}\left(
   \inf_{\|x\|=1}\|M_{F(t,W_\perp(t)^p)}^*x\|\right)^{-1}.
\tag{32.7.2}
$$

 In particular the right side tends to $C_F$ as $p\to\infty$ by [(32.2.4)](#equation-one-permutation-cycle-and-a-perfect-matching-exact-test-2). A first-power lower bound for all parents of the class on [(32.7.1)](#equation-full-cost-on-matchings-with-no-nonconstant-statements) restricted to $\mathbf1^\perp$ suffices by substitution in the parent as in [Theorem 32.2.2](#theorem-one-permutation-cycle-and-a-perfect-matching).

Yet for each matching [(32.7.1)](#equation-full-cost-on-matchings-with-no-nonconstant-statements), all $q,p\ge1$ and every holomorphic $f$ in the open unit disk,

<a id="equation-full-cost-on-matchings-with-no-nonconstant-statements-3"></a>

$$
\det\big(f(s)I-W_\perp(s^q)^p\big)
                           \ \text{is not identically zero}.
\tag{32.7.3}
$$

 Consequently for any increasing invariant chain as in [Proposition 32.6.2(i)](#part-uniform-division-in-the-exact-commutant-lifting-a-chain), even without any count restriction, and any bidisk algebra contraction $\psi$, the only bounded operator $X:\mathcal L(E_l)\to H^2(t;\mathbf1^\perp)$ satisfying

<a id="equation-full-cost-on-matchings-with-no-nonconstant-statements-4"></a>

$$
M_t X=X M_{s^q},\qquad
              M_{W_\perp^p}X=X M_{\psi(s,T)}
\tag{32.7.4}
$$

 is zero. In the full target every intertwiner has range in the Hardy space of site constants. This covers comparisons chosen individually for each vector and each $F$. These conclusions concern intertwiners of the two coordinates. They give no upper bound on [(32.7.2)](#equation-full-cost-on-matchings-with-no-nonconstant-statements-2).

<a id="part-full-cost-on-matchings-with-no-a-two-pair-change"></a>

#### (ii) A two-pair change

Fix a base matching $\tau_0$ on $d$ sites, $d$ even, and $Y(t)=C_{\tau_0}(t)$. Choose a common multiple $Q$ of $4,d$ and the order of the permutation $S_d\tau_0$. Take $R=4+L$ with $L$ an arbitrarily large multiple of $Q$, and $N=dR$. Use the enumeration $iR+l$, $0\le i<d$, $0\le l<R$. Thus the forward step increases the layer $l$ by one and on wrapping moves the first index by $S_d$.

Before the change use $\tau_0$ on each of layers $0,1,2,3$, and on $l=4+h$, $0\le h<L$, use $S_d^{-h}\tau_0 S_d^h$. At $t=-1$ the product of the within-layer permutations on the last $L$ layers, in the order applied, is

$$
S_d^{-L}(S_d\tau_0)^L=I .
$$

 It is also identity on the first four together. Thus the return permutation at layer zero is $S_d$, giving one cycle of length $N$ at $-1$.

Choose a matched pair $a,b$ of $\tau_0$. Replace the matching edges $(a,0)\leftrightarrow(b,0)$ and $(a,1)\leftrightarrow(b,1)$ by

$$
(a,0)\leftrightarrow(a,1),\qquad
              (b,0)\leftrightarrow(b,1)
$$

 in first-index and layer notation. Originally, the step at $-1$ traversed $(a,0),(b,1),(a,2)$ consecutively, and likewise with $a,b$ exchanged. Now the two middle sites become fixed and both triples are shortened directly from first to last. Every other outgoing step is unchanged. This proves [(32.7.1)](#equation-full-cost-on-matchings-with-no-nonconstant-statements), since every original matched distance was a multiple of $R$.

<a id="part-full-cost-on-matchings-with-no-preserving-the-adjoint-tests"></a>

#### (iii) Preserving the adjoint tests

Embed $\mathbb C^d$ by a constant isometry $J$ supported on the last $L$ layers, with value $L^{-1/2}\sigma_h S_d^{-h}x$ at $4+h$ for input $x$, where $\sigma_h=1$ in the first half and $-1$ in the second. The range lies in $\mathbf1^\perp$ by summing first over the fiber. On every internal edge at the same sign the factors give the identity

$$
T_{S_d^{-h}\tau_0 S_d^h}(t) S_d^{-h}
                    = S_d^{-(h+1)}Y(t),\qquad
                   T_\tau(t)=(I+\tau)/2+t(I-\tau)/2 .
$$

 All matrices on each edge are unitary on the circle. The two endpoints cost $1/\sqrt L$ each and the sign change $2/\sqrt L$, giving on the circle

<a id="equation-full-cost-on-matchings-with-no-nonconstant-preserving-the-adjoint-tests"></a>

$$
\|W_\perp J-JY\|\le4/\sqrt L,\qquad
        \|W_\perp^* J-JY^*\|\le4/\sqrt L .
\tag{32.7.5}
$$

 The second inequality also follows by multiplying the first difference by the two adjoints. For fixed $p$ and a polynomial row, apply [(32.7.5)](#equation-full-cost-on-matchings-with-no-nonconstant-preserving-the-adjoint-tests) to its powers by telescoping. On testing the actual Hardy adjoints, $J$ is constant so commutes with Hardy projection in the corresponding spaces. Uniform approximation on the closed bidisk and boundary unitarity give, for each fixed algebra row and power,

$$
\| M_{F(t,W_\perp^p)}^*J-J^{\oplus m}M_{F(t,Y^p)}^*\|
                                                   \longrightarrow0 .
$$

 The infimum of the adjoint norms on the new space is at most the old infimum plus this error. Taking reciprocals in the limit is valid by the common lower bound $1/C_F>0$ from an individual algebra inverse. This proves one inequality in [(32.7.2)](#equation-full-cost-on-matchings-with-no-nonconstant-statements-2) for every base matching. For the other, restriction to the reducing complement can only raise the adjoint lower norm.

<a id="part-full-cost-on-matchings-with-no-excluding-a-holomorphic-eigenvalue"></a>

#### (iv) Excluding a holomorphic eigenvalue

First suppose $p=1$ and there is an identity as excluded by [(32.7.3)](#equation-full-cost-on-matchings-with-no-nonconstant-statements-3). The eigenvalues have modulus at most one, and their moduli tend uniformly to one as $|s|\to1$, by continuity and unitarity of the matrices on the circle, or their smallest singular values. Hence $f$ is a finite Blaschke product times a unimodular constant. Indeed its zeros form a finite set with multiplicities. After division by the corresponding product, apply the maximum principle both to the quotient and its reciprocal on circles approaching the boundary. The resulting rational function $f$ satisfies a monic polynomial equation with polynomial coefficients in $s$, so has no finite pole by comparing pole orders. It is therefore $c s^k$, $k\ge0$, $|c|=1$.

At $s=1$ we have $c^N=1$, with $c\ne1$ because $S_N$ has simple spectrum and the constant has been removed. Taking all $q$-th roots of 1 also gives $a=Nk/q\in\mathbb Z$. At $s=e^{\pm i\pi/q}$ we obtain eigenvalues

$$
c\,e^{\pm i\pi a/N}
$$

 of $S_N\tau$. Their orders divide both $2N$ and $N-2$, hence divide 2 since $4\mid N$. In particular $c^2\in\{1,-1\}$.

Differentiate the simple eigenvalue at $s=1$ with a unit Fourier eigenvector $v$ of $S_N$ at $c$. This gives

$$
\frac{k}{q}=\langle (I-\tau)v/2,v\rangle
      =\frac1N\sum_{\{i,j\}\text{ matched}}
                                  (1-\Re c^{\,i-j}).
$$

 Indeed $W'(1)=S_N(I-\tau)/2$, so after pairing the differentiated eigenvector equation the derivative of the eigenvector cancels and the factor $c$ cancels. One may obtain a local analytic eigenvector from a nonzero adjugate column at the simple root. Since $c^4=1$, only the two adjacent pairs contribute. For $c=-1$ the slope is $4/N$, strictly between zero and one. For $c=\pm i$ it is $2/N$, strictly between zero and $1/2$. In neither case is $c e^{i\pi k/q}$ real. This proves [(32.7.3)](#equation-full-cost-on-matchings-with-no-nonconstant-statements-3) for $p=1$.

For any $p$ the same argument up to the monomial conclusion applies to $W_\perp^p$. Substitute $s=u^p$. Factoring the difference of $p$-th powers and taking determinants shows that one of the finitely many functions $\det(W_\perp(u^{pq})-c' u^k I)$, $(c')^p=c$, vanishes identically. This contradicts the case $p=1$.

<a id="part-full-cost-on-matchings-with-no-why-every-comparison-vanishes"></a>

#### (v) Why every comparison vanishes

Use the separable reduction, packing and bilateral extension from [Proposition 32.6.3(iii)](#part-a-limit-on-comparisons-with-geometric-packing-arbitrary-first-powers) for $q$ in the source and no packing on the target. These steps require no bound on the changes of the chain. On the boundary $X$ extends to a multiplier $B(t)$ with

$$
W_\perp(t)^p B(t)=B(t)\Psi(t).
$$

 Here $\Psi(t)$ is [(32.6.11)](#equation-a-limit-on-comparisons-with-geometric-chains-packing-arbitrary-first-powers). Dilate $T$ to a fixed unitary as in [Proposition 32.6.2](#proposition-uniform-division-in-the-exact-commutant-on-geometric-layers). The operator $\Psi$ is a compression $J_1^*\widetilde\Psi J_1$ with a fixed isometry $J_1$, where $\widetilde\Psi$ is [(32.6.11)](#equation-a-limit-on-comparisons-with-geometric-chains-packing-arbitrary-first-powers) for that unitary, a normal contraction at each boundary point. The boundary target $V=W_\perp^p$ is unitary. For a target eigenvector $v$ of $V^*$ one has $\|\Psi^* B^* v\|=\|B^* v\|$. Equality in compression and contractivity gives

$$
\widetilde\Psi^* J_1 B^* v=J_1 B^* V^*v .
$$

 Apply this to a basis at each such $t$. Thus $B J_1^*$ intertwines $\widetilde\Psi$ into $V$.

Let $D(t,u)=\det(uI-W_\perp(t)^p)$. Cayley–Hamilton gives $B J_1^* D(t,\widetilde\Psi(t))=0$. The second factor has dense range for almost every $t$. In fact in the spectral representation of the fixed unitary, after the root matrix of [(32.6.11)](#equation-a-limit-on-comparisons-with-geometric-chains-packing-arbitrary-first-powers), its scalar entries are

$$
D(s^q,\psi(s,\lambda)),\qquad s^q=t .
$$

 For each fixed spectral parameter $\lambda$ the displayed analytic function of $s$ is not identically zero by [(32.7.3)](#equation-full-cost-on-matchings-with-no-nonconstant-statements-3). Its boundary zero set has Haar measure zero by the disk uniqueness theorem, also immediate from Jensen's inequality after removing any zero at the origin. By Fubini with a scalar spectral measure and the change from $s$ to the $q$ roots above $t$, all these diagonal multipliers are nonzero almost everywhere in the spectral variable for almost every $t$. Their adjoints are injective, proving density. Therefore $B=0$ and $X=0$. Projection off the constant sites proves the full-space statement.

**Finite check.** For all 124 perfect matchings of $d=2,4,6,8$, take $Q$ the least common multiple specified in [Proposition 32.7.1(ii)](#part-full-cost-on-matchings-with-no-a-two-pair-change), $L=Q$, and switch the pair containing 0. Direct permutation iteration gave exactly $1,1,N-2$, with maximum size $384$. The values of $N$ times the slope at the four fourth roots $1,i,-1,-i$ were $0,2,4,2$ within $10^{-6}$, as predicted. The proof uses the exact cycle and derivative identities.

The unrestricted parent test survives [(32.7.1)](#equation-full-cost-on-matchings-with-no-nonconstant-statements). The vanishing conclusion is specific to a first power map $s\mapsto s^q$ on the source and the intertwining in [(32.7.4)](#equation-full-cost-on-matchings-with-no-nonconstant-statements-4). It does not exclude approximate comparisons, more general maps in the first slot, or arguments using the parent row without intertwining the two coordinates.

<a id="proposition-disk-division-off-a-finite-space-of-spectral-collisions"></a>

### Proposition 32.7.2. Disk division off a finite space of spectral collisions

This result concerns the finite matrices of [Theorem 31.1.3](cyclic-jets-and-extremal-polynomials.md#theorem-polynomial-inner-matrices-with-a-prescribed-power) and [Proposition 32.7.1](#proposition-full-cost-on-matchings-with-no-nonconstant-power-branch). A general first map gives a division estimate on an explicitly determined subspace. The cost there has no factor for the number of branches, the degree of the matrix, the geometry of the covering or the norm of an inverse spectral basis. We keep a separate finite quotient.

<a id="part-disk-division-off-a-finite-space-polynomial-inner-matrices"></a>

#### (i) Polynomial inner matrices

Let $W$ be any $d$-by-$d$ polynomial matrix unitary on the circle with generically simple spectrum. Write

$$
\begin{gathered}
 H=H^2(t;\mathbb C^d),\qquad P(t,u)=\det(uI-W(t)),\quad
 D(t)=P_u(t,W(t)),\\
 \mathcal R_D=\overline{D H},\qquad
 L=M_{F(t,W(t))}:H^m\longrightarrow H .
 \end{gathered}
$$

 Let $F$ be a bidisk algebra row, and let $K$ bound its disk inverse costs on every holomorphic disk in the closed bidisk, using bounded analytic columns. One may always take a common $K=K(m,\delta)$ by the disk corona theorem if $\delta\le |F|\le1$ on the whole closed bidisk. A coordinate of modulus one at an interior point of a disk is constant and causes no problem.

For every $h\in\mathcal R_D$ there is $g\in H^m$ with

<a id="equation-disk-division-off-a-finite-space-of-polynomial-inner-matrices"></a>

$$
Lg=h,\qquad \|g\|\le K\|h\| .
\tag{32.7.6}
$$

 No constraint $g\in\mathcal R_D^m$ is needed or asserted. The same conclusion holds on a larger space $\mathcal R$ below. Indeed $\det D$ is, up to sign, the discriminant in $u$, since off the collision set one can take the product of the eigenvalues of $D$. It is a nonzero polynomial. Thus $\mathcal R_D$ contains $b H$ for the finite Blaschke product of its interior zeros counted with multiplicity, by the adjugate identity and density of the range of the outer factor. A linear factor with a boundary zero has dense range by the absence of a unimodular backward-shift eigenvalue. In particular $\mathcal R_D^\perp=\ker M_D^*$ is finite dimensional.

For a power $W^p$ in [Proposition 32.7.1](#proposition-full-cost-on-matchings-with-no-nonconstant-power-branch) take this statement for $W=W_\perp$, simple at $1$, and use the parent $F(t,w^p)$. This keeps the same $K$ and does not require generic simplicity of the power.

<a id="part-disk-division-off-a-finite-space-proof-on-a-disk"></a>

#### (ii) Proof on a disk

Let $\Delta$ be the finite set of interior zeros of $\det D$. Choose a holomorphic universal covering $\phi:\mathbb D\to\mathbb D\setminus\Delta$, using the identity if the set is empty. Existence follows from uniformization, since a nonconstant bounded holomorphic covering excludes the sphere and plane. See Miličić, Notes on Riemann Surfaces, §1.11 [[30]](../references.md#ref-milicic). This map is inner. At a radial limit in the base a terminal segment would lie over an evenly covered disk, hence on one inverse branch with limit in the open covering disk. A radial limit at a removed point is possible only on a null set by boundary uniqueness. Bounded analytic functions have radial limits almost everywhere.

The roots of $P(\phi(s),u)$ can be labeled holomorphically as $\psi_i(s)$ by continuation on the simply connected disk. They are bounded by one by contractivity of $W$. Denote their spectral idempotents by

$$
E_i(s)=
    \frac{\operatorname{adj}(\psi_i(s)I-W(\phi(s)))}
         {P_u(\phi(s),\psi_i(s))}.
$$

 At almost every boundary point they are orthogonal projections with mutually orthogonal ranges, since there $W(\phi)$ is unitary with distinct eigenvalues. The finite list of boundary collision values is again harmless by uniqueness.

For any unit $e\in K_\phi=H^2(s)\ominus\phi H^2(s)$ set

$$
J_e h=e(s)h(\phi(s)).
$$

 On polynomials this is isometric, since the $e\phi^j$ are orthonormal. It extends by density, with the same pointwise formula. Its range reduces every analytic matrix multiplier in $\phi$ continuous on the closed base disk. Indeed it reduces $M_\phi$ by $M_\phi^*e=0$, and constant matrices act on the other factor. Consequently $J_e^* M_{F(\phi,W(\phi))}=L (J_e^*)^{\oplus m}$, by polynomial approximation. We never require $\phi(0)=0$.

Suppose that $h\in H$ satisfies $E_i J_e h\in H^2$ for all $i$. Choose scalar disk columns $g_i$ of norm at most $K+\epsilon$ for $F(\phi,\psi_i)$. Then the vector with $j$-th component

$$
y_j=\sum_i (g_i)_j E_i J_e h
$$

 solves $M_{F(\phi,W(\phi))}y=J_e h$ and satisfies

<a id="equation-disk-division-off-a-finite-space-of-proof-on-a-disk"></a>

$$
\|y\|^2\le(K+\epsilon)^2
                      \sum_i\|E_i J_e h\|^2
                    =(K+\epsilon)^2\|h\|^2 .
\tag{32.7.7}
$$

 Use boundary orthogonality for both steps. Applying $J_e^*$ and letting $\epsilon\downarrow0$ by weak compactness proves [(32.7.6)](#equation-disk-division-off-a-finite-space-of-polynomial-inner-matrices) for this $h$. It suffices to check this on a dense set in any proposed subspace, again by weak compactness. For $h=Dv$ with $v$ a polynomial vector, $E_i D(\phi)=\operatorname{adj}(\psi_i I-W(\phi))$ is bounded analytic. This proves the assertion on $\mathcal R_D$.

<a id="part-disk-division-off-a-finite-space-a-smaller-exceptional-space"></a>

#### (iii) A smaller exceptional space

Use spectral projections $E_i(t)$ on local sheets in the base here. Around any collision $a$, on putting $t=a+x^q$ with $q$ the order of the local permutation of roots, all roots are single-valued holomorphic off zero and bounded near zero, so extend there. The projections are meromorphic in $x$ by their formula. The same holds at boundary collisions by using polynomial continuation in a neighborhood. At such a point they have no pole, since all determinations have norm one along the nearby unit circle. Define

$$
\begin{aligned}
   \rho_a &=\max_i\ \frac{\text{pole order of }E_i
                              \text{ in }x}{q}\qquad(a\in\Delta),\\
   \mathcal R &=\overline{\{h\text{ polynomial vector}:
            E_i(t)h(t)\text{ bounded on all local sheets
                              at every }a\in\Delta\}} .
 \end{aligned}
$$

 A regular function has pole order zero. Equivalence of local parameters under further powers makes these numbers unambiguous. Then

<a id="equation-disk-division-off-a-finite-space-of-a-smaller-exceptional-space"></a>

$$
\mathcal R\supset\mathcal R_D,\qquad
     \mathcal R\supset
             \left(\prod_{a\in\Delta} b_a^{\lceil\rho_a\rceil}\right)H,
             \qquad b_a(t)=\frac{t-a}{1-\bar a t}.
\tag{32.7.8}
$$

 The first inclusion follows from the adjugates, the second by polynomial multiples of $\prod (t-a)^{\lceil\rho_a\rceil}$. The defining polynomials are invariant under $t,W$ by the eigenvalue equations. On them every $E_i(\phi)h(\phi)$ is bounded analytic by the local bounds and compactness elsewhere. Thus [(32.7.7)](#equation-disk-division-off-a-finite-space-of-proof-on-a-disk) proves [(32.7.6)](#equation-disk-division-off-a-finite-space-of-polynomial-inner-matrices) on $\mathcal R$.

One can relax the local condition at **one prescribed** $a\in\Delta$ to pole order at most $\alpha q$ for any $0\le\alpha<1$. Indeed $u=b_a\circ\phi$ is zero-free inner and $u^\alpha$ is defined by a holomorphic logarithm. Choose a unit $f\in K_{u^{1-\alpha}}$. Then $u^\alpha f\in K_u$, and

$$
K_u=(1-\bar a\phi)^{-1}K_\phi .
$$

 To see this, decompose $H^2(s)$ into $\bigoplus_{j\ge0}\phi^j K_\phi$ by successive orthogonal splitting, with zero intersection of the tails by interior evaluation. In that model $u$ acts by $b_a(t)$ on the first factor, whose model space is spanned by $(1-\bar a t)^{-1}$. Normalize $e=(1-\bar a\phi)u^\alpha f$ to a unit vector. The factor $u^\alpha$ removes the allowed growth in [(32.7.7)](#equation-disk-division-off-a-finite-space-of-proof-on-a-disk). Therefore the exponent $\lceil\rho_a\rceil$ at this point in [(32.7.8)](#equation-disk-division-off-a-finite-space-of-a-smaller-exceptional-space) can be reduced to $\lfloor\rho_a\rfloor$, by taking $\alpha$ equal to its fractional part. Write $b_*$ for the resulting product and $n_*=\deg b_*$. This argument allows $n_*=0$. Then the full disk bound $K$ holds.

<a id="part-disk-division-off-a-finite-space-quantitative-consequence-on-actual-rows"></a>

#### (iv) Quantitative consequence on actual rows

For $\delta\le |F|\le1$ as above consider any of these closed invariant spaces $V$. Let $k_V$ be the least norm of a right inverse of $P_{V^\perp}L|_{(V^\perp)^m}$, zero for a zero quotient. Write $k$ for the least norm of a right inverse of $L$. These exist from any individual algebra inverse and orthogonal restriction off the kernel. Then

<a id="equation-disk-division-off-a-finite-space-of-quantitative-consequence-on-actual-rows"></a>

$$
k_V\le k\le k_V+K(1+k_V).
\tag{32.7.9}
$$

 The first bound uses invariance. For the second solve the quotient for $P_{V^\perp}h$ and correct the residual in $V$ by [(32.7.6)](#equation-disk-division-off-a-finite-space-of-polynomial-inner-matrices), using $\|L\|\le1$. The target-by-target bound controls $k$ by taking minimal solutions. In particular $\|P_V x\|\le K\|L^*x\|$ for every $x$, by duality directly from [(32.7.6)](#equation-disk-division-off-a-finite-space-of-polynomial-inner-matrices).

For $n_*>0$, [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) at $P=1,Q=b_*$ gives a bound with an additive correction,

<a id="equation-disk-division-off-a-finite-space-of-quantitative-consequence-on-actual-rows-2"></a>

$$
k\le C_{\epsilon,\gamma}
                  [1+\log(1+n_*)]^\gamma+K(s+\epsilon)
                \quad(s\ge1,\ \gamma>\gamma_0).
\tag{32.7.10}
$$

 Here $s=S_z(m,\delta)$ and $\gamma_0$ is as in [Theorem 8.7.2](delayed-division-and-powers.md#theorem-analytic-weights-for-arbitrary-blaschke-delays). Apply the algebra identity to $h$, with $w$ evaluated at the inner matrix. The residual lies in $b_*H$ with norm at most $(s+\epsilon)\|h\|$ by the unitary boundary calculus. Correct it directly by [(32.7.6)](#equation-disk-division-off-a-finite-space-of-polynomial-inner-matrices). For $s<1$ uniform inversion already holds. These estimates allow arbitrary matrix size with bounded $n_*$. They do not bound $n_*$ on [Proposition 32.7.1](#proposition-full-cost-on-matchings-with-no-nonconstant-power-branch).

<a id="part-disk-division-off-a-finite-space-tests-and-remaining-step"></a>

#### (v) Tests and remaining step

For the cyclic shift with one weight $t$ and $d-1$ weights one, the characteristic polynomial is $u^d-t$. At zero the adjugate is nonzero at the nilpotent matrix, and the derivative denominator on sheets has order $(d-1)/d$ in $t$. Thus $n_*=0$, as is also seen directly by modeling the pair as $s^d,s$. With one weight $t^d$ the denominator has order $d-1$, and $n_*=d-1$. More generally this last order holds for all [(31.1.13)](cyclic-jets-and-extremal-polynomials.md#equation-polynomial-inner-matrices-with-a-prescribed-power-the-class) by cyclicity at zero. No fractional cancellation occurs there.

[Theorem 17.1.1](analytic-disks-and-extensions.md#theorem-separation-of-disk-and-bidisk-costs-without-uniform-upper-bounds) gives rows with bounded costs on every disk and unbounded bidisk costs, with unbounded data norms. By [(31.1.16)](cyclic-jets-and-extremal-polynomials.md#equation-polynomial-inner-matrices-with-a-prescribed-power-exact-limit) or [(32.7.2)](#equation-full-cost-on-matchings-with-no-nonconstant-statements-2) a uniform estimate by a constant times disk costs alone on every vector is impossible even on these matrix classes. After scaling, the gap is lost. This does not preclude a uniform estimate at the required bounded norm and fixed gap.

For [(31.1.13)](cyclic-jets-and-extremal-polynomials.md#equation-polynomial-inner-matrices-with-a-prescribed-power-the-class) the obstruction to arbitrary disk intertwiners is identified in [Lemma 32.7.3](#lemma-disk-comparisons-miss-the-entire-cyclic-jet-space) with the jet half of [Theorem 31.1.2](cyclic-jets-and-extremal-polynomials.md#theorem-an-exact-jet-cost-on-one-cyclic-half-of-a). A uniform lower bound there would require a different argument.

<a id="lemma-disk-comparisons-miss-the-entire-cyclic-jet-space"></a>

### Lemma 32.7.3. Disk comparisons miss the entire cyclic jet space

For [(31.1.13)](cyclic-jets-and-extremal-polynomials.md#equation-polynomial-inner-matrices-with-a-prescribed-power-the-class) the part still to estimate in [Proposition 32.7.2](#proposition-disk-division-off-a-finite-space-of-spectral-collisions) can be reduced to precisely the jet half of [Theorem 31.1.2](cyclic-jets-and-extremal-polynomials.md#theorem-an-exact-jet-cost-on-one-cyclic-half-of-a). All exact disk intertwiners together miss that entire half. The result includes two analytic changes of coordinates on each chain. We also give estimates for a uniform error on the powers.

<a id="part-disk-comparisons-miss-the-entire-cyclic-the-space-and-the-comparisons"></a>

#### (i) The space and the comparisons

Use [(31.1.13)](cyclic-jets-and-extremal-polynomials.md#equation-polynomial-inner-matrices-with-a-prescribed-power-the-class)–[(31.1.15)](cyclic-jets-and-extremal-polynomials.md#equation-polynomial-inner-matrices-with-a-prescribed-power-converse). Fix $p\ge2,\ n=p-1,\ D=\operatorname{diag}(\lambda_i)$ with all $p$-th roots of unity. In the ambient space $\mathcal B=L^2(\mathbb T_t;\mathbb C^p)$, the target of the comparisons is

$$
\mathcal L=\Theta H^2=Y_a\oplus t^n H^2,\qquad
      U=tI,\quad V=tD .
$$

 Here and below the Hardy space in this target has $p$ components. The actions correspond under $\Theta$ to the original $tI,B(t)$. Each $a_i(0)\ne0$. Let $P_i$ denote projection onto ray $i$.

The only elements of $\mathcal L$ supported on one ray belong to $t^n H^2$. Indeed an element of $Y_a$ on ray $i$ has entries given by $a_j(t) f(t,\lambda_j t)$ truncated below $n$. For $j\ne i$, invert the scalar jet $a_j$. In each degree $l<n$ the homogeneous part of $f$ evaluated at $(1,\lambda)$ vanishes at $p-1>l$ points, hence vanishes identically.

A source $\mathcal K$ can be any sum of the following spaces with two commuting contractions $\Phi,\Psi$.

- Use scalar $H^2(s)$ and any two Schur multipliers $\phi(s),\psi(s)$.

- Use any chain $\mathcal L(E_j)$ of [Proposition 32.6.2(i)](#part-uniform-division-in-the-exact-commutant-lifting-a-chain) with $\Phi=\phi(s,T),\ \Psi=\psi(s,T)$ for bidisk algebra contractions $\phi,\psi$. No restriction on changes of subspace is needed.

For a contraction $X:\mathcal K\to\mathcal L$, suppose that for every integer $l\ge1$

<a id="equation-disk-comparisons-miss-the-entire-cyclic-jet-the-space-and-the-comparisons"></a>

$$
\|U^l X-X\Phi^l\|,\quad \|V^l X-X\Psi^l\|\le\epsilon .
\tag{32.7.11}
$$

 When $\epsilon=0$ the closed span of the ranges of **all** such comparisons is precisely $t^n H^2$. Thus the entire remaining obstruction in [(31.1.9)](cyclic-jets-and-extremal-polynomials.md#equation-an-exact-jet-cost-on-one-cyclic-one-generating-vector-suffices) is invisible. In the original coordinates the span is $(t^n\Theta^*)H^2$, with the polynomial extension from [Theorem 31.1.3](cyclic-jets-and-extremal-polynomials.md#theorem-polynomial-inner-matrices-with-a-prescribed-power). This agrees with the space of bounded projected targets in [Proposition 32.7.2(iii)](#part-disk-division-off-a-finite-space-a-smaller-exceptional-space). In fact the local spectral projections are $\Theta^{-1}P_i\Theta$ off zero. For a polynomial $h$ all these projected targets are bounded at zero exactly when each $P_i\Theta h$ belongs to $\Theta H^2$, since $\Theta^{-1}=t^{-n}(t^n\Theta^*)$. By the single-ray observation this is equivalent to $\Theta h\in t^n H^2$. The polynomial multiples of $t^n\Theta^*$ are dense in the asserted span.

<a id="part-disk-comparisons-miss-the-entire-cyclic-passing-to-bilateral-multipliers"></a>

#### (ii) Passing to bilateral multipliers

For each chain use the isometry $\widetilde T$, unitary extension $W_0$ and coisometric projection of [Proposition 32.6.2(i)](#part-uniform-division-in-the-exact-commutant-lifting-a-chain). Precomposing $X$ with this projection lifts the source to the chains of $\widetilde E_j$ without changing the norm of $X^*x$ for any $x$, the range of $X$, or the power error bound. We keep the same notation after this change. These chains are now invariant spaces inside $L^2(s;\widehat E)$ under $s,W_0$. The spectral theorem for the fixed unitary identifies the ambient actions of the two source operators with multiplication by $\phi(s,\lambda),\psi(s,\lambda)$ over Haar in $s$ and the spectral measure of $W_0$ in $\lambda$. Fiber arguments can be made on the scalar spectral measure of each coefficient, or on countable sums of such measures for an individual vector.

There is a contraction $Z:\mathcal K\to\mathcal B$ satisfying

<a id="equation-disk-comparisons-miss-the-entire-cyclic-jet-passing-to-bilateral-multipliers"></a>

$$
U Z=Z\Phi,\qquad V Z=Z\Psi,\qquad
          \|Z-X\|\le2\epsilon .
\tag{32.7.12}
$$

 Take a weak operator cluster point of

$$
\frac1{N^2}\sum_{0\le j,k<N}
                      U^{-j}V^{-k} X\Phi^j\Psi^k .
$$

 Each summand differs from $X$ by at most $2\epsilon$ by [(32.7.11)](#equation-disk-comparisons-miss-the-entire-cyclic-jet-the-space-and-the-comparisons). The two boundary errors in shifting the summation are at most $2/N$ each. We use the bilateral target for the negative powers. No claim that $Z$ maps into $\mathcal L$ is made.

We show that there are mutually orthogonal projections $Q_i$ on the lifted source, commuting with $\Phi,\Psi$, such that

<a id="equation-disk-comparisons-miss-the-entire-cyclic-jet-passing-to-bilateral-multipliers-2"></a>

$$
P_i Z=P_i Z Q_i,\qquad
                Z=\sum_i P_i Z Q_i .
\tag{32.7.13}
$$

 Work first on one summand. For any $g$ there,

$$
\|P_i Zg\|\le\|q_N(\Phi,\Psi)g\|,\qquad
   q_N(x,y)=\frac1N\sum_{k=0}^{N-1}\bar\lambda_i^k x^{N-1-k}y^k ,
$$

 because $P_i Z q_N(\Phi,\Psi)=t^{N-1} P_i Z$. On the closed bidisk $|q_N|\le1$, and its modulus tends pointwise to the indicator of $|x|=1,\ y=\lambda_i x$. This follows from the geometric sum including the equal-root case. Thus $P_i Z$ only sees this set in the ambient measure, by dominated convergence. On a scalar disk, boundary uniqueness forces $\psi=\lambda_i\phi$ identically for a nonzero block. At most one block can survive, and if both functions vanish identically all blocks vanish.

On a chain, define the closed set

$$
A_i=\{\lambda\in\mathbb T:
                      \psi(s,\lambda)=\lambda_i\phi(s,\lambda)
                                           \ \text{for all }s\in\mathbb D\}.
$$

 The relevant set above lies over $A_i$ up to a null set by disk uniqueness in $s$ and Fubini. Either $A_i$ is the full circle or it is Haar null, by uniqueness in $\lambda$ at any fixed interior $s$ where the difference is nonzero as a function. The projection $1_{A_i}(W_0)$ leaves every $\widetilde E_j$ invariant. Here is a direct justification for a closed null set $A_i$. Choose smooth nonnegative functions on the circle equal to $l$ near $A_i$, at most $l$, and supported within distance $1/l$ in open sets of length below $1/l^3$. Let $f_l$ be their analytic lifts with those real parts and with imaginary part zero at zero. These belong to the disk algebra by smoothness. Then $1-\exp(-f_l)$ is bounded by two on the disk, converges to one on $A_i$, and tends to zero at every boundary point off $A_i$ by the Schwarz integral and the shrinking support. The strong limit in the unitary calculus is the desired projection. Each approximant preserves every $\widetilde E_j$ by polynomial approximation.

Subtract earlier $A_j$'s from $A_i$ to obtain disjoint spectral projections, still preserving the chain. On overlaps both functions vanish identically in $s$, so no relevant mass is removed. These give $Q_i$ on this chain. Taking sums over the source proves [(32.7.13)](#equation-disk-comparisons-miss-the-entire-cyclic-jet-passing-to-bilateral-multipliers-2). In particular $D^r Z=Z\sum_i\lambda_i^r Q_i$ for all integers $r$.

For $\epsilon=0$, $Z=X$ takes values in $\mathcal L$, and $P_i X=X Q_i$ has values there supported on one ray. This proves the claimed inclusion. Every ray tail is obtained from a scalar disk $(s,\lambda_i s)$ by $g\mapsto t^n g(t)e_i$, proving equality.

<a id="part-disk-comparisons-miss-the-entire-cyclic-uniform-power-errors"></a>

#### (iii) Uniform power errors

Write $\mathcal H=\mathcal P_{<n}(\mathbb C^p)$, $R=\mathcal H\ominus Y_a$, and let $P_R$ be the corresponding projection. From [(32.7.12)](#equation-disk-comparisons-miss-the-entire-cyclic-jet-passing-to-bilateral-multipliers)–[(32.7.13)](#equation-disk-comparisons-miss-the-entire-cyclic-jet-passing-to-bilateral-multipliers-2),

<a id="equation-disk-comparisons-miss-the-entire-cyclic-jet-uniform-power-errors"></a>

$$
\|P_{\mathcal L^\perp}D^r X\|\le4\epsilon,\qquad
          \sum_i\|P_R P_i y\|^2\le16\epsilon^2\|g\|^2,\qquad
                         y=P_{Y_a}Xg .
\tag{32.7.14}
$$

 The second follows by averaging the squared first estimate over $0\le r<p$, using Fourier orthogonality and the invariant tail. In the original source take the isometric lift of $g$. For fixed $a,p$ the left quadratic form on $Y_a$ is positive definite by the single-ray observation.

When $a_i=1$ for all $i$, in degree $l<n$ the allowed subspace is spanned by angular Fourier modes $0,\ldots,l$. Its projection has constant diagonal $(l+1)/p$. Thus [(32.7.14)](#equation-disk-comparisons-miss-the-entire-cyclic-jet-uniform-power-errors) bounds

$$
\sum_{0\le l<n}\left(1-\frac{l+1}p\right)
                              \|y_l\|^2\le16\epsilon^2\|g\|^2 .
$$

 The small factor near the last degree matters. Take the scalar disk $(s,\lambda_i s)$, $Zg=t^{n-1}e_i g(t)$ and $X=P_{\mathcal L}Z$. Then $\|X-Z\|=p^{-1/2}$, and [(32.7.11)](#equation-disk-comparisons-miss-the-entire-cyclic-jet-the-space-and-the-comparisons) holds with $\epsilon=p^{-1/2}$ since every positive shift of the output of $Z$ already lies in the tail. Yet $\|P_{Y_a}X1\|=\sqrt{1-1/p}$.

<a id="part-disk-comparisons-miss-the-entire-cyclic-a-bound-retaining-the-parent"></a>

#### (iv) A bound retaining the parent

Let $F$ satisfy the closed-bidisk hypotheses at length $m$ and gap $\delta$. Use $K=K(m,\delta)$ for a disk inverse bound and $L=F(U,V)|_{\mathcal L^m}$ for the row. For [(32.7.11)](#equation-disk-comparisons-miss-the-entire-cyclic-jet-the-space-and-the-comparisons) one has

<a id="equation-disk-comparisons-miss-the-entire-cyclic-jet-a-bound-retaining-the-parent"></a>

$$
\|X^*x\|\le K\|L^*x\|+
                              2(1+K)\epsilon\|x\|,
                      \qquad x\in\mathcal L .
\tag{32.7.15}
$$

 Indeed take disk columns $b_i$ solving $F(t,\lambda_i t)b_i(t)=1$ with norm at most $K$, allowing slack. For unit $g$ put

$$
h_r=\sum_i b_i(r\Phi) Q_i g,\qquad 0<r<1.
$$

 The lifted source calculus and orthogonality give $\|h_r\|\le K$. On the bilateral target $Z^{\oplus m}h_r$ is the diagonal column with components $b_i(rt)P_i Zg$ by [(32.7.12)](#equation-disk-comparisons-miss-the-entire-cyclic-jet-passing-to-bilateral-multipliers)–[(32.7.13)](#equation-disk-comparisons-miss-the-entire-cyclic-jet-passing-to-bilateral-multipliers-2). Applying $F(U,V)$ gives $Zg$ in the limit by dominated convergence. Replacing $Z$ by $X$ on the input column costs at most $2K\epsilon$, since the ambient row is contractive, and replacing $Zg$ by $Xg$ costs at most $2\epsilon$. Pair with $x$ and take the supremum to obtain [(32.7.15)](#equation-disk-comparisons-miss-the-entire-cyclic-jet-a-bound-retaining-the-parent). On $Y_a$, $L^*$ acts by the adjoint of [(31.1.9)](cyclic-jets-and-extremal-polynomials.md#equation-an-exact-jet-cost-on-one-cyclic-one-generating-vector-suffices).

This result requires control of all positive powers in [(32.7.11)](#equation-disk-comparisons-miss-the-entire-cyclic-jet-the-space-and-the-comparisons). A bound on the generators alone allows linear growth with the exponent. The example in [Lemma 32.7.3(iii)](#part-disk-comparisons-miss-the-entire-cyclic-uniform-power-errors) gives a large overlap with one high jet, without asserting this for a low vector of the actual row. One possibility is to describe positive contraction matrices on the finite jets which capture individual low vectors by the ray estimates, and to examine the exceptional directions using the full parent gap.

---

[Previous · Cyclic jets and extremal polynomials](cyclic-jets-and-extremal-polynomials.md) | [Next · Size and rank in finite tests](size-and-rank-in-finite-tests.md)
