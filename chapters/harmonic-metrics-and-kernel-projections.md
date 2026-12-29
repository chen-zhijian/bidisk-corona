# Chapter 40. Harmonic metrics and kernel projections

[The bidisk corona problem](../README.md) · Volume VIII. Extremal structure and obstructions to uniformity

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/failure-structure.html#chapter-harmonic-metrics-and-kernel-projections) · [PDF](../books/failure-structure.pdf#page=170) · [LaTeX](../books/failure-structure.tex) · [Bibliography](../references.md)

Kernel projections can be measured in harmonic metrics or on probabilities norming the inverse cost. Perturbations of the row produce further inequalities. Some perturbations select a new row with gap $\delta-o(1)$, a distinction that matters when invoking an estimate at exactly $\delta$.

- [§40.1 Kernel transport and slow vectors](#section-kernel-transport-and-slow-vectors)
- [§40.2 Minimum columns, pair phases and symmetric powers](#section-minimum-columns-pair-phases-and-symmetric-powers)
- [§40.3 Detection of the first projection](#section-detection-of-the-first-projection)
- [§40.4 Alternating projections and trace corrections](#section-alternating-projections-and-trace-corrections)
- [§40.5 Perturbations at the bottom of the row](#section-perturbations-at-the-bottom-of-the-row)

<a id="section-kernel-transport-and-slow-vectors"></a>

## 40.1. Kernel transport and slow vectors

The harmonic identities begin with arbitrary densities. Extremal vectors require more structure, and a slowly varying vector on commuting symbols need not come from a gapped row. Under hypothetical failure, the selection in [Proposition 40.1.7](#proposition-stability-under-analytic-row-perturbations) uses small analytic perturbations without a slice hypothesis.

<a id="proposition-harmonic-metrics-for-dual-tests"></a>

### Proposition 40.1.1. Harmonic metrics for dual tests

We establish identities for arbitrary densities, with the row gap on the bidisk. Use $dA=dx\,dy/\pi$, $\ell(z)=\log(1/|z|^2)$ and normalized circle measure. The bounds below do not involve the size or reciprocal of the density.

<a id="part-harmonic-metrics-for-dual-tests-energy"></a>

#### (i) Energy

Take $d\sigma=\rho\,dm_2$ with continuous positive density, let $H=H^2_w$, and put

$$
G(z)=T_{P_z\rho},\qquad
       (P_z\rho)(w)=\int_{\mathbb T}P_z(\zeta)\rho(\zeta,w)\,dm(\zeta).
$$

 The Toeplitz operators act on $H$ and diagonally on its finite sums. Write $\|Y\|_G^2=Y^* GY$. This is an equivalent Hilbert norm for the individual problem. $G$ is harmonic and norm continuous up to the boundary. For a column $a$ in anti-analytic Hardy space with values in $H$, let $Y=G^{-1}a$ and set $L=\partial+G^{-1}G_z$, so $LY=0$. We call this a dual section. Then

<a id="equation-harmonic-metrics-for-dual-tests-energy"></a>

$$
\begin{aligned}
    \partial\bar\partial\|Y\|_G^2
       &=\|\partial Y\|_G^2+\|\bar\partial Y\|_G^2,\\
    \|Y\|_\sigma^2
       &=\|Y(0)\|_{G(0)}^2+\int_{\mathbb D}
           (\|\partial Y\|_G^2+\|\bar\partial Y\|_G^2)\ell\,dA .
 \end{aligned}
\tag{40.1.1}
$$

 Here the left side in the second line uses the boundary values in both variables. In fact $\partial(a^*Y)=(\bar\partial Y)^* GY$, and on differentiating once more the mixed term follows from $G\partial Y=-G_zY$ and $G_{z\bar z}=0$. Apply Green's identity at radius $R<1$, then use monotone convergence for the energy with weight $[\log(R^2/|z|^2)]_+$ (positive part of the logarithm), and radial $L^2$ convergence on the left. The polarized formula is also valid.

For a matrix $D$ over the bidisk algebra, write $M_D(z)$ for its multiplication operator in the second variable and $M_D^\#=G^{-1}M_D^* G$. We use the appropriate diagonal multiplicities for $G$. Both operator norms in these metrics are bounded by $\|D\|_\infty$. In particular $M_D^\#Y$ is a dual section because $M_D^*a$ is anti-analytic and has $L^2$ boundary values. Thus

<a id="equation-harmonic-metrics-for-dual-tests-energy-2"></a>

$$
\begin{aligned}
   \int\ell\,\|(\bar\partial M_D^\#)Y\|_G^2\,dA
       &\le 4\|D\|_\infty^2\|Y\|_\sigma^2,\\
   \bar\partial M_D^\#
       &=(\partial M_D+[G^{-1}G_z,M_D])^\# .
 \end{aligned}
\tag{40.1.2}
$$

 Use the product rule on $M_D^\#Y$ and [(40.1.1)](#equation-harmonic-metrics-for-dual-tests-energy) twice. The commutator for a rectangular operator means the left connection term minus the right one. All constants hold for any matrix size, for example for the row of all ordered words of any given length in a contractive row.

For $\sigma\in\mathcal P_z$, $e(w)=1$ is a dual section, since the coordinates of $G e$ are the conjugates of the analytic conditional moments. The commutator in [(40.1.2)](#equation-harmonic-metrics-for-dual-tests-energy-2) matters. For $\rho(\zeta,w)=P_{s\zeta}(w)$, $0<s<1$, its harmonic extension is $P_{sz}(w)$ by moments. Therefore $M_D^\#e=\overline{D(z,sz)}e$ for scalar $D$. Taking the polynomials in [Proposition 18.6.8](selection-composition-and-retractions.md#proposition-forced-variation-of-frozen-disk-inverses-along-the-diagonal), the energy on $e$ of $(\partial M_D)^\#$ tends, as $s\uparrow1$ for fixed $J$, to $J/64$ by [(18.6.35)](selection-composition-and-retractions.md#equation-forced-variation-of-frozen-disk-inverses-along-a-graph-with-large-transverse-derivatives), whereas the energy in [(40.1.2)](#equation-harmonic-metrics-for-dual-tests-energy-2) on $e$ tends to zero. Here both limits are integrals of polynomials with the fixed integrable weight. The example rules out the estimate with only the partial derivative.

<a id="part-harmonic-metrics-for-dual-tests-the-small-error-from-the-full-adjoint"></a>

#### (ii) The small error from the full adjoint

Let $F$ be an algebra row of length $m$ with $\delta\le |F|\le1$ on the closed bidisk. Denote its fiber row by $A=M_F$, and let $J$ be the Koszul map on the second exterior power, with columns $F_i e_j-F_j e_i$, acting by multiplication. For each $z\in\overline{\mathbb D}$, a disk-algebra inverse $b$ of $F(z,\cdot)$ of norm $\le C=C(m,\delta)$ gives

<a id="equation-harmonic-metrics-for-dual-tests-the-small-error-from-the-full"></a>

$$
\|A^\#u\|_G\ge C^{-1}\|u\|_G,\qquad
      {\rm dist}_G(y,{\rm ran}\,A^\#)\le C\|J^\# y\|_G .
\tag{40.1.3}
$$

 Indeed $v\in\ker A$ has the preimage $b\wedge v$ of norm at most $C\|v\|_G$. Also $\|J\|_G\le1$ by contraction on exterior powers pointwise in $w$. The disk inverse is used for one point at a time. No regular dependence on the point is needed.

Take $x$ in the analytic completion of the bidisk algebra in $L^2(\sigma)$. Write $\epsilon=\|\mathcal M_F^*x\|_\sigma$ for the adjoint of the row on **that completion**. At the boundary in $z$ there is a unique splitting

<a id="equation-harmonic-metrics-for-dual-tests-the-small-error-from-the-full-2"></a>

$$
A^\# x = Y + h,\qquad
       (GY)(0)=0,\qquad h=\mathcal M_F^*x,\quad
                    \|h\|_\sigma=\epsilon ,
\tag{40.1.4}
$$

 where $Y$ is the trace of a dual section. Indeed take the orthogonal projection in the boundary $G$-norm onto the analytic subspace. Its orthogonal complement consists exactly of boundary fields for which $G Y$ has strictly negative Fourier frequencies, by testing on $z^k H$ for every $k\ge0$. In particular $Y(0)=0$. This uses regularity of this one density, so the analytic completion as a set is $H^2_z(H)$.

Now $E=J^\# Y$ is a dual section vanishing at zero, with $\|E\|_\sigma\le\epsilon$ since $AJ=0$. It follows that

<a id="equation-harmonic-metrics-for-dual-tests-the-small-error-from-the-full-3"></a>

$$
\begin{aligned}
   \int \ell\,(\|\partial E\|_G^2+\|\bar\partial E\|_G^2)dA
       &\le\epsilon^2,\qquad \|E(z)\|_G^2\le P_z\|h\|_G^2,\\
   V=(AA^\#)^{-1}A Y,\qquad
   \|Y(z)-A^\# V(z)\|_G&\le C\|E(z)\|_G,\qquad
                     \|V-x\|_\sigma\le C\epsilon .
 \end{aligned}
\tag{40.1.5}
$$

 The Poisson estimate follows by subharmonicity and radial convergence; on the right one takes the boundary square norm before extending. The last estimate is the boundary left inverse applied to [(40.1.4)](#equation-harmonic-metrics-for-dual-tests-the-small-error-from-the-full-2). All dual estimates [(40.1.1)](#equation-harmonic-metrics-for-dual-tests-energy)–[(40.1.2)](#equation-harmonic-metrics-for-dual-tests-energy-2) also apply to $E$. In particular for every contraction $M_D$ the full energy of $M_D^\# E$ is at most $\epsilon^2$.

For a pair, set $U=(J^\# J)^{-1}E$. Then

<a id="equation-harmonic-metrics-for-dual-tests-the-small-error-from-the-full-4"></a>

$$
Y=A^\# V+JU,\qquad
     LV=-(AA^\#)^{-1} A(\partial J+[G^{-1}G_z,J])U.
\tag{40.1.6}
$$

 Differentiate the splitting with $L$, use $L A^\#=A^\# L$ as operators on sections and apply $A$. The same calculation holds in larger length for any smooth choice of $JU=Y-A^\#V$ with $U$ a preimage. Local choices are obtained using a disk inverse at a single point and correcting it nearby by a scalar inverse. Equation [(40.1.2)](#equation-harmonic-metrics-for-dual-tests-energy-2) concerns the **adjoint** of the derivative in [(40.1.6)](#equation-harmonic-metrics-for-dual-tests-the-small-error-from-the-full-4) on dual sections. $U$ need not be a dual section and the derivative in [(40.1.6)](#equation-harmonic-metrics-for-dual-tests-the-small-error-from-the-full-4) acts forward. There is no bound here implying $V$ is close to a dual section vanishing at zero in the boundary norm. Such a bound with error tending to zero for unit $x$ would contradict [(40.1.4)](#equation-harmonic-metrics-for-dual-tests-the-small-error-from-the-full-2)–[(40.1.5)](#equation-harmonic-metrics-for-dual-tests-the-small-error-from-the-full-3) in a failure sequence, by orthogonality. No uniform division is deduced.

<a id="proposition-an-extremal-vector-at-every-center"></a>

### Proposition 40.1.2. An extremal vector at every center (conditional)

Assume $s=S_z>1$, write $r=1/s,\ d=\sqrt{1-r^2}$. Take an extremal sequence as in [Proposition 11.1.5](semigroup-curves-and-concentrated-measures.md#proposition-the-change-of-scale-at-the-arc-threshold) with the $z$-shift pure. Thus with the original fixed $m,\delta$ and $\delta\le |F|\le1$ on the closed bidisk, $\|x\|=1,\ \epsilon=\|M_F^*x\|\to0,\ \|M_z^*x\|\to r$. Regular weights suffice for these tests as in [§2.6(xvii)](duality-and-the-slice-norm.md#subsection-conditional-variance-and-the-half-radius-why-the-haar-hypothesis-is-available)–[§2.6(xviii)](duality-and-the-slice-norm.md#subsection-conditional-variance-and-the-half-radius-averaging-a-single-marginal) and [Proposition 2.7.1](duality-and-the-slice-norm.md#proposition-nearly-singular-vectors). We work in the flat Wold model in the first variable. All norms on values are ordinary Hilbert norms. The multiplicity may vary.

<a id="part-an-extremal-vector-at-every-center-a-common-lift-of-an-adjoint-action"></a>

#### (i) A common lift of an adjoint action

Write $A_g$ for the multiplier symbol of an algebra matrix $g$ in the Wold model, $A=A_F$, $x\leftrightarrow X$, and $e=X(0)/\|X(0)\|$. Thus $X(0)=d_x e,\ d_x\to d$. For every $b\in\mathbb D$, $A_g(b)=g(b,S(b))$ for scalar $g$, where $S=A_w$; use polynomial approximation and contractivity. For functions of $w$ alone the matrix disk algebra calculus at $S(b)$ is contractive as well, by evaluation of their Wold symbols. Thus [(40.1.3)](#equation-harmonic-metrics-for-dual-tests-the-small-error-from-the-full) holds with ordinary adjoints here. Indeed the same disk inverse and exterior multiplication identities apply in this calculus.

Choose $r_j\uparrow r$ (convergence from below suffices) and Schur functions $v_b$ for **all** centers, with

<a id="equation-an-extremal-vector-at-every-center-a-common-lift-of-an-adjoint"></a>

$$
v_b=F G_b,\quad v_b(b,w)=r_j,\qquad
       \|G_b\|_\infty\le K_j,\qquad K_j\epsilon\to0 .
\tag{40.1.7}
$$

 For each fixed slack use the definition of $S_z$ after a disk automorphism. With $h_b=r_j(1-FG_b^{\,0})$ in the Schur ball and vanishing at $z=b$, take $v_b=(r_j-h_b)/(1-r_j h_b)$. The extra column factor $r_j/(1-r_jh_b)$ is bounded in terms of $r$. Pass to zero slack slowly. Take $K_j\ge1$. At zero write $h=h_0,\ v=v_0,\ V=A_v,\ D=V e$. Then

<a id="equation-an-extremal-vector-at-every-center-a-common-lift-of-an-adjoint-2"></a>

$$
\|D\|_\infty\le1,\quad D(0)=r_j e,\qquad
       \left\| D-\frac{e-d X}{r_j}\right\|_{H^2}=o(1),\qquad
                  \|D\|_{H^2}\to1.
\tag{40.1.8}
$$

 In fact $M_h^* x=r_j x+o(1)$, by taking the initial budget in [(40.1.7)](#equation-an-extremal-vector-at-every-center-a-common-lift-of-an-adjoint) to include the columns $G_b^{\,0}$. Now $A_h X$ is perpendicular to the constants, so pairing with $(X-d_x e)/r$ gives $A_h X=(X-d_x e)/r+o(1)$ in $H^2$. Hence $X=d(I-r_j A_h)^{-1}e+o(1)$ by the uniform inverse bound. Use $I-r_j V=(1-r_j^2)(I-r_j A_h)^{-1}$. Squaring the norm in [(40.1.8)](#equation-an-extremal-vector-at-every-center-a-common-lift-of-an-adjoint-2) gives the last conclusion.

For $P_b$ denoting Poisson average, there is a bounded vector field $R$ on the disk and a nonnegative harmonic error $\eta$ with $\|\eta^*\|_2=o(1)$ for the nontangential maximal function of any fixed aperture, such that **simultaneously**, for every $b\in\mathbb D$ and every Schur row $g=F G$ with $\|G\|_\infty\le K_j$, one has

<a id="equation-an-extremal-vector-at-every-center-a-common-lift-of-an-adjoint-3"></a>

$$
\left\|P_b(A_g^*D)-A_g(b)^*R(b)\right\|\le C\eta(b),\qquad
             \|V(b)^* R(b)-e\|\le C\eta(b).
\tag{40.1.9}
$$

 Constants here and below depend only on the fixed parameters, including $r$. No count of the centers or columns is involved.

To see this, split the boundary value $A^* X=L+H$ into strictly negative and nonnegative frequencies. Then $\|H\|_2=\epsilon$; use the anti-analytic extension of $L$. Let $J$ be the second Koszul multiplier. Since $J^*L$ is anti-analytic and is $-J^*H$ on the boundary, it follows that

$$
W=(A A^*)^{-1}A L,\qquad
           \|L(b)-A(b)^*W(b)\|\le C P_b\|H\| .
$$

 Here the distance estimate uses [(40.1.3)](#equation-harmonic-metrics-for-dual-tests-the-small-error-from-the-full). In particular for $g=FG$ as above

$$
\|P_b(A_g^* X)-A_g(b)^* W(b)\|
                       \le C K_j P_b\|H\|,
$$

 using the anti-analytic product $A_G^* L$. Put $\widehat R=(e-d W)/r_j$ and take

$$
\eta(b)=P_b\!\left(K_j\|H\|+
          \|D-(e-dX)/r_j\|+\|(I-V^*V)e\|\right).
$$

 The last boundary summand has square at most $1-\|D\|^2$. Thus $\|\eta^*\|_2=o(1)$ by [(40.1.8)](#equation-an-extremal-vector-at-every-center-a-common-lift-of-an-adjoint-2) and the Poisson maximal inequality. This proves [(40.1.9)](#equation-an-extremal-vector-at-every-center-a-common-lift-of-an-adjoint-3) with $\widehat R$, using $v$ itself for the second assertion. Replace it by

$$
R(b)=(AA^*)^{-1}A(b)P_b(A^*D)
$$

 with every unmarked factor evaluated at $b$. Taking $g=F$ shows $\|R-\widehat R\|\le C\eta$, and $\|R\|_\infty\le C$. In this proof the growing $K_j$ multiplies only the **original** adjoint error; [(40.1.8)](#equation-an-extremal-vector-at-every-center-a-common-lift-of-an-adjoint-2) has no asserted rate relative to $K_j$.

<a id="part-an-extremal-vector-at-every-center-the-scalar-constraint-and-local-rigidity"></a>

#### (ii) The scalar constraint and local rigidity

Suppress the argument $b$ on interior vectors. For every $g$ in [(40.1.9)](#equation-an-extremal-vector-at-every-center-a-common-lift-of-an-adjoint-3) and constant vector $u$ in the input space of $A_g$,

<a id="equation-an-extremal-vector-at-every-center-the-scalar-constraint-and-local-rigidity"></a>

$$
|\langle R-D,A_g(b)u\rangle|
   \le \sqrt{1-\|D\|^2}\sqrt{\|u\|^2-\|A_g(b)u\|^2}
                      + C\eta(b)\|u\| .
\tag{40.1.10}
$$

 This is conditional Cauchy–Schwarz applied to $D-D(b)$ and $A_g u-A_g(b)u$, using analyticity to compute both means. In [(40.1.10)](#equation-an-extremal-vector-at-every-center-the-scalar-constraint-and-local-rigidity) take $g=v_b$, so $A_g(b)=r_j I$. Also $|\langle R,D\rangle-1|\le C\eta(b)$ by [(40.1.9)](#equation-an-extremal-vector-at-every-center-a-common-lift-of-an-adjoint-3). Writing $a=\|D\|^2$ gives

<a id="equation-an-extremal-vector-at-every-center-the-scalar-constraint-and-local-rigidity-2"></a>

$$
\boxed{\quad
    r_j^2\|R-D\|^2\le (1-r_j^2)(1-a)+C\eta(b),\qquad
    a+r_j^2\|R\|^2\le 1+r_j^2+C\eta(b),\qquad
                         a\ge r_j^2-C\eta(b).\quad}
\tag{40.1.11}
$$

 For the first inequality square where $\eta\le1$, using boundedness elsewhere. The second follows by expansion. For the last, $a\|R\|^2\ge1-C\eta$, hence $(r_j^2-a)(1-a)\le C\eta$, and $1-a\ge1-r^2$ if $a<r_j^2$. In particular the vector lower bound holds on entire nontangential cones off exceptional sets of measure tending to zero. It is a lower bound on the image of $e$, not a singular value bound on $V$.

There is also a local estimate. Write $\phi_b(t)=(b+t)/(1+\bar b t)$. For any fixed $0<q<1$,

<a id="equation-an-extremal-vector-at-every-center-the-scalar-constraint-and-local-rigidity-3"></a>

$$
\int_{\mathbb T}
  \left(\|D(\phi_b(qt))-D(b)\|^2+
        r_j^2\|R(\phi_b(qt))-R(b)\|^2\right)dm(t)
    \le 1+r_j^2-a-r_j^2\|R\|^2+C_q\eta(b).
\tag{40.1.12}
$$

 Indeed $\partial L=0$, and differentiation of $W$ gives

$$
\partial W=(AA^*)^{-1}A'(L-A^* W),\qquad
        (1-|b|^2)\|\partial\widehat R(b)\|\le C\eta(b)
$$

 by the operator Cauchy estimate. On the recentered $q$-disk use Harnack's inequality for $\eta$. Cauchy–Green for the conjugate of $\widehat R\circ\phi_b$ at zero, with integrable kernel $1/|t|$, bounds its mean discrepancy by $C_q\eta(b)$. One may apply the scalar identity against each unit vector. The same bound follows for $R$ by [(40.1.9)](#equation-an-extremal-vector-at-every-center-a-common-lift-of-an-adjoint-3)'s construction. Average the second bound of [(40.1.11)](#equation-an-extremal-vector-at-every-center-the-scalar-constraint-and-local-rigidity-2), expand the squares, and use boundedness of $R$. The resulting constant is independent of $b$. The right side in [(40.1.12)](#equation-an-extremal-vector-at-every-center-the-scalar-constraint-and-local-rigidity-3) is $o(1)$ whenever $\eta(b)\to0$ and $a-r_j^2\to0$, or when $\eta(b)\to0$ and $a\to1$, by Cauchy–Schwarz and [(40.1.9)](#equation-an-extremal-vector-at-every-center-a-common-lift-of-an-adjoint-3). In particular this holds at zero. An $o(1)$ mean on one fixed circle controls $D$ on smaller disks by analyticity.

These estimates permit a total change across many hyperbolic disks. Even the bound on $\partial\widehat R$ does not give a finite uniform integral after division by the boundary distance and squaring with the Green weight. The proof uses $s>1$ throughout; it does not address strictness when $s=1$.

<a id="proposition-a-slow-vector-on-commuting-symbols"></a>

### Proposition 40.1.3. A slow vector on commuting symbols

A test of [Proposition 40.1.2](#proposition-an-extremal-vector-at-every-center), including the size of the error in a derivative estimate. This is **not** an example of a gapped row. The construction uses an ordinary commuting pair of isometries. It has an exact Schur multiplier generating a principal ideal for which [(40.1.9)](#equation-an-extremal-vector-at-every-center-a-common-lift-of-an-adjoint-3) and [(40.1.10)](#equation-an-extremal-vector-at-every-center-the-scalar-constraint-and-local-rigidity) hold uniformly. It satisfies [(40.1.11)](#equation-an-extremal-vector-at-every-center-the-scalar-constraint-and-local-rigidity-2)–[(40.1.12)](#equation-an-extremal-vector-at-every-center-the-scalar-constraint-and-local-rigidity-3). It does not provide the whole family [(40.1.7)](#equation-an-extremal-vector-at-every-center-a-common-lift-of-an-adjoint).

<a id="part-a-slow-vector-on-commuting-symbols-a-scalar-bidisk-multiplier-with-slow-growth-on-one-vector"></a>

#### (i) A scalar bidisk multiplier with slow growth on one vector

Fix $0<r<1$, put $d=\sqrt{1-r^2}$, $q=r^{1/n}$, $\alpha=1-q^2$, $N_i=2^i$ for $1\le i\le n$, and $B_u(t)=(u-t)/(1-u t)$. On $\mathcal E=L^2(\mathbb T^n,dm_n)$ with $e=1$ use multiplication by

$$
V(z,\omega)=\prod_{i=1}^n B_q(z^{N_i}\omega_i),\qquad
   S(z,\omega)=z^{-1}B_r(V(z,\omega)).
$$

 There is a removable zero in the numerator since $V(0,\omega)=r$. The symbol $S$ is contractive by Schwarz's lemma and boundary unitary. Thus $z,S(z)$ give commuting isometries in $H^2_z(\mathcal E)$. Take $v(z,w)=B_r(zw)$, so $V=A_v$ for the scalar bidisk calculus $g\mapsto g(z,S(z))$. The symbol $V$ is inner. Put

$$
D=Ve,\qquad a=\|D\|^2,\qquad R=D/a,\qquad X=(e-rD)/d .
$$

 Then $X$ is a unit vector with $\|X(0)\|=d$ and $P_+(V^* X)=0$ since $V^*V=I$ on the circle and $V(0)=rI$. The scalar data here have zeros, for instance $v(\sqrt r,\sqrt r)=0$.

<a id="part-a-slow-vector-on-commuting-symbols-uniform-estimates"></a>

#### (ii) Uniform estimates

We have

<a id="equation-a-slow-vector-on-commuting-symbols-uniform-estimates"></a>

$$
\begin{aligned}
  &r^2=a(0)\le a(z)\le1,\qquad a|_{\mathbb T}=1,\\
  &\sup_{z\in\mathbb D}\|V(z)^* R(z)-e\|\le C_r n^{-1/2},\\
  &\sup_{z\in\mathbb D}(1-|z|^2)
        (\|D'(z)\|+\|\partial R(z)\|+\|\bar\partial R(z)\|)
                                \le C_r n^{-1/2}.
 \end{aligned}
\tag{40.1.13}
$$

 For the first two bounds put $s=|z|^{2N_i}$ and let $l_i=\alpha(1-s)/(1-q^2s)$. On the $i$-th circle the mean and variance of the squared factor are

$$
1-l_i,\qquad t_i=\frac{2l_i^2 q^2 s}{1-q^2s}.
$$

 Indeed the loss from one is $l_i$ times a Poisson kernel of parameter of modulus $q\sqrt s$. Thus $a=\prod(1-l_i)$ is radial and nondecreasing, and independence gives

$$
\|V^*R-e\|^2=\prod_i\left(1+\frac{t_i}{(1-l_i)^2}\right)-1 .
$$

 For $y=N_i\log(1/|z|^2)\le1$, $t_i\le C_r \alpha^2 y^2/(\alpha+y)^3$. For $y\ge1$, $t_i\le C_r\alpha^2 e^{-y}$. In the first range split the geometric sum at $y=\alpha$. This yields $\sum_i t_i\le C_r\alpha=O_r(1/n)$; also $1-l_i\ge q^2\ge r^2$.

For the last bound differentiate the product and use the triangle inequality. Each factor has derivative of $L^2$ norm

$$
\alpha N_i |z|^{N_i-1}
       (1+q^2s)^{1/2}(1-q^2s)^{-3/2}.
$$

 Here one uses the squared norm of $(1-u\omega_i)^{-2}$ from its power series. After multiplying by $1-|z|^2$ the bound is $C_r\alpha y/(\alpha+y)^{3/2}$ up to $y=1$ and $C_r\alpha y e^{-y/4}$ thereafter, since $N_i\ge2$. Summing by the same split gives $C_r\sqrt{\alpha}$. Pass to $R$ by $a\ge r^2$ and the product rule. All bounds extend to zero without dividing by $|z|$.

For any algebra Schur row $g=vG$ the column or row factor has norm at most one by boundary unimodularity and the maximum principle. Therefore $P_b(A_g^*D)=A_G(b)^* e$, while $A_g(b)^* R(b)=A_G(b)^* V(b)^*R(b)$. This proves [(40.1.9)](#equation-an-extremal-vector-at-every-center-a-common-lift-of-an-adjoint-3) for the indicated ideal with $\eta=C_r n^{-1/2}$, and the covariance proof gives [(40.1.10)](#equation-an-extremal-vector-at-every-center-the-scalar-constraint-and-local-rigidity). Both inequalities in [(40.1.11)](#equation-an-extremal-vector-at-every-center-the-scalar-constraint-and-local-rigidity-2) hold even at zero error by $\langle R,D\rangle=1$, $a\in[r^2,1]$ and $a+r^2/a\le1+r^2$. For fixed hyperbolic radius, the left side of [(40.1.12)](#equation-an-extremal-vector-at-every-center-the-scalar-constraint-and-local-rigidity-3) is $O_r(1/n)$ with constant also depending on the radius, directly from [(40.1.13)](#equation-a-slow-vector-on-commuting-symbols-uniform-estimates). On the other hand

<a id="equation-a-slow-vector-on-commuting-symbols-uniform-estimates-2"></a>

$$
\int_{\mathbb D}\ell\,\|D'\|^2dA=1-r^2,\qquad
    \int_{\mathbb D}\ell\,\|\partial R\|^2dA\ge 1-r^2.
\tag{40.1.14}
$$

 Indeed $\partial R=(I-P_D)D'/a$, with $P_D$ the projection onto $D$. More precisely $\partial\bar\partial\log a=\|(I-P_D)D'\|^2/a$. Green's identity gives the lower bound $\log(1/r^2)$ for the second integral, which implies [(40.1.14)](#equation-a-slow-vector-on-commuting-symbols-uniform-estimates-2). Thus hyperbolic local control with arbitrarily small error is compatible with nonzero total derivative energy.

The one-factor mean and variance were checked by circle quadrature at 12 parameter pairs. Direct products at $r=0.26,0.64,0.90$, $n=4,16,64,256,1024$ on the radial grid $\log(1/|z|^2)=2^{-k/4},\ 0\le k<4(n+16)$ gave $n\|V^*R-e\|^2$ below $3.85$ there. The geometric sums, not this grid, justify the uniform statements.

For $|b|>r$ a Schur function in this principal ideal cannot take the value $r$ identically on $z=b$ because that slice contains a zero. In fact all the operators in this example are multiplications in a common field independent of $z$. For a gapped bidisk row the same symbols would have a uniform adjoint gap on the whole Hardy space by the disk corona theorem in each $\omega$: apply the pointwise Hardy adjoint lower bound to $X(\cdot,\omega)$ and integrate. Fubini identifies the adjoints without needing measurable choices of inverses. The example tests a proposed inference from the simultaneous vector estimates alone.

<a id="proposition-a-second-model-in-the-analytic-kernel"></a>

### Proposition 40.1.4. A second model in the analytic kernel (conditional)

Use [(25.2.53)](stopped-histories-and-physical-laws.md#equation-minimum-adjoint-error-on-label-subspaces-a-regular-relative-normalization), and assume $S_z\le1$ under failure. Work in the first Wold model from [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center)–[(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2). The statements also hold for the second model by symmetry.

<a id="part-a-second-model-in-the-analytic-a-conjugate-direction-in-the-kernel"></a>

#### (i) A conjugate direction in the kernel

Write $\mathcal H=\overline A^{L^2(\mu)}$, $\mathcal W=\mathcal H\ominus z\mathcal H$ and set

$$
\mathcal K=\ker(M_F:\mathcal H^m\to\mathcal H),\qquad
       \mathcal V=\mathcal K\ominus z\mathcal K .
$$

 This invariant subspace has pure shift since the ambient shift is pure. Its Wold identification sends $z^j v$ to the corresponding power times the constant vector $v\in\mathcal V$. The inclusion into the ambient column space is represented by an analytic isometric multiplier $\Theta:H^2(\mathcal V)\to H^2(\mathcal W^m)$, using the same letter for its function. This follows by intertwining the two shifts. Its boundary values are isometries a.e. by testing the inner products of shifted constants.

Define the analytic row $H$ on the first disk by the boundary formula

<a id="equation-a-second-model-in-the-analytic-kernel-a-conjugate-direction-in-the-kernel"></a>

$$
H(\zeta)v=\int(E/\lambda)v\,d\mu_\zeta,
                             \qquad v\in\mathcal V.
\tag{40.1.15}
$$

 Here $v$ in the integral is a physical column, and the pairing is bilinear. Its conditional norm equals $\|v\|$ a.e. by the wandering property. Consequently $\|H\|_\infty\le1+o(1)$. Analyticity with $H(0)=0$ follows from [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) tested on $z^j v$, $j\ge0$, using $Fv=0$ and density. For $Z\in H^2(\mathcal V)$ with physical column $k\in\mathcal K$,

<a id="equation-a-second-model-in-the-analytic-kernel-a-conjugate-direction-in-the-kernel-2"></a>

$$
H(b)Z(b)=\int(E/\lambda)k\,d\mu_b,
                              \qquad d\mu_b=P_b(\zeta)d\mu.
\tag{40.1.16}
$$

 First use polynomials in $z$ with coefficients in the wandering space, then second norm convergence at fixed $b$. Conditional pairings can be taken simultaneously on countable dense sets, as in the ordinary Wold model.

Let $V_b$ be the physical wandering vector for $X(b)$ in the original space, and let $W_b$ be the column in $\mathcal V$ representing the **constant** $H(b)^*$ in the kernel model. The new direction is anti-analytic as a function of the center. Then

<a id="equation-a-second-model-in-the-analytic-kernel-a-conjugate-direction-in-the-kernel-3"></a>

$$
\boxed{\quad
      \sup_{b\in\mathbb D}
       \left(\left|\|H(b)\|^2-x_b\right|
                    +\|W_b-g V_b\|_{L^2(\mu_b)}\right)=o(1).
       \quad}
\tag{40.1.17}
$$

 Here $g$ is the normalized near-minimum inverse $Fg=\lambda$ of [(25.2.53)](stopped-histories-and-physical-laws.md#equation-minimum-adjoint-error-on-label-subspaces-a-regular-relative-normalization). The estimate controls the same physical label in two different invariant spaces.

<a id="part-a-second-model-in-the-analytic-proof"></a>

#### (ii) Proof

Take the common filters $Q_b=FG_b$ with $Q_b(b,w)=1,\ \|Q_b\|_\infty\le1+o(1)$ and $\lambda\sup_b\|G_b\|_\infty=o(1)$, using [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2). We have uniformly

<a id="equation-a-second-model-in-the-analytic-kernel-proof"></a>

$$
\|V_b-Q_b\|_{L^2(\mu_b)}=o(1),\qquad
      \int Q_b\,d\mu_b=x_b+o(1),\qquad
      \int |Q_b|^2d\mu_b=x_b+o(1).
\tag{40.1.18}
$$

 For any $v\in\mathcal V$, the column $(1-Q_b)v$ is divisible by $\beta_b(z)$ **in the kernel**, by the algebra divisibility and invariance under multipliers. Thus [(40.1.16)](#equation-a-second-model-in-the-analytic-kernel-a-conjugate-direction-in-the-kernel-2) is unchanged if we replace the constant $v$ by $Q_b v$. By [(25.2.53)](stopped-histories-and-physical-laws.md#equation-minimum-adjoint-error-on-label-subspaces-a-regular-relative-normalization), [(40.1.18)](#equation-a-second-model-in-the-analytic-kernel-proof) and Cauchy–Schwarz with $\|v\|_{L^2(\mu_b)}=\|v\|$,

<a id="equation-a-second-model-in-the-analytic-kernel-proof-2"></a>

$$
|H(b)v|=\left|\int(E/\lambda)Q_b v\,d\mu_b\right|
                    \le(\sqrt{x_b}+o(1))\|v\|.
\tag{40.1.19}
$$

 Indeed the squared second norm of $Q_b E/\lambda$ is $x_b+o(1)$, using the uniform bound on $Q_b$ and the uniform conditional first norm comparison of $|E/\lambda|^2$ with 1.

Now put

$$
k_b=Q_b g-\lambda G_b\in\mathcal K .
$$

 Its squared second norm in $\mu_b$ is $x_b+o(1)$. If $Z_b$ denotes its kernel Wold function, [(40.1.16)](#equation-a-second-model-in-the-analytic-kernel-a-conjugate-direction-in-the-kernel-2) and [(25.2.53)](stopped-histories-and-physical-laws.md#equation-minimum-adjoint-error-on-label-subspaces-a-regular-relative-normalization) give

$$
H(b)Z_b(b)=\int(E/\lambda)(Q_b g-\lambda G_b)d\mu_b
                        = x_b+o(1).
$$

 The last expression uses $\int |Eg/\lambda-1|d\mu_b=o(1)$ uniformly. The physical pairing of $W_b,k_b$ under $\mu_b$ is exactly $H(b)Z_b(b)$, by the conditional Wold pairing and Poisson evaluation. Therefore

$$
0\le\|W_b-k_b\|_{L^2(\mu_b)}^2
           =\|H(b)\|^2-x_b+o(1)\le o(1)
$$

 by [(40.1.19)](#equation-a-second-model-in-the-analytic-kernel-proof-2), with no division by $x_b$. Finally $\|k_b-g V_b\|_{L^2(\mu_b)}=o(1)$ by [(40.1.18)](#equation-a-second-model-in-the-analytic-kernel-proof). This proves [(40.1.17)](#equation-a-second-model-in-the-analytic-kernel-a-conjugate-direction-in-the-kernel-3).

<a id="part-a-second-model-in-the-analytic-identities-in-the-two-multiplier-models"></a>

#### (iii) Identities in the two multiplier models

Write $A_g$ for the normalized inverse symbol from $\mathcal W$ to $\mathcal W^m$, and $Y=A_g X$. The physical vector identity in [(40.1.17)](#equation-a-second-model-in-the-analytic-kernel-a-conjugate-direction-in-the-kernel-3), evaluated at the same center by the Poisson bound, gives

<a id="equation-a-second-model-in-the-analytic-kernel-identities-in-the-two-multiplier-models"></a>

$$
Y(b)=\Theta(b)H(b)^*+o(1)
\tag{40.1.20}
$$

 uniformly. Moreover

<a id="equation-a-second-model-in-the-analytic-kernel-identities-in-the-two-multiplier-models-2"></a>

$$
K_1^{-1}\sqrt{x_b}-o(1)
                         \le\|Y(b)\|\le(1+o(1))\sqrt{x_b}
\tag{40.1.21}
$$

 for a constant $K_1=K_1(m,\delta)$. To verify the lower bound, choose a disk column $p(w)$ of norm at most $K_0(m,\delta)$ with $F(b,w)p(w)=1$. The matrix $C=(Fp)I_m-pF$ maps the ambient column space into the kernel with norm at most $2K_0$. Its map into the kernel model is a multiplier $\Psi$ of that bound, with $\Theta\Psi=A_C$. On $\mathcal K$ the matrix acts as scalar multiplication by $Fp$. At the center $b$ that multiplier is the identity by divisibility of $1-Fp$ by $\beta_b$. Consequently $\Psi(b)\Theta(b)=I$. Use $K_1=2K_0$ and [(40.1.17)](#equation-a-second-model-in-the-analytic-kernel-a-conjugate-direction-in-the-kernel-3). Only the **one-variable** disk inverse was needed for this lower bound. The upper follows directly from $Y=A_gX$.

There are also algebra columns $k_b$ in the kernel with supremum norm at most $1+o(1)$, as constructed above. Let $B_b$ denote their multiplier symbol from the original model into the kernel model. Then

<a id="equation-a-second-model-in-the-analytic-kernel-identities-in-the-two-multiplier-models-3"></a>

$$
\Theta B_b=A_{k_b},\quad
          \|B_b\|_\infty\le1+o(1),\qquad
          B_b(b)X(b)=H(b)^*+o(1),\qquad
          B_b(b)^*H(b)^*=X(b)+o(1).
\tag{40.1.22}
$$

 For the first vector identity use $Z_b=B_b X$ and the preceding squared error estimate. For the second expand the square using [(40.1.17)](#equation-a-second-model-in-the-analytic-kernel-a-conjugate-direction-in-the-kernel-3) and contractivity up to $o(1)$. The symbol $B_b$ **depends on the center**. In particular [(40.1.22)](#equation-a-second-model-in-the-analytic-kernel-identities-in-the-two-multiplier-models-3) is not a single analytic mapping carrying $X$ to the anti-analytic direction on the entire disk.

<a id="part-a-second-model-in-the-analytic-common-physical-transitions"></a>

#### (iv) Common physical transitions

For any fixed grid of first-disk hits $b_j$ as in [(25.2.2)](stopped-histories-and-physical-laws.md#equation-operator-loss-on-projection-intervals-adjoint-products-and-a-square-identity-2), including the initial point and with terminal vectors interpreted as $V_{\zeta}=1,\ W_\zeta=g$,

<a id="equation-a-second-model-in-the-analytic-kernel-common-physical-transitions"></a>

$$
\mathbb E\int \sum_j
       \left|(W_{b_j}-W_{b_{j-1}})
          - g\,\mathbf1_{\{(j-1)/k<U\le j/k\}}\right|^2d\mu_\zeta
                                                    =o_k(1).
\tag{40.1.23}
$$

 Use [(40.1.17)](#equation-a-second-model-in-the-analytic-kernel-a-conjugate-direction-in-the-kernel-3) with the exit law and [(25.1.21)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) at the finitely many interior hits. At zero $H(0)=0$. For the terminal convention, $\Theta(\zeta)H(\zeta)^*=Y(\zeta)+o(1)$ a.e. in fiber norm with uniform error by passing radially in [(40.1.20)](#equation-a-second-model-in-the-analytic-kernel-identities-in-the-two-multiplier-models), or in boundary second norm by dominated convergence first for each test. The exact equality $W_\zeta=g$ in [(40.1.23)](#equation-a-second-model-in-the-analytic-kernel-common-physical-transitions) is only a notation for the terminal physical term, not a claim that $g$ is a kernel vector. Thus one may also use the boundary vector of the kernel directions in the averaged version.

These relations exhibit simultaneous analytic and anti-analytic directions of the same sizes. No contradiction follows solely from equality of their profiles. Controlling the dependence of the lift in [(40.1.22)](#equation-a-second-model-in-the-analytic-kernel-identities-in-the-two-multiplier-models-3) on the center remains an issue.

<a id="proposition-a-single-harmonic-map-into-the-analytic-kernel"></a>

### Proposition 40.1.5. A single harmonic map into the analytic kernel (conditional)

Assume failure and $S_z\le1$, with the regular relative tests of [(25.2.53)](stopped-histories-and-physical-laws.md#equation-minimum-adjoint-error-on-label-subspaces-a-regular-relative-normalization) and notation from [Proposition 40.1.4](#proposition-a-second-model-in-the-analytic-kernel). The statement is symmetric in the two variables. Use the first Wold model, and write $A_h^0,A_h^1$ for a scalar multiplier on the original and kernel space respectively. Write $A_g$ for the original column multiplier as before.

<a id="part-a-single-harmonic-map-into-the-uniform-estimates-on-a-common-operator-function"></a>

#### (i) Uniform estimates on a common operator function

Define an operator from $\mathcal W$ to $\mathcal V$ by weak Poisson extension of the boundary function

$$
D(\zeta)=\Theta(\zeta)^* A_g(\zeta),\qquad
       D(b)=\mathbb E_b D(\zeta),\qquad \|D\|_\infty\le1+o(1).
$$

 Boundary values are understood a.e. Take the analytic $B_b$ constructed in [(40.1.22)](#equation-a-second-model-in-the-analytic-kernel-identities-in-the-two-multiplier-models-3). Uniformly over all centers and all unit vectors $u\in\mathcal W,v\in\mathcal V$,

<a id="equation-a-single-harmonic-map-into-the-analytic-uniform-estimates-on-a-common-operator"></a>

$$
\begin{aligned}
  \mathbb E_b\|(D-B_b)u\|^2+
      \mathbb E_b\|(D-B_b)^*v\|^2 &=o(1),\\
       \|D(b)-B_b(b)\|&=o(1).
 \end{aligned}
\tag{40.1.24}
$$

 In particular there is one **harmonic** map such that uniformly throughout the disk

<a id="equation-a-single-harmonic-map-into-the-analytic-uniform-estimates-on-a-common-operator-2"></a>

$$
\begin{aligned}
 \|\Theta(b)D(b)-A_g(b)\|&=o(1),\\
 \sup_{\|h\|_\infty\le1,\ h\in A}
       \|A_h^1(b) D(b)-D(b) A_h^0(b)\|&=o(1),\\
 \|D(b)X(b)-H(b)^*\|+\|D(b)^*H(b)^*-X(b)\|&=o(1).
 \end{aligned}
\tag{40.1.25}
$$

 For another center $a$, there is also a uniform operator estimate

<a id="equation-a-single-harmonic-map-into-the-analytic-uniform-estimates-on-a-common-operator-3"></a>

$$
\sup_{a,b}\|B_a(b)-D(b) A_{Q_a}^0(b)\|=o(1).
\tag{40.1.26}
$$

 All estimates in [(40.1.25)](#equation-a-single-harmonic-map-into-the-analytic-uniform-estimates-on-a-common-operator-2) for fixed algebra coefficients and [(40.1.26)](#equation-a-single-harmonic-map-into-the-analytic-uniform-estimates-on-a-common-operator-3) with fixed $a$ extend to a.e. exits, by radial limits. Continuous separable families can use a common set of full measure.

<a id="part-a-single-harmonic-map-into-the-proof"></a>

#### (ii) Proof

On the boundary the isometric multiplier gives

$$
D-B_b=\Theta^*\big(A_g A_{1-Q_b}^0+\lambda A_{G_b}\big).
$$

 The second summand is uniformly small. On a wandering constant $u$,

$$
\mathbb E_b\|A_{1-Q_b}^0 u\|^2
     =\int |1-Q_b|^2 |u|^2d\mu_b
       \le \big((1+o(1))^2-1\big)\|u\|^2
$$

 because $A_{Q_b}^0(b)=I$. The same bound holds for $v$ in the kernel, where $A_{Q_b}^1(b)=I$ by divisibility. For the adjoint of the first summand use the commutation of $1-Q_b$ with the column $g$, and the estimate

$$
\mathbb E_b\|(A_{1-Q_b}^0\otimes I_m)^*\Theta v\|^2
               \le\int |1-Q_b|^2|v|^2d\mu_b .
$$

 For this inequality the adjoint is the fiber compression of the conjugate scalar multiplier. More explicitly, on the circle test against a countable dense set of constant vectors of $\mathcal W^m$, apply conditional Cauchy–Schwarz, then take the supremum. The conditional squared norm of such a constant is its fixed squared norm. [(40.1.24)](#equation-a-single-harmonic-map-into-the-analytic-uniform-estimates-on-a-common-operator) follows, using Poisson averaging for its last line. In the first estimate one may also insert a contractive multiplier $A_h^0$ on the right of $D-B_b$ or $A_h^1$ on the left, or both. Commute the scalar factor in the column estimate and use the same physical compression in the row estimate, with the adjoint of a left multiplier acting first. On the kernel fiber this last assertion uses invariance under $A_{1-Q_b}^0\otimes I_m$: for input $A_h^{1*}v$ one may keep the kernel projection in the estimate, or use the argument below.

For clarity, in that last case write $P=\Theta\Theta^*$ on the ambient column fiber. We have $\|(I-P)A_g\|\le C_\delta\lambda$ a.e. Indeed at each exit use a disk inverse $p$ of the frozen row. The multiplier $(Fp)I-pF$ maps to the kernel and at this exit $A_{Fp}=I$. This argument holds simultaneously by using a countable dense family of disk columns and taking limits. Thus $A_g$ can be replaced by $P A_g=\Theta D$ up to this uniform error. Now $\Theta^*(A_{1-Q_b}^0\otimes I_m)  P A_g=A_{1-Q_b}^1 D$. Its adjoint after the left multiplier is $D^*(A_{(1-Q_b)h}^1)^*$, bounded in squared mean by the same kernel estimate by conditional compression there. The right multiplier is harmless for the adjoint estimate.

The first two lines of [(40.1.25)](#equation-a-single-harmonic-map-into-the-analytic-uniform-estimates-on-a-common-operator-2) follow by [(40.1.24)](#equation-a-single-harmonic-map-into-the-analytic-uniform-estimates-on-a-common-operator) and the corresponding statements for $B_b(b)$, since $\Theta B_b=A_g A_{Q_b}^0-\lambda A_{G_b}$, and $k_b$ is an analytic column into the kernel. The remaining line is [(40.1.22)](#equation-a-second-model-in-the-analytic-kernel-identities-in-the-two-multiplier-models-3). For [(40.1.26)](#equation-a-single-harmonic-map-into-the-analytic-uniform-estimates-on-a-common-operator-3), multiply the difference on the left by $\Theta(b)$ and use the first line of [(40.1.25)](#equation-a-single-harmonic-map-into-the-analytic-uniform-estimates-on-a-common-operator-2), the formula for $\Theta B_a$, and the uniform pointwise lower bound for $\Theta(b)$ proved in [(40.1.21)](#equation-a-second-model-in-the-analytic-kernel-identities-in-the-two-multiplier-models-2). This proof does not supply an analytic inverse of $\Theta$.

<a id="part-a-single-harmonic-map-into-the-transport-to-later-points"></a>

#### (iii) Transport to later points

For any deterministic starting center $a$, let the planar Brownian motion start at $a$ and include its exit. Then, uniformly in $a$,

<a id="equation-a-single-harmonic-map-into-the-analytic-transport-to-later-points"></a>

$$
\begin{aligned}
 \mathbb E_a\sup_{s\le T}
  \big(&\|D(B_s)X(a)-H(a)^*\|^2\\
       &+\|D(B_s)^* H(a)^*-X(a)\|^2\big)=o(1).
 \end{aligned}
\tag{40.1.27}
$$

 For the first term, $D(\cdot)X(a)$ is a bounded Hilbert-valued harmonic function. Its terminal second moment is at most $(1+o(1))\|X(a)\|^2$, and its initial squared norm is $\|H(a)\|^2+o(1)=\|X(a)\|^2+o(1)$. Apply the variance identity and Doob's inequality. The proof for the adjoint is identical. The strong Markov property permits an arbitrary earlier stop.

Consequently for $b_j$ the grid hits of [(25.2.2)](stopped-histories-and-physical-laws.md#equation-operator-loss-on-projection-intervals-adjoint-products-and-a-square-identity-2), with $b_0=0$ and $b_k=\zeta$, let $D_j=D(b_j),\ \Delta_j X=X(b_j)-X(b_{j-1})$ and $\Delta_j H=H(b_j)-H(b_{j-1})$. For every fixed $k$,

<a id="equation-a-single-harmonic-map-into-the-analytic-transport-to-later-points-2"></a>

$$
\mathbb E\sum_{j=1}^k
   \big(\|D_j\Delta_j X-(\Delta_j H)^*\|^2+
    \|D_j^*(\Delta_j H)^*-\Delta_j X\|^2\big)=o_k(1).
\tag{40.1.28}
$$

 This follows by subtracting [(40.1.27)](#equation-a-single-harmonic-map-into-the-analytic-transport-to-later-points) from [(40.1.25)](#equation-a-single-harmonic-map-into-the-analytic-uniform-estimates-on-a-common-operator-2) at the later hit. In particular the two squared increment norms agree up to $o_k(1)$ in first mean. They equal $1/k+o_k(1)$ in that mean, by [(25.1.21)](stopped-histories-and-physical-laws.md#equation-ordering-independent-samples-from-one-fiber-one-exactly-uniform-label) and conditional uniformity, since the squared physical norm of a difference of wandering constants given the exit is exactly the squared norm in the wandering space. The final vector $X(\zeta)$ corresponds on that fiber to the function 1.

<a id="part-a-single-harmonic-map-into-the-cost-of-using-analytic-choices-on-the-transitions"></a>

#### (iv) Cost of using analytic choices on the transitions

For any $C<\infty$ choose analytic operator functions $P_j:\mathbb D\to\mathcal L(\mathcal W,\mathcal V)$ of norm at most $C$ using only the history through $b_{j-1}$, with measurable evaluations and boundary values. Put $L_j=P_j(b_j)$. Then

<a id="equation-a-single-harmonic-map-into-the-analytic-cost-of-using-analytic-choices-on"></a>

$$
\mathbb E\sum_j\|(D_j-L_j)\Delta_j X\|^2
      =1+\mathbb E\sum_j\|L_j\Delta_j X\|^2+o_k(1).
\tag{40.1.29}
$$

 Moreover in the iterated limit, first in tests and then $k\to\infty$, the expected maximum over **all** subintervals of the absolute difference

<a id="equation-a-single-harmonic-map-into-the-analytic-cost-of-using-analytic-choices-on-2"></a>

$$
\sum_{i<j\le l}\left(\|(D_j-L_j)\Delta_j X\|^2-
                  \|L_j\Delta_j X\|^2\right)-(l-i)/k
\tag{40.1.30}
$$

 tends to zero. In fact [(40.1.28)](#equation-a-single-harmonic-map-into-the-analytic-transport-to-later-points-2) gives the replacement of $D_j\Delta_j X$ by $(\Delta_j H)^*$, with vanishing cost at each fixed grid. The cross terms $\Delta_j H\,L_j\,\Delta_j X$ form martingale differences by the analytic mean identity conditional on the earlier history. Their total sum of second moments is at most $C^2/k+o_k(1)$, using the squared increment estimates and the uniform bounds on $X,H$. Doob's inequality applied to their partial sums proves [(40.1.30)](#equation-a-single-harmonic-map-into-the-analytic-cost-of-using-analytic-choices-on-2).

For example choosing the earlier lift $B_{b_{j-1}}$ gives a definite error in [(40.1.29)](#equation-a-single-harmonic-map-into-the-analytic-cost-of-using-analytic-choices-on) even though it is uniformly accurate at the earlier center in operator norm. The harmonic map works at every center, yet the replacement of this map by a bounded predictable analytic one on the new increments is obstructed. The estimates on fixed vectors in [(40.1.24)](#equation-a-single-harmonic-map-into-the-analytic-uniform-estimates-on-a-common-operator) are not estimates in the mean of the operator norm.

<a id="proposition-a-noncommuting-complex-with-harmonic-transport"></a>

### Proposition 40.1.6. A noncommuting complex with harmonic transport

This is a **disk matrix example**, testing the implications in [Proposition 40.1.5](#proposition-a-single-harmonic-map-into-the-analytic-kernel). It has a two-block analytic row with a fixed lower bound at every point, an inner column for its kernel with a fixed lower bound, normalized inverses of nearly minimum cost, and a transport operator that is even anti-analytic. There is no commuting bidisk calculus for the blocks of this example. It is not a counterexample for any scalar corona row.

<a id="part-a-noncommuting-complex-with-harmonic-transport-two-triangular-matrices"></a>

#### (i) Two triangular matrices

Let $n\to\infty,\ \alpha\downarrow0,\ \alpha\log n\to\infty$. Use the backward shift $U e_{j+1}=e_j$ on $\mathbb C^n$, $Ue_1=0$. Put

$$
B=(I-U)^\alpha,\qquad N=\|B^{-1}\|,\qquad
 R=(B^*)^{-1}/N,\qquad v=n^{-1/2}(1,\ldots,1)^t.
$$

 Use the truncations of the power series for the indicated functions of a nilpotent. The following norm estimates are uniform:

<a id="equation-a-noncommuting-complex-with-harmonic-transport-two-triangular-matrices"></a>

$$
\begin{gathered}
 \|B\|\le 2^\alpha,\qquad \|B^* B^{-1}-I\|=O(\alpha),
       \qquad \|R-R^*\|=O(\alpha),\\
 N=(1+o(1)) n^\alpha,\qquad
 \|N Bv-v\|+\|N B^* v-v\|+\|Rv-v\|+\|R^*v-v\|=o(1).
 \end{gathered}
\tag{40.1.31}
$$

 For the relative bound let $f(t)=(1-t)^\alpha$ with positive value at zero. Identify vectors with polynomials of degrees 0 through $n-1$. Then $B,B^*$ are the compressions of $\bar f,f$, respectively. On the circle $|f-\bar f|\le\pi\alpha |f|$. The omitted part of $\bar f x$ has only negative frequencies. It has norm at most $\pi\alpha\|f x\|$ by comparison with $fx$. Consequently $\|Bx\|\ge(1-\pi\alpha)\|fx\|$ and $\|(B^*-B)x\|\le\pi\alpha\|fx\|$. This proves the relative estimate. Multiply $B^*B^{-1}-I$ by $(B^*)^{-1}/N$ on the left to bound $R^*-R$.

The sum of the coefficients of $(1-t)^{-\alpha}$ through degree $j-1$ is $\prod_{l=1}^{j-1}(1+\alpha/l)$. This follows by multiplying the series by $(1-t)^{-1}$. For the other sign use $1-\alpha/l$ instead. The products are $j^{\pm\alpha}\exp(O(\alpha))$ uniformly by logarithms. For the inverse the coefficients are nonnegative, giving $N\le n^\alpha \exp(O(\alpha))$. Application to $v$ gives the matching lower bound and the vector estimates. In detail, both $n^{-1}\sum_{j\le n}|(j/n)^{\pm\alpha}-1|^2$ tend to zero by integral comparison using $2\alpha<1/2$. The direction of summation is reversed on taking adjoints.

Write $P_h$ for projection onto the first $h$ indices. Since $R$ is lower triangular with diagonal $1/N$,

<a id="equation-a-noncommuting-complex-with-harmonic-transport-two-triangular-matrices-2"></a>

$$
\sup_h\|[P_h,R]\|=O(\alpha),\qquad
 \max_j(\|R e_j\|+\|R^* e_j\|)=O(\alpha+1/N).
\tag{40.1.32}
$$

 Use comparison with the upper triangular $R^*$ across each cut, and then the adjacent cuts for one row or column.

<a id="part-a-noncommuting-complex-with-harmonic-transport-the-analytic-complex"></a>

#### (ii) The analytic complex

Use $a=1/4,\ E(z)=\operatorname{diag}(z^{2^j})_{j=1}^n$, and define constant matrices

$$
C=(I-a^2B^*B)^{1/2},\qquad L=B^* C B^{-1},\qquad c=\|B^*B^{-1}\|.
$$

 We have $c=1+O(\alpha)$, and $C,L,L^*$ have real part at least $\tfrac12 I$ for large $n$. Indeed

$$
(C-I)B^{-1}=-a^2(I+C)^{-1}B^*,\qquad
      \|L-B^*B^{-1}\|\le a^2\|B\|^2 .
$$

 The analytic column, row and second column are

<a id="equation-a-noncommuting-complex-with-harmonic-transport-the-analytic-complex"></a>

$$
\Theta=\begin{pmatrix}a E^{-1} B E\\ E C E\end{pmatrix},
 \qquad
 A=c^{-1}\begin{pmatrix}-E L E & a E B^* E^{-1}\end{pmatrix},
 \qquad
 G=\begin{pmatrix}0\\ E R E^{-1}\end{pmatrix}.
\tag{40.1.33}
$$

 Every entry is a polynomial. The inverse notation only indicates differences of exponents, with nonnegative differences by triangularity. Directly

<a id="equation-a-noncommuting-complex-with-harmonic-transport-the-analytic-complex-2"></a>

$$
\begin{gathered}
 A\Theta=0,\qquad A G=\lambda I,\qquad
             \lambda=\frac{a}{cN}\longrightarrow0,\\
 \Theta^*\Theta=I\quad\text{on the circle},\qquad
 \|A\|_\infty=\|G\|_\infty=1,\qquad
      A A^*=I+O(\alpha)\quad\text{on the circle}.
 \end{gathered}
\tag{40.1.34}
$$

 For the row norm use the exact identity $L L^*+a^2B^*B=(B^* B^{-1})(B^* B^{-1})^*$. For example $C(B^*B)^{-1}C=(B^*B)^{-1}-a^2 I$. The analytic Hardy kernel of $A$ is exactly the range of $\Theta$, since both the first block of $\Theta$ and the second block of $A$ have analytic polynomial inverses for each $n$.

There is an absolute $d>0$ with

<a id="equation-a-noncommuting-complex-with-harmonic-transport-the-analytic-complex-3"></a>

$$
\|\Theta(z)u\|\ge d\|u\|,\qquad
            \|A(z)^*u\|\ge d\|u\|\qquad (|z|\le1).
\tag{40.1.35}
$$

 To see this put $J=I-B$. The entries of $J$ are nonnegative, strictly upper triangular with all row and column sums at most one by the binomial coefficients. For $|z|=r$ and $j>i$ the difference $2^j-2^i$ is at least $2^j/2$, giving

$$
\|E^{-1} J E u\|\le \||E|^{1/2}u\|
$$

 by entrywise domination and the Schur estimate. The same bound holds for $(E J^* E^{-1})^*$ by conjugation of the variable. For a unit $u$, if this right side is at most $1/2$, the blocks involving $aB$ or $aB^*$ give lower bounds $a/2$ or $a/(2c)$. Else $\|E u\|\ge 1/4$. For every $M$ with $\Re M\ge\tfrac12 I$, the norm of $E M E u$ is at least $\tfrac12\|E u\|^2$, by removing the diagonal unitary on the outside and pairing with the phase rotation of $u$ on the inside. The same estimate holds with $E^*$ on both sides. This proves [(40.1.35)](#equation-a-noncommuting-complex-with-harmonic-transport-the-analytic-complex-3), for instance with $d=1/64$ for large $n$.

<a id="part-a-noncommuting-complex-with-harmonic-transport-almost-exact-relative-extremality"></a>

#### (iii) Almost exact relative extremality

Put $X(z)=E(z)v$, an analytic unit vector on the circle. The Hardy adjoint on this vector satisfies

<a id="equation-a-noncommuting-complex-with-harmonic-transport-almost-exact-relative-extremality"></a>

$$
M_A^* X=\frac a c\binom{0}{E B v}
       =\lambda(G X+o_{H^2}(1)),\qquad
 \lambda\le\inf_{\|x\|=1}\|M_A^*x\|\le(1+o(1))\lambda.
\tag{40.1.36}
$$

 The first block in $A^*X$ is strictly anti-analytic. Use [(40.1.31)](#equation-a-noncommuting-complex-with-harmonic-transport-two-triangular-matrices) for the second block. The lower bound follows from $AG=\lambda I$. Thus the least norm of an analytic right inverse of $A$ is $(1+o(1))/\lambda$, by testing its adjoint at $X$ and using $G/\lambda$. Also the row

$$
L_0=X^* A-(M_A^*X)^*= -c^{-1}(v^* L E,0),\qquad
 H=-\lambda^{-1}L_0\Theta=N v^* B^* C E
$$

 is analytic in each case and $H(0)=0$. Uniformly on the disk $\|H-v^* E\|=o(1)$ since $NBv\to v$ in the vector norm of [(40.1.31)](#equation-a-noncommuting-complex-with-harmonic-transport-two-triangular-matrices) and $\|(I-C)v\|\to0$. This reproduces the kernel direction from the adjoint rather than prescribing it separately.

<a id="part-a-noncommuting-complex-with-harmonic-transport-a-common-anti-analytic-transport"></a>

#### (iv) A common anti-analytic transport

The harmonic extension of $\Theta^* G$ is

$$
D(z)=E(z)^* C R E(z)^* .
$$

 It has norm at most one. Uniformly on the whole disk,

<a id="equation-a-noncommuting-complex-with-harmonic-transport-a-common-anti-analytic-transport"></a>

$$
\begin{gathered}
 \sup_{\|u\|=1}\mathbb E_b
     \left(\|(D(\zeta)-D(b))u\|^2+
           \|(D(\zeta)-D(b))^*u\|^2\right)=o(1),
\end{gathered}
\tag{40.1.37}
$$

<a id="equation-a-noncommuting-complex-with-harmonic-transport-a-common-anti-analytic-transport-2"></a>

$$
\begin{gathered}
 \|\Theta D-G\|+\|D X-H^*\|+\|D^* H^*-X\|=o(1).
 \end{gathered}
\tag{40.1.38}
$$

 Here $\mathbb E_b$ denotes the Poisson mean at $b$. For [(40.1.37)](#equation-a-noncommuting-complex-with-harmonic-transport-a-common-anti-analytic-transport), first $\|CR-R\|=O(1/N)$. Indeed $\|BR\|\le C_0/N$ by [(40.1.31)](#equation-a-noncommuting-complex-with-harmonic-transport-two-triangular-matrices) and invertibility of $B^*B^{-1}$ with uniformly bounded inverse. We can therefore replace $CR$ by $R$.

Put $s=1-|b|$ and cut after the last $j$ with $s2^j\le1$, allowing empty parts. The blocks crossing the cut have small norm by [(40.1.32)](#equation-a-noncommuting-complex-with-harmonic-transport-two-triangular-matrices-2). In the low block take differences of the two diagonal factors separately. For the outside difference acting on the inside frozen vector use the row norm bound times $(\sum_{s2^j\le1}(1-|b|^{2\cdot2^j}))^{1/2}=O(1)$. For the inside difference use the column bound and Cauchy–Schwarz on $\sum_j |u_j|(1-|b|^{2\cdot2^j})^{1/2}$. This estimates the second norm over the circle by the triangle inequality. For the all-high block the mean square of the boundary value on $u$ alone is $o(1)$. Indeed discard the outer diagonal unitary, expand the square and use the maximum column norm squared times the Schur bound of

$$
(|b|^{|2^i-2^j|})_{s2^i,s2^j>1}.
$$

 The diagonal is one and the off-diagonal entries are at most $\exp(-s2^{\max(i,j)-1})$, giving an absolute row sum bound by geometric growth, with each first index counted from the cut. The mean is the center value so its variance has the same bound. Transpose and conjugate for the adjoint. This proves [(40.1.37)](#equation-a-noncommuting-complex-with-harmonic-transport-a-common-anti-analytic-transport).

On the circle $\|\Theta D-G\|\le (1+o(1))\lambda$ by [(40.1.34)](#equation-a-noncommuting-complex-with-harmonic-transport-the-analytic-complex-2), since $\Theta\Theta^*$ projects onto $\ker A$. Also $D X=E^* C R v,\ D^* H^*=E R^* C v+o(1)$ on the circle. This proves [(40.1.38)](#equation-a-noncommuting-complex-with-harmonic-transport-a-common-anti-analytic-transport-2) there by [(40.1.31)](#equation-a-noncommuting-complex-with-harmonic-transport-two-triangular-matrices). Take Poisson means. In the first product freeze $D$ at $b$ by the column part of [(40.1.37)](#equation-a-noncommuting-complex-with-harmonic-transport-a-common-anti-analytic-transport) on each unit input. In the other products use the row and column estimates by testing against unit output vectors. This proves [(40.1.38)](#equation-a-noncommuting-complex-with-harmonic-transport-a-common-anti-analytic-transport-2) throughout the disk.

Consequently the transport and predictable obstruction [(40.1.27)](#equation-a-single-harmonic-map-into-the-analytic-transport-to-later-points)–[(40.1.29)](#equation-a-single-harmonic-map-into-the-analytic-cost-of-using-analytic-choices-on) persist in this example. For the stopping calculation, the profile $\|X(b)\|^2$ is radial and increases continuously from zero to one. The vector increments are analytic martingale increments. In [(40.1.29)](#equation-a-single-harmonic-map-into-the-analytic-cost-of-using-analytic-choices-on) only the total second moment is needed, which is exactly one for $X$. The small oscillation in [(40.1.37)](#equation-a-noncommuting-complex-with-harmonic-transport-a-common-anti-analytic-transport) even permits **constant** local operator approximants $D(b)$ for the estimate [(40.1.24)](#equation-a-single-harmonic-map-into-the-analytic-uniform-estimates-on-a-common-operator) alone. We do not identify those constants with any particular kernel multipliers or assert [(40.1.26)](#equation-a-single-harmonic-map-into-the-analytic-uniform-estimates-on-a-common-operator-3).

<a id="part-a-noncommuting-complex-with-harmonic-transport-the-missing-commutation-is-quantitative"></a>

#### (v) The missing commutation is quantitative

Denote the blocks of $A$ by $A_1,A_2$. Then $\|A_2 X\|_2=o(1)$ by [(40.1.31)](#equation-a-noncommuting-complex-with-harmonic-transport-two-triangular-matrices), whereas

$$
\|A_2 A_1 X\|_2^2
   =\frac{a^2}{c^4}\int\|B^* L E^2 v\|^2dm
   =\frac{a^2}{n c^4}\|B^* L\|_{\rm HS}^2
   \ \ge\ \frac{a^2}{4c^4}.
$$

 Here the distinct circle powers are orthogonal and $L$ has minimum singular value at least $1/2$. Use the unit diagonal of $B^*$. Thus $\liminf\|[A_1,A_2]X\|_2\ge a/2$. Blocks from one scalar bidisk functional calculus commute identically. The example leaves that case undecided.

As a finite algebra check, at $\alpha=0.04$, $n=8,16,32,56,96,144$, the identities $A\Theta=0$ and $AG=\lambda I$ held to operator error below $10^{-11}$ on 22 radii with $r^{2^i}=\exp(-2^{i-1-j})$ for equally spaced $j$ from $-1$ through $n+3$. These checks used the unscaled row before division by $c$, with the right side rescaled accordingly. The measured ratio $N\|Bv\|$ was between 1 and 1.004. Fixed $\alpha$ and these sizes do not demonstrate the asymptotic regime in the proof.

<a id="proposition-stability-under-analytic-row-perturbations"></a>

### Proposition 40.1.7. Stability under analytic row perturbations (conditional)

These statements require failure of uniform inversion at fixed $m,\delta$. They do **not** require a non-strict slice estimate. The selection perturbs the parent itself. It retains any fixed gap $\delta'<\delta$ eventually after rescaling, or a gap $\delta-o(1)$. It does not establish the conclusions with exactly the starting gap. The fixed-gap reductions of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) are unchanged.

Use $A=A(\mathbb D^2)$, Euclidean norms and $\lambda(F)=1/\inf_{F Y=1}\|Y\|_\infty$. For individually gapped algebra rows $\lambda>0$. Put

$$
l=1+\log(1/\lambda),\quad
     q(\lambda)=l(1+\log l)^2\qquad(0<\lambda\le1).
$$

<a id="part-stability-under-analytic-row-perturbations-choosing-the-rows"></a>

#### (i) Choosing the rows

There are algebra rows $F$ with $\delta-o(1)\le |F|\le1$ on the **whole** closed bidisk, $\lambda=\lambda(F)\to0$, having both properties

<a id="equation-stability-under-analytic-row-perturbations-choosing-the-rows"></a>

$$
\begin{aligned}
 \liminf_{t\downarrow0}
   \frac{\lambda(F+tV)-\lambda}{t}
     &\ge -C\lambda q(\lambda)\|V\|_\infty\quad(V\in A^{1\times m}),\\
 \lambda(F+W)&\ge\lambda/2\quad
                       (\|W\|_\infty\le c/q(\lambda)).
 \end{aligned}
\tag{40.1.39}
$$

 For $W=O(\lambda)$ in supremum norm the lower bound strengthens to $(1-o(1))\lambda$, uniformly for each fixed implicit constant. Here and below $c,C>0$ may change. The first line concerns **every analytic row direction**, with no degree restriction.

Here is a direct descending construction. The function $\lambda$ is continuous on the open set of individually gapped rows. Indeed $\lambda(F+W)\ge\lambda(F)-\|W\|_\infty$ by dividing a near-minimum inverse by its new pairing when the right side is positive. Exchange the two rows for the other bound. Start at a failing sequence $F_0$ with $\lambda_0\to0$. Set $p(s)=(1+\log(1+\log(1/s)))^{-1}$, with $p'(s)=1/(s q(s))$. On the closed ball of radius $2p(\lambda_0)$ about $F_0$, use $J(F)=p(\min(\lambda(F),1))$. This ball has a positive gap for large indices.

At a current $F$, if the positive supremum of $J(F)-J(Y)-\|F-Y\|_\infty$ over the ball is nonzero, move to a $Y$ realizing at least half this supremum. Otherwise stop. The total length is at most $p(\lambda_0)$ and the positive suprema are summable. An infinite iteration has a limit in the ball, with $J(F)-J(Y)\le\|F-Y\|_\infty$ for all $Y$ by continuity. Denote the resulting row by $F_*$. It is at distance at least $p(\lambda_0)$ from the edge and $\lambda_*=\lambda(F_*)\le\lambda_0$. The derivative of $p$ proves the first inequality before rescaling. Also for $0\le u\le1/2$,

$$
p(\lambda_*)-p((1-u)\lambda_*)\ge c u/q(\lambda_*).
$$

 The required radii fit in the ball since $1/q(\lambda_*)=o(p(\lambda_0))$. This proves all the lower bounds by comparison. Rescale $F_*$ by dividing by $\max(1,\|F_*\|_\infty)=1+o(1)$. The function $\lambda$ is positively homogeneous and the two values of $q$ are comparable, proving [(40.1.39)](#equation-stability-under-analytic-row-perturbations-choosing-the-rows).

<a id="part-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the-norming-hilbert-space"></a>

#### (ii) What the variation gives in the norming Hilbert space

Take any exact norming probability $\sigma$ from [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects). Put $\mathcal H=\overline A^{L^2(\sigma)}$, with projection $P$ also acting on columns, and write $g\in\mathcal H^m$ for the normalized minimum column in that space. Thus

$$
Fg=\lambda,\quad |g|=1\ \ \sigma\text{-a.e.},\qquad
                         M_F^*1=\lambda g .
$$

 The analytic multipliers used below are bounded algebra functions, and $g$ can be approximated as closely as desired in second norm by columns $g_0\in A^m$ with $F g_0=\lambda,\ \|g_0\|_\infty\le1+o(1)$, by [(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic). For any gapped $R$, the estimate $\|M_R^* x\|\ge\lambda(R)\|x\|$ follows from its algebra inverses in this same Hilbert space.

First,

<a id="equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the"></a>

$$
\sup_{\|V\|_\infty\le1}
              \left|\int V g\,d\sigma\right|
                          \le C\lambda q(\lambda).
\tag{40.1.40}
$$

 Indeed expand the squared norm of $M_{F+tV}^*1$ to first order for $t>0$. The linear coefficient is $2\lambda\Re\int Vg\,d\sigma$. Use [(40.1.39)](#equation-stability-under-analytic-row-perturbations-choosing-the-rows), varying the phase of $V$. In particular the normalized column cannot be close to a constant unit vector on this law. The analytic dual norm in [(40.1.40)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the) need not equal the norm of the analytic projection of $\bar g$.

There is also a quadratic constraint. Uniformly for $u\in A,h\in A^m$ of any one fixed supremum bound,

<a id="equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the-2"></a>

$$
\boxed{\quad
       \|P(\bar u g+\bar h)\|_2^2
                      \ge \|P\bar u\|_2^2-o(1).\quad}
\tag{40.1.41}
$$

 Use a real $t>0$ and $x=P(1+t\bar u)$. Test the lower bound for $F+\lambda t h^t$ at $x$. After dividing the adjoint vector by $\lambda$, it equals

$$
g+t P(\bar u g+\bar h)+t^2 P(\overline{u h}).
$$

 The first part uses commutation of analytic adjoints and $M_F^*1=\lambda g$. The other parts use that the orthogonal complement of the analytic space is invariant under conjugate analytic multipliers. Expand the square. The constant terms on the two sides agree. The linear terms involving $u$ agree since $|g|=1$, and the terms pairing $g$ with $\bar h$ or $\overline{u h}$ are $o(1)$ by [(40.1.40)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the). The squared lower factor is $1-o(1)$ for fixed $t$. Thus after taking the test limit and dividing by $t^2$ the possible negative part in [(40.1.41)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the-2) is at most $O(t)$ for $0<t\le1$. Let $t\downarrow0$. This order is independent of the choices in the bounded sets.

For example put $S=\int g g^*d\sigma$. Then

<a id="equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the-3"></a>

$$
\|P\bar g\|_2^2\le1-\operatorname{tr}S^2+o(1)
                                 \le1-1/m+o(1).
\tag{40.1.42}
$$

 Use $u=g_i$ by the bounded algebra approximants and $\bar h=-\int\bar g_i g$, a constant. The right side for $\|P\bar g_i\|_2^2$ is bounded by $\int |g_i|^2-\|\int\bar g_i g\|^2+o(1)$ using contraction of $P$. Sum over the fixed number of entries. In particular [(40.1.42)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the-3) addresses an analytic Hilbert norm even without a bound for the kernel relation lift.

<a id="part-stability-under-analytic-row-perturbations-a-stronger-conclusion-for-pairs"></a>

#### (iii) A stronger conclusion for pairs

For $m=2$, **every** algebra column $g_0$ with $F g_0=\lambda,\ \|g_0\|_\infty\le2$ satisfies

<a id="equation-stability-under-analytic-row-perturbations-a-stronger-conclusion-for-pairs"></a>

$$
(g_0)_i=F D_i,\qquad \|D_i\|_\infty\le C_\delta q(\lambda)
                                                    \quad(i=1,2).
\tag{40.1.43}
$$

 This uses the two-entry holomorphic selection of [§28.8(xvi)](finite-tests-and-polynomial-relations.md#subsection-cuts-for-approximate-powers-what-a-failure-for-pairs-would-require). Here is the argument in this normalization. For $|s|<c/q(\lambda)$, put $F_s=F+s e_i^t$. Its inverse norm is at most $2/\lambda$ by [(40.1.39)](#equation-stability-under-analytic-row-perturbations-choosing-the-rows). Take $p=F^*/|F|^2$ on the closed bidisk, $p_s=p/(1+s p_i)$, $J_s=(-F_{s,2},F_{s,1})^t$. For a solution $F_sY=\lambda$ the class of $\det(p_s,Y)$ in $C(\overline{\mathbb D}^2)/A$ is independent of the solution. Indeed differences are $J_s$ times an algebra scalar by taking a determinant with an individual inverse. The class is bounded by $C_\delta$ by choosing a solution of norm at most 3, and holomorphic by local division by a perturbed pairing. Use Cauchy estimates in the quotient, lift its Taylor coefficients to representatives within twice their norms and sum on half the parameter disk. This gives a bounded holomorphic $b_s$ representing the class. Then $Y_s=\lambda p_s+J_s b_s$ is algebra-valued, bounded by $C_\delta$ on this smaller disk and satisfies $F_s Y_s=\lambda$. Differentiation gives $(Y_0)_i=-F Y'_0$, with $\|Y'_0\|\le C_\delta q(\lambda)$. Finally $g_0-Y_0=J_0 d$ with $d\in A$ of norm $O_\delta(1)$ by the lower bound on the row. This proves [(40.1.43)](#equation-stability-under-analytic-row-perturbations-a-stronger-conclusion-for-pairs) for the specified column.

In particular for **any** testing law $\nu$, any $x\in\mathcal H_\nu$, the scalar entry adjoints obey

<a id="equation-stability-under-analytic-row-perturbations-a-stronger-conclusion-for-pairs-2"></a>

$$
\left(\sum_i\|M_{(g_0)_i}^* x\|^2\right)^{1/2}
                       \le C_\delta q(\lambda)\|M_F^*x\|.
\tag{40.1.44}
$$

 In [(40.1.42)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the-3) for pairs the left side is thus at most $C_\delta\lambda^2 q(\lambda)^2$. The factor $q$ is unbounded and this does not put the inverse entries into the ideal with uniformly bounded coefficients.

<a id="part-stability-under-analytic-row-perturbations-transfer-to-regular-simultaneous-tests"></a>

#### (iv) Transfer to regular simultaneous tests

The estimates [(40.1.40)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the) and [(40.1.42)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the-3) can be retained on the regular normalized tests [(25.2.53)](stopped-histories-and-physical-laws.md#equation-minimum-adjoint-error-on-label-subspaces-a-regular-relative-normalization), with arbitrarily small additional errors for each selected old parent. For [(40.1.41)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the-2) one can retain any prescribed finite list of old $u,h$ by pullback. The assertion here is **not** [(40.1.39)](#equation-stability-under-analytic-row-perturbations-choosing-the-rows) for arbitrary perturbations after the pullback.

For clarity, approximate $g$ by $g_0$ to any required accuracy in the old second norm, with the uniform bound and inverse identity above. In [Proposition 25.2.4(iv)](stopped-histories-and-physical-laws.md#part-fourier-mass-on-algebraic-curves-both-coordinates-in-the-dual-problem) one can smooth and transfer simultaneously any finite list of additional annihilating measures. Use the same convolution in each and include their trigonometric polynomials when choosing the frequency separation. For [(40.1.40)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the) extend the functional $V\mapsto\int Vg_0d\sigma$ on algebra rows to continuous rows by Hahn–Banach. Its representing column measure $\eta$ has variation at most $C\lambda q(\lambda)$ plus the approximation error. Transfer the annihilator $g_0\sigma-\eta$. After smoothing the first norm error from $g_0 P$ is bounded by this variation plus $o(1)$ by uniform continuity at the fixed old input, where $P$ here is the smoothed probability density. Under the polynomial transfer the same first norm bound holds to arbitrary accuracy, by approximating the continuous absolute error with another trigonometric polynomial as in [(25.2.29)](stopped-histories-and-physical-laws.md#equation-fourier-mass-on-algebraic-curves-both-coordinates-in-the-dual-problem). Thus the new bound concerns **all** analytic rows on the new bidisk.

For a continuous old column $u_0$, the second norm of its analytic projection is preserved to arbitrary accuracy by such a choice. For the upper bound transfer the annihilator $(u_0-P_\sigma u_0)^*\sigma$, where $P_\sigma$ projects onto $\mathcal H^m$ (or the appropriate finite number of entries). The smoothed error after division by the smoothed probability density has second norm at most $\|P_\sigma u_0\|_2+o(1)$ by conditional Jensen and continuity of $u_0$. Transfer this estimate as in [(25.2.29)](stopped-histories-and-physical-laws.md#equation-fourier-mass-on-algebraic-curves-both-coordinates-in-the-dual-problem). For the lower bound use a fixed algebra column of unit second norm approximating the norming test for $P_\sigma u_0$, including its squared norm and pairing in the finite list of continuous functions whose integrals are retained to arbitrary precision. This proves the transfer for the finitely many norms and Gram entries used in [(40.1.41)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the-2)–[(40.1.42)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the-3). The normalization $\lambda(F\circ\Pi)/\lambda(F)$ can be made arbitrarily close to one at every old input as in [(25.2.53)](stopped-histories-and-physical-laws.md#equation-minimum-adjoint-error-on-label-subspaces-a-regular-relative-normalization). The rates above survive by choosing all errors sufficiently small at that input. For pairs the algebra identities in [(40.1.43)](#equation-stability-under-analytic-row-perturbations-a-stronger-conclusion-for-pairs) pull back directly and give [(40.1.44)](#equation-stability-under-analytic-row-perturbations-a-stronger-conclusion-for-pairs-2) on all the new laws as well.

No change of length is needed. None of these steps requires or proves a solution at the strict threshold.

<a id="proposition-phase-averaging-the-perturbed-adjoint"></a>

### Proposition 40.1.8. Phase averaging the perturbed adjoint (conditional)

Use the selected parents of [Proposition 40.1.7](#proposition-stability-under-analytic-row-perturbations) before a change of variables. Only [(40.1.39)](#equation-stability-under-analytic-row-perturbations-choosing-the-rows) and the descent inequality giving it are needed. The gap is $\delta-o(1)$ on this sequence, with no $S_z$ assumption. Write $\lambda=\lambda(F)$ and $b=\lambda q(\lambda)\to0$.

<a id="part-phase-averaging-the-perturbed-adjoint-an-estimate-on-all-weighted-analytic-vectors"></a>

#### (i) An estimate on all weighted analytic vectors

For any torus probability $\nu$, use $\mathcal H=\overline A^{L^2(\nu)}$. Write $T=M_F^*/\lambda$ on this analytic space and $J=M_h^*$ for an algebra row $h$ of norm at most one. Then for every $x\in\mathcal H,\ \|x\|\le1$, set $d_x=\|T x\|^2-\|x\|^2\ge0$. Whenever $d_x=o(1)$,

<a id="equation-phase-averaging-the-perturbed-adjoint-an-estimate-on-all-weighted-analytic"></a>

$$
\boxed{\quad
       \|T y-Jx\|^2\ \ge\
          \|y\|^2-C(b^{2/3}+\sqrt{d_x})(1+\|y\|^2)
                 \qquad (y\in\mathcal H).\quad}
\tag{40.1.45}
$$

 In particular **no** bound on $y$ or a multiplier generating it is required. The small error is uniform in the testing law.

Indeed, for $t$ on the circle of radius $r\le1$ the ratio $\lambda(F-\lambda\bar t h)/\lambda$ is at least $1-C b r$ by the comparison with $p$ in [Proposition 40.1.7(i)](#part-stability-under-analytic-row-perturbations-choosing-the-rows). Apply the adjoint bound to $x+t y$ and integrate in the phase of $t$. Analyticity in that phase gives the exact comparison

<a id="equation-phase-averaging-the-perturbed-adjoint-an-estimate-on-all-weighted-analytic-2"></a>

$$
\|Tx\|^2+r^2\|Ty-Jx\|^2+r^4\|Jy\|^2
      \ge(1-C b r)^2(\|x\|^2+r^2\|y\|^2).
\tag{40.1.46}
$$

 After division of the difference by $r^2$, the losses are bounded by $C((b/r+d_x/r^2)+(b r+r^2)\|y\|^2)$. Use $r=\max(b^{1/3},d_x^{1/4})$. This proves [(40.1.45)](#equation-phase-averaging-the-perturbed-adjoint-an-estimate-on-all-weighted-analytic).

At $x=1$ in an exact norming law, $d_x=0$. Taking $y=P\bar u$ as in [(40.1.41)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the-2) gives a quantitative version with $\bar u g-P\bar h$ after projection and row-column identification. It holds also for any $u$ in the analytic closure, since $|g|=1$ a.e. and the adjoint identity holds by approximation for each individual test. In particular the proof by averaging does not need to estimate the pairing of the second-order term with $g$.

<a id="part-phase-averaging-the-perturbed-adjoint-a-relation-lifting-obstruction"></a>

#### (ii) A relation lifting obstruction

Put

$$
\mathcal K=\ker M_F,\quad
 D=\lambda M_F^*(M_F M_F^*)^{-1},\quad P_{\mathcal K}
      \text{ the analytic column projection onto }\mathcal K .
$$

 These are defined on the same weighted spaces. The operator $D$ is a contraction and $T D^*=I-P_{\mathcal K}$. Thus [(40.1.45)](#equation-phase-averaging-the-perturbed-adjoint-an-estimate-on-all-weighted-analytic) applied to $y=D^*Jx$ gives

<a id="equation-phase-averaging-the-perturbed-adjoint-a-relation-lifting-obstruction"></a>

$$
\|D^*Jx\|^2\le
              \|P_{\mathcal K}Jx\|^2+C(b^{2/3}+\sqrt{d_x}).
\tag{40.1.47}
$$

 For any normalized algebra inverse $g_0$ with $F g_0=\lambda,\ \|g_0\|_\infty\le2$, $D=(I-P_{\mathcal K})M_{g_0}$ by the uniqueness of a solution orthogonal to $\mathcal K$. Consequently

<a id="equation-phase-averaging-the-perturbed-adjoint-a-relation-lifting-obstruction-2"></a>

$$
\|M_{h g_0}^*x\|\le
           3\|P_{\mathcal K}Jx\|+C(b^{1/3}+d_x^{1/4}).
\tag{40.1.48}
$$

 The product $h g_0$ here is scalar.

Use the second Koszul map $K_2:\mathcal H\otimes\bigwedge^2\mathbb C^m\to\mathcal H^m$ of $F$, so $K_2(e_i\wedge e_j)=F_i e_j-F_j e_i$. Let $\kappa_2(\nu)$ be the supremum, over unit vectors in $\mathcal K$, of the least Hilbert norm of a preimage under $K_2$, using zero for empty unit spheres. It is at most $1/\lambda$ by wedging with near-minimum inverses. We have

<a id="equation-phase-averaging-the-perturbed-adjoint-a-relation-lifting-obstruction-3"></a>

$$
\|P_{\mathcal K}Jx\|
                \le \kappa_2(\nu)\,\|M_F^*x\|.
\tag{40.1.49}
$$

 Indeed $K_2^*Jx$ has $ij$ component $M_{h_j}^* M_{F_i}^*x-M_{h_i}^* M_{F_j}^*x$, by commutation. The map sending a column $a$ to $(M_{h_j}^*a_i-M_{h_i}^* a_j)_{i<j}$ is a contraction by compression of exterior multiplication by $\bar h$. Test against near-minimum preimages.

Thus any nonvanishing lower bound on the left of [(40.1.48)](#equation-phase-averaging-the-perturbed-adjoint-a-relation-lifting-obstruction-2) along some sequence of $h,x,\nu$ with $d_x\to0$ forces $\kappa_2(\nu)\gtrsim1/\lambda$ there, of the same order as the full parent cost. For pairs, $\kappa_2(\nu)\le1/(\delta-o(1))$ by the pointwise column norm and surjectivity onto $\mathcal K$. The stronger [(40.1.44)](#equation-stability-under-analytic-row-perturbations-a-stronger-conclusion-for-pairs-2) already applies to pairs.

At higher length the large second cost, if it occurs, has a concrete witness. For $k=P_{\mathcal K}Jx$ with norm bounded below we have

<a id="equation-phase-averaging-the-perturbed-adjoint-a-relation-lifting-obstruction-4"></a>

$$
M_F k=0,\qquad \|K_2^*k\|\le \lambda\sqrt{1+d_x},\qquad
       \lambda\|k\|\le \|K_2^*k\|.
\tag{40.1.50}
$$

 Use $K_2^*P_{\mathcal K}=K_2^*$ and [(40.1.49)](#equation-phase-averaging-the-perturbed-adjoint-a-relation-lifting-obstruction-3)'s proof for the upper bound. The lower bound uses the lift of $k$ by wedging with an inverse. In particular for each entry $i$, the adjoint of the original row on $k_i$ need not be assumed small. The conclusion concerns the alternating array. No bound excluding [(40.1.50)](#equation-phase-averaging-the-perturbed-adjoint-a-relation-lifting-obstruction-4) for $m>2$ is obtained here.

<a id="part-phase-averaging-the-perturbed-adjoint-a-longer-identity"></a>

#### (iii) A longer identity

For $y_0,\ldots,y_N\in\mathcal H$ extend by $y_{-1}=y_{N+1}=0$. The same argument, now with $\sum t^j y_j$, yields

<a id="equation-phase-averaging-the-perturbed-adjoint-a-longer-identity"></a>

$$
\sum_{j=0}^{N+1}r^{2j}\|T y_j-Jy_{j-1}\|^2
   \ge (1-Cbr)^2\sum_{j=0}^N r^{2j}\|y_j\|^2
                              \qquad (0<r<c/b).
\tag{40.1.51}
$$

 The larger range follows from the same descent inequality, choosing the absolute constant $c$ small enough that the lower factor is positive. There is no dependence on $N$. For the recursion $y_j=D^*J y_{j-1}$ the internal errors are exactly $-P_{\mathcal K}J y_{j-1}$. One must keep the final term $r^{2N+2}\|J y_N\|^2$, or prove an estimate allowing its removal. No infinite-chain exchange is being used.

<a id="proposition-joint-tests-for-a-row-and-its-inverse"></a>

### Proposition 40.1.9. Joint tests for a row and its inverse (conditional)

The Hilbert space change of measure below works for any length. It does not need an estimate for the second Koszul map. Use the notation in [Proposition 40.1.7](#proposition-stability-under-analytic-row-perturbations). The application requires failure, with a parent gap $\delta-o(1)$ on the selected sequence. The two general inequalities in [Proposition 40.1.9(i)](#part-joint-tests-for-a-row-and-keeping-the-original-norming-probability-in-variation) and [Proposition 40.1.9(ii)](#part-joint-tests-for-a-row-and-pointwise-errors-if-proximity-to-the-original-law-is-dropped) are at an unchanged row.

<a id="part-joint-tests-for-a-row-and-keeping-the-original-norming-probability-in-variation"></a>

#### (i) Keeping the original norming probability in variation

Let $F$ be a gapped algebra row with $\|F\|_\infty\le1$, write $\lambda$ for the reciprocal inverse cost and use any exact norming probability $\sigma$ and column $g$ from [(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic)–[(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2). Suppose $L$ is **any** algebra row, of any finite length, satisfying

<a id="equation-joint-tests-for-a-row-and-its-keeping-the-original-norming-probability-in"></a>

$$
\sup_{\|Z\|_\infty\le1}\left|\int LZ\,d\sigma\right|
                     \le d .
\tag{40.1.52}
$$

 For $0<e<1$ one can find a probability $\xi$ and rows $E_F,E_L$ such that $(F-E_F)\xi,(L-E_L)\xi$ annihilate all algebra columns, and

<a id="equation-joint-tests-for-a-row-and-its-keeping-the-original-norming-probability-in-2"></a>

$$
\begin{aligned}
 \|\xi-\sigma\|_{\rm var}&\le 2\sqrt e+2e,\\
 \|E_F\|_{L^2(\xi)}&\le\lambda\sqrt{1+e},\qquad
 \|E_L\|_{L^2(\xi)}\le d\sqrt{(1+e)/e}.
 \end{aligned}
\tag{40.1.53}
$$

 The first error estimate retains the **relative** constant. If $g_0$ is an algebra column with $Fg_0=\lambda$ then

<a id="equation-joint-tests-for-a-row-and-its-keeping-the-original-norming-probability-in-3"></a>

$$
\|E_F^*/\lambda-g_0\|_{L^2(\xi)}^2
                         \le e+\|g_0\|_\infty^2-1.
\tag{40.1.54}
$$

Indeed use Hahn–Banach on continuous columns and represent the functional in [(40.1.52)](#equation-joint-tests-for-a-row-and-its-keeping-the-original-norming-probability-in) by $v\,d\eta$, where $\eta$ is a probability and $|v|\le d$ almost everywhere. Put

$$
\tau=\sigma+e\eta,\quad r=d\sigma/d\tau,\quad
  u=d\eta/d\tau,\quad x=P_{\overline A^{L^2(\tau)}}r,\quad
      \alpha=\|x\|_{L^2(\tau)}^2,\quad d\xi=|x|^2d\tau/\alpha .
$$

 Testing against 1 gives $1/(1+e)\le\alpha\le1$, and $\|x-r\|_2^2\le1-\alpha$. Thus $\||x|^2-r^2\|_{L^1(\tau)}\le2\sqrt e$. The replacement of $r^2$ by $r$ costs at most $e$, as does normalization, proving the variation estimate.

For every algebra function $a$, the projection identity gives

$$
\int a\,d\xi=\alpha^{-1}\int a x\,d\sigma .
$$

 In particular one can use the analytic vector $x$ in both annihilation identities by second norm approximation in $\tau$, since $\sigma$ and $\eta$ have bounded densities there. Set

$$
E_F=\lambda g^* r/\bar x,\qquad E_L=v u/\bar x
                           \quad(x\ne0),
$$

 using zero on $x=0$ and extending densities by zero where needed. This gives the two new identities, and the squared norms are at most $\lambda^2/\alpha,d^2/(\alpha e)$ by $r\le1,u\le1/e$. Finally $\int E_F g_0d\xi=\lambda$, proving [(40.1.54)](#equation-joint-tests-for-a-row-and-its-keeping-the-original-norming-probability-in-3).

Simply adding $e\eta$ to the old testing probability would not give the same relative bound on $E_F$. The second change of measure by the analytic projection is important here. No moment conditions or exact Haar marginals are asserted for $\xi$.

<a id="part-joint-tests-for-a-row-and-pointwise-errors-if-proximity-to-the-original-law-is-dropped"></a>

#### (ii) Pointwise errors if proximity to the original law is dropped

There is also a probability $\omega$ with simultaneous annihilation as above such that

<a id="equation-joint-tests-for-a-row-and-its-pointwise-errors-if-proximity-to-the"></a>

$$
|E_F|\le(1+e)\lambda,\qquad
             |E_L|\le (1+e)d/e \quad\omega\text{-a.e.}
\tag{40.1.55}
$$

 Take $d>0$ first. The auxiliary algebra row $R=[F,(e\lambda/d)L]$ has reciprocal cost between $\lambda$ and $(1+e)\lambda$. The first inequality uses the old inverse padded by zeros. For the second, integrate any inverse pairing for $R$ against $\sigma$, using [(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2) and [(40.1.52)](#equation-joint-tests-for-a-row-and-its-keeping-the-original-norming-probability-in). Apply [(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2) to $R$ itself and split the two blocks, undoing the scaling on the second block. For $d=0$ use the original law. This proof uses the auxiliary length only to choose a law. The two final tests are at the original $F,L$.

<a id="part-joint-tests-for-a-row-and-application-and-regularization"></a>

#### (iii) Application and regularization

Select the original parents by [(40.1.39)](#equation-stability-under-analytic-row-perturbations-choosing-the-rows), and take $g_0$ approximating $g$ with $Fg_0=\lambda$, $\|g_0\|_\infty\le1+o(1)$. The approximation error in the old second norm, and the norm excess, can be made arbitrarily small at every individual input. By [(40.1.40)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the) take $L=g_0^t$ and $d=C\lambda q(\lambda)$ in [(40.1.52)](#equation-joint-tests-for-a-row-and-its-keeping-the-original-norming-probability-in). Thus even for $m>2$ this **same** near-minimal inverse has vanishing Hilbert adjoint at 1 on a nearby law, with the rate in [(40.1.53)](#equation-joint-tests-for-a-row-and-its-keeping-the-original-norming-probability-in-2). For example take $e=(1+\log(1/\lambda))^{-1}$. The second bound is then $\lambda^{1-o(1)}$. This does not imply a small adjoint on the original law.

Moreover, without a variation claim, after a common analytic pullback we can arrange regular probabilities $\mu$ with both marginals exactly Haar and algebra columns $G$ such that, writing again $F,\lambda$ for the **new** parent and its reciprocal cost,

<a id="equation-joint-tests-for-a-row-and-its-application-and-regularization"></a>

$$
\begin{gathered}
     FG=\lambda,\qquad \|G\|_\infty=1+o(1),\\
     (F-E_F)\mu,\quad(G^t-E_G)\mu\quad
                             \text{annihilate the algebra},\\
     \|E_F\|_\infty\le(1+o(1))\lambda,\qquad
     \|E_G\|_\infty\le C\lambda q(\lambda)/e,\qquad
     e=(1+\log(1/\lambda))^{-1}.
 \end{gathered}
\tag{40.1.56}
$$

 One can impose [(25.2.53)](stopped-histories-and-physical-laws.md#equation-minimum-adjoint-error-on-label-subspaces-a-regular-relative-normalization) on both axes at the same time. We give the pointwise regularization argument separately.

<a id="part-joint-tests-for-a-row-and-a-strictly-positive-testing-density-for-an-arbitrary-row"></a>

#### (iv) A strictly positive testing density for an arbitrary row

Let $R$ be any fixed gapped algebra row. For any $t>\lambda(R)$ there is a **strictly positive trigonometric polynomial** probability density $P$ and a trigonometric polynomial annihilator $V$ of algebra columns with

<a id="equation-joint-tests-for-a-row-and-its-a-strictly-positive-testing-density-for"></a>

$$
|R-V/P|\le t\quad\text{everywhere}.
\tag{40.1.57}
$$

 In particular the infimum of these uniform bounds is exactly $\lambda(R)$, since testing any inverse supplies the opposite inequality. Neither the minimum of $P$ nor its degree is uniform.

Choose $\lambda(R)<s<t$. Put $f_Y=\Re(RY)-s|Y|$ on the torus for an algebra column $Y$. There is $a>0$ depending on $R,s$ with

<a id="equation-joint-tests-for-a-row-and-its-a-strictly-positive-testing-density-for-2"></a>

$$
\min f_Y\le -a\int|Y|\,dm_2.
\tag{40.1.58}
$$

 In fact, normalize the integral to one for nonzero $Y$. Choose $0<r<1$ so that $\|R-R(r\,\cdot)\|_\infty<(s-\lambda(R))/3$, and put $c_r=((1-r)/(1+r))^2$. Suppose $f_Y\ge-a$ on the torus. Then $d=RY+2a$ has real part at least $s|Y|+a$, also on the closed bidisk by the maximum principle applied to the scalar linear forms on the column. Its real part on the bidisk of radius $r$ is at least $s c_r$ by product Poisson integration. Consequently $Z=Y(r\,\cdot)/d(r\,\cdot)$ is an algebra column with

$$
\|Z\|_\infty\le 1/s,\qquad
   \|1-RZ\|_\infty\le 2a/(s c_r)+(s-\lambda(R))/(3s).
$$

 Choose $2a/c_r<(s-\lambda(R))/3$. Division by $RZ$ would give an inverse of norm strictly below $1/\lambda(R)$, a contradiction. This proves [(40.1.58)](#equation-joint-tests-for-a-row-and-its-a-strictly-positive-testing-density-for-2).

For small $\theta>0$ each $f_Y$ has nonpositive integral under some probability dominating $\theta m_2$: add $(1-\theta)$ times a point mass at its minimum to $\theta m_2$, using $\theta\|R\|_\infty\le(1-\theta)a$. A single such probability $\omega$ works for **all** $Y$. Indeed for any finite list of columns, each convex combination of their functions $f_Y$ is bounded above by the function at the corresponding combined column, by the triangle inequality. Convex separation in finite dimensions gives a common law for the list. Use weak compactness for all lists. Varying phase gives

$$
\left|\int RY\,d\omega\right|
                        \le s\int |Y|\,d\omega .
$$

 Hahn–Banach on $L^1(\omega)$ gives an annihilator $(R-v)\omega$ with $|v|\le s$ almost everywhere.

Convolve $\omega,(R-v)\omega$ with the same normalized nonnegative polynomial kernels $K_n$ tending uniformly to zero off every neighborhood of the identity and forming an approximate identity. For example take the product of the normalized $n$-th powers of $(1+\cos t)/2$ in the two angular coordinates. The normalizing factors grow at most polynomially by integrating on arcs of length $n^{-1/2}$. Write $P_n,V_n$ for the outputs. They are polynomials, $P_n\ge\theta$, and $V_n$ still annihilates by rotation. The $v$ term after division costs at most $s$ pointwise. The variation of $R$ under rotation costs at most its modulus of continuity on a chosen small neighborhood plus $2\|R\|_\infty\sup_{\rm outside}K_n/\theta$. Choosing the neighborhood first gives [(40.1.57)](#equation-joint-tests-for-a-row-and-its-a-strictly-positive-testing-density-for). The lower bound on the original law and the uniform **off-neighborhood** bound on the kernel are used here. An arbitrary approximate identity and a singular initial law would not by themselves prove the relative statement.

<a id="part-joint-tests-for-a-row-and-completion-of-the-simultaneous-assertion"></a>

#### (v) Completion of the simultaneous assertion

Use [(40.1.57)](#equation-joint-tests-for-a-row-and-its-a-strictly-positive-testing-density-for) for the auxiliary $R$ of [Proposition 40.1.9(ii)](#part-joint-tests-for-a-row-and-pointwise-errors-if-proximity-to-the-original-law-is-dropped) with $t=(1+2e)\lambda$ and split the blocks as in [(40.1.55)](#equation-joint-tests-for-a-row-and-its-pointwise-errors-if-proximity-to-the). The two errors satisfy [(40.1.55)](#equation-joint-tests-for-a-row-and-its-pointwise-errors-if-proximity-to-the) with $1+2e$ instead of $1+e$ and are continuous at this input. Transfer $P,V$ by the common map $\Pi$ of [Proposition 25.2.4(iv)](stopped-histories-and-physical-laws.md#part-fourier-mass-on-algebraic-curves-both-coordinates-in-the-dual-problem). The errors differ uniformly from the composed old errors by an arbitrarily small amount, since the old minimum of $P$ is positive. The new density has both marginals exactly Haar. Include the continuous combination $E_F g_0 P$ in the finite list of trigonometric approximations and separate all the corresponding nonzero frequencies from both axes. Its old integral is $\lambda$, so the two new conditional integrals with the pulled-back column are $\lambda+o(\lambda)$ uniformly. The new reciprocal cost for $F$ alone is at least the old $\lambda$ by pullback, and is at most $(1+2e+o(e))\lambda$ by the first uniform error test. Rescale the pulled-back column by the ratio of these costs. Expanding the square as in [(40.1.54)](#equation-joint-tests-for-a-row-and-its-keeping-the-original-norming-probability-in-3), conditionally on either coordinate, gives [(25.2.53)](stopped-histories-and-physical-laws.md#equation-minimum-adjoint-error-on-label-subspaces-a-regular-relative-normalization) and [(40.1.56)](#equation-joint-tests-for-a-row-and-its-application-and-regularization). One may also retain the Fourier restrictions in [(25.2.23)](stopped-histories-and-physical-laws.md#equation-fourier-mass-on-algebraic-curves-statements-2). All approximation errors are chosen at each old input before going to the next one.

The sharper conclusion in [(40.1.56)](#equation-joint-tests-for-a-row-and-its-application-and-regularization) is simultaneous **pointwise** control of both dual errors with a relative constant on the original row. It does not provide an estimate for the original unmodified norming law, nor an analytic inverse independent of the input. No slice endpoint assumption is needed.

<a id="section-minimum-columns-pair-phases-and-symmetric-powers"></a>

## 40.2. Minimum columns, pair phases and symmetric powers

A window of powers of a minimum column can be tested on its original norming probability under a constant perturbation bound. For pairs the phase of a determinant gives further commutator information. The symmetric power estimates use the selected failure hypotheses.

<a id="lemma-windowed-powers-and-poisson-sweeps-of-the-minimum-column"></a>

### Lemma 40.2.1. Windowed powers and Poisson sweeps of the minimum column (conditional)

The main estimate is on the **original** norming probability under the constant perturbation bound [(40.2.1)](#equation-windowed-powers-and-poisson-sweeps-of-the-hypotheses-and-perturbations) with $a\ge1/2$. A phase polynomial with coefficients concentrated near a high degree gives a squared bound $O_m(1/n)$ for the adjoint of the entire tensor power on every $P\bar u$, $u$ analytic in second norm, measured against $\|u\|_2$. There is no additive perturbation error. Consequently the Poisson sweep of *every* scalar analytic contraction of the $\ell$-th tensor power has a density $1+O_m(\ell^{-1/2})$ in $C^{1/2}$. For global algebra contractions, on selected failing rows the uniform error also tends to zero at **fixed** $\ell$. No slice estimate is assumed.

<a id="part-windowed-powers-and-poisson-sweeps-of-hypotheses-and-perturbations"></a>

#### (i) Hypotheses and perturbations

Use $A=A(\mathbb D^2)$, Euclidean norms, $m\ge2$ and an individually gapped row $F\in A^{1\times m}$ of supremum norm at most one on the closed bidisk. Write

$$
\lambda=\lambda(F)=(\inf_{FG=1}\|G\|_\infty)^{-1}.
$$

 Suppose $0<a\le1$ and

<a id="equation-windowed-powers-and-poisson-sweeps-of-the-hypotheses-and-perturbations"></a>

$$
\lambda(F-\lambda v^*)\ge a\lambda
                 \quad(v\in\mathbb C^m,\ |v|=1).
\tag{40.2.1}
$$

 Here $v$ is a constant column. If $\lambda<\min |F|$ on the closed bidisk then some $a(F)>0$ works, by compactness and continuity of the reciprocal cost on the gapped rows. Continuity follows by perturbing an individual inverse and dividing by the resulting pairing. The constants below are uniform for $a\ge1/2$, and otherwise may depend on $a$.

On a probability $\nu$ on the closed bidisk, put $X=\overline A^{L^2(\nu)}$, $P=P_X$ also on arrays and $T=M_F^*/\lambda$, with multiplication on $X$. Take an exact norming law as in [(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic)–[(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2) or [(4.5.13)](extremal-probabilities.md#equation-simple-norming-laws-with-many-near-optimal-exact-positivity-and-a-quantitative-obstruction)–[(4.5.14)](extremal-probabilities.md#equation-simple-norming-laws-with-many-near-optimal-exact-positivity-and-a-quantitative-obstruction-2), so that

<a id="equation-windowed-powers-and-poisson-sweeps-of-the-hypotheses-and-perturbations-2"></a>

$$
\begin{gathered}
  \left|\int FY\,d\nu\right|\le\lambda\int |Y|\,d\nu\quad (Y\in A^m),
       \qquad g=T1\in X^m,\qquad Fg=\lambda,\qquad |g|=1\quad\nu\text{-a.e.},\\
               T P\bar u=P(g\bar u)\qquad (u\in X).
 \end{gathered}
\tag{40.2.2}
$$

 Indeed $g$ is the unique second norm minimizer at pairing $\lambda$. Algebra near-minimizers converge to it in second norm by orthogonal minimization, and after dividing by their uniform norms are contractions converging to $g$. The last identity follows by commuting adjoints for algebra $u$ and passing in second norm.

Call members of $X\cap L^\infty(\nu)$ with norm at most one **local contractions**, including finite arrays with pointwise operator norm at most one. They act by multiplication on $X$, since a product with an algebra function belongs to $X$ and one can then approximate the other input. Call second norm limits of closed-bidisk algebra contractions **global limits**. They are local contractions by subsequences. Products and tensor products of compatible global limits are again global limits by telescoping. In particular $g$ is a global limit.

If uniform division fails at $m,\delta$, choose the rows of [(40.1.39)](#equation-stability-under-analytic-row-perturbations-choosing-the-rows)–[(40.1.40)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the) **before** any new pullback. They have $\delta-o(1)\le|F|\le1$ throughout the closed bidisk and $\lambda\to0$. With $l=1+\log(1/\lambda)$, $b=\lambda l(1+\log l)^2\to0$, one may use

<a id="equation-windowed-powers-and-poisson-sweeps-of-the-hypotheses-and-perturbations-3"></a>

$$
a=1-C b,\qquad
  \lambda(F-\lambda h)\ge a\lambda\quad(\|h\|_\infty\le1,\ h\in A^{1\times m}),
 \qquad
        \sup_{h\ {\rm global\ limit}}\left|\int h g\,d\nu\right|\le C b .
\tag{40.2.3}
$$

 For the first bound use the descent comparison in [Proposition 40.1.7(i)](#part-stability-under-analytic-row-perturbations-choosing-the-rows) as in [(40.1.46)](#equation-phase-averaging-the-perturbed-adjoint-an-estimate-on-all-weighted-analytic-2). A relative drop $s\le1/2$ costs at least $c s\lambda/b$ in displacement, and the same comparison excludes larger drops here. The moment estimate follows from [(40.1.40)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the) by second norm convergence. Equivalently expand the squared adjoint bound on $1$ in the direction of a phased row and use the one-sided derivative in [(40.1.39)](#equation-stability-under-analytic-row-perturbations-choosing-the-rows). Thus the bounds apply also to the closed-bidisk form of [(40.2.2)](#equation-windowed-powers-and-poisson-sweeps-of-the-hypotheses-and-perturbations-2). The choice of row is independent of the norming law, all powers and all tests.

<a id="part-windowed-powers-and-poisson-sweeps-of-the-phase-window"></a>

#### (ii) The phase window

Write $S_n(g)=(g^{\otimes n})^{\mathsf T}$, the row indexed by words. One may compress to the symmetric coordinates $\sqrt{\binom n\alpha}g^\alpha$. Under [(40.2.1)](#equation-windowed-powers-and-poisson-sweeps-of-the-hypotheses-and-perturbations)–[(40.2.2)](#equation-windowed-powers-and-poisson-sweeps-of-the-hypotheses-and-perturbations-2), for every $n\ge1$ and $u\in X$,

<a id="equation-windowed-powers-and-poisson-sweeps-of-the-the-phase-window"></a>

$$
\boxed{\quad
 a^2\|M_{S_n(g)}^*P\bar u\|^2
    =a^2\sum_{|\alpha|=n}\binom n\alpha\|P(\bar u\,\overline{g^\alpha})\|^2
     \le E_n\|u\|^2,\qquad
 E_n=\frac{m-1}{n}+C_m n^{-4/3} .\quad}
\tag{40.2.4}
$$

 Here and below $C_m$ can be increased for bounded $n$. This relative estimate is against the original, possibly unbounded analytic input. It gives no claim about division by $\|P\bar u\|$.

We prove simultaneously a version for approximate minimizers in the setting of [Proposition 40.2.3(i)](#part-decay-of-all-symmetric-powers-of-statement)–[Proposition 40.2.3(iii)](#part-decay-of-all-symmetric-powers-of-phase-averaging-on-the-chosen-rows). In this version $X$ comes from **any** probability as above, or is the space of a finite-dimensional pair of commuting contractions with its algebra calculus $M$. Replace $g$ by any algebra column $G$ with $\|G\|_\infty\le1$, $FG=c\lambda,\ 0<c\le1$. For unit $x\in X$, write $d=\|Tx\|^2-1\ge0$. Then under [(40.2.1)](#equation-windowed-powers-and-poisson-sweeps-of-the-hypotheses-and-perturbations) alone

<a id="equation-windowed-powers-and-poisson-sweeps-of-the-the-phase-window-2"></a>

$$
\boxed{\quad a\|M_{S_n(G)}^*x\|
                      \le\sqrt{E_n}+\sqrt{d+2(1-c)} .\quad}
\tag{40.2.5}
$$

 The perturbation factor is multiplicative even for unbounded degrees. We use only constant row directions in this calculation.

Write $G=g,\ x=P\bar u$ in the exact version. Let $N$ denote the ambient multiplication or the normal functional calculus of the commuting unitary dilation from [Proposition 35.1.5(iii)](singular-counts-and-inverse-moments.md#part-a-trace-bound-for-relative-spectral-dilation-and-scalar-cuts), so $M_f=P N_f|_X$. The algebra inverse bound implies $\|M_R^*x\|\ge\lambda(R)\|x\|$ for each gapped row $R$. For exact laws take $w=\bar u$ in the ambient space and $e=0$. In the approximate version take $w=x,\ e=Tx-N_G x$, so that

$$
\|e\|^2\le d+2(1-c)
$$

 by $\langle Tx,M_Gx\rangle=c$. For scalar $L=v^*G$, $|v|=1$, in both versions one has

<a id="equation-windowed-powers-and-poisson-sweeps-of-the-the-phase-window-3"></a>

$$
M_{L^j}^*x=P N_{L^j}^*w,\qquad
  T M_{L^j}^*x=P N_{L^j}^*(N_G w+e).
\tag{40.2.6}
$$

 In the exact case use [(40.2.2)](#equation-windowed-powers-and-poisson-sweeps-of-the-hypotheses-and-perturbations-2) with $uL^j$ and invariance of $X$ under $L$. In the approximate case commute the analytic adjoints first on $X$, then use compression. This avoids an invariance assumption on $X$ inside the unitary dilation.

Let $v$ be uniform on the complex unit sphere and $D_j=\binom{j+m-1}{m-1}$. Then

$$
\mathbb E |v^*z|^{2j}=|z|^{2j}/D_j,\qquad
      D_j\mathbb E\|M_{L^j}^*x\|^2=\|M_{S_j(G)}^*x\|^2=:p_j .
$$

 For example, divide an isotropic complex Gaussian column by its length. The first squared coordinate of the resulting vector has tail $(1-t)^{m-1}$ at $0\le t\le1$, by conditioning on the other independent exponential squares before normalization. Integration gives the first formula, whose coefficients in $z,\bar z$ give the second. Also $p_{j+1}\le p_j$ by applying the contractive row adjoint of the entries of $G$ to every word translate.

Take a real finitely supported sequence $\alpha_j$, $j\ge0$, with $\alpha_0=0$. Set

$$
y_j=\sqrt{D_j}\,\alpha_j M_{L^j}^*x,\qquad y_{-1}=0 .
$$

 Test [(40.2.1)](#equation-windowed-powers-and-poisson-sweeps-of-the-hypotheses-and-perturbations) on $\sum_j t^j y_j$ with row $F-\lambda\bar t v^*$ and integrate $|t|=1$ in normalized Haar measure. Parseval as in [(40.1.51)](#equation-phase-averaging-the-perturbed-adjoint-a-longer-identity), then averaging in $v$, gives

<a id="equation-windowed-powers-and-poisson-sweeps-of-the-the-phase-window-4"></a>

$$
a^2\sum_j\alpha_j^2 p_j
                   \le\sum_{j\ge1}\mathbb E\|T y_j-vy_{j-1}\|^2 .
\tag{40.2.7}
$$

 The sum includes the final difference just beyond the support. By [(40.2.6)](#equation-windowed-powers-and-poisson-sweeps-of-the-the-phase-window-3) the contribution of $e$ to the **square root** of the right side is at most $\|e\|(\sum_j\alpha_j^2)^{1/2}$, using the spherical formula and $|G|\le1$ in the normal calculus.

For the other part discard the orthogonal projection and calculate on a spectral fiber. Write $z=G$ there, $s=|z|^2\le1,\ r_j=D_{j-1}/D_j=j/(j+m-1)$. The averaged squared norm of the column

$$
\sqrt{D_j}\alpha_j\overline{(v^*z)}^j z
           -\sqrt{D_{j-1}}\alpha_{j-1}\overline{(v^*z)}^{j-1}v
$$

 is exactly

<a id="equation-windowed-powers-and-poisson-sweeps-of-the-the-phase-window-5"></a>

$$
s^{j-1}\left[
             (s\alpha_j-\sqrt{r_j}\alpha_{j-1})^2+
                           (1-r_j)\alpha_{j-1}^2\right].
\tag{40.2.8}
$$

 Indeed the cross term uses $\mathbb E|v^*z|^{2j}$. The first squared term including its weight is at most

$$
3(\alpha_j-\alpha_{j-1})^2+
                       C_m j^{-2}(\alpha_j^2+\alpha_{j-1}^2)
$$

 by $s^{j-1}(1-s)^2\le C j^{-2}$ and $1-\sqrt{r_j}\le(m-1)/j$.

For large $n$, take $k=\lfloor n^{2/3}\rfloor$ and $\alpha_j=(1-|j-(n-k)|/k)_+$. The squared sum is comparable with $k$, the squared first differences sum to $2/k$, and the nonzero differences in [(40.2.8)](#equation-windowed-powers-and-poisson-sweeps-of-the-the-phase-window-5) have $n-2k\le j\le n$. Thus

$$
\sum_{j\ge1}\text{expression in (40.2.8)}
            \le\left(\frac{m-1}{n}+O_m(n^{-4/3})\right)
                            \sum_j\alpha_j^2
$$

 uniformly in $s$, using $1-r_j=(m-1)/(j+m-1)$. Integrate against the spectral measure of $w$, take the triangle inequality for the two parts, and use $p_j\ge p_n$ on the support. This proves [(40.2.4)](#equation-windowed-powers-and-poisson-sweeps-of-the-the-phase-window) and [(40.2.5)](#equation-windowed-powers-and-poisson-sweeps-of-the-the-phase-window-2), with bounded $n$ covered by contraction.

<a id="part-windowed-powers-and-poisson-sweeps-of-a-full-scalar-sum"></a>

#### (iii) A full scalar sum

Suppose for a local row contraction $h$ of length $m$ we have

$$
\|(T-t M_h^*)y\|\ge a\|y\|
                  \quad(|t|=1,\ y\in X).
$$

 This holds for constant unit rows by [(40.2.1)](#equation-windowed-powers-and-poisson-sweeps-of-the-hypotheses-and-perturbations), and for all global limits on the selected sequence by [(40.2.3)](#equation-windowed-powers-and-poisson-sweeps-of-the-hypotheses-and-perturbations-3). For the latter take an almost everywhere convergent subsequence of uniformly bounded approximants and pass in the adjoints by dominated convergence followed by projection. Set $L=h g$. For exact laws and $u\in X$,

<a id="equation-windowed-powers-and-poisson-sweeps-of-the-a-full-scalar-sum"></a>

$$
\boxed{\quad
 a^2\sum_{j\ge0}\|P(\bar u\,\bar L^j)\|^2
 \le \|P(\bar u g)\|^2+
       \int_{\{|L|<1\}} |u|^2
                     \frac{|h|^2-|L|^2}{1-|L|^2}\,d\nu
             \le 2\|u\|^2 .\quad}
\tag{40.2.9}
$$

 Use the phase polynomial on $y_j=P(\bar u\,\bar L^j)$, $0\le j\le N$. Its $j=0$ difference is $P(\bar u g)$. Its internal differences are $P(\bar u\,\bar L^{j-1}(\bar L g-h^*))$, by [(40.2.2)](#equation-windowed-powers-and-poisson-sweeps-of-the-hypotheses-and-perturbations-2). Pointwise $|\bar L g-h^*|^2=|h|^2-|L|^2$, zero also at $|L|=1$. Removing the internal projections and summing the geometric series gives the integral above. The terminal term $\|M_h^*y_N\|^2\le\|u\|^2$ first shows the full squared sum is finite. Consequently $y_N\to0$ and this terminal term vanishes, proving [(40.2.9)](#equation-windowed-powers-and-poisson-sweeps-of-the-a-full-scalar-sum). For example if $|L|=1$ almost everywhere then for $u=1$ the sum from $j=1$ on is at most $a^{-2}-1$.

At a fixed $F$ with $\lambda<\min |F|$ one may even use [(40.2.9)](#equation-windowed-powers-and-poisson-sweeps-of-the-a-full-scalar-sum) for all local row contractions with a possibly smaller $a_F>0$. Indeed $F(z,w)-\lambda s$ has no common zero on the product of the closed bidisk with the closed Euclidean unit ball of rows $s$. In the uniform closure of the polynomials on this product every character is evaluation, by testing the coordinates and linear forms on $s$, then using density. Hence the row has an individual inverse $Y$ in this algebra by the maximal ideal theorem. Substitution $s=\bar t h$ gives a local multiplier inverse of norm at most $\|Y\|_\infty$, by uniform polynomial approximation followed by restriction almost everywhere. One may take $a_F=\min(1,(\lambda\|Y\|_\infty)^{-1})$. This argument gives no uniform control of $a_F$ along a failing sequence.

<a id="part-windowed-powers-and-poisson-sweeps-of-scalar-outputs-of-arbitrary-high-powers"></a>

#### (iv) Scalar outputs of arbitrary high powers

Return to just [(40.2.1)](#equation-windowed-powers-and-poisson-sweeps-of-the-hypotheses-and-perturbations)–[(40.2.2)](#equation-windowed-powers-and-poisson-sweeps-of-the-hypotheses-and-perturbations-2). Let $\ell\ge1$, and take **any local row contraction** $B$ of length $m^\ell$, and a local scalar contraction $H$. Use

$$
L=B g^{\otimes\ell},\qquad
      c_j(H)=\int H L^j\,d\nu,\qquad
      \mathcal C_H(z)=\int H\frac{z L}{1-z L}\,d\nu
                  =\sum_{j\ge1}c_j(H)z^j\qquad (|z|<1).
$$

 Constants below depend only on $m,a$. The function extends continuously to the closed disk and

<a id="equation-windowed-powers-and-poisson-sweeps-of-the-scalar-outputs-of-arbitrary-high-powers"></a>

$$
\boxed{\quad
      \|\mathcal C_H\|_{C^{1/2}(\mathbb T)}\le C\ell^{-1/2} .
      \quad}
\tag{40.2.10}
$$

 This includes the supremum norm. On the sequence [(40.2.3)](#equation-windowed-powers-and-poisson-sweeps-of-the-hypotheses-and-perturbations-3), if $B,H$ are global limits, then

<a id="equation-windowed-powers-and-poisson-sweeps-of-the-scalar-outputs-of-arbitrary-high-powers-2"></a>

$$
\boxed{\qquad
     \|\mathcal C_H\|_\infty
                 \le C_m \min\{\ell^{-1/2},(b/\ell)^{1/3}\}.
             \qquad}
\tag{40.2.11}
$$

 The boundary function here is the limit from inside the disk. No pointwise absolute integrability of the boundary resolvent against $\nu$ is required.

For the proof, for any $u,v\in X,\ j\ge1$, [(40.2.4)](#equation-windowed-powers-and-poisson-sweeps-of-the-the-phase-window) gives

<a id="equation-windowed-powers-and-poisson-sweeps-of-the-scalar-outputs-of-arbitrary-high-powers-3"></a>

$$
\left|\int u v L^j\,d\nu\right|
          \le \|P(\bar u\,\bar L^j)\|\,\|v\|
          \le C(\ell j)^{-1/2}\|u\|\|v\| .
\tag{40.2.12}
$$

 Indeed $L^j=S_{\ell j}(g)(B^{\otimes j})^{\mathsf T}$ and the second multiplier is a contraction. We prove a uniform dyadic Fourier estimate. For dyadic integers $N=1,2,4,\ldots$, set $k=\max(1,N/2)$ and

$$
p_{k,\theta}(z)=k^{-1/2}\sum_{r=0}^{k-1} e^{-ir\theta}z^r,
     \qquad A_k=\sup_\theta \int |p_{k,\theta}(L)|^2\,d\nu .
$$

 Use [(40.2.12)](#equation-windowed-powers-and-poisson-sweeps-of-the-scalar-outputs-of-arbitrary-high-powers-3) with $u=H p_{k,\theta}(L),\ v=p_{k,\theta}(L)$. Multiply by $e^{-ij\theta}/k$ and sum for $N\le j\le8N$. This yields

<a id="equation-windowed-powers-and-poisson-sweeps-of-the-scalar-outputs-of-arbitrary-high-powers-4"></a>

$$
\left\|\sum_s d_{s,N}c_s(H)e^{-is\theta}\right\|_\infty
       \le C(\ell N)^{-1/2} A_k,\qquad
 d_{s,N}=k^{-2}
     (1_{[0,k-1]}*1_{[0,k-1]}*1_{[N,8N]})(s)
\tag{40.2.13}
$$

 where convolution is on the integers. The weights equal one for $2N\le s\le8N$, since the first two indices always sum to at most $N$.

Choose a smooth function $\phi$ equal to one on $[0,2]$ and zero on $[4,\infty)$, and put $\psi(t)=\phi(t/2)-\phi(t)$ for $t\ge0$, extended by zero on the negative axis. Its support lies in $[2,8]$. Convolution on the circle by $\sum_s\psi(s/N)e^{-is\theta}$ has uniform $L^\infty$ operator norm. Indeed the kernel is bounded by $CN$, and two discrete differences bound it by $C/(N\theta^2)$ for $0<|\theta|\le\pi$. Thus

<a id="equation-windowed-powers-and-poisson-sweeps-of-the-scalar-outputs-of-arbitrary-high-powers-5"></a>

$$
B_N(H):=\left\|\sum_s\psi(s/N)c_s(H)e^{-is\theta}\right\|_\infty
             \le C(\ell N)^{-1/2} A_k .
\tag{40.2.14}
$$

To bound $A_k$, let $\sigma$ be the sweep of $L$, the average under $\nu$ of the Poisson probabilities at $L$, with point masses when $|L|=1$. Its positive moments are $c_j(1)$. Subharmonicity gives

$$
\int |p_{k,\theta}(L)|^2\,d\nu
       \le\int |p_{k,\theta}(\zeta)|^2\,d\sigma(\zeta).
$$

 The last integral uses only frequencies $|s|<k$. Use $\phi(s)+\sum_{M\ {\rm dyadic}}\psi(s/M)=1$ for nonnegative $s$. In this integral one can replace $d\sigma$ by the finite Fourier polynomial density relative to normalized Haar $dm_{\mathbb T}$ formed from the constant one, the positive moments with weights $\phi(s)$ for $s\ge1$, the blocks with $2M<k$, and the conjugates. Indeed the moments agree at the required frequencies. Since $\int |p_{k,\theta}|^2 dm_{\mathbb T}=1$, this gives

$$
A_k\le C_0+2\sum_{2M<k} B_M(1)
$$

 with $C_0$ absolute. In particular $B_N(1)\le C N^{-1/2}(C_0+2\sum_{M<N} B_M(1))$. The partial sums including $C_0$ are bounded by $C_0\prod_{N\ {\rm dyadic}}(1+2C N^{-1/2})<\infty$. This proves $A_k\le C$ and $B_N(H)\le C(\ell N)^{-1/2}$, without assuming a density bound at the start.

The low positive frequencies are $O(\ell^{-1/2})$ by [(40.2.12)](#equation-windowed-powers-and-poisson-sweeps-of-the-scalar-outputs-of-arbitrary-high-powers-3). Summing the smooth blocks gives a uniformly convergent series of analytic polynomials on the closed disk with the claimed coefficients. On the boundary the $N$-block has derivative bounded by $C N B_N(H)$ by the degree bound $8N$. For example apply Cauchy's estimate at radius $1/N$ about a boundary point, using the reversed polynomial to bound the growth to radius $1+1/N$ by $(1+1/N)^{8N}$. Summing the resulting differences up to $N\le1/|\theta-\theta'|$ and the supremum bounds above that scale proves [(40.2.10)](#equation-windowed-powers-and-poisson-sweeps-of-the-scalar-outputs-of-arbitrary-high-powers).

For the selected rows and global limits, $|c_j(H)|\le C b$ for every $j\ge1$, by writing $H L^j=h g$ where the residual row $h$ contracts $B$ against $\ell-1$ copies of $g$ and includes $H L^{j-1}$. Its global approximation follows by tensor products and contraction of the indicated slots. Thus $B_N(H)\le C N b$ as well. Sum the minima of these bounds and [(40.2.14)](#equation-windowed-powers-and-poisson-sweeps-of-the-scalar-outputs-of-arbitrary-high-powers-5) over dyadic $N$, splitting at $N=(\ell b^2)^{-1/3}$ when this is at least one. The low positive frequencies obey both corresponding bounds, proving [(40.2.11)](#equation-windowed-powers-and-poisson-sweeps-of-the-scalar-outputs-of-arbitrary-high-powers-2).

<a id="part-windowed-powers-and-poisson-sweeps-of-distribution-and-inverse-cost-tests"></a>

#### (v) Distribution and inverse-cost tests

The sweep $\sigma$ in [Lemma 40.2.1(iv)](#part-windowed-powers-and-poisson-sweeps-of-scalar-outputs-of-arbitrary-high-powers) has the continuous density

$$
w(\zeta)=1+2\Re\mathcal C_1(\bar\zeta)
$$

 by the equality of all Fourier moments. In particular

<a id="equation-windowed-powers-and-poisson-sweeps-of-the-distribution-and-inverse-cost-tests"></a>

$$
\boxed{\begin{gathered}
\|w-1\|_{C^{1/2}(\mathbb T)}\le C_{m,a}\ell^{-1/2}, \\
\|w-1\|_\infty\le C_m\min\{\ell^{-1/2},(b/\ell)^{1/3}\} \quad\text{in (40.2.3) for global limits } B .
\end{gathered}}
\tag{40.2.15}
$$

 Only the second bound needs [(40.2.3)](#equation-windowed-powers-and-poisson-sweeps-of-the-hypotheses-and-perturbations-3). Thus letting $\gamma=\|w-1\|_\infty$, one has $\int |p(L)|^2\,d\nu\le(1+\gamma)\|p\|_{H^2}^2$ for all disk polynomials simultaneously by subharmonicity. For any nonnegative integrable circle function, the mean of its Poisson extension at $L$, using the original circle function on $|L|=1$, is between $1-\gamma$ and $1+\gamma$ times its circle integral by the definition of the sweep. These are statements about the sweep. A constant zero $L$ also has Haar sweep.

For $|\xi|=1$ and $0<r\le1$,

<a id="equation-windowed-powers-and-poisson-sweeps-of-the-distribution-and-inverse-cost-tests-2"></a>

$$
\nu\{|1-\bar\xi L|\le r\}
                   \le \frac{4r}{2-r}(1+\gamma).
\tag{40.2.16}
$$

 Indeed the real part of $(1+zL)/(1-zL)$ at $z=(1-r)\bar\xi$ has integral at most $1+\gamma$ by [(40.2.15)](#equation-windowed-powers-and-poisson-sweeps-of-the-distribution-and-inverse-cost-tests) and the Poisson formula, and is at least $(2-r)/(4r)$ on this set. In particular for any $D$ local column contractions $Y_i$ of length $m$, including choices depending on the original law,

<a id="equation-windowed-powers-and-poisson-sweeps-of-the-distribution-and-inverse-cost-tests-3"></a>

$$
\nu\left\{\min_{1\le i\le D}|Y_i-\bar g|\le r\right\}
                       \le C_{m,a} D r .
\tag{40.2.17}
$$

 Use $L=Y_i^{\mathsf T}g$, $\ell=1$, and a union bound. For example take $Y_i=V_i^{\mathsf T} V_i g$ with constant unitary matrices $V_i$. Then $|Y_i-\bar g|=2|\Im(V_i g)|$, giving a linear small-ball estimate for proximity to each of these real subspaces. The bound works with arbitrary measurable selection among the $D$ outputs. A single atom of $g$ is impossible already at an individual parent with $\lambda<\min|F|$. The uniform version at $a\ge1/2$ would contradict any construction on the selected sequence giving a fixed positive mass at precisions $r=o(1/D)$.

There is also an improvement to the degree dependence of [(40.2.40)](#equation-decay-of-all-symmetric-powers-of-a-exact-laws-translates-and-added-generators). Use the algebra column $G$ of [(40.2.5)](#equation-windowed-powers-and-poisson-sweeps-of-the-the-phase-window-2), any rectangular algebra contraction $V$ with $m^n$ rows and any finite output length, and any $t\ge0$. Under [(40.2.1)](#equation-windowed-powers-and-poisson-sweeps-of-the-hypotheses-and-perturbations),

<a id="equation-windowed-powers-and-poisson-sweeps-of-the-distribution-and-inverse-cost-tests-4"></a>

$$
\lambda^2\le \lambda\big((F,t S_n(G)V)\big)^2
         \le\lambda^2+t^2 a^{-2}
                 \left(\sqrt{E_n}+\sqrt{2(1-c)}\right)^2 .
\tag{40.2.18}
$$

 Test the adjoint of the enlarged row on $1$ at an original exact norming law, where $d=0$, and use the old inverse for the opposite direction. Thus **any fixed amplitude** $t$ is allowed with ratio of reciprocal costs tending to one along the selected sequence, if $n\lambda^2\to\infty$ and $1-c=o(\lambda^2)$. This is before rescaling. Division by $\sqrt{1+t^2}$ to enforce the upper bound one gives a closed-bidisk gap at least $(\delta-o(1))/\sqrt{1+t^2}$ and divides the reciprocal cost by the same factor $\sqrt{1+t^2}$.

<a id="part-windowed-powers-and-poisson-sweeps-of-remaining-difficulty"></a>

#### (vi) Remaining difficulty

Neither [(40.2.4)](#equation-windowed-powers-and-poisson-sweeps-of-the-the-phase-window) nor [(40.2.5)](#equation-windowed-powers-and-poisson-sweeps-of-the-the-phase-window-2) bounds the first power by the higher ones. For example multiplication by the exact pairing to compare successive orders costs a factor $\lambda^{-1}$, and monotonicity goes the wrong way. Even [(40.2.11)](#equation-windowed-powers-and-poisson-sweeps-of-the-scalar-outputs-of-arbitrary-high-powers-2) gives smallness against uniformly bounded global limits, with no small bound here against every unit vector in the original second norm space. One possibility is to exploit the analytic relation with $F$ to obtain local contractions covering a fixed fraction of $\bar g$ at the scale excluded by [(40.2.17)](#equation-windowed-powers-and-poisson-sweeps-of-the-distribution-and-inverse-cost-tests-3), or to rule out this strategy by an example with the same perturbation constants. A measurable pointwise optimizer by itself gives no such local contraction. No contradiction or full inverse estimate has been obtained.

<a id="proposition-a-positive-commutator-test-for-the-pair-phase-and-its"></a>

### Proposition 40.2.2. A positive commutator test for the pair phase and its powers (conditional)

Assume pair failure. We work on the **exact phase law** of [Proposition 36.2.1](normal-actions-at-the-slice-threshold.md#proposition-a-norming-phase-and-its-analytic-powers-in-operator-norm). A one-sided test on a compression of the trace forces all the higher positive powers of the phase into the analytic Hilbert space up to small error. It also forces asymptotic Haar measure and identifies the limiting orthogonal projection on functions of the phase. Under the non-strict slice hypothesis, the one-sided test may exclude a space of dimension $\exp(M^A)$ for any fixed $A>0$. The trace can have its original growing norm. We do not divide by that norm.

<a id="part-a-positive-commutator-test-for-the-setup-and-statement"></a>

#### (i) Setup and statement

Use the selected algebra pairs of [(40.1.39)](#equation-stability-under-analytic-row-perturbations-choosing-the-rows), with $M\to\infty$ the infimum uniform inverse cost. Fix a gap $\delta>0$ strictly below the starting gap, so that eventually $\delta\le |F|\le1$ everywhere on the closed bidisk. The trace construction is [§33.2(i)](size-and-rank-in-finite-tests.md#subsection-trace-powers-and-probability-measures-rows-with-controlled-constant-perturbations)–[§33.2(vii)](size-and-rank-in-finite-tests.md#subsection-trace-powers-and-probability-measures-an-integral-formula-with-analytic-tests), with the limit at each individual pair as in [Proposition 36.2.1(i)](normal-actions-at-the-slice-threshold.md#part-a-norming-phase-and-its-analytic-attainment-in-the-analytic-closure). Thus $\mu$ is a probability on the torus, $H=\overline{A(\mathbb D^2)}^{L^2(\mu)}$, $P=P_H,\ Q=I-P$. We have $|h|=1,\ h\perp H$. The trace $T$ is a multiplier of $H$, $\|T\|_\infty\le\Lambda=C_\delta(1+\log M)(1+\log(1+\log M))^2$ with the constant of [Proposition 36.2.1](normal-actions-at-the-slice-threshold.md#proposition-a-norming-phase-and-its-analytic-powers-in-operator-norm) sufficiently large. Norms and projections of measurable functions below use $\mu$. Write $M_a$ for multiplication on $H$ when it is invariant, including row multiplication, and use inner products linear in the first entry.

Fix $0<\alpha<1,\ 0<b<1-\alpha$. Set

$$
E=\mathbf1_{[0,M^{-2\alpha}]}(M_F M_F^*),\qquad
 r=\lfloor b\log M/\log\Lambda\rfloor,\qquad
 q=\max_{2\le k\le r}\frac{k-1}{k}\|Q h^k\|_2,\qquad
 y_0=\tfrac12\|P\bar h\|_2 .
$$

 Only sufficiently large $M$ are used. On $EH$ define the self-adjoint operator $D_E(T)$ by

<a id="equation-a-positive-commutator-test-for-the-pair-setup-and-statement"></a>

$$
\boxed{\quad
 \langle D_E(T)x,x\rangle
       =\|E M_T x\|^2-\|M_T^*x\|^2
       =\|Q(\bar T x)\|^2-\|(I-E)M_T x\|^2 .
 \quad}
\tag{40.2.19}
$$

 The second expression follows from equality of the two uncompressed multiplication norms. With $S=E M_T^*|_{EH}$, one has $D_E(T)\le SS^*-S^*S$. The negative term in the first expression keeps the entire adjoint output.

For fixed $\theta\ge0$, take either of these hypotheses along a sequence.

- Without a slice assumption, suppose $D_E(T)\le\theta I$.

- Under $S_z(2,\delta)\le1$, fix any $A>0$ and suppose

  <a id="equation-a-positive-commutator-test-for-the-pair-setup-and-statement-2"></a>

  $$
  \dim\mathbf1_{(\theta,\infty)}(D_E(T))\, EH
                            \le n=\lfloor\exp(M^A)\rfloor .
  \tag{40.2.20}
  $$

Then

<a id="equation-a-positive-commutator-test-for-the-pair-setup-and-statement-3"></a>

$$
\boxed{\qquad
   \frac{4q^4}{1+4q^2}\le\theta+o(1),\qquad
           4y_0^4\le\theta(1-4y_0^2)+o(1).
 \qquad}
\tag{40.2.21}
$$

 In particular if $q$ is bounded below by $q_*>0$, under $S_z\le1$ the positive spectral dimension above **every** fixed $\theta<4q_*^4/(1+4q_*^2)$, $\theta\ge0$, eventually exceeds $\exp(M^A)$ for each fixed $A$. This conclusion concerns a positive part, with no cancellation against negative spectrum. [Proposition 40.2.2(iv)](#part-a-positive-commutator-test-for-the-consequences-of-small-positive-part) gives the restriction on a bounded representative of the trace acting on the singular space. [Proposition 40.2.2(v)](#part-a-positive-commutator-test-for-the-inverting-the-trace-on-the-phase-law) gives an application to inversion of the trace.

<a id="part-a-positive-commutator-test-for-the-putting-many-constraints-on-nearly-real-vectors"></a>

#### (ii) Putting many constraints on nearly real vectors

Define

$$
Jv=P\bar v,\qquad H_1v=P(\bar h\bar v),\qquad
                  C_k v=Q(h^k v)\quad(v\in H).
$$

 We record estimates from [(36.2.1)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-attainment-in-the-analytic-closure)–[(36.2.3)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities-2) in the form used here:

<a id="equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real"></a>

$$
\begin{aligned}
 &J M_T=M_T^*J=H_1/2+O(M^{-1}\Lambda^3),\qquad
                         \|M_F^*J\|\le C/M,\\
 &\|C_k M_F\|\le M^{-1}\Lambda^{k+1},\qquad
 \left\|C_{k-1}M_T-\frac{k-1}{k}C_k\right\|
                   \le 2M^{-1}\Lambda^{k+1}\quad(k\ge2).
 \end{aligned}
\tag{40.2.22}
$$

 For the first row bound, integrate $Fuv$ as $\bar h(hF)uv$, using $hF=V-R$, $V$ an analytic multiplier and $\|R\|_\infty\le C/M$. The term with $V$ integrates to zero by approximation of both inputs in second norm, since $h\perp H$. For the last bound, compare $C_{k-1}$ and $C_k$ separately with $(k-1)C_1 M_T^{k-2}$ and $k C_1 M_T^{k-1}$ using [(36.2.2)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities). In particular

<a id="equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real-2"></a>

$$
\|(I-E)J\|=\|J(I-E)\|\le C M^{\alpha-1},\qquad
   \|C_k(I-E)\|\le M^{\alpha-1}\Lambda^{k+1}.
\tag{40.2.23}
$$

 Here $J$ is symmetric antilinear. Apply the spectral bound for $M_F M_F^*$ on $I-E$ to $J$ and $C_k^*$. All these bounds apply on square sums with no dimension factor.

Under the first hypothesis take the single polynomial $v=1$, $G=0$. Under the second let $U$ be the spectral subspace in [(40.2.20)](#equation-a-positive-commutator-test-for-the-pair-setup-and-statement-2) and require polynomials $v_j$ to satisfy $EJv_j\perp U$. These are at most $n$ complex linear constraints, after conjugating the equations. Use [(39.4.12)](localization-and-domination.md#equation-factoring-every-target-through-prescribed-linear-constraints-exact-statements-2) with this space, the same in both slots, and any one probability. Choose $\gamma>0$ so small that $A\gamma<1-b$, and fix $A\gamma<\xi<1-b$. For any fixed $L>1$ the column bound there is $C_L(1+\log(1+n))^\gamma$, at most $M^\xi$ eventually. Taking $L\downarrow1$ sufficiently slowly gives, in both cases,

<a id="equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real-3"></a>

$$
1=FG+\sum_j v_j^2,\quad
      \|G\|_\infty\le M^\xi,\qquad
      \sup\sum_j|v_j|^2\le1+o(1).
\tag{40.2.24}
$$

 For the first hypothesis any $0<\xi<1-b$ works. Only the second hypothesis uses [Proposition 39.4.2](localization-and-domination.md#proposition-factoring-every-target-through-prescribed-linear-constraints-modulo-the-parent). No lower bound on the mass of a particular vector $v_j$ is required.

For the rest of the proof use the square sum convention for $v=(v_j)_j$ and other arrays. By [(40.2.22)](#equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real) at 1, $\int\sum v_j^2\,d\mu=1+o(1)$. Consequently

<a id="equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real-4"></a>

$$
\|v\|_2=1+o(1),\qquad \|\bar v-v\|_2=o(1),\qquad
       X=EJv=v+o_{L^2}(1),\qquad \|P(h X)\|_2=o(1).
\tag{40.2.25}
$$

 Indeed the last assertion uses $P(h\bar v)=0$ exactly, by testing against algebra functions times each $v_j$. The identity in [(40.2.24)](#equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real-3) also gives

<a id="equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real-5"></a>

$$
\|Q h^k\|_2\le\|C_k v\|_2+o(1)\quad(2\le k\le r),\qquad
                   \|P\bar h\|_2\le\|H_1 v\|_2+o(1).
\tag{40.2.26}
$$

 For the first inequality apply $C_k$ to [(40.2.24)](#equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real-3). The error from the column is bounded by $M^{\xi-1}\Lambda^{k+1}=o(1)$. Write the remaining term as $Q\sum_j v_j C_k v_j$ by analytic invariance and use the pointwise row bound. For the second inequality apply $H_1$ to [(40.2.24)](#equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real-3), using $\|H_1 M_F\|\le C M^{-1}\Lambda^3$ from [(36.2.3)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities-2). The sum equals $P\sum_j\bar v_j H_1 v_j$ by invariance of $H^\perp$ under conjugate polynomial multipliers.

<a id="part-a-positive-commutator-test-for-the-testing-the-defect-and-recovering-the-powers"></a>

#### (iii) Testing the defect and recovering the powers

Set $Y=M_T^*X,\ Z=E M_T X,\ y=\|Y\|,\ z=\|Z\|$. By [(40.2.19)](#equation-a-positive-commutator-test-for-the-pair-setup-and-statement) and the choice of constraints,

<a id="equation-a-positive-commutator-test-for-the-pair-testing-the-defect-and-recovering-the"></a>

$$
z^2-y^2\le\theta\|X\|^2,\qquad
       Y=\tfrac12H_1 v+o(1),\qquad
       J Z=\tfrac12 H_1 X+o(1)=Y+o(1).
\tag{40.2.27}
$$

 For the middle equation **first** remove $E$ from $EJv$ with error $O(\Lambda M^{\alpha-1})$ after multiplication, then use [(40.2.22)](#equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real). For the last equation remove $E$ next to $J$ using [(40.2.23)](#equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real-2), and use the bounded $H_1$ to replace $X$ by $v$. Thus both $y,z$ are bounded at fixed $\theta$, even if $\|T\|\to\infty$. Also $y_0\le y+o(1)$ by [(40.2.26)](#equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real-5).

Consider the inner product of $\bar Z$ and $\bar h\bar X$. Its modulus is at most $z\|P(hX)\|=o(1)$. The two analytic projections are $Y+o(1)$ and $2Y+o(1)$, respectively. The complementary inner product must cancel $2y^2$ up to $o(1)$. Cauchy–Schwarz and $|h|=1$ give

<a id="equation-a-positive-commutator-test-for-the-pair-testing-the-defect-and-recovering-the-2"></a>

$$
4y^4\le (z^2-y^2)(1-4y^2)+o(1),
       \qquad y^2(1+4z^2)\le z^2+o(1).
\tag{40.2.28}
$$

 This proves the second bound in [(40.2.21)](#equation-a-positive-commutator-test-for-the-pair-setup-and-statement-3) by monotonicity, using $y\le1/2+o(1)$. It also gives $4z^4/(1+4z^2)\le\theta+o(1)$.

For $2\le k\le r$, [(40.2.22)](#equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real)–[(40.2.23)](#equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real-2) give

$$
\frac{k-1}{k}C_k X=C_{k-1} Z+o(1).
$$

 The error is $O(M^{\alpha-1}\Lambda^{k+1})=o(1)$ uniformly. In particular no power of the compressed trace is estimated by iterating a norm bound. Equations [(40.2.25)](#equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real-4)–[(40.2.26)](#equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real-5) imply $q\le z+o(1)$. This proves [(40.2.21)](#equation-a-positive-commutator-test-for-the-pair-setup-and-statement-3).

<a id="part-a-positive-commutator-test-for-the-consequences-of-small-positive-part"></a>

#### (iv) Consequences of small positive part

Suppose the applicable hypothesis holds for every fixed $\theta>0$ eventually, with a fixed $A>0$ in the second case. Then

<a id="equation-a-positive-commutator-test-for-the-pair-consequences-of-small-positive-part"></a>

$$
\max_{2\le k\le r}\|Q h^k\|_2+
        \max_{1\le j<r}\|P\bar h^j\|_2\longrightarrow0 .
\tag{40.2.29}
$$

 Indeed for every $a\in H$ of second norm at most one,

$$
\left|\int a h^j\,d\mu\right|
       =\left|\int\bar h\, a\, Q h^{j+1}\,d\mu\right|
       \le\|Q h^{j+1}\|_2 .
$$

 The subtracted product integrates to zero by second-norm approximation of both factors. In particular the law of $h$ tends weakly to Haar measure on the circle. For every continuous $\phi$ on the circle,

<a id="equation-a-positive-commutator-test-for-the-pair-consequences-of-small-positive-part-2"></a>

$$
\|Q\phi(h)\|_2^2\ \longrightarrow\
            |\widehat\phi(1)|^2+\sum_{j<0}|\widehat\phi(j)|^2 .
\tag{40.2.30}
$$

 For trigonometric polynomials, use $Q h=h$, [(40.2.29)](#equation-a-positive-commutator-test-for-the-pair-consequences-of-small-positive-part) and convergence of the finite Gram matrices to the identity. Uniform approximation gives the continuous case. This is the projection pattern of the disk algebra with first derivative zero at zero in the example of [Proposition 36.2.1(ii)](normal-actions-at-the-slice-threshold.md#part-a-norming-phase-and-its-analytic-two-operator-identities). Unlike that example the rows here have the closed-bidisk gap and satisfy the determinant equation. The deduction is conditional and gives no construction of such rows. In particular $h$ itself remains at distance **one** from $H$.

There is a direct version for normality in the singular space of [Proposition 36.2.2(i)](normal-actions-at-the-slice-threshold.md#part-vanishing-cross-terms-for-normal-actions-which-representations-are-used). Suppose for some fixed $0\le\beta<\alpha$ one has a uniformly bounded multiplier

<a id="equation-a-positive-commutator-test-for-the-pair-consequences-of-small-positive-part-3"></a>

$$
p=T+F D+e,\qquad \|D\|_\infty\le M^\beta,\quad
                     \|e\|_\infty=o(1)
\tag{40.2.31}
$$

 with multiplier coefficients on the exact law. For any subsequence and free ultrafilter take $K=\ker (M_F^*)_{\mathcal U}$ on the Hilbert space ultraproduct of $H$ and $\pi=(M_p^*)_{\mathcal U}|_K$. Scalar multiplier commutation gives the invariance. Assume $\pi$ is normal for every such test, or just $\pi\pi^*-\pi^*\pi\le0$. Then [(40.2.29)](#equation-a-positive-commutator-test-for-the-pair-consequences-of-small-positive-part)–[(40.2.30)](#equation-a-positive-commutator-test-for-the-pair-consequences-of-small-positive-part-2) follow without a slice hypothesis.

In fact for unit $x\in EH$, both $\|E M_{p-T}x\|$ and $\|M_{p-T}^*x\|$ are at most $M^{\beta-\alpha}+\|e\|_\infty$, by $\|EM_F\|\le M^{-\alpha}$ and adjoint commutation. The fixed row length or the pointwise column bound controls the amplification. Thus $D_E(p)-D_E(T)=o(1)$ in norm, since the two terms with $p$ are bounded. The ultraproduct of $EH$ is contained in $K$. On this subspace the form of $\pi\pi^*-\pi^*\pi$ dominates the ultralimit of [(40.2.19)](#equation-a-positive-commutator-test-for-the-pair-setup-and-statement), since the projection defining $\pi^*$ is onto $K$, and the second term has no projection loss. A violation at fixed positive $\theta$ therefore contradicts the hypothesis on $\pi$. Under $S_z\le1$, if instead $q\ge q_*>0$, any fixed $0<\theta<4q_*^4/(1+4q_*^2)$ gives an infinite-dimensional positive subspace in the limit with lower bound $\theta$, by taking the ultraproduct of the spaces in [(40.2.20)](#equation-a-positive-commutator-test-for-the-pair-setup-and-statement-2) above an intermediate threshold. In particular a compact self-commutator there is impossible. This argument works on the stated law and does not use purity of a coordinate.

<a id="part-a-positive-commutator-test-for-the-inverting-the-trace-on-the-phase-law"></a>

#### (v) Inverting the trace on the phase law

Suppose $a\in H$ and on the law

<a id="equation-a-positive-commutator-test-for-the-pair-inverting-the-trace-on-the-phase"></a>

$$
T a=1+F D+e,\qquad \|a\|_2\le R,\quad
           D\in H\oplus H,\quad \|D\|_2=o(M),\quad \|e\|_2=o(1) .
\tag{40.2.32}
$$

 A uniformly bounded multiplier inverse of $T+F D_1$ with analytic $D_1$ of size $M^\beta,\ \beta<1$, is an example. By [(40.2.22)](#equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real), $\int T a\,d\mu=1+o(1)$, and testing $J M_T a$ against 1 gives $\int a h\,d\mu=2+o(1)$. Thus $y_0\ge R^{-1}-o(1)$. For $R>2$ the threshold

$$
\theta<\frac{4}{R^2(R^2-4)}
$$

 is excluded by [(40.2.21)](#equation-a-positive-commutator-test-for-the-pair-setup-and-statement-3). At $R=2$ every fixed $\theta\ge0$ is excluded and $R<2$ is impossible. At $S_z\le1$ the same exclusions hold even allowing the dimension in [(40.2.20)](#equation-a-positive-commutator-test-for-the-pair-setup-and-statement-2).

Here is a separate strengthening of the scalar $2-o(1)$ bound in [(33.2.16)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-an-integral-formula-with-analytic-tests-2)–[(33.2.18)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-an-integral-formula-with-analytic-tests-4). Without any spectral or slice hypothesis, if [(40.2.32)](#equation-a-positive-commutator-test-for-the-pair-inverting-the-trace-on-the-phase) holds with $\|D\|_2\le M^\beta$ for fixed $\beta<1$, then

<a id="equation-a-positive-commutator-test-for-the-pair-inverting-the-trace-on-the-phase-2"></a>

$$
\liminf\|a\|_\infty\ \ge\ 1+\sqrt2 .
\tag{40.2.33}
$$

 It suffices to consider a subsequence where $\|a\|_\infty\le R_1<\infty$. A bounded member of $H$ acts by multiplication on $H$, by first testing on algebra elements and using boundedness. For each fixed $j\ge1$,

$$
\int (a h)^j\,d\mu=(j+1)\int(Ta)^j\,d\mu+o(1)
                                  =j+1+o(1).
$$

 For the first equality use [(36.2.2)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities) on $a^j$. For the second expand $(Ta)^j-1=\sum_{l=0}^{j-1}T^l a^l(FD+e)$. For the $D$ terms use the first row bound in [(40.2.22)](#equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real), at cost $O_j(M^{\beta-1}\Lambda^l R_1^l)$. Here $e\in H$ by the identity. For its terms use $\|J M_T^l\|\le 1/(l+1)+o(1)$ from [(36.2.2)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities), so no rate on $\|e\|_2$ is required. For any $R_2>\max(1,R_1)$ the real part of $(R_2-u)/(R_2+u)$ is positive at $u=ah$. Integrate its uniformly convergent power series. The limiting integral equals the value of this rational function at 1 plus its derivative there, namely

$$
\frac{R_2^2-2R_2-1}{(R_2+1)^2}.
$$

 This must be nonnegative, proving [(40.2.33)](#equation-a-positive-commutator-test-for-the-pair-inverting-the-trace-on-the-phase-2).

<a id="part-a-positive-commutator-test-for-the-equality-in-the-inverse-bound"></a>

#### (vi) Equality in the inverse bound

Still assuming $\|D\|_2\le M^\beta$ with fixed $\beta<1$, suppose $\|a\|_\infty\to R_*=1+\sqrt2$. Put $x=1/R_*$, $u=ah$. Then $|a|\to R_*$ in second norm. For each continuous $\psi$ on the closed disk of radius two, with $dm$ normalized Haar measure on the unit circle,

<a id="equation-a-positive-commutator-test-for-the-pair-equality-in-the-inverse-bound"></a>

$$
\begin{aligned}
  \int\psi(xu)\,d\mu &\longrightarrow
      \int_{\mathbb T}\psi(z)f(z)\,dm(z),\qquad
              f(z)=2\Re(1-xz)^{-2}-1,\\
  \int\psi(xu)\bar h^k\,d\mu &\longrightarrow0\qquad(k=1,2).
 \end{aligned}
\tag{40.2.34}
$$

 Thus, on this hypothetical boundary of the estimate, the first two conditional moments of the phase vanish in every joint limit with the normalized product. Also $\int a^k\,d\mu\to0$ and $\int T^k\,d\mu\to0$ for $k=1,2$.

For the concentration of $|a|$, use the preceding rational test at any $R_2>R_*$. Its real part is $(R_2^2-|u|^2)/|R_2+u|^2$, bounded below by $(R_2^2-|u|^2)/(R_2+\|a\|_\infty)^2$. Let $R_2\downarrow R_*$ after passing to limits. The limiting test integral tends to zero, forcing $\int|a|^2\,d\mu\to R_*^2$ and hence concentration by the uniform upper bound. The moments in [Proposition 40.2.2(v)](#part-a-positive-commutator-test-for-the-inverting-the-trace-on-the-phase-law) now identify the limiting law on the circle by uniqueness of Fourier coefficients. They give exactly $f$, which vanishes to at least second order at $-1$.

Write $\ell$ for integration against $\mu$. Along a further subsequence let $A_k=\lim\ell(a^k)$, $B_k=\lim\overline{\ell(T^k)}$, $k=1,2$. These limits may be taken because [(36.2.2)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities) bounds the trace moments, and $B_1=0$ since $\ell(h)=0$. For the complex laws weighted by $\bar h^k$ and pushed forward by $xu$, take weak limits. Their variations are dominated by $f\,dm$. For $j\ge k$ their limiting moments at $z^j$ are

$$
x^j\lim\ell(a^k u^{j-k})=x^j(j-k+1)A_k .
$$

 The moment at $j=k-1$ vanishes by $h\perp H$. At $z^{-n}$, $n\ge0$, the limiting moments are

$$
x^n\lim\overline{\ell(a^n h^{n+k})}
          =x^n(n+k+1) B_k .
$$

 Indeed the negative powers on the limiting circle use conjugate powers before passage to the limit. For these formulas apply [(36.2.2)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities) exactly as in [Proposition 40.2.2(v)](#part-a-positive-commutator-test-for-the-inverting-the-trace-on-the-phase-law), multiplying the expansion of $(Ta)^l-1$ by $a^k$ in the first formula and by $T^k$ in the second. The latter costs a fixed extra factor $\Lambda^k$ for the row error and uses the estimate for $J M_T^{k+i}$ on each $T^{k+i} a^i e$.

The Fourier series converge absolutely. The respective complex densities are

$$
g_1(z)=A_1\frac{xz}{(z-x)^2},\qquad
    g_2(z)=A_2\frac{x^2}{(z-x)^2}
                   + B_2\frac{3-2xz}{(1-xz)^2}.
$$

 Since $|g_k|\le f$, both value and angular derivative vanish at $-1$. This gives $A_1=0$. The two rational factors of $g_2$ are nonzero at $-1$ and their logarithmic derivatives there are $2/(1+x)$ and $2x/(1+x)-2x/(3+2x)$, respectively. They differ, so $A_2=B_2=0$. The limits are independent of the subsequence, proving [(40.2.34)](#equation-a-positive-commutator-test-for-the-pair-equality-in-the-inverse-bound).

The argument leaves open both controlling [(40.2.19)](#equation-a-positive-commutator-test-for-the-pair-setup-and-statement) from above with an unrestricted moving trace and ruling out the projection pattern [(40.2.30)](#equation-a-positive-commutator-test-for-the-pair-consequences-of-small-positive-part-2) using the scalar realization. One can ask whether the estimates on powers that vanish in [(40.2.29)](#equation-a-positive-commutator-test-for-the-pair-consequences-of-small-positive-part) can be upgraded to operator estimates on the full space $H$, or whether the exact wedge identity forces a uniformly nonzero correlation in [(40.2.32)](#equation-a-positive-commutator-test-for-the-pair-inverting-the-trace-on-the-phase) or a related test. Neither uniform division nor strictness is proved.

<a id="proposition-decay-of-all-symmetric-powers-of-a-normalized-inverse-at"></a>

### Proposition 40.2.3. Decay of all symmetric powers of a normalized inverse at the bottom (conditional)

Assume failure only. The first projection estimate [(40.1.42)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the-3) extends to all symmetric powers, including degrees chosen after the parent and the reciprocal inverse cost. We give a degree-independent control of the perturbation error. The result concerns any fixed finite length and is simultaneous over testing representations.

<a id="part-decay-of-all-symmetric-powers-of-statement"></a>

#### (i) Statement

Take the selected rows $F$ of [Proposition 40.1.7](#proposition-stability-under-analytic-row-perturbations) for a fixed failing class $m,\delta$. Here $m\ge2$, $A=A(\mathbb D^2)$ is the bidisk algebra, norms are Euclidean, and $\delta-o(1)\le |F|\le1$ on the closed bidisk. The loss in the gap is retained. Write

$$
\lambda=\left(\inf_{F G=1}\|G\|_\infty\right)^{-1}\to0,\quad
  l=1+\log(1/\lambda),\qquad b=\lambda l(1+\log l)^2.
$$

 Use any algebra column $g$ of uniform norm at most one with $Fg=c\lambda$ for a constant $0<c\le1$. Values of $c$ arbitrarily close to one are possible for each individual row. For a torus probability let $X=\overline A^{L^2}$ and $M$ denote multiplication on $X$. Alternatively take any finite-dimensional pair of commuting contractions with its bidisk calculus $M$. Use the same notation for arrays of operators. For unit $x\in X$ set

$$
T=M_F^*/\lambda,\qquad d=\|Tx\|^2-1\ge0,\qquad
 D_n(x)=\sum_{|\alpha|=n}\binom n\alpha
                 \|M_{g^\alpha}^*x\|^2,\qquad a_n=\frac{m-1}{n+m-1}.
$$

 Nonnegativity follows by using algebra inverses. Each $D_n\le1$ by the contractive calculus. Uniformly for all integers $n\ge1$ and $0<r\le r_0(m)$ one has, for sufficiently late selected rows,

<a id="equation-decay-of-all-symmetric-powers-of-a-statement"></a>

$$
\boxed{\quad
 (1-C_m(r^2+b r))D_n(x)
       \le (\sqrt{a_n}+\sqrt{d+2(1-c)})^2
                      +C_m(b/r+d/r^2).\quad}
\tag{40.2.35}
$$

 Constants may also depend on the original class. In particular

<a id="equation-decay-of-all-symmetric-powers-of-a-statement-2"></a>

$$
D_n(x)\le C_m\left(1/n+b+d+1-c\right).
\tag{40.2.36}
$$

 The constant in front of $a_n$ in [(40.2.35)](#equation-decay-of-all-symmetric-powers-of-a-statement) can be made arbitrarily close to one as $d\to0,\ c\to1,\ b\to0$ at each fixed $n$. For an exact norming probability $\nu$ and the exact normalized minimum column $g_\nu$ in its analytic closure, we obtain

<a id="equation-decay-of-all-symmetric-powers-of-a-statement-3"></a>

$$
\sum_{|\alpha|=n}\binom n\alpha
        \|P_\nu\overline{g_\nu^\alpha}\|_2^2
       \le (1+C_m r^2+C_m b r)a_n+C_m b/r
\tag{40.2.37}
$$

 where $P_\nu$ is the orthogonal projection onto that closure. In particular the left side vanishes along every sequence of degrees tending to infinity. This does not assert vanishing at $n=1$. For pairs the separate estimate of [(40.1.44)](#equation-stability-under-analytic-row-perturbations-a-stronger-conclusion-for-pairs-2) is much stronger.

<a id="part-decay-of-all-symmetric-powers-of-a-bounded-family-of-polynomial-tests"></a>

#### (ii) A bounded family of polynomial tests

We use the unit sphere of $\mathbb C^m$ with rotation invariant probability. For its random unit column $v$ let $N_n=\binom{n+m-1}{m-1}$. Then

$$
\mathbb E |v^*z|^{2n}=|z|^{2n}/N_n,\qquad
     \mathbb P\{(1-|v^*w|^2)^{1/2}<u\}=u^{2m-2}
$$

 for unit $w$ and $0\le u\le1$. Indeed normalize independent standard complex Gaussians, rotate $w$ to the first coordinate and condition on the sum of the other $m-1$ independent exponential squared moduli. The tail at $t$ for the first squared coordinate is $(1-t)^{m-1}$ by their Laplace transforms. Integrate for the moment formula.

Take a maximal $n^{-1/2}$-separated list of lines $v_j$, using the distance above, equal to $\|vv^*-ww^*\|_{\rm op}$. Write $J$ for the count. The ball formula and disjoint half-radius balls give

$$
J\asymp_m n^{m-1}\asymp_m N_n,\quad
    \#\{j:\operatorname{dist}(w,v_j)\le u/\sqrt n\}
                          \le C_m(1+u)^{2m-2}.
$$

 At $n=1$ a finite maximal list also suffices. For $n\ge2$ the bounds give $\sum_j |v_j^*z|^{n-1}\le C_m$ for $|z|\le1$, by summing Gaussian decay on shells of thickness $1/\sqrt n$. The same sum at $n=1$ is bounded by the count.

Apply a common random unitary rotation to the list, retaining its notation, and take independent symmetric signs $\sigma_j$. With $u_n=N_{n-1}/N_n=n/(n+m-1)$, set

<a id="equation-decay-of-all-symmetric-powers-of-a-a-bounded-family-of-polynomial-tests"></a>

$$
\begin{aligned}
 p(z)&=\sqrt{N_n/J}\sum_j\sigma_j(v_j^*z)^n,\\
 h(z)&=u_n\sqrt{N_n/J}\sum_j\sigma_j(v_j^*z)^{n-1} v_j^* .
 \end{aligned}
\tag{40.2.38}
$$

 Here $h$ is a row. Both uniform norms on the unit ball are bounded by $C_m$ for **every** choice. Independence of the signs and the uniform marginal distribution of each line representative give

$$
\mathbb E p(z)\overline{p(w)}=(w^*z)^n,\qquad
                    \mathbb E |h(z)|^2=u_n |z|^{2n-2} .
$$

 For the first formula polarize the diagonal identity by comparing coefficients. In particular $\mathbb E\|M_{p(g)}^* x\|^2=D_n(x)$. Since $h(z)z=u_n p(z)$,

<a id="equation-decay-of-all-symmetric-powers-of-a-a-bounded-family-of-polynomial-tests-2"></a>

$$
\mathbb E\left|\overline{p(z)}z-h(z)^*\right|^2
           = t^{n-1}(t^2-2u_n t+u_n)\le a_n,\qquad t=|z|^2\le1 .
\tag{40.2.39}
$$

 At $n=1$ use convexity and $u_1\le1/2$. For $n\ge2$ the derivative has the sign of $(n+1)t^2-2n u_n t+(n-1)u_n$, nonnegative since $n^2(1-u_n)\ge1$. The maximum at one is $1-u_n$.

<a id="part-decay-of-all-symmetric-powers-of-phase-averaging-on-the-chosen-rows"></a>

#### (iii) Phase averaging on the chosen rows

For all the random rows $h(g)$, [(40.1.39)](#equation-stability-under-analytic-row-perturbations-choosing-the-rows) in its descent form gives

$$
\lambda(F-\lambda\bar t h(g))\ge\lambda(1-C_m b r),
                           \qquad |t|=r\le r_0 .
$$

 Indeed the drop $v\lambda$ for $v\le1/2$ requires displacement at least $c' v\lambda/b$ as in [Proposition 40.1.7(i)](#part-stability-under-analytic-row-perturbations-choosing-the-rows). Larger drops are excluded by the same comparison. The bound on $h$ from [(40.2.38)](#equation-decay-of-all-symmetric-powers-of-a-a-bounded-family-of-polynomial-tests) is independent of $n$. Write $J_h=M_{h(g)}^*$, $y=M_{p(g)}^*x$. Test the adjoint bound on $x+t y$ and integrate in the phase, exactly as in [(40.1.46)](#equation-phase-averaging-the-perturbed-adjoint-an-estimate-on-all-weighted-analytic-2). This gives

$$
1+d+r^2\|T y-J_h x\|^2+r^4\|J_h y\|^2
                         \ge(1-C_m b r)^2(1+r^2\|y\|^2).
$$

 The final term on the left is at most $C_m r^4\|y\|^2$. It can be absorbed after moving terms and dividing by $r^2$, with the loss in [(40.2.35)](#equation-decay-of-all-symmetric-powers-of-a-statement).

To estimate the middle term use the normal dilation $N$ of $M$. This is multiplication on the whole second norm space, or the joint unitary extension of [Proposition 35.1.5(iii)](singular-counts-and-inverse-moments.md#part-a-trace-bound-for-relative-spectral-dilation-and-scalar-cuts) for a finite commuting pair. In either case $M_a=P_X N_a|_X$ for each algebra function $a$, with the same assertion for arrays. In the larger space

$$
\|Tx-N_g x\|^2
        \le 1+d+1-2\Re\langle Tx,M_g x\rangle=d+2(1-c).
$$

 The last pairing uses $M_F M_g=c\lambda I$. Since the analytic adjoints commute,

$$
T y-J_h x=P_{X^m}\left[
    N_{p(g)}^*(Tx-N_g x)
        +(N_{p(g)}^*N_g-N_{h(g)}^*)x\right] .
$$

 Scalar operators here are amplified on the column as needed. For the first term the expected squared norm is at most $d+2(1-c)$ by $\mathbb E|p(z)|^2\le1$ and the joint spectral theorem. For the second it is at most $a_n$ by [(40.2.39)](#equation-decay-of-all-symmetric-powers-of-a-a-bounded-family-of-polynomial-tests-2). Take the triangle inequality in the probability second norm. Averaging the previous phase bound now proves [(40.2.35)](#equation-decay-of-all-symmetric-powers-of-a-statement), and a small fixed $r$ gives [(40.2.36)](#equation-decay-of-all-symmetric-powers-of-a-statement-2). There was no requirement that the representation itself be normal.

<a id="part-decay-of-all-symmetric-powers-of-exact-laws-translates-and-added-generators"></a>

#### (iv) Exact laws, translates and added generators

For fixed $F,\nu$ as in [(40.2.37)](#equation-decay-of-all-symmetric-powers-of-a-statement-3), $T1=g_\nu,\ |g_\nu|=1$ almost everywhere by the exact norming identities used in [Proposition 40.1.7(ii)](#part-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the-norming-hilbert-space). As $c\uparrow1$ through the allowed columns, $\|g-g_\nu\|_2^2\le2(1-c)$ by pairing with $T1$. For any fixed $n$, the tensor powers differ in second norm by at most $n\sqrt{2(1-c)}$, by telescoping contractions. Apply [(40.2.35)](#equation-decay-of-all-symmetric-powers-of-a-statement) with $d=0$ and take this limit. Invert the coefficient, which is at least $1/2$ after decreasing $r_0$ and discarding an initial segment. This proves [(40.2.37)](#equation-decay-of-all-symmetric-powers-of-a-statement-3). All $n$ are allowed at each retained row. No rate of convergence of the algebra approximation uniform in $n$ was used.

Write $S_n(g)$ for the algebra row with entries $\sqrt{\binom n\alpha}g^\alpha$, so $|S_n(g)|=|g|^n$. If $Q_d$ projects onto the squared spectral interval $[\lambda^2,(1+d)\lambda^2]$ of $M_F M_F^*$, [(40.2.36)](#equation-decay-of-all-symmetric-powers-of-a-statement-2) gives

$$
\|M_{S_n(g)}^*Q_d\|\le C_m(1/n+b+d+1-c)^{1/2}.
$$

 For any algebra row $a$ of norm at most one we have the same bound on the composite with $M_a^*$ inserted after the projection, by commutation and amplification. This controls the collective norm on all the translates with no division by the norm of a translate. It need not be a relative estimate on their span.

Finally append $t S_n(g) V$ to $F$ for any rectangular algebra contraction $V$ of matching size and $t\ge0$. The reciprocal inverse cost of this new row satisfies

<a id="equation-decay-of-all-symmetric-powers-of-a-exact-laws-translates-and-added-generators"></a>

$$
\lambda\ \le\ \lambda\big((F,t S_n(g)V)\big)\
    \le\big[\lambda^2+C_m t^2(1/n+b+1-c)\big]^{1/2}.
\tag{40.2.40}
$$

 Use the original inverse with zero additional entries for the first inequality. For the second apply the adjoint of the new row at $1$ on any original exact norming law. No changes to the descent sequence, nor any norming hypotheses on the enlarged row, are required. This includes a single added generator and arbitrary finite output length. For $1/n,1-c\le b$ and $t=\lambda/\sqrt b$ the two costs are comparable. Dividing the new row by $\sqrt{1+t^2}$ gives the closed upper bound one and still leaves the closed gap $\delta-o(1)$. This scale $t$ is much larger than $\lambda$ but still tends to zero.

<a id="part-decay-of-all-symmetric-powers-of-limits-of-the-calculation"></a>

#### (v) Limits of the calculation

The upper bound [(40.2.39)](#equation-decay-of-all-symmetric-powers-of-a-a-bounded-family-of-polynomial-tests-2) is attained at every unit input by this ensemble. At $n=1$, $d=0$ it recovers the dimension-only part of the bound in [(40.1.42)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the-3). The monotonicity $D_{n+1}\le D_n$ (apply the contractive row of $g_i$'s to each adjoint translate) goes in the direction that does not permit passing back from large degree to small degree. One can ask whether the analytic identity $Fg=c\lambda$ gives a better reverse comparison on these rows, or whether fixed-degree projections can instead be bounded by testing exterior products as in [Proposition 40.1.8](#proposition-phase-averaging-the-perturbed-adjoint). Direct multiplication of the identity by a lower power costs $1/(c\lambda)$ per degree and does not achieve this. The results above give no contradiction to hypothetical failure.

<a id="section-detection-of-the-first-projection"></a>

## 40.3. Detection of the first projection

For selected rows, bounded columns in the kernel detect powers of the first projection. The estimates distinguish a prescribed direction from a growing family of directions. In length three a stronger restriction on the original exact law follows from [Proposition 41.3.2](tensor-powers-and-ordered-lifts.md#proposition-a-bound-of-one-sixth-and-a-scalar-constraint-on) and [Proposition 41.3.6](tensor-powers-and-ordered-lifts.md#proposition-a-weighted-perturbation-excludes-the-scalar-extremum-in-length-three).

<a id="proposition-bounded-kernel-columns-detecting-first-powers"></a>

### Proposition 40.3.1. Bounded kernel columns detecting first powers (conditional)

Assume failure. We obtain a single bounded algebra column in the kernel of the parent with a signed estimate at every near-minimum vector. This strengthens the detection of large second Koszul costs in [(40.1.48)](#equation-phase-averaging-the-perturbed-adjoint-a-relation-lifting-obstruction-2)–[(40.1.50)](#equation-phase-averaging-the-perturbed-adjoint-a-relation-lifting-obstruction-4). A second use of the construction represents the scalar product with the normalized inverse by two kernel pairings on the original law.

<a id="part-bounded-kernel-columns-detecting-first-powers-uniform-kernel-test"></a>

#### (i) Uniform kernel test

Use the selected parents, notation, representations and dilation of [Proposition 40.2.3(i)](#part-decay-of-all-symmetric-powers-of-statement), [Proposition 40.2.3(iii)](#part-decay-of-all-symmetric-powers-of-phase-averaging-on-the-chosen-rows). Thus $F$ has closed bidisk gap $\delta-o(1)$, upper bound one, fixed length $m$, reciprocal algebra inverse cost $\lambda\to0$, descent parameter $b=\lambda l(1+\log l)^2$, $l=1+\log(1/\lambda)$. Take an algebra column $g$ of norm at most one with $Fg=c\lambda$ where $1/2\le c\le1$, and any algebra row $h$ of norm at most one of the matching length.

There are absolute $r_0,\kappa>0$ and a class constant $C$ such that for every $0<r\le r_0$ there is an algebra column $K=K_r$ with

$$
FK=0,\qquad \|K\|_\infty\le1+2r
$$

 and, for every probability on the torus with analytic closure $X$ or finite commuting contraction pair, the operator inequality

<a id="equation-bounded-kernel-columns-detecting-first-powers-uniform-kernel-test"></a>

$$
\boxed{
  \Re M_{hK}+\kappa r M_{hg} M_{hg}^*
      \ \le\ C b I+\frac{C}{r}\left[
          M_F M_F^*/\lambda^2-I+2(1-c)I\right].}
\tag{40.3.1}
$$

 Here $\Re A=(A+A^*)/2$. All choices of the column precede the testing spaces, and the inequalities hold for sufficiently late selected parents. For example sum with $h=e_i^t$ to get one matrix of bounded kernel columns whose trace has negative real part controlling the entire first projection up to the stated errors.

Write $N$ for the joint unitary dilation calculus, so $M_a=P_X N_a|_X$, including on all arrays. For unit $x\in X$ write $\tau(a)=\langle M_a x,x\rangle$, linear in the first entry. Also integrate nonanalytic functions in the vector spectral measure of $x$ under this dilation, with notation $\tau$. In a weighted space this is just the law times $|x|^2$. Put

$$
T=M_F^*/\lambda,\qquad e^2=\|Tx\|^2-1+2(1-c),\qquad
  D=\|M_{hg}^*x\|^2 .
$$

 Use $\|Tx-N_g x\|\le e$, which follows from $M_F M_g=c\lambda I$. For any analytic column $Y$,

<a id="equation-bounded-kernel-columns-detecting-first-powers-uniform-kernel-test-2"></a>

$$
\|M_Y^* Tx\|\le\|N_Y x\|+e\|Y\|_\infty.
\tag{40.3.2}
$$

 Indeed compress $N_Y^*$ and use $|Y^* g|\le |Y|$ in the dilation.

<a id="part-bounded-kernel-columns-detecting-first-powers-four-perturbed-inverses"></a>

#### (ii) Four perturbed inverses

For $\theta\in\{1,i,-1,-i\}$, take algebra contractions $G(\theta)$ solving

$$
(F-\lambda r\theta h)G(\theta)=a\lambda,\qquad a=1-C_0 b r .
$$

 Use the descent comparison in [Proposition 40.1.7(i)](#part-stability-under-analytic-row-perturbations-choosing-the-rows) with a strict slack in $C_0$, so exact minimizing algebra columns are unnecessary. Write $G_j=\mathbb E_\theta\bar\theta^jG(\theta)$, with indices modulo four, and set

$$
W=G_1/r,\qquad V=G_{-1}/r,\qquad
       K=G_{-1}-(r/c)g h G_{-2}.
$$

 Thus $FW=\lambda hG_0$, $FV=\lambda hG_{-2}$, and $K$ has the asserted norm and kernel identity. Define

$$
E=r^{-2}\mathbb E_\theta\|N_{G(\theta)-g}x\|^2 .
$$

 In particular the dilation norms on $x$ of $W,V,(G_0-g)/r,G_{-2}/r$ are each bounded by $\sqrt E$. Since $M_W^*Tx=M_{hG_0}^*x$, by [(40.3.2)](#equation-bounded-kernel-columns-detecting-first-powers-uniform-kernel-test-2) and $\|N_{G_0-g}x\|\le r\sqrt E$ we have

<a id="equation-bounded-kernel-columns-detecting-first-powers-four-perturbed-inverses"></a>

$$
\sqrt D\le(1+r)\sqrt E+e/r.
\tag{40.3.3}
$$

 The bound on the difference of the scalar adjoints uses compression of $N_{h(G_0-g)}^*$.

By the square triangle bound through $Tx$,

$$
\begin{aligned}
 r^2 E
   &\le 2\mathbb E_\theta\|N_{G(\theta)}x-Tx\|^2+2e^2\\
   &\le 4(1-a)-4r\Re\tau(hG_{-1})+4e^2.
\end{aligned}
$$

 Indeed the mean pairing with $Tx$ is $a+r\tau(hG_{-1})$. Finally

$$
\left|\tau(hG_{-1})-\tau(hK)\right|
       \le 2r\|M_{hg}^*x\|\cdot\|M_{hG_{-2}}x\|
       \le 2r^2\sqrt{DE}.
$$

 Consequently

$$
E+(4/r)\Re\tau(hK)
      \le C b/r+4 e^2/r^2+8r\sqrt{DE}.
$$

 By [(40.3.3)](#equation-bounded-kernel-columns-detecting-first-powers-four-perturbed-inverses), for a sufficiently small absolute $r_0$, the last term costs at most $E/2+C e^2/r^2$. Apply [(40.3.3)](#equation-bounded-kernel-columns-detecting-first-powers-four-perturbed-inverses) again and multiply by $r/4$ to get [(40.3.1)](#equation-bounded-kernel-columns-detecting-first-powers-uniform-kernel-test). Independently, since $|\tau(hG_{-1})|\le r\sqrt E$, we have

<a id="equation-bounded-kernel-columns-detecting-first-powers-four-perturbed-inverses-2"></a>

$$
E\le C(1+b/r+e^2/r^2).
\tag{40.3.4}
$$

<a id="part-bounded-kernel-columns-detecting-first-powers-consequences-for-bounded-relations"></a>

#### (iii) Consequences for bounded relations

Write

$$
A_h(x)=\sup_{FZ=0,\ \|Z\|_\infty\le1}|\tau(hZ)|
$$

 over algebra columns. At fixed $r=r_0$, [(40.3.1)](#equation-bounded-kernel-columns-detecting-first-powers-uniform-kernel-test) gives

<a id="equation-bounded-kernel-columns-detecting-first-powers-consequences-for-bounded-relations"></a>

$$
\|M_{hg}^*x\|^2\le C(A_h(x)+b+e^2).
\tag{40.3.5}
$$

 For the exact norming laws $\nu$ of [Proposition 40.1.7](#proposition-stability-under-analytic-row-perturbations) and $x=1$, pass at each individual row to $c\uparrow1$ and $g\to g_\nu$ in second norm as in [Proposition 40.2.3(iv)](#part-decay-of-all-symmetric-powers-of-exact-laws-translates-and-added-generators). The right side uses **only bounded algebra relations**, on exactly the same law. The particular columns in [(40.3.1)](#equation-bounded-kernel-columns-detecting-first-powers-uniform-kernel-test) can move as $c\uparrow1$, so [(40.3.5)](#equation-bounded-kernel-columns-detecting-first-powers-consequences-for-bounded-relations) uses the supremum.

In particular let $b+e^2\to0$ while $D$ is bounded below by a positive constant. The explicit $K$ from [(40.3.1)](#equation-bounded-kernel-columns-detecting-first-powers-uniform-kernel-test) then has $-\Re\tau(hK)$ bounded below. Every lift of $M_K x$ through the second Koszul map of $M_F$ requires norm at least $c'/\lambda$ with $c'>0$ depending on this lower bound. Indeed test against $M_h^*x$. The adjoint of the Koszul map on that vector has norm at most $\|M_F^*x\|$ by alternating multiplication as in [Proposition 40.1.8](#proposition-phase-averaging-the-perturbed-adjoint). In the dilation setting this uses commutation of scalar algebra adjoints followed by compression of exterior multiplication by $\bar h$. The same lower bound applies to every lift up to an error of sufficiently small fixed norm. A lift of norm at most $(1+2r)/\lambda$ exists by wedging with algebra inverses and taking the minimum in the Hilbert space.

For $m=2$ every bounded relation is a multiple of $(-F_2,F_1)^t$ at cost at most its norm divided by the gap, by dividing locally on the nonzero charts. Thus $A_h(x)\le C_\delta\lambda\|Tx\|$. For general $m$, every determinant

$$
\det[Z_1,\ldots,Z_{m-1},H]
$$

 with contractive algebra columns and $FZ_j=0$ is $aFH$ with algebra scalar $\|a\|_\infty\le1/(\delta-o(1))$. The alternating row in the last slot either vanishes or spans the annihilator of $\ker F$ pointwise. Again divide on the nonzero charts and use Hadamard's bound. In particular every maximal possible minor of a bounded matrix of kernel columns has moment $O_{m,\delta}(\lambda\|Tx\|)$ at bounded entry norm. This determinant argument alone does not control a first minor for $m>2$.

<a id="part-bounded-kernel-columns-detecting-first-powers-two-kernel-columns-approximating-the-scalar-product"></a>

#### (iv) Two kernel columns approximating the scalar product

Let $0<\rho$ be sufficiently small, $b\le\rho$, $1-c\le\rho^2/4$. There are algebra columns $U,Z$, depending on $F,g,h,\rho$, such that

<a id="equation-bounded-kernel-columns-detecting-first-powers-two-kernel-columns-approximating-the-scalar"></a>

$$
\begin{gathered}
 FU=FZ=0,\qquad \|U\|_\infty+\|Z\|_\infty\le C/\rho ,\\
 \|U\|_{2,\tau}+\|Z\|_{2,\tau}\le C,\qquad
 \left\|hg+g^*U+ Z^*g\right\|_{2,\tau}
                      \le C/\sqrt{\log(1/\rho)}
                          \quad(e\le\rho).
 \end{gathered}
\tag{40.3.6}
$$

 The second line is simultaneous on the listed class of near-minimum tests. Additionally

<a id="equation-bounded-kernel-columns-detecting-first-powers-two-kernel-columns-approximating-the-scalar-2"></a>

$$
\|M_{hg}^*x+P_X N_g^* N_Z x\|
                       \le C/\sqrt{\log(1/\rho)}
                          \quad(e\le\rho).
\tag{40.3.7}
$$

Use dyadic $\rho^{1/2}\le r\le\rho^{1/4}$, $J\asymp\log(1/\rho)$ choices. For each,

$$
U_r=W-g hG_0/c,\qquad Z_r=K_r/r=V-g hG_{-2}/c .
$$

 These are exact kernel columns with norms $O(1/r)$, bounded in the second norm of $\tau$ by [(40.3.4)](#equation-bounded-kernel-columns-detecting-first-powers-four-perturbed-inverses-2). Put

$$
L_r=(2/r)\mathbb E_\theta
           \bar\theta\,[1-\Re(g^*G(\theta))]
              =-(g^*W+V^*g).
$$

 All bracket terms are nonnegative. Thus $\|L_r\|_\infty\le4/r$, $\|L_r\|_{1,\tau}\le C r$. For the latter, replace $N_g x$ by $Tx$ in the mean pairing, with error at most $e\le r^2$, and use $1-a\le Cbr$, $|\tau(hG_{-1})|\le r\sqrt E$. It follows that

$$
|\tau(\bar L_r L_s)|\le C\min(r/s,s/r),\qquad
       \left\|J^{-1}\sum_r L_r\right\|_{2,\tau}^2\le C/J.
$$

 The difference between $hg+g^*U_r+Z_r^*g$ and $-L_r$ is

$$
hg-\frac{|g|^2}{c}(hG_0+\overline{hG_{-2}}).
$$

 It costs $O(r)$ in second norm by [(40.3.4)](#equation-bounded-kernel-columns-detecting-first-powers-four-perturbed-inverses-2) and $0\le1-|g|^2\le1$, $\tau(1-|g|^2)\le C e^2$. The last bound uses $\|N_g x\|^2\ge c^2/\|Tx\|^2$. Average $U_r,Z_r$ to get [(40.3.6)](#equation-bounded-kernel-columns-detecting-first-powers-two-kernel-columns-approximating-the-scalar).

For [(40.3.7)](#equation-bounded-kernel-columns-detecting-first-powers-two-kernel-columns-approximating-the-scalar-2), take the complex conjugate in [(40.3.6)](#equation-bounded-kernel-columns-detecting-first-powers-two-kernel-columns-approximating-the-scalar), multiply by $x$ and compress. The term $P_X N_U^*N_g x$ has norm at most $e\|U\|_\infty$ since $M_U^*Tx=0$. The actual bound on the average column is $O(\rho^{-1/2})$, so this term is $O(\sqrt\rho)$. In the weighted space $P_X N_g^* N_Z x=M_g^* M_Z x$. For an arbitrary commuting pair [(40.3.7)](#equation-bounded-kernel-columns-detecting-first-powers-two-kernel-columns-approximating-the-scalar-2) retains the dilation expression.

For example on an exact original law take $x=1,\rho=b$ for late rows and choose $1-c\le b^2/4$. In [(40.3.6)](#equation-bounded-kernel-columns-detecting-first-powers-two-kernel-columns-approximating-the-scalar) one can replace $g$ by $g_\nu$ at additional cost $O(\sqrt b)$ using the same sharper uniform bound and the second norm approximation of [Proposition 40.2.3](#proposition-decay-of-all-symmetric-powers-of-a-normalized-inverse-at). Thus the approximation tests the product against every second norm unit vector, without a separate exceptional-set assumption. It does not automatically control products of two such vectors.

<a id="part-bounded-kernel-columns-detecting-first-powers-from-a-local-gap-to-a-global-inverse"></a>

#### (v) From a local gap to a global inverse

For added generators in [(40.2.40)](#equation-decay-of-all-symmetric-powers-of-a-exact-laws-translates-and-added-generators) there is also an algebra comparison from [(40.1.52)](#equation-joint-tests-for-a-row-and-its-keeping-the-original-norming-probability-in), [(40.1.55)](#equation-joint-tests-for-a-row-and-its-pointwise-errors-if-proximity-to-the). For each fixed row and degree, on the original exact law, $S_n(g)$ paired with a contractive algebra column has integral $O(b+\sqrt{1-c})$ by [(40.1.40)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the), extracting one copy of $g$ and bounding its remaining contraction. Indeed the symmetric tensor embeds isometrically in the full tensor power. This gives reciprocal cost at most $\lambda+C t(b+\sqrt{1-c})$ for an added block of amplitude $t$, often stronger than [(40.2.40)](#equation-decay-of-all-symmetric-powers-of-a-exact-laws-translates-and-added-generators). This comparison with a uniform budget does not recover the Hilbert estimate on every near-minimum vector.

The unresolved issue in [(40.3.5)](#equation-bounded-kernel-columns-detecting-first-powers-consequences-for-bounded-relations) is to control **bounded** syzygies at first degree. One possibility is to use a nonnegligible entry $K_i$ to eliminate $F_i$ where this entry can be inverted. The relation $F_i K_i=-\sum_{j\ne i} F_j K_j$ then leaves a shorter gapped row there. The gap is only local and neither localization of an analytic inverse nor control on its complement is supplied by the relation alone.

<a id="proposition-two-perturbations-and-the-first-projection"></a>

### Proposition 40.3.2. Two perturbations and the first projection (conditional)

Assume failure only. We use the four phases of [Proposition 40.3.1(ii)](#part-bounded-kernel-columns-detecting-first-powers-four-perturbed-inverses), [Proposition 40.3.1(iv)](#part-bounded-kernel-columns-detecting-first-powers-two-kernel-columns-approximating-the-scalar-product) twice. The second perturbation uses the **rows** of an analytic matrix assembled from the first kernel **columns**. The result lowers the bound for the first projection on every original exact norming law. Every degree at least two already has a vanishing bound on that same law. These are necessary conditions, with no contradiction to failure obtained here.

<a id="part-two-perturbations-and-the-first-projection-estimates"></a>

#### (i) Estimates

Fix $m\ge2$ and a failing class at gap $\delta>0$. Choose the parents of [(40.1.39)](#equation-stability-under-analytic-row-perturbations-choosing-the-rows)–[(40.1.40)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the) before any new pullback. Use $A=A(\mathbb D^2)$, $\delta-o(1)\le |F|\le1$ on the closed bidisk, $\lambda=(\inf_{FG=1}\|G\|_\infty)^{-1}\to0$ and

$$
l=1+\log(1/\lambda),\qquad b=\lambda l(1+\log l)^2\to0.
$$

 Take any exact norming probability $\nu$, with $X=\overline A^{L^2(\nu)}$, $P=P_X$, $J u=P\bar u$. As in [(4.4.7)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic)–[(4.4.8)](extremal-probabilities.md#equation-an-exact-norming-law-and-two-complementary-exact-attainment-in-one-weighted-analytic-2) and [Lemma 40.2.1(i)](#part-windowed-powers-and-poisson-sweeps-of-hypotheses-and-perturbations), the normalized minimizing column $g\in X^m$ satisfies

$$
|g|=1\quad\nu\text{-a.e.},\qquad Fg=\lambda,\qquad
                        M_F^*1=\lambda g .
$$

 Here $\nu$ may more generally be an exact law on the closed bidisk as in [Lemma 40.2.1](#lemma-windowed-powers-and-poisson-sweeps-of-the-minimum-column). A global contraction means a second norm limit of algebra contractions on the closed bidisk. Use operator norm pointwise for such arrays, Euclidean norms for rows and columns, and the Hilbert–Schmidt norm when summing squared entries of a matrix in $L^2(\nu)$. All integrated pairings are first-argument linear. In particular $g$ is a global contraction. Bounded members of $X$ are multipliers.

For every $n\ge2$ and every global row contraction $B$ of length $m^n$,

<a id="equation-two-perturbations-and-the-first-projection-estimates"></a>

$$
\boxed{\qquad
 \|J(Bg^{\otimes n})\|^2\le C b,\qquad
 \sum_{|\alpha|=n}\binom n\alpha\|J(g^\alpha)\|^2
                                     \le C_m b .\qquad}
\tag{40.3.8}
$$

 Constants here and below may also depend on the original class. There is no restriction on $n$ in terms of the row or $\lambda$. For the first projection,

<a id="equation-two-perturbations-and-the-first-projection-estimates-2"></a>

$$
\boxed{\qquad \limsup \|Jg\|^2
                \le \frac{24(m-2)}{24(m-2)+79} .\qquad}
\tag{40.3.9}
$$

 In particular the bound for $m=3$ is $24/103$. The first perturbation alone gives $(m-2)/m$. For pairs the quantitative [(40.1.44)](#equation-stability-under-analytic-row-perturbations-a-stronger-conclusion-for-pairs-2) is stronger. The estimates are uniform over the choices of the laws. In [(40.3.8)](#equation-two-perturbations-and-the-first-projection-estimates) the input is the constant vector $1$ for the multiplier adjoint. We retain [(40.2.4)](#equation-windowed-powers-and-poisson-sweeps-of-the-the-phase-window) for arbitrary possibly unbounded second norm inputs.

<a id="part-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic-coefficient"></a>

#### (ii) The perturbation with its exact quadratic coefficient

We supply the details needed for the coefficient in [(40.3.9)](#equation-two-perturbations-and-the-first-projection-estimates-2). For a global row contraction $h$ of length $m$, $0<r\le1/4$ and $\theta\in\{1,i,-1,-i\}$, there are global column contractions $G(\theta)$ with

<a id="equation-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic"></a>

$$
(F-\lambda r\theta h)G(\theta)=a\lambda,\qquad
                      a=1-C_0 b r .
\tag{40.3.10}
$$

 For algebra $h$, use the descent comparison of [Proposition 40.1.7(i)](#part-stability-under-analytic-row-perturbations-choosing-the-rows) as in [(40.1.46)](#equation-phase-averaging-the-perturbed-adjoint-an-estimate-on-all-weighted-analytic-2). A relative drop $s\le1/2$ requires displacement at least $c s\lambda/b$, and the same comparison excludes larger drops here. Enlarge $C_0$ for strict slack. For a global limit take weak subsequential limits of the four columns at fixed input. The set of global contractions is closed convex in second norm and therefore weakly closed. Products pass to weak limits by taking a subsequence of the rows converging almost everywhere with uniform bound, and using dominated convergence after moving the rows to a test vector. Thus [(40.3.10)](#equation-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic) holds exactly.

Write $G_j=\mathbb E_\theta\bar\theta^j G(\theta)$ with indices modulo four. Use

$$
W_r=G_1/r,\quad V_r=G_{-1}/r,\quad Z_r=V_r-g h G_{-2},\quad
 E_r=r^{-2}\mathbb E_\theta\|G(\theta)-g\|_2^2 .
$$

 In particular

$$
F W_r=\lambda h G_0,\qquad F Z_r=0 .
$$

 The pairing of $G(\theta)$ against $g$ is $a+r\theta\int hG(\theta)\,d\nu$. By the unit bounds and Parseval,

<a id="equation-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic-2"></a>

$$
\|W_r\|_2^2+\|V_r\|_2^2+
        r^{-2}(\|G_0-g\|_2^2+\|G_{-2}\|_2^2)
       = E_r
       \le 2C_0 b/r-2\Re\int h V_r\,d\nu .
\tag{40.3.11}
$$

 Thus $E_r\le C$ for $b\le r\le1/4$, by $\|V_r\|_2\le\sqrt{E_r}$. We also have

<a id="equation-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic-3"></a>

$$
P(W_r^*g)=J(hG_0),\qquad P(Z_r^*g)=0
\tag{40.3.12}
$$

 by taking multiplier adjoints at $1$, using $M_F^*1=\lambda g$.

If $hg=Bg^{\otimes n}$ for $h$ obtained by contracting $B$ against $n-1$ copies of $g$, then for $n\ge2$ the scalar $h V_r$ retains at least one $g$ factor. It can be written as a global row contraction times $g/r$, by the bound on $G_{-1}$ and tensor contraction. Use [(40.1.40)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the) as in [(40.2.3)](#equation-windowed-powers-and-poisson-sweeps-of-the-hypotheses-and-perturbations-3) to get $|\int h V_r\,d\nu|\le C b/r$. At $r=1/4$, [(40.3.11)](#equation-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic-2) and [(40.3.12)](#equation-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic-3) give

$$
\|J(hg)\|_2\le \|W_r\|_2+\|G_0-g\|_2
                          \le (1+r)\sqrt{E_r}\le C\sqrt b .
$$

 This proves the first part of [(40.3.8)](#equation-two-perturbations-and-the-first-projection-estimates). Apply it to the $m^2$ words of length two. The full squared sum over words decreases with length, since the column of the operators $M_{g_i}^*$ is a contraction. This proves the second assertion, including arbitrary moving degrees.

<a id="part-two-perturbations-and-the-first-projection-a-linearized-estimate-with-growing-directions"></a>

#### (iii) A linearized estimate with growing directions

Let $b\le\rho\to0$. Average $W_r,Z_r$ over the dyadic numbers $\rho^{1/2}\le r\le\rho^{1/4}$, calling the results $W,Z$. There are $J_0\asymp\log(1/\rho)$ numbers for sufficiently small $\rho$. In [(40.3.11)](#equation-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic-2) replacing $V_r$ by $Z_r$ costs $O(r)$ because $\|G_{-2}\|_2\le Cr$. By convexity and [(40.3.12)](#equation-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic-3) we obtain

<a id="equation-two-perturbations-and-the-first-projection-a-linearized-estimate-with-growing-directions"></a>

$$
\begin{gathered}
  FZ=0,\qquad \|W\|_2^2+\|Z\|_2^2
      \le -2\Re\int h Z\,d\nu+C\rho^{1/4},\\
  \|P(W^*g)-J(hg)\|_2\le C\rho^{1/4},\qquad P(Z^*g)=0 .
 \end{gathered}
\tag{40.3.13}
$$

 Both columns are global limits at supremum bound $C\rho^{-1/2}$. Moreover

<a id="equation-two-perturbations-and-the-first-projection-a-linearized-estimate-with-growing-directions-2"></a>

$$
\|g^*W+ Z^*g\|_2\le C/\sqrt{\log(1/\rho)} .
\tag{40.3.14}
$$

 Indeed

$$
L_r=(2/r)\mathbb E_\theta\bar\theta\,[1-\Re(g^*G(\theta))]
                            =-(g^* W_r+V_r^*g).
$$

 All bracket terms are nonnegative. Their mean integral is bounded by $1-a+r^2|\int hV_r\,d\nu|\le C r^2$ for the indicated scales. Hence $\|L_r\|_1\le C r,\ \|L_r\|_\infty\le4/r$. The absolute inner products at $r,s$ are bounded by $C\min(r/s,s/r)$, giving squared norm $O(1/J_0)$ after averaging. Replacing $V_r$ again costs $O(r)$.

For a row with global bound $M\ge1$, apply this construction at $h/M$ and multiply both outputs by $M$. The quadratic error in [(40.3.13)](#equation-two-perturbations-and-the-first-projection-a-linearized-estimate-with-growing-directions) becomes $C M^2 \rho^{1/4}$, the projection error $C M\rho^{1/4}$, and the error in [(40.3.14)](#equation-two-perturbations-and-the-first-projection-a-linearized-estimate-with-growing-directions-2) becomes $C M/\sqrt{\log(1/\rho)}$. We will take

<a id="equation-two-perturbations-and-the-first-projection-a-linearized-estimate-with-growing-directions-3"></a>

$$
\begin{array}{c|c|c}
       &\rho&M\\ \hline
   \text{first use}&(\log(1/b))^{-1/2}&1\\
   \text{second use}& b & C_m(\log(1/b))^{1/4}
 \end{array}
\tag{40.3.15}
$$

 so every error tends to zero. Whenever $\|h\|_2=O(1)$ the output second norms stay bounded by [(40.3.13)](#equation-two-perturbations-and-the-first-projection-a-linearized-estimate-with-growing-directions), even at the second use. The kernel identity there is exact.

<a id="part-two-perturbations-and-the-first-projection-the-first-matrix-and-the-two-directions-removed"></a>

#### (iv) The first matrix and the two directions removed

For an $m\times m$ analytic input $H$, apply [Proposition 40.3.2(iii)](#part-two-perturbations-and-the-first-projection-a-linearized-estimate-with-growing-directions) separately to the rows $h_i$, storing both outputs $W_i,Z_i$ as **columns** of matrices $W,Z$. Write $A_0$ for the column with entries $g^*W_i$. Below $o(1)$ in a vector or matrix identity means second norm. Equations [(40.3.13)](#equation-two-perturbations-and-the-first-projection-a-linearized-estimate-with-growing-directions)–[(40.3.14)](#equation-two-perturbations-and-the-first-projection-a-linearized-estimate-with-growing-directions-2) give

<a id="equation-two-perturbations-and-the-first-projection-the-first-matrix-and-the-two"></a>

$$
\begin{gathered}
   \|W\|_2^2+\|Z\|_2^2\le -2\Re\int\operatorname{tr}(H Z)\,d\nu+o(1),
       \qquad F Z=0,\\
   P A_0=o(1),\qquad P\bar A_0=J(Hg)+o(1),\qquad
                      g^*Z=-A_0^*+o(1).
 \end{gathered}
\tag{40.3.16}
$$

 In particular $\|W\|_2\ge\|A_0\|_2$.

First take $H=I$, with the first parameters in [(40.3.15)](#equation-two-perturbations-and-the-first-projection-a-linearized-estimate-with-growing-directions-3), and put $Y=I+Z$. Define the measurable orthogonal projection $Q=d d^*$ by

$$
d=\frac{F^*-\lambda g}{(|F|^2-\lambda^2)^{1/2}} .
$$

 This uses the preserved positive parent gap and $\lambda\to0$. In particular $Q g=0$. Every kernel matrix $K$ with $F K=0$ satisfies $\|QK\|_2\le C_\delta\lambda\|K\|_2$. Set

$$
R=Y-g(g-A_0)^*-Q .
$$

 We have $g^*R=o(1)$, $QR=o(1)$ and $P A_0=o(1)$. Since $\|W\|_2^2+\|Y\|_2^2\le m+o(1)$, orthogonal expansion gives

<a id="equation-two-perturbations-and-the-first-projection-the-first-matrix-and-the-two-2"></a>

$$
2\|A_0\|_2^2+\|R\|_2^2\le m-2+o(1).
\tag{40.3.17}
$$

 The two subtracted units come from $\|g-A_0\|_2^2=1+\|A_0\|_2^2+o(1)$ and $\|Q\|_2^2=1$. This counts the pointwise normal direction of the parent as well as the column $g$.

Let $p=\|Jg\|^2$, $y=P_{\bar X}g=\overline{Jg}$, using entrywise projection onto the conjugate space. Then

$$
\langle A_0,y\rangle=p+o(1),\qquad
     \langle A_0,g\rangle=o(1),\qquad
     \|y-pg\|^2=p(1-p).
$$

 Thus along any subsequence with $p$ tending to a positive limit, that limit is strictly less than one by boundedness of $A_0$. On such a subsequence set

$$
L=(y-pg)/(1-p),\qquad q=\|L\|^2=p/(1-p).
$$

 We have $\langle A_0,L\rangle=q+o(1)$, so $\|A_0\|^2\ge q-o(1)$. In [(40.3.17)](#equation-two-perturbations-and-the-first-projection-the-first-matrix-and-the-two-2) this gives the first bound $\limsup p\le(m-2)/m$, with the case of limit zero automatic.

<a id="part-two-perturbations-and-the-first-projection-testing-the-rows-of-the-first-matrix"></a>

#### (v) Testing the rows of the first matrix

Continue on a subsequence with positive limiting $p$. Use $H=Y$ in [(40.3.16)](#equation-two-perturbations-and-the-first-projection-the-first-matrix-and-the-two) with the second parameters in [(40.3.15)](#equation-two-perturbations-and-the-first-projection-a-linearized-estimate-with-growing-directions-3). They are admissible since $Y$ has bounded second norm and each row has global bound $C_m(\log(1/b))^{1/4}$. Denote the resulting arrays by $W',Z',A_1$. The crucial cancellation is

<a id="equation-two-perturbations-and-the-first-projection-testing-the-rows-of-the-first"></a>

$$
\int\operatorname{tr}(Y Z')\,d\nu
                    =\int\operatorname{tr}(R Z')\,d\nu+o(1).
\tag{40.3.18}
$$

 Indeed $QZ'$ is small in second norm. The other term is the integral of $(g-A_0)^* Z'g$. Its $A_0$ part is small since $Z'g\in X^m$ with bounded second norm and $P A_0=o(1)$. The $g$ part vanishes exactly by $F Z'=0$ and $M_F^*1=\lambda g$. Thus [(40.3.16)](#equation-two-perturbations-and-the-first-projection-the-first-matrix-and-the-two) completes a square with $R^*$, giving

$$
\|W'\|^2+\|R^*+Z'\|^2\le\|R\|^2+o(1).
$$

 Put $B_0=Rg,\ D=A_1-B_0$. The row $g^*(R^*+Z')$ equals $-D^*+o(1)$. It follows that

<a id="equation-two-perturbations-and-the-first-projection-testing-the-rows-of-the-first-2"></a>

$$
\|A_1\|^2+\|D\|^2\le\|R\|^2+o(1).
\tag{40.3.19}
$$

The same $D$ satisfies $\langle D,g\rangle=o(1)$ and $P_{\bar X}D=y+o(1)$. For the first equality use $P A_1=o(1)$ and $g^*R=o(1)$. For the second, [(40.3.16)](#equation-two-perturbations-and-the-first-projection-the-first-matrix-and-the-two) gives $P_{\bar X}A_1=P_{\bar X}(Yg)+o(1)$, while

<a id="equation-two-perturbations-and-the-first-projection-testing-the-rows-of-the-first-3"></a>

$$
B_0=Yg-g+g(A_0^*g)=Zg+g(A_0^*g) .
\tag{40.3.20}
$$

 Here $P_{\bar X}(g(A_0^*g))=o(1)$, by testing against any unit analytic column via the bilinear integral. The pairing reduces to $A_0$ against an analytic column of norm at most one, since the two factors $g$ are contractive multipliers. This proves the assertion for $D$. In particular $\langle D,L\rangle=q+o(1)$. Keeping only these consequences of the two matrices yields $3q\le m-2+o(1)$.

<a id="part-two-perturbations-and-the-first-projection-an-extra-loss-from-the-analytic-part-of"></a>

#### (vi) An extra loss from the analytic part of $B_0$

Write

$$
a_0=A_0-L,\qquad d_0=D-L,\qquad
             x=\|a_0\|,\quad v=\|d_0\|,\quad z=\|A_1\|.
$$

 Both residuals are orthogonal to $L$ up to $o(1)$. Thus [(40.3.17)](#equation-two-perturbations-and-the-first-projection-the-first-matrix-and-the-two-2) and [(40.3.19)](#equation-two-perturbations-and-the-first-projection-testing-the-rows-of-the-first-2) give

<a id="equation-two-perturbations-and-the-first-projection-an-extra-loss-from-the-analytic"></a>

$$
3q+2x^2+v^2+z^2\le m-2+o(1).
\tag{40.3.21}
$$

 The variables cannot all be small. Indeed by [(40.3.20)](#equation-two-perturbations-and-the-first-projection-testing-the-rows-of-the-first-3), $Zg\in X^m$ of bounded second norm and $P A_0=o(1)$,

$$
-\Re\langle A_0,B_0\rangle
       \le\|g^* A_0\|^2+o(1)
       \le\|A_0+B_0\|^2+o(1).
$$

 The first inequality bounds the integral involving the square of $g^*A_0$ by its absolute value. The second uses $g^*B_0=o(1)$. Now $B_0=A_1-D$. Substituting and expanding with $A_0=L+a_0,\ D=L+d_0$ gives

$$
\begin{aligned}
 q
 &\le x^2+v^2+z^2-3\Re\langle a_0,d_0\rangle
      +\Re\langle A_1,L+3a_0-2d_0\rangle+o(1)\\
 &\le x^2+v^2+z^2+3xv
                 +z\sqrt{q+(3x+2v)^2}+o(1).
 \end{aligned}
$$

 Use $z t\le2z^2+t^2/8$ to obtain

<a id="equation-two-perturbations-and-the-first-projection-an-extra-loss-from-the-analytic-2"></a>

$$
\frac78 q\le\frac{17}8 x^2+\frac92 x v+\frac32 v^2+3z^2+o(1)
                     \le3(2x^2+v^2+z^2)+o(1).
\tag{40.3.22}
$$

 For the last comparison the two-variable difference has diagonal entries $31/8,3/2$ and off-diagonal $-9/4$, with positive determinant. Combining [(40.3.21)](#equation-two-perturbations-and-the-first-projection-an-extra-loss-from-the-analytic) and [(40.3.22)](#equation-two-perturbations-and-the-first-projection-an-extra-loss-from-the-analytic-2) gives $(79/24)q\le m-2+o(1)$, proving [(40.3.9)](#equation-two-perturbations-and-the-first-projection-estimates-2).

<a id="part-two-perturbations-and-the-first-projection-simultaneous-replacement-and-the-first-projection"></a>

#### (vii) Simultaneous replacement and the first projection

The first-degree loss for $m>2$ remains positive. In [(40.3.18)](#equation-two-perturbations-and-the-first-projection-testing-the-rows-of-the-first) the matrix $R$ can replace the analytic direction *inside the integral* because the second columns are kernel columns. The completed square involves $R^*+Z'$, which need not be analytic. Iterating with that array as the next perturbation is unjustified. One possibility is to find an analytic matrix $H$ that can replace $R^*+Z'$ both in pairings with bounded kernel columns and in the projected action $J(Hg)$, with a second norm bounded by that of the array up to vanishing error. It would also need a global bound allowing [(40.3.13)](#equation-two-perturbations-and-the-first-projection-a-linearized-estimate-with-growing-directions)–[(40.3.15)](#equation-two-perturbations-and-the-first-projection-a-linearized-estimate-with-growing-directions-3) at the chosen scale. No such simultaneous replacement, or passage from [(40.3.8)](#equation-two-perturbations-and-the-first-projection-estimates) to a vanishing first projection, is proved here.

<a id="proposition-the-inverse-law-and-distances-at-two-shifts-of-the"></a>

### Proposition 40.3.3. The inverse law and distances at two shifts of the pair trace (conditional)

Assume failure for pairs, with no slice assumption. We use the exact law of [(36.2.1)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-attainment-in-the-analytic-closure)–[(36.2.3)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities-2) and [Proposition 40.2.2(i)](#part-a-positive-commutator-test-for-the-setup-and-statement), [Proposition 40.2.2(v)](#part-a-positive-commutator-test-for-the-inverting-the-trace-on-the-phase-law)–[Proposition 40.2.2(vi)](#part-a-positive-commutator-test-for-the-equality-in-the-inverse-bound). The range problem motivating the estimates is [§33.2(x)](size-and-rank-in-finite-tests.md#subsection-trace-powers-and-probability-measures-an-alternative-involving-squares-and-cubes), [(33.2.25)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-an-alternative-involving-squares-and-cubes-2). Here the constant at the origin is positive. We get a second-order upper bound at a single moving center and a first-order **decrease** averaged over two opposite centers. We also obtain polynomial conditions on every conditional moment at equality in the inverse estimate and give an abstract example with nonzero third moment.

<a id="part-the-inverse-law-and-distances-at-statements-and-order-of-limits"></a>

#### (i) Statements and order of limits

Use the selected pairs $F$ with infimum algebra inverse cost $M\to\infty$, and the probability $\mu$, unimodular $h$, trace $T$ and analytic closure $H$ of [Proposition 36.2.1](normal-actions-at-the-slice-threshold.md#proposition-a-norming-phase-and-its-analytic-powers-in-operator-norm). Write $\ell(y)=\int y\,d\mu$, $dm$ for normalized circle Haar measure, and put

$$
x_*=\sqrt2-1,\qquad R_*=1/x_*=1+\sqrt2.
$$

 All function norms below are on $\mu$ unless specified. The multiplier algebra is $\mathcal B=H\cap L^\infty(\mu)$ with the essential supremum norm. Indeed each bounded member acts on $H$ by testing on algebra elements and then using density. This is a unital closed subalgebra of $L^\infty$.

Fix $0\le\beta<1$. Take any

$$
B=T+F D_1\in\mathcal B,\qquad
                    D_1\in H^2_{\rm col},\qquad \|D_1\|_2\le M^\beta,
$$

 where $H^2_{\rm col}=H\oplus H$. Set $\Omega=\operatorname{spec}_{\mathcal B}(B)$ and $d(\lambda)=\operatorname{dist}(\lambda,\Omega)$. If $d(\lambda)>0$, then $a=(B-\lambda)^{-1}\in\mathcal B$ has $\|a\|_\infty=1/d(\lambda)$. In fact the spectrum contains the essential range and the Neumann series gives the other inequality. No common bound on $\|B\|_\infty$ is assumed.

The origin bound $\limsup_M\sup_{D_1}d(0)\le x_*$ follows from [(40.2.33)](#equation-a-positive-commutator-test-for-the-pair-inverting-the-trace-on-the-phase-2). We prove

<a id="equation-the-inverse-law-and-distances-at-two-statements-and-order-of-limits"></a>

$$
\begin{aligned}
 \limsup_{s\downarrow0}\ \limsup_M\
       \sup_{D_1,\,|\lambda|=s}
     \frac{d(\lambda)-x_*}{s^2}&\le1,\\
 \limsup_{s\downarrow0}\ \limsup_M\
       \sup_{D_1,\,|\lambda|=s}
     \frac{(d(\lambda)+d(-\lambda))/2-x_*}{s}
                        &\le -c_0,\qquad
 c_0=\frac12+\frac1{\sqrt2}\left(\frac2\pi-\frac12\right).
 \end{aligned}
\tag{40.3.23}
$$

 The same correction must serve both centers in the second estimate. Here $M$ indexes the selected sequence and all choices of exact laws allowed in [Proposition 36.2.1](normal-actions-at-the-slice-threshold.md#proposition-a-norming-phase-and-its-analytic-powers-in-operator-norm) can vary. In particular these statements give no rate on scales $s=s(M)$ chosen before taking the inner limit.

When $d(0)\to x_*$ along one sequence, a stronger conclusion holds there. The laws of $B$ have subsequential limits on $x_*\mathbb T$, each with density between $1/\sqrt2$ and $\sqrt2$ relative to normalized length. In particular

<a id="equation-the-inverse-law-and-distances-at-two-statements-and-order-of-limits-2"></a>

$$
\sup_{\zeta\in x_*\mathbb T}
              \operatorname{dist}(\zeta,\operatorname{ess\,ran} B)
                     \longrightarrow0,\qquad
       d(\lambda)\le\big||\lambda|-x_*\big|+o(1)
\tag{40.3.24}
$$

 uniformly in $\lambda$. Such $B$ cannot even be uniformly integrable in first norm.

There is a limited connection to continuous representatives. Fix a row and its law first, take an algebra $D_1$, and use the uniformly bounded at that row algebra approximants $T_l\to T$ almost everywhere from [Proposition 36.2.1](normal-actions-at-the-slice-threshold.md#proposition-a-norming-phase-and-its-analytic-powers-in-operator-norm). Then

$$
\limsup_l\operatorname{dist}\big(\lambda,(T_l+FD_1)
                          (\overline{\mathbb D}^2)\big)\le d(\lambda).
$$

 Indeed along a subsequence with distances bounded below by $c>0$, the inverses at $\lambda$ are algebra functions of norm at most $1/c$. Dominated convergence gives a multiplier inverse with this bound. This argument also works at each of two centers for a fixed correction. It does not permit choosing a different correction at each approximant and passing to the limit in the product.

<a id="part-the-inverse-law-and-distances-at-conditional-moment-polynomials"></a>

#### (ii) Conditional moment polynomials

For this section use the weaker hypothesis of [Proposition 40.2.2](#proposition-a-positive-commutator-test-for-the-pair-phase-and-its)

<a id="equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials"></a>

$$
Ta=1+FD+e,\quad a\in\mathcal B,\quad
          \|a\|_\infty\to R_*,\quad D\in H^2_{\rm col},\quad
               \|D\|_2\le M^\beta,\quad \|e\|_2=o(1).
\tag{40.3.25}
$$

 A constant factor on $M^\beta$ can be absorbed by increasing $\beta<1$. Write $x=x_*$ in this section. Take any joint weak limit of

$$
g=xa,\qquad z=gh,\qquad h .
$$

 Use $\mathbb E$ for this limit. All three coordinates are unimodular by [(40.2.34)](#equation-a-positive-commutator-test-for-the-pair-equality-in-the-inverse-bound). The $z$ marginal has density

<a id="equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials-2"></a>

$$
f(z)=2\Re(1-xz)^{-2}-1
               =\frac{2x^3|1+z|^2}{|1-xz|^4}
\tag{40.3.26}
$$

 on the circle, by $1-x^2=2x$. For each $k\ge1$ there is an ordinary polynomial $P_k$ with

<a id="equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials-3"></a>

$$
\boxed{\quad
 \mathbb E[g^k\mid z]=P_k(z),\quad
   \deg P_k\le k,\quad P_k(0)=0,\qquad
       P_k'(x)=P_k'(1/x)=0,\qquad
           \mathbb E[g^k]=P_k(x).
 \quad}
\tag{40.3.27}
$$

 Thus $P_1=P_2=0$. [Proposition 40.3.3(vi)](#part-the-inverse-law-and-distances-at-an-abstract-test-of-the-equality-identities) shows the possibility of $P_3\ne0$ for the limiting identities alone.

Here are details. Put $m_k=\mathbb E[g^k]$ and $\tau_k=\mathbb E[h^k]/(k+1)$. The moment calculation from [Proposition 40.2.2](#proposition-a-positive-commutator-test-for-the-pair-phase-and-its), for all **fixed** $j,k\ge0$, gives

<a id="equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials-4"></a>

$$
\mathbb E[z^j g^k]=(j+1)x^j m_k,\qquad
 \mathbb E[z^j h^k]=(j+k+1)x^j\tau_k .
\tag{40.3.28}
$$

 For clarity, [(36.2.2)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities) gives $\ell(h^l y)=(l+1)\ell(T^l y)+o(1)$ on bounded second-norm inputs $y\in H$ at fixed $l$, so $\ell(T^k)\to\tau_k$. Apply the identity at $l=j$ and $l=j+k$, respectively. To replace $(Ta)^j$ by 1 under the integral, expand its difference from 1 into $T^i a^i(FD+e)$ for $0\le i<j$, with extra factor $g^k$ or $T^k$. For the row terms use $|\ell(FY)|\le C M^{-1}\|Y\|_2$ on analytic columns, by [(40.2.22)](#equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real). The cost is $O_{j,k}(M^{\beta-1}\Lambda^{j+k})=o(1)$, with the polylogarithmic $\Lambda$ of [Proposition 36.2.1](normal-actions-at-the-slice-threshold.md#proposition-a-norming-phase-and-its-analytic-powers-in-operator-norm). For the error terms use $\|J M_T^l\|\le 1/(l+1)+o(1)$ at the fixed powers and $Jv=P_H\bar v$. Here $e\in H$ by the identity, so no rate on its second norm is needed.

For fixed $k\ge1$, the complex $z$ law weighted by $g^k$ has a density $w_k$ with $|w_k|\le f$. Its integrals against $z^j$, $j\ge0$, are given by [(40.3.28)](#equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials-4). Against $z^{-l}$, $l\ge k$, they are $(l+1)x^{l-k}\bar\tau_k$, by $g^k\bar z^l=\bar h^k\bar z^{l-k}$. Thus for constants $c_l$

<a id="equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials-5"></a>

$$
w_k(z)=\frac{m_k z^2}{(z-x)^2}
     +\sum_{1\le l<k}c_l z^l
     +\bar\tau_k z^k\frac{k+1-kxz}{(1-xz)^2}.
\tag{40.3.29}
$$

 For $k>1$, $c_1=0$ by $\ell(\bar h g^{k-1})=0$ before the limit, using concentration of $|g|$ at 1. For $k=1$, $\tau_1=0$ by $h\perp H$. The Fourier series converge absolutely, hence the pointwise domination holds everywhere. Multiply by $(z-x)^2(1-xz)^2$. The resulting polynomial of degree at most $k+3$ is divisible by $z^2$, and by $(1+z)^2$ due to the double zero of $f$ and the domination. In the same denominator the numerator of $f$ is $2x^3 z(1+z)^2$. It follows that $P_k=w_k/f$ is a polynomial of degree at most $k$ vanishing at zero.

The functional of $f$ on analytic polynomials $p$ is $p(x)+xp'(x)$. Applying this to $z^j P_k$ and comparing [(40.3.28)](#equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials-4) gives $P_k(x)=m_k,\ P_k'(x)=0$. Now $V_k(z)=z^k\overline{P_k(1/\bar z)}$ is the conditional moment of $h^k$ on the circle. The same comparison using the second formula gives $V_k(x)=\tau_k,\ x V_k'(x)=k\tau_k$, which is exactly $P_k'(1/x)=0$.

<a id="part-the-inverse-law-and-distances-at-density-bounds-and-a-weighted-identity"></a>

#### (iii) Density bounds and a weighted identity

Let $\nu$ be the $g$ marginal in [Proposition 40.3.3(ii)](#part-the-inverse-law-and-distances-at-conditional-moment-polynomials). We claim

<a id="equation-the-inverse-law-and-distances-at-two-density-bounds-and-a-weighted-identity"></a>

$$
\boxed{\qquad
       \frac1{\sqrt2}dm\le d\nu\le\sqrt2\,dm,\qquad
 \mathbb E\!\left[\frac{\psi(g)}{|1+z|^2}\right]
       = c_* \int\psi\,d\nu,\qquad c_*=\frac{1+x^2}{4}.
 \qquad}
\tag{40.3.30}
$$

 The second assertion holds for continuous functions on the circle. First take a nonnegative trigonometric polynomial $p$ on the $g$ circle. Its conditional mean on the $z$ circle extends to a nonnegative harmonic polynomial $U$ using [(40.3.27)](#equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials-3) and conjugates. Continuity and positivity almost everywhere for $f\,dm$ suffice. Then

$$
U(0)=\int p\,dm,\qquad
     U(x)=\int p\,d\nu,\qquad \nabla U(x)=0 .
$$

 When $U$ is positive take an analytic function with real part $U$, normalized to be real at $x$. Map the right half-plane to the disk sending $U(x)$ to 0. The resulting function has a double zero at $x$, so Schwarz's lemma after a disk automorphism gives $\big|U(0)-U(x)\big|/(U(0)+U(x))\le x^2$. The identically zero case is trivial. The ratio $(1+x^2)/(1-x^2)$ is $\sqrt2$. This proves the density bounds by positive trigonometric approximation.

For the weighted identity the measure in $z$ has density $2x^3/|1-xz|^4$ after division by $|1+z|^2$. Its $j$-th analytic moment is

$$
\frac{2x^3}{(1-x^2)^3}x^j\big(1+x^2+j(1-x^2)\big),\qquad j\ge0,
$$

 by multiplying the two geometric derivative series. On $P_k$ the derivative term vanishes. This gives $c_* P_k(x)$ as required, and the conjugate moments and uniform approximation finish the proof.

For [(40.3.24)](#equation-the-inverse-law-and-distances-at-two-statements-and-order-of-limits-2) take $a=B^{-1}$ and $D=-aD_1$. The limits of $B$ are the images of $\nu$ by $g\mapsto x_*\bar g$, since the limit of $g$ has no mass at zero. The positive density lower bound gives the first assertion by compactness of the circle and the second by the triangle inequality. If $B$ were uniformly integrable, $\ell(\bar h B)=0$ would pass to the limit, since $\bar h B=x_*/z$ before passage to the limit. The limit is $2x_*^2>0$, a contradiction.

A quantitative version holds whenever $\|B^{-1}\|_\infty\to R<\infty$ and, along a subsequence, $\|B\|_2^2\to L<\infty,\ \|B^{-1}\|_2^2\to A$. We have

<a id="equation-the-inverse-law-and-distances-at-two-density-bounds-and-a-weighted-identity-2"></a>

$$
4\le \frac{R^2-2R-1}{(R+1)^2}\,(R^4 L-A-4R).
\tag{40.3.31}
$$

 In fact set $u=a h,\ v=1/u=\bar h B$. Then $\ell(v)=0,\ \ell(u)\to2$, and for $\rho>R$ the integral of $(\rho^2-|u|^2)/|\rho+u|^2$ tends to $(\rho^2-2\rho-1)/(\rho+1)^2$ by the power series in [Proposition 40.2.2(v)](#part-a-positive-commutator-test-for-the-inverting-the-trace-on-the-phase-law). Apply Cauchy–Schwarz to $\ell((\rho^2-|u|^2)v)=-\ell(\bar u)$. The other squared factor is the integral of $(\rho^2-|u|^2)|\rho+u|^2/|u|^2$, tending to $\rho^4 L-A-4\rho$ by expansion. Now decrease $\rho$ to $R$.

<a id="part-the-inverse-law-and-distances-at-a-single-shifted-center"></a>

#### (iv) A single shifted center

For a center $\lambda=s e^{i\theta}$, replace $B,T,h$ by $e^{-i\theta}$ times themselves and rotate the correction as well. The moment estimates used here are preserved. We can therefore use $\lambda=s>0$. First take limits for fixed sufficiently small $s$, writing $d(s)\to x$ on a subsequence. For the first assertion of [(40.3.23)](#equation-the-inverse-law-and-distances-at-two-statements-and-order-of-limits) only $x\ge x_*$ need be considered. By Lipschitz continuity of distance and the origin bound, $x\le x_*+s$. Take $s$ small enough that $x+s<1$.

At each row put $a=(B-s)^{-1},\ g=d(s)a,\ z=gh$. Thus $|g|\le1$. In any joint limiting law use $X=x+s g$ and $\mathbb E$ as before. For each fixed $j$,

<a id="equation-the-inverse-law-and-distances-at-two-a-single-shifted-center"></a>

$$
\begin{aligned}
 \mathbb E z^j&=(j+1)\mathbb E X^j,\\
 \mathbb E[\bar h z^j]&=j\,\mathbb E[g X^{j-1}]\qquad(j\ge1),\\
 \mathbb E[h z^j]&=(j+2)W_j,\qquad
     W_0=0,\quad W_j=x W_{j-1}+s\mathbb E X^j\quad(j\ge1).
 \end{aligned}
\tag{40.3.32}
$$

 Indeed $Tg=d(s)+s g-FD_1 g$. Use [(36.2.2)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities) as in [(40.3.28)](#equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials-4), replacing $(Tg)^l$ under the integral by $(d(s)+s g)^l$ by telescoping. Each error contains only one $D_1$ times bounded factors and fixed powers of $T$, with the $M^{-1}$ saving on the row. This also works with an extra $T$. For the last line $W_j$ is the limit of $\ell(T(d(s)+s g)^j)$, which obeys the displayed recursion by substituting $Tg$ once. In particular $\ell(T)\to0$ by [(36.2.2)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities) and $h\perp H$.

For $|y|<1$, use the positive kernel $\Re((1+y z)/(1-y z))$. Let $y$ tend radially to $-1$ **after** taking the law limit. Both its integral and its integral with factor $\bar h$ have absolutely summable moment series up to this radius by [(40.3.32)](#equation-the-inverse-law-and-distances-at-two-a-single-shifted-center) and $x+s<1$. Denote the values by $F_0,G_0$, respectively, so $F_0\ge|G_0|$. Put

$$
p=1+x,\qquad A_0=\mathbb E(1+X)^{-2},\qquad A_1=\mathbb E(1+X)^{-1}.
$$

 We obtain

<a id="equation-the-inverse-law-and-distances-at-two-a-single-shifted-center-2"></a>

$$
\begin{aligned}
 F_0&=2\Re A_0-1,\\
 G_0&=-\mathbb E\frac{g}{(1+X)^2}
        +\frac{s}{p}\left(\overline{A_0}-1+
                                    \frac{\overline{A_1}-1}{p}\right).
 \end{aligned}
\tag{40.3.33}
$$

 To check the negative frequencies in the second equation, set $V(y)=\mathbb E(1-y X)^{-1}$. The recursion gives $\sum W_j y^j=s(V(y)-1)/(1-xy)$. Apply $y\partial_y+2$, evaluate at $-1$ using $V+yV'=A_0$ there, and conjugate.

Now let $s\downarrow0$ over any such limiting laws. We have $\mathbb E g,\mathbb E g^2\to0$. Indeed $d(0)\ge d(s)-s$, and the two normalized inverses at $0,s$ differ by $O(s)$ in supremum norm by the resolvent identity and the distance bounds. The zeroth-center distances tend to $x_*$ in this iterated limit. To justify application of [Proposition 40.3.3(ii)](#part-the-inverse-law-and-distances-at-conditional-moment-polynomials) one can choose one row at each $s$ with the relevant moments and distances arbitrarily close to their fixed-$s$ limits, and with $M$ increasing to infinity. Then $P_1=P_2=0$ applies along this diagonal.

Expanding [(40.3.33)](#equation-the-inverse-law-and-distances-at-two-a-single-shifted-center-2) with $|g|\le1$ gives

$$
F_0=2/p^2-1-\frac{4s}{p^3}\Re\mathbb E g+o(s^2),\qquad
 G_0=-\frac{\mathbb E g+s}{p^2}+o(s).
$$

 For the first formula the second-order contribution is $6s^2\Re\mathbb E g^2/p^4$. For the second, the coefficient in parentheses in [(40.3.33)](#equation-the-inverse-law-and-distances-at-two-a-single-shifted-center-2) tends to $-1/\sqrt2$. Since $x\ge x_*$, the inequality $0\le F_0$ first gives $F_0=o(s)$. Thus $\mathbb E g=-s+o(s)$ by $|G_0|\le F_0$. Returning to $0\le F_0$ yields $x-x_*\le s^2+o(s^2)$ by the mean value theorem. This proves the first bound including the order of the suprema, as any violating sequence could be treated by these subsequence choices.

<a id="part-the-inverse-law-and-distances-at-opposite-shifts-on-a-common-trace"></a>

#### (v) Opposite shifts on a common trace

Rotate as in [Proposition 40.3.3(iv)](#part-the-inverse-law-and-distances-at-a-single-shifted-center). At each row let

$$
d=\tfrac12(d(s)+d(-s)),\qquad b=\frac{d(s)-d(-s)}{2s},
      \qquad x^2=d^2-(1-b^2)s^2.
$$

 Use the positive square root, restricting to $d$ close to $x_*$, as suffices for any violation of the second bound in [(40.3.23)](#equation-the-inverse-law-and-distances-at-two-statements-and-order-of-limits). Indeed $d\le d(0)+s$, and $|b|\le1$. For every $\zeta\in\Omega$ the two inequalities on $|\zeta\mp s|^2$ give

$$
|\zeta|^2\ge x^2+2s|\Re\zeta+d b| .
$$

 In particular $d(0)\ge x$. Take $a=B^{-1},\ g=xa,\ z=gh$, so $|g|\le1$. Since the essential range is in $\Omega$, multiplication by $|a|^2$ gives

<a id="equation-the-inverse-law-and-distances-at-two-opposite-shifts-on-a-common-trace"></a>

$$
1-|g|^2\ \ge\ \frac{2s}{x}
                  \left|\Re g+\frac{db}{x}|g|^2\right| .
\tag{40.3.34}
$$

Pass first to any fixed-$s$ limits of $d,b,x$ and the laws, denoted by the same symbols. We have $x\le x_*$. The formula $\mathbb E z^j=(j+1)x^j$ follows as in [(40.3.28)](#equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials-4), with this normalization, and [(40.3.34)](#equation-the-inverse-law-and-distances-at-two-opposite-shifts-on-a-common-trace) is preserved. For $0<t<1$, integrate the real part of $(1-tz)/(1+tz)$. The numerator after taking real parts is $1-t^2|g|^2\ge1-|g|^2$, so Fatou's lemma as $t\uparrow1$ gives

<a id="equation-the-inverse-law-and-distances-at-two-opposite-shifts-on-a-common-trace-2"></a>

$$
2/(1+x)^2-1\ \ge\ \frac{2s}{x}
     \mathbb E\frac{\left|\Re g+(db/x)|g|^2\right|}{|1+z|^2}.
\tag{40.3.35}
$$

 One can assign the integrand the lower semicontinuous value 0 at $z=-1$.

Suppose the proposed estimate fails along $s\downarrow0$. Then $d\to x_*,\ x\to x_*$ and, after passing to a subsequence, $b\to b_0\in[-1,1]$. Take a further joint law limit. It is of the form in [Proposition 40.3.3(ii)](#part-the-inverse-law-and-distances-at-conditional-moment-polynomials), by choosing a diagonal of rows approximating the fixed-$s$ laws weakly and using $a=B^{-1}$. In particular $g$ is now unimodular. By the lower semicontinuous integral inequality for weak limits, the liminf of the expectation in [(40.3.35)](#equation-the-inverse-law-and-distances-at-two-opposite-shifts-on-a-common-trace-2) is at least

$$
c_* \int |\Re g+b_0|\,d\nu(g)\ \ge\ c_* c_0 .
$$

 The first step uses [(40.3.30)](#equation-the-inverse-law-and-distances-at-two-density-bounds-and-a-weighted-identity), with no mass at $z=-1$. For the second, remove $dm/\sqrt2$ from $\nu$ and normalize the remaining probability. Its first two moments still vanish by [(40.3.27)](#equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials-3). Thus for $Y=\Re g$ this remainder has mean zero and second moment $1/2$, whence $\mathbb E|Y+b_0|\ge\mathbb E[Y(Y+b_0)]=1/2$. The Haar portion gives at least $2/\pi$ by convexity and symmetry.

Finally $2 c_*/x_*=\sqrt2$ and the derivative of $2/(1+x)^2-1$ at $x_*$ is $-\sqrt2$. Therefore $\liminf (x_*-x)/s\ge c_0$. As $d-x=O(s^2)$, this contradicts the violation. This proves [(40.3.23)](#equation-the-inverse-law-and-distances-at-two-statements-and-order-of-limits). The same $B$ at the two centers is essential to [(40.3.34)](#equation-the-inverse-law-and-distances-at-two-opposite-shifts-on-a-common-trace).

<a id="part-the-inverse-law-and-distances-at-an-abstract-test-of-the-equality-identities"></a>

#### (vi) An abstract test of the equality identities

We show that even exact versions of the power identities allow a nonzero third conditional moment. The following example is on a different uniform algebra and its row loses the required interior gap. It tests the limits of the moment argument.

On two circles let $z$ have density $f$ of [(40.3.26)](#equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials-2). Conditional on $z$, give $g$ the density $1+2\Re(\bar g^3 P_3(z))$ relative to Haar measure, with

$$
P_3(z)=\epsilon\big(z^3/3-\sqrt2 z^2+z\big),\qquad
                   0<\epsilon\le1/10.
$$

 It is positive by the triangle inequality. The only nonzero positive conditional moment is $P_3$, with $P_3'(z)=\epsilon(z-x)(z-1/x)$ and $P_3(x)\ne0$. Put $h=t=z/g$ and $x=x_*$ as in [Proposition 40.3.3(ii)](#part-the-inverse-law-and-distances-at-conditional-moment-polynomials). Then [(40.3.28)](#equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials-4) holds, by applying the functional $p(x)+xp'(x)$ to $z^j P_k(z)$ and to $z^j V_k(z)$, with $P_0=V_0=1$.

In the coordinates $z,t$, take the uniform closure of finite sums of $t^k p(z)$, $k\in\mathbb Z$, with $p$ a polynomial divisible by $z^{\max(0,-k)}$ and

$$
k p(x)+x p'(x)=0 .
$$

 The product rule gives an algebra. It separates points on the torus, since $(z-x)^2,(z-x)^3,t(z-x)^2$ belong. Let $H$ be its second-norm closure on this law. Then $h\perp H$. For $k\ge1$ this follows by integrating $t^{k-1}p(z)$ with the second identity in [(40.3.28)](#equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials-4). For $k\le0$ write $p=z^{-k}q$, so $q'(x)=0$. The integral of $\bar t\, t^k p(z)$ is the integral of $\bar z P_{1-k}(z)q(z)$ against $f$. As $P_{1-k}(0)=0$, the functional gives $(P_{1-k}q)'(x)=0$.

Write $v=z/x-1$. Use

$$
a=\frac{z}{xt},\quad T=t(1-v),\quad
  F=C^{-1}(v^2,tv^3),\qquad
  B_0=\begin{pmatrix}0&t^2v^2\\1&0\end{pmatrix}.
$$

 These entries are in the algebra. Choose $C$ to normalize the uniform row norm to one. The row has a positive gap on the torus. Here

$$
Ta=1-v^2,\quad \|a\|_\infty=R_*,\qquad
         F B_0=(h-T)F,\qquad h^j F=F(TI+B_0)^j .
$$

 Also $h^{j+1}-(j+1)hT^j+jT^{j+1}$ is of the form $t^q v^2 p(v)$ with $q\ge1$ and $p$ a polynomial. It belongs to the algebra ideal generated by $F$. Indeed put

$$
L_2=(q p(0)+p'(0))t^{q-1}(1-(q-1)v),\qquad
              L_1=t^q p(v)-t v L_2 .
$$

 Both entries satisfy the defining derivative condition, and $v^2 L_1+t v^3 L_2=t^q v^2 p(v)$. Thus [(36.2.1)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-attainment-in-the-analytic-closure) holds with zero errors and $V=hF$, and the corresponding operator identities [(36.2.2)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities) follow by projection and integration. This gives equality in [(40.3.25)](#equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials) with a fixed row correction. The inverse here is modulo $F$. Evaluation at $z=x,\ |t|=1$ is a bounded character by the disk maximum principle and kills the whole row. In particular there is no realization of the closed-bidisk gap or nonzero inverse determinant by this example.

The first unresolved step toward the trace range assertion is to force $d(0)\to0$ or to exclude fixed positive $d(0)<x_*$ by additional estimates. Even exclusion of equality alone needs control beyond the abstract product identities. One concrete test is to bound concentration of $T+FD_1$ on small sets when its multiplier inverse has norm close to $R_*$, since [Proposition 40.3.3(iii)](#part-the-inverse-law-and-distances-at-density-bounds-and-a-weighted-identity) requires a failure of uniform integrability. The full endpoint remains open.

<a id="proposition-uniform-division-of-exterior-products-of-near-inverses"></a>

### Proposition 40.3.4. Uniform division of exterior products of near-inverses (conditional)

Assume failure only. We extend the pairing argument of [(40.1.43)](#equation-stability-under-analytic-row-perturbations-a-stronger-conclusion-for-pairs) to arbitrary fixed row length by contracting with cycles of the Koszul complex. This gives an algebra estimate on every test vector, including away from the minimum. The shifts can be different on the two sides of a division, and the near-inverses need not minimize the norm.

<a id="part-uniform-division-of-exterior-products-of-statement"></a>

#### (i) Statement

Use $A=A(\mathbb D^2)$, Euclidean exterior norms, $\iota_R$ for contraction with a row $R$ (linear, no conjugation), and $[\,\cdot\,]$ for the standard coefficient of a top exterior power. For $m\ge2$, let $F$ be the selected algebra parents of [Proposition 40.1.7](#proposition-stability-under-analytic-row-perturbations), of closed bidisk gap $\delta-o(1)$, upper bound one, reciprocal algebra inverse cost $\lambda\to0$. With $l=1+\log(1/\lambda)$, $q=l(1+\log l)^2$, we use

<a id="equation-uniform-division-of-exterior-products-of-near-statement"></a>

$$
\lambda(F+W)\ge\lambda/2
                     \quad(\|W\|_\infty\le c_0/q)
\tag{40.3.36}
$$

 for all algebra rows $W$. Constants may depend on $m,\delta,c_0$. We work on a tail where these shifts preserve a gap at least $\delta/2$.

Take any $g\in A^m$ with $Fg=\lambda,\ \|g\|_\infty\le L$ for fixed $L\ge1$. For any algebra $(m-2)$-vector $Z$ and any algebra column $v$ of norm at most one, there is an algebra column $D$ such that

<a id="equation-uniform-division-of-exterior-products-of-near-statement-2"></a>

$$
\boxed{\qquad
    [Z\wedge v\wedge g]=F D,\qquad
    \|D\|_\infty\le C_L q\big(\|Z\|_\infty+
                    \lambda^{-1}\|\iota_F Z\|_\infty\big).
    \qquad}
\tag{40.3.37}
$$

 In particular for $m-1$ uniformly bounded algebra columns $g_j$ satisfying $Fg_j=\lambda a_j$ with uniformly bounded $a_j$, one has

<a id="equation-uniform-division-of-exterior-products-of-near-statement-3"></a>

$$
[g_1\wedge\cdots\wedge g_{m-1}\wedge v]=F D,\qquad
                           \|D\|_\infty\le C q
\tag{40.3.38}
$$

 with constants allowed to depend on these bounds. This includes any $m-1$ normalized inverses at once.

Here is the simultaneous version used in the proof. Let $\|Z\|_\infty\le1,\ \iota_F Z=0$, and put

$$
hY=[Z\wedge v\wedge Y],\quad F_s=F+s h,\quad R=c_0/q.
$$

 For any $|s|,|t|\le R/4$ and **every** column $Y$ with $F_sY=\lambda,\ \|Y\|_\infty\le L$,

<a id="equation-uniform-division-of-exterior-products-of-near-statement-4"></a>

$$
hY=F_t D,\qquad \|D\|_\infty\le C_L q .
\tag{40.3.39}
$$

 In this formula an analytic representative of $hY$ modulo $(Fv)A$ has a bounded joint lift depending holomorphically on both parameters on the indicated smaller disks. The assertion does not require a holomorphic choice of $Y$.

<a id="part-uniform-division-of-exterior-products-of-a-scalar-class-independent-of-the-solution"></a>

#### (ii) A scalar class independent of the solution

Work first under the hypotheses of [(40.3.39)](#equation-uniform-division-of-exterior-products-of-near-statement-4). Pointwise $Z\in\bigwedge^{m-2}\ker F$, by splitting the space as the kernel plus any right inverse. In a space of dimension $m-1$ such an exterior vector is simple, including the zero case. For a nonzero vector this follows by taking the kernel of the corresponding alternating linear functional with values in the top power and choosing a basis adapted to that kernel. Thus $\iota_h Z=0$ as well. For $m=2$ contraction of a scalar is understood to be zero. Hadamard's inequality gives $\|h\|_\infty\le1$. Consequently

$$
\iota_{F_s} Z=0,\qquad F_s v=Fv
                                  \quad(|s|\le R).
$$

 Let $p=F^*/|F|^2,\ p_s=p/(1+s h p)$ on the closed bidisk. This is a bounded continuous column holomorphic in the parameter on a neighborhood of $|s|\le R$ for late rows. It satisfies $F_s p_s=1$.

For any solution $Y$ of $F_sY=\lambda$, put

$$
d_s(Y)=[Z\wedge p_s\wedge Y].
$$

 Writing $v=(Fv)p_s+v_0,\ Y=\lambda p_s+Y_0$ and using the zero top product of vectors in $\ker F_s$ gives

<a id="equation-uniform-division-of-exterior-products-of-near-a-scalar-class-independent-of-the"></a>

$$
hY=\lambda h p_s+(Fv)d_s(Y).
\tag{40.3.40}
$$

 If $F_s U=0$ with $U$ an algebra column, then $d_s(U)\in A$. Indeed one may replace $p_s$ by any algebra right inverse of $F_s$ without changing that determinant since the difference belongs to the same kernel. The latter inverse exists by [(40.3.36)](#equation-uniform-division-of-exterior-products-of-near-statement). In particular

$$
[d_s(Y)]_{C/A},\qquad
                     C=C(\overline{\mathbb D}^2)
$$

 is independent of the solution, and is uniformly bounded for $|s|\le R$ by taking a solution of norm at most 3. It is holomorphic in $s$. Locally about $u$, a holomorphic choice is $Y_u/(1+(s-u)hY_u/\lambda)$, using any solution at $u$ and restricting the parameter disk as needed.

This is precisely the use of the $m-2$ kernel factors. Without them the class of $p_s\wedge Y$ modulo algebra bivectors can depend on $Y$. For example in length three take the individual row $F=(1,z,0)/\sqrt2$, $s=0$, and change a solution by $U=(0,0,1)^t$. A coefficient of $p\wedge U$ is $\sqrt2\,\bar z/(1+|z|^2)$, nonanalytic even on an interior slice. The example tests the proposed class construction alone.

<a id="part-uniform-division-of-exterior-products-of-divided-differences-in-the-parameter"></a>

#### (iii) Divided differences in the parameter

Lift the Taylor coefficients of that quotient class to continuous functions of norms at most twice their quotient norms (zero for a zero coefficient). Cauchy's bounds give a continuous-function-valued holomorphic series $b_s$ of uniformly bounded norm on $|s|\le3R/4$ representing the class. Then

$$
H(s)=\lambda h p_s+(Fv)b_s
                = hY+(Fv)(b_s-d_s(Y))
$$

 is algebra-valued and holomorphic there, with a uniform norm bound. At each $s$, the difference in parentheses is in $A$ with norm at most $C(1+\|Y\|_\infty)$, by the determinant formula itself. We never divide by $Fv$.

On $|u|=R/2$ choose algebra solutions $Y_u$ of norms at most 4, piecewise continuously, by finitely many local choices as above. Let $B_u=b_u-d_u(Y_u)$. Since $F_tY_u=\lambda+(t-u)hY_u$, one has for $|s|,|t|\le R/4$

<a id="equation-uniform-division-of-exterior-products-of-near-divided-differences-in-the-parameter"></a>

$$
\begin{aligned}
 H(s)&=F_t J(s,t),\\
 J(s,t)&=\frac{1}{2\pi i}\int_{|u|=R/2}
         \left(\frac{-Y_u}{(u-t)(u-s)}
                     +\frac{v B_u}{u-s}\right)\,du .
\end{aligned}
\tag{40.3.41}
$$

 Indeed the integral of the constant $\lambda$ over $(u-t)(u-s)$ vanishes even for $s=t$, since the poles are inside and the integrand is of order two at infinity. The rest is the Cauchy integral of $H$. The integral defining $J$ is bounded by $C/R$ and holomorphic jointly. Subtract $v(b_s-d_s(Y))$ from $J(s,t)$ to get [(40.3.39)](#equation-uniform-division-of-exterior-products-of-near-statement-4). The coefficient estimates in $s,t$ for this joint representative are also immediate by Cauchy, costing $C R^{-1}(4/R)^{j+k}$ at bidegree $(j,k)$.

<a id="part-uniform-division-of-exterior-products-of-correcting-arbitrary-exterior-vectors"></a>

#### (iv) Correcting arbitrary exterior vectors

To get [(40.3.37)](#equation-uniform-division-of-exterior-products-of-near-statement-2) from [(40.3.39)](#equation-uniform-division-of-exterior-products-of-near-statement-4), use

$$
Z'=Z-\lambda^{-1}g\wedge\iota_F Z.
$$

 This satisfies $\iota_F Z'=0$ by the antiderivation rule and $\iota_F^2=0$, and $Z'\wedge v\wedge g=Z\wedge v\wedge g$. Normalize $Z'$ by its supremum norm if nonzero and use [(40.3.39)](#equation-uniform-division-of-exterior-products-of-near-statement-4) at $s=t=0$. Its norm is at most $\|Z\|_\infty+(L/\lambda)\|\iota_F Z\|_\infty$. This proves [(40.3.37)](#equation-uniform-division-of-exterior-products-of-near-statement-2).

For [(40.3.38)](#equation-uniform-division-of-exterior-products-of-near-statement-3) choose a single $g$ with $Fg=\lambda,\ \|g\|_\infty\le2$, and write $g_i=a_i g+U_i$. Each $U_i$ is bounded and satisfies $FU_i=0$. Terms with at least two copies of $g$ vanish. Terms with one use [(40.3.37)](#equation-uniform-division-of-exterior-products-of-near-statement-2) with the wedge of the $m-2$ other $U_i$'s and multiplication by a bounded $a_i$. Finally

$$
[U_1\wedge\cdots\wedge U_{m-1}\wedge v]
                  =(Fv)[U_1\wedge\cdots\wedge U_{m-1}\wedge p].
$$

 The last scalar is algebra-valued by replacement of $p$ by an algebra inverse as in [Proposition 40.3.4(ii)](#part-uniform-division-of-exterior-products-of-a-scalar-class-independent-of-the-solution). Its norm is bounded using the original continuous $p$. This proves [(40.3.38)](#equation-uniform-division-of-exterior-products-of-near-statement-3), also when there are no nonzero top minors.

<a id="part-uniform-division-of-exterior-products-of-action-on-near-minimum-vectors"></a>

#### (v) Action on near-minimum vectors

For [(40.3.38)](#equation-uniform-division-of-exterior-products-of-near-statement-3) use the $m$ choices $v=e_i$. Write $L$ for the resulting row of signed minors. In any of the calculus representations of [Proposition 40.3.1(i)](#part-bounded-kernel-columns-detecting-first-powers-uniform-kernel-test) and for **every** vector $x$,

<a id="equation-uniform-division-of-exterior-products-of-near-action-on-near-minimum-vectors"></a>

$$
\|M_L^*x\|\le C q\|M_F^*x\|.
\tag{40.3.42}
$$

 Use [(40.3.38)](#equation-uniform-division-of-exterior-products-of-near-statement-3) entrywise, the fixed number $m$, and the completely contractive calculus. In particular at $\|M_F^* x\|\le C'\lambda$ the upper bound is $O(\lambda q)$. Any bounded number of additional bounded analytic factors may be inserted by multiplication. The constants do not depend on the degrees of the chosen approximate solutions.

For instance if $m=3$, $K$ any algebra kernel column of norm at most one and $g$ a normalized inverse as above, then

$$
\|M_{K_i}^* M_{g_j}^*x-M_{K_j}^* M_{g_i}^*x\|
                           \le C q\|M_F^*x\|,\qquad 1\le i,j\le3.
$$

 This applies also to the kernel columns detected by [(40.3.1)](#equation-bounded-kernel-columns-detecting-first-powers-uniform-kernel-test), with the fixed normalization there. It concerns products of two adjoints. It does not control $M_g^*M_K x$ of [(40.3.7)](#equation-bounded-kernel-columns-detecting-first-powers-two-kernel-columns-approximating-the-scalar-2), where $M_K$ acts in the other direction. Nor does an estimate on minors alone give estimates on each entry. One possibility is to combine this commutative identity with the signed bound [(40.3.1)](#equation-bounded-kernel-columns-detecting-first-powers-uniform-kernel-test) on a subspace invariant under the adjoints, keeping its errors relative to the minimum. The estimates here do not use a slice hypothesis and do not prove the full theorem.

<a id="proposition-representing-a-first-projection-by-an-analytic-kernel-matrix"></a>

### Proposition 40.3.5. Representing a first projection by an analytic kernel matrix (conditional)

Assume failure. We dualize the signed perturbation estimate on one Hilbert space of sequences. This gives an analytic representative of all trace tests against a prescribed second norm input, even when the input has no uniform algebra bound. In particular we can test the representative against itself. Compared with [(40.3.9)](#equation-two-perturbations-and-the-first-projection-estimates-2), the resulting bound replaces $24/79$ by $88/343$ on the odds scale. Vanishing at degree one for $m>2$ remains open.

<a id="part-representing-a-first-projection-by-an-claim-and-limit-convention"></a>

#### (i) Claim and limit convention

Use the selected failing rows $F$, reciprocal cost $\lambda$, exact probabilities $\nu$, minimizing columns $g$, second norm spaces $X$, $J$ and $b\to0$ of [Proposition 40.3.2(i)](#part-two-perturbations-and-the-first-projection-estimates), without additional slice assumptions. The row length $m$ and gap parameter $\delta>0$ are fixed. On these same laws

<a id="equation-representing-a-first-projection-by-an-analytic-claim-and-limit-convention"></a>

$$
\limsup\|Jg\|^2\le \frac{88(m-2)}{343+88(m-2)}.
\tag{40.3.43}
$$

 The bound is $88/431$ for $m=3$. We prove a stronger representation first.

Take any subsequence and a free ultrafilter on it. In the Hilbert ultraproduct $\mathcal L$ of the scalar $L^2(\nu)$'s write $\mathcal X$ for the ultraproduct of their $X$'s. Elements have bounded second norms along the sequence, with sequences of vanishing limiting second norm identified with zero. Inner products are ultralimits, linear in the first entry. We use the integral symbol for limiting pairings, also for bilinear integrals without conjugation. Completeness follows by choosing a rapidly Cauchy subsequence and representatives satisfying the successive norm bounds on decreasing ultrafilter sets with empty intersection. At each index use the last representative reached on these sets. Orthogonal projections act coordinatewise for the ultraproduct subspaces.

Write $\mathcal H\subset\mathcal X$ for the **closed linear span** of sequences of global limits with one common supremum bound in the sense of [Proposition 40.3.2(i)](#part-two-perturbations-and-the-first-projection-estimates). Write $\mathcal S\subset\mathcal H^{m\times m}$ for the closed span of such matrices with $FZ=0$ at each index. Use second norms of Hilbert–Schmidt norms for matrices. Here $g,F$ are uniformly bounded multipliers, $|g|=1$, and pointwise formulas are interpreted using representatives before taking limits. Products of two second norm arrays are used under pairings only. Multiplication by an entry of $g$ preserves $\mathcal H,\mathcal X$. For all $Z\in\mathcal S$,

<a id="equation-representing-a-first-projection-by-an-analytic-claim-and-limit-convention-2"></a>

$$
Z^*g\perp \mathcal X^m,\qquad Q Z=0,\quad
 Q=d d^*,\quad d=(F^*-\lambda g)/\sqrt{|F|^2-\lambda^2}.
\tag{40.3.44}
$$

 Discard finitely many terms if necessary. Use $M_F^*1=\lambda g$ on each bounded kernel column times any analytic input in $X$, then close in second norm. The second equality follows from the gap and $\lambda\to0$. Write $P=gg^*$, $\Pi=I-Q-P$. These are pointwise orthogonal projections of ranks $1,m-2$ respectively for $P,\Pi$.

<a id="part-representing-a-first-projection-by-an-representation"></a>

#### (ii) Representation

For every $u\in\mathcal X^m$ there is $T\in\mathcal S$, depending linearly on $u$, satisfying

<a id="equation-representing-a-first-projection-by-an-analytic-representation"></a>

$$
\boxed{\begin{aligned}
    \int\operatorname{tr}(H T)&=\int u^t H g
                          &&(H\in\mathcal H^{m\times m}),\\
      \|T\|^2+\|g^*T\|^2&\le 2\Re\langle T,g u^t\rangle .
 \end{aligned}}
\tag{40.3.45}
$$

 In particular $H=T$ is allowed. The letter $t$ denotes ordinary transpose. There is no assertion of bounded multiplication by $u$ or $T$.

First fix a sequence of globally bounded analytic matrices $H$ in the generating family for $\mathcal H$, and put $L=H^*$. There is a $D\in\mathcal S$ satisfying

<a id="equation-representing-a-first-projection-by-an-analytic-representation-2"></a>

$$
\begin{aligned}
        P_{\mathcal X}(g^*(D-L))&=0,\\
      \|D\|^2+\|g^*D\|^2&\le 2\Re\langle D,L\rangle .
 \end{aligned}
\tag{40.3.46}
$$

 In [Proposition 40.3.2(iii)](#part-two-perturbations-and-the-first-projection-a-linearized-estimate-with-growing-directions) take first a fixed sufficiently small $\rho>0$ and use the row construction with common bound $M$ for $H$. The condition $b\le\rho$ holds eventually. For this fixed $\rho$, $D_\rho=-Z$ belongs to the generating family for $\mathcal S$, with bound $C_m M\rho^{-1/2}$, setting it to zero at discarded indices. By [(40.3.13)](#equation-two-perturbations-and-the-first-projection-a-linearized-estimate-with-growing-directions)–[(40.3.14)](#equation-two-perturbations-and-the-first-projection-a-linearized-estimate-with-growing-directions-2) the second norms of $W,D_\rho$ are bounded independently of $\rho$ and

$$
\|W\|^2+\|D_\rho\|^2\le 2\Re\langle D_\rho,L\rangle+
                  O_m(M^2\rho^{1/4}),\qquad
    \|(g^*W)^t-D_\rho^*g\|\le C_m M/\sqrt{\log(1/\rho)}.
$$

 Also $P_{\mathcal X}((g^*W)^*)$ differs from $P_{\mathcal X}(g^*L)^t$ by at most $C_m M\rho^{1/4}$. Thus one can replace the first squared norm by $\|g^*D_\rho\|^2$ as a lower bound up to vanishing error. Let $\rho\downarrow0$ by a sequence and take a weak limit in the closed subspace $\mathcal S$. Weak lower semicontinuity and the projection estimates give [(40.3.46)](#equation-representing-a-first-projection-by-an-analytic-representation-2). This order of closure keeps one fixed space of admissible tests. The original matrices need no common bound as $\rho$ decreases.

Here is the linear choice and its adjoint. Put $C D=g^*D$ on $\mathcal S$, $G=I+C^*C$ there and $x=G^{-1/2}P_{\mathcal S}L$. For $z=G^{1/2}D-x$ the conditions [(40.3.46)](#equation-representing-a-first-projection-by-an-analytic-representation-2) become

$$
B z=P_{\mathcal X}(g^* L)-B x,\qquad
 B=P_{\mathcal X} C G^{-1/2},\qquad \|z\|\le\|x\|.
$$

 If $x=0$ the right side of the linear equation vanishes. Thus it depends linearly on $x$ alone, since the original $L$'s form a linear space. The solution orthogonal to $\ker B$ is unique, linear on these $x$'s and contractive by the existence just proved. Extend by continuity, then by zero on the orthogonal complement, to a contraction $E$ on $\mathcal S$. Consequently

$$
\mathcal D=G^{-1/2}(I+E)G^{-1/2}P_{\mathcal S}
$$

 is a bounded operator on the ambient matrix space, with range in $\mathcal S$. Here we use the canonical inclusion at the output. The choice $D=\mathcal D L$ satisfies [(40.3.46)](#equation-representing-a-first-projection-by-an-analytic-representation-2) for every $L=H^*$, $H\in\mathcal H^{m\times m}$, by continuity. Its adjoint has the identical formula with $E^*$, and hence

$$
\|\mathcal D^* V\|^2+\|g^*\mathcal D^* V\|^2
                   \le 2\Re\langle\mathcal D^* V,V\rangle
$$

 for every matrix $V$, by expanding $\|(I+E^*)x-x\|\le\|x\|$ with $x=G^{-1/2}P_{\mathcal S}V$. Take $V=g u^t$ and $T=\mathcal D^* V$. The first condition of [(40.3.46)](#equation-representing-a-first-projection-by-an-analytic-representation-2) says precisely $\langle D-L,V\rangle=0$. Conjugating gives $\langle T,L\rangle=\langle V,L\rangle$, proving [(40.3.45)](#equation-representing-a-first-projection-by-an-analytic-representation).

<a id="part-representing-a-first-projection-by-an-the-self-test"></a>

#### (iii) The self-test

Take $u=Jg$, $y=\bar u=P_{\bar{\mathcal X}}g$, $p=\|y\|^2$. Put

$$
v=y-pg,\quad s^2=\|v\|^2=p(1-p),\quad
 A=T^*g,\quad N=\Pi T,\quad a=A-v/2 .
$$

 By [(40.3.44)](#equation-representing-a-first-projection-by-an-analytic-claim-and-limit-convention-2), $A\perp\mathcal X^m$. Since $T=gA^*+N$, the second inequality in [(40.3.45)](#equation-representing-a-first-projection-by-an-analytic-representation) gives

<a id="equation-representing-a-first-projection-by-an-analytic-the-self-test"></a>

$$
\|N\|^2+2\|a\|^2\le s^2/2 .
\tag{40.3.47}
$$

 Indeed $\Re\langle T,g u^t\rangle=\Re\langle A,y\rangle=\Re\langle A,v\rangle$. Taking $H=I,T$ in the first equality of [(40.3.45)](#equation-representing-a-first-projection-by-an-analytic-representation) yields

<a id="equation-representing-a-first-projection-by-an-analytic-the-self-test-2"></a>

$$
\int\operatorname{tr}N=p,\qquad
        \int\operatorname{tr}(N^2)=\langle Ng,v\rangle+\int (A^*g)^2 .
\tag{40.3.48}
$$

 For the first equality, $\int A^*g=0$. For the second, expand $(T-gA^*)^2$. Each cross trace integrates to zero since $Tg\in\mathcal X^m$ and $A\perp\mathcal X^m$. The last square must be retained. Also $\int u^t g(A^*g)=0$ by testing $A$ against $g(u^t g)\in\mathcal X^m$. Finally $g^*N=0$.

Write $n=Ng,\ d_1=g(A^*g)$. Then $n+d_1=Tg\perp A$, $d_1\perp v$ by the preceding tests, and $\int (A^*g)^2=\langle d_1,A\rangle$. Hence

<a id="equation-representing-a-first-projection-by-an-analytic-the-self-test-3"></a>

$$
\begin{aligned}
 \Re\int\operatorname{tr}(N^2)
   &=\Re\langle n,v/2-a\rangle\\
   &=\Re\langle n,(1-c)v/2-(1+c)a\rangle
                                  -c\Re\langle d_1,A\rangle
                    \qquad (c\in\mathbb R).
 \end{aligned}
\tag{40.3.49}
$$

 The second line adds a multiple of the zero real pairing of $n+d_1$ with $A$.

If $k=m-2=0$ then $N=0$ and $p=0$. Otherwise $N=\Pi N$. In block form relative to $\Pi$, the only block contributing to either trace is $\Pi N\Pi$. Its mean trace is $p$. Subtracting $(p/k)\Pi$ and using $|\operatorname{tr} U^2|\le\|U\|_{\rm HS}^2$ on the difference gives

<a id="equation-representing-a-first-projection-by-an-analytic-the-self-test-4"></a>

$$
\frac{2p^2}{k}\le
      \Re\int\operatorname{tr}(N^2)+\|\Pi N\Pi\|^2
       \le s^2/2+\Re\int\operatorname{tr}(N^2)-\|n\|^2-2\|a\|^2 .
\tag{40.3.50}
$$

 Here $\|NP\|=\|n\|$, and we dropped the nonnegative $\|NQ\|^2$.

<a id="part-representing-a-first-projection-by-an-the-two-squares"></a>

#### (iv) The two squares

Take $c=5/8$. In [(40.3.49)](#equation-representing-a-first-projection-by-an-analytic-the-self-test-3) the first pairing sees only $\Pi v,\Pi a$. Completing squares first in $\Pi a$ and then in $n$ gives

<a id="equation-representing-a-first-projection-by-an-analytic-the-two-squares"></a>

$$
\begin{aligned}
  &\Re\langle n,(1-c)v/2-(1+c)a\rangle-\|n\|^2-2\|\Pi a\|^2\\
  &\qquad\le
       \frac{(1-c)^2}{16(1-(1+c)^2/8)}\|\Pi v\|^2
                       =\frac9{686}\|\Pi v\|^2 .
 \end{aligned}
\tag{40.3.51}
$$

 For the remaining pairing put $x=P A,\ y_0=P v$. Then $d_1=P d_1$, $\|d_1\|=\|x\|$, and $d_1\perp y_0$. If $x\ne0$ put $t=-\Re\langle d_1,x\rangle/\|x\|^2$. Orthogonal subtraction in the real Hilbert space gives $\Re\langle x,y_0\rangle\le\|x\|\sqrt{1-t^2}\|y_0\|$. Hence

<a id="equation-representing-a-first-projection-by-an-analytic-the-two-squares-2"></a>

$$
\begin{aligned}
  -c\Re\langle d_1,A\rangle-2\|P a\|^2
  &\le \left(\frac{1-t^2}{2-ct}-\frac12\right)\|y_0\|^2\\
  &\le \left(\frac2{2+\sqrt{4-c^2}}-\frac12\right)\|y_0\|^2
                         \le \frac9{686}\|P v\|^2 .
 \end{aligned}
\tag{40.3.52}
$$

 The first line maximizes the quadratic in $\|x\|$ with leading coefficient $-(2-ct)$. The second maximizes over $-1\le t\le1$, at $t=c/(2+\sqrt{4-c^2})$. The final inequality follows by squaring with $c=5/8$, and the same final bound is immediate at $x=0$.

Adding [(40.3.51)](#equation-representing-a-first-projection-by-an-analytic-the-two-squares)–[(40.3.52)](#equation-representing-a-first-projection-by-an-analytic-the-two-squares-2) in [(40.3.50)](#equation-representing-a-first-projection-by-an-analytic-the-self-test-4) yields

$$
2p^2/k\le (1/2+9/686)p(1-p).
$$

 This implies [(40.3.43)](#equation-representing-a-first-projection-by-an-analytic-claim-and-limit-convention), by taking a subsequence realizing the limsup. All tests were on a common sequence of laws. No global approximation of $Jg$ was used.

<a id="part-representing-a-first-projection-by-an-remaining-gap"></a>

#### (v) Remaining gap

The trace representative records all first projection pairings against $\mathcal H$. For example, testing [(40.3.45)](#equation-representing-a-first-projection-by-an-analytic-representation) with $H=T$ uses two second norm factors in each integral. Testing with $H=T^2$ would require an extra bound, as would replacing $u$ by a product with a general entry of $T$. One possibility is to use the entire linear map $u\mapsto T$ and inputs obtained by applying bounded multiplier adjoints to $Jg$. Another is to sharpen [(40.3.50)](#equation-representing-a-first-projection-by-an-analytic-the-self-test-4) using the left and right projections of analytic representatives at once. The positive upper bound in [(40.3.43)](#equation-representing-a-first-projection-by-an-analytic-claim-and-limit-convention) gives no contradiction for $m>2$ and no sufficient criterion for the full theorem.

<a id="proposition-growing-direction-bounds-and-a-finite-kernel-minimization"></a>

### Proposition 40.3.6. Growing direction bounds and a finite kernel minimization (conditional)

Assume failure alone. The direction in the perturbation may concentrate. For a direction of bounded second norm the relevant small parameter here is its **squared global bound times the descent parameter**. We keep an explicit error through a finite choice of the testing kernel. This also gives an independent variational proof of the type of bound in [(40.3.43)](#equation-representing-a-first-projection-by-an-analytic-claim-and-limit-convention), a small improvement of the constant, and an enlargement of the space in [(40.3.45)](#equation-representing-a-first-projection-by-an-analytic-representation).

<a id="part-growing-direction-bounds-and-a-finite-estimates"></a>

#### (i) Estimates

Use the selected parents of [(40.1.39)](#equation-stability-under-analytic-row-perturbations-choosing-the-rows)–[(40.1.40)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the) and the exact laws of [Proposition 40.3.2(i)](#part-two-perturbations-and-the-first-projection-estimates). Thus $F$ is an algebra row on the closed bidisk of fixed length $m\ge2$, with $\delta-o(1)\le |F|\le1$. Its reciprocal inverse cost $\lambda$ tends to zero. Write

$$
l=1+\log(1/\lambda),\quad b=\lambda l(1+\log l)^2,\quad k=m-2 .
$$

 For any of the original exact probabilities $\nu$, take $X=\overline{A(\mathbb D^2)}^{L^2(\nu)}$, $J f=P_X\bar f$, and the normalized minimum $g$ with

$$
M_F^*1=\lambda g,\qquad Fg=\lambda,\qquad |g|=1\quad\nu\text{-a.e.}
$$

 A global bound $M$ means membership in the second norm closure of the algebra functions bounded by $M$ on the closed bidisk. Use the operator norm there, and Hilbert–Schmidt norms for integrated matrix squares. All unmarked norms are second norms. We use $(x,y)=\Re\langle x,y\rangle$ with first-argument linear complex inner products. Integrals are in $\nu$.

Let $h$ be any scalar of global bound $M\ge1$ with $\|h\|\le1$, and put

$$
L=\log(1/(bM^2)).
$$

 All estimates below are uniform for sufficiently large $L$. Constants may depend on the original class. In particular $M$ can be any moving $o(b^{-1/2})$. Then

<a id="equation-growing-direction-bounds-and-a-finite-kernel-estimates"></a>

$$
\begin{aligned}
 \|J(hg)\|^2&\le k/2+O(L^{-1/4}),\\
 \|J(hg)\|^2&\le
      \frac{43 k}{86+\sqrt{6667}+43 k}
       +O\big(L^{-1/4}+\|\Im h\|\big)\qquad(\|h\|=1).
 \end{aligned}
\tag{40.3.53}
$$

 A constant phase of $h$ can always be chosen before using the second inequality. For $h=1$ the denominator on the odds scale is $(86+\sqrt{6667})/43>343/88$. This gives a positive bound for $m>2$. No claim of vanishing is made there.

Here is the simultaneous bilinear form. Fix $0<T<\infty$. For $0\le s\le1$ let

$$
\begin{aligned}
 W_s(h)&=\frac{\|\Re h\|^2}{1+s}+\frac{\|\Im h\|^2}{1-s} \quad(s<1),
                  \qquad W_1(h)=\|\Re h\|^2/2,\\
 \alpha&=70s/43,\qquad c_s=\max\left\{
 \frac12+\frac{(s-\alpha/2)^2}{4(1-\alpha^2/8)},
               \frac{2}{2+\sqrt{4-(\alpha-s)^2}}\right\}.
 \end{aligned}
$$

 For all $u\in X^m$, $r_0\in X$ of norms at most one and $0\le t\le T$,

<a id="equation-growing-direction-bounds-and-a-finite-kernel-estimates-2"></a>

$$
\boxed{\begin{aligned}
  2t\left|\int h\,u^t g\right|
   &\le k W_s(h)+c_s t^2\|\bar u-g r_0\|^2\\
   &\quad+C_T\left(L^{-1/4}+\operatorname{dist}(r_0,\bar X)
                        +{\bf1}_{s=1}\|\Im h\|\right).
 \end{aligned}}
\tag{40.3.54}
$$

 The superscript $t$ means ordinary transpose. The cost of the discarded skew part at $s=1$ is included separately. Neither $u$ nor $r_0$ needs a global bound.

<a id="part-growing-direction-bounds-and-a-finite-linearizing-at-large-global-bound"></a>

#### (ii) Linearizing at large global bound

We refine [(40.3.10)](#equation-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic)–[(40.3.16)](#equation-two-perturbations-and-the-first-projection-the-first-matrix-and-the-two). Take an analytic matrix $H$ of global bound $D\ge1$, $\|H\|\le C_1$. Let $0<a<1/16$ satisfy $bD^2\le a$. There exists a matrix $Z$ of global bound $C_m D/a$ such that, writing $B_Z=Z^*g$,

<a id="equation-growing-direction-bounds-and-a-finite-kernel-linearizing-at-large-global-bound"></a>

$$
\begin{aligned}
   &FZ=0,\qquad B_Z\perp X^m,\qquad \|Z\|\le C,\\
   &\|Z\|^2+\|B_Z\|^2\le -2\Re\int\operatorname{tr}(H Z)
                                    +C/\sqrt{\log(1/a)},\\
   &\|P_{\bar X}(B_Z+Hg)\|\le C/\sqrt{\log(1/a)} .
 \end{aligned}
\tag{40.3.55}
$$

 Here the constants can depend on $C_1$. We only need sufficiently small $a$.

Indeed let $h_i$ be a row of $H$. At each dyadic $a\le r\le\sqrt a$ use the four columns of [(40.3.10)](#equation-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic) with row $h_i/D$, and the Fourier coefficients $G_j$ there. In the notation of [(40.3.11)](#equation-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic-2) multiply $W_r,V_r,Z_r$ by $D$ and denote the results by $W,V,Z^{(i)}$ for this scale. Thus

$$
W=D G_1/r,\quad V=D G_{-1}/r,\quad Z^{(i)}=V-g h_i G_{-2}.
$$

 The scaled second moment $E=D^2 E_r$ satisfies

$$
E\le C bD^2/r-2\Re\int h_i V,\quad \|W\|^2+\|V\|^2\le E,\quad
     \|G_0-g\|+\|G_{-2}\|\le 2r\sqrt E/D .
$$

 Consequently $E\le C$ by $\|h_i\|\le C_1$. Replacing $V$ by $Z^{(i)}$ costs $O(r)$ in second norm. Also $P_X(W^*g)=J(h_i G_0)$ by [(40.3.12)](#equation-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic-3), with error $O(r)$ upon replacing $G_0$ by $g$.

The important scaling occurs in [(40.3.14)](#equation-two-perturbations-and-the-first-projection-a-linearized-estimate-with-growing-directions-2). Write

$$
\mathcal L_r=(2D/r)\mathbb E_\theta
               \bar\theta[1-\Re(g^*G(\theta))]=-(g^*W+V^*g).
$$

 The brackets are nonnegative. Their mean integral equals

$$
C_0 b r-(r^2/D^2)\Re\int h_i V=O(r^2/D^2).
$$

 Hence $\|\mathcal L_r\|_1\le C r/D$ and $\|\mathcal L_r\|_\infty\le4D/r$. Their cross-scale inner products are bounded by $C\min(r/r',r'/r)$, with **no** $D$ loss. Averaging over the dyadics therefore gives second norm $O(1/\sqrt{\log(1/a)})$. After the preceding replacement and averaging, the corresponding column $W_i$ and kernel column $Z_i$ satisfy $g^* W_i+Z_i^*g=O(1/\sqrt{\log(1/a)})$ in second norm. The mean of $C bD^2/r$ is $O(1/\log(1/a))$, since $\sum_r r^{-1}\le 2/a$. Convexity in the averaged moment inequality, followed by $\|W_i\|\ge\|g^*W_i\|$, proves the quadratic bound in [(40.3.55)](#equation-growing-direction-bounds-and-a-finite-kernel-linearizing-at-large-global-bound). Conjugating the projection formula gives the last bound. The kernel condition is exact at each scale, and $Z_i^*g\perp X$ by testing $M_F^*1=\lambda g$ on $Z_i$ times analytic inputs. This also follows directly from [(40.3.12)](#equation-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic-3). Products of the global limits preserve their stated global bounds by joint approximation and the uniform pointwise bounds at the individual parent.

<a id="part-growing-direction-bounds-and-a-finite-a-direction-chosen-by-finite-minimization"></a>

#### (iii) A direction chosen by finite minimization

Multiply $u$ by a constant phase and $r_0$ by its conjugate so that $\int h\,u^t g=p_0\ge0$. Put

$$
v=\bar u-g r_0,\qquad \eta=\operatorname{dist}(r_0,\bar X).
$$

 For any globally bounded analytic matrix $Y$ with $FY=0$, use $B_Y=Y^*g$ and the real-linear isometric involution $S Y=Y^*$ on the ambient second norm space. Consider

$$
\begin{aligned}
 f(Y)&=-\|Y\|^2-\|B_Y\|^2-2\Re\int h\,\operatorname{tr}Y
                                      -2t(B_Y,v),\\
 \mathcal E(Y)&=-f(Y)+(s/2)(Y,SY).
 \end{aligned}
$$

 For each bound $D$, minimize $\mathcal E$ over the closed convex set of kernel matrices of global bound $D$. This minimum exists and is unique. The quadratic part is at least $\|Y\|^2/2$, the linear part costs at most $C_T\|Y\|$, and zero belongs to the set. For example a minimizing sequence is Cauchy by the midpoint inequality. All minimizers have norm at most $C_T$, and all minima belong to $[-C_T,0]$.

Set

$$
n=\lfloor\sqrt L\rfloor,\qquad D_j=M\exp(j\sqrt L/8)
                      \quad(0\le j\le n),\qquad a=\exp(-\sqrt L/16).
$$

 Among the $n$ successive pairs of sets some pair has minimum drop at most $C_T/n$. Write $K,\widehat K$ for the minimizers at the smaller and larger bounds $D_j,D_{j+1}$ in that pair. Strong convexity at the larger minimizer gives $\|K-\widehat K\|\le C_T n^{-1/2}$.

Take the **analytic direction**

$$
H=h I+(s/2)K .
$$

 It has bounded second norm and global bound at most $2D_j$. Since $b(2D_j)^2\le4e^{-3L/4}\le a$ for large $L$, [(40.3.55)](#equation-growing-direction-bounds-and-a-finite-kernel-linearizing-at-large-global-bound) supplies a $Z$ of bounded second norm and global bound at most $D_{j+1}$. For the latter use $C_m(2D_j)/a\le D_{j+1}$ for large $L$. Thus this output is admissible at the larger minimization. All errors in [(40.3.55)](#equation-growing-direction-bounds-and-a-finite-kernel-linearizing-at-large-global-bound) are $O_T(L^{-1/4})$.

By $B_Z\perp X^m$ we have $(B_Z,\bar u)=(B_Z,v)$. Also

$$
|(K g,g r_0)|\le C_T\eta .
$$

 Indeed $d_K=g^*K g\perp\bar X$ by testing $B_K$ against analytic multiples of $g$, and $\|d_K\|\le\|K\|$. The last line of [(40.3.55)](#equation-growing-direction-bounds-and-a-finite-kernel-linearizing-at-large-global-bound) now gives

$$
2t p_0=-2t(B_Z,v)-st(Kg,v)+O_T(L^{-1/4}+\eta).
$$

 The quadratic inequality in [(40.3.55)](#equation-growing-direction-bounds-and-a-finite-kernel-linearizing-at-large-global-bound) therefore implies

<a id="equation-growing-direction-bounds-and-a-finite-kernel-a-direction-chosen-by-finite-minimization"></a>

$$
2t p_0\le f(Z)-s(K,SZ)-st(Kg,v)+O_T(L^{-1/4}+\eta).
\tag{40.3.56}
$$

 This is where the factor $s/2$ in the direction is used.

We may replace $K$ on the right by $\widehat K$ at additional cost $O_T(L^{-1/4})$. By the first-order variational inequality for $\mathcal E$ at $\widehat K$, and concavity of $f$,

$$
f(Z)-s(\widehat K,SZ)\le f(\widehat K)-s(\widehat K,S\widehat K).
$$

 Indeed the derivative of $Y\mapsto (s/2)(Y,SY)$ there in the direction $Z-\widehat K$ is $s(\widehat K,S(Z-\widehat K))$. Thus [(40.3.56)](#equation-growing-direction-bounds-and-a-finite-kernel-a-direction-chosen-by-finite-minimization) gives a **single** bounded-second-norm kernel $Y=\widehat K$ with

<a id="equation-growing-direction-bounds-and-a-finite-kernel-a-direction-chosen-by-finite-minimization-2"></a>

$$
2t p_0\le f(Y)-s(Y,SY)-st(Yg,v)+O_T(L^{-1/4}+\eta).
\tag{40.3.57}
$$

 The kernel used in the direction need not equal the output. This argument never takes the pointwise adjoint of a measured matrix as an analytic direction.

<a id="part-growing-direction-bounds-and-a-finite-the-self-pairing"></a>

#### (iv) The self-pairing

Use $P=gg^*$, $Q=d_F d_F^*$, $\Pi=I-P-Q$, where

$$
d_F=(F^*-\lambda g)/\sqrt{|F|^2-\lambda^2}.
$$

 The positive gap ensures $\|QY\|\le C_\delta\lambda\|Y\|$. Write

$$
B=Y^*g,\quad C=\Pi Yg,\quad \Theta=\Pi Y\Pi,\quad
       x=g^* B,\quad d=g^*Yg=\bar x,\quad \ell=g^* v.
$$

 Here $B\perp X^m$, $d\perp\bar X$, and $\operatorname{dist}(\ell,\bar X)\le\eta$ since $g^*\bar u\in\bar X$. Consequently

$$
\begin{aligned}
  \Re\int h\,\operatorname{tr}Y&=\Re\int h\,\operatorname{tr}\Theta+O_T(\lambda),\\
  (Yg,v)&=(C,v)+O_T(\lambda+\eta),\\
  (C,B)&=-\Re\int d^2+O_T(\lambda).
 \end{aligned}
$$

 The first identity uses $\int h d=0$. The second and third follow by $Yg=C+gd+QYg$, $Yg\in X^m$ and $(gd,B)=\Re\int d^2$. In particular

<a id="equation-growing-direction-bounds-and-a-finite-kernel-the-self-pairing"></a>

$$
\begin{aligned}
 (Y,SY)&=\Re\int\operatorname{tr}\Theta^2+(C,B)+O_T(\lambda),\\
 \|Y\|^2&\ge\|B\|^2+\|C\|^2+\|\Theta\|^2 .
 \end{aligned}
\tag{40.3.58}
$$

 For the trace square discard blocks meeting $QY$ by Cauchy–Schwarz. The remaining terms besides $\Theta^2$ contribute $\Re\int d^2+2(C,B)$, proving the sign in [(40.3.58)](#equation-growing-direction-bounds-and-a-finite-kernel-the-self-pairing).

Writing $\Theta=\Theta_1+i\Theta_2$ with Hermitian $\Theta_j$ supported on $\Pi$, the contribution of this block in [(40.3.57)](#equation-growing-direction-bounds-and-a-finite-kernel-a-direction-chosen-by-finite-minimization-2) is bounded above by

$$
\begin{aligned}
 &-(1+s)\|\Theta_1\|^2-(1-s)\|\Theta_2\|^2
      -2\Re\int h\,\operatorname{tr}\Theta\\
 &\qquad\le kW_s(h)+C_T{\bf1}_{s=1}\|\Im h\|.
 \end{aligned}
$$

 Use $\|\Pi\|^2=k$ and complete the two squares, or bound the second linear term by $\sqrt k\|\Im h\|\|\Theta_2\|$ times two when $s=1$. All terms $O_T(\lambda)$ are absorbed in $O_T(L^{-1/4})$.

It remains to bound

<a id="equation-growing-direction-bounds-and-a-finite-kernel-the-self-pairing-2"></a>

$$
-2\|B\|^2-2t(B,v)-\|C\|^2-s(C,B)-st(C,v).
\tag{40.3.59}
$$

 Let $E=B+t v/2$. Replace $-s(C,B)$ by $-\alpha(C,B)-(\alpha-s)\Re\int d^2$, up to $O_T(\lambda)$. Then [(40.3.59)](#equation-growing-direction-bounds-and-a-finite-kernel-the-self-pairing-2) is bounded by $t^2\|v\|^2/2$ plus two expressions and $O_T(\lambda)$. The part perpendicular to $g$ is at most

$$
\begin{aligned}
 &-2\|(I-P)E\|^2-\|C\|^2-\alpha(C,E)
                                      -t(s-\alpha/2)(C,v)\\
 &\qquad\le \frac{(s-\alpha/2)^2}{4(1-\alpha^2/8)}
                                             t^2\|(I-P)v\|^2 .
 \end{aligned}
$$

 Complete the square in $(I-P)E$ and then in $C$.

For the part along $g$, set $\ell_0=P_{\bar X}\ell$, $x_0=P_{\bar X}x$, $x_1=x-x_0$. Changing $\ell$ to $\ell_0$ costs $O_T(\eta)$. Since $d=\bar x\perp\bar X$,

$$
\left|\int d^2\right|=|\langle d,x_1\rangle|\le\|x\|\|x_1\|.
$$

 Put $\beta=\alpha-s\ge0$ and $\theta=1-\sqrt{1-\beta^2/4}$. Then $\beta\|x\|\|x_1\|\le\theta\|x\|^2+(2-\theta)\|x_1\|^2$ by $\theta(2-\theta)=\beta^2/4$, also valid for $\beta=0$. We obtain

$$
\begin{aligned}
  -2\|x+t\ell_0/2\|^2-\beta\Re\int d^2
   &\le -2\|x_0+t\ell_0/2\|^2+\theta\|x_0\|^2\\
   &\le \left(\frac{2}{2+\sqrt{4-\beta^2}}-\frac12\right)
                                              t^2\|\ell_0\|^2 .
 \end{aligned}
$$

 This bounds [(40.3.59)](#equation-growing-direction-bounds-and-a-finite-kernel-the-self-pairing-2) by $c_s t^2\|v\|^2+O_T(\lambda+\eta)$ and proves [(40.3.54)](#equation-growing-direction-bounds-and-a-finite-kernel-estimates-2).

<a id="part-growing-direction-bounds-and-a-finite-consequences-and-checks-on-the-constants"></a>

#### (v) Consequences and checks on the constants

Put $u=J(hg)$, $p=\|u\|^2$, so that $\int h u^t g=p$. For $s=0$, $t=2$, $r_0=0$ we have $c_s=1/2$, giving the first inequality of [(40.3.53)](#equation-growing-direction-bounds-and-a-finite-kernel-estimates). A stronger version at $\|h\|=1$ uses $r_0=p h$, for which

$$
\|\bar u-g r_0\|^2=p(1-p),\qquad
          \operatorname{dist}(r_0,\bar X)=p\,\operatorname{dist}(h,\bar X).
$$

 Thus even for complex directions the leading bound for $p$ is $k/(2+k)$ if $\operatorname{dist}(h,\bar X)\to0$. At $s=1$ we have

$$
c_1=\max\left\{\frac12+\frac{32}{2473},\frac{86}{86+\sqrt{6667}}\right\}
                         =\frac{86}{86+\sqrt{6667}}<\frac{176}{343}.
$$

 Both comparisons follow by squaring the positive sides after isolating the radical. Use $W_1(h)\le1/2$ and $\operatorname{dist}(h,\bar X)\le2\|\Im h\|$. In either case [(40.3.54)](#equation-growing-direction-bounds-and-a-finite-kernel-estimates-2) takes the form

$$
2t p\le a_0+c_s t^2 p(1-p)+\mathrm{error}
$$

 with $a_0=k$ at $s=0$ and $a_0=k/2$ at $s=1$. Take $t=c_s^{-1}+a_0$, a fixed class constant. The left side minus the leading right side vanishes at $p_*=a_0c_s/(1+a_0c_s)$ and increases with derivative at least $c_s t^2$ for $p\ge p_*$. This proves the claimed error estimates without division by $1-p$.

As a separate signed test, suppose a global scalar $U$ has bound one and $\|U-\mathbf1_E\|\le\xi\sqrt{\nu(E)}$ for some measurable set of positive mass, $0\le\xi\le1/2$. If $\nu(E)/b\to\infty$, use $h=U/\|U\|$ in [(40.3.53)](#equation-growing-direction-bounds-and-a-finite-kernel-estimates), so $M\le2/\sqrt{\nu(E)}$ and $\|\Im h\|\le2\xi$. By contraction of the projection,

<a id="equation-growing-direction-bounds-and-a-finite-kernel-consequences-and-checks-on-the-constants"></a>

$$
\frac{\|J(\mathbf1_E g)\|^2}{\nu(E)}
     \le \frac{43 k}{86+\sqrt{6667}+43 k}
             +O\left(\xi+(\log(\nu(E)/b))^{-1/4}\right).
\tag{40.3.60}
$$

 Indeed $\|h-\mathbf1_E/\sqrt{\nu(E)}\|\le2\xi$ by the reverse triangle inequality. This is the projection **in the original law**, not a claim that the conditioned law is exact. There is no assumption that arbitrary sets admit these analytic approximations.

For a finite measurable partition $\{E_j\}$ of arbitrary moving size, suppose $U_j$ are analytic global limits and

$$
\sum_j\|U_j-\mathbf1_{E_j}\|^2\le\xi^2,\qquad
 R^2=\mathbb E_\sigma D_\sigma^2,\qquad bR^2\to0 ,
$$

 where the $\sigma_j$ are independent uniform real signs and $D_\sigma\ge1$ is a global bound for $\sum_j\sigma_j U_j$. For example a common global column bound $D\ge1$ on $n$ entries permits $R^2=nD^2$. Then

<a id="equation-growing-direction-bounds-and-a-finite-kernel-consequences-and-checks-on-the-constants-2"></a>

$$
\sum_j\|J(\mathbf1_{E_j}g)\|^2
  \le \frac{43 k}{86+\sqrt{6667}+43 k}
            +O\left(\xi+(\log(1/(bR^2)))^{-1/4}\right).
\tag{40.3.61}
$$

 There is **no lower bound on individual masses** here. In fact the signed indicator sum has norm one, and the root mean square over signs of its second norm error from the signed analytic sum is at most $\xi$. Discard signs where that error exceeds $1/2$ or $bD_\sigma^2>(bR^2)^{1/2}$, at probability cost at most $4\xi^2+(bR^2)^{1/2}$. On the other signs normalize the analytic sum as in [(40.3.60)](#equation-growing-direction-bounds-and-a-finite-kernel-consequences-and-checks-on-the-constants), at global bound at most $2D_\sigma$. Its imaginary part and the projection comparison each cost at most twice the error for that sign in second norm. Average and use contraction for discarded signs, and the sign isometry on the left. For $\xi\ge1/2$ the asserted form follows directly by contraction.

<a id="part-growing-direction-bounds-and-a-finite-larger-test-space-for-the-trace-representation"></a>

#### (vi) Larger test space for the trace representation

In [Proposition 40.3.5(i)](#part-representing-a-first-projection-by-an-claim-and-limit-convention)–[Proposition 40.3.5(ii)](#part-representing-a-first-projection-by-an-representation) enlarge the generating families for $\mathcal H,\mathcal S$ to sequences of bounded second norm with global bounds $D\ge1$ allowed to vary subject to

$$
bD^2\longrightarrow0 .
$$

 For $\mathcal S$ retain the exact kernel condition. Take the same closed spans in the Hilbert ultraproduct. Then [(40.3.44)](#equation-representing-a-first-projection-by-an-analytic-claim-and-limit-convention-2)–[(40.3.46)](#equation-representing-a-first-projection-by-an-analytic-representation-2) continue to hold for those enlarged spaces, with a single linear choice in [(40.3.45)](#equation-representing-a-first-projection-by-an-analytic-representation). In fact for a generating direction $H$, apply [(40.3.55)](#equation-growing-direction-bounds-and-a-finite-kernel-linearizing-at-large-global-bound) with $a=(bD^2)^{1/8}$ on a tail. The output has squared global bound times $b$ at most $C_m(bD^2)^{3/4}$, so $-Z$ defines an element of the enlarged kernel space. With $L_0=H^*$, [(40.3.55)](#equation-growing-direction-bounds-and-a-finite-kernel-linearizing-at-large-global-bound) gives exactly [(40.3.46)](#equation-representing-a-first-projection-by-an-analytic-representation-2) for $D_0=-Z$. The equations [(40.3.44)](#equation-representing-a-first-projection-by-an-analytic-claim-and-limit-convention-2) follow first on generators and then by continuity, just as at common global bound. The linear choice and adjoint construction of [Proposition 40.3.5(ii)](#part-representing-a-first-projection-by-an-representation) uses only closed Hilbert spaces, the projection equation and the quadratic bound just verified. Finite linear combinations stay in the generating families, and the construction extends by continuity as there. In particular [(40.3.45)](#equation-representing-a-first-projection-by-an-analytic-representation) can be tested against the representative itself. This enlargement permits concentration on shrinking sets with mass much larger than $b$ when the corresponding functions have the global bounds. It provides no general closure under products of two unbounded sequences.

<a id="part-growing-direction-bounds-and-a-finite-scope-and-further-test"></a>

#### (vii) Scope and further test

The finite argument gives a rate on the original laws even for moving directions. Its only use of the row gap beyond the selected perturbations is the control of $QY$. No assertion about norms of local multipliers in the global algebra has been used. At $bD^2$ bounded away from zero the scaled second moment term $C bD^2/r$ need not be bounded as $r\downarrow0$. This is a limitation of the current estimate. Another limitation is the positive coefficient in [(40.3.53)](#equation-growing-direction-bounds-and-a-finite-kernel-estimates) when $m>2$.

One possibility is to use [(40.3.54)](#equation-growing-direction-bounds-and-a-finite-kernel-estimates-2) with $r_0$ ranging over near-real analytic functions, to measure the part of $g^*\bar u$ captured by them, simultaneously with matrix trace tests from the enlarged [(40.3.45)](#equation-representing-a-first-projection-by-an-analytic-representation). For growing test functions a necessary check before multiplying representatives is a bound on the second norm of the product. Neither that bound nor a contradiction at the first projection is established here.

<a id="proposition-a-logarithmic-penalty-and-the-full-series-of-alternating-projections"></a>

### Proposition 40.3.7. A logarithmic penalty and the full series of alternating projections (conditional)

Assume failure alone. We retain two nonnegative terms in [(40.3.55)](#equation-growing-direction-bounds-and-a-finite-kernel-linearizing-at-large-global-bound). The variation of the Fourier coefficients between scales pays for the tangency error. The projection estimate then controls every power of the angle operator in a single sum. In particular the first projection of **any scalar contraction of the column by an analytic row** has a bound independent of the row length in the leading constant. The estimates are necessary conditions, with no proof of vanishing at degree one.

<a id="part-a-logarithmic-penalty-and-the-full-results"></a>

#### (i) Results

Use the selected $F,\lambda,\nu,g,X,J$ and the global bounds of [Proposition 40.3.2(i)](#part-two-perturbations-and-the-first-projection-estimates) on the original exact laws. Thus the fixed row length is $m\ge2$, the closed bidisk gap is $\delta-o(1)$, the supremum norm is at most one, $M_F^*1=\lambda g,\ Fg=\lambda,\ |g|=1$ on the law, $\lambda\to0$. Put

$$
b=\lambda l(1+\log l)^2,\quad l=1+\log(1/\lambda),\quad
 d_0=(F^*-\lambda g)/\sqrt{|F|^2-\lambda^2},\quad
 Q=d_0d_0^*,\quad P=gg^*,\quad \Pi=I-Q-P .
$$

 Use $P_X,P_{\bar X}$ for the Hilbert projections, $J f=P_X\bar f$, and unmarked norms for integrated second norms with Hilbert–Schmidt norms for matrix values.

Let $h$ be a row of length $m$, $\|h\|\le1$, of global bound $D\ge1$ as in [Proposition 40.3.6](#proposition-growing-direction-bounds-and-a-finite-kernel-minimization), so it may be a second norm limit of algebra rows of this bound at the individual parent. Assume

$$
L=\log(1/(bD^2))
$$

 is sufficiently large. Write $a=hg$. For constants depending only on the starting class one has

<a id="equation-a-logarithmic-penalty-and-the-full-series-results"></a>

$$
\boxed{\qquad
        2\sum_{j\ge1}(1+C_0/L)^{-j}\|J^j a\|^2
                     \le \|h\Pi\|^2+C_1/L .\qquad}
\tag{40.3.62}
$$

 In particular

<a id="equation-a-logarithmic-penalty-and-the-full-series-results-2"></a>

$$
\|J(hg)\|^2\le
       (3-2\sqrt2)(\|h\|^2-\|hQ\|^2)+O(1/L).
\tag{40.3.63}
$$

 The bound applies also to an analytic matrix $H$ with $m$ columns and a fixed number of rows by entrywise application to the output, provided $\|H\|\le1$ and the same global bound holds. Only the additive error constant needs multiplication by the number of rows. Formula [(40.3.62)](#equation-a-logarithmic-penalty-and-the-full-series-results) for $H=I$, applying the row estimates directly, gives

<a id="equation-a-logarithmic-penalty-and-the-full-series-results-3"></a>

$$
2\sum_{j\ge1}(1+C_0/L)^{-j}\|J^j g\|^2
       \le m-2+O_m(1/L),\qquad L=\log(1/b).
\tag{40.3.64}
$$

 For $g$ itself [(40.3.53)](#equation-growing-direction-bounds-and-a-finite-kernel-estimates) retains a better estimate at the first power.

Here is the finite estimate behind [(40.3.62)](#equation-a-logarithmic-penalty-and-the-full-series-results). For some column $Z$ of global bound at most $C D\exp(L/2)$, writing $A=Z^*g$,

<a id="equation-a-logarithmic-penalty-and-the-full-series-results-4"></a>

$$
\begin{aligned}
 FZ=0,\qquad A\perp X,\qquad \|Z\|\le C,\qquad
  \|Z\|^2+\|A\|^2+cL\|P_{\bar X}(A-a)\|^2
                \le 2\Re\int h Z+C/L .
 \end{aligned}
\tag{40.3.65}
$$

 The sign of $Z$ here is reversed from [(40.3.55)](#equation-growing-direction-bounds-and-a-finite-kernel-linearizing-at-large-global-bound). The same proof permits replacing the exponent $1/2$ by any fixed $\beta\in(0,1)$, with constants allowed to depend on $\beta$.

<a id="part-a-logarithmic-penalty-and-the-full-keeping-the-slack-and-the-variance"></a>

#### (ii) Keeping the slack and the variance

Fix $\beta$ as above. Use all dyadic $r_i$ in $[e^{-\beta L},e^{-\beta L/2}]$, in decreasing order starting at index zero. Their number $n$ is comparable to $L$. Write $t_i=r_i/D$. Use the four phases of [(40.3.10)](#equation-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic) at $h/D$ with radius $r_i$. Thus the four global contractions $G_i(\theta)$ solve

$$
(F-\lambda t_i\theta h)G_i(\theta)=(1-C_* b r_i)\lambda ,
            \qquad\theta^4=1.
$$

 Write

$$
B_{i,j}=\mathbb E_\theta\bar\theta^j G_i(\theta),\quad
 U_i(\theta)=\frac{G_i(\theta)-g}{t_i},\quad
 W_i=B_{i,1}/t_i,\quad V_i=B_{i,-1}/t_i,\quad
 Z_i=-V_i+g h B_{i,-2}.
$$

 The last three arrays are columns. From the Fourier equations and the norming identity,

<a id="equation-a-logarithmic-penalty-and-the-full-series-keeping-the-slack-and-the-variance"></a>

$$
FZ_i=0,\quad Z_i^*g\perp X,\quad
             P_{\bar X}(g^*W_i)=P_{\bar X}(h B_{i,0}).
\tag{40.3.66}
$$

 In fact $FW_i=\lambda h B_{i,0}$, so the last identity follows by testing against all analytic factors. Define

$$
E_i=\mathbb E_\theta\|U_i(\theta)\|^2,\qquad
 \sigma_i=t_i^{-2}\mathbb E_\theta\int (1-|G_i(\theta)|^2).
$$

 As in [(40.3.11)](#equation-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic-2), retaining the slack gives the equality

$$
E_i+\sigma_i=2C_* bD^2/r_i-2\Re\int h V_i .
$$

 Indeed $\int g^*G_i(\theta)=1-C_* b r_i+t_i\theta\int hG_i(\theta)$. Thus $E_i+\sigma_i\le C$, using $\|V_i\|\le\sqrt{E_i}$ and $bD^2/r_i\le e^{-(1-\beta)L}$. Also

$$
\|Z_i+V_i\|+\|h(B_{i,0}-g)\|\le Cr_i
$$

 by Parseval and the global bound on $h$.

Use $\mathbb E_i$ for the uniform average over scale indices. Write $Z,W,U$ for the averages of $Z_i,W_i,U_i$, respectively, with $U$ still a function of the phase. Put

$$
\Delta=\mathbb E_i\big(\sigma_i+
                      \mathbb E_\theta\|U_i(\theta)-U(\theta)\|^2\big).
$$

 Then $\mathbb E_i(E_i+\sigma_i)=\Delta+\mathbb E_\theta\|U(\theta)\|^2$. Parseval for $U$, [(40.3.66)](#equation-a-logarithmic-penalty-and-the-full-series-keeping-the-slack-and-the-variance), and the exponentially small replacements give, for some $\epsilon_\beta>0$,

<a id="equation-a-logarithmic-penalty-and-the-full-series-keeping-the-slack-and-the-variance-2"></a>

$$
\|W\|^2+\|Z\|^2+\Delta\le
        2\Re\int hZ+O(e^{-\epsilon_\beta L}),\quad
 \|P_{\bar X}(g^*W-a)\|\le C e^{-\epsilon_\beta L}.
\tag{40.3.67}
$$

 The global bound asserted for $Z$ follows from $1/t_i\le D e^{\beta L}$.

<a id="part-a-logarithmic-penalty-and-the-full-a-variance-bound-for-the-tangency-error"></a>

#### (iii) A variance bound for the tangency error

The improvement over the direct cross-scale estimate is

<a id="equation-a-logarithmic-penalty-and-the-full-series-a-variance-bound-for-the-tangency"></a>

$$
\|g^*W-A\|\le
                      C\left(n^{-1}+\sqrt{\Delta/n}\right).
\tag{40.3.68}
$$

 To prove it let

$$
L_i=\frac{2}{t_i}\mathbb E_\theta\bar\theta
                     [1-\Re(g^*G_i(\theta))]
                 =-(g^*W_i+V_i^*g).
$$

 Then $|L_i|\le4/t_i$. The exact identity $2(1-\Re(g^*G_i))=|G_i-g|^2+1-|G_i|^2$ holds pointwise. For $j=j(i)=\lfloor i/2\rfloor$ it gives

$$
\begin{aligned}
 |L_i|&\le M_i+R_i,\\
 M_i&=2 t_i\mathbb E_\theta|U_j(\theta)|^2,\\
 R_i&=2 t_i\mathbb E_\theta|U_i(\theta)-U_j(\theta)|^2
                +t_i^{-1}\mathbb E_\theta(1-|G_i(\theta)|^2).
 \end{aligned}
$$

 The earlier index gives a better supremum bound. Indeed $|U_j|\le 2/t_j$ and $E_j\le C$, so

$$
\|M_i\|\le C t_i/t_j
                              =C 2^{-\lceil i/2\rceil}.
$$

 Its average costs $O(1/n)$. For the remainder use $R_i'=\min(R_i,4/t_i)$, so $|L_i|\le M_i+R_i'$. Then

$$
\|R_i'\|_1\le t_i d_i,\qquad
       d_i=2\mathbb E_\theta\|U_i(\theta)-U_{j(i)}(\theta)\|^2+\sigma_i,
                    \qquad\sum_i d_i\le C n\Delta .
$$

 The last estimate follows by subtracting the same $U$ in both terms and using that $i\mapsto\lfloor i/2\rfloor$ has multiplicity at most two. For $i\ge k$ use the first norm at $i$ and the supremum at $k$, giving

$$
\int R_i'R_k'\le4 d_i 2^{k-i}.
$$

 Summing over the triangle bounds the squared norm of $\mathbb E_i R_i'$ by $C\Delta/n$. Replacing the mean of $-V_i$ by $Z$ costs exponentially little. This proves [(40.3.68)](#equation-a-logarithmic-penalty-and-the-full-series-a-variance-bound-for-the-tangency).

Since $\|W\|\ge\|g^*W\|$ and the second norms are bounded,

$$
\|W\|^2\ge\|A\|^2-\Delta/4-C/n,\qquad
       cL\|P_{\bar X}(A-a)\|^2\le\Delta/2+C/n
$$

 by Young's inequality, [(40.3.67)](#equation-a-logarithmic-penalty-and-the-full-series-keeping-the-slack-and-the-variance-2)–[(40.3.68)](#equation-a-logarithmic-penalty-and-the-full-series-a-variance-bound-for-the-tangency), and a sufficiently small fixed $c>0$. Substitution proves [(40.3.65)](#equation-a-logarithmic-penalty-and-the-full-series-results-4).

<a id="part-a-logarithmic-penalty-and-the-full-summing-all-alternating-projections"></a>

#### (iv) Summing all alternating projections

We have $\|QZ\|\le C_\delta\lambda\|Z\|$ by $FZ=0$. Moreover $\int hP Z=\int a\bar A=0$. Thus the right side of [(40.3.65)](#equation-a-logarithmic-penalty-and-the-full-series-results-4) only needs the transverse coefficient $h\Pi$, up to $O(\lambda)$. Completing its square gives

<a id="equation-a-logarithmic-penalty-and-the-full-series-summing-all-alternating-projections"></a>

$$
2\|A\|^2+cL\|P_{\bar X}(A-a)\|^2+\|\Pi(Z-h^*)\|^2
                   \le \|h\Pi\|^2+C/L .
\tag{40.3.69}
$$

 The two units on $\|A\|^2$ use $\|PZ\|=\|A\|$.

Put $\mathcal U=P_{\bar X}|_{X^\perp}$, $y=P_{\bar X}a$, $S=P_{\bar X}P_X|_{\bar X}$, $\tau=2/(cL)$. The first two terms on the left are at least

$$
2\langle(\mathcal U\mathcal U^*+\tau I)^{-1}y,y\rangle
       =2\sum_{j=1}^\infty (1+\tau)^{-j}
                              \langle S^{j-1}y,y\rangle .
$$

 Indeed the minimum over $A\in X^\perp$ is attained at $\mathcal U^*(\mathcal U\mathcal U^*+\tau I)^{-1}y$ by completing the Hilbert square. Also $\mathcal U\mathcal U^*=I-S$ on $\bar X$. On that space $S$ is the conjugate of the positive contraction $J^2=P_XP_{\bar X}|_X$. As $\bar y=Ja$, this gives $\langle S^{j-1}y,y\rangle=\|J^j a\|^2$. Here $J$ is antilinear and symmetric in the sense $\langle J f,k\rangle=\langle J k,f\rangle$, so equivalently $\|J^j a\|^2=\langle (J^2)^j a,a\rangle$. This proves [(40.3.62)](#equation-a-logarithmic-penalty-and-the-full-series-results) with $C_0=2/c$, even retaining the third term of [(40.3.69)](#equation-a-logarithmic-penalty-and-the-full-series-summing-all-alternating-projections).

For clarity, put $w=\|a\|^2,\ v=\|h\Pi\|^2,\ p=\|J a\|^2$. If $w>0$, Jensen's inequality for the spectral measure of $J^2$ at $a$, normalized by $w$, gives

$$
\frac{2 w p}{(1+\tau)w-p}\le v+C_1/L .
$$

 Thus

$$
p\le (1+\tau)\frac{w(v+C_1/L)}{2w+v+C_1/L}
       \le (1+\tau)(3-2\sqrt2)(w+v+C_1/L).
$$

 The last inequality uses the maximum of $x(1-x)/(1+x)$ for $0\le x\le1$. The case $w=0$ is immediate. Since $w+v=\|h\|^2-\|hQ\|^2$, this proves [(40.3.63)](#equation-a-logarithmic-penalty-and-the-full-series-results-2).

<a id="part-a-logarithmic-penalty-and-the-full-spectral-tail-and-scope"></a>

#### (v) Spectral tail and scope

Let $E$ be the spectral resolution of $J^2$ on $X$. For $0\le t<1$, [(40.3.62)](#equation-a-logarithmic-penalty-and-the-full-series-results) gives

<a id="equation-a-logarithmic-penalty-and-the-full-series-spectral-tail-and-scope"></a>

$$
\|E([1-t,1])a\|^2\le
          \frac{t+C_0/L}{2(1-t)}\big(\|h\Pi\|^2+C_1/L\big).
\tag{40.3.70}
$$

 Indeed the spectral integrand is $2s/(1+C_0/L-s)$. Thus for instance $\|J^j a\|^2\le C(1/j+1/L)$ at every $j\ge1$, also directly by monotonicity and summing the first $\min(j,\lfloor L\rfloor)$ terms of [(40.3.62)](#equation-a-logarithmic-penalty-and-the-full-series-results). In the limiting spaces of [Proposition 40.3.6(vi)](#part-growing-direction-bounds-and-a-finite-larger-test-space-for-the-trace-representation) we get

<a id="equation-a-logarithmic-penalty-and-the-full-series-spectral-tail-and-scope-2"></a>

$$
2\sum_{j\ge1}\|J^j(hg)\|^2\le\|h\Pi\|^2
                      \qquad(h\in\mathcal H^{1\times m}).
\tag{40.3.71}
$$

 Use first a fixed finite partial sum on generators, with a fixed rescaling to meet the second norm hypothesis. Extend the finite inequality by continuity to the closed span and finally increase the number of terms. Here $J$ acts coordinatewise in the ultraproduct. No uniform exchange of a limit with an uncontrolled infinite sum is needed.

The projection on the left of [(40.3.63)](#equation-a-logarithmic-penalty-and-the-full-series-results-2) is of a scalar analytic contraction $hg$. Summing [(40.3.63)](#equation-a-logarithmic-penalty-and-the-full-series-results-2) on the $m$ coordinate rows costs a dimension factor. In [(40.3.64)](#equation-a-logarithmic-penalty-and-the-full-series-results-3) a spectral measure supported at a small positive number already satisfies the limiting sum bound for $m>2$, so the displayed sum constraint alone cannot force the first projection to vanish. One possibility is to combine [(40.3.69)](#equation-a-logarithmic-penalty-and-the-full-series-summing-all-alternating-projections), keeping its third term, with the self-test of [Proposition 40.3.5](#proposition-representing-a-first-projection-by-an-analytic-kernel-matrix) on the same law, or to use a family of directions selected by the spectral projections in [(40.3.70)](#equation-a-logarithmic-penalty-and-the-full-series-spectral-tail-and-scope). In the latter approach one must check their global bounds. The Hilbert spectral projections have no automatic algebra bound. Nothing here proves strictness or rules out failure.

<a id="section-alternating-projections-and-trace-corrections"></a>

## 40.4. Alternating projections and trace corrections

Allowing separate trace corrections at several shifts gives a test of which phase moments are still missing. For pairs an angular resolvent describes this restriction. At length three the exterior defect provides a different comparison with the first projection.

<a id="proposition-multiple-shifts-with-independent-trace-corrections"></a>

### Proposition 40.4.1. Multiple shifts with independent trace corrections (conditional)

Assume failure for pairs, without a slice assumption. In the spectral distance test of [(40.3.23)](#equation-the-inverse-law-and-distances-at-two-statements-and-order-of-limits), the row correction can be selected **independently at each center** while retaining a linear loss on opposite shifts. A regular grid of at least four points gives a larger loss. With a common correction we prove a transport inequality and a loss above $0.9978$ times the radius in the circular mean. We also allow shrinking radii on a specified scale.

<a id="part-multiple-shifts-with-independent-trace-corrections-bounds"></a>

#### (i) Bounds

Use the exact phase law $\mu$ and notation $M,F,h,T,H,\ell,\Lambda$ of [(36.2.1)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-attainment-in-the-analytic-closure)–[(36.2.3)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities-2) and [Proposition 40.3.3](#proposition-the-inverse-law-and-distances-at-two-shifts-of-the). In particular $\ell$ integrates against $\mu$, $H$ is the second-norm analytic closure, $M$ is the infimum algebra inverse cost of the selected row, and $\Lambda$ is the polylogarithmic bound there. Fix $0\le\beta<1$. As in [Proposition 40.3.3](#proposition-the-inverse-law-and-distances-at-two-shifts-of-the) take

$$
\begin{aligned}
  &\mathcal B=H\cap L^\infty(\mu),\quad
     B=T+F D\in\mathcal B,\quad D\in H\oplus H,\quad
         \|D\|_2\le M^\beta,\\
  &d_B(\lambda)=\operatorname{dist}
             \big(\lambda,\operatorname{spec}_{\mathcal B}(B)\big),
     \qquad d_{\rm sup}(\lambda)=\sup_D d_B(\lambda),\\
  &x_*=\sqrt2-1,\qquad \omega=(\log\Lambda/\log M)^2.
 \end{aligned}
$$

 The supremum is for the same pair and exact law. It is finite, since $\|B\|_2$ is bounded for fixed $M$ and the spectrum contains the essential range. Both distances and their supremum are 1-Lipschitz. We have $d_{\rm sup}(0)\le x_*+O(\omega)$.

Let $s\downarrow0,\ M\to\infty,\ \omega=o(s)$. For any rotated regular $N$-point grid $u_j$ on the unit circle,

<a id="equation-multiple-shifts-with-independent-trace-corrections-bounds"></a>

$$
\boxed{\qquad
   \frac1N\sum_{j=1}^N d_{\rm sup}(s u_j)
                   \le x_*-s\,c_N+o(s),\qquad
 c_N=
 \begin{cases}
     1/(2\sqrt2),&N=2,\\
     0.4589,&N=3,\\
     1/2,&N\ge4 .
 \end{cases}
 \qquad}
\tag{40.4.1}
$$

 The last bound applies also to the circular mean and allows arbitrarily growing $N$. In fact it holds for any probability on the directions annihilating the powers 1, 2 and 3. For any two bounded complex numbers $u,v$,

<a id="equation-multiple-shifts-with-independent-trace-corrections-bounds-2"></a>

$$
d_{\rm sup}(su)+d_{\rm sup}(sv)
          \ \le\ 2x_*-\frac{s}{2\sqrt2}|u-v|+o(s).
\tag{40.4.2}
$$

For one common $B$, using normalized circle measure $dm$,

<a id="equation-multiple-shifts-with-independent-trace-corrections-bounds-3"></a>

$$
\begin{aligned}
  \tfrac12\big(d_B(s)+d_B(-s)\big)&\le x_*-0.6183s+o(s),\\
  \int_{\mathbb T} d_B(su)\,dm(u)&\le x_*-0.9978s+o(s).
 \end{aligned}
\tag{40.4.3}
$$

 The first line is invariant under rotating the centers. [Proposition 40.4.1(vii)](#part-multiple-shifts-with-independent-trace-corrections-angular-grids-with-a-common-correction) gives a continuous family of bounds for other measures, including finite grids. If $d_B(0)=x_*+o(s)$ for this same correction, then $d_B(su)=x_*-s|u|+o(s)$ on compact sets of $u$.

The errors are uniform in the sequential sense under the stated conditions, including bounded families of $u,v$ in [(40.4.2)](#equation-multiple-shifts-with-independent-trace-corrections-bounds-2). These statements also imply their versions with the row limit first and the radius limit second, by diagonal selection. Neither positive distance nor attainment at the origin is assumed.

<a id="part-multiple-shifts-with-independent-trace-corrections-a-finite-positive-test"></a>

#### (ii) A finite positive test

Write $\lambda=su$ with $u$ bounded. Whenever $x=d_B(\lambda)\to x_*$, set

$$
a=(B-\lambda)^{-1},\quad g=xa,\quad z=gh,\quad X=x+\lambda g,
       \quad p=1+x,\quad \tau=\ell(T^2).
$$

 Then $\|g\|_\infty=1$, as in [Proposition 40.3.3](#proposition-the-inverse-law-and-distances-at-two-shifts-of-the), and $\|X\|_\infty\le r<1$ for a fixed $r$. The test also works for any positive normalization $x\le d_B(\lambda)$ staying in a fixed compact subinterval of $(0,1)$. In this case $|g|\le1$.

Take $n=\lfloor (1-\beta)\log M/(16\log\Lambda)\rfloor$, eventually at least 2. Let $J_n(t)$ be the normalization to integral one of $\left|\sum_{l=0}^{n-1}e^{ilt}\right|^4$ under $dt/(2\pi)$ on $[-\pi,\pi]$. Its second moment is $O(n^{-2})$. Indeed the unnormalized integral is at least $c n^3$ from $|t|\le1/n$, and its second moment is $O(n)$ by the bound $C\min(n^4,|t|^{-4})$. For real coefficients $b_j=\int e^{ijt}J_n(t)\,dt/(2\pi)$ we therefore have $1-b_j=O(j^2/n^2)$. Define

<a id="equation-multiple-shifts-with-independent-trace-corrections-a-finite-positive-test"></a>

$$
K_n(z)=1+2\Re\sum_{j=1}^{2n-2}(-1)^j b_j z^j
          \ \ge\ \frac{1-|z|^2}{|1+z|^2+C n^{-2}}
                         \qquad (|z|\le1).
\tag{40.4.4}
$$

 Indeed inside the circle this is the average against $J_n$ of $(1-|z|^2)/|1+e^{it}z|^2$. Use Jensen on the reciprocal denominator, then continuity for the boundary.

Put $F_0=\ell(K_n(z)),\ G_j=\ell(\bar h^j K_n(z))$ for $j=1,2$ and $A_i=\ell((1+X)^{i-2})$ for $i=0,1$. We claim

<a id="equation-multiple-shifts-with-independent-trace-corrections-a-finite-positive-test-2"></a>

$$
\begin{aligned}
 F_0&=2\Re A_0-1+O(\omega),\\
 G_1&=-\ell\!\left(\frac{g}{(1+X)^2}\right)+
        \frac{\bar\lambda}{p}
       \left(\overline{A_0}-1+\frac{\overline{A_1}-1}{p}\right)
            +O(\omega),\\
 G_2&=\ell\!\left(\frac{g^2}{(1+X)^2}\right)
             +\frac{3+2x}{p^2}\bar\tau+O(\omega+s^2).
 \end{aligned}
\tag{40.4.5}
$$

 Here are the error details extending [(40.3.32)](#equation-the-inverse-law-and-distances-at-two-a-single-shifted-center)–[(40.3.33)](#equation-the-inverse-law-and-distances-at-two-a-single-shifted-center-2). For $0\le l\le2n+2$ the trace rule gives

$$
|\ell(h^l y)-(l+1)\ell(T^l y)|
               \le M^{-1}\Lambda^{l+2}\|y\|_2,\qquad y\in H .
$$

 Use [(36.2.2)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities) with second input 1. The bound $|\ell(FY)|\le C M^{-1}\|Y\|_2$ is [(40.2.22)](#equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real). Thus powers of $Tg$ under these integrals can be replaced by powers of $X$ by telescoping $Tg-X=-FDg$, even with an extra $T$ or $T^2$. Specifically, up to errors $O((n+1)^2 M^{\beta-1}\Lambda^{2n+6})$ per moment, we have for $0\le k\le2$

$$
\begin{aligned}
   \ell(\bar h^k z^j)&=(j-k+1)\ell(g^k X^{j-k}) && (j\ge k),\\
   \ell(h^k z^j)&=(j+k+1)\ell(T^k X^j) && (j\ge0),
 \end{aligned}
$$

 for $0\le j\le2n-2$. The first formula uses $|h|=1$, with no assumption on $|g|$ beyond the upper bound. For $k=2,j=1$, $\ell(\bar h^2 z)=0$ by $h\perp H$.

For the second line replace $\ell(T^k X^j)$ by the sequences

$$
W_{0,j}=\ell(X^j),\qquad W_{1,0}=0,\quad W_{2,0}=\tau,\qquad
 W_{k,j}=x W_{k,j-1}+\lambda W_{k-1,j}
                \quad (k=1,2,\ j\ge1).
$$

 This recursion follows from the same substitution on one factor, with per-step error $O(s M^{\beta-1}\Lambda)$ for $k\le2$, and $\ell(T)=O(M^{-1}\Lambda^3)$. The geometric sum in $x$ keeps the previous error order. Summing all moment errors still gives $o(\omega)$ by the choice of $n$. The ideal sequences, including the factors $j+k+1$, decay geometrically times a fixed power of $j+1$ since $x,\|X\|_\infty\le r<1$ and $\tau=O(1)$. Hence replacing the finite Fourier weights by 1 and extending the ideal sums to infinity costs $O(n^{-2})=O(\omega)$.

For the negative frequencies, with $V(y)=\ell((1-yX)^{-1})$,

$$
\sum_{j\ge0}W_{1,j}y^j=\frac{\lambda(V(y)-1)}{1-xy},
 \qquad
 \sum_{j\ge0}W_{2,j}y^j=\frac{\tau}{1-xy}
                  +\frac{\lambda^2(V(y)-1)}{(1-xy)^2}.
$$

 Use $y\partial_y+k+1$ on the $k$-th series at $y=-1$ and conjugate. The constant term for $G_2$ is included in this series. The positive frequencies for $G_k$ sum to $(-1)^k\ell(g^k/(1+X)^2)$ for $k=1,2$. This proves [(40.4.5)](#equation-multiple-shifts-with-independent-trace-corrections-a-finite-positive-test-2).

At the origin, [(40.2.33)](#equation-a-positive-commutator-test-for-the-pair-inverting-the-trace-on-the-phase-2) first gives $\limsup d_{\rm sup}(0)\le x_*$ by applying it to $B^{-1}$ whenever the distance is bounded below, increasing $\beta<1$ to absorb a fixed factor. On any sequence with $d_B(0)\ge x_*$, [(40.4.5)](#equation-multiple-shifts-with-independent-trace-corrections-a-finite-positive-test-2) now gives $0\le2/(1+d_B(0))^2-1+O(\omega)$, proving the claimed finite bound.

<a id="part-multiple-shifts-with-independent-trace-corrections-the-same-three-coefficients-for-all-corrections"></a>

#### (iii) The same three coefficients for all corrections

We use the local uniform limits on the complex plane of

$$
L_M(u)=\frac{x_*-d_{\rm sup}(su)}{s}.
$$

 They are 1-Lipschitz. Along subsequences with $L_M(0)\to+\infty$ all the asserted upper estimates on compact sets hold immediately. Otherwise along any candidate for a violation we can pass to a locally uniform limit $L$ with $L(0)\ge0$, by the origin bound. Select a correction at 0 with $d_{B_0}(0)\ge d_{\rm sup}(0)-s^2$. Write

$$
g_0=x_* B_0^{-1},\qquad m_k=\ell(g_0^k),\qquad
                  c=1+\frac1{\sqrt2}.
$$

 By [(40.3.27)](#equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials-3)–[(40.3.28)](#equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials-4), $m_1,m_2,\tau\to0$. Pass to a limit $m_3\to m$. From [(40.3.27)](#equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials-3), $P_3$ must be a scalar multiple of $z^3/3-\sqrt2 z^2+z$. Since $|P_3(-1)|\le1$ by continuity and conditional expectation, we have

<a id="equation-multiple-shifts-with-independent-trace-corrections-the-same-three-coefficients-for-all"></a>

$$
|m|\le m_{\max}=
      \frac{x_*^3/3-\sqrt2 x_*^2+x_*}{4/3+\sqrt2}
                          <0.071069 .
\tag{40.4.6}
$$

At any fixed $u$ choose a correction $B=T+F D$ with $d_B(su)\ge d_{\rm sup}(su)-s^2$. Use the normalization $x=d_B(su)=x_*+O(s)$ of [Proposition 40.4.1(ii)](#part-multiple-shifts-with-independent-trace-corrections-a-finite-positive-test). Although $D$ can now vary with $u$, the resolvent identity gives

<a id="equation-multiple-shifts-with-independent-trace-corrections-the-same-three-coefficients-for-all-2"></a>

$$
\begin{aligned}
   &\ell(g)=m_1+o(s),\qquad
     \ell(g^2)=m_2+2su\,m_3/x_*+o(s),\qquad
     \ell(g^3)=m_3+o(1).
 \end{aligned}
\tag{40.4.7}
$$

 Indeed replace $(B-su)^{-1}$ by $(B_0-su)^{-1}$ in the first three analytic moments. Their difference is a product of the two uniformly bounded inverses with $F(D_0-D)$. The row bound therefore costs $O(M^{\beta-1})=o(s)$ after telescoping the fixed powers. Now expand the latter inverse in $su$ about zero. For fixed $k$, the terms through first order give

$$
(x/x_*)^k\big(m_k+k su\,m_{k+1}/x_*\big).
$$

 This proves [(40.4.7)](#equation-multiple-shifts-with-independent-trace-corrections-the-same-three-coefficients-for-all-2), using $m_1,m_2=o(1)$. No comparison of pointwise moduli of the two inverses was used.

Using [(40.4.7)](#equation-multiple-shifts-with-independent-trace-corrections-the-same-three-coefficients-for-all-2) in [(40.4.5)](#equation-multiple-shifts-with-independent-trace-corrections-a-finite-positive-test-2) yields

<a id="equation-multiple-shifts-with-independent-trace-corrections-the-same-three-coefficients-for-all-3"></a>

$$
\begin{aligned}
  F_0&=\sqrt2 s L(u)+o(s),\\
  G_1&=-\tfrac12(m_1+s\bar u)+o(s),\\
  G_2&=\tfrac12\big(m_2+(3+2x_*)\bar\tau\big)
                      +c s u m+o(s).
 \end{aligned}
\tag{40.4.8}
$$

 For $G_1$, the parentheses in the second term of [(40.4.5)](#equation-multiple-shifts-with-independent-trace-corrections-a-finite-positive-test-2) tend to $-1/\sqrt2$. For $G_2$, the coefficient of $su m$ is $1/x_*-2/(1+x_*)^3=c$. Since $|G_k|\le F_0$ at $u=0$, take limits along one further subsequence

$$
\gamma=\lim m_1/s,\qquad
       \eta=\lim\big(m_2+(3+2x_*)\bar\tau\big)/(2s).
$$

 The individual two terms defining $\eta$ need not be $O(s)$. The positive measure $K_n(z)\,d\mu/s$ on each test gives

<a id="equation-multiple-shifts-with-independent-trace-corrections-the-same-three-coefficients-for-all-4"></a>

$$
\boxed{\quad
 \begin{pmatrix}
  \sqrt2 L(u)&A(u)&C(u)\\
  \overline{A(u)}&\sqrt2 L(u)&A(u)\\
  \overline{C(u)}&\overline{A(u)}&\sqrt2 L(u)
 \end{pmatrix}\ge0,\qquad
       A(u)=-\tfrac12(\gamma+\bar u),\quad C(u)=\eta+c u m .
 \quad}
\tag{40.4.9}
$$

 This holds for every $u$ with the **same** parameters. Once the limits of the anchor data and the functions have been taken, the calculation at each $u$ requires no additional choice of subsequence. In particular $L(u)\ge|\gamma+\bar u|/(2\sqrt2)$, giving [(40.4.2)](#equation-multiple-shifts-with-independent-trace-corrections-bounds-2).

For a probability on the unit directions with mean zero, conjugate [(40.4.9)](#equation-multiple-shifts-with-independent-trace-corrections-the-same-three-coefficients-for-all-4) by the diagonal unitary $\operatorname{diag}(1,u,u^2)$, multiplying the upper off-diagonals by $u,u^2$, and integrate. Write $a_0=\sqrt2\int L$. The first upper diagonal is $-1/2$, so $a_0\ge1/2$. When the second moment vanishes too, the upper corner is $b_0=c m\int u^3$. The quadratic form on vectors $(1,t,1)$, $t$ real, gives

$$
a_0(a_0+\Re b_0)\ge1/2.
$$

 Thus $\int L\ge1/2$ for vanishing third moment, and otherwise

$$
\int L\ge
 \frac{\sqrt{2+c^2m_{\max}^2}-c m_{\max}}{2\sqrt2}>0.4589 .
$$

 This proves [(40.4.1)](#equation-multiple-shifts-with-independent-trace-corrections-bounds), including moving grids by compactness of probabilities on the circle and local uniform convergence.

The same test retains the single-center second-order estimate of [Proposition 40.3.3](#proposition-the-inverse-law-and-distances-at-two-shifts-of-the) on the diagonal scales $\omega=o(s^2)$. Indeed take $\lambda=su$ with $u$ bounded. For the upper bound it suffices to consider $x=d_B(\lambda)\ge x_*$, when $x=x_*+O(s)$. Then $\ell(g),\ell(g^2)\to0$ as above. Expand [(40.4.5)](#equation-multiple-shifts-with-independent-trace-corrections-a-finite-positive-test-2) one order farther in the first line. We get

$$
F_0=2/p^2-1-4\Re(\lambda\ell(g))/p^3+o(s^2),\qquad
 G_1=-(\ell(g)+\bar\lambda)/2+o(s).
$$

 Here the quadratic correction in the first line contains $\lambda^2\ell(g^2)$. As $F_0\ge|G_1|$ and $2/p^2-1\le0$, first $F_0=o(s)$, then $\ell(g)=-\bar\lambda+o(s)$. Substitution yields $d_{\rm sup}(\lambda)\le x_*+|\lambda|^2+o(s^2)$ uniformly on these scales.

<a id="part-multiple-shifts-with-independent-trace-corrections-a-common-correction-and-a-transport-inequality"></a>

#### (iv) A common correction and a transport inequality

Now take one $B$ at each row for all centers, writing $L$ for a locally uniform limit of $(x_*-d_B(su))/s$ with the same reduction to bounded values at zero. Set $x=d_B(0),\ g=x/B,\ z=gh$. Pass to a limiting joint law as in [Proposition 40.3.3(ii)](#part-the-inverse-law-and-distances-at-conditional-moment-polynomials), with $\nu$ the limiting $g$ marginal. For every compactly supported probability $\rho$ on the complex plane,

<a id="equation-multiple-shifts-with-independent-trace-corrections-a-common-correction-and-a-transport"></a>

$$
\boxed{\qquad
       \int L(u)\,d\rho(u)\ \ge\
          \sup_{\pi}\int\Re(ug)\,d\pi(u,g).
 \qquad}
\tag{40.4.10}
$$

 The supremum runs over all joint probabilities with marginals $\rho,\nu$. The same $\nu$ works for all $\rho$ along the chosen limit.

Indeed $|B-su|^2\ge d_B(su)^2$ almost everywhere. Multiplying by $|B|^{-2}$ gives

$$
1-|g|^2\ge \frac{2s}{x}
  \left(\Re(ug)+\frac{d_B(su)^2-x^2-s^2|u|^2}{2sx}|g|^2\right).
$$

 Maximize over any finite set $I$ containing 0. By [(40.4.4)](#equation-multiple-shifts-with-independent-trace-corrections-a-finite-positive-test), divide the nonnegative maximum by $|1+z|^2+C n^{-2}$ to bound $K_n(z)$ from below with prefactor $2s/x$. By [(40.4.5)](#equation-multiple-shifts-with-independent-trace-corrections-a-finite-positive-test-2) at zero the integral of $K_n(z)/s$ tends to $\sqrt2 L(0)$. The quotient lower bound passes to the weak limit by initially cutting off a neighborhood of $z=-1$ and then decreasing that neighborhood. The limiting $z$ law has no atom there. Since $|g|=1$ in the limit, [(40.3.30)](#equation-the-inverse-law-and-distances-at-two-density-bounds-and-a-weighted-identity) gives

$$
\sqrt2 L(0)\ge\frac{2c_*}{x_*}
         \int \max_{u\in I}\big(\Re(ug)+L(0)-L(u)\big)\,d\nu(g),
        \qquad c_*=(1+x_*^2)/4 .
$$

 As $2c_*/x_*=\sqrt2$, the integral of $\max_{u\in I}(\Re(ug)-L(u))$ is at most zero. Increase finite sets to a dense subset of $\operatorname{supp}\rho\cup\{0\}$, then use any coupling to obtain [(40.4.10)](#equation-multiple-shifts-with-independent-trace-corrections-a-common-correction-and-a-transport). If $L(0)=0$, the maximum for $I=\{0,u\}$ is nonnegative, so $L(u)\ge |u|$ by the full support of $\nu$. Lipschitz continuity gives equality.

<a id="part-multiple-shifts-with-independent-trace-corrections-a-bound-on-the-angular-density"></a>

#### (v) A bound on the angular density

Write $d\nu=w\,dm,\ m_k^\infty=\int g^k\,d\nu(g)$. From [(40.3.30)](#equation-the-inverse-law-and-distances-at-two-density-bounds-and-a-weighted-identity), $1/\sqrt2\le w\le\sqrt2$. We will also use

<a id="equation-multiple-shifts-with-independent-trace-corrections-a-bound-on-the-angular-density"></a>

$$
\int(w-1)^2\,dm=2\sum_{k\ge1}|m_k^\infty|^2
                         \le V=\frac{2x_*^4}{1-x_*^4} .
\tag{40.4.11}
$$

 To prove it take $|y|<1$ and the polynomials $P_k$ in [(40.3.27)](#equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials-3). The function of $\zeta$

$$
H_y(\zeta)=1+2\sum_{k\ge1}y^k P_k(\zeta)
$$

 has positive real part on the disk. The conditional means have modulus at most 1 on the circle by continuity and full support of the $z$ marginal. The series converges uniformly there, with boundary real part the conditional mean of $\Re((1+yg)/(1-yg))>0$. We have $H_y(0)=1$ and $H_y'(x_*)=0$. Map the half-plane to the disk sending $H_y(x_*)$ to 0, apply Schwarz's lemma twice after sending $x_*$ to 0, and evaluate at $\zeta=0$. We get

$$
|H_y(x_*)-1|\le x_*^2 |H_y(x_*)+1|.
$$

 Since $H_y(x_*)=1+2\sum y^k m_k^\infty$, square both sides and integrate at each radius in $y$, then increase the radius to 1. Parseval gives [(40.4.11)](#equation-multiple-shifts-with-independent-trace-corrections-a-bound-on-the-angular-density). Here retaining the imaginary part in the half-plane comparison improves on just using upper and lower density bounds.

<a id="part-multiple-shifts-with-independent-trace-corrections-opposite-directions"></a>

#### (vi) Opposite directions

Set $Y=\Re g$. For the equal two-point law on $\{1,-1\}$, send the upper half of the $Y$ distribution to 1 and the lower half to $-1$. There is no atom at a median. The resulting cost is $\inf_b\int |Y+b|\,d\nu$, by taking $-b$ to be a median. The same analysis works with rotated axes.

Decompose $w-1$ into its even and odd parts under $g\mapsto -g$, with second norms $e_0,o_0$. Since $m_1^\infty=m_2^\infty=0$, the Cauchy–Schwarz bounds are

$$
\int |Y|\,d\nu\ge 2/\pi-C e_0,\qquad
 \left|\int\operatorname{sgn}Y\,d\nu\right|\le
           \sqrt{1-8/\pi^2}\,o_0,\qquad
 C^2=\tfrac12-4/\pi^2-8/(9\pi^2).
$$

 For the first, remove the mean and the cosine of order two of $|\cos t|$, whose cosine coefficient is $4/(3\pi)$. For the second, remove the first cosine coefficient $4/\pi$ of $\operatorname{sgn}\cos t$. Moreover for $|b|\le1$,

$$
\int \big(|Y+b|-|Y|-b\operatorname{sgn}Y\big)d\nu
                       \ge b^2/(\sqrt2\pi).
$$

 The integrand is nonnegative, $w\ge1/\sqrt2$, and the Haar integral before multiplying by $1/\sqrt2$ has second derivative $2/(\pi\sqrt{1-b^2})$ on $(-1,1)$. Combining and completing the square in $b$, the cost is bounded below by

$$
2/\pi-C e_0-D o_0^2
   \ \ge\ 2/\pi-D V-C^2/(4D)>0.6183,
               \qquad D=\frac{\pi\sqrt2}{4}(1-8/\pi^2).
$$

 Here $e_0^2+o_0^2\le V$. This proves the first line of [(40.4.3)](#equation-multiple-shifts-with-independent-trace-corrections-bounds-3).

<a id="part-multiple-shifts-with-independent-trace-corrections-angular-grids-with-a-common-correction"></a>

#### (vii) Angular grids with a common correction

On $[0,2\pi]$ take the absolutely continuous periodic primitive $A$ of $w(e^{it})-1$, with mean zero. By [(40.4.6)](#equation-multiple-shifts-with-independent-trace-corrections-the-same-three-coefficients-for-all), [(40.4.11)](#equation-multiple-shifts-with-independent-trace-corrections-a-bound-on-the-angular-density) and the vanishing first two moments,

<a id="equation-multiple-shifts-with-independent-trace-corrections-angular-grids-with-a-common-correction"></a>

$$
\begin{aligned}
   \int A^2\,dm
       &=2\sum_{k\ge3}|m_k^\infty|^2/k^2\le2E,\\
   E&=\frac{m_{\max}^2}{9}
        +\frac1{16}\left(\frac{x_*^4}{1-x_*^4}-m_{\max}^2\right)
             <0.002142 .
 \end{aligned}
\tag{40.4.12}
$$

 Define $q(t)=t+A(t)$. Then $q'=w(e^{it})>0$ almost everywhere and $q$ changes by $2\pi$ over a period. For $g=e^{it}$ distributed by $\nu$, $u=e^{-iq(t)}$ is Haar distributed. Moreover $\int A^2 w\,dm=\int A^2\,dm$, by integrating the derivative of $A^3/3$. This coupling in [(40.4.10)](#equation-multiple-shifts-with-independent-trace-corrections-a-common-correction-and-a-transport) therefore gives

$$
\int L\,dm\ \ge\int\cos(A) w\,dm
                          \ge1-E>0.9978 .
$$

 This proves the remaining line of [(40.4.3)](#equation-multiple-shifts-with-independent-trace-corrections-bounds-3).

For a regular $N$-point grid, round $e^{-iq(t)}$ to its nearest grid point. Its distribution is the equal grid law and the signed angular rounding error $\Delta$ is uniform on $[-\pi/N,\pi/N]$. There is no independence assumption. Taylor's inequality $\cos(A+\Delta)\ge\cos\Delta-A\sin\Delta-A^2/2$ and Cauchy–Schwarz yield

<a id="equation-multiple-shifts-with-independent-trace-corrections-angular-grids-with-a-common-correction-2"></a>

$$
\frac1N\sum_j L(u_j)
         \ \ge\ \operatorname{sinc}(\pi/N)
          -\sqrt{E\big(1-\operatorname{sinc}(2\pi/N)\big)}-E,
         \qquad \operatorname{sinc}(t)=\sin(t)/t.
\tag{40.4.13}
$$

 For $N=2$ use the stronger opposite-direction estimate above. These bounds also apply to moving grids by compactness and local uniform convergence.

**Scope.** All comparisons are for the multiplier spectra of the exact law. The passage to fixed-row continuous approximants is limited as in [Proposition 40.3.3(i)](#part-the-inverse-law-and-distances-at-statements-and-order-of-limits). Independent corrections enter [(40.4.7)](#equation-multiple-shifts-with-independent-trace-corrections-the-same-three-coefficients-for-all-2) only through analytic moments. No closeness in essential supremum or in ratios of the two functions has been inferred. In particular [(40.4.10)](#equation-multiple-shifts-with-independent-trace-corrections-a-common-correction-and-a-transport) requires a common correction, since its proof maximizes the pointwise inequalities on the same function.

The estimates still permit a positive distance at the origin. A related test for independent corrections is extending [(40.4.9)](#equation-multiple-shifts-with-independent-trace-corrections-the-same-three-coefficients-for-all-4) to a larger positive matrix. The first extra coefficient contains $\ell(\bar h^2 g)$, for which the analytic resolvent comparison in [(40.4.7)](#equation-multiple-shifts-with-independent-trace-corrections-the-same-three-coefficients-for-all-2) does not apply. For the common correction, the equality model of [Proposition 40.3.3(vi)](#part-the-inverse-law-and-distances-at-an-abstract-test-of-the-equality-identities) cautions against replacing $\nu$ by Haar merely from the limiting moment identities. Neither the trace range assertion of [§33.2(x)](size-and-rank-in-finite-tests.md#subsection-trace-powers-and-probability-measures-an-alternative-involving-squares-and-cubes) nor the endpoint is settled.

<a id="proposition-angular-resolvents-and-the-first-missing-phase-moment"></a>

### Proposition 40.4.2. Angular resolvents and the first missing phase moment (conditional)

Assume failure for pairs, with no slice assumption. proof on the exact law. For independently selected trace corrections, an improvement of the mean spectral distance over a certain threshold forces a positive commutator difference on the **actual pair** and its phase lift. The first coefficient beyond [(40.4.9)](#equation-multiple-shifts-with-independent-trace-corrections-the-same-three-coefficients-for-all-4) is detected by just one negative angular frequency of the inverse family. More generally there is a triangular list of such coefficients. This gives improved bounds for two classes of moving corrections. The unrestricted coefficients remain uncontrolled.

<a id="part-angular-resolvents-and-the-first-missing-results"></a>

#### (i) Results

Use the laws and rows in [Proposition 36.2.1(i)](normal-actions-at-the-slice-threshold.md#part-a-norming-phase-and-its-analytic-attainment-in-the-analytic-closure), and the notation of [Proposition 40.4.1(i)](#part-multiple-shifts-with-independent-trace-corrections-bounds). In particular $M\to\infty,\ \Lambda$ is the polylogarithmic bound, $\mu$ is the exact probability, $H$ the analytic second norm closure on $\mu$, $P=P_H,\ \ell(y)=\int y\,d\mu$. The unimodular $h$ is perpendicular to $H$. We have

$$
V=h F+R=F W,\quad W=TI+B_{\rm mat},\qquad
        R F^*=0,\quad \|R\|_\infty\le C/M .
$$

 Here $B_{\rm mat}$ is the matrix in [(36.2.1)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-attainment-in-the-analytic-closure), $W$ and $V$ are analytic multipliers, and orthogonality is pointwise by the definition of $R_0$ in [§33.2(iii)](size-and-rank-in-finite-tests.md#subsection-trace-powers-and-probability-measures-a-probability-from-a-best-approximation-problem). We use $M_a$ for multiplication on $H$, with row and matrix versions. Define

$$
q=P h^2,\qquad
    \mathcal C(A)=\sum_{i=1}^2(M_{A_i}^*M_{A_i}-M_{A_i}M_{A_i}^*)
$$

 for a multiplier row $A$. Each summand is positive by orthogonal compression of scalar multiplication.

Fix $0\le\beta<1$. Write $x_*=\sqrt2-1,\ s\downarrow0,\ (\log\Lambda/\log M)^2=o(s)$, and $dm$ for normalized Haar measure. For each direction $u\in\mathbb T$ allow an independent choice

$$
B_u=T+F D_u\in\mathcal B=H\cap L^\infty(\mu),\qquad
        D_u\in H\oplus H,\qquad\|D_u\|_2\le M^\beta .
$$

 Write $d_u=\operatorname{dist}(su,\operatorname{spec}_{\mathcal B} B_u)$ and $d_{\rm sup}(su)=\sup_{D_u}d_u$ as in [Proposition 40.4.1](#proposition-multiple-shifts-with-independent-trace-corrections). The spectrum uses the essential supremum algebra on this law.

**An unrestricted implication.** Suppose along the sequence

$$
\int_{\mathbb T}d_{\rm sup}(su)\,dm(u)
                         \ge x_*-0.55s-o(s).
$$

 Then, with $c>0$ uniform along it,

<a id="equation-angular-resolvents-and-the-first-missing-phase-results"></a>

$$
\boxed{\begin{aligned}
     &\|M_F^*q\|\ge c\,s M^{-\beta},\qquad
           \|M_W^* M_F^* q\|=\|M_V^*q\|\le C/M,\\
     &\langle(\mathcal C(V)-\mathcal C(F))q,q\rangle
                             \ge c\,s^2 M^{-2\beta}.
 \end{aligned}}
\tag{40.4.14}
$$

 More precisely one can take near-maximizing step families $B_u$ with

<a id="equation-angular-resolvents-and-the-first-missing-phase-results-2"></a>

$$
\boxed{\begin{gathered}
Y=\int_{\mathbb T} u^3\,x_*(B_u-su)^{-1}\,dm(u)=F Z,\qquad \|Z\|_2\le C M^\beta, \\
\|Y\|_\infty\le1+O(s),\quad \|Y\|_2=O(\sqrt s),\quad \Re\ell(\bar h^2 Y)\le-0.10s .
\end{gathered}}
\tag{40.4.15}
$$

 These inequalities hold for sufficiently late rows. In particular a one-sided upper bound $o(s^2 M^{-2\beta})$ on the displayed form implies

<a id="equation-angular-resolvents-and-the-first-missing-phase-results-3"></a>

$$
\int d_{\rm sup}(su)\,dm(u)
                              \le x_*-0.569s+o(s).
\tag{40.4.16}
$$

 The $0.569$ uses the full estimate [(40.4.29)](#equation-angular-resolvents-and-the-first-missing-phase-numerical-bounds-from-positivity-3) below.

**Two classes of moving choices.** Suppose $x(u)\le d_u$ are positive lower bounds with $x(u)=x_*+O(s)$ uniformly. We require measurability of $x$ and strong second norm measurability of the columns and resolvents below. Step choices suffice for the applications to independent suprema. Write

$$
r_u=x_*(B_u-su)^{-1}.
$$

 Then

<a id="equation-angular-resolvents-and-the-first-missing-phase-results-4"></a>

$$
\int x(u)\,dm(u)\le x_*-0.606s+o(s)
\tag{40.4.17}
$$

 under either of the following hypotheses.

- The angular Fourier support of $u\mapsto r_u$ is in $[-1,\infty)$. Thus $u r_u$ has no strictly negative Fourier mode. For instance this holds when $B_u$ extends analytically to the disk and continuously to its closure in $\mathcal B$, with $B_u-su$ invertible there.

- For some common admissible $B_\circ$, $B_u-B_\circ=F W^3 E_u$ with $\|E_u\|_2\le M^\beta$ for analytic columns $E_u$ on the law. There is no angular regularity requirement on this representation. With $W$ in place of $W^3$ the bound holds with $0.569$.

In the second case the result holds for the circular mean of the pointwise supremum under the stated restriction with a fixed common $B_\circ$ at each row. In the first case one may simply take $x(u)=d_u$ when the distances satisfy the specified two-sided size condition. With a **constant** lower bound $x(u)=x$, the first case improves to

<a id="equation-angular-resolvents-and-the-first-missing-phase-results-5"></a>

$$
x\le x_*-\frac{s}{\sqrt2}+o(s).
\tag{40.4.18}
$$

 With $W^r$ in the second case for fixed $r\ge1$, the corresponding constant in this last assertion is $\cos(\pi/(r+4))/\sqrt2$. Any constant lower bound violating such an estimate is automatically $x_*+O(s)$ after decreasing it if necessary, by the origin bound of [Proposition 40.4.1](#proposition-multiple-shifts-with-independent-trace-corrections) and the Lipschitz property.

<a id="part-angular-resolvents-and-the-first-missing-a-weighted-marginal-of-the-limiting-law"></a>

#### (ii) A weighted marginal of the limiting law

In [Proposition 40.4.2(ii)](#part-angular-resolvents-and-the-first-missing-a-weighted-marginal-of-the-limiting-law)–[Proposition 40.4.2(v)](#part-angular-resolvents-and-the-first-missing-applying-the-coefficient-bound) use any family with lower bounds $x(u)=x_*+O(s)$. Put

$$
L_M(u)=(x_*-x(u))/s,\qquad
       g_u=(x(u)/x_*) r_u,\qquad z_u=h g_u .
$$

 Here $\|g_u\|_\infty\le1$ by the spectral norm identity in [Proposition 40.3.3(i)](#part-the-inverse-law-and-distances-at-statements-and-order-of-limits). For an anchor take any one member $B_a$ of the family, with associated direction $a$, and put $g_\circ=x_* B_a^{-1}$. It is defined since $d_{B_a}(0)\ge x(a)-s$, and $\|g_\circ\|_\infty\le1+O(s)$.

We first have

<a id="equation-angular-resolvents-and-the-first-missing-phase-a-weighted-marginal-of-the-limiting"></a>

$$
\sup_u\|r_u-g_\circ\|_2=O(\sqrt s).
\tag{40.4.19}
$$

 Indeed for $v=(g_u+g_a)/2$, write $T v=x_*+e-F D$, where $\|e\|_\infty=O(s)$ is an analytic multiplier and $\|D\|_2\le M^\beta$. This follows by averaging $Tg_u=x(u)+su g_u-FD_u g_u$. Use the positive polynomial $K_n$ of [(40.4.4)](#equation-multiple-shifts-with-independent-trace-corrections-a-finite-positive-test), with $n=\lfloor(1-\beta)\log M/(16\log\Lambda)\rfloor$. The first line of [(40.4.5)](#equation-multiple-shifts-with-independent-trace-corrections-a-finite-positive-test-2) works with $z=h v,\ X=x_*+e$. In detail, the moments $\ell((hv)^j)$ up to $2n-2$ equal $(j+1)\ell((x_*+e)^j)$ up to $O((n+1)^2 M^{\beta-1}\Lambda^{2n+6})$ per moment by [(36.2.2)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities) and the row bound of [(40.2.22)](#equation-a-positive-commutator-test-for-the-pair-putting-many-constraints-on-nearly-real), telescoping the powers of $Tv$. The sum of errors is $o(s)$, and the geometric decay on the right permits removal of the Jackson weights at cost $O(n^{-2})=o(s)$. Thus $\ell(K_n(hv))=2\Re\ell((1+x_*+e)^{-2})-1+o(s)=O(s)$. By [(40.4.4)](#equation-multiple-shifts-with-independent-trace-corrections-a-finite-positive-test) this implies $\ell(1-|v|^2)=O(s)$. The parallelogram identity gives $\|g_u-g_a\|_2=O(\sqrt s)$. The scalar normalization changes and the resolvent shift at $a$ each cost $O(s)$ in supremum norm.

Pass to any weak limit of $(g_\circ,h,g_\circ h)$, denoted by $(g,h,z)$ under $\mathbb E$. This limit obeys [(40.3.26)](#equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials-2)–[(40.3.30)](#equation-the-inverse-law-and-distances-at-two-density-bounds-and-a-weighted-identity), since $a_\circ=B_a^{-1}$ satisfies [(40.3.25)](#equation-the-inverse-law-and-distances-at-two-conditional-moment-polynomials), using the origin upper bound and increasing $\beta<1$ to absorb a constant if necessary. In particular the variables are unimodular, the $z$ marginal has density $f(z)=2x_*^3|1+z|^2/|1-x_*z|^4$, and

$$
\mathbb E[h^k\mid z]=V_k(z),\quad
  V_k(z)=z^k\overline{P_k(1/\bar z)},\quad
  \tau_k=V_k(x_*),\qquad x_* V'_k(x_*)=k\tau_k .
$$

 Here $P_k$ are the conditional moment polynomials of [Proposition 40.3.3](#proposition-the-inverse-law-and-distances-at-two-shifts-of-the). Define

<a id="equation-angular-resolvents-and-the-first-missing-phase-a-weighted-marginal-of-the-limiting-2"></a>

$$
c_*=(1+x_*^2)/4,\qquad
    b_k=\frac1{c_*}\,\mathbb E\frac{\bar h^k}{|1+z|^2}
            =(1+k/\sqrt2)\bar\tau_k .
\tag{40.4.20}
$$

 This uses the moments of $f/|1+z|^2$ computed in [Proposition 40.3.3(iii)](#part-the-inverse-law-and-distances-at-density-bounds-and-a-weighted-identity). In particular $b_1=b_2=0$. Moreover

<a id="equation-angular-resolvents-and-the-first-missing-phase-a-weighted-marginal-of-the-limiting-3"></a>

$$
|b_3|<0.092,\qquad
       \sum_{k\ge1}(k^2-\tfrac12)|\tau_k|^2\le\tfrac14 .
\tag{40.4.21}
$$

 Indeed by [(40.4.6)](#equation-multiple-shifts-with-independent-trace-corrections-the-same-three-coefficients-for-all), $P_3(t)=d(t^3/3-\sqrt2 t^2+t)$, $|d|\le1/(4/3+\sqrt2)$. Substitute $\tau_3=\bar d(1/3-\sqrt2 x_*+x_*^2)$. For the second bound use $H_y(t)=1+2\sum_{k\ge1}y^k V_k(t)$, $|y|<1$. This is continuous on the closed disk and has positive real part, by the conditional Herglotz kernel for $h$ on the circle, full support of the $z$ law and $\|V_k\|_\infty\le1$. Schwarz's lemma applied after disk and half-plane automorphisms gives $(1-x_*^2)|H_y'(x_*)|\le2\Re H_y(x_*)$. Since $1-x_*^2=2x_*$, this says

$$
\left|\sum_{k\ge1}k\tau_k y^k\right|
                            \le\tfrac12\Re H_y(x_*).
$$

 Square, integrate on each circle in $y$ and increase its radius to one, using Parseval and moving the positive-index terms on the right to the left. This proves [(40.4.21)](#equation-angular-resolvents-and-the-first-missing-phase-a-weighted-marginal-of-the-limiting-3).

<a id="part-angular-resolvents-and-the-first-missing-which-angular-coefficients-enter"></a>

#### (iii) Which angular coefficients enter

For $k\ge0$ put

$$
G_k(u)=\ell(\bar h^k K_n(z_u)),\quad
   A_k=\frac1s\int u^k G_k(u)\,dm(u),\quad
   L_k=\int u^k L_M(u)\,dm(u).
$$

 For $k\ge3$ put

$$
E_k=\frac1s\sum_{j=1}^{k-2}(-1)^j
               \ell\!\left(\bar h^{k-j}
                      \int u^k r_u^j\,dm(u)\right).
$$

 By positivity of $K_n$, the $A_k$ are the moments of a positive measure under the map $(u,h)\mapsto u\bar h$. In particular the Toeplitz matrices with entries $A_{j-i}$, $A_{-k}=\bar A_k$, are positive. Along the chosen subsequence, at every fixed finite order,

<a id="equation-angular-resolvents-and-the-first-missing-phase-which-angular-coefficients-enter"></a>

$$
\boxed{\quad
    A_0=\sqrt2 L_0+o(1),\quad A_1=-1/2+o(1),\quad A_2=o(1),
       \qquad A_k=\sqrt2 b_k L_k+E_k+o(1)\quad(k\ge3).
 \quad}
\tag{40.4.22}
$$

Here are details of the common parameters and errors. For the first three entries, [(40.4.7)](#equation-multiple-shifts-with-independent-trace-corrections-the-same-three-coefficients-for-all-2)–[(40.4.8)](#equation-multiple-shifts-with-independent-trace-corrections-the-same-three-coefficients-for-all-3) apply with the anchor $g_\circ$, since that calculation only requires a normalization $x(u)=x_*+O(s)$ bounded above by $d_u$, and a uniformly bounded anchor inverse at the origin with $d_{B_a}(0)\to x_*$. To spell out the substitution, if $m_j=\ell(g_\circ^j)$ then

<a id="equation-angular-resolvents-and-the-first-missing-phase-which-angular-coefficients-enter-2"></a>

$$
\ell(r_u^j)=m_j+(j su/x_*)m_{j+1}+O_j(s^2+M^{\beta-1})
\tag{40.4.23}
$$

 for fixed $j$. First compare the $j$-th powers using $B_a$ at the same center $su$. By the resolvent identity the error contains $F(D_a-D_u)$ times bounded analytic multipliers. Then use the geometric expansion for $B_a-su$. We have $m_1,m_2,\ell(T^2)=o(1)$ by [Proposition 40.3.3](#proposition-the-inverse-law-and-distances-at-two-shifts-of-the), and $m_3\to m,\ |m|\le0.071069$. In particular, with $c_1=1+1/\sqrt2$, [(40.4.5)](#equation-multiple-shifts-with-independent-trace-corrections-a-finite-positive-test-2) gives uniformly in $u$

<a id="equation-angular-resolvents-and-the-first-missing-phase-which-angular-coefficients-enter-3"></a>

$$
\begin{aligned}
    G_0(u)&=\sqrt2 s L_M(u)+o(s),\\
    G_1(u)&=-\tfrac12(m_1+s\bar u)+o(s),\\
    G_2(u)&=\tfrac12(m_2+(3+2x_*)\overline{\ell(T^2)})
                                    +c_1 su\,m+o(s).
 \end{aligned}
\tag{40.4.24}
$$

 This proves the low entries. Uniformity also follows directly by applying [(40.4.5)](#equation-multiple-shifts-with-independent-trace-corrections-a-finite-positive-test-2) along any sequence of directions, with the same anchor limits.

For higher $k$, put $t=x(u)/x_*=1-s L_M(u)/x_*$. The positive terms of index $j\ge1$ in the Jackson expansion of $G_k$ have factor $(-1)^j t^j$ times the Jackson coefficient. After removing these factors their moments are

<a id="equation-angular-resolvents-and-the-first-missing-phase-which-angular-coefficients-enter-4"></a>

$$
\begin{cases}
  \ell(\bar h^{k-j}r_u^j),&1\le j\le k-2,\\
  0,&j=k-1,\\
  (j-k+1)\ell(r_u^k (x_*+su r_u)^{j-k})+\text{error},&j\ge k.
 \end{cases}
\tag{40.4.25}
$$

 For $j=k-1$ use $h\perp H$. For negative terms of absolute index $j\ge0$, including the constant term just once, the corresponding formulas are

<a id="equation-angular-resolvents-and-the-first-missing-phase-which-angular-coefficients-enter-5"></a>

$$
(j+k+1)\overline{\ell(T^k(x_*+su r_u)^j)}+\text{error}.
\tag{40.4.26}
$$

 These use [(36.2.2)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities) with $r_u^j$ and $T r_u=x_*+su r_u-FD_u r_u$. In taking $j\le2n-2$, include the factor $t^j$ when estimating row and trace errors. Thus powers of $r_u$ have norm at most one after including the corresponding powers of $t$, and powers of $t(x_*+su r_u)$ are bounded by a geometric sequence. The analogue of the error in [Proposition 40.4.2(ii)](#part-angular-resolvents-and-the-first-missing-a-weighted-marginal-of-the-limiting-law) is $O_k((n+1)^2 M^{\beta-1}\Lambda^{2n+2k+6})$ per term, still summing to $o(s)$.

To justify Taylor estimates in [(40.4.26)](#equation-angular-resolvents-and-the-first-missing-phase-which-angular-coefficients-enter-5) independently of $\|T\|_\infty$, for $0\le l\le k$ write $W_{l,j}=\ell(T^l(x_*+su r_u)^j)$. For $l,j\ge1$,

$$
W_{l,j}=x_* W_{l,j-1}+su W_{l-1,j}
               +O_k(s M^{\beta-1}\Lambda^k).
$$

 This is substitution in one factor $T r_u$ using the row bound. Drop this error, keeping the original $W_{l,0}=\ell(T^l)=O_k(1)$ and $W_{0,j}=\ell((x_*+su r_u)^j)$. The accumulated error is $O_k(s M^{\beta-1}\Lambda^k)$ by induction and geometric summation in $x_*$. Even after multiplication by $t^j$ for $j\le2n$ it sums to $o(s)$, since $t^{2n}\le\exp(O(ns))=M^{o(1)}$. For a fixed $R\in(x_*,1)$, the ideal sequences are $O_k((j+1)^k R^j)$ by this recursion. The factor $t^j$ can be included by increasing $R<1$ slightly. This bound and [(40.4.25)](#equation-angular-resolvents-and-the-first-missing-phase-which-angular-coefficients-enter-4) permit replacing all Jackson coefficients by 1 and extending the ideal sums to infinity at cost $O_k(n^{-2})=o(s)$.

At $t=1$, each summed part except the finite first line in [(40.4.25)](#equation-angular-resolvents-and-the-first-missing-phase-which-angular-coefficients-enter-4) is a constant plus a linear combination of $su,s\bar u$, up to $o(s)$, with coefficients independent of $u$. Indeed expand the factors $(x_*+su r_u)^j$ through first order, using [(40.4.23)](#equation-angular-resolvents-and-the-first-missing-phase-which-angular-coefficients-enter-2) at the fixed powers $k,k+1$ or $1$. The Taylor remainders cost $O_k((j+1)^2 R^j(s^2+M^{\beta-1}))$ before the outer factors $j\pm k+1$, with a fixed increased $R<1$. For the ideal recursion one just convolves with the geometric sequence in $x_*$ at each of the $k$ steps, preserving summability including any fixed polynomial weight. Thus the integral against $u^k$ kills these parts through first order. The finite first line contributes exactly $E_k$ after division by $s$.

Finally the first derivative of the entire ideal sum in $t$ at 1 tends uniformly in $u$ to

$$
\lim_{\rho\uparrow1}\frac{d}{d\rho}
       \mathbb E\left[\bar h^k\Re\frac{1-\rho z}{1+\rho z}\right]
              =-2\,\mathbb E\frac{\bar h^k}{|1+z|^2}
              =-2 c_* b_k .
$$

 Indeed each fixed moment converges by [(40.4.19)](#equation-angular-resolvents-and-the-first-missing-phase-a-weighted-marginal-of-the-limiting), including the low mixed terms. The geometric bounds on the tails above also apply after two differentiations and justify convergence to the radial derivative and a uniform Taylor remainder $O(s^2)$. To pass the derivative inside the limiting expectation, use $\left|2z/(1+\rho z)^2\right|\le 4/|1+z|^2$ for $1/2\le\rho<1,\ |z|=1$, and the density $f$. Multiplying by $t-1$ thus gives the remaining term of [(40.4.22)](#equation-angular-resolvents-and-the-first-missing-phase-which-angular-coefficients-enter), since $2c_*/x_*=\sqrt2$.

<a id="part-angular-resolvents-and-the-first-missing-numerical-bounds-from-positivity"></a>

#### (iv) Numerical bounds from positivity

Apply positivity first pointwise, using the three by three matrix of the moments $u^kG_k(u)/s$ on the vector $(1,\sqrt2,1)$. By [(40.4.24)](#equation-angular-resolvents-and-the-first-missing-phase-which-angular-coefficients-enter-3), with constants $\gamma=m_1/s$ and $\eta=(m_2+(3+2x_*)\overline{\ell(T^2)})/(2s)$,

$$
L_M(u)\ge \tfrac12+\tfrac12\Re(\gamma u)
             -\frac1{2\sqrt2}\Re(\eta u^2+c_1 m u^3)+o(1).
$$

 The constants are bounded by [(40.4.24)](#equation-angular-resolvents-and-the-first-missing-phase-which-angular-coefficients-enter-3) and $|G_k|\le G_0$. The difference between the two sides up to the error is a nonnegative function of mean $D=L_0-1/2+o(1)$. Hence writing $D=L_0-1/2$ below,

<a id="equation-angular-resolvents-and-the-first-missing-phase-numerical-bounds-from-positivity"></a>

$$
D\ge-o(1),\qquad |L_3|\le D+0.0215+o(1),\qquad
                 |L_k|\le D+o(1)\quad(k\ge4).
\tag{40.4.27}
$$

 This avoids any smoothness requirement on $x(u)$.

For $K\ge3$ use the unit vector $v_i=\sqrt{2/(K+2)}\sin((i+1)\theta)$, $0\le i\le K,\ \theta=\pi/(K+2)$. Put $a_j=\sum_{i=0}^{K-j}v_i v_{i+j}$, so $a_1=\cos\theta$ by the sine recurrence with zero endpoints. Positivity in [(40.4.22)](#equation-angular-resolvents-and-the-first-missing-phase-which-angular-coefficients-enter) gives

<a id="equation-angular-resolvents-and-the-first-missing-phase-numerical-bounds-from-positivity-2"></a>

$$
L_0\ \ge\ \frac{\cos\theta}{\sqrt2}
       -2\Re\sum_{k=3}^K a_k b_k L_k
       -\sqrt2\,\Re\sum_{k=3}^K a_k E_k+o(1).
\tag{40.4.28}
$$

 For constant $x$ one has $L_k=0$ whenever $k>0$. For variable $x$, using [(40.4.21)](#equation-angular-resolvents-and-the-first-missing-phase-a-weighted-marginal-of-the-limiting-3), [(40.4.27)](#equation-angular-resolvents-and-the-first-missing-phase-numerical-bounds-from-positivity) and Cauchy–Schwarz gives

<a id="equation-angular-resolvents-and-the-first-missing-phase-numerical-bounds-from-positivity-3"></a>

$$
\begin{aligned}
 (1+2(0.092 a_3+B_K))D
    &\ge \frac{\cos\theta}{\sqrt2}-\frac12
            -2\cdot0.092\,a_3\cdot0.0215
            -\sqrt2\,\Re\sum_{k=3}^K a_k E_k +o(1),\\
 B_K&=\tfrac12\left(\sum_{k=4}^K
              \frac{a_k^2(1+k/\sqrt2)^2}{k^2-1/2}\right)^{1/2}.
 \end{aligned}
\tag{40.4.29}
$$

 When the $E_k=o(1)$ through order $K$, the resulting lower bounds for $L_0$ are greater than $0.569$ at $K=3$ and $0.606$ at $K=5$. For checking the rounding, at order 3 one has $a_3<0.13820,\ B_3=0,\ \cos\theta/\sqrt2>0.57206$. At order 5 one has $a_3<0.41637,\ a_4<0.19385,\ a_5<0.05379,\ B_5<0.09743,\ \cos\theta/\sqrt2>0.63708$. These bounds follow from the displayed sine sums, for example using Taylor bounds through degree 20 on $[0,\pi]$ with error at most $\pi^{21}/21!$.

In particular for $K=3$, $L_0\le0.55+o(1)$ requires $\Re E_3\ge0.103+o(1)$, by [(40.4.29)](#equation-angular-resolvents-and-the-first-missing-phase-numerical-bounds-from-positivity-3). Here $E_3=-\ell(\bar h^2 Y)/s$ exactly. All subsequence reductions used in [Proposition 40.4.2(ii)](#part-angular-resolvents-and-the-first-missing-a-weighted-marginal-of-the-limiting-law)–[Proposition 40.4.2(iv)](#part-angular-resolvents-and-the-first-missing-numerical-bounds-from-positivity) may be applied to any candidate for a violation, so conclusions with slack hold along the original sequence.

<a id="part-angular-resolvents-and-the-first-missing-applying-the-coefficient-bound"></a>

#### (v) Applying the coefficient bound

For the unrestricted claim, select directions on a finite net of mesh at most $s$, choosing admissible corrections within $s^2$ of each supremum at the net points. Use each correction on its nearest-point cell and take $x(u)=d_u$. By the Lipschitz property both before and after the supremum, $0\le d_{\rm sup}(su)-x(u)\le3s^2$. Under the proposed lower bound on the mean, $d_{\rm sup}(0)\ge x_*-O(s)$ by Lipschitz continuity, and $d_{\rm sup}(0)\le x_*+o(s)$ by [Proposition 40.4.1](#proposition-multiple-shifts-with-independent-trace-corrections). Hence all $x(u)=x_*+O(s)$, as required. The same argument applies under a putative violation of [(40.4.16)](#equation-angular-resolvents-and-the-first-missing-phase-results-3) or of the mean bound for a restricted pointwise supremum, using the same restriction for all directions.

The anchor function $\widehat r_u=x_*(B_a-su)^{-1}$ is analytic in the angular disk with uniformly bounded norm, by the bound on $B_a^{-1}$. Consequently its integral against $u^3$ is zero. Subtracting it in [(40.4.15)](#equation-angular-resolvents-and-the-first-missing-phase-results-2) gives

$$
Z=x_*^{-1}\int u^3 r_u\widehat r_u (D_a-D_u)\,dm(u).
$$

 This proves the factorization and its column bound. The supremum estimate uses $|r_u|\le x_*/x(u)$ and the second norm estimate follows by subtracting $g_\circ$ and using [(40.4.19)](#equation-angular-resolvents-and-the-first-missing-phase-a-weighted-marginal-of-the-limiting). The final assertion of [(40.4.15)](#equation-angular-resolvents-and-the-first-missing-phase-results-2) follows from [Proposition 40.4.2(iv)](#part-angular-resolvents-and-the-first-missing-numerical-bounds-from-positivity). Since $\ell(\bar h^2 Y)=\langle Z,M_F^*q\rangle$, it gives the lower bound in [(40.4.14)](#equation-angular-resolvents-and-the-first-missing-phase-results). On the other hand

$$
M_V^* q=P(V^* h^2)=P(R^* h^2)
$$

 since $P(F^*h)=0$ by $h\perp H$. The difference of commutators evaluates to

$$
\ell((|V|^2-|F|^2)|q|^2)
                  +\|M_F^*q\|^2-\|M_V^*q\|^2.
$$

 The first term is nonnegative by $R F^*=0,\ |h|=1$. Since $M^{\beta-1}=o(s)$, this proves [(40.4.14)](#equation-angular-resolvents-and-the-first-missing-phase-results). Conversely the one-sided hypothesis of [(40.4.16)](#equation-angular-resolvents-and-the-first-missing-phase-results-3) implies $\|M_F^*q\|=o(s M^{-\beta})$, so $E_3=o(1)$ by the same formula for $Z$. Apply [(40.4.29)](#equation-angular-resolvents-and-the-first-missing-phase-numerical-bounds-from-positivity-3) at $K=3$.

For the angular support hypothesis of [(40.4.17)](#equation-angular-resolvents-and-the-first-missing-phase-results-4), $(u r_u)^j$ has no negative frequencies. This follows by taking angular Fejér means first. The means are bounded in essential supremum on the product probability and converge in second norm, so the same convergence holds for each fixed power by telescoping. Thus $\int u^k r_u^j\,dm(u)=0$ for $k>j$. This gives $E_k=0$ at every fixed order.

For the other hypothesis take any fixed $r\ge1$ with $B_u-B_\circ=F W^r E_u$. In the anchor subtraction $B_a-B_u=F W^r(E_a-E_u)$. In every integral defining $E_k$, replace $r_u^j$ by $\widehat r_u^j$, with difference of the form $F W^r Z_{u,j}$ for analytic columns of second norm at most $C_j M^\beta$, by the resolvent identity and telescoping fixed powers. The anchor integral is zero again. If $3\le k\le r+2$ and $1\le j\le k-2$, the remaining pairings are

$$
\ell(\bar h^{k-j}F W^r Z_{u,j})
         =\ell(h^{r-k+j}F Z_{u,j})+
                   O_j(M^{\beta-1}\Lambda^{r+1})=o(s).
$$

 For the first equality use [(36.2.1)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-attainment-in-the-analytic-closure). For the second, the exponent is at least $-1$. At $-1$ use $h\perp H$ exactly, and for nonnegative exponents use [(36.2.3)](normal-actions-at-the-slice-threshold.md#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities-2) at that fixed order. This proves $E_k=o(1)$ through order $r+2$. Apply [(40.4.29)](#equation-angular-resolvents-and-the-first-missing-phase-numerical-bounds-from-positivity-3) at order 3 or 5 as appropriate. For constant $x$ use [(40.4.28)](#equation-angular-resolvents-and-the-first-missing-phase-numerical-bounds-from-positivity-2) at order $r+2$, or at each fixed order and then let the order increase for the angular support condition. This proves [(40.4.17)](#equation-angular-resolvents-and-the-first-missing-phase-results-4)–[(40.4.18)](#equation-angular-resolvents-and-the-first-missing-phase-results-5).

<a id="part-angular-resolvents-and-the-first-missing-scope-and-a-further-test"></a>

#### (vi) Scope and a further test

The projected phase square $q$ is tested at the original pair and exact law, with the closed-bidisk gap retained. The calculation does not transfer a norm estimate for $V$ on this law into an interior gap for $V$. Even though $M_W^* M_F^*q$ is small, $M_W^*$ could have near-kernel on that output. Also holomorphic dependence of $B_u$ on $u$ alone does not guarantee the inverse has the required Fourier support if the parameter disk meets singularities.

For unrestricted choices, [(40.4.22)](#equation-angular-resolvents-and-the-first-missing-phase-which-angular-coefficients-enter) controls the *sum* of the low mixed modes at each order. It gives no vanishing of the cubic mode or upper estimate of the needed size for the form in [(40.4.14)](#equation-angular-resolvents-and-the-first-missing-phase-results). One possibility is to compare the compressions of the pointwise equal-norm rows $F$ and $hF$ at $q$, using the extra equation $F\wedge V=1/(M D)$ of [Proposition 36.2.1](normal-actions-at-the-slice-threshold.md#proposition-a-norming-phase-and-its-analytic-powers-in-operator-norm) with its norming distance $D$. The identity $|V|^2=|F|^2+O(M^{-2})$ controls the forward part of this comparison only. Even the improved constants in this argument permit a positive origin distance, and neither the trace range assertion nor uniform division follows.

<a id="proposition-exterior-defect-and-the-three-entry-first-projection"></a>

### Proposition 40.4.3. Exterior defect and the three-entry first projection (conditional)

Assume failure only. In length three the transverse part of a kernel matrix gives an analytic vector by taking a trace and subtracting a matrix action. The exterior estimate of [(40.3.42)](#equation-uniform-division-of-exterior-products-of-near-action-on-near-minimum-vectors) makes its first projection small against **every second norm test**. Keeping the last square in [(40.3.69)](#equation-a-logarithmic-penalty-and-the-full-series-summing-all-alternating-projections) then improves the leading bound in [(40.3.53)](#equation-growing-direction-bounds-and-a-finite-kernel-estimates) to $3-2\sqrt2$ for the entire column. We also give the corresponding projected subspace for the linear representation in [Proposition 40.3.5](#proposition-representing-a-first-projection-by-an-analytic-kernel-matrix).

<a id="part-exterior-defect-and-the-three-entry-finite-estimates"></a>

#### (i) Finite estimates

Use the original exact laws of [Proposition 40.3.2(i)](#part-two-perturbations-and-the-first-projection-estimates) on the selected parents of [Proposition 40.1.7](#proposition-stability-under-analytic-row-perturbations), with **$m=3$**. Thus $\delta-o(1)\le |F|\le1$ on the closed bidisk, $\lambda\to0$ is the reciprocal algebra cost,

$$
l=1+\log(1/\lambda),\qquad q=l(1+\log l)^2,\qquad b=\lambda q .
$$

 On the exact law $\nu$, let $X=\overline{A(\mathbb D^2)}^{L^2(\nu)}$, $J f=P_X\bar f$, $B=J^2|_X=P_XP_{\bar X}|_X$. Here $B$ is a positive contraction. The normalized minimizing column satisfies $M_F^*1=\lambda g,\ Fg=\lambda,\ |g|=1$ almost everywhere. Use the pointwise projections

$$
P=gg^*,\quad Q=d d^*,\quad
 d=(F^*-\lambda g)/\sqrt{|F|^2-\lambda^2},\quad \Pi=I-P-Q.
$$

 All three have rank one. Norms are second norms, with Hilbert–Schmidt norms squared for integrated matrix estimates. A global bound $D$ means a second norm limit of bidisk algebra functions bounded by $D$ on the closed bidisk, using operator norm there. Products with $g$ are bounded multiplier actions. All inner products are first-argument linear.

Let $H$ be a three by three analytic matrix with global bound $D\ge1$, $\|H\|\le2$. Set

$$
\begin{aligned}
 L&=\log(1/(bD^2)),\qquad \tau=C_0/L,\qquad \eta=e^{-L/2},\\
 \mathcal D(W)&=g\,\operatorname{tr}(\Pi W)-\Pi Wg,\qquad
                         \rho_H=\mathcal D(H^*).
 \end{aligned}
$$

 For all sufficiently large $L$, with constants depending only on the starting class, we have

<a id="equation-exterior-defect-and-the-three-entry-first-finite-estimates"></a>

$$
\boxed{\begin{aligned}
 &2\sum_{j\ge1}(1+\tau)^{-j}\|J^j(Hg)\|^2
      +\|(I-P_X)\rho_H\|^2\\
 &\quad+\left\langle B(B+\eta I)^{-1}P_X\rho_H,P_X\rho_H\right\rangle
            \ \le\ \|H\Pi\|^2+C_1/L .
 \end{aligned}}
\tag{40.4.30}
$$

 In particular, for every scalar $h$ of second norm at most one and global bound $D$ as above,

<a id="equation-exterior-defect-and-the-three-entry-first-finite-estimates-2"></a>

$$
\boxed{\qquad \|J(hg)\|^2
      \le (3-2\sqrt2)\|h\|^2+C\big(L^{-1}+\|\Im h\|\big) .\qquad}
\tag{40.4.31}
$$

 One may rotate $h$ by a constant phase. Taking $h=1$ gives a bound $3-2\sqrt2+O(1/\log(1/b))$ on the **sum** of all three first projection squares. In [(40.3.63)](#equation-a-logarithmic-penalty-and-the-full-series-results-2) the same constant was multiplied by $\|I\|^2-\|Q\|^2=2$ on this test. The small-error and summed partition comparisons of [(40.3.60)](#equation-growing-direction-bounds-and-a-finite-kernel-consequences-and-checks-on-the-constants)–[(40.3.61)](#equation-growing-direction-bounds-and-a-finite-kernel-consequences-and-checks-on-the-constants-2) therefore also hold in length three with leading constant $3-2\sqrt2$ and logarithmic error exponent $-1$. Indeed use [(40.4.31)](#equation-exterior-defect-and-the-three-entry-first-finite-estimates-2) on the same normalized functions there, with the same sign discard and errors.

<a id="part-exterior-defect-and-the-three-entry-keeping-algebra-kernel-columns"></a>

#### (ii) Keeping algebra kernel columns

We verify the hypothesis needed for the exterior estimate. For an algebra direction $H$, construct the three kernel columns of [(40.3.65)](#equation-a-logarithmic-penalty-and-the-full-series-results-4)–[(40.3.69)](#equation-a-logarithmic-penalty-and-the-full-series-summing-all-alternating-projections) from its rows, with the sign of [Proposition 40.3.7](#proposition-a-logarithmic-penalty-and-the-full-series-of-alternating-projections) and $\beta=1/2$. Denote the resulting matrix by $Z$. On dividing $H$ by two if needed, applying the estimates and rescaling, we have

<a id="equation-exterior-defect-and-the-three-entry-first-keeping-algebra-kernel-columns"></a>

$$
\begin{aligned}
 &FZ=0,\qquad \|Z\|\le C,\qquad
               \text{global bound of }Z\le C D e^{L/2},\\
 &2\sum_{j\ge1}(1+\tau)^{-j}\|J^j(Hg)\|^2
             +\|\Pi(Z-H^*)\|^2
             \le\|H\Pi\|^2+C/L .
 \end{aligned}
\tag{40.4.32}
$$

 The bound $D$ is allowed also for each scaled row, with $L$ unchanged. The square retained here is exactly the third term on the left of [(40.3.69)](#equation-a-logarithmic-penalty-and-the-full-series-summing-all-alternating-projections), since the Hilbert minimization of [Proposition 40.3.7(iv)](#part-a-logarithmic-penalty-and-the-full-summing-all-alternating-projections) uses only its first two terms.

At the individual parent we can approximate $Z$ in second norm by **algebra kernel matrices** of the same stated bound up to an absolute factor. To see this, choose the perturbed inverses of [(40.3.10)](#equation-two-perturbations-and-the-first-projection-the-perturbation-with-its-exact-quadratic) in the algebra for algebra input rows, using the strict cost slack there. In the notation of [Proposition 40.3.7(ii)](#part-a-logarithmic-penalty-and-the-full-keeping-the-slack-and-the-variance) each scale column is

$$
-V_i+g h_0 B_{i,-2},\qquad F V_i=\lambda h_0 B_{i,-2},
$$

 where $h_0$ is the corresponding scaled input row. Take algebra columns $g_a$ of bound two with $F g_a=\lambda$ and $g_a\to g$ in second norm. Such columns are obtained from a minimizing sequence since $\int g^*g_a=1$ and their uniform norms can tend to one. Substitute $g_a$ for $g$ in these kernel columns, keeping the same perturbed solutions. The identity with $F$ remains exact, the bound is $O(D e^{L/2})$, and the finite averages converge in second norm. In particular no correction at cost $\lambda^{-1}$ is used on arbitrary approximants.

For each column $Z_j$ of $Z$ and any two indices $i,k$,

<a id="equation-exterior-defect-and-the-three-entry-first-keeping-algebra-kernel-columns-2"></a>

$$
\left\| J\big(g_i (Z_j)_k-g_k (Z_j)_i\big)\right\|
           \le C bD e^{L/2}\le C e^{-L/2}.
\tag{40.4.33}
$$

 Indeed use the algebra approximants in [(40.3.37)](#equation-uniform-division-of-exterior-products-of-near-statement-2) with $m=3$, the exact kernel column in the first slot, an appropriate coordinate vector in the second slot and $g_a$ in the last. A lift through $F$ costs at most $C qD e^{L/2}$. Applying its multiplier adjoint to $M_F^*1$ costs an additional factor $\lambda$. This is the argument of [(40.3.42)](#equation-uniform-division-of-exterior-products-of-near-action-on-near-minimum-vectors), valid also on a closed bidisk exact law by the multiplier calculation itself. The products converge in second norm at each fixed parent, and $bD e^{L/2}=D^{-1}e^{-L/2}$. Thus [(40.4.33)](#equation-exterior-defect-and-the-three-entry-first-keeping-algebra-kernel-columns-2) is a norm bound, including tests with no global bound.

<a id="part-exterior-defect-and-the-three-entry-the-analytic-vector-and-the-missing-spectral-cost"></a>

#### (iii) The analytic vector and the missing spectral cost

Put

$$
e=g\,\operatorname{tr}Z-Zg\in X^3 .
$$

 Each entry is a sum of the minors in [(40.4.33)](#equation-exterior-defect-and-the-three-entry-first-keeping-algebra-kernel-columns-2), so $\|J e\|\le C e^{-L/2}$. Pointwise

<a id="equation-exterior-defect-and-the-three-entry-first-the-analytic-vector-and-the-missing"></a>

$$
\begin{aligned}
 e-\mathcal D(Z)&=g\,\operatorname{tr}(QZ)-QZg,\\
 \|\Pi W\|_{\mathrm{HS}}^2
   &=|\mathcal D(W)|^2+\|\Pi WQ\|_{\mathrm{HS}}^2
                          \quad\text{for every matrix }W .
 \end{aligned}
\tag{40.4.34}
$$

 In the first line the $P$ terms cancel. In the second, the two summands in $\mathcal D(W)$ are orthogonal and $\Pi W\Pi=\operatorname{tr}(\Pi W)\Pi$ since $\Pi$ has rank one. Split the input space into $P,\Pi,Q$ to get the equality. These formulas and $\|QZ\|\le C_\delta\lambda\|Z\|$ imply

$$
\|\Pi(Z-H^*)\|^2\ge\|e-\rho_H\|^2-O(\lambda).
$$

 All error pairings use only bounded second norms.

For any vector $w\in X^3$, the minimum over $x\in X^3$ of $\|w-x\|^2+\eta^{-1}\|Jx\|^2$ is $\langle B(B+\eta I)^{-1}w,w\rangle$. The minimizer is $\eta(B+\eta I)^{-1}w$, by $\|Jx\|^2=\langle Bx,x\rangle$. Apply this calculation with $w=P_X\rho_H,\ x=e$. The added term is at most $C e^{-L/2}$ by [(40.4.33)](#equation-exterior-defect-and-the-three-entry-first-keeping-algebra-kernel-columns-2). Including the component perpendicular to $X^3$, and using [(40.4.32)](#equation-exterior-defect-and-the-three-entry-first-keeping-algebra-kernel-columns), proves [(40.4.30)](#equation-exterior-defect-and-the-three-entry-first-finite-estimates) for algebra $H$. To pass to global limits use algebra approximants of bound $D$ and second norm at most three on a tail, scaling the preceding argument by three where needed. At fixed parent the series defines a bounded quadratic form since $\tau>0$. Every other term is continuous in second norm. This order avoids an assumption about lifting arbitrary global kernel matrices.

For $H=hI$, the target is $\rho_H=\bar h g$, while $Hg=hg$. The sum of the last two terms on the left in [(40.4.30)](#equation-exterior-defect-and-the-three-entry-first-finite-estimates) is the quadratic form of a positive contraction on the whole second norm space. Replacing $\bar h g$ by $hg$ costs at most $4\|\Im h\|$. In the spectral measure of $B$ at $hg$ the full left side after replacement has integrand

$$
f(x)=\frac{2x}{1+\tau-x}+\frac{x}{x+\eta},
                     \qquad 0\le x\le1 .
$$

 For $x>0$,

$$
\frac{x}{f(x)}=(1+\tau+\eta)\frac{u(1-u)}{1+u},
                      \qquad u=\frac{x+\eta}{1+\tau+\eta}.
$$

 The maximum of $u(1-u)/(1+u)$ on $[0,1]$ is $3-2\sqrt2$ at $u=\sqrt2-1$. At zero $x\le (1+\tau+\eta)(3-2\sqrt2) f(x)$ holds as well. Integrating gives [(40.4.31)](#equation-exterior-defect-and-the-three-entry-first-finite-estimates-2). Keeping the exact difference

$$
3-2\sqrt2-\frac{u(1-u)}{1+u}
                      =\frac{(u-(\sqrt2-1))^2}{1+u}
$$

 also yields a quantitative constraint on spectral mass away from the maximizing value, weighted by $f$.

<a id="part-exterior-defect-and-the-three-entry-the-linear-map-and-its-projected-subspace"></a>

#### (iv) The linear map and its projected subspace

Use the Hilbert ultraproduct $\mathcal X$ and the enlarged analytic space $\mathcal H$ of [Proposition 40.3.6(vi)](#part-growing-direction-bounds-and-a-finite-larger-test-space-for-the-trace-representation). In particular the generators are of bounded second norm and admit global bounds $D\ge1$ with $bD^2\to0$. Within the enlarged kernel space take the closed linear span $\mathcal S_a$ generated by sequences whose entries come from matrices with **algebra kernel approximants** of those bounds at each individual parent. Define the closed subspace

<a id="equation-exterior-defect-and-the-three-entry-first-the-linear-map-and-its-projected"></a>

$$
\mathcal E=\overline{\{\,g\,\operatorname{tr}T-Tg:T\in\mathcal S_a\,\}}
         \ \subset\
 \mathcal H^3\cap(\overline{\mathcal X}^{\,3})^\perp\cap\ker Q .
\tag{40.4.35}
$$

 Here $\overline{\mathcal X}$ inside the orthogonal complement denotes the conjugate space. The set being closed on the left is linear. For the inclusion, multiplication by $g$ preserves $\mathcal H$. On generators the estimate behind [(40.4.33)](#equation-exterior-defect-and-the-three-entry-first-keeping-algebra-kernel-columns-2) costs $C bD=o(1)$, so all the minors have zero $J$ in the limit. Also $QT=0$ there. Extend by continuity. The space is invariant under multiplication by scalar sequences of a common global bound. For this last assertion multiply approximating algebra kernel matrices by approximating algebra scalars before passing to the closures.

The full representation [(40.3.45)](#equation-representing-a-first-projection-by-an-analytic-representation) holds with its range in $\mathcal S_a$. Indeed for a generating direction use [(40.4.32)](#equation-exterior-defect-and-the-three-entry-first-keeping-algebra-kernel-columns) with the exponent $1/4$ in place of $1/2$ in the global bound, allowed by [(40.3.65)](#equation-a-logarithmic-penalty-and-the-full-series-results-4). The pre-minimization conclusion of [(40.3.65)](#equation-a-logarithmic-penalty-and-the-full-series-results-4) gives the exact limiting projection equation and energy bound [(40.3.46)](#equation-representing-a-first-projection-by-an-analytic-representation-2). The squared global bound of the output times $b$ is $O(e^{-L/2})$. To handle a global input at each index, approximate it by an algebra direction within vanishing second norm with the same global bound. All limiting equations are unchanged because the outputs have bounded second norm. [Proposition 40.4.3(ii)](#part-exterior-defect-and-the-three-entry-keeping-algebra-kernel-columns) above gives the required algebra kernel approximants. The linear choice and adjoint argument of [Proposition 40.3.5(ii)](#part-representing-a-first-projection-by-an-representation) now applies in these closed spaces.

For $u\in\mathcal X^3$ write $T=T(u)$ for the linear representative in [(40.3.45)](#equation-representing-a-first-projection-by-an-analytic-representation) and $A=T^*g$. Then

<a id="equation-exterior-defect-and-the-three-entry-first-the-linear-map-and-its-projected-2"></a>

$$
\begin{aligned}
 e(u)&=g\,\operatorname{tr}T-Tg\in\mathcal E,\\
 \|e(u)\|^2
     &\le \|\Pi T\|^2
      \le \tfrac12\|(I-P_{\mathcal X})\bar u\|^2
             -2\| A-\tfrac12(I-P_{\mathcal X})\bar u\|^2,\\
 \int h\,u^t g &= \langle e(u),g\bar h\rangle
                                      \quad(h\in\mathcal H).
 \end{aligned}
\tag{40.4.36}
$$

 The first norm estimate is [(40.4.34)](#equation-exterior-defect-and-the-three-entry-first-the-analytic-vector-and-the-missing). For the second use $A\perp\mathcal X^3$ and $\|\Pi T\|^2+2\|A\|^2\le 2\Re\langle A,\bar u\rangle$ from [(40.3.45)](#equation-representing-a-first-projection-by-an-analytic-representation). For the last equation test [(40.3.45)](#equation-representing-a-first-projection-by-an-analytic-representation) by $hI$, then use $\int h\,g^*Tg=0$, which follows from $A\perp\mathcal X^3$ and $hg\in\mathcal X^3$. Only two second norm factors occur in each integral.

In particular the matrix version and the scalar version satisfy

<a id="equation-exterior-defect-and-the-three-entry-first-the-linear-map-and-its-projected-3"></a>

$$
\begin{aligned}
 2\sum_{j\ge1}\|J^j(Hg)\|^2+\operatorname{dist}(\rho_H,\mathcal E)^2
       &\le \|H\Pi\|^2\qquad (H\in\mathcal H^{3\times3}),\\
 2\sum_{j\ge1}\|J^j(hg)\|^2
       &\le \|P_{\mathcal E}(g\bar h)\|^2
                                      \qquad (h\in\mathcal H).
 \end{aligned}
\tag{40.4.37}
$$

 For the first assertion one can use [(40.4.32)](#equation-exterior-defect-and-the-three-entry-first-keeping-algebra-kernel-columns) directly with the exponent $1/4$ as above, retaining the distance to its actual $e\in\mathcal E$ by [(40.4.34)](#equation-exterior-defect-and-the-three-entry-first-the-analytic-vector-and-the-missing). Take the limit first on finite partial sums, extend by continuity from generators, then increase the number of terms. The second assertion is the first at $H=hI$. It follows also by duality from [(40.4.36)](#equation-exterior-defect-and-the-three-entry-first-the-linear-map-and-its-projected-2) and the spectral calculation of [Proposition 40.3.7(iv)](#part-a-logarithmic-penalty-and-the-full-summing-all-alternating-projections). For example $g\bar h\perp\mathcal E$ if $h=g_i$ for a coordinate $i$. On a generating $T$ the pairing uses $\int g_i\operatorname{tr}T$, zero by [(40.1.40)](#equation-stability-under-analytic-row-perturbations-what-the-variation-gives-in-the) at cost $O(bD)$, and $\int g_i\,g^*Tg=0$. This checks the vanishing conclusion independently against [(40.3.8)](#equation-two-perturbations-and-the-first-projection-estimates).

<a id="part-exterior-defect-and-the-three-entry-rigidity-at-the-new-numerical-bound"></a>

#### (v) Rigidity at the new numerical bound

Work in the limiting spaces. Let $U=Jg,\ y=\bar U,\ p=\|U\|^2$, and let $h_+=\mathbf1_{(0,1]}(B)g$, $w=\|h_+\|^2$ for the limiting $B=J^2$ on $\mathcal X$. Thus $g-h_+$ belongs to the kernel of the **limiting** $J$. No commutation of a discontinuous spectral cutoff with the ultralimit is required. By [(40.4.35)](#equation-exterior-defect-and-the-three-entry-first-the-linear-map-and-its-projected), $\mathcal E$ lies in this kernel. If $w>0$, [(40.4.37)](#equation-exterior-defect-and-the-three-entry-first-the-linear-map-and-its-projected-3) at $h=1$, then Jensen on the positive spectral mass of $g$, give

$$
1-w\ge\|P_{\mathcal E}g\|^2
              \ge 2\sum_{j\ge1}\|J^j g\|^2
              \ge\frac{2wp}{w-p}.
$$

 Here $p<w$ by finiteness of the series. Thus $p\le w(1-w)/(1+w)$, recovering [(40.4.31)](#equation-exterior-defect-and-the-three-entry-first-finite-estimates-2) at the limit. If $w=0$ then $p=0$.

Put $\gamma=\sqrt2-1$. Equality $p=\gamma^2$ requires

<a id="equation-exterior-defect-and-the-three-entry-first-rigidity-at-the-new-numerical-bound"></a>

$$
\begin{gathered}
   w=\gamma,\qquad B h_+=\gamma h_+,\qquad
   P_{\mathcal E}g=g-h_+,\qquad h_+\in\mathcal H^3,\\
   e(U)=\frac{\gamma^2}{1-\gamma}(g-h_+),\qquad
   T(U)^*g=(y-\gamma h_+)/2,\qquad \Pi T(U)Q=0 .
 \end{gathered}
\tag{40.4.38}
$$

 Indeed strict convexity of $x/(1-x)$ gives the single positive spectral value. Saturation of the first comparison gives $g-h_+\in\mathcal E$. Now $P_{\mathcal X}y=\gamma h_+$. By [(40.4.36)](#equation-exterior-defect-and-the-three-entry-first-the-linear-map-and-its-projected-2),

$$
\gamma^4=|\langle e(U),g\rangle|^2
     \le (1-\gamma)\|e(U)\|^2
     \le (1-\gamma)\| (I-P_{\mathcal X})y\|^2/2
     =(1-\gamma)^2\gamma^2/2=\gamma^4 .
$$

 This gives equality in both norm inequalities of [(40.4.36)](#equation-exterior-defect-and-the-three-entry-first-the-linear-map-and-its-projected-2) and in the projection Cauchy–Schwarz inequality, proving the second line of [(40.4.38)](#equation-exterior-defect-and-the-three-entry-first-rigidity-at-the-new-numerical-bound).

These are restrictions at a new numerical extremum. Failure does not by itself require attaining it. For instance the scalar inequality in $p,w$ still allows arbitrarily small positive $p$. One possibility is to apply [(40.4.36)](#equation-exterior-defect-and-the-three-entry-first-the-linear-map-and-its-projected-2) to inputs $J(hg)$ simultaneously over analytic $h$ and use invariance of $\mathcal E$ under bounded multipliers to constrain the projection of $g\bar h$. For a limiting spectral projection of $g$, one must justify any membership in $\mathcal H$ used in a product. The proof of $h_+\in\mathcal H^3$ above uses equality. No vanishing theorem at first degree or solution of the full problem is claimed.

<a id="section-perturbations-at-the-bottom-of-the-row"></a>

## 40.5. Perturbations at the bottom of the row

Near the least singular value, perturbation tests constrain an entire orbit under the commutant. Energy in a harmonic metric and a signed exterior identity give additional necessary conditions. An estimate for a signed integral need not control the sum of the absolute contributions.

<a id="proposition-the-commutant-orbit-at-the-bottom-of-the-original-row"></a>

### Proposition 40.5.1. The commutant orbit at the bottom of the original row (conditional)

Conditional estimates and a check of the last normalized arguments. The original inverse cost remains uncontrolled. [Proposition 40.5.1(ii)](#part-the-commutant-orbit-at-the-bottom-a-bound-even-for-distinct-input-and-output-vectors) excludes cancellation at the original pair minimum on a larger radius than the bounded-cost assertion of [Theorem 41.4.3](tensor-powers-and-ordered-lifts.md#theorem-commutator-corrections-for-shifts-of-a-pair), without a commutator hypothesis. [Proposition 40.5.1(iii)](#part-the-commutant-orbit-at-the-bottom-removing-the-commutator-restriction-at-the-price-of-a-growing) treats arbitrary vectors at a higher cost.

<a id="part-the-commutant-orbit-at-the-bottom-rows-laws-and-the-selection"></a>

#### (i) Rows, laws, and the selection

Fix length $m\ge2$ and $0<\delta<1$. For $A=A(\mathbb D^2)$ use Euclidean norms on the whole closed bidisk and infimal column costs $C_F$ in $A$. Individual finiteness follows since any character evaluates the two coordinates in the closed disk, hence is evaluation by polynomial density. If the ideal were proper a maximal ideal would contain it. Uniform boundedness for the class $\delta\le |F|\le1$ gives the bounded holomorphic statement with the same infimal bound by normal families on dilations, allowing slack tending to zero. Conversely dilate a bounded holomorphic inverse of continuous data. Its new pairing with $F$ differs from one by at most the column bound times $\|F-F_r\|_\infty$. Divide by that pairing for $r$ near one, then take the infimum. For $m=1$ the reciprocal suffices.

Assume failure at the given length and gap. Use the sequence in [(40.1.39)](#equation-stability-under-analytic-row-perturbations-choosing-the-rows), with

$$
M=C_F\to\infty,\quad H=MF,\quad\lambda=M^{-1},\quad
 q=(1+\log M)(1+\log(1+\log M))^2,\qquad b=q/M.
$$

 For clarity, the reciprocal of cost is 1-Lipschitz on gapped rows by correcting a near-inverse and reversing the roles. For the function $p$ used in [Proposition 40.1.7](#proposition-stability-under-analytic-row-perturbations), $p'(v)=1/(vq(v))$ in the reciprocal variable. The successive improvements of $p$ minus the travel cost bound the sum of the step lengths by $p(\lambda_0)$, and summability of the positive deficits follows by taking at least half at each step. Completeness and continuity give the limiting comparison on the starting ball of twice this radius. Integrating $p'$ from $(1-u)\lambda_*$ to $\lambda_*$ gives a lower bound $c u/q(\lambda_*)$ for $0\le u\le1/2$. The smaller shift ball fits since $q(\lambda_*)^{-1}\le q(\lambda_0)^{-1}=o(p(\lambda_0))$. Dividing the row by $\max(1,\|F_*\|_\infty)=1+o(1)$ preserves the estimates up to class constants by homogeneity. Thus $C_{F+W}\le2M$ for every algebra perturbation of size at most $c/q$. The selected gap is $\delta-o(1)$, so use $\delta/2$ on a tail. Contradicting such a necessary sequence would exclude failure in the starting class. The estimates need not hold for every parent in that class.

The selection precedes every choice of law. On an exact original law $\nu$ of [Proposition 4.4.2](extremal-probabilities.md#proposition-an-exact-norming-law-and-two-complementary-defects), set $X=\overline A^{L^2(\nu)}$. One can obtain the law by separating the convex upper set of continuous real functions majorizing $|g|^2$ for some algebra $Hg=1$ from functions strictly below 1 on the torus. The separator is positive by upward closure and normalizes to a probability. Density and correction with a single algebra inverse give the same minimum in $X^m$. Algebra near-minimizers converge in second norm by orthogonal projection to the unique minimum $g_0$, with $|g_0|=1$ a.e. by a subsequence. Write $T=M_H^*$. Then $T^*T\ge I$ by near-inverses. The minimum for right side 1 is $T(T^*T)^{-1}1$, of squared norm $\langle (T^*T)^{-1}1,1\rangle=1$. Thus $T1=g_0$. None of this identifies $\nu$ with the norming law for a tensor power or the phase distance of [Proposition 36.2.1](normal-actions-at-the-slice-threshold.md#proposition-a-norming-phase-and-its-analytic-powers-in-operator-norm).

<a id="part-the-commutant-orbit-at-the-bottom-a-bound-even-for-distinct-input-and-output-vectors"></a>

#### (ii) A bound even for distinct input and output vectors

Let $\pi$ be a unital completely contractive Hilbert representation, $T=\pi(H)^*$. For **pairs**, any algebra $Hg=1,\ \|g\|_\infty\le2$ admits $H D_i=g_i,\ \|D_i\|_\infty\le Cb$, by [(40.1.43)](#equation-stability-under-analytic-row-perturbations-a-stronger-conclusion-for-pairs). An independent derivation is to differentiate the bounded centered column $(F+x)G(x)=\lambda$ in [Proposition 40.5.1(iv)](#part-the-commutant-orbit-at-the-bottom-checks-of-the-conditional-proofs) and take $D_i=-\lambda\partial_iG(0)$. For any operator row $U$ of norm at most $r$, each entry commuting with both represented entries of $H$, this gives

<a id="equation-the-commutant-orbit-at-the-bottom-of-a-bound-even-for-distinct-input"></a>

$$
U\pi(g)=\pi(H)\sum_{i=1}^2 (I_2\otimes U_i)\pi(D_i),
 \qquad
 \boxed{\quad \|\pi(g)^*U^*x\|\le C b r\|Tx\| .\quad}
\tag{40.5.1}
$$

 In particular $\|\mathbf1_{[0,A_0^2]}(T^*T)U\pi(g)\|\le C b r A_0$. Only the original entries are commuted. The same proof works for rectangular intertwiners between two representations, using the output representation for $T$ and the input one for $g,D_i$. It also works on honest amplifications. No commutation of compressed shifts is presumed.

In a single representation let $x$ be unit, $\tau=\|Tx\|$ and take $\|g\|_\infty\downarrow1$ at this parent. Since $\pi(g)^*Tx=x$, one obtains

<a id="equation-the-commutant-orbit-at-the-bottom-of-a-bound-even-for-distinct-input-2"></a>

$$
\|(T-U^*)x\|\ge 1-Cbr\tau,\qquad
 \|(T-U^*)x\|^2
 \ge \tau^2+\|U^*x\|^2-2Cbr\tau-2\sqrt{\tau^2-1}\|U^*x\| .
\tag{40.5.2}
$$

 For the second inequality expand the square after observing $\|Tx-\pi(g)x\|^2\le\tau^2-2+\|g\|_\infty^2$. There is no convergence assertion about the columns in general representations. At $x=1$ on the actual original norming law,

<a id="equation-the-commutant-orbit-at-the-bottom-of-a-bound-even-for-distinct-input-3"></a>

$$
\left|\|(T-U^*)1\|^2-1-\|U^*1\|^2\right|\le 2C b r .
\tag{40.5.3}
$$

 Thus for every $r=o(M/q)$, even shifts of unrestricted mutual commutator cannot cancel any fixed fraction on this vector. If their residual tends to one there, their adjoint output tends to zero. Coordinate tests with just a single operator give $|\langle U_i^*1,(g_0)_j\rangle|\le C b r$ for all $i,j$. As a sharp scaling check $U=c\pi(H)$ gives correlation $c$ in modulus for $c\ge0$, at norm at most $cM$. Removing the commutation condition altogether allows the rank-one column $U^*x=\langle x,1\rangle g_0$ of norm one, with zero residual. By [(40.5.3)](#equation-the-commutant-orbit-at-the-bottom-of-a-bound-even-for-distinct-input-3) it cannot obey the commutation condition on a late pair.

For general $m$, if $H^{\otimes j}D_i=g_i$ with $\|D_i\|_\infty\le a$, the same argument bounds $\|\pi(g)^* U^*x\|$ by $m a r\|T^j x\|$, with ordered iteration. [(41.3.26)](tensor-powers-and-ordered-lifts.md#equation-descent-through-exterior-degrees-and-the-mth-iteration-and-tests-on-powers) gives $j=m-1,\ a=C b^{3^{2-m}}$ using constant slack. This higher iterate need not be small at the original minimum. In fact for $m\ge3$ the product of the rate and the norm of this iterate is bounded below there by [(41.3.46)](tensor-powers-and-ordered-lifts.md#equation-one-order-earlier-on-vectors-near-the-statements-2).

<a id="part-the-commutant-orbit-at-the-bottom-removing-the-commutator-restriction-at-the-price-of-a-growing"></a>

#### (iii) Removing the commutator restriction at the price of a growing bound

For every fixed $\eta\in(0,1)$ and integer $n\ge2$ with $n\eta>1$, the selected pairs admit an operator right inverse of $\pi(H)-U$ of norm

<a id="equation-the-commutant-orbit-at-the-bottom-of-removing-the-commutator-restriction-at-the"></a>

$$
C_{\eta,n,\delta}\,q^{n-2}
        \quad\text{for }\|U\|\le M^{1-\eta}
\tag{40.5.4}
$$

 on a tail. Here and below a bound on a cost denotes an upper bound. All the commutations with $H$ are retained. No small commutator of the letters is assumed and no center is prescribed in [(40.5.4)](#equation-the-commutant-orbit-at-the-bottom-of-removing-the-commutator-restriction-at-the). At $n=3$ this gives cost $O(q)$ beyond the square-root scale up to $r=o(M^{2/3}q^{-2/3})$.

Indeed use the homogeneous tensors $V_n,D_{n-1}$ of [(41.1.7)](tensor-powers-and-ordered-lifts.md#equation-holomorphic-shift-families-and-inverse-costs-of-all-tensor-powers-with-the-same)–[(41.1.8)](tensor-powers-and-ordered-lifts.md#equation-holomorphic-shift-families-and-inverse-costs-of-all-tensor-powers-with-the-same-2) for the **physical** row. Use $\mathcal D_j$ for its symmetric tensors here to avoid confusion with [Proposition 40.5.1(ii)](#part-the-commutant-orbit-at-the-bottom-a-bound-even-for-distinct-input-and-output-vectors). They have

$$
F V_n=\mathcal D_{n-1},\qquad
 F^{\otimes(n-1)}\mathcal D_{n-1}=1,\quad
 \|V_n\|\le C M(C'q)^{n-1},\quad
 \|\mathcal D_{n-1}\|\le C M(C'q)^{n-2}.
$$

 For pairs these follow directly by expanding the centered column for $F-z^t$, divided by $\lambda$. Split every monomial equally among its words in the nondistinguished slots. The polynomial recurrence says the first contraction is the symmetrization of the previous tensor. This first contraction saves one factor $q$.

Put $B_n=V_n$ and $B_j=F B_{j+1}$ in descending order, contracting the first slot only. Thus $B_0=1$ and $\|B_j\|\le C M(C'q)^{n-2}$ for $1\le j<n$ by pointwise contraction. Define $s=r/M<1,\ A_i=U_i/M$ and form a column $Z$ by summing for $j=1,\ldots,n$ the terms with component $a$

$$
\sum_{i_1,\ldots,i_{j-1}}
 A_{i_1}\cdots A_{i_{j-1}}\pi((B_j)_{a i_1\ldots i_{j-1}}).
$$

 The row of words has norm at most $s^{j-1}$ by iteration. The cancellation is exact through level $n-1$, leaving

$$
\|I-(\pi(F)-A) Z\|\le s^n\|V_n\|,\qquad
 \|Z\|/M\le C(C'q)^{n-2}/(1-s)+C s^{n-1}(C'q)^{n-1}.
$$

 The first bound tends to zero in [(40.5.4)](#equation-the-commutant-orbit-at-the-bottom-of-removing-the-commutator-restriction-at-the). Right multiplication of $Z/M$ by the inverse of the pairing proves the assertion. The same finite argument for length $m$ uses the factor $(M/q)^{2m-4}$ on the right of both estimates from [(41.1.1)](tensor-powers-and-ordered-lifts.md#equation-holomorphic-shift-families-and-inverse-costs-of-selection-estimate), taking $n\eta>2m-3$. It is particularly inefficient for large $m$. As a check, replacing $\pi(H)$ by $\pi(F)$ in the conclusion changes the allowed radius to $r/M$ and multiplies the inverse cost by $M$.

<a id="part-the-commutant-orbit-at-the-bottom-checks-of-the-conditional-proofs"></a>

#### (iv) Checks of the conditional proofs

For [Proposition 41.4.2](tensor-powers-and-ordered-lifts.md#proposition-infinite-ordered-lifts-and-operator-perturbations-of-the-normalized-row) the essential uniformity is before passing to infinite depth. In [Proposition 40.3.4](#proposition-uniform-division-of-exterior-products-of-near-inverses), a cycle $Z$ of degree $m-2$ is pointwise a simple vector in the kernel of $F$, so also belongs to the kernel of the exterior test row $h$. The determinant class with $p_s$ is independent of the shifted solution by replacement with an algebra inverse in a difference. The double-pole integral of the constant in [(40.3.41)](#equation-uniform-division-of-exterior-products-of-near-divided-differences-in-the-parameter) vanishes also on the diagonal. The resulting lift costs $O(q)$ through $F$, hence $O(b)$ through $H$. For $m=2$ the cycle is a scalar and the same conclusion also follows by differentiation. In [Proposition 41.3.3](tensor-powers-and-ordered-lifts.md#proposition-descent-through-exterior-degrees-and-the-mth-tensor-cost) the bounded mesh overlaps and derivative bounds in [(41.3.24)](tensor-powers-and-ordered-lifts.md#equation-descent-through-exterior-degrees-and-the-mth-one-scalar-shift-with-an-error-2) are independent of the disk radius, and $\Theta=(1+s hG)\partial_{\bar s}G-s(h\partial_{\bar s}G)G$ satisfies $H\Theta=0,\ h\Theta=h\partial_{\bar s}G$. A degree $k$ cycle $W$ equals $\iota_H(g\wedge W)$. Retaining the lifted index last gives the finite-depth recursion in [Proposition 41.3.7](tensor-powers-and-ordered-lifts.md#proposition-controlling-every-partial-contraction-in-the-exterior-descent), with $S\mapsto S^3$ and disk cost $O(S^2)$. At depth $n$ in [Proposition 41.4.2](tensor-powers-and-ordered-lifts.md#proposition-infinite-ordered-lifts-and-operator-perturbations-of-the-normalized-row) use the norm on inputs induced by the weighted sum of lifts, equivalent to the algebra norm at fixed $n$. Boundary lifts cost $O((1+rL)/R_k)$ by prepending the scalar chain. Area costs $O(R_k^2(1+r E_{k+1}))$. Neither constant depends on depth. For $w_1=r,\ R_k=A_0 r w_k,\ w_{k+1}=rR_k^2 w_k$ the powers obey $\ell_{k+1}=3+3\ell_k$, hence $\ell_{m-1}=p+1,\ p=(5\cdot3^{m-2}-5)/2$. Boundary fractions pay $O_m(L/A_0)$. Choose $A_0$ first, then shrink $c$ in $r\le c b^{-1/(p+2)}$ for the final $O_{m,A_0}(b r^{p+2}L)$. The sum is empty for pairs. At half the radius repeat the finite block by appending its end tensor on the right. The ratio $r^n\|B_n\|\le C 2^{1-n} r(2r)^p$ can be made at most $1/2$. This proves the infinite chain with prescribed initial column. The substitution in [Proposition 40.5.1(iii)](#part-the-commutant-orbit-at-the-bottom-removing-the-commutator-restriction-at-the-price-of-a-growing) above verifies the order also in [(41.4.9)](tensor-powers-and-ordered-lifts.md#equation-infinite-ordered-lifts-and-operator-perturbations-of-operator-substitution).

For [Theorem 41.4.3](tensor-powers-and-ordered-lifts.md#theorem-commutator-corrections-for-shifts-of-a-pair) the determinant lift [(33.2.2)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-lifting-the-dependence-on-the-shifts) allows the prescribed zeroth determinant of $g/\lambda$ with $p=F^*/|F|^2$. Lift the other Taylor coefficients within twice the quotient norm and shrink the polyradius by a constant. Multiplication by $\lambda$ gives a bounded $G(x)$ with $G(0)=g$. With the notation of [Theorem 41.4.3](tensor-powers-and-ordered-lifts.md#theorem-commutator-corrections-for-shifts-of-a-pair), differentiating the wedge gives $U=F\operatorname{adj} N,\ D=\operatorname{adj}N=TI+B$ and $JN^t=DJ$. The error $R=U-hF$ has size $\lambda/|F|$. Squaring $FB=(h-T)F+R$, using $B^2=P I$ and the second derivative lifts for the entries, gives $P-(h-T)^2=O_\delta(\lambda q)$. Telescoping and the two binomial expansions give [(41.4.11)](tensor-powers-and-ordered-lifts.md#equation-commutator-corrections-for-shifts-of-a-pair-trace-identities-for-the-prescribed-inverse) with $\Lambda=C_\delta q$, including the second expansion of [(33.2.14)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-a-better-cost-for-powers-of-3). In [(41.4.12)](tensor-powers-and-ordered-lifts.md#equation-commutator-corrections-for-shifts-of-a-pair-a-symmetrized-substitution-with-one-leading), the plus sign for $c_j F$ follows from $J^t J=I$. The linear coefficient is $V=-\lambda(T^jD+c_j I)J$, hence $V_{21}-V_{12}=2\lambda(T^{j+1}+c_j)$. Symmetrizing the two possible orders costs one half, giving the positive $\lambda K W$ term of [(41.4.13)](tensor-powers-and-ordered-lifts.md#equation-commutator-corrections-for-shifts-of-a-pair-a-symmetrized-substitution-with-one-leading-2). At degree $l\ge2$, at most $l$ swaps per insertion give a total bounded by

$$
C\|W\|\Lambda^j\|K\|\sum_{l\ge2}l(l+1)r^{l-1}(\lambda\Lambda)^l
       \le C\|W\|t r\lambda\Lambda^{j+5}.
$$

 The correction $-\lambda^2KW\pi(X_{j+1})/(j+1)$ has the required sign. In every term the new words precede $W$, which precedes the represented coefficient. The choice $W_j=(-\lambda K)^j/j!$ leaves $-W_d\pi(T^d-FZ_d)$ after the terminal correction. Only this analytic difference is represented. Its norm before applying $W_d$ is at most $q C_\delta'{}^d+C\lambda\Lambda^{d+3}$ by [(41.4.11)](tensor-powers-and-ordered-lifts.md#equation-commutator-corrections-for-shifts-of-a-pair-trace-identities-for-the-prescribed-inverse). For $d=\lfloor\eta\log M/(4\log\Lambda)\rfloor$ and $t\le c_{\eta,\delta}\log M/\log\log M$, choose the constant so $e C_\delta't/d\le1/2$. Then $q2^{-d}=o(1)$ and $(1+t)e^t r\lambda\Lambda^{d+6}=o(1)$ for $r\le M^{1-\eta}$. The surviving sum is $\|g\|_\infty\sum_{j\ge0}(at)^j/(j+1)!$ up to $o(1)$, $a=\|h\|_\infty\le4/\delta$. This checks the quotient at zero, the $o(1)$ distance for $t=o(1)$ and bounded cost at $r=O(\sqrt M)$.

For [Proposition 41.4.1](tensor-powers-and-ordered-lifts.md#proposition-noncommuting-moments-of-pointwise-zero-products) the same mesh with a coordinate row gives [(41.4.2)](tensor-powers-and-ordered-lifts.md#equation-noncommuting-moments-of-pointwise-zero-products-directional-tests-2) by testing the scalar Cauchy–Green formula, with boundary cost $C t_2/R$ and disk cost $C R^2\sup_K|u^*L(K)v|$. With $t_2\le B$, pass to a finite-dimensional Hausdorff limit first at fixed $R$, then let $R\to\infty$. This gives $D_0v\in Sv$ and trace one. A nonzero eigenvalue is inherited by some element of $S$. If $S$ commutes, the joint generalized eigenspaces admit triangular flags. The inclusion preserves those flags for $D_0$. Choosing a vector with one coordinate per block and averaging over the choices gives trace zero, a contradiction. Perturb the nonnilpotent element within $S$ by a small multiple of one member of a noncommuting pair, then rescale into the balanced convex limit set. Both inequalities survive approximation. For triples the moved row keeps a fixed fraction of the shift radius, so [(40.3.41)](#equation-uniform-division-of-exterior-products-of-near-divided-differences-in-the-parameter) with its cycle at the moved row costs $O(b)$ through $H_s$. Contracting its bivector in the shifted coordinate uses only unchanged entries. This gives $1\le C(t_2/R+bRt_3+bR^2t_2)$, and $R=C_1t_2$ gives [(41.4.4)](tensor-powers-and-ordered-lifts.md#equation-noncommuting-moments-of-pointwise-zero-products-retaining-the-shifted-row-at-length), with the oversized case covered by $t_2^3$. The exact tensor law gives $t_2=M^2/M_2$, without imposing $T1=g_0$ there. The small projection $O(b/\epsilon)$ from [(41.3.33)](tensor-powers-and-ordered-lifts.md#equation-descent-through-exterior-degrees-and-the-mth-the-missing-degree-at-length-three-3) costs up to $M$ on multiplying by $H_i$, leaving $O(q/\epsilon)$. The commutator upper bound is still missing.

The phase law in [Proposition 36.2.1](normal-actions-at-the-slice-threshold.md#proposition-a-norming-phase-and-its-analytic-powers-in-operator-norm) uses a different distance $D$, a centering $a$, and a unimodular $h\perp X$. The compressed form in [Proposition 40.2.2](#proposition-a-positive-commutator-test-for-the-pair-phase-and-its) retains the full adjoint norm. In [Proposition 40.4.1](#proposition-multiple-shifts-with-independent-trace-corrections) and [Proposition 40.4.2](#proposition-angular-resolvents-and-the-first-missing-phase-moment) the spectral corrections may vary with the center. Neither [(40.5.1)](#equation-the-commutant-orbit-at-the-bottom-of-a-bound-even-for-distinct-input) nor equal forward multiplication norms compares the two adjoint outputs in [(40.4.14)](#equation-angular-resolvents-and-the-first-missing-phase-results). No conclusion about that comparison is used.

<a id="part-the-commutant-orbit-at-the-bottom-the-normalization-loss"></a>

#### (v) The normalization loss

In original units [(40.5.4)](#equation-the-commutant-orbit-at-the-bottom-of-removing-the-commutator-restriction-at-the) still costs at least the normalization factor in the bound. The direct mixed test in [Proposition 5.4.1](dual-tests-and-two-coordinate-trace-costs.md#proposition-an-equivalent-mixed-test-on-interior-circles-with-uniform-angular) has a different possibility of removing that factor. Two issues concern the loss in the template upper bound and whether a single analytic matrix choice can exceed the one-letter threshold on the same radial templates. For triples a separate unresolved question is whether averaging products on an exact tensor law restricts the span in [Proposition 41.4.1](tensor-powers-and-ordered-lifts.md#proposition-noncommuting-moments-of-pointwise-zero-products) further.

<a id="proposition-large-forward-energy-in-the-harmonic-metric"></a>

### Proposition 40.5.2. Large forward energy in the harmonic metric (conditional)

This checks a possible route to [(36.1.15)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-the-remaining-operator-derivative-and-a) through [(40.1.4)](#equation-harmonic-metrics-for-dual-tests-the-small-error-from-the-full-2)–[(40.1.6)](#equation-harmonic-metrics-for-dual-tests-the-small-error-from-the-full-4). There are two different integrals. The example concerns the second one below.

<a id="part-large-forward-energy-in-the-harmonic-statement"></a>

#### (i) Statement

Use a row $F\in A^{1\times m}$, $A=A(\mathbb D^2)$, with $\delta\le |F|\le1$ on the closed bidisk. Use regular probabilities with continuous strictly positive density and first marginal normalized Haar. Write $dA_0=dx\,dy/\pi,\ \ell(b)=\log(1/|b|^2)$. [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) error is

$$
\int (F-E_0)g\,d\mu=0\quad(g\in A^m),\qquad
       \operatorname*{ess\,sup}_{\zeta}\|E_0\|_{2,\mu_\zeta}
                                  \le \rho .
$$

 The target of [Proposition 36.1.1](normal-actions-at-the-slice-threshold.md#proposition-frequency-projections-on-approximate-null-vectors) at equality concerns $\int\ell\|A_F'D_F^*\|^2dA_0$ with **Wold** symbols and discrepancy. Instead use $x=1$ and the **harmonic** Toeplitz metric of [Proposition 40.1.1](#proposition-harmonic-metrics-for-dual-tests). Let $A_b$ be multiplication by $F(b,\cdot)$ on $H_b=H^2_w$ with weight $P_b^z\mu$ in the second coordinate. Use $G$ for the Gram operator, $\#$ for the metric adjoint, $B=G^{-1}\partial G,\ L=\partial+B$ and

$$
h=\mathcal M_F^*1,\quad
 Y|_{\mathbb T}=A_\zeta^\#1-h,\quad \partial(GY)=0,\quad
 V=(A_b A_b^\#)^{-1} A_b Y,\qquad \Delta=Y-A_b^\# V .
$$

 Here $h$ uses the full analytic closure. Define

$$
\mathcal I_H(F,\mu)=
         \int_{\mathbb D}\ell\|LV\|_{H_b}^2\,dA_0 .
$$

 The tempting estimate is that $\mathcal I_H$ is small when the full adjoint is small. The following opposite conclusion uses the same row class.

**Conditional obstruction.** Given any sequence of these tests from [§11.1](semigroup-curves-and-concentrated-measures.md#section-reduction-to-moving-fibers) with $\rho\to0$, and any finite numbers $D_j\uparrow\infty$, there is another sequence of regular tests as in [§11.1](semigroup-curves-and-concentrated-measures.md#section-reduction-to-moving-fibers), still at **the original length and gap**, with $\rho'\to0$ and

<a id="equation-large-forward-energy-in-the-harmonic-metric-statement"></a>

$$
\mathcal I_H(F'_j,\mu'_j)>D_j .
\tag{40.5.5}
$$

 One may take strictly positive trigonometric polynomial densities. Only the first marginal is required to be Haar. Each $F'_j$ is a composition of the corresponding $F_j$ on a tail. Thus under $S_z\le1$ the conclusions of [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2) still apply. This conditional statement gives no failing row. An unconditional calculation below already gives divergence with small Koszul defect and a fixed nonzero first adjoint.

For the formula to be used pointwise, note

<a id="equation-large-forward-energy-in-the-harmonic-metric-statement-2"></a>

$$
LV=(A_bA_b^\#)^{-1}
           (\partial A_b+B A_b-A_b B)\Delta .
\tag{40.5.6}
$$

 Indeed $A_b\Delta=0,\ L\Delta=-A_b^\# LV$, by the product rule for the metric adjoint and $LY=0$. This also recovers the sign of [(40.1.6)](#equation-harmonic-metrics-for-dual-tests-the-small-error-from-the-full-4) on writing $\Delta=JU$. All inverses here are bounded uniformly for the class by the frozen disk inverse. [(40.1.2)](#equation-harmonic-metrics-for-dual-tests-energy-2) controls the adjoint of the operator in parentheses on dual sections.

<a id="part-large-forward-energy-in-the-harmonic-a-diagonal-summand"></a>

#### (ii) A diagonal summand

First fix one row $F$ whose direction is nonconstant. Choose an interior center $v$, $|v_i|<1/4$, and coordinate direction $e_l$ such that

$$
R(t)=F(v+t e_l),\qquad a=R(0),\quad d=R'(0),\quad
       d_\perp^*=(I-a^*a/|a|^2)d^*\ne0 .
$$

 Such a choice exists, since vanishing of all the first order minors on the smaller bidisk would give locally constant projective direction by taking component ratios. Analytic continuation would give fixed direction throughout. Rows of fixed direction admit an algebra inverse of norm at most $1/\delta$, so are excluded on a tail by [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center).

For large $n$, put $s=1-n^{-1/2}$, $\alpha=(\log n)^{-1/8}$, and use

$$
F_0(z,w)=R(\alpha(z+w^n)), \qquad
       d\mu_0=P_{s\zeta}(w)\,dm(\zeta)dm(w).
$$

 This is individually regular. At $b$ the fiber measure is $P_u\,dm$, $u=sb$, by the Poisson formula. It represents evaluation at $u$, with norm-one evaluation vector $1$. The boundary torus probability represents evaluation at $(0,0)$ on $A$, hence $h_0=a^*1$. Directly,

$$
Y_0=(F_0(b,u)^*-a^*)1 .
$$

 Indeed the boundary values are right, and $G1$ is anti-analytic by the moments of $P_u$. In particular $Y_0$, $\Delta_0$ and the Koszul defect $J^\#Y_0$ all have norm $O_F(\alpha)$ uniformly. With $A_b$ now for $F_0$, $\|A_b-a\|\le C_F\alpha$; thus the orthogonal projection $I-A_b^\#(A_bA_b^\#)^{-1}A_b$ differs by $O_F(\alpha)$ from $I-a^*a/|a|^2$. Consequently

<a id="equation-large-forward-energy-in-the-harmonic-metric-a-diagonal-summand"></a>

$$
\Delta_0(u)=\alpha\bar b\,d_\perp^*
                         +O_F(\alpha s^n+\alpha^2) .
\tag{40.5.7}
$$

 All constants in this section may depend on the fixed row and center.

For $\beta_u(w)=(w-u)/(1-\bar u w)$,

$$
\partial_b\log P_u(w)=\frac{s\overline{\beta_u(w)}}{1-|u|^2},
 \qquad
 B y=\frac{s}{1-|u|^2}\frac{y-y(u)}{\beta_u} .
$$

 The second formula follows by compression, since multiplication by $\beta_u$ is isometric with range the kernel of evaluation at $u$. In particular

$$
[B,A_b]\Delta_0=\frac{s}{1-|u|^2}
         \frac{F_0(b,w)-F_0(b,u)}{\beta_u(w)}\,\Delta_0(u).
$$

 The numerator row difference equals $\alpha(w^n-u^n)(d+O_F(\alpha))$, by the integral of the derivative on a segment. Its scalar factor $(w^n-u^n)/\beta_u$ has squared norm $1-|u|^{2n}$. Since $d d_\perp^*=\|d_\perp^*\|^2>0$, [(40.5.7)](#equation-large-forward-energy-in-the-harmonic-metric-a-diagonal-summand) gives norm at least $c_F\alpha^2/(1-|u|^2)$ for the commutator term on $|b|\ge1/2$ for large $n$. The other term $(\partial A_b)\Delta_0$ costs $O_F(\alpha^2)$. On $r_0\le|b|\le s$ with $r_0<1$ fixed sufficiently close to one, $1-|u|^2\le2(1-|b|^2)$. As $A_bA_b^\#\le I$, [(40.5.6)](#equation-large-forward-energy-in-the-harmonic-metric-statement-2) gives

<a id="equation-large-forward-energy-in-the-harmonic-metric-a-diagonal-summand-2"></a>

$$
\int_{r_0\le|b|\le s}\ell\|LV_0\|_{H_b}^2dA_0
                    \ge c'_F\alpha^4\log n\longrightarrow\infty .
\tag{40.5.8}
$$

 Here $\int_{r_0^2}^{s^2}-\log t\,dt/(1-t)^2\gtrsim\log n$. This computation alone has $\|h_0\|=|a|\ge\delta$.

<a id="part-large-forward-energy-in-the-harmonic-realizing-the-sum-by-composition"></a>

#### (iii) Realizing the sum by composition

Fix one original regular test, a mass $0<\xi<1$ and then $n$ so large that [(40.5.8)](#equation-large-forward-energy-in-the-harmonic-metric-a-diagonal-summand-2) exceeds $2(D+1)/\xi$ and $|v_i|+2\alpha\le1/2$. Take real $r,t\uparrow1$ with $1-t=o(1-r)$ and put

$$
p(w)=(1+\beta_r(w))/2,\qquad
       \Phi(z,w)=(1-p(w))(z,w)+p(w)^2
                     \big[v+\alpha(z+\beta_t(w)^n)e_l\big].
$$

 This maps the closed bidisk into itself since $|1-p|^2+|p|^2\le1$ implies $|1-p|+|p|^2/2\le1$. Use the row $F'=F\circ\Phi$ and probability

$$
\mu'=(1-\xi)\mu+\xi(\mathrm{id},\beta_t^{-1})_*\mu_0 .
$$

 They have the prescribed gap, upper bound and marginal. In the original variables $p\to0$ off $w=1$; in the second variables $p(\beta_t^{-1}(w))\to1$ off $w=-1$, by the formula for composed real automorphisms. Thus in these two sets of variables the row converges to $F,F_0$, respectively, a.e. in $w$ uniformly in $z$ on the closed disk. The derivatives in the first variable converge on compact subdisks by Cauchy's formula.

To see [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center), prescribe the measure $(F'-E')\mu'=(1-\xi)(F-E_0)\mu$. On the two summands the error is the conditional average of $E_0+F'-F$ and $F'$ in their respective variables. By Jensen the conditional second norm is at most $\rho+o(1)+\sqrt\xi$, uniformly a.e. in $\zeta$, by the bounded density of the fixed original law and the stated uniform convergence in $z$ for a.e. $w$.

We justify passage of [(40.5.6)](#equation-large-forward-energy-in-the-harmonic-metric-statement-2) to the sum. Embed each mixed $H_b$ isometrically as the closed analytic graph of $f\mapsto(f,f\circ\beta_t^{-1})$ in the direct sum of the two fixed fiber spaces with weights $1-\xi,\xi$. Use the same convention on the full analytic closures on the torus. In either case the orthogonal graph projections converge strongly to the identity. Indeed for polynomial inputs $f,g$ take $(1-p)f+p(g\circ\beta_t)$, with the first variable unchanged. The two components converge by dominated convergence. Density and contractivity prove the assertion for all inputs. All such tests are in the analytic closures and both summand densities are fixed at this step.

In the direct sums the full multiplication operators and their adjoints converge strongly to the two limiting multiplications and their adjoints, by dominated convergence and compression of the ambient operators. On a fixed interior fiber the same is true for their first derivatives. Compressing to the graphs does not change the strong limits. In particular $h'$ converges to the sum vector $(h,h_0)$. At fixed $b$, $Y'(b)$ is obtained by taking the ambient field $F'^*-h'$ on the two summands, averaging conditionally in $z$ at fixed $w$ for the laws tilted by $P_b$, and projecting to the analytic fiber graph. This follows by pairing the Poisson integral of $GY$ with each analytic fiber test. The averaging maps are fixed bounded maps from the original ambient second norms at this $b$. Thus $Y'(b)$ converges to $(Y(b),Y_0(b))$. Likewise the mixed $B$ is the compression of the two fixed connections, by differentiating the Gram forms on fixed graph vectors. The inverses of $A_bA_b^\#$ on the graphs converge strongly after extending the positive operators by the identity off the graphs, by the common lower bound. These facts prove convergence in [(40.5.6)](#equation-large-forward-energy-in-the-harmonic-metric-statement-2) at every interior $b$.

Fatou on the fixed annulus of [(40.5.8)](#equation-large-forward-energy-in-the-harmonic-metric-a-diagonal-summand-2) gives liminf at least $\xi$ times that integral, so a sufficiently late finite choice gives energy there greater than $D+1$. There is no simultaneous limit of $n$ and the two automorphisms.

<a id="part-large-forward-energy-in-the-harmonic-regularization-and-scope"></a>

#### (iv) Regularization and scope

At this fixed choice approximate the continuous positive density by product Fejér convolution. The approximations preserve the first marginal, are positive trigonometric polynomials, and converge uniformly in relative error. Keep the annihilating measure $(F'-E')\mu'$ fixed, changing its density to define the new error. The conditional second norm changes by $o(1)$, by the uniform ratios and the bound on $F'$. On fixed ambient spaces the Gram forms converge in operator norm, as do their derivatives at each interior $b$. Weighted analytic projections converge in operator norm by the formula $(P M_\rho|_H)^{-1}P M_\rho$ on the unweighted spaces for a fixed positive lower bound, with $P$ the unweighted projection. The Poisson formula for $GY$ and [(40.5.6)](#equation-large-forward-energy-in-the-harmonic-metric-statement-2) give convergence at each interior $b$, so Fatou again preserves a strict bound $>D$. Let $\xi_j\downarrow0$ and take each approximation sufficiently late for error at most $\rho_j+2\sqrt{\xi_j}$. This proves [(40.5.5)](#equation-large-forward-energy-in-the-harmonic-metric-statement).

The example does not concern a bound after removal of small mass, a signed pairing, or the actual Wold integral in [(36.1.15)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-the-remaining-operator-derivative-and-a). A direct alternative is to apply Green in Wold coordinates to the component perpendicular to the pointwise Koszul range and test its coupling to $X'$, avoiding the norm of the entire derivative in [(40.5.6)](#equation-large-forward-energy-in-the-harmonic-metric-statement-2).

<a id="lemma-pathwise-coupled-energy-and-a-signed-koszul-identity"></a>

### Lemma 40.5.3. Pathwise coupled energy and a signed Koszul identity (conditional)

Conditional deductions at $S_z\le1$ from a hypothetical failing sequence. These estimates concern the Wold model, in contrast to [Proposition 40.5.2](#proposition-large-forward-energy-in-the-harmonic-metric).

<a id="part-pathwise-coupled-energy-and-a-signed-the-two-necessary-inequalities"></a>

#### (i) The two necessary inequalities

Use [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center)–[(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2) with regular probabilities of first marginal Haar. Retain the given $m,\delta$, the error row $E_0$ of conditional second norm at most $\rho\downarrow0$, the Wold vector $X$ of $1$, and the Wold symbol $A=A_F$. Put $x=\|X\|^2$. Take $C=1/c$ a uniform disk-algebra inverse bound at these parameters, so $AA^*\ge c^2 I$ everywhere. In [(40.5.9)](#equation-pathwise-coupled-energy-and-a-signed-koszul-the-two-necessary-inequalities) one may use any valid pointwise gap $c$ from [(36.1.15)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-the-remaining-operator-derivative-and-a). Use its exact discrepancy

$$
D=X^* A-P[X^* A]
$$

 where $P$ takes harmonic extension of the boundary values, and $\sup\|D\|=o(1)$.

Take planar Brownian motion $b_t$ from zero up to disk exit $T$, with generator $\partial\bar\partial$, and evaluate disk integrands at $b_t$. Thus expected occupation from zero is $\ell\,dA_0$, with $\ell=\log(1/|b|^2)$ and normalized area. For any path interval $I=[s,t]$, $t<T$, write

$$
R_I=\int_I\|X'\|^2 du,\qquad
 H_I=\int_I\|A'D^*\|^2 du,\qquad
 N_I=\int_I\|A'\|_{\rm op}^2 du .
$$

 Then $R_{[0,T)}\to1$ in second mean and

<a id="equation-pathwise-coupled-energy-and-a-signed-koszul-the-two-necessary-inequalities"></a>

$$
\boxed{\quad
    \sup_I \left(\tfrac{c^4}{4} R_I-H_I\right)_+
          \ \longrightarrow 0\quad\text{in probability}.
       \quad}
\tag{40.5.9}
$$

 The supremum includes intervals chosen with knowledge of the whole path. In particular the lower bound in [(36.1.15)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-the-remaining-operator-derivative-and-a) is required even after omission of any sequence of path sets of probability tending to zero. An upper bound strictly below $c^4/4$ for the full $H$ on a fixed positive fraction of paths would suffice to give a contradiction.

There is also a lower bound on the operator derivative which uses the **whole-row error** quantitatively. Set

$$
Y=A^*(AA^*)^{-1},\quad K=I-YA,\quad v=Y X,\qquad
 L(\zeta)u=\int (F-E_0)(\zeta,w)\,\widetilde u(\zeta,w)\,d\mu_\zeta(w)
 \quad(u\in W^m).
$$

 Here the tilde is the physical realization of a constant wandering vector. The row $L$ extends analytically with $L(0)=0$ by [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center), by density for wandering vectors. It need not equal the analytic part used in [Proposition 36.1.1](normal-actions-at-the-slice-threshold.md#proposition-frequency-projections-on-approximate-null-vectors). Write

$$
U=\rho^{-1}L K,\qquad
 B_I=\int_I\|\bar\partial U\|^2du,\qquad
 C_I=\int_I\|\bar\partial v\|^2du .
$$

 For every $\eta>0$ there exists a finite $M_\eta$ depending only on the class and $\eta$, such that on a tail, with probability at least $1-\eta$, simultaneously for all intervals,

<a id="equation-pathwise-coupled-energy-and-a-signed-koszul-the-two-necessary-inequalities-2"></a>

$$
\boxed{\quad
 R_I\le\eta+(2+\eta)\rho
                \sqrt{(M_\eta+B_I)(M_\eta+C_I)} .
 \quad}
\tag{40.5.10}
$$

 In particular

<a id="equation-pathwise-coupled-energy-and-a-signed-koszul-the-two-necessary-inequalities-3"></a>

$$
\sup_I\big(R_I-\rho(B_I+C_I)\big)_+\to0,\qquad
 \sup_I\big(\tfrac{c^4}{2}R_I-\rho N_I\big)_+\to0
\tag{40.5.11}
$$

 in probability. These do not assert that both factors in [(40.5.10)](#equation-pathwise-coupled-energy-and-a-signed-koszul-the-two-necessary-inequalities-2) must be large separately.

<a id="part-pathwise-coupled-energy-and-a-signed-path-conventions-and"></a>

#### (ii) Path conventions and [(40.5.9)](#equation-pathwise-coupled-energy-and-a-signed-koszul-the-two-necessary-inequalities)

Here $\|X\|\le1$, $x(0)=o(1)$, and $x(b_t)\to1$ at exit a.s. for each fixed test. Indeed $X$ is the Poisson extension of a boundary unit vector field and hence along the Brownian motion is its conditional expectation, converging to the value at the exit point by martingale convergence. By Itô,

$$
x(b_t)=x(0)+R_{[0,t]}+M_t^x .
$$

 The expected terminal quadratic variation of the martingale is $2\int\ell|X^*X'|^2dA_0=o(1)$ by [(24.4.21)](ordered-paths-and-singular-tests.md#equation-normalized-directions-and-the-boundary-distribution-of-a-normalization-estimate), taking the identity observation, or by [Proposition 24.4.3](ordered-paths-and-singular-tests.md#proposition-directional-energy-on-all-scales) with $X$ itself as the analytic direction. Thus $\sup_{t<T}|x(b_t)-R_{[0,t]}|\to0$ in second mean, including the asserted terminal result.

We use the following elementary martingale bound. Starting at a stopping time, if a real continuous local martingale increment $M$ has quadratic variation at most $a G$ for an increasing clock $G$ starting from zero, then

$$
\Pr\{\exists t:\ |M_t|>dG_t+q\}
                     \le 2\exp(-2dq/a)\qquad(d,q>0).
$$

 Apply the exponential supermartingale with parameters $\pm2d/a$. The zero-variation case is immediate. All uses can first be stopped on compact subdisks with bounded clocks, then exhausted. At a starting time equal to exit use zero increments.

In the notation of [Proposition 36.1.1](normal-actions-at-the-slice-threshold.md#proposition-frequency-projections-on-approximate-null-vectors) $h=P_+(A^*X)$ satisfies $\|h\|_2\le\rho$. Indeed test the adjoint against analytic columns in [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). Thus $\int_0^T\|h'\|^2du=o_{\mathbb P}(1)$ by the scalar Green formula summed over coordinates. Now

$$
\bar\partial D=X'^* A-h'^*,\qquad
 \partial\bar\partial D=X'^* A',\qquad
 G_I=\int_I(\|\partial D\|^2+\|\bar\partial D\|^2)du .
$$

 For a stopping start $s$ and all subsequent ends, Itô applied to $\|D\|^2$ gives increment

$$
G_I+2\Re\int_I X'^* A'D^*du + M_I,\qquad
            [M]_I\le 4\sup\|D\|^2 G_I .
$$

 For each fixed $d>0$, $|M_I|\le d(G_I+1)$ except on a set of probability tending to zero, simultaneously in the end. On the same intervals

$$
(1-d)G_I\le d+o(1)+2\sqrt{R_I H_I},\qquad
 \sqrt{G_I}\ge c\sqrt{R_I}-
                      \left(\int_0^T\|h'\|^2du\right)^{1/2}.
$$

 For $R_I$ bounded below by a fixed positive number, combine, use $R_{[0,T)}\le2$ with high probability, and let $d\downarrow0$. Smaller $R_I$ give at most the corresponding small additive error. For arbitrary starts take the first hit of each level of a fixed mesh in $[0,2]$ by $R_{[0,t]}$, using exit for absent levels. Unless the interval gain is at most the mesh, it contains a subinterval with the same end starting at such a hit and losing at most the mesh in $R$. All other clocks here are increasing. Use the finite union bound before decreasing the mesh. This proves [(40.5.9)](#equation-pathwise-coupled-energy-and-a-signed-koszul-the-two-necessary-inequalities), with no interchange between a sequence limit and an uncontrolled boundary integral.

<a id="part-pathwise-coupled-energy-and-a-signed-the-signed-identity"></a>

#### (iii) The signed identity

By conditional Cauchy–Schwarz, $\|L-X^* A\|\le\rho$ on the boundary, using the fiber isometries of the wandering space. In the disk $\|L-X^* A\|\le \rho+\sup\|D\|=o(1)$. There is a stronger bound for the part in the kernel:

<a id="equation-pathwise-coupled-energy-and-a-signed-koszul-the-signed-identity"></a>

$$
\|U\|\le C,\qquad \|v\|\le C,\qquad
             f=L v=x+o(1) \quad\text{uniformly}.
\tag{40.5.12}
$$

 Indeed let $J$ be the Wold multiplication by contraction with $F$ on the second exterior power, $J(e_i\wedge e_j)=F_i e_j-F_j e_i$. Its norm is at most one and $A J=0$. Thus the analytic row $LJ$ has supremum norm at most $\rho$. At each interior $b$, a disk inverse $g$ of $F(b,\cdot)$ gives a preimage $g\wedge y$ of every $y\in\ker A(b)$ at cost $C$, evaluating the multiplication symbols at $b$. This uses commutation and the contractive matrix calculus for the physical multipliers, including the exterior matrix. It proves $\|L K\|\le C\rho$, with no differentiability needed of the choice $g$. We may assume $\rho>0$ since exact zero contradicts an individual algebra inverse.

The identities

$$
\begin{aligned}
 \bar\partial v&=K A'^*(AA^*)^{-1}X,&
 \partial v&=Y(X'-A'v),\\
 \bar\partial U&=-U A'^*Y^*,&
 \partial U&=\rho^{-1}(L'-L Y A')K
 \end{aligned}
$$

 follow by differentiation. In particular $U\partial v=0$, and

<a id="equation-pathwise-coupled-energy-and-a-signed-koszul-the-signed-identity-2"></a>

$$
\boxed{\quad
 \partial\bar\partial f
       =\rho(\partial U\,\bar\partial v-
                     \bar\partial U\,\partial v).
 \quad}
\tag{40.5.13}
$$

 Use $\bar\partial f=\rho U\bar\partial v$, then differentiate $U\partial v=0$. Also

<a id="equation-pathwise-coupled-energy-and-a-signed-koszul-the-signed-identity-3"></a>

$$
\partial\bar\partial\|w\|^2
                 =\|\partial w\|^2-\|\bar\partial w\|^2,
                        \qquad w=U,\ v .
\tag{40.5.14}
$$

 For $v$, $v^*\bar\partial v=0$ since $\bar\partial v$ takes values in $\ker A$. For the row $U$, $(\bar\partial U)U^*=0$ since $Y^*U^*=0$. Differentiate these identities by $\partial$ to get the mixed terms of the norm formula. This verifies the matching signs independently of [(40.5.13)](#equation-pathwise-coupled-energy-and-a-signed-koszul-the-signed-identity-2).

<a id="part-pathwise-coupled-energy-and-a-signed-proof-of"></a>

#### (iv) Proof of [(40.5.10)](#equation-pathwise-coupled-energy-and-a-signed-koszul-the-two-necessary-inequalities-2)–[(40.5.11)](#equation-pathwise-coupled-energy-and-a-signed-koszul-the-two-necessary-inequalities-3)

Write $B_I^+,C_I^+$ for the clocks with $\partial$ in place of $\bar\partial$, and

$$
Z_I=\rho(\sqrt{B_I^+ C_I}+\sqrt{B_I C_I^+}).
$$

 From a stopping start $s$, stop as soon as $Z_{[s,t]}=2$, or at exit. Up to this stop, the drift of $\Re f-x$ has total variation at most $2+R_{[0,T)}$ by [(40.5.13)](#equation-pathwise-coupled-energy-and-a-signed-koszul-the-signed-identity-2) and Cauchy–Schwarz. The process has uniformly vanishing supremum by [(40.5.12)](#equation-pathwise-coupled-energy-and-a-signed-koszul-the-signed-identity). Itô on its square therefore bounds the expected quadratic variation of its martingale part by $o(1)(1+\mathbb E R_{[0,T)})=o(1)$, using compact localizations first. Doob's inequality gives

$$
R_I\le Z_I+o_{\mathbb P}(1)
$$

 simultaneously up to that stop. Afterwards it holds with high probability by monotonicity of $Z$ and $R_{[0,T)}\to1$.

For either bounded field $w$ of [(40.5.14)](#equation-pathwise-coupled-energy-and-a-signed-koszul-the-signed-identity-3), with clocks $Q^+,Q$ of its two derivatives, the quadratic variation in the squared norm formula is at most $4C^2(Q^++Q)$. The preceding exponential bound and [(40.5.14)](#equation-pathwise-coupled-energy-and-a-signed-koszul-the-signed-identity-3) yield, from the same start and simultaneously in the end,

$$
(1-d)Q^+\le(1+d)Q+C^2+q
$$

 except with probability at most $2\exp(-dq/(2C^2))$. Choose $d>0$ with $2\sqrt{(1+d)/(1-d)}\le2+\eta$, use a fixed $R$ mesh finer than $\eta/3$, and then choose $q$ so both bounds over the mesh fail with total probability below $\eta/2$. On a tail the preceding small errors and the bad event for total $R$ cost less than the remaining probability. Taking $M_\eta\ge(C^2+q)/(1-d)$ proves [(40.5.10)](#equation-pathwise-coupled-energy-and-a-signed-koszul-the-two-necessary-inequalities-2) by the subinterval argument. Arithmetic-geometric mean and $\rho M_\eta\to0$ at fixed $\eta$ give the first part of [(40.5.11)](#equation-pathwise-coupled-energy-and-a-signed-koszul-the-two-necessary-inequalities-3), since total $R\le2$ with high probability. The formulas of [Lemma 40.5.3(iii)](#part-pathwise-coupled-energy-and-a-signed-the-signed-identity) give $B_I,C_I\le C^4 N_I$, proving the second.

<a id="part-pathwise-coupled-energy-and-a-signed-what-remains"></a>

#### (v) What remains

The pathwise conclusions strengthen an expectation obstruction. For example, bounded $N$ on a nonvanishing fraction of paths contradicts [(40.5.11)](#equation-pathwise-coupled-energy-and-a-signed-koszul-the-two-necessary-inequalities-3), and even $N=o(1/\rho)$ there suffices. Neither follows from a bound on the derivative times a fixed analytic input. In the scalar padding of [Lemma 35.1.3](singular-counts-and-inverse-moments.md#lemma-coupled-energy-for-commuting-scalar-data) the conditional error for the constant entry stays bounded below. It cannot test the small factor in [(40.5.10)](#equation-pathwise-coupled-energy-and-a-signed-koszul-the-two-necessary-inequalities-2). For fixed multiplicity $d_0$ the elementary Hilbert–Schmidt Green bound $\mathbb E N\le d_0$ on a row contraction recovers impossibility and in fact requires $\rho d_0\ge c^4/2-o(1)$ if finite multiplicities vary and all hypotheses hold. The actual regular Wold space need not have finite multiplicity. One possibility is to bound the two directional clocks in [(40.5.10)](#equation-pathwise-coupled-energy-and-a-signed-koszul-the-two-necessary-inequalities-2) on a set of paths, allowing arbitrary operator derivative in directions orthogonal to the two selected inputs. No such bound is proved here.

---

[Previous · Localization and domination](localization-and-domination.md) | [Next · Tensor powers and ordered lifts](tensor-powers-and-ordered-lifts.md)
