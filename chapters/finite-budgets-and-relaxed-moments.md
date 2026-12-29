# Chapter 3. Finite budgets and relaxed moments

[The bidisk corona problem](../README.md) · Volume I. Uniform inversion and extremal laws

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/extremal-laws.html#chapter-finite-budgets-and-relaxed-moments) · [PDF](../books/extremal-laws.pdf#page=94) · [LaTeX](../books/extremal-laws.tex) · [Bibliography](../references.md)

A restriction on the moments of a probability and a bound on the column play different roles. Both can be varied while keeping the parent row fixed. A penalty on the column turns the constrained problem into a one-parameter family of support inequalities. The resulting formulas retain the order of minimization over columns and maximization over laws.

At a positive tolerance $r<1$, measuring the moment bound in the first norm still gives zero limiting error when $S_z=1$. Measuring it in the second norm gives squared error $r^2$ in that same case. The separation between these two answers is the reason for the quadratic tolerance in [Criterion 1.2.4](the-uniform-problem.md#criterion-quadratic-tolerance).

- [§3.1 First and second norms at fixed cost](#section-first-and-second-norms-at-fixed-cost)
- [§3.2 Penalties for closed ideals and estimates of projection norms](#section-penalties-for-closed-ideals-and-estimates-of-projection-norms)
- [§3.3 Angles, moment tolerance and the strict quarter criterion](#section-angles-moment-tolerance-and-the-strict-quarter-criterion)
- [§3.4 Absolute pairings and delayed logarithms](#section-absolute-pairings-and-delayed-logarithms)
- [§3.5 Real and complex cuts on a common law](#section-real-and-complex-cuts-on-a-common-law)

<a id="section-first-and-second-norms-at-fixed-cost"></a>

## 3.1. First and second norms at fixed cost

The first-norm approximation problem on semigroup curves has limiting value $B_z^2$ when both the column and the residual are measured in the first norm. The finite-budget comparison in [Theorem 3.1.1](#theorem-first-and-second-norms-at-fixed-cost) explains the square and the change of budget. The supremum over admissible probabilities is essential to that comparison.

Can one replace both quadratic norms in a weighted corona problem by first norms? For the worst probability obeying a prescribed family of moments, a small mean absolute error gives a quantitative bound on the squared quadratic error. The column budgets are explicit.

Let ${\mathcal A}=A(\mathbb D^2)$ on $X=\mathbb T^2$, $I$ a proper closed ideal and $F\in\mathcal A^{1\times m}$ a row with ${\left\|F\right\|_\infty}\le1$ and an individual algebra inverse. Norms use Euclidean lengths. Write $\mathcal P_I$ for probabilities on $X$ annihilating $I$. For $K>0$ put

$$
E_{p,K}=\sup_{\nu\in\mathcal P_I}\ \inf_{\substack{G\in\mathcal A^m\\ \left\|G\right\|_{L^p(\nu)}\le K}}
                 \int |1-FG|^p{\,d}\nu,\qquad p=1,2 .
$$

 There is no ideal constraint on this residual. Introduce the constrained cost and its scalar transform, for $t>0$,

$$
C(t)=\inf_{\substack{Y\in\mathcal A^m\\1-FY\in I}}
       {\left\||1-FY|^2+t|Y|^2\right\|_\infty},\qquad b(t)=(1-C(t)^{-1})_+ .
$$

<a id="theorem-first-and-second-norms-at-fixed-cost"></a>

#### Theorem 3.1.1.

 For every $K,L>0$,

<a id="equation-first-and-second-norms-at-fixed-cost"></a>

$$
\begin{aligned}
       E_{2,L}&=\sup_{t>0} b(t)(1-tL^2)_+ ,
\end{aligned}
\tag{3.1.1}
$$

<a id="equation-first-and-second-norms-at-fixed-cost-2"></a>

$$
\begin{aligned}
       E_{2,L}&\le E_{1,K}+K/L .
\end{aligned}
\tag{3.1.2}
$$

 With $t_0=\max\{t:C(t)\le1\}$, the exact division cost satisfies

<a id="equation-first-and-second-norms-at-fixed-cost-3"></a>

$$
\sup_{\nu\in\mathcal P_I}\inf_{FG=1}\int|G|^2{\,d}\nu
  =\inf_{FG=1}\sup_{\nu\in\mathcal P_I}\int|G|^2{\,d}\nu=1/t_0 .
\tag{3.1.3}
$$

Both infima in [(3.1.3)](#equation-first-and-second-norms-at-fixed-cost-3) use algebra columns. In [(3.1.1)](#equation-first-and-second-norms-at-fixed-cost) and [(3.1.2)](#equation-first-and-second-norms-at-fixed-cost-2) each probability has its own budget and column. The derivation uses two variations of a constrained minimization problem ([§3.1(iii)](#subsection-first-and-second-norms-at-fixed-two-variations-of-the-constrained-column)). They give two equivalent extremal probabilities, including a bounded test for the first norm ([§3.1(ix)](#subsection-first-and-second-norms-at-fixed-a-bounded-test-for-the-mean-absolute-error)).

**Scope.** The bidisk application in [§3.1(ii)](#subsection-first-and-second-norms-at-fixed-a-first-norm-question-on-the-same-curves) keeps the original lower bound on the parent. The required uniform estimate remains open.

<a id="subsection-first-and-second-norms-at-fixed-what-survives-a-change-of-norm"></a>

### (i) What survives a change of norm

Let ${\mathcal C}$ be any nonempty collection of pairs $(F,I)$ as in [§3.1](#section-first-and-second-norms-at-fixed-cost). All constants in a common budget are independent of the pair. Put

$$
s=\lim_{K\to\infty}\sup_{{\mathcal C}}\inf_{\substack{1-FH\in I\\
                              H\in\mathcal A^m,\ {\left\|H\right\|_\infty}\le K}}{\left\|1-FH\right\|_\infty}.
$$

 Allow $+\infty$. For $0\le r<1$, use the following larger set of probabilities,

$$
\mathcal P_{I,r}=\left\{\nu:\left|\int h{\,d}\nu\right|\le r\int|h|{\,d}\nu
                                  \quad\text{for every }h\in I\right\}.
$$

 The disk version of this set for the ideal of functions vanishing at zero is $\mathcal L_r$. Let $dm$ be normalized circle measure. For $0<a<1$ put $P_a(\xi)=(1-a^2)/|1-a\xi|^2$ and define

<a id="equation-first-and-second-norms-at-fixed-cost-what-survives-a-change-of-norm"></a>

$$
{\mathcal D}(a,r)=\sup_{w\,dm\in\mathcal L_r}\exp\int P_a\log(w/P_a){\,d} m,
\tag{3.1.4}
$$

 where the supremum uses strictly positive trigonometric polynomials $w$.

<a id="theorem-limiting-errors-for-different-column-and-residual-norms"></a>

#### Theorem 3.1.2. Limiting errors for different column and residual norms

 For $1\le p<\infty,\ 1\le q\le\infty$,

<a id="equation-first-and-second-norms-at-fixed-cost-what-survives-a-change-of-norm-2"></a>

$$
\lim_{K\to\infty}\sup_{\substack{(F,I)\in{\mathcal C}\\ \nu\in\mathcal P_{I,r}}}
 \inf_{\substack{G\in\mathcal A^m\\\left\|G\right\|_{L^q(\nu)}\le K}}
        \int|1-FG|^p{\,d}\nu
   =\begin{cases}
        0 & s\le1,\\
        {\mathcal D}(1/s,r) & 1<s<\infty,\\
        1 & s=\infty.
     \end{cases}
\tag{3.1.5}
$$

 The answer is the same if one must choose a single algebra column with ${\left\|G\right\|_\infty}\le K$ for all the laws of each pair.

The formula concerns a power of the error. The disk constant is $1-a^2$ at $r=0$, and is one exactly when $r\ge a$. As $a\uparrow1$, its sharp power for each fixed $r<1$ is

<a id="equation-first-and-second-norms-at-fixed-cost-what-survives-a-change-of-norm-3"></a>

$$
1-\tfrac{2}{\pi}\arcsin r .
\tag{3.1.6}
$$

 See [§3.1(xii)](#subsection-first-and-second-norms-at-fixed-an-analytic-sector-and-a-matching-density) for bounds with explicit dependence on $r$. The proof of [(3.1.5)](#equation-first-and-second-norms-at-fixed-cost-what-survives-a-change-of-norm-2) occupies [§3.1(x)](#subsection-first-and-second-norms-at-fixed-an-extremal-problem-at-one-point) through [§3.1(xv)](#subsection-first-and-second-norms-at-fixed-matching-any-fixed-polynomial-law).

<a id="subsection-first-and-second-norms-at-fixed-a-first-norm-question-on-the-same-curves"></a>

### (ii) A first norm question on the same curves

Fix $m$ and $0<\delta\le1$, take $I=z{\mathcal A}$, and use *all* rows satisfying

<a id="equation-first-and-second-norms-at-fixed-cost-a-first-norm-question-on-the"></a>

$$
\delta\le|F(z,w)|\le1
                   \qquad ((z,w)\in\overline{\mathbb D}^{\,2}).
\tag{3.1.7}
$$

 An individual algebra inverse exists by the character description of the bidisk algebra. Indeed a character evaluates each coordinate in the closed disk, hence evaluates all polynomials and then all of ${\mathcal A}$. Denote the $s$ of [§3.1(i)](#subsection-first-and-second-norms-at-fixed-what-survives-a-change-of-norm) by $S_z$, and let $B_z^2=\lim_{K\to\infty}\sup_F E_{2,K}$.

Fix *any* $M(N)\ge1$ tending to infinity. For integers $N\ge2$ take positive trigonometric polynomials $\rho$ on $X$, of degrees below $N$ and at most $M(N)$ in each variable, satisfying

$$
1/M(N)\le\rho\le M(N),\qquad \rho\,dm_2\in\mathcal P_I ,
$$

 where $m_2$ is product Haar probability. Set $\gamma_N(\xi)=(\xi^N,\xi^{N+1})$, $f=F\circ\gamma_N,\ w_N=\rho\circ\gamma_N$. Let $\mathcal A_N$ be the uniform closure on the circle of the span of $\xi^{Na+(N+1)b}$ for $a,b\ge0$ integers.

<a id="criterion-a-first-norm-criterion-on-semigroup-curves"></a>

#### Criterion 3.1.3. A first-norm criterion on semigroup curves

 In this class

<a id="equation-first-and-second-norms-at-fixed-cost-a-first-norm-question-on-the-2"></a>

$$
B_z^2=\lim_{K\to\infty}\ \sup_{N,F,\rho}
     \inf_{\substack{g\in\mathcal A_N^m\\\int |g|w_N\,dm\le K}}
                         \int|1-fg| w_N{\,d} m .
\tag{3.1.8}
$$

 One may impose any fixed lower bound on $N$. The fixed-budget comparison [(3.1.2)](#equation-first-and-second-norms-at-fixed-cost-2) holds after taking suprema on the same curves.

The reductions in [§3.1(xvi)](#subsection-first-and-second-norms-at-fixed-curves-and-columns-of-unbounded-degree) and [§3.1(xvii)](#subsection-first-and-second-norms-at-fixed-from-any-probability-to-a-polynomial-density) require no uniform tail estimate. Formula [(3.1.5)](#equation-first-and-second-norms-at-fixed-cost-what-survives-a-change-of-norm-2) gives $B_z=0$ exactly for $S_z\le1$. Strict inequality $S_z<1$ would give a common inverse bound by division by $FH$, and then $S_z=0$. The equality case $S_z=1$ under failure remains separate.

**Example of [(3.1.2)](#equation-first-and-second-norms-at-fixed-cost-2).** A first norm error at most $\varepsilon^2/2$ uniformly at budget $K$ would give quadratic error in norm at most $\varepsilon$ uniformly at budget $2K/\varepsilon^2$. Both budgets precede the choice of weight and degree.

<a id="subsection-first-and-second-norms-at-fixed-two-variations-of-the-constrained-column"></a>

### (iii) Two variations of the constrained column

Fix $t>0$, abbreviate $C=C(t)$, $\lambda=C^{-1/2}$, and write $R=1-FY$. The majorants in $C(X,{\mathbb R})$ of $c_Y=|R|^2+t|Y|^2$ for feasible $Y$ form a convex set. Separate this set from the open convex set of functions strictly below $C$. Upward closure gives a positive separating functional, which can be normalized to a probability $\sigma$. Testing constants below $C$ and taking near minimizers shows

$$
\inf_{1-FY\in I}\int c_Y{\,d}\sigma=C .
$$

 For $Y_n$ with $\sup_X c_{Y_n}\to C$, use the parallelogram identity at feasible midpoints. The columns are Cauchy in $L^2(\sigma)$, as are $R_n=1-FY_n$. Denote their limits by $Y,R$. Then $|R|^2+t|Y|^2=C$ almost everywhere, by the upper bound and equality of the integral.

Write $\mathcal H_\sigma=\overline{\mathcal A}^{L^2(\sigma)}$, $\mathcal J_\sigma=\overline I^{L^2(\sigma)}$. The limits are bounded multipliers on both closures, by approximation on algebra inputs and then density. Also $R\mathcal H_\sigma\subset\mathcal J_\sigma$.

For algebra columns $D$ with $FD\in I$, vary $Y_n$ by arbitrary complex multiples of $D$ and pass to the limit. We get

$$
\int \bar RFD{\,d}\sigma=t\int Y^*D{\,d}\sigma .
$$

 This persists on the second norm closure of such variations. First take $D=G-YFG$ for an algebra column $G$, using $Y_n$ first to see admissibility. Since $FD=RFG$, the left side after moving the $YFG$ term is $C\int FG{\,d}\sigma$. Next take $D=hY$ for $h\in I$. With $v=\lambda\sqrt t\,Y,\ W=\lambda R$, the two identities become

<a id="equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column"></a>

$$
\begin{aligned}
  \int FG{\,d}\sigma&=\lambda\sqrt t\int v^*G{\,d}\sigma
                           &&(G\in\mathcal H_\sigma^m),
\end{aligned}
\tag{3.1.9}
$$

<a id="equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column-2"></a>

$$
\begin{aligned}
  \int h{\,d}\sigma&=\lambda\int\bar W h{\,d}\sigma
                           &&(h\in\mathcal J_\sigma).
\end{aligned}
\tag{3.1.10}
$$

 Here density gives the indicated test spaces. We also have

<a id="equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column-3"></a>

$$
|v|^2+|W|^2=1,\qquad Fv=\sqrt t(\lambda-W),\qquad W\in\mathcal J_\sigma.
\tag{3.1.11}
$$

<a id="subsection-first-and-second-norms-at-fixed-the-constant-vector-suffices"></a>

### (iv) The constant vector suffices

For any probability $\rho$ on $X$, use the closures $\mathcal H_\rho,\mathcal J_\rho$ of [§3.1(iii)](#subsection-first-and-second-norms-at-fixed-two-variations-of-the-constrained-column). In $\mathcal H_\rho$ let $Q_\rho$ project orthogonally onto $\mathcal J_\rho$, and put $P_\rho=1-Q_\rho$. Write $M_F:\mathcal H_\rho^m\to\mathcal H_\rho$ for multiplication and $A_\rho=M_F M_F^*$.

The sharp lower bound is

<a id="equation-first-and-second-norms-at-fixed-cost-the-constant-vector-suffices"></a>

$$
C(t)^{-1}
    =\inf_{\rho,\ x\in\mathcal H_\rho,\ {\left\|x\right\|}=1}
                 \langle(A_\rho/t+Q_\rho)x,x\rangle .
\tag{3.1.12}
$$

 Indeed $[M_F/\sqrt t,Q_\rho]$ has right inverses $x\mapsto(\sqrt t\,Y_nx,R_nx)$ with squared norms at most $\sup_X c_{Y_n}$. This follows from $R_n\in I$. Apply adjoints, then pass to the limit to obtain the lower bound. At the law $\sigma$ of [§3.1(iii)](#subsection-first-and-second-norms-at-fixed-two-variations-of-the-constrained-column), [(3.1.9)](#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column) and [(3.1.10)](#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column-2) give

$$
M_F^*1=\lambda\sqrt t\,v,\qquad Q_\sigma 1=\lambda W.
$$

 Thus equality holds for $x=1$ by [(3.1.11)](#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column-3). The minimizing probability may depend on the parent and on $t$.

**A second scalar formula.** For $p_\rho=\left\|M_F^*1\right\|^2$ and $r_\rho=\left\|P_\rho1\right\|^2$, [(3.1.12)](#equation-first-and-second-norms-at-fixed-cost-the-constant-vector-suffices) yields

<a id="equation-first-and-second-norms-at-fixed-cost-the-constant-vector-suffices-2"></a>

$$
b(t)=\max_{\rho}(r_\rho-p_\rho/t)_+ .
\tag{3.1.13}
$$

 Here $p_\rho>0$ by the fixed inverse. The variables have the representations

$$
\begin{aligned}
     p_\rho&=\sup_{G\in\mathcal A^m}\int(2{\operatorname{Re}} FG-|G|^2){\,d}\rho,\\
     r_\rho&=\inf_{h\in I}\int|1-h|^2{\,d}\rho .
 \end{aligned}
$$

 Complete the square for the first and project for the second. They are respectively lower and upper semicontinuous in the weak topology of probabilities. In particular the maximum in [(3.1.13)](#equation-first-and-second-norms-at-fixed-cost-the-constant-vector-suffices-2) also follows from compactness.

**Direction of the projections.** $P_\rho$ measures the part perpendicular to the ideal. The test $1\in P_\rho\mathcal H_\rho$ is equivalent to $\rho\in\mathcal P_I$. In [(3.1.12)](#equation-first-and-second-norms-at-fixed-cost-the-constant-vector-suffices) and [(3.1.13)](#equation-first-and-second-norms-at-fixed-cost-the-constant-vector-suffices-2) the law itself is unrestricted.

<a id="subsection-first-and-second-norms-at-fixed-a-supporting-vector-for-the-budget"></a>

### (v) A supporting vector for the budget

The Hilbert space distance from 1 to the closure of the image under $M_F$ of the ball of radius $L$ equals

$$
\sup_{{\left\|x\right\|}\le1}
               \big({\operatorname{Re}}\langle1,x\rangle-L{\left\|M_F^*x\right\|}\big).
$$

 This is the separating hyperplane formula, or follows by using the unit direction from the nearest point to 1 for a positive distance. Density and rescaling give the same distance with algebra columns. For $\nu\in\mathcal P_I$, $1=P_\nu1$, so ${\operatorname{Re}}\langle1,x\rangle\le{\left\|P_\nu x\right\|}$. By homogeneity and [(3.1.12)](#equation-first-and-second-norms-at-fixed-cost-the-constant-vector-suffices),

<a id="equation-first-and-second-norms-at-fixed-cost-a-supporting-vector-for-the-budget"></a>

$$
\begin{aligned}
   E_{2,L}&\le\sup_{\rho,\ {\left\|x\right\|}=1}
                     ({\left\|P_\rho x\right\|}-L{\left\|M_F^*x\right\|})_+^2\\
           &=\sup_{t>0} b(t)(1-tL^2)_+ .
 \end{aligned}
\tag{3.1.14}
$$

 In fact for $r,p\ge0,\ p>0$, the supremum of $(r-p/t)_+(1-tL^2)_+$ is $(\sqrt r-L\sqrt p)_+^2$, attained in the positive case at $t=\sqrt{p/r}/L$. Use [(3.1.12)](#equation-first-and-second-norms-at-fixed-cost-the-constant-vector-suffices) and exchange the two suprema.

For the reverse bound [(3.1.13)](#equation-first-and-second-norms-at-fixed-cost-the-constant-vector-suffices-2) allows $x=1$ in [(3.1.14)](#equation-first-and-second-norms-at-fixed-cost-a-supporting-vector-for-the-budget). Fix $\rho$ with $r_\rho>0$. Then $u=P_\rho1$ gives $\nu=|u|^2\rho/r_\rho\in\mathcal P_I$ since $Iu\subset\mathcal J_\rho$. For a feasible $G$ at $\nu$, pair $u(1-FG)/\sqrt{r_\rho}$ with 1 at $\rho$. In fact $\int u{\,d}\rho=r_\rho$ and $\left\|uG\right\|_{L^2(\rho)}\le L\sqrt{r_\rho}$, so the error has lower bound

$$
\frac{{\operatorname{Re}}\int u(1-FG){\,d}\rho}{\sqrt{r_\rho}}
             \ge \sqrt{r_\rho}-L\sqrt{p_\rho} .
$$

 We have proved [(3.1.1)](#equation-first-and-second-norms-at-fixed-cost) and

<a id="equation-first-and-second-norms-at-fixed-cost-a-supporting-vector-for-the-budget-2"></a>

$$
E_{2,L}^{1/2}=\max_\rho
                        (\sqrt{r_\rho}-L\sqrt{p_\rho})_+ .
\tag{3.1.15}
$$

Let $\mathfrak m_F$ be the infimum uniform inverse norm. Since $I$ is proper, ${\left\|1-R\right\|_\infty}\ge1$ for $R\in I$, by the geometric series. Thus $t\le C(t)\le t\mathfrak m_F^2$, and $C(t)\le C(t')\le(t'/t)C(t)$ for $t'\ge t$. Hence $t_0$ exists in $(0,1]$, and [(3.1.1)](#equation-first-and-second-norms-at-fixed-cost) gives $E_{2,L}=0$ exactly for $L\ge1/\sqrt{t_0}$. The zero error case is justified in [§3.1(vi)](#subsection-first-and-second-norms-at-fixed-from-a-small-residual-to-an-exact-column).

<a id="subsection-first-and-second-norms-at-fixed-from-a-small-residual-to-an-exact-column"></a>

### (vi) From a small residual to an exact column

For a fixed law, vanishing distance at budget $L$ gives an exact solution in the closed Hilbert ball. Indeed a sequence of feasible columns with residual tending to zero has a weakly convergent subsequence. The weak limit solves the equation and has norm at most $L$. Conversely such a limit solution gives distance zero by density with slack.

The infimum norm over exact algebra solutions equals the minimum in the closure. For an individual inverse $J\in\mathcal A^m$ and algebra approximants $G_n$ to a solution, use the exact columns

$$
G_n+J(1-FG_n).
$$

 The correction tends to zero in the second norm at this law. No common bound on $J$ is used. Thus the least $L^2$ for which $E_{2,L}=0$ is the first expression in [(3.1.3)](#equation-first-and-second-norms-at-fixed-cost-3).

**A useful elementary minimax argument.** Let the measures vary in a nonempty compact convex set, and the competitors in a convex set. Suppose the payoff is continuous affine in the measure and convex in the competitor. For a level $c$ strictly above the supremum of the infima, finitely many competitors cover the measures by their open sets of payoff below $c$. The compact convex set of their payoff vectors misses the closed orthant $[c,\infty)^n$.

Strict separation therefore gives nonnegative weights of sum one for which the weighted payoff is uniformly below $c$. By convexity the corresponding convex combination is a common competitor below $c$. This proves equality of the two orders.

Apply this to the affine space of exact algebra inverses, the payoff $\int |G|^2{\,d}\nu$, and the weakly compact convex set $\mathcal P_I$, proving the second equality in [(3.1.3)](#equation-first-and-second-norms-at-fixed-cost-3). The law set is nonempty. Indeed $c+h\mapsto c$ on the constants plus $I$ has norm one, by properness. A norm-preserving extension to $C(X)$ is positive because its norm equals its value at one.

**Threshold.** Formula [(3.1.3)](#equation-first-and-second-norms-at-fixed-cost-3) shows that a common exact quadratic bound across a family is equivalent to $C(t)\le1$ for all its pairs at some fixed $t>0$. A bound on the limit as $t\downarrow0$ need not supply such a $t$ by this argument.

<a id="subsection-first-and-second-norms-at-fixed-one-column-for-all-exact-moment-laws"></a>

### (vii) One column for all exact moment laws

Define the worst penalized cost

$$
L(\alpha)=\sup_{\nu\in\mathcal P_I}\inf_{G\in\mathcal A^m}
           \int(|1-FG|^2+\alpha|G|^2){\,d}\nu,\qquad \alpha\ge0 .
$$

 The two orders agree by [§3.1(vi)](#subsection-first-and-second-norms-at-fixed-from-a-small-residual-to-an-exact-column). We show directly that

<a id="equation-first-and-second-norms-at-fixed-cost-one-column-for-all-exact-moment"></a>

$$
L(t b(t))=b(t).
\tag{3.1.16}
$$

 When $C(t)\le1$, use the individual inverse. Now fix $t$ with $C(t)>1$ and write $\lambda=C(t)^{-1/2}<1,\ b=1-\lambda^2$.

**The upper bound.** For any $0<\ell<\lambda$ choose a feasible algebra column $Y$ with $\sup c_Y\le\ell^{-2}$. Put

$$
V=\ell\sqrt t\,Y,\quad T=\ell(1-FY),\quad U=1-\ell T,\quad d=1-\ell^2 .
$$

 Thus $T\in I,\ |V|^2+|T|^2\le1,\ FV=\sqrt t(\ell-T)$, and $U^{-1}\in{\mathcal A}$. For $G=\ell V/(\sqrt t\,U)$,

<a id="equation-first-and-second-norms-at-fixed-cost-one-column-for-all-exact-moment-2"></a>

$$
1-FG=d/U,\qquad
   |1-FG|^2+td|G|^2\le d\,{\operatorname{Re}}\frac{1+\ell T}{1-\ell T}.
\tag{3.1.17}
$$

 To check the inequality multiply by $|U|^2$. The two sides become $d^2+d\ell^2|V|^2$ and $d(1-\ell^2|T|^2)$. The real part of the fraction integrates to one for every $\nu\in\mathcal P_I$, since the fraction minus one belongs to $I$. Therefore the cost at penalty $tb<td$ is at most $d$ for every such law. Let $\ell\uparrow\lambda$.

**A first norm version.** In the same notation,

$$
G_1=\frac{\ell V(U+d)}{\sqrt t\,U^2},
                  \qquad 1-FG_1=d^2/U^2 .
$$

 Here $d/|U|\le1+\ell$, so ${\left\|G_1\right\|_\infty}\le3/[\sqrt t\,(1-\lambda)]$. By [(3.1.17)](#equation-first-and-second-norms-at-fixed-cost-one-column-for-all-exact-moment-2) the mean absolute error is at most $d$ at every law. Taking the infimum at this budget gives $E_{1,3/[\sqrt t\,(1-\lambda)]}\le b$.

<a id="subsection-first-and-second-norms-at-fixed-how-the-extremal-law-changes"></a>

### (viii) How the extremal law changes

Continue to assume $C(t)>1$, and use $\sigma,v,W$ from [(3.1.9)](#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column)–[(3.1.11)](#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column-3). Put

$$
u=1-\lambda W,\quad \beta=\int |u|^2{\,d}\sigma,\qquad
                              {\,d}\nu=|u|^2{\,d}\sigma/\beta .
$$

 Since $u=P_\sigma1$, the argument in [§3.1(v)](#subsection-first-and-second-norms-at-fixed-a-supporting-vector-for-the-budget) gives $\nu\in\mathcal P_I$. Also

<a id="equation-first-and-second-norms-at-fixed-cost-how-the-extremal-law-changes"></a>

$$
\beta=\int u{\,d}\sigma=b+\lambda^2\int|v|^2{\,d}\sigma,\qquad
   \frac{(1-\lambda)^2}{\beta}\le\frac{d\nu}{d\sigma}
                    \le\frac{(1+\lambda)^2}{\beta}.
\tag{3.1.18}
$$

 Indeed $\beta=1-\lambda^2\int|W|^2{\,d}\sigma$. Both analytic closures have the same elements. Their ideal closures agree as well. The inverse $u^{-1}$ acts on these spaces by the uniformly convergent geometric series.

**The lower bound in [(3.1.16)](#equation-first-and-second-norms-at-fixed-cost-one-column-for-all-exact-moment).** In the analytic closure set

$$
G_*=\frac{\lambda v}{\sqrt t\,u},\qquad
                             H=1-FG_*=\frac b u.
$$

 For every analytic column $J$ in that closure, [(3.1.9)](#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column) gives the normal equation

$$
\begin{aligned}
  \int\bar H FJ{\,d}\nu
     &=\frac b\beta\int u FJ{\,d}\sigma
       =\frac{b\lambda\sqrt t}{\beta}\int u v^*J{\,d}\sigma\\
     &=tb\int G_*^*J{\,d}\nu .
 \end{aligned}
$$

 Expanding the squared cost at $G_*+J$ shows minimality. Its value at $G_*$ is

$$
\frac{b^2+b\lambda^2\int|v|^2{\,d}\sigma}{\beta}=b .
$$

 Approximation by algebra columns proves [(3.1.16)](#equation-first-and-second-norms-at-fixed-cost-one-column-for-all-exact-moment), and the law $\nu$ attains that worst value.

The ratio in [(3.1.18)](#equation-first-and-second-norms-at-fixed-cost-how-the-extremal-law-changes) is exact. Its bounds are uniform when $\lambda$ stays away from one. The argument for the equality case of [(3.1.5)](#equation-first-and-second-norms-at-fixed-cost-what-survives-a-change-of-norm-2) uses a different upper estimate ([§3.1(xiii)](#subsection-first-and-second-norms-at-fixed-upper-estimates-for-one-common-column)).

<a id="subsection-first-and-second-norms-at-fixed-a-bounded-test-for-the-mean-absolute-error"></a>

### (ix) A bounded test for the mean absolute error

For the same $\nu$ at $C(t)>1$, let $Z=u/\bar u$. It has modulus one. The square of $u$ can be used as a multiplier in [(3.1.9)](#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column), giving for every algebra column $G$

<a id="equation-first-and-second-norms-at-fixed-cost-a-bounded-test-for-the-mean"></a>

$$
\left|\int ZFG{\,d}\nu\right|
   =\frac{\lambda\sqrt t}{\beta}\left|\int u^2v^*G{\,d}\sigma\right|
   \le\lambda\sqrt t\int |G|{\,d}\nu .
\tag{3.1.19}
$$

 Next $u=b+\lambda Fv/\sqrt t$ by [(3.1.11)](#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column-3). Multiply by $u$ and use [(3.1.9)](#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column) with $uv$, then apply [(3.1.18)](#equation-first-and-second-norms-at-fixed-cost-how-the-extremal-law-changes), to obtain

$$
\int u^2{\,d}\sigma=b\beta+\lambda^2\int u|v|^2{\,d}\sigma .
$$

 Consequently

<a id="equation-first-and-second-norms-at-fixed-cost-a-bounded-test-for-the-mean-2"></a>

$$
{\operatorname{Re}}\int Z{\,d}\nu\ge b+
       \frac{\lambda^2(1-\lambda)}{\beta}\int |v|^2{\,d}\sigma
       \ge b.
\tag{3.1.20}
$$

 Testing $1-FG$ on $Z$ for every $G$ in the first norm ball of radius $K$ yields

<a id="equation-first-and-second-norms-at-fixed-cost-a-bounded-test-for-the-mean-3"></a>

$$
E_{1,K}\ge (b(t)-\lambda\sqrt t K)_+ .
\tag{3.1.21}
$$

 In [(3.1.1)](#equation-first-and-second-norms-at-fixed-cost) only $t<L^{-2}$ with $C(t)>1$ can contribute. On this range [(3.1.21)](#equation-first-and-second-norms-at-fixed-cost-a-bounded-test-for-the-mean-3) gives $b(t)\le E_{1,K}+K/L$, proving [(3.1.2)](#equation-first-and-second-norms-at-fixed-cost-2).

**A consequence without any moment error.** For each pair, Cauchy–Schwarz and feasibility imply $E_{1,K}\le E_{2,K}^{1/2}$. Hence vanishing of either worst error in the budget limit is equivalent to vanishing of the other. Equality of their limits, even if positive, will follow from [(3.1.5)](#equation-first-and-second-norms-at-fixed-cost-what-survives-a-change-of-norm-2).

**Why the phase matters.** Reweighting by $|u|^2$ creates a law satisfying the exact moments. Multiplying that law by $Z$ replaces the weight by the analytic square $u^2$ up to normalization. This permits [(3.1.9)](#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column) to test a column controlled only in first norm.

<a id="subsection-first-and-second-norms-at-fixed-an-extremal-problem-at-one-point"></a>

### (x) An extremal problem at one point

Here $\mathcal L_r$ consists of circle probabilities $\pi$ satisfying

$$
|\int \xi f(\xi){\,d}\pi|\le r\int|f|{\,d}\pi
                           \qquad(f\in A({\mathbb D})).
$$

 This is a compact convex family by testing continuous functions in all phases. For every $1\le p<\infty$ and $0<a<1$,

<a id="equation-first-and-second-norms-at-fixed-cost-an-extremal-problem-at-one-point"></a>

$$
{\mathcal D}(a,r)=\inf_{\substack{U\in A({\mathbb D})\\ U(a)=1}}
             \ \sup_{\pi\in\mathcal L_r}\int|U|^p{\,d}\pi .
\tag{3.1.22}
$$

 The order on the right can be reversed by [§3.1(vi)](#subsection-first-and-second-norms-at-fixed-from-a-small-residual-to-an-exact-column).

**Positive polynomial laws.** First take $\pi=w\,dm$ as in [(3.1.4)](#equation-first-and-second-norms-at-fixed-cost-what-survives-a-change-of-norm), and let $c_w$ denote its exponential there. By submean for $\log|U|$ at $a$ and the arithmetic-geometric mean inequality for the probability $P_a\,dm$,

$$
\log\int|U|^p w{\,d} m
       \ \ge\int P_a\log(|U|^p w/P_a){\,d} m\ \ge \log c_w .
$$

 The lower bound applies more generally if $\log w$ is integrable. For a polynomial law write $w=|d|^2$ with $d$ a polynomial having no zeros on the closed disk. This follows by pairing the reciprocal conjugate roots of the Laurent polynomial, choosing all outside roots and fixing the positive scalar factor. Since $\exp(-\int P_a\log P_a{\,d} m)=1-a^2$, harmonic integration of $\log|d|$ gives $c_w=(1-a^2)|d(a)|^2$. The zero-free function

$$
U(x)=\left(\frac{c_w(1-a^2)}
                           {(1-ax)^2d(x)^2}\right)^{1/p}
$$

 has modulus one at $a$ and attains the lower bound after a constant rotation. Fractional powers here and below use analytic logarithms.

**Approximation of the measures.** To see that such laws suffice after the order is reversed, start from any $\pi$. Mix in a fraction $\eta>0$ of Haar to obtain $\pi_\eta$, then convolve with circle Fejér kernels. Both operations preserve $\mathcal L_r$ by rotation and convexity. The remaining detail is to control competitors varying with the convolution.

<a id="subsection-first-and-second-norms-at-fixed-why-smoothing-preserves-the-supremum"></a>

### (xi) Why smoothing preserves the supremum

Write $D(\pi)=\inf_{U(a)=1}\int |U|^p{\,d}\pi$, with disk algebra competitors. Then $D(\pi_\eta)\ge(1-\eta)D(\pi)$. After convolution with the kernel $\Phi_n$, choose $U_n$ with payoff within $1/n$ of the new infimum. The mixed densities are at least $\eta$, so

$$
\int|U_n|^p{\,d} m\le(1+1/n)/\eta
$$

 by the constant competitor. The Cauchy formula therefore bounds $|U_n(e^{i\alpha}a)-1|$ by $C(a,\eta)|\alpha|$. Homogeneity gives

$$
\int |U_n(e^{i\alpha}\xi)|^p{\,d}\pi_\eta(\xi)
            \ge |U_n(e^{i\alpha}a)|^p D(\pi_\eta).
$$

 Average in $\alpha$ with $\Phi_n$, first keeping $\eta$ fixed. The lower limit is at least $D(\pi_\eta)$. Then let $\eta\downarrow0$. The convolved laws are strictly positive polynomial laws, proving [(3.1.22)](#equation-first-and-second-norms-at-fixed-cost-an-extremal-problem-at-one-point).

**The endpoints in $r$.** We have

$$
1-a^2\le{\mathcal D}(a,r)\le1,\qquad {\mathcal D}(a,0)=1-a^2 .
$$

 Use Haar and the constant competitor. At $r=0$ the moments force Haar. For $r\ge a$, the law $P_a\,dm$ belongs to $\mathcal L_r$ by evaluation and submean, so ${\mathcal D}(a,r)=1$. If $r<a$, [(3.1.22)](#equation-first-and-second-norms-at-fixed-cost-an-extremal-problem-at-one-point) at $p=2$ with $U(x)=1+\varepsilon(x-a)$ gives an upper bound of $1+2\varepsilon(r-a)+4\varepsilon^2<1$ for small positive $\varepsilon$.

**A disk multiplier.** For $w$ as in [(3.1.4)](#equation-first-and-second-norms-at-fixed-cost-what-survives-a-change-of-norm), apply Hahn–Banach to the integral functional of norm at most $r$ on $\xi A({\mathbb D})$ in $L^1(w\,dm)$. There is a function $v_0$ with $|v_0|\le r$ such that

$$
\int \xi f(1-v_0)w{\,d} m=0
                                      \qquad (f\in A({\mathbb D})).
$$

 Thus the Poisson extension $D$ of $(1-v_0)w$ is bounded analytic, since the negative Fourier coefficients vanish. With $w^h$ the harmonic extension,

<a id="equation-first-and-second-norms-at-fixed-cost-why-smoothing-preserves-the-supremum"></a>

$$
|D(x)-w^h(x)|\le r w^h(x)\quad (x\in{\mathbb D}).
\tag{3.1.23}
$$

<a id="subsection-first-and-second-norms-at-fixed-an-analytic-sector-and-a-matching-density"></a>

### (xii) An analytic sector and a matching density

Let $0<r<1,\ \phi=\arcsin r$, and $\theta=2\phi/\pi$. Define

$$
U_0=(1-a^2)\left(\frac{1+a}{1-a}\right)^\theta .
$$

<a id="proposition-two-sided-estimates-for-the-sector-cost"></a>

#### Proposition 3.1.4. Two-sided estimates for the sector cost

 For $0<a<1$,

<a id="equation-first-and-second-norms-at-fixed-cost-an-analytic-sector-and-a-matching"></a>

$$
\sqrt{1-r^2}\,U_0 \le{\mathcal D}(a,r)
                  \le\min\{1,\tfrac{1+r}{1-r}U_0\}.
\tag{3.1.24}
$$

 This proves [(3.1.6)](#equation-first-and-second-norms-at-fixed-cost-what-survives-a-change-of-norm-3) for fixed $r$. The constants in [(3.1.24)](#equation-first-and-second-norms-at-fixed-cost-an-analytic-sector-and-a-matching) deteriorate as $r\uparrow1$. For $r=0$ the bounds coincide.

**Upper bound.** By [(3.1.23)](#equation-first-and-second-norms-at-fixed-cost-why-smoothing-preserves-the-supremum), $D$ lies in $|\arg D|\le\phi$, using the tangent from zero to the disk of radius $r$ centered at 1. Also ${\operatorname{Re}} D\ge(1-r)\min w>0$. Harmonic integration of the bounded $\log|D|$ gives

$$
\exp\int P_a\log w{\,d} m\le |D(a)|/(1-r).
$$

 Now $T=D^{1/\theta}$ has nonnegative real part. Schwarz applied to $(T-T(0))/(T+\overline{T(0)})$ gives $|T(a)|\le(1+a)|T(0)|/(1-a)$ unless $T$ is a purely imaginary constant, where that bound is immediate. Raise to $\theta$, use $|D(0)|\le1+r$, and multiply by $1-a^2$.

**Lower bound.** With the right half-plane branch put

$$
H(x)=((1+x)/(1-x))^\theta,\qquad w={\operatorname{Re}} H=\cos\phi\,|H|
                               \quad\text{on }{\mathbb T}.
$$

 The radial limits converge in first norm, by domination by a constant times $|1-\xi|^{-\theta}$ for radii at least $1/2$. Thus $w\,dm$ is a probability. For $D=\cos^2\phi\,H$ one has $D/w=\cos\phi\, e^{\pm i\phi}$, giving $|D-w|=r w$ almost everywhere. Since $D$ annihilates $\xi A({\mathbb D})$ against Haar, $w\,dm\in\mathcal L_r$.

Here $\log w$ is integrable. Harmonic integration of $\log|1\pm\xi|$ gives $\exp\int P_a\log w{\,d} m=\cos\phi\, H(a)$. Apply the lower estimate of [§3.1(x)](#subsection-first-and-second-norms-at-fixed-an-extremal-problem-at-one-point) to this law in [(3.1.22)](#equation-first-and-second-norms-at-fixed-cost-an-extremal-problem-at-one-point). No boundedness or polynomial assumption on this particular density is needed.

<a id="subsection-first-and-second-norms-at-fixed-upper-estimates-for-one-common-column"></a>

### (xiii) Upper estimates for one common column

Assume $s<\infty$ and choose $s'>\max(1,s)$. At each pair take an algebra column $H$ of common uniform budget such that $W=(1-FH)/s'\in I$ has norm at most one. Put $a'=1/s'$. For $\nu\in\mathcal P_{I,r}$ take the image under $W$, then average the circle Poisson laws at the image points, using point masses on the circle itself. The resulting $\pi$ belongs to $\mathcal L_r$. Indeed for $f\in A({\mathbb D})$,

$$
\left|\int \xi f{\,d}\pi\right|
   =\left|\int W f(W){\,d}\nu\right|
   \le r\int|W f(W)|{\,d}\nu
   \le r\int|f|{\,d}\pi
$$

 by the ideal property and submean. Also $\int|U(W)|^p{\,d}\nu\le\int|U|^p{\,d}\pi$.

For any disk algebra $U$ with $U(a')=1$, use the column

$$
G=H\,V(W),\qquad V(x)=\frac{1-U(x)}{1-s'x}.
$$

 The singularity is removable. The residual is $U(W)$, and the uniform budget depends only on the chosen $s',U$ and the budget for $H$. If $s>1$, fix a near minimizer in [(3.1.22)](#equation-first-and-second-norms-at-fixed-cost-an-extremal-problem-at-one-point) at $a=1/s$, divide it by its value at $a'$ and let $s'\downarrow s$. This gives the upper bound. For $s=1$, [(3.1.22)](#equation-first-and-second-norms-at-fixed-cost-an-extremal-problem-at-one-point) and [(3.1.24)](#equation-first-and-second-norms-at-fixed-cost-an-analytic-sector-and-a-matching) directly give the upper bound tending to zero as $s'\downarrow1$. For $s<1$, take a common residual bound below one and divide by $FH$.

**The case $s=\infty$.** The zero column gives the upper bound. Here $\sup_{\mathcal C} C(t)=\infty$ for every $t>0$, since a finite supremum also bounds the feasible budget up to slack. Take pairs with $C(t)\to\infty$. By [(3.1.21)](#equation-first-and-second-norms-at-fixed-cost-a-bounded-test-for-the-mean-3), for every fixed $K$ the supremum of the mean absolute error at the first norm budget $K$ equals one. This holds on the smaller law class $\mathcal P_I$. Jensen proves the full lower bound for all $p,q$ in [(3.1.5)](#equation-first-and-second-norms-at-fixed-cost-what-survives-a-change-of-norm-2).

It remains to prove the lower bound for $1<s<\infty$. The pairs used in that proof can depend on the target accuracy. All moments in the constructed probabilities hold exactly in the stated inequalities.

<a id="subsection-first-and-second-norms-at-fixed-forcing-a-variable-onto-the-circle"></a>

### (xiv) Forcing a variable onto the circle

Suppose $1<s<\infty$, $a=1/s,\ b=1-a^2$. Choose $s_j\downarrow s$ strictly above $s$ with common budgets $K_j$ giving constrained residuals of norm at most $s_j$. Take $t_j\downarrow0$ with $\sqrt{t_j}K_j\to0$. The penalties at this scale satisfy

$$
s^2\le\sup_{\mathcal C} C(t_j)\le s_j^2+t_j K_j^2 .
$$

 For the lower bound a strict improvement would give a common budget with residual norm below $s$ by the term $t_j|Y|^2$. Choose pairs with $C(t_j)\to s^2$.

Use [(3.1.9)](#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column)–[(3.1.11)](#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column-3), [(3.1.18)](#equation-first-and-second-norms-at-fixed-cost-how-the-extremal-law-changes) at those pairs and suppress $j$ where convenient. Thus $\lambda\to a$. Write $R'=1-FH'\in I$ for a competitor from the budget $K_j$. We have

$$
\int R'{\,d}\sigma=1+o(1),\qquad
   \int \bar W R'{\,d}\sigma=\lambda^{-1}\int R'{\,d}\sigma=s+o(1).
$$

 The first assertion uses [(3.1.9)](#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column) and $\sqrt{t_j}K_j\to0$. The second uses [(3.1.10)](#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column-2), which is available for the comparison residual even though it need not minimize the penalty. Since ${\left\|R'\right\|_\infty}\le s_j$ and $|W|\le1$, Cauchy–Schwarz forces $\int|W|^2{\,d}\sigma\to1$. Consequently

$$
\int|v|^2{\,d}\sigma\to0,\qquad
             \beta\to b,\qquad \left\|R'-sW\right\|_{L^2(\sigma)}\to0 .
$$

 In particular $\int(1-|W|^2){\,d}\nu\to0$ by [(3.1.18)](#equation-first-and-second-norms-at-fixed-cost-how-the-extremal-law-changes). Also $\int W^k{\,d}\nu=0$ for all integers $k\ge1$, since $W^k\in\mathcal J_\nu$. Every weak limit of the image probabilities on the closed disk is supported on the circle and has Haar moments. Hence

<a id="equation-first-and-second-norms-at-fixed-cost-forcing-a-variable-onto-the-circle"></a>

$$
W_*\nu\longrightarrow dm,\qquad
  Y_0=\frac{d\sigma}{d\nu}=\frac{\beta}{|1-\lambda W|^2}
                  =\frac{b}{|1-aW|^2}+o(1) .
\tag{3.1.25}
$$

 The error in the density is uniform almost everywhere. Here $a<1$ is fixed. No such uniform comparison in a moving $a\uparrow1$ is required.

<a id="subsection-first-and-second-norms-at-fixed-matching-any-fixed-polynomial-law"></a>

### (xv) Matching any fixed polynomial law

Fix $w\,dm\in\mathcal L_r$ as in [(3.1.4)](#equation-first-and-second-norms-at-fixed-cost-what-survives-a-change-of-norm), use its harmonic extension $w^h$, and set ${\,d}\nu'=w^h(W){\,d}\nu$. This is a probability by the exact moments of $W$. It belongs to $\mathcal P_{I,r}$. Indeed for $0<\tau<1$, the power series for $D(\tau W)$ from [(3.1.23)](#equation-first-and-second-norms-at-fixed-cost-why-smoothing-preserves-the-supremum) acts on $\mathcal J_\nu$. Thus $\int hD(\tau W){\,d}\nu=0$ for $h\in I$. Use [(3.1.23)](#equation-first-and-second-norms-at-fixed-cost-why-smoothing-preserves-the-supremum) to bound $|\int h w^h(\tau W){\,d}\nu|$ by $r\int |h| w^h(\tau W){\,d}\nu$, then let $\tau\uparrow1$ by continuity of $w^h$.

Write $w=|d|^2$ as in [§3.1(x)](#subsection-first-and-second-norms-at-fixed-an-extremal-problem-at-one-point), and choose

$$
J(x)=\gamma\left(d(x)^2(1-ax)^2/b\right)^{1/p},
            \quad J(a)=1,\qquad Z=Y_0 J(W)/w^h(W).
$$

 Then $|\gamma|=c_w^{-1/p}$. From [(3.1.25)](#equation-first-and-second-norms-at-fixed-cost-forcing-a-variable-onto-the-circle) and Poisson evaluation of $J$, $\int Z{\,d}\nu'\to1$. By [(3.1.9)](#equation-first-and-second-norms-at-fixed-cost-two-variations-of-the-constrained-column) with the multiplier $J(W)$ and the positive minimum of $w$,

<a id="equation-first-and-second-norms-at-fixed-cost-matching-any-fixed-polynomial-law"></a>

$$
\left|\int ZFG{\,d}\nu'\right|
                   \le O_{a,w,p}(\sqrt{t_j})\int|G|{\,d}\nu' .
\tag{3.1.26}
$$

 The factor $J(W)$ preserves the analytic closure by uniform polynomial approximation.

If $p>1$, the limiting law of the disk variable at $\nu'$ is $w\,dm$, and the limiting modulus of the test as a function on the circle is $c_w^{-1/p}(P_a/w)^{1-1/p}$. All factors in [(3.1.25)](#equation-first-and-second-norms-at-fixed-cost-forcing-a-variable-onto-the-circle) are uniformly bounded for this fixed choice of $a,w,p$. Integration of the conjugate power gives $\left\|Z\right\|_{L^{p'}(\nu')}\to c_w^{-1/p}$. For $p=1$ use the pointwise bound

$$
|Z|\le c_w^{-1}\frac{\beta}{b}
      \frac{|1-aW|^2}{|1-\lambda W|^2}\frac{|d(W)|^2}{w^h(W)}
       \le (1+o(1))c_w^{-1}
$$

 by submean. Weak convergence alone would not suffice here.

For every fixed first norm budget, Hölder applied to $Z(1-FG)$ and [(3.1.26)](#equation-first-and-second-norms-at-fixed-cost-matching-any-fixed-polynomial-law) give a lower limit at least $c_w$ for the $p$-th power of the error. Take the supremum over $w$ and then the budget limit. This proves [(3.1.5)](#equation-first-and-second-norms-at-fixed-cost-what-survives-a-change-of-norm-2).

<a id="subsection-first-and-second-norms-at-fixed-curves-and-columns-of-unbounded-degree"></a>

### (xvi) Curves and columns of unbounded degree

Return to [§3.1(ii)](#subsection-first-and-second-norms-at-fixed-a-first-norm-question-on-the-same-curves) and $I=z{\mathcal A}$. At a fixed pair $F,K$ and $p=1,2$, let $e(\nu)$ be the infimum of $\left\|1-FG\right\|_{L^p(\nu)}$ at budget $\left\|G\right\|_{L^p(\nu)}\le K$ for algebra columns. Fix a strictly positive polynomial density $\rho$ as there, set $\tau_N=(\gamma_N)_*dm$, and write $\nu_N=\rho\tau_N$. Once $N$ exceeds both degrees, $\nu_N\in\mathcal P_I$, and

<a id="equation-first-and-second-norms-at-fixed-cost-curves-and-columns-of-unbounded-degree"></a>

$$
e(\nu_N)\to e(\rho m_2).
\tag{3.1.27}
$$

 Indeed the frequencies integrating nontrivially on $\tau_N$ form the line $\mathbb Z(N+1,-N)$. Every nonzero vector on it has one coordinate at most $-N$. Thus all analytic moments against $\rho\tau_N$ agree with those against $\rho m_2$. Weak convergence follows by testing fixed trigonometric polynomials. Test a fixed column with slack by rescaling to obtain the upper limit in [(3.1.27)](#equation-first-and-second-norms-at-fixed-cost-curves-and-columns-of-unbounded-degree).

For the other direction take a product Fejér kernel $\Phi_D$ of degree $D<N$ in both coordinates with $D\to\infty$, and put

$$
J(x)=\int\Phi_D(x/y)G(y){\,d}\tau_N(y).
$$

 Division is coordinatewise. The kernel has integral one for each $x$. Also $J$ is analytic. For an analytic monomial its retained frequencies differ from the monomial index by $k(N+1,-N)$. If $k\ne0$ one coordinate exceeds $D$. Use uniform approximation for the general case.

For $c=\min\rho$ put $a_D={\left\|\Phi_D*\rho-\rho\right\|_\infty}/c$ and

$$
e_D^p=c^{-1}\sup_y\int |F(x)-F(y)|^p\rho(x)\Phi_D(x/y){\,d} m_2(x).
$$

 Both errors tend to zero. Jensen gives $\left\|J\right\|_{L^p(\rho m_2)}\le(1+a_D)^{1/p}K$. Insert $F(y)$ in $F(x)J(x)$. The same estimate on the residual and Jensen on the difference give

$$
\left\|1-FJ\right\|_{L^p(\rho m_2)}
            \le(1+a_D)^{1/p}\left\|1-FG\right\|_{L^p(\nu_N)}+e_D K .
$$

 Divide $J$ by $(1+a_D)^{1/p}$ at extra cost at most $((1+a_D)^{1/p}-1)K$. This proves [(3.1.27)](#equation-first-and-second-norms-at-fixed-cost-curves-and-columns-of-unbounded-degree) uniformly over the choice of the moving feasible column at each $N$.

<a id="subsection-first-and-second-norms-at-fixed-from-any-probability-to-a-polynomial-density"></a>

### (xvii) From any probability to a polynomial density

To recover the supremum over all $\nu\in\mathcal P_I$ at fixed $F,K$, convolve $\nu$ with a continuous probability kernel $k$ supported in a neighborhood of radius $\eta$ of the identity. Write $\nu_0$ for this convolution. Mix it with a fraction $\eta\in(0,1)$ of product Haar. The resulting continuous density is bounded below by $\eta$. Convolve this mixture with a product Fejér kernel fine enough to obtain a positive polynomial density $\rho$ satisfying

$$
\rho m_2\ge(1-\eta)^2\nu_0,\qquad
                                  \rho m_2\in\mathcal P_I .
$$

 The domination follows by uniform approximation of the mixture to error at most $\eta$ times its minimum. The moment condition persists by rotations and convexity.

Average any feasible column for $\rho m_2$ back to $\nu$ by $J(x)=\int G(xu)k(u){\,d} m_2(u)$, using only the supported kernel. This belongs to the algebra. With $A=(1-\eta)^{-2/p}$, Jensen and the supported modulus of continuity $\omega_F(\eta)$ give

$$
\left\|J\right\|_{L^p(\nu)}\le AK,\qquad
 \left\|1-FJ\right\|_{L^p(\nu)}
      \le A\big(\left\|1-FG\right\|_{L^p(\rho m_2)}+\omega_F(\eta)K\big).
$$

 Indeed insert $F(xu)$ and use $|F(x)-F(xu)|\le\omega_F(\eta)$ on the support. Divide $J$ by $A$ for the exact budget, at cost at most $(A-1)K$. Let $\eta\downarrow0$. This works also at $p=1$ where a moving column could otherwise concentrate in the tail of a smoothing kernel.

**Order of choices.** Choose $N$ only after fixing $\rho$. All envelope bounds in [§3.1(ii)](#subsection-first-and-second-norms-at-fixed-a-first-norm-question-on-the-same-curves) then hold for sufficiently large $N$. On the curve the restrictions of algebra columns are uniformly dense in $\mathcal A_N^m$ because each allowed monomial lifts. Rescaling if needed preserves the infimum. With [(3.1.27)](#equation-first-and-second-norms-at-fixed-cost-curves-and-columns-of-unbounded-degree) this proves the supremum reduction for each $p,K,F$.

Now [(3.1.2)](#equation-first-and-second-norms-at-fixed-cost-2) transfers at fixed budgets by taking suprema. The two limiting powers coincide by [(3.1.5)](#equation-first-and-second-norms-at-fixed-cost-what-survives-a-change-of-norm-2) at $r=0$, proving [(3.1.8)](#equation-first-and-second-norms-at-fixed-cost-a-first-norm-question-on-the-2). No quantitative relation between the smoothing radius and the parent degree is used.

<a id="subsection-first-and-second-norms-at-fixed-what-would-settle-the-remaining-estimates"></a>

### (xviii) What would settle the remaining estimates

Write $C_*(t)=\sup_{{\mathcal C}} C(t)$. Across any of the families considered here,

$$
C_*(0+)=s^2 .
$$

 A common column budget bounds the upper limit up to the residual cost and $tK^2$. Conversely a finite uniform penalty value bounds the budget at that $t$ up to arbitrary positive slack. For [(3.1.7)](#equation-first-and-second-norms-at-fixed-cost-a-first-norm-question-on-the) and $I=z{\mathcal A}$ this gives the following implications.

**Approximation.** A proof that the right side of [(3.1.8)](#equation-first-and-second-norms-at-fixed-cost-a-first-norm-question-on-the-2) vanishes, including weights without a uniform tail estimate, gives $C_*(0+)\le1$. An explicit fixed-budget upper bound tending to zero would suffice by [(3.1.2)](#equation-first-and-second-norms-at-fixed-cost-2).

**Exact restricted division.** The stronger finite assertion $C_*(t)\le1$ at one $t>0$ is equivalent to a common exact quadratic bound in [(3.1.3)](#equation-first-and-second-norms-at-fixed-cost-3). This section does not deduce it from the limiting inequality.

**Full division.** If $C_*(t)<1$ at some $t>0$, then $S_z<1$ and uniform algebra division follows. The converse follows by using the exact inverses. Uniform algebra division for every fixed gap and length would give the bounded holomorphic theorem by dilating the data and taking a normal family limit of the columns. The exclusion of $S_z=1$ under failure remains open here.

**Relation to the curve test.** The argument extends [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice) and [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) to first norm budgets.

<a id="section-penalties-for-closed-ideals-and-estimates-of-projection-norms"></a>

## 3.2. Penalties for closed ideals and estimates of projection norms

For a row admitting an individual inverse, consider the least uniform value of $|1-FY|^2+t|Y|^2$ with residual in a proper closed ideal. The dependence on $t>0$ recovers both the error at a finite budget and the threshold for exact weighted division. The calculation for a slice extends to general ideals in [Proposition 3.2.3](#proposition-penalties-for-general-ideals-and-the-sharp-projection-bound). [Proposition 3.2.4](#proposition-general-ideals-and-a-sharp-power-for-moment-errors) treats the first-norm moment condition for families of such ideals.

<a id="theorem-first-norm-budgets-and-inexact-moments"></a>

### Theorem 3.2.1. First norm budgets and inexact moments

The gap and length on the parent stay **exactly** those of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies). This argument uses [(40.1.57)](harmonic-metrics-and-kernel-projections.md#equation-joint-tests-for-a-row-and-its-a-strictly-positive-testing-density-for) on an auxiliary row. It does not use analytic perturbations, the selection in [(40.1.39)](harmonic-metrics-and-kernel-projections.md#equation-stability-under-analytic-row-perturbations-choosing-the-rows), or a strict estimate at a smaller gap. The $p=2,r=0$ case with second norm budget is [(11.1.1)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-which-estimate-would-solve-the-problem).

<a id="part-first-norm-budgets-and-inexact-moments-the-formula"></a>

#### (i) The formula

Use the parent class $\delta\le |F|\le1$ on the whole closed bidisk, with fixed length $m$, and write $s=S_z(m,\delta)$. Let $0\le r<1$, $1\le p<\infty$, and let $\mathcal P_{z,r}$ consist of all torus probabilities satisfying

<a id="equation-first-norm-budgets-and-inexact-moments-the-formula"></a>

$$
\left|\int z h\,d\nu\right|
                       \le r\int|h|\,d\nu\qquad(h\in A).
\tag{3.2.1}
$$

 Here $A$ is the bidisk algebra. In particular $\mathcal P_{z,0}=\mathcal P_z$. Let $\mathcal L_r$ be the identical one-circle condition with $z$ replaced by the circle variable $\xi$ and $A$ by the disk algebra. With normalized Haar $dm$, $P_a(\xi)=(1-a^2)/|1-a\xi|^2$ for real $0<a<1$, put

<a id="equation-first-norm-budgets-and-inexact-moments-the-formula-2"></a>

$$
C(a,r)=\sup_{\substack{w\,dm\in\mathcal L_r\\
                 w>0\ {\rm trigonometric\ polynomial}}}
       \exp\int_{\mathbb T} P_a\log(w/P_a)\,dm .
\tag{3.2.2}
$$

 This is a disk constant with no reference to the parent.

For any column budget exponent $1\le q\le\infty$ we have

<a id="equation-first-norm-budgets-and-inexact-moments-the-formula-3"></a>

$$
\boxed{\quad
 \lim_{K\to\infty}\ \sup_{F,\nu\in\mathcal P_{z,r}}
       \inf_{\substack{G\in A^m\\ \|G\|_{L^q(\nu)}\le K}}
                   \int |1-FG|^p\,d\nu
   =
   \begin{cases}
          0,& s\le1,\\
          C(1/s,r),&s>1 .
   \end{cases}\quad}
\tag{3.2.3}
$$

 The same answer holds with the infimum taken **before** the supremum in the law, one common algebra column at each parent with uniform norm at most $K$. The left side uses the **power** of the residual norm.

In particular $C(a,0)=1-a^2$. Thus in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) it suffices to get arbitrarily small **first norm** residuals using a **first norm** column budget. The column can depend on the law. No quantitative conversion at the same finite budget is asserted. The limiting statement already gives a common uniformly bounded column at each prescribed accuracy if the first norm errors go to zero.

<a id="part-first-norm-budgets-and-inexact-moments-disk-minimax"></a>

#### (ii) Disk minimax

We first check

<a id="equation-first-norm-budgets-and-inexact-moments-disk-minimax"></a>

$$
C(a,r)=\inf_{u(a)=1}\ \sup_{\pi\in\mathcal L_r}
                                    \int |u|^p\,d\pi,
\tag{3.2.4}
$$

 using disk algebra $u$. The order can be exchanged as in [§2.6(ii)](duality-and-the-slice-norm.md#subsection-conditional-variance-and-the-half-radius-one-row-for-finitely-many-rotations). Indeed $\mathcal L_r$ is weakly compact and convex by testing continuous functions and all phases. Use a finite cover at any value strictly above the supremum of the infima, then separate the compact convex set of payoff vectors from the upper orthant at that value. The resulting convex combination of the finitely many functions still has value one at $a$, and convexity bounds its payoff.

For fixed $\pi=w\,dm$ as in [(3.2.2)](#equation-first-norm-budgets-and-inexact-moments-the-formula-2), Jensen for $\log |u|$ at $a$, followed by the arithmetic-geometric mean bound against $P_a\,dm$, gives the lower bound in [(3.2.2)](#equation-first-norm-budgets-and-inexact-moments-the-formula-2). Write $c_w$ for that exponential. Factor $w=|d|^2$ with $d$ a polynomial having no closed disk zeros, by pairing the roots in the positive trigonometric polynomial. Then the zero-free analytic function

$$
u(t)=\left(\frac{c_w(1-a^2)}
                         {(1-at)^2 d(t)^2}\right)^{1/p}
$$

 has $|u(a)|=1$ by harmonic integration of the logarithm, and attains the lower bound after a constant rotation.

These smooth laws suffice on the supremum side. For an arbitrary $\pi$ first mix in a fraction $\eta>0$ of Haar. The infimum of integrals decreases by at most the factor $1-\eta$ in the lower estimate. Convolve the mixture by Fejér kernels. Both operations preserve the condition in [(3.2.1)](#equation-first-norm-budgets-and-inexact-moments-the-formula) in the disk version, by rotation and convexity. For the smoothed laws, near minimizers have bounded $H^p$ norm in terms of $\eta$, since $u=1$ is feasible. Their values at $e^{it}a$ differ from 1 by at most $C(a,\eta)|t|$ by the disk Cauchy formula. For each rotation the original mixed-law integral of $|u(e^{it}\cdot)|^p$ is at least its original infimum times $|u(e^{it}a)|^p$, by homogeneity. Average over the kernels and then let $\eta\downarrow0$. This proves [(3.2.4)](#equation-first-norm-budgets-and-inexact-moments-disk-minimax) without a formula for a singular density.

The bounds $1-a^2\le C(a,r)\le1$ follow by using Haar and $u=1$. At $r=0$ only Haar is allowed, and $\exp(-\int P_a\log P_a)=1-a^2$. When $r\ge a$ one has $C=1$ by taking $P_a\,dm$ in [(3.2.4)](#equation-first-norm-budgets-and-inexact-moments-disk-minimax) and using evaluation at $a$. If $r<a$, testing [(3.2.4)](#equation-first-norm-budgets-and-inexact-moments-disk-minimax) at $p=2$ on $u(t)=1+\epsilon(t-a)$, for sufficiently small $\epsilon>0$, shows $C<1$.

<a id="part-first-norm-budgets-and-inexact-moments-upper-bound-including-the-endpoint"></a>

#### (iii) Upper bound, including the endpoint

At any $s'>\max(s,1)$ choose algebra $H$ at a common uniform budget so that $W=(1-FH)/s'\in zA$ is Schur. Let $a'=1/s'$. Push $\nu\in\mathcal P_{z,r}$ forward by $W$ and then to the unit circle by Poisson measure at the image, using point masses on the circle. The result belongs to $\mathcal L_r$. Indeed the numerator in [(3.2.1)](#equation-first-norm-budgets-and-inexact-moments-the-formula) on the circle is $|\int W h(W)d\nu|$. Apply [(3.2.1)](#equation-first-norm-budgets-and-inexact-moments-the-formula) to $(W/z)h(W)$, use $|W/z|\le1$ on the torus, and then use submean for $|h|$. Likewise $\int |u(W)|^p d\nu\le\int |u|^p d\pi$ for that circle law.

For any $u(a')=1$ put $L(t)=(1-u(t))/(1-s't)$ with the singularity removed. It is in the disk algebra. The column $G=H L(W)$ has residual $u(W)$ and a uniform budget independent of the law, with fixed $s',u$. For $s>1$ take a near minimizer in [(3.2.4)](#equation-first-norm-budgets-and-inexact-moments-disk-minimax) at $a=1/s$, divide it by its value at $a'$, and let $s'\downarrow s$. This proves the desired upper bound. If $s<1$ one can invert by division. If $s=1$, use $u(t)=(1-(a')^2)/(1-a't)$ and let $a'\uparrow1$. These functions are bounded by 2 and tend to zero uniformly away from 1. The compact family $\mathcal L_r$ has uniformly vanishing mass on shrinking arcs at 1. Indeed each member has zero atom there, by testing [(3.2.1)](#equation-first-norm-budgets-and-inexact-moments-the-formula) on $((1+t)/2)^n$ and using $r<1$. Weak compactness gives the uniform version by testing closed arcs. This settles the upper bound at equality.

<a id="part-first-norm-budgets-and-inexact-moments-obtaining-a-pointwise-first-norm-obstruction"></a>

#### (iv) Obtaining a pointwise first norm obstruction

Suppose $s>1$, set $a=1/s$, $b=1-a^2$. Choose $s_j\downarrow s$ from above and bounds $K_j$ such that any parent permits

$$
\|H_j\|_\infty\le K_j,\qquad
                   W_j=(1-FH_j)/s_j\in zA,\quad |W_j|\le1 .
$$

 Choose $\epsilon_j>0$ with $\epsilon_j K_j\to0$. For every $\epsilon_j$, the supremum over parents of the inverse cost of the augmented row $[F/\epsilon_j,z]$ is at least $s$. Otherwise its inverses would give a uniform budget on $G$ and a uniform strict improvement in $FG+z h=1,\ \|h\|_\infty<s$. Choose $F_j$ making this cost at least $s-o(1)$. By [(40.1.57)](harmonic-metrics-and-kernel-projections.md#equation-joint-tests-for-a-row-and-its-a-strictly-positive-testing-density-for) we can use probabilities $\sigma_j$ and rows $E_j$ and scalars $e_j$ with

<a id="equation-first-norm-budgets-and-inexact-moments-obtaining-a-pointwise-first-norm-obstruction"></a>

$$
\begin{gathered}
    (F_j-E_j)\sigma_j,\quad (z-e_j)\sigma_j
                              \text{ annihilating},\\
       |E_j|\le(a+o(1))\epsilon_j,\qquad |e_j|\le a+o(1)
                                             \quad\text{a.e.}
 \end{gathered}
\tag{3.2.5}
$$

 Only the original $F_j$ are used as parents.

Drop $j$. In $L^2(\sigma)$ write $x=P_{\overline{zA}}1$, $u=1-x$, $\beta=\|u\|^2$. Then $\|x\|\le a+o(1)$ by the second test in [(3.2.5)](#equation-first-norm-budgets-and-inexact-moments-obtaining-a-pointwise-first-norm-obstruction). The first gives $\int W\,d\sigma=a+o(1)$. Thus $\|W\|_2\to1$, and expanding the square gives

<a id="equation-first-norm-budgets-and-inexact-moments-obtaining-a-pointwise-first-norm-obstruction-2"></a>

$$
\|x-aW\|_2=o(1),\qquad \beta\longrightarrow b,\qquad
               d\nu=|u|^2d\sigma/\beta\in\mathcal P_z.
\tag{3.2.6}
$$

 For the last assertion use $z h u\in\overline{zA}$ and orthogonality. Also $\int(1-|W|^2)d\nu=o(1)$, since $|u|^2$ is within $o(1)$ in first norm of the bounded function $|1-aW|^2$. The pushforwards $W_*\nu$ tend weakly on the closed disk to Haar on the circle. In fact all nonconstant positive moments vanish by $W\in zA$.

Here is the additional step that permits **first norm** budgets. The square $u^2$ belongs to the $L^1(\sigma)$ closure of the algebra. Hence in the first identity of [(3.2.5)](#equation-first-norm-budgets-and-inexact-moments-obtaining-a-pointwise-first-norm-obstruction) we may multiply by $u^2/(1-aW)^2$, by approximation and the pointwise error estimate. It follows that

<a id="equation-first-norm-budgets-and-inexact-moments-obtaining-a-pointwise-first-norm-obstruction-3"></a>

$$
\begin{gathered}
      \int Y(F-E)G\,d\nu=0\quad(G\in A^m),\qquad
       Y=\frac{\beta}{(1-aW)^2}\frac{u}{\bar u}\quad(u\ne0),\\
           \|Y\|_\infty\le\frac{\beta}{(1-a)^2},\qquad
         \left\|Y-\frac{b}{|1-aW|^2}\right\|_{L^1(\nu)}=o(1).
 \end{gathered}
\tag{3.2.7}
$$

 Use zero at zeros of $u$. For the last estimate multiply through by $|u|^2/\beta$ and use $u=1-aW+o_{L^2(\sigma)}(1)$ together with [(3.2.6)](#equation-first-norm-budgets-and-inexact-moments-obtaining-a-pointwise-first-norm-obstruction-2). Only multiplying by the **first** power of the wandering vector can leave an unbounded functional on $L^1(\nu)$. Here the ratio of its two phases has unit modulus.

<a id="part-first-norm-budgets-and-inexact-moments-changing-the-phase-law-and-matching-the-disk-constant"></a>

#### (v) Changing the phase law and matching the disk constant

Fix $w\,dm\in\mathcal L_r$ as in [(3.2.2)](#equation-first-norm-budgets-and-inexact-moments-the-formula-2), and write $w^h$ for its Poisson extension, continuous through the circle. Let

$$
d\nu'=w^h(W)d\nu .
$$

 This is a probability since $\nu\in\mathcal P_z$ and $W\in zA$. It belongs to $\mathcal P_{z,r}$ **exactly**. To see this, [(3.2.1)](#equation-first-norm-budgets-and-inexact-moments-the-formula) on the circle and Hahn–Banach give a function $v$, $|v|\le r$, such that $\int \xi f(\xi)(1-v)w\,dm=0$ for all disk algebra $f$. The Poisson extension $D$ of $(1-v)w$ is bounded analytic, since all its negative coefficients vanish. At radius $0<t<1$, $|w^h(tW)-D(tW)|\le r w^h(tW)$. Also $D(tW)\in A$, so $\int z h D(tW)d\nu=0$. Let $t\uparrow1$ in the resulting inequality, using continuity of $w^h$. This avoids assuming boundary limits of $D$ on the physical law.

Write $w=|d|^2$ as before and take a zero-free disk algebra function

$$
J(t)=\gamma
             \left(\frac{d(t)^2(1-at)^2}{b}\right)^{1/p},
              \qquad J(a)=1,\quad |\gamma|=c_w^{-1/p}.
$$

 The modulus of $\gamma$ follows by harmonic integration. Use the functional with density $Z=Y J(W)/w^h(W)$ in the new probability. It satisfies

<a id="equation-first-norm-budgets-and-inexact-moments-changing-the-phase-law-and-matching"></a>

$$
\int Z\,d\nu'\longrightarrow1,\qquad
  \left|\int ZFG\,d\nu'\right|
      \le O_{a,w,p}(\epsilon_j)\|G\|_{L^1(\nu')},\qquad
             \limsup\|Z\|_{L^{p'}(\nu')}\le c_w^{-1/p},
\tag{3.2.8}
$$

 where $1/p+1/p'=1$. The first limit follows from [(3.2.6)](#equation-first-norm-budgets-and-inexact-moments-obtaining-a-pointwise-first-norm-obstruction-2)–[(3.2.7)](#equation-first-norm-budgets-and-inexact-moments-obtaining-a-pointwise-first-norm-obstruction-3) and Poisson evaluation of $J(a)$. The second follows from [(3.2.7)](#equation-first-norm-budgets-and-inexact-moments-obtaining-a-pointwise-first-norm-obstruction-3) with the analytic multiplier $J(W)$ and the positive minimum of $w$. For $p>1$ the last bound follows by the same weak limit, since on the circle the limiting modulus is $c_w^{-1/p}(P_a/w)^{1-1/p}$ and the limiting probability is $w\,dm$. For this use the boundedness of all the factors at the fixed $w,a,p$ and the first norm approximation in [(3.2.7)](#equation-first-norm-budgets-and-inexact-moments-obtaining-a-pointwise-first-norm-obstruction-3). For $p=1$ use instead the exact identity

$$
|Z|\le(\beta/b)c_w^{-1}
                                |d(W)|^2/w^h(W)
                   \le(\beta/b)c_w^{-1} ,
$$

 by submean, including points inside the disk. A weak limit of the phase alone would not justify an infinity norm estimate.

Apply Hölder to $Z(1-FG)$. At any fixed budget $K$ for the first norm of $G$ the lower limit of the infimum of the $p$-th power of the error is at least $c_w$, by [(3.2.8)](#equation-first-norm-budgets-and-inexact-moments-changing-the-phase-law-and-matching). Now take the supremum over the permitted fixed $w$, then the budget limit. This gives [(3.2.3)](#equation-first-norm-budgets-and-inexact-moments-the-formula-3) even with the weakest budget and completes the proof.

<a id="part-first-norm-budgets-and-inexact-moments-passing-to-with-first-norms"></a>

#### (vi) Passing to [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) with first norms

For clarity the version directly on the semigroups, with $r=0,\ p=q=1$, is

<a id="equation-first-norm-budgets-and-inexact-moments-passing-to-with-first-norms"></a>

$$
\lim_{K\to\infty}\sup_{N,F,\rho}
   \inf_{\substack{G\in A_{\Gamma_N}^m\\
              \int |G|p_N dm\le K}}
       \int |1-F(t^N,t^{N+1})G(t)|p_N(t)\,dm(t)
   =
    \begin{cases}0,&s\le1,\\1-s^{-2},&s>1,\end{cases}
\tag{3.2.9}
$$

 with $p_N(t)=\rho(t^N,t^{N+1})$, any prescribed divergent envelope and exactly the controls of [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice). One may require $N$ arbitrarily large. In particular the right side is $B_z^2$ in case of failure, including $s=1$.

Indeed all four transfer steps of that theorem work at the same fixed first norm budget. For a fixed positive polynomial $\rho$, the moments are unchanged by restriction to the curve for large $N$, and the upper limit follows by testing fixed columns with slack. In the reverse direction use the same product Fejér averaging into a polynomial $J$ of degrees less than $N$. Analyticity follows from the same frequency line. With $c=\min\rho$ and the same $a_D$ as in that proof, one has

$$
\|J\|_{L^1(\rho)}\le(1+a_D)K,\qquad
 \|1-FJ\|_{L^1(\rho)}
       \le(1+a_D)\|1-FG\|_{L^1(\rho\,d\tau_N)}+e_D K ,
$$

 where now

$$
e_D=c^{-1}\sup_y\int |F(x)-F(y)|\rho(x)
                                \Phi_D(x/y)\,dm_2(x)\to0 .
$$

 Use triangle inequalities, then divide $J$ by $1+a_D$. The resulting cost in the residual is at most $a_D K$. Finally smooth any initial $\nu\in\mathcal P_z$ by a product polynomial approximate identity. Averaging the column back to $\nu$ bounds its first norm by the budget. For the error involving the variation of $F$ one needs care: a direct appeal to continuity integrated against an approximate identity with a **moving** first norm column would not suffice.

Use instead a continuous probability kernel supported on a neighborhood of the identity of radius $\eta$. Write $\nu_0$ for this convolution and mix it with a fraction $\eta$ of product Haar. This gives a continuous density bounded below by $\eta$. Smooth the mixture by a polynomial Fejér kernel sufficiently fine that the result $\rho\,dm_2$ dominates $(1-\eta)^2\nu_0$. All three operations preserve the exact moments. Transfer a feasible column for $\rho\,dm_2$ back by only the first, supported average. Its first norm at $\nu$ is at most $K/(1-\eta)^2$, and the residual at most

$$
\frac{\|1-FG\|_{L^1(\rho)}+\omega_F(\eta)K}{(1-\eta)^2}
$$

 with the rotation modulus of continuity at this fixed parent. Multiply the output by $(1-\eta)^2$ for the exact budget and let $\eta\downarrow0$. Finally take $N$ after the polynomial density is fixed. Uniform approximation by finite monomials permits either the original columns or the semigroup algebra on the curve, with slack if needed. This proves the assertion at each fixed budget and then [(3.2.9)](#equation-first-norm-budgets-and-inexact-moments-passing-to-with-first-norms).

The proof does not give the vanishing in [(3.2.9)](#equation-first-norm-budgets-and-inexact-moments-passing-to-with-first-norms) for unrestricted weights. It identifies another norm in which that vanishing would suffice and quantifies the effects of the inexact moment condition. In particular exact vanishing would only give $s\le1$, not $s<1$.

<a id="proposition-exact-quadratic-penalties-at-a-fixed-budget"></a>

### Proposition 3.2.2. Exact quadratic penalties at a fixed budget

A refinement of [Theorem 3.2.1](#theorem-first-norm-budgets-and-inexact-moments) using the exact attainment argument of [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects). No sequence of parents, failure assumption, selection of a smaller gap, or choice of a slower envelope is needed for [Proposition 3.2.2(i)](#part-exact-quadratic-penalties-at-a-fixed-fixed-row-formulas)–[Proposition 3.2.2(iv)](#part-exact-quadratic-penalties-at-a-fixed-removing-the-penalty). The extremal probability need not be regular.

<a id="part-exact-quadratic-penalties-at-a-fixed-fixed-row-formulas"></a>

#### (i) Fixed-row formulas

Use any one parent $F$ of the class in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies), and let $A$ be the bidisk algebra. For $t>0$ write

$$
\begin{aligned}
 C(t)&=\inf_{FY+z h=1}\ \sup_{\mathbb T^2}
                              (t|Y|^2+|h|^2),\\
 b(t)&=\max(0,1-1/C(t)),\\
 L(\alpha)&=\sup_{\nu\in\mathcal P_z}
                \inf_G\int (|1-FG|^2+\alpha |G|^2)\,d\nu .
 \end{aligned}
$$

 Columns and scalars are in the algebra. $C(t)$ is the **squared** inverse cost of $[F/\sqrt t,z]$. Write $b_K$ for the original quadratic error in norm, before squaring. Then

<a id="equation-exact-quadratic-penalties-at-a-fixed-budget-fixed-row-formulas"></a>

$$
\boxed{\quad
    L(t b(t))=b(t),\qquad
    \sup_{\nu\in\mathcal P_z} b_K(F,\nu)^2
                 =\sup_{t>0} b(t)(1-tK^2)_+ .
                      \quad}
\tag{3.2.10}
$$

 In $L$ one may also take the infimum in $G$ **outside** the supremum in $\nu$. In the second formula the budget is measured separately in each probability, with its own choice of column. Put $t_0=\max\{t:C(t)\le1\}$. We have

<a id="equation-exact-quadratic-penalties-at-a-fixed-budget-fixed-row-formulas-2"></a>

$$
\boxed{\quad
 \sup_{\nu\in\mathcal P_z}\inf_{FG=1}\int |G|^2d\nu
       =\inf_{FG=1}\sup_{\nu\in\mathcal P_z}\int |G|^2d\nu
       =1/t_0 .
       \quad}
\tag{3.2.11}
$$

 Thus a uniform bound on the exact restricted quadratic problem would be equivalent to $C(t)\le1$ for a single $t>0$ uniformly in the parents. The limiting slice estimate $s\le1$ alone does not give this finite assertion.

<a id="part-exact-quadratic-penalties-at-a-fixed-a-common-column-for-the-upper-bound"></a>

#### (ii) A common column for the upper bound

Fix $t$ with $C(t)>1$. Write $\lambda=C(t)^{-1/2}$, $b=1-\lambda^2$. For $0<\ell<\lambda$ take $Y,h$ with $FY+zh=1$ and $t|Y|^2+|h|^2\le\ell^{-2}$ pointwise. Set $W=\ell z h,\ v=\ell\sqrt t\,Y$, $u=1-\ell W,\ d=1-\ell^2$. Then

$$
|v|^2+|W|^2\le1,\qquad Fv=\sqrt t(\ell-W).
$$

 In particular the inverse of $u$ is in $A$. For $G=\ell v/(\sqrt t\,u)$,

<a id="equation-exact-quadratic-penalties-at-a-fixed-budget-a-common-column-for-the-upper"></a>

$$
1-FG=d/u,\qquad
 |1-FG|^2+t d |G|^2
            \le d\,\Re\frac{1+\ell W}{1-\ell W}.
\tag{3.2.12}
$$

 Indeed after clearing $|u|^2$ the right side is $d(1-\ell^2|W|^2)$. The real part integrates to one for the fraction in [(3.2.12)](#equation-exact-quadratic-penalties-at-a-fixed-budget-a-common-column-for-the-upper) under every $\nu\in\mathcal P_z$, since $W\in zA$. As $b<d$, the cost with penalty $t b$ is at most $d$ for all these laws. Let $\ell\uparrow\lambda$.

<a id="part-exact-quadratic-penalties-at-a-fixed-exact-attainment-on-equivalent-probabilities"></a>

#### (iii) Exact attainment on equivalent probabilities

Use [(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic)–[(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2) on the augmented row $[F/\sqrt t,z]$. Scaling it by a constant to fit its upper norm into one does not change the normalized column or the law. We get a probability $\sigma$ and normalized inverse $(v,h_0)$ in the analytic closure for $\sigma$ such that, putting $W=z h_0$,

<a id="equation-exact-quadratic-penalties-at-a-fixed-budget-exact-attainment-on-equivalent-probabilities"></a>

$$
|v|^2+|W|^2=1,\qquad Fv=\sqrt t(\lambda-W),\qquad
    F-\lambda\sqrt t\,v^*,\quad z-\lambda\bar h_0
            \quad\text{annihilate against }\sigma .
\tag{3.2.13}
$$

 Throughout, the annihilation means testing the algebra, and hence also the corresponding analytic second norm closure. Both components are limits of algebra functions with joint uniform bound $1+o(1)$, so multiplication by them preserves the closure. This applies also to $1/(1-\lambda W)$ by the geometric series.

Write $\mathcal H_\sigma$ for this closure. Let

$$
u=1-\lambda W,\quad \beta=\int|u|^2d\sigma,\qquad
                  d\nu=|u|^2d\sigma/\beta .
$$

 By the second identity for annihilators, $\int z a\,\bar u\,d\sigma=0$ for every $a\in A$. Since $W\in z\mathcal H_\sigma$, $u$ is precisely the projection of 1 onto the orthogonal complement of $z\mathcal H_\sigma$. Consequently

<a id="equation-exact-quadratic-penalties-at-a-fixed-budget-exact-attainment-on-equivalent-probabilities-2"></a>

$$
\begin{aligned}
  \nu&\in\mathcal P_z,\qquad
   \beta=\int u\,d\sigma= b+\lambda^2\int|v|^2d\sigma ,\\
  \frac{(1-\lambda)^2}{\beta}
      &\le\frac{d\nu}{d\sigma}
          \le\frac{(1+\lambda)^2}{\beta}.
 \end{aligned}
\tag{3.2.14}
$$

 Use $z a u\perp u$ for the first assertion. In particular these laws are exactly equivalent with the indicated bounds, without a variation error, for every such $t$. Their analytic closures have identical elements.

Now $G_*=\lambda v/(\sqrt t\,u)$ in the analytic closure attains the minimum of the cost at penalty $t b$ on $\nu$. To check the normal equation, put $H=1-FG_*=b/u$. For every algebra variation $J$, [(3.2.13)](#equation-exact-quadratic-penalties-at-a-fixed-budget-exact-attainment-on-equivalent-probabilities) gives

$$
\int \bar H FJ d\nu
  =\frac b\beta\int u FJ d\sigma
  =\frac{b\lambda\sqrt t}{\beta}\int u v^*J d\sigma
  =t b\int G_*^*J d\nu .
$$

 The same equality holds on the closure. Thus expanding the squared cost proves minimality, and [(3.2.12)](#equation-exact-quadratic-penalties-at-a-fixed-budget-a-common-column-for-the-upper) now holds with equality and $\ell=\lambda$. Its mean is $b$, either by [(3.2.14)](#equation-exact-quadratic-penalties-at-a-fixed-budget-exact-attainment-on-equivalent-probabilities-2) and direct computation or by $\int W/u\,d\nu=0$. Approximate in second norm by algebra columns for equality of infima. This proves the first identity of [(3.2.10)](#equation-exact-quadratic-penalties-at-a-fixed-budget-fixed-row-formulas) for $C(t)>1$, including the common-column version by [Proposition 3.2.2(ii)](#part-exact-quadratic-penalties-at-a-fixed-a-common-column-for-the-upper-bound). When $C(t)\le1$, $b=0$ and $L(0)=0$ using an individual algebra inverse of $F$.

<a id="part-exact-quadratic-penalties-at-a-fixed-removing-the-penalty"></a>

#### (iv) Removing the penalty

By taking $h=0$ and an individual bounded inverse, and by evaluation at $z=0$, we have $t\le C(t)\le M_F^2 t$, where $M_F$ is the infimum uniform inverse norm of $F$. Also $C$ is nondecreasing and $C(t')\le(t'/t)C(t)$ for $t'\ge t>0$. Thus $C$ is continuous, $0<t_0<\infty$, and $t\mapsto t b(t)$ carries $(t_0,\infty)$ continuously and strictly increasingly onto $(0,\infty)$.

For a fixed law let $L_\nu(\alpha)$ denote the infimum before taking the supremum in $L$. For $K>0$ we have

$$
b_K(F,\nu)^2=\sup_{\alpha\ge0}
                             (L_\nu(\alpha)-\alpha K^2).
$$

 Indeed the inequality with the left side larger follows by testing feasible columns. In the Hilbert closure the unique minimizers at $\alpha>0$ are $(M_F^*M_F+\alpha I)^{-1}M_F^*1$. Their norms vary continuously, tending to zero at infinity and to the minimum norm of an exact solution as $\alpha\downarrow0$. For the latter use boundedness by that minimum, residual convergence and weak compactness, or the spectral theorem. If the minimum is at most $K$, use $\alpha=0$. Otherwise the intermediate value theorem gives a penalty with norm exactly $K$. These statements about infima transfer back to the algebra by density with slack on the ball. The exact minimum norm infimum is unchanged too, by correcting approximants with a fixed algebra inverse.

Take the two suprema in either order and substitute $\alpha=t b(t)$. This proves the second part of [(3.2.10)](#equation-exact-quadratic-penalties-at-a-fixed-budget-fixed-row-formulas), with the option of zero accounting for the positive part. Likewise the minimum exact squared norm for a fixed law equals $\lim_{\alpha\downarrow0} L_\nu(\alpha)/\alpha$, a monotone supremum. Interchange suprema to obtain

$$
\sup_\nu\inf_{FG=1}\int|G|^2d\nu
        =\lim_{\alpha\downarrow0}L(\alpha)/\alpha
        =\lim_{t\downarrow t_0}1/t.
$$

 Finally use convex minimax over the affine space of exact algebra inverses and the compact convex $\mathcal P_z$, by the finite-cover argument in [Proposition 3.2.2(ii)](#part-exact-quadratic-penalties-at-a-fixed-a-common-column-for-the-upper-bound) of [(3.2.4)](#equation-first-norm-budgets-and-inexact-moments-disk-minimax)'s proof. This proves [(3.2.11)](#equation-exact-quadratic-penalties-at-a-fixed-budget-fixed-row-formulas-2).

<a id="part-exact-quadratic-penalties-at-a-fixed-an-explicit-first-norm-obstruction"></a>

#### (v) An explicit first norm obstruction

For the same law [(3.2.14)](#equation-exact-quadratic-penalties-at-a-fixed-budget-exact-attainment-on-equivalent-probabilities-2) at $C(t)>1$ use $Z=u/\bar u$. Then

<a id="equation-exact-quadratic-penalties-at-a-fixed-budget-an-explicit-first-norm-obstruction"></a>

$$
|\textstyle\int ZFJ\,d\nu|\le
              \lambda\sqrt t\int |J|\,d\nu,\qquad
                 \Re\int Z\,d\nu\ge b .
\tag{3.2.15}
$$

 The first statement is [(3.2.13)](#equation-exact-quadratic-penalties-at-a-fixed-budget-exact-attainment-on-equivalent-probabilities) tested on $u^2J$. For the other, test on $u v$, use $Fv=\sqrt t(\lambda-W)$ and rewrite

$$
\int u^2d\sigma=b\beta+\lambda^2\int |v|^2u\,d\sigma .
$$

 The real part of $u$ is at least $1-\lambda>0$. This proves [(3.2.15)](#equation-exact-quadratic-penalties-at-a-fixed-budget-an-explicit-first-norm-obstruction) with no limiting errors. Consequently if

$$
D_K(F)=\sup_{\nu\in\mathcal P_z}
          \inf_{\int |J|d\nu\le K}\int|1-FJ|\,d\nu ,
$$

 the following inequalities hold at finite parameters:

<a id="equation-exact-quadratic-penalties-at-a-fixed-budget-an-explicit-first-norm-obstruction-2"></a>

$$
\begin{aligned}
   D_K(F)&\ge (b(t)-\lambda\sqrt t K)_+
                      &&(C(t)>1),\\
   \sup_\nu b_L(F,\nu)^2
          &\le D_K(F)+K/L &&(0<K,L<\infty).
 \end{aligned}
\tag{3.2.16}
$$

 For the second assertion it suffices to consider $t<L^{-2}$ in [(3.2.10)](#equation-exact-quadratic-penalties-at-a-fixed-budget-fixed-row-formulas). In particular a first norm estimate at budget $K$ transfers to a quadratic estimate at any larger chosen budget with the explicit additive loss on its **square**. All these worst-law identities and inequalities for the two budgets remain valid separately on the semigroups of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies), using [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice) and [Theorem 3.2.1(vi)](#part-first-norm-budgets-and-inexact-moments-passing-to-with-first-norms) for each fixed $F$ and budget.

There is even a first norm upper bound from [(3.2.12)](#equation-exact-quadratic-penalties-at-a-fixed-budget-a-common-column-for-the-upper). For $\ell<\lambda=C(t)^{-1/2}<1$, take the same algebra $v,W$, $d=1-\ell^2$, $u=1-\ell W$. Use the column $G_1$ with

$$
1-FG_1=d^2/u^2,\qquad
       G_1=\frac{\ell v}{\sqrt t}\frac{u+d}{u^2}.
$$

 The first norm of the residual for every restricted law is at most $d$, since $d/|u|^2\le\Re((1+\ell W)/(1-\ell W))$. Also $\|G_1\|_\infty\le 3/(\sqrt t(1-\ell))$ because $d/|u|\le1+\ell$. Hence

<a id="equation-exact-quadratic-penalties-at-a-fixed-budget-an-explicit-first-norm-obstruction-3"></a>

$$
D_{3/(\sqrt t(1-\lambda))}(F)\le b(t)
                                      \qquad(C(t)>1).
\tag{3.2.17}
$$

 One may improve constants by using other exponents in [(3.2.3)](#equation-first-norm-budgets-and-inexact-moments-the-formula-3). The estimates [(3.2.16)](#equation-exact-quadratic-penalties-at-a-fixed-budget-an-explicit-first-norm-obstruction-2)–[(3.2.17)](#equation-exact-quadratic-penalties-at-a-fixed-budget-an-explicit-first-norm-obstruction-3) suffice here.

<a id="part-exact-quadratic-penalties-at-a-fixed-limiting-and-strict-questions"></a>

#### (vi) Limiting and strict questions

At length $m$ and gap $\delta$, let $C_*(t)=\sup_F C(t)$. Then $\lim_{t\downarrow0} C_*(t)=s^2$: any fixed uniform budget gives the upper bound in the limit, and a bound on the penalized cost gives a common budget for each fixed positive $t$. In particular the first part of [(3.2.10)](#equation-exact-quadratic-penalties-at-a-fixed-budget-fixed-row-formulas) at one fixed positive $t$ makes no inference that the limit is attained there. The equality $s=1$ remains compatible with $C_*(t)>1$ for every $t>0$, as far as these formulas establish. The separate strict condition requires a residual below one on a common budget.

<a id="proposition-penalties-for-general-ideals-and-the-sharp-projection-bound"></a>

### Proposition 3.2.3. Penalties for general ideals and the sharp projection bound

Extension and second proof of [(3.2.10)](#equation-exact-quadratic-penalties-at-a-fixed-budget-fixed-row-formulas)–[(3.2.17)](#equation-exact-quadratic-penalties-at-a-fixed-budget-an-explicit-first-norm-obstruction-3). A fixed parent suffices throughout. No failure assumption or uniform inverse for a family is used.

<a id="part-penalties-for-general-ideals-and-the-statement"></a>

#### (i) Statement

Let $A$ denote the bidisk algebra on $X=\mathbb T^2$ and let $I$ be **any** proper closed ideal of $A$, possibly zero. Use an algebra row $F$, of uniform Euclidean norm at most one, having an individual algebra right inverse. This includes every parent in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies), with the lower bound on the entire closed bidisk. Set

$$
\mathcal P_I=\{\nu\in{\rm Prob}(X):\ \int h\,d\nu=0
                                             \quad(h\in I)\},
 \qquad C(t)=\inf_{R=1-FY\in I}\|\,|R|^2+t|Y|^2\,\|_\infty
                                                    \quad(t>0).
$$

 Columns $Y$ are algebra columns. Set $b(t)=(1-1/C(t))_+$. Use $\mathcal P_I$ throughout the definitions of $L(\alpha)$, $b_K$, $D_K$ in [Proposition 3.2.2](#proposition-exact-quadratic-penalties-at-a-fixed-budget). Equations [(3.2.10)](#equation-exact-quadratic-penalties-at-a-fixed-budget-fixed-row-formulas), [(3.2.11)](#equation-exact-quadratic-penalties-at-a-fixed-budget-fixed-row-formulas-2), [(3.2.16)](#equation-exact-quadratic-penalties-at-a-fixed-budget-an-explicit-first-norm-obstruction-2), [(3.2.17)](#equation-exact-quadratic-penalties-at-a-fixed-budget-an-explicit-first-norm-obstruction-3) remain valid with these conventions. In particular

<a id="equation-penalties-for-general-ideals-and-the-sharp-statement"></a>

$$
\sup_{\nu\in\mathcal P_I} b_K(F,\nu)^2
      =\sup_{t>0} b(t)(1-tK^2)_+,\qquad
 \sup_{\nu\in\mathcal P_I} b_L(F,\nu)^2\le D_K(F)+K/L .
\tag{3.2.18}
$$

 The budgets on the left sides are in the second norm for each law, and $D_K$ uses first norms for both input and error.

<a id="part-penalties-for-general-ideals-and-the-a-law-and-two-kinds-of-variations"></a>

#### (ii) A law and two kinds of variations

At a fixed $t$ write $C=C(t)$. For a feasible $Y$ write $c_Y=|1-FY|^2+t|Y|^2$. Separate the convex set of real continuous majorants of the functions $c_Y$ from the open convex set of functions strictly below $C$ everywhere. Upward closure of the former forces a nonzero separating functional to be positive with the appropriate sign. Normalize it to a probability $\sigma$. Testing constant functions below $C$, then taking uniform near minimizers, gives

$$
\inf_{1-FY\in I}\int c_Y\,d\sigma=C .
$$

 For a sequence with $\sup_X c_{Y_n}\to C$, the parallelogram identity at the feasible midpoints gives strong convergence in $L^2(\sigma)$ of $Y_n$ and $R_n=1-FY_n$ to $Y$ and $R=1-FY$ respectively. Their limit satisfies $|R|^2+t|Y|^2=C$ almost everywhere, by the upper bound and equality of the integral. Write $\mathcal H=\overline A^{L^2(\sigma)}$, $\mathcal J=\overline I^{L^2(\sigma)}$. Each component of $Y$ and $R$ is a multiplier on both spaces by boundedness, approximation and density, and $R\mathcal H\subset\mathcal J$.

For every algebra column $D$ with $FD\in I$, varying by arbitrary complex multiples and passing to the limit gives

$$
\int\bar R FD\,d\sigma=t\int Y^*D\,d\sigma.
$$

 The identity persists on the second norm closure of these variations. In particular for every algebra column $G$ take $D=G-YFG$ by using $Y_n$ in its place first. Then $FD=RFG$ and $\int C FG\,d\sigma=t\int Y^*G\,d\sigma$. Likewise for $h\in I$ take $D=hY$ to obtain $\int h\bar R\,d\sigma=C\int h\,d\sigma$. Writing $\lambda=C^{-1/2}$, $v=\lambda\sqrt t\,Y$ and $W=\lambda R$, we have proved

<a id="equation-penalties-for-general-ideals-and-the-sharp-a-law-and-two-kinds-of"></a>

$$
\begin{gathered}
 |v|^2+|W|^2=1,\qquad Fv=\sqrt t(\lambda-W),\qquad W\in\mathcal J,\\
 \int FG\,d\sigma=\lambda\sqrt t\int v^*G\,d\sigma,\qquad
 \int h\,d\sigma=\lambda\int\bar W h\,d\sigma
                   \quad(G\in\mathcal H^m,\ h\in\mathcal J).
 \end{gathered}
\tag{3.2.19}
$$

 Here $m$ is the length of $F$. This proof covers ideals with no preferred list of generators. The two variations avoid assuming that weak division modulo an ideal agrees with the closure of the constrained algebra problem.

<a id="part-penalties-for-general-ideals-and-the-projection-formula"></a>

#### (iii) Projection formula

For **each** probability $\rho$ on $X$, let $H_\rho$ be its analytic second norm closure and $P_\rho$ the orthogonal projection in this space onto the orthogonal complement of $\overline I^{L^2(\rho)}$. Let $Q_\rho=1-P_\rho$ and $A_\rho=M_FM_F^*$ on $H_\rho$, with $M_F$ the row multiplication operator. Then

<a id="equation-penalties-for-general-ideals-and-the-sharp-projection-formula"></a>

$$
\boxed{\quad C(t)^{-1}
  =\inf_{\rho}\inf_{\|x\|=1,\ x\in H_\rho}
      \langle(A_\rho/t+Q_\rho)x,x\rangle .\quad}
\tag{3.2.20}
$$

 Indeed the row $[M_F/\sqrt t,Q_\rho]$ has a right inverse $x\mapsto(\sqrt t\,Y_nx,R_nx)$ of squared norm at most $\sup c_{Y_n}$, since $R_nH_\rho\subset Q_\rho H_\rho$. This proves the lower bound using adjoints. For equality take the probability from [Proposition 3.2.3(ii)](#part-penalties-for-general-ideals-and-the-a-law-and-two-kinds-of-variations) and $x=1$. By [(3.2.19)](#equation-penalties-for-general-ideals-and-the-sharp-a-law-and-two-kinds-of), $M_F^*1=\lambda\sqrt t\,v$ and $Q_\sigma 1=\lambda W$, giving the required value. In particular equality of the infimum is attained on a constant vector for some law.

For $\alpha>0$ we also have

<a id="equation-penalties-for-general-ideals-and-the-sharp-projection-formula-2"></a>

$$
\boxed{\quad L(\alpha)=
  \sup_\rho\|\alpha P_\rho(A_\rho+\alpha)^{-1}P_\rho\|.\quad}
\tag{3.2.21}
$$

 For a unit vector $x\in P_\rho H_\rho$ the probability $\nu=|x|^2\rho$ annihilates $I$, by multiplication. The vector cost $\inf_{y\in H_\rho^m}\|x-M_F y\|^2+\alpha\|y\|^2$ equals $\langle\alpha(A_\rho+\alpha)^{-1}x,x\rangle$ by completing the square. Restricting $y$ to $Gx$ for algebra columns $G$ bounds it above by the infimum for $\nu$. Conversely for a restricted law use that law as $\rho$ and $x=1$, which belongs to $P_\rho H_\rho$. This proves [(3.2.21)](#equation-penalties-for-general-ideals-and-the-sharp-projection-formula-2), with zero projection contributing zero.

By [(3.2.20)](#equation-penalties-for-general-ideals-and-the-sharp-projection-formula), $b=b(t)$ is the least $d\ge0$ such that $A_\rho+td\ge tP_\rho$ for **every** $\rho$. For $d>0$ this is equivalent to $L(td)\le d$, by conjugation by $(A_\rho+td)^{-1/2}$ and equality of the norms of $T^*T$ and $TT^*$. Continuity on positive parameters, for instance by the resolvent identity uniformly in $\rho$, now gives $L(tb)=b$ when $b>0$. For $b=0$, use an individual inverse.

<a id="part-penalties-for-general-ideals-and-the-finite-estimates-and-exact-probabilities"></a>

#### (iv) Finite estimates and exact probabilities

Since $I$ is proper, $\|1-R\|_\infty\ge1$ for every $R\in I$, by invertibility of a perturbation of 1 of norm less than one. Thus $t\le C(t)\le t \mathfrak m_F^2$, where $\mathfrak m_F$ denotes the uniform inverse cost as in [(3.2.11)](#equation-exact-quadratic-penalties-at-a-fixed-budget-fixed-row-formulas-2). All continuity, threshold and budget arguments of [Proposition 3.2.2(iv)](#part-exact-quadratic-penalties-at-a-fixed-removing-the-penalty) apply without change to prove [(3.2.10)](#equation-exact-quadratic-penalties-at-a-fixed-budget-fixed-row-formulas)–[(3.2.11)](#equation-exact-quadratic-penalties-at-a-fixed-budget-fixed-row-formulas-2). The set $\mathcal P_I$ is nonempty, for example by Hahn–Banach applied to the norm-one functional $c+h\mapsto c$ on the constants plus $I$, with positive extension since the norm equals its value at 1.

If $C(t)>1$, take the variables of [(3.2.19)](#equation-penalties-for-general-ideals-and-the-sharp-a-law-and-two-kinds-of) and

$$
u=1-\lambda W,\quad \beta=\int|u|^2d\sigma,\qquad
                   \nu=|u|^2\sigma/\beta .
$$

 In this notation $u=P_\sigma 1$, $u$ is a multiplier on $\mathcal J$, and $u^{-1}$ is a multiplier there by geometric series. Thus $\nu\in\mathcal P_I$ and

<a id="equation-penalties-for-general-ideals-and-the-sharp-finite-estimates-and-exact-probabilities"></a>

$$
\beta=\int u\,d\sigma=b+\lambda^2\int |v|^2d\sigma,\qquad
 (1-\lambda)^2/\beta\le d\nu/d\sigma\le(1+\lambda)^2/\beta .
\tag{3.2.22}
$$

 The equations [(3.2.12)](#equation-exact-quadratic-penalties-at-a-fixed-budget-a-common-column-for-the-upper)–[(3.2.17)](#equation-exact-quadratic-penalties-at-a-fixed-budget-an-explicit-first-norm-obstruction-3) follow exactly as before using $W\in\mathcal J$ and the approximants $(\ell\sqrt t\,Y_n,\ell R_n)$ for $\ell<\lambda$. In particular $\nu$ attains the worst penalized cost, and the first norm test $Z=u/\bar u$ satisfies

<a id="equation-penalties-for-general-ideals-and-the-sharp-finite-estimates-and-exact-probabilities-2"></a>

$$
|\int ZFG\,d\nu|\le\lambda\sqrt t\int |G|\,d\nu,\qquad
  \Re\int Z\,d\nu\ge b+
        \lambda^2(1-\lambda)\int |v|^2d\sigma/\beta .
\tag{3.2.23}
$$

 This proves [(3.2.18)](#equation-penalties-for-general-ideals-and-the-sharp-statement), including its first norm comparison. For the zero ideal $C(t)=t \mathfrak m_F^2$, so [(3.2.20)](#equation-penalties-for-general-ideals-and-the-sharp-projection-formula) also recovers the unrestricted sharp operator lower bound.

No estimate here gives a uniform positive lower bound in [(3.2.20)](#equation-penalties-for-general-ideals-and-the-sharp-projection-formula) for the zero ideal. For the slice ideal the limiting condition $C_*(0+)\le1$ and a value strictly less than one at some $t>0$ are different targets.

<a id="part-penalties-for-general-ideals-and-the-constant-vector-formula-and-numerical-checks"></a>

#### (v) Constant-vector formula and numerical checks

For $\rho$ arbitrary put $r(\rho)=\|P_\rho 1\|^2$ and $p(\rho)=\|M_F^*1\|^2$. The extremal vector in [(3.2.20)](#equation-penalties-for-general-ideals-and-the-sharp-projection-formula) gives

<a id="equation-penalties-for-general-ideals-and-the-sharp-constant-vector-formula-and-numerical-checks"></a>

$$
b(t)=\max_\rho (r(\rho)-p(\rho)/t)_+,\qquad
 \sup_{\nu\in\mathcal P_I} b_K(F,\nu)
        =\max_\rho\big(\sqrt{r(\rho)}-K\sqrt{p(\rho)}\big)_+ .
\tag{3.2.24}
$$

 For the latter identity optimize the positive product in [(3.2.18)](#equation-penalties-for-general-ideals-and-the-sharp-statement) over $t$ for fixed $\rho$. It is zero unless $\sqrt r>K\sqrt p$, and in the positive case the maximum is at $t=\sqrt{p/r}/K$. Here $K>0$, and $p>0$ by the individual inverse. The maximum over $\rho$ is attained by [(3.2.20)](#equation-penalties-for-general-ideals-and-the-sharp-projection-formula) at a maximizing $t$ when positive, since $b(t)=0$ for small $t$. Equivalently $r$ is an infimum of continuous affine functions and $p$ a supremum of such functions. The latter follows from

$$
p(\rho)=\sup_G\int (2\Re FG-|G|^2)\,d\rho.
$$

In [the finite checks](../computations/exact-penalties.py) the rank-one disk sections use $F=(0.4+0.2z,0.3+0.15z^2)$, dimension $4,9,24,48$. The threshold $t_0$ decreases from $0.225033289$ to $0.225006273$. The projection calculation was also checked for the first three jets and for complex positive matrices of all four sizes with projections of rank one, half the dimension and full rank. Discrepancies for $L(tb)=b$ were below $4\cdot10^{-15}$, including the threshold checks. Six independent rank-one budget checks per matrix agreed to within $2\cdot10^{-15}$ in squared error. These are consistency checks of the finite operator identities, not an approximation theorem for the bidisk extremal laws.

<a id="proposition-general-ideals-and-a-sharp-power-for-moment-errors"></a>

### Proposition 3.2.4. General ideals and a sharp power for moment errors

A shorter lower-bound proof of [Theorem 3.2.1](#theorem-first-norm-budgets-and-inexact-moments) using [Proposition 3.2.3](#proposition-penalties-for-general-ideals-and-the-sharp-projection-bound). A sharp exponent in the disk constant is derived independently in [Proposition 3.2.4(iii)](#part-general-ideals-and-a-sharp-power-a-disk-estimate-with-sharp-exponent-for-fixed-r).

<a id="part-general-ideals-and-a-sharp-power-arbitrary-collections"></a>

#### (i) Arbitrary collections

Let $\mathscr C$ be any nonempty collection of pairs $(F,I)$ from [(3.2.18)](#equation-penalties-for-general-ideals-and-the-sharp-statement). Write $s$ for the decreasing limit of the worst uniform residual norm subject to $1-FH\in I$ and $\|H\|_\infty\le K$, as $K\to\infty$. Include $+\infty$. For $0\le r<1$ use

$$
\mathcal P_{I,r}=\{\nu:\nu\text{ a probability on }\mathbb T^2,
                  \quad |\int h d\nu|\le r\int |h|d\nu
                                        \quad(h\in I)\}.
$$

 Then for $1\le p<\infty,\ 1\le q\le\infty$,

<a id="equation-general-ideals-and-a-sharp-power-for-arbitrary-collections"></a>

$$
\lim_{K\to\infty}\sup_{(F,I)\in\mathscr C,\ \nu\in\mathcal P_{I,r}}
       \inf_{\|G\|_{L^q(\nu)}\le K}\int |1-FG|^p d\nu
     =\begin{cases}0&s\le1,\\ C(1/s,r)&1<s<\infty,\\
                     1&s=\infty .
       \end{cases}
\tag{3.2.25}
$$

 Here $C(a,r)$ is [(3.2.2)](#equation-first-norm-budgets-and-inexact-moments-the-formula-2), and the columns are in the algebra. The answer is unchanged with a common algebra column at each pair, of uniform norm at most $K$, for all the laws of that pair.

The upper proof of [(3.2.3)](#equation-first-norm-budgets-and-inexact-moments-the-formula-3) applies directly. The needed disk moment test is $\int W f(W)\,d\nu$, bounded in modulus by $r\int |W f(W)|\,d\nu\le r\int |f(W)|\,d\nu$ for a Schur function $W\in I$. That proof also handles $s=1$. At $s=\infty$, the supremum of the penalty $C_{F,I}(t)$ from [(3.2.18)](#equation-penalties-for-general-ideals-and-the-sharp-statement) is infinite for every $t>0$, since a uniform finite value bounds the budget as well. Fix $t,K$ and take pairs with this penalty tending to infinity. [(3.2.23)](#equation-penalties-for-general-ideals-and-the-sharp-finite-estimates-and-exact-probabilities-2) gives a first norm error at least $1-o(1)$ even with only a first norm column budget, and even on $\mathcal P_I$. Jensen and the zero column finish this case.

<a id="part-general-ideals-and-a-sharp-power-the-exact-law-in-the-lower-bound"></a>

#### (ii) The exact law in the lower bound

Suppose $1<s<\infty$, $a=1/s$, $b=1-a^2$. For $s_j\downarrow s$ strictly above $s$, take a common budget $K_j$ giving residual norm at most $s_j$. Choose $t_j>0$ tending to zero with $\sqrt{t_j}K_j\to0$. The supremum of $C_{F,I}(t_j)$ over the collection is at least $s^2$ by the budget bound, and at most $s_j^2+t_jK_j^2$. Choose a pair with $C_{F,I}(t_j)\to s^2$. Use [(3.2.19)](#equation-penalties-for-general-ideals-and-the-sharp-a-law-and-two-kinds-of), [(3.2.22)](#equation-penalties-for-general-ideals-and-the-sharp-finite-estimates-and-exact-probabilities) for that pair, with $\lambda\to a$, dropping $j$ in the notation. Let $R'=1-FH'\in I$ denote a competitor from the common budget. Then

$$
\int R'd\sigma=1+o(1),\qquad
       \int\bar W R'd\sigma=\lambda^{-1}\int R'd\sigma=s+o(1).
$$

 The first identity uses $\sqrt{t_j}K_j\to0$, and the second is exact before the last equality. Since $\|R'\|_\infty\le s_j$, we get

<a id="equation-general-ideals-and-a-sharp-power-for-the-exact-law-in-the-lower"></a>

$$
\int |v|^2d\sigma=o(1),\quad \beta\to b,\qquad
   \|R'-sW\|_{L^2(\sigma)}\to0,\qquad W_*\nu\to dm
\tag{3.2.26}
$$

 weakly on the closed disk. Indeed $1-|W|^2=|v|^2$ and the measure ratios are uniformly bounded both ways. Also $\int W^k d\nu=0$ for $k\ge1$ by membership of $W^k$ in the ideal closure. The limiting measure is supported on the circle and has the Haar moments.

We can now use the **positive** density $Y=d\sigma/d\nu=\beta/|1-\lambda W|^2$ in place of [(3.2.7)](#equation-first-norm-budgets-and-inexact-moments-obtaining-a-pointwise-first-norm-obstruction-3). It is uniformly within $o(1)$ of $b/|1-aW|^2$, and $(F-\lambda\sqrt{t_j}\,v^*)Y\nu$ annihilates the algebra. For a fixed positive trigonometric polynomial law $w\,dm\in\mathcal L_r$ put $\nu'=w^h(W)\nu$, where $w^h$ is the Poisson extension. This is a probability in $\mathcal P_{I,r}$, by the proof in [Theorem 3.2.1(v)](#part-first-norm-budgets-and-inexact-moments-changing-the-phase-law-and-matching-the-disk-constant) of [(3.2.3)](#equation-first-norm-budgets-and-inexact-moments-the-formula-3). In that proof $D(\tau W)$ at $0<\tau<1$ is a multiplier on the ideal closure by the convergent series and [(3.2.19)](#equation-penalties-for-general-ideals-and-the-sharp-a-law-and-two-kinds-of), which suffices even though $W$ need only be defined almost everywhere.

Write $w=|d|^2$ with the zero-free factor and set $J(x)=\gamma(d(x)^2(1-ax)^2/b)^{1/p}$, normalized at $a$ as in [(3.2.8)](#equation-first-norm-budgets-and-inexact-moments-changing-the-phase-law-and-matching). Apply exactly that test $Z=Y J(W)/w^h(W)$. The error against $FG$ is at most $O_{a,w,p}(\sqrt{t_j})\|G\|_{L^1(\nu')}$ by [(3.2.19)](#equation-penalties-for-general-ideals-and-the-sharp-a-law-and-two-kinds-of). The integral tends to 1 and the limit superior of its dual norm is at most $c_w^{-1/p}$ by [(3.2.26)](#equation-general-ideals-and-a-sharp-power-for-the-exact-law-in-the-lower) as in [(3.2.8)](#equation-first-norm-budgets-and-inexact-moments-changing-the-phase-law-and-matching). For the infinity norm when $p=1$ the pointwise bound is

$$
|Z|\le c_w^{-1}\frac{\beta}{b}
           \frac{|1-aW|^2}{|1-\lambda W|^2}
           \frac{|d(W)|^2}{w^h(W)}\le (1+o(1))c_w^{-1}.
$$

 This uses the uniform convergence of the middle ratio and submean for the last. Hölder at any fixed first norm budget, then the supremum over $w$, proves [(3.2.25)](#equation-general-ideals-and-a-sharp-power-for-arbitrary-collections).

<a id="part-general-ideals-and-a-sharp-power-a-disk-estimate-with-sharp-exponent-for-fixed-r"></a>

#### (iii) A disk estimate with sharp exponent for fixed r

Let $0\le r<1,\ 0<a<1$ and put

$$
\phi=\arcsin r,\qquad \theta=2\phi/\pi,\qquad
       U(a,r)=(1-a^2)\left(\frac{1+a}{1-a}\right)^\theta .
$$

 Then

<a id="equation-general-ideals-and-a-sharp-power-for-a-disk-estimate-with-sharp-exponent"></a>

$$
\boxed{\quad
  \sqrt{1-r^2}\, U(a,r)\ \le C(a,r)\ \le
          \min\{1,\tfrac{1+r}{1-r} U(a,r)\}.
       \quad}
\tag{3.2.27}
$$

 Thus the power $1-(2/\pi)\arcsin r$ in $1-a$ is sharp for **fixed** $r$ as $a\uparrow1$. The displayed constants are not claimed sharp or uniform as $r\uparrow1$.

For $r=0$ use Haar. For the upper estimate with $r>0$, take a positive trigonometric polynomial density $w$ as in [(3.2.2)](#equation-first-norm-budgets-and-inexact-moments-the-formula-2). The disk Hahn–Banach argument in [(3.2.8)](#equation-first-norm-budgets-and-inexact-moments-changing-the-phase-law-and-matching) gives bounded analytic $D$ with $|D-w|\le rw$ on the circle almost everywhere. Its values lie in the sector $|\arg D|\le\phi$, by the tangent from zero to the disk of radius $r$ about 1. The sector is convex and $\Re D$ is bounded below by $(1-r)\min w>0$ also inside. In particular

$$
\exp\int P_a\log w\,dm\le |D(a)|/(1-r),
                      \qquad |D(0)|\le 1+r.
$$

 The first assertion uses harmonic integration of the bounded function $\log|D|$. For $T=D^{1/\theta}$ the real part is nonnegative. Unless it is a purely imaginary constant, Schwarz applied to $(T-T(0))/(T+\overline{T(0)})$ gives $|T(a)|\le(1+a)|T(0)|/(1-a)$. This holds also for the exceptional constant. Raising to $\theta$ proves the upper estimate using $\exp(-\int P_a\log P_a)=1-a^2$.

For the lower bound take

$$
H(x)=((1+x)/(1-x))^\theta,\qquad
    w=\Re H=\cos\phi\,|H|\quad\text{on the circle}.
$$

 The analytic power uses the right half-plane branch, and $H(0)=1$. The boundary values are integrable and the radial values converge in first norm, for example by domination by a constant times $|1-\xi|^{-\theta}$ for radii at least $1/2$. Thus $w\,dm$ is a probability. With $D=\cos^2\phi\,H$ we have $|D-w|=r w$ almost everywhere. The boundary value of $D$ annihilates all disk algebra functions vanishing at zero, so $w\,dm\in\mathcal L_r$. Jensen and the arithmetic-geometric mean bound from [(3.2.4)](#equation-first-norm-budgets-and-inexact-moments-disk-minimax) apply to this law too, since $\log w$ is integrable. Harmonic integration of $\log|1\pm \xi|$ gives $\exp\int P_a\log w\,dm=\cos\phi\,H(a)$. This proves the lower estimate by the minimax form [(3.2.4)](#equation-first-norm-budgets-and-inexact-moments-disk-minimax), without assuming $w$ is bounded or polynomial.

<a id="part-general-ideals-and-a-sharp-power-consequences-and-limits"></a>

#### (iv) Consequences and limits

For example the graph collection [(9.6.12)](curves-graphs-and-singular-inner-functions.md#equation-a-graph-residual-in-terms-of-the-a-family-with-a-bounded-column) with $s=S_z$ under failure has coefficient $s/\eta$ by [(9.6.13)](curves-graphs-and-singular-inner-functions.md#equation-a-graph-residual-in-terms-of-the-a-family-with-a-bounded-column-2). The first norm and every other power in [(3.2.25)](#equation-general-ideals-and-a-sharp-power-for-arbitrary-collections) on its $r$-moment laws therefore give $C(\eta/s,r)$. Even when $s=1$, the result equals one for $r\ge\eta$ and has sharp power $1-(2/\pi)\arcsin r$ as $\eta\uparrow1$ for fixed $r<1$. The budget limit precedes the graph-parameter limit here. These assertions do not supply strictness at $s=1$.

<a id="proposition-fast-powers-and-the-finite-graph-penalty"></a>

### Proposition 3.2.5. Fast powers and the finite graph penalty

In the setting of [Proposition 3.2.3](#proposition-penalties-for-general-ideals-and-the-sharp-projection-bound), we calculate the limit at a fixed parent and fixed penalty for a graph whose large monomial grows in both coordinates. For the original one-sided graph the calculation supplies a lower bound. All powers here are taken **after** fixing the parent. No compactness uniform over parents is used.

<a id="part-fast-powers-and-the-finite-graph-statement"></a>

#### (i) Statement

Fix an algebra row $F$ with $\delta\le |F|\le1$ on the closed bidisk, $A=A(\mathbb D^2), X=\mathbb T^2$, $t>0,\ 0<\eta<1$. Write $I\ne0$ for a proper rotation invariant closed ideal, for example $wA$. It contains a monomial, by Fourier projection. For $\Theta_j=z^{h_j} w^{k_j}$ with $h_j\to+\infty$ and integral $k_j$, assume $\Theta_j I\subset A$ on $X$. In particular $k_j=-1$ is allowed for $I=wA$. Set

$$
I_j=(\Theta_j-\eta)I,\qquad
  C_j(t)=\inf_{1-FY\in I_j}\|\,|1-FY|^2+t|Y|^2\,\|_\infty .
$$

 These are closed ideals since $|\Theta_j-\eta|\ge1-\eta$ on $X$. They are proper for all large $j$. In fact write $k_j^-=(-k_j)_+$; all elements are divisible by $z^{h_j}w^{(k_j)_+}-\eta w^{k_j^-}$ since $I\subset w^{k_j^-}A$. The latter inclusion follows from the Fourier support. Evaluate at $w=1,\ z=\eta^{1/h_j}$.

On $X$ put $\kappa=t/|F|^2$, $\kappa_*=\max_X\kappa$. For $D>\kappa_*$ define

<a id="equation-fast-powers-and-the-finite-graph-penalty-statement"></a>

$$
\begin{aligned}
  \omega_D&=\eta^{-2}+(\eta^{-2}-1)
                         \frac{\kappa D}{D-\kappa},\\
  C_I(t;\omega)&=\inf_{1-FY\in I}
                 \|\,\omega|1-FY|^2+t|Y|^2\,\|_\infty,\\
  D_*&=\inf\{D>\kappa_*: C_I(t;\omega_D)< D\}.
 \end{aligned}
\tag{3.2.28}
$$

 The weights decrease in $D$; the set is nonempty by an individual algebra inverse of $F$. Then

<a id="equation-fast-powers-and-the-finite-graph-penalty-statement-2"></a>

$$
\boxed{\qquad
    \liminf_j C_j(t)\ge D_*,
     \qquad \lim_j C_j(t)=D_*\quad\text{if }k_j\to+\infty .
       \qquad}
\tag{3.2.29}
$$

 In the one-sided case $I=wA,\ k_j=-1$, the residual constraint is precisely the ideal $(z^{h_j}-\eta w)A$. If both powers grow and $I=wA$, the constraint is $w(z^{h_j}w^{k_j}-\eta)A$.

<a id="part-fast-powers-and-the-finite-graph-a-pointwise-disk-calculation"></a>

#### (ii) A pointwise disk calculation

Freeze $x\in X,\ f=F(x),\ \kappa=t/|f|^2$. Consider disk algebra columns $Y(u)$ with fixed $Y(0)=Y_0$ and $fY(\eta)=1$. Put $r=1-fY$ and decompose

$$
Y=(1-r)f^*/|f|^2+U,\qquad fU=0 .
$$

 For any $D>\kappa$, the upper bound

$$
|r|^2+t|Y|^2=|r|^2+\kappa|1-r|^2+t|U|^2\le D
                                 \quad (|u|\le1)
$$

 is possible exactly when

<a id="equation-fast-powers-and-the-finite-graph-penalty-a-pointwise-disk-calculation"></a>

$$
\omega_D|1-fY_0|^2+t|Y_0|^2\le D .
\tag{3.2.30}
$$

 To verify this put $A_0=\sqrt{(1+\kappa)D-\kappa}$ and

$$
B=D-\kappa+\kappa r,\qquad
    y=A_0r/B,\qquad v=\sqrt{t(D-\kappa)}\,U/B .
$$

 The identity

$$
|B|^2-A_0^2|r|^2-t(D-\kappa)|U|^2
   =(D-\kappa)(D-|r|^2-\kappa|1-r|^2-t|U|^2)
$$

 shows $B\ne0$ on the specified ellipsoid and gives the unit ball condition $|y|^2+|v|^2\le1,\ fv=0$. The inverse is

$$
r=\frac{(D-\kappa)y}{A_0-\kappa y},\qquad
       U=\frac{A_0\sqrt{(D-\kappa)/t}\,v}{A_0-\kappa y};
$$

 here $A_0>\kappa$. The interpolation requirement is $y(\eta)=0$. Divide $y$ by $B_\eta(u)=(\eta-u)/(1-\eta u)$. The pair $(y/B_\eta,v)$ is in the closed unit ball on the boundary and hence inside. At zero this requires $|y(0)|^2/\eta^2+|v(0)|^2\le1$, equivalent to [(3.2.30)](#equation-fast-powers-and-the-finite-graph-penalty-a-pointwise-disk-calculation) by the identity and $A_0^2/(D-\kappa)=1+\kappa D/(D-\kappa)$. It suffices to set $y(u)=y(0)B_\eta(u)/\eta,\ v(u)=v(0)$ and transform back. In particular the choices depend continuously on all boundary parameters satisfying [(3.2.30)](#equation-fast-powers-and-the-finite-graph-penalty-a-pointwise-disk-calculation) at $D>\kappa_*$.

<a id="part-fast-powers-and-the-finite-graph-the-extra-variable"></a>

#### (iii) The extra variable

Let $\mathcal B$ consist of continuous $Y(x,u)$ on $X\times\overline{\mathbb D}$, analytic in $u$, with $Y(\cdot,0)\in A^m$. For now impose

<a id="equation-fast-powers-and-the-finite-graph-penalty-the-extra-variable"></a>

$$
1-FY(\cdot,0)\in I,\qquad FY(\cdot,\eta)=1 .
\tag{3.2.31}
$$

 The infimum of the uniform penalty in this class is exactly $D_*$. Indeed every value is at least $\kappa_*$ by the condition at $\eta$. For any strictly greater upper bound $D>\kappa_*$ on the penalty, [(3.2.30)](#equation-fast-powers-and-the-finite-graph-penalty-a-pointwise-disk-calculation) yields the low column estimate, with strict slack by decreasing $D$ a little and using monotonicity of the weights. Conversely a feasible low column in [(3.2.28)](#equation-fast-powers-and-the-finite-graph-penalty-statement) extends continuously by [Proposition 3.2.5(ii)](#part-fast-powers-and-the-finite-graph-a-pointwise-disk-calculation). With [(3.2.31)](#equation-fast-powers-and-the-finite-graph-penalty-the-extra-variable) write $1-FY=(u-\eta)S$. The quotient is continuous and analytic in $u$, including at the removed zero by the Cauchy formula. Its constant term is in $I$.

<a id="part-fast-powers-and-the-finite-graph-a-uniform-averaging-inequality-at-the-fixed-parent"></a>

#### (iv) A uniform averaging inequality at the fixed parent

For any $j$ choose feasible algebra $Y_j$, write $1-FY_j=(\Theta_j-\eta)S_j,\ S_j\in I$, and use near minimizers with uniformly bounded penalties. Such a bound exists by the fixed inverse $J$ of $F$. The functions $Y_j,S_j$ are uniformly bounded since $t>0,\ \eta<1$.

Average functions $g$ on $X$ to three circles by

$$
(T_j g)(x,u)=\int_X\Phi_n(x/x')\phi_n(u/\Theta_j(x'))
                                           g(x')\,dm_2(x'),
$$

 with product and single Fejér kernels of degrees $n=n_j\to\infty,\ n<h_j$. This is a probability average for each $(x,u)$, because every nonzero frequency in the last kernel has first-coordinate index of modulus at least $h_j$, too large for $\Phi_n$. Likewise its marginals on the differences of the first coordinate or the last coordinate concentrate at 1 uniformly, as does that of the second. More explicitly the integral of each of

$$
|x_1-x'_1|^2,\quad |x_2-x'_2|^2,\quad |u-\Theta_j(x')|^2
$$

 against this probability is $2/(n+1)$ once $n+1<h_j$; choose such $n$. This follows by expanding the three first harmonics. The conclusion needs no growth assumption on $k_j$. Hence a fixed continuous $F$ can be taken through this average up to $o(1)$ on uniformly bounded inputs. The factor $\Theta_j(x')$ can likewise be replaced by $u$.

For algebra inputs $T_jg$ is analytic in $u$, since the output index $(a,b,c)$ samples the coefficient of $g$ at $(a+h_jc,b+k_jc)$, impossible for $c<0$. The constant term is the product Fejér mean of $g$, so is in $A$, and in $I$ when $g\in I$ by rotation invariance. Set $S=T_jS_j$ and

$$
Y=T_jY_j+J\big(1-F T_jY_j-(u-\eta)S\big).
$$

 The correction is $o(1)$ in uniform norm by the preceding estimates at this fixed parent. These columns satisfy [(3.2.31)](#equation-fast-powers-and-the-finite-graph-penalty-the-extra-variable). Jensen on the joint vector $(1-FY_j,\sqrt t\,Y_j)$ bounds their penalty by the original one plus $o(1)$. This gives the lower bound in [(3.2.29)](#equation-fast-powers-and-the-finite-graph-penalty-statement-2), without interchanging an infimum and a weak limit.

<a id="part-fast-powers-and-the-finite-graph-the-recovery-sequence"></a>

#### (v) The recovery sequence

When $k_j\to+\infty$, approximate any $Y,S$ from [Proposition 3.2.5(iii)](#part-fast-powers-and-the-finite-graph-the-extra-variable) uniformly by polynomials in $u$ with continuous coefficients, keeping their exact constant terms. Approximate each positive power coefficient by a trigonometric polynomial on $X$. For any fixed such approximation, substitute $u=\Theta_j$. For all sufficiently large $j$ every positive power term then belongs to $A$, and even to $I$, since the two exponents exceed both exponents of a fixed monomial in $I$. The constant term of $S$ is already in $I$. Thus the approximants give algebra columns $Y'_j$ and $S'_j\in I$. Correct by

$$
J\big(1-FY'_j-(\Theta_j-\eta)S'_j\big)
$$

 in the column. For fixed $J$ the extra penalty tends to zero with the uniform approximation error. This proves the upper bound in [(3.2.29)](#equation-fast-powers-and-the-finite-graph-penalty-statement-2). The low coefficient constraint was essential. When $k_j=-1$ the positive powers also carry a constraint in $w$, and this recovery argument does not apply to unrestricted positive-power coefficients.

<a id="part-fast-powers-and-the-finite-graph-a-useful-quantitative-lower-bound"></a>

#### (vi) A useful quantitative lower bound

Since $\kappa\ge t$, we have $\omega_D\ge A=\eta^{-2}(1+t(1-\eta^2))$. Writing $C_I(t)=C_I(t;1)$, [(3.2.29)](#equation-fast-powers-and-the-finite-graph-penalty-statement-2) implies

<a id="equation-fast-powers-and-the-finite-graph-penalty-a-useful-quantitative-lower-bound"></a>

$$
\liminf_j C_j(t)\ge A\, C_I(t/A).
\tag{3.2.32}
$$

 In particular in the one-sided case, for the supremum over parents of fixed gap and length and arbitrary large powers, failure implies a lower bound at least $\eta^{-2}(1+t(1-\eta^2))S_z^2$, using $S_w=S_z$. The order of operations is legitimate because the supremum over exponents dominates the limit inferior at each fixed parent. If $|F|=1$ on $X$, the exact test [(3.2.28)](#equation-fast-powers-and-the-finite-graph-penalty-statement) uses a constant $\omega_D$ and reduces to $\omega_D C_I(t/\omega_D)<D$. There is no deduction of uniform approximation from this lower bound alone.

<a id="part-fast-powers-and-the-finite-graph-the-one-sided-lower-bound-can-be-strict"></a>

#### (vii) The one-sided lower bound can be strict

Take $F=(1,B_c(w))/\sqrt2,\ c=1/2$, with $B_c(w)=(c-w)/(1-cw)$. This is a closed-bidisk parent of gap $1/\sqrt2$, with boundary norm one. Let $I=wA$, $\eta^2=9/10,\ t=10$. For every $h\ge1$ the one-sided constraint $1-FY\in(z^h-\eta w)A$ implies $FY=1$ at $w=c,\ z=(\eta c)^{1/h}$. Thus $|Y|\ge\sqrt2$ there and $C_j(10)\ge20$ by the maximum principle. The constant column $(\sqrt2,0)^t$ attains 20 exactly.

On the other hand the low constant column $Y_0=F(0)^*/|F(0)|^2$ has squared norm $8/5$ and

$$
R_0=\frac{c(c-B_c(w))}{1+c^2}\in wA,\qquad
                                   \|R_0\|_\infty=3/5 .
$$

 At $D=18$, $\kappa=10$ and $\omega_D=65/18$. Therefore $t|Y_0|^2+\omega_D|R_0|^2\le16+13/10<18$. By continuity $D_*<18$. In particular the two-sided limit in [(3.2.29)](#equation-fast-powers-and-the-finite-graph-penalty-statement-2) is strictly less than the one-sided value, even with a fixed gap, a fixed length and an inner boundary row.

<a id="part-fast-powers-and-the-finite-graph-the-case-with-no-initial-ideal-constraint"></a>

#### (viii) The case with no initial ideal constraint

The calculation also allows $I=A$ when $k_j\ge0$. The ideals $I_j$ are still proper, and the proof used no properness of the initial ideal. Write $M$ for the infimum uniform inverse norm of $F$. Then

<a id="equation-fast-powers-and-the-finite-graph-penalty-the-case-with-no-initial-ideal"></a>

$$
C_A(s;1)=\frac{s M^2}{1+sM^2}\qquad(s>0).
\tag{3.2.33}
$$

 Indeed use a scaled near inverse for the upper bound, with scaling $1/(1+sM^2)$. For the lower bound use [(3.2.20)](#equation-penalties-for-general-ideals-and-the-sharp-projection-formula) with the zero ideal at a minimizing constant vector (the cost for the zero ideal at parameter 1 is $M^2$). At that probability $|\int FY|\le\|Y\|_2/M$, so $\int |1-FY|^2\ge(1-\|Y\|_2/M)_+^2$. Minimize the sum with $s\|Y\|_2^2$ to get the stated lower bound.

In particular if the boundary norm of $F$ equals one everywhere, the two-sided limit $D_*$ with $I=A$ is the infimum over $D>t$ satisfying

<a id="equation-fast-powers-and-the-finite-graph-penalty-the-case-with-no-initial-ideal-2"></a>

$$
\frac{1}{t M^2}+\frac{1}{\omega_D}>
                                                   \frac1D .
\tag{3.2.34}
$$

 For a sequence of such parents with $M\to\infty$ the corresponding limits $D_*$ tend to

<a id="equation-fast-powers-and-the-finite-graph-penalty-the-case-with-no-initial-ideal-3"></a>

$$
D_\infty(t,\eta)=
         \frac{1+t+\sqrt{(1+t)^2-4\eta^2 t}}{2\eta^2}.
\tag{3.2.35}
$$

 Indeed $\omega_D$ decreases from infinity as $D\downarrow t$ is approached from above, in the sense that its derivative in $D$ is negative and its right limit at $t$ is infinite. The equation $D=\omega_D$ has unique root above $t$, given by [(3.2.35)](#equation-fast-powers-and-the-finite-graph-penalty-the-case-with-no-initial-ideal-3). For each fixed $D$ strictly between $t$ and this root, [(3.2.34)](#equation-fast-powers-and-the-finite-graph-penalty-the-case-with-no-initial-ideal-2) eventually fails. Every $D$ above the root satisfies it. This verifies the iterated limit, first the two powers at each parent, then the inverse cost. The statement is conditional on the indicated sequence and does not assert existence of such parents.

<a id="section-angles-moment-tolerance-and-the-strict-quarter-criterion"></a>

## 3.3. Angles, moment tolerance and the strict quarter criterion

The moment constraint is now an angle condition on the constant vector relative to the closed ideal. Changing the law by the squared modulus of a separating vector gives the upper estimate. Recovering the angle in the other direction is needed for sharpness. In particular, the value $1/4$ at $r=1/2$ and $S_z=1$ in [Theorem 3.3.2](#theorem-quadratic-moment-tolerance-on-the-semigroup) is an equality.

<a id="proposition-the-exact-angle-for-inexact-quadratic-moments"></a>

### Proposition 3.3.1. The exact angle for inexact quadratic moments

Use an individual algebra row $F$ with a right inverse, norm at most one, and any proper closed ideal $I$ of the bidisk algebra $A$. In particular the parent may have the original length and gap on the entire closed bidisk. All laws are probabilities on the distinguished boundary.

<a id="part-the-exact-angle-for-inexact-quadratic-a-finite-budget-formula"></a>

#### (i) A finite-budget formula

For a law $\rho$ write $H_\rho=\overline A^{L^2(\rho)}$, $Q_\rho$ for orthogonal projection onto $\overline I^{L^2(\rho)}$ in $H_\rho$, $P_\rho=1-Q_\rho$, and

$$
u_\rho=\|P_\rho 1\|^2,\qquad p_\rho=\|M_F^*1\|^2 .
$$

 Here $M_F$ denotes row multiplication on $H_\rho$. Use $0\le r\le1$, and permit

$$
\mathcal L_{I,r}^{(2)}=
 \{\nu:\ |\int h\,d\nu|\le r\|h\|_{2,\nu}\ \ (h\in I)\}
              =\{\nu:\ \|Q_\nu1\|\le r\}.
$$

 This differs from [(3.2.1)](#equation-first-norm-budgets-and-inexact-moments-the-formula). At $r=0$ it is the same exact moment condition. Put

$$
\Phi_r(u)=\begin{cases}
  \sqrt{(1-r^2)u}+r\sqrt{1-u},&0\le u\le 1-r^2,\\
  1,&1-r^2\le u\le1 .
 \end{cases}
$$

 For every $K>0$,

<a id="equation-the-exact-angle-for-inexact-quadratic-moments-a-finite-budget-formula"></a>

$$
\boxed{\quad
 \sup_{\nu\in\mathcal L_{I,r}^{(2)}} b_K(F,\nu)
          =\max_\rho\big(\Phi_r(u_\rho)-K\sqrt{p_\rho}\big)_+ .
       \quad}
\tag{3.3.1}
$$

 The budget in $b_K$ is a second norm budget in the current law. The maximum on the right is over **all** probabilities. At $r=0$ this is [(3.2.24)](#equation-penalties-for-general-ideals-and-the-sharp-constant-vector-formula-and-numerical-checks). At $r=1$ it is the unrestricted formula.

For the upper bound, second norm separation of the image of the closed ball gives

$$
b_K(F,\nu)=\sup_{\|y\|=1,\ y\in H_\nu}
             (|\langle1,y\rangle|-K\|M_F^*y\|)_+ .
$$

 Indeed one may take the closed ball in the analytic completion by density and scaling. Take $\rho=|y|^2\nu$. Multiplication by $y$ is an isometry $H_\rho\to H_\nu$ intertwining the algebra, with the ideal closure going into the ideal closure. Consequently

$$
\|M_F^*y\|_{H_\nu^m}\ge\sqrt{p_\rho},\qquad
             \|P_\nu y\|\le\sqrt{u_\rho}.
$$

 The latter follows by subtracting the image of $Q_\rho1$. Use Cauchy–Schwarz on the two orthogonal summands of $\langle1,y\rangle$. The largest possible upper bound for $\|Q_\nu1\|\le r,\ \|P_\nu y\|\le\sqrt{u_\rho}$ is $\Phi_r(u_\rho)$, by taking the smallest allowed angle between the two pairs of component norms. This proves the upper estimate.

<a id="part-the-exact-angle-for-inexact-quadratic-realizing-the-optimal-angle"></a>

#### (ii) Realizing the optimal angle

For completeness, the lower bound needs a boundedness property of the maximizer. The function $u_\rho$ is concave upper semicontinuous, by the infimum of $\int |1-h|^2d\rho$ over $h\in I$. The function $p_\rho$ is convex lower semicontinuous by the supremum of $\int(2\Re FG-|G|^2)d\rho$ over algebra columns. It is bounded below by the reciprocal squared norm of any individual inverse. Since $\Phi_r$ is continuous nondecreasing, there is a maximizing $\rho$ in [(3.3.1)](#equation-the-exact-angle-for-inexact-quadratic-moments-a-finite-budget-formula). Assume the maximum is positive and write $u=u_\rho$, $p=p_\rho$. If $u\ge1-r^2$, use $\nu=\rho,\ y=1$. Otherwise $r<1$ and $u>0$. Indeed, at $u=0$, mixing a fraction $s\downarrow0$ of any exact-moment probability increases the first term by at least $c_r\sqrt s-O(s)$, while the cost increases by at most $O(s)$. Existence of such probabilities is recalled in [Proposition 3.2.3(iv)](#part-penalties-for-general-ideals-and-the-finite-estimates-and-exact-probabilities).

In the remaining case put

$$
A_0=\sqrt{(1-r^2)/u},\qquad d=r/\sqrt{1-u},\qquad
    \theta=1-d/A_0>0,\qquad t=(A_0-d)\sqrt p/K .
$$

 Here $2\Phi_r'(u)=A_0-d>0$. For every law $\rho'$, compare to $(1-s)\rho+s\rho'$. By monotonicity and the two convexity directions, the objective at the mixture is at least its value computed on the linear interpolations of $u,p$. Taking the right derivative of the latter at zero shows that $\rho$ maximizes $u_{\rho'}-p_{\rho'}/t$. This step does not assert joint concavity of the objective.

Write $\lambda^2=1-u+p/t$. By [(3.2.20)](#equation-penalties-for-general-ideals-and-the-sharp-projection-formula) this equals $1/C(t)$, where

$$
C(t)=\inf_{1-FY\in I}
                      \|\,|1-FY|^2+t|Y|^2\,\|_\infty .
$$

 In using [(3.2.20)](#equation-penalties-for-general-ideals-and-the-sharp-projection-formula), the infimum over unit vectors and laws is attained by a constant for some law, so optimizing our constant-vector expression suffices. We claim for this particular maximizing law that

<a id="equation-the-exact-angle-for-inexact-quadratic-moments-realizing-the-optimal-angle"></a>

$$
\|Q_\rho1\|_\infty\le\lambda .
\tag{3.3.2}
$$

 Indeed take feasible $Y_n$ with costs tending to $C(t)$ and $R_n=1-FY_n$. The vector $(\sqrt t\,Y_n,R_n)$ has scalar product one with $(M_F^*1/\sqrt t,Q_\rho1)$ of norm $\lambda$. The squared norms of the former are at most $C(t)+o(1)$. They therefore converge strongly as vectors to $C(t)(M_F^*1/\sqrt t,Q_\rho1)$. Passing to an almost everywhere convergent subsequence proves [(3.3.2)](#equation-the-exact-angle-for-inexact-quadratic-moments-realizing-the-optimal-angle). In particular this argument includes $C(t)\le1$.

Since $K\sqrt p<\Phi_r(u)=A_0u+d(1-u)$,

$$
\lambda^2=1-u+\frac{K\sqrt p}{A_0-d}
                     <\frac{A_0}{A_0-d}=\frac1\theta .
$$

 It follows that $v=A_0P_\rho1+dQ_\rho1=A_0(1-\theta Q_\rho1)$ is invertible as a bounded multiplier on both $H_\rho$ and its ideal closure. In fact $Q_\rho1$ is bounded and lies in the ideal closure, hence is a multiplier by approximation on algebra vectors, and $\theta\lambda<1$ allows a geometric series. Also $\|v\|_2=1$. Multiplication by $v$ is now a **surjective** isometry from the analytic space of $\nu=|v|^2\rho$ onto $H_\rho$, carrying ideal closure onto ideal closure. To see surjectivity use equality of the two analytic spaces as sets by the bounded positive change of density and the multiplier inverse. Thus

$$
\|Q_\nu1\|=\|Q_\rho v\|=r,\qquad
 |\langle1,1/v\rangle_\nu|=\Phi_r(u),\qquad
          \|M_F^*(1/v)\|_{H_\nu^m}=\sqrt p.
$$

 The unit vector $1/v$ proves the lower bound in [(3.3.1)](#equation-the-exact-angle-for-inexact-quadratic-moments-a-finite-budget-formula).

<a id="part-the-exact-angle-for-inexact-quadratic-one-consequence-for-any-sequence-of-laws"></a>

#### (iii) One consequence for any sequence of laws

Suppose a family of parents and ideals has vanishing limiting worst $b_K$ on the exact moment laws. For a sequence of arbitrary probabilities $\nu_j$ with $\|Q_{\nu_j}1\|\to r$,

<a id="equation-the-exact-angle-for-inexact-quadratic-moments-one-consequence-for-any-sequence-of"></a>

$$
\lim_{K\to\infty}\limsup_j b_K(F_j,\nu_j)\le r .
\tag{3.3.3}
$$

 Indeed in [(3.3.1)](#equation-the-exact-angle-for-inexact-quadratic-moments-a-finite-budget-formula) a positive term requires $p_\rho\le K^{-2}$. For such a law [(3.2.24)](#equation-penalties-for-general-ideals-and-the-sharp-constant-vector-formula-and-numerical-checks) at budget $\sqrt K$ gives $\sqrt{u_\rho}\le \sup_{\tau\in\mathcal P_I}  b_{\sqrt K}(F,\tau)+1/\sqrt K$. Apply continuity, using a slightly larger moment tolerance if necessary. The two-center laws of [(5.2.3)](dual-tests-and-two-coordinate-trace-costs.md#equation-sharp-rectangle-bounds-and-projections-for-product-a-relative-all-center-inequality-for) have the reverse bound in [(5.2.4)](dual-tests-and-two-coordinate-trace-costs.md#equation-sharp-rectangle-bounds-and-projections-for-product-a-relative-all-center-inequality-for-2) when $\epsilon_j\to0$, with $r=\lim\|M_D^*1\|$ where the ideal is $D A$. Thus those examples saturate [(3.3.3)](#equation-the-exact-angle-for-inexact-quadratic-moments-one-consequence-for-any-sequence-of) under $S_z\le1$, consistently with [(5.2.7)](dual-tests-and-two-coordinate-trace-costs.md#equation-sharp-rectangle-bounds-and-projections-for-product-identification-of-the-large-projection-at-3).

The quadratic moment allowance and a first norm moment allowance need not lead to the same limiting problem. [Theorem 3.3.2](#theorem-quadratic-moment-tolerance-on-the-semigroup) gives the exact limiting formula also for other residual powers.

<a id="theorem-quadratic-moment-tolerance-on-the-semigroup"></a>

### Theorem 3.3.2. Quadratic moment tolerance on the semigroup

This is an explicit limiting formula, valid for all finite residual powers with one and the same error value for their integrals. The moments here have **second norm** tolerance, as in [Proposition 3.3.1](#proposition-the-exact-angle-for-inexact-quadratic-moments). The first norm tolerance [(3.2.1)](#equation-first-norm-budgets-and-inexact-moments-the-formula) has a different formula.

<a id="part-quadratic-moment-tolerance-on-the-semigroup-three-different-cases"></a>

#### (i) Three different cases

Let $\mathscr C$ be a nonempty family of pairs $(F,I)$ where $F$ is a finite algebra row of norm at most one having an individual algebra inverse on the bidisk and $I$ a proper closed ideal of $A=A(\mathbb D^2)$. Put

$$
s=\lim_{K\to\infty}\sup_{(F,I)\in\mathscr C}
       \inf_{\|H\|_\infty\le K,\ 1-FH\in I}\|1-FH\|_\infty ,
$$

 with an infeasible infimum equal to infinity. In the application $I=zA,\ s=S_z(m,\delta)$, and all parent rows satisfy $\delta\le|F|\le1$ on the whole closed bidisk. Use $0\le r\le1,\ 1\le p<\infty,\ 1\le q\le\infty$. With $G$ an algebra column and probability laws as in [(3.3.1)](#equation-the-exact-angle-for-inexact-quadratic-moments-a-finite-budget-formula),

<a id="equation-quadratic-moment-tolerance-on-the-semigroup-three-different-cases"></a>

$$
\boxed{\quad
 \lim_{K\to\infty}
 \sup_{\substack{(F,I)\in\mathscr C\\
                   \nu\in\mathcal L_{I,r}^{(2)}}}
   \inf_{\|G\|_{L^q(\nu)}\le K}\int |1-FG|^p\,d\nu
    =
 \begin{cases}
     0,&s<1,\\
     r^2,&s=1,\\
     \Phi_r(1-s^{-2})^2,&1<s\le\infty .
 \end{cases} \quad}
\tag{3.3.4}
$$

 Here $1/\infty=0$. For $1<s<\infty,\ a=1/s$ the last value is

$$
\big(\sqrt{(1-r^2)(1-a^2)}+ra\big)^2\quad(r<a)
       \qquad\text{and}\qquad 1\quad(r\ge a).
$$

 The upper estimate uses one column with **uniform** norm at most $K$ per pair, independent of $\nu$. Thus the same limiting formula holds for that stronger order and budget. At $r=0$ the slice value is $B_z^2$. For fixed $0<r<1$ a strict improvement below $r^2$ for the entire class would prove the full uniform corona estimate. Indeed all three cases are disjoint at such $r$.

<a id="part-quadratic-moment-tolerance-on-the-semigroup-explicit-upper-bound"></a>

#### (ii) Explicit upper bound

If $s<1$, a common bound with residual strictly less than one gives exact inversion by division. For $1\le s<\infty$, choose $s'>s$, a common finite uniform budget on $H$, and $W=(1-FH)/s'\in I$ of norm at most one. Put $a=1/s'$. The trivial column suffices if $r\ge a$. For $0\le r<a$ set

$$
A_0=\sqrt{(1-r^2)/(1-a^2)},\qquad d=a-r/A_0\in(0,1).
$$

 For $y=1/(1-dW)$ one has $y-1=dWy\in I$, so

$$
\|y\|_2^2\le 1+2rd\|y\|_2+d^2\|y\|_2^2 .
$$

 The positive root is $A_0$, by $(1-d^2)A_0^2-2rd A_0=1$. Use the disk algebra function

<a id="equation-quadratic-moment-tolerance-on-the-semigroup-explicit-upper-bound"></a>

$$
f(t)=\left(\frac{1-da}{1-dt}\right)^{2/p},
 \qquad G=H\,\frac{1-f(W)}{1-s'W}.
\tag{3.3.5}
$$

 The quotient is evaluated after removing its singularity at $a$, using the analytic power positive at zero. Its norm is bounded in terms of the displayed parameters. The residual is $f(W)$ and

$$
\int |f(W)|^p\,d\nu\le (1-da)^2 A_0^2
       =\big(\sqrt{(1-r^2)(1-a^2)}+ra\big)^2 .
$$

 Let $s'\downarrow s$. This includes $s=1$, where $a\uparrow1$ and the right side tends to $r^2$. The case $s=\infty$ requires only the trivial upper bound.

<a id="part-quadratic-moment-tolerance-on-the-semigroup-lower-bounds-with-bounded-dual-tests"></a>

#### (iii) Lower bounds with bounded dual tests

Use [(3.2.19)](#equation-penalties-for-general-ideals-and-the-sharp-a-law-and-two-kinds-of). We give the lower estimate with $q=1$, using bounded scalar functions $Z$ such that

<a id="equation-quadratic-moment-tolerance-on-the-semigroup-lower-bounds-with-bounded-dual-tests"></a>

$$
\|Z\|_{p',\nu}\le1,\qquad
  \left|\int ZFG\,d\nu\right|\le e\int|G|\,d\nu,\qquad
          \int Z\,d\nu\longrightarrow L^{1/p},\quad e\to0,
\tag{3.3.6}
$$

 where $L$ is the claimed answer, with conjugate exponent $p'=\infty$ if $p=1$. Hölder then gives the lower estimate at each fixed budget. For each interior tolerance the tests can be made with $\|Z\|_\infty$ uniformly bounded along their sequence. When needed, pass through tolerances below the given one and use continuity of the answer.

Suppose first that $s=1$. Then the exact inverse costs are unbounded, since a uniform bound would give $s=0$. For the zero ideal at each such parent, [(3.2.19)](#equation-penalties-for-general-ideals-and-the-sharp-a-law-and-two-kinds-of) gives a law $\sigma$ with $|\int FG\,d\sigma|\le e\int |G|\,d\sigma$, where $e$ is the reciprocal inverse cost. Indeed take the penalty parameter equal to one. When $r>0$ let

$$
\nu=(1-r^2)\nu_0+r^2\sigma,\qquad
 Z=r^{2/p}\,\frac{d\sigma}{d\nu},\qquad \nu_0\in\mathcal P_I .
$$

 The required moment bound follows from Cauchy–Schwarz on $\sigma$, and [(3.3.6)](#equation-quadratic-moment-tolerance-on-the-semigroup-lower-bounds-with-bounded-dual-tests) follows with error $r^{2/p-2}e$ since $d\sigma/d\nu\le r^{-2}$. For $r=0$ the lower bound is zero. The same mixture works at $r=1$ whenever there is no uniform inverse bound.

Now suppose $1<s<\infty,\ a=1/s$. For the penalty $C(t)$ of [(3.2.20)](#equation-penalties-for-general-ideals-and-the-sharp-projection-formula) one has

<a id="equation-quadratic-moment-tolerance-on-the-semigroup-lower-bounds-with-bounded-dual-tests-2"></a>

$$
\lim_{t\downarrow0}\sup_{\mathscr C} C(t)=s^2.
\tag{3.3.7}
$$

 Indeed use any fixed uniform budget for the upper estimate. For the lower, a finite uniform bound on $C(t)$ with slack imposes a common budget on the columns at that $t$. For $s=\infty$ the supremum is infinite at every positive $t$.

Take $t_j\downarrow0$ and pairs with $C_j(t_j)\to s^2$. Suppress the index on the quantities in [(3.2.19)](#equation-penalties-for-general-ideals-and-the-sharp-a-law-and-two-kinds-of), writing $\lambda=C(t)^{-1/2}$, $\sigma$ for its law, and $V,W$ for its column and scalar of joint pointwise norm one. Thus

$$
|\int FG\,d\sigma|\le\lambda\sqrt t\int |G|\,d\sigma,\qquad
      x=Q_\sigma1=\lambda W,\qquad
       \lambda\to a.
$$

 The annihilation identity also holds with $G$ multiplied by any bounded element of $H_\sigma$, by approximation. We have $\|x\|_2\to a$. In fact for each fixed $s'>s$ the uniformly budgeted residual $R=1-FH\in I$ of norm at most $s'$ satisfies $1-o(1)\le|\int R\,d\sigma|\le s'\|x\|_2$. Then let $s'\downarrow s$ and use $\|x\|_2\le\lambda$. It follows that $\int(1-|W|^2)d\sigma\to0$. Moreover

<a id="equation-quadratic-moment-tolerance-on-the-semigroup-lower-bounds-with-bounded-dual-tests-3"></a>

$$
\int W^n\,d\sigma=\lambda\int |W|^2 W^{n-1}\,d\sigma
                 \longrightarrow a^n\qquad(n\ge1)
\tag{3.3.8}
$$

 by induction, since $W^n$ is in the ideal closure.

For $r<a$ put $l=\|x\|_2$,

$$
A_0=\sqrt{\frac{1-r^2}{1-l^2}},\qquad
 v=A_0(1-x)+(r/l)x,\qquad \nu=|v|^2\sigma,\qquad
                  Z=v^{2/p}/|v|^2 .
$$

 Eventually $l>r,\ \|x\|_\infty\le\lambda<1$ uniformly away from one. The power uses the right half-plane branch, and $v,v^{-1},v^{2/p}$ are uniformly bounded multipliers, by convergent power series in $x$. The two summands in $v$ are orthogonal, so $\nu$ is a probability. For $h\in I$, $hv$ is in the ideal closure and

$$
|\int h\,d\nu|=|\langle hv,v\rangle_\sigma|
                              \le r\|h\|_{2,\nu}.
$$

 The chosen $Z$ has conjugate norm one. Use the pointwise dual bound with $v^{2/p}G$ to get [(3.3.6)](#equation-quadratic-moment-tolerance-on-the-semigroup-lower-bounds-with-bounded-dual-tests), since $|v|$ is bounded below. Finally [(3.3.8)](#equation-quadratic-moment-tolerance-on-the-semigroup-lower-bounds-with-bounded-dual-tests-3) gives

$$
\int Z\,d\nu=\int v^{2/p}d\sigma
         \longrightarrow
   \big(\sqrt{(1-r^2)(1-a^2)}+ra\big)^{2/p}.
$$

 Here the functions of $W$ converge uniformly on the closed unit disk to an analytic function, which may first be approximated by one fixed polynomial. At $r\ge a$ let tolerances below $a$ increase to $a$. If $s=\infty$, choose penalties with $\lambda\to0$ and $t\to0$. Use $v=(1-x)/\|1-x\|\to1$ uniformly, which gives the lower bound one even with exact moments. This completes [(3.3.4)](#equation-quadratic-moment-tolerance-on-the-semigroup-three-different-cases).

<a id="part-quadratic-moment-tolerance-on-the-semigroup-keeping-the-same-answer-directly-on"></a>

#### (iv) Keeping the same answer directly on [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies)

Now take only $I=zA$ and the original parent class. On the curve $t\mapsto(t^N,t^{N+1})$ use the same positive polynomial bounds, degrees and arbitrary divergent envelope as in [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice). In the version with tolerance $r$, require the polynomial law $\rho\,dm_2$ to have the permitted quadratic tolerance and require its restriction $p_N\,dm$ to satisfy

<a id="equation-quadratic-moment-tolerance-on-the-semigroup-keeping-the-same-answer-directly-on"></a>

$$
\left|\int t^N h(t)p_N(t)\,dm(t)\right|
             \le r\|h\|_{L^2(p_Ndm)}
                         \qquad(h\in A_{\Gamma_N}).
\tag{3.3.9}
$$

 Then the limiting worst integral in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies), with powers and budgets as in [(3.3.4)](#equation-quadratic-moment-tolerance-on-the-semigroup-three-different-cases), has **exactly** value [(3.3.4)](#equation-quadratic-moment-tolerance-on-the-semigroup-three-different-cases). One can require $N$ arbitrarily large. The upper estimate even drops the polynomial-law moment requirement. At $r=0$ the original conditions already give [(3.3.9)](#equation-quadratic-moment-tolerance-on-the-semigroup-keeping-the-same-answer-directly-on).

For the upper estimate lift the curve probability to the torus by its parametrization. The restriction of any $z$-multiple is a $t^N$-multiple of a semigroup function. The common column from [Theorem 3.3.2(ii)](#part-quadratic-moment-tolerance-on-the-semigroup-explicit-upper-bound) therefore works on every permitted curve.

Here are details of the reverse transfer so that a moving first norm column and an arbitrary residual power are covered at once. Fix a law and a bounded test $Z$ from [(3.3.6)](#equation-quadratic-moment-tolerance-on-the-semigroup-lower-bounds-with-bounded-dual-tests). Use a tolerance $r'<r$ first if $r>0$, or exact moments if $r=0$. First convolve by a continuous probability kernel supported on a small neighborhood of the identity, and mix in a fraction $\eta$ of Haar. Both operations retain the moment condition by rotation, averaging and Cauchy–Schwarz. On this sampling space let $x$ be the old sample and $y$ its rotated output, using an independent Haar output in the added part. Let $Z_1(y)$ be the conditional expectation of $Z(x)$ on the convolution part and zero on the added part, conditioned on $y$ in the whole mixture. Its $p'$ norm is at most one, it is uniformly bounded by $\|Z\|_\infty$, and its mean is $(1-\eta)\int Z\,d\nu$. For any algebra column $G$, apply [(3.3.6)](#equation-quadratic-moment-tolerance-on-the-semigroup-lower-bounds-with-bounded-dual-tests) to each rotation of $G$. Replacing $F(x)$ by $F(y)$ costs at most

$$
\|Z\|_\infty\int |F(x)-F(y)|\,|G(y)|\,d\mathbb P(x,y)
$$

 on the convolution part. To make this small **relative** to the output first norm, use the uniform modulus of $F$ on the support of the rotation kernel. Next convolve by product Fejér kernels of sufficiently high degree, obtaining the strictly positive polynomial density $\rho$. In this step the input density $d$ is continuous and bounded below by $\eta$, so the relative loss is at most

$$
\frac{\|Z\|_\infty}{\eta}
       \sup_y\int |F(x)-F(y)|d(x)\Phi_D(y/x)\,dm_2(x)
                                                \longrightarrow0.
$$

 In these two operations take the conditional expectation successively, writing $Z_1$ for the final output. The new test satisfies [(3.3.6)](#equation-quadratic-moment-tolerance-on-the-semigroup-lower-bounds-with-bounded-dual-tests) up to the indicated arbitrarily small losses for the fixed law. A direct first convolution of an arbitrary singular law by kernels with long tails would require a separate justification.

For the last transfer write $\tau_N$ for the Haar curve law, $\Phi_D$ for the product Fejér kernel with $D=\lfloor N/2\rfloor$, and $p_N=\rho|_{\rm curve}$. For a curve function $g$ define

$$
Jg(x)=\int \Phi_D(x/y)g(y)\,d\tau_N(y).
$$

 It is analytic for analytic semigroup $g$, and belongs to $zA$ when $g\in t^N A_{\Gamma_N}$. Indeed the nonzero lattice shifts $\mathbb Z(N+1,-N)$ of an analytic index have one coordinate at least $N$, hence are not retained. By the same calculation $\int\Phi_D(x/y)d\tau_N(y)=1$. Write $\rho_D=\Phi_D*\rho$, $a_D=\|\rho_D/\rho-1\|_\infty\to0$. Jensen gives

$$
\|Jg\|_{2,\rho}^2\le(1+a_D)\|g\|_{2,p_N}^2,\qquad
 \left|\int Jg\,\rho\,dm_2-\int g p_N\,dm\right|
                                     \le a_D\|g\|_{2,p_N}.
$$

 This gives [(3.3.9)](#equation-quadratic-moment-tolerance-on-the-semigroup-keeping-the-same-answer-directly-on) eventually with the slack $r'<r$. At zero tolerance use exact moment agreement as in [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice).

Finally use the curve test

$$
Z_N(y)=\frac{\int Z_1(x)\rho(x)\Phi_D(x/y)\,dm_2(x)}{\rho(y)}
                           \quad(y\text{ on the curve}).
$$

 It has the same mean against $p_N$ as $Z_1$ against $\rho$, and conjugate norm at most $1+a_D$, by Jensen with total weight $\rho_D(y)/\rho(y)$, also valid at $p'=\infty$. The pairing with $FG$ differs from that of $Z_1$ with $F\,JG$ by at most

$$
\frac{\|Z_1\|_\infty}{\min\rho}
  \sup_y\int |F(x)-F(y)|\rho(x)\Phi_D(x/y)\,dm_2(x)
                                     \cdot\|G\|_{1,p_N}.
$$

 The coefficient tends to zero, and $\|JG\|_{1,\rho}\le(1+a_D)\|G\|_{1,p_N}$. This proves the claimed transfer, choosing $N$ after the fixed parent, law and polynomial smoothing, then letting the auxiliary losses vanish at the fixed budget. Finally let $r'\uparrow r$ when used. This preserves the order of the outer limit in $K$.

The formula distinguishes equality from strictness at positive tolerance. It supplies no strict improvement on the full family, and does not prove $B_z=0$.

<a id="proposition-penalized-angle-and-simultaneous-exact-inverses"></a>

### Proposition 3.3.3. Penalized angle and simultaneous exact inverses

We continue [Proposition 3.3.1](#proposition-the-exact-angle-for-inexact-quadratic-moments). All claims in [Proposition 3.3.3(i)](#part-penalized-angle-and-simultaneous-exact-inverses-one-function-of-a-real-variable)–[Proposition 3.3.3(iii)](#part-penalized-angle-and-simultaneous-exact-inverses-proof-of) are at one fixed pair $(F,I)$. Write $C(t)$ as in [(3.2.20)](#equation-penalties-for-general-ideals-and-the-sharp-projection-formula), and let $\mathfrak m$ be the individual uniform inverse cost.

<a id="part-penalized-angle-and-simultaneous-exact-inverses-one-function-of-a-real-variable"></a>

#### (i) One function of a real variable

For $0\le u\le1$, put

$$
H(u)=\min_{\rho:\ u_\rho\ge u} p_\rho,\qquad B_r(u)=\Phi_r(u)^2 .
$$

 The minimum is attained by compactness. The function $H$ is nondecreasing, finite, lower semicontinuous and convex, by the two semicontinuity and convexity directions in [Proposition 3.3.1(ii)](#part-the-exact-angle-for-inexact-quadratic-realizing-the-optimal-angle) and mixtures. In particular $H(0)=1/\mathfrak m^2$, by [(3.2.20)](#equation-penalties-for-general-ideals-and-the-sharp-projection-formula) for the zero ideal. For every $t>0$

<a id="equation-penalized-angle-and-simultaneous-exact-inverses-one-function-of-a-real-variable"></a>

$$
\min_{0\le u\le1}(H(u)-tu)= t(1/C(t)-1),\qquad
 H(u)=\sup_{t>0}t\big(u-1+1/C(t)\big).
\tag{3.3.10}
$$

 For the first equality take the best allowed $u$ at each law and use [(3.2.20)](#equation-penalties-for-general-ideals-and-the-sharp-projection-formula). The second follows from the supporting lines of a finite nondecreasing convex function on an interval, using limits at the endpoints and the constant line as $t\downarrow0$. Indeed the first equality shows $t/C(t)\to H(0)$. Thus [(3.3.1)](#equation-the-exact-angle-for-inexact-quadratic-moments-a-finite-budget-formula) may be computed solely from $C(t)$, as the maximum of $(\Phi_r(u)-K\sqrt{H(u)})_+$ on this interval.

<a id="part-penalized-angle-and-simultaneous-exact-inverses-a-joint-penalty-with-the-same-column-for-all-laws"></a>

#### (ii) A joint penalty with the same column for all laws

Fix $\alpha\ge0$ and set

$$
L_{\alpha,r}=\sup_{\nu\in\mathcal L_{I,r}^{(2)}}\inf_G
          \int (|1-FG|^2+\alpha |G|^2)\,d\nu\qquad(\alpha>0).
$$

 For $\alpha=0$ use $L_{0,r}$ for the supremum of the **exact inverse** cost squared, with $\int |G|^2d\nu$ minimized over algebra columns satisfying $FG=1$. Write $d_\alpha=\alpha$ for $\alpha>0$ and $d_0=1$. Then, putting $k_t=1/C(t)+\alpha/t$,

<a id="equation-penalized-angle-and-simultaneous-exact-inverses-a-joint-penalty-with-the-same"></a>

$$
\boxed{\begin{aligned}
 L_{\alpha,r}/d_\alpha
  &=\max_{0\le u\le1} \frac{B_r(u)}{H(u)+\alpha}\\
  &=\inf_{\substack{t>0\\ k_t>1}}\frac1t
          \left(\frac{1-r^2}{k_t}+\frac{r^2}{k_t-1}\right).
 \end{aligned}}
\tag{3.3.11}
$$

 In either definition the infimum in $G$ may be taken before the supremum on $\nu$. In particular

<a id="equation-penalized-angle-and-simultaneous-exact-inverses-a-joint-penalty-with-the-same-2"></a>

$$
\boxed{\quad
 L_{0,r}=\inf_{t>0,\ C(t)<1}\frac{C(t)}{t}
                 \left(1+\frac{r^2 C(t)}{1-C(t)}\right).\quad}
\tag{3.3.12}
$$

 Thus each optimal common cost is concave nondecreasing in $r^2$ for fixed $\alpha$.

<a id="part-penalized-angle-and-simultaneous-exact-inverses-proof-of"></a>

#### (iii) Proof of [(3.3.11)](#equation-penalized-angle-and-simultaneous-exact-inverses-a-joint-penalty-with-the-same)

At a fixed law and $\alpha>0$, use the Hilbert dual formula

<a id="equation-penalized-angle-and-simultaneous-exact-inverses-proof-of"></a>

$$
L_\alpha(\nu)/\alpha
     =\sup_{\|y\|=1}\frac{|\langle1,y\rangle|^2}
                             {\|M_F^*y\|^2+\alpha}.
\tag{3.3.13}
$$

 This follows by completing the square and the inverse quadratic form of $M_FM_F^*+\alpha$. For exact inversion one uses the same right side at $\alpha=0$, with left side the squared least inverse norm. The row multiplication has a bounded right inverse at the individual problem. A solution in the analytic closure can be approximated by algebra columns and the error corrected with any individual algebra inverse, so the least norms agree.

Maximize $B_r(u_\rho)/(p_\rho+\alpha)$ on the laws $\rho$, equivalent to the first maximum in [(3.3.11)](#equation-penalized-angle-and-simultaneous-exact-inverses-a-joint-penalty-with-the-same). If $u=u_\rho\ge1-r^2$, use $y=1,\nu=\rho$ in [(3.3.13)](#equation-penalized-angle-and-simultaneous-exact-inverses-proof-of). Otherwise $u>0$, as in [(3.3.1)](#equation-the-exact-angle-for-inexact-quadratic-moments-a-finite-budget-formula) for $0<r<1$, and because the maximum is positive for $r=0$. Set

$$
A_0=\sqrt{(1-r^2)/u},\quad d=r/\sqrt{1-u},\quad
 \theta=1-d/A_0,\qquad t=(A_0-d)(p_\rho+\alpha)/\Phi_r(u).
$$

 Differentiating the objective along mixtures, with the same monotonicity argument as in [(3.3.1)](#equation-the-exact-angle-for-inexact-quadratic-moments-a-finite-budget-formula), shows $\rho$ minimizes $p_\rho-t u_\rho$. Therefore

$$
k_t=1-u+(p_\rho+\alpha)/t
       =1-u+\Phi_r(u)/(A_0-d)=1/\theta .
$$

 By [(3.3.2)](#equation-the-exact-angle-for-inexact-quadratic-moments-realizing-the-optimal-angle) we have $\|Q_\rho1\|_\infty\le C(t)^{-1/2}$. When $0<r<1$ this makes $\theta\|Q_\rho1\|_\infty \le\sqrt\theta<1$. When $r=0,\ \alpha>0$ the inequality is strict because $1/C(t)=1-\alpha/t$. Use the identical isometry with multiplier $v=A_0(1-\theta Q_\rho1)$ and $y=1/v$. This realizes the first maximum as a lower bound in [(3.3.13)](#equation-penalized-angle-and-simultaneous-exact-inverses-proof-of). At $r=\alpha=0$ use [(3.2.24)](#equation-penalties-for-general-ideals-and-the-sharp-constant-vector-formula-and-numerical-checks) directly, taking the least $K$ for which every exact-moment $b_K$ vanishes. At that budget, closedness of the image of the closed ball in the analytic Hilbert space follows by weak compactness, and the approximation and correction argument above permits the algebra infimum.

For $k_t>1$, the supporting line in [(3.3.10)](#equation-penalized-angle-and-simultaneous-exact-inverses-one-function-of-a-real-variable) and Cauchy–Schwarz give

$$
\frac{B_r(u)}{H(u)+\alpha}
    \le \frac{B_r(u)}{t(u+k_t-1)}
    \le \frac1t\left(\frac{1-r^2}{k_t}+\frac{r^2}{k_t-1}\right).
$$

 Indeed up to $1-r^2$ use components $\sqrt u,\sqrt{1-u}$ with weights $k_t,k_t-1$. On the remaining interval the numerator is constant and the denominator increasing. For $0<r<1,\ u<1-r^2$ the $t$ above gives equality in both, by $k_t=1/\theta$. If $u\ge1-r^2$ is maximizing with $r>0$, then $H(u)=H(0)$. Otherwise the chord from zero gives a strictly positive saving to first order on moving left, and $B_r$ has zero left derivative there (for $r=1$ it is constant). Take $t\downarrow0$ using $t/C(t)\to H(0)$. When $r=0$, [(3.3.10)](#equation-penalized-angle-and-simultaneous-exact-inverses-one-function-of-a-real-variable) gives $\max u/(H(u)+\alpha)=1/t_*$ where $t_*=\max\{t:k_t\ge1\}$. In fact $k_t\ge1$ is exactly the condition $H(u)+\alpha\ge tu$ for all $u$. Use $t\uparrow t_*$ in the upper bound. Strict decrease and continuity of $k_t=\min_\rho(1-u_\rho+ (p_\rho+\alpha)/t)$ follow from $1/\mathfrak m^2\le p_\rho\le1$.

Finally, an explicit common column gives the same upper bound. Choose $C>C(t)$ so close that $k=1/C+\alpha/t>1$, and algebra $Y,R$ with $R=1-FY\in I,\ |R|^2+t|Y|^2\le C$. For $\alpha>0$ put $l=t/(t+\alpha C)$ and use

$$
G=\frac{lY}{1-lR},\qquad h=\frac{lR}{1-lR}\in I .
$$

 Indeed $l\sqrt C<1$, since with $\lambda=1/\sqrt C$ the product is $\lambda/k$. Direct substitution gives

$$
|1-FG|^2+\alpha|G|^2
        \le \frac{\alpha}{t k}|1+h|^2-\frac{\alpha}{t}|h|^2.
$$

 Use $\Re\int h\,d\nu\le r\|h\|_2$, maximize the resulting concave quadratic in $\|h\|_2$, and let $C\downarrow C(t)$. For exact inversion take $l=1,\ G=Y/(1-R),\ h=R/(1-R)$. Then $t|G|^2\le C|1+h|^2-|h|^2$. The same quadratic estimate gives [(3.3.12)](#equation-penalized-angle-and-simultaneous-exact-inverses-a-joint-penalty-with-the-same-2). This proves the upper bound in the stronger order of play and completes [(3.3.11)](#equation-penalized-angle-and-simultaneous-exact-inverses-a-joint-penalty-with-the-same).

<a id="part-penalized-angle-and-simultaneous-exact-inverses-at-the-non-strict-endpoint"></a>

#### (iv) At the non-strict endpoint

Take any sequence of parents in a class with $s\le1$ as in [(3.3.4)](#equation-quadratic-moment-tolerance-on-the-semigroup-three-different-cases), with individual costs $\mathfrak m_j\to\infty$. For every fixed $a>0$,

<a id="equation-penalized-angle-and-simultaneous-exact-inverses-at-the-non-strict-endpoint"></a>

$$
\lim_j C_j(a/\mathfrak m_j^2)=\frac a{1+a},
       \qquad
 \lim_j L_{0,r,j}/\mathfrak m_j^2=r^2
                         \quad\text{uniformly for }0\le r\le1.
\tag{3.3.14}
$$

 Indeed [(3.2.20)](#equation-penalties-for-general-ideals-and-the-sharp-projection-formula) minimizes $1-u_\rho+\mathfrak m_j^2 p_\rho/a$ for the reciprocal of this penalty. Its value is at most $1+1/a$ by using a minimum-$p_\rho$ law, so $p_\rho=O_a(\mathfrak m_j^{-2})$ at a minimizing law. Hence $u_\rho=o(1)$ by [(3.2.24)](#equation-penalties-for-general-ideals-and-the-sharp-constant-vector-formula-and-numerical-checks) at any slowly growing budget, using vanishing limiting quadratic error on exact moments. One may first take a fixed large budget and then $j\to\infty$. Now $p_\rho\ge\mathfrak m_j^{-2}$ proves the first limit. For the second the first maximum in [(3.3.11)](#equation-penalized-angle-and-simultaneous-exact-inverses-a-joint-penalty-with-the-same) is at least $r^2\mathfrak m_j^2$ by $u=0$. The common column of [(3.3.12)](#equation-penalized-angle-and-simultaneous-exact-inverses-a-joint-penalty-with-the-same-2) at $t=a/\mathfrak m_j^2$ gives, after normalization, at most $(1+a r^2)/(1+a)+o_a(1)$ simultaneously for all $r$. Let $a$ increase. In particular there are algebra columns $g_j$ with $F_j g_j=1/\mathfrak m_j$ such that

<a id="equation-penalized-angle-and-simultaneous-exact-inverses-at-the-non-strict-endpoint-2"></a>

$$
\int |g_j|^2\,d\nu\le\|Q_{\nu,j}1\|^2+o(1)
\tag{3.3.15}
$$

 for every probability $\nu$, with error uniform in the law. Take $a$ increasing sufficiently slowly. This is one choice per pair, so it does not assert that the same column works for an arbitrary moving family of ideals at one parent.

The results describe exact costs under a hypothetical divergent sequence. They do not exclude that sequence.

<a id="part-penalized-angle-and-simultaneous-exact-inverses-finite-checks"></a>

#### (v) Finite checks

An [independent numerical check](../computations/quadratic-moments.py) uses positive $2\times2$ matrices with nonpositive off-diagonal and $P=\operatorname{diag}(1,0)$. It compares the resolvent quadratic form on the permitted arc of vectors with the angle maximum and the one-variable penalty infimum, using the matrix version of [(3.2.20)](#equation-penalties-for-general-ideals-and-the-sharp-projection-formula). Across 600 cases the largest relative errors were below $5\cdot10^{-15}$. In 108 budget checks direct projection onto the image of a ball agreed with the angle value to $3\cdot10^{-9}$ in absolute error, with a grid for the input direction. The equality calculation in [(3.3.5)](#equation-quadratic-moment-tolerance-on-the-semigroup-explicit-upper-bound) on the reweighted disk Poisson law was tested in 48 cases with maximum absolute discrepancy below $5\cdot10^{-14}$. These finite checks compare formulas, without testing the existence of a failing family.

<a id="section-absolute-pairings-and-delayed-logarithms"></a>

## 3.4. Absolute pairings and delayed logarithms

The laws used to test a uniform column budget can be chosen to have exceptional analytic structure. One exponential square with a delayed logarithm suffices for the strict test in [Criterion 3.4.3](#criterion-one-delayed-logarithm-suffices-for-the-quarter-test). Changing the column budget to a finite weighted norm changes the conclusion. The fixed row in [Proposition 4.5.3](extremal-probabilities.md#proposition-sharp-loss-in-truncating-cheapest-weighted-inverses) illustrates the loss in trying to recover a uniformly bounded solution by truncating an optimal weighted column.

<a id="proposition-exponential-laws-for-the-absolute-pairing-and-their-variation"></a>

### Proposition 3.4.1. Exponential laws for the absolute pairing and their variation

Fix any finite row length. The question is whether the absolute analytic pairing is bounded below uniformly on a single class of probabilities. The class below is sufficient and admits uniform exact division in every fixed finite norm. The two conclusions use different column constraints. A subsequent step would have to relate them.

<a id="part-exponential-laws-for-the-absolute-pairing-a-one-parameter-variational-problem"></a>

#### (i) A one-parameter variational problem

Fix $m\ge1,\ 0<\delta<1$, and $F\in A^{1\times m}$, $A=A(\mathbb D^2)$, with $\delta\le|F|\le1$ on the closed bidisk. Use product probability Haar measure $dm_2$, Euclidean norms, $M=\inf_{FG=1}\|G\|_\infty$ in the algebra and $\lambda=1/M$. Each individual $M$ is finite by the maximal ideal space of $A$. Define

$$
h(\sigma)=\sup_{\|J\|_\infty\le1,\ J\in A^m}|\int FJ\,d\sigma|.
$$

 On absolutely continuous laws the supremum is unchanged for $H^\infty$ by radial approximation. Always $h(\sigma)\ge\lambda$ by testing inverses. Write $D(\rho)=\int\rho\log\rho\,dm_2$ on probability densities, with $0\log 0=0$. Then for $t>0$

<a id="equation-exponential-laws-for-the-absolute-pairing-and-a-one-parameter-variational-problem"></a>

$$
p(t)=\max_{J\in H^\infty,\ |J|\le1}
          -\log\int\exp(-t\Re FJ)\,dm_2
     =\min_\rho\{t h(\rho\,dm_2)+D(\rho)\}.
\tag{3.4.1}
$$

 In the maximum $J$ is an $m$-column. Take any optimizer $J_t$, $S_t=FJ_t$. The unique minimizing law is

<a id="equation-exponential-laws-for-the-absolute-pairing-and-a-one-parameter-variational-problem-2"></a>

$$
\rho_t=\exp(p(t)-t\Re S_t),\qquad h_t=h(\rho_t\,dm_2)
           =\int S_t\rho_t\,dm_2.
\tag{3.4.2}
$$

 In particular the last integral is real. The scalar $S_t$ is unique.

For existence, use weak compactness of the Schur ball in boundary $L^2$ and lower semicontinuity of the convex exponential integral there, by Fatou on strongly convergent subsequences and convexity. The analytic subspace is closed. Differentiate towards any other feasible column. This gives $\Re\int FJ\rho_t\le\Re\int S_t\rho_t$, hence [(3.4.2)](#equation-exponential-laws-for-the-absolute-pairing-and-a-one-parameter-variational-problem-2) by phase rotations. For an arbitrary $\rho$, writing $D(\rho\Vert\omega)=\int\rho\log(\rho/\omega)\,dm_2$,

$$
th(\rho\,dm_2)+D(\rho)-p(t)
 =D(\rho\Vert\rho_t)+t\big(h(\rho\,dm_2)-\Re\int S_t\rho\,dm_2\big)\ge0 .
$$

 Equality at $\rho_t$ and strictness of the entropy term for different densities prove the minimum and uniqueness. Thus all maximizing scores have the same real part, hence differ by an imaginary constant by analyticity. Their means against $\rho_t$ agree.

<a id="part-exponential-laws-for-the-absolute-pairing-variation-endpoint-and-scale"></a>

#### (ii) Variation, endpoint and scale

The function $p$ is concave, extends to $p(0)=0$, and satisfies

<a id="equation-exponential-laws-for-the-absolute-pairing-and-variation-endpoint-and-scale"></a>

$$
p'(t)=h_t,\qquad
 D(\rho_t\Vert\rho_u)\le p(t)-p(u)+(u-t)h_t,\qquad
 4\|\sqrt{\rho_t}-\sqrt{\rho_u}\|_2^2\le(u-t)(h_t-h_u).
\tag{3.4.3}
$$

 Indeed use $\Re\int S_u\rho_t\le h_t$ for the entropy bound. Sum both directions and apply $(a-b)\log(a/b)\ge4(\sqrt a-\sqrt b)^2$ for positive scalars, obtained by integrating $1/x$ and Cauchy–Schwarz. Also $|h_t-h_u|\le\|\rho_t-\rho_u\|_1\le2\|\sqrt{\rho_t}-\sqrt{\rho_u}\|_2$. Thus $h_t$ is nonincreasing and 1-Lipschitz, and the affine upper supports from [(3.4.1)](#equation-exponential-laws-for-the-absolute-pairing-and-a-one-parameter-variational-problem) give the derivative. The conventions $\rho_0=1,\ h_0=|F(0,0)|$ work at zero. In particular every finite partition $0=t_0<t_1<\dots<t_N$ satisfies

$$
\sum_{j=1}^N\frac{4\|\sqrt{\rho_{t_j}}-\sqrt{\rho_{t_{j-1}}}\|_2^2}{t_j-t_{j-1}}
 \le |F(0,0)|-\lambda .
$$

 The normalized analytic factors $g_t=\exp((p(t)-tS_t)/2)$ are bounded with bounded reciprocals at each fixed time, but the estimate just proved is for their **moduli**.

Let $\lambda_r$ be the reciprocal algebra inverse cost of $F(r\,\cdot)$. For $0<r<1$

<a id="equation-exponential-laws-for-the-absolute-pairing-and-variation-endpoint-and-scale-2"></a>

$$
t\lambda\le p(t)\le t\lambda_r+2\log\frac{1+r}{1-r},
 \qquad \lim_{t\to\infty}h_t=\lim_{t\to\infty}p(t)/t=\lambda .
\tag{3.4.4}
$$

 In fact $\Re S_t$ takes a value at most $\lambda_r$ on the closed polydisk of radius $r$. Otherwise divide $J_t(r\,\cdot)$ by $S_t(r\,\cdot)$ for a cheaper inverse. Apply Jensen to the product Poisson probability at that point, whose density is at most $((1+r)/(1-r))^2$. The lower bound follows from [(3.4.1)](#equation-exponential-laws-for-the-absolute-pairing-and-a-one-parameter-variational-problem). For fixed $F$, $\lambda_r\to\lambda$ by uniform convergence, dilation of any fixed inverse and correction of the pairing of a near-optimal dilated inverse with $F$ by the scalar reciprocal. Monotonicity of $h_t$ now gives the limit.

Consequently

<a id="equation-exponential-laws-for-the-absolute-pairing-and-variation-endpoint-and-scale-3"></a>

$$
\inf_{\substack{g,g^{-1}\in A,\ \|g\|_2=1}} h(|g|^2dm_2)=\lambda .
\tag{3.4.5}
$$

 Indeed one can approximate each $g_t$ by normalized radial dilates in $L^2$, hence the probabilities in total variation. Even normalized exponentials of $-tFJ/2$ with $J$ an algebra contraction suffice by dilating just $J_t$. No uniform rate in the row is asserted in [(3.4.4)](#equation-exponential-laws-for-the-absolute-pairing-and-variation-endpoint-and-scale-2).

<a id="part-exponential-laws-for-the-absolute-pairing-comparison-with-finite-norm-budgets"></a>

#### (iii) Comparison with finite-norm budgets

For every algebra factor in [(3.4.5)](#equation-exponential-laws-for-the-absolute-pairing-and-variation-endpoint-and-scale-3) and every $2\le q<\infty$,

<a id="equation-exponential-laws-for-the-absolute-pairing-and-comparison-with-finite-norm-budgets"></a>

$$
\inf_{G\in A^m,\ FG=1}\|G\|_{L^q(|g|^2dm_2)}
                  \le C_{m,\delta}q .
\tag{3.4.6}
$$

 The same holds for $g_t$. Choose dyadic $q\le P<2q$, $P\ge 2$. Use $v=g^{2/P}$ with a holomorphic logarithm (by the stated formula for $g_t$, and by contraction of the closed bidisk for invertible algebra factors). The product solution in [Example 26.4.2(i)](ordered-weights-and-exponents.md#part-linear-division-cost-in-the-sector-improved-exponent-and-an-analytic-multiplier) and [Proposition 24.5.5(i)](ordered-paths-and-singular-tests.md#part-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure-on-one-axis), using [Lemma 22.1.3](fourier-projections-and-rectangles.md#lemma-two-one-variable-inverses), gives $FY=v,\ \|Y\|_{P,m_2}\le CP\|v\|_{P,m_2}=CP$, including the Hilbert case by orthogonal projection. The formula also applies to bounded analytic $v$ by radial approximation. Divide by $v$; its reciprocal is bounded for this fixed factor. The analytic result $Z$ has weighted $P$-norm at most $CP$. For algebra approximants use $Z(r\,\cdot)+(1-FZ(r\,\cdot))G_0$ with any fixed algebra inverse $G_0$, using convergence in ordinary $L^P$ and boundedness of the fixed density. Pass to $q$ on a probability. In particular a relative estimate $|\int FJ\,d\sigma|\le h\int|J|\,d\sigma$ on these laws would force $h\ge c_{m,\delta}$.

On the other hand for every row and $t\ge t_0(m,\delta)$ there is the uniform lower bound

<a id="equation-exponential-laws-for-the-absolute-pairing-and-comparison-with-finite-norm-budgets-2"></a>

$$
p(t)\ge c_{m,\delta}\sqrt{t}.
\tag{3.4.7}
$$

 Use [(24.5.38)](ordered-paths-and-singular-tests.md#equation-the-negative-powers-after-conditional-averaging-exponential-error-against-a-fixed-measure) with Haar marginal and parameter $B\sqrt{t}$ to get $G$ with $\|G\|\le C B\sqrt t,\ \|1-FG\|_\infty\le C$, and $\|1-FG\|_2\le Ce^{-cB\sqrt t}$. Set $J=G/(CB\sqrt t)$. On $|1-FG|\le1/2$ the integrand in [(3.4.1)](#equation-exponential-laws-for-the-absolute-pairing-and-a-one-parameter-variational-problem) is at most $\exp(-\sqrt t/(2CB))$. On the complement its integral is at most $4C^2\exp((-2cB+(1+C)/(CB))\sqrt t)$. Take $B$ sufficiently large and absorb fixed factors by the choice of $t_0$.

<a id="part-exponential-laws-for-the-absolute-pairing-limits-of-the-method"></a>

#### (iv) Limits of the method

For a constant row, the constant normalized adjoint attains $p(t)=t|F|$ by Jensen. The estimates also pass the scalar check $m=1$ by the reciprocal bound. If the general uniform theorem fails, [(3.4.4)](#equation-exponential-laws-for-the-absolute-pairing-and-variation-endpoint-and-scale-2)–[(3.4.5)](#equation-exponential-laws-for-the-absolute-pairing-and-variation-endpoint-and-scale-3) give laws with arbitrarily small absolute pairing despite [(3.4.6)](#equation-exponential-laws-for-the-absolute-pairing-and-comparison-with-finite-norm-budgets) for every fixed $q$. Their factors need not have bounded condition numbers along the sequence. In particular applying an unweighted bounded analytic splitting to $gG$ and dividing the bounded part by $g$ costs $\|1/g\|_\infty$. No uniform weighted splitting follows.

The target is $p(t)\ge c_{m,\delta}t$ for all large $t$ uniformly, equivalently full inversion by [(3.4.4)](#equation-exponential-laws-for-the-absolute-pairing-and-variation-endpoint-and-scale-2). One possibility is to exploit the Euler condition in [(3.4.2)](#equation-exponential-laws-for-the-absolute-pairing-and-a-one-parameter-variational-problem-2) under analytic variations of $J_t$. Positive analytic tests of $S_t\rho_t$ are available even though the corresponding relative estimate for $F\rho_t$ is missing.

<a id="proposition-two-invertible-analytic-factors-for-every-positive-continuous-weight"></a>

### Proposition 3.4.2. Two invertible analytic factors for every positive continuous weight

The test is whether restricting the law to a sum of two individually easy squares could weaken the unrestricted division problem in [Proposition 3.4.1](#proposition-exponential-laws-for-the-absolute-pairing-and-their-variation). There is an exact synthesis, including with a prescribed gap in both indices. No external factorization theorem is needed.

<a id="part-two-invertible-analytic-factors-for-every-statement"></a>

#### (i) Statement

Let $w>0$ be continuous on $\mathbb T^2$, $D\ge1$ an integer and $0<\eta<1$. Put

$$
\mathcal C=\{(j,k)\in\mathbb Z^2:j,k\ge D,\ |j-k|\le\eta(j+k)\}.
$$

 For any $0<a<\min w$ there are $H_+,H_-$ in the bidisk algebra $A$, each supported in $\mathcal C$, with

<a id="equation-two-invertible-analytic-factors-for-every-positive-statement"></a>

$$
w=\tfrac a2(|e^{H_+}|^2+|e^{H_-}|^2) \quad\text{everywhere}.
\tag{3.4.8}
$$

 One can also take $H_+=H,\ H_-=-H$ with $H$ in analytic $H^2$ supported in the same set, $\Re H$ bounded, $e^{\pm H}\in H^\infty$, and equality almost everywhere. The reciprocal assertion does not require boundary continuity. In both versions the factors and inverses have constant term 1, and their remaining Fourier support is in $\mathcal C$ since this is an additive semigroup. In the second version this follows first by radial dilations.

<a id="part-two-invertible-analytic-factors-for-every-a-continuous-correction"></a>

#### (ii) A continuous correction

Begin with positive continuous $b_+,b_-$ on the torus, $S=b_++b_-<w$, $p=b_+/S$. At a single step prescribe any continuous $T$ with $S<T<w$, and write $L=\log(T/S)>0$. For $x\in\mathbb T^2$, choose $K=K(x)>0$ so that

$$
\int_{\mathbb T}\log(pe^{K\cos\theta}+(1-p)e^{-K\cos\theta})\,dm(\theta)=L,
$$

 using Haar probability in the third angle. For $0<p<1$ the left side is zero with zero derivative at 0, strictly convex by the positive second derivative on $\cos\theta\ne0$, and tends to infinity by the lower bound $K\int|\cos\theta|\,dm+\log\min(p,1-p)$. Thus $K$ is unique and continuous. Set

$$
f_\pm=L\pm K\cos\theta-\log(pe^{K\cos\theta}+(1-p)e^{-K\cos\theta}).
$$

 Both have zero angular mean and

<a id="equation-two-invertible-analytic-factors-for-every-positive-a-continuous-correction"></a>

$$
b_+ e^{f_+}+b_-e^{f_-}=T.
\tag{3.4.9}
$$

 If $p\in[c,1-c]$ for fixed $c>0$ and $0<L\le1$, then $K\le C_c\sqrt L$. Indeed $K$ stays in a bounded interval and the integrated second derivative is bounded below there. The second angular derivatives of the $f_\pm$ have norms at most $C_c\sqrt{\|L\|_\infty}$, by the chain rule since the first two derivatives of the log-sum as a function of $K\cos\theta$ have moduli at most one.

For any $\epsilon>0$ choose polynomials $P_\pm$ supported in $\mathcal C$ and a common integer $N$ such that

<a id="equation-two-invertible-analytic-factors-for-every-positive-a-continuous-correction-2"></a>

$$
\|2\Re P_\pm(x)- f_\pm(x,\arg((zw)^N))\|_\infty<\epsilon ,
 \qquad x=(z,w)\text{ in the angle substitution}.
\tag{3.4.10}
$$

 Here and below the letter $w$ in the monomial denotes the second coordinate, distinct from the target weight. To see [(3.4.10)](#equation-two-invertible-analytic-factors-for-every-positive-a-continuous-correction-2), retain finitely many strictly positive angular coefficients of $f_\pm$. Their sum of uniform norms is bounded by $\sum_{j\ge1}j^{-2}\|\partial_\theta^2 f_\pm\|_\infty$. Approximate the retained coefficients uniformly by trigonometric polynomials in the two base coordinates, to arbitrarily small total error. Multiply the $j$-th coefficient by $(zw)^{Nj}$, choosing $N$ last so all shifted frequencies belong to $\mathcal C$. Adding the conjugate recovers the real function to the claimed accuracy. In particular in the small-step regime

<a id="equation-two-invertible-analytic-factors-for-every-positive-a-continuous-correction-3"></a>

$$
\|P_\pm\|_\infty\le C_c\sqrt{\|L\|_\infty}
                                                   +\epsilon .
\tag{3.4.11}
$$

 The complex norm estimate matters for convergence in $A$. The gap $D$ can be increased afresh at any step.

<a id="part-two-invertible-analytic-factors-for-every-iteration-in-the-uniform-algebra"></a>

#### (iii) Iteration in the uniform algebra

Start at $b_\pm=a/2$. Use [(3.4.9)](#equation-two-invertible-analytic-factors-for-every-positive-a-continuous-correction)–[(3.4.10)](#equation-two-invertible-analytic-factors-for-every-positive-a-continuous-correction-2) with $T=w e^{-3d/4}$ for small $d>0$, $\epsilon<d/4$, and replace $b_\pm$ by $b_\pm e^{2\Re P_\pm}$. Then

$$
d/2<\log(w/S)<d .
$$

 The two new summands have a common positive lower bound independent of all sufficiently small $d$. Indeed in the first step $K$ is bounded in terms of $a,\|w\|_\infty$ and the two real increments are uniformly bounded. Call this lower bound $b_0>0$.

With $d_n=4^{-n}d$, given a residual logarithm between $d_n/2$ and $d_n$, use $T=w e^{-3d_{n+1}/4}$, $\epsilon<d_{n+1}/4$ for the next correction. This keeps $S<T<w$ before correction and places the new residual between $d_{n+1}/2$ and $d_{n+1}$. As long as both summands stay above $b_0/e$, take $c=b_0/(e\|w\|_\infty)$ in [(3.4.11)](#equation-two-invertible-analytic-factors-for-every-positive-a-continuous-correction-3). Choose $d$ at the start so small that the series of upper bounds for twice the norms of these later increments is less than 1. This proves the bootstrap by induction. The two sums of complex increments converge uniformly to $H_\pm\in A$ with the required supports and [(3.4.8)](#equation-two-invertible-analytic-factors-for-every-positive-statement) follows in the limit.

<a id="part-two-invertible-analytic-factors-for-every-an-independent-reciprocal-construction"></a>

#### (iv) An independent reciprocal construction

Write $Q=\tfrac12\operatorname{arcosh}(w/a)$, which has positive minimum. We construct a real $u$ supported in $\mathcal C\cup(-\mathcal C)$ with $|u|=Q$ almost everywhere. Start at the zero polynomial $u_0$. Given a real trigonometric polynomial $u_n$ with $|u_n|< Q$ everywhere choose another real trigonometric polynomial $v_n$ with

$$
(Q-|u_n|)/3< v_n < 2(Q-|u_n|)/3 .
$$

 This is possible by uniform approximation and strict positivity on a compact set. Add $v_n\Re((zw)^{N_n})$ to $u_n$ with the two shifted supports disjoint from each other and from all previous ones, in $\pm\mathcal C$, by choosing $N_n$ sufficiently large. The strict bound persists. Orthogonality gives squared increments $\|v_n\|_2^2/2$ with sum at most $\|Q\|_2^2$, so $u_n$ converges in $L^2$ to $u$ and $\|Q-|u_n|\|_2\to0$.

Take $H$ twice the positive-cone part of $u$. Then $\Re H=u$ at the boundary and its real part inside is the product Poisson extension, bounded by $\|Q\|_\infty$. This gives the claimed analytic invertibles and the identity

<a id="equation-two-invertible-analytic-factors-for-every-positive-an-independent-reciprocal-construction"></a>

$$
\tfrac a2(|e^H|^2+|e^{-H}|^2)=a\cosh(2Q)=w.
\tag{3.4.12}
$$

 For a positive trigonometric polynomial $Q$ one can check the mechanism directly using $u=Q\operatorname{sgn}\Re((zw)^N)$ for large $N$, by the nonzero frequencies of the sign function. In contrast continuity of both reciprocal factors with constant term 1 is impossible here. The continuous $\log|e^H|$ would have modulus $Q>0$ everywhere and consequently constant sign, whereas its Haar mean must be zero for an algebra invertible with value 1 at the origin.

<a id="part-two-invertible-analytic-factors-for-every-dependence-on-a-common-column"></a>

#### (v) Dependence on a common column

Neither construction makes a general weight a single analytic square of a zero-free factor. For that, a bounded logarithm of the modulus would have no strictly mixed frequencies by Poisson extension and real parts. For example $e^{\Re(z\bar w)}$ fails this test. The second construction uses exactly two reciprocals, but the boundary signs may change on arbitrarily fine sets. Passing to continuous approximations in [(3.4.12)](#equation-two-invertible-analytic-factors-for-every-positive-an-independent-reciprocal-construction) only gives integral convergence without extra arguments. The first construction avoids that loss.

The question is how the two individual weighted division problems can interact. Testing simultaneous division on a sum as in [(3.4.8)](#equation-two-invertible-analytic-factors-for-every-positive-statement) or [(3.4.12)](#equation-two-invertible-analytic-factors-for-every-positive-an-independent-reciprocal-construction) allows all strictly positive continuous densities, even with a prescribed frequency gap in each logarithm. Any proposed reduction to one factor must pay attention to the infimum over a **common** column.

<a id="criterion-one-delayed-logarithm-suffices-for-the-quarter-test"></a>

### Criterion 3.4.3. One delayed logarithm suffices for the quarter test

Fix any finite row length. The supremum-norm budget in the direct test can be retained while prescribing a single invertible analytic square with a specific logarithm. In contrast the fixed finite weighted budgets on this smaller class allow exact inversion uniformly. [Proposition 3.4.2](#proposition-two-invertible-analytic-factors-for-every-positive-continuous-weight) concerns a common column on two squares.

<a id="part-one-delayed-logarithm-suffices-for-the-a-class-with-exact-quadratic-tolerance"></a>

#### (i) A class with exact quadratic tolerance

Fix $0<r<1$ and $a=1-r^2$. Let $q>0$ be a real trigonometric polynomial of bidegree at most $d$ in absolute value, take integers $N>d,\ J\ge2$, $P=(zw)^N$, and put

<a id="equation-one-delayed-logarithm-suffices-for-the-quarter-a-class-with-exact-quadratic-tolerance"></a>

$$
L_J(t)=\sum_{j=1}^{J-1}(1-j/J)t^j,\qquad
             g=\sqrt a\,\exp(-qL_J(P)).
\tag{3.4.13}
$$

 Here $q L_J(P)$ denotes the analytic polynomial obtained by the shifts. Impose $\int |g|^2dm_2=1$ with product probability Haar measure $m_2$. It is permissible throughout to require $N$ above any prescribed finite lower bound depending on $F,d,J,r$; one may also impose any fixed lower bound on $J$. The factors and reciprocals lie in $A=A(\mathbb D^2)$. For $d\nu=|g|^2dm_2$,

<a id="equation-one-delayed-logarithm-suffices-for-the-quarter-a-class-with-exact-quadratic-tolerance-2"></a>

$$
\sup_{v\in zA,\ \|v\|_{2,\nu}\le1}|\int v\,d\nu|=r,
       \qquad \operatorname{proj}_{\overline{zA}}1=1-\sqrt a/g.
\tag{3.4.14}
$$

 Indeed multiplication by $g$ sends the closed analytic space unitarily onto $H^2(m_2)$ and the ideal closure to $z H^2$, where $g-\sqrt a$ is the projection of $g$. This also works for $wA$, $zwA$, and every ideal $z^b w^c A$ with $0\le b,c\le N-d,\ b+c>0$. The projected function belongs to the ideal itself.

<a id="part-one-delayed-logarithm-suffices-for-the-density-approximation-with-the-constant-term-fixed"></a>

#### (ii) Density approximation with the constant term fixed

For each positive continuous probability density $\rho>a$ on the torus there are [(3.4.13)](#equation-one-delayed-logarithm-suffices-for-the-quarter-a-class-with-exact-quadratic-tolerance) laws converging to $\rho\,dm_2$ in total variation. In fact approximate $q_0=\log(\rho/a)>0$ uniformly by strictly positive trigonometric polynomials $q_n$. Let $J\to\infty$ and choose $N$ after $q_n,J$. The Fejér kernel $K_J=1+2\Re L_J$ is nonnegative and $K_J(P)\to0$ in measure uniformly in $N$ since $P$ has Haar law. For $u$ in any compact subinterval of $(0,\infty)$,

<a id="equation-one-delayed-logarithm-suffices-for-the-quarter-density-approximation-with-the-constant-term"></a>

$$
a\exp(u q_n(1-K_J(P)))\longrightarrow a e^{u q_0}
                            \quad\text{in }L^1(m_2),
\tag{3.4.15}
$$

 uniformly there. This follows from the uniform upper bound and the convergence in measure, first restricting to $K_J(P)\le\epsilon$. The integrals of the limiting functions at $1-\epsilon,1+\epsilon$ bracket 1 strictly for $0<\epsilon<1$. Choose $u\to1$ by continuity for exact normalization. Use $q=u q_n$ in [(3.4.13)](#equation-one-delayed-logarithm-suffices-for-the-quarter-a-class-with-exact-quadratic-tolerance). The argument is independent of the size of the chosen $N$. In particular the support of the logarithm after subtraction of its constant term may lie in any prescribed narrow cone about the positive diagonal starting arbitrarily far from the axes.

<a id="part-one-delayed-logarithm-suffices-for-the-precise-equivalence-at-a-fixed-uniform-budget"></a>

#### (iii) Precise equivalence at a fixed uniform budget

Use all algebra rows $F$ of length $m$, $\delta\le|F|\le1$ on the closed bidisk. Write $M_F$ for the algebra inverse cost and $\lambda_F=1/M_F$. For each fixed $F$ and $K<\infty$, the preceding class satisfies

<a id="equation-one-delayed-logarithm-suffices-for-the-quarter-precise-equivalence-at-a-fixed-uniform"></a>

$$
\sup_{g\ {\rm as\ in\ (3.4.13)}}\ \inf_{\|G\|_\infty\le K,\ G\in A^m}
    \int |1-FG|^2 |g|^2dm_2\ \ge\ r^2(1-K\lambda_F)_+^2.
\tag{3.4.16}
$$

 Use [(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic)–[(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2) probability $\sigma$ with $|\int FJ\,d\sigma|\le\lambda_F\int|J|\,d\sigma$. Smooth by product Poisson kernels of radius $s<1$, obtaining a strictly positive continuous density $\sigma_s$. Since $\int FJ\sigma_s\,dm_2=\int F(s\,\cdot)J(s\,\cdot)\,d\sigma$, one has

$$
|\int FJ\sigma_s\,dm_2|\le
  (\lambda_F+\|F(s\,\cdot)-F\|_\infty)\int |J|\sigma_s\,dm_2
$$

 by the product Poisson bound for the absolute value. On density $a+r^2\sigma_s$ use its second summand alone and Jensen, then [(3.4.15)](#equation-one-delayed-logarithm-suffices-for-the-quarter-density-approximation-with-the-constant-term) for this fixed density. The error on changing law is bounded uniformly by $(1+K)^2$ times the $L^1$ change. Finally let $s\uparrow1$. This also follows using just the absolute pairing in [Proposition 3.4.1](#proposition-exponential-laws-for-the-absolute-pairing-and-their-variation) and densities $a+r^2\rho_t$ after continuous approximation.

It follows for $r=1/2$ that **one finite $K=K(m,\delta)$** with the supremum in [(3.4.16)](#equation-one-delayed-logarithm-suffices-for-the-quarter-precise-equivalence-at-a-fixed-uniform) over the rows and weights strictly below $1/4$ is equivalent to uniform full inversion. In fact an upper bound $b<r^2$ gives

$$
M_F\le K/(1-\sqrt b/r).
$$

 The reverse direction uses a uniform inverse with arbitrarily small budget slack. Under failure with $S_z=1$, [(3.3.4)](#equation-quadratic-moment-tolerance-on-the-semigroup-three-different-cases) for the uniform budget and [(3.4.14)](#equation-one-delayed-logarithm-suffices-for-the-quarter-a-class-with-exact-quadratic-tolerance-2) give equality $r^2$ in the limiting worst squared error as $K\to\infty$. No ideal condition is imposed on $1-FG$.

In contrast for each fixed $2\le p<\infty$, [(3.4.6)](#equation-exponential-laws-for-the-absolute-pairing-and-comparison-with-finite-norm-budgets) provides algebra solutions of $FG=1$ costing at most $C_{m,\delta}p$ in $L^p(\nu)$, allowing fixed slack. This applies to every individual [(3.4.13)](#equation-one-delayed-logarithm-suffices-for-the-quarter-a-class-with-exact-quadratic-tolerance) law. In particular [(3.4.16)](#equation-one-delayed-logarithm-suffices-for-the-quarter-precise-equivalence-at-a-fixed-uniform) cannot in general be obtained by replacing the uniform budget with the weighted second norm in the same proof. The factor $(1+K)^2$ in the law comparison needs that budget.

<a id="part-one-delayed-logarithm-suffices-for-the-a-limit-check"></a>

#### (iv) A limit check

At fixed $q,N$ without normalization, the factors converge on compact subsets as $J\to\infty$ to

<a id="equation-one-delayed-logarithm-suffices-for-the-quarter-a-limit-check"></a>

$$
G_q=\exp\{-qP/(1-P)\}
\tag{3.4.17}
$$

 after removal of $\sqrt a$. The numerator $Pq$ is analytic. The factors before passage to the limit have moduli bounded by $e^{\|q\|_\infty/2}$. Off $P=1$, Cesàro summation gives the stated boundary exponential with modulus $e^{q/2}$, hence also convergence in all finite Haar norms. For $C\ge\max q$,

<a id="equation-one-delayed-logarithm-suffices-for-the-quarter-a-limit-check-2"></a>

$$
G_q G_{C-q}=\exp(-CP/(1-P))
      =e^{C/2}\exp\{-\tfrac C2(1+P)/(1-P)\}.
\tag{3.4.18}
$$

 For $\min q>0$ there is also a nonconstant singular inner divisor from the constant $\min q$ in $q$. Thus multiplication by $G_q$ need not be onto $H^2$, even though its boundary modulus is bounded above and away from zero. This explains why [(3.4.6)](#equation-exponential-laws-for-the-absolute-pairing-and-comparison-with-finite-norm-budgets) cannot be passed to this limit for free.

A related question concerns the intermediate invariant subspace $G_q H^2$ containing the singular inner multiple in [(3.4.18)](#equation-one-delayed-logarithm-suffices-for-the-quarter-a-limit-check-2). A uniform bound for restrictions of multiplication by the row there would have to use the dependence of the numerator $Pq$ on the point of the level sets. Bounds on a single scalar singular inner multiple follow by unitary equivalence with unweighted $H^2$.

<a id="section-real-and-complex-cuts-on-a-common-law"></a>

## 3.5. Real and complex cuts on a common law

Some of the strongest restrictions on a putative bad law use $S_z\le1$. Under that assumption nearly real analytic directions can be found even after passing to a law with a quantitative overlap. The Poisson estimates in [Proposition 3.5.2](#proposition-near-one-poisson-counts-and-the-geometry-of-the-law) give a separate upper bound. The interpolation problem for many clusters in [Proposition 3.5.8](#proposition-one-denominator-for-near-real-interpolation-on-many-clusters) keeps the dependence on the cost of producing the nearly real functions.

<a id="proposition-large-subspaces-of-nearly-real-functions-for-every-norming-law"></a>

### Proposition 3.5.1. Large subspaces of nearly real functions for every norming law (conditional)

We combine [Proposition 35.3.4](singular-counts-and-inverse-moments.md#proposition-weighted-singular-counts-and-one-hankel-orbit) and [Proposition 35.3.5](singular-counts-and-inverse-moments.md#proposition-rank-growth-in-every-fixed-relative-interval-at-the-non) with the first-norm norming identity. In particular the lower count can be taken at **any fixed threshold below one** at the non-strict endpoint. Poisson transport from an interior norming law preserves a relative first-norm estimate exactly. We give consequences for the size of families of near-optimal dual tests on the original law.

<a id="part-large-subspaces-of-nearly-real-functions-laws-and-statements"></a>

#### (i) Laws and statements

Use the closed-bidisk parents $F$ of [Proposition 35.3.3](singular-counts-and-inverse-moments.md#proposition-a-localized-rank-estimate-at-the-reciprocal-power-transfer-exponent) with fixed $m,\delta$. For $0<r_1,r_2\le1$ put $r x=(r_1 z,r_2 w)$ for $x=(z,w)$, $f=F(r\,\cdot)$, and

$$
K=K(f)=\inf_{fG=1}\|G\|_\infty,\quad \lambda=1/K .
$$

 Use algebra columns here and below. Let $\sigma$ be **any** probability on the torus such that

<a id="equation-large-subspaces-of-nearly-real-functions-for-laws-and-statements"></a>

$$
\left|\int fG\,d\sigma\right|\le\lambda\int |G|\,d\sigma
                         \qquad(G\in A(\mathbb D^2)^m).
\tag{3.5.1}
$$

 The exact norming laws of [(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic)–[(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2) satisfy this by the unit pointwise norm of the minimizing column. Its proof applies whenever the weighted second-norm optimum for $fG=1$ equals $K$. Conversely [(3.5.1)](#equation-large-subspaces-of-nearly-real-functions-for-laws-and-statements) implies that optimum by testing solutions, even for the weighted first norm.

Write $P_{rx}$ for the product Poisson probability, using a point mass at an axis of radius one. Put

$$
\mu=\int P_{rx}\,d\sigma(x),\quad
       X=\overline{A(\mathbb D^2)}^{L^2(\mu)},\quad
       J=P_X|_{\overline X}:\overline X\longrightarrow X,
$$

 where $\overline X$ denotes conjugate functions. Write $Ev(x)=v(rx)$ for the contractive extension of evaluation from polynomials to $X\to L^2(\sigma)$. This definition includes boundary coordinates. At $r_1=r_2=1$, $\mu=\sigma$ and $E=I$.

Use $n_J(t)$ for the singular count at or above $t>0$, allowing infinity. Under $S_z\le1$, fix **any** $0<b<1,\gamma>0$. Without that hypothesis one may take any exponent of [(35.3.18)](singular-counts-and-inverse-moments.md#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results) and a sufficiently small fixed $b>0$. For constants depending only on these data and $m,\delta$, we obtain

<a id="equation-large-subspaces-of-nearly-real-functions-for-laws-and-statements-2"></a>

$$
n_J(bt)\ \ge\ C^{-1}\exp(c(tK)^{1/\gamma})\, n_J(t)
                              \qquad(0<t\le1).
\tag{3.5.2}
$$

 In particular $n_J(b)\ge C^{-1}\exp(cK^{1/\gamma})$. For any finite integer $d\le n_J(b)$ one can choose a real linear space $V\subset X$ of real dimension $d$, with an orthonormal basis also orthonormal over the complex scalars, such that for every $v\in V,\ \|v\|=1$,

<a id="equation-large-subspaces-of-nearly-real-functions-for-laws-and-statements-3"></a>

$$
\begin{aligned}
       \Re\int (Ev)^2\,d\sigma=\Re\int v^2\,d\mu&\ge b,\\
       \int(\Im v)^2\,d\mu,\quad\int(\Im Ev)^2\,d\sigma &\le(1-b)/2,\\
       \int\|v-v(rx)\|_{L^2(P_{rx})}^2 d\sigma(x)
                   &=1-\|Ev\|_{2,\sigma}^2\le 1-b .
 \end{aligned}
\tag{3.5.3}
$$

 In the last line $v(rx)=Ev(x)$ and boundary representatives are interpreted under the joint law. On the original law put

$$
d\sigma_v=|Ev|^2\,d\sigma/\|Ev\|_{2,\sigma}^2 .
$$

 Every such tilt simultaneously has

<a id="equation-large-subspaces-of-nearly-real-functions-for-laws-and-statements-4"></a>

$$
\inf_{fG=1}\int |G|\,d\sigma_v\ \ge\ bK.
\tag{3.5.4}
$$

 For $b$ sufficiently close to one and $d$ sufficiently large there are at least $\exp(c_0 d)$ such probabilities with all pairwise distances in total variation mass at least $1/2$, with absolute $c_0>0$. These assertions concern each fixed law before any choice of tilt.

<a id="part-large-subspaces-of-nearly-real-functions-narrow-weighted-comparison"></a>

#### (ii) Narrow weighted comparison

Assume $S_z\le1$. In the setting of [Proposition 35.3.4(ii)](singular-counts-and-inverse-moments.md#part-weighted-singular-counts-and-one-hankel-an-enlargement-of-the-row-square) with

$$
N_i=S_i^*,\quad R=F(S_1,S_2),\quad
 \Lambda=RR^*+B,\quad B\ge0,\quad N_i^* B N_i\le B ,
$$

 the count comparison [(35.3.35)](singular-counts-and-inverse-moments.md#equation-weighted-singular-counts-and-one-hankel-orbit-an-enlargement-of-the-row-square) holds with **any** fixed $L_0>1$, constants depending on $L_0,\gamma$. Indeed apply [Proposition 35.3.5](singular-counts-and-inverse-moments.md#proposition-rank-growth-in-every-fixed-relative-interval-at-the-non) to $\Lambda$. Both coordinates are still contractive in the resolvent metric by [Proposition 35.3.4(ii)](singular-counts-and-inverse-moments.md#part-weighted-singular-counts-and-one-hankel-an-enlargement-of-the-row-square), so the same two-metric proof of [(35.3.40)](singular-counts-and-inverse-moments.md#equation-rank-growth-in-every-fixed-relative-interval-two-metrics-and-the-backward-lift)–[(35.3.42)](singular-counts-and-inverse-moments.md#equation-rank-growth-in-every-fixed-relative-interval-filter-and-truncation) works. In the filter bound use $RR^*\le\Lambda$, and in the short lifts only $\|R^*P_{\sqrt h}\|\le\sqrt h$. The remaining checks for infinite dimension in [Proposition 35.3.4(ii)](singular-counts-and-inverse-moments.md#part-weighted-singular-counts-and-one-hankel-an-enlargement-of-the-row-square) use only finiteness of the upper count for the Hilbert–Schmidt sums. In approximation by a strict first contraction, use an intermediate ratio $1<L'<L_0$ in [(35.3.39)](singular-counts-and-inverse-moments.md#equation-rank-growth-in-every-fixed-relative-interval-result), then thresholds $h<h'<h''<L_0 h/L'$ in the two variational comparisons. Thus no factor two is required in that passage.

Let $H:\mathcal Y\to X$ be bounded, $D=HH^*,\ N_i D N_i^*\le D$, and $\|R^*H\|\le\lambda$. For a positive constant $a$, use

$$
B=a^2\lambda^2(D+\epsilon I)^{-1},\qquad
 h=\sqrt{1+a^2}\,\lambda/t,\qquad \epsilon=\epsilon_0 t^2.
$$

 As in [Proposition 35.3.4](singular-counts-and-inverse-moments.md#proposition-weighted-singular-counts-and-one-hankel-orbit), the condition on $D$ gives that on $B$. On the singular space of $H$ at or above $t$, $\|\Lambda^{1/2}Hy\|^2\le(1+a^2)\lambda^2\|y\|^2$, whence $n_H(t)\le d_\Lambda(h)$. For the other count,

$$
d_\Lambda(L_0h)\le d_B(L_0h)
       = n_H\left(t\sqrt{\frac{a^2}{(1+a^2)L_0^2}-\epsilon_0}\right)
$$

 when the expression under the radical is positive, by the positive spectral correspondence for $D$ and $H^*H$.

Choose $1<L_0<1/b$, then $a$ large, then $\epsilon_0>0$ small, so the square root is at least $b$. This proves [(3.5.2)](#equation-large-subspaces-of-nearly-real-functions-for-laws-and-statements-2) for $H$ with $K=1/\lambda$, by the weighted comparison for $h\le1$ and monotonicity with an enlarged constant for $h>1$. Without the non-strict hypothesis take the original $L_0$ of [Proposition 35.3.4](singular-counts-and-inverse-moments.md#proposition-weighted-singular-counts-and-one-hankel-orbit) and $b<1/L_0$. The order of these choices matters for the exponential constant.

<a id="part-large-subspaces-of-nearly-real-functions-applying-the-comparison-and-taking-the-real-subspace"></a>

#### (iii) Applying the comparison and taking the real subspace

Use the coordinate multipliers $S_i$ on $X$. The operator $J$ intertwines multiplication by the conjugate coordinates on $\overline X$ into the $N_i$, by invariance of $X$ under analytic multiplication. Thus $JJ^*$ satisfies the required inequalities. For analytic algebra $v,G$ scalar and column respectively,

$$
\left|\int F G v\,d\mu\right|
   =\left|\int f\,G(r\,\cdot)\,Ev\,d\sigma\right|
   \le\lambda\int |G(r\,\cdot)|\,|Ev|\,d\sigma
   \le\lambda\|G\|_{2,\mu}\|v\|_{2,\mu}.
$$

 This is exactly $\|R^*J\|\le\lambda$ by projection, conjugation and density. In particular $J1=1$ gives the stated count. When both radii are below one the density of $\mu$ is continuous, bounded above and strictly positive. Then $J$ is compact. In fact the polynomial Fourier approximants of the density give finite rank forms $\int uv\,\rho_{\rm poly}\,dm_2$ converging in operator norm by the lower bound on the density.

On $X$ let $T v=J\bar v$. With inner product linear in the first entry, $\langle u,Tv\rangle=\int uv\,d\mu$ is symmetric. Thus $T^2$ is linear, positive self-adjoint with quadratic form $\|Tv\|^2$. The spectral subspace of $W=(T^2)^{1/2}$ at or above $b$ has dimension $n_J(b)$ and is invariant under $T$, by real functional calculus. On it $C=W^{-1}T$ is an antilinear isometric involution commuting with $W$. The vectors fixed by $C$ form a real Hilbert space whose complexification is the whole subspace, by splitting $x$ into $(x+Cx)/2$ and $(x-Cx)/(2i)$. Take any $d$ real orthonormal vectors in it and their real span. Then $\int v^2\,d\mu=\langle v,Wv\rangle\ge b$ for unit $v$ in that span.

The identity $\int v^2\,d\mu=\int (Ev)^2\,d\sigma$ holds first for polynomials and then by contraction and Cauchy–Schwarz. In the joint Poisson law $Ev$ is the conditional mean by the same approximation. This proves [(3.5.3)](#equation-large-subspaces-of-nearly-real-functions-for-laws-and-statements-3). For any solution $fG=1$, use [(3.5.1)](#equation-large-subspaces-of-nearly-real-functions-for-laws-and-statements) on $G(Ev)^2$, by approximation with algebra columns in first norm. This gives

$$
b\le\left|\int (Ev)^2\,d\sigma\right|
               \le\lambda\int |G||Ev|^2\,d\sigma,
$$

 which proves [(3.5.4)](#equation-large-subspaces-of-nearly-real-functions-for-laws-and-statements-4). More generally the complex density $(Ev)^2$ retains [(3.5.1)](#equation-large-subspaces-of-nearly-real-functions-for-laws-and-statements) with its absolute value on the right. Its distance to $|Ev|^2$ in first norm is at most $\sqrt{2(1-b)}$. For unconstrained columns that distance alone does not give [(3.5.1)](#equation-large-subspaces-of-nearly-real-functions-for-laws-and-statements) on the positive tilt.

<a id="part-large-subspaces-of-nearly-real-functions-separated-probabilities"></a>

#### (iv) Separated probabilities

Here take $b\ge0.9999$. Identify $V$ with $\mathbb R^d$ by the orthonormal basis above, and write $U=\Re E|_V$, a real contraction into $L^2(\sigma)$. For unit $v$ we have $\|Uv\|^2\ge b$. Let $g,g'$ be independent standard real Gaussian vectors of dimension $d$, and put $v=g/\sqrt d,\ w=g'/\sqrt d$ temporarily. Then

$$
Z=\||Uv|-|Uw|\|_2,\qquad
  \mathbb E Z^2=2(1-2/\pi)\operatorname{tr}(U^*U)/d
                                  \ge 2(1-2/\pi)b.
$$

 Indeed at each point use two independent normals with the same variance. The Lipschitz constant of $Z$ as a function of the two standard vectors is at most $\sqrt{2/d}$. Those of $|v|,|w|$ are at most $1/\sqrt d$.

For a real $L$-Lipschitz function $q$ of a standard Gaussian vector $G_0$,

$$
\mathbb E e^{s(q-\mathbb E q)}\le
                          \exp(\pi^2 s^2 L^2/8).
$$

 To see this first smooth $q$ by a small Gaussian convolution, retaining the Lipschitz constant. Use Jensen with an independent copy $G_1$ to center by subtraction. Write the difference by integration of the derivative along $G_1\cos t+G_0\sin t,\ 0\le t\le\pi/2$. At each $t$ the velocity is an independent standard Gaussian relative to the current point. Jensen in normalized time and the scalar normal exponential formula give the bound. Remove smoothing by convergence using linear growth. Hence variance is at most $\pi^2 L^2/4$, and each fixed positive deviation costs at most $2e^{-c/L^2}$ by exponential Markov, with $c$ depending on the deviation.

For all sufficiently large $d$, the second moments and variance bounds imply $\mathbb E Z>0.84$ and $\mathbb E |v|,\mathbb E |w|\in[0.995,1]$. Except on a set of probability at most $C e^{-c d}$, we have $Z>0.80$ and both lengths differ from one by at most $0.02$. Write $v_0,w_0$ for the two unit normalizations. The distance from $|Uv|$ to $|Ev_0|/\|Ev_0\|$ in $L^2(\sigma)$ is at most

$$
0.02+\sqrt{(1-b)/2}+1-\sqrt b<0.03 ,
$$

 and likewise for $w$. Thus the $L^2$ distance between the square roots of the probability densities exceeds $0.74$. The first norm of their difference as densities is at least the square of this number, since $a+c\ge |a-c|$ for nonnegative $a,c$. Using independent vectors and a union bound on all pairs gives the claimed packing for small absolute $c_0$.

<a id="part-large-subspaces-of-nearly-real-functions-checks-and-what-remains-open"></a>

#### (v) Checks and what remains open

For $\sigma$ a point mass, $J$ after Poisson transport has rank one, since the bilinear form is evaluation of a product. Condition [(3.5.1)](#equation-large-subspaces-of-nearly-real-functions-for-laws-and-statements) then implies $K\le1/\delta$ by constant tests. More generally the form factors through $E$, so a finite support needs at least $n_J(b)$ points. These facts check the direction of the count in [(3.5.2)](#equation-large-subspaces-of-nearly-real-functions-for-laws-and-statements-2). The proof of [(3.5.2)](#equation-large-subspaces-of-nearly-real-functions-for-laws-and-statements-2) applies also to an arbitrary first-norm test [(3.5.1)](#equation-large-subspaces-of-nearly-real-functions-for-laws-and-statements) with a larger $\lambda$, using $1/\lambda$ for $K$. It does not promote a second-norm test at that value to a first-norm one.

The dimension in [(3.5.2)](#equation-large-subspaces-of-nearly-real-functions-for-laws-and-statements-2) gives no uniform mass distribution for the tilts in [(3.5.4)](#equation-large-subspaces-of-nearly-real-functions-for-laws-and-statements-4). The real subspace might have nearly all its dimensions concentrated on a set of small original measure. Even the large packing does not prove that any tilted law is simple enough for a smaller division estimate. One can ask whether one can use the near-real subspace to obtain almost disjoint positive restrictions, or show that an independent constraint on the same parent prevents that subspace from occurring. Neither unrestricted approximation nor strictness has been established.

<a id="proposition-near-one-poisson-counts-and-the-geometry-of-the-law"></a>

### Proposition 3.5.2. Near-one Poisson counts and the geometry of the law

We give upper bounds for the operator in [Proposition 3.5.1](#proposition-large-subspaces-of-nearly-real-functions-for-every-norming-law) on arbitrary torus laws. For thresholds tending to one, a counting argument with intersecting rectangles gives three logarithms in the denominator. A construction with analytic functions on a finite set of centers comes within one logarithm. At each fixed threshold the order in the two widths is sharp even for a single measurable graph with both marginals Haar. The stronger conclusion about the mass of all restrictions of a norming law uses [(3.5.23)](#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-statements-2).

<a id="part-near-one-poisson-counts-and-the-statements"></a>

#### (i) Statements

Use normalized angles and Haar measure $m_2$ on $\mathbb T^2$, and write $d$ for circle distance, at most $1/2$. For $0<r,s<1$ set $u=1-r,\ v=1-s$. Given a probability $\sigma$ on the torus, put

$$
P_x=P_{r\zeta}\otimes P_{s\xi}=p_x\,dm_2
 \quad(x=(\zeta,\xi)),\qquad
 \mu=\int P_x\,d\sigma(x)=\rho\,dm_2 .
$$

 For $X$ the closure of the bidisk algebra in $L^2(\mu)$, let $J=P_X|_{\overline X}$, where the bar means conjugate functions. Write $n_J(b)$ for its singular count at or above $b$. The first two bounds are unconditional, with absolute constants. Put $L_e=\log(1/e)$ for a sufficiently small $e>0$.

- At all thresholds $0<b<1$, $n_J(b)\le 4/(b^2uv)$. This can be replaced by $C b^{-2}$ times the number of rectangles of side lengths $u,v$ that cover the support. For each fixed $b$, order $1/(uv)$ occurs for arbitrarily small widths, including on the graph of a Haar-preserving measurable bijection.

- If $0<u,v\le e$, then

  <a id="equation-near-one-poisson-counts-and-the-geometry-statements"></a>

  $$
  \boxed{\qquad
       \frac{c e}{uv L_e^4}
         \ \le\ \sup_\sigma n_J(1-e)
         \le\ \frac{C e}{uv L_e^3} .\qquad}
  \tag{3.5.5}
  $$

   The lower bound uses finite support. The remaining logarithm is open here.

- For every fixed $\gamma,\tau,\eta>0$, with $\tau,\eta<1/4$, assume $S_z(m,\delta)\le1$ and use a closed-bidisk parent $F$ with $\delta\le |F|\le1$ throughout. Suppose $f(z,w)=F(rz,sw)$ and

  <a id="equation-near-one-poisson-counts-and-the-geometry-statements-2"></a>

  $$
  \left|\int fG\,d\sigma\right|\le\lambda\int |G|\,d\sigma
                      \quad(G\in A(\mathbb D^2)^m).
  \tag{3.5.6}
  $$

   For sufficiently small $\lambda>0$ there is a common set $\Omega_0$ of $\sigma$-mass at least $1-\tau$ such that **every Borel restriction** satisfies

  <a id="equation-near-one-poisson-counts-and-the-geometry-statements-3"></a>

  $$
  \sigma(\Omega\cap\Omega_0)
               \le 8 D^{-1}\mathcal C_\eta(\Omega),\qquad
               D=\exp(c\lambda^{-1/\gamma}).
  \tag{3.5.7}
  $$

   Here $\mathcal C_\eta(\Omega)$ is the maximum number of centers $x_i\in\Omega$ admitting disjoint Borel sets $D_i$ with $P_{x_i}(D_i)\ge1-\eta$. Constants defining $D$ and the smallness threshold may depend on $m,\delta,\gamma,\tau,\eta$, independently of both widths. [Proposition 3.5.2(ii)](#part-near-one-poisson-counts-and-the-detecting-disjoint-sets-and-retaining-mass)–[Proposition 3.5.2(iv)](#part-near-one-poisson-counts-and-the-intersections-in-three-independent-ranges-of-scales) bound this quantity by the area of suitable enlargements and give a further restriction on information density. In particular the large count cannot be explained solely by unusual centers on a set of vanishing original mass.

All near-one statements about $\sigma$ without [(3.5.6)](#equation-near-one-poisson-counts-and-the-geometry-statements-2) concern the indicated geometric or spectral quantities. The examples below need not norm any difficult row.

<a id="part-near-one-poisson-counts-and-the-detecting-disjoint-sets-and-retaining-mass"></a>

#### (ii) Detecting disjoint sets and retaining mass

Put $Eh(x)=\int h\,dP_x$ on $X$, the extension of evaluation at $(r\zeta,s\xi)$. It is contractive to $L^2(\sigma)$. The product identity $\int gh\,d\mu=\int Eg\,Eh\,d\sigma$ follows by approximation, so $J\bar h=E^*\overline{Eh}$. For any orthonormal family $h_1,\ldots,h_n$ whose conjugates belong to a singular subspace at threshold $b$, take $H=(h_i)$ a column, $G=EH$, and

$$
R(x)=|G(x)|^2,\quad W(x)=\int |H(y)-G(x)|^2\,dP_x(y),
     \quad \mathcal L(x)=\int p_x(y)^2/\rho(y)\,dm_2(y).
$$

 Use Borel versions throughout. Then

$$
\left\|\int GG^*\,d\sigma\right\|\le1,\qquad
 \int R\,d\sigma\ge b^2n,\qquad \int W\,d\sigma\le(1-b^2)n,\qquad
 R(x)\le\mathcal L(x).
$$

 The first three follow by contraction and conditional variance. The last is Bessel's inequality for $p_x/\rho$ in $L^2(\mu)$. In particular

<a id="equation-near-one-poisson-counts-and-the-geometry-detecting-disjoint-sets-and-retaining-mass"></a>

$$
\int_\Omega\mathcal L\,d\sigma
               \le\int \sup_{x\in\Omega} p_x(y)\,dm_2(y).
\tag{3.5.8}
$$

 This is at most $4/(uv)$, and at most a constant times any covering count as stated in [Proposition 3.5.2(i)](#part-near-one-poisson-counts-and-the-statements). Indeed, writing

$$
A_x(y)=1+d(y_1,\zeta)/u,\quad B_x(y)=1+d(y_2,\xi)/v,
       \quad T_x(y)=A_x(y)B_x(y),
$$

 the Poisson formula gives $p_x(y)\asymp 1/(uvT_x(y)^2)$, uniformly even when one radius is small. Moving the center within one covering rectangle changes these two factors by at most a constant ratio.

Call $x$ good if $R(x)>0$ and $100W(x)\le\eta R(x)$. Then

$$
D_x=\{y: |H(y)-G(x)|\le |G(x)|/10\}
                \quad\text{satisfies}\quad P_x(D_x)\ge1-\eta .
$$

 Among the good points in $\Omega$, choose a maximal set with directions $G(x)/|G(x)|$ separated by Euclidean distance at least one. This is finite by compactness. Its $D_x$'s are disjoint since membership puts the unit direction of $H(y)$ within $1/5$ of the given direction. All good directions in $\Omega$ are within distance one of a selected unit vector $a$, so $|a^*G|\ge |G|/2$ there for at least one such $a$. Integrating and using the covariance estimate yields

<a id="equation-near-one-poisson-counts-and-the-geometry-detecting-disjoint-sets-and-retaining-mass-2"></a>

$$
\big(b^2-100(1-b^2)/\eta\big)n
       \le 4\mathcal C_\eta(\Omega)
               +\int_{\Omega^c}\mathcal L\,d\sigma.
\tag{3.5.9}
$$

 The discarded points cost at most $100\int W/\eta$ in $R\,d\sigma$. Take $\eta=1000e,\ b=1-e$ for small $e$, and in particular $\Omega=\mathbb T^2$.

For [(3.5.6)](#equation-near-one-poisson-counts-and-the-geometry-statements-2), apply [(3.5.23)](#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-statements-2) to the image law of $\sigma$ under $(\zeta,\xi)\mapsto(r\zeta,s\xi)$. Its relative first-norm hypothesis follows by using $G(r\,\cdot,s\,\cdot)$ in [(3.5.6)](#equation-near-one-poisson-counts-and-the-geometry-statements-2). Use the polynomial column $B$ there in place of $H$, restricted to the torus, with accuracy $\epsilon\le\tau\eta/500$. Now $|H|\le1,\ R\le1,\ \int(1-R)\le\epsilon,\ \int W\le\epsilon$, and the covariance norm is at most $1/D$. Retain the good points with $R\ge1/2$, losing at most $2\epsilon+200\epsilon/\eta$ in probability. This is the common set $\Omega_0$ of [(3.5.7)](#equation-near-one-poisson-counts-and-the-geometry-statements-3). Repeating the maximal selection in each restriction proves [(3.5.7)](#equation-near-one-poisson-counts-and-the-geometry-statements-3). The sets before selection obey the stronger pointwise statement

<a id="equation-near-one-poisson-counts-and-the-geometry-detecting-disjoint-sets-and-retaining-mass-3"></a>

$$
\int_{\Omega_0} 1_{D_x}(y)\,d\sigma(x)\le 8/D
                                     \qquad\text{for every }y.
\tag{3.5.10}
$$

 Indeed use the single test direction $H(y)/|H(y)|$ in the covariance estimate, with empty membership if $H(y)=0$.

**Weaker hypothesis and both marginal estimates.** Using [(39.4.12)](localization-and-domination.md#equation-factoring-every-target-through-prescribed-linear-constraints-exact-statements-2), one may replace the right side of [(3.5.6)](#equation-near-one-poisson-counts-and-the-geometry-statements-2) by $\lambda\|G\|_\infty$. In addition, for any prescribed probability $\pi$ on the output torus, the same conclusions hold with the extra requirement

$$
\pi(D_x)\le 8/D\qquad(x\in\Omega_0).
$$

 The sets may depend on that choice of $\pi$. Indeed take $L=1+\epsilon/4$ and the reference probability in [(39.4.12)](localization-and-domination.md#equation-factoring-every-target-through-prescribed-linear-constraints-exact-statements-2) equal to the average of the radial image of $\sigma$ and $\pi$. Use $n=\lceil\exp(c_0\lambda^{-1/\gamma})\rceil$, with $c_0$ small enough and then $\lambda$ small enough that $\lambda C[1+\log(1+n)]^\gamma\le\epsilon/4$. Divide the resulting column by $\sqrt L$ to obtain $H$. Testing [(39.4.12)](localization-and-domination.md#equation-factoring-every-target-through-prescribed-linear-constraints-exact-statements-2) at the radial image gives $\Re\int G^{\mathsf T}G\,d\sigma\ge (1-\epsilon/4)/L\ge1-\epsilon$ for $G=EH$, and both the covariance of $G$ under $\sigma$ and of $H$ under $\pi$ have norm at most $2/n\le 1/D$ after reducing the exponent. For fixed $x\in\Omega_0$, the component of $H(y)$ along $G(x)/|G(x)|$ has modulus at least $0.9/\sqrt2$ on $D_x$, proving the added estimate.

<a id="part-near-one-poisson-counts-and-the-restrictions-on-mass-and-area"></a>

#### (iii) Restrictions on mass and area

Under the joint law $d\mathbb P=d\sigma(x)dP_x(y)$, the event $\{x\in\Omega_0,\ y\in D_x\}$ has probability at least $(1-\tau)(1-\eta)$. By [(3.5.10)](#equation-near-one-poisson-counts-and-the-geometry-detecting-disjoint-sets-and-retaining-mass-3) it has probability at most $8/D$ under $\sigma\otimes\pi$ for **any** probability $\pi$ on the torus. In particular

<a id="equation-near-one-poisson-counts-and-the-geometry-restrictions-on-mass-and-area"></a>

$$
\mathbb P\{p_x(y)/\rho(y)<aD\}\le\tau+\eta+8a
                                   \qquad (a>0).
\tag{3.5.11}
$$

 Thus $\mu\{\rho>4/(auvD)\}\le\tau+\eta+8a$. There is also the entropy constraint

$$
\log\frac1{(1-r^2)(1-s^2)}-\int\rho\log\rho\,dm_2
         \ge (1-\tau)(1-\eta)\log(D/8)-\log 2.
$$

 The left side is the expectation of $\log(p_x/\rho)$ in the joint law. In one variable, Poisson averaging of $\log|1-r\bar\zeta z|$ gives $\log(1-r^2)$, proving the formula. Jensen on the event and its complement relative to $\sigma\otimes\mu$ gives the binary entropy lower bound, using $D>8$.

Here are area bounds that also work with very different widths. For $J_0\ge0$ integral, $T=2^{J_0}$, take any nonempty $I\subset\{0,\ldots,J_0\}$ for which $2^j u,2^{J_0-j}v\le1$ for each $j\in I$. Write $\mathcal H$ for the union of the annular rectangles about $(1,1)$ on which the two distances lie respectively in

$$
(2^ju/4,2^ju/2],\qquad
        (2^{J_0-j}v/4,2^{J_0-j}v/2].
$$

 These rectangles are disjoint and each has area $uvT/4$. On $x\mathcal H$, $p_x\ge c/(uvT^2)$. Thus if $\eta T\le c'|I|$ with $c'$ small enough, every successful $D_x$ occupies at least $|I|uvT/8$ of this translated area. Consequently

<a id="equation-near-one-poisson-counts-and-the-geometry-restrictions-on-mass-and-area-2"></a>

$$
\mathcal C_\eta(\Omega)\le
          \frac{8\,m_2^*(\Omega\mathcal H)}{|I|uvT}.
\tag{3.5.12}
$$

 Here $m_2^*$ is outer measure and products of sets denote pointwise group products. For example take $I=\{J_0\}$ and $T$ of order $\min(1/u,1/\eta)$ for small $\eta$. By [(3.5.9)](#equation-near-one-poisson-counts-and-the-geometry-detecting-disjoint-sets-and-retaining-mass-2) the global upper bound for $n_J(1-e)$ is then $C(1+e/u)/v$. The opposite choice gives $C(1+e/v)/u$.

<a id="part-near-one-poisson-counts-and-the-intersections-in-three-independent-ranges-of-scales"></a>

#### (iv) Intersections in three independent ranges of scales

For small $\eta$, put $M=1/\eta$ and assume $u,v\le1/M$. Define

$$
\begin{aligned}
    \mathcal I&=\mathbb Z\cap[0.64\log_2 M,0.72\log_2 M],\\
    \mathcal K&=\mathbb Z\cap[0.78\log_2 M,0.82\log_2 M].
 \end{aligned}
$$

 For $a,b\in\mathcal I$ let $R_{ab}$ be the rectangle about $(1,1)$ of coordinate distances at most $2^a u,2^b v$. For every nonempty $\Omega$,

<a id="equation-near-one-poisson-counts-and-the-geometry-intersections-in-three-independent-ranges-of"></a>

$$
\mathcal C_\eta(\Omega)
        \le \frac{C\eta}{uv\log^3(1/\eta)}
              \left(\frac1{|\mathcal I|^2}\sum_{a,b\in\mathcal I}
                         \frac1{m_2^*(\Omega R_{ab})}\right)^{-1}.
\tag{3.5.13}
$$

 Taking $\eta=1000e$ in [(3.5.9)](#equation-near-one-poisson-counts-and-the-geometry-detecting-disjoint-sets-and-retaining-mass-2) proves the upper half of [(3.5.5)](#equation-near-one-poisson-counts-and-the-geometry-statements). For [(3.5.7)](#equation-near-one-poisson-counts-and-the-geometry-statements-3) with fixed $\eta$ the area bounds apply with the indicated width conditions. One may impose $u,v\le\eta$ automatically at small enough $\lambda$ in [(3.5.6)](#equation-near-one-poisson-counts-and-the-geometry-statements-2). Indeed [(8.7.1)](delayed-division-and-powers.md#equation-sharp-residuals-for-moving-blaschke-products-statements) with $I=z^k$ gives $1=FG+z^k H$, $\|H\|_\infty\le2$ and bounded $\|G\|_\infty$ for fixed $k$. If $u\ge\eta$, choose $2(1-\eta)^k\le1/2$ and test the dilated identity in [(3.5.6)](#equation-near-one-poisson-counts-and-the-geometry-statements-2). The other coordinate is identical.

To prove [(3.5.13)](#equation-near-one-poisson-counts-and-the-geometry-intersections-in-three-independent-ranges-of), let $n\ge1$ centers $x_i$ in $\Omega$ have disjoint successful sets $D_i$. Write $A_i,B_i,T_i,p_i$ for their functions in [Proposition 3.5.2(ii)](#part-near-one-poisson-counts-and-the-detecting-disjoint-sets-and-retaining-mass). The separation

<a id="equation-near-one-poisson-counts-and-the-geometry-intersections-in-three-independent-ranges-of-2"></a>

$$
T_i(x_j)\ge c M\qquad(i\ne j)
\tag{3.5.14}
$$

 follows from $\int\min(p_i,p_j)\le2\eta$. Indeed the rectangle about $x_i$ of radii $u A_i(x_j)/8,\ v B_i(x_j)/8$ has area comparable to $uvT_i(x_j)$ and both densities there are at least $c/(uvT_i(x_j)^2)$.

At any fixed $y$, only boundedly many indices have $T_i(y)\le C_0 M^{0.82}$, with fixed $C_0$. Order them by increasing $A_i(y)$. For any two in this order the triangle inequality gives

$$
T_i(x_j)\le 4 C_0 M^{0.82} A_j(y)/A_i(y).
$$

 So consecutive ratios are at least $c_{C_0}M^{0.18}$ by [(3.5.14)](#equation-near-one-poisson-counts-and-the-geometry-intersections-in-three-independent-ranges-of-2), and $1\le A_i(y)\le C_0 M^{0.82}$. This gives a bound independent of $M$.

At each $a,b$, partition into equal grid cells along each axis with side lengths between $1/2$ and one times $2^a u,2^b v$, respectively. Let $q_{ab}$ count occupied cells. By containment of their union in $\Omega R_{ab}$,

$$
q_{ab}\le 4\,m_2^*(\Omega R_{ab})/(uv2^{a+b}).
$$

 At least $n^2/q_{ab}-n$ ordered pairs of distinct centers share a cell. For such a pair and $h\in\mathcal K$ write $t=2^h$. Form a rectangle of outputs whose first distance to $x_i$ is in

$$
(u t2^{-b}/4,u t2^{-b}/2]
$$

 and whose second distance to $x_j$ is in $(v t2^{-a}/4,v t2^{-a}/2]$. Its area is $uvt^2 2^{-a-b}/4$. On this rectangle $T_i(y),T_j(y)\le C_0 t$ by the common cell bounds and $2^a,2^b\le t\le2^{a+b}$. Charge weight $1/(uvt^2)$ per unit area there.

The sum of all charges at $y$ is bounded by

$$
C\sum_i p_i(y)1_{D_i^c}(y).
$$

 Indeed each pair has at least one failed index. Only boundedly many indices are involved, by the multiplicity bound above. For fixed $i,j,h$, the two dyadic distance conditions identify at most one $a,b$. For each failed index $i$ the possible $t$'s are dyadic and at least $T_i(y)/C_0$, so their weights sum to at most $C p_i(y)$. This proves the assertion without counting an error once for every scale. Integrating the charges gives

$$
C n\eta\ge c\sum_{a,b,h} 2^{-a-b}(n^2/q_{ab}-n).
$$

 The sum of all subtracted terms is $O(n\log^3 M\,M^{-1.28})=o(n\eta)$. Use the bound on $q_{ab}$ to obtain [(3.5.13)](#equation-near-one-poisson-counts-and-the-geometry-intersections-in-three-independent-ranges-of).

**Check on the geometric estimate.** For the whole torus the order of [(3.5.13)](#equation-near-one-poisson-counts-and-the-geometry-intersections-in-three-independent-ranges-of) is sharp for $\mathcal C_\eta$. Choose $n=\lfloor c\eta/(uv\log^3 M)\rfloor$ independent uniform centers. Assign an output to a center minimizing $T_i(y)$, breaking ties by index. Conditional on the transmitted center and its output of score $t$, the probability of any competing center scoring as well is at most

$$
\min(1,C n uv\,t\log(2t)).
$$

 Indeed the region of score at most $t$ has area at most $Cuv\int_1^t (t/A)\,dA$, by the two distance variables. Under $P_i$ the density in $A,B\ge1$ is at most $C A^{-2}B^{-2}$, so the score has density bounded by $C\log(2t)/t^2$. Splitting at $t=(nuv)^{-1}$, the expected error is at most $C n uv \log^3(2/(nuv))\le\eta/4$ for small fixed $c$ and sufficiently large $M$. The integer part is harmless since $u,v\le1/M$. Retain at least half the centers with errors at most $\eta$ in a realization with small average error. This check only concerns disjoint Borel sets. Analytic synthesis requires more work.

<a id="part-near-one-poisson-counts-and-the-analytic-lower-construction"></a>

#### (v) Analytic lower construction

Here $M$ is a fresh large parameter, $L=\lceil\log M\rceil$, and $u,v$ satisfy $Lu,Lv<1/4$. We use

$$
n=\lfloor 1/(Muv)\rfloor,\quad n\ge 2,\qquad
     T\ \text{dyadic},\quad c_1 M/(2L^3)\le T\le c_1 M/L^3,
$$

 where $c_1>0$ will be small and absolute. We will obtain at least $c n$ centers and analytic algebra functions $f_i$ for which, on the retained set $\mathcal S$,

<a id="equation-near-one-poisson-counts-and-the-geometry-analytic-lower-construction"></a>

$$
\sum_{j\in\mathcal S}\int |f_i(y)-1_{i=j}|^2\,dP_{x_j}(y)
                         \le C L^4/M\qquad(i\in\mathcal S).
\tag{3.5.15}
$$

 In this section $a,b$ themselves are dyadic numbers starting at one. All functions used for a given $i$ will be centered by rotating $x_i$ to $(1,1)$, with the other centers rotated along with it.

<a id="part-near-one-poisson-counts-and-the-analytic-functions-at-several-widths"></a>

#### (vi) Analytic functions at several widths

On the first axis define

$$
k_a(z)=\left(1+\frac{1-z}{Lau}\right)^{-L}
               \quad(au<1),\qquad k_a=1\quad(au\ge1),
   \qquad K_a=1-(1-k_a)^2 .
$$

 Let $g_1=K_1,\ g_a=K_a-K_{a/2}$ for $a>1$. Write $H_b,h_b$ for the corresponding functions in the other variable with width $v$. Until [Proposition 3.5.2(ix)](#part-near-one-poisson-counts-and-the-recovering-many-singular-values) write $A=1+d(z,1)/u,\ B=1+d(w,1)/v$, and $A_j,B_j$ for these variables at $x_j$. Denote the two marginals of $P_{x_j}$ by $P_j^z,P_j^w$.

For $a\le T$ set

$$
q_a(z)=\min(1,A/a,La/A),\qquad G_a(z)=|g_a(z)|^2/q_a(z).
$$

 Use $q'_b,H'_b$ for the corresponding weight and quotient of $|h_b|^2$. We have $\sum_a q_a\le C\log(2L)$ by geometric summation outside the range $a\le A\le La$. Fix $S=C_0 L$ with $C_0$ a sufficiently large absolute constant. The needed bounds are

<a id="equation-near-one-poisson-counts-and-the-geometry-analytic-functions-at-several-widths"></a>

$$
\begin{aligned}
    |1-K_a|&\le C\min(1,A^2/a^2),\\
    G_a &\le C\min(A^2/a^2,\psi_a(A)^2),\quad \int G_a\,dm\le C \sqrt L au,\\
    G_a\,dP_i^z/dm&\le C/(a^2u),\quad \int G_a\,dP_i^z\le C/a,\\
    \int G_a\,dP_j^z&\le C \sqrt L a/A_j^2\qquad(A_j>S a).
 \end{aligned}
\tag{3.5.16}
$$

 Here $\psi_a(A)=(1+A/(\sqrt L a))^{-3}$. Indeed the reciprocal inside the power in $k_a$ has norm at most one and differs from one by at most $C d(z,1)/(Lau)$. Taking its $L$-th power and then squaring the difference gives the first estimate, which also bounds $|g_a|$ by $C\min(1,A^2/a^2)$, including $a=1$. For $A>2a$, a constant $k_a$ is impossible and the squared denominator inside the power is at least $1+c A^2/(La)^2$. Thus

$$
|k_a|\le (1+c A^2/(La)^2)^{-L/2}
                \le C(1+A/(\sqrt L a))^{-6},
$$

 by keeping the constant and sixth binomial terms before taking the inverse square root. The same decay applies to $g_a$, proving the second line even after division by $q_a$. For $A\ge C_2 La$, we also have

$$
|g_a|\le C(C_2 La/A)^L
$$

 after enlarging $C_2$. The third line follows from $dP_i^z/dm\le C/(u A^2)$ and integration in $A$. For the last line, on $A\le A_j/2$ use $dP_j^z/dm\le C/(u A_j^2)$ with the Haar integral bound. On $A>A_j/2$ the exponential tail gives $G_a\le C \sqrt L a/A_j^2$. In fact $A_j/(La)\ge C_0$, and the exponential power absorbs $(La)^2\le M^4$ by choosing $C_0$ sufficiently large. The same bounds hold in the other axis.

Consider the unmodified sum $f_i^0=\sum_{ab\le T}g_a h_b$. The error at its own center satisfies

<a id="equation-near-one-poisson-counts-and-the-geometry-analytic-functions-at-several-widths-2"></a>

$$
\int|1-f_i^0|^2\,dP_{x_i}\le C\log(2T)/T .
\tag{3.5.17}
$$

 Indeed write the error as $1-K_T+\sum_{a\le T}g_a(1-H_{T/a})$. Under $P_i^z$, the first absolute moments of $|g_a|$ and $|1-K_a|$ are at most $C/a$, by the quadratic bound and $A^{-2}$ decay. All factors are bounded. For the cross term with $a,c\le T$, the two coordinate integrals of absolute products therefore give at most

$$
C\,\frac{\min(a,c)}{T\max(a,c)}.
$$

 Sum this geometric bound over pairs, and use the first absolute moment for the bounded term $1-K_T$.

<a id="part-near-one-poisson-counts-and-the-suppressing-the-response-at-competing-centers"></a>

#### (vii) Suppressing the response at competing centers

Choose all $n$ original centers independently with Haar distribution. Conditional on $x_i$, each remaining pair $(A_j,B_j)$ has density at most $4uv$ on $[1,\infty)^2$. Call $i$ isolated if for no $ab\le T$ does any $j\ne i$ satisfy both $A_j\le S a,\ B_j\le S b$. Its failure probability is at most

<a id="equation-near-one-poisson-counts-and-the-geometry-suppressing-the-response-at-competing-centers"></a>

$$
C M^{-1} S^2\sum_{ab\le T}ab
        \le C M^{-1} L^2 T\log(2T)\le 1/8
\tag{3.5.18}
$$

 for $c_1$ small enough.

For each $ab\le T$ with $g_a h_b$ nonzero, form the following analytic multipliers, even if $i$ is not isolated. For $A_j\le S a,\ B_j>S b,\ j\ne i$, put $\ell_j=L^{1/4}ab\psi_a(A_j)/B_j$. If $\ell_j\ge1$, use the factor, with $x_j=(\zeta_j,\xi_j)$ in the rotated coordinates,

$$
N_j(z)=(1-\ell_j u/2)
                \frac{1-\bar\zeta_j z}{1-(1-\ell_j u)\bar\zeta_j z}.
$$

 Put $N_{ab}$ equal to the product of these factors, using one for an empty product. Define $N'_{ab}$ in $w$ by interchanging the axes, so it uses $B_j\le S b,\ A_j>S a$. We have $\ell_j u\le L^{1/4}a u/S<1/2$ since nonzero $g_a$ implies $au<2$. The factors are contractive by the circle modulus formula, with $N_j(0)=1-\ell_j u/2$. Consequently

<a id="equation-near-one-poisson-counts-and-the-geometry-suppressing-the-response-at-competing-centers-2"></a>

$$
\int |1-N_{ab}|^2\,dm\le 2(1-N_{ab}(0))\le u\sum_j\ell_j,
 \qquad
 \int |N_{ab}|^2\,dP_j^z\le C\min(1,1/\ell_j),
\tag{3.5.19}
$$

 where the sum uses included factors and the last inequality applies to every $j$ in the indicated near-first, far-second range. For $\ell_j\ge1$, the single factor there is bounded by $C\min(1,d(z,\zeta_j)/(\ell_j u))$. Integration against $P_j^z$ gives squared mass at most $C/\ell_j$. For $\ell_j<1$ use contractivity.

Use the analytic function

$$
f_i=\sum_{ab\le T}g_a h_b N_{ab}N'_{ab}.
$$

 Zero terms can be dropped. The next estimates concern squared errors, first for each individual term with the two weights divided out. At its own center, [(3.5.16)](#equation-near-one-poisson-counts-and-the-geometry-analytic-functions-at-several-widths), [(3.5.19)](#equation-near-one-poisson-counts-and-the-geometry-suppressing-the-response-at-competing-centers-2) and the product law give

$$
\int G_a H'_b |1-N_{ab}|^2\,dP_{x_i}
                    \le \frac C{a^2 b}\sum_j\ell_j .
$$

 The expectation of the right side, conditional on $x_i$, is at most

<a id="equation-near-one-poisson-counts-and-the-geometry-suppressing-the-response-at-competing-centers-3"></a>

$$
\frac{C}{M a^2 b}
           \int_{1\le A\le S a,\ S b<B\le L^{1/4}ab}
                      \frac{L^{1/4}ab\psi_a(A)}{B}\,dA\,dB
               \le C L^{7/4}/M.
\tag{3.5.20}
$$

 Here and below reversed ranges give zero. We used $\int_1^\infty \psi_a(A)\,dA\le C\sqrt L a$ and $\log(2La)\le C L$. The same bound applies to the other multiplier and hence, up to a constant, to the squared difference from the product.

For a competing center with $A_j\le S a,\ B_j>S b$, [(3.5.16)](#equation-near-one-poisson-counts-and-the-geometry-analytic-functions-at-several-widths) and [(3.5.19)](#equation-near-one-poisson-counts-and-the-geometry-suppressing-the-response-at-competing-centers-2) give

$$
\int G_a H'_b |N_{ab}N'_{ab}|^2\,dP_{x_j}
           \le \frac{C \sqrt L b}{B_j^2}
             \left(\psi_a(A_j)^2\min(1,1/\ell_j)
                 +\frac{\sqrt L a}{A_j^2}1_{\{A_j>\sqrt L a\}}\right).
$$

 Indeed for $A_j\le\sqrt L a$ the first term suffices by the uniform bound on $G_a$. Otherwise on $A\ge A_j/2$ use $G_a\le C\psi_a(A_j)^2$, and on $A<A_j/2$ integrate using $dP_j^z/dm\le C/(u A_j^2)$. Summing the second term over $j\ne i$ in this range costs at most $C/M$ in expectation by integration. For the first term bound $\psi_a(A_j)^2\min(1,1/\ell_j)\le \psi_a(A_j)\min(1,B_j/(L^{1/4}ab))$. Its summed expectation is at most

<a id="equation-near-one-poisson-counts-and-the-geometry-suppressing-the-response-at-competing-centers-4"></a>

$$
\frac{C \sqrt L a}{M}
            \int_{S b}^\infty \frac{\sqrt L b}{B^2}
                         \min(1,B/(L^{1/4}ab))\,dB
                   \le C L^{7/4}/M .
\tag{3.5.21}
$$

 The reverse range is identical. For both coordinates far use the product estimate $C L^2 ab/(A_j^2 B_j^2)$, with summed expectation at most $C L^2/(S^2M)$. This covers all competitors of isolated $i$. No independence of the analytic factors from the competing center is required in these pointwise bounds.

<a id="part-near-one-poisson-counts-and-the-summing-the-terms"></a>

#### (viii) Summing the terms

The pointwise inequality

$$
\left|\sum_{ab\le T}g_a h_b U_{ab}\right|^2
       \le C\log^2(2L)\sum_{ab\le T}G_a H'_b |U_{ab}|^2
$$

 is Cauchy–Schwarz with weights $q_a q'_b$. Use $U_{ab}=N_{ab}N'_{ab}-1$ for the difference at $i$ and $U_{ab}=N_{ab}N'_{ab}$ at the competitors. By [(3.5.17)](#equation-near-one-poisson-counts-and-the-geometry-analytic-functions-at-several-widths-2), [(3.5.20)](#equation-near-one-poisson-counts-and-the-geometry-suppressing-the-response-at-competing-centers-3) and [(3.5.21)](#equation-near-one-poisson-counts-and-the-geometry-suppressing-the-response-at-competing-centers-4), with at most $C L^2$ terms,

$$
\mathbb E\!\left[1_{\{i\ {\rm isolated}\}}
           \sum_{j=1}^n\int|f_i(y)-1_{i=j}|^2\,dP_{x_j}(y)\right]
    \le C\left(\frac{\log(2T)}T
                      +\frac{L^{15/4}\log^2(2L)}M\right)
           \le C L^4/M .
$$

Combining Markov with [(3.5.18)](#equation-near-one-poisson-counts-and-the-geometry-suppressing-the-response-at-competing-centers), at least half the indices in some realization are isolated and have the required error bound with a larger absolute constant. Keep these indices. Discarding the others from the sum of nonnegative errors proves [(3.5.15)](#equation-near-one-poisson-counts-and-the-geometry-analytic-lower-construction).

<a id="part-near-one-poisson-counts-and-the-recovering-many-singular-values"></a>

#### (ix) Recovering many singular values

Take the uniform law on the $d=|\mathcal S|$ retained centers. In the joint space of $(j,y)$ use orthogonal projections $Q,\overline Q$ to the copies of $X,\overline X$ consisting of functions of $y$ alone. Let $P$ project to all functions of the label $j$. The trace on that $d$-dimensional space of $P(I-Q)P$ is at most $C d L^4/M$, by approximating each $\sqrt d\,1_{\{j=i\}}$ with $\sqrt d\, f_i(y)$ and using [(3.5.15)](#equation-near-one-poisson-counts-and-the-geometry-analytic-lower-construction). Conjugation gives the same for $\overline Q$. Thus on a subspace of dimension at least $d/2$ in the label space one has

$$
\|(I-Q)h\|^2+\|(I-\overline Q)h\|^2\le \kappa\|h\|^2,
                    \qquad \kappa=C' L^4/M
$$

 by counting eigenvalues of the sum. On its image under $Q$, of the same dimension for $\kappa<1$,

$$
\|(I-\overline Q)Qh\|^2
               \le 2\kappa(1-\kappa)^{-1}\|Qh\|^2 .
$$

 The restriction of $\overline Q$ to the copy of $X$ is unitarily equivalent to $J^*$. For the stated widths $u,v\le e$ take

$$
M=C'' L_e^4/e .
$$

 For sufficiently small $e$ this ensures $Lu,Lv<1/4,\ 1/(Muv)\to\infty$, and $L\le2L_e$ for fixed $C''$. Choose $C''$ large enough and then $e$ small enough that $2\kappa/(1-\kappa)\le 1-(1-e)^2$. The variational bound proves the lower half of [(3.5.5)](#equation-near-one-poisson-counts-and-the-geometry-statements).

<a id="part-near-one-poisson-counts-and-the-one-marginal-and-graph-checks"></a>

#### (x) One marginal and graph checks

For a fixed $0<b<1$ choose coprime integers $a,d$ with $a\asymp_b1/v,\ d\asymp_b1/u$ and $r^d s^a>b$. This works for all sufficiently small widths by using a power of two for $d$ and an odd number for $a$, with small proportionality constants since $-\log(1-u)\le 2u$ for small $u$. Let $\sigma$ be the image of Haar measure under $t\mapsto(t^a,\bar t^d)$. It has both marginals Haar. For $0\le i<d,\ 0\le j<a$, the frequencies $ai-dj$ are distinct. The $ad$ functions $z^i w^j$ are orthonormal in $L^2(\mu)$, as are the $ad$ functions $z^{d-i}w^{a-j}$, by integrating monomials and conjugates first at each Poisson center. Their bilinear pairing matrix is exactly $r^d s^a I$, hence $n_J(b)\ge ad$.

For each such finite test one can replace $\sigma$ by a coupling supported on the graph of a measurable Haar-preserving bijection. Partition each circle into equal half-open intervals of length $1/k$. For each cell $I_\alpha\times I_\beta$, allocate one subinterval of length $\sigma(I_\alpha\times I_\beta)$ inside each of the corresponding source and target intervals. They can be taken disjoint and exhaustive in each copy by the marginal identities. Map the matched pieces by translations. As $k\to\infty$ the graph laws converge weakly to $\sigma$ by uniform continuity. For the two finite lists, Gram and pairing matrices converge since the Poisson averages of the tested functions are continuous. After normalizing both Gram matrices to the identity the pairing retains least singular value greater than $b$ for large enough $k$. Thus one conditional point and Haar marginals alone do not force any smaller **fixed-threshold** area order for this spectral problem.

At the opposite extreme, if $\sigma$ has a fixed second coordinate, the product law gives $J=J_z\otimes J_w$ under the natural tensor identification by monomials. The second factor has rank one and norm one by Poisson multiplicativity. On $z^k X_z$, which has codimension $k$ by equivalence to the usual Hardy norm at fixed $r<1$, the evaluation contraction has norm at most $r^k$. Thus $n_J(b)\le 1+\lfloor\log b/\log r\rfloor$. For $\sigma$ uniform on $d$th roots in the first coordinate, pair the lists $z^i,z^{d-i}$, $0\le i<d$, as above to get $n_J(b)\ge d$ when $r^d\ge b$. This checks the order uniformly also for changing thresholds.

<a id="part-near-one-poisson-counts-and-the-the-exceptional-pairs"></a>

#### (xi) The exceptional pairs

For [(3.5.6)](#equation-near-one-poisson-counts-and-the-geometry-statements-2), [(3.5.7)](#equation-near-one-poisson-counts-and-the-geometry-statements-3) and [(3.5.13)](#equation-near-one-poisson-counts-and-the-geometry-intersections-in-three-independent-ranges-of) force a common large restriction of $\sigma$ whose every subset obeys an area bound involving many different rectangles. This uses the bounded column of [Proposition 3.5.3](#proposition-uniformly-bounded-columns-and-nearly-disjoint-witnesses-on-the-same) and would not follow just by counting orthogonal singular vectors on the whole law. Neither the area bounds nor the information estimate preclude widths shrinking rapidly enough with $\lambda$. The examples in [Proposition 3.5.2(v)](#part-near-one-poisson-counts-and-the-analytic-lower-construction)–[Proposition 3.5.2(x)](#part-near-one-poisson-counts-and-the-one-marginal-and-graph-checks) show the limits of unrestricted spectral arguments. They do not furnish rows satisfying [(3.5.6)](#equation-near-one-poisson-counts-and-the-geometry-statements-2) at small $\lambda$.

For the remaining logarithm in [(3.5.5)](#equation-near-one-poisson-counts-and-the-geometry-statements), the loss $L^4/M$ in [Proposition 3.5.2(v)](#part-near-one-poisson-counts-and-the-analytic-lower-construction) comes in part from requiring isolation for all pairs $ab\le T$ at enlarged radii $C_0 La,C_0 Lb$. The unmodified self error then costs $\log(2T)/T$. A possible test is a smoother choice of the two-axis sum with localized corrections for the few pairs violating [(3.5.18)](#equation-near-one-poisson-counts-and-the-geometry-suppressing-the-response-at-competing-centers), estimating their joint error before summing. No upper bound for the full inverse problem follows here.

<a id="proposition-uniformly-bounded-columns-and-nearly-disjoint-witnesses-on-the-same"></a>

### Proposition 3.5.3. Uniformly bounded columns and nearly disjoint witnesses on the same law (conditional)

This handles the possible concentration in [Proposition 3.5.1(v)](#part-large-subspaces-of-nearly-real-functions-checks-and-what-remains-open). We penalize a second probability in both Hilbert norms of a Hankel form and use minimax on the resulting square sums. A single real Gaussian projection of the column then yields analytic polynomial approximations to a balanced partition. No uniform bound on those scalar polynomials is claimed.

<a id="part-uniformly-bounded-columns-and-nearly-disjoint-statements"></a>

#### (i) Statements

Fix $m,\delta$ and let $F$ range over the algebra rows with Euclidean norm between $\delta$ and one on the closed bidisk. Let $\nu$ be a probability on the closed bidisk with the **relative first-norm** property

<a id="equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-statements"></a>

$$
\left|\int F G\,d\nu\right|\le\lambda\int |G|\,d\nu
                          \qquad(G\in A(\mathbb D^2)^m),
\tag{3.5.22}
$$

 where $0<\lambda\le1$. In particular this includes every exact norming law in [Proposition 3.5.1](#proposition-large-subspaces-of-nearly-real-functions-for-every-norming-law) with $\lambda=1/K(F)$, and the law supported at $rx$ from an exact norming law for $F(r\,\cdot)$. In the latter case any conclusions on that support using analytic squares can also be applied directly to the row $F(r\,\cdot)$ and original law on the torus.

Assume $S_z(m,\delta)\le1$. Fix $\gamma>0$ and $0<\epsilon<1/2$. With constants depending on these data and $m,\delta$, put

$$
D_\lambda=\exp(c\lambda^{-1/\gamma}).
$$

 For all sufficiently small $\lambda$, there is a finite **polynomial** column $B$, with no prescribed length, satisfying

<a id="equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-statements-2"></a>

$$
\boxed{\quad \|B\|_\infty\le1,\qquad
      \Re\int B^{\mathsf T}B\,d\nu\ge1-\epsilon,\qquad
      \left\|\int B B^*\,d\nu\right\|\le D_\lambda^{-1}.\quad}
\tag{3.5.23}
$$

 Here the last norm is operator norm. In particular $\int|\Im B|^2\le\epsilon/2$, and $\int(1-|B|^2)\le\epsilon$. Both use standard Hermitian length with real and imaginary parts taken entrywise.

The following version allows the constant $c$ and threshold on $\lambda$ to depend also on a fixed integer $q\ge2$. For **any prescribed list** of at most $\exp(D_\lambda)$ complex Borel functions $a$ of modulus at most one, there is a partition into $q$ Borel sets $E_j$ with $|q\nu(E_j)-1|\le\epsilon$ and polynomials $v_j$ such that, with $\nu_j=|v_j|^2\nu$,

<a id="equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-statements-3"></a>

$$
\begin{aligned}
     \|v_j\|_{2,\nu}=1,\qquad
     &\|v_j-\sqrt q\,1_{E_j}\|_{2,\nu}\le\epsilon,\quad
      \|\nu_j-q\,1_{E_j}\nu\|_{\rm TV}\le\epsilon,\\
     &\left|\int a\,d\nu_j-\int a\,d\nu\right|\le\epsilon
                                \qquad\text{for the entire list},\\
     &\inf_{FG=1}\int|G|\,d\nu_j\ge(1-\epsilon)/\lambda,\\
     &\left|\int FG\,d\nu_j\right|
           \le\lambda\int|G|\,d\nu_j+\epsilon\|G\|_{2,\nu_j}
                                   \qquad(G\in A^m).
 \end{aligned}
\tag{3.5.24}
$$

 The total variation norm is full mass. Thus these witnesses have pairwise overlap at most $2\epsilon$ and their average is within $\epsilon$ of the initial probability. The simultaneous accuracy concerns a family fixed before the partition. The actual restrictions need not have the cost assertion for unbounded solutions. All bounds hold without a degree limit on the parent.

<a id="part-uniformly-bounded-columns-and-nearly-disjoint-penalizing-arbitrary-extra-mass"></a>

#### (ii) Penalizing arbitrary extra mass

Let $\pi$ be any probability on the closed bidisk. Fix $0<\alpha<1/4$ and use

$$
\rho=\nu+\alpha\pi,\qquad X=\overline A^{L^2(\rho)}.
$$

 Take the two commuting coordinate multipliers on $X$, which are contractions even with interior mass. Form $H:\overline X\to X$ by

$$
\langle u,H\bar v\rangle_\rho=\int uv\,d\nu,
$$

 using conjugate functions for the domain and first argument linear in the pairing. It is contractive, and it intertwines the conjugate coordinate multipliers into the coordinate adjoints by the displayed identity. Moreover

$$
\|H\|\ge (1+\alpha)^{-1},\qquad \|R^*H\|\le\lambda,
                 \quad R=M_F .
$$

 For the first bound use the two constant inputs. The norm is detected by a unit vector on the input side: the constant gives norm at least the stated threshold. For the second bound use [(3.5.22)](#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-statements) on products $Gv$ and Cauchy–Schwarz in $\nu$ followed by domination by $\rho$, first for algebra entries and then by continuity. Thus [Proposition 3.5.1(ii)](#part-large-subspaces-of-nearly-real-functions-narrow-weighted-comparison) applies with $t=(1+\alpha)^{-1}$ and $b=1-\alpha^2$. In particular the singular count at

$$
\beta=(1-\alpha^2)/(1+\alpha)=1-\alpha
$$

 is at least $d=\lceil\exp(c_\alpha\lambda^{-1/\gamma})\rceil$, by decreasing $c_\alpha>0$ and taking $\lambda$ sufficiently small, uniformly in $\pi$.

By the symmetric form argument of [Proposition 3.5.1(iii)](#part-large-subspaces-of-nearly-real-functions-applying-the-comparison-and-taking-the-real-subspace) take $d$ orthonormal functions $u_i$ in $X$ with $\Re\int u_i^2\,d\nu\ge1-\alpha$. Since $\|u_i\|_{2,\rho}=1$, they satisfy

$$
\int |u_i|^2\,d\pi\le1 .
$$

 For the column $U=d^{-1/2}(u_i)$ the synthesis norm of its entries from Euclidean coefficients into $L^2(\nu)$ is at most $d^{-1/2}$. By polynomial approximation in $X$ there is a polynomial column $P$ with

$$
\Re\int P^{\mathsf T}P\,d\nu\ge1-2\alpha,\quad
    \left\|\int PP^*d\nu\right\|\le 2/d,\qquad
    \int |P|^2\,d\pi\le 1+\alpha .
$$

 Indeed choose the column error in $L^2(\rho)$ smaller than both $\alpha^{3/2}/4$ and $1/(4\sqrt d)$. The synthesis error is bounded by the column error, and both scalar integrals follow by the triangle inequality and Cauchy–Schwarz.

Consider the convex hull of the continuous real functions $|P|^2$ satisfying the **first two** inequalities, with no condition involving $\pi$. It contains a function everywhere below $1+2\alpha$. Otherwise separate it from the open convex set of functions strictly below that constant. Since the latter is downward closed, the separating functional is positive. After normalization it gives a probability $\pi$ contradicting the last bound above. For a resulting finite combination of columns stack $\sqrt{\theta_i}P_i$ with the convex coefficients $\theta_i$. The first inequality is retained by linearity. The synthesis bound $\sqrt{2/d}$ is retained by triangle and Cauchy–Schwarz across the blocks, regardless of any correlations between them. Divide by $\sqrt{1+2\alpha}$. This yields [(3.5.23)](#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-statements-2) by taking $4\alpha\le\epsilon$ and reducing the exponential constant.

Even without $S_z\le1$, [Proposition 35.3.4](singular-counts-and-inverse-moments.md#proposition-weighted-singular-counts-and-one-hankel-orbit) and the unconditional part of [Proposition 3.5.1](#proposition-large-subspaces-of-nearly-real-functions-for-every-norming-law) give this argument at a fixed smaller threshold. For instance take $\rho=\nu+\pi,\ t=1/2$ and an admissible fixed $b>0$ from [Proposition 3.5.1](#proposition-large-subspaces-of-nearly-real-functions-for-every-norming-law). Now $\beta=b/2$, still with $\int |u_i|^2d\pi\le1$. Polynomial approximation with slack $b/4$ and the same separation, using final square bound two, give the conclusion with $1-\epsilon$ replaced by $b/8$ and $\gamma$ as in [(35.3.18)](singular-counts-and-inverse-moments.md#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results). This variant gives no near-reality for use below.

<a id="part-uniformly-bounded-columns-and-nearly-disjoint-a-balanced-partition-from-one-projection"></a>

#### (iii) A balanced partition from one projection

Fix an auxiliary accuracy $\zeta>0$, to be chosen sufficiently small in terms of $q,\epsilon$. Use [(3.5.23)](#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-statements-2) with accuracy $h$ as small as needed in terms of $q,\zeta$. Denote its exponential lower bound by $D=\exp(c_h\lambda^{-1/\gamma})$. Take a real standard Gaussian vector $g$ of the dimension of $B$, and set

$$
Y=g^{\mathsf T} B,\qquad X=\Re Y,\qquad U=\Re B,\qquad V=\Im B .
$$

 At each point $X$ has law $|U|Z$, $Z$ standard real normal, allowing $|U|=0$. Also $\int(1-|U|^2)\,d\nu\le h,\ \int|V|^2\,d\nu\le h$.

Take consecutive real intervals $I_j$, partitioning the line with any fixed endpoint convention, each of standard normal probability $1/q$. For each interval take bounded Lipschitz approximants $0\le l_j\le1$ to its indicator, with error bounded by a function $0\le e_j\le1$ which is also Lipschitz and has $\mathbb E e_j(Z)<\zeta$. This is possible by short linear ramps supported near the finitely many finite endpoints for the error majorant.

For any such profile $l$ and $|a|\le1$ the quantity $\int a\,l(X)\,d\nu$ has expectation within

$$
\operatorname{Lip}(l)\,\mathbb E|Z|\int(1-|U|)\,d\nu
           \le h\operatorname{Lip}(l)
$$

 of $(\int a\,d\nu)\mathbb E l(Z)$. Its Lipschitz constant as a function of $g$ is at most $\operatorname{Lip}(l)/\sqrt D$, by Cauchy–Schwarz in $\nu$ and the covariance bound in [(3.5.23)](#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-statements-2) on real inputs. Apply the elementary Gaussian estimate in [Proposition 3.5.1(iv)](#part-large-subspaces-of-nearly-real-functions-separated-probabilities) to both real and imaginary parts, including also $a=1$ among the tests. With probability tending to one as $\lambda\downarrow0$, simultaneously for all profiles and all prescribed tests of list length at most $\exp(\sqrt D)$, every deviation from expectation is at most $\zeta$. This uses the union bound against $C\exp(-c_{q,\zeta}D)$ with the profiles fixed before $\lambda$.

Taking $h$ small, for $E_j=\{X\in I_j\}$ we obtain on this event

<a id="equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-a-balanced-partition-from-one-projection"></a>

$$
\left|\int a\,1_{E_j}\,d\nu-q^{-1}\int a\,d\nu\right|
          \le 6\zeta,\qquad \int e_j(X)\,d\nu\le3\zeta.
\tag{3.5.25}
$$

 The result includes possible masses exactly at endpoints. Reducing the final exponent to at most $c_h/2$ allows the announced list size.

To implement the partition analytically, for each $j$ choose a real polynomial $p_j$ with $\mathbb E|p_j(Z)-l_j(Z)|^2<\zeta^2$. The density used here follows because an $L^2$ function orthogonal to every polynomial gives, after multiplying by the normal density, a finite measure with entire Laplace transform by Cauchy–Schwarz. All derivatives at zero vanish, so uniqueness of the Fourier transform gives zero measure. Then

<a id="equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-a-balanced-partition-from-one-projection-2"></a>

$$
\mathbb E_g\int|p_j(Y)-l_j(X)|^2\,d\nu\le 2\zeta^2
\tag{3.5.26}
$$

 for $h$ small enough. In detail, the pointwise Gaussian expectation is a continuous bounded function of $(|U|^2,U\cdot V,|V|^2)$ on the compact set of covariance matrices with trace at most one. Use their continuous positive square roots on a two-dimensional standard Gaussian input and polynomial growth for dominated convergence. In $\nu$-mean these triples tend to $(1,0,0)$ as $h$ decreases, since $|U\cdot V|\le|V|$. Uniform continuity now gives [(3.5.26)](#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-a-balanced-partition-from-one-projection-2). All choices of the polynomials and profiles precede the final choice of $h$.

By Markov choose a single $g$ giving [(3.5.25)](#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-a-balanced-partition-from-one-projection) and for which the sum over $j$ of the squared errors in [(3.5.26)](#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-a-balanced-partition-from-one-projection-2) without expectation is at most $8q\zeta^2$. Thus

$$
\|p_j(Y)-1_{E_j}\|_{2,\nu}\le\sqrt{8q}\,\zeta+\sqrt{3\zeta}.
$$

 Each $p_j(Y)$ is an algebra polynomial, whereas $X$ was used only to define the sets. Normalize these polynomials in $L^2(\nu)$ to obtain $v_j$. By [(3.5.25)](#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-a-balanced-partition-from-one-projection) at $a=1$, their distances to $\sqrt q\,1_{E_j}$ tend uniformly to zero as $\zeta\downarrow0$ for fixed $q$. Consequently so do the first-norm errors between the squared moduli and $q1_{E_j}$, by Cauchy–Schwarz. This and [(3.5.25)](#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-a-balanced-partition-from-one-projection) give the first two lines of [(3.5.24)](#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-statements-3) with arbitrary slack.

Finally take $\zeta$ small enough that $\|v_j-\bar v_j\|_{2,\nu}\le\epsilon$. Then

$$
\left|\int FG v_j^2\,d\nu\right|\le\lambda\int|G|\,d\nu_j,
 \qquad
 \left|\int FG(|v_j|^2-v_j^2)\,d\nu\right|
                     \le\epsilon\|G\|_{2,\nu_j}.
$$

 The first is [(3.5.22)](#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-statements), the second uses $|F|\le1$. In particular $|\int v_j^2\,d\nu|\ge1-\epsilon$ by Cauchy–Schwarz. Use the first inequality alone on exact solutions. This proves the last two assertions of [(3.5.24)](#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-statements-3). The average and overlap follow by the triangle inequality and disjointness of the sets.

<a id="part-uniformly-bounded-columns-and-nearly-disjoint-scope"></a>

#### (iv) Scope

The hypothesis allows taking the same law in the interior and at the boundary by applying the argument separately before and after Poisson transport. One can similarly impose finitely many weighted balance tests on the original law after fixing the row. For example if the law has finite support one can list all sign patterns on its atoms whenever their number fits the list bound. A partition with two balanced cells cannot be balanced against all such patterns, by taking the sign of the partition. This is consistent with the exponential lower count in [Proposition 3.5.1](#proposition-large-subspaces-of-nearly-real-functions-for-every-norming-law).

A restriction of $\nu$ can have very different division properties from a nearby positive law when columns are unbounded. Also the scalar polynomial normalization in [Proposition 3.5.3(iii)](#part-uniformly-bounded-columns-and-nearly-disjoint-a-balanced-partition-from-one-projection) is solely a second-norm normalization. The weighted error in the last line of [(3.5.24)](#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-statements-3) does not yield a first-norm test for unrestricted columns. One possibility is to localize [(3.5.23)](#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-statements-2) by additional restrictions on the analytic functions being synthesized, especially one-coordinate or bounded-length matrix products. The rank argument as given uses invariance under the full coordinate action in both axes. No full inverse estimate is proved.

<a id="lemma-bounded-scalar-cuts-on-the-original-norming-law"></a>

### Lemma 3.5.4. Bounded scalar cuts on the original norming law (conditional)

Under $S_z\le1$, the delayed masks of [Proposition 24.4.6(ii)](ordered-paths-and-singular-tests.md#part-separated-fourier-rectangles-for-the-singular-global-thresholds-on-the-original-law) give bounded scalar cuts directly on **arbitrary probabilities on the closed bidisk** with small dual test. There is no need to change the parent or replace the measure by one with finitely many nonzero Fourier coefficients. We obtain a positive decomposition with relative first-norm tests for every piece. This is an alternative to [Proposition 3.5.3](#proposition-uniformly-bounded-columns-and-nearly-disjoint-witnesses-on-the-same) for fixed lists, with a different error in the relative tests. We also give a sufficient condition and a concentration obstruction for obtaining bounded scalars by holomorphic functions on the column ball.

<a id="part-bounded-scalar-cuts-on-the-original-partitions-with-bounded-analytic-weights"></a>

#### (i) Partitions with bounded analytic weights

Fix $m,\delta$, use $A=A(\mathbb D^2)$, and take algebra parents $\delta\le |F|\le1$ on the closed bidisk. Use Euclidean norms, full mass for variation, and

$$
D_F(\nu)=\sup_{\|G\|_\infty\le1}
                       \left|\int FG\,d\nu\right|\qquad(G\in A^m).
$$

 Assume $S_z(m,\delta)\le1$. Fix integers $q\ge2,\ l\ge1,\ J\ge1$ and $0<\epsilon<1/4$. For all sufficiently small $\max_{a\le l}D_F(\nu^a)$, the following holds for any $l$ probabilities $\nu^a$ on the closed bidisk with the **same** parent. For each law prescribe up to $J$ Borel functions $h$ with $\|h\|_{2,\nu^a}\le1$, taking values in arbitrary finite-dimensional Hilbert spaces. The threshold depends only on the fixed data, including the list counts, independently of the functions and their output dimensions.

There is one Borel partition $E_1,\ldots,E_q$ and one list of scalar analytic polynomials $W_1,\ldots,W_q$ with

<a id="equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights"></a>

$$
\begin{gathered}
   \sum_j W_j=1,\qquad w_j=\Re W_j>0,\qquad
          |\Im W_j|\le\epsilon w_j,\qquad
          \sum_j |W_j|\le\sqrt{1+\epsilon^2}
               \quad\text{on the closed bidisk},\\
   \int W_j\,d\nu^1=1/q,\qquad
   \sum_j\|W_j-1_{E_j}\|_{2,\nu^a}\le\epsilon,\\
   \left\|q\int_{E_j}h\,d\nu^a-\int h\,d\nu^a\right\|\le\epsilon .
 \end{gathered}
\tag{3.5.27}
$$

 The last line also holds for $h=1$. Only one law has the exact complex mean normalization. Biasing the weights slightly into the positive half-plane is useful for the relative estimates below.

For a law $\nu=\nu^a$ suppose in addition that

<a id="equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights-2"></a>

$$
\left|\int FG\,d\nu\right|\le\lambda\int|G|\,d\nu
                 \qquad (G\in A^m),\qquad 0<\lambda\le1 .
\tag{3.5.28}
$$

 For example [(3.5.1)](#equation-large-subspaces-of-nearly-real-functions-for-laws-and-statements) applies to the exact norming laws, with $\lambda=1/K(F)$, by [(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic)–[(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2). Put

$$
p_j=\int w_j\,d\nu,\qquad
   \sigma_j=p_j^{-1}w_j\nu,\qquad
   v_j=W_j/\|W_j\|_{2,\nu},\qquad \tau_j=|v_j|^2\nu .
$$

 Then $\sum_j p_j\sigma_j=\nu$ exactly. For either choice $\xi_j=\sigma_j,\tau_j$ one may also require

<a id="equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights-3"></a>

$$
\begin{aligned}
  \|v_j\|_\infty&\le(1+\epsilon)\sqrt q,\qquad
            \|v_j-\sqrt q\,1_{E_j}\|_{2,\nu}\le\epsilon,\\
  \|\xi_j-q1_{E_j}\nu\|_{\rm TV}&\le\epsilon,\qquad
        \left\|\int h\,d\xi_j-\int h\,d\nu\right\|\le\epsilon,\\
  \left|\int FG\,d\xi_j\right|&\le(\lambda+\epsilon)
                                    \int |G|\,d\xi_j\quad(G\in A^m),\\
  \inf_{FG=1}\int |G|\,d\xi_j&\ge (1-\epsilon)/\lambda .
 \end{aligned}
\tag{3.5.29}
$$

 In the third line for $\sigma_j$ and $FG$ real up to a constant phase $\nu$-almost everywhere, the factor can be taken to be $\lambda\sqrt{1+\epsilon^2}$. The same conclusions for $\sigma_j$ hold for convex mixtures by linearity and the triangle inequality, as regards these tests and the inverse cost. This does not give relative error $o(\lambda)$ for unrestricted outputs.

<a id="part-bounded-scalar-cuts-on-the-original-reaching-the-last-bin-on-a-measure-without-a-degree"></a>

#### (ii) Reaching the last bin on a measure without a degree bound

We spell out the end of the ordered family, which is where [(24.4.35)](ordered-paths-and-singular-tests.md#equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law)–[(24.4.37)](ordered-paths-and-singular-tests.md#equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law-3) used the degree of the density. Fix any sequence with $d=D_F(\nu)\to0$. Each individual $d>0$ by testing an algebra inverse. Use the masks of [(24.4.35)](ordered-paths-and-singular-tests.md#equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law) with the fixed delay factor two. In detail, the power estimate of [Theorem 2.8.2](duality-and-the-slice-norm.md#theorem-sharp-control-of-the-second-coefficient), used with [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) and [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent), gives for each accuracy $\eta>0$

<a id="equation-bounded-scalar-cuts-on-the-original-norming-reaching-the-last-bin-on-a"></a>

$$
Q_n\in z^{2n}A,\quad z^n(1-Q_n)=F J_n,\quad
   \|J_n\|_\infty\le C_\eta,\qquad
   \operatorname{dist}(Q_n,[0,1])\le\eta
                           \qquad(n\ge1).
\tag{3.5.30}
$$

 Indeed take $D=3n$ in [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), remove $z^n$ from the delayed residual only, and apply a polynomial fixing 0 and 1 and taking the disk of radius $1+\xi_\eta$ within $\eta$ of the segment. Such a polynomial is obtained by uniform approximation of $1-(1-t)^\theta$ for small $\theta>0$ on the unit disk, correcting endpoint values and enlarging the disk with slack. One can approximate first by radial dilation. The factorization of $1-P(t)$ by $1-t$ gives the new column. The same argument at $n=0,\ D=1$ gives $Q_*\in z A$ with $1-Q_*=FJ_*$ and the same bounds. All range constraints hold on the closed bidisk by convexity. Choose $\eta\downarrow0$ sufficiently slowly that $d C_\eta\to0$.

For $n\le2m'$, $m'\ge1$, the analytic product $Q_{m'}(1-Q_n)$ is a parent pairing of cost at most $(1+\eta)C_\eta$, by cancellation on the torus and the maximum principle. Thus its integral has modulus $o(1)$. Its distance to $[0,1]$ is $O(\eta)$, so its absolute first mean is $o(1)$. The bounds are uniform in both indices. With $H_n=1_{\{\Re Q_n>1/2\}}$, the diagonal case gives

<a id="equation-bounded-scalar-cuts-on-the-original-norming-reaching-the-last-bin-on-a-2"></a>

$$
\sup_n\|H_n-Q_n\|_{2,\nu}=o(1),\qquad
 \sup_{n\le2m'}\int H_{m'}(1-H_n)\,d\nu=o(1).
\tag{3.5.31}
$$

 For the diagonal project to the real segment and use $\min(u,1-u)\le2u(1-u)$ on it. Also $\int H_1\,d\nu=1-o(1)$, by first applying the estimate to $1-Q_*$, then to $Q_*(1-Q_1)$. Adjacent masses differ by $o(1)$ by the two orders in [(3.5.31)](#equation-bounded-scalar-cuts-on-the-original-norming-reaching-the-last-bin-on-a-2).

For each parent and each $\kappa>0$ there is a column $L$ on $\mathbb T\times\overline{\mathbb D}$, Laurent polynomial in $z$ with coefficients in the disk algebra in $w$, satisfying

$$
\|L\|_\infty\le C_{m,\delta},\qquad
           \|1-FL\|_\infty\le\kappa
                   \quad\text{on }\mathbb T\times\overline{\mathbb D}.
$$

 This is the one-variable inverse construction used after [(11.1.18)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-combining-the-lifts-2). At each $z=\zeta\in\mathbb T$ use the ordinary disk corona theorem at the fixed gap for $F(\zeta,\cdot)$. Disk-algebra solutions with a common bound follow by dilating the bounded holomorphic solutions until the pairing differs from 1 by less than $1/2$, then dividing by the pairing. By continuity of $F$, each such solution works to error $\kappa/2$ in an arc about its point. Combine a finite subcover by a nonnegative continuous partition of unity in $z$. Positive Fejér averaging in $z$ keeps the bound and approximates that fixed continuous column uniformly, giving the claim. The Laurent degree is unrestricted.

Take $\kappa=d$, with degree $D$ in the negative direction. For $2n\ge D$ the column $Q_n L$ belongs to $A^m$. Both $Q_n L$ and $Q_n-F(Q_n L)$ are bounded throughout the closed bidisk by their torus bounds. In particular

<a id="equation-bounded-scalar-cuts-on-the-original-norming-reaching-the-last-bin-on-a-3"></a>

$$
\left|\int Q_n\,d\nu\right|
             \le (1+\eta)(C_{m,\delta}d+d)\quad(2n\ge D).
\tag{3.5.32}
$$

 No Laurent expression was evaluated at an interior zero of $z$. This proves $\int H_n\,d\nu=o(1)$ at the upper end for the original law. The degree can depend on the parent and $d$. Neither the mask budget nor the first-mean error needs to depend on that degree.

<a id="part-bounded-scalar-cuts-on-the-original-balancing-prescribed-functions-and-controlling-the-whole-range"></a>

#### (iii) Balancing prescribed functions and controlling the whole range

Use $\nu=l^{-1}\sum_{a=1}^l\nu^a$ in [Lemma 3.5.4(ii)](#part-bounded-scalar-cuts-on-the-original-reaching-the-last-bin-on-a-measure-without-a-degree), so that $D_F(\nu)\le\max_aD_F(\nu^a)$ and $\nu^a\le l\nu$. Work first with a fixed large integer $b$. For $1\le i<b$ use the first index $n_i$ where $\int H_{n_i}\,d\nu\le1-i/b$. By [(3.5.31)](#equation-bounded-scalar-cuts-on-the-original-norming-reaching-the-last-bin-on-a-2)–[(3.5.32)](#equation-bounded-scalar-cuts-on-the-original-norming-reaching-the-last-bin-on-a-3) it exists, the mass there is $1-i/b+o(1)$, and the indices are strictly increasing eventually. The first zero in that list, or $b$ if none, gives a partition into $D_i$ of masses $1/b+o(1)$. Indeed all inversions of the ordered bits have total error probability $o_b(1)$ by [(3.5.31)](#equation-bounded-scalar-cuts-on-the-original-norming-reaching-the-last-bin-on-a-2). Define

$$
A_i=(1-Q_{n_i})\prod_{s<i} Q_{n_s}\quad(i<b),\qquad
         A_b=\prod_{s<b} Q_{n_s}.
$$

 The sum is exactly 1. Replacing the $Q$'s by $H$'s gives the indicators exactly, even on inverted lists. Thus $\sum_i\|A_i-1_{D_i}\|_{2,\nu^a}=o_b(1)$ for each law. Replacing them instead by the nearest real segment values gives **nonnegative weights summing to one everywhere**, with total absolute discrepancy $O_b(\eta)$ by telescoping. This uniform estimate would need extra justification for unbounded $b$.

Assign each bin independently and uniformly to one of the $q$ colors, writing $E_j$ for the resulting unions. For each prescribed $h$, including 1, and each color,

$$
\mathbb E\left\|q\int_{E_j}h\,d\nu^a-\int h\,d\nu^a\right\|^2
      =(q-1)\sum_i\left\|\int_{D_i}h\,d\nu^a\right\|^2
      \le(q-1)\max_i\nu^a(D_i)
      \le(q-1)l(1/b+o_b(1)).
$$

 Use independence of assignments and Cauchy–Schwarz on each bin. By increasing the fixed $b$ before the sequence limit, the sum over all colors, laws and tests is as small as desired. Choose a deterministic coloring with that bound. Let $T_j$ be the corresponding sums of $A_i$. They inherit the summed errors and the uniform comparison with a probability vector.

Here are details of the small bias, exact normalization and polynomial step. Use an auxiliary $0<\alpha<1/4$. In the coloring and comparison arrange that $|\int T_j\,d\nu^1-1/q|\le\alpha^3/q$, the uniform discrepancy from a probability vector in first norm is at most $\alpha^3/q$, and the summed second-norm errors and balance errors are at most $\alpha^3/(4q)$, tightening the coloring bound as necessary. Replace $T_j$ by polynomials summing to one within arbitrarily small uniform error, assigning the last polynomial by subtraction. Allow a factor two in the errors. Denote the new list by $P_j$ and use

$$
W_j=(1-\alpha)P_j+\frac1q-(1-\alpha)\int P_j\,d\nu^1 .
$$

 Then $\sum_j W_j=1,\ \int W_j\,d\nu^1=1/q$, $\Re W_j\ge(\alpha-4\alpha^3)/q$ and $|\Im W_j|\le4\alpha^3/q$. In particular, $|\Im W_j|\le t\,\Re W_j$ with $t=4\alpha^2/(1-4\alpha^2)$. All summed second-norm errors tend to zero with $\alpha$ at fixed $q,l,J$. This proves [(3.5.27)](#equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights) at arbitrarily small slack. A failure of a uniform threshold on $D_F$ would give a sequence contradicting this construction.

<a id="part-bounded-scalar-cuts-on-the-original-relative-first-norms-and-the-inverse-cost"></a>

#### (iv) Relative first norms and the inverse cost

For clarity take the sector slope $t$ and the errors in [(3.5.27)](#equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights) as small as necessary at fixed $q,\epsilon$. For any law in the list, $p_j\to1/q$, $\|W_j\|_{2,\nu}^2\to1/q$, and the densities of $\sigma_j,\tau_j$ approach $q1_{E_j}$ in second norm, uniformly for these choices. This uses the uniform upper bound on $W_j$ and the second-norm errors in [(3.5.27)](#equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights). In particular the estimates on the normalized polynomials, variation and prescribed functions in [(3.5.29)](#equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights-3) follow, also for the Hilbert-valued functions by Cauchy–Schwarz.

For $\sigma_j$ choose a phase $e^{i\theta}$ so that the rotated integral of $FG$ against $\sigma_j$ is nonnegative real. Take real parts in [(3.5.28)](#equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights-2) with $W_j e^{i\theta}G$ and use $|\Im W_j|\le t w_j$ to get

<a id="equation-bounded-scalar-cuts-on-the-original-norming-relative-first-norms-and-the-inverse"></a>

$$
\left|\int FG\,d\sigma_j\right|
     \le\lambda\sqrt{1+t^2}\int |G|\,d\sigma_j
                   +t\int |\Im(e^{i\theta}FG)|\,d\sigma_j .
\tag{3.5.33}
$$

 For a common real line of outputs one may choose the phase to make all outputs real. Taking $FG=1$ gives the inverse lower bound. For general outputs use $|F|\le1$. For $\tau_j$ use

$$
|\,|v_j|^2-v_j^2|\le2t|v_j|^2,\qquad
      \left|\int FG v_j^2\,d\nu\right|\le\lambda\int|G|\,d\tau_j .
$$

 This gives the first-norm constant $\lambda+2t$ and inverse lower bound $(1-2t)/\lambda$, using $|\int v_j^2\,d\nu|\ge1-2t$. Choosing parameters with strict slack proves [(3.5.29)](#equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights-3).

For the special case $\lambda=1/K(F)$ one can take $\sqrt{\lambda^2+t^2(1-\lambda^2)}$ in place of $\lambda+\epsilon$ for $\sigma_j$. Indeed the minimizer argument of [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects) works unchanged on the closed bidisk for a law satisfying [(3.5.28)](#equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights-2) at that value. The infimum of $\int |g|^2\,d\nu$ for $Fg=\lambda$ is one by [(3.5.28)](#equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights-2) and uniform near-minimizers. The infimum is unchanged in the analytic closure by approximation and correction with a fixed algebra inverse. Orthogonal minimization gives a limit $g$ in second norm of the uniform near-minimizers, with $|g|=1$ almost everywhere and $Fg=\lambda$. Equivalently Hahn–Banach in first norm gives a row $E$ of essential supremum at most $\lambda$ such that $\int(F-E)G\,d\nu=0$ for all algebra columns. Equality on $g$ by approximation forces $E=\lambda g^*$ almost everywhere. Thus $(F-E)E^*=0$. In the pairing with $w_j G$ subtract the null term $(F-E)W_j G$. The resulting row relative to $w_j\,d\nu$ is

$$
E-i\frac{\Im W_j}{w_j}(F-E)
$$

 and its squared length is at most $\lambda^2+t^2(1-\lambda^2)$ pointwise. This proves the refinement. No rate $t=o(\lambda)$ follows from the order of choices in [Lemma 3.5.4(ii)](#part-bounded-scalar-cuts-on-the-original-reaching-the-last-bin-on-a-measure-without-a-degree).

<a id="part-bounded-scalar-cuts-on-the-original-a-sufficient-rate-for-postcomposition-on-a-hilbert-ball"></a>

#### (v) A sufficient rate for postcomposition on a Hilbert ball

This section is independent of the delay argument. It explains a scale at which a bounded scalar conversion of a given column would retain the large list sizes in [Proposition 3.5.3](#proposition-uniformly-bounded-columns-and-nearly-disjoint-witnesses-on-the-same). Assume only a common algebra column $B$ of length $d$ and sup norm at most one, on the $l$ laws. Along a sequence put

$$
V=\max_a\left\|\int BB^*\,d\nu^a\right\|,\qquad
       \Delta=\max_a\int |1-B^{\mathsf T}B|\,d\nu^a .
$$

 Suppose

<a id="equation-bounded-scalar-cuts-on-the-original-norming-a-sufficient-rate-for-postcomposition-on"></a>

$$
V\to0,\qquad d\Delta\to0.
\tag{3.5.34}
$$

 For each fixed $q,l,\epsilon$ there is $c>0$ such that [(3.5.27)](#equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights) holds eventually for up to $\exp(c/V)$ prescribed Hilbert-valued second-norm tests per law. No smallness of the dual test or hypothesis on $S_z$ is needed here. If $B$ is polynomial, the $W_j$ may be taken to be polynomials in the entries of $B$, satisfying their pointwise bounds on the entire closed complex unit ball of inputs to those polynomials. For general $B$ use also uniform polynomial approximation on the bidisk. Under [(3.5.28)](#equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights-2) the conclusions of [Lemma 3.5.4(iv)](#part-bounded-scalar-cuts-on-the-original-relative-first-norms-and-the-inverse-cost) apply unchanged.

For a real unit vector $u$ and $0<r<1$ use

<a id="equation-bounded-scalar-cuts-on-the-original-norming-a-sufficient-rate-for-postcomposition-on-2"></a>

$$
H_{r,u}(x)=
         \frac{r u^{\mathsf T}x}
          {\sqrt{1-r^2(x^{\mathsf T}x-(u^{\mathsf T}x)^2)}} .
\tag{3.5.35}
$$

 This is holomorphic on a neighborhood of the closed unit ball, with the principal square root. By real orthogonal change of basis, $|x^{\mathsf T}x-(u^{\mathsf T}x)^2|\le |x|^2-|u^{\mathsf T}x|^2$. Thus the denominator has modulus at least the numerator's modulus on that ball. Uniform polynomial approximation there follows from the binomial series at fixed $r$.

Write $U=\Re B$. Then for every law

$$
\int(1-|U|^2+|\Im B|^2)\,d\nu^a\le\Delta,\qquad
         \left\|\int UU^{\mathsf T}\,d\nu^a\right\|\le V .
$$

 In particular $d\to\infty$ by trace. Take a standard real Gaussian $g$ in dimension $d$, $u=g/|g|$, and $r=1-d^{-2}$. Put $X=g^{\mathsf T}U$, with the convention that its sign is positive at zero. Then

<a id="equation-bounded-scalar-cuts-on-the-original-norming-a-sufficient-rate-for-postcomposition-on-3"></a>

$$
\max_a\mathbb E_g\int
           |H_{r,u}(B)-\operatorname{sgn} X|^2\,d\nu^a\to0.
\tag{3.5.36}
$$

 Indeed $A_0=\sqrt d\,r u^{\mathsf T}B$ differs from $X$ by a quantity tending to zero in joint probability, by $|g|/\sqrt d\to1$, bounded second moments of $X$ and the second moment of $g^{\mathsf T}\Im B$ tending to zero. Also $D_0=d(1-r^2 B^{\mathsf T}B)\to0$ in first mean by [(3.5.34)](#equation-bounded-scalar-cuts-on-the-original-norming-a-sufficient-rate-for-postcomposition-on). At each point $X$ has law $|U|Z$ with $Z$ standard normal, so the probabilities of $|X|\le h$ and $|X|\ge h^{-1}$ are uniformly small in the limit as $h\downarrow0$. On the intervening compact real intervals use continuity of $A_0/\sqrt{D_0+A_0^2}$ about $A_0=X,\ D_0=0$. The quotient is [(3.5.35)](#equation-bounded-scalar-cuts-on-the-original-norming-a-sufficient-rate-for-postcomposition-on-2) and has modulus at most one. This proves [(3.5.36)](#equation-bounded-scalar-cuts-on-the-original-norming-a-sufficient-rate-for-postcomposition-on-3).

For completeness consider $k$ independent copies $g_b$, using the signs to form $2^k$ words. Group the words into $q$ classes with sizes differing by at most one. Their probabilities under an independent standard normal $k$-vector $Z_k$ differ from $1/q$ by at most $2^{-k}$. The corresponding events for $X=(g_b^{\mathsf T}U)_{b\le k}$ define $E_j$. We verify simultaneous balance. Approximate the indicators of these sign classes on $\mathbb R^k$ by smooth profiles $f_j$ with values in $[0,1]$, with error bounded by a smooth $0\le e\le1$ identically one near the coordinate hyperplanes. We can require $\mathbb E e(Z_k)$ arbitrarily small. Use smooth steps in each coordinate, multiply them or their complements according to each word and sum in each class. Take $e$ supported in slightly larger strips around the hyperplanes. Fix these profiles before the sequence limit.

For $f=f_j$ or $e$, $L=\operatorname{Lip}(f)$, and a test $h$ for $\nu=\nu^a$, put $\Phi(g_1,\ldots,g_k)=\int h f(X)\,d\nu$. Its expectation is within $L\mathbb E|Z_k|\sqrt{\Delta}$ of $(\int h\,d\nu)\mathbb E f(Z_k)$ by Cauchy–Schwarz. Its real Jacobian has Hilbert–Schmidt norm at most $L\sqrt V$. In fact for every real coordinate $h_i$ of the output, using realification if necessary, the $b$-th derivative block is

$$
\int h_i(\partial_b f)(X) U\,d\nu .
$$

 Its squared norm is at most $V\int|h_i|^2|(\partial_b f)(X)|^2d\nu$ by the covariance inequality. Sum over both indices. Consequently

$$
\mathbb E\|\Phi-\mathbb E\Phi\|^2
                      \le(\pi^2/8)L^2 V .
$$

 Indeed compare two independent copies along the Gaussian rotation in [Proposition 3.5.1(iv)](#part-large-subspaces-of-nearly-real-functions-separated-probabilities). At each time the velocity is independent standard normal given the rotated input, so its image has conditional second moment equal to the squared Hilbert–Schmidt norm. Cauchy–Schwarz over time $[0,\pi/2]$ and the factor one half for independent differences give the estimate. The scalar function $\|\Phi-\mathbb E\Phi\|$ is $L\sqrt V$-Lipschitz. By the Gaussian exponential estimate there, for fixed $\zeta>0$ the probability of its exceeding $\zeta$ is at most $2\exp(-c_{\zeta,L}/V)$ eventually, with a positive constant for nonconstant profiles. Take a union bound over the lists, profiles and laws, including the constant test $1$, choosing $c$ strictly smaller than all these finitely many exponents. The event of simultaneous success has probability tending to one.

On this event the error in replacing $1_{E_j}$ by $f_j(X)$ against any prescribed test in its law is at most $(\int e(X)d\nu)^{1/2}$. This is bounded by $(\mathbb E e(Z_k)+\zeta+o(1))^{1/2}$. Thus the balance errors can be made arbitrarily small, first fixing $k$ large, then the strip widths small, then $\zeta$ small. For the same $k$ use [(3.5.36)](#equation-bounded-scalar-cuts-on-the-original-norming-a-sufficient-rate-for-postcomposition-on-3) and Markov's inequality on the sum of the $kl$ errors to choose a realization with simultaneous balance and small sign errors on all laws.

Replace each positive sign bit by $P((1+H_{r,u_b})/2)$ with the segment polynomial $P$ of [Lemma 3.5.4(ii)](#part-bounded-scalar-cuts-on-the-original-reaching-the-last-bin-on-a-measure-without-a-degree), and its complement by one minus that function. Since $P$ fixes zero and one and is now fixed, the bit errors still tend to zero in second norm. The functions lie uniformly as close to the segment as prescribed. Products and sums over the fixed words give analytic weights summing to one, with arbitrarily small uniform discrepancy from a probability vector on the entire ball, and with arbitrarily small second-norm errors from the indicators. Now apply the polynomial approximation, bias and normalization of [Lemma 3.5.4(iii)](#part-bounded-scalar-cuts-on-the-original-balancing-prescribed-functions-and-controlling-the-whole-range). Every tolerance used to choose $k$, the profiles and $c$ depends only on $q,l,\epsilon$. This proves the assertion.

<a id="part-bounded-scalar-cuts-on-the-original-sharp-obstruction-for-this-postcomposition-rule"></a>

#### (vi) Sharp obstruction for this postcomposition rule

Let $\omega$ be uniform on the real unit sphere in dimension $d\ge3$, and $0<R<1$. For every holomorphic $H$ on the open complex unit ball with $\|H\|_\infty\le M$,

<a id="equation-bounded-scalar-cuts-on-the-original-norming-sharp-obstruction-for-this-postcomposition-rule"></a>

$$
\operatorname{Var} H(R\omega)
                    \le \frac{\pi^2 M^2 R^2}{8(d-2)(1-R^2)} .
\tag{3.5.37}
$$

 Variance is the mean squared distance to the mean. Moreover if $I$ is any zero-one random variable on the same probability space, with $b\le\mathbb E I\le1-b,\ 0<b\le1/2$, then

<a id="equation-bounded-scalar-cuts-on-the-original-norming-sharp-obstruction-for-this-postcomposition-rule-2"></a>

$$
\mathbb E |H(R\omega)-I|^2
                \ge c_b\min\left(1,\frac{(d-2)(1-R^2)}{M^2R^2}\right)
                         \qquad (M>0) .
\tag{3.5.38}
$$

 Thus $d(1-R^2)\to0$ is necessary for bounded holomorphic conversion to balanced sharp cuts, even with no tests beyond 1. In the model $B=R\omega$ the covariance norm is $R^2/d$ and $\Delta=1-R^2$, so this is exactly the sufficient scale in [Lemma 3.5.4(v)](#part-bounded-scalar-cuts-on-the-original-a-sufficient-rate-for-postcomposition-on-a-hilbert-ball). All probabilistic calculations of that section apply to this random vector without needing any ambient physical algebra.

To verify both inequalities let $g,g'$ be independent standard real Gaussians in dimension $d$, and $g_s=g\cos s+g'\sin s$ for $0\le s\le\pi/2$. They are linearly independent almost surely, so the normalized path $\omega_s=g_s/|g_s|$ is smooth. Its derivative is the real tangential projection of $\dot g_s$ divided by $|g_s|$. At $R\omega_s$ every complex unit direction orthogonal to $\omega_s$ has a disk of parameter radius $\sqrt{1-R^2}$ inside the ball. The complex derivative restricted to this subspace has norm at most $M/\sqrt{1-R^2}$ by Cauchy's inequality. Its values on a real orthonormal tangential basis have sum of squared moduli at most $M^2/(1-R^2)$, since the same basis is complex orthonormal in the complex tangential space and the derivative is a scalar complex linear functional. Conditioned on $g_s$, the velocity $\dot g_s$ is an independent standard normal. It follows that

$$
\mathbb E\bigg[\left|\frac{d}{ds} H(R\omega_s)\right|^2
                                     \ \bigg|\ g_s\bigg]
                    \le\frac{R^2M^2}{(1-R^2)|g_s|^2}.
$$

 The radius is independent of the direction and $\mathbb E|g_s|^{-2}=1/(d-2)$ by polar integration. Apply Cauchy–Schwarz over the interval and halve the expected squared difference of the independent endpoints to get [(3.5.37)](#equation-bounded-scalar-cuts-on-the-original-norming-sharp-obstruction-for-this-postcomposition-rule).

For [(3.5.38)](#equation-bounded-scalar-cuts-on-the-original-norming-sharp-obstruction-for-this-postcomposition-rule-2) fix a smooth function $0\le f\le1$ on $\mathbb C$ equal to zero within distance $1/4$ of zero and to one within distance $1/4$ of one, with bounded gradient $L$. The preceding derivative argument for $f(H(R\omega_s))$ gives [(3.5.37)](#equation-bounded-scalar-cuts-on-the-original-norming-sharp-obstruction-for-this-postcomposition-rule) times

$$
L^2\,\mathbb P\{\operatorname{dist}(H(R\omega),\{0,1\})>1/4\}
                 \le16 L^2 \mathbb E |H(R\omega)-I|^2
$$

 on the right, since the derivative vanishes on the two closed disks. The same probability bounds $\mathbb E |f(H(R\omega))-I|^2$. If $\mathbb E |H(R\omega)-I|^2<b(1-b)/64$, the triangle inequality after centering gives $\operatorname{Var} f(H(R\omega))\ge b(1-b)/4$. Otherwise the desired lower bound is already a constant. This proves [(3.5.38)](#equation-bounded-scalar-cuts-on-the-original-norming-sharp-obstruction-for-this-postcomposition-rule-2).

The order of [(3.5.37)](#equation-bounded-scalar-cuts-on-the-original-norming-sharp-obstruction-for-this-postcomposition-rule) combined with the trivial $M^2$ is attained up to constants for $R\ge1/2$. Take $M=1$ and [(3.5.35)](#equation-bounded-scalar-cuts-on-the-original-norming-a-sufficient-rate-for-postcomposition-on-2) with $r=1,\ u=e_1$, which is holomorphic and contractive on the open ball. Its value is $R\omega_1/\sqrt{1-R^2+R^2\omega_1^2}$ with mean zero. The identities $\mathbb E\omega_1^2=1/d,\ \mathbb E\omega_1^4=3/[d(d+2)]$ follow from Gaussian moments and independence of radius. Cauchy–Schwarz gives $\mathbb P\{\omega_1^2\ge1/(2d)\}\ge1/12$, so the variance is at least $c/(1+d(1-R^2))$.

<a id="part-bounded-scalar-cuts-on-the-original-realization-on-the-physical-bidisk"></a>

#### (vii) Realization on the physical bidisk

The obstruction persists with polynomial columns of two variables. For instance take $R^2=1-d^{-1/2}$ or $R^2=1-1/d$. In each dimension choose a finite list $x_1,\ldots,x_q$ on the real sphere, repetitions allowed, whose uniform law couples to the sphere with mean distance at most $d^{-4}$. A finite fine net with a nearest-point assignment and rational rounding of its masses suffices. We realize columns $B$ of norm at most $R$ with a coupling

<a id="equation-bounded-scalar-cuts-on-the-original-norming-realization-on-the-physical-bidisk"></a>

$$
\mathbb E |B-R\omega|=O(d^{-4}).
\tag{3.5.39}
$$

 In particular $V\le R^2/d+O(d^{-4})$, $\Delta=1-R^2+O(d^{-4})$ and $\Re\int B^{\mathsf T}B\ge R^2-O(d^{-4})$, by the difference inequalities for bounded quadratic forms. Throughout the ball of radius $R$, Cauchy's inequality on disks of radius $1-R$ gives Lipschitz bound $M/(1-R)$ for every $H$ of [Lemma 3.5.4(vi)](#part-bounded-scalar-cuts-on-the-original-sharp-obstruction-for-this-postcomposition-rule). Thus in the coupling

$$
\mathbb E|H(B)-H(R\omega)|^2
                      \le 2M^2\,O(d^{-4})/(1-R).
$$

 For bounded $M$ this tends to zero in both examples. The first gives vanishing variance for **every** such postcomposition, uniformly. Both exclude balanced cuts with errors tending to zero by [(3.5.38)](#equation-bounded-scalar-cuts-on-the-original-norming-sharp-obstruction-for-this-postcomposition-rule-2). Any physical indicator can be retained in the coupling, by coupling conditionally at each finite bin in the constructions below.

- **General laws.** Use uniform mass at distinct $(\zeta_j,1)$ on the torus. Write $p_j(z)=((1+\bar\zeta_j z)/2)^N$. On disjoint small arcs about the $\zeta_j$, at most one peak exceeds an arbitrarily small fixed tolerance when $N$ is sufficiently large. Outside those arcs all peaks tend uniformly to zero. Thus for any $\kappa>0$ the column $B=R\sum_j x_j p_j/(1+\kappa)$ has norm at most $R$ for $N$ large enough and is within $O(\kappa)$ of $R x_j$ on the $j$-th atom. Take $\kappa\le d^{-4}$. This law cannot satisfy [(3.5.28)](#equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights-2) for $\lambda<\delta$, by a scalar interpolation polynomial supported on one atom of the list times a constant unit column attaining the row norm there.

- **Norming hypotheses, conditional on existence.** Assume $S_z\le1$ and any sequence of probabilities and parents satisfying [(3.5.28)](#equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights-2) with $\lambda_*\to0$, including exact norming laws if available. In dimension $d$, after fixing the finite list above, apply [(3.5.27)](#equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights) on one original law, with error $\epsilon_d\le d^{-4}$ and number of colors $q$ as in that list. This works on a sufficiently late tail since $D_F\le\lambda_*$. Set

  $$
  B=\frac{R}{\sqrt{1+\epsilon_d^2}}\sum_j x_j W_j .
  $$

   It is a polynomial column, has sup norm at most $R$, and is within $O(\epsilon_d)$ in first mean of $R\sum_j x_j1_{E_j}$ by [(3.5.27)](#equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights). The bin masses have summed discrepancy at most $\epsilon_d$ from uniform. Coupling the common mass on matching indices and the remainder arbitrarily gives [(3.5.39)](#equation-bounded-scalar-cuts-on-the-original-norming-realization-on-the-physical-bidisk) by composition of couplings. The imaginary part of $B$ is even bounded uniformly by $\epsilon_d$. Take $d\to\infty$ slowly, or pass to a subsequence. This gives the qualitative obstruction on the **same physical laws**, even though the direct scalar construction of [Lemma 3.5.4(i)](#part-bounded-scalar-cuts-on-the-original-partitions-with-bounded-analytic-weights)–[Lemma 3.5.4(iv)](#part-bounded-scalar-cuts-on-the-original-relative-first-norms-and-the-inverse-cost) succeeds there.

The second example also fits the numerical covariance inequality of [Proposition 3.5.3](#proposition-uniformly-bounded-columns-and-nearly-disjoint-witnesses-on-the-same) at a suitably enlarged first-norm constant. Given fixed $c,\gamma>0$, take $\lambda=(c/\log(d/2))^\gamma$ and go far enough that $\lambda_*\le\lambda\le1$. Then [(3.5.28)](#equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights-2) holds at $\lambda$, and $V\le2/d=\exp(-c\lambda^{-1/\gamma})$ for large $d$. This comparison uses the freedom to enlarge the constant in the hypothesis. We do not obtain that rate at the **optimal** $\lambda_*$ of an exact norming law. Neither example rules out another choice of the column, or scalar maps bounded only on the physical range of the chosen column.

<a id="part-bounded-scalar-cuts-on-the-original-remaining-questions"></a>

#### (viii) Remaining questions

The missing step for using [Lemma 3.5.4(v)](#part-bounded-scalar-cuts-on-the-original-a-sufficient-rate-for-postcomposition-on-a-hilbert-ball) at the full list sizes of [Proposition 3.5.3](#proposition-uniformly-bounded-columns-and-nearly-disjoint-witnesses-on-the-same) is a rate on $d\Delta$ simultaneous with the very small covariance, or a construction exploiting the actual range in two variables. [Proposition 3.5.3](#proposition-uniformly-bounded-columns-and-nearly-disjoint-witnesses-on-the-same) gives $\Delta\le\sqrt{2\epsilon}$ by contractivity but leaves the column length unrestricted after choosing $\epsilon$. The fixed-list argument of [Lemma 3.5.4(i)](#part-bounded-scalar-cuts-on-the-original-partitions-with-bounded-analytic-weights)–[Lemma 3.5.4(iv)](#part-bounded-scalar-cuts-on-the-original-relative-first-norms-and-the-inverse-cost) avoids the length entirely. Its choice of the sector slope precedes the final smallness threshold for $D_F$. A further test is to bound the cost of that slope in [(3.5.30)](#equation-bounded-scalar-cuts-on-the-original-norming-reaching-the-last-bin-on-a) sharply enough to keep the first-norm constant comparable to the initial $\lambda$ for all outputs. No unconditional uniform inverse or exclusion of equality under failure follows here.

<a id="proposition-common-mass-forces-many-almost-real-directions-on-the-comparison"></a>

### Proposition 3.5.5. Common mass forces many almost-real directions on the comparison law (conditional)

The large count in [Proposition 3.5.1](#proposition-large-subspaces-of-nearly-real-functions-for-every-norming-law) is for a law satisfying a relative estimate. Here the law on which we obtain a count need only **share mass** with such a law. We can restrict both inputs of the Hankel form to a prescribed ideal and allow errors in the analytic moments. We use [(3.5.23)](#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-statements-2) and a scalar cutoff making the entire column nearly real everywhere.

<a id="part-common-mass-forces-many-almost-real-comparison"></a>

#### (i) Comparison

Let $A=A(\mathbb D^2)$, with Euclidean column norms, $m,\delta$ fixed, $\delta\le |F|\le1$ throughout the closed bidisk. Assume $S_z(m,\delta)\le1$. For a probability $\nu$ on the closed bidisk assume

$$
\left|\int FG\,d\nu\right|\le\lambda\int|G|\,d\nu\qquad(G\in A^m).
$$

 Write $M(\nu,\rho)=\|\nu\wedge\rho\|$ for common mass, using the lesser density relative to $\nu+\rho$. For a linear subspace $I\subset A$ and probability $\sigma$ on the closed bidisk let $Y=\overline I^{L^2(\sigma)}$, and define

$$
J_{\sigma,I}=P_Y|_{\overline Y}:\overline Y\to Y,\quad
 \langle u,J_{\sigma,I}\bar v\rangle=\int u v\,d\sigma .
$$

 The bar on $Y$ denotes conjugate functions and the inner product is first argument linear. Use spectral counts at **or above** the stated threshold, allowing infinity. Set

$$
d_I(\rho,\sigma)=
   \sup_{\substack{g\in\operatorname{span}\{uv:u,v\in I\}\\\|g\|_\infty\le1}}
                   \left|\int g\,(d\rho-d\sigma)\right|.
$$

Fix $\gamma>0,\ 0<\tau<1,\ 0<e<1$. There are $c,h,\lambda_0>0$ depending only on these data and $m,\delta$. Put $D=\exp(c\lambda^{-1/\gamma})$. For $0<\lambda\le\lambda_0$ allow **any ideal** $I\subset A$, including $A$, containing a contraction $a$ with

<a id="equation-common-mass-forces-many-almost-real-directions-comparison"></a>

$$
\Re\int a\,d\nu\ge1-h.
\tag{3.5.40}
$$

 No closure assumption on the ideal is needed. For any probabilities $\rho,\sigma$,

<a id="equation-common-mass-forces-many-almost-real-directions-comparison-2"></a>

$$
\boxed{\quad M(\nu,\rho)\le e+d_I(\rho,\sigma)
                   +2D^{-1} n_{J_{\sigma,I}}(1-\tau).\quad}
\tag{3.5.41}
$$

 In particular, $M(\nu,\rho)\ge 2e$ implies $n_{J_{\rho,I}}(1-\tau)\ge eD/2$. This includes the normalized restriction to every Borel set of mass at least $2e$. These restrictions have no assumed relative estimate. For each such restriction one can use a different ideal satisfying [(3.5.40)](#equation-common-mass-forces-many-almost-real-directions-comparison).

For any finite collection of triples $(p_i,\rho_i,\sigma_i)$, $p_i\ge0,\sum p_i=1$, with one common ideal,

<a id="equation-common-mass-forces-many-almost-real-directions-comparison-3"></a>

$$
M\left(\nu,\sum_i p_i\rho_i\right)
     \le e+\sum_i p_i d_I(\rho_i,\sigma_i)
                 +2 D^{-1}\sum_{i:p_i>0} n_{J_{\sigma_i,I}}(1-\tau).
\tag{3.5.42}
$$

 One may omit any terms at the price of their total weight, including for countable mixtures. The rank cost in [(3.5.42)](#equation-common-mass-forces-many-almost-real-directions-comparison-3) is **unweighted**. The same bounds hold with $\sigma_i$ replaced in the counts by the following more flexible test. If the form $(u,v)\mapsto\int uv\,d\sigma_i$ on $I$ agrees up to a bound $(1-\tau)\|u\|_{2,\sigma_i}\|v\|_{2,\sigma_i}$ with a sum of $k_i$ products of linear functionals, then use $k_i$. No estimates on the individual functionals enter.

<a id="part-common-mass-forces-many-almost-real-global-control-of-the-imaginary-part"></a>

#### (ii) Global control of the imaginary part

Fix $0<\eta<1$, to be chosen in terms of $e,\tau$. A scalar cutoff on the closed disk will suffice. For $0<\alpha<1/2,\ 0<s<1$, put

$$
H(v)=\left(1+\frac{1-v}s\right)^{-\alpha}
$$

 with the right-half-plane branch. This is analytic across the closed disk, $H(1)=1,\ |H|\le1,\ |\Im H|\le\pi\alpha/2$.

Apply [(3.5.23)](#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-statements-2) with tolerance $h$, giving a contractive column $B$ with covariance norm at most $D^{-1}$. Set $U=aB$, $v=U^{\mathsf T}U$, $C=H(v)U$. The entries of $C$ belong to $I$. We have

<a id="equation-common-mass-forces-many-almost-real-directions-global-control-of-the-imaginary-part"></a>

$$
\begin{aligned}
    &|C|\le1,\qquad \left\|\int CC^*d\nu\right\|\le D^{-1},\\
    &|\Im C|\le \pi\alpha/2+2^{-\alpha}s^\alpha
                          \quad\text{everywhere}.
 \end{aligned}
\tag{3.5.43}
$$

 Indeed $2|\Im U|^2=|U|^2-\Re v\le |1-v|$. Also $|s+1-v|\ge|1-v|$, hence $|H(v)|\,|\Im U|\le s^\alpha |1-v|^{1/2-\alpha}/\sqrt2$, including at $v=1$. The covariance bound follows by scalar domination of every squared projection.

Choose $\alpha$, then $s$, so the imaginary bound is at most $\eta$. Since $\int|1-a|^2d\nu\le2h$ and $\int|1-B^{\mathsf T}B|^2d\nu\le2h$,

<a id="equation-common-mass-forces-many-almost-real-directions-global-control-of-the-imaginary-part-2"></a>

$$
\|1-v\|_{2,\nu}\le3\sqrt{2h},\qquad
           \int(1-|C|^2)\,d\nu\le e/2
\tag{3.5.44}
$$

 where the second inequality follows by choosing $h$ sufficiently small **after** the cutoff. In fact $|C|^2\ge |v||H(v)|^2$ and the lower bound is continuous and equal to one at $v=1$. Only now fix $D,\lambda_0$ from [Proposition 3.5.3](#proposition-uniformly-bounded-columns-and-nearly-disjoint-witnesses-on-the-same). The same original $B$ works for all choices of $I,a$.

<a id="part-common-mass-forces-many-almost-real-removing-finitely-many-directions"></a>

#### (iii) Removing finitely many directions

For each $i$ take $k_i=n_{J_{\sigma_i,I}}(1-\tau)$, assumed finite for the positive weights. By projecting the domain to the high singular subspace, the form is the sum of a form of rank at most $k_i$ and a remainder bounded as in [Proposition 3.5.5(i)](#part-common-mass-forces-many-almost-real-comparison). We can equally start with any specified such decomposition. Write the finite part as $\sum_{l=1}^{k_i} L_{il}(u)T_{il}(v)$.

In the real coefficient space of $C$, take $P$ to be the orthogonal projection off the real and imaginary parts of all vectors $(L_{il}(C_j))_j$ of interest. Use its complex-linear extension. The codimension is at most $2\sum_i k_i$, and $W=PC$ still satisfies $|\Im W|\le\eta$. By [(3.5.43)](#equation-common-mass-forces-many-almost-real-directions-global-control-of-the-imaginary-part)–[(3.5.44)](#equation-common-mass-forces-many-almost-real-directions-global-control-of-the-imaginary-part-2),

$$
\int(1-|W|^2)d\nu\le e/2+2 D^{-1}\sum_i k_i .
$$

 All the chosen first functionals vanish on every $W_j$. Thus for each $i$

$$
\int|W|^2d\sigma_i-2\eta^2
     \le\Re\int W^{\mathsf T}W\,d\sigma_i
     \le (1-\tau)\int|W|^2d\sigma_i .
$$

 This gives $\int|W|^2d\sigma_i\le 2\eta^2/\tau$. The same display with the first two integrals taken under $\rho_i$ and the last under $\sigma_i$ holds after adding $d_I(\rho_i,\sigma_i)$ on the right, by the admissible analytic test $W^{\mathsf T}W$. Hence

$$
\int|W|^2d\rho_i\le 2\eta^2/\tau+d_I(\rho_i,\sigma_i).
$$

 For $0\le f\le1$, $M(\nu,\rho)\le\int(1-f)d\nu+\int f\,d\rho$. Use $f=|W|^2$, $\eta^2\le e\tau/4$. This proves both estimates, including the omission rule since $f\le1$. The analytic scalar $W^{\mathsf T}W$ also separates the measures up to $2\eta^2$ in real part. This is useful when only their moments are available.

<a id="part-common-mass-forces-many-almost-real-examples-and-limits"></a>

#### (iv) Examples and limits

- With $I=A$, any probability representing a point of the closed bidisk has rank one by multiplicativity, regardless of the support or the representing construction. The same holds if the probability is first transported by an algebra substitution. The bound for a mixture remains small for $\exp(c'\lambda^{-1/\gamma})$ such laws for any $c'<c$, allowing arbitrary errors in their mixed-sign Fourier coefficients.

- With $I=QA$, take $Q$ a product of finite Blaschke products in the two coordinates, either allowed to be one. Under $s=1$, [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) with $P=1$ gives $1-FG=QH,\ \|H\|_\infty\le1+\xi,\ \|G\|_\infty\le C_{\xi,\beta}[1+\log(1+n)]^\beta$ for total degree $n$ and any fixed $\beta>0$. For $s<1$ the uniform inverse makes the small-$\lambda$ range empty. Use $a=QH/(1+\xi)$, first taking $\xi<h/3$, then requiring $\lambda\|G\|_\infty<h/3$. This suffices for [(3.5.40)](#equation-common-mass-forces-many-almost-real-directions-comparison). In particular one may take $n\le\exp(\lambda^{-A_0})$ for **any fixed** $A_0>0$ and sufficiently small $\lambda$, by taking $\beta<1/A_0$. For a law annihilating $Q^2 A$ the count is zero. The comparison also permits a nonzero finite-rank part of this delayed form together with a remainder of norm strictly below one.

- For $\rho=\sigma$ the projection argument only uses the Hilbert norm of the remainder on the diagonal, summed over a column. For instance the same conclusion holds if for every contractive column $W$ in the common kernel of the first functionals the upper bound on $\Re\int W^{\mathsf T}W$ is $(1-\tau)\int |W|^2+\kappa$. The extra term in the bound is then $\kappa/\tau$. In no case has the error been multiplied by the length of $W$.

This gives a necessary condition on **each macroscopic part** of a norming law. It does not produce a decomposition of that law into low-rank comparisons. The normalized restrictions have the spectral conclusion, without a conclusion that they satisfy [(3.5.22)](#equation-uniformly-bounded-columns-and-nearly-disjoint-witnesses-statements). The dependence of $c,\lambda_0$ on all fixed tolerances does not permit a direct choice of shrinking $\tau$ or an increasing number of omitted small pieces without checking their aggregate mass. A further test is whether many small parts of large total mass can be handled by an estimate charging a common family of first functionals only once.

<a id="proposition-single-products-exact-moments-and-bounded-balanced-cuts"></a>

### Proposition 3.5.6. Single products, exact moments and bounded balanced cuts

We impose arbitrary linear equations on **every proper subproduct** of a single product representing one modulo the parent. The number of factors can grow without an extra cost. The construction combines the finite Blaschke product sphere of [§33.1(viii)](size-and-rank-in-finite-tests.md#subsection-the-dimension-of-nearly-singular-tests-making-finitely-many-quantities-vanish) with [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements). A torus action permits independent conditions on many products, including mixed moments. This leads to the double exponential list size of [Proposition 3.5.3](#proposition-uniformly-bounded-columns-and-nearly-disjoint-witnesses-on-the-same) with the bounded scalar polynomials and relative estimates of [Lemma 3.5.4](#lemma-bounded-scalar-cuts-on-the-original-norming-law). In [Proposition 3.5.6(x)](#part-single-products-exact-moments-and-bounded-arbitrary-matrix-rank-with-operator-bounds) we extend [(39.4.11)](localization-and-domination.md#equation-factoring-every-target-through-prescribed-linear-constraints-exact-statements) to matrix targets with dimension-free operator bounds and strong synthesis control.

<a id="part-single-products-exact-moments-and-bounded-a-single-product-with-prescribed-tests"></a>

#### (i) A single product with prescribed tests

Let $A=A(\mathbb D^2)$, fix $m,\delta$, and let $\delta\le |F|\le1$ on the closed bidisk for an algebra parent of length $m$. Use the Euclidean norm. Set $s_0=\max(1,S_z(m,\delta))$, and fix

$$
\epsilon>0,\qquad \gamma>1-\frac2\pi\arcsin(1/s_0).
$$

 In particular any fixed $\gamma>0$ is allowed under $S_z\le1$. Take any $k\ge2$ and $N\ge0$. For each of $N$ tests choose a nonempty proper subset $I$ of $\{1,\ldots,k\}$ and a complex linear functional $\ell$ on scalar analytic polynomials in two variables. Repetitions are allowed. Then there exist scalar polynomials $u_1,\ldots,u_k$ and $G\in A^m$ such that

<a id="equation-single-products-exact-moments-and-bounded-balanced-a-single-product-with-prescribed-tests"></a>

$$
\boxed{\begin{aligned}
    1&=FG+\prod_{i=1}^k u_i,\qquad
      \|G\|_\infty\le C_{\epsilon,\gamma}
                      [1+\log(1+N)]^\gamma,\\
    \|u_i\|_\infty&\le1\ (i<k),\quad
                 \|u_k\|_\infty\le s_0+\epsilon,\qquad
     \ell\left(\prod_{i\in I}u_i\right)=0
                         \quad\text{for every prescribed test}.
 \end{aligned}}
\tag{3.5.45}
$$

 All $u_i$ for $i<k$ can be taken in one prescribed coordinate. Constants can depend on $m,\delta$. There is no dependence on the number of factors outside the total number of tests. The leading norm estimates permit an arbitrarily long product without raising the slack to a growing power. No continuity of the tests is assumed. More generally one may test any monomial in the $u_i$ and their conjugates whose **net exponents** (analytic minus conjugate) are not all equal, with a linear functional on the corresponding polynomials in coordinates and conjugates.

Here is an operator-norm interpretation that preserves coefficients. Take fixed compatible matrices $A_1,\ldots,A_k$ with entries in $A$ and let $P=A_1\cdots A_k$. Set $U_i=u_i A_i$. Then

<a id="equation-single-products-exact-moments-and-bounded-balanced-a-single-product-with-prescribed-tests-2"></a>

$$
P=\sum_{j=1}^m F_j(G_j P)+U_1\cdots U_k.
\tag{3.5.46}
$$

 Any $N$ complex linear tests of proper ordered subproducts of the $U_i$ can be prescribed, since each pulls back to a test of the scalar factor. Fixed matrix insertions between the factors are permitted in the tests. In particular each factor can be required to belong to a separate subspace, paying their summed codimensions. The factors obey the bounds of [(3.5.45)](#equation-single-products-exact-moments-and-bounded-balanced-a-single-product-with-prescribed-tests) times the pointwise operator norms of the corresponding $A_i$, and the Euclidean sum of the operator norms of $G_jP$ is at most the stated cost times $\|P(x)\|_{\rm op}$ pointwise. The coefficients need not be contractions. If the coefficients are polynomials so are the output factors. For polynomial-only tests and an arbitrary contractive matrix target $P$, one may take $A_i=I$ except for the last factor, approximate $P$ by a contractive polynomial matrix for that factor and correct the target error with an individual algebra inverse, as in [Proposition 3.5.6(ix)](#part-single-products-exact-moments-and-bounded-synthesis-control-with-short-lists). This latter version gives absolute norm bounds.

Constraints on the entire product are different. For instance the condition that its integral against $\nu$ vanish would force $1\le D_F(\nu)\|G\|_\infty$, with $D_F$ defined in [Proposition 3.5.6(v)](#part-single-products-exact-moments-and-bounded-bounded-cuts-with-exact-tests-and-large-lists). This would already give a uniform lower bound on the dual test at $N=1$.

For the one-axis constructions, any exponent in [(35.3.18)](singular-counts-and-inverse-moments.md#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results) works with $s_0$ in the norm bounds replaced by $\max(1,M_0)$, where $M_0$ is the coefficient bound in that input. Indeed in [Theorem 8.7.2(ii)](delayed-division-and-powers.md#part-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes) use that power estimate on one axis, available also after any disk automorphism. In [Proposition 3.5.6(iii)](#part-single-products-exact-moments-and-bounded-polynomial-delays-with-continuous-lifts)–[Proposition 3.5.6(viii)](#part-single-products-exact-moments-and-bounded-simultaneous-balance-by-coloring) there take $B_1=\max(1,M_0)$. The fractional partition, small sublevel correction and gluing use just this preceding one-axis estimate. More explicitly for degree at most $D$ and target one, all preceding powers are zero, the parameter $T$ is at most $D^{1/\alpha}$, and the sum of the absolute partition weights is at most $\sec(\pi\alpha)$. Taking $\alpha$ small, then the sublevel constant large, makes the final bound at most $B_1+\epsilon$ by the quotient estimate in [Theorem 8.7.2(v)](delayed-division-and-powers.md#part-analytic-weights-for-arbitrary-blaschke-delays-the-geometric-bound-and-exact-gluing). The logarithmic power exponent is unchanged.

<a id="part-single-products-exact-moments-and-bounded-a-simultaneous-zero-lemma"></a>

#### (ii) A simultaneous zero lemma

We give the topological argument explicitly. Take $r\ge1$ and a list of nonzero characters $\alpha_j\in\mathbb Z^r,\ 1\le j\le N$, so that $t^{\alpha_j}=\prod_i t_i^{\alpha_{ji}}$ for $t\in\mathbb T^r$. Choose nonnegative integers $n_i$ with $\sum_i n_i=N$ such that the coefficient of $\prod X_i^{n_i}$ in

$$
\prod_{j=1}^N\left(\sum_{i=1}^r\alpha_{ji}X_i\right)
$$

 is nonzero. Such a term exists since the product polynomial is nonzero. Let $X=\prod_i S^{2n_i+1}$, with the $i$-th circle multiplying every complex coordinate of the $i$-th sphere. Every collection of continuous functions

<a id="equation-single-products-exact-moments-and-bounded-balanced-a-simultaneous-zero-lemma"></a>

$$
f_j:X\longrightarrow\mathbb C,\qquad
               f_j(tx)=t^{\alpha_j} f_j(x)
\tag{3.5.47}
$$

 has a common zero. The empty list requires nothing.

Suppose otherwise. By compactness we may approximate by smooth functions and average each against its character to retain equivariance and the absence of common zeros. On each sphere let $\theta_i=\Im\sum_\ell\bar z_\ell\,dz_\ell$, pulled back to $X$, and put $\omega_i=d\theta_i$. These forms are invariant. On the infinitesimal generator of circle $a$, $\theta_i$ evaluates to $\mathbf1_{i=a}$ and $\omega_i$ vanishes upon contraction. Call forms vanishing upon every such contraction horizontal. Their exterior products of total degree above $2N$ vanish. Differentiating an invariant horizontal form preserves horizontality, by the formula for the Lie derivative.

Put $\Omega_j=\sum_i\alpha_{ji}\omega_i$. On $\{f_j\ne0\}$ the invariant one-form

$$
b_j=\Im(df_j/f_j)-\sum_i\alpha_{ji}\theta_i
$$

 is horizontal by [(3.5.47)](#equation-single-products-exact-moments-and-bounded-balanced-a-simultaneous-zero-lemma), and $db_j=-\Omega_j$. Take invariant smooth cutoffs $\chi_j$ supported inside these sets and equal to one on open sets which together cover $X$. For example use smooth steps in $|f_j|^2$ since their maximum is bounded below. Replace $\Omega_j$ by $\Omega_j+d(\chi_j b_j)$, extending the product by zero. Each new form vanishes on its designated open set, so the product of the new forms is zero. But the integral

$$
\int_X \theta_1\wedge\cdots\wedge\theta_r
                       \wedge\Omega_1\wedge\cdots\wedge\Omega_N
$$

 is unchanged by successive replacements. In each difference use Stokes. The other two-forms are closed, and differentiating any $\theta_i$ gives horizontal degree $2+1+2(N-1)>2N$ in the resulting term. The original integral is nonzero. Only the chosen exponent vector contributes by dimension, and each $\theta_i\wedge\omega_i^{n_i}$ is a nonvanishing volume form. The latter assertion follows by unitary invariance and evaluation at $(1,0,\ldots,0)$. This contradiction proves the lemma, also when some spheres are circles.

<a id="part-single-products-exact-moments-and-bounded-polynomial-delays-with-continuous-lifts"></a>

#### (iii) Polynomial delays with continuous lifts

For fixed integers $n_i$ and powers $a_i\ge1$, choose for each $i$ an axis $x_i=z$ or $w$. Write

$$
D=\sum_i a_i n_i,\qquad
                  \Lambda_D=[1+\log(1+D)]^\gamma .
$$

 We construct continuous families $Q_i$ of contractive disk polynomials on the respective spheres, and $H,G$ on their product, with

<a id="equation-single-products-exact-moments-and-bounded-balanced-polynomial-delays-with-continuous-lifts"></a>

$$
1=FG+QH,\quad Q=\prod_i Q_i(x_i)^{a_i},\quad
   \|G\|_\infty\le C_{\epsilon,\gamma}\Lambda_D,\quad
   \|H\|_\infty\le s_0+\epsilon .
\tag{3.5.48}
$$

 Here all the axes must coincide unless $S_z\le1$, in which case both may occur. The column $G$ is algebra-valued and $H$ is polynomial-valued of a common finite degree, which may depend on the entire instance. Under $t\in\mathbb T^r$, $Q_i$ is multiplied by $t_i$, $H$ by $t^{-a}$, and $G$ is invariant. Continuity refers to the uniform norm.

Use the sphere of scalar polynomials $p_i$ of degree at most $n_i$ with Euclidean coefficient norm one. Following [§33.1(viii)](size-and-rank-in-finite-tests.md#subsection-the-dimension-of-nearly-singular-tests-making-finitely-many-quantities-vanish) write $p_i=B_{p_i}O_{p_i}$ with $B_{p_i}$ finite Blaschke, $O_{p_i}$ polynomial, zero-free in the disk and positive at zero. Reflect the interior zeros to do this. The outer factor depends continuously on the coefficients. Indeed $|O_p|=|p|$ on the circle bounds the coefficients and determines every subsequential limit by Hurwitz and uniqueness. Boundary zeros of two possible limits cancel with identical orders by the modulus identity, and the ratio and its reciprocal then have modulus at most one by the maximum principle. Hence when $p'\to p$, $B_{p'}\to B_p$ uniformly on compact subsets of the **closed** disk off the finitely many boundary zeros of $O_p$. Also $B_{tp}=tB_p$.

For an integer $J\ge2$ dilate $B_p$ by $\rho_J=1-1/J$, truncate at degree $J^2$, and divide by $1+\rho_J^{J^2+1}/(1-\rho_J)$. Use these polynomials for $Q_i$. They are continuous in the sphere parameter, transform with the same character, and are contractive by the coefficient bound one. Along any sequence $J\to\infty,\ p'\to p$ they converge to $B_p$ uniformly on compact subsets off the indicated finite set. This avoids using uniform continuity of the undilated Blaschke family at degenerating boundary zeros.

We first verify existence of lifts in [(3.5.48)](#equation-single-products-exact-moments-and-bounded-balanced-polynomial-delays-with-continuous-lifts) at every parameter for all sufficiently large $J$, allowing slack for the continuous selection below. If $S_z<1$ use a uniform algebra inverse. Otherwise argue by subsequences at fixed $F,r,n_i,a_i$. For any convergent sequence of parameters and $J\to\infty$, let $Q_0$ be the product of the limiting Blaschke powers. Its total degree is at most $D$. By [(8.7.24)](delayed-division-and-powers.md#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) at target one,

$$
1=FG_0+Q_0 H_0,\quad
      \|G_0\|_\infty\le C_{\epsilon,\gamma}\Lambda_D,\qquad
      \|H_0\|_\infty\le s_0+\epsilon/4 .
$$

 For a constant $Q_0$ use its reciprocal. For two axes with $S_z=1$ one may simply multiply the one-axis identities at smaller slack. No coefficient in this bound depends on the number of distinct boundary zeros lost in the limit.

Let $E_J=(Q_0-Q)H_0$. Its sup norm is at most $2(s_0+\epsilon/4)$ and it tends uniformly to zero on the torus outside any fixed neighborhoods of finitely many vertical and horizontal circles. We explain the correction since it is needed for discontinuous polynomial tests. For a finite exceptional list of $z$-values $\xi$ and an arbitrary $\tau>0$, use disk-algebra inverses $U_\xi(w)$ of $F(\xi,w)$ with bound $C_{m,\delta}$. This follows from the one-variable disk theorem and radial approximation as in [Lemma 3.5.4(ii)](#part-bounded-scalar-cuts-on-the-original-reaching-the-last-bin-on-a-measure-without-a-degree). In disjoint arcs about these values the pairing errors are at most $\tau$ by continuity. With analytic peaks $b_\xi(z)=((1+\bar\xi z)/2)^l$, take $l$ so large that the sum of the absolute tails outside their respective arcs is less than $\tau$ at every point. Then $Z=\sum b_\xi U_\xi$ has norm at most $2C_{m,\delta}$ for $0<\tau<1$. On smaller neighborhoods of each exceptional value, $|1-FZ|\le C_{m,\delta}'\tau$, using $b_\xi(\xi)=1$. Construct $W$ likewise for the $w$-axis, with zero column for an empty list. The column $T=Z+(1-FZ)W$ is uniformly bounded independently of both counts and has $|1-FT|\le C_{m,\delta}''\tau$ near the union. Thus

$$
E_J=F\{T E_J+V(1-FT)E_J\}
$$

 for a fixed individual algebra inverse $V$ of $F$. Choose $\tau$ sufficiently small for that inverse, then $J$ large along the subsequence. The second column in braces has norm at most one by the torus bound. Add both terms to $G_0$ and retain $H_0$. This proves the asserted uniform budget along every such subsequence, hence for all parameters for all sufficiently large $J$ by compactness. The aperture of the arcs and the final degrees are unrestricted.

Fix such a $J$. At each parameter replace its $H_0$ by a sufficiently close polynomial and solve with the same polynomial on a neighborhood by adding $V(Q_{\rm center} H_0-Q H_{\rm poly})$ to the column for the center. The added cost can be made below one and the polynomial norm at most $s_0+\epsilon$. Combine finitely many choices by a continuous partition of unity in the parameters. This preserves the identity and the bounds. Finally average $G(tx)$ and $t^a H(tx)$ in the parameter torus, where $x$ now denotes the parameter tuple. The identity for $tx$ ensures the averaged pair still solves [(3.5.48)](#equation-single-products-exact-moments-and-bounded-balanced-polynomial-delays-with-continuous-lifts) at $x$. This gives the desired transformation laws, with no further degree cost.

<a id="part-single-products-exact-moments-and-bounded-enforcing-the-conditions"></a>

#### (iv) Enforcing the conditions

In [(3.5.45)](#equation-single-products-exact-moments-and-bounded-balanced-a-single-product-with-prescribed-tests) set $r=k-1,\ a_i=1,\ u_i=Q_i$ for $i<k,\ u_k=H$. A monomial with net powers $c_i$ has character $(c_i-c_k)_{i<k}$, nonzero in every permitted case. Choose the sphere dimensions by [Proposition 3.5.6(ii)](#part-single-products-exact-moments-and-bounded-a-simultaneous-zero-lemma) for these characters, then make the families of [Proposition 3.5.6(iii)](#part-single-products-exact-moments-and-bounded-polynomial-delays-with-continuous-lifts) with $D=N$. The tests are continuous on the parameter space because all polynomial degrees here are bounded on that space. Apply [(3.5.47)](#equation-single-products-exact-moments-and-bounded-balanced-a-simultaneous-zero-lemma). This proves [(3.5.45)](#equation-single-products-exact-moments-and-bounded-balanced-a-single-product-with-prescribed-tests) and the more general version for net powers. It also proves [(3.5.46)](#equation-single-products-exact-moments-and-bounded-balanced-a-single-product-with-prescribed-tests-2) by multiplication.

We will also use the following consequence. With general powers $a_i$, one may prescribe $N$ continuous scalar zero tests with nonzero characters on $Q_1,\ldots,Q_r,H$, including nonanalytic tests, as long as the characters are fixed before selecting the sphere dimensions. The budget uses $D\le N\max_i a_i$. In particular invariant factors such as a polynomial in $QH$ do not change the character of any test. These claims require no estimate on the degrees of the testing polynomials.

<a id="part-single-products-exact-moments-and-bounded-bounded-cuts-with-exact-tests-and-large-lists"></a>

#### (v) Bounded cuts with exact tests and large lists

Assume $S_z\le1$ and write

$$
D_F(\nu)=\sup_{\|Y\|_\infty\le1}
                    \left|\int FY\,d\nu\right|,\qquad Y\in A^m.
$$

 Fix $\gamma>0,\ q\ge2,\ 0<\epsilon<1/4$. For some $c>0$ depending only on the fixed data, and all sufficiently small $\lambda>0$, set

$$
B=\exp(c\lambda^{-1/\gamma}).
$$

 Take up to $B$ probabilities $\nu^a$ on the **closed bidisk**, all with $D_F(\nu^a)\le\lambda$ for the same parent. For each probability prescribe up to $\exp(B)$ Borel, Hilbert-valued functions $f$ of second norm at most one, in arbitrary finite dimensions. Separately prescribe up to $B$ arbitrary complex linear functionals $\ell$ on the analytic polynomials. Then there are scalar analytic polynomials $W_1,\ldots,W_q$ and a Borel partition $E_1,\ldots,E_q$ such that

<a id="equation-single-products-exact-moments-and-bounded-balanced-bounded-cuts-with-exact-tests-and"></a>

$$
\boxed{\begin{gathered}
    \sum_j W_j=1,\qquad \Re W_j>0,\qquad
            |\Im W_j|\le\epsilon\Re W_j
                           \quad\text{on the closed bidisk},\\
    \int W_j\,d\nu^a=1/q,\qquad \ell(W_j-1/q)=0,\\
    \sum_j\|W_j-1_{E_j}\|_{2,\nu^a}\le\epsilon,\qquad
    \left\|q\int_{E_j} f\,d\nu^a-\int f\,d\nu^a\right\|
                     \le\epsilon .
 \end{gathered}}
\tag{3.5.49}
$$

 Include $f=1$ for every law. All conclusions hold simultaneously. The partition may depend on just the first coordinate or just the second. Alternatively one can use both axes. The intermediate construction then gives two separate coordinate labels whose **joint** finite law is close in total variation to the product of the two discrete uniform laws, on each probability.

Under a relative hypothesis as in [(3.5.28)](#equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights-2) on any of these probabilities, all of [(3.5.29)](#equation-bounded-scalar-cuts-on-the-original-norming-partitions-with-bounded-analytic-weights-3) and [Proposition 3.5.6(iv)](#part-single-products-exact-moments-and-bounded-enforcing-the-conditions) apply on it, with its own relative first-norm constant. In particular the measures $q\Re W_j\,d\nu^a$ are positive probabilities averaging exactly to $\nu^a$. The alternative polynomials $W_j/\|W_j\|_{2,\nu^a}$ have sup norm at most $(1+\epsilon)\sqrt q$. For these consequences use [(3.5.49)](#equation-single-products-exact-moments-and-bounded-balanced-bounded-cuts-with-exact-tests-and) first at smaller error depending only on $q,\epsilon$, since [Lemma 3.5.4(iv)](#part-bounded-scalar-cuts-on-the-original-relative-first-norms-and-the-inverse-cost) uses each test separately with uniform bounds. No relative conclusion is inferred from $D_F$ alone.

There is an exact finite-dimensional consequence. Suppose a law $\nu$ in the list satisfies $|\int FY\,d\nu|\le\lambda_0\int |Y|\,d\nu$ on all algebra columns. Before the construction choose a subspace $\mathcal V\subset A^m$ of dimension at most $B$. For every color we can retain the **same constant $\lambda_0$** on $\mathcal V$ for $d\sigma_j=q\Re W_j\,d\nu$, using one of the available exact tests per dimension. Indeed Hahn–Banach in the first norm gives a measurable row $E$ of essential sup norm at most $\lambda_0$ with $\int(F-E)Y\,d\nu=0$ on all algebra columns. Use the tests $P\mapsto\int P\,\overline{(F-E)Y}\,d\nu$ on a basis of $\mathcal V$. Their values at one vanish. By [(3.5.49)](#equation-single-products-exact-moments-and-bounded-balanced-bounded-cuts-with-exact-tests-and), $\int\bar W_j(F-E)Y\,d\nu=0$ on $\mathcal V$. The same equality with $W_j$ holds by the original annihilation, so $\int FY\,d\sigma_j=\int EY\,d\sigma_j$ on that space. Neither a norm bound on the basis nor any regularity of $E$ is required. Several laws and subspaces may share the total exact test budget.

<a id="part-single-products-exact-moments-and-bounded-a-common-collection-of-fine-cells"></a>

#### (vi) A common collection of fine cells

Use $p=1$ or $2$ axes. Let $b=q\lceil B^2\rceil$, $M=b^4$. On $\mathbb T^p$ use the $b^p$ half-open cells $C$ obtained by dividing each circle into $b$ equal arcs. In [Proposition 3.5.6(iii)](#part-single-products-exact-moments-and-bounded-polynomial-delays-with-continuous-lifts) take $r=p,\ a_i=M$ on the selected distinct axes, at small slack $\xi>0$. Write

$$
V=H/(1+\xi),\qquad T=V\prod_i Q_i^M=(1-FG)/(1+\xi).
$$

 Thus $|V|,|Q_i|,|T|\le1$. Choose a fixed polynomial $\beta$ with $\beta(0)=0,\ \beta(1)=1$ and distance at most $\eta$ from $[0,1]$ on the closed disk, for arbitrarily small fixed $\eta>0$. See [Lemma 3.5.4(ii)](#part-bounded-scalar-cuts-on-the-original-reaching-the-last-bin-on-a-measure-without-a-degree) for the approximation of $1-(1-t)^\theta$. Put $\beta_1(t)=\beta(t)/t$, a polynomial of disk norm at most $1+\eta$ by the maximum principle.

For all nonzero integer vectors $d$ with $|d_i|\le M$ impose the equations

<a id="equation-single-products-exact-moments-and-bounded-balanced-a-common-collection-of-fine-cells"></a>

$$
\begin{aligned}
    &\int \prod_i Q_i^{d_i^+}\bar Q_i^{d_i^-}\,d\nu^a=0,\\
    &L\left(\beta_1(T)V\prod_i Q_i^{M+d_i}\right)=0
           \quad\text{for }L=\ell\text{ or }L(g)=\int g\,d\nu^a .
 \end{aligned}
\tag{3.5.50}
$$

 Here $d_i^\pm=\max(\pm d_i,0)$. Each test transforms with the **same nonzero character $d$** in both lines, since $T$ is invariant and $V$ has character $(-M,\ldots,-M)$. Apply [Proposition 3.5.6(ii)](#part-single-products-exact-moments-and-bounded-a-simultaneous-zero-lemma)–[Proposition 3.5.6(iv)](#part-single-products-exact-moments-and-bounded-enforcing-the-conditions) to the entire list, size $N\le3B(2M+1)^p$, so $D=MN$. Both $N,D$ are at most fixed powers of $B$ for $B$ large. Consequently

<a id="equation-single-products-exact-moments-and-bounded-balanced-a-common-collection-of-fine-cells-2"></a>

$$
\int(1-\Re T)\,d\nu^a
          \le \xi+C_{\xi,\gamma}\lambda[1+\log(1+D)]^\gamma
          \le \xi+C'_{\xi,\gamma}c^\gamma
\tag{3.5.51}
$$

 eventually. At fixed $\eta,\beta$, the right side can be made arbitrarily small, first choosing $\xi$, then $c$, then taking $\lambda$ small. In particular $T$ is close to 1 in second norm, since $|1-T|^2\le2(1-\Re T)$.

Use $\theta_i=Q_i/|Q_i|$ as the physical circle labels with value one at zero, and write $D_C=\{\theta\in C\}$. Let $A_0$ be the good set where $1-|Q_i|\le1/M$ for every $i$. On its complement $|T|\le e^{-1}$, so its omitted mass is arbitrarily small by [(3.5.51)](#equation-single-products-exact-moments-and-bounded-balanced-a-common-collection-of-fine-cells-2). There is a constant $C_p$ independent of all choices such that

<a id="equation-single-products-exact-moments-and-bounded-balanced-a-common-collection-of-fine-cells-3"></a>

$$
\nu^a(A_0\cap D_C)\le C_p b^{-p},\qquad
      \nu^a(A_0\cap\{\theta\text{ within }b^{-2}
                   \text{ of any grid boundary}\})\le C_p/b .
\tag{3.5.52}
$$

 To see this, given a physical point sample independent phases with Poisson laws centered at the $Q_i$, taking point masses on the circle. Add independent angular increments with the Fejér kernel of degree $M$ on each axis. The resulting phase vector has **exactly** product Haar law under each $\nu^a$, by the first line of [(3.5.50)](#equation-single-products-exact-moments-and-bounded-balanced-a-common-collection-of-fine-cells) and the finite Fourier support. Conditional on the good set pointwise, the probability of final angular distance above $b^{-2}$ from $\theta$ in any axis is $O_p(b^2/M)$. Indeed the Poisson density at angle $t\ne0,\ |t|\le\pi$ from its center direction is at most $C(1-|Q_i|)/t^2$ there, and the Fejér density is at most $C/(Mt^2)$. Integrate outside half the threshold. On the good set, membership in any cell thus puts the final phase in its $b^{-2}$ enlargement with conditional probability at least $1/2$ eventually. The same applies to the boundary strips with doubled width. Their Haar measures give [(3.5.52)](#equation-single-products-exact-moments-and-bounded-balanced-a-common-collection-of-fine-cells-3). The probability that the final cell differs from the physical one is at most the bad mass plus $O_p(1/b)$, proving the joint total variation assertion with arbitrarily small tolerance.

<a id="part-single-products-exact-moments-and-bounded-analytic-weights-for-all-the-cells-at-once"></a>

#### (vii) Analytic weights for all the cells at once

Write $f_C$ for the convolution of $1_C$ with the product Fejér kernel of degree $M$, and put

<a id="equation-single-products-exact-moments-and-bounded-balanced-analytic-weights-for-all-the-cells"></a>

$$
P_C(y)=\sum_{|d_i|\le M}\widehat f_C(d)
                         \prod_i y_i^{M+d_i},\qquad
      Z_C=\frac{1-\beta(T)}{b^p}+\beta_1(T)V P_C(Q).
\tag{3.5.53}
$$

 These are polynomials with $\sum_C Z_C=1$, since $\sum_C f_C=1$. Every prescribed functional, including integration on every law, annihilates $Z_C-b^{-p}$ by [(3.5.50)](#equation-single-products-exact-moments-and-bounded-balanced-a-common-collection-of-fine-cells), since the constant coefficient of $f_C$ is $b^{-p}$.

At every point of the closed bidisk the list $Z=(Z_C)$ lies within $2\eta$ in first norm of a probability vector. Indeed view $Q_i,V$ as independent complex disk variables. On their distinguished torus

$$
Z_C=(1-\beta(T))b^{-p}+\beta(T) f_C(Q).
$$

 Replace $\beta(T)$ by the nearest point of the real segment. This gives the claim there, and Poisson averaging gives it everywhere by convexity. In particular $\sum |Z_C|\le1+2\eta$.

There is also **summed** second-mean control. For any desired $e>0$, the choices above may ensure

<a id="equation-single-products-exact-moments-and-bounded-balanced-analytic-weights-for-all-the-cells-2"></a>

$$
\left\|\sum_C |Z_C-1_{D_C}|\right\|_{2,\nu^a}\le e
                                \quad\text{for every }a.
\tag{3.5.54}
$$

 Here are details to keep the growing number of cells out of the error. Every scalarization $\sum_C t_C P_C,\ |t_C|\le1$, has polydisk norm at most one by its torus values. Its derivative in each coordinate has norm at most $C M$, by the one-variable Cauchy estimate at radius $1/M$ and polynomial growth at most $(1+1/M)^{2M}$ on that larger disk. The growth bound follows by applying the maximum principle to the reversed polynomial. Taking the supremum over the $t_C$ gives

$$
\sum_C |P_C(Q)-P_C(\theta)|
          \le C_p\min(1,M\max_i(1-|Q_i|))
          \le C'_p(1-|T|).
$$

 The last inequality uses $|T|\le\min_i |Q_i|^M$. The same estimate holds for the monomial $\prod_i y_i^M$. Since $P_C(\theta)=(\prod_i\theta_i^M) f_C(\theta)$, equation [(3.5.53)](#equation-single-products-exact-moments-and-bounded-balanced-analytic-weights-for-all-the-cells) gives

$$
\sum_C |Z_C-f_C(\theta)|
           \le 2|1-\beta(T)|+C_p(1+\eta)(1-|T|).
$$

 This is arbitrarily small in second mean by [(3.5.51)](#equation-single-products-exact-moments-and-bounded-balanced-a-common-collection-of-fine-cells-2) and continuity at one. Off the bad set and boundary strips in [(3.5.52)](#equation-single-products-exact-moments-and-bounded-balanced-a-common-collection-of-fine-cells-3), the summed distance between $f_C(\theta)$ and the cell indicators is at most $C_p b^2/M$ by the Fejér tail estimate. Everywhere it is at most two. This proves [(3.5.54)](#equation-single-products-exact-moments-and-bounded-balanced-analytic-weights-for-all-the-cells-2). The cell construction has exact prescribed moments and small aggregate error before any coloring.

<a id="part-single-products-exact-moments-and-bounded-simultaneous-balance-by-coloring"></a>

#### (viii) Simultaneous balance by coloring

Group the $b^p$ cells in arbitrary disjoint blocks of $q$. Independently in each block assign the colors $1,\ldots,q$ by a uniform random permutation. Thus each color has exactly the same number of cells. Let $E_j$ be the union of cells of color $j$ on the physical law. For one test $f$, one law $\nu$ and one color put $v_C=\int_{D_C\cap A_0}f\,d\nu$. Then

$$
\sum_C\|v_C\|^2\le C_p b^{-p},\qquad
     X=q\sum_{C\text{ of color }j}v_C-\sum_C v_C,\qquad
     \mathbb E X=0,\quad \mathbb E\|X\|^2\le q C_p b^{-p}.
$$

 The first bound follows by Cauchy–Schwarz and [(3.5.52)](#equation-single-products-exact-moments-and-bounded-balanced-a-common-collection-of-fine-cells-3). The last follows by independence and the second moment in each block before centering. Changing the permutation in block $I$ changes $\|X\|$ by at most $c_I=2q(\sum_{C\in I}\|v_C\|^2)^{1/2}$. For fixed $u>0$,

$$
\Pr\{\|X\|-\mathbb E\|X\|>u\}
          \le \exp\left(-2u^2/\sum_I c_I^2\right).
$$

 Indeed successive conditional expectations have increments of conditional mean zero in intervals of length at most $c_I$. Their conditional log moment generating functions at $t$ are at most $t^2 c_I^2/8$, since the second derivative is a tilted variance at most $c_I^2/4$. Iterate and optimize exponential Markov. Zero total bound means a constant variable. Hence a failure above any fixed tolerance costs at most $\exp(-c_{u,q,p} b^p)$ eventually, using the second moment to control the mean. The bad set contributes at most $(q+1)\nu(A_0^c)^{1/2}$ to the physical balance error, deterministically. Choose it small by [(3.5.51)](#equation-single-products-exact-moments-and-bounded-balanced-a-common-collection-of-fine-cells-2). A union bound over $qB(\exp(B)+1)$ tests and colors leaves a successful coloring for large $B$.

Sum the $Z_C$ by color to get $Z_j'$. These polynomials sum to one, and every designated functional annihilates $Z_j'-1/q$ by the exact color counts. The first-norm discrepancy from a probability vector is at most $2\eta$ everywhere. Set

$$
W_j=(1-\alpha) Z_j'+\alpha/q .
$$

 Then $\Re W_j\ge\alpha/q-2\eta,\ |\Im W_j|\le2\eta$. First choose $\alpha$ sufficiently small for the prescribed errors, then $\eta$ sufficiently small for the sector and positivity, then the cutoff $\beta$. Use [(3.5.51)](#equation-single-products-exact-moments-and-bounded-balanced-a-common-collection-of-fine-cells-2) at the needed slack for the good set and [(3.5.54)](#equation-single-products-exact-moments-and-bounded-balanced-analytic-weights-for-all-the-cells-2), choosing $\xi,c$ and then the threshold on $\lambda$ in that order. The summed second-norm error for the fixed $q$ colors is at most $q e+q\alpha$ by [(3.5.54)](#equation-single-products-exact-moments-and-bounded-balanced-analytic-weights-for-all-the-cells-2) and comparison with the indicators. This proves [(3.5.49)](#equation-single-products-exact-moments-and-bounded-balanced-bounded-cuts-with-exact-tests-and).

<a id="part-single-products-exact-moments-and-bounded-synthesis-control-with-short-lists"></a>

#### (ix) Synthesis control with short lists

We return to the general hypotheses of [Proposition 3.5.6(i)](#part-single-products-exact-moments-and-bounded-a-single-product-with-prescribed-tests), including the one-axis variant. The following gives another proof of [(39.4.11)](localization-and-domination.md#equation-factoring-every-target-through-prescribed-linear-constraints-exact-statements)–[(39.4.12)](localization-and-domination.md#equation-factoring-every-target-through-prescribed-linear-constraints-exact-statements-2). It also gives **length $O(h)$** for a squared synthesis bound $1/h$, independently of the number $n$ of linear conditions per side and the target dimension. The cost is

<a id="equation-single-products-exact-moments-and-bounded-balanced-synthesis-control-with-short-lists"></a>

$$
C_{\epsilon,\gamma}
                     [1+\log(1+n+h)]^\gamma
\tag{3.5.55}
$$

 for positive integers $n,h$. The squared pointwise bounds on both lists are $L=s_0+\epsilon$. One may prescribe different probabilities $\pi_1,\pi_2$ on the closed bidisk for the two synthesis bounds.

Specifically let $p\in A^d,\ \|p\|_\infty\le1$, and require $u_j\in Y\subset A,\ v_j\in Z\subset A^d$, each subspace of codimension at most $n$. First assume $p$ polynomial. Take one variable delay $Q$ and $a_1=M=\lceil L h\rceil$ in [Proposition 3.5.6(iii)](#part-single-products-exact-moments-and-bounded-polynomial-delays-with-continuous-lifts) so $1=FG+Q^M H,\ \|H\|_\infty\le L$. For $1\le j\le M$ set

<a id="equation-single-products-exact-moments-and-bounded-balanced-synthesis-control-with-short-lists-2"></a>

$$
u_j=\sqrt{L/M}\,Q^j,\qquad
          v_j=\frac{H Q^{M-j}p}{\sqrt{LM}} .
\tag{3.5.56}
$$

 Impose membership in the indicated subspaces on every such term, and $\int Q^j d\pi_i=0$ for both laws throughout this range. The test characters are $j,-j,j$, respectively. The number of tests is at most $2M(n+1)$, giving [(3.5.55)](#equation-single-products-exact-moments-and-bounded-balanced-synthesis-control-with-short-lists) since $D\le 2M^2(n+1)$. The product sum is $Q^M H p$. Thus the correction array consists of $G_i p$, bounded in flattened norm by the same cost. The squared pointwise bounds follow by summation.

For either probability $\pi$, the map

$$
(c_j)_{j=0}^M\longmapsto\sum_{j=0}^M c_j Q^j
                             \quad\text{into }L^2(\pi)
$$

 is contractive. Indeed average the Poisson measures centered at $Q$ under $\pi$. Their mixture has the first $M$ moments zero, so the corresponding monomials on the circle are orthonormal there. Take the conditional mean to recover the display. Multiplication by $Hp$ has norm at most $L$, so both squared synthesis bounds in [(3.5.56)](#equation-single-products-exact-moments-and-bounded-balanced-synthesis-control-with-short-lists-2) are at most $L/M\le1/h$, even on both laws. If $d=1,\ Y=Z$, use instead the identical lists consisting of $(u_j+v_j)/2$ and $i(u_j-v_j)/2$ for all $j$. Their square sum is the product sum. The pointwise squared norm is the average of the original two, and the synthesis bound follows from the scaled unitary change on the concatenated list. This gives at most $2M$ terms.

For a general $p$ approximate uniformly by a contractive polynomial column, by approximation and scalar rescaling. Correct the target difference by multiplying it by a fixed individual algebra inverse of $F$, choosing the approximation so this costs at most one. This leaves the factors polynomial and is legitimate even when the constraints are defined only on polynomials. The same correction works with a matrix target in operator norm.

For example the scalar square representation of one can now have $O(n)$ entries at the cost in [Proposition 39.4.2](localization-and-domination.md#proposition-factoring-every-target-through-prescribed-linear-constraints-modulo-the-parent) with synthesis bound $1/n$. If $\pi$ is such that the budget times $D_F(\pi)$ is at most $1/2$, at least $n/2$ entries are necessary for this particular conclusion. Indeed $1=FG+\sum_j u_j^2$ gives $\sum_j\int |u_j|^2d\pi\ge1/2$, and each summand is at most $1/n$. There is no claim of an unconditional supply of laws meeting this smallness requirement at every $n$.

The short-list construction also combines with arbitrarily many middle factors. In [(3.5.56)](#equation-single-products-exact-moments-and-bounded-balanced-synthesis-control-with-short-lists-2) replace $Q$ by $Q_1$, and in [(3.5.48)](#equation-single-products-exact-moments-and-bounded-balanced-polynomial-delays-with-continuous-lifts) take $a_1=M,\ a_i=1$ for $2\le i<k$, all on one coordinate. Insert the common contractive factors $Q_2,\ldots,Q_{k-1}$ between $u_j$ and $v_j$ in each summand. The sum of these $k$-fold products is exactly $(1-FG)p$. For each fixed $j$, a proper nonempty subproduct has nonzero character. Indeed the first and last factors have characters $j e_1$ and $-j e_1-\sum_{i=2}^{k-1}e_i$ while each middle factor has character $e_i$. Therefore up to $n$ tests of arbitrary such subproducts **per summand** can be imposed, alongside the endpoint constraints already imposed. Fixed compatible matrix coefficients in the products being tested are allowed by pullback. At most $M(3n+2)$ conditions and $D\le M^2(3n+2)$ suffice. There is no dependence on $k$ in [(3.5.55)](#equation-single-products-exact-moments-and-bounded-balanced-synthesis-control-with-short-lists) or the endpoint synthesis bounds. For middle factors acting separately on the summands, the associated diagonal operator is contractive.

<a id="part-single-products-exact-moments-and-bounded-arbitrary-matrix-rank-with-operator-bounds"></a>

#### (x) Arbitrary matrix rank with operator bounds

For $P\in A^{d\times e}$ of pointwise operator norm at most one and $Y\subset A^d,\ Z\subset A^e$ of codimensions at most $n$, there is a factorization

<a id="equation-single-products-exact-moments-and-bounded-balanced-arbitrary-matrix-rank-with-operator-bounds"></a>

$$
\begin{aligned}
     P&=\sum_{i=1}^m F_i G_i+U V^{\mathsf T},\qquad
     \sup_x\left(\sum_i\|G_i(x)\|_{\rm op}^2\right)^{1/2}
                    \le C_{\epsilon,\gamma}[1+\log(1+n+h)]^\gamma,\\
     \|U\|_{\infty,{\rm op}},\ \|V\|_{\infty,{\rm op}}
          &\le L,\qquad
       \int U^*U\,d\pi_1\le h^{-1}I,\qquad
       \int V^*V\,d\pi_2\le h^{-1}I .
 \end{aligned}
\tag{3.5.57}
$$

 Here $L=s_0+\epsilon$, $G_i$ are algebra matrices, and the columns of $U,V$ are polynomials belonging to $Y,Z$, respectively. The synthesis norm uses the full Euclidean output at each point, with no normalized trace. The common column count is at most $C_L h\min(d,e)$. If $P=P^{\mathsf T},\ Y=Z$, one can take $U=V$. The bound $L$ here is on the norms, hence $L^2$ on their squares. In particular the squared bounds can be made arbitrarily close to one under $S_z\le1$. No added dimension occurs in the budget.

For the proof write $P=A C^{\mathsf T}$ with $A,C$ contractive polynomial matrices having $r$ columns, first for polynomial targets. Use $A=P,\ C=I$ or the transposed choice for $r=\min(d,e)$. In the symmetric case take

$$
A=C=\left[(I+P)/2,\ i(I-P)/2\right].
$$

 Then $AA^{\mathsf T}=P$ and $AA^*=(I+PP^*)/2\le I$. We give the construction for general such $A,C$.

If $r\le n$, use a single scalar square representation $1=Fg+b^{\mathsf T}b$ of [Proposition 3.5.6(ix)](#part-single-products-exact-moments-and-bounded-synthesis-control-with-short-lists) with synthesis bound squared $1/h$ on both laws. For each entry $b_j$ impose all the constraints on every column of $b_j A,b_j C$, costing at most $2nr\le2n^2$ tests per entry. Then $U=[b_j A]_j,\ V=[b_j C]_j$ and $G_i=g_i P$ suffice. Their operator norms are bounded by $\sqrt L$ for the two factors, and the synthesis estimate follows by applying the scalar one to each input component, then multiplying by $A,C$. The length is at most $C_L h r$. We now suppose $r>n$.

Take a scalar square representation at target one from [Proposition 3.5.6(ix)](#part-single-products-exact-moments-and-bounded-synthesis-control-with-short-lists), with no subspace conditions, on both laws, and squared synthesis bound $1/h'$ where $h'=\lceil (1+L)h\rceil$. Write it as

$$
1=F g_0+b^{\mathsf T}b,\qquad
                        |b|^2\le L .
$$

 Put $A_0=[b_j A]_j,\ C_0=[b_j C]_j$, concatenating blocks horizontally. Then $A_0 C_0^{\mathsf T}=(b^{\mathsf T}b)P$, and the squared synthesis bounds of $A_0,C_0$ are at most $1/h'$ by applying the bound of $b$ separately to each of the $r$ input components and then multiplying by the contractions. Also $A_0 A_0^*\le L AA^*$ and likewise for $C_0$.

On the common real coefficient space of the columns impose $A_0 v\in Y,\ C_0 v\in Z$. These conditions cost at most $4n$ real dimensions. Choose real isometric matrices $J,K$ onto the resulting subspace and its orthogonal complement, respectively, so

$$
JJ^{\mathsf T}+KK^{\mathsf T}=I,\qquad
                         r_0=\operatorname{rank} K\le4n.
$$

 Keep the paired blocks $A_0J,C_0J$. For the remaining $r_0$ columns $A_1=A_0K,\ C_1=C_0K$, make a second scalar square representation

$$
1=Fg_1+b'^{\mathsf T}b'
$$

 with the same bounds on both laws. Require each entry of $b'$ to belong to the scalar subspace of polynomials $u$ for which all columns of $u A_1$ belong to $Y$ and all columns of $u C_1$ belong to $Z$. This costs at most $2n r_0\le8n^2$ complex conditions, which still gives the order [(3.5.55)](#equation-single-products-exact-moments-and-bounded-balanced-synthesis-control-with-short-lists). When $r_0=0$ omit this step. Set

$$
U=[A_0J,\ (b'_j A_1)_j],\qquad
        V=[C_0J,\ (b'_j C_1)_j].
$$

 Real coefficients ensure that the transpose gives the desired splitting. Direct multiplication gives

$$
U V^{\mathsf T}=(1-Fg_0)P-(Fg_1) A_1 C_1^{\mathsf T}.
$$

 Hence $G_i=(g_0)_iP+(g_1)_i A_1 C_1^{\mathsf T}$, and $\|A_1 C_1^{\mathsf T}\|_{\rm op}\le L$ gives the required cost. Pointwise

$$
UU^*\le L A_0 A_0^*\le L^2 AA^*,\qquad
        VV^*\le L^2 CC^* .
$$

 The new second block of $U$ has squared synthesis norm at most $L/h'$, since $\|A_1\|_{\infty,{\rm op}}\le\sqrt L$ and $b'$ has the scalar synthesis bound on each component. The kept block has squared norm at most $1/h'$. Cauchy–Schwarz across the two blocks gives $(1+L)/h'\le1/h$, and the same proof works for $V$. The length bound follows from [Proposition 3.5.6(ix)](#part-single-products-exact-moments-and-bounded-synthesis-control-with-short-lists) and $r_0\le4n<4r$. For arbitrary targets apply the final correction of [Proposition 3.5.6(ix)](#part-single-products-exact-moments-and-bounded-synthesis-control-with-short-lists), taking a symmetric polynomial approximation when needed. This proves [(3.5.57)](#equation-single-products-exact-moments-and-bounded-balanced-arbitrary-matrix-rank-with-operator-bounds).

The same conditional length check as in [Proposition 3.5.6(ix)](#part-single-products-exact-moments-and-bounded-synthesis-control-with-short-lists) now gives at least $dh/2$ columns for $P=I_d$ and $\pi_1=\pi_2=\pi$ if the correction budget times $D_F(\pi)$ is at most $1/2$. Indeed use the trace of the identity. The scalar column of traces of $G_i$ has sup norm at most $d$ times the budget. Thus $d/2\le\Re\int\operatorname{tr}(UV^{\mathsf T})\,d\pi$, while Cauchy–Schwarz and the two synthesis bounds make the right side at most the common column count divided by $h$.

<a id="part-single-products-exact-moments-and-bounded-checks-and-limits"></a>

#### (xi) Checks and limits

On reviewing [(39.4.11)](localization-and-domination.md#equation-factoring-every-target-through-prescribed-linear-constraints-exact-statements)–[(39.4.17)](localization-and-domination.md#equation-factoring-every-target-through-prescribed-linear-constraints-consequences-and-limitations), the use of different penalties and polar pairs is consistent with the stated transpose convention. The two orthonormal lists permit a common **real** coefficient restriction after polynomial approximation, costing $4n$ dimensions. The cross-block synthesis estimates use Cauchy–Schwarz after stacking with square roots of the convex weights. In the last separation the radius $\kappa$ gives the needed lower threshold on $s$ there. Exact correction uses only an individual inverse after a finite number of rounds. We found no extra continuity or dimension assumption needed for those steps. The independent proof here uses scalar power transfers and the sphere argument.

Neither the full product nor any invariant test of that product is forced to vanish by [Proposition 3.5.6(ii)](#part-single-products-exact-moments-and-bounded-a-simultaneous-zero-lemma). In [(3.5.49)](#equation-single-products-exact-moments-and-bounded-balanced-bounded-cuts-with-exact-tests-and) the analytic weights are bounded even for very large lists, but the sector tolerance is chosen before the final smallness threshold on the laws. Relative first-norm control of order $o(\lambda)$ for unrestricted outputs is still missing. Also a polynomial family having many zero moments under a law with $D_F$ small does not remove the need to handle singular mass at finer scales. One possibility is to apply the exact mixed moments of [(3.5.50)](#equation-single-products-exact-moments-and-bounded-balanced-a-common-collection-of-fine-cells) conditionally on fixed comparison functions and to seek a covering of the physical law by cells carrying a uniform inverse budget. No full corona result follows here.

<a id="proposition-binary-division-with-a-nearly-real-slice-budget"></a>

### Proposition 3.5.7. Binary division with a nearly real slice budget (conditional)

A conditional quantitative consequence at $S_z\le1$. The main bound uses the cost of obtaining a residual near the real interval on **one slice**, a different input from the disk tolerance $Q$ of [Proposition 35.3.7](singular-counts-and-inverse-moments.md#proposition-variable-costs-of-ordered-cuts-and-local-spectral-counts). The point is to keep the terminal factor of each interval inside the recursion. It permits absorption of the discrepancy instead of charging it once per depth.

<a id="part-binary-division-with-a-nearly-real-budget-and-conclusion"></a>

#### (i) Budget and conclusion

Let $A=A(\mathbb D^2)$ with Euclidean norms and all rows $F\in A^{1\times m}$ satisfying $0<\delta\le|F|\le1$ on the whole closed bidisk, with $m,\delta$ fixed. For $0<e\le1$ put

<a id="equation-binary-division-with-a-nearly-real-slice-budget-and-conclusion"></a>

$$
\mathcal N(e)=1+\inf\{K\ge1:\ \forall F\ \exists V\in A^m,\
     \|V\|\le K,\quad c=1-FV\in zA,\quad
     \sup_{\overline{\mathbb D}^2}\operatorname{dist}(c,[0,1])\le e\}.
\tag{3.5.58}
$$

 Finiteness for every $e$ is equivalent to $s=S_z\le1$. Necessity of $s\le1$ follows by the norm bound $1+e$. For sufficiency use a polynomial fixing 0 and 1 and sending $|v|\le1+\xi$ into the $e$-neighborhood of $[0,1]$ for some $\xi>0$. As in [Criterion 35.1.4(ii)](singular-counts-and-inverse-moments.md#part-ranks-in-narrow-singular-value-intervals-a-commuting-family-from-the-parent), $1-(1-v)^\theta$ has the required property with slack on the unit disk for small $\theta>0$, by the argument bound $\pi/2$ and $2^\theta\to1$. Approximate in the disk algebra, correct the endpoint values by an affine function, and use continuity. Apply the polynomial to a slice residual of bound $1+\xi$. Factoring out the old residual at zero and its complement at one gives [(3.5.58)](#equation-binary-division-with-a-nearly-real-slice-budget-and-conclusion) with finite cost. This proof gives no polynomial control in $1/e$.

Assume $s\le1$. There are fixed $c,C>0$, depending only on $m,\delta$, with the following property. For $D>n\ge0$ integers, $0<\eta\le1$, and

$$
L=1+\log(1+D/(n+1)),\qquad
   T=1+\log(1+\log L),
$$

 there are algebra coefficients with

<a id="equation-binary-division-with-a-nearly-real-slice-budget-and-conclusion-2"></a>

$$
\boxed{\begin{aligned}
        z^n&=FG+z^D H,\qquad \|H\|\le1+\eta,\\
       \|G\|&\le C\big(\Lambda_\eta+\mathcal N(c/T)+\log(e_{\rm nat} T)\big).
 \end{aligned}}
\tag{3.5.59}
$$

 Here $e_{\rm nat}=\exp(1)$, logarithms are natural, and $\Lambda_\eta$ uses [(35.3.53)](singular-counts-and-inverse-moments.md#equation-variable-costs-of-ordered-cuts-and-local-statements-and-inputs) with threshold 1 in place of $s$. Thus it is the single-slice disk budget at slack $\eta/16$ plus $1+\log(1/\eta)$. It is only needed for the last coefficient. The parameter $T$ grows like a **triple logarithm** of a large power ratio. The bound is not a uniform inverse estimate.

<a id="part-binary-division-with-a-nearly-real-short-intervals-from"></a>

#### (ii) Short intervals from [(3.5.58)](#equation-binary-division-with-a-nearly-real-slice-budget-and-conclusion)

Fix a constant $B_0\ge2$. For $0<e\le e_0$ and $a<b\le B_0(a+1)$ nonnegative integers one can take

<a id="equation-binary-division-with-a-nearly-real-slice-short-intervals-from"></a>

$$
z^a=FX+z^bY,\qquad
 \sup\operatorname{dist}(z^{b-a}Y,[0,1])\le e,\qquad
 \|X\|\le C_{B_0}(\mathcal N(c e)+1+\log(1/e)).
\tag{3.5.60}
$$

 Also $\|Y\|\le1+e$ by the torus. We include the averaging check because closeness of a complex value to an interval requires more than the norm estimate of [(35.3.63)](singular-counts-and-inverse-moments.md#equation-variable-costs-of-ordered-cuts-and-local-what-the-single-slice-pays-for).

Put $d=b-a,\ \theta=c_1 e^2,\ r=\exp(-\theta/d)$ with small fixed $c_1>0$. For $\zeta=r\xi,\ |\xi|=1$, via disk automorphisms take

$$
c_\zeta=1-FW_\zeta\in(z-\zeta)A,\qquad
 \sup\operatorname{dist}(c_\zeta,[0,1])\le e/8,\qquad
 \|W_\zeta\|\le 2\mathcal N(e/32).
$$

 Choose continuously on the parameter circle. Start with slack, divide a working column locally by its pairing at the nearby slice, uniformly close to 1 there, and patch by a partition of unity. The interval neighborhood is convex. On each arc division by $z-\zeta$ of a vanishing numerator is continuous in the parameter in the algebra norm, by the torus estimate at fixed $r<1$ and removability in the disk.

On $|z|=1$ write $P_\zeta(z)=(1-r^2)z/((z-\zeta)(1-\bar\zeta z))$. Use normalized Haar in $\xi$ and put

$$
T_0=\int(z/\zeta)^d P_\zeta(z)c_\zeta\,dm,\qquad
 V_j=\int(z^{d+j}/\zeta^d-\zeta^j)P_\zeta(z)W_\zeta\,dm .
$$

 Pole cancellation gives $T_0\in z^{d+1}A,\ V_j\in A^m$, of bounded norms $C,\ C\mathcal N(e/32)$, respectively. On the torus the phase replacement costs at most

$$
C\int |(z/\zeta)^d-1|P_\zeta(z)\,dm
     \le C\theta+C\int_{-\pi}^\pi
          \min(2,d|t|)\frac{\theta/d}{(\theta/d)^2+t^2}\,dt
     \le C\theta\log(e_{\rm nat}/\theta).
$$

 Without the phase the average is within $e/8$ of $[0,1]$. Thus $T_0$ is within $e/2$ by choosing $c_1$ sufficiently small. The assertion extends to the closed bidisk by convexity and Poisson integration.

As $\int (z/\zeta)^d P_\zeta\,dm=1$, the analytic error $E_j=z^j(1-T_0)-FV_j$ equals $\int\zeta^j P_\zeta(1-c_\zeta)\,dm$ on the torus and has norm $\le3e_{\rm nat}^{-\theta j/d}$. Take $j=\lceil C d\theta^{-1}\log(e_{\rm nat}/e)\rceil$ so $2\|E_j\|\le e/2$. Take a preliminary equation $z^a=FX_0+z^{b+j}Y_0$ with $\|Y_0\|\le2,\ \|X_0\|\le C_{B_0}(1+\log(1/e))$. Here just the fixed slack power bound of [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) suffices, since $(b+j)/(a+1)\le C_{B_0} e^{-2}\log(e_{\rm nat}/e)$, with $e^{-2}=1/e^2$ in this ratio. Alternatively telescope adjacent bounded-ratio equations as in [Proposition 5.4.4(ii)](dual-tests-and-two-coordinate-trace-costs.md#part-analytic-weights-for-many-radial-bands-ordered-cuts-and-a-bounded-analytic-correction) using fixed slack masks of norm at most two. Now

$$
X=X_0(1-T_0)+z^bY_0 V_j,\qquad
         Y=T_0/z^d+Y_0 E_j
$$

 satisfy [(3.5.60)](#equation-binary-division-with-a-nearly-real-slice-short-intervals-from) by multiplication and $z^dY=T_0+z^dY_0E_j$. For the disk budget in [(3.5.59)](#equation-binary-division-with-a-nearly-real-slice-budget-and-conclusion-2) one can use the same proof with $|c_\zeta|\le1+\eta/8,\ \theta=c_1\eta$, bounding $T_0$ by $\exp(\theta)(1+\eta/8)$ as in [Proposition 35.3.7(iv)](singular-counts-and-inverse-moments.md#part-variable-costs-of-ordered-cuts-and-what-the-single-slice-pays-for-a-bounded-ratio).

<a id="part-binary-division-with-a-nearly-real-scalar-functions-on-the-thin-neighborhood"></a>

#### (iii) Scalar functions on the thin neighborhood

Write $\Omega_e=\{p:\operatorname{dist}(p,[0,1])\le e\}$. There exist functions $q,h_0,h_1,D_0$, holomorphic on a neighborhood of $\Omega_e$, for $0<e\le e_0$, with absolute constants $A_0,C_0,c_0>0$ and $\varepsilon_e=C_0\exp(-c_0/e)$, such that

<a id="equation-binary-division-with-a-nearly-real-slice-scalar-functions-on-the-thin-neighborhood"></a>

$$
\begin{aligned}
 &q(0)=0,\quad q(1)=1,\quad h_0(0)=1,\quad h_1(0)=0,\quad h_1(1)=1,\\
 & |q|,|1-q|\le 1+\varepsilon_e,\qquad
     |q/p|,\ |(1-q)/(1-p)|\le A_0,\\
 & D_0(p)=\frac{1-h_1(p)-h_0(p)(1-q(p))}{1-p},\qquad D_0(0)=0,\\
 & \boxed{\quad |h_1|+(1+\varepsilon_e)|h_0|+A_0^{-1}|D_0|
                                      \le 1+C\varepsilon_e .\quad}
 \end{aligned}
\tag{3.5.61}
$$

 All divided values at removable singularities are understood. The term $D_0$ is essential.

For $v=1/4,1/2,3/4$ set

$$
S_v(p)=\frac{\exp((p-v)/(4e))}{1+\exp((p-v)/(4e))},\qquad
        s_v(p)=\frac{S_v(p)-S_v(0)}{S_v(1)-S_v(0)}.
$$

 Use $q=s_{1/2},\ h_0=1-s_{1/4},\ h_1=s_{3/4}$. The exponentials have argument at most $1/4$ in modulus on $\Omega_e$. For $x$ in that sector and $S=x/(1+x)$, $|S|,|1-S|\le1$, and

$$
1-|1-S|\ge c|S|,\qquad 1-|S|\ge c|1-S|.
$$

 Indeed $|1+x|\ge1+c|x|$, and use also $1/x$. Normalization at 0 and 1 changes values by $O(\exp(-1/(16e)))$. On a side separated from the center by at least $1/8$ in real part, the small tail is $O(\exp(-1/(32e)))$ and its derivative $O(e^{-1}\exp(-1/(32e)))$. We may include all these errors in $\varepsilon_e$, for instance with $c_0=1/64$ and a sufficiently large $C_0$. This proves the bounds for $q$ and its quotients by using endpoint vanishing on the two outer regions and bounded denominators elsewhere.

If $\Re p\le3/8$, $q,h_1$ are small and $1-p$ is bounded away from zero, so

$$
|D_0|\le C(|1-h_0|+\varepsilon_e)
                       \le C(1-|h_0|+C'\varepsilon_e).
$$

 For $3/8\le\Re p\le5/8$ both coefficients $h_0,h_1$ are small and $D_0$ is bounded. For $5/8\le\Re p\le7/8$, $h_0$ is small and use $1-|h_1|\ge c|1-h_1|-C\varepsilon_e$. For $\Re p\ge7/8$, both $1-h_1$ and $1-q$ vanish at 1 with derivative $O(\varepsilon_e)$ on the segment to 1. This proves the last line after increasing $A_0$ and the absolute constant on the right. In particular $|h_1(p)|\le C|p|$ on $\Omega_e$, using its derivative near zero and the uniform bound elsewhere.

<a id="part-binary-division-with-a-nearly-real-keeping-the-terminal-residual-in-the-recursion"></a>

#### (iv) Keeping the terminal residual in the recursion

Take an increasing list $n=a_0<a_1<\cdots<a_l=D$ by doubling, starting with $0\to1$ if needed and stopping without overshoot. Thus $a_{i+1}\le2(a_i+1)$ and $l\le C L$. For each internal $j$ use [(3.5.60)](#equation-binary-division-with-a-nearly-real-slice-short-intervals-from) at $a_j,2a_j$, writing

$$
p_j=z^{a_j}H_j,\qquad z^{a_j}(1-p_j)=FG_j,\qquad
    g_j=z^{-a_j}G_j,\quad q_j=q(p_j).
$$

 Put $K=C(\mathcal N(c e)+1+\log(1/e))$, so $\|G_j\|\le K$. For the terminal $l$ take $q_l=z^D H_l,\ z^D(1-q_l)=FG_l$ by the last disk estimate in [Proposition 3.5.7(ii)](#part-binary-division-with-a-nearly-real-short-intervals-from), with $\|H_l\|\le1+\eta,\ \|G_l\|\le C\Lambda_\eta$.

On an interval $[a_i,a_b]$ the objective is a column $L_{i,b}$ satisfying

$$
FL_{i,b}=1-q_b,\qquad z^{a_i}L_{i,b}\in A^m .
$$

 Work with meromorphic columns having the indicated poles and take their norms on the torus. For adjacent indices use a fixed-slack short equation $z^{a_i}=FX+z^{a_b}Y$ with bounded costs. Then

$$
z^{a_i} L_{i,b}=X(1-q_b)+Y\,\frac{1-q_b}{1-p_b}\,G_b
$$

 works with norm $\le C(K+\Lambda_\eta)$, interpreting the quotient as one at the terminal index. For a longer interval take $j=\lfloor(i+b)/2\rfloor$, and use the exact split

<a id="equation-binary-division-with-a-nearly-real-slice-keeping-the-terminal-residual-in-the"></a>

$$
\boxed{\quad
  L_{i,b}= h_1(p_j)L_{j,b}
          +(1-q_b)h_0(p_j)L_{i,j}
          +(1-q_b)D_0(p_j)g_j .
       \quad}
\tag{3.5.62}
$$

 The first and last terms are analytic because $h_1(0)=D_0(0)=0$ and $p_j\in z^{a_j}A$. The other term has only the permitted pole. All compositions belong to the algebra by continuity on the closed bidisk and holomorphy in the interior. Applying $F$ gives $1-q_b$ by [(3.5.61)](#equation-binary-division-with-a-nearly-real-slice-scalar-functions-on-the-thin-neighborhood). In particular the last term really uses the common factor of the ordered lifts in [Proposition 35.3.7(v)](singular-counts-and-inverse-moments.md#part-variable-costs-of-ordered-cuts-and-independent-tolerances-in-the-delay-equation). It is multiplied by the divisible function $D_0(p_j)$. No unshifted $g_j$ is claimed to be analytic.

Use $w_b=1$ for internal endpoints, $w_l=3$, so $|1-q_b|\le(1+\varepsilon_e)w_b$. Bound $L_{i,b}$ after division by $w_b$. If both child bounds at a point are at most $B\ge 2A_0 K$, the parent bound at that point is at most

$$
B\big(|h_1|+(1+\varepsilon_e)|h_0|\big)
                         +(1+\varepsilon_e)|D_0|K
                    \le B(1+C\varepsilon_e).
$$

 Here $w_j=1$ and $e_0$ can be reduced so $\varepsilon_e\le1$. Inducting from the leaves of the balanced tree gives

<a id="equation-binary-division-with-a-nearly-real-slice-keeping-the-terminal-residual-in-the-2"></a>

$$
\|z^n L_{0,l}\|
       \le C (K+\Lambda_\eta)
               \exp\big(C\exp(-c_0/e)\log(2l)\big).
\tag{3.5.63}
$$

 Multiplication by $z^n$ removes every remaining pole. Now $z^n=F(z^n L_{0,l})+z^D(z^n H_l)$. Choose $e=c'/T$, where $c'\le e_0$ is sufficiently small that $\exp(-c_0/e)\log(2l)$ is uniformly bounded. This proves [(3.5.59)](#equation-binary-division-with-a-nearly-real-slice-budget-and-conclusion-2), including $l=1$. The short terminal cost is multiplied only by an absolute constant.

<a id="part-binary-division-with-a-nearly-real-independent-checks-and-the-remaining-dependence"></a>

#### (v) Independent checks and the remaining dependence

The pole bookkeeping in [(3.5.62)](#equation-binary-division-with-a-nearly-real-slice-keeping-the-terminal-residual-in-the) can be checked without meromorphic functions. Use analytic unknowns $U_{i,b}=z^{a_i}L_{i,b}$. The first and third terms on its right use $z^{a_i} H_j(h_1(p_j)/p_j)U_{j,b}$ and $z^{a_i}H_j(1-q_b)(D_0(p_j)/p_j)G_j$, respectively. On the torus $|H_j|=|p_j|$, so these expressions have the indicated estimates even where $p_j=0$, by continuity. Applying $F$ gives $z^{a_i}(1-q_b)$ directly. This also checks the direction of the delay and the use of the right endpoint on both children.

At exact scalar values $p_j=0,1$, the split at 0 uses just the left term with $q_j=0$. At 1 the right term has coefficient one and the discrepancy uses the derivative at 1, exponentially small by design. A pair of generic gates whose absolute values sum to nearly one need not have this derivative control. Dropping the exponential error entirely throughout an open neighborhood would force $h_0$ to be constant by the maximum principle at 0.

For example, **if separately proved** $\mathcal N(e)\le C e^{-\beta}$ with $\beta>0$ (the right side means $C/e^\beta$), the growing term of [(3.5.59)](#equation-binary-division-with-a-nearly-real-slice-budget-and-conclusion-2) would be $O(T^\beta)$. No such rate has been used. The simple conversion in [Proposition 3.5.7(i)](#part-binary-division-with-a-nearly-real-budget-and-conclusion) from $Q$ may have large cost. Therefore [(3.5.59)](#equation-binary-division-with-a-nearly-real-slice-budget-and-conclusion-2) is not asserted to dominate the profile in [(35.3.66)](singular-counts-and-inverse-moments.md#equation-variable-costs-of-ordered-cuts-and-local-independent-tolerances-in-the-delay-equation-3) for an arbitrary single-slice disk budget. Even the displayed conditional rate would still allow divergence. One possibility is to use the same split directly across the physical bands of [Proposition 5.4.4](dual-tests-and-two-coordinate-trace-costs.md#proposition-analytic-weights-for-many-radial-bands), estimating the weighted terminal columns and the analytic corrections together.

<a id="proposition-one-denominator-for-near-real-interpolation-on-many-clusters"></a>

### Proposition 3.5.8. One denominator for near-real interpolation on many clusters

A scalar disk calculation gives the linear interpolation constant itself as an upper bound for the limiting residual. This applies to arbitrarily many clusters, with explicit dependence on a near-real budget. The last test separates this interpolation method from a strict result about actual corona rows.

<a id="part-one-denominator-for-near-real-interpolation-assembly"></a>

#### (i) Assembly

Use the bidisk algebra $A$ with Euclidean norms, $m,\delta$ fixed, $\delta\le|F|\le1$ throughout the closed bidisk. First take any $P\in A$, any finite list of ideals $\mathfrak a_i$ of $A$, and cardinal functions with

$$
x_i\bmod\mathfrak a_j=\delta_{ij},\qquad
                     \sum_i |x_i|\le L,\qquad L\ge1 .
$$

 Suppose we have columns $G_i\in A^m$ and residuals $r_i\in\mathfrak a_i$ with

$$
P(1-r_i)=FG_i,\qquad \|G_i\|_\infty\le K,\qquad
       |r_i|+|1-r_i|\le1+\epsilon,\qquad \epsilon>0 .
$$

 For $M=L(1+\epsilon)$ we obtain

<a id="equation-one-denominator-for-near-real-interpolation-on-assembly"></a>

$$
\boxed{\quad P(1-r)=FG,\quad r\in\bigcap_i\mathfrak a_i,\qquad
          |r|\le M,\qquad \|G\|_\infty\le 2 L K .\quad}
\tag{3.5.64}
$$

 In particular $|r|+\epsilon |G|/(2K)\le L(1+2\epsilon)$ when $K>0$.

Indeed put $X=\sum x_i,\ Y=\sum x_i(1-r_i),\ Z=\sum x_i r_i$, and take

$$
G=\frac{M^2-1}{M^2-X}\sum x_i G_i,\qquad
              r=1-\frac{(M^2-1)Y}{M^2-X}.
$$

 The denominator has modulus at least $M^2-L$, and $(M^2-1)/(M^2-L)\le(M+1)/M$. Modulo each ideal $X=Y=1$, which gives the required membership. The equation follows by linearity with the same $P$ on each term. Since $|Y|+|Z|\le M$, the scalar $v=Y/(M^2-Z)$ satisfies $|v|\le1/M$. Now

<a id="equation-one-denominator-for-near-real-interpolation-on-assembly-2"></a>

$$
r=\frac{1-M^2v}{1-v},\qquad
    M^2-|r|^2=\frac{(M^2-1)(1-M^2|v|^2)}{|1-v|^2}\ge0 .
\tag{3.5.65}
$$

 The absolute sum in the input can be bounded by $1+2e$ whenever the residuals have distance at most $e$ to $[0,1]$. No positivity of the cardinal functions is required.

<a id="part-one-denominator-for-near-real-interpolation-a-disk-criterion-with-jets"></a>

#### (ii) A disk criterion with jets

Let $I_i$ be finite nonconstant Blaschke products in one coordinate, with disjoint zero sets between products. In the usual disk Hardy space write $\mathcal K_i=H^2\ominus I_i H^2$. Suppose

<a id="equation-one-denominator-for-near-real-interpolation-on-a-disk-criterion-with-jets"></a>

$$
\sum_i\|f_i\|^2\le L\left\|\sum_i f_i\right\|^2
                          \qquad(f_i\in\mathcal K_i).
\tag{3.5.66}
$$

 Then the cardinal functions needed above exist in the disk algebra for $\mathfrak a_i=I_i A$, with precisely this upper bound $L$. Their use in [(3.5.64)](#equation-one-denominator-for-near-real-interpolation-on-assembly) gives $r\in(\prod I_i) A$ by divisibility at disjoint finite lists of jets. For this last assertion one may divide successively. The zero jets in the remaining factors are preserved since the factors already removed do not vanish there. Division extends continuously up to the boundary in the second coordinate by the Cauchy formula around each interior zero.

Here is a proof of the interpolation step. On $\mathcal K=\sum\mathcal K_i$ define $T(\sum f_i)=L^{-1/2}(f_i)_i$ as a map into vector Hardy space. This is a contraction, and commutes with the backward shifts since each summand is invariant for the backward shift. Write $A_0=S^*|_{\mathcal K}$, $B f=f(0)$, $C f=(Tf)(0)$, $D=(I-T^*T)^{1/2}$. By subtracting the first coefficients,

$$
\|D A_0 f\|^2+|B f|^2=\|D f\|^2+|C f|^2 .
$$

 The map $(D A_0 f,B f)\mapsto(D f,C f)$ is isometric on its domain. Extend by zero on its orthogonal complement to a contraction $U$ from $\mathcal K\oplus\mathbb C$ to $\mathcal K\oplus\mathbb C^d$, where $d$ is the list length. Its transfer column

$$
H(z)=U_{22}+z U_{21}(I-z U_{11})^{-1} U_{12}
$$

 has norm at most one. Apply the contraction to $(z h,1)$ with $h=(I-zU_{11})^{-1}U_{12}$, giving output $(h,H(z))$. This rational column is in the disk algebra since any pole on the circle would contradict boundedness after cancellation.

The defining relation gives $D f=U_{11}D A_0 f+U_{12}B f$ and $C f=U_{21}D A_0 f+U_{22}B f$. Iteration shows $C f=\sum_{k\ge0} H_k f_k$ for Taylor coefficients, since $\|A_0^k f\|\to0$. Apply also to $A_0^j f$ for every $j\ge0$. Thus $T=M_{H(\bar z)^*}^*|_{\mathcal K}$, with the analytic row $H(\bar z)^*$. Each entry $u_i$ of the row $L^{1/2} H(\bar z)^*$ acts by adjoint multiplication as $\delta_{ij}I$ on $\mathcal K_j$. Testing against 1 gives $u_i-\delta_{ij}\in I_jH^2$, hence divisibility in the disk algebra. Set $x_i=u_i^2$, so $\sum |x_i|\le L$, as claimed. This checks the square and the placement of the adjoint even for multiple zeros.

<a id="part-one-denominator-for-near-real-interpolation-consequence-for-the-powers-of-under"></a>

#### (iii) Consequence for the powers of [Proposition 39.7.4](localization-and-domination.md#proposition-pointwise-power-transfer-and-products-of-moving-zeros) under $S_z\le1$

Use $K_\eta,D_*(\eta)$ of [Proposition 39.7.4](localization-and-domination.md#proposition-pointwise-power-transfer-and-products-of-moving-zeros). Let $I_i=\beta_{a_i}(z)^{D_i}$ at distinct interior points satisfy [(3.5.66)](#equation-one-denominator-for-near-real-interpolation-on-a-disk-criterion-with-jets), with no bound on the number of points. Suppose $\|P\|_\infty\le1$ and $P$ is divisible by each $\beta_{a_i}^{n_i}$, $n_i\ge0$, where

$$
D_i/(n_i+1)\le D_*(\eta).
$$

 Then there are $G,r$ as in [(3.5.64)](#equation-one-denominator-for-near-real-interpolation-on-assembly) with

<a id="equation-one-denominator-for-near-real-interpolation-on-consequence-for-the-powers-of-under"></a>

$$
\boxed{\quad r\in(\prod I_i)A,\qquad
      \|r\|_\infty\le L(1+C\eta),\quad
      \|G\|_\infty\le C L K_\eta .\quad}
\tag{3.5.67}
$$

 Use [(39.7.25)](localization-and-domination.md#equation-pointwise-power-transfer-and-products-of-moving-single-axis-and-a-starting-power) with terminal exponent $\max(D_i,n_i+1)$. Multiply its column by $P/\beta_{a_i}^{n_i}$, of norm at most one by the torus. Apply the logarithm from [(39.7.30)](localization-and-domination.md#equation-pointwise-power-transfer-and-products-of-moving-products-near-real-residuals-and-simultaneous-3) to the residual, multiplying the column by the corresponding divided difference at 1. The estimate uses only the pointwise column bound from [(39.7.25)](localization-and-domination.md#equation-pointwise-power-transfer-and-products-of-moving-single-axis-and-a-starting-power), which is preserved by the multiplier, and gives $\operatorname{dist}(r_i,[0,1])\le C\eta$. Now apply [(3.5.64)](#equation-one-denominator-for-near-real-interpolation-on-assembly).

The same argument allows clusters $I_i$ of several centers with an initial power at each. Use [(39.7.25)](localization-and-domination.md#equation-pointwise-power-transfer-and-products-of-moving-single-axis-and-a-starting-power) at each center of the cluster with the same target $P$ after the indicated multiplication. Combine two columns by $G_1+r_1G_2$. The pointwise estimate and the logarithm work for up to $\exp(c/\eta)$ centers per cluster as in [Proposition 39.7.4(iii)](localization-and-domination.md#part-pointwise-power-transfer-and-products-of-products-near-real-residuals-and-simultaneous-law-tests). Only the full cluster spaces enter [(3.5.66)](#equation-one-denominator-for-near-real-interpolation-on-a-disk-criterion-with-jets), so points within a cluster can coalesce, provided the initial and terminal multiplicities at a common center are collected first. One may combine separate one-axis conclusions by the same multiplication rule for the residuals, multiplying the residual bounds and adding the first column bound to the second weighted by the first residual bound.

<a id="part-one-denominator-for-near-real-interpolation-a-limitation-independent-of-any-failure-assumption"></a>

#### (iv) A limitation independent of any failure assumption

Take $a_j=\exp(-t/d)\exp(2\pi i j/d)$, $0\le j<d,\ t>0$ fixed. For the simple zeros, the normalized kernel Gram eigenvalues are

$$
\frac{d(1-r_0^2)r_0^{2k}}{1-r_0^{2d}},
             \qquad 0\le k<d,\qquad r_0=\exp(-t/d).
$$

 This follows by expanding each geometric series and using the discrete Fourier basis. Thus [(3.5.66)](#equation-one-denominator-for-near-real-interpolation-on-a-disk-criterion-with-jets) holds with $L$ tending to $(e^{2t}-1)/(2t)=e^t(1+O(t^2))$ as $d\to\infty$ and then $t\downarrow0$.

Consider a proposed construction from **arbitrary** scalar $u_j$ near the real interval, of the form

<a id="equation-one-denominator-for-near-real-interpolation-on-a-limitation-independent-of-any-failure"></a>

$$
r=1-\sum_{j<d}(1-u_j)c_j,\qquad
       \sum_{j<d}|c_j(0)|\le C,\qquad r\in\prod_{j<d}\beta_{a_j} A_1,
\tag{3.5.68}
$$

 where $A_1$ is the disk algebra and $u_j(a_j)=0$. All coefficients may depend on the input. For any fixed positive width of the neighborhood and any fixed $C$, the worst residual bound has limit inferior at least $e^t$. Indeed choose a disk algebra function $f$ sending the unit disk to that neighborhood with $f(0)=0,\ f(1)=1$, for instance $1-(1-z)^\theta$ with $\theta>0$ sufficiently small. Put $u_j=f(-e^{-2\pi i j/d}\beta_{a_j})$. Then $u_j(0)=f(r_0)\to1$ uniformly, so $r(0)\to1$. But the product has modulus $e^{-t}$ at zero and is unimodular on the circle. This proves the lower bound. It even applies if the coefficients only obey the indicated estimate at zero.

The argument of [(3.5.68)](#equation-one-denominator-for-near-real-interpolation-on-a-limitation-independent-of-any-failure) cannot by itself yield a failing row. The local columns of an actual parent can be chosen jointly and can use the row in other ways. For the equally spaced family, a uniform bound strictly below $e^t$ with a uniform column budget for all actual parents would imply uniform inversion by the constant limit argument of [§2.7](duality-and-the-slice-norm.md#section-constant-disk-limits). Indeed the product up to phase is $\beta_{e^{-t}}(z^d)$, converging locally to $-e^{-t}$. Pass to normal limits for a fixed parent and divide by the resulting pairing, bounded away from zero. Dilation and correction give the algebra conclusion. One possibility is to recover the threshold itself with an explicit near-real budget on nonuniform sets of centers. An angular cell estimate under the equality hypothesis is given in [Proposition 14.4.1](angular-interpolation.md#proposition-sharp-uniform-residual-from-angular-cell-masses).

---

[Previous · Duality and the slice norm](duality-and-the-slice-norm.md) | [Next · Extremal probabilities](extremal-probabilities.md)
