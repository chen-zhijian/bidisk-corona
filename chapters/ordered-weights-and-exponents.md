# Chapter 26. Ordered weights and exponents

[The bidisk corona problem](../README.md) · Volume V. Frequency geometry and ordered tests

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/fourier-geometry.html#chapter-ordered-weights-and-exponents) · [PDF](../books/fourier-geometry.pdf#page=431) · [LaTeX](../books/fourier-geometry.tex) · [Bibliography](../references.md)

Ordered interpolation assigns an analytic weight to each of many possible cut positions. The absolute sum, or more generally an $\ell^p$ expression, governs the growth of the resulting estimate. We give the exponent for the delayed problem in terms of the slice coefficient and compute a first variation for the separate problem with independent inputs.

- [§26.1 Tilts, ordered laws and exponents](#section-tilts-ordered-laws-and-exponents)
- [§26.2 Interpolation on retained children](#section-interpolation-on-retained-children)
- [§26.3 Scalar mixed tests and lexicographic order](#section-scalar-mixed-tests-and-lexicographic-order)
- [§26.4 Positive real parts and reweighting](#section-positive-real-parts-and-reweighting)
- [§26.5 Entropy duality and the first variation](#section-entropy-duality-and-the-first-variation)
- [§26.6 Growing trees and positive assignments](#section-growing-trees-and-positive-assignments)

<a id="section-tilts-ordered-laws-and-exponents"></a>

## 26.1. Tilts, ordered laws and exponents

For $s\ge1$, [Proposition 26.1.4](#proposition-exponential-weights-at-many-ordered-cuts) permits every exponent strictly above $1-(2/\pi)\arcsin(1/s)$ in the stated delayed estimate. At $s=1$ this supplies arbitrarily small positive powers. The constant may depend on that power. Setting it equal to zero would change the assertion.

<a id="proposition-simultaneous-tilts-and-operator-bounds-on-frequency-bands"></a>

### Proposition 26.1.1. Simultaneous tilts and operator bounds on frequency bands (conditional)

The hypothesis throughout is the **pointwise** version of [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). It is available under failure at the original gap and length by [(40.1.57)](harmonic-metrics-and-kernel-projections.md#equation-joint-tests-for-a-row-and-its-a-strictly-positive-testing-density-for). In particular one may take a strictly positive polynomial density, with no uniform bound on its reciprocal. The algebraic statements hold for arbitrary torus probabilities.

Let $\delta\le|F|\le1$ on the closed bidisk, $A$ its algebra, $\mu$ a probability, and

<a id="equation-simultaneous-tilts-and-operator-bounds-on-frequency"></a>

$$
\int(F-E)Y\,d\mu=0\quad(Y\in A^m),\qquad |E|\le\epsilon
                         \quad\mu\text{-a.e.}
\tag{26.1.1}
$$

 Write $H=\overline A^{L^2(\mu)}$ and $P$ for its projection in the full $L^2$. For any algebra inner $D$ let $E_D$ be orthogonal projection onto $DH$ in this same full space. Write $C h=\bar h$ and $J=PC|_H$, a symmetric antilinear Hankel contraction with $J1=1$. By multiplication of two second norm approximants, [(26.1.1)](#equation-simultaneous-tilts-and-operator-bounds-on-frequency) holds on products of two members of $H$ (one column). Consequently

<a id="equation-simultaneous-tilts-and-operator-bounds-on-frequency-2"></a>

$$
\|M_F^* J\|=\|J M_F\|\le\epsilon .
\tag{26.1.2}
$$

 The equality is by symmetry and taking adjoints. Multiplications on $H$ have their Hardy-space adjoints here.

<a id="part-simultaneous-tilts-and-operator-bounds-on-a-simultaneous-separation-at-one-scale"></a>

#### (i) A simultaneous separation at one scale

Assume $S_z(m,\delta)\le1$. Use $D=D_1(z)^n D_2(w)^l$ where each $D_i$ is any disk automorphism, exponents are nonnegative and $n+l>0$. Fix an integer $k\ge2$. For every small $\eta>0$, one can take

<a id="equation-simultaneous-tilts-and-operator-bounds-on-frequency-a-simultaneous-separation-at-one-scale"></a>

$$
q\in D^k A,\quad {\rm dist}(q,[0,1])\le\eta,\quad
        D(1-q)=FG,\quad\|G\|_\infty\le K_{\eta,k}.
\tag{26.1.3}
$$

 The budget is independent of exponents, automorphisms, data and weights. Indeed [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with exponents $n,(k+1)n$, in automorphism coordinates, and the near-real polynomial [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) give the individual coordinate estimate as in [(5.5.3)](dual-tests-and-two-coordinate-trace-costs.md#equation-overlap-with-positive-moment-laws-monomials-and-a-common-separator-2). Use the product of the two filters and $1-q_1q_2=(1-q_1)+q_1(1-q_2)$, choosing smaller tolerances. The absent factor gives $q_i=1$.

Choose $\eta\to0$ so slowly with $\epsilon\to0$ that $a=\eta+\epsilon K_{\eta,k}\to0$. The following bounds also hold at fixed choices with their indicated errors. For **every** nonnegative continuous weight $u$ on the torus with $Du\in A$, normalize $d\nu=u\,d\mu/\int u\,d\mu$ when the denominator is nonzero. The set $B=\{\Re q>1/2\}$ works simultaneously for all of them, with

<a id="equation-simultaneous-tilts-and-operator-bounds-on-frequency-a-simultaneous-separation-at-one-scale-2"></a>

$$
\begin{aligned}
  \int |q-\mathbf1_B|\,d\nu &\le C a,\\
  \sup_{\|Y\|_\infty\le1}\left|\int_B FY\,d\nu\right|
       +\sup_{\|h\|_\infty\le1}
                  \left|\int_{B^c} D^2 h\,d\nu\right|&\le C a .
 \end{aligned}
\tag{26.1.4}
$$

 The tests are algebra columns and scalars respectively. In the second term one may use any exponent at least two. There is no lower bound on $\int u\,d\mu$.

Indeed $q(1-q)u=FG(q/D^2)(Du)$. Using [(26.1.1)](#equation-simultaneous-tilts-and-operator-bounds-on-frequency) gives $|\int q(1-q)d\nu|\le(1+\eta)\epsilon K_{\eta,k}$. For $t$ the closest point of $[0,1]$ to $q$, $\min(t,1-t)\le2t(1-t)$, giving the first line. Use $qu\in A$ for the first test in the second line and $D^2(1-q)u=FG(Du)$ for the other. The same argument gives

<a id="equation-simultaneous-tilts-and-operator-bounds-on-frequency-a-simultaneous-separation-at-one-scale-3"></a>

$$
\sup_{\|h\|_\infty\le1}\left|\int D^j h\,d\nu\right|
                        =\nu(B)+O(a),\qquad 2\le j\le k.
\tag{26.1.5}
$$

 For the lower bound use $h=q/(D^j(1+\eta))$. The low part can be changed by $O(\sqrt a)$ in variation to a positive measure of the same mass annihilating $D^2 A$, by [(5.5.1)](dual-tests-and-two-coordinate-trace-costs.md#equation-overlap-with-positive-moment-laws-positive-correction-of-approximate-moments). Formula [(26.1.4)](#equation-simultaneous-tilts-and-operator-bounds-on-frequency-a-simultaneous-separation-at-one-scale-2) permits arbitrary finite sums of such experiments, with errors weighted by the masses and **no** additional factor counting the weights. Examples include all nonnegative trigonometric polynomials of rectangular degrees $n,l$ for $D=z^n w^l$.

<a id="part-simultaneous-tilts-and-operator-bounds-on-both-centers-including-rare-pairs"></a>

#### (ii) Both centers, including rare pairs

With $D=\beta_b(z)\beta_c(w)$ and $\beta_b(z)=(z-b)/(1-\bar b z)$, one can improve the last ideal in [(26.1.4)](#equation-simultaneous-tilts-and-operator-bounds-on-frequency-a-simultaneous-separation-at-one-scale-2) to $DA$. In fact in [(26.1.3)](#equation-simultaneous-tilts-and-operator-bounds-on-frequency-a-simultaneous-separation-at-one-scale) one can take $1-q=FG$ without the leading $D$, using the original slice filters at $b,c$ with small slack, the same near-real polynomial, and multiplying the two residuals. It suffices that $q\in DA$. Use $qu$ for the indicator test and $Du$ for the low moment. In particular for every pair of centers take $u=P_b(z)P_c(w)$, since $\beta_b P_b=(1-|b|^2)z/(1-\bar b z)^2$. This gives [(26.1.4)](#equation-simultaneous-tilts-and-operator-bounds-on-frequency-a-simultaneous-separation-at-one-scale-2) for the **normalized** two-center law at each pair, without Haar marginals or averaging over the centers. The low moment now concerns the union of the slices. It need not give each of the two slice moments separately. In this case [(26.1.5)](#equation-simultaneous-tilts-and-operator-bounds-on-frequency-a-simultaneous-separation-at-one-scale-3) holds for $j=1$. One center may be omitted.

<a id="part-simultaneous-tilts-and-operator-bounds-on-operator-version-for-an-entire-subspace"></a>

#### (iii) Operator version for an entire subspace

For every $h\in D\overline H$, without assuming analyticity of $h$, and for $2\le j\le k$,

<a id="equation-simultaneous-tilts-and-operator-bounds-on-frequency-operator-version-for-an-entire-subspace"></a>

$$
\boxed{\quad
        \|E_{D^j}h-qPh\|\le (4\eta+\epsilon K_{\eta,k})\|h\|,
 \qquad \|M_F^*E_{D^j}h\|\le C(a+\epsilon)\|h\| .
       \quad}
\tag{26.1.6}
$$

 Indeed $D\bar h\in H$. For $f\in H$,

$$
\langle (1-\bar q)h,D^j f\rangle^{\,\ast}
     =\int (1-q)\bar h D^j f\,d\mu
     =\int FG D^{j-2}(D\bar h)f\,d\mu .
$$

 The star denotes scalar conjugation, inner products being linear in the first input. This costs at most $\epsilon K_{\eta,k}\|h\|\|f\|$, by [(26.1.1)](#equation-simultaneous-tilts-and-operator-bounds-on-frequency). Replace $\bar q$ by $q$ at cost $2\eta\|h\|$, and use $E_{D^j}qPh=qPh$ and $P\bar q(I-P)=0$ to get the first estimate. For the second, $P(qh)-qPh$ costs at most $2\eta\|h\|$. Pair $qh$ with $F Y$ using the same replacement of $\bar q$ by $q$ and use $q\bar h=(q/D)(D\bar h)\in H$ in [(26.1.1)](#equation-simultaneous-tilts-and-operator-bounds-on-frequency). In particular the estimates apply to **all** vectors $Ch$, $h\in H$, and all algebra polynomials in the indicated box for plain powers.

The projected band bound applies at once to every vector in that subspace. For $0<n$ and $D=z^n$, for example,

<a id="equation-simultaneous-tilts-and-operator-bounds-on-frequency-operator-version-for-an-entire-subspace-2"></a>

$$
\|(E_{z^{2n}}-E_{z^{kn}})|_{z^n\overline H}\|
                       \le 8\eta+2\epsilon K_{\eta,k}.
\tag{26.1.7}
$$

 Equivalently the band $[n,(k-1)n)$ on the output of $J$ has that same bound, by removing $z^n$ in the full space. For $D=z$ the lowest band, at index zero, also has norm $o(1)$ on $J$: use a near-real $q\in zA$ with $1-q=FG$ and the proof of [(26.1.6)](#equation-simultaneous-tilts-and-operator-bounds-on-frequency-operator-version-for-an-entire-subspace) on $\overline H$ starting at $j=1$, or use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) on $Jh$ and [(26.1.2)](#equation-simultaneous-tilts-and-operator-bounds-on-frequency-2). Exchange coordinates freely. These estimates are in operator norm on the whole input space at each scale.

<a id="part-simultaneous-tilts-and-operator-bounds-on-a-quantitative-constraint-on-the-number-of-scales"></a>

#### (iv) A quantitative constraint on the number of scales

Use the $z$ isometry and write $T=M_z^*$ on $H$. For any $n\ge0,\ k>n$, [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) and [(26.1.2)](#equation-simultaneous-tilts-and-operator-bounds-on-frequency-2) imply, for $\|h\|\le1$, without assuming $s=S_z\le1$,

<a id="equation-simultaneous-tilts-and-operator-bounds-on-frequency-a-quantitative-constraint-on-the-number"></a>

$$
\|T^n Jh\|\le(s+\eta)\|T^k Jh\|
           +\epsilon C_\eta (1+\log(1+k/(n+1)))^\gamma .
\tag{26.1.8}
$$

 This is the adjoint of the multiplier identity $z^n=FG+z^kR$. Thus for $s\le1$, with $P_I$ denoting the projection onto Wold indices in $I$, the quantity

$$
\Delta=\max\left(\|P_{\{0\}}J\|,
                       \sup_{n\ge1}\|P_{[n,2n)}J\|\right)
$$

 tends to zero, also by this shorter proof. In general $\limsup\Delta\le\sqrt{1-s^{-2}}$ when $s\ge1$. The low index bound can also be made linear in $\eta+\epsilon K_{\eta,2}$ at the non-strict endpoint, by the last argument of [Proposition 26.1.1(iii)](#part-simultaneous-tilts-and-operator-bounds-on-operator-version-for-an-entire-subspace), allowing an increase of that budget to cover the initial filter.

The following is the symmetric conjugation case of [(24.1.33)](ordered-paths-and-singular-tests.md#equation-dispersion-on-arbitrary-lists-of-frequency-bands-a-cut-identity-and-a-logarithmic)–[(24.1.34)](ordered-paths-and-singular-tests.md#equation-dispersion-on-arbitrary-lists-of-frequency-bands-a-cut-identity-and-a-logarithmic-2). The estimates in [Proposition 39.1.1](localization-and-domination.md#proposition-a-norming-hankel-operator-and-simultaneous-cuts) use a different operator between two spaces. The main extra information here is [(26.1.4)](#equation-simultaneous-tilts-and-operator-bounds-on-frequency-a-simultaneous-separation-at-one-scale-2) at every normalized tilt, [(26.1.6)](#equation-simultaneous-tilts-and-operator-bounds-on-frequency-operator-version-for-an-entire-subspace) and use of the actual conjugation on the same physical space. For positive trigonometric polynomial density of degree at most $d$ in $z$, and $L=1+\lceil\log_2(d+1)\rceil$,

<a id="equation-simultaneous-tilts-and-operator-bounds-on-frequency-a-quantitative-constraint-on-the-number-2"></a>

$$
1\le (1+\lceil\log_2 L\rceil)\Delta .
\tag{26.1.9}
$$

 Indeed $JH$ has zero coefficients above $d$, by testing $\int fg\,d\mu$ with $g\in z^{d+1}H$. Its transpose has the same property, and the first $L$ dyadic bands starting with the singleton 0 cover this range. For every cut $n\ge1$,

$$
\|P_{[0,n)}J E_{z^n}\|=\|P_{[n,2n)}J\|\le\Delta
$$

 by $J M_z^n=T^n J$ and the isometry of $M_z$. The transpose has equal norm. Pad the list with empty bands to the next power of two. Split it into halves, then quarters, and continue. The two directions of each off-diagonal pair have orthogonal domains and ranges. Thus all the contributions at one depth together form a direct sum of compressions of such cuts, of norm at most $\Delta$. The final diagonal blocks together cost at most $\Delta$. Sum and use $J1=1$. This proves [(26.1.9)](#equation-simultaneous-tilts-and-operator-bounds-on-frequency-a-quantitative-constraint-on-the-number-2) even without a failure hypothesis. Alternatively the low diagonal block and the norm of any final tail may be kept separately for laws without a degree bound.

This is a logarithmic loss in the number of octaves, not a bound independent of the number of octaves. It does not exclude a failure sequence whose degrees grow sufficiently rapidly. One can ask whether the fact that $J$ comes from multiplication in a single scalar algebra, along with its compatibility with $F$, can remove the loss.

<a id="proposition-sharpness-of-the-hankel-band-loss-and-a-scalar-test"></a>

### Proposition 26.1.2. Sharpness of the Hankel band loss and a scalar test

This tests the operator estimates of [Proposition 26.1.1](#proposition-simultaneous-tilts-and-operator-bounds-on-frequency-bands). Neither example below supplies a failing corona row.

<a id="part-sharpness-of-the-hankel-band-loss-a-sharp-operator-example"></a>

#### (i) A sharp operator example

This is the symmetric version of [(39.1.6)](localization-and-domination.md#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-matrix-hankel-obstruction) and [(24.1.34)](ordered-paths-and-singular-tests.md#equation-dispersion-on-arbitrary-lists-of-frequency-bands-a-cut-identity-and-a-logarithmic-2), here with powers of four and a realization by scalar conjugation on a shift-invariant subspace containing the constants.

For any integer $L\ge3$, let $B$ be the real symmetric matrix with $B_{ij}=|i-j|^{-1}$ off the diagonal, zero on it. Write $\alpha=\|B\|$, $M=B/\alpha$. By testing the normalized constant vector and bounding the row sums,

$$
2\sum_{h=1}^{L-1}h^{-1}-2(L-1)/L
                     \le\alpha\le 2\sum_{h=1}^{L-1}h^{-1}.
$$

 There is a positive unit vector $v$ with $Mv=v$, by taking absolute values in the real Rayleigh quotient and using the positive off-diagonal entries. Put $a_i=4^i,\ D(z)=\operatorname{diag}(z^{a_i}),\ X=Dv$. On $H^2(\mathbb C^L)$ with shift $S$ take the antilinear map

$$
J h=P_+\big[D M D\,\bar h\big].
$$

 Then $JS=S^*J,\ JX=X,\ \|J\|=1,\ \|X(\zeta)\|=1$ on the circle. It is symmetric, and every index above $2a_L$ has zero output. Nevertheless

<a id="equation-sharpness-of-the-hankel-band-loss-and-a-sharp-operator-example"></a>

$$
\boxed{\quad
 \max\left(\|P_{\{0\}}J\|,
              \sup_{n\ge1}\|P_{[n,2n)}J\|\right)\le 6/\alpha .
                        \quad}
\tag{26.1.10}
$$

 In particular [(26.1.9)](#equation-simultaneous-tilts-and-operator-bounds-on-frequency-a-quantitative-constraint-on-the-number-2) has the sharp order in this operator class, since the number of octaves is comparable to $L$.

Indeed the input slots $(j,a_j+r)$, over $j$ with $a_j+r\ge0$, map into the output slots $(i,a_i-r)$, $a_i-r\ge0$, by the corresponding submatrix of $M$ and conjugation. These are mutually orthogonal decompositions on both sides as the integer $r$ varies. The singleton 0 selects at most one row, whose unscaled norm is at most two by $\sum_{k\ge1}1/k^2\le2$. For output in $[n,2n)$, if $r\ge-n/2$ the interval $[n+r,2n+r)$ has endpoint ratio at most three, so again at most one row. If $r<-n/2$, all input slots satisfy $a_j\ge |r|$ and all output slots satisfy $a_i<3|r|$. There is at most one output row with $a_i\ge |r|$. The remaining rectangle has $i$ strictly to the left of the entire input index set. Its unscaled norm is at most four by the Schur test on $(1+s+t)^{-1}$ for $s,t\ge0$ with weights $(1+t)^{-1/2}$. Indeed sum $t\le s$ using denominator $1+s$ and $t>s$ by integration of the power $3/2$. This proves [(26.1.10)](#equation-sharpness-of-the-hankel-band-loss-and-a-sharp-operator-example).

Even the squared norm profile of $X$ is radial, with total rise one and each weight $v_i^2\le4/\alpha^2$. The example uses a contractive symmetric matrix symbol. It can also be realized by scalar conjugation on a subspace of a probability space. Diagonalize $M=O\operatorname{diag} (\lambda_i)O^t$, taking $v$ for the first column of $O$. Choose $2(L-1)$ real mean-zero orthonormal random variables $r_i,s_i$, $i\ge2$, for example independent uniform signs. Take $\chi_1=1$ and

$$
\chi_i=\sqrt{(1+\lambda_i)/2}\,r_i+
                       \mathrm i\sqrt{(1-\lambda_i)/2}\,s_i,
       \qquad \psi=O\chi .
$$

 Thus $\mathbb E\psi\psi^*=I,\ \mathbb E\psi\psi^t=M$ and $v^t\psi=1$. Embed the Hardy space isometrically by $h\mapsto\sum_i\zeta^{-a_i}\psi_i h_i(\zeta)$ in the product of Haar measure and this probability space. The image contains the constant $1$, the image of $X$, and the compression of scalar conjugation is exactly $J$ by the bilinear pairing. The construction does not give the analytic closure of a bidisk algebra or a second commuting shift with the required parent calculus.

<a id="part-sharpness-of-the-hankel-band-loss-exclusion-of-a-previous-scalar-example"></a>

#### (ii) Exclusion of a previous scalar example

By contrast, the probabilities in [Proposition 18.6.4](selection-composition-and-retractions.md#proposition-scalar-filters-without-a-common-parent-row) satisfy all of [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2) with separate scalar errors, but their operators $J=PC$ obey

<a id="equation-sharpness-of-the-hankel-band-loss-and-exclusion-of-a-previous-scalar-example"></a>

$$
\liminf \sup_{k\ge1}\|P_{[k,2k)}J\|
                                \ \ge\sqrt{19/64}.
\tag{26.1.11}
$$

 Here use the $z$ shift. Thus they cannot support [(26.1.1)](#equation-simultaneous-tilts-and-operator-bounds-on-frequency) with $\epsilon\to0$ and $S_z\le1$ at the given fixed gap and length. This tests a distinction between an operator norm and an estimate on the constant vector.

Use $n,L=n^{12},R=n^2,p_j,x,f_L,c_L$ from that argument, $u_j=(f_L(p_j)-1)/c_L$. The isometry to ordinary product Hardy space is multiplication by $x$, invertible on the closed bidisk. For each $j$ the algebra element $h_j=u_j/x$ has weighted norm one. Uniformly in $j$,

<a id="equation-sharpness-of-the-hankel-band-loss-and-exclusion-of-a-previous-scalar-example-2"></a>

$$
\|Jh_j-h_j\|_{L^2(\mu)}=o(1).
\tag{26.1.12}
$$

 In fact $x$ is a positive scalar times $u_j+Z_j$, where $Z_j=(1+n)/c_L+\sum_{i\ne j}u_i$. On $A_j=\{|1-p_j|\le R/L\}$,

$$
|(x/\bar x)\bar u_j-u_j|\le 2|Z_j|,\qquad
               \int_{A_j}|Z_j|^2dm_2=O(n^2 R/L)=o(1).
$$

 For the last estimate use Cauchy–Schwarz and that each pair $(p_i,p_j)$ for $i\ne j$ has independent Haar coordinates, by the distinct integer slopes and Fourier testing. On the complement use the bound $2|u_j|$ and [(18.6.25)](selection-composition-and-retractions.md#equation-scalar-filters-without-a-common-parent-row-a-regular-density-with-widely-separated). Projecting to the analytic space gives [(26.1.12)](#equation-sharpness-of-the-hankel-band-loss-and-exclusion-of-a-previous-scalar-example-2).

The squared norm of the $z$ band of $h_j$ with $k=\lceil L N_j/4\rceil$ is the squared norm of the same band of $u_j$ in the unweighted space. It tends to

$$
\frac{\int_{1/4}^{1/2}(1-t)^2dt}
              {\int_0^1(1-t)^2dt}=19/64 .
$$

 This follows from the explicit coefficients and Riemann sums, including any rounding of the endpoints. Together with [(26.1.12)](#equation-sharpness-of-the-hankel-band-loss-and-exclusion-of-a-previous-scalar-example-2) it proves [(26.1.11)](#equation-sharpness-of-the-hankel-band-loss-and-exclusion-of-a-previous-scalar-example).

A [finite diagnostic](../computations/hankel-bands.py) checks every integer band start and every cut at $L=3,4$, using the direct summands indexed by $r$. The largest band norms were approximately $0.838728,0.680810$, and the off-diagonal cut norms agreed with their corresponding band norms. The matrix estimates were also checked up through $L=512$. These checks do not replace the estimates for arbitrary lengths.

<a id="proposition-an-explicit-exponent-for-delayed-division-and-a-cost-of"></a>

### Proposition 26.1.3. An explicit exponent for delayed division and a cost of dominating ordered laws

We compute the optimal two scalar coefficients for the binary recursion of [(11.1.17)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-combining-the-lifts)–[(11.1.18)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-combining-the-lifts-2) when the coefficients need not add to one. Their logarithms give an obstruction to common domination of the separated laws of [Proposition 5.4.1](dual-tests-and-two-coordinate-trace-costs.md#proposition-an-equivalent-mixed-test-on-interior-circles-with-uniform-angular), even after replacing each law by any probability with approximately the same analytic moments. The obstruction holds for unbounded grid sizes with no rate relative to the errors.

<a id="part-an-explicit-exponent-for-delayed-division-binary-coefficients"></a>

#### (i) Binary coefficients

Use $s=S_z(m,\delta)$, $A=A(\mathbb D^2)$, fixed $m,\delta$, $0<\delta<1$, and $\delta\le |F|\le1$ on the closed bidisk. The case $s<1$ gives uniform inversion by scalar correction. In the remaining cases put

$$
R(s)=1+\sqrt{1-s^{-2}},\qquad
                  \gamma(s)=\log_2 R(s),\quad s\ge1.
$$

 For $S>1$ write $\tau=1/S,\ d=\sqrt{1-\tau^2},\ b=\tau/(1+d)$, so that $b\tau=1-d$. Define on the closed disk of radius $S$, using $y=x/S$,

<a id="equation-an-explicit-exponent-for-delayed-division-and-binary-coefficients"></a>

$$
h_0(x)=\left(\frac{1-\tau y}{1-b y}\right)^2,\qquad
         h_1(x)=\left(\frac{d}{1-b y}\right)^2 .
\tag{26.1.13}
$$

 They are analytic and zero-free on a neighborhood of this disk, $h_0(0)=h_1(1)=1$, and

<a id="equation-an-explicit-exponent-for-delayed-division-and-binary-coefficients-2"></a>

$$
|h_0(x)|+|h_1(x)|\le R(S).
\tag{26.1.14}
$$

 Indeed on $|y|=1$ the sum is $(2-2\tau\Re y)/|1-b y|^2=1+d$. Use subharmonicity or test against all constant scalar phases.

This bound is optimal for that disk and those two normalizations. On the unit circle write $p_0=1,\ p_1=P_\tau$ for the Poisson densities relative to normalized Haar. The moduli in [(26.1.13)](#equation-an-explicit-exponent-for-delayed-division-and-binary-coefficients) are $R(S)p_j/(p_0+p_1)$. Their logarithms have integral zero against the respective $p_j$, by harmonicity. For any competing pair $f_j$ analytic in the disk and continuous up to its circle, the integrals of $\log|f_j(Sy)|$ against the same measures are nonnegative by the submean inequality (use a decreasing regularization if needed). Pointwise

$$
\frac{\sum_j p_j\log(|f_j|/|h_j|)}{p_0+p_1}
              \le \log\frac{|f_0|+|f_1|}{R(S)} .
$$

 Integrate with weight $(p_0+p_1)/2$. This proves optimality for these two coefficients, without a claim for division or larger branching.

<a id="part-an-explicit-exponent-for-delayed-division-delayed-division"></a>

#### (ii) Delayed division

For every $\gamma>\gamma(s)$ and $\epsilon>0$, uniformly for integers $D>n\ge0$,

<a id="equation-an-explicit-exponent-for-delayed-division-and-delayed-division"></a>

$$
\begin{aligned}
     z^n&=FG+z^D H,\qquad \|H\|_\infty\le s+\epsilon,\\
     \|G\|_\infty&\le C_{m,\delta,\epsilon,\gamma}
                   (1+\log(1+D/(n+1)))^\gamma .
 \end{aligned}
\tag{26.1.15}
$$

 In fact one may use $\gamma=\gamma(S)$ for any $s<S\le s+\epsilon$. This uses [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) **only at bounded ratios**.

For each $a\ge1$ take $P_a=z^a H_a,\ z^a(1-P_a)=F G_a$ with $\|H_a\|\le S$ and uniformly bounded $G_a$, from [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) at $a,2a$. Put $P_0=H_0=1,\ G_0=0$. For $i\ge j$ the cost of $P_i(1-P_j)$ as a parent product is bounded by the norm of $z^{i-j}H_i G_j$. For $a<c\le2(a+1)$ the cost of $P_a-P_c$ is also bounded. Use $z^a=FX+z^cY$ from [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), so $P_a(1-P_c)=F H_a(X(1-P_c)+YG_c)$, then subtract $P_c(1-P_a)$.

For $a<b'<c$ and lifts $J_{a b'},J_{b' c}$ of the two differences use

$$
h_0(P_{b'})J_{a b'}+h_1(P_{b'})J_{b' c}.
$$

 The discrepancy from lifting $P_a-P_c$ is the sum of $(1-h_0(P_{b'}))(P_a-P_{b'})$ and $(1-h_1(P_{b'}))(P_{b'}-P_c)$. Factor out $P_{b'}$ in the first coefficient and $1-P_{b'}$ in the second, leaving bounded analytic factors by [(26.1.13)](#equation-an-explicit-exponent-for-delayed-division-and-binary-coefficients). The products with the respective differences are differences of the bounded-cost terms already proved. Thus one step costs at most $R(S)$ times the larger child cost plus a fixed constant. No identity $h_0+h_1=1$ is needed.

Balance the chain $n,2n,4n,\ldots,D$, starting at $0,1$ for $n=0$ and stopping at $D$ without overshoot. For $l$ intervals the height is at most $\lceil\log_2 l\rceil$. Sum the geometric bound with $R(S)>1$ to obtain a lift $J_{nD}$ of cost at most $C_S l^{\gamma(S)}$. Finish with $G=G_n+z^n J_{nD}, H=z^n H_D$, and use $l\le C(1+\log(1+D/(n+1)))$. Constants may diverge as $S\downarrow s$. In particular [(26.1.15)](#equation-an-explicit-exponent-for-delayed-division-and-delayed-division) at $s=1$ recovers all strictly positive exponents.

<a id="part-an-explicit-exponent-for-delayed-division-the-information-in-the-ordered-laws"></a>

#### (iii) The information in the ordered laws

Use $k=2^h,\ h\ge1$, with $k$ probability laws $\sigma_i$ on the closed bidisk. Suppose there are $P_j\in A$, $\|P_j\|\le S$, one for each cut $1\le j<k$, such that, for $\ell=0$ when $i\le j$ and $\ell=1$ when $i>j$,

<a id="equation-an-explicit-exponent-for-delayed-division-and-the-information-in-the-ordered-laws"></a>

$$
\left|\int \log |h_\ell(P_j)|\,d\sigma_i\right|\le u .
\tag{26.1.16}
$$

 This is an analytic moment test since [(26.1.13)](#equation-an-explicit-exponent-for-delayed-division-and-binary-coefficients) has bounded analytic logarithms for fixed $S$. Use the complete balanced binary tree with leaves $1,\ldots,k$. For each leaf form

$$
W_i=\prod_{\text{cuts }j\text{ on its path}}
                            \frac{h_\ell(P_j)}{R(S)}
$$

 with the corresponding directions. Then

<a id="equation-an-explicit-exponent-for-delayed-division-and-the-information-in-the-ordered-laws-2"></a>

$$
\sum_i|W_i|\le1,\qquad
      \int\log |W_i|\,d\sigma_i\ge-h(\log R(S)+u).
\tag{26.1.17}
$$

 Only the integrals of the separate logarithms are needed.

For any common probability $\omega$, if $\int |J|\,d\sigma_i\le D\int |J|\,d\omega$ for every $J\in A$ and every $i$, then

<a id="equation-an-explicit-exponent-for-delayed-division-and-the-information-in-the-ordered-laws-3"></a>

$$
D\ge \sum_i\int|W_i|\,d\sigma_i
            \ge k^{\,1-\gamma(S)-u/\log 2}.
\tag{26.1.18}
$$

 Only the specified $k$ test functions are needed. This includes domination as measures. For squared norms the same assertion holds for the constant on the **integrals of squares**, by using analytic square roots of these products. Such roots exist by the explicit formulas.

Let $I$ be the uniform index and $X$ the sample conditionally drawn from $\sigma_I$. Write $\bar\sigma=k^{-1}\sum_i\sigma_i$ and $\pi_i=d\sigma_i/(k\,d\bar\sigma)$. With natural logarithms the mutual information satisfies

<a id="equation-an-explicit-exponent-for-delayed-division-and-the-information-in-the-ordered-laws-4"></a>

$$
\int\sum_i\pi_i\log(k\pi_i)\,d\bar\sigma
         \ge (1-\gamma(S)-u/\log 2)\log k .
\tag{26.1.19}
$$

 Indeed $\sum_i\pi_i\log(\pi_i/|W_i|)\ge0$ by concavity of the logarithm and $\sum|W_i|\le1$, using zero contributions for $\pi_i=0$. Integrate and apply [(26.1.17)](#equation-an-explicit-exponent-for-delayed-division-and-the-information-in-the-ordered-laws-2). If both coordinate marginals are constant across labels, neither coordinate separately carries information about $I$. This applies to Haar angular marginals on the torus, not to the variable radii of [(5.4.2)](dual-tests-and-two-coordinate-trace-costs.md#equation-an-equivalent-mixed-test-on-interior-circles-the-tests-2).

<a id="part-an-explicit-exponent-for-delayed-division-shifted-laws-and-their-replacements"></a>

#### (iv) Shifted laws and their replacements

Use probabilities $\nu_i=\rho_i\,dm_2$ with trigonometric polynomial densities of degrees at most $D_i$ in both coordinates, with positive integers $D_i<L_{i+1}\le D_{i+1}$. Suppose

<a id="equation-an-explicit-exponent-for-delayed-division-and-shifted-laws-and-their-replacements"></a>

$$
\left|\int z^{-L_i} F J\,d\nu_i\right|
                      \le e\|J\|_\infty\quad(J\in A^m).
\tag{26.1.20}
$$

 These conditions follow from [(5.4.5)](dual-tests-and-two-coordinate-trace-costs.md#equation-an-equivalent-mixed-test-on-interior-circles-a-short-version-of-the-shifted) with $e=\lambda+\text{slack}$ and need no Haar marginal assumption. For each cut put $n_j=D_j+1$, and use $P_j=z^{n_j}H_{n_j}$ from [Proposition 26.1.3(ii)](#part-an-explicit-exponent-for-delayed-division-delayed-division) (indexed here by the cut). For $i\le j$, the mean of any analytic function of $P_j$ regular on a neighborhood of $|x|\le S$ is its constant value at zero by the delay and the degree. For $i>j$ we have

$$
\left|\int (1-P_j) J\,d\nu_i\right|
                  \le C_S e\|J\|_\infty\quad(J\in A)
$$

 by [(26.1.20)](#equation-an-explicit-exponent-for-delayed-division-and-shifted-laws-and-their-replacements) and $n_j\le L_i$. The analytic logarithm of $h_1$ chosen to vanish at one has bounded quotient by $1-x$. Hence [(26.1.16)](#equation-an-explicit-exponent-for-delayed-division-and-the-information-in-the-ordered-laws) holds with $u=C_S e$. Constants here also depend on $m,\delta$.

Any probability replacement of each law with error at most $\xi$ on the algebra unit ball retains [(26.1.16)](#equation-an-explicit-exponent-for-delayed-division-and-the-information-in-the-ordered-laws) with $u=C_S(e+\xi)$. This includes the interior law at radius $\exp(-\theta/D_i)$ in both coordinates with the same angular density, at $\xi\le C\theta(1+|\log\theta|)$ for $0<\theta<1$. Move the two Poisson convolutions to $\rho_i$ as in [(5.4.7)](dual-tests-and-two-coordinate-trace-costs.md#equation-an-equivalent-mixed-test-on-interior-circles-radial-truncation-2). The estimate is independent of all degrees of the analytic tests and of $k$.

Thus for any $\beta<1-\gamma(s)$ and sufficiently small $e,\xi$ fixed before the number of cells, every such common domination costs at least $k^\beta$. First choose $S>s$ sufficiently close, then the two errors. Under hypothetical failure and $s\le1$ this permits every $\beta<1$. Mixture domination always costs at most $k$. For a non-dyadic list apply the estimate to its first $2^{\lfloor\log_2 k\rfloor}$ members with the resulting fixed factor. On a grid of two independent ordered **indices** as in [(24.4.42)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements)–[(24.4.43)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-conditional-statements-2), take the products of the two systems of $W_i$ with their corresponding parameters, giving the sum of the two logarithmic lower bounds. The common domination cost then has the corresponding product lower bound. No independence of the physical coordinates is required.

This obstructs one way to sum the analytic coefficients of [Proposition 5.4.2](dual-tests-and-two-coordinate-trace-costs.md#proposition-mixed-inverses-on-arbitrarily-placed-radial-bands) against different cells. It does not estimate the smaller class of correlations with $F$ itself. A separate issue is whether using several cuts at the same recursion step improves the binary exponent. The optimality in [Proposition 26.1.3(i)](#part-an-explicit-exponent-for-delayed-division-binary-coefficients) does not give a lower bound on the exponent for the parent problem.

<a id="proposition-exponential-weights-at-many-ordered-cuts"></a>

### Proposition 26.1.4. Exponential weights at many ordered cuts

This combines the ordered averaging in [(5.4.33)](dual-tests-and-two-coordinate-trace-costs.md#equation-analytic-weights-for-many-radial-bands-a-simultaneous-split-into-many-children) and the logarithmic tests in [Proposition 26.1.3](#proposition-an-explicit-exponent-for-delayed-division-and-a-cost-of). A strip map followed by exponentiation yields explicit exponents for delayed division, the radial-band test and a comparison with one probability. We include a proof of the discrete exponential estimate.

<a id="part-exponential-weights-at-many-ordered-cuts-results"></a>

#### (i) Results

Use $A=A(\mathbb D^2)$, $\delta\le |F|\le1$ on the closed bidisk with fixed $m,\delta$, Euclidean norms and $s=S_z(m,\delta)$. Put

$$
a(S)=\frac{2}{\pi}\arcsin(1/S)\quad(S\ge1).
$$

 Assume $s\ge1$ since $s<1$ gives uniform inversion by scalar correction. Then the following hold.

- For every $\epsilon>0,\ \gamma>1-a(s)$, and integers $D>n\ge0$,

  <a id="equation-exponential-weights-at-many-ordered-cuts-results"></a>

  $$
  z^n=FG+z^D H,\quad \|H\|_\infty\le s+\epsilon,\quad
    \|G\|_\infty\le C_{\epsilon,\gamma}
          (1+\log(1+D/(n+1)))^\gamma .
  \tag{26.1.21}
  $$

   The improvement over the binary exponent of [Proposition 26.1.3](#proposition-an-explicit-exponent-for-delayed-division-and-a-cost-of) is strict for $1<s<\infty$. Indeed for $x=\arcsin(1/s)$, $\log_2(1+\cos x)$ is strictly concave on $[0,\pi/2]$ with endpoint values $1,0$.

- For every $\gamma>1-a(s)/2$, every probability $\nu$ on the union of $k$ first-coordinate bands of [Proposition 5.4.2](dual-tests-and-two-coordinate-trace-costs.md#proposition-mixed-inverses-on-arbitrarily-placed-radial-bands) times the whole closed disk satisfies

  <a id="equation-exponential-weights-at-many-ordered-cuts-results-2"></a>

  $$
  \sup_{H,b}\left|\int F H(z,w)\overline{b(z)}\,d\nu\right|
                            \ge c_\gamma (2k)^{-\gamma}.
  \tag{26.1.22}
  $$

   Use a disk algebra column $b$ and an algebra matrix $H$ with $m$ output rows, both contractions, of arbitrary compatible finite sizes. In particular this holds for any $k$ first radii and no restriction on the second variable.

- For every $\beta<a(s)$ the common domination cost of [(26.1.18)](#equation-an-explicit-exponent-for-delayed-division-and-the-information-in-the-ordered-laws-3) for the separated measures in [(26.1.20)](#equation-an-explicit-exponent-for-delayed-division-and-shifted-laws-and-their-replacements), including replacements of small analytic moment error, is at least $c_\beta k^\beta$ when the two errors are sufficiently small depending only on $m,\delta,\beta$. The mutual information of [(26.1.19)](#equation-an-explicit-exponent-for-delayed-division-and-the-information-in-the-ordered-laws-4) is at least $\beta\log k-O_\beta(1)$.

All fixed constants can depend on $m,\delta$. No uniformity as the exponent approaches the stated endpoint is used.

<a id="part-exponential-weights-at-many-ordered-cuts-the-discrete-exponential-estimate"></a>

#### (ii) The discrete exponential estimate

For $N\ge2$ take real $u_i\in[-1,1]$, $0\le i\le N$, extended constantly on the two sides. For $1\le j\le N$ put

$$
L_j=\sum_{\ell=1}^N\frac{u_{j-\ell}-u_{j+\ell-1}}{\ell}.
$$

 For every $0<\lambda<1/2$,

<a id="equation-exponential-weights-at-many-ordered-cuts-the-discrete-exponential-estimate"></a>

$$
\sum_{j=1}^N e^{\lambda L_j}\le C_\lambda N.
\tag{26.1.23}
$$

 Let $u(t)=u_i$ on the intervals $[i-1/2,i+1/2)$ with $1-N\le i\le 2N-1$, and zero elsewhere. In the upper half-plane form

$$
V(z)=\int_{\mathbb R}\frac{u(t)}{z-t}\,dt .
$$

 Then $|\Im V|\le\pi$, so $U=\Re\exp(\lambda V)$ is positive harmonic with $U\ge\cos(\pi\lambda)e^{\lambda\Re V}$. At $iN$ on the imaginary axis, $|V|\le3$ by the support length. The Poisson integral of the boundary values of $U$ there is at most $U(iN)$, by mapping this point to zero and applying Fatou to circle means. The boundary limits exist except at the finitely many endpoints by the explicit integral on each interval. The Poisson density is at least $c/N$ on $[0,N]$.

On $[j-9/10,j-3/4]$ the boundary real part of $V$ equals $L_j+O(1)$ uniformly. Indeed integrate in principal value. The two terms with $\ell=1$ are bounded since the distances to both endpoints of the interval containing the point are at least $1/4$. For $\ell\ge2$ the integrals over the two unit intervals have coefficients $1/\ell+O(\ell^{-2})$ and $-1/\ell+O(\ell^{-2})$, respectively. All other retained intervals have distances of order at least $N$ for a total bounded contribution. Integration over these $N$ disjoint subintervals gives [(26.1.23)](#equation-exponential-weights-at-many-ordered-cuts-the-discrete-exponential-estimate). Taking $u_i=1$ before a fixed cut and $-1$ after it gives $L_j=2\sum_{\ell\le N}1/\ell$ at that cut, so no fixed $\lambda>1/2$ works.

<a id="part-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights"></a>

#### (iii) Normalization and analytic weights

Choose $s<S_0<S$. For $|x|\le S_0$ put

$$
r=\frac{1/S}{1+\sqrt{1-S^{-2}}},\qquad
  f(x)=\frac4\pi\arctan\left(\frac{x/S-r}{1-r x/S}\right).
$$

 Use the branch at zero of arctangent, analytic on the unit disk, with real part between $-\pi/4$ and $\pi/4$ by its logarithmic formula. Thus $|\Re f|\le1$. As $2r/(1+r^2)=1/S$, $f(0)=-a(S),\ f(1)=a(S)$.

For a list of complex numbers $p_0,\ldots,p_N$ in this closed disk extend it by its endpoints and set

<a id="equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights"></a>

$$
\begin{aligned}
    A_N&=\sum_{\ell=1}^N 1/\ell,\\
    Z_j&=\sum_{\ell=1}^N
            \frac{f(p_{j-\ell})-f(p_{j+\ell-1})}{\ell},\\
    h_j&=\exp\big(\lambda(Z_j-2a(S)A_N)\big).
 \end{aligned}
\tag{26.1.24}
$$

 These functions are holomorphic on a neighborhood of the closed polydisk. At the ordered vertex with $p_i=1$ for $i<j$, $p_i=0$ otherwise, $h_j=1$. With $1\le p<\infty,\ 0<\lambda<1/(2p)$, apply [(26.1.23)](#equation-exponential-weights-at-many-ordered-cuts-the-discrete-exponential-estimate) to $u_i=\Re f(p_i)$ to obtain

<a id="equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights-2"></a>

$$
\left(\sum_j |h_j|^p\right)^{1/p}
                   \le C_{p,\lambda} N^{1/p-2\lambda a(S)} .
\tag{26.1.25}
$$

 In particular the first norm is bounded by $P=C_{p,\lambda} N^{1-2\lambda a(S)}$, with $C_{p,\lambda}\ge1$.

Suppose now that $p_i\in A$ have norms at most $S_0$ and that

$$
p_b(1-p_a)=F W_{ab},\quad \|W_{ab}\|\le B
                                     \quad (0\le a\le b\le N).
$$

 Then

<a id="equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights-3"></a>

$$
p_0-p_N=\sum_{j=1}^N h_j (p_{j-1}-p_j)+F W,
                 \qquad \|W\|\le C_{N,S_0,S,\lambda} B .
\tag{26.1.26}
$$

 In fact telescope $1-h_j$ from the indicated ordered vertex to the actual tuple, factoring out $1-p_i$ for $i<j$ and $p_i$ for $i\ge j$. All divided differences have fixed bounds by integration of the first derivatives. The products of these factors with $p_{j-1}-p_j$ are differences of two of the given parent products, including diagonal products. Sum these lifts. Only fixed $N$ is needed for [(26.1.26)](#equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights-3).

<a id="part-exponential-weights-at-many-ordered-cuts-recursion-for-the-two-division-estimates"></a>

#### (iv) Recursion for the two division estimates

For a longer ordered list with $l$ differences and the same bounds for every ordered pair, pad by repeats of the last value up to $N^v,\ v=\lceil\log_N l\rceil$. At each node apply [(26.1.26)](#equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights-3) to the endpoints of the $N$ equal subintervals. Multiplying path weights, the sum of their moduli at depth $j$ is at most $P^j$ pointwise, and their $p$-norm at most $(P N^{-1+1/p})^j$, by induction using [(26.1.25)](#equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights-2). With

$$
\sigma=\log_N P<1
$$

 upon taking $N$ large, the original difference of endpoints is therefore

<a id="equation-exponential-weights-at-many-ordered-cuts-recursion-for-the-two-division-estimates"></a>

$$
\sum_{i=1}^l g_i(p_{i-1}-p_i)+F W,\qquad
  \|W\|\le C B l^\sigma,\quad
  \sum_i |g_i|\le C l^\sigma,\quad
  \left(\sum_i |g_i|^p\right)^{1/p}\le C l^{\sigma-1+1/p}.
\tag{26.1.27}
$$

 Sum the geometric series of first-norm bounds for the internal corrections. The last estimate uses $P N^{-1+1/p}\ge1$. The constant may now depend on fixed $N$.

For [(26.1.21)](#equation-exponential-weights-at-many-ordered-cuts-results), use $p=1$. First choose $s<S_0<S$ with $S_0<s+\epsilon$, then $\lambda<1/2$ sufficiently close to $1/2$, then fixed $N$ sufficiently large to have $\sigma<\min(1,\gamma)$. Use the doubling chain of [Proposition 26.1.3(ii)](#part-an-explicit-exponent-for-delayed-division-delayed-division) with its masks of bound $S_0$ and with all ordered products and adjacent differences lifted at fixed cost. Applying [(26.1.27)](#equation-exponential-weights-at-many-ordered-cuts-recursion-for-the-two-division-estimates) and lifting the leaf differences gives cost $O(l^\sigma)$. The terminal coefficient is unchanged as in that section. This proves [(26.1.21)](#equation-exponential-weights-at-many-ordered-cuts-results).

For [(26.1.22)](#equation-exponential-weights-at-many-ordered-cuts-results-2), take $p=2$, choosing $S,\lambda,N$ successively with $\lambda<1/4$ and $\sigma<\min(1,\gamma)$. Here we detail the use of [Proposition 5.4.4(ii)](dual-tests-and-two-coordinate-trace-costs.md#part-analytic-weights-for-many-radial-bands-ordered-cuts-and-a-bounded-analytic-correction)–[Proposition 5.4.4(iv)](dual-tests-and-two-coordinate-trace-costs.md#part-analytic-weights-for-many-radial-bands-recursion-and-the-two-ends-of-each-band) with the sharper mask bound. For $1\ge t_1\ge\cdots\ge t_k>0$ use the union of $t_i/2\le1-|z|\le2t_i$. Set $n_j=\lceil c/t_j\rceil$ with $0<c<1/4$, $n_0=0$. For integer $B_0\ge1$ take from [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), at $D=(B_0+1)n_j$ and at $D=B_0$ when $j=0$,

$$
z^{n_j}(1-q_j)=F J_j,\qquad
   q_j\in z^{B_0\max(1,n_j)}A,\quad
   \|q_j\|\le S_0,\quad \|J_j\|\le C\log(2+B_0).
$$

 Division by $z^{n_j}$ is only on the delayed residual. Put $q_{k+1}=0$. For $a\le b\le k$, the product $q_b(1-q_a)$ has lift $W_{ab}=(q_b/z^{n_a})J_a$ by the delay, of cost at most $C\log(2+B_0)$ by the torus norm. Use zero for $b=k+1$. Apply [(26.1.27)](#equation-exponential-weights-at-many-ordered-cuts-recursion-for-the-two-division-estimates) to these cuts and use $1=q_0+FJ_0$. Write

$$
1=FU+\sum_{j\le k,\ j\ge1}g_j q_{j-1}(1-q_j)+g_{k+1}q_k ,
$$

 where $U$ includes $J_0$, the lift in [(26.1.27)](#equation-exponential-weights-at-many-ordered-cuts-recursion-for-the-two-division-estimates) and $-\sum_{j=1}^k g_j W_{j-1,j}$.

Use $G=U+\sum_{j=1}^k\bar z^{n_j}V_j$, $V_j=g_j q_{j-1}J_j$. Then

$$
\|U\|_\infty+\sqrt{k}\sup_{z,w}
            \left(\sum_j|V_j|^2\right)^{1/2}
                       \le C(2k)^\sigma\log(2+B_0).
$$

 The residual has the same sum of products plus the last term, each of the first $k$ products now multiplied by $1-|z|^{2n_j}$. For $y=1-|z|$ in band $i$, if $y>c$ all the masks have modulus at most $S_0 e^{-B_0 c}$. Otherwise $1-|z|^{2n_j}\le 6c$ when $j\le i$, and for $j>i$ including the last term $|q_{j-1}|\le S_0 e^{-B_0 c/2}$ since $y n_{j-1}\ge c/2$. Thus the error is at most $C(2k)^\sigma(c+e^{-B_0 c/2})$. Take $c=c_0/(2k)$ with $c_0$ sufficiently small and $B_0=\lceil 2c^{-1}\log(1/c)\rceil$ to give error below $1/2$. The disk column $(1,(z^{n_j}/\sqrt k)_j)$ has norm at most $\sqrt2$. Use the matrix with columns $U,\sqrt{k} V_j$ and normalize both factors. Absorb $\log(2+B_0)=O(\log(2k))$ in the excess exponent. This proves [(26.1.22)](#equation-exponential-weights-at-many-ordered-cuts-results-2).

<a id="part-exponential-weights-at-many-ordered-cuts-many-cuts-directly-for-the-moment-laws"></a>

#### (v) Many cuts directly for the moment laws

Take the $k$ shifted probability laws of [Proposition 26.1.3(iv)](#part-an-explicit-exponent-for-delayed-division-shifted-laws-and-their-replacements) and their probability replacements $\sigma_j$ with error at most $\xi$ on the algebra unit ball. At each cut $1\le i<k$ use $p_i$ equal to the delayed mask there, of norm at most $S_0$. Put $p_0=1,p_k=0$. For each $j$ the mean of $f(p_i)$ against $\sigma_j$ differs from $f(1)$ if $i<j$, or $f(0)$ if $i\ge j$, by at most $C_{S_0,S}(e+\xi)$. This follows from the same bounded quotient of $f(x)-f(1)$ by $1-x$ and the degree test for early cells in [Proposition 26.1.3](#proposition-an-explicit-exponent-for-delayed-division-and-a-cost-of). Here $e$ is the error in [(26.1.20)](#equation-an-explicit-exponent-for-delayed-division-and-shifted-laws-and-their-replacements).

Apply [(26.1.24)](#equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights)–[(26.1.25)](#equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights-2) directly at $N=k,\ p=1$, with $\lambda<1/2$. Write $Y_j=h_j/(C_{1,\lambda} k^{1-2\lambda a(S)})$. Then $\sum|Y_j|\le1$, and

$$
\int\log |Y_j|\,d\sigma_j
       \ge -(1-2\lambda a(S))\log k-\log C_{1,\lambda}
                                -C_{S_0,S}(e+\xi) A_k .
$$

 Unlike the lifting argument, this requires no bound on divided differences of the whole list of weights. Jensen and [(26.1.18)](#equation-an-explicit-exponent-for-delayed-division-and-the-information-in-the-ordered-laws-3)–[(26.1.19)](#equation-an-explicit-exponent-for-delayed-division-and-the-information-in-the-ordered-laws-4) with $Y_j$ in place of $W_j$ give the stated bounds, using $A_k\le1+\log k$. Choose the two disk radii and $\lambda$ first, then the errors, before $k$.

The calculation uses the sharp exponential threshold for the displayed linear sum. Analytic weights on the full polydisk could be more effective, and the actual masks satisfy additional relations through the same parent. No optimality of these exponents for arbitrary such weights or parents is established. Even at $s=1$ the constants in [(26.1.21)](#equation-exponential-weights-at-many-ordered-cuts-results) may depend on every fixed positive exponent. The step from positive exponents to a bounded cost remains unproved.

<a id="proposition-a-sharp-power-under-two-variable-restrictions-of-the-ordered"></a>

### Proposition 26.1.5. A sharp power under two-variable restrictions of the ordered weights

The power of [(26.1.25)](#equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights-2) is sharp when each weight, restricted to **two repeated values at its own cut**, is a product of two one-variable functions. Arbitrary interactions among variables on either side are allowed. The same sharp exponent holds with an additional rational factor of average degree $o(\log k)$ in the two repeated values, even if that factor vanishes identically on the diagonal. More generally there is an obstruction involving the growth of a holomorphic factor, allowing zeros. We give a necessary condition on almost all the weights for any strict improvement in exponent. This does not prove sharpness for unrestricted holomorphic weights.

<a id="part-a-sharp-power-under-two-variable-problem-and-bounds"></a>

#### (i) Problem and bounds

Write $\mathbb D$ for the open unit disk. Take $k\ge2,\ 0<r<1,\ 1\le p<\infty$, and a holomorphic vector $f=(f_j)_{j=1}^k$ on $\mathbb D^{k-1}$ with

$$
s_i^j=\begin{cases}1&i<j,\\-1&i\ge j,\end{cases}
 \qquad f_j(r s^j)=1,\qquad
 M=\sup_x\left(\sum_j |f_j(x)|^p\right)^{1/p}<\infty .
$$

 Let

$$
\alpha(t)=\frac4\pi\arctan t,\qquad b=1-\alpha(r),\qquad
 g_j(u,v)=f_j(\underbrace{u,\ldots,u}_{j-1},
                       \underbrace{v,\ldots,v}_{k-j}).
$$

 Only the $g_j$ enter the additional hypotheses. Suppose that

<a id="equation-a-sharp-power-under-two-variable-restrictions-problem-and-bounds"></a>

$$
g_j(u,v)=A_j(u) B_j(v) P_j(u,v) Q_j(u,v) ,
\tag{26.1.28}
$$

 where all factors are holomorphic on their open disk or bidisk, nonzero at the designated input $(r,-r)$, and

- $P_j$ is a ratio of two polynomials with denominator zero-free in the bidisk. Write $d_j$ for the sum of their degrees in the two variables, counting degrees separately for each polynomial and variable.

- $Q_j$ is bounded. Write $e_j=\log(\|Q_j\|_\infty/|Q_j(r,-r)|)$.

All other values may be zero. Absent factors are taken equal to one. Put $d=k^{-1}\sum d_j,\ e=k^{-1}\sum e_j$. Every vector admits [(26.1.28)](#equation-a-sharp-power-under-two-variable-restrictions-problem-and-bounds) by taking $Q_j=g_j$, but this need not give small $e$. Then

<a id="equation-a-sharp-power-under-two-variable-restrictions-problem-and-bounds-2"></a>

$$
\begin{aligned}
 d=e=0&\quad\Longrightarrow\quad M\ge k^{b/p},\\
 d+e=o(\log k)&\quad\Longrightarrow\quad M\ge k^{b/p-o(1)} .
 \end{aligned}
\tag{26.1.29}
$$

 When $e=0$ and $d$ is bounded, the second conclusion has a loss at most a power of $\log k$, made explicit below.

These bounds extend the product case of [Proposition 26.1.6(i)](#part-sharp-exponents-for-products-and-hilbert-independent-factors-and-a-common-part). For example a weight can be a product of arbitrary holomorphic functions of the entire prefix and the entire suffix, times a polynomial in all the variables, plus any holomorphic term vanishing on the two-value restriction. If the polynomial has total degree $D_j$, it contributes at most $2D_j$ to $d_j$. Even a nonzero polynomial of unrestricted degree that becomes constant under the restriction has zero degree cost there.

For comparison, $M\le C_{p,r,\epsilon} k^{b/p+\epsilon}$ is attainable for each $\epsilon>0$ already with $P_j=Q_j=1$. Indeed apply [(26.1.23)](#equation-exponential-weights-at-many-ordered-cuts-the-discrete-exponential-estimate) to the real parts of the coordinate functions $(4/\pi)\arctan x_i$, extending by constant endpoint values $\alpha(r)$ and $-\alpha(r)$ at indices $0,k$ and beyond. Exponentiate the analytic sum as in [(26.1.24)](#equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights), subtracting $2\alpha(r)\sum_{\ell=1}^k1/\ell$ before multiplying by $\lambda<1/(2p)$. At the designated vertex the exponent is zero. Taking $\lambda$ sufficiently close to $1/(2p)$ proves the assertion. The model with coordinates $0,1$ on disks of radius $S>1$ is equivalent by the common disk change

$$
x\longmapsto \frac{x/S-r}{1-r x/S},\qquad
         \frac{2r}{1+r^2}=\frac1S .
$$

 It takes the coordinates to $-r,r$, and $\alpha(r)=2\arcsin(1/S)/\pi$. One-variable factors and suprema are preserved. A rational degree bound is preserved up to an absolute factor by clearing the two linear denominators.

<a id="part-a-sharp-power-under-two-variable-evaluation-near-a-common-input"></a>

#### (ii) Evaluation near a common input

We use the random restriction argument of [(5.4.18)](dual-tests-and-two-coordinate-trace-costs.md#equation-a-power-loss-for-analytic-filters-of-an-estimate-on-the-ordered-vertices-2), now for all $p$. For $0<a<1$ and $m_0=\lceil\log_2 k\rceil$,

<a id="equation-a-sharp-power-under-two-variable-restrictions-evaluation-near-a-common-input"></a>

$$
\left(\sum_j |f_j(a s^j)|^p\right)^{1/p}
         \le M\left(1+\frac{2^{1/p}a}{1-a}\right)^{m_0}.
\tag{26.1.30}
$$

 The interpolation conditions are unnecessary in [(26.1.30)](#equation-a-sharp-power-under-two-variable-restrictions-evaluation-near-a-common-input). Pad the vector with zeros and add unused input variables up to $2^{m_0}$ leaves. For each leaf $j$ in the balanced tree, decompose the split indices along its path. At a node take the split of the node and all the splits in the child away from $j$. On these indices $s^j$ has one sign. Use as inputs on this set that sign times $v_l$, where $l$ is the depth of the choice, starting from $1$ at the root. Write $c_{j,\nu}$ for the coefficients in the expansion of this restricted $f_j$ in $v$.

For a fixed multiindex $\nu$ with support $S$, retain both children except at depths in $S$, where each visited node keeps one uniformly random child. Use an independent disk variable at **each** one-child node, signed for its retained side and assigned to its split and all splits of the discarded side. All these assignments are disjoint. Fill the other coordinates with zeros. For every surviving leaf, setting all variables off its path to zero recovers its own restriction with the inactive $v_l$'s zero. Thus $c_{j,\nu}$ is one coefficient for this component in the joint substitution. Integrate over common polytori of radius increasing to one. The absolute $p$-th power of a coefficient times the corresponding radial weight is bounded by the mean of the $p$-th power of the component by Jensen. Summing over surviving leaves gives a bound $M^p$ in the limit. Survival probability is $2^{-|S|}$, so

$$
\sum_j |c_{j,\nu}|^p\le 2^{|S|} M^p.
$$

 Sum the norm bounds times $a^{|\nu|}$ over all multiindices to obtain [(26.1.30)](#equation-a-sharp-power-under-two-variable-restrictions-evaluation-near-a-common-input).

Consequently if $|T|=R<1,\ |u-T|,|v-T|\le h$ and $0<h<(1-R)/3$, put $a=h/(1-R-h)$. Then

<a id="equation-a-sharp-power-under-two-variable-restrictions-evaluation-near-a-common-input-2"></a>

$$
\left(\sum_j |g_j(u,v)|^p\right)^{1/p}\le M\exp J,\qquad
 J=m_0\log\left(1+\frac{2^{1/p}a}{1-a}\right).
\tag{26.1.31}
$$

 Indeed precompose every coordinate with $x\mapsto(u+v)/2+(u-v)x/(2a)$, of disk norm at most $R+h+h/a=1$. It takes $a,-a$ to $u,v$. Constant maps here have value in the open disk.

<a id="part-a-sharp-power-under-two-variable-a-coupling-with-two-perturbed-values"></a>

#### (iii) A coupling with two perturbed values

Fix $r<R<1$. On the circle of radius $R$, the harmonic measures at $r,-r$ have densities $P_{r/R},P_{-r/R}$ in angular variables with normalized Haar. Their pointwise minimum has integral

$$
b_R=1-\alpha(r/R).
$$

 Indeed the first density is larger on the right semicircle, where its mass is $1/2+(2/\pi)\arctan(r/R)$ by the substitution $\tan(\theta/2)$. The other density has complementary mass there. Couple $U,V$ with these marginals by drawing the common value $T$ from the normalized minimum with probability $b_R$. With the remaining probability take independent draws from the normalized remainders. Add **independent** perturbations to $U,V$, each uniform in area on the disk about zero of radius $h$, where $0<h<(1-R)/3$. Call the results $u,v$.

In the common case [(26.1.31)](#equation-a-sharp-power-under-two-variable-restrictions-evaluation-near-a-common-input-2) and concavity of the logarithm give

$$
\frac1k\sum_j\log |g_j(u,v)|
            \le\log M+J-\frac1p\log k .
$$

 In the other case bound each logarithm by $\log M$. Thus

<a id="equation-a-sharp-power-under-two-variable-restrictions-a-coupling-with-two-perturbed-values"></a>

$$
\frac1k\sum_j\mathbb E\log |g_j(u,v)|
        \le \log M-b_R\left(\frac{\log k}{p}-J\right).
\tag{26.1.32}
$$

 We do not use this coupling as a representing law for mixed holomorphic functions.

For the $A_j,B_j$ in [(26.1.28)](#equation-a-sharp-power-under-two-variable-restrictions-problem-and-bounds), their logarithms in modulus have expectations at least the logarithms at $r,-r$, respectively, by the area submean inequality followed by the one-variable Poisson inequality. A regularization $\log(|A_j|+\epsilon)$ and decreasing limit, and likewise for $B_j$, gives the same conclusion. The logarithms have finite upper bounds on the compact sets used here.

Here is a bound on the cost of $P_j$, uniform in $U,V$. For a complex number $\xi$, the disk average of $\log|u-\xi|$ at fixed $U$ is at least

$$
\log\max(h,|U-\xi|)-1/2 .
$$

 In fact the angular average at radius $s$ is $\log\max(s,|U-\xi|)$, and the radial density is $2s/h^2$. Also

$$
|r-\xi|\le (1+2/h)\max(h,|U-\xi|).
$$

 For a one-variable polynomial of degree at most $d_0$ we therefore lose at most $d_0(\log(1+2/h)+1/2)$ in comparing the mean logarithm with its value at $r$, by factoring into roots. Apply this first in $u$ and then in $v$ at $-r$ to the numerator, using independence conditional on $U,V$. Identically zero slices or zero evaluations at the intermediate step occur at most for finitely many values of $v$, since the final evaluation is nonzero. For a denominator slice all roots lie outside the open disk, so

$$
|u-\xi|\le |r-\xi|(1+2/(1-r))
$$

 and similarly for the other variable. Applying this upper bound in both variables and subtracting gives

<a id="equation-a-sharp-power-under-two-variable-restrictions-a-coupling-with-two-perturbed-values-2"></a>

$$
\mathbb E\log|P_j(u,v)|\ge
      \log|P_j(r,-r)|-d_j\log(C_r/h),
\tag{26.1.33}
$$

 for example with $C_r=10/(1-r)$.

For $Q_j$, the nonnegative function

$$
W(u,v)=\log(\|Q_j\|_\infty/|Q_j(u,v)|)
$$

 is separately superharmonic, allowing infinite values at zeros. Its integral against normalized bidisk area is at most $C'_r e_j$, with $C'_r=((1+r)/(1-r))^4$. Indeed move the origin to $(r,-r)$ by disk automorphisms in the two coordinates and use the two area mean inequalities there. On changing variables back, each inverse derivative has modulus at least $(1-r)/(1+r)$. The argument also follows by first using the nonnegative regularization with numerator and denominator both increased by $\epsilon$ and letting $\epsilon\downarrow0$. The product of the two perturbation densities with respect to normalized area is at most $h^{-4}$. We obtain

<a id="equation-a-sharp-power-under-two-variable-restrictions-a-coupling-with-two-perturbed-values-3"></a>

$$
\mathbb E\log|Q_j(u,v)|\ge
                 \log|Q_j(r,-r)|-C'_r h^{-4}e_j .
\tag{26.1.34}
$$

 No lower bound on the factor away from the designated point is needed.

Combining the four estimates with $g_j(r,-r)=1$ and [(26.1.32)](#equation-a-sharp-power-under-two-variable-restrictions-a-coupling-with-two-perturbed-values) proves the quantitative inequality

<a id="equation-a-sharp-power-under-two-variable-restrictions-a-coupling-with-two-perturbed-values-4"></a>

$$
\boxed{\quad
    \log M\ \ge\
      b_R\left(\frac{\log k}{p}-J\right)
                   -d\log(C_r/h)-C'_r h^{-4}e .\quad}
\tag{26.1.35}
$$

 For $d=e=0$, let $h\downarrow0$ and then $R\uparrow1$ with $k$ fixed. For $d+e=o(\log k)$, first divide by $\log k$ and take the lower limit at fixed $R,h$, then take the same limits. Indeed $m_0/\log k\to1/\log 2$ and $a\to0$ in the $h$-limit. This proves [(26.1.29)](#equation-a-sharp-power-under-two-variable-restrictions-problem-and-bounds-2).

If $e=0$, take $1-R=1/\log k$ and $h=(\log k)^{-2}$ for sufficiently large $k$ depending on $r$. Then $J=O_p(1)$ and $|b_R-b|=O_r(1/\log k)$. Consequently

<a id="equation-a-sharp-power-under-two-variable-restrictions-a-coupling-with-two-perturbed-values-5"></a>

$$
M\ge c_{p,r}\, k^{b/p}
                       \big(C_r(\log k)^2\big)^{-d}.
\tag{26.1.36}
$$

 For growing $d=o(\log k)$, the limiting argument in [(26.1.35)](#equation-a-sharp-power-under-two-variable-restrictions-a-coupling-with-two-perturbed-values-4) can give a better exponent than this particular choice.

<a id="part-a-sharp-power-under-two-variable-a-necessary-condition-for-unrestricted-improvements"></a>

#### (iv) A necessary condition for unrestricted improvements

Fix $0<\epsilon<b/p$. Suppose

<a id="equation-a-sharp-power-under-two-variable-restrictions-a-necessary-condition-for-unrestricted-improvements"></a>

$$
M\le k^{b/p-\epsilon}.
\tag{26.1.37}
$$

 There are constants $c,\rho>0$ and $k_0$ depending only on $r,p,\epsilon$, with the following consequence for every $k\ge k_0$. Take any interval $I=[l,m]$ of leaf indices. Freeze the coordinates $i<l$ at $r$ and those $i\ge m$ at $-r$. Form the two-value restrictions of the remaining coordinates as before, one for each $j\in I$. Then at most $k^{1-\rho}$ indices of $I$ admit **any** factorization [(26.1.28)](#equation-a-sharp-power-under-two-variable-restrictions-problem-and-bounds) of this restricted function with

<a id="equation-a-sharp-power-under-two-variable-restrictions-a-necessary-condition-for-unrestricted-improvements-2"></a>

$$
d_j+e_j\le c\log k .
\tag{26.1.38}
$$

 In particular an improvement in the power requires large interactions at almost all cuts on the full list. The local assertion applies with the same constants to every interval, and is informative when the interval is longer than the allowed exception count.

To see this, fix $R,h$ so that

$$
(b-b_R)/p<\epsilon/5,\qquad
     J<(\epsilon/5)\log k
$$

 for all sufficiently large $k$, choosing $R$ first and using the formula [(26.1.31)](#equation-a-sharp-power-under-two-variable-restrictions-evaluation-near-a-common-input-2). Next choose $\rho/p<\epsilon/5$ and $c>0$ so $c(\log(C_r/h)+C'_r h^{-4})<\epsilon/5$. If more than $k^{1-\rho}$ labels in the interval meet [(26.1.38)](#equation-a-sharp-power-under-two-variable-restrictions-a-necessary-condition-for-unrestricted-improvements-2), apply the proof of [(26.1.35)](#equation-a-sharp-power-under-two-variable-restrictions-a-coupling-with-two-perturbed-values-4) to just that set, of size $q$. The right side has $\log q$ in place of $\log k$ in the first term and averages $d,e$ over that set. The local version of [(26.1.31)](#equation-a-sharp-power-under-two-variable-restrictions-evaluation-near-a-common-input-2) still has the stated upper bound for $J$ because the remaining input vector is shorter and we may retain all coordinates of the interval for that estimate. Its norm is bounded by $M$ by the common freezing. We get

$$
\log M > (b/p-4\epsilon/5)\log k,
$$

 contradicting [(26.1.37)](#equation-a-sharp-power-under-two-variable-restrictions-a-necessary-condition-for-unrestricted-improvements). This proves the assertion.

The restriction to two values is important. A matching estimate for the full ordered model would follow if one could show that the average on the left of [(26.1.32)](#equation-a-sharp-power-under-two-variable-restrictions-a-coupling-with-two-perturbed-values) is at least $-o(\log k)$ for arbitrary candidate improvements, at arbitrarily small fixed perturbations and $R$ close to one. There is an obstacle to treating the functions independently. For example, $((u-v)/(2r))^D$ is normalized at the designated point and its mean logarithm on the perturbed common part is at most $D\log(h/r)$. At degree of order $\log k$ the loss need not be small. One possibility is to exploit the simultaneous bound on $f$ at tuples with more than two values, which the comparison in [Proposition 26.1.5(iii)](#part-a-sharp-power-under-two-variable-a-coupling-with-two-perturbed-values) uses only through [(26.1.31)](#equation-a-sharp-power-under-two-variable-restrictions-evaluation-near-a-common-input-2). Neither unrestricted sharpness nor an improved division estimate for actual parent rows is established here.

<a id="proposition-sharp-exponents-for-products-and-hilbert-space-cuts"></a>

### Proposition 26.1.6. Sharp exponents for products and Hilbert space cuts

We examine

$$
a=\frac2\pi\arcsin(1/S),\qquad b=1-a,\qquad 1<S<\infty .
$$

 The power $b$ of [(26.1.21)](#equation-exponential-weights-at-many-ordered-cuts-results) is sharp for scalar weights that factor across the ordered cuts. A common probability attaining the marginal obstruction cannot extend to all analytic moments. A different result gives the same sharp power for Hilbert space decompositions by **exact** nested projections of norm at most $S$. In that model a normalized inverse moment of order $p$ is uniformly bounded for $p<1/b$, and can diverge for each $p>1/b$, even for a single invertible contraction commuting with the cuts and admitting uniformly bounded lifts of every adjacent difference. At $p=1/b$ we give an obstruction with two operators which commute with the cuts but do not commute with one another. Neither model settles the unrestricted analytic weight problem.

<a id="part-sharp-exponents-for-products-and-hilbert-independent-factors-and-a-common-part"></a>

#### (i) Independent factors and a common part

For $k\ge2$ write $s^j_i=\mathbf1_{i<j}$, $1\le i<k,\ 1\le j\le k$. On the polydisk of radius $S$ suppose

$$
h_j(x)=\prod_{i=1}^{k-1} g_{ji}(x_i),\qquad
          h_j(s^j)=1
$$

 with holomorphic factors. Then for $1\le p<\infty$

<a id="equation-sharp-exponents-for-products-and-hilbert-space-independent-factors-and-a-common-part"></a>

$$
\boxed{\quad\sup_x\left(\sum_j|h_j(x)|^p\right)^{1/p}
                                   \ge k^{b/p}.\quad}
\tag{26.1.39}
$$

 For the converse in exponent, [(26.1.24)](#equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights) is a product of this kind after fixing $p_0=1,p_k=0$ there. In [(26.1.24)](#equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights) use a slightly larger radius than $S$, and then $\lambda$ close enough to $1/(2p)$. This gives the upper bound $C_{\epsilon,S,p} k^{b/p+\epsilon}$ for every $\epsilon>0$.

Here is the lower estimate. Work first on the circle of radius $R$ with $1<R<S$. In angular variables the representing probabilities for $0,1$ have respective densities $p_0=1,\ p_1=P_{1/R}$ relative to normalized Haar. The common density $\min(p_0,p_1)$ has mass $1-a_R$, where $a_R=2\arcsin(1/R)/\pi$. Indeed $p_1>1$ on $|\theta|<\alpha=\arccos(1/R)$. The integral of $p_1-1$ over that arc is $1-2\alpha/\pi$, by integrating the Poisson kernel using the half-angle tangent. Write the two probabilities as

$$
(1-a_R)\mu+a_R \nu_i\qquad(i=0,1)
$$

 by normalizing the common part and the remainders. On the product torus put

$$
\sigma_j=(1-a_R)\mu^{\otimes(k-1)}
                    +a_R\bigotimes_{i=1}^{k-1}\nu_{s^j_i}.
$$

 Each single marginal represents the required value. Hence $\int\log|h_j|\,d\sigma_j\ge0$ by summing the one-variable submean inequalities. The factors do not vanish at their respective evaluation points and the logarithms are integrable by analyticity past this circle and the bounded marginal densities.

Let $M$ denote the supremum in [(26.1.39)](#equation-sharp-exponents-for-products-and-hilbert-space-independent-factors-and-a-common-part), assuming it finite. In the common part Jensen gives $k^{-1}\sum_j\log|h_j|\le\log M-p^{-1}\log k$ pointwise. In the residual parts use $\log |h_j|\le\log M$. Thus $0\le\log M-(1-a_R)p^{-1}\log k$. Increase $R$ to $S$. The same exponent holds if the logarithms have an additive interaction bounded by $o(\log k)$ uniformly, in the sense that multiplying each normalized product by a factor of modulus between $e^{-o(\log k)}$ and $e^{o(\log k)}$ can change the bound only by that factor.

**A check on the dual approach.** For $k\ge3$, no probabilities on this product torus representing **all holomorphic polynomials** at the steps can have a common submeasure of mass $1-a_R$. In fact the marginals of any such representing laws are forced by the positive moments and conjugation. A common submeasure of that mass must have the common density above as each marginal since both cases occur at each index. Thus in the remainder of both laws $j=2,3$, the first coordinate $x_1$ satisfies $\Re x_1>1$ almost surely, by the support of $(p_1-1)_+$ on the radius-$R$ circle. Test the difference of these two laws against

$$
x_2 \exp(L(1-x_1)),\qquad L>0.
$$

 The absolute difference of the evaluations is one by polynomial approximation on the closed polydisk for fixed $L$. On removing the common part, the difference tends to zero by dominated convergence as $L\to\infty$, a contradiction. Even the maximum common mass is strictly smaller by weak compactness for fixed $R,k$, allowing the submeasure as a further variable. This only rules out that particular proof for general weights. The measure $\sigma_j$ in the proof of [(26.1.39)](#equation-sharp-exponents-for-products-and-hilbert-space-independent-factors-and-a-common-part) uses the common part precisely at its maximal marginal mass.

<a id="part-sharp-exponents-for-products-and-hilbert-exact-hilbert-space-cuts"></a>

#### (ii) Exact Hilbert space cuts

On a finite-dimensional Hilbert space $X$ of dimension $n$ let

$$
Q_0=I,\quad Q_k=0,\qquad Q_iQ_j=Q_{\max(i,j)}
                       \quad(0\le i,j\le k),\qquad
                         \max_i\|Q_i\|\le S .
$$

 These are idempotents, possibly oblique. Set $D_j=Q_{j-1}-Q_j$, $E_j=D_j X$, $Y=\bigoplus_j E_j$ with the orthogonal sum norm and $L:Y\to X,\ L(x_j)=\sum_j x_j$. The $D_j$ are mutually annihilating idempotents summing to $I$, so $L^{-1}x=(D_j x)_j$. Write $\|\cdot\|_q$ for the Schatten norm. We prove

<a id="equation-sharp-exponents-for-products-and-hilbert-space-exact-hilbert-space-cuts"></a>

$$
\begin{aligned}
     \|L\|+\|L^{-1}\|&\le C_S k^{b/2},\\
     \|L\|_{2p}^{2p}+\|L^{-1}\|_{2p}^{2p}&\le C_{S,p} n
                          \qquad(1\le p<1/b).
 \end{aligned}
\tag{26.1.40}
$$

 In particular if $R:X^m\to X$ is a row and

$$
R J_j=D_j,\qquad \|J_j\|\le K ,
$$

 there is a right inverse of norm at most $C_S K k^{1-a/2}$ by summing $J_j D_j$ and using Cauchy–Schwarz. With the additional intertwining $R D_j^{\oplus m}=D_j R$, there is one right inverse $G$ with

<a id="equation-sharp-exponents-for-products-and-hilbert-space-exact-hilbert-space-cuts-2"></a>

$$
\boxed{\quad \|G\|\le C_S K k^b,\qquad
             \frac1n\operatorname{tr}(RR^*)^{-p/2}
                      \le\frac1n\|G\|_p^p\le C_{S,p,m} K^p
                      \quad(1\le p<1/b).\quad}
\tag{26.1.41}
$$

 Indeed $G=L^{\oplus m} B L^{-1}$ where $B$ acts separately on $E_j$ by $D_j^{\oplus m}J_j|_{E_j}$ and has norm at most $2S K$. Then $RG=I$. Apply [(26.1.40)](#equation-sharp-exponents-for-products-and-hilbert-space-exact-hilbert-space-cuts) and Schatten Hölder. Equivalently $s_{2i-1}(G)\le\|B\|s_i(L^{\oplus m})s_i(L^{-1})$ follows by removing the first $i-1$ singular directions in each factor and estimating the remaining product, with the removed terms of total rank at most $2i-2$. Sum the powers by Cauchy–Schwarz. Finally $G^*G\ge(RR^*)^{-1}$ by orthogonal projection onto $(\ker R)^\perp$. The trace assertion follows by comparing eigenvalues. Constants in the moment estimates need not be uniform up to $p=1/b$.

<a id="part-sharp-exponents-for-products-and-hilbert-a-fourier-estimate-at-the-exact-power"></a>

#### (iii) A Fourier estimate at the exact power

Write $d=\sqrt{1-S^{-2}}=\cos(\pi a/2)$. At each split the earlier and later spans have angle bound

<a id="equation-sharp-exponents-for-products-and-hilbert-space-a-fourier-estimate-at-the-exact"></a>

$$
|\langle u,v\rangle|\le d\,\|u\|\|v\|
              \quad(u\in\textstyle\sum_{j\le i} E_j,\
                    v\in\textstyle\sum_{j>i} E_j).
\tag{26.1.42}
$$

 Indeed $\|v\|\le S\|v+cu\|$ for all complex $c$, so minimize in $c$. Conversely the same angle bound gives the indicated norm bound for projection onto either span along the other one. Zero spans cause no issue.

For arbitrary $x_j\in E_j$ put $P(t)=\sum_{j=1}^k e^{ijt} x_j$. Use

$$
r=1-1/k,\qquad U(t)=(1-r e^{it})^{-a/2}
                        =\sum_{l\ge0}c_l e^{ilt}
$$

 with real coefficients. The coefficient at index $i$ in $UP$ comes from $j\le i$, and that in $e^{-it}\bar U P$ comes from $j>i$. Thus [(26.1.42)](#equation-sharp-exponents-for-products-and-hilbert-space-a-fourier-estimate-at-the-exact) and Parseval give, in probability normalization,

<a id="equation-sharp-exponents-for-products-and-hilbert-space-a-fourier-estimate-at-the-exact-2"></a>

$$
\int |U|^2\big(\cos(t+2\arg U)-d\big)\|P(t)\|^2\,dm(t)
                         \le0 .
\tag{26.1.43}
$$

 Here $\arg U=-(a/2)\arg(1-r e^{it})$ with the right-half-plane argument. For $|t|\le\pi$ the bracket is at least $-|t|$ since $|2\arg U|\le a\pi/2$. The negative part of the whole scalar weight is bounded by $C$, using $|1-r e^{it}|\ge c|t|$ for $k\ge2$. On $|t|\le c_S/k$, $|2\arg U|\le a k |t|$, so choosing $c_S$ sufficiently small makes the bracket at least $(1-d)/2$ there. Also $|U|^2\ge c k^a$ there. We get

$$
\int_{|t-t_0|\le c_S/k}\|P(t)\|^2\,dm(t)
                     \le C_S k^{-a}\sum_j\|x_j\|^2
$$

 for every center $t_0$, by replacing $x_j$ by $e^{ijt_0}x_j$ and using periodic distance. At a maximum of $\|P\|$, Bernstein's inequality gives $\|P\|\ge\|P\|_\infty/2$ throughout an interval of radius $\min(c_S,1/2)/k$. The vector inequality follows by scalar testing. This proves $\|L\|\le C_S k^{b/2}$, with $k=1$ immediate.

Apply the same result to $Q_i^*$, with synthesis $L_*$ on $\bigoplus D_j^* X$. We have

$$
(L^{-1})^*=L_*\,\operatorname{diag}
                                   (D_j^*|_{E_j}) .
$$

 The diagonal norm is at most $2S$, proving the other assertion on operator norms and reducing the Schatten bounds to $L$.

<a id="part-sharp-exponents-for-products-and-hilbert-a-sector-estimate-for-the-moments"></a>

#### (iv) A sector estimate for the moments

We give the triangular completion argument explicitly. There is an operator $C:X\to X$ with $\|C\|\le d$ and

<a id="equation-sharp-exponents-for-products-and-hilbert-space-a-sector-estimate-for-the-moments"></a>

$$
\langle Cx,y\rangle=\langle x,y\rangle
                          \quad(x\in E_i,\ y\in E_j,\ i<j).
\tag{26.1.44}
$$

 Use orthogonal blocks in the domain adapted to the successive prefix spans, and orthogonal blocks in the range adapted in reverse to the suffix spans. In these two bases prescribe the strictly lower blocks of the identity map. Each rectangle of first $l$ columns and rows $>l$ has norm at most $d$ by [(26.1.42)](#equation-sharp-exponents-for-products-and-hilbert-space-a-fourier-estimate-at-the-exact). Suppose the first $l-1$ block columns have already been completed with norm at most $d$. In the first $l$ columns the rows $>l$ are now fully prescribed by a map $V$. In rows $\le l$ the old map $W$ on the first $l-1$ columns satisfies

$$
\|Wx\|\le\|(d^2 I-V^*V)^{1/2}x\|
$$

 on that subspace, since the old column completion was bounded. Factor $W$ through this square root by a contraction defined on its image of the old subspace and extend the contraction by zero on the orthogonal complement. Composing with the square root gives the required new rows $\le l$ on all $l$ columns. Continue from the empty subspace. This constructs $C$.

Let $T=L^*(I-C)L=A+iB$ with $A,B$ self-adjoint. Then $T$ is block upper triangular, its diagonal blocks have norms at most $1+d$, and $A\ge(1-d)L^*L>0$. The numerical range of $I-C$ lies in the disk of radius $d$ centered at one. Consequently

$$
-(\tan\theta) A\le B\le(\tan\theta) A,\qquad
            \theta=\arcsin d=\pi b/2.
$$

 Fix $1\le p<1/b$. On a neighborhood of the segment $[0,i]$ in the complex plane, of width depending only on $S,p$, all $1+zt$, $|t|\le\tan\theta,\ t$ real, have arguments of modulus strictly less than $\pi/(2p)$. Indeed the segment itself gives at most $\theta$, with positive real part, and the parameters are compact. Thus all eigenvalues of $A+zB$ on that neighborhood lie in the same open sector by testing on eigenvectors. The function

$$
u(z)=\Re\operatorname{tr}(A+zB)^p
$$

 is positive harmonic there. Use the principal power and ordinary holomorphic matrix calculus, for example local Cauchy integration around the spectrum. Positivity follows by summing the powers of the eigenvalues with multiplicities. Harnack along this fixed segment gives $u(0)\le C_{S,p}u(i)$. By triangularity every eigenvalue of $T$ has modulus at most $1+d$, so

$$
(1-d)^p\operatorname{tr}(L^*L)^p
                     \le \operatorname{tr} A^p
                     \le C_{S,p}(1+d)^p n .
$$

 The first inequality is eigenvalue comparison. Apply the adjoint reduction of [Proposition 26.1.6(iii)](#part-sharp-exponents-for-products-and-hilbert-a-fourier-estimate-at-the-exact-power) to finish [(26.1.40)](#equation-sharp-exponents-for-products-and-hilbert-space-exact-hilbert-space-cuts).

<a id="part-sharp-exponents-for-products-and-hilbert-an-invertible-contraction-attaining-the-power"></a>

#### (v) An invertible contraction attaining the power

The example here is abstract. It uses no parent row or bidisk realization. For $k\ge2$, let $X_\beta$ be the span of $1,z,\ldots,z^{k-1}$ with norm

$$
\|p\|_\beta^2=\int_{\mathbb T}|p(z)|^2|1-z|^\beta\,dm(z),
                              \qquad -b\le\beta\le b .
$$

 Projection onto the last $k-i$ monomials along the first $i$ has norm at most $S$. To verify this, put $w=|1-z|^\beta,\ f=(1-z)^\beta,\ \phi=\pi|\beta|/2$. For an earlier polynomial $u$ and a later one $v$ we have $\int f v\bar u=0$ by positive frequencies. For negative $\beta$ use radial dilation of $f$ and the integrable majorant $C|1-z|^{-b}$ for radii at least $1/2$. Since $f/w$ is unimodular with argument in $[-\phi,\phi]$,

$$
|w-\cos\phi\, f|\le w\sin\phi .
$$

 Insert this difference in $\int w v\bar u$. This proves [(26.1.42)](#equation-sharp-exponents-for-products-and-hilbert-space-a-fourier-estimate-at-the-exact) since $\sin\phi\le d$, hence the projection bound. Individual monomial norms are bounded above and below by positive constants depending only on $b$.

Let $l=\lceil\log k\rceil$, $\beta_h=b-2bh/l$, $0\le h\le l$, and take the orthogonal sum $X=\bigoplus_{h=0}^l X_{\beta_h}$, with the same suffix projections on all summands. Define $R_0$ by mapping the polynomial in each summand identically to the next one, and the last to the first. This invertible cyclic map commutes with all the projections.

The norms of the forward steps are uniformly bounded. For the last step use $|1-z|^{2b}\le2^{2b}$. At every other step the ratio of new to old weights is $|1-z|^{-2b/l}$. Off the arc $|\arg z|< k^{-A_0}$, $A_0=2/(1-b)$, this ratio is bounded by $C_b$ since $l\ge\log k$. On that arc use $\|p\|_\infty\le C_b k\|p\|_{\beta_h}$, obtained by estimating each coefficient by the unweighted first norm and applying Cauchy–Schwarz with the reciprocal weight. The new weight integrates there to at most $C_b k^{-A_0(1-b)}$, as required.

Choose $C_b\ge1$ uniformly large and put $R=R_0/C_b$, a contraction. Now $D_j$ projects onto a single monomial in each summand. Hence $J_j=R^{-1}D_j$ is uniformly bounded, by $\|D_j\|\le2S$ and the monomial norm bounds. But $R^{-1}$ includes the step from $X_b$ to $X_{-b}$. For $p_k=\sum_{j=0}^{k-1}z^j$,

$$
\|p_k\|_{\beta}^2\asymp_b k^{1-\beta}.
$$

 Indeed on $|\arg z|\le 1/k$ the modulus is comparable to $k$, and outside use $C/|\arg z|$ and integrate. Consequently

<a id="equation-sharp-exponents-for-products-and-hilbert-space-an-invertible-contraction-attaining-the-power"></a>

$$
\|R^{-1}\|\ge c_b k^b,\qquad
        \frac{\operatorname{tr}(RR^*)^{-p/2}}{\dim X}
                  \ge \frac{c_b^p k^{bp}}{k(1+\lceil\log k\rceil)} .
\tag{26.1.45}
$$

 This proves the operator power in [(26.1.41)](#equation-sharp-exponents-for-products-and-hilbert-space-exact-hilbert-space-cuts-2) sharp and gives divergence for all $p>1/b$. The critical moment $p=1/b$ for a single commuting invertible operator is left open by these estimates.

**Critical moment for an intertwining row.** On $X=X_{-b}\oplus X_b$, let $A_0:X_{-b}\to X_b$ be the identity on polynomials, of norm at most $2^b$. Take

$$
R_1(x,y)=(x,0),\qquad R_2(x,y)=(0,2^{-b}A_0x).
$$

 Then $R=[R_1,R_2]$ is a contraction intertwining the exact cuts. Its two entries do not commute since $R_2R_1=R_2,\ R_1R_2=0$. The diagonal blocks of $RR^*$ are $I$ and $2^{-2b}A_0 A_0^*$. We can lift $D_j$ through $R$ using the first input to recover the first monomial component and the second input to recover the other by $2^b A_0^{-1}$ on its monomial. This is uniformly bounded by the monomial estimates above.

We verify $s_j(A_0^{-1})\ge c_b(k/j)^b$ for $1\le j\le k$. Set $r=\lfloor k/j\rfloor$, and take the $j$-dimensional subspace of polynomials $p_r(z)q(z^r)$, $\deg q<j$, with $p_r(z)=\sum_{l=0}^{r-1}z^l$. For almost every $\xi\in\mathbb T$,

$$
\frac1r\sum_{z^r=\xi}|p_r(z)|^2 |1-z|^{-b}\ge c_b r^{1+b},\qquad
 \frac1r\sum_{z^r=\xi}|p_r(z)|^2 |1-z|^b\le C_b r^{1-b}.
$$

 For the first inequality take the root with $|\arg z|\le\pi/r$, where $|p_r|\ge 2r/\pi$. For the second, that root costs at most $C_b r^{1-b}$ after division by $r$. For the others use $|p_r|\le 2/|1-z|$ and sum $C_b r^{1-b}\sum_{l\ge1}l^{-2+b}$ by angular spacing. Integrate against $|q(\xi)|^2 dm(\xi)$ to obtain the singular value estimate by the minimum on this subspace. Consequently

<a id="equation-sharp-exponents-for-products-and-hilbert-space-an-invertible-contraction-attaining-the-power-2"></a>

$$
\frac{1}{2k}\operatorname{tr}(RR^*)^{-1/(2b)}
                         \ge c_b\sum_{j=1}^k j^{-1}.
\tag{26.1.46}
$$

 This obstruction applies to the full class in [(26.1.41)](#equation-sharp-exponents-for-products-and-hilbert-space-exact-hilbert-space-cuts-2), with the extra commutation issue as indicated.

<a id="part-sharp-exponents-for-products-and-hilbert-which-analytic-estimates-this-tests"></a>

#### (vi) Which analytic estimates this tests

For an ordered exact tuple, holomorphic functions of $Q_1,\ldots,Q_{k-1}$ act by evaluation at $s^j$ on $E_j$. Consequently the following additional norm hypothesis would force [(26.1.39)](#equation-sharp-exponents-for-products-and-hilbert-space-independent-factors-and-a-common-part) at $p=1$ even without a product condition. Suppose $h_j(s^j)=1$ and the scalar analytic sum

$$
H(x)=\sum_{j=1}^k(-1)^j h_j(x)(x_{j-1}-x_j),
                         \qquad x_0=1,\ x_k=0
$$

 satisfies $\|H(Q)\|\le C_S\|H\|_\infty$ for the exact cuts below, with supremum on the open polydisk of radius $S$ and the tuple evaluation by its finite spectral decomposition. On the polynomial space of [Proposition 26.1.6(v)](#part-sharp-exponents-for-products-and-hilbert-an-invertible-contraction-attaining-the-power) instead use the weight $w=|(1-z)/(1+z)|^b$. The same proof of [(26.1.42)](#equation-sharp-exponents-for-products-and-hilbert-space-a-fourier-estimate-at-the-exact) works with $f=((1-z)/(1+z))^b$, which has argument bounded by $\pi b/2$ since the ratio has positive real part inside. Radial dilation is justified by $C_b |1+z|^{-b}$. Now $H(Q)=\sum(-1)^j D_j$ is sign alternation of the monomial coefficients. It takes $p_k(z)$ to $-p_k(-z)$. The input squared norm is $O_b(k^{1-b})$ by the preceding integral on the half circle near one and integrability on the other half, while the output squared norm is at least $c_b k^{1+b}$ by the arc of radius $1/k$ near minus one. Thus

$$
c_b k^b\le\|H(Q)\|\le 2 S C_S\sup_x\sum_j |h_j(x)|.
$$

 This is a test for arguments that also give control on commuting operator inputs. Contractivity of scalar holomorphic functions on the polydisk alone has not been shown to imply the additional estimate for this tuple.

For the actual division problem, [(26.1.26)](#equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights-3) gives ordered products **modulo** lifts through $F$. The operators of that construction need not be idempotents or give an exact direct sum, and [(26.1.41)](#equation-sharp-exponents-for-products-and-hilbert-space-exact-hilbert-space-cuts-2) has no error term repairing this. Conversely [(26.1.45)](#equation-sharp-exponents-for-products-and-hilbert-space-an-invertible-contraction-attaining-the-power) does not furnish a uniformly gapped scalar bidisk realization. The normalized moment estimates from [Proposition 35.2.8](singular-counts-and-inverse-moments.md#proposition-short-and-long-shifts-in-the-spectral-comparison) and the newer [Proposition 35.3.1](singular-counts-and-inverse-moments.md#proposition-exponential-trace-bound-from-separated-products-of-smoothed-cuts) for actual commuting pairs use the power estimates and can be much stronger. One possibility is to replace exact prefix and suffix spans in [(26.1.43)](#equation-sharp-exponents-for-products-and-hilbert-space-a-fourier-estimate-at-the-exact-2) by the combinations of the actual cut differences with the indicated binomial coefficients. The decaying coefficients have bounded variation, so scalar errors that telescope can have bounded cost at an individual split. Their sum over all splits, and the adjoint reduction for approximate cuts, require new bounds. The sharp growth for arbitrary analytic weights, the strict slice endpoint and the unrestricted theorem remain unresolved.

<a id="proposition-directional-tests-for-the-ordered-interior-laws"></a>

### Proposition 26.1.7. Directional tests for the ordered interior laws

We refine [Proposition 5.4.5](dual-tests-and-two-coordinate-trace-costs.md#proposition-one-family-of-interior-laws-for-ordered-words-of-every) by choosing the angular template to test products of functions of arbitrary real projections on small squares. Disk matrix actions may now use rational Schur parameters of prescribed degree and products of powered rational inner parameters with no exponent bound. At prescribed finite intermediate dimensions the coefficient of $1/\sqrt k$ drops to one even for arbitrarily prescribed lengths. A pointwise span condition on the earlier letters suffices in place of the dimension bound. The result includes a test showing why changing the law for an entire two-letter product is more difficult at unrestricted ranks.

<a id="part-directional-tests-for-the-ordered-interior-statement"></a>

#### (i) Statement

Use [(5.4.38)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-result)–[(5.4.39)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-result-2), with $x=(z,w)$, $A=A(\mathbb D^2)$, Euclidean norms, operator norms and normalized Haar measures. Fix the parent class $m\ge1,\ 0<\delta<1$, so $\delta\le|F|\le1$ on the **closed** bidisk, with rows in $A^{1\times m}$. Use the individual inverse cost $C_F=\inf_{FG=1}\|G\|_\infty$ over $G\in A^m$.

Fix an integer $K\ge1$. The following are allowed scalar parameters $p$.

- Any rational contraction in $A$ of bidegree at most $K$. We bound the two degrees of both polynomials in a quotient representation.

- Any unimodular constant times a product of at most $K$ rational inner functions in $A$ of bidegree at most $K$, each raised to an arbitrary nonnegative integer power.

An observation is $a(p(x))$ for a disk algebra matrix contraction $a$. A letter of the first kind is a bidisk algebra matrix contraction whose output is split into at most $K$ mutually orthogonal constant blocks. In each output block its action on the full input is one observation, with a separate parameter allowed per block. Sizes are arbitrary and finite. The powered parameters include those in [(35.2.55)](singular-counts-and-inverse-moments.md#equation-radial-jumps-of-products-and-a-trace-statement).

A group is a product $T=T_l\cdots T_1$ of $1\le l\le K$ bidisk algebra matrix contractions with the following properties.

- The final $T_l$ is a letter of the first kind.

- For $j<l$ and every numerical input $y$ of norm at most one, there is a finite expansion

  <a id="equation-directional-tests-for-the-ordered-interior-laws-statement"></a>

  $$
  T_j(x)y=\sum_n c_n f_n(p_n(x))u_n,\qquad
             \sum_n|c_n|\le K^2,\qquad \|u_n\|\le1 .
  \tag{26.1.47}
  $$

   Here $f_n$ are scalar disk algebra contractions and $p_n$ are allowed parameters. All expansion data may depend on $y$, and $c_n,u_n$ are numerical. The number of summands is unrestricted.

In particular [(26.1.47)](#equation-directional-tests-for-the-ordered-interior-laws-statement) holds for any letter of the first kind with

$$
\dim\operatorname{span}\{T_j(x)y:x\in\mathbb D^2\}\le K
                                      \quad\text{for each } y .
$$

 Use an orthonormal basis of this span and split the coefficient for each basis vector by the at most $K$ output blocks, obtaining at most $K^2$ scalar observations. This covers intermediate dimensions at most $K$ and also intermediate operators in a constant linear span of at most $K$ matrices of arbitrary size.

Take any initial parent $F_*$, $\lambda=1/C_{F_*}$, any integer $k\ge1$, $0<\alpha<1$, finite $W\ge0$, and $\epsilon>0$. There is one composed parent $F$ with $C_F\le C_{F_*}$ and one probability

$$
\nu=\frac1k\sum_{i=1}^k
          \operatorname{law}_{\rho_i\,dm_2}(r_i\zeta,r_i\omega),
 \qquad
 \rho_i(\zeta,\omega)=\rho_0(\zeta^{J_i},\omega^{J_i}),\quad
 J_i=R^i,\quad r_i=r^{1/J_i},\quad 1-\alpha<r_1<\cdots<r_k<1 ,
$$

 where $0<r<1$, $R\ge2$ is an integer and $\rho_0>0$ is a trigonometric polynomial probability density with both marginals Haar. The following estimates hold simultaneously, with $H$ any compatible bidisk algebra matrix contraction into $\mathbb C^m$. Overlines on columns denote entrywise conjugation.

1. For all $d\ge1$, $B=A_d\cdots A_1v$ with numerical $\|v\|\le1$, each $A_j$ either a group or a letter satisfying the affine strip hypothesis of [Proposition 5.4.5(i)](dual-tests-and-two-coordinate-trace-costs.md#part-one-family-of-interior-laws-for-result) with width $W$,

   <a id="equation-directional-tests-for-the-ordered-interior-laws-statement-2"></a>

   $$
   \left|\int FH\overline B\,d\nu\right|
                        \le\lambda+\frac{2d-1}{\sqrt k}+\epsilon .
   \tag{26.1.48}
   $$

    The strip condition requires the Taylor supports across each output row to lie within maximum-norm distance $W$ of a real affine line that may vary with the row.

2. For $B=\bigotimes_{h=1}^a (T^{(h)}v_h)$ with $1\le a\le K$, each $T^{(h)}$ one group and $\|v_h\|\le1$,

   <a id="equation-directional-tests-for-the-ordered-interior-laws-statement-3"></a>

   $$
   \left|\int FH\overline B\,d\nu\right|
                        \le\lambda+\frac1{\sqrt k}+\epsilon .
   \tag{26.1.49}
   $$

Thus for prescribed lengths and intermediate dimensions the order of the letters of the first kind costs nothing in [(26.1.49)](#equation-directional-tests-for-the-ordered-interior-laws-statement-3). The first and last spaces have no dimension restrictions. For a product of $n\le K$ such letters one may cut after each of the $b$ nonfinal letters failing [(26.1.47)](#equation-directional-tests-for-the-ordered-interior-laws-statement) and get the coefficient $2b+1$ in [(26.1.48)](#equation-directional-tests-for-the-ordered-interior-laws-statement-2). Any finite $K=K(k)$ can be chosen before the law. There is no claim of [(26.1.49)](#equation-directional-tests-for-the-ordered-interior-laws-statement-3) uniformly over $K$ **after** the law is chosen.

<a id="part-directional-tests-for-the-ordered-interior-angular-template"></a>

#### (ii) Angular template

Fix $L\ge2$ and $\sigma,\tau,\gamma>0$. In addition to [(5.4.41)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent)–[(5.4.42)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent-2) with $\tau,\gamma$, we can impose

<a id="equation-directional-tests-for-the-ordered-interior-laws-angular-template"></a>

$$
\left|\int_Q\big(\rho_0(e^{it})-1\big)
        \prod_{j=1}^L f_j(t)\frac{dt}{(2\pi)^2}\right|\le\sigma ,
 \qquad Q=[0,2\pi]^2.
\tag{26.1.50}
$$

 Here $e^{it}=(e^{it_1},e^{it_2})$ and each $f_j$ is a Borel function of one real linear projection of $t$, bounded by one in modulus. Repetitions and constants are allowed. The projection need not descend to the torus. All constants below are chosen before the powers $J_i$.

<a id="part-directional-tests-for-the-ordered-interior-oscillatory-estimate"></a>

#### (iii) Oscillatory estimate

Let $m_0=L+1$ and choose $m_0+1$ distinct positive integers $h_l$. Set

$$
\mathfrak b(t)=\frac{t-1/2}{1-t/2},\qquad
 e^{\mathrm i\Phi(t)}
     =\prod_{l=1}^{m_0+1}\mathfrak b(e^{\mathrm i(t_1+h_l t_2)}).
$$

 Use the real analytic lift that is a sum of one-variable arguments. It is linear plus a periodic real analytic function, since the derivative of each argument is the Poisson kernel at $1/2$, of mean one. For each integer $q\ne0$,

<a id="equation-directional-tests-for-the-ordered-interior-laws-oscillatory-estimate"></a>

$$
\sup_{b\in\mathbb R^2,\ f_j}
   \left|\int_Q e^{\mathrm i b\cdot t+\mathrm i n q\Phi(t)}
                 \prod_{j=1}^{m_0}f_j(t)\,dt\right|
                       \longrightarrow0\qquad(n\to\infty) .
\tag{26.1.51}
$$

 Use the projection tests of [(26.1.50)](#equation-directional-tests-for-the-ordered-interior-laws-angular-template) with $m_0$ factors. Extend the functions by the same projections on the plane, bounded by one. Choose unit directions $v_j$ along which the respective factors are invariant.

To prove [(26.1.51)](#equation-directional-tests-for-the-ordered-interior-laws-oscillatory-estimate), include $1_Q$ in the oscillatory integrand and integrate on the plane. At step $j$ translate the full integral by $s v_j$ and average $0\le s\le1$. The factor invariant along $v_j$ comes outside the average. Cauchy–Schwarz in the space variable removes it at the cost of a bound on the area of a fixed bounded enlargement of $Q$. The squared average expands with two independent parameters in $[0,1]$. Each remaining test becomes a product of translates and conjugates, still invariant along its original direction. To iterate, take absolute values of the inner integrals and use Cauchy–Schwarz on the preceding shift parameters, which have probability measure. After $m_0$ steps the $2^{m_0}$-th power of the modulus is at most

$$
C_{m_0}\int_{[0,1]^{2m_0}}
     \left|\int_{\mathbb R^2}\left(\prod_{\eta\in\{0,1\}^{m_0}}
          1_Q(t+t_\eta)\right)
       \exp\left(\mathrm i n q
           \sum_{\eta\in\{0,1\}^{m_0}}(-1)^{|\eta|}
                                 \Phi(t+t_\eta)\right)\,dt\right|\,ds,
 \quad t_\eta=\sum_j s_{j,\eta_j}v_j .
$$

 The linear phase cancels since $m_0\ge2$.

For any sequence of directions take a subsequence with limits $v_j^0$. At least one $u=(1,h_l)$ has nonzero dot product with every $v_j^0$. The limiting alternating phase is periodic and has nonzero Fourier coefficient at $u$ for almost every $s$. Indeed its first partial derivative there has coefficient

$$
\tfrac12\prod_j
        (e^{\mathrm i s_{j,0} u\cdot v_j^0}
                   -e^{\mathrm i s_{j,1} u\cdot v_j^0})
$$

 by the Poisson formula and the distinct slopes. This excludes only null sets of shifts. For fixed remaining shifts the limiting phase is nonconstant real analytic, hence its gradient is nonzero almost everywhere. The zero-set fact follows locally by a convergent power series in one variable with a nonzero analytic coefficient in the other, using one-variable isolated zeros and Fubini.

For these shifts the phase sums converge in $C^2$ on bounded sets and the indicator products converge in first norm by translation continuity. Approximate the limiting indicator product in first norm by smooth compactly supported functions on the open set where the limiting gradient is nonzero. On each fixed such support integrate by parts along the varying phase gradient divided by its squared norm, at cost $O(1/n)$ since the gradients are uniformly bounded away from zero there. Thus the inner integral tends to zero. Dominated convergence and the subsequence argument prove [(26.1.51)](#equation-directional-tests-for-the-ordered-interior-laws-oscillatory-estimate) uniformly.

<a id="part-directional-tests-for-the-ordered-interior-simultaneous-dispersion-along-lines"></a>

#### (iv) Simultaneous dispersion along lines

Use [Proposition 5.4.5(ii)](dual-tests-and-two-coordinate-trace-costs.md#part-one-family-of-interior-laws-for-a-common-angular-template-and-infrequent-peaks) through [(5.4.43)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent-3), including the concentrated trigonometric pair $P>0,Q_*$ (there denoted $P,Q$), the gates $b,c$, $\beta,h_2$ and $F^\circ$. As in [Proposition 5.4.5(iii)](dual-tests-and-two-coordinate-trace-costs.md#part-one-family-of-interior-laws-for-spreading-the-frequencies) choose trigonometric polynomial approximations to $|F^\circ P-Q_*|$ and $h_2P$ with twice their uniform errors less than $\gamma/8,\beta/8$, respectively. Let $D_*\ge1$ bound the absolute indices of these polynomials and $P,Q_*$. Choose integers $H_*,h_*>D_*$. Put

$$
\begin{aligned}
   \Delta(z,w)&=\left(\prod_{l=1}^{m_0+1}
                   \mathfrak b(zw^{h_l})\right)^n
                                \mathfrak b(zw^{h_*})^{n_*},\\
   \Pi=(X,Y)&=(z^M w^J\Delta,\ z^J w^M\Delta^{H_*}).
 \end{aligned}
$$

 The character with nonzero index $(u,v)$ in the box becomes

$$
e^{\mathrm i(Mu+Jv,Ju+Mv)\cdot t}
          e^{\mathrm i n q\Phi(t)}
          \mathfrak b(e^{\mathrm i(t_1+h_*t_2)})^{n_* q},
                  \qquad q=u+H_*v\ne0 .
$$

 The last factor takes just the extra projection in [(26.1.51)](#equation-directional-tests-for-the-ordered-interior-laws-oscillatory-estimate), even for negative $q$. Choose $n$ large enough for $P\circ\Pi-1$ to satisfy [(26.1.50)](#equation-directional-tests-for-the-ordered-interior-laws-angular-template) with $\sigma/2$ for all remaining choices.

For each such $q$ truncate $e^{\mathrm i n q\Phi}$ to a finite Fourier polynomial $D_q$ on the torus, symmetrically for opposite signs. Then choose $n_*$ large enough that

$$
\sum_{(u,v)\ne0}|\widehat P(u,v)|\,\|\widehat D_q\|_{\ell^1}
                  \sup_j|(\mathfrak b^{n_*q})^{\wedge}(j)|
                       \le\tau .
$$

 The uniform coefficient decay follows from the elementary phase derivative estimate in [Proposition 5.4.5(iii)](dual-tests-and-two-coordinate-trace-costs.md#part-one-family-of-interior-laws-for-spreading-the-frequencies). Truncate the last one-variable factors symmetrically in frequency, with opposite signs conjugate. Keep 1 for the constant character. All truncations can have arbitrarily small uniform error at the indicated stage, by smooth periodicity. For errors $e_1,e_2$ the product error is at most $e_1+(1+e_1)e_2$. Use these truncated packets for $P,Q_*$ to get $\rho_0,V_0$ respectively.

Choose common positive integers $J,M$ so that for every nonzero $(u,v)$ above the support translated from $(Mu+Jv,Ju+Mv)$ has both coordinates nonzero and preserves the sign of each nonzero original coordinate. Indeed if the total packet offsets are bounded by $N$ in maximum norm, take $J>N,\ M>JD_*+N$. Also require every translate of $(Mu+Jv,Ju+Mv)$ by a frequency of $D_q$ to miss the line spanned by $(1,h_*)$. This is possible by further increasing $M$ since $h_*u-v\ne0$. Thus for each fixed term of $D_q$ the remaining one-variable packet meets each line through the origin at most once. The coefficient bound gives the line estimate of [(5.4.41)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent), and the support gives its other assertions. In particular the truncated polynomials preserve means exactly, including when applied to the two approximating polynomials above.

Choose the earlier truncation errors sufficiently small that $\|\rho_0-P\circ\Pi\|_\infty<\min(\sigma/2,\min P/2)$. This gives positivity and [(26.1.50)](#equation-directional-tests-for-the-ordered-interior-laws-angular-template). Also require the cost from replacing $P\circ\Pi,Q_*\circ\Pi$ by $\rho_0,V_0$ in each integral of [(5.4.44)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-spreading-the-frequencies), **plus** the mean error from replacing the composed approximating polynomial by its truncation, to be less than $\gamma/8,\beta/8$ respectively. All these requirements concern a fixed finite list with known coefficient sums before $n_*,J,M$, and are possible independently of the carriers. Using [(5.4.43)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent-3) and the two uniform approximation costs now gives [(5.4.44)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-spreading-the-frequencies). Mean preservation for the untruncated packets was unnecessary.

Both $X,Y$ are inner, zero at the origin. Apply [Proposition 5.4.5(iv)](dual-tests-and-two-coordinate-trace-costs.md#part-one-family-of-interior-laws-for-using-all-scales-in-one-parent) without any further changes. In particular the earlier gate errors under $\rho_i$ use the two coordinate gaps and the Haar pushforwards of $X,Y$. The recursion [(5.4.46)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-using-all-scales-in-one-parent-2) gives a parent with the stated gap and cost, and [(5.4.42)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent-2)

<a id="equation-directional-tests-for-the-ordered-interior-laws-simultaneous-dispersion-along-lines"></a>

$$
\|F\rho_i-V_i\|_1\le\lambda+\gamma,\qquad
         V_i=V_0(\zeta^{J_i},\omega^{J_i})
\tag{26.1.52}
$$

 for all sufficiently large $R$. This proves the template assertion.

<a id="part-directional-tests-for-the-ordered-interior-one-real-direction-on-almost-all-small-squares"></a>

#### (v) One real direction on almost all small squares

Fix the template and $D\ge1$ bounding the two degrees of $\rho_0,V_0$. Fix $0<\theta<1$, $r=e^{-\theta/D}$, and take $r_i=r^{1/J_i}$, $r_0=0$, $s_i=(1+r_{i-1})/2$. As in [Proposition 5.4.5(vi)](dual-tests-and-two-coordinate-trace-costs.md#part-one-family-of-interior-laws-for-telescoping-by-prefixes) the intervals $[s_i,r_i]$ are disjoint and increasing for large $R$, with $J_i(1-s_i)\to\infty$ uniformly in $i$. Split the angular torus into $J_i^2$ squares

$$
t=t_0+y/J_i,\qquad y\in Q ,
$$

 where $t_0$ has coordinates in $2\pi\{0,\ldots,J_i-1\}/J_i$. In these coordinates $\rho_i=\rho_0(e^{\mathrm i y})$. Each square has the same mass under both laws.

For [(26.1.47)](#equation-directional-tests-for-the-ordered-interior-laws-statement) we need a localized estimate since the numerical input can change with position. Take an integer $M_i\to\infty$ with $M_i/[J_i(1-s_i)]\to0$, for example the integer part of $\sqrt{J_i(1-s_i)}$. Join adjacent squares into tiles of $M_i\times M_i$ squares, omitting at most a fraction $2M_i/J_i=o(1)$ of squares at the edges. At $s_i$ every bidisk algebra matrix contraction is within $o(1)$ of a constant contraction on each **tile**, by the disk Cauchy estimate.

For every fixed $K$ and tolerance $\kappa>0$, uniformly in the allowed parameters and tiles, on all but a fraction $o(1)$ of the squares **in that tile** as $R\to\infty$, there is a projection of $y$ onto a real line such that **every** matrix observation

$$
a(p(r_i e^{\mathrm i t}))
$$

 is within $\kappa$ in supremum operator norm on that square of a contraction depending only on the projection. The projection may depend on the square and parameter.

Here is a sequential proof of the assertion at $r_i$. Take arbitrary sequences of indices, tiles and parameters. In each coordinate with tile center angle $\phi$, use the automorphism

$$
\mathcal D(\zeta)=e^{\mathrm i\phi}\frac{c'+\zeta}{1+c'\zeta},
 \qquad c'=\frac{1-h}{1+h},\qquad
                   h=\tan\!\left(\frac{\pi M_i}{2J_i}\right).
$$

 It maps the fixed arc of angles $[-\pi/2,\pi/2]$ onto the corresponding tile interval by the tangent half-angle formula. Angular derivatives there are comparable to $h$, so the image of normalized tile area by the inverse chart has density bounded by an absolute constant against Haar. A small square has inverse image of diameter $O(1/M_i)$. At points moved to radius $r_i$ the inverse image changes by at most $C(1-r_i)/h=o(1)$, by the explicit derivative. Compose the parameter with the two coordinate charts. This preserves the degree bounds and the product and inner conditions. For the compactness argument below write $p$ for the composed parameter and $z,w$ for the chart variables. Constants cause no difficulty. For rational Schur parameters of bounded degree, first replace $p$ by

$$
S=\frac{p-c}{1-\bar c p},\qquad c=p(0,0),
$$

 absorbing the inverse automorphism into $a$. The degree bounds persist. Normalize numerator and denominator jointly to maximum absolute coefficient one and pass to coefficient limits $P_0,Q_0$. The denominator is not identically zero since $|P_0|\le |Q_0|$ in the bidisk. Away from its zeros the quotients and their derivatives converge locally uniformly. The limiting quotient $S_0$ is bounded by $\max(|z|,|w|)$ in the open bidisk wherever defined, by Schwarz on radial disks before passage to the limit. This excludes a unimodular constant limit.

On the torus off a null set either $|S_0|<1$ almost everywhere or $|S_0|=1$ almost everywhere, by the trigonometric polynomial $|P_0|^2-|Q_0|^2$. In the first case on compact subsets of the strict inequality away from poles the compositions have uniformly bounded angular derivatives by the disk Cauchy estimate, so constants suffice on small squares by the diameter bounds. In the second case the limiting vector

$$
g=\frac{(z\partial_z S_0,w\partial_w S_0)}{S_0}
$$

 is real and coordinatewise nonnegative on smooth torus neighborhoods where the denominator is nonzero. Reality follows by angular differentiation of the boundary modulus. Nonnegativity follows by decreasing one radius from one and using the bound by one, also for one coordinate on the circle by continuity there. Its norm is positive almost everywhere by nonconstancy and rationality. Thus the logarithmic gradient of $S$ converges off null sets to a nonzero real vector, uniformly on compact good sets including approach from nearby radii.

For a powered product, omit constant factors and zero powers. Pass to a fixed number of factors. Write the inner factors as $p_h=(S_h+c_h)/(1+\bar c_h S_h)$ as above and denote the powers by $n_h$. Pass to limits in the normalized quotients and the $c_h$. Each limiting normalized quotient is unimodular on the torus off null sets, by the polynomial boundary modulus identity before passage to the limit. Pass also to limits of the weights

$$
w_h=\frac{n_h(1-|c_h|^2)}{\sum_b n_b(1-|c_b|^2)} .
$$

 Divide the logarithmic gradient $(z\partial_z p,w\partial_w p)/p$ by the denominator of these weights. The resulting vector is

<a id="equation-directional-tests-for-the-ordered-interior-laws-one-real-direction-on-almost-all"></a>

$$
\sum_h w_h\frac{(z\partial_z S_h,w\partial_w S_h)}
                        {(S_h+c_h)(1+\bar c_h S_h)} .
\tag{26.1.53}
$$

 The denominators in the limit are nonzero off null sets by nonconstancy and unimodularity. On the torus each limiting summand before multiplication by the weight is the corresponding real logarithmic gradient divided by $|S_{h,0}+c_{h,0}|^2$, with subscript 0 indicating the limits. It is coordinatewise nonnegative and nonzero almost everywhere. Hence the limiting vector in [(26.1.53)](#equation-directional-tests-for-the-ordered-interior-laws-one-real-direction-on-almost-all) is again real and nonzero almost everywhere. The convergence holds locally uniformly near every such good point, regardless of whether the product values become tiny.

Return to the physical variables. To use physical angles, multiply each component of the chart logarithmic gradient by

$$
h\,\frac{\mathcal D(\zeta)}{\zeta\mathcal D'(\zeta)}
             =\frac{h(c'+\zeta)(1+c'\zeta)}{(1-(c')^2)\zeta}
          \longrightarrow \frac{(1+\zeta)^2}{4\zeta}.
$$

 This gives $h$ times the physical logarithmic gradient with the same common normalization. The limit is real and strictly positive on the fixed arc. In either gradient case take a compact subset of good points in the fixed product of arcs with arbitrarily small omitted area, with the adjusted limiting vector bounded away from zero. On each square whose inverse image meets that set take a point in the intersection and a real unit vector $v$ perpendicular to its limiting vector. Choose also a coordinate $j$ of largest absolute component there. On the entire square at radius $r_i$ the ratio of the angular derivative along $v$ of the scalar parameter to its $j$-th angular derivative is $o(1)$, uniformly as the squares shrink, by the gradient convergence. The scalar parameter here is $S$ in the normalized rational case and $p$ in the product case, transported back by the inverse charts. The ratios are well defined there for large indices, since in the latter case the factors stay nonzero. The chain rule gives the same proportionality of derivatives for every observation. Its $j$-th angular derivative is at most $C/(1-r_i)$ by applying Cauchy to the **full contraction** in that coordinate. Since $J_i(1-r_i)\to\theta/D>0$, the derivative in the $y$-direction $v$ is $o(1)$. Use the value at the midpoint of each chord parallel to $v$ for the projection function. This is Borel and contractive. In the strict modulus case use the same compact-set argument with the constant approximation. The fraction of squares in the tile missing the compact set in chart variables is at most an absolute constant times the omitted measure. As this is arbitrarily small, the sequential argument proves the asserted uniformity.

<a id="part-directional-tests-for-the-ordered-interior-changing-the-angular-law-for-a-group"></a>

#### (vi) Changing the angular law for a group

Take $L=2K^2+2$ in [(26.1.50)](#equation-directional-tests-for-the-ordered-interior-laws-angular-template). Write $\|\cdot\|_{2,i}$ for the second norm with density $\rho_i$, and $\|\cdot\|_2$ for Haar. Fix

$$
C_K=4(K+1)^{4K^2+K}.
$$

 For $B$ as in [(26.1.49)](#equation-directional-tests-for-the-ordered-interior-laws-statement-3),

<a id="equation-directional-tests-for-the-ordered-interior-laws-changing-the-angular-law-for-a"></a>

$$
\|B(r_i\,\cdot)-B(s_i\,\cdot)\|_{2,i}^2
     \le \|B(r_i\,\cdot)-B(s_i\,\cdot)\|_2^2+C_K\sigma+o(1).
\tag{26.1.54}
$$

 For one group $T$, with $Y$ any contractive bidisk algebra column in the input space, we also have

<a id="equation-directional-tests-for-the-ordered-interior-laws-changing-the-angular-law-for-a-2"></a>

$$
\begin{aligned}
 D_i(x)&=(T(r_i x)-T(s_i x))Y(s_i x),\\
 \|D_i\|_{2,i}^2 &\le \|D_i\|_2^2+C_K\sigma+o(1).
 \end{aligned}
\tag{26.1.55}
$$

 The errors tend to zero as $R\to\infty$ with all preceding parameters fixed, uniformly over tests, including their dimensions and the number of terms in [(26.1.47)](#equation-directional-tests-for-the-ordered-interior-laws-statement).

On one full tile at a time use constant unit-ball inputs, freezing $Y(s_i x)$ to a value in the tile in [(26.1.55)](#equation-directional-tests-for-the-ordered-interior-laws-changing-the-angular-law-for-a-2). This costs $o(1)$ by [Proposition 26.1.7(v)](#part-directional-tests-for-the-ordered-interior-one-real-direction-on-almost-all-small-squares), independently of the expansion, since the two group values are contractions. By expanding [(26.1.47)](#equation-directional-tests-for-the-ordered-interior-laws-statement) successively on numerical vectors, a group acting on the input gives sums of products of at most $K-1$ scalar observations times one final vector observation in an output block. The sum of absolute coefficients including splitting into output blocks is at most $K(K^2)^{K-1}$. In the squared norm difference in [(26.1.54)](#equation-directional-tests-for-the-ordered-interior-laws-changing-the-angular-law-for-a), expand the four inner products using the tensor factors, with just one group for [(26.1.55)](#equation-directional-tests-for-the-ordered-interior-laws-changing-the-angular-law-for-a-2). The expansion has total absolute coefficient at most $C_K$. Each term uses at most $K(2(K-1)+1)$ scalar factors of modulus at most one. Besides scalar observations or their conjugates, these factors can include inner products of two final vector observations. Distinct final blocks within one tensor factor are orthogonal. Within a common block the parameter of both vector observations is **the same**, even when the numerical vectors differ. Thus on good squares every such inner product is approximated by a function of one real projection, also for a cross term between $r_i$ and $s_i$, where the latter observation is nearly constant.

Each individual term has weighted-minus-Haar integral over the tile, normalized by tile mass, of modulus at most $\sigma+o(1)$ by [Proposition 26.1.7(v)](#part-directional-tests-for-the-ordered-interior-one-real-direction-on-almost-all-small-squares) and [(26.1.50)](#equation-directional-tests-for-the-ordered-interior-laws-angular-template). Indeed for any fixed small tolerance the union of the exceptional squares for its bounded list of parameters has relative fraction $o(1)$ in that tile. The error on other squares is at most a constant depending on $K$ times the tolerance under each law, by telescoping bounded products. Then let the tolerance decrease. The resulting bound is uniform over terms and tiles. Thus one may sum with the absolute coefficients even though the expansions may differ from tile to tile. The omitted squares cost $o(1)$ by boundedness and equal masses. This proves [(26.1.54)](#equation-directional-tests-for-the-ordered-interior-laws-changing-the-angular-law-for-a) and [(26.1.55)](#equation-directional-tests-for-the-ordered-interior-laws-changing-the-angular-law-for-a-2).

<a id="part-directional-tests-for-the-ordered-interior-cost-of-the-prefixes"></a>

#### (vii) Cost of the prefixes

For [(26.1.48)](#equation-directional-tests-for-the-ordered-interior-laws-statement-2) put $B_0=v,\ B_j=A_j B_{j-1}$ and $\Delta_{j,i}=B_j(r_i\,\cdot)-B_j(s_i\,\cdot)$. Each prefix is contractive. Parseval gives

$$
\sum_i\|\Delta_{j,i}\|_2^2\le1,
$$

 since at every total degree the radial multiplier increments are nonnegative and sum to at most one by disjointness. For a group $A_j$, apply [(26.1.55)](#equation-directional-tests-for-the-ordered-interior-laws-changing-the-angular-law-for-a-2) with $Y=B_{j-1}$. For an affine strip letter use [(5.4.47)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-changing-the-angular-law-in-a) with $Y(s_i\,\cdot)$ replaced by its double Fejér mean of degrees $N_i=\lfloor J_i/(8D)\rfloor$. The latter is a polynomial contraction and the replacement costs $o(1)$ uniformly by [Proposition 5.4.5(vi)](dual-tests-and-two-coordinate-trace-costs.md#part-one-family-of-interior-laws-for-telescoping-by-prefixes), since $(N_i+1)(1-s_i)\to\infty$. The strip argument requires $R>32D(W+1)$, available after $D,W$ are fixed. For either type, using the Haar identity

$$
(A_j(r_i\,\cdot)-A_j(s_i\,\cdot))B_{j-1}(s_i\,\cdot)
          =\Delta_{j,i}-A_j(r_i\,\cdot)\Delta_{j-1,i},
$$

 the weighted norm of the left side is at most

$$
\sqrt{1+\tau}\big(\|\Delta_{j,i}\|_2+\|\Delta_{j-1,i}\|_2\big)
                                      +\sqrt{C_K\sigma}+o(1).
$$

 Telescope $\Delta_{d,i}$ using these left sides with all later letters at $r_i$, hence contractive. Sum over $i$ and apply Cauchy–Schwarz separately to each prefix, with $\Delta_{0,i}=0$. This proves

$$
\frac1k\sum_i\|\Delta_{d,i}\|_{2,i}
       \le\sqrt{1+\tau}\frac{2d-1}{\sqrt k}
                    +d\sqrt{C_K\sigma}+o(1)
$$

 uniformly for $d\le\sqrt k$. For [(26.1.49)](#equation-directional-tests-for-the-ordered-interior-laws-statement-3), use [(26.1.54)](#equation-directional-tests-for-the-ordered-interior-laws-changing-the-angular-law-for-a) directly on the full contractive column $B$ and the same Parseval estimate to obtain the bound $1/\sqrt k+\sqrt{C_K\sigma}+o(1)$ for the average weighted norm of its radial increments.

For both conclusions replace the sampled $B(r_i\,\cdot)$ in the correlation by the double Fejér mean $P_i$ of $B(s_i\,\cdot)$ at degrees $N_i$. The cost is at most the preceding average plus $o(1)$. The column $\rho_i\overline{P_i}$ has first norm at most one and degrees at most $2DJ_i$. Move product Poisson convolution at $r_i$ from $FH$ to this column. Its change in first norm is at most $C\theta\log(e/\theta)$ by [(5.4.50)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-returning-to-the-shifted-test), using the translation bound $\min(2,2DJ_i|u|)$ in each variable. After the move the integral over the torus is

$$
\int (F\rho_i-V_i)H\overline{P_i}\,dm_2 .
$$

 Indeed every frequency of $V_i$ has some coordinate at least $J_i>N_i$. By [(26.1.52)](#equation-directional-tests-for-the-ordered-interior-laws-simultaneous-dispersion-along-lines) the modulus is at most $\lambda+\gamma$.

Choose $\gamma,\theta$ so that $\gamma+C\theta\log(e/\theta)<\epsilon/3$. Choose $\tau,\sigma$ so that $2(\sqrt{1+\tau}-1)+\sqrt{k C_K\sigma}<\epsilon/3$. Construct the template, then fix $D,r$, and take $R$ sufficiently large for the parent construction, the required radii, the strip bound and all uniform errors above totaling less than $\epsilon/3$. For $d>\sqrt k$ the trivial bound by one suffices in [(26.1.48)](#equation-directional-tests-for-the-ordered-interior-laws-statement-2). These choices prove both conclusions. In particular no rate of convergence in the compactness argument in [Proposition 26.1.7(v)](#part-directional-tests-for-the-ordered-interior-one-real-direction-on-almost-all-small-squares) is needed.

<a id="part-directional-tests-for-the-ordered-interior-a-failure-of-whole-word-replacement-at-unbounded-rank"></a>

#### (viii) A failure of whole-word replacement at unbounded rank

For each fixed $0<c\le2$ suppose $\|\rho_0-1\|_1\ge c$. This holds with $c=\delta-\lambda-\gamma$ when positive, by [(26.1.52)](#equation-directional-tests-for-the-ordered-interior-laws-simultaneous-dispersion-along-lines), $\int V_i=0$ and $|F(0,0)|\ge\delta$. For $\theta>0$ sufficiently small in terms of $c$ only, and all sufficiently large $R$, for **each** $i$ there is a two-letter coordinate word $B$ in order $z,w$ with

<a id="equation-directional-tests-for-the-ordered-interior-laws-a-failure-of-whole-word-replacement"></a>

$$
\begin{aligned}
   \|B(r_i\,\cdot)-B(s_i\,\cdot)\|_{2,i}^2
             -\|B(r_i\,\cdot)-B(s_i\,\cdot)\|_2^2
                           &\ge c/4 .
 \end{aligned}
\tag{26.1.56}
$$

 The same holds in reverse order. Thus an additive change of law with arbitrarily small uniform error for the entire increment of an unrestricted two-letter word is impossible here.

To see this put $f=1_{\{\rho_i>1\}}$, $n=\lceil A_0 DJ_i\rceil$ and let $K_n$ be the circle Fejér kernel of degree $n-1$. We have

$$
\int f(\rho_i-1)\,dm_2\ge c/2,\qquad
       \|(K_n\otimes K_n)*\rho_i-\rho_i\|_1
                    \le C\sqrt{DJ_i/n}.
$$

 Indeed translations in one axis cost at most $\min(2,DJ_i|u|)$ by Bernstein. Split at $|u|=(n DJ_i)^{-1/2}$ and use the Fejér tail bound $C/(n|u|)$ there. Take $A_0\ge1$ large so the error is at most $c/16$.

Choose a rotation of the $n$-th roots of unity and index by its elements $\xi$. The first letter is the polynomial column with entries

$$
u_\xi(z)=\frac{z^n}{n}\sum_{j=0}^{n-1}(z\bar\xi)^j .
$$

 Its norm is one on the circle by discrete orthogonality, also after removing $z^n$. The second letter is the diagonal matrix of polynomial contractions $g_\xi(w)$ with

$$
|g_\xi|^2=K_n*f(\xi,\cdot)
$$

 on the circle. These exist with degrees at most $n-1$ by scalar Fejér–Riesz. Explicitly, after multiplying a nonzero nonnegative trigonometric polynomial of actual degree $a$ by $w^a$, the roots off the circle pair by reciprocal conjugation and the circle roots have even order. Taking one root from each pair and half the circle multiplicities gives a degree $a$ factor up to scaling, fixed by the value at any nonzero boundary point of the polynomial. Use zero for the identically zero case.

For the resulting word the squared norm on the torus is

$$
\frac1n\sum_\xi K_n(z\bar\xi)(K_n*f(\xi,\cdot))(w).
$$

 Averaging the rotation gives $(K_n\otimes K_n)*f$, so some rotation gives signed integral against $\rho_i-1$ at least $c/2-c/16$ by symmetry of the kernel. This choice uses only measurable squared moduli. Choose the factors after fixing the rotation.

The column has degrees at most $2n,n$ and norm at most one. By the polynomial Bernstein bound applied against constant unit vectors and the maximum principle, passing to $r_i$ costs at most $3n(1-r_i)$ in supremum norm. At $s_i$ the norm is at most $s_i^n=o(1)$ by the first shift. Consequently the signed integral of the squared norm changes by at most $6(3n(1-r_i)+s_i^n)$ when passing to the radial increment, using $\|\rho_i-1\|_1\le2$. This is below $3c/16$ for $\theta$ small enough and $R$ sufficiently large since $n(1-r_i)\le(A_0+1)\theta$. This proves [(26.1.56)](#equation-directional-tests-for-the-ordered-interior-laws-a-failure-of-whole-word-replacement). Interchange the axes for the other order.

The detecting word depends on $i$, with intermediate size of order $DJ_i$. This tests the law replacement in [(26.1.54)](#equation-directional-tests-for-the-ordered-interior-laws-changing-the-angular-law-for-a), without proving a lower bound for the mixed correlation or for its growth in unrestricted word length. An estimate of order $\sqrt{d/k}$ at arbitrary intermediate ranks remains open by this argument. The parent construction alone does not establish failure or strictness in the corona problem.

A related question concerns the unproved aggregate bound

$$
\sum_i\|B(r_i\,\cdot)-B(s_i\,\cdot)\|_{2,i}^2
                       \le C d+o(1)
$$

 with absolute $C$ for one common length-$d$ coordinate word of unrestricted dimensions, even just for alternating order. This would suffice by [Proposition 26.1.7(vii)](#part-directional-tests-for-the-ordered-interior-cost-of-the-prefixes) for the corresponding correlation bound with coefficient $\sqrt{C d}$. The individual change of law in [Proposition 26.1.7(vii)](#part-directional-tests-for-the-ordered-interior-cost-of-the-prefixes) and the triangle inequality only give order $d^2$ for this sum, and [(26.1.56)](#equation-directional-tests-for-the-ordered-interior-laws-a-failure-of-whole-word-replacement) prevents simply charging every full-word increment to its own Haar increment up to a uniformly small additive error.

<a id="proposition-sharp-growth-for-ordered-coordinate-words-on-the-interior-laws"></a>

### Proposition 26.1.8. Sharp growth for ordered coordinate words on the interior laws

This tests the last question of [Proposition 26.1.7](#proposition-directional-tests-for-the-ordered-interior-laws). The proposed aggregate estimate of order $d$ fails for admissible choices of the templates there. The sharp order of the sum of squared increments is $\min(d^2,k)$. For length two the limiting supremum is two when $k\ge2$. The same construction gives a lower bound of order $\delta^2\min(d/\sqrt k,1)$ for the actual mixed correlation when $d\ge2$.

The key is to use increasing sequences of labels from $1,\ldots,k$. A contraction can append a label to a sequence that has yet to reach the tested scale, and prepend a label to one that already ends at that scale. The two contributions then occupy the same coordinates and have the same phases. Subtracting the mean over siblings with zeros for missing children keeps the operation contractive. We estimate its loss using the number of short sums of independent positive integers. The matrices can be very large.

<a id="part-sharp-growth-for-ordered-coordinate-words-quantifiers-and-conclusions"></a>

#### (i) Quantifiers and conclusions

Use [Proposition 5.4.5](dual-tests-and-two-coordinate-trace-costs.md#proposition-one-family-of-interior-laws-for-ordered-words-of-every) and [Proposition 26.1.7](#proposition-directional-tests-for-the-ordered-interior-laws) with $A=A(\mathbb D^2)$, Euclidean norms, operator norms and normalized Haar measures. Fix $m\ge1,\ 0<\delta<1$ and an initial row $F_*\in A^{1\times m}$ with $\delta\le|F_*|\le1$ on the **closed** bidisk. Write $C_F=\inf_{FG=1}\|G\|_\infty$ over $G\in A^m$ and $\lambda=1/C_{F_*}$. Take $k\ge1,\ 0<\alpha<1,\ \eta>0$, and any prescribed finite complexity and strip bounds $K,W$ in [Proposition 26.1.7](#proposition-directional-tests-for-the-ordered-interior-laws). There is a choice of the composed parent and laws of [Proposition 26.1.7](#proposition-directional-tests-for-the-ordered-interior-laws) satisfying its conclusions with error $\eta$, also satisfying all estimates below. In particular

$$
\begin{aligned}
     &\delta\le |F|\le1,\quad C_F\le C_{F_*},\quad
       \nu=\frac1k\sum_{i=1}^k\operatorname{law}_{\rho_i\,dm_2}(r_i x),
       \quad x=(z,w)\in\mathbb T^2,\\
     &J_i=R^i,\quad \rho_i(x)=\rho_0(x^{J_i}),\qquad
       r_i=r^{1/J_i},\qquad s_i=(1+r_{i-1})/2,\quad r_0=0,\\
     &1-\alpha<r_1,\qquad 0<s_1<r_1<\cdots<s_k<r_k<1 .
 \end{aligned}
$$

 Powers on points act coordinatewise. The $\rho_i>0$ are trigonometric polynomial probability densities with both marginals Haar. Write $\mathbb E_i$ for expectation against $\rho_i\,dm_2$, and $\|\cdot\|_{2,i},\|\cdot\|_2$ for weighted and Haar norms on the torus.

For $d\ge1$ use coordinate words $B=A_d\cdots A_1 v$, $\|v\|\le1$ numerical. Each letter is a disk algebra matrix contraction of either $z$ or $w$, with arbitrary finite compatible dimensions. Define

$$
\begin{aligned}
     L_d&=\sup_B\sum_i\|B(r_i\,\cdot)-B(s_i\,\cdot)\|_{2,i}^2,\\
     T_d&=\sup_{B,H}\left|\int FH\overline B\,d\nu\right|,
 \end{aligned}
$$

 where the conjugation is entrywise and $H$ is a compatible bidisk algebra matrix contraction into $\mathbb C^m$. These symbols refer only to this argument. The bounds hold simultaneously for all $d$. Let $C_{\rm disk}=C_{\rm disk}(m,\delta)$ be any common disk algebra inverse bound for this row length and gap on the closed disk.

<a id="equation-sharp-growth-for-ordered-coordinate-words-on-quantifiers-and-conclusions"></a>

$$
\begin{aligned}
      &1-\eta\le L_1\le1,\qquad
                  \min(k,2)-\eta\le L_2\le\min(k,2)+\eta,\\
      &\frac1{2000}\min(d^2,k)\le L_d
                            \le\min\big(4k,(2d-1)^2+\eta\big),\\
      &\max\left(\lambda,\frac{1}{2C_{\rm disk}\sqrt k}\right)
                   \le T_1\le \min(1,\lambda+1/\sqrt k+\eta),\\
      &\max\left(\lambda,\frac{\delta^2}{100}\min(1,d/\sqrt k)\right)
          \le T_d\le \min\left(1,\lambda+\frac{2d-1}{\sqrt k}+\eta\right)
                      \qquad(d\ge2).
 \end{aligned}
\tag{26.1.57}
$$

 All word estimates hold even if the order is prescribed to alternate starting with either coordinate. Consecutive letters in the same coordinate combine to one, and identity letters pad shorter words. The lower bounds concern a particular family of choices within the construction. They impose no lower bound of this size on the infimum over all laws. In particular the inverse bound and the strict endpoint remain unresolved.

<a id="part-sharp-growth-for-ordered-coordinate-words-simultaneously-available-data"></a>

#### (ii) Simultaneously available data

In the proof, “arbitrarily small” or $o(1)$ for design errors means the following. For fixed $k,\delta,m,F_*,K,W,\alpha$ one may impose any prescribed positive error in the finite list of tests below by the parameter choices in this section and [Proposition 26.1.8(iii)](#part-sharp-growth-for-ordered-coordinate-words-disk-letters-for-the-data). Bounds depending on $k$ are harmless in terms tending to zero. The numerical coefficients in the main terms of [(26.1.57)](#equation-sharp-growth-for-ordered-coordinate-words-on-quantifiers-and-conclusions) are absolute. All upper bounds over dimensions are uniform.

Use the full template of [Proposition 26.1.7(ii)](#part-directional-tests-for-the-ordered-interior-angular-template). Its analytic maps are

$$
X=z^M w^J\Delta,\qquad
             Y=z^J w^M\Delta^{H_*},
$$

 where $J,H_*$ and the rational inner $\Delta$ are fixed before taking $M$ sufficiently large. Put $X_l(x)=X(x^{J_l})$, and similarly $Y_l$. In [(5.4.43)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent-3)–[(5.4.46)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-using-all-scales-in-one-parent-2) the disk gates $b,c$ satisfy $|b|+|c|\le1$, $b(1)=1,\ c(1)=0$. In particular

$$
c(t)=\left(\frac{(1+a)(1-t)}{2(1-at)}\right)^2,\quad
  |1-t|\le 2\sqrt{|c(t)|},\qquad 0<a<1,\quad |t|\le1.
$$

 Use also $g=|b|+|1-c|,\ h=|1-b|+|c|$ and the row $F^\circ=F_*(\xi^{-1},(\xi')^{-1})$ there. Define

$$
\chi_l=X_l(x),\quad
 f_i(x)=F^\circ(X_i(x),Y_i(x)),\qquad
 h_i(x')=b(X_i(x'))\prod_{l<i}c(X_l(x')) .
$$

 Here $x$ denotes a torus point and $x'$ may be any closed-bidisk point. Thus $|\chi_l|=1,\ |f_i|\ge\delta$, and $\sum_i|h_i(x')|\le1$ by telescoping. We will use

<a id="equation-sharp-growth-for-ordered-coordinate-words-on-simultaneously-available-data"></a>

$$
\begin{aligned}
 &\mathbb E_i\left[ h(X_i)+h(Y_i)+
                  \sum_{l<i}\big(g(X_l)+g(Y_l)\big)\right]=o(1),\\
 &\mathbb E_i|F(r_i x)-f_i(x)|=o(1),\qquad
                     \mathbb E_i|1-h_i(r_i x)|=o(1).
 \end{aligned}
\tag{26.1.58}
$$

 The first line is [(5.4.44)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-spreading-the-frequencies)–[(5.4.45)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-using-all-scales-in-one-parent), with the parameter $\beta$ in [Proposition 5.4.5](dual-tests-and-two-coordinate-trace-costs.md#proposition-one-family-of-interior-laws-for-ordered-words-of-every) taken arbitrarily small also in relation to $k$. The second uses the recursion [(5.4.46)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-using-all-scales-in-one-parent-2). Indeed at $r_i x$ the two coordinate functions fed to $F_*$ differ from $\xi^{-1}(X_i(r_i x)),(\xi')^{-1}(Y_i(r_i x))$ in sum by at most the expression in the first line at that point. This comparison uses later terms only through their norms. For $l\le i$ the radial arguments of $X,Y$ are at radii $r^{J_l/J_i}\in[r,1]$. Once the template and automorphisms are fixed take $r$ sufficiently close to one to use uniform continuity for the gates, the automorphisms and the maps. The choice of $\beta$ using the modulus of continuity of $F_*$ now gives the first estimate of the second line, and the product formula for $h_i$ gives the other. In particular no uniform boundary modulus for the eventual $F$ as $R$ increases is required.

We can impose [(26.1.50)](#equation-directional-tests-for-the-ordered-interior-laws-angular-template) with arbitrarily small tolerance. In addition, if $D\ge1$ bounds the degrees of its template, $r=\exp(-\theta/D)$ can be taken arbitrarily close to one **after** selecting all the finite disk approximations in [Proposition 26.1.8(iii)](#part-sharp-growth-for-ordered-coordinate-words-disk-letters-for-the-data). This decreases the error in [(5.4.50)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-returning-to-the-shifted-test). Next $R$ is sufficiently large for all requirements, including those of [Proposition 26.1.7(v)](#part-directional-tests-for-the-ordered-interior-one-real-direction-on-almost-all-small-squares)–[Proposition 26.1.7(vii)](#part-directional-tests-for-the-ordered-interior-cost-of-the-prefixes) which use fixed $D,\theta$. Then

$$
J_i(1-s_i)\to\infty,\qquad
           r_i^{J_l}\to0\quad(l>i)
$$

 uniformly in the indicated finite ranges. For $l<i$, $s_i^{J_l}$ need not tend to one at fixed $r$. We will use only bounds explicitly recorded below at these radii.

<a id="part-sharp-growth-for-ordered-coordinate-words-disk-letters-for-the-data"></a>

#### (iii) Disk letters for the data

Here are two elementary constructions, in the order $z,w$ or $z,w,z$. For an integer $n\ge1$ and the $L$-th roots of unity $\xi$ (a fresh index), $L\ge n$, put

$$
U_\xi(z)=\frac{1}{\sqrt{Ln}}\sum_{q=0}^{n-1}(z\bar\xi)^q .
$$

 This column has norm one on the circle by discrete orthogonality. Given a fixed continuous contractive column $Q\in A^p$ (a $p$-component column), it is possible to have

<a id="equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data"></a>

$$
\sup_{(z,w)\in\mathbb T^2}
          \sum_\xi |U_\xi(z)|^2\|Q(\xi,w)-Q(z,w)\|^2
                              \quad\text{arbitrarily small}.
\tag{26.1.59}
$$

 Indeed for $|z-\xi|>\epsilon_0$ the sum of the weights there is at most $4/(n\epsilon_0^2)$. Use uniform continuity on the other terms and then large $n$. It suffices to take $L=n$. The two letters $U(z)$ followed by the block diagonal $Q(\xi,w)$ give a column close to $U(z)\otimes Q(z,w)$ on the torus. For an integer $m'\ge n-1$ use as a third letter the polynomial row with boundary entries $z^{m'}\overline{U_\xi(z)}$, tensored with $I_p$. The full word approximates $z^{m'}Q(z,w)$ uniformly on the closed bidisk by [(26.1.59)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data), Cauchy–Schwarz and the maximum principle. Each letter is individually contractive. All claims also apply with variables interchanged.

At each label $l$ we implement both functions below to arbitrarily small uniform error by three letters each.

<a id="equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data-2"></a>

$$
X_l,\qquad
       G_l=X_l\binom{c(Y_l)}{b(Y_l)}.
\tag{26.1.60}
$$

 For example take $m'=M$ and $Q=w^J\Delta\,(c(Y),b(Y))^{\mathsf T}$ for $G$. The modulus of continuity in $z$ in [(26.1.59)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data) is uniform in $M$ because the varying power $w^M$ is held fixed, and $J,\Delta,H_*,b,c$ have already been chosen. This also applies to $Q=w^J\Delta$. Take $M$ sufficiently large for $M\ge n-1$, as well as for the carrier requirements of [Proposition 26.1.7(ii)](#part-directional-tests-for-the-ordered-interior-angular-template). Substitute $z^{J_l},w^{J_l}$ for the two disk inputs. In the reverse order use $Y_l$ in place of $X_l$ for the common phase and $X_l$ instead of $Y_l$ inside $b,c$. Now the delay is $w^M$, and $Q$ has a uniform modulus of continuity in $w$. Both choices can use the same $M$. Throughout the rest of the proof the first order is used. To reverse it interchange the roles of the common phase and the gate parameter as just described, retaining the original $f_i,F,h_i$.

We also need a two-letter column at label $i$ for $Q=(F^\circ(X,Y))^{\mathsf T}$. This time [(26.1.59)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data) is applied **after** $M$ is fixed, with no third letter or bound on $n$. On the active circle at $r_i$, the output of the resulting two letters at powers $J_i$ is uniformly close to

<a id="equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data-3"></a>

$$
U(z^{J_i})\otimes f_i(x)^{\mathsf T} .
\tag{26.1.61}
$$

 Indeed the approximation on the torus extends to that circle with arbitrarily small additional error by taking $r$ close to one for the fixed finite functions. Likewise $U((r_i z)^{J_i})$ is close to $U(z^{J_i})$. This use of continuity concerns the original fixed functions, since $r_i^{J_i}=r$.

The ideal values of $G_l$ on the $i$-th sample circle are

<a id="equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data-4"></a>

$$
\begin{cases}
          (\chi_l,0)^{\mathsf T},&l<i,\\
          (0,1)^{\mathsf T},&l=i,\\
          (0,0)^{\mathsf T},&l>i .
       \end{cases}
\tag{26.1.62}
$$

 The expected errors in norm are arbitrarily small by [(26.1.58)](#equation-sharp-growth-for-ordered-coordinate-words-on-simultaneously-available-data), $|1-X_i|\le2\sqrt{|c(X_i)|}$, and $r_i^{J_l}\to0$ for $l>i$. At $s_i$ both entries are uniformly small for $l\ge i$, by the common phase and $s_i^{J_i}\to0$. For $l<i$ at $r_i$ the scalar $X_l$ itself is uniformly close to $\chi_l$. The approximations [(26.1.60)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data-2) retain all these estimates. They work in parallel on any number of orthogonal copies of the label spaces, using direct sums of the three letters. The norm error in such a sum is bounded by the maximum over the $k$ labels, hence its expected value by the sum of the $k$ expected errors. An identity on additional summands can be included at every letter.

<a id="part-sharp-growth-for-ordered-coordinate-words-the-upper-bounds-including-length-two"></a>

#### (iv) The upper bounds, including length two

The bound for $T_d$ from above is [(5.4.40)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-result-3) retained in [Proposition 26.1.7](#proposition-directional-tests-for-the-ordered-interior-laws). The lower bound $\lambda$ follows by using the constant word and normalizing inverse columns approaching $C_F$. For length one the Haar marginal and Parseval on disjoint radial intervals give $L_1\le1$. More generally, for any bidisk algebra column $B$ of norm at most one, the Haar sum is at most one. At total degree $n$ its multipliers $r_i^n-s_i^n$ are nonnegative and sum to at most one.

For a coordinate word with prefixes $B_j$, $B_0=v$, use the telescoping of [Proposition 5.4.5(vi)](dual-tests-and-two-coordinate-trace-costs.md#part-one-family-of-interior-laws-for-telescoping-by-prefixes). In changing the law on

$$
(A_j(r_i\,\cdot)-A_j(s_i\,\cdot))B_{j-1}(s_i\,\cdot)
$$

 the weighted and Haar norms differ by $o(1)$, uniformly in all dimensions. Indeed the low-radius column is uniformly approximated by a contractive Fejér mean of both degrees below $J_i$ since $J_i(1-s_i)\to\infty$. For this polynomial the unused variable has degree below $J_i$ in the squared norm and every nonconstant frequency of $\rho_i$ has both absolute indices at least $J_i$. Under Haar the displayed expression has square-sum norm over $i$ at most two by the difference identity for $B_j,B_{j-1}$, and at most one for $j=1$. Later factors at $r_i$ are contractions. The triangle inequality in the direct sum over $i$ gives $L_d^{1/2}\le2d-1+o(1)$ for each fixed $d$. It suffices to impose the resulting estimate with error $\eta$ in the square for $d\le 2\sqrt k$, since $L_d\le4k$ always.

For two letters write $B=b_2(w)a_1(z)$ with a contractive column $a_1$ and matrix $b_2$. In this paragraph subscripts $r,s$ denote dilation at $r_i,s_i$ of the indicated letter. Write the increment as $U+V$ with

$$
U=(b_2)_r((a_1)_r-(a_1)_s),\qquad
        V=((b_2)_r-(b_2)_s)(a_1)_s .
$$

 We have $\sum_i\|U\|_{2,i}^2\le1$ by the first marginal. For $V$ the preceding change of law applies. For the cross term one has

<a id="equation-sharp-growth-for-ordered-coordinate-words-on-the-upper-bounds-including-length-two"></a>

$$
\mathbb E_i\langle U,V\rangle
                  =\int\langle U,V\rangle\,dm_2+o(1).
\tag{26.1.63}
$$

 Indeed on each small square of side $2\pi/J_i$ freeze the occurrence of $(a_1)_s$ in $V$, with uniform error $o(1)$ by Cauchy. Move $(b_2)_r$ to the other side of the inner product by its adjoint. The result is a pairing of a function of the first angle with a function of the second, both bounded by two in Hilbert norm. The discrepancy for scalar products on the rescaled square is arbitrarily small by [(26.1.50)](#equation-directional-tests-for-the-ordered-interior-laws-angular-template).

For completeness the Hilbert version here follows by randomization with no dimension factor. For a standard complex Gaussian vector $g_0$ with independent entries of second moment one, express the pairing of $u,v$ as the expectation of the product of their scalar pairings with $g_0$, one conjugated. Truncate each scalar pairing to zero above modulus $A_0$. Each has fourth moment at most $2\cdot 2^4$, so the integrated truncation error under either probability is $O(1/A_0)$ by Cauchy–Schwarz. The truncated discrepancy is bounded by $A_0^2$ times the scalar tolerance. Choose $A_0$ first and the tolerance next. Each square has equal mass for the two laws, so summing gives [(26.1.63)](#equation-sharp-growth-for-ordered-coordinate-words-on-the-upper-bounds-including-length-two). This is an additional finite accuracy requirement on [(26.1.50)](#equation-directional-tests-for-the-ordered-interior-laws-angular-template), before the template is chosen.

Consequently

$$
\sum_i\|U+V\|_{2,i}^2
       \le 1+\sum_i\big(\|U+V\|_2^2-\|U\|_2^2\big)+o(1)
       \le 2+o(1).
$$

 This uses the same word at every radius, with no summation over its entries in the discrepancy constant. Also on each single circle,

$$
\mathbb E_i\langle B(r_i\,\cdot),B(s_i\,\cdot)\rangle
     =\int\langle B(r_i\,\cdot),B(s_i\,\cdot)\rangle\,dm_2+o(1).
$$

 Freeze $B(s_i\,\cdot)$ on the small squares and apply the same argument. Its squared norm likewise changes by $o(1)$. The real part of the displayed Haar integral is at least $\|B(s_i\,\cdot)\|_2^2$ by Parseval. Thus each weighted squared increment is at most $1+o(1)$, giving the stated upper bound also for $k=1$. The reverse order is identical with axes exchanged, and a single coordinate repeated reduces to length one.

<a id="part-sharp-growth-for-ordered-coordinate-words-the-first-two-lengths-from-below"></a>

#### (v) The first two lengths from below

The single monomial $z^{J_1}$ has first increment tending to one as $r\to1$ and $R$ increases. For $k\ge2$, fix $l=1$ and use two letters to form two output blocks. Apply [(26.1.59)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data) with $Q=(b(Y),c(Y))^{\mathsf T}$, now with $M$ already fixed. Use the inputs $z^{J_l},w^{J_l}$, multiply the entire first letter by $z^{J_l}$, and multiply the second output block by $w^{J_{l+1}}$ in the second letter. These are contractions. At $r_l$ the first block has norm near one in mean by [(26.1.58)](#equation-sharp-growth-for-ordered-coordinate-words-on-simultaneously-available-data)–[(26.1.59)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data) and continuity. At $s_l$ it has norm $o(1)$ by the first shift. At $r_{l+1}$ the second block has norm near one in mean by the earlier-label estimate in [(26.1.58)](#equation-sharp-growth-for-ordered-coordinate-words-on-simultaneously-available-data), continuity at the powers $J_l$ and $r_{l+1}^{J_{l+1}}=r$. At $s_{l+1}$ this block has norm $o(1)$ by its own shift. These two increments give $L_2\ge 2-o(1)$. This also proves that a single two-letter word can have excess over the aggregate Haar sum of at least $1-o(1)$.

For the actual mixed test there is a simple two-letter lower bound for every $k$. Start in the uniform unit vector on the $k$ labels and perform [(26.1.61)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data-3) diagonally by label. For $H$ use on block $l$ the analytic row with entries $h_l(x')U_\xi((x'_1)^{J_l})$, tensored with $I_m$, where $x'_1$ is the first coordinate. Its full operator norm is at most one by $\sum_l|h_l|\le1$. Under $\mathbb E_i$ at $r_i x$ all blocks except $i$ contribute total absolute value $o(1)$ by [(26.1.58)](#equation-sharp-growth-for-ordered-coordinate-words-on-simultaneously-available-data), and block $i$ gives

<a id="equation-sharp-growth-for-ordered-coordinate-words-on-the-first-two-lengths-from-below"></a>

$$
k^{-1/2}\mathbb E_i |f_i|^2+o(1)
                          \ \ge\ \delta^2/\sqrt k+o(1)
\tag{26.1.64}
$$

 in real part. Indeed $H$ pairs $U$ with its conjugate and $F$ with $\overline{f_i}^{\mathsf T}$. This calculation will be used again after increasing the amplitude on the active label.

For one letter, apply the ordinary disk corona theorem on the slices of $f=F^\circ(X,Y)$, as in the slice use of the theorem in [Proposition 19.2.6(v)](adaptive-disk-observations.md#part-constancy-of-adaptive-disk-observations-off-when-interpolation-selects-a-level). A finite common disk algebra bound exists. Indeed for any algebra row on the closed disk, dilate its bounded holomorphic inverse by a radius close to one. The scalar residual is bounded by the uniform dilation error of the row times the common holomorphic bound. Divide the dilated inverse by its product with the row when this residual is below $1/2$. For each of the finitely many roots $\xi$ choose a column $g_\xi$ with

$$
f(\xi,w)g_\xi(w)=1,\qquad
                  \|g_\xi\|_\infty\le C_{\rm disk}.
$$

 Use $B=k^{-1/2}\bigoplus_l U(z^{J_l})$ and take the $(l,\xi)$-th column of $H$ equal to

$$
h_l(x')U_\xi((x'_1)^{J_l})\,
                        g_\xi((x'_2)^{J_l})/C_{\rm disk}.
$$

 Even the sum of squared column norms is at most one. Choose the grid after $M$ using [(26.1.59)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data) for $f^{\mathsf T}$, then the inverses, and $r$ close enough to one for these finitely many continuous functions. On the $i$-th circle use [(26.1.58)](#equation-sharp-growth-for-ordered-coordinate-words-on-simultaneously-available-data) and replace the row by $f_i$ and block $i$'s powers by their boundary values. In the weighted sum with weights $|U_\xi(z^{J_i})|^2$, replacing $f(z^{J_i},w^{J_i})$ by $f(\xi,w^{J_i})$ costs $o(1)$ by [(26.1.59)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data) and the uniform inverse bound. The real part of the integral is thus $1/(C_{\rm disk}\sqrt k)+o(1)$. The symmetric construction uses inverses on the other family of disk slices.

<a id="part-sharp-growth-for-ordered-coordinate-words-a-contraction-on-increasing-sequences"></a>

#### (vi) A contraction on increasing sequences

Fix an integer $T\ge1$ with $32T^2\le k$ and set $N=16T$. For $1\le t\le T$ let $\mathcal H_t$ have orthonormal basis all sequences $p=(p_1,\ldots,p_t)$ in $\{1,\ldots,k\}$ with successive differences in $\{1,\ldots,N\}$. The following construction uses no knowledge of $i$ or of the sampling radius.

Start on $\mathcal H_1$ with the uniform vector and apply $G_{p_1}$ from [(26.1.60)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data-2), obtaining two copies of $\mathcal H_1$, called unmarked and marked in that order. Given two such vectors $(u,c')$ at length $t$, first extend the marked vector by prepending a label,

$$
(\mathcal D_t c')_{(a,p)}=N^{-1/2} X_a c'_p
                 \qquad(1\le p_1-a\le N).
$$

 This is the numerical contraction that distributes over the available predecessors with coefficients $N^{-1/2}$, followed by the diagonal actions $X_a$. Keep $u$ unchanged. Define the numerical contraction $P_t:\mathcal H_t\to\mathcal H_{t+1}$ by appending a label with the same coefficient $N^{-1/2}$ on every available child. Form

<a id="equation-sharp-growth-for-ordered-coordinate-words-on-a-contraction-on-increasing-sequences"></a>

$$
P_t u+(I-P_tP_t^*)\mathcal D_t c' .
\tag{26.1.65}
$$

 The row $[P_t,\ I-P_tP_t^*]$ has norm at most one because $A'=P_tP_t^*$ satisfies $A'+(I-A')^2\le I$. At the upper boundary a sequence may have fewer than $N$ available children, so $A'$ need not be a projection there. Apply $G_{p_{t+1}}$ to each resulting coordinate to obtain the two vectors of length $t+1$. At length $T$ keep only the marked vector.

Every operation can be made with contractive coordinate letters using the approximations in [(26.1.60)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data-2). Numerical contractions can be absorbed into neighboring letters. There are $T$ gates and $T-1$ prepending operations with three letters each. Adjacent end and initial $z$-letters combine, giving at most $4T-1$ alternating letters starting and ending in $z$. Appending [(26.1.61)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data-3) on the final label then requires at most $4T$ letters in total. All copies of a given operation run in parallel.

For analysis on the $i$-th sample circle at $r_i$, replace each gate by [(26.1.62)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data-4), and the prepended phases by $\chi_a$ for $a<i$. At all other prepended labels one may retain the true scalar $X_a(r_i x)$, since the ideal marked inputs end at $i$ and use only predecessors below $i$. The ideal operations are still contractions. The expected norm error at the output is $o(1)$ by telescoping the finite product, using [(26.1.58)](#equation-sharp-growth-for-ordered-coordinate-words-on-simultaneously-available-data), [(26.1.60)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data-2) and [(26.1.62)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data-4). At $s_i$ the actual marked output restricted to sequences ending at $i$ has norm $o(1)$ just by the final gate. This last assertion uses no approximation for the preceding states there.

Write $a_t=k^{-1/2}N^{-(t-1)/2}$. The ideal unmarked entries vanish unless $p_t<i$, and marked entries vanish unless $p_t=i$. On these supports respectively write them as

$$
a_t u_t(p)\prod_{j=1}^t\chi_{p_j},
   \qquad
   a_t c_t(p)\prod_{j=1}^{t-1}\chi_{p_j}.
$$

 The numbers $u_t,c_t$ are real, depending also on $i$. Initially $u_1=c_1=1$ on their respective supports. For an unmarked prefix $p$ let $p^-=(p_2,\ldots,p_t)$, empty at $t=1$. The exact recurrence for available children is

<a id="equation-sharp-growth-for-ordered-coordinate-words-on-a-contraction-on-increasing-sequences-2"></a>

$$
\begin{aligned}
    u_{t+1}(p,q)
       &=u_t(p)-N^{-1}\mathbf1_{\{i-p_t\le N\}}c_t(p^-,i),
                       && q<i,\\
    c_{t+1}(p,i)&=u_t(p)+(1-N^{-1})c_t(p^-,i).
 \end{aligned}
\tag{26.1.66}
$$

 The indicated term in the first line is zero without evaluating $c_t$ on an inadmissible sequence. To check the formulas, the prepended vector among the children of $p$ is supported only at child $i$, if it is available. Its phase product, including the prepended phase, is exactly $\prod_{j=1}^t\chi_{p_j}$. The operator $P_tP_t^*$ on siblings has every entry $1/N$, even at the upper boundary. Subtracting it and then applying [(26.1.62)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data-4) proves both formulas. In particular, no inverse of a phase multiplier was used.

<a id="part-sharp-growth-for-ordered-coordinate-words-estimating-the-loss"></a>

#### (vii) Estimating the loss

Restrict now to labels

$$
i>(T-1)N ,
$$

 at least half the labels. For every $t\le T$ all $N^{t-1}$ backward choices from $i$ are available. Use $\mathbf E$ for the uniform average over such sequences, equivalently taking successive backward differences independent and uniform on $1,\ldots,N$. This is an average over coordinates of the vectors, independent of the angular expectation. Put

$$
D_t'=\mathbf E|c_t-t|,\qquad A_t'=\mathbf E|c_t|.
$$

 For a backward sequence $(p_1,\ldots,p_t,i)$ of length $t+1$, [(26.1.66)](#equation-sharp-growth-for-ordered-coordinate-words-on-a-contraction-on-increasing-sequences-2) gives

$$
|u_t(p)-1|\le
       \frac1N\sum_{j=1}^{t-1}
          \mathbf1_{\{i-p_j\le N\}}|c_j(p_2,\ldots,p_j,i)| .
$$

 For $j=1$ the coefficient is $c_1(i)$. For $j\ge2$, $i-p_j$ is the sum of $t+1-j$ independent differences. At $1\le a\le N$ its probability is

$$
N^{-(t+1-j)}\binom{a-1}{t-j}
                         \le\frac{1}{N(t-j)!}
$$

 by counting compositions into positive parts. Earlier backward differences used in $c_j$ are independent of this sum. Compared to the usual backward law for $c_j$, the first backward difference therefore costs at most $1/(t-j)!$ in the expectation with the indicator. For $j=1$ sum the same estimate in $a$. Applying the second recurrence with the suffix of length $t$, which has the usual backward law, gives

$$
D_{t+1}'\le D_t'+\frac1N\sum_{j=1}^t\frac{A_j'}{(t-j)!}
               \le D_t'+\frac eN\max_{j\le t} A_j'.
$$

 Since $D_1'=0$ and $A_j'\le j+D_j'$, induction gives $D_t'\le t/2$ for $t\le T$. Indeed each induction increment is at most $3et/(2N)<1/2$. In particular

<a id="equation-sharp-growth-for-ordered-coordinate-words-on-estimating-the-loss"></a>

$$
\mathbf E c_T\ge T/2 .
\tag{26.1.67}
$$

 As direct checks, $c_2=2-1/N$, and $c_3=3-3/N+1/N^2$ minus $1/N$ when the two backward differences sum to at most $N$. The mean in [(26.1.67)](#equation-sharp-growth-for-ordered-coordinate-words-on-estimating-the-loss) controls the signed coefficient needed in the mixed test.

A separate numerical diagnostic uses a small example outside the asymptotic parameter restriction. Put $k=20,\ i=14,\ N=4$, set all $\chi_a=1$, start with entries $1/\sqrt{20}$ and use the ideal gates. For each step prepend on the marked entries, subtract the sum of the prepended entries over each sibling set divided by four from each such entry, and add half the corresponding unmarked parent entry. Keep children below 14 as unmarked and children at 14 as marked. Multiplying the mean marked entry by $\sqrt{20}\,2^{t-1}$ gives $1,\ 1.75,\ 2.21875,\ 2.484375$ for $t=1,2,3,4$. This small finite computation checks the bookkeeping of [(26.1.65)](#equation-sharp-growth-for-ordered-coordinate-words-on-a-contraction-on-increasing-sequences), independently of the estimate.

For each of the selected $i$, the ideal marked vector at $r_i$ has norm $(\mathbf E|c_T|^2/k)^{1/2}\ge T/(2\sqrt k)$, independent of the angular variables. On the subspace of sequences ending at $i$ the vector at $s_i$ is negligible, and the approximation at $r_i$ has small expected error. By the triangle inequality and Jensen,

<a id="equation-sharp-growth-for-ordered-coordinate-words-on-estimating-the-loss-2"></a>

$$
L_{4T-1}\ge T^2/8-o(1).
\tag{26.1.68}
$$

 One and the same word was used for every $i$.

<a id="part-sharp-growth-for-ordered-coordinate-words-the-correlation-lower-bound"></a>

#### (viii) The correlation lower bound

Use the marked output followed by [(26.1.61)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data-3) on its final label. Denote the components of the input to $H$ by sequence $p$ of length $T$, root $\xi$ and a vector in $\mathbb C^m$. Let $H$ be zero on sequences whose last label $i=p_T$ does not satisfy $i>(T-1)N$. On the others use the scalar block times $I_m$

<a id="equation-sharp-growth-for-ordered-coordinate-words-on-the-correlation-lower-bound"></a>

$$
h_i(x')\,N^{-(T-1)/2}
            \left(\prod_{j<T} X_{p_j}(x')\right)
                            U_\xi((x'_1)^{J_i}) I_m .
\tag{26.1.69}
$$

 This belongs to the bidisk algebra. Its operator norm is at most one by summing the squared scalar coefficients, using the at most $N^{T-1}$ paths per final label, the column norm of $U$, and $\sum_i|h_i|\le1$.

On the $i$-th sampled circle the ideal marked output is supported only on the sequences ending at $i$. All errors in passing to the ideal output in the mixed integral are $o(1)$, by the expected norm estimate of [Proposition 26.1.8(vi)](#part-sharp-growth-for-ordered-coordinate-words-a-contraction-on-increasing-sequences) and contractivity of $F,H$ and the two appended letters. For a selected $i$ the phases in [(26.1.69)](#equation-sharp-growth-for-ordered-coordinate-words-on-the-correlation-lower-bound) may be replaced by $\chi_{p_j}$, the root column by $U(z^{J_i})$, the gate $h_i$ by one, and $F$ by $f_i$ with total expected error $o(1)$. This uses [(26.1.58)](#equation-sharp-growth-for-ordered-coordinate-words-on-simultaneously-available-data), the fixed number of phases and the same continuity choices as in [Proposition 26.1.8(iii)](#part-sharp-growth-for-ordered-coordinate-words-disk-letters-for-the-data). The $N^{-(T-1)/2}$ factor bounds the row norm of errors across the paths by the maximum per-path error before that factor. By [(26.1.61)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data-3) the ideal result after pairing $U$ with its conjugate and the phases with their conjugates is

$$
\frac{1}{\sqrt k}\,(\mathbf E c_T)\,
                                       \mathbb E_i|f_i|^2 .
$$

 For the other $i$ the ideal result is zero. The signed bound [(26.1.67)](#equation-sharp-growth-for-ordered-coordinate-words-on-estimating-the-loss) and the gap give

<a id="equation-sharp-growth-for-ordered-coordinate-words-on-the-correlation-lower-bound-2"></a>

$$
T_{4T}\ge\frac{\delta^2 T}{4\sqrt k}-o(1).
\tag{26.1.70}
$$

 The row $H$ is a single analytic test at all scales. The analysis used the label $i$ to compute its integral only.

For $d\ge2$ put $T=\lfloor\min(d/4,\sqrt{k/32})\rfloor$. If $T\ge1$, then $T\ge\min(d,\sqrt k)/12$. Use [(26.1.68)](#equation-sharp-growth-for-ordered-coordinate-words-on-estimating-the-loss-2) and [(26.1.70)](#equation-sharp-growth-for-ordered-coordinate-words-on-the-correlation-lower-bound-2). Otherwise $\min(d,\sqrt k)<6$ and the single monomial and [(26.1.64)](#equation-sharp-growth-for-ordered-coordinate-words-on-the-first-two-lengths-from-below) suffice. All needed lower-bound constructions concern just finitely many $T$ for fixed $k$. The reverse order uses the same backward averages and the reverse implementation in [Proposition 26.1.8(iii)](#part-sharp-growth-for-ordered-coordinate-words-disk-letters-for-the-data). Choose the design errors sufficiently small for [(26.1.57)](#equation-sharp-growth-for-ordered-coordinate-words-on-quantifiers-and-conclusions), using the slack in $1/2000,1/100$ and the prescribed $\eta$. Explicitly, first impose the scalar tolerance in [(26.1.63)](#equation-sharp-growth-for-ordered-coordinate-words-on-the-upper-bounds-including-length-two) and the tolerances in [Proposition 26.1.7](#proposition-directional-tests-for-the-ordered-interior-laws), then the gate concentration in [(26.1.58)](#equation-sharp-growth-for-ordered-coordinate-words-on-simultaneously-available-data), then the template with $M$ large for [(26.1.60)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data-2), then the remaining finite approximations in [(26.1.59)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data) and [(26.1.61)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data-3) and the disk inverses in [Proposition 26.1.8(v)](#part-sharp-growth-for-ordered-coordinate-words-the-first-two-lengths-from-below), then $r$, and finally $R$. Each earlier step can satisfy any finite target error required for the bounded products, since their lengths and the number of labels are bounded in terms of $k$. This proves the simultaneous conclusions.

<a id="part-sharp-growth-for-ordered-coordinate-words-scope"></a>

#### (ix) Scope

The difference between two and many letters persists even though the usual Haar increments of the whole word have square sum at most one. An operator-valued martingale estimate that implied an absolute $O(d)$ upper bound under just the hypotheses of [Proposition 26.1.7](#proposition-directional-tests-for-the-ordered-interior-laws) would contradict [(26.1.68)](#equation-sharp-growth-for-ordered-coordinate-words-on-estimating-the-loss-2) as $T\to\infty$. Likewise an upper bound $\lambda+C\sqrt{d/k}+o(1)$ for the mixed tests on all these templates would contradict [(26.1.70)](#equation-sharp-growth-for-ordered-coordinate-words-on-the-correlation-lower-bound-2) **under hypothetical failure** by taking $\lambda\to0$ and $T$ comparable to $\sqrt k$. Without such a hypothesis the positive baseline in the mixed estimate must be kept.

This construction uses the two concentrated analytic phases with widely separated carrier degrees in [Proposition 26.1.8(iii)](#part-sharp-growth-for-ordered-coordinate-words-disk-letters-for-the-data) and radii close enough to one for the chosen finite letters. It leaves open whether another choice of laws can preclude the same growth. One can ask whether the three-letter approximation of the gate in [(26.1.60)](#equation-sharp-growth-for-ordered-coordinate-words-on-disk-letters-for-the-data-2) survives when the angular modulation degree in each variable is comparable to, or much larger than, the available analytic delay in that variable, while preserving the shifted annihilation in [(5.4.42)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent-2). No conclusion on unrestricted approximation or the strict corona endpoint follows here.

<a id="section-interpolation-on-retained-children"></a>

## 26.2. Interpolation on retained children

In an ordered interpolation tree one may retain many children at each step. The state on the resulting orbit and the cost of retaining children give a quantitative comparison with unrestricted interpolation. The conclusion concerns this model of repeated choices.

<a id="proposition-state-spectra-on-interior-root-orbits"></a>

### Proposition 26.2.1. State spectra on interior root orbits

We test passive realizations against the interior probabilities of [Proposition 5.4.5](dual-tests-and-two-coordinate-trace-costs.md#proposition-one-family-of-interior-laws-for-ordered-words-of-every). At each sample one may choose the better coordinate, after observing both, and remove a low dimensional subspace separately on every orbit of rotations. A small remaining state in that coordinate bounds the mixed correlation. We also construct an obstruction. For a nonconstant initial parent the resulting parent can have nearly full state rank on both orbits through most samples, with a quantitative lower bound on the singular values. This occurs even with a constant right inverse of bounded norm.

<a id="part-state-spectra-on-interior-root-orbits-setup-and-statements"></a>

#### (i) Setup and statements

Use $A=A(\mathbb D^2)$, Euclidean and Hilbert norms, operator norms, and normalized angular Haar measures. Take $m\ge1,\ 0<\delta<1$. All parents are rows in $A^{1\times m}$ with $\delta\le|F|\le1$ on the **closed** bidisk. Write $C_F=\inf_{FG=1}\|G\|_\infty$ over algebra columns. Given $F_*,\ k\ge1,\ 0<\alpha<1,\ \epsilon>0$, use the construction [(5.4.39)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-result-2)–[(5.4.42)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent-2) with $\lambda=1/C_{F_*}$. We have $C_F\le C_{F_*}$ and, with one choice of parameters before the tests below,

<a id="equation-state-spectra-on-interior-root-orbits-setup-and-statements"></a>

$$
\nu=\frac1k\sum_i \operatorname{law}_{\mu_i}(r_i x),
  \quad x=(\zeta,\omega),\quad
  d\mu_i=\rho_0(\zeta^{J_i},\omega^{J_i})\,dm_2,\quad
  J_i=R^i,\quad r_i=\exp(-\theta/(D J_i))>1-\alpha .
\tag{26.2.1}
$$

 Here $1\le i\le k$, the positive trigonometric probability density $\rho_0$ has both marginals Haar, and $D\ge1$ bounds its two degrees and those of $V_0$ in [(5.4.41)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent). We can keep [(5.4.40)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-result-3) for any prescribed finite strip width. Write $\mathbb E$ for the average over $i$ uniform and $x\sim\mu_i$.

Take any contractive column $B\in A^n$ and matrix $H\in A^{m\times n}$ of operator norm at most one, with no bound on $n$. Fix $i,x$, put $J=J_i$, and choose a coordinate $q$ from $z,w$. Write $\xi=x_q$ for its phase. Its orbit has that phase replaced by $\xi\exp(2\pi\mathrm i l/J)$, $0\le l<J$, keeping the other phase fixed. This is the uniform conditional law given the other phase and $\xi^J$, directly by invariance of $\mu_i$ under all the rotations.

Freeze the other coordinate of $B$ at its sampled value. Use **any** passive realization in the variable $t$ of coordinate $q$,

<a id="equation-state-spectra-on-interior-root-orbits-setup-and-statements-2"></a>

$$
U=\begin{pmatrix}a&b\\c&d\end{pmatrix}:
     \mathbb C\oplus\mathcal E\longrightarrow
                   \mathbb C^n\oplus\mathcal E,\qquad \|U\|\le1,
  \quad s(t)=(I-t d)^{-1}c,\qquad B(t)=a+t b s(t).
\tag{26.2.2}
$$

 The space may be infinite dimensional. The data may depend on the orbit but are the same for its $J$ points. Denote $s_q=s(r_i\xi)$. Select a finite dimensional subspace $L_q\subset\mathcal E$ per orbit, of dimension $e_q$. Use measurable data in expectations, for instance measurable operators and projections on separable spaces. Assertions on a given good set below hold for **all** realizations there, with no measurability issue.

The first estimate is

<a id="equation-state-spectra-on-interior-root-orbits-setup-and-statements-3"></a>

$$
\boxed{\displaystyle
 \left|\int F H\overline B\,d\nu\right|
 \le \lambda+\epsilon+\sqrt{2/k}
   +\left(\mathbb E\,
     \frac{4(e_z+e_w)+\min_{q=z,w}\operatorname{dist}(s_q,L_q)^2}
          {J_i}\right)^{1/2}.}
\tag{26.2.3}
$$

 The overline is entrywise. For a single axis omit the other rank and the minimum, and replace $\sqrt{2/k}$ by $1/\sqrt k$. The pointwise choice in the minimum does not have to be analytic. For instance a rule may use both states or switch coordinates on different points of the very same orbit. All of this bounds a single analytic test. No column is assembled by the rule.

For the second assertion put $B=F^{\mathsf T}$. On a $q$-orbit define the operator $S_q:\mathbb C^J\to\mathcal E$ by its columns

<a id="equation-state-spectra-on-interior-root-orbits-setup-and-statements-4"></a>

$$
S_q e_l=J^{-1/2}s(r_i\xi e^{2\pi\mathrm i l/J}),
                         \qquad 0\le l<J .
\tag{26.2.4}
$$

 Here $e_l$ denotes a standard basis vector. Put $\Delta=\operatorname{diam} F_*(\mathbb T^2)$. If $\Delta>0$, for every $0<\tau<1$ we can choose the construction also to give the following for **each** $i$ and **every** $h>0$. On a measurable set of $\mu_i$-probability at least

$$
1-\tau-24h/\Delta,
$$

 for **both** $q$ through the sampled point and **every** passive realization [(26.2.2)](#equation-state-spectra-on-interior-root-orbits-setup-and-statements-2),

<a id="equation-state-spectra-on-interior-root-orbits-setup-and-statements-5"></a>

$$
\#\{j:\sigma_j(S_q)\ge h\}\ \ge (1-\tau)J_i .
\tag{26.2.5}
$$

 The singular values include multiplicities and zeros up to $J_i$. One choice of the law serves all thresholds. Also $\Delta\ge\delta-\lambda$. We give the additional choices in [Proposition 26.2.1(v)](#part-state-spectra-on-interior-root-orbits-keeping-the-parent-close-to-a-chosen-background-in-haar). The background value at the end of [(5.4.46)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-using-all-scales-in-one-parent-2) is free here.

<a id="part-state-spectra-on-interior-root-orbits-realizations-and-a-contraction-on-the-list-of-prefixes"></a>

#### (ii) Realizations and a contraction on the list of prefixes

For a disk column $B$ as above the kernel

$$
\frac{1-B(u)^*B(t)}{1-t\bar u}
$$

 is positive. Indeed multiplication by $B^{\mathsf T}$ from vector to scalar Hardy space is a contraction by boundary integration, and applying $I-MM^*$ for this multiplier to kernel vectors gives the Gram inequality. Realize the kernel by vectors $s(t)$ with inner product linear in the first argument. The identity of Gram matrices gives an isometry taking $(1,t s(t))$ to $(B(t),s(t))$ on their closed span. Extend by zero on its orthogonal complement. Its blocks give [(26.2.2)](#equation-state-spectra-on-interior-root-orbits-setup-and-statements-2) by the geometric series. This also applies on the open disk by the circle norm bounds.

In a joint Schur–Agler realization, first apply a constant contraction to $(1,z s_z,w s_w)$ to obtain $(B,s_z,s_w)$. Such a contraction is obtained by conjugating the Gram construction in [Proposition 8.6.5(i)](delayed-division-and-powers.md#part-the-agler-defect-at-two-moving-an-unconditional-isometric-identity), [(8.6.29)](delayed-division-and-powers.md#equation-the-agler-defect-at-two-moving-scales-an-unconditional-isometric-identity) for the row $B^{\mathsf T}$. To leave only the $w$-state, impose the first feedback equation with $z$ frozen. For each external and $w$-state input its solution exists uniquely since $|z|<1$. Cancel the state norms in the contraction inequality, dropping the nonnegative term $(1-|z|^2)\|s_z\|^2$ on the output side. This gives the contraction in [(26.2.2)](#equation-state-spectra-on-interior-root-orbits-setup-and-statements-2) with the original $w$-state at equilibrium. The other elimination works in the same way. Thus [(26.2.3)](#equation-state-spectra-on-interior-root-orbits-setup-and-statements-3) and [(26.2.5)](#equation-state-spectra-on-interior-root-orbits-setup-and-statements-5) apply to the original joint states. The proofs need only the slice representations.

For the chosen slice let $B^q_{<j}$ denote truncation to powers $0,\ldots,j-1$ in $t$, with the other variable untouched. The geometric series gives

$$
B(t)-B^q_{<j}(t)=t^j b d^{j-1}s(t),\qquad j\ge1 .
$$

 Define

$$
O v=(r_i^j b d^{j-1}v)_{j=1}^J,\qquad
   W_\xi y=J^{-1/2}(\xi^{-j}y)_{j=1}^J .
$$

 The first operator is contractive by telescoping $\|b v\|^2\le\|v\|^2-\|d v\|^2$. The second is an isometry, and its ranges on the $J$ different phases form an orthogonal decomposition of $(\mathbb C^n)^J$ by the finite Fourier identity. Hence for any vector $u\in\mathbb C^n$,

<a id="equation-state-spectra-on-interior-root-orbits-realizations-and-a-contraction-on-the"></a>

$$
\left\|O s_q/\sqrt J-W_\xi(B(r_i x)-u)\right\|^2
        =\frac1J\sum_{j=1}^J\|B^q_{<j}(r_i x)-u\|^2 .
\tag{26.2.6}
$$

 The same identity holds with any target $y$ in place of $B(r_i x)-u$ by putting $u=B(r_i x)-y$. The truncations individually need no supremum bound.

<a id="part-state-spectra-on-interior-root-orbits-a-common-low-column-for-both-lists-of-prefixes"></a>

#### (iii) A common low column for both lists of prefixes

Set $r_0=0,\ s_i'=(1+r_{i-1})/2,\ N_i=\lfloor J_i/\sqrt R\rfloor$. These $s_i'$ are radii. Take the double Fejér polynomial $P_i$ of $B(s_i'\,\cdot)$ of degrees $N_i$. It is a contraction. For fixed preceding parameters and $R\to\infty$,

$$
\sup_i\|B(s_i'\,\cdot)-P_i\|_\infty=o(1),\qquad
  \sum_i\|B(r_i\,\cdot)-B(s_i'\,\cdot)\|_2^2\le1
$$

 uniformly in $B,n$, with Haar second norms. These are [Proposition 5.4.5(vi)](dual-tests-and-two-coordinate-trace-costs.md#part-one-family-of-interior-laws-for-telescoping-by-prefixes) with our degree choice, since $J_i(1-s_i')\ge R(1-r)/2$ for $r=e^{-\theta/D}$, and the radii intervals are disjoint for large $R$. The second estimate is Parseval applied to the nonnegative radial multiplier increments whose sum at each degree is at most one.

Let $E_q(i,x)$ denote the square root of the right side of [(26.2.6)](#equation-state-spectra-on-interior-root-orbits-realizations-and-a-contraction-on-the) for $u=P_i(x)$. Every squared term has frequencies in $q$ of absolute value $<J_i$. The nonconstant frequencies of $\rho_i=d\mu_i/dm_2$ have both absolute indices at least $J_i$. Thus its integral under $\mu_i$ is exactly its Haar integral, even with no cutoff on the other variable. Under Haar the sharp truncation is orthogonal. In the decomposition

$$
B^q_{<j}(r_i\,\cdot)-P_i
  = [B(r_i\,\cdot)-P_i]^q_{<j} - [P_i]^q_{\ge j}
$$

 the two terms are orthogonal and the second vanishes for $j>N_i$. Therefore

<a id="equation-state-spectra-on-interior-root-orbits-a-common-low-column-for-both"></a>

$$
\big(\mathbb E E_q^2\big)^{1/2}
                           \le 1/\sqrt k+o(1) .
\tag{26.2.7}
$$

 Indeed the extra averaged squared cost is at most $\sup_i N_i/J_i\le R^{-1/2}$.

For each $i$ we have

$$
\left|\int (F H)(r_i x)\overline{P_i(x)}\,d\mu_i(x)\right|
                  \le\lambda+\gamma+C\theta\log(e/\theta).
$$

 As in [Proposition 5.4.5(vii)](dual-tests-and-two-coordinate-trace-costs.md#part-one-family-of-interior-laws-for-returning-to-the-shifted-test) [(5.4.50)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-returning-to-the-shifted-test), move the radial product Poisson smoothing to $\rho_i\overline{P_i}$, of first norm at most one and both degrees at most $2D J_i$. The first-norm change is at most $C\theta\log(e/\theta)$ by the trigonometric translation bound there. The remaining torus pairing can replace $F\rho_i$ by $F\rho_i-V_i$, since each frequency of $V_i$ has one positive index at least $J_i>N_i$, and $H$ is analytic. Now apply [(5.4.42)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent-2). There is no degree bound on $F,H$.

<a id="part-state-spectra-on-interior-root-orbits-removing-states-before-selecting-an-axis"></a>

#### (iv) Removing states before selecting an axis

On each orbit let $Q_q$ project orthogonally onto $O L_q$. Then

$$
\mathbb E_{\rm orbit}\|Q_q W_\xi\|_{\rm op}^2
         \le \mathbb E_{\rm orbit}\|Q_q W_\xi\|_{\rm HS}^2
         =\operatorname{rank}(Q_q)/J\le e_q/J
$$

 by the orthogonal decomposition in [Proposition 26.2.1(ii)](#part-state-spectra-on-interior-root-orbits-realizations-and-a-contraction-on-the-list-of-prefixes). For $y=B(r_i x)-P_i(x)$ split $W_\xi y$ by this projection. Its first part has norm at most $2\|Q_q W_\xi\|_{\rm op}$. In the orthogonal complement use [(26.2.6)](#equation-state-spectra-on-interior-root-orbits-realizations-and-a-contraction-on-the) and contractivity of $O$. The triangle inequality on the two components gives

$$
|y|\le
    \sqrt{4\|Q_q W_\xi\|_{\rm op}^2+
                      \operatorname{dist}(s_q,L_q)^2/J}
                      +E_q(i,x) .
$$

 Use the axis with smaller squared distance, bounding the leverage term by the sum of the two squared operator norms and the last error by $(E_z^2+E_w^2)^{1/2}$. Take expectations using Cauchy–Schwarz, the orbit identity and [(26.2.7)](#equation-state-spectra-on-interior-root-orbits-a-common-low-column-for-both). Since $\|F H\|\le1$, the preceding low-column pairing proves [(26.2.3)](#equation-state-spectra-on-interior-root-orbits-setup-and-statements-3). For one coordinate use only its terms throughout.

Choose $\gamma,\theta$ sufficiently small and $R$ sufficiently large for the additive errors to total less than $\epsilon$. These requirements can be imposed alongside the choices in [Proposition 5.4.5(vii)](dual-tests-and-two-coordinate-trace-costs.md#part-one-family-of-interior-laws-for-returning-to-the-shifted-test). In particular neither rank nor state norm enters the choices. If an expectation on the right diverges the inequality is vacuous.

For the one-axis estimate the infimum of its squared state and rank term is exactly

<a id="equation-state-spectra-on-interior-root-orbits-removing-states-before-selecting-an-axis"></a>

$$
\mathbb E\left[\frac1J
                    \sum_{l=1}^J\min(4,\sigma_l(S_q)^2)\right] .
\tag{26.2.8}
$$

 Indeed the conditional squared distance averaged before division by $J$ is $\|(I-P_{L_q})S_q\|_{\rm HS}^2$. In an eigenbasis of $S_q S_q^*$, a projection can save at most the sum of the eigenvalues on the selected directions, with fractional weights between zero and one of sum at most its rank. Subtract the rank price 4 per direction. The spectral projection above 4 realizes the optimum, measurable for measurable orbit data by bounded approximation of the spectral cutoff. One can take projections on the finite span of the orbit columns. In the two-axis estimate one must retain the minimum **inside** the expectation for the pointwise choice.

Equivalently, for fixed realizations the infimum in the two-axis version is

$$
\inf_{\chi_z+\chi_w=1,\ \chi_q\ge0}
  \mathbb E\left[\frac1J\sum_{q=z,w}\sum_{l=1}^J
       \min\big(4,\sigma_l(S_q D_q^{1/2})^2\big)\right],
$$

 where the $\chi_q$ are measurable on samples and $D_q$ is diagonal with their respective $\chi_q$-values on the columns' orbit points. To see this, replace the pointwise minimum by the weighted sum of squared distances and first minimize over the selectors. The smaller distance can be chosen measurably, including ties. Equally one may first minimize over the subspaces, using [(26.2.8)](#equation-state-spectra-on-interior-root-orbits-removing-states-before-selecting-an-axis) on the weighted lists since the conditional squared costs are now $\|(I-P_{L_q})S_q D_q^{1/2}\|_{\rm HS}^2$. These are two orders of taking an infimum over a product of choices. Restricting the selectors to zero and one leaves the infimum unchanged.

**Mixtures.** For a finite probability list $p_l$ and separate contractive columns $B_l$, take the single test column $(\sqrt{p_l}B_l)_l$ with an arbitrary compatible analytic matrix contraction $H$. In [(26.2.3)](#equation-state-spectra-on-interior-root-orbits-setup-and-statements-3) the squared state and rank term under the radical may be replaced by the $p_l$-average of those quantities for the **individual** columns, with independent choices of axis per column per point. Indeed the low polynomials are the corresponding weighted stack, so the low pairing estimate is unchanged. Stack the pointwise bounds in [Proposition 26.2.1(iv)](#part-state-spectra-on-interior-root-orbits-removing-states-before-selecting-an-axis) with weights $\sqrt{p_l}$ and apply the Hilbert triangle inequality in the list and the sample variable. The summed squared errors from [(26.2.7)](#equation-state-spectra-on-interior-root-orbits-a-common-low-column-for-both) are at most $2/k+o(1)$ by uniformity. This avoids charging unweighted ranks in a direct sum. It does not allow the weights $p_l$ themselves to be arbitrary functions of the sample.

<a id="part-state-spectra-on-interior-root-orbits-keeping-the-parent-close-to-a-chosen-background-in-haar"></a>

#### (v) Keeping the parent close to a chosen background in Haar norm

We prove [(26.2.5)](#equation-state-spectra-on-interior-root-orbits-setup-and-statements-5) by refining the choices of [Proposition 5.4.5(ii)](dual-tests-and-two-coordinate-trace-costs.md#part-one-family-of-interior-laws-for-a-common-angular-template-and-infrequent-peaks)–[Proposition 5.4.5(iv)](dual-tests-and-two-coordinate-trace-costs.md#part-one-family-of-interior-laws-for-using-all-scales-in-one-parent). Use its norming probability $\sigma$ for $F_*$, so $\left|\int F_*\,d\sigma\right|\le\lambda$ by [(24.4.46)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators) as recalled there. For any fixed torus value of $F_*$, the norm of its difference from this mean is at most $\Delta$ and at least $\delta-\lambda$, as asserted.

Choose a row $u\in F_*(\mathbb T^2)$ satisfying

<a id="equation-state-spectra-on-interior-root-orbits-keeping-the-parent-close-to-a"></a>

$$
\sigma\{|F_*-u|\le a\}\le12 a/\Delta
                                      \qquad(a>0).
\tag{26.2.9}
$$

 Indeed choose a value $u_0$ at one end of a diameter. The continuous function $|F_*-u_0|$ takes all values of $[0,\Delta]$ by connectedness. For its law $\pi$ under $\sigma$, some $t$ in this interval satisfies $\pi([t-a,t+a])\le12 a/\Delta$ for all $a>0$. Otherwise at each center enlarge a violating interval slightly to an open one retaining strict violation. From a finite cover of the interval by these, greedily take longest intervals disjoint from those already chosen. Their triples cover the whole interval, but their lengths sum to at most $\Delta/6$ by the probability bound. This is impossible. Take $u$ with $|u-u_0|=t$ and use the reverse triangle inequality.

Given arbitrarily small $b_0>0$ and $\kappa>0$, the construction can impose, for each $i$,

<a id="equation-state-spectra-on-interior-root-orbits-keeping-the-parent-close-to-a-2"></a>

$$
\begin{aligned}
  &\|F-u\|_{L^2(dm_2)}<\kappa,\qquad
      \|F(r_i\,\cdot)-Y_i\|_{L^2(\mu_i)}<\kappa,\\
  &\mu_i\{|Y_i-u|\le a\}
            \le 12(a+2 b_0)/\Delta+\kappa\quad (0\le a\le 2),\\
  &Y_i(x)=F^\circ\big(\Pi(\zeta^{J_i},\omega^{J_i})\big).
 \end{aligned}
\tag{26.2.10}
$$

 Here $Y_i$ is a row, using [Proposition 5.4.5](dual-tests-and-two-coordinate-trace-costs.md#proposition-one-family-of-interior-laws-for-ordered-words-of-every)'s $F^\circ=F_*(\xi_1^{-1},\xi_2^{-1})$ and map $\Pi=(X,Y)$. The $\xi_j$ in this paragraph are the disk automorphisms of [Proposition 5.4.5(ii)](dual-tests-and-two-coordinate-trace-costs.md#part-one-family-of-interior-laws-for-a-common-angular-template-and-infrequent-peaks). The row is constant on each orbit in either coordinate.

Here are details of the parameter order for [(26.2.10)](#equation-state-spectra-on-interior-root-orbits-keeping-the-parent-close-to-a-2).

1. At the terminal position $k+1$ in [(5.4.46)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-using-all-scales-in-one-parent-2) use the two coordinates of a torus point mapping to $u$, in place of the two zeros. Every subsequent step is still contractive. The comparison in [Proposition 5.4.5(iv)](dual-tests-and-two-coordinate-trace-costs.md#part-one-family-of-interior-laws-for-using-all-scales-in-one-parent) to the active inverse maps at position $i$ used only contractivity of later gates. To compare instead to the terminal point, telescope through **all** positions, at cost at most the sum of the $g$ terms from that section in each coordinate. Their Haar integrals are $\int g\,dm$, since the two components of $\Pi$ are inner and zero at zero. These integrals can be made arbitrarily small before the automorphisms are selected. Uniform continuity of $F_*$ and boundedness by one give the first bound of [(26.2.10)](#equation-state-spectra-on-interior-root-orbits-keeping-the-parent-close-to-a-2).

2. More precisely choose a tolerance $\beta>0$ for the sum of the two input distances in expectation so that a cost below $\beta$ gives both the error required in [Proposition 5.4.5(ii)](dual-tests-and-two-coordinate-trace-costs.md#part-one-family-of-interior-laws-for-a-common-angular-template-and-infrequent-peaks) and an output second norm below $\kappa$. This is possible by splitting at a small distance and using the bound 2 outside it. Choose the gates there with $\int g\,dm<\beta/(16k)$. Impose [(5.4.43)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent-3)–[(5.4.45)](dual-tests-and-two-coordinate-trace-costs.md#equation-one-family-of-interior-laws-for-ordered-using-all-scales-in-one-parent) with this $\beta$. Then on the torus under $\mu_i$ the sum of the expected earlier $g$'s and the active $h$'s in the two coordinates is below $\beta/4+\beta/2$. At $r_i x$ the same telescoping is valid, using $g,h$ on the closed disk by the same absolute value formulas as on the circle. In these terms, for $l\le i$, the arguments in $\Pi$ move radially by the factor $r_i^{J_l}\in[e^{-\theta/D},1]$. The active inverse maps incur the additional change to their values on the torus at level $i$. For the fixed template all maps here are uniformly continuous on their compact domains. Choose $\theta$ small enough for these finitely many costs together to add less than $\beta/4$, uniformly in $R$. No radial comparison of any later gate is needed. This proves the second bound of [(26.2.10)](#equation-state-spectra-on-interior-root-orbits-keeping-the-parent-close-to-a-2).

3. For the distribution estimate use finitely many continuous functions of $|F_*-u|$, equal to one up to a grid value and zero beyond the next, linear between these, on a grid of mesh $b_0$ from zero past $2+b_0$. The integrals against the pushed norming measure in [Proposition 5.4.5(ii)](dual-tests-and-two-coordinate-trace-costs.md#part-one-family-of-interior-laws-for-a-common-angular-template-and-infrequent-peaks), with $F^\circ$ replacing $F_*$, are exactly the original integrals. Their change under the product Fejér smoothing and small positive mixing giving $P$ can be made less than $\kappa/3$ by continuity, after choosing the automorphisms. In [Proposition 5.4.5(iii)](dual-tests-and-two-coordinate-trace-costs.md#part-one-family-of-interior-laws-for-spreading-the-frequencies) include $P$ times these tests of $F^\circ$ in the finite list for trigonometric approximation, with uniform errors below $\kappa/8$. Increase $D_*$ there to include their degrees. The carrier choices in that proof give exact Haar mean preservation of the approximating polynomials under $\Pi$, so composition costs less than $\kappa/4$ in these integrals. Require also $\|\rho_0-P\circ\Pi\|_\infty<\kappa/4$ during the packet truncations. These choices do not affect the earlier smallness of $\int g\,dm$. The Haar power map at $J_i$ preserves integrals. Bounding the indicator at $a$ by the test at the first grid value at least $a$ gives the last inequality in [(26.2.10)](#equation-state-spectra-on-interior-root-orbits-keeping-the-parent-close-to-a-2) from [(26.2.9)](#equation-state-spectra-on-interior-root-orbits-keeping-the-parent-close-to-a). All choices of template precede $\theta$ and $R$.

<a id="part-state-spectra-on-interior-root-orbits-a-lower-bound-on-almost-all-singular-values"></a>

#### (vi) A lower bound on almost all singular values

Continue with the terminal choice of [Proposition 26.2.1(v)](#part-state-spectra-on-interior-root-orbits-keeping-the-parent-close-to-a-chosen-background-in-haar). Write $B=F^{\mathsf T}$ and $y_i(x)=(Y_i(x)-u)^{\mathsf T}$. For each axis set

$$
A_q(i,x)=\frac1J\sum_{j=1}^J
          \|B(r_i x)-B^q_{<j}(r_i x)-y_i(x)\|^2 .
$$

 For each $j$ the second norm of $B^q_{<j}(r_i\,\cdot)-u^{\mathsf T}$ under $\mu_i$ equals its Haar second norm by the same frequency gap as in [Proposition 26.2.1(iii)](#part-state-spectra-on-interior-root-orbits-a-common-low-column-for-both-lists-of-prefixes). That norm is at most $\|F-u\|_{L^2(dm_2)}$ by orthogonal truncation and radial contraction. Hence [(26.2.10)](#equation-state-spectra-on-interior-root-orbits-keeping-the-parent-close-to-a-2) gives

<a id="equation-state-spectra-on-interior-root-orbits-a-lower-bound-on-almost-all"></a>

$$
\int A_q(i,x)\,d\mu_i(x)\le4\kappa^2 .
\tag{26.2.11}
$$

 Unlike [(26.2.7)](#equation-state-spectra-on-interior-root-orbits-a-common-low-column-for-both), this estimate is small separately at every $i$.

Let $\overline A_q$ denote the average of $A_q$ on the $q$-orbit. Make a matrix $T_q$ with columns $W_{\xi e^{2\pi\mathrm i l/J}} y_i(x)$. They are orthogonal, each of length $\|y_i(x)\|$. The operator $O$ is common on the orbit. By [(26.2.6)](#equation-state-spectra-on-interior-root-orbits-realizations-and-a-contraction-on-the),

$$
\|O S_q-T_q\|_{\rm HS}^2=J\overline A_q .
$$

 If $\|y_i(x)\|>2h$, each unit vector in the spectral subspace of $S_q^*S_q$ below $h^2$ gives an error greater than $h$ by contractivity of $O$. Thus the dimension of that subspace is at most $J\overline A_q/h^2$. This implication uses a set defined solely by the observed column, independent of the realization.

Take $b_0=\tau\Delta/200$, $h'=\max(h,b_0)$, and choose $\kappa>0$ so small that $\kappa+8\kappa^2/(\tau b_0^2)<\tau/2$. If $2h'>2$ the claimed probability bound is vacuous. Otherwise omit points with $\|y_i(x)\|\le2h'$ or with either $\overline A_q>\tau b_0^2$. By [(26.2.10)](#equation-state-spectra-on-interior-root-orbits-keeping-the-parent-close-to-a-2)–[(26.2.11)](#equation-state-spectra-on-interior-root-orbits-a-lower-bound-on-almost-all), invariance and Markov, their total probability is at most

$$
24h/\Delta+48b_0/\Delta+\kappa+
                    8\kappa^2/(\tau b_0^2)\le 24h/\Delta+\tau .
$$

 Apply the spectral conclusion at $h'$ on the retained set. This proves [(26.2.5)](#equation-state-spectra-on-interior-root-orbits-setup-and-statements-5). On these orbits any rank $e$ choice of $L_q$ gives average squared distance of the unscaled states at least $h^2((1-\tau)J-e)_+$, by [(26.2.4)](#equation-state-spectra-on-interior-root-orbits-setup-and-statements-4) and projection onto the complement.

<a id="part-state-spectra-on-interior-root-orbits-scope-and-checks"></a>

#### (vii) Scope and checks

If uniform division fails, one can take $\lambda\to0,\ k\to\infty,\ \epsilon\to0$. For a nonvanishing mixed correlation, [(26.2.3)](#equation-state-spectra-on-interior-root-orbits-setup-and-statements-3) then excludes a simultaneous low cost description by states, even with arbitrary changes of orbit subspaces and a pointwise choice of axis. For the parent column the left hand side with $H=I_m$ is at least $\delta^2$, so its cost cannot vanish. The stronger [(26.2.5)](#equation-state-spectra-on-interior-root-orbits-setup-and-statements-5) also distinguishes a single very large state direction from a whole list of independent directions.

For a check independent of hypothetical failure, let $m=2,\ F_*=(\delta,\sqrt{1-\delta^2}\,z)$. Its cost is $1/\delta$ by evaluation at $z=0$ and the constant inverse $(1/\delta,0)^{\mathsf T}$. The diameter is $2\sqrt{1-\delta^2}$. The construction keeps this constant inverse and gives [(26.2.5)](#equation-state-spectra-on-interior-root-orbits-setup-and-statements-5) at every scale. Thus high state ranks of the parent itself can coexist with a fixed positive correlation from a constant test. The state obstruction does not force small correlations for other tests.

The unresolved step for [(5.4.3)](dual-tests-and-two-coordinate-trace-costs.md#equation-an-equivalent-mixed-test-on-interior-circles-the-tests-3) is to produce a uniform correlation, or a sequence defeating all its tests with actual gapped parents. A concrete further test is to seek a correlated column different from the parent whose low-dimensional state directions can be chosen on these orbits. Such a construction would need estimates independent of $J_i$ and the angular template. Equations [(26.2.3)](#equation-state-spectra-on-interior-root-orbits-setup-and-statements-3) and [(26.2.5)](#equation-state-spectra-on-interior-root-orbits-setup-and-statements-5) do not establish it, nor settle the uniform inverse bound or strictness at the slice endpoint.

<a id="proposition-retaining-many-children-in-the-ordered-interpolation-test"></a>

### Proposition 26.2.2. Retaining many children in the ordered interpolation test

We sharpen the unrestricted small-radius obstruction of [(5.4.17)](dual-tests-and-two-coordinate-trace-costs.md#equation-a-power-loss-for-analytic-filters-of-an-estimate-on-the-ordered-vertices) and [(26.1.30)](#equation-a-sharp-power-under-two-variable-restrictions-evaluation-near-a-common-input). At an active node the first Taylor coefficient can be recovered while keeping a random half of the children. The estimate is for arbitrary holomorphic weights. It still leaves a gap to the product exponent.

<a id="part-retaining-many-children-in-the-ordered-problem-and-quantitative-bound"></a>

#### (i) Problem and quantitative bound

Let $k\ge2,\ 1\le p<\infty$, $s_i^j=1$ for $i<j$, $s_i^j=-1$ otherwise, $1\le i<k,\ 1\le j\le k$. Let $f_j$ be holomorphic on the unit polydisk of dimension $k-1$, with values in finite dimensional normed spaces and $\sup_x(\sum_j\|f_j(x)\|^p)^{1/p}\le1$. Write $A_{k,p}(r)$ for the supremum of

$$
\left(\sum_j\|f_j(r s^j)\|^p\right)^{1/p}
                         \quad(0<r<1).
$$

 Only scalar functions are needed in the supremum by norming the individual outputs at the displayed inputs. Let $G=\sum_{l\ge0}(-1)^l/(2l+1)^2$ be Catalan's constant. We obtain

<a id="equation-retaining-many-children-in-the-ordered-interpolation-problem-and-quantitative-bound"></a>

$$
\boxed{\quad \limsup_{r\downarrow0}\frac1r
        \limsup_{k\to\infty}\frac{\log A_{k,p}(r)}{\log k}
                 \ \le\ C_p=\frac{\pi}{2G}\,2^{1/p-1} .\quad}
\tag{26.2.12}
$$

 Thus the interpolation norm for values $f_j(r s^j)=1$ is at least $k^{1/p-(C_p+o(1))r}$ in this order of limits. For $p=1,2$ the constants are approximately $1.715$ and $1.213$, respectively. The attainable product construction [(26.1.25)](#equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights-2) shows that the left side of [(26.2.12)](#equation-retaining-many-children-in-the-ordered-interpolation-problem-and-quantitative-bound) is at least $4/(\pi p)$, by the disk change in [Proposition 26.1.5](#proposition-a-sharp-power-under-two-variable-restrictions-of-the-ordered). This leaves both unrestricted problems open.

More precisely, for every integer $b\ge2$, $m_0=\lceil\log_b k\rceil$, there is an absolute constant $C$ such that

<a id="equation-retaining-many-children-in-the-ordered-interpolation-problem-and-quantitative-bound-2"></a>

$$
A_{k,p}(r)
        \le \left(1+(C_p\log b+C)r+
                           b^{1/p}\frac{r^2}{1-r}\right)^{m_0}.
\tag{26.2.13}
$$

 The estimate on a fixed small circle also transfers to larger radii by three circles as in [Proposition 5.4.3](dual-tests-and-two-coordinate-trace-costs.md#proposition-a-power-loss-for-analytic-filters-of-fixed-delayed-masks). Namely if its asymptotic exponent there at $r_0$ is at most $a_0<1/p$, the interpolation cost at $r_0<r<1$ has lower exponent at least $(1/p-a_0)\log(r)/\log(r_0)$.

<a id="part-retaining-many-children-in-the-ordered-angular-splitting-at-one-node"></a>

#### (ii) Angular splitting at one node

Number $b$ children by $j=1,\ldots,b$ and assign positions $c=1,3/2,2,5/2,\ldots,b$ to their interiors and to the cuts in between. Set $\operatorname{sgn}0=0$. We need a representation

<a id="equation-retaining-many-children-in-the-ordered-interpolation-angular-splitting-at-one-node"></a>

$$
\operatorname{sgn}(j-c)
                         = {\mathbb E}[a_j g_c] .
\tag{26.2.14}
$$

 Here a random subset $R$ of children is retained, $\Pr(j\in R)=1/2$ for each child, $|g_c|\le1$, $g_j=0$ at retained children, and $a_j=0$ at discarded children. We will have

<a id="equation-retaining-many-children-in-the-ordered-interpolation-angular-splitting-at-one-node-2"></a>

$$
|a_j|\le \frac{\pi}{2G}\log b+C .
\tag{26.2.15}
$$

 The roles of the half-integers are just those of separate scalar coordinates, with no retention rule imposed.

On the circle let $f$ equal one on the arc of radius $\pi/4$ about zero, minus one on its opposite arc, and zero elsewhere. Write $g(t)=-f(t-\pi/2)$. Use normalized Haar measure. Then

$$
K(u)=\int f(t+u)g(t)\,dm(t)
         =\frac4{\pi^2}\sum_{l\ge0}\frac{(-1)^l}{(2l+1)^2}
                                              \sin((2l+1)u).
$$

 Indeed the nonzero Fourier coefficients of $f$ at odd $n$ are $2\sin(n\pi/4)/(\pi n)$, and the translate gives the stated sine coefficients. Equivalently $K$ is odd, $K(u)=u/\pi$ on $[0,\pi/2]$ and $K(u)=(\pi-u)/\pi$ on $[\pi/2,\pi]$, by arc overlap. Its primitive is bounded, and

$$
I=\int_0^\infty K(u)\frac{du}{u}
                          =\frac{2G}{\pi}.
$$

 For example integrate the sine series first on truncated intervals and use the uniform bound on all truncated integrals of $\sin t/t$ and absolute summability of the coefficients. The integral on the positive ray is $\pi/2$ for each positive frequency, by inserting $e^{-\epsilon t}$, integrating the frequency derivative to obtain an arctangent, and taking the limit using the uniform tail estimate by integration by parts.

Choose $\omega$ with probability $d\omega/(\omega\log b)$ on $[1/b,1]$ and $\theta$ uniform and independent. Retain exactly the $j$ with $f(\theta+\omega j)\ne0$, use $g_c=g(\theta+\omega c)$, and $a_j=(\log b) f(\theta+\omega j)/I$. Endpoint null sets are immaterial. The resulting expectation is

$$
I^{-1}\int_{1/b}^1 K((j-c)\omega)
                                            \frac{d\omega}{\omega}.
$$

 To obtain the sign, restore both tails. The lower tail equals $(j-c)/(b\pi I)$ since $|j-c|\le b$. This is a sum of two bounded separated factors times absolute constants. The upper tail has the form $h_{2(j-c)}$ with $h_0=0,\ |h_l|\le C/|l|$ for $0<|l|\le 2b$ by the bounded primitive. Set all other coefficients to zero. The Fourier polynomial with these coefficients has first norm bounded absolutely by Parseval and Cauchy–Schwarz. Integrating it against $e^{-2\mathrm i(j-c)t}$ represents the upper tail by an integral of products of bounded factors with bounded total variation. Hence the total remainder has a representation by $C'\mathbb E[u_j v_c]$, $|u_j|,|v_c|\le1$, with $C'$ absolute. Only off-diagonal entries are needed.

For this remainder independently retain each child with probability $1/2$, set $a_j=4C'u_j$ on the retained children and zero otherwise. Use $g_c=v_c$ at discarded children, zero at retained children and $v_c/2$ at half-integers. This restores all off-diagonal entries, while the diagonal is zero as required. Mix this rule with the angular rule with probabilities proportional to $4C'$ and $(\log b)/I$, dividing the respective $a_j$'s by their probabilities. This proves [(26.2.14)](#equation-retaining-many-children-in-the-ordered-interpolation-angular-splitting-at-one-node)–[(26.2.15)](#equation-retaining-many-children-in-the-ordered-interpolation-angular-splitting-at-one-node-2).

<a id="part-retaining-many-children-in-the-ordered-coefficients-with-several-active-depths"></a>

#### (iii) Coefficients with several active depths

Pad to $b^{m_0}$ leaves with zero components and unused coordinates, and use the ordered complete $b$-ary tree. For leaf $j$, at each node on its path take all splits between children and all coordinates inside children away from the path. This partitions the input coordinates into $m_0$ blocks. On a block at depth $l$, the sign in $s^j$ is $\operatorname{sgn}(j'-c)$ with $j'$ the child on the path and $c$ the interior or split position of the coordinate. Substitute this sign times $v_l$. Write $c_{j,\nu}$ for the resulting Taylor coefficients of component $j$ for $\nu\in\mathbb N_0^{m_0}$.

We claim

<a id="equation-retaining-many-children-in-the-ordered-interpolation-coefficients-with-several-active-depths"></a>

$$
\left(\sum_j\|c_{j,\nu}\|^p\right)^{1/p}
        \le (C_p\log b+C)^{n_1} b^{n_2/p},
\tag{26.2.16}
$$

 where $n_1=\#\{l:\nu_l=1\}$, $n_2=\#\{l:\nu_l\ge2\}$. Independently at each visited node use the following rule, visiting only retained children.

- At an inactive depth keep all children and give its intervening splits the value zero.

- For degree one use [(26.2.14)](#equation-retaining-many-children-in-the-ordered-interpolation-angular-splitting-at-one-node). Assign to the intervening splits and all coordinates inside discarded children the values $g_c v$ using one separate disk variable $v$ at this node.

- For degree at least two retain one child uniformly, assigning to the same types of coordinates their signs for this retained child times one separate disk variable. Use $a_{j'}=b$ on that child and zero otherwise.

All assignments are disjoint. For any fixed realization of the choices, each surviving leaf $j$ gives a coefficient $d_j$ of $f_j$ in the substituted map, using exactly the path degrees and zero on all other variables. Put $d_j=0$ for a discarded leaf. Then $\sum_j\|d_j\|^p\le1$, by the coefficient integral on common polytori, Jensen, and increasing radii to one. In identifying this coefficient one sets off-path variables to zero. In particular every other retained child at a degree-one node gives zeros on its interior in this extraction, as required by the rule $g_c=0$ there. At inactive nodes this also gives zero on the interiors of off-path children.

Multiply $d_j$ by the product of the $a_{j'}$'s along the active nodes of its path and take expectations. The result is $c_{j,\nu}$. Indeed the coefficient at every degree-one depth depends linearly on the input direction of that block, so averaging the weighted direction recovers the sign by [(26.2.14)](#equation-retaining-many-children-in-the-ordered-interpolation-angular-splitting-at-one-node). At higher degrees the retained child is the desired one with probability $1/b$ and then its whole block has the correct signs. Independence along the path justifies the successive integrations, or one may expand in the finitely many monomials of this total degree. Use zero for a nonsurviving path.

The survival probability is $2^{-n_1} b^{-n_2}$. By Hölder on that event, the norm of the expectation for $j$ is at most

$$
(2^{-n_1}b^{-n_2})^{1-1/p}
             ((\log b)/I+C)^{n_1} b^{n_2}
                       \left(\mathbb E\|d_j\|^p\right)^{1/p}.
$$

 Sum the $p$-th powers and take the root. This proves [(26.2.16)](#equation-retaining-many-children-in-the-ordered-interpolation-coefficients-with-several-active-depths). The distinction between the exponent one and larger degrees is necessary for this use of an averaged direction.

Evaluate at $v_l=r$ for all depths and sum [(26.2.16)](#equation-retaining-many-children-in-the-ordered-interpolation-coefficients-with-several-active-depths) by the triangle inequality. The resulting product gives [(26.2.13)](#equation-retaining-many-children-in-the-ordered-interpolation-problem-and-quantitative-bound-2). For fixed $b$, first take the upper limit in $k$, then divide by $r$ and take the upper limit as $r\downarrow0$. This gives $C_p+C/\log b$, so increasing $b$ proves [(26.2.12)](#equation-retaining-many-children-in-the-ordered-interpolation-problem-and-quantitative-bound).

For clarity, the previous first-order bound from [(26.1.30)](#equation-a-sharp-power-under-two-variable-restrictions-evaluation-near-a-common-input) was $2^{1/p}/\log 2$. The present improvement uses only linear directions on the active blocks. For general radius the $b^{1/p}$ cost paid at every higher-degree block prevents passage to arbitrarily large arity in [(26.2.13)](#equation-retaining-many-children-in-the-ordered-interpolation-problem-and-quantitative-bound-2). A related question concerns the analogous decomposition of the symmetric tensor powers of the sign vectors under the same rule of vanishing inputs at retained children. No lower bound for optimal division of a gapped parent follows from these independent-input estimates.

<a id="proposition-sharp-first-order-recovery-by-retained-children"></a>

### Proposition 26.2.3. Sharp first-order recovery by retained children

Unconditional proof for the independent ordered interpolation problem. We improve [(26.2.12)](#equation-retaining-many-children-in-the-ordered-interpolation-problem-and-quantitative-bound) by recovering the constant and linear terms together. The resulting slope bounds are sharp for a specified class of local recovery rules. For $p=2$ that class even allows arbitrary higher Fourier modes in the recovery weight. We also give an obstruction allowing all Fourier modes for every $1\le p\le2$ and a simultaneous-direction construction for all higher Taylor degrees. The unrestricted slope is still open.

<a id="part-sharp-first-order-recovery-by-retained-bounds-and-the-local-question"></a>

#### (i) Bounds and the local question

Use $k\ge2$ leaves, $s^j_i=1$ for $i<j$ and $-1$ otherwise, $1\le i<k,\ 1\le j\le k$. As in [Proposition 26.2.2](#proposition-retaining-many-children-in-the-ordered-interpolation-test) let $A_{k,p}(r)$ be the supremum of $\| (f_j(r s^j))_j\|_{\ell^p}$ over holomorphic vectors on $\mathbb D^{k-1}$ bounded by one in $\ell^p$, $0<r<1$. It suffices to use scalars by applying norming functionals at the designated points. Put

$$
\Lambda_p=\limsup_{r\downarrow0}\frac1r
            \limsup_{k\to\infty}\frac{\log A_{k,p}(r)}{\log k}.
$$

 For $1\le p\le2$ write $q=p/(p-1)$, including $q=\infty$ at $p=1$. Define

<a id="equation-sharp-first-order-recovery-by-retained-children-bounds-and-the-local-question"></a>

$$
\begin{aligned}
   D_p(h)&=\sup_{\|u\|_{H^q}\le1}|u'(0)+h u(0)|,\qquad
             \Psi_p(h)=D_p(h)^p-1,\qquad h\ge0,\\
   I_p(C)&=2\int_0^\infty
               \Psi_p(Cv/2)\frac{e^v}{(e^v-1)^2}\,dv,\qquad
                         I_p(C_p^*)=1 .
 \end{aligned}
\tag{26.2.17}
$$

 The root is unique. We prove

<a id="equation-sharp-first-order-recovery-by-retained-children-bounds-and-the-local-question-2"></a>

$$
\boxed{\quad\Lambda_p\le C_p^*\quad(1\le p\le2),\qquad
          C_1^*<1.601,\qquad C_2^*=\sqrt6/\pi .\quad}
\tag{26.2.18}
$$

 For every positive integer $d$ with $1\le p/d\le2$ we also have $\Lambda_p\le C_{p/d}^*/d$ by applying the result to $f_j^d$. The product construction gives the lower bound $4/(\pi p)$ by [(26.1.25)](#equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights-2) and the disk change in [Proposition 26.1.5(i)](#part-a-sharp-power-under-two-variable-problem-and-bounds). The constants in [(26.2.18)](#equation-sharp-first-order-recovery-by-retained-children-bounds-and-the-local-question-2) are strictly larger than that lower bound.

Here is the local model in which the first-order constant is optimal. At a node of arity $b\ge2$, give children positions $1,\ldots,b$ and cuts the intervening half-integer positions. Use $\operatorname{sgn}(0)=0$. A random rule retains some children $E$ and chooses $|g_c|\le1$ at all positions, with $g_j=0$ at retained children. It also chooses functions $W_j(\eta)$ of an independent uniform circle variable $\eta$, zero at discarded children. Require $\eta W_j(\eta)$ to be the boundary value of an $H^q$ function. Thus only the constant and linear terms of a holomorphic function of $\eta$ contribute to integration against $W_j$. All choices before $\eta$ may be dependent. The targets and cost are

<a id="equation-sharp-first-order-recovery-by-retained-children-bounds-and-the-local-question-3"></a>

$$
\mathbb E W_j=1,\qquad
   \mathbb E[W_j\eta g_c]=r\operatorname{sgn}(j-c),\qquad
   N=\max_j\|W_j\|_{L^q},
\tag{26.2.19}
$$

 with expectations and norms over all randomness. For every $1\le p\le2$,

<a id="equation-sharp-first-order-recovery-by-retained-children-bounds-and-the-local-question-4"></a>

$$
N\ge1+C_p^* r\log b .
\tag{26.2.20}
$$

 For $p=2$ the Fourier restriction on $W_j$ can be omitted in this lower bound. For all $1\le p\le2$, omitting it still gives

<a id="equation-sharp-first-order-recovery-by-retained-children-bounds-and-the-local-question-5"></a>

$$
N\ge 1+\frac{4\sqrt6}{\pi\sqrt{11p-6}}r\log b,
          \qquad \frac{4\sqrt6}{\pi\sqrt{11p-6}}>\frac4{\pi p}.
\tag{26.2.21}
$$

 Conversely for any $C>C_p^*$ there is a finite $K=K(C,p)$ such that, for every $b$ and sufficiently small $r>0$ depending on $b,C,p$, one can achieve $N\le1+r(C\log b+K)$ with the Fourier restriction. We will also account for all higher degrees in proving [(26.2.18)](#equation-sharp-first-order-recovery-by-retained-children-bounds-and-the-local-question-2).

<a id="part-sharp-first-order-recovery-by-retained-the-disk-calculation"></a>

#### (ii) The disk calculation

For $0\le h\le2/p$ and $a=ph/2$,

$$
D_p(h)^p=1+a^2,\qquad
      u_h(z)=(a+z)(1+a z)^{2/q-1}.
$$

 For $h\ge2/p$ use $0<a\le1$ defined by $h=1/a+(2/p-1)a$. Then

<a id="equation-sharp-first-order-recovery-by-retained-children-the-disk-calculation"></a>

$$
D_p(h)^p=(1+a^2)a^{-p},\qquad
      u_h(z)=a^{1-p}(1+a z)^{2/q}.
\tag{26.2.22}
$$

 At $a=1$ combine powers first. These are unnormalized extremizers. For $1<p\le2$ the boundary functions satisfy

$$
\|u_h\|_q^q=u_h'(0)+h u_h(0)=D_p(h)^p .
$$

 Indeed in the first case $|u_h|^{q-2}\overline{u_h}=(a+\bar z)(1+a z)^{1-2/q}$ on the circle. In the second case this expression is $a^{-1}(1+a\bar z)(1+a z)^{1-2/q}$. In both cases the negative coefficient at $-1$ is 1, the constant is $h$, and there are no other negative coefficients. Integration against a polynomial gives the functional, and Hölder and testing on $u_h$ give its norm. The norm formulas follow by integrating the modulus powers. The identities on $H^q$ also follow by radial approximation. For $p=1$, Schwarz–Pick gives

$$
D_1(h)=\max_{0\le a\le1}(1-a^2+h a)
          =\begin{cases}1+h^2/4&h\le2,\\h&h\ge2.\end{cases}
$$

 The displayed $u_h$ are extremizers of supremum norm one. Extend to negative real $h$ by $u_{-h}(z)=-u_h(-z)$, keeping all norm formulas with $|h|$.

The even extension of $\Psi_p$ is convex and continuously differentiable with $\Psi_p(0)=\Psi_p'(0)=0$. Its second derivative on the positive axis is bounded, nonnegative and nonincreasing. Below $2/p$ it is $p^2/2$. Above $2/p$, for $p>1$, the first and second derivatives are

$$
p a^{1-p},\qquad
         \frac{p(p-1)a^{2-p}}{1-(2/p-1)a^2} .
$$

 The denominator is positive and $a$ decreases from one. For $p=1$ the second derivative drops to zero. In particular $0\le\Psi_p(h)\le p^2 h^2/4$. These facts give integrability in [(26.2.17)](#equation-sharp-first-order-recovery-by-retained-children-bounds-and-the-local-question) and continuity, strict increase from zero and unboundedness of $I_p$.

Expanding $e^v/(e^v-1)^2=\sum_{n\ge1}n e^{-n v}$ gives

$$
I_2(C)=\pi^2 C^2/6,\qquad
   I_1(C)=\frac{C^2}4\sum_{n\ge1}\frac{1-e^{-4n/C}}{n^2}.
$$

 For the second formula use $\Psi_1(h)=(h^2-(h-2)_+^2)/4$. At $C=1.601$, $e^{-4/C}<0.08222$ by the first 14 terms of the exponential series for $e^{4/C}$. Use $\pi>3.14159$ and bound the subtracted sum by $\sum_{n=1}^4 0.08222^n/n^2+0.08222^5/(25(1-0.08222))$, giving $I_1(C)>1$. More generally $I_p(C)\le p^2\pi^2 C^2/24$, so $C_p^*\ge2\sqrt6/(\pi p)>4/(\pi p)$.

<a id="part-sharp-first-order-recovery-by-retained-a-sharp-integral-on-the-zero-set-of-a-complex"></a>

#### (iii) A sharp integral on the zero set of a complex function

Use normalized Haar measure, and let $\mathcal H$ be the circle Hilbert transform with $\mathcal H\cos(nt)=\sin(nt)$ for $n>0$, zero on constants. We need only bounded step functions $g$ with $|g|\le1$. For $C>0$ put

$$
\Phi(y)=\Psi_p(C\pi |y|/2),\qquad
      L=\int_{\mathbb R}\frac{\pi\,\Phi(t)}{2(\cosh(\pi t)-1)}\,dt
          =I_p(C).
$$

 We claim the following for **complex** $g$:

<a id="equation-sharp-first-order-recovery-by-retained-children-a-sharp-integral-on-the-zero"></a>

$$
\int_{\{g=0\}}\Phi(|\mathcal H g|)\,dm
                         \le L\,m\{g\ne0\}.
\tag{26.2.23}
$$

 The constant is attained in the limit by indicators of single arcs of shrinking length.

For $0<x<1$ define

$$
U(x,y)=-L x+\int_{\mathbb R}
     \frac{\sin(\pi x)}{2(\cosh(\pi t)-\cos(\pi x))}
                                      \Phi(y-t)\,dt .
$$

 The kernel is harmonic in $(x,t)$ by differentiation, has mass $1-x$ by the substitution $e^{\pi t}$, and decays exponentially for large $|t|$. Thus $U$ is harmonic, $U\ge-L$, and it extends continuously to $x=0$ with value $\Phi(y)$ by the approximate identity. Extend evenly in $x$. It is even in $y$ as well. We have $U(x,0)\le0$ since the kernel is at most $x\pi/[2(\cosh(\pi t)-1)]$.

The extension is superharmonic on $|x|<1$. In fact

$$
\Phi(y+t)+\Phi(y-t)-2\Phi(y)\le 2\Phi(t)
$$

 by integrating the even, radially decreasing second derivative against the triangular kernel $(|t|-|s|)_+$ centered at $y$. The maximal integral is at zero, as follows by writing the two functions as integrals of indicators of centered intervals and comparing intersection lengths. Subtract $(1-x)\Phi(y)$ in the convolution and pair $t,-t$. The right derivative at $x=0$ of $U$ is

$$
-L-\Phi(y)+\frac12\int_{\mathbb R}
        \frac{\pi[\Phi(y+t)+\Phi(y-t)-2\Phi(y)]}
                         {2(\cosh(\pi t)-1)}\,dt
                         \le-\Phi(y)\le0 .
$$

 The quotient limit is dominated by the preceding kernel majorant and the second differences. The derivative from inside the strip tends to the same limit, since the absolute $x$-derivative of the kernel is at most $C_0/(\cosh(\pi t)-1)$ for an absolute $C_0$, directly by differentiation. The distributional Laplacian is therefore the nonpositive jump of the normal derivative on the seam, by integration by parts from both sides. Convolution with smooth positive kernels on compact substrips gives the supermean inequality and the claim.

Let $u,v$ be the Poisson extensions of $g,\mathcal H g$ to the disk. The analytic function

$$
P=(u+\mathrm i v)(\bar u+\mathrm i\bar v)
              =|u|^2-|v|^2+2\mathrm i\Re(u\bar v)
$$

 is a product of two analytic functions by the sign of the Hilbert multiplier. For any square root of $P$, the square of its real part is $(|P|+\Re P)/2\le|u|^2$. We may assume $m\{g=0\}>0$, so $|u|<1$. The function $U(\Re\sqrt P,\Im\sqrt P)$ is well-defined by evenness and is superharmonic. This follows locally by composition with a holomorphic branch, using the smooth approximations above. Isolated zeros are removable by continuity. For instance on a disk about one zero use the supermean comparison with a harmonic function having the same boundary data, first adding $-\epsilon\log(|z-z_0|/R)$ on the punctured disk and then decreasing $\epsilon$ to zero. If $P\equiv0$ the composition is constant.

At zero its value is $U(|\int g\,dm|,0)\le0$. At boundary points with $g=0$ the limiting value is $\Phi(|\mathcal H g|)$ almost everywhere, since $P$ tends to $-|\mathcal H g|^2$ there. The Poisson extensions converge in second norm by Parseval, so a common almost everywhere subsequence suffices. Everywhere else use the lower bound $-L$. Fatou and the supermean inequality prove [(26.2.23)](#equation-sharp-first-order-recovery-by-retained-children-a-sharp-integral-on-the-zero).

For sharpness let $g=1_{[-a,a]}$, $0<a<\pi/2$, and use

$$
\mathcal H g(t)=\frac1\pi
         \log\left|\frac{\sin((t+a)/2)}{\sin((t-a)/2)}\right|.
$$

 This follows by integrating the conjugate Poisson kernel and passing to the boundary, or by the Fourier series for the logarithms. At $t=a x,\ x>1$, this tends as $a\downarrow0$ to $\pi^{-1}\log((x+1)/(x-1))$. Thus by Fatou and oddness the lower limit of the left side of [(26.2.23)](#equation-sharp-first-order-recovery-by-retained-children-a-sharp-integral-on-the-zero) divided by $a/\pi$ is at least

$$
\int_1^\infty\Phi\left(\pi^{-1}\log((x+1)/(x-1))\right)\,dx
        =2\int_0^\infty\Psi_p(Cv/2)
                         \frac{e^v}{(e^v-1)^2}\,dv=L.
$$

 This proves sharpness.

<a id="part-sharp-first-order-recovery-by-retained-the-limitation-on-one-node-recovery"></a>

#### (iv) The limitation on one-node recovery

We transfer [(26.2.23)](#equation-sharp-first-order-recovery-by-retained-children-a-sharp-integral-on-the-zero) to unit intervals $I_j=[j,j+1)$ on the line. Given complex $g_c,\ |g_c|\le1$ at integers $1\le c\le b$, set $g=\sum_{c=1}^b g_c 1_{I_c}$, zero elsewhere. For $j\in E$ we have $g_j=0$. On these intervals the integral of $\Phi$ of the absolute value of the line Hilbert transform is at most $L(b-|E|)$ in total. To see this put the step function on circles of circumference $T\to\infty$, multiplying [(26.2.23)](#equation-sharp-first-order-recovery-by-retained-children-a-sharp-integral-on-the-zero) by $T$. The logarithm formula on a translated interval gives the kernel limit $\pi^{-1}\int g(t)/(x-t)\,dt$ off the support endpoints on the retained intervals. Apply Fatou.

Put $K(0)=0$ and for integers $l\ne0$ let

$$
K(l)=\int_0^1\int_0^1\frac{du\,dv}{l+u-v}
       =(l+1)\log|l+1|+(l-1)\log|l-1|-2l\log|l|,
$$

 with zero times its logarithm interpreted as zero. The adjacent integrals are absolutely convergent. By convexity and the preceding estimate at $C=C_p^*$,

<a id="equation-sharp-first-order-recovery-by-retained-children-the-limitation-on-one-node-recovery"></a>

$$
h_j=\frac{C_p^*}2\sum_{c=1}^b K(j-c)g_c,\qquad
                 \sum_{j\in E}D_p(|h_j|)^p\le b .
\tag{26.2.24}
$$

 This uses Jensen on each unit interval, with the factor $\pi$ from the line kernel canceled in $\Phi$. Also

$$
\sum_{j,c=1}^b K(j-c)\operatorname{sgn}(j-c)=2b\log b
$$

 by telescoping the second differences of $l\log l$ against $b-l$ for $1\le l<b$.

For any rule [(26.2.19)](#equation-sharp-first-order-recovery-by-retained-children-bounds-and-the-local-question-3) integrate first in $\eta$. For retained $j$, [(26.2.17)](#equation-sharp-first-order-recovery-by-retained-children-bounds-and-the-local-question) and rotation give

$$
\left|\int W_j(1+\eta h_j)\,dm(\eta)\right|
                  \le D_p(|h_j|)\|W_j\|_{L^q(d\eta)} .
$$

 For $p=2$ this estimate holds without any mode condition by orthogonality. Apply Hölder on the uniform index and the remaining randomness, using [(26.2.24)](#equation-sharp-first-order-recovery-by-retained-children-the-limitation-on-one-node-recovery). This gives

$$
1+C_p^* r\log b=
         \frac1b\sum_j\mathbb E[W_j(1+\eta h_j)]\le N .
$$

 This proves [(26.2.20)](#equation-sharp-first-order-recovery-by-retained-children-bounds-and-the-local-question-4). The extra half-integer positions played no role.

With no Fourier restriction use ordinary Hölder in $\eta$, replacing $D_p(h)^p$ in this proof by

$$
J_p(h)=\int|1+\eta h|^p\,dm(\eta)
                  \le 1+\frac{11p-6}{16}h^2\qquad (h\ge0).
$$

 Indeed for $0\le h<1$, Parseval on $(1+h z)^{1/2}$ gives $J_1(h)=\sum_{n\ge0}\binom{1/2}{n}^2 h^{2n}\le1+(4/\pi-1)h^2$ by passage to $J_1(1)=4/\pi$. For $h\ge1$, $J_1(h)=hJ_1(1/h)\le h+(4/\pi-1)/h\le1+5h^2/16$. The last inequality uses the minimum $8/27>4/\pi-1$ of $5h^3/16-h^2+h$ on $[1,\infty)$, at $4/3$. Now $J_p\le J_1^{2-p}J_2^{p-1}\le (2-p)J_1+(p-1)J_2$, and $J_2=1+h^2$.

Scale the $h_j$ from the $p=2$ case of [(26.2.24)](#equation-sharp-first-order-recovery-by-retained-children-the-limitation-on-one-node-recovery) by $4/\sqrt{11p-6}$. The last bound gives $\sum_{j\in E}J_p(|h_j|)\le b$ for these rescaled values. The same pairing proves [(26.2.21)](#equation-sharp-first-order-recovery-by-retained-children-bounds-and-the-local-question-5), with strict inequality of the constants since $6p^2-11p+6>0$. This part applies even to a rule recovering every Taylor degree at once if it satisfies the other hypotheses of [(26.2.19)](#equation-sharp-first-order-recovery-by-retained-children-bounds-and-the-local-question-3).

<a id="part-sharp-first-order-recovery-by-retained-attaining-the-local-slope"></a>

#### (v) Attaining the local slope

Fix $C>C_p^*$. Use $g=1_{[-a,a]}$ on the circle with a sufficiently small fixed $a>0$. Write $E_0=\{g=0\}$ and $h(t)=C\pi\mathcal H g(t)/2$. The sharpness calculation in [Proposition 26.2.3(iii)](#part-sharp-first-order-recovery-by-retained-a-sharp-integral-on-the-zero-set-of-a-complex) gives

$$
\int_{E_0}D_p(|h(t)|)^p\,dm(t)>1 .
$$

 On $E_0$ use $W(t,\eta)=\bar\eta u_{h(t)}(\eta)$ from [Proposition 26.2.3(ii)](#part-sharp-first-order-recovery-by-retained-the-disk-calculation), and zero off $E_0$. Denote $A(t)=\int W(t,\eta)\,dm(\eta)$ and $B(t)=\int \eta W(t,\eta)\,dm(\eta)$. These are real with $A$ even nonnegative and $B$ odd. By the extremizer formulas

<a id="equation-sharp-first-order-recovery-by-retained-children-attaining-the-local-slope"></a>

$$
A_0+C I_B>M,\qquad
  A_0=\int A,\quad I_B=\frac{\pi}2\int B\,\mathcal H g,\quad
                      M=\|W\|_{L^q(dt\,d\eta)} .
\tag{26.2.25}
$$

 All circle integrals here are normalized. Indeed for $p>1$ the left hand side is $M^q>1$, and for $p=1$ it exceeds $M=1$. Clip $h$ in defining $W$ at a sufficiently high finite absolute level to keep the strict inequality [(26.2.25)](#equation-sharp-first-order-recovery-by-retained-children-attaining-the-local-slope), leaving $\mathcal H g$ unchanged in $I_B$. This is possible by the formulas and integrability of all finite powers of the logarithms. For $p=1$ the extremizer already stops changing above 2 in absolute parameter. With the clipping, $W$ is bounded, $B$ has bounded variation by [(26.2.22)](#equation-sharp-first-order-recovery-by-retained-children-the-disk-calculation) and monotonicity of $\mathcal H g$ on each complementary half-arc, and $I_B>0$.

Use independent $\theta,\omega$ with $\theta$ uniform on the circle and $\omega$ of law $d\omega/(\omega\log b)$ on $[1/b,1]$. Retain child $j$ if $\theta+\omega j\in E_0$, set $g_c=g(\theta+\omega c)$ at all integer and half-integer positions, and use $W_j(\eta)=W(\theta+\omega j,\eta)$. This rule has constant moment $A_0$, cost $M$, and first moments

$$
\frac1{\log b}\int_{1/b}^1 K_0((j-c)\omega)
                  \frac{d\omega}{\omega},\qquad
       K_0(u)=\int B(t+u)g(t)\,dm(t).
$$

 The function $K_0$ is odd, Lipschitz by the translation estimate for the indicator, and has a bounded primitive. Moreover

$$
\int_0^\infty K_0(u)\,\frac{du}u=I_B .
$$

 Indeed $B$ has a sine series and $g$ a cosine series. The corresponding products of coefficients are absolutely summable by Cauchy–Schwarz. Each positive sine frequency contributes $\pi/2$ to the integral, with uniformly bounded truncated integrals as shown in [Proposition 26.2.2(ii)](#part-retaining-many-children-in-the-ordered-angular-splitting-at-one-node). Orthogonality gives exactly the formula for $I_B$.

Multiply this rule by $t_0=r\log b/I_B$. It supplies the desired linear moments up to two tails at cost $t_0 M$, while contributing $t_0 A_0$ to each constant moment. Use a second rule retaining all children, $g_c=0,\ W_j=1$, with multiplier $1-t_0 A_0\ge0$ for small $r$. The cost so far is at most $1+C r\log b$ by [(26.2.25)](#equation-sharp-first-order-recovery-by-retained-children-attaining-the-local-slope).

For completeness the two tails admit a further rule of cost $O_{p,C}(r)$, with zero constant moments. After removing $r/I_B$, the lower tail is $L_0((j-c)/b)$ with $L_0(y)=\int_0^1 K_0(yt)\,dt/t$. It is Lipschitz on $[-1,1]$. Extend it to a periodic Lipschitz function by joining endpoint values linearly on an extra interval. Its Fourier coefficients are absolutely summable by Parseval on the derivative and Cauchy–Schwarz with weights $1/n$. The upper tail has values $a_{2(j-c)}$ with $a_0=0,\ |a_n|\le C'/|n|$ by the bounded primitive and integration by parts. As in [Proposition 26.2.2(ii)](#part-retaining-many-children-in-the-ordered-angular-splitting-at-one-node) the polynomial with these coefficients for $|n|\le2b$ has bounded first norm by Parseval. Both tails are therefore represented together by $C''\mathbb E[u_j v_c]$, with bounded numerical factor depending on the fixed angular functions, $|u_j|,|v_c|\le1$. For the Fourier series use absolute coefficient probabilities and separated phases, and for the polynomial use its modulus as density after normalization. Only off-diagonal entries matter. Independently retain children with probability $1/2$, set $g_c=v_c$ at discarded children, zero at retained children and $v_c/2$ at intervening cuts. Use $4 C'' u_j\bar\eta$ at retained children and zero elsewhere. This gives the correct off-diagonal moments, zero on the diagonal, and no constant moment. Restore the multiplier $r/I_B$.

When adding rules with multipliers, mix them with probabilities proportional to their respective upper norm costs including the absolute multipliers, and multiply each weight by its multiplier divided by its probability. Omit zero cost terms. The resulting cost is bounded by the sum of costs, by taking $q$-th powers or essential suprema. Thus this is a single rule [(26.2.19)](#equation-sharp-first-order-recovery-by-retained-children-bounds-and-the-local-question-3), proving the stated upper bound. The conditional cost on some values of the earlier randomness may exceed $N$. The norm used throughout is the full $L^q$ norm separately for each child.

<a id="part-sharp-first-order-recovery-by-retained-all-symmetric-powers-of-the-direction"></a>

#### (vi) All symmetric powers of the direction

In the notation of [(26.2.14)](#equation-retaining-many-children-in-the-ordered-interpolation-angular-splitting-at-one-node)–[(26.2.15)](#equation-retaining-many-children-in-the-ordered-interpolation-angular-splitting-at-one-node-2), there is a rule retaining children with probability $1/2$ each, with coefficients $a_j$ zero at discarded children, directions $g_c$ zero at retained children, and

$$
\mathbb E a_j g_c=\operatorname{sgn}(j-c),\qquad
   \|a_j\|_{L^q}\le L_b=2^{-1/q}
             \left(\frac{\pi}{2G}\log b+C_0\right),
$$

 where $G=\sum_{l\ge0}(-1)^l/(2l+1)^2$ and $C_0$ is an absolute constant. This uses only [Proposition 26.2.2(ii)](#part-retaining-many-children-in-the-ordered-angular-splitting-at-one-node). Alternatively the angular and tail construction of [Proposition 26.2.3(v)](#part-sharp-first-order-recovery-by-retained-attaining-the-local-slope) gives such a linear representation at cost $O(\log b)$ by integrating $\eta W_j$ in the active parts and omitting the constant correction.

For $n\ge2$ draw $n$ independent copies of this linear rule. Retain the intersection of their retained sets. For independent uniform phases $\xi_l$, independent also of the rules, put

$$
G_c=\frac1n\sum_{l=1}^n \xi_l g^{(l)}_c,\qquad
     V_j=\frac{n^n}{n!}\prod_{l=1}^n \bar\xi_l a^{(l)}_j .
$$

 The direction has modulus at most one and vanishes at every retained child. The weight vanishes at discarded children. For any positions $c_1,\ldots,c_n$, with repetitions allowed,

<a id="equation-sharp-first-order-recovery-by-retained-children-all-symmetric-powers-of-the-direction"></a>

$$
\mathbb E V_j\prod_{s=1}^n G_{c_s}
              =\prod_{s=1}^n\operatorname{sgn}(j-c_s),\qquad
            \|V_j\|_{L^q}\le\frac{n^n}{n!}L_b^n .
\tag{26.2.26}
$$

 Indeed the phases select exactly the permutations, each giving the same expectation by independence of the copies. Use $W_j=V_j\bar\eta^n$, with a further independent uniform phase $\eta$, to select exactly degree $n$. One can instead keep a single uniformly chosen child $u$, use $G_c=\operatorname{sgn}(u-c)$ and $V_u=b$ with the others zero. This gives the same moments at cost $b^{1/p}$.

Mix the rule of [Proposition 26.2.3(v)](#part-sharp-first-order-recovery-by-retained-attaining-the-local-slope) with the cheaper of these rules at each $n\ge2$ multiplied by $r^n$, as specified at the end of [Proposition 26.2.3(v)](#part-sharp-first-order-recovery-by-retained-attaining-the-local-slope). The sum of costs converges by the single-child bound. We now have a rule with directions denoted $g_c$, weights $W_j(\eta)$ and cost at most

<a id="equation-sharp-first-order-recovery-by-retained-children-all-symmetric-powers-of-the-direction-2"></a>

$$
\mathcal N=1+r(C\log b+K)+
       \sum_{n\ge2} r^n \min\left\{b^{1/p},\,\frac{n^n}{n!}L_b^n\right\}.
\tag{26.2.27}
$$

 Its moments are

$$
\mathbb E\left[ W_j(\eta)\prod_{s=1}^n(\eta g_{c_s})\right]
      =r^n\prod_{s=1}^n\operatorname{sgn}(j-c_s)\quad(n\ge0),
$$

 including the empty product. The weight now uses higher negative modes. [Proposition 26.2.3(iv)](#part-sharp-first-order-recovery-by-retained-the-limitation-on-one-node-recovery) for $p<2$ bounds the first-order rule separately. When $e L_b r<1$ the tail in [(26.2.27)](#equation-sharp-first-order-recovery-by-retained-children-all-symmetric-powers-of-the-direction-2) is bounded by $(e L_b r)^2/(1-e L_b r)$, since $n!\ge(n/e)^n$ by integration of $\log x$.

<a id="part-sharp-first-order-recovery-by-retained-the-simultaneous-substitution"></a>

#### (vii) The simultaneous substitution

Put $m_0=\lceil\log_b k\rceil$, pad to $b^{m_0}$ leaves with unused variables and zero output components, and use the ordered tree of [Proposition 26.2.2(iii)](#part-retaining-many-children-in-the-ordered-coefficients-with-several-active-depths). At each visited node draw a fresh independent copy of the full rule in [Proposition 26.2.3(vi)](#part-sharp-first-order-recovery-by-retained-all-symmetric-powers-of-the-direction). At every intervening split and inside every discarded child, assign all corresponding input coordinates the value $\eta g_c$ with the position $c$ of that split or child. Only visit retained children. The assignments are disjoint. The resulting single input $X$ has all coordinates bounded by one. For each leaf $j$ let $Z_j$ be the product of the weights on the path, zero if discarded. One may draw randomness at all nodes in advance. Independence and the per-child norm bound give $\|Z_j\|_{L^q}\le\mathcal N^{m_0}$.

For any polynomial $P$ in the input coordinates,

$$
\mathbb E Z_j P(X)=P(r s^j).
$$

 To check a monomial, on a surviving path first integrate all variables in off-path retained subtrees. Every positive degree belonging to such a subtree makes the term zero. Indeed after fixing the other randomness the assigned coordinates are multiples of independent node phases, and the path weight involves none of those phases. This has the same effect as using the parent value $\eta g_c=0$ throughout each such subtree. Now partition the monomial factors by the path node where they are a split between children or lie inside a child away from the path. At that node the prescribed sign equals $\operatorname{sgn}(j'-c)$ with $j'$ the path child. The node moment of [Proposition 26.2.3(vi)](#part-sharp-first-order-recovery-by-retained-all-symmetric-powers-of-the-direction) gives exactly the product of the target values. There are no missing terms for discarded paths since the corresponding factor $W_{j'}$ is zero. Independence along the path permits taking these expectations successively.

Apply this identity to each component of $f(\rho\,\cdot)$ with $0<\rho<1$, by uniform polynomial approximation on the closed polydisk and the first-norm bound on $Z_j$. Thus

$$
\sum_j |f_j(\rho r s^j)|^p
      \le\mathcal N^{p m_0}
                   \mathbb E\sum_j |f_j(\rho X)|^p
      \le\mathcal N^{p m_0}.
$$

 Let $\rho\uparrow1$. This proves $A_{k,p}(r)\le\mathcal N^{m_0}$. With $C>C_p^*$ and $b$ fixed, first take the upper limit in $k$, then divide the exponent by $r$ and take the upper limit as $r\downarrow0$. The result is at most $C+K/\log b$. Send $b\to\infty$ and finally $C\downarrow C_p^*$, proving [(26.2.18)](#equation-sharp-first-order-recovery-by-retained-children-bounds-and-the-local-question-2).

The obstruction [(26.2.20)](#equation-sharp-first-order-recovery-by-retained-children-bounds-and-the-local-question-4) applies to an independent circle phase at a node and a direction zero on all retained children. It does not impose a lower bound on $\Lambda_p$. Even the improved tensor bound in [(26.2.27)](#equation-sharp-first-order-recovery-by-retained-children-all-symmetric-powers-of-the-direction-2) does not permit sending $b$ to infinity at a fixed positive radius with a small tail. A related test for the unrestricted slope is to allow a child to inherit a nonzero common shift from the parent and still recover all descendant evaluations without repeated loss of radius. This violates the zero-set hypothesis in [(26.2.23)](#equation-sharp-first-order-recovery-by-retained-children-a-sharp-integral-on-the-zero) and requires a new substitution argument. Neither the unrestricted slope nor any uniform bidisk inverse bound follows here.

<a id="section-scalar-mixed-tests-and-lexicographic-order"></a>

## 26.3. Scalar mixed tests and lexicographic order

A scalar mixed test can be optimized for the lexicographic order. A radial differential equation determines its limiting coefficient, and scalarization can recover the same coefficient at several separated powers simultaneously.

<a id="proposition-scalar-mixed-tests-and-a-lexicographic-extremum"></a>

### Proposition 26.3.1. Scalar mixed tests and a lexicographic extremum (conditional)

Restrict the one-coordinate test of [Proposition 5.2.2](dual-tests-and-two-coordinate-trace-costs.md#proposition-the-exact-one-coordinate-test-on-a-family-of-templates) to **one scalar conjugated disk function**. We obtain a different loss, strictly less than the inverse square root for each $k\ge2$. This gives a new sufficient threshold using only scalar disk functions, and a sharp comparison on the constructed templates under hypothetical failure. We do not have the required uniform strict gain.

<a id="part-scalar-mixed-tests-and-a-lexicographic-the-constants-and-the-implication"></a>

#### (i) The constants and the implication

Use $A=A(\mathbb D^2)$, normalized Haar, and the original closed-bidisk bounds $\delta\le|F|\le1$ for fixed $m\ge1,\ 0<\delta<1$. Write

$$
T_1(F,\nu)=\sup_{\|H\|_\infty,\|b\|_\infty\le1}
                  \left|\int F H\,\overline{b(z)}\,d\nu\right|,
       \qquad H\in A^m,\quad b\in A(\mathbb D).
$$

 One common pair $H,b$ is used for the whole probability. In $\mathbb Z^k$ call a nonzero index positive if its **last** nonzero component is positive. Let $\mathcal H_k$ consist of $L^\infty(\mathbb T^k)$ functions having no negative indices for this order. Set

<a id="equation-scalar-mixed-tests-and-a-lexicographic-extremum-the-constants-and-the-implication"></a>

$$
c_k=\frac1k\sup_{B\in\mathcal H_k,\ |B|\le1}
                          \Re\sum_{i=1}^k \widehat B(e_i).
\tag{26.3.1}
$$

 Here the $e_i$ are unit indices. Product Fejér means give the same supremum on Laurent polynomials in this class. We have

<a id="equation-scalar-mixed-tests-and-a-lexicographic-extremum-the-constants-and-the-implication-2"></a>

$$
c_1=1,\qquad c_2=5/8,\qquad
              1/k\le c_k<1/\sqrt k\quad(k\ge2).
\tag{26.3.2}
$$

 Indeed weak-star compactness gives attainment. Parseval and Cauchy–Schwarz give the upper bound, with equality requiring $B=\sum_i w_i/\sqrt k$, impossible in the unit ball if $k>1$. Use one monomial for the lower bound. For two variables write $x(w_1)$ for the mean in $w_2$ and $y(w_1)$ for the first coefficient there. Then $|y|\le1-|x|^2$ by Schwarz–Pick applied on a.e. section, and

$$
\Re(\widehat B(e_1)+\widehat B(e_2))
                    \le\|x\|_2+1-\|x\|_2^2\le5/4.
$$

 Equality holds with $x=w_1/2,\ B=(x+w_2)/(1+\bar x w_2)$, which belongs to $\mathcal H_2$.

Fix **any** initial parent $F_*$, torus probability $\sigma$, trace point $a\in\mathbb D$, $k\ge1$, collar width $0<\alpha<1$ and error $\epsilon>0$. As in [(5.2.8)](dual-tests-and-two-coordinate-trace-costs.md#equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions) write $\lambda_0,L$ for the norms of the functional $J\mapsto\int F_*J\,d\sigma$ on $A^m,\mathcal L_a^m$, respectively. The latter space allows continuous dependence on the first angle, analyticity in $w$, and requires the trace at $w=a$ analytic in $z$. Then we can choose the templates of [(5.2.12)](dual-tests-and-two-coordinate-trace-costs.md#equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions-5) with

<a id="equation-scalar-mixed-tests-and-a-lexicographic-extremum-the-constants-and-the-implication-3"></a>

$$
\boxed{\quad
  L c_k-\epsilon\le T_1(F,\nu)
              \le L c_k+(1+c_k)\lambda_0+\epsilon,\qquad
                  \max_i|L_i(F,\nu)-L|<\epsilon .\quad}
\tag{26.3.3}
$$

 Here $L_i$ is the separate physical score [(5.2.11)](dual-tests-and-two-coordinate-trace-costs.md#equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions-4). The parent is a composition with $C_F\le C_{F_*}$ and the same closed gap and length. There is one strictly positive trigonometric polynomial density $\rho_0$ with both marginals Haar, one $0<r<1$, and for every sufficiently large integer $R$

$$
J_i=R^i,\quad r_i=r^{1/J_i}>1-\alpha,\quad
 \rho_i=\rho_0(\zeta^{J_i},\omega^{J_i}),\qquad
       \nu=\frac1k\sum_i\operatorname{law}_{\rho_i dm_2}
                                         (r_i\zeta,r_i\omega).
$$

 The parent and physical tests may vary with $R$. In particular, on all such templates, either uniform lower bound

<a id="equation-scalar-mixed-tests-and-a-lexicographic-extremum-the-constants-and-the-implication-4"></a>

$$
T_1\ge c_k+\tau,\qquad\text{or}\qquad
 T_1-\frac{c_k}{k}\sum_i L_i\ge\tau
\tag{26.3.4}
$$

 with even one fixed $k\ge2,\ \tau>0$ implies $C_{F_*}\le(1+c_k)/\tau$ for every initial parent. Take its inverse norming law with $\lambda_0=1/C_{F_*}$ by [Proposition 5.4.5(ii)](dual-tests-and-two-coordinate-trace-costs.md#part-one-family-of-interior-laws-for-a-common-angular-template-and-infrequent-peaks) and let $\epsilon\downarrow0$ in [(26.3.3)](#equation-scalar-mixed-tests-and-a-lexicographic-extremum-the-constants-and-the-implication-3). Use $L\le1$ for the first version. All data except $F_*,\sigma,a,k,\alpha$ may change with the error. Under failure the difference in the second version can tend to zero, with its leading term attained up to vanishing error. This last statement uses both inequalities of [(26.3.3)](#equation-scalar-mixed-tests-and-a-lexicographic-extremum-the-constants-and-the-implication-3) and is conditional.

<a id="part-scalar-mixed-tests-and-a-lexicographic-a-scalar-bound-for-separated-analytic-bands"></a>

#### (ii) A scalar bound for separated analytic bands

Suppose $k,r$ are fixed and $a_i$ are scalar analytic contractions on the disk with orders at zero at least $J_i$. For every contractive disk algebra $b$,

<a id="equation-scalar-mixed-tests-and-a-lexicographic-extremum-a-scalar-bound-for-separated-analytic"></a>

$$
\frac1k\left|\sum_i\int_{\mathbb T}
                        a_i(\zeta)\overline{b(r_i\zeta)}\,dm\right|
                   \le c_k+o_R(1) .
\tag{26.3.5}
$$

 The error is uniform in all functions. Move the radial dilations onto the $a_i$'s. Replace each $a_i(r_i\cdot)$ by its Fejér polynomial $p_i$ of order $N_i=\lfloor\sqrt R\,J_i\rfloor$. This is contractive, supported in $[J_i,N_i]$, and the second-norm error is at most $\sup_{n\ge0} r^{n/J_i}\min(1,n/(N_i+1))=O_r(R^{-1/2})$ by the coefficient formula.

Given $\zeta$ of Haar law, independently choose $w_i\in\mathbb T$ of Poisson law at $p_i(\zeta)$, allowing a point mass on the circle. Denote the marginal law of $w$ by $\mu_R$, and weight that law by the conditional expectation of $b(\zeta)$ given $w$ to get $\Lambda_R$. Thus $|\Lambda_R|\le\mu_R$. For any fixed nonzero multi-index, the conditional moment of $w^\beta$ given $\zeta$ is the product of $p_i^{\beta_i}$ at positive entries and $\bar p_i^{-\beta_i}$ at negative ones. Its Fourier support in $\zeta$ has the strict sign of the last nonzero entry for large $R$, since $N_{i-1}/J_i\to0$. Consequently $\mu_R$ tends weakly to Haar. For every negative index $\beta$, the integral of $b(\zeta)\bar w^\beta$ is zero for sufficiently large $R$, as the conditional factor has strictly positive support. Any weak limit of $\Lambda_R$ therefore has density $B\in\mathcal H_k,\ |B|\le1$ against Haar. This uses domination against all continuous tests before passing to the limit. Since $\widehat\Lambda_R(e_i)=\int b\bar p_i\,dm$, [(26.3.1)](#equation-scalar-mixed-tests-and-a-lexicographic-extremum-the-constants-and-the-implication) proves [(26.3.5)](#equation-scalar-mixed-tests-and-a-lexicographic-extremum-a-scalar-bound-for-separated-analytic) by compactness, including uniformity by the same argument on any proposed violating sequence. The independent Poisson choices are just for this proof. No replacement of the actual sampling law by a product is assumed.

<a id="part-scalar-mixed-tests-and-a-lexicographic-producing-the-bands-with-norm"></a>

#### (iii) Producing the bands with norm $L+\lambda_0$

Use [Proposition 5.2.2(ii)](dual-tests-and-two-coordinate-trace-costs.md#part-the-exact-one-coordinate-test-on-choice-of-parameters-and-composition) with its notation for the gates, the pushed-forward probability, the row $f$ after the automorphisms, the smoothed positive probability density $P$, the product Fejér kernel $K$ of degree $N$, and

$$
(X_i,Y_i)=\Pi(\zeta^{J_i},\omega^{J_i}),\qquad
          \Pi(z,w)=(z^M w,zw^M),\quad M>N .
$$

 All small errors in this section can be prescribed with $k$ fixed. We choose the finite tests for [(5.2.12)](dual-tests-and-two-coordinate-trace-costs.md#equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions-5) and include the test for [Proposition 26.3.1(iv)](#part-scalar-mixed-tests-and-a-lexicographic-matching-the-leading-term) of this argument. First the gates and automorphisms are fixed, next the finite approximations and smoothing, then $K,M$, then the additional powers of [Proposition 26.3.1(iv)](#part-scalar-mixed-tests-and-a-lexicographic-matching-the-leading-term), then $r$ close to one and finally $R$ large. In particular [(5.2.15)](dual-tests-and-two-coordinate-trace-costs.md#equation-the-exact-one-coordinate-test-on-a-choice-of-parameters-and-composition-3) permits replacing $F(r_i\zeta,r_i\omega)$ by $f(X_i,Y_i)$ with a uniformly small error in each pairing. No approximations of an arbitrary testing column are used here.

The functional $J\mapsto\int fJ P\,dm_2$ on $\mathcal L_0^m$ and on $A^m$ has norm at most $L+o(1)$ and $\lambda_0+o(1)$ respectively by the rotation estimate of [Proposition 5.2.2(ii)](dual-tests-and-two-coordinate-trace-costs.md#part-the-exact-one-coordinate-test-on-choice-of-parameters-and-composition). Extend the two functionals separately to continuous columns on the torus without increasing their norms, obtaining row measures $S,T$ of those variation bounds. Their difference annihilates $A^m$. For any scalar disk test $b$ and analytic column $H$ write $H_i=H(r_i\zeta,r_i\omega)$. The contraction

$$
D_i(y)=\int K(y/(X_i,Y_i)) H_i\overline{b(r_i\zeta)}\,dm_2
$$

 belongs to $\mathcal L_0^m$ by the second-frequency check of [Proposition 5.2.2(iii)](dual-tests-and-two-coordinate-trace-costs.md#part-the-exact-one-coordinate-test-on-a-compression-that-preserves-the-joint-matrix-bound). Indeed the compressed indices $(u,v)$ obey $u+Mv\ge0$, which on the box means $v>0$ or $v=0,\ u\ge0$. Moving $K$ onto $fP$ costs $o(1)$ by its choice there. The physical pairing is thus, up to $o(1)$,

<a id="equation-scalar-mixed-tests-and-a-lexicographic-extremum-producing-the-bands-with-norm"></a>

$$
\int D_i\,dS\quad\text{with row-column pairing understood}
       \ =\ \int ((K*S)(X_i,Y_i)) H_i
                                   \overline{b(r_i\zeta)}\,dm_2 .
\tag{26.3.6}
$$

 The pullback of $K*T$ contributes at most $\lambda_0+o(1)$ in modulus by positivity and invariance of Haar.

Put

$$
a_i(\zeta)=\int_{\mathbb T}
                     ((K*(S-T))(X_i,Y_i)) H_i\,dm(\omega).
$$

 For every fixed $\zeta$ the integral of $K(y/(X_i,Y_i))$ in $\omega$ is one, since $u+Mv\ne0$ on the nonzero box. Thus $\|a_i\|_\infty\le L+\lambda_0+o(1)$. Moreover $a_i$ is analytic with order at least $J_i$. In the convolution only frequencies with $u>0$ or $v>0$ can occur, by annihilation. To survive integration against analytic $H_i$ in the second coordinate one needs $u+Mv\le0$. This forces $v\le0,\ u>0$, hence $Mu+v\ge1$. The frequency after pulling back is at least $J_i$ in the first coordinate, and multiplication by $H_i$ cannot decrease it. Apply [(26.3.5)](#equation-scalar-mixed-tests-and-a-lexicographic-extremum-a-scalar-bound-for-separated-analytic) to these common-bound functions after scaling. This proves the upper inequality in [(26.3.3)](#equation-scalar-mixed-tests-and-a-lexicographic-extremum-the-constants-and-the-implication-3). The two extensions were used to retain $L$ in the leading term and analyticity in the first angle at the same time.

<a id="part-scalar-mixed-tests-and-a-lexicographic-matching-the-leading-term"></a>

#### (iv) Matching the leading term

Take a contractive Laurent polynomial $B$ as in [(26.3.1)](#equation-scalar-mixed-tests-and-a-lexicographic-extremum-the-constants-and-the-implication) with the objective within a small error. Rotate the individual variables so that its first coefficients are nonnegative. Choose a polynomial $D$ in the transported trace class approximating its near optimizer for $L$ as in [Proposition 5.2.2](dual-tests-and-two-coordinate-trace-costs.md#proposition-the-exact-one-coordinate-test-on-a-family-of-templates). It is contractive with spectrum [(5.2.13)](dual-tests-and-two-coordinate-trace-costs.md#equation-the-exact-one-coordinate-test-on-a-choice-of-parameters-and-composition), and $\Re\int fDP\,dm_2\ge L-o(1)$. Choose a positive integer $n$ so large that $z^n D(\Pi(z,w))$ is analytic and that the first-coordinate degrees in a fixed uniformly accurate trigonometric approximation to $(fDP)\circ\Pi$ have absolute value $<n$. The latter step involves only fixed continuous data. Use

$$
b(z)=B(z^{nJ_1},\ldots,z^{nJ_k}),\qquad
       H(z,w)=\sum_i e_i(z,w) z^{nJ_i} D(X_i,Y_i)
$$

 where $e_i$ in this formula are the analytic gates in [(5.2.14)](dual-tests-and-two-coordinate-trace-costs.md#equation-the-exact-one-coordinate-test-on-a-choice-of-parameters-and-composition-2), and now the monomials $X_i,Y_i$ are evaluated at $z,w$. The last-index sign of every nonconstant monomial in $B$ gives a positive power of $z$ for sufficiently large $R$. Thus $b$ is analytic and contractive. Each summand before the gate in $H$ is an analytic contraction, and the gates have absolute sum at most one. This is a single admissible test pair.

At circle $i$, retain just its own ungated column by [(5.2.15)](dual-tests-and-two-coordinate-trace-costs.md#equation-the-exact-one-coordinate-test-on-a-choice-of-parameters-and-composition-3), with small mean error. Terms of $b$ having last index $>i$ are uniformly small at radius $r_i$ as $R\to\infty$, since their power divided by $J_i$ tends to $+\infty$. For the other terms and the retained column use torus values with uniformly small error by taking $r$ sufficiently close to one before increasing $R$. After the parent replacement [(5.2.15)](dual-tests-and-two-coordinate-trace-costs.md#equation-the-exact-one-coordinate-test-on-a-choice-of-parameters-and-composition-3) the remaining product before the character factors is $((fDP)\circ\Pi)(\zeta^{J_i},\omega^{J_i})$. Use the fixed trigonometric approximation above. A surviving index $\beta$ from $B$ must satisfy

$$
n\sum_{j<i}\beta_j J_j
                 =\big(v+n(1-\beta_i)\big)J_i,
                    \qquad |v|<n
$$

 for a first frequency $v$ of that approximation. For large $R$ the left side is smaller in modulus than $J_i$, so both sides vanish. Lacunarity on the fixed finite list gives $\beta_j=0$ for $j<i$, and then $\beta_i=1,\ v=0$. The second frequency must also vanish. This leaves precisely $\overline{\widehat B(e_i)}\int fDP\,dm_2$ up to the prescribed errors. Averaging proves the lower bound of [(26.3.3)](#equation-scalar-mixed-tests-and-a-lexicographic-extremum-the-constants-and-the-implication-3), and the finite choices for [(5.2.12)](dual-tests-and-two-coordinate-trace-costs.md#equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions-5) still give the score assertion. This construction shows that the scalar limitation really occurs in the common physical test. It does not use an independent choice of $b$ at each radius.

A related question concerns the asymptotic size of $c_k$. A pointwise contraction in the scalar lexicographic class is constrained at each step by a whole analytic disk with the previous value as its center. The resulting constants apply only to scalar testing. A lower bound for general column tests need not pass to this subclass.

<a id="proposition-the-large-k-constant-for-scalar-mixed-tests"></a>

### Proposition 26.3.2. The large-k constant for scalar mixed tests

Unconditional proof for the constants of [(26.3.1)](#equation-scalar-mixed-tests-and-a-lexicographic-extremum-the-constants-and-the-implication). We identify the limit by a scalar differential equation in the disk. In particular the scalar reduction of the sufficient threshold persists on the leading scale. The argument supplies no universal strict lower gain for actual parents.

<a id="part-the-large-k-constant-for-scalar-result"></a>

#### (i) Result

Let $U$ denote the positive radial solution, continuous on the closed disk and smooth inside, of

<a id="equation-the-large-k-constant-for-scalar-mixed-result"></a>

$$
U\,\Delta U=-2,\qquad U|_{\mathbb T}=0,
\tag{26.3.7}
$$

 where $\Delta$ is the ordinary real Laplacian. Then

<a id="equation-the-large-k-constant-for-scalar-mixed-result-2"></a>

$$
\boxed{\qquad \lim_{k\to\infty}\sqrt k\,c_k=U(0)=\alpha,
                       \qquad 0.8363<\alpha<0.8364 .\qquad}
\tag{26.3.8}
$$

 The decimal enclosure uses only the integer check in [Proposition 26.3.2(v)](#part-the-large-k-constant-for-scalar-integer-enclosure-for-the-constant). The limit and strict inequality $\alpha<1$ are independent of it.

For [(26.3.7)](#equation-the-large-k-constant-for-scalar-mixed-result) first solve $\Delta u=-2/u$ with $u(0)=1$, in the variable $t=|z|^2$ writing $v(t)=u(z)$. Then

<a id="equation-the-large-k-constant-for-scalar-mixed-result-3"></a>

$$
(tv')'=-1/(2v),\qquad
          -v'(t)=\int_0^1\frac{ds}{2v(st)}.
\tag{26.3.9}
$$

 The integrated second equation is a contraction on continuous functions with values in $[1/2,1]$ on a sufficiently short interval starting at zero. It yields a smooth solution by repeated differentiation, unique there. Away from zero continue the ordinary differential equation while $v>0$. It is decreasing, with $-v'\ge1/2$ and increasing, so there is a first endpoint $T\le2$, with $v(T)=0$ by continuity from the left. Scaling gives $U(z)=v(T|z|^2)/\sqrt T$, the unique radial solution, and $\alpha=1/\sqrt T$. In fact $\alpha<1$. The comparison $v(t)\ge\sqrt{1-t}$ on $0\le t<1$ follows by differentiating $v^2$ and using $-v'\le1/(2v)$. The derivative inequality for $v^2$ is strict for $t>0$ while $v>0$, so $T>1$. We will also use

$$
1-|z|^2\le 2\alpha\, U(z)
$$

 by [(26.3.7)](#equation-the-large-k-constant-for-scalar-mixed-result) and comparison with the indicated quadratic.

<a id="part-the-large-k-constant-for-scalar-the-one-step-bound"></a>

#### (ii) The one-step bound

For any scalar Schur function $f$ with $f(0)=x$, including constant functions, we have

<a id="equation-the-large-k-constant-for-scalar-mixed-the-one-step-bound"></a>

$$
\int_{\mathbb T} U(f)\,dm\ \le\
               U(x)-\frac{|f'(0)|^2}{2U(x)}
\tag{26.3.10}
$$

 for $|x|<1$. At a boundary center the disk is constant and we take the last term to be zero. To prove it, first work on every subdisk of radius $\rho<1$ with $|x|<1$. The Green formula with $dA=dx_1dx_2/\pi$ gives

$$
U(x)-\int_{\mathbb T}U(f(\rho\zeta))\,dm(\zeta)
       =\frac12\int_{|z|<\rho}\log(\rho^2/|z|^2)
                             \frac{|f'(z)|^2}{U(f(z))}\,dA(z).
$$

 Indeed $\Delta(U\circ f)=-2|f'|^2/(U\circ f)$. On every inner circle the mean of $U\circ f$ is at most $U(x)$ by superharmonicity and the mean of $f'$ is $f'(0)$. Weighted Cauchy–Schwarz bounds the mean of the quotient below by $|f'(0)|^2/U(x)$. The log kernel has mass $\rho^2$. Let $\rho\uparrow1$ using continuity and boundedness of $U$ and a.e. radial limits. This proves [(26.3.10)](#equation-the-large-k-constant-for-scalar-mixed-the-one-step-bound).

For $s>0$, completing the square gives

<a id="equation-the-large-k-constant-for-scalar-mixed-the-one-step-bound-2"></a>

$$
\Re f'(0)+s\int U(f)\,dm
            \le \left(s+\frac1{2s}\right)U(x).
\tag{26.3.11}
$$

 There is no uniform bound on the derivatives near the boundary in this step.

<a id="part-the-large-k-constant-for-scalar-upper-bound-on-the-ordered-torus"></a>

#### (iii) Upper bound on the ordered torus

Take any $B\in\mathcal H_k,\ |B|\le1$, in the notation of [Proposition 26.3.1](#proposition-scalar-mixed-tests-and-a-lexicographic-extremum), with independent Haar variables $w_1,\ldots,w_k$. Put $X_i=\mathbb E(B\mid w_1,\ldots,w_i)$ including the scalar $X_0=\int B$. Given the earlier variables, the function $f(w_i)=X_i$ has only nonnegative indices in the last variable and is the boundary value of a scalar Schur function with center $X_{i-1}$. Indeed every forbidden coefficient at that last index vanishes as a function of the past by Fourier uniqueness. The first coefficient $a_i$ on this conditional disk satisfies $\mathbb E a_i=\widehat B(e_i)$. Conversely such a bounded successive choice of analytic disks with these centers produces an admissible $B=X_k$. To see this, write $X_k=X_0+\sum_i(X_i-X_{i-1})$. Each difference has strictly positive index in its last variable.

For one remaining step Schwarz–Pick gives $\Re a_i\le1-|X_{i-1}|^2\le s_1 U(X_{i-1})$ with $s_1=2\alpha$. For $n\ge2$ use $s_n=s_{n-1}+1/(2s_{n-1})$. Iterating [(26.3.11)](#equation-the-large-k-constant-for-scalar-mixed-the-one-step-bound-2) backwards with $n$ steps remaining gives

$$
k c_k\le s_k\alpha,\qquad s_k^2=k+O(\log(2k)).
$$

 For the asymptotic, $s_n^2-s_{n-1}^2=1+1/(4s_{n-1}^2)$ and $s_{n-1}^2\ge s_1^2+n-2$. This proves the upper half of [(26.3.8)](#equation-the-large-k-constant-for-scalar-mixed-result-2).

<a id="part-the-large-k-constant-for-scalar-lower-bound-by-small-circular-steps"></a>

#### (iv) Lower bound by small circular steps

Fix $0<R<1$ and put $W(x)=(U(x)-U(R))_+$. Choose a sufficiently large $N=N(R)$, and let $p_n=(\sqrt n-\sqrt N)_+$. For each state $x$ in the closed disk with $n\ge1$ steps remaining use a constant disk if $n\le N$ or $|x|\ge R$. Otherwise use

$$
f(w)=x+d w,\qquad d=U(x)/\sqrt n .
$$

 These disks stay in $|z|\le(1+R)/2$ in the moving case by the choice of $N$. Uniform Taylor expansion there and angular averaging give

$$
\int W(x+d w)\,dm(w)
          \ \ge\ W(x)+\frac{d^2}4\Delta U(x)-C_R d^4
          \ =\ W(x)-\frac{d^2}{2U(x)}-C_R d^4 .
$$

 Here $W\ge U-U(R)$ even at points leaving $|z|<R$, and the odd terms vanish. Thus

<a id="equation-the-large-k-constant-for-scalar-mixed-lower-bound-by-small-circular-steps"></a>

$$
d+p_{n-1}\int W(x+d w)\,dm(w)\ge p_n W(x).
\tag{26.3.12}
$$

 Indeed after subtracting $p_{n-1}W(x)$, the left side is at least $U(x)/(2\sqrt n)-C_R n^{-3/2}$, whereas the target is at most $W(x)/(2\sqrt n)+C_R n^{-3/2}$. The difference $U(R)>0$ absorbs the errors for large enough $N$. For either constant choice the corresponding inequality with $d=0$ holds directly.

Start at zero and take these Borel choices of disks successively, decreasing $n$ by one. The terminal $B$ belongs to $\mathcal H_k$ by [Proposition 26.3.2(iii)](#part-the-large-k-constant-for-scalar-upper-bound-on-the-ordered-torus) and all its first coefficients are nonnegative. Summing [(26.3.12)](#equation-the-large-k-constant-for-scalar-mixed-lower-bound-by-small-circular-steps) after taking conditional expectations proves $k c_k\ge p_k W(0)$. First take $k\to\infty$ with $R$ fixed, then $R\uparrow1$. This proves the lower half. In particular only functions with increments linear in the newest variable were needed asymptotically. Fejér approximation as in [Proposition 26.3.1](#proposition-scalar-mixed-tests-and-a-lexicographic-extremum) gives actual scalar test polynomials for each prescribed finite $k$ and accuracy.

<a id="part-the-large-k-constant-for-scalar-integer-enclosure-for-the-constant"></a>

#### (v) Integer enclosure for the constant

The following self-contained JavaScript check is part of this argument. It can be run unchanged with Node. We describe its verification to separate the short enclosure from the analytic argument.

At time $t$ keep $l\le v(t)\le u,\ a\le -v'(t)\le b$. If $4h\le l^2$, the comparison $(v^2)'\ge-1$ gives positivity through $t+h$ and $v(t+h)\ge l-h/l=:d$. By monotonicity and integration of [(26.3.9)](#equation-the-large-k-constant-for-scalar-mixed-result-3), the next derivative magnitude is between

$$
A=\frac{ta+h/(2u)}{t+h},\qquad
           B=\frac{tb+h/(2d)}{t+h}.
$$

 The next value lies in $[l-h B,u-h a]$ by increasing derivative magnitude. Round each endpoint outwards. Since the eventual zero satisfies $t<T\le t+u/a$, rational comparison now suffices. The step selection affects accuracy only.

```js
// Integers denote reals multiplied by q, except for n and the final test.
const q = 10n ** 19n;
const up = (a,b) => (a+b-1n)/b;
let t=0n, h=q/100000n, l=q, u=q, a=q/2n, b=q/2n, n=0;
while (l>q/25000n && n<500000) {
  while (4n*q*h>l*l) h/=10n;
  if (h===0n || a<0n || l>u || a>b) throw Error("step");
  const d=l-up(h*q,l);
  const A=(2n*u*t*a+h*q*q)/(2n*u*(t+h));
  const B=up(2n*d*t*b+h*q*q,2n*d*(t+h));
  l-=up(h*B,q);
  u-=(h*a)/q;
  t+=h; a=A; b=B; ++n;
}
if (l<=0n || a<=0n || t<=0n || l>u || a>b) throw Error("interval");
if (8363n**2n*(t*a+u*q)>=10000n**2n*q*a ||
    8364n**2n*t<=10000n**2n*q) throw Error("bound");
console.log({n,t,l,u,a,b});
```

The check takes 314390 iterations. The final scaled time is 14295013184000000000, with scaled value endpoints 399998246562760 and 4705677998780698. The last two integer comparisons give exactly the strict inequalities in [(26.3.8)](#equation-the-large-k-constant-for-scalar-mixed-result-2).

<a id="part-the-large-k-constant-for-scalar-scope"></a>

#### (vi) Scope

If a uniform lower bound $T_1\ge(\alpha+\tau)/\sqrt k$, $\tau>0$, holds on the templates of [Proposition 26.3.1](#proposition-scalar-mixed-tests-and-a-lexicographic-extremum) along an unbounded sequence, the original class has uniform inversion by [(26.3.4)](#equation-scalar-mixed-tests-and-a-lexicographic-extremum-the-constants-and-the-implication-4) at one sufficiently large $k$. A scalar lower bound obtained by an arbitrary projection from higher dimensional tests may lose a constant. One possibility is to determine this loss for analytic mixed columns produced by parent division, using their sum of pointwise norms as well as the distinguished frequencies.

<a id="proposition-simultaneous-scalarization-of-separated-powers"></a>

### Proposition 26.3.3. Simultaneous scalarization of separated powers

Unconditional scalarization and sharpness, followed by a conditional application to [Proposition 5.4.6](dual-tests-and-two-coordinate-trace-costs.md#proposition-bounded-total-mixed-columns-on-overlapping-bands). We use the exact constant $\alpha$ of [Proposition 26.3.2](#proposition-the-large-k-constant-for-scalar-mixed-tests). A fixed gap ratio works at all sufficiently large list lengths, with the same coefficient on **every** term including the last one.

<a id="part-simultaneous-scalarization-of-separated-powers-two-tests"></a>

#### (i) Two tests

Keep the parent class and the scalar test $T_1$ of [Proposition 26.3.1](#proposition-scalar-mixed-tests-and-a-lexicographic-extremum). On any probability $\nu$ on the closed bidisk define $T_{\Sigma,k,G}$ as the supremum of

<a id="equation-simultaneous-scalarization-of-separated-powers-two-tests"></a>

$$
\left|\int F\sum_{j=1}^k\bar z^{n_j}V_j\,d\nu\right|,
 \qquad 1\le n_1,\quad n_{j+1}\ge G n_j,\quad
      \sup_{\xi\in\mathbb T^k}\left\|\sum_j\xi_j V_j\right\|_\infty\le1.
\tag{26.3.13}
$$

 Here $G\ge2$ is an integer, the exponents are integers, and $V_j\in A^m$. Lists with fewer entries are padded by zeros at the end. The sum of pointwise column norms at most one suffices for the last constraint. Throughout all norms are Euclidean on columns.

For every $0<\epsilon<\alpha$ there are integers $G_0,k_0$ depending only on $\epsilon$ such that for **every** $G\ge G_0,\ k\ge k_0$

<a id="equation-simultaneous-scalarization-of-separated-powers-two-tests-2"></a>

$$
\boxed{\qquad T_1(F,\nu)\ \ge\
              \frac{\alpha-\epsilon}{\sqrt k}\,T_{\Sigma,k,G}(F,\nu).\qquad}
\tag{26.3.14}
$$

 There is no dependence on the parent or law. More precisely, for every list in [(26.3.13)](#equation-simultaneous-scalarization-of-separated-powers-two-tests) there are scalar disk algebra contractions $b_\xi(z)$, continuous in $\xi\in\mathbb T^k$, with

<a id="equation-simultaneous-scalarization-of-separated-powers-two-tests-3"></a>

$$
\int_{\mathbb T^k} \bar\xi_j b_\xi(z)\,dm_k(\xi)
                  =a_j z^{n_j},\qquad a_j\ge(\alpha-\epsilon)/\sqrt k
                              \quad(1\le j\le k).
\tag{26.3.15}
$$

 The $a_j$'s are real. In fact they can be taken equal by averaging independent rotations of $\xi_j$ with the desired mean. To see [(26.3.14)](#equation-simultaneous-scalarization-of-separated-powers-two-tests-2), use $H_\xi=\sum_j \xi_j(\alpha-\epsilon)V_j/(a_j\sqrt k)$, a contraction by the maximum principle in the phase polydisk. Average the pairings with $\overline{b_\xi}$. A single common pair achieves at least the modulus of this average.

<a id="part-simultaneous-scalarization-of-separated-powers-a-polynomial-disk-step"></a>

#### (ii) A polynomial disk step

For the function $U$ of [Proposition 26.3.2](#proposition-the-large-k-constant-for-scalar-mixed-tests) and any small $\eta>0$ choose a real polynomial $p$ such that

<a id="equation-simultaneous-scalarization-of-separated-powers-a-polynomial-disk-step"></a>

$$
\psi(x)=(1-|x|^2)p(|x|^2),\quad
    0\le\psi\le U,\quad U-\psi\le\eta,\quad
                    \psi(x)\le C_\eta(1-|x|).
\tag{26.3.16}
$$

 Indeed $U/(1-|x|^2)\ge1/(2\alpha)$. Truncate this ratio above at a large fixed value. The truncated function of $|x|^2$ is continuous up to one, since $v$ in [(26.3.9)](#equation-the-large-k-constant-for-scalar-mixed-result-3) is concave and its secant slope to $T$ has a limit, possibly infinite. Multiplying back, the error is small by continuity at the boundary and exact agreement on an increasing sequence of compact subdisks. Approximate the truncated ratio from below uniformly by real polynomials, keeping positivity. This proves [(26.3.16)](#equation-simultaneous-scalarization-of-separated-powers-a-polynomial-disk-step).

As a real function on the closed disk, $U$ is concave. This follows from concavity and monotone decrease of $v$ and convexity of $|x|^2$. Thus $U(x+h)\ge(1-\rho)U(x)$ for $|h|\le\rho(1-|x|),\ 0\le\rho<1$, by writing $x+h$ as a convex combination. For integer $s$ sufficiently large in terms of $\eta$, put $d=\psi(x)/\sqrt s$. The disk $x+d w$ stays inside the unit disk if $|x|<1$, with $\rho=C_\eta/\sqrt s\le1/2$. Applying the Green identity of [Proposition 26.3.2(ii)](#part-the-large-k-constant-for-scalar-the-one-step-bound) to this affine disk gives

<a id="equation-simultaneous-scalarization-of-separated-powers-a-polynomial-disk-step-2"></a>

$$
\mathbb E_w U(x+d w)
    \ge U(x)-\frac{d^2}{2(1-\rho)U(x)}
    \ge U(x)\left(1-\frac1{2s}-\frac{C'_\eta}{s^{3/2}}\right).
\tag{26.3.17}
$$

 The boundary case holds with zero step. Here $w$ is Haar on the circle. This bound only uses a polynomial of fixed degree for the increment.

<a id="part-simultaneous-scalarization-of-separated-powers-all-steps-with-the-same-leading-coefficient"></a>

#### (iii) All steps with the same leading coefficient

Choose a fixed $\tau>0$ small, set $N=\lceil\tau k\rceil$, and use $k$ independent Haar variables $w_i$. Starting at $X_0=0$, take

$$
s_i=k+N-i+1,\qquad
 X_i=X_{i-1}+\frac{\psi(X_{i-1})}{\sqrt{s_i}} w_i .
$$

 For large enough $k$ these are disk-valued Laurent polynomials on the torus. As in [Proposition 26.3.2(iii)](#part-the-large-k-constant-for-scalar-upper-bound-on-the-ordered-torus), $\widehat X_k(e_i)=a_i=\mathbb E\psi(X_{i-1})/\sqrt{s_i}$ since all future increments have zero conditional mean. Uniformly through the last step, [(26.3.17)](#equation-simultaneous-scalarization-of-separated-powers-a-polynomial-disk-step-2) gives

$$
\mathbb E U(X_{i-1})\ \ge\
    \alpha \sqrt{\frac{s_i}{k+N}}(1-O_\eta(N^{-1/2})).
$$

 Indeed each factor in [(26.3.17)](#equation-simultaneous-scalarization-of-separated-powers-a-polynomial-disk-step-2) is at least $\sqrt{1-1/s}(1-C''_\eta s^{-3/2})$ for large $s$. The square roots telescope, and the remaining sum of errors is $O_\eta(N^{-1/2})$. Consequently

$$
a_i\sqrt k\ge \alpha\sqrt{\frac{k}{k+N}}
                   (1-O_\eta(N^{-1/2}))-\frac{\eta}{\sqrt\tau}.
$$

 Choose $\tau$ first, then $\eta$ sufficiently small, then $k$ sufficiently large to obtain [(26.3.15)](#equation-simultaneous-scalarization-of-separated-powers-two-tests-3)'s lower bound. The extra $N$ in the time variable keeps the final steps in the same estimate.

To substitute $w_i=\xi_i z^{n_i}$ first work on $|z|=1$. Write $D\ge1$ for the degree of the polynomial $(1-t)p(t)$ in $t$. If $X_{i-1}$ after substitution has analytic spectrum in $[0,2n_{i-1}]$, the spectrum of $\psi(X_{i-1})$ lies in $[-2Dn_{i-1},2Dn_{i-1}]$. Thus $G_0=2D+1$ suffices at every step for the new analytic spectrum to lie in $[0,2n_i]$, starting with the first step directly. The resulting $X_k$ extends as a contractive analytic polynomial $b_\xi$. Its first phase coefficients on the circle are $a_i z^{n_i}$ by rotation in the independent phases, and this remains true in the disk by analyticity. This proves [(26.3.15)](#equation-simultaneous-scalarization-of-separated-powers-two-tests-3) with the gap fixed before $k$.

<a id="part-simultaneous-scalarization-of-separated-powers-sharpness-for-the-actual-parent-tests-under-failure"></a>

#### (iv) Sharpness for the actual parent tests under failure

Suppose inversion fails for the given class. Even if $G=G(k)\ge2$ is prescribed arbitrarily, the leading constant in [(26.3.14)](#equation-simultaneous-scalarization-of-separated-powers-two-tests-2) cannot be increased uniformly over the template laws of [Proposition 26.3.1](#proposition-scalar-mixed-tests-and-a-lexicographic-extremum). To see this choose an initial parent with reciprocal cost $\lambda_0=o(1/\sqrt k)$ on its exact norming law. In [(26.3.3)](#equation-scalar-mixed-tests-and-a-lexicographic-extremum-the-constants-and-the-implication-3) use error $o(1/\sqrt k)$ and $R\ge G$ as large as needed. For the resulting parent and law

<a id="equation-simultaneous-scalarization-of-separated-powers-sharpness-for-the-actual-parent-tests"></a>

$$
T_{\Sigma,k,G}=L+o(1/\sqrt k),\qquad
                 T_1=L c_k+o(1/\sqrt k).
\tag{26.3.18}
$$

 The upper bound for the first test is immediate from [(5.2.11)](dual-tests-and-two-coordinate-trace-costs.md#equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions-4). On each circle separately, with the first angle frozen, $\sum(r_i\bar\zeta)^{n_j} V_j(r_i\zeta,w)$ is a contraction analytic in $w$ by [(26.3.13)](#equation-simultaneous-scalarization-of-separated-powers-two-tests), so the score is at most $L_i$. For the lower bound take the same columns used before summation in [Proposition 26.3.1(iv)](#part-scalar-mixed-tests-and-a-lexicographic-matching-the-leading-term),

$$
V_i=e_i(z,w)\,z^{nJ_i}D(X_i,Y_i),\qquad n_i=nJ_i .
$$

 They have sum of pointwise norms at most one by the gates. On the $i$-th circle all other columns together cost at most the mean of $1-|e_i|$, arbitrarily small. The own column paired with the conjugate gives its near-optimal score times the radial factor $r^{2n}$, which can be taken arbitrarily close to one. This proves [(26.3.18)](#equation-simultaneous-scalarization-of-separated-powers-sharpness-for-the-actual-parent-tests) after including these finite tests in the design. Since $L$ is bounded below uniformly by [Proposition 5.2.2(v)](dual-tests-and-two-coordinate-trace-costs.md#part-the-exact-one-coordinate-test-on-consequences-and-checks), [Proposition 26.3.2](#proposition-the-large-k-constant-for-scalar-mixed-tests) gives $\sqrt k T_1/T_{\Sigma,k,G}\to\alpha$. It is permitted that the parents and templates vary with $k$. This conditional sharpness gives no example of failure.

<a id="part-simultaneous-scalarization-of-separated-powers-application-to-arbitrary-radial-bands"></a>

#### (v) Application to arbitrary radial bands

Assume $S_z\le1$ and fix $G\ge2,\ 0<\sigma<1$. Use [Proposition 5.4.6](dual-tests-and-two-coordinate-trace-costs.md#proposition-bounded-total-mixed-columns-on-overlapping-bands)'s $E,A_F(\nu),K_k$ with $k$ bands $t_1\ge\cdots\ge t_k>0$. The parameters in $K_k$ can be chosen depending on $G,\sigma,m,\delta$. The construction there gives

<a id="equation-simultaneous-scalarization-of-separated-powers-application-to-arbitrary-radial-bands"></a>

$$
1-\sigma\ \le\ C K_k A_F(\nu)+C T_{\Sigma,k,G}(F,\nu)
\tag{26.3.19}
$$

 for any probability on $E\times\overline{\mathbb D}$. In fact in [Proposition 5.4.6(ii)](dual-tests-and-two-coordinate-trace-costs.md#part-bounded-total-mixed-columns-on-overlapping-terminal-replacement-and-analytic-correction) round each $\lceil u/t_j\rceil$ upwards to the next power of $G$, including $G^0$. The list is nondecreasing with repetitions. All analytic identities and path estimates there allow ties. In [Proposition 26.3.3(iv)](#part-simultaneous-scalarization-of-separated-powers-sharpness-for-the-actual-parent-tests-under-failure) with $y=1-|z|\le u$, the bound for $j\le i$ becomes $1-|z|^{2n_j}\le 6G u$, and the delay estimate for $j\ge i$ only improves. Take $u$ small for this $G$, then $B$ large for this $u$ as there. Group terms with the same power and pad. The sum of pointwise norms stays bounded by the original construction's constant for these choices. The cost of the analytic term is unchanged in form. This proves [(26.3.19)](#equation-simultaneous-scalarization-of-separated-powers-application-to-arbitrary-radial-bands), with $C$ allowed to depend on the same fixed parameters.

Choose $G=G_0(\alpha/2)$. Together with [(26.3.14)](#equation-simultaneous-scalarization-of-separated-powers-two-tests-2) and $A_F(\nu)\le T_1(F,\nu)$ this gives

$$
T_1(F,\nu)\ge c/(K_k+\sqrt k).
$$

 For the finitely many smaller $k$ one may use [(26.3.19)](#equation-simultaneous-scalarization-of-separated-powers-application-to-arbitrary-radial-bands) with separate monomial tests at a cost at most $k$. Thus when $K_k A_F(\nu)$ is sufficiently small we obtain a scalar lower bound of order $k^{-1/2}$ without assigning a growth rate to the slice budget. The coefficient remains uncontrolled. By [(26.3.18)](#equation-simultaneous-scalarization-of-separated-powers-sharpness-for-the-actual-parent-tests), scalarization of columns obeying just [(26.3.13)](#equation-simultaneous-scalarization-of-separated-powers-two-tests) reaches the threshold itself in a hypothetical failure sequence. An improvement needs an input beyond the phase constraint, such as an additional relation between the parent and the selected columns.

<a id="section-positive-real-parts-and-reweighting"></a>

## 26.4. Positive real parts and reweighting

Tests using positive real parts relate the cost of a sector constraint to changes in the underlying probability. Analytic factors and independent inner coordinates give approximation results under the specified assumptions on the weights.

<a id="proposition-positive-analytic-tests-and-the-cost-of-covering-negative-values"></a>

### Proposition 26.4.1. Positive analytic tests and the cost of covering negative values

This result concerns relative norming laws. This strengthens [Proposition 4.7.6](extremal-probabilities.md#proposition-negative-pluriharmonic-part-of-a-relative-norming-law) from a constant correction to an optimally chosen positive pluriharmonic correction in each fixed exponent strictly between one and two. It also produces a second positive law on which both signs of the canonical real part must have large integral. It does not exclude all such laws.

<a id="part-positive-analytic-tests-and-the-cost-a-bound-using-the-same-row"></a>

#### (i) A bound using the same row

Let $A=A(\mathbb D^2)$, use normalized product Haar $m_2$, take $m\ge1,\ 0<\delta<1$ and $F\in A^{1\times m}$ with $\delta\le|F|\le1$ on the entire closed bidisk. Suppose a probability $\sigma$ on the torus satisfies

<a id="equation-positive-analytic-tests-and-the-cost-of-a-bound-using-the-same-row"></a>

$$
\left|\int FJ\,d\sigma\right|\le h\int |J|d\sigma
                       \qquad(J\in A^m),\qquad 0<h\le1 .
\tag{26.4.1}
$$

 In particular the exact inverse norming law of [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects) has this property at $h=1/C_F$, by [(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic)–[(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2). Define

$$
N_r(\sigma)=\sup_{\|X\|_{r,m_2}\le1,\ X\in A}
                       \left|\int X\,d\sigma\right|.
$$

 Use any fixed $2\le r<\infty,\ 0<\theta<1$. Then for every $T\in A$ with $\Re T\ge0$, principal powers, and every contraction $B\in A$,

<a id="equation-positive-analytic-tests-and-the-cost-of-a-bound-using-the-same-row-2"></a>

$$
\boxed{\quad
 \left|\int T^\theta B\,d\sigma\right|
 \ \le\ \int |T|^\theta d\sigma
 \ \le\ C e^{-c/\sqrt h} N_r(\sigma)
                              \|T^\theta\|_{r,m_2}.\quad}
\tag{26.4.2}
$$

 Constants may depend on $m,\delta,r,\theta$ only. We use the assertion for finite $N_r$. In particular it applies to smooth relative laws. Such laws are available after averaging small simultaneous coordinate rotations of any law in [(26.4.1)](#equation-positive-analytic-tests-and-the-cost-of-a-bound-using-the-same-row) with a smooth kernel, at cost $h+\eta$ for any $\eta>0$, by uniform continuity of the fixed row, as in [Proposition 4.7.6](extremal-probabilities.md#proposition-negative-pluriharmonic-part-of-a-relative-norming-law). There is no uniform norm comparison between laws before and after smoothing.

Here is a localized form of the approximation in [Proposition 4.7.5(ii)](extremal-probabilities.md#part-same-parent-exclusion-for-analytic-poisson-a-bounded-truncation-for-the-unweighted-problem). For every scalar contraction $v\in A$ and $P\ge\max(4,r)$,

<a id="equation-positive-analytic-tests-and-the-cost-of-a-bound-using-the-same-row-3"></a>

$$
\|J\|_\infty\le C P^2,\qquad
   \|v-FJ\|_{r,m_2}^r\le C_r e^{-c P}\int |v|^Pdm_2+\eta,
                         \qquad J\in A^m .
\tag{26.4.3}
$$

 Here $\eta>0$ is arbitrary. Use the formula of [Proposition 24.5.5(i)](ordered-paths-and-singular-tests.md#part-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure-on-one-axis) with $h=v$. The one-variable Riesz projection has norm $O(P)$ for real $P\ge 4$ as in [§10.3(xv)](cofactors-and-the-analytic-correction.md#subsection-approach-regions-and-boundary-correction-what-the-bounded-correction-gives). Equivalently, interpolate the circle projection between the adjacent dyadic bounds there and in [Proposition 24.5.5(i)](ordered-paths-and-singular-tests.md#part-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure-on-one-axis). Applying it componentwise to $vB$ gives $FY=v,\ \|Y\|_P\le C_0 P^2\|v\|_P$, where we retain the weaker power for this estimate. See [Example 26.4.2(i)](#part-linear-division-cost-in-the-sector-improved-exponent-and-an-analytic-multiplier) for the linear bound and its stronger consequence. Truncate at $L=4C_0 P^2$. The squared second norm above the cutoff is at most $L^2 4^{-P}\int |v|^Pdm_2$. Apply the fixed closedness constant for $(H^2,H^\infty)$ inside $(L^2,L^\infty)$ on the bidisk as in Kislyakov and Zlotnikov, introduction (i) and §2.1.2 [[25]](../references.md#ref-kislyakov-zlotnikov), component by component. The bounded analytic part has norm $O(L)$ and the remaining analytic part obeys this second norm estimate up to a constant. The analytic error after applying $F$ has in addition supremum $O(L)$. Interpolation by the pointwise power inequality, absorption of the polynomial in $P$ and radial dilation at fixed data prove [(26.4.3)](#equation-positive-analytic-tests-and-the-cost-of-a-bound-using-the-same-row-3).

<a id="part-positive-analytic-tests-and-the-cost-integration-over-all-scales"></a>

#### (ii) Integration over all scales

First take $\Re T>0$ on the closed bidisk. Set

$$
b_t=\frac{tT}{(t+T)^2},\qquad v_t=\frac T{t+T},\qquad
      d\ell(t)=dt/t,\qquad t>0.
$$

 The inequalities $|b_t|\le\min(|T|/t,t/|T|)$, $|v_t|\le\min(1,|T|/t)$ give

<a id="equation-positive-analytic-tests-and-the-cost-of-integration-over-all-scales"></a>

$$
\int_0^\infty |b_t|d\ell(t)\le C,\qquad
 \int_0^\infty t^\theta |b_t|d\ell(t)\le C_\theta |T|^\theta,
 \qquad
 \int_0^\infty t^\theta b_t v_t\,d\ell(t)=c_\theta T^\theta.
\tag{26.4.4}
$$

 Here $c_\theta=\int_0^\infty x^\theta(1+x)^{-3}dx>0$. The last equality holds first at positive real arguments by scaling and then on the right half-plane by holomorphy and locally uniform integrability.

Use positive Riemann weights $d_i$ on a finite interval of the logarithmic coordinate with mesh at most one, sampling at $t_i$. For each sample take $J_i$ as in [(26.4.3)](#equation-positive-analytic-tests-and-the-cost-of-a-bound-using-the-same-row-3) with $v=v_{t_i}$. For the finite sum the total of the added errors below can be made arbitrarily small. By Hölder with weights $d_i|b_{t_i}|$,

<a id="equation-positive-analytic-tests-and-the-cost-of-integration-over-all-scales-2"></a>

$$
\begin{aligned}
 \left\|\sum_i d_i t_i^\theta b_{t_i}(v_{t_i}-FJ_i)\right\|_r^r
 &\le C_r\sum_i d_i t_i^{r\theta}
                          \|v_{t_i}-FJ_i\|_r^r\\
 &\le C_r e^{-cP}\int\sum_i d_i t_i^{r\theta}
              \min(1,|T|/t_i)^P dm_2+o(1)\\
 &\le C_{r,\theta} e^{-cP}\int |T|^{r\theta}dm_2+o(1).
 \end{aligned}
\tag{26.4.5}
$$

 In the last sum use any fixed power $P_0\ge r$ below or equal to $P$, for example $P_0=r$. The positive exponents $r\theta$ and $r(1-\theta)$ ensure geometric summability on the two sides. The first line uses $\sum_i d_i |b_{t_i}|\le C$ pointwise by the same geometric bounds. All norms without a law here use $m_2$.

Apply $N_r$ to this scalar analytic error. Use [(26.4.1)](#equation-positive-analytic-tests-and-the-cost-of-a-bound-using-the-same-row) on the column $\sum_i d_i t_i^\theta b_{t_i}J_i$ and the absolute bound of [(26.4.4)](#equation-positive-analytic-tests-and-the-cost-of-integration-over-all-scales). Passing through finer sums and exhausting the logarithmic axis gives

$$
c_\theta\left|\int T^\theta d\sigma\right|
    \le C_\theta h P^2\int |T|^\theta d\sigma+
          C_{r,\theta} e^{-c_r P}N_r(\sigma)\|T^\theta\|_r .
$$

 Uniform convergence for the scalar expressions in [(26.4.4)](#equation-positive-analytic-tests-and-the-cost-of-integration-over-all-scales) at fixed $T$ suffices. The chosen columns need no measurability or compactness in the scale. Since $\Re T^\theta\ge \cos(\pi\theta/2)|T|^\theta$, choose $P=c_1/\sqrt h$ with sufficiently small fixed $c_1>0$ and $h$ sufficiently small. Absorb the first term. For larger $h$ use $N_r$ directly on $T^\theta$ and adjust constants. Replacing $T$ by $T+\eta$ and taking $\eta\downarrow0$ finishes [(26.4.2)](#equation-positive-analytic-tests-and-the-cost-of-a-bound-using-the-same-row-2). This integration uses a common $F$ in every term.

<a id="part-positive-analytic-tests-and-the-cost-the-covering-cost-in-the-dual-exponent"></a>

#### (iii) The covering cost in the dual exponent

Take smooth $\sigma$ and define

$$
H(z,w)=2\int\frac{d\sigma(\zeta,\omega)}
                {(1-z\bar\zeta)(1-w\bar\omega)}-1,\qquad
 q=\Re H\big|_{\mathbb T^2}.
$$

 Thus $H\in A,\ H(0,0)=1$ and $\int Xd\sigma=\int X q\,dm_2$ for $X\in A$. Fix $1<p<2$, put $r=p/(p-1)$ and $\theta=p-1$. In particular $N_r(\sigma)\le\|q\|_p,\ r\theta=p$. Write $\mathcal R=\{\Re V:V\in A\}$ on the torus and $q^-=\max(0,-q)$. Then

<a id="equation-positive-analytic-tests-and-the-cost-of-the-covering-cost-in-the-dual"></a>

$$
\boxed{\quad D_p(q):=\inf_{d\in\mathcal R,\ d\ge q^-}\|d\|_p,
 \qquad
   1+D_p(q)/\|q\|_p \ \ge\ c_p\exp(c_p/\sqrt h).\quad}
\tag{26.4.6}
$$

 The constants still depend on $m,\delta$. In particular corrections with a fixed relative $L^p$ bound exclude small $h$ regardless of height.

To prove it, take a competitor $d=\Re V$, normalizing $V(0,0)$ real. Set

$$
U=1+V+H,\qquad W=1+V,\qquad
         T=U+W+\sqrt U\sqrt W.
$$

 Both $U,W$ have real part at least one by the Poisson formula. The product of the principal square roots has nonnegative real part and makes an angle at most $\pi/2$ with each summand. Consequently $|T|\ge\max(|U+W|,\sqrt{|U||W|})\ge c(|U|+|W|)$, by separating the cases of a ratio of moduli larger than two and comparable moduli. Thus

$$
|H|\le C |T|,\qquad
         \|T\|_p\le C_p(\|q\|_p+\|d\|_p).
$$

 For the norm estimate, any $Z=U,W$ has $\|Z\|_p\le C_p\|\Re Z\|_p$. Indeed $\Re Z^p$ is at most $-c_p |Z|^p$ when $|\arg Z|$ is sufficiently near $\pi/2$. On the complementary sector $|Z|\le C_p\Re Z$. Integrate and use $\int \Re Z^p=\Re Z(0,0)^p\ge0$. We used $\|q\|_p\ge1$ as well.

Apply [(26.4.2)](#equation-positive-analytic-tests-and-the-cost-of-a-bound-using-the-same-row-2) to the bounded analytic multiplier $H/(CT)$ with this $T$. The real part of the pairing has no cancellation problem, since

$$
\begin{aligned}
  \Re\int H T^{\theta-1}d\sigma
  &=\tfrac12 T(0,0)^{\theta-1}
            +\tfrac12\int |H|^2\Re T^{\theta-1}\,dm_2\\
  &\ge c_p\int |H|^2 |T|^{p-2}\,dm_2
      \ \ge\ c_p\,\|q\|_p^2/\|T\|_p^{2-p}.
 \end{aligned}
$$

 The equality uses $q=(H+\bar H)/2$ against an analytic test. The first inequality uses $|\theta-1|<1$ and the last follows by Hölder applied to $|H|^p=(|H|^2|T|^{p-2})^{p/2}|T|^{(2-p)p/2}$. The upper bound from [(26.4.2)](#equation-positive-analytic-tests-and-the-cost-of-a-bound-using-the-same-row-2) is $C_p e^{-c_p/\sqrt h}\|T\|_p^{p-1}\|q\|_p$. Rearrangement and the infimum give [(26.4.6)](#equation-positive-analytic-tests-and-the-cost-of-the-covering-cost-in-the-dual).

<a id="part-positive-analytic-tests-and-the-cost-a-positive-test-of-both-signs"></a>

#### (iv) A positive test of both signs

The dual form of $D_p$ is

<a id="equation-positive-analytic-tests-and-the-cost-of-a-positive-test-of-both-signs"></a>

$$
D_p(q)=\sup\left\{\int q^- u\,dm_2:
     u\ge0\text{ a trigonometric polynomial},\
     \left|\int u a\,dm_2\right|\le\|a\|_p
                                      \quad(a\in\mathcal R)\right\}.
\tag{26.4.7}
$$

 One inequality is immediate by testing $d$. For the other let $0<b<D_p(q)$ and separate in the real space of continuous functions the ball $\{a\in\mathcal R:\|a\|_p\le b\}$ from the open convex set of functions strictly above $q^-$. The separating functional is a nonzero positive measure $\tau$, with sign chosen so the open upper set has larger values. Its norm on the $\mathcal R$ unit ball in $L^p$ is positive by constants and finite by separation. Normalize this norm to one. Then $\int q^-d\tau\ge b$. Product Fejér convolution preserves the unit bound by positivity, invariance of $\mathcal R$ under rotations and $L^p$ contraction. It gives the required polynomial tests in the limit by continuity of $q^-$. If $D_p=0$ the equality already holds.

In particular for $h$ sufficiently small a polynomial $u$ as above exists with $\int u\le1$ and

$$
\min\left(\int q^-u,\int q^+u\right)
                    \ge c_p e^{c_p/\sqrt h}\|q\|_p .
$$

 Indeed $|\int qu|\le\|q\|_p$. Both signs are large on a common positive test which is controlled on real parts. All these conclusions apply anew in every disk automorphism coordinate system after testing [(26.4.1)](#equation-positive-analytic-tests-and-the-cost-of-a-bound-using-the-same-row) there.

The condition in [(26.4.7)](#equation-positive-analytic-tests-and-the-cost-of-a-positive-test-of-both-signs) is weaker than a bound on $\|u\|_{p/(p-1)}$. For example a positive polynomial in $z\bar w$ of integral one satisfies it by the analytic moments, even when concentrated in a very short arc. One can ask whether such concentration can produce large values of both signs of a canonical $q$ of an actual positive law. This issue arises before using the row identity a second time. A small absolute pairing against the uniform ball alone would not give the absorption in [Proposition 26.4.1(ii)](#part-positive-analytic-tests-and-the-cost-integration-over-all-scales). The full inversion problem and exclusion of equality under failure remain open.

<a id="example-linear-division-cost-in-the-sector-test-and-a-mixed"></a>

### Example 26.4.2. Linear division cost in the sector test and a mixed example

The exponent in [Proposition 26.4.1](#proposition-positive-analytic-tests-and-the-cost-of-covering-negative-values) improves using the product solution in [Proposition 24.5.5(i)](ordered-paths-and-singular-tests.md#part-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure-on-one-axis). At the base coordinates a family of positive smooth laws satisfies the strong imbalance required by [Proposition 26.4.1](#proposition-positive-analytic-tests-and-the-cost-of-covering-negative-values), for any prescribed finite list of fixed exponents. The same laws cannot be relative witnesses for any parent with the fixed gap. A shift of the signed functional detects the difference.

<a id="part-linear-division-cost-in-the-sector-improved-exponent-and-an-analytic-multiplier"></a>

#### (i) Improved exponent and an analytic multiplier

Use [(26.4.1)](#equation-positive-analytic-tests-and-the-cost-of-a-bound-using-the-same-row), $A,m,\delta,F,\sigma$ as in [Proposition 26.4.1](#proposition-positive-analytic-tests-and-the-cost-of-covering-negative-values). For $a\in A$ let $N_r(a\sigma)$ denote the norm in [Example 26.4.2(i)](#part-linear-division-cost-in-the-sector-improved-exponent-and-an-analytic-multiplier) there with complex measure $a\sigma$. For $2\le r<\infty,\ 0<\theta<1,\ M\ge M_0(r)$, any $T\in A$ with $\Re T\ge0$, and any scalar contraction $B\in A$, one has

<a id="equation-linear-division-cost-in-the-sector-test-improved-exponent-and-an-analytic-multiplier"></a>

$$
\boxed{\quad
 \left|\int a B T^\theta d\sigma\right|
 \le C h M\int |a T^\theta|\,d\sigma+
          C e^{-cM} N_r(a\sigma)\|T^\theta\|_{r,m_2}.\quad}
\tag{26.4.8}
$$

 Constants depend only on $r,\theta,m,\delta$. In particular with $a=B=1$ one can absorb the first term for $M=c_0/h$ at small $h$, giving **$e^{-c/h}$** in place of $e^{-c/\sqrt h}$ in [(26.4.2)](#equation-positive-analytic-tests-and-the-cost-of-a-bound-using-the-same-row-2). Thus [(26.4.6)](#equation-positive-analytic-tests-and-the-cost-of-the-covering-cost-in-the-dual) and the lower bound after [(26.4.7)](#equation-positive-analytic-tests-and-the-cost-of-a-positive-test-of-both-signs) hold with $\exp(c/h)$ as well. For $T=1$ and $B=1$, any multiplier with integral a fixed fraction of its first norm must have exponentially larger $N_r(a\sigma)$ than the absolute integral when $h$ is small.

For the proof use [Lemma 22.1.3](fourier-projections-and-rectangles.md#lemma-two-one-variable-inverses), [(22.1.5)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses). In that notation $D=\iota_F,\ FH_z=FH_w=1,\ H_w-H_z=D B_0$ for bounded fields, $H_z,H_w$ analytic in the named variables, and $B_0$ has no coefficient with both indices negative. The bounds are uniform. The Stokes identity used there gives the mixed term $2p\wedge\bar\partial_w p\wedge\bar\partial_z p$ before contraction. The correction by $DC$ removes its doubly negative moments without changing $DB_0$. The mixed derivative in the area estimate is controlled in [(22.1.9)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-factoring-in-one-disk-at-a-2) there by applying the disk area bound in the second variable with a first-variable area Hilbert norm, then in the first. The product of first derivatives in the tent bound comes from $F\otimes F$. These checks are relevant for rows longer than two.

For a contraction $v\in A$ use the two expressions

$$
Y=v H_z+D P^w_{<0}(vB_0)=v H_w-D P^w_{\ge0}(vB_0).
$$

 The first expression has only nonnegative first indices by the missing quadrant, and the second only nonnegative second indices. Also $FY=v$ since $D^2=0$. In particular for dyadic $P\ge4$,

$$
\|Y\|_P\le C P\|v\|_P .
$$

 For clarity, for real trigonometric data $f$ and the zero-constant Hilbert transform $\mathcal H$, taking the real part of $(f+i\mathcal H f)^2$ in terms of its imaginary part gives $(\mathcal H f)^2=f^2-(\int f)^2+2\mathcal H(f\mathcal H f)$. Hölder gives the recursion $C_{2p}\le C_p+\sqrt{C_p^2+1}\le 2C_p+1$ on the real operator norms, starting at two. One may drop the negative constant when taking the pointwise upper bound. Pass to the complex components and integrate in the first variable. This proves the displayed estimate with fixed row length.

In [(26.4.3)](#equation-positive-analytic-tests-and-the-cost-of-a-bound-using-the-same-row-3) replace the truncation height by $4C P$. The same unweighted closedness argument gives budget $C'P$ and $r$-th power error $C_r e^{-cP}\int|v|^Pdm_2+\eta$ for dyadic $P\ge r$. Choose $M\le P<2M$. Apply this with $v=Bv_t$ in [(26.4.4)](#equation-positive-analytic-tests-and-the-cost-of-integration-over-all-scales)–[(26.4.5)](#equation-positive-analytic-tests-and-the-cost-of-integration-over-all-scales-2), so $|v|^P\le |v_t|^P$. Integrate the error against $a\sigma$, using [(26.4.1)](#equation-positive-analytic-tests-and-the-cost-of-a-bound-using-the-same-row) on the whole column after multiplication by $a$. The estimates and limiting sums in [Proposition 26.4.1](#proposition-positive-analytic-tests-and-the-cost-of-covering-negative-values) give [(26.4.8)](#equation-linear-division-cost-in-the-sector-test-improved-exponent-and-an-analytic-multiplier). The multiplier in the error functional is $a$, with no need to include $B$.

<a id="part-linear-division-cost-in-the-sector-a-base-coordinate-obstruction"></a>

#### (ii) A base-coordinate obstruction

Let $n\ge2,\ N\ge n$ be integers, let $K_n(x)=n^{-1}|1+x+\cdots+x^{n-1}|^2$, and set $u=K_n(z\bar w)$, $D_0=(zw)^N$. Consider

<a id="equation-linear-division-cost-in-the-sector-test-a-base-coordinate-obstruction"></a>

$$
d\sigma=u(1+\tfrac12\Re D_0)\,dm_2 .
\tag{26.4.9}
$$

 The variables $z\bar w,zw$ have joint Haar law by their integer character matrix. Also $u\,dm_2$ represents the origin, by its mixed frequencies. The only nonconstant analytic coefficients of the density come from $D_0 u/4$, supported at $(N+j,N-j),\ |j|<n$, both strictly positive. Its canonical analytic function and real part are

$$
H=1+\tfrac12 D_0u,\qquad q=1+\tfrac12 u\Re D_0 .
$$

 For $1<p<2$, $\|q\|_p\asymp_p n^{1-1/p}$ and $D_p(q)\asymp n$ for all sufficiently large $n$. Indeed $0\le K_n\le n$ and $K_n\ge c n$ on an arc of length $c'/n$ around one by summing real parts. Use the independent set $\{\Re D_0<-1/2\}$. The test $u$ itself in [(26.4.7)](#equation-positive-analytic-tests-and-the-cost-of-a-positive-test-of-both-signs) gives $\int q^- u\ge c n$, and the constant $n$ is a majorant. In particular the two large signed integrals of [Proposition 26.4.1(iv)](#part-positive-analytic-tests-and-the-cost-a-positive-test-of-both-signs) are possible for ordinary positive probabilities.

For every fixed $2\le r<\infty$, $N_r(\sigma)\asymp_r n^{1/r}$ by the density bound in dual norm and the analytic test $D_0u$, whose integral is $\int u^2/4$. Yet

$$
\int |T|^\theta d\sigma
   \le \frac{3}{2\cos(\pi\theta/2)}
                 \Re T(0,0)^\theta\le C_\theta\|T^\theta\|_r
$$

 by domination by $3u/2$ and origin representation. Thus the ratio in [(26.4.2)](#equation-positive-analytic-tests-and-the-cost-of-a-bound-using-the-same-row-2) can be $O_{r,\theta}(n^{-1/r})$ even after taking the supremum over $T$. For any finite list of parameters and any desired exponential separation one may take $n$ large enough. Replacing $u$ throughout [(26.4.9)](#equation-linear-division-cost-in-the-sector-test-a-base-coordinate-obstruction) by $(1+u)/2$ makes the density strictly positive and preserves all the estimates up to absolute factors.

Nevertheless

$$
\int D_0 X\,d\sigma=X(0,0)/4\qquad (X\in A).
$$

 Indeed all the nonconstant analytic moments of $\sigma$ have total degree exactly $2N$. Taking $a=D_0$ in [(26.4.8)](#equation-linear-division-cost-in-the-sector-test-improved-exponent-and-an-analytic-multiplier) gives $N_r(a\sigma)=1/4$ and detects the obstruction. More directly use a constant unit column $v$ with $F(0,0)v=|F(0,0)|$. Then [(26.4.1)](#equation-positive-analytic-tests-and-the-cost-of-a-bound-using-the-same-row) applied to $D_0v$ gives **$h\ge\delta/4$**. No inverse theorem for these laws was used.

<a id="part-linear-division-cost-in-the-sector-scope"></a>

#### (iii) Scope

The example tests the unshifted criteria of [Proposition 26.4.1](#proposition-positive-analytic-tests-and-the-cost-of-covering-negative-values) at the base coordinates only. It does not give a counterexample to a criterion taking all multipliers or all coordinate systems simultaneously. One can ask whether a positive law must admit some analytic multiplication retaining a definite fraction of its first norm in the pairing, with a controlled cost on the remaining analytic moments. The ability to select a highest nonzero coefficient gives no such uniform fraction when individual coefficients are small or when no highest one exists.

<a id="proposition-ambient-approximation-for-powers-of-a-positive-real-function"></a>

### Proposition 26.4.3. Ambient approximation for powers of a positive-real function

We extend the partition of [Proposition 13.3.9](conditional-clusters-and-ambient-bounds.md#proposition-ambient-approximation-for-product-probabilities). The column is bounded on the entire bidisk, and the residual has an ambient bound independent of the power. This is stronger than control of the signed first moment on the indicated laws. The uniform claim is restricted by a majorant condition.

<a id="part-ambient-approximation-for-powers-of-a-weight-and-cost"></a>

#### (i) Weight and cost

Let $m_2$ be normalized product Haar, $F$ a length $m$ algebra row with $0<\delta\le |F|\le1$ on the closed bidisk. Take a holomorphic $T$ with $\Re T\ge0$ on the bidisk and finite radial limits a.e. Write $T$ also for the boundary function. For all real $p\ge1$ with $0<\int |T|^pdm_2<\infty$, and

$$
M\ge C_0 p\log(2+p),
$$

 there is a column $G\in A(\mathbb D^2)^m$ such that

<a id="equation-ambient-approximation-for-powers-of-a-positive-weight-and-cost"></a>

$$
\boxed{\quad \|G\|_\infty\le CM,\quad \|1-FG\|_\infty\le C,\quad
    \int |1-FG|^2 |T|^pdm_2\le C e^{-cM}\int |T|^pdm_2 .\quad}
\tag{26.4.10}
$$

 All constants here depend only on $m,\delta$. Thus under a probability density $a\le |T|^p$ with $\int|T|^p\le L$, the squared error is at most $CL e^{-cM}$. If that law satisfies [(4.7.38)](extremal-probabilities.md#equation-relative-laws-after-reweighting-one-inner-coordinate-arbitrary-change-of-the-marginal), it follows by testing this very row that

<a id="equation-ambient-approximation-for-powers-of-a-positive-weight-and-cost-2"></a>

$$
h\ge \frac{c}{p\log(2+p)+\log L}.
\tag{26.4.11}
$$

 The same is true using any probability with these analytic moments as the majorized law in the proof of the first moment lower bound. Indeed the two integrals of $FG$ then agree, and $h\|G\|_\infty$ suffices on the original law.

<a id="part-ambient-approximation-for-powers-of-a-a-bounded-integral-of-analytic-columns"></a>

#### (ii) A bounded integral of analytic columns

We use [Proposition 24.5.5(i)](ordered-paths-and-singular-tests.md#part-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure-on-one-axis), [(24.5.39)](ordered-paths-and-singular-tests.md#equation-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure-2). For any analytic contraction $v$ and dyadic $P\ge4$ it supplies a bounded analytic column $J$ with

<a id="equation-ambient-approximation-for-powers-of-a-positive-a-bounded-integral-of-analytic-columns"></a>

$$
\|J\|_\infty\le CM,\qquad \|v-FJ\|_\infty\le C,\qquad
 \|v-FJ\|_{2,m_2}^2\le C(C_1P/M)^P\int |v|^Pdm_2 .
\tag{26.4.12}
$$

 Only the unweighted $O(P)$ division estimate and the fixed simultaneous splitting enter [(26.4.12)](#equation-ambient-approximation-for-powers-of-a-positive-a-bounded-integral-of-analytic-columns). Take the largest dyadic $P\le M/(2C_1)$, increasing $C_0$ so $P\ge2p+1$. The last prefactor is $\le C e^{-c_1 M}$.

Let $S=\sqrt T$ with the principal choice. For $t>0$ put

$$
u_t=S/t,\quad b_t=u_t e^{-u_t},\quad v_t=u_t/(1+u_t),
                   \qquad d\ell(t)=dt/t.
$$

 Since $\Re S\ge |S|/\sqrt2$, these are bounded analytic $b_t,v_t$ with $|v_t|\le\min(1,|S|/t)$. Wherever $S\ne0$,

<a id="equation-ambient-approximation-for-powers-of-a-positive-a-bounded-integral-of-analytic-columns-2"></a>

$$
\int_0^\infty b_tv_t\,d\ell(t)=
        \int_0^\infty e^{-x}\frac{x}{1+x}\,dx=:c_*>0,
            \qquad \int_0^\infty |b_t|d\ell(t)\le C .
\tag{26.4.13}
$$

 Substitute $x=S/t$ and rotate the ray within the sector, or use analytic continuation from positive $S$. The same absolute bound holds for midpoint sums on a uniform logarithmic mesh $0<\Delta\le1$ over a finite interval, since $x e^{-x/\sqrt2}$ for $x=|S|/t$ decays geometrically or faster on either tail in the logarithmic coordinate. Also

<a id="equation-ambient-approximation-for-powers-of-a-positive-a-bounded-integral-of-analytic-columns-3"></a>

$$
\begin{aligned}
 |S|^{2p}|b_t|&\le (C p)^{2p+1} t^{2p},\\
 \sum_i \Delta t_i^{2p}|v_{t_i}|^P&\le C |S|^{2p}.
 \end{aligned}
\tag{26.4.14}
$$

 The first inequality maximizes $x^{2p+1} e^{-x/\sqrt2}$. In the second, sum the two tails with exponents $2p\ge2$ and $P-2p\ge1$, including the mesh width.

For each sampled $v_{t_i}$ choose $J_i$ from [(26.4.12)](#equation-ambient-approximation-for-powers-of-a-positive-a-bounded-integral-of-analytic-columns) and form $G_*=c_*^{-1}\sum_i\Delta b_{t_i}J_i$. Its norm is $\le CM$, and that of $FG_*$ is bounded by $C$, by the absolute sum and [(26.4.12)](#equation-ambient-approximation-for-powers-of-a-positive-a-bounded-integral-of-analytic-columns). Write $H=c_*^{-1}\sum_i\Delta b_{t_i}v_{t_i}$. By Cauchy–Schwarz with weights $\Delta |b_{t_i}|$, then [(26.4.14)](#equation-ambient-approximation-for-powers-of-a-positive-a-bounded-integral-of-analytic-columns-3) and [(26.4.12)](#equation-ambient-approximation-for-powers-of-a-positive-a-bounded-integral-of-analytic-columns),

$$
\begin{aligned}
 \int|T|^p|H-FG_*|^2dm_2
 &\le C(Cp)^{2p+1}\sum_i\Delta t_i^{2p}\|v_{t_i}-FJ_i\|_2^2\\
 &\le C(Cp)^{2p+1}e^{-c_1M}\int |T|^p dm_2 .
 \end{aligned}
$$

 Enlarge $C_0$ to absorb the power loss into half the exponential. For the fixed $T,M$, $H$ tends to one in the weighted second norm by [(26.4.13)](#equation-ambient-approximation-for-powers-of-a-positive-a-bounded-integral-of-analytic-columns-2), dominated convergence, and exhaustion by finite logarithmic intervals with mesh tending to zero. Points where $S=0$ have zero weight. Select a finite sum with the required slack. Finally dilate $G_*$ into the algebra. For this fixed sum, the weighted errors converge by dominated convergence, and the ambient residual bound persists up to arbitrary slack since $F$ is uniformly continuous and $\|G_*\|_\infty\le CM$. This proves [(26.4.10)](#equation-ambient-approximation-for-powers-of-a-positive-weight-and-cost). No integration of an unspecified measurable selection is involved.

<a id="part-ambient-approximation-for-powers-of-a-factorizations-and-their-limitation"></a>

#### (iii) Factorizations and their limitation

For finitely many nonzero holomorphic $T_i$ with $\Re T_i\ge0$ and finite radial limits a.e., let $p_i>0,\ p=\sum_i p_i\ge1$. Then $T=\prod_i T_i^{p_i/p}$ using principal arguments has $\Re T\ge0$ and $|T|^p=\prod_i|T_i|^{p_i}$. One only needs the joint integral of the product. In particular, the factors need no independence. A holomorphic logarithm with imaginary part bounded by $p\pi/2$ also gives this test by exponentiating its $1/p$ multiple.

The requirement cannot majorize arbitrary probability densities at bounded cost. For example let $a=K_n(z\bar w)$ with the Fejér kernel of height $n$. It represents the origin. On a set of $a\,dm_2$-mass at least a fixed constant one has $a\ge c n$. For $|T|^p\ge a$, take $0<\theta<1$. The sector bound, radial application of the origin identity to $T^\theta$ and Fatou's lemma give

$$
c_\theta n^{\theta/p}\le\int |T|^\theta a\,dm_2
                 \le C_\theta |T(0,0)|^\theta .
$$

 Also $|T(0,0)|^\theta\le C_\theta(\int |T|^p)^{\theta/p}$. For this last assertion $T^\theta$ has uniformly integrable radial values, since $\int |T(r\cdot)|^{\theta'}\le C_{\theta'}|T(0)|^{\theta'}$ for $\theta<\theta'<1$ by the sector inequality. Pass to the boundary in its mean and use Hölder. Hence bounded $p,L$ are impossible for this density, even though its analytic moments are just evaluation at zero. One possibility is to keep track of *which* laws share analytic moments with a majorized probability, or to allow a different base measure.

<a id="proposition-two-independent-inner-coordinates-and-common-slice-bounds"></a>

### Proposition 26.4.4. Two independent inner coordinates and common slice bounds

Consequence of [Proposition 26.4.3](#proposition-ambient-approximation-for-powers-of-a-positive-real-function) for boundaries, including singular probabilities on continuous families of fibers. Here the ambient bounds and the rate do not depend on degrees or the number of sheets. The hypotheses do not require rationality in the absolutely continuous case.

<a id="part-two-independent-inner-coordinates-and-common-product-weights-in-analytic-coordinates"></a>

#### (i) Product weights in analytic coordinates

Let $P,Q$ be scalar inner functions of the bidisk such that their joint distribution under product Haar $m_2$ is product Haar. For $F$ in the closed-bidisk class of [Proposition 26.4.3](#proposition-ambient-approximation-for-powers-of-a-positive-real-function) and **arbitrary** probability densities $f,g$ on the circle, there exists $G\in A^m$, for $M\ge2$, with

<a id="equation-two-independent-inner-coordinates-and-common-slice-product-weights-in-analytic-coordinates"></a>

$$
\|G\|_\infty\le CM,\quad \|1-FG\|_\infty\le C,\quad
 \int |1-FG|^2 f(P)g(Q)\,dm_2\le C e^{-cM}.
\tag{26.4.15}
$$

 The same assertion for one inner $P$ with $P(0,0)=0$ needs no $Q$ and has weight $f(P)$. Constants depend only on $m,\delta$.

Indeed let $U$ be the analytic Herglotz integral of $\sqrt f$ with real value at zero. Its real part on the boundary is $\sqrt f$ and $\|U\|_2^2\le2$, directly by the Fourier coefficients. Define $V$ in the same way from $\sqrt g$. Then $U(P),V(Q)$ have boundary values given by the compositions a.e. To verify this, composition with either inner function is isometric from disk $H^2$ to bidisk $H^2$ by the Haar image, first for polynomials and then by completion and boundedness of interior evaluation. Thus

$$
T=(U(P)V(Q))^{1/2},\qquad
     |T|^4\ge f(P)g(Q),\qquad \int |T|^4 dm_2\le4 ,
$$

 where the branches mean the product of the two principal square roots. Apply [(26.4.10)](#equation-ambient-approximation-for-powers-of-a-positive-weight-and-cost) at power four. For one function take $U(P)$ and power two. For bounded $M$ below the threshold use $G=0$ and enlarge the constants.

<a id="part-two-independent-inner-coordinates-and-common-singular-parts-of-the-parameter-laws"></a>

#### (ii) Singular parts of the parameter laws

From here onward take **algebra inner** coordinates. The following fact also applies to a single arbitrary nonconstant algebra inner $P$, without any Haar condition. If $K\subset\mathbb T$ is compact of measure zero, then $E=\{P\in K\}$ on the torus is a peak set, and for every $e>0$ one has $U\in A^m$ with

<a id="equation-two-independent-inner-coordinates-and-common-slice-singular-parts-of-the-parameter-laws"></a>

$$
\sup_E |1-FU|<e,\qquad \sup_E|U|\le C .
\tag{26.4.16}
$$

 In the use below we may assume $E\ne\varnothing$.

Indeed take a disk algebra peak $b$ for $K$, equal to one there and strictly smaller in modulus elsewhere. To see existence, sum analytic Herglotz integrals of nonnegative smooth cutoffs equal to one near $K$, supported in shrinking neighborhoods with summable lengths. The sum $L$ has nonnegative real part, converges locally uniformly off $K$ on the closed disk by the kernel estimate, and $\Re L\to+\infty$ uniformly at $K$ by each finite partial sum. Then $b=L/(1+L)$, extended by one, works. In particular $b(P)$ peaks on $E$, and $\bar P$ on $E$ belongs to the restriction algebra, using

$$
\frac{b(P)-b(0)}{P(1-b(0))}.
$$

 Choose a coordinate, say $w$, in which the boundary slices of $P$ have positive degree, as in [Proposition 4.7.7(iii)](extremal-probabilities.md#part-relative-laws-after-reweighting-one-inner-a-singular-marginal-is-excluded-separately). We have $\sup_z|P(z,0)|<1$. In the uniform closure on $E$ the function

$$
\bar w=\frac{P(z,w)-P(z,0)}w\,
                     \bar P\sum_{j\ge0}(P(z,0)\bar P)^j
$$

 is therefore available. This closure contains all continuous functions of $w$. For each fixed $w$ choose a disk algebra inverse of $F(\cdot,w)$ of uniform norm. It remains accurate on a neighborhood of $w$; combine a finite list with a nonnegative continuous partition of unity in $w$ and approximate on $E$ by an algebra column. This proves [(26.4.16)](#equation-two-independent-inner-coordinates-and-common-slice-singular-parts-of-the-parameter-laws). The same proof with axes exchanged handles the other choice of coordinate.

Here is a simultaneous extension rule. Let $\lambda$ be a torus probability whose restriction off the two parameter-null sets $\{P\in N_1\},\{Q\in N_2\}$ is a subprobability satisfying the approximation conclusion of [(26.4.15)](#equation-two-independent-inner-coordinates-and-common-slice-product-weights-in-analytic-coordinates) in the integrated error norm. Either null set may be omitted. Then the **whole** measure satisfies that conclusion with changed absolute factors. Indeed choose compact null $K_i\subset N_i$ missing arbitrarily little of the corresponding marginal mass, and put $E_i=\{P\in K_1\}$ or $\{Q\in K_2\}$, respectively. Use a column $U_i$ of [(26.4.16)](#equation-two-independent-inner-coordinates-and-common-slice-singular-parts-of-the-parameter-laws) with $e=e^{-cM}$, for the exponent of [(26.4.15)](#equation-two-independent-inner-coordinates-and-common-slice-product-weights-in-analytic-coordinates). Starting with the good column $G$, at each step replace it by

$$
(1-b_i^l)G+b_i^l U_i
$$

 with $b_i$ the corresponding composed peak. For sufficiently large $l$, $\|b_i^l U_i\|_\infty\le C+1$ by continuity near $E_i$ and uniform decay away from it, even if the initial extension is large off $E_i$. Hence both ambient bounds persist with fixed enlargement for at most two steps. On $E_i$ the error is $<e$, and off $E_i$ the new column converges pointwise to the preceding column. Dominated convergence for the fixed finite law bounds the increase in integrated squared error on the complement by arbitrarily little. Apply this successively on the good part and the already treated sets. The small omitted mass costs at most the final ambient residual bound squared times that mass, which can be made $\le e^{-cM}$. This also covers a zero good part by starting with $G=0$.

<a id="part-two-independent-inner-coordinates-and-common-a-common-column"></a>

#### (iii) A common column

Suppose now that the conditional probabilities $\kappa_{s,t}$ of $m_2$ given $(P,Q)=(s,t)$ have a weakly continuous version on the full parameter torus. They are supported on their respective fibers everywhere, by continuity applied to the squared distance of the image from the parameter. Fix **any** circle probability $\beta$. There is a single algebra column with the same ambient bounds as [(26.4.15)](#equation-two-independent-inner-coordinates-and-common-slice-product-weights-in-analytic-coordinates) and

<a id="equation-two-independent-inner-coordinates-and-common-slice-a-common-column"></a>

$$
\sup_{s\in\mathbb T}
        \int_{\mathbb T}\int |1-FG|^2\,d\kappa_{s,t}\,d\beta(t)
                                             \le C e^{-cM}.
\tag{26.4.17}
$$

 The one-inner assertion with Haar image and a continuous disintegration omits $t,\beta$.

Indeed for every pair of probabilities $\alpha,\beta$, let $\lambda=\int\kappa_{s,t}d\alpha(s)d\beta(t)$. Its part off the singular parameter sets has product weight $f(P)g(Q)$ for the densities of the absolutely continuous parts, by disintegration. Apply [(26.4.15)](#equation-two-independent-inner-coordinates-and-common-slice-product-weights-in-analytic-coordinates) after normalization and then [Proposition 26.4.4(ii)](#part-two-independent-inner-coordinates-and-common-singular-parts-of-the-parameter-laws). For fixed $\beta$, integrated squared error is now continuous affine in $\alpha$ at each fixed column. As in [Proposition 13.3.9(iv)](conditional-clusters-and-ambient-bounds.md#part-ambient-approximation-for-product-probabilities-one-column-for-all-first-coordinates), with strict slack a finite list of columns covers the compact space of these probabilities. Their vectors of integrated squared errors form a compact convex set disjoint from the orthant where every coordinate exceeds or equals the slack bound. Separation gives nonnegative coefficients summing to one, and the corresponding convex combination of columns works by convexity and testing point masses. This proves [(26.4.17)](#equation-two-independent-inner-coordinates-and-common-slice-a-common-column). Weak continuity alone would not have justified passing varying columns to singular measures in [(26.4.15)](#equation-two-independent-inner-coordinates-and-common-slice-product-weights-in-analytic-coordinates).

<a id="part-two-independent-inner-coordinates-and-common-examples-and-direction-of-the-rotation"></a>

#### (iv) Examples and direction of the rotation

For $P=z^a w^b,\ Q=z^c w^d$ with nonnegative integer exponents and $ad-bc\ne0$, the fibers are translates of a finite subgroup with their uniform laws. The angular homomorphism is onto and has continuous local sections by its real linear inverse. The same holds for a single nonconstant monomial with Haar probability on its kernel. For instance $P=zw,\ Q=z$ gives

$$
\sup_s\int |1-FG|^2(z,s\bar z)\,d\beta(z)\le Ce^{-cM}
$$

 for any fixed $\beta$.

More generally take $P=z,\ Q=B(z,w)$ algebra inner with $B(z,0)=0$. Each boundary $z$ gives a finite Blaschke product $B_z$ of constant positive degree in $w$. Its image of Haar is Haar. The conditional laws are

$$
\kappa_{s,t}=\delta_s\otimes
          \sum_{B_s(u)=t}\frac{\delta_u}{|B_s'(u)|}.
$$

 The angular derivative is positive everywhere and the change of variables gives the formula and total mass one. The zeros stay uniformly inside the disk, by continuity and unimodular boundary values. Their symmetric functions depend continuously on $s$, for example by the argument principle on a common interior circle. Together with continuity of the phase at $w=1$, this gives continuity of boundary derivatives and local inverse branches. Thus the measures vary weakly continuously. The constants in [(26.4.17)](#equation-two-independent-inner-coordinates-and-common-slice-a-common-column) do not use degree or derivative ratios.

For $B(z,w)=I(z) w$, $I$ any disk algebra inner, one gets

$$
\sup_{z\in\mathbb T}\int |1-FG|^2(z,\overline{I(z)}\,t)
                                                 \,d\beta(t)\le Ce^{-cM}.
$$

 The conjugate direction matters. A weight with these rotating conditionals has anti-analytic positive conditional moments in $z$, whereas the exact $zA$ condition with Haar first marginal requires analytic moments. Both requirements together make those moments constant. Neither [(26.4.15)](#equation-two-independent-inner-coordinates-and-common-slice-product-weights-in-analytic-coordinates) nor the separate estimates at each $\beta$ permit a different arbitrary $\beta_z$ at each $z$.

<a id="proposition-a-scalar-analytic-factor-after-adding-a-constant"></a>

### Proposition 26.4.5. A scalar analytic factor after adding a constant

This treats the positive denominator direction of [Proposition 13.3.1](conditional-clusters-and-ambient-bounds.md#proposition-a-dyadic-polynomial-transfer-for-concentrated-weights). It gives a single analytic factor with bounded argument after a uniform additive correction, hence an ambient approximation estimate. The additive term is essential on [(15.3.12)](fourier-support-and-analytic-square-functions.md#equation-two-terms-at-the-critical-input-scale-a-uniform-finite-budget-comparison).

<a id="part-a-scalar-analytic-factor-after-adding-a-square-root-with-a-controlled-error"></a>

#### (i) A square root with a controlled error

Use $A=A(\mathbb D^2)$ and the boundary supremum norm. Let $0\le D\le1$ be real continuous on $\mathbb T^2$, with $v\in A,\ |v|\le1,\ vD\in A$. There exists $B\in A$ with

<a id="equation-a-scalar-analytic-factor-after-adding-a-a-square-root-with-a-controlled"></a>

$$
|B|\le 3\sqrt D,\qquad
            |B-\sqrt D|\le C |1-v| .
\tag{26.4.18}
$$

 These are pointwise estimates on the torus, including possible zeros of $D$. There is no lower bound assumption on $|v|$.

Let $L_n$ denote the Chebyshev polynomial $L_n(\cos x)=\cos(nx)$. For $0\le s\le1$ use

$$
\sqrt s=\sum_{n\ge1} c_n\bigl(1-L_n(1-2s)\bigr),
                \qquad c_n=\frac4{\pi(4n^2-1)} .
$$

 Indeed take $s=\sin^2(x/2)$ and compute the cosine series of $|\sin(x/2)|$. Its nonconstant coefficients are $-c_n$, and $\sum c_n=2/\pi$ by telescoping. The series converges uniformly and every summand is nonnegative. Set

$$
B=\sum_{n\ge1} c_n (2v^n-v^{2n})
                              \bigl(1-L_n(1-2D)\bigr).
$$

 Each summand belongs to the algebra since $v^nD^j=v^{n-j}(vD)^j$ for $0\le j\le n$, and the series converges uniformly. The absolute factor bound three now gives the first estimate. The error multiplier is $(1-v^n)^2$, giving the bound

$$
C\sum_{n\ge1} n^{-2}\min(1,n^2 |1-v|^2)
                         \le C'|1-v|.
$$

 This proves [(26.4.18)](#equation-a-scalar-analytic-factor-after-adding-a-a-square-root-with-a-controlled). Using just $v^n$ in this absolute summation would give a logarithmic loss.

<a id="part-a-scalar-analytic-factor-after-adding-an-invertible-factor-and-an-ambient-estimate"></a>

#### (ii) An invertible factor and an ambient estimate

Assume further $g,1/g\in A,\ \Re g\ge0,\ |1-v|\le M|g|$, $M\ge1$. Write $Q=D/|g|^2$. There is $T,1/T\in A$ with

<a id="equation-a-scalar-analytic-factor-after-adding-a-an-invertible-factor-and-an-ambient"></a>

$$
\Re T\ge M,\qquad c(M^2+Q)\le |T|^2\le C(M^2+Q).
\tag{26.4.19}
$$

 In fact $B/g=\sqrt D/g+O(M)$ pointwise with absolute error constant $C_1$. Take $T=B/g+(C_1+1)M$. On the torus $\Re(\sqrt D/g)\ge0$, whence $\Re T\ge M$ there and throughout the closed bidisk. Also $|T|\le\sqrt Q+(2C_1+1)M$ and $\sqrt Q\le |T|+(2C_1+1)M$. This proves [(26.4.19)](#equation-a-scalar-analytic-factor-after-adding-a-an-invertible-factor-and-an-ambient) with absolute constants.

Consequently every all-input Hilbert division result on a base measure transfers to $(Q+M^2)$ times that measure with an absolute factor in the norm, just by multiplying by $T$, solving on the base and dividing by $T$. For product Haar use the unweighted solution in [Proposition 24.5.5(i)](ordered-paths-and-singular-tests.md#part-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure-on-one-axis), with $P=2$ in its direct Hilbert transform estimate. For the **constant target**, the stronger ambient conclusion from [(26.4.10)](#equation-ambient-approximation-for-powers-of-a-positive-weight-and-cost) is as follows. For every closed-bidisk row $F$, length $m$, $0<\delta\le|F|\le1$, for every $L\ge2$, one column $G\in A^m$ satisfies

<a id="equation-a-scalar-analytic-factor-after-adding-a-an-invertible-factor-and-an-ambient-2"></a>

$$
\begin{aligned}
 \|G\|_\infty&\le C L,\quad \|1-FG\|_\infty\le C,\\
 \int |1-FG|^2 (M^2+Q)dm_2
         &\le C e^{-c L}\left(M^2+\int Q\,dm_2\right).
 \end{aligned}
\tag{26.4.20}
$$

 Here $C,c$ depend on $m,\delta$ only. Small $L$ can again be handled by $G=0$. The two-sided estimate also allows a fixed number of products, using [Proposition 26.4.3(iii)](#part-ambient-approximation-for-powers-of-a-factorizations-and-their-limitation) and their joint integrals.

<a id="part-a-scalar-analytic-factor-after-adding-application-and-limitation"></a>

#### (iii) Application and limitation

For any strict Schur $u\in A$ with $u(0,0)=0$ and $u^a|u|^2\in A$, $a\ge1$ an integer, take

$$
v=u^a,\quad D=1-|u|^2,\quad g=1-u,\quad
   Q=\Re\frac{1+u}{1-u},\quad M=a .
$$

 The mass of $Q$ is one. Thus [(26.4.20)](#equation-a-scalar-analytic-factor-after-adding-a-an-invertible-factor-and-an-ambient-2) gives squared error at most $C(1+a^2)e^{-cL}$ in that law. This uses the weaker of the two product requirements discussed in [Proposition 13.3.1(iii)](conditional-clusters-and-ambient-bounds.md#part-a-dyadic-polynomial-transfer-for-concentrated-real-parts-with-a-relative-degree-bound). The powers and zeros of $u$ can vary. At fixed $a$ the rate does not depend on the peak heights. In particular this permits arbitrary fixed products of these weights after addition of their respective constants, with control by the mass of the product.

For [(15.3.12)](fourier-support-and-analytic-square-functions.md#equation-two-terms-at-the-critical-input-scale-a-uniform-finite-budget-comparison), $a=2$ works, but the target $(1-e)/\sqrt{2t}$ has Haar squared norm $1/t$. The estimate for $Q+4$ does not give an all-input estimate on $Q$ alone. In fact if one could uniformly replace $Q+4$ by $Q$ in [(26.4.19)](#equation-a-scalar-analytic-factor-after-adding-a-an-invertible-factor-and-an-ambient), the lists $1/T,T$ would violate the obstruction of [Proposition 15.3.3(iii)](fourier-support-and-analytic-square-functions.md#part-two-terms-at-the-critical-input-a-check-on-the-method). At the level of [(26.4.18)](#equation-a-scalar-analytic-factor-after-adding-a-a-square-root-with-a-controlled), the first bound controls the size at small $D$ while the second need not be relatively small there. The unresolved step for general positive real parts is to remove the product requirement on the Schur parameter or to cover its failure quantitatively.

<a id="part-a-scalar-analytic-factor-after-adding-a-scalar-diagnostic"></a>

#### (iv) A scalar diagnostic

As a check on signs and the correction term, the following Node calculation gave maximum truncated cosine error below $1.63\cdot10^{-5}$ and maximum quotient of the finite corrected-minus-uncorrected cosine sums by $|1-v|$ below $1.596$. The proof uses neither finite bound.

```js
let worst=0,check=0;
for(let j=0;j<500;j++){
  let d=(j/500)**3,t=Math.acos(1-2*d),phi=7*j**.5,r=(j%2?1:j/500),x=0,y=0,z=0;
  for(let n=1;n<2e4;n++){
    let a=4/(Math.PI*(4*n*n-1))*(1-Math.cos(n*t));
    let k=r**n,c=Math.cos(n*phi)*k,s=Math.sin(n*phi)*k;
    x+=a*(2*c-c*c+s*s); y+=a*(2*s-2*c*s); z+=a;
  }
  check=Math.max(check,Math.abs(z-Math.sqrt(d)));
  worst=Math.max(worst,Math.hypot(x-z,y)/Math.hypot(1-r*Math.cos(phi),r*Math.sin(phi)));
}
console.log({worst,check});
```

<a id="section-entropy-duality-and-the-first-variation"></a>

## 26.5. Entropy duality and the first variation

In the independent-input problem, Jensen and representing measures give entropy bounds on the weight exponent. In [Proposition 26.5.6](#proposition-sharp-first-variation-of-all-ordered-weight-exponents) these bounds agree to first order, giving $B(p,r)=1-(4/\pi)r+o(r)$ uniformly over $p>0$. No exact formula at fixed radius or matching lower bound for the cost of an actual row follows.

<a id="proposition-scalar-alternation-and-the-ordered-weight-exponents"></a>

### Proposition 26.5.1. Scalar alternation and the ordered weight exponents

We reduce the unrestricted first-norm weight problem of [Proposition 26.1.4](#proposition-exponential-weights-at-many-ordered-cuts)–[Proposition 26.1.6](#proposition-sharp-exponents-for-products-and-hilbert-space-cuts), at the level of the exponent, to a single scalar function with prescribed alternating values. The extra cost in the difficult direction is at most a double logarithm, with no change of radius. A second characterization uses the total variation of the values of a bounded scalar function. Neither characterization assumes joint operator contractivity.

<a id="part-scalar-alternation-and-the-ordered-weight-quantities"></a>

#### (i) Quantities

Fix $0<r<1$. In the open unit polydisk on $k-1$ coordinates, use $a^j_i=r$ for $i<j$ and $a^j_i=-r$ otherwise, $1\le j\le k$. For $1\le p<\infty$ let

$$
\begin{aligned}
 M_{k,p}&=\inf\{\sup_x\|h(x)\|_{\ell^p}:\ h=(h_1,\ldots,h_k)
                   \text{ holomorphic},\ h_j(a^j)=1\},\\
 A_{k,p}&=\sup_{\|h\|_{\infty,p}\le1}
                  \left(\sum_j |h_j(a^j)|^p\right)^{1/p},\\
 E_k&=\inf\{\|f\|_\infty:\ f\text{ scalar holomorphic},
                                        \ f(a^j)=(-1)^j\},\\
 V_k&=\sup_{\|f\|_\infty\le1}
                       \sum_{j=1}^{k-1}|f(a^{j+1})-f(a^j)|.
 \end{aligned}
$$

 Include the one-point convention $M_{1,p}=A_{1,p}=E_1=1$. The second quantity is that of [Proposition 26.2.2](#proposition-retaining-many-children-in-the-ordered-interpolation-test). There is **no** zero requirement at the other vertices in the first quantity. We prove, with $L_k=1+\log(1+\log(2k))$,

<a id="equation-scalar-alternation-and-the-ordered-weight-exponents-quantities"></a>

$$
\begin{gathered}
 E_k\le r^{-1} M_{k,1},\qquad M_{k,1}\le C_r L_k E_{k+1},\\
 2(k-1)/E_k\le V_k,\qquad V_{k+1}\le C_r L_k A_{k,1}.
 \end{gathered}
\tag{26.5.1}
$$

 Indeed $x_0=r,\ x_k=-r$ allow $\sum_j(-1)^j h_j(x)(x_{j-1}-x_j)/(2r)$ as the alternating interpolant, and the lower bound on $V_k$ follows by normalization. The function $E_k$ tests scalar data generally. Any list of $k$ signs is a subsequence of the alternating list of length $2k$. To realize a subsequence of vertices, each old coordinate on the selected list is a constant $r,-r$ or a single step, so use the corresponding constant or variable of the smaller polydisk. Thus arbitrary real values in $[-1,1]$ interpolate at cost at most $E_{2k}$ by convexity, and complex unit values at cost at most $2E_{2k}$.

<a id="part-scalar-alternation-and-the-ordered-weight-recovering-all-differences-with-a-single-path"></a>

#### (ii) Recovering all differences with a single path

Let $P$ be a scalar polynomial on $k$ variables of total degree $d\ge1$, with sup norm $H$ on the unit polydisk. On $k-1$ variables with the same end conventions put

$$
\Delta_j=x_{j-1}-x_j,\quad y_j(t)=x_j+t\Delta_j,\quad
 B_j(x)=\frac{\Delta_j^2}{2r}\int_0^1 \partial_j P(y(t))\,dt.
$$

 At $x=a^j$ only coordinate $j$ changes along the segment. Its endpoints are the consecutive vertices $a^j,a^{j+1}$ of the **larger** input. Thus

<a id="equation-scalar-alternation-and-the-ordered-weight-exponents-recovering-all-differences-with-a-single"></a>

$$
B_j(a^j)=P(a^{j+1})-P(a^j),\qquad
               \sup_x\sum_j |B_j(x)|\le C_r H\log(2+d).
\tag{26.5.2}
$$

 To verify the norm, for $y$ in the open polydisk,

$$
\sum_j(1-|y_j|^2)|\partial_j P(y)|\le H,\qquad
           \sum_j|\partial_j P(y)|\le e_{\rm nat} d H .
$$

 For the first compose with the one disk of simultaneous disk automorphisms centered at $y_j$, rotating its derivatives separately to align all terms, and differentiate at zero. For the second differentiate along a common line with separately chosen phases, using radius $1/d$ and the bound $(1+1/d)^d H$ on the enlarged polydisk. The latter follows by the exterior maximum principle in the common scalar dilation parameter at total degree $d$. Now

$$
1-|y_j(t)|^2\ge t(1-t)|\Delta_j|^2 .
$$

 Integrate $H\min(4 e_{\rm nat} d,1/(t(1-t)))$, giving [(26.5.2)](#equation-scalar-alternation-and-the-ordered-weight-exponents-recovering-all-differences-with-a-single). A single power of $\Delta_j$ in the integrand would lose this estimate. The second power is free because the nonzero difference at the interpolation point is exactly $2r$.

Given bounded holomorphic $f$ on the larger polydisk, replace it by a polynomial $P$ of total degree $\le 2d$ with norm at most $3\|f\|_\infty$, agreeing through degree $d$, and satisfying

$$
\sup_{\|x\|_\infty\le r}|f(x)-P(x)|
                       \le \|f\|_\infty r^{d+1}/(1-r).
$$

 Use twice the Fejér mean of length $2d$ minus that of length $d$ in the common rotation of all coordinates (length $n$ has multiplier $(1-|j|/n)_+$). Each homogeneous term has unit-polydisk norm $\le\|f\|_\infty$; the remaining multiplier discrepancies are in $[0,1]$. This argument works without any boundary continuity of $f$ by evaluating at interior inputs.

For $E_{k+1}$ take $\|f\|_\infty\le 2E_{k+1}\le 2(k+1)/r$ by the elementary first estimate. Choose $d\le C_r\log(2k)$ making the last error $\le1/4$. Each $B_j(a^j)$ then has modulus at least $3/2$; divide each $B_j$ by its own value. This gives the upper estimate on $M_{k,1}$ in [(26.5.1)](#equation-scalar-alternation-and-the-ordered-weight-exponents-quantities). For $V_{k+1}$ choose $\|f\|_\infty\le1$ and $d\le C_r\log(2k)$ giving error at most $1/(2k)$. Sum the differences by [(26.5.2)](#equation-scalar-alternation-and-the-ordered-weight-exponents-recovering-all-differences-with-a-single) and the definition of $A_{k,1}$, adding at most one, absorbed since $A_{k,1}\ge1$. This proves [(26.5.1)](#equation-scalar-alternation-and-the-ordered-weight-exponents-quantities).

<a id="part-scalar-alternation-and-the-ordered-weight-existence-and-relations-of-the-exponents"></a>

#### (iii) Existence and relations of the exponents

For each fixed $p,r$ define

$$
\beta_p(r)=\inf_{N\ge2}\frac{\log M_{N,p}}{\log N}.
$$

 We have

<a id="equation-scalar-alternation-and-the-ordered-weight-exponents-existence-and-relations-of-the-exponents"></a>

$$
\begin{aligned}
     \lim_{k\to\infty}\log_k M_{k,p}&=\beta_p(r),&
     \lim_{k\to\infty}\log_k A_{k,p}&=1/p-\beta_p(r),\\
     \lim_{k\to\infty}\log_k E_k&=\beta_1(r),&
     \lim_{k\to\infty}\log_k V_k&=1-\beta_1(r).
 \end{aligned}
\tag{26.5.3}
$$

 First $M_{k,p}$ is nondecreasing by restricting to ordered subsequences as in [Proposition 26.5.1(i)](#part-scalar-alternation-and-the-ordered-weight-quantities). Also $M_{kl,p}\le M_{k,p}M_{l,p}$. Use the $k-1$ interblock cuts for the first system, and in each of the $k$ blocks the $l-1$ interior cuts for its own system. Multiply each parent weight by its child weights, obtaining the required values and the product norm bound. Pad $k$ to $N^{\lceil\log_N k\rceil}$ for any fixed $N$ to get the first limit.

The lower bound $A_{k,p}\ge k^{1/p}/M_{k,p}$ is immediate. For the upper bound sort the diagonal moduli of any unit system in decreasing order. The $j$-th is at most $1/M_{j,p}$, by restricting to these $j$ indices in their original order and normalizing. Hence

$$
A_{k,p}^p\le\sum_{j\le k}j^{-p\beta_p(r)}
                    \le (1+\log k) k^{1-p\beta_p(r)}
$$

 since $0\le p\beta_p(r)\le1$. This proves the second limit. The last two follow from [(26.5.1)](#equation-scalar-alternation-and-the-ordered-weight-exponents-quantities), including the one-index shifts.

For an integer $l\ge1$, taking $l$-th powers of the weights gives

<a id="equation-scalar-alternation-and-the-ordered-weight-exponents-existence-and-relations-of-the-exponents-2"></a>

$$
M_{k,p}\le M_{k,lp}^{\,l},\qquad A_{k,lp}^{\,l}\le A_{k,p}.
\tag{26.5.4}
$$

 For general finite-dimensional outputs in the second estimate first take individual scalar norming functionals at the vertices. For example [(26.2.12)](#equation-retaining-many-children-in-the-ordered-interpolation-problem-and-quantitative-bound) at $p=1$ yields

$$
\limsup_{r\downarrow0}\frac{1/2-\beta_2(r)}r
                      \le \frac{\pi}{4G}\quad (G\text{ Catalan's constant}).
$$

 This improves the direct separate estimate $\pi/(2\sqrt2 G)$ from the retained-child proof. It still exceeds $2/\pi$ furnished in the other direction by the exponential weights. More generally the bound is $\pi/(2lG)$ for $1/l-\beta_l(r)$ divided by $r$ for each positive integer $l$.

<a id="part-scalar-alternation-and-the-ordered-weight-what-these-exponents-transfer-to-the-parent"></a>

#### (iv) What these exponents transfer to the parent

Put $r(S)=(1/S)/(1+\sqrt{1-1/S^2})$ for $S>1$. On the disk $|x|<S$, the map

$$
x\longmapsto \frac{x/S-r(S)}{1-r(S)x/S}
$$

 takes 0 to $-r(S)$ and 1 to $r(S)$. For $s=S_z(m,\delta)\ge1$ set

$$
\beta_p^+=\inf_{S>s}\beta_p(r(S)).
$$

 The infimum is the right limit by monotonicity under common dilation. For $s=1$ the upper bound of [(26.1.25)](#equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights-2) gives $\beta_p^+=0$. In general it gives $\beta_p^+\le(1-2\arcsin(1/s)/\pi)/p$. For $s>1$ the positivity from [(5.4.17)](dual-tests-and-two-coordinate-trace-costs.md#equation-a-power-loss-for-analytic-filters-of-an-estimate-on-the-ordered-vertices) for $p=2$ and Hölder for $p=1$ at the level of $M_{k,p}$ give $\beta_1^+\ge\beta_2^+>0$ (use a smaller fixed input radius in the three-circles argument when necessary).

In [(26.1.21)](#equation-exponential-weights-at-many-ordered-cuts-results) one can take every $\gamma>\beta_1^+$, and in [(26.1.22)](#equation-exponential-weights-at-many-ordered-cuts-results-2) every $\gamma>1/2+\beta_2^+$. Indeed fix $S>s$ close enough, $s<S_0<S$, then a fixed arity $N$ and weights in [Proposition 26.5.1(i)](#part-scalar-alternation-and-the-ordered-weight-quantities) with $M_{N,p}$ up to slack smaller than the desired power of $N$. Use the disk change above on the internal cuts of an $N$-way split. In [(26.1.26)](#equation-exponential-weights-at-many-ordered-cuts-normalization-and-analytic-weights-3) only their values on the ordered vertices and bounded divided differences on $|x|\le S_0$ are needed. The absent endpoint variables cause no difficulty. For $d_j=p_{j-1}-p_j$, every factor $1-p_i$ with $i<j$ or $p_i$ with $i\ge j$, times $d_j$, is a difference of two ordered products. Use the common-parent lifts in [Proposition 26.1.4](#proposition-exponential-weights-at-many-ordered-cuts). All divided differences have fixed cost by interior Cauchy estimates. The recursion [(26.1.27)](#equation-exponential-weights-at-many-ordered-cuts-recursion-for-the-two-division-estimates) uses the first-norm bound on each split for $p=1$, and for $p=2$ uses at most $\sqrt N$ times its second-norm bound for the first norm. Take a strict slack so the geometric growth factor exceeds one. The doubling chain and the band estimates of [Proposition 26.1.4(iv)](#part-exponential-weights-at-many-ordered-cuts-recursion-for-the-two-division-estimates) then give the two claims, with the final $\log(2k)$ absorbed in the slack for the bands. The coefficient of the delayed power can still be required $\le s+\epsilon$ for each fixed $\epsilon>0$.

Thus improving the analytic first-norm exponent reduces to scalar alternation. A limitation is that even the ideal value $\beta_2^+=0$ in this recursion leaves the exponent $1/2$, without the strict coefficient needed on the mixed test. Neither [(26.5.1)](#equation-scalar-alternation-and-the-ordered-weight-exponents-quantities) nor the abstract lower estimates constrain other choices of delayed masks for actual parents. The next scalar test is to estimate $V_k$ by the increment structure along the single ordered path, allowing unrestricted interaction between the two sides of every cut.

<a id="lemma-sharp-common-mass-for-ordered-jensen-measures"></a>

### Lemma 26.5.2. Sharp common mass for ordered Jensen measures

There are three different common-mass tests for the ordered model of [Proposition 26.1.4](#proposition-exponential-weights-at-many-ordered-cuts), [Proposition 26.1.6](#proposition-sharp-exponents-for-products-and-hilbert-space-cuts) and [Proposition 26.5.1](#proposition-scalar-alternation-and-the-ordered-weight-exponents). We compute the asymptotic answers for the two involving all holomorphic polynomials. In particular a single common law in a logarithmic argument for unrestricted weights loses a full double logarithm. The lower construction uses a different coupling for each cut, with a shared binary-tree distribution. All statements below are on the independent-input model.

<a id="part-sharp-common-mass-for-ordered-jensen-statement"></a>

#### (i) Statement

Use the closed unit polydisk on $k-1$ coordinates. Set $s^j_i=1$ if $i<j$, and $-1$ otherwise. Fix $0<r<1$, put $a^j=r s^j$ and let $k\to\infty$. Require probabilities $\sigma_j$ on the distinguished torus to dominate one nonnegative measure of mass $c$. Take the supremum of $c$ under the following respective restrictions.

1. For $c_{\rm marg}$ require each coordinate marginal to represent evaluation at that coordinate of $a^j$.

2. For $c_{\rm rep}$ require $\int f\,d\sigma_j=f(a^j)$ for every holomorphic polynomial.

3. For $c_{\rm Jen}$ require $\log|f(a^j)|\le\int\log|f|\,d\sigma_j$ for every such polynomial. These are Jensen laws. They represent evaluation by testing exponentials, using uniform approximation by polynomials that are eventually zero-free, and both signs of their exponents.

Then

<a id="equation-sharp-common-mass-for-ordered-jensen-measures-statement"></a>

$$
\boxed{\quad
 c_{\rm marg}=1-\frac4\pi\arctan r,\qquad
 c_{\rm rep}=\frac{1-r}{1+r}+o(1),\qquad
 c_{\rm Jen}=\frac{\log(1/r)+o(1)}{\log\log k}.
 \quad}
\tag{26.5.5}
$$

 The marginal result is [Proposition 26.1.6(i)](#part-sharp-exponents-for-products-and-hilbert-independent-factors-and-a-common-part) in symmetric coordinates. The common part of the two Poisson laws has this mass, and a product of its normalization, with residual products added separately for each label, realizes the marginal test.

<a id="part-sharp-common-mass-for-ordered-jensen-a-simultaneous-small-linear-form"></a>

#### (ii) A simultaneous small linear form

For $k/3\le j\le 2k/3$ put

$$
S_j=\sum_{1\le i< k}|j-i-1/2|^{-1}=2\log k+O(1),\qquad
 L_j(x)=S_j^{-1}\sum_{1\le i< k}\frac{x_i}{j-i-1/2}.
$$

 Then $\|L_j\|_\infty=1,\ L_j(a^j)=r$. For any probability $\mu$ on the polydisk some such $j$ satisfies

<a id="equation-sharp-common-mass-for-ordered-jensen-measures-a-simultaneous-small-linear-form"></a>

$$
\int |L_j|^2\,d\mu\le C/(\log k)^2 .
\tag{26.5.6}
$$

 Indeed the convolutions before normalization have squared sum over $j$ at most $\pi^2\sum |x_i|^2$. The multiplier has modulus $\pi$, as follows by taking the Fourier coefficients of $e^{it/2}$ on $0<t<2\pi$. Integrate and average over the central third.

Apply this to the normalized common part. For representing laws test the real part of $(1-t L_j)/(1+t L_j)$, with $0<t<1$ fixed. Its mean on that part is $1+o_t(1)$ by [(26.5.6)](#equation-sharp-common-mass-for-ordered-jensen-measures-a-simultaneous-small-linear-form), and its mean on the whole law is $(1-tr)/(1+tr)$. Positivity and then $t\uparrow1$ give the upper bound. Conversely every nonnegative real part of an analytic polynomial has value at $a^j$ at least $(1-r)/(1+r)$ times its value at zero by disk Harnack on the line $v s^j$. Subtract that multiple of evaluation at zero. The positive functional remaining on real parts extends positively to all real continuous functions on the torus by norm-preserving extension, since the constants are included. Add the indicated multiple of product Haar to the representing measure of this remainder.

For Jensen laws use $\log |L_j|\le0$. Jensen's inequality for the scalar logarithm on the common part and [(26.5.6)](#equation-sharp-common-mass-for-ordered-jensen-measures-a-simultaneous-small-linear-form) give

$$
\log r \le c\,(-\log\log k+O(1)),
$$

 the last upper bound in [(26.5.5)](#equation-sharp-common-mass-for-ordered-jensen-measures-statement). Thus even the best **single** common part gives at most $\exp((\log(1/r)+o(1))\log k/(p\log\log k))$ from the elementary product-style lower estimate $M_{k,p}\ge k^{c/p}$. This limitation concerns the common-part estimate.

<a id="part-sharp-common-mass-for-ordered-jensen-a-common-distribution-near-the-center"></a>

#### (iii) A common distribution near the center

Let $m=\lceil\log_2 k\rceil$, take $m$ sufficiently large and put

$$
d=\frac1{4\sqrt m},\qquad \eta=\frac1{m\log(m+1)},
        \qquad \phi_x(u)=\frac{x+u}{1+\bar x u}.
$$

 Pad the ordered coordinate list to $2^m$ entries by continuing its last sign. Split into halves down to individual coordinates. Define a reference distribution $\mu$ by giving the root center zero, and, for each child of a node of center $x$, assigning the center $\phi_x(d\xi)$ for an independent Haar phase $\xi$. Return the leaf centers in the original coordinates. We first work on the closed polydisk. Applying independent Poisson kernels at every returned point sends the laws to the torus, preserves domination, and preserves the Jensen inequalities by repeated submean.

For each $j$ and $|t|=\eta$ we construct a Jensen law $\mu_{j,t}$ at $t s^j$ with

<a id="equation-sharp-common-mass-for-ordered-jensen-measures-a-common-distribution-near-the-center"></a>

$$
\int_{\mathbb T}\mu_{j,\eta v}\,dm_{\mathbb T}(v)
                           \ \ge\ (1-o(1))\,\mu .
\tag{26.5.7}
$$

 The error is uniform. At a visited node with reference center $x$, the current desired coordinates have two possible values $\phi_x(T_\pm)$, one per sign still present. The offsets depend holomorphically on $t$ for fixed previously drawn phases and vanish at zero. Initially $T_\pm=\pm t$.

- For a child of **constant** sign, draw its phase $\xi$ with density $P_{T_\pm/d}(\xi)$ against Haar. Replace all those coordinates by the common value $\phi_x(d\xi)$, then use the reference rule unchanged down that subtree. The first replacement is submean on the analytic disk $u\mapsto\phi_x(du)$ at $T_\pm/d$, and the following replacements are submean at zero.

- For a child still containing **both** signs use a Haar phase $\xi$ and put $q=d\xi$. Replace its two values by $\phi_x(q+T_\pm)$ using the same $q$ for both. This is submean at zero on one analytic disk, since $d+|T_\pm|<1$. The new reference center is $x'=\phi_x(q)$. The new offsets satisfy

  <a id="equation-sharp-common-mass-for-ordered-jensen-measures-a-common-distribution-near-the-center-2"></a>

  $$
  T'_\pm=\phi_{x'}^{-1}\phi_x(q+T_\pm)
         =\omega(x,q)\frac{T_\pm}{1-d^2-\bar q T_\pm},
                        \qquad |\omega(x,q)|=1 .
  \tag{26.5.8}
  $$

   Indeed $\phi_{x'}^{-1}\phi_x$ maps $q$ to zero. Continue on this child.

All offsets have modulus at most $2\eta$ on $|t|\le\eta$. Up to that bound each step increases their moduli by a factor at most $(1-d^2-2d\eta)^{-1}$, whose $m$-th power tends to $e^{1/16}<2$. This proves the induction and holomorphy throughout the small disk. At most one child per level continues with both signs. There are at most $m+1$ constant-sign children receiving the biased phase, including the case in which no split child continues. Each replacement is a conditional Jensen step, so the final leaf law is a Jensen law at the required point. One may use the continuous plurisubharmonic truncations $\max(\log|f|,-A)$ and then decrease to the logarithm.

On the full space of reference phases the joint density for this construction is the product of the biased Poisson factors. For fixed phases it is

$$
\prod_e (1-|b_e(t)|^2)\,
           \left|\prod_e(1-\bar\xi_e b_e(t))^{-1}\right|^2 ,
             \qquad b_e=T_{\pm,e}/d .
$$

 The first factor is bounded below by $(1-4\eta^2/d^2)^{m+1}=1-o(1)$. The second is the squared modulus of a holomorphic function of $t$ taking value one at zero, so its circle mean at $\eta$ is at least one. This gives [(26.5.7)](#equation-sharp-common-mass-for-ordered-jensen-measures-a-common-distribution-near-the-center) by pushing forward. A pointwise lower estimate on each Poisson density before averaging would lose the leading constant.

<a id="part-sharp-common-mass-for-ordered-jensen-returning-to-the-prescribed-radius"></a>

#### (iv) Returning to the prescribed radius

In the annulus $\eta<|t|<1$, harmonic measure from $r$ on the inner circle has density relative to normalized angle

$$
\frac{\log r}{\log\eta}
       +2\sum_{n\ge1}\frac{r^{-n}-r^n}{\eta^{-n}-\eta^n}\cos(n\theta)
       \ \ge\ \frac{\log r}{\log\eta}-C_r\eta .
$$

 This follows by harmonic extension of the Fourier modes with zero values on the outer circle. Use this harmonic measure on both boundary components on the disk $t\mapsto t s^j$, then apply the laws of [Lemma 26.5.2(iii)](#part-sharp-common-mass-for-ordered-jensen-a-common-distribution-near-the-center) on the inner circle. The subharmonic maximum principle on the annulus and the conditional Jensen inequalities show the resulting law is Jensen at $a^j$. Finally move to the distinguished boundary as explained above. The common mass is at least

$$
(1-o(1))\big(\log r/\log\eta-C_r\eta\big)
                =\frac{\log(1/r)+o(1)}{\log\log k}.
$$

 This proves [(26.5.5)](#equation-sharp-common-mass-for-ordered-jensen-measures-statement). For instance the construction also works with $\eta=\lambda/m$ for a sufficiently small fixed $\lambda>0$ if one only needs a fixed positive fraction in [(26.5.7)](#equation-sharp-common-mass-for-ordered-jensen-measures-a-common-distribution-near-the-center).

The law in [Lemma 26.5.2(iii)](#part-sharp-common-mass-for-ordered-jensen-a-common-distribution-near-the-center) allows considerable sharing before the last annular step. A different use would keep track of partial information common to intervals of labels when the small circle is missed. The single common mass tends to zero, whereas a fixed-power lower estimate for unrestricted weights already follows from [Proposition 5.4.3](dual-tests-and-two-coordinate-trace-costs.md#proposition-a-power-loss-for-analytic-filters-of-fixed-delayed-masks). In particular [(26.5.5)](#equation-sharp-common-mass-for-ordered-jensen-measures-statement) does not evaluate the exponents of [Proposition 26.5.1](#proposition-scalar-alternation-and-the-ordered-weight-exponents) or settle the strict inequality for the parent.

<a id="proposition-entropy-duals-for-unrestricted-ordered-weights"></a>

### Proposition 26.5.3. Entropy duals for unrestricted ordered weights

[Lemma 26.5.2](#lemma-sharp-common-mass-for-ordered-jensen-measures) separates the common parts of three kinds of laws. Here we allow partial sharing on arbitrary subsets. This gives two exact limiting optimization problems and a finite-exponent dual that records the cost of complex phases.

<a id="part-entropy-duals-for-unrestricted-ordered-weights-entropy-bounds-and-end-limits"></a>

#### (i) Entropy bounds and end limits

Use $a^j=r s^j$ as in [Lemma 26.5.2](#lemma-sharp-common-mass-for-ordered-jensen-measures), $X=\mathbb T^{k-1}$, and extend $M_{k,p}$ of [Proposition 26.5.1](#proposition-scalar-alternation-and-the-ordered-weight-exponents) to **all** $p>0$, using the same expression also for $p<1$. Write

$$
C_{k,p}=p\log M_{k,p}
          =\inf_{h_j(a^j)=1}\log\sup_{x\in X}\sum_j|h_j(x)|^p .
$$

 One may take polynomials. Dilate a bounded holomorphic tuple to a smaller polydisk, approximate uniformly on the closure, then divide each entry by its value at its own vertex. For the boundary reduction use separate submean of the powers. Define $C_{k,\mathrm{zf}}$ by taking only functions zero-free on the open polydisk. It is independent of $p$ by holomorphic logarithms and real powers normalized at each vertex. Equivalently it equals the infimum of $\log\sup_X\sum_j e^{u_j}$ for $u_j=\Re P_j$ with holomorphic polynomials $P_j$ vanishing at $a^j$. Indeed one direction uses exponentials. For the other, dilate before taking logarithms and approximate the logarithms uniformly on the closure.

A label $J\in\{1,\ldots,k\}$ and observation $X_0\in X$ have any joint distribution. With $\pi_j(x)=\Pr(J=j\mid X_0=x)$, put

$$
H(J\mid X_0)=\mathbb E\, H(\pi(X_0)),\qquad
                   H(v)=-\sum_j v_j\log v_j .
$$

 Zero terms contribute zero. Write $H_{\rm rep},H_{\rm Jen}$ for the maximum conditional entropy over all priors and all conditional laws of $X_0$ given $J=j$ that represent evaluation, respectively are Jensen laws, at $a^j$. Unused labels impose no constraint. Then

<a id="equation-entropy-duals-for-unrestricted-ordered-weights-entropy-bounds-and-end-limits"></a>

$$
\boxed{\quad
 H_{\rm Jen}=\lim_{p\downarrow0}C_{k,p}
       \ \le\ C_{k,p}\ \le\ \lim_{p\to\infty} C_{k,p}
       = H_{\rm rep}=C_{k,\mathrm{zf}} .
 \quad}
\tag{26.5.9}
$$

 Here and in the two limits $k$ is fixed. In particular $H_{\rm rep}$ controls exactly the zero-free problem with arbitrary interactions in the logarithms.

For the minimax step take a convex cone of tuples of continuous real functions $u_j$ on $X$. In the representing case take the real parts above. In the Jensen case use the cone generated independently for each label by

$$
\max(\log|f|,-A),\qquad f(a^j)=1,\quad A>0
$$

 for holomorphic polynomials. Let $D$ be the infimum over the cone of $\max_X\log\sum e^{u_j}$. The pointwise entropy formula, by concavity of the logarithm with equality at the normalized exponentials, gives

$$
D=\inf_u\ \max_{(x,v)\in X\times\Delta_k}
                        \left(H(v)+\sum_j v_j u_j(x)\right)
$$

 with $\Delta_k$ the probability simplex. There is a probability $\rho$ on this compact product with $\int H(v)\,d\rho\ge D$ and $\int\sum v_j u_j\,d\rho\ge0$ for every tuple in the cone. To see this first impose any finite list of inequalities together with the entropy one. If infeasible, the compact convex set of attainable vectors is strictly separated from the orthant of required lower bounds by nonnegative coefficients. A zero coefficient on entropy is impossible since product Poisson laws for each label are feasible for the other constraints. Normalize that coefficient to one and combine the remaining terms into a single cone element, contradicting the definition of $D$. Compactness then handles all constraints.

Use the $x$-marginal and conditional probabilities $\mathbb E[v_j\mid x]$ to obtain a joint law. Its entropy is at least the integral of $H(v)$ by concavity. Its conditional laws given each used label satisfy the required tests, by both signs in the real-part case and monotone passage to the logarithm in the truncated case. Conversely any admissible joint law gives a lower bound on $D$ equal to its entropy, by integrating the pointwise formula. This proves the two identifications of $D$ with maxima.

In the Jensen case the same lower bound holds for $C_{k,p}$ by integrating the entropy formula with $u_j=p\log |h_j|$. Each used component is integrable with respect to its conditional law by Jensen and the normalization. To obtain the reverse limiting bound, take a finite cone tuple within any $\epsilon>0$ of $D$. Replace each coefficient $c$ of each generator by $p\lceil c/p\rceil$, a uniform perturbation tending to zero for this fixed tuple. In component $j$ take the product of the corresponding polynomials to the integer powers $\lceil c/p\rceil$. Its normalized logarithm multiplied by $p$ is bounded above by the modified tuple, even at zeros. This proves the first limit.

For the large-exponent limit we always have $C_{k,p}\le C_{k,\mathrm{zf}}\le\log k$. Given near optimizers with $\sup_X\sum|h_j|^p\le k+1$, replace each power by $e^{p\Re(h_j-1)}$. Uniformly for $0\le t\le (k+1)^{1/p}$,

$$
e^{p(t-1)}\le t^p+o_k(1)
                             \quad(p\to\infty).
$$

 Indeed for $t\le1-p^{-2/3}$ the exponential is negligible, and otherwise $p(t-1-\log t)=O_k(p^{-1/3})$. The replacement realizes a real-part tuple, giving the required lower limit. No estimate uniform in $k$ follows from this argument.

<a id="part-entropy-duals-for-unrestricted-ordered-weights-a-phase-cost-at-finite-exponent"></a>

#### (ii) A phase cost at finite exponent

For $1\le p<\infty$ let $q$ be its conjugate, allowing $\infty$. In addition to the joint law choose Borel phases $\xi_j(x)$ of modulus one, with

$$
\mathbb E[{\bf1}_{J=j}\xi_j(X_0)(f(X_0)-f(a^j))]=0
                 \qquad\text{for every holomorphic polynomial } f.
$$

 Put $t=\sum_j|\mathbb E[{\bf1}_{J=j}\xi_j(X_0)]|\le1$. Then

<a id="equation-entropy-duals-for-unrestricted-ordered-weights-a-phase-cost-at-finite-exponent"></a>

$$
C_{k,p}=\max_{t>0}\left\{-p\log\mathbb E
                           \|\pi(X_0)\|_q +p\log t\right\},
\tag{26.5.10}
$$

 where the maximum ranges over the above laws and phases with $t>0$. In particular for $p=1$ the first term is minus the logarithm of the optimal guessing probability. Only the weighted complex moments are imposed. Labels with zero total weighted mass may occur.

In fact take the distance in $C(X,\ell^p_k)$ of the constant all-ones tuple to the closed subspace generated by polynomial tuples vanishing at their respective vertices. This distance is $M_{k,p}$. Hahn–Banach and representation of continuous functionals by measures give the supremum, attained, of

$$
\frac{\sum_j|\nu_j(X)|}{\int\|(d\nu_j/d\lambda)_j\|_q\,d\lambda}
$$

 over nonzero complex measure tuples annihilating the respective vanishing ideals. Independent rotations give the sum of absolute values in the numerator. Here $\lambda$ dominates all variations. The denominator is the dual norm by pointwise duality and approximation of bounded measurable norming tuples by continuous tuples in the unit ball in first mean against the sum of variations (approximate and retract to the ball). Normalize the sum of variations to have mass one and take it as $\lambda$. Its summands define the joint law, with phases from polar decomposition. This proves [(26.5.10)](#equation-entropy-duals-for-unrestricted-ordered-weights-a-phase-cost-at-finite-exponent), including the converse by forming these same complex measures from any admissible law.

Positive representing laws with $\xi_j=1$ alone give a lower estimate in [(26.5.10)](#equation-entropy-duals-for-unrestricted-ordered-weights-a-phase-cost-at-finite-exponent). At $p=1$, an exact model of this kind has guessing probability at least $k^{-b-o(1)}$, where $b=1-(4/\pi)\arctan r$, by [Proposition 26.1.4](#proposition-exponential-weights-at-many-ordered-cuts). The entropy bound in [(26.5.9)](#equation-entropy-duals-for-unrestricted-ordered-weights-entropy-bounds-and-end-limits) involves a different optimization. Replacing the phase constraint by ordinary positive moments while retaining equality in [(26.5.10)](#equation-entropy-duals-for-unrestricted-ordered-weights-a-phase-cost-at-finite-exponent) is unjustified.

<a id="part-entropy-duals-for-unrestricted-ordered-weights-exponents-and-the-order-of-limits"></a>

#### (iii) Exponents and the order of limits

Let $B(p)=\lim_k C_{k,p}/\log k$ and define $B_{\rm Jen}, B_{\rm rep}$ similarly with the two entropy maxima. All three limits exist and equal the infima over $k\ge2$. Indeed the ordered product tree and ordered subsequence restriction of [Proposition 26.5.1(iii)](#part-scalar-alternation-and-the-ordered-weight-existence-and-relations-of-the-exponents) use only the sum of $p$-th powers in the norm computation and so apply at every $p>0$. Their inequalities for $C$ pass to the two fixed-$k$ limits, and the same padding argument applies. Thus

<a id="equation-entropy-duals-for-unrestricted-ordered-weights-exponents-and-the-order-of-limits"></a>

$$
B_{\rm Jen}=\lim_{p\downarrow0}B(p)=\inf_{p>0} B(p),\qquad
 B_{\rm Jen}\le B(p)\le B_{\rm rep}\le b.
\tag{26.5.11}
$$

 For the small-exponent limit first bound the upper limit by $H_{\rm Jen}(k)/\log k$ for each fixed $k$, then take the infimum. The upper bound by $b$ uses the zero-free exponential weights of [Proposition 26.1.4](#proposition-exponential-weights-at-many-ordered-cuts). In general these arguments do not exchange the two limits at infinity.

With $c$ a common mass in either class of [Lemma 26.5.2](#lemma-sharp-common-mass-for-ordered-jensen-measures), the uniform prior gives $H(J\mid X_0)\ge c\log k$ by exposing also whether the sample was drawn from the common part. In particular

$$
(1-r)/(1+r)\le B_{\rm rep}\le b.
$$

 The common Jensen mass alone supplies no positive lower bound in [(26.5.11)](#equation-entropy-duals-for-unrestricted-ordered-weights-exponents-and-the-order-of-limits) after dividing by $\log k$ and taking the limit. For fixed $p\ge1$, $B(p)=p\beta_p$ in the notation of [Proposition 26.5.1](#proposition-scalar-alternation-and-the-ordered-weight-exponents). A direct lower estimate for $B_{\rm Jen}$ would apply simultaneously to all finite exponents and would test whether the restriction to products in [Proposition 26.1.6](#proposition-sharp-exponents-for-products-and-hilbert-space-cuts) can be removed. Neither [(26.5.9)](#equation-entropy-duals-for-unrestricted-ordered-weights-entropy-bounds-and-end-limits) nor [(26.5.10)](#equation-entropy-duals-for-unrestricted-ordered-weights-a-phase-cost-at-finite-exponent) proves that restriction unnecessary. One possibility is to use the conditional sharing in [Lemma 26.5.2(iii)](#part-sharp-common-mass-for-ordered-jensen-a-common-distribution-near-the-center) recursively while keeping the entire distribution of the observed information, with the cost of revealing homogeneous subtrees included.

<a id="proposition-a-uniform-power-for-all-positive-ordered-exponents"></a>

### Proposition 26.5.4. A uniform power for all positive ordered exponents

We prove a lower estimate for every $p>0$ at once, including the logarithmic limit of [Proposition 26.5.3](#proposition-entropy-duals-for-unrestricted-ordered-weights). The method shares the observation on all but one subtree at each split. The number of children can be exponentially large in $1/r$ because of the small-offset transports in [Lemma 26.5.2(iii)](#part-sharp-common-mass-for-ordered-jensen-a-common-distribution-near-the-center).

<a id="part-a-uniform-power-for-all-positive-bound"></a>

#### (i) Bound

Write $B_{\rm Jen}(r)=\inf_{p>0}\lim_{k\to\infty}p\log_k M_{k,p}(r)$, as in [(26.5.11)](#equation-entropy-duals-for-unrestricted-ordered-weights-exponents-and-the-order-of-limits). Then

<a id="equation-a-uniform-power-for-all-positive-ordered-bound"></a>

$$
\boxed{
 \begin{aligned}
   &\inf_{p>0,\ k\ge2}p\log_k M_{k,p}(r)= B_{\rm Jen}(r)>0
                                      &&(0<r<1),\\
   &\limsup_{r\downarrow0}\frac{1-B_{\rm Jen}(r)}r
     \le \frac{2\sqrt{2\log(1/c)}}{A\log 2},\qquad
   c=\frac{\log((1+dR)/(d+R))}{\log(1/R)},\quad d=A+R<1 .
 \end{aligned}}
\tag{26.5.12}
$$

 The second estimate holds for every $R,A>0$ with this constraint. For example $R=0.03,\ A=0.83$ give a bound below $8.81$ (about $8.804$). The constant at $p=1$ in [Proposition 26.2.2](#proposition-retaining-many-children-in-the-ordered-interpolation-test) is much better. [Proposition 26.1.4](#proposition-exponential-weights-at-many-ordered-cuts) gives the opposite estimate with $4/\pi$ as a lower bound on the lower limit for $1-B_{\rm Jen}$ divided by $r$. This leaves the sharp coefficient open.

<a id="part-a-uniform-power-for-all-positive-a-scalar-supply-of-common-probability"></a>

#### (ii) A scalar supply of common probability

For every $|x|\le d$ there is a Jensen measure at $x$ containing mass $c$ of uniform angular measure $m_R$ on the circle of radius $R$. Explicitly, with $m$ normalized Haar on the unit circle, take

<a id="equation-a-uniform-power-for-all-positive-ordered-a-scalar-supply-of-common-probability"></a>

$$
c m_R+(P_x-c)m .
\tag{26.5.13}
$$

 Here $P_x$ is the unit-circle Poisson kernel. To check both assertions use the disk Green function $G(x,z)=\log|(1-\bar z x)/(x-z)|$. At $|z|=e^{-b}$, its minimum over $|x|\le d$ is

$$
g(b)=\log\frac{1+d e^{-b}}{d+e^{-b}} .
$$

 This follows by taking opposite arguments and the largest radius. The function is increasing concave on $b\ge0$, vanishes at zero and has $g'(0)=(1-d)/(1+d)$. Indeed $g'(b)=(1-d^2)/(1+d^2+2d\cosh b)$. Consequently $c\le\min P_x$ and

$$
G(x,z)\ge c\min(\log(1/R),b)
                              =c\int G(y,z)\,dm_R(y).
$$

 For a linear factor with root $z$ in the disk the Green inequality is precisely the Jensen inequality for [(26.5.13)](#equation-a-uniform-power-for-all-positive-ordered-a-scalar-supply-of-common-probability), by subtracting $\log|y-z|$ from its harmonic majorant. For roots outside the closed disk use harmonicity, and on its boundary use the integrable logarithmic singularity or the limit from outside. Factorization gives Jensen for all polynomials. The same formula shows that the mass $c$ is optimal if required uniformly for these centers with this particular common part.

<a id="part-a-uniform-power-for-all-positive-one-finite-split-at-very-large-arity"></a>

#### (iii) One finite split at very large arity

Fix $0<\epsilon<1$ and $u>0$, let $r\downarrow0$, set

$$
m_0=\lfloor u/r\rfloor,\qquad b=2^{m_0-1},\qquad n=2b-1.
$$

 There is a reference law $\lambda$ on $n$ centers of modulus at most $d$, and for every ordered step $s$ of $n$ signs, including the constant lists, a Jensen law $\lambda_s$ at $rs$ on the same set with

<a id="equation-a-uniform-power-for-all-positive-ordered-one-finite-split-at-very-large"></a>

$$
D(\lambda_s\Vert\lambda)
       \le \frac{2}{1-\epsilon}\frac{u^2}{A^2}+o(1).
\tag{26.5.14}
$$

 Here $D$ denotes relative entropy with natural logarithms. In addition there is a law $K_x$ on $n$ closed-disk centers that is Jensen at the constant list $x$, for every $|x|\le1$, and

<a id="equation-a-uniform-power-for-all-positive-ordered-one-finite-split-at-very-large-2"></a>

$$
K_x\ge c\lambda
                                  \qquad (|x|\le d).
\tag{26.5.15}
$$

Here are the construction and estimates. Choose a uniform phase and let $y$ be the corresponding point of modulus $R$. Generate centers $y+A z_i$, with the $z_i$ produced by the reference construction of [Lemma 26.5.2(iii)](#part-sharp-common-mass-for-ordered-jensen-a-common-distribution-near-the-center) on $2^{m_0}$ leaves with its last slot dropped. Use, at level $l=1,\ldots,m_0$, the radius

$$
d_l^2=\frac{1-\epsilon}{2m_0 w((l-1)/m_0)},\qquad
                              w(v)=1-(1-\epsilon)v .
$$

 This defines $\lambda$. At a step pad by the last sign, first add $y$ to all the prescribed coordinates (a scalar Jensen disk), then use the same scaled construction with the step rule of [Lemma 26.5.2](#lemma-sharp-common-mass-for-ordered-jensen-measures) at the fixed offset $t=r/A$. This gives $\lambda_s$. For $K_x$ with $|x|\le d$ start with [(26.5.13)](#equation-a-uniform-power-for-all-positive-ordered-a-scalar-supply-of-common-probability) on the common scalar. On its $m_R$ part generate the reference centers about this scalar with the indicated scale $A$. On its unit-circle part keep the constant list. For $|x|>d$ keep the constant list $x$. The reference tree is a finite succession of Jensen disks at its starting center, proving [(26.5.15)](#equation-a-uniform-power-for-all-positive-ordered-one-finite-split-at-very-large-2).

For clarity, at an uncompleted child containing both signs, multiply a fresh Haar phase by $d_l$ to get $q$. The normalized center $\zeta$ changes to $\phi_\zeta(q)$ where $\phi_\zeta(v)=(\zeta+v)/(1+\bar\zeta v)$. The desired coordinates $\phi_\zeta(T)$ change to $\phi_\zeta(q+T)$, so their offsets at the new center have modulus at most

$$
|T|/(1-d_l^2-d_l|T|).
$$

 At a child with a constant sign use the Poisson tilt of its phase with parameter $T/d_l$; subsequent descendants use the reference rule. Before level $l$, uniformly in phases and sign,

<a id="equation-a-uniform-power-for-all-positive-ordered-one-finite-split-at-very-large-3"></a>

$$
|T|\le (1+o(1))\,\frac{r/A}{\sqrt{w((l-1)/m_0)}} .
\tag{26.5.16}
$$

 Indeed $\sum_{i<l}d_i^2=-\tfrac12\log w((l-1)/m_0)+O_\epsilon(1/m_0)$, by a Riemann sum. Up to a temporary bound $2r/(A\sqrt\epsilon)$, the sum of the errors $O(d_i^4+d_i |T|)$ in the logarithmic growth is $o(1)$, as $m_0=O(1/r)$. This improves the temporary bound at each prefix. All disk conditions hold for small $r$.

Thus every biased edge has

$$
|T/d_l|^2\le (1+o(1))
                      \frac{2m_0 r^2}{(1-\epsilon)A^2}.
$$

 Its conditional relative entropy against Haar is $-\log(1-|T/d_l|^2)$, by integrating the logarithm of its Poisson density against that same density. At most $m_0+1$ edges are biased, since only one child at each depth can still contain both signs. The chain rule for densities and discarding hidden variables now give [(26.5.14)](#equation-a-uniform-power-for-all-positive-ordered-one-finite-split-at-very-large). Explicitly the joint log density is a sum of conditional log densities, and averaging the density over unobserved variables decreases its entropy integral by convexity of $t\log t$. This calculation uses a fixed real offset. Taking a pointwise bound on the product of phase densities gives a much larger cost.

<a id="part-a-uniform-power-for-all-positive-iterate-with-one-exceptional-branch"></a>

#### (iv) Iterate with one exceptional branch

For fixed small $r$ use $k=b^L$ ordered labels. The $k-1$ coordinates are the cuts between consecutive labels. At a node of the ordered $b$-ary tree list the $b$ child blocks and the $b-1$ intervening cuts in alternating order. These are the $n$ slots of [Proposition 26.5.4(iii)](#part-a-uniform-power-for-all-positive-one-finite-split-at-very-large-arity). The child slots are hidden scalar centers, and the cut slots are returned coordinates. Empty interiors at the last depth need no observation.

For a comparison probability start the tree at center zero. At a node of center $x$ draw all its slots by $K_x$, then continue conditionally independently on all children. In a tree started at any center $x$ this procedure gives a Jensen law for the constant list $x$ on the returned coordinates. Indeed, first repeat each child center on all its interior coordinates and then apply the assertion recursively with the other coordinates fixed. Testing a polynomial after such repetition still gives a polynomial.

For a prescribed label $j$, change the rule only along its ancestor path. At each of those nodes use $\lambda_s$ with the ordered signs determined by $j$ on the cut slots and on the child blocks **other than** the one containing $j$. Choose either sign at that remaining slot consistent with the order. Its sampled center is carried for comparison, but its actual descendants use the new rule at their root regardless of this center. In particular, for fixed $j$ the subtree containing $j$ is independent of the draw at this split. Consequently the law of the returned coordinates is Jensen at $a^j$. Apply the step law with the entire interior of the exceptional child held at its prescribed point and no dependence on the exceptional slot. Then apply the constant laws on other children and the step law recursively on the exceptional child. This verifies the Jensen inequality by conditional application at each node. It is essential that an unobserved center at a continuing step is never used as the prescribed constant input to that step.

Each path center lies in $|x|\le d$. From [(26.5.14)](#equation-a-uniform-power-for-all-positive-ordered-one-finite-split-at-very-large) and [(26.5.15)](#equation-a-uniform-power-for-all-positive-ordered-one-finite-split-at-very-large-2) the relative entropy against the comparison tree is at most

$$
L\left(\log(1/c)+\frac{2u^2}{(1-\epsilon)A^2}+o(1)\right)
                       =:L D_r ,
$$

 with error inside the parentheses independent of $L$. At every other node the conditional law agrees exactly. Move the returned coordinates to the torus by independent Poisson kernels, preserving boundary points, for both laws. This retains Jensen and cannot increase the relative entropy by the same conditional averaging inequality.

With uniform label $J$ and final observation $X_0$, the average relative entropy against any comparison law is the mutual information plus the relative entropy of the observation marginal against that comparison law, by factoring densities. Therefore

$$
H(J\mid X_0)\ge L\log b-L D_r .
$$

 Use [(26.5.9)](#equation-entropy-duals-for-unrestricted-ordered-weights-entropy-bounds-and-end-limits)–[(26.5.11)](#equation-entropy-duals-for-unrestricted-ordered-weights-exponents-and-the-order-of-limits) and let $L\to\infty$ with this fixed arity. This gives $B_{\rm Jen}(r)\ge1-D_r/\log b$. Next send $r\downarrow0$, then $\epsilon\downarrow0$, obtaining the upper coefficient

$$
\frac{\log(1/c)+2u^2/A^2}{u\log 2}.
$$

 Minimizing in $u>0$ gives the second line of [(26.5.12)](#equation-a-uniform-power-for-all-positive-ordered-bound).

<a id="part-a-uniform-power-for-all-positive-all-radii"></a>

#### (v) All radii

For any fixed $p>0$, the diagonal quantity $A_{k,p}$ of [Proposition 26.5.1](#proposition-scalar-alternation-and-the-ordered-weight-exponents) has $\log A_{k,p}$ convex in $\log r$. Apply three circles in the common scalar variable to $(h_j(vs^j))_j$ for each system of unit cost, using subharmonicity of the logarithm of the sum of the $p$-th powers. This subharmonicity follows from the entropy formula as a maximum of weighted sums of logarithms plus constants, or from the submean inequality and convexity. Take the supremum and use rotation of the input. For $p<1$ the sorting argument of [Proposition 26.5.1(iii)](#part-scalar-alternation-and-the-ordered-weight-existence-and-relations-of-the-exponents) is unchanged: the $j$-th largest diagonal modulus is at most $1/M_{j,p}$, and the lower bound is $k^{1/p}/M_{k,p}$. Hence $\lim_k p\log_k A_{k,p}=1-B(p)$. In particular $B(p)$ is concave in $\log r$, and so is the infimum $B_{\rm Jen}(r)$. By nonnegativity and the small-radius estimate, for any sufficiently small $r_0$ and $r_0\le r<1$,

$$
B_{\rm Jen}(r)\ge B_{\rm Jen}(r_0)
                                      \frac{\log r}{\log r_0}>0 .
$$

 The equality of infima in [(26.5.12)](#equation-a-uniform-power-for-all-positive-ordered-bound) is [(26.5.11)](#equation-entropy-duals-for-unrestricted-ordered-weights-exponents-and-the-order-of-limits) together with the ordered padding argument. The fixed positive lower estimate for the logarithmic optimization therefore survives, even though the Jensen common mass of [Lemma 26.5.2](#lemma-sharp-common-mass-for-ordered-jensen-measures) tends to zero.

A remaining cost is $\log(1/c)$ at every large split. This proof discards all information about the actual continuing center except its upper bound in modulus. One could adapt subsequent phase distributions to that center or change the order in which off-path blocks receive their signs. This is still a lower estimate on independent-input analytic weights. It cannot exclude improved lifts using constraints specific to the parent row.

<a id="proposition-confined-gaussian-trees-for-the-ordered-exponents"></a>

### Proposition 26.5.5. Confined Gaussian trees for the ordered exponents

We improve the simultaneous lower estimate of [Proposition 26.5.4](#proposition-a-uniform-power-for-all-positive-ordered-exponents) and also the first-order constants for $p=1,2$ of [Proposition 26.2.2](#proposition-retaining-many-children-in-the-ordered-interpolation-test) and [Proposition 26.5.1](#proposition-scalar-alternation-and-the-ordered-weight-exponents). The shift and the cost of keeping a continuing center inside the disk are paid on the same path. Conditioning on survival need not be a Jensen operation at each successive split. The **whole collection of deviations along the path** will be invariant under one common rotation.

<a id="part-confined-gaussian-trees-for-the-ordered-result"></a>

#### (i) Result

Use the ordered vertices $a^j=r s^j$, $s^j_c=\operatorname{sgn}(j-c-1/2)$ for $1\le c<k$, of [Proposition 26.5.1](#proposition-scalar-alternation-and-the-ordered-weight-exponents)–[Proposition 26.5.4](#proposition-a-uniform-power-for-all-positive-ordered-exponents). Let $\xi$ denote the first positive zero of

$$
J_0(x)=\frac1{2\pi}\int_0^{2\pi}e^{ix\cos v}\,dv
                 =\sum_{h\ge0}\frac{(-x^2/4)^h}{(h!)^2}.
$$

 Then with natural logarithms and the notation of [(26.5.11)](#equation-entropy-duals-for-unrestricted-ordered-weights-exponents-and-the-order-of-limits),

<a id="equation-confined-gaussian-trees-for-the-ordered-exponents-result"></a>

$$
\boxed{\quad
  \limsup_{r\downarrow0}\frac{1-B_{\rm Jen}(r)}{r}
            \le \frac{2\xi}{\pi}<1.532 .\quad}
\tag{26.5.17}
$$

 In particular this bounds $(1-p\beta_p(r))/r$ in the same limit for **all** $p>0$, with the extension in [Proposition 26.5.3](#proposition-entropy-duals-for-unrestricted-ordered-weights)–[Proposition 26.5.4](#proposition-a-uniform-power-for-all-positive-ordered-exponents), even for $p$ varying with $r$. The opposite first-order bound $4/\pi$ follows from [Proposition 26.1.4](#proposition-exponential-weights-at-many-ordered-cuts). To verify the displayed numerical slack, the sum through $h=6$ at $x=481/200$ is less than $-9/10^5$ by rational arithmetic and bounds the full sum above. The first root is simple since $J_0''+x^{-1}J_0'+J_0=0$ for $x>0$ by the series and uniqueness holds away from zero.

<a id="part-confined-gaussian-trees-for-the-ordered-a-gaussian-for-one-split"></a>

#### (ii) A Gaussian for one split

Use a fixed $b$-ary tree, $b\ge2$, putting $n=2b-1$ slots at each node. Odd slots are child centers, even slots are the intervening cuts. At odd slot $q$ write $v^q_c=\operatorname{sgn}(q-c)$, $1\le c\le n$, with zero at $q$. There is a positive definite covariance matrix $C$, diagonal entries one, with

<a id="equation-confined-gaussian-trees-for-the-ordered-exponents-a-gaussian-for-one-split"></a>

$$
(v^q)^*C^{-1}v^q\le D_n^2,\qquad
                        D_n=\frac2\pi\log n+O(1).
\tag{26.5.18}
$$

 Indeed periodize the function $f(l)=\operatorname{sgn}l$ on $-n<l<n$ with $f(n)=0$, period $2n$. Its Fourier coefficients for the positive exponential convention are zero at even frequencies and $-i\cot(\pi l/(2n))/n$ at odd ones, by summing the geometric series. Their absolute sum $D_n$ has the stated asymptotic by symmetry and $\cot u=1/u+O(u)$ for $0<u\le\pi/2$. With $e_l(c)=\exp(-i\pi lc/n)$, take

$$
C=D_n^{-1}\sum_l|\widehat f(l)|e_l e_l^* .
$$

 Since $n$ is odd, the coefficient at $l=n$ vanishes. To address this degeneracy, replace $C$ by $(1-\varepsilon)C+\varepsilon I$, $0<\varepsilon<1$, and use $D_n/\sqrt{1-\varepsilon}$ on the right before squaring. Indeed $v^q=\sum_l \widehat f(l)e^{i\pi lq/n} e_l$, so $|u^*v^q|^2\le D_n^2 u^*Cu$ before the replacement by Cauchy–Schwarz. In [(26.5.18)](#equation-confined-gaussian-trees-for-the-ordered-exponents-a-gaussian-for-one-split) take for instance $\varepsilon=1/(1+\log n)$ and include this bounded additive change in $D_n$ from here on.

Let $Z$ be a centered circular complex Gaussian with density proportional to $\exp(-Z^*C^{-1}Z/t)$ on $\mathbb C^n$. Each coordinate has squared modulus of mean $t$. Fix $0<R<1$ and choose $d>0$ small enough that $R+2d<1$ and $J_0(\xi u/R)\le0$ on $[R,R+d]$. Write $E_d=\{\max_c |Z_c|\le d\}$. Under the Gaussian conditioned on $E_d$, a specified coordinate still has a rotationally invariant law, and

<a id="equation-confined-gaussian-trees-for-the-ordered-exponents-a-gaussian-for-one-split-2"></a>

$$
m_q=\mathbb E[J_0(\xi |Z_q|/R)\mid E_d]
           =e^{-\xi^2t/(4R^2)}+O_n(e^{-d^2/t})
\tag{26.5.19}
$$

 by the Gaussian characteristic function, $|J_0|\le1$, and the union bound.

For any fixed sequence of slots $q_l$, take independent copies $Z^l$ under this truncation and form $Y_l=\sum_{h\le l}Z^h_{q_h}$. For small $t$,

<a id="equation-confined-gaussian-trees-for-the-ordered-exponents-a-gaussian-for-one-split-3"></a>

$$
\Pr(|Y_l|\le R\text{ for }1\le l\le L)
                          \ge\prod_{l=1}^L m_{q_l} .
\tag{26.5.20}
$$

 Indeed on $|y|\le R$ the function $g(y)=J_0(\xi |y|/R)$ lies between 0 and 1. The expectation of $g(y+Z_q)$ without killing, under the truncated law, is $m_q g(y)$ by rotation and the plane-wave integral. Killing the steps leaving the disk can only increase this expectation by the choice of $d$. Iterate the positive transition operators starting from $g\le1$, using $g(0)=1$. This avoids a prefactor depending on the depth or a continuous-time approximation.

<a id="part-confined-gaussian-trees-for-the-ordered-assembly-and-information-cost"></a>

#### (iii) Assembly and information cost

Take $k=b^L$ leaves in their tree order. The $k-1$ cuts are exactly the even slots of all internal nodes. Start a reference tree at center zero. At each node of center $y$ with $|y|\le R$, fill all slots by $y+Z_c$ with a fresh Gaussian conditioned on $E_{2d}$. For $|y|>R$ set all slots equal to $y$. Continue at the odd slots. The reference process started from any center in the disk is Jensen for the constant configuration there. This follows by simultaneous rotation of each vector of increments, the one-variable logarithmic submean, and then conditional iteration on all descendants with the other variables fixed.

For one prescribed leaf $j$, let $q_l$ be the child slots on its path. Take the independent vectors in [(26.5.20)](#equation-confined-gaussian-trees-for-the-ordered-exponents-a-gaussian-for-one-split-3), now conditioned jointly on the survival event there. At the $l$-th path node fill the slots by

<a id="equation-confined-gaussian-trees-for-the-ordered-exponents-assembly-and-information-cost"></a>

$$
Y_{l-1}+Z^l_c+r v^{q_l}_c,\qquad Y_0=0 .
\tag{26.5.21}
$$

 The continuing center is exactly $Y_l$. Off the path apply the reference rules independently given these slots. Take $r<d$. Every slot is in the disk, and all path increments are inside the support used for comparison.

This is a Jensen law at the prescribed ordered vertex. For verification, first keep all cuts within off-path subtrees equal to the corresponding path slot. The signs in [(26.5.21)](#equation-confined-gaussian-trees-for-the-ordered-exponents-assembly-and-information-cost) on every returned cut, including repetitions from these constant subtrees, are precisely $s^j$. The joint deviations from $a^j$ are invariant under one common rotation of all $Z^l$, since both truncation and survival are invariant. Applying the submean inequality to the full affine disk obtained by this rotation proves Jensen for the repeated configuration. The disk stays in the polydisk by the bounds $R+d+r<1$ and $r<1$. Now use the conditional Jensen property off the path. As in [Proposition 26.5.4](#proposition-a-uniform-power-for-all-positive-ordered-exponents), one can pass to the distinguished torus by independent Poisson kernels with the same rule in the reference experiment.

Compute relative entropy against the reference on the full collection of slots before discarding hidden centers. All off-path factors agree conditionally. Along the path the density is that of independent translated truncated Gaussians, restricted to survival and divided by its probability. The reference factors there use $E_{2d}$. Thus the log density ratio integrated against the prescribed law is at most

<a id="equation-confined-gaussian-trees-for-the-ordered-exponents-assembly-and-information-cost-2"></a>

$$
\begin{aligned}
  -\log\Pr(\text{survival})+L\log\frac{\Pr(E_{2d})}{\Pr(E_d)}
        +\sum_{l=1}^L\frac{r^2}{t}(v^{q_l})^*C^{-1}v^{q_l}
     \le L\left(\frac{\xi^2t}{4R^2}+\frac{D_n^2 r^2}{t}
                                +O_n(e^{-d^2/t})\right).
  \end{aligned}
\tag{26.5.22}
$$

 In fact each cross term from the Gaussian exponents has zero mean by the common rotation even after conditioning. The ratio uses the same realized starting center at each step, and these centers are all in the reference region $|y|\le R$. The bound is uniform in $L$. Discarding hidden slots and applying the common Poisson kernels cannot increase the entropy, by conditional Jensen for the density ratio.

Use the uniform prior on $j$. As in [Proposition 26.5.4(iv)](#part-a-uniform-power-for-all-positive-iterate-with-one-exceptional-branch) the mutual information is at most the averaged cost against this single reference. Therefore [(26.5.9)](#equation-entropy-duals-for-unrestricted-ordered-weights-entropy-bounds-and-end-limits) and [(26.5.11)](#equation-entropy-duals-for-unrestricted-ordered-weights-exponents-and-the-order-of-limits) give

$$
1-B_{\rm Jen}(r)
        \le \frac{1}{\log b}
                 \left(\frac{\xi^2 t}{4R^2}
                      +\frac{D_n^2 r^2}{t}+O_n(e^{-d^2/t})\right).
$$

 Here one sends $L\to\infty$ at fixed $r,t,b,R,d$. Set $t=2R D_n r/\xi$, send $r\downarrow0$, then $b\to\infty$ and $R\uparrow1$, to prove [(26.5.17)](#equation-confined-gaussian-trees-for-the-ordered-exponents-result).

This establishes a restriction on independent inputs only. It does not give an upper estimate for the division cost, or a lower estimate for that cost for actual analytic masks of a common parent. A remaining issue for the first-order coefficient is whether one can replace joint circular symmetry by another way of preserving all analytic tests during confinement.

<a id="proposition-sharp-first-variation-of-all-ordered-weight-exponents"></a>

### Proposition 26.5.6. Sharp first variation of all ordered weight exponents

This refines the confined path of [Proposition 26.5.5](#proposition-confined-gaussian-trees-for-the-ordered-exponents). A skew part of the covariance lets the cost of the shift toward the vertex interact with that of the drift toward the center. The resulting observation is no longer obtained by one circular displacement. The constant term after a common rotation is itself an iterated Jensen construction.

<a id="part-sharp-first-variation-of-all-ordered-statement-and-scope"></a>

#### (i) Statement and scope

Use [Proposition 26.5.1](#proposition-scalar-alternation-and-the-ordered-weight-exponents), [Proposition 26.5.3](#proposition-entropy-duals-for-unrestricted-ordered-weights) and [Proposition 26.5.4](#proposition-a-uniform-power-for-all-positive-ordered-exponents). For $k$ ordered labels, centers $a^j_c=r\operatorname{sgn}(j-c-1/2)$, and $p>0$, $M_{k,p}(r)$ is the least uniform $\ell^p$ cost of holomorphic weights with $h_j(a^j)=1$. Set $B(p,r)=\lim_k p\log_k M_{k,p}(r)$. Also use $B_{\rm Jen}(r), B_{\rm rep}(r)$, the limiting maximal entropies divided by $\log k$ in [(26.5.9)](#equation-entropy-duals-for-unrestricted-ordered-weights-entropy-bounds-and-end-limits)–[(26.5.11)](#equation-entropy-duals-for-unrestricted-ordered-weights-exponents-and-the-order-of-limits). Then

<a id="equation-sharp-first-variation-of-all-ordered-weight-statement-and-scope"></a>

$$
\boxed{\quad
 \lim_{r\downarrow0}\frac{1-B_{\rm Jen}(r)}r
   =\lim_{r\downarrow0}\frac{1-B_{\rm rep}(r)}r
   =\frac4\pi,\qquad
   B(p,r)=1-\frac4\pi r+o(r)\quad\text{uniformly in }p>0 .
 \quad}
\tag{26.5.23}
$$

 In fact [Proposition 26.1.4](#proposition-exponential-weights-at-many-ordered-cuts) and [Proposition 26.5.3](#proposition-entropy-duals-for-unrestricted-ordered-weights) give

$$
B_{\rm Jen}(r)\le B(p,r)\le B_{\rm rep}(r)
                   \le1-\frac4\pi\arctan r .
$$

 Thus it suffices to construct Jensen laws at the vertices, for $k=b^L$, with mutual information at most $(4/\pi+o(1))r\log k$ in the indicated limits. This result concerns independent inputs. It determines the first-order term missing from [Proposition 26.2.2](#proposition-retaining-many-children-in-the-ordered-interpolation-test) and [Proposition 26.5.1](#proposition-scalar-alternation-and-the-ordered-weight-exponents). No exact formula for fixed $r$ or lower bound on division costs of actual parents follows from this assertion.

<a id="part-sharp-first-variation-of-all-ordered-skew-covariance-at-a-split"></a>

#### (ii) Skew covariance at a split

Fix $b\ge2$ and $n=2b-1$. Use the tree of [Proposition 26.5.5](#proposition-confined-gaussian-trees-for-the-ordered-exponents), with odd slots for the $b$ child centers and even slots for the intervening cuts. There are real matrices $C=C^T>0$ with diagonal one and $A=-A^T$ such that

<a id="equation-sharp-first-variation-of-all-ordered-weight-skew-covariance-at-a-split"></a>

$$
A_{cq}=\operatorname{sgn}(q-c)/D,\qquad
    \|C^{-1/2} A C^{-1/2}\|\le1,\qquad
    D=\frac2\pi\log n+O(1).
\tag{26.5.24}
$$

 Indeed with the period $2n$ Fourier coefficients and vectors $e_l$ in [Proposition 26.5.5(ii)](#part-confined-gaussian-trees-for-the-ordered-a-gaussian-for-one-split) form $C_0=\sum_l|\widehat f(l)|e_l e_l^*/D_0$, $D_0=\sum_l|\widehat f(l)|$. The unnormalized sign matrix has the same expression with coefficients $\widehat f(l)$ and no denominator. The coefficients are imaginary and conjugate across opposite frequencies, and $C_0$ is real. By the triangle inequality on quadratic forms, that matrix multiplied by $i$ lies between $-D_0 C_0$ and $D_0 C_0$. Take $C=(1-\varepsilon)C_0+\varepsilon I$, $D=D_0/(1-\varepsilon)$ with $\varepsilon=1/(1+\log n)$.

At a complex center $y$, $|y|<1$, set $s=|y|^2,\ v=1-s$ and

$$
\theta=\frac{2\Im y}{1+s},\qquad K=C+i\theta A .
$$

 Then $|\theta|<1,\ K>0$, with diagonal one. At any prescribed child slot $q$ put $a=A e_q,\ c=C e_q$, where now $e_q$ is the standard basis vector, and

$$
m=-2 y c+(1-y^2)a .
$$

 We will use

<a id="equation-sharp-first-variation-of-all-ordered-weight-skew-covariance-at-a-split-2"></a>

$$
m_q=-2y,\qquad m^*K^{-1}m\le(1+s)^2.
\tag{26.5.25}
$$

 To prove this, let $B=K e_q=c+i\theta a$. The decomposition

$$
m=-2y B+\frac{1-s}{1+s}(1+y^2)a
$$

 is orthogonal for $K^{-1}$ since $a_q=0$, and $B^*K^{-1}B=1$. For real $a$, set $T=i C^{-1/2} A C^{-1/2}$. Averaging the inverse with its complex conjugate gives

$$
a^*K^{-1}a=(C^{-1/2}a)^*(I-\theta^2 T^2)^{-1} C^{-1/2}a
                        \le (1-\theta^2)^{-1}.
$$

 Here $\|C^{-1/2}a\|\le\|C^{1/2}e_q\|=1$. Since $1-\theta^2=|1+y^2|^2/(1+s)^2$, the squared cost is at most $4s+(1-s)^2=(1+s)^2$.

<a id="part-sharp-first-variation-of-all-ordered-the-continuing-center"></a>

#### (iii) The continuing center

The following elementary discrete estimates will be used uniformly in the path length. Take a small $h>0$, $J=\log(1/h)$, and let $U$ be the first coordinate of a standard circular complex Gaussian vector in $\mathbb C^n$ with density proportional to $e^{-\|x\|^2}$, conditioned on $\|x\|\le J$. It is circular, with $\mathbb E|U|^2=1+o(h^2)$, $\mathbb E|U|^4=O(1)$, for fixed $n$, directly by radial integration. Choose a sufficiently small fixed $\eta>0$, and put

<a id="equation-sharp-first-variation-of-all-ordered-weight-the-continuing-center"></a>

$$
W=\min\left(1-s^2,\frac{\eta^2 v^2}{h J^2}\right),\qquad
       y'=(1-2h)y+\sqrt{hW}\,U .
\tag{26.5.26}
$$

 Start at zero and iterate with fresh independent variables. Then for small $h$, every reached gap $v=1-|y|^2$ is at least $h$. Moreover for every length $L$, writing $s_l,v_l,W_l$ at the start of step $l$,

<a id="equation-sharp-first-variation-of-all-ordered-weight-the-continuing-center-2"></a>

$$
\frac1L\sum_{l=1}^L\mathbb E\frac{(1+s_l)^2}{W_l}
                            \le 2+o(1) \qquad(h\downarrow0).
\tag{26.5.27}
$$

 The error can depend on $n$ and is independent of $L$.

Here are details controlling the thin region at the boundary. Write $\lambda=1-2h,\ d=1-\lambda^2 s=v+4h(1-h)s$, and $v'=d-X$, where

$$
X=2\lambda\sqrt{hW}\Re(\bar y U)+hW |U|^2 .
$$

 Then $|X|\le3\eta v$, so $v'\ge(1-3\eta)v+4h(1-h)s\ge h$ for small $h$. Conditionally on $y$, writing $m_j=\mathbb E|U|^j$,

$$
\mathbb E X=hW m_2,\qquad
          \mathbb E X^2=2\lambda^2 s hW m_2+h^2 W^2 m_4 .
$$

 For $\alpha=1/2$, Taylor's formula for $(1-x)^{-\alpha}$ on $|x|\le3\eta$ and convexity for the change from $v$ to $d$ give

$$
\mathbb E[(v')^{-\alpha}]-v^{-\alpha}
 \le \alpha h d^{-1-\alpha}
 \left[-4(1-h)s +W m_2+
   (1+\alpha)(1+O(\eta))
       \left(\lambda^2 s W m_2/d +h W^2 m_4/(2d)\right)\right].
$$

 Since $W\le v(1+s)$ and $d\ge v$, the bracket is strictly negative by a fixed amount for $s$ sufficiently close to one, with $\eta$ and then $h$ sufficiently small. Its limiting upper bound there as the small parameters vanish is $-4+2(1+\alpha)=-1$. Also $d\le5v$ on all reached states. Away from that region the full right side is bounded by $C h$. Telescope, using $v_1=1$ and the final inverse moment at least one, to obtain

<a id="equation-sharp-first-variation-of-all-ordered-weight-the-continuing-center-3"></a>

$$
\frac1L\sum_l\mathbb E v_l^{-1-\alpha}\le C .
\tag{26.5.28}
$$

Use next $f(v)=-\log v$. On $v\ge\sqrt h$ the cap is inactive and

$$
\frac{\mathbb E f(v')-f(v)}h
          =\frac{1-3s}{v}+\frac{o(1)}{v}
          =2-\frac{(1+s)^2}{W}+\frac{o(1)}v .
$$

 Indeed expand $-\log(d/v)-\log(1-X/d)$. The three terms to order $h$ are $-4s/v,\ W/v,\ sW/v^2$ after division by $h$, and $W=v(1+s)$. The error bound is uniform there since $h/v\le\sqrt h$, $|X|/d\le C J h^{1/4}$, and $\mathbb E X^2/d^2=O(h/v)$. On the remaining states convexity gives $\mathbb E f(v')-f(v)\ge-\log(d/v)\ge-4h/v$. Also $(1+s)^2/W\le C_\eta J^2/v$ since $v\ge h$. By [(26.5.28)](#equation-sharp-first-variation-of-all-ordered-weight-the-continuing-center-3) the averaged contribution of $J^2/v$ on $v<\sqrt h$ is $O(J^2 h^{\alpha/2})=o(1)$. For the upper estimate on the exceptional increments, Taylor's formula on $|X|/d\le3\eta$ gives

$$
\mathbb E f(v')-f(v)
       \le \mathbb E X/d+C\mathbb E X^2/d^2 \le C h/v .
$$

 Thus after averaging the equality with an $o(1)$ error holds over all states. The telescoped left side is nonnegative since $f(1)=0$ and $f\ge0$, proving [(26.5.27)](#equation-sharp-first-variation-of-all-ordered-weight-the-continuing-center-2).

<a id="part-sharp-first-variation-of-all-ordered-reference-and-active-rules"></a>

#### (iv) Reference and active rules

Fix $0<R<1$, and use **normalized** centers $y$, with physical values $R y$. Set $h=rD/R$ for small $r>0$. At each reference node with $|y|<1$ let the vector of its $n$ normalized slots be

$$
y{\bf1}+\sqrt{hW}\,K^{1/2} Z ,
$$

 where $Z$ is a fresh standard circular Gaussian vector conditioned on $\|Z\|\le J^2$. If $|y|\ge1$, repeat $y$. The row norms of $K^{1/2}$ are one, so all physical centers remain in the disk for small $h$, since $R(1+\sqrt h J^2)<1$. The rule depends only on the current center, and at a constant initial center it gives a Jensen law for the constant configuration by conditional circular symmetry as in [Proposition 26.5.5](#proposition-confined-gaussian-trees-for-the-ordered-exponents).

For a fixed leaf, replace the rule along its path by

<a id="equation-sharp-first-variation-of-all-ordered-weight-reference-and-active-rules"></a>

$$
y{\bf1}+h m+\sqrt{hW}\,L_q Z_0 ,
\tag{26.5.29}
$$

 where $Z_0$ uses truncation $\|Z_0\|\le J$ and $L_q L_q^*=K$, with first column $B=K e_q$, and $q$-th row $(1,0,\ldots,0)$. Such a factor is $K^{1/2}$ times a unitary with first column $K^{1/2}e_q$, which has length one. The remaining columns can be completed measurably by orthogonalization. The continuing center is exactly [(26.5.26)](#equation-sharp-first-variation-of-all-ordered-weight-the-continuing-center) with $U=(Z_0)_1$. Take all $Z_0$'s along this path independent. The small deterministic shift is bounded by $2h$ per slot by [(26.5.25)](#equation-sharp-first-variation-of-all-ordered-weight-skew-covariance-at-a-split-2) and the diagonal of $K$. All physical centers are in the disk. The comparison and prescribed laws both start at zero and use the identical conditional reference law off the prescribed path.

<a id="part-sharp-first-variation-of-all-ordered-jensen-verification"></a>

#### (v) Jensen verification

As in [Proposition 26.5.5](#proposition-confined-gaussian-trees-for-the-ordered-exponents), first repeat each off-path slot over all cuts in its subtree. We give the Jensen argument for these path slots, omitting the continuing slots from the returned vector. Conditional on the entire sequence of first coordinates $U_l$, the residual components of the $Z_0$'s are independent circular vectors. They do not affect the continuing path. The conditional logarithmic submean therefore permits dropping them, leaving $L_q Z_0$ replaced by $B U_l$ in [(26.5.29)](#equation-sharp-first-variation-of-all-ordered-weight-reference-and-active-rules).

Rotate **all** $U_l$ by the same unimodular $\zeta$. Then all $y_l$ rotate by $\zeta$, with $s_l,W_l$ unchanged. At a given split, writing $y,U$ for the unrotated values, the remaining normalized slots after this rotation are

$$
\zeta y{\bf1}
   +h[-2\zeta y c+(1-\zeta^2 y^2)a]
   +\sqrt{hW}
        \left[\zeta c U+\frac{\zeta^2 y-\bar y}{1+s}a U\right].
$$

 This is a holomorphic polynomial in $\zeta$, using $i\theta=(y-\bar y)/(1+s)$ before rotation. Invariance of the joint law of the $U_l$'s and the submean permit replacing the full vector by its constant terms,

<a id="equation-sharp-first-variation-of-all-ordered-weight-jensen-verification"></a>

$$
h a-\frac{\sqrt{hW}}{1+s}\bar y\,a U .
\tag{26.5.30}
$$

 In [(26.5.30)](#equation-sharp-first-variation-of-all-ordered-weight-jensen-verification) the multiplier of $U_l$ depends only on the preceding $U$'s. Apply the submean from the last step to the first. All the random terms in [(26.5.30)](#equation-sharp-first-variation-of-all-ordered-weight-jensen-verification) disappear and the remaining physical value in slot $c'\ne q$ is

$$
R h A_{c'q}=r\operatorname{sgn}(q-c') .
$$

 After repetitions this is precisely the ordered vertex. The three submean operations apply to the logarithm of the modulus of any holomorphic polynomial, using truncation from below and monotone passage if needed. Finally fill the off-path subtrees by their conditional reference laws. As in [Proposition 26.5.4](#proposition-a-uniform-power-for-all-positive-ordered-exponents), independent Poisson kernels at the returned physical values give Jensen laws on the distinguished torus.

<a id="part-sharp-first-variation-of-all-ordered-cost-and-limits"></a>

#### (vi) Cost and limits

The active Gaussian support lies in the reference support. In the reference Gaussian coordinates the displacement has length

$$
\sqrt{h/W}\,\|K^{-1/2}m\|\le 2\sqrt{h/W}
                       \le C_\eta J ,
$$

 using $v\ge h$ and [(26.5.26)](#equation-sharp-first-variation-of-all-ordered-weight-the-continuing-center). Together with the active truncation this is less than $J^2$ for sufficiently small $h$. Given the starting center at a node on the path, relative entropy of the active rule against the reference is

$$
\frac hW m^* K^{-1}m+
          \log\frac{\Pr(\|Z_*\|\le J^2)}{\Pr(\|Z_*\|\le J)}
            \le h\frac{(1+s)^2}{W}+o(h),
$$

 where $Z_*$ is untruncated standard circular Gaussian. The centered cross term integrates to zero, the two factors of $K$ differ only by a unitary change of Gaussian variable, and the tail estimate holds for each fixed $n$. By the chain rule on the full tree, with identical conditional laws elsewhere, [(26.5.27)](#equation-sharp-first-variation-of-all-ordered-weight-the-continuing-center-2) bounds the cost against the single reference law by $Lh(2+o(1))$. Discarding hidden centers and applying the common kernels only decrease relative entropy.

For the uniform label the mutual information is bounded by this same quantity, since the averaged cost against the reference is the mutual information plus the output marginal's relative entropy against the reference. Hence for $k=b^L$ the admissible entropy is at least

$$
L\log b - Lh(2+o(1)).
$$

 Let $L\to\infty$ with $b,R,r$ fixed, then $r\downarrow0$ with $b,R$ fixed. We obtain

$$
\limsup_{r\downarrow0}\frac{1-B_{\rm Jen}(r)}r
                              \le\frac{2D}{R\log b} .
$$

 Send $b\to\infty$, then $R\uparrow1$, proving [(26.5.23)](#equation-sharp-first-variation-of-all-ordered-weight-statement-and-scope).

For the diagonal norm $A_{k,p}$ in [Proposition 26.2.2](#proposition-retaining-many-children-in-the-ordered-interpolation-test) and [Proposition 26.5.1](#proposition-scalar-alternation-and-the-ordered-weight-exponents) the resulting limit of $p\lim_k\log_k A_{k,p}(r)$, divided by $r$ as $r\downarrow0$, is $4/\pi$ by [Proposition 26.5.4(iv)](#part-a-uniform-power-for-all-positive-iterate-with-one-exceptional-branch). In the variable $S$ of [Proposition 26.1.4](#proposition-exponential-weights-at-many-ordered-cuts), $r(S)\sim1/(2S)$. The independent-input method therefore has $p\beta_p=1-2/(\pi S)+o(S^{-1})$ for large $S$. These are statements about limits of exponents. No estimate uniform in the finite arity at a fixed radius has been deduced for the parent problem.

<a id="section-growing-trees-and-positive-assignments"></a>

## 26.6. Growing trees and positive assignments

For a single norming probability in the equality case, losses in the sum of the moduli of two analytic weights pay for corrections at earlier nodes. The moving endpoint estimates use a relative inequality for the row. The positive decision events are disjoint, whereas the larger likelihood events need not be.

<a id="proposition-analytic-weights-and-positive-assignments-on-growing-trees"></a>

### Proposition 26.6.1. Analytic weights and positive assignments on growing trees (conditional)

We work in the equality branch. We use a pair of functions of a near-real cut, retaining the loss in their absolute sum to pay for analytic corrections at **all** earlier nodes. This gives a version of [(5.5.48)](dual-tests-and-two-coordinate-trace-costs.md#equation-a-maximum-formula-for-cuts-on-the-positive-tests-for-cells-and-the-2) with a bound on the joint defect, and a positive assignment estimate on one original law of [Proposition 39.6.4](localization-and-domination.md#proposition-assigned-mass-at-the-scale-of-the-inverse-cost). No bound on the cut budget as the tolerance decreases is assumed.

<a id="part-analytic-weights-and-positive-assignments-on-scalar-inequalities"></a>

#### (i) Scalar inequalities

Put $\Omega_\eta=\{p:\operatorname{dist}(p,[0,1])\le\eta\}$ for sufficiently small $0<\eta\le\eta_0$. There are absolute constants $C,c>0$, $\mu=C e^{-c/\eta}$, and holomorphic functions $a,b$ on a neighborhood of this set satisfying

<a id="equation-analytic-weights-and-positive-assignments-on-growing-scalar-inequalities"></a>

$$
\begin{gathered}
    (a(0),b(0))=(1,0),\qquad (a(1),b(1))=(0,1),\\
    |a|+|b|\le1+\mu,\qquad
    |a|\le\mu\ \ (\Re p\ge1/2),\qquad |b|\le\mu\ \ (\Re p\le1/2),\\
    |a/(1-p)|\le C(|a|+\mu),\qquad |b/p|\le C(|b|+\mu).
 \end{gathered}
\tag{26.6.1}
$$

 With $s(p)=1+\mu-|a(p)|-|b(p)|\ge0$, the following extra bounds hold with removable values at the ends:

<a id="equation-analytic-weights-and-positive-assignments-on-growing-scalar-inequalities-2"></a>

$$
\frac{|1-a-b|+|a(1-a)|+|b(1-b)|+|ab|}{|p(1-p)|}
                                             \le C s(p).
\tag{26.6.2}
$$

 For the construction take the two different centers of [Proposition 3.5.7(iii)](finite-budgets-and-relaxed-moments.md#part-binary-division-with-a-nearly-real-scalar-functions-on-the-thin-neighborhood),

$$
S_v(p)=\frac{\exp((p-v)/(4\eta))}{1+\exp((p-v)/(4\eta))},\quad
 s_v=\frac{S_v-S_v(0)}{S_v(1)-S_v(0)},\qquad
                 a=1-s_{1/4},\quad b=s_{3/4}.
$$

 The argument of the exponential has modulus at most $1/4$ modulo $2\pi$. For $S=x/(1+x)$ there, $|S|,|1-S|\le1$ and

$$
|S|\le C(1-|1-S|),\qquad |1-S|\le C(1-|S|),
$$

 by $|1+x|\ge1+c'|x|$ and replacing $x$ by $1/x$. Normalizing changes each by $O(e^{-1/(16\eta)})$. On $\Re p\le1/8$, $1-a,b$ and their derivatives are $O((1+1/\eta)e^{-1/(32\eta)})$. Both vanish at zero, so the same bound holds after dividing by $p$, by integration on the segment to zero. The reversed statements hold for $\Re p\ge7/8$. On $1/8\le\Re p\le1/2$, the denominator in [(26.6.2)](#equation-analytic-weights-and-positive-assignments-on-growing-scalar-inequalities-2) is bounded below, $b$ is exponentially small and $|1-a|\le C(1-|a|+O(e^{-1/(16\eta)}))$. Use the reverse inequalities for $1/2\le\Re p\le7/8$. These estimates prove both displays on enlarging the prefactor in $\mu$ and taking, for instance, $c=1/64$. In particular in estimates for the unnormalized functions any additive error may be made at most a small fixed multiple of $\mu$ by this choice. We also have

<a id="equation-analytic-weights-and-positive-assignments-on-growing-scalar-inequalities-3"></a>

$$
|1-a|\le C(1+\mu-|a|),\qquad
           |1-b|\le C(1+\mu-|b|).
\tag{26.6.3}
$$

<a id="part-analytic-weights-and-positive-assignments-on-one-correction-for-all-depths"></a>

#### (ii) One correction for all depths

Let $F$ have the fixed length and whole-bidisk gap of [Proposition 39.6.4](localization-and-domination.md#proposition-assigned-mass-at-the-scale-of-the-inverse-cost). Use any finite binary decision tree of maximum depth $l$. At an internal node $v$ use an algebra function $p_v$ valued in $\Omega_\eta$, with

<a id="equation-analytic-weights-and-positive-assignments-on-growing-one-correction-for-all-depths"></a>

$$
p_v(1-p_v)=F J_v,\qquad \|J_v\|_\infty\le K_1 .
\tag{26.6.4}
$$

 For [(39.6.15)](localization-and-domination.md#equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment) this holds with $K_1=2K$ by using $(E_d/z^d)G_d$ or its transpose. Choose the left child when $\Re p_v<1/2$, the right child otherwise. The resulting Borel events $B_R$ for leaves $R$ form an exact partition. The analytic factors on the branches are $a_v=a(p_v)$ on the left and $b_v=b(p_v)$ on the right. Denote by $P_v$ the product of earlier factors on the path, $P_{\rm root}=1$. Use $P_R$ at the leaves. Put

$$
S=(1+\mu)^l,\qquad H=S-\sum_R |P_R|.
$$

 Pointwise on the closed bidisk,

<a id="equation-analytic-weights-and-positive-assignments-on-growing-one-correction-for-all-depths-2"></a>

$$
0\le\sum_{v\ {\rm internal}} |P_v| s(p_v)\le H,\qquad
       1-\sum_R P_R=FJ,\qquad |J|\le C K_1 H .
\tag{26.6.5}
$$

 For the first inequality telescope the values $|P_v|(1+\mu)^{l-\operatorname{depth}(v)}$ against their children. The slack term at a split is $|P_v|s(p_v)(1+\mu)^{l-1-\operatorname{depth}(v)}$, and early leaves can only increase $H$. For the second telescope without moduli or remaining powers. Use $P_v(1-a_v-b_v)$ at node $v$, lifting by $P_v J_v$ times the first divided function in [(26.6.2)](#equation-analytic-weights-and-positive-assignments-on-growing-scalar-inequalities-2).

Write $L(U)$ for the least norm in the infimum sense of an algebra lift $F X=U$, with the supremum Hilbert–Schmidt norm on arrays for Hilbert-valued $U$ of any finite length. For any bounded family $U_R$ of algebra columns, $\|U_R\|_\infty\le B$, put $T=\sum P_R U_R$. Then

<a id="equation-analytic-weights-and-positive-assignments-on-growing-one-correction-for-all-depths-3"></a>

$$
\begin{aligned}
  L(T)&\le S\max_R L(P_R U_R)+ C K_1 S^2 B,\\
  \max_R L(P_R U_R)&\le S L(T)+ C K_1 S^2 B .
 \end{aligned}
\tag{26.6.6}
$$

 To check the first assertion, lift $\sum P_R^2 U_R$ by the separate lifts of $P_R U_R$ with multipliers $P_R$, allowing arbitrary slack. In $\sum P_R(1-P_R)U_R$ expand $1-P_R$ along its path as the sum of $P_v(1-h)$, where $h$ is the next factor on that path. Then $P_R P_v(1-h)=P_v^2 h(1-h)P_{R|vh}$ using the remaining product. At each of the two children the absolute sum of remaining products over the leaves is at most $(1+\mu)^{l-1-\operatorname{depth}(v)}$. Hence the lift using [(26.6.2)](#equation-analytic-weights-and-positive-assignments-on-growing-scalar-inequalities-2),[(26.6.4)](#equation-analytic-weights-and-positive-assignments-on-growing-one-correction-for-all-depths) costs pointwise at most

$$
C K_1 B\sum_v |P_v|^2 s(p_v)(1+\mu)^{l-1-\operatorname{depth}(v)}
                                     \le C K_1 B S H .
$$

 This estimate holds also for any sublist. For different leaves $R,R'$, group products $P_RP_{R'}$ by their last common ancestor $v$. The factor there is $P_v^2 a_v b_v$; the two remaining absolute sums are each bounded by $(1+\mu)^{l-1-\operatorname{depth}(v)}$. By [(26.6.2)](#equation-analytic-weights-and-positive-assignments-on-growing-scalar-inequalities-2) and the full weighted telescoping just proved, a sum over any such pairs with bounded coefficients of norm at most $B$ costs at most $C K_1 B S H$ pointwise. Apply both estimates to $P_R T-P_R U_R$ to get the second assertion. No dimension or leaf count is paid in these estimates. In particular [(26.6.5)](#equation-analytic-weights-and-positive-assignments-on-growing-one-correction-for-all-depths-2)–[(26.6.6)](#equation-analytic-weights-and-positive-assignments-on-growing-one-correction-for-all-depths-3) give the maximum formula up to $o(C_F)$ when $K_1=o(C_F)$, $l\mu=o(1)$ and $B=O(1)$.

<a id="part-analytic-weights-and-positive-assignments-on-the-positive-law"></a>

#### (iii) The positive law

Take $\sigma$ satisfying [(39.6.20)](localization-and-domination.md#equation-assigned-mass-at-the-scale-of-the-statement) at $M$, for example a norming law as in [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects) at $M=C_F$. Suppose $M\ge C_* K_1$ with a sufficiently large absolute $C_*$. If $l\mu\le1$, then

<a id="equation-analytic-weights-and-positive-assignments-on-growing-the-positive-law"></a>

$$
\boxed{\quad \sum_R r_R\le C l\mu,\qquad
          r_R=\int |P_R-{\bf1}_{B_R}|\,d\sigma .\quad}
\tag{26.6.7}
$$

 Indeed by [(26.6.5)](#equation-analytic-weights-and-positive-assignments-on-growing-one-correction-for-all-depths-2),

$$
\int H\,d\sigma\le S-1+\Re\int (1-\sum_R P_R)\,d\sigma
                    \le S-1+(C K_1/M)\int H\,d\sigma .
$$

 Absorb to get $\int H\le2(S-1)$. At any point, the total absolute sum of products on all paths other than the chosen path is at most $l\mu S$, by grouping at their first divergence and using [(26.6.1)](#equation-analytic-weights-and-positive-assignments-on-growing-scalar-inequalities). Also $|1-\sum_R P_R|\le C H$, directly from [(26.6.2)](#equation-analytic-weights-and-positive-assignments-on-growing-scalar-inequalities-2) and telescoping since $|p_v(1-p_v)|\le4$. Thus the total pointwise error is at most $C H+2l\mu S$. This proves [(26.6.7)](#equation-analytic-weights-and-positive-assignments-on-growing-the-positive-law). For a fixed positive integer $j$, replacing $P_R$ by $P_R^j$ costs at most $C_j r_R$ on each leaf by factorization and $S\le e_{\rm nat}$.

Here is a separate check for [(39.6.15)](localization-and-domination.md#equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment). For $i\le j$ on one axis, write $D_i=\{\Re E_i\ge1/2\}$. With $E_0=1$, and terminal $E_T=0$ chosen with its high-power lift, the one-level estimate and [(26.6.1)](#equation-analytic-weights-and-positive-assignments-on-growing-scalar-inequalities) imply

<a id="equation-analytic-weights-and-positive-assignments-on-growing-the-positive-law-2"></a>

$$
\begin{aligned}
  &\sigma(D_j\setminus D_i)\le C\mu\qquad (M\ge C K),\\
  &\sigma(D_i\setminus D_j)\le C\mu\qquad
                 (j\le B_0(i+1),\ M\ge C_{B_0}K).
 \end{aligned}
\tag{26.6.8}
$$

 For the first case $i>0$, $a(E_i)b(E_j)$ has a lift of pointwise size at most $C K(|a(E_i)|+\mu)|b(E_j)|$ on the torus, by [(39.6.15)](localization-and-domination.md#equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment) and $b(E_j)\in z^i A$. Its first-norm difference from the indicator of $D_j\setminus D_i$ is $O(\mu)$ by [(26.6.7)](#equation-analytic-weights-and-positive-assignments-on-growing-the-positive-law) on the two single splits. Apply [(39.6.20)](localization-and-domination.md#equation-assigned-mass-at-the-scale-of-the-statement) and absorb the multiple of the mass. The case $i=0$ is empty. For the converse use $z^i=FX+z^j Y$ at uniformly bounded cost depending on $B_0$, as in [Proposition 39.6.3(i)](localization-and-domination.md#part-positive-smoothing-on-the-rectangle-chosen-quantifiers-and-assignment). Multiply by $(b(E_i)/z^i)a(E_j)$, then use $z^j a(E_j)=F G_j a(E_j)/(1-E_j)$. The same argument applies, including $i=0<j$. Equality of indices is trivial.

For a recursive rectangular partition from zero to terminal powers the chosen event $B_R$ is always contained in $A_R$ of [Proposition 39.6.3](localization-and-domination.md#proposition-positive-smoothing-on-the-rectangle-chosen-by-the-cuts), simply by the last decisions setting each endpoint. No nesting of the arbitrary cuts at a point has been assumed. In fact each leaf differs from its endpoint event in mass by at most $C l\mu$ under [(26.6.8)](#equation-analytic-weights-and-positive-assignments-on-growing-the-positive-law-2), by considering the first wrong ancestor and the relevant final endpoint. This last estimate is individual. It cannot be summed without a leaf factor. Estimate [(26.6.7)](#equation-analytic-weights-and-positive-assignments-on-growing-the-positive-law) uses the actual decision events instead.

For any root allowing [(39.6.15)](localization-and-domination.md#equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment) one can balance the chosen masses by dyadic cuts as in [Proposition 39.6.3(iv)](localization-and-domination.md#part-positive-smoothing-on-the-rectangle-chosen-consequences-and-limits). On a current node the mass diverted to the left starts at zero and ends at the full current mass by the endpoint decisions. Its jumps over consecutive list entries are at most $C\mu$ by [(26.6.8)](#equation-analytic-weights-and-positive-assignments-on-growing-the-positive-law-2) at ratio two. Taking the first crossing yields children of masses half the current mass up to $C\mu$, with an interior split if the current mass exceeds $2C\mu$. Hence at depth $l$ one obtains masses $2^{-l}+O(\mu)$ when $2^l\mu$ is sufficiently small. This balancing is optional and more restrictive than [(26.6.7)](#equation-analytic-weights-and-positive-assignments-on-growing-the-positive-law).

The construction remains conditional on the available budgets of [(39.6.15)](localization-and-domination.md#equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment). Under $S_z\le1$ these are finite for each fixed tolerance, with a common bound independent of the endpoint exponents. There is no growth estimate here for $K(\eta)$, and the exact law in [(26.6.7)](#equation-analytic-weights-and-positive-assignments-on-growing-the-positive-law) is kept fixed over the whole tree.

<a id="proposition-moving-all-four-endpoints-inside-the-assigned-event"></a>

### Proposition 26.6.2. Moving all four endpoints inside the assigned event (conditional)

Conditional proof using [Proposition 26.6.1](#proposition-analytic-weights-and-positive-assignments-on-growing-trees) on a single exact law of the original parent. The cut decisions remain fixed while the frequency range in which information is tested can be narrowed on every leaf. The estimates below use a **relative** parent inequality. A small absolute functional does not give the absorptions used here.

<a id="part-moving-all-four-endpoints-inside-the-setup-and-movement"></a>

#### (i) Setup and movement

Use a row of [Proposition 39.6.4](localization-and-domination.md#proposition-assigned-mass-at-the-scale-of-the-inverse-cost) with $s=S_z(m,\delta)\le1$, its norming probability $\sigma$ from [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects), $M=C_F$, and a rectangular tree from [Proposition 26.6.1(iii)](#part-analytic-weights-and-positive-assignments-on-the-positive-law) of depth at most $l$, $l\mu\le1$. Start with zero lower and sufficiently large finite upper endpoints, assigning the terminal cuts zero with the specified high-power lifts. Every split uses [(39.6.15)](localization-and-domination.md#equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment) with tolerance $\eta$ and uniform budget $K\ge1$, enlarged for these terminal lifts. Denote the decision events by $B_R$, masses $\beta_R$, and analytic products and errors by $P_R,r_R$ as in [(26.6.7)](#equation-analytic-weights-and-positive-assignments-on-growing-the-positive-law). Write

$$
d_R=r_R+\mu\beta_R,\qquad
                         \sum_R d_R\le C(l+1)\mu .
$$

 We distinguish the endpoints of the original leaf $R=[a,b]\times[c,e]$ from the test endpoints

<a id="equation-moving-all-four-endpoints-inside-the-assigned-setup-and-movement"></a>

$$
A\ge a,\quad 1\le B\le b,\qquad
                 C\ge c,\quad 1\le D\le e
\tag{26.6.9}
$$

 (all integers). Assume four transfers $z^i=FX+z^jY$ at $(i,j)=(a,A),(B,b)$ and their transposes at $(c,C),(D,e)$, with

<a id="equation-moving-all-four-endpoints-inside-the-assigned-setup-and-movement-2"></a>

$$
\|X\|_\infty+K\|Y\|_\infty\le H,\qquad H\ge K .
\tag{26.6.10}
$$

 Equality of exponents uses the trivial identity. For a large enough constant $C_*$, assume $M\ge C_* H$. Constants denoted by $C_*$ or by $C_0,C_1,\ldots$ below are independent of all exponents and the number of leaves. Use cuts [(39.6.15)](localization-and-domination.md#equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment) at the new endpoints with the same budget. Cuts at distinct occurrences may be chosen separately, subject to the stated bounds and the original terminal conventions.

Use $a_\eta,b_\eta$ for the functions $a,b$ of [(26.6.1)](#equation-analytic-weights-and-positive-assignments-on-growing-scalar-inequalities), distinct from the endpoint notation. Then

<a id="equation-moving-all-four-endpoints-inside-the-assigned-setup-and-movement-3"></a>

$$
\begin{aligned}
  T_R={}&b_\eta(E_A)a_\eta(E_B)
                         b_\eta(\widetilde E_C)a_\eta(\widetilde E_D),\\
  &\int_{B_R}|1-T_R|\,d\sigma\le C_0 d_R,\\
  &\int|P_R^i T_R^j-{\bf1}_{B_R}|\,d\sigma\le C_{i,j} d_R
                 \qquad(i\ge1,\ j\ge0\text{ fixed integers}).
 \end{aligned}
\tag{26.6.11}
$$

 Moreover if $A\ge B$ or $C\ge D$, then $\beta_R\le C_0 d_R$. Thus the total mass on such collapsed rectangles is at most $C_1(l+1)\mu$.

<a id="part-moving-all-four-endpoints-inside-the-proof-of-the-relative-comparisons"></a>

#### (ii) Proof of the relative comparisons

Let $v=1-b_\eta(E_A)$ for the lower first endpoint. By [(26.6.3)](#equation-analytic-weights-and-positive-assignments-on-growing-scalar-inequalities-3), and by the same endpoint derivative estimates as in [(26.6.1)](#equation-analytic-weights-and-positive-assignments-on-growing-scalar-inequalities),

<a id="equation-moving-all-four-endpoints-inside-the-assigned-proof-of-the-relative-comparisons"></a>

$$
|v|\le C_0(\Re v+\mu),\qquad
          |v/(1-E_A)|\le C_0(|v|+\mu) .
\tag{26.6.12}
$$

 The scalar quotient in the second bound is evaluated after removing the singularity. For $\Re E_A\le7/8$ use the denominator, and on the remaining part use the exponentially small derivative and vanishing of $1-b_\eta$ at 1. The constant-zero case $A=0$ needs no estimate. We have $P_R\in z^a w^c A(\mathbb D^2)$, since each positive lower endpoint occurred on a right branch. Therefore

$$
P_R v=F (P_R/z^a)\left(Xv+Y G_A\,\frac{v}{1-E_A}\right).
$$

 This lift has norm pointwise on the torus at most $C_0 H |P_R|(|v|+\mu)$.

For the upper endpoint use $v=1-a_\eta(E_B)$ in $z^B A(\mathbb D^2)$. Again $|v|\le C_0(\Re v+\mu)$. Here $P_R/(1-E_b)$ denotes the product with the corresponding left factor divided by $1-E_b$, using [(26.6.1)](#equation-analytic-weights-and-positive-assignments-on-growing-scalar-inequalities), or simply $P_R$ for a terminal end. Its norm is at most $C_0$ on the torus since the product of any subset of the path factors has norm at most $(1+\mu)^l$. Lift

$$
P_R^2 v=F(v/z^B)\left(P_R^2 X+
                           Y G_b P_R\,\frac{P_R}{1-E_b}\right).
$$

 The extra $P_R$ ensures the lift is bounded by $C_0 H |P_R||v|$ on the torus. The transposed constructions give the other two cases.

For all four $v$, write $V_R=\int_{B_R}|v|\,d\sigma$. Testing the corresponding lift by [(39.6.20)](localization-and-domination.md#equation-assigned-mass-at-the-scale-of-the-statement) and replacing $P_R$ or $P_R^2$ by the indicator at cost $O(r_R)$ gives

$$
V_R\le C_1 d_R+C_1(H/M)(V_R+d_R).
$$

 Absorb. The products in [(26.6.11)](#equation-moving-all-four-endpoints-inside-the-assigned-setup-and-movement-3) now follow by telescoping at fixed length and using [(26.6.7)](#equation-analytic-weights-and-positive-assignments-on-growing-the-positive-law). If $A\ge B$, the product $b_\eta(E_A)a_\eta(E_B)$ lifts by its lower factor divided by $z^B$, times $G_B a_\eta(E_B)/(1-E_B)$. Its lift has uniform norm at most $C_2 K$. Multiply by the other two factors and $P_R$, giving a pointwise bound $C_3 K |P_R|$ on the torus. Use [(26.6.11)](#equation-moving-all-four-endpoints-inside-the-assigned-setup-and-movement-3) and [(39.6.20)](localization-and-domination.md#equation-assigned-mass-at-the-scale-of-the-statement) to get $\beta_R\le C_4 d_R+C_4(K/M)(\beta_R+r_R)$. Absorb again. The other possible collapse is identical after transposition.

<a id="part-moving-all-four-endpoints-inside-the-relative-smoothing-with-enlarged-test-shifts"></a>

#### (iii) Relative smoothing with enlarged test shifts

Now suppose $A<B,\ C<D$. Use [Proposition 39.5.2](localization-and-domination.md#proposition-local-exponential-corrections-and-information-inside-a-rectangle) coarse equal cells and partitions $p_i,q_j$ with first and second degrees at most $A,C$, respectively, and the positive Poisson convolution $\mathcal P$ with radii $1-1/B,1-1/D$. For arbitrary algebra columns $J_{ij}$ with $\|J_{ij}\|_\infty\le V,\ \|FJ_{ij}\|_\infty\le U$, and

$$
v\in z^{-A}w^{-C} A(\mathbb D^2),\qquad \|v\|_\infty\le1,
$$

 one has

<a id="equation-moving-all-four-endpoints-inside-the-assigned-relative-smoothing-with-enlarged-test-shifts"></a>

$$
\begin{aligned}
 \left|\int_{B_R} v\sum_{i,j}p_i q_j\mathcal P(FJ_{ij})\,d\sigma\right|
 &\le M^{-1}\int_{B_R}|v|\sum_{i,j}p_i q_j|J_{ij}|\,d\sigma\\
 &\quad+C_0 U(K/M)\int_{B_R}|v|\,d\sigma
                          +C_0 (U+V/M)d_R .
 \end{aligned}
\tag{26.6.13}
$$

 The shifts in this statement use the **new** lower powers, even if the old ones are zero. All constants are uniform.

Indeed replace the indicator by $P_R T_R^2$ using [(26.6.11)](#equation-moving-all-four-endpoints-inside-the-assigned-setup-and-movement-3). For the unsmoothed term the two copies of $T_R$ pay for the negative indices of the partitions and $v$. Apply [(39.6.20)](localization-and-domination.md#equation-assigned-mass-at-the-scale-of-the-statement), then [(26.6.11)](#equation-moving-all-four-endpoints-inside-the-assigned-setup-and-movement-3) on the absolute integral. For the smoothing difference we check that

$$
T_R\sum p_i q_j(I-\mathcal P)(FJ_{ij})
$$

 has an algebra lift of norm at most $C_1 K U$. Use the split $I-\mathcal P=(I-\mathcal P_B^z)+(I-\mathcal P_D^w)\mathcal P_B^z$. For the first difference apply the decomposition of [Proposition 39.6.3(ii)](localization-and-domination.md#part-positive-smoothing-on-the-rectangle-chosen-the-smoothing-estimate) to each analytic input. It uses one piece starting at the largest dyadic $n\le B$ with norm at most $C_2 U$ and pieces starting at dyadic $1\le n\le B$ with norm $C_2 U n/B$, at bounded multiplicity. Indeed use a high remainder and differences of smooth low cutoffs, with Bernstein's inequality for the radial difference on each polynomial. The last low cutoff loses its constant. For a piece of size $u_n$, divide its array by $z^n$ and multiply the weighted sum by $T_R/(1-E_B)$. This is an algebra function of norm at most $C_3 u_n$ since the lower factors pay for both partitions, the upper factor has the bounded quotient in [(26.6.1)](#equation-analytic-weights-and-positive-assignments-on-growing-scalar-inequalities), and the partitions are positive and sum to one. The remaining factor $z^n(1-E_B)$ lifts at cost at most $C_4(K+1+\log(B/n))$, by the ordinary logarithmic power transfer in [Proposition 39.6.3(ii)](localization-and-domination.md#part-positive-smoothing-on-the-rectangle-chosen-the-smoothing-estimate) and [(39.6.15)](localization-and-domination.md#equation-positive-smoothing-on-the-rectangle-chosen-by-quantifiers-and-assignment). Summing gives the claimed cost, and the second difference works in the other coordinate. The argument includes $B=1$ or $D=1$. Finally multiply the lift by $P_R T_R v$, an algebra scalar with modulus at most $C_5 |P_R||v|$. Apply [(39.6.20)](localization-and-domination.md#equation-assigned-mass-at-the-scale-of-the-statement) and replace $|P_R|$ by the indicator at cost at most $r_R$. This is the second term and the remaining error in [(26.6.13)](#equation-moving-all-four-endpoints-inside-the-assigned-relative-smoothing-with-enlarged-test-shifts). In particular the term involving $K/M$ is weighted by the tested mass, with no sum over unweighted errors at the leaves.

<a id="part-moving-all-four-endpoints-inside-the-scale-of-the-movement"></a>

#### (iv) Scale of the movement

In a hypothetical failure sequence with $s\le1$ we have $s=1$. Take $\eta\downarrow0$ slowly so $K(\eta)=o(M)$, and choose $l\mu=o(1)$. Fix any $P>0$, and set $Q=\lceil\exp(M^P)\rceil$. For example, move each pair of first endpoints to

$$
A=Q(a+1),\qquad B=\max(1,\lceil b/Q\rceil)
$$

 and likewise for the second. Both forward transfer ratios $j/(i+1)$ in [(26.6.10)](#equation-moving-all-four-endpoints-inside-the-assigned-setup-and-movement-2) are at most $Q$. [(26.1.21)](#equation-exponential-weights-at-many-ordered-cuts-results) with fixed slack and $\gamma<1/P$ gives $H=o(M)$ for all four transfers uniformly. These choices satisfy the hypotheses eventually. The same conclusion holds if the upper endpoints are left unchanged. Thus the total mass of collapsed leaves tends to zero. On the rest, the shifts and the grid sizes can be changed by the indicated factors simultaneously on one original probability. Even for the root this permits testing negative frequencies up to $Q$ in both directions.

This transfer does not include every likelihood indicator at the fine upper grid. For an estimate of the discrepancy between the lower and upper grid sizes using product residuals from [Proposition 24.5.5](ordered-paths-and-singular-tests.md#proposition-the-negative-powers-after-conditional-averaging) on the narrowed rectangles, see [Proposition 26.6.3](#proposition-high-likelihood-on-the-chosen-path-and-its-coarse-cells).

<a id="proposition-high-likelihood-on-the-chosen-path-and-its-coarse-cells"></a>

### Proposition 26.6.3. High likelihood on the chosen path and its coarse cells (conditional)

Conditional proof at $S_z\le1$. We quantify the error on growing partitions with a single exact law. The positive decision events are disjoint. No counting argument assumes that the different high-likelihood events are disjoint away from those decisions.

<a id="part-high-likelihood-on-the-chosen-path-two-likelihoods"></a>

#### (i) Two likelihoods

Keep all the notation and assumptions of [Proposition 26.6.2](#proposition-moving-all-four-endpoints-inside-the-assigned-event), with $M$ sufficiently large and $K/M$ sufficiently small in terms of the fixed row class. Use only noncollapsed leaves of positive mass until summing. Put $\alpha_R={\bf1}_{B_R}\sigma$ and $\gamma_R=\alpha_R/\beta_R$, $\beta_R=\sigma(B_R)$. For the test rectangle $[A,B]\times[C,D]$ use the coarse and fine grids of [Proposition 39.5.2](localization-and-domination.md#proposition-local-exponential-corrections-and-information-inside-a-rectangle). The log likelihood from [(39.5.19)](localization-and-domination.md#equation-probability-of-large-information-at-the-actual-the-information-variable) will be denoted by

$$
L_R^\omega=\log\frac{\omega(x,y)\omega(u,v)}
                              {\omega(x,v)\omega(u,y)}
                \quad(x\subset u,\ y\subset v)
$$

 when the law is $\omega=\sigma$ or $\gamma_R$. Both are defined $\alpha_R$-almost everywhere. Set $m_R^\sigma=1,\ m_R^{\gamma_R}=\beta_R$.

For any $2\le t\le M$ and algebra test $v_0$ in the shifted class of [(26.6.13)](#equation-moving-all-four-endpoints-inside-the-assigned-relative-smoothing-with-enlarged-test-shifts),

<a id="equation-high-likelihood-on-the-chosen-path-and-two-likelihoods"></a>

$$
\begin{aligned}
  \left|\int v_0\,d\alpha_R\right|
   &\le C_0\frac{t+K}{M}\int|v_0|\,d\alpha_R
     +C_0\int_{\{L_R^\omega>c_0t\}}|v_0|\,d\alpha_R\\
   &\hspace{15mm} + C_0 m_R^\omega e^{-c_0 t}+C_0 d_R .
 \end{aligned}
\tag{26.6.14}
$$

 The constants here and below depend only on the fixed length, gap and universal cutoffs. In particular one may take $t=c_* M$, with $c_*>0$ fixed sufficiently small, and use

<a id="equation-high-likelihood-on-the-chosen-path-and-two-likelihoods-2"></a>

$$
\int_{\{L_R^\omega>c_1 M\}} v_0\,d\alpha_R
       \ge c_2\int v_0\,d\alpha_R
                    -C_1(m_R^\omega e^{-c_1 M}+d_R)
\tag{26.6.15}
$$

 for any nonnegative such test. For $v_0=1$, summation gives

<a id="equation-high-likelihood-on-the-chosen-path-and-two-likelihoods-3"></a>

$$
\begin{aligned}
 \sum_R\alpha_R\{L_R^{\gamma_R}>c_1 M\}
        &\ge c_2-C_2\big((l+1)\mu+e^{-c_1 M}\big),\\
 \sum_R\alpha_R\{L_R^\sigma>c_1 M\}
        &\ge c_2-C_2\big((l+1)\mu+q e^{-c_1 M}\big),
 \end{aligned}
\tag{26.6.16}
$$

 where $q\le2^l$ is the leaf count. The omitted collapsed mass is bounded by [Proposition 26.6.2](#proposition-moving-all-four-endpoints-inside-the-assigned-event). The first bound is independent of the count except through the depth. The second retains a term involving $q$; for instance it applies if $l\log 2\le c_1 M/2$. One should not replace one likelihood by the other silently.

Indeed use [(39.6.24)](localization-and-domination.md#equation-assigned-mass-at-the-scale-of-the-a-residual-small-at-low-likelihood) separately for the two choices of $\omega$. For clarity, choose the first conditional fine probabilities $\rho_{uv}$ given each coarse pair under $\omega$. As in [Proposition 39.5.2](localization-and-domination.md#proposition-local-exponential-corrections-and-information-inside-a-rectangle), mix their Poisson smoothings into first-coordinate densities $f_{ij}$ with weights comparable to $d(i,u)^{-2}d(j,v)^{-2}$, with $d$ one plus circular cell distance. [(24.5.38)](ordered-paths-and-singular-tests.md#equation-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure) gives algebra columns $J_{ij}$ bounded by $C_3 t$, with $b_{ij}=1-FJ_{ij}$ bounded by $C_3$ and first norms in $f_{ij}$ at most $C_3 e^{-c_3 t}$ uniformly in the other circle. Write $B_*=\sum p_i q_j\mathcal P|b_{ij}|$ with [(26.6.13)](#equation-moving-all-four-endpoints-inside-the-assigned-relative-smoothing-with-enlarged-test-shifts)'s positive smoothing and coarse partitions. Conditional on a coarse pair and any fine second cell, the $\rho_{uv}$-average of the fine-cell supremum of $B_*$ is bounded by $C_4 e^{-c_4t}$. In fact the partitions on the coarse pair give a bound by a constant times the same mixing weights. Shifting the Poisson kernels to the fine midpoints costs only a fixed factor. Averaging the first kernel then gives the unmixed density. At mixing weight $r$, use $\min(1,e^{-c_3 t}/r)\le e^{-c_3t/4}r^{-1/4}$ up to a fixed factor and sum the powers $r^{3/4}$, whose two distance exponents are $-3/2$.

The conditional product law therefore charges this supremum by at most $C_4 e^{-c_4t}$. On $L_R^\omega\le c_0t$ use the change of density by at most $e^{c_0t}$, then $\alpha_R\le m_R^\omega\omega$, taking $c_0\le c_4/2$. On the complement use the uniform residual bound. Apply [(26.6.13)](#equation-moving-all-four-endpoints-inside-the-assigned-relative-smoothing-with-enlarged-test-shifts) to the other part of $1=\sum p_i q_j\mathcal P(FJ_{ij}+b_{ij})$, with $U$ fixed and $V\le C_3t$. This proves [(26.6.14)](#equation-high-likelihood-on-the-chosen-path-and-two-likelihoods). In particular the proof never tests a bare likelihood indicator as $v_0$.

<a id="part-high-likelihood-on-the-chosen-path-arbitrary-unions-of-coarse-cells-at-good-origins"></a>

#### (ii) Arbitrary unions of coarse cells at good origins

There is a version of [(26.6.15)](#equation-high-likelihood-on-the-chosen-path-and-two-likelihoods-2) with tests given by actual coarse sets. It needs extra shifts and a choice of origins, or an extra boundary error. Suppose that in addition to the transfers [(26.6.10)](#equation-moving-all-four-endpoints-inside-the-assigned-setup-and-movement-2) one has them at the two lower endpoints with targets $\widehat A\ge A,\widehat C\ge C$, with the same budget $H$. The test grids and smoothing still use $A,B,C,D$. Then [(26.6.14)](#equation-high-likelihood-on-the-chosen-path-and-two-likelihoods)–[(26.6.15)](#equation-high-likelihood-on-the-chosen-path-and-two-likelihoods-2) hold for

<a id="equation-high-likelihood-on-the-chosen-path-and-arbitrary-unions-of-coarse-cells-at"></a>

$$
v_0\in z^{-\widehat A} w^{-\widehat C} A(\mathbb D^2),
                         \quad\|v_0\|_\infty\le1 .
\tag{26.6.17}
$$

 For [(26.6.13)](#equation-moving-all-four-endpoints-inside-the-assigned-relative-smoothing-with-enlarged-test-shifts) replace one of the two copies of $T_R$ by the product with these extra lower targets. It pays for the new shifts. It is still close to 1 on $B_R$ by the individual lower-factor estimates in [Proposition 26.6.2(ii)](#part-moving-all-four-endpoints-inside-the-proof-of-the-relative-comparisons), irrespective of whether the extra targets cross an upper endpoint. The original copy pays for the coarse partitions and the smoothed lifts. In particular the $d_R$ bound is unchanged up to an absolute constant.

Put $n_R=2^{\lfloor\log_2(A+1)\rfloor}$, $m_R=2^{\lfloor\log_2(C+1)\rfloor}$, and assume

$$
1+\widehat A\ge L n_R,\qquad
       1+\widehat C\ge L m_R,\qquad L\ge2 .
$$

 For some pair of common dyadic origins and either choice of the likelihood,

<a id="equation-high-likelihood-on-the-chosen-path-and-arbitrary-unions-of-coarse-cells-at-2"></a>

$$
\sum_R\sum_{\text{coarse pairs }U}
   \big[c_2\alpha_R(U)-
        \alpha_R(U\cap\{L_R^\omega>c_1 M\})\big]_+
 \ \le\ C_5\left((l+1)\mu+\frac{1+\log L}{L}
                            + e^{-c_1 M}\sum_R m_R^\omega\right).
\tag{26.6.18}
$$

 Here the outer sum again omits collapsed and null leaves. The same statement holds on average in the two origins. The choice can work simultaneously for the two likelihoods with an absolute factor in the constants.

Indeed for each origin and leaf let $E$ be any union of its coarse pairs. Smooth ${\bf1}_E$ by the product Fejér kernel of degrees $\widehat A,\widehat C$. This gives a nonnegative test as in [(26.6.17)](#equation-high-likelihood-on-the-chosen-path-and-arbitrary-unions-of-coarse-cells-at). At any point, its discrepancy is bounded by the kernel probability of leaving the point's coarse pair, independently of the set $E$. For a translation by $h$ turns in the first variable, the probability over origins of crossing a coarse boundary is at most $\min(1,n_R |h|)$ for $|h|\le1/2$, and similarly in the second variable. Integrating the first bound against $C(1+\widehat A)/(1+(1+\widehat A)|h|)^2$ gives $C(1+\log L)/L$ by splitting at $1/(1+\widehat A)$ and $1/n_R$. The second bound is identical. Thus the expected sum of the discrepancies integrated in $\alpha_R$ is at most $C(1+\log L)/L$, using disjointness. In [(26.6.15)](#equation-high-likelihood-on-the-chosen-path-and-two-likelihoods-2) take $E$ to be the union of those coarse pairs contributing positive terms in [(26.6.18)](#equation-high-likelihood-on-the-chosen-path-and-arbitrary-unions-of-coarse-cells-at-2). No selection cost is incurred because the discrepancy bound was simultaneous. This proves the estimate. For a fixed origin one can instead retain the actual sum of the kernel exit probabilities against $\alpha_R$.

For the movements in [Proposition 26.6.2(iv)](#part-moving-all-four-endpoints-inside-the-scale-of-the-movement), extra shifts with $L=\exp(M^P)$ are permitted for each fixed $P$ after adjusting the exponent or constant in that argument. For example multiply $A+1,C+1$ by $\lceil L\rceil$ to choose the two extra targets. Then the logarithms of the transfer ratios are $O(1+M^P)$.

<a id="part-high-likelihood-on-the-chosen-path-positive-smoothing-at-the-actual-labels"></a>

#### (iii) Positive smoothing at the actual labels

Let $\pi_{ij}^R=\mathcal P(p_i q_j\alpha_R)$. With $h$ the absolute parent functional of [Proposition 39.6.3](localization-and-domination.md#proposition-positive-smoothing-on-the-rectangle-chosen-by-the-cuts) on finite laws,

<a id="equation-high-likelihood-on-the-chosen-path-and-positive-smoothing-at-the-actual-labels"></a>

$$
\sum_{R,i,j} h(\pi_{ij}^R)
                \le C_6\big(K/M+(l+1)\mu\big).
\tag{26.6.19}
$$

 Use [(26.6.13)](#equation-moving-all-four-endpoints-inside-the-assigned-relative-smoothing-with-enlarged-test-shifts) at $v_0=1,\ U=V=1$ and independently phased maximizing columns with slack. Furthermore

<a id="equation-high-likelihood-on-the-chosen-path-and-positive-smoothing-at-the-actual-labels-2"></a>

$$
\sum_R\int (1-\Re P_R)\,d(\mathcal P\alpha_R)
          \le C_7\big(K/M+(l+1)\mu\big),
\tag{26.6.20}
$$

 where the smoothing is that of the appropriate rectangle inside each summand. In fact the difference argument of [(26.6.13)](#equation-moving-all-four-endpoints-inside-the-assigned-relative-smoothing-with-enlarged-test-shifts) applied to $P_R$ itself works since the lifted smoothing difference there only uses an analytic input bounded by $S$. Use constant arrays of that input, pay the same indicator replacement, and compare to $\int_{B_R}(1-\Re P_R)\,d\sigma\le r_R$. Negative contributions in [(26.6.20)](#equation-high-likelihood-on-the-chosen-path-and-positive-smoothing-at-the-actual-labels-2) have total absolute size at most $S-1$. Thus the positive smoothings are still concentrated on the decisions. More precisely, on a point assigned elsewhere, $|P_R|\le\mu S$ by the first wrong factor. Therefore

$$
\sum_R(\mathcal P\alpha_R)(B_R^c)
                 \le C_8\big(K/M+(l+1)\mu\big)
$$

 when $\mu S\le1/2$.

It follows in particular by [(39.6.2)](localization-and-domination.md#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement-2), in the subprobability form of [Proposition 39.6.3(iii)](localization-and-domination.md#part-positive-smoothing-on-the-rectangle-chosen-comparison-on-cells), that the sum of common masses of the $\pi_{ij}^R$ with **any** choice of reweighted slice laws of matching masses is at most

<a id="equation-high-likelihood-on-the-chosen-path-and-positive-smoothing-at-the-actual-labels-3"></a>

$$
C_9\left(\epsilon+
             K'(\epsilon)\big(K/M+(l+1)\mu\big)\right)^{1/5}.
\tag{26.6.21}
$$

 Apply the result after normalizing nonzero smoothings, then use concavity and total mass at most one. Here $K'(\epsilon)$ is the separate budget for [(39.6.1)](localization-and-domination.md#equation-vanishing-overlap-with-arbitrary-reweightings-of-slice-statement) at the slice parameter, for instance $z$. One can choose each comparison independently. No common lower bound on this overlap has been obtained.

The bounds supply a positive fraction in the high-likelihood set even after conditioning on most of the coarse cells in the mass-weighted sense of [(26.6.18)](#equation-high-likelihood-on-the-chosen-path-and-arbitrary-unions-of-coarse-cells-at-2). They do not give probability tending to one at a fixed positive multiple of $M$, or rule out a law that concentrates the high information at different locations for different leaves. There is still no uniform inversion proof.

---

[Previous · Stopped histories and physical laws](stopped-histories-and-physical-laws.md) | [Next · Mixed splitting and changes of cone](mixed-splitting-and-changes-of-cone.md)
