# Chapter 14. Angular interpolation

[The bidisk corona problem](../README.md) · Volume III. Approximation and weighted division

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/weighted-division.html#chapter-angular-interpolation) · [PDF](../books/weighted-division.pdf#page=286) · [LaTeX](../books/weighted-division.tex) · [Bibliography](../references.md)

On a rotating line $(z,w)=(\zeta,\zeta t)$, the coefficient of $\zeta^n$ of an analytic polynomial can use only powers of $t$ from zero through $n$. The quotient by these allowed powers measures the obstruction to turning a family of ray solutions into one analytic solution. For pairs this quotient can be read from a scalar determinant.

- [§14.1 Rotating lines and the angular recurrence](#section-rotating-lines-and-the-angular-recurrence)
- [§14.2 Common exact division and gluing](#section-common-exact-division-and-gluing)
- [§14.3 Changing bases in the angular quotient](#section-changing-bases-in-the-angular-quotient)
- [§14.4 Local angular corrections and counted gaps](#section-local-angular-corrections-and-counted-gaps)
- [§14.5 The two edges of the angular quotient](#section-the-two-edges-of-the-angular-quotient)

<a id="section-rotating-lines-and-the-angular-recurrence"></a>

## 14.1. Rotating lines and the angular recurrence

The bounds away from the two edges of the angular interval leave a problem close to the edges. Finite duality expresses it as a recurrence. Exact division on subintervals and a common background operator give positive results when the recurrence can be separated in this way.

<a id="proposition-large-angular-degrees-in-the-quotient-on-rotating-lines"></a>

### Proposition 14.1.1. Large angular degrees in the quotient on rotating lines

Use the rotation in the direction left open by [Proposition 26.4.4(iv)](ordered-weights-and-exponents.md#part-two-independent-inner-coordinates-and-common-examples-and-direction-of-the-rotation). This argument gives a uniform estimate on part of a quotient in which a large exact Hilbert inverse cost for a **pair** would have to appear. An estimate on all of this quotient would be stronger. We do not establish it.

<a id="part-large-angular-degrees-in-the-quotient-coordinates-and-the-test"></a>

#### (i) Coordinates and the test

Let $z=\zeta,\ w=\zeta t$, with $\zeta$ normalized Haar and $t$ distributed according to an arbitrary circle probability $\beta$, independently. Write $\mu_\beta$ for this law on the two-torus. It represents the origin and belongs to $\mathcal P_z$. Define

$$
\mathcal K=H^2_\zeta(L^2(\beta)),\qquad
 X=\overline A^{L^2(\mu_\beta)}=
         \bigoplus_{n\ge0}\zeta^n\mathcal P_n,\qquad
 \mathcal P_n=\operatorname{span}\{1,t,\ldots,t^n\}\subset L^2(\beta).
$$

 Here $A=A(\mathbb D^2)$. The description follows directly from monomials. Also put $V_j=\operatorname{span}\{t^k:-j\le k\le j\}$, and let $P_j$ be the orthogonal projection onto $V_j$ in $L^2(\beta)$. No independence or orthogonality of powers of $t$ is assumed. All projections act componentwise when needed.

Let $N$ be an analytic algebra column of length $m$ with $\delta\le|N|\le1$ on the closed bidisk, $0<\delta<1$. Write $N$ also for $N(\zeta,\zeta t)$. For $y=\sum_{n\ge0}\zeta^n y_n\in\mathcal K$, let $H=(I-P_X)Ny$ using projection in $\mathcal K$. There exist $C,c,L_0>0$, depending only on $m,\delta$, such that for every real $L\ge L_0$

<a id="equation-large-angular-degrees-in-the-quotient-on-coordinates-and-the-test"></a>

$$
\boxed{\quad
  \sum_{n\ge0}\|(I-P_{\lceil 2L(n+1)\rceil})y_n\|_{L^2(\beta)}^2
       \le C\|H\|^2+C e^{-cL}\|y\|^2 .\quad}
\tag{14.1.1}
$$

 One can replace $y$ by $(I-P_X)y$ on the right since $NX\subset X^m$, and this replacement does not change the left side. This estimate concerns simultaneous approximability by Laurent polynomials of degree comparable to total degree. It leaves a region on **both** sides of the analytic interval $0,\ldots,n$.

<a id="part-large-angular-degrees-in-the-quotient-proof-using-a-delayed-inverse"></a>

#### (ii) Proof using a delayed inverse

Take a dyadic integer $D\ge L$, set $r=e^{-L/D}$, and use $Y_r(\zeta,t)=Y(r\zeta,t)$ for functions expressed in the $(\zeta,t)$ variables. In particular $N_r=N(r\zeta,r\zeta t)$. It is bounded by one with the same gap on $|\zeta|\le1,\ |t|\le r^{-1/2}$. Its $\zeta$-derivative there has norm $\le C D/L$ by Cauchy since it extends boundedly to $|\zeta|\le r^{-1/2}$ on that $t$-disk. By [(24.1.6)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale), scaling the $t$-disk, there exists a bounded row $J$, analytic there in both variables, with

$$
J N_r=\zeta^d,\quad d=\lceil D/L\rceil,\quad
                 \|J\|_\infty\le C.
$$

 Indeed the constant multiplying $d$ in the derivative hypothesis can be enlarged by an absolute factor. We can take disk algebra boundary values as in [(24.1.6)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale).

For $k=\lfloor D/32\rfloor$ use the low frequency operator $S_k$ with multiplier $2(1-|j|/(2k))_+-(1-|j|/k)_+$. It has norm at most three by Fejér averaging, is one up to $k$ and zero from $2k$. Define

$$
U=\zeta^{-d} S_k^t J,\qquad W=S_k^\zeta N_r,
                       \qquad E=1-UW.
$$

 Here $S_k^t$ acts in the angular variable $t$, **before** restricting to $\beta$, and $S_k^\zeta$ acts in $\zeta$. The two discarded tails on the unit torus are bounded by $C r^{k/2}$. In fact each difference is bounded on the enlarged circle of radius $r^{-1/2}$ and divisible by the $k$-th power in its variable. Hence

<a id="equation-large-angular-degrees-in-the-quotient-on-proof-using-a-delayed-inverse"></a>

$$
\|U\|_\infty\le C,\qquad \|E\|_\infty\le C e^{-cL}.
\tag{14.1.2}
$$

 Both $U,E$ are polynomials in $t$ of degree at most $4k$ and have no $\zeta$ powers below $-d$, because the $j$-th $\zeta$ coefficient of $N_r$ has $t$-degree at most $j$. The estimates in [(14.1.2)](#equation-large-angular-degrees-in-the-quotient-on-proof-using-a-delayed-inverse) are uniform in $D,\beta$.

Let $T_D=P_{2D}-P_D,\ B_D=P_{4D}-P_{\lfloor D/2\rfloor}$, and let $Z_D$ select the $\zeta$ indices from zero through $\lfloor D/L\rfloor$. For $L_0$ sufficiently large we have $\lfloor D/L\rfloor+d\le k$. The identity $y_r=U W y_r+E y_r$ gives

<a id="equation-large-angular-degrees-in-the-quotient-on-proof-using-a-delayed-inverse-2"></a>

$$
T_D Z_D y_r=T_D Z_D U B_D H_r+T_D Z_D E B_D y_r .
\tag{14.1.3}
$$

 To check it, $W y_r$ can be replaced by $N_r y_r=(Ny)_r$ since their difference starts above $k$ in $\zeta$. The coefficients of $(P_X Ny)_r$ which can reach $Z_D$ have indices at most $k$, hence $t$-degree at most $k$, so after multiplication by $U$ they are killed by $T_D$. Finally a multiplier of $t$-degree at most $4k$ maps $V_{\lfloor D/2\rfloor}$ into $V_D$, and maps $V_{4D}^\perp$ into $V_{2D}^\perp$, the latter fact by testing the adjoint on $V_{2D}$. This last check is the reason to use symmetric Laurent intervals.

Since $r^n\ge e^{-1}$ on $Z_D$, [(14.1.2)](#equation-large-angular-degrees-in-the-quotient-on-proof-using-a-delayed-inverse)–[(14.1.3)](#equation-large-angular-degrees-in-the-quotient-on-proof-using-a-delayed-inverse-2) imply

$$
\|T_D Z_D y\|^2\le C\|B_D H\|^2+C e^{-cL}\|B_D y\|^2.
$$

 Sum over all dyadic $D\ge L$. The projections $B_D$ have bounded overlap in the increasing filtration $V_j$, whose union is dense by trigonometric approximation. At each $n$, starting with the first dyadic $D\ge L(n+1)$, all the annuli $T_D$ occur, and that first $D$ is at most $2L(n+1)$. This proves [(14.1.1)](#equation-large-angular-degrees-in-the-quotient-on-coordinates-and-the-test). In particular no loss depending on the extreme frequencies, density, or size of the support of $\beta$ enters the summation.

<a id="part-large-angular-degrees-in-the-quotient-where-a-pair-of-large-inverse-cost-would-be-seen"></a>

#### (iii) Where a pair of large inverse cost would be seen

Take $F=(F_1,F_2)$, $N=(-F_2,F_1)^{\mathsf T}$, with the same gap and upper bound. Let $K_X$ denote the infimum of $\|G\|_{X^2}$ under $FG=1,\ G\in X^2$. Fix an individual algebra inverse $G_0$, with no uniform bound assumed. In $\mathcal K^2$ choose $U$ with $FU=1,\ \|U\|_\infty\le C_\delta$: for each $t$ solve in the disk $\zeta$; finitely many such disk algebra inverses, corrected by division on neighborhoods in $t$, give a measurable choice by a finite partition. Write $G_0-U=N a$, where $a\in\mathcal K$ by taking the determinant against an algebra inverse. Put $y=(I-P_X)a$. This definition does not depend on the choice of $G_0$, since a difference of inverses in $X^2$ is in $NX$ by the same determinant. Then

<a id="equation-large-angular-degrees-in-the-quotient-on-where-a-pair-of-large-inverse"></a>

$$
(I-P_X)Ny=-(I-P_X)U,\qquad
          \delta\|y\|-C_\delta\le K_X\le \|y\|+C_\delta .
\tag{14.1.4}
$$

 For the upper bound use $G_0-N P_X a$, and for the lower bound use $G=U+N(y+x)$ with $x\in X$. These estimates follow without any uniform condition on the initial algebra inverse. In fact $\inf_{x\in X}\|U+N(y+x)\|$ is exactly $K_X$.

Thus if this cost is unbounded along such tests, the unit vectors $y/\|y\|$ have a vanishing quotient image and at most $Ce^{-cL}$ limiting squared mass beyond the Laurent degrees in [(14.1.1)](#equation-large-angular-degrees-in-the-quotient-on-coordinates-and-the-test). This is a necessary condition even for unbounded exact cost, which by itself would not imply failure of bounded-budget approximation. The interval of degrees up to $2L(n+1)$ still has growing dimension. Controlling the two remaining angular sides, or showing why proximity to the actual row excludes concentration there, is a separate question.

<a id="proposition-angular-distance-from-the-analytic-interval-and-total-degree"></a>

### Proposition 14.1.2. Angular distance from the analytic interval and total degree (conditional)

This strengthens [Proposition 14.1.1](#proposition-large-angular-degrees-in-the-quotient-on-rotating-lines) for every angular law there. We can use just one power transfer in an interval of total degrees. A partition depending on the desired slope avoids an extra logarithm.

<a id="part-angular-distance-from-the-analytic-interval-statement"></a>

#### (i) Statement

Keep $m,\delta,N,\beta,\mathcal K,X$ and $H=(I-P_X)Ny$ as in [Proposition 14.1.1](#proposition-large-angular-degrees-in-the-quotient-on-rotating-lines). In particular $N\in A(\mathbb D^2)^{m\times1},\ \delta\le|N|\le1$ on the closed bidisk. Write

$$
\mathcal L_{n,d}=\operatorname{span}\{t^j:-d\le j\le n+d\}
   \subset L^2(\beta),\qquad
 E_{n,d}= P_{\mathcal L_{n,d}}-P_{\mathcal L_{n,d-1}}
             \quad(n\ge0,\ d\ge1).
$$

 We call $d$ the distance index. The increments are orthogonal even when individual powers are dependent. They exhaust $\mathcal P_n^\perp$. Fix any available exponent $\gamma>0$ in [(35.3.18)](singular-counts-and-inverse-moments.md#equation-a-localized-rank-estimate-at-the-reciprocal-setting-and-results), in particular some $\gamma<1$ unconditionally and every $\gamma>0$ at $S_z=1$ by [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results). Uniformly in all these $N,\beta$, all real $B\ge1$ and $y\in\mathcal K$,

<a id="equation-angular-distance-from-the-analytic-interval-and-statement"></a>

$$
\boxed{\quad\sum_{\substack{n\ge0,\ d\ge1\\ n\le B d}}
       \|E_{n,d} y_n\|^2
   \le C(1+\log(1+B))^{2\gamma}\|H\|^2 .\quad}
\tag{14.1.5}
$$

 The constant depends only on the fixed transfer data. We allow throughout the larger analytic spaces with degree $n$ interval $[-l,n+r]$ for two fixed nonnegative integers $l,r$, adding the same endpoints to $\mathcal L_{n,d}$ and changing $H$ accordingly. The constants are independent of these integers.

<a id="part-angular-distance-from-the-analytic-interval-propagation-of-the-orthogonal-increments"></a>

#### (ii) Propagation of the orthogonal increments

If $s,t'$ are integers and $j=n-s-t'\ge0$, multiplication by the monomial $z^s w^{t'}$ from degree $j$ to degree $n$ acts by $t^{t'}$ on coefficients. Suppose $s,t'\ge-a$, $s,t'\le b$, with $a,b\ge0$. Then

<a id="equation-angular-distance-from-the-analytic-interval-and-propagation-of-the-orthogonal-increments"></a>

$$
t^{t'}\mathcal L_{j,d}\subset\mathcal L_{n,d+a},\qquad
 t^{-t'}\mathcal L_{n,d}\subset\mathcal L_{j,d+b}.
\tag{14.1.6}
$$

 In the first inclusion the right endpoint increases by $-s$ relative to $n$, and in the second by $s$ relative to $j$. Both follow just from the endpoints and also hold with $l,r$. Since $t$ is unitary for **every** $\beta$, the second inclusion controls the contribution from the orthogonal complement. In particular a monomial of degree one in $z,w$ maps distance $d$ only to $d,d-1$, allowing distance zero for the analytic interval.

<a id="part-angular-distance-from-the-analytic-interval-estimate-on-a-rectangle"></a>

#### (iii) Estimate on a rectangle

Take $R=\max(4,\lceil B\rceil)$ and $D=R^i,\ i=0,1,\ldots$. Consider the output rectangle

$$
D\le d<RD,\qquad 0\le n\le K=R^2D .
$$

 Use $a=\lfloor D/2\rfloor,\ v=a+K+1$. The transfer with the row $N^{\mathsf T}$ gives on the torus a Laurent row $U=z^{-a}G^{\mathsf T}$ with

$$
UN=1-z^{K+1}b_0,\qquad
 \|U\|_\infty\le C(1+\log(1+R))^\gamma .
$$

 Here $G,b_0$ are algebra functions and $v/(a+1)\le 2R^2+2$ also at $D=1$. The identity $y=UNy+z^{K+1}b_0 y$ holds in $L^2$. The last term has no output in the rectangle. Terms of $U$ that reach this rectangle from $\mathcal K^m$ necessarily satisfy

$$
s+t'\le K,\quad s\ge-a,\quad t'\ge0,
                       \qquad\max(s,t')\le K+a .
$$

 There are finitely many such pairs, so no summation hypothesis on Taylor coefficients is needed. The image of $P_X Ny$ is killed in the rectangle by [(14.1.6)](#equation-angular-distance-from-the-analytic-interval-and-propagation-of-the-orthogonal-increments) since $a<D$. The same inclusions show that we can replace the remaining input $H$ by its orthogonal restriction to

<a id="equation-angular-distance-from-the-analytic-interval-and-estimate-on-a-rectangle"></a>

$$
0\le j\le K+a,\qquad D-a\le d'\le RD+K+a .
\tag{14.1.7}
$$

 Indeed the degrees $d'<D-a$ stay below $D$, and those above the upper endpoint in [(14.1.7)](#equation-angular-distance-from-the-analytic-interval-and-estimate-on-a-rectangle) are orthogonal to all output tests after multiplication. Apply the **full** bounded multiplier $U$ to this restriction before projecting. This yields the rectangle bound with right side $C(1+\log(1+R))^{2\gamma}$ times the squared norm in [(14.1.7)](#equation-angular-distance-from-the-analytic-interval-and-estimate-on-a-rectangle).

For each fixed $d'\ge1$, [(14.1.7)](#equation-angular-distance-from-the-analytic-interval-and-estimate-on-a-rectangle) implies $D/2\le d'\le 2R^2D$. The number of possible powers $D=R^i$ is at most four for $R\ge4$. Summing proves [(14.1.5)](#equation-angular-distance-from-the-analytic-interval-and-statement), since $n\le Bd,\ D\le d<RD$ implies $n\le K$. Dyadic $D$ with $R$ growing would instead repeat the input on order $\log R$ rectangles.

<a id="part-angular-distance-from-the-analytic-interval-consequences-and-limit-of-the-argument"></a>

#### (iv) Consequences and limit of the argument

If $y\perp X,\ \|y\|=1,\ h=\|H\|\to0$, then the mass in $n\le B d$ goes to zero even for growing $B$ with $h(1+\log(1+B))^\gamma\to0$. More quantitatively it is at most $1/4$ for $B=\exp(c h^{-1/\gamma})$ and small $h$ with $c>0$ sufficiently small. This applies to the normalized vectors of [(14.1.4)](#equation-large-angular-degrees-in-the-quotient-on-where-a-pair-of-large-inverse) whenever those exact costs tend to infinity. At $S_z=1$ one may use $B=\exp(h^{-p})$ with any fixed $p>0$ in the vanishing statement. For the constant column the full quotient is bounded below directly by $\delta$, so no such sequence exists.

For an interval starting at degree $a_0$, delete the earlier coefficients of $y$, divide by $\zeta^{a_0}$ and use the enlarged interval with $r$ increased by $a_0$. This gives

<a id="equation-angular-distance-from-the-analytic-interval-and-consequences-and-limit-of-the-argument"></a>

$$
\sum_{\substack{n\ge a_0,\ d\ge1\\n-a_0\le B d}}
       \|E_{n,d}y_n\|^2
 \le C(1+\log(1+B))^{2\gamma}
   \sum_{n\ge a_0}\left\|(I-P_{\mathcal L_{n,0}})
             \left(H_n-(N y_{<a_0})_n\right)\right\|^2 .
\tag{14.1.8}
$$

 The projection and $H$ on the right use the original intervals. The rectangle version keeps [(14.1.7)](#equation-angular-distance-from-the-analytic-interval-and-estimate-on-a-rectangle) relative to the new origin. The extra term from earlier times is essential to this proof. A bounded multiplier may send early input to much later times without a large change in distance, for example terms in $z^k$ acting on the negative side of the angular interval for Haar $\beta$. The proof gives no uniform estimate on all rectangles after varying the origin separately for each one. One can ask whether the crossing terms in [(14.1.8)](#equation-angular-distance-from-the-analytic-interval-and-consequences-and-limit-of-the-argument) have additional cancellation for the same parent, or can be absorbed by a different use of local division.

<a id="proposition-finite-angular-duality-and-a-scalar-recurrence"></a>

### Proposition 14.1.3. Finite angular duality and a scalar recurrence

We compare two uniform **operator** estimates for the rotating-line laws of [Proposition 14.1.1](#proposition-large-angular-degrees-in-the-quotient-on-rotating-lines). They are stronger than an estimate for one right hand side. We do not assert that restriction to these laws suffices for the bidisk theorem.

<a id="part-finite-angular-duality-and-a-scalar-equivalence"></a>

#### (i) Equivalence

Keep the spaces $\mathcal K_\beta,X_\beta$ of [Proposition 14.1.1](#proposition-large-angular-degrees-in-the-quotient-on-rotating-lines) for arbitrary circle probabilities $\beta$ and put $\mathcal Y_\beta=\mathcal K_\beta\ominus X_\beta$. Take $F=(F_1,\ldots,F_m)$ in the bidisk algebra with $\delta\le |F|\le1$ throughout the closed bidisk. For **each fixed** $F$ and every $c\ge0$ the following statements are equivalent, with the very same constant.

<a id="equation-finite-angular-duality-and-a-scalar-recurrence-equivalence"></a>

$$
\begin{array}{ll}
 {\rm (i)}&\displaystyle
   \sum_j\|P_{\mathcal Y_\beta}(F_j y)\|^2\ge c^2\|y\|^2
                 \quad(\beta\ {\rm arbitrary},\ y\in\mathcal Y_\beta),\\[2mm]
 {\rm (ii)}&\displaystyle
   \sum_j\| (M_{F_j}|X_\beta)^*x\|^2\ge c^2\|x\|^2
                 \quad(\beta\ {\rm arbitrary},\ x\in X_\beta).
 \end{array}
\tag{14.1.9}
$$

 Either can be tested on finite angular laws alone. In (ii), $c>0$ is equivalent to solvability $FG=f$ in $X_\beta^m$ with $\|G\|\le c^{-1}\|f\|$ for **every** $f\in X_\beta$. This follows by using $M_F^*(M_F M_F^*)^{-1}$ in one direction and duality in the other.

Take distinct nodes $t_i$, positive masses $b_i$ with sum one, $1\le i\le q,\ q\ge2$. Put

$$
P(t)=\prod_i(t-t_i),\quad
  c_i=(b_i\overline{P'(t_i)})^{-1},\quad
  Z=\sum_i b_i|c_i|^2,\qquad b_i^\circ=b_i|c_i|^2/Z .
$$

 The probability $\beta^\circ$ with these masses has the same nodes and the operation is an involution. For $\mathcal T_\lambda(L)=\bigoplus_{k=0}^L\zeta^k\mathcal P_k\subset X_\lambda$ there is an antiunitary

<a id="equation-finite-angular-duality-and-a-scalar-recurrence-equivalence-2"></a>

$$
J:\mathcal T_{\beta^\circ}(q-2)\longrightarrow\mathcal Y_\beta,
  \qquad (Jx)_n(t_i)=c_i\,\overline{x_{q-2-n}(t_i)}/\sqrt Z
              \quad(0\le n\le q-2),
\tag{14.1.10}
$$

 zero in higher degrees. Indeed $\sum_i t_i^l/P'(t_i)=0$ for $0\le l\le q-2$ by the leading coefficient of Lagrange interpolation. This gives orthogonality to $\mathcal P_n$, dimensions agree, and the norm is exact. For each symbol $f\in A$,

<a id="equation-finite-angular-duality-and-a-scalar-recurrence-equivalence-3"></a>

$$
P_{\mathcal Y_\beta} M_f J x
                    = J (M_f|X_{\beta^\circ})^* x .
\tag{14.1.11}
$$

 For a monomial $z^a w^b$ the left hand side takes degree $n-a-b$ to $n$, multiplying the input by $t^b$ before projection. Under [(14.1.10)](#equation-finite-angular-duality-and-a-scalar-recurrence-equivalence-2) this takes degree $k+a+b$ to $k=q-2-n$, multiplying by $t^{-b}$ before projection onto $\mathcal P_k$. Outside the range both formulas give zero. This proves the identity and linear combinations give the conjugation of scalar coefficients in the adjoint. Use uniform approximation for $f$. The truncation on the right is invariant for the adjoint.

In this correspondence the distance index of [(14.1.5)](#equation-angular-distance-from-the-analytic-interval-and-statement) has a second interpretation. With $k=q-2-n$, the preimage of $\mathcal L_{n,d}^\perp$ under the degree map is $t^d\mathcal P_{k-2d}$, taking negative subscripts to give zero. Orthogonality follows from the same interpolation formula, and dimensions agree. Thus $E_{n,d}$ corresponds to the difference between the ranges of $(zw)^{d-1}$ and $(zw)^d$ at degree $k$.

<a id="part-finite-angular-duality-and-a-scalar-the-two-passages-to-finite-laws"></a>

#### (ii) The two passages to finite laws

Given a probability $\beta$ one can match any finite list of its trigonometric moments exactly by a finite probability, by finite-dimensional convexity applied to the continuous moment curve. If the support has at least $q_0$ points, including moments up to order $q_0-1$ forces at least $q_0$ nodes by positivity of the Gram matrix of $1,\ldots,t^{q_0-1}$.

For (ii) it suffices to test vectors of degrees $\le L$. In those degrees the spaces and all monomial maps between them depend only on moments up to $L$, since the degrees at each output are at most $L$. Only Taylor coefficients up to $L$ enter the adjoint. For infinite support choose a matching law with at least $L+2$ points. For finite support a law with too few nodes can first be mixed with a small positive amount of Haar. To justify passage back even for singular Gram matrices, for a fixed polynomial $x$ of degrees up to $L$ write the norm on the right of the adjoint duality as the functional norm

$$
\sup_{\|g\|_{\lambda}\le1,\ g\in\mathcal T_\lambda(L)^m}
                   |\langle Fg,x\rangle_{\lambda}|.
$$

 For $\lambda=(1-\epsilon)\beta+\epsilon m_{\mathbb T}$ this is at most $\sqrt{1-\epsilon}\|(M_F|X_\beta^m)^*x\|_\beta+  \sqrt\epsilon\|x\|_{m_{\mathbb T}}$ by testing the two summands. The notation here denotes the row adjoint. Also $\|x\|_\lambda\to\|x\|_\beta$. Thus even the estimates just on truncations up to number of nodes minus two suffice. By [(14.1.11)](#equation-finite-angular-duality-and-a-scalar-recurrence-equivalence-3) this proves (i) implies (ii) starting from (i) for finite laws.

Conversely (ii) gives (i) on all finite laws by [(14.1.11)](#equation-finite-angular-duality-and-a-scalar-recurrence-equivalence-3), including the trivial one-point case. For arbitrary $\beta$, approximate $y\in\mathcal Y_\beta$ by finite sums of Laurent polynomials in $t$ times nonnegative powers of $\zeta$, projected off $X_\beta$. These are still of that same form. For such a vector and polynomial symbols, take enough matched moments to reproduce all its norms, orthogonality and the projection norms for all the products. This is possible because the projections in each of finitely many degrees are distances to a fixed finite list of monomials, determined by their joint Gram matrices even with dependencies. For general $F$, first choose polynomial symbols uniformly within $\eta$ in row norm. Use (i) for the original $F$ on the finite law and lose at most $2\eta\|y\|$ in returning to $\beta$ in the norm inequality. Let $\eta\downarrow0$ and use density. No gap assumption on the approximating polynomials is needed.

<a id="part-finite-angular-duality-and-a-scalar-scalar-parameters"></a>

#### (iii) Scalar parameters

Here is an independent description of the truncated tests in (ii). Use a law with at least $L+1$ support points and write $p_j$ for the orthonormal polynomial of degree $j\le L$ with positive leading coefficient. Put $p_j^*(t)=t^j\overline{p_j(t)}$ on the circle. This star on polynomials is reversal. In the two-dimensional space $\mathcal C_j=\mathcal P_j\ominus t\mathcal P_{j-2}$ the two pairs $(p_{j-1}^*,p_j)$ and $(p_j^*,t p_{j-1})$ are orthonormal bases for $j\ge1$. Use the inner product linear in its first slot. With $\alpha_j=\langle t p_{j-1},p_{j-1}^*\rangle,\ \rho_j=\sqrt{1-|\alpha_j|^2}$ we have $\rho_j>0$ and

<a id="equation-finite-angular-duality-and-a-scalar-recurrence-scalar-parameters"></a>

$$
t p_{j-1}=\alpha_j p_{j-1}^*+\rho_j p_j,\qquad
 p_j^*=\rho_j p_{j-1}^*-\overline{\alpha_j}p_j .
\tag{14.1.12}
$$

 Indeed the leading coefficient fixes the positive sign, and reversal of the first equation gives the second. Take $\mathcal C_0=\mathbb C$. Each $\mathcal P_n$ decomposes orthogonally as $\bigoplus_{0\le d\le n/2}t^d\mathcal C_{n-2d}$. Dropping $\zeta^n$ in this notation, the two forward maps from $j=n-2d\ge1$ send

<a id="equation-finite-angular-duality-and-a-scalar-recurrence-scalar-parameters-2"></a>

$$
\begin{array}{lll}
 z:& t^d p_j^*\longmapsto t^d p_j^*\ \text{in }t^d\mathcal C_{j+1},
      &t^{d+1}p_{j-1}\longmapsto t^{d+1}p_{j-1}\
                           \text{in }t^{d+1}\mathcal C_{j-1},\\
 w:& t^d p_j\longmapsto t^{d+1}p_j\ \text{in }t^d\mathcal C_{j+1},
      &t^d p_{j-1}^*\longmapsto t^{d+1}p_{j-1}^*\
                           \text{in }t^{d+1}\mathcal C_{j-1}.
\end{array}
\tag{14.1.13}
$$

 At $j=0$ use the first arrow of each line for $p_0=p_0^*=1$. At top degree $L$ truncate forward maps to zero. These rules follow by multiplication, giving a second check of the two adjacent possibilities for a monomial step. Both actions use the **same** parameters.

Every list $\alpha_1,\ldots,\alpha_L$ in the open unit disk occurs. Start with zeroth moment one. Given moments through $j-1$ and a positive definite Gram matrix, $\langle t p_{j-1},p_{j-1}^*\rangle$ is affine in the new moment $\int t^j$ with positive nonzero coefficient (square of the preceding leading coefficient). Set it to $\alpha_j$ and take the conjugate negative moment. The new Hermitian form is positive definite because $t p_{j-1}$ has norm one by the old moments, is orthogonal to $t\mathcal P_{j-2}$, and has overlap of modulus less than one with the remaining unit vector $p_{j-1}^*$ of $\mathcal P_{j-1}$. At the end extend the isometry $p\mapsto tp$ from $\mathcal P_{L-1}$ into $\mathcal P_L$ to a unitary there, and take its spectral measure at 1. This realizes all prescribed moments by the first $L$ powers. In particular independence of length and all these scalar parameters would be required for a uniform bound.

The finite reversal gives no such bound on its own. One can ask whether [(14.1.12)](#equation-finite-angular-duality-and-a-scalar-recurrence-scalar-parameters) permits nonzero parameters at very widely spaced degrees without a cost for every passage between them.

<a id="proposition-exact-division-on-intervals-of-the-angular-recurrence"></a>

### Proposition 14.1.4. Exact division on intervals of the angular recurrence

We give uniform adjoint bounds in [(14.1.9)](#equation-finite-angular-duality-and-a-scalar-recurrence-equivalence)(ii) for a restricted family. They hold for every right hand side and all fixed row lengths. The size of a large change in a single scalar parameter costs nothing in the estimates below.

<a id="part-exact-division-on-intervals-of-the-statement"></a>

#### (i) Statement

Write $X=X_\beta=\bigoplus_{n\ge0}\zeta^n\mathcal P_n$, with $(z,w)=(\zeta,\zeta t)$ as in [Proposition 14.1.3](#proposition-finite-angular-duality-and-a-scalar-recurrence), and keep its parent row $F$, $m,\delta$, orthonormal polynomials and coefficients $\alpha_j$. Let $L$ be any nonnegative integer with at least $L+1$ support points. Partition $[0,L]$ in increasing order into $J$ consecutive nonempty integer intervals $I_i=[a_i,b_i]$. Put

<a id="equation-exact-division-on-intervals-of-the-angular-statement"></a>

$$
d_i=\log\frac{\sup_{|t|=1}|p_{b_i}^*(t)/p_{a_i}^*(t)|}
                  {\inf_{|t|=1}|p_{b_i}^*(t)/p_{a_i}^*(t)|}
       \le 2\sum_{j=a_i+1}^{b_i}\operatorname{arctanh}|\alpha_j|.
\tag{14.1.14}
$$

 There exists $C_0\ge2$ depending only on $m,\delta$ such that on all degrees through $L$,

<a id="equation-exact-division-on-intervals-of-the-angular-statement-2"></a>

$$
\boxed{\quad\|x\|\le C_0^J \exp\!\left(\sum_i d_i\right)
                \|(M_F|X^m)^*x\|,\qquad x\in\mathcal T_\beta(L).\quad}
\tag{14.1.15}
$$

 One can take an arbitrary uniform bound on the right hand constant along $L\to\infty$ for an infinite-support law. For a law with $q$ nodes one takes $L=q-1$ and adds at most one more factor $C_0$ to cover all degrees, also when $q=1$.

In particular, separate the list by starting a new interval at each $j$ with $|\alpha_j|>1/2$. The total cost is at most

<a id="equation-exact-division-on-intervals-of-the-angular-statement-3"></a>

$$
C \exp\!\left(C\sum_j|\alpha_j|\right),
\tag{14.1.16}
$$

 with the sum stopping at $q-1$ for $q$ nodes. This bound permits arbitrarily long gaps and arbitrarily large individual coefficients in the open disk. In particular any fixed number of nonzero coefficients suffices, with a constant depending on that number. By [(14.1.10)](#equation-finite-angular-duality-and-a-scalar-recurrence-equivalence-2)–[(14.1.11)](#equation-finite-angular-duality-and-a-scalar-recurrence-equivalence-3) the analogous quotient test on a finite law can use the coefficients of its **dual** law up to degree $q-2$. No equivalence of the two lists is needed.

<a id="part-exact-division-on-intervals-of-the-haar-division-and-an-auxiliary-contraction"></a>

#### (ii) Haar division and an auxiliary contraction

On product Haar $H^2(\mathbb D^2)$, the row multiplication operator has a right inverse of norm $K=K(m,\delta)\ge1$. For the precise input, [Lemma 22.1.3](fourier-projections-and-rectangles.md#lemma-two-one-variable-inverses), [(22.1.5)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses) gives bounded fields $H_z,H_w,B$ with $FH_z=FH_w=1,\ H_w-H_z=D B,\ D=\iota_F$, where the first two are analytic in their indicated variables and $B$ has no negative-negative coefficient. As in [Example 26.4.2(i)](ordered-weights-and-exponents.md#part-linear-division-cost-in-the-sector-improved-exponent-and-an-analytic-multiplier), for a polynomial $f$ use

$$
f H_z +D P_{<0}^w(fB)= f H_w-D P_{\ge0}^w(fB).
$$

 This is analytic in both variables by the two expressions. The pairing is $f$ by $D^2=0$, and orthogonal projection gives the norm estimate. Extend by density. This input also applies to the row $F(\zeta,\zeta u)$ since it has the same bounds on the closed bidisk. Tensoring with a Hilbert space does not change this right inverse bound.

Consequently on $H^2_\zeta(V)$ the row $F(\zeta I,\zeta T)$ has a right inverse of norm $\le K$ for any finite-dimensional contraction $T$ with no unimodular eigenvalues. Indeed $T^{*k}\to0$, and

$$
Jv=\sum_{k\ge0}u^k (I-TT^*)^{1/2} T^{*k}v
$$

 embeds $V$ isometrically in $H^2_u(V)$ by telescoping, with $J T^*=M_u^* J$. Apply the adjoint lower bound to the embedded vectors for $F(\zeta,\zeta u)$ and use the intertwining, first for polynomials and then by uniform approximation. This gives the row lower bound and hence the claimed inverse. Truncation to an initial interval of the $\zeta$ degrees preserves the lower bound for the adjoint by invariance. A unitary $T$ can also be used by diagonalization and disk division, increasing $K$ once.

<a id="part-exact-division-on-intervals-of-the-a-tail-with-zero-later-parameters"></a>

#### (iii) A tail with zero later parameters

For a law whose polynomials satisfy

<a id="equation-exact-division-on-intervals-of-the-angular-a-tail-with-zero-later-parameters"></a>

$$
p_{a+k}=t^k p_a\qquad(k\ge0),
\tag{14.1.17}
$$

 the tail $X_{\ge a}$ is invariant for both coordinates. It contains the joint invariant subspace

$$
\bigoplus_{n\ge a}\zeta^n p_a\mathcal P_{n-a}
$$

 isometrically equivalent to product Haar $H^2$ via multiplication by $\zeta^a p_a(t)$, by [(14.1.17)](#equation-exact-division-on-intervals-of-the-angular-a-tail-with-zero-later-parameters). The orthogonal complement within the tail is the fixed fiber $\mathcal P_{a-1}$ at each degree, zero if $a=0$. On this quotient the two coordinates act as $\zeta I,\zeta T$ after subtracting the degree $a$, with $T=P_{\mathcal P_{a-1}}M_t|\mathcal P_{a-1}$. This contraction has no unimodular eigenvalues. Otherwise a nonzero polynomial of degree at most $a-1$ would be supported at one point of the infinite support of this law, by equality in orthogonal projection. The quotient action for $F$ follows by invariance and polynomial approximation.

To solve on the whole tail, first solve the quotient component at cost $K$ times the target norm, lift by the orthogonal inclusion and subtract its pairing. This leaves a target in the invariant subspace of norm at most $1+K$ times the original, since row norm is at most one. Solve there at cost $K$. Total cost at most $K_1=2K+K^2$. This proof also works on $[a,b]$ by projecting the solution to that interval, because higher degrees have no effect on lower degrees.

<a id="part-exact-division-on-intervals-of-the-passing-to-actual-intervals"></a>

#### (iv) Passing to actual intervals

We give details of the moment extension used here. For $s=a$ or $s=b$, the measure

$$
d\lambda_s(t)=|p_s^*(t)|^{-2}\,dm(t)
$$

 is a probability with the same moments through order $s$ as $\beta$, and satisfies [(14.1.17)](#equation-exact-division-on-intervals-of-the-angular-a-tail-with-zero-later-parameters) with $a=s$. Indeed [(14.1.12)](#equation-finite-angular-duality-and-a-scalar-recurrence-scalar-parameters) gives

$$
\frac{p_j^*}{p_{j-1}^*}
      =\frac{1-\overline{\alpha_j}\,t p_{j-1}/p_{j-1}^*}{\rho_j}.
$$

 Starting at $p_0^*=1$, the denominator polynomials are zero-free on the closed disk and each $t p_{j-1}/p_{j-1}^*$ is analytic of boundary modulus one, by induction. This proves [(14.1.14)](#equation-exact-division-on-intervals-of-the-angular-statement). For $\lambda_s$, $p_s$ has norm one and is orthogonal to $1,\ldots,t^{s-1}$ by integrating $t^{s-j}/p_s^*$ for $j<s$. Descend using $t p_{j-1}=(p_j+\alpha_j p_j^*)/\rho_j$. If $p_j$ has norm one and the indicated orthogonality for degree $j$, this gives orthogonality of $p_{j-1}$ to degrees through $j-2$. For the norm use $\langle p_j,p_j^*\rangle=-\alpha_j$ from [(14.1.12)](#equation-finite-angular-duality-and-a-scalar-recurrence-scalar-parameters) and the degree of $p_{j-1}^*$. Thus all original polynomials through $s$ are orthonormal, including $p_0=1$, giving the claimed moments. The same integral shows $t^k p_s$ orthogonal to all lower degrees and of norm one for $k\ge0$.

On $[a,b]$, $\lambda_b$ therefore gives the exact same Hilbert norms and truncated multiplications as $\beta$. Use [Proposition 14.1.4(iii)](#part-exact-division-on-intervals-of-the-a-tail-with-zero-later-parameters) for $\lambda_a$. On changing the norms from $\lambda_a$ to $\lambda_b$ the inverse bound is multiplied by at most $\exp(d_i)$, by applying the supremum and inverse infimum of $|p_b^*/p_a^*|$ once each. Hence $K_i=K_1 e^{d_i}$ suffices for each diagonal block.

Now solve in increasing block order by correcting the remaining target on that block. The previously solved degrees stay solved. Each step increases the norm of the remaining target by at most a factor $1+K_i$ and adds to the column norm at most $K_i$ times the previous residual norm. The total cost is at most $\prod_i(1+K_i)-1\le(1+K_1)^J e^{\sum_i d_i}$ by telescoping. Duality gives [(14.1.15)](#equation-exact-division-on-intervals-of-the-angular-statement-2) with $C_0=1+K_1$. For a finite law the tail starting with degree $q$ has fixed fiber $L^2(\beta)$ since $\mathcal P_{q-1}$ is already the whole space. Use the unitary case of [Proposition 14.1.4(ii)](#part-exact-division-on-intervals-of-the-haar-division-and-an-auxiliary-contraction). For infinite support pass to the adjoint inequality on the dense union of initial degrees. Since $\#\{j:|\alpha_j|>1/2\}\le2\sum|\alpha_j|$ and $\operatorname{arctanh}(x)\le 2x$ for $0\le x\le1/2$, this proves [(14.1.16)](#equation-exact-division-on-intervals-of-the-angular-statement-3).

<a id="part-exact-division-on-intervals-of-the-scope-and-check"></a>

#### (v) Scope and check

For the density $P_r(t^k)=(1-r^2)/|1-r t^k|^2$, $k\ge1,\ 0\le r<1$, the first $k-1$ parameters vanish, $p_k=(t^k-r)/\sqrt{1-r^2}$, and [(14.1.17)](#equation-exact-division-on-intervals-of-the-angular-a-tail-with-zero-later-parameters) holds at $k$ by the integral above. Thus the constant is uniform in both $k,r$. For uniform measure on the $k$-th roots of unity, the head through $k-1$ agrees with Haar and the fixed-fiber tail works directly. These checks include $k=1$.

In contrast, for Haar plus a fixed point mass the nonzero parameters can have divergent absolute sum. Even the ratio $p_L^*/p_0^*$ can have unbounded oscillation in modulus. Thus the first missing estimate is how to use many changing degrees together when their effects are concentrated on a small set of angles. A useful test is division preserving a vanishing condition on the diagonal, followed by extension from one or more diagonals.

<a id="proposition-angular-interpolation-and-a-common-background-operator"></a>

### Proposition 14.1.5. Angular interpolation and a common background operator

We derive estimates for exact Hilbert division with many moving centers. The projection below acts in one coordinate at a time. We include the broad components in the background **before** dividing. There is no bound on its density independent of the number of centers.

<a id="part-angular-interpolation-and-a-common-background-data"></a>

#### (i) Data

Use normalized Haar and circular distance in turns. Take integers $n,D\ge1$, fixed $b\ge1$ integral and $B\ge1$, and a finite list of points $u_i\in\mathbb T$ with at most $b$ entries per equal half-open $n$-cell. Write $\pi_{u,T}$ for Poisson probability at $(1-1/T)u$ when $1\le T<\infty$, and for the unit mass at $u$ when $T=\infty$. For unit $v$ use the variable $s=w^D\bar v$. On $w$ take the lift, uniform over the $D$ roots at fixed $s$, of the measure

<a id="equation-angular-interpolation-and-a-common-background-operator-data"></a>

$$
m+\sum_i\nu_i,\qquad \nu_i=\int_{[1,\infty]}
          \pi_{u_i,T}\,d\lambda_i(T),\qquad
                \|\lambda_i\|\le B/n,
\tag{14.1.18}
$$

 where $\lambda_i$ are positive. Split at $n$, calling the components $T\le n$ broad. Put $W(s)dm(s)=dm(s)+\sum_i\nu_i^{\rm broad}$ and $\sigma_i=\nu_i|_{\{T>n\}}$ in the sense of restricting the mixing measure, including the atoms. Use the same notation for lifts. Write $\mu=Wm+\sum_i\sigma_i$ on either circle when the variable is clear. The bounds below are uniform in $v,n,D$, the points and the assignments, with dependence on $b,B$ and any fixed indicated parameters.

<a id="part-angular-interpolation-and-a-common-background-background-and-low-frequencies"></a>

#### (ii) Background and low frequencies

On the $w$-circle the following hold with $P_+$ the nonnegative Fourier projection.

<a id="equation-angular-interpolation-and-a-common-background-operator-background-and-low-frequencies"></a>

$$
\begin{aligned}
   \|P_+ f\|_{Wm} &\le C\|f\|_{Wm},\\
   \|P_{[0,M)} f\|_{\mu} &\le C_A\|f\|_{Wm}
                \qquad(1\le M\le A nD).
\end{aligned}
\tag{14.1.19}
$$

 These are Hilbert norms and vector versions follow by summing. To see the first estimate begin in $s$. If $f=g+\overline h,\ g=P_+f,\ h(0)=0$, the two centered functions $g-g(a)$, $\overline{h-h(a)}$ are orthogonal for the Poisson law at $a$. Their cross product integrates to zero by analyticity. Hence

$$
\int |g|^2\,dP_a\le\int |f|^2\,dP_a+|g(a)|^2 .
$$

 For the points $a=(1-1/T)u_i,\ T\le n$, $|g(a)|\le C\inf_{x\in I_i} M_{\rm HL}g(x)$ with $I_i$ the $n$-cell containing $u_i$. Indeed its length is at most the radial depth and the Poisson bound follows by summing concentric doubled arcs. Thus the integrated extra term is at most $C bB\|g\|_2^2$ by the $L^2$ maximal inequality. Use $W\ge1$ and the unweighted projection. To lift to $w$, write a trigonometric polynomial as $\sum_{r=0}^{D-1}w^r f_r(s)$. Squared norms add on root averages and the mode $w^r s^l$ has nonnegative $w$ frequency exactly when $l\ge0$. Extend by density. Also $P_{[0,M)}=P_+-w^M P_+\bar w^M$ has the corresponding bound on $Wm$.

For the remaining measure on $s$, $\sum_i\sigma_i(I)\le C/n$ on every $n$-cell $I$. For the adjacent centers use the assigned mass. At distance $\asymp j/n,\ j\ge2$, the Poisson density for $T>n$ is at most $C n/j^2$, and atoms there have no contribution. Sum the bounds by cells. Consequently every polynomial $Q$ supported on an interval of length $\le(A+2)n$ satisfies

$$
\sum_i\int |Q|^2 d\sigma_i\le C_A\|Q\|_2^2.
$$

 Indeed modulate to start at zero and sum the cell suprema of $|Q|^2$ divided by $n$. This is at most the integral plus $n^{-1}$ times the total variation, controlled by Cauchy–Schwarz and differentiation of the polynomial. Lift by residues as above to get the second inequality of [(14.1.19)](#equation-angular-interpolation-and-a-common-background-operator-background-and-low-frequencies).

The useful comparison for the broad part is

<a id="equation-angular-interpolation-and-a-common-background-operator-background-and-low-frequencies-2"></a>

$$
W(s)\le C(1+n\,{\rm dist}(s,t))^2 W(t).
\tag{14.1.20}
$$

 Apply the triangle inequality to each Poisson denominator with radial depth at least $1/n$, then sum including the constant. For contrast take $n$ large and $u_i$ at distances $j/n,\ 1\le j\le n/4$, along the positive arc from 1 with $T=n/j$, mass $1/n$. Then $W(1)\ge c\sum_{j\le n/4}1/j$. Replacing $W$ throughout by a fixed multiple of Haar would fail even for this broad part.

<a id="part-angular-interpolation-and-a-common-background-interpolation-at-clusters"></a>

#### (iii) Interpolation at clusters

Partition the points into clusters $C_\ell$ of cardinality at most $2b$, diameter at most $1/n$, mutual distance at least $c_b/n$. Indeed join successive circular points at distances less than $1/(8bn)$. A chain of $2b+1$ points would be contained in an arc of length $1/(4n)$ meeting at most two cells. If the whole circle list connects with no gap, the same length and count bounds follow by taking a path. Repetitions can be kept together. Choose $a_\ell\in C_\ell$. For a fixed exponent $p\ge6$ we can find analytic polynomials $\chi_\ell(x)$ of degrees at most a common integer $L\le C_{b,p}n,\ L\ge n$, with

<a id="equation-angular-interpolation-and-a-common-background-operator-interpolation-at-clusters"></a>

$$
\begin{gathered}
  \chi_\ell(\bar u_i)=\mathbf 1_{\{u_i\in C_\ell\}},\\
  |\chi_\ell(\bar s)|+n^{-1}|\chi_\ell'(\bar s)|
         \le C_{b,p}(1+n\,{\rm dist}(s,a_\ell))^{-p}.
 \end{gathered}
\tag{14.1.21}
$$

 Here the derivative is the polynomial derivative. We require no lower bound on distances inside one cluster.

For a $c_b/n$-separated set $x_i$ use $K_j(x)=(M^{-1}\sum_{r=0}^{M-1}(\bar x_j x)^r)^{p+3}$ with integer $p$ (round up if necessary), $M=\lceil C_b' n\rceil$. The geometric sum and termwise derivative give

$$
|K_j(x)|+M^{-1}|K_j'(x)|
       \le C_p(1+M\,{\rm dist}(x,x_j))^{-p-2}.
$$

 For matrices use the maximum of column sums of absolute entries weighted by $(1+n\,{\rm dist}(x_i,x_j))^p$. This is a submultiplicative norm. The matrix $K_j(x_i)$ differs from identity by norm less than $1/2$ when $C_b'$ is sufficiently large depending also on $p$, by summing the separated off-diagonal bound (at most a bounded count per distance interval of length $c_b/n$). Its inverse has norm at most two. Combining the kernels with its columns gives exact cardinal polynomials with the decay of [(14.1.21)](#equation-angular-interpolation-and-a-common-background-operator-interpolation-at-clusters) around the desired point, by the triangle inequality for distance.

For any $u\in C_\ell$, color the points in all other clusters by their positions within a cluster, using at most $2b$ colors. Each color together with $u$ is separated. Multiply the cardinal polynomials for $\bar u$ on the conjugate sets over these colors (include a singleton set if no other points). The resulting $Q_u$ is one at $\bar u$, zero at every other cluster, and has the required localized bound there and globally around $u$. Now set $\chi_\ell=1-\prod_{u\in C_\ell}(1-Q_u)$. The cardinal values follow, and expanding the finite products or differentiating gives the decay and degree assertions.

Set $R(\bar s)=1-\sum_\ell \chi_\ell(\bar s)^2$, and let $\sigma_\ell'$ be the sum of the $\sigma_i$ in cluster $\ell$. The following are measure inequalities on $s$ and also for the root lifts:

<a id="equation-angular-interpolation-and-a-common-background-operator-interpolation-at-clusters-2"></a>

$$
\begin{aligned}
 |R|^2\sum_i\sigma_i &\le C m,\\
 \sum_\ell\left(\sum_{j\ne\ell}|\chi_j|^2\right)
                         \sigma_\ell' &\le C m .
 \end{aligned}
\tag{14.1.22}
$$

 The sums of absolute values of the masks and of their derivatives divided by $n$ are bounded by [(14.1.21)](#equation-angular-interpolation-and-a-common-background-operator-interpolation-at-clusters) and separation. At $u_i\in C_\ell$ the remainder and all other masks vanish. Hence their squared sizes, including the sum of squares in the second line, are at most $C\min(1,n^2{\rm dist}(s,u_i)^2)$. The atoms disappear. For $T>n$, the product of this factor with the Poisson density is at most $C n(1+n\,{\rm dist}(s,u_i))^{-2}$, also when the distance is much smaller than $1/n$. Sum with weights $\le B/n$ using the cell count. This proves [(14.1.22)](#equation-angular-interpolation-and-a-common-background-operator-interpolation-at-clusters-2).

Finally put $c_\ell=W(a_\ell)\ge1$. The bounds [(14.1.20)](#equation-angular-interpolation-and-a-common-background-operator-background-and-low-frequencies-2)–[(14.1.21)](#equation-angular-interpolation-and-a-common-background-operator-interpolation-at-clusters) imply

<a id="equation-angular-interpolation-and-a-common-background-operator-interpolation-at-clusters-3"></a>

$$
\sum_\ell c_\ell|\chi_\ell(\bar s)|^2\le C W(s),\qquad
        W(s)\sum_\ell|\chi_\ell(\bar s)|^2/c_\ell\le C .
\tag{14.1.23}
$$

 Thus the costs can be summed in either direction. Requiring only small, nonzero values of the other masks at an atom would not justify [(14.1.22)](#equation-angular-interpolation-and-a-common-background-operator-interpolation-at-clusters-2).

<a id="part-angular-interpolation-and-a-common-background-conditional-background-operator"></a>

#### (iv) Conditional background operator

Take $v=I(z)$ for a disk inner function (including a unimodular constant) and allow all the mixing measures in [(14.1.18)](#equation-angular-interpolation-and-a-common-background-operator-data) to depend measurably on $z$ with the same bounds. Let $z$ be Haar. For an algebra row $F$ with $\delta\le|F|\le1$ on the closed bidisk the linear operator

<a id="equation-angular-interpolation-and-a-common-background-operator-conditional-background-operator"></a>

$$
T_0 h=H_z h+\iota_F P^w_{<0}(B_0 h)
               =H_w h-\iota_F P^w_{\ge0}(B_0 h)
\tag{14.1.24}
$$

 uses the fields of [Lemma 22.1.3](fourier-projections-and-rectangles.md#lemma-two-one-variable-inverses), [(22.1.5)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses), denoting its bivector by $B_0$. As verified in [Proposition 14.1.4(ii)](#part-exact-division-on-intervals-of-the-haar-division-and-an-auxiliary-contraction), it takes product Hardy inputs to product Hardy columns with $F T_0 h=h$. The output is bounded as a map on $L^2(Wm)$ on each fiber for almost every $z$, uniformly in all assignments, by the first line of [(14.1.19)](#equation-angular-interpolation-and-a-common-background-operator-background-and-low-frequencies) and the bounded fields. Its first $M\le A nD$ coefficients in $w$ have the same bound into $L^2(\mu)$ by the second line. These statements concern product Hardy inputs and the specified polynomial traces for the low part. They do not assign arbitrary singular traces to $T_0 h$. One possibility is to solve the remaining target by the cluster operators of [Proposition 11.5.8](semigroup-curves-and-concentrated-measures.md#proposition-a-common-exact-hardy-solution-for-every-width-at-finitely) without losing the analytic $w$-powers.

<a id="section-common-exact-division-and-gluing"></a>

## 14.2. Common exact division and gluing

The gluing argument for disjoint arcs uses local operators on their full spaces and a positive background. Projecting differences preserves information about the equation that would be lost by projecting the local solutions separately. Local scales can be unequal.

<a id="proposition-exact-common-division-at-many-rotating-centers"></a>

### Proposition 14.2.1. Exact common division at many rotating centers

This uses [Proposition 14.1.5](#proposition-angular-interpolation-and-a-common-background-operator) and the simultaneous operators of [(11.5.38)](semigroup-curves-and-concentrated-measures.md#equation-a-common-exact-hardy-solution-for-every-the-class-and-the-estimates-2)–[(11.5.45)](semigroup-curves-and-concentrated-measures.md#equation-a-common-exact-hardy-solution-for-every-general-row-and-compatibility). It gives **exact** division for every Hardy target on this class, with a Haar background. Neither a bound for an unrestricted number of scales of center packing nor a supremum-norm bound for the inverse is claimed.

<a id="part-exact-common-division-at-many-rotating-result"></a>

#### (i) Result

Take integers $n,D\ge1$, a disk inner function $I$ (unimodular constants allowed), $u_i\in\mathbb T$ with at most $b$ entries per equal $n$-cell, and $B,b\ge1$. Use normalized Haar $m$. At each first boundary point $z$ use the coordinate $s=w^D\overline{I(z)}$ and the measures $\mu_z$ of [(14.1.18)](#equation-angular-interpolation-and-a-common-background-operator-data), lifted uniformly to the $D$ roots. Thus each fiber has a Haar background of mass one and at each $u_i$ an arbitrary mixture of Poisson laws including an atom, with total mass there at most $B/n$. For example $I(z)=z,\ D=1$ includes a positive background and many rotating lines. Write

$$
d\mu=dm(z)d\mu_z(w),\qquad
          X_\mu=\overline{A(\mathbb D^2)}^{L^2(\mu)} .
$$

 Take all measurable assignments, including dependence on $z$, without any moment hypothesis. For an algebra row $F$ of length $m_0$ and closed-bidisk bounds $\delta\le|F|\le1$, there is a **common** linear division operator on algebra targets such that

<a id="equation-exact-common-division-at-many-rotating-centers-result"></a>

$$
\boxed{\quad F T h=h,\qquad
     \|(Th)(z,\cdot)\|_{\mu_z}\le C\|h(z,\cdot)\|_{\mu_z}
   \quad\text{for a.e. }z\text{ and all assignments at that point}.\quad}
\tag{14.2.1}
$$

 Here $C=C(m_0,\delta,b,B)$ is independent of $I,n,D$, the number, spacing and widths of centers, and the assignments. A fixed target has a single product Hardy representative and traces on all the specified graphs. The column is in the completion of the algebra under $\sup_\mu\|\,\cdot\,\|_\mu$. Each map extends by continuity to $X_\mu$ at the same cost. On the simultaneous completion it has compatible extensions. These statements retain a Haar term on **both** sides. A target of norm one for a measure without the background need not have bounded Haar norm.

<a id="part-exact-common-division-at-many-rotating-local-input"></a>

#### (ii) Local input

Partition into clusters $C_\ell$ by [Proposition 14.1.5(iii)](#part-angular-interpolation-and-a-common-background-interpolation-at-clusters). For each cluster use the operator $T_\ell$ of [Proposition 11.5.8](semigroup-curves-and-concentrated-measures.md#proposition-a-common-exact-hardy-solution-for-every-width-at-finitely) with the at most $2b$ Schur functions $q_i(z)=u_i I(z)$ there, and root power $D$. On polynomial targets it solves exactly and has the following pointwise estimates with the same representative, for a.e. $z$:

<a id="equation-exact-common-division-at-many-rotating-centers-local-input"></a>

$$
\|T_\ell f\|_{m} \le C\|f\|_{m},\qquad
 \|T_\ell f\|_{\pi_{u_i,T}}\le C\|f\|_{\pi_{u_i,T}}
                     \quad(u_i\in C_\ell,\ 1\le T\le\infty).
\tag{14.2.2}
$$

 The measures in the last expression are the uniform lifts on $w$. [Proposition 11.5.8](semigroup-curves-and-concentrated-measures.md#proposition-a-common-exact-hardy-solution-for-every-width-at-finitely) permits arbitrary mixtures. Only single graph components and Haar are used here.

We detail the dependence on that input. In [Proposition 11.5.8(iii)](semigroup-curves-and-concentrated-measures.md#part-a-common-exact-hardy-solution-for-polynomial-row-and-target) for a polynomial row the matrices from [Theorem 30.3.1](cyclic-and-branched-covers.md#theorem-uniform-matrix-inverses-on-branched-covers) invert the grouped row $F(z,S_D(q_i(z)))$ analytically in $z$ with a uniform column norm. No commutation of those inverses with the cyclic shift is used. For a constant unimodular $q_i$ use the finite Fourier basis and disk inverses. After multiplication by the accumulated factors $w^D-q_i$, [(11.5.43)](semigroup-curves-and-concentrated-measures.md#equation-a-common-exact-hardy-solution-for-every-polynomial-row-and-target) is an estimate of root mean squares at fixed $z,w^D$, by the unitary root representation. The final product operator in [(11.5.44)](semigroup-curves-and-concentrated-measures.md#equation-a-common-exact-hardy-solution-for-every-polynomial-row-and-target-2) uses [(11.5.8)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-a-smooth-replacement-for-a-negative)–[(11.5.13)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-division), which bounds products of a fixed number of squared differences, uniformly in their degrees. The mixed differences there divide into shifts at most the input frequency plus one, controlled by differentiating the smooth amplitude, and a larger shift removed by induction with cost at most two from its coefficient weight. The passage through [(11.5.10)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-weighted-estimates) uses decreasing weights. For the single Poisson law here use [(11.5.41)](semigroup-curves-and-concentrated-measures.md#equation-a-common-exact-hardy-solution-for-every-a-positive-factor-identity-up-to-2) with boundary center, so the resulting positive sum still uses at most $2b$ factors. The last term vanishes on the graph, with convergence in the common norm by [(11.5.42)](semigroup-curves-and-concentrated-measures.md#equation-a-common-exact-hardy-solution-for-every-a-positive-factor-identity-up-to-3). The Neumann correction [(11.5.45)](semigroup-curves-and-concentrated-measures.md#equation-a-common-exact-hardy-solution-for-every-general-row-and-compatibility) for the actual row uses a polynomial approximation at fixed slack determined only by the bound for $2b$ factors. Thus [(14.2.2)](#equation-exact-common-division-at-many-rotating-centers-local-input) uses the **fiber estimates for general inputs** in [Proposition 11.5.8(iii)](semigroup-curves-and-concentrated-measures.md#part-a-common-exact-hardy-solution-for-polynomial-row-and-target)–[Proposition 11.5.8(iv)](semigroup-curves-and-concentrated-measures.md#part-a-common-exact-hardy-solution-for-general-row-and-compatibility), not merely the constant-target assertion [(11.5.39)](semigroup-curves-and-concentrated-measures.md#equation-a-common-exact-hardy-solution-for-every-the-class-and-the-estimates-3).

We also need [(14.2.2)](#equation-exact-common-division-at-many-rotating-centers-local-input) on finite sums of products of $H^2_z$ functions and algebra functions, including analytic polynomials in $w$ with $H^2_z$ coefficients. Such sums admit polynomial approximation in $L^2_z(C(\mathbb T_w))$. For a fixed input of this kind take approximants with summable differences in that norm. Their output differences are summable in the simultaneous completion of the cluster by [(14.2.2)](#equation-exact-common-division-at-many-rotating-centers-local-input), and for almost every $z$ they converge in each fiber norm with the same estimates, by summability of the input suprema there. The limit in Haar gives the representative for all finite widths by absolute continuity, and the values on the finite list of graphs are the graph limits. This proves the indicated extension. Multiplication by a fixed bounded analytic coefficient of $z$ in an input of this type preserves the class.

<a id="part-exact-common-division-at-many-rotating-the-formula"></a>

#### (iii) The formula

Take the polynomials $\chi_\ell$ and $L$ in [(14.1.21)](#equation-angular-interpolation-and-a-common-background-operator-interpolation-at-clusters). Put

<a id="equation-exact-common-division-at-many-rotating-centers-the-formula"></a>

$$
\begin{aligned}
       P_\ell(z,w)&=w^{LD}\chi_\ell(I(z)/w^D),\\
       M&=2LD,\qquad P_0=w^M-\sum_\ell P_\ell^2 .
 \end{aligned}
\tag{14.2.3}
$$

 Use positive indices for clusters. These are physical polynomials in $w$ with bounded analytic coefficients in $z$, since the powers fully cancel. Their moduli on each torus fiber equal those of the masks and of the remainder $R$ of [Proposition 14.1.5](#proposition-angular-interpolation-and-a-common-background-operator). For $h\in A$ let

<a id="equation-exact-common-division-at-many-rotating-centers-the-formula-2"></a>

$$
V_< = P^w_{[0,M)} T_0 h,\qquad r=w^{-M}(h-F V_<),
\tag{14.2.4}
$$

 where $T_0$ is [(14.1.24)](#equation-angular-interpolation-and-a-common-background-operator-conditional-background-operator). The identity $h=F T_0 h$ in product Hardy space shows that the numerator has its first $M$ coefficients zero. In particular $r$ is analytic. It is also of the input class in [Proposition 14.2.1(ii)](#part-exact-common-division-at-many-rotating-local-input). Indeed for $g\in A$ its $M$-th backward shift in $w$ lies in $A$, by subtracting the initial Taylor polynomial and dividing by $w^M$, or by boundedness for fixed $M$ on polynomial approximations. Apply that shift to $h$ and to each of the finitely many products $w^j F_l$ multiplied by the corresponding $H^2_z$ coefficient of $V_<$. Thus [(14.2.4)](#equation-exact-common-division-at-many-rotating-centers-the-formula-2) holds for all $w$ at almost every $z$, including the graph values. By [(14.1.19)](#equation-angular-interpolation-and-a-common-background-operator-background-and-low-frequencies), [(14.1.24)](#equation-angular-interpolation-and-a-common-background-operator-conditional-background-operator) and $|F|\le1$,

<a id="equation-exact-common-division-at-many-rotating-centers-the-formula-3"></a>

$$
\|V_<\|_{\mu_z}+\|r\|_{\mu_z}\le C\|h\|_{\mu_z}.
\tag{14.2.5}
$$

 This argument produces a divisible residual regardless of how the target is distributed among the two coordinate frequencies.

Use

<a id="equation-exact-common-division-at-many-rotating-centers-the-formula-4"></a>

$$
\boxed{\quad
       T h= V_< + P_0 T_0 r+
                  \sum_\ell P_\ell T_\ell (P_\ell r).\quad}
\tag{14.2.6}
$$

 In product Hardy space the pairing is $FV_<+w^M r=h$. For a graph point in cluster $\ell$, take the remainder term and all other cluster terms to be zero. The same equation follows there from $P_\ell^2=w^M$ at the point and [(14.2.2)](#equation-exact-common-division-at-many-rotating-centers-local-input). All multipliers are taken at the actual boundary argument. The same row occurs in every solve.

<a id="part-exact-common-division-at-many-rotating-the-summation"></a>

#### (iv) The summation

Work on one good $z$-fiber and use the notation of [Proposition 14.1.5](#proposition-angular-interpolation-and-a-common-background-operator). All quantities below except the fixed operators may be tested at arbitrary assignments there. The background term has

$$
\|P_0 T_0 r\|_\mu^2
                     \le C\|T_0 r\|_{Wm}^2\le C\|r\|_{Wm}^2
$$

 by [(14.1.22)](#equation-angular-interpolation-and-a-common-background-operator-interpolation-at-clusters-2), boundedness of the remainder and $W\ge1$; here $\mu$ in fiber estimates means $\mu_z$. Put $g_\ell=T_\ell(P_\ell r)$, $c_\ell=W(a_\ell)$. By [(14.2.2)](#equation-exact-common-division-at-many-rotating-centers-local-input) on Haar and on the designated cluster,

<a id="equation-exact-common-division-at-many-rotating-centers-the-summation"></a>

$$
\begin{aligned}
 \sum_\ell\big(c_\ell\|g_\ell\|_m^2+
                    \|g_\ell\|_{\sigma_\ell'}^2\big)
 &\le C\sum_\ell\big(c_\ell\|P_\ell r\|_m^2+
                    \|P_\ell r\|_{\sigma_\ell'}^2\big)\\
 &\le C\|r\|_\mu^2 .
 \end{aligned}
\tag{14.2.7}
$$

 The second line uses [(14.1.23)](#equation-angular-interpolation-and-a-common-background-operator-interpolation-at-clusters-3) for the Haar inputs and uniform mask bounds on each designated cluster. In the output, by weighted Cauchy–Schwarz and [(14.1.23)](#equation-angular-interpolation-and-a-common-background-operator-interpolation-at-clusters-3),

$$
W\left|\sum_\ell P_\ell g_\ell\right|^2
                      \le C\sum_\ell c_\ell |g_\ell|^2 .
$$

 For each $\sigma_\ell'$ retain the $\ell$-th term separately and bound the squared norm of the other terms pointwise by

$$
\left(\sum_{j\ne\ell}|P_j|^2\right)
                                      \sum_j|g_j|^2 .
$$

 On the atoms the other terms have specified zero values. Integrating and summing uses [(14.1.22)](#equation-angular-interpolation-and-a-common-background-operator-interpolation-at-clusters-2), paying at most $C\sum_j\|g_j\|_m^2$. The designated terms are already paid in [(14.2.7)](#equation-exact-common-division-at-many-rotating-centers-the-summation). Together with [(14.2.5)](#equation-exact-common-division-at-many-rotating-centers-the-formula-3) this proves [(14.2.1)](#equation-exact-common-division-at-many-rotating-centers-result), with no factor from the number of clusters.

<a id="part-exact-common-division-at-many-rotating-verification-of-the-simultaneous-closure"></a>

#### (v) Verification of the simultaneous closure

For fixed finite data the broad part satisfies $W\le C_{b,B} n$ for all assignments. The map $u\mapsto P_0 u$ from product Hardy space into the simultaneous completion is bounded for these data by [(14.1.22)](#equation-angular-interpolation-and-a-common-background-operator-interpolation-at-clusters-2) and this broad bound. Indeed first use polynomial $u$, approximating the finitely many $H^\infty_z$ coefficients of the product by polynomials in $H^2_z$. The uniform fiber masses make this an approximation in the required norm. Then use product Hardy convergence. Its graph traces are zero. In the same way $u\mapsto P_\ell u$ acts from the completion of [Proposition 11.5.8](semigroup-curves-and-concentrated-measures.md#proposition-a-common-exact-hardy-solution-for-every-width-at-finitely) for cluster $\ell$ to the full one. The costs on its own cluster follow from the local norm, the costs on all other narrow components from [(14.1.22)](#equation-angular-interpolation-and-a-common-background-operator-interpolation-at-clusters-2), and the remaining cost from Haar with the individual broad bound. Apply first to approximating polynomials, then pass to the limit. The zero values chosen on other graphs in [Proposition 14.2.1(iii)](#part-exact-common-division-at-many-rotating-the-formula) are therefore forced by these limits. These arguments also cover $V_<$ directly. The individual broad bound is used only to identify the closure, never to estimate the norm in [(14.2.1)](#equation-exact-common-division-at-many-rotating-centers-result).

This proves the claimed compatibility on algebra targets and extension by completion. In particular $h=1$ has an exact solution at uniformly bounded Hilbert cost, since every fiber mass is at most $1+bB$, and can be approximated by algebra columns simultaneously in the indicated norms. No uniform supremum budget for those approximants is implicit.

<a id="part-exact-common-division-at-many-rotating-remaining-restriction"></a>

#### (vi) Remaining restriction

The mass and packing use one value of $n$ and the center functions are constant rotations of the same $I$. If arbitrary inner functions replace those rotations, polynomial interpolation with coefficients analytic in $z$ need not be possible. For example two graphs meeting at an interior point with nonzero second coordinate cannot take the distinct prescribed values of [(14.2.3)](#equation-exact-common-division-at-many-rotating-centers-the-formula) there by analytic continuation. For several packing scales a higher delay can also destroy the low-frequency sampling bound at earlier scales. One possibility is to keep the earlier graphs exactly solved while adding later scales, or to choose different cutoffs at the different centers.

For the collision test take $D=1,\ 0<a<1$ and the two functions $q_1(z)=(a+z)/(1+az),\ q_2(z)=(a-z)/(1-az)$. Their boundary values are separated by a positive constant by injectivity of the automorphism and compactness. If an analytic polynomial in $w$ with bounded analytic coefficients of $z$ took the value $q_1^{LD}$ at the first graph and zero at the second a.e. on the boundary, the same identities in $z$ would hold inside. At $z=0$ they contradict $a^{LD}>0$. This only rules out that interpolation step. The two graphs themselves are within [Proposition 11.5.8](semigroup-curves-and-concentrated-measures.md#proposition-a-common-exact-hardy-solution-for-every-width-at-finitely).

<a id="proposition-exact-division-with-different-resolution-thresholds-at-the-angles"></a>

### Proposition 14.2.2. Exact division with different resolution thresholds at the angles

Here the directions need not have the same packing scale as in [Proposition 14.2.1](#proposition-exact-common-division-at-many-rotating-centers). They are atomic in the angular variable. There can be infinitely many scales. We work with the total degree for a common inner function instead of the $w$-degree alone.

<a id="part-exact-division-with-different-resolution-thresholds-law-and-result"></a>

#### (i) Law and result

Use fixed $m,\delta$, $F\in A(\mathbb D^2)^{1\times m}$, $\delta\le |F|\le1$ on the closed bidisk, $D\ge1$ integral and a nonconstant disk inner function $I(z)$. Let $x_i$ be distinct points of the circle, finite or countable, with thresholds $N_i\ge1$ integral and masses $a_i>0$. Use distance and lengths in turns. Require fixed $c>0,\ B\ge1$ with

<a id="equation-exact-division-with-different-resolution-thresholds-at-law-and-result"></a>

$$
\begin{aligned}
  {\rm dist}(x_i,x_j)&\ge c/\max(N_i,N_j) \quad(i\ne j),\\
  \sum_{\{i:N_i>n,\ x_i\in J\}}a_i&\le B/(n+1)
          \quad(n\ge0,\ |J|=1/(n+1)).
 \end{aligned}
\tag{14.2.8}
$$

 In particular $\sum a_i\le B$. Let $z$ have normalized Haar measure. On each fiber add to Haar in $w$ mass $b_i(z)$ uniformly over the $D$ roots of $w^D=x_i I(z)$, where $0\le b_i(z)\le a_i$ are arbitrary measurable functions. Call the resulting positive measure $\mu_b$, and $X_b$ the closure of the bidisk algebra in its $L^2$ space.

For any scalar algebra target $h$ there is a common solution with

<a id="equation-exact-division-with-different-resolution-thresholds-at-law-and-result-2"></a>

$$
F G=h,\qquad G\in X_a^m,\qquad
       \|G\|_{\mu_b}\le C_{m,\delta,c,B}\|h\|_{\mu_b}
                   \quad\text{for every assignment }b .
\tag{14.2.9}
$$

 Use the natural map of $X_a$ to $X_b$. The choice is linear on targets and extends to each completion. It also works for the Koszul differential $\partial=\iota_F$ in every degree on cycles, with the corresponding exterior norms. In particular this is an exact bound on all right hand sides uniformly over arbitrarily many different threshold sizes. There is no pointwise-in-$z$ bound asserted here. The constant inner case is a product for constant assignments and is omitted.

<a id="part-exact-division-with-different-resolution-thresholds-total-degree-and-graph-values"></a>

#### (ii) Total degree and graph values

Write $E=H^2_z\ominus I H^2_z$. Use $H^2_z=\bigoplus_{n\ge0}I^n E$, since the intersection of $I^n H^2_z$ is zero by interior evaluation. For exterior degree $j$ use $V=E\otimes\mathbb C^D\otimes\bigwedge^j\mathbb C^m$. At $w^D=x I(z)$ take the coefficients of $1,w,\ldots,w^{D-1}$ as a column. Root averages are exactly Euclidean squared norms. Product Hardy space identifies with

<a id="equation-exact-division-with-different-resolution-thresholds-at-total-degree-and-graph-values"></a>

$$
\bigoplus_{n\ge0} \mathcal P_n(V),\qquad
             \|g\|^2=\sum_n\int \|g_n(x)\|_V^2\,dm(x),
\tag{14.2.10}
$$

 where $\mathcal P_n(V)$ consists of analytic polynomials of degree $\le n$ and $m$ in integrals denotes normalized Haar. In fact a term $I^{n-k}w^{Dk+r}e(z)$ corresponds to $I^n w^r x^k e(z)$ for $0\le k\le n,\ 0\le r<D,\ e\in E$. The orthogonality can be checked before the substitution by grouping $w$-powers. See also [Proposition 12.4.1(ii)](porous-direction-sets.md#part-exact-division-on-a-porous-set-an-exact-ambient-inverse-with-well-controlled-partial-sums). For any fixed finite angular measure $\beta$ independent of $z$, the identical description holds with angular norm $L^2(\beta)$ in place of Haar and with polynomial images taken modulo null vectors. Indeed each finite term is approximated by approximating its $z$-coefficient in $H^2_z$, and each bidisk polynomial is approximated by cutting its finitely many $z$-coefficients in the Wold expansion. This also describes $X_a$ by taking $\beta=m+\sum a_i\delta_{x_i}$.

For a general product Hardy vector $g$ define the formal evaluation $g(i)$ by the $I$-coefficients $g_n(x_i)$ with norm

$$
\|g(i)\|_-^2=\sum_{n\ge0}
                                    \|g_n(x_i)\|^2/(n+1).
$$

 This is at most $\|g\|^2$ by Cauchy–Schwarz in each polynomial. Every bounded analytic operator multiplier $A(z)$ between the finite coefficient spaces of the root and exterior variables acts on this completion with its same bound. It preserves $I^l H^2_z$, hence each prefix through degree $l-1$ of the product has norm bounded by $\|A\|_\infty$ times the corresponding input prefix norm. Sum these inequalities for squares with positive coefficients giving the decreasing weight $1/(n+1)$. It also preserves every lower degree bound. In particular

<a id="equation-exact-division-with-different-resolution-thresholds-at-total-degree-and-graph-values-2"></a>

$$
(\partial g)(i)=\partial_i g(i),\qquad
             \partial_i=\iota_{F(z,S_D(x_i I(z)))} .
\tag{14.2.11}
$$

 Here $S_D(y)$ is the cyclic shift with last weight $y$. For a polynomial this is just reduction modulo $w^D-x_i I$. Extend by density and uniform symbol approximation. These evaluations are not assumed to be in unweighted $H^2_z$. For inputs in $A$ they equal the ordinary root traces, by uniform approximation.

<a id="part-exact-division-with-different-resolution-thresholds-two-sampling-inequalities"></a>

#### (iii) Two sampling inequalities

Choose an integer $A$ sufficiently large depending only on $c$, and increase the thresholds to $l_i=A N_i$. At degree $n$ call $i$ active if $l_i\le n$. The inactive masses still satisfy the second inequality of [(14.2.8)](#equation-exact-division-with-different-resolution-thresholds-at-law-and-result) with $C A B$ by using $\lfloor n/A\rfloor$ and a containing arc. Thus for $p\in\mathcal P_n(V)$,

<a id="equation-exact-division-with-different-resolution-thresholds-at-two-sampling-inequalities"></a>

$$
\sum_{l_i>n}a_i\|p(x_i)\|^2+
       \frac1{n+1}\sum_{l_i\le n}\|p(x_i)\|^2\le C\|p\|_2^2.
\tag{14.2.12}
$$

 Indeed active directions are separated by $c A/n$ when present. Use the cell supremum argument in [Proposition 14.1.5(ii)](#part-angular-interpolation-and-a-common-background-background-and-low-frequencies) with $n+1$ cells for each measure. The variation proof works for Hilbert coefficients.

On the active set, all prescribed vectors $y_i\in V$ have an interpolant $p\in\mathcal P_n(V)$, linear in the data, satisfying

<a id="equation-exact-division-with-different-resolution-thresholds-at-two-sampling-inequalities-2"></a>

$$
\|p\|_2^2\le \frac{C}{n+1}
                                           \sum_{l_i\le n}\|y_i\|^2.
\tag{14.2.13}
$$

 To check this use translates of $(M^{-1}\sum_{j=0}^{M-1}x^j)^4$, $M=\lfloor n/4\rfloor+1$. Degree is $\le n$. Off-diagonal entries of the evaluation matrix have absolute row and column sums $\le C(cA)^{-4}<1/2$ by separation and the geometric sum, taking $A$ large. Invert by a Neumann series in the squared-sum norm. The synthesis bound follows since the absolute sums of the translates are bounded pointwise and each has first norm $\le C/(n+1)$. There is no interpolation at an inactive point.

<a id="part-exact-division-with-different-resolution-thresholds-the-correction"></a>

#### (iv) The correction

Start with an algebra cycle $h$ and use product Haar division to solve $\partial g=h,\ \|g\|\le C\|h\|_{m_2}$ by the linear construction of [Proposition 11.4.1(ii)](semigroup-curves-and-concentrated-measures.md#part-concentrated-densities-on-the-numerical-semigroup-fixed-peaks), using [(22.1.5)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses). For each $i$ take the bounded analytic homotopy $S_i(z)$ from [(11.4.7)](semigroup-curves-and-concentrated-measures.md#equation-concentrated-densities-on-the-numerical-semigroup-curves-the-graph-ideal-bound) for $p=x_i I$:

$$
\partial_i S_i+S_i\partial_i=1,\qquad \|S_i\|_\infty\le C_{m,\delta}.
$$

 This is an operator identity on all exterior degrees. It uses no commutation of individual entries of $S_i$ with $S_D$. For another derivation from [(11.4.65)](semigroup-curves-and-concentrated-measures.md#equation-division-modulo-a-polynomial-relation-in-the-2), take the linear relation $y-r x_i I(z)$ with $0<r<1$, evaluate there and take normal limits as $r\uparrow1$ at fixed $D$. The identity passes by uniform polynomial approximation of $F$ and the contraction inequality. The bound is independent of $D$.

Split $g(i)=g_{<i}+g_{\ge i}$ at $l_i$ in the $I$-degrees. Use $y(i)=S_i g_{\ge i}$. By [(14.2.12)](#equation-exact-division-with-different-resolution-thresholds-at-two-sampling-inequalities) and the weighted multiplier observation,

$$
\sum_i a_i\|g_{<i}\|_{H^2_z}^2\le C\|g\|^2,\qquad
 \sum_i\|y(i)\|_-^2\le C\sum_i\|g_{\ge i}\|_-^2\le C\|g\|^2.
$$

 The first $l_i$ coefficients of $y(i)$ vanish. At each degree use [(14.2.13)](#equation-exact-division-with-different-resolution-thresholds-at-two-sampling-inequalities-2) for the active values of $y(i)$. Assemble the interpolants as $Y$ by [(14.2.10)](#equation-exact-division-with-different-resolution-thresholds-at-total-degree-and-graph-values), setting zero when there is no active point. Then $\|Y\|\le C\|g\|$ and

<a id="equation-exact-division-with-different-resolution-thresholds-at-the-correction"></a>

$$
Y(i)=y(i)+e_i,\qquad
        \sum_i a_i\|e_i\|_{H^2_z}^2\le C\|Y\|^2,
\tag{14.2.14}
$$

 because the errors are entirely below $l_i$, where the first term of [(14.2.12)](#equation-exact-division-with-different-resolution-thresholds-at-two-sampling-inequalities) applies. It is important that only $Y$, not its product with the differential, needs this upper degree bound on the error.

Set $G=g-\partial Y$. In product Haar it has controlled norm and $\partial G=h$. At each angle, in the formal space, the homotopy gives

<a id="equation-exact-division-with-different-resolution-thresholds-at-the-correction-2"></a>

$$
\begin{aligned}
 G(i)&=g_{<i}+S_i\big(h(i)-\partial_i g_{<i}\big)-\partial_i e_i .
 \end{aligned}
\tag{14.2.15}
$$

 All terms on the right now belong to ordinary $H^2_z$. On multiplication by $\sqrt{b_i(z)}$, the homotopy and differential are pointwise bounded operators; use $a_i$ for the errors and $b_i$ for $h(i)$. By [(14.2.14)](#equation-exact-division-with-different-resolution-thresholds-at-the-correction) and the bound for $g_{<i}$,

$$
\sum_i\|\sqrt{b_i}G(i)\|_2^2
          \le C\|g\|^2+C\sum_i\|\sqrt{b_i}h(i)\|_2^2 .
$$

 In particular the bound for the constant envelopes $a_i$ places $G$ in $X_a$ by [(14.2.10)](#equation-exact-division-with-different-resolution-thresholds-at-total-degree-and-graph-values); one can truncate its total degrees there. This justifies all the traces simultaneously and proves [(14.2.9)](#equation-exact-division-with-different-resolution-thresholds-at-law-and-result-2). For density of algebra cycles in the cycle subspace of $X_b$, use any individual algebra inverse $H_*$ of the parent and project algebra approximants by $u\mapsto u-H_*\wedge\partial u$. This is bounded for the fixed parent and is identity on cycles. Its norm never enters the uniform estimate.

<a id="part-exact-division-with-different-resolution-thresholds-examples-and-limit"></a>

#### (v) Examples and limit

At levels $j\ge1$ take the odd multiples of $2^{-j}$ in turns, with $N_i=2^j,\ a_i=c_j2^{-j}$ there, $c_j>0,\ \sum c_j\le1$. The finer grid spacing bounds every distinct pair from below as in [(14.2.8)](#equation-exact-division-with-different-resolution-thresholds-at-law-and-result). For $2^j>n$, at most $1+2^j/(n+1)$ points of this level lie in an arc of length $1/(n+1)$. Summing proves the mass condition. Another example uses disjoint arcs of lengths $s_i$ centered at $x_i$, $a_i\le B s_i,\ N_i=\lceil 1/s_i\rceil$. For $n\ge1$, inactive arcs have length $<1/n$, so those meeting a given test arc fit inside a fixed dilation of it. This proves the conditions up to constants.

If two much closer points carry substantial separate mass, they cannot both be active at a coarse resolution, but keeping one inactive may violate the mass condition. For example if each mass is $1/2$, the inactive estimate just below its threshold forces $N_i\le2B$ for each point. This limitation is real for the proof even though two points are easy by [Proposition 11.5.8](semigroup-curves-and-concentrated-measures.md#proposition-a-common-exact-hardy-solution-for-every-width-at-finitely). The question is how to interpolate entire clusters using their own bounded division operators in place of point values, and how to pass from atoms to families with widths.

<a id="proposition-gluing-exact-division-on-disjoint-angular-arcs"></a>

### Proposition 14.2.3. Gluing exact division on disjoint angular arcs

The local laws in this result can be singular or continuous. We need local **operator** bounds on the whole space, and a positive background. The proof projects twice in the angular variable. One projection localizes the known solution and the other assembles lifts of the differences. Projecting the local solutions themselves would not preserve the equation.

<a id="part-gluing-exact-division-on-disjoint-angular-spaces-and-statement"></a>

#### (i) Spaces and statement

Use [Proposition 14.2.2(ii)](#part-exact-division-with-different-resolution-thresholds-total-degree-and-graph-values). Thus $I(z)$ is nonconstant inner, $w^D=x I(z)$ with uniform roots, $D\ge1$, and $z$ is Haar independently of the angular variable $x$. Use $m$ for normalized angular Haar, $\mathcal X(\lambda)$ for the closure of the bidisk algebra for the angular law $\lambda$, without requiring normalization. In particular $\mathcal X(m)$ is product Hardy space. Let $F$ be an algebra row of length $m_0$ with $\delta\le |F|\le1$ on the closed bidisk. Consider exact division $F G=h$ for arbitrary $h$ in the indicated space. The bound is the ratio of the norms there.

Take disjoint arcs $J_i$ of lengths $r_i\in(0,1]$, allowing shared endpoints, and write $tJ_i$ for the concentric arc of length $t r_i$ for $0<t<1$. Take positive angular measures

<a id="equation-gluing-exact-division-on-disjoint-angular-arcs-spaces-and-statement"></a>

$$
{\rm supp}\,\nu_i\subset \tfrac14 J_i,\qquad
                   \|\nu_i\|\le B r_i,\quad B\ge1 .
\tag{14.2.16}
$$

 Take $1\le W\le L$ a measurable weight with $L$ individually finite. Assume

<a id="equation-gluing-exact-division-on-disjoint-angular-arcs-spaces-and-statement-2"></a>

$$
\|P_+\|_{L^2(Wm)\to L^2(Wm)}\le A,\qquad
         c_i/A\le W\le A c_i\ \text{on }\tfrac34 J_i,
                   \qquad c_i\ge1,\quad A\ge1,
\tag{14.2.17}
$$

 using nonnegative projection on the angular circle. In particular one can take $W=1,\ c_i=A=1$. Suppose division for this row has norm at most $K\ge1$ on each $\mathcal X(m+c_i^{-1}\nu_i)$. Then

<a id="equation-gluing-exact-division-on-disjoint-angular-arcs-spaces-and-statement-3"></a>

$$
\boxed{\quad \text{division on }\mathcal X(\lambda),
        \quad\lambda=Wm+\sum_i\nu_i,\qquad
              \text{cost}\le C_{m_0,\delta,A,B}(1+K).\quad}
\tag{14.2.18}
$$

 There is no dependence on the number or relative lengths of the arcs, inner motion, root degree, or $L$. The same assertion holds for division of cycles in any fixed exterior degree if the local bounds are assumed in that degree. Empty local laws can be omitted. Countably many arcs are allowed.

<a id="part-gluing-exact-division-on-disjoint-angular-the-projection-estimate"></a>

#### (ii) The projection estimate

In the coordinates of [(14.2.10)](#equation-exact-division-with-different-resolution-thresholds-at-total-degree-and-graph-values), write

$$
\Pi=\bigoplus_{n\ge0}P_{[0,n]}^x
      :\bigoplus_{n\ge0}L^2_x(V)\longrightarrow
                       \bigoplus_{n\ge0}\mathcal P_n(V)
$$

 with the angular Fourier projections in Haar. Allow the appropriate Hilbert coefficient space in each exterior degree. In the norm with weight $W(x)$, its bound is $\le2A$ by the difference of two modulated nonnegative projections. Write $\chi_i$ for the indicator of $\tfrac34 J_i$. If $g$ is in product Hardy space and $b_i=\Pi(\chi_i g)$, then

<a id="equation-gluing-exact-division-on-disjoint-angular-arcs-the-projection-estimate"></a>

$$
\begin{aligned}
      \sum_i c_i\|b_i\|_{m}^2&\le A\|g\|_{Wm}^2,\\
      \sum_i\|b_i-g\|_{\nu_i}^2&\le C B\|g\|_m^2 .
 \end{aligned}
\tag{14.2.19}
$$

 The difference norms in the second line are taken by evaluating the finite angular polynomial in **each** slot of [Proposition 14.2.2](#proposition-exact-division-with-different-resolution-thresholds-at-the-angles) and summing squared norms. Individual terms before subtraction need not have finite norm for $\nu_i$. For $Y_i$ in product Hardy space with $\sum c_i\|Y_i\|_m^2<\infty$, set $Y=\Pi(\sum_i\chi_i Y_i)$. Then

<a id="equation-gluing-exact-division-on-disjoint-angular-arcs-the-projection-estimate-2"></a>

$$
\begin{aligned}
    \|Y\|_{Wm}^2&\le4 A^3 \sum_i c_i\|Y_i\|_m^2,\\
    \sum_i\|Y-Y_i\|_{\nu_i}^2&\le C B \sum_i\|Y_i\|_m^2 .
 \end{aligned}
\tag{14.2.20}
$$

 In this line also the differences are evaluated slot by slot. The first lines follow from disjointness, the bounds for $W$, and the projection norm in Haar or $Wm$.

For clarity, we prove the second lines. Fix degree $n$. For a function $f\in L^2_x(V)$ vanishing on $\tfrac12 J_i$, $x\in\tfrac14 J_i$, use the kernel

$$
\frac{1-(x\bar u)^{n+1}}{1-x\bar u}
$$

 for $P_{[0,n]} f(x)$. With $\rho=1-r_i$ and any $t\in J_i$, on the support of $f$ one has

<a id="equation-gluing-exact-division-on-disjoint-angular-arcs-the-projection-estimate-3"></a>

$$
\left|\frac1{1-x\bar u}-\frac1{1-\rho t\bar u}\right|
            \le C r_i(r_i+{\rm dist}(t,u))^{-2}.
\tag{14.2.21}
$$

 For nearby $u$ each kernel is $O(1/r_i)$ by the gap for $x$; for distant $u$ subtract the fractions. This also holds for $r_i=1$. Apply to $f$ and to $u^{-(n+1)}f$. The integral with the second kernel is the Poisson average at $\rho t$ of the nonnegative projection. Both error integrals are bounded by $C M_{\rm HL}(\|f\|)(t)$ by concentric arcs. It follows that

$$
\|P_{[0,n]}f(x)\|\le C\,\mathcal M_n f(t),\quad
 \mathcal M_n f=M_{\rm HL}(\|f\|)+M_{\rm HL}(\|P_+ f\|)
                    + M_{\rm HL}(\|P_+(\bar u^{n+1} f)\|).
$$

 This expression has $L^2(m)$ norm at most $C\|f\|_2$ and is subadditive. Apply it to $f=(\chi_i-1)g_n$, bounding the result by the sum for $g_n$ and $\chi_i g_n$. Integrate the squared estimate in $x$ against $\nu_i$, averaging the right side over $t\in J_i$. The factor $\|\nu_i\|/r_i\le B$ is uniform, the common term for $g_n$ sums by disjointness and the separate terms have total squared norm $\le C\|g_n\|_2^2$. This proves [(14.2.19)](#equation-gluing-exact-division-on-disjoint-angular-arcs-the-projection-estimate) after summing over $n$. For [(14.2.20)](#equation-gluing-exact-division-on-disjoint-angular-arcs-the-projection-estimate-2) use $f=H_n-(Y_i)_n$, where $H=\sum_j\chi_j Y_j$. It vanishes on $\tfrac12 J_i$, and the common term for $H_n$ and individual terms for $(Y_i)_n$ give the stated bound. All sums are justified by the Hilbert norm convergence of the disjoint inputs and the nonnegative squared estimates.

<a id="part-gluing-exact-division-on-disjoint-angular-solving-and-correcting"></a>

#### (iii) Solving and correcting

Write $\partial=\iota_F$. For the row case $h$ is scalar, automatically a cycle. More generally take a cycle $h\in\mathcal X(\lambda)$. Use the product formula of [Proposition 11.4.1(ii)](semigroup-curves-and-concentrated-measures.md#part-concentrated-densities-on-the-numerical-semigroup-fixed-peaks) on Haar to solve $\partial g=h$. This satisfies

<a id="equation-gluing-exact-division-on-disjoint-angular-arcs-solving-and-correcting"></a>

$$
\|g\|_{Wm}\le C_{m_0,\delta,A}\|h\|_{Wm}.
\tag{14.2.22}
$$

 Indeed its only projection is the ordinary $w$-Fourier projection. On each fixed $z$ the weight is $W(w^D\overline{I(z)})$, so grouping by residues of $w$ transports the bound in [(14.2.17)](#equation-gluing-exact-division-on-disjoint-angular-arcs-spaces-and-statement-2) exactly, as in [(14.1.19)](#equation-angular-interpolation-and-a-common-background-operator-background-and-low-frequencies). The fields in [Proposition 11.4.1](semigroup-curves-and-concentrated-measures.md#proposition-concentrated-densities-on-the-numerical-semigroup-curves) are bounded in the full product measure. The equivalence of $Wm$ with Haar for this individual weight justifies the calculation before taking the uniform bound.

We use the pointwise formal evaluations of [(14.2.11)](#equation-exact-division-with-different-resolution-thresholds-at-total-degree-and-graph-values-2) at every $x$. In particular the product equation implies $\partial_x g(x)=h(x)$ in the decreasing slot norm there. On ordinary $H^2_z$ the operator $\partial_x$ has a uniform bound from its grouped representation. The two descriptions agree wherever the unweighted slot norms are finite. By [(14.2.19)](#equation-gluing-exact-division-on-disjoint-angular-arcs-the-projection-estimate), $b_i=\Pi(\chi_i g)$ satisfies

$$
h_i=\partial b_i,\qquad
          h_i(x)=h(x)+\partial_x(b_i-g)(x)
                              \quad\text{on }\tfrac14 J_i.
$$

 This places $h_i$ in $\mathcal X(m+c_i^{-1}\nu_i)$: the indicated evaluations have summable squared slots by [(14.2.19)](#equation-gluing-exact-division-on-disjoint-angular-arcs-the-projection-estimate), so truncating the degrees gives convergence in the corresponding space by [(14.2.10)](#equation-exact-division-with-different-resolution-thresholds-at-total-degree-and-graph-values). Moreover

<a id="equation-gluing-exact-division-on-disjoint-angular-arcs-solving-and-correcting-2"></a>

$$
\sum_i\left(c_i\|h_i\|_m^2+\|h_i\|_{\nu_i}^2\right)
                                      \le C\|h\|_\lambda^2 .
\tag{14.2.23}
$$

 The cycle condition follows by $\partial^2=0$ in the same coordinates. Solve $\partial G_i=h_i$ locally at cost $K$. Then $b_i-G_i$ is a cycle in Haar. Use [Proposition 11.4.1(ii)](semigroup-curves-and-concentrated-measures.md#part-concentrated-densities-on-the-numerical-semigroup-fixed-peaks) again to obtain $Y_i$ with $\partial Y_i=b_i-G_i$ and

$$
\sum_i\left(c_i\|Y_i\|_m^2+c_i\|G_i\|_m^2+
                       \|G_i\|_{\nu_i}^2\right)
                          \le C(1+K)^2\|h\|_\lambda^2 .
$$

 At the top exterior degree a cycle is zero, so take $Y_i=0$ if appropriate. Now use [(14.2.20)](#equation-gluing-exact-division-on-disjoint-angular-arcs-the-projection-estimate-2) and set

<a id="equation-gluing-exact-division-on-disjoint-angular-arcs-solving-and-correcting-3"></a>

$$
G=g-\partial Y,\qquad
          G(x)=(g-b_i)(x)+G_i(x)-\partial_x(Y-Y_i)(x)
                       \quad\text{on }\tfrac14 J_i.
\tag{14.2.24}
$$

 The first formula proves division in Haar and bounds the $Wm$ cost. The second is an identity of formal evaluations from the Haar equation for $Y_i$. Its three terms have finite total squared norms on the $\nu_i$, bounded using [(14.2.19)](#equation-gluing-exact-division-on-disjoint-angular-arcs-the-projection-estimate), the local estimates and [(14.2.20)](#equation-gluing-exact-division-on-disjoint-angular-arcs-the-projection-estimate-2). As above this proves membership in $\mathcal X(\lambda)$. The original equation then holds there by [(14.2.11)](#equation-exact-division-with-different-resolution-thresholds-at-total-degree-and-graph-values-2) and slot truncation. One can take minimum norm linear solves throughout. This proves [(14.2.18)](#equation-gluing-exact-division-on-disjoint-angular-arcs-spaces-and-statement-3).

<a id="part-gluing-exact-division-on-disjoint-angular-limit-of-this-principle"></a>

#### (iv) Limit of this principle

A direct sum of local inverses multiplied by angular cutoffs would include nonphysical terms and would lose the equation under projection. The two differences controlled in [(14.2.19)](#equation-gluing-exact-division-on-disjoint-angular-arcs-the-projection-estimate)–[(14.2.20)](#equation-gluing-exact-division-on-disjoint-angular-arcs-the-projection-estimate-2) arise precisely because the input to each discarded kernel vanishes on a neighborhood. For example if a unit mass could approach the jump of an indicator within its arc, partial Fourier sums of a truncated analytic monomial at the jump could have logarithmic size. At $x=1$ the sum for the indicator of the upper semicircle alone through degree $n$ has imaginary part of order $\sum_{1\le k\le n,\ k\ {\rm odd}}1/k$.

The factor $C_{m_0,\delta,A,B}$ in [(14.2.18)](#equation-gluing-exact-division-on-disjoint-angular-arcs-spaces-and-statement-3) does not tend to one by increasing the number of arcs. Iteration on arbitrarily deep nested intervals is not justified by this estimate. One possibility is to absorb all wide Poisson tails for unequal arc lengths into one weight $W$, without the cost of an upper bound on its maximum.

<a id="proposition-disjoint-clusters-with-unequal-scales-and-all-poisson-widths"></a>

### Proposition 14.2.4. Disjoint clusters with unequal scales and all Poisson widths

We combine [(14.2.18)](#equation-gluing-exact-division-on-disjoint-angular-arcs-spaces-and-statement-3) with the finite graph method. All estimates concern exact Hilbert space division, including nonconstant targets.

<a id="part-disjoint-clusters-with-unequal-scales-and-statement"></a>

#### (i) Statement

Use the row, nonconstant inner function $I$, integer $D$, uniform lift $w^D=x I(z)$, independent Haar $z$, spaces $\mathcal X$ and angular Haar $m$ of [Proposition 14.2.3](#proposition-gluing-exact-division-on-disjoint-angular-arcs). Take pairwise disjoint arcs $J_i$ of lengths $r_i$ in turns, finite or countable and with shared endpoints allowed. In $\tfrac18 J_i$ take at most $b$ centers $u_{ij}$ with no minimum separation inside a cluster. Let $\pi_{u,d}$ denote the Poisson probability at $(1-d)u$, $0<d\le1$, with $\pi_{u,0}=\delta_u$. For arbitrary positive measures on $[0,1]$ take

<a id="equation-disjoint-clusters-with-unequal-scales-and-all-statement"></a>

$$
\lambda=m+\sum_{i,j}\int \pi_{u_{ij},d}\,d\alpha_{ij}(d),
         \qquad\sum_j\|\alpha_{ij}\|\le B r_i,\quad B\ge1 .
\tag{14.2.25}
$$

 Then for each Koszul cycle $h$ in the corresponding exterior degree over $\mathcal X(\lambda)$,

<a id="equation-disjoint-clusters-with-unequal-scales-and-all-statement-2"></a>

$$
\partial G=h,\qquad \|G\|_\lambda\le C_{m_0,\delta,b,B}\|h\|_\lambda,
               \qquad\partial=\iota_F .
\tag{14.2.26}
$$

 Here $m_0$ is the row length, and scalar $h$ are arbitrary. One can choose the minimum norm solution, linear in $h$. The bound has no dependence on the number of clusters, their relative lengths, the mixing measures, $I$ or $D$. Each positive-width Poisson parameter can also be displaced within a fixed aperture $|a-u|\le L(1-|a|)$, at cost depending on $L$, by comparison with the radial law of the same depth. Indeed both denominators are comparable to $d+|x-u|$ before squaring.

<a id="part-disjoint-clusters-with-unequal-scales-and-local-input-in-exterior-degrees"></a>

#### (ii) Local input in exterior degrees

We need [(11.5.38)](semigroup-curves-and-concentrated-measures.md#equation-a-common-exact-hardy-solution-for-every-the-class-and-the-estimates-2) for angular laws consisting of Haar plus mixtures centered at no more than $b$ centers. Its proof applies in every exterior degree as follows. First use polynomial $F$ and polynomial cycles. At $q_j(z)=u_j I(z)$ use the full analytic homotopy $S_j$ of [(11.4.7)](semigroup-curves-and-concentrated-measures.md#equation-concentrated-densities-on-the-numerical-semigroup-curves-the-graph-ideal-bound) for the grouped differential $\partial(q_j)$. Starting at $h_0=h$, use the grouped variable $y=w^D$, and at every $y$ set

$$
U_j=S_j(z)h_{j-1},\quad
   h_j=(h_{j-1}-\partial(y)U_j)/(y-q_j),\qquad
                    Q_j=\prod_{\ell\le j}(y-q_\ell).
$$

 The numerator vanishes at $q_j$ since $h_{j-1}(q_j)$ is a cycle. Polynomial division in $y$ gives bounded analytic coefficients in $z$, and the new target is again a cycle by $\partial^2=0$. The root norms of $Q_{j-1}U_j$ and $Q_j h_j$ are bounded by $C$ times that of $Q_{j-1}h_{j-1}$ on the torus. At the last stage $k\le b$ use

$$
\sum_{j\le k}Q_{j-1}U_j+Q_k\mathcal T h_k,
$$

 with $Q_0=1$ and [(11.5.5)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-result) on cycles. For a component of positive depth, $|Q_k|^2$ times the density is a positive sum of the allowed products by [(11.5.41)](semigroup-curves-and-concentrated-measures.md#equation-a-common-exact-hardy-solution-for-every-a-positive-factor-identity-up-to-2), or the direct factors for Haar. The product is bounded by $C_b$ by [(11.5.42)](semigroup-curves-and-concentrated-measures.md#equation-a-common-exact-hardy-solution-for-every-a-positive-factor-identity-up-to-3). The last summand vanishes on the atoms. Thus the norm, telescoping identity and simultaneous closure argument of [Proposition 11.5.8(iii)](semigroup-curves-and-concentrated-measures.md#part-a-common-exact-hardy-solution-for-polynomial-row-and-target) all hold unchanged.

For an algebra row, choose polynomial rows tending uniformly to it with gaps at least $\delta/2$ and norms at most one by a slight normalization. Given a cycle $h$, first write $h=\partial v$ in the space using any individual algebra inverse wedged with $h$. Take polynomial $v_l\to v$, and for the polynomial differentials use $h_l=\partial_l v_l$. These are polynomial cycles converging to $h$. Bounded solutions have a weakly convergent subsequence giving division with the stated bound by norm convergence of the differentials. This does not introduce the individual inverse norm into the estimate.

<a id="part-disjoint-clusters-with-unequal-scales-and-a-common-weight-for-the-tails"></a>

#### (iii) A common weight for the tails

First take finitely many arcs. For each depth $d\ge r_i$ keep its density in a weight $W$ starting with 1. For $0<d<r_i$ put instead the density of

$$
(d/r_i)\pi_{u_{ij},r_i}
$$

 into $W$, with the original mixing coefficients. At $d=0$ add nothing to $W$. Let $\nu_i$ be the restriction to $\tfrac14 J_i$ of the original mixture with $d<r_i$, including the atoms. Then

<a id="equation-disjoint-clusters-with-unequal-scales-and-all-a-common-weight-for-the-tails"></a>

$$
\lambda\asymp Wm+\sum_i\nu_i.
\tag{14.2.27}
$$

 Indeed the density of $\pi_{u,d}$ for $d>0$ is comparable to $d/(d^2+{\rm dist}(x,u)^2)$. The replacement is bounded above by a constant times the original density everywhere and below by a fixed multiple off $\tfrac14 J_i$, where the distance is at least $r_i/16$. These comparisons can be summed, even when the tails overlap.

The weight $W$ is bounded for this finite family. On $\tfrac34 J_i$ each contribution from the same cluster is comparable to its value at the midpoint by depth $\ge r_i$. Each other center lies outside $J_i$, so its distance on the smaller arc varies by a bounded ratio. This proves the local comparison in [(14.2.17)](#equation-gluing-exact-division-on-disjoint-angular-arcs-spaces-and-statement-2), taking $c_i$ the midpoint value of $W$.

For the projection in [(14.2.17)](#equation-gluing-exact-division-on-disjoint-angular-arcs-spaces-and-statement-2) use $g=P_+ f$ for trigonometric $f$ on the angular circle. As in [(14.1.19)](#equation-angular-interpolation-and-a-common-background-operator-background-and-low-frequencies), centered analytic and conjugate analytic parts are orthogonal under Poisson averaging, giving

$$
\int |g|^2 dP_a\le \int |f|^2 dP_a+|g(a)|^2.
$$

 Every surviving parameter for $J_i$ has depth at least $r_i$ with angle in $J_i$, so $|g(a)|\le C\inf_{t\in J_i}M_{\rm HL}(|g|)(t)$ by the concentric arc estimate (also at $a=0$). Its cluster has total coefficient at most $B r_i$. Sum the extra terms using disjointness to get $\le CB\|g\|_m^2\le CB\|f\|_{Wm}^2$. This proves [(14.2.17)](#equation-gluing-exact-division-on-disjoint-angular-arcs-spaces-and-statement-2) uniformly by density.

<a id="part-disjoint-clusters-with-unequal-scales-and-application-and-limit"></a>

#### (iv) Application and limit

In $m+c_i^{-1}\nu_i$ restore the discarded part of that cluster's original narrow mixture, scaled by $c_i^{-1}$. Its density off $\tfrac14 J_i$ is at most $CB/c_i$ by the mass bound and distance from the centers, with no atoms there. Thus the local law is comparable to a full one from [Proposition 14.2.4(ii)](#part-disjoint-clusters-with-unequal-scales-and-local-input-in-exterior-degrees), uniformly in $i$. Equivalence of measures gives the same closures with comparable norms. Apply [(14.2.18)](#equation-gluing-exact-division-on-disjoint-angular-arcs-spaces-and-statement-3) using $\|\nu_i\|\le B r_i$ and [(14.2.27)](#equation-disjoint-clusters-with-unequal-scales-and-all-a-common-weight-for-the-tails) to get [(14.2.26)](#equation-disjoint-clusters-with-unequal-scales-and-all-statement-2).

For countably many arcs first solve on each increasing finite prefix for the given cycle restricted there. All spaces embed into $\mathcal X(m)$ by the slot description [(14.2.10)](#equation-exact-division-with-different-resolution-thresholds-at-total-degree-and-graph-values). Pass to a weak limit in $\mathcal X(m)$. For each fixed prefix the tail of solutions is bounded there by the same $C\|h\|_\lambda$, and a further weak subsequence must give this same Haar limit. Thus its squared slot sums satisfy the common bound for every prefix. Monotone convergence and [(14.2.10)](#equation-exact-division-with-different-resolution-thresholds-at-total-degree-and-graph-values) give membership and the bound on the full law. The equation follows from the Haar identity and injectivity. This proves the result.

The mass restriction in [(14.2.25)](#equation-disjoint-clusters-with-unequal-scales-and-all-statement) remains significant. For example a large number $l$ of equal atoms inside an arc of length $o(1/l)$ cannot be split into disjoint clusters of bounded count and lengths at least $1/(Bl)$ per nonempty cluster with all their centers in the inner eighths. Pairwise distance between distinct such cores is at least a fixed multiple of $1/(Bl)$. One possibility is to deal with an arbitrarily dense population inside one short arc while preserving the background estimate.

<a id="proposition-angular-gluing-over-large-rational-peaks"></a>

### Proposition 14.2.5. Angular gluing over large rational peaks

The background can have a large projection norm. Use different analytic factors at the two ends of each interval of Fourier modes. The loss of modes in assembling the corrections is measured against the local arc length.

<a id="part-angular-gluing-over-large-rational-peaks-statement"></a>

#### (i) Statement

Use $\partial,F,\mathcal X,m$ of [Proposition 14.2.3(i)](#part-gluing-exact-division-on-disjoint-angular-spaces-and-statement), in particular nonconstant inner $I$ and uniform roots of $w^D=xI(z)$ with independent Haar $z$. All bounds below are for a fixed exterior degree, including the scalar target case. Let $p$ be a polynomial of degree $k\ge0$ without zeros on the closed disk, $W=|p|^{-2}$. Take disjoint arcs $J_i$ of lengths $r_i>0$ in turns and positive measures $\nu_i$ supported on $\tfrac14 J_i$. Suppose for fixed $A,B\ge1$ and some $c_i>0$

<a id="equation-angular-gluing-over-large-rational-peaks-statement"></a>

$$
\begin{gathered}
     k r_i\le A,\quad c_i/A\le W\le A c_i\quad\text{on }J_i,
   \qquad r_i\sup_{J_i}|p'|\le A c_i^{-1/2},\\
                    \|\nu_i\|\le B c_i r_i.
 \end{gathered}
\tag{14.2.28}
$$

 Assume the costs of exact cycle division on $\mathcal X(Wm)$ and on each $\mathcal X(m+\nu_i/c_i)$ are at most $K_0$ and $K_1$, respectively, with $K_0,K_1\ge1$. Then

<a id="equation-angular-gluing-over-large-rational-peaks-statement-2"></a>

$$
\boxed{\quad\text{cost on }\mathcal X(Wm+\sum_i\nu_i)
               \ \le C_{m_0,\delta,A,B} K_0 K_1.\quad}
\tag{14.2.29}
$$

 Here $m_0$ is the row length. The bound is independent of $k$, upper and lower extrema of $W$, the number of arcs, $D$ and $I$. Countably many disjoint arcs are allowed. In particular $c_i$ can be arbitrarily large or small. There is no hypothesis on the projection $P_+$ on $L^2(Wm)$.

<a id="part-angular-gluing-over-large-rational-peaks-taking-out-the-local-parts"></a>

#### (ii) Taking out the local parts

Work in the angular polynomial slots of [(14.2.10)](#equation-exact-division-with-different-resolution-thresholds-at-total-degree-and-graph-values). Use $\chi_i=1_{(3/4)J_i}$, $P_n=P_{[0,n]}$ in Haar, $\Pi=\oplus_{n\ge0}P_n$. For $g\in\mathcal X(Wm)$ put $b_i=\Pi(\chi_i g)$. We claim

<a id="equation-angular-gluing-over-large-rational-peaks-taking-out-the-local-parts"></a>

$$
\sum_i\left(c_i\|b_i\|_m^2+\|b_i-g\|_{\nu_i}^2\right)
                           \le C_{A,B}\|g\|_{Wm}^2.
\tag{14.2.30}
$$

 As in [Proposition 14.2.3](#proposition-gluing-exact-division-on-disjoint-angular-arcs) all evaluations, including differences, are taken slot by slot even when separate unweighted slot sums at a point might diverge. The first terms follow by disjointness.

Fix one slot, writing $g=g_n$, of degree at most $n$. Write $u$ for the angular integration variable. The two ends of $P_n$ act by $P_+$ and by $x^{n+1}P_+(\bar u^{n+1}\,\cdot\,)$, with a minus sign on the second. At the lower end set $v=g,\ a=p$. At the upper end set $v=\bar u^{n+1}g,\ a=\overline p$ on the circle. The function $v/a$ has only nonnegative modes at the lower end and only strictly negative modes at the upper end. Consequently for both choices,

<a id="equation-angular-gluing-over-large-rational-peaks-taking-out-the-local-parts-2"></a>

$$
P_+(\chi_i v)-P_+v
      =a\, P_+((\chi_i-1)v/a)
                       +[P_+,a](\chi_i v/a).
\tag{14.2.31}
$$

 Indeed $aP_+(v/a)=P_+v$ in each case. The first term is an off-support integral on $\tfrac14 J_i$. For $x$ there and $t\in J_i$, [(14.2.21)](#equation-gluing-exact-division-on-disjoint-angular-arcs-the-projection-estimate-3) for the single Cauchy kernel bounds its norm by

$$
C_A c_i^{-1/2}\big(\mathcal M(v/a)(t)+\mathcal M(\chi_i v/a)(t)\big),
 \qquad \mathcal M f=M_{\rm HL}(\|f\|)+M_{\rm HL}(\|P_+ f\|).
$$

 In particular the estimate uses the ordinary unweighted maximal inequality. Since $\|v/a\|_m=\|g\|_{Wm}$, square, integrate against $\nu_i$, average $t$ on $J_i$ and sum using disjointness. This gives $C_{A,B}\|g\|_{Wm}^2$.

For the commutator, use kernel $(a(u)-a(x))/(1-x\bar u)$ against $\chi_i v/a$. This follows by radial regularization, with absolute domination by the Lipschitz bound. On $x\in\tfrac14 J_i,\ u\in\tfrac34 J_i$ the kernel has modulus at most $C_A c_i^{-1/2}/r_i$, since the coordinate difference within the arc is at most half a turn. Thus the commutator norm is at most $C_A(c_i r_i)^{-1/2}\|\chi_i v/a\|_m$. The mass hypothesis sums its squared norms. These identities hold pointwise on the cores by continuity of the off-support integrals and the commutator there (or by taking radial limits there). Subtract the two ends and sum over slots to prove [(14.2.30)](#equation-angular-gluing-over-large-rational-peaks-taking-out-the-local-parts).

<a id="part-angular-gluing-over-large-rational-peaks-assembling-the-local-lifts"></a>

#### (iii) Assembling the local lifts

For $Y_i\in\mathcal X(m)$ with $\sum_i c_i\|Y_i\|_m^2<\infty$, define

$$
H=\sum_i\chi_i Y_i/p,\qquad
      Y_n=p P_{n-k}H_n \quad (P_l=0\text{ for }l<0).
$$

 In particular $Y_n$ is physical, of degree at most $n$. We claim

<a id="equation-angular-gluing-over-large-rational-peaks-assembling-the-local-lifts"></a>

$$
\|Y\|_{Wm}^2+\sum_i\|Y-Y_i\|_{\nu_i}^2
                       \le C_{A,B}\sum_i c_i\|Y_i\|_m^2 .
\tag{14.2.32}
$$

 The first term follows by cancellation of $|p|$ and disjointness. Suppress the slot index again. If $n<k$, evaluation of $Y_i$ has norm at most $\sqrt{k}\|Y_i\|_m$, so [(14.2.28)](#equation-angular-gluing-over-large-rational-peaks-statement) gives the difference bound. At $n\ge k$ set $l=n-k$. Write the difference at $x\in\tfrac14 J_i$ as

<a id="equation-angular-gluing-over-large-rational-peaks-assembling-the-local-lifts-2"></a>

$$
\begin{aligned}
  Y-Y_i={}&p P_l(H-\chi_iY_i/p)
      +\big(p P_l(\chi_iY_i/p)-P_l(\chi_iY_i)\big)\\
      &+P_l((\chi_i-1)Y_i)+(P_l-P_n)Y_i.
 \end{aligned}
\tag{14.2.33}
$$

 For the first term apply the off-support estimate of [Proposition 14.2.3(ii)](#part-gluing-exact-division-on-disjoint-angular-the-projection-estimate) to $H-\chi_i Y_i/p$, using the common and separate terms and $|p|\le C_A c_i^{-1/2}$. Its squared contribution sums to at most $C_{A,B}\|H\|_m^2$. For the second term the kernel difference now has numerator $p(x)/p(u)-1$, times $1-(x\bar u)^{l+1}$ and divided by $1-x\bar u$. It is bounded by $C_A/r_i$ on the local support, giving pointwise bound $C_A r_i^{-1/2}\|\chi_i Y_i\|_m$. The third term is handled by the same off-support estimate on $(\chi_i-1)Y_i$ individually, contributing at most $C B c_i\|Y_i\|_m^2$. The final term has only $k$ modes, giving $B c_i r_i k\|Y_i\|_m^2$ for its squared integral. This is the use of the degree restriction. Sum over arcs and slots to prove [(14.2.32)](#equation-angular-gluing-over-large-rational-peaks-assembling-the-local-lifts).

<a id="part-angular-gluing-over-large-rational-peaks-exactness-and-constants"></a>

#### (iv) Exactness and constants

Let $\lambda=Wm+\sum_i\nu_i$. Solve $\partial g=h$ on $Wm$, so $\|g\|_{Wm}\le K_0\|h\|_\lambda$. Put $h_i=\partial b_i$. As in [Proposition 14.2.3(iii)](#part-gluing-exact-division-on-disjoint-angular-solving-and-correcting) the evaluations satisfy $h_i=h+\partial_x(b_i-g)$ on the cores. Equations on $Wm$ are Haar equations for the individual data, since $\min W>0,\ \max W<\infty$. The bounded formal evaluation rule [(14.2.11)](#equation-exact-division-with-different-resolution-thresholds-at-total-degree-and-graph-values-2) and [(14.2.30)](#equation-angular-gluing-over-large-rational-peaks-taking-out-the-local-parts) imply

$$
\sum_i(c_i\|h_i\|_m^2+\|h_i\|_{\nu_i}^2)
                            \le C K_0^2\|h\|_\lambda^2 .
$$

 Solve $\partial G_i=h_i$ in the local laws at cost $K_1$. Use ordinary **Haar** division on the cycle $b_i-G_i$ for $\partial Y_i=b_i-G_i$, at cost depending only on $m_0,\delta$ by [Proposition 11.4.1(ii)](semigroup-curves-and-concentrated-measures.md#part-concentrated-densities-on-the-numerical-semigroup-fixed-peaks). Then

$$
\sum_i\big(c_i\|Y_i\|_m^2+c_i\|G_i\|_m^2+\|G_i\|_{\nu_i}^2\big)
                              \le C K_0^2 K_1^2\|h\|_\lambda^2.
$$

 Form $Y$ by [Proposition 14.2.5(iii)](#part-angular-gluing-over-large-rational-peaks-assembling-the-local-lifts) and $G=g-\partial Y$. This solves in Haar with controlled $Wm$-norm. On each core the identity $G=(g-b_i)+G_i-\partial_x(Y-Y_i)$ bounds the remaining norms by [(14.2.30)](#equation-angular-gluing-over-large-rational-peaks-taking-out-the-local-parts) and [(14.2.32)](#equation-angular-gluing-over-large-rational-peaks-assembling-the-local-lifts). Slot truncation proves membership and the equation on the full law as in [Proposition 14.2.3](#proposition-gluing-exact-division-on-disjoint-angular-arcs). This proves [(14.2.29)](#equation-angular-gluing-over-large-rational-peaks-statement-2).

<a id="part-angular-gluing-over-large-rational-peaks-repeated-peaks-without-symmetry-of-the-small-clusters"></a>

#### (v) Repeated peaks without symmetry of the small clusters

Take $0<t\le1,\ q\ge1$ integral and

$$
W(x)=\frac{1-(1-t)^2}{|1-(1-t)x^q|^2}.
$$

 This has $K_0\le C_{m_0,\delta}$ by [(11.5.1)](semigroup-curves-and-concentrated-measures.md#equation-weighted-transfer-on-nested-cyclic-grids-change-of-a-weight) applied to the Haar law at degree $qD$, center $(1-t) I^q$ and a scalar normalization. Take any disjoint $J_i$ of length at most $t/q$, with $c_i$ the midpoint value of $W$. Then [(14.2.28)](#equation-angular-gluing-over-large-rational-peaks-statement) holds with an absolute $A$ for the polynomial $p=(1-(1-t)x^q)/\sqrt{1-(1-t)^2}$ by the triangle inequality and the denominator lower bound $t$. Near every one of the $q$ peaks the allowed mass has order $B r_i/t$. For example, one can put disjoint subarcs in the neighborhoods of length $t/(2q)$ centered at the $q$-th roots, with any distribution of their lengths. In each inner quarter take at most $b$ atoms of total mass $\le B c_i r_i$. [Proposition 14.2.4(ii)](#part-disjoint-clusters-with-unequal-scales-and-local-input-in-exterior-degrees) gives $K_1\le C_{m_0,\delta,b}$. The new law need have no symmetry at all in those atoms. Similarly one can use restrictions of narrow mixtures as in [Proposition 14.2.4(iv)](#part-disjoint-clusters-with-unequal-scales-and-application-and-limit) in the cores.

In particular this covers arbitrarily many equal atoms inside a shrinking arc with a Poisson background at that scale and suitable spacing relative to their masses. It does not give the same all-target estimate after deleting the background. For the constant target it is enough that the additional background have bounded mass. Neither unrestricted angular laws nor the full corona estimate follow yet. One possibility is to localize at several levels with different peak scales, tracking whether the cost of global division can be paid only once.

<a id="section-changing-bases-in-the-angular-quotient"></a>

## 14.3. Changing bases in the angular quotient

Changing the angular basis with the total degree creates a cost for transporting coefficients between consecutive approximation spaces. Doubling gives one way to control this change. For reweighted laws, [Proposition 14.3.7](#proposition-outer-functions-and-an-ambient-bound-for-reweighted-laws) distinguishes an unconditional estimate on conditional means from the estimate on mean squared errors that uses the slice bound.

<a id="lemma-a-common-angular-operator-for-pairs-and-doubling-laws"></a>

### Lemma 14.3.1. A common angular operator for pairs and doubling laws

We combine the derivative identities of [Proposition 21.2.6](local-cells-and-extension-metrics.md#proposition-one-analytic-inverse-with-variance-control-at-every-center) in the two angular charts of the rotating lines in [Proposition 14.1.1](#proposition-large-angular-degrees-in-the-quotient-on-rotating-lines). This yields a right inverse for all right hand sides in the physical second-norm space of every full-support doubling angular probability, with norm depending only on the gap and doubling constant. It is the same coefficient construction on polynomials for all those laws of a fixed doubling bound. For arbitrary angular measures a precise extra square sum remains. The argument is for pairs.

<a id="part-a-common-angular-operator-for-pairs-statement-and-angular-square-sum"></a>

#### (i) Statement and angular square sum

Use $(z,w)=(\zeta,\lambda\zeta)$, $\lambda\in\mathbb T$, and Haar $m$ in $\zeta$. For any angular probability $\beta$ write $X_\beta$ for the second-norm closure of the bidisk algebra in $m\times\beta$ in these coordinates. Its elements have $\zeta$-coefficients in $\mathcal P_n=\operatorname{span}(1,\lambda,\ldots,\lambda^n)$ in degree $n\ge0$, and vanish in negative degrees. Use $f_n(\lambda)$ for the homogeneous coefficients of any analytic $f$. We sometimes use $\|\cdot\|_\beta$ for the joint norm and for the angular norm on one coefficient. Write $d$ for arc distance and, for $B>2,\ l\ge1$, use

$$
k_l(\theta)=l(1+l d(\theta,1))^{-B},\qquad
 w_l=k_l*\beta,\qquad
                 Q_\beta(f)^2=\sum_{l\ge1}\int |f_l|^2 w_l\,dm_\lambda .
$$

 The kernels need not be normalized. Throughout let $F\in A^{1\times2}$, $\delta\le |F|\le1$ on the closed bidisk. For each fixed sufficiently large $B$ there is a linear choice on polynomials $h$ of analytic coefficients $G_n\in\mathcal P_n^2$, satisfying $FG=h$ in homogeneous coefficients, such that for every $\beta$

<a id="equation-a-common-angular-operator-for-pairs-and-statement-and-angular-square-sum"></a>

$$
\boxed{\quad
   \left(\sum_{n\ge0}\|G_n\|_\beta^2\right)^{1/2}
        \le C_{\delta,B}
             \left(\|h\|_\beta+ Q_\beta(h)+Q_\beta(Fh)\right).
          \quad}
\tag{14.3.1}
$$

 Coefficients are chosen independently of $\beta$, and a bound with infinite right side is vacuous. In fact the proof controls a pointwise angular function before integration. If $\beta$ is doubling on the whole circle with constant $D$, that is $\beta(2I)\le D\beta(I)$ for every arc and its concentric double, then for $B$ sufficiently large in terms of $D$

$$
Q_\beta(f)\le C_D\|f\|_\beta .
$$

 We give the proof below. Consequently

<a id="equation-a-common-angular-operator-for-pairs-and-statement-and-angular-square-sum-2"></a>

$$
M_F:X_\beta^2\longrightarrow X_\beta
        \quad\text{has a right inverse of norm }\le C_{\delta,D}.
\tag{14.3.2}
$$

 The coefficients in [(14.3.1)](#equation-a-common-angular-operator-for-pairs-and-statement-and-angular-square-sum) give the extension by density. This includes singular full-support doubling measures. No bounds for the reciprocal of an angular density are assumed.

<a id="part-a-common-angular-operator-for-pairs-the-scalar-and-two-one-sided-derivatives"></a>

#### (ii) The scalar and two one-sided derivatives

First assume the data extend with an inverse $J$ across the closed bidisk. Normalize $J(0,0)=F(0,0)^*/|F(0,0)|^2$, using a constant multiple of $D_F=(-F_2,F_1)^{\mathsf T}$. Throughout, a prime means derivative in the complex disk variable $\zeta$ on the ray with $\lambda$ fixed. Set $f=F(\zeta,\lambda\zeta)$, $C=f^*/|f|^2$, $u=\det(C,J)$. For every pointwise inverse $Y$ of $f$ set

$$
q_Y=\det(C,Y),\quad A_Y=-q_Y f'(C+Y).
$$

 The formula [(21.2.24)](local-cells-and-extension-metrics.md#equation-one-analytic-inverse-with-variance-control-at-the-derivative-which-is-analytic-in) gives

<a id="equation-a-common-angular-operator-for-pairs-and-the-scalar-and-two-one-sided"></a>

$$
\partial(uh)=a_Y+E_Y,\qquad
 \begin{cases}
 a_Y=h[\det(J,J')+\det(J,Y) f'(J+Y)]+h'\det(Y,J),\\
 E_Y=h A_Y+h' q_Y .
 \end{cases}
\tag{14.3.3}
$$

 Here $h$ too is evaluated on the ray. In particular $a_Y$ uses no conjugates and no derivative of $Y$. The sign in the $h'$ term uses $\det(Y,J)=u-q_Y$.

Choose bounded inverses $Y_+,Y_-$ using disk algebra division with a fixed bound $K_\delta$. For $Y_+$ solve in $w$ at fixed $z=\zeta$, and for $Y_-$ solve in $z$ at fixed $w=\lambda\zeta$. Make these choices continuously in the parameter by local correction and partitions. We also need the angular derivative in the second choice. We specify this regularity in [Lemma 14.3.1(iii)](#part-a-common-angular-operator-for-pairs-uniform-estimates-for-the-fields). In their respective charts the first choice is analytic in $w$, the second in $z$. It follows that

- $a_+$ has only nonnegative $\lambda$ frequencies at fixed $\zeta$.

- At $|\zeta|=r$, the coefficient in the $\zeta$ angle of order $n-1$ of $a_-$ has only $\lambda$ frequencies $\le n$.

Indeed in the second chart hold $w$ fixed and set $z=w\lambda^{-1}$. The functions without primes have only nonpositive $\lambda$ frequencies at fixed $w$. Each prime has one extra factor $\lambda$ times the derivative along $w\mapsto(w/\lambda,w)$. Each term uses one prime. Returning to $w=\lambda\zeta$ shifts the frequency by $n-1$ on the indicated coefficient. This proves the second assertion even when the parameter dependence is not analytic.

<a id="part-a-common-angular-operator-for-pairs-uniform-estimates-for-the-fields"></a>

#### (iii) Uniform estimates for the fields

We can arrange simultaneously

<a id="equation-a-common-angular-operator-for-pairs-and-uniform-estimates-for-the-fields"></a>

$$
|Y_\pm|\le C_\delta,\qquad
   |\partial_\theta Y_\pm(\zeta,\lambda\zeta)|
                              \le C_\delta/(1-|\zeta|),\quad
                                    \lambda=e^{i\theta}.
\tag{14.3.4}
$$

 For $Y_+$ this is Cauchy's estimate in the solved coordinate. For $Y_-$, at a fixed parameter $w_0$ solve in $z$ and divide that solution by its pairing with $F(z,w)$ on a parameter disk of radius $c_\delta(1-|w_0|)$. This is uniformly bounded there by Cauchy's estimate for $F$ and the disk bound. Glue with a smooth partition in the open parameter disk with bounded overlap and first derivatives $O_\delta((1-|w|)^{-1})$. Such a partition follows by covering the annuli $2^{-j-1}\le1-|w|\le2^{-j}$ by disks on grids of mesh $c_\delta 2^{-j}/100$, using bumps equal to one on the grid cells and supported in twice their circumscribed disks, then dividing by their sum. Only comparable annuli meet and the smaller interior radii can use a fixed finite cover. The pairing remains one because all local columns invert the same row. This proves [(14.3.4)](#equation-a-common-angular-operator-for-pairs-and-uniform-estimates-for-the-fields), requiring these fields only on the interior.

Let $Y_0$ be any uniformly bounded inverse analytic in $\zeta$ at each fixed $\lambda$, with measurable dependence on $\lambda$, obtained by disk division and local correction. Then

$$
H=h\det(Y_0,J)=h(u-q_{Y_0})
$$

 is analytic in $\zeta$, satisfies $|H(0,\lambda)|\le C_\delta |h(0)|$, and $uh-H$ on the boundary has norm at most $C_\delta |h|$ pointwise. We seek analytic bidisk coefficients approximating $H$. On each ray

<a id="equation-a-common-angular-operator-for-pairs-and-uniform-estimates-for-the-fields-2"></a>

$$
\int_{\mathbb D} |H'-a_+|^2(1-|\zeta|)\,dA(\zeta)
                           \le C_\delta\int_{\mathbb T}|h|^2\,dm.
\tag{14.3.5}
$$

 Indeed [(14.3.3)](#equation-a-common-angular-operator-for-pairs-and-the-scalar-and-two-one-sided) gives $H'-a_+=E_+-\partial(h q_{Y_0})$. Its modulus is at most $C_\delta(|f'h|+|Y_0' h|+|h'|)$. For a bounded analytic column $V$ on the ray, $V'h=(Vh)'-V h'$, and the usual monomial identity bounds $\int |h'|^2(1-|\zeta|)\,dA$ by its boundary squared norm. This proves [(14.3.5)](#equation-a-common-angular-operator-for-pairs-and-uniform-estimates-for-the-fields-2) with a constant uniform in $\lambda$. We use normalized planar area.

Put $W=(h f',h')$. For the transition $a_+-a_-=E_- - E_+$, [(14.3.3)](#equation-a-common-angular-operator-for-pairs-and-the-scalar-and-two-one-sided)–[(14.3.4)](#equation-a-common-angular-operator-for-pairs-and-uniform-estimates-for-the-fields) imply

<a id="equation-a-common-angular-operator-for-pairs-and-uniform-estimates-for-the-fields-3"></a>

$$
|\partial_\theta(a_+-a_-)|
          \le C_\delta\left((1-r)^{-1}|W|+|\partial_\theta W|\right)
                           \qquad(r=|\zeta|<1).
\tag{14.3.6}
$$

 Indeed the difference is a linear combination of entries of $W$ with coefficients smooth in the bounded $f,C,Y_\pm$ on the gap set, with angular first derivatives bounded by $C_\delta/(1-r)$. No derivative of the initial $J$ occurs in this estimate.

<a id="part-a-common-angular-operator-for-pairs-one-polynomial-per-total-degree"></a>

#### (iv) One polynomial per total degree

Fix an integer $\alpha>B+4$. For $n\ge1$ let

$$
\mathfrak B_n b(\lambda)=
 \frac{2\int_0^1 r^n(1-r)^\alpha
                   \widehat b_r(n-1,\lambda)\,dr}
      {n c_n},\qquad
           c_n=2\int_0^1 r^{2n-1}(1-r)^\alpha\,dr
                                      \asymp_\alpha n^{-1-\alpha}.
$$

 The Fourier coefficient here is in the angle of $\zeta$. Thus $\mathfrak B_n H'=H_n$. By Cauchy–Schwarz with measure $2r(1-r)dr$,

<a id="equation-a-common-angular-operator-for-pairs-and-one-polynomial-per-total-degree"></a>

$$
\sum_{n\ge1}|\mathfrak B_n b|^2
                        \le C_\alpha\int |b|^2(1-|\zeta|)\,dA .
\tag{14.3.7}
$$

 Indeed the norm squared of the functional on one Fourier coefficient costs $2(nc_n)^{-2}\int_0^1 r^{2n-1}(1-r)^{2\alpha-1}\,dr=O_\alpha(1)$. The integral estimates follow by the beta integral or by rescaling $1-r$.

For dyadic $N\ge1$, let $T_N$ act in the angular variable with multiplier $\vartheta(k/N)$, where $\vartheta$ is smooth, zero on $(-\infty,1/2]$, and one on $[1,\infty)$. For $N\le n<2N$ put

<a id="equation-a-common-angular-operator-for-pairs-and-one-polynomial-per-total-degree-2"></a>

$$
p_n=\mathfrak B_n a_+-T_N\mathfrak B_n(a_+-a_-).
\tag{14.3.8}
$$

 Then $p_n\in\mathcal P_n$ by the two supports in [Lemma 14.3.1(ii)](#part-a-common-angular-operator-for-pairs-the-scalar-and-two-one-sided-derivatives). Indeed the negative frequencies retain only the first function there and the frequencies above $n$ only the second. Take $p_0=0$. The field $a_\pm$ for the given smooth data is bounded for fixed $J,h$, and the high term in [(14.3.8)](#equation-a-common-angular-operator-for-pairs-and-one-polynomial-per-total-degree-2) may be evaluated by the convergent angular decomposition of [Lemma 14.3.1(v)](#part-a-common-angular-operator-for-pairs-the-high-angular-projection). By [(14.3.5)](#equation-a-common-angular-operator-for-pairs-and-uniform-estimates-for-the-fields-2), [(14.3.7)](#equation-a-common-angular-operator-for-pairs-and-one-polynomial-per-total-degree), the $\ell^2$ error between $H_n$ and the first term is bounded at each $\lambda$ by the ray second norm of $h$ times a fixed constant. It remains to estimate the angular transition.

<a id="part-a-common-angular-operator-for-pairs-the-high-angular-projection"></a>

#### (v) The high angular projection

For a trigonometric polynomial $Q$ of degree at most $l$, including two-sided polynomials, and each $D_0\ge1$,

<a id="equation-a-common-angular-operator-for-pairs-and-the-high-angular-projection"></a>

$$
\int (|Q|^2+l^{-2}|\partial_\theta Q|^2) w_{D_0}\,dm_\lambda
         \le C_B(1+l/D_0)^B\int |Q|^2 w_l\,dm_\lambda.
\tag{14.3.9}
$$

 To see this, convolve with a smooth cutoff equal to one through $l$. Its kernel and its derivative divided by $l$ are bounded by $C_B k_l$ by repeated finite differences. Use Cauchy–Schwarz and $k_l*k_{D_0}\le C_B k_{\min(l,D_0)}$, then compare that last kernel with $k_l$. For the convolution estimate split the integral according to which distance is at least half the separation, using the bounded first norms. If the separation is below the reciprocal of the smaller parameter, use the smaller kernel's supremum bound instead. The estimate holds for vector $Q$ as well.

The smooth multiplier $T_N$ is the sum over $D_0=N,2N,4N,\ldots$ of multipliers $\vartheta(k/D_0)-\vartheta(k/(2D_0))$. Each applied to a differentiable function $b$ has pointwise modulus at most

$$
C_B D_0^{-1} k_{D_0}*|\partial_\theta b|.
$$

 Indeed divide the smooth annular symbol by $ik$ and use the same kernel estimate. This also defines the high term after radial integration, by absolute bounds or first by truncation and passage in norm. For fixed $r<1$ use the second norm in the $\zeta$ angle and $\beta$ together. Write

$$
W=\sum_{l\ge1}\zeta^{l-1} W_{l-1}(\lambda),\qquad
                   \deg W_{l-1}\le l,\qquad
       a_l^2=l^{-2}\int |W_{l-1}|^2 w_l\,dm_\lambda .
$$

 Here $W_{l-1}$ refers only to the coefficient in the ray variable. Applying [(14.3.6)](#equation-a-common-angular-operator-for-pairs-and-uniform-estimates-for-the-fields-3), [(14.3.9)](#equation-a-common-angular-operator-for-pairs-and-the-high-angular-projection), Parseval in the ray angle and summing $D_0^{-1}$ gives, with $x=1-r$,

<a id="equation-a-common-angular-operator-for-pairs-and-the-high-angular-projection-2"></a>

$$
\|T_N(a_+-a_-)(r)\|_{m\times\beta}
   \le \frac{C_{\delta,B}}{N}
     \left(\sum_{l\ge1}r^{2l-2}(x^{-1}+l)^2
                      (1+l/N)^B l^2 a_l^2\right)^{1/2}.
\tag{14.3.10}
$$

 In the first step one uses the square of the kernel convolution bound integrated against $\beta$, hence $w_{D_0}$ rather than $\beta$ on the right. No angular smoothness of the law is used. Also

<a id="equation-a-common-angular-operator-for-pairs-and-the-high-angular-projection-3"></a>

$$
\sum_l a_l^2
                      \le C_B\big(Q_\beta(Fh)^2+Q_\beta(h)^2\big).
\tag{14.3.11}
$$

 For this last assertion we need care about the product $f h'$. We justify it separately in [Lemma 14.3.1(vi)](#part-a-common-angular-operator-for-pairs-product-estimate-and-radial-summation), including the possible constant coefficient of $h$.

<a id="part-a-common-angular-operator-for-pairs-product-estimate-and-radial-summation"></a>

#### (vi) Product estimate and radial summation

For [(14.3.11)](#equation-a-common-angular-operator-for-pairs-and-the-high-angular-projection-3) use $f'h=(fh)'-fh'$. The terms $(fh)',h'$ are immediate since their coefficient of index $l-1$ is $l$ times the corresponding coefficient of degree $l$. Multiplication by $f$ is bounded on the sequence norm

$$
\sum_{l\ge1} l^{-2}\|b_{l-1}\|_{2,w_l}^2 .
$$

 In fact group $l$ in $[L,2L)$ for dyadic $L$. Within a group $w_l\asymp_B w_L$. An input group $J$ can contribute to an output group $L$ only for $J\le L$, by analyticity in $\zeta$. Since $w_L\le (L/J)w_J$, and multiplication by $f$ contracts the full ray second norm at each $\lambda$, the group norm of the output from that input, including the reciprocal degree, is at most $C_B(J/L)^{1/2}$ times the input group norm. This geometric sequence is summable. This proves [(14.3.11)](#equation-a-common-angular-operator-for-pairs-and-the-high-angular-projection-3), with no extra term from the constant of $h$. In particular the term $f' h(0)$ remains included in the product derivative when $h$ is constant.

For $N\le n<2N$, take the joint $\ell^2$ and $L^2(\beta)$ norm of $T_N\mathfrak B_n(a_+-a_-)$ in that group. Minkowski and Parseval in the ray angle bound it by

$$
C_\alpha N^\alpha\int_0^1 r^N(1-r)^\alpha
                             \|T_N(a_+-a_-)(r)\|_{m\times\beta}\,dr .
$$

 Use [(14.3.10)](#equation-a-common-angular-operator-for-pairs-and-the-high-angular-projection-2) and split its sum at dyadic $L\le l<2L$. The factor for the group $(\sum_{L\le l<2L}a_l^2)^{1/2}$ is at most

$$
\begin{aligned}
 C_{\delta,B,\alpha} N^{\alpha-1} L(1+L/N)^{B/2}
     \int_0^1 r^{N+L-1}(1-r)^\alpha((1-r)^{-1}+2L)\,dr
     \ \le\ C_{\delta,B,\alpha}
              (L/N)(1+L/N)^{B/2-\alpha}.
 \end{aligned}
$$

 The last expression is summable on the dyadic ratio in both directions. Thus the total transition cost in second norm is bounded by $C_{\delta,B,\alpha}(\sum_l a_l^2)^{1/2}$. This argument also justifies passage from finite angular cutoffs in [(14.3.8)](#equation-a-common-angular-operator-for-pairs-and-one-polynomial-per-total-degree-2), since the tail of $\sum D_0^{-1}$ tends to zero for each $N$ and the estimates give a summable squared majorant over $N$.

By [(14.3.5)](#equation-a-common-angular-operator-for-pairs-and-uniform-estimates-for-the-fields-2)–[(14.3.8)](#equation-a-common-angular-operator-for-pairs-and-one-polynomial-per-total-degree-2), including the constant coefficient of $H$, the series $p=\sum\zeta^n p_n$ satisfies

$$
\|uh-p\|_\beta
                \le C_{\delta,B}
                          (\|h\|_\beta+Q_\beta(h)+Q_\beta(Fh)).
$$

 Here take any fixed integer $\alpha>B+4$ depending only on $B$. The construction is linear in $h$. It defines an analytic coefficient series since the polynomials $p_n$ have the precise angular supports, and for Haar the right side is finite. Now $G=hJ-D_F p=C h+D_F(uh-p)$ proves [(14.3.1)](#equation-a-common-angular-operator-for-pairs-and-statement-and-angular-square-sum) for the smooth data. In particular the equation follows without any norm assumption at an individual singular law. When [(14.3.1)](#equation-a-common-angular-operator-for-pairs-and-statement-and-angular-square-sum) is finite, equality in $X_\beta$ follows from the coefficient identity and contractivity of multiplication by $F$ there.

For general data first construct these linear choices for $F(\tau z,\tau w)$ as $\tau\uparrow1$, with the same constants. On the countable set of input monomials all output homogeneous coefficients are bounded by the Haar estimate. Take a common diagonal subsequence and extend linearly on polynomials. The equations pass coefficientwise. For each fixed polynomial $h$ and $\beta$, to pass [(14.3.1)](#equation-a-common-angular-operator-for-pairs-and-statement-and-angular-square-sum) it suffices to have convergence of $Q_\beta(F(\tau\cdot)h)$ when $Q_\beta(Fh)$ is finite. Write

$$
F(\tau\cdot)h=(Fh)(\tau\cdot)
                        + F(\tau\cdot)(h-h(\tau\cdot)).
$$

 The first term converges in the square sum by dominated convergence. For a fixed monomial $z^j w^k$, multiplication by it with input $F(\tau\cdot)$ costs at most

$$
C_{j,k,B}\left(1+\sum_{l\ge1} l\,\tau^{2l}
                            \int|F_l|^2\,dm_\lambda\right)^{1/2}
                   \le C_{j,k,B}(1-\tau)^{-1/2}
$$

 in $Q_\beta$, since $w_l\le l$ and the Haar squares sum to at most one. Each coefficient of $h-h(\tau\cdot)$ is $O_h(1-\tau)$. This proves the required convergence. Lower semicontinuity on the left is termwise Fatou. The chosen subsequence used only Haar, so the assertion holds simultaneously for all laws.

<a id="part-a-common-angular-operator-for-pairs-doubling-verification"></a>

#### (vii) Doubling verification

Let $I_l(v)$ be the arc of radius $1/l$ centered at $v$, and write $W_l(v)=l\beta(I_l(v))$. By doubling, for some $s=s(D)$ and constant $C_D$,

$$
W_l(v)\le C_D(1+l d(v,u))^s W_l(u).
$$

 Also $w_l\le C_D W_l$ if $B>s+2$, by dyadic annuli. We show

<a id="equation-a-common-angular-operator-for-pairs-and-doubling-verification"></a>

$$
\int |Q|^2 W_l\,dm_\lambda\le C_D\int |Q|^2\,d\beta
                                    \qquad(\deg Q\le l).
\tag{14.3.12}
$$

 Fix $A_0>s+3$, and set $Q^\#(v)=\sup_u |Q(u)|/(1+l d(v,u))^{A_0}$. By the smooth reproducing kernel bound of [(14.3.9)](#equation-a-common-angular-operator-for-pairs-and-the-high-angular-projection) with arbitrarily large decay,

$$
Q^\#(v)\le C\int l(1+l d(v,u))^{-A_0}|Q(u)|\,dm_\lambda(u),
 \qquad
       \sup_{d(v,u)\le1/l}|\partial_\theta Q(u)|
                                                    \le C l Q^\#(v).
$$

 For the first inequality use $1+l d(v,u)\le(1+l d(v,x))(1+l d(x,u))$ at the reproducing center $x$ before taking the supremum. The second follows by the differentiated kernel, taking decay larger than $A_0+2$. Hence $\int (Q^\#)^2 W_l\,dm_\lambda\le C_D\int |Q|^2W_l\,dm_\lambda$, by Cauchy–Schwarz and the displayed weight comparison. For $d(v,u)\le\epsilon/l,\ 0<\epsilon<1$, one has

$$
|Q(v)|^2\le2|Q(u)|^2+C\epsilon^2(Q^\#(v))^2.
$$

 Average $u$ there against normalized $\beta$, then integrate $v$ with $W_l\,dm_\lambda$. The first term costs at most $C_{D,\epsilon}\int|Q|^2d\beta$ by doubling at the two radii and the length of the small arc. In the second term the factor is still $C\epsilon^2$. Choose $\epsilon$ small depending only on $D$ and absorb. This proves [(14.3.12)](#equation-a-common-angular-operator-for-pairs-and-doubling-verification), the claimed $Q_\beta$ estimate and [(14.3.2)](#equation-a-common-angular-operator-for-pairs-and-statement-and-angular-square-sum-2). The proof uses centers throughout the circle. Doubling only on a proper closed support would not give the required weight comparison.

<a id="part-a-common-angular-operator-for-pairs-what-this-leaves-open"></a>

#### (viii) What this leaves open

For $h=1$ the only extra term in [(14.3.1)](#equation-a-common-angular-operator-for-pairs-and-statement-and-angular-square-sum) is $Q_\beta(F)$. It uses angular averaging at the reciprocal homogeneous degree. Uniform boundedness of $F$ controls $\sum_l |F_l(\lambda)|^2$ at every angle, but integrating each summand against a different weight $w_l$ is an extra requirement. This operator estimate does not establish uniform division for arbitrary angular laws, nor does it bound the algebra norm of the output. One can ask whether one can localize transitions to avoid the frequencies where these angular averages become large.

<a id="proposition-an-angular-square-sum-test-with-arbitrarily-high-dimension"></a>

### Proposition 14.3.2. An angular square sum test with arbitrarily high dimension

The extra square sum in [Lemma 14.3.1](#lemma-a-common-angular-operator-for-pairs-and-doubling-laws) can grow to the full number of active scales in squared norm, even on a single fixed non-atomic angular probability of full support with upper mass bounds of every order below one. The rows can have a constant bounded inverse. We also give a sufficient condition using only the mass at exceptional locations and scales.

<a id="part-an-angular-square-sum-test-with-a-fixed-law"></a>

#### (i) A fixed law

Use $B>2$ fixed in [Lemma 14.3.1](#lemma-a-common-angular-operator-for-pairs-and-doubling-laws) and its kernels $k_l$. There is a circle probability $\beta$, non-atomic and of full support, such that for every $0<s<1$,

$$
\beta(I)\le C_s |I|^s
$$

 on all arcs, but for each positive integer $N$ some algebra pair $F$ with $\delta\le|F|\le1$, for any preassigned $0<\delta<1$, satisfies

<a id="equation-an-angular-square-sum-test-with-arbitrarily-a-fixed-law"></a>

$$
Q_\beta(F)^2\ge c_{\delta,B}N .
\tag{14.3.13}
$$

 Use an increasing sequence of integers $M_j$, $j\ge1$, with $M_{j+1}$ divisible by $M_j$ and arbitrarily large relative to earlier choices. Set

$$
b_j=2^{-j-10},\qquad
             E=\{\lambda:|1-\lambda^{M_j}|\le b_j
                                      \text{ for all }j\}.
$$

 We describe a probability $\sigma$ on $E$. At step $j$ use closed arcs of radius $a_j=b_j/(2M_j)$ centered at $M_j$-th roots of unity. Use all arcs at step one, and inside each retained arc keep all the next arcs entirely contained there. Every parent has at least $c a_j M_{j+1}$ children for an absolute $c>0$. Split masses equally among children, starting with equal masses. This defines a probability on the nested intersection. If $m_j$ is the largest interval mass, then

$$
m_j\le M_j^{-1} C^j\prod_{h<j}b_h^{-1}.
$$

 Require, for instance, $\log M_j\ge j^4+100j$, in addition to the separation below. Then $m_j\le C_s a_j^s$ for each $s<1$. For $a_{j+1}\le |I|\le a_j$, the arc meets at most a constant number of level $j$ parents. For $|I|<1/M_{j+1}$, use $C m_{j+1}$. Otherwise use the number of children met and the equal splitting to bound the mass by $C m_j |I|/a_j\le C_s |I|^s$. Increasing constants for large arcs proves the claimed estimates for $\sigma$, hence also for $\beta=(\sigma+m)/2$, where $m$ is angular Haar.

<a id="part-an-angular-square-sum-test-with-bounded-analytic-data"></a>

#### (ii) Bounded analytic data

On the angular circle use real polynomials

$$
A_j(\lambda)=|1-\lambda^{M_j}|^2/4,\qquad
        p_j=A_j\prod_{h<j}(1-A_h),\qquad D_j=\sum_{h\le j} M_h .
$$

 These are nonnegative with $\sum_{j\le N}p_j\le1$ by telescoping. The angular coefficient $\lambda^{D_j}p_j(\lambda)$ is a polynomial with powers between zero and $2D_j$. Thus

$$
P_N(\zeta,\zeta\lambda)
               =\sum_{j\le N}\zeta^{2D_j}\lambda^{D_j}p_j(\lambda)
$$

 defines an analytic bidisk polynomial of norm at most one. For $\lambda\in E$, and $1/M_j\le t\le2/M_j$, the factor $A_j(\lambda e^{it})$ is bounded below absolutely. Each earlier defect satisfies

$$
|1-(\lambda e^{it})^{M_h}|
                        \le b_h+2M_h/M_j .
$$

 Taking the ratios large ensures $\sum_{h<j} A_h(\lambda e^{it})\le1/4$, so $p_j(\lambda e^{it})\ge c>0$. Since $2D_j\asymp M_j$, integrating over these shifts against $k_{2D_j}$ gives a positive contribution bounded below independently of $j$. Integrate next over $\sigma$. The pair

$$
F=(\delta,\sqrt{1-\delta^2}\,P_N)
$$

 proves [(14.3.13)](#equation-an-angular-square-sum-test-with-arbitrarily-a-fixed-law), and $(1/\delta,0)^{\mathsf T}$ inverts it. In particular bounds on the size of small arcs without lower bounds on neighboring arcs do not suffice for the square sum criterion. For every finite test one can also approximate $\beta$ weakly by strictly positive trigonometric polynomial densities preserving half the lower bound, since the finitely many kernel averages are continuous.

<a id="part-an-angular-square-sum-test-with-a-sufficient-condition-with-exceptional-mass"></a>

#### (iii) A sufficient condition with exceptional mass

Here is one useful variant in the other direction. For dyadic $L$ define $w_L=k_L*\beta$ as in [Lemma 14.3.1](#lemma-a-common-angular-operator-for-pairs-and-doubling-laws). Fix $B>2$ and $a>0$ sufficiently small depending on $B$. For $A>0$ set

$$
E_L=\{v:\ w_L(v)> A L\,\beta(I(v,a/L))\},\qquad
             \mathcal E=\sum_{L=1,2,4,\ldots}\int_{E_L} w_L\,dm .
$$

 Use open arcs, immaterial for Haar integration at the centers. For any bounded analytic column $f$,

<a id="equation-an-angular-square-sum-test-with-arbitrarily-a-sufficient-condition-with-exceptional-mass"></a>

$$
Q_\beta(f)^2
          \le C_B A\|f\|_\beta^2+
                                  C_B\mathcal E\|f\|_\infty^2.
\tag{14.3.14}
$$

 Indeed $w_L(v)\le (1+L d(v,u))^B w_L(u)$ by the kernel formula, without doubling. For any polynomial $Q$ of degree at most $2L$, the maximal estimate in the proof of [(14.3.12)](#equation-a-common-angular-operator-for-pairs-and-doubling-verification) therefore applies with $w_L$, taking a sufficiently large decay exponent and maximal exponent. It gives

$$
\int_{E_L^c}|Q|^2 w_L\,dm
       \le C A\int |Q|^2d\beta+C_B a^2\int |Q|^2w_L\,dm .
$$

 For this calculation average $|Q(u)|^2$ on $I(v,a/L)$ as in [(14.3.12)](#equation-a-common-angular-operator-for-pairs-and-doubling-verification) and use the defining bound on $E_L^c$ for the first term. The error is absorbed after adding the integral on $E_L$ to both sides. Apply to each coefficient with $L\le l<2L$, using comparability of the weights in that group and $\sum_l |f_l(v)|^2\le\|f\|_\infty^2$ by ray Parseval. This proves [(14.3.14)](#equation-an-angular-square-sum-test-with-arbitrarily-a-sufficient-condition-with-exceptional-mass). In particular if $\mathcal E$ is bounded the estimate in [Lemma 14.3.1](#lemma-a-common-angular-operator-for-pairs-and-doubling-laws) gives a bounded second-norm inverse for $h=1$, with constants allowed to depend on $A,B,\mathcal E,\delta$. The cost for a general $h$ under this criterion can include its supremum norm, so [(14.3.2)](#equation-a-common-angular-operator-for-pairs-and-statement-and-angular-square-sum-2) does not follow by the same argument.

The example in [Proposition 14.3.2(ii)](#part-an-angular-square-sum-test-with-bounded-analytic-data) suggests a separate treatment of scales where the angular law lives on very small parts of reciprocal-degree intervals. Failure of [(14.3.14)](#equation-an-angular-square-sum-test-with-arbitrarily-a-sufficient-condition-with-exceptional-mass) to give a uniform cost at those scales says nothing by itself about the actual inverse.

<a id="proposition-the-angular-column-quotient-for-doubling-laws"></a>

### Proposition 14.3.3. The angular column quotient for doubling laws

Use [Proposition 14.1.1](#proposition-large-angular-degrees-in-the-quotient-on-rotating-lines)–[Proposition 14.1.3](#proposition-finite-angular-duality-and-a-scalar-recurrence) and [Lemma 14.3.1](#lemma-a-common-angular-operator-for-pairs-and-doubling-laws). We give a lower bound on the quotient for columns of **every** length. For a fixed law this controls a particular Koszul equation. The passage to the adjoint row for general lengths in [Proposition 14.1.3](#proposition-finite-angular-duality-and-a-scalar-recurrence) uses a change of law.

<a id="part-the-angular-column-quotient-for-doubling-target-and-result"></a>

#### (i) Target and result

Use $z=\zeta,\ w=\lambda\zeta$, probability $m_{\mathbb T}$ in the ray angle and probability $\beta$ in $\lambda$. Let $\mathcal K_\beta=H^2_\zeta(L^2(\beta))$, $X_\beta$ its closed subspace with coefficient $n$ in $\mathcal P_n=\operatorname{span}(1,\ldots,\lambda^n)$, and $P=P_{X_\beta}$ (also componentwise). For every $m\ge1,\ 0<\delta<1$, every bidisk algebra column $N$ of length $m$ with $\delta\le |N|\le1$ on the closed bidisk, and every full-support doubling angular law of constant at most $D$,

<a id="equation-the-angular-column-quotient-for-doubling-laws-target-and-result"></a>

$$
\boxed{\qquad
    \|(1-P)y\|_\beta\le C_{m,\delta,D}\|(1-P)Ny\|_\beta
                          \qquad(y\in\mathcal K_\beta).
          \qquad}
\tag{14.3.15}
$$

 The norm here is the joint second norm. We use no lower density bound. We first prove a version for arbitrary laws on a restricted input with an additional cost on the **error** of analytic approximation to the product.

<a id="part-the-angular-column-quotient-for-doubling-a-derivative-of-the-scalar-input"></a>

#### (ii) A derivative of the scalar input

Let $y$ be a finite sum of $\zeta^n y_n(\lambda)$ with $y_n$ Laurent supported in $[-n,2n]$. Let $K$ be any bidisk polynomial column and put $E=Ny-K$. With $Q_\beta$ of [Lemma 14.3.1](#lemma-a-common-angular-operator-for-pairs-and-doubling-laws) using these specified representatives (also for Laurent polynomials), for each $B>2$,

<a id="equation-the-angular-column-quotient-for-doubling-laws-a-derivative-of-the-scalar-input"></a>

$$
\|(1-P)y\|_\beta\le C_{m,\delta,B}
        (\|E\|_\beta+ Q_\beta(E)+Q_\beta(N\otimes E)).
\tag{14.3.16}
$$

 A prime denotes derivative in $\zeta$ for fixed $\lambda$. For any row $Y$ with $YN=1$, put

$$
a_Y=Y K'-(Y N')(Y K).
$$

 Direct expansion of $K=Ny-E$ gives the exact identity

<a id="equation-the-angular-column-quotient-for-doubling-laws-a-derivative-of-the-scalar-input-2"></a>

$$
a_Y=y'-Y E'+(Y N')(Y E).
\tag{14.3.17}
$$

 This uses no derivative of $Y$. Take $Y_+,Y_-$ from [(14.3.4)](#equation-a-common-angular-operator-for-pairs-and-uniform-estimates-for-the-fields), transposed, solving in $w,z$ respectively. On the left of [(14.3.17)](#equation-the-angular-column-quotient-for-doubling-laws-a-derivative-of-the-scalar-input-2) the two chart formulas use only $Y,N,K$ with exactly one prime in each term. Thus at every radius, $a_+$ has nonnegative angular support, and the ray coefficient $n-1$ of $a_-$ has angular support bounded above by $n$, as in [Lemma 14.3.1(ii)](#part-a-common-angular-operator-for-pairs-the-scalar-and-two-one-sided-derivatives).

On the right, $W=(E',N'\otimes E)$ is analytic on each ray and

$$
\int_{\mathbb D}|W|^2(1-|\zeta|)\,dA
                            \le C\int_{\mathbb T}|E|^2\,dm_{\mathbb T}.
$$

 Indeed $N'\otimes E=(N\otimes E)'-N\otimes E'$ and the weighted derivative norm follows from the monomial identity. This proves the analogue of [(14.3.5)](#equation-a-common-angular-operator-for-pairs-and-uniform-estimates-for-the-fields-2) for $y'-a_+$. The difference $a_+-a_-$ is a linear combination of $W$ with bounded coefficients having angular derivatives bounded by $C_{m,\delta}/(1-r)$, giving exactly [(14.3.6)](#equation-a-common-angular-operator-for-pairs-and-uniform-estimates-for-the-fields-3) with this $W$.

For $n\ge1$ take $p_n$ of [(14.3.8)](#equation-a-common-angular-operator-for-pairs-and-one-polynomial-per-total-degree-2) using these fields, with $\alpha>B+4$, and take $p_0=y_0$. Then $p_n\in\mathcal P_n$. By [(14.3.7)](#equation-a-common-angular-operator-for-pairs-and-one-polynomial-per-total-degree) the error of the first term in [(14.3.8)](#equation-a-common-angular-operator-for-pairs-and-one-polynomial-per-total-degree-2) is at most $C\|E\|_\beta$ in joint second norm. For the transition, the $\zeta^{l-1}$ coefficient of $W$ has angular support in $[-l,2l]$. Apply [(14.3.9)](#equation-a-common-angular-operator-for-pairs-and-the-high-angular-projection) at $2l$ using $w_{2l}\asymp_B w_l$, where $w_l=k_l*\beta$. Therefore [(14.3.10)](#equation-a-common-angular-operator-for-pairs-and-the-high-angular-projection-2) and the radial summation in [Lemma 14.3.1(vi)](#part-a-common-angular-operator-for-pairs-product-estimate-and-radial-summation) bound the transition in joint second norm by

$$
C\left(\sum_{l\ge1} l^{-2}
                    \|W_{l-1}\|_{2,w_l}^2\right)^{1/2}
                 \le C'(Q_\beta(E)+Q_\beta(N\otimes E)).
$$

 The last step follows by the same product identity and dyadic multiplier estimate used for [(14.3.11)](#equation-a-common-angular-operator-for-pairs-and-the-high-angular-projection-3), since $N$ is analytic and contractive in the ray variable. Neither its proof nor [(14.3.9)](#equation-a-common-angular-operator-for-pairs-and-the-high-angular-projection) requires nonnegative angular frequencies of the input. For fixed $N$ in the algebra the fields in [(14.3.17)](#equation-the-angular-column-quotient-for-doubling-laws-a-derivative-of-the-scalar-input-2) are $O_{N,y,K,\delta}((1-r)^{-1})$ by Cauchy estimates. Thus the radial integrals exist, and when the right side is finite the cutoff limit is justified by [(14.3.10)](#equation-a-common-angular-operator-for-pairs-and-the-high-angular-projection-2) and the summable dyadic estimate, exactly as there. For infinite right side [(14.3.16)](#equation-the-angular-column-quotient-for-doubling-laws-a-derivative-of-the-scalar-input) is automatic. This proves [(14.3.16)](#equation-the-angular-column-quotient-for-doubling-laws-a-derivative-of-the-scalar-input).

<a id="part-the-angular-column-quotient-for-doubling-removal-of-the-restrictions-for-doubling-laws"></a>

#### (iii) Removal of the restrictions for doubling laws

For a doubling law choose $B$ as in [(14.3.12)](#equation-a-common-angular-operator-for-pairs-and-doubling-verification). The degree $l$ coefficients of $E,N\otimes E$ are Laurent supported in $[-l,2l]$. Use [(14.3.12)](#equation-a-common-angular-operator-for-pairs-and-doubling-verification) at $2l$ with comparability of weights to bound both square sums by $C_D\|E\|_\beta$ after taking square roots. Here $\|N\otimes E\|_\beta\le\|E\|_\beta$. Infimize over $K$ by density. This proves [(14.3.15)](#equation-the-angular-column-quotient-for-doubling-laws-target-and-result) for the restricted inputs and then their closure by truncating in the ray degree.

For arbitrary $y$, let $y_n^0=P_{\mathcal L_{n,n}}y_n$ in [Proposition 14.1.2](#proposition-angular-distance-from-the-analytic-interval-and-total-degree). By [(14.1.5)](#equation-angular-distance-from-the-analytic-interval-and-statement) with slope parameter 1, the omitted part has

$$
\|y-y^0\|_\beta\le C_{m,\delta}\|(1-P)Ny\|_\beta ,
$$

 since every omitted increment has $d>n$. This uses only the fixed-ratio transfer in [Proposition 14.1.2](#proposition-angular-distance-from-the-analytic-interval-and-total-degree). Apply the restricted bound to $y^0$, using $\|(1-P)Ny^0\|\le\|(1-P)Ny\|+\|y-y^0\|$. This proves [(14.3.15)](#equation-the-angular-column-quotient-for-doubling-laws-target-and-result). A separate check of the zero degree is that $y_0^0$ is constant while every nonconstant direction at degree zero was already removed by [(14.1.5)](#equation-angular-distance-from-the-analytic-interval-and-statement).

<a id="part-the-angular-column-quotient-for-doubling-which-division-follows"></a>

#### (iv) Which division follows

Let $F$ be a row of length $m\ge2$ with this gap and write $d=\iota_F$ on the exterior powers of $\mathbb C^m$. Identify the top power with scalars so $d_m$ is multiplication by a signed permutation of $F^{\mathsf T}$, a column $N$. For every $K\in X_\beta(\wedge^{m-2})$ with $dK=0$ there is $G\in X_\beta(\wedge^{m-1})$ with

<a id="equation-the-angular-column-quotient-for-doubling-laws-which-division-follows"></a>

$$
dG=K,\qquad \|G\|_\beta\le C_{m,\delta,D}\|K\|_\beta .
\tag{14.3.18}
$$

 Indeed on the rays take a bounded disk inverse $Y_0$ measurable in the angular parameter and set $U=Y_0\wedge K$ in $\mathcal K_\beta$. Then $dU=K$. Take any algebra inverse $J$ of this fixed row, without a uniform bound. The difference $U-J\wedge K$ is closed, hence equals $Ny$ for $y=J\wedge(U-J\wedge K)$ by the Koszul identity. Now $(1-P)Ny=(1-P)U$ has norm at most $C_{m,\delta}\|K\|_\beta$. By [(14.3.15)](#equation-the-angular-column-quotient-for-doubling-laws-target-and-result) the choice $G=J\wedge K+N P y=U-N(1-P)y$ proves [(14.3.18)](#equation-the-angular-column-quotient-for-doubling-laws-which-division-follows).

For $m=2$ this gives another proof of the right inverse bound of [Lemma 14.3.1](#lemma-a-common-angular-operator-for-pairs-and-doubling-laws), without its common prescription across laws. For $m>2$, [(14.3.18)](#equation-the-angular-column-quotient-for-doubling-laws-which-division-follows) is one step of the complex and does not solve the scalar right hand side. Nor can one use [(14.1.9)](#equation-finite-angular-duality-and-a-scalar-recurrence-equivalence) directly on this class of laws. Its finite reversal changes the angular masses, and [(14.3.15)](#equation-the-angular-column-quotient-for-doubling-laws-target-and-result) has yet to be proved uniformly on finite laws. The first issue in extending [(14.3.17)](#equation-the-angular-column-quotient-for-doubling-laws-a-derivative-of-the-scalar-input-2) to the preceding step is that the derivative of a preimage is only determined modulo a varying kernel. One possibility is to use a bounded mixed Koszul transition with the doubly negative quadrant removed, controlling the cost of splitting it at the homogeneous angular scale.

<a id="proposition-thin-angular-transitions-and-increasing-distance-indices"></a>

### Proposition 14.3.4. Thin angular transitions and increasing distance indices

We test an interpolation step for [Lemma 14.3.1](#lemma-a-common-angular-operator-for-pairs-and-doubling-laws). Even if the transition is a bounded Euclidean column on the angular circle and its two frequency parts are very close to the edges of the allowed interval, subtracting polynomials on those intervals can cost the full square root of the number of scales in one angular law. The example is incompatible with a necessary product estimate for actual division. We give the latter check without specifying a row in advance.

<a id="part-thin-angular-transitions-and-increasing-distance-a-simultaneous-obstruction"></a>

#### (i) A simultaneous obstruction

Use the coefficients in $z=\zeta,\ w=\lambda\zeta$ and the spaces of [Proposition 14.1.2](#proposition-angular-distance-from-the-analytic-interval-and-total-degree). Let $k\ge1,\ R>10$, and prescribe any finite sequence of desired upper bounds $\eta_j>0$ on the relative width. There are integers $n_{j+1}\ge R n_j,\ d_j\ge1,\ d_j/n_j<\eta_j$ (also $d_j/n_j<1/R$), an angular probability $\beta$ with strictly positive polynomial density, and trigonometric polynomials

$$
b_j=u_j-v_j,\qquad
     \operatorname{spec} u_j\subset[-2d_j,-d_j/2],\quad
     \operatorname{spec} v_j\subset[n_j+d_j/2,n_j+2d_j],
$$

 such that

<a id="equation-thin-angular-transitions-and-increasing-distance-indices-a-simultaneous-obstruction"></a>

$$
\sup_\lambda\sum_j |b_j(\lambda)|^2\le1,\qquad
  \boxed{\quad
        \inf_{p_j\in\mathcal P_{n_j}}\sum_j
                 \|v_j-p_j\|_{L^2(\beta)}^2 \ge k/8 .
        \quad}
\tag{14.3.19}
$$

 Here $\mathcal P_n$ uses angular frequencies $0,\ldots,n$. The quotient cost arises even for arbitrary separate choices of $p_j$ knowing the entire law. The $b_j$ have the usual band derivative bounds $\|\partial_\theta^l b_j\|_\infty\le C_l n_j^l$ by their degrees.

Put $M_j=n_j+2d_j$ and

$$
A_j=|1-\lambda^{M_j}|^2/4,\quad
       p_j^0=\prod_{h<j}(1-A_h),\qquad
       u_j=\tfrac12\lambda^{-d_j}p_j^0,\quad
       v_j=\tfrac12\lambda^{n_j+d_j}p_j^0 .
$$

 Take a strictly positive polynomial probability density $r$ on the angular circle with $\int |1-\lambda|^2 r\,dm/4\le1/(8k)$. A sufficiently high Fejér kernel plus a sufficiently small constant mixture suffices. Set

$$
d\beta=\prod_{j\le k}r(\lambda^{M_j})\,dm .
$$

 Choose $d_j>100(1+\deg r)\sum_{h<j} M_h+10$, then $n_j$ sufficiently large to meet all the inequalities, successively. The last nonconstant frequency dominates earlier choices, so $\beta$ is a probability and $\int A_j d\beta\le1/(8k)$, expanding the product with the one extra factor at $j$. Consequently

$$
\int |p_j^0|^2 d\beta\ge1-2\sum_{h<j}\int A_h\,d\beta
                                \ge3/4 .
$$

 The stated width bounds hold by the degree of $p_j^0$. The column bound follows by summing $|b_j|^2=A_j(p_j^0)^2\le A_j p_j^0$, which telescopes.

In fact with $\mathcal L_{n,d}$ as in [Proposition 14.1.2](#proposition-angular-distance-from-the-analytic-interval-and-total-degree),

<a id="equation-thin-angular-transitions-and-increasing-distance-indices-a-simultaneous-obstruction-2"></a>

$$
v_j\in\mathcal L_{n_j,2d_j}\ominus
                        \mathcal L_{n_j,\lfloor d_j/2\rfloor}.
\tag{14.3.20}
$$

 Test $v_j$ against a monomial in the smaller interval. After including $p_j^0$ and the factors before $j$, the exponent is strictly between zero and $M_j$: its distances to the endpoints before these additions were at least $d_j/2$. No frequency of $r(\lambda^{M_j})$ can cancel it. No later factor can contribute by the choices of $d_h$. This proves orthogonality. The other term $u_j$ satisfies the same orthogonality by shifting its central exponent downward by $M_j$. Since $\|v_j\|_\beta^2\ge3/16$, [(14.3.19)](#equation-thin-angular-transitions-and-increasing-distance-indices-a-simultaneous-obstruction) follows.

<a id="part-thin-angular-transitions-and-increasing-distance-the-product-constraint"></a>

#### (ii) The product constraint

In $\mathcal K_\beta=H^2_\zeta(L^2(\beta))$, write $X_\beta=\bigoplus_{n\ge0}\zeta^n\mathcal P_n$, and $Y=\mathcal K_\beta\ominus X_\beta$. Put $y=\sum_j\zeta^{n_j}v_j$. For **every** analytic algebra column $N$ of arbitrary length, $|N(0,0)|\ge\delta$,

<a id="equation-thin-angular-transitions-and-increasing-distance-indices-the-product-constraint"></a>

$$
\|P_Y N y\|_\beta\ge\delta\|y\|_\beta.
\tag{14.3.21}
$$

 Indeed in degree $n_j$, the part originating from $v_i$, $i<j$, has angular degree interval contained in $\mathcal L_{n_j,2d_i}$. This is because multiplication at total degree $n_j-n_i$ adds between zero and $n_j-n_i$ to an angular index. Since $2d_i<d_j/2$, [(14.3.20)](#equation-thin-angular-transitions-and-increasing-distance-indices-a-simultaneous-obstruction-2) makes all these terms orthogonal to $v_j$. Project each of the indicated output degrees further onto the one-dimensional angular span of $v_j$, retaining exactly $N(0,0) v_j$. This proves [(14.3.21)](#equation-thin-angular-transitions-and-increasing-distance-indices-the-product-constraint). The same proof works with no special formula if the successive occupied distance intervals are disjoint and strictly increasing in the order of the occupied total degrees.

For the actual pair problem a scalar $y$ obtained from [(14.1.4)](#equation-large-angular-degrees-in-the-quotient-on-where-a-pair-of-large-inverse) has bounded product distance for the corresponding kernel column even if $\|y\|$ were arbitrarily large. Thus [(14.3.19)](#equation-thin-angular-transitions-and-increasing-distance-indices-a-simultaneous-obstruction) cannot give such witnesses. Conversely the simple bounds on degree, derivative size and pointwise squared sum of the angular transitions alone cannot prove the desired estimate. One possibility is to exploit the forced interaction across **decreasing** distance indices. A multiplication at a later time can only preserve or lower the distance index in [(14.1.6)](#equation-angular-distance-from-the-analytic-interval-and-propagation-of-the-orthogonal-increments).

<a id="proposition-ordered-transport-for-the-angular-quotient"></a>

### Proposition 14.3.5. Ordered transport for the angular quotient (conditional)

This result concerns arbitrary angular probabilities. We use a joint delay for both axes. It forces a quantitative supply of earlier inputs with **both** indices separated, even when the set of observed output indices is chosen after the parent and the vector. There is no upper bound on the total degrees. The probability version at $S_z=1$ uses the same measure at the two ends, up to a deletion of small mass.

<a id="part-ordered-transport-for-the-angular-quotient-order-of-propagation"></a>

#### (i) Order of propagation

Use [Proposition 14.1.1](#proposition-large-angular-degrees-in-the-quotient-on-rotating-lines)–[Proposition 14.1.3](#proposition-finite-angular-duality-and-a-scalar-recurrence). Fix $m,\delta$, an algebra column $\delta\le|N|\le1$ on the closed bidisk and $(z,w)=(\zeta,\zeta t)$ with independent laws $dm(\zeta)d\beta(t)$, where $\beta$ is arbitrary. Put $\mathcal K=H^2_\zeta(L^2(\beta))$, $X=\bigoplus_{n\ge0}\zeta^n\mathcal P_n(t)$, $Y=\mathcal K\ominus X$. As in [Proposition 14.1.2](#proposition-angular-distance-from-the-analytic-interval-and-total-degree) write

$$
\mathcal L_{n,d}=t^{-d}\mathcal P_{n+2d},\qquad
 E_{n,d}=\mathcal L_{n,d}\ominus\mathcal L_{n,d-1}
                   \quad(d\ge1).
$$

 We use the letter $E$ for the subspace here. Label $\zeta^n E_{n,d}$ by

$$
(i,j)=(n+d,-d)\in\Gamma
         =\{(i,j)\in\mathbb Z^2:i+j\ge0,\ j<0\}.
$$

 Write $P_A$ for orthogonal projection on the indicated sum for $A\subset\Gamma$, also on arrays, and for any integer $c$ put

$$
D_c(A)=\{(u,v)\in\Gamma:\ u\le i-c,\ v\le j-c
                                 \text{ for some }(i,j)\in A\}.
$$

 Thus an input in $D_l(A)$, $l>0$, is at least $2l$ degrees earlier than some output, with distance index at least $l$ larger and with $n+d$ at least $l$ smaller.

By [(14.1.6)](#equation-angular-distance-from-the-analytic-interval-and-propagation-of-the-orthogonal-increments), a single $z$ or $w$ in the compression to $Y$ increases one of $i,j$ by one and preserves the other. Components leaving $Y$ into $X$ cannot return by analytic multiplication. For $B=zw$ the action from $d>1$ shifts both indices by one, isometrically, since $t\mathcal L_{n,d}=\mathcal L_{n+2,d-1}$, with the same equation on the previous level. From $d=1$ it goes into $X$. Also $B^{-a}$, on outputs of nonnegative total degree after the shift, sends $E_{n,d}$ exactly to the increment at $(n-2a,d+a)$ in degree and distance notation. This follows by reversing the interval calculation. It sends $X$ only into distance $\le a$ or negative total degrees.

<a id="part-ordered-transport-for-the-angular-quotient-the-estimate-and-a-coupling"></a>

#### (ii) The estimate and a coupling

Take $y\in Y,\ H=P_Y Ny$. Suppose $s=S_z\ge1,\ S>s,\ \gamma>1-(2/\pi)\arcsin(1/s)$; for $s<1$ uniform inversion gives the lower bound on the whole quotient directly. Take $a\ge0,l\ge1$ integers,

$$
L=1+\log(1+(a+l)/(a+1)),\qquad K=C_{S,\gamma,m,\delta}L^\gamma .
$$

 For **every** $A\subset\Gamma$ with $d>a$ on $A$,

<a id="equation-ordered-transport-for-the-angular-quotient-the-estimate-and-a-coupling"></a>

$$
\boxed{\quad \|P_A y\|\le K\|P_{D_{-a}(A)}H\|
                          + S^2\|P_{D_l(A)}y\| .\quad}
\tag{14.3.22}
$$

 Indeed apply [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) to $N^{\mathsf T}$ and transpose, giving rows with

$$
G_z N=z^a(1-u),\quad G_w N=w^a(1-v),\qquad
               u\in z^l A(\mathbb D^2),\ v\in w^l A(\mathbb D^2)
$$

 with $\|u\|,\|v\|\le S$ and the prescribed power cost. Set

$$
U=z^{-a}G_z+u w^{-a}G_w,\qquad p=uv .
$$

 Then $UN=1-p,\ \|U\|_\infty\le K,\ B^a U$ is analytic and $p\in B^l A(\mathbb D^2)$. Thus

<a id="equation-ordered-transport-for-the-angular-quotient-the-estimate-and-a-coupling-2"></a>

$$
P_A y=P_A U P_{D_{-a}(A)}H+P_A p P_{D_l(A)}y .
\tag{14.3.23}
$$

 Use [Proposition 14.3.5(i)](#part-ordered-transport-for-the-angular-quotient-order-of-propagation) on $B^a U$ before shifting backwards, so that intermediate appearances of negative total degrees create no issue. These identities hold by uniform approximation of the analytic multipliers, then boundedness on second norms. In particular if $y$ is supported on an $A$ whose indices never differ by at least $l$ in both increasing coordinates, the first term suffices. This includes every band $a<d\le a+l$, with a bound independent of its position for $l=O(a+1)$. The tested output of $Ny$ has **padding**. Formula [(14.3.22)](#equation-ordered-transport-for-the-angular-quotient-the-estimate-and-a-coupling) does not give the same lower bound with $H$ restricted to the original band.

For $\|y\|=1$, set $\mu(i,j)=\|P_{\{(i,j)\}}y\|^2,\ h=\|H\|$. For every $\theta>0$ there is a nonnegative measure on pairs (input,output) supported on

$$
u+l\le i,\qquad v+l\le j,\qquad -j>a ,
$$

 with both marginals dominated by $\mu$, of mass at least

<a id="equation-ordered-transport-for-the-angular-quotient-the-estimate-and-a-coupling-3"></a>

$$
\frac{\mu\{d>a\}-(1+1/\theta)K^2h^2}{(1+\theta)S^4}.
\tag{14.3.24}
$$

 Indeed squaring [(14.3.22)](#equation-ordered-transport-for-the-angular-quotient-the-estimate-and-a-coupling) gives $\mu(A)\le (1+\theta)S^4\mu(D_l(A))+(1+1/\theta)K^2 h^2$. For finite supports use the elementary bipartite flow criterion, with capacities $(1+\theta)S^4\mu$ on inputs, $\mu$ on eligible outputs, and a dummy input of capacity equal to the error connected to all eligible outputs. Every output set has sufficient neighbor capacity by the displayed inequality, the exact cut condition for filling the outputs. Delete the dummy and scale down by $(1+\theta)S^4$. For countable supports restrict both sides to finite sets exhausting $\Gamma$ and add to the dummy capacity the discarded input capacity. Pass to a subsequence on all entries. Tails of both marginals are bounded by those of $\mu$, so total mass passes to the limit.

At $s=1,\ h\to0,\ a=0$ we can retain mass $1-o(1)$ for $l\le\exp(h^{-P})$, for every fixed $P>0$. Fix $\gamma<1/P$, take $h\to0$ first, then $S\downarrow1,\theta\downarrow0$, or choose the slacks decreasing slowly. In particular any set meeting each chain of such ordered steps in at most $k$ points has mass $o(1)$ for fixed $k$. For a set with no two comparable points its incoming and outgoing use at most the deficit for the following reason. For a downwards closed set $D$ (including all weak predecessors), the mass transported from $D$ to its complement is at most the deficit, since nothing enters $D$ and either marginal misses at most the deficit. For an antichain $A$ of the strict steps, $D_l(A)$ is such a set disjoint from $A$, and all mass received by $A$ comes from there. Thus $\mu(A)$ is at most twice the deficit. Partition by maximum length of a chain in the set ending at each point for the general assertion.

<a id="part-ordered-transport-for-the-angular-quotient-near-reality-gives-a-different-bound"></a>

#### (iii) Near reality gives a different bound

At $s=1$, for $0<e<1$ we may require $|\Im p|\le e$, with $K=C_{e,\gamma}L^\gamma$, any $\gamma>0$. Apply the polynomial in [Proposition 3.5.7(i)](finite-budgets-and-relaxed-moments.md#part-binary-division-with-a-nearly-real-budget-and-conclusion) fixing 0 and 1 to the constructed $p$ with $S$ sufficiently close to one. Multiply $U$ by the bounded divided difference at 1. The delay and both propagation assertions are unchanged.

If $A$ has height $\le k$ for the steps of size $l$, still with $d>a$, then

<a id="equation-ordered-transport-for-the-angular-quotient-near-reality-gives-a-different-bound"></a>

$$
\boxed{\quad \|P_A y\|\le K\|P_{D_{-a}(A)}H\|
        +2 e\lceil\log_2(k+1)\rceil \|P_{A\cup D_l(A)}y\| .\quad}
\tag{14.3.25}
$$

 To check it, put $D=A\cup D_l(A)$. Group $D$ by the maximum number of points of $A$ **strictly after** the given point in a chain of steps of size $l$ starting there, including none if necessary. The labels lie in $0,\ldots,k$. Whenever a step has output in $A$, its input label strictly exceeds its output label. To control the reverse block as well, note that labels cannot increase along **any** step in $D$, since every continuation from the later point is also a continuation from the earlier one. Therefore all strictly decreasing blocks of $P_D p P_D$ agree with those of $P_D(p-\bar p)P_D$. Here multiplication and adjoint use the ambient law. The sum of strictly decreasing blocks has norm at most $2 e\lceil\log_2(k+1)\rceil$: pad the list of labels to a power of two, split into equal halves recursively and collect the rectangles going from the higher to the lower half at each depth. At a given depth their domains and ranges separately are orthogonal. After projecting the output to $A$ these strictly decreasing blocks give exactly the second term of [(14.3.23)](#equation-ordered-transport-for-the-angular-quotient-the-estimate-and-a-coupling-2). This proves [(14.3.25)](#equation-ordered-transport-for-the-angular-quotient-near-reality-gives-a-different-bound). For an antichain the same argument uses just one corner. The inequalities are also valid with zero increments for finite angular support.

<a id="part-ordered-transport-for-the-angular-quotient-limit"></a>

#### (iv) Limit

For [Proposition 14.3.4](#proposition-thin-angular-transitions-and-increasing-distance-indices) the increasing distances give height one already at $l=1$, with a better direct bound there using only the constant coefficient of the column. Long decreasing chains are possible in the thin region left by [Proposition 14.1.2](#proposition-angular-distance-from-the-analytic-interval-and-total-degree), e.g. at large initial degree, decreasing $d$ by $l$ and increasing $n$ by $2l$ repeatedly. An abstract probability spread uniformly over such a chain permits an almost full transport to itself, missing one atom. This is not a counterexample with a parent. A remaining issue is to distinguish the actual coefficient vectors and multiplication along a long chain. One test is to keep the direction $n+2d$ fixed along it, where the action of $zw$ alone is an isometry until exiting the quotient, and examine inputs in a thin band of these directions.

<a id="proposition-a-logarithmic-cost-for-wandering-directions"></a>

### Proposition 14.3.6. A logarithmic cost for wandering directions (conditional)

Assume nearly real slice division. [Proposition 36.1.1](normal-actions-at-the-slice-threshold.md#proposition-frequency-projections-on-approximate-null-vectors) and [Proposition 24.4.3](ordered-paths-and-singular-tests.md#proposition-directional-energy-on-all-scales) give vanishing in each single fixed or moving wandering direction at $S_z\le1$. We estimate a whole growing subspace at cost logarithmic in its dimension. More generally a bound on a physical density in the fibers suffices. We include the proof for pure invariant subspaces, in particular for the dual of the angular quotient without any regularization of the measure.

<a id="part-a-logarithmic-cost-for-wandering-directions-setup-and-bound"></a>

#### (i) Setup and bound

Let $\sigma$ be any torus probability and $\mathcal H$ a closed subspace of $L^2(\sigma)$ invariant under the bidisk algebra. Suppose multiplication by an algebra inner function $p$ on this subspace is a pure shift. Denote its wandering space by $W$. Identify $\mathcal H$ with $H^2(W)$ on a disk of variable $t$ by $t=p$, and $x\in\mathcal H$ with $X$. A tilde on a Hardy function denotes its physical realization. Under this identification all algebra multipliers have analytic operator symbols, since they commute with the shift. A bound on an operator multiplier gives the same bound on its symbol by testing the adjoint on reproducing kernels. Write $F$ for the algebra row of fixed length with $0<\delta\le |F|\le1$ throughout the closed bidisk, and $h=M_F^*x$.

For given $0<e<1$, suppose for every $b\in\mathbb D$ we have

<a id="equation-a-logarithmic-cost-for-wandering-directions-setup-and-bound"></a>

$$
q_b=1-FG_b \in \beta_b(p) A,\qquad
        \|\Im q_b\|_\infty\le e,\qquad \|G_b\|_\infty\le K ,
        \qquad \beta_b(t)=(t-b)/(1-\bar b t).
\tag{14.3.26}
$$

 No joint measurability is required. In the bidisk problem $p=z,w,zw$ admit this at $s=S_z\le1$ with a uniform $K=K_p(e,m,\delta)<\infty$. For coordinates use [Proposition 3.5.7(i)](finite-budgets-and-relaxed-moments.md#part-binary-division-with-a-nearly-real-budget-and-conclusion) and automorphisms. For the product use [(2.7.17)](duality-and-the-slice-norm.md#equation-constant-disk-limits-a-single-octave)–[(2.7.18)](duality-and-the-slice-norm.md#equation-constant-disk-limits-no-loss-at-moving-centers) and [Proposition 2.7.1](duality-and-the-slice-norm.md#proposition-nearly-singular-vectors) as in [Proposition 36.1.1(i)](normal-actions-at-the-slice-threshold.md#part-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests): on regular laws the two successive coordinate octave comparisons on shifted singular vectors give the product octave comparison. The normalized kernel sum on each sequence then vanishes uniformly by [(2.7.18)](duality-and-the-slice-norm.md#equation-constant-disk-limits-no-loss-at-moving-centers), so that $\|M_{\beta_b(zw)}^*x\|\to1$ for unit singular vectors. The separation step gives a residual in that ideal of bound arbitrarily close to 1 at uniform cost. Apply the polynomial in [Proposition 3.5.7(i)](finite-budgets-and-relaxed-moments.md#part-binary-division-with-a-nearly-real-budget-and-conclusion) with slack. Only the algebra conclusion is used for arbitrary $\sigma,\mathcal H$. If inversion holds we can simply take $q_b=0$.

Let $E\subset W$ have finite positive dimension $D$. With $P_E$ acting on each coefficient,

<a id="equation-a-logarithmic-cost-for-wandering-directions-setup-and-bound-2"></a>

$$
\boxed{\quad
       \|P_E X\|_{H^2}\le C\big[e\log(2D)\|x\|+K\|h\|\big].
       \quad}
\tag{14.3.27}
$$

 The numerical constant does not depend on the row length, the law or the spaces. A more general version uses a contractive shift intertwiner $J:H^2(E_0)\to\mathcal H$, $Jt=pJ$, where $E_0$ is any finite-dimensional Hilbert space. Allow real $D\ge1$, and require a probability $\rho$ on the physical torus such that for all $b$,

$$
\int P_b(p)\,d\rho=1,\qquad
 \int P_b(p) q_b^n\,d\rho=0\quad(n\ge1),\qquad
           P_b(t)=\frac{1-|b|^2}{|t-b|^2}.
$$

 Here $q_b^n$ means the power of the **same** coefficient chosen in [(14.3.26)](#equation-a-logarithmic-cost-for-wandering-directions-setup-and-bound). Suppose for every disk algebra column $a$ in $E_0$ of supremum Euclidean norm $\le1$,

<a id="equation-a-logarithmic-cost-for-wandering-directions-setup-and-bound-3"></a>

$$
|Ja|^2\,d\sigma\le D\,d\rho.
\tag{14.3.28}
$$

 Then the right side of [(14.3.27)](#equation-a-logarithmic-cost-for-wandering-directions-setup-and-bound-2) bounds $\|J^* x\|$. For the special case take the inclusion on $E$ and $\rho=D^{-1}\sum_{i=1}^D|\widetilde v_i|^2\sigma$ for an orthonormal basis $v_i$ of $E$. Inequality [(14.3.28)](#equation-a-logarithmic-cost-for-wandering-directions-setup-and-bound-3) is pointwise Cauchy–Schwarz. For the moments, testing the physical fiber pairing against every power $p^k,\ k\in\mathbb Z$, shows it coincides with the Hardy fiber pairing times Haar. This follows by shifting one of the two entries in the inner product, using purity. Apply to $q_b^n\widetilde v_i,\widetilde v_i$. The symbol of $q_b$ vanishes at $b$, giving the assertions by analytic Poisson evaluation.

<a id="part-a-logarithmic-cost-for-wandering-directions-the-exponential-tail-and-oscillation"></a>

#### (ii) The exponential tail and oscillation

For fixed $b$ write $q=q_b$. From the moments,

<a id="equation-a-logarithmic-cost-for-wandering-directions-the-exponential-tail-and-oscillation"></a>

$$
\int P_b(p) \exp(|q|/e)\,d\rho \le 2\exp(1)/\cos(1).
\tag{14.3.29}
$$

 Indeed both exponentials $\exp(\pm q/e)$ have mean one in this metric by their absolutely convergent series. Their real parts dominate $\cos(1)\exp(\pm\Re q/e)$. This is the only source of the logarithm. Write $V(t)$ for the contractive analytic symbol of $J$, and $R(t)$ for that of $M_q$. Write $\mathbb E_b$ for disk Poisson averaging. The conditional squared norm of $Ja$ on the $p$-circle is $\|V(t)a(t)\|^2\le1$. By the same pairing assertion, $\|R(t)V(t)a(t)\|^2$ is the conditional second moment of $q$ with the measure $|Ja|^2\sigma$ pushed to the circle, using Haar as reference. Its square is bounded by the corresponding fourth moment by Cauchy–Schwarz. Equivalently use densities of the three pushed measures with weights $1,|q|^2,|q|^4$ relative to $|Ja|^2\sigma$ before pushing. Consequently

<a id="equation-a-logarithmic-cost-for-wandering-directions-the-exponential-tail-and-oscillation-2"></a>

$$
(\mathbb E_b\|R V a\|^4)^{1/4}
    \le\left(\int P_b(p)|q|^4 |Ja|^2\,d\sigma\right)^{1/4}
    \le C e\log(2D).
\tag{14.3.30}
$$

 For the last estimate the mass where $|q|/e>u$ in the tilted $|Ja|^2$ measure is bounded by $\min(1,CD\exp(-u))$. Integrate against $4u^3\,du$ starting the exponential tail at $\log(CD)$. A constant column is included.

Use the same letter $h$ for its Wold function. Let $A_F,A_G$ be the symbols of the row and $G_b$. The boundary row $L=X^* A_F-h^*$ is analytic with zero constant term by the definition of the adjoint. Put $f=J^*x$; $X^* V-f^*$ is likewise analytic with zero constant. Testing against the analytic function $a-a(b)$ kills this latter analytic part in the Poisson mean. Since $I=R+A_F A_G$,

$$
\begin{aligned}
  \mathbb E_b[(f-f(b))^* a]
    &=\mathbb E_b[X^* V(a-a(b))]\\
    &=\mathbb E_b[(X^* R+h^* A_G) V(a-a(b))].
\end{aligned}
$$

 Indeed $L A_G V(a-a(b))$ has value zero at $b$. By [(14.3.30)](#equation-a-logarithmic-cost-for-wandering-directions-the-exponential-tail-and-oscillation-2) and Hölder,

<a id="equation-a-logarithmic-cost-for-wandering-directions-the-exponential-tail-and-oscillation-3"></a>

$$
\left|\mathbb E_b[(f-f(b))^*a]\right|\le d(b),\qquad
 d(b)=C e\log(2D)\,(\mathbb E_b\|X\|^{4/3})^{3/4}
                            +2K\,\mathbb E_b\|h\|.
\tag{14.3.31}
$$

 At zero, testing against constants in the decomposition before subtraction gives $\|f(0)\|\le d(0)$ by $L(0)=0$. The nontangential maximal function $d^*$ of fixed large aperture satisfies

$$
\|d^*\|_2\le C(e\log(2D)\|x\|+K\|h\|)
$$

 by the scalar maximal inequalities at $3/2,2$. This argument keeps the uniform coefficient $K$ off the logarithm.

<a id="part-a-logarithmic-cost-for-wandering-directions-recovering-the-second-norm-without-a-dimension-loss"></a>

#### (iii) Recovering the second norm without a dimension loss

Here is a short Hilbert-valued version of the scalar comparison in [Proposition 24.4.3](ordered-paths-and-singular-tests.md#proposition-directional-energy-on-all-scales). By composing with the disk automorphism interchanging $b,0$, [(14.3.31)](#equation-a-logarithmic-cost-for-wandering-directions-the-exponential-tail-and-oscillation-3) bounds the functional on the disk algebra of columns represented by $g=(f-f(b))\circ\phi_b$, at zero in the new variable. Extend by Hahn–Banach and represent by a vector measure of total variation at most $d(b)$. Testing monomials gives $g$ as its Cauchy transform, taking conjugates in the representation if needed. It follows that

<a id="equation-a-logarithmic-cost-for-wandering-directions-recovering-the-second-norm-without-a"></a>

$$
\mathbb E_b\|f-f(b)\|^{1/2}\le C d(b)^{1/2}.
\tag{14.3.32}
$$

 For a scalar positive measure its Cauchy transform has positive real part and value equal to its mass at zero. The real part of the square root majorizes $2^{-1/2}$ times the square root of the modulus. Use the mean value identity and split complex measures into four positive ones. For vector measures take scalar pairings with independent standard complex Gaussian coordinates in an orthonormal basis. Expected total variation of this scalar measure is at most a numerical constant times the original variation by integration of the unit density. Expected square root of the modulus of each pairing is a fixed positive multiple of the square root of the vector norm. Apply the scalar inequality and Jensen on each radius, then Fatou, proving [(14.3.32)](#equation-a-logarithmic-cost-for-wandering-directions-recovering-the-second-norm-without-a).

Put $u=\|f-f(0)\|^{1/2}$ on the circle. For a dyadic arc $I$, take $b_I$ on its central radius with depth its normalized length. By [(14.3.32)](#equation-a-logarithmic-cost-for-wandering-directions-recovering-the-second-norm-without-a), comparison with the constant $\|f(b_I)-f(0)\|^{1/2}$ shows that

$$
\mathop{\rlap{\kern0.15em-}\int}\nolimits_I |u-u_I|\le C\inf_I(d^*)^{1/2}
$$

 where $u_I$ denotes the average. At the root $u_{\mathbb T}\le C d(0)^{1/2}$. For completeness, stop from each selected arc $I$ at the first strict descendants where the average of $|u-u_I|$ is greater than four times its average on $I$. If that average is zero no further stop is needed. Children so selected have total length at most $|I|/4$, and their mean differences from $u_I$ are at most eight times that average by the dyadic parent. Differentiation and telescoping bound $|u|$ almost everywhere by the root average plus

$$
C\sum_{I\ {\rm selected}}\mathbf1_I
                                     \inf_I(d^*)^{1/2}.
$$

 The sum has fourth norm bounded by $C\|(d^*)^{1/2}\|_4$. Pair with a nonnegative test, replace its average on each selected interval by the infimum there of its dyadic maximal function as an upper bound, and integrate on the disjoint sets left after deleting the stop children, enlarging the bound by $4/3$. Use Hölder and maximal boundedness at $4/3$. Squaring the fourth norm estimate gives $\|f-f(0)\|_2\le C\|d^*\|_2$. Together with the constant this proves [(14.3.27)](#equation-a-logarithmic-cost-for-wandering-directions-setup-and-bound-2) and its stated extension.

<a id="part-a-logarithmic-cost-for-wandering-directions-the-parallel-directions-in"></a>

#### (iv) The parallel directions in [Proposition 14.3.5](#proposition-ordered-transport-for-the-angular-quotient)

In the angular setting let $\mathcal H=\overline{L^2(\sigma)\ominus X_\beta}$, with the bar here denoting **complex conjugation**. This space is invariant under the algebra. The shift $p=zw$ is pure there because the union of $\bar p^k X_\beta$ is dense in $L^2(\sigma)$ by Laurent polynomials. For $x=\bar y$, $y\in Y$ as in [Proposition 14.3.5](#proposition-ordered-transport-for-the-angular-quotient), $F=N^{\mathsf T}$, we have $\|M_F^*x\|=\|P_Y Ny\|$. Conjugating turns each component into the projection of $N_j y$ off $X_\beta$; there are no negative total degrees.

The wandering space is the conjugate of $\bar p X_\beta\ominus X_\beta$. For a fixed integer $j_0=n+2d\ge2$, multiplying the angular increments at $n+2d=j_0$ by $p^{d-1}$ identifies all of them with the same space $\zeta^{j_0-2} E_{j_0-2,1}$ inside $\bar p X_\beta\ominus X_\beta$, of dimension at most two. Indeed the angular intervals translate by $d-1$, as in [Proposition 14.3.5(i)](#part-ordered-transport-for-the-angular-quotient-order-of-propagation). These spaces for different $j_0$ are orthogonal by total degree. Thus for every set $J_0$ of $k\ge1$ integers, with $\mu$ the energy distribution of a unit $y$ as in [Proposition 14.3.5](#proposition-ordered-transport-for-the-angular-quotient),

<a id="equation-a-logarithmic-cost-for-wandering-directions-the-parallel-directions-in"></a>

$$
\boxed{\quad \mu\{n+2d\in J_0\}^{1/2}
      \le C\big[e\log(4k)+K_{zw}(e,m,\delta)\|P_Y Ny\|\big].
         \quad}
\tag{14.3.33}
$$

 This uses [(14.3.26)](#equation-a-logarithmic-cost-for-wandering-directions-setup-and-bound), in particular it holds at $s=1$. It uses no inversion of moment matrices, dual law, doubling or support-size hypothesis. For fixed $k$ the mass vanishes on every near-null sequence by taking the sequence limit first. More generally a fixed fraction of the mass requires at least $\tfrac14\exp(c/e)$ labels when $K_{zw}(e)\|P_Y Ny\|$ is sufficiently small relative to that fraction. The constants can depend on the fraction.

<a id="part-a-logarithmic-cost-for-wandering-directions-scope"></a>

#### (v) Scope

Formula [(14.3.33)](#equation-a-logarithmic-cost-for-wandering-directions-the-parallel-directions-in) rules out the single long chain with constant $n+2d$ considered after [Proposition 14.3.5](#proposition-ordered-transport-for-the-angular-quotient). A long chain can still change this index arbitrarily often. The same argument works in [(14.3.28)](#equation-a-logarithmic-cost-for-wandering-directions-setup-and-bound-3) for arbitrary input dimension with a common physical envelope, so it is useful to look for an envelope adapted to many directions at once. Bounding it by the unweighted number of directions alone cannot exclude a diffuse sequence. We have no uniform control of $K_{zw}(e)$ as $e\downarrow0$, and [(14.3.26)](#equation-a-logarithmic-cost-for-wandering-directions-setup-and-bound) with arbitrarily small $e$ is not established at $s>1$.

<a id="proposition-outer-functions-and-an-ambient-bound-for-reweighted-laws"></a>

### Proposition 14.3.7. Outer functions and an ambient bound for reweighted laws (conditional)

First, an estimate at $S_z\le1$ for means of the **squared error**, with the budget in the uniform norm. Second, an unconditional estimate for **conditional means** with uniform budget. They have different conclusions. The common device is to insert a completely arbitrary cost measure and normalize in its projected variable before using a disk estimate.

<a id="part-outer-functions-and-an-ambient-bound-uniform-budget-from-extra-measures"></a>

#### (i) Uniform budget from extra measures

Write $A=A(\mathbb D^2)$, $m$ for the row length, $dm_1$ for circle Haar probability and assume $0<\delta\le |F|\le1$ throughout the closed bidisk. Write $p\in A$ for a nonconstant inner function and $\mathcal P_p$ for torus probabilities annihilating $pA$. Their $p$-marginal is Haar and their disintegrations will be denoted by $\rho_t$.

For any nonnegative convex error $R(G)$ on algebra columns, if for every torus probability $\lambda$

<a id="equation-outer-functions-and-an-ambient-bound-for-uniform-budget-from-extra-measures"></a>

$$
\inf_G \left(R(G)/u^2+\int |G|^2\,d\lambda/v^2\right)
                    \le1,\qquad u,v>0,
\tag{14.3.34}
$$

 the same holds with $\|G\|_\infty^2$ replacing the integral, by minimax. Indeed separate the convex upward hull of the continuous real functions $R(G)/u^2+|G|^2/v^2$ from functions strictly below $1+\epsilon$ if necessary. The separating functional is positive and can be normalized to be a probability. We can therefore use slack throughout, e.g. bounds $u/2,v/2$ for the separate norms before the minimax give $u,v$ after it.

For [(14.3.34)](#equation-outer-functions-and-an-ambient-bound-for-uniform-budget-from-extra-measures) with error continuous under second norm convergence for one fixed law $\nu$ with absolutely continuous $p$-marginal, it suffices to charge the part $\lambda_a$ of $\lambda$ over the absolutely continuous part of $p_*\lambda$. To see this, multiply a given algebra column by contractive disk algebra factors in $p$ which tend to 1 in second mean for both $\nu,\lambda_a$ and tend to zero in second mean for $\lambda-\lambda_a$. Take compact subsets of a Haar null set carrying all but $o(1)$ of the singular marginal. Choose smooth $0\le f_j\le1$ equal to 1 on the corresponding compact sets and of integrals at most $j^{-2}$. The exponentials of $-j$ times the analytic Herglotz integral of $f_j$ are such factors. At zero they tend to 1, so they tend to 1 in Haar second norm and hence in the two absolutely continuous marginal norms by boundedness. All constants for this approximation may depend on the given column.

<a id="part-outer-functions-and-an-ambient-bound-the-estimate-with-a-slice-hypothesis"></a>

#### (ii) The estimate with a slice hypothesis

Take $p=z,w$ or $zw$, assume [(14.3.26)](#equation-a-logarithmic-cost-for-wandering-directions-setup-and-bound) for $0<e\le1/8,\ K\ge1$, and let $\nu$ be a torus probability satisfying

<a id="equation-outer-functions-and-an-ambient-bound-for-the-estimate-with-a-slice-hypothesis"></a>

$$
d\nu\le D f(p)\,d\rho,\qquad
           \rho\in\mathcal P_p,\quad f\ge0,\quad
           \int f\,dm_1=1,\quad D\ge1.
\tag{14.3.35}
$$

 There are constants $C,c>0$, depending at most on $m,\delta$, such that for each $0<\eta<1$ there is $G\in A^m$ with

<a id="equation-outer-functions-and-an-ambient-bound-for-the-estimate-with-a-slice-hypothesis-2"></a>

$$
\boxed{\quad
 \|1-FG\|_{2,\nu}\le C\big(D^{1/4}\exp(-c/e)+\eta\big),\qquad
             \|G\|_\infty\le CK/\eta .
 \quad}
\tag{14.3.36}
$$

 In particular at $S_z\le1$ the error tends uniformly to zero at increasing finite ambient budgets for fixed $D$. There is no boundedness or regularity requirement on $f$. For any $L$ probabilities $\rho_i\in\mathcal P_p$ and nonnegative functions $f_i$ of total integral one, the laws $\sum_i f_i(p)\rho_i$ qualify with $D=L$, reference $L^{-1}\sum_i\rho_i$ and $f=\sum f_i$. This includes reweighting just one law and adding a fixed number of other base laws. In particular $3\nu_0/4+\sigma/4$, with $\nu_0\in\mathcal P_z$ and $\sigma$ as in [(14.3.35)](#equation-outer-functions-and-an-ambient-bound-for-the-estimate-with-a-slice-hypothesis) for $p=z$, qualifies with constant at most $2D$. For fixed $D$ such mixtures cannot saturate [(39.4.25)](localization-and-domination.md#equation-relaxed-moments-after-finite-rank-removal-a-necessary-pair-of-singular-value) at $s=1$, even if the bases vary with the parent.

Here are the details of [(14.3.36)](#equation-outer-functions-and-an-ambient-bound-for-the-estimate-with-a-slice-hypothesis-2). For the cost measure in [Proposition 14.3.7(i)](#part-outer-functions-and-an-ambient-bound-uniform-budget-from-extra-measures) put

$$
\ell\,dm_1=p_*\lambda_a,\qquad
        \tau=\nu+\eta^2\lambda_a,\qquad
        |a|^2=1+f+\ell
$$

 where $a$ is scalar outer in $H^2$, so that $\|a\|_2\le\sqrt3$, $1/a\in H^\infty$ is contractive. With $\mathcal H=\overline A^{L^2(\tau)}$ the map $J:H^2\to\mathcal H,\ Jv=(v/a)(p)$ is a contractive shift intertwiner and $Ja=1$. For polynomials the formula follows by bounded radial approximation of $1/a$ with absolutely continuous marginal, then use contraction. For all $|v|\le1$ in the disk algebra,

<a id="equation-outer-functions-and-an-ambient-bound-for-the-estimate-with-a-slice-hypothesis-3"></a>

$$
|Jv|^2 \nu\le D\rho,\qquad
          p_*(|Jv|^2\eta^2\lambda_a)\le\eta^2 dm_1 .
\tag{14.3.37}
$$

 The two parts together have pushforward at most Haar. The extra measure has become small in **every** Poisson average.

We record the minor change to [Proposition 14.3.6](#proposition-a-logarithmic-cost-for-wandering-directions) for a nonpure space. Put $\mathcal U=\bigcap_{n\ge1}p^n\mathcal H$, invariant for the algebra and reducing for $p$ on the ambient $L^2(\tau)$. Write $\mathcal S=\mathcal H\ominus\mathcal U$ and subscript $s$ for pure compression. For $x\in\mathcal H,\ h=M_F^*x$,

<a id="equation-outer-functions-and-an-ambient-bound-for-the-estimate-with-a-slice-hypothesis-4"></a>

$$
\|x_u\|\le C\|h\|,\qquad
           \|(M_F)_s^*x_s\|\le(1+C)\|h\|.
\tag{14.3.38}
$$

 For $p=z$ the restriction to $\mathcal U$ permits multiplication by continuous functions of $z$ and by disk algebra functions of $w$. Take uniform disk inverses at fixed boundary $z$, valid up to small pairing error nearby. Use a finite partition of unity in $z$, then correct by a geometric series. This gives a bounded right inverse on $\mathcal U$. The case $p=w$ is symmetric. For $p=zw$ both isometries are onto there since their product is, giving even the pointwise adjoint lower bound. This proves the first assertion by projecting $h$, and the second follows by subtraction. Compression to $\mathcal S$ is multiplicative and all symbols used in [Proposition 14.3.6](#proposition-a-logarithmic-cost-for-wandering-directions) exist there. In particular $J_s$ intertwines. For $y\in\mathcal H$ we have $p_*(|y_s|^2\tau)\le p_*(|y|^2\tau)$ since the projection off $\mathcal U$ commutes with the spectral projections of $p$.

We improve the small factor in [(14.3.30)](#equation-a-logarithmic-cost-for-wandering-directions-the-exponential-tail-and-oscillation-2). For each $b$ take the original $q=q_b$ of [(14.3.26)](#equation-a-logarithmic-cost-for-wandering-directions-setup-and-bound) and put

$$
S(x)=\frac{\exp((x-1/2)/e)}{1+\exp((x-1/2)/e)},\qquad
 Q=\frac{S(q)-S(0)}{S(1)-S(0)} .
$$

 Then $Q\in\beta_b(p)A,\ \|Q\|\le C,\ 1-Q=F\widetilde G_b,\ \|\widetilde G_b\|\le CK$. On $|\Im x|\le e$ the exponential has positive real part and the divided difference at 1 is bounded, by a derivative bound on $\Re x\ge3/4$ and the denominator elsewhere. All compositions are in the algebra by ordinary holomorphic calculus, as in [Proposition 5.5.7(ii)](dual-tests-and-two-coordinate-trace-costs.md#part-delayed-first-mean-extremizers-and-exponential-an-estimate-uniform-over-the-cuts). By the original moments,

$$
\int P_b(p)|Q|^4\,d\rho\le C\exp(-c_0/e).
$$

 Indeed $\int P_b(p)q^k d\rho=0$ for positive $k$ by cancellation of one Blaschke factor against the Poisson kernel, leaving a function of $p$ in $pA$ times an algebra function. Now use [(14.3.29)](#equation-a-logarithmic-cost-for-wandering-directions-the-exponential-tail-and-oscillation) on $\Re q>1/4$ and the exponential bound on $Q$ elsewhere.

Let $R$ denote the symbol of $Q$ on the pure compression and $V$ that of $J_s$. For test columns here it suffices to take scalar disk algebra $v$ of bound one. The conditional squared norm $\|R V v\|^2$ is bounded by the density of $p_*(|QJv|^2\tau)$ by the pure compression observation. Its contribution from $\lambda_a$ is at most $C\eta^2$ pointwise by [(14.3.37)](#equation-outer-functions-and-an-ambient-bound-for-the-estimate-with-a-slice-hypothesis-3), and the square of the contribution from $\nu$ is bounded by the density of $p_*(|Q|^4|Jv|^2\nu)$. Therefore

$$
(\mathbb E_b\|R V v\|^4)^{1/4}
               \le C\big(D^{1/4}\exp(-c/e)+\eta\big)=:\xi .
$$

 Use [(14.3.31)](#equation-a-logarithmic-cost-for-wandering-directions-the-exponential-tail-and-oscillation-3)–[(14.3.32)](#equation-a-logarithmic-cost-for-wandering-directions-recovering-the-second-norm-without-a) and its dyadic comparison, with this bound, $CK$ for the lifted column and [(14.3.38)](#equation-outer-functions-and-an-ambient-bound-for-the-estimate-with-a-slice-hypothesis-4). Adding the unitary contribution yields

$$
|\langle 1,x\rangle|
        \le\sqrt3\|J^*x\|\le C\big(\xi\|x\|+K\|M_F^*x\|\big).
$$

 By Hilbert ball separation this is precisely the estimate for approximating 1 by $FG$ with second norm error $C\xi$ and column second norm $CK$ in $\tau$. Approximate in the algebra with slack. This bounds the error in $\nu$ and the column in $\lambda_a$ with the latter budget enlarged by $1/\eta$. Apply [Proposition 14.3.7(i)](#part-outer-functions-and-an-ambient-bound-uniform-budget-from-extra-measures) to get [(14.3.36)](#equation-outer-functions-and-an-ambient-bound-for-the-estimate-with-a-slice-hypothesis-2).

<a id="part-outer-functions-and-an-ambient-bound-a-conditional-mean-with-no-slice-hypothesis"></a>

#### (iii) A conditional mean with no slice hypothesis

Take any nonconstant algebra inner $p$, $\rho\in\mathcal P_p$, satisfying [Proposition 4.7.7(i)](extremal-probabilities.md#part-relative-laws-after-reweighting-one-inner-the-conditional-input-and-the-slice-law) with bounds uniform in the family under consideration. More explicitly we require a column $J_0\in A^m,\ \|J_0\|\le C_0,\ \int FJ_0\,d\rho=1,\ C_0\ge1$, and [(9.5.1)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels) for $|b|\ge1/(4C_0)$, i.e. a uniformly bounded solution of $FG+\beta_b(p)H=1$ for those levels. These hold for $p=z,w$ with the corresponding slice probabilities. They also hold for $p=z^a w^b,\ a\ge1,\ b\ge0,\ \rho\in\mathcal P_z$, by [Lemma 11.6.3](semigroup-curves-and-concentrated-measures.md#lemma-a-bounded-conditional-inverse-for-every-monomial) and [Proposition 4.7.7](extremal-probabilities.md#proposition-relative-laws-after-reweighting-one-inner-coordinate). Write $C_\rho Y(t)=\int Y\,d\rho_t$.

For every $f\ge0$ of Haar integral one and $\epsilon>0$ there is a column $G\in A^m$ with

<a id="equation-outer-functions-and-an-ambient-bound-for-a-conditional-mean-with-no-slice"></a>

$$
\boxed{\quad
      \|1-C_\rho(FG)\|_{L^2(fdm_1)}<\epsilon,\qquad
                        \|G\|_\infty\le C .
 \quad}
\tag{14.3.39}
$$

 Here $C$ depends just on $C_0$ and the level bounds. There is **no loss as $\epsilon$ decreases**. We do not assume $s\le1$.

Fix the cost measure of [Proposition 14.3.7(i)](#part-outer-functions-and-an-ambient-bound-uniform-budget-from-extra-measures). Form $\kappa=\rho+\lambda'$ where $\lambda'$ is a probability with Haar $p$-image such that $\lambda_a=\ell(p)\lambda'$. Use the conditional probabilities for $\lambda_a$ where $\ell>0$, those for $\rho$ otherwise. On $X=\overline A^{L^2(\kappa)}$ the contraction

$$
B:X^m\longrightarrow H^2,\qquad Y\longmapsto C_\rho(FY)
$$

 intertwines $p$ and the disk shift. Its range is analytic by the moments and density. It kills the unitary part by purity of the target, so it has a contractive analytic row symbol $L$ on the pure shift $H^2(W^m)$ in $X^m$. At zero $\|L(0)\|\ge1/(\sqrt2 C_0)$ by testing $J_0$, and $\|L(t)-L(0)\|\le |t|/(1-|t|)$. Thus the lower bound is uniform up to $1/(4C_0)$. At any larger $|t|<1$ use the column $G_t$ from [(9.5.1)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels). Then $B G_t$ has value 1 at $t$. The pure compression of $G_t$ has bounded $H^\infty(W^m)$ norm, at most $\sqrt2\|G_t\|_\infty$ by the pushforward comparison before [(14.3.38)](#equation-outer-functions-and-an-ambient-bound-for-the-estimate-with-a-slice-hypothesis-4). Consequently $L(t)$ has a uniform lower bound over the disk.

The Hilbert row disk corona theorem as used in [Lemma 11.6.3](semigroup-curves-and-concentrated-measures.md#lemma-a-bounded-conditional-inverse-for-every-monomial) gives a pure column $Y$ with

<a id="equation-outer-functions-and-an-ambient-bound-for-a-conditional-mean-with-no-slice-2"></a>

$$
C_\rho(FY)=1,\qquad
                  p_*(|Y|^2\kappa)\le C^2 dm_1 .
\tag{14.3.40}
$$

 Here the *same* equation for $\rho$ is obtained while bounding the second norm on the arbitrary extra law. In particular $Y$ has bounded second norm in $\lambda_a$. By the outer truncation proof of [Proposition 4.7.7(ii)](extremal-probabilities.md#part-relative-laws-after-reweighting-one-inner-arbitrary-change-of-the-marginal) applied to $\kappa/2$ and weight $1+f+\ell$, it is approximable by algebra columns in that weighted norm. Explicitly multiply approximants by outer factors of modulus $\min(1,2C/d_j)$, where $d_j$ is their conditional second norm in the probability $\kappa/2$. The factors tend to 1 in Haar second mean, the new conditional norms are bounded, and truncating the weight gives convergence. Radial dilation of each factor recovers the algebra. Conditional Jensen now gives arbitrarily small error in [(14.3.39)](#equation-outer-functions-and-an-ambient-bound-for-a-conditional-mean-with-no-slice) and bounded cost on $\lambda_a$ simultaneously. In [Proposition 14.3.7(i)](#part-outer-functions-and-an-ambient-bound-uniform-budget-from-extra-measures) use $\nu=f(p)\rho$, which controls this conditional error by Jensen. This proves [(14.3.39)](#equation-outer-functions-and-an-ambient-bound-for-a-conditional-mean-with-no-slice).

<a id="part-outer-functions-and-an-ambient-bound-null-sets-and-continuous-disintegrations"></a>

#### (iv) Null sets and continuous disintegrations

We give the extension needed to pass to the supremum over levels. For a compact Haar null set $E\subset\mathbb T$, the set $N=\{p\in E\}$ on the torus admits algebra columns of bound $C_{m,\delta}$ with arbitrarily small **uniform** pairing error on $N$. Indeed $E$ is a disk algebra peak set. For clarity, sum analytic Herglotz integrals of smooth functions between zero and one equal to one near $E$, supported on shrinking neighborhoods with summable lengths. The sum $H$ converges locally uniformly off $E$ on the closed disk by the kernel estimate, and $\Re H\to+\infty$ uniformly approaching $E$ by any finite initial sum. Then $H/(1+H)$, extended by 1, peaks there. In particular $1/t$ on $E$ is an algebra restriction, by subtracting the value at zero of this peak, dividing by $t$ and normalizing.

If the finite Blaschke products $p(\zeta,\cdot)$ on boundary slices have positive degree, $\sup_{|z|\le1}|p(z,0)|<1$, and

$$
\bar w=\frac{(p(z,w)-p(z,0))/w}{p(z,w)-p(z,0)}
                 \quad\text{on }N .
$$

 Thus $\bar w$ belongs to the uniform closure of the restricted algebra by the geometric series using $1/p$ there. The degrees are constant by continuity of the winding number. In the zero case $p$ is independent of $w$, so use $\bar z$ by exchanging coordinates. With all continuous functions of the available circle variable, the same disk inverse and partition argument as for [(14.3.38)](#equation-outer-functions-and-an-ambient-bound-for-the-estimate-with-a-slice-hypothesis-4) gives a uniformly bounded solution in the restricted closure. Approximate it there, then multiply by a sufficiently large power of the peak composed with $p$. By continuity, its norm on the entire torus can thereby be made at most its norm on $N$ plus any positive slack.

Hence [(14.3.36)](#equation-outer-functions-and-an-ambient-bound-for-the-estimate-with-a-slice-hypothesis-2) also allows the addition of an arbitrary part with singular $p$-marginal in a convex mixture, increasing the uniform budget by a fixed factor. For [(14.3.39)](#equation-outer-functions-and-an-ambient-bound-for-a-conditional-mean-with-no-slice) one may use an arbitrary singular marginal component with any conditional probabilities supported on the corresponding levels. Indeed on a compact null set carrying all but arbitrarily little singular mass take the column just constructed. Combine it with the column for the absolutely continuous part using a large peak power and its complement. On the compact set the new column is the first column, off that set it tends boundedly to the second. The discarded singular mass is charged at the available uniform bound. If one of the two parts is absent the same argument needs only the other column.

In particular suppose the conditional probabilities $\rho_t$ are weakly continuous on the circle. Their supports are on $p=t$ everywhere by continuity. In [(14.3.39)](#equation-outer-functions-and-an-ambient-bound-for-a-conditional-mean-with-no-slice) we can then use **one column solving**

<a id="equation-outer-functions-and-an-ambient-bound-for-null-sets-and-continuous-disintegrations"></a>

$$
C_\rho(FG)(t)=1\quad(t\in\mathbb T),\qquad
                    \|G\|_\infty\le C' .
\tag{14.3.41}
$$

 In fact the squared conditional mean errors are continuous and convex in the column. Applying the separation argument of [Proposition 14.3.7(i)](#part-outer-functions-and-an-ambient-bound-uniform-budget-from-extra-measures) to them on the fixed uniform ball, with arbitrary probabilities on the circle, gives uniform approximation with error below $1/2$. Since $C_\rho(FG)$ is continuous with no negative frequencies, divide $G$ by this disk function evaluated at $p$. The same separation for [(14.3.36)](#equation-outer-functions-and-an-ambient-bound-for-the-estimate-with-a-slice-hypothesis-2) with $D=1$ gives one column with the stated bound up to slack for the supremum over $t$ of the conditional second norm of the residual. There is no final scalar correction in this latter statement.

<a id="part-outer-functions-and-an-ambient-bound-what-is-missing"></a>

#### (v) What is missing

The unconditional [(14.3.41)](#equation-outer-functions-and-an-ambient-bound-for-null-sets-and-continuous-disintegrations) controls an average, which can be one even in the presence of large conditional variance. For [(14.3.36)](#equation-outer-functions-and-an-ambient-bound-for-the-estimate-with-a-slice-hypothesis-2) a fixed envelope in [(14.3.35)](#equation-outer-functions-and-an-ambient-bound-for-the-estimate-with-a-slice-hypothesis) need not exist. For example the law with $z$ Haar and $w=\bar z$ is singular to every $\rho\in\mathcal P_z$ since $zw$ has Haar marginal there. This example itself is easy by division on a boundary level. Neither the use of arbitrary $\lambda$ in [(14.3.34)](#equation-outer-functions-and-an-ambient-bound-for-uniform-budget-from-extra-measures) nor fixing the test probability in [(14.3.39)](#equation-outer-functions-and-an-ambient-bound-for-a-conditional-mean-with-no-slice) supplies an estimate for arbitrary conditional probabilities in the error. The full relaxed test at $1/4$ remains open.

<a id="section-local-angular-corrections-and-counted-gaps"></a>

## 14.4. Local angular corrections and counted gaps

The cell mass estimate in [Proposition 14.4.1](#proposition-sharp-uniform-residual-from-angular-cell-masses) uses the non-strict slice bound. The subsequent pair results use angular polynomial corrections chosen separately at each degree. Counting effective gaps, including nonconsecutive ones, leads to [Proposition 14.4.7](#proposition-positive-cluster-laws-with-unbounded-depth-and-growing-branching) for positive cluster laws. Its hypotheses allow unbounded depth but constrain the splitting and the terminal smoothing.

<a id="proposition-sharp-uniform-residual-from-angular-cell-masses"></a>

### Proposition 14.4.1. Sharp uniform residual from angular cell masses (conditional)

Assume $S_z\le1$. We obtain a bound with leading constant one in the exponent of the maximal cell mass, for variable radii and positions, by estimating interactions between full model spaces of clusters. Large multiplicities are included with the precise range below. The constant is attained as a limiting uniform threshold under failure. This is a quantitative extension of the equally spaced example in [§2.7](duality-and-the-slice-norm.md#section-constant-disk-limits).

<a id="part-sharp-uniform-residual-from-angular-cell-data-and-conclusion"></a>

#### (i) Data and conclusion

Use the row and algebra of [Proposition 3.5.8](finite-budgets-and-relaxed-moments.md#proposition-one-denominator-for-near-real-interpolation-on-many-clusters). Fix $T>0$. For an arbitrary integer $d\ge1$ partition the first circle into $d$ equal half-open arcs, with arbitrary common rotation. Let $a_i$ be distinct nonzero points of the disk and $D_i\ge1$ integers. Write $I=\prod_i\beta_{a_i}^{D_i}$. In each arc require

<a id="equation-sharp-uniform-residual-from-angular-cell-masses-data-and-conclusion"></a>

$$
\sum_{\arg a_i\text{ in arc}}D_i\log(1/|a_i|)
                                      \le T/d .
\tag{14.4.1}
$$

 An angle in this argument labels its point on the circle. Let $P\in A$ be contractive and divisible by $\beta_{a_i}^{n_i}$ at each center, $n_i\ge0$.

Take any integer $k\ge k_0(T,m,\delta)$, set $\eta=1/k^2$ and use $K_\eta,D_*(\eta)$ of [Proposition 39.7.4](localization-and-domination.md#proposition-pointwise-power-transfer-and-products-of-moving-zeros). Suppose there are at most $\exp(c k^2)$ **distinct** centers per arc, and $D_i/(n_i+1)\le D_*(\eta)$. Here $c>0$ is sufficiently small independently of $d,k$. Then

<a id="equation-sharp-uniform-residual-from-angular-cell-masses-data-and-conclusion-2"></a>

$$
\boxed{\quad
       P(1-r)=FG,\quad r\in I A,\qquad
       \|r\|_\infty\le\exp(T+C_T/k),\qquad
       \|G\|_\infty\le C_T k K_{1/k^2} .
       \quad}
\tag{14.4.2}
$$

 Constants also allow dependence on the row class. The choice of $k$ precedes the data. In particular for $P=1$, fixed upper bounds on the number of centers per arc and the multiplicities, every residual bound greater than $e^T$ works at some uniform finite budget. The same proof applies on the other axis. For two axes use separate bounds and multiply the residuals with the same target $P$, as at the end of [Proposition 3.5.8(iii)](finite-budgets-and-relaxed-moments.md#part-one-denominator-for-near-real-interpolation-consequence-for-the-powers-of-under).

<a id="part-sharp-uniform-residual-from-angular-cell-a-lower-estimate-for-spaced-clusters"></a>

#### (ii) A lower estimate for spaced clusters

First partition into $q=kn$ equal cells, $n\ge1$, with radial mass as in [(14.4.1)](#equation-sharp-uniform-residual-from-angular-cell-masses-data-and-conclusion) at most $U/q$ in each cell, for $U$ in a fixed bounded range. Take every $k$-th cell in one residue class. Write $\sigma=1/q$, $\zeta_j$ for these cell centers in circular order, $0\le j<n$, and $I_j$ for the product in that cell. Empty cells may be included with zero model space. We claim

<a id="equation-sharp-uniform-residual-from-angular-cell-masses-a-lower-estimate-for-spaced-clusters"></a>

$$
\left\|\sum_j f_j\right\|_{H^2}^2
           \ge\left(1-\frac{U}{k}-\frac{C_U}{k^2}\right)
                  \sum_j\|f_j\|_{H^2}^2,
                \qquad f_j\in H^2\ominus I_jH^2 .
\tag{14.4.3}
$$

 The error is independent even of the numbers of repeated factors. If $n=1$ this is immediate. Take $k$ large enough for the fixed bound on $U$.

Expand the roots with multiplicity in each cell separately in any order. For $a=r_a\lambda_a,\ |\lambda_a|=1$ let

$$
b_a(z)=\frac{r_a-\bar\lambda_a z}{1-r_a\bar\lambda_a z},
       \qquad v_a=(1-|a|^2)^{1/2},\qquad
       e_a(z)=B_{<a}(z)\frac{v_a}{1-\bar a z},
$$

 where $B_{<a}$ is the product of $b_{a'}$ earlier in its cell. The label $a$ includes the position in the list. These vectors are an orthonormal basis within a cell by successively decomposing $H^2\ominus B_1 B_2 H^2$ as the orthogonal sum of the first model space and $B_1$ times the second. A single factor has the normalized kernel as basis by evaluation. Also

$$
\sum_{a\text{ in cell}} v_a^2\le 2U\sigma .
$$

For $a$ in cell $i$, $b$ in a different cell $j$, and $\Delta=|\zeta_i-\zeta_j|$, the cross term, with inner product linear in the first entry, satisfies

<a id="equation-sharp-uniform-residual-from-angular-cell-masses-a-lower-estimate-for-spaced-clusters-2"></a>

$$
\langle e_a,e_b\rangle
       =v_a v_b\left(\frac1{1-\bar\zeta_i\zeta_j}
                         +O_U(\sigma/\Delta^2)\right).
\tag{14.4.4}
$$

 To see uniformity for coalescing roots, the integral divided by $v_a v_b$ on the positively oriented unit circle is

$$
\frac1{2\pi i}\oint
          \frac{B_{<a}(z)}{1-\bar a z}\,
                \frac{1}{B_{<b}(z)(z-b)}\,dz .
$$

 Each root in a cell is within $(\pi+U)\sigma$ of its cell center, since $1-r_a\le-\log r_a$. Replace the contour by the circle of radius $R\sigma$ about $\zeta_j$, $R=4(\pi+U+1)$. This surrounds exactly the relevant poles in the second cell. Indeed $\Delta\ge4/n=4k\sigma$, and the poles $1/\bar a'$ from the first cell are within $C_U\sigma$ of $\zeta_i$. The original and replacement contours thus enclose the same poles for $k$ sufficiently large.

On the replacement contour the second reciprocal product is bounded by $C_U$. Each reciprocal factor differs from 1 by at most $C(1-r_{b'})/(R\sigma)$ by the displayed formula for $b_{b'}$. Sum and use $\prod(1+t_j)\le\exp(\sum t_j)$ for $t_j\ge0$. Likewise the first product differs from 1 by at most $C_U\sigma/\Delta$, using denominators of size at least $\Delta/2$ and the summed deficits. Therefore

$$
\frac{B_{<a}(z)}{1-\bar a z}
               =\frac1{1-\bar\zeta_i\zeta_j}+O_U(\sigma/\Delta^2).
$$

 The contour integral of $1/[B_{<b}(z)(z-b)]$, with factor $1/(2\pi i)$, equals $\prod_{b'<b}r_{b'}$ by its coefficient of $z^{-1}$ at infinity. This number differs from 1 by at most $U\sigma$. The absolute contour integral is bounded by $C_U$ since $|z-b|\ge R\sigma/2$. These facts prove [(14.4.4)](#equation-sharp-uniform-residual-from-angular-cell-masses-a-lower-estimate-for-spaced-clusters-2).

The error block in [(14.4.4)](#equation-sharp-uniform-residual-from-angular-cell-masses-a-lower-estimate-for-spaced-clusters-2) has operator norm $\le C_U\sigma^2/\Delta^2$ by Cauchy–Schwarz and the bounds on $\sum v_a^2$. Summing over the other cells in the class gives $O_U(k^{-2})$ in each row and column of blocks since $\Delta\ge4\min(|i-j|,n-|i-j|)/n$. The leading off-diagonal form acts on the cell sums of coefficients against $v_a$, with squared operator norm of that summing map at most $2U\sigma$. Its scalar matrix has zero diagonal and entries $1/(1-\bar\zeta_i\zeta_j)$ off the diagonal. Its norm is $(n-1)/2$. In fact with $\omega=\exp(2\pi i/n)$ the Fourier eigenvalues up to reordering are $s_l=\sum_{h=1}^{n-1}\omega^{lh}/(1-\omega^h)$, with $s_0=(n-1)/2$ by pairing and $s_{l+1}-s_l=-\sum_{h=1}^{n-1}\omega^{lh}$. Hence the leading form costs at most $U\sigma(n-1)\le U/k$. Adding the identity blocks and the error proves [(14.4.3)](#equation-sharp-uniform-residual-from-angular-cell-masses-a-lower-estimate-for-spaced-clusters).

As an independent numerical check of [(14.4.4)](#equation-sharp-uniform-residual-from-angular-cell-masses-a-lower-estimate-for-spaced-clusters-2), take $n=4,\ q=4k$, cell centers 1 and $i$, and in each use the ordered roots $\zeta_j\exp((-u_\ell+2\pi i x_\ell)/q)$ with $u=(0.4,0.4,0.56)$ and $x=(0.48,0.48,-0.48)$. The first two coincide. Form the three basis functions in each cell by the products above. Average their nine cross terms on the 32768 equally spaced points starting at 1 and subtract the leading matrix $v_a v_b/(1-i)$. For $k=8,16,32,64$ the Frobenius norm of the difference times $k^2$ was respectively $0.39441,0.39646,0.39859,0.39993$. These are finite quadrature checks only. The contour argument gives the estimate for all the stated cells.

<a id="part-sharp-uniform-residual-from-angular-cell-color-classes-and-the-power-budget"></a>

#### (iii) Color classes and the power budget

If $d<k^2$ there are fewer than $k^2\exp(c k^2)$ distinct centers altogether. [Proposition 39.7.4](localization-and-domination.md#proposition-pointwise-power-transfer-and-products-of-moving-zeros) applied at the individual centers, followed by the product and logarithm as in [Proposition 3.5.8(iii)](finite-budgets-and-relaxed-moments.md#part-one-denominator-for-near-real-interpolation-consequence-for-the-powers-of-under), yields [(14.4.2)](#equation-sharp-uniform-residual-from-angular-cell-masses-data-and-conclusion-2) directly at sufficiently small $c$ and large $k$. This use of [Proposition 39.7.4](localization-and-domination.md#proposition-pointwise-power-transfer-and-products-of-moving-zeros) allows a common $P$ by multiplying the column by $P/\beta_{a_i}^{n_i}$.

For $d\ge k^2$ choose

$$
q=k\lfloor d/k^2\rfloor,\qquad k\le d/q\le 2k .
$$

 Any new cell of length $1/q$ in normalized angular measure meets at most $d/q+2$ old arcs. Thus the mass bound per new cell is $U/q$ with $U=T(1+2/k)$. The number of distinct centers per new cell is at most $(2k+2)\exp(c k^2)$, within the cluster allowance in [Proposition 3.5.8(iii)](finite-budgets-and-relaxed-moments.md#part-one-denominator-for-near-real-interpolation-consequence-for-the-powers-of-under) by decreasing $c$.

By [(14.4.3)](#equation-sharp-uniform-residual-from-angular-cell-masses-a-lower-estimate-for-spaced-clusters), [(3.5.66)](finite-budgets-and-relaxed-moments.md#equation-one-denominator-for-near-real-interpolation-on-a-disk-criterion-with-jets) holds within each of the $k$ classes with

$$
L\le(1-U/k-C_U/k^2)^{-1}
                     \le\exp(T/k+C_T/k^2).
$$

 Apply [(3.5.67)](finite-budgets-and-relaxed-moments.md#equation-one-denominator-for-near-real-interpolation-on-consequence-for-the-powers-of-under) with the cluster extension and the same $P$ to every nonempty class. Each residual is bounded by $\exp(T/k+C_T/k^2)$, allowing a new $C_T$, and each column costs at most $C_T K_{1/k^2}$. For two such equations take $G_1+r_1 G_2$ and $r_1 r_2$. Every prefix product is bounded by $\exp(T+C_T/k)$, so the full column costs at most $C_T k K_{1/k^2}$. This proves [(14.4.2)](#equation-sharp-uniform-residual-from-angular-cell-masses-data-and-conclusion-2) including the case of fewer than $k$ nonempty classes.

<a id="part-sharp-uniform-residual-from-angular-cell-sharpness-and-limits"></a>

#### (iv) Sharpness and limits

Take $P=1$, and exactly one simple center of radius $\exp(-T/d)$ in the middle of each original arc, rotating to the $d$-th roots of unity. The product up to phase is $\beta_{\exp(-T)}(z^d)$. Under failure of uniform inversion the limiting uniform residual bound cannot be below $e^T$, by the last argument of [Proposition 3.5.8(iv)](finite-budgets-and-relaxed-moments.md#part-one-denominator-for-near-real-interpolation-a-limitation-independent-of-any-failure-assumption). Thus for the entire class with any fixed positive integer bounds on counts and multiplicities, the limiting bound is exactly $e^T$ if $S_z=1$ and inversion fails. The scalar obstruction [(3.5.68)](finite-budgets-and-relaxed-moments.md#equation-one-denominator-for-near-real-interpolation-on-a-limitation-independent-of-any-failure) reaches the same threshold independently of the failure assumption. Neither conclusion provides an actual failing row.

The mixed radii in [(14.4.1)](#equation-sharp-uniform-residual-from-angular-cell-masses-data-and-conclusion) enter only through the sum of logarithms. For example a cell can contain many repeated factors very near a common boundary point. The orthogonality and contour estimates do not charge their multiplicity again. The near-real input still needs the count of distinct points at a chosen budget, and the individual multiplicity ratios unless a different input is supplied. Dropping that latter proviso even for one center with $P=1$ would allow arbitrarily high powers after changes of variable and yield uniform inversion by normal families. This proof has no mechanism to force an original parent to beat the threshold $e^T$. A natural test is whether additional common-row constraints improve the scalar Möbius bound before multiplication across classes.

<a id="theorem-selecting-angular-corrections-at-individual-total-degrees"></a>

### Theorem 14.4.2. Selecting angular corrections at individual total degrees

We give a lemma for pairs and target one, with no regularity assumption on the angular probability. This refines the error estimate in [Lemma 14.3.1](#lemma-a-common-angular-operator-for-pairs-and-doubling-laws). It permits an angular polynomial of small degree to remove a large transition on the support of the law. The lemma also gives an exact passage to the semigroup curve for angular polynomial densities.

<a id="part-selecting-angular-corrections-at-individual-total-two-estimates-for-one-transition"></a>

#### (i) Two estimates for one transition

Use the angles in turns. Write $(z,w)=(\zeta,t\zeta)$, let $m$ denote Haar, and let $X_\beta$ be the closure of the bidisk algebra in $m(d\zeta)\beta(dt)$. At total degree $n\ge0$ the physical angular space is $\mathcal P_n=\operatorname{span}(1,t,\ldots,t^n)$. These spaces at distinct total degrees are orthogonal with the corresponding factors $\zeta^n$. Use column Euclidean norms.

Suppose $F$ is a pair in the algebra, $\delta\le |F|\le1$ on the whole closed bidisk. For the estimates first suppose $F$ and some algebra inverse extend analytically across it. In [Lemma 14.3.1](#lemma-a-common-angular-operator-for-pairs-and-doubling-laws) take $h=1,\ B=6,\ \alpha=12$. For dyadic $N\ge1$ set

$$
q_N(t)=\left(T_N\mathfrak B_n(a_+-a_-)(t)\right)_{N\le n<2N},
 \qquad E_L(t)=\sum_{L\le l<2L}|F_l(t)|^2 ,
$$

 where $F_l$ is the homogeneous coefficient on the ray. Regard $q_N$ as a vector with the second norm in $n$. With $d$ the shorter angular distance and $k_L(t)=L(1+L d(t,1))^{-6}$, we have

<a id="equation-selecting-angular-corrections-at-individual-total-degrees-two-estimates-for-one-transition"></a>

$$
\|q_N\|_\infty+N^{-1}\|q_N'\|_\infty\le C_\delta,\qquad
 \int |q_N|^2\,d\nu\le C_\delta\sum_{L\ {\rm dyadic}}
        2^{-|\log_2(L/N)|}\int (k_L*E_L)\,d\nu
\tag{14.4.5}
$$

 for every angular probability $\nu$. Here the prime on $q_N$ is the derivative in turns.

For the second assertion, in [(14.3.10)](#equation-a-common-angular-operator-for-pairs-and-the-high-angular-projection-2)–[(14.3.11)](#equation-a-common-angular-operator-for-pairs-and-the-high-angular-projection-3) with $h=1$ we have $W_{l-1}=lF_l$ up to a zero component. The group bound in [Lemma 14.3.1(vi)](#part-a-common-angular-operator-for-pairs-product-estimate-and-radial-summation) before summation in $N$ has coefficient $C_\delta(L/N)(1+L/N)^{3-12}$ at the square root of $\int(k_L*E_L)\,d\nu$, by comparability of the kernels in a group. Cauchy–Schwarz in $L$ proves the assertion. Since $\sum_L E_L(t)\le1$ by ray Parseval, point masses as $\nu$ give the first supremum bound.

For the derivative, choose the smooth partition of [Lemma 14.3.1(iii)](#part-a-common-angular-operator-for-pairs-uniform-estimates-for-the-fields) also with second derivatives $O_\delta((1-r)^{-2})$ at radius $r$, using fixed rescaled smooth bumps and bounded overlap. In each local correction take half the available parameter radius for the partition so that Cauchy controls both derivatives. Thus for $x=1-r$, angular derivatives to order $j=0,1,2$ of $Y_\pm,C$ are $O_\delta(x^{-j})$. Those of the ray derivative of $F$ are $O(x^{-1-j})$ by the bidisk Cauchy estimates. By [(14.3.3)](#equation-a-common-angular-operator-for-pairs-and-the-scalar-and-two-one-sided) the difference $a_+-a_-$ equals $E_--E_+$ there, so its second angular derivative is $O_\delta(x^{-3})$, independently of the initial inverse. Apply the annular estimate of [Lemma 14.3.1(v)](#part-a-common-angular-operator-for-pairs-the-high-angular-projection) to its first derivative. The sum of the reciprocal angular scales is $2/N$. Minkowski and Parseval in the ray angle as in [Lemma 14.3.1(vi)](#part-a-common-angular-operator-for-pairs-product-estimate-and-radial-summation) give

$$
\|q_N'\|_\infty
 \le C_\delta N^{\alpha-1}\int_0^1 r^N(1-r)^{\alpha-3}\,dr
 \le C_\delta N.
$$

 These integrable estimates justify differentiation by truncating the annular sum first. The series of first derivatives converges uniformly for each fixed group. The factors $2\pi$ in the angular conventions affect only constants.

<a id="part-selecting-angular-corrections-at-individual-total-corrections"></a>

#### (ii) Corrections

Let $P_N=(P_{N,n})_{N\le n<2N}$ with $P_{N,n}\in\mathcal P_n$. No compatibility between different groups is needed. If

<a id="equation-selecting-angular-corrections-at-individual-total-degrees-corrections"></a>

$$
\sum_N \int |q_N-P_N|^2\,d\beta\le A^2,
\tag{14.4.6}
$$

 then there is $G\in X_\beta^2$ with $FG=1$ and $\|G\|_2\le C_\delta(1+A)$. This is an exact assertion in the closure.

Indeed in [(14.3.8)](#equation-a-common-angular-operator-for-pairs-and-one-polynomial-per-total-degree-2) use $p_n+P_{N,n}$ in place of $p_n$, keeping $p_0=0$. The defect between $\det(Y_0,J)$ and the field of these coefficients has norm at most $C_\delta+A$ by [(14.3.5)](#equation-a-common-angular-operator-for-pairs-and-uniform-estimates-for-the-fields-2) and [(14.3.7)](#equation-a-common-angular-operator-for-pairs-and-one-polynomial-per-total-degree), including the bounded constant term after the stated normalization of $J$. The difference between $\det(C,J)$ and $\det(Y_0,J)$ is $\det(C,Y_0)$, bounded on each boundary ray, since $F C=F J=F Y_0=1$. Hence the modified series $p$ has finite second norm for the fixed data and belongs to $X_\beta$. The formula

$$
G=J-(-F_2,F_1)^{\mathsf T}p
        = C+(-F_2,F_1)^{\mathsf T}(\det(C,J)-p)
$$

 proves the claim. The bound requires no estimate for the norm of $p$ alone. The use of a boundary inverse $Y_0$ needs only one-variable disk division and local continuous choice in the ray parameter.

Any bound obtained uniformly for the dilations $F(\tau z,\tau w)$ with a common $\beta$ passes to $F$ by weak compactness in $X_\beta^2$ and uniform convergence of the multipliers. Each dilation has an inverse extending across the closed bidisk by dilating an individual algebra inverse. This argument makes no assertion about a simultaneous choice of $G$ for different $\beta$.

<a id="part-selecting-angular-corrections-at-individual-total-an-angular-law-on-the-semigroup-curve"></a>

#### (iii) An angular law on the semigroup curve

Suppose $\beta=b\,dm$ with $b\ge0$ a trigonometric polynomial of degree $d<M$, $M\ge2$. This part works for any fixed row length $m_0$, given $G\in X_\beta^{m_0}$ of norm at most $K$ solving $FG=1$. On $\gamma_M(t)=(t^M,t^{M+1})$, with density $b(t)$, there is an exact inverse in the uniform algebra $A_{\langle M,M+1\rangle}^{m_0}$ of second norm at most

<a id="equation-selecting-angular-corrections-at-individual-total-degrees-an-angular-law-on-the-semigroup"></a>

$$
\sqrt2 K+C_{m_0,\delta}(1+\sqrt2 K).
\tag{14.4.7}
$$

 In particular the same bound suffices before any positive residual tolerance is fixed.

Truncate $G$ to $0\le n<M-1$, choosing physical polynomial representatives $G_n$, and put $g_0(t)=\sum_{n=0}^{M-2}t^{Mn}G_n(t)$. There is no interaction between different $n$ of the same parity in this sum in $L^2(b\,dm)$, since $2M-(M-2)>d$. Thus $\|g_0\|_{2,b}\le\sqrt2 K$. The homogeneous equations through degree $M-2$ for the original row and the truncation hold as polynomial identities because $\beta$ has infinite support. Consequently $e=1-(F\circ\gamma_M)g_0$ has order at least $M(M-1)$ at zero. Every integer $j$ from there on belongs to the semigroup, as $j=Mq+r$, $0\le r<M,\ q\ge M-1\ge r$, gives $j=M(q-r)+(M+1)r$. The disk algebra column $eY$ for a uniformly bounded disk inverse $Y$ of $F\circ\gamma_M$ is in the semigroup algebra by polynomial approximation after division by that monomial. The inverse $g_0+eY$ satisfies [(14.4.7)](#equation-selecting-angular-corrections-at-individual-total-degrees-an-angular-law-on-the-semigroup). The gap on the entire original bidisk supplies the disk gap on the curve.

<a id="part-selecting-angular-corrections-at-individual-total-limits-of-the-tests"></a>

#### (iv) Limits of the tests

For $P_N=0$ the smoothed energies in [(14.4.5)](#equation-selecting-angular-corrections-at-individual-total-degrees-two-estimates-for-one-transition) may be large in sum, as in [Proposition 14.3.2](#proposition-an-angular-square-sum-test-with-arbitrarily-high-dimension). Conversely a small residual against a measure sharing only finitely many angular moments need not pass to a moving high frequency. For instance take $a\ge1,\ n\ge0$ and $d\beta=(1+c\operatorname{Re}t^{n+a+1})dm,\ 0<c<1$. The moments agree with Haar through $n+a$. The test $t^{-a}$ is orthogonal to $\mathcal P_n$ for both measures. Its pairing with $t^{n+1}$ is $c/2$ under $\beta$ and zero under Haar. Finite moment agreement alone cannot remove the high-frequency term. One can use [(14.4.5)](#equation-selecting-angular-corrections-at-individual-total-degrees-two-estimates-for-one-transition) on intervals of scales of roughly uniform conditional mass and [(14.4.6)](#equation-selecting-angular-corrections-at-individual-total-degrees-corrections) on the complementary scales. For counted scales and analytic fields compare [Proposition 14.4.4](#proposition-angular-polynomial-approximation-from-counted-gaps) and [Proposition 14.4.6](#proposition-analytic-angular-fields-and-faster-approximation-on-gaps).

<a id="lemma-exact-pair-division-through-arbitrarily-many-separated-clusters"></a>

### Lemma 14.4.3. Exact pair division through arbitrarily many separated clusters

This result concerns a subclass of the laws in [(13.2.24)](conditional-clusters-and-ambient-bounds.md#equation-terminal-estimates-and-curved-laws-with-a-a-family-of-examples-for)–[(13.2.25)](conditional-clusters-and-ambient-bounds.md#equation-terminal-estimates-and-curved-laws-with-a-a-family-of-examples-for-2). Both the number of links and all the branching numbers may be arbitrarily large. A strong size condition on the successive scale gaps is imposed. No bounded doubling constant or lower density independent of scale is required.

<a id="part-exact-pair-division-through-arbitrarily-many-statement"></a>

#### (i) Statement

Angles are in turns. Start with $D_0=R_0\ge2$ equally spaced directions carrying masses $p_u\le B/D_0$ of sum one. At level $i<s$ replace each direction by the $b_{i+1}\ge2$ midpoints of the equal subintervals of its centered arc of length $1/T_i$, splitting its mass equally. Use integers

<a id="equation-exact-pair-division-through-arbitrarily-many-separated-statement"></a>

$$
D_{i+1}=b_{i+1}D_i,\quad R_{i+1}=b_{i+1}T_i,\quad
             T_i\ge(100R_i)^{100(D_i+1)}\quad(0\le i\le s).
\tag{14.4.8}
$$

 Let $\beta^0$ denote the atomic law at level $s$. With $\mathcal K_T=T^{-1}|1+t+\cdots+t^{T-1}|^2$, write

$$
T=T_s,\qquad
     \beta=T^{-1}m+(1-T^{-1})\mathcal K_T*\beta^0 .
$$

 Take any pair $F$ in the bidisk algebra with $\delta\le |F|\le1$ on the whole closed bidisk. Then

<a id="equation-exact-pair-division-through-arbitrarily-many-separated-statement-2"></a>

$$
\boxed{\quad
     \exists\,G\in X_\beta^2,\qquad FG=1,\qquad
             \|G\|_{2}\le C_{\delta,B}.\quad}
\tag{14.4.9}
$$

 Here $X_\beta$ uses $m(d\zeta)\beta(dt)$ on $(\zeta,t\zeta)$. The same result holds with $\beta^0$ in place of $\beta$. For the smooth law $\beta$, the exact second-norm inverse cost of $F\circ\gamma_M$ in the semigroup algebra with weight $d\beta/dm$ is at most $C'_{\delta,B}$ whenever $M\ge T$. In the particular tests of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies), $M\ge T^4$ suffices for both density bounds and the degree restrictions, since the ratio weight is between $T^{-1}$ and $T$ with degree at most $T-1$. Integrating positive powers of the ray coordinate gives membership in $\mathcal P_z$.

For the proof use [Theorem 14.4.2](#theorem-selecting-angular-corrections-at-individual-total-degrees). It suffices to prove [(14.4.6)](#equation-selecting-angular-corrections-at-individual-total-degrees-corrections) with one constant for smooth data and the displayed laws. The estimates in [(14.4.5)](#equation-selecting-angular-corrections-at-individual-total-degrees-two-estimates-for-one-transition) will be used for all the probabilities below. Write $a_i=(1+i/100)^4$, $r_0=R_0$, and $r_i=R_i/a_i$ for $i\ge1$. A level $i$ has minimum separation $1/R_i$, and every descendant is within $1/T_i$ of its ancestor by the geometric sum. In particular $D_i\le r_i$ for all $i$, since $D_i/R_i=D_{i-1}/T_{i-1}$ for $i>0$. We use $R_i\ge2\cdot16^i$.

<a id="part-exact-pair-division-through-arbitrarily-many-groups-where-no-correction-is-needed"></a>

#### (ii) Groups where no correction is needed

First use the atomic law. Write $e_L=\int(k_L*E_L)d\beta^0$ in [(14.4.5)](#equation-selecting-angular-corrections-at-individual-total-degrees-two-estimates-for-one-transition). One always has $e_L\le C$. For $L\le R_0$, $k_L*\beta^0\le C B$ because every arc of radius $1/L$ meets descendants of at most $C R_0/L$ initial directions, with the kernel tails summed over successive arcs. Thus

$$
\sum_{N<R_0}\|q_N\|_{2,\beta^0}^2\le C_{\delta,B}
$$

 by [(14.4.5)](#equation-selecting-angular-corrections-at-individual-total-degrees-two-estimates-for-one-transition), $\sum E_L\le1$, and the tail $\sum_{N<R_0,\ L>R_0}N/L\le C$. All group indices $N,L$ here and below are dyadic.

For each $i<s$ use also the interval

<a id="equation-exact-pair-division-through-arbitrarily-many-separated-groups-where-no-correction-is-needed"></a>

$$
a_i T_i\le N< R_{i+1}/a_{i+1}.
\tag{14.4.10}
$$

 Empty intervals do nothing. Let $\nu_i$ spread each level $i$ mass uniformly on its centered arc of length $1/T_i$. It couples to $\beta^0$ at distance at most $2/R_{i+1}$ by the child subintervals, including all further displacements. The nonnegative $E_L$ has supremum at most one and trigonometric degree at most $2L$. Its Lipschitz constant is $O(L)$ by Bernstein, as is that of $k_L*E_L$. A translation of $\nu_i$ by distance $d$ has variation difference at most $2T_i d$. Using $\|k_L\|_1\le C$ and its first moment $O(1/L)$, the two coupling comparisons give

<a id="equation-exact-pair-division-through-arbitrarily-many-separated-groups-where-no-correction-is-needed-2"></a>

$$
e_L\le C\left(\int E_L\,d\beta^0+
                              T_i/L+L/R_{i+1}\right).
\tag{14.4.11}
$$

 Only an upper bound is needed.

Enlarge [(14.4.10)](#equation-exact-pair-division-through-arbitrarily-many-separated-groups-where-no-correction-is-needed) for the index $L$ to $\sqrt{a_i}T_i\le L<R_{i+1}/\sqrt{a_{i+1}}$. These enlarged intervals are disjoint across $i$. On each, the sum of the two error terms in [(14.4.11)](#equation-exact-pair-division-through-arbitrarily-many-separated-groups-where-no-correction-is-needed-2) is at most $C(a_i^{-1/2}+a_{i+1}^{-1/2})$. The sum of the energy terms across all intervals is at most one. The total kernel weight in [(14.4.5)](#equation-selecting-angular-corrections-at-individual-total-degrees-two-estimates-for-one-transition) from $N$ in [(14.4.10)](#equation-exact-pair-division-through-arbitrarily-many-separated-groups-where-no-correction-is-needed) and $L$ outside its enlargement is at most $C(a_i^{-1/2}+a_{i+1}^{-1/2})$, by two geometric sums at each end. Since $\sum_i a_i^{-1/2}<\infty$, the entire squared cost of $P_N=0$ for these groups is bounded independently of the number of levels.

<a id="part-exact-pair-division-through-arbitrarily-many-polynomial-corrections-between-these-groups"></a>

#### (iii) Polynomial corrections between these groups

For level $i$ put $R=R_i,\ D=D_i,\ U=T_i,\ a=a_i$. For each level direction $u$ let

$$
L_u(t)=\prod_{v\ne u}\frac{t-v}{u-v}.
$$

 On the circle its supremum is at most $(2R)^D$ and its derivative in turns at most $2\pi D(2R)^D$. This uses minimum separation and Bernstein. In the $1/U$ neighborhood of a level direction $v$ we have

<a id="equation-exact-pair-division-through-arbitrarily-many-separated-polynomial-corrections-between-these-groups"></a>

$$
|L_u(t)-{\bf1}_{u=v}|\le U^{-9/10}.
\tag{14.4.12}
$$

 For $r_i\le N<U/a$ use

$$
P_N(t)=\sum_u L_u(t)q_N(u).
$$

 Its degree is at most $D-1<N$ and on the descendant set the norm of the error is at most $C_\delta(N/U+U^{-4/5})$ by [(14.4.5)](#equation-selecting-angular-corrections-at-individual-total-degrees-two-estimates-for-one-transition), [(14.4.12)](#equation-exact-pair-division-through-arbitrarily-many-separated-polynomial-corrections-between-these-groups). All estimates for the vector use its second norm, so there is no factor counting coordinates. Summing squares gives at most $C_\delta(a^{-2}+U^{-8/5}\log(2U))$ at level $i$. At $i=s$ extend this choice up to $N<U$, costing only one further constant by the same geometric sum.

For $i<s$ and $U/a\le N<aU$ use a more accurate local approximation. Set $k=\lceil a^4\rceil$, $J=4(k+1)$ and

$$
x_u(t)=\frac{U}{2\pi\mathrm i}(t/u-1),\quad y_u=(2+x_u)/4,\qquad
 B_u(t)=\sum_{j=0}^k \binom{k}{j} y_u(t)^j(1-y_u(t))^{k-j}
                          q_N(u e^{2\pi\mathrm i(4j/k-2)/U}).
$$

 When $t=u e^{2\pi\mathrm i x/U}, |x|\le1$, replacing $x_u$ by $x$ gives a real Bernstein polynomial approximating $q_N(t)$ within $C_\delta a/\sqrt k$. This follows from the binomial variance and the bound $C_\delta N/U$ on the Lipschitz constant in $x$. The replacement costs at most $C_\delta k/U$ since $|x_u-x|\le C/U$ and the derivative of the Bernstein polynomial along this short segment is bounded by $2C_\delta k(1+C/U)^{k-1}$ in the $y$ variable, by differencing adjacent values. Globally $|B_u|\le C_\delta(CU)^k$.

For $S_J(v)=\sum_{j=J}^{2J-1}\binom{2J-1}{j}v^j(1-v)^{2J-1-j}$, $S_J(v)+S_J(1-v)=1$. At $|v|\le U^{-9/10}$ the modulus is at most $U^{-3J/4}$ by the binomial formula. Thus

$$
P_N(t)=\sum_u S_J(L_u(t))B_u(t)
$$

 approximates $q_N$ on all descendants with error at most $C_\delta/a$, since $D(CU)^k U^{-3J/4}\le U^{-1}$. Its degree is at most $2JD+k\le U/a\le N$, and its global supremum is at most $C_\delta U^{4(k+1)}$. For these inequalities one can use $D\le R,\ k\le 2^i$, $U\ge (100R)^{100(D+1)}$ and $|S_J(v)|\le(1+2|v|)^{2J}$ globally. The total squared cost of these groups is bounded by $C_\delta\sum_i (1+\log a_i)/a_i^2<\infty$.

The listed intervals cover all $N<T_s$. In an overlap take the first listed applicable rule, with the costs bounded by the sums already given. In particular if [(14.4.10)](#equation-exact-pair-division-through-arbitrarily-many-separated-groups-where-no-correction-is-needed) is empty there is no omission between the two neighboring corrected ranges. For the purely atomic conclusion, when $N\ge T_s$ interpolate $q_N$ at the final directions in degree $D_s-1$ exactly. This proves [(14.4.6)](#equation-selecting-angular-corrections-at-individual-total-degrees-corrections) for $\beta^0$.

<a id="part-exact-pair-division-through-arbitrarily-many-final-kernel-tails-and-the-remaining-degrees"></a>

#### (iv) Final kernel tails and the remaining degrees

Use the preceding polynomials only below $T=T_s$. In that range all have

<a id="equation-exact-pair-division-through-arbitrarily-many-separated-final-kernel-tails-and-the-remaining"></a>

$$
\|P_N\|_\infty\le C_\delta T^{1/10},\qquad
                          \deg P_N\le T^{1/10}.
\tag{14.4.13}
$$

 For the final level this follows from the linear labels. For $i<s$ we have $k_i=\lceil a_i^4\rceil\le 2^i$ because $(1+i/100)^{16}\le\exp(0.16i)$. Thus $D_s\ge 2^{i+2}\ge k_i+1$. Since $R_s\ge T_i$, [(14.4.8)](#equation-exact-pair-division-through-arbitrarily-many-separated-statement) gives $T_s\ge T_i^{100(k_i+1)}$, more than sufficient for the degree and supremum in [(14.4.13)](#equation-exact-pair-division-through-arbitrarily-many-separated-final-kernel-tails-and-the-remaining).

Couple $v\sim\beta^0$ to $t\sim\beta$ by the final independent rotation with the displayed mixture. For each $1\le H\le T$,

$$
{\bf E}\min(1,H^2d(t,v)^2)\le C H/T,
$$

 by $\mathcal K_T(x)\le CT(1+T d(x,1))^{-2}$, splitting at $1/H$, with the uniform part costing at most $1/T$. Hence

$$
\sum_{N<T}{\bf E}|q_N(t)-q_N(v)|^2\le C_\delta\sum_{N<T} N/T
                                     \le C_\delta .
$$

 By [(14.4.13)](#equation-exact-pair-division-through-arbitrarily-many-separated-final-kernel-tails-and-the-remaining) and the vector Bernstein inequality applied by duality, the analogous sum for $P_N$ is at most $C_\delta\log(2T) T^{-7/10}$. Thus the entire cost below $T$ remains bounded. This accounts for the tails even though the interpolating polynomials away from the descendants may be large.

For $N\ge T$ take zero corrections. Translation of the density of $\beta$ through distance $d$ costs $O(Td)$ in variation. Indeed writing $\mathcal K_T=|V_T|^2$ with $V_T=T^{-1/2}\sum_{j<T}t^j$, use $\|V_T\|_2=1,\ \|V_T'\|_2\le 2\pi T$ and Cauchy–Schwarz. Thus $\int (k_L*E_L)d\beta\le C(\int E_L\,d\beta+T/L)$ for $L\ge T$. These terms sum to $O(1)$, and the part $L<T\le N$ in [(14.4.5)](#equation-selecting-angular-corrections-at-individual-total-degrees-two-estimates-for-one-transition) costs $O(1)$ by the dyadic ratios. This proves [(14.4.6)](#equation-selecting-angular-corrections-at-individual-total-degrees-corrections), hence [(14.4.9)](#equation-exact-pair-division-through-arbitrarily-many-separated-statement-2) and the stated curve consequence by [(14.4.7)](#equation-selecting-angular-corrections-at-individual-total-degrees-an-angular-law-on-the-semigroup).

<a id="part-exact-pair-division-through-arbitrarily-many-scope"></a>

#### (v) Scope

If a bidisk algebra inverse at this second-norm cost with slack is desired for a fixed law, approximate the closure solution by algebra columns $V$, then add $J(1-FV)$ for an individual algebra inverse $J$, using arbitrarily small error for this fixed $F$. The exact curve bound already has no such limiting issue. The construction makes no assertion about the uniform norm of any of these columns. The proof relies on uniform child splitting, the initial mass bound and the wide gaps in [(14.4.8)](#equation-exact-pair-division-through-arbitrarily-many-separated-statement). The uncontrolled cost is the size of the labels and of the local polynomials away from the arcs. The counted-gap argument of [Proposition 14.4.4](#proposition-angular-polynomial-approximation-from-counted-gaps) and [Proposition 14.4.5](#proposition-division-for-counted-gaps-and-a-terminal-leakage-bound) removes the extra intermediate separation under a terminal condition.

<a id="proposition-angular-polynomial-approximation-from-counted-gaps"></a>

### Proposition 14.4.4. Angular polynomial approximation from counted gaps

A quantitative lemma for the physical degree constraint. The good scales need not be successive, and there is no cardinality factor or logarithm of the degree. No bound on the polynomial away from the specified set is claimed.

<a id="part-angular-polynomial-approximation-from-counted-gaps-statement"></a>

#### (i) Statement

Use turns and the circle distance $d$. For compact nonempty $E$ on the circle, call $0<r\le1$ good if for every $x$ there is $x_0$ within $r$ of $x$ such that the open arc of radius $r/16$ at $x_0$ misses $E$. Use lifts to the real line when convenient. Suppose there are $k$ good scales

$$
1\ge r_1>r_2>\cdots>r_k\ge 1/N,\qquad r_{j+1}\le r_j/2
$$

 for an integer $N\ge1$. For any function $q$ on the circle with values in a finite-dimensional complex Hilbert space, $\|q\|_\infty\le1$ and Lipschitz constant at most $N$, we have

<a id="equation-angular-polynomial-approximation-from-counted-gaps-statement"></a>

$$
\inf_{P\in\mathcal P_N}\sup_E |q-P|\le C\theta^k ,
       \qquad 0<\theta<1.
\tag{14.4.14}
$$

 Here $\mathcal P_N$ uses nonnegative angular exponents through $N$ with vector coefficients. The constants are absolute, including independence of the vector dimension. For no good scales take zero. The lemma is useful even with very long intervals of scales containing no gaps.

<a id="part-angular-polynomial-approximation-from-counted-gaps-exterior-decay-and-passage-through-a-gap"></a>

#### (ii) Exterior decay and passage through a gap

Take a scalar complex measure $\sigma$ supported on $E$ of total variation $V>0$ with $\int t^j\,d\sigma(t)=0$ for $0\le j\le n$, $n\ge N/2$. Put

$$
f(x+\mathrm i y)=\int\frac{t}{t-\exp(2\pi\mathrm i(x+\mathrm i y))}
                                     \,d\sigma(t).
$$

 For $0<h\le 1/(10^4 N)$, the function

$$
\Phi=\log\frac{C_0 V}{h|f|}
$$

 is nonnegative and superharmonic off the closed set $\{|y|\le h,\ d(x,E)\le h\}$, with the same nonnegativity and boundary estimates on its edges, for an absolute $C_0$. This is the elementary lower bound $c h$ for the denominator in that region. Zeros give the usual infinite values. If the analytic function is identically zero on a component, the indicated lower bounds there hold automatically.

On $y\le-h$ put $u=-y-h$. Then

<a id="equation-angular-polynomial-approximation-from-counted-gaps-exterior-decay-and-passage-through-a"></a>

$$
\Phi\ge 2\pi n u.
\tag{14.4.15}
$$

 Indeed the exterior function of $z=\exp(2\pi\mathrm i(x+\mathrm i y))$ vanishes at infinity to order at least $n+1$ by the moments. Apply the exterior maximum principle with the bound $C_0V/h$ at $|z|=\exp(2\pi h)$.

Here is the gain at one scale $r$. Suppose $\Phi\ge M u$ for $0\le u\le r$, $M>0$. Since $h\le r/10^4$, each gap rectangle $|x-x_0|\le r/32,\ |y|\le r/32$ is in the region of superharmonicity. On its bottom edge $\Phi\ge Mr/64$. It follows that

$$
\Phi(x,\pm h)\ge c_0 Mr\qquad (|x-x_0|\le r/64).
$$

 For an explicit harmonic minorant in the rectangle take

$$
\frac{Mr}{64}\cos\!\left(\frac{16\pi(x-x_0)}r\right)
  \frac{\sinh(16\pi(r/32-y)/r)}{\sinh(\pi)} .
$$

 On the two horizontal strips $0\le u\le r$ and $0\le v=y-h\le r$, respectively, the functions $\Phi-Mu$ and $\Phi$ are nonnegative superharmonic. At their distance-zero boundaries they have the displayed lower bound on one interval of length $r/32$ within $2r$ of each abscissa. Thus on both midlines they are at least $c_1 Mr$ everywhere, for an absolute $c_1>0$. To verify this last comparison, the kernel from the zero boundary of a strip of height $r$ to the midline is

$$
\frac{1}{2r\cosh(\pi(t-x)/r)} .
$$

 It follows by mapping the strip to the upper half-plane by the exponential and changing variables in its Poisson kernel. One can use a continuous bump of height $c_0 Mr$ on the middle half of the interval, zero off the interval. Its extension decays at the vertical ends, so comparison on truncated strips followed by passage to the limit is valid.

Comparing with the linear interpolants on the half strips, now using periodicity, proves

<a id="equation-angular-polynomial-approximation-from-counted-gaps-exterior-decay-and-passage-through-a-2"></a>

$$
\Phi\ge(1+2c_1)Mu\quad(0\le u\le r/2),\qquad
    \Phi\ge 2c_1 Mv\quad(0\le v\le r/2).
\tag{14.4.16}
$$

 The exterior estimate iterates at all the listed scales starting from [(14.4.15)](#equation-angular-polynomial-approximation-from-counted-gaps-exterior-decay-and-passage-through-a). The interior estimate at the last one uses just that last exterior input. With $A=(1+2c_1)^k$, for $k\ge1$ we conclude

<a id="equation-angular-polynomial-approximation-from-counted-gaps-exterior-decay-and-passage-through-a-3"></a>

$$
\sup_x\left|P_{\exp(-4\pi h)}*\sigma(x)\right|
                     \le C V h^{-1}\exp(-c N h A).
\tag{14.4.17}
$$

 Here $P_\rho$ denotes the normalized circle Poisson kernel. Indeed the convolution equals $f(x+2\mathrm i h)-f(x-2\mathrm i h)$ by the two geometric series. Both evaluations are at distance $h$ from their strip boundaries, so [(14.4.16)](#equation-angular-polynomial-approximation-from-counted-gaps-exterior-decay-and-passage-through-a-2) gives [(14.4.17)](#equation-angular-polynomial-approximation-from-counted-gaps-exterior-decay-and-passage-through-a-3). By applying [(14.4.17)](#equation-angular-polynomial-approximation-from-counted-gaps-exterior-decay-and-passage-through-a-3) to scalar linear functionals, it also holds in the norm of a dual Hilbert space for a vector measure of variation $V$.

<a id="part-angular-polynomial-approximation-from-counted-gaps-localization-without-losing-the-moment-budget"></a>

#### (iii) Localization without losing the moment budget

By duality for continuous vector functions on $E$, it suffices to estimate $\int q\,d\sigma$ with the dual pairing linear in the test, for every dual-vector measure of variation at most one annihilating all nonnegative powers through $N$. This dual description follows from the scalar Riesz representation on each coordinate and polar decomposition with the Euclidean norm. We need to eliminate the factor $h^{-1}$ in [(14.4.17)](#equation-angular-polynomial-approximation-from-counted-gaps-exterior-decay-and-passage-through-a-3) without introducing $\log N$.

Let $b=1+\lfloor N/4\rfloor$, $\mathcal K_b=b^{-1}|1+t+\cdots+t^{b-1}|^2$, and for a center $a$ set

$$
d\sigma_a(t)=(t/a)^{b-1}\mathcal K_b(t/a)d\sigma(t),\qquad
 q_a(t)=(a/t)^{b-1}q(t).
$$

 The multiplying polynomial has degrees $0,\ldots,2b-2$. Thus $\sigma_a$ annihilates powers through $n=N-2b+2\ge N/2$. Its variation $V_a$ integrates to at most one against Haar in $a$, and

$$
\int q\,d\sigma=\int\!\left(\int q_a\,d\sigma_a\right)dm(a).
$$

 Moreover $q_a$ has supremum at most one and Lipschitz constant $C N$.

Take $h=10^{-4} A^{-1/2}/N,\ H=A^{1/4}$. Replacing $\sigma_a$ by $P_{\exp(-4\pi h)}*\sigma_a$ in this pairing costs at most $C V_a\sqrt{Nh}$, because $\min(2,CNd)\le C\sqrt{Nd}$ and the half moment of the Poisson kernel is $O(\sqrt h)$. On $d(t,a)\le H/N$ the smoothed pairing is at most

$$
C V_a\,\frac H{Nh}\exp(-c N h A)
                         \le C V_a A^{-1/4}
$$

 by [(14.4.17)](#equation-angular-polynomial-approximation-from-counted-gaps-exterior-decay-and-passage-through-a-3). On the complement, the integral of the absolute bound over all $a$ is at most $C/H$. Indeed either the original point of $\sigma_a$ was at distance $> H/(2N)$ from $a$, or the Poisson displacement exceeded $H/(2N)$. The first integral is bounded by the Fejér tail $C N/(bH)$ by Fubini, the second by $C Nh/H$. The tails vanish if their thresholds exceed the diameter. The kernel bounds follow directly from the geometric sum and $1-\exp(-4\pi h)\asymp h$.

Combining the three estimates gives [(14.4.14)](#equation-angular-polynomial-approximation-from-counted-gaps-statement) with $\theta=(1+2c_1)^{-1/4}$. The degree constraint and all constants survive the localization. No smallness of the cardinality of $E$ has been used.

<a id="part-angular-polynomial-approximation-from-counted-gaps-what-remains-to-check-for-corona-division"></a>

#### (iv) What remains to check for corona division

The approximation applies to the entire vector $q_N$ of [Theorem 14.4.2](#theorem-selecting-angular-corrections-at-individual-total-degrees) after rescaling by $C_\delta$. One must still sum over groups. If the intervening scales are arbitrarily numerous, simply counting earlier gaps is insufficient. The estimates of [Lemma 14.4.3(ii)](#part-exact-pair-division-through-arbitrarily-many-groups-where-no-correction-is-needed) for fully populated ranges can pay for those groups. For a law with positive tails outside $E$, the transform need not be holomorphic through the gaps, and [(14.4.14)](#equation-angular-polynomial-approximation-from-counted-gaps-statement) alone gives no control there. In particular replacing a law by one with only nearby support in [(14.4.14)](#equation-angular-polynomial-approximation-from-counted-gaps-statement) requires an additional estimate.

<a id="proposition-division-for-counted-gaps-and-a-terminal-leakage-bound"></a>

### Proposition 14.4.5. Division for counted gaps and a terminal leakage bound

We remove the extra separation at the intermediate levels in [Lemma 14.4.3](#lemma-exact-pair-division-through-arbitrarily-many-separated-clusters). The number and size of the branching steps are arbitrary. The unsmoothed result uses just the scale restrictions of [(13.2.24)](conditional-clusters-and-ambient-bounds.md#equation-terminal-estimates-and-curved-laws-with-a-a-family-of-examples-for). The positive Fejér law has an additional final width condition, given below.

<a id="part-division-for-counted-gaps-and-a-escape-from-a-set-of-good-scales"></a>

#### (i) Escape from a set of good scales

Take the hypotheses of [Proposition 14.4.4](#proposition-angular-polynomial-approximation-from-counted-gaps) for $k\ge1$, and let $\mu$ be any angular probability. Put $\varepsilon=\mu(E^c)$. Then

<a id="equation-division-for-counted-gaps-and-a-terminal-escape-from-a-set-of-good"></a>

$$
\operatorname{dist}_{2,\mu}(q,\mathcal P_N)
      \le C\theta^k (1+\exp(2\pi N r_1)\sqrt{\varepsilon})
                              +\sqrt{\varepsilon}.
\tag{14.4.18}
$$

 Here and below the distance to vector polynomials uses the vector second norm. One can discard any of the good scales before using the estimate.

To prove it take a dual test $\sigma$ on the full circle with density of second norm at most one relative to $\mu$, annihilating $\mathcal P_N$. Use the localization $\sigma_a$ of [Proposition 14.4.4(iii)](#part-angular-polynomial-approximation-from-counted-gaps-localization-without-losing-the-moment-budget). Write $V_a$ for its variation and $W_a$ for its variation off $E$, so $\int V_a\,dm(a)\le1,\ \int W_a\,dm(a)\le\sqrt{\varepsilon}$. Work with the transform of the restriction to $E$. For $0\le u=-y-h\le r_1$ its exterior bound is

$$
\frac C h\big(V_a e^{-2\pi n u}+W_a\big)
       \le \frac C h\big(V_a+e^{2\pi N r_1}W_a\big)e^{-2\pi n u}.
$$

 Indeed the full transform has the vanishing moments, and the removed part has the denominator bound $c h$. With $U_a=V_a+e^{2\pi N r_1}W_a$ the restricted transform has all the hypotheses in [Proposition 14.4.4(ii)](#part-angular-polynomial-approximation-from-counted-gaps-exterior-decay-and-passage-through-a-gap) using $U_a$ for the numerator of the logarithm. The starting strip need only have thickness $r_1$. The near integral in [Proposition 14.4.5(iii)](#part-division-for-counted-gaps-and-a-counting-the-good-scales) therefore uses $U_a$ and the other estimates for the restricted measure use at most the old variation. The removed pairing costs at most $\sqrt{\varepsilon}$ after integration. This proves [(14.4.18)](#equation-division-for-counted-gaps-and-a-terminal-escape-from-a-set-of-good). In particular if $\exp(2\pi N r_1)\sqrt{\varepsilon}\le C_*$, the last term is exponentially small in $N r_1$, which is at least $2^{k-1}$. The total is at most $C(1+C_*)\theta^k$, enlarging the absolute constant if needed.

<a id="part-division-for-counted-gaps-and-a-laws-and-conclusions"></a>

#### (ii) Laws and conclusions

Take the construction and notation of [Lemma 14.4.3](#lemma-exact-pair-division-through-arbitrarily-many-separated-clusters), keeping equal child splits and $p_u\le B/D_0$, but using only

<a id="equation-division-for-counted-gaps-and-a-terminal-laws-and-conclusions"></a>

$$
D_0=R_0\ge2,\quad T_i\ge8R_i,\quad b_{i+1}\ge2,\quad
    R_{i+1}=b_{i+1}T_i,\quad D_{i+1}=b_{i+1}D_i
\tag{14.4.19}
$$

 with integer parameters as in [(13.2.24)](conditional-clusters-and-ambient-bounds.md#equation-terminal-estimates-and-curved-laws-with-a-a-family-of-examples-for). For any pair $F$ in the bidisk algebra with $\delta\le |F|\le1$ everywhere on the closed bidisk, the following angular probabilities $\mu$ admit a solution

<a id="equation-division-for-counted-gaps-and-a-terminal-laws-and-conclusions-2"></a>

$$
G\in X_\mu^2,\qquad FG=1,\qquad
                             \|G\|_2\le C_{\delta,B}.
\tag{14.4.20}
$$

 The constant is independent of the depth and all the integers.

- Use the final atomic law $\beta^0$, or any infinite continuation with the prescribed splits, taking the limit directions of the branches.

- Use each final direction as center for a uniform arc of length $1/T_s$, retaining its mass.

- Use $\beta=T_s^{-1}m+(1-T_s^{-1})\mathcal K_{T_s}*\beta^0$, the positive law [(13.2.25)](conditional-clusters-and-ambient-bounds.md#equation-terminal-estimates-and-curved-laws-with-a-a-family-of-examples-for-2), with the additional condition

  <a id="equation-division-for-counted-gaps-and-a-terminal-laws-and-conclusions-3"></a>

  $$
  T_s\ge R_s\exp(4\pi R_s/R_0).
  \tag{14.4.21}
  $$

   For this law the same uniform exact semigroup bound as in [Lemma 14.4.3](#lemma-exact-pair-division-through-arbitrarily-many-separated-clusters) holds at $M\ge T_s$, by [(14.4.7)](#equation-selecting-angular-corrections-at-individual-total-degrees-an-angular-law-on-the-semigroup). The admissible tests of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) include $M\ge T_s^4$.

The first two cases do not require [(14.4.21)](#equation-division-for-counted-gaps-and-a-terminal-laws-and-conclusions-3). For fixed laws the algebra conclusion with norm slack follows by the individual inverse correction of [Lemma 14.4.3(v)](#part-exact-pair-division-through-arbitrarily-many-scope).

<a id="part-division-for-counted-gaps-and-a-counting-the-good-scales"></a>

#### (iii) Counting the good scales

Let $E$ in the finite cases be the union of closed arcs of radius $1/(4R_s)$ at the final directions. At each earlier level $i<s$ they lie within the centered arcs of length $1/T_i$. Indeed the final enlargement fits within each last child subinterval, and each earlier centered arc is contained in the corresponding subinterval of its parent. For the infinite case take the compact set of all limit directions. It is contained in those centered arcs at every stage.

Every $r\in[8/T_i,1/R_i]$ is good in the sense of [(14.4.14)](#equation-angular-polynomial-approximation-from-counted-gaps-statement) for $i<s$, and at every level in the infinite case. The level centers have separation at least $r$ and the support is within $r/16$ of them. If $x$ is at distance at least $r/8$ from every center it already gives a gap. Otherwise translate the nearby center by $r/3$ in turns to obtain a gap center within $r$ of $x$. The minimum scale ratio between successive level starts is at least 16.

Use the groups $q_N$ of [Theorem 14.4.2](#theorem-selecting-angular-corrections-at-individual-total-degrees) with the uniform bound and Lipschitz constant there, divided by $C_\delta$ for application of [(14.4.18)](#equation-division-for-counted-gaps-and-a-terminal-escape-from-a-set-of-good). Below $R_s$ the last law has

$$
\varepsilon\le C R_s/T_s,\qquad
       \exp(2\pi N/R_0)\sqrt{\varepsilon}\le C
$$

 by the Fejér tail and [(14.4.21)](#equation-division-for-counted-gaps-and-a-terminal-laws-and-conclusions-3). The first two laws have zero escape. Thus for all these groups one may use the squared error bound $C_\delta\theta^{2k}$ whenever there are $k\ge1$ available good scales starting at $1/R_0$. The norm is in the actual law, so no uncontrolled change of polynomial norm is made.

For $R_i\le N<T_i$, $i<s$, use all starts $1/R_j$ through $i$, then halve $1/R_i$ while staying at least $\max(8/T_i,1/N)$. This gives $k\ge i+1+\max(0,\lfloor\log_2(N/R_i)\rfloor-3)$. Summing the squared errors over this interval gives at most $C_\delta\theta^{2i}$. For $T_i\le N<R_{i+1}$ use just the $i+1$ starts except in the central interval

$$
a_i T_i\le N<R_{i+1}/a_{i+1},
                     \qquad a_i=(1+i/100)^4.
$$

 The number of groups outside this central interval in the displayed range is at most $C(1+\log(a_i a_{i+1}))$, even when the central interval is empty. The resulting errors are square summable over all levels.

On the central intervals and below $R_0$ take zero corrections. [Lemma 14.4.3(ii)](#part-exact-pair-division-through-arbitrarily-many-groups-where-no-correction-is-needed) used only [(14.4.19)](#equation-division-for-counted-gaps-and-a-terminal-laws-and-conclusions), equal splitting and the initial upper mass bound. The same coupling to the child subintervals holds for the infinite and the compact terminal laws. For the Fejér law first use the estimate for $\beta^0$, then transfer these zero-correction bounds using ${\bf E}|q_N(t)-q_N(v)|^2\le C_\delta N/T_s$ from [Lemma 14.4.3(iv)](#part-exact-pair-division-through-arbitrarily-many-final-kernel-tails-and-the-remaining-degrees) for $N<T_s$. This exhausts the infinite case and all groups below $R_s$ in the finite cases.

<a id="part-division-for-counted-gaps-and-a-the-last-directions"></a>

#### (iv) The last directions

There are at most a fixed number of dyadic indices $R_s\le N<C_0R_s$ for an absolute $C_0$ fixed below. For these use zero corrections, contributing $O_\delta(1)$.

When $N\ge C_0R_s$, one can interpolate the vector values $q_N(v)$ at all final directions $v$ by a polynomial $P_N$ of degree at most $N$ and supremum at most $C_\delta$ on the whole circle. To see this use

$$
L_v(t)=\left(\frac{1+\cdots+(t/v)^{j-1}}j\right)^2,
                            \qquad j=\lfloor N/2\rfloor .
$$

 Here the sum contains all powers from 0 to $j-1$. The modulus is at most $C(1+j d(t,v))^{-2}$. By separation, the evaluation matrix has diagonal one and sum of the other absolute values per row at most $C(R_s/j)^2\le1/2$ for large enough $C_0$. Invert it by a convergent Neumann series in the maximum norm for vector data. The uniform bound follows from $\sup_t\sum_v|L_v(t)|\le C$. This interpolation solves the remaining atomic groups exactly.

For either smoothed law use these polynomials only below $T_s$. Their Lipschitz bound is $C_\delta N$ by Bernstein. The final displacement estimate of [Lemma 14.4.3(iv)](#part-exact-pair-division-through-arbitrarily-many-final-kernel-tails-and-the-remaining-degrees) for the Fejér law, and the direct radius bound for the uniform arcs, give squared errors at most $C_\delta N/T_s$. These sum to $O_\delta(1)$. For $N\ge T_s$ take zero corrections, overriding the previous choices. The remaining sum is bounded as in [Lemma 14.4.3(iv)](#part-exact-pair-division-through-arbitrarily-many-final-kernel-tails-and-the-remaining-degrees) since each law has translation difference in variation at most $C T_s d$, also immediate for the uniform arcs.

This verifies [(14.4.6)](#equation-selecting-angular-corrections-at-individual-total-degrees-corrections). [Theorem 14.4.2](#theorem-selecting-angular-corrections-at-individual-total-degrees) gives the exact closure inverse and its limit for algebra data. The proof does not require any of the large powers in [(14.4.8)](#equation-exact-pair-division-through-arbitrarily-many-separated-statement).

<a id="part-division-for-counted-gaps-and-a-remaining-difficulty"></a>

#### (v) Remaining difficulty

The weak point for general positive laws is the factor $\exp(2\pi N r_1)$ in [(14.4.18)](#equation-division-for-counted-gaps-and-a-terminal-escape-from-a-set-of-good). The larger gaps can be dropped, using only a selected number of the last effective scales. One can also seek a faster rate in $k$ by taking higher angular derivatives in [Theorem 14.4.2](#theorem-selecting-angular-corrections-at-individual-total-degrees) and smoothing with a signed kernel in [Proposition 14.4.4](#proposition-angular-polynomial-approximation-from-counted-gaps). Neither improvement by itself removes the issue of a long densely populated interval immediately before a new cluster. The general fixed-budget question remains open.

<a id="proposition-analytic-angular-fields-and-faster-approximation-on-gaps"></a>

### Proposition 14.4.6. Analytic angular fields and faster approximation on gaps

This strengthens [Theorem 14.4.2](#theorem-selecting-angular-corrections-at-individual-total-degrees) and [Proposition 14.4.4](#proposition-angular-polynomial-approximation-from-counted-gaps) for the pair problem at target one. With an appropriate choice of the angular fields, the approximation error decreases as $\exp(-c b^k)$ in the number $k$ of effective scales, for an absolute $b>1$.

<a id="part-analytic-angular-fields-and-faster-approximation-a-compact-radial-interval"></a>

#### (i) A compact radial interval

Use the assumptions and notation of [Theorem 14.4.2](#theorem-selecting-angular-corrections-at-individual-total-degrees), starting with data analytic across the closed bidisk. In [(14.3.8)](#equation-a-common-angular-operator-for-pairs-and-one-polynomial-per-total-degree-2) replace $\mathfrak B_n$, for $N\le n<2N$, by

<a id="equation-analytic-angular-fields-and-faster-approximation-on-a-compact-radial-interval"></a>

$$
\mathcal B_n b=
   \frac{\int_{I_N}\widehat b_r(n-1)\,dr}
        {n\int_{I_N}r^{n-1}\,dr},\qquad
          I_N=[1-1/(2N),\,1-1/(4N)] .
\tag{14.4.22}
$$

 The denominator is bounded above and below by positive absolute constants. We still have $\mathcal B_n H'=H_n$, and

$$
\sum_n|\mathcal B_n b|^2\le C\int_{\mathbb D}|b|^2(1-|\zeta|)\,dA
$$

 by Cauchy–Schwarz, Parseval and disjoint interiors of the intervals $I_N$. The angular supports of [(14.3.8)](#equation-a-common-angular-operator-for-pairs-and-one-polynomial-per-total-degree-2) are unaffected. Put

$$
q_N=(T_N\mathcal B_n(a_+-a_-))_{N\le n<2N}.
$$

 We will make choices for which [(14.4.5)](#equation-selecting-angular-corrections-at-individual-total-degrees-two-estimates-for-one-transition), [(14.4.6)](#equation-selecting-angular-corrections-at-individual-total-degrees-corrections) and [(14.4.7)](#equation-selecting-angular-corrections-at-individual-total-degrees-an-angular-law-on-the-semigroup) still hold and for some $\eta_\delta>0$

<a id="equation-analytic-angular-fields-and-faster-approximation-on-a-compact-radial-interval-2"></a>

$$
\sup_{|\operatorname{Im}x|\le \eta_\delta/N}
                       |q_N(e^{2\pi\mathrm i x})|\le C_\delta
\tag{14.4.23}
$$

 with holomorphic dependence on the angular coordinate in a neighborhood of this strip.

<a id="part-analytic-angular-fields-and-faster-approximation-choosing-the-two-charts"></a>

#### (ii) Choosing the two charts

At each fixed $\zeta$, $Y_+$ solves in $w$ and is uniformly bounded throughout the disk in $w$. Thus $w=\zeta e^{2\pi\mathrm i x}$ already supplies the needed holomorphy for $|\operatorname{Im}x|\le c(1-|\zeta|)$. The other chart must solve in $z$ for each fixed parameter $w$.

Start from a continuous choice $Y(z,w)$ of such disk inverses over closed parameter values with $\|Y\|_\infty\le C_\delta$. This follows by disk division at a parameter, local correction by the pairing and a finite partition as in [Lemma 14.3.1](#lemma-a-common-angular-operator-for-pairs-and-doubling-laws). For $r=|w|<1$, convolve $Y(z,r e^{2\pi\mathrm i x})$ in $x$ with the normalized square of the Fejér kernel of order $j=\lceil A_\delta/(1-r)\rceil$. This positive kernel has first moment at most $C/j$, from the geometric sum bound and the lower bound $c j$ on the integral of the square. The resulting $Z_r(z,x)$ is analytic in $z$, a trigonometric polynomial of degree at most $2j$ in $x$, and bounded by $C_\delta$ on real angles. For every $|z|\le1$,

$$
|F(z,r e^{2\pi\mathrm i x}) Z_r(z,x)-1|
                         \le C_\delta/(j(1-r))\le1/4
$$

 for real $x$, by the parameter Cauchy estimate and a sufficiently large fixed $A_\delta$. For complex $x$ the bound for $Z_r$ becomes $C_\delta e^{4\pi j|\operatorname{Im}x|}$ by the maximum principle on both sides of the circle. Consequently the pairing remains within $1/2$ of one on $|\operatorname{Im}x|\le c_\delta(1-r)$, using Cauchy on a slightly larger strip where both factors are uniformly bounded. Divide $Z_r$ by this pairing to obtain $Y_-$ on the real parameter circle and its desired extension. The choices are measurable in $r$. No radial derivative is used. At fixed $w$ the dependence on $z$ remains analytic, so the second support statement in [Lemma 14.3.1(ii)](#part-a-common-angular-operator-for-pairs-the-scalar-and-two-one-sided-derivatives) continues to hold.

For the ray derivative $f'$, complex angular variation through the same strip keeps both arguments a distance at least $c(1-r)$ from the disk boundary. In particular $|f'|\le C/(1-r)$. In [(14.3.3)](#equation-a-common-angular-operator-for-pairs-and-the-scalar-and-two-one-sided), $a_+-a_-=E_--E_+$ on real angles. For the complex extension of $C=f^*/|f|^2$ use $f(\bar x)^*$ in place of the conjugate transpose in the angular variable, keeping $\zeta$ fixed. The holomorphic denominator $f(x)f(\bar x)^*$ stays bounded below in modulus by $\delta^2/2$ on a smaller strip, by Cauchy from the real angles. Thus

$$
|a_+-a_-|\le C_\delta/(1-r),\qquad
        |\partial_x(a_+-a_-)|\le C_\delta/(1-r)^2
$$

 there, uniformly in the initial algebra inverse. These estimates use only the real-angle identity and analytic continuation of the difference. On the real circle [(14.3.6)](#equation-a-common-angular-operator-for-pairs-and-uniform-estimates-for-the-fields-3) holds by the same factorwise derivative estimate as before.

On $I_N$, apply the annular estimate of [Lemma 14.3.1(v)](#part-a-common-angular-operator-for-pairs-the-high-angular-projection) on each horizontal line in this strip. Translation to such a line commutes with each finite angular multiplier by the Laurent expansion. The reciprocal angular scales sum to $2/N$, giving a bound $C_\delta N$ for $T_N(a_+-a_-)$ on a common strip of size $2\eta_\delta/N$. The annular tails converge uniformly there. Minkowski and Parseval in the ray angle in [(14.4.22)](#equation-analytic-angular-fields-and-faster-approximation-on-a-compact-radial-interval), using $|I_N|=1/(4N)$, give [(14.4.23)](#equation-analytic-angular-fields-and-faster-approximation-on-a-compact-radial-interval-2).

For the second bound in [(14.4.5)](#equation-selecting-angular-corrections-at-individual-total-degrees-two-estimates-for-one-transition), apply [(14.3.10)](#equation-a-common-angular-operator-for-pairs-and-the-high-angular-projection-2) at real angles on $I_N$. The coefficient on the square root of a dyadic energy $\int (k_L*E_L)d\nu$ after integration in [(14.4.22)](#equation-analytic-angular-fields-and-faster-approximation-on-a-compact-radial-interval) is bounded by

$$
C_\delta\,(L/N)(1+L/N)^{4}\exp(-c L/N).
$$

 Here $1-r\asymp1/N$, $r^{L-1}\le C\exp(-cL/N)$, and [(14.3.10)](#equation-a-common-angular-operator-for-pairs-and-the-high-angular-projection-2) has $B=6$. This is bounded by a constant times $2^{-|\log_2(L/N)|}$, so the same Cauchy–Schwarz argument applies. The first bound in [(14.4.5)](#equation-selecting-angular-corrections-at-individual-total-degrees-two-estimates-for-one-transition) follows from [(14.4.23)](#equation-analytic-angular-fields-and-faster-approximation-on-a-compact-radial-interval-2) by Cauchy. The distance argument of [Theorem 14.4.2(ii)](#part-selecting-angular-corrections-at-individual-total-corrections) needs only [(14.3.5)](#equation-a-common-angular-operator-for-pairs-and-uniform-estimates-for-the-fields-2), the reproducing bound in [Proposition 14.4.6(i)](#part-analytic-angular-fields-and-faster-approximation-a-compact-radial-interval) here and the angular supports. It therefore holds for these choices. The curve argument does not depend on these choices.

<a id="part-analytic-angular-fields-and-faster-approximation-fast-decay-from-effective-gaps"></a>

#### (iii) Fast decay from effective gaps

Assume the gaps and notation of [Proposition 14.4.5(i)](#part-division-for-counted-gaps-and-a-escape-from-a-set-of-good-scales), including the possible escape $\varepsilon$. With $k\ge1$, the new $q_N$ satisfies

<a id="equation-analytic-angular-fields-and-faster-approximation-on-fast-decay-from-effective-gaps"></a>

$$
\operatorname{dist}_{2,\mu}(q_N,\mathcal P_N)
        \le C_\delta\left[
           e^{-c_\delta b^k}(1+e^{2\pi N r_1}\sqrt{\varepsilon})
                           +\sqrt{\varepsilon}\right],\qquad b>1.
\tag{14.4.24}
$$

 Here $b$ is an absolute constant, taken at most 2. The same bound with zero escape holds on the compact support in the uniform norm.

Use localization as in [Proposition 14.4.4(iii)](#part-angular-polynomial-approximation-from-counted-gaps-localization-without-losing-the-moment-budget) and the restricted transform of [Proposition 14.4.5(i)](#part-division-for-counted-gaps-and-a-escape-from-a-set-of-good-scales). The modulated $q_a=(a/t)^{\lfloor N/4\rfloor}q_N$ remains uniformly bounded by $C_\delta$ in the strip [(14.4.23)](#equation-analytic-angular-fields-and-faster-approximation-on-a-compact-radial-interval-2). Choose $h=c'_\delta/N$ where $c'_\delta$ is positive, at most $10^{-4}$ and $2c'_\delta<\eta_\delta$. Put $p=\exp(-4\pi h)$. For the two translates $q_a^\pm(x)=q_a(e^{2\pi\mathrm i(x\pm 2\mathrm i h)})$ the identity

$$
q_a=P_p*(q_a^++q_a^-)-P_{p^2}*q_a
$$

 follows at each frequency $j$ from $p^{|j|}(p^j+p^{-j})=1+p^{2|j|}$. This gives an exact representation $q_a=P_p*Q_a$ with $\|Q_a\|_\infty\le C_\delta$, by putting one $P_p$ into the last term.

Thus there is no smoothing error in pairing $Q_a$ with $P_p$ applied to the restricted measure. With $b=\min(2,1+2c_1)$ from [Proposition 14.4.4](#proposition-angular-polynomial-approximation-from-counted-gaps), its supremum bound from [(14.4.17)](#equation-angular-polynomial-approximation-from-counted-gaps-exterior-decay-and-passage-through-a-3) is $C_\delta N U_a e^{-c_\delta b^k}$, using the numerator $U_a$ from [Proposition 14.4.5](#proposition-division-for-counted-gaps-and-a-terminal-leakage-bound). Take the near radius $H/N$ with $H=\exp(c_\delta b^k/2)$ for this same exponent. The near pairing is at most $C_\delta U_a e^{-c_\delta b^k/2}$, also when the radius covers the whole circle. The integral of the far bounds over $a$ is $O_\delta(1/H)$ by the same Fejér and Poisson tails as [Proposition 14.4.4(iii)](#part-angular-polynomial-approximation-from-counted-gaps-localization-without-losing-the-moment-budget). Integrating $U_a$ and adding the removed pairing proves [(14.4.24)](#equation-analytic-angular-fields-and-faster-approximation-on-fast-decay-from-effective-gaps) with reduced $c_\delta$. For the uniform assertion use arbitrary annihilators of variation one supported on $E$ as in [Proposition 14.4.4](#proposition-angular-polynomial-approximation-from-counted-gaps). If $e^{2\pi N r_1}\sqrt{\varepsilon}\le C_*$, the last term is absorbed in $C_\delta(1+C_*)e^{-c_\delta b^k}$, since $N r_1\ge2^{k-1}$.

The qualitative gain in [(14.4.24)](#equation-analytic-angular-fields-and-faster-approximation-on-fast-decay-from-effective-gaps) uses the strict angular strip on the compact radial interval. The estimate still depends exponentially on the product $N r_1$ if escaped mass is present. Using the gaps available at each individual degree gives the restricted result of [Proposition 14.4.7](#proposition-positive-cluster-laws-with-unbounded-depth-and-growing-branching) for the positive law [(13.2.25)](conditional-clusters-and-ambient-bounds.md#equation-terminal-estimates-and-curved-laws-with-a-a-family-of-examples-for-2).

<a id="proposition-positive-cluster-laws-with-unbounded-depth-and-growing-branching"></a>

### Proposition 14.4.7. Positive cluster laws with unbounded depth and growing branching

An exact uniform second-norm result for pairs on a class of admissible positive tests in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies). The number of generations is unrestricted. The allowed branching can grow without bound, with an allowance for finitely many completely unrestricted steps. There are no extra lower bounds on the gaps $T_i/R_i$.

<a id="part-positive-cluster-laws-with-unbounded-depth-statement"></a>

#### (i) Statement

Use the equal splitting of [Proposition 14.4.5](#proposition-division-for-counted-gaps-and-a-terminal-leakage-bound), $p_u\le B/D_0$ at the initial equally spaced directions, and the integer scales [(14.4.19)](#equation-division-for-counted-gaps-and-a-terminal-laws-and-conclusions). In particular $T_i\ge 8R_i$. Put $T=T_s$ and take the positive final law

$$
\mu=T^{-1}m+(1-T^{-1})\mathcal K_T*\beta^0 .
$$

 Fix $A\ge1,\ 0\le\alpha<1$ and an integer $J\ge0$. Except at no more than $J$ indices, require

<a id="equation-positive-cluster-laws-with-unbounded-depth-and-statement"></a>

$$
\log_2 b_{i+1}\le A\left(\log_2(2+\log_2(T/R_{i+1}))\right)^\alpha,
                        \qquad 0\le i<s.
\tag{14.4.25}
$$

 In particular it suffices to use $2+s-i$ inside the outer logarithm, since $T\ge8\cdot16^{s-i-1}R_{i+1}$.

For every pair $F$ in the bidisk algebra with $\delta\le |F|\le1$ on the whole closed bidisk, there is a $G$ with

<a id="equation-positive-cluster-laws-with-unbounded-depth-and-statement-2"></a>

$$
FG=1,\qquad G\in X_\mu^2,\qquad
                     \|G\|_2\le C_{\delta,B,A,\alpha,J}.
\tag{14.4.26}
$$

 The same assertion holds for the Poisson smoothing at radius $1-1/T$, and more generally for a law coupled to the final atomic law with displacement $\Delta$ satisfying

<a id="equation-positive-cluster-laws-with-unbounded-depth-and-statement-3"></a>

$$
\Pr\{\Delta>d\}\le C_0/(T d)\quad(d>0),\qquad
    \|\mu(\cdot+x)-\mu\|_{\rm TV}\le C_0 T d(x,1),
\tag{14.4.27}
$$

 using rotation in the second expression and a constant also depending on $C_0$. We use addition of angles there. The Poisson bounds follow from $P_{1-1/T}\le CT/(1+T d)^2$ and monotonicity on either half-circle giving variation of its density $O(T)$. The Fejér bounds were verified in [Lemma 14.4.3(iv)](#part-exact-pair-division-through-arbitrarily-many-final-kernel-tails-and-the-remaining-degrees) and the calculation in [(13.2.25)](conditional-clusters-and-ambient-bounds.md#equation-terminal-estimates-and-curved-laws-with-a-a-family-of-examples-for-2).

For the displayed Fejér law, [(14.4.7)](#equation-selecting-angular-corrections-at-individual-total-degrees-an-angular-law-on-the-semigroup) gives exact division on $\gamma_M(t)=(t^M,t^{M+1})$ in $A_{\langle M,M+1\rangle}^2$ with the corresponding second-norm bound for every $M\ge T$. The ratio density of this law fits the tests [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) for $M\ge T^4$. In particular the budget in [(14.4.26)](#equation-positive-cluster-laws-with-unbounded-depth-and-statement-2) and its curve consequence are independent of the tolerance.

<a id="part-positive-cluster-laws-with-unbounded-depth-which-scales-are-affordable"></a>

#### (ii) Which scales are affordable

Use $q_N$ of [Proposition 14.4.6](#proposition-analytic-angular-fields-and-faster-approximation-on-gaps) for dyadic $N$, first for smooth data as there. For $N<T$ let

$$
u=\log_2 N,\qquad d=\log_2(T/N),\qquad
       l_i=\log_2 R_i,\qquad h_i=\log_2 T_i .
$$

 We write $d$ here for the logarithmic variable, reserving distance notation with two arguments for arc distance. At each level $i$ place marks at the numbers

$$
l_i+j\le h_i-3,\qquad j=0,1,2,\ldots .
$$

 The marks are spaced by at least one even across adjacent levels. For $R_0\le N<R_s$ take $E_N$ to be the union of closed arcs of radius $1/(16N)$ about the final directions. Every mark $v\le u$ yields a good scale $r=2^{-v}$ for $E_N$ in [Proposition 14.4.4](#proposition-angular-polynomial-approximation-from-counted-gaps). Indeed $r\le1/R_i,\ r\ge8/T_i,\ r\ge1/N$, so $E_N$ is inside radius $r/8$ of the level centers. At points within $3r/16$ of a center use a gap centered at that center shifted by $r/3$. Else use the point itself. Both choices give a missing radius of at least $r/16$.

The escape from $E_N$ is at most $16C_0 2^{-d}$. Fix $\tau=(\log 2)/(8\pi)$, where $\log$ is natural without a subscript. Count only marks

<a id="equation-positive-cluster-laws-with-unbounded-depth-and-which-scales-are-affordable"></a>

$$
u-\log_2(\tau d)\le v\le u .
\tag{14.4.28}
$$

 Then $N r_1\le \tau d$ for the largest counted scale and the escape factor in [(14.4.24)](#equation-analytic-angular-fields-and-faster-approximation-on-fast-decay-from-effective-gaps) is bounded independently of the parameters. With $k$ such marks, the squared distance to $\mathcal P_N$ in the actual law is at most

<a id="equation-positive-cluster-laws-with-unbounded-depth-and-which-scales-are-affordable-2"></a>

$$
C\exp(-c b^k),\qquad b>1,
\tag{14.4.29}
$$

 by [Proposition 14.4.6](#proposition-analytic-angular-fields-and-faster-approximation-on-gaps), also valid for zero marks by the supremum estimate. The constants may depend on the parameters of [(14.4.26)](#equation-positive-cluster-laws-with-unbounded-depth-and-statement-2)–[(14.4.27)](#equation-positive-cluster-laws-with-unbounded-depth-and-statement-3). All groups with bounded $d$ cost a bounded sum, so take $d$ large enough that [(14.4.28)](#equation-positive-cluster-laws-with-unbounded-depth-and-which-scales-are-affordable) has positive length.

<a id="part-positive-cluster-laws-with-unbounded-depth-counting-within-a-block"></a>

#### (iii) Counting within a block

Split the levels into at most $J+1$ consecutive blocks, starting a new one at $i+1$ whenever the transition indexed $i$ is exceptional in [(14.4.25)](#equation-positive-cluster-laws-with-unbounded-depth-and-statement). In a block starting at $j$, consider $u$ from $l_j$ through $h_i$ of its last level $i$, stopping before $l_s$. The excluded intervals $[h_i,l_{i+1})$ at the exceptional transitions are handled separately below.

If the left end of [(14.4.28)](#equation-positive-cluster-laws-with-unbounded-depth-and-which-scales-are-affordable) lies in this block, then

<a id="equation-positive-cluster-laws-with-unbounded-depth-and-counting-within-a-block"></a>

$$
k\ \ge\ c_A(\log_2(2+d))^{1-\alpha}-C_A
\tag{14.4.30}
$$

 for all sufficiently large $d$, with constants also allowed to depend on $\alpha$. To verify the count, each gap between consecutive marks within a level has length one. From the last mark of level $a$ to $l_{a+1}$ the length is at most $4+\log_2 b_{a+1}$. If such a gap meets the counting interval then $\log_2(T/R_{a+1})\le d+\log_2(\tau d)$ since its right endpoint is at least the left end of [(14.4.28)](#equation-positive-cluster-laws-with-unbounded-depth-and-which-scales-are-affordable). Therefore the length is at most $C_A(\log_2(2+d))^\alpha$ by [(14.4.25)](#equation-positive-cluster-laws-with-unbounded-depth-and-statement). The gap from a last mark to the endpoint $h_i$ is at most four. The counting interval is thus covered by at most $k+1$ such lengths, proving [(14.4.30)](#equation-positive-cluster-laws-with-unbounded-depth-and-counting-within-a-block). The estimate [(14.4.29)](#equation-positive-cluster-laws-with-unbounded-depth-and-which-scales-are-affordable-2) on all these groups is summable. Indeed

$$
\exp(c'(\log(2+d))^{1-\alpha})/\log(2+d)\longrightarrow\infty,
$$

 so for large $d$ each squared cost is at most $C(1+d)^{-2}$. The $d$'s lie on a unit-spaced grid, with one per dyadic group.

If [(14.4.28)](#equation-positive-cluster-laws-with-unbounded-depth-and-which-scales-are-affordable) extends to the left of the block, every mark of this block through $u$ is available. As in [Proposition 14.4.5(iii)](#part-division-for-counted-gaps-and-a-counting-the-good-scales), on $R_i\le N<T_i$ there are at least $i-j+1+\max(0,\lfloor\log_2(N/R_i)\rfloor-3)$ such marks. The sum on these ranges is bounded per block by [(14.4.29)](#equation-positive-cluster-laws-with-unbounded-depth-and-which-scales-are-affordable-2). On $T_i\le N<R_{i+1}$ inside a block, remove the central interval

$$
a_{i-j}T_i\le N<R_{i+1}/a_{i+1-j},\qquad
                           a_v=(1+v/100)^4 .
$$

 There are at most $C(1+\log(a_{i-j}a_{i+1-j}))$ other groups there and at least $i-j+1$ available marks on the groups in this case. Their squared costs sum to $O(1)$ per block.

<a id="part-positive-cluster-laws-with-unbounded-depth-dense-intervals-and-endpoints"></a>

#### (iv) Dense intervals and endpoints

For central intervals in [Proposition 14.4.7(iii)](#part-positive-cluster-laws-with-unbounded-depth-counting-within-a-block), [(14.4.11)](#equation-exact-pair-division-through-arbitrarily-many-separated-groups-where-no-correction-is-needed-2) applied to the atomic law followed by the same geometric summations in [Proposition 14.4.7(ii)](#part-positive-cluster-laws-with-unbounded-depth-which-scales-are-affordable) there costs $O(1)$ per block. The summability used is $\sum_v a_v^{-1/2}<\infty$, beginning again at each block. For each exceptional transition use zero corrections on its entire range $T_i\le N<R_{i+1}$. In [(14.4.11)](#equation-exact-pair-division-through-arbitrarily-many-separated-groups-where-no-correction-is-needed-2) sum over $T_i\le L<R_{i+1}$ with both allowances set to one. The two geometric errors sum to $O(1)$ and so do the two outside tails of [(14.4.5)](#equation-selecting-angular-corrections-at-individual-total-degrees-two-estimates-for-one-transition). This costs $O(1)$ per exception. The initial $N<R_0$ bound is the one of [Lemma 14.4.3(ii)](#part-exact-pair-division-through-arbitrarily-many-groups-where-no-correction-is-needed). All these zero-correction estimates pass from the atomic law to the actual law with total additional squared cost $O(1)$, since [(14.4.27)](#equation-positive-cluster-laws-with-unbounded-depth-and-statement-3) gives ${\bf E}\min(1,N^2\Delta^2)\le C N/T$ for $N<T$ by integrating the tail, and [(14.4.5)](#equation-selecting-angular-corrections-at-individual-total-degrees-two-estimates-for-one-transition) applies. For groups where two estimates apply choose either prescribed correction with its own bound.

For $N\ge R_s$ use [Proposition 14.4.5(iv)](#part-division-for-counted-gaps-and-a-the-last-directions). The bounded interpolation at the last centers up to degree scale $T$ uses only the same truncated second moment just verified. Above $T$, [(14.4.27)](#equation-positive-cluster-laws-with-unbounded-depth-and-statement-3) gives the convolution comparison of [Lemma 14.4.3(iv)](#part-exact-pair-division-through-arbitrarily-many-final-kernel-tails-and-the-remaining-degrees) directly. These contributions are bounded.

This proves the square sum [(14.4.6)](#equation-selecting-angular-corrections-at-individual-total-degrees-corrections) and hence [(14.4.26)](#equation-positive-cluster-laws-with-unbounded-depth-and-statement-2) by [Proposition 14.4.6](#proposition-analytic-angular-fields-and-faster-approximation-on-gaps) and [Theorem 14.4.2](#theorem-selecting-angular-corrections-at-individual-total-degrees), including weak passage for general algebra rows. There is no loss depending on the total number of levels, on $T_s/R_s$, or on the row's degree. The result still permits neither arbitrary angular laws nor all positive test densities. In particular a sequence of increasingly many transitions with $b_{i+1}$ so large that [(14.4.28)](#equation-positive-cluster-laws-with-unbounded-depth-and-which-scales-are-affordable) repeatedly sees very few marks is not controlled by this argument.

<a id="section-the-two-edges-of-the-angular-quotient"></a>

## 14.5. The two edges of the angular quotient

An interval of total degrees can be compared with enlarged angular intervals using the lower degree as enlargement parameter. The comparison depends on the choice of norm. A single mask in [Theorem 14.5.2](#theorem-joint-delays-on-the-entire-angular-quotient-tail) acts on the full tail of the pair quotient. Its concentration consequence at $s=1$ concerns hypothetical large costs.

<a id="proposition-the-two-edge-comparison-and-relative-degree-costs"></a>

### Proposition 14.5.1. The two-edge comparison and relative degree costs

We control an arbitrary interval of total degrees for the pair quotient of [Proposition 14.1.1](#proposition-large-angular-degrees-in-the-quotient-on-rotating-lines) by the cost of enlarging the angular interval by the **lower** degree. In the largest-ray second norm the comparison has a fixed constant independent of both endpoints. This applies to every angular law. There is a corresponding estimate for one law after adding a smoothing at the lower degree.

<a id="part-the-two-edge-comparison-and-relative-edge-multipliers"></a>

#### (i) Edge multipliers

Use the notation of [Theorem 14.4.2](#theorem-selecting-angular-corrections-at-individual-total-degrees), including $F$, the individual algebra inverse $J$ normalized at zero, and the ray inverse $Y_0$ with $\sup|Y_0|\le C_\delta$. Choose the latter continuously in the angular parameter by local disk division, nearby corrections and a partition. Put

$$
N_F=(-F_2,F_1)^{\mathsf T},\qquad a=\det(Y_0,J),
            \qquad J-Y_0=N_F a .
$$

 For finite integer intervals $I\subset[D,\infty)$, $D\ge1$ integral, use

$$
\|v\|_{\infty,2;I}=\sup_t\left(\sum_{n\in I}|v_n(t)|^2\right)^{1/2},
  \qquad \mathcal L_{n,D}=t^{-D}\mathcal P_{n+2D}.
$$

 The coefficients $a_n$ use the ray variable. Passage to infinite intervals by increasing finite ones is addressed below.

Take an even smooth symbol $\chi$ equal to one on $[-1,1]$ and supported in $[-2,2]$. At angular frequency $j$ the multiplier $\Pi_{n,D}$ has symbol

$$
1-(1-\chi(j/D))(1-\chi((j-n)/D)).
$$

 It equals one on both edge intervals $[-D,D]$, $[n-D,n+D]$, even if they overlap. Its kernel has modulus at most $C k_D$, where $k_D(t)=D(1+D d(t,1))^{-6}$. Indeed each of the two cutoffs separately has this bound by summation by parts, with the second a modulation. Their product uses $k_D*k_D\le C k_D$, by splitting according to which distance is at least half the separation. In particular $\Pi_D=(\Pi_{n,D})_{n\in I}$ is bounded in $\|\cdot\|_{\infty,2;I}$ by a common constant, by Minkowski. Also

<a id="equation-the-two-edge-comparison-and-relative-degree-edge-multipliers"></a>

$$
(I-\Pi_{n,D})\mathcal L_{n,D}\subset\mathcal P_n .
\tag{14.5.1}
$$

 The symbol need not be zero on the entire middle interval. Testing a functional already annihilating that interval leaves those zero moments unchanged.

Here and in operator formulas $I$ as an operator denotes the identity. Normalize $k_D$ to a probability kernel $K_D$, whose normalization constants are bounded above and below. For any angular probability $\beta$ let $\nu=K_D*\beta,\ \mu=\beta+\nu$. By [(14.5.1)](#equation-the-two-edge-comparison-and-relative-degree-edge-multipliers) for any $v\in\mathcal L_{n,D}$,

<a id="equation-the-two-edge-comparison-and-relative-degree-edge-multipliers-2"></a>

$$
\operatorname{dist}_{2,\mu}(v,\mathcal P_n)
                \le C\operatorname{dist}_{2,\nu}(v,\mathcal P_n).
\tag{14.5.2}
$$

 Indeed one may subtract any $p\in\mathcal P_n$ before applying [(14.5.1)](#equation-the-two-edge-comparison-and-relative-degree-edge-multipliers) and estimate $\|\Pi_{n,D}(v-p)\|_{2,\mu}$ by Cauchy–Schwarz and $k_D*\mu\le C\nu$ as densities. The operator uses the whole circle with its Haar Fourier convention. This argument requires no pointwise comparison of $\beta$ with its smoothing.

<a id="part-the-two-edge-comparison-and-relative-a-uniform-bound-for-the-smoothed-tail-of-the-actual"></a>

#### (ii) A uniform bound for the smoothed tail of the actual quotient

For all $D\ge1$, the function $a$ above satisfies

<a id="equation-the-two-edge-comparison-and-relative-degree-a-uniform-bound-for-the-smoothed"></a>

$$
\sum_{n\ge D}\operatorname{dist}_{2,\nu}(a_n,\mathcal P_n)^2
                       \le C_\delta .
\tag{14.5.3}
$$

 First use smooth data. From [(14.3.5)](#equation-a-common-angular-operator-for-pairs-and-uniform-estimates-for-the-fields-2)–[(14.3.8)](#equation-a-common-angular-operator-for-pairs-and-one-polynomial-per-total-degree-2), $a_n=p_n+q_n+e_n$, where $p_n\in\mathcal P_n$, $q_n$ is the component of the dyadic transition $q_L$ in [Theorem 14.4.2](#theorem-selecting-angular-corrections-at-individual-total-degrees) and $\sup_t\sum|e_n(t)|^2\le C_\delta$. Use [(14.4.5)](#equation-selecting-angular-corrections-at-individual-total-degrees-two-estimates-for-one-transition) on all groups $L>D/2$. The density of $\nu$ has translation difference at most $C D d$ in first norm by variation of $K_D$. As in [Lemma 14.4.3(iv)](#part-exact-pair-division-through-arbitrarily-many-final-kernel-tails-and-the-remaining-degrees) the energy at $l\ge D$ is bounded by $C(\int E_l d\nu+D/l)$ for dyadic $l$, and the terms with $l<D,\ L>D/2$ have bounded total by the ratio $l/L$. This proves [(14.5.3)](#equation-the-two-edge-comparison-and-relative-degree-a-uniform-bound-for-the-smoothed). In fact $\sum_{n\ge D}\int |a_n-p_n|^2\,d\nu\le C_\delta$ for these same polynomial choices independently of $\beta$.

For continuous algebra data approximate $F,J$ by simultaneous radial dilations. Given the original continuous $Y_0$ on the closed rays, correct it by its pairing with the dilated row, which tends uniformly to one. The resulting $a$'s tend uniformly to $a$. On any fixed finite interval the polynomial choices are bounded in the Haar norm by taking $\beta=m$, hence have a subsequence converging in their finite-dimensional spaces. The estimates pass for all $\beta$ on this interval. An arbitrary bounded ray inverse can also be used in [(14.5.3)](#equation-the-two-edge-comparison-and-relative-degree-a-uniform-bound-for-the-smoothed), since changing $Y_0$ changes $a$ by the determinant of two bounded inverses, up to sign.

<a id="part-the-two-edge-comparison-and-relative-relative-comparison"></a>

#### (iii) Relative comparison

Let $C_I(D)$ be the distance in $\|\cdot\|_{\infty,2;I}$ of $(a_n)_{n\in I}$ to $\prod_{n\in I}\mathcal L_{n,D}$. For $D=0$ use $\mathcal P_n$. Then for $I\subset[D,\infty)$, $D\ge1$,

<a id="equation-the-two-edge-comparison-and-relative-degree-relative-comparison"></a>

$$
C_I(0)\le C_\delta+C C_I(D).
\tag{14.5.4}
$$

 Indeed take $l_n\in\mathcal L_{n,D}$ and the simultaneous $p_n$ from [Proposition 14.5.1(ii)](#part-the-two-edge-comparison-and-relative-a-uniform-bound-for-the-smoothed-tail-of-the-actual). Use the physical choice $p+(I-\Pi_D)(l-p)$. Its error is

$$
(I-\Pi_D)(a-l)+\Pi_D(a-p).
$$

 The first term costs at most $C\|a-l\|_{\infty,2;I}$, and the second at most $C_\delta$ by [(14.5.3)](#equation-the-two-edge-comparison-and-relative-degree-a-uniform-bound-for-the-smoothed) in its simultaneous form with $\beta$ ranging over point masses, using the kernel estimate and Cauchy–Schwarz. This proves [(14.5.4)](#equation-the-two-edge-comparison-and-relative-degree-relative-comparison) even for nonconsecutive $I$. For infinite intervals use compactness on each coordinate of the resulting choices with bounded error and a diagonal limit. Finite partial sums pass to the limit and then increase. For a fixed law a direct variant is

<a id="equation-the-two-edge-comparison-and-relative-degree-relative-comparison-2"></a>

$$
\left(\sum_{n\in I}\operatorname{dist}_{2,\beta}(a_n,\mathcal P_n)^2\right)^{1/2}
 \le C_\delta+C
 \left(\sum_{n\in I}\operatorname{dist}_{2,\mu}(a_n,\mathcal L_{n,D})^2\right)^{1/2}.
\tag{14.5.5}
$$

 Use [(14.5.2)](#equation-the-two-edge-comparison-and-relative-degree-edge-multipliers-2) on a best $l_n$ for $\mu$, the triangle inequality and [(14.5.3)](#equation-the-two-edge-comparison-and-relative-degree-a-uniform-bound-for-the-smoothed). In [(14.5.5)](#equation-the-two-edge-comparison-and-relative-degree-relative-comparison-2) it is important that the law on the right includes the smoothing.

<a id="part-the-two-edge-comparison-and-relative-application-to-an-interval-of-relative-size"></a>

#### (iv) Application to an interval of relative size $B$

For all $B\ge1$, with $\gamma$ an available power-transfer exponent of [Proposition 14.1.2(i)](#part-angular-distance-from-the-analytic-interval-statement),

<a id="equation-the-two-edge-comparison-and-relative-degree-application-to-an-interval-of-relative"></a>

$$
\boxed{\quad C_{[D,\lfloor BD\rfloor]}(0)
                \le C_{\delta,\gamma}(1+\log(1+B))^\gamma .\quad}
\tag{14.5.6}
$$

 In particular one has some $\gamma<1$ unconditionally and every $\gamma>0$ conditional on $s=1$. The unconditional $O_\delta(\sqrt{1+\log B})$ estimate also follows directly from [(14.4.5)](#equation-selecting-angular-corrections-at-individual-total-degrees-two-estimates-for-one-transition) by counting groups.

For [(14.5.6)](#equation-the-two-edge-comparison-and-relative-degree-application-to-an-interval-of-relative) take the power transfer used in [Proposition 14.1.2(iii)](#part-angular-distance-from-the-analytic-interval-estimate-on-a-rectangle) on $N_F^{\mathsf T}$ with starting power $D$ and terminal power $D+\lfloor BD\rfloor+1$. In Laurent form this provides a row $U$ with

$$
U N_F=1-z^{\lfloor BD\rfloor+1}b_0,\qquad
  z^D U\in A^{1\times2},\qquad
  \|U\|_\infty\le C_{\delta,\gamma}(1+\log(1+B))^\gamma ,
$$

 where $b_0$ belongs to the algebra. Thus at each total degree $n$ in the interval, $a_n=(UJ)_n-(U Y_0)_n$. The delayed part has no such degree, since $a$ has no negative ray frequencies. The first term belongs to $\mathcal L_{n,D}$ because dividing by $z^D$ leaves angular exponent between 0 and $n+D$. The sequence of second terms costs at most $C_\delta\|U\|_\infty$ in the largest-ray norm by Parseval, regardless of the negative starting degree. Apply [(14.5.4)](#equation-the-two-edge-comparison-and-relative-degree-relative-comparison). Alternatively [(14.5.5)](#equation-the-two-edge-comparison-and-relative-degree-relative-comparison-2) and [(14.1.5)](#equation-angular-distance-from-the-analytic-interval-and-statement) with [(14.1.4)](#equation-large-angular-degrees-in-the-quotient-on-where-a-pair-of-large-inverse) on the measure $\mu/2$ yield the corresponding fixed-law estimate directly, since distance above $D$ in this interval lies in $n\le B d$.

<a id="part-the-two-edge-comparison-and-relative-limitation"></a>

#### (v) Limitation

The assertion concerns a scalar quotient on the displayed degrees. It does not by itself bound the same degrees of $J-N_F p$ from the error there, because multiplication can bring in earlier degrees. A simultaneous bound on the quotient over all degrees would give a ray second-norm inverse by the identity in [Proposition 14.5.1(i)](#part-the-two-edge-comparison-and-relative-edge-multipliers). The current proof does not sum [(14.5.6)](#equation-the-two-edge-comparison-and-relative-degree-application-to-an-interval-of-relative) over an arbitrary number of relative intervals. In [(14.5.5)](#equation-the-two-edge-comparison-and-relative-degree-relative-comparison-2) the smoothing can change with the interval and its mass should not be counted only once. One can ask whether a smooth edge subtraction can be made using the low terms of the actual row in place of separate widths.

<a id="theorem-joint-delays-on-the-entire-angular-quotient-tail"></a>

### Theorem 14.5.2. Joint delays on the entire angular quotient tail (conditional)

We give a result for pairs. A single mask at an arbitrary cutoff acts on the original quotient restricted to **all** subsequent degrees, up to an error independent of the cutoff. In particular a sequence of large pair test costs at $s=1$ would require its normalized quotient vectors to concentrate in the ray variable in a precise way.

<a id="part-joint-delays-on-the-entire-angular-setting-and-mask"></a>

#### (i) Setting and mask

Use [Proposition 14.5.1](#proposition-the-two-edge-comparison-and-relative-degree-costs) with the same $F,J,Y_0,N_F,a$. For any angular probability $\beta$ write $X=X_\beta,\ Y=H^2_\zeta(L^2(\beta))\ominus X,\ y=P_Y a$. Let $P_{\ge D}$ select ray degrees at least $D$, $y^D=P_{\ge D}y$, and likewise for other series. These projections commute with $P_Y$. Use the distance indices $d\ge1$ and the increments of [Proposition 14.1.2(i)](#part-angular-distance-from-the-analytic-interval-statement). The norm in this argument without another indication is the joint second norm on Haar rays and $\beta$.

Assume $s=S_z(2,\delta)\ge1$ since $s<1$ gives uniform inversion. For integers $1\le D\le L$, put

$$
K=(1+\log(1+L/D))^\gamma,\quad
               \gamma>1-\frac{2}{\pi}\arcsin(1/s).
$$

 Fix $S>s$. The constructions depend on the row and these parameters, independently of $\beta$. By [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) as in [(14.3.23)](#equation-ordered-transport-for-the-angular-quotient-the-estimate-and-a-coupling-2), there are a scalar $p$ and a Laurent row $V$ with

<a id="equation-joint-delays-on-the-entire-angular-quotient-setting-and-mask"></a>

$$
V N_F=1-p,\quad p\in(zw)^L A,\quad (zw)^D V\in A^{1\times2},
                \quad \|p\|_\infty\le S^2,\quad\|V\|_\infty\le C K.
\tag{14.5.7}
$$

 Indeed, obtain $V_zN_F=1-u,\ V_wN_F=1-v$ using powers $D,D+L$ in the respective variables and dividing through by the starting monomial. The errors $u,v$ have delays $z^L,w^L$ and norms at most $S$. Take $V=V_z+uV_w,\ p=uv$. Constants can depend on $\delta,S,\gamma$.

We claim that

<a id="equation-joint-delays-on-the-entire-angular-quotient-setting-and-mask-2"></a>

$$
\boxed{\qquad
       \|y^D-P_Y(p y^D)\|\le C K,\qquad
             \|P_Y(p y_{<D})\|\le C K .\qquad}
\tag{14.5.8}
$$

 The bound holds simultaneously over all angular laws. The low-input bound and the high-output bound are different assertions.

<a id="part-joint-delays-on-the-entire-angular-verification-of-the-earlier-input-and-the-edge-removal"></a>

#### (ii) Verification of the earlier input and the edge removal

Write $a_{<D}=\sum_{n<D}\zeta^n a_n(t)$. Since $p a$ starts at degree $2L$, the equation

$$
(1-p)a=VJ-VY_0
$$

 shows that $a_{<D}=l+e$ where $l_n=(VJ)_n\in\mathcal L_{n,D}$ for $0\le n<D$ and $\sup_t\|e(\cdot,t)\|_{H^2_\zeta}\le C K$ by Parseval. There are no negative ray coefficients in these truncated $l,e$. Since $p$ is divisible by $(zw)^L$, $p l\in X$ for every law. Indeed multiplying $\zeta^n t^j$, $-D\le j\le n+D$, by $(zw)^L$ gives angular exponent $j+L$ in $[0,n+2L]$. Thus $p a_{<D}$ is physical up to the stated error. The same holds for $p y_{<D}$ by invariance of $X$. A delay on only one axis would not give this argument at both endpoints.

On degrees $n\ge D$, set $c=P_{\ge D}((1-p)a)$. It has distance at most $C K$ from the product of $\mathcal L_{n,D}$ in the largest-ray second norm, using $VJ$ on the indicated degrees. We need the physical interval. On every smoothed law $\nu=K_D*\beta$ of [Proposition 14.5.1](#proposition-the-two-edge-comparison-and-relative-degree-costs) the distance of $c$ to $\prod\mathcal P_n$ there is at most $C K$. Indeed $c=(1-p)a_{\ge D}-p a_{<D}$, and one uses [(14.5.3)](#equation-the-two-edge-comparison-and-relative-degree-a-uniform-bound-for-the-smoothed) for the first term, invariance and the preceding paragraph for the second. In particular the comparison in [(14.5.5)](#equation-the-two-edge-comparison-and-relative-degree-relative-comparison-2) works with $c$ in place of $a$ and additive term $C K$, since its proof used just the smoothed distance. The enlarged distance for $\mu=\beta+\nu$ is bounded by $\sqrt2$ times the largest-ray bound. Hence $\|P_Y c\|\le C K$. Adding $P_Y(p a_{<D})$ gives the first part of [(14.5.8)](#equation-joint-delays-on-the-entire-angular-quotient-setting-and-mask-2). No bound on the initial inverse has entered these estimates.

<a id="part-joint-delays-on-the-entire-angular-consequences-on-one-common-law"></a>

#### (iii) Consequences on one common law

Multiplication by $p$ sends all $d\le L$ to the physical subspace. Therefore

<a id="equation-joint-delays-on-the-entire-angular-quotient-consequences-on-one-common-law"></a>

$$
\|y^D\|\le C K+
           S^2\left(\sum_{n\ge D,\ d>L}\|E_{n,d}y_n\|_\beta^2\right)^{1/2}.
\tag{14.5.9}
$$

 In contrast with using just a rectangle in [(14.1.5)](#equation-angular-distance-from-the-analytic-interval-and-statement), the upper degree here is unbounded and the first term has no dependence on the ratio of the largest actual degree to $D$. Squaring a separate ambient estimate gives

<a id="equation-joint-delays-on-the-entire-angular-quotient-consequences-on-one-common-law-2"></a>

$$
\|(1-p)y^D\|^2
          \le (S^4-1)\|y^D\|^2+2 C K\|y^D\| .
\tag{14.5.10}
$$

 Indeed $\Re\langle p y^D,y^D\rangle\ge \|y^D\|^2-C K\|y^D\|$ by [(14.5.8)](#equation-joint-delays-on-the-entire-angular-quotient-setting-and-mask-2). This calculation has no projection on the left of [(14.5.10)](#equation-joint-delays-on-the-entire-angular-quotient-consequences-on-one-common-law-2).

For clarity suppose $s=1$ and a sequence has $M=\|y\|\to\infty$, with changing rows and angular probabilities allowed. This is a conditional test, not a construction of such a sequence. From [(14.1.4)](#equation-large-angular-degrees-in-the-quotient-on-where-a-pair-of-large-inverse) this condition is equivalent to divergent exact target-one costs for those pairs and laws. For every fixed $P>0$,

<a id="equation-joint-delays-on-the-entire-angular-quotient-consequences-on-one-common-law-3"></a>

$$
\sup_{D\ge1}\
          M^{-2}\sum_{\substack{n\ge D\\d\le D\exp(M^P)}}
                    \|E_{n,d}y_n\|_\beta^2\longrightarrow0 .
\tag{14.5.11}
$$

 Take $L=\lfloor D\exp(M^P)\rfloor$, fix $0<\gamma<1/P$, and apply [(14.5.9)](#equation-joint-delays-on-the-entire-angular-quotient-consequences-on-one-common-law) first for fixed $S>1$. Then $K=o(M)$ uniformly in $D$. Rearranging squares gives an upper limit at most $1-S^{-4}$, then let $S\downarrow1$. At the same time [(14.1.5)](#equation-angular-distance-from-the-analytic-interval-and-statement) implies that for this $P$ the total normalized mass with $n\le d\exp(M^P)$ tends to zero.

There is also concentration in $\zeta$. For every $\epsilon>0$, for every sufficiently large $M$, and for every $D$, there are measurable sets $B_t$ on the ray circles, jointly measurable, such that

<a id="equation-joint-delays-on-the-entire-angular-quotient-consequences-on-one-common-law-4"></a>

$$
\sup_t m(B_t)\le\epsilon,\qquad
        \int_{\zeta\notin B_t}|y^D|^2\,dm(\zeta)d\beta(t)
                                              \le\epsilon M^2 .
\tag{14.5.12}
$$

 To check this, it suffices to use $L=D$. Fix $0<r<1/2$ and take $B_t=\{\zeta:|1-p(\zeta,\zeta t)|<r\}$. On each ray the analytic function $p/S^2$ maps into the closed unit disk and is zero at zero. If $S^2-1\le r$ then $B_t$ lies where $|1-p/S^2|<2r$. Apply the mean value property to the real part of

$$
\frac{1+(1-r)p/S^2}{1-(1-r)p/S^2} .
$$

 Its mean is one, it is nonnegative, and it is at least $1/(9r)$ on $B_t$ by the explicit Poisson formula. Thus $m(B_t)\le9r$. On the complement [(14.5.10)](#equation-joint-delays-on-the-entire-angular-quotient-consequences-on-one-common-law-2) bounds the integral by $r^{-2}((S^4-1)M^2+2 C K M)$. First choose $r$ small, then $S>1$ sufficiently close to one, then $M$ large with the fixed constants. This proves [(14.5.12)](#equation-joint-delays-on-the-entire-angular-quotient-consequences-on-one-common-law-4). In particular $\sup_D\|y^D\|_{L^p(m\times\beta)}/M\to0$ for each $0<p<2$ by Hölder on the two regions.

<a id="part-joint-delays-on-the-entire-angular-summability-on-a-common-tail"></a>

#### (iv) Summability on a common tail

[(14.5.11)](#equation-joint-delays-on-the-entire-angular-quotient-consequences-on-one-common-law-3) does not by itself contradict [(14.1.5)](#equation-angular-distance-from-the-analytic-interval-and-statement). A probability can occupy many widely separated rectangles, each with $d$ much smaller than $n$, and have very little mass crossing any one cut of the form [(14.5.11)](#equation-joint-delays-on-the-entire-angular-quotient-consequences-on-one-common-law-3). Nor does [(14.5.12)](#equation-joint-delays-on-the-entire-angular-quotient-consequences-on-one-common-law-4) exclude concentration on very small ray arcs. An additional estimate controlling the ray tails of the actual quotient, or many simultaneous cuts with a summable total error, is needed. None of these necessary conditions proves an unbounded sequence or settles $s=1$.

---

[Previous · Conditional clusters and ambient bounds](conditional-clusters-and-ambient-bounds.md) | [Next · Fourier support and analytic square functions](fourier-support-and-analytic-square-functions.md)
