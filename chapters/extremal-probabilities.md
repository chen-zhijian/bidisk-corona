# Chapter 4. Extremal probabilities

[The bidisk corona problem](../README.md) · Volume I. Uniform inversion and extremal laws

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/extremal-laws.html#chapter-extremal-probabilities) · [PDF](../books/extremal-laws.pdf#page=181) · [LaTeX](../books/extremal-laws.tex) · [Bibliography](../references.md)

Several different probabilities can encode an inverse norm. A law depending on $F$ can give equality in a dual problem, while a single law independent of $F$ can detect a family of costs through substitutions or varying targets. In each construction it matters which object varies. A universal testing space need not give a uniform bound on solutions in that space.

We examine the extent to which extremality survives reweighting. The variation of an entropy minimizer, exact identities on a norming probability and the behavior of an optimal column at the boundary furnish different kinds of information. Passing from control of the analytic moments of a law to control of the whole law requires a separate argument.

- [§4.1 One representing measure](#section-one-representing-measure)
- [§4.2 A single weighted model](#section-a-single-weighted-model)
- [§4.3 The limits of signed process laws](#section-the-limits-of-signed-process-laws)
- [§4.4 Analytic averages and first moments](#section-analytic-averages-and-first-moments)
- [§4.5 Changing the weight and truncating a minimum column](#section-changing-the-weight-and-truncating-a-minimum-column)
- [§4.6 The boundary vector and the exact law](#section-the-boundary-vector-and-the-exact-law)
- [§4.7 Relative norming laws and product tests](#section-relative-norming-laws-and-product-tests)

<a id="section-one-representing-measure"></a>

## 4.1. One representing measure

A singular probability representing the origin supports a single sequence of weakly null test vectors. The cost of solving against these vectors recovers the inverse norm simultaneously for all rows in [Theorem 4.1.1](#theorem-one-representing-measure). The vectors are differences of polynomials in the two coordinates.

Use normalized Haar measure $m_2$ on ${\mathbb T^2}$. For any finite row $F$ of bounded holomorphic functions on ${\mathbb D^2}$, let

$$
{\mathfrak M}(F)=\inf\{{\left\|G\right\|_{\infty}}: FG=1,\ G\text{ holomorphic}\},
$$

 using Euclidean norms, with the empty infimum equal to infinity. For a probability $\mu$ on ${\mathbb T^2}$ put ${\mathcal H_\mu}=\overline{{\mathbb C}[z,w]}^{L^2(\mu)}$.

<a id="theorem-one-representing-measure"></a>

#### Theorem 4.1.1.

 There is one probability $\mu$ representing the origin, singular to $m_2$, and a weakly null sequence of unit vectors $e_j$ in ${\mathcal H_\mu}$, each a normalized difference $b_j(z)-b_j(w)$ of one-variable polynomials, such that

<a id="equation-one-representing-measure"></a>

$$
\boxed{\displaystyle
     {\mathfrak M}(F)=\limsup_{j\to\infty}
              \inf_{M_FY=e_j}{\left\|Y\right\|_{\mu}}
              =\frac1{\gamma(M_F^*)}
              =\frac1{{\gamma_{\rm ess}}(M_F^*)} .}
\tag{4.1.1}
$$

 This holds simultaneously for all row lengths and all $F$, including infinite costs. Here $M_F$ is the multiplication operator on the space, defined below for general bounded holomorphic entries. The two minimum moduli are defined in [§4.1(i)](#subsection-one-representing-measure-what-must-be-estimated).

The measure can be chosen with both coordinate marginals Haar and, for any prescribed positive nondecreasing $\omega(n)\to\infty$,

<a id="equation-one-representing-measure-2"></a>

$$
|{\widehat{\mu}}(k,l)|\le \frac{\omega(n)}n,\qquad
       n=\max(|k|,|l|)>0,\qquad
    {\widehat{\mu}}(k,l)=0\ \text{if also } kl\ge0 .
\tag{4.1.2}
$$

 [§4.1(xvii)](#subsection-one-representing-measure-one-extra-term-at-index-zero) gives a model for these tests using one inner function and a backward shift. A uniform lower bound in [(4.1.1)](#equation-one-representing-measure) for corona data remains unproved.

<a id="subsection-one-representing-measure-what-must-be-estimated"></a>

### (i) What must be estimated

For a bounded operator $T$ on an infinite-dimensional Hilbert space, possibly with a different target, put

$$
\gamma(T)=\inf_{{\left\|x\right\|}=1}{\left\|Tx\right\|},\qquad
 {\gamma_{\rm ess}}(T)=\sup_{\dim E<\infty}
               \inf_{x\perp E,\ {\left\|x\right\|}=1}{\left\|Tx\right\|}.
$$

 Use $1/0=\infty$. On a singular measure an arbitrary $H^\infty$ symbol need not have specified boundary values. For our measure the multiplier of $f$ is the weak operator limit of multiplication by $f(rz,rw)$ as $r\uparrow1$. It is determined by its action on Taylor coefficients. The map is a unital homomorphism with ${\left\|M_F\right\|}\le{\left\|F\right\|_{\infty}}$, also for matrix symbols. [§4.1(x)](#subsection-one-representing-measure-taylor-coefficients-and-multipliers) proves these facts.

If $FG=1$ has a bounded solution, $M_G$ is a right inverse for $M_F$. This gives the upper bounds by ${\mathfrak M}(F)$ for the three costs on the right of [(4.1.1)](#equation-one-representing-measure), by application to $e_j$ and by taking adjoints.

**A stronger lower bound.** We prove that whenever $Y_j\in\mathcal H_\mu^m$ satisfy

$$
{\left\|M_F Y_j-e_j\right\|_{\mu}}\longrightarrow0 ,
$$

 one has

<a id="equation-one-representing-measure-what-must-be-estimated"></a>

$$
{\mathfrak M}(F)\le\limsup_j{\left\|Y_j\right\|_{\mu}}.
\tag{4.1.3}
$$

 In particular small errors in the right sides are allowed. To use [(4.1.3)](#equation-one-representing-measure-what-must-be-estimated) for the essential minimum modulus, suppose $0<c<{\gamma_{\rm ess}}(M_F^*)$. Choose finite-dimensional $E$ on whose orthogonal complement $M_F^*$ is bounded below by $c$. Then $P_{E^\perp}M_F$ maps onto $E^\perp$ with right inverse norm at most $1/c$. Solving the projected equations gives ${\left\|Y_j\right\|_{\mu}}\le1/c$. These particular solutions can be taken weakly null by using one fixed linear right inverse. The errors belong to $E$ and tend weakly to zero, hence in norm. This proves [(4.1.1)](#equation-one-representing-measure) from [(4.1.3)](#equation-one-representing-measure-what-must-be-estimated).

<a id="subsection-one-representing-measure-one-positive-weight-at-a-time"></a>

### (ii) One positive weight at a time

For $W>0$ continuous on ${\mathbb T^2}$, put

$$
C(F,W)=\inf\left\{\left(\frac{\int W|G|^2{\,d} m_2}{\int W{\,d} m_2}
                         \right)^{1/2}:
                G\in({H^2({\mathbb D^2})})^m,\ FG=1\right\}.
$$

 Then

<a id="equation-one-representing-measure-one-positive-weight-at-a-time"></a>

$$
{\mathfrak M}(F)=\sup_W C(F,W).
\tag{4.1.4}
$$

 Here and below only polynomial density, compactness and positivity are needed for this passage.

Indeed the upper bound by ${\mathfrak M}(F)$ follows by using a bounded solution. Conversely, take $L$ strictly larger than the supremum, when finite, and normalize the weights to have integral one. For every finite list there is one solution satisfying all the bounds with constant $L$. Otherwise separate the convex upward set of attainable squared norm vectors from the open box with coordinates less than $L^2$. The separating coefficients must be nonnegative, and we may normalize their sum to one. The corresponding convex combination of the weights contradicts the definition of $L$.

Include the constant one in every list. The solution sets are weakly closed in the weakly compact Hardy ball of radius $L$. A common solution follows from the finite intersection property. Testing every positive continuous weight gives $|G|\le L$ almost everywhere, and then on the bidisk by Poisson extension. $\square$

**A list fixed without $F$.** Use a sequence $W_j$ of strictly positive real trigonometric polynomials of integral one, repeating each member of a countable dense set infinitely often. This suffices in [(4.1.4)](#equation-one-representing-measure-one-positive-weight-at-a-time) by uniform relative approximation. We will prove [(4.1.3)](#equation-one-representing-measure-what-must-be-estimated) by using each constant subsequence $W_j=W$ in turn.

The main calculation is first given for a single stage. It explains the two powers in the target and why their difference has small norm.

<a id="subsection-one-representing-measure-forcing-two-weak-limits-to-agree"></a>

### (iii) Forcing two weak limits to agree

Fix a positive trigonometric polynomial $W$ of integral one and $0<\epsilon<1/{\left\|W\right\|_{\infty}}$. Put $r=1-\epsilon W$, $t=z^N\bar w^N$, and

<a id="equation-one-representing-measure-forcing-two-weak-limits-to-agree"></a>

$$
D_N=\frac{1-r^2}{|1-rt|^2}
          =1+\sum_{k\ge1} r^k(t^k+\bar t^k),\qquad
                   Q_N=z^N-w^N.
\tag{4.1.5}
$$

 If $N$ exceeds the degrees of $W$, measured absolutely in each variable, every nonconstant summand has strictly opposite signs of the two Fourier indices. Thus $D_N{\,d} m_2$ is a probability representing zero.

For analytic $Y\in{H^2({\mathbb D^2})}$ or a column of such functions and any fixed trigonometric polynomial test $X$ of the corresponding size, for all sufficiently large $N$,

<a id="equation-one-representing-measure-forcing-two-weak-limits-to-agree-2"></a>

$$
\begin{aligned}
  \langle Y,(z^N\pm w^N)X\rangle_{D_N}
     &=\langle \bar z^N Y\pm\bar w^N Y,(1\pm r)X\rangle_2 ,\\
     \left\|(z^N\pm w^N)X\right\|_{D_N}^2
     &=2\int (1\pm r)|X|^2{\,d} m_2 .
\end{aligned}
\tag{4.1.6}
$$

 Inner products are linear in the first argument. Indeed in $D_N\bar z^N$ only $\bar z^N$ and $r\bar w^N$ can pair with $Y\overline X$. All other terms have at least one strictly positive index beyond the test degree, by [(4.1.5)](#equation-one-representing-measure-forcing-two-weak-limits-to-agree). Interchange $z,w$ for the second summand. For the norm use $|z^N\pm w^N|^2=2\pm(t+\bar t)$ and the same gaps.

In particular $\left\|Q_N\right\|_{D_N}^2=2\epsilon$ and $D_N\ge\epsilon W/2$. The statements are uniform as $\epsilon\downarrow0$, with the required size of $N$ depending only on the degrees of $X,W$.

<a id="subsection-one-representing-measure-the-exact-cost-on-a-sequence-of-measures"></a>

### (iv) The exact cost on a sequence of measures

Let $\epsilon=\epsilon_N\downarrow0$ in [(4.1.5)](#equation-one-representing-measure-forcing-two-weak-limits-to-agree). Then

<a id="equation-one-representing-measure-the-exact-cost-on-a-sequence"></a>

$$
\boxed{\displaystyle
   \lim_{N\to\infty}\inf_{Y\in({H^2({\mathbb D^2})})^m,\ FY=Q_N}
        \frac{\left\|Y\right\|_{D_N}}{\sqrt{2\epsilon_N}}
                          = C(F,W).}
\tag{4.1.7}
$$

 For the upper bound take $Y=Q_N G$ and use

$$
\frac{D_N |Q_N|^2}{2\epsilon_N}
         \le\frac{1+r}{2r}W ,
$$

 since $|1-rt|^2=(1-r)^2+r|1-t|^2$. The factor tends to one uniformly.

For the lower bound take solutions along a subsequence with ratios tending to a finite $L$. By the lower bound on $D_N$ the columns are bounded in ordinary $L^2$. Take weak limits along a further subsequence,

$$
\bar z^N Y\rightharpoonup U,\qquad
             \bar w^N Y\rightharpoonup V .
$$

 The plus identity in [(4.1.6)](#equation-one-representing-measure-forcing-two-weak-limits-to-agree-2) and the norm bound give $U+V=0$. The first limit has only nonnegative $w$ indices and the second only nonnegative $z$ indices. Thus $G=U=-V$ is analytic in both variables. Multiplying the equation by $\bar z^N$ and taking weak limits gives $FG=1$, since $t$ tends weakly to zero.

The minus identity in [(4.1.6)](#equation-one-representing-measure-forcing-two-weak-limits-to-agree-2) and Cauchy–Schwarz give

$$
|\langle \bar z^N Y-\bar w^N Y,W X\rangle_2|
             \le 2(L+o(1))\left\|\sqrt W X\right\|_2 .
$$

 The limit and density of polynomial tests yield $\left\|\sqrt W G\right\|_2\le L$. This proves [(4.1.7)](#equation-one-representing-measure-the-exact-cost-on-a-sequence). $\square$

The lower bound also applies to uniformly bounded rows converging to $F$ almost everywhere, by testing the equations against fixed functions in $L^2$. The upper bound above uses a fixed row.

<a id="subsection-one-representing-measure-spreading-the-fourier-coefficients"></a>

### (v) Spreading the Fourier coefficients

For $0<\tau<1/2$ choose $L=L(\tau)$ a sufficiently large integer. For every $N\ge1$ there is an analytic polynomial $b=b_{N,L}$ with

<a id="equation-one-representing-measure-spreading-the-fourier-coefficients"></a>

$$
\begin{gathered}
     {\operatorname{supp}}{\widehat{b}}\subset[N,(2L+1)N],\qquad
      1-\tau\le |b|\le1\quad\text{on }{\mathbb T},\\
     \sup_m|\widehat{b^k}(m)|\le C(k+1)/\sqrt{kN}
                                        \qquad(k\ge1).
\end{gathered}
\tag{4.1.8}
$$

 Use the continuous periodic function $u(e^{ix})=\exp(iN x^2)$ for $-\pi\le x\le\pi$. Take its Fejér average of order $LN$, then multiply by $z^{(L+1)N}$. The support and upper bound follow at once. Before the shift the uniform error in approximating $u$ is at most $C L^{-1/2}$. Indeed $u$ is Lipschitz with constant $2\pi N$. On distances at most $1/(N\sqrt L)$ use this bound, and on the complement use twice the mass there of the Fejér kernel, bounded by $C L^{-1/2}$ using its inverse square decay.

To estimate a coefficient of a power, expand the product of the $k$ averages using independent shifts. For any fixed shifts, the resulting integrand including the Fourier character has modulus one, with phase

$$
k N x^2+a x+c
$$

 on each of at most $k+1$ intervals. The breaks occur at the period seams. Each integral is at most $C/\sqrt{kN}$ in modulus. Complete the square, rescale, and integrate $e^{iy^2}$ by parts outside $[-1,1]$. Averaging this bound proves [(4.1.8)](#equation-one-representing-measure-spreading-the-fourier-coefficients). $\square$

The positive lower bound for the modulus is used only to estimate errors in [(4.1.6)](#equation-one-representing-measure-forcing-two-weak-limits-to-agree-2). The upper bound gives positivity for the next trigonometric polynomial weight.

<a id="subsection-one-representing-measure-a-positive-density-with-two-specified-terms"></a>

### (vi) A positive density with two specified terms

At stage $j$ let $A$ be the preceding positive trigonometric polynomial density, initially one. Put $W=W_j$. Choose $\epsilon>0$ so small that

<a id="equation-one-representing-measure-a-positive-density-with-two-specified"></a>

$$
\epsilon\le 2^{-j},\qquad \epsilon W<A/2,\qquad
                         \sqrt\epsilon/\min A\le 2^{-j}.
\tag{4.1.9}
$$

 Write $r=1-\epsilon W/A$. It takes values strictly between zero and one. Choose real-valued trigonometric polynomials $C_1,\ldots,C_K$ with $C_1=A-\epsilon W$ so that

<a id="equation-one-representing-measure-a-positive-density-with-two-specified-2"></a>

$$
R(z,w;t)=A+2{\operatorname{Re}}\sum_{k=1}^K C_k t^k
                   \ \ge\ \epsilon W/4
             \qquad((z,w)\in{\mathbb T^2},\ |t|\le1).
\tag{4.1.10}
$$

 Indeed the uniformly convergent series with $C_k=A r^k$ has sum $A{\operatorname{Re}}((1+rt)/(1-rt))$, at least $A(1-r)/(1+r)\ge\epsilon W/2$. Truncate and approximate uniformly, keeping the first coefficient.

The degree of a trigonometric polynomial will be the maximum absolute index in either coordinate. Take $D$ bounding the degrees of all these coefficients and $A,W$. Use the polynomials of [(4.1.8)](#equation-one-representing-measure-spreading-the-fourier-coefficients) and put

<a id="equation-one-representing-measure-a-positive-density-with-two-specified-3"></a>

$$
b=b_{N,L}(z),\qquad c=b_{N,L}(w),\qquad
              A_j=R(z,w;b\bar c),\qquad Q_j=b-c.
\tag{4.1.11}
$$

 The choices of $L$ and then $N$ are detailed next. For $N>2D$, every coefficient of $A_j-A$ is at indices of strictly opposite signs, both absolute values at least $N-D$. Thus $A_j$ has integral one and represents the origin, by induction. Its upper bound ${\left\|A\right\|_{\infty}}+2\sum{\left\|C_k\right\|_{\infty}}$ is independent of $N,L$.

<a id="subsection-one-representing-measure-the-two-signs-at-one-stage"></a>

### (vii) The two signs at one stage

Write $H_-=A-C_1=\epsilon W$, $H_+=A+C_1=2A-\epsilon W$. Choose a trigonometric polynomial $P$ satisfying ${\left\|1-H_+ P\right\|_{\infty}}\le2^{-j}$, and put $B=j+\deg P$. Use $N>4(D+B+1)$. For every trigonometric polynomial column $X$ of degree at most $B$, and analytic polynomial column $Y$, we have

<a id="equation-one-representing-measure-the-two-signs-at-one-stage"></a>

$$
\begin{aligned}
  \langle Y,(b\pm c)X\rangle_{A_j}
    &=\langle \bar b Y\pm\bar c Y,H_\pm X\rangle_2+E_1,\\
  \left\|(b\pm c)X\right\|_{A_j}^2
    &=2\int H_\pm |X|^2{\,d} m_2+E_2,\\
    |E_1|&\le\epsilon^2\left\|X\right\|_2\,\left\|\mathsf P_s Y\right\|_2,\qquad
    |E_2|\le\epsilon^2\left\|X\right\|_2^2 .
\end{aligned}
\tag{4.1.12}
$$

 Here $\mathsf P_s$ keeps the ordinary Taylor coefficients in the square $0\le i,l\le s$. Use $s=s_j=(K+2)(2L+1)N+2(D+B+j+1)$.

To check the first identity multiply $A_j$ by $\bar b$. The terms with $(\bar b c)^k$ have positive $w$ frequencies above the test degree. For $(b\bar c)^k$ write $\bar b b^k=|b|^2 b^{k-1}$. Replace $|b|^2$ by one, leaving an error bounded by $2\tau\sum{\left\|C_k\right\|_{\infty}}$ pointwise in the multiplier. Every term for $k\ge2$ then has positive $z$ frequencies above the test degree. The remaining expression is $A\bar b+C_1\bar c$. The same argument applies to $\bar c$.

For the norm expand $|b\pm c|^2$. Replace $|b|^2,|c|^2$ by one there and in the products $t^k\bar t,\bar t^k t$ for $t=b\bar c$. Only constant powers of $t$ remain after integration. The total multiplier error is at most $40\tau({\left\|A\right\|_{\infty}}+\sum{\left\|C_k\right\|_{\infty}})$. Choose $\tau$ so this is below $\epsilon^2$, then $L$ by [(4.1.8)](#equation-one-representing-measure-spreading-the-fourier-coefficients). The square of size $s$ covers all test products.

<a id="subsection-one-representing-measure-a-lower-bound-on-a-finite-square"></a>

### (viii) A lower bound on a finite square

An estimate on ordinary Taylor coefficients must persist all the way to the singular limit. We use the following elementary observation.

Let $A$ be a strictly positive trigonometric polynomial density and let $D_N$ be other densities bounded above and away from zero independently of $N$. Suppose $\widehat{D}_N$ agrees with ${\widehat{A}}$ on every fixed finite square for all large $N$. If a fixed $s$ and $C$ satisfy

$$
\left\|\mathsf P_s Y\right\|_2\le C\left\|Y\right\|_A
$$

 for all analytic polynomials, then for any $\eta>0$ and all sufficiently large $N$ we have

<a id="equation-one-representing-measure-a-lower-bound-on-a-finite"></a>

$$
\left\|\mathsf P_s Y\right\|_2\le(C+\eta)\left\|Y\right\|_{D_N}
\tag{4.1.13}
$$

 provided every nonzero coefficient of $D_N-A$ has a positive index tending uniformly to infinity and a negative index tending uniformly to minus infinity.

Otherwise take a violating subsequence with $\left\|Y_N\right\|_{D_N}=1$ and a weak limit $Y$ in ordinary Hardy space, possible by the uniform lower bound. For any fixed analytic polynomial $Z$ we have exactly

$$
\langle Y_N,Z\rangle_{D_N}=\langle Y_N,Z\rangle_A,\qquad
                           \left\|Z\right\|_{D_N}=\left\|Z\right\|_A
$$

 for large $N$, by the positive index in the gap. Thus $\left\|Y\right\|_A\le1$ by testing the weak limit and using polynomial density. But $\mathsf P_s Y_N\to\mathsf P_s Y$ in norm, a contradiction. $\square$

The estimates also hold on columns with the same constant by summing squares. At each stage [(4.1.10)](#equation-one-representing-measure-a-positive-density-with-two-specified-2), [(4.1.11)](#equation-one-representing-measure-a-positive-density-with-two-specified-3) give the required upper and lower bounds for the new densities as $N$ varies, with the earlier data fixed. Uniformity across stages is unnecessary for [(4.1.13)](#equation-one-representing-measure-a-lower-bound-on-a-finite).

<a id="subsection-one-representing-measure-the-fourier-bound-and-the-limit"></a>

### (ix) The Fourier bound and the limit

After the earlier choices at stage $j$, take $N=N_j$ large. Require $N_j-D>10(s_{j-1}+j)$, using $s_0=0$, as well as the gaps of [§4.1(vi)](#subsection-one-representing-measure-a-positive-density-with-two-specified-terms). In each earlier square preserve its current bound from [(4.1.13)](#equation-one-representing-measure-a-lower-bound-on-a-finite) with additive loss at most $2^{-j}$. There are only finitely many. On the new square use [(4.1.10)](#equation-one-representing-measure-a-positive-density-with-two-specified-2) to obtain the bound $2/\sqrt{\epsilon_j\min W_j}$, writing $\epsilon_j$ for [(4.1.9)](#equation-one-representing-measure-a-positive-density-with-two-specified).

Write $n=\max(|k|,|l|)$ for a frequency of $A_j-A$. We have $N/2\le n\le C_j N$, with $C_j$ independent of $N$. Each Fourier coefficient of $(b\bar c)^p$ is bounded by $C(p+1)^2/(p N)$ by [(4.1.8)](#equation-one-representing-measure-spreading-the-fourier-coefficients) in each variable. Multiplication by $C_p$ costs at most the sum of the absolute values of its coefficients. Thus

$$
|\widehat{A_j-A}(k,l)|\le C_j'/N .
$$

 Taking $N$ sufficiently large imposes [(4.1.2)](#equation-one-representing-measure-2), since $\omega(N/2)\to\infty$, using the integer part if needed. The frequency sets of the successive differences are disjoint.

Each Fourier coefficient is eventually constant, so the probabilities $A_j{\,d} m_2$ converge weakly to a probability $\mu$. This proves [(4.1.2)](#equation-one-representing-measure-2) and the representation of the origin. For every fixed $j$, passing the earlier square estimates to the limit on polynomials gives

<a id="equation-one-representing-measure-the-fourier-bound-and-the-limit"></a>

$$
\boxed{\displaystyle
          \left\|\mathsf P_{s_j}Y\right\|_2\le
       \left(\frac{2}{\sqrt{\epsilon_j\min W_j}}+1\right)
                                            {\left\|Y\right\|_{\mu}} .}
\tag{4.1.14}
$$

 Each ordinary coefficient therefore extends continuously to ${\mathcal H_\mu}$. The gaps also ensure that [(4.1.12)](#equation-one-representing-measure-the-two-signs-at-one-stage) holds with $\mu$ in place of $A_j$, since later changes are invisible against the tests there. Use the positive index for the first line and the degree bound for the second.

<a id="subsection-one-representing-measure-taylor-coefficients-and-multipliers"></a>

### (x) Taylor coefficients and multipliers

Every $Y\in{\mathcal H_\mu}$ is determined by its coefficients from [(4.1.14)](#equation-one-representing-measure-the-fourier-bound-and-the-limit). Indeed, for an analytic polynomial $Z$ and any sufficiently late fixed $j$ we have $\langle Y,Z\rangle_\mu=\langle Y,Z\rangle_{A_j}$ on analytic polynomials $Y$, by the mixed frequency gaps. The latter expression uses only finitely many coefficients of $Y$. By continuity the resulting formula remains valid throughout ${\mathcal H_\mu}$. Since polynomials are dense, the assertion follows. We use coefficients of $Y$ in this sense even when its ordinary $H^2$ norm is unknown.

For bounded analytic $f$, the multipliers of $f(rz,rw)$ are uniformly bounded on ${\mathcal H_\mu}$ by ${\left\|f\right\|_{\infty}}$. Multiplication by each dilate is well defined by uniform polynomial approximation. Every weak operator cluster point as $r\uparrow1$ has the same action on coefficients, namely ordinary convolution by the Taylor coefficients of $f$. To see this, each output coefficient uses only finitely many input coefficients, continuous by [(4.1.14)](#equation-one-representing-measure-the-fourier-bound-and-the-limit). Hence the weak operator limit $M_f$ exists. Convolution and uniqueness give $M_f M_g=M_{fg}$.

The matrix norm bound follows in the same way from the pointwise norm bound for dilates, so the homomorphism is completely contractive. The coordinate operators are commuting pure isometries with the common cyclic vector one. Purity follows from coefficient uniqueness since a vector in every $z^k{\mathcal H_\mu}$ has all its coefficients zero, and similarly for $w$. The constant one is orthogonal to both ranges since $\mu$ represents the origin.

**Use of [(4.1.12)](#equation-one-representing-measure-the-two-signs-at-one-stage).** For general $Y\in{\mathcal H_\mu}$, read the inner products on the right in its first line using $\mathsf P_{s_j}Y$. The formula with its error estimate extends by continuity from analytic polynomials. The tests $(b\pm c)X$ need only belong to $L^2(\mu)$.

<a id="subsection-one-representing-measure-why-the-measure-is-singular"></a>

### (xi) Why the measure is singular

Use $Q_j=b-c$ from [(4.1.11)](#equation-one-representing-measure-a-positive-density-with-two-specified-3) and set $e_j=Q_j/{\left\|Q_j\right\|_{\mu}}$. The second line of [(4.1.12)](#equation-one-representing-measure-the-two-signs-at-one-stage) with constant test one gives

<a id="equation-one-representing-measure-why-the-measure-is-singular"></a>

$$
\left\|Q_j\right\|_{\mu}^2=2\epsilon_j+O(\epsilon_j^2).
\tag{4.1.15}
$$

 Thus the normalization is defined. The vectors $e_j$ converge weakly to zero since their initial coefficients vanish to increasing order and pairing with a fixed analytic polynomial uses finitely many coefficients, as shown in [§4.1(x)](#subsection-one-representing-measure-taylor-coefficients-and-multipliers).

In $L^\infty(m_2)$ we have

$$
|Q_j|^2=2-2{\operatorname{Re}}(b\bar c)+o(1)
$$

 with a uniform error tending to zero by [(4.1.8)](#equation-one-representing-measure-spreading-the-fourier-coefficients), [(4.1.12)](#equation-one-representing-measure-the-two-signs-at-one-stage) and the choice of $\tau$ (take also $\tau\le2^{-j}$). The product $b\bar c$ tends weak-star to zero by its support and uniform bound, using trigonometric polynomial density in $L^1$. If $g{\,d} m_2$ is the absolutely continuous part of $\mu$, we obtain

$$
2\int g{\,d} m_2=\lim_j\int |Q_j|^2 g{\,d} m_2
                           \le\lim_j\left\|Q_j\right\|_{\mu}^2=0 .
$$

 This proves singularity.

**A size comparison.** One may impose $\omega(n)\le\log(2+n)$ in the construction by decreasing it if necessary. With this convention [(4.1.2)](#equation-one-representing-measure-2) gives, for every $\alpha>0$,

$$
\sum_{(k,l)\in\mathbb Z^2}
           \frac{|{\widehat{\mu}}(k,l)|^2}{(1+|k|+|l|)^\alpha}<\infty .
$$

 Indeed there are $8n$ indices at maximum norm $n>0$. At $\alpha=0$ the sum diverges by singularity and Fourier uniqueness. The measure still has both Haar marginals by the zeros in [(4.1.2)](#equation-one-representing-measure-2).

<a id="subsection-one-representing-measure-two-one-variable-frequency-conditions"></a>

### (xii) Two one-variable frequency conditions

Suppose the right side of [(4.1.3)](#equation-one-representing-measure-what-must-be-estimated) is finite, equal to $L_0$. Fix a subsequence on which $W_j=W$, and rescale the columns in [(4.1.3)](#equation-one-representing-measure-what-must-be-estimated) by ${\left\|Q_j\right\|_{\mu}}$, calling the results $Y_j$. With $\epsilon=\epsilon_j$ we then have

<a id="equation-one-representing-measure-two-one-variable-frequency-conditions"></a>

$$
\begin{aligned}
        {\left\|Y_j\right\|_{\mu}}&\le\sqrt{2\epsilon}(L_0+o(1)),\\
        {\left\|M_F Y_j-Q_j\right\|_{\mu}}&=o(\sqrt\epsilon).
 \end{aligned}
\tag{4.1.16}
$$

 From [(4.1.14)](#equation-one-representing-measure-the-fourier-bound-and-the-limit) the ordinary Hardy polynomials $y_j=\mathsf P_{s_j}Y_j$ are bounded in $L^2(m_2)$, with a bound allowed to depend on $W$. The corresponding truncations of the residuals tend to zero in this norm.

As before use $b=b_{N_j,L}(z)$, $c=b_{N_j,L}(w)$, with the chosen parameter $L$ at each stage. Take weak limits in ordinary $L^2(m_2)$ on a further subsequence,

<a id="equation-one-representing-measure-two-one-variable-frequency-conditions-2"></a>

$$
U_j=\bar b y_j\rightharpoonup U,\qquad
               V_j=\bar c y_j\rightharpoonup V .
\tag{4.1.17}
$$

 Then $U$ is analytic in $w$ and $V$ in $z$. We claim

<a id="equation-one-representing-measure-two-one-variable-frequency-conditions-3"></a>

$$
FU=1,\qquad FV=-1 .
\tag{4.1.18}
$$

 For any fixed trigonometric polynomial $X$, the pairing of $F U_j$ with $X$ uses only coefficients of $F y_j$ in the square of size $s_j$ for large $j$, by the degree of $bX$. They agree there with the coefficients of $M_FY_j$ by nonnegative support. Thus by [(4.1.16)](#equation-one-representing-measure-two-one-variable-frequency-conditions), [(4.1.14)](#equation-one-representing-measure-the-fourier-bound-and-the-limit) and ${\left\|b\right\|_{\infty}}\le1$, this pairing differs from that with $\bar b Q_j$ by $o(1)$. The latter symbol tends weakly to one by [(4.1.8)](#equation-one-representing-measure-spreading-the-fourier-coefficients) and the support of $\bar b c$. The other calculation gives minus one. This proves [(4.1.18)](#equation-one-representing-measure-two-one-variable-frequency-conditions-3).

<a id="subsection-one-representing-measure-removing-the-previous-density"></a>

### (xiii) Removing the previous density

We prove $U+V=0$ in [(4.1.17)](#equation-one-representing-measure-two-one-variable-frequency-conditions-2). The coefficient $H_+$ in [(4.1.12)](#equation-one-representing-measure-the-two-signs-at-one-stage) changes with $j$, so a fixed test alone does not suffice. Fix a trigonometric polynomial column $X_0$. For large $j$ use $X=P X_0$ in [(4.1.12)](#equation-one-representing-measure-the-two-signs-at-one-stage), where $P$ is the scalar polynomial chosen before that formula. The degree is at most $B$, and

$$
{\left\|1-H_+P\right\|_{\infty}}\le 2^{-j},\quad
       {\left\|P\right\|_{\infty}}\le2/\min A,\quad H_+\ge A .
$$

 Here $A=A_{j-1}$, including $A_0=1$. By the norm formula in [(4.1.12)](#equation-one-representing-measure-the-two-signs-at-one-stage),

$$
\left\|(b+c)P X_0\right\|_{\mu}^2\le
                (8/\min A+4\epsilon^2/(\min A)^2)\left\|X_0\right\|_2^2 .
$$

 Cauchy–Schwarz, [(4.1.16)](#equation-one-representing-measure-two-one-variable-frequency-conditions) and [(4.1.9)](#equation-one-representing-measure-a-positive-density-with-two-specified) then imply

$$
\langle Y_j,(b+c)P X_0\rangle_\mu\longrightarrow0 .
$$

 The first error in [(4.1.12)](#equation-one-representing-measure-the-two-signs-at-one-stage) is bounded by $2\epsilon^2\left\|X_0\right\|_2\left\|y_j\right\|_2/\min A=o(1)$. Consequently

$$
\langle U_j+V_j,H_+P X_0\rangle_2\longrightarrow0 .
$$

 The factor on $X_0$ tends uniformly to one, while the columns in [(4.1.17)](#equation-one-representing-measure-two-one-variable-frequency-conditions-2) stay bounded. Thus $U+V=0$ by polynomial density.

Set $G=U=-V$. Its two frequency conditions together give $G\in({H^2({\mathbb D^2})})^m$ and [(4.1.18)](#equation-one-representing-measure-two-one-variable-frequency-conditions-3) gives $FG=1$.

The use of the small parameter in [(4.1.9)](#equation-one-representing-measure-a-positive-density-with-two-specified) allows the previous density to have a very small minimum. In contrast, the difference $A-C_1$ has a fixed shape when divided by $\epsilon$, exactly the weight at this stage.

<a id="subsection-one-representing-measure-the-constant-is-preserved"></a>

### (xiv) The constant is preserved

Take a fixed trigonometric polynomial vector $X$. With the minus sign and $H_-=\epsilon W$, the second line of [(4.1.12)](#equation-one-representing-measure-the-two-signs-at-one-stage) gives

$$
\left\|(b-c)X\right\|_{\mu}^2=2\epsilon\left\|\sqrt W X\right\|_2^2+
                                     O(\epsilon^2\left\|X\right\|_2^2).
$$

 The first line and [(4.1.16)](#equation-one-representing-measure-two-one-variable-frequency-conditions) give

$$
\begin{aligned}
  \epsilon|\langle U_j-V_j,W X\rangle_2|
      &\le{\left\|Y_j\right\|_{\mu}}\,{\left\|(b-c)X\right\|_{\mu}}
                     +\epsilon^2\left\|X\right\|_2\left\|y_j\right\|_2\\
      &\le 2\epsilon L_0\left\|\sqrt W X\right\|_2+o(\epsilon).
 \end{aligned}
$$

 Divide by $2\epsilon$ and take the limit. Since $U-V=2G$,

$$
|\langle G,W X\rangle_2|\le L_0\left\|\sqrt W X\right\|_2 .
$$

 The weight is bounded and bounded away from zero. Density gives $\left\|\sqrt W G\right\|_2\le L_0$. We conclude $C(F,W)\le L_0$ for each member of the original countable list. The limit column may depend on $W$. [§4.1(ii)](#subsection-one-representing-measure-one-positive-weight-at-a-time) now proves [(4.1.3)](#equation-one-representing-measure-what-must-be-estimated), and [§4.1(i)](#subsection-one-representing-measure-what-must-be-estimated) proves [Theorem 4.1.1](#theorem-one-representing-measure). $\square$

**Why a single measure is enough.** At any fixed step the two test vectors $b+c$ and $b-c$ have distinct roles. The sum detects equality up to sign of two limits. The difference tests their norm in a desired weight. Later steps keep both pairings and the necessary coefficient estimates, even though the ordinary lower bounds of the individual densities can tend to zero.

The construction did not require that the target rows extend past the bidisk or that their row lengths have a common upper bound.

<a id="subsection-one-representing-measure-a-scalar-inner-function"></a>

### (xv) A scalar inner function

The measure gives another formulation of the remaining estimate. Use new variables $(z,v)\in{\mathbb D^2}$ and set

<a id="equation-one-representing-measure-a-scalar-inner-function"></a>

$$
H(z,v)=1+2\sum_{k,l\ge1}{\widehat{\mu}}(k,-l) z^k v^l,\qquad
               \theta=\frac{H-1}{H+1}=v a(z,v).
\tag{4.1.19}
$$

 By [(4.1.2)](#equation-one-representing-measure-2), ${\operatorname{Re}} H$ is the product Poisson integral of the image of $\mu$ under $(z,w)\mapsto(z,\bar w)$. Thus ${\operatorname{Re}} H>0$, $|\theta|\le1$, and $\theta$ is divisible by $zv$. Also $a$ is bounded by one by Schwarz's lemma. In the terminology of Clark measures on polydiscs [[22]](../references.md#ref-jacobsson), the reflected measure is the Clark measure at one of $\theta$.

Here $\theta$ is inner. Indeed the product Poisson integrals of a singular probability tend to zero in $m_2$-measure as both radii increase to one. To see this, take a compact null set carrying all but $\eta$ of the mass and a neighborhood of measure less than $\eta$. The integral outside this neighborhood of the Poisson extension of the restricted measure tends to zero by concentration of the product kernels. The remaining mass contributes at most $\eta$ in $L^1$. Let $\eta\downarrow0$. Now use

$$
1-|\theta|^2=\frac{4{\operatorname{Re}} H}{|H+1|^2}\le4{\operatorname{Re}} H
$$

 and $L^2$ convergence to the boundary values. It follows that $a$ too is inner.

The next construction uses the reversed Fourier indices directly. In particular its input space consists of analytic polynomials in $z,w$, before reflection.

<a id="subsection-one-representing-measure-the-negative-frequencies-in-the-second-coordinate"></a>

### (xvi) The negative frequencies in the second coordinate

Use the ordinary Hardy space in $z,w$. For $x$ in that space put

$$
Cx=P_{\ge0}^w(\theta(z,\bar w)x),\qquad
   Dx=P_{<0}^w(\theta(z,\bar w)x).
$$

 Identify the latter output with the Hardy space in $z,v$, sending $w^{-k-1}$ to $v^k$, $k\ge0$. The norm identity $\left\|Cx\right\|_2^2+\left\|Dx\right\|_2^2=\left\|x\right\|_2^2$ uses the inner property in [§4.1(xv)](#subsection-one-representing-measure-a-scalar-inner-function).

On polynomials $q$ define

$$
X(q)=\sum_{i\ge0} C^i q,\qquad
                    \Gamma q= D X(q).
$$

 The sum is finite since $C$ lowers the $w$-degree by at least one. The resulting functions may have infinitely many $z$ coefficients. For symbols analytic in $z,\bar w$ the corresponding compressions multiply exactly. Terms of negative $w$-degree cannot reenter the nonnegative part.

Consequently the following identities hold, with $x=X(q)$:

<a id="equation-one-representing-measure-the-negative-frequencies-in-the-second"></a>

$$
\begin{aligned}
    \left\|q\right\|_{\mu}^2
      &={\operatorname{Re}}\langle (I+C)(I-C)^{-1}q,q\rangle_2\\
      &={\operatorname{Re}}\langle (I+C)x,(I-C)x\rangle_2\\
      &=\left\|x\right\|_2^2-\left\|Cx\right\|_2^2=\left\|\Gamma q\right\|_2^2 .
 \end{aligned}
\tag{4.1.20}
$$

 For the first line, $1+2\sum_{i\ge1}\theta^i=H$ on the open bidisk. Only finitely many Taylor coefficients are needed in the pairing, since $q$ is polynomial. Their real-part pairing is precisely $\int|q|^2{\,d}\mu$ by [(4.1.19)](#equation-one-representing-measure-a-scalar-inner-function). No bounded inverse for $I-C$ is being asserted. Thus $\Gamma$ extends isometrically to ${\mathcal H_\mu}$.

<a id="subsection-one-representing-measure-one-extra-term-at-index-zero"></a>

### (xvii) One extra term at index zero

On the Hardy space in $z,v$ put

$$
(Ry)(z,v)=\frac{y(z,v)-y(z,0)}{v},\qquad
      (Vy)(z,v)= (Ry)(z,v)+a(z,v)y(z,0).
$$

 Define

$$
\mathcal L_a=\overline{{\operatorname{span}}}\{z^j R^k a:j,k\ge0\}.
$$

 Then $\Gamma:{\mathcal H_\mu}\to\mathcal L_a$ is unitary and the two coordinate operators become

<a id="equation-one-representing-measure-one-extra-term-at-index-zero"></a>

$$
\boxed{\quad S_z|_{\mathcal L_a},\quad V|_{\mathcal L_a}.\quad}
\tag{4.1.21}
$$

 Here $S_z$ is ordinary multiplication by $z$. In the second operator the correction for each fixed $z$ is of rank at most one.

Indeed $\Gamma 1=a$ and $\Gamma$ intertwines $S_z$ directly. Write $d=\Gamma q$ and use $d_-$ for its negative-frequency realization in $w$. Then

$$
(1-\theta(z,\bar w))X(q)=q-d_- .
$$

 Multiply by $w$ and keep the nonnegative part. The constant coefficient of $w d_-$ is $d(z,0)$. It follows that $X(wq)=w X(q)+d(z,0)$, since $C$ kills functions independent of $w$. Taking the negative part of $\theta(z,\bar w)X(wq)$ gives

$$
\Gamma(wq)=R d+a\,d(z,0).
$$

 The range is therefore the closed span generated by $a$ under $S_z,V$. It contains $a H^2(\mathbb D_z)$ by the inner property, so it is invariant under $R$ as well. Conversely $\mathcal L_a$ contains that subspace and is invariant under $V$. This proves [(4.1.21)](#equation-one-representing-measure-one-extra-term-at-index-zero). $\square$

Both restrictions in [(4.1.21)](#equation-one-representing-measure-one-extra-term-at-index-zero) are pure isometries. No isometry claim is needed for $V$ on the full ambient space. The equality of the range with $\mathcal L_a$ is part of the model.

<a id="subsection-one-representing-measure-what-the-correction-changes"></a>

### (xviii) What the correction changes

Let $U:H^2(\mathbb D_z)\to\mathcal L_a$ be multiplication by $a$ and let $E:\mathcal L_a\to H^2(\mathbb D_z)$ be evaluation at $v=0$. Use $R$ now for its restriction to $\mathcal L_a$. The identities

<a id="equation-one-representing-measure-what-the-correction-changes"></a>

$$
U^*U=I,\qquad U^*R=0,\qquad
                    R^* R=I-E^* E
\tag{4.1.22}
$$

 give $V=R+UE$. The first follows from inner multiplication, the third by removing one coefficient. For the second, almost every $z$ on the circle gives an inner function $a(z,\cdot)$. Its backward shifts of strictly positive order are orthogonal to it, since its modulus is one. This proves the assertion on the generators and hence on the closed span.

Thus $R+\lambda U E$ is a contraction for every $|\lambda|\le1$ and an isometry for $|\lambda|=1$. It commutes with $S_z$. Moreover

<a id="equation-one-representing-measure-what-the-correction-changes-2"></a>

$$
\sum_{k\ge0}\left\|ER^k y\right\|_2^2=\left\|y\right\|_2^2
                     \qquad(y\in\mathcal L_a).
\tag{4.1.23}
$$

 For [(4.1.23)](#equation-one-representing-measure-what-the-correction-changes-2) these are just the coefficient functions in $v$. The formulas keep the observation $E$ and the input $U$ scalar in the second coordinate.

**An equivalent estimate.** For the fixed $a$ in [(4.1.19)](#equation-one-representing-measure-a-scalar-inner-function), the bidisk theorem would follow from

<a id="equation-one-representing-measure-what-the-correction-changes-3"></a>

$$
\sum_i\left\|f_i(S_z,V)^*y\right\|_2^2\ge c_{m,\delta}^2\left\|y\right\|_2^2
                \qquad(y\in\mathcal L_a)
\tag{4.1.24}
$$

 for polynomial rows $\delta\le|F|\le1$. Indeed [(4.1.1)](#equation-one-representing-measure) gives bounded solutions for those rows. Radial dilation, uniform polynomial approximation on the closed bidisk with a smaller fixed lower bound, and normal limits give the assertion for arbitrary bounded holomorphic data. Conversely uniform corona estimates imply [(4.1.24)](#equation-one-representing-measure-what-the-correction-changes-3) by applying a multiplier inverse.

<a id="subsection-one-representing-measure-what-the-single-measure-tests"></a>

### (xix) What the single measure tests

Here is the exact use of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). Put

$$
h(z,w)=\exp(-(1+zw)/(1-zw)).
$$

 There is one analytic self-map $\Phi$ of the bidisk such that, for $A=(h,F\circ\Phi)$,

<a id="equation-one-representing-measure-what-the-single-measure-tests"></a>

$$
\boxed{\displaystyle
    {\mathfrak M}(F)=\limsup_j\inf_{M_A Y=e_j}{\left\|Y\right\|_{\mu}}
                     =\frac{1}{{\gamma_{\rm ess}}(A(S_z,V)^*)}.}
\tag{4.1.25}
$$

 All tests in [(4.1.25)](#equation-one-representing-measure-what-the-single-measure-tests) are fixed independently of the original row.

To verify the rescaling, take $r_j\uparrow1$ with $s_j'=(1-r_j)/(1+r_j)$ satisfying $s_{j+1}'/s_j'\to0$. Use $U_j$ applying $x\mapsto(r_j+x)/(1+r_jx)$ in each coordinate. On compact subsets, $|1-(U_j)_1(U_j)_2|=O(1-r_j)$ and $1-|(U_j)_1(U_j)_2|^2\gtrsim1-r_j$. Thus $h\circ U_j\to0$ locally uniformly.

Set $t=(1-z)/(1+z)$, $d_j=\sqrt{s_j' s_{j+1}'}$, $d_0>d_1$, and

$$
L_j=\frac t{t+d_j}-\frac t{t+d_{j-1}},
          \qquad \Phi=\sum_j L_j^2 U_j^{-1}.
$$

 Since ${\operatorname{Re}}(1/L_j)\ge1$ by expansion, $\sum_j|L_j|^2\le\sum_j{\operatorname{Re}} L_j\le1$, with locally uniform control of tails by telescoping. These formulas give a self-map. Since $t\circ U_j=s_j't$, $L_j\circ U_j\to1$ locally uniformly, so $\Phi\circ U_j\to{\mathrm{id}}$. Pulling back a solution and taking a normal limit gives ${\mathfrak M}(F)\le{\mathfrak M}(A)$. Composition gives the reverse inequality. Now [(4.1.1)](#equation-one-representing-measure) and [(4.1.21)](#equation-one-representing-measure-one-extra-term-at-index-zero) prove [(4.1.25)](#equation-one-representing-measure-what-the-single-measure-tests). $\square$

The measure and the shift formulas give reductions of the exact cost. The positivity in [(4.1.10)](#equation-one-representing-measure-a-positive-density-with-two-specified-2) is a bound for the densities, and does not supply the missing lower bound for the adjoints in [(4.1.24)](#equation-one-representing-measure-what-the-correction-changes-3).

<a id="section-a-single-weighted-model"></a>

## 4.2. A single weighted model

Here the target is fixed at one and the row is changed by power substitutions. The identity in [Theorem 4.2.1](#theorem-a-single-weighted-model) holds at each budget and uses representing measures of the origin. To apply it to the slice problem one must also describe the covering and the parent rows. The relation to the larger class of laws annihilating $zA$ is explicit in the proof.

A single probability on the distinguished boundary suffices for two different tests of corona division. It can be carried by a set that every signed process measure defined in [§4.2(i)](#subsection-a-single-weighted-model-a-common-exceptional-set) misses. This separates a proposed family of tests from the full class of annihilating measures.

Write ${\mathcal A}=A(\mathbb D^2)$, $m$ for product Haar probability on $\mathbb T^2$, and $\mathcal P_0$ for probabilities there representing evaluation at $0=(0,0)$ on ${\mathcal A}$. For any boundary probability $\lambda$, let

$$
\mathcal H_\lambda=\overline{{\mathcal A}}^{\,L^2(\lambda)},\qquad
  b_K(F,\lambda;h)=\inf_{\substack{G\in\mathcal H_\lambda^d\\
                         \left\|G\right\|_\lambda\le K}}\left\|h-FG\right\|_\lambda .
$$

 Degrees below are the maximum absolute index in either coordinate. Here $F\in\mathcal A^{1\times d}$, $h\in{\mathcal A}$, and $\left\|\cdot\right\|_\lambda$ is the quadratic norm with Euclidean lengths. Omit $h$ for target one. Write $\pi_M(z,w)=(z^M,w^M)$.

<a id="theorem-a-single-weighted-model"></a>

#### Theorem 4.2.1.

 There exists $\nu\in\mathcal P_0$ such that for every finite row $F$ and every $K\ge0$,

<a id="equation-a-single-weighted-model"></a>

$$
\sup_{\lambda\in\mathcal P_0} b_K(F,\lambda)
             = \limsup_{M\to\infty} b_K(F\circ\pi_M,\nu).
\tag{4.2.1}
$$

 For every probability $\lambda$ on $\mathbb T^2$ there are $e_j=(z^{N_j}-w^{N_j})/\sqrt{2\varepsilon_j}$ with $\left\|e_j\right\|_\nu\to1$, weakly null in $L^2(\nu)$, such that simultaneously for all $F,K,h$,

<a id="equation-a-single-weighted-model-2"></a>

$$
b_K(F,\lambda;h)=\lim_j b_K(F,\nu;e_j h).
\tag{4.2.2}
$$

For a row satisfying the closed-bidisk bounds

<a id="equation-a-single-weighted-model-3"></a>

$$
0<\delta\le |F(z,w)|\le1 ,
             \qquad (z,w)\in\overline{{\mathbb D}}^{\,2},
\tag{4.2.3}
$$

 its optimal algebra inverse cost is also the reciprocal essential minimum modulus of the adjoint of multiplication on $\mathcal H_\nu$, by [§4.2(xxi)](#subsection-a-single-weighted-model-essential-minimum-modulus). Formula [(4.2.2)](#equation-a-single-weighted-model-2) fixes the row and its gap. In [(4.2.1)](#equation-a-single-weighted-model), the substitution preserves [(4.2.3)](#equation-a-single-weighted-model-3), the point value and any constant values on the axes.

**Scope.** The formulas preserve the original budget. A positive uniform lower bound for the essential minimum modulus remains open here.

<a id="subsection-a-single-weighted-model-a-common-exceptional-set"></a>

### (i) A common exceptional set

A process starts at any $x\in\overline{{\mathbb D}}^{\,2}$. At each of finitely many steps, conditionally on its entire past, it samples $\xi\in\mathbb T^2$ with density $W$ satisfying

<a id="equation-a-single-weighted-model-a-common-exceptional-set"></a>

$$
c\le W\le C,\qquad Wm\in\mathcal P_0,
\tag{4.2.4}
$$

 for fixed $0<c\le1\le C<\infty$. Its point and a bounded scalar are updated to $X(\xi)$ and $a(\xi)$, where $X$ is an algebra map to the closed bidisk and $a\in{\mathcal A}$. Their values at zero are the preceding point and scalar. The choices may depend measurably on the past. Denote the successive values by $Y_j,a_j$, $0\le j\le n$.

When $Y_n\in\mathbb T^2$ almost surely, $a_0=0$, and ${\mathbb E}|a_n|\le1$, put

$$
\int b{\,d}\sigma={\mathbb E}[a_n b(Y_n)]\qquad(b\in C(\mathbb T^2)).
$$

 This annihilates ${\mathcal A}$ by the martingale property of products. Let $\mathcal S_{c,C}$ be the weak-star closed absolutely convex hull of these measures, over all lengths and starting points. This is the signed family of [§20.4](stochastic-tests-and-representing-laws.md#section-analytic-moments-along-successive-transitions).

<a id="theorem-a-common-exceptional-set"></a>

#### Theorem 4.2.2.

 The same $\nu$ in [Theorem 4.2.1](#theorem-a-single-weighted-model) can be chosen with a Borel set $E\subset\mathbb T^2$ satisfying

<a id="equation-a-single-weighted-model-a-common-exceptional-set-2"></a>

$$
\nu(E)=1,\qquad |\sigma|(E)=0
                \quad(\sigma\in\mathcal S_{c,C},\ \text{every } c,C).
\tag{4.2.5}
$$

 Also $\lambda(E)=0$ for every Jensen probability at every point of the closed bidisk outside $\mathbb T^2$. A nonpositive plurisubharmonic function, finite in $\mathbb D^2$, tends to $-\infty$ at every point of $E$ from inside the bidisk.

Here Jensen means the submean inequality for every continuous function on the closed bidisk which is plurisubharmonic inside.

The annihilator $z\nu$ has norm one and is mutually singular to every measure in the total variation closed linear span of the union of the hulls. This answers the decomposition question of [§20.4(xii)](stochastic-tests-and-representing-laws.md#subsection-analytic-moments-along-successive-transitions-an-endpoint-division-estimate) negatively. We make no assertion about taking the weak-star closure *after* this union.

<a id="subsection-a-single-weighted-model-what-grows-and-what-stays-bounded"></a>

### (ii) What grows and what stays bounded

The proof constructs the probability as a weak limit of products. Two different kinds of factors can be inserted into the same product. The separation argument controls the first kind. A calculation with orthogonal projections controls the second.

**1. A restriction on each sampling law.** Although [(4.2.4)](#equation-a-single-weighted-model-a-common-exceptional-set) allows non-Jensen laws, it forces a submean inequality for $|a|^p$, uniformly for $p$ close enough to one. A fixed weighted cusp violates every exponent $0<p<1$, with different scalar tests. See [§4.2(iii)](#subsection-a-single-weighted-model-truncating-an-analytic-test)–[§4.2(v)](#subsection-a-single-weighted-model-a-cusp-that-violates-every-subunit-power).

**2. A restriction on the signed tests.** A positive sum of analytic squares $g$ may have arbitrarily large supremum. The signed tests still have bounded pairing with it if a bounded potential controls its derivatives and has enough mean gain at each step. The proof in [§4.2(vi)](#subsection-a-single-weighted-model-the-potential-and-its-mean-gain)–[§4.2(ix)](#subsection-a-single-weighted-model-a-constant-independent-of-the-number-of-steps) includes the one-variable splitting used in [§20.4](stochastic-tests-and-representing-laws.md#section-analytic-moments-along-successive-transitions), with details in [§4.2(xxii)](#subsection-a-single-weighted-model-one-circle-operator-at-two-exponents)–[§4.2(xxiv)](#subsection-a-single-weighted-model-one-estimate-between-the-two-exponents).

**3. The separating functions.** We introduce analytic components of small size $\eta$, one at a time. Multiplication by copies of the cusp test can reduce their fractional moments. The earlier amplitudes give a large test $g$. The later amplitudes control a bounded potential. The ordering of frequencies lets these two effects coexist in two variables. See [§4.2(x)](#subsection-a-single-weighted-model-many-small-analytic-components)–[§4.2(xiii)](#subsection-a-single-weighted-model-controlling-the-sum-and-its-first-derivative).

**4. One set for all steps and all bounds.** The tests can be normalized to converge to one almost surely for a single origin law, and to zero in $L^1(|\sigma|)$ for every signed measure in [(4.2.5)](#equation-a-single-weighted-model-a-common-exceptional-set-2). Here multiplication by a fixed continuous function needs a separate argument. See [§4.2(xiv)](#subsection-a-single-weighted-model-localizing-a-signed-measure)–[§4.2(xv)](#subsection-a-single-weighted-model-a-set-missed-by-every-signed-hull).

**5. One model for the weighted spaces.** The remaining factors allow us to transfer both the norm of a function and the norm of its analytic projection. The latter is essential for the lower bound on the constrained error. The construction is in [§4.2(xvi)](#subsection-a-single-weighted-model-two-limits-that-preserve-the-projection-norm)–[§4.2(xxi)](#subsection-a-single-weighted-model-essential-minimum-modulus).

The external interpolation input is the unweighted case of Borovitskiy's Theorem 4, stated in [§4.2(iii)](#subsection-a-single-weighted-model-truncating-an-analytic-test). [§4.2(xxv)](#subsection-a-single-weighted-model-what-the-separation-proves) records the sources and the limits of the conclusions.

<a id="subsection-a-single-weighted-model-truncating-an-analytic-test"></a>

### (iii) Truncating an analytic test

Write $a\in{\mathcal A}$, $a(0)=1$, $u=a-1$, and $3/4\le p<1$. Set

$$
D=\int|a|^p{\,d} m-1,\qquad J=\int\min(|u|^2,|u|^p){\,d} m .
$$

 Then $J\lesssim D$, with an absolute constant. Indeed $\Phi(s)=|s-1|^2(1+|s-1|^2)^{p/2-1}$ is comparable to the integrand at $s=a$. Differentiation gives

$$
|\Delta\Phi(s)|\lesssim (1+|s-1|^2)^{p/2-1}\lesssim |s|^{p-2}.
$$

 Since $\Delta|s|^p=p^2|s|^{p-2}$, the function $|s|^p-c_0\Phi(s)$ is subharmonic for a small absolute $c_0>0$. The formula at zero holds distributionally by vanishing flux. Compose with $a$ and apply the disk submean inequality twice.

**Interpolation input ([§4.2(xxv)](#subsection-a-single-weighted-model-what-the-separation-proves)).** For $r=1/2$, if $u\in{\mathcal A}$ is split into $L^r(m)$ and $L^2(m)$ parts, it also has an analytic split $u=v+w$, with $v\in H^r,\ w\in H^2$, whose respective quasinorms are bounded by an absolute multiple of those of the original parts. This is $K$-closedness, with the Hardy spaces defined by polynomial closure.

Let $V$ be a real bounded density annihilating ${\mathcal A}$. Split at $|u|>t$ and its complement for $t\ge1$. The analytic split satisfies

$$
\int |v|^r{\,d} m\lesssim\int_{|u|>t}|u|^r{\,d} m,\qquad
 \int |w|^2{\,d} m\lesssim\int_{|u|\le t}|u|^2{\,d} m.
$$

 On $|u|\le t$, bound $|u-w|$ by $2t^{1-r}|v|^r$ when $|v|\le2t$, and by $2|w|^2/t$ otherwise. On $|u|>t$ use $|w|\le t+|w|^2/t$. Subtract the zero pairing with $w$ to get

$$
\left|\int_{|u|\le t}Vu{\,d} m\right|
 \lesssim{\left\|V\right\|_\infty}\left(t^{1-r}\int_{|u|>t}|u|^r{\,d} m+
                t^{-1}\int_{|u|\le t}|u|^2{\,d} m\right).
$$

 Integrate against $(1-p)t^{p-2}{\,d} t$ from 1 to infinity. The factors $1/(p-r)$ and $1/(2-p)$ are bounded. Thus

<a id="equation-a-single-weighted-model-truncating-an-analytic-test"></a>

$$
\left|\int V u\max(1,|u|)^{p-1}{\,d} m\right|
                          \lesssim(1-p){\left\|V\right\|_\infty} J .
\tag{4.2.6}
$$

<a id="subsection-a-single-weighted-model-a-positive-fraction-of-the-haar-gain"></a>

### (iv) A positive fraction of the Haar gain

For $A_p(s)=s|s|^{p-1}$, extended by zero at zero, we have

<a id="equation-a-single-weighted-model-a-positive-fraction-of-the-haar"></a>

$$
\begin{aligned}
 &\left|A_p(1+u)-1-
       \left(\tfrac{p+1}2u+\tfrac{p-1}2\bar u\right)
                          \max(1,|u|)^{p-1}\right|\\
 &\hspace{40mm}\lesssim (1-p)\min(|u|^2,|u|^p).
\end{aligned}
\tag{4.2.7}
$$

 For $|u|<1/2$ use Taylor's formula with second derivative $O(1-p)$. On $1/2\le|u|\le2$ differentiate in $p$, using boundedness of $t^p\log t$ for $0<t\le3$. For $|u|>2$ replace the linear expression times $|u|^{p-1}$ by $A_p(u)$ at the stated cost. Differentiating $A_p(1+u)-A_p(u)-1$ in $p$ and integrating in space along the segment from $u$ to $1+u$ costs at most $O((1-p)(1+\log|u|))$ in the resulting difference from $p=1$.

For the density in [(4.2.4)](#equation-a-single-weighted-model-a-common-exceptional-set), apply [(4.2.6)](#equation-a-single-weighted-model-truncating-an-analytic-test) with $V=W-1$ and use [(4.2.7)](#equation-a-single-weighted-model-a-positive-fraction-of-the-haar) and $J\lesssim D$. We obtain

$$
\left|\int(W-1)A_p(a){\,d} m\right|
                                  \lesssim(1+C)(1-p)D .
$$

 Also $\Re\int A_p(a){\,d} m\ge1-C_1(1-p)D$, since $\Delta\Re A_p(s)=(p^2-1)|s|^{p-2}\cos(\arg s)$ and we can add $C_1(1-p)|s|^p$ to get a subharmonic function. Use $|a|^p\ge\Re A_p(a)$ on $W-c$, and retain the contribution of $c$ exactly. This gives

$$
\int W |a|^p{\,d} m\ge1+\big(c-C_2(1+C)(1-p)\big)D .
$$

<a id="lemma-fractional-mean-lemma"></a>

#### Lemma 4.2.3. Fractional mean lemma

 There is $p_*=p_*(c,C)<1$ such that for all $p_*\le p\le1$, all $W$ in [(4.2.4)](#equation-a-single-weighted-model-a-common-exceptional-set) and all $a\in{\mathcal A}$,

<a id="equation-a-single-weighted-model-a-positive-fraction-of-the-haar-2"></a>

$$
\int W |a|^p{\,d} m-|a(0)|^p\ \ge\
            \tfrac c2\left(\int |a|^p{\,d} m-|a(0)|^p\right).
\tag{4.2.8}
$$

Scale for nonzero initial values, use $W\ge c$ for zero values, and pass to the limit at one. We choose $p_*$ increasing in $(1+C)/c$. In particular $|a_j|^p$ is a submartingale in every allowed process.

<a id="subsection-a-single-weighted-model-a-cusp-that-violates-every-subunit-power"></a>

### (v) A cusp that violates every subunit power

Let ${m_1}$ denote Haar probability on the circle. The curve $(t^2,t^3)$ with parameter law $(1-\Re t){\,d}{m_1}(t)$ represents zero since no positive combination of 2 and 3 equals 1. For each fixed $0<p<1$ we construct a polynomial taking value one at the origin and having $p$-th moment strictly less than one.

For $x>0$ small, put $a_0=e^{-x}$. Let $\lambda<1$ be positive and close to one and set $q=\lambda-p\sinh x$. Take

$$
f(t)=\frac{a_0-t}{a_0(1-a_0t)}
                  \left(\frac{1-qt}{1-\lambda t}\right)^{2/p}.
$$

 Use analytic logarithms zero at the origin. Then $f(0)=1$, and

$$
f'(0)=-2\sinh x+2(\lambda-q)/p=0 .
$$

 As $\lambda\uparrow1$ at fixed $x$, the boundary integral tends to

<a id="equation-a-single-weighted-model-a-cusp-that-violates-every-subunit"></a>

$$
\begin{aligned}
 \lim_{\lambda\uparrow1}\int |f(t)|^p(1-\Re t){\,d}{m_1}(t)
     &= e^{px}\,\frac{1+(1-p\sinh x)^2}{2}\\
     &=1-\frac{p(1-p^2)}{6}x^3+O_p(x^4) <1.
\end{aligned}
\tag{4.2.9}
$$

 The limit uses the unit boundary modulus of the Blaschke factor and $|1-t|^2/|1-\lambda t|^2\le1/\lambda$. Choose $x$ first, then $\lambda$, and approximate by Taylor polynomials retaining zero linear coefficient. Lift the nonconstant terms to a polynomial in $t^2,t^3$.

**Clearing both exponents.** We need a polynomial with constant values on both axes. Use $(z,w)=(t^3,t^4)$ and weight $1-\Re t^5$, which still represents zero since 5 is a gap. Substitute $z^2w,zw^3$ into the preceding polynomial. These restrict to $t^{10},t^{15}$. The unweighted parameter $t^5$ is Haar, so the same strict inequality holds.

Finally convolve the law on $\mathbb T^2$ with product Fejér kernels and mix in a small Haar part. The strict inequality survives for the fixed polynomial, giving a strictly positive trigonometric polynomial density in $\mathcal P_0$. In this last phrase we identify a density with its probability.

<a id="subsection-a-single-weighted-model-the-potential-and-its-mean-gain"></a>

### (vi) The potential and its mean gain

We give sufficient conditions for a real function $g$ to satisfy

<a id="equation-a-single-weighted-model-the-potential-and-its-mean-gain"></a>

$$
\sup_{\sigma\in\mathcal S_{c,C}}\left|\int g{\,d}\sigma\right|
                          \le C'(c,C,\kappa).
\tag{4.2.10}
$$

 Let $g=\sum_i|A_i|^2$ be a finite sum of analytic polynomial squares. The potential $U$ is smooth, $0\le U\le1$, and satisfies

<a id="equation-a-single-weighted-model-the-potential-and-its-mean-gain-2"></a>

$$
{\mathcal L} g\le{\mathcal L} U,\qquad
             |\partial g|^2\le{\mathcal L} U,\qquad
             |\partial U|^2\le{\mathcal L} U .
\tag{4.2.11}
$$

 Here ${\mathcal L}$ is the Levi form. The inequalities are in every tangent direction, with $|\partial g|^2[v]=|\partial_v g|^2$. Write $E_W$ for integration with density $W$ at one step from $x=X(0)$. Assume

<a id="equation-a-single-weighted-model-the-potential-and-its-mean-gain-3"></a>

$$
E_W U(X)-U(x)\ge
           \kappa\left(\int U(X){\,d} m-U(x)\right),\qquad\kappa>0 .
\tag{4.2.12}
$$

**Potentials used below.** Take a positive linear combination of squares of analytic moduli and regularized powers $(|f|^2+\varepsilon)^{p/2}$, with $f$ polynomial, $\varepsilon>0$, and $p_*\le p<1$ as in [(4.2.8)](#equation-a-single-weighted-model-a-positive-fraction-of-the-haar-2). For the latter use the unitary invariant mean on the complex unit sphere in dimension two of

$$
|u_1 f+u_2\sqrt\varepsilon|^p .
$$

 This mean is a positive multiple of the regularized power. Apply [(4.2.8)](#equation-a-single-weighted-model-a-positive-fraction-of-the-haar-2) after composition with $X$ and average. For squares, use the analytic mean identity and $W\ge c$. Thus [(4.2.12)](#equation-a-single-weighted-model-the-potential-and-its-mean-gain-3) holds with $\kappa=c/2$.

Each summand has plurisubharmonic logarithm off its zeros. Cauchy–Schwarz for the sum gives $|\partial U|^2\le U{\mathcal L} U$, including zeros by continuity or regularization. The last inequality in [(4.2.11)](#equation-a-single-weighted-model-the-potential-and-its-mean-gain-2) therefore holds as soon as $U\le1$.

The bound [(4.2.10)](#equation-a-single-weighted-model-the-potential-and-its-mean-gain) is independent of the degrees, the number of squares, the supremum of $g$, and the length of the process. Fixed constants on the first two right sides in [(4.2.11)](#equation-a-single-weighted-model-the-potential-and-its-mean-gain-2) can be absorbed by a fixed rescaling of $g$.

<a id="subsection-a-single-weighted-model-two-estimates-from-the-levi-form"></a>

### (vii) Two estimates from the Levi form

For any disk algebra map $Z$ to the closed bidisk set $G=g\circ Z,\ V=U\circ Z$. Then $0\le G_{t\bar t}\le V_{t\bar t}$ and $|G_t|^2,|V_t|^2\le V_{t\bar t}$. We claim

<a id="equation-a-single-weighted-model-two-estimates-from-the-levi-form"></a>

$$
\begin{aligned}
  \int |G-G(0)|^2{\,d}{m_1}&\lesssim\int V{\,d}{m_1}-V(0),\\
  \left|\int b G{\,d}{m_1}\right|&\lesssim\left\|b\right\|_1
                         \qquad(b\in H^1,\ b(0)=0).
 \end{aligned}
\tag{4.2.13}
$$

 Here all Hardy spaces are on one circle. We may dilate $Z$ first and pass to the boundary by uniform convergence.

**Quadratic oscillation.** For small absolute $s>0$, the functions $(2-V)e^{\pm s(G-G(0))}$ are superharmonic. Their complex second derivatives divided by the exponential are at most

$$
-V_{t\bar t}+2sG_{t\bar t}+2s^2|G_t|^2+2s|V_t||G_t|
                   \le(-1+4s+2s^2)V_{t\bar t}.
$$

 Average the two supermean inequalities. Use $2-V\ge1$ and $\cosh u\ge1+u^2/2$ to get the first bound in [(4.2.13)](#equation-a-single-weighted-model-two-estimates-from-the-levi-form).

**An analytic multiplier of zero mean.** Take $d\omega=(2/\pi)\log(1/|t|){\,d} A_{\rm Eucl}$ in Green's formula, so integrating $H_{t\bar t}$ gives the boundary mean minus the central value. For analytic $h\in H^2$,

$$
\int |h|^2 V_{t\bar t}{\,d}\omega\le e\left\|h\right\|_2^2 ,
$$

 because $(e^V|h|^2)_{t\bar t}=e^V(|h'+V_t h|^2+V_{t\bar t}|h|^2)$. Use polynomials first, then Fatou.

For polynomial $b$ with $b(0)=0$, write $b=h k$ by disk factorization with $\left\|h\right\|_2\left\|k\right\|_2=\left\|b\right\|_1$. Green's formula for $bG$ uses $bG_{t\bar t}+b'G_{\bar t}$. For the first term apply the displayed estimate to $h,k$ and use Cauchy–Schwarz. For $b'=h'k+hk'$ use it with $\int |h'|^2{\,d}\omega\le\left\|h\right\|_2^2$ and the analogous estimate for $k$. Approximation proves the second bound in [(4.2.13)](#equation-a-single-weighted-model-two-estimates-from-the-levi-form).

<a id="subsection-a-single-weighted-model-two-pieces-with-strictly-positive-frequencies"></a>

### (viii) Two pieces with strictly positive frequencies

Let $a_0=a(0)$, $d_0=a-a_0$, $t=|a_0|$, and

$$
\Theta_t(s)=\min(|s|,|s|^2/t),\qquad \Theta_0(s)=|s|.
$$

 These functions are comparable to the convex functions $|s|^2/(t+|s|)$, with value zero at $s=0$. A useful estimate is

<a id="equation-a-single-weighted-model-two-pieces-with-strictly-positive-frequencies"></a>

$$
\int\Theta_t(d_0){\,d} m\lesssim_c E_W|a|-t .
\tag{4.2.14}
$$

 Indeed at $p=1$ use $J\lesssim D$ of [§4.2(iii)](#subsection-a-single-weighted-model-truncating-an-analytic-test), by continuity, after scaling the initial value to one. Then use $W\ge c$ and the analytic mean identity for $W-c$. The case $t=0$ is immediate.

Set $Q=W d_0$. Every analytic moment vanishes, so its Fourier support misses $\{(j,k):j\le0,\ k\le0\}$. We use

<a id="equation-a-single-weighted-model-two-pieces-with-strictly-positive-frequencies-2"></a>

$$
\begin{aligned}
 Q&=Q_z+Q_w,\qquad
      \operatorname{supp}\widehat Q_z\subset\{j>0\},\quad
      \operatorname{supp}\widehat Q_w\subset\{k>0\},\\
 \int(\Theta_t(Q_z)+\Theta_t(Q_w)){\,d} m
                  &\lesssim_C\int\Theta_t(d_0){\,d} m .
\end{aligned}
\tag{4.2.15}
$$

 Here both pieces are in $L^2$. To obtain them use the circle operator $T_W d_0$ of [§4.2(xxii)](#subsection-a-single-weighted-model-one-circle-operator-at-two-exponents)–[§4.2(xxiv)](#subsection-a-single-weighted-model-one-estimate-between-the-two-exponents) in the first variable. It matches all negative first frequencies of $Q$ and has the bound in [(4.2.15)](#equation-a-single-weighted-model-two-pieces-with-strictly-positive-frequencies-2). It uses only negative first bands of $W$, multiplied by low passes of $d_0$. Each such band has strictly positive second frequency since $Wm$ represents zero. Thus $T_W d_0$ is strictly positive in the second variable.

The difference $Q-T_W d_0$ has nonnegative first frequencies. Move its zero first-frequency coefficient to $T_W d_0$. This coefficient too has strictly positive second frequencies by the vanishing moments. The averaging preserves the estimate up to an absolute constant by convex comparability. The same comparison controls sums and differences. This proves [(4.2.15)](#equation-a-single-weighted-model-two-pieces-with-strictly-positive-frequencies-2).

**Why move the zero term?** The second estimate of [(4.2.13)](#equation-a-single-weighted-model-two-estimates-from-the-levi-form) requires zero mean along the slice. The move achieves this for both pieces, even when the two coordinates are strongly dependent under the sampling law.

<a id="subsection-a-single-weighted-model-a-constant-independent-of-the-number-of-steps"></a>

### (ix) A constant independent of the number of steps

On each first-variable circle at fixed $w$, split $Q_z/z$ by the analytic truncation in [§4.2(xxiv)](#subsection-a-single-weighted-model-one-estimate-between-the-two-exponents) and multiply back by $z$. We get $Q_z=b_1+b_2$, analytic pieces of zero constant, with

$$
\left\|b_1\right\|_1+t^{-1}\left\|b_2\right\|_2^2
                               \lesssim\int\Theta_t(Q_z){\,d}{m_1}.
$$

 At $t=0$ take just $b_1=Q_z$. Apply [(4.2.13)](#equation-a-single-weighted-model-two-estimates-from-the-levi-form) to $b_1$, and pair $b_2$ with $g(X)-g(X(0,w))$. The quadratic bound and $2uv\le u^2+v^2$ give

$$
\left|\int Q_z\,g(X){\,d}{m_1}\right|\lesssim
   \int\Theta_t(Q_z){\,d}{m_1}+
             t\left(\int U(X){\,d}{m_1}-U(X(0,w))\right).
$$

 Integrate in $w$. The last mean gain is bounded by the full Haar gain by subharmonicity in $w$ at the first center. Only numerical bounds are integrated. Treat $Q_w$ in the other order. By [(4.2.12)](#equation-a-single-weighted-model-the-potential-and-its-mean-gain-3), [(4.2.14)](#equation-a-single-weighted-model-two-pieces-with-strictly-positive-frequencies), [(4.2.15)](#equation-a-single-weighted-model-two-pieces-with-strictly-positive-frequencies-2),

$$
|E_W[(a-a_0)g(X)]|\lesssim E_W|a|-t+t(E_W U(X)-U(x)).
$$

 Constants now depend on $c,C,\kappa$. Also

$$
\begin{aligned}
 0\le E_Wg(X)-g(x)&=\sum_i E_W|A_i(X)-A_i(x)|^2\\
 &\le C\left(\int g(X){\,d} m-g(x)\right)
       \le(C/\kappa)(E_W U(X)-U(x)).
 \end{aligned}
$$

 Use subharmonicity of $U-g$. Consequently the same signed bound holds with left side $|E_W[a g(X)]-a_0 g(x)|$.

Write $U_j=U(Y_j)$, $M_j=\max_{i\le j}|a_i|$. Since $U_j$ is a submartingale in $[0,1]$, summation by parts yields

$$
\sum_j{\mathbb E}[|a_{j-1}|(U_j-U_{j-1})]
 \le {\mathbb E}\sum_j M_{j-1}(U_j-U_{j-1})\le{\mathbb E} M_n.
$$

 By [(4.2.8)](#equation-a-single-weighted-model-a-positive-fraction-of-the-haar-2), $|a_j|^p$ is a submartingale for fixed $p\in[p_*,1)$. Doob's $L^{1/p}$ bound gives ${\mathbb E} M_n\le(1-p)^{-1/p}{\mathbb E}|a_n|$. The other terms telescope. This proves [(4.2.10)](#equation-a-single-weighted-model-the-potential-and-its-mean-gain) for the original tests and hence for their hull by continuity.

<a id="subsection-a-single-weighted-model-many-small-analytic-components"></a>

### (x) Many small analytic components

Fix the sampling bounds $c,C$ and $p_*\le p<q<1$. By [§4.2(v)](#subsection-a-single-weighted-model-a-cusp-that-violates-every-subunit-power), applied at $q$, fix an analytic polynomial $a$ with $a-1\in zw{\mathcal A}$ and a strictly positive trigonometric polynomial origin density $\rho_0$ such that

$$
\int|a|^q\rho_0{\,d} m<1,\qquad
            \beta=\int|a|^p\rho_0{\,d} m<1.
$$

 Let $M_0=\max(1,{\left\|a\right\|_\infty})$. Fix $0<\tau<1/(4M_0)$. Use continuous cutoffs $C_0,D_0$ in $[0,1]$, with $C_0=1$ up to 1 and zero from 2 on, and $D_0=1$ up to $\tau$ and zero from $2\tau$ on.

Take $0<\eta<\tau$ small. Set

$$
n=\lfloor\eta^{-(p+q)/2}\rfloor,\qquad
      \text{choose an integer }l\text{ with }\beta^l\le\eta^{q-p}.
$$

 Use $nl$ independent variables $u_{ij}\in\mathbb T^2$, each with law $\rho_0 m$, in lexicographic order. The following recursion defines continuous functions.

<a id="equation-a-single-weighted-model-many-small-analytic-components"></a>

$$
\begin{aligned}
 C_i&=C_0\Big(\sum_{h<i}|b_{hl}|^p\Big),\qquad b_{i0}=\eta C_i,\\
 D_{ij}&=D_0(|b_{i,j-1}|),\\
 b_{ij}&=b_{i,j-1}(1+D_{ij}(a(u_{ij})-1)),\qquad 1\le j\le l .
 \end{aligned}
\tag{4.2.16}
$$

 Each cutoff depends only on earlier variables. On the whole product torus $|b_{ij}|\le2M_0\tau<1$ and $\sum_i|b_{il}|^p\le3$. Once the running sum exceeds two, every new row starts at zero. Within a row growth stops from modulus $2\tau$ on.

Condition on earlier rows. Until modulus $\tau$ is reached we multiply by $a$ alone. The chance of reaching it is at most $(\eta/\tau)^q$, by stopping the nonnegative supermartingale given by the $q$-th power of the plain product's modulus. On the complement the final $p$-moment contribution is at most $\eta^p\beta^l$. Thus

<a id="equation-a-single-weighted-model-many-small-analytic-components-2"></a>

$$
{\mathbb E}|b_{il}|^p\lesssim_\tau\eta^q,\qquad
               1-{\mathbb E} C_i^2\lesssim_\tau n\eta^q
\tag{4.2.17}
$$

 by Markov's inequality. The key is $n\eta^q\to0$ while $n\eta^p\to\infty$.

<a id="subsection-a-single-weighted-model-turning-the-cutoffs-into-analytic-polynomials"></a>

### (xi) Turning the cutoffs into analytic polynomials

Fix the finite parameters in [(4.2.16)](#equation-a-single-weighted-model-many-small-analytic-components). Approximate each $C_i,D_{ij}$ uniformly by real trigonometric polynomials $C_i',D_{ij}'$ on the same earlier variables, retaining values in $[0,1]$ by product Fejér means. Substitute these approximants directly, without recomputing the cutoffs. By continuity of finite products and [(4.2.17)](#equation-a-single-weighted-model-many-small-analytic-components-2) we can ensure

<a id="equation-a-single-weighted-model-turning-the-cutoffs-into-analytic-polynomials"></a>

$$
\sum_i\left|\eta C_i'\prod_j(1+D_{ij}'(a(u_{ij})-1))\right|^p
            \le4,\qquad \min_i {\mathbb E}(C_i')^2\longrightarrow1 .
\tag{4.2.18}
$$

 The inequality is pointwise. The convergence is as $\eta\downarrow0$.

Substitute $u_{ij}=(z^{m_{ij}},w^{m_{ij}})$ in order. Just before the first substitution in each row choose another integer $k_i$. Form

<a id="equation-a-single-weighted-model-turning-the-cutoffs-into-analytic-polynomials-2"></a>

$$
\begin{aligned}
       A_i&=\eta(zw)^{k_i}C_i',\\
       R_i&=\prod_{j=1}^l
             (1+D_{ij}'(a(z^{m_{ij}},w^{m_{ij}})-1)),\qquad
       f_i=A_iR_i .
 \end{aligned}
\tag{4.2.19}
$$

 Choose $k_i$ large enough to leave both exponents of $A_i$ strictly positive. All earlier exponents in $D_{ij}'$ are known when choosing $m_{ij}$. Since $a-1$ has both exponents strictly positive, each factor in $R_i$ is analytic for large $m_{ij}$.

The density $\rho=\prod_{ij}\rho_0(z^{m_{ij}},w^{m_{ij}})$ is strictly positive and represents zero. Indeed every nonconstant frequency of an origin density is strictly mixed. Make each $m_{ij}$ larger than the sum of all earlier powers times a common integer exceeding all absolute degrees in $\prod\rho_0$ and $(C_i')^2\prod\rho_0$ before substitution. The last nonconstant factor determines both signs in the density. In the other products no nonconstant frequency tuple can become constant. This preserves the expectations in [(4.2.18)](#equation-a-single-weighted-model-turning-the-cutoffs-into-analytic-polynomials) exactly.

By the boundary bounds, the maximum principle and separate subharmonicity,

$$
|A_i|\le\eta,\qquad\sum_i |f_i|^p\le4\qquad\text{on }\overline{{\mathbb D}}^{\,2}.
$$

 The test $g_0=\eta^{p-2}\sum_i|A_i|^2$ has $g_0(0)=0$, is at most $n\eta^p$, and has mean $(1-o(1))n\eta^p$ under $\rho m$.

<a id="subsection-a-single-weighted-model-which-amplitude-is-visible-at-each-radius"></a>

### (xii) Which amplitude is visible at each radius?

We impose further size conditions in the same order as in [§4.2(xi)](#subsection-a-single-weighted-model-turning-the-cutoffs-into-analytic-polynomials). Put $d(z,w)=\min(|z|,|w|)$. Choose integers $N_i\ge2$ strictly increasing, each after $k_i$ and before the $m_{ij}$ of that row. Write

$$
E_i=\{d\le1-1/N_i\}.
$$

 Choose $k_i$ for $i>1$ to make $|A_i|\le2^{-i}\eta$ on $E_{i-1}$, by multiplying the already cleared polynomial by another power of $zw$. The radius in [Figure 4.2.1](#figure-nested-regions-for-the-gradient) belongs to the third region and lies outside the second.

<a id="figure-nested-regions-for-the-gradient"></a>

![The fixed radius lies beyond the first two regions and belongs to the third. All subsequent amplitudes are small there.](../figures/nested-regions-for-the-gradient.svg)

**Figure 4.2.1.** Nested regions in the gradient estimate

After fixing $A_i$, let $L_i\ge1$ bound its complex gradient norm on the closed bidisk. Take $N_i$ so large that

$$
V_i=64 n\eta^{p-2}L_i^2 N_i^{-2}
                         (|z|^{2N_i}+|w|^{2N_i})
                  \quad\text{has}\quad{\left\|V_i\right\|_\infty}\le2^{-i}.
$$

 Outside $E_i$ we have ${\mathcal L} V_i\ge n\eta^{p-2}L_i^2 I$, since both diagonal powers $|z|^{2N_i-2},|w|^{2N_i-2}$ are at least $e^{-2}$ there.

Now choose the $m_{ij}$ of this row so large that on $E_i$

<a id="equation-a-single-weighted-model-which-amplitude-is-visible-at-each"></a>

$$
|f_i|\le2\eta,\qquad
       |\partial(f_i-A_i)|\le e_i,\qquad n\eta^{p-2}e_i^2\le2^{-i}.
\tag{4.2.20}
$$

 Indeed, at each step the new nonconstant part is a fixed Laurent coefficient times $a(z^m,w^m)-1$. Its $C^1$ norm on $E_i$ tends to zero. Both exponents are at least $m$ minus a fixed constant, one coordinate has modulus at most $1-1/N_i$, and differentiation costs only $O(1+m)$ at this step. Choose a sufficiently small tolerance for each of the finitely many factors. No earlier choice needs to be changed.

<a id="subsection-a-single-weighted-model-controlling-the-sum-and-its-first-derivative"></a>

### (xiii) Controlling the sum and its first derivative

Take $\varepsilon>0$ with $n\varepsilon^{p/2}\le1,\ \varepsilon\le\eta^2$. Set

$$
U_i=(|f_i|^2+\varepsilon)^{p/2},\qquad
    U_0=|z|^2+|w|^2+\sum_i (U_i+V_i).
$$

 By the bounds in [§4.2(xi)](#subsection-a-single-weighted-model-turning-the-cutoffs-into-analytic-polynomials) and subadditivity, $0\le U_0\le8$. At points of $E_i$, direct differentiation gives

$$
{\mathcal L} U_i\ge(p/2)^2(|f_i|^2+\varepsilon)^{p/2-1}|\partial f_i|^2
                           \ge c_p\eta^{p-2}|\partial f_i|^2 .
$$

 Together with [(4.2.20)](#equation-a-single-weighted-model-which-amplitude-is-visible-at-each) and the lower bound for ${\mathcal L} V_i$ on the complement, this proves

$$
{\mathcal L} g_0=\eta^{p-2}\sum_i|\partial A_i|^2
                                             \lesssim_p {\mathcal L} U_0 .
$$

 The sum of the error forms from [(4.2.20)](#equation-a-single-weighted-model-which-amplitude-is-visible-at-each) is bounded by a constant times the Levi form of $|z|^2+|w|^2$.

**First derivatives.** At a fixed point put $J=\{i:(z,w)\in E_i\}$. If $J$ is nonempty, all its indices except the first have $|A_i|\le2^{-i}\eta$ there. Hence $\sum_{i\in J}|A_i|^2\le2\eta^2$. By Cauchy–Schwarz for any tangent vector $v$,

$$
\left|\eta^{p-2}\sum_{i\in J}\bar A_i\partial_v A_i\right|^2
                                    \le2\eta^p{\mathcal L} g_0[v].
$$

 For the other indices use $n\eta^2$ in place of $2\eta^2$, then use the lower bounds for ${\mathcal L} V_i$. This part is at most $\eta^p\sum_i{\mathcal L} V_i[v]$. Thus $|\partial g_0|^2\lesssim_p{\mathcal L} U_0$.

Set $U=U_0/8,\ g=g_0/C_p$ for a sufficiently large fixed $C_p$. Conditions [(4.2.11)](#equation-a-single-weighted-model-the-potential-and-its-mean-gain-2) and [(4.2.12)](#equation-a-single-weighted-model-the-potential-and-its-mean-gain-3) hold, with $\kappa=c/2$. As $\eta\downarrow0$,

<a id="equation-a-single-weighted-model-controlling-the-sum-and-its-first"></a>

$$
0\le g\le L=\frac{n\eta^p}{C_p}\to\infty,\qquad
           \int (1-g/L)\rho{\,d} m\to0,\qquad \int g{\,d} m\le1 .
\tag{4.2.21}
$$

 The final inequality follows from plurisubharmonicity of $U-g$ and $g(0)=0$. The signed bound [(4.2.10)](#equation-a-single-weighted-model-the-potential-and-its-mean-gain) stays fixed.

<a id="subsection-a-single-weighted-model-localizing-a-signed-measure"></a>

### (xiv) Localizing a signed measure

For the special tests in [(4.2.21)](#equation-a-single-weighted-model-controlling-the-sum-and-its-first), the Haar and weighted means separate. By itself that observation controls just one pairing for each signed measure. To obtain nullity for the total variation of a measure we need pairings with its complex phase as well.

For a new integer $M$ put $G=g\circ\pi_M,\ V=U\circ\pi_M$. Both [(4.2.11)](#equation-a-single-weighted-model-the-potential-and-its-mean-gain-2) and [(4.2.12)](#equation-a-single-weighted-model-the-potential-and-its-mean-gain-3) persist, by composition and the description of the potential in [§4.2(vi)](#subsection-a-single-weighted-model-the-potential-and-its-mean-gain). Each component in the squared norm $G$ has a factor $(zw)^M$. The divided vector has boundary norm at most $\sqrt L$. By the maximum principle

<a id="equation-a-single-weighted-model-localizing-a-signed-measure"></a>

$$
G(z,w)\le L|zw|^{2M}.
\tag{4.2.22}
$$

 For an analytic polynomial $h$ with ${\left\|h\right\|_\infty}+{\left\|\partial h\right\|_\infty}\le D$, the function $G|h|^2$ is again a sum of analytic squares. The product rule gives

$$
\begin{aligned}
 {\mathcal L}(G|h|^2)&\le2D^2({\mathcal L} G+G I),\\
 |\partial(G|h|^2)|^2&\le 2D^4(|\partial G|^2+G^2 I).
 \end{aligned}
$$

 If $M\ge L\ge1$, both $G I$ and $G^2 I$ are bounded by ${\mathcal L}(|z|^{2M}+|w|^{2M})$ by [(4.2.22)](#equation-a-single-weighted-model-localizing-a-signed-measure). Apply [(4.2.10)](#equation-a-single-weighted-model-the-potential-and-its-mean-gain) after a fixed rescaling depending on $D$, with potential $(V+|z|^{2M}+|w|^{2M})/3$.

Every trigonometric monomial on the distinguished boundary is a product of one analytic monomial and the conjugate of another. Polarization now gives

<a id="equation-a-single-weighted-model-localizing-a-signed-measure-2"></a>

$$
\sup_{\sigma\in\mathcal S_{c,C}}\left|\int bG{\,d}\sigma\right|
              \le C'(c,C,\deg b)
           \quad\text{for each trigonometric monomial } b.
\tag{4.2.23}
$$

 This estimate is independent of $L,M$.

At stage $j\ge2$ choose $c=1/j,\ C=j$. Take $L_j\ge2^j$ so large that [(4.2.23)](#equation-a-single-weighted-model-localizing-a-signed-measure-2) divided by $L_j$ is at most $2^{-j}$ for every monomial of degree through $j$, and that the weighted deficit in [(4.2.21)](#equation-a-single-weighted-model-controlling-the-sum-and-its-first) is at most $2^{-j}$. Then take $M_j\ge L_j$ as large as needed for the frequency choices in [§4.2(xv)](#subsection-a-single-weighted-model-a-set-missed-by-every-signed-hull).

<a id="subsection-a-single-weighted-model-a-set-missed-by-every-signed-hull"></a>

### (xv) A set missed by every signed hull

Start with density one. At separation stage $j$, multiply by $\rho_j\circ\pi_{M_j}$ and record $B_j=G_j/L_j$, with $G_j,V_j$ as in [§4.2(xiv)](#subsection-a-single-weighted-model-localizing-a-signed-measure). Between these stages we may insert further strictly positive polynomial origin densities.

Every nonconstant frequency of a new factor must be strictly mixed, with both absolute indices larger than the degree of the entire earlier product plus a growing integer $H$. We can require $H$ to exceed any finite list of previous test degrees. Then the change in density has only strictly mixed frequencies of both absolute indices $>H$. Every finite product represents zero. Every Fourier coefficient stabilizes, giving a unique weak probability limit $\nu\in\mathcal P_0$.

Just after the separation stage, the integral of $B_j$ equals $\int (g_j/L_j)\rho_j{\,d} m$. The earlier product has degree less than $M_j$ and mean one. Record $\deg B_j$ for all future restrictions. Thus $\sum_j\int(1-B_j){\,d}\nu<\infty$. Take

$$
E=\{\lim_j B_j=1\}.
$$

 Then $\nu(E)=1$. For any fixed $\sigma\in\mathcal S_{c,C}$, [(4.2.23)](#equation-a-single-weighted-model-localizing-a-signed-measure-2) gives $\int b B_j{\,d}\sigma\to0$ for every trigonometric polynomial $b$, by eventual membership in $\mathcal S_{1/j,j}$. Since $0\le B_j\le1$, density in $L^1(|\sigma|)$ extends this to the conjugate of $d\sigma/d|\sigma|$. Hence $\int B_j{\,d}|\sigma|\to0$. Fatou proves [(4.2.5)](#equation-a-single-weighted-model-a-common-exceptional-set-2).

For a Jensen law at $x$ use $V_j-G_j$, which is plurisubharmonic. By [(4.2.22)](#equation-a-single-weighted-model-localizing-a-signed-measure),

$$
\int B_j{\,d}\lambda\le |x_1x_2|^{2M_j}+1/L_j.
$$

 This tends to zero if $x\notin\mathbb T^2$. Finally,

$$
u=\sum_j(V_j-1-G_j)/L_j
$$

 is a decreasing limit of continuous plurisubharmonic functions. It is finite in the open bidisk by [(4.2.22)](#equation-a-single-weighted-model-localizing-a-signed-measure). At any point of $E$ the boundary series diverges to minus infinity. Every finite partial sum bounds $u$ above and is continuous at the point. This proves the asserted unrestricted limit and [Theorem 4.2.2](#theorem-a-common-exceptional-set), subject only to the promised insertions.

<a id="subsection-a-single-weighted-model-two-limits-that-preserve-the-projection-norm"></a>

### (xvi) Two limits that preserve the projection norm

Let $P_\lambda$ be orthogonal projection onto $\mathcal H_\lambda$ and write $p_\lambda(b)=\left\|P_\lambda b\right\|_\lambda$. Our target is the following transfer for every continuous $b$:

<a id="equation-a-single-weighted-model-two-limits-that-preserve-the-projection"></a>

$$
\left\|T_j b\right\|_\nu\to\left\|b\right\|_\lambda,\qquad
           p_\nu(T_j b)\to p_\lambda(b).
\tag{4.2.24}
$$

 For $\lambda\in\mathcal P_0$ we can take $T_j b=b\circ\pi_{M_j}$. For arbitrary $\lambda$ we use $T_j b=e_j b$ as in [(4.2.2)](#equation-a-single-weighted-model-2). Here $j$ indexes a new subsequence chosen for $\lambda$.

For continuous $b$, $p_\lambda(b)$ is the supremum of $|\langle G,b\rangle_\lambda|/\left\|G\right\|_\lambda$ over analytic polynomials with nonzero norm. Use the first argument linear. This gives lower semicontinuity under weak convergence. Below are two matching upper bounds.

**Smoothing.** Approximate any $\lambda$ by convolution with product Fejér kernels and a vanishing mixture of Haar. For a rotation $\gamma$ of the torus,

$$
|\langle G\circ\gamma,b\circ\gamma\rangle_\lambda|
           \le\left\|G\circ\gamma\right\|_\lambda\,p_\lambda(b\circ\gamma).
$$

 Average by the convolution law and use Cauchy–Schwarz. The new projection norm is at most the quadratic mean of $p_\lambda(b\circ\gamma)$, tending to $p_\lambda(b)$ by uniform continuity. This also preserves origin representation when present.

**A distant mixed tail.** Fix a strictly positive polynomial origin density $A_0$. Let $\theta\in\mathcal P_0$ have both absolute indices $>H$ at all nonconstant frequencies. Then, uniformly in such $\theta$,

<a id="equation-a-single-weighted-model-two-limits-that-preserve-the-projection-2"></a>

$$
p_{A_0\theta}(b)\to p_{A_0m}(b)
                           \qquad(H\to\infty).
\tag{4.2.25}
$$

 Weak convergence holds by the frequency gaps. The orthogonal complement for $A_0m$ is the closure of $u/A_0$ with $u$ trigonometric supported off the nonnegative quadrant, by equivalence of norms. Each such function stays orthogonal for $A_0\theta$ when $H>\deg u$. Indeed $\int G\bar u{\,d}\theta=0$ since any nonconstant mixed frequency of $\theta$ has a positive index too large to cancel. Bound the projection by $\left\|b-u/A_0\right\|_{A_0\theta}$, pass to the upper limit, and take the infimum.

<a id="subsection-a-single-weighted-model-preserving-a-test-with-target-one"></a>

### (xvii) Preserving a test with target one

Let $A_0$ be the strictly positive polynomial density of the finite product constructed so far. Suppose $W$ is another strictly positive trigonometric polynomial probability density, with $Wm\in\mathcal P_0$. Choose $M$ larger than $\deg A_0$ and large enough for all earlier frequency restrictions. Multiply by $W\circ\pi_M$ to obtain $\lambda'=A_0(W\circ\pi_M)m$. We have exactly

<a id="equation-a-single-weighted-model-preserving-a-test-with-target-one"></a>

$$
\left\|b\circ\pi_M\right\|_{\lambda'}=\left\|b\right\|_{Wm},\qquad
          p_{\lambda'}(b\circ\pi_M)=p_{Wm}(b).
\tag{4.2.26}
$$

 The $M^2$ roots over each pair have conditional weights $A_0/M^2$. These sum to one by the degree restriction. Their weighted average of an analytic polynomial $G$ keeps the coefficients of $A_0G$ at pairs of multiples of $M$, dividing the exponents by $M$. No negative multiples occur.

Thus conditional expectation is contractive and preserves analyticity. Testing against arbitrary analytic polynomials gives one projection inequality. Testing with $G=g\circ\pi_M$ gives the other.

**The other insertion.** If $Wm$ does not represent zero, direct multiplication would spoil the required frequency support. We instead introduce an extra pair of powers, using the two signs from [§4.1](#section-one-representing-measure). The minus sign carries the desired norm. The plus sign forces two weak limits to agree after a change of sign, making their common value analytic in both variables.

Keep $A_0$ fixed and let $W$ now be any strictly positive trigonometric polynomial probability density. For $\varepsilon\downarrow0$, choose a real trigonometric polynomial $0<r<1$ with

$$
W_\varepsilon=A_0(1-r)/\varepsilon\longrightarrow W
                                     \quad\text{uniformly}.
$$

 Approximate $1-\varepsilon W/A_0$ within $o(\varepsilon)$. For each $\varepsilon$ take a finite $L$ so large that

$$
1+2\Re\sum_{k=1}^L r^k t^k\ge(1-r)/4
                                   \qquad (|t|=1) .
$$

 This is possible by uniform convergence to the Poisson kernel whose minimum is $(1-r)/(1+r)$.

<a id="subsection-a-single-weighted-model-two-signs-and-two-weak-limits"></a>

### (xviii) Two signs and two weak limits

Set $t=z^N\bar w^N$, $P=1+2\Re\sum_{k=1}^L r^k t^k$, $\lambda'=A_0 Pm$, $Q_\pm=z^N\pm w^N$ and $e=Q_-/\sqrt{2\varepsilon}$. Take $N$ so large that $N$ minus the degrees of the coefficients $A_0 r^k$ and $r^k$ tends to infinity, subject also to the earlier restrictions. Thus $P$ itself is an admissible strictly positive origin factor.

For each fixed trigonometric polynomial $b$ and all analytic polynomials $Y$, eventually

<a id="equation-a-single-weighted-model-two-signs-and-two-weak-limits"></a>

$$
\begin{aligned}
   \langle Y,Q_\pm b\rangle_{\lambda'}
      &=\langle \bar z^N Y\pm\bar w^N Y,A_0(1\pm r)b\rangle_m,\\
   \left\|Q_\pm b\right\|_{\lambda'}^2&=2\int A_0(1\pm r)|b|^2{\,d} m .
 \end{aligned}
\tag{4.2.27}
$$

 In $P\bar z^N$ only $\bar z^N+r\bar w^N$ can survive in the first pairing. Every other term has some positive index at least $N$ before the coefficient shifts. Interchange $z,w$ for the other summand. For the second identity use $|Q_\pm|^2=2\pm(t+\bar t)$. The size condition on $N$ is independent of the degree of $Y$.

We obtain $\left\|eb\right\|_{\lambda'}\to\left\|b\right\|_{Wm}$, and $\int e b{\,d}\lambda'\to0$ by the same support restrictions. Testing with $Y=eG$ gives the lower bound for $p_{\lambda'}(eb)$. For the upper bound take analytic polynomial tests $Y$ of norm at most one approaching the supremum along a sequence realizing the upper limit.

Put $Y'=\sqrt{2\varepsilon}Y$. Since $A_0 P\ge\varepsilon W_\varepsilon/4$, these functions are bounded in ordinary $L^2$. Pass to a further subsequence with

$$
\bar z^N Y'\rightharpoonup U,\qquad
             \bar w^N Y'\rightharpoonup V .
$$

 The plus identity for $Y'$ gives $U+V=0$, since the left pairing tends to zero for every fixed trigonometric test and $A_0(1+r)\to2A_0$ uniformly. The first weak limit is analytic in $w$, the second in $z$. Hence $U$ is analytic in both.

<a id="subsection-a-single-weighted-model-choosing-all-the-tests-in-one-construction"></a>

### (xix) Choosing all the tests in one construction

For every fixed trigonometric test $b$, the minus identity in [(4.2.27)](#equation-a-single-weighted-model-two-signs-and-two-weak-limits) gives

$$
\langle Y,e b\rangle_{\lambda'}
      =\tfrac12\langle\bar z^N Y'-\bar w^N Y', W_\varepsilon b\rangle_m
              \longrightarrow \langle U,b\rangle_{Wm}.
$$

 Cauchy–Schwarz and the norm limit for $eb$ yield $\left\|U\right\|_{Wm}\le1$. This proves the upper projection bound, so altogether

<a id="equation-a-single-weighted-model-choosing-all-the-tests-in-one"></a>

$$
\left\|eb\right\|_{\lambda'}\to\left\|b\right\|_{Wm},\qquad
 p_{\lambda'}(eb)\to p_{Wm}(b),\qquad
                 \int eb{\,d}\lambda'\to0 .
\tag{4.2.28}
$$

 Uniform approximation extends this to every continuous $b$.

**Choosing a countable list.** Use countably many trigonometric tests dense in the uniform norm, including one. In each of the two classes of probabilities, take a countable list of strictly positive trigonometric polynomial densities dense for simultaneous convergence of the measures and projection norms on these tests. This is possible by the smoothing in [§4.2(xvi)](#subsection-a-single-weighted-model-two-limits-that-preserve-the-projection-norm) and second countability of the product of the weak probability space with countably many scalar values.

**Inserting the list.** Between consecutive separation stages in [§4.2(xv)](#subsection-a-single-weighted-model-a-set-missed-by-every-signed-hull), insert one factor of each type, repeating each listed density infinitely often. At the $j$-th insertion of each type impose [(4.2.26)](#equation-a-single-weighted-model-preserving-a-test-with-target-one) or [(4.2.28)](#equation-a-single-weighted-model-choosing-all-the-tests-in-one) within $1/j$ for the first $j$ tests. The preceding density $A_0$ is fixed *before* these choices.

After each insertion increase the future frequency restriction so [(4.2.25)](#equation-a-single-weighted-model-two-limits-that-preserve-the-projection-2), and ordinary norm and mean convergence, preserve the finitely many transferred tests within another $1/j$. This works for the limiting tail itself. Every new minimum absolute mixed index exceeds the sum of earlier degrees plus the recorded restrictions. Hence each future tail product represents zero with the required gaps, as does its weak limit. Multiplying that limit by the given finite density gives the final law.

Every $\lambda$ of the appropriate class is a simultaneous limit along a subsequence of insertions. This proves [(4.2.24)](#equation-a-single-weighted-model-two-limits-that-preserve-the-projection) on the countable tests and then on all continuous functions since $\left\|T_j 1\right\|_\nu$ stays bounded. In the second case $\int e_j b{\,d}\nu\to0$ for all continuous $b$ proves weak convergence to zero also after multiplication by any fixed continuous function.

<a id="subsection-a-single-weighted-model-passing-from-projections-to-residuals"></a>

### (xx) Passing from projections to residuals

For $f\in{\mathcal A}$, let $M_f^\lambda$ denote multiplication on $\mathcal H_\lambda$, using the row version for a row $F$. The exact dual formula is

<a id="equation-a-single-weighted-model-passing-from-projections-to-residuals"></a>

$$
b_K(F,\lambda;h)=
     \sup_{\substack{x\in\mathcal H_\lambda\\ \left\|x\right\|_\lambda\le1}}
       \big(\Re\langle h,x\rangle_\lambda
              -K\left\|(M_F^\lambda)^*x\right\|_\lambda\big).
\tag{4.2.29}
$$

 Indeed project $h$ onto the weakly compact image of the closed column ball and use the normalized residual. At zero distance take $x=0$. Analytic polynomial tests suffice by density and scaling. Likewise one can use polynomial competitors in the original infimum.

For the maps $T_j$ in [(4.2.24)](#equation-a-single-weighted-model-two-limits-that-preserve-the-projection), multiplication by $a\in{\mathcal A}$ intertwines with multiplication by $a\circ\pi_{M_j}$ in the first case, and by $a$ itself in the second. Transfer a fixed analytic polynomial $x$ in [(4.2.29)](#equation-a-single-weighted-model-passing-from-projections-to-residuals) by $T_j$, scaling to the unit ball if needed. The first term converges by polarization. For the other use [(4.2.24)](#equation-a-single-weighted-model-two-limits-that-preserve-the-projection) entrywise, since

$$
(M_f^\lambda)^*x=P_\lambda(\bar f x).
$$

 This proves the lower limit for the transferred residuals. For the reverse limit transfer any fixed polynomial competitor and use the same scaling to budget. At $K=0$ use just the zero column. We get [(4.2.2)](#equation-a-single-weighted-model-2) and, for every $\lambda\in\mathcal P_0$, a sequence with

$$
b_K(F\circ\pi_{M_j},\nu;h\circ\pi_{M_j})\longrightarrow b_K(F,\lambda;h).
$$

 For every other integer $M\ge1$, pulling back polynomial competitors from the image law gives

$$
b_K(F\circ\pi_M,\nu)\le b_K(F,(\pi_M)_*\nu).
$$

 The image still represents zero. This proves [(4.2.1)](#equation-a-single-weighted-model), and its right side is unchanged on replacing the limit superior by the supremum.

The sum of projection errors at different budgets is never used. For any fixed $\lambda$, the transfers in [(4.2.24)](#equation-a-single-weighted-model-two-limits-that-preserve-the-projection) work for all $F,K,h$, and each competitor or dual vector is held fixed until after the limit.

<a id="subsection-a-single-weighted-model-essential-minimum-modulus"></a>

### (xxi) Essential minimum modulus

For a bounded operator $T$ define

$$
\gamma_{\rm ess}(T)=\sup_{\dim E<\infty}
                       \inf_{x\perp E,\ {\left\|x\right\|}=1}{\left\|Tx\right\|}.
$$

 Take any fixed algebra row satisfying [(4.2.3)](#equation-a-single-weighted-model-3), and write

$$
{C_{\rm inv}}(F)=\inf_{G\in\mathcal A^d,\ FG=1}{\left\|G\right\|_\infty}.
$$

 Then our exceptional measure retains the full inverse norm identity of [§4.1](#section-one-representing-measure).

<a id="equation-a-single-weighted-model-essential-minimum-modulus"></a>

$$
\boxed{\ {C_{\rm inv}}(F)=1/\gamma_{\rm ess}((M_F^\nu)^*)\ }.
\tag{4.2.30}
$$

 The individual row has some algebra inverse by the maximal ideal theorem. Its multiplication operator is a right inverse and gives the lower bound for the essential minimum modulus.

For the other direction let $\gamma=\gamma_{\rm ess}((M_F^\nu)^*)>0$. For every probability $\lambda$, unit polynomial tests on $\mathcal H_\lambda$ transfer by [(4.2.24)](#equation-a-single-weighted-model-two-limits-that-preserve-the-projection) with the fixed row to asymptotically unit vectors weakly converging to zero. Their adjoint norms converge as in [§4.2(xx)](#subsection-a-single-weighted-model-passing-from-projections-to-residuals). Projecting away any fixed finite-dimensional space proves

$$
\left\|(M_F^\lambda)^*x\right\|_\lambda
                                   \ge\gamma\left\|x\right\|_\lambda.
$$

 By [(4.2.29)](#equation-a-single-weighted-model-passing-from-projections-to-residuals) this gives a solution of $FG=1$ of norm at most $1/\gamma$ in $\mathcal H_\lambda^d$. Algebra solutions attain arbitrarily close costs. Approximate the column by polynomials and correct the residual with a fixed algebra inverse of this one row.

The supremum over all probabilities of these exact costs equals ${C_{\rm inv}}(F)$. Indeed the continuous real majorants of squared lengths of exact algebra solutions form a convex upward set by pointwise convexity. For $s<{C_{\rm inv}}(F)^2$ separate it from the open convex set of continuous functions with maximum below $s$. Upward closure makes the separating functional positive. Normalize to get a probability with all squared costs at least $s$. This proves [(4.2.30)](#equation-a-single-weighted-model-essential-minimum-modulus).

**Scope.** Small essential gaps have therefore survived every restriction imposed to construct $\nu$. A uniform positive lower bound in [(4.2.30)](#equation-a-single-weighted-model-essential-minimum-modulus), at fixed row length and fixed closed-bidisk gap, is the missing estimate for exact division.

<a id="subsection-a-single-weighted-model-one-circle-operator-at-two-exponents"></a>

### (xxii) One circle operator at two exponents

Here are details of the splitting adapted from [§20.4(iii)](stochastic-tests-and-representing-laws.md#subsection-analytic-moments-along-successive-transitions-matching-an-exterior-product). For a smooth even cutoff $\chi$, one on $[-1,1]$ and zero outside $(-2,2)$, write $S_L$ for the Fourier multiplier $\chi(n/L)$. Use $L=1,2,4,\ldots$. Write $D_L$ for any fixed smooth multiplier $d(n/L)$ compactly supported away from zero. With normalized angles and $\eta_L(x)=L(1+L|x|)^{-4}$,

<a id="equation-a-single-weighted-model-one-circle-operator-at-two-exponents"></a>

$$
\sum_L\left\|D_L u\right\|_2^2\lesssim\left\|u\right\|_2^2,\qquad
 \sum_L\int |S_{\alpha L}u|^2 |D_L k|^2{\,d}{m_1}
                  \lesssim_\alpha\left\|u\right\|_2^2\left\|k\right\|_\infty^2 .
\tag{4.2.31}
$$

 The second bound also holds with $|D_L k|$ replaced by $\eta_L*|D_L k|$.

The first estimate follows by bounded overlap. All smooth kernels here are bounded by a constant times $\eta_L$, by four summations by parts and the trivial $O(L)$ estimate. For an arc $I$,

$$
\sum_{1/L\le|I|}\int_I |D_L k|^2{\,d}{m_1}
                                  \lesssim |I|\left\|k\right\|_\infty^2.
$$

 Apply the first sum to $k\mathbf 1_{2I}$. The rest is bounded pointwise on $I$ by $O((L|I|)^{-3}{\left\|k\right\|_\infty})$. For the convolved version use $(\eta_L*|D_L k|)^2\lesssim\eta_L*|D_L k|^2$, the arc estimate on $2I$, and the same tail bound outside. If $|x-y|\le1/L$ then $|S_{\alpha L}u(x)|\lesssim_\alpha{\mathcal M} u(y)$ by summing the kernel on doubled arcs, with ${\mathcal M}$ the arc maximal function. Use the arc estimate on components of $\{{\mathcal M} u>s/C_\alpha\}$ and integrate against $2s{\,d} s$. The quadratic maximal inequality yields [(4.2.31)](#equation-a-single-weighted-model-one-circle-operator-at-two-exponents).

Let $\Delta_L$ have multiplier $\mathbf 1_{\{n<0\}}(\chi(n/L)-\chi(2n/L))$. For bounded $k$, set

$$
T_k a=\sum_L (S_{2L}a)\Delta_L k .
$$

 For analytic $a$ this matches every strictly negative frequency of $ak$. Indeed the differences telescope on the negative frequencies, and $|n|\le2L$ on the support of $\Delta_L$, so only retained frequencies of $a$ can contribute to negative output.

<a id="subsection-a-single-weighted-model-low-frequencies-and-the-overlapping-terms"></a>

### (xxiii) Low frequencies and the overlapping terms

For $s=1,2$ we have

<a id="equation-a-single-weighted-model-low-frequencies-and-the-overlapping-terms"></a>

$$
\left\|T_k a\right\|_s\lesssim{\left\|k\right\|_\infty}\left\|a\right\|_s
                       \qquad(a\in H^s).
\tag{4.2.32}
$$

 Work with finite sums first. Put $A_L=S_{L/32}$, $B_L=S_{4L}$, $E_L=B_L-A_L$.

**The quadratic bound.** With $A_L a$ instead of $S_{2L}a$, the output has bounded overlap of frequencies. Apply [(4.2.31)](#equation-a-single-weighted-model-one-circle-operator-at-two-exponents). Pair the remaining sum bilinearly with $g\in L^2$. Only $S_{8L}g$ is needed since the absolute output frequencies are at most $6L$. Apply Cauchy–Schwarz to $(S_{2L}-A_L)a$ and $(S_{8L}g)\Delta_L k$, using both estimates in [(4.2.31)](#equation-a-single-weighted-model-one-circle-operator-at-two-exponents).

**The first-moment bound.** Write $a=bc$ by disk factorization, $\left\|b\right\|_2\left\|c\right\|_2=\left\|a\right\|_1$. Nonnegative frequencies give the exact identity

$$
S_{2L}(bc)=(A_L b)(A_L c)
       +S_{2L}\big((E_L b)(B_L c)+(A_L b)(E_L c)\big).
$$

 Indeed $B_L$ is one through $4L$, and the two low factors already have product frequencies below $2L$.

Pair the first term times $\Delta_L k$ against $g\in L^\infty$. Only frequencies of $g$ in $[3L/8,2L]$ occur. Insert a smooth cutoff $\widetilde D_L$ equal to one there, supported on $[L/4,3L]$. Apply Cauchy–Schwarz and [(4.2.31)](#equation-a-single-weighted-model-one-circle-operator-at-two-exponents) to the two factors $(A_L b)\Delta_L k$ and $(A_L c)\widetilde D_L g$.

For the term with $E_L b$ the sum of absolute integrals is at most

$$
C\sum_L\int |E_L b|\,|B_L c|\,(\eta_L*|\Delta_L k|){\,d}{m_1}
                       \lesssim\left\|b\right\|_2\left\|c\right\|_2{\left\|k\right\|_\infty}
$$

 by [(4.2.31)](#equation-a-single-weighted-model-one-circle-operator-at-two-exponents). The last term uses the same argument with $A_L b$ and $E_L c$. This proves the uniform bounds. For polynomial $a$ the late terms telescope in $L^2$, so density gives convergence and [(4.2.32)](#equation-a-single-weighted-model-low-frequencies-and-the-overlapping-terms) on both spaces. The two operators agree on $H^2$.

<a id="subsection-a-single-weighted-model-one-estimate-between-the-two-exponents"></a>

### (xxiv) One estimate between the two exponents

Take $a\in H^2$ and $t>0$. Let $H$ be analytic with real part the Poisson extension of $\max(1,|a|/t)$, with real value at zero. Write $\phi=1/H$. Then $|\phi|\le1$ and $|a\phi|\le\min(|a|,t)$ on the boundary. Moreover,

$$
\left\|1-\phi\right\|_2^2\le2(1-\phi(0))
                       \le(2/t)\int_{\{|a|>t\}} |a|{\,d}{m_1}.
$$

 Thus $a_2=a\phi,\ a_1=a(1-\phi)$ satisfy

<a id="equation-a-single-weighted-model-one-estimate-between-the-two-exponents"></a>

$$
\left\|a_1\right\|_1+t^{-1}\left\|a_2\right\|_2^2
                           \lesssim \int \Theta_t(a){\,d}{m_1} .
\tag{4.2.33}
$$

 For the first norm use the trivial bound on $|a|>t$. On the rest use Cauchy–Schwarz with the preceding inequality, followed by the arithmetic-geometric mean inequality. For the second norm use the pointwise bound.

Since $\Theta_t(u+v)\le4(\Theta_t(u)+\Theta_t(v))$, [(4.2.32)](#equation-a-single-weighted-model-low-frequencies-and-the-overlapping-terms) at the two exponents gives, for ${\left\|k\right\|_\infty}\le C$,

<a id="equation-a-single-weighted-model-one-estimate-between-the-two-exponents-2"></a>

$$
\int\Theta_t(T_k a){\,d}{m_1}
   \le4\big(\left\|T_k a_1\right\|_1+t^{-1}\left\|T_k a_2\right\|_2^2\big)
                  \lesssim_C \int\Theta_t(a){\,d}{m_1} .
\tag{4.2.34}
$$

 At $t=0$ this is just the first-moment bound in [(4.2.32)](#equation-a-single-weighted-model-low-frequencies-and-the-overlapping-terms).

For [(4.2.15)](#equation-a-single-weighted-model-two-pieces-with-strictly-positive-frequencies-2) apply [(4.2.34)](#equation-a-single-weighted-model-one-estimate-between-the-two-exponents-2) to the first-variable slices of $d_0$ with $k=W$. The partial sums converge in $L^2$ of the product torus by the uniform quadratic bounds and density. Indeed for analytic polynomial input the late first-variable frequencies telescope, and the quadratic norm of the resulting tail tends to zero also in the product. This justifies the frequency support arguments in [§4.2(viii)](#subsection-a-single-weighted-model-two-pieces-with-strictly-positive-frequencies). Integration of [(4.2.34)](#equation-a-single-weighted-model-one-estimate-between-the-two-exponents-2) gives the required bound.

The splitting [(4.2.33)](#equation-a-single-weighted-model-one-estimate-between-the-two-exponents) is one-dimensional. The distinct interpolation input in [§4.2(iii)](#subsection-a-single-weighted-model-truncating-an-analytic-test) acts in two variables and uses an exponent below one. The proof uses each in its stated range.

<a id="subsection-a-single-weighted-model-what-the-separation-proves"></a>

### (xxv) What the separation proves

Let $g,\rho,L$ be the finite tests in [(4.2.21)](#equation-a-single-weighted-model-controlling-the-sum-and-its-first) with fixed sampling bounds. For a gapped row in [(4.2.3)](#equation-a-single-weighted-model-3) let $d_{\mathcal A}$ be uniform distance of a continuous row on the torus from analytic algebra rows. Then

<a id="equation-a-single-weighted-model-what-the-separation-proves"></a>

$$
\begin{aligned}
  2d_{\mathcal A}(gF)&\ge\left|\int gF(\rho-1){\,d} m\right|\\
           &\ge L|F(0)|-\int (L-g)\rho{\,d} m-\int g{\,d} m\\
           &\ge (\delta-o(1))L-1 .
 \end{aligned}
\tag{4.2.35}
$$

 The signed density annihilates the algebra and has first norm at most two. The other inequalities use $0\le g\le L$, the origin moments and [(4.2.21)](#equation-a-single-weighted-model-controlling-the-sum-and-its-first). In particular, these separating tests retain large distance even after multiplication by any gapped row. They do not themselves give a counterexample to corona division.

The issue for the bidisk is to obtain a uniform bound in [(4.2.30)](#equation-a-single-weighted-model-essential-minimum-modulus). The weaker question of uniform quadratic approximation for the origin laws is exactly the large-budget limit in [(4.2.1)](#equation-a-single-weighted-model) after the supremum over the relevant rows. A zero limit for the quadratic error alone does not supply the strict inequality needed by the slice argument.

**Interpolation and related results.** The interpolation input is due to V. Borovitskiy, *K-closedness of weighted Hardy spaces on the two-dimensional torus* [[4]](../references.md#ref-borovitskiy), arXiv:1707.05239v2, Theorem 4, p. 5. We use the unweighted instance with exponents $1/2,2$. Other standard tools used here include disk Hardy factorization, Green's formula, the maximal inequality and Hilbert space duality.

The construction uses the process laws of [§20.4](stochastic-tests-and-representing-laws.md#section-analytic-moments-along-successive-transitions) and the two-sign tests of [§4.1](#section-one-representing-measure). The measure here also satisfies [(4.2.5)](#equation-a-single-weighted-model-a-common-exceptional-set-2) and [(4.2.24)](#equation-a-single-weighted-model-two-limits-that-preserve-the-projection), without a Fourier decay hypothesis. Compare the multiplier test in [§17.6(iv)](analytic-disks-and-extensions.md#subsection-disk-tests-with-bounded-levi-control-the-additional-lower-bound-survives) with [(4.2.35)](#equation-a-single-weighted-model-what-the-separation-proves).

<a id="section-the-limits-of-signed-process-laws"></a>

## 4.3. The limits of signed process laws

The support of the universal measure can be chosen to be null for all the signed process laws with fixed sampling bounds. A fractional Jensen inequality gives the separation. The constructions distinguish approximation of a weighted analytic space from approximation of the underlying probability by those processes.

<a id="theorem-fractional-means-separate-process-laws-from-origin-measures"></a>

### Theorem 4.3.1. Fractional means separate process laws from origin measures

Write $A=A(\mathbb D^2)$, and let $m$ be product Haar probability. Use the definition of analytic processes in [§20.4(i)](stochastic-tests-and-representing-laws.md#subsection-analytic-moments-along-successive-transitions-analyticity-along-the-process), [§20.4(xii)](stochastic-tests-and-representing-laws.md#subsection-analytic-moments-along-successive-transitions-an-endpoint-division-estimate). The conclusions below concern the **positive image laws**, including weak limits and positive mixtures. The final test of [§20.4](stochastic-tests-and-representing-laws.md#section-analytic-moments-along-successive-transitions) also allows an analytic scalar process with zero starting value as a complex multiplier. That larger question is addressed separately.

<a id="part-fractional-means-separate-process-laws-from-a-restriction-uniform-in-the-number-of-transitions"></a>

#### (i) A restriction uniform in the number of transitions

Fix $0<c\le1\le C<\infty$. There is $p_*<1$, depending only on $c,C$, such that for every $p_*\le p\le1$ and every origin probability $W\,dm,\ c\le W\le C$,

<a id="equation-fractional-means-separate-process-laws-from-origin-a-restriction-uniform-in-the-number"></a>

$$
\boxed{\quad
 \int |a|^p W\,dm-|a(0)|^p\ \ge\
       \tfrac c2\left(\int |a|^p\,dm-|a(0)|^p\right)
                      \qquad(a\in A).\quad}
\tag{4.3.1}
$$

 We write $0$ for $(0,0)$. Thus every analytic process of bidisk points starting at zero, with these fixed bounds on each sampling law, has terminal probability $\mu$ satisfying

<a id="equation-fractional-means-separate-process-laws-from-origin-a-restriction-uniform-in-the-number-2"></a>

$$
\int |a|^p\,d\mu\ge |a(0)|^p.
\tag{4.3.2}
$$

 Apply [(4.3.1)](#equation-fractional-means-separate-process-laws-from-origin-a-restriction-uniform-in-the-number) at each history to the composition with the point map, then use conditional expectation. The right side of [(4.3.1)](#equation-fractional-means-separate-process-laws-from-origin-a-restriction-uniform-in-the-number) is nonnegative by the disk submean inequality twice. [(4.3.2)](#equation-fractional-means-separate-process-laws-from-origin-a-restriction-uniform-in-the-number-2) passes to probabilities in the weak closed convex hull.

Here is a proof of [(4.3.1)](#equation-fractional-means-separate-process-laws-from-origin-a-restriction-uniform-in-the-number) using one published interpolation input. Use V. Borovitskiy, *K-closedness of weighted Hardy spaces on the two-dimensional torus*, Theorem 4, p. 5 [[4]](../references.md#ref-borovitskiy), with both weights one, lower exponent $r=1/2$, upper exponent 2. In the notation here this says that whenever $u\in A$ is split into $L^r$ and $L^2$ parts, it has a split $u=v+w$ with $v\in H^r,\ w\in H^2$ and their respective quasinorms at most a fixed multiple of those of the given parts. The spaces on this use of the theorem are closures of analytic polynomials. In particular $w$ has zero pairing against every bounded density annihilating $A$.

Let $3/4\le p<1$, and define

$$
D=\int|a|^p\,dm-1,\quad u=a-1,\quad
  J=\int \min(|u|^2,|u|^p)\,dm
$$

 when $a(0)=1$. We first have $J\le C_0D$ for an absolute constant. In fact $\Phi_p(s)=|s-1|^2(1+|s-1|^2)^{p/2-1}$ is comparable to the integrand as a function of $s=a$. Its Laplacian has absolute value at most $C_0(1+|s-1|^2)^{p/2-1}\le C_1 |s|^{p-2}$, by differentiation and $|s|^2\le2(1+|s-1|^2)$. Since $\Delta |s|^p=p^2|s|^{p-2}$, the function $|s|^p-c_1\Phi_p(s)$ is subharmonic for a uniform small $c_1>0$. The formula at zero holds distributionally by the integrable singularity and vanishing flux there. Apply the submean inequality in each variable to its composition with $a$.

For every real bounded $V$ annihilating $A$ we claim

<a id="equation-fractional-means-separate-process-laws-from-origin-a-restriction-uniform-in-the-number-3"></a>

$$
\left|\int V u\max(1,|u|)^{p-1}\,dm\right|
                        \le C_2(1-p)\|V\|_\infty J.
\tag{4.3.3}
$$

 At $t\ge1$ use the interpolation input on the split according to $|u|>t,\ |u|\le t$, respectively. Thus $\int |v|^r\le C_3\int_{|u|>t}|u|^r$ and $\int|w|^2\le C_3\int_{|u|\le t}|u|^2$. On $|u|\le t$, the absolute difference $|u-w|=|v|$ is bounded by $C t^{1-r}|v|^r$ where $|v|\le 2t$ and by $C |w|^2/t$ elsewhere. On $|u|>t$ use $|w|\le |w|^2/t+t$. Subtracting the zero pairing with $w$ yields

$$
\left|\int_{|u|\le t} V u\,dm\right|
 \le C_4\|V\|_\infty
 \left(t^{1-r}\int_{|u|>t}|u|^r\,dm+
       t^{-1}\int_{|u|\le t}|u|^2\,dm\right).
$$

 Integrate against $(1-p)t^{p-2}\,dt$ from 1 to infinity. The first term uses $(p-r)^{-1}$, the second $(2-p)^{-1}$, both uniformly bounded. This proves [(4.3.3)](#equation-fractional-means-separate-process-laws-from-origin-a-restriction-uniform-in-the-number-3). Only the numerical bound is integrated, so the decompositions need no measurable choice in $t$.

For $A_p(s)=s|s|^{p-1}$, extended by zero at zero, one has

<a id="equation-fractional-means-separate-process-laws-from-origin-a-restriction-uniform-in-the-number-4"></a>

$$
\left| A_p(1+u)-1-
     \left(\tfrac{p+1}{2}u+\tfrac{p-1}{2}\bar u\right)
                     \max(1,|u|)^{p-1}\right|
       \le C_5(1-p)\min(|u|^2,|u|^p).
\tag{4.3.4}
$$

 On $|u|<1/2$ use Taylor's formula with second derivative $O(1-p)$. On $1/2\le |u|\le2$ differentiate in $p$, using boundedness of $t^p\log t$ for $0<t\le3$. For $|u|>2$, first replace the linear expression times $|u|^{p-1}$ by $A_p(u)$ at the stated cost. In $A_p(1+u)-A_p(u)-1$ the same differentiation in $p$ and integration along the line from $u$ to $1+u$ cost at most $C(1-p)(1+\log|u|)$, which suffices.

In particular [(4.3.3)](#equation-fractional-means-separate-process-laws-from-origin-a-restriction-uniform-in-the-number-3)–[(4.3.4)](#equation-fractional-means-separate-process-laws-from-origin-a-restriction-uniform-in-the-number-4) give $\left|\int (W-1) A_p(a)\,dm\right|\le C_6(1-p)(1+C)D$. Also $\Re\int A_p(a)\,dm\ge1-C_7(1-p)D$, since $\Delta\Re A_p(s)=(p^2-1)|s|^{p-2}\cos(\arg s)$ and one may add $C_7(1-p)|s|^p$ to get a subharmonic function. Now split $W=c+(W-c)$ and use $|a|^p\ge\Re A_p(a)$ on the second part. The resulting bound is $1+(c-C_8(1+C)(1-p))D$, proving [(4.3.1)](#equation-fractional-means-separate-process-laws-from-origin-a-restriction-uniform-in-the-number) on choosing $p_*$. Scaling handles any nonzero value at zero. For zero value use $W\ge c$ directly. The case $p=1$ follows immediately by the triangle inequality for $W-c$.

<a id="part-fractional-means-separate-process-laws-from-one-measure-failing-every-subunit-power"></a>

#### (ii) One measure failing every subunit power

Take the curve $(t^2,t^3)$ with probability $(1-\Re t)\,dm_1(t)$, where $m_1$ is circle Haar. This represents zero since the missing positive frequency is 1. For **each** fixed $0<p<1$ a bidisk polynomial $a$ exists with $a(0)=1$ and $\int|a|^p\,d\mu<1$.

Indeed let $a_0=e^{-x}$, with $x>0$ small, and let $\lambda<1$ be positive and close to one. Put $q=\lambda-p\sinh x$, and take

$$
f(t)=\frac{a_0-t}{a_0(1-a_0t)}
          \left(\frac{1-qt}{1-\lambda t}\right)^{2/p}.
$$

 The powers use analytic logarithms zero at the origin. Then $f(0)=1$ and $f'(0)=-2\sinh x+2(\lambda-q)/p=0$. For fixed $x$ the desired integral with $f$, as $\lambda\uparrow1$, tends to

<a id="equation-fractional-means-separate-process-laws-from-origin-one-measure-failing-every-subunit-power"></a>

$$
e^{px}\frac{1+(1-p\sinh x)^2}{2}
         =1-\frac{p(1-p^2)}{6}x^3+O_p(x^4)<1 .
\tag{4.3.5}
$$

 This follows from the boundary modulus, since $|1-t|^2/|1-\lambda t|^2\le 1/\lambda$. Choose $x$ first, then $\lambda$, and approximate by Taylor polynomials, keeping the zero linear coefficient. Lift these to bidisk polynomials since every $n\ge2$ is in $\langle 2,3\rangle$.

There is a version with constant values on both axes. Take $(z,w)=(t^3,t^4)$ with weight $1-\Re t^5$, still an origin probability as 5 is a gap. Substitute $z^2w,zw^3$ for the two arguments of the preceding polynomial. These restrict to $t^{10},t^{15}$, and $t^5$ is Haar under the unweighted parameter. This gives exactly the same strict violation with $a-1\in zw A$.

<a id="part-fractional-means-separate-process-laws-from-amplification-and-the-semigroup-envelope"></a>

#### (iii) Amplification and the semigroup envelope

For every fixed $0<p<1$ there are strictly positive trigonometric polynomial origin densities $\rho$ and polynomials $a$ with $a(0)=1,\ a-1\in zw A$ such that

<a id="equation-fractional-means-separate-process-laws-from-origin-amplification-and-the-semigroup-envelope"></a>

$$
\int |a|^p\rho\,dm
                  \quad\text{is arbitrarily small}.
\tag{4.3.6}
$$

 First smooth the second example by product Fejér kernels and add a small Haar part to retain a strict bound $b<1$. This preserves the origin condition. Take products of $\rho(z^{n_j},w^{n_j})$ and of the corresponding $a$'s. At each new step choose $n_j$ larger than the maximum absolute coordinate degree of the earlier product of densities. Every nonconstant frequency of the new factor has strictly mixed signs, and it dominates the earlier frequencies in both coordinates. Thus each product remains an origin density. The integral of the products of $|a|^p\rho$ can be made at most $((1+b)/2)^j$ by choosing each $n_j$ sufficiently large. For each fixed earlier product the integral tends to the product of the two integrals as $n_j\to\infty$, by uniform trigonometric approximation. This proves [(4.3.6)](#equation-fractional-means-separate-process-laws-from-origin-amplification-and-the-semigroup-envelope).

For fixed $c,C$, choose $p\in[p_*,1)$. No common finite constant $L$ suffices to find a process law $\sigma$ in the closed convex hull of [Theorem 4.3.1(i)](#part-fractional-means-separate-process-laws-from-a-restriction-uniform-in-the-number-of-transitions) with $\sigma\le L\nu$ for every origin probability $\nu$. Indeed choose [(4.3.6)](#equation-fractional-means-separate-process-laws-from-origin-amplification-and-the-semigroup-envelope) with integral below $1/L$ and apply [(4.3.2)](#equation-fractional-means-separate-process-laws-from-origin-a-restriction-uniform-in-the-number-2). Also the set of process laws for fixed bounds is not weakly dense. These obstructions hold on the curve tests [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) with any prescribed divergent envelope. Choose the smooth weight and polynomial first and then $N$ large enough, using weak convergence in [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice). Divisibility and sparse frequencies may be increased by a common power substitution on the torus before this limit.

The scalar tests have no asserted uniform bidisk gap or supremum bound. They separate **laws**. They do not refute corona, nor do they exclude signed decompositions with an extra analytic multiplier as in [§20.4(xii)](stochastic-tests-and-representing-laws.md#subsection-analytic-moments-along-successive-transitions-an-endpoint-division-estimate).

<a id="proposition-a-class-of-bounded-tests-on-the-signed-process-hull"></a>

### Proposition 4.3.2. A class of bounded tests on the signed process hull

This argument uses [Theorem 4.3.1](#theorem-fractional-means-separate-process-laws-from-origin-measures) and [§20.4(i)](stochastic-tests-and-representing-laws.md#subsection-analytic-moments-along-successive-transitions-analyticity-along-the-process), [§20.4(iii)](stochastic-tests-and-representing-laws.md#subsection-analytic-moments-along-successive-transitions-matching-an-exterior-product), [§20.4(viii)](stochastic-tests-and-representing-laws.md#subsection-analytic-moments-along-successive-transitions-paying-for-a-change-by-the-norm-increase), [§20.4(xii)](stochastic-tests-and-representing-laws.md#subsection-analytic-moments-along-successive-transitions-an-endpoint-division-estimate). A construction that separates the hull is given in [Proposition 4.3.3](#proposition-small-analytic-components-separate-the-signed-process-hull).

Fix $0<c\le1\le C<\infty$. Each of the finitely many steps of an analytic process samples $\xi\in\mathbb T^2$ with a conditional density $W$ representing the origin and satisfying $c\le W\le C$ relative to product Haar $m$. Given the past, the new point and scalar are $Y=X(\xi)$ and $a(\xi)$, with $X$ a bidisk algebra map to the closed bidisk and $a$ in the algebra. Their values at zero are the immediately preceding point $x$ and scalar $a_0$. Maps may depend measurably on the past. Write $Y_j,a_j$ for the successive values including the initial constants $Y_0,a_0$. Assume bounded processes. In the signed hull of [§20.4(xii)](stochastic-tests-and-representing-laws.md#subsection-analytic-moments-along-successive-transitions-an-endpoint-division-estimate) the terminal points are on the distinguished boundary, $a_0=0,\ E|a_N|\le1$, and the test measures are

$$
\int b\,d\sigma=E[a_N b(Y_N)] .
$$

 Any starting point and any finite number of steps are allowed. Take the weak-star closed absolutely convex hull.

<a id="part-a-class-of-bounded-tests-on-criterion"></a>

#### (i) Criterion

Let $g=\sum |A_i|^2$ for finitely many polynomials on the bidisk. Suppose $0\le\Psi\le1$ is smooth and plurisubharmonic on the closed bidisk, with $|\partial\Psi|^2\le\mathcal L\Psi$ and

<a id="equation-a-class-of-bounded-tests-on-the-criterion"></a>

$$
\mathcal L g\le\mathcal L\Psi,\qquad
          |\partial g|^2\le\mathcal L\Psi .
\tag{4.3.7}
$$

 These are inequalities of Hermitian forms, with $\mathcal L$ the matrix of complex second derivatives. Suppose for some $\kappa>0$ every allowed step satisfies

<a id="equation-a-class-of-bounded-tests-on-the-criterion-2"></a>

$$
E_W\Psi(X)-\Psi(x)\ge
       \kappa\left(\int\Psi(X)\,dm-\Psi(x)\right).
\tag{4.3.8}
$$

 Here and below $E_W$ is the integral with density $W$. A sufficient condition is a positive linear combination of squares of analytic moduli and regularized powers $(|f|^2+\epsilon)^{p/2}$ with $p_*\le p<1$ in [(4.3.1)](#equation-fractional-means-separate-process-laws-from-origin-a-restriction-uniform-in-the-number), where $f$ is analytic and continuous on the closed bidisk. For the regularization use the unitary invariant mean of $|u_1 f+u_2\sqrt\epsilon|^p$ on the complex unit sphere in dimension two, which is a positive multiple of the required function. For squares use the mean identity on the analytic function followed by the lower bound on $W$. Thus one may take $\kappa=c/2$ in this case.

Then

<a id="equation-a-class-of-bounded-tests-on-the-criterion-3"></a>

$$
\boxed{\qquad
       \left|\int g\,d\sigma\right|\le C'(c,C,\kappa)
                  \quad\text{on the entire signed hull.}\qquad}
\tag{4.3.9}
$$

 There is no dependence on the number or degrees of the polynomials, the starting point or the length of the process. Fixed constants on the right in [(4.3.7)](#equation-a-class-of-bounded-tests-on-the-criterion) only change the bound, by scaling $g$.

<a id="part-a-class-of-bounded-tests-on-disk-estimates-needed-at-one-step"></a>

#### (ii) Disk estimates needed at one step

For a disk algebra map $Z$ to the closed bidisk put $G=g\circ Z,\ U=\Psi\circ Z$. Then $0\le G_{t\bar t}\le U_{t\bar t},\ |G_t|^2\le U_{t\bar t}$. The following bounds hold with absolute constants:

<a id="equation-a-class-of-bounded-tests-on-the-disk-estimates-needed-at-one-step"></a>

$$
\begin{aligned}
 \int |G-G(0)|^2\,dm_1
      &\le C_1\left(\int U\,dm_1-U(0)\right),\\
 \left|\int b G\,dm_1\right|
      &\le C_1\|b\|_1 \qquad (b\in H^1,\ b(0)=0).
 \end{aligned}
\tag{4.3.10}
$$

 Use Green's formula on the unit disk with $d\omega=(2/\pi)\log(1/|t|)\,dA_{\rm Euclidean}$, so that integration of $H_{t\bar t}$ gives the boundary mean minus the central value. Work first with radial dilations of $Z$ to avoid any boundary differentiability assumption. For the first bound use the hypothesis

<a id="equation-a-class-of-bounded-tests-on-the-disk-estimates-needed-at-one-step-2"></a>

$$
|\partial\Psi|^2\le\mathcal L\Psi .
\tag{4.3.11}
$$

 This is automatic for the indicated positive sums with $0\le\Psi\le1$. Each summand has plurisubharmonic logarithm off its zeros, and Cauchy--Schwarz for the sum gives $|\partial\Psi|^2\le\Psi\mathcal L\Psi$, including zeros by continuity or regularization. Take $(2-U)e^{\pm s(G-G(0))}$. By [(4.3.11)](#equation-a-class-of-bounded-tests-on-the-disk-estimates-needed-at-one-step-2) its complex second derivative divided by the exponential is at most

$$
- U_{t\bar t}+2s G_{t\bar t}+2s^2|G_t|^2+2s|U_t||G_t|
             \le (-1+4s+2s^2)U_{t\bar t}\le0
$$

 for a sufficiently small absolute $s>0$. Average the two supermean inequalities. Since $2-U\ge1$ and $\cosh u\ge1+u^2/2$,

$$
(s^2/2)\int |G-G(0)|^2\,dm_1\le
                       \int U\,dm_1-U(0) .
$$

For the second estimate note for every analytic $h\in H^2$ that

$$
\int |h|^2 U_{t\bar t}\,d\omega\le e\|h\|_2^2 .
$$

 Indeed the complex second derivative of $e^U |h|^2$ is $e^U(|h'+U_t h|^2+U_{t\bar t}|h|^2)$. For polynomial $b$ with zero constant, write $b=h k$ by disk factorization with $\|h\|_2\|k\|_2=\|b\|_1$. Green's formula for $bG$ uses $bG_{t\bar t}+b'G_{\bar t}$. The first term is bounded by the displayed estimate and Cauchy--Schwarz. For $b'=h'k+hk'$ use that estimate together with $\int|h'|^2d\omega\le\|h\|_2^2$ and the analogous inequality for $k$. Approximate to get the $H^1$ result. The bound for $h\in H^2$ follows first for polynomials and then by Fatou. Let the radial parameter of $Z$ tend to one in both assertions.

<a id="part-a-class-of-bounded-tests-on-the-weighted-signed-term"></a>

#### (iii) The weighted signed term

For $d=a-a_0,\ t=|a_0|$ use $\Theta_t(s)=\min(|s|,|s|^2/t)$, interpreted as $|s|$ at $t=0$. By [§20.4(viii)](stochastic-tests-and-representing-laws.md#subsection-analytic-moments-along-successive-transitions-paying-for-a-change-by-the-norm-increase), [(20.4.12)](stochastic-tests-and-representing-laws.md#equation-analytic-moments-along-successive-transitions-paying-for-a-change-by-the),

<a id="equation-a-class-of-bounded-tests-on-the-the-weighted-signed-term"></a>

$$
\int\Theta_t(d)\,dm\le C_3(E_W|a|-t).
\tag{4.3.12}
$$

 Indeed apply the Haar estimate and use that $W-c$ has the analytic moments of mass $1-c$ at zero. Write $Q=W d$. It has no frequencies with both indices nonpositive since every analytic moment of $Q$ vanishes. There is a decomposition

<a id="equation-a-class-of-bounded-tests-on-the-the-weighted-signed-term-2"></a>

$$
\begin{gathered}
Q=Q_z+Q_w,\qquad \operatorname{supp}\widehat{Q_z}\subset\{j>0\},\quad \operatorname{supp}\widehat{Q_w}\subset\{k>0\}, \\
\int(\Theta_t(Q_z)+\Theta_t(Q_w))\,dm \le C_4\int\Theta_t(d)\,dm .
\end{gathered}
\tag{4.3.13}
$$

 For clarity, take $V=T_W d$ in the first variable as in [§20.4(iii)](stochastic-tests-and-representing-laws.md#subsection-analytic-moments-along-successive-transitions-matching-an-exterior-product), [(20.4.8)](stochastic-tests-and-representing-laws.md#equation-analytic-moments-along-successive-transitions-one-operator-for-two-endpoint-estimates)–[(20.4.9)](stochastic-tests-and-representing-laws.md#equation-analytic-moments-along-successive-transitions-a-cutoff-preserving-one-analytic-direction). The operator retains just negative bands of $W$ times low passes of $d$. It matches all negative first frequencies of $W d$, and is strictly positive in the second variable, because negative first frequencies of $W$ have strictly positive second frequency. The modular bound is [(20.4.9)](stochastic-tests-and-representing-laws.md#equation-analytic-moments-along-successive-transitions-a-cutoff-preserving-one-analytic-direction), after scaling $W$ by its uniform bound. For $U=Q-V$, move the zero first-frequency part from $U$ to $V$. This part too is strictly positive in the second variable by the vanishing moments. Averaging over the first circle preserves the modular bound up to an absolute factor by comparability with the convex function $|s|^2/(t+|s|)$. The same comparability gives the bound for sums and differences. This proves [(4.3.13)](#equation-a-class-of-bounded-tests-on-the-the-weighted-signed-term-2). Both functions are in $L^2$ by [(20.4.8)](stochastic-tests-and-representing-laws.md#equation-analytic-moments-along-successive-transitions-one-operator-for-two-endpoint-estimates).

On each first-variable circle at fixed second argument apply the splitting from [§20.4(iii)](stochastic-tests-and-representing-laws.md#subsection-analytic-moments-along-successive-transitions-matching-an-exterior-product), [(20.4.9)](stochastic-tests-and-representing-laws.md#equation-analytic-moments-along-successive-transitions-a-cutoff-preserving-one-analytic-direction) to $Q_z/z$ and multiply back by $z$. This gives $Q_z=b_1+b_2$, both analytic with zero constant in that variable, with

$$
\|b_1\|_1+t^{-1}\|b_2\|_2^2
                            \le C_5\int\Theta_t(Q_z)\,dm_1 .
$$

 Here $t>0$. For $t=0$ take just $b_1=Q_z$. The argument, stated for bounded inputs in [§20.4](stochastic-tests-and-representing-laws.md#section-analytic-moments-along-successive-transitions), applies also to $H^2$: use the same Herglotz integral of $\max(1,|Q_z|/t)$ and its bounded reciprocal, with the same Cauchy--Schwarz estimate. Apply [(4.3.10)](#equation-a-class-of-bounded-tests-on-the-disk-estimates-needed-at-one-step) to $b_1$ and then to the pairing with $b_2$, subtracting the central value of $G=g(X)$ for the latter. This gives

$$
\left|\int Q_z\,g(X)\,dm_1\right|\le
 C_6\left(\int\Theta_t(Q_z)\,dm_1+
      t\left[\int\Psi(X)\,dm_1-\Psi(X(0,w))\right]\right).
$$

 Only a numerical inequality is integrated, so no choice of measurable splittings is required. Integrate over $w$. The last gain is bounded by the full Haar gain by subharmonicity in $w$ at the central first argument. Repeat with $Q_w$ and use [(4.3.8)](#equation-a-class-of-bounded-tests-on-the-criterion-2), [(4.3.12)](#equation-a-class-of-bounded-tests-on-the-the-weighted-signed-term) and [(4.3.13)](#equation-a-class-of-bounded-tests-on-the-the-weighted-signed-term-2). Thus

<a id="equation-a-class-of-bounded-tests-on-the-the-weighted-signed-term-3"></a>

$$
|E_W[(a-a_0)g(X)]|\le
 C_7\left(E_W|a|-t+t(E_W\Psi(X)-\Psi(x))\right).
\tag{4.3.14}
$$

<a id="part-a-class-of-bounded-tests-on-summing-the-inequalities"></a>

#### (iv) Summing the inequalities

The remaining term has a sign before multiplying by $a_0$:

$$
0\le E_W g(X)-g(x)=\sum_i E_W |A_i(X)-A_i(x)|^2
       \le C\left(\int g(X)\,dm-g(x)\right)
       \le(C/\kappa)(E_W\Psi(X)-\Psi(x)).
$$

 The last step uses subharmonicity of $\Psi-g$ along both variables and [(4.3.8)](#equation-a-class-of-bounded-tests-on-the-criterion-2). Thus [(4.3.14)](#equation-a-class-of-bounded-tests-on-the-the-weighted-signed-term-3) holds also for $|E_W[a\,g(X)]-a_0 g(x)|$ on its left.

Finally $U_j=\Psi(Y_j)$ is a submartingale in $[0,1]$. Writing $M_j=\max_{i\le j}|a_i|$, we have

$$
\sum_{j=1}^N E\big[ |a_{j-1}|\, E_{j-1}(U_j-U_{j-1})\big]
   \le E\sum_{j=1}^N M_{j-1}(U_j-U_{j-1})
   \le E M_N .
$$

 The last inequality is summation by parts. By [(4.3.1)](#equation-fractional-means-separate-process-laws-from-origin-a-restriction-uniform-in-the-number) $|a_j|^p$ is a submartingale for a fixed $p\in[p_*,1)$, so Doob's $L^{1/p}$ inequality gives $E M_N\le(1-p)^{-1/p} E|a_N|$. The other terms telescope with sum $E|a_N|-|a_0|$. This proves [(4.3.9)](#equation-a-class-of-bounded-tests-on-the-criterion-3), also after taking the stated hull by continuity of $g$.

<a id="proposition-small-analytic-components-separate-the-signed-process-hull"></a>

### Proposition 4.3.3. Small analytic components separate the signed process hull

Use [(4.3.1)](#equation-fractional-means-separate-process-laws-from-origin-a-restriction-uniform-in-the-number)–[(4.3.6)](#equation-fractional-means-separate-process-laws-from-origin-amplification-and-the-semigroup-envelope) and [(4.3.7)](#equation-a-class-of-bounded-tests-on-the-criterion)–[(4.3.14)](#equation-a-class-of-bounded-tests-on-the-the-weighted-signed-term-3). In particular the interpolation input is Borovitskiy's Theorem 4 as specified in [Theorem 4.3.1](#theorem-fractional-means-separate-process-laws-from-origin-measures). All measures below are probabilities except for the signed tests and the indicated differences.

<a id="part-small-analytic-components-separate-the-signed-result-and-scope"></a>

#### (i) Result and scope

Fix any $0<c\le1\le C<\infty$ in the sampling condition of [(20.4.2)](stochastic-tests-and-representing-laws.md#equation-analytic-moments-along-successive-transitions-analyticity-along-the-process). Let $\mathscr S_{c,C}$ be its signed hull as in [Proposition 4.3.2](#proposition-a-class-of-bounded-tests-on-the-signed-process-hull), allowing arbitrary starting points. Write $m$ for product Haar. There are real polynomials in the coordinates and their conjugates of the form $g=\sum |A_i|^2$, $g(0,0)=0$, and strictly positive trigonometric polynomial origin densities $\rho$, with

<a id="equation-small-analytic-components-separate-the-signed-process-result-and-scope"></a>

$$
\sup_{\sigma\in\mathscr S_{c,C}}\left|\int g\,d\sigma\right|
        \le C'(c,C),\qquad
 \int g\,dm\le C'(c,C),\qquad
                         \int g\,\rho\,dm\longrightarrow\infty .
\tag{4.3.15}
$$

 In particular the answer to the signed decomposition question of [§20.4(xii)](stochastic-tests-and-representing-laws.md#subsection-analytic-moments-along-successive-transitions-an-endpoint-division-estimate) is **negative**. Indeed $(\rho-1)m/2$ is an annihilator of norm at most one. No fixed multiple of that signed hull contains the unit ball of all annihilators. The same conclusion holds using differences of origin laws on the curves in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies), with any prescribed divergent envelope. For each fixed $g,\rho$ use large $N$ and weak convergence for the weighted and unweighted curves, so the last two integrals remain separated. Both laws represent zero at all sufficiently large $N$, by the strictly mixed frequencies of the fixed density. More explicitly, the mixed terms cannot become constant after multiplication by $z^a w^b$ and substitution except via a nonzero multiple of $(N+1,-N)$. One index would then have to be at least $N$ in negative magnitude. This is impossible for the fixed lower bounds on the two indices.

This is an obstruction to a proposed **sufficient** decomposition. It makes no claim of a corona counterexample.

<a id="part-small-analytic-components-separate-the-signed-a-finite-family-on-independent-variables"></a>

#### (ii) A finite family on independent variables

Choose $p_*\le p<q<1$, taking $p_*$ from [(4.3.1)](#equation-fractional-means-separate-process-laws-from-origin-a-restriction-uniform-in-the-number). Use the constant-axis construction of [Theorem 4.3.1(ii)](#part-fractional-means-separate-process-laws-from-one-measure-failing-every-subunit-power) at exponent $q$ and smooth as in [(4.3.6)](#equation-fractional-means-separate-process-laws-from-origin-amplification-and-the-semigroup-envelope). Fix a polynomial $a$, $a-1\in zw A$, and one strictly positive polynomial origin density $\rho_0$ such that

$$
\int |a|^q\rho_0\,dm<1,\qquad
      \beta=\int |a|^p\rho_0\,dm<1 .
$$

 The second follows by the power mean inequality. Set $M=\max(1,\|a\|_\infty)$, using the whole bidisk. Fix $0<\tau<1/(4M)$. Choose continuous cutoffs in $[0,1]$, $C_0(s)=1$ on $[0,1]$ and zero for $s\ge2$, and $D_0(s)=1$ on $[0,\tau]$ and zero for $s\ge2\tau$.

Take a small $0<\eta<\tau$. Put $n=\lfloor\eta^{-(p+q)/2}\rfloor$ and choose a finite integer $l$ with $\beta^l\le\eta^{q-p}$. Use $nl$ independent variables $u_{ij}\in\mathbb T^2$, each of law $\rho_0\,dm$, in lexicographic order. Define continuous functions successively by

<a id="equation-small-analytic-components-separate-the-signed-process-a-finite-family-on-independent-variables"></a>

$$
\begin{aligned}
       C_i&= C_0\left(\sum_{h<i}|b_{hl}|^p\right),\qquad
       b_{i0}=\eta C_i,\\
       D_{ij}&=D_0(|b_{i,j-1}|),\\
       b_{ij}&=b_{i,j-1}
            (1+D_{ij}(a(u_{ij})-1)),\qquad 1\le j\le l .
 \end{aligned}
\tag{4.3.16}
$$

 Crucially $C_i$ uses only previous rows of variables, and $D_{ij}$ only strictly earlier variables. For every point of this finite product,

<a id="equation-small-analytic-components-separate-the-signed-process-a-finite-family-on-independent-variables-2"></a>

$$
|b_{ij}|\le 2M\tau<1,\qquad
          \sum_{i=1}^n |b_{il}|^p\le3 .
\tag{4.3.17}
$$

 Indeed whenever the current modulus is $\ge2\tau$ the multiplier is one, and otherwise the next modulus is at most $2M\tau$ by convexity of the disk. The last sum can exceed two by at most one summand, after which only zeros are added.

Conditioned on all earlier rows, a row with $b_{i0}\le\eta$ has probability at most $(\eta/\tau)^q$ to reach modulus $\tau$ by time $l$. Until this first time it is the plain product with successive factors $a$, whose absolute $q$-th power is a nonnegative supermartingale. Use the stopped product at this bounded time. On paths with no such event the final $p$-th moment contribution is at most $\eta^p\beta^l$, again using the plain product. Hence

<a id="equation-small-analytic-components-separate-the-signed-process-a-finite-family-on-independent-variables-3"></a>

$$
E |b_{il}|^p\le(\eta/\tau)^q+\eta^p\beta^l\le C_\tau\eta^q,
 \qquad
                  E C_i^2\ge1-C_\tau n\eta^q .
\tag{4.3.18}
$$

 The last estimate is Markov's inequality for the earlier sum. We have $n\eta^q\to0$ whereas $n\eta^p\to\infty$.

<a id="part-small-analytic-components-separate-the-signed-realization-by-bidisk-polynomials"></a>

#### (iii) Realization by bidisk polynomials

For these fixed finite parameters approximate **each** $C_i,D_{ij}$ uniformly by a real trigonometric polynomial on only its strictly earlier variables, retaining values in $[0,1]$. Use product Fejér means or the exact constant for empty inputs. Write $\widehat C_i,\widehat D_{ij}$ for these approximants. In [(4.3.16)](#equation-small-analytic-components-separate-the-signed-process-a-finite-family-on-independent-variables) replace the coefficients by their approximants directly, without recomputing the cutoffs. By continuity of finite products choose the approximations sufficiently good that, on the whole product torus,

<a id="equation-small-analytic-components-separate-the-signed-process-realization-by-bidisk-polynomials"></a>

$$
\sum_i \left|\eta\widehat C_i
             \prod_j(1+\widehat D_{ij}(a(u_{ij})-1))\right|^p
       \le4,\qquad E\widehat C_i^2\ge 3/4
\tag{4.3.19}
$$

 for all sufficiently small $\eta$. No uniform degree is required.

Substitute $u_{ij}=(z^{m_{ij}},w^{m_{ij}})$ in order, with integers $m_{ij}$ as large as necessary relative to all earlier choices. Insert a carrier power $k_i$ just before the first substitution in row $i$. The following are analytic polynomials:

<a id="equation-small-analytic-components-separate-the-signed-process-realization-by-bidisk-polynomials-2"></a>

$$
\begin{aligned}
 A_i &=\eta(zw)^{k_i}\widehat C_i,\\
 R_i &=\prod_{j=1}^l
          (1+\widehat D_{ij}(a(z^{m_{ij}},w^{m_{ij}})-1)),\\
                 f_i&=A_i R_i .
 \end{aligned}
\tag{4.3.20}
$$

 Indeed the coefficients after the earlier substitutions are Laurent polynomials of already fixed degrees. The power $k_i$ clears all negative exponents in $\widehat C_i$, leaving both exponents at least one. Similarly $a-1$ has only strictly positive exponents in **both** coordinates, so each new $m_{ij}$ can clear both negatives in its product with the previous coefficient. All functions in [(4.3.20)](#equation-small-analytic-components-separate-the-signed-process-realization-by-bidisk-polynomials-2) are defined on the closed bidisk after this clearing.

The density

$$
\rho=\prod_{ij}\rho_0(z^{m_{ij}},w^{m_{ij}})
$$

 is a strictly positive origin density and the expectations of $\widehat C_i^2$ against it agree with the independent ones. For this impose at each step that $m_{ij}$ exceed the sum of all earlier powers times a common integer exceeding all absolute coordinate degrees in the original finite products $\prod\rho_0$ and $\widehat C_i^2\prod\rho_0$. Then no nonconstant frequency tuple of any of these products can become constant. For the density, the last nonconstant factor determines both signs, which are strictly mixed. The carrier powers do not occur in these products.

We specify further size choices below. Regardless of them, on the whole bidisk,

<a id="equation-small-analytic-components-separate-the-signed-process-realization-by-bidisk-polynomials-3"></a>

$$
|A_i|\le\eta,\qquad \sum_i |f_i|^p\le4.
\tag{4.3.21}
$$

 Use the boundary estimates [(4.3.19)](#equation-small-analytic-components-separate-the-signed-process-realization-by-bidisk-polynomials), $|(zw)^{k_i}|=1$ there, and separate subharmonicity. For

$$
g_0=\eta^{p-2}\sum_i |A_i|^2
$$

 we already have $g_0(0)=0,\ \int g_0\rho\,dm\ge3n\eta^p/4$.

<a id="part-small-analytic-components-separate-the-signed-controlling-the-levi-form-and-the-gradient"></a>

#### (iv) Controlling the Levi form and the gradient

Choose the powers in the same order as above, inserting integers $N_i$ after $k_i$ and before all $m_{ij}$ in row $i$. Write $d(z,w)=\min(|z|,|w|)$ and $E_i=\{d\le1-1/N_i\}$. Take $2\le N_1<N_2<\cdots<N_n$. When choosing $k_i$ for $i>1$, impose also

<a id="equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the"></a>

$$
|A_i|\le 2^{-i}\eta
                        \quad\text{on } E_{i-1}.
\tag{4.3.22}
$$

 This is possible by multiplying the already cleared polynomial by an additional power of $zw$, which decays uniformly there.

After fixing $A_i$, let $L_i\ge1$ bound its complex gradient norm on the closed bidisk. Take $N_i$ sufficiently large that the nonnegative functions

$$
V_i=B n\eta^{p-2}L_i^2 N_i^{-2}
                         (|z|^{2N_i}+|w|^{2N_i})
$$

 satisfy $\|V_i\|_\infty\le2^{-i}$, with $B$ an absolute constant, for example $64$. On the complement of $E_i$ their Levi forms satisfy

<a id="equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-2"></a>

$$
\mathcal L V_i\ \ge\ n\eta^{p-2} L_i^2 I .
\tag{4.3.23}
$$

 Indeed both diagonal powers $|z|^{2N_i-2},|w|^{2N_i-2}$ are at least $e^{-2}$ there.

Now choose the powers $m_{ij}$ so large that, in addition to the previous requirements, on $E_i$ we have

<a id="equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-3"></a>

$$
|f_i|\le2\eta,\qquad
           |\partial(f_i-A_i)|\le e_i,\qquad
                 n\eta^{p-2}e_i^2\le 2^{-i}.
\tag{4.3.24}
$$

 For each successive factor its nonconstant part is a fixed Laurent coefficient times $a(z^m,w^m)-1$. After clearing the negative powers its $C^1$ norm on $E_i$ tends to zero as $m\to\infty$. Indeed one coordinate has modulus at most $1-1/N_i$, both exponents are at least $m$ minus a fixed constant, and differentiation costs only $O_i(1+m)$ at that step. Use a sufficiently small tolerance for each of the finitely many factors to make their product close to one in $C^1(E_i)$. All constraints here apply only to newly chosen integers. This justifies the simultaneous choices.

For a small $\epsilon>0$ with $n\epsilon^{p/2}\le1,\ \epsilon\le\eta^2$, put

$$
U_i=(|f_i|^2+\epsilon)^{p/2},\qquad
   \Psi_0= |z|^2+|w|^2+\sum_{i=1}^n (U_i+V_i).
$$

 By [(4.3.21)](#equation-small-analytic-components-separate-the-signed-process-realization-by-bidisk-polynomials-3) and subadditivity, $0\le\Psi_0\le8$. At a point in $E_i$, differentiation gives

$$
\mathcal L U_i
   \ge(p/2)^2(|f_i|^2+\epsilon)^{p/2-1}|\partial f_i|^2
   \ge c_p\eta^{p-2}|\partial f_i|^2 .
$$

 Together with [(4.3.23)](#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-2)–[(4.3.24)](#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-3), summing yields

<a id="equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-4"></a>

$$
\mathcal L g_0\le C_p\mathcal L\Psi_0.
\tag{4.3.25}
$$

 For the first derivative split indices at each point into $J=\{i:(z,w)\in E_i\}$ and its complement. If $J\ne\emptyset$ all indices in it except its first satisfy [(4.3.22)](#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the) at this point. Thus $\sum_{i\in J}|A_i|^2\le 2\eta^2$. For every tangent vector $v$, Cauchy--Schwarz gives

$$
\left|\eta^{p-2}\sum_{i\in J}\bar A_i\partial_v A_i\right|^2
     \le 2\eta^p\,\mathcal L g_0[v].
$$

 For the remaining indices replace $2\eta^2$ by $n\eta^2$ and use [(4.3.23)](#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-2), obtaining a bound by $\eta^p\sum_i\mathcal L V_i[v]$. Since $\eta\le1$, [(4.3.25)](#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-4) implies

<a id="equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-5"></a>

$$
|\partial g_0|^2\le C'_p\mathcal L\Psi_0.
\tag{4.3.26}
$$

<a id="part-small-analytic-components-separate-the-signed-applying-the-signed-estimate"></a>

#### (v) Applying the signed estimate

Set $\Psi=\Psi_0/8$ and $g=g_0/C''_p$, with $C''_p$ large enough in [(4.3.25)](#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-4)–[(4.3.26)](#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-5). These are fixed rescalings independent of $\eta,n$. All hypotheses of the signed test criterion hold, including [(4.3.11)](#equation-a-class-of-bounded-tests-on-the-disk-estimates-needed-at-one-step-2) by the positive sum form and [(4.3.8)](#equation-a-class-of-bounded-tests-on-the-criterion-2) with $\kappa=c/2$. This proves the first assertion of [(4.3.15)](#equation-small-analytic-components-separate-the-signed-process-result-and-scope). Since $\Psi-g$ is plurisubharmonic and $g(0)=0$, the Haar mean of $g$ is at most one by separate submeans. Its $\rho\,dm$ mean tends to infinity by [Proposition 4.3.3(iii)](#part-small-analytic-components-separate-the-signed-realization-by-bidisk-polynomials). This proves [(4.3.15)](#equation-small-analytic-components-separate-the-signed-process-result-and-scope).

The separation persists if one fixes any finite list of sampling bounds and takes the common hull, by weakening the two bounds to encompass the list. Nothing here excludes a division theorem based on a different family of steps, or on costs that vary with the measure. Nor do [(4.3.25)](#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-4)–[(4.3.26)](#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-5) supply any lower bound on a Bezout cost for gapped data.

<a id="proposition-one-exceptional-set-for-every-fixed-bound-signed-process-hull"></a>

### Proposition 4.3.4. One exceptional set for every fixed-bound signed process hull

Use the notation of [Proposition 4.3.3](#proposition-small-analytic-components-separate-the-signed-process-hull) and [Proposition 4.3.2](#proposition-a-class-of-bounded-tests-on-the-signed-process-hull). Here a Jensen law at $x$ integrates every continuous plurisubharmonic test on the closed bidisk to at least its value at $x$. Write $\pi_M(z,w)=(z^M,w^M)$ and $m$ for product Haar.

<a id="part-one-exceptional-set-for-every-fixed-simultaneous-separation"></a>

#### (i) Simultaneous separation

There exist an origin probability $\nu$ and a Borel set $E$ in the distinguished boundary satisfying

<a id="equation-one-exceptional-set-for-every-fixed-bound-simultaneous-separation"></a>

$$
\begin{aligned}
 \nu(E)&=1,\\
 |\sigma|(E)&=0\qquad (\sigma\in\mathscr S_{c,C},\
                         0<c\le1\le C<\infty),\\
 \lambda(E)&=0\qquad
       (\lambda\text{ Jensen at any }x\in\overline{\mathbb D}^2
                                        \setminus\mathbb T^2).
 \end{aligned}
\tag{4.3.27}
$$

 The last assertion holds also for every positive image law of a finite process with such bounds starting at such an $x$. There is a nonpositive plurisubharmonic function, finite throughout the open bidisk, tending to minus infinity on approach to any point of $E$ from inside. In particular $E$ is boundary pluripolar in this sense. The assertion concerns boundary limits, with no continuation through the boundary assumed.

One can simultaneously prescribe arbitrarily many intervening stages of the following kind in the product constructing $\nu$. After any finite number of choices one can append a new strictly positive polynomial density factor $P$ representing zero, provided every nonconstant frequency is strictly mixed with both absolute indices sufficiently large relative to all previous choices. This prescription may recur infinitely often with finitely many intervening stages between successive separation stages. [Theorem 4.3.5](#theorem-one-exceptional-law-models-every-weighted-analytic-space) uses this freedom.

<a id="part-one-exceptional-set-for-every-fixed-multiplying-the-test-by-a-fixed-continuous-function"></a>

#### (ii) Multiplying the test by a fixed continuous function

At stage $j\ge2$ use the construction [(4.3.15)](#equation-small-analytic-components-separate-the-signed-process-result-and-scope)–[(4.3.26)](#equation-small-analytic-components-separate-the-signed-process-controlling-the-levi-form-and-the-5) for the bounds $1/j,j$. Use the scaled $g=g_j$ and $\Psi=\Psi_j$ of [Proposition 4.3.3(v)](#part-small-analytic-components-separate-the-signed-applying-the-signed-estimate) there, and define $L=L_j=n\eta^p/C''_p$. Then

<a id="equation-one-exceptional-set-for-every-fixed-bound-multiplying-the-test-by-a-fixed"></a>

$$
0\le g\le L,\qquad \int (1-g/L)\rho_j\,dm\le2^{-j}.
\tag{4.3.28}
$$

 Here and below $L_j$ may be made arbitrarily large. Indeed in [(4.3.18)](#equation-small-analytic-components-separate-the-signed-process-a-finite-family-on-independent-variables-3) the expectation of $1-C_i^2$ tends uniformly to zero as $\eta\downarrow0$, and we can reduce the uniform approximation error in [(4.3.19)](#equation-small-analytic-components-separate-the-signed-process-realization-by-bidisk-polynomials) as needed. The upper bound is [(4.3.21)](#equation-small-analytic-components-separate-the-signed-process-realization-by-bidisk-polynomials-3).

After any new power substitution $\pi_M$, write $G=g\circ\pi_M,\ U=\Psi\circ\pi_M$. Every component in the squared norm $G$ has a factor $(zw)^M$. The divided vector on the distinguished boundary has norm at most $\sqrt L$. Thus by the maximum principle

<a id="equation-one-exceptional-set-for-every-fixed-bound-multiplying-the-test-by-a-fixed-2"></a>

$$
G(z,w)\le L |zw|^{2M}.
\tag{4.3.29}
$$

 The hypotheses [(4.3.7)](#equation-a-class-of-bounded-tests-on-the-criterion), [(4.3.8)](#equation-a-class-of-bounded-tests-on-the-criterion-2), [(4.3.11)](#equation-a-class-of-bounded-tests-on-the-disk-estimates-needed-at-one-step-2) continue to hold for $G,U$ by composition, using [(4.3.1)](#equation-fractional-means-separate-process-laws-from-origin-a-restriction-uniform-in-the-number) for arbitrary bidisk algebra inputs as in the proof of [(4.3.8)](#equation-a-class-of-bounded-tests-on-the-criterion-2).

For any analytic polynomial $h$ with $\|h\|_\infty+\|\partial h\|_\infty\le D$, consider $G|h|^2$, another sum of analytic squares. By the product rule

$$
\mathcal L(G|h|^2)\le 2D^2(\mathcal L G+G I),\qquad
 |\partial(G|h|^2)|^2\le 2D^4(|\partial G|^2+G^2 I).
$$

 For $M\ge L\ge1$, $G I$ and $G^2 I$ are bounded by $\mathcal L(|z|^{2M}+|w|^{2M})$, by [(4.3.29)](#equation-one-exceptional-set-for-every-fixed-bound-multiplying-the-test-by-a-fixed-2). Thus [(4.3.9)](#equation-a-class-of-bounded-tests-on-the-criterion-3) applies after a fixed rescaling depending on $D$, with potential $(U+|z|^{2M}+|w|^{2M})/3$. Complex polarization of monomials gives the following for every trigonometric monomial $b$:

<a id="equation-one-exceptional-set-for-every-fixed-bound-multiplying-the-test-by-a-fixed-3"></a>

$$
\sup_{\sigma\in\mathscr S_{1/j,j}}\left|\int b G\,d\sigma\right|
                         \le C(j,\deg b).
\tag{4.3.30}
$$

 All constants are independent of $L$ and $M$. Choose $L_j\ge2^j$ large enough that [(4.3.30)](#equation-one-exceptional-set-for-every-fixed-bound-multiplying-the-test-by-a-fixed-3) divided by $L_j$ is at most $2^{-j}$ simultaneously for degrees through $j$. Choose the other parameters in [(4.3.28)](#equation-one-exceptional-set-for-every-fixed-bound-multiplying-the-test-by-a-fixed) with this additional requirement. Finally take $M_j\ge L_j$ as large as needed for the frequency restrictions below.

<a id="part-one-exceptional-set-for-every-fixed-the-infinite-product-and-the-common-null-set"></a>

#### (iii) The infinite product and the common null set

Starting with the constant density 1, at each separation stage multiply by $P_j=\rho_j\circ\pi_{M_j}$, and record $B_j=(g_j\circ\pi_{M_j})/L_j$. Allow also the extra factors in [Proposition 4.3.4(i)](#part-one-exceptional-set-for-every-fixed-simultaneous-separation). For each new factor require that its nonconstant frequency pairs have both absolute indices larger than the degree of the product of previous factors plus a growing integer $H$. At stage $k$ of the entire construction take $H\ge k$, increasing it to exceed all previously recorded degrees of tests whose means must be preserved. Thus every nonconstant frequency of the change to the density is strictly mixed with both absolute indices $>H$. Induction proves that all finite products are strictly positive origin densities. Every fixed Fourier coefficient stabilizes, so the products have a unique weak probability limit $\nu$, which still represents the origin.

Just after stage $j$ of separation, the integral of $B_j$ equals $\int (g_j/L_j)\rho_j\,dm$. Indeed the previous product has smaller degree than $M_j$ and zeroth coefficient one, so it does not affect this integral. Record $\deg B_j$ for all later stages to preserve it. Hence $\int \sum_j(1-B_j)\,d\nu<\infty$. Take

$$
E=\{\lim_{j\to\infty} B_j=1\}.
$$

 Then $\nu(E)=1$. For every fixed pair of bounds and every $\sigma$ in its signed hull, $\int b B_j\,d\sigma\to0$ for every trigonometric polynomial $b$, by [(4.3.30)](#equation-one-exceptional-set-for-every-fixed-bound-multiplying-the-test-by-a-fixed-3) and eventual containment in $\mathscr S_{1/j,j}$. Since $0\le B_j\le1$, density in $L^1(|\sigma|)$ extends this assertion to the conjugate of $d\sigma/d|\sigma|$. Thus $\int B_j\,d|\sigma|\to0$, and Fatou gives [(4.3.27)](#equation-one-exceptional-set-for-every-fixed-bound-simultaneous-separation). The argument includes every member of the weak-star closed absolutely convex hull for each fixed pair of bounds. It also gives nullity for every measure in the total variation closed linear span of the union of these hulls. It does not interchange this union with weak-star closure.

Write $G_j=g_j\circ\pi_{M_j}$ and $U_j=\Psi_j\circ\pi_{M_j}$. For a Jensen law at $x$ apply the inequality to $U_j-G_j$; for a process with fixed bounds use [Proposition 4.3.2(iv)](#part-a-class-of-bounded-tests-on-summing-the-inequalities) step by step, with the constants for $1/j,j$ or the actual bounds. Specifically for $j$ large all steps satisfy [(4.3.8)](#equation-a-class-of-bounded-tests-on-the-criterion-2) with $\kappa=c/2$ for the actual lower bound $c$, since the same exponent meets [(4.3.1)](#equation-fractional-means-separate-process-laws-from-origin-a-restriction-uniform-in-the-number) for the less restrictive bounds, or by taking the threshold $p_*$ monotone in $(1+C)/c$ in [(4.3.1)](#equation-fractional-means-separate-process-laws-from-origin-a-restriction-uniform-in-the-number). Then

$$
\int B_j\,d\lambda
                \le |x_1x_2|^{2M_j}+\frac{C_{c,C}}{L_j}.
$$

 Use $C_{c,C}=1$ for Jensen laws. This proves the last assertions of [(4.3.27)](#equation-one-exceptional-set-for-every-fixed-bound-simultaneous-separation) by Fatou when $|x_1 x_2|<1$.

Finally the negative series

$$
u=\sum_j (U_j-1-G_j)/L_j
$$

 is a decreasing limit of continuous plurisubharmonic functions, finite on compact subsets of the open bidisk by [(4.3.29)](#equation-one-exceptional-set-for-every-fixed-bound-multiplying-the-test-by-a-fixed-2) and the chosen growth. At any point of $E$ the boundary series diverges to minus infinity. Every finite partial sum bounds $u$ above and is continuous at the point. This gives the asserted unrestricted interior limit.

For example $z\nu$ is an annihilator of norm one, concentrated on this very set. It is mutually singular to the entire total variation closed span specified above. This statement is stronger than the absence of a uniform decomposition constant.

<a id="theorem-one-exceptional-law-models-every-weighted-analytic-space"></a>

### Theorem 4.3.5. One exceptional law models every weighted analytic space

Use [Proposition 4.3.4](#proposition-one-exceptional-set-for-every-fixed-bound-signed-process-hull), especially the freedom to insert new products in [Proposition 4.3.4(iii)](#part-one-exceptional-set-for-every-fixed-the-infinite-product-and-the-common-null-set). The second type of insertion adapts the two-sign calculation [(4.1.5)](#equation-one-representing-measure-forcing-two-weak-limits-to-agree)–[(4.1.7)](#equation-one-representing-measure-the-exact-cost-on-a-sequence). The arbitrary-weight insertion here uses monomials. No decay of the Fourier coefficients of the limiting law is claimed.

Write $\mathcal H_\lambda=\overline A^{L^2(\lambda)}$, $A=A(\mathbb D^2)$, for any probability on the distinguished boundary. Let $P_\lambda$ be orthogonal projection onto $\mathcal H_\lambda$, and $M_a^\lambda$ multiplication by $a\in A$ on this space. Put

$$
b_K(F,\lambda;h)=
     \inf_{\|G\|_{L^2(\lambda)}\le K,\ G\in\mathcal H_\lambda^m}
                               \|h-FG\|_{L^2(\lambda)} .
$$

 The scalar target $h$ is in $\mathcal H_\lambda$. For $h=1$ suppress it. When $K>0$ using algebra columns in the infimum gives the same answer by approximation and scaling.

<a id="part-one-exceptional-law-models-every-weighted-simultaneous-conclusion"></a>

#### (i) Simultaneous conclusion

The origin probability $\nu$ of [(4.3.27)](#equation-one-exceptional-set-for-every-fixed-bound-simultaneous-separation) can be chosen to have both properties below, with the **same** $\nu$, independently of $F,K,\lambda$.

- If $\lambda$ represents zero, there are integers $M_j\to\infty$ such that, for the map $T_j b=b\circ\pi_{M_j}$, $\pi_M=(z^M,w^M)$, one has for every continuous $b$

  <a id="equation-one-exceptional-law-models-every-weighted-analytic-simultaneous-conclusion"></a>

  $$
  \|T_j b\|_\nu\to\|b\|_\lambda,\qquad
          \|P_\nu T_j b\|_\nu\to\|P_\lambda b\|_\lambda .
  \tag{4.3.31}
  $$

- For **any** probability $\lambda$ there are analytic polynomials $e_j=(z^{N_j}-w^{N_j})/\sqrt{2\epsilon_j}$, $N_j\to\infty$, $\epsilon_j>0,\ \|e_j\|_\nu\to1$, such that [(4.3.31)](#equation-one-exceptional-law-models-every-weighted-analytic-simultaneous-conclusion) holds with $T_j b=e_j b$, and $T_j b\rightharpoonup0$ in $L^2(\nu)$ for every continuous $b$.

Consequently for every $K\ge0$ and every algebra row $F$ of any fixed finite length,

<a id="equation-one-exceptional-law-models-every-weighted-analytic-simultaneous-conclusion-2"></a>

$$
\boxed{\quad
    \sup_{\lambda\in\mathcal P_0} b_K(F,\lambda)
       =\limsup_{M\to\infty} b_K(F\circ\pi_M,\nu)
       =\sup_{M\ge1} b_K(F\circ\pi_M,\nu).\quad}
\tag{4.3.32}
$$

 In the arbitrary probability assertion the multipliers themselves stay fixed, and for the sequence belonging to that $\lambda$,

<a id="equation-one-exceptional-law-models-every-weighted-analytic-simultaneous-conclusion-3"></a>

$$
b_K(F,\nu;e_j h)\ \longrightarrow\ b_K(F,\lambda;h)
                                      \qquad(h\in A).
\tag{4.3.33}
$$

 The weighted approximation difficulty of the origin tests therefore persists even on **one** measure carried by a set null for every signed process hull in [(4.3.27)](#equation-one-exceptional-set-for-every-fixed-bound-simultaneous-separation). For the constant-axis class of [Lemma 2.9.7](duality-and-the-slice-norm.md#lemma-point-coefficients-and-exact-equalities-on-a-normalized-class) the power substitutions preserve the class, gap and axis values. Taking its supremum in [(4.3.32)](#equation-one-exceptional-law-models-every-weighted-analytic-simultaneous-conclusion-2) gives its entire fixed-budget quadratic coefficient in [(2.9.29)](duality-and-the-slice-norm.md#equation-point-coefficients-and-exact-equalities-on-a-equality-before-taking-any-budget-limit) on this one measure.

<a id="part-one-exceptional-law-models-every-weighted-projection-continuity-in-the-needed-directions"></a>

#### (ii) Projection continuity in the needed directions

For continuous $b$ put $p_\lambda(b)=\|P_\lambda b\|_\lambda$. It is the supremum of $|\langle G,b\rangle_\lambda|/\|G\|_\lambda$ over analytic polynomials of nonzero norm, with the first argument linear. In particular it is lower semicontinuous under weak convergence of probabilities. It also has the following two upper bounds.

First, approximate any $\lambda$ by convolution with positive product Fejér kernels, including a vanishing Haar mixture so the approximants are strictly positive polynomial densities. For a rotation $\gamma$ of the two circles,

$$
|\langle G\circ\gamma,b\circ\gamma\rangle_\lambda|
       \le\|G\circ\gamma\|_\lambda\,p_\lambda(b\circ\gamma).
$$

 Average by the convolution law and use Cauchy--Schwarz. The new projection norm is at most the quadratic mean of $p_\lambda(b\circ\gamma)$, tending to $p_\lambda(b)$ by uniform continuity. The approximation preserves origin representation when present.

Second, fix a strictly positive polynomial origin density $A_0$ and $\lambda=A_0 m$, with $m$ product Haar. Suppose $\theta$ is an origin probability all of whose nonconstant frequencies have both absolute indices $>H$. For $H>\deg A_0$, $\alpha=A_0\theta$ is a probability. Uniformly over such $\theta$,

<a id="equation-one-exceptional-law-models-every-weighted-analytic-projection-continuity-in-the-needed-directions"></a>

$$
p_\alpha(b)\to p_\lambda(b)
                                      \quad(H\to\infty).
\tag{4.3.34}
$$

 Indeed the weak convergence is automatic by the frequency gaps. The orthogonal complement of $\mathcal H_\lambda$ is the closure in $L^2(\lambda)$ of $u/A_0$ with $u$ trigonometric supported off the nonnegative quadrant. This follows by multiplying by $A_0$, which gives an equivalent norm and converts the orthogonality to that for ordinary Haar. Each fixed $u/A_0$ is also orthogonal for $\alpha$ if $H>\deg u$. Pairing with any analytic polynomial $G$ reduces to integrating $G\bar u$ against $\theta$. The Haar term is zero by the support of $u$, and the strictly mixed frequencies of $\theta$ have a positive index too large to cancel. Thus $p_\alpha(b)\le\|b-u/A_0\|_\alpha$. Pass to the upper limit with fixed $u$ and take the infimum to prove [(4.3.34)](#equation-one-exceptional-law-models-every-weighted-analytic-projection-continuity-in-the-needed-directions). These arguments also apply entrywise to finite vectors. For fixed finitely many tests one common $H$ suffices.

<a id="part-one-exceptional-law-models-every-weighted-inserting-an-origin-test"></a>

#### (iii) Inserting an origin test

Let $A_0$ now denote the finite product before the insertion. Let $W$ be a strictly positive polynomial origin density. Choose $M$ much larger than $\deg A_0$ and all required earlier frequency restrictions. The new factor $W\circ\pi_M$ is admissible for [Theorem 4.3.5(iii)](#part-one-exceptional-law-models-every-weighted-inserting-an-origin-test) of [(4.3.27)](#equation-one-exceptional-set-for-every-fixed-bound-simultaneous-separation). For the new measure $\lambda'=A_0(W\circ\pi_M)m$ we have exactly

<a id="equation-one-exceptional-law-models-every-weighted-analytic-inserting-an-origin-test"></a>

$$
\|b\circ\pi_M\|_{\lambda'}=\|b\|_{Wm},\quad
 p_{\lambda'}(b\circ\pi_M)=p_{Wm}(b).
\tag{4.3.35}
$$

 In fact the roots over a given pair have conditional weights $A_0/M^2$, summing to one by the degree restriction. Their weighted average of an analytic polynomial $G$ is an analytic polynomial in the pair. It keeps the coefficients of $A_0G$ at pairs of multiples of $M$, with exponents divided by $M$. No negative multiples occur. Hence conditional expectation is contractive and preserves analyticity. Testing with $G$ gives one projection inequality. Taking $G=g\circ\pi_M$ gives the other.

<a id="part-one-exceptional-law-models-every-weighted-inserting-an-arbitrary-test"></a>

#### (iv) Inserting an arbitrary test

Keep a fixed strictly positive origin density $A_0$ as above, and fix any strictly positive trigonometric polynomial probability density $W$. No moment restrictions on $W$ are required. In this section only, take $\epsilon\downarrow0$. For each $\epsilon$ choose a real trigonometric polynomial $0<r<1$ such that

$$
W_\epsilon=A_0(1-r)/\epsilon\longrightarrow W
                          \quad\text{uniformly}.
$$

 Approximate $1-\epsilon W/A_0$ within $o(\epsilon)$. For $t=z^N\bar w^N$, take

$$
P=1+2\Re\sum_{k=1}^{L} r^k t^k,\quad
          \lambda'=A_0 Pm,\qquad e=(z^N-w^N)/\sqrt{2\epsilon}.
$$

 Take $L$ so large at each $\epsilon$ that $P\ge(1-r)/4$ for all $|t|=1$, by uniform convergence to the Poisson kernel with minimum $(1-r)/(1+r)$. Then take $N\to\infty$ fast enough that $N$ minus all coefficient degrees including $A_0$ tends to infinity. All changes in $P-1$ have strictly mixed frequencies beyond any fixed earlier restriction. Thus $P$ is itself admissible as a new factor. In particular $\lambda'$ represents zero.

For a fixed trigonometric polynomial $b$, analytic polynomial $Y$, and $Q_\pm=z^N\pm w^N$, we have eventually

<a id="equation-one-exceptional-law-models-every-weighted-analytic-inserting-an-arbitrary-test"></a>

$$
\begin{aligned}
 \langle Y,Q_\pm b\rangle_{\lambda'}
      &=\langle \bar z^N Y\pm\bar w^N Y,A_0(1\pm r)b\rangle_m,\\
 \|Q_\pm b\|_{\lambda'}^2&=2\int A_0(1\pm r)|b|^2\,dm .
 \end{aligned}
\tag{4.3.36}
$$

 These are the two signs of [(4.1.6)](#equation-one-representing-measure-forcing-two-weak-limits-to-agree-2) with the earlier density inserted. For the first pairing, in $P\bar z^N$ only $\bar z^N+r\bar w^N$ can survive, since every other term has some positive index at least $N$ before the fixed coefficient shifts. The same holds with the variables interchanged. For the second use $|Q_\pm|^2=2\pm(t+\bar t)$. The choices are independent of the degree of analytic $Y$.

We claim

<a id="equation-one-exceptional-law-models-every-weighted-analytic-inserting-an-arbitrary-test-2"></a>

$$
\|eb\|_{\lambda'}\to\|b\|_{Wm},\qquad
 p_{\lambda'}(eb)\to p_{Wm}(b),\qquad
 \int e b\,d\lambda'\to0,
\tag{4.3.37}
$$

 The first assertion follows from [(4.3.36)](#equation-one-exceptional-law-models-every-weighted-analytic-inserting-an-arbitrary-test), the last by frequency support, and testing with $Y=e G$ gives the lower projection bound. For the upper bound, choose norm-at-most-one analytic polynomial tests $Y$ approaching the supremum along a subsequence realizing the upper limit. Put $Y'=\sqrt{2\epsilon}Y$. The lower bound $A_0P\ge\epsilon W_\epsilon/4$ makes $Y'$ bounded in ordinary $L^2$, since the fixed $W$ is strictly positive. Take weak limits, along a further subsequence, $\bar z^N Y'\rightharpoonup U,\ \bar w^N Y'\rightharpoonup V$. The plus sign of [(4.3.36)](#equation-one-exceptional-law-models-every-weighted-analytic-inserting-an-arbitrary-test) gives $U+V=0$, using that the left side for $Y'$ tends to zero and $A_0(1+r)\to 2A_0$ uniformly. Thus $U$ is analytic in both variables, because the first weak limit is analytic in $w$, the second in $z$. The minus sign, divided by $2\epsilon$, gives for all fixed trigonometric $b$

$$
\langle Y,e b\rangle_{\lambda'}
          =\tfrac12\langle \bar z^N Y'-\bar w^N Y',
                                      W_\epsilon b\rangle_m
             \longrightarrow \langle U,b\rangle_{Wm}.
$$

 The first limit in [(4.3.37)](#equation-one-exceptional-law-models-every-weighted-analytic-inserting-an-arbitrary-test-2) and Cauchy--Schwarz imply $\|U\|_{Wm}\le1$. This gives the upper projection bound. It proves [(4.3.37)](#equation-one-exceptional-law-models-every-weighted-analytic-inserting-an-arbitrary-test-2), first for trigonometric polynomials and then by uniform approximation.

<a id="part-one-exceptional-law-models-every-weighted-scheduling-and-passage-to-one-measure"></a>

#### (v) Scheduling and passage to one measure

For each of the two kinds of probability use a countable array of strictly positive polynomial densities dense for simultaneous convergence of the measure and the projection norms on trigonometric polynomials. Such arrays exist by [Theorem 4.3.5(ii)](#part-one-exceptional-law-models-every-weighted-projection-continuity-in-the-needed-directions), using also that uniform approximation of each positive density by rational ones of the same support type has multiplicative error tending to zero. Under such approximation the suprema for $p_\lambda(b)$ converge, since one can bound the difference of pairings by the relative error times $\|G\|_\lambda\|b\|_\lambda$. Alternatively use separability of the product of the space of probabilities with countably many scalar projection values. Use a countable uniform-dense family of trigonometric tests, for example with rational complex coefficients.

Between successive stages of [(4.3.28)](#equation-one-exceptional-set-for-every-fixed-bound-multiplying-the-test-by-a-fixed) insert one test of each type, repeating each density infinitely often. At the $j$-th insertion of each type impose [(4.3.35)](#equation-one-exceptional-law-models-every-weighted-analytic-inserting-an-origin-test) or [(4.3.37)](#equation-one-exceptional-law-models-every-weighted-analytic-inserting-an-arbitrary-test-2) within $1/j$ for the first $j$ continuous polynomial tests, including the constant. Include $\int eb\,d\lambda'$ in the second type. The preceding $A_0$ is fixed **before** these choices. On completion choose the next frequency restriction so [(4.3.34)](#equation-one-exceptional-law-models-every-weighted-analytic-projection-continuity-in-the-needed-directions) and ordinary norm and mean convergence preserve all these finitely many transferred tests within another $1/j$. Require these restrictions also of all subsequent tail products. This is possible by taking each new minimum absolute mixed index larger than the sum of the earlier degrees plus all lower bounds recorded so far. Every future tail product then represents zero with the required gaps, including its weak limit. The final measure is the density of each given finite stage times its limiting tail measure. The earlier separation argument is unchanged.

Any $\lambda$ in the corresponding class is a simultaneous limit along a subsequence of these insertions. This proves [(4.3.31)](#equation-one-exceptional-law-models-every-weighted-analytic-simultaneous-conclusion) on the countable tests and hence for all continuous functions by uniform approximation, since the norms of $T_j1$ are bounded. In the second case $\int e_j b\,d\nu\to0$ for every continuous $b$ proves weak convergence in $L^2$ also after multiplying by a fixed continuous function, by density and the norm bound. This construction can additionally ensure full topological support of $\nu$. At any finite stage record the positive integrals of a finite list of nonzero nonnegative continuous functions supported in specified basic open sets and preserve them within half by the same frequency gap argument. Exhaust a countable base.

<a id="part-one-exceptional-law-models-every-weighted-from-projections-to-weighted-costs"></a>

#### (vi) From projections to weighted costs

For $h\in A$ and $K\ge0$ one has the Hilbert space identity

<a id="equation-one-exceptional-law-models-every-weighted-analytic-from-projections-to-weighted-costs"></a>

$$
b_K(F,\lambda;h)=
 \sup_{\|x\|_\lambda\le1}
    \left(\Re\langle h,x\rangle_\lambda
            -K\|(M_F^\lambda)^*x\|_\lambda\right),
               \qquad x\in\mathcal H_\lambda .
\tag{4.3.38}
$$

 This follows by projection onto the weakly compact image of the closed column ball, also when the distance is zero. One can test on analytic polynomials by density and scaling.

In either case $T_j$ intertwines multiplication by $a\in A$ with multiplication by $a\circ\pi_{M_j}$ or by the fixed $a$, respectively. Take any analytic polynomial $x$ in [(4.3.38)](#equation-one-exceptional-law-models-every-weighted-analytic-from-projections-to-weighted-costs) and transfer it by $T_j$, scaling to the unit ball if needed. The two terms converge by [(4.3.31)](#equation-one-exceptional-law-models-every-weighted-analytic-simultaneous-conclusion), using $(M_{f}^\lambda)^*x=P_\lambda(\bar f x)$ entrywise. This proves the lower limit for the transferred $b_K$. The reverse limit follows by transferring a fixed analytic polynomial competitor and using the same scaling to budget, with the zero column for $K=0$. Thus in the first case $b_K(F\circ\pi_{M_j},\nu;h\circ\pi_{M_j})\to b_K(F,\lambda;h)$ and the second gives [(4.3.33)](#equation-one-exceptional-law-models-every-weighted-analytic-simultaneous-conclusion-3). For every other positive integer $M$, pulling back competitors from the image law of $\nu$ under $\pi_M$ gives $b_K(F\circ\pi_M,\nu)\le b_K(F,(\pi_M)_*\nu)$. The image still represents zero. This proves [(4.3.32)](#equation-one-exceptional-law-models-every-weighted-analytic-simultaneous-conclusion-2).

For completeness [(4.3.31)](#equation-one-exceptional-law-models-every-weighted-analytic-simultaneous-conclusion) also realizes each $\mathcal H_\lambda$ isometrically as a reducing subspace for the transferred algebra multipliers in a Hilbert space ultraproduct along any free ultrafilter on this subsequence. Define the isometry first by $[T_j x]$ for analytic polynomials $x$, then extend. The multipliers intertwine there by uniform approximation. For adjoints, their orthogonal projection onto the range is the transferred adjoint by this intertwining. Its norm is already the norm of the full adjoint on those vectors, by [(4.3.31)](#equation-one-exceptional-law-models-every-weighted-analytic-simultaneous-conclusion). Hence the range is reducing. In the second case this range is orthogonal to all constant sequences of vectors, by the weak convergence. No ultraproduct statement is needed to deduce [(4.3.32)](#equation-one-exceptional-law-models-every-weighted-analytic-simultaneous-conclusion-2) or [(4.3.33)](#equation-one-exceptional-law-models-every-weighted-analytic-simultaneous-conclusion-3).

In particular this construction retains the exact full inverse cost from [§4.1](#section-one-representing-measure) for each fixed gapped algebra row. Namely

<a id="equation-one-exceptional-law-models-every-weighted-analytic-from-projections-to-weighted-costs-2"></a>

$$
\inf_{FG=1,\ G\in A^m}\|G\|_\infty
             =1/\gamma_{\rm ess}((M_F^\nu)^*) .
\tag{4.3.39}
$$

 To see the nontrivial inequality, for every probability $\lambda$ the adjoint on $\mathcal H_\lambda$ has minimum modulus at least the essential minimum modulus on $\mathcal H_\nu$, by transferring unit polynomial tests that become weakly null and projecting away any fixed finite-dimensional space. The adjoint lower bound provides a Hilbert space solution of $FG=1$ of norm at most its reciprocal. Algebra solutions achieve arbitrarily close norms in $\mathcal H_\lambda$, by approximation followed by correction using any fixed algebra inverse of this individual row. The supremum of these costs over all probabilities is the uniform cost by separation of the convex upward set of continuous majorants of squared solution norms from the open set below a smaller constant. The reverse bound follows by applying any algebra inverse as a multiplier. This establishes [(4.3.39)](#equation-one-exceptional-law-models-every-weighted-analytic-from-projections-to-weighted-costs-2) without a uniform inverse theorem. The exact norm and the approximation limits have not been bounded here independently of the row.

<a id="section-analytic-averages-and-first-moments"></a>

## 4.4. Analytic averages and first moments

Extremality gives identities for analytic averages and restrictions on the first mixed moment. The semidefinite representation in [Proposition 4.4.4](#proposition-moment-rectangles-and-contraction-tangents) treats a finite rectangle of moments. The square and cube tests in [Proposition 4.4.5](#proposition-a-square-and-cube-estimate-for-the-first-mixed-moment) exploit compatibility among powers of a common analytic function.

<a id="proposition-analytic-averages-from-a-point-extremum"></a>

### Proposition 4.4.1. Analytic averages from a point extremum (conditional)

Conditional calculations and a test of their scope. Use the strict-gap class with constant axes of [Lemma 2.9.7](duality-and-the-slice-norm.md#lemma-point-coefficients-and-exact-equalities-on-a-normalized-class). Assume its common limiting coefficient is $s>1$. Use [(2.9.31)](duality-and-the-slice-norm.md#equation-two-coordinate-residuals-on-the-normalized-class-simultaneous-saturation-in-the-two-directions)–[(2.9.33)](duality-and-the-slice-norm.md#equation-two-coordinate-residuals-on-the-normalized-class-simultaneous-saturation-in-the-two-directions-3), with $r_j\to r=1/s,\ 0<r<1$. Omit $j$ except on $r_j$. All small errors refer to the same sequence. The sector $zwA$ is used only to obtain $h$, with $h(0,0)=0$.

<a id="part-analytic-averages-from-a-point-extremum-a-positive-family-and-its-taylor-coefficients"></a>

#### (i) A positive family and its Taylor coefficients

Write $B_c(u)=(c-u)/(1-cu)$ for $0<c<1$, and put

<a id="equation-analytic-averages-from-a-point-extremum-a-positive-family-and-its-taylor"></a>

$$
v=B_{r_j}(h),\qquad
 P_b(u)=\Re\frac{1+\bar b u}{1-\bar b u},\qquad
 \Lambda_t(a)=\int a P_{B_{r_j}(t)}(h)\,d\nu,\qquad
 d\mu=P_{r_j}(h)d\nu .
\tag{4.4.1}
$$

 Thus $v$ is a Schur multiple of the row in the sense $v=F r_j G/(1-r_jh)$. Its representing column need not be uniformly bounded. Every density in [(4.4.1)](#equation-analytic-averages-from-a-point-extremum-a-positive-family-and-its-taylor) gives a probability. Uniformly on compact $t$-disks they are bounded above and below relative to $\nu$. For $a\in\mathcal H_\nu$, the integral against $P_b(h)$ equals $\int a/(1-b\bar h)d\nu$, since $\nu$ represents the origin. In particular $\Lambda_t(a)$ is analytic, $\Lambda_{r_j}(a)=a(0,0)$ in the extended sense, and

<a id="equation-analytic-averages-from-a-point-extremum-a-positive-family-and-its-taylor-2"></a>

$$
\sup_{\|Y\|_{L^2(\nu)}\le1}
        |\Lambda_0(FY)|=o(1),\qquad Y\in\mathcal H_\nu^m.
\tag{4.4.2}
$$

 This follows by pairing against $x/d$ in [(2.9.31)](duality-and-the-slice-norm.md#equation-two-coordinate-residuals-on-the-normalized-class-simultaneous-saturation-in-the-two-directions),[(2.9.33)](duality-and-the-slice-norm.md#equation-two-coordinate-residuals-on-the-normalized-class-simultaneous-saturation-in-the-two-directions-3).

For each $R<1$, uniformly for $|t|\le R$, analytic $a$ of $L^2(\nu)$-norm at most one and disk algebra Schur $p$,

<a id="equation-analytic-averages-from-a-point-extremum-a-positive-family-and-its-taylor-3"></a>

$$
\begin{aligned}
 \Lambda_t(p(v)a)&=p(t)\Lambda_t(a)+o_R(1),\\
 \Lambda_t(a)&=\int \frac{a}{1-t\bar v}\,d\mu+o_R(1).
 \end{aligned}
\tag{4.4.3}
$$

 Indeed the first identity follows from the corresponding assertion in the $h,b$ coordinates. There, $(h-b)/(1-b\bar h)=h-b(1-|h|^2)/(1-b\bar h)$. The divided difference of a Schur function at $b$ is bounded by $2/(1-|b|)$, so the first term integrates to zero and [(2.9.33)](duality-and-the-slice-norm.md#equation-two-coordinate-residuals-on-the-normalized-class-simultaneous-saturation-in-the-two-directions-3) bounds the other one. For the second identity the ratio $P_{B_{r_j}(t)}(h)/P_{r_j}(h)$ equals $P_t(v)$ on $|h|=1$ and differs from it by $O_R(1-|h|^2)$ elsewhere by the uniform smoothness on the closed disk for large $j$. The extra positive powers of $v$ in $P_t(v)$ contribute $o_R(1)$ by the first identity at zero. These bounds also hold for Hilbert-valued tests by scalar pairing. Cauchy's formula gives each fixed Taylor coefficient, with an error uniform in these same tests. Finally $\int(1-|v|^2)d\mu=o(1)$, so $v_*\mu$ converges to Haar.

<a id="part-analytic-averages-from-a-point-extremum-joint-tensor-bounds"></a>

#### (ii) Joint tensor bounds

For any Hilbert row $Q$ with $|Q|\le1$ and $\|\int Q^{\otimes n}d\mu\|=o(1)$ for each fixed $n\ge1$, one has for fixed $0<\rho<1$ and all scalar $a\in L^2(\mu)$

<a id="equation-analytic-averages-from-a-point-extremum-joint-tensor-bounds"></a>

$$
|\textstyle\int a\,d\mu|^2+
 \sum_{n\ge1}\rho^n\left(
 \|\textstyle\int a\,Q^{\otimes n}d\mu\|^2+
 \|\textstyle\int a\,\bar Q^{\otimes n}d\mu\|^2\right)
 \le (1+o_\rho(1))\|a\|_2^2 .
\tag{4.4.4}
$$

 Use the symmetric nonnegative kernel $\Re[(1+\rho Q(x)Q(y)^*)/(1-\rho Q(x)Q(y)^*)]$. The row integrals are $1+o_\rho(1)$ uniformly by geometric summability. Integrate $2|a(x)a(y)|\le |a(x)|^2+|a(y)|^2$ and expand the quadratic form. No bound on the length of $Q$ is needed. With exact vanishing, $\rho\uparrow1$ is allowed directly by monotone convergence of the series.

Pass to a subsequence with $F(0,0)\to c$ and with limits

$$
D_{\ell n}=\lim [t^\ell]\Lambda_t(F^{\otimes n})
      =\lim\int\bar v^\ell F^{\otimes n}d\mu,\qquad \ell,n\ge1 .
$$

 View $D_{\ell n}$ as a row on tensor columns. Then

<a id="equation-analytic-averages-from-a-point-extremum-joint-tensor-bounds-2"></a>

$$
\|D:\bigoplus_{n\ge1}(\mathbb C^m)^{\otimes n}
        \to\ell^2(\mathbb N_+)\|\le1,\qquad
 \sum_{\ell\ge1}r^\ell D_{\ell n}=c^{\otimes n}.
\tag{4.4.5}
$$

 Indeed [(4.4.2)](#equation-analytic-averages-from-a-point-extremum-a-positive-family-and-its-taylor-2) gives all required moments for $Q=F$. Test [(4.4.4)](#equation-analytic-averages-from-a-point-extremum-joint-tensor-bounds) on $\sum_{\ell=1}^k a_\ell\bar v^\ell$, retain any finite block, pass to the limit and then let $\rho\uparrow1$. The second identity follows from [(4.4.1)](#equation-analytic-averages-from-a-point-extremum-a-positive-family-and-its-taylor), boundedness on the entire $t$-disk and geometric summability at $r_j$. In particular

$$
\sum_n\|D_{1n}\|^2\le1,\qquad
 \sum_n\|c^{\otimes n}-rD_{1n}\|^2\le r^4/(1-r^2).
$$

 If $|c|=r$, Schwarz equality for the limiting first moment gives $D_{11}=c/r$. Thus $\int|F-vc/r|^2d\mu\to0$. More generally Schwarz–Pick applied to the projection along $c$ of the limiting first moment divided by $t$ gives $\|D_{11}\|\ge\max(0,(|c|/r-r)/(1-|c|))$.

For $0\le u\le1$ take $Q=(\sqrt u\,v,\sqrt{1-u}\,F)$. Its moments vanish asymptotically by [(4.4.2)](#equation-analytic-averages-from-a-point-extremum-a-positive-family-and-its-taylor-2),[(4.4.3)](#equation-analytic-averages-from-a-point-extremum-a-positive-family-and-its-taylor-3). Taking $a=\bar v^k$ for fixed $k\ge1$ gives

<a id="equation-analytic-averages-from-a-point-extremum-joint-tensor-bounds-3"></a>

$$
u^k+\sum_{n\ge1}\sum_{b=0}^{k-1}
 \binom{n+b}{b}u^b(1-u)^n \|D_{k-b,n}\|^2\le1 .
\tag{4.4.6}
$$

 Use the orthogonal tensor positions of the $v$ entries and $\int(1-|v|^2)d\mu=o(1)$, retaining only the indicated terms. The order of limits in [(4.4.5)](#equation-analytic-averages-from-a-point-extremum-joint-tensor-bounds-2) and [(4.4.6)](#equation-analytic-averages-from-a-point-extremum-joint-tensor-bounds-3) matters. These arguments do not bound the tails of the original unweighted series uniformly.

<a id="part-analytic-averages-from-a-point-extremum-a-branch-point-test"></a>

#### (iii) A branch point test

These moment identities alone do not imply a derivation on products. Take $v$ Haar under $\mu$ and give equal conditional weights to the two roots of

$$
q^2=v(v-r)/(1-rv).
$$

 Set $h=B_r(v),\ d\nu=P_r(v)d\mu$ and use the closed algebra generated by $v,q$ on the resulting curve. Conditional averaging of a polynomial kills odd powers of $q$ and gives a disk algebra function of $v$. The family [(4.4.1)](#equation-analytic-averages-from-a-point-extremum-a-positive-family-and-its-taylor) is exactly evaluation of that average at $v=t$. In particular $\nu$ represents $(v,q)=(r,0)$ and $\mu$ represents $(0,0)$. The row $F=(\alpha v,\sqrt{1-\alpha^2}\,q)$, $0<\alpha<1$, has boundary norm one, $v$ belongs to its ideal, and its value at the first point has norm $\alpha r>0$. But $[t]\Lambda_t(F_2^2)=-(1-\alpha^2)r$. Here the row vanishes at the second point. This example tests only the moment argument and does not furnish a gapped bidisk row.

<a id="proposition-an-exact-norming-law-and-two-complementary-defects"></a>

### Proposition 4.4.2. An exact norming law and two complementary defects

Work with a fixed algebra row $F$, $\delta\le |F|\le1$ on the closed bidisk. Denote by $K$ the infimum of the uniform Euclidean norms of algebra columns solving $FG=1$, and put $\lambda=1/K>0$. Finiteness for each individual row follows from the maximal ideal theorem. All projections below are exact. The measure provided here need not be regular and the limiting extremizing column need not belong to the bidisk algebra.

<a id="part-an-exact-norming-law-and-two-exact-attainment-in-one-weighted-analytic-space"></a>

#### (i) Exact attainment in one weighted analytic space

There is a probability $\sigma$ on the torus with $\inf_{Fg=\lambda}\int |g|^2d\sigma=1$ for algebra columns. Use [(39.1.1)](localization-and-domination.md#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-choice-of-tests-for-any) for a fixed row, let the separation slack tend to zero and use weak compactness against each fixed solution. Equivalently separate directly from the open set strictly below one. This weighted infimum is unchanged in $\mathcal H^m$, $\mathcal H=\overline{\mathcal A}^{L^2(\sigma)}$. Approximate by algebra columns then correct by one fixed algebra inverse. Let $g\in\mathcal H^m$ be the unique minimizer. Any algebra $g_i$ with $Fg_i=\lambda,\ \|g_i\|_\infty\to1$ satisfies

<a id="equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic"></a>

$$
\|g_i-g\|^2=\|g_i\|^2-1\to0,\qquad |g|=1\quad\sigma\text{-a.e.}
\tag{4.4.7}
$$

 Indeed $|g|\le1$ by an a.e. subsequence and its norm is one. The multiplier $M_g$ is an isometry into $\mathcal H^m$. The multipliers of $g_i$ and their adjoints converge strongly to those of $g$, using the uniform bound and bounded test functions in the ambient $L^2$ followed by compression.

Write $A=M_F M_F^*$, $\mathcal R=\ker M_F$ on the analytic column space and $D=(I-P_\mathcal R)M_g$. Then

<a id="equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2"></a>

$$
\begin{aligned}
  &\lambda^2 I\le A\le I,\qquad
      D=\lambda M_F^* A^{-1},\qquad D^*D=\lambda^2 A^{-1},\\
  &D1=g,\qquad A1=\lambda^2 1,\qquad M_F^*1=\lambda g .
 \end{aligned}
\tag{4.4.8}
$$

 Use $M_F M_g=\lambda I$ for the first lower bound and use the unique solution orthogonal to the kernel for $D$. The contraction $D$ attains its norm on 1, hence $D^*D1=1$. These facts imply the last two identities. In particular $\int F Y\,d\sigma=\lambda\langle Y,g\rangle$ for all analytic columns. Here the inner product is linear in its first entry.

<a id="part-an-exact-norming-law-and-two-complementary-agler-terms"></a>

#### (ii) Complementary Agler terms

For every $x\in\mathcal H$ one has

<a id="equation-an-exact-norming-law-and-two-complementary-complementary-agler-terms"></a>

$$
\begin{aligned}
 (1-\lambda^2)\|x\|^2
 &=\langle (I-A)x,x\rangle+
    \|(I-M_g M_g^*)M_F^*x\|^2,\\
 \|(I-M_gM_g^*)M_F^*M_a^*1\|^2
 &=\lambda^2\left(\|M_a^*g\|^2-\|M_a^*1\|^2\right)
                 \le\lambda^2\|a\|_\infty^2,\quad a\in\mathcal A .
 \end{aligned}
\tag{4.4.9}
$$

 The second summand vanishes at $x=1$, and the second identity uses [(4.4.8)](#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2) and adjoint commutation. For rows $a$ with a common pointwise square bound, the estimates can be summed over entries with that same square bound by compression of multiplication. The first summand is the Agler defect [(8.6.30)](delayed-division-and-powers.md#equation-the-agler-defect-at-two-moving-scales-an-unconditional-isometric-identity-2) at the boundary for polynomial inner rows. For arbitrary algebra rows it is the limit, as $r,s\uparrow1$, of the *sum* of the $Z$ term and the two scaled $A,B$ terms from [(8.6.30)](delayed-division-and-powers.md#equation-the-agler-defect-at-two-moving-scales-an-unconditional-isometric-identity-2).

There is also a positive Agler decomposition for the second summand. Choose $g_i$ as in [(4.4.7)](#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic), $c_i=\|g_i\|_\infty$, $u_i=g_i/c_i$. The matrix kernel $I_m-u_i(z,w)u_i(a,b)^*$ has a decomposition [(8.6.29)](delayed-division-and-powers.md#equation-the-agler-defect-at-two-moving-scales-an-unconditional-isometric-identity) with matrix-valued factors. For the finite point proof one separates block matrices and uses the same commuting contractions, with a distinguished vector for each of the $m$ output coordinates. The joint dilation bounds the norm of the sum $\sum_k \overline{u_{i,k}}(T_1,T_2)\xi_k$ by $(\sum_k\|\xi_k\|^2)^{1/2}$, where bars conjugate polynomial coefficients. This contradicts strict separation. The Gram space construction and compact extension are unchanged. Sandwiching by $F(z,w)$ and $F(a,b)^*$ gives the kernel

$$
F(z,w)F(a,b)^*-\lambda^2/c_i^2 .
$$

 Here positivity means the two Gram kernels in the Agler formula are positive. The displayed difference itself need not be a positive kernel. Evaluate the hereditary identity at $rU_z,sU_w$ as in [(8.6.30)](delayed-division-and-powers.md#equation-the-agler-defect-at-two-moving-scales-an-unconditional-isometric-identity-2), including all scaled and projection terms. First take $r,s\uparrow1$ at fixed $i$, using uniform convergence of $F,u_i$, then take $i\to\infty$. The resulting quadratic form is $A-\lambda^2 I$, giving exactly the second term of [(4.4.9)](#equation-an-exact-norming-law-and-two-complementary-complementary-agler-terms). No bound uniform in the degree or in the rate of radial convergence is asserted.

<a id="part-an-exact-norming-law-and-two-a-scalar-compression-for-inner-pairs"></a>

#### (iii) A scalar compression for inner pairs

If $m=2$ and $|F|=1$ on the torus, set $R=(-F_2,F_1)^{\mathsf T}$, $u=R^*g$. Then $\mathcal R=M_R\mathcal H$ with $M_R$ isometric. The kernel equality follows from an algebra inverse by the two-component determinant formula. Pointwise

$$
g=\lambda F^*+uR,\qquad |u|^2=1-\lambda^2,\qquad u\perp\mathcal H .
$$

 Let $T=P_\mathcal H M_u|_\mathcal H=M_R^*M_g$ and $H=(I-P_\mathcal H)M_u|_\mathcal H$, using ambient multiplication. Then

<a id="equation-an-exact-norming-law-and-two-complementary-a-scalar-compression-for-inner-pairs"></a>

$$
\boxed{\quad A=\lambda^2(I-T^*T)^{-1},\quad
 H^*H=\lambda^2(A^{-1}-I),\quad T1=0 .\quad}
\tag{4.4.10}
$$

 Indeed $D^*D=I-T^*T$. Exchanging the columns $g,R$ and rotating gives, for $J=(-g_2,g_1)$,

$$
M_J M_J^*=\lambda^2(I-TT^*)^{-1}.
$$

 Use $JR=\lambda$, $|g|=1$, and the inverse matrix with columns $g,R$ on $\mathcal H^2$, whose determinant is $\lambda$. The kernel of $M_J$ is exactly $M_g\mathcal H$. The spectra away from the bottom value $\lambda^2$ thus correspond by polar decomposition. A bottom eigenvector for the second operator requires $\ker T^*\ne0$, which has not been established. The hypothesis of two entries is significant. The inner completion in [(8.6.28)](delayed-division-and-powers.md#equation-two-squares-and-delayed-inner-rows-a-reduction-at-a-fixed-budget) adds two further entries.

<a id="proposition-the-first-mixed-moment-of-a-slice-law"></a>

### Proposition 4.4.3. The first mixed moment of a slice law

Use the disk algebra $A_1$, bidisk algebra $\mathcal A$ and probabilities $\mathcal P_z$ on the torus annihilating $z\mathcal A$. For $p\in A_1$ put

$$
M(p)=\max_{\nu\in\mathcal P_z}\left|\int z\overline{p(w)}\,d\nu\right|,
 \qquad D(p)=\operatorname{dist}_{L^\infty(\mathbb T)}
                                    (\bar p,H^\infty).
$$

 Use normalized Haar measures. Both quantities depend only on $p$ modulo constants. The same maximum holds with $z^N$ in place of $z$ at every positive integer $N$, by pushforward and uniform lifting to the $N$-th roots.

<a id="part-the-first-mixed-moment-of-a-a-strictness-criterion"></a>

#### (i) A strictness criterion

For every $p\in A_1$

$$
\tfrac12 D(p)\le M(p)\le D(p).
$$

 For nonconstant $p$ there is exact equality at the upper end if and only if

<a id="equation-the-first-mixed-moment-of-a-slice-a-strictness-criterion"></a>

$$
p=c+a B,\qquad a\ne0,\quad
            B\text{ a nonconstant finite Blaschke product}.
\tag{4.4.11}
$$

 For polynomials this requires a single nonconstant monomial. This statement makes no sharpness claim for the factor $1/2$.

Here are details, including the use of singular probabilities. The two elementary distance formulas are

$$
D(p)=\operatorname{dist}_{C(\mathbb T)}(\bar p,A_1)
 =\sup_{\substack{g\in H^1_0\\\|g\|_1\le1}}
                      \left|\int g\bar p\,dm\right| .
$$

 For the first equality dilate any $H^\infty$ approximant and use the Poisson convergence of the continuous datum. For the second use Hahn–Banach and the disk F. and M. Riesz theorem on annihilating measures. An $H^\infty$ approximant of norm error $D(p)$ exists by weak-star compactness. The displayed upper bound follows by disk algebra approximation. For the lower bound, given $g\in H^1_0$ of first norm one, the probability with density

$$
|g(w)|+\Re(\bar z g(w))
$$

 relative to product Haar belongs to $\mathcal P_z$. The coefficient of interest integrates against $g/2$.

Suppose $M(p)=D(p)>0$. A maximizing $\nu$ exists by compactness. Define the complex measures on the $w$ circle

$$
\beta_k(E)=\int_{w\in E} z^k\,d\nu,\qquad k\ge1.
$$

 Write $\sigma$ for the $w$ marginal. Each $\beta_k$ annihilates $A_1$, so $\beta_k=g_k dm$ with $g_k\in H^1_0,\ \|g_k\|_1\le1$. Equality in the estimate $|\int g_1\bar p|\le D(p)\|g_1\|_1$ gives $\|g_1\|_1=1$. Since $|\beta_1|\le\sigma$, we have $\sigma=|g_1|dm$. Conditional expectation of the unit variable $z$ at fixed $w$ has modulus one, hence $z=Z(w)$ almost surely, with $Z=g_1/|g_1|$. The nonzero Hardy function $g_1$ is nonzero almost everywhere by disk uniqueness.

The full sequence of moment constraints is useful here. It forces $Z$ inner. Indeed $g_k=g_1 Z^{k-1}$ on the boundary and $g_k g_1^{k-2}=g_2^{k-1}$ in the disk for $k\ge2$ by uniqueness in a positive Hardy exponent. At every interior $b$ with $g_1(b)\ne0$, the sequence $g_k(b)$ is uniformly bounded by the $H^1$ evaluation bound. Thus $|g_2/g_1|\le1$ there. Removable singularities give the analytic contraction with boundary values $Z$.

Now let $a_0\in H^\infty$ be a best approximant to $\bar p$. Equality in integration against $g_1$ forces

$$
\bar p-a_0=\gamma\bar Z\quad\text{a.e.},
                 \qquad |\gamma|=D(p).
$$

 Conjugating shows that $a_0$ is constant by Fourier support. Thus $Z$ is a nonconstant disk algebra inner function, necessarily a finite Blaschke product. For the last assertion the zeros stay in a compact subdisk, and after factoring them out apply the maximum principle to the remaining function and its reciprocal. For polynomial $p$, the inner polynomial has just one nonzero coefficient by comparing the extreme frequencies of its squared modulus.

Conversely if $p=c+a B$, choose a zero $b$ of $B$. Take $w$ with Poisson law at $b$ and $z=B(w)$. This gives a law in $\mathcal P_z$ with mixed moment of modulus $|a|$, while $D(p)\le |a|$. This proves [(4.4.11)](#equation-the-first-mixed-moment-of-a-slice-a-strictness-criterion).

<a id="part-the-first-mixed-moment-of-a-a-logarithmic-trace-derivative"></a>

#### (ii) A logarithmic trace derivative

Let $V_r$ be a continuous real weight on the torus with $V_r=-r\Re(z\bar p(w))+O(r^2)$ uniformly. In the notation of [Proposition 18.6.7](selection-composition-and-retractions.md#proposition-exact-trace-loss-on-a-small-parameter-disk),

<a id="equation-the-first-mixed-moment-of-a-slice-a-logarithmic-trace-derivative"></a>

$$
L(r)=rM(p)+O(r^2),\qquad r\downarrow0.
\tag{4.4.12}
$$

 For the lower bound, a feasible $H$ has trace one at $z=0$. Its dilations therefore have integral one under every $\nu\in\mathcal P_z$. Use the product Poisson inequality $|H|\le e^\ell P[e^{V_r}]$, then take the dilation to the boundary on the continuous majorant. This gives $1\le e^\ell\int e^{V_r}d\nu$. Rotate $z$ so that the real part achieves $M(p)$, and expand. This argument does not assume the law is Jensen.

For the upper bound the infimum over $A\in z\mathcal A$ of $\max_{\mathbb T^2}(\Re A-V_r)$ is exactly $\max_{\nu\in\mathcal P_z}-\int V_r d\nu$. Indeed strict separation from the open cone of strictly negative continuous functions, after subtracting any smaller constant, gives a positive functional annihilating $\Re(z\mathcal A)$. Normalize it to have mass one. Use $H=\exp A$ and expand the maximum, with a uniform quadratic remainder. The same upper bound thus holds even for invertible algebra lifts.

Together these results say that the best single holomorphic coefficient used to correct $\bar p$ need not give the best first-order trace cost when higher $z$ powers are allowed. For example $p(w)=w+w^2$ has $M(p)<D(p)$. This is a scalar trace calculation and does not bound uniform quadratic division for gapped rows.

<a id="proposition-moment-rectangles-and-contraction-tangents"></a>

### Proposition 4.4.4. Moment rectangles and contraction tangents

Consequences of the rational inner realization in [Proposition 11.4.5](semigroup-curves-and-concentrated-measures.md#proposition-a-finite-rectangle-for-the-original-weighted-test). Notation $M,D$ is from [Proposition 4.4.3](#proposition-the-first-mixed-moment-of-a-slice-law). We use inner products linear in the first argument.

<a id="part-moment-rectangles-and-contraction-tangents-matching-every-moment-in-a-rectangle"></a>

#### (i) Matching every moment in a rectangle

Let $N,e\ge0,\ h=N+1$. The Fourier moments

$$
c_{kj}=\int \bar z^k w^j d\nu,\qquad
                 0\le k\le N,\quad 0\le j\le e,\qquad
                 \nu\in\mathcal P_z
$$

 are precisely the projections

<a id="equation-moment-rectangles-and-contraction-tangents-matching-every-moment-in-a-rectangle"></a>

$$
c_{kj}=\langle v_{N,0},v_{N-k,j}\rangle,\qquad
        \|v_{00}\|=\|v_{N,0}\|=1,\quad\text{(11.4.34)}.
\tag{4.4.13}
$$

 This is a finite semidefinite representation, including all other frequencies of the symmetric rectangle by conjugation and the condition $\nu\perp z\mathcal A$. In particular it does not require that the law be Jensen.

For necessity take $v_{ij}=T_z^i T_w^j z^N$ in the analytic closure of the law. Then $T_z 1=0$, as required for the zero edge. For sufficiency the defect identity in [(11.4.38)](semigroup-curves-and-concentrated-measures.md#equation-a-finite-rectangle-for-the-original-weighted-a-rational-inner-realization-of-every) gives $Dv_{i0}=0$ for $i<N$, since the norms stay one. Thus $\mathcal J v_{00}=z^N\xi$ with $\xi=Dv_{N,0}$ a unit vector. Use [(11.4.40)](semigroup-curves-and-concentrated-measures.md#equation-a-finite-rectangle-for-the-original-weighted-a-rational-inner-realization-of-every-3) with this $\xi$, irrespective of the original value of $p=\|Dv_{00}\|$. The two adjoint intertwining relations give exactly [(4.4.13)](#equation-moment-rectangles-and-contraction-tangents-matching-every-moment-in-a-rectangle). The rational inner dimension is at most $(N+1)(e+1)-N$ and the state dimension at most $(N+1)e$. The first saving uses the $N$ zero columns of the defect matrix. A single such law matches all moments in the rectangle exactly.

<a id="part-moment-rectangles-and-contraction-tangents-the-first-derivative"></a>

#### (ii) The first derivative

Let $p(w)=\sum_{j=0}^d p_j w^j,\ d\ge1$. For a contraction $T$ put $D_T=(I-T^*T)^{1/2}$. There is an explicit maximum with matrix size at most $2d-1$:

<a id="equation-moment-rectangles-and-contraction-tangents-the-first-derivative"></a>

$$
\boxed{\displaystyle
 M(p)=\max_{T,\,\|x\|=1}
   \left\|\sum_{k+l<d}p_{k+l+1}
      (D_T T^l x)\,(D_{T^*}T^{*k}x)^*\right\|_1 .}
\tag{4.4.14}
$$

 Here $k,l\ge0$ and the norm inside the maximum is trace norm. In particular the maximum is attained by the spectral law of a rational inner matrix of order at most $2d-1$.

Indeed $M(p)$ is the maximum of

$$
|\langle [z]p(W(z))x,x\rangle|
$$

 over Schur matrices $W$ and unit vectors. The inclusion of the original moments follows from [(4.4.13)](#equation-moment-rectangles-and-contraction-tangents-matching-every-moment-in-a-rectangle) with $N=1,e=d$. For any Schur matrix, compress to $\operatorname{span}\{T^l x,T^{*k}x:0\le l,k<d\}$ where $T=W(0)$. The compressed matrix is Schur, its first derivative is the compression of the first derivative, and the displayed scalar coefficient is unchanged by the explicit product rule. It remains to check the reverse inclusion for the maximum.

The possible $V=W'(0)$ at a fixed $T$ are exactly $D_{T^*} C D_T$ for contractions $C$. Necessity follows by compressing multiplication by $W$ to two coefficients, giving $\|Tx\|^2+\|Vx+Ty\|^2\le\|x\|^2+\|y\|^2$. For strict $T$, maximize over $y$ to get $\|D_{T^*}^{-1} Vx\|^2\le\|D_T x\|^2$. For the general case apply the strict result to $rW$ and take a convergent subsequence of contractions as $r\uparrow1$. For sufficiency use

<a id="equation-moment-rectangles-and-contraction-tangents-the-first-derivative-2"></a>

$$
W(z)=T+zD_{T^*} C(I+zT^* C)^{-1}D_T .
\tag{4.4.15}
$$

 The unitary $\begin{pmatrix}T&D_{T^*}\\D_T&-T^*\end{pmatrix}$ sends $(v,z C u)$ to $(W(z)v,u)$ with $u=(I+zT^* C)^{-1}D_T v$. Compare norms. For unitary $C$ this gives boundary unitarity away from finitely many possible exceptional points, and a rational inner matrix.

The product rule pairs $C$ in trace duality with the matrix in [(4.4.14)](#equation-moment-rectangles-and-contraction-tangents-the-first-derivative). The maximum is its trace norm and a unitary $C$ attains it, also at deficient rank by extension of the polar factor. Now [(11.4.40)](semigroup-curves-and-concentrated-measures.md#equation-a-finite-rectangle-for-the-original-weighted-a-rational-inner-realization-of-every-3) gives the reverse inclusion for the maximum. Compactness holds at the indicated fixed size by zero padding.

For comparison, the matrices having columns $D_T T^l x$ and $D_{T^*}T^{*k} x$ each have Hilbert–Schmidt norm at most one, by telescoping. Thus the right side of [(4.4.14)](#equation-moment-rectangles-and-contraction-tangents-the-first-derivative) is at most $\|(p_{k+l+1})_{0\le k,l<d}\|$, with out-of-range entries zero. The latter is $D(p)$, by factoring $H^1_0$ functions as $w u v$ with $u,v\in H^2$ and product of norms equal to the first norm. The same $T,x$ must produce **both** families in [(4.4.14)](#equation-moment-rectangles-and-contraction-tangents-the-first-derivative). The upper bound from freely choosing them is generally strict by [(4.4.11)](#equation-the-first-mixed-moment-of-a-slice-a-strictness-criterion).

<a id="proposition-a-square-and-cube-estimate-for-the-first-mixed-moment"></a>

### Proposition 4.4.5. A square and cube estimate for the first mixed moment

Use the two seminorms $M,D$ in [Proposition 4.4.3](#proposition-the-first-mixed-moment-of-a-slice-law). The elementary lower factor there can be strictly improved, uniformly over the disk algebra. In detail,

<a id="equation-a-square-and-cube-estimate-for-the"></a>

$$
\boxed{\displaystyle
     \frac12+10^{-156}\ \le\
      \inf_{\substack{p\in A(\mathbb D)\\D(p)>0}}\frac{M(p)}{D(p)}
       \ \le\ \frac2\pi .}
\tag{4.4.16}
$$

 The small explicit saving is just for definiteness. We have not determined the sharp constant. These estimates address the first variation in [(4.4.12)](#equation-the-first-mixed-moment-of-a-slice-a-logarithmic-trace-derivative), not the unrestricted bidisk corona bound.

<a id="part-a-square-and-cube-estimate-for-recovering-a-phase-against-an-analytic-density"></a>

#### (i) Recovering a phase against an analytic density

Write $d\Lambda=\log(1/|w|^2)dA(w)$ with area normalized by $\pi$. For $g\in H^1_0,\ \|g\|_1=1$ let $g=u v$, where $u,v\in H^2$, $|u|^2=|v|^2=|g|$ on the circle. This is ordinary disk inner-outer factorization. Put $d\mu=|g|\,dm$. Let $a,b$ be analytic contractions, continuous up to the boundary, and $c=b^2-a^3,\ \eta=\|c\|_{L^2(\mu)}$. Choose a twice continuously differentiable cutoff $\chi(t)$ equal to zero for $t\le1$ and one for $t\ge4$, with $0\le\chi\le1,\ |\chi'|,|\chi''|\le1$. For example on the middle interval use $10s^3-15s^4+6s^5,\ s=(t-1)/3$. For $0<r<1/4$ set

$$
H=\chi(|a|^2/r^2)\frac b a,\qquad L=1+3\log(1/r)
$$

 with $H=0$ near the zeros of $a$. Then

<a id="equation-a-square-and-cube-estimate-for-the-recovering-a-phase-against-an-analytic"></a>

$$
\left|\int_{\mathbb T} g H\,dm\right|
        \le 406\sqrt{r}\,L+16\eta/r^6.
\tag{4.4.17}
$$

 In particular, if $a,b$ converge in $L^2(\mu)$ to the square and cube of a common unimodular phase $f$ along a sequence (all data allowed to vary), then $\int g f\,dm\to0$. First keep $r$ fixed, using

<a id="equation-a-square-and-cube-estimate-for-the-recovering-a-phase-against-an-analytic-2"></a>

$$
\|H-f\|_{L^1(\mu)}
    \le r^{-1}\big(\|b-f^3\|_{L^2(\mu)}
                  +2\|a-f^2\|_{L^2(\mu)}\big).
\tag{4.4.18}
$$

 For this inequality, on $|a|\ge2r$ divide $b-af$ by $a$. Where the cutoff differs from one use $1\le2|a-f^2|$ and divide the cutoff term only if $|a|\ge r$. Then decrease $r$.

Here is the proof with constants. For any analytic contraction $q$ and $x\in H^2$,

<a id="equation-a-square-and-cube-estimate-for-the-recovering-a-phase-against-an-analytic-3"></a>

$$
\|q' x\|_{L^2(d\Lambda)}\le2\|x\|_2,\qquad
 \|\mathbf1_{\{|q|\le t\}}q' x\|_{L^2(d\Lambda)}
       \le 2t\sqrt{\mathrm e\log(1+t^{-2})}\ \|x\|_2 .
\tag{4.4.19}
$$

 The first follows by differentiating $qx$ and using $\int |x'|^2 d\Lambda=\|x\|_2^2-|x(0)|^2$. For the second use the subharmonic potential $\psi=\log(1+|q|^2/t^2)/\log(1+t^{-2})$. Green's formula for $\exp(\psi)|x|^2$ bounds $\int |x|^2\partial\bar\partial\psi\,d\Lambda$ by $\mathrm e\|x\|_2^2$, since the other term in its mixed derivative is $\exp(\psi)|x'+x\partial\psi|^2$ and $0\le\psi\le1$. Here $\partial\bar\partial$ means the scalar mixed derivative, one fourth the Laplacian. On $|q|\le t$, $\partial\bar\partial\psi\ge1/(4t^2\log(1+t^{-2}))$.

Since $g(0)=0$, Green's formula for $gH$ bounds the left side of [(4.4.17)](#equation-a-square-and-cube-estimate-for-the-recovering-a-phase-against-an-analytic) by the integral over $r\le|a|\le2r$ of

<a id="equation-a-square-and-cube-estimate-for-the-recovering-a-phase-against-an-analytic-4"></a>

$$
\frac{|g'||b||a'|}{r^2}
  +\frac{|g||b'||a'|}{r^2}
  +\frac{2|g||b||a'|^2}{r^3}
\tag{4.4.20}
$$

 against $d\Lambda$. Indeed $\bar\partial H=b\chi'(|a|^2/r^2)\overline{a'}/r^2$. For rigor one can first apply Green on every smaller disk of radius $R$, with logarithm $\log(R^2/|w|^2)$, and then let $R\uparrow1$. The boundary products converge in first norm, and [(4.4.19)](#equation-a-square-and-cube-estimate-for-the-recovering-a-phase-against-an-analytic-3) gives absolute integrability, also for $g'=u'v+u v'$.

On the part with $|c|\le r^3$, one has $|b|\le3 r^{3/2}$. For $x=u,v$, [(4.4.19)](#equation-a-square-and-cube-estimate-for-the-recovering-a-phase-against-an-analytic-3) gives bounds $7r\sqrt L$ for $\|a'x\|$ there and $10 r^{3/2}\sqrt L$ for $\|b'x\|$, using $t=2r,3r^{3/2}$ respectively. The norms use $d\Lambda$. Since $\|x'\|\le1$, Cauchy–Schwarz bounds the integrals of the three terms by $42\sqrt{rL},70\sqrt r L,294\sqrt r L$. On the remaining part use $\|\mathbf1_{\{|c|>r^3\}}a'x\|        \le r^{-3}\|a' c x\|\le 2\eta/r^3$ by [(4.4.19)](#equation-a-square-and-cube-estimate-for-the-recovering-a-phase-against-an-analytic-3) and $\|cx\|_2=\eta$ on the circle. Bound the other derivative factor by its full norm. The three bounds are now $4\eta/r^5,4\eta/r^5,8\eta/r^6$. Addition proves [(4.4.17)](#equation-a-square-and-cube-estimate-for-the-recovering-a-phase-against-an-analytic).

<a id="part-a-square-and-cube-estimate-for-application-to-the-moment-extremum"></a>

#### (ii) Application to the moment extremum

Normalize $D(p)=1$. Suppose $M(p)<1/2+\epsilon$ with $\epsilon=10^{-156}$. Choose $M(p)<m_0<1/2+\epsilon$. Real-part separation as in [(4.4.12)](#equation-the-first-mixed-moment-of-a-slice-a-logarithmic-trace-derivative) gives $H_0\in z\mathcal A$ with

$$
\Re(z\bar p-H_0)\le m_0 .
$$

 Write $H_0=\sum_{j\ge1} z^j h_j(w)$, so $h_j$ belong to the disk algebra. At each $|w|=1$ define a probability in $z$ by its continuous nonnegative density

$$
1-m_0^{-1}\Re(z\bar p-H_0).
$$

 Its first three moments of $\bar z$ are

$$
m_1=(h_1-\bar p)/(2m_0),\quad
         a=h_2/(2m_0),\quad b=h_3/(2m_0).
$$

 In particular $a,b$ are analytic contractions. By the dual formula for $D$ choose $g\in H^1_0,\ \|g\|_1=1$ with $\Re\int g\bar p\,dm>1-\epsilon$. Put $f=-|g|/g$ where $g\ne0$, and $d\mu=|g|dm$. Averaging first with the probability in $z$, then with $\mu$,

$$
\alpha^2=\mathbb E|\bar z-f|^2
     =2-2\Re\int m_1\bar f\,d\mu
     <2-(1-\epsilon)/m_0\le 6\epsilon .
$$

 Here $\int g h_1\,dm=0$. The power difference inequality on the circle and conditional averaging give $\|a-f^2\|_{L^2(\mu)}\le2\alpha$, $\|b-f^3\|_{L^2(\mu)}\le3\alpha$, whence $\eta\le12\alpha$. But [(4.4.17)](#equation-a-square-and-cube-estimate-for-the-recovering-a-phase-against-an-analytic)–[(4.4.18)](#equation-a-square-and-cube-estimate-for-the-recovering-a-phase-against-an-analytic-2) now imply

$$
1=\left|\int g f\,dm\right|
                \le 406\sqrt r L+192\alpha/r^6+7\alpha/r.
$$

 With $r=10^{-12}$ and $\alpha<3\cdot10^{-78}$ the right side is below $0.036$, a contradiction. This proves the lower bound with a constant independent of $p$.

<a id="part-a-square-and-cube-estimate-for-the-logarithmic-family"></a>

#### (iii) The logarithmic family

For $0<r<1$, set $p_r(w)=\log((1+r w)/(1-r w))$, using the branch real at zero. Then

<a id="equation-a-square-and-cube-estimate-for-the-the-logarithmic-family"></a>

$$
2r\le M(p_r)\le2,\qquad D(p_r)\longrightarrow\pi .
\tag{4.4.21}
$$

 The diagonal law gives the lower bound. For any $\nu\in\mathcal P_z$, the conditional average of $p_r(w)$ given $z$ is the boundary function of a bounded analytic disk function, since its negative frequencies vanish. Its imaginary part has modulus at most $\pi/2$, by the range of $p_r$. The derivative at zero of a holomorphic function into this horizontal strip has modulus at most two. Indeed write it as $\log((1+\psi)/(1-\psi))$ with $\psi$ Schur and apply Schwarz–Pick. This derivative is exactly the conjugate of the mixed moment. For the distance use the analytic approximant $p_r$ to $\bar p_r$, with error at most $\pi$. For the reverse bound test $g=w/(1-rw)$ in the distance formula, prior to normalizing. The pairing equals $p_r(r)/r\sim\log(1/(1-r))$, and

$$
\|g\|_1\sim \pi^{-1}\log(1/(1-r)).
$$

 Indeed integrate the reciprocal square root of $(1-r)^2+4r\sin^2(t/2)$, first outside a fixed small arc where the contribution stays bounded, then on the arc by comparison with $(1-r)^2+r t^2$ with multiplicative constants tending to one as the arc shrinks. This proves [(4.4.21)](#equation-a-square-and-cube-estimate-for-the-the-logarithmic-family) and the upper bound in [(4.4.16)](#equation-a-square-and-cube-estimate-for-the). Uniform polynomial approximation preserves the same infimum in [(4.4.16)](#equation-a-square-and-cube-estimate-for-the) by continuity of both seminorms.

<a id="section-changing-the-weight-and-truncating-a-minimum-column"></a>

## 4.5. Changing the weight and truncating a minimum column

Uniqueness of a norming law can coexist with many near-optimal perturbations. A different difficulty occurs even for the row $(1,w)/2$, whose constant inverse has norm two. On the laws in [Proposition 4.5.3](#proposition-sharp-loss-in-truncating-cheapest-weighted-inverses), the smaller weighted costs and the cost of imposing truncation can be compared explicitly. [Proposition 4.5.4](#proposition-positive-variation-and-an-exact-relative-entropy-minimizer) and [Proposition 4.5.5](#proposition-entropy-regularization-and-a-positive-derivative-density) distinguish a prescribed relative error from a quadratic penalty, which permits differentiation of the entire projection.

<a id="proposition-positive-tilts-with-relative-cost-and-common-moments"></a>

### Proposition 4.5.1. Positive tilts with relative cost and common moments

Starting with a relative first-norm law, we obtain a very large family of positive laws on the same space. **All** algebra columns pass the relative test for every new law. At the non-strict endpoint the relative constant increases by an arbitrarily small fixed *factor*, even for unbounded lists of columns. The laws have one common set of prescribed moments and occupy nearly disjoint parts of the space. We use the continuous one-axis lift of [(3.5.48)](finite-budgets-and-relaxed-moments.md#equation-single-products-exact-moments-and-bounded-balanced-polynomial-delays-with-continuous-lifts), a finite cyclic action and a convex minimization in the analytic closure. In particular, we test the centered **whole products** at the end of the minimization. Their common moment value is a variable of the construction.

<a id="part-positive-tilts-with-relative-cost-and-statement"></a>

#### (i) Statement

Use $A=A(\mathbb D^2)$, fixed $m,\delta$, the Euclidean norms and parents $F\in A^{1\times m}$ with $\delta\le |F|\le1$ throughout the closed bidisk. Write $s_*=\max(1,S_z(m,\delta))$. Fix

$$
\gamma>1-\frac2\pi\arcsin(1/s_*),\qquad L>s_*,\qquad
 0<\beta<1/L,\qquad \alpha=1-\beta,\qquad 0<\theta<1-\beta L,\qquad
 d=\frac{1-\theta-\beta L}{\alpha L}.
$$

 Thus $0<d<1$. Use total variation norm with full mass. Fix an integer $q\ge2$. For all sufficiently small $\lambda>0$ take

$$
B=q\left\lfloor q^{-1}\exp(c\lambda^{-1/\gamma})\right\rfloor,
       \qquad K=B^2 ,
$$

 where $c>0$ and the threshold depend only on the fixed parameters. Allow up to $B$ probabilities $\nu$ on the closed bidisk for the **same** parent. Each must have the property of [(3.5.22)](finite-budgets-and-relaxed-moments.md#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-statements) at its own $\lambda_\nu\le\lambda$,

<a id="equation-positive-tilts-with-relative-cost-and-common-statement"></a>

$$
\left|\int FY\,d\nu\right|\le\lambda_\nu\int |Y|\,d\nu
                    \qquad(Y\in A^m).
\tag{4.5.1}
$$

 This includes the norming laws in [Proposition 3.5.1(i)](finite-budgets-and-relaxed-moments.md#part-large-subspaces-of-nearly-real-functions-laws-and-statements). For each law prescribe up to $B$ bounded complex Borel functions $f$, with no common bound required.

There is **one** Borel partition $D_1,\ldots,D_K$, depending only on a chosen coordinate, with the following conclusions simultaneously. For each $\nu$ there are positive measures $\mu_i\ll\nu$ and a probability $\rho=\sum_i\mu_i$, depending on $\nu$, such that

<a id="equation-positive-tilts-with-relative-cost-and-common-statement-2"></a>

$$
\boxed{\begin{aligned}
    &\mu_i(1)=1/K,\qquad
           K\int f\,d\mu_i=\int f\,d\rho &&\text{for every prescribed }f,\\
    &\left|\int FY\,d\mu_i\right|
             \le\beta^{-1}\lambda_\nu\int |Y|\,d\mu_i
                                       &&(Y\in A^m),\\
    &\sum_i\|\mu_i-1_{D_i}\rho\|_{\rm TV}\le C_d B^{-2},\\
    &\|\rho-\nu\|_{\rm TV}
       \le 2\sqrt{2(1-d^2)}+2(1-d^2),\qquad
                    \|\rho\wedge\nu\|\ge \beta d^4/4 .
 \end{aligned}}
\tag{4.5.2}
$$

 Here $\rho\wedge\nu$ uses the lesser density. The cost in the second line applies to every positive combination, including combinations chosen after seeing all the measures. Each of the probabilities $K\mu_i$ therefore requires first-norm cost at least $\beta/\lambda_\nu$ for exact division. The third line uses a **sum**, so for instance all except an $O_d(B^{-1})$ fraction of the probabilities $K\mu_i$ have mass at least $1-B^{-1}$ on their respective disjoint $D_i$.

For $X=\overline A^{L^2(\nu)}$, there are $C_i\in X$ with

<a id="equation-positive-tilts-with-relative-cost-and-common-statement-3"></a>

$$
\begin{aligned}
    &\int a\,d\mu_i=\int a C_i\,d\nu\quad(a\in A),\qquad
              \beta|C_i|\le d\mu_i/d\nu,\\
    &\Big\|\sum_i C_i-1\Big\|_{2,\nu}\le\sqrt{d^{-4}-1},\qquad
      \Big\|\sum_i t_i C_i\Big\|_{2,\nu}^2
                   \le\frac{\sum_i |t_i|^2}{\alpha d^2 K}.
 \end{aligned}
\tag{4.5.3}
$$

 Up to $B$ additional continuous complex linear functionals on $X$ per law can have **exactly equal** values on the $C_i$. In particular, these test centered products representing entire tilted functionals. They do not prescribe the value on $\sum_i C_i$.

If $S_z\le1$, take any $\gamma>0$. For any fixed $\epsilon>0$, choose $\beta$ close enough to one that $\beta^{-1}\le1+\epsilon$, then $L$ close to one and $\theta$ small enough that the variation upper bound and the first norm bound in the second line of [(4.5.3)](#equation-positive-tilts-with-relative-cost-and-common-statement-3) are below $\epsilon$. All choices precede the threshold on $\lambda$. In particular this gives positive tilts with relative first-norm constant $(1+\epsilon)\lambda_\nu$, at the price of changing the barycenter within $\epsilon$ in variation. Compare [(3.5.29)](finite-budgets-and-relaxed-moments.md#equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights-3), [(3.5.33)](finite-budgets-and-relaxed-moments.md#equation-bounded-scalar-cuts-on-the-original-norming-relative-first-norms-and-the-inverse) and the exact finite-subspace conclusion of [Proposition 3.5.6(v)](finite-budgets-and-relaxed-moments.md#part-single-products-exact-moments-and-bounded-bounded-cuts-with-exact-tests-and-large-lists). The densities here may be unbounded. Without $S_z\le1$ the factor $\beta^{-1}$ can still be any fixed number above $s_*$, with a lower bound on common mass.

[Proposition 4.5.1(vi)](#part-positive-tilts-with-relative-cost-and-all-cells-at-once-and-a-nearly-isometric-copy-of) sharpens these assertions for every individual cell. In [Proposition 4.5.1(vii)](#part-positive-tilts-with-relative-cost-and-further-tests-chosen-after-the-positive-laws) we allow further lists of $\exp(B)$ Hilbert-valued tests **after** this construction. For those tests the balance is approximate, with exact balance retained on the earlier lists.

<a id="part-positive-tilts-with-relative-cost-and-a-positive-law-with-an-analytic-representative"></a>

#### (ii) A positive law with an analytic representative

Fix $\nu$, and let $Z$ be a bounded algebra function. Minimize over the complex Hilbert space $X$, viewed as a real space,

<a id="equation-positive-tilts-with-relative-cost-and-common-a-positive-law-with-an-analytic"></a>

$$
\Phi_Z(U)=\frac\alpha2\int |U|^2d\nu+
            \beta\int |Z||U|\,d\nu-\Re\int ZU\,d\nu .
\tag{4.5.4}
$$

 There is a unique minimizer $T=T(Z)$. Indeed this continuous functional is coercive and strongly convex with parameter $\alpha$. The midpoint inequality makes a minimizing sequence Cauchy. Moreover $\Phi_Z(U)-\Phi_Z(T)\ge\alpha\|U-T\|_2^2/2$ by using convex combinations with $T$ and passing to a one-sided derivative of the quadratic bound. The minimizer depends continuously on $Z$ in second norm. On a bounded set of $Z$'s the minimizers are bounded by coercivity, and the functionals vary uniformly on bounded sets of $U$ by Cauchy–Schwarz. Apply the last strong convexity bound.

Define

$$
w=\alpha|T|^2+\beta|Z||T|,\qquad P=ZT.
$$

 For every algebra function $a$, the curve $(1+t a)T$ lies in $X$. At real $t=0$ differentiate [(4.5.4)](#equation-positive-tilts-with-relative-cost-and-common-a-positive-law-with-an-analytic) along this curve and then use $ia$ in place of $a$. The derivative of the absolute value term uses $|T||1+t a|$, which also works where $T=0$. Boundedness of $a$ gives domination. It follows that

<a id="equation-positive-tilts-with-relative-cost-and-common-a-positive-law-with-an-analytic-2"></a>

$$
\int a w\,d\nu=\int aP\,d\nu,\qquad
          w\ge\beta|P|,\qquad
          \Phi_Z(T)=-\frac\alpha2\|T\|_2^2 .
\tag{4.5.5}
$$

 In particular

$$
\|T\|_2^2\le\int |Z||T|\,d\nu,\qquad
    \|T\|_2^2\le\int w\,d\nu\le\|Z\|_2\|T\|_2.
$$

 The first inequality follows from the identity at $a=1$ after subtracting the term with coefficient $\beta$. The maps to $w\in L^1(\nu)$ and to $P\in X$ are continuous when $Z$ varies in the uniform norm.

From [(4.5.1)](#equation-positive-tilts-with-relative-cost-and-common-statement) and [(4.5.5)](#equation-positive-tilts-with-relative-cost-and-common-a-positive-law-with-an-analytic-2),

<a id="equation-positive-tilts-with-relative-cost-and-common-a-positive-law-with-an-analytic-3"></a>

$$
\left|\int FY w\,d\nu\right|
          =\left|\int FY P\,d\nu\right|
          \le\lambda_\nu\int |Y||P|\,d\nu
          \le\frac{\lambda_\nu}{\beta}\int |Y|w\,d\nu .
\tag{4.5.6}
$$

 Indeed $P\in X$ since $Z\in A$. Approximate $P$ in second norm by algebra elements and multiply by the given bounded $Y$ to use [(4.5.1)](#equation-positive-tilts-with-relative-cost-and-common-statement). This extension does not require a common sup bound for a varying family of $Y$'s. No invertibility of $T$ or pointwise derivative at a zero of $T$ has been used.

<a id="part-positive-tilts-with-relative-cost-and-the-finite-cyclic-zero-argument"></a>

#### (iii) The finite cyclic zero argument

We give the topological detail because the tests of the variational output need not be homogeneous under a full circle. For a prime $p$, put $\omega=e^{2\pi i/p}$. Suppose $N\ge1$ complex continuous functions on the unit sphere of $\mathbb C^{N+1}$ satisfy

$$
f_j(\omega x)=\omega^{a_j} f_j(x),\qquad
                             1\le a_j\le p-1 .
$$

 They have a common zero. Otherwise normalize their vector to length one. On the equator $\mathbb C^N\times\{0\}$ it gives a self-map $u$ of $S^{2N-1}$ of degree zero, since the sphere there contracts in the larger sphere. Compare with

$$
v(z)= (z_j^{a_j})_{j=1}^N/
                                      |(z_j^{a_j})_{j=1}^N|.
$$

 This has degree $\prod_j a_j$. For example, the map before normalization has a unique zero at the origin, whose local degree is computed by a sufficiently small regular value with all entries nonzero. There are $\prod_j a_j$ preimages near zero, all with positive real Jacobian determinant. The normalized boundary map has this degree by the degree formula.

Here are details that the two degrees agree modulo $p$. Smooth $u$ by uniform approximation, averaging with its prescribed target action and normalizing, which gives a homotopic equivariant smooth map. Join it to $v$ by the straight homotopy in $\mathbb C^N$. Perturb equivariantly in the interior to be transverse to zero. Explicitly, zeros are confined away from the end collars. Cover the remaining compact middle cylinder by finitely many small open patches disjoint from their own nonidentity translates. Use smooth bumps in these patches positive on a subcover, multiplying each by an independent parameter vector in $\mathbb C^N$, and extend each perturbation over its translates by the target action. The supports avoid the ends. The derivative in the parameters is onto on the covered middle cylinder, and small perturbations have no zeros elsewhere. The implicit function theorem and Sard's theorem for the projection of this joint zero manifold to the parameter space give arbitrarily small regular parameter choices. At such a parameter the homotopy has only isolated regular zeros, finitely many by compactness. The signed count equals the difference of the boundary degrees up to sign, by deleting small balls about the zeros. Each orbit has $p$ points and identical signs, since the domain and target actions preserve orientation. Thus the degrees are congruent. Primality makes $\prod_j a_j$ nonzero modulo $p$, a contradiction.

Consequently for any list of $r$ continuous complex vectors $(b_j(x))_{j\in\mathbb Z/p}$ with $b_j(\omega x)=b_{j-1}(x)$, a sphere with $N=r(p-1)$ suffices to make each vector constant in $j$ simultaneously. Use the $p-1$ nonconstant discrete Fourier coefficients of each. This works for real vectors as well, without optimizing the number of conditions.

<a id="part-positive-tilts-with-relative-cost-and-rotating-a-family-of-whole-products"></a>

#### (iv) Rotating a family of whole products

Choose a prime $B^8<p\le2 B^{16}$. To check availability, put $n=B^8,\ m'=n^2$. If every prime dividing $\binom{2m'}{m'}$ were at most $n$, that coefficient would be at most $(2m')^n$, since in each prime valuation the contribution from each successive power is zero or one by the factorial formula. But it is at least $2^{2m'}/(2m'+1)$, larger for large $n$. This gives the desired prime.

Use $r$ vector tests in [Proposition 4.5.1(iii)](#part-positive-tilts-with-relative-cost-and-the-finite-cyclic-zero-argument), one for mass, one reserved for [Proposition 4.5.1(vi)](#part-positive-tilts-with-relative-cost-and-all-cells-at-once-and-a-nearly-isometric-copy-of) and one for each prescribed function or linear functional on each law, so $r\le B(2+2B)$. Take $N=r(p-1)$ and the sphere in $\mathbb C^{N+1}$. Apply [(3.5.48)](finite-budgets-and-relaxed-moments.md#equation-single-products-exact-moments-and-bounded-balanced-polynomial-delays-with-continuous-lifts) on the selected axis with one exponent $p-1$, slack $L-s_*$ and $D=N(p-1)$. At each parameter we have

$$
1=FG+Q^{p-1}H,\quad |Q|\le1,\quad |H|\le L,\quad
  \|G\|_\infty\le C_{L,\gamma}[1+\log(1+D)]^\gamma .
$$

 Here $Q$ is a disk polynomial in the chosen coordinate and $H$ is a bidisk polynomial. The lifts are continuous, and replacing the parameter $x$ by $\omega x$ replaces $Q$ by $\omega Q$. [Proposition 3.5.6(iii)](finite-budgets-and-relaxed-moments.md#part-single-products-exact-moments-and-bounded-polynomial-delays-with-continuous-lifts) uses the one-axis case of [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) and the correction near lost boundary zeros. In particular the above bound is uniform over all parameters, including the zeros of the test system still to be chosen. Since $D$ is at most a fixed power of $B$ eventually, choose $c$ small and then the threshold on $\lambda$ so that $\lambda\|G\|_\infty\le\theta$. By [(4.5.1)](#equation-positive-tilts-with-relative-cost-and-common-statement) we have

$$
\Re\int Q^{p-1}H\,d\nu\ge1-\theta
$$

 on every law at every parameter.

Put $a_k=(2/(p+1))^{1/2}\sin((k+1)\pi/(p+1))$ for $0\le k<p$, so $\sum a_k^2=1$. Use the unitary discrete Fourier transform with the opposite phases below.

$$
\begin{aligned}
   Z_j &=\frac1{\sqrt p}\sum_{k=0}^{p-1}a_k\omega^{-jk}Q^k,\\
   U_j &=\frac H{\sqrt p}\sum_{k=0}^{p-1}a_k\omega^{jk}Q^{p-1-k},
                              \qquad j\in\mathbb Z/p .
 \end{aligned}
$$

 The functions obey

<a id="equation-positive-tilts-with-relative-cost-and-common-rotating-a-family-of-whole-products"></a>

$$
\sum_j |Z_j|^2\le1,\qquad \sum_j|U_j|^2\le L^2,\qquad
      \sum_j Z_j U_j=Q^{p-1}H,\qquad
                      Z_j(\omega x)=Z_{j-1}(x).
\tag{4.5.7}
$$

 For each law apply [Proposition 4.5.1(ii)](#part-positive-tilts-with-relative-cost-and-a-positive-law-with-an-analytic-representative) to every $Z_j$, and write $T_j,w_j,P_j$ for its outputs. The uniqueness of the minimizer implies that all these lists rotate in the same way as $Z$. Use [Proposition 4.5.1(iii)](#part-positive-tilts-with-relative-cost-and-the-finite-cyclic-zero-argument) with the lists

$$
\left(\int w_j\,d\nu\right)_j,\qquad
              \left(\int f w_j\,d\nu\right)_j,\qquad
                           \left(\ell(P_j)\right)_j
$$

 for all laws and tests simultaneously. They are continuous by [Proposition 4.5.1(ii)](#part-positive-tilts-with-relative-cost-and-a-positive-law-with-an-analytic-representative). Fix a common parameter where each list is constant. Thus the centered whole products $P_j-p^{-1}\sum_l P_l$ obey the prescribed linear equations. One can instead spend some of the vector tests on any continuous cyclically permuted list with the same transformation law, including nonlinear functions of the entire family. For example, a testing function selected continuously in the sup norm and invariant under cyclic reindexing can be paired with every $w_j$. Continuity and the transformation rule must hold throughout the parameter sphere.

We verify that the common mass does not collapse. For each law write

$$
M=\sum_j\int w_j\,d\nu,\qquad
                  R^2=\sum_j\|T_j\|_2^2 .
$$

 Evaluating the sum of the objectives [(4.5.4)](#equation-positive-tilts-with-relative-cost-and-common-a-positive-law-with-an-analytic) at $t U_j,\ t\ge0$, gives

$$
-\frac\alpha2 R^2
          \le\frac\alpha2 L^2t^2-(1-\theta-\beta L)t .
$$

 Use [(4.5.7)](#equation-positive-tilts-with-relative-cost-and-common-rotating-a-family-of-whole-products) and Cauchy–Schwarz. Minimizing in $t$ yields $R\ge d$, and [(4.5.5)](#equation-positive-tilts-with-relative-cost-and-common-a-positive-law-with-an-analytic-2) then gives

<a id="equation-positive-tilts-with-relative-cost-and-common-rotating-a-family-of-whole-products-2"></a>

$$
d^2\le R^2\le M=\Re\int\sum_j Z_j T_j\,d\nu
            \le R\left(\int\sum_j |Z_j|^2d\nu\right)^{1/2}
            \le1.
\tag{4.5.8}
$$

 Indeed $R^2\le\int\sum|Z_j|^2\le1$ by [Proposition 4.5.1(ii)](#part-positive-tilts-with-relative-cost-and-a-positive-law-with-an-analytic-representative). Each $\int w_j\,d\nu=M/p$.

Define the fine measures and their sum by

$$
d\tau_j=w_j\,d\nu/M,\qquad
                 \rho=\sum_j\tau_j,\qquad
                 V=\sum_jP_j .
$$

 Thus $\tau_j(1)=1/p$, and $\rho$ is a probability. By [(4.5.5)](#equation-positive-tilts-with-relative-cost-and-common-a-positive-law-with-an-analytic-2), $\int V\,d\nu=M$, and $|V|^2\le\sum_j |T_j|^2$ by [(4.5.7)](#equation-positive-tilts-with-relative-cost-and-common-rotating-a-family-of-whole-products). Hence $\|V/M-1\|_2^2\le M^{-2}-1$. Also $d\rho/d\nu\ge\beta |V|/M$. The integral of $|V|$ on $\{|V|>2/M\}$ is at most $M/2$ by its second moment, so on the complement the integral is at least $M/2$. There $\min(1,\beta |V|/M)\ge(\beta M/2)|V|$, proving the lower overlap bound.

For the upper bound in variation put $S=\sum_j |Z_j|^2\le1$. By [(4.5.8)](#equation-positive-tilts-with-relative-cost-and-common-rotating-a-family-of-whole-products-2),

$$
\int(1-S)\,d\nu\le1-d^2,\qquad
        \sum_j\|T_j-\bar Z_j\|_2^2\le 2(1-M).
$$

 Cauchy–Schwarz applied to

$$
|w_j-|Z_j|^2|\le
             (\alpha|T_j|+|Z_j|)\big||T_j|-|Z_j|\big|
$$

 bounds the sum of their first norms by $2\sqrt{2(1-M)}$. Normalizing the positive sum costs another $1-M$ in variation. This proves the variation estimate in [(4.5.2)](#equation-positive-tilts-with-relative-cost-and-common-statement-2).

<a id="part-positive-tilts-with-relative-cost-and-physical-concentration-and-grouping"></a>

#### (v) Physical concentration and grouping

We give the argument also when $s_*>1$, so $T$ and $\bar Z$ need not be close. Extend the coefficients $a_k$ by zero. Pointwise on the closed bidisk,

$$
\left(\sum_j |(1-\omega^{-j}Q)Z_j|^2\right)^{1/2}
                                \le C/p .
$$

 Indeed the polynomial for this difference uses coefficients $a_k-a_{k-1}$ for $0\le k\le p$. Each difference is at most $C p^{-3/2}$ by the sine formula including both endpoints. Parseval for the cyclic transform bounds the squared norm by twice the sum of squares of these differences, since only indices zero and $p$ coincide modulo $p$. For any integer $l\ge1$, use $|1-y^l|\le l|1-y|$ on the disk. Test [(4.5.5)](#equation-positive-tilts-with-relative-cost-and-common-a-positive-law-with-an-analytic-2) at $1-(\omega^{-j}Q)^l$ and use Cauchy–Schwarz with [(4.5.8)](#equation-positive-tilts-with-relative-cost-and-common-rotating-a-family-of-whole-products-2) to get

<a id="equation-positive-tilts-with-relative-cost-and-common-physical-concentration-and-grouping"></a>

$$
\sum_j\int (1-\Re((\omega^{-j}Q)^l))\,d\tau_j
                           \le C l/(pM).
\tag{4.5.9}
$$

 The integrands on the left are nonnegative. Thus no cancellation among distant labels is needed.

Write $\vartheta=\arg Q/(2\pi)$ in $\mathbb R/\mathbb Z$, with value zero at a zero of $Q$. In the joint probability assigning measure $\tau_j$ to label $j$, the index is uniform. With $n=B^4$, averaging [(4.5.9)](#equation-positive-tilts-with-relative-cost-and-common-physical-concentration-and-grouping) for $1\le l\le n$ gives

$$
\Pr\{\operatorname{dist}(\vartheta,j/p)>C_0/n\}
                                 \le C n/(pM).
$$

 In fact for $y=\omega^{-j}Q\ne1$ the modulus of the averaged powers is at most $2/(n|1-y|)$. On the event in question this is at most $1/2$ for a large absolute $C_0$, by $|1-r e^{2\pi i t}|\ge c\,\operatorname{dist}(t,\mathbb Z)$ for $0\le r\le1$. At $Q=0$ the averaged powers vanish.

Given index $j$, sample a uniform $u$ in the arc $[j/p,(j+1)/p)$, independently of the physical point conditional on $j$. Its unconditional law is Haar. Divide the unit circle in turns into $K$ equal half-open arcs $I_i$. Let $b_{ij}$ be the probability of $u\in I_i$ given $j$, so that

$$
\sum_i b_{ij}=1,\quad \sum_j b_{ij}=p/K,\quad
         D_i=\{\vartheta\in I_i\},\quad
         \mu_i=\sum_j b_{ij}\tau_j,\quad C_i=M^{-1}\sum_j b_{ij}P_j.
$$

 This fractional assignment removes any divisibility requirement. The chance of different bins for $u$ and $\vartheta$ is bounded by

$$
C n/(pM)+2K(C_0/n+1/p)\le C_d B^{-2}.
$$

 Use the preceding probability bound and the Haar mass of the boundary strips. The sum of variation errors in [(4.5.2)](#equation-positive-tilts-with-relative-cost-and-common-statement-2) is at most twice this mismatch probability, by integrating the difference of the two bin indicator vectors. All choices of $D_i$ are common across laws.

The mass, relative estimate and exact moment assertions now follow from [(4.5.5)](#equation-positive-tilts-with-relative-cost-and-common-a-positive-law-with-an-analytic-2)–[(4.5.6)](#equation-positive-tilts-with-relative-cost-and-common-a-positive-law-with-an-analytic-3) and the constant lists in [Proposition 4.5.1(iv)](#part-positive-tilts-with-relative-cost-and-rotating-a-family-of-whole-products). For [(4.5.3)](#equation-positive-tilts-with-relative-cost-and-common-statement-3) we have $\sum_i C_i=V/M$, and

$$
\begin{aligned}
  \Big\|\sum_i t_i C_i\Big\|_2^2
       &\le M^{-2}\sum_j\left|\sum_i b_{ij}t_i\right|^2
                                        \int |T_j|^2d\nu\\
       &\le \frac{1}{\alpha M p}\sum_{ij} b_{ij}|t_i|^2
        =\frac{\sum_i |t_i|^2}{\alpha M K}.
 \end{aligned}
$$

 Use $\sum |Z_j|^2\le1$, $\alpha|T_j|^2\le w_j$ and Jensen. In fact $\int |T_j|^2d\nu\le M/p$ by [(4.5.5)](#equation-positive-tilts-with-relative-cost-and-common-a-positive-law-with-an-analytic-2), so the factor $\alpha$ in this denominator can be omitted. This completes the proof of [Proposition 4.5.1(i)](#part-positive-tilts-with-relative-cost-and-statement)–[Proposition 4.5.1(v)](#part-positive-tilts-with-relative-cost-and-physical-concentration-and-grouping).

<a id="part-positive-tilts-with-relative-cost-and-all-cells-at-once-and-a-nearly-isometric-copy-of"></a>

#### (vi) All cells at once and a nearly isometric copy of the indicators

The following strengthening costs just one extra vector test per law in [Proposition 4.5.1(iv)](#part-positive-tilts-with-relative-cost-and-rotating-a-family-of-whole-products). In particular it does not change the parameter order. Set $A_0=\{|Q|\ge1/2\}$ and $V_i=A_0\cap D_i$. We can require, uniformly for every $i$,

<a id="equation-positive-tilts-with-relative-cost-and-common-all-cells-at-once-and-a"></a>

$$
\begin{aligned}
   &d^2-O_{\beta,d}(B^{-1})\le K\nu(V_i)\le1+O(K/p),\qquad
       K\|\mu_i-1_{V_i}\rho\|_{\rm TV}\le C_d/B,\\
   &K\|\mu_i-1_{V_i}\nu\|_{\rm TV}
       \le\sqrt{\beta^{-2}-1}+\sqrt{d^{-2}-1}+o(1).
 \end{aligned}
\tag{4.5.10}
$$

 All little-oh terms here are uniform as $B\to\infty$ with fixed parameters. In particular when $S_z\le1$, **every** probability $K\mu_i$ can be made as close as desired in variation to the corresponding normalized restriction of $\nu$ to $V_i$. The normalization costs at most $|K\nu(V_i)-1|$. The $V_i$ are disjoint, with no need to assign the remaining initial mass. For all complex coefficients $t$,

<a id="equation-positive-tilts-with-relative-cost-and-common-all-cells-at-once-and-a-2"></a>

$$
\boxed{\begin{aligned}
    (1-o(1))\sum_i|t_i|^2
       &\le K\Big\|\sum_i t_i C_i\Big\|_{2,\nu}^2
         \le d^{-2}\sum_i |t_i|^2,\\
    K\Big\|\sum_i t_i(C_i-1_{V_i})\Big\|_{2,\nu}^2
       &\le (d^{-2}-1+o(1))\sum_i|t_i|^2 .
 \end{aligned}}
\tag{4.5.11}
$$

 Thus the analytic representatives approximate the indicators in synthesis norm for $d$ close to one. On $\sum_i t_i=0$ the synthesized analytic function also obeys every designated homogeneous condition $\ell=0$.

To see this, in [Proposition 4.5.1(iv)](#part-positive-tilts-with-relative-cost-and-rotating-a-family-of-whole-products) impose equal values of

$$
\int \chi(|Q|)\,h_p(\vartheta-j/p)\,d\nu ,
       \qquad h_p(t)=\max(0,1-p\,\operatorname{dist}(t,\mathbb Z)).
$$

 Here $\chi$ is continuous, between zero and one, vanishing on $[0,1/4]$ and equal to one on $[1/2,1]$. These integrals are continuous and rotate, since the value near $Q=0$ vanishes. The sum of the translated hats is one. Each integral is therefore at most $1/p$. On $V_i$ only the hats centered in the $1/p$ enlargement of $I_i$ are needed. There are at most $p/K+4$ of them. This proves the upper bound on $\nu(V_i)$.

In the coupling of [Proposition 4.5.1(v)](#part-positive-tilts-with-relative-cost-and-physical-concentration-and-grouping) now take $n=B^5$. For a fixed bin $i$, the discrepancy between the events $u\in I_i$ and $\vartheta\in I_i$ costs at most $C n/(pM)+4(C_0/n+1/p)$, since only the two endpoints of this bin matter. Moreover $\rho(A_0^c)\le C/(p M)$ by [(4.5.9)](#equation-positive-tilts-with-relative-cost-and-common-physical-concentration-and-grouping) at $l=1$. This proves the individual variation estimate in the first line of [(4.5.10)](#equation-positive-tilts-with-relative-cost-and-common-all-cells-at-once-and-a).

Let $J_{ir}=K\int_{V_i} C_r\,d\nu$. Its difference from the identity has absolute row sums and absolute column sums at most $C_{\beta,d}/B$. Indeed

$$
\begin{aligned}
  |J_{ii}-1|&\le(K/\beta)\mu_i(V_i^c),\\
  \sum_{r\ne i}|J_{ir}|&\le(K/\beta)(\rho-\mu_i)(V_i),\\
  \sum_{i\ne r}|J_{ir}|&\le(K/\beta)\mu_r(V_r^c).
 \end{aligned}
$$

 Use [(4.5.3)](#equation-positive-tilts-with-relative-cost-and-common-statement-3), the exact integrals, positivity and disjointness. Both types of mass on the right are controlled by the individual variation error just proved. Cauchy–Schwarz gives $\|J-I\|_{\rm op}\le C_{\beta,d}/B$. Write $C(t)=\sum t_i C_i$, $V(t)=\sum t_i1_{V_i}$. Then

$$
K\int C(t)\overline{V(t)}\,d\nu=t^*Jt,\qquad
       K\|V(t)\|_2^2\le(1+4K/p)|t|^2.
$$

 The lower bound of [(4.5.11)](#equation-positive-tilts-with-relative-cost-and-common-all-cells-at-once-and-a-2) follows by Cauchy–Schwarz. Use the improved upper bound at the end of [Proposition 4.5.1(v)](#part-positive-tilts-with-relative-cost-and-physical-concentration-and-grouping), then expand the squared difference for the second line. Applying Cauchy–Schwarz to $J_{ii}$ with that same upper bound proves $K\nu(V_i)\ge d^2-O_{\beta,d}(B^{-1})$.

Finally write $r_i=d\mu_i/d\nu$. By [(4.5.3)](#equation-positive-tilts-with-relative-cost-and-common-statement-3) and the equal integrals of $r_i$ and $C_i$,

$$
\int_{\{r_i>0\}}\frac{|r_i-C_i|^2}{r_i}\,d\nu
                     \le(\beta^{-2}-1)/K .
$$

 Consequently $K\|r_i-C_i\|_1\le\sqrt{\beta^{-2}-1}$. On $V_i$ use [(4.5.11)](#equation-positive-tilts-with-relative-cost-and-common-all-cells-at-once-and-a-2) and the upper mass bound to estimate $K\int_{V_i}|C_i-1|\,d\nu$ by $\sqrt{d^{-2}-1}+o(1)$. On its complement $K\mu_i(V_i^c)=o(1)$. This proves [(4.5.10)](#equation-positive-tilts-with-relative-cost-and-common-all-cells-at-once-and-a). The relative first-norm tests hold on the nearby $K\mu_i$, with no inference for unbounded columns under the restrictions themselves.

<a id="part-positive-tilts-with-relative-cost-and-further-tests-chosen-after-the-positive-laws"></a>

#### (vii) Further tests chosen after the positive laws

Fix a tolerance $\eta>0$. After [Proposition 4.5.1(i)](#part-positive-tilts-with-relative-cost-and-statement)–[Proposition 4.5.1(vi)](#part-positive-tilts-with-relative-cost-and-all-cells-at-once-and-a-nearly-isometric-copy-of), for each initial law allow up to $\exp(B)$ additional tests of each of the following types, with arbitrary finite-dimensional Hilbert ranges as follows.

$$
\|f\|_{2,\rho}\le1,\quad v_i=\int f\,d\mu_i,\qquad
       \|g\|_{2,\nu}\le1,\quad v_i=\int g C_i\,d\nu .
$$

 The latter uses complex bilinear multiplication by the scalar representative. Choose one grouping of the $K$ indices into $q$ colors, with exactly $K/q$ indices of each. It can be chosen so that for every law, test and color $a$,

<a id="equation-positive-tilts-with-relative-cost-and-common-further-tests-chosen-after-the-positive"></a>

$$
\left\| q\sum_{i\text{ of color }a}v_i-\sum_i v_i\right\|
                         \le\eta .
\tag{4.5.12}
$$

 Only the threshold on $\lambda$ may need to decrease. Thus the color probabilities $\xi_a=q\sum_{i\text{ of color }a}\mu_i$ retain the exact earlier tests, [(4.5.6)](#equation-positive-tilts-with-relative-cost-and-common-a-positive-law-with-an-analytic-3) and exact barycenter $\rho$. For $E_a=\bigcup_{i\text{ of color }a}D_i$,

$$
\sum_a\|\xi_a-q1_{E_a}\rho\|_{\rm TV}\le C_d q B^{-2}.
$$

 For the second type of test with entries in $A$,

$$
\left\|\int g\,d\xi_a-\int g\,d\nu\right\|
                    \le\eta+\sqrt{d^{-4}-1}.
$$

 This follows from [(4.5.3)](#equation-positive-tilts-with-relative-cost-and-common-statement-3) and Cauchy–Schwarz. The bound allows arbitrary algebra tests of second norm one on the **initial** law, even with no common sup bound. For general bounded Borel tests of norm at most one, use the first type and add $\|\rho-\nu\|_{\rm TV}$ when comparing to $\nu$. The estimate for arbitrary $L^2(\nu)$ data uses the representatives, since [(4.5.5)](#equation-positive-tilts-with-relative-cost-and-common-a-positive-law-with-an-analytic-2) is an analytic identity.

To prove [(4.5.12)](#equation-positive-tilts-with-relative-cost-and-common-further-tests-chosen-after-the-positive), in both cases $\sum_i\|v_i\|^2\le C_d/K$. For the first use Cauchy–Schwarz in each measure of mass $1/K$, then sum. For the second take the dual of the last estimate of [Proposition 4.5.1(v)](#part-positive-tilts-with-relative-cost-and-physical-concentration-and-grouping), applied componentwise with the appropriate conjugation. Sum the squared estimates over the orthonormal coordinates of the output. Split the $K$ indices into fixed blocks of $q$. In each block make an independent uniform permutation of the colors. For any fixed color the vector in [(4.5.12)](#equation-positive-tilts-with-relative-cost-and-common-further-tests-chosen-after-the-positive) before taking its norm is centered with second moment at most $q\sum_i\|v_i\|^2$. Changing the choice in one block $J$ changes the norm by at most $2q(\sum_{i\in J}\|v_i\|^2)^{1/2}$. The bounded-differences argument of [Proposition 3.5.6(viii)](finite-budgets-and-relaxed-moments.md#part-single-products-exact-moments-and-bounded-simultaneous-balance-by-coloring) therefore gives probability at most $\exp(-c_{q,d,\eta} K)$ of exceeding $\eta$ eventually. Explicitly, the conditional expectation increments for the norm lie in intervals of these lengths, with conditional mean zero. Their conditional log moment generating functions at $t$ are bounded by $t^2/8$ times the respective squared lengths, by integrating the tilted variance bound. Apply exponential Markov and optimize, using that the expectation of the norm is below $\eta/2$ eventually. The union bound over at most $2q B\exp(B)$ choices works since $K=B^2$.

<a id="part-positive-tilts-with-relative-cost-and-checks-and-first-open-step"></a>

#### (viii) Checks and first open step

- The positive density and the analytic representative play different roles. The inequality $w\ge\beta|P|$ is pointwise even on arbitrarily small exceptional sets. Merely replacing $w$ by $\Re P$, or using a mean estimate on their difference, would not justify [(4.5.6)](#equation-positive-tilts-with-relative-cost-and-common-a-positive-law-with-an-analytic-3) for columns concentrating there.

- The exact tests involve full products $Z_j T_j$ through their **differences**, using the nonconstant characters of a permutation action. A zero of the constant Fourier coefficient is not obtained. Indeed for any $Y\in A^m$, [(4.5.6)](#equation-positive-tilts-with-relative-cost-and-common-a-positive-law-with-an-analytic-3) implies

  $$
  \left|\int (1-FY) C_i\,d\nu\right|
                \ge K^{-1}\big(1-\lambda_\nu\|Y\|_\infty/\beta\big).
  $$

   Thus even forcing a single uncentered zero here requires the inverse scale. The result supplies many witnesses retaining that obstruction. It does not neutralize their common direction.

- For $S_z\le1$, the tolerance in the barycenter change can be made arbitrarily small before the small-$\lambda$ limit. We have not proved an exact decomposition of the given $\nu$ into laws with the multiplicative estimate. Nor is the variation error a uniform comparison on unbounded Borel functions. In particular the actual normalized restrictions to $D_i$ need not inherit [(4.5.6)](#equation-positive-tilts-with-relative-cost-and-common-a-positive-law-with-an-analytic-3).

- One possibility is to ask whether the aggregate density $\sum_j w_j/M$ can be bounded above and below near one pointwise, or replaced by one while preserving [(4.5.6)](#equation-positive-tilts-with-relative-cost-and-common-a-positive-law-with-an-analytic-3) with arbitrarily small further fixed multiplicative loss. The variational identity controls its integral and analytic moments, while the quadratic term can be large on small sets. An iteration with increasingly accurate tilts would also require new uniform rates in $\beta,L,\theta$ at a fixed parent. No assertion of uniform division or exclusion of equality follows here.

<a id="proposition-simple-norming-laws-with-many-near-optimal-tilts"></a>

### Proposition 4.5.2. Simple norming laws with many near-optimal tilts

We give an exact obstruction and its relative spectral version for [Proposition 4.5.1](#proposition-positive-tilts-with-relative-cost-and-common-moments), then an example testing how much uniformity the obstruction needs. Even with an algebra minimizer, a unique norming law on the **entire closed bidisk** and an isolated simple smallest singular value, arbitrarily many positive tilts can share arbitrarily many exact moments and have first-norm constants arbitrarily close to optimal. The example has a fixed strict separation between the parent gap and the reciprocal inverse cost. Its latter parameter stays positive, so the example does not concern failure of uniform division.

<a id="part-simple-norming-laws-with-many-near-exact-positivity-and-a-quantitative-obstruction"></a>

#### (i) Exact positivity and a quantitative obstruction

Let $A=A(\mathbb D^2)$, with Euclidean norms, closed-bidisk parents $\delta\le |F|\le1$ of length $m$, and $\lambda^{-1}=\inf_{FG=1}\|G\|_\infty$. Let $\nu$ be a probability on the closed bidisk satisfying

<a id="equation-simple-norming-laws-with-many-near-optimal-exact-positivity-and-a-quantitative-obstruction"></a>

$$
\left|\int FY\,d\nu\right|\le\lambda\int|Y|\,d\nu
                                 \quad(Y\in A^m).
\tag{4.5.13}
$$

 Call these exact norming laws. On $X=\overline A^{L^2(\nu)}$ put $R=M_F$, $D=RR^*$, and use first-argument linear pairings. By [(4.4.7)](#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic)–[(4.4.8)](#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2),

$$
D\ge\lambda^2 I,\quad D1=\lambda^2 1,\quad
   R^*1=\lambda g,\quad |g|=1\quad\nu\text{-a.e.},\quad
   M_g:X\to X^m\ \text{is isometric}.
$$

 For the stated closed-bidisk form, [(4.5.13)](#equation-simple-norming-laws-with-many-near-optimal-exact-positivity-and-a-quantitative-obstruction) makes the infimum of the second norm at $FY=\lambda$ equal to one by uniform near-minimizers. The norm is unchanged in the closure by approximation and correction with a fixed inverse. Thus the orthogonal minimization in [Proposition 4.4.2](#proposition-an-exact-norming-law-and-two-complementary-defects) applies verbatim.

Write $P$ for orthogonal projection onto $X$, also componentwise. For $C\in X$,

<a id="equation-simple-norming-laws-with-many-near-optimal-exact-positivity-and-a-quantitative-obstruction-2"></a>

$$
\begin{aligned}
      R^*P\bar C&=\lambda P(\bar Cg),\\
      0\le\big\langle (D/\lambda^2-I)P\bar C,P\bar C\big\rangle
             &\le\|(I-P)\bar C\|_2^2 .
 \end{aligned}
\tag{4.5.14}
$$

 Indeed for $C\in A$ use the adjoint of multiplication by $C$ on $1$ and commute it through $R^*$. Approximate in $X$, using $|g|=1$ for the right side. Then subtract $\|P\bar C\|^2$ from both squared estimates.

Suppose $w\ge0$ integrable has a representative $C\in X$ with $\int a w=\int a C$ against $\nu$ for all $a\in A$. If $|C|\le w$ pointwise almost everywhere, then **$C=w$** by the test $a=1$. In particular [(4.5.14)](#equation-simple-norming-laws-with-many-near-optimal-exact-positivity-and-a-quantitative-obstruction-2) puts $w$ in the bottom eigenspace. A simple bottom forces a constant. The same conclusion follows for any real $w\in X$ directly from [(4.5.14)](#equation-simple-norming-laws-with-many-near-optimal-exact-positivity-and-a-quantitative-obstruction-2). The precise domination matters. If just $|C|\le(1+\eta)w$, one gets

$$
\int_{\{w>0\}}|C-w|^2/w\,d\nu
                     \le(2\eta+\eta^2)\int w\,d\nu .
$$

 The example below shows why the zero-error inference can fail dramatically with this slack.

For the quantitative statement use $k$ representatives $C_i\in X$ and real indicators $1_{E_i}$, writing $C(t)=\sum_i t_i C_i$, $V(t)=\sum_i t_i1_{E_i}$. Suppose

<a id="equation-simple-norming-laws-with-many-near-optimal-exact-positivity-and-a-quantitative-obstruction-3"></a>

$$
k\|C(t)\|_2^2\ge (1-a)|t|^2,\qquad
     k\|C(t)-V(t)\|_2^2\le b |t|^2,\qquad a+4b<1
\tag{4.5.15}
$$

 for every complex $t$, with $a,b\ge0$. Since $C(\bar t)\in X$, $\|(I-P)\overline{C(t)}\|_2\le 2\sqrt{b/k}|t|$. Hence $x(t)=P\overline{C(t)}$ has squared norm at least $(1-a-4b)|t|^2/k$, and its complex span has dimension $k$. Throughout this span,

<a id="equation-simple-norming-laws-with-many-near-optimal-exact-positivity-and-a-quantitative-obstruction-4"></a>

$$
\boxed{\quad
          \langle D x,x\rangle
               \le \lambda^2\left(1+\frac{4b}{1-a-4b}\right)\|x\|^2 .
              \quad}
\tag{4.5.16}
$$

 Moreover if the representatives give common moments on specified $y\in X$, in the sense $\int y C_i\,d\nu$ is independent of $i$, then the $(k-1)$-dimensional span from $\sum_i t_i=0$ is orthogonal to all such $y$. In particular one may test any prescribed finite-dimensional collection of singular vectors up to the test count in [Proposition 4.5.1](#proposition-positive-tilts-with-relative-cost-and-common-moments). Every spectral projection of $D$ up to a threshold strictly above the right-hand Rayleigh quotient has rank at least $k$, by injectivity of the projection on this span. This uses the actual singular directions synthesized by the tilted laws.

At $S_z\le1$, [(4.5.11)](#equation-positive-tilts-with-relative-cost-and-common-all-cells-at-once-and-a-2) gives [(4.5.15)](#equation-simple-norming-laws-with-many-near-optimal-exact-positivity-and-a-quantitative-obstruction-3) with $a=o(1)$, $b=d^{-2}-1+o(1)$ for arbitrary fixed $d$ sufficiently close to one at sufficiently small $\lambda$. A uniform relative gap above a simple bottom would contradict these directions. This rank consequence alone is consistent with the much more general interval comparisons of [Proposition 35.3.5](singular-counts-and-inverse-moments.md#proposition-rank-growth-in-every-fixed-relative-interval-at-the-non). The question here is what happens when one knows exact uniqueness without such a gap.

<a id="part-simple-norming-laws-with-many-near-an-example-with-independent-accuracy-and-list-lengths"></a>

#### (ii) An example with independent accuracy and list lengths

Fix

$$
\lambda=1/3,\qquad \delta=9/25,\qquad m=3.
$$

 For every $k\ge2,\ n\ge1,\ 0<\epsilon,\tau<1/4$ there is an algebra parent $F$ of this class with inverse infimum $1/\lambda$ attained by an algebra column, a unique exact norming law $\nu$ on the closed bidisk, and a simple isolated eigenvalue $\lambda^2=\min\operatorname{spec}D$ on its analytic space. There are at least $k$ dimensions at Rayleigh quotient $\le(1+\tau)^2\lambda^2$. The law is supported on the diagonal torus, equivalent there to Haar measure.

For this **fixed parent and law** prescribe any $n$ bounded Borel tests $f$ and $n$ continuous complex linear functionals $\ell$ on $X$, without common norm bounds. There are strictly positive densities $w_i$ with respect to $\nu$, a Borel partition $E_i$ on the support, and $C_i\in A$, $1\le i\le k$. Put $\mu_i=w_i\nu$. They satisfy

<a id="equation-simple-norming-laws-with-many-near-optimal-an-example-with-independent-accuracy-and"></a>

$$
\boxed{\begin{aligned}
 &\sum_i\mu_i=\nu,\qquad \sum_i C_i=1\quad\text{in }A,\qquad \mu_i(1)=1/k,\\
 &k\int f\,d\mu_i=\int f\,d\nu,\qquad k\ell(C_i)=\ell(1),\\
 &\left|\int FY\,d\mu_i\right|
           \le(1+\tau)\lambda\int |Y|\,d\mu_i\qquad(Y\in A^m),\\
 &\int a C_i\,d\nu=\int a\,d\mu_i\quad(a\in A),\qquad
                         |C_i-w_i|\le\epsilon w_i\quad\text{on }\operatorname{supp}\nu,\\
 &k\sum_i\|\mu_i-1_{E_i}\nu\|_{\rm TV}\le\epsilon,\\
 &k\Big\|\sum_i t_i(C_i-1_{E_i})\Big\|_{2,\nu}^2
                                 \le\epsilon^2 |t|^2\quad(t\in\mathbb C^k).
 \end{aligned}}
\tag{4.5.17}
$$

 Total variation uses full mass. The functions $C_i$ can be taken to be polynomials satisfying $\sum_i|C_i|\le1+\epsilon$ throughout the closed bidisk. The relative slack $\tau$ can be made arbitrarily small even after all other parameters of the construction except a final scalar perturbation have been fixed. In particular this gives exact common means **at the original law** and exact analytic sum simultaneously. This goes beyond what is proved for general laws in [Proposition 4.5.1](#proposition-positive-tilts-with-relative-cost-and-common-moments). No hypothesis on $S_z$ is used to construct the example.

<a id="part-simple-norming-laws-with-many-near-a-one-variable-row-and-its-large-norming-face"></a>

#### (iii) A one-variable row and its large norming face

Write $z$ here for a disk variable. At the end use $(z_1,z_2)\mapsto(z_1+z_2)/2$. Put

$$
q=1/2,\qquad b=1/2,\qquad a=\sqrt{1-b^2},\qquad
        d\nu_0=\frac{1-q^2}{|1-q z^{2N}|^2}\,dm
$$

 on the circle, with $m$ normalized Haar and $N$ a large integer. Thus $\int z^l d\nu_0$ is $q^{|j|}$ if $l=2Nj$, zero otherwise. Define

$$
F^0=\left(\frac{\lambda}{a}(1-b^2 z^{2N}/q),
                          \frac{\lambda b}{q}z^N,0\right),
          \qquad g^0=(a,b z^N,0)^{\mathsf T}.
$$

 Then $F^0g^0=\lambda,\ |g^0|=1$ on the circle. With $x=|z|^{2N}$ on the disk,

$$
4\ \ge\ |F^0|^2/\lambda^2
          \ \ge\ \frac43(1-x/2)^2+x
          =\frac43-\frac x3+\frac{x^2}3\ \ge\ \frac54 .
$$

 In particular $\delta<\sqrt{5/4}\,\lambda$ and $2\lambda<1$.

For every nonnegative trigonometric polynomial $W$ of degree at most $N-1$,

<a id="equation-simple-norming-laws-with-many-near-optimal-a-one-variable-row-and-its"></a>

$$
\int F^0 Y W\,d\nu_0
                   =\lambda\int (g^0)^*Y W\,d\nu_0
\tag{4.5.18}
$$

 for disk-algebra columns. Indeed for each integer $l\ge1-N$, integrating $z^{2N+l}$ against $\nu_0$ gives $q$ times the integral of $z^l$. Integrating $z^{N+l}$ gives $q$ times the integral of $z^{l-N}$, since $l-N>-2N$. Apply these two identities to the terms in $Y W$ for polynomials, then approximate. Thus all such weighted laws pass the first-norm test at $\lambda$ before perturbation.

Choose a polynomial $A_0$ of degree $<N$, zero-free on the closed disk, normalized by $\int |A_0|^2dm=1$, and with no common root with $1-q z^{2N}$. We specify it later. Set

$$
A_0^\#=z^{2N-1}\overline{A_0(1/\bar z)},\quad
    I=A_0^\#/A_0,\quad \nu=|A_0|^2\nu_0,\qquad
    h=\sqrt{1-q^2}\,A_0/(1-q z^{2N}).
$$

 Here $I$ is inner, $d\nu=|h|^2 dm$, and $\nu$ is a probability by the moments above. Since $h$ and $1/h$ are disk-algebra functions, multiplication by $h$ identifies the analytic closure on $\nu$ unitarily with ordinary Hardy space $H^2$, intertwining all disk multipliers.

<a id="part-simple-norming-laws-with-many-near-making-the-law-unique-and-the-bottom-simple"></a>

#### (iv) Making the law unique and the bottom simple

The following polynomial $L$ can have arbitrarily large norm. We only use it multiplied by an arbitrarily small positive number. On ordinary $H^2$, with $S$ the shift, choose

<a id="equation-simple-norming-laws-with-many-near-optimal-making-the-law-unique-and-the"></a>

$$
M_L^*h=\lambda I h .
\tag{4.5.19}
$$

 To see that this is possible, the functions $S^{*j}h$, $0\le j<2N$, span the space of numerators of degree $<2N$ over $1-qz^{2N}$. In fact $h$ has a partial fraction decomposition with $2N$ distinct simple poles and every coefficient nonzero by the noncancellation assumption. Each fraction $1/(1-c z)$, $c^{2N}=q$, is a backward shift eigenvector of eigenvalue $c$. Use the Vandermonde determinant. Since $I h$ has numerator proportional to $A_0^\#$, this proves [(4.5.19)](#equation-simple-norming-laws-with-many-near-optimal-making-the-law-unique-and-the) using a polynomial with conjugated coefficients. In particular $\int LY\,d\nu=\lambda\int\bar I Y\,d\nu$ for disk-algebra scalars $Y$.

For $0<e<b$ put $b_e=(b^2-e^2)^{1/2}$ and set

<a id="equation-simple-norming-laws-with-many-near-optimal-making-the-law-unique-and-the-2"></a>

$$
\begin{aligned}
     g&=(a,b_e z^N,e I)^{\mathsf T},\\
     F_1&=\lambda b_e z^N/q,\qquad F_2=eL,\qquad
     F_0=(\lambda-b_e z^N F_1-e I F_2)/a,\qquad F=(F_0,F_1,F_2).
 \end{aligned}
\tag{4.5.20}
$$

 Thus $Fg=\lambda$, and $|g|=1$ on the circle with $|g|<1$ in the open disk. The components $F_1,F_2$ have the moment identities with the respective components of $\lambda g^*$ under $\nu$, by [Proposition 4.5.2(iii)](#part-simple-norming-laws-with-many-near-a-one-variable-row-and-its-large-norming-face) and [(4.5.19)](#equation-simple-norming-laws-with-many-near-optimal-making-the-law-unique-and-the). The identity for $F_0$ follows by its formula, testing the other components against $z^N Y$ and $IY$ and using $|I|=1$. This proves [(4.5.13)](#equation-simple-norming-laws-with-many-near-optimal-exact-positivity-and-a-quantitative-obstruction) under $\nu$. Choose $e>0$ sufficiently small that the gap and norm bounds of [Proposition 4.5.2(ii)](#part-simple-norming-laws-with-many-near-an-example-with-independent-accuracy-and-list-lengths) hold and

$$
\|F-F^0\|_\infty\le\tau\lambda .
$$

 The strict margins of [Proposition 4.5.2(iii)](#part-simple-norming-laws-with-many-near-a-one-variable-row-and-its-large-norming-face) and convergence for each fixed $N,A_0,L$ ensure this. By [(4.5.18)](#equation-simple-norming-laws-with-many-near-optimal-a-one-variable-row-and-its), every $W\nu_0$ from [Proposition 4.5.2(iii)](#part-simple-norming-laws-with-many-near-a-one-variable-row-and-its-large-norming-face) now has first-norm constant at most $(1+\tau)\lambda$. Neither the gap nor the choice of $e$ depends on the tests in [(4.5.17)](#equation-simple-norming-laws-with-many-near-optimal-an-example-with-independent-accuracy-and).

On $H^2$, $M_g$ is an isometry, $M_F M_g=\lambda I_{H^2}$, and

$$
M_F M_F^*-\lambda^2 I_{H^2}
             =(M_F^*-\lambda M_g)^*(M_F^*-\lambda M_g).
$$

 The bottom eigenspace contains $h$ by the moment identities. For any vector $u$ in that space, the middle component forces $S^{*N}u=q z^N u$, equivalently

$$
u=P/(1-q z^{2N}),\qquad \deg P<N .
$$

 Indeed $S^{*N}u=(u-P_{<N}u)/z^N$. The third component now implies $Iu$ lies in the space of numerators of degree $<2N$ over $1-q z^{2N}$, since $M_L^*$ preserves it. Thus $A_0$ divides $P$, as $A_0,A_0^\#$ are coprime. If $P=A_0 T$, the numerator of $Iu$ is $A_0^\# T$, and $A_0^\#$ has degree exactly $2N-1$ because $A_0(0)\ne0$. Consequently $T$ is constant. This makes $u$ proportional to $h$.

For isolation, the middle component is a nonzero multiple of $S^{*N}(1-q S^{2N})$, surjective with a bounded right inverse $(1-q S^{2N})^{-1} S^N$. If there were unit vectors orthogonal to $h$ with $(M_F^*-\lambda M_g)u\to0$, their distances to the finite-dimensional middle-component kernel would tend to zero by that right inverse. A converging subsequence would contradict simplicity. This proves a strictly positive gap for this individual example.

The same middle-component kernel has dimension $N$, and for $F^0$ it is a bottom subspace. Indeed the first component of $(M_{F^0}^*-\lambda M_{g^0})u$ vanishes there by $S^{*2N}u=q u$, which follows directly from the displayed rational expression. Thus the norm of $M_F^*$ on this entire subspace is at most $(1+\tau)\lambda$, proving the asserted near-bottom count for $N\ge k$.

To verify uniqueness, let $\sigma$ be any exact norming law, first on the circle. Equality on $g$ forces

<a id="equation-simple-norming-laws-with-many-near-optimal-making-the-law-unique-and-the-3"></a>

$$
\int FY\,d\sigma
                    =\lambda\int g^*Y\,d\sigma
\tag{4.5.21}
$$

 for every analytic column. For example apply [(4.5.13)](#equation-simple-norming-laws-with-many-near-optimal-exact-positivity-and-a-quantitative-obstruction) to $g+tY$ with real $t$ of both signs, differentiate at zero and repeat for $iY$, using $|g|=1$. Its middle component gives

$$
\int z^{2N+l}d\sigma=q\int z^l d\sigma\quad(l\ge0).
$$

 Hence the measure $|1-qz^{2N}|^2\sigma$ has all Fourier coefficients of absolute index at least $2N$ zero, by the recurrence in each direction. It is therefore a nonnegative trigonometric polynomial density by uniqueness of Fourier coefficients. Factor it as $|P|^2$ with $P$ a scalar polynomial having no disk zeros, via the scalar Fejér–Riesz factorization. One can obtain this by pairing reciprocal conjugate roots and splitting circle zeros evenly. Thus $d\sigma=|u|^2dm$ for $u=P/(1-qz^{2N})$. The multiples of $u$ by analytic polynomials are dense in $H^2$. For a direct check, factors of $P$ invertible in the closed disk and the denominator preserve density. For a boundary factor $1-\bar\xi z$, multiply by $1/(1-r\bar\xi z)$ and let $r\uparrow1$. The ratios converge almost everywhere to one, bounded by two. Use the finite product and polynomial approximation at each $r$. Now [(4.5.21)](#equation-simple-norming-laws-with-many-near-optimal-making-the-law-unique-and-the-3) implies $M_F^*u=\lambda M_g u$ on ordinary $H^2$, by testing against analytic multiples of $u$. The simple kernel just proved gives $\sigma=\nu$.

Finally compose $F,g$ with $x=(z_1+z_2)/2$ on the bidisk. The bounds and identity persist, and the diagonal image of $\nu$ is an exact norming law by restriction of tests. This yields the exact inverse cost, with $g/\lambda$ attaining it. Any law on the closed bidisk satisfying [(4.5.13)](#equation-simple-norming-laws-with-many-near-optimal-exact-positivity-and-a-quantitative-obstruction) must have $|g(x)|=1$ almost everywhere, by testing $g(x)$. This requires $|x|=1$, hence $z_1=z_2\in\mathbb T$. All disk tests occur upon restriction, proving uniqueness on the entire closed bidisk. The analytic closure on this support is exactly the one used above. We continue to describe laws and functions there in the single variable, extending analytic functions by composition with $x$.

<a id="part-simple-norming-laws-with-many-near-exact-representatives-for-a-partition"></a>

#### (v) Exact representatives for a partition

We build simultaneously a positive trigonometric partition of unity $p_j$, $0\le j\le M$, and an analytic polynomial partition of unity $c_j$ close to it in uniform norm. A carefully chosen $A_0$ concentrates the initial law near the $M$ equally spaced points $\zeta_j=\exp(2\pi i j/M)$, $1\le j\le M$. Let $J_j$ be the half-open sectors of length $1/M$ in turns centered at those points and let $J_0=\emptyset$. For every fixed $M\ge2$ and arbitrary $\eta,\sigma>0$ one can arrange

<a id="equation-simple-norming-laws-with-many-near-optimal-exact-representatives-for-a-partition"></a>

$$
\begin{aligned}
    &\nu(J_j)=1/M\quad(1\le j\le M),\qquad
              \sum_{j=0}^M\int |p_j-1_{J_j}|\,d\nu\le\eta,\\
    &p_j\ge0,\quad\sum_{j=0}^M p_j=\sum_{j=0}^M c_j=1,\qquad
             \sum_{j=0}^M\|c_j-p_j\|_{\infty,\mathbb T}\le\sigma,\\
    &\deg p_j+\deg A_0<N,\qquad
           \int a' c_j\,d\nu=\int a' p_j\,d\nu
                       \quad(a'\text{ in the disk algebra}).
 \end{aligned}
\tag{4.5.22}
$$

 We use trigonometric degree for $p_j$. The choice of $N$ can exceed any prescribed threshold.

**Uniform approximation before moment correction.** For $1\le j\le M$ consider the disk-algebra functions

$$
H_j(z)=\frac{\log(2/(1-r\bar\zeta_j z))}{\log(2/(1-r))},
                              \qquad 0<r<1 .
$$

 Use the logarithm real at zero. On the circle $0\le\Re H_j\le1$, $H_j(\zeta_j)=1$, and $\|\Im H_j\|_\infty\le\pi/(2\log(2/(1-r)))$. Outside $J_j$ the sup norm of $H_j$ tends to zero as $r\uparrow1$. Since $M$ is fixed, $\sum_{j=1}^M\Re H_j\le 1+o(1)$ uniformly. Approximate the $H_j$ by analytic polynomials of sup error at most $\omega$, add the constant $\omega$ to each and divide them all by $1+2M\omega+\max(0,\|\sum_j\Re H_j\|_\infty-1)$. Call the results $G_j$. Set $G_0=1-\sum_{j=1}^M G_j$ and $p_j=\Re G_j$ on the circle, including index zero. Thus the $p_j$ are nonnegative with sum one. Taking $r$ close to one and $\omega$ sufficiently small gives

$$
2(1-p_j(\zeta_j))<\eta/4\quad(1\le j\le M),\qquad
           \sum_{j=0}^M\|G_j-p_j\|_{\infty,\mathbb T}<\sigma/20 .
$$

 Here the imaginary part of $G_0$ is bounded by the sum of the corresponding errors at the other indices.

**Concentration.** Choose $A_0$ to be a positive scalar multiple of $(1+z^M/2)^d$ normalized in Haar second norm. It is zero-free on the closed disk. Off any prescribed neighborhoods of the $\zeta_j$ the probability $|A_0|^2dm$ has mass tending to zero as $d\to\infty$. Indeed $|1+z^M/2|$ has its strict global maxima precisely at those points, and one can lower bound the normalizing integral on smaller neighborhoods with a strictly larger minimum than the maximum on the complement. Near $\zeta_j$ in $J_j$ the sum $\sum_{l=0}^M|p_l-1_{J_l}|$ is $2(1-p_j)$, less than $\eta/2$ in small neighborhoods by continuity. Elsewhere it is at most two. Since $\nu\le3|A_0|^2dm$ and is a probability as soon as $N>\deg A_0$, sufficiently large $d$ gives the first-line error of [(4.5.22)](#equation-simple-norming-laws-with-many-near-optimal-exact-representatives-for-a-partition) uniformly for such $N$. Take $N$ a sufficiently large multiple of $M$. This ensures the equal masses of the sectors by symmetry and the required degree condition. The zeros of $A_0$ have modulus $2^{1/M}>2^{1/(2N)}$, the latter being the modulus of every pole of $1/(1-q z^{2N})$. Thus the noncancellation assumption of [Proposition 4.5.2(iii)](#part-simple-norming-laws-with-many-near-a-one-variable-row-and-its-large-norming-face) holds.

**Correcting all analytic moments.** Use the Laurent polynomial continuation of $p_j$ off the circle. At the nodes $z^{2N}=q$, demand $c_j(z)=p_j(z)$. These equations suffice. In fact the density of $a'(c_j-p_j)\nu$ relative to Haar on the circle is

$$
(1-q^2)\,\frac{a'(c_j-p_j)\,z^{2N}|A_0|^2}
                              {(1-qz^{2N})(z^{2N}-q)} .
$$

 Here $|A_0|^2$ is also continued as a Laurent polynomial. At the nodes the poles are removable by interpolation, and at zero the expression vanishes by the degree condition. The integrand thus has zero mean.

Write $D_0=2N,\ t=q^{1/D_0}$. For the $D_0$-th roots of unity $\xi$, the polynomials

$$
L_\xi(z)=D_0^{-1}\sum_{l=0}^{D_0-1}(\bar\xi z/t)^l
$$

 equal one at $t\xi$ and vanish at the other nodes. On the closed disk,

$$
\sum_\xi |L_\xi(z)|^2
          =D_0^{-1}\sum_{l=0}^{D_0-1}|z/t|^{2l}\le q^{-2}=4 .
$$

 Consequently the linear interpolation $u\mapsto\sum_\xi u_\xi L_\xi^2$ has sup norm at most four. All $p_j,G_j$ are fixed before $N$. Since $t\to1$, by increasing $N$ along its multiples one has

$$
\sum_{j=0}^M \max_{\xi}|p_j(t\xi)-G_j(t\xi)|<\sigma/10 .
$$

 Add the displayed linear interpolant of these differences to each $G_j$ to obtain $c_j$. Their sum stays one, since both original sums are one identically, including the Laurent continuation of the sum of the $p_j$. The resulting uniform error is below $\sigma/20+4\sigma/10<\sigma$. This proves [(4.5.22)](#equation-simple-norming-laws-with-many-near-optimal-exact-representatives-for-a-partition).

<a id="part-simple-norming-laws-with-many-near-balancing-after-fixing-the-parent"></a>

#### (vi) Balancing after fixing the parent

Given $k,n,\epsilon,\tau$, set

$$
s=4n+1,\qquad \eta=\epsilon^2/(100 k),\qquad
       \sigma=\epsilon\eta/k .
$$

 Choose $M$ so large that $2ks/M\le\eta$. Obtain [(4.5.22)](#equation-simple-norming-laws-with-many-near-optimal-exact-representatives-for-a-partition) with $N\ge k$, then make the choices of [Proposition 4.5.2(iv)](#part-simple-norming-laws-with-many-near-making-the-law-unique-and-the-bottom-simple) for this $N,A_0,\tau$. None of the Borel or functional tests in [Proposition 4.5.2(ii)](#part-simple-norming-laws-with-many-near-an-example-with-independent-accuracy-and-list-lengths) has yet been specified. We interpret each $c_j$ on the bidisk by composition with the average of the two coordinates.

For the received lists form the $s$ real numbers per index $j$ consisting of

$$
\int p_j\,d\nu,\qquad
     \Re\int f p_j\,d\nu,\quad \Im\int f p_j\,d\nu,\qquad
     \Re\ell(c_j),\quad\Im\ell(c_j)
$$

 with all the designated $f,\ell$. Denote the resulting real vectors by $v_j$. Use the polytope of real matrices $b_{ij}$, $1\le i\le k,\ 0\le j\le M$, with

$$
b_{ij}\ge0,\qquad \sum_i b_{ij}=1,\qquad
                  \sum_j b_{ij}v_j=k^{-1}\sum_j v_j
                                   \quad(1\le i\le k).
$$

 Uniform entries $1/k$ are feasible. At an extreme point at most $M+1+ks$ entries are positive. Otherwise a nonzero perturbation on the positive entries preserves all homogeneous equations and is possible in both signs. Thus at most $ks$ columns have more than one positive entry. Give each sector $J_j,\ j\ge1$, a single color among its positive entries, and take $E_i$ to be the unions so assigned. Put

$$
\widetilde w_i=\sum_j b_{ij}p_j,\qquad
    w_i=(1-\eta)\widetilde w_i+\eta/k,\qquad
    C_i=(1-\eta)\sum_j b_{ij}c_j+\eta/k .
$$

 By the equations on the $v_j$, these satisfy all prescribed exact tests in [(4.5.17)](#equation-simple-norming-laws-with-many-near-optimal-an-example-with-independent-accuracy-and), including mass and the two sums. By [(4.5.22)](#equation-simple-norming-laws-with-many-near-optimal-exact-representatives-for-a-partition) the analytic moment identities hold, and on the circle

$$
|C_i-w_i|\le\sigma\le\epsilon w_i .
$$

 In particular $\sum |C_i|\le1+\epsilon$ there. This upper bound persists on the disk by the maximum principle on every scalar linear combination with coefficients of modulus at most one, hence on the bidisk by composition. The trigonometric polynomial $W=|A_0|^2 w_i$ is nonnegative with degree $<N$ by [(4.5.22)](#equation-simple-norming-laws-with-many-near-optimal-exact-representatives-for-a-partition). Thus [(4.5.18)](#equation-simple-norming-laws-with-many-near-optimal-a-one-variable-row-and-its) and the perturbation estimate of [Proposition 4.5.2(iv)](#part-simple-norming-laws-with-many-near-making-the-law-unique-and-the-bottom-simple) give precisely the first-norm bound in [(4.5.17)](#equation-simple-norming-laws-with-many-near-optimal-an-example-with-independent-accuracy-and) for $\mu_i=W\nu_0$.

The sum of the first-norm errors from $\widetilde w_i$ to $\sum_j b_{ij}1_{J_j}$ is at most $\eta$ by [(4.5.22)](#equation-simple-norming-laws-with-many-near-optimal-exact-representatives-for-a-partition). Rounding to the $E_i$ adds at most $2ks/M$ by the equal sector masses. Adding the uniform floor changes the sum of errors by at most $2\eta$. Consequently

$$
\sum_i\int |w_i-1_{E_i}|d\nu\le4\eta .
$$

 This proves the variation estimate. Since $0\le w_i\le1$,

$$
k\sum_i\|C_i-1_{E_i}\|_{2,\nu}^2
               \le 2k^2\sigma^2+8k\eta<\epsilon^2 .
$$

 Cauchy–Schwarz now gives the stated synthesis bound. This proves [(4.5.17)](#equation-simple-norming-laws-with-many-near-optimal-an-example-with-independent-accuracy-and), including its quantifier order.

<a id="part-simple-norming-laws-with-many-near-scope-and-remaining-obstruction"></a>

#### (vii) Scope and remaining obstruction

Exact pointwise domination of the analytic representative by its positive density forces reality and a genuine bottom eigenvector by [(4.5.14)](#equation-simple-norming-laws-with-many-near-optimal-exact-positivity-and-a-quantitative-obstruction-2). But even the conjunction of a unique exact norming law on the closed bidisk, an isolated simple bottom, an exact positive barycenter, an exact analytic sum, exact common means on arbitrary finite lists and arbitrarily small **pointwise relative** representative errors is compatible with many nearly disjoint near-optimal tilts. The small perturbation selects one bottom vector from a large subspace at the unperturbed row. Qualitative simplicity does not supply a uniform relative spectral gap.

The example has $\lambda=1/3$, an attained inverse and a one-disk realization. It does not characterize the behavior as $\lambda\downarrow0$ with fixed $\delta$. Nor does it construct an exact barycenter in [Proposition 4.5.1](#proposition-positive-tilts-with-relative-cost-and-common-moments) for general laws. For an obstruction to an actual failure sequence one would need extra rigidity involving the small reciprocal cost or new exact identities. One possibility is to impose a zero of the nonnegative aggregate defect $\sum_i\int(|C_i|-\Re C_i)\,d\nu$ for the analytic representatives in [Proposition 4.5.1](#proposition-positive-tilts-with-relative-cost-and-common-moments). The equality of integrated means alone is automatic there. The missing implication is absolute domination or another way to force reality. Even exact uncentered balance and positivity of the tilted laws with their original barycenter cannot force it in the setting of [(4.5.17)](#equation-simple-norming-laws-with-many-near-optimal-an-example-with-independent-accuracy-and).

<a id="proposition-sharp-loss-in-truncating-cheapest-weighted-inverses"></a>

### Proposition 4.5.3. Sharp loss in truncating cheapest weighted inverses

This tests truncation of actual exact inverses on the normalized single logarithms [(3.4.13)](finite-budgets-and-relaxed-moments.md#equation-one-delayed-logarithm-suffices-for-the-quarter-a-class-with-exact-quadratic-tolerance). The obstruction already occurs on a row with a constant optimal uniform inverse. It concerns approximation of columns. It gives no lower bound on the optimized residual of that row.

<a id="part-sharp-loss-in-truncating-cheapest-weighted-statement"></a>

#### (i) Statement

Use $A=A(\mathbb D^2)$, Haar probabilities, $0<r<1,\ a=1-r^2$, and the **fixed** row

$$
F=(1,w)/2,\qquad 1/2\le |F|\le 1/\sqrt2.
$$

 Its uniform inverse cost is 2 by $w=0$ and $V_0=(2,0)^{\mathsf T}$. There is a sequence of [(3.4.13)](finite-budgets-and-relaxed-moments.md#equation-one-delayed-logarithm-suffices-for-the-quarter-a-class-with-exact-quadratic-tolerance) probabilities $d\nu_n=|g_n|^2dm_2$, with $q_n$ depending only on $z$ and both delays $J_n,N_n$ arbitrarily large, such that for every fixed real $2\le p<\infty$,

<a id="equation-sharp-loss-in-truncating-cheapest-weighted-inverses-statement"></a>

$$
\inf_{V\in A^2,\ FV=1}\int|V|^p\,d\nu_n
             \longrightarrow 2^p a+2^{p/2}r^2.
\tag{4.5.23}
$$

 For **every** choice of exact inverses $V_n$ with these integrals within $o(1)$ of the infima, and every fixed $2\le K<\infty$,

<a id="equation-sharp-loss-in-truncating-cheapest-weighted-inverses-statement-2"></a>

$$
\begin{aligned}
 \lim_n\inf_{\|H\|_\infty\le K}
          \|V_n-H\|_{2,\nu_n}^2 &= r^2,\\
 \lim_n\inf_{\|H\|_\infty\le K,\ FH=1}
          \|V_n-H\|_{2,\nu_n}^2 &= 2r^2.
 \end{aligned}
\tag{4.5.24}
$$

 Both statements about $H$ hold with either algebra or bounded analytic columns. For $p=2$ an explicit inverse below is already a minimizer for each $n$. The same construction supplies scalar algebra functions $u_n$ of weighted $p$-norm 1 with

<a id="equation-sharp-loss-in-truncating-cheapest-weighted-inverses-statement-3"></a>

$$
\lim_n\inf_{\|h\|_\infty\le K}
                 \|u_n-h\|_{2,\nu_n}^2=r^{2-4/p}
\tag{4.5.25}
$$

 for every fixed $K\ge0$. Thus the constant row $(1,0)$ has examples $(1,u_n)^{\mathsf T}$ of exact inverses with bounded weighted $p$-norms whose truncation by bounded analytic columns loses at least this square. Its cheapest column is harmless.

<a id="part-sharp-loss-in-truncating-cheapest-weighted-the-laws-and-the-projections"></a>

#### (ii) The laws and the projections

Take $s_n\uparrow1$, $\sigma_n(z)=(1-s_n^2)/|1-s_n z|^2$, $\rho_n=a+r^2\sigma_n$, and $E_n=\{|1-z|\le\sqrt{1-s_n}\}$ times the full second circle. Then $m_2(E_n)\to0$, $\int_{E_n}\sigma_n\,dm_2\to1$, and $\rho_n\to a$ in measure. For the concentration assertion one can integrate $C(1-s_n)/|\theta|^2$ on the complementary angles. Choose normalized

$$
g_n=\sqrt a\,G_n,\quad
 G_n=\exp(-q_n(z)L_{J_n}((zw)^{N_n})),\quad
 L_J(t)=\sum_{j=1}^{J-1}(1-j/J)t^j
$$

 with $q_n>0$ a real trigonometric polynomial, $N_n>\deg q_n$, such that

<a id="equation-sharp-loss-in-truncating-cheapest-weighted-inverses-the-laws-and-the-projections"></a>

$$
\||g_n|^2-\rho_n\|_1\to0,\qquad
       \|q_n-\log(\rho_n/a)\|_\infty\to0.
\tag{4.5.26}
$$

 Indeed at each fixed $n$ approximate the strictly positive logarithm uniformly and allow a scalar multiplier on that polynomial in a small interval about 1. The identity $2\Re L_J=K_J-1$ for the Fejér kernel gives $|g|^2=a\exp(q(1-K_J))$. The kernel at $(zw)^N$ tends to zero in measure as $J\to\infty$ uniformly in $N$ by its Haar law. The densities are dominated by $a e^{\max q}$ for this step. At the two ends of the scalar interval the limiting masses strictly bracket 1 for sufficiently close approximation to the logarithm. Choose $J$ large and use continuity, shrinking the interval as needed for both errors at this fixed $n$. One may then take $N$ as large as desired since the conditional distribution at each $z$ is also Haar. There is no uniform bound required on $\max q_n$.

The nonconstant frequencies of $G_n$ and its reciprocal are strictly positive in both coordinates, by the shift and the exponential series. Multiplication by $g_n$ takes the weighted analytic closure onto ordinary $H^2$, and the $zA$ closure onto $zH^2$, since it is algebra invertible. Hence the projection of 1 onto that ideal closure is $1-1/G_n$, with norm $r$. The same holds in the other coordinate. In particular these are actual tolerance laws, including at $r=1/2$.

<a id="part-sharp-loss-in-truncating-cheapest-weighted-sharp-weighted-solutions"></a>

#### (iii) Sharp weighted solutions

Suppress $n$, let $\alpha=2/p,\ X=G^{-\alpha}$ by the exponential formula, and put

<a id="equation-sharp-loss-in-truncating-cheapest-weighted-inverses-sharp-weighted-solutions"></a>

$$
Y=(1+X,\ (1-X)/w)^{\mathsf T},\qquad FY=1 .
\tag{4.5.27}
$$

 The delay makes the quotient an algebra function. For $p=2$ every exact inverse is of this form with $X$ replaced by some $X'$ satisfying $X'(z,0)=1$. Its squared norm is $2+2\|X'\|_{2,\nu}^2$, minimized exactly at $GX'=1$ by the constant coefficient in $w$. For all $p\ge2$, $\|X\|_{p,\nu}^p=a$ and

$$
\|Y\|_{p,\nu}^2\le 2+2a^{2/p}\le4
$$

 by the triangle inequality in degree $p/2$.

On $E_n$ the integral of $|X|^p$ in $\nu_n$ equals $a m_2(E_n)\to0$. On its complement it is the **difference** from 1 that is small, since

$$
|X-1|^p|g|^2=a|G^\alpha-1|^p .
$$

 For $q_n\le\epsilon$, $G^\alpha$ has conditional mean 1 in $w$ and modulus at most $e^{\alpha\epsilon/2}$. Its squared distance from 1 at each such $z$ is at most $e^{\alpha\epsilon}-1$, and the $p$-th integral is bounded by this times $(1+e^{\alpha\epsilon/2})^{p-2}$. On $E_n^c\cap\{q_n>\epsilon\}$ use $2^{p-1}(|G|^2+1)$. The Haar and $\nu_n$ masses there tend to zero by [(4.5.26)](#equation-sharp-loss-in-truncating-cheapest-weighted-inverses-the-laws-and-the-projections), concentration and convergence in measure. Let $\epsilon\downarrow0$. This proves

<a id="equation-sharp-loss-in-truncating-cheapest-weighted-inverses-sharp-weighted-solutions-2"></a>

$$
Y_n=(2,0)^{\mathsf T}\mathbf1_{E_n^c}
                +(1,\bar w)^{\mathsf T}\mathbf1_{E_n}
                +o_{L^p(\nu_n)}(1).
\tag{4.5.28}
$$

 Thus [(4.5.23)](#equation-sharp-loss-in-truncating-cheapest-weighted-inverses-statement) holds as an upper bound.

For the lower bound use $|V|\ge\sqrt2$ on the torus for every exact inverse. At each fixed $z$, $\int |V|^p |g|^2dm(w)\ge 2^p a$ by the value of $V_1 g^{2/p}$ at $w=0$, using the holomorphic power. Integrate this bound off $E_n$ and the pointwise bound on $E_n$. Their sum tends to [(4.5.23)](#equation-sharp-loss-in-truncating-cheapest-weighted-inverses-statement). Finally, for Euclidean columns $v,y$ and $p\ge2$,

$$
|(v+y)/2|^p+|(v-y)/2|^p\le (|v|^p+|y|^p)/2
$$

 by the parallelogram law and convexity. The midpoint solves the equation, so [(4.5.23)](#equation-sharp-loss-in-truncating-cheapest-weighted-inverses-statement) forces every indicated $V_n$ to be $o(1)$ from $Y_n$ in $L^p(\nu_n)$.

<a id="part-sharp-loss-in-truncating-cheapest-weighted-the-truncation-tests"></a>

#### (iv) The truncation tests

The second entry in [(4.5.28)](#equation-sharp-loss-in-truncating-cheapest-weighted-inverses-sharp-weighted-solutions-2) is $\mathbf1_{E_n}\bar w$. Its pairing against every conjugated bounded analytic function of norm at most $K$ vanishes with density $\rho_n$, by the $w$ integral. With the actual law the absolute error is at most $K\||g_n|^2-\rho_n\|_1$. This gives the first lower bound in [(4.5.24)](#equation-sharp-loss-in-truncating-cheapest-weighted-inverses-statement-2). For another exact inverse the two component differences have equal moduli, giving the second lower bound. The latter is attained in the limit by $V_0$.

For the unrestricted upper bound take $H=(2-k_b,0)^{\mathsf T}$ with $b=1-\sqrt{1-s_n}$, $k_b(z)=(1-b)/(1-bz)$. Since $\Re k_b\ge |k_b|^2$, the norm is at most 2. The Haar second norm of $k_b$ tends to zero and

$$
\int |1-k_b|^2 \sigma_n\,dm_2
                         \le 1-k_b(s_n)\longrightarrow0.
$$

 By [(4.5.26)](#equation-sharp-loss-in-truncating-cheapest-weighted-inverses-the-laws-and-the-projections) the first component approximates that of [(4.5.28)](#equation-sharp-loss-in-truncating-cheapest-weighted-inverses-sharp-weighted-solutions-2) in weighted second norm. This proves [(4.5.24)](#equation-sharp-loss-in-truncating-cheapest-weighted-inverses-statement-2). For [(4.5.25)](#equation-sharp-loss-in-truncating-cheapest-weighted-inverses-statement-3) take the second entry of $Y_n$ divided by its weighted $p$-norm tending to $r^{2/p}$. The same orthogonality proves the lower bound, and zero gives equality in the limit.

One can take $p$ through integers tending to infinity and $K$ tending to infinity by choosing $n$ sufficiently large at each fixed pair, using [(4.5.27)](#equation-sharp-loss-in-truncating-cheapest-weighted-inverses-sharp-weighted-solutions). All fixed finite weighted norms of the resulting columns are eventually at most 2. The obstruction to small distance survives. No limit passage through unbounded densities is used on moving columns without a budget or an explicit estimate.

<a id="part-sharp-loss-in-truncating-cheapest-weighted-kernel-errors-and-scalar-constraints"></a>

#### (v) Kernel errors and scalar constraints

At $r=1/2$ the unrestricted column loss in [(4.5.24)](#equation-sharp-loss-in-truncating-cheapest-weighted-inverses-statement-2) is exactly $1/4$, with a zero optimized squared residual for $K\ge2$. In fact the entire difference from $V_0$ is a kernel column. Consequently a method requiring arbitrarily good bounded analytic approximation to the cheapest weighted columns, even for large fixed $p$, fails. The true question permits discarding kernel errors. On this example an analytic correction can discard all of them. In the scalar range the kernel errors vanish. For the positive variations of the optimizer in [(3.4.1)](finite-budgets-and-relaxed-moments.md#equation-exponential-laws-for-the-absolute-pairing-and-a-one-parameter-variational-problem) and a related minimization with a relative error see [Proposition 4.5.4](#proposition-positive-variation-and-an-exact-relative-entropy-minimizer).

<a id="proposition-positive-variation-and-an-exact-relative-entropy-minimizer"></a>

### Proposition 4.5.4. Positive variation and an exact relative entropy minimizer

Fix any finite row length. We separate the absolute variation in [Proposition 3.4.1](finite-budgets-and-relaxed-moments.md#proposition-exponential-laws-for-the-absolute-pairing-and-their-variation) from a different convex minimization that gives an exact **relative** inequality on a strictly positive density, at an arbitrary slope above the reciprocal inverse cost. The latter uses an unbounded analytic column in a power strictly above one.

Use probability Haar measure $dm_2$, $A=A(\mathbb D^2)$, $F\in A^{1\times m}$, $\delta\le |F|\le1$ on the closed bidisk. Let $M=\inf_{FG=1}\|G\|_\infty$ in the algebra and $\lambda=M^{-1}$. For densities of mass 1 put $D(\rho)=\int\rho\log\rho$ with Haar understood.

<a id="part-positive-variation-and-an-exact-relative-what-follows-from-the-absolute-variation"></a>

#### (i) What follows from the absolute variation

Write $J=J_t,\ S=FJ,\ \rho=\exp(p(t)-t\Re S),\ h=h_t$ for [(3.4.1)](finite-budgets-and-relaxed-moments.md#equation-exponential-laws-for-the-absolute-pairing-and-a-one-parameter-variational-problem)–[(3.4.5)](finite-budgets-and-relaxed-moments.md#equation-exponential-laws-for-the-absolute-pairing-and-variation-endpoint-and-scale-3). For clarity, the minimum exponential integral on the Schur ball exists by weak compactness in boundary $L^2$ and convex lower semicontinuity. Differentiation toward every other column and constant phase rotation give

$$
\ell(Y)=\int FY\rho,\qquad \|\ell\|_{H^\infty}=h=\ell(J).
$$

 Here $h\ge\lambda$ by testing near inverses. The equality $p(t)=th+D(\rho)$ comes from the logarithm. For any probability density $\tau$,

$$
t h(\tau)+D(\tau)-p(t)
    =D(\tau\Vert\rho)+t(h(\tau)-\Re\int S\tau)\ge0,
$$

 where $h(\tau)$ is the absolute pairing norm. Comparing two times $t<u$ in both directions gives

$$
4\|\sqrt{\rho_t}-\sqrt{\rho_u}\|_2^2
      \le (u-t)(h_t-h_u).
$$

 Indeed the two entropy terms dominate the left side by the scalar log inequality. This gives continuity of $h_t$ since its difference is at most the first norm of the density difference. Thus $p'=h_t$ by the affine supports. At fixed $F$, $p(t)/t\to\lambda$ and $h_t\downarrow\lambda$, by first testing any fixed Poisson smoothing of [(4.4.8)](#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2) and then removing the smoothing. Its relative slope is at most $\lambda+\|F-F(s\,\cdot)\|_\infty$, by evaluation on $Y(s\,\cdot)$ and the Poisson bound for $|Y|$. These tests also show why an infimum of **absolute** pairings on invertible analytic squares gives $\lambda$, using the factors $\exp((p(t)-tS)/2)$ and their normalized dilates.

There is a positive state $\omega$ on boundary $L^\infty$ such that

<a id="equation-positive-variation-and-an-exact-relative-entropy-what-follows-from-the-absolute-variation"></a>

$$
\ell(Y)=h\,\omega(J^*Y),\qquad
 \int Sa\rho=h\,\omega(a),\qquad \omega(|J|^2)=1
\tag{4.5.29}
$$

 for bounded analytic $Y,a$. Extend $\ell/h$ to a norm-one functional $L$ on the ambient column space by Hahn–Banach and set $\omega(a)=L(Ja)$. A norm-one scalar functional taking 1 to 1 is positive. For real $a$ first test $1+i s a$ at small real $s$ to get reality and then $1-a$ for $0\le a\le1$. For any bounded column $Y$, $Z=Y-J(J^*Y)$ satisfies

$$
|J+sZ|^2\le |J|^2+2|s|(1-|J|^2)\|Y\|_\infty
                         +4|s|^2\|Y\|_\infty^2 .
$$

 Testing both signs and phases gives $L(Z)=0$. This proves [(4.5.29)](#equation-positive-variation-and-an-exact-relative-entropy-what-follows-from-the-absolute-variation). In particular $\ell(c)=\overline{\ell(J(c^*J))}$ for each constant column $c$. For $FG=1$, $B=\|G\|_\infty$,

$$
\omega(|J-G/B|^2)\le 2(1-1/(Bh)),\qquad
  \| (a\mapsto \omega(a)-\int a\rho)\|_{(H^\infty)^*}
      \le\sqrt{2(1-1/(Bh))}+1-1/(Bh).
$$

 Use [(4.5.29)](#equation-positive-variation-and-an-exact-relative-entropy-what-follows-from-the-absolute-variation) on $Ga/B$ and Cauchy–Schwarz. This only compares analytic moments. The state need not have been obtained by integration against $\rho$. No bound of $\omega(|Y|)$ by $\int |Y|\rho$ follows from the calculation.

<a id="part-positive-variation-and-an-exact-relative-a-minimization-with-a-prescribed-relative-slope"></a>

#### (ii) A minimization with a prescribed relative slope

Fix $\mu>0,\ b>0$, and put

$$
\Phi(x)=\mu(\sqrt{1+|x|^2}-1),\quad
 \Psi(v)=\mu-\sqrt{\mu^2-|v|^2}\quad (|v|\le\mu).
$$

 The variables $x,v$ are a column and a row. Then $\Phi(x)+\Psi(v)\ge\Re(vx)$, with equality for $v=\mu x^*/\sqrt{1+|x|^2}$, by Euclidean Cauchy–Schwarz with the extra coordinate. Define

$$
P_b=-\log\inf_{Y\in A^m}\int e^{b(\Phi(Y)-\Re FY)} .
$$

 Let $\mathcal C_\mu$ consist of pairs $(\tau,V)$ with $\tau$ a probability density, $|V|\le\mu$ almost everywhere for that law and

$$
\int (F-V)Y\tau=0\qquad(Y\in A^m).
$$

 The condition on $\tau$ for such a $V$ to exist is precisely the relative estimate with slope $\mu$, by extension in the first norm.

For $\mu>\lambda$ there is a unique optimizer of the following dual (rows modulo the law), with

<a id="equation-positive-variation-and-an-exact-relative-entropy-a-minimization-with-a-prescribed-relative"></a>

$$
\begin{aligned}
 P_b &=\min_{\mathcal C_\mu}\{D(\tau)+b\int\Psi(V)\tau\},\\
 \rho_b&=\exp(P_b+b(\Phi(X_b)-\Re FX_b)),\qquad
 V_b=\frac{\mu X_b^*}{\sqrt{1+|X_b|^2}} .
 \end{aligned}
\tag{4.5.30}
$$

 Here $X_b$ is analytic of some Hardy power $s>1$ depending in exponent only on $\mu$. It is the strong $L^1$ limit of any minimizing sequence in the defining problem, and its integral attains the infimum. There is no algebra or boundedness assertion for $X_b$. For $0<\mu<\lambda$, $P_b=+\infty$ and $\mathcal C_\mu$ is empty. Indeed take growing positive multiples of an inverse with $\mu\|G\|_\infty<1$, and test the law on that inverse. The equality case $\mu=\lambda$ is not needed.

<a id="part-positive-variation-and-an-exact-relative-attainment-and-analytic-regularity"></a>

#### (iii) Attainment and analytic regularity

Assume $\mu>\lambda$. Choose a strictly positive continuous Poisson smoothing $\tau_*$ as in [Proposition 4.5.4(i)](#part-positive-variation-and-an-exact-relative-what-follows-from-the-absolute-variation) with relative slope $c<\mu$. For $\varphi(Y)=b(\Phi(Y)-\Re FY)$, Jensen gives

$$
\log\int e^{\varphi(Y)}
   \ge b(\mu-c)\int |Y|\tau_*-b\mu-D(\tau_*).
$$

 Hence $0\le P_b<\infty$ and minimizing sequences $Y_j$ are bounded in Haar first norm for this fixed problem. Write $S_j=FY_j$.

We give an additional integrability check. Set $\eta=\min(\mu/2,1/2)$ and take $1<s<2$ with $s\arccos(\eta)<\pi/2$. On $\Re S_j<\eta |S_j|$,

$$
\varphi(Y_j)\ge b((\mu-\eta)|S_j|-\mu).
$$

 Thus the $s$-moments on this set are bounded. On the complement, $u(S_j)\ge\cos(s\arccos\eta)|S_j|^s$, where $u(\zeta)=|\zeta|^s\cos(s\arg\zeta)$, $-\pi\le\arg\zeta\le\pi$. This continuous function is **superharmonic**. Off the negative axis it is harmonic and the jump of its upward derivative from below to above at $-x,\ x>0$, is $-2s x^{s-1}\sin((s-1)\pi)<0$. There is no point mass at zero by the $O(|\zeta|^{s-1})$ gradient. Thus $\int u(S_j)\le u(S_j(0,0))$ by applying the supermean inequality in the two variables. Equivalently smooth $u$ first and apply the chain rule. The values at the origin are bounded by the first norm. The lower bound $-|S_j|^s$ on the exceptional set now proves a uniform bound for $\int |S_j|^s$. Finally $\mu |Y_j|\le\mu+|S_j|+b^{-1}\varphi(Y_j)^+$, and the positive part has all finite moments bounded for the fixed parameters. This proves the asserted higher power.

The midpoint deficit for $e^{\varphi}$ tends to zero in integral on pairs $Y_j,Y_k$. It dominates half the square of the difference of the square roots of those densities by convexity of $\varphi$. On columns of size at most $R$ separated by at least $\epsilon>0$ it is uniformly positive, by strict convexity of $\Phi$ and compactness including all row values of norm at most 1. The first norm bound and then $R\to\infty$ give convergence in measure of $Y_j$ to a column $X_b$. The higher power implies convergence in first norm and analyticity of the limit by the Fourier support. Also $e^{\varphi(Y_j)}\to e^{\varphi(X_b)}$ in first norm by the square-root argument. This proves attainment in the stated sense.

<a id="part-positive-variation-and-an-exact-relative-first-variation-and-the-two-sides-of-the-entropy-formula"></a>

#### (iv) First variation and the two sides of the entropy formula

Write $X=X_b$, $\varphi=\varphi(X)$. Adding an arbitrary fixed $Y\in A^m$ to the minimizing sequence changes the densities by factors bounded by $e^{b(1+\mu)\|Y\|_\infty}$. These factors converge in measure, so the perturbed integrals converge. The two real variations by $Y,iY$ give exactly $\int(F-V_b)Y\rho_b=0$.

For $0<d<1$ the scaled sequence $dY_j$ gives

$$
\int e^{\varphi(dX)}\ge e^{-P_b},\qquad
       \varphi(dX)\le d\varphi.
$$

 The passage uses uniform integrability from the latter convexity bound on the approximants. Now

$$
\partial_d\varphi(dX)|_{d=1}
          =\varphi+b\Psi(V_b).
$$

 For $1/2\le d\le1$ the derivative differs from $\varphi$ by a bounded quantity, since $|X|-\partial_d\sqrt{1+d^2|X|^2}$ lies in $[0,1/d]$. Hence on $[1/2,1]$ the negative part of the derivative of the exponential has a constant bound depending on $b,\mu$, using $e^{\varphi(dX)}\le e^{d\varphi}$ when $\varphi<0$. Fatou on the difference quotients at 1 gives

$$
\int (\varphi+b\Psi(V_b))\rho_b\le0 .
$$

 In particular $D(\rho_b)<\infty$ and $D(\rho_b)+b\int\Psi(V_b)\rho_b\le P_b$.

For every feasible pair of finite entropy and every algebra column $Y$, Jensen against $\tau$, feasibility, and the inequality for $\Phi,\Psi$ give the opposite bound for $-\log\int e^{\varphi(Y)}$. This proves [(4.5.30)](#equation-positive-variation-and-an-exact-relative-entropy-a-minimization-with-a-prescribed-relative). More precisely, with

$$
B(x,v)=\Phi(x)-\Re(vx)+\Psi(v),
$$

 one has

<a id="equation-positive-variation-and-an-exact-relative-entropy-first-variation-and-the-two-sides"></a>

$$
D(\tau\Vert\rho_b)+b\int B(X_b,V)\tau
        \le D(\tau)+b\int\Psi(V)\tau-P_b .
\tag{4.5.31}
$$

 Before passage to the limit there is equality with the normalized densities of $Y_j$ and their negative log integrals. Apply Fatou to the nonnegative gap and the entropy integrand $l\log(l/k)-l+k$ for $l=\tau,\ k$ the normalized density, on an almost everywhere convergent subsequence. This proves uniqueness in the dual without assuming that $X_b$ can be tested in the original relative inequality.

<a id="part-positive-variation-and-an-exact-relative-fixed-row-limit-and-comparison-between-slopes"></a>

#### (v) Fixed-row limit and comparison between slopes

Every feasible row satisfies $\int |V|\tau\ge\lambda$ by testing inverses. Convexity and the smoothed laws at slopes $c\downarrow\lambda$ give

<a id="equation-positive-variation-and-an-exact-relative-entropy-fixed-row-limit-and-comparison-between"></a>

$$
\lim_{b\to\infty}P_b/b=\mu-\sqrt{\mu^2-\lambda^2}
                           =:\psi_\mu(\lambda).
\tag{4.5.32}
$$

 Take $b\to\infty$ first at fixed smoothing for the upper estimate. Consequently $D(\rho_b)=o(b)$ and $\int (|V_b|-\lambda)^2\rho_b\to0$, since the second derivative of the scalar $\psi_\mu$ is at least $1/\mu$ in the interior. For algebra inverses $G_b$ with norms tending to $M$,

$$
\int|V_b^*-\lambda^2 G_b|^2\rho_b\to0
$$

 by expanding the square and using $\int V_bG_b\rho_b=1$.

In addition, for any $\lambda<\mu'<\mu$, take feasible $(\tau_b,W_b)$ at slope $\mu'$ with $D(\tau_b)=o(b)$ and $\int (|W_b|-\lambda)^2\tau_b\to0$. These include the just-constructed minimizers at $\mu'$. Then [(4.5.31)](#equation-positive-variation-and-an-exact-relative-entropy-first-variation-and-the-two-sides) gives

<a id="equation-positive-variation-and-an-exact-relative-entropy-fixed-row-limit-and-comparison-between-2"></a>

$$
\int\left|X_b-\frac{W_b^*}{\sqrt{\mu^2-|W_b|^2}}\right|
                                   \tau_b\longrightarrow0.
\tag{4.5.33}
$$

 Indeed the gap at slope $\mu$ has integral tending to zero. For $|v|\le\mu'$ its only zero in $x$ is the indicated point. It grows at least as $(\mu-\mu')|x|-\mu$, and on fixed bounded sets one uses continuity and strictness away from the zero. The strict separation of the slopes is essential in this argument.

For a constant row of norm $f<\mu$, the constant $X=F^*/\sqrt{\mu^2-f^2}$ and the Haar law give [(4.5.30)](#equation-positive-variation-and-an-exact-relative-entropy-a-minimization-with-a-prescribed-relative) with $P_b=b\psi_\mu(f)$, checking the sign and scale. In general [(4.5.30)](#equation-positive-variation-and-an-exact-relative-entropy-a-minimization-with-a-prescribed-relative) contains the extra multiplier $\exp(b\Phi(X_b))$ beside the modulus square of $\exp(-bFX_b/2)$. [(3.4.6)](finite-budgets-and-relaxed-moments.md#equation-exponential-laws-for-the-absolute-pairing-and-comparison-with-finite-norm-budgets) does not furnish uniform division on this law. No estimate uniform in the row in [(4.5.32)](#equation-positive-variation-and-an-exact-relative-entropy-fixed-row-limit-and-comparison-between) has been shown. A quadratic penalty instead of the slope gives access to the entire projection and its changes under translation in [Proposition 4.5.5](#proposition-entropy-regularization-and-a-positive-derivative-density).

<a id="proposition-entropy-regularization-and-a-positive-derivative-density"></a>

### Proposition 4.5.5. Entropy regularization and a positive derivative density

Fix any finite row length. The argument is independent of the higher-power argument of [Proposition 4.5.4](#proposition-positive-variation-and-an-exact-relative-entropy-minimizer). The quadratic choice gives an exact comparison on every finite entropy law. When the parent is a polynomial we obtain an identity for **all analytic moments** of a nonnegative density built from the changes of the minimizing column and law. There is no degree-independent upper bound on the right side proved here.

<a id="part-entropy-regularization-and-a-positive-derivative-projection-and-exact-comparison"></a>

#### (i) Projection and exact comparison

Use $F,M,\lambda,D$ as in [Proposition 4.5.4](#proposition-positive-variation-and-an-exact-relative-entropy-minimizer), and write $dm$ for Haar on a circle or the torus as appropriate. For a probability density $\tau$, write $H_\tau=\overline A^{L^2(\tau)}$, $X_\tau=P_{H_\tau^m}F^*$ and $k_\tau=\|X_\tau\|_{2,\tau}^2$. Thus

$$
E_\tau FY=E_\tau X_\tau^*Y,\qquad Y\in H_\tau^m.
$$

 In this argument, for $b>0$ define

$$
P_b=-\log\inf_{Y\in(H^2)^m}
        \int \exp\big(b(|Y|^2/2-\Re FY)\big)\,dm .
$$

 The infimum is attained at a unique $X$, and is unchanged using only algebra columns. Put $S=FX$ and $\rho=\exp(P_b+b(|X|^2/2-\Re S))$. Then $D(\rho)<\infty$, $X=X_\rho$, and for every finite entropy density

<a id="equation-entropy-regularization-and-a-positive-derivative-density-projection-and-exact-comparison"></a>

$$
\boxed{\quad
 D(\tau\Vert\rho)+\tfrac b2\|X-X_\tau\|_{2,\tau}^2
         =D(\tau)+\tfrac b2 k_\tau-P_b .\quad}
\tag{4.5.34}
$$

 In particular

<a id="equation-entropy-regularization-and-a-positive-derivative-density-projection-and-exact-comparison-2"></a>

$$
\begin{gathered}
 P_b=\min_\tau(D(\tau)+b k_\tau/2),\qquad P_b'=k_\rho/2,\\
    \lim_{b\to\infty}2P_b/b=\lim_{b\to\infty} k_\rho=\lambda^2.
 \end{gathered}
\tag{4.5.35}
$$

 The row is fixed in the limits. A uniform positive lower bound on $k_\rho$ for polynomial rows at every $b$ suffices for uniform inversion. To reduce from algebra rows first approximate uniformly by polynomial rows with a small loss of gap and renormalize, then correct the inverse by the scalar reciprocal of the pairing with the original row. This reduction uses a bound at the slightly smaller fixed gap.

**Proof.** Set $\varphi(Y)=b(|Y|^2/2-\Re FY)$. The exponential is strictly convex, bounded below by $e^{-b/2}$ and at least $e^{b(|Y|^2/4-1)}$. Its integral is weakly lower semicontinuous by convexity and Fatou for strongly convergent subsequences. Weak compactness of bounded sets in $H^2$ gives existence. For $0<d<1$, if $X_r$ denotes joint dilation, then

$$
\varphi(dX_r)\le d\,\mathcal P_r\varphi(X)+C_{d,b}
$$

 where $\mathcal P_r$ is product Poisson averaging. Use $\mathcal P_r(FX)=F_rX_r$, $|X_r|^2\le\mathcal P_r|X|^2$, and absorb the linear error in $d(1-d)|X_r|^2/2$. Jensen gives uniform integrability of $e^{\varphi(dX_r)}$, so the integrals converge as $r\uparrow1$. Let $d\uparrow1$ by domination with $1+e^{\varphi(X)}$. This proves the algebra assertion.

For every $\tau$ of finite entropy, $X\in H_\tau^m$. Indeed $e^{c|X|^2}$ is integrable for $c=b/4$, and $e^{c|X_r|^2}\le\mathcal P_r e^{c|X|^2}$. The latter family is uniformly integrable near 1 by first-norm convergence. The inequality $xy\le x\log x-x+e^y$ shows uniform integrability of $|X_r|^2\tau$. Thus $X_r\to X$ in that weighted second norm.

For the original minimization the variation from $X$ toward zero shows $E_\rho |X|^2<\infty$. More explicitly, difference quotients of the exponential along $(1-s)X$ for $s\downarrow0$ decrease to $b e^{\varphi(X)}(\Re S-|X|^2)$, are bounded above by the integrable endpoint difference, and have nonnegative integrals. This proves the assertion and finiteness of $D(\rho)$. The same one-sided variation toward any algebra column $Y$ gives $\Re E_\rho (X^*-F)(Y-X)\ge0$. Varying arbitrary complex scalar multiples of $Y$ gives orthogonality. Use the weighted closure assertion for $\rho$ to conclude $X=X_\rho$. Expand $D(\tau\Vert\rho)$ and complete the square with $X_\tau$, proving [(4.5.34)](#equation-entropy-regularization-and-a-positive-derivative-density-projection-and-exact-comparison).

For $c>b$, denote the minimizers by subscripts. Summing [(4.5.34)](#equation-entropy-regularization-and-a-positive-derivative-density-projection-and-exact-comparison) for the two cross tests gives

<a id="equation-entropy-regularization-and-a-positive-derivative-density-projection-and-exact-comparison-3"></a>

$$
D(\rho_c\Vert\rho_b)+D(\rho_b\Vert\rho_c)
 +\tfrac12\big(b\|X_b-X_c\|_{2,\rho_c}^2+
                  c\|X_b-X_c\|_{2,\rho_b}^2\big)
       =(c-b)(k_{\rho_b}-k_{\rho_c})/2.
\tag{4.5.36}
$$

 In particular $k_\rho$ decreases and is continuous for $b>0$. To see continuity, use $k_\rho=E_\rho FX$, Cauchy–Schwarz, and the first-norm convergence of the densities from the entropy bound. For the changing-law term use $\int |X_b||\rho_c-\rho_b|\le\|\sqrt{\rho_c}-\sqrt{\rho_b}\|_2(\|X_b\|_{2,\rho_c}+\|X_b\|_{2,\rho_b})$. The affine supports yield the derivative. Every $k_\tau\ge\lambda^2$ by testing inverses. The fixed positive continuous smoothings of [Proposition 4.4.2](#proposition-an-exact-norming-law-and-two-complementary-defects) as in [Proposition 4.5.4(i)](#part-positive-variation-and-an-exact-relative-what-follows-from-the-absolute-variation) have $k_\tau\le(\lambda+o(1))^2$, so taking $b\to\infty$ and then removing the smoothing gives [(4.5.35)](#equation-entropy-regularization-and-a-positive-derivative-density-projection-and-exact-comparison-2).

<a id="part-entropy-regularization-and-a-positive-derivative-rotation-bounds-and-regularity"></a>

#### (ii) Rotation bounds and regularity

Suppose henceforth that $F$ is polynomial. Write $Y_\eta(z,w)=Y(\eta z,w)$, $|\eta|=1$, and $\Delta_\eta Y=Y_\eta-Y$. The same identities hold in $w$. Directly from the densities and $X_\eta\in H_\rho^m$ we obtain

<a id="equation-entropy-regularization-and-a-positive-derivative-density-rotation-bounds-and-regularity"></a>

$$
D(\rho\Vert\rho_\eta)+\tfrac b2 E_\rho |\Delta_\eta X|^2
             =b\Re E_\rho(\Delta_\eta F)X_\eta .
\tag{4.5.37}
$$

 For the integrability and closure here use the proof in [Proposition 4.5.5(i)](#part-entropy-regularization-and-a-positive-derivative-projection-and-exact-comparison), since $X_\eta$ has the same Haar exponential moment as $X$. Sum over $\eta,\bar\eta$, split $X_\eta=X+\Delta_\eta X$ and absorb a square. With $k=k_\rho$,

<a id="equation-entropy-regularization-and-a-positive-derivative-density-rotation-bounds-and-regularity-2"></a>

$$
\begin{aligned}
 \sum_{\xi=\eta,\bar\eta}\!
   \big(D(\rho\Vert\rho_\xi)+\tfrac b4 E_\rho|\Delta_\xi X|^2\big)
  \le b\sqrt k\,\|F_\eta+F_{\bar\eta}-2F\|_{2,\rho}
                 + b\sum_{\xi=\eta,\bar\eta} E_\rho|\Delta_\xi F|^2 .
 \end{aligned}
\tag{4.5.38}
$$

 This is $O_{F,b}(|1-\eta|^2)$ near 1. The entropy sum is the symmetric entropy of $\rho,\rho_\eta$, dominating four times the squared second norm of the difference of square roots. Since $\rho\ge e^{P_b-b/2}$, both $X$ and $\sqrt\rho$ belong to the ordinary $W^{1,2}(\mathbb T^2)$ by the difference estimates in each variable (or Parseval and Fatou). In particular $\rho\in L^2$. For this last implication, a smooth function $u$ satisfies

$$
\sup_z |u(z,w)|^2
        \le \int |u(z,w)|^2 dm(z)
                       +C\int |u(z,w)||\partial_\theta u(z,w)|dm(z).
$$

 Multiply by its version with variables exchanged to bound $|u|^4$ and integrate using Cauchy–Schwarz. Apply by approximation to $\sqrt\rho$. For the additional bound $\rho\in L^4$, use the displayed inequality with $|u|^j$ on the left and the bound by the mean plus $C_j\int |u|^{j-1}|\partial_\theta u|$ on the right. Starting at $j=2$, this gives the $2j$-th norm from the $2j-2$-th, by smooth approximation and induction.

Set $D_z=-i\partial_\theta$, so on analytic functions $D_z=z\partial_z$. We have $D_zX\in H_\rho^m$ as the weak limit of rotational difference quotients bounded there by [(4.5.38)](#equation-entropy-regularization-and-a-positive-derivative-density-rotation-bounds-and-regularity-2) and identified in unweighted second norm. Also

<a id="equation-entropy-regularization-and-a-positive-derivative-density-rotation-bounds-and-regularity-3"></a>

$$
D_z\rho=\tfrac b2 \rho (L-\bar L),\qquad
              L=X^*D_zX-D_z S.
\tag{4.5.39}
$$

 Indeed the ordinary product and logarithm identities hold on almost every coordinate line by absolute continuity of the one-dimensional Sobolev restrictions. Use $\rho$ bounded below, $\sqrt\rho\in W^{1,2}$ and $D_z X\in L^2(\rho)$ for integrability. The factor $1/2$ and the sign reflect that $D_z$ of a conjugate is minus the conjugate of $D_z$.

<a id="part-entropy-regularization-and-a-positive-derivative-a-positive-density-for-the-derivative"></a>

#### (iii) A positive density for the derivative

Define $j(s)=s-1-\log s$ for $s>0$ and

$$
\mathcal E_z(z,w)=\int_\mathbb T
 \frac{|\Delta_\eta X(z,w)|^2+(2/b) j(\rho_\eta(z,w)/\rho(z,w))}
      {|1-\eta|^2}\,dm(\eta).
$$

 Both summands are nonnegative. Then $\mathcal E_z\in L^1(\rho)$ and for **every** $a\in A$

<a id="equation-entropy-regularization-and-a-positive-derivative-density-a-positive-density-for-the-derivative"></a>

$$
\boxed{\qquad E_\rho a \mathcal E_z=-E_\rho a\,(D_zF)X .\qquad}
\tag{4.5.40}
$$

 In the first term of $\mathcal E_z$, the integral equals the sum of the squared lengths of the backward shifts $S_z^{*l}X(z,w)$, $l\ge1$, almost everywhere. Indeed $(X_\eta-X)/(\eta-1)$ has coefficient $z^{j+1} S_z^{*(j+1)}X$ at $\eta^j$, by the geometric sum. This follows in product second norm by polynomial approximation in $W^{1,2}$ and Parseval. Thus in particular

<a id="equation-entropy-regularization-and-a-positive-derivative-density-a-positive-density-for-the-derivative-2"></a>

$$
\sum_{l\ge1}\|S_z^{*l}X\|_{2,\rho}^2
 +\frac{2}{b}\int\frac{D(\rho\Vert\rho_\eta)}{|1-\eta|^2}dm(\eta)
        =-E_\rho(D_z F)X\le\sqrt k\,\|D_zF\|_{2,\rho}.
\tag{4.5.41}
$$

**Proof.** Integrability follows at once from [(4.5.38)](#equation-entropy-regularization-and-a-positive-derivative-density-rotation-bounds-and-regularity-2) and $E_\rho j(\rho_\eta/\rho)=D(\rho\Vert\rho_\eta)$. Expansion of the density gives

$$
|\Delta_\eta X|^2/2+b^{-1}j(\rho_\eta/\rho)
   = b^{-1}(\rho_\eta/\rho-1)
                     +\Re(\Delta_\eta S-X^*\Delta_\eta X).
$$

 Integrate against $a\rho$ for an analytic polynomial $a$, and in $\eta$ against $P_r(\eta)/(1-r)$ for the Poisson kernel centered at $0<r<1$. This kernel tends to $2/|1-\eta|^2$ and is bounded by $4/|1-\eta|^2$ near the limit. The left tends to $E_\rho a\mathcal E_z$. The density difference on the right transfers the Poisson average to $a$ and tends after division to $-E_\rho D_z a/b$. The other terms tend to $E_\rho a\Re L$, since the radial difference quotients of $X,S$ converge in ordinary second norm and $\rho,\rho X\in L^2$. Use [(4.5.39)](#equation-entropy-regularization-and-a-positive-derivative-density-rotation-bounds-and-regularity-3) and integrate by parts:

$$
-E_\rho D_z a/b+E_\rho a\Re L
      =E_\rho a L
      =-E_\rho a(D_zF)X.
$$

 In the last step use Euler orthogonality on $aD_zX\in H_\rho^m$. Uniform approximation gives [(4.5.40)](#equation-entropy-regularization-and-a-positive-derivative-density-a-positive-density-for-the-derivative). The density term from the integration by parts is needed for complex tests, even though it disappears for $a=1$.

<a id="part-entropy-regularization-and-a-positive-derivative-checks-and-remaining-gap"></a>

#### (iv) Checks and remaining gap

For a constant row, $X=F^*,\rho=1$, both sides of [(4.5.40)](#equation-entropy-regularization-and-a-positive-derivative-density-a-positive-density-for-the-derivative) vanish. For $F=(c,d w)$ with fixed constants, $X=(\bar c,0)^{\mathsf T},\rho=1$ satisfy the defining equations and [(4.5.34)](#equation-entropy-regularization-and-a-positive-derivative-density-projection-and-exact-comparison) by projection, and both derivative tests vanish. These also check the order in $X^*D_zX$. For a scalar nonconstant polynomial depending on one coordinate, [(4.5.41)](#equation-entropy-regularization-and-a-positive-derivative-density-a-positive-density-for-the-derivative-2) has the sign of minus the outward derivative pairing, consistent with concentration at a minimum modulus as $b\to\infty$.

The positive identity is uniform in its coefficients but involves derivatives of $F$, which can be large. Neither [(4.5.40)](#equation-entropy-regularization-and-a-positive-derivative-density-a-positive-density-for-the-derivative) nor [(4.5.41)](#equation-entropy-regularization-and-a-positive-derivative-density-a-positive-density-for-the-derivative-2) permits cancelling a variable $a$ or identifying $\mathcal E_z$ pointwise with $-(D_zF)X$. The moment identity suggests an independent test on the possibly singular law [Proposition 4.4.2](#proposition-an-exact-norming-law-and-two-complementary-defects). One can retain the analytic variable in a radial rotation of a sequence of optimal columns, take a weak limit there, and test its scalar angular derivative at the parameter 1. The direct boundary construction of [Lemma 4.6.1](#lemma-common-boundary-vectors-and-coordinate-derivatives-on-the-exact-law) avoids a regularization limit.

<a id="section-the-boundary-vector-and-the-exact-law"></a>

## 4.6. The boundary vector and the exact law

For a polynomial row, [Lemma 4.6.1](#lemma-common-boundary-vectors-and-coordinate-derivatives-on-the-exact-law) identifies the boundary vector on an exact norming measure and relates its coordinate derivatives to positive forms. The tangential estimate and fourth moment bound of [Lemma 4.6.2](#lemma-a-tangential-estimate-and-fourth-moments-on-every-exact-law) strengthen the radial comparison. Selection by regularization in [Proposition 4.6.3](#proposition-selecting-an-exact-law-and-recovering-all-derivative-moments) recovers derivative moments, with a cost involving derivatives of the row.

For minimal moment measures, [Proposition 4.6.4](#proposition-polynomial-centers-and-inverse-columns-for-minimal-moment-measures) and [Proposition 4.6.5](#proposition-cancellation-without-a-positive-transition-between-moment-measures) give control of a polynomial observation and of signed linear variation at a fixed positive enlargement. The remaining signed estimate is distinguished from the obstruction to a variance estimate in [Proposition 20.7.1](stochastic-tests-and-representing-laws.md#proposition-a-cutoff-variance-obstruction-and-division-on-analytic-disks).

<a id="lemma-common-boundary-vectors-and-coordinate-derivatives-on-the-exact-law"></a>

### Lemma 4.6.1. Common boundary vectors and coordinate derivatives on the exact law

Fix any finite row length. This gives a direct counterpart of [(4.5.40)](#equation-entropy-regularization-and-a-positive-derivative-density-a-positive-density-for-the-derivative) on the possibly singular law [Proposition 4.4.2](#proposition-an-exact-norming-law-and-two-complementary-defects). No regularization limit of [Proposition 4.5.5](#proposition-entropy-regularization-and-a-positive-derivative-density) is used. The two positive terms admit a common analytic realization which also has a representation using conjugated functions on the law.

<a id="part-common-boundary-vectors-and-coordinate-derivatives-setting-and-claims"></a>

#### (i) Setting and claims

Let $F$ be a polynomial row, $\delta\le |F|\le1$ on the closed bidisk, and $\lambda$ the reciprocal algebra inverse cost. Use the exact [(4.4.7)](#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic)–[(4.4.8)](#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2) probability $\sigma$ and column $g$, with $H=\overline A^{L^2(\sigma)}$:

<a id="equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims"></a>

$$
g\in H^m,\quad |g|=1\quad\sigma\text{-a.e.},\quad Fg=\lambda,\quad
 \int FY\,d\sigma=\lambda\int g^*Y\,d\sigma\quad(Y\in H^m).
\tag{4.6.1}
$$

 Use any holomorphic column $G$ with $FG=\lambda,\ |G|\le1$ on the open bidisk. It exists by compact convergence along a subsequence of near inverses scaled by $\lambda$. In particular $g$ in [(4.6.1)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims) was specified without assuming that a boundary representative of $G$ is known on $\sigma$.

Take a scalar Agler decomposition for $G^{\mathsf T}$ in column notation, with separable Hilbert spaces $E_j$ and analytic columns $A_j$, $j=1,2$. Put $A=(A_1,A_2)^{\mathsf T}$ in their orthogonal sum $E$, $Z(x)=\operatorname{diag}(x_1 I,x_2 I)$:

<a id="equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims-2"></a>

$$
1-G(y)^*G(x)=\sum_j(1-\bar y_j x_j) A_j(y)^* A_j(x).
\tag{4.6.2}
$$

 Here the transposition leaves the pointwise norm unchanged. [(8.6.29)](delayed-division-and-powers.md#equation-the-agler-defect-at-two-moving-scales-an-unconditional-isometric-identity) applies by its finite point proof, using radial dilations and then limits on the finite sets for an open-bidisk Schur function.

For every fixed $p=(p_1,p_2)>0$, use $x_r=(r^{p_1}x_1,r^{p_2}x_2)$ at $x\in\mathbb T^2$, $r\uparrow1$. There are $h_j\in H\otimes E_j$, **the same for all these speeds**, such that

<a id="equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims-3"></a>

$$
\begin{aligned}
 &A_j(x_r)\to h_j(x)\quad\text{in }L^2(\sigma;E_j),\qquad
         \|G(x_r)-g\|_{2,\sigma}^2=o(1-r),\\
 &\frac{1-g^*G(x_r)}{1-r}\longrightarrow
                  \sum_j p_j |h_j|^2 \quad\text{in }L^1(\sigma),\\
 &\boxed{\quad
       \lambda\int a |h_j|^2\,d\sigma
            =-\int a (D_j F)g\,d\sigma,\quad
       a\in A,\quad D_j=x_j\partial_{x_j} .\quad}
 \end{aligned}
\tag{4.6.3}
$$

 The common limits have the following additional property. Put

$$
\mathcal L=\overline{\operatorname{span}}^{L^2(\sigma)}
                     \{\bar a\,g_i:a\in A,\ 1\le i\le m\},
 \quad N=\{y\in H:\ \int ay\,d\sigma=0\ \ (a\in A)\},\quad
 K=H\ominus N .
$$

 Then componentwise

<a id="equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims-4"></a>

$$
h_j,\ x_j h_j\ \in H\cap\mathcal L\ \subset K .
\tag{4.6.4}
$$

 The same inclusion for $g_i$ is immediate. The assertion about $h_j$ requires a reverse construction.

<a id="part-common-boundary-vectors-and-coordinate-derivatives-the-radial-calculation"></a>

#### (ii) The radial calculation

Write $G_{r,p}, A_{j,r,p},F_{r,p}$ for the restrictions above. At each interior radius the first two are continuous analytic functions on the closed bidisk with values in the indicated spaces and are uniformly approximable there by polynomials. From [(4.6.1)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims),

<a id="equation-common-boundary-vectors-and-coordinate-derivatives-on-the-radial-calculation"></a>

$$
\lambda\int a(1-g^*G_{r,p})\,d\sigma
               =\int a(F_{r,p}-F)G_{r,p}\,d\sigma .
\tag{4.6.5}
$$

 For $a=1$, taking real parts bounds $\|G_{r,p}-g\|_2^2$ by $O_{F,p,\lambda}(1-r)$, since

$$
2\Re(1-g^*G_{r,p})=|G_{r,p}-g|^2+1-|G_{r,p}|^2.
$$

 Let

$$
l_j(a)=-\lambda^{-1}\int a (D_j F)g\,d\sigma,\qquad
        L(p)=\sum_j p_j l_j(1).
$$

 Division in [(4.6.5)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-the-radial-calculation) by $1-r$ gives limit $\sum p_j l_j(a)$ for the integral on the left without $\lambda$. At $a=1$ the real part is nonnegative.

Using [(4.6.2)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims-2) on the diagonal,

$$
\limsup_{r\uparrow1}\sum_j p_j\|A_{j,r,p}\|_2^2\le\Re L(p),
$$

 because $(1-r^{2p_j})/(2(1-r))\to p_j$. Take weak subsequential limits $h^p$ and $h^q$ at two positive speeds, allowing independent subsequences. In [(4.6.2)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims-2) first fix $x_r$ at speed $p$ and take the other argument $(s^{q_1}x_1,s^{q_2}x_2)$ to the boundary along the second subsequence. This gives in $L^2(\sigma)$ in the weak sense, hence as functions,

<a id="equation-common-boundary-vectors-and-coordinate-derivatives-on-the-radial-calculation-2"></a>

$$
1-g^*G_{r,p}=\sum_j (1-r^{p_j})(h_j^q)^*A_{j,r,p}.
\tag{4.6.6}
$$

 The fixed factors are bounded at that radius. Integrate against $a$, divide by $1-r$ and now pass along the first subsequence. Thus

<a id="equation-common-boundary-vectors-and-coordinate-derivatives-on-the-radial-calculation-3"></a>

$$
\sum_j p_j l_j(a)
                =\sum_j p_j\int a(h_j^q)^*h_j^p\,d\sigma .
\tag{4.6.7}
$$

First choose the same subsequence for both limits at speed $p$, and $a=1$. Then $L(p)=\sum p_j\|h_j^p\|_2^2$ is real, proving strong convergence on that subsequence by the upper bound. With arbitrary $p,q$, the squared distance in the norm with weights $p_j$ equals

$$
\sum_j p_j\|h_j^q\|_2^2-L(p)\ge0.
$$

 For fixed $q,h^q$ this is real linear in $p$ and zero at the interior point $p=q$. Hence it vanishes for every $p>0$. This identifies all weak limits, including different subsequences at the same speed. Strong convergence follows for the full limit at each speed. Equation [(4.6.6)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-the-radial-calculation-2) gives the claimed first-norm derivative and [(4.6.7)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-the-radial-calculation-3) gives both separate identities. The exact diagonal calculation now leaves $o(1-r)$ for the squared column difference. This proves [(4.6.3)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims-3) without interchanging a pointwise derivative and an integral on a singular measure.

<a id="part-common-boundary-vectors-and-coordinate-derivatives-a-reverse-representation-on-the-same-measure"></a>

#### (iii) A reverse representation on the same measure

Use the isometry furnished by [(4.6.2)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims-2) taking

$$
(1,Z(x)A(x))^{\mathsf T}\ \mapsto\
                           (G(x),A(x))^{\mathsf T}.
$$

 Extend by zero on the orthogonal complement of its initial space, obtaining a contraction

$$
T=\begin{pmatrix}\alpha&\beta\\ \gamma&\Delta\end{pmatrix}
             :\mathbb C\oplus E\to\mathbb C^m\oplus E.
$$

 The adjoint returns the displayed vectors to their inputs, since the isometry holds on their span. Pass in both equations to the strong radial limits at equal speeds. Writing $h=(h_1,h_2)^{\mathsf T}$, $Z=Z(x)$ on the torus, one gets

$$
h=\gamma+\Delta Zh,\quad g=\alpha+\beta Zh,\quad
           Zh=\beta^*g+\Delta^*h,\quad 1=\alpha^*g+\gamma^*h .
$$

 We claim the strong formula

<a id="equation-common-boundary-vectors-and-coordinate-derivatives-on-a-reverse-representation-on-the-same"></a>

$$
Zh=\lim_{r\uparrow1} C_r(x)^* g,\qquad
                   C_r(x)=\beta(I-r Z(x)\Delta)^{-1}.
\tag{4.6.8}
$$

 In $L^2(\sigma;E)$ set $U=\Delta Z$. For a contraction the fixed spaces of $U,U^*$ agree, by equality in Cauchy–Schwarz. The equality $h=\gamma+Uh$ implies that $\gamma$ has zero projection onto this space. So does $h$, since $A(rx)=(I-rU)^{-1}\gamma\to h$. Set $V=\Delta^* Z^*=Z U^* Z^*$, using the unitarity of $Z$ on the torus. Then $Zh\perp\ker(I-V)$ and $(I-V)Zh=\beta^* g$. Consequently

$$
C_r^*g=(I-rV)^{-1}(I-V)Zh\to Zh.
$$

 Indeed the operators on the right have norms at most 2 by the geometric series, and converge strongly to the identity on $\overline{\operatorname{ran}(I-V)}$, first on the range itself. This proves [(4.6.8)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-a-reverse-representation-on-the-same). Each $C_r$ is uniformly approximated by operator-valued polynomials. Thus the components of $Zh$ belong to $\mathcal L$, which is invariant under multiplication by $\bar x_j$. The analyticity inclusion follows from [Lemma 4.6.1(ii)](#part-common-boundary-vectors-and-coordinate-derivatives-the-radial-calculation). Finally, $N$ is invariant for algebra multipliers and [(4.6.1)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims) gives $\int ay\bar g_i\,d\sigma=\lambda^{-1}\int F_i ay\,d\sigma=0$ on $N$. This proves [(4.6.4)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims-4).

<a id="part-common-boundary-vectors-and-coordinate-derivatives-positive-trace-class-equation-and-checks"></a>

#### (iv) Positive trace class equation and checks

Write $S_j=M_{x_j}$ on $H$, $R=|1\rangle\langle1|$, and define

$$
Q_j=\sum_l |h_{jl}\rangle\langle h_{jl}|
$$

 using the scalar components of $h_j$ in any orthonormal basis. These series converge in trace norm, with trace $l_j(1)$. By the two-variable kernel [(4.6.2)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims-2) and strong convergence in [Lemma 4.6.1(ii)](#part-common-boundary-vectors-and-coordinate-derivatives-the-radial-calculation),

<a id="equation-common-boundary-vectors-and-coordinate-derivatives-on-positive-trace-class-equation-and-checks"></a>

$$
R-\lambda^{-2}\sum_i M_{F_i}^* R M_{F_i}
     =\sum_j (Q_j-S_jQ_jS_j^*) .
\tag{4.6.9}
$$

 Indeed the subtracted term is $\sum_i |g_i\rangle\langle g_i|$ by [(4.6.1)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims), and the boundary kernels converge in trace norm by Cauchy–Schwarz on the factors. Each term acts within $K$ and vanishes on $N$, by [(4.6.4)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims-4). For $T_j=P_K S_j|_K$, the range of $Q_j$ is in $\ker(I-T_j^*T_j)$, by the absence of a component of $S_j h_{jl}$ in $N$. The shifts need not preserve all of $K$.

As checks, for a constant unit optimal column the derivative pairing is zero. For $F=(c+d z,0)$ with $0<d<c,\ c+d\le1$, take $\lambda=c-d$ and a point mass at $(-1,1)$ with $g=(1,0)^{\mathsf T}$. The first trace is $d/(c-d)$ and the second zero, agreeing with the direct radial derivative of $(c-d)/(c+dz)$. Replacing $z$ by $z^n$ and choosing $z^n=-1$ multiplies the trace by $n$ without changing the inverse cost. Hence the unconditional traces can be large. No estimate for the full problem follows from their size alone.

One can ask whether [(4.6.8)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-a-reverse-representation-on-the-same) controls more than membership in $K$. In particular the components are analytic and simultaneously limits of conjugates times the norming column, with the matching shift kept in the formula. One can test the coordinate backward shifts of $1,g$ against the common trace equation and examine the cost of cumulative changes over many scales. The tangential and fourth moment bounds of [Lemma 4.6.2](#lemma-a-tangential-estimate-and-fourth-moments-on-every-exact-law) strengthen the radial comparison.

<a id="lemma-a-tangential-estimate-and-fourth-moments-on-every-exact-law"></a>

### Lemma 4.6.2. A tangential estimate and fourth moments on every exact law

Fix any finite row length. We improve the radial error in [Lemma 4.6.1](#lemma-common-boundary-vectors-and-coordinate-derivatives-on-the-exact-law), including a bound on the full vector difference quotient with a specified center. This uses rotations before taking a radial limit. There is a separate extra strip of moment identities in each coordinate.

<a id="part-a-tangential-estimate-and-fourth-moments-definitions-and-bounds"></a>

#### (i) Definitions and bounds

Use exactly the polynomial row, optimal $G$, law $\sigma$, column $g$, space $H$, Agler columns and limits $h_j$ of [(4.6.1)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims)–[(4.6.8)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-a-reverse-representation-on-the-same). Write $E=E_\sigma$, $d_j=|h_j|^2$. All second norms and orthogonal projections in this argument are for $\sigma$. Let $p=(p_1,p_2)$ first have strictly positive integer entries, put $D_p=p_1D_1+p_2D_2,\ d_p=p_1d_1+p_2d_2$, and write $G_t(x)=G(t^{p_1}x_1,t^{p_2}x_2)$, with $F_t$ defined likewise. Then

$$
W(t)=\frac{G_t-g}{t-1}\in H^\infty(\mathbb D;H^m).
$$

 Moreover for $P$ the projection onto $H^m$,

<a id="equation-a-tangential-estimate-and-fourth-moments-on-definitions-and-bounds"></a>

$$
\limsup_{t\to1,\ |t|<1}
  \|\lambda W(t)+P(D_p F)^*\|_2^2
 \ \le\ \|P(D_p F)^*\|_2^2-\lambda\Re E(D_p^2F)g.
\tag{4.6.10}
$$

 Here $\Re E(D_p^2F)g$ denotes the real part of the mean of the scalar pairing. In particular the right side is nonnegative. The limsup is unrestricted in the open parameter disk. For every weak subsequential limit $v$ along real $t\uparrow1$,

<a id="equation-a-tangential-estimate-and-fourth-moments-on-definitions-and-bounds-2"></a>

$$
Fv=-(D_pF)g,\qquad g^*v=d_p.
\tag{4.6.11}
$$

 Thus $d_j\in L^2(\sigma)$, or $h_j\in L^4(\sigma;E_j)$.

Each single coordinate admits a column $v_j\in x_j H^m$ with

<a id="equation-a-tangential-estimate-and-fourth-moments-on-definitions-and-bounds-3"></a>

$$
\begin{aligned}
 Fv_j&=-(D_jF)g,\qquad g^*v_j=d_j,\\
 \|\lambda v_j+P_j(D_j F)^*\|_2^2
 &\le \|P_j(D_j F)^*\|_2^2-\lambda\Re E(D_j^2F)g ,
 \end{aligned}
\tag{4.6.12}
$$

 where $P_j$ projects onto $x_jH^m$. In particular

<a id="equation-a-tangential-estimate-and-fourth-moments-on-definitions-and-bounds-4"></a>

$$
\begin{aligned}
 \lambda \|d_j\|_2
  &\le\|P_j(D_j F)^*\|_2+
          \sqrt{\|P_j(D_j F)^*\|_2^2-\lambda\Re E(D_j^2 F)g},\\
       E\,a\big(\lambda\bar x_j d_j+(\partial_j F)g\big)&=0
                                             \qquad(a\in A).
 \end{aligned}
\tag{4.6.13}
$$

 The last identity includes an extra inverse power of the differentiated coordinate compared with [(4.6.3)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims-3).

<a id="part-a-tangential-estimate-and-fourth-moments-working-on-the-parameter-circle"></a>

#### (ii) Working on the parameter circle

For $|t|<1$ the map $t\mapsto G_t$ is a bounded holomorphic function into $H^m$, by compact convergence of its power series. Use its boundary function in parameter $L^2(dm;H^m)$, with $dm$ Haar in the parameter. This is obtained by Parseval and radial limits in second norm. For almost every $\eta\in\mathbb T$ its value $G_\eta$ is bounded by one $\sigma$-almost everywhere, lies in $H^m$, and satisfies $F_\eta G_\eta=\lambda$, by taking a subsequence of the strong approximations. No evaluation of a fixed representative of $G$ on a singular set is needed.

Write $\Delta F=F_\eta-F,\ \Delta G=G_\eta-g$. Just as in [(4.6.5)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-the-radial-calculation),

$$
\lambda E(1-g^*G_\eta)= E(\Delta F)G_\eta .
$$

 Throughout the proof the expectation includes the factors following it. Since $2\Re(1-g^*G_\eta)\ge|\Delta G|^2$, we get

<a id="equation-a-tangential-estimate-and-fourth-moments-on-working-on-the-parameter-circle"></a>

$$
\lambda^2\|\Delta G\|_2^2
   \le 2\lambda\Re E(\Delta F)g+
                        2\lambda\Re E(\Delta F)\Delta G .
\tag{4.6.14}
$$

 At $\eta=e^{i\theta}\to1$, Taylor expansion in uniform norm gives

$$
\Delta F=i\theta D_pF-\theta^2D_p^2F/2+O_{F,p}(|\theta|^3).
$$

 The first term disappears from $\Re E(\Delta F)g$ since $E(D_pF)g=-\lambda E d_p$ is real. Divide [(4.6.14)](#equation-a-tangential-estimate-and-fourth-moments-on-working-on-the-parameter-circle) by $|\eta-1|^2$ and complete the square in the analytic space. With $W_\eta=\Delta G/(\eta-1)$ and $B_\eta=P(\Delta F)^*/(\eta-1)$, the result is

<a id="equation-a-tangential-estimate-and-fourth-moments-on-working-on-the-parameter-circle-2"></a>

$$
\|\lambda W_\eta-B_\eta\|_2^2
    \le\|B_\eta\|_2^2+
         2\lambda\Re E(\Delta F)g/|\eta-1|^2 .
\tag{4.6.15}
$$

 In particular $W_\eta$ is essentially bounded in $H^m$ on the circle. The conjugated numerator in $B_\eta$ gives limit $-P(D_pF)^*$, explaining the plus sign in [(4.6.10)](#equation-a-tangential-estimate-and-fourth-moments-on-definitions-and-bounds).

To pass inside, for $0<s<1$ the bounded analytic function $(G_t-g)/(st-1)$ has boundary norm at most $s^{-1/2}\operatorname{ess\,sup}\|W_\eta\|_2$, by $|1-s\eta|^2=(1-s)^2+s|1-\eta|^2$. The same bound holds inside by scalar testing and Poisson averaging. Let $s\uparrow1$; this proves the boundedness of $W$, whose parameter boundary function is now $W_\eta$ by multiplication by $t-1$. Apply Poisson domination to the square of the norm of $\lambda W+P(D_p F)^*$. The bound near 1 on the circle tends to the right side of [(4.6.10)](#equation-a-tangential-estimate-and-fourth-moments-on-definitions-and-bounds) by [(4.6.15)](#equation-a-tangential-estimate-and-fourth-moments-on-working-on-the-parameter-circle-2), and the mass of each fixed complementary arc tends to zero whenever $t\to1$. This proves [(4.6.10)](#equation-a-tangential-estimate-and-fourth-moments-on-definitions-and-bounds).

<a id="part-a-tangential-estimate-and-fourth-moments-limits-and-the-coordinate-strip"></a>

#### (iii) Limits and the coordinate strip

For radial $t$, the identity $F W(t)=-(F_t-F)G_t/(t-1)$ gives the first equation of [(4.6.11)](#equation-a-tangential-estimate-and-fourth-moments-on-definitions-and-bounds-2). For the second, $g^* W(t)\to d_p$ in first norm by [(4.6.3)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims-3), and the weak limit in second norm is $g^*v$. In particular at $p=(1,1)$ the nonnegative $d_j$ are bounded by an element of $L^2$. No strong convergence of the full vector derivative is required.

For $j=1$ use $p=(n,1)$, and at the same radius use $p'=(1,1)$. The difference $G_{t,p}-G_{t,p'}$ vanishes at $x_1=0$ and belongs to $x_1 A^m$ for each $0<t<1$. Thus along common radial subsequences the weak limits satisfy $v^{(n,1)}-v^{(1,1)}\in x_1 H^m$. The second column is bounded independently of $n$, even if different subsequences are used. By [(4.6.10)](#equation-a-tangential-estimate-and-fourth-moments-on-definitions-and-bounds), $v^{(n,1)}/n$ is bounded in second norm as $n\to\infty$. Take a weak limit $v_1$, which belongs to $x_1H^m$. Divide [(4.6.11)](#equation-a-tangential-estimate-and-fourth-moments-on-definitions-and-bounds-2) by $n$ and [(4.6.10)](#equation-a-tangential-estimate-and-fourth-moments-on-definitions-and-bounds) by $n^2$ at the weak limits. This proves [(4.6.12)](#equation-a-tangential-estimate-and-fourth-moments-on-definitions-and-bounds-3) with $P$ in place of $P_1$. Subtract the squared length in the orthogonal complement of $x_1H^m$ from both sides. Interchanging the coordinates proves the other case.

The first line of [(4.6.13)](#equation-a-tangential-estimate-and-fourth-moments-on-definitions-and-bounds-4) follows from $|g|=1$ and the triangle inequality. For the second, test [(4.6.1)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims) on $a\bar x_j v_j$, which belongs to $H^m$ by the coordinate containment. The right side uses $g^*v_j=d_j$ and the left side uses $Fv_j=-(D_j F)g$.

<a id="part-a-tangential-estimate-and-fourth-moments-tests"></a>

#### (iv) Tests

For a sharp check take $F=(3-3z^n+z^{2n})/7$ scalar, $n\ge1$. Its numerator as a polynomial of $z^n$ has both roots of modulus $\sqrt3$, and on the torus its squared modulus before scaling equals $1+3|1-z^n|^4$. Thus $\lambda=1/7$, $\lambda\le |F|\le1$ on the closed bidisk. Use the point mass at $(1,1)$, $g=1$. Then $D_1F=-n/7,\ D_1^2F=n^2/7$ there. The radius on the right of [(4.6.12)](#equation-a-tangential-estimate-and-fourth-moments-on-definitions-and-bounds-3) vanishes, and $v_1=d_1=n$. This also follows by differentiating the scalar normalized inverse. The example checks the second-order sign and shows that the fourth-norm square can grow at least linearly with degree even at a fixed gap and fixed inverse cost.

The argument does not divide by $x_j$ repeatedly. For a second inverse power one would also need control of the first-order coefficient of the moving difference, which does not in general vanish. The measures from [(4.5.40)](#equation-entropy-regularization-and-a-positive-derivative-density-a-positive-density-for-the-derivative) must be tested on all continuous functions, since real parts of analytic tests alone are insufficient. For simultaneous selection and recovery see [Proposition 4.6.3](#proposition-selecting-an-exact-law-and-recovering-all-derivative-moments).

<a id="proposition-selecting-an-exact-law-and-recovering-all-derivative-moments"></a>

### Proposition 4.6.3. Selecting an exact law and recovering all derivative moments

Fix any finite row length. This joins the positive measures in [Proposition 4.5.5](#proposition-entropy-regularization-and-a-positive-derivative-density) to the boundary vectors in [Lemma 4.6.1](#lemma-common-boundary-vectors-and-coordinate-derivatives-on-the-exact-law). Small penalties allow simultaneous selection of any prescribed exact law and normalized optimum. The convergence of the derivative measures holds against every continuous function, including mixed modes. The construction is for one fixed polynomial parent.

<a id="part-selecting-an-exact-law-and-recovering-choice-of-minimizers"></a>

#### (i) Choice of minimizers

Use [(4.6.1)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims)–[(4.6.3)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims-3), with any choice of $\sigma,g,G$ there. Write $d_j=|h_j|^2$, $d_p=\sum p_jd_j$. Use $m$ for normalized Haar in integrals and $\|\cdot\|_2$ for Haar norms unless a law is indicated. Write

$$
\Phi(X)=|X|^2/2-\Re FX,\qquad X_*=\lambda G .
$$

 Here we use the Haar boundary function of $G$ when taking Haar norms. It satisfies $\Phi(X_*)\le-\lambda^2/2$.

Take a smooth real Hilbert space valued map $\psi$ on the torus whose means $m_\nu=\int\psi\,d\nu$ distinguish probabilities. For example, use the sine and cosine of every integer frequency $l$ weighted by $2^{-|l|_1}$ as orthogonal coordinates. Write $V_\alpha=\langle\alpha,\psi\rangle$. For $b>1$ take

$$
\epsilon=b^{-1/2},\qquad W=W_b=X_*((1-b^{-1/8})x).
$$

 Then $W\to X_*$ in Haar second norm and $\|D_j W\|_\infty=O(b^{1/8})$ by the Cauchy estimate. Minimize jointly over analytic Hardy second norm columns $X$ and real Hilbert vectors $\alpha$:

<a id="equation-selecting-an-exact-law-and-recovering-all-choice-of-minimizers"></a>

$$
J_b(X,\alpha)=\frac1b\log\int e^{b(\Phi(X)-\epsilon V_\alpha)}dm
 +\epsilon\left(\frac12\|X-W\|_2^2+\frac12\|\alpha\|^2+
                       \langle\alpha,m_\sigma\rangle\right).
\tag{4.6.16}
$$

 There is a unique minimizer $X=X_b,\alpha=\alpha_b$. Normalize the exponential in [(4.6.16)](#equation-selecting-an-exact-law-and-recovering-all-choice-of-minimizers) to have integral one, obtaining $\rho=\rho_b$. Then

<a id="equation-selecting-an-exact-law-and-recovering-all-choice-of-minimizers-2"></a>

$$
\begin{aligned}
 &\alpha=m_\rho-m_\sigma,\qquad
 E_\rho (X^*-F)Y+\epsilon E_m(X-W)^*Y=0
                \qquad(Y\in H_\rho^m),\\
 &X_b\longrightarrow X_*\quad\text{in Haar second norm},\qquad
       \rho_b\,dm\rightharpoonup\sigma,\qquad\alpha_b\to0,\\
 &X_b\rho_b\,dm\rightharpoonup\lambda g\,d\sigma,\qquad
       |X_b|^2\rho_b\,dm\rightharpoonup\lambda^2\,d\sigma .
 \end{aligned}
\tag{4.6.17}
$$

 The arrows for measures denote testing on all continuous functions. In the first line $H_\rho=\overline A^{L^2(\rho)}$.

**Existence and variation.** The logarithmic term is convex by Hölder, lower semicontinuous in norm by Fatou and subsequences, hence weakly lower semicontinuous. Jensen bounds it below by $E_m\Phi(X)-\epsilon E_m V_\alpha$. The strict quadratic penalty gives coercivity and uniqueness. Variation in $\alpha$ is by bounded perturbations. For fixed $b$ the density has a positive lower bound, since $\Phi\ge-1/2$ and $V_\alpha$ is bounded. The one-sided variation toward zero as in [Proposition 4.5.5(i)](#part-entropy-regularization-and-a-positive-derivative-projection-and-exact-comparison) has finite derivative. Indeed the convex exponential difference quotients are bounded above by the integrable endpoint difference, and optimality with the differentiable penalty bounds the integrated quotients below in the limit. This gives $E_\rho|X|^2<\infty$ and finite entropy. The same variation toward arbitrary bounded algebra columns and their complex multiples gives the first line of [(4.6.17)](#equation-selecting-an-exact-law-and-recovering-all-choice-of-minimizers-2) on those columns. The lower bound on $\rho$ gives continuity of the Haar term for the weighted norm. Moreover $X\in H_\rho^m$ by the exponential moment and the weighted dilation argument of [Proposition 4.5.5(i)](#part-entropy-regularization-and-a-positive-derivative-projection-and-exact-comparison), which applies also to every rotation of $X$.

**Selection.** Let $\sigma_s$ be the product Poisson smoothing of $\sigma$ at $s=1-1/b$. Its entropy relative to Haar is at most $2\log(2b)$. For every algebra column $Y$,

$$
|E_{\sigma_s}FY|=|E_\sigma F_sY_s|
 \le(\lambda+\|F_s-F\|_\infty)\|Y\|_{2,\sigma_s}
$$

 by [(4.6.1)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims) and Poisson averaging. Here the subscript on analytic functions is joint dilation. Thus $E_{\sigma_s}\Phi(X)\ge-\lambda^2/2-O_F(1/b)$ by density and completing the square. The entropy lower bound on the log integral, obtained by applying Jensen with law $\sigma_s$, yields, for $c=m_{\sigma_s}-m_\sigma$,

$$
J_b(X,\alpha)\ge-\lambda^2/2-O_F((1+\log b)/b)
       +\tfrac{\epsilon}{2}
       \big(\|X-W\|_2^2+\|\alpha-c\|^2-\|c\|^2\big).
$$

 Here $\|c\|\to0$ by continuous Hilbert valued integration, or by the summable Fourier weights. The test $(X_*,0)$ gives at most $-\lambda^2/2+o(\epsilon)$. This proves the second line of [(4.6.17)](#equation-selecting-an-exact-law-and-recovering-all-choice-of-minimizers-2), including measure convergence by the trigonometric tests.

Using the entropy formula for the actual density in [(4.6.16)](#equation-selecting-an-exact-law-and-recovering-all-choice-of-minimizers) shows $E_\rho\Phi(X)\ge-\lambda^2/2-o(1)$, since the entropy is nonnegative and the penalty and potential terms tend to zero. The first line of [(4.6.17)](#equation-selecting-an-exact-law-and-recovering-all-choice-of-minimizers-2) at $Y=X$ gives $E_\rho FX=E_\rho|X|^2+o(1)$, whence $\limsup_b E_\rho|X|^2\le\lambda^2$. For the algebra columns $g_i$ in [(4.4.7)](#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic), $Fg_i=\lambda,\ \|g_i\|_\infty\to1,\ g_i\to g$ in second norm on $\sigma$. For each $i$, Euler gives $E_\rho X^*g_i\to\lambda$, hence

<a id="equation-selecting-an-exact-law-and-recovering-all-choice-of-minimizers-3"></a>

$$
\limsup_{b\to\infty} E_\rho |X-\lambda g_i|^2
          \le \lambda^2(\|g_i\|_\infty^2-1).
\tag{4.6.18}
$$

 First compare with a fixed $g_i$, then send $i\to\infty$. Cauchy–Schwarz proves the last line of [(4.6.17)](#equation-selecting-an-exact-law-and-recovering-all-choice-of-minimizers-2).

<a id="part-selecting-an-exact-law-and-recovering-rotation-measures"></a>

#### (ii) Rotation measures

For nonzero $p\in\mathbb Z_{\ge0}^2$ put $x_t=(t^{p_1}x_1,t^{p_2}x_2)$, $Y_t(x)=Y(x_t)$ for analytic functions and $\Delta_\eta Y=Y_\eta-Y$ for rotations $|\eta|=1$. Write $D_p=\sum p_jD_j$ with signed angular derivatives $D_j=-i\partial_{\theta_j}$, and $|D_p|$ for the multiplier $|p\cdot l|$ at frequency $l$. Define $j(u)=u-1-\log u$ for $u>0$, and set

$$
\begin{aligned}
 B_\eta&=\tfrac12|\Delta_\eta X|^2+b^{-1}j(\rho_\eta/\rho),\\
 d\mu_{p,b}&=\rho(x)\int\frac{2B_\eta(x)}{|1-\eta|^2}\,dm(\eta)\,dm(x).
 \end{aligned}
$$

 Then

<a id="equation-selecting-an-exact-law-and-recovering-all-rotation-measures"></a>

$$
\boxed{\qquad \mu_{p,b}\rightharpoonup \lambda^2 d_p\,d\sigma .
                  \qquad}
\tag{4.6.19}
$$

 In particular the two coordinate statements hold even when a one-coordinate dilation of the chosen $G$ has no specified values on $\sigma$.

To verify the estimates, put $S=FX,\ V=V_\alpha$. Direct expansion gives

<a id="equation-selecting-an-exact-law-and-recovering-all-rotation-measures-2"></a>

$$
B_\eta=b^{-1}(\rho_\eta/\rho-1)
       +\Re(\Delta_\eta S-X^*\Delta_\eta X)+\epsilon\Delta_\eta V .
\tag{4.6.20}
$$

 All terms are integrable against $\rho$ by [Proposition 4.5.5(i)](#part-entropy-regularization-and-a-positive-derivative-projection-and-exact-comparison) and [(4.6.17)](#equation-selecting-an-exact-law-and-recovering-all-choice-of-minimizers-2). Integrating [(4.6.20)](#equation-selecting-an-exact-law-and-recovering-all-rotation-measures-2) and using Euler,

<a id="equation-selecting-an-exact-law-and-recovering-all-rotation-measures-3"></a>

$$
E_\rho B_\eta=\Re E_\rho(\Delta_\eta F)X_\eta
    +\epsilon\Re E_m(X-W)^*\Delta_\eta X+\epsilon E_\rho\Delta_\eta V .
\tag{4.6.21}
$$

 Sum over $\eta,\bar\eta$. The sum in the middle, before multiplication by $\epsilon$, is $-\|\Delta_\eta X\|_2^2+\Re E_m(\Delta_\eta W)^*\Delta_\eta X\le\|\Delta_\eta W\|_2^2/4$. Use second differences of $F,V$ for the terms without $\Delta X$, and $\Re (\Delta F)\Delta X\le|\Delta F|^2+|\Delta X|^2/4$ for each rotation. It follows that

<a id="equation-selecting-an-exact-law-and-recovering-all-rotation-measures-4"></a>

$$
\sum_{\xi=\eta,\bar\eta} E_\rho B_\xi
         \le C_{F,p}|1-\eta|^2
\tag{4.6.22}
$$

 for all sufficiently large $b$, since $\epsilon\|D_p W\|_2^2$ is bounded, as are $\|\alpha\|$ and $E_\rho|X|^2$. For any fixed $b$ a finite bound holds with its own constant. In particular the mass with $|1-\eta|<u$ in the defining integral for $\mu_{p,b}$ is $O_{F,p}(u)$ uniformly at large $b$.

The estimates in the two coordinate directions give $X,\sqrt\rho\in W^{1,2}$ and $\rho\in L^4,\ \rho X\in L^2$ for fixed $b$, exactly as in [Proposition 4.5.5(ii)](#part-entropy-regularization-and-a-positive-derivative-rotation-bounds-and-regularity). Indeed the entropy sum bounds the squared difference of square roots, and the density has a positive lower bound. Uniformity of these Sobolev norms in $b$ is not needed.

<a id="part-selecting-an-exact-law-and-recovering-interior-rays-and-the-coordinate-directions"></a>

#### (iii) Interior rays and the coordinate directions

For $0<r<1$ replace $2/|1-\eta|^2$ in the measure by $P_r(\eta)/(1-r)$, where $P_r$ is the Poisson kernel. Call this measure $\mu_{p,b,r}$. The ratio of the new kernel to the old one is

$$
\frac{(1+r)|1-\eta|^2}{2|1-r\eta|^2}\le\frac2{1+r}.
$$

 It converges uniformly to one off every neighborhood of 1. By [(4.6.22)](#equation-selecting-an-exact-law-and-recovering-all-rotation-measures-4), $\mu_{p,b,r}-\mu_{p,b}$ tends to zero in total variation uniformly for large $b$ as $r\uparrow1$.

First suppose both speeds are positive. For fixed $r$, [(4.6.20)](#equation-selecting-an-exact-law-and-recovering-all-rotation-measures-2) and [(4.6.17)](#equation-selecting-an-exact-law-and-recovering-all-choice-of-minimizers-2) give

<a id="equation-selecting-an-exact-law-and-recovering-all-interior-rays-and-the-coordinate-directions"></a>

$$
\mu_{p,b,r}\rightharpoonup
       \lambda^2\frac{1-\Re(g^*G_r)}{1-r}\,d\sigma .
\tag{4.6.23}
$$

 In detail, the density difference has total variation contribution at most $2/(b(1-r))$. The potential contribution is $O(\epsilon/(1-r))$. Poisson averaging of the analytic terms gives $S_r=F_rX_r$ and $X_r$, which converge uniformly to $\lambda^2$ and $\lambda G_r$ by Haar second norm convergence and interior evaluation. The unrotated $(\Re S-|X|^2)\rho\,dm$ tends weakly to zero. This proves [(4.6.23)](#equation-selecting-an-exact-law-and-recovering-all-interior-rays-and-the-coordinate-directions). By [(4.6.3)](#equation-common-boundary-vectors-and-coordinate-derivatives-on-setting-and-claims-3) the right side tends in total variation to $\lambda^2d_p\,d\sigma$, proving [(4.6.19)](#equation-selecting-an-exact-law-and-recovering-all-rotation-measures) for strictly positive speeds.

It would be unjustified to use that interior evaluation argument when one speed is zero. For an arbitrary trigonometric polynomial $a$, take $r\uparrow1$ first at fixed $b$ in [(4.6.20)](#equation-selecting-an-exact-law-and-recovering-all-rotation-measures-2). Denote testing by $\mu(a)=\int a\,d\mu$. Transfer the Poisson average on $\rho$ to $a$. The analytic differences after division converge in Haar second norm by $W^{1,2}$, with $\rho,\rho X\in L^2$ available for pairing. Thus

<a id="equation-selecting-an-exact-law-and-recovering-all-interior-rays-and-the-coordinate-directions-2"></a>

$$
\mu_{p,b}(a)=-b^{-1}E_\rho |D_p|a
    +E_\rho a\,\Re(X^* D_pX-D_p S)-\epsilon E_\rho a\,|D_p|V .
\tag{4.6.24}
$$

 The notation $|D_p|a$ means application of the multiplier, not an absolute value of the output. The middle term is real linear in $p$ before multiplication by the complex test. The first and last terms are $o(1)$ at fixed $p,a$, by smoothness of the potential with bounded $\alpha$. Consequently

$$
\mu_{p,b}(a)=p_1\mu_{(1,0),b}(a)+p_2\mu_{(0,1),b}(a)+o(1).
$$

 Use the already established limits for $(1,1)$ and $(2,1)$ and subtract. The coordinate claims on continuous tests follow by the uniform mass bound [(4.6.22)](#equation-selecting-an-exact-law-and-recovering-all-rotation-measures-4). This proves [(4.6.19)](#equation-selecting-an-exact-law-and-recovering-all-rotation-measures).

<a id="part-selecting-an-exact-law-and-recovering-checks-and-scope"></a>

#### (iv) Checks and scope

The factor two in the kernel is checked by $P_r(\eta)/(1-r)\to2/|1-\eta|^2$. For $a=1$ the middle term of [(4.6.24)](#equation-selecting-an-exact-law-and-recovering-all-interior-rays-and-the-coordinate-directions-2), using Euler, is $-\Re E_\rho (D_p F)X-\epsilon\Re E_m(X-W)^*D_pX$. The second summand has nonpositive $X^*D_pX$ contribution by analytic Fourier support and the remaining term is $O(\epsilon\|D_pW\|_2\|X\|_2)=o(1)$. Thus the mass has the independent upper bound in the limit $-\lambda\Re E_\sigma(D_pF)g=\lambda^2 E_\sigma d_p$, consistent with [(4.6.19)](#equation-selecting-an-exact-law-and-recovering-all-rotation-measures). For the scalar example in [Lemma 4.6.2](#lemma-a-tangential-estimate-and-fourth-moments-on-every-exact-law) this gives limiting coordinate masses $n/49,0$. For a constant row they vanish for every prescribed exact law, including a point mass. A mixed test such as $x_1\bar x_2$ distinguishes $|D_{(1,1)}|$ from $|D_1|+|D_2|$, so dropping the two error terms in [(4.6.24)](#equation-selecting-an-exact-law-and-recovering-all-interior-rays-and-the-coordinate-directions-2) as exact equalities at finite $b$ would be unwarranted.

The law and inverse were chosen in advance in [(4.6.16)](#equation-selecting-an-exact-law-and-recovering-all-choice-of-minimizers). This argument does not assert that the unpenalized optimizer selects an arbitrary law. It also does not control the scale of $b$ needed across a family of parents. In particular the positive mass bound [(4.6.22)](#equation-selecting-an-exact-law-and-recovering-all-rotation-measures-4) involves derivatives of $F$. A remaining question is whether one can extract a test of bounded norm on many radii at once, without paying this derivative cost.

<a id="proposition-polynomial-centers-and-inverse-columns-for-minimal-moment-measures"></a>

### Proposition 4.6.4. Polynomial centers and inverse columns for minimal moment measures

The objective is to remove the dependence on the number of scales from [Proposition 27.4.1](mixed-splitting-and-changes-of-cone.md#proposition-a-quantitative-angular-margin-and-a-return-to-the-bidisk) for a fixed enlargement. This argument proves estimates for a different observation of the same vector of moments. It does not yet sum the drift.

<a id="part-polynomial-centers-and-inverse-columns-for-setup-and-conclusion"></a>

#### (i) Setup and conclusion

Use $F,A,A_\eta,D$ as in [Proposition 27.4.1(i)](mixed-splitting-and-changes-of-cone.md#part-a-quantitative-angular-margin-and-a-claims), with $0<\eta\le1$ fixed. Use $N=1,2,4,\ldots$. Write $\mathcal B_N$ for the trigonometric polynomials with both coordinate frequencies in $[-N,N]$, allowing Hilbert space coefficients. Let $\nu$ be any finite vector measure with values in a fixed finite-dimensional complex Hilbert space $E$, annihilating $A_\eta$. For drift it will be $F\wedge\mu$. Write $\alpha=1/4$, and form the Hilbert direct sum $H$ and moment measure

$$
H=\bigoplus_{j\ge0}(\mathbb C^m)^{\otimes j}\otimes E,\qquad
 V=(\alpha^j F^{\otimes j}\otimes\nu)_{j\ge0}.
$$

 Write $v=(v_0,v_+)$ for the zeroth and all positive orders. The shifts $S_i$ remove a leading index $i$ and divide by $\alpha$. Thus $S_i V=F_i V$, and $\alpha(S_i v)_{i=1}^m$ is $v_+$ up to the canonical ordering. In particular $\|S_i\|\le4$. Every component of $V$ annihilates $A_\eta$. Norms without further indication on coefficient vectors are Hilbert norms. Pairings of tests with measures here are $\int p^*dV$, with a conjugate on the test.

There is an equivalent norm $\mathcal N$ on $H$ and for each $N$ a dual unit ball polynomial $p_N\in\mathcal B_N(H)$ attaining

$$
m_N=\max\{\Re\int p^*dV:\ p\in\mathcal B_N(H),\
                            \mathcal N^*(p(x))\le1\text{ everywhere}\}.
$$

 For each $L$ use a minimum $\mathcal N$-variation measure representing these moments through $\mathcal B_L$, written $d\Gamma_L=e\,d\rho$ with $\rho\ge0,\ \rho(\mathbb T^2)=m_L,\ \mathcal N(e)=1$ almost everywhere. Such a measure exists by Hahn–Banach and the representation of functionals on continuous functions with Hilbert space values. Equivalently, represent each scalar coordinate by Riesz, and take finite coordinate projections. Their uniformly bounded variations and monotone Hilbert variations give a common dominating measure and a square summable density almost everywhere, by monotone convergence. The $\mathcal N$-variation is the functional norm, by approximation of simple norming directions by continuous ones in first norm. Existence of $p_N$ follows by weak compactness of the finitely many coefficient balls and weak closedness of the constraints. These arguments also apply to the zero measure, with estimates vacuous where the variation vanishes.

For all sufficiently large fixed dyadic factors $B$ let

$$
L=BN,\qquad E_N=m_{BN}-m_N.
$$

 The following polynomial maps, of absolute bounded degree in real coordinates, give a vector $w_N=w(p_N)$, a row $b_N=b(p_N)$ and a column $q_N=q(p_N)$ with uniform supremum bounds. There is a measurable positive scalar $\lambda_N$, bounded above and away from zero on the lift, such that

<a id="equation-polynomial-centers-and-inverse-columns-for-minimal-setup-and-conclusion"></a>

$$
\begin{aligned}
 \int \big(\|p_N-p_{2N}\|^2+\|e-\lambda_N w_N\|^2\big)d\rho
      &\le C E_N,\\
 \int \bigg(\sum_{i=1}^m\|(S_i-b_{N,i})e\|^2+
        |1-b_N q_N|^2+
        \|(I-\textstyle\sum_i q_{N,i}S_i)e\|^2\bigg)d\rho
      &\le C E_N .
\end{aligned}
\tag{4.6.25}
$$

 The same bounds hold for the $2N$ choices on this common lift, taking $B$ sufficiently large. For all finite or infinite initial dyadic lists,

<a id="equation-polynomial-centers-and-inverse-columns-for-minimal-setup-and-conclusion-2"></a>

$$
\sum_N E_N\le(\log_2 B)\operatorname{Var}_{\mathcal N}(V)
                                      \le C(\log_2 B)\|\nu\| .
\tag{4.6.26}
$$

 The constants may depend on $m,\delta,\eta$, independently of $F,\nu,N$. Polynomial maps on $H$ here use bounded multilinear forms, so evaluating them on a trigonometric polynomial multiplies its degree by at most the degree of the map.

<a id="part-polynomial-centers-and-inverse-columns-for-the-dual-ball"></a>

#### (ii) The dual ball

Choose a small fixed $0<\epsilon\le1$, specified in [Proposition 4.6.4(iv)](#part-polynomial-centers-and-inverse-columns-for-removing-the-exceptional-part-of-the-dual-ball). For $p=(p_0,p_+)$ put

$$
x^2=\|p_0\|^2/\epsilon^2,\quad y^2=\|p_+\|^2,\quad
        a=1/16,\quad K=256,\quad
        \Phi(p)=(1+x^2)y^2+K(x^2-a)_+^2 .
$$

 Take the dual unit ball $\Phi(p)\le1$, defining the primal norm by polarity. On it $x^2\le1/8,\ y\le1$. This is a balanced convex body with nonempty interior. To check convexity work in the rescaled variables $X=p_0/\epsilon,Y=p_+$ on the entire cylinder $\|X\|^2\le1/8$. Half the real Hessian of the first term on increments $U,W$ is

$$
y^2\|U\|^2+(1+x^2)\|W\|^2+
                         4\Re(X^*U)\Re(Y^*W).
$$

 It dominates $c(y^2\|U\|^2+\|W\|^2)$ there by Cauchy–Schwarz. Half the Hessian of the last term contributes at least $2K(x^2-a)_+\|U\|^2$ where twice differentiable. The gradient is Lipschitz on the bounded set. These estimates apply by integration along segments also at the join. In a uniform neighborhood of the level one in the cylinder the full Hessian is uniformly positive. This follows since $y^2+(x^2-a)_+$ is bounded below there.

For each $\mathcal N(e)=1$ the unique contact $p^\circ=p^\circ(e)$ satisfies

<a id="equation-polynomial-centers-and-inverse-columns-for-minimal-the-dual-ball"></a>

$$
\Phi(p^\circ)=1,\quad \Re(p^{\circ *}e)=1,\qquad
       \|p-p^\circ\|^2\le C_\epsilon (1-\Re(p^*e))
                     \qquad(\Phi(p)\le1).
\tag{4.6.27}
$$

 Indeed the gradient at a contact is a positive multiple of the supporting vector $e$, by the smooth level equation and nonzero radial derivative. Taylor's formula on the segment from $p^\circ$ to $p$ has a uniform quadratic lower bound by integrating over a fixed short initial fraction and using convexity thereafter. The gradient is bounded, with its pairing against $p^\circ$ bounded below. This also proves uniqueness. The contact is continuous in $e$ by [(4.6.27)](#equation-polynomial-centers-and-inverse-columns-for-minimal-the-dual-ball).

At contact, using $x,y$ of $p^\circ$ in this formula only,

<a id="equation-polynomial-centers-and-inverse-columns-for-minimal-the-dual-ball-2"></a>

$$
e=\beta\left(
       [y^2+2K(x^2-a)_+]p^\circ_0/\epsilon^2,\
                        (1+x^2)p^\circ_+\right),\qquad
 \beta^{-1}=x^2[y^2+2K(x^2-a)_+]+(1+x^2)y^2.
\tag{4.6.28}
$$

 Both $\beta,\beta^{-1}$ are bounded by absolute constants since $\Phi=1$. In particular $\|e_+\|\le C$, and on $x^2\ge a$,

<a id="equation-polynomial-centers-and-inverse-columns-for-minimal-the-dual-ball-3"></a>

$$
\Re(p_0^{\circ *}e_0)\ge c>0 .
\tag{4.6.29}
$$

 For the latter, if $y^2$ is small then $K(x^2-a)_+^2$ is bounded below, and otherwise use $x^2\ge a$. The constants here are independent of $\epsilon$.

<a id="part-polynomial-centers-and-inverse-columns-for-exact-short-multiplier-tests"></a>

#### (iii) Exact short multiplier tests

If $T\in D^{-dN}A$ has bounded norm and $d$ is fixed, use a smooth Fourier cutoff $T^\#$ with multiplier one on the box of size $C_0N$ and zero outside the box of size $2C_0N$, of norm at most $C\|T\|_\infty$ with $C$ absolute. For instance use products of de la Vallée Poussin means. For $Q\in\mathcal B_{c_0N}$,

<a id="equation-polynomial-centers-and-inverse-columns-for-minimal-exact-short-multiplier-tests"></a>

$$
\int Q T\,dV=\int Q T^\#\,dV .
\tag{4.6.30}
$$

 Indeed a frequency of $T$ has the form $(i-dN,j-dN)$, $i,j\ge0$. After addition of a frequency of $Q$, both coordinates are at least $-(d+c_0)N$, and their sum is at least $i+j-2(d+c_0)N$. For $i+j\ge (2+\eta^{-1})(d+c_0)N$ this is an $A_\eta$ frequency. Increase $C_0$ to cover every remaining frequency. Use polynomial approximation before passing to algebra multipliers. This argument applies with bounded multilinear coefficient contractions as well. For every finite list of such uses choose $B$ large enough for the right side to be tested exactly on $\Gamma_{BN}$.

In particular we have the following two weak identities on that lift against all coefficient tests $Q$ of degree at most $c_0N$, with $c_0$ any prescribed absolute integer and $B$ chosen afterwards,

<a id="equation-polynomial-centers-and-inverse-columns-for-minimal-exact-short-multiplier-tests-2"></a>

$$
\begin{aligned}
    \int Q(S_i-F_i^\#)e\,d\rho&=0,\\
    \int Q\big(e-\textstyle\sum_i J_i^\# S_i e\big)\,d\rho&=0 .
 \end{aligned}
\tag{4.6.31}
$$

 Here use $D^N J\in A^m,\ FJ=1+D^{(c_0+2)N}H$, with $H\in A$ and $\|J\|_\infty\le C_{c_0,m,\delta}$, from [(8.7.25)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes) after dividing by $D^N$. The high residual times $Q$ lies in $A$. Truncate $J_i$ on $S_i V$ using [(4.6.30)](#equation-polynomial-centers-and-inverse-columns-for-minimal-exact-short-multiplier-tests). The cutoff constants in the supremum bounds are independent of $\epsilon$. We may take, for example, $c_0=200$ for the calculations below including $2N$.

<a id="part-polynomial-centers-and-inverse-columns-for-removing-the-exceptional-part-of-the-dual-ball"></a>

#### (iv) Removing the exceptional part of the dual ball

Fix $p=p_N$ and use $p^\circ(e)$ on the lift. Then

$$
\int (1-\Re(p^*e))\,d\rho=E_N .
$$

 This and [(4.6.27)](#equation-polynomial-centers-and-inverse-columns-for-minimal-the-dual-ball) bound the squared distance to contact. The analogous gap for $p_{2N}$ is at most $E_N$, proving the change estimate in [(4.6.25)](#equation-polynomial-centers-and-inverse-columns-for-minimal-setup-and-conclusion).

Use the polynomial marker

$$
h(p)=1-(1+x^2)y^2\ge0.
$$

 We claim

<a id="equation-polynomial-centers-and-inverse-columns-for-minimal-removing-the-exceptional-part-of-the"></a>

$$
\int h(p)\,d\rho\le C_\epsilon E_N .
\tag{4.6.32}
$$

 First $1-\Phi(p)\le C_\epsilon(1-\Re(p^*e))$ by the supporting gradient at $p^\circ$. At any site with $(x^\circ)^2<a$, the term $K(x^2-a)_+^2$ is bounded by $C_\epsilon\|p-p^\circ\|^2$. Hence the integral of $h$ on such sites is at most $C_\epsilon E_N$. On the complementary sites [(4.6.29)](#equation-polynomial-centers-and-inverse-columns-for-minimal-the-dual-ball-3) gives

$$
\Re(p_0^* e_0)\ge c-C_\epsilon\|p-p^\circ\|.
$$

 The integral of the last error times $h$ is at most $(c/4)\int h\,d\rho+C_\epsilon E_N$ by $0\le h\le1$ and [(4.6.27)](#equation-polynomial-centers-and-inverse-columns-for-minimal-the-dual-ball). The real part on the first sites is uniformly bounded in absolute value. Consequently

$$
\Re\int h(p)p_0^*e_0\,d\rho
                      \ge (3c/4)\int h(p)d\rho-C_\epsilon E_N .
$$

 By [(4.6.31)](#equation-polynomial-centers-and-inverse-columns-for-minimal-exact-short-multiplier-tests-2), the absolute value on the left is bounded by $C_{m,\delta}\epsilon\int h(p)d\rho$, since $\|p_0\|\le\epsilon$, $\|\big((S_i e)_0\big)_i\|\le4\|e_+\|\le C$. Choose $\epsilon$ so that this coefficient is at most $c/4$, which proves [(4.6.32)](#equation-polynomial-centers-and-inverse-columns-for-minimal-removing-the-exceptional-part-of-the). In particular the integral of $((x^\circ)^2-a)_+^2$ is bounded by $C_\epsilon E_N$ by [(4.6.27)](#equation-polynomial-centers-and-inverse-columns-for-minimal-the-dual-ball) and Lipschitz continuity of the positive part.

<a id="part-polynomial-centers-and-inverse-columns-for-polynomial-recovery"></a>

#### (v) Polynomial recovery

For all $p$ in the ball define

$$
w(p)=(y^4 p_0/\epsilon^2,p_+),\qquad
 \ell(p)v=(1+x^2)p_+^*v_+,\qquad
 b_i(p)=\ell(p) S_i w(p).
$$

 We have $\ell w=1-h(p)$. Set $\lambda_N=\beta(1+(x^\circ)^2)$ using [(4.6.28)](#equation-polynomial-centers-and-inverse-columns-for-minimal-the-dual-ball-2). Then

<a id="equation-polynomial-centers-and-inverse-columns-for-minimal-polynomial-recovery"></a>

$$
\int\|e-\lambda_N w(p)\|^2d\rho\le C_\epsilon E_N.
\tag{4.6.33}
$$

 In fact at contact the second block agrees. In the first block the difference in the scalar coefficients after removing $\beta$ and $p_0^\circ/\epsilon^2$ is

$$
(y^\circ)^2 h(p^\circ)+2K((x^\circ)^2-a)_+ .
$$

 Its square has the required integral by [Proposition 4.6.4(iv)](#part-polynomial-centers-and-inverse-columns-for-removing-the-exceptional-part-of-the-dual-ball), since $h(p^\circ)=K((x^\circ)^2-a)_+^2$. Moving from $p^\circ$ to $p$ costs the squared distance in [(4.6.27)](#equation-polynomial-centers-and-inverse-columns-for-minimal-the-dual-ball).

Put $u_i=(I-w\ell)S_i w=S_i w-b_iw$. Test the first identity of [(4.6.31)](#equation-polynomial-centers-and-inverse-columns-for-minimal-exact-short-multiplier-tests-2) with $u_i^*(I-w\ell)$. Replacing $e$ by $\lambda_N w$ incurs a bound $C_\epsilon E_N^{1/2}(\int\|u_i\|^2d\rho)^{1/2}$ by [(4.6.33)](#equation-polynomial-centers-and-inverse-columns-for-minimal-polynomial-recovery). The new integrand is

$$
\lambda_N u_i^*(u_i-F_i^\# h w).
$$

 The same bound holds for the second term by [(4.6.32)](#equation-polynomial-centers-and-inverse-columns-for-minimal-removing-the-exceptional-part-of-the). Using the uniform lower bound on $\lambda_N$ proves $\int\|u_i\|^2d\rho\le C_\epsilon E_N$. Transferring back by [(4.6.33)](#equation-polynomial-centers-and-inverse-columns-for-minimal-polynomial-recovery) gives the shift deviations in [(4.6.25)](#equation-polynomial-centers-and-inverse-columns-for-minimal-setup-and-conclusion).

Finally write $p_+=(p_{+,i})_{1\le i\le m}$ with the first tensor index separated. Take

$$
q_i(p)=\alpha(1+x^2)p_{+,i}^* w(p).
$$

 Then

$$
1-b q=h(p)+\alpha(1+x^2)\sum_i p_{+,i}^*u_i ,
$$

 by the exact formula for the shifts. This proves the remaining two bounds of [(4.6.25)](#equation-polynomial-centers-and-inverse-columns-for-minimal-setup-and-conclusion), using boundedness of all polynomial maps on the ball. The proof for $p_{2N}$ uses the same identities with the frequency allowance doubled. The degrees of $w,\ell,b,u_i,q$ are at most $5,3,8,13,8$, respectively. Every test in [(4.6.31)](#equation-polynomial-centers-and-inverse-columns-for-minimal-exact-short-multiplier-tests-2) used above fits the indicated allowance. Finally [(4.6.26)](#equation-polynomial-centers-and-inverse-columns-for-minimal-setup-and-conclusion-2) is telescoping between the two dyadic lists.

<a id="part-polynomial-centers-and-inverse-columns-for-what-this-does-and-does-not-control"></a>

#### (vi) What this does and does not control

With these polynomial columns we have, for example,

$$
\sum_N\left|\int T_N (1-Fq_N)\,d\nu\right|\le C\|\nu\|
$$

 whenever $T_N$ are uniformly bounded trigonometric tests of fixed degree ratio to $N$ satisfying $\int |T_N|^2d\rho\le C E_N$ on the corresponding lifts. Here the constant depends also on the bounds and ratio, with $B$ chosen large enough. Extract order zero of $(I-\sum_i q_{N,i}S_i)V$, pass to the lift and use [(4.6.25)](#equation-polynomial-centers-and-inverse-columns-for-minimal-setup-and-conclusion) and Cauchy–Schwarz. In particular components of $q_{2N}-q_N$ qualify. A bounded fixed-delay analytic multiplier can be included by [(4.6.30)](#equation-polynomial-centers-and-inverse-columns-for-minimal-exact-short-multiplier-tests), increasing $B$ as needed.

A remaining test is to control $\int T_N (1-Fq_N)^2\,d\nu$ summed over scales for bounded $T_N$ without the smallness hypothesis. Applying the shift estimate a second time to the same density gives only an integrated square estimate on the new vector, whereas a summed first norm would suffice. The signed linear variation in the changing correction also requires a replacement for the homogeneity cancellation of [Proposition 27.3.5(iv)](mixed-splitting-and-changes-of-cone.md#part-a-double-logarithm-bound-in-the-cancellation-of-the-linear-term). The minimum measures at distinct scales have matching low moments but need not be a positive convolution transition. Neither of these steps follows from [(4.6.25)](#equation-polynomial-centers-and-inverse-columns-for-minimal-setup-and-conclusion). For signed linear variation see [Proposition 4.6.5](#proposition-cancellation-without-a-positive-transition-between-moment-measures). The variance obstruction in [Proposition 20.7.1](stochastic-tests-and-representing-laws.md#proposition-a-cutoff-variance-obstruction-and-division-on-analytic-disks) concerns a different term.

<a id="proposition-cancellation-without-a-positive-transition-between-moment-measures"></a>

### Proposition 4.6.5. Cancellation without a positive transition between moment measures

We build on [Proposition 4.6.4](#proposition-polynomial-centers-and-inverse-columns-for-minimal-moment-measures). The signed linear variation left open there can be summed using the simultaneous recovery of the direction of a measure and of its conjugate. This leaves a single signed estimate with a fixed power of the residual.

<a id="part-cancellation-without-a-positive-transition-between-statement"></a>

#### (i) Statement

Keep $m,\delta,\eta,F,A_\eta,D$ of [Proposition 27.4.1(i)](mixed-splitting-and-changes-of-cone.md#part-a-quantitative-angular-margin-and-a-claims), with $\eta>0$ fixed. Let $\mu$ be a finite vector measure annihilating $A_\eta$ and let $\nu=F\wedge\mu$. For columns $U,W$ write

$$
\nu[U,W]=(FU)(\mu\cdot W)-(FW)(\mu\cdot U).
$$

 Use bilinear contractions. Use the construction of [Proposition 4.6.4](#proposition-polynomial-centers-and-inverse-columns-for-minimal-moment-measures) on $\nu$, so $q_N$ is a column of trigonometric polynomials of degree at most $8N$ in each variable. Choose any fixed integer $d\ge2$. On the dyadic sequence take columns

<a id="equation-cancellation-without-a-positive-transition-between-moment-statement"></a>

$$
D^N J_N\in A^m,\qquad FJ_N=1+D^{100dN}H_N,\qquad
              H_N\in A,\quad \|J_N\|+\|H_N\|\le C_d .
\tag{4.6.34}
$$

 These exist by [(8.7.25)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes). With $R_N=1-Fq_N$, for every finite dyadic interval $N_1\le N_2$ we have

<a id="equation-cancellation-without-a-positive-transition-between-moment-statement-2"></a>

$$
\left|\int (J_{N_2}-J_{N_1})\cdot d\mu
          -\sum_{N_1\le N<N_2}\int R_N^d\,d\nu[J_N,J_{2N}]\right|
                         \le C\|\nu\| .
\tag{4.6.35}
$$

 In integrals with $d\nu[U,W]$ the columns are multipliers contracted against the measure. The constants in this argument may depend on $m,\delta,\eta,d$ and the uniform bound in [(4.6.34)](#equation-cancellation-without-a-positive-transition-between-moment-statement). In particular uniform inversion in this **fixed larger algebra** is equivalent to a $C\|\nu\|$ bound on the absolute value of the sum in [(4.6.35)](#equation-cancellation-without-a-positive-transition-between-moment-statement-2), for all original $F$ and all such $\mu$ and intervals. There is no separate variation term in that test.

<a id="part-cancellation-without-a-positive-transition-between-testing-on-common-lifts"></a>

#### (ii) Testing on common lifts

Use $V,p_N,w_N,\ell(p_N),b_N$ and the common lift $d\Gamma_{BN}=e\,d\rho$ of [Proposition 4.6.4](#proposition-polynomial-centers-and-inverse-columns-for-minimal-moment-measures). Primes mean $2N$, unprimed choices refer to $N$, and $\Delta$ means prime minus unprimed. Use $B$ fixed sufficiently large depending on the polynomial degrees below. The same convention covers a delayed analytic factor in $D^{-cN}A$ by [(4.6.30)](#equation-polynomial-centers-and-inverse-columns-for-minimal-exact-short-multiplier-tests). This factor can be truncated **before** passing to the lift since it acts on a finite collection of components of $V$, or more generally by bounded coefficient contractions with $V$. All errors are estimated on a separate common lift for each pair of consecutive scales. For the conjugate measure $\overline V$ we use conjugate moment matching on the symmetric trigonometric boxes.

All polynomial coefficients formed from bounded fixed-degree real polynomial maps of $p$ have bounded suprema and changes of squared $\rho$-norm at most $C E_N$ by [(4.6.25)](#equation-polynomial-centers-and-inverse-columns-for-minimal-setup-and-conclusion). Besides $b,q$, these include the scalar

$$
t=\alpha^2(1+x^2)\|w\|^2,\qquad a=q-t\,\overline b^{\,T},
$$

 where the transpose turns a row into a column. Then

<a id="equation-cancellation-without-a-positive-transition-between-moment-testing-on-common-lifts"></a>

$$
\int\left(\|a\|^2+\|e-w\overline{\ell(p)}\,\overline e\|^2\right)d\rho
                                     \le C E_N .
\tag{4.6.36}
$$

 Indeed $p_{+,i}=\alpha S_i w$, so the first bound follows from the formula for $q$ and the estimates for $u_i=S_i w-b_iw$ in [Proposition 4.6.4(v)](#part-polynomial-centers-and-inverse-columns-for-polynomial-recovery). The second follows from $e=\lambda_N w+O_{L^2(\rho)}(\sqrt{E_N})$, $\lambda_N$ real bounded, $\ell(p)w=1-h(p)$, $0\le h\le1$, and [(4.6.32)](#equation-polynomial-centers-and-inverse-columns-for-minimal-removing-the-exceptional-part-of-the). Here $\overline{\ell(p)}$ is the conjugate functional on the conjugate coefficient space. The same estimates hold at the primed scale.

Consequently a factor $\Delta b_i$ or $\Delta\overline b_i$ against any polynomial functional $C(p)$ on $V$ satisfies

<a id="equation-cancellation-without-a-positive-transition-between-moment-testing-on-common-lifts-2"></a>

$$
\left|\sum_N\int \Delta b_i\, C(p)\,dV\right|
     +\left|\sum_N\int\Delta\overline b_i\, C(p)\,dV\right|
                                    \le C'\|\nu\|
\tag{4.6.37}
$$

 over the interval of [(4.6.35)](#equation-cancellation-without-a-positive-transition-between-moment-statement-2). To prove the first bound write

$$
\Delta b_i\,V=(S_i-b_i)V-(S_i-b_i')V .
$$

 Sum by parts. The two end terms are bounded by the variation of $V$ times a constant. Each internal term pairs $C(p')-C(p)$ with $(S_i-b_i')V$. Both factors on the common lift have second norm $O(\sqrt{E_N})$ by [(4.6.25)](#equation-polynomial-centers-and-inverse-columns-for-minimal-setup-and-conclusion). Use [(4.6.26)](#equation-polynomial-centers-and-inverse-columns-for-minimal-setup-and-conclusion-2). For the second bound replace $dV$ by $w\overline{\ell(p)}\,d\overline V$ inside the integral. The error is $O(E_N)$ by moment matching, [(4.6.36)](#equation-cancellation-without-a-positive-transition-between-moment-testing-on-common-lifts) and the second norm of $\Delta b_i$. Apply the first argument to the conjugate shifts and conjugate coefficients, including $C(p)w\overline{\ell(p)}$ in the polynomial functional. No analytic delay is needed in [(4.6.37)](#equation-cancellation-without-a-positive-transition-between-moment-testing-on-common-lifts-2).

We now have

<a id="equation-cancellation-without-a-positive-transition-between-moment-testing-on-common-lifts-3"></a>

$$
\left|\sum_N\int d\nu[q,\Delta q]\right|
                                     \le C\|\nu\|.
\tag{4.6.38}
$$

 Use $\Delta q=\Delta a+t\,\Delta\overline b^{\,T}+(\Delta t)\overline b'^{\,T}$. The $\Delta a$ term sums by parts. The internal products have factors $\Delta q,a'$ and cost $O(E_N)$ by [(4.6.36)](#equation-cancellation-without-a-positive-transition-between-moment-testing-on-common-lifts). The second term is [(4.6.37)](#equation-cancellation-without-a-positive-transition-between-moment-testing-on-common-lifts-2) with the functional selecting the order-zero block and contracting. In the third term replace $\overline b'^{\,T}$ by $\overline b^{\,T}$ with cost $O(E_N)$. By alternation only $a$ in $q$ now contributes, and $(\Delta t)a$ has the same bound.

<a id="part-cancellation-without-a-positive-transition-between-the-remaining-increments"></a>

#### (iii) The remaining increments

Set $R=1-Fq$, $P=(1+R+\cdots+R^{d-1})q$, so $FP=1-R^d$. Define

$$
Z_N=\int(P+R^d J_N)\cdot d\mu .
$$

 The difference $Z_N-\int J_N\cdot d\mu$ is exactly $\int d\nu[J_N,P]$ because $(FJ_N-1)P$ is original. It is bounded by $C\|\nu\|$. By [(4.6.34)](#equation-cancellation-without-a-positive-transition-between-moment-statement) and the same determinant comparison,

<a id="equation-cancellation-without-a-positive-transition-between-moment-the-remaining-increments"></a>

$$
Z_{2N}-Z_N=\int R^d\,d\nu[J_N,J_{2N}]
                                      +\int d\nu[J_{2N},P'-P] .
\tag{4.6.39}
$$

 The high error in the first comparison absorbs the other column's delay and the at most $8dN$ negative coordinate degrees from $R^d$. In the second comparison $P'-P$ has negative coordinate degrees at most $16dN$.

Write $L=P'-P$, $J=J_{2N}$. By $F\wedge\nu=0$,

$$
\nu[J,L]=\nu[q,L]+R\,\nu[J,L]+(FL)\nu[J,q]+(FJ-1)\nu[q,L].
$$

 The last term integrates to zero by [(4.6.34)](#equation-cancellation-without-a-positive-transition-between-moment-statement). In the preceding two terms use

$$
L=\left(\sum_{s<d}(R')^s\right)\Delta q+
          \left(\sum_{s<d}((R')^s-R^s)\right)q,\qquad
      FL=(F\Delta q)\sum_{s=0}^{d-1}R^s(R')^{d-1-s}.
$$

 Every summand after expanding differences has a factor $\Delta q$ and at least one factor $R$ or $R'$, using $d\ge2$. Such an integral is $O(E_N)$. Indeed absorb all $F_i$ factors into the shifts on $V$, and use [(4.6.30)](#equation-polynomial-centers-and-inverse-columns-for-minimal-exact-short-multiplier-tests) on the delayed column, leaving a bounded trigonometric multiplier of degree $O(N)$. On the lift a factor $R$ on the order-zero measure is realized by $I-\sum_i q_iS_i$ applied to $e$, followed by any required additional shifts and coefficient contractions. This order can be chosen on the original measure because the moments are symmetric, hence the same weak identity can be lifted in that order. Its second norm is $O(\sqrt{E_N})$ by [(4.6.25)](#equation-polynomial-centers-and-inverse-columns-for-minimal-setup-and-conclusion), as is that of $\Delta q$. The primed version gives the same bound. All remaining factors are uniformly bounded.

Finally $\nu[q,L]=(\sum_{s<d}(R')^s)\nu[q,\Delta q]$ by alternation. Its positive powers have just been estimated, and its constant power sums by [(4.6.38)](#equation-cancellation-without-a-positive-transition-between-moment-testing-on-common-lifts-3). This proves [(4.6.35)](#equation-cancellation-without-a-positive-transition-between-moment-statement-2) by [(4.6.39)](#equation-cancellation-without-a-positive-transition-between-moment-the-remaining-increments), [(4.6.26)](#equation-polynomial-centers-and-inverse-columns-for-minimal-setup-and-conclusion-2) and the two end terms.

<a id="part-cancellation-without-a-positive-transition-between-equivalence"></a>

#### (iv) Equivalence

A bounded column $G\in A_\eta^m,\ FG=1$ gives $\int J_N\cdot d\mu=\int d\nu[G,J_N]$ by annihilation. Thus uniform inversion implies the indicated bound in [(4.6.35)](#equation-cancellation-without-a-positive-transition-between-moment-statement-2).

Conversely assume the sum is bounded uniformly as stated. For fixed $F$ let the inverse cost in $A_\eta$ be $M$, finite by individual inversion in $A$. By quotient duality it is the supremum of $|l(1)|$ over functionals on $A_\eta$ with $\|l\circ M_F\|\le1$, where $M_F$ is row multiplication. Also $\|l\|\le M$ since an inverse multiplied by an algebra element gives a preimage. Represent $l,l\circ M_F$ by measures $\sigma,\xi$ with norms $\le M,1$, respectively. Then $\mu=F\sigma-\xi$ annihilates $A_\eta$ and $\|\nu\|\le1$. The initial integral of $J_1$ is bounded by comparison with a bounded original $J_0$ with $FJ_0=1+D^{10}H_0$ from [Theorem 8.7.2](delayed-division-and-powers.md#theorem-analytic-weights-for-arbitrary-blaschke-delays). In fact the integral of $J_0$ is zero and the determinant comparison absorbs the delay of $J_1$.

Use [(4.6.35)](#equation-cancellation-without-a-positive-transition-between-moment-statement-2) to bound $\int J_N\cdot d\mu$ uniformly. It equals

$$
l(1)+l(D^{100dN}H_N)-\int J_N\cdot d\xi .
$$

 Choose a trigonometric column $Q$ uniformly approximating $F^*/|F|^2$ on the torus with norm at most $2/\delta$ and $\|1-FQ\|_\infty\le1/(2(1+C_d))$. Take $N$ so large that $D^{100dN}Q$ is original. Inserting $FQ+(1-FQ)$ gives

$$
|l(D^{100dN}H_N)|\le 2 C_d/\delta+M/2.
$$

 Both pieces are in the domain of $l$. Taking the supremum and absorbing $M/2$ gives the uniform bound. This works for algebra parents without truncating the parent or changing the gap.

Thus the remaining question here is whether the signed sum in [(4.6.35)](#equation-cancellation-without-a-positive-transition-between-moment-statement-2) is bounded independently of interval length. The bound on the sum of the squared deviations in [(4.6.25)](#equation-polynomial-centers-and-inverse-columns-for-minimal-setup-and-conclusion) has not supplied that estimate. The argument also uses a fixed positive enlargement in [(4.6.30)](#equation-polynomial-centers-and-inverse-columns-for-minimal-exact-short-multiplier-tests).

<a id="section-relative-norming-laws-and-product-tests"></a>

## 4.7. Relative norming laws and product tests

Relative norming estimates compare the analytic pairing with a norm of the test column on the same probability. The pullback assertions first use the specified endpoint hypotheses. The reductions to uniform laws on small sets and then to preimages of arcs in [Proposition 4.7.8](#proposition-uniform-measure-on-a-set-for-the-relative-norming-test)–[Proposition 4.7.10](#proposition-uniform-arcs-of-one-mixed-rational-inner-function) describe how few kinds of laws are needed to test a relative bound. The row and the law must be transported together.

<a id="proposition-rescaling-a-projection-level-without-changing-the-gap"></a>

### Proposition 4.7.1. Rescaling a projection level without changing the gap (conditional)

Use [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) and [(36.1.31)](normal-actions-at-the-slice-threshold.md#equation-transport-of-the-physical-measures-error-conventions)–[(36.1.32)](normal-actions-at-the-slice-threshold.md#equation-transport-of-the-physical-measures-error-conventions-2), assuming $S_z\le1$. By the smoothing in the proof of [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2), we may start with strictly positive trigonometric polynomial density $R$ relative to product Haar, separately for each test. All regularity constants of $R$ may vary without bound. We use normalized area and $\ell(s)=\log(1/|s|^2)$. The assertions below are conditional.

<a id="part-rescaling-a-projection-level-without-changing-a-new-test-at-a-stopping-level"></a>

#### (i) A new test at a stopping level

Choose either $a=0,\ v=0$, or any $a\in\mathbb D,\ v=X(a)\in\mathcal W$. Let $h>0$ and let $\phi$ be a disk algebra map taking the closed disk into the **open** disk, with

<a id="equation-rescaling-a-projection-level-without-changing-the-a-new-test-at-a-stopping"></a>

$$
\phi(0)=a,\qquad
 \|X(\phi(\xi))-v\|^2=h\quad (|\xi|=1),\qquad
                     \tau/\sqrt h\longrightarrow0.
\tag{4.7.1}
$$

 Such maps exist for all regular values in

$$
\|X(a)-v\|^2<h<(1-\|v\|)^2
$$

 as proved below. In particular at the initial point we can take fixed levels throughout $(0,1)$, perturbed arbitrarily little if needed. In the second case the level refers to a vector difference, not to $x_c-x_a$. Put

$$
Y(s)=\frac{X(\phi(s))-v}{\sqrt h},\qquad
 \widetilde F(s,w)=F(\phi(s),w).
$$

 The row has **exactly the same gap bounds** $\delta\le|\widetilde F|\le1$ on the closed bidisk. There is a regular probability $\sigma$ on the new torus with first marginal Haar, satisfying [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) for this new row with conditional error at most $2\tau/\sqrt h+\sqrt\gamma$, where $0<\gamma\to0$ is arbitrary. Let $\widehat X$ represent 1 in its Wold model. Then

<a id="equation-rescaling-a-projection-level-without-changing-the-a-new-test-at-a-stopping-2"></a>

$$
\boxed{\qquad
       \sup_{t\in\mathbb D}\big|\|\widehat X(t)\|^2-\|Y(t)\|^2\big|
                         \longrightarrow0 .\qquad}
\tag{4.7.2}
$$

 The same conclusion holds if $h\to0$ subject to [(4.7.1)](#equation-rescaling-a-projection-level-without-changing-the-a-new-test-at-a-stopping). All error bounds after construction are independent of the complexity of the level set.

<a id="part-rescaling-a-projection-level-without-changing-regularity-and-the-level-domain"></a>

#### (ii) Regularity and the level domain

If $R$ has first degree at most $d$, then $T^k1=0$ for $k>d$, where $T=M_z^*$ in the old Hilbert space. Test against analytic polynomials and use the missing frequencies. Hence $X$ is a vector polynomial of degree at most $d$ and has norm one everywhere on the circle. Its physical coefficient functions $T^k1-zT^{k+1}1$ are continuous. To see this, identify the space with the usual product Hardy space with changed metric $T_R=P_+R|_{H^2}$. Then $T^k1=T_R^{-1} S_z^{*k}T_R1$, where $S_z$ is the unweighted shift. On polynomial inputs the inverse produces absolutely summable coefficients. Indeed $T_R^{-1}=B^{-1}\sum_{l\ge0}(I-T_R/B)^l$ for $B\ge\max R$. Each term has geometrically decreasing norm (for this test) and support in a rectangle with side lengths $O_R(l+1)$ for fixed input. Cauchy–Schwarz gives the claim. In particular the wandering functions used in [(4.7.1)](#equation-rescaling-a-projection-level-without-changing-the-a-new-test-at-a-stopping) are continuous in the physical variables.

For a regular value in the indicated interval take the component containing $a$ of $\{\|X-v\|^2<h\}$. It is relatively compact by the unit norm on the circle. Its boundary is made of smooth real analytic Jordan curves, by compactness and regularity. There are no holes by subharmonicity and the maximum principle, applied inside a putative inner boundary curve. Regularity would give points with value greater than $h$ on the inside of that curve. The conformal map normalized at $a$ extends continuously to the circle by the Jordan domain theorem. This proves [(4.7.1)](#equation-rescaling-a-projection-level-without-changing-the-a-new-test-at-a-stopping). Regular values are dense by Sard's theorem, or by the critical value theorem for real polynomials.

<a id="part-rescaling-a-projection-level-without-changing-the-new-measure-and-its-conditional-error"></a>

#### (iii) The new measure and its conditional error

For $|\xi|=1$ write $c=\phi(\xi)$. Define $\lambda_\xi$ on the $w$-circle by

<a id="equation-rescaling-a-projection-level-without-changing-the-the-new-measure-and-its-conditional"></a>

$$
\int q\,d\lambda_\xi
         =h^{-1}\int q(w)|V_c-\widetilde v|^2d\mu_c,
 \qquad
       d\sigma(\xi,w)=dm(\xi)\big((1-\gamma)d\lambda_\xi(w)
                                                +\gamma\,dm(w)\big).
\tag{4.7.3}
$$

 Here $\widetilde v$ represents the constant $v$, with $\widetilde0=0$. This is a probability by wandering orthogonality and [(4.7.1)](#equation-rescaling-a-projection-level-without-changing-the-a-new-test-at-a-stopping), with bounded density by the preceding regularity and compact image of $\phi$. The addition of $\gamma$ makes it bounded below. For $q$ analytic in $w$, including vector columns, put $S(c)=A_w(c)$. The conditional pairing and Jensen give

<a id="equation-rescaling-a-projection-level-without-changing-the-the-new-measure-and-its-conditional-2"></a>

$$
\int q\,d\lambda_\xi=Y(\xi)^*q(S(c))Y(\xi),\qquad
 \|q(S(c))Y(\xi)\|\le\|q\|_{L^2(\lambda_\xi)}.
\tag{4.7.4}
$$

 In the first formula take each scalar component. In the inequality, evaluate the Wold function of $q(w)(V_c-\widetilde v)/\sqrt h$ at $c$ and use the Poisson estimate. No assertion of isometry for $S(c)$ at interior points is used.

Let $C(b)=L(b)-v^*A_F(b)$. Then $\|C(a)\|\le\tau$ by [(36.1.32)](normal-actions-at-the-slice-threshold.md#equation-transport-of-the-physical-measures-error-conventions-2) in the second choice and $C(a)=0$ in the first. The row

$$
H(s)=h^{-1/2}(C(\phi(s))-C(a))
$$

 is bounded analytic and vanishes at zero. By [(36.1.32)](normal-actions-at-the-slice-threshold.md#equation-transport-of-the-physical-measures-error-conventions-2) its distance from $Y(\xi)^*A_F(c)$ on the circle is at most $2\tau/\sqrt h$. For a disk algebra column $q(w)$, [(4.7.4)](#equation-rescaling-a-projection-level-without-changing-the-the-new-measure-and-its-conditional-2) therefore gives

<a id="equation-rescaling-a-projection-level-without-changing-the-the-new-measure-and-its-conditional-3"></a>

$$
\left|\int\widetilde F(\xi,w)q(w)\,d\lambda_\xi
               -H(\xi)q(S(c))Y(\xi)\right|
       \le(2\tau/\sqrt h)\|q\|_{L^2(\lambda_\xi)}.
\tag{4.7.5}
$$

 Use a Riesz representative for the difference on the closure of analytic polynomials in $L^2(\lambda_\xi)^m$, with the conjugation appropriate for a linear pairing. Representatives can be chosen measurably. For instance, project first onto increasing finite polynomial spans via their Gram matrices, using a pseudoinverse for any degeneracies. These measurable representatives converge in the joint squared norm by fiberwise convergence and the uniform bound. A subsequence gives the same representative on almost every fiber.

On the mixture in [(4.7.3)](#equation-rescaling-a-projection-level-without-changing-the-the-new-measure-and-its-conditional) use the weighted conditional mean of this error row and of $\widetilde F$ on the extra Haar component. Its conditional squared norm is bounded by $4\tau^2/h+\gamma$ by Jensen. The remaining moment on the right of [(4.7.5)](#equation-rescaling-a-projection-level-without-changing-the-the-new-measure-and-its-conditional-3), multiplied by $1-\gamma$, integrates to zero even for $q=q(\xi,w)\in\mathcal A^m$. This follows by analytic substitution into $H(s)q(s,S(\phi(s)))Y(s)$, first on polynomials and then by uniform approximation. This proves [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) with the stated bound.

<a id="part-rescaling-a-projection-level-without-changing-proof-of"></a>

#### (iv) Proof of [(4.7.2)](#equation-rescaling-a-projection-level-without-changing-the-a-new-test-at-a-stopping-2)

For the lower estimate the map on algebra functions

$$
f\longmapsto \sqrt{1-\gamma}\,f(s,S(\phi(s)))Y(s)
$$

 is a contraction from $\mathcal H_\sigma$ into $H^2(\mathcal W)$ by [(4.7.4)](#equation-rescaling-a-projection-level-without-changing-the-the-new-measure-and-its-conditional-2), and intertwines the shift. Thus in the new Wold model it is multiplication by an analytic contraction. This also follows directly by evaluating its adjoint on reproducing kernels. Its value on 1 gives

$$
(1-\gamma)\|Y(t)\|^2\le\|\widehat X(t)\|^2.
$$

 For the upper estimate take $b=\phi(t)$, and use a **new** choice of $Q_b=FG_b$ with half-disk error $\varepsilon'\to0$ so slow that $K_{\varepsilon'}\tau/\sqrt h\to0$. This is possible by the fixed row length and gap and [(4.7.1)](#equation-rescaling-a-projection-level-without-changing-the-a-new-test-at-a-stopping). Then $Q_b(\phi(t),w)=1$. Jensen in the new Wold model yields

$$
\|\widehat X(t)\|^2
   \le\int P_t(\xi)|Q_b(\phi(\xi),w)|^2\,d\sigma
   \le\Re\int P_t(\xi)Q_b(\phi(\xi),w)\,d\sigma+2\varepsilon'.
$$

 Use [(4.7.5)](#equation-rescaling-a-projection-level-without-changing-the-the-new-measure-and-its-conditional-3) on the $\lambda_\xi$ component with $q=G_b(c,w)$, holding $b$ fixed, and average by the Poisson formula. The result for the integral on this component differs from $H(t)A_{G_b}(b)Y(t)$ by at most $2K_{\varepsilon'}\tau/\sqrt h$. At $t$ itself replace $H(t)$ by $Y(t)^*A_F(b)$ with the same error, by [(36.1.32)](normal-actions-at-the-slice-threshold.md#equation-transport-of-the-physical-measures-error-conventions-2). Now $A_{Q_b}(b)=I$. The extra Haar component costs $O(\gamma)$ by the uniform bound on $Q_b$. This proves [(4.7.2)](#equation-rescaling-a-projection-level-without-changing-the-a-new-test-at-a-stopping-2) with no estimate on $K_{\varepsilon'}$ in terms of $\varepsilon'$.

<a id="part-rescaling-a-projection-level-without-changing-an-estimate-over-all-scales-after-rescaling"></a>

#### (v) An estimate over all scales after rescaling

For every analytic disk row $r$ of pointwise norm at most one, uniformly in its finite length,

<a id="equation-rescaling-a-projection-level-without-changing-the-an-estimate-over-all-scales-after"></a>

$$
\left|\int_{\mathbb D}\ell |r|^2
             \big(\|\widehat X'\|^2-\|Y'\|^2\big)dA\right|=o(1).
\tag{4.7.6}
$$

 Indeed write $f=\|\widehat X\|^2-\|Y\|^2,\ \eta=\|f\|_\infty=o(1)$. Both have unit boundary norm almost everywhere. Consequently $f$ has zero radial boundary values almost everywhere, $\int\ell|\partial\bar\partial f|dA\le2$, and Green applied to $f^2$ gives $\int\ell|\nabla f|^2dA\le8\eta$. Green applied to $|r|^2 f$ bounds [(4.7.6)](#equation-rescaling-a-projection-level-without-changing-the-an-estimate-over-all-scales-after) by $C(\eta+\sqrt\eta)$, using $\int\ell\|r'\|^2dA\le1$. For both Green calculations use finite radii first, monotone convergence for positive energies, dominated convergence for boundary values, and Cauchy–Schwarz for the integrable mixed terms. In particular [(4.7.6)](#equation-rescaling-a-projection-level-without-changing-the-an-estimate-over-all-scales-after) tests arbitrarily moving powers. It does not assert small total variation of the two area densities.

The rescaling restores the original conditional problem even at a small level. It does not improve the size of the conditional error relative to the new norm. Neither an iteration to zero level nor strictness of the slice estimate follows.

<a id="proposition-the-cost-on-analytic-subdomains"></a>

### Proposition 4.7.2. The cost on analytic subdomains (conditional)

Assume $S_z\le1$ at fixed length and gap, and a sequence with full inverse cost $K(F)\to\infty$. These are conditional results about the **relative size** of an inverse cost. Take the near-norming regular probabilities $\sigma$ of [(39.1.1)](localization-and-domination.md#equation-a-norming-hankel-operator-and-simultaneous-cuts-a-choice-of-tests-for-any). They need not have a Haar marginal. Use [Proposition 18.6.1](selection-composition-and-retractions.md#proposition-a-local-reflection-formula-on-the-whole-disk), especially [(18.6.1)](selection-composition-and-retractions.md#equation-a-local-reflection-formula-on-the-whole-a-norming-pair)–[(18.6.7)](selection-composition-and-retractions.md#equation-a-local-reflection-formula-on-the-whole-consequences-with-a-common-lift-2), in one of the coordinates, say $z$. The same assertions hold with $z,w$ interchanged.

Here $K(F)$ is the infimum of the supremum norm of columns solving $Fu=1$ in the bidisk algebra. On the full bidisk the bounded holomorphic cost is the same for these rows, by dilation followed by division by the scalar pairing with $F$, which tends uniformly to 1. Set $\lambda=1/K(F)$, and use $Fg=\lambda,\ \|g\|_\infty\le1+o(1)$ as there.

<a id="part-the-cost-on-analytic-subdomains-the-statement"></a>

#### (i) The statement

Use the Wold model of $\mathcal H_\sigma$ in which 1 is represented by $X$. For a disk algebra map $\phi$ taking the closed disk into the open disk, put

$$
a=\phi(0),\qquad
   D_X(\phi)=\int\|X(\phi(\xi))-X(a)\|^2dm(\xi),\quad
   F_\phi(s,w)=F(\phi(s),w).
$$

 Take **any finite list** of such maps, of arbitrary cardinality, with weights $t_i\ge0$ satisfying $\sum_i t_i P_{a_i}\le C$ on the circle for some fixed $C$. Then

<a id="equation-the-cost-on-analytic-subdomains-the-statement"></a>

$$
\boxed{\quad
   \sum_i t_i D_X(\phi_i)
         \left(1-C_0\frac{K(F_{\phi_i})}{K(F)}\right)_+=o(1).
        \quad}
\tag{4.7.7}
$$

 Here $C_0=C_0(m,\delta)\ge1$, and the subscript denotes positive part. The error is uniform in this class. For an individual map fixing zero, an increase of the mean squared norm bounded away from zero forces **a fixed fraction of the cost** on the pullback. All new rows retain the parent bidisk gap. A sharp version for a relative norm on pairs is given separately. The total weighted increase in [(4.7.7)](#equation-the-cost-on-analytic-subdomains-the-statement) is at most $C$ by subordination.

<a id="part-the-cost-on-analytic-subdomains-two-physical-wandering-functions"></a>

#### (ii) Two physical wandering functions

Write $d\sigma_b=P_b(z)d\sigma$. This may have mass different from one. In the Wold space with multiplicity $E$ let $V_b$ be the physical wandering function corresponding to the constant vector $X(b)$. In the invariant kernel $\ker M_F\subset\mathcal H_\sigma^m$, use its Wold representation with multiplicity $E'$ and inclusion $B$ as in [(18.6.1)](selection-composition-and-retractions.md#equation-a-local-reflection-formula-on-the-whole-a-norming-pair). Thus $B(\eta)$ is isometric almost everywhere. Write

$$
Y(b)=\bar b\,\overline{Z(b)}\in E'
$$

 where $Z$ is as in [(18.6.2)](selection-composition-and-retractions.md#equation-a-local-reflection-formula-on-the-whole-a-norming-pair-2). This $Y$ is anti-analytic. We have changed the letter for the reflected function, and do not use the symbol $Y$ of [(18.6.1)](selection-composition-and-retractions.md#equation-a-local-reflection-formula-on-the-whole-a-norming-pair) here. Let $U_b$ be the **physical vector-valued wandering function in the kernel** corresponding to the constant $Y(b)$. Its Wold function in the ambient space is $B(\cdot)Y(b)$. In particular, for every $b,c$ in the disk,

<a id="equation-the-cost-on-analytic-subdomains-two-physical-wandering-functions"></a>

$$
\int |V_c-V_b|^2 d\sigma_c=\|X(c)-X(b)\|^2,\quad
 \int |U_c-U_b|^2 d\sigma_c=\|Y(c)-Y(b)\|^2.
\tag{4.7.8}
$$

 These are the wandering identities, without a density normalization.

For **every positive measure** $\omega$ on the open disk with $\int P_b\,d\omega(b)\le C$, we have

<a id="equation-the-cost-on-analytic-subdomains-two-physical-wandering-functions-2"></a>

$$
\int \left(\int|g V_b-U_b|^2d\sigma_b+
         \big|\,\|X(b)\|^2-\|Y(b)\|^2\,\big|\right)d\omega(b)=o(1).
\tag{4.7.9}
$$

 To verify the maximal function use here, any function with $L^2$ nontangential maximal function $f^*$ has squared integral against $\omega$ at most $C'\|f^*\|_2^2$. Indeed on an arc at $b$ of length comparable to $1-|b|$, its value at $b$ is dominated by $f^*$, and that arc has Poisson mass bounded below. Apply this also to $X,Z$ by the Hardy maximal theorem. Thus [(18.6.6)](selection-composition-and-retractions.md#equation-a-local-reflection-formula-on-the-whole-consequences-with-a-common-lift)–[(18.6.7)](selection-composition-and-retractions.md#equation-a-local-reflection-formula-on-the-whole-consequences-with-a-common-lift-2) imply the second assertion of [(4.7.9)](#equation-the-cost-on-analytic-subdomains-two-physical-wandering-functions-2), and

<a id="equation-the-cost-on-analytic-subdomains-two-physical-wandering-functions-3"></a>

$$
\int\|C^{[b]}(b)X(b)-Y(b)\|^2d\omega(b)=o(1).
\tag{4.7.10}
$$

 For the latter, conjugating [(18.6.6)](selection-composition-and-retractions.md#equation-a-local-reflection-formula-on-the-whole-consequences-with-a-common-lift) and multiplying by $\bar b$ introduces $|b|^2$ before $C^{[b]}(b)X(b)$. The extra term tends to zero in this integral by [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3) on compact subsets and the uniform squared integral of $X$ outside them.

For the physical assertion use $Q_b=F H_b$ as in [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) with the slow budget of [(18.6.6)](selection-composition-and-retractions.md#equation-a-local-reflection-formula-on-the-whole-consequences-with-a-common-lift). Write $k_b=g Q_b-\lambda H_b$, a genuine analytic kernel column. In the kernel model its multiplier is $C^{[b]}$, of norm at most $1+o(1)$, by [(18.6.3)](selection-composition-and-retractions.md#equation-a-local-reflection-formula-on-the-whole-a-norming-pair-3). The function $k_b V_b$ corresponds to $C^{[b]}(\cdot)X(b)$. The Poisson mean squared distance to its value at $b$ is at most

$$
(1+o(1))\|X(b)\|^2-\|C^{[b]}(b)X(b)\|^2.
$$

 Its integral is $o(1)$ by [(4.7.10)](#equation-the-cost-on-analytic-subdomains-two-physical-wandering-functions-3) and the second assertion of [(4.7.9)](#equation-the-cost-on-analytic-subdomains-two-physical-wandering-functions-2). Finally $\|(1-Q_b)V_b\|_{L^2(\sigma_b)}\le(2\varepsilon)^{1/2}\|X(b)\|$ by [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) and the wandering pairing, and $\lambda\sup_b\|H_b\|_\infty=o(1)$. This proves [(4.7.9)](#equation-the-cost-on-analytic-subdomains-two-physical-wandering-functions-2). Measurable choices as in [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) suffice. All estimates also hold by applying the pointwise majorants before integrating.

<a id="part-the-cost-on-analytic-subdomains-comparing-the-lifts-at-two-centers"></a>

#### (iii) Comparing the lifts at two centers

Choose one-variable inverses $H_b^\circ(w)$ of $F(b,w)$, of uniformly bounded disk algebra norm, Borel in $b$ by local perturbation. At a center $b$, with $S(b)=A_w(b)$, define the frozen lift $C_*(b)$ by

$$
B(b) C_*(b)=A_g(b)-\lambda H_b^\circ(S(b)).
$$

 Here $A_g$ is the column evaluated in the original action. This is possible since the right side has range in $\ker A_F(b)=\operatorname{ran} B(b)$, with $\|B(b)^{-1}|_{\operatorname{ran}B(b)}\|\le C_0$ as proved in [Proposition 18.6.1(iv)](selection-composition-and-retractions.md#part-a-local-reflection-formula-on-the-frozen-lift-and-a-uniform-defect-of-analyticity). Alternatively factor the second Koszul multiplier through $B$, then lift a kernel vector by wedging with the frozen inverse and use injectivity. There is an analytic left inverse to $B$ for each test, possibly of large norm. In particular

<a id="equation-the-cost-on-analytic-subdomains-comparing-the-lifts-at-two-centers"></a>

$$
\|C_* (b)-C^{[b]}(b)\|=o(1),\qquad
             \|C_* (b)\|\le1+o(1)
\tag{4.7.11}
$$

 uniformly, since $A_{Q_b}(b)=I$ and $\lambda\sup_b\|H_b\|_\infty=o(1)$.

For the family in [(4.7.7)](#equation-the-cost-on-analytic-subdomains-the-statement) we integrate with measure $\sum t_i dm(\xi)$ on the disjoint circles, always using $a=a_i,\ c=\phi_i(\xi)$. Write $\Delta X=X(c)-X(a)$, $\Delta Y=Y(c)-Y(a)$ and denote this integral by $\mathbb E$, without normalizing. The laws of $a$ and $c$ both satisfy the hypothesis on $\omega$ by the harmonic mean value property. We claim

<a id="equation-the-cost-on-analytic-subdomains-comparing-the-lifts-at-two-centers-2"></a>

$$
\mathbb E\|C_*(c)\Delta X-\Delta Y\|^2=o(1),\qquad
                  \mathbb E\|\Delta X\|^2-\mathbb E\|\Delta Y\|^2=o(1).
\tag{4.7.12}
$$

 The second follows from [(4.7.9)](#equation-the-cost-on-analytic-subdomains-two-physical-wandering-functions-2) by subtracting squared terms at the two centers and using analyticity or anti-analyticity. For the first, [(4.7.10)](#equation-the-cost-on-analytic-subdomains-two-physical-wandering-functions-3), [(4.7.11)](#equation-the-cost-on-analytic-subdomains-comparing-the-lifts-at-two-centers) suffice for the terms with argument $c$. With $a$ fixed, the analytic function $C^{[a]}(\cdot)X(a)$ has norm at most $(1+o(1))\|X(a)\|$. Its squared oscillation from the value at $a$ has integral $o(1)$ over the family, by [(4.7.10)](#equation-the-cost-on-analytic-subdomains-two-physical-wandering-functions-3) and the second assertion of [(4.7.9)](#equation-the-cost-on-analytic-subdomains-two-physical-wandering-functions-2) at $a$. Thus $C^{[a]}(c)X(a)$ is within $o(1)$ in squared mean of $Y(a)$. By the two defining identities for the lifts,

$$
\|C^{[a]}(c)-C_*(c)A_{Q_a}(c)\|=o(1)
$$

 uniformly, using the same bounded inverse on the range of $B(c)$. Finally $\mathbb E\|(I-A_{Q_a}(c))X(a)\|^2=o(1)$ by [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2), the Poisson bound at $a$ and harmonic majorization. This proves [(4.7.12)](#equation-the-cost-on-analytic-subdomains-comparing-the-lifts-at-two-centers-2).

<a id="part-the-cost-on-analytic-subdomains-the-analytic-pairing-and-the-cost"></a>

#### (iv) The analytic pairing and the cost

For a column $u_i$ in the new algebra with $F_{\phi_i}u_i=\lambda$ set

$$
C_u(\xi)=B(c)^{-1}\big[u_i(\xi,S(c))-\lambda H_c^\circ(S(c))\big],
$$

 using only the inverse on the range. Its norm is at most $C_0(\|u_i\|_\infty+O_\delta(\lambda))$. The **difference** $C_*(c)-C_u(\xi)$ is the boundary value of a bounded analytic operator of $s$, for fixed $i$. Indeed the frozen terms cancel and one can apply the individual analytic left inverse of $B(\phi_i(s))$ to

$$
A_g(\phi_i(s))-u_i(s,S(\phi_i(s))).
$$

 Analytic substitution follows by polynomial approximation and the contraction calculus. Both $\Delta X$ and $\Delta Y^*$ are boundary values of analytic functions vanishing at zero. We obtain the **exact** identity on each circle

<a id="equation-the-cost-on-analytic-subdomains-the-analytic-pairing-and-the-cost"></a>

$$
\int \Delta Y^* (C_*(c)-C_u(\xi))\Delta X\,dm(\xi)=0.
\tag{4.7.13}
$$

 In particular take the subfamily on which $C_0 K(F_{\phi_i})<K(F)$, and columns with norms $\le K(F_{\phi_i})/K(F)+o(1)$ uniformly. Equations [(4.7.12)](#equation-the-cost-on-analytic-subdomains-comparing-the-lifts-at-two-centers-2)–[(4.7.13)](#equation-the-cost-on-analytic-subdomains-the-analytic-pairing-and-the-cost) give

$$
\mathbb E\|\Delta Y\|^2\le
      \mathbb E\,\frac{C_0 K(F_{\phi_i})}{K(F)}
                             \|\Delta X\|\|\Delta Y\|+o(1).
$$

 In fact $\mathbb E|\|\Delta X\|-\|\Delta Y\||^2=o(1)$ by the contraction up to $o(1)$ in [(4.7.11)](#equation-the-cost-on-analytic-subdomains-comparing-the-lifts-at-two-centers), the first assertion of [(4.7.12)](#equation-the-cost-on-analytic-subdomains-comparing-the-lifts-at-two-centers-2) and the equality of the two squared integrals up to $o(1)$. Explicitly, replacing $\Delta Y$ by $C_*(c)\Delta X$ reduces this to $(r-s)^2\le|r^2-s^2|$ for nonnegative $r,s$, and the negative part of $r^2-s^2$ has integral $o(1)$. Cauchy–Schwarz proves [(4.7.7)](#equation-the-cost-on-analytic-subdomains-the-statement).

**A restriction on the proof.** The fact that the two physical columns in [(4.7.9)](#equation-the-cost-on-analytic-subdomains-two-physical-wandering-functions-2) agree in squared mean cannot be used to remove $C_0$ by freezing $z$ in $F$ under their physical pairing. The inclusion is $B(z)$, varying with the original variable. A wandering vector of the kernel need not be wandering in the ambient column space. Equation [(4.7.13)](#equation-the-cost-on-analytic-subdomains-the-analytic-pairing-and-the-cost) uses the inverse on the actual range at $c$, and its norm enters [(4.7.7)](#equation-the-cost-on-analytic-subdomains-the-statement).

<a id="proposition-the-sharp-relative-cost-for-pairs-on-pullbacks"></a>

### Proposition 4.7.3. The sharp relative cost for pairs on pullbacks (conditional)

Continue the question in [Proposition 4.7.2](#proposition-the-cost-on-analytic-subdomains). Suppose $m=2$, $\delta\le|F|\le1$ on the closed bidisk, $S_z\le1$ and $K(F)\to\infty$ along the tests. We use a **different norming measure** and the relative cost

<a id="equation-the-sharp-relative-cost-for-pairs-on"></a>

$$
K_*(F)=\inf_{Fu=1}\ \sup_{\overline{\mathbb D}^2}\frac{|u|}{|F|},
 \qquad K(F)\le K_*(F)\le\delta^{-1} K(F).
\tag{4.7.14}
$$

 Columns are in the algebra. The same infimum holds using bounded analytic columns on the open bidisk, by dilating, then dividing by the scalar pairing and using uniform continuity of $F$ and the gap. The supremum in the definition uses the full bidisk. In what follows the error constants may depend on $\delta$.

There are regular positive polynomial probabilities $\sigma$, with $X$ representing 1 in the Wold model and $\|M_F^*1\|\to0$, such that **for every family in [(4.7.7)](#equation-the-cost-on-analytic-subdomains-the-statement)**,

<a id="equation-the-sharp-relative-cost-for-pairs-on-2"></a>

$$
\boxed{\quad \sum_i t_i D_X(\phi_i)
            \left(1-\frac{K_*(F_{\phi_i})}{K_*(F)}\right)=o(1).\quad}
\tag{4.7.15}
$$

 All summands are nonnegative. The same $\sigma$ works separately in each coordinate. The loss of $C_0$ in [(4.7.7)](#equation-the-cost-on-analytic-subdomains-the-statement) is avoided by using a scalar analytic parameter for the whole kernel and the corresponding norm. This does not imply a sharp ratio for the ordinary unweighted cost.

<a id="part-the-sharp-relative-cost-for-pairs-the-scalar-phase-and-its-measure"></a>

#### (i) The scalar phase and its measure

Write $J F=(-F_2,F_1)^{\mathsf T}$ and let $\lambda=1/K_*(F)$. Take $F g=\lambda$ with $\sup |g|/|F|\le1+o(1)$. Define the continuous scalar

$$
h=(J F)^*g/|F|^2,\qquad
           g=h J F+\lambda F^*/|F|^2.
$$

 Thus $|h|\le1+o(1)$, and there is an analytic row $V=h F+O_\delta(\lambda)$, obtained by rotating $g$ back. The boundary distance of $h$ to the algebra tends to one. To prove this take an algebra $d$ with $\|h-d\|_{\mathbb T^2}\le2$. On every disk in the bidisk with distinguished boundary in $\mathbb T^2$, the restriction of $h$ differs by at most $C_\delta\lambda$ from an analytic algebra function by multiplying the restriction of $V$ by a disk inverse of the restricted $F$. Here we use disk algebra maps, in particular pairs of disk automorphisms through each interior point. The maximum principle therefore gives

$$
\|h-d\|_{\overline{\mathbb D}^2}
                     \le\|h-d\|_{\mathbb T^2}+2C_\delta\lambda .
$$

 Use [(4.7.14)](#equation-the-sharp-relative-cost-for-pairs-on) with $g-d J F$ to conclude. The disk argument also appears in [(33.2.6)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises).

Choose a complex norm-one measure annihilating the algebra with integral against $h$ equal to its boundary distance. Convolve with a product Fejér approximate identity, sufficiently fine for this individual $h$, to obtain a polynomial density $l$ annihilating the algebra with $\int |l|dm_2\le1,\ \int h l\,dm_2=1+o(1)$. Majorize $|l|$ by a strictly positive trigonometric polynomial of integral $1+o(1)$, by uniform approximation with an added positive constant. Normalizing that polynomial gives $\sigma$. Then $l\,dm_2=\bar y\,d\sigma$ for a scalar $y$ with $|y|\le1+o(1)$ and

<a id="equation-the-sharp-relative-cost-for-pairs-on-the-scalar-phase-and-its-measure"></a>

$$
y\perp\mathcal H_\sigma,\qquad
    \|h-y\|_{L^2(\sigma)}+
         \|1-|h|^2\|_{L^2(\sigma)}=o(1),\qquad \|M_F^*1\|=o(1).
\tag{4.7.16}
$$

 Use near equality in Cauchy–Schwarz, then $\bar y V= F+o_{L^2}(1)$ and annihilation for the last claim. Thus [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3) applies.

<a id="part-the-sharp-relative-cost-for-pairs-a-pair-of-vectors-with-opposite-orientations"></a>

#### (ii) A pair of vectors with opposite orientations

Denote by $Y$ the strictly negative Wold part of $y$, extended anti-analytically into the disk. More explicitly the closure of $\bigcup_{k\ge0} z^{-k}\mathcal H_\sigma$ is unitarily $L^2(dm;\mathcal W)$ by the extended Wold correspondence. Project $y$ onto this subspace and take its Wold function, which has only strictly negative indices by [(4.7.16)](#equation-the-sharp-relative-cost-for-pairs-on-the-scalar-phase-and-its-measure). The physical representative of this boundary function differs from $h$ in $L^2(\sigma)$ by $o(1)$. Indeed $h(\zeta,w)$ is uniformly within $C_\delta\lambda$ of a function analytic in $w$, using the inverse for $F(\zeta,\cdot)$. This can be done measurably by finitely many local choices of disk inverses. The resulting bounded function is in the indicated closure by the equivalence with product $L^2$ for this individual test and the absence of negative $w$-indices. Orthogonal projection and [(4.7.16)](#equation-the-sharp-relative-cost-for-pairs-on-the-scalar-phase-and-its-measure) prove the assertion. Below denote this physical representative of $Y$ by $y_-$.

Write $S(b)=A_w(b)$. For each $b$ take a bounded frozen disk inverse $R_b(w)$ of $F(b,w)$ and set

$$
r_b(w)=V(b,w)R_b(w),\qquad T_b=r_b(S(b)).
$$

 Then $\|r_b-h(b,\cdot)\|_\infty\le C_\delta\lambda$, and $\|T_b\|\le1+o(1)$. For any positive measure $\omega$ on the disk satisfying $\int P_b\,d\omega(b)\le C$ on the circle, we have uniformly

<a id="equation-the-sharp-relative-cost-for-pairs-on-a-pair-of-vectors-with-opposite"></a>

$$
\int\big(\|T_b X(b)-Y(b)\|^2+
          \|T_b^* Y(b)-X(b)\|^2\big)d\omega(b)=o(1).
\tag{4.7.17}
$$

 Use [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) with $Q_b=F H_b$ and $\lambda\sup_b\|H_b\|_\infty=o(1)$. Put $p_b=V H_b$. Then

$$
\|p_b-h Q_b\|_\infty=o(1),\quad
      \|p_b\|_\infty\le1+o(1),\quad
      \|A_{p_b}(b)-T_b\|=o(1).
$$

 To see the last assertion, first freeze the first variable, where $Q_b(b,\cdot)=1$, then use disk contractivity.

For a unit wandering vector $v$, the scalar pairing of $Y(b)-A_{p_b}(b)X(b)$ with $v$ is the integral of $\bar v(y_- -p_b)$ against $\sigma_b=P_b\sigma$. The pairing of $A_{p_b}(b)^*Y(b)-X(b)$ with $v$ is the analogous integral of $\bar v(\overline{p_b}y_- -1)$. Indeed $A_{p_b}^*Y$ is anti-analytic on the boundary. The physical fiber pairing extends to the bilateral space by shifting and taking limits. In both expressions replace $y_-$ by $h$, and $p_b$ by $h Q_b$. For the second use [(4.7.16)](#equation-the-sharp-relative-cost-for-pairs-on-the-scalar-phase-and-its-measure) to replace $|h|^2$ by 1. The integrated squared errors are $o(1)$, independently of $v$, by the Poisson bound on $\omega$, the uniform norm bounds and $\int|v|^2d\sigma_b=1$. The remaining terms use

$$
\int |1-Q_b|^2|v|^2d\sigma_b\le 2\varepsilon
$$

 from [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2), paired against $h$ or 1. Their integrated squares are $O_C(\varepsilon)$. These are pointwise norm bounds before integrating, so the supremum over unit $v$ is allowed. This proves [(4.7.17)](#equation-the-sharp-relative-cost-for-pairs-on-a-pair-of-vectors-with-opposite). In particular,

<a id="equation-the-sharp-relative-cost-for-pairs-on-a-pair-of-vectors-with-opposite-2"></a>

$$
\int\big|\|X(b)\|^2-\|Y(b)\|^2\big|d\omega(b)=o(1)
\tag{4.7.18}
$$

 by the two near contractions and the uniform integrated squared norms.

<a id="part-the-sharp-relative-cost-for-pairs-transport-and-an-actual-annihilator"></a>

#### (iii) Transport and an actual annihilator

Use the notation of [(4.7.12)](#equation-the-cost-on-analytic-subdomains-comparing-the-lifts-at-two-centers-2) with this $Y$. The same argument gives

<a id="equation-the-sharp-relative-cost-for-pairs-on-transport-and-an-actual-annihilator"></a>

$$
\mathbb E\|T_c\Delta X-\Delta Y\|^2=o(1),\qquad
          \mathbb E\|\Delta X\|^2-\mathbb E\|\Delta Y\|^2=o(1).
\tag{4.7.19}
$$

 For clarity, at $a$ the analytic multiplier $A_{p_a}$ has $A_{p_a}(a)X(a)$ close to $Y(a)$ in the integrated squared norm by [(4.7.17)](#equation-the-sharp-relative-cost-for-pairs-on-a-pair-of-vectors-with-opposite). Its bound $1+o(1)$ and [(4.7.18)](#equation-the-sharp-relative-cost-for-pairs-on-a-pair-of-vectors-with-opposite-2) give the same estimate at $c$ with input fixed at $X(a)$, by the mean value property. Also

$$
\|A_{p_a}(c)-T_c A_{Q_a}(c)\|=o(1)
$$

 by freezing $p_a$ at $c$ and using $r_c$. The integrated squared norm of $(I-A_{Q_a}(c))X(a)$ is $o(1)$ by [(36.1.2)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) at $a$. Subtract from [(4.7.17)](#equation-the-sharp-relative-cost-for-pairs-on-a-pair-of-vectors-with-opposite) at $c$, and use [(4.7.18)](#equation-the-sharp-relative-cost-for-pairs-on-a-pair-of-vectors-with-opposite-2) at both centers for the second assertion.

Let $\mathcal V,\mathcal U$ denote the physical wandering functions with constant Wold vectors $\Delta X,\Delta Y$, respectively, depending on $i,\xi$. Define a complex measure $\nu_i$ on the new torus by

$$
\int f\,d\nu_i=
           \int_{\mathbb T}\int_{\mathbb T^2}
               \overline{\mathcal U}\,f(\xi,w)\,\mathcal V\,
                                      d\sigma_c\,dm(\xi).
$$

 It annihilates the algebra **exactly**. For analytic $f$ the inner integral is $\Delta Y^* f(\xi,S(c))\Delta X$, the boundary value of an analytic scalar vanishing at zero. Both vectors are now in the **same wandering space**. In particular

<a id="equation-the-sharp-relative-cost-for-pairs-on-transport-and-an-actual-annihilator-2"></a>

$$
\|\nu_i\|_{\rm TV}\le\sqrt{D_X(\phi_i)D_Y(\phi_i)},\qquad
 \sum_i t_i\Re\int h(\phi_i(\xi),w)\,d\nu_i
                         =\sum_i t_i D_X(\phi_i)+o(1).
\tag{4.7.20}
$$

 For the equality replace $h(c,\cdot)$ by $r_c$ and use [(4.7.19)](#equation-the-sharp-relative-cost-for-pairs-on-transport-and-an-actual-annihilator). This use of $r_c$ needs no analytic dependence on $c$. Also $\sum t_i\|\nu_i\|_{\rm TV}\le\sum t_i D_X(\phi_i)+o(1)$. All estimates apply uniformly to subfamilies. The equality in [(4.7.20)](#equation-the-sharp-relative-cost-for-pairs-on-transport-and-an-actual-annihilator-2) can equivalently be seen from the summed squared error in $\mathcal U-h(c,w)\mathcal V$, which is $o(1)$ by expansion using [(4.7.19)](#equation-the-sharp-relative-cost-for-pairs-on-transport-and-an-actual-annihilator) and the near contraction bound for $h$.

Finally take $F_{\phi_i} u_i=\lambda$ with $\sup |u_i|/|F_{\phi_i}|\le K_*(F_{\phi_i})/K_*(F)+o(1)$. The difference $g\circ\phi_i-u_i$, with $w$ unchanged, is an algebra multiple of $J F_{\phi_i}$, by any individual algebra inverse. Consequently $h\circ\phi_i$ differs by an algebra function from $(J F_{\phi_i})^*u_i/|F_{\phi_i}|^2$. The latter has supremum norm at most the stated cost ratio plus $o(1)$. Apply [(4.7.20)](#equation-the-sharp-relative-cost-for-pairs-on-transport-and-an-actual-annihilator-2) and

$$
\sum_i t_i\left|\sqrt{D_X(\phi_i)D_Y(\phi_i)}-D_X(\phi_i)\right|=o(1).
$$

 For this last estimate use [(4.7.19)](#equation-the-sharp-relative-cost-for-pairs-on-transport-and-an-actual-annihilator) on the two subfamilies where $D_X\ge D_Y$ and $D_X<D_Y$, and $|\sqrt{rs}-r|\le|s-r|$ for nonnegative $r,s$. This proves [(4.7.15)](#equation-the-sharp-relative-cost-for-pairs-on-2).

The result compares different restrictions of one norming sequence. No estimate on the absolute size of $K_*(F)$ follows from this comparison alone.

<a id="proposition-annular-inverse-costs-and-slow-variation"></a>

### Proposition 4.7.4. Annular inverse costs and slow variation (conditional)

Use the hypotheses and norming measures of [Proposition 4.7.2](#proposition-the-cost-on-analytic-subdomains) for the ordinary cost, or [Proposition 4.7.3](#proposition-the-sharp-relative-cost-for-pairs-on-pullbacks) for $K_*$. All conclusions about failing sequences assume $S_z\le1$ at their fixed gap and row length. Write $K_\bullet$ for the chosen cost and $C_\bullet$ for $C_0$ in [(4.7.7)](#equation-the-cost-on-analytic-subdomains-the-statement), or **one** for [(4.7.15)](#equation-the-sharp-relative-cost-for-pairs-on-2). Use bounded holomorphic solutions on open domains, and take the supremum of the given norm there. Use $\|u\|/|F|$ pointwise in the relative case.

<a id="part-annular-inverse-costs-and-slow-variation-where-a-large-cost-must-recur"></a>

#### (i) Where a large cost must recur

Let $0\le r<R\le1$, and let $K_\bullet(F;r,R)$ be the cost on $\{r<|z|<R,\ |w|<1\}$. At $r=0$ the puncture is removable. Put

$$
M(t)=\int\|X(t\eta)\|^2dm(\eta),\qquad M(1)=1 .
$$

 Then for every sequence in [(4.7.7)](#equation-the-cost-on-analytic-subdomains-the-statement) or [(4.7.15)](#equation-the-sharp-relative-cost-for-pairs-on-2),

<a id="equation-annular-inverse-costs-and-slow-variation-where-a-large-cost-must-recur"></a>

$$
\boxed{\ \sup_{r<R}
   (M(R)-M(r))\left(1-C_\bullet
          \frac{K_\bullet(F;r,R)}{K_\bullet(F)}\right)_+=o(1).\ }
\tag{4.7.21}
$$

 This also holds in the other coordinate with its own Wold function. The assertion is uniform over radii, including arbitrarily thin annuli.

First, by [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3) with $T=M_z^*$,

<a id="equation-annular-inverse-costs-and-slow-variation-where-a-large-cost-must-recur-2"></a>

$$
M(t)=\sum_{k\ge0}t^{2k}\|X_k\|^2,\qquad
 \sup_{0<t<1}(M(\sqrt t)-M(t))=o(1).
\tag{4.7.22}
$$

 Indeed for $d=-\log t$ sum the weights $e^{-kd}(1-e^{-kd})$ on dyadic octaves. The sum over octaves of their maxima is bounded, using $k d$ for small arguments and exponential decay for large ones. The same estimate holds comparing $t$ and $t^A$ for any fixed positive $A$, by iteration and monotonicity.

For $0<r<R$ let $L=\log(R/r)$, $t=\sqrt{rR}$, and use

$$
\psi(s)=t\exp\left(\frac{iL}{\pi}
                     \log\frac{1+s}{1-s}\right).
$$

 The logarithm is on the right half-plane. The modulus lies strictly between $r,R$, and tends radially to $r$ on one semicircle and $R$ on the other. For $0<q<1$ use $\phi_\eta(s)=\eta\psi(qs)$ with $\eta$ on the circle. The costs of all pullbacks are bounded above by $K_\bullet(F;r,R)$, by composition and equality of the open and algebra costs on the full disk product. Average over $\eta$. The distribution of the centers $t\eta$ has Poisson average 1. To use the finite-family assertion, take uniform roots of unity sufficiently numerous that the Poisson average is $\le2$ on the circle and the integral of $D_X$ is approximated to arbitrary precision. This is possible by continuity for each fixed test and $q,t$. No uniform quadrature size is needed. By rotation the average of $D_X$ is

<a id="equation-annular-inverse-costs-and-slow-variation-where-a-large-cost-must-recur-3"></a>

$$
\int M(|\psi(q\xi)|)\,dm(\xi)-M(t).
\tag{4.7.23}
$$

 The uniform estimate [(4.7.7)](#equation-the-cost-on-analytic-subdomains-the-statement) or [(4.7.15)](#equation-the-sharp-relative-cost-for-pairs-on-2) survives the finite-family limit since the same nonnegative lower bound for the cost deficit is used for every $\eta$. Let $q\uparrow1$ **for this test**, by bounded convergence and continuity of $M$ on $[0,1]$. The last expression tends to $(M(R)+M(r))/2-M(t)$. Since $r\le t\le\sqrt r$, [(4.7.22)](#equation-annular-inverse-costs-and-slow-variation-where-a-large-cost-must-recur-2) proves [(4.7.21)](#equation-annular-inverse-costs-and-slow-variation-where-a-large-cost-must-recur). At $r=0$ use $\phi(s)=q R s$ and pass to the limit.

In particular fix an integer $J$ and divide the increase of $M$ into $J$ equal parts by concentric annuli. Since $M(0)=o(1)$, every one of these disjoint open annuli has cost at least $(1-o(1))K_\bullet(F)/C_\bullet$. By a slow diagonal choice $J$ can even tend to infinity. No bound with a preassigned rate for $J$ is claimed.

<a id="part-annular-inverse-costs-and-slow-variation-the-worst-relative-cost-for-a-finite-depth"></a>

#### (ii) The worst relative cost for a finite depth

For pairs define $r_T=1-e^{-T}$ and

<a id="equation-annular-inverse-costs-and-slow-variation-the-worst-relative-cost-for-a"></a>

$$
\mathcal C(T,U)=\sup_F K_*\big(F(r_T z,r_U w)\big),
     \qquad r_\infty=1,
\tag{4.7.24}
$$

 where $F$ ranges over parent algebra pairs with the same bounds $\delta\le|F|\le1$ throughout the closed bidisk. For finite $T$ this is finite uniformly in $U$. For instance the dilated row has first derivative $O(e^T)$ in $z$ by the Cauchy estimate. The local partition proof of [(24.1.6)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale), using the unweighted Cauchy kernel without the power, gives a finite bound $C_\delta(1+e^T)$. The integral of $1/|z-\xi|$ over the disk is bounded uniformly in $z$, and the final individual dilation and correction step is unchanged. The same applies with the variables exchanged. The definition is monotone in both arguments by further dilation of the parent.

If $S_z\le1$ and pairs at this gap fail to have a uniform bound, then

<a id="equation-annular-inverse-costs-and-slow-variation-the-worst-relative-cost-for-a-2"></a>

$$
\boxed{\quad
 \frac{\mathcal C(bT,\infty)}{\mathcal C(T,\infty)}\longrightarrow1
             \quad(T\to\infty),\qquad
 \frac{\mathcal C(bT,dU)}{\mathcal C(T,U)}\longrightarrow1
             \quad(\min(T,U)\to\infty)
            \quad (b,d>0\text{ fixed}).\quad}
\tag{4.7.25}
$$

 This slow variation is stronger than a separate subpower upper bound. The assertion also holds trivially in the bounded case by monotonicity and cofinality. The function could still diverge while satisfying [(4.7.25)](#equation-annular-inverse-costs-and-slow-variation-the-worst-relative-cost-for-a-2).

<a id="part-annular-inverse-costs-and-slow-variation-proof"></a>

#### (iii) Proof

It suffices first to treat a fixed $0<b<1$ and arbitrary varying $U$ (including infinity) with $\mathcal C(T,U)\to\infty$. Choose $G(z,w)=F(r_T z,r_U w)$ within a factor $1-o(1)$ of that supremum, and use [(4.7.15)](#equation-the-sharp-relative-cost-for-pairs-on-2) for $G$. Take $N=\lceil 2e^T\rceil$. Then

<a id="equation-annular-inverse-costs-and-slow-variation-proof"></a>

$$
M(e^{-1})=o(1),\qquad M(e^{-1/N})=1-o(1).
\tag{4.7.26}
$$

 The first follows by [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3). For the second, [(24.1.6)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale) gives $G A=z^N$ with uniformly bounded $\|A\|$ by the Cauchy derivative bound. Hence $\sum_{k\ge N}\|X_k\|^2=\|M_z^{*N}1\|^2=o(1)$ by [(4.7.16)](#equation-the-sharp-relative-cost-for-pairs-on-the-scalar-phase-and-its-measure). For $k<N$ the weighted loss $1-e^{-2k/N}$ sums to $o(1)$ against the squared coefficients by the octave bound [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3) and a geometric sum.

Choose a fixed integer $J>1/b$. Divide the range of $u=-\log r$ from 1 to $1/N$ into $J$ parts with common ratio $N^{-1/J}$. By [(4.7.26)](#equation-annular-inverse-costs-and-slow-variation-proof) there is a consecutive pair of endpoints $u_1>u_2$ with

$$
M(e^{-u_2})-M(e^{-u_1})\ge(1-o(1))/J.
$$

 Use the above strip map with $r=e^{-u_1}, R=e^{-u_2}$ and now keep

$$
q=1-2e^{-bT}.
$$

 On a fixed arc in the lower semicircle where $\Im\xi\le-1/2$, the argument of $(1+q\xi)/(1-q\xi)$ is at most $-\pi/2+C(1-q)$ for all large $T$. This follows from the real and imaginary numerators $1-q^2,2q\Im\xi$. Therefore on this arc

$$
|\psi(q\xi)|\ge
            \exp(-u_2-C'(1-q)u_1)\ge e^{-2u_2}
$$

 eventually, since $u_1/u_2=N^{1/J}$ and $1/J<b$. Everywhere the modulus is at least $r$. By [(4.7.22)](#equation-annular-inverse-costs-and-slow-variation-where-a-large-cost-must-recur-2) and [(4.7.23)](#equation-annular-inverse-costs-and-slow-variation-where-a-large-cost-must-recur-3) the rotation average of $D_X(\phi_\eta)$ is bounded below by a fixed positive constant depending only on $J$.

Each pullback now has cost at most $\mathcal C(bT,U)$. Indeed the parent can be taken to be

$$
(z,w)\longmapsto F\big(r_T\eta\psi((q/r_{bT})z),w\big),
$$

 an algebra row with the original gap because $0<q/r_{bT}<1$. Thus [(4.7.15)](#equation-the-sharp-relative-cost-for-pairs-on-2), with the same quadrature argument as above, implies $\mathcal C(bT,U)/\mathcal C(T,U)\to1$. When using this lower bound on the deficit take the positive part of $1-\mathcal C(bT,U)/K_*(G)$.

Under failure the supremum tends to infinity when both depths tend to infinity, by approximation of any fixed algebra row and compact convergence of bounded solutions. Apply the result successively to the two coordinates. Larger fixed factors follow by reversing the comparison. This proves [(4.7.25)](#equation-annular-inverse-costs-and-slow-variation-the-worst-relative-cost-for-a-2). For only the ordinary norm and general row lengths, the corresponding argument from [(4.7.7)](#equation-the-cost-on-analytic-subdomains-the-statement) has a fixed loss $C_0$; it does not establish [(4.7.25)](#equation-annular-inverse-costs-and-slow-variation-the-worst-relative-cost-for-a-2) for that norm.

<a id="part-annular-inverse-costs-and-slow-variation-logical-scope"></a>

#### (iv) Logical scope

The variation in [(4.7.25)](#equation-annular-inverse-costs-and-slow-variation-the-worst-relative-cost-for-a-2) is in the depth $T=\log(1/(1-r_T))$, not in the radius itself. For example an abstract increasing function $1+\log(1+T)$ obeys the one-parameter ratio limit and is unbounded. The proof does not give a uniform logarithmic integral of the deviations of the ratios from one. The non-strict endpoint and its strictness under failure remain separate open steps.

<a id="proposition-same-parent-exclusion-for-analytic-poisson-models"></a>

### Proposition 4.7.5. Same-parent exclusion for analytic Poisson models (conditional)

The large matching blocks of [Proposition 39.4.3(vi)](localization-and-domination.md#part-relaxed-moments-after-finite-rank-removal-sharp-tests-on-actual-laws) by themselves are possible. Here we exclude saturation [(39.4.25)](localization-and-domination.md#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value) for **any parent with the gap** if the positive-order analytic moments of the law are close to those of the explicit models. This also applies after the specified smoothing and curve transfer with sufficiently small smoothing errors. We use product Haar division and the unweighted analytic decomposition theorem. No uniform division theorem for arbitrary weights is assumed.

<a id="part-same-parent-exclusion-for-analytic-poisson-what-saturation-forces-on-the-same-parent"></a>

#### (i) What saturation forces on the same parent

Use $A=A(\mathbb D^2)$, normalized product Haar measure $m_2$, and all $F\in A^{1\times m}$ with $0<\delta\le |F|\le1$ on the whole closed bidisk. Fix $m,\delta$ and $0<r<1$, in particular $r=1/2$. For a finite measure $\nu$ set

$$
d_z(\nu,\mu)=\sup_{v\in zA,\ \|v\|_\infty\le1}
                         \left|\int v\,d(\nu-\mu)\right|.
$$

 This uses just one ideal. Assume $s=S_z(m,\delta)\ge1$, $a=1/s$ and write $E=E(s,r)$ as in [Proposition 39.4.3(i)](localization-and-domination.md#part-relaxed-moments-after-finite-rank-removal-a-larger-class-with-exactly-the-same-answer). Consider a sequence of torus probabilities $\nu$ with

$$
\left|\int v\,d\nu\right|\le r\|v\|_{2,\nu}\quad(v\in zA),
 \qquad
 \liminf\|1-FJ\|_{2,\nu}\ge E
       \quad\text{whenever } h\|J\|_\infty\to0,\qquad h\downarrow0 .
$$

 Then

<a id="equation-same-parent-exclusion-for-analytic-poisson-models-what-saturation-forces-on-the-same"></a>

$$
\boxed{\quad
 \sup_{J\in A^m,\ \|J\|_\infty\le1}
       \left|\int zFJ\,d\nu\right|\to0,\qquad
 d_z(\nu,0)\ge
 \begin{cases}
 r^2-o(1),&r<a,\\
 a-o(1),&r\ge a .
 \end{cases}
 \quad}
\tag{4.7.27}
$$

 The first bound also applies to $FJv,\ v\in zA$ contractive by division by $z$. The column and scalar must test the very same row.

Here is a verification from the slice construction. For $r<a$ let $s'\downarrow s$ slowly and $W=(1-FG)/s'\in zA$ contractive with a common finite column budget at each slack. Set

$$
a'=1/s',\quad A_0=\sqrt{(1-r^2)/(1-a'^2)},\quad
 d=a'-r/A_0,\quad U=\frac{1}{A_0(1-dW)},\quad V=WU,\quad
 e=(1-da')A_0 .
$$

 Thus $d\in(0,1),\ U=1/A_0+dV,\ e\to E,\ V\in zA,\ |V|\le|U|\le1/r$, and $eU=1-FJ_0$ by the removable quotient in [(39.4.28)](localization-and-domination.md#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-4). Choose the slack slowly enough that $h\|J_0\|_\infty\to0$. This is the fixed $D=1,k=0$ case. For moving powers and restrictions satisfying [(39.4.26)](localization-and-domination.md#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value-2) the same proof works with the constrained choices of [(39.4.23)](localization-and-domination.md#equation-relaxed-moments-after-finite-rank-removal-uniform-costs-for-the-constrained-lift-2), uniformly in the restrictions. No convergence of the choices themselves is required.

The quadratic expansion

$$
1-\|U\|_2^2=2d A_0^{-1}(r-\Re\int V\,d\nu)+d^2(1-\|V\|_2^2)
$$

 and $\Re\int V\le r\|V\|_2,\ |V|\le |U|$ imply $\|U\|_2\le1$. Saturation gives $\|U\|_2\to1$, hence $\|V\|_2\to1$. For any bounded sequence of algebra columns $J$, perturb $J_0$ by fixed scalar multiples of $J$. The limiting first variation gives

$$
\int FJ\,\bar U\,d\nu=o(1).
$$

 The analogous variation by $J_0 U$ is allowed since $U$ and $FJ_0$ are bounded and $h\|J_0\|_\infty\to0$. It gives $\int(1-eU)|U|^2d\nu=o(1)$, including at $s=1$. In each variation use both real and imaginary multiples of arbitrarily small fixed modulus, with a uniform bound on the quadratic term.

At $s>1$ the expansion gives $\int V\to r$. At $s=1$ the coefficient $2d/A_0$ degenerates. Instead $R=eU$ has supremum at most $1+o(1)$, hence $\int |1-R|^2|R|^2d\nu=o(1)$ by the second variation identity above and expansion. Therefore $\int R=\int |R|^2+o(1)\to r^2$. As $U-V=o(1)$ uniformly this again gives $\int V\to r$. For $g=P_{\overline{zA}}1$ in the current second norm, we obtain $V=g/r+o_{L^2}(1)$ by $\|g\|\le r$ and $\int V=\langle V,g\rangle$. Consequently

$$
o(1)=\int zFJ\,\bar U\,d\nu
   =(A_0^{-1}+d/r)\int zFJ\,d\nu+o(1).
$$

 The coefficient equals $a'/r$. The second claim of [(4.7.27)](#equation-same-parent-exclusion-for-analytic-poisson-models-what-saturation-forces-on-the-same) follows by testing with $rV$. These conclusions need neither a comparison between different Hilbert norms nor a limit of the optimal columns on different laws.

For $r\ge a,\ E=1$, vary the trivial residual by $FJ$ for bounded columns. This gives the first claim even without $z$. To see the second, for each fixed $s'>s$ take the bounded slice column giving $W$ above. Then $\int W\to1/s'$. Let $s'\downarrow s$. This proves [(4.7.27)](#equation-same-parent-exclusion-for-analytic-poisson-models-what-saturation-forces-on-the-same).

<a id="part-same-parent-exclusion-for-analytic-poisson-a-bounded-truncation-for-the-unweighted-problem"></a>

#### (ii) A bounded truncation for the unweighted problem

For any $f\in H^4(\mathbb T^2)$ and $L\ge1$ there is $J\in H^\infty(\mathbb D^2)^m$ with

<a id="equation-same-parent-exclusion-for-analytic-poisson-models-a-bounded-truncation-for-the-unweighted"></a>

$$
\|J\|_\infty\le C L,\qquad
     \|f-FJ\|_{2,m_2}\le C\|f\|_{4,m_2}^2/L .
\tag{4.7.28}
$$

 All constants in this section depend only on $m,\delta$.

Apply the boundary formula in [Lemma 13.4.2(ii)](conditional-clusters-and-ambient-bounds.md#part-polynomial-cost-for-a-list-of-inputs-and-checks) from [Lemma 22.1.3](fourier-projections-and-rectangles.md#lemma-two-one-variable-inverses). It gives $FY=f,\ \|Y\|_4\le C\|f\|_4$. Indeed the formula is linear in $f$ with fixed bounded fields and a one-variable Riesz projection bounded on $L^4$, so it extends from analytic polynomials by density. This avoids the projection identity discussed in [§22.1(xviii)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-two-projections-that-fail-to-commute). Use the unweighted $K$-closedness of $(H^2,H^\infty)$ inside $(L^2,L^\infty)$ on the **two-dimensional** torus, as stated and verified in Kislyakov and Zlotnikov, introduction (i) and §2.1.2 [[25]](../references.md#ref-kislyakov-zlotnikov). For each component, the part of $Y_i$ above modulus $L$ has second norm at most $\|Y_i\|_4^2/L$ and the remaining part is bounded by $L$. The theorem replaces this split by an analytic split with each bound enlarged by a fixed factor. Take the bounded parts as $J$, using $\|F\|_\infty\le1$ and the fixed length. This proves [(4.7.28)](#equation-same-parent-exclusion-for-analytic-poisson-models-a-bounded-truncation-for-the-unweighted). For $f\in A$ one can use $J\in A^m$ with arbitrarily small added second-norm error by radial dilation of $J$ at fixed data, preserving its uniform bound. This passage only concerns Haar norms and, subsequently, fixed bounded densities.

<a id="part-same-parent-exclusion-for-analytic-poisson-the-analytic-poisson-models-admit-bounded-approximation"></a>

#### (iii) The analytic Poisson models admit bounded approximation

Let $\Theta\in A$ be inner, with $\Theta(0,0)=0$. Its image of $m_2$ is Haar by the moments of its positive powers. For $0\le b<1$ let

$$
d\mu_b=P_b(\Theta)dm_2,\qquad
     P_b(t)=\frac{1-b^2}{|1-bt|^2}.
$$

 For every $\epsilon>0$ there is $C_\epsilon=C(m,\delta,\epsilon)$ such that for every $F,\Theta,b$ there is a **single** $J\in A^m$ with

<a id="equation-same-parent-exclusion-for-analytic-poisson-models-the-analytic-poisson-models-admit-bounded"></a>

$$
\|J\|_\infty\le C_\epsilon,\qquad
        \|1-FJ\|_{2,m_2}+\|1-FJ\|_{2,\mu_b}\le\epsilon .
\tag{4.7.29}
$$

 Rotation of $\Theta$ is allowed. No dependence on degree or concentration is involved.

First take $J_0$ by [(4.7.28)](#equation-same-parent-exclusion-for-analytic-poisson-models-a-bounded-truncation-for-the-unweighted) for $f=1$, so the Haar error is at most $\epsilon/8$ and $\|1-FJ_0\|_\infty\le M_\epsilon$. For $u=1-b,\ T\ge1$, put $v=\min(1,Tu)$ and

$$
f=\frac{v}{1-(1-v)\Theta}.
$$

 Then $\|f\|_\infty\le1,\ \|f\|_4^4\le\|f\|_2^2=v/(2-v)\le Tu$. If $v=1$ then $f=1$. Otherwise

$$
\|1-f\|_{2,\mu_b}^2\le 2\int(1-\Re f)d\mu_b
          =2\left(1-\frac{v}{v+(1-v)u}\right)\le 2/T .
$$

 Take $T$ so large that $M_\epsilon\sqrt{2/T}\le\epsilon/4$. Apply [(4.7.28)](#equation-same-parent-exclusion-for-analytic-poisson-models-a-bounded-truncation-for-the-unweighted) to $f$, getting $J_1$ with both Haar and $\mu_b$ errors for $f$ at most $\epsilon/8$ by taking $L\ge C\sqrt T/\epsilon$. Here $P_b\le2/u$ and dilation errors can be made arbitrarily small for the current $u>0$. Then $J=(1-f)J_0+J_1$ works by

$$
1-FJ=(1-f)(1-FJ_0)+(f-FJ_1).
$$

 In particular one can take $C_\epsilon\le C\epsilon^{-3}$ for $0<\epsilon<1$, using $M_\epsilon=O(1/\epsilon)$, $T=O(\epsilon^{-4})$. The same constants, with a change in the requested accuracy, work for measures dominated by a fixed multiple of $m_2+\mu_b$.

<a id="part-same-parent-exclusion-for-analytic-poisson-consequences-actual-and-smoothed-matching-laws"></a>

#### (iv) Consequences, actual and smoothed matching laws

Suppose $\mu$ is a sequence of probabilities with $d_z(\nu,\mu)\to0$. For $v\in zA$ contractive and $J$ of a fixed uniform bound, [(4.7.27)](#equation-same-parent-exclusion-for-analytic-poisson-models-what-saturation-forces-on-the-same) implies

<a id="equation-same-parent-exclusion-for-analytic-poisson-models-consequences-actual-and-smoothed-matching-laws"></a>

$$
\left|\int v\,d\nu\right|
   \le \int |1-FJ|\,d\mu+
          (1+\|J\|_\infty)d_z(\nu,\mu)+o(1).
\tag{4.7.30}
$$

 This follows by transferring just $\int v(1-FJ)$. Therefore saturation is impossible whenever $\mu$ admits bounded approximation in the first norm with uniformly bounded columns at each accuracy. It suffices to have one such bound at an error strictly below the corresponding second quantity in [(4.7.27)](#equation-same-parent-exclusion-for-analytic-poisson-models-what-saturation-forces-on-the-same). In fact the distance $d_z$ to any such class stays bounded below by a fixed positive number, by [(4.7.30)](#equation-same-parent-exclusion-for-analytic-poisson-models-consequences-actual-and-smoothed-matching-laws).

For [(39.4.34)](localization-and-domination.md#equation-relaxed-moments-after-finite-rank-removal-sharp-tests-on-actual-laws), $\Theta=(zw)^M,\ b=a_{\rm model}\in(r_{\rm model},1)$ and the probability is $(1-c_{\rm model}/b)m_2+(c_{\rm model}/b)\mu_b$ by [(39.4.33)](localization-and-domination.md#equation-relaxed-moments-after-finite-rank-removal-distance-and-distribution-2). Both coefficients are nonnegative and sum to one. Thus [(4.7.29)](#equation-same-parent-exclusion-for-analytic-poisson-models-the-analytic-poisson-models-admit-bounded) applies for arbitrary model parameters, including $b\uparrow1$, with no need to match them to $s$ or $r$. The Fejér smoothings in [Proposition 39.4.3(vii)](localization-and-domination.md#part-relaxed-moments-after-finite-rank-removal-smoothing-and-scope) can be taken with relative uniform error below one, so the same bounded-approximation conclusion applies to them. After choosing $N$ with both degrees below $N$ and within the envelope, the curve laws have the same analytic moments as their polynomial torus laws, since no nonzero lattice shift $(N+1,-N)$ or its multiple survives. [Proposition 39.4.3(vii)](localization-and-domination.md#part-relaxed-moments-after-finite-rank-removal-smoothing-and-scope) checks the second-norm tolerance also on every $t^N h,\ h\in A_{\Gamma_N}$, by the disk projection calculation before averaging rotations. In applying [(4.7.30)](#equation-same-parent-exclusion-for-analytic-poisson-models-consequences-actual-and-smoothed-matching-laws) to the curve it is this separate tolerance, or the stipulated simultaneous tolerances of [Theorem 3.3.2(iv)](finite-budgets-and-relaxed-moments.md#part-quadratic-moment-tolerance-on-the-semigroup-keeping-the-same-answer-directly-on), which gives the hypothesis of [Proposition 4.7.5(i)](#part-same-parent-exclusion-for-analytic-poisson-what-saturation-forces-on-the-same-parent). The second norm in [(4.7.29)](#equation-same-parent-exclusion-for-analytic-poisson-models-the-analytic-poisson-models-admit-bounded) is **not** transferred by quadrature. Only the analytic integral in [(4.7.30)](#equation-same-parent-exclusion-for-analytic-poisson-models-consequences-actual-and-smoothed-matching-laws) transfers.

At $r=1/2,\ s=1$ this excludes the error threshold $1/4$ on those moment classes with a uniform margin. In detail, otherwise take growing budgets, with the best squared errors at least $1/4-o(1)$. This gives [(39.4.25)](localization-and-domination.md#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value) with $h$ the reciprocal budget, also for second-norm budgets since uniform bounds suffice. At $s>1$ the analogous exclusion is for $E^2$, which need not yield an error below $1/4$. For the model probabilities themselves [(4.7.29)](#equation-same-parent-exclusion-for-analytic-poisson-models-the-analytic-poisson-models-admit-bounded) gives arbitrarily small errors unconditionally.

On $3\nu_0/4+\sigma/4,\ \nu_0\in\mathcal P_z$, the entire seminorm $d_z$ sees only $\sigma/4$. For example, the argument excludes saturation for arbitrary $\nu_0$ if $\sigma$ has the $zA$-moments of a model probability, using $\mu=3m_2/4+\mu_{\rm model}/4$. An unrestricted $\sigma$ need not have such a representation. Abstract singular counts, or the existence of a partial matching of some singular vectors without information on the functional, do not suffice to identify these moments. One possibility is to localize the same argument in the analytic real part of a representing density, especially for norming laws with a relative annihilation estimate.

<a id="proposition-negative-pluriharmonic-part-of-a-relative-norming-law"></a>

### Proposition 4.7.6. Negative pluriharmonic part of a relative norming law

This result uses a **relative** analytic pairing bound, available in particular on an exact inverse norming law. It concerns all scales of a positive pluriharmonic measure and any other law with the same analytic moments. Unlike the tests in [Proposition 4.7.5](#proposition-same-parent-exclusion-for-analytic-poisson-models), the selected test may have arbitrarily small absolute integral.

<a id="part-negative-pluriharmonic-part-of-a-relative-quantitative-obstruction"></a>

#### (i) Quantitative obstruction

Use $A=A(\mathbb D^2)$, normalized product Haar $m_2$, all $F\in A^{1\times m}$ with $0<\delta\le|F|\le1$ on the whole closed bidisk. Let $\sigma$ be any torus probability such that

<a id="equation-negative-pluriharmonic-part-of-a-relative-norming-quantitative-obstruction"></a>

$$
\left|\int FJ\,d\sigma\right|\le h\int |J|\,d\sigma
                       \qquad(J\in A^m).
\tag{4.7.31}
$$

 Write

$$
C_\sigma(z,w)=\int\frac{1}{(1-z\bar\zeta)(1-w\bar\omega)}
                              d\sigma(\zeta,\omega),\qquad
   q_\sigma=2\Re C_\sigma-1\quad \text{in }\mathbb D^2 .
$$

 If $q_\sigma\ge-D$ for $D\ge0$, then

<a id="equation-negative-pluriharmonic-part-of-a-relative-norming-quantitative-obstruction-2"></a>

$$
\boxed{\qquad h\ge c_{m,\delta}/\log^2(2+D).\qquad}
\tag{4.7.32}
$$

 For example, when the moments are those of a positive measure with no strictly mixed frequencies, its product Poisson extension equals $q_\sigma$ and $D=0$ works. This includes arbitrary mixtures of such measures. Smoothness, absolute continuity, degree bounds and a bound on the number of concentration scales are unnecessary. For an exact inverse norming law, [(4.7.31)](#equation-negative-pluriharmonic-part-of-a-relative-norming-quantitative-obstruction) holds with $h=1/C_F$ by the zero-ideal duality used in [Theorem 3.3.2(iii)](finite-budgets-and-relaxed-moments.md#part-quadratic-moment-tolerance-on-the-semigroup-lower-bounds-with-bounded-dual-tests). In particular along a failing sequence either the negative part is unbounded or it must reach size at least $\exp(c\sqrt{C_F})-2$. The statement is invariant under testing the premise anew in any pair of disk automorphism coordinates, since the transformed row and transformed law obey the same [(4.7.31)](#equation-negative-pluriharmonic-part-of-a-relative-norming-quantitative-obstruction).

It suffices to work with smooth laws. Average simultaneous rotations of the law by a smooth probability kernel supported in a sufficiently small neighborhood of the identity in $\mathbb T^2$. Apply [(4.7.31)](#equation-negative-pluriharmonic-part-of-a-relative-norming-quantitative-obstruction) before averaging to the rotated columns and replace the row by its rotated version at cost at most $\eta\int |J|\,d\sigma_{\rm new}$ by uniform continuity for this fixed row. The new relative error is at most $h+\eta$, and the lower bound on $q$ persists by rotation and averaging. After proving the estimate with these constants let $\eta\downarrow0$. No norm equivalence between the old and new second norms is used.

In the smooth case $q=q_\sigma|_{\mathbb T^2}$ is a real signed density with the analytic moments of $\sigma$ by Fourier coefficients. Put $A_*=1+D$ and

$$
g=(2C_\sigma-1+D)/A_*,\qquad
    \rho=\Re g,\qquad q=A_*\rho-D .
$$

 Thus $g\in A,\ g(0,0)=1,\ \rho\ge0,\ \int\rho\,dm_2=1$. All unmarked density integrals below are against $m_2$. We have $\int a\,d\sigma=\int a q$ only for analytic tests, with the corresponding real-part identity. In particular $\sigma$ need not have density $q$.

<a id="part-negative-pluriharmonic-part-of-a-relative-selecting-a-scale-and-controlling-the-haar-measure-there"></a>

#### (ii) Selecting a scale and controlling the Haar measure there

For $\lambda\in 2^{\mathbb Z}$ let

$$
m_\lambda=\int_{\lambda\le |g|<2\lambda}\rho .
$$

 Use $\alpha=1/4$. Choose $\lambda$ maximizing $\lambda^\alpha m_\lambda$ and write $m_*=m_\lambda$. A maximum exists by boundedness of $g$, and the maximum is bounded below by an absolute positive constant. Indeed at most half the mass lies on $|g|<1/2$, and $\sum_{\lambda\ge1/2}\lambda^{-\alpha}<\infty$ over dyadic values. Thus

<a id="equation-negative-pluriharmonic-part-of-a-relative-norming-selecting-a-scale-and-controlling-the"></a>

$$
m_{2^j\lambda}\le 2^{-\alpha j}m_* \quad(j\in\mathbb Z),\qquad
                      \lambda^\alpha m_*\ge c .
\tag{4.7.33}
$$

Put $b=\lambda g/(\lambda+g)^2$. For $x=g/\lambda,\ \Re x\ge0$,

$$
|b|\le\min(|x|,1/|x|),\qquad
 \Re b=\frac{\Re x(1+|x|^2)+2|x|^2}{|1+x|^4}.
$$

 Hence $\Re b\ge c_0>0$ on the chosen shell and $\Re b\ge0$ everywhere. In particular

<a id="equation-negative-pluriharmonic-part-of-a-relative-norming-selecting-a-scale-and-controlling-the-2"></a>

$$
\int \Re b\,\rho\ge c_0m_*,\quad
 \int |b|^{1/2}\rho\le C m_*,\quad
 \int |b|\,d\sigma\le C A_*m_* .
\tag{4.7.34}
$$

 The second bound sums the geometric series in [(4.7.33)](#equation-negative-pluriharmonic-part-of-a-relative-norming-selecting-a-scale-and-controlling-the) in both directions. For the last, $|b|\le1,\ |b|^{1/2}\le\sqrt2\Re\sqrt b$ with the principal square root, continuous also at zero. Transfer $\Re\sqrt b$ by analytic moments, and drop the nonpositive contribution $-D\Re\sqrt{b(0,0)}$. This is the needed relative estimate on the **original** law.

Fix a small absolute $\eta>0$ and put $f=g/(\eta\lambda+g)$. Then

<a id="equation-negative-pluriharmonic-part-of-a-relative-norming-selecting-a-scale-and-controlling-the-3"></a>

$$
\int |b(1-f)|\rho\le o_{\eta\downarrow0}(1)m_*,
 \qquad
 \|f\|_4^4\le\|f\|_2^2\le C_\eta\,m_*/\lambda .
\tag{4.7.35}
$$

 For the first bound multiply the summable shell majorant for $|b|$ by $\min(1,\eta 2^{-j})$ on the $j$-th shell. For the second, first put $v=g/(\lambda+g)$. The following calculation controls the region where $|\Im g|$ may be large even though $\rho$ is small:

<a id="equation-negative-pluriharmonic-part-of-a-relative-norming-selecting-a-scale-and-controlling-the-4"></a>

$$
\begin{aligned}
 \int |v|^2
   &=\frac1{1+\lambda}-\int\frac{\lambda\rho}{|\lambda+g|^2}\\
   &\le\frac1\lambda\int\rho
                       \left(1-\frac{\lambda^2}{|\lambda+g|^2}\right)
    \le \frac C\lambda\int\rho\min(1,|g|/\lambda)
    \le C m_*/\lambda .
 \end{aligned}
\tag{4.7.36}
$$

 The equality integrates $\Re v$, and the last inequality uses [(4.7.33)](#equation-negative-pluriharmonic-part-of-a-relative-norming-selecting-a-scale-and-controlling-the), including the entire upper tail. Since $|f|\le1,\ |f|\le |v|/\eta$ for $0<\eta\le1$, this proves [(4.7.35)](#equation-negative-pluriharmonic-part-of-a-relative-norming-selecting-a-scale-and-controlling-the-3). Simply bounding $\|v\|_2^2$ by $1/\lambda$ would lose the desired relative factor on a small shell.

<a id="part-negative-pluriharmonic-part-of-a-relative-large-maximizing-scale"></a>

#### (iii) Large maximizing scale

Choose $\eta$ in [(4.7.35)](#equation-negative-pluriharmonic-part-of-a-relative-norming-selecting-a-scale-and-controlling-the-3) so the first error is at most $c_0m_*/4$. If $\lambda\ge L_0$ for a sufficiently large absolute $L_0$, then

$$
\Re\int bf\,d\sigma=A_*\Re\int bf\rho-D\Re(bf)(0,0)
                      \ge (c_0/2)A_*m_* .
$$

 Indeed $|(bf)(0,0)|\le1/\lambda=o(m_*)$ by [(4.7.33)](#equation-negative-pluriharmonic-part-of-a-relative-norming-selecting-a-scale-and-controlling-the). Also

$$
\|bq\|_2\le C A_*\sqrt{\lambda m_*}.
$$

 Use $|b|\rho\le\lambda,\ \int |b|\rho\le C m_*$ and $D\|b\|_2\le D$, with $\lambda m_*\gtrsim1$.

Apply [(4.7.28)](#equation-same-parent-exclusion-for-analytic-poisson-models-a-bounded-truncation-for-the-unweighted) to $f$ with large fixed truncation parameter $L$. There is $J\in A^m$ with $\|J\|_\infty\le C L$ and $\|f-FJ\|_2\le C_\eta \sqrt{m_*/\lambda}/L$, including the arbitrarily small dilation error for the current data. Thus

$$
\left|\int b(f-FJ)d\sigma\right|
   =\left|\int b(f-FJ)q\right|\le C_\eta A_*m_*/L.
$$

 Fix $L$ to make this at most $c_0 A_*m_*/4$. Apply [(4.7.31)](#equation-negative-pluriharmonic-part-of-a-relative-norming-quantitative-obstruction) to $bJ$ and use [(4.7.34)](#equation-negative-pluriharmonic-part-of-a-relative-norming-selecting-a-scale-and-controlling-the-2). This gives $h\ge c_{m,\delta}>0$ independently even of $D$ in this case.

<a id="part-negative-pluriharmonic-part-of-a-relative-bounded-maximizing-scale"></a>

#### (iv) Bounded maximizing scale

When $\lambda<L_0$, [(4.7.33)](#equation-negative-pluriharmonic-part-of-a-relative-norming-selecting-a-scale-and-controlling-the) gives $m_x\le C x^{-\alpha}$ for every dyadic $x$. Put $R=(C_1 A_*)^{1/\alpha}$ with sufficiently large absolute $C_1$ and $b_0=R/(R+g)$. Summing separately at $x\le R$ and above,

$$
\int |1-b_0|\rho\le C R^{-\alpha},\qquad
 \Re\int b_0\,d\sigma\ge1-C A_*R^{-\alpha}\ge 3/4,\qquad
 \|b_0 q\|_2\le C A_*\sqrt R .
$$

 The middle estimate uses $\Re(1-b_0)(0,0)\ge0$, and the last uses $|b_0|\rho\le R$ and $|b_0|\le1$.

For clarity, the following quantitative unweighted approximation follows from the same two inputs as [(4.7.28)](#equation-same-parent-exclusion-for-analytic-poisson-models-a-bounded-truncation-for-the-unweighted). For each real $p\ge4$, the product solution in [§10.3(xv)](cofactors-and-the-analytic-correction.md#subsection-approach-regions-and-boundary-correction-what-the-bounded-correction-gives) for the constant input gives, even with a linear bound in $p$, $FY=1,\ \|Y\|_p\le C_{m,\delta} p^2=:M_p$. Split at height $4M_p$. The second norm above this level is at most $M_p4^{1-p/2}$. Apply the **fixed** $H^2,H^\infty$ closedness constant componentwise and dilate, obtaining

$$
J\in A^m,\quad \|J\|_\infty\le C p^2,\qquad
                 \|1-FJ\|_2\le C p^2\,2^{-p}.
$$

 Take $p=C_2\log(2+D)$ with $C_2$ sufficiently large depending only on $m,\delta$. It follows that $|\int b_0(1-FJ)d\sigma|\le1/4$ by transfer to $b_0 q$. Now [(4.7.31)](#equation-negative-pluriharmonic-part-of-a-relative-norming-quantitative-obstruction) with $b_0 J$ proves [(4.7.32)](#equation-negative-pluriharmonic-part-of-a-relative-norming-quantitative-obstruction-2).

<a id="part-negative-pluriharmonic-part-of-a-relative-tests-and-limits"></a>

#### (v) Tests and limits

For a smooth analytic real part with no moment change and $D=0$, ordinary $H^2$ division already controls $\|P_A \rho\|_2$ relative to $\|\rho\|_2$, where $P_A$ is Haar projection onto the analytic frequencies. Indeed [(4.7.31)](#equation-negative-pluriharmonic-part-of-a-relative-norming-quantitative-obstruction) and division give $\|P_A\rho\|_2\le C h\|\rho\|_2$, while the absence of mixed frequencies gives $\|P_A\rho\|_2\ge\|\rho\|_2/\sqrt2$. This is an independent check in a special case. The preceding proof also permits completely different mixed moments, for which there is no such comparison of the two densities.

For a point mass at $(1,1)$, $2\Re[(1-z)^{-1}(1-w)^{-1}]-1$ is unbounded below, by taking the two inverse factors equal to $1+iT$ for large $T$. The law nevertheless allows no small $h$ by the pointwise gap. Thus a large negative part is a necessary condition only. The use of $\int |b|d\sigma$ in the large-scale case cannot be dropped for [(4.7.27)](#equation-same-parent-exclusion-for-analytic-poisson-models-what-saturation-forces-on-the-same) or for a general sequence with merely small absolute norm on the uniform column ball. No uniform contradiction for unrestricted laws follows. One can ask whether one can replace the lower bound on the canonical real part by a positive correction of bounded **mass**, possibly after changing the analytic weight of the functional.

<a id="proposition-relative-laws-after-reweighting-one-inner-coordinate"></a>

### Proposition 4.7.7. Relative laws after reweighting one inner coordinate (conditional)

The basic conditional inverse is [(11.6.15)](semigroup-curves-and-concentrated-measures.md#equation-a-bounded-conditional-inverse-for-every-monomial-the-scalar-moment-problem). Here its base probability may instead annihilate $zA$ when the inner function has a $z$ factor. The new conclusion concerns arbitrary reweighting, including singular parts and some perturbations of the conditional distributions. It is an exclusion for a relative norming law and does not give uniform bidisk inversion.

<a id="part-relative-laws-after-reweighting-one-inner-the-conditional-input-and-the-slice-law"></a>

#### (i) The conditional input and the slice law

Let $A=A(\mathbb D^2)$, $F\in A^{1\times m}$, $0<\delta\le |F|\le1$ on the closed bidisk, with Euclidean norms. Write $dm$ for normalized circle measure. Let $P\in A$ be inner and nonconstant. Use any of the following inputs.

- Take an origin representing probability $\mu$, $P(0,0)=0$, and a family of $P$'s satisfying [(9.5.1)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels). In particular one may take all the monomials of disk automorphisms in [Lemma 11.6.3](semigroup-curves-and-concentrated-measures.md#lemma-a-bounded-conditional-inverse-for-every-monomial).

- Take $\mu\in\mathcal P_z$, a torus probability annihilating $zA$, and $P\in zA$ in a family satisfying [(9.5.1)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels). In particular one may take $P=z^a w^b,\ a\ge1,\ b\ge0$, with no degree bound. The axes can be exchanged.

- More generally suppose that $\mu$ annihilates $PA$, that [(9.5.1)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels) holds, and that one has a column $J_0\in A^m$ with $\|J_0\|_\infty\le C_0,\ \int FJ_0\,d\mu=1$. Increase $C_0$ to at least one. The preceding cases qualify, using a constant column at the origin or a disk algebra inverse to $F(0,\cdot)$, respectively. For the latter, dilate a bounded analytic disk inverse and correct its pairing by uniform continuity.

The image $P_*\mu$ is Haar. Write $\mu_t$ for conditional probabilities on $P=t$, and $X_\mu=\overline A^{L^2(\mu)}$. Under these assumptions there is $Y\in X_\mu^m$ with

<a id="equation-relative-laws-after-reweighting-one-inner-coordinate-the-conditional-input-and-the-slice"></a>

$$
\int FY\,d\mu_t=1,\qquad \int|Y|^2d\mu_t\le C^2
                       \quad\text{for a.e. }t .
\tag{4.7.37}
$$

 Only $C_0$ and the bound in [(9.5.1)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels) for $|c|\ge1/(4C_0)$ enter the uniform constant, in addition to length and gap.

To see the change near the zero level in [Lemma 11.6.3](semigroup-curves-and-concentrated-measures.md#lemma-a-bounded-conditional-inverse-for-every-monomial), put $W=\ker M_P^*$ on $X_\mu$, $e=1\in W$. Compress multipliers to the pure part $H^2(W)$ and denote the resulting analytic symbols by $A_g$. The unitary part is invariant, so this compression is multiplicative, contractive also for matrices, and $A_P(t)=tI$. The row $L=e^*A_F$ is a contraction. Conditional means of analytic elements have no negative coefficients by the $PA$ moments, and the nonnegative coefficients come from pairing against $P^j e$. Hence $L(0)D_0=1$ for $D_0$ the constant coefficient of the pure projection of $J_0$, of norm $\le C_0$. For $|t|\le1/(4C_0)$ the geometric sum gives $\|L(t)\|\ge1/(2C_0)$. For larger moduli, evaluate [(9.5.1)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels) at $c=t$ in this homomorphism to obtain $\|L(t)\|\ge1/K_{1/(4C_0)}$. Apply the Hilbert row disk corona theorem to $L$. The pure column for its bounded right inverse gives [(4.7.37)](#equation-relative-laws-after-reweighting-one-inner-coordinate-the-conditional-input-and-the-slice) since the squared conditional norm equals the boundary squared Wold norm by comparison of all Fourier coefficients. The unitary part need not be zero.

<a id="part-relative-laws-after-reweighting-one-inner-arbitrary-change-of-the-marginal"></a>

#### (ii) Arbitrary change of the marginal

For every measurable $0\le\tau\in L^1(dm)$ the **same** $Y$ belongs to the analytic closure in $L^2(\tau(P)\mu)$. In fact take $J_n\in A^m$ tending to $Y$ in $L^2(\mu)$. Put $d_n(t)=(\int|J_n|^2d\mu_t)^{1/2}$, $C\ge1$ as in [(4.7.37)](#equation-relative-laws-after-reweighting-one-inner-coordinate-the-conditional-input-and-the-slice), and take the outer function $O_n$, positive at zero, of modulus $\min(1,2C/d_n)$ with value one when $d_n=0$. Then

$$
\int\log^+(d_n/(2C))\,dm\longrightarrow0,\qquad
 \|1-O_n\|_2^2\le 2(1-O_n(0))\longrightarrow0.
$$

 Indeed $d_n$ tends in second norm to a function bounded by $C$, and $\log^+(d_n/(2C))\le(d_n-C)_+/C$. Thus $O_n(P)J_n\to Y$ in $L^2(\mu)$ by [(4.7.37)](#equation-relative-laws-after-reweighting-one-inner-coordinate-the-conditional-input-and-the-slice), with conditional second norms at most $2C$. Truncate $\tau$ at a fixed height and then let the height tend to infinity, using the conditional bound $3C$ for the difference. This proves convergence in the reweighted norm. At fixed $n$ use radial approximation of $O_n$ and dominated convergence in the finite law to recover algebra columns. This step uses no uniform control of $\|J_n\|_\infty$.

Suppose now that a probability $\sigma$ satisfies

<a id="equation-relative-laws-after-reweighting-one-inner-coordinate-arbitrary-change-of-the-marginal"></a>

$$
\left|\int FJ\,d\sigma\right|\le h\int |J|\,d\sigma
                                     \qquad (J\in A^m).
\tag{4.7.38}
$$

 This includes exact relative norming at $h=1/C_F$ by [Proposition 4.4.2](#proposition-an-exact-norming-law-and-two-complementary-defects). When $d\sigma=\tau(P)d\mu$, [(4.7.37)](#equation-relative-laws-after-reweighting-one-inner-coordinate-the-conditional-input-and-the-slice) immediately gives $h\ge1/C$. More generally take

$$
d\sigma=u\,\tau(P)d\mu,\quad u\ge0,\quad \int u\,d\mu_t=1,\quad
 \int |u-1|^2\tau(P)d\mu\le\epsilon^2,\qquad \int\tau\,dm=1.
$$

 The conditional normalization need only hold for $\tau\,dm$-a.e. $t$. The approximation just proved also converges in $L^1(\sigma)$ by Cauchy–Schwarz. Consequently

<a id="equation-relative-laws-after-reweighting-one-inner-coordinate-arbitrary-change-of-the-marginal-2"></a>

$$
1-C\epsilon\le h C(1+\epsilon).
\tag{4.7.39}
$$

 The order here is approximation for the given weight, followed by passage through the relative inequality. In particular [(4.7.39)](#equation-relative-laws-after-reweighting-one-inner-coordinate-arbitrary-change-of-the-marginal-2) gives a uniform obstruction even for unbounded weights.

<a id="part-relative-laws-after-reweighting-one-inner-a-singular-marginal-is-excluded-separately"></a>

#### (iii) A singular marginal is excluded separately

For **every** nonconstant algebra inner $P$, any probability satisfying [(4.7.38)](#equation-relative-laws-after-reweighting-one-inner-coordinate-arbitrary-change-of-the-marginal) whose $P$-image has a nonzero singular part forces $h\ge c(m,\delta)>0$. There is no [(9.5.1)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels) assumption here.

Indeed Hahn–Banach in $L^1(\sigma)^m$ gives a row $E$ with $|E|\le h$ and $(F-E)\sigma$ annihilating all algebra columns. For each column $J$, push $(F-E)J\sigma$ forward by $P$. All its nonnegative analytic moments vanish, so it is absolutely continuous by the F. and M. Riesz theorem. By separability the conditional laws $\sigma_t$ satisfy

$$
\int(F-E)J\,d\sigma_t=0\quad(J\in A^m)
$$

 simultaneously at almost every point of the singular part, with $|E|\le h$ conditionally.

For clarity, the restriction algebra on the boundary level $P=t$ permits uniform disk inversion in this last identity. Each $w$-slice at $\zeta\in\mathbb T$ is continuous inner, hence a finite Blaschke product or a unimodular constant. Its winding number is constant in $\zeta$. If positive, $\max_\zeta |P(\zeta,0)|<1$, so on the level

$$
\bar w=\frac{(P(z,w)-P(z,0))/w}{t-P(z,0)}
$$

 is the restriction of an algebra function. If the winding number is zero all slices are constant, so $P$ is independent of $w$ and the exchanged argument supplies $\bar z$. In the first case disintegrate further over $w$. Testing by arbitrary trigonometric polynomials in $w$ on the level gives the annihilator identity for almost every $w$, simultaneously for a countable dense family of disk columns in $z$ and hence for all of them. Use the bounded disk algebra inverse for $F(\cdot,w)$. The other case is identical after exchange. This proves the claimed lower bound, however small the singular mass.

<a id="part-relative-laws-after-reweighting-one-inner-limitation"></a>

#### (iv) Limitation

The weighting in [Proposition 4.7.7(ii)](#part-relative-laws-after-reweighting-one-inner-arbitrary-change-of-the-marginal) preserves one system of conditional probabilities, up to the stated second norm perturbation. A sum $\sum_i\tau_i(P)\mu_i$ with different base laws and different marginal profiles does not preserve it in general. The columns in [(4.7.37)](#equation-relative-laws-after-reweighting-one-inner-coordinate-the-conditional-input-and-the-slice) for different bases cannot simply be summed. A different test is to retain product Haar as the base, allowing two independent analytic coordinates and seeking ambient approximation in place of a conditional mean.

<a id="proposition-uniform-measure-on-a-set-for-the-relative-norming-test"></a>

### Proposition 4.7.8. Uniform measure on a set for the relative norming test

Fix any finite row length. The restriction to a single analytic square has a finite weighted budget obstruction in [Criterion 3.4.3](finite-budgets-and-relaxed-moments.md#criterion-one-delayed-logarithm-suffices-for-the-quarter-test). We now keep the relative dual bound exactly up to a prescribed slack, using a different class of laws. The new frequencies have opposite signs.

<a id="part-uniform-measure-on-a-set-for-exact-realization-with-missing-strips"></a>

#### (i) Exact realization with missing strips

Use probability Haar measure $m_2$ on the torus. Let $\rho>0$ be a trigonometric polynomial of mean 1 and $B>\max\rho$. Given $D\ge1,\ 0<\eta<1$, put

$$
\mathcal M=\{(j,k):jk<0,\ \min(|j|,|k|)\ge D,\
                        |j+k|\le\eta(|j|+|k|)\}.
$$

 There is a measurable set $E$ of Haar measure $1/B$ satisfying

<a id="equation-uniform-measure-on-a-set-for-the-exact-realization-with-missing-strips"></a>

$$
B\mathbf1_E=\rho(1+u),\qquad
 \operatorname{supp}\widehat u,\quad
 \operatorname{supp}\widehat{\rho u}\ \subset\mathcal M .
\tag{4.7.40}
$$

 One may require the support conclusion for $Vu$ for every trigonometric polynomial $V$ up to any prescribed bidegree as well. In particular the two densities have identical integrals against every algebra function, and identical marginals. If $\rho$ represents the origin, or annihilates $zA$, the new law has exactly the same property.

For proof, start with $p_0=1,\ b=B/\rho>1$. Given $0<p_j<b$ strictly everywhere with $p_j$ a real trigonometric polynomial, choose another real trigonometric polynomial $v_j$ strictly between one third and two thirds of $\min(p_j,b-p_j)$ by uniform approximation. Set

$$
p_{j+1}=p_j+v_j\Re((z\bar w)^{N_j}).
$$

 Choose $N_j$ last. The two shifted supports can be placed disjointly away from all preceding ones and each other, so far out that every prescribed finite translation still lies in $\mathcal M$. The bounds persist. Orthogonality gives $\sum_j\|v_j\|_2^2/2\le\|b\|_\infty^2$. Thus $p_j\to p$ in $L^2$, and $\min(p,b-p)=0$ almost everywhere by the choice of $v_j$. Now $p=b\mathbf1_E$ and $u=p-1$ has the claimed support. Multiplication by $\rho$ proves the assertion, including the mass from the zero coefficient. The proof is the two-sided version of the construction of [Proposition 3.4.2(iv)](finite-budgets-and-relaxed-moments.md#part-two-invertible-analytic-factors-for-every-an-independent-reciprocal-construction), in a different cone.

<a id="part-uniform-measure-on-a-set-for-relative-pairing-with-an-arbitrarily-small-support"></a>

#### (ii) Relative pairing with an arbitrarily small support

For any fixed row $F\in A^{1\times m}$, $\delta\le |F|\le1$ on the closed bidisk, write $M_F$ for its algebra inverse cost and $\lambda=1/M_F$. Then

<a id="equation-uniform-measure-on-a-set-for-the-relative-pairing-with-an-arbitrarily-small"></a>

$$
\boxed{\quad
 \inf_{m_2(E)>0}\ \sup_{J\in A^m,\ \int_E|J|>0}
       \frac{|\int_E FJ\,dm_2|}{\int_E |J|\,dm_2}=\lambda .\quad}
\tag{4.7.41}
$$

 For every $\epsilon>0$ there is $B_0(F,\epsilon)<\infty$ such that for **each** real $B>B_0$ there is a set as in [(4.7.40)](#equation-uniform-measure-on-a-set-for-the-exact-realization-with-missing-strips) of measure $1/B$ with quotient at most $\lambda+\epsilon$. Here $\rho$ can be fixed before $B,D,\eta$. The same error field can be used for all those choices.

For the upper bound start at the exact [(4.4.7)](#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic)–[(4.4.8)](#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2) law. Product Poisson smoothing as in [Criterion 3.4.3(iii)](finite-budgets-and-relaxed-moments.md#part-one-delayed-logarithm-suffices-for-the-precise-equivalence-at-a-fixed-uniform-budget) gives a positive continuous density $s$ satisfying the relative bound with $\lambda+\epsilon/3$. Extend $J\mapsto\int FJs\,dm_2$ by Hahn–Banach in the first norm with that density. This gives a row $V$ with $\|V\|_\infty\le\lambda+\epsilon/3$ such that $(F-V)s$ annihilates all algebra columns. Convolve $s$ and $(F-V)s$ with a common sufficiently high product Fejér kernel to obtain trigonometric polynomials $\rho,H$. Then $\rho>0$ has mean 1, $H$ has no frequencies with both coordinates nonpositive, and

<a id="equation-uniform-measure-on-a-set-for-the-relative-pairing-with-an-arbitrarily-small-2"></a>

$$
\|F-H/\rho\|_\infty\le\lambda+\epsilon.
\tag{4.7.42}
$$

 Indeed the smoothed $Vs$ is bounded in modulus by $(\lambda+\epsilon/3)\rho$, and the smoothed $Fs$ converges uniformly to $Fs$ with $\rho\to s$ uniformly and $\min s>0$.

Use [(4.7.40)](#equation-uniform-measure-on-a-set-for-the-exact-realization-with-missing-strips) preserving the mixed support of $Hu$. For $d\sigma=B\mathbf1_E dm_2$ we have

$$
\int (H/\rho) J\,d\sigma
                     =\int H(1+u)J\,dm_2=0,\qquad J\in A^m .
$$

 The unshifted term vanishes by the missing quadrant and the remainder by the two strict signs. This is the step needed for **relative** control. Equality of analytic moments of two probabilities alone would give no comparison of $\int |J|$. Take $B_0=\max\rho$. The opposite inequality in [(4.7.41)](#equation-uniform-measure-on-a-set-for-the-relative-pairing-with-an-arbitrarily-small) uses actual algebra inverses with arbitrarily small cost slack on each set.

<a id="part-uniform-measure-on-a-set-for-consequences-for-the-norm-and-for-the-relaxed-moment-test"></a>

#### (iii) Consequences for the norm and for the relaxed moment test

For $1\le p<\infty$,

<a id="equation-uniform-measure-on-a-set-for-the-consequences-for-the-norm-and-for"></a>

$$
\sup_{m_2(E)=1/B}\ \inf_{J\in A^m,\ FJ=1}
         \big(B\int_E|J|^pdm_2\big)^{1/p}\longrightarrow M_F
                                                  \quad(B\to\infty).
\tag{4.7.43}
$$

 Use [(4.7.41)](#equation-uniform-measure-on-a-set-for-the-relative-pairing-with-an-arbitrarily-small) on a solution, then Hölder, and the uniform inverse for the reverse. The lower bound is simultaneous for all the indicated exponents. For any $0<r<1$, put $d\nu=((1-r^2)+r^2 B\mathbf1_E)dm_2$. This meets the original quadratic tolerance on $zA$ by Cauchy–Schwarz on the second measure. For sets given by [(4.7.41)](#equation-uniform-measure-on-a-set-for-the-relative-pairing-with-an-arbitrarily-small) and every column of second norm at most $K$ in $\nu$,

<a id="equation-uniform-measure-on-a-set-for-the-consequences-for-the-norm-and-for-2"></a>

$$
\int |1-FJ|^2\,d\nu
              \ge r^2\big(1-(\lambda+\epsilon)K/r\big)_+^2 .
\tag{4.7.44}
$$

 Indeed its first norm on $B\mathbf1_E dm_2$ is at most $K/r$. For a uniform budget one can omit the division by $r$ inside the positive part. Thus strict uniform improvement below $1/4$ at $r=1/2$ on just these two-valued densities, even at a fixed weighted second norm budget, implies full inversion. One may take $B$ arbitrarily large per row, including after specifying any finite budget. No bound uniform in $F$ for $B_0$ enters.

<a id="part-uniform-measure-on-a-set-for-a-separate-check-and-a-limitation"></a>

#### (iv) A separate check and a limitation

The same relative pairing with the same $H/\rho$ follows for the singular probability $\rho\,d\mu_N$ where $\mu_N$ gives equal weight to $w=\xi z$, $\xi^N=1$, with $z$ Haar. Indeed the only nonconstant Fourier modes of $\mu_N$ are multiples of $(N,-N)$. Take $N$ larger than the degrees of $H,\rho$; all shifted copies of $H$ miss the forbidden quadrant. This checks the sign convention in [(4.7.40)](#equation-uniform-measure-on-a-set-for-the-exact-realization-with-missing-strips). The singular law need not have constant density along each ray.

The construction of $E$ gives no openness, product structure, or bounds on the number of components of its sections. It permits high frequencies in arbitrarily thin opposite-sign cones in addition to the fixed low frequencies of $\rho$. One can ask whether the same sets can preserve entire Hilbert space adjoint tests for the approximation threshold, where one must handle columns that move with the support.

<a id="proposition-chord-widths-preserving-the-hilbert-space-test"></a>

### Proposition 4.7.9. Chord widths preserving the Hilbert space test

The mixed perturbation in [Proposition 4.7.8](#proposition-uniform-measure-on-a-set-for-the-relative-norming-test) can be chosen with explicit geometric support and density arbitrarily close in **ratio on that support** to a constant. The polynomial nature of the chord, rather than an angular width proportional to the density, preserves the required annihilators. We include a test for moving columns.

<a id="part-chord-widths-preserving-the-hilbert-space-exact-formula"></a>

#### (i) Exact formula

Take a strictly positive real trigonometric polynomial $\rho$ of mean one on the torus, degrees at most $d$ in each variable. Write

$$
T=(\bar z w)^N=e^{i\theta},\quad -\pi<\theta\le\pi,\quad
 B>\max\rho,\quad
 E=\{|\sin(\theta/2)|<\rho/B\}.
$$

 For $N>3d$, set

<a id="equation-chord-widths-preserving-the-hilbert-space-test-exact-formula"></a>

$$
\sigma=\tfrac{\pi B}2|\cos(\theta/2)|\mathbf1_E=\rho p,\qquad
                       p=1+u .
\tag{4.7.45}
$$

 Then $u$ has only frequencies with strictly opposite signs and both absolute values at least $N-2d$. The same holds for $\sigma-\rho$ with bound $N-3d$. Hence $\sigma$ has mean 1, has the same analytic moments as $\rho$, and has the same marginals. All assertions use product Haar density. The correction relative to $(\pi B/2)\mathbf1_E$ on the support lies in $[\sqrt{1-(\max\rho/B)^2},1]$.

For the proof first treat the angle as independent of $x=(z,w)$. With $r=\rho(x)/B$ and $s=\sin(\theta/2)/r$, the density $p$ in $d\theta/(2\pi)$ becomes $ds/2$ on $(-1,1)$. Thus its coefficient of index $j\in\mathbb Z$ is

<a id="equation-chord-widths-preserving-the-hilbert-space-test-exact-formula-2"></a>

$$
c_j(x)=\tfrac12\int_{-1}^1
          \mathcal T_{|j|}(1-2r^2s^2)\,ds,
\tag{4.7.46}
$$

 where $\mathcal T_l(\cos v)=\cos(lv)$ is the Chebyshev polynomial. It has bidegree at most $2|j|d$ and $c_0=1$. After substitution the $j$-th block is $T^j c_j$. For $j\ne0$ its center is $(-jN,jN)$; multiplication by $\rho$ increases each width by at most $d$. Use Fejér sums in the independent angle to justify substitution. They are bounded by $\pi B/(2\min\rho)$ for fixed data. They converge at all points off the two edge curves; the edge equation $1-\Re T=2(\rho/B)^2$ has Haar-null zero set as a nonzero trigonometric polynomial by $N>2d$. Dominated convergence gives the support statements. This also permits any joint growth of $B,N$ by proving the identity for each pair separately.

<a id="part-chord-widths-preserving-the-hilbert-space-direct-relative-application"></a>

#### (ii) Direct relative application

For $F,\rho,H$ from [(4.7.42)](#equation-uniform-measure-on-a-set-for-the-relative-pairing-with-an-arbitrarily-small-2), choose $N>2d+\deg H$ as well as $N>3d$, using the largest degree of the entries. Then for every $B>\max\rho$, $H p$ annihilates all algebra columns, so

<a id="equation-chord-widths-preserving-the-hilbert-space-test-direct-relative-application"></a>

$$
|\int FJ\sigma\,dm_2|\le(\lambda_F+\epsilon)\int |J|\sigma\,dm_2.
\tag{4.7.47}
$$

 The **same $N$** works for all sufficiently large $B$. For constant density on $E$, putting $l=\sqrt{1-(\max\rho/B)^2}$, the relative quotient is at most $\lambda_F+\epsilon+1-l$ by subtracting the cosine factor and using $|F|\le1$. Thus the sets for an arbitrarily accurate version of [(4.7.41)](#equation-uniform-measure-on-a-set-for-the-relative-pairing-with-an-arbitrarily-small) can even be open trigonometric sublevel sets. Normalizing the constant does not affect the quotient. For large $B$ each section at fixed $z$ is a union of $N$ arcs about $w=\xi z,\ \xi^N=1$. Indeed the edge is confined to $|\theta|\le2\arcsin(\max\rho/B)$ in each cell and the derivative of the sine on each half in the positive distance direction is at least $Nl/2$, exceeding the angular derivative of $\rho/B$ there.

<a id="part-chord-widths-preserving-the-hilbert-space-the-weighted-analytic-operators"></a>

#### (iii) The weighted analytic operators

More generally let $\sigma_j=\rho p_j$ be probabilities with $p_j\ge0$, $u_j=p_j-1$ supported in opposite-sign frequencies with both absolute values at least $D_j\to\infty$. Measures $p_j\,dm_2$ can also be used in place of densities, with the support assumption on the difference from Haar. This covers [Proposition 4.7.8](#proposition-uniform-measure-on-a-set-for-the-relative-norming-test), [(4.7.45)](#equation-chord-widths-preserving-the-hilbert-space-test-exact-formula) at $N\to\infty$ and the singular ray law in [Proposition 4.7.8(iv)](#part-uniform-measure-on-a-set-for-a-separate-check-and-a-limitation). No upper bound on the densities is assumed.

Write $X_s=\overline A^{L^2(s)}$, $A=A(\mathbb D^2)$, $R_s=M_F:X_s^m\to X_s$, for the corresponding law $s$. The limit law below is $s=\rho\,dm_2$; use the same letters for densities where convenient. For a fixed analytic polynomial $x$, the adjoint vectors $R_{\sigma_j}^*x$ are approximated in their own second norms by the same analytic polynomials as $R_\rho^*x$, in the following sense. For any $\epsilon>0$ there exists an analytic polynomial column $y$ with

<a id="equation-chord-widths-preserving-the-hilbert-space-test-the-weighted-analytic-operators"></a>

$$
\|R_\rho^*x-y\|_{2,\rho}<\epsilon,\qquad
 \limsup_j\|R_{\sigma_j}^*x-y\|_{2,\sigma_j}<\epsilon .
\tag{4.7.48}
$$

 First take $F$ polynomial. In ordinary $H^2$, $Y=R_\rho^*x$ solves

$$
T_\rho Y=P_+(\rho F^*x),\qquad
               T_\rho f=P_+(\rho f).
$$

 It is continuous and in the algebra. Indeed for $L\ge\max\rho$ use the Neumann series in $I-T_\rho/L$ of norm at most $1-\min\rho/L<1$. Its $n$-th term has bidegree $O(1+n)$, so its supremum is bounded by $O(1+n)$ times its second norm, with constants at the fixed data. Thus the series converges uniformly. Now $V=\rho(F^*x-Y)$ is continuous with zero $P_+$ projection. Approximate it uniformly by a trigonometric polynomial $V_0$ with the same missing quadrant using Fejér means. Then $V_0/\rho$ is exactly orthogonal to $X_{\sigma_j}^m$ for large $j$, since $V_0(1+u_j)$ has no frequencies with both entries nonnegative. Dividing the uniform error by $\min\rho$ proves $\|R_{\sigma_j}^*x-Y\|_{2,\sigma_j}\to0$. Approximate $Y$ uniformly. For general $F\in A$ approximate it uniformly first, using the multiplication norm bound in every law. Notice that checking only the low coefficients of $\sigma_j-\rho$ would omit the divisor $\rho$ in this argument.

The same conclusion holds for each fixed finite word in fixed algebra multipliers and their adjoints between fixed finite column spaces, applied to polynomial vectors. For induction insert common polynomial approximants after each step and use uniform boundedness of the operators. Gram matrices of polynomial vectors agree eventually by the support gaps. Thus inner products of any two such outputs converge. In particular, for $R_s R_s^*$ and a continuous function of it on $[0,1]$ the same scalar convergence holds when $\|F\|\le1$, by uniform polynomial approximation.

<a id="part-chord-widths-preserving-the-hilbert-space-exact-finite-budget-transfer"></a>

#### (iv) Exact finite-budget transfer

For $K\ge0$ write

$$
b_K(F,s)=\inf_{\|J\|_{2,s}\le K,\ J\in A^m}\|1-FJ\|_{2,s}.
$$

 At each fixed $F,K$ one has

<a id="equation-chord-widths-preserving-the-hilbert-space-test-exact-finite-budget-transfer"></a>

$$
b_K(F,\sigma_j)\longrightarrow b_K(F,\rho).
\tag{4.7.49}
$$

 Use the dual distance formula on a Hilbert ball

$$
b_K(F,s)=\sup_{\|x\|_{2,s}\le1}
           \big(\Re\langle1,x\rangle_s-K\|R_s^*x\|_{2,s}\big).
$$

 The Hilbert ball gives the same infimum by density and rescaling. The formula follows by separating its image from a smaller open ball around 1, and the reverse by Cauchy–Schwarz. At $\rho$ use fixed polynomial test vectors with arbitrarily small slack. Equation [(4.7.48)](#equation-chord-widths-preserving-the-hilbert-space-test-the-weighted-analytic-operators) and convergence of the norms of polynomial vectors give the lower limit. For the upper limit use a fixed near-best polynomial column with budget slack when $K>0$ and weak convergence of the laws from the support hypothesis. The case $K=0$ is direct.

Consequently the supremum in $B_z(K)$ from [Lemma 35.1.1](singular-counts-and-inverse-moments.md#lemma-many-simultaneous-copies-of-the-weighted-spectral-test) can be tested at every fixed budget on densities [(4.7.45)](#equation-chord-widths-preserving-the-hilbert-space-test-exact-formula) with $\rho\,dm_2\in\mathcal P_z$, $B/\max\rho$ arbitrarily large and $N$ arbitrarily large after the low data. Indeed positive trigonometric $\mathcal P_z$ laws suffice for the original supremum. For clarity, smooth any $\mathcal P_z$ law $s$ by the product Poisson kernel of radius $r$. A column $J$ of smoothed cost $K$ gives $J(r\,\cdot)$ of original cost at most $K$. Jensen and the estimate $\|F(r\,\cdot)-F\|_\infty K$ bound its error by the smoothed error plus a quantity tending to zero. Positive trigonometric approximants to the fixed smooth density preserving the moments follow by Fejér convolution. For passage at the fixed budget use uniform density ratios tending to 1 and rescale the column. This proves the claimed sufficiency, with the other inequality by inclusion.

The new arc count is unbounded. In general the low conditional moments are those of $\rho$, so a high first-moment gap for the entire density does not follow from the gap for its difference. A related question concerns an exact uniform density on a mixed rational inner arc, preserving $\mathcal P_z$ without the cosine factor.

<a id="proposition-uniform-arcs-of-one-mixed-rational-inner-function"></a>

### Proposition 4.7.10. Uniform arcs of one mixed rational inner function

At every finite second-norm budget, $B_z(K)$ can be tested on uniform distributions over a single arc preimage. The mixed inner function depends on the test, and the arcs can have arbitrarily small length. A direct proof of the fixed-degree limit uses varying algebraic level curves. A second comparison uses [Proposition 4.7.9](#proposition-chord-widths-preserving-the-hilbert-space-test).

<a id="part-uniform-arcs-of-one-mixed-rational-a-family-preserving-the-slice-moments"></a>

#### (i) A family preserving the slice moments

Let $A=A(\mathbb D^2)$, $F$ be an algebra row of length $m$ with $\delta\le|F|\le1$ on the closed bidisk and $K<\infty$ fixed. Use $b_K$ from [Proposition 4.7.9](#proposition-chord-widths-preserving-the-hilbert-space-test). Let $\rho>0$ be a mean-one trigonometric polynomial of bidegree at most $d$ annihilating $zA$ as a density. Write $x=\bar z,\ y=w$ on the torus. By reality and the forbidden moments,

$$
\rho=\Re H(x,y),\qquad H(x,0)=1
$$

 for an analytic polynomial $H$ of the same degree bound. The real part is strictly positive throughout the closed bidisk by the product Poisson integral. For $N>d$, set $T=(xy)^N$, $H^\#=T\overline H$ on the boundary, extended as a polynomial. Define

<a id="equation-uniform-arcs-of-one-mixed-rational-inner-a-family-preserving-the-slice-moments"></a>

$$
U(x,y)=\frac{H-1+H^\#+T}{H+1+H^\#-T}.
\tag{4.7.50}
$$

 The denominator has no zero on the closed bidisk since $|(H^\#-T)/(H+1)|=|H-1|/|H+1|<1$ on the torus and the quotient is analytic. The numerator is its reflection in degrees $(N,N)$. Thus $U$ is rational inner, $U(x,0)=0$, and each $y$-slice for $x$ unimodular is a degree $N$ finite Blaschke product. For the degree use that on the $y$-circle the quotient equals $T$ times the conjugate denominator divided by the denominator, whose winding is zero.

Use $0<\alpha<\pi$, $I_\alpha=\{e^{it}:|t|<\alpha\}$, and define

<a id="equation-uniform-arcs-of-one-mixed-rational-inner-a-family-preserving-the-slice-moments-2"></a>

$$
d\nu_{N,\alpha}=(\pi/\alpha)
                 \mathbf1_{\{U(\bar z,w)\in I_\alpha\}}dm_2.
\tag{4.7.51}
$$

 Here $m_2$ is product probability Haar. The laws lie in $\mathcal P_z$ exactly, with first marginal Haar and total conditional arc length $2\alpha$ for every $z$. For the marginal, each $y$-slice sends Haar to Haar by its value at zero. For the moments, approximate the normalized indicator by its Fejér means in the $U$ variable. Each positive power is supported in nonpositive $z$ and strictly positive $w$ indices, and each negative power in nonnegative $z$ and strictly negative $w$ indices. Neither has a coefficient in the forbidden quadrant. The means converge in $L^1$ by the marginal assertion. Each conditional set consists of $N$ arcs, by the positive angular derivative of a finite Blaschke product, the sum of the Poisson kernels of its zeros.

<a id="part-uniform-arcs-of-one-mixed-rational-the-level-at-1"></a>

#### (ii) The level at 1

At fixed $z$, use the phase $t=U(\bar z,w)$ as conditioning variable. The conditional probability on its $N$ roots $w_i$ has weights $1/|U_y(\bar z,w_i)|$ by change of variables. The weights sum to 1 for all $t$ by continuity and the Haar marginal. Denote the joint law after integration over $z$ by $\mu_{N,t}$. At $t=1$ the equation is $w^N=z^N$. At each root the denominator in [(4.7.50)](#equation-uniform-arcs-of-one-mixed-rational-inner-a-family-preserving-the-slice-moments) equals $2\rho$ and the difference of numerator and denominator is $2(T-1)$. Therefore

<a id="equation-uniform-arcs-of-one-mixed-rational-inner-the-level-at-1"></a>

$$
d\mu_{N,1}=\rho\,d\mu_N,\qquad
   \mu_N=\tfrac1N\sum_{\xi^N=1} (z\mapsto(z,\xi z))_*m_1 .
\tag{4.7.52}
$$

 Here $m_1$ is Haar probability on one circle. The factor $1/N$ in the weights is essential.

<a id="part-uniform-arcs-of-one-mixed-rational-continuity-at-this-level-including-moving-columns"></a>

#### (iii) Continuity at this level, including moving columns

For each fixed $N>d$,

<a id="equation-uniform-arcs-of-one-mixed-rational-inner-continuity-at-this-level-including-moving"></a>

$$
\lim_{\alpha\downarrow0}b_K(F,\nu_{N,\alpha})
                                = b_K(F,\rho\,\mu_N).
\tag{4.7.53}
$$

 To prove this let $t$ range over a sufficiently small closed arc about 1. The equation in the original coordinates is

$$
z^N\left[(1-t)(H+H^\#)+(1+t)(T-1)\right](1/z,w)=0.
$$

 All coefficients are polynomials in $z$ before monic normalization. At $t=1$ the equation is $2(w^N-z^N)=0$. Its leading coefficient in $w$ therefore stays uniformly away from zero for $|z|\le1$ if $t$ is sufficiently close. Dividing gives a monic relation with disk algebra coefficients varying continuously in $t$.

Write $v(w)=(1,w,\ldots,w^{N-1})$. On $\mu_{N,t}$, a column of coefficient functions $a(z)$ represents $v(w)a(z)$, with matrix weight

$$
D_t(z)=\sum_i \frac{v(w_i)^*v(w_i)}
                                      {|U_y(\bar z,w_i)|}.
$$

 These weights are continuous in $z,t$ and uniformly bounded above and below by positive multiples of the identity on that small arc at this fixed $N,H$. Indeed local continuous roots suffice for the symmetric sum, the weights are positive and the Vandermonde matrix is invertible at each point. Thus the analytic closures identify with one fixed $H^2_z(\mathbb C^N)$ endowed with varying equivalent norms continuous in $t$. The monic relation reduces every polynomial to this form; conversely polynomial coefficients are included. Multiplication by $z$ is the shift and by $w$ the companion matrix. Consequently in the fixed unweighted model each algebra multiplier is operator-norm continuous in $t$, first by the monic formula for polynomials and then by uniform approximation and the norm comparisons. The target 1 is the first coordinate. The operator mapping a column to its product by $F$ is denoted by $R_t$.

In particular for every $\epsilon>0$ there is a neighborhood of 1 on which, in the equivalent norms, the row adjoint norms and test vector norms of any **fixed polynomial** $x(z,w)$ differ from their $t=1$ values by less than $\epsilon$. Indeed the norms are given by the positive invertible Toeplitz metric $P_+^z D_t|_{H^2_z}$, varying in operator norm along with its inverse. Adjoint formulas and the continuous coefficient reduction give the assertion. There is no uniform neighborhood in $N$ assumed.

Use a fixed polynomial $x$ in the dual distance formula of [Proposition 4.7.9(iv)](#part-chord-widths-preserving-the-hilbert-space-exact-finite-budget-transfer). For every algebra column $J$, conditioning in [(4.7.51)](#equation-uniform-arcs-of-one-mixed-rational-inner-a-family-preserving-the-slice-moments-2) and Cauchy–Schwarz give

$$
|\langle FJ,x\rangle_{\nu_{N,\alpha}}|
 \le \|J\|_{2,\nu_{N,\alpha}}
       \left(\mathop{\rlap{\kern0.15em-}\int}\nolimits_{I_\alpha}\|R_t^*x\|_{2,\mu_{N,t}}^2\,dm_1(t)\right)^{1/2},
$$

 where the bar on the integral means division by the arc measure. The test vector norm and its pairing with 1 converge to their values at $t=1$. Use test vectors with arbitrarily small slack in that law to obtain the lower limit in [(4.7.53)](#equation-uniform-arcs-of-one-mixed-rational-inner-continuity-at-this-level-including-moving). This handles the possibility that the competing columns change with the arc, with budget allocated differently at different phases. The upper limit follows from a fixed polynomial near-solution with budget slack at 1 by continuity. At $K=0$ the result is immediate.

<a id="part-uniform-arcs-of-one-mixed-rational-limits-and-an-independent-comparison"></a>

#### (iv) Limits and an independent comparison

[(4.7.49)](#equation-chord-widths-preserving-the-hilbert-space-test-exact-finite-budget-transfer) and [(4.7.52)](#equation-uniform-arcs-of-one-mixed-rational-inner-the-level-at-1) now give

<a id="equation-uniform-arcs-of-one-mixed-rational-inner-limits-and-an-independent-comparison"></a>

$$
\lim_{N\to\infty}\lim_{\alpha\downarrow0}
                    b_K(F,\nu_{N,\alpha})=b_K(F,\rho\,dm_2).
\tag{4.7.54}
$$

 In fact the joint limit holds. On the boundary off $T=1$, writing $b=\Im H(\bar z,w)$ and $T=e^{i\theta}$,

$$
\frac{1+U}{1-U}=i\{b+\rho\cot(\theta/2)\}.
$$

 Hence [(4.7.51)](#equation-uniform-arcs-of-one-mixed-rational-inner-a-family-preserving-the-slice-moments-2) has support $|b+\rho\cot(\theta/2)|>\cot(\alpha/2)$ up to the null level. For $R=\cot(\alpha/2)\to\infty$ take $B=R+\|b\|_\infty+\max\rho+1$. The set $|\sin(\theta/2)|<\rho/B$ is contained in this support for large $R$, since $|\rho\cot(\theta/2)|>\sqrt{B^2-\rho^2}$. The density [(4.7.51)](#equation-uniform-arcs-of-one-mixed-rational-inner-a-family-preserving-the-slice-moments-2) dominates that of [(4.7.45)](#equation-chord-widths-preserving-the-hilbert-space-test-exact-formula) times $2/(\alpha B)\to1$. The two laws thus converge to one another in total variation as $\alpha\downarrow0$, uniformly for $N>3d$. For the lower budget estimate use the **one-sided domination**: a column of norm $K$ or less has norm at most $K/\sqrt c$ in the chord law and its error in [(4.7.51)](#equation-uniform-arcs-of-one-mixed-rational-inner-a-family-preserving-the-slice-moments-2) is at least $\sqrt c$ times the chord error, with $c=\min(1,2/(\alpha B))$. The error function is 1-Lipschitz in budget by rescaling and $\|F\|\le1$. Apply [(4.7.49)](#equation-chord-widths-preserving-the-hilbert-space-test-exact-finite-budget-transfer). For the reverse inequality fixed polynomial columns and weak convergence suffice. This proves the joint limit without needing the level-continuity argument.

Taking suprema and using [Proposition 4.7.9(iv)](#part-chord-widths-preserving-the-hilbert-space-exact-finite-budget-transfer), the entire $B_z(K)$ equals its supremum on [(4.7.51)](#equation-uniform-arcs-of-one-mixed-rational-inner-a-family-preserving-the-slice-moments-2) laws, even with any finite lower bound on $N$ and arbitrarily small upper bound on $\alpha>0$ prescribed after $\rho,F,K$. This statement is at fixed budget, before the limit defining $B_z$. The rational inner function is allowed to vary. Its phase 1 has a particularly simple level, but [(4.7.52)](#equation-uniform-arcs-of-one-mixed-rational-inner-the-level-at-1) retains variable weights along the rays. One possibility is to use the metric of the companion matrix family, including the common marginal, in trying to control the wandering vector in [Lemma 35.1.1](singular-counts-and-inverse-moments.md#lemma-many-simultaneous-copies-of-the-weighted-spectral-test).

---

[Previous · Finite budgets and relaxed moments](finite-budgets-and-relaxed-moments.md) | [Next · Dual tests and two-coordinate trace costs](dual-tests-and-two-coordinate-trace-costs.md)
