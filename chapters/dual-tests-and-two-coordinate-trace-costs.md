# Chapter 5. Dual tests and two-coordinate trace costs

[The bidisk corona problem](../README.md) · Volume I. Uniform inversion and extremal laws

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/extremal-laws.html#chapter-dual-tests-and-two-coordinate-trace-costs) · [PDF](../books/extremal-laws.pdf#page=299) · [LaTeX](../books/extremal-laws.tex) · [Bibliography](../references.md)

A dual functional can be tested on a curve, decomposed into signed pieces or paired with products coming from the two coordinate algebras. Each procedure changes the available norm constraint. In particular, a joint contraction of several columns imposes more than separate estimates on each column.

The chapter starts with exact tests of the inverse cost and then studies the two trace directions, the additional gain from a common analytic column and the effect of taking many radii. The last section allows the target itself to move. Its maximum formulas specify which costs must be kept bounded while taking the limit.

- [§5.1 Annihilators and the last gap](#section-annihilators-and-the-last-gap)
- [§5.2 Product ideals and the mixed trace criterion](#section-product-ideals-and-the-mixed-trace-criterion)
- [§5.3 Analytic gain, singular parts and curve transfer](#section-analytic-gain-singular-parts-and-curve-transfer)
- [§5.4 Interior circles and multiple radial bands](#section-interior-circles-and-multiple-radial-bands)
- [§5.5 Analytic targets and overlap with exact laws](#section-analytic-targets-and-overlap-with-exact-laws)

<a id="section-annihilators-and-the-last-gap"></a>

## 5.1. Annihilators and the last gap

For the curve $t\mapsto(t^N,t^{N+1})$, the last missing nonnegative frequency is $N(N-1)-1$. Testing there can retain the full inverse problem, as in [Proposition 5.1.2](#proposition-the-last-gap-analytic-moments-and-the-full-corona-estimate). Inner scalar tests and the example with a moving interior zero identify what is lost if one controls only part of the tail.

<a id="proposition-every-annihilator-by-two-families-of-circles"></a>

### Proposition 5.1.1. Every annihilator by two families of circles

Write $A=A(\mathbb D^2)$, $m_2$ for Haar probability, $P_0$ for probabilities on the torus representing the origin, and $A^\perp$ for the complex measures there annihilating $A$. This resolves the **phase and norm** issue for arbitrary origin laws mentioned at the end of [§20.3(xi)](stochastic-tests-and-representing-laws.md#subsection-transport-through-representing-measures-an-implication-for-the-two-entry-problem). The bounded inverse with analytic moments for these laws remains a hypothesis.

<a id="part-every-annihilator-by-two-families-of-a-weighted-difference-of-powers"></a>

#### (i) A weighted difference of powers

Every $\tau\in A^\perp$ is a weak-star limit of

<a id="equation-every-annihilator-by-two-families-of-circles-a-weighted-difference-of-powers"></a>

$$
h_N\nu_N,\qquad h_N=(z^N-w^N)/\epsilon,\qquad
                   \nu_N\in P_0,\qquad
       \int |h_N|\,d\nu_N\le 2\|\tau\|_{\rm TV}+o(1).
\tag{5.1.1}
$$

 The laws are carried by $w^{2N}=z^{2N}$. They may be required to approach the uniform law on $w^N=z^N$ in variation at any prescribed positive rate. The parameter $\epsilon>0$ can be taken as small as desired for each fixed $N$ after it has been selected. More precisely $|h_N|\nu_N$ can be made to converge weak-star to $2|\tau|$.

To prove this, first take $\tau=q\,m_2$ for a trigonometric polynomial $q$ annihilating the algebra. Split

<a id="equation-every-annihilator-by-two-families-of-circles-a-weighted-difference-of-powers-2"></a>

$$
q=A_1-B_1,\qquad
 A_1\text{ has }j>0,\qquad B_1\text{ has }i>0
\tag{5.1.2}
$$

 in the two Fourier indices $(i,j)$. This is possible since $q$ has no coefficient with $i,j\le0$. No bound is needed on the norms of the pieces. Choose a real polynomial $P\ge|q|$ with arbitrarily small uniform error, using Fejér approximation followed by a small constant. Put $s=z^N,\ t=w^N$. Let $\lambda_\pm$ denote Haar in $z$ with the uniform choices $w=\omega z,\ \omega^N=\pm1$. Their only frequencies are $(kN,-kN)$ with coefficients $(\pm1)^k$. Set

<a id="equation-every-annihilator-by-two-families-of-circles-a-weighted-difference-of-powers-3"></a>

$$
\begin{aligned}
 D_-&=\epsilon(P+\Re(\bar s q)),\\
 D_+&=1-\epsilon P+\epsilon\Re(\bar s(A_1+B_1)),\\
                      \nu_N&=D_+\lambda_+ + D_-\lambda_- .
 \end{aligned}
\tag{5.1.3}
$$

 Both weights are nonnegative, taking $\epsilon>0$ sufficiently small. Choose $N>4d+4$ for a common degree bound $d$ on $P,A_1,B_1$.

The $P$ terms have opposite signs so their central terms cancel, leaving only strictly mixed frequencies. The terms with $\bar s$ before low shifts have frequencies $((k-1)N,-kN)$. At $k=0,1$ the combined terms are precisely

<a id="equation-every-annihilator-by-two-families-of-circles-a-weighted-difference-of-powers-4"></a>

$$
\epsilon\bar z^N A_1,\qquad
              \epsilon\bar w^N B_1
\tag{5.1.4}
$$

 respectively. Both have strictly mixed frequencies by [(5.1.2)](#equation-every-annihilator-by-two-families-of-circles-a-weighted-difference-of-powers-2). All the other terms and their complex conjugates are strictly mixed by the degree restriction. Thus $\nu_N$ has constant coefficient one and belongs to $P_0$.

On the plus family $h_N$ is zero, and on the minus family it is $2s/\epsilon$. Consequently

<a id="equation-every-annihilator-by-two-families-of-circles-a-weighted-difference-of-powers-5"></a>

$$
h_N\nu_N=(2sP+q+s^2\bar q)\lambda_-,\qquad
                    \int|h_N|\,d\nu_N=2\int P\,dm_2 .
\tag{5.1.5}
$$

 Every coefficient with $|i|,|j|<N-d$ of the first measure equals that of $q\,m_2$. Indeed the frequencies for $s,s^2$ times $\lambda_-$ have at least one absolute index at least $N$. Also $|h_N|\nu_N=2(P+\Re(\bar s q))\lambda_-$ agrees with $2P\,m_2$ on that same box. The variation distance of $\nu_N$ to $\lambda_+$ is at most $\epsilon(2\|P\|_\infty+\|q\|_\infty+\|A_1+B_1\|_\infty)$. Its smallness does not change [(5.1.5)](#equation-every-annihilator-by-two-families-of-circles-a-weighted-difference-of-powers-5).

For general $\tau$, convolve with positive product Fejér kernels. The resulting $q_jm_2$ annihilate $A$, converge weak-star to $\tau$ and have norms at most $\|\tau\|$. Also $|q_j|m_2\to|\tau|$ weak-star, since every cluster point dominates $|\tau|$ and has no larger total mass. Choose $P_j$ with uniform error tending to zero, and $N_j\to\infty$ as large as needed at each stage. Formula [(5.1.5)](#equation-every-annihilator-by-two-families-of-circles-a-weighted-difference-of-powers-5), uniform norm bounds and polynomial density prove all assertions of [(5.1.1)](#equation-every-annihilator-by-two-families-of-circles-a-weighted-difference-of-powers). One can simultaneously take $d_j/N_j\to0$.

<a id="part-every-annihilator-by-two-families-of-a-sufficient-and-necessary-moment-estimate-for-pairs"></a>

#### (ii) A sufficient and necessary moment estimate for pairs

For a fixed $m$ and $0<\delta<1$ keep the gap $\delta\le|F|\le1$ on the **closed bidisk**, $F\in A^{1\times m}$. Suppose the following estimate holds with $K$ depending only on $m,\delta$. For every such polynomial $F$ and every polynomial choice in [(5.1.2)](#equation-every-annihilator-by-two-families-of-circles-a-weighted-difference-of-powers-2)–[(5.1.3)](#equation-every-annihilator-by-two-families-of-circles-a-weighted-difference-of-powers-3) there exist arbitrarily large $N$, with some admissible $\epsilon$, and measurable columns $Z_N$ such that

<a id="equation-every-annihilator-by-two-families-of-circles-a-sufficient-and-necessary-moment-estimate"></a>

$$
F Z_N=1\ \ \nu_N\text{-a.e.},\qquad
      \int a h_N Z_N\,d\nu_N=0\quad(a\in A),\qquad
      \int |h_N|\,|Z_N|\,d\nu_N\le K\int |h_N|\,d\nu_N.
\tag{5.1.6}
$$

 The $N$'s may depend on all the fixed inputs. Thresholds such as $N\gg\deg F$ and any prescribed smallness of $\epsilon$ are harmless. This estimate is weaker than asking for bounded solutions with all the moments of [(20.5.8)](stochastic-tests-and-representing-laws.md#equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements-2). Only the minus family enters [(5.1.6)](#equation-every-annihilator-by-two-families-of-circles-a-sufficient-and-necessary-moment-estimate). Even vanishing of the moments in the limit, for each fixed analytic polynomial $a$, suffices with the other conditions unchanged.

Then for each $\tau\in A^\perp$ there is a column measure $Y$ such that

<a id="equation-every-annihilator-by-two-families-of-circles-a-sufficient-and-necessary-moment-estimate-2"></a>

$$
F Y=\tau,\qquad Y\perp A,\qquad
                 \|Y\|_{\rm TV}\le 2K\|\tau\|_{\rm TV}.
\tag{5.1.7}
$$

 Indeed use [(5.1.1)](#equation-every-annihilator-by-two-families-of-circles-a-weighted-difference-of-powers) with [(5.1.6)](#equation-every-annihilator-by-two-families-of-circles-a-sufficient-and-necessary-moment-estimate) and take a weak-star limit of $h_N Z_N\nu_N$, using a diagonal for finitely many moment tests at each stage if necessary. Multiplication by the fixed $F$ is weak-star continuous. Under the stronger hypothesis $\|Z_N\|_\infty\le K$, one obtains $|Y|\le2K|\tau|$ by the positive-measure limit above.

For $m=2$, [(5.1.6)](#equation-every-annihilator-by-two-families-of-circles-a-sufficient-and-necessary-moment-estimate) is equivalent, for all fixed gaps, to the uniform corona theorem for pairs. To see the forward implication use the determinant argument of [§20.3(xi)](stochastic-tests-and-representing-laws.md#subsection-transport-through-representing-measures-an-implication-for-the-two-entry-problem). For an individual algebra inverse $G$, put $p=F^*/|F|^2,\ J=(-F_2,F_1)^{\mathsf T}$ and write $G=p+J b$ on the torus with $b$ continuous. Then

$$
0=\int\det(G,dY)=\int\det(p,dY)-\int b\,d\tau .
$$

 Thus $\operatorname{dist}(b,A)\le 2K/\delta$, and subtracting $J$ times an approximant from $G$ gives an inverse of norm at most $(1+2K)/\delta+o(1)$. Existence of an individual inverse uses the closed bidisk gap and the character space of $A$, whose characters are evaluations by polynomial density. Dilation, polynomial approximation with slack in the gap and normal limits give the bounded analytic assertion. Conversely the corona bound supplies a uniform algebra inverse for the polynomial rows by dilation and scalar correction. It gives [(5.1.6)](#equation-every-annihilator-by-two-families-of-circles-a-sufficient-and-necessary-moment-estimate) since $h_N(0)=0$. In particular, for pairs it would suffice to have [(20.5.8)](stochastic-tests-and-representing-laws.md#equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements-2) for all origin probabilities. No reduction from [(5.1.7)](#equation-every-annihilator-by-two-families-of-circles-a-sufficient-and-necessary-moment-estimate-2) to arbitrary row lengths is used here.

<a id="part-every-annihilator-by-two-families-of-exact-location-of-the-additional-terms"></a>

#### (iii) Exact location of the additional terms

Take Fourier indices $|i|<N/2,\ j\le0$. For an analytic polynomial tensor $R$, the argument of [(20.5.10)](stochastic-tests-and-representing-laws.md#equation-a-uniform-bound-on-lifted-cusp-transitions-two-spectral-facts) now gives

<a id="equation-every-annihilator-by-two-families-of-circles-exact-location-of-the-additional-terms"></a>

$$
\widehat{R\nu_N}(i,j)=
          \widehat R(i,j)+\epsilon\widehat{R\,\bar w^N B_1}(i,j)
                 +\epsilon\widehat{R\,z^N\overline{A_1}}(i,j)
                 \quad (|i|<N/2,\ j\le0).
\tag{5.1.8}
$$

 The last term is identically zero because its first index is at least $N-d$. The displayed nontrivial error has positive first index, potentially as low as 1. All other nonconstant terms either have positive second index or have first index at least $N-d$. For instance the conjugate of $\bar w^N B_1$ has positive second index. In the other coordinate the analogous defect involves $A_1$. A simple size estimate using only the smallness of $\epsilon$ would be invalid. Taking $R=h_N$ leaves the entire low-frequency part of $q\,m_2$ by [(5.1.5)](#equation-every-annihilator-by-two-families-of-circles-a-weighted-difference-of-powers-5), while the first norm of $R$ stays $2\int P$ in the sampling law.

This is precisely where the proof of [(20.5.8)](stochastic-tests-and-representing-laws.md#equation-a-uniform-bound-on-lifted-cusp-transitions-laws-and-statements-2) needs a new input. In particular the mixed perturbations in [(20.5.19)](stochastic-tests-and-representing-laws.md#equation-bounded-inverse-moments-on-products-of-modulated-a-modulated-factor-2) leave a low rectangle unchanged. The terms [(5.1.4)](#equation-every-annihilator-by-two-families-of-circles-a-weighted-difference-of-powers-4) can enter that rectangle. Neither [(5.1.6)](#equation-every-annihilator-by-two-families-of-circles-a-sufficient-and-necessary-moment-estimate) nor the general corona conclusion has been proved here.

<a id="proposition-the-last-gap-analytic-moments-and-the-full-corona-estimate"></a>

### Proposition 5.1.2. The last gap, analytic moments and the full corona estimate

Use $\mathcal A=A(\mathbb D^2)$ and normalized Haar measures $m_1,m_2$. The row $F\in\mathcal A^{1\times m}$ satisfies $\delta\le |F|\le1$ on the full closed bidisk. Write

$$
z=t^N,\quad w=t^{N+1},\quad N\ge2,\qquad
 f(t)=F(z,w),\quad \Gamma=\langle N,N+1\rangle,\quad
                      d=N(N-1)-1 .
$$

 Use $H^\infty_\Gamma$ for bounded functions on the circle with Fourier support in $\Gamma$, identified with bounded analytic functions. Algebra polynomials in $z,w$ restrict to polynomials supported in $\Gamma$. The elementary symmetry

<a id="equation-the-last-gap-analytic-moments-and-the"></a>

$$
i\notin\Gamma\ \Longleftrightarrow\
                     d-i\in\Gamma\qquad(i\in\mathbb Z)
\tag{5.1.9}
$$

 was used in [§38.3(ii)](power-tests-and-norming-laws.md#subsection-rotation-bounds-powers-and-the-coefficient-at-the-last-gap). In fact for $i=qN+j,\ 0\le j<N$, membership is equivalent to $q\ge j$. For $d-i$ the corresponding pair is $(N-2-q,N-1-j)$. In particular $d$ is the largest gap and every integer $>d$ belongs to $\Gamma$.

<a id="part-the-last-gap-analytic-moments-and-a-criterion-for-all-row-lengths"></a>

#### (i) A criterion for all row lengths

Fix any $0<|a|\le1/2$, and let $\mu_N$ be the image on the torus of

<a id="equation-the-last-gap-analytic-moments-and-the-a-criterion-for-all-row-lengths"></a>

$$
p(t)\,dm_1(t),\qquad
                  p=1+a t^{-d}+\bar a t^d .
\tag{5.1.10}
$$

 It represents the origin by [(5.1.9)](#equation-the-last-gap-analytic-moments-and-the). The following estimate for these laws alone is equivalent to the full uniform bidisk corona estimate, for each fixed row length and all gaps. For each polynomial row in the stated class there are arbitrarily large $N$ with measurable columns such that

<a id="equation-the-last-gap-analytic-moments-and-the-a-criterion-for-all-row-lengths-2"></a>

$$
FZ=1,\qquad \|Z\|_{L^\infty(\mu_N)}\le K,\qquad
   \int h Z\,d\mu_N=0\quad(h\in\mathcal A,\ h(0,0)=0),
\tag{5.1.11}
$$

 with $K$ depending only on $m,\delta,a$. There is no requirement that $Z$ be analytic. The density in [(5.1.10)](#equation-the-last-gap-analytic-moments-and-the-a-criterion-for-all-row-lengths) is bounded above by two and, for $|a|<1/2$, bounded below by a positive constant. This does not allow use of the one-step product Haar estimate of [§20.4](stochastic-tests-and-representing-laws.md#section-analytic-moments-along-successive-transitions). The underlying Haar parameter is the circle of the curve and the largest gap grows quadratically.

Here is a direct proof. Write

$$
t^d=z^N\bar w=w^{N-1}\bar z .
$$

 Take a weak-star cluster point $Y$ of the measures $t^d Z\mu_N$ on the torus. The notation uses the one-to-one boundary parametrization. The unweighted curves converge weakly to $m_2$, by Fourier testing. Both $t^d$ and $t^{2d}$ times those unweighted laws tend to zero weak-star, because their exponents have quadratic order against every fixed Fourier test. Thus $\mu_N\to m_2$, $|Y|\le K m_2$ and $FY=a m_2$. For each fixed $j<0$ and any $i$, the $(i,j)$ Fourier coefficient of $Y$ vanishes. Indeed $t^d z^{-i}w^{-j}=z^{N-i}w^{-1-j}$ is a nonconstant analytic monomial for large $N$. For $i<0$ use the other representation instead. Consequently $Y/m_2$ is bounded analytic and division by $a$ gives a bidisk inverse of norm $\le K/|a|$. The same proof only needs the indicated individual moments to tend to zero along the sequence. Conversely a bounded analytic corona bound gives uniform algebra inverses for polynomial rows by dilation and scalar correction, hence [(5.1.11)](#equation-the-last-gap-analytic-moments-and-the-a-criterion-for-all-row-lengths-2). The standard polynomial approximation with slack and normal limits extends the forward implication to bounded analytic rows.

There is also a version with $w^N=z^N$, Haar in $z$ and uniform roots. Replace $t^d$ in the preceding argument by $v=z^{N-1}\bar w=w^{N-1}\bar z$, and use the weight $1+a\bar v+\bar a v$. The perturbed law represents zero. The frequencies of $\bar v$ times the uniform law are $(1-N+kN,1-kN)$, all strictly mixed for $N\ge2$, and similarly for $v$. For $N>2$, $v$ and $v^2$ times the uniform laws tend to zero by their growing total degrees. These observations give the identical weak-limit proof. Thus even a single high harmonic on the uniform family of lines suffices.

For comparison, [(5.1.10)](#equation-the-last-gap-analytic-moments-and-the-a-criterion-for-all-row-lengths) with a fixed nonzero $a$ is not asserted to be a member of the small-degree, slowly growing envelope in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies). The equivalent problem [(5.1.11)](#equation-the-last-gap-analytic-moments-and-the-a-criterion-for-all-row-lengths-2) is a stronger type of test than a constant-target quadratic estimate on such laws.

<a id="part-the-last-gap-analytic-moments-and-exact-finite-duality-and-a-shift"></a>

#### (ii) Exact finite duality and a shift

Let $k>0$ be any gap and use $p=1+a t^{-k}+\bar a t^k,\ 0<|a|\le1/2$. Fix any $Z$ satisfying the corresponding [(5.1.11)](#equation-the-last-gap-analytic-moments-and-the-a-criterion-for-all-row-lengths-2), write $c=\int pZ\,dm_1$, so $f(0)c=1$. Then

<a id="equation-the-last-gap-analytic-moments-and-the-exact-finite-duality-and-a-shift"></a>

$$
U=t^d(pZ-c)\in (H^\infty_\Gamma)^m .
\tag{5.1.12}
$$

 Precisely, the forbidden coefficients of $U$ are indexed by $d-\Gamma$, by [(5.1.9)](#equation-the-last-gap-analytic-moments-and-the). Their vanishing is exactly the system of analytic moments including the constant after centering. Conversely, this support condition gives the moments. Moreover

<a id="equation-the-last-gap-analytic-moments-and-the-exact-finite-duality-and-a-shift-2"></a>

$$
fU=a t^{d-k}
                  +t^d(1-fc)+\bar a t^{d+k},
\tag{5.1.13}
$$

 where the last two terms together have support strictly above $d$. Multiplying those two terms by an ordinary disk corona inverse $Y$ of $f$, of norm $\le C_{m,\delta}$, gives a solution supported above $d$. Write $C_f(s)$ for the least bounded semigroup solution norm for target $t^s,\ s\in\Gamma$, and $M_f(p)$ for the infimum bound in [(5.1.11)](#equation-the-last-gap-analytic-moments-and-the-a-criterion-for-all-row-lengths-2) for this $p$. It follows that

<a id="equation-the-last-gap-analytic-moments-and-the-exact-finite-duality-and-a-shift-3"></a>

$$
|a|\, C_f(d-k)\le C_{m,\delta}(1+M_f(p)).
\tag{5.1.14}
$$

 Use $|c|\le M_f(p)$ up to slack, and $\|p\|_\infty\le2$. This direction holds even if $p$ vanishes.

If $|a|<1/2$, the reverse estimate is immediate. Choose $c=f(0)^*/|f(0)|^2$ and $U$ solving [(5.1.13)](#equation-the-last-gap-analytic-moments-and-the-exact-finite-duality-and-a-shift-2) by adding the solution supported above $d$ to $a$ times a semigroup solution for $t^{d-k}$. Then $Z=(c+t^{-d}U)/p$ works, with bound

<a id="equation-the-last-gap-analytic-moments-and-the-exact-finite-duality-and-a-shift-4"></a>

$$
M_f(p)\le \frac{C_{m,\delta}}{1-2|a|}
                              (1+|a| C_f(d-k)).
\tag{5.1.15}
$$

 For $k\ge\kappa d,\ \kappa>0$, the denominator can be replaced by a constant depending only on $\kappa$, **including at** $|a|=1/2$. To see this factor $p=|1+b t^k|^2/(1+|b|^2)$ with $|b|\le1$ and $\bar b/(1+|b|^2)=a$. For $L=\lfloor d/k\rfloor+1$ put $\Phi=(1-(-b t^k)^L)^2$. Then $1-\Phi$ has support strictly above $d$, and $|\Phi|\le 2L^2 p$ by the finite geometric sum. Define

$$
Z=\frac{\Phi(c+t^{-d}U)}p+(1-\Phi)Y .
$$

 Use any bounded interpretation on the null set of zeros. It solves $fZ=1$, with the required bound. Indeed $pZ=\Phi(c+t^{-d}U)+(1-\Phi)pY$ differs from $c+t^{-d}U$ only at strictly positive frequencies. Hence all moments are preserved.

<a id="part-the-last-gap-analytic-moments-and-a-uniform-range-for-every-single-gap-below-the-top"></a>

#### (iii) A uniform range for **every** single gap below the top

For any $0<\theta<1$, all $k\le(1-\theta)d$ that are gaps and all $|a|\le1/2$, one has

<a id="equation-the-last-gap-analytic-moments-and-the-a-uniform-range-for-every-single"></a>

$$
\boxed{\quad M_f(p)\le C_{m,\delta,\theta}.\quad}
\tag{5.1.16}
$$

 The same holds for convex mixtures of these probabilities with the moments normalized to $f(0)^*/|f(0)|^2$. This includes harmonics of quadratic order and densities touching zero.

Here are the spectral details. Write $d-k=N i+(N+1)j$, $i,j\ge0$. Since $d-k<d$, one has $i+j\le N-2$. The representations

$$
t^k=z^{N-i}w^{-1-j}=z^{-1-i}w^{N-1-j}
$$

 show that among all nonconstant frequencies $(r,s)$ of the weighted curve law the positive first indices are at least $h_z=\min(N-i,1+i)$. The positive second indices are at least $h_w=\min(N-1-j,1+j)$. Indeed the indices solve $Nr+(N+1)s=0,\pm k$, and the translation vector is $(N+1,-N)$. They are all strictly mixed. If $i\ge j$, use the first coordinate. If $j>i$, use the second. In the chosen coordinate let $h$ be the corresponding minimum and let $A_0=N$ or $N+1$ be its parameter exponent. Then

<a id="equation-the-last-gap-analytic-moments-and-the-a-uniform-range-for-every-single-2"></a>

$$
k/A_0\le C_\theta h .
\tag{5.1.17}
$$

 For example when $i\ge j$, $k/N<N-i$, $i\ge\theta d/(2(N+1))$, and $d/N\le 4(1+i)/\theta$. When $j>i$, $k/(N+1)<N-1-j$, with the analogous estimate from $j\ge\theta d/(2(N+1))$.

Use [Proposition 20.5.2(ii)](stochastic-tests-and-representing-laws.md#part-a-uniform-bound-on-lifted-cusp-two-spectral-facts)–[Proposition 20.5.2(v)](stochastic-tests-and-representing-laws.md#part-a-uniform-bound-on-lifted-cusp-bounding-the-pairing), with the chosen coordinate first, cutoff scale $h$ and $x=y=0,\ P=A=1$. To spell out why this applies beyond the original degree assumption there, [(20.5.10)](stochastic-tests-and-representing-laws.md#equation-a-uniform-bound-on-lifted-cusp-transitions-two-spectral-facts) holds for first index $\le h/2$, second $\le0$, by the lower bound for the positive first indices. With the disk auxiliary inverse in $t$, the small row measure of [(20.5.11)](stochastic-tests-and-representing-laws.md#equation-a-uniform-bound-on-lifted-cusp-transitions-two-spectral-facts-2) has no coefficients at first index $<-C_\theta h$, second $\le0$, by [(5.1.17)](#equation-the-last-gap-analytic-moments-and-the-a-uniform-range-for-every-single-2) and analytic support on the parameter disk before multiplication by $p$. Thus [(20.5.12)](stochastic-tests-and-representing-laws.md#equation-a-uniform-bound-on-lifted-cusp-transitions-two-spectral-facts-3) holds at scale $h$. The second marginal is Haar, there is no remainder, and [(20.5.13)](stochastic-tests-and-representing-laws.md#equation-a-uniform-bound-on-lifted-cusp-transitions-an-auxiliary-hardy-inverse-centered-at)–[(20.5.17)](stochastic-tests-and-representing-laws.md#equation-a-uniform-bound-on-lifted-cusp-transitions-bounding-the-pairing) use exactly these properties. This proves [(5.1.16)](#equation-the-last-gap-analytic-moments-and-the-a-uniform-range-for-every-single) with the prescribed center. For mixtures use linearity of [(20.5.17)](stochastic-tests-and-representing-laws.md#equation-a-uniform-bound-on-lifted-cusp-transitions-bounding-the-pairing) or condition the solutions.

Combining [(5.1.16)](#equation-the-last-gap-analytic-moments-and-the-a-uniform-range-for-every-single) for $\theta=1/2$ with the cutoff $\Phi$ above proves the **uniform** estimate on the whole range

<a id="equation-the-last-gap-analytic-moments-and-the-a-uniform-range-for-every-single-3"></a>

$$
M_f(1+a t^{-k}+\bar a t^k)\le C_{m,\delta}
                                  (1+|a| C_f(d-k)).
\tag{5.1.18}
$$

 Together [(5.1.14)](#equation-the-last-gap-analytic-moments-and-the-exact-finite-duality-and-a-shift-3) and [(5.1.18)](#equation-the-last-gap-analytic-moments-and-the-a-uniform-range-for-every-single-3) give a finite comparison with no lower bound on the density. The difficult case $k=d$ corresponds exactly to $C_f(0)$. Sublogarithmic estimates for the shifted costs are consistent with these identities but do not bound the top case uniformly.

<a id="part-the-last-gap-analytic-moments-and-a-lossless-version-at-a-zero-of-the-density"></a>

#### (iv) A lossless version at a zero of the density

Set $v=t^d,\ p=1+\Re v=|1+v|^2/2$, and $\Gamma'=\Gamma\cup\{d\}$. For this weight the bounded functions with analytic moments in [(5.1.11)](#equation-the-last-gap-analytic-moments-and-the-a-criterion-for-all-row-lengths-2) are **exactly** $H^\infty_{\Gamma'}$ on the parameter circle. In fact

$$
vpZ=(1+v)^2Z/2 .
$$

 By [(5.1.12)](#equation-the-last-gap-analytic-moments-and-the-exact-finite-duality-and-a-shift), the condition is precisely that this product be supported in $\Gamma'$. Conversely its coefficient at $d$ is $\int pZ$, so no further condition is imposed at $d$. Multiplication by $(1+v)^2$ preserves this support. If the product has the stated support, divide by $(1+rv)^2$, $0<r<1$, using the absolutely convergent series with powers of $v$. The ratio $|1+v|^2/|1+rv|^2\le1/r$ tends to 1 almost everywhere. Dominated convergence of the complex products proves the claimed support of $Z$. This is an equality of function classes up to null sets, since $p>0$ almost everywhere.

If $fZ=1$, then $f(0)\widehat Z(d)=0$, by the semigroup and [(5.1.9)](#equation-the-last-gap-analytic-moments-and-the). Subtract

$$
t^d\big(I-Y f\big)\widehat Z(d)
$$

 from $Z$, where $Y$ is any ordinary bounded disk inverse. This leaves an inverse, kills exactly the coefficient at $d$ below the conductor and costs at most $(1+C_{m,\delta})\|Z\|_\infty$ in the correction. Thus the last-gap moment condition is literally the bounded semigroup problem with at most one additional coefficient.

There is a different identity in the Hilbert norm. Multiplication by $(1+v)/\sqrt2$ is a unitary map from $L^2(p\,dm_1)$ onto $L^2(dm_1)$. It carries the closure of the semigroup polynomials exactly onto

<a id="equation-the-last-gap-analytic-moments-and-the-a-lossless-version-at-a-zero"></a>

$$
\{u\in H^2_{\Gamma'}:\widehat u(d)=\widehat u(0)\}.
\tag{5.1.19}
$$

 Inclusion follows from the coefficients. The range contains the full closed tail $t^{d+1}H^2$, since $(1+v)/(1+rv)\to1$ boundedly almost everywhere, and multiplication by $(1+rv)^{-1}$ preserves that tail. The low coefficients of the claimed range are then obtained by polynomials and removal of the tail. In particular the quadratic target 1 becomes $(1+v)/\sqrt2$, and all multipliers by semigroup algebra functions are unchanged. Formula [(5.1.19)](#equation-the-last-gap-analytic-moments-and-the-a-lossless-version-at-a-zero) is not a bounded moment assertion.

<a id="part-the-last-gap-analytic-moments-and-simultaneous-and-isometric-lifting-of-signed-measures"></a>

#### (v) Simultaneous and isometric lifting of signed measures

Write $\lambda_N$ for the image of unweighted circle Haar and again $\mu_N=p\lambda_N$ for $p=1+\Re(t^d)$. Let $q$ be a scalar or vector trigonometric polynomial on the two-torus with $q m_2\perp\mathcal A$ coefficientwise. For sufficiently large $N$ there exists a single function $b_N$ in the $L^1(\mu_N)$ closure of the corresponding algebra polynomials vanishing at zero with

<a id="equation-the-last-gap-analytic-moments-and-the-simultaneous-and-isometric-lifting-of-signed"></a>

$$
b_N\,\mu_N=q\,\lambda_N,\qquad
       \int|b_N|\,d\mu_N=\int|q|\,d\lambda_N
                             \longrightarrow\int|q|\,dm_2 .
\tag{5.1.20}
$$

 The solution is $b_N=q/p$, with $q$ evaluated on the curve. Indeed each frequency $(i,j)$ of $q$ has $i>0$ or $j>0$. If $j>0$ then $v z^i w^j=z^{N+i}w^{j-1}$, and if $i>0$ then $v z^i w^j=z^{i-1}w^{N-1+j}$. These are nonconstant analytic monomials for large $N$. Thus $v q$ has support in $\Gamma\setminus\{0\}$, and so does $v^k q$ for every $k\ge1$, by the conductor. The uniformly converging series

$$
b_{N,r}=\frac{2v q}{(1+rv)^2},
                              \qquad 0<r<1
$$

 therefore uses only restrictions of polynomials vanishing at the origin. Here the series is taken on the parameter circle. Furthermore

$$
p b_{N,r}=\frac{(1+v)^2}{(1+rv)^2}q\to q
                         \quad\text{in }L^1(dm_1)
$$

 by the same bound as above. This proves [(5.1.20)](#equation-the-last-gap-analytic-moments-and-the-simultaneous-and-isometric-lifting-of-signed), using weak convergence of $\lambda_N$ for the norm limit. For the family $w^N=z^N$ the same proof applies with $v=z^{N-1}\bar w=w^{N-1}\bar z$. Here $v^2=z^{N-2}w^{N-2}$, and for $N$ larger than the degree plus two, $v^2 q$ is a sum of nonconstant analytic monomials. Higher powers follow from the even and odd cases.

For an arbitrary finite-dimensional vector measure $\tau\perp\mathcal A$, convolve by product Fejér kernels and then choose a diagonal in [(5.1.20)](#equation-the-last-gap-analytic-moments-and-the-simultaneous-and-isometric-lifting-of-signed). The vector measures $b_N\mu_N$ converge weak-star to $\tau$, their variations to $|\tau|$ weak-star and their norms to $\|\tau\|_{\rm TV}$, by positivity of the smoothing and the variation argument of [(5.1.1)](#equation-every-annihilator-by-two-families-of-circles-a-weighted-difference-of-powers). Approximating the $b_N$ in the indicated first norms allows actual polynomial multipliers with the same conclusions. For polynomial densities $q$, all components in [(5.1.20)](#equation-the-last-gap-analytic-moments-and-the-simultaneous-and-isometric-lifting-of-signed) use the same scalar multiplier $1/p$. In particular pointwise linear relations with the data that hold for $q$ hold for $b_N$ on the curve. This avoids separate decompositions in coordinates and preserves the Euclidean total variation.

As a consequence, the unit ball of scalar annihilators is exactly the weak-star closed hull of the tests $b_N\mu_N$ with $b_N$ analytic polynomial vanishing at zero and first norm at most one. One may discard any finite number of these laws. The inclusion into the annihilator ball is immediate by representation. The other inclusion follows by the lossless limit and normalization. This gives a second, sharper answer to the signed decomposition issue, with varying origin laws. It does not contradict [(4.3.27)](extremal-probabilities.md#equation-one-exceptional-set-for-every-fixed-bound-simultaneous-separation), which concerns the more restricted processes of [§20.4](stochastic-tests-and-representing-laws.md#section-analytic-moments-along-successive-transitions).

The single family [(5.1.10)](#equation-the-last-gap-analytic-moments-and-the-a-criterion-for-all-row-lengths) at $a=1/2$ also gives the equivalence for **all** row lengths between the full uniform corona estimate and existence of uniformly bounded inverses with analytic moments for all origin laws. The new direction uses just [(5.1.11)](#equation-the-last-gap-analytic-moments-and-the-a-criterion-for-all-row-lengths-2), with no assumption of a priori analyticity. The converse is immediate from an algebra inverse. No uniform proof of [(5.1.11)](#equation-the-last-gap-analytic-moments-and-the-a-criterion-for-all-row-lengths-2) for this family, or of the equivalent unrestricted inverse estimate, has been obtained here.

<a id="proposition-inner-scalar-tests-for-the-last-gap"></a>

### Proposition 5.1.3. Inner scalar tests for the last gap

A bounded analytic formulation of the first norm version of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies), including the concentrated weights. Use [§3.1](finite-budgets-and-relaxed-moments.md#section-first-and-second-norms-at-fixed-cost), especially [(3.1.2)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-2), [(3.1.8)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-a-first-norm-question-on-the-2), and the notation of [Theorem 11.4.7](semigroup-curves-and-concentrated-measures.md#theorem-reciprocal-matrices-for-the-weighted-semigroup-test). The support in the disk algebra and the gap on the original bidisk row are separate hypotheses throughout.

<a id="part-inner-scalar-tests-for-the-last-the-coefficient-optimization"></a>

#### (i) The coefficient optimization

Fix $N\ge2,\ \Gamma=\langle N,N+1\rangle,\ c=N(N-1),\ d=c-1$. The last gap is $d$; more precisely $j\notin\Gamma$ if and only if $d-j\in\Gamma$ for all integers $j$. Use $f(t)=F(t^N,t^{N+1})$ with $\delta\le |F|\le1$ on the closed bidisk. Let $p=|a|^2$ be a positive trigonometric polynomial of mean one with outer factor $a$, zero-free on the closed disk. We can allow any degree of $p$ for the finite tests. On the circle put

$$
\Theta=t^d\bar a/a,\qquad t^d p=\Theta a^2 .
$$

 The modulus of $\Theta$ equals one. If $\deg p\le d$ it is a finite Blaschke product of degree $d$, by its zeros at zero and the reflections of the zeros of $a$.

Write $H^\infty_\Gamma$ for the bounded analytic functions with all gap coefficients zero. For scalar Schur $B$ put

<a id="equation-inner-scalar-tests-for-the-last-gap-the-coefficient-optimization"></a>

$$
\begin{aligned}
  m_a(B)&=[t^d](a^2 B),\\
  e_a(B)&=\inf\{\|E\|_\infty:
      E\in(H^\infty)^{1\times m},\
                         a^2(Bf-E)\in (H^\infty_\Gamma)^{1\times m}\},\\
  M_K&=\sup_{\|B\|_\infty\le1} \{|m_a(B)|-K e_a(B)\}.
 \end{aligned}
\tag{5.1.21}
$$

 Here $B$ ranges in $H^\infty$. We have $|m_a(B)|\le1$ and $0\le M_K\le1$. Let $D_K$ denote the **single** first norm infimum at this $N,F,p$ as on the right of [(3.1.8)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-a-first-norm-question-on-the-2). Use a disk column $q$ with $fq=1,\ \|q\|_\infty\le C$ for one common $C\ge1$, by the ordinary disk corona theorem. No gap support is required of $q$. Then

<a id="equation-inner-scalar-tests-for-the-last-gap-the-coefficient-optimization-2"></a>

$$
\boxed{\qquad
               M_K\le D_K\le M_{K/(1+C)-2}
                            \quad (K>2(1+C)).
                       \qquad}
\tag{5.1.22}
$$

 One can replace $1+C$ by $C$ in this bound, as shown below.

In [(5.1.21)](#equation-inner-scalar-tests-for-the-last-gap-the-coefficient-optimization) the optimizing $B$ can be required to be a finite Blaschke product of degree at most $d$, and both extrema are attained. For every prescribed divergent envelope in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies), using all the inherited tests,

<a id="equation-inner-scalar-tests-for-the-last-gap-the-coefficient-optimization-3"></a>

$$
\boxed{\qquad
    B_z^2=\lim_{\epsilon\downarrow0}\sup_{\substack{N,F,p,B\\
                                       e_a(B)\le\epsilon}}
                        |m_a(B)| .
                \qquad}
\tag{5.1.23}
$$

 Here $B$ is such a finite Blaschke product. One may take $N$ arbitrarily large, and fix the envelope $L(N)=N^{1/4}$ so that $\deg p=o(c)$. The limit on the right can equivalently use all Schur functions.

<a id="part-inner-scalar-tests-for-the-last-proof-of-the-finite-comparison"></a>

#### (ii) Proof of the finite comparison

By separating 1 from the image of the first norm ball of columns in $L^1(p\,dm)$, the distance is

$$
D_K=\sup_{|Z|\le1}
        \left(\Re\int Zp\,dm-K\alpha(Z)\right),
 \quad \alpha(Z)=\sup_{\int|G|p\,dm\le1}
                                 |\int Z fG p\,dm|.
$$

 Here $G$ is an algebra column supported in $\Gamma$. Take the norm closure where necessary. Dual functions use bilinear pairing, with the real part in separation. By Hahn–Banach there is a measurable row $V$ of norm at most $\alpha(Z)$ such that $(Z f-V)p$ annihilates these columns. For any bounded row $v$,

$$
\int v G\,dm=0\ \text{for all such }G
               \quad\Longleftrightarrow\quad
             t^d v\in (H^\infty_\Gamma)^{1\times m}
$$

 entrywise. Indeed the forbidden indices $j$ of $t^d v$ are exactly those with $d-j\in\Gamma$, including negative $j$. This uses $d=c-1$, not $d+N$.

For the lower bound take $Z=B/\Theta$, up to a constant phase. Its integral against $p$ is $m_a(B)$. For any feasible $E$, the choice $V=E/\Theta$ gives

$$
t^d(Z f-V)p=a^2(B f-E).
$$

 Thus $\alpha(Z)\le e_a(B)$, proving $M_K\le D_K$.

Conversely choose $Z,V$ as above, write $\alpha=\alpha(Z)$, and put

$$
T=\Theta(Z f-V)\in a^{-2}(H^\infty_\Gamma)^{1\times m},
       \quad H=Tq,\qquad B=H/(1+C\alpha).
$$

 All three functions $T,H,B$ are bounded analytic by invertibility of $a$. On the circle

$$
|H-\Theta Z|\le C\alpha,\qquad
           H f-T=\Theta V(1-q f),\quad
                       \|H f-T\|_\infty\le(1+C)\alpha .
$$

 In fact $\|1-q f\|\le C$ pointwise. In length one it vanishes. In higher length choose coordinates with $f=(|f|,0,\ldots,0)$ and $q=(1/|f|,q')^t$. The norm of the displayed complementary projection is $\sqrt{1+|f|^2|q'|^2}=|f||q|\le C$. Consequently

$$
e_a(B)\le C\alpha/(1+C\alpha),\qquad
       \Re\int Zp\,dm\le |m_a(B)|+2 C\alpha .
$$

 For the second bound use the first circle inequality, $\int p=1$, and $|m_a(B)|\le1$. Subtract $K\alpha$ and take the supremum, proving [(5.1.22)](#equation-inner-scalar-tests-for-the-last-gap-the-coefficient-optimization-2) even with the improved constant.

<a id="part-inner-scalar-tests-for-the-last-finite-jets-and-inner-completion"></a>

#### (iii) Finite jets and inner completion

The constraints on $B,E$ use just coefficients through degree $d$, since $f,a^2$ are analytic and all larger indices belong to $\Gamma$. Extrema are attained by compactness on smaller disks, using $E=B f$ for the a priori bound of one. At a maximizing pair we may modify $B$ by adding a complex multiple of $a^{-2}$ at the level of its first $c$ coefficients. Neither $m_a(B)$ nor the gap constraints change because $d>0$ and $f$ has support in $\Gamma$.

For precision let $\mathcal S_d$ be the compact convex set of first $c$ scalar Schur coefficients. It has interior, since small polynomial coefficients suffice. Moving along the indicated nonzero complex direction to the boundary of this set therefore yields a maximizing boundary jet. Any such jet is realized by a finite Blaschke product of degree at most $d$. To see this, if the constant term $b$ has modulus one the function is constant. Otherwise apply the Schur step

$$
h\longmapsto \frac{h-b}{t(1-\bar b h)} .
$$

 This is Schur by Schwarz, and the inverse is $g\mapsto (b+t g)/(1+\bar b t g)$. On truncated coefficients the two transformations, keeping $b$ as a parameter, are mutually continuous with continuous inverse for $|b|<1$. Thus an interior shorter jet would give an interior original jet. Induct on $d$, using the scalar unit circle for $d=0$; each inverse step increases the Blaschke degree by one. This also shows there exist feasible inner functions with $e_a(B)=0$ by starting from the zero jet and the same direction.

For any fixed tolerance in [(5.1.23)](#equation-inner-scalar-tests-for-the-last-gap-the-coefficient-optimization-3), the constrained maximum in the jet set can likewise be attained on the boundary by the same modification. Write $A(\epsilon)$ for the supremum of these maxima over the tests. Then

$$
A(\epsilon)-K\epsilon\le\sup M_K
                      \le\max(A(\epsilon),1-K\epsilon).
$$

 First take $\epsilon\downarrow0$ at fixed $K$ for the lower bound, and $K\to\infty$ at fixed $\epsilon$ for the upper bound. Now [(5.1.22)](#equation-inner-scalar-tests-for-the-last-gap-the-coefficient-optimization-2) and the first norm theorem [(3.1.8)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-a-first-norm-question-on-the-2) give exactly [(5.1.23)](#equation-inner-scalar-tests-for-the-last-gap-the-coefficient-optimization-3). This proof does not use any lower bound on $p$ common to the family.

<a id="part-inner-scalar-tests-for-the-last-simultaneous-smallness-on-both-sides-of-a-form"></a>

#### (iv) Simultaneous smallness on both sides of a form

Use $S,X_a,u,\mathcal C,R_a(f)$ of [(11.4.48)](semigroup-curves-and-concentrated-measures.md#equation-reciprocal-matrices-for-the-weighted-semigroup-test-the-finite-matrix-and-the-budget), [(11.4.52)](semigroup-curves-and-concentrated-measures.md#equation-reciprocal-matrices-for-the-weighted-semigroup-test-the-reciprocal-space-and-a-scalar). Thus $S$ is the forward shift truncated at degree $d$, $X_a=a(S)X$ where $X$ uses just indices of $\Gamma$, $u=P_{\le d}a$, and $\mathcal C y=t^d\bar y$ is the antilinear reversal. On $X_a$ consider the complex bilinear form

$$
D_B(x,y)=[t^d](Bxy)=\langle B(S)x,\mathcal C y\rangle .
$$

 Its norm is at most one, it is symmetric, and for $j\in\Gamma$ it satisfies $D_B(S^jx,y)=D_B(x,S^jy)$. The two independent tests are

<a id="equation-inner-scalar-tests-for-the-last-gap-simultaneous-smallness-on-both-sides-of"></a>

$$
D_B(u,u)=m_a(B),\qquad
  |D_B(R_a(f)v,y)|\le e_a(B)\|v\|\,\|y\|
                               \quad(v\in X_a^m,\ y\in X_a).
\tag{5.1.24}
$$

 Indeed write $v_i=P_{\le d}(a v_i^0)$ and $y=P_{\le d}(a y^0)$ with the superscripted inputs supported in $\Gamma$. Replace $B f$ by $E$ in the coefficient of $B f v y$ since $a^2(B f-E)$ is supported in $\Gamma$ and so is $v_i^0 y^0$. Use Cauchy–Schwarz. Symmetry gives the reversed test. The associated linear matrix is $P_{\mathcal C X_a} B(S)|_{X_a}$ with range in $\mathcal C X_a=X_{1/a}^{\perp}$, not in $X_a^\perp$.

In fact allow **any** bilinear form $D$ of norm at most one satisfying both smallness tests of [(5.1.24)](#equation-inner-scalar-tests-for-the-last-gap-simultaneous-smallness-on-both-sides-of) with a bound $\epsilon$. No shift or symmetry requirement is needed in the next conclusion. With $P_h=\mathbf1_{[0,h]}((R_a(f)R_a(f)^*)^{1/2})$, we have

<a id="equation-inner-scalar-tests-for-the-last-gap-simultaneous-smallness-on-both-sides-of-2"></a>

$$
|D(u,u)|\le\|P_hu\|^2+2\epsilon/h,\qquad
    |D(u,u)|\le e_L^2+2L\epsilon ,
\tag{5.1.25}
$$

 where $e_L=\inf_{\|v\|\le L}\|u-R_a(f)v\|$. Indeed for $r=u-R_a(f)v$ subtract $D(r,r)$ using $D(R_a(f)v,u)+D(r,R_a(f)v)$. This costs at most $2\epsilon\|v\|$ when $\|r\|\le1$. Use a minimizer or the solution for the part above $h$. By [(11.4.50)](semigroup-curves-and-concentrated-measures.md#equation-reciprocal-matrices-for-the-weighted-semigroup-test-the-finite-matrix-and-the-budget-3), [(5.1.23)](#equation-inner-scalar-tests-for-the-last-gap-the-coefficient-optimization-3) and [(5.1.24)](#equation-inner-scalar-tests-for-the-last-gap-simultaneous-smallness-on-both-sides-of), the limiting supremum of $|D(u,u)|$ as $\epsilon\downarrow0$ is **again** $B_z^2$. Thus in the worst limit it makes no difference whether one uses general forms small on both sides, shift intertwining symmetric forms, or the special $D_B$ with the uniform analytic error in [(5.1.21)](#equation-inner-scalar-tests-for-the-last-gap-the-coefficient-optimization). This equality of suprema is not a lifting assertion for an individual form.

<a id="part-inner-scalar-tests-for-the-last-near-equality-and-the-reversal"></a>

#### (v) Near equality and the reversal

Suppose $B_z>0$ and take tests in [(5.1.23)](#equation-inner-scalar-tests-for-the-last-gap-the-coefficient-optimization-3) with $e_a(B)\le\epsilon_j\downarrow0$, $m_a(B)\to B_z^2$ real nonnegative, rotating $B$ as needed. Take $h_j\to0$ with $\epsilon_j/h_j\to0$. One can arrange $N_j\to\infty,\ \deg p_j=o(c_j)$. Put $x=P_{h_j}u$. By [(5.1.25)](#equation-inner-scalar-tests-for-the-last-gap-simultaneous-smallness-on-both-sides-of-2) and [(11.4.50)](semigroup-curves-and-concentrated-measures.md#equation-reciprocal-matrices-for-the-weighted-semigroup-test-the-finite-matrix-and-the-budget-3),

<a id="equation-inner-scalar-tests-for-the-last-gap-near-equality-and-the-reversal"></a>

$$
\|x\|\to B_z,\qquad
   \|R_a(f)^*x\|\le h_j\|x\|,\quad
   \langle u,x\rangle=\|x\|^2,\qquad
                \|B x-t^d\bar x\|_{L^2(dm)}\to0 .
\tag{5.1.26}
$$

 The last norm uses the **untruncated product**. Indeed $D_B(x,x)=D_B(u,u)+o(1)$ from the same subtraction. Since $|B|=1$ on the circle, expanding the last square gives $2\|x\|^2-2\Re D_B(x,x)$. When $\deg p\le d$ the original moment also gives $u\perp S^N X_a$, by [(11.4.51)](semigroup-curves-and-concentrated-measures.md#equation-reciprocal-matrices-for-the-weighted-semigroup-test-the-finite-matrix-and-the-budget-4). All statements are simultaneous for this family.

A direct finite-budget comparison useful for context is $D_{2L}\le b_L^2$ at a single weight in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies). For $\|G\|_2\le L$ with residual $r=1-fG$, use $G(1+r)$, whose residual is $r^2$ and first norm at most $L(1+\|r\|_2)$. Use a minimizing sequence with $\|r\|_2\le1$, or the zero column if necessary. The opposite estimate from [(3.1.2)](finite-budgets-and-relaxed-moments.md#equation-first-and-second-norms-at-fixed-cost-2) of the finite budget theorem concerns the **worst law**, which is essential in that proof.

The coefficient estimate $|m_a(B)|=o(1)$ uniformly under $e_a(B)=o(1)$ for the inherited data is still missing. Only then would [(5.1.23)](#equation-inner-scalar-tests-for-the-last-gap-the-coefficient-optimization-3) give the non-strict endpoint.

<a id="proposition-a-moving-interior-zero-at-the-last-gap"></a>

### Proposition 5.1.4. A moving interior zero at the last gap

A counterexample to replacing the full parent gap in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) by any of several weaker assumptions. It also checks [(5.1.21)](#equation-inner-scalar-tests-for-the-last-gap-the-coefficient-optimization)–[(5.1.26)](#equation-inner-scalar-tests-for-the-last-gap-near-equality-and-the-reversal) on concentrated admissible densities. **The rows have a common zero inside the bidisk.** No counterexample to the stated corona estimate is obtained.

<a id="part-a-moving-interior-zero-at-the-uniform-gaps-that-are-retained"></a>

#### (i) Uniform gaps that are retained

Fix $0<\alpha<1$. For integers $l\to\infty$ let

$$
\beta=1-1/l,\quad L=l^2,\quad
 B_b(x)=\frac{b-x}{1-bx},\qquad
 F=\frac1{\sqrt2}\big(B_\alpha(z),B_\beta(w)\big).
$$

 Use $N\ge 2L+2$, and let $z=t^N,\ w=t^{N+1}$ on the disk. This parent has norm at most one and norm one on the entire distinguished boundary. It has both of the following properties with a fixed positive gap depending only on $\alpha$, for all sufficiently large $l$.

- There is a gap on **both boundary faces** $|z|=1$ or $|w|=1$, on the two axes and on the whole region $|w|\le |z|$, in particular on the entire restricted disk.

- For each fixed $r<1$, the same gap holds on the entire region $|w|\le r$ once $l$ is sufficiently large depending on $r$.

Indeed $B_\beta(w)\to1$ uniformly on every such smaller disk. Split $|w|\le |z|$ at $|z|=(1+\alpha)/2$ and use a lower bound on $|B_\alpha|$ on the outer annulus. At $z=0$ use $\alpha>0$, and on either face the corresponding entry has modulus $1/\sqrt2$. The missing hypothesis is precisely the full parent gap, since $F(\alpha,\beta)=0$.

<a id="part-a-moving-interior-zero-at-the-a-concentrated-inherited-weight"></a>

#### (ii) A concentrated inherited weight

For $0<b<1$ set $X_b(x)=\sum_{i=0}^L b^i x^i$, which has no zeros on the closed disk. Write

$$
c_\beta=\left(\frac{1-\beta^2}{1-\beta^{2(L+1)}}\right)^{1/2},
 \quad a(t)=c_\beta X_\beta(w),\quad
    \rho(z,w)=c_\beta^2 |X_\beta(w)|^2,\qquad p=|a|^2 .
$$

 The density is strictly positive of mean one in $w$ and independent of $z$, hence $\rho m_2\in\mathcal P_z$. For all sufficiently large $l$, its values are between $c/l$ and $C l$ for absolute positive constants. This follows from $X_\beta=(1-(\beta w)^{L+1})/(1-\beta w)$, $\beta^{L+1}\le e^{-l}$. Its degree is $L<N$. For any prescribed divergent envelope $M(N)$ in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) one can take $N$ sufficiently large at every $l$ for all its bounds, even with $L/N\to0$.

The tail probability in [(11.1.10)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-the-order-of-the-choices-2) tends to one for every fixed threshold. Indeed for the $N$ roots at each first coordinate the weights are $\rho/N$, and the equal cells carry one root each with half-open endpoints. On the arc $|\arg w|\le l^{-3/4}$, the density is at least $c\sqrt l$. The integrated probability of its complement is $O(l^{-1/4})$, by the usual elementary bound $C l^{-1}/(l^{-2}+|\arg w|^2)$ and the fact that the unweighted marginal in $w$ is Haar. This proves the claim.

<a id="part-a-moving-interior-zero-at-the-an-explicit-test-of-degree-d"></a>

#### (iii) An explicit test of degree d

Write $d=N(N-1)-1,\ X=X_\alpha(z),\ f=F(z,w)$ on the circle. Define

$$
B=t^d\frac{\overline{a X}}{aX}.
$$

 The degree of $aX$ is at most $L(2N+1)\le d$, and its zeros are exterior. Thus $B$ is a finite Blaschke product of degree $d$. The coefficient in [(5.1.21)](#equation-inner-scalar-tests-for-the-last-gap-the-coefficient-optimization) is

<a id="equation-a-moving-interior-zero-at-the-last-an-explicit-test-of-degree-d"></a>

$$
m_a(B)=\int p\,\bar X/X\,dm=1-\alpha^2.
\tag{5.1.27}
$$

 In fact a contributing index of $p$ in $w$ must be divisible by $N$ and is at most $L$ in modulus, hence zero. The constant term of $\bar X/X$ is $1-\alpha^2$ by $1/X=(1-\alpha z)/(1-(\alpha z)^{L+1})$.

To bound $e_a(B)$, use

$$
(b-x)\overline{X_b(x)}=b^{L+1}\bar x^L-x,\qquad |x|=1.
$$

 For the first entry of $a^2 B f$, the term involving $-z$ is supported in $\Gamma=\langle N,N+1\rangle$ since $t^d z p\in H^\infty_\Gamma$ by the moments. For the second, the term with $-w$ is supported there because $t^d w\bar X$ is. Indeed the reflected indices $iN-(N+1)$, $0\le i\le L$, never belong to $\Gamma$. All factors multiplying these good terms are analytic with support in $\Gamma$.

The two error entries, after division by $a^2$, are

$$
E_1=\frac{t^d\bar a\,\alpha^{L+1}\bar z^L}
                      {\sqrt2\,a(1-\alpha z)X},\qquad
  E_2=\frac{t^d c_\beta\bar X\,\beta^{L+1}\bar w^L}
                {\sqrt2\,a X(1-\beta w)} .
$$

 Both are analytic by the degree bound $L(2N+1)\le d$. Consequently

<a id="equation-a-moving-interior-zero-at-the-last-an-explicit-test-of-degree-d-2"></a>

$$
e_a(B)\le\|E\|_\infty
  \le\frac1{\sqrt2}\left[
      \left(\frac{\alpha^{L+1}}{1-\alpha^{L+1}}\right)^2+
      \left(\frac{\beta^{L+1}}{1-\beta^{L+1}}\right)^2
       \right]^{1/2}\to0 .
\tag{5.1.28}
$$

 This uses the radius-dependent finite polynomials and does not discard the error term at their highest coefficient.

<a id="part-a-moving-interior-zero-at-the-exact-limiting-costs-at-every-sufficiently-large-fixed-budget"></a>

#### (iv) Exact limiting costs at every sufficiently large fixed budget

Let $D_K,b_K$ be the mean absolute and quadratic norm errors on these individual tests, using their respective budgets. By [(5.1.27)](#equation-a-moving-interior-zero-at-the-last-an-explicit-test-of-degree-d)–[(5.1.28)](#equation-a-moving-interior-zero-at-the-last-an-explicit-test-of-degree-d-2) and the direct lower half of [(5.1.22)](#equation-inner-scalar-tests-for-the-last-gap-the-coefficient-optimization-2), $D_K\ge1-\alpha^2-o(1)$ at every fixed $K>0$. The same lower bound holds for $b_K^2$. For example use $D_{2K}\le b_K^2$ from [Proposition 5.1.3(v)](#part-inner-scalar-tests-for-the-last-near-equality-and-the-reversal). This argument needs no lower bound away from the restricted disk.

The constant column $G=(\sqrt2\alpha,0)^t$ gives the residual $r=(1-\alpha^2)/(1-\alpha z)$, of squared norm exactly $1-\alpha^2$ by the Haar first marginal. The column $G(1+r)$ has residual $r^2$ and first norm at most $\sqrt2\alpha(2+\alpha)$. Thus

<a id="equation-a-moving-interior-zero-at-the-last-exact-limiting-costs-at-every-sufficiently"></a>

$$
\boxed{\qquad
         \lim_l b_K^2=\lim_l D_K=1-\alpha^2
                       \quad(K\ge\sqrt2\alpha(2+\alpha)).
         \qquad}
\tag{5.1.29}
$$

 For every finite test the curve itself has a gapped row, and all the support and moment conditions hold. In particular a proof of coefficient vanishing needs more than these conditions and the boundary faces. It must exploit the absence of simultaneous interior zeros quantitatively.

<a id="part-a-moving-interior-zero-at-the-which-parents-are-detected-by-this-particular-test"></a>

#### (v) Which parents are detected by this particular test?

Retain $a,X,B$. For **any** parent row $H$ of norm at most one, write $e_{a,H}$ for [(5.1.21)](#equation-inner-scalar-tests-for-the-last-gap-the-coefficient-optimization) using its restriction. Then

<a id="equation-a-moving-interior-zero-at-the-last-which-parents-are-detected-by-this"></a>

$$
\left|e_{a,H}(B)-|H(\alpha,\beta)|\right|
     \le 2\sum_{b=\alpha,\beta}\frac{b^{L+1}}{1-b^{L+1}} .
\tag{5.1.30}
$$

 The constant is independent of the degree of $H$, its length and the size of the moving region.

Indeed multiply the required semigroup difference in [(5.1.21)](#equation-inner-scalar-tests-for-the-last-gap-the-coefficient-optimization) by $X^2$, and take coefficient $d$. This yields

$$
e_{a,H}(B)\ge
       \left|\int |aX|^2 H(z,w)\,dm(t)\right|/\int|aX|^2\,dm.
$$

 Here the integral of the numerator equals its independent two-circle counterpart, even for arbitrarily high parent degrees. An alias would require $iN+j(N+1)=0$ with both $i,j\ge-L$, hence $i=j=0$. Apply polynomial approximation. The normalized density of $|X_b|^2$ differs from the Poisson density at $b$ by a relative error bounded by $2b^{L+1}/(1-b^{L+1})$. Telescope the two probability integrals to get the lower bound.

For the reverse bound expand

$$
H=H(\alpha,\beta)+B_\alpha(z)H_1(z,w)+B_\beta(w)H_2(w)
$$

 by subtraction first at $z=\alpha$, then at $w=\beta$. The quotient rows have norm at most two, by the maximum principle. Use $B H(\alpha,\beta)$ for the constant part of the error in [(5.1.21)](#equation-inner-scalar-tests-for-the-last-gap-the-coefficient-optimization) and the respective two scalar errors in [Proposition 5.1.4(iii)](#part-a-moving-interior-zero-at-the-an-explicit-test-of-degree-d) without the factors $1/\sqrt2$, multiplied by the restricted quotient rows, for the other terms.

Thus the same last-gap phase gives $e_{a,H}(B)\ge\delta-o(1)$ for every admissible parent. This excludes only this specific test and its small perturbations. The supremum in [(5.1.23)](#equation-inner-scalar-tests-for-the-last-gap-the-coefficient-optimization-3) permits **all** inner phases of degree at most $d$.

A [numerical diagnostic](../computations/moving-zero.py) at $\alpha=1/3,\ l=3,5,8,12,\ N=2(L+1)$ checks [(5.1.27)](#equation-a-moving-interior-zero-at-the-last-an-explicit-test-of-degree-d), all the forbidden coefficients after subtraction and the quadratic residual formula with observed errors below $10^{-14}$. It also tests the integral in [(5.1.30)](#equation-a-moving-interior-zero-at-the-last-which-parents-are-detected-by-this) on $zw$. These finite checks do not justify the limits.

<a id="section-product-ideals-and-the-mixed-trace-criterion"></a>

## 5.2. Product ideals and the mixed trace criterion

The product ideal permits estimates by the two one-coordinate laws. For a mixed trace problem the two tests share a matrix norm constraint. The four-column description in [Proposition 5.2.3](#proposition-four-columns-for-the-two-coordinate-mixed-test) makes the coupling explicit, and [Proposition 5.2.4](#proposition-joint-trace-tests-on-a-norming-cross-and-on-power) computes its effect on an equal mixture of two circles.

<a id="proposition-sharp-rectangle-bounds-and-projections-for-product-ideals"></a>

### Proposition 5.2.1. Sharp rectangle bounds and projections for product ideals

The estimates of [Proposition 5.2.1(i)](#part-sharp-rectangle-bounds-and-projections-for-a-domination-with-constant-one) and [Proposition 5.2.1(ii)](#part-sharp-rectangle-bounds-and-projections-for-a-relative-all-center-inequality-for-dual-tests) do not require any upper bound on $S_z$. Write $A=A(\mathbb D^2)$, use normalized circle measure $m$, and work in $H=\overline A^{L^2(\nu)}$ for an arbitrary torus probability $\nu$. For analytic inner $D\in A$ write $M_D$ for its isometry on $H$, $K_D=H\ominus D H$, and $\mathcal P_D$ for the probabilities annihilating $DA$. The inner product is linear in its first variable.

<a id="part-sharp-rectangle-bounds-and-projections-for-a-domination-with-constant-one"></a>

#### (i) A domination with constant one

If $D=\prod_{i=1}^n D_i$ is a nonempty finite product of algebra inner functions and $\nu\in\mathcal P_D$, there exist $\sigma_i\in\mathcal P_{D_i}$ for the nonzero summands below such that

<a id="equation-sharp-rectangle-bounds-and-projections-for-product-a-domination-with-constant-one"></a>

$$
\boxed{\quad \nu\ \le\ \sum_i\sigma_i .\quad}
\tag{5.2.1}
$$

 This is domination. The sum is not asserted to be a probability. No factor greater than one is needed in front of the sum.

Indeed $1\in K_D$, and iterating $K_{UV}=K_U\oplus U K_V$ gives

$$
1=\sum_i \left(\prod_{j<i}D_j\right)x_i,\qquad
     x_i\in K_{D_i},\quad a_i=\|x_i\|_2^2,\quad \sum a_i=1.
$$

 For $a_i>0$ the probability $d\sigma_i=|x_i|^2d\nu/a_i$ annihilates $D_i A$, by pairing $D_i h x_i$ against $x_i$. Apply pointwise Cauchy–Schwarz with weights $a_i$. For every nonnegative measurable $W$ the stronger inequality is

$$
\left(\int W\,d\nu\right)^{1/2}
       \le \sum_{a_i>0}\sqrt{a_i}
                         \left(\int W\,d\sigma_i\right)^{1/2}.
$$

 The proof works verbatim for a vector in $K_D$ of norm one and its squared-modulus law. In fact for products of general proper closed ideals $I_i$ in place of the inner factors one can take the successive orthogonal differences for the closures of $(I_1\cdots I_j)H$. Each difference vector multiplied by $I_j$ is in the next subspace, which is all that is needed.

For $b,c\in\mathbb D$, take $D=U V$ with $U=\beta_b(z), V=\beta_c(w), \beta_b(z)=(z-b)/(1-\bar b z)$. Each $\mathcal P_U$ law has first marginal $P_b\,dm$ by testing analytic monomials and their conjugates. Similarly for $V$. For all Borel sets $L,M$ of the circle,

<a id="equation-sharp-rectangle-bounds-and-projections-for-product-a-domination-with-constant-one-2"></a>

$$
\boxed{\quad \nu(L\times M)\le p+q,\qquad
        p=\int_L P_b\,dm,\quad q=\int_M P_c\,dm .\quad}
\tag{5.2.2}
$$

 More generally $\nu$ is dominated by the sum of two slice laws in [(5.2.1)](#equation-sharp-rectangle-bounds-and-projections-for-product-a-domination-with-constant-one). It splits into two positive measures with respective marginals bounded by $P_b\,dm$ and $P_c\,dm$, by taking the density of $\nu$ against their sum. This last splitting need not preserve either analytic moment condition.

For sharpness take $b=c=0$ and push $(1+\cos t)dm(t)$ onto $(e^{it},e^{it})$. All monomials divisible by $zw$ integrate to zero. For $L=M$ the arc $|t|\le r$, the ratio in [(5.2.2)](#equation-sharp-rectangle-bounds-and-projections-for-product-a-domination-with-constant-one-2) is $(r+\sin r)/(2r)\to1$. This law cannot be written as a convex mixture of two corresponding slice laws. Both summands with nonzero mass would have to be diagonal, and a diagonal probability with either marginal Haar is unique.

<a id="part-sharp-rectangle-bounds-and-projections-for-a-relative-all-center-inequality-for-dual-tests"></a>

#### (ii) A relative all-center inequality for dual tests

Let $\delta\le|F|\le1$ on the closed bidisk and assume $(F-E)\mu\perp A^m$ with $|E|\le\epsilon$ almost everywhere for a probability $\mu$, as in [(26.1.1)](ordered-weights-and-exponents.md#equation-simultaneous-tilts-and-operator-bounds-on-frequency). Take $u\ge0$ continuous with $Du\in A,\ \int u\,d\mu>0$ and **change the working probability** to $\nu=u\mu/\int u\,d\mu$. Put

$$
h=M_D^*1,\qquad x=1-Dh,\qquad t=\|h\|_2^2 .
$$

 Then $x\in K_D,\ \|x\|_2^2=1-t$, and

<a id="equation-sharp-rectangle-bounds-and-projections-for-product-a-relative-all-center-inequality-for"></a>

$$
\begin{aligned}
 \|M_F^*h\|&\le\epsilon,\qquad
     \left|\int |h|^2 F Y\,d\nu\right|
                         \le\epsilon\int |h|\,|Y|\,d\nu,\\
 \sqrt t&\le \|1-FY\|_{2,\nu}+\epsilon\|Y\|_{2,\nu}
                                  \qquad (Y\in H^m).
 \end{aligned}
\tag{5.2.3}
$$

 In the first line the weighted integral is initially for algebra columns. Indeed $\langle FY,h\rangle=\int DFY\,d\nu =\int DEY\,d\nu$, and one can also replace $Y$ by $hY$ for algebra columns. For the last line use

$$
t=\int Dh\,d\nu
   =\int D h(1-FY)\,d\nu+\int D h E Y\,d\nu
$$

 by approximation of both factors in second norm, and divide by $\sqrt t$ if positive. The identity uses $h$, with no conjugate, in the last display.

In particular take $D=UV,\ u=P_b P_c$ as above, allowed since $\beta_b P_b=(1-|b|^2)z/(1-\bar b z)^2$. On $R=L\times M$ with $p,q$ as in [(5.2.2)](#equation-sharp-rectangle-bounds-and-projections-for-product-a-domination-with-constant-one-2),

<a id="equation-sharp-rectangle-bounds-and-projections-for-product-a-relative-all-center-inequality-for-2"></a>

$$
\begin{aligned}
  \int_R|1-Dh|^2\,d\nu&\le (1-t)(p+q),\\
  \sqrt{\nu(R)}&\le
       \sqrt{(1-t)(p+q)}+\|\mathbf1_R h\|_2
       \le\sqrt{(1-t)(p+q)}+\sqrt t,\\
  b_K(F,\nu)&\ge\sqrt t-\epsilon K .
 \end{aligned}
\tag{5.2.4}
$$

 Use [(5.2.1)](#equation-sharp-rectangle-bounds-and-projections-for-product-a-domination-with-constant-one) on $x/\|x\|$ when $t<1$. The normalizer $\int P_b P_c\,d\mu$ may be arbitrarily small. In particular if $p+q\to0$ yet normalized mass tends to one, the **same** changed probability is a test with $b_K\to1$ at every fixed budget when $\epsilon\to0$. The probability in this conclusion has not been shown to have the slice moments in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies).

There is also a quantitative inexact-moment version of [(5.2.2)](#equation-sharp-rectangle-bounds-and-projections-for-product-a-domination-with-constant-one-2). If $\tau$ is any probability with $\sup_{\|g\|_\infty\le1}|\int Dg\,d\tau|\le e$ on the algebra, [(5.5.1)](#equation-overlap-with-positive-moment-laws-positive-correction-of-approximate-moments) gives $\tau(R)\le p+q+O(\sqrt e)$ by a change in variation. With a bound $e$ on the same functional for the analytic second norm unit ball one can use the sharper direct bound $\sqrt{\tau(R)}\le\sqrt{p+q}+e$.

<a id="part-sharp-rectangle-bounds-and-projections-for-identification-of-the-large-projection-at-the-non-strict-endpoint"></a>

#### (iii) Identification of the large projection at the non-strict endpoint

**Conditional consequence.** Assume $S_z\le1$ at the given class. In [(5.2.3)](#equation-sharp-rectangle-bounds-and-projections-for-product-a-relative-all-center-inequality-for) with $D=UV$, choose the near-real algebra filter $Q\in D A$ with $1-Q=FG,\ \|G\|_\infty\le K_\eta$ and ${\rm dist}(Q,[0,1])\le\eta$ from [Proposition 26.1.1(ii)](ordered-weights-and-exponents.md#part-simultaneous-tilts-and-operator-bounds-on-both-centers-including-rare-pairs). Then, simultaneously under all allowed tilts for this $D$,

<a id="equation-sharp-rectangle-bounds-and-projections-for-product-identification-of-the-large-projection-at"></a>

$$
\|D h-Q\|_{2,\nu}\le 2\eta+\epsilon K_\eta,\qquad
 \|Dh-\mathbf1_B\|_{2,\nu}^2\le C(\eta+\epsilon K_\eta),
                 \quad B=\{\Re Q>1/2\}.
\tag{5.2.5}
$$

 For the first claim project $1-Q$ onto $D H$. Replace $Q$ by $\bar Q$ at cost $2\eta$ and pair with $Dg$ using $Du\in A$ and [(26.1.1)](ordered-weights-and-exponents.md#equation-simultaneous-tilts-and-operator-bounds-on-frequency). The second follows from [(26.1.4)](ordered-weights-and-exponents.md#equation-simultaneous-tilts-and-operator-bounds-on-frequency-a-simultaneous-separation-at-one-scale-2) and boundedness for small errors. In particular

<a id="equation-sharp-rectangle-bounds-and-projections-for-product-identification-of-the-large-projection-at-2"></a>

$$
\sqrt{\nu(R\cap B^c)}
       \le \sqrt{(1-t)(p+q)}+C\sqrt{\eta+\epsilon K_\eta}.
\tag{5.2.6}
$$

 This is a uniform bound on the **joint** low part, allowing arbitrary $b,c$ and arbitrary Borel side sets. It does not require the two individual factors of $Q$ to be close to indicators in this tilted law. Combining [(5.2.3)](#equation-sharp-rectangle-bounds-and-projections-for-product-a-relative-all-center-inequality-for) and [(5.2.5)](#equation-sharp-rectangle-bounds-and-projections-for-product-identification-of-the-large-projection-at) also gives

<a id="equation-sharp-rectangle-bounds-and-projections-for-product-identification-of-the-large-projection-at-3"></a>

$$
\sqrt t-\epsilon K\le b_K(F,\nu)
             \le\sqrt t+2\eta+\epsilon K_\eta
                         \quad(K\ge K_\eta).
\tag{5.2.7}
$$

 The two errors can be made small in the order of first choosing $\eta$, next a fixed budget, then small dual error. The high part can still have large mass. The estimate alone does not resolve [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) or prove the strict endpoint.

<a id="proposition-the-exact-one-coordinate-test-on-a-family-of-templates"></a>

### Proposition 5.2.2. The exact one-coordinate test on a family of templates

A quantitative construction for every row length. This gives the limiting value of the one-disk-column supremum, including its simultaneous low and high input constraint, on a subfamily of the laws in [Proposition 5.4.5](#proposition-one-family-of-interior-laws-for-ordered-words-of-every). The coefficient at the square-root scale is also measurable directly on each of the circles. The strict gain needed for inversion is unresolved.

<a id="part-the-exact-one-coordinate-test-on-quantifiers-and-definitions"></a>

#### (i) Quantifiers and definitions

Let $A=A(\mathbb D^2)$, with normalized Haar on circles, Euclidean norms and matrix operator norms. Throughout $m\ge1,\ 0<\delta<1$ and both the initial and the eventual rows satisfy $\delta\le|F|\le1$ on the **whole closed bidisk**. Use $C_F=\inf_{FG=1}\|G\|_\infty$ over algebra columns. Denote the one-coordinate test by

$$
T_z(F,\nu)=\sup_{H,b}\left|\int FH\overline{b(z)}\,d\nu\right|,
$$

 where $b$ is a finite disk algebra column and $H$ a compatible bidisk algebra matrix with $m$ outputs, both contractions. One common pair is used at all radii. This notation is local.

First, the quantifiers of [(5.4.4)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests-4) suffice with a **single** $k>4$. If the infimum of its tensor test over all the indicated $F,\nu$ at this $k$ is at least $2/\sqrt k+\tau$, then fixing $F_*$ and applying [(5.4.4)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests-4) with each $\epsilon>0$ gives $1/C_{F_*}\ge\tau-\epsilon$. The row and law on which the test is made can both vary with $\epsilon$. Hence $C_{F_*}\le1/\tau$ for every $F_*$. A lower bound $c k^{-1/2+\eta}$ on an unbounded sequence, $c,\eta>0$, suffices by choosing a single member with $c k^\eta>2$. The analogous argument for $T_z$ uses coefficient one in [(5.4.40)](#equation-one-family-of-interior-laws-for-ordered-result-3). Individual finiteness and passage between the uniform algebra and holomorphic assertions are as in [Proposition 40.5.1(i)](harmonic-metrics-and-kernel-projections.md#part-the-commutant-orbit-at-the-bottom-rows-laws-and-the-selection).

Fix an arbitrary initial row $F_*$, torus probability $\sigma$, and $a\in\mathbb D$. Define the closed algebra

$$
\mathcal L_a=\{d\in C(\mathbb T\times\overline{\mathbb D}):
       d(u,\cdot)\in A(\mathbb D),\quad d(\cdot,a)\in A(\mathbb D)|_{\mathbb T}\}.
$$

 All matrix bounds below are pointwise on the torus, hence on the corresponding slice disks. For nonnegative $p,q$ put

<a id="equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions"></a>

$$
C(p,q)=\sup\Re\int F_*(pG+qD)\,d\sigma,\qquad
 G\in A^m,\quad D\in\mathcal L_a^m,\quad \|[G,D]\|_\infty\le1.
\tag{5.2.8}
$$

 Set $\lambda_0=C(1,0),\ L=C(0,1)$. The two integrals can be individually phased to be nonnegative, so $C$ is increasing in each variable and is 1-Lipschitz for Euclidean distance by the matrix bound. In particular

<a id="equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions-2"></a>

$$
\sqrt{\lambda_0^2p^2+L^2q^2}\ \le C(p,q)
   \le\min\{\lambda_0p+Lq,L\sqrt{p^2+q^2}\}.
\tag{5.2.9}
$$

 For the first bound, scale two separate almost optimizers by nonnegative scalars whose squares sum to one. For the last, $A\subset\mathcal L_a$.

Take $k\ge1$ and the simplex $x_j\ge0,\ \sum_{j=0}^k x_j=1$. Define

<a id="equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions-3"></a>

$$
p_i=\sqrt{\sum_{j<i}x_j},\quad q_i=\sqrt{x_i},\qquad
 V_k=\max_x\frac1k\sum_{i=1}^k C(p_i,q_i).
\tag{5.2.10}
$$

 For a law with radii $r_i$ and densities $\rho_i$, define an observable using the physical samples

<a id="equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions-4"></a>

$$
L_i(F,\nu)=\sup_d\Re\int F(r_i\zeta,r_i\omega)
                        d(\zeta,r_i\omega)\rho_i(\zeta,\omega)\,dm_2,
\tag{5.2.11}
$$

 where $d$ is a continuous contractive column on $\mathbb T\times\overline{\mathbb D}$, analytic in the second variable only. There is no trace condition in [(5.2.11)](#equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions-4). This supremum is separate on each circle.

**Assertion.** For any $\epsilon>0,\ 0<\alpha<1$ one can choose a composed $F$ with $C_F\le C_{F_*}$, a strictly positive trigonometric polynomial probability density $\rho_0$ with both marginals Haar, and $0<r<1$, so for $J_i=R^i,\ r_i=r^{1/J_i},\ \rho_i(\zeta,\omega)=\rho_0(\zeta^{J_i},\omega^{J_i})$ and the equal mixture of the $k$ resulting circles,

<a id="equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions-5"></a>

$$
1-\alpha<r_1<\cdots<r_k<1,\qquad
  |T_z(F,\nu)-V_k|<\epsilon,\qquad
  \max_i|L_i(F,\nu)-L|<\epsilon .
\tag{5.2.12}
$$

 The template and $r$ work for every sufficiently large integer $R$, with $F$ allowed to vary. The proof uses the coordinate case of the template construction. It requires no assertion for general ordered words.

<a id="part-the-exact-one-coordinate-test-on-choice-of-parameters-and-composition"></a>

#### (ii) Choice of parameters and composition

Write $o(1)$ for errors that can be made arbitrarily small with all the initial data including $k$ fixed. Choose a maximizing $x$ in [(5.2.10)](#equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions-3), finitely many almost optimizers in [(5.2.8)](#equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions) there and at $(0,1)$. The scalar gates of [Proposition 5.4.5(ii)](#part-one-family-of-interior-laws-for-a-common-angular-template-and-infrequent-peaks), here denoted by $b_0,c_0$, are

$$
b_0(t)=\left(\frac{(1-s)(1+t)}{2(1-st)}\right)^2,\qquad
 c_0(t)=\left(\frac{(1+s)(1-t)}{2(1-st)}\right)^2,\qquad 0<s<1 .
$$

 They satisfy $|b_0|+|c_0|\le1$ by the circle identity, and $b_0(1)=1$. Take $s$ sufficiently close to one to make the Haar mean of $g=|b_0|+|1-c_0|$ small, by dominated convergence. Choose an automorphism $\xi$ concentrating the first marginal of $\sigma$ close to 1, so the mean of $h=|1-b_0|+|c_0|$ there is small. The maps $(s'+\kappa t)/(1+s'\kappa t)$ work as $s'\uparrow1$ with the exceptional input off the atoms. Fix a disk automorphism $\psi$ taking $a$ to zero. Put

$$
\widetilde\sigma=(\xi,\psi)_\#\sigma,\qquad
 f=F_*(\xi^{-1},\psi^{-1}).
$$

 The transported classes in [(5.2.8)](#equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions) are $A,\mathcal L_0$ exactly. In particular the second column can be uniformly approximated by Laurent polynomials of frequencies

<a id="equation-the-exact-one-coordinate-test-on-a-choice-of-parameters-and-composition"></a>

$$
(u,v)\in\mathbb Z^2,\qquad v>0
             \quad\hbox{or}\quad v=0,\ u\ge0 .
\tag{5.2.13}
$$

 Indeed use product Fejér means of the full matrix on the torus, preserving its contraction bound. The first column retains the analytic quadrant. Approximate the chosen finite tests this way.

Convolve $\widetilde\sigma$ with a sufficiently high product Fejér kernel and mix in a small proportion of Haar to get a strictly positive polynomial probability $P$. Ensure that the mean of $h$ in the first variable stays small and that the finite chosen test integrals with $f$ change by $o(1)$. Uniformly over **all** matrix tests the new supremum with $f,P\,dm_2$ is at most $C(p,q)+o(1)$ for $0\le p,q\le1$. Indeed, move the two random rotations to the tests after replacing the rotated $f$ by its original value. The replacement costs at most $\sqrt2$ times the mean uniform translation error for $f$, and rotations preserve the two classes at zero. The small Haar mixture contributes $o(1)$.

Fix next a product Fejér kernel $K$ of degree $N$ in each axis, with $\|K*(fP)-fP\|_\infty=o(1)$. Choose an integer $M>1$ larger than $N$, the degrees of $P$, and the absolute indices of all the finite polynomial tests. Set

$$
\Pi(z,w)=(z^M w,zw^M),\quad \rho_0=P\circ\Pi,\quad
      (X_i,Y_i)=\Pi(z^{J_i},w^{J_i}).
$$

 This torus map preserves Haar because its integer matrix has nonzero determinant. Every nonconstant frequency of $P$ maps to two nonzero indices, so both marginals of $\rho_0$ are Haar.

Use **one gate for both outputs**. With terminal pair $(0,0)$ at $k+1$, form the recursion

<a id="equation-the-exact-one-coordinate-test-on-a-choice-of-parameters-and-composition-2"></a>

$$
(\phi_l,\chi_l)=b_0(X_l)(\xi^{-1}(X_l),\psi^{-1}(Y_l))
                       +c_0(X_l)(\phi_{l+1},\chi_{l+1}),\qquad
 F=F_*(\phi_1,\chi_1),\quad
 e_i=b_0(X_i)\prod_{l<i}c_0(X_l).
\tag{5.2.14}
$$

 Each component is contractive, ensuring the whole gap and the inverse cost by composition. Also $\sum_i|e_i|\le1$ by telescoping. Take $r$ sufficiently close to one after all finite tests and powers specified in [Proposition 5.2.2(iv)](#part-the-exact-one-coordinate-test-on-matching-lower-bound-with-one-common-analytic-matrix), then $R$ sufficiently large. Write $\mathbb E_i$ for angular expectation with density $\rho_i$, and $x'=(\zeta,\omega)$. Then

<a id="equation-the-exact-one-coordinate-test-on-a-choice-of-parameters-and-composition-3"></a>

$$
\mathbb E_i\big|F(r_i x')-f(X_i(x'),Y_i(x'))\big|^2=o(1),\qquad
 \mathbb E_i|1-e_i(r_i x')|=o(1).
\tag{5.2.15}
$$

 For each output, the sum of errors to its target before the application of $F_*$ is bounded by $\sum_{l<i}g(X_l)+h(X_i)$ at the sampled point, plus the small radial error in the target. On the torus the last mean is small by $P$. For $l<i$ the first means are close to Haar by approximating $g\circ X$, $X=z^Mw$, by a fixed trigonometric polynomial and using the gap $J_i$ after taking powers $J_l$. For all $l\le i$ the radial arguments are at radii $r^{J_l/J_i}\in[r,1]$, so continuity for the fixed functions suffices. Use uniform continuity of the original $F_*$, boundedness and Markov's inequality, choosing the initial gate errors accordingly. The product formula for $e_i$ proves the other estimate. No concentration of the second marginal was used.

<a id="part-the-exact-one-coordinate-test-on-a-compression-that-preserves-the-joint-matrix-bound"></a>

#### (iii) A compression that preserves the joint matrix bound

Take any test $H,b$ for $T_z$. At the $i$-th radius split $b(r_i\zeta)=l_i(\zeta)+u_i(\zeta)$ by ordinary Fourier truncation at degrees $<J_i$ and $\ge J_i$. Put $P_i=\|l_i\|_2,\ Q_i=\|u_i\|_2$ in circle Haar. Define the two output columns on the angular torus by

$$
[A_i,B_i]=H(r_i x')\,[\overline{l_i}/P_i,\overline{u_i}/Q_i],
$$

 using zero for a zero denominator. At $y\in\mathbb T^2$ take the average of this matrix against

$$
K(y/(X_i(x'),Y_i(x')))\,dm_2(x') .
$$

 Call the result $[G_i,D_i](y)$, with division componentwise. For every fixed $\zeta$, integration of the kernel in $\omega$ is **exactly one**. In fact $u+Mv\ne0$ for all nonzero indices in its box. The two normalized input columns thus have averaged Gram matrix at most $I_2$ by Fourier orthogonality in $\zeta$. Jensen applied to each numerical linear combination, followed by contractivity of $H$, proves $\|[G_i,D_i]\|_\infty\le1$. No uniform norm estimate for the Fourier truncation is needed.

At index $(u,v)$ of this average the original frequency tested is

$$
J_i(Mu+v,\ u+Mv).
$$

 In the second column the second coordinate must be nonnegative by analyticity in $w$, forcing [(5.2.13)](#equation-the-exact-one-coordinate-test-on-a-choice-of-parameters-and-composition). In the first column the first coordinate must also exceed $-J_i$, forcing $u\ge0$ and then $v\ge0$ in this box. Thus $G_i\in A^m,\ D_i\in\mathcal L_0^m$. Moving $K$ to $fP$ in the integral gives

$$
\left|\mathbb E_i F(r_i x')H(r_i x')\overline{b(r_i\zeta)}\right|
        \le C(P_i,Q_i)+o(1).
$$

 Indeed [(5.2.15)](#equation-the-exact-one-coordinate-test-on-a-choice-of-parameters-and-composition-3) is applied to the **original** contractive test, and the Fejér error is paired with $P_i A_i+Q_i B_i=H\overline b$ of norm at most one. Phase rotation and [Proposition 5.2.2(ii)](#part-the-exact-one-coordinate-test-on-choice-of-parameters-and-composition) give the bound. For [(5.2.11)](#equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions-4) the same compression with just one column $d(\zeta,r_i\omega)$ gives $L_i\le L+o(1)$.

Put $x_j=\sum_{J_j\le n<J_{j+1}}\|\widehat b(n)\|^2$ for $1\le j\le k$, $J_{k+1}=+\infty$, and $x_0=1-\sum_{j\ge1}x_j$. Then $P_i\le p_i,\ Q_i^2\le q_i^2+r^{2R}$, since $r_i^{J_{i+1}}=r^R$ for $i<k$. Monotonicity and the Lipschitz estimate now give the upper bound in [(5.2.12)](#equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions-5), uniformly over dimensions.

<a id="part-the-exact-one-coordinate-test-on-matching-lower-bound-with-one-common-analytic-matrix"></a>

#### (iv) Matching lower bound with one common analytic matrix

Use the maximizing simplex point and the finite polynomial tests $[G_i,D_i]$ of [Proposition 5.2.2(ii)](#part-the-exact-one-coordinate-test-on-choice-of-parameters-and-composition) at $(p_i,q_i)$ in the transported variables. Choose $n\ge1$ so large that for every chosen second column

$$
z^n D_i(\Pi(z,w))
$$

 is analytic polynomial. The $w$-indices are already nonnegative by [(5.2.13)](#equation-the-exact-one-coordinate-test-on-a-choice-of-parameters-and-composition) and the choice of $M$. Include the test for $L$ in this choice. Take

$$
b(z)=(\sqrt{x_0},\sqrt{x_1}z^{nJ_1},\ldots,
                                      \sqrt{x_k}z^{nJ_k})^{\mathsf T}.
$$

 At cell $i$ form an $m$-by-$(k+1)$ analytic matrix $H_i$. In positions $j<i$ put $G_i(X_i,Y_i)b_j(z)/p_i$, using zero when $p_i=0$. In position $i$ put $z^{nJ_i}D_i(X_i,Y_i)$ and put zero beyond. On the torus the first group of input coefficients has squared norm at most one, and the last coefficient is a phase in a disjoint position. Hence the full matrix is a contraction there and throughout the closed bidisk. Use $H=\sum_i e_i H_i$, still contractive. On cell $i$ the mean norm cost of replacing $H$ by $H_i$ is bounded by $2\mathbb E_i|1-e_i(r_i x')|$.

On the torus the pairing with $\overline b$ for this $H_i$ is exactly $(p_iG_i+q_iD_i)(X_i,Y_i)$. On the corresponding interior circle the difference from that torus formula is uniformly small by taking $r$ close to one, since all the powers used are at scales $J_j$ with $j\le i$ and the polynomials are fixed. Apply [(5.2.15)](#equation-the-exact-one-coordinate-test-on-a-choice-of-parameters-and-composition-3) and preservation of Haar, then the finite test estimates of [Proposition 5.2.2(ii)](#part-the-exact-one-coordinate-test-on-choice-of-parameters-and-composition). The real part of the average reaches $V_k-o(1)$. For $L_i$ alone use its chosen column $z^{nJ_i}D(X_i,Y_i)$ at $z=r_i\zeta$, multiplied by $\bar\zeta^{nJ_i}$. This is an admissible test in [(5.2.11)](#equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions-4), achieving $L-o(1)$. All parameters except $R,F,\nu$ and the physical tests were fixed before the final lower bound on $R$. This proves [(5.2.12)](#equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions-5).

<a id="part-the-exact-one-coordinate-test-on-consequences-and-checks"></a>

#### (v) Consequences and checks

On an inverse norming law of [Proposition 5.4.1(ii)](#part-an-equivalent-mixed-test-on-interior-a-short-version-of-the-shifted-construction), $\lambda_0=1/C_{F_*}$, by the annihilation there and normalized near-inverses. Since disk slices admit uniformly bounded disk algebra inverses of cost $C_{\rm disk}(m,\delta)$, we also have $L\ge1/C_{\rm disk}$. For instance on each physical circle, choose a disk inverse of $F(r_i\zeta,\cdot)$ at finitely many nearby first coordinates, with slack, and interpolate with a continuous partition of unity in $\zeta$. Uniform continuity at the fixed row controls the pairing error. Normalize and pass through [(5.2.12)](#equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions-5). This uses no uniform modulus over rows.

The formula gives $V_1=L$ and, taking $x_0=0,\ x_j=1/k$ for $j\ge1$ in the lower bound,

<a id="equation-the-exact-one-coordinate-test-on-a-consequences-and-checks"></a>

$$
\frac1{k\sqrt k}\sum_{i=1}^k\sqrt{L^2+(i-1)\lambda_0^2}
    \le V_k\le \lambda_0+L/\sqrt k .
\tag{5.2.16}
$$

 For a constant row of norm $d$, $C(p,q)=d\sqrt{p^2+q^2}$, hence $V_k=d$ by $x_0=1$, as the original test requires. Under hypothetical failure and for fixed $k$, norming data with $\lambda_0\to0$ give templates with

$$
T_z(F,\nu)-\frac1{k\sqrt k}\sum_i L_i(F,\nu)\to0 .
$$

 Consequently **any** uniform positive lower bound for this difference at **one** $k\ge2$ on the templates of [(5.4.39)](#equation-one-family-of-interior-laws-for-ordered-result-2) implies full inversion for that class. Quantitatively the bound $\tau$ implies $C_{F_*}\le1/\tau$ by [(5.2.12)](#equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions-5) and [(5.2.16)](#equation-the-exact-one-coordinate-test-on-a-consequences-and-checks). This uses the observable in [(5.2.11)](#equation-the-exact-one-coordinate-test-on-a-quantifiers-and-definitions-4), not an arbitrary bidisk conjugate. It is a sufficient condition. No assertion that inversion implies that difference bound is needed.

The calculation shows why paying only the actual one-variable slice coefficient still leaves a strictness issue. A high part with exactly that leading coefficient can be synthesized using the analytic selectors on these very laws. Independent scalar masks of [Proposition 5.4.3](#proposition-a-power-loss-for-analytic-filters-of-fixed-delayed-masks) and the product restrictions in [Proposition 26.1.5](ordered-weights-and-exponents.md#proposition-a-sharp-power-under-two-variable-restrictions-of-the-ordered)–[Proposition 26.1.6](ordered-weights-and-exponents.md#proposition-sharp-exponents-for-products-and-hilbert-space-cuts) do not enforce this joint optimization. The computation does not give dimension-independent bounds for ordered products of many matrices, for which [Proposition 26.1.8](ordered-weights-and-exponents.md#proposition-sharp-growth-for-ordered-coordinate-words-on-the-interior-laws) exhibits a different growth. One possibility is to compress both conjugate factors at once. For a monomial map the separate Gram identities in [Proposition 5.2.2(iii)](#part-the-exact-one-coordinate-test-on-a-compression-that-preserves-the-joint-matrix-bound) need not hold jointly. One must control the joint Gram error and analytic frequency leakage simultaneously.

<a id="proposition-four-columns-for-the-two-coordinate-mixed-test"></a>

### Proposition 5.2.3. Four columns for the two-coordinate mixed test

Fix any finite row length. We give matching upper and lower values up to arbitrary design errors on one family of interior laws. A three-column score on the physical circles yields a sufficient condition for full inversion. The condition still needs a strict quantitative gain.

<a id="part-four-columns-for-the-two-coordinate-the-joint-optimization"></a>

#### (i) The joint optimization

Use [(5.4.1)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests) with both conjugate columns, of arbitrary finite sizes, and the analytic matrix in operator norm. Write $A=A(\mathbb D^2)$, use Euclidean norms and normalized Haar, and require $\delta\le|F|\le1$ on the whole closed bidisk for fixed $m\ge1,\ 0<\delta<1$. Fix any parent $F_*$, torus probability $\sigma$, and two points $a,b\in\mathbb D$. Let

$$
\mathcal B_{00}=A,\quad \mathcal B_{10}=\mathcal L_a,\quad
 \mathcal B_{01}=\mathcal R_b,\quad \mathcal B_{11}=C(\mathbb T^2),
$$

 using the trace algebra of [Proposition 5.2.2](#proposition-the-exact-one-coordinate-test-on-a-family-of-templates) and its transpose. Thus $\mathcal L_a$ is continuous on the torus and analytic in $w$, with its trace at $w=a$ analytic in $z$. Interchange $z,w$ and use $z=b$ for $\mathcal R_b$. Identify the disk algebra with its boundary values. For $t\in[0,1]^4$ in the displayed order put

<a id="equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization"></a>

$$
C(t)=\sup\Re\int F_*\sum_s t_s D_s\,d\sigma,\qquad
   D_s\in\mathcal B_s^m,\quad \|[D_{00},D_{10},D_{01},D_{11}]\|_\infty\le1 .
\tag{5.2.17}
$$

 This function is increasing coordinatewise by individual phasing and Lipschitz in Euclidean norm with constant $A_*=\int|F_*|\,d\sigma$. Put $\lambda_0=C(1,0,0,0)$. Write $C_+(t)=C(0,t_{10},t_{01},t_{11})$.

For $k\ge1$ take two simplex points $x,y$ on $0,\ldots,k$, and put $U_i=\sum_{j=0}^i x_j,\ V_i=\sum_{j=0}^i y_j$. At $1\le i\le k$ use the weights

$$
t_i=\left(\sqrt{U_{i-1}V_{i-1}},\sqrt{x_iV_{i-1}},
                  \sqrt{U_{i-1}y_i},\sqrt{x_i y_i}\right).
$$

 Define

<a id="equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization-2"></a>

$$
W_k=\max_{x,y}\frac1k\sum_i C(t_i),\qquad
 W_k^+=\max_{x,y}\frac1k\sum_i C_+(t_i).
\tag{5.2.18}
$$

 The difference is between zero and $\lambda_0$. Further

<a id="equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization-3"></a>

$$
\boxed{\qquad W_k^+\le A_*/\sqrt k,\qquad
           \sum_{s\ne00}t_{i,s}^2=U_iV_i-U_{i-1}V_{i-1}.\qquad}
\tag{5.2.19}
$$

 This follows immediately by the operator norm, telescoping and Cauchy–Schwarz. The coefficient one in the coarse upper bound for the tensor test also follows from [(26.1.49)](ordered-weights-and-exponents.md#equation-directional-tests-for-the-ordered-interior-laws-statement-3), taking two groups of one coordinate letter each. It is important to distinguish tensors from products of arbitrary matrices as in [Proposition 26.1.8](ordered-weights-and-exponents.md#proposition-sharp-growth-for-ordered-coordinate-words-on-the-interior-laws). Here we seek the joint functional, the matching lower bound and an observable replacement for the coarse coefficient.

On a physical law of [(5.4.39)](#equation-one-family-of-interior-laws-for-ordered-result-2), use the following score at the $i$-th circle. In [(5.2.17)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization) omit column 00, use $\rho_i\,dm_2$ and $F(r_i\zeta,r_i\omega)$ in place of $\sigma,F_*$, and allow columns

$$
d_{10}(\zeta,r_i\omega),\quad
           d_{01}(r_i\zeta,\omega),\quad d_{11}(\zeta,\omega) .
$$

 These functions are continuous on the corresponding products of circles and closed disks and analytic in the disk variable, without a trace constraint. Require the three-column matrix to be contractive **at the samples** and, for the first two individual columns, norm at most one on their full domains. Denote the supremum by $C_{i,+}^{\rm obs}(t)$ and its substitution in [(5.2.18)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization-2) by $W_k^{\rm obs}$. The optimization here is just a numerical comparison statistic. The actual mixed test always uses one common bidisk algebra matrix and two disk algebra columns.

**Assertion.** Given all the initial data, $0<\alpha<1,\epsilon>0$, there are a strictly positive trigonometric polynomial probability density $\rho_0$ with Haar marginals and $0<r<1$ such that for every sufficiently large integer $R$, with

$$
J_i=R^i,\quad r_i=r^{1/J_i},\quad
 \rho_i(\zeta,\omega)=\rho_0(\zeta^{J_i},\omega^{J_i}),\qquad
 \nu=\frac1k\sum_i\operatorname{law}_{\rho_i\,dm_2}(r_i\zeta,r_i\omega),
$$

 one has $r_1>1-\alpha$ and a composed parent $F$ satisfying

<a id="equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization-4"></a>

$$
\begin{aligned}
    &C_F\le C_{F_*},\qquad
       |\mathcal T(F,\nu)-W_k|<\epsilon,\qquad
       |W_k^{\rm obs}-W_k^+|<\epsilon,\\
    &\left|\int|F|\,d\nu-A_*\right|<\epsilon .
 \end{aligned}
\tag{5.2.20}
$$

 All errors below denoted by $o(1)$ can be made arbitrarily small for the fixed data. We give a construction preserving both trace points.

<a id="part-four-columns-for-the-two-coordinate-three-torus-variables-carried-by-two"></a>

#### (ii) Three torus variables carried by two

We record the elementary averaging needed here. Let $D\ge1$ be a fixed frequency bound in three torus variables, $H>2D+1$ an integer. Write $\mathfrak b(t)=(t-1/2)/(1-t/2)$, and with $s\in\mathbb T$ put

$$
\Delta_s=\mathfrak b(szw)^n,\qquad
 (X_s,Y_s,Z_s)=(z^M w^J\Delta_s^H,\ z^J w^M\Delta_s^{H^2},\
                                   z^B w^B\Delta_s).
$$

 Subscript 1 denotes the unmodulated map, also written $(X,Y,Z)$. For a polynomial $P'$ on the three-torus define

$$
(P')^\#(z,w)=\int_{\mathbb T} K_N(s)
                       P'(X_s,Y_s,Z_s)\,dm(s)
$$

 with the circle Fejér kernel of degree $N$. For nonzero $(u,v,d)$ of absolute indices at most $D$, let $l=d+Hu+H^2v\ne0$. Its image has frequencies

<a id="equation-four-columns-for-the-two-coordinate-mixed-three-torus-variables-carried-by-two"></a>

$$
(Mu+Jv+Bd+j,\ Ju+Mv+Bd+j),\qquad |j|\le N,
\tag{5.2.21}
$$

 with coefficients $(1-|j|/(N+1))\widehat{\mathfrak b^{nl}}(j)$, using boundary conjugation for negative powers.

First take $n$ so large that all these individual coefficients are arbitrarily small, uniformly even before truncation. To see this, the derivative of the argument of $\mathfrak b(e^{it})$ is $(3/4)/|1-e^{it}/2|^2$. Off arcs of size $n^{-1/3}$ about $0,\pi$, the second derivative of the phase of a power after any linear modulation has constant sign on each remaining arc and magnitude at least $c n^{2/3}$. The part with first derivative of magnitude at most $n^{1/3}$ has length $O(n^{-1/3})$. On the remaining pieces integration by parts and monotonicity give the same bound. Thus the Fourier coefficients are $O(n^{-1/3})$ for the finite list. Next take $N$ large for uniform approximation of each of the finitely many polynomials evaluated at $(X,Y,Z)$ by its averaged image. The cost is independent of $B,J,M$ since their powers are phases independent of $s$. Finally take

$$
B>N,\quad J>BD+N,\quad M>JD+BD+N .
$$

 The indices in [(5.2.21)](#equation-four-columns-for-the-two-coordinate-mixed-three-torus-variables-carried-by-two) are both nonzero. The first has sign of the first nonzero member of $u,v,d$, the second of $v,u,d$. Thus any averaged polynomial in the box has the original mean and constant marginals. Averaging preserves positivity and pointwise matrix contraction. In particular a strictly positive input retains its positive minimum.

A further consequence for **any** angular scalar functions $f_1,f_2$ of one variable in $L^2$ and any positive integer $L'$ is

<a id="equation-four-columns-for-the-two-coordinate-mixed-three-torus-variables-carried-by-two-2"></a>

$$
\left|\int\left((P')^\#(\zeta^{L'},\omega^{L'})-\widehat{P'}(0)\right)
                      f_1(\zeta) f_2(\omega)\,dm_2\right|
   \le \kappa\|\widehat{P'}\|_{\ell^1}\|f_1\|_2\|f_2\|_2 .
\tag{5.2.22}
$$

 Here $\kappa$ bounds the single coefficients above. Indeed for each old character, as $j$ varies the first indices are all different and so are the second indices. Use Parseval and Cauchy–Schwarz, then sum over characters. This gives a small error for products of scalar Gram entries of large columns, independent of their lengths. Positivity in this argument is available from the common averaging in $s$, without a separate truncation of signed densities.

<a id="part-four-columns-for-the-two-coordinate-preparing-the-data"></a>

#### (iii) Preparing the data

Use disk automorphisms taking $b,a$ to zero in the two coordinates, respectively. In these coordinates write the row as $f$, law as $\widetilde\sigma$. The transported spaces 10 and 01 have respective Fourier supports

$$
v>0\ \text{or}\ (v=0,\ u\ge0),\qquad
  u>0\ \text{or}\ (u=0,\ v\ge0).
$$

 Column 00 has the analytic quadrant. Choose maximizing simplex points for both problems in [(5.2.18)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization-2), and almost optimizing matrices for the resulting finitely many functionals. After transport approximate them by product Fejér means preserving contraction and supports. Smooth $\widetilde\sigma$ by product Fejér convolution and a small Haar mixture into $P\,dm_2$ with strictly positive polynomial $P$. As in [Proposition 5.2.2(ii)](#part-the-exact-one-coordinate-test-on-choice-of-parameters-and-composition), preserve the finite integrals and the mean of $|f|$ within $o(1)$, while the functional on all four-column tests grows by at most $o(1)$, uniformly on the weight cube. This uses rotation invariance of the zero-trace-point spaces and the modulus of continuity of $f$.

Use the two gate functions $b_0,c_0$ of [Proposition 5.2.2(ii)](#part-the-exact-one-coordinate-test-on-choice-of-parameters-and-composition) with $g=|b_0|+|1-c_0|$ of small Haar mean. Take a strictly positive trigonometric polynomial probability $p$ on the third circle concentrating near 1 so the $p$-mean of $h=|1-b_0|+|c_0|$ is small. Use the product kernel $K$ of two Fejér kernels with $\|K*(fP)-fP\|_\infty=o(1)$. In [Proposition 5.2.3(ii)](#part-four-columns-for-the-two-coordinate-three-torus-variables-carried-by-two) take $D$ sufficiently large for the following finite data:

- $Pp$, the test matrices (independent of the third variable), and $K(y/(\cdot,\cdot))p$ for every $y\in\mathbb T^2$.

- Polynomial approximations to the continuous functions $Pp\,|f|$, $Pp\,h$ with $h$ in the third variable, and the products of $Pp\, f$ with the selected test columns.

Take the coefficient tolerance in [(5.2.22)](#equation-four-columns-for-the-two-coordinate-mixed-three-torus-variables-carried-by-two-2) as small as necessary **after** these choices, then the Fejér averaging degree and carriers in [Proposition 5.2.3(ii)](#part-four-columns-for-the-two-coordinate-three-torus-variables-carried-by-two). Use $\rho_0=(Pp)^\#$, and the kernel

$$
K_y^\#=(K(y/(\cdot,\cdot))p)^\# .
$$

 Each $K_y^\#$ is a nonnegative probability with constant marginals, and the bound in [(5.2.22)](#equation-four-columns-for-the-two-coordinate-mixed-three-torus-variables-carried-by-two-2) is uniform in $y$. For the finite data, averaging at subscript 1 against Haar recovers the original means to within $o(1)$ by uniform approximation and [(5.2.21)](#equation-four-columns-for-the-two-coordinate-mixed-three-torus-variables-carried-by-two). Also $\rho_0$ is uniformly close to $P(X,Y)p(Z)$.

Put $(X_i,Y_i,Z_i)=(X,Y,Z)(z^{J_i},w^{J_i})$. Use the recursion of [(5.2.14)](#equation-the-exact-one-coordinate-test-on-a-choice-of-parameters-and-composition-2) with the gate variable replaced throughout by $Z_i$ and the target variables $X_i,Y_i$ using the two inverse automorphisms just chosen. In particular $e_i=b_0(Z_i)\prod_{l<i} c_0(Z_l)$, $\sum_i|e_i|\le1$, and the composition into $F_*$ preserves the gap and inverse cost bound. Take $r$ close to one after all fixed functions and powers in [Proposition 5.2.3(v)](#part-four-columns-for-the-two-coordinate-the-reverse-bounds) have been chosen, then $R$ sufficiently large. With $x'=(\zeta,\omega)$,

<a id="equation-four-columns-for-the-two-coordinate-mixed-preparing-the-data"></a>

$$
\mathbb E_i\left(|F(r_i x')-f(X_i(x'),Y_i(x'))|^2+
                                      |1-e_i(r_i x')|\right)=o(1).
\tag{5.2.23}
$$

 As in [(5.2.15)](#equation-the-exact-one-coordinate-test-on-a-choice-of-parameters-and-composition-3), the active error uses the $h$-mean estimated above. Earlier errors use Haar for $Z$, which is inner with zero constant term, and uniform polynomial approximation of $g(Z)$ with frequency gap $J_i$ for the later density. Radial changes in the fixed functions at earlier and active scales are small by $r^{J_l/J_i}\in[r,1]$ for $l\le i$. Later scales are used only through contractivity. This proves also the last mean estimate of [(5.2.20)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization-4).

<a id="part-four-columns-for-the-two-coordinate-the-upper-bounds"></a>

#### (iv) The upper bounds

Take any disk columns $b_1,b_2$ and analytic matrix $H_0$ in [(5.4.1)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests). At the $i$-th circle split $b_1(r_i\zeta)=l+u$ and $b_2(r_i\omega)=l'+u'$ at frequencies $<J_i$ and $\ge J_i$. Denote by $v_s$ the four columns

$$
\overline l\otimes\overline{l'},\quad
     \overline u\otimes\overline{l'},\quad
     \overline l\otimes\overline{u'},\quad
     \overline u\otimes\overline{u'}
$$

 and set $a_s=\|v_s\|_{L^2(dm_2)}$. Each norm is the product of the corresponding circle norms. Their Haar Gram matrix is $\operatorname{diag}(a_s^2)$.

All individual split columns have uniformly bounded $L^4$ norm. For instance write $f_1=\zeta^{-J_i} b_1(r_i\zeta)$ and $g_1=P_{\ge0} f_1$, so $|g_1|=|u|$. Since $f_1-g_1$ has only strictly negative frequencies, using the inner product linear in its first argument,

$$
P_{\ge0}|g_1|^2=P_{\ge0}\langle f_1,g_1\rangle,\qquad
 \int |g_1|^4\le2\|P_{\ge0}|g_1|^2\|_2^2\le2.
$$

 Here $g_1$ is continuous in this application, and the factor two uses reality of $|g_1|^2$. Subtracting the high part bounds $l$. The same proof works for the other disk column. Consequently every Gram entry factors into two scalar circle functions bounded in $L^2$ independently of dimensions. By [(5.2.22)](#equation-four-columns-for-the-two-coordinate-mixed-three-torus-variables-carried-by-two-2) the Gram matrix for the probability

$$
K_y^\#(\zeta^{J_i},\omega^{J_i})\,dm_2
$$

 is at most $\operatorname{diag}(a_s^2+\eta)$ for arbitrarily prescribed small $\eta>0$, by taking $\kappa$ small in advance. There are only sixteen Gram entries.

Average the columns $H_0(r_i x')v_s/\sqrt{a_s^2+\eta}$ against this kernel, calling the resulting matrix $D(y)$. Jensen and the Gram bound give $\|D(y)\|\le1$ on the torus. It is polynomial in the two angles of $y$. At a kernel index $(u_0,v_0)$, the tested physical frequencies are [(5.2.21)](#equation-four-columns-for-the-two-coordinate-mixed-three-torus-variables-carried-by-two) for these indices and the frequencies $d$ of $p$, multiplied by $J_i$. More explicitly the characters in $K(y/(\cdot,\cdot))$ give negative indices on the inputs, so taking the negative in extracting the physical coefficient amounts to reversing $d,j$ in the symmetric boxes. A low first factor prohibits every first frequency $\le-J_i$ by analyticity of $H_0$, and likewise for a low second factor. Thus column 00 has the analytic quadrant, column 10 the second-coordinate-first order of [Proposition 5.2.3(iii)](#part-four-columns-for-the-two-coordinate-preparing-the-data), and column 01 the transposed order. This is exact, including when one of the two old indices is zero.

Put $\widetilde t_s=\sqrt{a_s^2+\eta}$. The pairing on this circle, up to $o(1)$, is

$$
\int_{\mathbb T^2} f(y)P(y)
                         \sum_s\widetilde t_s D_s(y)\,dm_2(y).
$$

 Indeed move the kernel to $fP$. The resulting weight on the physical angles is the averaged image of $(K*(fP))p$ evaluated at powers $J_i$. It differs in first norm by $o(1)$ from $f(X_i,Y_i)\rho_i$ by the kernel approximation and continuity in the averaging phase. For the kernel approximation the factor $p$ has averaged integral one by [(5.2.21)](#equation-four-columns-for-the-two-coordinate-mixed-three-torus-variables-carried-by-two). For the continuity error one may take $N$ large also for $fP\,p$ by uniform continuity in the phase, independently of the carriers. The replacement by the physical row then uses [(5.2.23)](#equation-four-columns-for-the-two-coordinate-mixed-preparing-the-data). All these errors are paired with $H_0\sum_s v_s$, of norm at most one. Replacing the four weights by $a_s$ costs at most $2\sqrt\eta$. We can now use [(5.2.17)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization) by [Proposition 5.2.3(iii)](#part-four-columns-for-the-two-coordinate-preparing-the-data), allowing a common phase. This proves the upper bound with $C((a_s)_s)+o(1)$ on the circle.

Use simplex entries for $b_1$ given by the Fourier masses on $[J_j,J_{j+1})$, $j\ge1$, with $J_{k+1}=\infty$, and all slack in $x_0$, and similarly for $b_2$ and $y$. As in [Proposition 5.2.2(iii)](#part-the-exact-one-coordinate-test-on-a-compression-that-preserves-the-joint-matrix-bound) the low norms are at most $\sqrt{U_{i-1}},\sqrt{V_{i-1}}$, the high ones at most $\sqrt{x_i}+r^R,\sqrt{y_i}+r^R$. Hence $a_s\le t_{i,s}+O(r^R)$. This proves the asserted upper bound for $\mathcal T$ by monotonicity. For the observable tests, average the three columns directly with the same kernel. Their matrix is already contractive on the samples. Analyticity in each required coordinate gives exactly the same support conclusions. This proves the upper bound for $W_k^{\rm obs}$, uniformly in the simplex points.

<a id="part-four-columns-for-the-two-coordinate-the-reverse-bounds"></a>

#### (v) The reverse bounds

Use the finite test matrices in [Proposition 5.2.3(iii)](#part-four-columns-for-the-two-coordinate-preparing-the-data) for the maximizing simplex points. For each matrix apply $\#$ with *no dependence on the third argument*. The resulting Laurent polynomial matrix $D^\#$ is a contraction on the torus. By [(5.2.21)](#equation-four-columns-for-the-two-coordinate-mixed-three-torus-variables-carried-by-two), column 00 is analytic, 10 has no negative $w$-index, 01 no negative $z$-index. Thus for a single sufficiently large fixed integer $n'$ the matrix of columns

$$
D_{00}^\#,\quad z^{n'}D_{10}^\#,\quad
             w^{n'}D_{01}^\#,\quad z^{n'}w^{n'}D_{11}^\#
$$

 is analytic and contractive on the bidisk by boundary phases and the maximum principle. Use all the finite tests in choosing $n'$, before $r$.

For the problem with four columns take

$$
b_1(z)=(\sqrt{x_0},\sqrt{x_j} z^{n'J_j}:1\le j\le k)^{\mathsf T},
 \qquad
  b_2(w)=(\sqrt{y_0},\sqrt{y_j} w^{n'J_j}:1\le j\le k)^{\mathsf T}.
$$

 For cell $i$ evaluate the shifted matrix for its chosen test at $(z^{J_i},w^{J_i})$. Multiply on the right by the tensor product of two two-row matrices. The first has row zero equal to $(b_{1,j}(z)/\sqrt{U_{i-1}})_{j<i}$ padded with zeros, interpreted as zero for zero denominator, and row one the coordinate row at $i$. Use the corresponding construction for $b_2$ with $V$. Order the four rows as $00,10,01,11$. These matrices are contractions by disjoint supports. Denote the resulting analytic matrix by $H_i$. As in [Proposition 5.2.2(iv)](#part-the-exact-one-coordinate-test-on-matching-lower-bound-with-one-common-analytic-matrix) use $H_0=\sum_i e_i H_i$ common to the $k$ circles. The mean cost of replacing it on sample $i$ by $H_i$ is $o(1)$.

On the torus the pairing of $H_i$ with $\overline b_1\otimes\overline b_2$ gives exactly $\sum_s t_{i,s}D_s^\#(\zeta^{J_i},\omega^{J_i})$, as all introduced powers cancel. At the sampled radius the error is uniformly small by $r\uparrow1$ for the fixed polynomials and the indices $j\le i$. For the observable problem use its chosen three shifted columns directly at the sampled points, multiplying 10 by $\bar\zeta^{n'J_i}$, 01 by $\bar\omega^{n'J_i}$, and 11 by both. This preserves the matrix norm, and each of the first two individual columns is contractive on its full domain by the shifted matrix construction with the first, respectively second, variable fixed at the indicated sample. Again the torus identity holds up to a uniformly small error on the sample.

Finally use [(5.2.23)](#equation-four-columns-for-the-two-coordinate-mixed-preparing-the-data) and replace $D^\#,\rho_0$ by their evaluations before phase averaging with the small uniform errors from [Proposition 5.2.3(ii)](#part-four-columns-for-the-two-coordinate-three-torus-variables-carried-by-two). The product means against $f$ are the chosen means up to $o(1)$ by the polynomial approximations of [Proposition 5.2.3(iii)](#part-four-columns-for-the-two-coordinate-preparing-the-data), since raising two angles to powers $J_i$ preserves Haar. This proves both reverse bounds. All approximation errors requiring small $\eta$, then $\kappa$, then large averaging degree, carriers and $n'$, then $r$ close to one and $R$ large, have the indicated order. No parameter of the design uses the dimensions or the Fourier degrees of the competing tests in [Proposition 5.2.3(iv)](#part-four-columns-for-the-two-coordinate-the-upper-bounds).

<a id="part-four-columns-for-the-two-coordinate-what-this-gives-for-inversion"></a>

#### (vi) What this gives for inversion

On a norming law for $F_*$ as in [Proposition 5.4.1(ii)](#part-an-equivalent-mixed-test-on-interior-a-short-version-of-the-shifted-construction), $\lambda_0=1/C_{F_*}$. Thus at **one** fixed $k\ge2$, a bound

<a id="equation-four-columns-for-the-two-coordinate-mixed-what-this-gives-for-inversion"></a>

$$
\mathcal T(F,\nu)\ge W_k^{\rm obs}(F,\nu)+\tau
                       \quad(\tau>0)
\tag{5.2.24}
$$

 for every row and template law of [(5.4.39)](#equation-one-family-of-interior-laws-for-ordered-result-2) implies $C_{F_*}\le1/\tau$ for every starting row. Indeed by [(5.2.20)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization-4) the margin is at most $\lambda_0+2\epsilon$ on the constructed data. The implication allows an arbitrarily thin prescribed collar. Conversely, given a uniform inverse bound, such a $k$ exists. The constant conjugate columns give $\mathcal T\ge1/\sup C_F$, and $W_k^{\rm obs}\le1/\sqrt k$ by contractivity and [(5.2.19)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization-3). One can also use the stronger sufficient condition with $\int|F|\,d\nu/\sqrt k$ in place of $W_k^{\rm obs}$, by [(5.2.19)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization-3)–[(5.2.20)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization-4).

There are limits to omitting parts of this score. Let $L_z=C(0,1,0,0),\ L_w=C(0,0,1,0)$, and $L=\max(L_z,L_w)$. One has

<a id="equation-four-columns-for-the-two-coordinate-mixed-what-this-gives-for-inversion-2"></a>

$$
W_k^+\ge \frac{\sqrt{A_*^2+(k-1)L^2}}{k}.
\tag{5.2.25}
$$

 Indeed for $L=L_z$ put all $y$ mass at 1 and none of the $x$ mass at 0. The first cell uses just 11, whose value is $A_*$ by the normalized pointwise adjoint of $F_*$. Later cells use just 10. Optimize the unit vector $(\sqrt{x_i})$ by Cauchy–Schwarz. The other case is symmetric. In particular the unrestricted component 11 really can be synthesized at a single scale with both conjugates, although inserting a conjugate bidisk column directly in [(5.4.1)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests) would be invalid. For $k=1$ the formula gives $W_1=A_*$. For a constant row of norm $d$, $C(t)=d\|t\|$, $W_k=d$ and $W_k^+=d/\sqrt k$ by choosing equal increments of $U_iV_i$ from zero to one.

No uniform margin in [(5.2.24)](#equation-four-columns-for-the-two-coordinate-mixed-what-this-gives-for-inversion) has been shown. The equality of the limiting upper and lower formulas on these laws prevents a strict improvement based solely on changing the high-frequency loss while ignoring the first column. One can ask whether in the trace algebras of [(5.2.17)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization) the bound for the joint test of 10 and 01 can be estimated by the larger of the two separate norms, and how much the common analytic first column contributes when its value is small.

<a id="proposition-joint-trace-tests-on-a-norming-cross-and-on-power"></a>

### Proposition 5.2.4. Joint trace tests on a norming cross and on power extensions

An explicit obstruction for the mixed test of [Proposition 5.2.3](#proposition-four-columns-for-the-two-coordinate-mixed-test). Even on an exact norming law, the two trace directions cannot in general be replaced by the larger of their separate norms times the Euclidean input length. The associated three-column score can reach the upper bound of [(5.2.19)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization-3) strictly above the single-column scale. The second example gives a related obstruction for near-norming data conditional on actual failure, at an explicitly changed length and gap.

<a id="part-joint-trace-tests-on-a-norming-an-exact-computation-on-two-circles"></a>

#### (i) An exact computation on two circles

Use the notation of [Proposition 5.2.3](#proposition-four-columns-for-the-two-coordinate-mixed-test), trace points zero, and parameters $0<c<1,\ d=\sqrt{1-c^2}$. Take

$$
F_*=(c,dzw),\qquad
      \sigma=\tfrac12(\delta_1\otimes m_{\mathbb T}
                               +m_{\mathbb T}\otimes\delta_1).
$$

 The closed-bidisk gap is $c$, the upper bound one and the inverse cost $1/c$ by evaluation at zero and the constant inverse. On either component the second entry integrates to zero against every analytic coefficient. Hence $\lambda_0=c$, with $\int F_*G\,d\sigma$ bounded by $c\|G\|_{2,\sigma}$. Equality in the minimum second norm follows from the same inverse, so this is also an exact law of [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects).

For nonnegative $s,r$ define

$$
\Phi_c(s,r)=\max_{0\le v\le c}(sv+r\sqrt{1-v^2})
    =\begin{cases}
      \sqrt{s^2+r^2}, & s\le c\sqrt{s^2+r^2},\\
      cs+dr,&s>c\sqrt{s^2+r^2}.
     \end{cases}
$$

 For the four-column functional in [(5.2.17)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization) one has

<a id="equation-joint-trace-tests-on-a-norming-cross-an-exact-computation-on-two-circles"></a>

$$
\begin{aligned}
 C(t)=&\tfrac12\Phi_c\left(\|(t_{00},t_{10})\|,\|(t_{01},t_{11})\|\right)\\
      &+\tfrac12\Phi_c\left(\|(t_{00},t_{01})\|,\|(t_{10},t_{11})\|\right).
 \end{aligned}
\tag{5.2.26}
$$

**Upper bound.** On $z=1$ the entries in columns 00 and 10 are analytic in $w$. Multiply the second output row by $w$ and average. This preserves contraction and the objective for the constant row $(c,d)$, and annihilates the second output in the indicated two columns. Rotate the input coordinates within the two groups to put the weights on one unit vector in each. Thus one must optimize over contractions

$$
\begin{pmatrix} u&v'\\0&y\end{pmatrix}
$$

 with objective $\Re(csu+crv'+dry)$. The exact constraint is $|u|,|y|\le1,\ |v'|^2\le(1-|u|^2)(1-|y|^2)$ by the determinant test. Take nonnegative entries and maximize first in $y$ and $v'$. This gives $csu+r\sqrt{c^2(1-u^2)+d^2}$, so $v=cu$ gives the first term of [(5.2.26)](#equation-joint-trace-tests-on-a-norming-cross-an-exact-computation-on-two-circles). On $w=1$ interchange the groups as indicated.

**Lower bound.** Take the optimal numerical matrices on each component, undo the group rotations and multiply their second outputs by $\bar w$, respectively $\bar z$. Denote the resulting contractions by $M_1(w),M_2(z)$. On the first, columns 00 and 10 are constant, and on the second, columns 00 and 01 are constant. With the gates of [Proposition 5.2.2(ii)](#part-the-exact-one-coordinate-test-on-choice-of-parameters-and-composition) set $h(t)=t b_0(t),\ l(t)=c_0(t)$. Use the one matrix

$$
h(z)l(w) M_1(w)+h(w)l(z) M_2(z).
$$

 Its norm is at most $|h(z)|(1-|h(w)|)+|h(w)|(1-|h(z)|)\le1$. Column 00 is analytic on the bidisk. Column 10 is analytic in $w$, with analytic trace at $w=0$ because $h(0)=0$ kills the part containing $\bar z$. The opposite assertion holds for 01. On the first component of the law the matrix is $l(w)M_1(w)$, and on the second it is $l(z)M_2(z)$. Since $l\to1$ off 1 as the gate parameter tends to one, dominated convergence proves [(5.2.26)](#equation-joint-trace-tests-on-a-norming-cross-an-exact-computation-on-two-circles). There is no mass at the intersection.

In particular

<a id="equation-joint-trace-tests-on-a-norming-cross-an-exact-computation-on-two-circles-2"></a>

$$
L_z=L_w=(1+c)/2,\qquad
   C(0,2^{-1/2},2^{-1/2},0)=
      \begin{cases}1,&c\ge2^{-1/2},\\ (c+d)/\sqrt2,&c<2^{-1/2}.\end{cases}
\tag{5.2.27}
$$

 This is strictly greater than $(1+c)/2$ for the entire open range. On the lower interval use concavity of $(c+\sqrt{1-c^2})/\sqrt2-(1+c)/2$ and its positive endpoint values. For $c\ge2^{-1/2}$ the full bound

<a id="equation-joint-trace-tests-on-a-norming-cross-an-exact-computation-on-two-circles-3"></a>

$$
W_k^+=1/\sqrt k
\tag{5.2.28}
$$

 holds at every $k$. In fact take $U_i=V_i=\sqrt{i/k}$ including $i=0$ in [(5.2.18)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization-2). Then $t_{i,10}=t_{i,01}$, and after omitting 00 the squared norm in each restricted group is at most half the total. By [(5.2.26)](#equation-joint-trace-tests-on-a-norming-cross-an-exact-computation-on-two-circles) each value is $1/\sqrt k$. This realizes [(5.2.19)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization-3). It strictly improves the lower bound in [(5.2.25)](#equation-four-columns-for-the-two-coordinate-mixed-what-this-gives-for-inversion-2) for $k>1$ at these parameters.

<a id="part-joint-trace-tests-on-a-norming-adding-distant-powers-while-preserving-near-norming"></a>

#### (ii) Adding distant powers while preserving near norming

Fix any parent $F$ of length $m$ and gap $\delta$, upper bound one, and write $\lambda=1/C_F$. Let $0<\alpha<1,\ \beta=\sqrt{(1-\alpha^2)/2}$. For any $\epsilon>0$, first smooth an exact inverse norming probability for $F$ into a strictly positive trigonometric polynomial probability $\sigma$ with

$$
\sup_{\|G\|_\infty\le1,\ G\in A^m}
                \left|\int FG\,d\sigma\right|\le\lambda+\epsilon .
$$

 Use product Fejér convolution and a small Haar mixture as in [Proposition 5.2.2(ii)](#part-the-exact-one-coordinate-test-on-choice-of-parameters-and-composition). Choose $N$ larger than both degrees of the density. Then

<a id="equation-joint-trace-tests-on-a-norming-cross-adding-distant-powers-while-preserving-near"></a>

$$
F_*=(\alpha F,\ \beta z^N,\ \beta w^N),\qquad
     \alpha\lambda\le1/C_{F_*}\le\lambda_0
                                      \le\alpha(\lambda+\epsilon).
\tag{5.2.29}
$$

 The row has gap at least $\alpha\delta$ on the whole closed bidisk and upper bound one. Use extended inverse columns for the first inequality and the normalized inverse test for the second. Both added terms vanish against analytic coefficients on this law by the degree condition. This proves the last inequality and accounts for the actual parent cost.

For any interior trace points the separate norms satisfy

<a id="equation-joint-trace-tests-on-a-norming-cross-adding-distant-powers-while-preserving-near-2"></a>

$$
L_z,\ L_w\ \le\sqrt{\alpha^2+\beta^2}.
\tag{5.2.30}
$$

 Indeed in 10 the term with $w^N$ vanishes even for unrestricted dependence on the first angle, by integration in $w$. The remaining pointwise row has the displayed norm bound. Use the other coordinate in 01.

Choose the trace points $a,b$ sufficiently close to 1 along the real radius. Let $B_a(w)=(a-w)/(1-aw)$ and similarly for $B_b$. On the torus put

$$
V_1=e_{m+1}\bar z^N B_a(w),\qquad
    V_2=e_{m+2}\bar w^N B_b(z).
$$

 These unit columns are pointwise orthogonal and belong to the trace classes 10 and 01 since their constrained traces are zero. The real integrals of $F_* V_j$ are at least $\beta(1-\epsilon)$ by dominated convergence for the fixed smoothed law. Consequently

<a id="equation-joint-trace-tests-on-a-norming-cross-adding-distant-powers-while-preserving-near-3"></a>

$$
\begin{aligned}
   C(0,2^{-1/2},2^{-1/2},0)&\ge(1-\epsilon)\sqrt{1-\alpha^2},\\
                 W_k^+&\ge(1-\epsilon)\sqrt{1-\alpha^2}/\sqrt k
                                   \qquad(k\ge1).
 \end{aligned}
\tag{5.2.31}
$$

 For the second line use the simplex choices of [(5.2.28)](#equation-joint-trace-tests-on-a-norming-cross-an-exact-computation-on-two-circles-3). At one cell let $t=t_{i,10}=t_{i,01}$, $s=t_{i,11}$, $h=\sqrt{2t^2+s^2}=1/\sqrt k$. For columns 10, 01 and 11 take

$$
\frac{\sqrt2 t}h V_1,\qquad \frac{\sqrt2 t}h V_2,\qquad
                           \frac{s}{\sqrt2 h}(V_1+V_2).
$$

 The squared operator norm is $2t^2/h^2+s^2/h^2=1$ by the two-row coefficient matrix. The real pairing is at least $\sqrt2\beta(1-\epsilon)h$. This calculation keeps 11 in the same contraction. Column 00 can simultaneously be a normalized near-inverse of the initial row $F$ in the first $m$ slots, by orthogonality of the outputs.

In particular take $\alpha<1/\sqrt3$. Then $\sqrt{1-\alpha^2}>\sqrt{\alpha^2+\beta^2}$. Under hypothetical failure for $m,\delta$, take $\epsilon=o(\lambda)$ along a failure sequence in [(5.2.29)](#equation-joint-trace-tests-on-a-norming-cross-adding-distant-powers-while-preserving-near). This gives actual parents of length $m+2$ and fixed gap $\alpha\delta$ with divergent inverse costs, and near-norming laws with $\lambda_0/(1/C_{F_*})\to1$. Even there the aggregate 10 and 01 value exceeds the larger separate norm by a fixed amount. This conditional statement does not assert that the smoothed laws are exact norming laws for the enlarged row. The first example already concerns an exact law, but with bounded inverse cost.

These tests preclude a general reduction to the larger single-coordinate score without further hypotheses. They leave the margin [(5.2.24)](#equation-four-columns-for-the-two-coordinate-mixed-what-this-gives-for-inversion) open. The powers in [(5.2.29)](#equation-joint-trace-tests-on-a-norming-cross-adding-distant-powers-while-preserving-near) suggest checking whether simultaneous ordered lifts of both coordinates give an actual analytic column, as opposed to attaining the measured high-frequency terms.

<a id="section-analytic-gain-singular-parts-and-curve-transfer"></a>

## 5.3. Analytic gain, singular parts and curve transfer

For fixed trace data, let $\Lambda$ be the maximal Euclidean length of the two trace correlations. [Theorem 5.3.1](#theorem-the-two-trace-directions-and-the-size-of-the-analytic) separates their contribution from the effect of a common analytic column. For the score $W_k^+$ defined there, [(5.3.5)](#equation-the-next-term-of-the-joint-trace-formula) gives the next term of $kW_k^+$ after $\sqrt{k}\Lambda$, by optimizing on the set where the first maximum is attained.

The decomposition into singular parts in [Proposition 5.3.3](#proposition-singular-parts-of-the-joint-trace-test) and the transfer in [Proposition 5.3.4](#proposition-curve-transfer-for-the-full-and-the-singular-trace-costs) have different hypotheses. On a semigroup curve the finite description of the optimum in [Proposition 5.3.5](#proposition-rational-optima-and-finite-norming-laws-on-the-curve) requires strict separation of the reciprocal cost from the minimum length of the row on the circle. The degree estimate gives no uniform conditioning as the parent and the curve vary.

<a id="theorem-the-two-trace-directions-and-the-size-of-the-analytic"></a>

### Theorem 5.3.1. The two trace directions and the size of the analytic gain

Fix any finite row length. We solve a part of the two-simplex optimization in [Proposition 5.2.3](#proposition-four-columns-for-the-two-coordinate-mixed-test), including when the preferred direction varies from circle to circle. On the constructed templates the strict gain is quantitatively comparable from below to the square of the original analytic norm and from above to the norm. This does not give a lower bound independent of that norm.

<a id="part-the-two-trace-directions-and-the-the-two-different-data-sets"></a>

#### (i) The two different data sets

In the observable case use a fixed row with $\delta\le |F|\le1$ on the whole closed bidisk, $J_i=R^i,\ r_i=r^{1/J_i}$ with $R\ge2$ integral, $0<r<1$, and the equal mixture with angular probability densities $\rho_i(\zeta,\omega)=\rho_0(\zeta^{J_i},\omega^{J_i})$. The single strictly positive trigonometric polynomial $\rho_0$ has Haar marginals. Use $F_i=F(r_i\zeta,r_i\omega)$, expectation $E_i$ against $\rho_i$, $A_i=E_i|F_i|$, and the classes of [Proposition 5.2.3(i)](#part-four-columns-for-the-two-coordinate-the-joint-optimization). Specifically $D,E$ have the forms $d(\zeta,r_i\omega),e(r_i\zeta,\omega)$, with continuous columns of norm at most one on the products of the full circle and closed disk in the indicated order, analytic in the disk variable. The third column $B$ is continuous in both angles. Impose $\|[D,E,B]\|\le1$ pointwise on the sample torus.

In the trace case all data are the same for each $i$. Use an initial row $F_*$, torus law $\sigma$, and two trace points $a,b\in\mathbb D$. Use $F_i=F_*$, $E_i=E_\sigma$, $A_i=A_*=E_\sigma|F_*|$, and $D\in\mathcal L_a^m,E\in\mathcal R_b^m$. Thus the two disk variables range up to the boundary and the traces at $w=a$, respectively $z=b$, must be analytic in the other coordinate, as in [(5.2.17)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization). The same joint contraction bound holds on the torus. In either case $B$ is unrestricted apart from continuity and the joint matrix bound.

Define the compact subset $K_i\subset\mathbb R_+^3$ by closing the triples

$$
(u,v,h)=(|E_i F_iD|,|E_i F_iE|,|E_i F_iB|)
$$

 of all admissible matrices. Individual phases are free. We have $u^2+v^2+h^2\le A_i^2$ by the integrated row norm. Put

$$
\Lambda_i=\max_{K_i}\sqrt{u^2+v^2}.
$$

 Only the first two columns are needed for this number, with their **joint** constraint. Write $\mathcal W$ for $W_k^{\rm obs}$ or $W_k^+$, respectively. At two simplex points $x,y$ indexed by $0,\ldots,k$, put $U_i=\sum_{j\le i}x_j,\ V_i=\sum_{j\le i}y_j,\ P_i=U_iV_i$, and

$$
l_i=\sqrt{x_i V_{i-1}},\qquad n_i=\sqrt{U_{i-1} y_i},\qquad
 z_i=\sqrt{x_i y_i},\qquad e_i=\sqrt{P_i-P_{i-1}}.
$$

 Here $z_i$ denotes a real weight. Then $l_i^2+n_i^2+z_i^2=e_i^2$ and

$$
k\mathcal W=\max_{x,y}\sum_{i=1}^k\max_{K_i}(l_i u+n_i v+z_i h).
$$

<a id="part-the-two-trace-directions-and-the-matching-different-optimal-directions"></a>

#### (ii) Matching different optimal directions

For both data sets,

<a id="equation-the-two-trace-directions-and-the-size-matching-different-optimal-directions"></a>

$$
\boxed{\quad
 \sqrt{\sum_i\Lambda_i^2}\ \le\ k\mathcal W\
 \le\sqrt{\sum_i\Lambda_i^2}+\max_i\sqrt{A_i^2-\Lambda_i^2}.
 \quad}
\tag{5.3.1}
$$

 Of course $k\mathcal W\le\sqrt{\sum_i A_i^2}$ also holds. For the upper bound take $a_i'=\sqrt{l_i^2+n_i^2}$, $q_i=\sqrt{u^2+v^2}$. It suffices to show

$$
a_i' q_i+z_i\sqrt{A_i^2-q_i^2}
       \le e_i\Lambda_i+z_i\sqrt{A_i^2-\Lambda_i^2},
             \quad 0\le q_i\le\Lambda_i.
$$

 If $e_i=0$ it is immediate. If $A_i a_i'/e_i\ge\Lambda_i$, maximize the left side at $\Lambda_i$. Otherwise the left side is at most $e_i A_i$, and $z_i/e_i\ge\sqrt{1-(\Lambda_i/A_i)^2}$ gives the result by $\Lambda_i+A_i-\Lambda_i^2/A_i\ge A_i$. Sum using $\sum e_i^2\le1,\ \sum z_i\le1$.

For the lower bound prescribe arbitrary strictly positive increments $d_i$ summing to one and set $P_0=0,\ P_i=\sum_{j\le i}d_j$. Independently at each $i$ with $\Lambda_i>0$, choose a maximizing direction $(a_i,b_i)=(u,v)/\Lambda_i$, and choose any nonnegative unit direction if $\Lambda_i=0$. There are two simplex points with these $P_i$ and

$$
(l_i,n_i)=a_i'(a_i,b_i)\qquad(i\ge2).
$$

 Indeed start with $U_k=V_k=1$ and work downwards. For $i\ge2$ solve the increasing scalar equation

$$
(1+a_i^2 s_i)(1+b_i^2 s_i)=P_i/P_{i-1},\qquad s_i>0.
$$

 Divide $U_i,V_i$ by the two factors to obtain $U_{i-1},V_{i-1}$. Their product is correct and $l_i^2=a_i^2 s_i P_{i-1},\ n_i^2=b_i^2 s_i P_{i-1}$. Finally take $U_0=V_0=0$, hence $l_1=n_1=0,\ z_1=e_1$.

At each cell start with the two columns $D,E$ approaching the maximizing pair, with phases chosen. Use the three columns

$$
(a_i'/e_i)D,\qquad (a_i'/e_i)E,\qquad
                         (z_i/e_i)(a_iD+b_iE).
$$

 The coefficient matrix from the three inputs to two has product with its adjoint $(a_i'/e_i)^2 I+(z_i/e_i)^2(a_i,b_i)^{\mathsf T}(a_i,b_i)\le I$. The separate domain bounds still hold, and the third column has no trace condition. The contribution approaches $e_i\Lambda_i$, including at $i=1$. Taking $d_i$ proportional to $\Lambda_i^2$, by approximation if needed, proves [(5.3.1)](#equation-the-two-trace-directions-and-the-size-matching-different-optimal-directions). The argument uses the unrestricted column to make up the length of each two-direction input. Dropping that column would not justify the same lower bound.

<a id="part-the-two-trace-directions-and-the-quantitative-gain-on-the-trace-data"></a>

#### (iii) Quantitative gain on the trace data

Use the trace case of [Theorem 5.3.1(i)](#part-the-two-trace-directions-and-the-the-two-different-data-sets), with $\Lambda_i=\Lambda$, and retain [Proposition 5.2.3](#proposition-four-columns-for-the-two-coordinate-mixed-test)'s full $W_k$ allowing the additional analytic column. Set

$$
\lambda_0=\sup_{\|G\|_\infty\le1,\ G\in A^m}|E_\sigma F_*G|,
 \quad
 L=\max\{\sup |E_\sigma F_*D|,\sup |E_\sigma F_*E|\}
$$

 with the individual trace classes above. For every $k\ge2$,

<a id="equation-the-two-trace-directions-and-the-size-quantitative-gain-on-the-trace-data"></a>

$$
\boxed{\qquad
 \sqrt{(W_k^+)^2+\left(\frac{L^4}{8 A_*^4}\lambda_0\right)^2}
       \ \le W_k\le W_k^++\lambda_0 .
 \qquad}
\tag{5.3.2}
$$

 There is also the useful direct lower bound

<a id="equation-the-two-trace-directions-and-the-size-quantitative-gain-on-the-trace-data-2"></a>

$$
W_k\ge \frac1{k\sqrt k}\sum_{i=1}^k
                      \sqrt{\Lambda^2+(i-1)\lambda_0^2}.
\tag{5.3.3}
$$

For fixed simplex points write $s_i'=\max_{K_i}(l_i u+n_i v+z_i h)$. The full value on cell $i$ is at least $\sqrt{(s_i')^2+\lambda_0^2 P_{i-1}}$. Indeed concatenate near optimizers for the analytic column and the three remaining columns, first multiplying each block by its own scalar, the two scalars having squared sum one. The operator bound follows by multiplying by the adjoint. Optimize the two scalars. This proves [(5.3.3)](#equation-the-two-trace-directions-and-the-size-quantitative-gain-on-the-trace-data-2) by [Theorem 5.3.1(ii)](#part-the-two-trace-directions-and-the-matching-different-optimal-directions) with equal increments.

Now choose simplex points maximizing $W_k^+$. Then

$$
\sum_i(s_i')^2\le A_*^2,\qquad
       \sum_i s_i'\ge\sqrt{A_*^2+(k-1)L^2}.
$$

 For the second inequality put all mass of one simplex at index 1 and the other on $1,\ldots,k$, using only the unrestricted column at the first index and the preferred trace at the others. The unrestricted optimum is $A_*$ by the continuous normalized adjoint. Optimize the square roots of the latter simplex masses. Thus

$$
\frac{(k-1)L^2}2
   \le\sum_i s_i'\sum_{j<i}s_j'
   \le A_*\sqrt{k-1}\sum_i s_i'\sqrt{P_{i-1}}
   \le A_*^2\sqrt{(k-1)\sum_i P_{i-1}},
$$

 since $\sum_{j<i}(s_j')^2\le A_*^2 P_{i-1}$. It follows that $k^{-1}\sum_i\sqrt{P_{i-1}}\ge k^{-1}\sum_i P_{i-1}\ge L^4/(8A_*^4)$. Apply the triangle inequality in $\mathbb R^2$ to the individual lower bounds on the full values to get [(5.3.2)](#equation-the-two-trace-directions-and-the-size-quantitative-gain-on-the-trace-data). The upper bound is the first-column estimate of [Proposition 5.2.3](#proposition-four-columns-for-the-two-coordinate-mixed-test). In particular $W_k+W_k^+\le2 A_*$, so the margin is at least $\lambda_0^2 L^8/(128 A_*^9)$.

<a id="part-the-two-trace-directions-and-the-actual-parents-and-limits-of-the-inference"></a>

#### (iv) Actual parents and limits of the inference

Here $L$ has a positive lower bound depending only on $m,\delta$. For example choose a disk algebra inverse at the slice $w=a$, extend it constantly in $w$ as $J_0$, and choose a continuous family $J(z,\cdot)$ of disk algebra inverses on the first circle. For the latter use the disk corona bound with slack, scalar pairing correction on small neighborhoods of each parameter, then a continuous partition of unity. If these inverses have norm at most $C$ with $C=C(m,\delta)$, then

$$
J_0+(1-F_*J_0)J
$$

 is an inverse in $\mathcal L_a^m$ of norm at most $C+(1+C)C$. This uses the whole gap. The disk algebra bound follows from the bounded holomorphic disk theorem by dilation and scalar correction as in [Proposition 5.2.2](#proposition-the-exact-one-coordinate-test-on-a-family-of-templates). There is no need for a uniform modulus in the parameter.

For an exact law as in [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects), $\lambda_0=1/C_{F_*}$ by [(4.6.1)](extremal-probabilities.md#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims) and normalized near inverses. Apply [(5.2.20)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization-4) with its **single common** analytic matrix and the tensor of two disk columns in the actual test. On those composed parents and laws the observable margin obeys

<a id="equation-the-two-trace-directions-and-the-size-actual-parents-and-limits-of-the"></a>

$$
\frac{L^8}{128A_*^9 C_{F_*}^2}-2\epsilon
 \ \le\ \mathcal T(F,\nu)-W_k^{\rm obs}(F,\nu)
 \ \le\ \frac1{C_{F_*}}+2\epsilon .
\tag{5.3.4}
$$

 The right inequality gives inversion from a uniform positive lower gain at a fixed $k$, by letting the design error tend to zero for each initial row. The left inequality is a lower gain on these particular constructions and still depends on the unknown cost. It does not apply to arbitrary physical laws by identifying their separate optimizers with a common analytic matrix.

For a constant row of length norm $d$, $\Lambda=A_*=d$ and [(5.3.1)](#equation-the-two-trace-directions-and-the-size-matching-different-optimal-directions) gives $W_k^+=d/\sqrt k$, while $W_k=d$. The norming cross of [Proposition 5.2.4](#proposition-joint-trace-tests-on-a-norming-cross-and-on-power) with $c\ge 1/\sqrt2$ has $\Lambda=1$ although $L<1$, so [(5.3.1)](#equation-the-two-trace-directions-and-the-size-matching-different-optimal-directions) again gives the correct exact score. For a numerical check of the backward recursion, take $k=1,2,3,11,100,1000$, $q=0,\ldots,39$, $d_i$ proportional to $(1+\sin(2.75(i-1)+q))^2$, $a_i^2=(1+\sin(1.24qi))/2$ except set $a_i^2=1$ for even $q$ and $i=2\bmod5$. With $s_i=2h/(1+\sqrt{1+4a_i^2 b_i^2h})$, $h=P_i/P_{i-1}-1$, the largest absolute error in the increment and direction cross products over the 44680 cells was below $4\cdot10^{-16}$ in a double precision check. The exact identities above are independent of this computation.

The optimal correction of order $1/k$ in [(5.3.1)](#equation-the-two-trace-directions-and-the-size-matching-different-optimal-directions) for fixed trace data is computed in [Proposition 5.3.2](#proposition-the-next-term-of-the-joint-trace-score). An unrestricted third column can point into unused output directions even on an exact law.

<a id="proposition-the-next-term-of-the-joint-trace-score"></a>

### Proposition 5.3.2. The next term of the joint trace score

Fix any finite row length. We compute the sharp next term in [(5.3.1)](#equation-the-two-trace-directions-and-the-size-matching-different-optimal-directions) for fixed trace data. The contribution can be nonzero on an exact law. We give a finite estimate to specify which limit requires fixed data.

<a id="part-the-next-term-of-the-joint-formula"></a>

#### (i) Formula

Use the trace case throughout [Theorem 5.3.1(i)](#part-the-two-trace-directions-and-the-the-two-different-data-sets). Thus $K=K_i$ is the compact set of triples of absolute correlations of columns from $\mathcal L_a^m,\mathcal R_b^m,C(\mathbb T^2)^m$, with their common matrix bound one. Write $A=A_*=\int|F_*|\,d\sigma$ in this argument, and $\Lambda=\max_{K}\sqrt{u^2+v^2}>0$, positive by [Theorem 5.3.1(iv)](#part-the-two-trace-directions-and-the-actual-parents-and-limits-of-the-inference). Then

<a id="equation-the-next-term-of-the-joint-trace-formula"></a>

$$
\boxed{\quad
 k W_k^+-\sqrt{k}\Lambda\longrightarrow
 2G,\qquad
 G=\max\left\{\frac{uvh}{\Lambda^2}:(u,v,h)\in K,\quad
                         u^2+v^2=\Lambda^2\right\}.
 \quad}
\tag{5.3.5}
$$

 In particular $0\le2G\le\sqrt{A^2-\Lambda^2}$. The two trace directions and the unused portion of the common output budget all enter the second term. Given the first two columns $T=[D,E]$, the best third integral is exactly

<a id="equation-the-next-term-of-the-joint-trace-formula-2"></a>

$$
\int \sqrt{|F_*|^2-|F_*D|^2-|F_*E|^2}\,d\sigma .
\tag{5.3.6}
$$

 Indeed put $L=(I-TT^*)^{1/2}$, so every allowed $B$ satisfies $BB^*\le L^2$. The choice $B=L^2 F_*^*/\sqrt{|L F_*^*|^2+\epsilon}$ has continuous values and meets the bound, and its integral tends to the stated value. Consequently $G$ can also be computed with maximizing sequences of the first two columns, using the limit superior of the weighted residual [(5.3.6)](#equation-the-next-term-of-the-joint-trace-formula-2).

<a id="part-the-next-term-of-the-joint-lower-bound"></a>

#### (ii) Lower bound

Choose a triple attaining $G$ and put $\alpha=u/\Lambda,\ \beta=v/\Lambda$. Use $U_i=(i/k)^{\alpha^2}, V_i=(i/k)^{\beta^2}$, including $i=0$ with zero exponent interpreted as the constant one. Then $P_i=i/k$. Use the chosen triple in every cell, which is legitimate by compact closure. For $i\ge2$ the formulas in [Theorem 5.3.1](#theorem-the-two-trace-directions-and-the-size-of-the-analytic) give

$$
\begin{aligned}
 \sqrt k\, l_i
 &=\sqrt{(i-1)((1+1/(i-1))^{\alpha^2}-1)}
                       \ge\alpha\sqrt{1-1/i},\\
 \sqrt k\, n_i&\ge\beta\sqrt{1-1/i},\qquad
 \sqrt k\, z_i\ge \alpha\beta\,(1-1/i)/\sqrt i .
 \end{aligned}
$$

 Use $(1+x)^r-1\ge rx/(1+x)$ for $0\le r\le1,\ x\ge0$ by integrating the derivative, and $z_i=l_i n_i/\sqrt{P_{i-1}}$. Thus summing and using the integral comparison for $\sum i^{-1/2}$,

<a id="equation-the-next-term-of-the-joint-trace-lower-bound"></a>

$$
kW_k^+\ge \sqrt k\Lambda+2G-O(A(1+\log k)/\sqrt k).
\tag{5.3.7}
$$

 The implied constant is absolute. At an endpoint direction the third summand in this lower bound contributes zero to the limit.

<a id="part-the-next-term-of-the-joint-upper-bound"></a>

#### (iii) Upper bound

For $s>0$ define a relaxed maximum

$$
G_s=\max\{ h a b:(u,v,h)\in K,\ a,b\ge0,\ a^2+b^2\le1,\
                                  au+bv\ge\Lambda-s\}.
$$

 As $s\downarrow0$ this decreases to $G$ by compactness and equality in Cauchy–Schwarz. Use maximizing simplex points and maximizing triples in their cells. Set $a_i=l_i/e_i,\ b_i=n_i/e_i$ with zero values for zero denominators. Put $f_i=\Lambda-a_i u_i-b_i v_i\ge0$. By [(5.3.1)](#equation-the-two-trace-directions-and-the-size-matching-different-optimal-directions) and $\sum z_i\le1$,

<a id="equation-the-next-term-of-the-joint-trace-upper-bound"></a>

$$
\Lambda\left(\sqrt k-\sum_i e_i\right)+\sum_i e_i f_i
                      \le\sum_i z_i h_i\le A .
\tag{5.3.8}
$$

 Both terms on the left are nonnegative. Hence

$$
\sum_i(e_i-1/\sqrt k)^2\le\frac{2A}{\Lambda\sqrt k},\qquad
  \max_i e_i\le d:=\frac1{\sqrt k}+
                            \sqrt{\frac{2A}{\Lambda\sqrt k}} .
$$

 Use a fixed $0<t<1$. The indices with $P_{i-1}<t$ form an initial segment, possibly empty, with last product at most $t+d^2$. On this segment $\sum z_i\le\sqrt{t+d^2}$ by Cauchy–Schwarz on the increments of $U,V$. On the rest

$$
z_i h_i=\frac{e_i^2}{\sqrt{P_{i-1}}}a_i b_i h_i .
$$

 Those with $f_i>s$ have $\sum e_i^2\le d A/s$ by [(5.3.8)](#equation-the-next-term-of-the-joint-trace-upper-bound), and $a_i b_i h_i\le A/2$. On the remaining cells use $a_i b_i h_i\le G_s$ and

$$
\frac{e_i^2}{\sqrt{P_{i-1}}}
 =(\sqrt{P_i}-\sqrt{P_{i-1}})(1+\sqrt{P_i/P_{i-1}})
 \le(\sqrt{P_i}-\sqrt{P_{i-1}})(1+\sqrt{1+d^2/t}).
$$

 We obtain for every such $s,t$

<a id="equation-the-next-term-of-the-joint-trace-upper-bound-2"></a>

$$
kW_k^+-\sqrt k\Lambda
 \le A\sqrt{t+d^2}+\frac{d A^2}{2s\sqrt t}
                       +(1+\sqrt{1+d^2/t})G_s .
\tag{5.3.9}
$$

 Take $k\to\infty$, then $s,t\downarrow0$. This proves [(5.3.5)](#equation-the-next-term-of-the-joint-trace-formula) with [(5.3.7)](#equation-the-next-term-of-the-joint-trace-lower-bound). Without a uniform estimate on $G_s-G$, [(5.3.9)](#equation-the-next-term-of-the-joint-trace-upper-bound-2) gives no uniform error in the upper asymptotic over varying rows.

<a id="part-the-next-term-of-the-joint-sharpness-on-an-exact-law"></a>

#### (iv) Sharpness on an exact law

Let $F_*=(c,d_0(zw)^n)$, $0<c<1,\ d_0=\sqrt{1-c^2},\ n\ge1$, with Haar law and any trace points. The gap is $c$ and the inverse cost $1/c$, by evaluation at zero and a constant inverse. Haar is an exact law since the second entry integrates to zero with every analytic coefficient and [(4.6.1)](extremal-probabilities.md#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims) holds with $g=(1,0)^{\mathsf T}$. It integrates to zero also in each separate trace column by the analytic variable there. Thus $\Lambda=c$ by the first output row constraint, attained with $D=E=(1,0)^{\mathsf T}/\sqrt2$. For these choices the third column $(0,\overline{zw}^{\,n})^{\mathsf T}$ gives $h=d_0$, so $2G=d_0$ by the upper bound. The term of order $1/k$ in $W_k^+$ can therefore be as large as [(5.3.1)](#equation-the-two-trace-directions-and-the-size-matching-different-optimal-directions) permits.

As a check for $c=0.6,d_0=0.8$, take $U_i=V_i=\sqrt{i/k}$ and the three displayed columns. The lower value for $kW_k^+-c\sqrt{k}$ is

$$
d_0+\frac c{\sqrt k}\sum_{i=1}^k
        \left(\sqrt{1-(\sqrt i+\sqrt{i-1})^{-2}}-1\right).
$$

 At $k=100,10^4,10^6$ it is respectively about $0.70505,0.78705,0.79836$ against upper bound $0.8$. The calculation checks the sum and scaling. The limit follows from the proof.

These results concern the high columns of [Proposition 5.2.3](#proposition-four-columns-for-the-two-coordinate-mixed-test). In particular they cannot replace the analytic column by a projection of the unrestricted residual. A possible use of the latter is to examine variations of optimal trace columns by multipliers from their respective algebras, where positivity on the two orders has to be compatible with one common multiplier on the bidisk.

<a id="proposition-singular-parts-of-the-joint-trace-test"></a>

### Proposition 5.3.3. Singular parts of the joint trace test

Fix any finite row length. Fix the closed-bidisk row class of [Proposition 5.2.3](#proposition-four-columns-for-the-two-coordinate-mixed-test). On a singular law with absolutely continuous marginals, all three trace columns together have an explicit optimum even in the presence of a fixed analytic first column. The resulting gain is linear in the reciprocal cost. This is still a cost-dependent estimate.

<a id="part-singular-parts-of-the-joint-trace-the-measure-and-the-two-orders"></a>

#### (i) The measure and the two orders

Write $F=F_*$, $\mathcal A=A(\mathbb D^2)$, $m$ for Haar in integrals, and $\lambda=1/C_F$. Let $\sigma$ be a probability on $\mathbb T^2$ with both marginals absolutely continuous relative to circle Haar. Decompose $\sigma=\sigma_s+\sigma_c$ into singular and absolutely continuous parts relative to product Haar. There is a Borel set $E$ carrying $\sigma_s$, null for product Haar, **every** vertical and horizontal section of which is Haar null. Indeed take a singular support and remove the strips of exceptional first or second coordinates given by Fubini. The marginals ensure that this removes no mass.

Use the two trace algebras $\mathcal L_a,\mathcal R_b$ of [(5.2.17)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization). If a finite complex measure $N$ annihilates either of these algebras in bilinear integration, then

<a id="equation-singular-parts-of-the-joint-trace-test-the-measure-and-the-two-orders"></a>

$$
N|_E=0 .
\tag{5.3.10}
$$

 For the first algebra it annihilates $c(z)\beta_a(w)w^n$ for every continuous $c$ and $n\ge0$, where $\beta_a(w)=(w-a)/(1-\bar a w)$. Disintegrate $|N|$ over its own first marginal, including the phase in the conditional measures for $N$. Thus almost every conditional measure multiplied by $\beta_a$ annihilates the disk algebra, by the countable moments. By the one-variable F. and M. Riesz theorem it is absolutely continuous. Multiplication by the boundary phase is invertible, proving [(5.3.10)](#equation-singular-parts-of-the-joint-trace-test-the-measure-and-the-two-orders) by the section property, and the second case interchanges coordinates.

For completeness the one-variable implication follows by smoothing a disk annihilator by Fejér kernels. The densities are analytic polynomials with zero constant coefficient and uniformly bounded first norms. Factor each nonzero one as $B u^2$, removing its interior zeros by a finite Blaschke product $B$ and taking an analytic square root of the zero-free quotient. The analytic factors $Bu,u$ have bounded second norms by boundary modulus (the square root is bounded for each fixed polynomial). Pass to weak subsequences in the two Hardy spaces. Each fixed coefficient of the product converges by its finite convolution formula, so the limiting measure equals the product of the two second norm limits in the weak sense of Fourier coefficients. This product is integrable by Cauchy–Schwarz. Here the two factors themselves are only known to converge weakly.

The marginal hypothesis is automatic for an exact law as in [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects) when $\lambda C_{\rm disk}<1$, using any uniform strict upper bound $C_{\rm disk}$ for disk algebra inverse costs at this fixed length and gap. Indeed the row $Q=F-\lambda g^*$ on $\sigma$ annihilates $\mathcal A^m$ in integration by [(4.6.1)](extremal-probabilities.md#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims). Every marginal of $w^n Q\,d\sigma$ onto $z$, $n\ge0$, is therefore absolutely continuous. On a Haar-null carrier of the singular part of $\sigma_Z$, all these conditional moments are zero almost everywhere for that marginal. At such a $z$, test the conditional equality with a disk algebra inverse of $F(z,\cdot)$ of norm less than $C_{\rm disk}$. It gives $1\le\lambda C_{\rm disk}$ since $|g|=1$, a contradiction. No choice measurable in $z$ is required. The other coordinate is identical.

<a id="part-singular-parts-of-the-joint-trace-exact-effect-of-the-singular-part"></a>

#### (ii) Exact effect of the singular part

In [(5.2.17)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization) take nonnegative weights $t=(p,t_{10},t_{01},t_{11})$ and put $q=(t_{10}^2+t_{01}^2+t_{11}^2)^{1/2}$. Fix the first analytic column $G$ with $\|G\|_\infty<1$. For a finite positive law $\tau$, let $B_G(\tau)$ be the supremum of the real pairing of $F$ with the three weighted remaining columns $T=[D_{10},D_{01},D_{11}]$ on $\tau$, with $\|[G,T]\|_\infty\le1$. Then

<a id="equation-singular-parts-of-the-joint-trace-test-exact-effect-of-the-singular-part"></a>

$$
\boxed{\quad B_G(\sigma)=B_G(\sigma_c)+
                q\int \sqrt{|F|^2-|FG|^2}\,d\sigma_s .\quad}
\tag{5.3.11}
$$

 The fixed-column contribution $p\Re\int FG\,d\sigma$ must be added before optimizing over $G$. Taking only strict first columns for this optimization costs nothing, since scaling down the first column alone preserves joint contractivity.

To prove [(5.3.11)](#equation-singular-parts-of-the-joint-trace-test-exact-effect-of-the-singular-part), put $L=(I-GG^*)^{1/2}$, positive definite and continuously invertible on the torus. The norm on the trace-column space is $\|L^{-1}T\|_\infty$, exactly by the operator inequality $TT^*\le I-GG^*$. The natural row-matrix measure for the functional is

$$
dW_0=(t_{10},t_{01},t_{11})^{\mathsf T}F\,d\sigma
$$

 with pairing $\int\operatorname{tr}(dW_0\,T)$. For this weighted norm, the cost of an extension given by $W$ is the total variation of $dW L$ in the nuclear norm. This is ordinary continuous-function duality after substituting $T=L X$, with the trace norm dual to the operator norm in the finite matrix spaces. Equivalently integrate the pointwise dual norm of the density with respect to any dominating scalar measure, using approximation of measurable contractions by continuous ones in first norm. The real supremum equals the complex norm by phasing all three columns.

By norm-preserving extension the optimum is the least such cost over $W$ agreeing with $W_0$ on the trace columns. The first two rows of $W-W_0$ annihilate their respective classes entrywise, and the last is zero. Thus all these extensions coincide on $E$ by [(5.3.10)](#equation-singular-parts-of-the-joint-trace-test-the-measure-and-the-two-orders). On $E$ the cost is exactly $q\int |F L|\,d\sigma_s$ by the rank-one nuclear norm. Off $E$ the restriction is an extension for $\sigma_c$, so its cost is at least $B_G(\sigma_c)$. The reverse inequality follows by adding two extensions, or subadditivity and the pointwise bound. Finally $|F L|^2=|F|^2-|FG|^2$.

In particular for a purely singular law with these marginals

<a id="equation-singular-parts-of-the-joint-trace-test-exact-effect-of-the-singular-part-2"></a>

$$
\begin{aligned}
 C(t)&=\sup_{\|G\|_\infty\le1,\ G\in\mathcal A^m}
      \int \big(p\Re FG+q\sqrt{|F|^2-|FG|^2}\big)\,d\sigma,\\
 C_+(t)&=q A_*,\qquad W_k^+=A_*/\sqrt k,\qquad A_*=\int |F|\,d\sigma .
 \end{aligned}
\tag{5.3.12}
$$

 The non-strict version in the first line follows by scaling and dominated convergence. The last formula uses equal increments $P_i=i/k$ of [Theorem 5.3.1](#theorem-the-two-trace-directions-and-the-size-of-the-analytic).

<a id="part-singular-parts-of-the-joint-trace-left-and-right-multipliers-on-a-maximizing-direction"></a>

#### (iii) Left and right multipliers on a maximizing direction

There is also a joint positive extension before fixing a first column. Use the two trace columns only as in [Theorem 5.3.1](#theorem-the-two-trace-directions-and-the-size-of-the-analytic), with $G=0$, and choose a direction $s=(s_1,s_2)^{\mathsf T}\ge0,\ |s|=1$ attaining the maximum $\Lambda$ over directions of the norm of $T\mapsto\int FTs\,d\sigma$. Take a least cost extension $B\,d\mu$ as in [Proposition 5.3.3(ii)](#part-singular-parts-of-the-joint-trace-exact-effect-of-the-singular-part) with two rows, $\mu$ positive of mass $\Lambda$ and $\|B\|_1=1$ in nuclear norm $\mu$-almost everywhere. Write

$$
P=(B^* B)^{1/2},\qquad Q=(BB^*)^{1/2}.
$$

 These are positive of trace one, on output and input spaces respectively. If $T_n$ are contractive maximizing matrices with real pairings tending to $\Lambda$, then

<a id="equation-singular-parts-of-the-joint-trace-test-left-and-right-multipliers-on-a"></a>

$$
T_n B\to P,\qquad B T_n\to Q
                     \quad\text{in }L^1(\mu;S_1).
\tag{5.3.13}
$$

 Indeed for a pointwise singular decomposition $B=\sum d_j u_j v_j^*$, $d_j\ge0,\sum d_j=1$, the two errors in trace norm are each bounded by $\sqrt{2(1-\Re\operatorname{tr}BT_n)}$. Use the bounds on $|T_nu_j-v_j|$ and $|T_n^*v_j-u_j|$, weighting by $d_j$. Integrate by Cauchy–Schwarz. Thus for every analytic square matrix $U$ on the output and diagonal $D$ with scalar entries in the respective trace algebras,

<a id="equation-singular-parts-of-the-joint-trace-test-left-and-right-multipliers-on-a-2"></a>

$$
\begin{aligned}
 \int\operatorname{tr}(P U)\,d\mu&=\lim_n\int F U T_n s\,d\sigma,\\
 \int\operatorname{tr}(Q D)\,d\mu&=\lim_n\int F T_n D s\,d\sigma.
 \end{aligned}
\tag{5.3.14}
$$

 Both products used for testing remain in the two classes. In particular $\int Q_{jj}\,d\mu=s_j^2\Lambda$: the two complex integrals of the columns tend to $\Lambda s$ by the definition of $\Lambda$ and equality in the Euclidean norm bound. Also

<a id="equation-singular-parts-of-the-joint-trace-test-left-and-right-multipliers-on-a-3"></a>

$$
\int F (I-P)J\,d\mu=0 \quad(J\in\mathcal A^m).
\tag{5.3.15}
$$

 Use $U=JF$ and $U=(FJ)I$ in the first line. Their right sides agree. On $E$ we have exactly

<a id="equation-singular-parts-of-the-joint-trace-test-left-and-right-multipliers-on-a-4"></a>

$$
d\mu=|F|\,d\sigma_s,\qquad
             P=F^*F/|F|^2,\qquad Q=ss^*
\tag{5.3.16}
$$

 by [(5.3.10)](#equation-singular-parts-of-the-joint-trace-test-the-measure-and-the-two-orders) and the density normalization. Off $E$ these pointwise formulas are not consequences of the common moment identities.

<a id="part-singular-parts-of-the-joint-trace-the-gain"></a>

#### (iv) The gain

For every purely singular law as in [(5.3.12)](#equation-singular-parts-of-the-joint-trace-test-exact-effect-of-the-singular-part-2), put $\lambda_0=\sup_{\|G\|_\infty\le1}|\int FG\,d\sigma|$ over algebra columns. For $k\ge2$,

<a id="equation-singular-parts-of-the-joint-trace-test-the-gain"></a>

$$
\boxed{\quad a_k\lambda\le W_k-W_k^+\le\lambda_0,\qquad
          a_k=\frac{\sum_{i=1}^k(\sqrt i-1)}{k\sqrt k} .\quad}
\tag{5.3.17}
$$

 For the lower estimate take normalized near inverses scaled by $0\le u\le1$ in [(5.3.12)](#equation-singular-parts-of-the-joint-trace-test-exact-effect-of-the-singular-part-2), giving $FG\to u\lambda$ uniformly. Since $\lambda\le |F|$ everywhere,

$$
\sqrt{|F|^2-u^2\lambda^2}\ge |F|-\lambda+\lambda\sqrt{1-u^2}.
$$

 This follows by squaring or the derivative in $|F|$. Optimize $pu+q\sqrt{1-u^2}$ to get $C(t)\ge \lambda\sqrt{p^2+q^2}+(A_*-\lambda)q$. Use $P_i=i/k$, $p=\sqrt{P_{i-1}}, q=\sqrt{P_i-P_{i-1}}$, giving [(5.3.17)](#equation-singular-parts-of-the-joint-trace-test-the-gain). The upper bound is [Proposition 5.2.3](#proposition-four-columns-for-the-two-coordinate-mixed-test)'s first-column estimate. At $k=2$ the coefficient is $(\sqrt2-1)/(2\sqrt2)$ and $a_k\to2/3$. These are gains depending on inverse cost.

When $|F|=A_*$ on the law and $\lambda_0=\lambda$, set $c=\lambda/A_*$. Jensen's inequality in [(5.3.12)](#equation-singular-parts-of-the-joint-trace-test-exact-effect-of-the-singular-part-2) and the same constant-pairing lower tests give

<a id="equation-singular-parts-of-the-joint-trace-test-the-gain-2"></a>

$$
C(t)= A_*\max_{0\le v\le c}(p v+q\sqrt{1-v^2}),\qquad
 W_k=\frac{A_*}{k}b_k,\quad
 b_0=0,\qquad b_i=\sqrt{b_{i-1}^2+2c b_{i-1}+1}.
\tag{5.3.18}
$$

 For Jensen use $\int\sqrt{A_*^2-|FG|^2}\le\sqrt{A_*^2-|\int FG|^2}$. For the recursion every increasing $P_i$ ending at 1 is available by $U_i=V_i=\sqrt{P_i}$, with arbitrary $P_0$. On the last cell put $u=\sqrt{P_{k-1}}$. Scaling all preceding products gives the maximum

$$
\max_{0\le v\le c,\ 0\le u\le1}
        \big((b_{k-1}+v)u+\sqrt{1-v^2}\sqrt{1-u^2}\big).
$$

 Optimize in $u$, then take $v=c$. This also proves the upper bound using $c=\lambda_0/A_*$ for a law with $\lambda_0\ge\lambda$, with the lower bound still at $\lambda/A_*$.

For a constant row [(5.3.18)](#equation-singular-parts-of-the-joint-trace-test-the-gain-2) gives $b_k=k$ as required. On the cross in [Proposition 5.2.4](#proposition-joint-trace-tests-on-a-norming-cross-and-on-power) both marginals have an atom. The section hypothesis here fails, and its different formula [(5.2.26)](#equation-joint-trace-tests-on-a-norming-cross-an-exact-computation-on-two-circles) is consistent with that distinction. Even for absolutely continuous marginals one cannot omit the singularity in [(5.3.12)](#equation-singular-parts-of-the-joint-trace-test-exact-effect-of-the-singular-part-2), by the exact Haar example in [Proposition 5.3.2(iv)](#part-the-next-term-of-the-joint-sharpness-on-an-exact-law).

The curve transfer in [Proposition 5.3.4](#proposition-curve-transfer-for-the-full-and-the-singular-trace-costs) gives singular input laws with controlled parent moments without assuming that the exact law of [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects) is singular. The cost and the order of the choices matter in this transfer.

<a id="proposition-curve-transfer-for-the-full-and-the-singular-trace-costs"></a>

### Proposition 5.3.4. Curve transfer for the full and the singular trace costs

This result concerns fixed finite row length and whole closed-bidisk gap. Quantitative transfer to [Proposition 5.1.2](#proposition-the-last-gap-analytic-moments-and-the-full-corona-estimate)'s curves gives purely singular input laws for [Proposition 5.2.3](#proposition-four-columns-for-the-two-coordinate-mixed-test) with the same limiting first-column budget as an arbitrary torus law. The estimates still carry the original inverse cost.

<a id="part-curve-transfer-for-the-full-and-a-positive-transfer"></a>

#### (i) A positive transfer

Let $A=A(\mathbb D^2)$, $\delta\le |F|\le1$ on the closed bidisk, $\lambda=1/C_F$ in [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects)'s notation. For $N\ge2$ put

$$
\pi_N(t)=(t^N,t^{N+1}),\quad f_N=F\circ\pi_N,\quad
   \Gamma=\langle N,N+1\rangle,\quad d=N(N-1)-1 .
$$

 Let $A_\Gamma$ be the disk algebra with Fourier support in $\Gamma$, the uniform closure of the restricted algebra by Fejér approximation. Write $\lambda_N$ for the reciprocal inverse cost for $f_N$ in $A_\Gamma$. It is positive by restricting an algebra inverse. Restriction is contractive, so $\lambda_N\ge\lambda$.

For $x=(z,w)$ on the torus use the probability kernel

$$
K_N(t)=\left|\sum_{j=0}^{N-2}\sqrt{2/N}\sin((j+1)\pi/N)t^j\right|^2,
 \qquad
 dP_x(t)=K_N(z/t^N)K_N(w/t^{N+1})\,dm_1(t).
$$

 The constant coefficient of $K_N$ is one by summing sine squares. Its first coefficient is $\cos(\pi/N)$ by the adjacent-sum identity for the sine vector with zero values at both ends outside the index set. These formulas include $N=2$. The only frequency pair $(u,v)$ with $|u|,|v|\le N-1$ and $Nu+(N+1)v=0$ is zero. Therefore

<a id="equation-curve-transfer-for-the-full-and-the-a-positive-transfer"></a>

$$
P_x(\mathbb T)=1,\quad
 \int |z-t^N|^2dP_x=\int|w-t^{N+1}|^2dP_x
        =2(1-\cos(\pi/N))\le\pi^2/N^2 .
\tag{5.3.19}
$$

The map $S_N Y(x)=\int Y\,dP_x$ takes arbitrary bounded boundary functions supported in $\Gamma$ to bidisk polynomials, contractively also for matrix norms. Indeed a coefficient in the output at $(u,v)$ comes from the input at $Nu+(N+1)v$. For $|u|,|v|\le N-2$ this is in $\Gamma$ only if $u,v\ge0$. Otherwise a nonnegative representation would require adding $l(N+1,-N)$ for a nonzero integer $l$, making one component negative. Contractivity follows by integration and the maximum principle.

Set

$$
\eta_N=\sup_x\int |F(x)-f_N(t)|\,dP_x(t).
$$

 This tends to zero by [(5.3.19)](#equation-curve-transfer-for-the-full-and-the-a-positive-transfer) and uniform continuity. If the partial derivatives are bounded up to the boundary then

<a id="equation-curve-transfer-for-the-full-and-the-a-positive-transfer-2"></a>

$$
\boxed{\quad 0\le\lambda_N-\lambda\le\eta_N
   \le \frac{\pi}{N}(\|F_z\|_\infty+\|F_w\|_\infty).\quad}
\tag{5.3.20}
$$

 The first two inequalities need no differentiability. For the last use disk chords and Cauchy–Schwarz. For the middle one take columns $Y$ of norm at most one solving $f_NY=c$ for constants increasing to $\lambda_N$. Then $\|FS_NY-c\|_\infty\le\eta_N$. When $c>\eta_N$, dividing by $FS_NY$ gives cost at most $1/(c-\eta_N)$. The same argument for any bounded analytic $\Gamma$-column gives the identical bound for the reciprocal cost in that larger space.

<a id="part-curve-transfer-for-the-full-and-transferring-a-whole-law"></a>

#### (ii) Transferring a whole law

For any torus probability $\sigma$ set $\tau_N=\int P_x\,d\sigma(x)$ and $\sigma_N=(\pi_N)_*\tau_N$. The latter is singular for product Haar with absolutely continuous marginals. In fact $\tau_N$ has a nonnegative trigonometric polynomial density, and every vertical and horizontal section of the curve is finite. We have $\sigma_N\to\sigma$ weakly by [(5.3.19)](#equation-curve-transfer-for-the-full-and-the-a-positive-transfer).

For $p,q\ge0$ let

$$
J_\sigma(p,q)=\sup_{\|G\|_\infty\le1,\ G\in A^m}
     \int \big(p\Re FG+q\sqrt{|F|^2-|FG|^2}\big)\,d\sigma .
$$

 Use $J^\Gamma_{\tau_N}$ for the corresponding one-variable supremum for $f_N$ over $A_\Gamma$. Then

<a id="equation-curve-transfer-for-the-full-and-the-transferring-a-whole-law"></a>

$$
J_{\sigma_N}(p,q)\le J^\Gamma_{\tau_N}(p,q)
        \le J_\sigma(p,q)+\sqrt{p^2+q^2}\,\eta_N,\qquad
  J_{\sigma_N},\ J^\Gamma_{\tau_N}\longrightarrow J_\sigma .
\tag{5.3.21}
$$

 Convergence is uniform on compact weight sets for each fixed $F,\sigma$. Indeed for fixed contractive column $Y$ the integrand as a function of a row $f$ is

$$
p\Re fY+q|f(I-YY^*)^{1/2}|
$$

 and is Lipschitz with constant $\sqrt{p^2+q^2}$ by the sum of the two squared defect norms. For fixed $f$ the integrand is concave in $Y$ by concavity of the upper hemisphere over the complex disk. Replace $f_N(t)$ by $F(x)$ at the indicated cost and use Jensen for $P_x$ to replace $Y$ by $S_NY$. This proves the upper bound. Restriction proves the lower comparison, and testing each fixed algebra column gives the liminf by weak convergence. The functions are 1-Lipschitz in the two weights so a finite net suffices.

On $\sigma_N$, [(5.3.12)](#equation-singular-parts-of-the-joint-trace-test-exact-effect-of-the-singular-part-2) identifies the trace score $C(t)$ of [Proposition 5.2.3](#proposition-four-columns-for-the-two-coordinate-mixed-test) with $J_{\sigma_N}(p,q)$, where $p=t_{00}$ and $q$ is the Euclidean norm of the remaining weights. This claim also has a direct verification for any law on the curve. For strict $G$, put $L=(I-GG^*)^{1/2}$ and take the pointwise optimal high columns

$$
T=L (FL)^*/|FL|\ (t_{10},t_{01},t_{11})/q
$$

 for $q>0$. They are continuous and jointly contractive with $G$. Divide column 10 by the boundary phase $\beta_a(w)$ of [Proposition 5.3.3](#proposition-singular-parts-of-the-joint-trace-test) and 01 by $\beta_b(z)$. Approximate the resulting three columns by trigonometric polynomials. Multiply the first by $(\bar z^{N+1}w^N)^l$, the second by its reciprocal, then restore the separate phases. For sufficiently large $l$, column 10 is analytic in $w$ with zero trace at $a$ and 01 has the transposed property. The powers equal one on the curve and preserve the joint norm pointwise. Any small violation is removed by scaling down the three columns, since $\|L^{-1}\|_\infty<\infty$ and $\|L^{-1}T\|_\infty\le1$ before approximation. The zero-weight case and passage to non-strict $G$ follow directly.

<a id="part-curve-transfer-for-the-full-and-actual-templates"></a>

#### (iii) Actual templates

Take any norming law as in [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects) $\sigma$ for $F$. Thus $\sup_{\|G\|_\infty\le1}|\int FG\,d\sigma|=\lambda$ by [(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2) and normalized near inverses. In particular

$$
\lambda\le J_{\sigma_N}(1,0)\le\lambda+\eta_N .
$$

 Define $\widehat W_k(\sigma)$ by [(5.2.18)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization-2) with $C(t)$ replaced by $J_\sigma(p,q)$ using the weights above. This auxiliary score can be larger than the actual trace score on the original law. With $A_*=\int |F|\,d\sigma$, [(5.3.21)](#equation-curve-transfer-for-the-full-and-the-transferring-a-whole-law), [(5.3.12)](#equation-singular-parts-of-the-joint-trace-test-exact-effect-of-the-singular-part-2) and [(5.3.17)](#equation-singular-parts-of-the-joint-trace-test-the-gain) give

<a id="equation-curve-transfer-for-the-full-and-the-actual-templates"></a>

$$
a_k\lambda\le\widehat W_k(\sigma)-A_*/\sqrt k\le\lambda,\qquad
   a_k=\frac{1}{k\sqrt k}\sum_{i=1}^k(\sqrt i-1).
\tag{5.3.22}
$$

 Here $k\ge2$. Apply [(5.2.20)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization-4) to $F,\sigma_N$ with errors tending to zero. For any prescribed collar width this gives composed rows $F'$ of the same length and whole-bidisk gap, $C_{F'}\le C_F$, and actual interior laws $\nu$ of [(5.4.39)](#equation-one-family-of-interior-laws-for-ordered-result-2) such that along the sequence

<a id="equation-curve-transfer-for-the-full-and-the-actual-templates-2"></a>

$$
\mathcal T(F',\nu)\to\widehat W_k(\sigma),\qquad
 W_k^{\rm obs}\to A_*/\sqrt k,\qquad
 \int |F'|\,d\nu\to A_* .
\tag{5.3.23}
$$

 The mixed test here uses one common analytic matrix and the two separate conjugate disk columns. For constant boundary modulus $A_*$, [(5.3.18)](#equation-singular-parts-of-the-joint-trace-test-the-gain-2) gives the exact limit $A_* b_k(\lambda/A_*)/k$ by the same Jensen and constant-column-pairing bounds, now directly on $J_\sigma$.

Consequently for **each** fixed $k\ge2$, a uniform positive lower bound for the limiting excess over the coarse score in [(5.3.23)](#equation-curve-transfer-for-the-full-and-the-actual-templates-2), for all starting rows and their norming laws in [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects), is equivalent to uniform inversion. This assertion concerns the displayed construction and its limits. A uniform positive gain over the coarse score for all physical data at an arbitrary prescribed small $k$ is a separate question. The construction gives no inverse bound independent of $\lambda$. Rational optimal columns under strict separation and accumulation of errors at many radii are treated separately in [Proposition 5.3.5](#proposition-rational-optima-and-finite-norming-laws-on-the-curve) and [Proposition 5.4.7](#proposition-the-reciprocal-cost-in-the-mixed-test-at-all-numbers).

<a id="proposition-rational-optima-and-finite-norming-laws-on-the-curve"></a>

### Proposition 5.3.5. Rational optima and finite norming laws on the curve

The argument applies under strict separation of the reciprocal inverse cost from the boundary minimum. For algebra rows on [Proposition 5.3.4](#proposition-curve-transfer-for-the-full-and-the-singular-trace-costs)'s curve the exact law then has a positive density almost everywhere. Polynomial rows admit finite certificates of both primal and dual optimality. The degree bounds increase with the conductor.

<a id="part-rational-optima-and-finite-norming-laws-exact-law-and-its-support"></a>

#### (i) Exact law and its support

Fix $N\ge2$. Use $f=f_N,\ \gamma=\lambda_N$ of [Proposition 5.3.4](#proposition-curve-transfer-for-the-full-and-the-singular-trace-costs), $c=N(N-1),\ d=c-1,\ \Gamma=\langle N,N+1\rangle$. Assume

$$
\gamma<\min_{\mathbb T}|f|,\qquad \Delta=|f|^2-\gamma^2.
$$

 The hypothesis holds for all large $N$ for a fixed parent with $\lambda<\delta$, by [(5.3.20)](#equation-curve-transfer-for-the-full-and-the-a-positive-transfer-2). There is no assertion of a common threshold in $N$ for arbitrary algebra parents.

Apply [(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic)–[(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2) with $A_\Gamma$ on the circle. Briefly, separate the convex upper set of continuous majorants of $|Y|^2$ for $fY=\gamma$ from the open set of functions strictly less than 1. Monotonicity gives a positive separating functional, normalized to a probability $\tau$. The minimum squared norm in the analytic closure equals 1 by correcting approximations with a fixed algebra inverse. Its unique minimizer $g$ is the $L^2(\tau)$ limit of any algebra near optimizers $Y_n$ with $fY_n=\gamma,\ \|Y_n\|_\infty\to1$, by orthogonality to the kernel. Thus $|g|=1$ almost everywhere. For any algebra column $Y$, $\gamma Y-g fY$ is in the kernel, hence $\int fY\,d\tau=\gamma\int g^*Y\,d\tau$.

Let $Q=(f-\gamma g^*)\,d\tau$ be a row measure. In bilinear integration

<a id="equation-rational-optima-and-finite-norming-laws-on-exact-law-and-its-support"></a>

$$
Q\perp A_\Gamma,\qquad Qg=0,\qquad
  Qf^*=\Delta\,d\tau,\qquad
  \gamma g^*\Delta\,d\tau=f\Delta\,d\tau-\Delta Q .
\tag{5.3.24}
$$

 Here and below orthogonality for measures means annihilation without conjugating the analytic test. For $j=qN+r,\ 0\le r<N$, membership in $\Gamma$ means $q\ge r$. For $d-j$ this pair becomes $(N-2-q,N-1-r)$, giving $j\notin\Gamma$ exactly when $d-j\in\Gamma$, for every integer. Consequently

<a id="equation-rational-optima-and-finite-norming-laws-on-exact-law-and-its-support-2"></a>

$$
\operatorname{supp}\widehat{t^d Q}
                                  \subset\Gamma .
\tag{5.3.25}
$$

 The one-variable measure theorem proved in [Proposition 5.3.3(i)](#part-singular-parts-of-the-joint-trace-the-measure-and-the-two-orders) gives an analytic integrable density for $t^d Q$ (subtract its constant if necessary). By [(5.3.24)](#equation-rational-optima-and-finite-norming-laws-on-exact-law-and-its-support), $\tau=p\,dm_1$. Furthermore $|Q/dm_1|=\sqrt{\Delta}\,p$. Some component of the shifted row is nonzero, so it is nonzero almost everywhere and its modulus has integrable logarithm. To see the latter, remove the zero at the origin of its analytic extension, then apply the submean inequality to the logarithm on radii tending to one. Its positive part has bounded integral by the first norm, so Fatou's lemma bounds the negative part at the boundary. Thus $p>0$ almost everywhere, with $\log p$ integrable.

A subsequence of $Y_n$ converges almost everywhere also for Haar. Bounded convergence shows $g$ has support in $\Gamma$ and is an inner column of the disk, $fg=\gamma$. It is the only contractive bounded analytic $\Gamma$-column solving this equation. Indeed Fejér approximation places every such column in the same weighted analytic closure, so uniqueness follows from the minimum there. This also gives equality of the bounded analytic and algebra infima under the displayed separation.

<a id="part-rational-optima-and-finite-norming-laws-the-degree-bound"></a>

#### (ii) The degree bound

Suppose now $f$ is a polynomial of degree $D$, and put $L=d+D$. For **every** such exact law,

<a id="equation-rational-optima-and-finite-norming-laws-on-the-degree-bound"></a>

$$
\boxed{\quad p=\frac{|a|^2}{\Delta},\qquad
          g=\frac{h}{a},\qquad
          \deg a,\deg h\le L,\quad |h|^2=|a|^2,\quad fh=\gamma a.\quad}
\tag{5.3.26}
$$

 Here $a$ is a nonzero outer polynomial, and $h$ is a column polynomial. All boundary zeros of $a$ cancel in $g$, which therefore attains the original algebra infimum after division by $\gamma$.

In fact $U\,dm_1=\Delta\,d\tau=Q f^*$ has no coefficients below $-d-D$ by [(5.3.25)](#equation-rational-optima-and-finite-norming-laws-on-exact-law-and-its-support-2), and is real. Thus $U$ is a nonzero nonnegative trigonometric polynomial of degree at most $L$. By the last identity of [(5.3.24)](#equation-rational-optima-and-finite-norming-laws-on-exact-law-and-its-support), $Ug^*$ has no coefficients below $-L$, since $\deg\Delta\le D$. It has none above $L$ by coanalyticity of $g^*$. Write $U=|a|^2$ by factoring the reciprocal conjugate root pairs, taking exterior roots and half the multiplicities of unit roots. The latter multiplicities are even by nonnegativity. This is the boundary-zero version of [Theorem 11.4.7(i)](semigroup-curves-and-concentrated-measures.md#part-reciprocal-matrices-for-the-weighted-semigroup-the-finite-matrix-and-the-budget). The polynomial $a$ generates a dense subspace $aH^2$ in $H^2$ after closure. For instance approximate 1 by $a(t)/a(rt)$ as $r\uparrow1$, with uniform boundary bounds for each boundary-root factor for $r\ge1/2$. Consequently the identity that $Ug=\bar a(ag)$ has no terms above $L$ gives

$$
ag\perp t^{L+1}a H^2,\qquad h=ag\in\mathbb C[t]^m,
                        \quad\deg h\le L .
$$

 The boundary modulus forces cancellation entrywise at every boundary zero, including multiplicities. This proves [(5.3.26)](#equation-rational-optima-and-finite-norming-laws-on-the-degree-bound).

The bound for the degree of $U$ can be attained. Take $f=(s,b t^N)$ with $s,b>0,\ s^2+b^2\le1$, from $F=(s,bz)$, and gap at most $s$. Evaluation at zero and the first column give $\gamma=s,\ g=(1,0)^{\mathsf T}$. For $0<e\le1/2$ take $p=1+2e\Re t^{d+N}$. The only negative frequency of $t^Np$ is $-d$, which tests the missing coefficient $d$. Thus [(5.3.24)](#equation-rational-optima-and-finite-norming-laws-on-exact-law-and-its-support) holds, and $\deg U=d+N$, although $g$ is constant.

<a id="part-rational-optima-and-finite-norming-laws-finite-verification-and-a-smaller-quotient"></a>

#### (iii) Finite verification and a smaller quotient

For a proposed number $0<\gamma<\min_{\mathbb T}|f|$, [(5.3.26)](#equation-rational-optima-and-finite-norming-laws-on-the-degree-bound) and the following checks suffice. Require a nonzero outer $a$, the two polynomial identities in [(5.3.26)](#equation-rational-optima-and-finite-norming-laws-on-the-degree-bound) (the modulus identity on the circle), and zero coefficients of $h/a$ at the finitely many gaps of $\Gamma$. Normalizing $\int |a|^2/\Delta=1$ is optional. Form

$$
T=t^{d+r}(f |a|^2-\gamma a h^*),\qquad
        \Delta=|b|^2,\quad r=\deg b,\qquad b^\sharp=t^r\bar b,
$$

 where $b$ has all zeros strictly outside the closed disk. Check that $T$ has no negative powers, is divisible entrywise by $b^\sharp$, and that $T/(b b^\sharp)$ has zero coefficients at all gaps. Indeed this quotient equals the density of $t^d Q$ with the indicated unnormalized weight. These tests are necessary by [(5.3.25)](#equation-rational-optima-and-finite-norming-laws-on-exact-law-and-its-support-2) since multiplication by $bb^\sharp$ preserves analyticity and all the roots of $b^\sharp$ are interior. Conversely they imply [(5.3.25)](#equation-rational-optima-and-finite-norming-laws-on-exact-law-and-its-support-2), hence $Q\perp A_\Gamma$. For any inverse $Y$, integration then yields

$$
\int p\,dm_1=\gamma\int g^*Yp\,dm_1
                    \le\gamma\|Y\|_\infty\int p\,dm_1
$$

 where the middle expression is real. The column $g/\gamma$ realizes the reverse inequality. These are finite tests of a certificate, without any uniform lower bound on the certified value.

There is a related quotient also for the original polynomial parent. Write $\chi=z^\alpha w^\beta$ for its bidegree bound, with $\alpha+\beta>0$. For a norming law $\sigma$ of $F$ as in [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects), put $d\mu=(|F|^2-\lambda^2)d\sigma$, with the corresponding $g$ of [(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic). Then

<a id="equation-rational-optima-and-finite-norming-laws-on-finite-verification-and-a-smaller-quotient"></a>

$$
\mu,\quad g^*d\mu\quad\perp\chi A .
\tag{5.3.27}
$$

 In fact $\chi F^*$ and $\chi(|F|^2-\lambda^2)$ are analytic, so the first conclusion follows by testing $Q=(F-\lambda g^*)d\sigma$ on $\chi F^*A$, the second from the last identity in [(5.3.24)](#equation-rational-optima-and-finite-norming-laws-on-exact-law-and-its-support) with the original data. This argument requires no absolute continuity on the bidisk.

On the curve with $M=N\alpha+(N+1)\beta$, the identical argument shows that $1,g_1,\ldots,g_m$ belong to

<a id="equation-rational-optima-and-finite-norming-laws-on-finite-verification-and-a-smaller-quotient-2"></a>

$$
\mathcal H_U\ominus t^M\mathcal H_U,\qquad
         \mathcal H_U=\overline{A_\Gamma}^{\,L^2(U\,dm_1)} .
\tag{5.3.28}
$$

 They belong to the closure by [(5.3.26)](#equation-rational-optima-and-finite-norming-laws-on-the-degree-bound). The dimension is exactly $M$. In each residue modulo $M$ take its least representative in $\Gamma$, possible by the conductor property. The remaining monomials of $\Gamma$ are in $t^M A_\Gamma$, and the selected ones are independent modulo the closed shift range because every coefficient is continuous in the weighted norm on $A_\Gamma$. For the latter, take coefficients after multiplying by $a$ and recover each original coefficient by a finite triangular system using $a(0)\ne0$. The range is closed by isometry. This proves the dimension assertion, which is linear in $N$ at fixed bidegree even though $d$ is quadratic. It does not give conditioning of the quotient as $N$ and the parent vary.

<a id="section-interior-circles-and-multiple-radial-bands"></a>

## 5.4. Interior circles and multiple radial bands

An unrestricted number of interior circles is allowed in the equivalence of [Proposition 5.4.1](#proposition-an-equivalent-mixed-test-on-interior-circles-with-uniform-angular). The estimates for particular radial bands specify when the non-strict slice bound is used. On an exact norming law, [(5.4.59)](#equation-the-reciprocal-cost-in-the-mixed-test-a-bound-uniform-in) compares the mixed test with a scalar recursion for every number of radii. An error estimate uniform in this number still depends on the row.

<a id="proposition-an-equivalent-mixed-test-on-interior-circles-with-uniform-angular"></a>

### Proposition 5.4.1. An equivalent mixed test on interior circles with uniform angular marginals

This equivalence is **unconditional**, independent of the non-strict endpoint. The unrestricted uniform inverse theorem is equivalent to a positive correlation against a single analytic matrix times the conjugate of a tensor of two disk columns. The probability being tested may be assumed to have Haar angular marginals conditionally at each radius, with the two radii equal. The number of radii is unbounded. We also give a separate equivalence with conjugates of arbitrary fixed-length coordinate words and unrestricted interior probabilities.

<a id="part-an-equivalent-mixed-test-on-interior-the-tests"></a>

#### (i) The tests

Use $A=A(\mathbb D^2)$, closed-bidisk bounds $\delta\le |F|\le1$, fixed length $m$ and normalized Haar. For a probability $\nu$ on the open bidisk define

<a id="equation-an-equivalent-mixed-test-on-interior-circles-the-tests"></a>

$$
\mathcal T(F,\nu)=\sup\left|
     \int F(z,w) H(z,w)
                 (\overline{b(z)}\otimes\overline{c(w)})\,d\nu
                           \right| ,
\tag{5.4.1}
$$

 where $b,c$ are disk algebra columns in arbitrary finite-dimensional Euclidean spaces $L,M$, each of supremum norm at most one, and $H\in A^{m\times(\dim L\dim M)}$ has operator supremum at most one. In particular its Hilbert–Schmidt norm is at most $\sqrt m$. Take the family of laws

<a id="equation-an-equivalent-mixed-test-on-interior-circles-the-tests-2"></a>

$$
\nu=\frac1k\sum_{i=1}^k
      \operatorname{law}_{\rho_i dm_2}(r_i\zeta,r_i\omega),
 \quad 0<r_1<\cdots<r_k<1,
\tag{5.4.2}
$$

 where $\rho_i$ are strictly positive trigonometric polynomials with **both** coordinate marginals Haar. Then

<a id="equation-an-equivalent-mixed-test-on-interior-circles-the-tests-3"></a>

$$
\boxed{\quad\sup_F C_F<\infty
            \quad\Longleftrightarrow\quad
            \inf_{F,\,\nu\ {\rm in}\ (5.4.2)}\mathcal T(F,\nu)>0\quad} .
\tag{5.4.3}
$$

 Here $C_F=\inf_{FG=1}\|G\|_\infty$ with $G\in A^m$, individually finite by the algebra character test. The infimum uses all integers $k\ge1$. One may additionally require $r_1>1-\alpha$ for any given $\alpha>0$. In fact, starting with any parent $F_*$, $\lambda=1/C_{F_*}$, any $k\ge1$ and any $\epsilon>0$, there are a composed parent $F$ and a law [(5.4.2)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests-2) with

<a id="equation-an-equivalent-mixed-test-on-interior-circles-the-tests-4"></a>

$$
C_F\le C_{F_*},\qquad
             \mathcal T(F,\nu)\le\lambda+2/\sqrt{k}+\epsilon .
\tag{5.4.4}
$$

 Thus under failure $k$ can increase arbitrarily slowly as the costs of the initial parents diverge. Each fixed $k$ by itself allows a lower bound, proved in [Proposition 5.4.1(iv)](#part-an-equivalent-mixed-test-on-interior-one-informative-radius).

<a id="part-an-equivalent-mixed-test-on-interior-a-short-version-of-the-shifted-construction"></a>

#### (ii) A short version of the shifted construction

We give the details to allow prescribed gaps for the radial choice. Use the norming measure and localization argument of [Proposition 24.4.7(ii)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-localizing-copies-and-shifting-the-annihilators). For any large fixed $A_0>1$ and small $\gamma>0$, we need a common $F$, laws $\rho_i$ as in [(5.4.2)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests-2), and trigonometric polynomial rows $V_i$ such that

<a id="equation-an-equivalent-mixed-test-on-interior-circles-a-short-version-of-the-shifted"></a>

$$
\begin{aligned}
  &1\le L_i<D_i,\qquad L_{i+1}> A_0 D_i,\qquad
        \deg_z\rho_i,\deg_w\rho_i\le D_i,\\
  &\int V_i \zeta^{-L_i}\omega^{-L_i}J\,dm_2=0
                                \quad(J\in A^m),\\
  &\int |F\rho_i-V_i|\,dm_2\le \lambda+\gamma .
 \end{aligned}
\tag{5.4.5}
$$

 In the displayed annihilation, equivalently every frequency of $V_i$ has first index $>L_i$ or second index $>L_i$. We use no slicing estimate for the error.

By [(24.4.46)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators) there is a probability $\sigma$ and a unit row $v$ almost everywhere with $(F_*-\lambda v)\,d\sigma$ annihilating the algebra columns. Indeed extend the norming functional of the inverse coset modulo $\ker F_*$, of norm one and value $C_{F_*}$, to a row measure $v\,d\sigma$. For near-minimizers $G$ the scalar $vG$ tends in first norm to $C_{F_*}$ by the upper bound and mean, and testing $J-GF_*J$ gives the assertion.

Use disjoint circle arcs with respective centers $\xi_i$, and in both coordinates peaks $B_i=((1+\bar\xi_i z)/2)^d$ smaller than $\varepsilon/k$ off their arcs. With disk automorphisms $\alpha_i,\beta_i$ concentrating the respective marginal at $\xi_i$, form disk contractions

$$
\phi=\frac{\sum_i B_i\alpha_i^{-1}}{1+\varepsilon},
      \qquad \psi=\frac{\sum_i B_i\beta_i^{-1}}{1+\varepsilon}.
$$

 Here superscript $-1$ denotes the inverse map. Take $\varepsilon$ sufficiently small for the modulus of continuity of $F_*$ before choosing automorphisms. On the smaller arcs where $B_i$ is within $\varepsilon$ of one, these maps are within $3\varepsilon$ of the corresponding inverses, irrespective of later automorphisms. Take $F_1=F_*(\phi,\psi)$.

Take $l_i\ge1$ before choosing the automorphisms at this position. As in [(24.4.48)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-3), for $(u,v')\sim\sigma$ use $Z=\alpha_i(u), W=\beta_i(v')$. The automorphisms can concentrate in probability, using the formula of [Proposition 24.4.7](ordered-paths-and-singular-tests.md#proposition-prescribing-the-joint-law-of-the-two-orders) with exceptional points of zero marginal mass. Make $(\bar\xi_i^2 ZW)^{l_i}$ as close to one in first norm as needed. Choose a common Fejér degree $d_i>l_i$ large enough for independent angular rotations of $Z,W$ to retain concentration and closeness of the two known inverse maps to $u,v'$ in probability. The rotated probability has a polynomial density $P_i$. Weight the same input before the rotations by

$$
(\bar\xi_i^2 ZW)^{l_i}(F_*-\lambda v)
$$

 to get a row density $R_i$. By the triangle inequality, the uniform continuity and the peak bounds, $\int |F_1 P_i-R_i|\le\lambda+\gamma/2$, with the choices made sufficiently accurate. Before modulation the row measure annihilates $A^m$ by composition. Thus every frequency of $R_i$ has some index greater than $l_i$, and both absolute indices are at most $d_i$. Mix in a sufficiently small proportion of $(1,0)$ for strict positivity at cost below $\gamma/2$. Now choose $l_{i+1}>2A_0d_i$ and continue.

For this test simply compose $F_1,P_i,R_i$ with

$$
(z,w)\longmapsto(z^M w,zw^M)
$$

 where $M>2\max d_i+2$ is integral. This preserves torus Haar by the injective change on frequencies. No nonzero old frequency of $P_i$ gives a zero in either new index. A frequency of $R_i$ with one index at least $l_i+1$ gives a corresponding index at least $M(l_i+1)-d_i>Ml_i$. Thus [(5.4.5)](#equation-an-equivalent-mixed-test-on-interior-circles-a-short-version-of-the-shifted) holds with $L_i=Ml_i,D_i=(M+1)d_i$. The new parent preserves the closed-bidisk bounds and every composed inverse has no larger cost.

<a id="part-an-equivalent-mixed-test-on-interior-radial-truncation"></a>

#### (iii) Radial truncation

Take $0<\theta<1$ small and set $r_i=\exp(-\theta/D_i)$. Require $\theta<\alpha$ for the optional collar condition. Given the data in [(5.4.1)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests) let $b_i$ be the Fejér mean of degree $L_i$ of $b(r_i\zeta)$, and likewise $c_i$. All these columns are contractions. By the exact Haar marginal the squared second norm of the first discarded difference on cell $i$ is

$$
e_i^2=\sum_{n\ge1} r_i^{2n}
          \min(1,n/(L_i+1))^2|\widehat b(n)|^2 .
$$

 Put $S_i=\sqrt{A_0} D_i$, $S_0=0$. The terms with $n\le S_{i-1}$ cost at most $1/A_0$. Those with $n>S_i$ cost at most $\exp(-2\theta\sqrt{A_0})$. The middle blocks are disjoint, so

<a id="equation-an-equivalent-mixed-test-on-interior-circles-radial-truncation"></a>

$$
\frac1k\sum_i e_i\le\left(\frac1k+A_0^{-1}+
                     e^{-2\theta\sqrt{A_0}}\right)^{1/2}.
\tag{5.4.6}
$$

 The same holds for $c$. Replacing both columns in the integral costs at most twice this bound by telescoping.

Put $Q_i=\rho_i\,\bar b_i\otimes\bar c_i$ on the torus. Its first norm is at most one and both degrees are at most $2D_i$. For the product Poisson convolution $\mathcal P_{r_i}$ in both variables,

<a id="equation-an-equivalent-mixed-test-on-interior-circles-radial-truncation-2"></a>

$$
\|\mathcal P_{r_i}Q_i-Q_i\|_1
                         \le C\theta\log(e/\theta).
\tag{5.4.7}
$$

 Indeed in each coordinate translation by angle $h$ costs at most $\min(2,2D_i|h|)$ by Bernstein's inequality. To see the first-norm version, pair all translates with any bounded dual test and apply scalar trigonometric Bernstein in the translation parameter. Integrate the resulting bound against $C(\theta/D_i)/((\theta/D_i)^2+h^2)$ for $|h|\le\pi$, then telescope the two axes.

Write the truncated integral on each cell as the pairing of $(FH)(r_i\zeta,r_i\omega)$ with $Q_i$. Move Poisson convolution from the former to the latter and use [(5.4.7)](#equation-an-equivalent-mixed-test-on-interior-circles-radial-truncation-2). This costs at most its right side **without any bound on the degrees of $F,H$**. The resulting boundary pairing equals the integral of

$$
(F\rho_i-V_i)\,H(\bar b_i\otimes\bar c_i)
$$

 by [(5.4.5)](#equation-an-equivalent-mixed-test-on-interior-circles-a-short-version-of-the-shifted), since multiplication of the two conjugate polynomials by $\zeta^{L_i}\omega^{L_i}$ removes all negative powers. Thus its modulus is at most $\lambda+\gamma$. First choose $\theta,\gamma$ small enough, then $A_0$ large enough in [(5.4.6)](#equation-an-equivalent-mixed-test-on-interior-circles-radial-truncation), before the construction in [Proposition 5.4.1(ii)](#part-an-equivalent-mixed-test-on-interior-a-short-version-of-the-shifted-construction). This proves [(5.4.4)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests-4). The reverse bound $\mathcal T(F,\nu)\ge1/C_F$ for every law uses constant unit scalars and a normalized inverse. This proves [(5.4.3)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests-3).

<a id="part-an-equivalent-mixed-test-on-interior-one-informative-radius"></a>

#### (iv) One informative radius

For [(5.4.2)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests-2) with $k$ fixed there is a lower bound $c(k,\delta)>0$, even allowing arbitrary angular laws. Here is a construction to check the quantifiers. Put $r=r_k$. If $r<1/2$, truncate the power series of $F$ to degrees $<N$ in each variable, with $N=N(\delta)$ large. Each coefficient has Euclidean norm at most one, so the truncation error is at most $8\cdot2^{-N}$ throughout the sampled region. The conjugate transposed truncation is an admissible test column up to a fixed scalar: use $b(z)=(z^j)_{0\le j<N}/\sqrt N$ and its copy in $w$, and the constant coefficient matrix multiplied by $N$, of norm at most $N^2$. Thus the real part of the pairing before rescaling is at least $\delta^2/2$.

Suppose $r\ge1/2$. Choose $N=\lceil A/(1-r)\rceil$ with $A=A(\delta)$ large. Set

$$
a(z)=N^{-1/2}((z/r)^j)_{0\le j<N},\qquad
   K_z(\xi)=\frac1N\left|\sum_{j=0}^{N-1}(z\bar\xi/r)^j\right|^2 ,
$$

 and put

$$
D(z,w)=\int K_z(\xi)K_w(\eta)\, F(r\xi,r\eta)^*\,dm_2(\xi,\eta).
$$

 On $|z|,|w|\le r$ its norm is at most one by the kernel masses. On $(r\zeta,r\omega)$, $D$ is within $\delta^2/4$ of $F(r\zeta,r\omega)^*$. Indeed these are Fejér kernels, and $F$ changes by at most $C h/(1-r)$ under rotations through angles at most $h$ by Cauchy's estimate. Take $h=c\delta^2(1-r)$ small in this bound. Each kernel has mass at most $C/(Nh)$ outside that arc. Choose $A$ accordingly.

Moreover $D=H(\bar a(z)\otimes\bar a(w))$ with $\|H\|_\infty\le r^{-2(N-1)}$. Explicitly put

$$
g_z(\xi)=N^{-1/2}\sum_{j=0}^{N-1}(z\bar\xi/r)^j,\qquad
 H(z,w)v=\int g_z(\xi)g_w(\eta) F(r\xi,r\eta)^*
                       \sum_{j,l=0}^{N-1}v_{jl}\xi^j\eta^l\,dm_2 .
$$

 Use Cauchy–Schwarz and orthogonality for the bound. Also $\|a\|_\infty\le r^{-(N-1)}$, so the product of the three bounds is at most $e^{8A}$ by $-\log r\le2(1-r)$.

On the smaller closed bidisk the derivatives in each real variable of $F D$ have size at most $C_A/(1-r)$, by the product rule on the factored formula and Cauchy's estimate on the separate analytic factors. Consequently

$$
\Re(FD)(s\zeta,s\omega)\ge\delta^2/2
               \qquad(r-c_\delta(1-r)\le s\le r)
$$

 for a fixed $c_\delta>0$. Multiply $D$ by $|z/r|^{2n}$ with

$$
n=\left\lceil\frac{\log(4k/\delta^2)}
                                {2c_\delta(1-r)}\right\rceil .
$$

 This leaves the top circle unchanged, preserves nonnegativity in that collar and makes the modulus of the pairing at most $\delta^2/(4k)$ below it, using $(s/r)^{2n}\le\exp(-2nc_\delta(1-r))$. Put one power $(z/r)^n$ in the matrix and one in the disk column. The extra cost $r^{-2n}$ is bounded by $C_\delta k^{C_\delta}$. Thus before normalization the mean real part is at least $\delta^2/(4k)$, proving the claimed positive bound.

<a id="part-an-equivalent-mixed-test-on-interior-a-different-test-allowing-arbitrary-fixed-words"></a>

#### (v) A different test allowing arbitrary fixed words

For a fixed integer $d\ge1$ and a fixed list of coordinates $t_1,\ldots,t_d$, put

<a id="equation-an-equivalent-mixed-test-on-interior-circles-a-different-test-allowing-arbitrary-fixed"></a>

$$
B(x)=A_d(t_d)\cdots A_1(t_1)v,\qquad
         D(x)=H(x)\overline{B(x)} .
\tag{5.4.8}
$$

 Use arbitrary finite compatible sizes, disk algebra contractions $A_i$, a constant vector $v$ of norm at most one and a bidisk algebra contraction $H$ with $m$ output rows. Replace the supremum in [(5.4.1)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests) by these tests. For this assertion take **all probabilities supported in** $r\overline{\mathbb D}^2$, over all $0<r<1$. Again positivity of the infimum over parents and laws is equivalent to the uniform theorem. This does not assert the same reduction of laws as [(5.4.2)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests-2) for general words.

Indeed the columns $D$ are balanced and convex by direct sums. In a convex combination take the initial vectors and the blocks of the final horizontal concatenation scaled by square roots of the weights, with all intermediate matrices block diagonal. If the infimum is $c>0$, on each fixed compact bidisk and for each $F$ some such $D$ satisfies $\Re FD>c/2$ throughout. Otherwise real Hahn–Banach separation from the open convex set of continuous functions everywhere greater than $c/2$ gives a nonzero positive functional (test by arbitrary positive increments), hence after normalization a probability contradicting the lower bound by balancedness.

Work in unit variables with $x=r y$. Use the disk partitions of [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) on $A_1(r t)v$, freezing a vector among the values on each label. At step $i$ apply the partition to $A_i(rt)$ acting on the previous frozen vector, in the indicated coordinate of $y$. With tolerance $c/(4d)$, contractivity gives a final frozen vector $v_0$ within $c/4$ of $B(ry)$ on each leaf. All partition bounds are independent of $r$, dimensions and functions. Thus $H(ry)\bar v_0$ has pairing of real part at least $c/4$ on that leaf. Divide by this holomorphic pairing and apply [(19.1.19)](adaptive-disk-observations.md#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class-3) for the coordinate tree. This gives uniformly bounded holomorphic inverses of $F(r\,\cdot)$. Letting $r\uparrow1$ gives a bounded inverse by Montel. To return to the algebra, dilate the solution and correct the scalar pairing at cost at most two, using uniform continuity of the individual parent. The converse again uses the constant word. The normal-family step applies also to radial dilates of an arbitrary bounded holomorphic parent satisfying the gap on the open bidisk, if the whole algebra class has a uniform bound.

The unresolved task in [(5.4.3)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests-3) is uniformity as $k\to\infty$. In particular [(5.4.6)](#equation-an-equivalent-mixed-test-on-interior-circles-radial-truncation) pays for a moving disk column only through its second-norm energy, and an upper bound of that order would still tend to zero.

<a id="proposition-mixed-inverses-on-arbitrarily-placed-radial-bands"></a>

### Proposition 5.4.2. Mixed inverses on arbitrarily placed radial bands (conditional)

Conditional proof under $S_z(m,\delta)\le1$. This gives the lower exponent matching [(5.4.4)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests-4) up to every positive power. Only negative powers in the sense of **conjugated monomials in one coordinate** are used. There is no angular assumption and no restriction on the other coordinate. The error can decay as any prescribed power with the same exponent for the cost.

<a id="part-mixed-inverses-on-arbitrarily-placed-radial-statement"></a>

#### (i) Statement

Let $A=A(\mathbb D^2)$, and $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the closed bidisk. Fix $a>0$ and $M>0$. For any integer $k\ge1$ and any

$$
1\ge t_1\ge t_2\ge\cdots\ge t_k>0
$$

 set $E=\{z\in\overline{\mathbb D}:t_i/2\le1-|z|\le 2t_i\text{ for some }i\}$. There exist positive integers $n_j$, an integer $L\le C\log(2k)$ and analytic columns $U,V_{j\ell}\in A^m$ such that

<a id="equation-mixed-inverses-on-arbitrarily-placed-radial-bands-statement"></a>

$$
\begin{aligned}
  G(z,w)&=U(z,w)+\sum_{j=1}^k\sum_{\ell=1}^L
                         \bar z^{\ell n_j}V_{j\ell}(z,w),\\
  \sup_{\overline{\mathbb D}^2}\left(|U|+\sum_{j,\ell}|V_{j\ell}|\right)
                 &\le C(2k)^a,\\
  \sup_{E\times\overline{\mathbb D}}|1-FG|&\le (2k)^{-M}.
 \end{aligned}
\tag{5.4.9}
$$

 Here $C$ depends only on $m,\delta,a,M$. The second line is a pointwise sum under one supremum. In particular for any probability on $E\times\overline{\mathbb D}$, taking $M=1$ and allowing an arbitrarily small increase of $a$,

<a id="equation-mixed-inverses-on-arbitrarily-placed-radial-bands-statement-2"></a>

$$
\sup_{\|H\|_\infty,\|b\|_\infty\le1}
         \left|\int F H(z,w)\overline{b(z)}\,d\nu\right|
                \ge c_{m,\delta,a}(2k)^{-1/2-a}.
\tag{5.4.10}
$$

 Use a disk algebra column and a bidisk algebra analytic matrix with operator norm, of unrestricted finite compatible sizes. Indeed the column of the monomials and $1$ costs at most $\sqrt{1+kL}$. The matrix of the coefficients costs at most the second line of [(5.4.9)](#equation-mixed-inverses-on-arbitrarily-placed-radial-bands-statement). Apply [(5.4.9)](#equation-mixed-inverses-on-arbitrarily-placed-radial-bands-statement) at $a/2$, absorbing the logarithm in the remaining power. Taking $t_i=1-r_i$ gives this bound for [(5.4.2)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests-2). Conversely under hypothetical failure [(5.4.4)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests-4) gives an upper bound $2/\sqrt k$ for the infimum, even with both coordinates available in the tensor test. These statements concern the infimum as the parent varies.

<a id="part-mixed-inverses-on-arbitrarily-placed-radial-delays-and-the-tree"></a>

#### (ii) Delays and the tree

Fix $\eta>0$ small. Use [(24.4.35)](ordered-paths-and-singular-tests.md#equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law) at fixed parameters. More explicitly, for any fixed integer $B\ge1$, all $n\ge1$ admit

<a id="equation-mixed-inverses-on-arbitrarily-placed-radial-bands-delays-and-the-tree"></a>

$$
q\in z^{Bn}A,\qquad z^n(1-q)=FJ,\qquad
       |q|+|1-q|\le1+\eta,\qquad \|J\|_\infty\le C_{B,\eta}.
\tag{5.4.11}
$$

 Also $q_*\in z^BA,\ 1-q_*=FJ_*$ with the same bounds. Indeed use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) with $D=(1+B)n$, or $n=0,D=B$ for the starred case. The division by $z^n$ of the delayed residual is exact and leaves a multiple of $z^{Bn}$. Apply the polynomial $h$ in [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) at slack below its allowed disk enlargement, multiplying the original column by $(1-h(v))/(1-v)$ at the untransformed residual $v$ after division. This has a fixed bound because it is a polynomial and the logarithm in [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) is bounded at these ratios. Write $P=1+\eta$.

Choose $0<c<1/4$ later, put $n_j=\lceil c/t_j\rceil$, and take [(5.4.11)](#equation-mixed-inverses-on-arbitrarily-placed-radial-bands-delays-and-the-tree) at these indices, denoting the data by $q_j,J_j$. Set $q_0=1$. Use an ordered binary tree on leaves $1,\ldots,k+1$ obtained by splitting every interval into two halves of sizes differing by at most one. Its height is at most $h=\lceil\log_2(k+1)\rceil$. At the split just after position $j$, place $1-q_j$ on the earlier edge and $q_j$ on the later one. Each $j$ occurs at exactly one split, the lowest common ancestor of $j,j+1$. Let $g_j$ be the product down to leaf $j$. We have

$$
\sum_j g_j=1,\qquad \sum_j|g_j|\le P^h .
$$

 For $j>1$ delete the factor $q_{j-1}$ to form $g_j^-$. For $j\le k$ delete $1-q_j$ to form $g_j^+$. These are polynomial products even at zeros, with no division by the factors. Pointwise

<a id="equation-mixed-inverses-on-arbitrarily-placed-radial-bands-delays-and-the-tree-2"></a>

$$
\sum_{j>1}|g_j^-|+\sum_{j\le k}|g_j^+|
                           \le 2h P^h .
\tag{5.4.12}
$$

 For either sum group by the depth $d$ of the deleted split. Each split occurs at most once in that sum. Its prefix products have total modulus at most $P^d$ at that depth, and each remaining suffix costs at most $P^{h-d-1}$. This controls the growth even when many masks are close to zero.

<a id="part-mixed-inverses-on-arbitrarily-placed-radial-two-corrections-at-a-leaf"></a>

#### (iii) Two corrections at a leaf

With $S_L(v)=\sum_{u=0}^{L-1}v^u$, use

<a id="equation-mixed-inverses-on-arbitrarily-placed-radial-bands-two-corrections-at-a-leaf"></a>

$$
\begin{aligned}
 U&=J_* S_L(q_*)+
       q_*^L\sum_{j=2}^{k+1}g_j^-
                \frac{q_{j-1}}{z^{n_{j-1}}}J_{j-1} S_L(q_{j-1}),\\
 V_{j\ell}&=(-1)^{\ell+1}\binom L\ell\,
            q_*^L g_j^+ q_{j-1}^L z^{(\ell-1)n_j}J_j .
 \end{aligned}
\tag{5.4.13}
$$

 The first quotient belongs to $A$ and has norm at most $P$, by the delay and the torus maximum principle. Hence all coefficients are analytic. The identities in [(5.4.11)](#equation-mixed-inverses-on-arbitrarily-placed-radial-bands-delays-and-the-tree) imply

<a id="equation-mixed-inverses-on-arbitrarily-placed-radial-bands-two-corrections-at-a-leaf-2"></a>

$$
\begin{aligned}
  1-FU&=q_*^L\sum_{j=1}^{k+1}g_j q_{j-1}^L,\\
  1-FG&=\sum_{j=1}^k g_j
          \big[q_*q_{j-1}(1-|z|^{2n_j})\big]^L
                      +g_{k+1}(q_* q_k)^L .
 \end{aligned}
\tag{5.4.14}
$$

 In the first line $q_{j-1}(1-q_{j-1}^L)$ is corrected analytically using the factor already on that path. In the second line the inserted sum pairs to $1-(1-|z|^{2n_j})^L$ times $q_*^L g_j q_{j-1}^L$, by the binomial theorem and $FJ_j=z^{n_j}(1-q_j)$. This step retains the conjugated powers.

For $z\in E$ put $y=1-|z|$ and choose any witnessing $i$. If $y>c$ we have $|q_*|\le P e^{-Bc}$ by divisibility. If $y\le c$, for $j\le i$,

$$
1-|z|^{2n_j}\le 2y(c/t_j+1)\le6c .
$$

 For $j>i$, including $j=k+1$, we have $n_{j-1}y\ge c/2$, so $|q_{j-1}|\le P e^{-Bc/2}$. Thus [(5.4.14)](#equation-mixed-inverses-on-arbitrarily-placed-radial-bands-two-corrections-at-a-leaf-2) gives

<a id="equation-mixed-inverses-on-arbitrarily-placed-radial-bands-two-corrections-at-a-leaf-3"></a>

$$
\sup_{E\times\overline{\mathbb D}}|1-FG|
                 \le P^h [P^2\max(6c,e^{-Bc/2})]^L .
\tag{5.4.15}
$$

 The coefficient cost on the full bidisk is at most

<a id="equation-mixed-inverses-on-arbitrarily-placed-radial-bands-two-corrections-at-a-leaf-4"></a>

$$
C_{B,\eta}\,(1+2h)(1+L)P^{h+2L+1}2^L
\tag{5.4.16}
$$

 by [(5.4.12)](#equation-mixed-inverses-on-arbitrarily-placed-radial-bands-delays-and-the-tree-2)–[(5.4.13)](#equation-mixed-inverses-on-arbitrarily-placed-radial-bands-two-corrections-at-a-leaf). The two estimates use no bounds on the ratios of the $t_i$.

First choose $1<P\le2$ so $\log_2 P<a/4$. Then put $L=\lceil b\log(2k)\rceil$ with $b>0$ so small that $b\log(2P^2)<a/4$. The logarithmic factors in [(5.4.16)](#equation-mixed-inverses-on-arbitrarily-placed-radial-bands-two-corrections-at-a-leaf-4) are absorbed in the remaining $a/2$. Since $h\le2\log_2(2k)$, choose $c$ small and then $B$ large to make

$$
P^2\max(6c,e^{-Bc/2})
                 \le\exp(-(M+2\log_2 P)/b).
$$

 These choices precede $k,F$ and the bands. This proves [(5.4.9)](#equation-mixed-inverses-on-arbitrarily-placed-radial-bands-statement).

<a id="part-mixed-inverses-on-arbitrarily-placed-radial-limits-of-the-estimate"></a>

#### (iv) Limits of the estimate

In the correlation bound the analytic coefficients have small pointwise total size, but the column containing their conjugated monomials still costs the square root of the number of entries. Scaling the entries separately by constant weights would require a new estimate on the corresponding larger analytic coefficients. Even an improvement from $k^{1/2+a}$ to $\sqrt k$ would be compatible with [(5.4.4)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests-4) under failure. One can ask whether it helps to exploit the exact identities [(5.4.13)](#equation-mixed-inverses-on-arbitrarily-placed-radial-bands-two-corrections-at-a-leaf) before taking a supremum, or replace these conjugate powers by analytic corrections on the same failure laws. No strictness or unrestricted division follows from the present estimate.

<a id="proposition-a-power-loss-for-analytic-filters-of-fixed-delayed-masks"></a>

### Proposition 5.4.3. A power loss for analytic filters of fixed delayed masks

This is an obstruction to improving the cost in [Proposition 5.4.2](#proposition-mixed-inverses-on-arbitrarily-placed-radial-bands) by refactoring the same mixed inverse or by replacing its tree with analytic filters of the same masks subject to a frequency condition. The loss is a **positive power** beyond $\sqrt k$ for each fixed filter domain. We give actual admissible masks, even of the transformed form used in [(5.4.11)](#equation-mixed-inverses-on-arbitrarily-placed-radial-bands-delays-and-the-tree), realizing the independent inputs in the obstruction. The parent in this example has inverse cost one. The result concerns the choice of construction and does not lower bound the optimal cost for the parent.

<a id="part-a-power-loss-for-analytic-filters-an-estimate-on-the-ordered-vertices-of-a-polydisk"></a>

#### (i) An estimate on the ordered vertices of a polydisk

Take $k=2^p,\ p\ge1$, and $s^j\in\{-1,1\}^{k-1}$ given by $s^j_i=1$ if $i<j$ and $-1$ otherwise, for $1\le j\le k$. Let $f=(f_j)_{j=1}^k$ be a bounded holomorphic map on the open unit polydisk of dimension $k-1$, valued in an orthogonal sum of Hilbert spaces $X_j$, and put $M=\sup\|f\|$. For $1/6\le t<1$,

<a id="equation-a-power-loss-for-analytic-filters-of-an-estimate-on-the-ordered-vertices"></a>

$$
\left(\sum_{j=1}^k\|f_j(t s^j)\|^2\right)^{1/2}
     \le k^{1/2-\beta(t)} M,\qquad
  \beta(t)=
    \left(\tfrac12-\log_2(1+\sqrt{2/35})\right)
                   \frac{\log(1/t)}{\log 6}>0 .
\tag{5.4.17}
$$

 Thus even approximate interpolation $\|f_j(ts^j)\|\ge1/2$ costs at least $k^{\beta(t)}/2$. There is no degree or coefficient bound in [(5.4.17)](#equation-a-power-loss-for-analytic-filters-of-an-estimate-on-the-ordered-vertices).

Use the complete binary tree on the leaves $1,\ldots,k$, splitting into equal halves. Regard the coordinates $i$ as the splits between leaves $i,i+1$. For fixed $j$, each depth $l=1,\ldots,p$ on its path assigns a block of coordinates. At the current node take its own split and all the splits in the child **not** containing $j$. These blocks partition the $k-1$ coordinates. On each block the sign $s^j_i$ is constant, determined just by the choice of child. Let $x^j(v)$ have entries $s^j_i v_l$ on this block for $v\in\mathbb D^p$. Expand

$$
f_j(x^j(v))=\sum_{\alpha\in\mathbb N_0^p} c_{j,\alpha}v^\alpha .
$$

 We claim for every $S\subset\{1,\ldots,p\}$ that

<a id="equation-a-power-loss-for-analytic-filters-of-an-estimate-on-the-ordered-vertices-2"></a>

$$
\sum_j\sum_{\operatorname{supp}\alpha=S}
                     \|c_{j,\alpha}\|^2 \le 2^{|S|}M^2 .
\tag{5.4.18}
$$

Start with the root retained. At each depth in $S$ retain just one child of each retained node, chosen uniformly and independently. At other depths retain both children. For a given outcome introduce a separate disk variable $u_v$ for **each retained node** $v$ at which a single child is chosen. Assign its split and all splits in its discarded child the signed variable $u_v$, with the sign for the retained child. Those sets of coordinates are disjoint, because the discarded children are never visited. Set the other coordinates to zero. This gives one vector $x(u)$ for the entire outcome.

For any surviving leaf $j$, set the variables of the nodes off its path to zero. The restricted $x(u)$ is then exactly $x^j(v)$ with $v_l=0$ for $l\notin S$ and the remaining $v_l$ given by the successive single-child variables on its path. Thus the coefficients for this $j$ on the left of [(5.4.18)](#equation-a-power-loss-for-analytic-filters-of-an-estimate-on-the-ordered-vertices-2) occur among the coefficients of $f_j(x(u))$. Distinguishing variables **within** a depth is needed for this restriction. Parseval on polytori of radius increasing to one, applied before the restrictions, shows that the sum over surviving $j$ is at most $M^2$. This also covers the empty set by constant evaluation. The probability of survival of each $j$ is $2^{-|S|}$, proving [(5.4.18)](#equation-a-power-loss-for-analytic-filters-of-an-estimate-on-the-ordered-vertices-2).

For $|\lambda|=a<1$, sum first within each support. Cauchy–Schwarz in the multiindex and then [(5.4.18)](#equation-a-power-loss-for-analytic-filters-of-an-estimate-on-the-ordered-vertices-2) give

$$
\left(\sum_j\left\|\sum_{\operatorname{supp}\alpha=S}
                  c_{j,\alpha}\lambda^{|\alpha|}\right\|^2\right)^{1/2}
         \le M\left(\frac{\sqrt2 a}{\sqrt{1-a^2}}\right)^{|S|}.
$$

 Summing over supports bounds the norm of the analytic vector $(f_j(\lambda s^j))_j$ by $M(1+\sqrt2 a/\sqrt{1-a^2})^p$. At $a=1/6$ the base is $1+\sqrt{2/35}<\sqrt2$. The bound everywhere is $\sqrt k M$ by separate evaluation. Apply the three-circles inequality between $1/6$ and radii increasing to one, pairing the vector with unit vectors. This proves [(5.4.17)](#equation-a-power-loss-for-analytic-filters-of-an-estimate-on-the-ordered-vertices).

<a id="part-a-power-loss-for-analytic-filters-admissible-masks-with-independent-values"></a>

#### (ii) Admissible masks with independent values

Fix $0<c<1/4$, an integer $B\ge1$, $\eta>0$, and a fixed function $h$ holomorphic on a neighborhood of $R\overline{\mathbb D}$, $R>1$, satisfying

<a id="equation-a-power-loss-for-analytic-filters-of-admissible-masks-with-independent-values"></a>

$$
h(0)=0,\qquad h(1)=1,\qquad
             |h(v)|+|1-h(v)|\le1+\eta\quad(|v|\le R).
\tag{5.4.19}
$$

 These include the polynomials in [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent), shrinking their radius of enlargement if necessary. Fix $1<R_0<\min(R,2)$. Choose increasing primes $n_1,\ldots,n_k$, put $t_j=c/n_j,\ r_j=1-t_j$, and require

<a id="equation-a-power-loss-for-analytic-filters-of-admissible-masks-with-independent-values-2"></a>

$$
r_j^{B n_{j-1}}\ge 1/R_0\quad(1\le j\le k,\ n_0=1),\qquad
 r_j^{n_{j+1}}\le 1/k\quad(j<k).
\tag{5.4.20}
$$

 Here $n_0$ is only an index for the starred delay. These choices are successive, since the next prime can be arbitrarily large. We may impose $n_1>k^2$ as well. The radii exceed $1/2$ and $n_j=\lceil c/t_j\rceil$ as in [Proposition 5.4.2](#proposition-mixed-inverses-on-arbitrarily-placed-radial-bands).

Take $F=(1,0,\ldots,0)$ of any fixed positive length $m$. It satisfies every closed-bidisk gap $0<\delta<1$. There are disk algebra functions $a_*,a_1,\ldots,a_k$ of supremum norm at most $R$ whose joint image of the circle contains the entire closed polydisk of radius $R_0$.

Here are details of this last elementary interpolation. Work in the maximum norm of the finite tuple. Choose $0<\chi<1,\ e>0$ so $(1+e)R_0/(1-\chi)<R$, and set $d_s=R_0\chi^s$, $s\ge0$. Begin with one circle point, the zero polynomial tuple $A_0$, and all target tuples of norm at most $d_0$. Inductively at each current point take a finite $d_{s+1}/3$-net of the closed ball of radius $d_s$ about zero. Choose one new point for each net value extremely close to that parent point, with all new points distinct and the variation of $A_s$ from the parent below $d_{s+1}/3$. There is a polynomial tuple $P_s$ of supremum at most $(1+e)d_s$ within $d_{s+1}/3$ of the assigned net values at the new points. Indeed multiply the values by the peaks $((1+\bar\xi w)/2)^N$ at their respective new points $\xi$ and add. On the circle take disjoint arcs about these finitely many points and make the sum of the peaks in modulus off their respective arcs less than $\min(e,\chi/3)$. Use the maximum principle for the disk bound. Put $A_{s+1}=A_s+P_s$. Every target previously approximated at a parent within $d_s$ is now approximated at some child within $d_{s+1}$, by selecting the net value nearest its previous error. The series converges uniformly to a tuple of norm below $R$. Every target is in its compact circle image by the approximation and the vanishing uniform tail.

Define

$$
v_*=z^B a_*(w),\quad v_i=z^{B n_i}a_i(w),\qquad
 q_*=h(v_*),\quad q_i=h(v_i),\qquad q_0=1 .
$$

 Write $v(z,w)=(v_*,v_1,\ldots,v_k)$. The masks meet [(5.4.11)](#equation-mixed-inverses-on-arbitrarily-placed-radial-bands-delays-and-the-tree) with $J_*=e_1(1-q_*)$ and $J_i=e_1 z^{n_i}(1-q_i)$ of norms at most $1+\eta$, where $e_1$ is the first coordinate column. They can be obtained by transforming the same identities with $v$ instead of $q$, using a fixed slack $R-1$ before the transformation as in [Proposition 24.4.6(ii)](ordered-paths-and-singular-tests.md#part-separated-fourier-rectangles-for-the-singular-global-thresholds-on-the-original-law). This uses the upper bound $1+(R-1)$ for the untransformed coefficients and only the identities of [(5.4.11)](#equation-mixed-inverses-on-arbitrarily-placed-radial-bands-delays-and-the-tree). It makes no assumption that the coefficients minimize any norm. We have the following two simultaneous properties.

- At each fixed $|z|=1$, varying $w$ on the circle gives every tuple in $R_0\overline{\mathbb D}^{k+1}$ among the values of $v(z,w)$.

- At each $|z|=r_j$, the value

  <a id="equation-a-power-loss-for-analytic-filters-of-admissible-masks-with-independent-values-3"></a>

  $$
  u^j=(1,\,(\mathbf1_{i<j})_{1\le i\le k})
  \tag{5.4.21}
  $$

   is attained. The first coordinate in [(5.4.21)](#equation-a-power-loss-for-analytic-filters-of-admissible-masks-with-independent-values-3) is the starred one. Indeed the corresponding tuple of $a$'s is obtained by dividing the nonzero entries by the indicated powers of $z$, and has norm at most $R_0$ by [(5.4.20)](#equation-a-power-loss-for-analytic-filters-of-admissible-masks-with-independent-values-2). At these points the transformed tuple $q$ has the same value.

<a id="part-a-power-loss-for-analytic-filters-a-lower-bound-for-an-entire-class-of-filters"></a>

#### (iii) A lower bound for an entire class of filters

For the data of [Proposition 5.4.3(ii)](#part-a-power-loss-for-analytic-filters-admissible-masks-with-independent-values) let $W(z,v)$ be a row with any finite number of components, continuous on $\overline{\mathbb D}\times R\overline{\mathbb D}^{k+1}$ and holomorphic inside. Let $b$ be a disk algebra column of matching dimension. Consider the scalar pairing

$$
D(z,w)= W(z,v(z,w))\overline{b(z)}.
$$

 Impose the following conditions, with normalized circle Haar $dm$.

<a id="equation-a-power-loss-for-analytic-filters-of-a-lower-bound-for-an-entire"></a>

$$
\begin{aligned}
    W(\cdot,u^j)&\in z^{n_j}A(\mathbb D)^{1\times\dim b},\\
 \frac1k\sum_{j=1}^k\left|\int W(r_j\zeta,u^j)
                               \overline{b(r_j\zeta)}\,dm\right|&\ge1/2 .
 \end{aligned}
\tag{5.4.22}
$$

 The second holds in particular when $|1-D|\le1/2$ on all the observed $z$-circles and the whole closed $w$-disk, by [(5.4.21)](#equation-a-power-loss-for-analytic-filters-of-admissible-masks-with-independent-values-3). The first is a genuine restriction. For example, a term $z^{n_i}(1-q_i)$ times a holomorphic coefficient of $(z,v)$ vanishes there for $i<j$, and has the required order for $i\ge j$. Analytic corrections vanishing on the ordered vertices do not affect this condition.

Take **any** factorization on a nonempty open subset of the open bidisk

$$
D(z,w)=H(z,w)\overline{B_1(z,w)}
$$

 by a bidisk algebra row and a bidisk algebra column of arbitrary common length. Then

<a id="equation-a-power-loss-for-analytic-filters-of-a-lower-bound-for-an-entire-2"></a>

$$
\|H\|_\infty\|B_1\|_\infty\ge
                    \tfrac14 k^{1/2+\beta(1/R_0)} .
\tag{5.4.23}
$$

 In particular, the bound applies to $H=F\widetilde H$ and therefore to the cost of $\widetilde H$, since $\|F\|_\infty=1$. It includes a tensor column of the type in [(5.4.1)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests) by bounding its norm by the product of the two column norms. This use of two coordinates requires that one is **refactoring the same function** $D$.

First reduce the factorization to a row $\widetilde W(z,v)$ and disk column $\widetilde b$ satisfying [(5.4.22)](#equation-a-power-loss-for-analytic-filters-of-a-lower-bound-for-an-entire), with

<a id="equation-a-power-loss-for-analytic-filters-of-a-lower-bound-for-an-entire-3"></a>

$$
\sup_{|z|\le1,\,|v_i|\le R_0}\|\widetilde W(z,v)\|
       \le\|H\|_\infty,\qquad \|\widetilde b\|_\infty\le\|B_1\|_\infty ,
\tag{5.4.24}
$$

 where the tuple bound includes $v_*$. Polarization gives

$$
H(z,w)\overline{B_1(t,s)}
             =W(z,v(z,w))\overline{b(t)}
$$

 throughout the product of two bidisks. Indeed near any point of the open set the expansion in the analytic and conjugate increments on the diagonal has all coefficients of the difference zero by real differentiation. The resulting holomorphic identity in $(z,w,\bar t,\bar s)$ extends by connectedness and then by continuity. Put $\widetilde b(t)=B_1(t,0)$. Project the row $H$ viewed as a vector of its entries onto the span of the vectors $\widetilde b(t)$, using the ordinary Hermitian projection. This preserves the pairings with $\overline{\widetilde b(t)}$. The projection has the form $T W(z,v(z,w))$ for a constant linear map $T$ on rows. To obtain $T$, take finitely many $\widetilde b(t_l)$ forming a basis for that span, and solve in the span using the prescribed scalar pairings $W\overline{b(t_l)}$. No estimate on the inverse Gram matrix is needed. With $\widetilde W=T W$, the first property at the end of [Proposition 5.4.3(ii)](#part-a-power-loss-for-analytic-filters-admissible-masks-with-independent-values) and the projection bound give [(5.4.24)](#equation-a-power-loss-for-analytic-filters-of-a-lower-bound-for-an-entire-3) on $|z|=1$, hence everywhere by the maximum principle. The order in [(5.4.22)](#equation-a-power-loss-for-analytic-filters-of-a-lower-bound-for-an-entire) is preserved by $T$, and the second property of [Proposition 5.4.3(ii)](#part-a-power-loss-for-analytic-filters-admissible-masks-with-independent-values) preserves the integrals.

Use disjoint sets $I_j=[n_j,n_{j+1})\cap\mathbb N$ for $j<k$, and $I_k=[n_k,\infty)\cap\mathbb N$. Let $P_j$ be the corresponding orthogonal Fourier projection on circle functions. Write $M=\|H\|_\infty$. The map whose $j$-th component is

$$
f_j(x)=P_j\widetilde W(\cdot,\,
         (1,\,((1+R_0 x_i)/2)_{i=1}^{k-1},0))
$$

 has norm at most $M$ in the orthogonal sum of the circle second-norm spaces, by [(5.4.24)](#equation-a-power-loss-for-analytic-filters-of-a-lower-bound-for-an-entire-3) and disjointness. It is holomorphic for $|x_i|<1$, by Cauchy integration in these variables, since $(1+R_0)/2<R_0$. For the circle values in the first argument one can first take a smaller radius and use uniform convergence up to the boundary. At $x=s^j/R_0$ the tuple is $u^j$. Equation [(5.4.17)](#equation-a-power-loss-for-analytic-filters-of-an-estimate-on-the-ordered-vertices) gives

$$
\sum_j\|P_j\widetilde W(\cdot,u^j)\|_2^2
                    \le k^{1-2\beta(1/R_0)} M^2 .
$$

 For each integral in [(5.4.22)](#equation-a-power-loss-for-analytic-filters-of-a-lower-bound-for-an-entire) using tildes, frequencies below $n_j$ vanish. The $I_j$ portion costs at most $\|P_j\widetilde W(\cdot,u^j)\|_2\|P_j\widetilde b\|_2$ by Parseval, since radial weights are at most one. For $j<k$ the higher frequencies cost at most $r_j^{2n_{j+1}} M\|\widetilde b\|_\infty$ and for $j=k$ there are none. Cauchy–Schwarz over $j$ and [(5.4.20)](#equation-a-power-loss-for-analytic-filters-of-admissible-masks-with-independent-values-2) yield

$$
\tfrac12\le
       (k^{-1/2-\beta(1/R_0)}+k^{-2}) M\|\widetilde b\|_\infty .
$$

 This proves [(5.4.23)](#equation-a-power-loss-for-analytic-filters-of-a-lower-bound-for-an-entire-2).

<a id="part-a-power-loss-for-analytic-filters-application-to-the-tree-and-a-direct-lower-bound"></a>

#### (iv) Application to the tree and a direct lower bound

Apply the formulas of [(5.4.13)](#equation-mixed-inverses-on-arbitrarily-placed-radial-bands-two-corrections-at-a-leaf) to the data of [Proposition 5.4.3(ii)](#part-a-power-loss-for-analytic-filters-admissible-masks-with-independent-values), with any ordered full binary tree on $k+1$ leaves and any integer $L\ge1$. Let $g_i$ be the path product, with $1-q_s$ on the earlier edge and $q_s$ on the later edge at the split after $s$. After row pairing the coefficients of $D=FG$ are

<a id="equation-a-power-loss-for-analytic-filters-of-application-to-the-tree-and-a"></a>

$$
\begin{aligned}
 W_0(z,v)&=1-q_*^L\sum_{i=1}^{k+1} g_i q_{i-1}^L,\\
 W_{i\ell}(z,v)&=(-1)^{\ell+1}\binom L\ell
                 q_*^L g_i q_{i-1}^L z^{\ell n_i},
             \qquad 1\le i\le k,\quad 1\le\ell\le L .
 \end{aligned}
\tag{5.4.25}
$$

 In [(5.4.25)](#equation-a-power-loss-for-analytic-filters-of-application-to-the-tree-and-a), $q_s=h(v_s)$ and $q_0=1$. Indeed the analytic correction removes $1-q_*^L$ and then $q_*^L g_i(1-q_{i-1}^L)$ at each leaf by the geometric sums. In the mixed corrections $FJ_i=z^{n_i}(1-q_i)$ restores the missing edge. Thus the result is holomorphic in the independent variables, including at $z=0$. Take $b=(1,(z^{\ell n_i})_{i,\ell})^{\mathsf T}$.

At $u^j$ only the path $j$ survives and $q_* =q_{j-1}=1$. The constant entry is zero, and the pairing at radius $r_j$ equals $1-(1-r_j^{2n_j})^L$, which is at least $r_j^{2n_j}\ge1-2c>1/2$. This verifies [(5.4.22)](#equation-a-power-loss-for-analytic-filters-of-a-lower-bound-for-an-entire). The lower bound therefore holds for all these trees and even when the accuracy on the full bands in [(5.4.9)](#equation-mixed-inverses-on-arbitrarily-placed-radial-bands-statement) is enforced by the parameter choices in [Proposition 5.4.2](#proposition-mixed-inverses-on-arbitrarily-placed-radial-bands).

There is also a direct estimate displaying the loss from the branch products. Choose $\theta>0$ so that $-\theta,1+\theta$ both occur in $h(R_0\mathbb D)$. This is possible by the open mapping theorem at $0,1$. Then every factorization of this same $D$ as in [Proposition 5.4.3(iii)](#part-a-power-loss-for-analytic-filters-a-lower-bound-for-an-entire-class-of-filters) has

<a id="equation-a-power-loss-for-analytic-filters-of-application-to-the-tree-and-a-2"></a>

$$
\|H\|_\infty\|B_1\|_\infty
       \ge L(1+\theta)^{-2} k^{1/2+\log_2(1+\theta)} .
\tag{5.4.26}
$$

 To prove it, use the polarized identity with $s=0$ and compare the coefficient of $\bar t^{n_j}$. By distinct primality no other $\ell n_i$ equals $n_j$. Writing $b'_j=\widehat{\widetilde b}(n_j)$, the coefficient identity is

$$
H(z,w)\overline{b'_j}
              = L q_*^L g_j q_{j-1}^L z^{n_j}.
$$

 At $z=1$ choose $w$ by [Proposition 5.4.3(ii)](#part-a-power-loss-for-analytic-filters-admissible-masks-with-independent-values) so that $q_*=1,\ q_{j-1}=1,\ q_j=0$, omitting the redundant $q_0$ prescription. At all other splits on this path prescribe $q_s=-\theta$ or $1+\theta$ so that the chosen edge has value $1+\theta$. These choices can be made separately for each $j$. At most two edges were fixed in advance. If $d_j$ is the depth of leaf $j$, it follows that

$$
\|H\|_\infty |b'_j|\ge L(1+\theta)^{d_j-2}.
$$

 Square and add. Parseval bounds $\sum_j|b'_j|^2\le\|B_1\|_\infty^2$. The first $k$ leaves satisfy $\sum_{j=1}^k 2^{-d_j}\le1$, by assigning the mass of each node equally to its children. Hence $k^{-1}\sum_j d_j\ge\log_2 k$ by convexity. A second use of convexity with $(1+\theta)^{2d_j}$ proves [(5.4.26)](#equation-a-power-loss-for-analytic-filters-of-application-to-the-tree-and-a-2).

When $1\le L<n_1$, [(5.4.26)](#equation-a-power-loss-for-analytic-filters-of-application-to-the-tree-and-a-2) holds with $L$ on its right replaced by

$$
\left(\binom{2L}{L}-1\right)^{1/2}.
$$

 Indeed the frequencies $\ell n_j$ are then all distinct. A collision for distinct primes would force one prime to divide a positive multiplier strictly smaller than that prime. Use all the coefficients $\bar t^{\ell n_j}$ in the same argument. Each contributes the square of $\binom L\ell$ instead of $L^2$, and their sum over $1\le\ell\le L$ is the displayed quantity squared by the binomial identity. This case includes all sufficiently large $k$ when $n_1>k^2$ and $L=O(\log(2k))$ with a fixed implicit constant.

<a id="part-a-power-loss-for-analytic-filters-moving-parameters-and-polynomial-accuracy"></a>

#### (v) Moving parameters and polynomial accuracy

There is a separate loss from the binomial coefficients even if $R,h,B$ can depend on $k$. Choose the primes after those parameters, as in [Proposition 5.4.3(ii)](#part-a-power-loss-for-analytic-filters-admissible-masks-with-independent-values). One may take $\theta=0$ in the two direct bounds above, by using the ordered vertices alone. For $L<n_1$ the cost is then at least

$$
\sqrt{k}\left(\sum_{\ell=1}^L\binom L\ell^2\right)^{1/2}
                      \ge \sqrt{k}\,2^{(L-1)/2}.
$$

 If the error of [(5.4.25)](#equation-a-power-loss-for-analytic-filters-of-application-to-the-tree-and-a) on the observed circles is at most $(2k)^{-M_0}$, $M_0>0$, evaluate it at [(5.4.21)](#equation-a-power-loss-for-analytic-filters-of-admissible-masks-with-independent-values-3). Since $r_j^{2n_j}\le e^{-2c}$, this forces

<a id="equation-a-power-loss-for-analytic-filters-of-moving-parameters-and-polynomial-accuracy"></a>

$$
(1-e^{-2c})^L\le(2k)^{-M_0},\qquad
       L\ge\frac{M_0\log(2k)}{\log(1/(1-e^{-2c}))}.
\tag{5.4.27}
$$

 For fixed $c$, even with a varying mask transformation, the cost for $L<n_1$ is at least

$$
\sqrt{k/2}\,(2k)^{M_0\log 2/(2\log(1/(1-e^{-2c})))} .
$$

 If $L\ge n_1>k^2$, [(5.4.26)](#equation-a-power-loss-for-analytic-filters-of-application-to-the-tree-and-a-2) at $\theta=0$ gives the lower bound $k^{5/2}$. This argument requires polynomially small error. It does not independently force a power beyond $\sqrt k$ at constant error.

More explicitly, suppose $c$ may vary too, and a cost at most $C\sqrt{k}$, $C\ge1$, works for these exact pairings. Equation [(5.4.26)](#equation-a-power-loss-for-analytic-filters-of-application-to-the-tree-and-a-2) with $\theta=0$ gives $L\le C$. Since $1-e^{-2c}\ge c$ for $0<c<1/4$, [(5.4.27)](#equation-a-power-loss-for-analytic-filters-of-moving-parameters-and-polynomial-accuracy) forces $c\le(2k)^{-M_0/C}$. Also one must have

<a id="equation-a-power-loss-for-analytic-filters-of-moving-parameters-and-polynomial-accuracy-2"></a>

$$
\log R_0 < 2Bc .
\tag{5.4.28}
$$

 Indeed if $R_0 r_k^{B n_k}\ge1$, the joint image construction realizes the all-ones tuple at $|z|=r_k$. Only the dummy path $k+1$ then survives, giving $D=0$ by [(5.4.25)](#equation-a-power-loss-for-analytic-filters-of-application-to-the-tree-and-a). This contradicts any error below one. Thus $\log R_0<-B n_k\log(1-c/n_k)\le2Bc$. The inequalities display the scale and slack that would have to move in this construction. They impose no rate on the availability of particular masks for arbitrary parents.

<a id="part-a-power-loss-for-analytic-filters-fixed-masks-versus-optimal-correlation"></a>

#### (vi) Fixed masks versus optimal correlation

These estimates allow all fixed choices of the mask slack and the transformation [(5.4.19)](#equation-a-power-loss-for-analytic-filters-of-admissible-masks-with-independent-values), with the positive exponent depending on the choice. In particular they do not contradict a bound with any prescribed positive exponent if the parameters may depend on it. Reweighting or refactoring [(5.4.25)](#equation-a-power-loss-for-analytic-filters-of-application-to-the-tree-and-a) cannot eliminate the power uniformly over those admissible inputs. More generally [(5.4.23)](#equation-a-power-loss-for-analytic-filters-of-a-lower-bound-for-an-entire-2) applies to filters satisfying [(5.4.22)](#equation-a-power-loss-for-analytic-filters-of-a-lower-bound-for-an-entire) without a tree, even if they are chosen after the masks. It requires the dependence on $w$ in the initial row $W$ to be through $v$, and an extension to independent mask variables with the indicated order. Additional dependence on $w$ in a new construction, unconstrained by equality to that same $D$, is outside the proof.

One can ask whether one can select the masks themselves, using the parent, to suppress independent values near the ordered vertices while preserving the delayed identities and a fixed column cost. Another possibility is to violate the first condition of [(5.4.22)](#equation-a-power-loss-for-analytic-filters-of-a-lower-bound-for-an-entire) through extra low frequencies at those vertices. For the constant parent the pairing $D=1$ already does so. No obstruction to the optimal mixed correlation in [Proposition 5.4.1](#proposition-an-equivalent-mixed-test-on-interior-circles-with-uniform-angular), or to uniform division, follows from this example.

<a id="proposition-analytic-weights-for-many-radial-bands"></a>

### Proposition 5.4.4. Analytic weights for many radial bands

A finite discrete Hilbert transform improves the one-coordinate lower bound from order $k^{-1}$ to $k^{-1+\eta}$ for some $\eta=\eta(m,\delta)>0$. The exponent here may be very small. The hypothesis $S_z\le1$ in [Proposition 5.4.2](#proposition-mixed-inverses-on-arbitrarily-placed-radial-bands) allows a stronger exponent. [Proposition 5.4.4(v)](#part-analytic-weights-for-many-radial-bands-a-limitation-for-analytic-weights-on-independent-inputs) gives a limitation on reaching the square root by analytic weights on a polydisk of independent scalar inputs.

<a id="part-analytic-weights-for-many-radial-bands-statement"></a>

#### (i) Statement

Fix $m\ge1,\ 0<\delta<1$. Write $A=A(\mathbb D^2)$ and use Euclidean vector norms and induced matrix norms. Take $F\in A^{1\times m}$ with $\delta\le |F|\le1$ throughout the **closed bidisk**. Let

$$
1\ge t_1\ge\cdots\ge t_k>0,\qquad
  E=\{z\in\overline{\mathbb D}:t_i/2\le1-|z|\le 2t_i
                                     \text{ for some }i\}.
$$

 There is $1/2<\gamma<1$, depending only on $m,\delta$, with the following property. For any $D>0$ there are positive integers $n_j$ and algebra columns $U,V_j$, $1\le j\le k$, such that

<a id="equation-analytic-weights-for-many-radial-bands-statement"></a>

$$
\begin{aligned}
  G&=U+\sum_{j=1}^k \bar z^{n_j} V_j,\qquad
      \sup_{E\times\overline{\mathbb D}} |1-FG|\le(2k)^{-D},\\
  \|U\|_\infty&\le C_D k^\gamma\log(2k),\qquad
  \sup_{\overline{\mathbb D}^2}
           \left(\sum_j |V_j|^2\right)^{1/2}
                       \le C_D k^{\gamma-1/2}\log(2k).
 \end{aligned}
\tag{5.4.29}
$$

 The constants $C_D$ also depend on $m,\delta$. Repetitions of powers are allowed. There is no restriction on the ratios of the widths.

Consequently for **any** probability $\nu$ on $E\times\overline{\mathbb D}$,

<a id="equation-analytic-weights-for-many-radial-bands-statement-2"></a>

$$
\boxed{\quad
 \sup_{H,b}\left|\int F(z,w)H(z,w)\overline{b(z)}\,d\nu\right|
       \ge \frac{c k^{-\gamma}}{\log(2k)}
       \ge c' k^{-1+\eta},\qquad \eta=(1-\gamma)/2 .
 \quad}
\tag{5.4.30}
$$

 Here $H$ is an algebra matrix with $m$ output rows, and $b$ a disk algebra column of any finite compatible size, both contractions in supremum norm. Indeed take $D=1$. Before normalization use

$$
H=[\,U,\sqrt k V_1,\ldots,\sqrt k V_k\,],\qquad
     b=(1,z^{n_1}/\sqrt k,\ldots,z^{n_k}/\sqrt k)^t .
$$

 Then $\|b\|_\infty\le\sqrt2$, and the Hilbert–Schmidt bound from [(5.4.29)](#equation-analytic-weights-for-many-radial-bands-statement) suffices for $H$. The mean real part before normalization is at least $1/2$. This proves [(5.4.30)](#equation-analytic-weights-for-many-radial-bands-statement-2), including the case of $k$ interior radii by taking $t_j=1-r_j$. The same lower bound holds for [(5.4.1)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests) by taking the second column constant.

<a id="part-analytic-weights-for-many-radial-bands-ordered-cuts-and-a-bounded-analytic-correction"></a>

#### (ii) Ordered cuts and a bounded analytic correction

The only input on the parent we need is [(35.2.3)](singular-counts-and-inverse-moments.md#equation-an-unconditional-inverse-moment-for-finite-commuting-the-only-power-estimate-used), with its proof from bounded disk corona lifts, and the elementary doubling argument of [Lemma 35.2.5(ii)](singular-counts-and-inverse-moments.md#part-quantitative-cuts-and-stretched-exponential-traces-the-logarithmic-power-estimate-at-exponent-one). In detail there is $M\ge2$ fixed by $m,\delta$ such that for each integer $B\ge1$ and $n\ge1$ one can choose

<a id="equation-analytic-weights-for-many-radial-bands-ordered-cuts-and-a-bounded-analytic"></a>

$$
q\in z^{Bn}A,\quad z^n(1-q)=FJ,\quad
      \|q\|_\infty\le M,\qquad \|J\|_\infty\le C\log(2+B).
\tag{5.4.31}
$$

 At $n=0$ require $q\in z^BA,\ 1-q=FJ$, with the same estimates. To verify the constants, use $P_a=z^a b_a$, $z^a(1-P_a)=F X_a$ with $\|b_a\|_\infty,\|X_a\|_\infty\le M$ from [(35.2.3)](singular-counts-and-inverse-moments.md#equation-an-unconditional-inverse-moment-for-finite-commuting-the-only-power-estimate-used) for $a\ge1$, and take $P_0=b_0=1,\ X_0=0$. For $a<b\le2a$, write $z^a=FY+z^b Z$ using $Y=X_a,\ Z=z^{2a-b}b_a$. For $a=0,\ b=1$ use the disk solution at zero and divide its residual by $z$, increasing $M$ once. Then

$$
P_a(1-P_b)= F b_a [Y(1-P_b)+Z X_b],\qquad
 P_b(1-P_a)=F z^{b-a} b_b X_a .
$$

 Subtract and sum from $n$ to $v=(B+1)n$ by doubling, truncating the last step. At zero start with the step $0,1$ and end at $v=B$. This gives $P_n-P_v=F W$ at cost $C\log(2+B)$. Take $q=P_v,\ J=X_n+z^n W$. In particular the bound $M$ does not increase with $B$.

Let $0=n_0\le n_1\le\cdots\le n_k$ with $n_j>0$ for $j\ge1$. Fix the choices $q_j,J_j$ from [(5.4.31)](#equation-analytic-weights-for-many-radial-bands-ordered-cuts-and-a-bounded-analytic) and append $q_{k+1}=0$. They obey

<a id="equation-analytic-weights-for-many-radial-bands-ordered-cuts-and-a-bounded-analytic-2"></a>

$$
q_b(1-q_a)=F W_{ab},\qquad
   \|W_{ab}\|_\infty\le C\log(2+B)\qquad(0\le a\le b\le k+1).
\tag{5.4.32}
$$

 For $b\le k$ the column is $(q_b/z^{n_a})J_a$ by divisibility and the torus norm. For $b=k+1$ use zero. Equal indices are included. The formula permits selecting any nondecreasing sublist with repetitions, including a list padded by copies of an endpoint.

<a id="part-analytic-weights-for-many-radial-bands-a-simultaneous-split-into-many-children"></a>

#### (iii) A simultaneous split into many children

Fix $N\ge4$ and any such ordered list $p_0,\dots,p_N$ of cuts. Put $d_j=p_{j-1}-p_j$. Extend the list by its two constant endpoint values outside these indices. With $H_N=\sum_{l=1}^N 1/l$, use the analytic weights

<a id="equation-analytic-weights-for-many-radial-bands-a-simultaneous-split-into-many-children"></a>

$$
h_j=\frac1{H_N}\sum_{l=1}^N
                 \frac{p_{j-l}-p_{j+l-1}}{l},\qquad 1\le j\le N .
\tag{5.4.33}
$$

 The required identity and estimate are

<a id="equation-analytic-weights-for-many-radial-bands-a-simultaneous-split-into-many-children-2"></a>

$$
\begin{aligned}
  p_0-p_N&=F W+\sum_{j=1}^N h_j d_j,\qquad
                       \|W\|_\infty\le C N\log(2+B),\\
  \sup_{\overline{\mathbb D}^2}
          \left(\sum_{j=1}^N|h_j|^2\right)^{1/2}
                 &\le C_0 M\sqrt N/H_N
 \end{aligned}
\tag{5.4.34}
$$

 with an absolute $C_0$. For the first line, $d_j(1-h_j)$ is the harmonic average of

$$
(p_{j-1}-p_j)(1-p_{j-l})+
                         (p_{j-1}-p_j)p_{j+l-1}.
$$

 The first summand is a difference of two products in [(5.4.32)](#equation-analytic-weights-for-many-radial-bands-ordered-cuts-and-a-bounded-analytic-2). The second equals $p_{j+l-1}(1-p_j)-p_{j+l-1}(1-p_{j-1})$, also of that form. Summing the lifts proves the first assertion. The weights need not sum to one.

For the second line fix a bidisk point. Truncate the extended scalar list to $1-N\le i\le2N-1$, setting the other entries to zero. Its $\ell^2$ norm is at most $M\sqrt{3N}$. The numerator in [(5.4.33)](#equation-analytic-weights-for-many-radial-bands-a-simultaneous-split-into-many-children) is a restriction of a convolution with Fourier multiplier

$$
\sum_{l=1}^N \frac{e^{-il\theta}-e^{i(l-1)\theta}}{l}.
$$

 This multiplier has uniformly bounded modulus. For $0<|\theta|\le\pi$, the terms through $l\le|\theta|^{-1}$ cost at most $2$ in total by the difference bound. For the remaining terms, sum each exponential separately by parts, using the partial sum bound $2/|1-e^{i\theta}|$ and the initial reciprocal at most $|\theta|$. At zero the multiplier vanishes. Parseval gives the second line. Cauchy–Schwarz also gives $\sum|h_j|\le C_0 M N/H_N$ pointwise.

Choose $N>4$ once with $H_N\ge2C_0 M$, and define

$$
K=\sqrt N/2,\qquad P=N/2,\qquad
       \gamma=\log_N P=1-\log_N 2 .
$$

 Thus the weights in any split have pointwise second norm at most $K$ and first norm at most $P$. This choice precedes $k,D,B$ and all the scales.

<a id="part-analytic-weights-for-many-radial-bands-recursion-and-the-two-ends-of-each-band"></a>

#### (iv) Recursion and the two ends of each band

Set $s=\lceil\log_N(k+1)\rceil$ and pad the $k+1$ differences $q_{j-1}-q_j$ by zero differences up to $N^s$, repeating the final zero cut. Use the full ordered tree of height $s$ with $N$ equal children per interval. At each node apply [(5.4.34)](#equation-analytic-weights-for-many-radial-bands-a-simultaneous-split-into-many-children-2) to the $N+1$ endpoint cuts of its children. For each leaf let $g_j$ be the product of the weights on its path. At depth $a$, the sum of the moduli of the path products is at most $P^a$, and their summed squared moduli at most $K^{2a}$, pointwise by induction. Hence

<a id="equation-analytic-weights-for-many-radial-bands-recursion-and-the-two-ends-of"></a>

$$
\begin{aligned}
   1&=F U_0+\sum_{j=1}^{k+1}g_j(q_{j-1}-q_j),\\
   \|U_0\|_\infty&\le C k^\gamma\log(2+B),\\
   \sum_j|g_j|&\le C k^\gamma,\qquad
               \left(\sum_j|g_j|^2\right)^{1/2}\le C k^{\gamma-1/2}.
 \end{aligned}
\tag{5.4.35}
$$

 In the first line include $J_0$ since $1=FJ_0+q_0$. The analytic corrections cost at most $C N\log(2+B)\sum_{0\le a<s}P^a$, and $P^s\le P(k+1)^\gamma,\ K^s\le K(k+1)^{\gamma-1/2}$. The constants may depend on the fixed $N$.

For $1\le j\le k$ split the leaf difference exactly as

$$
q_{j-1}-q_j=q_{j-1}(1-q_j)-F W_{j-1,j}.
$$

 Put $U=U_0-\sum_{j=1}^k g_j W_{j-1,j}$, $V_j=g_j q_{j-1}J_j$. The coefficient estimates in [(5.4.29)](#equation-analytic-weights-for-many-radial-bands-statement) follow from [(5.4.35)](#equation-analytic-weights-for-many-radial-bands-recursion-and-the-two-ends-of) with $\log(2+B)$ in place of $\log(2k)$. The uncanceled terms are precisely

<a id="equation-analytic-weights-for-many-radial-bands-recursion-and-the-two-ends-of-2"></a>

$$
1-FG=\sum_{j=1}^k g_j q_{j-1}(1-q_j)
                                  (1-|z|^{2n_j})+g_{k+1}q_k .
\tag{5.4.36}
$$

 In particular the powers paired with the columns remain conjugated monomials.

Choose $0<c<1/4$ and $n_j=\lceil c/t_j\rceil$ for $1\le j\le k$. Use an integer $B$ to be set below for all the cuts. Write $y=1-|z|$ and take $i$ witnessing membership in $E$. If $y>c$, every $q_a$ for $0\le a\le k$ is bounded by $M e^{-B c}$ by the delay. Otherwise for $j\le i$,

$$
1-|z|^{2n_j}\le 2n_j y\le2(c/t_j+1)y\le6c .
$$

 For $i<j\le k+1$, $n_{j-1} y\ge c/2$, so $|q_{j-1}|\le M e^{-B c/2}$. Thus [(5.4.36)](#equation-analytic-weights-for-many-radial-bands-recursion-and-the-two-ends-of-2) has modulus at most $C_* k^\gamma(c+e^{-B c/2})$ for a fixed $C_*\ge1$ independent of these choices. Take $c=(2k)^{-D}/(8 C_* k^\gamma)$, $B=\lceil 2 c^{-1}\log(1/c)\rceil$. The claimed error follows and $\log(2+B)\le C_D\log(2k)$. This completes the proof of [(5.4.29)](#equation-analytic-weights-for-many-radial-bands-statement).

The same split has a purely analytic consequence. For the fixed list $P_a$ of [Proposition 5.4.4(ii)](#part-analytic-weights-for-many-radial-bands-ordered-cuts-and-a-bounded-analytic-correction), the neighboring differences along a doubling chain from $u$ to $v>u$ have bounded analytic lifts and [(5.4.32)](#equation-analytic-weights-for-many-radial-bands-ordered-cuts-and-a-bounded-analytic-2) holds at constant cost. Applying [(5.4.35)](#equation-analytic-weights-for-many-radial-bands-recursion-and-the-two-ends-of) to the difference of the endpoints, omitting $J_0$ and padding by the last endpoint, gives an analytic lift $W$ of $P_u-P_v$ at cost $C(1+\log(1+v/(u+1)))^\gamma$. Then

$$
z^u=F(X_u+z^u W)+z^v(z^u b_v).
$$

 This gives an elementary proof of an unconditional exponent below one in [(35.2.38)](singular-counts-and-inverse-moments.md#equation-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies-4) using only [(35.2.3)](singular-counts-and-inverse-moments.md#equation-an-unconditional-inverse-moment-for-finite-commuting-the-only-power-estimate-used). The fractional kernel estimate [(17.7.19)](analytic-disks-and-extensions.md#equation-fractional-kernels-and-disk-images-two-tensor-powers-of-the-same-2) gives such an exponent by [Lemma 35.2.5(i)](singular-counts-and-inverse-moments.md#part-quantitative-cuts-and-stretched-exponential-traces-fixed-data-conclusions-and-dependencies). No numerical comparison of the two exponents is needed. Using this analytic consequence once more in [Proposition 5.4.4(ii)](#part-analytic-weights-for-many-radial-bands-ordered-cuts-and-a-bounded-analytic-correction), the cost of $W$ lifting $P_n-P_v$ there is $C(\log(2+B))^\gamma$, with the same choices of $P_a$ and $M$. All subsequent coefficient costs in [(5.4.31)](#equation-analytic-weights-for-many-radial-bands-ordered-cuts-and-a-bounded-analytic)–[(5.4.36)](#equation-analytic-weights-for-many-radial-bands-recursion-and-the-two-ends-of-2) are linear in that budget, so one can replace $\log(2k)$ in [(5.4.29)](#equation-analytic-weights-for-many-radial-bands-statement) and the first bound of [(5.4.30)](#equation-analytic-weights-for-many-radial-bands-statement-2) by $(\log(2k))^\gamma$ after adjusting constants.

<a id="part-analytic-weights-for-many-radial-bands-a-limitation-for-analytic-weights-on-independent-inputs"></a>

#### (v) A limitation for analytic weights on independent inputs

The stronger quantitative obstruction [(5.4.17)](#equation-a-power-loss-for-analytic-filters-of-an-estimate-on-the-ordered-vertices) also applies to the model below by affine rescaling. We include an independent proof by Fourier expansion that identifies the loss for bounded-degree weights.

Consider the following stronger demand on a family of scalar weights. Allow $p_1,\ldots,p_{k-1}$ to vary independently in disks of radius $M>1$, keeping $p_0=1,p_k=0$. Seek an analytic vector $h=(h_1,\ldots,h_k)$ on that polydisk with

<a id="equation-analytic-weights-for-many-radial-bands-a-limitation-for-analytic-weights-on"></a>

$$
h_j(s^j)=1,\quad s^j_i=\mathbf1_{i<j}\ (1\le i<k),
        \qquad \sup|h|\le C
\tag{5.4.37}
$$

 for one constant independent of $k$. The values in [(5.4.37)](#equation-analytic-weights-for-many-radial-bands-a-limitation-for-analytic-weights-on) are forced for any identity $1=\sum h_j(p)(p_{j-1}-p_j)$ modulo sums of $p_b(1-p_a)$, $a\le b$, with analytic coefficients. Evaluate at the indicated steps. The $\ell^2$ bound in [(5.4.37)](#equation-analytic-weights-for-many-radial-bands-a-limitation-for-analytic-weights-on) would remove the growth of the leaf second norm for this model. We show that [(5.4.37)](#equation-analytic-weights-for-many-radial-bands-a-limitation-for-analytic-weights-on) is impossible.

Suppose a uniform $C$ exists. Expand $h(Mx)=\sum_{d\ge0}Q_d(x)$ into homogeneous terms. Each $Q_d$ has Euclidean norm at most $C$ on the unit polydisk by scalar radial Cauchy integration and a limit. With $r=1/M<1$, choose a fixed $d_0$ with $C r^{d_0+1}/(1-r)<1/2$. Thus the diagonal vector with components $\sum_{d=0}^{d_0}r^d Q_d(s^j)_j$ has Euclidean norm at least $\sqrt k/2$.

For the reverse estimate, write the length $2k$ cyclic function $f(a)=\mathbf1_{\{1,\ldots,k\}}(a)$ as a Fourier series with coefficients $c_l$ in the probability normalization. The geometric sum gives $\sum_l|c_l|\le C_1\log(2k)$ since for nonzero frequencies $|c_l|\le C_2/\min(l,2k-l)$. Consequently

$$
s^j=\sum_{l=0}^{2k-1} c_l e^{2\pi i lj/(2k)}v_l,\qquad
         (v_l)_i=e^{-2\pi i li/(2k)} .
$$

 Indeed $f(j-i)$ equals the step entry on all the specified indices. For $d\ge1$, the symmetric multilinear form of $Q_d$ on unit inputs in supremum norm has Euclidean output norm at most $C d^d/d!$. To see this, extract the coefficient of $t_1\cdots t_d$ in $Q_d(d^{-1}\sum t_a x_a)$ by integration over the unit circles. This coefficient is $d!/d^d$ times the form. Expanding the displayed Fourier sum in all $d$ positions now gives

$$
\left(\sum_{j=1}^k |Q_d(s^j)_j|^2\right)^{1/2}
               \le C\,\frac{d^d}{d!}\big(C_1\log(2k)\big)^d .
$$

 For each Fourier tuple the vector being summed is a single multilinear output times coordinatewise unimodular phases. The constant term costs at most $C$. Summing the finitely many degrees gives $O_{C,M}((1+\log(2k))^{d_0})$, contradicting the lower bound as $k$ tends to infinity. In particular for polynomial weights of fixed total degree at most $d$, the same computation without a tail gives $C\ge c_{d,M}\sqrt k/(1+\log(2k))^d$.

The obstruction concerns holomorphic weights required to work on the full polydisk of independent cuts. Actual cuts are functions on one common bidisk tied to $F$ by [(5.4.31)](#equation-analytic-weights-for-many-radial-bands-ordered-cuts-and-a-bounded-analytic). This argument neither excludes bounded weights on that restricted family nor gives an upper bound on the correlation for any parent. A further test is to use those simultaneous identities to bound the *products* of path weights with $q_{j-1}J_j$ in [(5.4.36)](#equation-analytic-weights-for-many-radial-bands-recursion-and-the-two-ends-of-2) before taking a supremum. The square-root lower bound without the hypothesis of [Proposition 5.4.2](#proposition-mixed-inverses-on-arbitrarily-placed-radial-bands), the strict endpoint and uniform division remain open.

<a id="proposition-one-family-of-interior-laws-for-ordered-words-of-every"></a>

### Proposition 5.4.5. One family of interior laws for ordered words of every length

We extend [(5.4.4)](#equation-an-equivalent-mixed-test-on-interior-circles-the-tests-4) from tensor columns to successive disk matrix actions of arbitrary sizes. The input vector to each successive action may depend on the other coordinate. We also allow the spectrum of each output row to lie in its own strip about an affine line, of arbitrarily prescribed finite width. The main device is to arrange that every angular law has a large gap in the nonconstant frequencies of **each** variable, including when the other variable is tested without any frequency bound. A separate dispersion on lines through zero gives the version with strips.

<a id="part-one-family-of-interior-laws-for-result"></a>

#### (i) Result

Let $A=A(\mathbb D^2)$, $x=(z,w)$, with Euclidean norms, operator norms and normalized Haar measures. Fix $m\ge1,\ 0<\delta<1$. Use $F\in A^{1\times m}$ with $\delta\le|F|\le1$ on the **closed** bidisk, and put $C_F=\inf_{FG=1}\|G\|_\infty$ over $G\in A^m$. These individual costs are finite by the character space of $A$.

For $d\ge1$ and $0\le W<\infty$ let

<a id="equation-one-family-of-interior-laws-for-ordered-result"></a>

$$
B(x)=A_d(x)\cdots A_1(x)v,\qquad
    \mathcal T_{d,W}(F,\nu)=
       \sup_{B,H}\left|\int F(x)H(x)\overline{B(x)}\,d\nu(x)\right|.
\tag{5.4.38}
$$

 The $A_j:L_{j-1}\to L_j$ are bidisk algebra matrix contractions. For each output row require the union of the Taylor supports of all its entries to lie within distance $W$ in the maximum norm of some real affine line in $\mathbb R^2$. The line can vary with the layer and the row. Even $W=0$ allows arbitrary homogeneous polynomial rows of different total degrees, and disk algebra rows evaluated on monomials $z^a w^b$ with arbitrary nonnegative integer exponents. The bound is on the full matrix at every point. The numerical $v\in L_0$ has norm at most one and $H:L_d\to\mathbb C^m$ is a bidisk algebra matrix contraction. All auxiliary dimensions are finite with no bound. This includes [(5.4.8)](#equation-an-equivalent-mixed-test-on-interior-circles-a-different-test-allowing-arbitrary-fixed) and the coordinate words in [(19.3.47)](adaptive-disk-observations.md#equation-mixed-estimates-for-conjugates-of-ordered-matrix-statement), without any singular-space hypotheses. Here the letters act on physical points.

For **every** initial parent $F_*$, $k\ge1$, $0\le W<\infty$, $\epsilon>0$, and $0<\alpha<1$, put $\lambda=1/C_{F_*}$. There is a common composed parent $F$ with $C_F\le C_{F_*}$ and a probability

<a id="equation-one-family-of-interior-laws-for-ordered-result-2"></a>

$$
\begin{aligned}
   \nu&=\frac1k\sum_{i=1}^k
       \operatorname{law}_{\rho_i\,dm_2}(r_i\zeta,r_i\omega),\qquad
   \rho_i(\zeta,\omega)=\rho_0(\zeta^{J_i},\omega^{J_i}),\\
   J_i&=R^i,\qquad r_i=r^{1/J_i},\qquad
   1-\alpha<r_1<\cdots<r_k<1 ,
 \end{aligned}
\tag{5.4.39}
$$

 where $0<r<1$, $R\ge2$ is an integer and $\rho_0>0$ is a single trigonometric polynomial probability density with both marginals Haar. The estimate is simultaneous for **all** integers $d\ge1$,

<a id="equation-one-family-of-interior-laws-for-ordered-result-3"></a>

$$
\boxed{\quad
           \mathcal T_{d,W}(F,\nu)\le\lambda+\frac{2d-1}{\sqrt k}
                                              +\epsilon .\quad}
\tag{5.4.40}
$$

 For $k=1$ the radius condition just uses $1-\alpha<r_1<1$. The template, $r$ and $F$ can depend on the given data. In fact the template and $r$ can be chosen before taking any sufficiently large $R$, with $F$ allowed to change with $R$. The template and $r$ are independent of $W$, which enters only in the lower bound on $R$.

Thus for every fixed $d,W$, the infimum over parents and laws of [(5.4.39)](#equation-one-family-of-interior-laws-for-ordered-result-2) of $\mathcal T_{d,W}$ equals $\inf_F 1/C_F$. The lower bound uses the constant word 1 and normalized near-minimizing inverses. The upper bound takes $k$ arbitrarily large. The same equality holds if the letters are restricted to any prescribed list of $d$ single coordinates. In case of failure one sequence can make the correlations tend to zero simultaneously for every length $d=o(\sqrt k)$ and every choice of the letters and analytic coefficient under these assumptions. The width bound can even be prescribed separately at each $k$, before selecting the laws.

<a id="part-one-family-of-interior-laws-for-a-common-angular-template-and-infrequent-peaks"></a>

#### (ii) A common angular template and infrequent peaks

We will construct [(5.4.39)](#equation-one-family-of-interior-laws-for-ordered-result-2) with a shifted test. Fix small $\gamma,\tau>0$. We give a template $\rho_0$ and a trigonometric polynomial row $V_0$, of degrees at most $D\ge1$ in both variables, with the following properties.

<a id="equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent"></a>

$$
\begin{aligned}
 &\widehat\rho_0(0,0)=1,\qquad
    \widehat\rho_0(a,b)=0\quad\text{if }ab=0,\ (a,b)\ne(0,0),\\
 &\sup_{\ell\ {\rm line\ through}\ 0}
       \sum_{\substack{h\in\ell\cap\mathbb Z^2\\h\ne0}}
                                      |\widehat\rho_0(h)|\le\tau,\\
 &\widehat V_0(a,b)=0\qquad(a\le0,\ b\le0).
 \end{aligned}
\tag{5.4.41}
$$

 We use the frequency convention $\zeta^a\omega^b$ for index $(a,b)$. For all sufficiently large $R$ the constructed parent will satisfy

<a id="equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent-2"></a>

$$
\int_{\mathbb T^2}|F\rho_i-V_i|\,dm_2\le\lambda+\gamma ,
      \qquad V_i=V_0(\zeta^{J_i},\omega^{J_i}) .
\tag{5.4.42}
$$

 In particular $V_i$ annihilates $\zeta^{-(J_i-1)}\omega^{-(J_i-1)}A^m$ in bilinear integration. Every nonconstant frequency of $\rho_i$ has **both** absolute indices at least $J_i$. This is stronger than just the two Haar marginals.

Use the probability $\sigma$ on $\mathbb T^2$ and unit row $v_*$, $\sigma$-almost everywhere, from [(24.4.46)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators), so $(F_*-\lambda v_*)\,d\sigma$ annihilates $A^m$. Indeed a norming functional for the inverse coset modulo $\ker F_*$ extends to boundary columns and is represented by $v_*\,d\sigma$. For inverses $G$ of norms decreasing to $C_{F_*}$, $v_*G$ converges to $C_{F_*}$ in second norm by the upper bound and its mean. Testing on $J-GF_*J$ for any $J\in A^m$ gives the assertion.

Choose $\beta>0$ sufficiently small that for random pairs in the closed bidisk, expected sum of absolute coordinate differences below $\beta$ implies expected norm of the difference of their $F_*$-values below $\gamma/2$. This follows by the modulus of continuity, Markov's inequality and the bound 2. For $0<a<1$ use the two analytic functions

$$
b(t)=\left(\frac{(1-a)(1+t)}{2(1-at)}\right)^2,\qquad
    c(t)=\left(\frac{(1+a)(1-t)}{2(1-at)}\right)^2 .
$$

 On the circle $|b|+|c|=1$ by expansion. This sum is at most one on the disk by the maximum principle applied with arbitrary constant phases. At 1 we have $b=1,c=0$. On the circle off 1 the limits as $a\uparrow1$ are $0,1$, respectively. With

$$
g=|b|+|1-c|,\qquad h=|1-b|+|c|
$$

 choose $a$ so that $\int g\,dm<\beta/(16k)$ by bounded convergence.

Choose disk automorphisms $\xi,\xi'$ concentrating the marginals of $\sigma$ near 1. The maps $(s+\omega_0 t)/(1+s\omega_0 t)$ as $s\uparrow1$ do so with the exceptional point $-\bar\omega_0$ chosen off the atoms of the relevant marginal. Use

$$
F^\circ=F_*(\xi^{-1},(\xi')^{-1}),\qquad
       h_2(u,v')=h(u)+h(v').
$$

 Push $\sigma$ and $(F_*-\lambda v_*)d\sigma$ by $(\xi,\xi')$ and convolve both with a common product Fejér kernel of sufficiently high finite degree. Mix in a small positive proportion of the pair $(1,0)$. The resulting trigonometric polynomials $P>0$ and $Q$, a probability density and a row, satisfy

<a id="equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent-3"></a>

$$
\int |F^\circ P-Q|\,dm_2<\lambda+\gamma/4,\qquad
 \int h_2 P\,dm_2<\beta/4,\qquad
 \widehat Q(a',b')=0\quad(a',b'\le0).
\tag{5.4.43}
$$

 Before convolution the first variation is $\lambda$. The commutator of convolution with the fixed continuous $F^\circ$ tends to zero in first norm by uniform continuity. The second bound uses $h(1)=0$ and concentration before convolution. The annihilation holds by composition and survives convolution, with no modulation necessary.

<a id="part-one-family-of-interior-laws-for-spreading-the-frequencies"></a>

#### (iii) Spreading the frequencies

For the coordinate-only assertion it suffices here to take $\Pi=(z^M w,zw^M)$ for an integer $M$ larger than twice both degrees of $P,Q$, and $M\ge2$. Use $\rho_0=P\circ\Pi,\ V_0=Q\circ\Pi$. Haar is preserved, and the two support assertions of [(5.4.41)](#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent) follow as in [Proposition 5.4.1(ii)](#part-an-equivalent-mixed-test-on-interior-a-short-version-of-the-shifted-construction). In that assertion the line estimate will be unnecessary.

For the general case we need only a simpler version of the line dispersion of [Proposition 25.2.4(ii)](stopped-histories-and-physical-laws.md#part-fourier-mass-on-algebraic-curves-dispersing-one-finite-list-of-frequencies), since every tested line passes through zero. We construct an analytic map $\Pi=(X,Y)$ with both components unimodular on the torus and zero at the origin. In either case we will have (with the line bound in the general case)

<a id="equation-one-family-of-interior-laws-for-ordered-spreading-the-frequencies"></a>

$$
\int |(F^\circ\circ\Pi)\rho_0-V_0|\,dm_2<\lambda+\gamma/2,
              \qquad \int(h_2\circ\Pi)\rho_0\,dm_2<\beta/2.
\tag{5.4.44}
$$

 Fix trigonometric polynomial approximations to $|F^\circ P-Q|$ and $h_2 P$ with uniform errors so small that twice these errors are respectively less than $\gamma/8$ and $\beta/8$. Let $D_*\ge1$ bound both absolute indices in their supports and those of $P,Q$. Choose integers $H_*,h_*>D_*$. For every nonzero index $(u,v')$ in that box we have $u+H_* v'\ne0$. Put

$$
\mathfrak b(t)=\frac{t-1/2}{1-t/2},\qquad
       \Delta(z,w)=\mathfrak b(zw^{h_*})^n,\qquad
       \Pi=(z^M w^J\Delta,\ z^J w^M\Delta^{H_*}) .
$$

 First choose $n$ large, then a truncation degree, then the positive integers $J,M$, in that order. The $J$ here is independent of the powers $J_i$.

For the finitely many nonzero $q=u+H_*v'$, the Fourier coefficients of the one-variable circle functions $\mathfrak b^{nq}$ tend uniformly to zero as $n\to\infty$. Indeed the phase derivative of $\mathfrak b(e^{it})$ is $(1-1/4)/|e^{it}-1/2|^2$, strictly monotone on each of $(0,\pi),(\pi,2\pi)$ with nonzero derivative there. Delete arcs of total length $O(n^{-1/3})$ about the endpoints. On the complement the absolute second derivative of the phase of the power, including any Fourier modulation, is at least $c n^{2/3}$. On each remaining interval the length on which the absolute first derivative is below $n^{1/3}$ is $O(n^{-1/3})$. Integration by parts with the monotone derivative gives the same bound on the other parts. Negative $q$ also follow by conjugation.

Take $n$ so large that the maximum absolute coefficient times $\sum_{(u,v')\ne0}|\widehat P(u,v')|$ is at most $\tau$. For each $q$ truncate the one-variable Fourier series symmetrically at a common degree $N$. Use 1 for $q=0$. The errors for these fixed functions can be arbitrarily small by absolute convergence from analyticity across the circle, or conjugation. In $P\circ\Pi,Q\circ\Pi$ use these truncations, evaluated at $zw^{h_*}$, in place of the corresponding phase factors to define $\rho_0,V_0$. The uniform errors are independent of $J,M$. Ensure $\rho_0>0$ by the positive minimum of $P$ and conjugate symmetry. Take the errors small enough to cost less than $\gamma/8,\beta/8$ respectively in the two integrals of [(5.4.44)](#equation-one-family-of-interior-laws-for-ordered-spreading-the-frequencies).

Choose $J>h_*N+N+1$, then $M$ sufficiently large that $M>JD_*+h_*N+N+1$ and

$$
(Mu+Jv',Ju+Mv')\ \text{is not parallel to }(1,h_*)
                 \quad\text{for all the nonzero indices above}.
$$

 For the last condition the coefficient of $M$ in the determinant is $h_*u-v'\ne0$. Thus the full image of every such input character has zero mean even before truncation. Its frequencies lie on a translated line in direction $(1,h_*)$ missing zero. The average of either approximating polynomial after composition is therefore exactly its old mean. Using the two approximation errors and [(5.4.43)](#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent-3) now proves [(5.4.44)](#equation-one-family-of-interior-laws-for-ordered-spreading-the-frequencies).

After truncation each nonconstant input character has frequencies with both coordinates nonzero, by the sizes of $J,M$. A positive old coordinate gives a positive corresponding coordinate at every retained frequency. These facts give the constant and support assertions in [(5.4.41)](#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent). Each packet from one nonconstant character meets any line through zero at most once since its own affine line misses zero. Summing the coefficient bounds over the old characters gives the line estimate in [(5.4.41)](#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent), regardless of any overlap of packets. Fix $D\ge1$ bounding the two degrees of both resulting polynomials.

<a id="part-one-family-of-interior-laws-for-using-all-scales-in-one-parent"></a>

#### (iv) Using all scales in one parent

Let $J_i=R^i$ and put $X_i(z,w)=X(z^{J_i},w^{J_i})$ and likewise $Y_i$. Use the densities $\rho_i$ of [(5.4.39)](#equation-one-family-of-interior-laws-for-ordered-result-2). For all sufficiently large $R$, all $l<i$ satisfy

<a id="equation-one-family-of-interior-laws-for-ordered-using-all-scales-in-one-parent"></a>

$$
\int g(X_l)\rho_i\,dm_2,\quad
              \int g(Y_l)\rho_i\,dm_2 <\frac{\beta}{8k}.
\tag{5.4.45}
$$

 In fact $X,Y$ send torus Haar to circle Haar, since they are unimodular there and the positive moments vanish by evaluation at zero. Approximate the continuous $g(X),g(Y)$ on the torus uniformly by trigonometric polynomials with error less than $\beta/(32k)$. If both degrees are below $R$, the composed polynomials at powers $J_l$ still have degrees below $J_i$ and integrate against $\rho_i$ exactly as against Haar by [(5.4.41)](#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent). The two approximation costs and the choice of $g$ prove [(5.4.45)](#equation-one-family-of-interior-laws-for-ordered-using-all-scales-in-one-parent).

Set $\phi_{k+1}=\psi_{k+1}=0$ and recursively

<a id="equation-one-family-of-interior-laws-for-ordered-using-all-scales-in-one-parent-2"></a>

$$
\begin{aligned}
   \phi_l&=b(X_l)\xi^{-1}(X_l)+c(X_l)\phi_{l+1},\\
   \psi_l&=b(Y_l)(\xi')^{-1}(Y_l)+c(Y_l)\psi_{l+1}.
 \end{aligned}
 \qquad
                       F=F_*(\phi_1,\psi_1).
\tag{5.4.46}
$$

 These two sequences are algebra contractions by the bound on $|b|+|c|$. Consequently $F$ satisfies the required closed-bidisk inequalities and $C_F\le C_{F_*}$ by composition of inverses.

At every torus point,

$$
|\phi_1-\xi^{-1}(X_i)|\le
                       \sum_{l<i} g(X_l)+h(X_i).
$$

 Indeed the cost from $\phi_l$ to $\phi_{l+1}$ is at most $g(X_l)$, and the cost from $\phi_i$ to the indicated inverse value is at most $h(X_i)$. Use the corresponding inequality for $\psi_1$. Under $\rho_i\,dm_2$ the expected sum of the two costs is less than $\beta$ by [(5.4.45)](#equation-one-family-of-interior-laws-for-ordered-using-all-scales-in-one-parent), the second part of [(5.4.44)](#equation-one-family-of-interior-laws-for-ordered-spreading-the-frequencies) and invariance of Haar under taking powers. The definition of $\beta$ and the first part of [(5.4.44)](#equation-one-family-of-interior-laws-for-ordered-spreading-the-frequencies) imply [(5.4.42)](#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent-2). Later scales occur only through contractions in this comparison. No conditional independence of the powers has been assumed. As a check, pairing [(5.4.42)](#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent-2) with any algebra inverse of $F$ and using unshifted annihilation gives $1/C_F\le\lambda+\gamma$, consistent with the lower bound $\lambda\le1/C_F$ from composition.

<a id="part-one-family-of-interior-laws-for-changing-the-angular-law-in-a-single-letter"></a>

#### (v) Changing the angular law in a single letter

Take

$$
R>32D(W+1),\qquad N_i=\left\lfloor\frac{J_i}{8D}\right\rfloor .
$$

 Let $P_i$ be any analytic vector polynomial of both degrees at most $N_i$. Let $A_j$ be any letter as in [Proposition 5.4.5(i)](#part-one-family-of-interior-laws-for-result) and $0<s_i<r_i<1$. Write

$$
E_{j,i}(x)=A_j(r_i x)-A_j(s_i x),\qquad
           \|f\|_{2,i}^2=\int\|f\|^2\rho_i\,dm_2 .
$$

 Use compatible dimensions and write $\|\cdot\|_2$ for the torus Haar norm. We have

<a id="equation-one-family-of-interior-laws-for-ordered-changing-the-angular-law-in-a"></a>

$$
\|E_{j,i}P_i\|_{2,i}^2\le
                         (1+\tau)\|E_{j,i}P_i\|_2^2 .
\tag{5.4.47}
$$

 For the coordinate case there is equality with $\tau=0$. Indeed the squared norm in each row has degree at most $N_i$ in the unused variable. By [(5.4.41)](#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent) all the nonconstant frequencies of $\rho_i$ are missed. This argument does not require the vector $P_i$ to depend on just one coordinate.

For one output row, denote its affine line by $l$, and the parallel line through zero by $l_0$. Let $f$ be the squared modulus of that row of $E_{j,i}P_i$. Radial dilation and subtraction preserve the support condition. Products with entries of $P_i$ add indices in $[0,N_i]^2$. Taking differences of the resulting indices shows that the spectrum of $f$ lies in

$$
l_0+[-N_i-2W,N_i+2W]^2 .
$$

 This argument first applies to polynomials and then by uniform Fejér approximation of the matrix entries, which introduces no new frequencies. Choose a direction vector $(a,b)\ne0$ of $l_0$. Suppose $|a|\ge |b|$, so $a\ne0$. Every frequency $J_i(u,v')$ of $\rho_i$ meeting this symmetric strip satisfies

$$
|u|,|v'|\le D,\qquad
             |v'-(b/a)u|\le 2(N_i+2W)/J_i .
$$

 Any two such integer pairs have determinant of modulus at most $4D(N_i+2W)/J_i<1$. Hence they all lie on a single line through zero. The case $|b|>|a|$ uses the other axis. Since $f\ge0$, $|\widehat f|\le\int f\,dm_2$. By [(5.4.41)](#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent),

$$
\left|\int f(\rho_i-1)\,dm_2\right|
                                      \le\tau\int f\,dm_2 .
$$

 Sum over the output rows. This gives [(5.4.47)](#equation-one-family-of-interior-laws-for-ordered-changing-the-angular-law-in-a) with no dimension factor, also when the individual lines differ.

<a id="part-one-family-of-interior-laws-for-telescoping-by-prefixes"></a>

#### (vi) Telescoping by prefixes

Take $0<\theta<1$ and set $r=\exp(-\theta/D)$, so $r_i=\exp(-\theta/(DJ_i))$. Put $r_0=0$ and $s_i=(1+r_{i-1})/2$. With $R$ sufficiently large,

$$
0<s_1<r_1<s_2<r_2<\cdots<s_k<r_k<1,\qquad
                r_1>1-\alpha .
$$

 In fact $1-r_i\le\theta/(DJ_i)$ while $1-r_{i-1}\ge (1-r)/J_{i-1}$ for $i\ge2$ by the geometric sum. Thus $J_i(1-s_i)\ge R(1-r)/2$ for every $i$, including $i=1$.

For a test of length $d$ write $B_0=v,\ B_j=A_j B_{j-1}$, so $B=B_d$. All these are contractive Hilbert columns. For $0\le j\le d$ put

<a id="equation-one-family-of-interior-laws-for-ordered-telescoping-by-prefixes"></a>

$$
\Delta_{j,i}(x)=B_j(r_i x)-B_j(s_i x),\qquad
                         \sum_i\|\Delta_{j,i}\|_2^2\le1.
\tag{5.4.48}
$$

 The bound is Parseval. At total degree $n$, the multiplier differences $r_i^n-s_i^n$ are nonnegative and sum to at most one by the disjoint intervals. Their squares also sum to at most one. In particular $\Delta_{0,i}=0$.

For any fixed $\eta>0$, by increasing $R$ in advance we can approximate each $B_j(s_i\,\cdot)$ uniformly within $\eta$ by an analytic polynomial column $P_{j,i}$ of both degrees at most $N_i$ and of norm at most one. Use the double Fejér means. In either coordinate the translation cost for an angle of size at most $h$ is at most $C h/(1-s_i)$ by the disk Cauchy estimate for a contractive column, and at most 2 elsewhere. The kernel mass outside that angle is at most $C/((N_i+1)h)$ by the formula for the Fejér kernel. With $h=\sqrt{(1-s_i)/(N_i+1)}$, the sum of both coordinate errors is at most $C/\sqrt{(N_i+1)(1-s_i)}$. This tends uniformly to zero as $R$ increases by the preceding bounds. The constant is independent of length and dimension. Take $P_{0,i}=v$.

The exact prefix identity

$$
E_{j,i}B_{j-1}(s_i\,\cdot)
          =\Delta_{j,i}-A_j(r_i\,\cdot)\Delta_{j-1,i}
$$

 is now used first under Haar. By [(5.4.47)](#equation-one-family-of-interior-laws-for-ordered-changing-the-angular-law-in-a), $\|E_{j,i}\|_\infty\le2$, and the two polynomial approximation costs, we get

$$
\begin{aligned}
 \|E_{j,i} B_{j-1}(s_i\,\cdot)\|_{2,i}
    &\le 2\eta+\sqrt{1+\tau}\,\|E_{j,i}P_{j-1,i}\|_2\\
    &\le 2(1+\sqrt{1+\tau})\eta+
          \sqrt{1+\tau}\big(\|\Delta_{j,i}\|_2+\|\Delta_{j-1,i}\|_2\big).
 \end{aligned}
$$

 In the full difference $\Delta_{d,i}$, telescope with the earlier letters at $s_i$ and the later letters at $r_i$. The latter are contractions and cost no factor. Sum the last bound and use [(5.4.48)](#equation-one-family-of-interior-laws-for-ordered-telescoping-by-prefixes) and Cauchy–Schwarz separately for each prefix. Since the zeroth difference vanishes, this yields

<a id="equation-one-family-of-interior-laws-for-ordered-telescoping-by-prefixes-2"></a>

$$
\frac1k\sum_{i=1}^k\|B(r_i\,\cdot)-P_{d,i}\|_{2,i}
       \le\sqrt{1+\tau}\,\frac{2d-1}{\sqrt k}
                     +\big[1+2d(1+\sqrt{1+\tau})\big]\eta .
\tag{5.4.49}
$$

 The norm in [(5.4.48)](#equation-one-family-of-interior-laws-for-ordered-telescoping-by-prefixes) is the ordinary Haar norm of a vector. No square sum of norms of matrix differences in operator norm is used. The change of law in [(5.4.47)](#equation-one-family-of-interior-laws-for-ordered-changing-the-angular-law-in-a) was made before multiplying by the later letters.

<a id="part-one-family-of-interior-laws-for-returning-to-the-shifted-test"></a>

#### (vii) Returning to the shifted test

In [(5.4.38)](#equation-one-family-of-interior-laws-for-ordered-result) use the polynomials $P_{d,i}$ in place of the sampled words. The cost in absolute value is at most [(5.4.49)](#equation-one-family-of-interior-laws-for-ordered-telescoping-by-prefixes-2). Put $Q_i=\rho_i\overline{P_{d,i}}$ on the torus. Its first norm is at most one and its two degrees at most $2DJ_i$. As in [(5.4.7)](#equation-an-equivalent-mixed-test-on-interior-circles-radial-truncation-2), for product Poisson convolution at $r_i$,

<a id="equation-one-family-of-interior-laws-for-ordered-returning-to-the-shifted-test"></a>

$$
\|\mathcal P_{r_i} Q_i-Q_i\|_1
                       \le C\theta\log(e/\theta).
\tag{5.4.50}
$$

 Indeed translation in one variable by angle $h$ costs at most $\min(2,2DJ_i|h|)$ in first norm. Pair translated columns against arbitrary bounded dual functions and apply scalar trigonometric Bernstein to obtain the derivative bound. Integrate the minimum against $C(\theta/(DJ_i))/((\theta/(DJ_i))^2+h^2)$ for $|h|\le\pi$ and telescope in the two axes.

Move the Poisson convolution from $FH$ to $Q_i$ in the truncated pairing. After [(5.4.50)](#equation-one-family-of-interior-laws-for-ordered-returning-to-the-shifted-test), the boundary integral is

$$
\int(F\rho_i-V_i) H\,\overline{P_{d,i}}\,dm_2
$$

 by the annihilation following [(5.4.42)](#equation-one-family-of-interior-laws-for-ordered-a-common-angular-template-and-infrequent-2), since $N_i<J_i$. Its modulus is bounded by $\lambda+\gamma$. This use of the two low degrees puts no restriction on the analytic degrees of $F,H$.

Choose $\gamma,\theta$ first so that $\gamma+C\theta\log(e/\theta)<\epsilon/2$. It is enough to consider $d\le\sqrt k$ since otherwise the bound by 1 is sufficient. Choose $\tau,\eta>0$ so small that for all such $d$ the right side of [(5.4.49)](#equation-one-family-of-interior-laws-for-ordered-telescoping-by-prefixes-2) exceeds $(2d-1)/\sqrt k$ by less than $\epsilon/2$. Construct the template with $\gamma,\tau$, determine $D,r$, then choose $R$ sufficiently large for [(5.4.45)](#equation-one-family-of-interior-laws-for-ordered-using-all-scales-in-one-parent), the strip width, the radii and the polynomial approximation with error $\eta$. Use the parent [(5.4.46)](#equation-one-family-of-interior-laws-for-ordered-using-all-scales-in-one-parent-2). These choices prove [(5.4.40)](#equation-one-family-of-interior-laws-for-ordered-result-3), all before any word or coefficient is specified.

This proves an equivalence of tests and a quantitative construction from any chosen parent. It does not produce parents of unbounded inverse cost. The estimate gives no decay for unrestricted word lengths. The use of the strip condition on each row in [(5.4.47)](#equation-one-family-of-interior-laws-for-ordered-changing-the-angular-law-in-a) does not extend by this proof to arbitrary bidisk algebra letters. Indeed if a single arbitrary contractive bidisk column were allowed, $B=F^{\mathsf T}$, $H=1_{\mathbb C^m}$ would give a pairing at least $\delta^2$ for every probability. The unrestricted approximation and strict endpoint remain unresolved.

<a id="proposition-bounded-total-mixed-columns-on-overlapping-bands"></a>

### Proposition 5.4.6. Bounded total mixed columns on overlapping bands (conditional)

Conditional on $S_z\le1$. The norm of the analytic term is recorded separately. The mixed columns have bounded sum of pointwise norms, for fixed error, even on arbitrarily many bands with unrelated widths. The cost of the analytic term may still be large.

<a id="part-bounded-total-mixed-columns-on-overlapping-quantifiers-and-comparison-with-the-test"></a>

#### (i) Quantifiers and comparison with the test

Let $A=A(\mathbb D^2),\ m\ge1,\ 0<\delta<1$, with Euclidean vector norms. Assume $S_z(m,\delta)\le1$. Fix $0<\sigma<1$. Take any $F\in A^{1\times m}$ with $\delta\le |F|\le1$ throughout the closed bidisk and any $1\ge t_1\ge\cdots\ge t_k>0$. Put

$$
E=\bigcup_i\{z\in\overline{\mathbb D}:t_i/2\le1-|z|\le2t_i\},\quad
 T_k=1+\log(1+\log(2k)),\qquad
 K_k=\mathcal N(c/T_k)+1+\log T_k.
$$

 Here $\mathcal N$ is [(3.5.58)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-budget-and-conclusion) and $c>0$ is sufficiently small. Constants may depend on $m,\delta,\sigma$ only. There are positive integers $n_i$ and $U,V_i\in A^m$ with

<a id="equation-bounded-total-mixed-columns-on-overlapping-bands-quantifiers-and-comparison-with-the-test"></a>

$$
\begin{aligned}
  &G=U+\sum_{i=1}^k\bar z^{n_i}V_i,\qquad
    \sup_{E\times\overline{\mathbb D}}|1-FG|\le\sigma,\\
  &\boxed{\qquad\|U\|_\infty\le C K_k,\qquad
        \sup_{\overline{\mathbb D}^2}\sum_i |V_i|\le C .\qquad}
 \end{aligned}
\tag{5.4.51}
$$

 Both column estimates are global. For any probability $\nu$ on the indicated bands times the closed disk put

$$
A_F(\nu)=\sup_{\|J\|_\infty\le1,\ J\in A^m}\left|\int FJ\,d\nu\right|,
 \qquad T_z(F,\nu)=\sup_{H,b}\left|\int FH\overline{b(z)}\,d\nu\right|
$$

 with contractive analytic matrices and disk columns as in [(5.4.30)](#equation-analytic-weights-for-many-radial-bands-statement-2). Then

<a id="equation-bounded-total-mixed-columns-on-overlapping-bands-quantifiers-and-comparison-with-the-test-2"></a>

$$
1-\sigma\le C K_k A_F(\nu)+C\sqrt k\, T_z(F,\nu).
\tag{5.4.52}
$$

 Indeed $b=k^{-1/2}(z^{n_i})_i$ is contractive, and $[V_1,\ldots,V_k]$ has operator norm at most $C$ by [(5.4.51)](#equation-bounded-total-mixed-columns-on-overlapping-bands-quantifiers-and-comparison-with-the-test). In particular the test has size at least $c'/(K_k+\sqrt k)$. A bound at rate $k^{-1/2}$ follows if $K_k=O(\sqrt k)$, or independently for laws on which $K_k A_F(\nu)$ is sufficiently small. These conclusions have no claim of a coefficient exceeding one.

<a id="part-bounded-total-mixed-columns-on-overlapping-terminal-replacement-and-analytic-correction"></a>

#### (ii) Terminal replacement and analytic correction

Let $M$ be the fixed constant in [(5.4.31)](#equation-analytic-weights-for-many-radial-bands-ordered-cuts-and-a-bounded-analytic), independent of the delay multiplier $B\ge1$. With $0<u<1$ small and $B$ a large integer, both to be chosen in [Proposition 5.4.6(iv)](#part-bounded-total-mixed-columns-on-overlapping-realizing-the-conjugate-powers) independently of $k$, put $n_j=\lceil u/t_j\rceil$. Use [(5.4.31)](#equation-analytic-weights-for-many-radial-bands-ordered-cuts-and-a-bounded-analytic) to obtain

$$
\widehat p_j\in z^{Bn_j}A,\quad z^{n_j}(1-\widehat p_j)=FJ_j,\qquad
 \widehat p_*\in z^B A,\quad 1-\widehat p_*=FJ_*.
$$

 All hats are bounded by $M$ and all $J$'s by $C\log(2+B)$. Independently take $e=c_1/T_k$ and apply [(3.5.60)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-short-intervals-from) with $a=n_j,\ b=(B+1)n_j$ to obtain

$$
p_j\in z^{Bn_j}A,\qquad z^{n_j}(1-p_j)=FX_j,\qquad
 p_j\in\Omega_e\ \text{pointwise},\qquad \|X_j\|\le C_B K_k.
$$

 Use $q_j=q(p_j)$ and $h_0,h_1,D_0,A_0,\varepsilon_e$ from [(3.5.61)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-scalar-functions-on-the-thin-neighborhood). Write $R(p)=(1-q(p))/(1-p)$. At each leaf one has the exact formula

<a id="equation-bounded-total-mixed-columns-on-overlapping-bands-terminal-replacement-and-analytic-correction"></a>

$$
1-q_j=F U_j+ (1-\widehat p_j),\qquad
 U_j=\frac{\widehat p_j}{z^{n_j}} R(p_j) X_j
                  -\frac{q_j}{z^{n_j}}J_j.
\tag{5.4.53}
$$

 The two pairings subtract to $\widehat p_j(1-q_j)-q_j(1-\widehat p_j)=\widehat p_j-q_j$. Both divisions are analytic by the delays, and $\|U_j\|\le C_B K_k$ by the torus estimates.

On the balanced tree of consecutive leaf intervals $[a,b]$, splitting after $j=\lfloor(a+b)/2\rfloor$, apply

<a id="equation-bounded-total-mixed-columns-on-overlapping-bands-terminal-replacement-and-analytic-correction-2"></a>

$$
1-q_b= h_1(p_j)(1-q_b)+(1-q_b)h_0(p_j)(1-q_j)
                +F(1-q_b)\frac{D_0(p_j)}{z^{n_j}}X_j .
\tag{5.4.54}
$$

 The first term continues to the right child and the second to the left. The last column is analytic by $D_0(0)=0$. Write $l_i$ for the product of the right and left factors along the path to $i$, with empty product one. Substitution gives

<a id="equation-bounded-total-mixed-columns-on-overlapping-bands-terminal-replacement-and-analytic-correction-3"></a>

$$
1-q_k=F U_0+\sum_{i=1}^k l_i(1-\widehat p_i).
\tag{5.4.55}
$$

 Every $l_i$ is analytic. At every point the sum of the absolute values of the two branch factors at any node is at most $1+C\varepsilon_e$. On the torus the correction column in [(5.4.54)](#equation-bounded-total-mixed-columns-on-overlapping-bands-terminal-replacement-and-analytic-correction-2) has norm $\le (1+\varepsilon_e) C_B K_k |D_0(p_j)|$. Just as in [(3.5.63)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-keeping-the-terminal-residual-in-the-2), the final inequality of [(3.5.61)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-scalar-functions-on-the-thin-neighborhood) absorbs it into a common bound for the two children starting at $\max_i\|U_i\|+2A_0 C_B K_k$. Thus for depth $d=\lceil\log_2 k\rceil$,

$$
\|U_0\|\le C_B K_k(1+C\varepsilon_e)^d,\qquad
 \sum_i |l_i|\le(1+C\varepsilon_e)^d .
$$

 Choose $c_1$ sufficiently small that $(d+1)\varepsilon_e\le1$ for all $k$, using $\varepsilon_e=C_0\exp(-c_0/e)$. All tree factors on the right are now bounded by absolute constants. The same estimates for path sums hold on any subtree and for the sum of paths stopped at a fixed depth.

<a id="part-bounded-total-mixed-columns-on-overlapping-uniform-control-of-divided-paths"></a>

#### (iii) Uniform control of divided paths

For $i>1$ the cut after $i-1$ belongs to the path to $i$. It is the unique split separating the two adjacent leaves $i-1,i$, and $i$ takes the right branch there. Thus $l_i$ has a distinguished factor $h_1(p_{i-1})$. Define the quotient by replacing this factor by $h_1(p_{i-1})/p_{i-1}$, also at zeros. Then pointwise on the closed bidisk

<a id="equation-bounded-total-mixed-columns-on-overlapping-bands-uniform-control-of-divided-paths"></a>

$$
\sum_{i>1}|l_i/p_{i-1}|\le C.
\tag{5.4.56}
$$

 Indeed inputs of modulus $\ge1/4$ cost at most four times the ordinary path sum. For smaller inputs the divided factor is $O(\varepsilon_e)$ by the derivative estimate for $s_{3/4}$ in [Proposition 3.5.7(iii)](finite-budgets-and-relaxed-moments.md#part-binary-division-with-a-nearly-real-scalar-functions-on-the-thin-neighborhood) along the segment from zero. At any one depth each cut is distinguished for only one leaf. The paths above those cuts have total absolute value bounded by a constant. Each remaining path below a cut has absolute value at most a constant by the subtree bound. Summing costs $C d\varepsilon_e$. This proves [(5.4.56)](#equation-bounded-total-mixed-columns-on-overlapping-bands-uniform-control-of-divided-paths) including ties of widths, zeros, and $k=1$. Using only a bounded divided factor would leave an unwanted depth loss here.

<a id="part-bounded-total-mixed-columns-on-overlapping-realizing-the-conjugate-powers"></a>

#### (iv) Realizing the conjugate powers

Take

$$
U=J_*+\widehat p_* U_0,\qquad V_i=\widehat p_* l_i J_i .
$$

 This gives both global bounds in [(5.4.51)](#equation-bounded-total-mixed-columns-on-overlapping-bands-quantifiers-and-comparison-with-the-test). The exact error is

<a id="equation-bounded-total-mixed-columns-on-overlapping-bands-realizing-the-conjugate-powers"></a>

$$
1-FG=\widehat p_*
        \left(q_k+\sum_j l_j(1-\widehat p_j)(1-|z|^{2n_j})\right).
\tag{5.4.57}
$$

 For $y=1-|z|>u$ its modulus is at most $C_M\exp(-Bu)$ by the delay of $\widehat p_*$. If $y\le u$ and $t_i/2\le y\le 2t_i$, then

$$
1-|z|^{2n_j}\le 2yn_j\le6u\quad(j\le i),\qquad
    |p_j|\le(1+e)\exp(-Bu/2)\quad(j\ge i).
$$

 The second inequality uses divisibility and the torus supremum. It bounds $q_k$ by $C\exp(-Bu/2)$. For $j>i$ use [(5.4.56)](#equation-bounded-total-mixed-columns-on-overlapping-bands-uniform-control-of-divided-paths) to bound $\sum_{j>i}|l_j|$ by $C\exp(-Bu/2)$ as well. Thus [(5.4.57)](#equation-bounded-total-mixed-columns-on-overlapping-bands-realizing-the-conjugate-powers) is bounded by $C_M(u+\exp(-Bu/2))$ with no dependence on $B,u$ inside $C_M$. First choose $u$ small, then $B$ large. This proves [(5.4.51)](#equation-bounded-total-mixed-columns-on-overlapping-bands-quantifiers-and-comparison-with-the-test).

<a id="part-bounded-total-mixed-columns-on-overlapping-what-remains"></a>

#### (v) What remains

In a norming construction where the analytic integral becomes arbitrarily small for each fixed $k$, the analytic cost in [(5.4.52)](#equation-bounded-total-mixed-columns-on-overlapping-bands-quantifiers-and-comparison-with-the-test-2) can be paid before increasing $k$. For unrestricted laws the budget $\mathcal N$ still has unknown growth. Even deleting the analytic term does not prove a gain over the coefficient one of the template test. The proof used shrinking scalar neighborhoods and a separate analytic correction, so a fixed-slack independent-input lower bound such as [(5.4.22)](#equation-a-power-loss-for-analytic-filters-of-a-lower-bound-for-an-entire) does not apply to [(5.4.51)](#equation-bounded-total-mixed-columns-on-overlapping-bands-quantifiers-and-comparison-with-the-test). No multi-letter estimates or dimension-independent extensions of arbitrary words are used. One can ask whether working modulo **all** finite-cost analytic integrals for fixed $k$ permits a smaller mixed term, or whether the directional slice statistic in [Proposition 5.2.2](#proposition-the-exact-one-coordinate-test-on-a-family-of-templates) already obstructs it.

<a id="proposition-the-reciprocal-cost-in-the-mixed-test-at-all-numbers"></a>

### Proposition 5.4.7. The reciprocal cost in the mixed test at all numbers of radii

The limiting mixed test in [(5.3.23)](#equation-curve-transfer-for-the-full-and-the-actual-templates-2) follows a scalar recursion up to an explicit error uniform in the number of radii. The relative error on the gain tends to zero with the reciprocal cost for any fixed gap. A change of law gives an exact two-radius formula also for variable modulus.

<a id="part-the-reciprocal-cost-in-the-mixed-recursion-for-any-torus-law"></a>

#### (i) Recursion for any torus law

Use [Proposition 5.3.4](#proposition-curve-transfer-for-the-full-and-the-singular-trace-costs)'s $\widehat W_k(\sigma)$ for a bidisk algebra row $F$ and a torus probability $\sigma$. Write $r=|F|$, $A=\int r\,d\sigma,\ \lambda=1/C_F$, and for any contractive algebra column $G$ put

$$
X=\Re\int FG\,d\sigma,\qquad
       Y=\int\sqrt{r^2-|FG|^2}\,d\sigma,\qquad B=\int\sqrt{r^2-\lambda^2}\,d\sigma.
$$

 Phasing permits restriction to $X\ge0$. The exact recursion is

<a id="equation-the-reciprocal-cost-in-the-mixed-test-recursion-for-any-torus-law"></a>

$$
D_0=0,\qquad D_i=\sup_G\sqrt{(D_{i-1}+X)^2+Y^2},
             \qquad \widehat W_k(\sigma)=D_k/k.
\tag{5.4.58}
$$

 Indeed put $P_i=U_iV_i$ in [(5.2.18)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization-2). All increasing schedules from arbitrary $P_0\ge0$ to $P_k=1$ are allowed by taking $U_i=V_i=\sqrt{P_i}$. With $P_{i-1}=u^2$ for a last step ending at 1, preceding contributions scale by $u$ and the last step contributes $uX+\sqrt{1-u^2}Y$. Optimize in $u$. In particular $D_1=A$ by the triangle inequality for $(X,Y)$ and the zero column.

<a id="part-the-reciprocal-cost-in-the-mixed-a-bound-uniform-in"></a>

#### (ii) A bound uniform in $k$

Take $\sigma$ to be any norming law as in [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects) for $F$, so $X\le\lambda$. Set $c=\lambda/A$ and

$$
b_0=0,\quad b_i=(b_{i-1}^2+2c b_{i-1}+1)^{1/2},\qquad
     E=A^2-\lambda^2-B^2.
$$

 Then for every $k\ge1$

<a id="equation-the-reciprocal-cost-in-the-mixed-test-a-bound-uniform-in"></a>

$$
\boxed{\quad 0\le \frac{A b_k}{k}-\widehat W_k(\sigma)
           \le\frac{E}{A\sqrt k}
           \le\frac{2(A-\delta)\lambda^2}{\delta A\sqrt k}.\quad}
\tag{5.4.59}
$$

 By [(5.4.58)](#equation-the-reciprocal-cost-in-the-mixed-test-recursion-for-any-torus-law), $X^2+Y^2\le A^2$, and normalized near inverses give the limit pair $(\lambda,B)$. Thus $D_i\le A b_i$ and

$$
D_i^2\ge D_{i-1}^2+2\lambda D_{i-1}+A^2-E .
$$

 Also $D_i\ge\sqrt i A$ by the zero column at each step and $D_i\ge D_{i-1}+\lambda$ by the limiting pair. Likewise $A b_i\ge A b_{i-1}+\lambda$. Subtract squares, divide by $A b_i+D_i$ and telescope to get

$$
A b_k-D_k\le \sum_{i=1}^k E/(2\sqrt i A)\le\sqrt k E/A .
$$

 For two independent copies $r,s$ of the boundary modulus the nonnegative defect $E$ equals

$$
\mathbb E\left[rs-\lambda^2-\sqrt{(r^2-\lambda^2)(s^2-\lambda^2)}\right]
 =\lambda^2\mathbb E\frac{(r-s)^2}
   {rs-\lambda^2+\sqrt{(r^2-\lambda^2)(s^2-\lambda^2)}} .
$$

 Use zero at $r=s=\lambda$. The denominator dominates $\delta|r-s|$ since $\lambda\le\min(r,s)$. Now $\mathbb E|r-s|\le2(A-\delta)$, proving [(5.4.59)](#equation-the-reciprocal-cost-in-the-mixed-test-a-bound-uniform-in).

Here are two consequences, both concerning the actual limits [(5.3.23)](#equation-curve-transfer-for-the-full-and-the-actual-templates-2) for starting rows, with no common rate of convergence in the auxiliary construction assumed.

- For fixed $k$ and $S_k=\sum_{i=1}^k\sqrt{i-1}$,

  <a id="equation-the-reciprocal-cost-in-the-mixed-test-a-bound-uniform-in-2"></a>

  $$
  \left|\widehat W_k-\frac{A}{\sqrt k}
                    -\frac{S_k}{k\sqrt k}\lambda\right|
      \le \frac{2\lambda^2}{\delta\sqrt k}
              +\frac{\lambda^2}{2A}\sqrt k .
  \tag{5.4.60}
  $$

   In fact $0\le b_i-\sqrt i\le i c$, by comparing each step with the 1-Lipschitz map $x\mapsto\sqrt{x^2+1}$ and noting the added amount is at most $c$. Hence $b_k^2$ lies between $k+2cS_k$ and $k+2cS_k+c^2 k(k-1)$. Use $\sqrt{1+x}\ge1+x/2-x^2/8$ for $x\ge0$, its upper tangent, and $S_k\le k^{3/2}$. In particular for any hypothetical failure sequence at fixed gap the excess over $A/\sqrt2$ is asymptotic to $\lambda/(2\sqrt2)$ at two radii.

- For growing $k$, let $\Phi(x)=x-\frac12\log(1+2x)$. Then

  <a id="equation-the-reciprocal-cost-in-the-mixed-test-a-bound-uniform-in-3"></a>

  $$
  0\le k c^2-\Phi(c b_k)\le c^2\log(1+2c b_k).
  \tag{5.4.61}
  $$

   Write $x_i=c b_i$. We have $x_i^2-x_{i-1}^2=c^2(1+2x_{i-1})$. Integrating $2x/(1+2x)$ gives increments of $\Phi$ between $c^2(1+2x_{i-1})/(1+2x_i)$ and $c^2$. Use $1-1/u\le\log u$ for $u\ge1$ to sum the losses. Thus if $c\to0,\ k c^2\to t\in(0,\infty)$, one has $c b_k\to\Phi^{-1}(t)$ by the lower bound on $k c^2$ and continuity. Under fixed $\delta$, [(5.4.59)](#equation-the-reciprocal-cost-in-the-mixed-test-a-bound-uniform-in) gives $\widehat W_k/\lambda\to\Phi^{-1}(t)/t$. The error from [(5.4.59)](#equation-the-reciprocal-cost-in-the-mixed-test-a-bound-uniform-in) divided by the gain is bounded at every $k\ge2$ by $2\lambda/(\delta\sqrt k\,a_k)$, by [(5.3.22)](#equation-curve-transfer-for-the-full-and-the-actual-templates).

<a id="part-the-reciprocal-cost-in-the-mixed-exact-tilt-at-two-radii"></a>

#### (iii) Exact tilt at two radii

Let $\rho$ be any norming law as in [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects) and assume $\lambda<\delta/\sqrt2$. Put $s=\sqrt{r^2-\lambda^2}$ and let $u\in(0,1)$ be the unique zero of

$$
\int \frac{u(r+\lambda)-s}{1-u\lambda/s}\,d\rho=0.
$$

 Indeed $s>\lambda$, the endpoint signs are opposite, and the integrand has derivative $r/(1-u\lambda/s)^2>0$. Take the probability $\sigma$ proportional to $(1-u\lambda/s)^{-1}d\rho$, and use $A,B$ evaluated with this **new** law. Then $u=B/(A+\lambda)$ and

<a id="equation-the-reciprocal-cost-in-the-mixed-test-exact-tilt-at-two-radii"></a>

$$
2\widehat W_2(\sigma)=\sqrt{(A+\lambda)^2+B^2}.
\tag{5.4.62}
$$

 Although the law is changed, the construction in [(5.3.21)](#equation-curve-transfer-for-the-full-and-the-transferring-a-whole-law) and [(5.2.20)](#equation-four-columns-for-the-two-coordinate-mixed-the-joint-optimization-4) still gives limits [(5.3.23)](#equation-curve-transfer-for-the-full-and-the-actual-templates-2) for this law. We do not assume it is norming.

For a contractive $G$ let $x=\Re FG,\ y=\sqrt{r^2-|FG|^2}$ and $v=(x-\lambda,y-s)$. Then $2s(v_2+\lambda v_1/s)\le-|v|^2$. The change in $(A+X)^2+Y^2$ from the value at $(\lambda,B)$ is at most

$$
2(A+\lambda)\int(1-u\lambda/s)v_1\,d\sigma
       -B\int |v|^2/s\,d\sigma+\left|\int v\,d\sigma\right|^2\le0 .
$$

 The first term is nonpositive by the original law, and the last two by weighted Cauchy–Schwarz. The limiting pair of normalized near inverses proves [(5.4.62)](#equation-the-reciprocal-cost-in-the-mixed-test-exact-tilt-at-two-radii). For constant modulus the tilt changes nothing and [(5.3.18)](#equation-singular-parts-of-the-joint-trace-test-the-gain-2) agrees. There is no proof here that one common tilt realizes the limiting pair on every step of [(5.4.58)](#equation-the-reciprocal-cost-in-the-mixed-test-recursion-for-any-torus-law) at $k>2$.

These estimates identify dependence on the very quantity one wants to bound. In particular a positive gain obtained by simply evaluating the scalar recursion with the original cost does not establish a uniform lower bound for that gain.

<a id="section-analytic-targets-and-overlap-with-exact-laws"></a>

## 5.5. Analytic targets and overlap with exact laws

Positive moment correction, separation by ideals and a change of law furnish different ways to test overlap. The delayed lifting problems in [Proposition 5.5.6](#proposition-reverse-selection-on-a-norming-law)–[Proposition 5.5.10](#proposition-a-positive-dual-and-the-maximum-law-for-delayed-division) retain a prescribed residual budget. Under failure of uniform inversion, [Proposition 5.5.11](#proposition-a-hidden-high-power-breaks-the-free-jet-maximum-under) obstructs the corresponding unrestricted assertion for jets at a smaller gap. This implication does not give an example of failure.

<a id="proposition-overlap-with-positive-moment-laws"></a>

### Proposition 5.5.1. Overlap with positive moment laws (conditional)

The first lemma is unconditional. All conclusions about projected failure tests below it assume $s(m,\delta)\le1$. Write $A=A(\mathbb D^2)$, using the uniform norm on the torus. The total variation norm here is the mass of the variation.

<a id="part-overlap-with-positive-moment-laws-positive-correction-of-approximate-moments"></a>

#### (i) Positive correction of approximate moments

For any ideal $I$ of $A$, let $C_I$ be the cone of finite positive torus measures annihilating $I$. If $\mu\ge0$ has mass at most one, put

$$
b=\sup_{g\in I,\ \|g\|_\infty\le1}
                                \left|\int g\,d\mu\right|.
$$

 Then

<a id="equation-overlap-with-positive-moment-laws-positive-correction-of-approximate-moments"></a>

$$
{\rm dist}_{\rm TV}(\mu,C_I)\le4\sqrt b .
\tag{5.5.1}
$$

 In particular one can require the correcting measure to have the same mass as $\mu$, with at most twice the loss, whenever $C_I\ne\{0\}$.

The distance is the supremum of $\int f\,d\mu$ over continuous real $f$ of norm $\le1$ in the polar cone, that is, $\int f\,d\nu\le0$ for every $\nu\in C_I$. Indeed a closed ball of strictly smaller radius is weak-star compact in the real measures, and can be strictly separated from the weak-star closed cone by a continuous real function. The polar cone is the uniform closure of ${\rm Re}\, I-C(\mathbb T^2)_+$ by real separation.

Take $f$ as above, $0<h<1/4$, and choose $g\in I$ with $x={\rm Re}\,g\ge f-h\ge-1-h$ on the torus, the lower constant bound then holding on the closed bidisk. For $0<t\le1/4$ put $q=g/(1+tg)\in I$. It has norm at most $1/t$, since $|1+tg|^2-t^2|g|^2=1+2tx>0$. Also

$$
{\rm Re}\,q\ge \frac{x}{1+tx}\ge
           \frac{f-h}{1+t(f-h)}\ge f-h-3t .
$$

 Integrate to get $\int f\,d\mu\le h+3t+b/t$. Let $h\downarrow0$, and for $0<b\le1/16$ take $t=\sqrt b$. For larger $b$ use the zero measure, and at $b=0$ the claim is immediate. This proves [(5.5.1)](#equation-overlap-with-positive-moment-laws-positive-correction-of-approximate-moments). Rescaling a nonzero approximant costs at most its distance again. If the approximant is zero, use the required multiple of any nonzero cone element. For a proper monomial ideal the cone contains product Haar.

<a id="part-overlap-with-positive-moment-laws-monomials-and-a-common-separator"></a>

#### (ii) Monomials and a common separator

Use the notation and hypotheses of [Proposition 39.1.2](localization-and-domination.md#proposition-localized-tests-on-the-high-projections), now with $\|x\|=1$, and put $\mu=|x|^2\sigma$. Fix a positive integer $d$ and let

$$
I=\sum_{i=1}^d z^{r_i}w^{s_i} A,
           \qquad r_i,s_i\ge0,\qquad r_i+s_i\ge1 ,
$$

 with arbitrary moving integer exponents. Put $E^z_0=E^w_0=1$. Define

<a id="equation-overlap-with-positive-moment-laws-monomials-and-a-common-separator"></a>

$$
L=\prod_{i=1}^d(1-E^z_{r_i}E^w_{s_i}),\qquad y=Lx.
\tag{5.5.2}
$$

 In individual Hilbert spaces use the order written. On the limiting null space these projections commute. The needed inputs are [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3), [(36.1.11)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-the-projections-in-physical-space)–[(36.1.14)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail-3) and power transfer [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) and [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent).

There are a measurable set $B$ and $Q\in I$ such that

<a id="equation-overlap-with-positive-moment-laws-monomials-and-a-common-separator-2"></a>

$$
\begin{aligned}
  &\|y-\mathbf1_{B^c}x\|_2=o(1),\qquad
    \|Q-\mathbf1_B\|_{L^2(\mu)}=o(1),\\
  &\sup_{\mathbb T^2}{\rm dist}(Q,[0,1])=o(1),\qquad
    \sup_{\nu\in C_I,\ \|\nu\|\le1}\int |Q|\,d\nu=o(1).
 \end{aligned}
\tag{5.5.3}
$$

 The analytic selector $Q$ itself can be chosen independently of $x,\sigma$ once a common upper bound tending to zero for the adjoint errors has been prescribed.

For $p=z,w$ and $n>0$ take $a=p^n H,\ p^n(1-a)=FG,\ \|H\|_\infty\le1+\eta$ from [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) at ratio two. The cost of $G$ is bounded for each fixed $\eta$. Choose a polynomial $h$ with $h(0)=0$, $h(1)=1$ and with $h$ taking the disk of radius $1+\eta$ to within $\gamma$ of $[0,1]$, taking $\eta$ sufficiently small for each $\gamma$ by [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent). Set $q=h(a)$. Then

$$
q\in p^n A,\quad p^n(1-q)=F G',\quad
                   \|G'\|_\infty\le C_\gamma
$$

 by polynomial division. Write $u=E_n^p x$, $v=x-u$. Both satisfy the adjoint smallness test, as does $p^n u$ by [(36.1.12)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail). Thus

$$
\int(1-q)|u|^2d\sigma=\langle M_F G'u,p^n u\rangle=o(1),
       \qquad \int q|v|^2d\sigma=0.
$$

 In the first formula $M_F G'u$ denotes $F(G'u)$. The second follows from $v\perp p^n\mathcal H$. Use $|j|^2\le{\rm Re}\,j+C\gamma$ for $j=q,1-q$. First hold $\gamma$ fixed, then tend to zero sufficiently slowly, obtaining $q x=u+o(1)$. The argument works on any fixed list of projected vectors by the same estimates. For the independence assertion one uses sequential uniformity of [(36.1.12)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail) on all bounded inputs at sufficiently small adjoint error, successively for the fixed list length. Set $q=1$ when $n=0$.

Consequently

$$
Q=1-\prod_i(1-q^z_{r_i}q^w_{s_i})\in I
$$

 takes values at distance $o(1)$ from $[0,1]$, and $(1-Q)x=y+o(1)$. By [(36.1.11)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-the-projections-in-physical-space) for the finite list, the same products of projections agree on $x$ with products of indicators up to $o(1)$ in norm. This gives the set $B$. Finally for every $\nu\in C_I$, $\int Q\,d\nu=0$ and $|Q|\le{\rm Re}\,Q+o(1)$ uniformly. This proves [(5.5.3)](#equation-overlap-with-positive-moment-laws-monomials-and-a-common-separator-2).

<a id="part-overlap-with-positive-moment-laws-exact-laws-and-overlap"></a>

#### (iii) Exact laws and overlap

For the same sequences there are positive $\nu_0\in C_I$ of mass $\|y\|^2$ with

<a id="equation-overlap-with-positive-moment-laws-exact-laws-and-overlap"></a>

$$
\|\nu_0-|y|^2\sigma\|_{\rm TV}=o(1).
\tag{5.5.4}
$$

 Indeed take in each coordinate a smooth high-frequency multiplier $H_r$ zero on degrees below $r/2$ and one on degrees at least $r$, with uniform norm on $A$. For example subtract from identity a smooth compact low cutoff, or use a de la Vallée Poussin kernel with these bounds and integer rounding. At $r=0$ take the identity. Set $D_i=H^z_{r_i} H^w_{s_i}$. For any $g\in I$ of norm at most one,

$$
g=\sum_i D_i\prod_{j<i}(1-D_j)g
$$

 by testing Fourier coefficients. Each summand has norm at most $C_d$ and is divisible by $m_i=z^{\lceil r_i/2\rceil}w^{\lceil s_i/2\rceil}$ with the same quotient norm. By [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3) the projections for the halved powers are the original ones on the limiting null space. On it $M_{m_i}^*$ vanishes on $y$, since each coordinate adjoint power has the corresponding high initial projection and the powers commute with those projections there. Thus

$$
\sup_{g\in I,\ \|g\|_\infty\le1}
            \left|\int g|y|^2d\sigma\right|
                       \le C_d\sum_i\|M_{m_i}^* y\|=o(1).
$$

 Apply [(5.5.1)](#equation-overlap-with-positive-moment-laws-positive-correction-of-approximate-moments) after dividing the measure by the fixed bound $4^d$ on its mass and scale back. With a single coordinate power one can take $\nu_0=|y|^2\sigma$ directly.

Let $\mu\wedge\nu$ denote the common part, given by the lesser of the densities relative to $\mu+\nu$. Then

<a id="equation-overlap-with-positive-moment-laws-exact-laws-and-overlap-2"></a>

$$
\boxed{\quad
       \sup_{\nu\in C_I,\ \|\nu\|\le1}\|\mu\wedge\nu\|
                             =\|Lx\|^2+o(1).\quad}
\tag{5.5.5}
$$

 For the lower bound use [(5.5.3)](#equation-overlap-with-positive-moment-laws-monomials-and-a-common-separator-2)–[(5.5.4)](#equation-overlap-with-positive-moment-laws-exact-laws-and-overlap) and Cauchy–Schwarz to obtain $\|\nu_0-\mu|_{B^c}\|_{\rm TV}=o(1)$. If its mass exceeds one, rescale it to mass one at cost $o(1)$ by the same bound against the restriction. For any competitor the common mass on $B$ is at most $\int|\mathbf1_B-Q|d\mu+\int|Q|d\nu=o(1)$. On $B^c$ it is at most $\mu(B^c)=\|Lx\|^2+o(1)$. These bounds also give the total variation distance to the positive unit-mass laws in $C_I$, equal to $2(1-\|Lx\|^2)+o(1)$, by adjusting the mass of $\nu_0$ as above or adding product Haar.

This holds uniformly over all moving exponents for each fixed number of generators. The finite product and the smooth splitting both depend on that number. A supremum over cutoffs of the errors in [(5.5.5)](#equation-overlap-with-positive-moment-laws-exact-laws-and-overlap-2) provides no estimate on their sum.

<a id="proposition-a-limit-on-extending-the-overlap-formula-by-individual-cuts"></a>

### Proposition 5.5.2. A limit on extending the overlap formula by individual cuts

This is a comparison example for [(5.5.5)](#equation-overlap-with-positive-moment-laws-exact-laws-and-overlap-2). It satisfies the scalar identities [(18.6.24)](selection-composition-and-retractions.md#equation-scalar-filters-without-a-common-parent-row-what-can-hold-simultaneously) in three coordinates. It has **no common row** as in [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center).

<a id="part-a-limit-on-extending-the-overlap-the-regular-test"></a>

#### (i) The regular test

Take $n\to\infty$, $L=n^{12},\ A=n^{40}$, and

$$
N_j=A^j,\qquad M_j=A^{2n+1-j},\qquad
                p_j=z^{N_j}w^{M_j}\qquad(1\le j\le n).
$$

 Use $f_L,h_L,c_L$ of [(18.6.25)](selection-composition-and-retractions.md#equation-scalar-filters-without-a-common-parent-row-a-regular-density-with-widely-separated), in particular

$$
h_L(u)=\frac{\sum_{l=1}^L(1-l/(L+1))u^l}
                {(\sum_{l=1}^L(1-l/(L+1))^2)^{1/2}}.
$$

 As there take $x=(1+\sum_j f_L(p_j))/ \sqrt{(n+1)^2+nc_L^2}$, and $\mu=|x|^2m_2$. This is a probability, with positive polynomial density and both marginals Haar. Multiplication by $x$ identifies its analytic closure with ordinary product $H^2$, since ${\rm Re}\,x$ is bounded below by a positive constant for each test. Under this identification 1 corresponds to $x$.

The proof of [(18.6.24)](selection-composition-and-retractions.md#equation-scalar-filters-without-a-common-parent-row-what-can-hold-simultaneously) applies unchanged, reordering the terms when necessary. For the $z,w,zw$ models respectively the lists of power exponents and remaining exponents are

$$
(N_j,M_j),\qquad(M_j,N_j),\qquad(N_j,M_j-N_j).
$$

 The first entries in each list increase by $A$ after sorting. The second entries multiplied by $1,\dots,L$ are distinct over the entire list, also in the last case by separation. They give identically unit fiber norm and leave the remaining monomials wandering. These and the monomial form are the only properties of those lists used in [(18.6.25)](selection-composition-and-retractions.md#equation-scalar-filters-without-a-common-parent-row-a-regular-density-with-widely-separated)–[(18.6.28)](selection-composition-and-retractions.md#equation-scalar-filters-without-a-common-parent-row-the-separate-annihilators-2). Thus the separate lifts, conditional annihilation errors, and [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2) all hold in the stated senses, including the Haar $zw$ marginal. The three families of lifts may have different errors.

<a id="part-a-limit-on-extending-the-overlap-an-ideal-with-many-incomparable-generators"></a>

#### (ii) An ideal with many incomparable generators

Fix $0<c\le10^{-6}$. Put $a=\lfloor cL\rfloor\ge1$ for all sufficiently large tests, $r_j=aN_j,\ s_j=aM_j$ and take $I=\sum_j z^{r_j}w^{s_j}A(\mathbb D^2)$. Use [(5.5.2)](#equation-overlap-with-positive-moment-laws-monomials-and-a-common-separator), writing $L_I$ for the product to distinguish it from the polynomial order $L$. All the projections **commute exactly** in this example since the ambient model is product $H^2$. The orthant for index $j$ retains precisely the exponents of $p_j^l$ with $l\ge a$ and no other monomials in $x$. A smaller index has first exponent too small, and a larger one has second exponent too small. Consequently

<a id="equation-a-limit-on-extending-the-overlap-formula-an-ideal-with-many-incomparable-generators"></a>

$$
\max_j\|E_{r_j}^z E_{s_j}^w x\|^2\le1/n,\qquad
       \|L_I x\|^2\longrightarrow 1-(1-c)^3\le3c .
\tag{5.5.6}
$$

 The limit is the ratio of the integrals of $(1-t)^2$ on $[0,c]$ and $[0,1]$. Every individual moving coordinate cutoff selects whole terms up to one term of norm at most $1/\sqrt n$, apart from the small constant. This also makes its physical selection transparent by [(18.6.25)](selection-composition-and-retractions.md#equation-scalar-filters-without-a-common-parent-row-a-regular-density-with-widely-separated) and the next estimate.

However the common mass with positive probabilities annihilating $I$ satisfies

<a id="equation-a-limit-on-extending-the-overlap-formula-an-ideal-with-many-incomparable-generators-2"></a>

$$
\liminf_n\sup_{\nu\in C_I,\ \|\nu\|=1}
         \|\mu\wedge\nu\|\ \ge\ \frac{\sqrt c}{10\pi}>3c .
\tag{5.5.7}
$$

 Indeed

$$
\left\|\mu-\frac1n\sum_j |h_L(p_j)|^2 m_2\right\|_{\rm TV}
                                                 \longrightarrow0.
$$

 The constant term in $x$ is $o(1)$ and its removal with renormalization costs $o(1)$ by Cauchy–Schwarz. Different $p_i,p_j$ are independent Haar variables in pairs, by the nonzero determinant of their integer exponent matrix. Thus the total variation of all cross terms is at most $n\|h_L\|_1^2\le C n(1+\log L)^2/L$ by [(18.6.25)](selection-composition-and-retractions.md#equation-scalar-filters-without-a-common-parent-row-a-regular-density-with-widely-separated) or the elementary pointwise bounds for the sum. This also shows that sums from disjoint index lists have vanishing overlap of squared moduli, uniformly over the choices.

Use

$$
\nu=\frac1n\sum_j
                  \frac1a\left|\sum_{l=0}^{a-1}p_j^l\right|^2 m_2 .
$$

 Every negative exponent pair here lies strictly short of every orthant in at least one coordinate, by the same separation. Hence $\nu\in C_I$. The lesser of two sums of nonnegative numbers is at least the sum of the pairwise minima. It suffices to bound the one-circle common mass. For $u=e^{it}$ the numerator in $h_L$ is

$$
\frac{u}{1-u}\left(1-\frac1{L+1}\sum_{l=0}^L u^l\right).
$$

 When $8/L\le |t|\le1/(\sqrt c L)$, the mean of the geometric sum has modulus at most $\pi/8$. Thus $|h_L|^2\ge1/(4L t^2)\ge cL/4$, and $a^{-1}|\sum_{l<a}u^l|^2\ge4a/\pi^2\ge cL/5$ for large $L$, using $a|t|\le1$. The two intervals together have normalized length at least $1/(2\pi\sqrt c L)$. This proves [(5.5.7)](#equation-a-limit-on-extending-the-overlap-formula-an-ideal-with-many-incomparable-generators-2).

This disproves the proposed unbounded-count version of [(5.5.5)](#equation-overlap-with-positive-moment-laws-exact-laws-and-overlap-2) from the separate filter and projection hypotheses even in a model with exactly commuting projections. It does not disprove it on true singular tests. In fact $x$ in this model cannot be singular for any fixed-gap, fixed-length sequence of parent rows, by the usual product $H^2$ division bound applied to $x$. The example also explains why the sum of errors over the corners cannot be dropped without an additional argument.

<a id="proposition-ideal-separation-on-arbitrary-laws"></a>

### Proposition 5.5.3. Ideal separation on arbitrary laws (conditional)

Assume $S_z(m,\delta)\le1$. No regularity of the laws and no Hilbert space projection assumptions are needed. Use the notation of [Proposition 5.5.1](#proposition-overlap-with-positive-moment-laws). All norms of functions in the algebra $A$ are uniform.

Let $\mu$ be varying probabilities on the torus and $F$ varying admissible rows. Suppose

<a id="equation-ideal-separation-on-arbitrary-laws"></a>

$$
D_F(\mu)=\sup_{\|G\|_\infty\le1}
                    \left|\int FG\,d\mu\right|\longrightarrow0
\tag{5.5.8}
$$

 over analytic columns in $A^m$. Fix a count $d$ and a ratio $c\ge1$. Take $d$ nonzero exponent pairs $(r_i,s_i)\in\mathbb N_0^2$. Define $I_-$ generated by $p_i=z^{r_i}w^{s_i}$ and $I_+$ generated by $z^{\lceil r_i/c\rceil}w^{\lceil s_i/c\rceil}$. Let $I_-\subset I\subset I_+$ be any ideal. Then

<a id="equation-ideal-separation-on-arbitrary-laws-2"></a>

$$
\begin{aligned}
  b_I(\mu)&=\sup_{g\in I,\ \|g\|_\infty\le1}\left|\int g\,d\mu\right|,\\
  \inf_{\nu\in C_I,\ \|\nu\|=1}\|\mu-\nu\|_{\rm TV}
            &= 2b_I(\mu)+o(1),\\
  \sup_{\nu\in C_I,\ \|\nu\|\le1}\|\mu\wedge\nu\|
            &= 1-b_I(\mu)+o(1).
\end{aligned}
\tag{5.5.9}
$$

 All errors are uniform for fixed $m,\delta,d,c$ as [(5.5.8)](#equation-ideal-separation-on-arbitrary-laws) tends to zero. The moment defect, and both distances, can use either bounding ideal with the same answer up to $o(1)$. For example, this includes the ideal of functions vanishing at the origin to total order at least $k$, for arbitrary $k>0$. Use $z^k,w^k$ and $c=2$. In this example membership in the larger ideal follows by taking the finite Taylor polynomial in $z$ through degree $\lceil k/2\rceil-1$ and the remainder. No uniform norm of that sharp cutoff is needed.

<a id="part-ideal-separation-on-arbitrary-laws-proof"></a>

#### (i) Proof

For a coordinate $p=z,w$ and an exponent $r>0$, put $l=\lceil\lceil r/c\rceil/2\rceil$. Apply [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with $n=l,\ D=l+r$, and then use [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) as in [(5.5.3)](#equation-overlap-with-positive-moment-laws-monomials-and-a-common-separator-2). This gives

$$
q_{p,r}\in p^r A,\qquad
 p^l(1-q_{p,r})=FG_{p,r},\qquad
 \|G_{p,r}\|_\infty\le C_{\eta,c},\qquad
 {\rm dist}(q_{p,r},[0,1])\le\eta
$$

 pointwise, using $r/l\le 2c$ and coordinate interchange. Use $q=1$ for exponent zero, with $l=0$ and $G=0$.

Set $Q=1-\prod_i(1-q_{z,r_i}q_{w,s_i})\in I_-$. It has distance $O_d(\eta)$ to $[0,1]$ uniformly. For every $g\in I_+$ of norm at most one, the smooth splitting in [Proposition 5.5.1(iii)](#part-overlap-with-positive-moment-laws-exact-laws-and-overlap) of [(5.5.4)](#equation-overlap-with-positive-moment-laws-exact-laws-and-overlap), with the rounded exponents of $I_+$, and the identity $1-uv=(1-u)+u(1-v)$ give

<a id="equation-ideal-separation-on-arbitrary-laws-proof"></a>

$$
(1-Q)g=FG_g,\qquad
                          \|G_g\|_\infty\le C_{\eta,c,d}.
\tag{5.5.10}
$$

 Indeed each summand in the splitting has the factors $z^{l_z}$ and $w^{l_w}$ required for its own index $i$, and $1-Q$ contains that index's factor $1-q_{z,r_i}q_{w,s_i}$.

Let $\eta\to0$ sufficiently slowly with [(5.5.8)](#equation-ideal-separation-on-arbitrary-laws). Test [(5.5.10)](#equation-ideal-separation-on-arbitrary-laws-proof) with $Q/\max(1,\|Q\|_\infty)$. Then $\int Q(1-Q)\,d\mu=o(1)$, so $\|Q-\mathbf1_B\|_{L^2(\mu)}=o(1)$ for $B=\{{\rm Re}\,Q>1/2\}$. To see this, round $Q$ to the nearest $u\in[0,1]$, and use $\min(u,1-u)^2\le u(1-u)$. Apply [(5.5.10)](#equation-ideal-separation-on-arbitrary-laws-proof) again to all unit $g$ in $I_+$. This gives $b_{I_+}(\mu|_{B^c})=o(1)$, hence by [(5.5.1)](#equation-overlap-with-positive-moment-laws-positive-correction-of-approximate-moments) there exists $\nu_0\in C_{I_+}$ of mass $\mu(B^c)$ at distance $o(1)$ from $\mu|_{B^c}$. Both restrictions to $B,B^c$ still obey [(5.5.8)](#equation-ideal-separation-on-arbitrary-laws), since $Q,1-Q$ are bounded analytic and approximate the indicators in $L^1(\mu)$.

Now $b_I(\mu)=\mu(B)+o(1)$, by testing with normalized $Q$ and using the bound on the other restriction. Also $\int|Q|d\nu=o(1)$ uniformly for every $\nu\in C_{I_-}$ of mass at most one by $|Q|\le{\rm Re}\,Q+O_d(\eta)$. Consequently every common part on $B$ has mass $o(1)$. The lower bound on overlap is given by $\nu_0$, also after adding $\mu(B)$ times product Haar. This proves [(5.5.9)](#equation-ideal-separation-on-arbitrary-laws-2).

<a id="part-ideal-separation-on-arbitrary-laws-scope"></a>

#### (ii) Scope

The same $Q$ works for every such law with a prescribed upper bound on [(5.5.8)](#equation-ideal-separation-on-arbitrary-laws) tending to zero. It gives the same high and low pieces for all intermediate ideals. In the regular Hilbert test of [(5.5.2)](#equation-overlap-with-positive-moment-laws-monomials-and-a-common-separator), the defect is $1-\|Lx\|^2+o(1)$, by comparison of [(5.5.9)](#equation-ideal-separation-on-arbitrary-laws-2) and [(5.5.5)](#equation-overlap-with-positive-moment-laws-exact-laws-and-overlap-2) for $I_-$. These facts do not give control over arbitrarily many incomparable corners or exclude [(5.5.8)](#equation-ideal-separation-on-arbitrary-laws).

<a id="proposition-changing-a-representing-law-by-a-mixed-toeplitz-resolvent"></a>

### Proposition 5.5.4. Changing a representing law by a mixed Toeplitz resolvent

The base case of the norm formula, for an inner symbol and the specific singular law of [§4.1](extremal-probabilities.md#section-one-representing-measure), is [§4.1(xv)](extremal-probabilities.md#subsection-one-representing-measure-a-scalar-inner-function)–[§4.1(xvii)](extremal-probabilities.md#subsection-one-representing-measure-one-extra-term-at-index-zero). Here there is an arbitrary starting law, a second law with bounded density, and an exact norm for the term lost in passing between them. The two laws live on the same torus, even when the original measure is supported on a curve.

Let $\nu\in\mathcal P_z$ annihilate $zA$ on the distinguished boundary, $A=A(\mathbb D^2)$. Its disintegration is $dm(z)d\nu_z(w)$ and the moments $a_j(z)=\int w^j d\nu_z$ are boundary functions of analytic contractions. Put

$$
H(z,v)=1+2\sum_{j\ge1}a_j(z)v^j,\qquad
             \theta=(H-1)/(H+1).
$$

 By the Poisson formula first in $v$ then in $z$, $\Re H>0$. Thus $\theta$ is Schur and divisible by $v$. It is also divisible by $z$ if $\nu$ represents the origin.

Use ordinary product Hardy space $\mathscr H$, with the torus inner product linear in its first entry. Let $Cg=P_{\ge0}^w(\theta(z,\bar w)g)$ and define

<a id="equation-changing-a-representing-law-by-a-mixed"></a>

$$
Q_{a,b}=(I-a C)(I-b C)^{-1},\quad
   Q_b=Q_{1,b},\qquad D_b=C(I-b C)^{-1},\qquad |b|<1 .
\tag{5.5.11}
$$

 Here $|a|<1$ or $a=1$. The compression $C$ is a contraction and lowers polynomial degree in $w$ by at least one. Products of compressed symbols analytic in $z,\bar w$ are exact, since negative $w$ frequencies cannot reenter. Only the inverses with $|b|<1$ in [(5.5.11)](#equation-changing-a-representing-law-by-a-mixed) need to be bounded on $\mathscr H$.

For $|b|<1$ define

$$
d\nu_b=\Re\frac{1+b\theta(z,\bar w)}{1-b\theta(z,\bar w)}\,dm_2 ,
 \qquad \nu_1=\nu,\qquad \nu_0=m_2 .
$$

 The boundary values in the density are taken relative to product Haar $m_2$, not relative to $\nu$. The laws belong to $\mathcal P_z$, or to $\mathcal P_0$ if $\nu$ represents the origin, by expanding the geometric series. For $|b|<1$ the density lies between $M_b^{-1}$ and $M_b$, where $M_b=(1+|b|)/(1-|b|)$. These laws depend on $\nu$.

<a id="part-changing-a-representing-law-by-a-the-identity"></a>

#### (i) The identity

For $|b|\le |a|$, with parameters as in [(5.5.11)](#equation-changing-a-representing-law-by-a-mixed), one has

<a id="equation-changing-a-representing-law-by-a-mixed-the-identity"></a>

$$
\boxed{\displaystyle
 \|g\|_{\nu_b}^2
       =\|Q_{a,b}g\|_{\nu_a}^2+(|a|^2-|b|^2)\|D_b g\|_2^2 .}
\tag{5.5.12}
$$

 The unmarked $2$-norm uses $m_2$. This holds also fiber by fiber for a.e. $z$, for vector inputs, and for $g\in\mathscr H$. The map to the singular law is interpreted by analytic completion. In particular $Q_b 1=1$ and

<a id="equation-changing-a-representing-law-by-a-mixed-the-identity-2"></a>

$$
\|Q_b g\|_\nu^2+\frac{1-|b|^2}{|1-b|^2}
                      \|g-Q_b g\|_2^2=\|g\|_{\nu_b}^2.
\tag{5.5.13}
$$

 The same $Q_b g$ has two interpretations in this statement, as the limits of the images of the same polynomials in the two norms. There is no claim of a general trace for $\mathscr H$.

For the proof, on a finite polynomial in $w$ use

$$
\|(I-a C)x\|_{\nu_a}^2=\|x\|_2^2-|a|^2\|Cx\|_2^2 .
$$

 Indeed the norm of $q$ on the left before substitution is $\Re\langle (I+a C)(I-a C)^{-1}q,q\rangle$. This follows by the $w$-moments, because $1+2\sum_{i\ge1}a^i\theta^i=(1+a\theta)/(1-a\theta)$ inside the disk and only finitely many coefficients enter. This includes $a=1$ for the original measure even when it has no density. Apply the identity twice at $x=(I-b C)^{-1}g$ and subtract. Approximation proves the assertions for general $g$, using the bounds for $\nu_b$. Polynomial outputs with bounded analytic $z$-coefficients belong to the closure of $A$ by approximating the finitely many coefficients in $H^2_z$ and using the Haar marginal. The fiberwise extensions follow either directly on the good fibers or by subsequences. In particular integration against $\nu_z$ of $Q_b g$ gives the integral of $g$ against $(\nu_b)_z$, by polarization with the constant.

These contractions compose exactly: $Q_{a,b}Q_{b,c}=Q_{a,c}$ for decreasing moduli and intermediate modulus below one. Also $D_b Q_{b,c}=D_c$. Thus in a chain from $1$ down to $c$, each squared norm difference for the transported vector has the *same* factor $\|D_cg\|_2^2$, multiplied by the difference of squared moduli. No count of intermediate parameters occurs.

<a id="part-changing-a-representing-law-by-a-the-commutator"></a>

#### (ii) The commutator

For a polynomial row $F$, put

$$
K_{F,z} d
    = P_{\ge0}^w(F(z,w)d(z,w)),\qquad
       d(z,\cdot)\in H^2_{<0}(w)^m ,
$$

 on each fiber. This is the one-variable Hankel map to nonnegative frequencies. All terms here involving $F$ are regular in $w$ in the polynomial case. Then

<a id="equation-changing-a-representing-law-by-a-mixed-the-commutator"></a>

$$
\begin{aligned}
  Q_b(Fg)-F Q_b g
     &= -(1-b) K_{F,z} d_b(g),\\
 d_b(g)&=P_{<0}^w\left(\frac{\theta}{1-b\theta}g\right),
 \qquad
 \|d_b(g)\|_2^2+\|D_b g\|_2^2
     \le (1-|b|^2)^{-1}\|g\|_{\nu_b}^2 .
 \end{aligned}
\tag{5.5.14}
$$

 For the last inequality use $(1-|b|^2)|\theta|^2\le 1-|b\theta|^2$ and orthogonality. The first identity follows by expanding $Q_b=I-(1-b)D_b$, retaining the part that has returned from negative powers. These identities and inequalities are fiberwise. With $Q_{a,b}$ the coefficient in the first line is $b-a$ instead of $b-1$.

For algebra rows, the first line holds with the Hankel product on the right understood by approximation in the uniform row norm and completion in the *output* measure. There is also a direct extension when $K_{F,z}$ on negative polynomials is bounded into $L^2(\nu_z)$, using the continuous expressions $P_{\ge0}(F w^{-j})$ on the monomials. Here is a justification that does not identify an ordinary Hardy boundary limit with its value on a singular measure.

Work at fixed good $z$. First take a polynomial $g$. Then $d=d_b(g)$ is bounded, since only finitely many nonnegative terms have been subtracted from a bounded function. Let $\chi$ be smooth, one on $[-1,1]$ and zero outside $(-2,2)$. Truncate $F$ and $d$ smoothly by factors $\chi(j/N)$ and $\chi(k/N)$ on $w^j$ and $w^{-k}$, respectively, obtaining $F_N,d_N$. One has

<a id="equation-changing-a-representing-law-by-a-mixed-the-commutator-2"></a>

$$
\|K_{F_N,z}d-K_{F,z}d_N\|_\infty\to0 .
\tag{5.5.15}
$$

 Indeed the bilinear multiplier on $j\ge0,\ k>0$ is

$$
\mathbf1_{u\ge v}(\chi(u)-\chi(v)),
                  \qquad u=j/N,\quad v=k/N .
$$

 It has norm at most $C$ on two bounded inputs, uniformly in $N$. To see this, subtract $-L(u)\chi(v)$, where $L$ is smooth, zero for $u\le2$ and one for $u\ge3$. That product has the desired bound by ordinary smooth cutoffs, using identity minus a compact cutoff on $u\ge0$. The remainder on the positive quadrant has compact support. Use the same expression on the plane cut off smoothly in a large fixed box, keeping all values needed on the quadrant. In coordinates $u-v,v$ it is continuous and piecewise smooth, with the sole interface at $u-v=0$. Every fixed tangential derivative is still continuous across this line. Two normal derivatives therefore give a finite measure, also after two tangential derivatives. On a larger period box the Fourier series is absolutely summable by the bound $C(1+|i|)^{-2}(1+|l|)^{-2}$ in the two dual indices. On the support use this series with separate smooth cutoffs of both original coordinates to avoid its other periods. Each exponential gives translations of the inputs, which proves the bound. The calculation for bounded $d$ follows also by Fejér approximation, since for fixed $N$ only finitely many coefficients of $d$ enter. Now approximate $F$ uniformly by a polynomial, for which the difference is identically zero at large $N$. This proves [(5.5.15)](#equation-changing-a-representing-law-by-a-mixed-the-commutator-2).

The left side of [(5.5.14)](#equation-changing-a-representing-law-by-a-mixed-the-commutator) with $F_N$ tends to that with $F$ in $L^2(\nu_z)$ by [(5.5.12)](#equation-changing-a-representing-law-by-a-mixed-the-identity). On the right, [(5.5.15)](#equation-changing-a-representing-law-by-a-mixed-the-commutator-2) and the assumed Hankel bound give convergence to $K_{F,z}d_b(g)$ in that same norm. General $g$ follow by [(5.5.12)](#equation-changing-a-representing-law-by-a-mixed-the-identity), the second line of [(5.5.14)](#equation-changing-a-representing-law-by-a-mixed-the-commutator), and polynomial density on the fiber. If the Hankel bound varies with $z$, these identities are first fiberwise, with integrability of the difference in [(5.5.14)](#equation-changing-a-representing-law-by-a-mixed-the-commutator) following from its left side.

No bounded inverse for $Q_b$ on the original analytic space is asserted. Even uniform liftability of scalar inverse columns at bounded damping is false, as shown in the companion test.

<a id="proposition-rigidity-and-two-dual-problems-for-the-multiplier-test"></a>

### Proposition 5.5.5. Rigidity and two dual problems for the multiplier test

All results here are unconditional. Haar probability on the distinguished boundary is $m_2$. Write $A=A(\mathbb D^2)$. Use a strictly positive continuous weight $q$ of mean one, and $\mathcal L$ from [(15.3.6)](fourier-support-and-analytic-square-functions.md#equation-a-laplace-test-and-its-loss-at-an-analytic-multiplier-test). Real parts of analytic functions are included.

<a id="part-rigidity-and-two-dual-problems-for-two-exact-dualities"></a>

#### (i) Two exact dualities

For the unweighted Hardy projection $P$,

<a id="equation-rigidity-and-two-dual-problems-for-the-two-exact-dualities"></a>

$$
\mathcal L(q)=\min_\lambda\int q^{-1}\,d\lambda,\qquad
   \|P(q\bar b)\|_2^2\le\int |b|^2\,d\lambda\quad (b\in A).
\tag{5.5.16}
$$

 Here $\lambda$ is an arbitrary finite positive boundary measure subject to the displayed inequalities. Equivalently

$$
\left|\int q b f\,dm_2\right|
               \le\|f\|_2\|b\|_{L^2(\lambda)}\quad (b,f\in A).
$$

 The weight $q^2\,dm_2$ is feasible. Any feasible measure gives the upper bound by addition. For the other direction let $L=\mathcal L(q)$. For every finite collection $b_i$ and $t_i\ge0$,

$$
\sum_i t_i\|P(q\bar b_i)\|_2^2
       \le L\left\|q\sum_i t_i|b_i|^2\right\|_\infty .
$$

 Separate the target vector of squared norms from the convex compact hull of the values $(Lq|b_i|^2)_i$ minus the positive orthant if it is outside. The separating coordinates would be nonnegative, contradicting this inequality. Thus there exists a probability $\nu$ with $d\lambda=Lq\,d\nu$ meeting these finitely many requirements. Compactness gives one probability for all of them. The proof works also with another base probability and its analytic projection throughout, for continuous $q$ normalized in that base.

Define the scalar majorant cost

$$
C(q)=\inf\left\{\int |a|^2\,dm_2:
          a,1/a\in A,\quad |a|^2\ge q\right\}.
$$

 It satisfies

<a id="equation-rigidity-and-two-dual-problems-for-the-two-exact-dualities-2"></a>

$$
C(q)^{-1}\le\mathcal L(q),\qquad
  \log C(q)=\max_{\lambda\sim\nu}
       \left(\int\log q\,d\lambda-D(\nu\Vert m_2)\right).
\tag{5.5.17}
$$

 The measures on the right are probabilities with identical analytic moments. The relation $\sim$ here means equality on $A$, with no requirement of absolute continuity. $D(\nu\Vert m_2)$ is $\int v\log v\,dm_2$ for density $v$, and infinity otherwise. For the first inequality take $b=1/a$ and pair the projection with $a$. A uniform bound for $C$ would even give exact Hilbert division for the tested weights. Indeed solve $Fk=a$ by the unweighted theorem in [(15.3.7)](fourier-support-and-analytic-square-functions.md#equation-a-laplace-test-and-its-loss-at-an-analytic-multiplier-test-2) and use $k/a$ in the weighted space.

Here are details of strong duality in [(5.5.17)](#equation-rigidity-and-two-dual-problems-for-the-two-exact-dualities-2). On the real continuous functions write $V$ for the uniform closure of real parts of analytic polynomials. Then

$$
\log C(q)=\inf_{h\in V,\ h\ge\log q}\log\int e^h\,dm_2.
$$

 Uniform approximation with an added constant permits the use of polynomials. Conversely the real logarithm of the modulus of every such $a$ lies in $V$ by radial dilation and the holomorphic logarithm on the open bidisk. Let $J(g)=\log\int e^g\,dm_2$. For probabilities,

$$
\sup_{g\in C_{\mathbb R}}\big(\nu(g)-J(g)\big)
                       =D(\nu\Vert m_2).
$$

 For densities this follows from Jensen and taking the log of the density truncated above and away from zero, followed by bounded continuous approximation in both measures. On the set where $v\ge1$ use monotone convergence for $v\log v$, and where $v<1$ use integrability of its negative part. For singular mass, approximate arbitrarily high positive constants on a compact Haar null set of positive $\nu$-mass by continuous bumps on neighborhoods of arbitrarily small Haar mass. This proves weak duality.

For any $c<\log C(q)$ separate $(0,0,c)$ from the open convex set of triples

$$
(g-h,\ \log q-h+v,\ t),
 \quad h\in V,\quad g,v\in C_{\mathbb R},\quad
       v>0,\quad t>J(g).
$$

 A nonzero functional bounded below on the set and taking a value at most that lower bound at the point has the form $(-\nu,\lambda,\alpha)$, with $\lambda\ge0,\ \alpha\ge0$ and $\lambda\sim\nu$ by varying $h$. Varying constant $g$ gives $\nu(1)=\alpha$. Testing $g$ going to minus infinity along any nonnegative direction gives $\nu\ge0$. Thus $\alpha>0$ and can be normalized to one. Taking the infimum in $g,v,t$ gives $c\le\lambda(\log q)-D(\nu\Vert m_2)$. Compactness and upper semicontinuity yield the maximum.

<a id="part-rigidity-and-two-dual-problems-for-quantitative-obstruction-to-full-recovery"></a>

#### (ii) Quantitative obstruction to full recovery

Let $c_0=\min q$. A Jensen probability $\sigma$ at the origin is used only through $\int\log|b|\,d\sigma\ge\log|b(0)|$ for $b\in A$. Define

$$
J_0(q)=\sup_{\sigma\ {\rm Jensen\ at}\ 0}
           \int\log q\,d\sigma-\int\log q\,dm_2,\quad
     t=\sqrt{(1-\mathcal L(q))/c_0}.
$$

 Then

<a id="equation-rigidity-and-two-dual-problems-for-the-quantitative-obstruction-to-full-recovery"></a>

$$
1-t^2-t\le \exp(t-J_0(q)/2).
\tag{5.5.18}
$$

 In particular

<a id="equation-rigidity-and-two-dual-problems-for-the-quantitative-obstruction-to-full-recovery-2"></a>

$$
\mathcal L(q)=1\ \Longleftrightarrow\
   \log q\in V\ \Longleftrightarrow\ C(q)=1.
\tag{5.5.19}
$$

 For trigonometric polynomial $q>0$, in this case there exists $a,1/a\in A$ with $|a|^2=q$.

To prove [(5.5.18)](#equation-rigidity-and-two-dual-problems-for-the-quantitative-obstruction-to-full-recovery) take any admissible list $b$, set $f=P(q\bar b)$ entrywise, $E=\int\|f\|^2\,dm_2$, and temporarily take $t=\sqrt{(1-E)/c_0}$. Orthogonal projection and $q\|b\|^2\le1$ give

$$
\int(1-q\|b\|^2)\,dm_2\le t^2,\quad
   \int\|f-q\bar b\|^2/q\,dm_2\le t^2.
$$

 Hence

$$
1-t^2-t\le\left|\int b\cdot f\,dm_2\right|
              =|b(0)\cdot f(0)|\le\|b(0)\|\|f(0)\|.
$$

 Use the scalar Jensen inequality along the unit vector of the value at zero for each list, with the zero case automatic. For the first list use $\log\|b\|\le-\tfrac12\log q$ in each Jensen probability. For the second use Haar and

$$
\log\|f\|\le\tfrac12\log q+\|f-q\bar b\|/\sqrt q.
$$

 This yields the stated bound by passage to the supremum. It uses no compactness or fixed bound on the length of the list.

If $\mathcal L=1$, every Jensen probability has log integral at most the Haar log integral. For every pair $j,k>0$ use the disk $(z,w)=(\alpha u^k,\beta u^j)$ with independent unit phases. Its Haar image on the boundary is Jensen. The average over the phases is $m_2$. Continuity now forces the log integral on every such disk to equal the Haar one. The $(j,-k)$ coefficient in the phases is the corresponding mixed coefficient of $\log q$, so it vanishes. The conjugate coefficients vanish too. Rectangular Fejér approximation gives $\log q\in V$, which implies $C=1$ by uniform approximation from above. Apply [(5.5.17)](#equation-rigidity-and-two-dual-problems-for-the-two-exact-dualities-2) to finish [(5.5.19)](#equation-rigidity-and-two-dual-problems-for-the-quantitative-obstruction-to-full-recovery-2). If $\log q$ is smooth its Fourier series is absolutely convergent and one may use the exponential of its analytic part with half constant term.

<a id="part-rigidity-and-two-dual-problems-for-a-strict-loss-for-a-real-part-with-both-moment"></a>

#### (iii) A strict loss for a real part with both moment zeros

For $q=1+\tfrac25\Re(z^3w+z^2w^2)$ we have $c_0=1/5$ and $q=1$ on $w=-z$. The real summand before the factor $2/5$ is symmetric in distribution by simultaneous rotation and has second moment one. Averaging the two signs and using $\log(1-x)\le-x$ gives $J_0(q)\ge2/25$. At $t=1/60$ one has $1-t^2-t>\exp(t-1/25)$, also true below that value. Thus

<a id="equation-rigidity-and-two-dual-problems-for-the-a-strict-loss-for-a-real"></a>

$$
\mathcal L(q)<1-\frac{1}{18000}.
\tag{5.5.20}
$$

 This example belongs even to the real parts with nonconstant analytic terms divisible by $zw$. The test cannot give zero residual for every such weight just by making the list longer. It does not disprove a uniform positive lower bound for $\mathcal L$. Neither a bound on this subclass alone nor its failure resolves the mixed weights in [(25.1.7)](stopped-histories-and-physical-laws.md#equation-entropy-factorization-of-the-unrestricted-weights-worst-error-at-a-fixed-budget) or the unrestricted concentrated laws of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies).

<a id="proposition-reverse-selection-on-a-norming-law"></a>

### Proposition 5.5.6. Reverse selection on a norming law (conditional)

We use the order in [(5.4.31)](#equation-analytic-weights-for-many-radial-bands-ordered-cuts-and-a-bounded-analytic) and [Proposition 37.1.1](matrix-quotients-and-derivative-tests.md#proposition-rectangular-inverses-and-analytic-kernel-selection) in reverse. The extra delay makes the cost of a selected term proportional to the size of its own analytic selector on the law. Divided differences at zero need no uniform bound. This yields an exact failure restriction even for zero sets of positive law.

<a id="part-reverse-selection-on-a-norming-law-a-chain-on-the-actual-parent"></a>

#### (i) A chain on the actual parent

Let $F$ have the fixed gap and upper bound on the whole closed bidisk, and let $M=C_F$. Use an exact norming probability $\sigma$ as in [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects) on the torus, so

<a id="equation-reverse-selection-on-a-norming-law-a-chain-on-the-actual-parent"></a>

$$
M\left|\int FJ\,d\sigma\right|\le\int |J|\,d\sigma
\tag{5.5.21}
$$

 for all analytic algebra columns. We take a chain with

<a id="equation-reverse-selection-on-a-norming-law-a-chain-on-the-actual-parent-2"></a>

$$
\begin{aligned}
   &e_0=1,\quad e_d=0,\quad a_1=0,\quad
       0\le a_i\le a_{i+1},\\
   & z^{a_i}(1-e_i)=F G_i\quad(1\le i\le d),\qquad
       e_i\in z^{a_{i+1}}A \quad(0\le i<d),\\
   & \max_i\|G_i\|_\infty\le K,\qquad\max_i\|e_i\|_\infty\le B .
 \end{aligned}
\tag{5.5.22}
$$

 Uniform $B,K$ are available, with $d$ unrestricted. Indeed take $a_2=1$, then double to a sufficiently large $a_d=N$. At zero use a disk inverse for $F(0,w)$, and for positive $a_i<N$ take $e_i$ from [(5.4.31)](#equation-analytic-weights-for-many-radial-bands-ordered-cuts-and-a-bounded-analytic) with delay multiplier 2. At the last index lift $z^N$ by [(24.1.6)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale) and approximation as in [Proposition 37.1.1(i)](matrix-quotients-and-derivative-tests.md#part-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts). In particular no endpoint equality assumption is needed here.

For any algebra functions $\chi_i\in z^{a_{i+1}}A$ for $0\le i<d$, with $\chi_0=1$, put $\psi_i=1-\chi_i$ and

$$
w_i=\chi_i\prod_{i<j<d}\psi_j,\qquad
      J=\sum_{0\le i<d}\frac{w_i}{z^{a_{i+1}}}G_{i+1}.
$$

 Then $\sum_i w_i=1$, and

<a id="equation-reverse-selection-on-a-norming-law-a-chain-on-the-actual-parent-3"></a>

$$
FJ=1-\sum_i w_i e_{i+1},\qquad
   M\left|1-\sum_i\int w_i e_{i+1}\,d\sigma\right|
                      \le K\int\sum_i |w_i|\,d\sigma .
\tag{5.5.23}
$$

 The norm estimate uses $|z|=1$ on this law. A separate selector can be chosen at every stage of this test.

In particular take $\chi_i=q_i(e_i)$ for polynomials with $q_i(0)=0,\ q_i(1)=1$, including $q_0(t)=t$, and write

$$
U_i(t)=\frac{1-q_i(t)}{1-t},\qquad U_d=1 .
$$

 There is an **exact inverse**

<a id="equation-reverse-selection-on-a-norming-law-a-chain-on-the-actual-parent-4"></a>

$$
\sum_{0\le i<d}\frac{\chi_i}{z^{a_{i+1}}}
             U_{i+1}(e_{i+1})G_{i+1}
                           \prod_{i+1<j<d}\psi_j .
\tag{5.5.24}
$$

 Indeed multiplication by $F$ gives the weights $w_i$, also at the last index by $e_d=0$. If $|U_i(e_i)|\le C_0$ on the law, $C_0\ge1$, fix any $0<c\le1$ and put

$$
E_i=(|\psi_i|+c|\chi_i|-1)_+.
$$

 Then

<a id="equation-reverse-selection-on-a-norming-law-a-chain-on-the-actual-parent-5"></a>

$$
M\le\frac{2 K C_0}{c}
                          \int\prod_{i<d}(1+E_i)\,d\sigma .
\tag{5.5.25}
$$

 To check this pointwise divide $|\chi_i|$, $|\psi_i|$ by $1+E_i$. The resulting nonnegative $x_i,y_i$ satisfy $c x_i\le1-y_i$. For either parity of $i$, drop factors $y_j\le1$ of the opposite parity in the sum $x_i\prod_{j>i+1}y_j$. It telescopes to at most $1/c$. Restore at most the full product of the $1+E_i$'s before using [(5.5.21)](#equation-reverse-selection-on-a-norming-law-a-chain-on-the-actual-parent). This condition involves a product on the actual law and does not replace it by one worst-case factor raised to the chain length.

<a id="part-reverse-selection-on-a-norming-law-selecting-the-last-nonzero-cut"></a>

#### (ii) Selecting the last nonzero cut

We give a different criterion using [(5.5.23)](#equation-reverse-selection-on-a-norming-law-a-chain-on-the-actual-parent-3). In the compact support of $\sigma$ put

$$
S_i=\{e_{i+1}=\cdots=e_d=0\},\qquad
              1\le i<d .
$$

 Suppose for every such $i$ there are polynomials $P_{i,l}$, equal to 1 at zero, uniformly bounded for that fixed $i$ on $e_i(S_i)$, tending pointwise to zero there except at zero. Then

<a id="equation-reverse-selection-on-a-norming-law-selecting-the-last-nonzero-cut"></a>

$$
M\le K .
\tag{5.5.26}
$$

 The same proof works with vector-valued cut inputs $b_i\in (z^{a_{i+1}}A)^{n_i}$ having the same zero sets as $e_i$ on $S_i$, and multivariate polynomials with the analogous properties.

Indeed in [(5.5.23)](#equation-reverse-selection-on-a-norming-law-a-chain-on-the-actual-parent-3) use $\psi_i=P_{i,l}(e_i)$, so $\chi_i$ has the required delay. Pass to the limit at $d-1$ first, with the other polynomials fixed. Dominated convergence gives $w_{d-1}={\bf1}_{e_{d-1}\ne0}$, and multiplies all remaining weights by ${\bf1}_{e_{d-1}=0}$. Continue downwards. At index $i$ it suffices to have domination and the limit on $S_i$ because all later indices have already been treated. The limiting weights are nonnegative and select the last nonzero entry, with $i=0$ if necessary. At such a point $e_{i+1}=0$. Thus the sum of the integrals on the left vanishes and the right side is $K$. Only finitely many limits are taken for the given parent. It even suffices to obtain convergence to the zero-set indicator in first mean on each restricted law, as the earlier factors are fixed and bounded at that stage.

For example it suffices that, for each $i$, after a rotation depending on $i$, the set $e_i(S_i)$ lies in the closed right half-plane. Use powers of $(1+t)^{-1}$ on the rotated set. These have modulus below one away from zero. Approximate each power there and at zero by polynomials, by expanding about a sufficiently large positive real center $T$. Indeed $\sqrt{T^2+B^2}<T+1$; adjust the constant for value one. This argument uses no bound on the derivatives at zero or on the polynomials away from the restricted law.

In the opposite direction, $M>K$ forces at least one restricted law $\mu_i=(e_i)_*({\bf1}_{S_i\cap\{e_i\ne0\}}\sigma)$ for which evaluation at zero satisfies

<a id="equation-reverse-selection-on-a-norming-law-selecting-the-last-nonzero-cut-2"></a>

$$
|P(0)|\le C_i\int |P|\,d\mu_i
                               \quad\text{for every polynomial }P .
\tag{5.5.27}
$$

 Otherwise take normalized polynomials with arbitrarily small respective first means and use [(5.5.26)](#equation-reverse-selection-on-a-norming-law-selecting-the-last-nonzero-cut). Equivalently a complex measure of bounded density with respect to this nonzero-value law represents polynomial evaluation at zero, by scalar Hahn–Banach. Its density bound need not be uniform. If scalar inputs are used, $0$ must belong to the polynomial hull of the support, though mere membership is weaker than [(5.5.27)](#equation-reverse-selection-on-a-norming-law-selecting-the-last-nonzero-cut-2). The restriction can arise already at the last nonconstant cut if that cut has no zeros of positive law. No general exclusion of [(5.5.27)](#equation-reverse-selection-on-a-norming-law-selecting-the-last-nonzero-cut-2) for actual parents is established here.

<a id="proposition-delayed-first-mean-extremizers-and-exponential-concentration"></a>

### Proposition 5.5.7. Delayed first-mean extremizers and exponential concentration (conditional)

We work in the conditional case $S_z\le1$ with failure of uniform inversion. The first part is an exact change of probability without this endpoint hypothesis. The goal is to preclude the existence of norming laws of arbitrarily small relative bound. Here we prove that a critical power in first mean forces mutually separating probabilities for the **same** parent. Absolute smallness on the original probability is insufficient for discard after this change.

<a id="part-delayed-first-mean-extremizers-and-exponential-moving-a-relative-bound"></a>

#### (i) Moving a relative bound

Let $F$ be an algebra row of fixed length $m$, with $\delta\le |F|\le1$ on the closed bidisk. For a torus probability $\mu$, assume

<a id="equation-delayed-first-mean-extremizers-and-exponential-concentration-moving-a-relative-bound"></a>

$$
\left|\int FJ\,d\mu\right|\le h\int |J|\,d\mu
                            \qquad(J\in A^m).
\tag{5.5.28}
$$

 We have this on an exact norming law with $h=C_F^{-1}$ by [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects) ([(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic)–2). For a nonnegative integer $a$, write

$$
\alpha_p^\mu(a)=\sup_{H\in z^a A,\ \|H\|_{L^p(\mu)}\le1}
                                    \left|\int H\,d\mu\right|,
       \qquad 1\le p\le\infty,\qquad \alpha^\mu=\alpha_1^\mu .
$$

 These numbers are nonincreasing in each of $p,a$, equal to one at $a=0$. If $\alpha=\alpha^\mu(a)>0$, take a sequence $H_l\in z^a A$ with $\int|H_l|\,d\mu=1,\ \int H_l\,d\mu\to\alpha$. Pass to a weakly convergent subsequence $|H_l|\mu\to\tau$ on the compact torus. Then

<a id="equation-delayed-first-mean-extremizers-and-exponential-concentration-moving-a-relative-bound-2"></a>

$$
\begin{aligned}
       &\lim_l\int H_l B\,d\mu=\alpha\int B\,d\tau\qquad(B\in A),\\
       &\left|\int FJ\,d\tau\right|\le(h/\alpha)\int |J|\,d\tau,\qquad
         \alpha\,\alpha^\tau(n)\le \alpha^\mu(a+n)
                                    \quad(n\ge0).
 \end{aligned}
\tag{5.5.29}
$$

 For the first identity extend the integration functional on $z^a A$ in $L^1(\mu)$ by Hahn–Banach with density $D$, $|D|\le\alpha$, so $\int DH=\int H$ on this ideal. Writing $\phi_l=H_l/|H_l|$ where nonzero gives

$$
\int |D\phi_l-\alpha|^2 |H_l|\,d\mu
                   \le2\alpha\left(\alpha-\Re\int H_l\,d\mu\right).
$$

 Use $H_l B$ in the density identity. The remaining conclusions follow by [(5.5.28)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-moving-a-relative-bound) applied to $H_l J$, and by testing $H_l B$ at $a+n$ for $B\in z^n A$. There is no claim that $\tau\ll\mu$.

<a id="part-delayed-first-mean-extremizers-and-exponential-an-estimate-uniform-over-the-cuts"></a>

#### (ii) An estimate uniform over the cuts

Fix $0<r_0<r_1<1$ and $0<t<1$. Suppose $r_0\le\alpha\le r_1$. Consider any

<a id="equation-delayed-first-mean-extremizers-and-exponential-concentration-an-estimate-uniform-over-the-cuts"></a>

$$
e\in z^D A,\quad D\ge a,\qquad
        z^a(1-e)=FG,\quad \|G\|_\infty\le K,\qquad
        \operatorname{dist}(e,[0,1])\le\varepsilon
\tag{5.5.30}
$$

 throughout the closed bidisk. For sufficiently small $\varepsilon>0$, with constants depending only on the three fixed numbers, we have

<a id="equation-delayed-first-mean-extremizers-and-exponential-concentration-an-estimate-uniform-over-the-cuts-2"></a>

$$
\boxed{\begin{aligned}
  \mu\{\Re e\ge t\}&\le C\exp(-c/\varepsilon),\\
  \tau\{\Re e\le t\}&\le C(hK+\exp(-c/\varepsilon)),\\
  \alpha_p^\mu(a)&\le C\big(hK+\exp(-c/(p'\varepsilon))\big)
                                           \quad(1<p\le\infty).
 \end{aligned}}
\tag{5.5.31}
$$

 Here $p'$ is the conjugate exponent. For $|H|\mu$ instead of $\tau$, with $\int|H|\,d\mu=1,\ H\in z^a A$, add $C(\alpha-\Re\int H\,d\mu)$ to the second bound.

To see this, take $b\in(0,1)$, a fixed small $\lambda>0$ with $\cos\lambda>r_1$, and write

$$
S(x)=\frac{\exp(\lambda(x-b)/\varepsilon)}
                   {1+\exp(\lambda(x-b)/\varepsilon)},\qquad
  q(x)=\frac{S(x)-S(0)}{S(1)-S(0)} .
$$

 On the prescribed neighborhood the variable in the fraction has argument of modulus at most $\lambda$. Thus $|S|\le1,\ \Re S\ge(\cos\lambda)|S|$. Normalizing changes $S$ by at most $C e^{-c/\varepsilon}$, with constants now also depending on $b$. The divided function $(1-q)/(1-x)$ is bounded by a fixed constant. This follows on $\Re x\ge(1+b)/2$ by integrating the exponentially small derivative up to 1, and elsewhere from the denominator. Consequently $Q=q(e)\in z^D A$ satisfies

<a id="equation-delayed-first-mean-extremizers-and-exponential-concentration-an-estimate-uniform-over-the-cuts-3"></a>

$$
z^a(1-Q)=F\widetilde G,\quad\|\widetilde G\|\le CK,\qquad
  \|Q\|\le1+C e^{-c/\varepsilon},\qquad
  \int|Q|\,d\mu\le C e^{-c/\varepsilon}.
\tag{5.5.32}
$$

 The last estimate uses $\Re\int Q\le r_1\int|Q|$ and the sector bound. With $b=t/2$ this proves the first assertion of [(5.5.31)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-an-estimate-uniform-over-the-cuts-2). For any $H\in z^a A$,

<a id="equation-delayed-first-mean-extremizers-and-exponential-concentration-an-estimate-uniform-over-the-cuts-4"></a>

$$
\left|\int H(1-Q)\,d\mu\right|
                            \le ChK\int|H|\,d\mu .
\tag{5.5.33}
$$

 Indeed $H/z^a$ is analytic and has the same modulus on the torus. Hölder's inequality on $HQ$, with [(5.5.32)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-an-estimate-uniform-over-the-cuts-3), gives the last assertion of [(5.5.31)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-an-estimate-uniform-over-the-cuts-2). For the second use $b=(1+t)/2$, so $Q$ is exponentially small on $\Re e\le t$. In [(5.5.33)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-an-estimate-uniform-over-the-cuts-4) pass to $H_l$ and use [(5.5.29)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-moving-a-relative-bound-2). It gives $\alpha\Re\int Q\,d\tau\ge\alpha-ChK$, as required. For the finite version use $\Re\int HQ\,d\mu\le\alpha\int|HQ|\,d\mu$ directly. These choices of $b$ are separate. The probability $\tau$ is selected once for the whole family of cuts.

<a id="part-delayed-first-mean-extremizers-and-exponential-existence-and-separation-in-the-putative-equality-case"></a>

#### (iii) Existence and separation in the putative equality case

Assume now $S_z\le1$ and take any sequence as in [(5.5.28)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-moving-a-relative-bound) with $h\downarrow0$. This forces failure and hence $S_z=1$. Fix $0<r<1$. Let $a$ be the first power with $\alpha^\mu(a)\le r$. It exists for small $h$ since $z^N$ has a lift with a fixed bound $C$ for sufficiently large $N$ depending on $F$, by [Proposition 37.1.1(i)](matrix-quotients-and-derivative-tests.md#part-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts). Thus $\alpha^\mu(N)\le Ch$. For every fixed $P>0$,

<a id="equation-delayed-first-mean-extremizers-and-exponential-concentration-existence-and-separation-in-the-putative"></a>

$$
\sup_{\substack{0\le b<c\\ \log(1+c/(b+1))\le h^{-P}}}
 \ \sup_{1\le p\le\infty}
       \big(\alpha_p^\mu(b)-\alpha_p^\mu(c)\big)\longrightarrow0.
\tag{5.5.34}
$$

 Use [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) with $n=b,\ D=c,\ 0<\gamma<1/P$ and fixed slack $\xi>0$. For $H\in z^b A$ with $p$-norm at most one, multiply the transfer by $H/z^b$. The lift costs $O_{\xi,\gamma}(h^{1-P\gamma})$ after [(5.5.28)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-moving-a-relative-bound) and the delayed term has $p$-norm at most $1+\xi$. Let $h$ tend to zero, then $\xi$ tend to zero. In particular $\alpha^\mu(a)\to r$, by using $b=a-1$.

Choose any $D\ge a$ with $\log(1+D/(a+1))\le h^{-P}$. There are cuts [(5.5.30)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-an-estimate-uniform-over-the-cuts) with $\varepsilon=o(1),\ h K=o(1)$. Apply [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) at $a,a+D$ with the same fixed $\gamma$, and compose the residual $z^D H$ with the polynomial fixing 0 and 1 in [Proposition 3.5.7(i)](finite-budgets-and-relaxed-moments.md#part-binary-division-with-a-nearly-real-budget-and-conclusion), for each fixed tolerance in turn. The divided difference at 1 costs a fixed finite factor at each tolerance. A slow diagonal choice gives the assertion uniformly over these integers. For bounded ratios one may instead use [(3.5.60)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-short-intervals-from) at $a,a+D$. In particular [(5.5.31)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-an-estimate-uniform-over-the-cuts-2) implies

<a id="equation-delayed-first-mean-extremizers-and-exponential-concentration-existence-and-separation-in-the-putative-2"></a>

$$
\alpha_p^\mu(a)\to0\quad\text{for every fixed }p>1,
       \qquad  \alpha^\tau(D)\longrightarrow1 .
\tag{5.5.35}
$$

 For the latter use $Q$ in [(5.5.32)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-an-estimate-uniform-over-the-cuts-3) and [(5.5.33)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-an-estimate-uniform-over-the-cuts-4) with [(5.5.29)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-moving-a-relative-bound-2). Thus the first power $a_p$ at which $\alpha_p^\mu\le r$, for fixed $p>1$, obeys

$$
\log(1+a/(a_p+1))>h^{-P}
$$

 eventually for every fixed $P$, using [(5.5.34)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-existence-and-separation-in-the-putative) and $\alpha_p^\mu(a_p)\to r$. For a near-maximizer at $a$ of first norm one, the finite version of [(5.5.31)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-an-estimate-uniform-over-the-cuts-2) forces all but $o(1)$ of its first mass onto a set of $\mu$-probability tending to zero. By Hölder, its $p$-norm diverges for every fixed $p>1$. The conclusion for $\tau$ is stronger than weak convergence on a single fixed test, since all cuts for the given row are allowed.

<a id="part-delayed-first-mean-extremizers-and-exponential-checks-and-remaining-issue"></a>

#### (iv) Checks and remaining issue

The $L^1$ denominator cannot be replaced by the uniform norm in the Hahn–Banach argument. We used the exact norm in [(5.5.29)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-moving-a-relative-bound-2), not an interpolation between bounds with different error terms. The smallness at $a$ for $p>1$ is compatible with [(5.5.34)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-existence-and-separation-in-the-putative) because the earlier powers may be arbitrarily far away. Nor does the first inequality of [(5.5.31)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-an-estimate-uniform-over-the-cuts-2) imply the same bound on $\tau$. A direct check on the sector step is to put $e$ on the small disk of radius $\varepsilon$ about zero and use its uniform circle law. All positive moments vanish there. A uniform sector estimate without the small additive term for a nonzero analytic $q$ with $q(0)=0$ is impossible on that disk.

The remaining question is whether a transfer can be chosen or combined across powers so as to prevent this concentration on actual parents. In particular, [(5.5.29)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-moving-a-relative-bound-2) permits iteration at a multiplicative loss $1/r$ per probability. One possibility is to retain all past constraints on the new probability and determine how many separated stages survive at a fixed relative bound.

<a id="proposition-norming-a-moving-inner-target-and-recovering-its-cost"></a>

### Proposition 5.5.8. Norming a moving inner target and recovering its cost (conditional)

This uses the actual parent on the whole bidisk. We obtain a positive-measure test for the uniform lifting costs of a family of inner targets. It is asymptotically isometric at the non-strict endpoint. We then compare all the norming laws at strictly different relative costs without recursively changing the relative bound.

<a id="part-norming-a-moving-inner-target-and-exact-facts-before-imposing-an-endpoint"></a>

#### (i) Exact facts before imposing an endpoint

Let $F\in A^{1\times m}$ with fixed $m,\delta$, $\delta\le|F|\le1$ on the closed bidisk, and for $T\in A$ put

$$
L(T)=\inf_{FJ=T}\|J\|_\infty,\quad M=L(1),\qquad
   d(\mu)=\sup_{\int |J|d\mu\le1}\left|\int FJ\,d\mu\right|.
$$

 Use algebra columns throughout and torus probabilities. Individual inversion gives finite costs. In particular $M^{-1}\le d(\mu)\le1$. For any $B\in A$ unimodular on the distinguished torus, let

$$
\alpha_p^\mu(B)=
        \sup_{H\in BA,\ \|H\|_{L^p(\mu)}\le1}
                         \left|\int H\,d\mu\right|,\qquad
     P_p(B)=\sup_\mu \alpha_p^\mu(B)/d(\mu).
$$

 For powers we use the same convention as [Proposition 5.5.7](#proposition-delayed-first-mean-extremizers-and-exponential-concentration). By multiplying a lift of $B$ by $H/B$, whose modulus equals $|H|$ on the torus,

<a id="equation-norming-a-moving-inner-target-and-recovering-exact-facts-before-imposing-an-endpoint"></a>

$$
P_\infty(B)\le P_p(B)\le P_1(B)\le L(B).
\tag{5.5.36}
$$

 For every such $B$ there is a probability $\mu_B$ such that

<a id="equation-norming-a-moving-inner-target-and-recovering-exact-facts-before-imposing-an-endpoint-2"></a>

$$
L(B)\left|\int U\,d\mu_B\right|
              \le\int |J|\,d\mu_B\qquad\text{if }FJ=BU .
\tag{5.5.37}
$$

 In particular $d(\mu_B)\le1/L(B)$, by taking $J=BY,\ U=FY$.

Here is a proof retaining the divisibility on the right. In the space of continuous columns on the torus take a norm-one functional annihilating the kernel of $F$ in algebra columns and equal to $L(B)$ on lifts of $B$. This is Hahn–Banach on the span of that kernel and one lift, then extension. Write it as $\int v^*J\,d\mu_B$, with $\mu_B$ its variation probability and $|v|=1$ almost everywhere. For lifts $J_l$ of $B$ with norms going down to $L(B)>0$,

$$
\int |J_l-L(B)v|^2\,d\mu_B
                           \le\|J_l\|_\infty^2-L(B)^2\to0 .
$$

 For $FJ=BU$, subtract $UJ_l$ from $J$ before taking the limit. This proves [(5.5.37)](#equation-norming-a-moving-inner-target-and-recovering-exact-facts-before-imposing-an-endpoint-2). It does not assert integration against $\bar B\mu_B$ for a target without the factor $B$.

Suppose we have

$$
B(1-e)=FG,\quad e\in BA,\quad
                   \|G\|_\infty\le K,\qquad \|e\|_\infty\le S,
                   \qquad S>0.
$$

 Then [(5.5.37)](#equation-norming-a-moving-inner-target-and-recovering-exact-facts-before-imposing-an-endpoint-2) and [(5.5.36)](#equation-norming-a-moving-inner-target-and-recovering-exact-facts-before-imposing-an-endpoint) give

<a id="equation-norming-a-moving-inner-target-and-recovering-exact-facts-before-imposing-an-endpoint-3"></a>

$$
\left|\int (1-e)Y\,d\mu_B\right|
                  \le\frac{K}{L(B)}\int |Y|\,d\mu_B,\quad Y\in A,
         \qquad
       \boxed{\quad\frac{L(B)-K}{S}\le P_\infty(B)\le L(B).\quad}
\tag{5.5.38}
$$

 Use $e/S$ as the uniform test, and $1/d(\mu_B)\ge L(B)$. The first estimate also holds on $\mu_C$ with $L(C)$ in the denominator whenever $B$ divides $C$ with inner quotient. Simply multiply the lift by $C/B$.

<a id="part-norming-a-moving-inner-target-and-families-and-constants"></a>

#### (ii) Families and constants

Write $s_*=\max(1,S_z)$. Take

$$
B=\prod_{i=1}^d B_i,\qquad B_i=\phi_i(x_i)^{n_i},\quad
       x_i\in\{z,w\},\quad n_i\ge1
$$

 for fixed $d$. All exponents and disk automorphisms are arbitrary and repetitions are allowed. For every $\xi>0$ there are cuts for [(5.5.38)](#equation-norming-a-moving-inner-target-and-recovering-exact-facts-before-imposing-an-endpoint-3) with $S=(s_*+\xi)^d$ and a finite uniform $K=K(m,\delta,d,\xi)$. Indeed use [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) at $n_i,2n_i$ after the indicated change of variable to obtain $B_i(1-e_i)=FG_i,\ e_i\in B_i A,\ \|e_i\|\le s_*+\xi$ with bounded cost. If $S_z<1$, individual targets have a uniform lift by uniform inversion. Otherwise take $e=\prod e_i$ and telescope $1-e$, multiplying $G_i$ by $B/B_i$ and the preceding $e_j$'s in the term for $i$. Multiplication by a constant phase does not affect the result. One may also use [(5.5.38)](#equation-norming-a-moving-inner-target-and-recovering-exact-facts-before-imposing-an-endpoint-3) directly for classes admitting the transfers in [Lemma 8.7.3](delayed-division-and-powers.md#lemma-exact-delays-for-blaschke-products-of-moving-powers), with their stated constants. In particular this calculation does not assert degree-free doubling for every finite Blaschke product.

At $S_z\le1$ it follows, uniformly for this fixed number of factors, that

<a id="equation-norming-a-moving-inner-target-and-recovering-families-and-constants"></a>

$$
L(B)\to\infty\quad\Longrightarrow\quad
       \frac{P_p(B)}{L(B)}\to1,\quad
       L(B)d(\mu_B)\to1,\quad
       \alpha_p^{\mu_B}(B)\to1.
\tag{5.5.39}
$$

 This holds simultaneously for all $1\le p\le\infty$, even with the uniform test normalized on the **whole closed bidisk** instead of on the law. For the middle statement use $d(\mu_B)\ge\alpha_\infty^{\mu_B}(B)/L(B)$ from [(5.5.36)](#equation-norming-a-moving-inner-target-and-recovering-exact-facts-before-imposing-an-endpoint). First keep $\xi$ fixed, then decrease it. For $B=1$ all three identities are exact by ([(5.5.36)](#equation-norming-a-moving-inner-target-and-recovering-exact-facts-before-imposing-an-endpoint)–2).

<a id="part-norming-a-moving-inner-target-and-reading-all-distinct-scales-on-a-single-parent"></a>

#### (iii) Reading all distinct scales on a single parent

Suppose $S_z=1,\ M\to\infty$. Fix an integer $k\ge1$ and numbers $1=t_0>t_1>\cdots>t_k>0$. There are powers $B_j=z^{a_j}$ with $a_0=0,\ L(B_j)/M\to t_j$, and

<a id="equation-norming-a-moving-inner-target-and-recovering-reading-all-distinct-scales-on-a"></a>

$$
\frac{\log(1+a_j/(1+a_{j-1}))}{M^P}\longrightarrow\infty
                      \qquad(P>0,\ 1\le j\le k).
\tag{5.5.40}
$$

 Indeed $L(z^a)$ is nonincreasing, eventually bounded by a fixed constant by [Proposition 37.1.1(i)](matrix-quotients-and-derivative-tests.md#part-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts). As in [(5.5.34)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-existence-and-separation-in-the-putative), for $0\le b<c$ with $\log(1+c/(b+1))\le M^P$,

$$
L(z^b)\le(1+\xi)L(z^c)+C_{\xi,\gamma}M^{P\gamma}
                        \qquad(0<\gamma<1/P)
$$

 by lifting the last coefficient in [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results). Thus the drop after division by $M$ is uniformly $o(1)$ there. Take the first crossing for each $t_j$. Using a larger $P$ gives the divergence stated in [(5.5.40)](#equation-norming-a-moving-inner-target-and-recovering-reading-all-distinct-scales-on-a).

For each $j\ge1$ take $e_j$ in [(5.5.38)](#equation-norming-a-moving-inner-target-and-recovering-exact-facts-before-imposing-an-endpoint-3) for $B_j$ with $\operatorname{dist}(e_j,[0,1])\le\varepsilon=o(1)$ and $K=o(M)$, uniformly over the finite set. This is [(3.5.60)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-short-intervals-from) at $a_j,2a_j$ by a slow diagonal choice. Put $e_0=1$, $\mu_i=\mu_{B_i}$. Then

<a id="equation-norming-a-moving-inner-target-and-recovering-reading-all-distinct-scales-on-a-2"></a>

$$
\int |e_j-{\bf1}_{j\le i}|\,d\mu_i\longrightarrow0
                                           \qquad(0\le i,j\le k).
\tag{5.5.41}
$$

 For $j\le i$ this follows from [(5.5.38)](#equation-norming-a-moving-inner-target-and-recovering-exact-facts-before-imposing-an-endpoint-3) by divisibility, the interval constraint and $L(B_i)\gtrsim M$. For $j>i$,

$$
\alpha_1^{\mu_i}(B_j)\le d(\mu_i)L(B_j)
                             \le L(B_j)/L(B_i)\to t_j/t_i<1 .
$$

 The first line of [(5.5.31)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-an-estimate-uniform-over-the-cuts-2) uses only the upper bound $r_1<1$ in [Proposition 5.5.7(ii)](#part-delayed-first-mean-extremizers-and-exponential-an-estimate-uniform-over-the-cuts). It therefore applies also when this first-mean norm tends to zero. At every fixed $u>0$ below 1, $\mu_i\{\Re e_j\ge u\}\le C_u\exp(-c_u/\varepsilon)$. The interval bound gives [(5.5.41)](#equation-norming-a-moving-inner-target-and-recovering-reading-all-distinct-scales-on-a-2). More generally the same two implications hold for products from [Proposition 5.5.8(ii)](#part-norming-a-moving-inner-target-and-families-and-constants) with cuts tending uniformly to the interval, on the large side under divisibility, and on the small side under a strict cost ratio. For the latter implication the proof of [(5.5.32)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-an-estimate-uniform-over-the-cuts-3) needs only $q(e_j)\in B_j A$.

These are norming laws of different targets, with a common relative bound $1/\min_i L(B_i)$ for the unshifted row. There is no multiplication of losses along the list. A test against a *specific* $\mu_i$ in [(5.5.37)](#equation-norming-a-moving-inner-target-and-recovering-exact-facts-before-imposing-an-endpoint-2) on the small side without the required divisibility would not be justified. Here is a check showing that such an extension actually fails. Take $a=1/4,\ b=\sqrt{15}/4,\ c=1/2,\ F=(a,bz)$, $B=(z-c)/(1-cz)$, with product Haar. On the torus the two columns $(a,b\bar z)^T,\,(-bz,a)^T$ are orthonormal. Take

$$
J=B(a,b\bar z)^T+(bc/a)\bar z\,(-bz,a)^T .
$$

 The pole in its second entry cancels, so $J$ is analytic. It lifts $B$ with constant norm $\sqrt{1+(bc/a)^2}=\sqrt{19}/2$. Its scalar product against every analytic kernel column $(-bz,a)^T V$ integrates to zero by the factor $z$. Thus Haar gives a norming law as in [Proposition 5.5.8(i)](#part-norming-a-moving-inner-target-and-exact-facts-before-imposing-an-endpoint). The target $T=z$ has lift $(az,b)^T$ of norm one, yet $L(B)|\int\bar B T|=3\sqrt{19}/8>1$. In particular the division by $B$ in [(5.5.37)](#equation-norming-a-moving-inner-target-and-recovering-exact-facts-before-imposing-an-endpoint-2) must produce an analytic function.

The estimates do not yet force a drop of fixed relative size at two comparable powers. A related question concerns the joint lift cost on the linear span of these detecting cuts and of products for the two axes.

<a id="proposition-a-maximum-formula-for-cuts-on-the-original-parent"></a>

### Proposition 5.5.9. A maximum formula for cuts on the original parent (conditional)

Under $S_z\le1$ and failure of uniform inversion, we compute the normalized exact lifting norm on the cells of finitely many nearly real cuts. The family can use both axes. Even a cell with ties in the costs of the positive factors has a positive test that recovers its own cost to leading order. We give a dimension-free inequality specifying a remaining error for growing lists.

<a id="part-a-maximum-formula-for-cuts-on-norms-and-the-finite-formula"></a>

#### (i) Norms and the finite formula

Use the fixed class of [Proposition 5.5.8](#proposition-norming-a-moving-inner-target-and-recovering-its-cost) and a sequence $M=L(1)\to\infty$. Extend $L$ to algebra columns $U$ of arbitrary length by using one analytic $m$-column per component, and the supremum Hilbert–Schmidt norm of the resulting array. Then $L(U)\le M\|U\|$ by multiplication by an inverse. Also $L(HU)\le\|H\|L(U)$ for an algebra matrix $H$ acting on the list of components, using its supremum operator norm. For a scalar $H$, $L(HU)\le L(H)\|U\|$ as well.

Take any fixed finite list $e_1,\ldots,e_d$ with

<a id="equation-a-maximum-formula-for-cuts-on-the-norms-and-the-finite-formula"></a>

$$
\max_i \operatorname{dist}(e_i,[0,1])=o(1),
                 \qquad \max_i L(e_i(1-e_i))=o(M)
\tag{5.5.42}
$$

 where the first bound is uniform on the closed bidisk. For subsets $I\subset\{1,\ldots,d\}$, write

$$
p_I=\prod_{i\in I}e_i\prod_{i\notin I}(1-e_i).
$$

 Then $\sum_I p_I=1,\ \sum_I |p_I|\le1+o(1)$, and $L(p_Ip_J)=o(M)$ for $I\ne J$ by a differing factor. Hence $L(p_I(1-p_I))=o(M)$. For uniformly bounded algebra columns $U_I$ of common arbitrary moving length,

<a id="equation-a-maximum-formula-for-cuts-on-the-norms-and-the-finite-formula-2"></a>

$$
\boxed{\quad L\Big(\sum_I p_I U_I\Big)
                          =\max_I L(p_I U_I)+o(M).\quad}
\tag{5.5.43}
$$

 For the lower bound multiply the sum by $p_J$, use the cross estimates and $\|p_J\|\le1+o(1)$. For the upper bound lift $p_I U_I$ separately within unit slack. Multiply each lift again by $p_I$ and add. The pointwise absolute sum gives the maximum bound up to $o(M)$. The error targets $p_I(1-p_I) U_I$ have total cost $o(M)$. No sum over the output dimension occurs.

For constants $u_I$ in the varying Hilbert space, $L(p_I u_I)=|u_I|L(p_I)$ by a constant unit functional in the reverse direction. The formula also applies to evaluating any fixed scalar polynomial at the cuts by reducing to its values on the Boolean vertices. Indeed $e_i^n-e_i$ has a bounded multiple of $e_i(1-e_i)$ as a factor for fixed $n\ge1$. The assertion extends to fixed continuous functions of the real vertices implemented by any fixed polynomial interpolation. A choice of degree increasing with the parent requires its own estimate.

<a id="part-a-maximum-formula-for-cuts-on-which-weights-can-be-computed-from-inner-targets"></a>

#### (ii) Which weights can be computed from inner targets?

Take a fixed number of moving inner $B_i$ with

<a id="equation-a-maximum-formula-for-cuts-on-the-which-weights-can-be-computed-from"></a>

$$
e_i\in B_i A,\qquad
                    L(B_i(1-e_i))=o(M)
\tag{5.5.44}
$$

 and the interval condition in [(5.5.42)](#equation-a-maximum-formula-for-cuts-on-the-norms-and-the-finite-formula). These imply its second condition since $\|e_i/B_i\|=\|e_i\|$. [Proposition 5.5.8(ii)](#part-norming-a-moving-inner-target-and-families-and-constants) provides such data for products of any fixed number of powers of disk automorphisms. Use there the nearly real form from [Proposition 3.5.7](finite-budgets-and-relaxed-moments.md#proposition-binary-division-with-a-nearly-real-slice-budget) on each factor. Multiplying a bounded number of such cuts preserves convergence to the interval.

Put $B_D=\prod_{i\in D}B_i,\ E_D=\prod_{i\in D}e_i$, with empty products one. We have

<a id="equation-a-maximum-formula-for-cuts-on-the-which-weights-can-be-computed-from-2"></a>

$$
L(B_D)=L(E_D)+o(M)
                     =\max_{I\supset D} L(p_I)+o(M).
\tag{5.5.45}
$$

 First $L(E_D)\le(1+o(1))L(B_D)$ by actual divisibility. Next $L(B_D(1-E_D))=o(M)$ by telescoping against [(5.5.44)](#equation-a-maximum-formula-for-cuts-on-the-which-weights-can-be-computed-from), and $L(B_D E_D)\le L(E_D)$. Finally use $E_D=\sum_{I\supset D}p_I$. Consequently, if the costs of every immediate strict enlargement of $D$ are separated below $L(B_D)$ by a fixed positive fraction of $M$, then $L(p_D)=L(B_D)+o(M)$. For ties [(5.5.45)](#equation-a-maximum-formula-for-cuts-on-the-which-weights-can-be-computed-from-2) alone does not determine $L(p_D)$.

For the ordered list in [Proposition 5.5.8(iii)](#part-norming-a-moving-inner-target-and-reading-all-distinct-scales-on-a-single-parent), put $e_0=1,\ e_{k+1}=0$. Only initial segments have possibly nonnegligible cell cost. Indeed $e_j(1-e_i)$ for $j>i$ has lift of cost $o(M)$ by divisibility by $B_i$ of $e_j$. The cell for the initial segment of length $i$ equals $e_i-e_{i+1}$ up to a scalar of cost $o(M)$, by expanding in cells. For the principal union $e_i$ the cost is $L(B_i)+o(M)$, which follows by the same argument as [(5.5.45)](#equation-a-maximum-formula-for-cuts-on-the-which-weights-can-be-computed-from-2) on the singleton. Since successive limits $t_i$ are strictly decreasing, the maximum on the tail starting at $i$ must come from this initial segment. For arbitrary bounded numerical vectors $u_i$ we obtain

<a id="equation-a-maximum-formula-for-cuts-on-the-which-weights-can-be-computed-from-3"></a>

$$
\frac1M L\Big(\sum_{i=0}^k(e_i-e_{i+1})u_i\Big)
                      =\max_{0\le i\le k} t_i |u_i|+o(1).
\tag{5.5.46}
$$

 In particular these differences can each require a fixed positive fraction of the original cost despite all the small ordered cross terms. This uses the original units of $F$.

<a id="part-a-maximum-formula-for-cuts-on-positive-tests-for-cells-and-the-aggregate-error"></a>

#### (iii) Positive tests for cells, and the aggregate error

For any nonzero scalar $p$ (not necessarily inner), the proof of [(5.5.37)](#equation-norming-a-moving-inner-target-and-recovering-exact-facts-before-imposing-an-endpoint-2) gives a probability $\mu_p$ for which

$$
L(p)\left|\int U\,d\mu_p\right|\le\int|J|\,d\mu_p
                 \quad(FJ=pU),\qquad
                        d(\mu_p)\le\|p\|/L(p).
$$

 For $p=p_I,\ L(p_I)\ge c M$ with $c>0$ fixed, this gives

<a id="equation-a-maximum-formula-for-cuts-on-the-positive-tests-for-cells-and-the"></a>

$$
\int|1-p_I|\,d\mu_p=o(1),\qquad
 \int|p_J|\,d\mu_p=o(1)\ (J\ne I),\qquad
              d(\mu_p)L(p_I)\longrightarrow 1 .
\tag{5.5.47}
$$

 Indeed take $U=1-p$, using the small defect cost. The bound on $\sum|p_J|$ gives both absolute conclusions, using $\int|1-p|^2\le 1+\|p\|^2-2\Re\int p$. Then $d(\mu_p)L(p)\ge|\int p|$ by testing lifts. This supplies another proof of the lower bound in [(5.5.43)](#equation-a-maximum-formula-for-cuts-on-the-norms-and-the-finite-formula-2) for constant vectors, by applying an appropriate constant unit functional before integration. It also separates the cells in variation, with no hypothesis about strict comparisons of inner costs.

For a finite partition $p_i\in A,\ \sum_i p_i=1$ of any length, numerical or analytic vector coefficients $U_i$, let

$$
A_0=\sup\sum_i|p_i|,\qquad
      E=\sum_i L(p_i(1-p_i)),\quad
      D=\max_i\sum_{j\ne i}L(p_i p_j),\quad R=\max_i\|U_i\|.
$$

 Writing $T=\sum_i p_i U_i$, the two elementary inequalities behind the proof give

<a id="equation-a-maximum-formula-for-cuts-on-the-positive-tests-for-cells-and-the-2"></a>

$$
L(T)\le A_0\max_i L(p_i U_i)+R E,\qquad
       \max_i L(p_i U_i)\le A_0 L(T)+2 R D .
\tag{5.5.48}
$$

 For the second use $p_i T-p_i U_i=\sum_{j\ne i}p_i p_j(U_j-U_i)$. In the first $RE$ may be replaced by $L(\sum_i p_i(1-p_i)U_i)$. In particular for a partition with individually cheap lifts of norm at most $K$,

$$
M\le A_0 K+L\Big(1-\sum_i p_i^2\Big).
$$

 For the reverse selectors $p_i=w_i$ of [(5.5.23)](#equation-reverse-selection-on-a-norming-law-a-chain-on-the-actual-parent-3) with $\psi_{i+1}=1-q_{i+1}(e_{i+1})$, the factor $1-e_{i+1}$ is paid for by $G_{i+1}$. Individual budgets need bounds on the other factors as well. The finite formula cannot simply be applied to every member of an arbitrarily long chain and then passed to the limit. Neither $A_0$ nor the aggregate defect is controlled that way. One possibility is to bound the aggregate using the shared parent or localize one expensive cell via a radial dilation with bounded loss.

<a id="proposition-a-positive-dual-and-the-maximum-law-for-delayed-division"></a>

### Proposition 5.5.10. A positive dual and the maximum law for delayed division (conditional)

We compute the leading combination rule at the non-strict endpoint, keeping a **fixed bound on the residual**. The parent and both ends of every interval are arbitrary. A split point may depend on the parent. This is an asymptotic at large actual cost. It is not an iteration with zero loss at every finite step.

<a id="part-a-positive-dual-and-the-maximum-a-positive-norming-law-at-a-fixed-residual-budget"></a>

#### (i) A positive norming law at a fixed residual budget

Fix $m,\delta$, with $\delta\le |F|\le1$ on the whole closed bidisk. For integers $0\le a<b$ let

$$
D_{a,b}(B)=\inf\{\|J\|_\infty:\ z^a=FJ+z^b U,\quad
                      \|U\|_\infty\le B\}\quad(0<B<\infty).
$$

 All data are in the algebra. Also allow $b=\infty$ by dropping $U$ altogether, giving $D_{a,\infty}=L(z^a)$ of [Proposition 5.5.8](#proposition-norming-a-moving-inner-target-and-recovering-its-cost). Write $N_{a,b}$ for the infimum where $U$ is unrestricted when $b$ is finite. These numbers are finite by individual inversion and $\ge1$ by the coefficient of degree $a$ in the first coordinate. They decrease under passing to a subinterval. Multiply through by a power to advance the left end, and absorb an extra power into the residual to retract the right end.

Put $D=D_{a,b}(B)$. There is a torus probability $\mu$ with

<a id="equation-a-positive-dual-and-the-maximum-law-a-positive-norming-law-at-a"></a>

$$
\boxed{\quad\left|\int H\,d\mu\right|
 \le\int\max\{|J|/D,|U|/B\}\,d\mu
                     \quad\text{whenever }z^a H=FJ+z^b U.\quad}
\tag{5.5.49}
$$

 Conversely [(5.5.49)](#equation-a-positive-dual-and-the-maximum-law-a-positive-norming-law-at-a) gives the corresponding lower bound with allowance for strict slack in the residual, as explained below. For $b=\infty$ omit the second terms in the equality and maximum. There is also a law as in [(5.5.49)](#equation-a-positive-dual-and-the-maximum-law-a-positive-norming-law-at-a) for $D=N_{a,b}$ with $|U|/B$ replaced by zero.

For the proof at finite $B,b$, consider the continuous pairs $(J,U)$ with norm $\sup\max(|J|/D,|U|/B)$. The infimum of this norm for the prescribed solution with $H=1$ is one. Indeed a smaller value contradicts the definition of $D$, and the defining sequence gives the other inequality. As in [Proposition 5.5.8(i)](#part-norming-a-moving-inner-target-and-exact-facts-before-imposing-an-endpoint) take a norm-one linear functional equal to one on these solutions and annihilating the space of analytic pairs with zero output. Write it as integration against a dual unit field with variation probability $\mu$, so on a pair its integrand $f$ is bounded by the pointwise maximum above. For a minimizing sequence of pairs with $H=1$, the integrands $f_l$ satisfy

$$
\int |f_l-1|^2\,d\mu\le \|f_l\|_\infty^2-1\to0.
$$

 Subtract such a pair multiplied by $H$ from the given pair. This proves [(5.5.49)](#equation-a-positive-dual-and-the-maximum-law-a-positive-norming-law-at-a). For the unrestricted residual use just the norm of $J$, annihilating the algebra columns with output in $z^b A$. The same argument gives the assertion. In particular for finite $b$, the latter law annihilates $z^{b-a}A$ exactly. For $a=0$ this yields

<a id="equation-a-positive-dual-and-the-maximum-law-a-positive-norming-law-at-a-2"></a>

$$
N_{0,b}=\max_{\mu\perp z^b A} 1/d(\mu),\qquad
       d(\mu)=\sup_{\int |Y|d\mu\le1}\left|\int FY\,d\mu\right|.
\tag{5.5.50}
$$

 The upper test $1/d(\mu)\le N_{0,b}$ follows by integrating any jet solution on such a probability. At fixed positive $B$, if [(5.5.49)](#equation-a-positive-dual-and-the-maximum-law-a-positive-norming-law-at-a) holds at some proposed $D>0$, a solution with $\|J\|<D,\ \|U\|\le B$ can be mixed in a sufficiently small positive proportion with an exact lift of $z^a$ with zero residual, making both inequalities strict. This proves the converse. We have not used any assumption about attainment of the column infimum.

Two useful immediate consequences for the law in [(5.5.49)](#equation-a-positive-dual-and-the-maximum-law-a-positive-norming-law-at-a) are

<a id="equation-a-positive-dual-and-the-maximum-law-a-positive-norming-law-at-a-3"></a>

$$
d(\mu)\le 1/D,\qquad
               \alpha_1^\mu(b-a)\le 1/B
\tag{5.5.51}
$$

 with the second only at finite $b$. Here $\alpha_p^\mu(n)$ denotes the supremum of $|\int H\,d\mu|$ over $H\in z^n A$ with $\|H\|_{p,\mu}\le1$. Use $J=z^aY,\ U=0$ for the first estimate and $J=0$ for the second. In the unrestricted case read $1/B=0$. In all cases one can use $U=0$ to get the full shifted relative test of [(5.5.37)](#equation-norming-a-moving-inner-target-and-recovering-exact-facts-before-imposing-an-endpoint-2), with $D$ in place of the inner lift cost.

<a id="part-a-positive-dual-and-the-maximum-independence-of-the-fixed-bound-above-one"></a>

#### (ii) Independence of the fixed bound above one

Assume $S_z\le1$. A direct consequence of [Proposition 5.5.7(ii)](#part-delayed-first-mean-extremizers-and-exponential-an-estimate-uniform-over-the-cuts) is the following implication, uniform in the integer $n\ge1$. For every fixed $r<1$,

<a id="equation-a-positive-dual-and-the-maximum-law-independence-of-the-fixed-bound-above"></a>

$$
d(\mu)\to0,\quad\alpha_1^\mu(n)\le r
             \quad\Longrightarrow\quad \alpha_\infty^\mu(n)\to0 .
\tag{5.5.52}
$$

 Indeed [(3.5.60)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-short-intervals-from) at $n,2n$ has a fixed budget at each interval tolerance. In ([(5.5.32)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-an-estimate-uniform-over-the-cuts-3)–6) use merely the upper bound on $\alpha_1$, let $d(\mu)\to0$ first, then reduce the tolerance. Neither a lower bound on $\alpha_1$ nor an extremizer is required.

For fixed $1<B_0<B_1<\infty$, uniformly over all intervals,

<a id="equation-a-positive-dual-and-the-maximum-law-independence-of-the-fixed-bound-above-2"></a>

$$
\boxed{\quad
          D_{a,b}(B_0)\to\infty
              \quad\Longrightarrow\quad
              D_{a,b}(B_1)/D_{a,b}(B_0)\to1 .\quad}
\tag{5.5.53}
$$

 Take the law at $B_0$. If the right end is finite, ([(5.5.51)](#equation-a-positive-dual-and-the-maximum-law-a-positive-norming-law-at-a-3)–4) give $\alpha_\infty^\mu(b-a)=o(1)$. Any solution at $B_1$ gives $FJ=z^a(1-z^{b-a}U)$. Applying [(5.5.49)](#equation-a-positive-dual-and-the-maximum-law-a-positive-norming-law-at-a) with **zero** second input gives

$$
\|J\|/D_{a,b}(B_0)\ge
                 \left|1-\int z^{b-a}U\,d\mu\right|\ge 1-o(1).
$$

 Together with monotonicity this proves [(5.5.53)](#equation-a-positive-dual-and-the-maximum-law-independence-of-the-fixed-bound-above-2). No assertion at $B_0=1$ or at $B_1=\infty$ is involved.

<a id="part-a-positive-dual-and-the-maximum-the-interval-maximum"></a>

#### (iii) The interval maximum

For every fixed $1<B<\infty$, if $S_z\le1$ then, along **any** sequence with $a<c<b\le\infty$ and $D=D_{a,b}(B)\to\infty$,

<a id="equation-a-positive-dual-and-the-maximum-law-the-interval-maximum"></a>

$$
\boxed{\quad D=(1+o(1))
          \max\{D_{a,c}(B),D_{c,b}(B)\}.\quad}
\tag{5.5.54}
$$

 Both child costs are at most $D$ before taking limits.

Let $\mu$ be as in [(5.5.49)](#equation-a-positive-dual-and-the-maximum-law-a-positive-norming-law-at-a) and pass to a subsequence where $\alpha=\alpha_1^\mu(c-a)$ has a limit. If it is below one, use [(5.5.52)](#equation-a-positive-dual-and-the-maximum-law-independence-of-the-fixed-bound-above) with $n=c-a$ and apply the zero second input test exactly as in [Proposition 5.5.10(ii)](#part-a-positive-dual-and-the-maximum-independence-of-the-fixed-bound-above-one) to a solution at the **left** child. We get $D_{a,c}(B)\ge(1-o(1))D$.

Otherwise $\alpha\to1$. Fix $1<B'<B$. For any $z^c=FJ+z^b U,\ \|U\|\le B'$ and $H\in z^{c-a} A$, multiply both inputs by $H/z^{c-a}$. Their output is $z^a H$. Crucially, the new inputs have their pointwise norms multiplied by $|H|$ on the torus. Thus

<a id="equation-a-positive-dual-and-the-maximum-law-the-interval-maximum-2"></a>

$$
\alpha\le\max\left\{ D_{c,b}(B')/D,\ B'/B\right\}.
\tag{5.5.55}
$$

 When $b=\infty$ drop the second term. It follows that $D_{c,b}(B')\ge(1-o(1))D$, so [(5.5.53)](#equation-a-positive-dual-and-the-maximum-law-independence-of-the-fixed-bound-above-2) applies on the right child and proves [(5.5.54)](#equation-a-positive-dual-and-the-maximum-law-the-interval-maximum). The subsequence argument proves uniformity. Using $B'=B$ directly would give no useful estimate from [(5.5.55)](#equation-a-positive-dual-and-the-maximum-law-the-interval-maximum-2).

Here is a second check on the large-$\alpha$ branch. Take a probability $\tau$ from first-mean extremizers as in [(5.5.29)](#equation-delayed-first-mean-extremizers-and-exponential-concentration-moving-a-relative-bound-2), now at $c-a$ on $\mu$. For any $z^c V=FJ+z^b U$, multiply by $H_l/z^{c-a}$ and use [(5.5.49)](#equation-a-positive-dual-and-the-maximum-law-a-positive-norming-law-at-a). Then

<a id="equation-a-positive-dual-and-the-maximum-law-the-interval-maximum-3"></a>

$$
\alpha\left|\int V\,d\tau\right|
             \le\int\max\{|J|/D,|U|/B\}\,d\tau .
\tag{5.5.56}
$$

 All tests on the right are continuous at a fixed parent. The new law gives the same lower bound at $(\alpha D,\alpha B)$ for the right child by the converse in [Proposition 5.5.10(i)](#part-a-positive-dual-and-the-maximum-a-positive-norming-law-at-a-fixed-residual-budget). For $\alpha B>1$ bounded away from one, [(5.5.52)](#equation-a-positive-dual-and-the-maximum-law-independence-of-the-fixed-bound-above) on this law also allows the right residual bound to be increased to any fixed constant, with only $o(D)$ loss. With a free second input this calculation instead gives $N_{c,b}\ge\alpha N_{a,b}$ and exact annihilation of $z^{b-c}A$.

<a id="part-a-positive-dual-and-the-maximum-scope-and-tests"></a>

#### (iv) Scope and tests

For $b=\infty,\ a=0$, the same theorem applies to the original inverse cost $M$. At every $c$ with $L(z^c)\le(1-\eta)M$, for $\eta>0$ fixed and $M\to\infty$, one must have $D_{0,c}(B)=(1+o(1))M$ at every fixed $B>1$. In particular this conclusion uses no loss depending on a chosen short-interval lift. Conversely if $D_{0,c}(B)\le(1-\eta)M$, the cost of $z^c$ is asymptotic to $M$.

The proof uses only ratios in a single coordinate for [(5.5.52)](#equation-a-positive-dual-and-the-maximum-law-independence-of-the-fixed-bound-above). More generally a chain of inner targets $A_0,A_1,A_2$ works when successive ratios are algebra inner and [(5.5.52)](#equation-a-positive-dual-and-the-maximum-law-independence-of-the-fixed-bound-above) holds for each ratio used, including $A_2/A_0$. Replace the powers and the two divisions by these actual factors. In particular use [Proposition 5.5.8(ii)](#part-norming-a-moving-inner-target-and-families-and-constants) for fixed products of moving powers of automorphisms in either axis. No cancellation of a delay from an arbitrary column is required.

At any fixed number of subintervals [(5.5.54)](#equation-a-positive-dual-and-the-maximum-law-the-interval-maximum) gives the full maximum asymptotically, by induction. This does not suffice to bound the cost on arbitrary intervals. For example the abstract increasing interval function $1+\log(1+\log(1+\ell))$ of length $\ell$ is unbounded and satisfies the same asymptotic maximum rule, even though it stays bounded on length-one intervals. This example tests only the inference from the rule. One possibility is to control the residual budget at **unrestricted** jet optima. Another is to examine whether the mixed integral of [Proposition 5.4.1](#proposition-an-equivalent-mixed-test-on-interior-circles-with-uniform-angular) sees the full cost of an adaptively selected interval.

<a id="proposition-a-hidden-high-power-breaks-the-free-jet-maximum-under"></a>

### Proposition 5.5.11. A hidden high power breaks the free jet maximum under failure (conditional)

This test needs **no** hypothesis on $S_z$. It keeps the length of a putative failing row and decreases the prescribed gap by an arbitrarily small fixed amount. It gives a conditional obstruction on actual parents and an equivalence. It does not produce a failing row unconditionally.

<a id="part-a-hidden-high-power-breaks-the-the-statement"></a>

#### (i) The statement

Use the notation of [Proposition 5.5.10](#proposition-a-positive-dual-and-the-maximum-law-for-delayed-division) on the bidisk algebra:

$$
N_{a,b}(F)=\inf_{z^a=FJ+z^b U}\|J\|_\infty,\qquad
 N_{a,\infty}(F)=\inf_{z^a=FJ}\|J\|_\infty,\qquad M(F)=N_{0,\infty}(F).
$$

 The second input is free in the first infimum. Suppose uniform inversion fails for length $m$ and whole closed bidisk gap $\delta$. For every $0<\delta'<\delta$ there are $c_*>0$, $K<\infty$, and a sequence of rows $P$ of the **same length** with $\delta'\le |P|\le1$ on the whole closed bidisk, and integers $0<c<b$, such that

<a id="equation-a-hidden-high-power-breaks-the-free-the-statement"></a>

$$
\boxed{\quad N_{0,b}(P)\to\infty,\quad
     N_{0,b}(P)\ge(1+c_*)N_{0,c}(P),\qquad
     N_{c,\infty}(P)\le K .\quad}
\tag{5.5.57}
$$

 We can take $b=\infty$ or all $b$ finite. There can be arbitrarily many orders of magnitude of freedom in $c$ for each individual row. Consequently an asymptotic maximum rule for free jets at every gap for this length, even just for splits with uniformly bounded right cost, is equivalent to uniform inversion at every gap for this length. In the direction from inversion the assertion about diverging costs is vacuous.

<a id="part-a-hidden-high-power-breaks-the-two-coefficients-with-a-single-weight"></a>

#### (ii) Two coefficients with a single weight

Fix an individual parent $F$ at gap $\delta$. Take $M=M(F)$ and the norming law $\sigma$ of [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects) ([(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic)–2) with normalized column $g$ in the analytic second norm closure, $|g|=1$ almost everywhere. In particular for every algebra inverse $J_0$,

<a id="equation-a-hidden-high-power-breaks-the-free-two-coefficients-with-a-single-weight"></a>

$$
\int |J_0|^2d\sigma=M^2+\int|J_0-Mg|^2d\sigma.
\tag{5.5.58}
$$

 This is orthogonality to the analytic kernel. Select $j$ with $\int|g_j|^2d\sigma\ge1/m$, and put $A=\eta e_j^T$ for $0<\eta<\delta$. Write $Q_N=F+z^N A$, and assume for now $\sup_{N\ {\rm large}} M(Q_N)<\infty$ for this fixed parent, as ensured below. Then

<a id="equation-a-hidden-high-power-breaks-the-free-two-coefficients-with-a-single-weight-2"></a>

$$
\liminf_{N\to\infty}M(Q_N)
  \ \ge\ \inf_{FJ_0=1}\ \sup_{\mathbb T^2}
                 \sqrt{|J_0|^2+|A J_0|^2}
  \ \ge\ M\sqrt{1+\frac{\eta^2}{m(1+\eta^2)}} .
\tag{5.5.59}
$$

 For the last inequality, integrate the square and use [(5.5.58)](#equation-a-hidden-high-power-breaks-the-free-two-coefficients-with-a-single-weight) and $|u-v|^2+\eta^2|u|^2\ge\eta^2 |v|^2/(1+\eta^2)$ on coordinate $j$.

For the first inequality let $Q_N J=1$ with near-minimum norm, and write $E$ for averaging the rotation $(z,w)\mapsto(e^{i\theta}z,w)$ with nonnegative Fejér kernel of degree $D<N$, mass one. Denote the rotated functions by a subscript $\theta$. Set

$$
L=E J_\theta,\qquad H=E e^{-iN\theta}J_\theta.
$$

 At each $(z,w)$ the two scalar functions $1,e^{iN\theta}$ are orthonormal for the **same** weight. Hence $|L|^2+|H|^2\le\|J\|_\infty^2$. With $\omega_D=E\|F_\theta-F\|_\infty\to0$, the rotated equation gives

<a id="equation-a-hidden-high-power-breaks-the-free-two-coefficients-with-a-single-weight-3"></a>

$$
\|F L-1\|\le\omega_D\|J\|,\qquad
       \|F H+z^N A L\|\le\omega_D\|J\|.
\tag{5.5.60}
$$

 Indeed the first equation has no high term since $E e^{iN\theta}J_\theta=0$ by analyticity. The second uses $E e^{-iN\theta}=0$. On the torus $|A L|\le |H|+\omega_D\|J\|$ since $|F|\le1$. Correct $L$ to $J_0=L+U(1-FL)$ with a fixed algebra inverse $U$ of $F$. All changes in the two-component norm are $o(1)$ as $D\to\infty,\ D<N$, with the parent held fixed. This proves [(5.5.59)](#equation-a-hidden-high-power-breaks-the-free-two-coefficients-with-a-single-weight-2). No multiplication of the high Fourier coefficient by a negative power in the algebra is needed.

<a id="part-a-hidden-high-power-breaks-the-bounded-right-cost-and-the-order-of-choices"></a>

#### (iii) Bounded right cost and the order of choices

By [(24.1.6)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale) and [Proposition 37.1.1(i)](matrix-quotients-and-derivative-tests.md#part-rectangular-inverses-and-analytic-kernel-selection-a-chain-with-bounded-lifts) there are $c_0=c_0(F)\ge1$ and $T$ with $FT=z^{c_0}$ and $\|T\|\le K_0(m,\delta)$. Alternatively choose a continuous family of disk algebra inverses at each boundary $z$ by local division and a partition of unity, approximate in that coordinate by Laurent polynomials, then shift to positive frequencies and correct with a fixed inverse as in [(5.5.60)](#equation-a-hidden-high-power-breaks-the-free-two-coefficients-with-a-single-weight-3).

Take $\eta>0$ fixed so small that $\eta K_0<1/2$ and $(\delta-\eta)/(1+\eta)\ge\delta'$. For $N\ge c_0$,

$$
Q_N \frac{T}{1+z^{N-c_0}AT}=z^{c_0}.
$$

 The column has norm at most $2K_0$, and multiplication by a power pays every larger delay. Correcting an inverse of $F$ using this column times $z^{N-c_0}A$ times that inverse gives $M(Q_N)\le(1+2K_0\eta)M$, as required above. For **every** $c_0\le c\le N$ an inverse of $F$ is already a free jet for $Q_N$, so $N_{0,c}(Q_N)\le M$.

Now start with a sequence $M\to\infty$. For each row take the coordinate in [Proposition 5.5.11(ii)](#part-a-hidden-high-power-breaks-the-two-coefficients-with-a-single-weight), then $N$ as large as desired relative to $c_0$, sufficiently large for [(5.5.59)](#equation-a-hidden-high-power-breaks-the-free-two-coefficients-with-a-single-weight-2) with half the strict gain. Put $P=Q_N/(1+\eta)$. The closed bidisk bounds hold and all costs multiply by $1+\eta$. This proves [(5.5.57)](#equation-a-hidden-high-power-breaks-the-free-the-statement) with infinite right end. For a fixed $P$, $N_{0,b}(P)\uparrow M(P)$: bounded near-optimal columns have a normal-family limit, since $\|U\|\le1+\|J\|$ on the torus makes the residual vanish locally uniformly. The limit inverts $P$. Dilate the column and divide by the resulting pairing, which tends uniformly to one by continuity of $P$. This proves the assertion with finite $b$ by reducing the gain once more and taking $b$ last.

<a id="part-a-hidden-high-power-breaks-the-what-the-test-rules-out"></a>

#### (iv) What the test rules out

At $S_z(m,\delta')\le1$, [(5.5.54)](#equation-a-positive-dual-and-the-maximum-law-the-interval-maximum) would force $D_{0,c}(P;B)\sim M(P)$ for every fixed residual budget $B>1$ on this construction, simultaneously over the indicated range of $c$. Thus replacing that cost by $N_{0,c}$ with relative error $o(1)$, even after any preassigned finite enlargement of the cut before choosing $N$, would settle the uniform problem under that endpoint assumption. The two tests in [(5.5.60)](#equation-a-hidden-high-power-breaks-the-free-two-coefficients-with-a-single-weight-3) explain the discrepancy. An input that costs nothing in a free jet can require a second Fourier block in an actual inverse.

One possibility is to identify the whole limiting optimization with one extra fast circle, including the restriction on its zeroth coefficient, and to test iteration of this gain while keeping both whole bidisk bounds. Repeating a fixed perturbation with the crude triangle bounds on the parent does not keep a fixed gap.

---

[Previous · Extremal probabilities](extremal-probabilities.md) | [Next · Structured data and the singular reduction](structured-data-and-the-singular-reduction.md)
