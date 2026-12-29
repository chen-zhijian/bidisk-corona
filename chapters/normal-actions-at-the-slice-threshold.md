# Chapter 36. Normal actions at the slice threshold

[The bidisk corona problem](../README.md) · Volume VII. Spectral estimates and analytic operator calculus

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/spectral-estimates.html#chapter-normal-actions-at-the-slice-threshold) · [PDF](../books/spectral-estimates.pdf#page=258) · [LaTeX](../books/spectral-estimates.tex) · [Bibliography](../references.md)

A sequence on which the adjoint of the row tends to zero yields a limiting Hilbert space of singular vectors. A multiplier preserving this space can have a normal action under additional hypotheses. We ask which substitutions preserve normality and when an adjoint on that space can be represented by analytic multipliers. These are conditional statements about the spaces and actions in question.

- [§36.1 Scalar localization and frequency projections](#section-scalar-localization-and-frequency-projections)
- [§36.2 Normal actions and monomial substitutions](#section-normal-actions-and-monomial-substitutions)
- [§36.3 Partitions, physical points and adjoint translates](#section-partitions-physical-points-and-adjoint-translates)
- [§36.4 Normality for disk substitutions and analytic lifts](#section-normality-for-disk-substitutions-and-analytic-lifts)
- [§36.5 Sector boundaries and matrix adjoint lifts](#section-sector-boundaries-and-matrix-adjoint-lifts)

<a id="section-scalar-localization-and-frequency-projections"></a>

## 36.1. Scalar localization and frequency projections

Frequency projections and scalar localization use the non-strict slice estimate at the same row length and gap. The two-coordinate selection for pairs has a further nondegeneracy condition. Passing from a selected scalar value to a measure requires the transport estimate.

<a id="proposition-frequency-projections-on-approximate-null-vectors"></a>

### Proposition 36.1.1. Frequency projections on approximate null vectors (conditional)

All conclusions about failure in [Proposition 36.1.1(i)](#part-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests)–[Proposition 36.1.1(vii)](#part-frequency-projections-on-approximate-null-vectors-the-remaining-operator-derivative-and-a-quantitative-obstruction) are **conditional on** $S_z\le1$, with a fixed row length and bidisk gap. The proof extends [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center)–[(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2).

<a id="part-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests"></a>

#### (i) A wider class of tests

Write $\mathcal A=A(\mathbb D^2)$, and let $F\in\mathcal A^{1\times m}$, $\delta\le |F|\le1$ throughout the closed bidisk. Let $\mathcal H=\overline{\mathcal A}^{\,L^2(\sigma)}$ for a probability on the distinguished boundary. Initially suppose that $\sigma$ has density bounded above and below by positive constants, with no uniformity in these bounds. Select $p=z,w$ or $zw$. Let $U=M_p$, $T=U^*$ on $\mathcal H$, $W=\ker T$. The isometry is pure by equivalence with the product Hardy norm. Use the unitary Wold identification with $H^2(W)$. Write $x\leftrightarrow X,\ M_g\leftrightarrow A_g$, with $A_g\in H^\infty(\mathcal L(W))$, $\|A_g\|_\infty\le\|g\|_\infty$. Write $A=A_F$ for the row operator and set

$$
h=P_+(A^*X),\qquad L=X^*A-h^* .
$$

 Here $A^*X$ is taken on the circle. The row $L$ is analytic in $H^2$ with $L(0)=0$. Use $dm$ for normalized circle measure. We consider arbitrary sequences with

<a id="equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests"></a>

$$
\|x\|\le1,\qquad \|h\|_2=\|M_F^*x\|\longrightarrow0.
\tag{36.1.1}
$$

 The normalized case detects failure, by [Proposition 2.7.1](duality-and-the-slice-norm.md#proposition-nearly-singular-vectors) and the usual positive polynomial smoothing of a norming measure [§2.6(xvii)](duality-and-the-slice-norm.md#subsection-conditional-variance-and-the-half-radius-why-the-haar-hypothesis-is-available)–[§2.6(xviii)](duality-and-the-slice-norm.md#subsection-conditional-variance-and-the-half-radius-averaging-a-single-marginal). No marginal assumption or pointwise bound on the dual error is required.

Two inputs from [§2.7(iv)](duality-and-the-slice-norm.md#subsection-constant-disk-limits-a-small-residual-on-a-kernel-space)–[§2.7(ix)](duality-and-the-slice-norm.md#subsection-constant-disk-limits-a-single-octave) under $S_z\le1$ are used below. For $p=z,w$ the slice estimate follows by automorphisms. For $p=zw$ one first uses the single-octave conclusion for $z,w$ successively on shifted vectors and then [(2.7.18)](duality-and-the-slice-norm.md#equation-constant-disk-limits-no-loss-at-moving-centers), [Proposition 2.7.1](duality-and-the-slice-norm.md#proposition-nearly-singular-vectors). In particular, in case of failure,

1. for each $\varepsilon\in(0,1)$ there is $K_\varepsilon<\infty$ independent of $b\in\mathbb D,F,\sigma$ with

   <a id="equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2"></a>

   $$
   \begin{gathered}
   Q_b=F G_b,\quad \|G_b\|_\infty\le K_\varepsilon,\qquad 1-Q_b\in\beta_b(p)\mathcal A, \\
   \|Q_b-1/2\|_\infty\le1/2+\varepsilon, \quad \beta_b(v)=(v-b)/(1-\bar b v).
   \end{gathered}
   \tag{36.1.2}
   $$

    Indeed start with a residual $y\in\beta_b(p)\mathcal A$ of norm at most $s>1$ close to one. Replace $FG=1-y$ by $Q=(1-y)/(1-a y)$, $a=1-\sqrt{s-1}$. The image disk has real endpoints $(1-s)/(1-as)$ and $(1+s)/(1+as)$, tending respectively to 0 and 1. The column bound uses $1-as>0$ for $s$ sufficiently close to 1. For measurable choices on any circle of centers, write $1-Q_{b_0}=\beta_{b_0}(p)k$ and replace this by $\beta_b(p)k$ locally. Add $Y(\beta_{b_0}(p)-\beta_b(p))k$ to the column, where $FY=1$ is any individual algebra solution. Starting with strict slack, continuity and a finite partition on the circle suffice. If the full theorem holds, [(36.1.2)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) is immediate.

2. uniformly in [(36.1.1)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests) along the sequence, with $X(t)=\sum_{k\ge0}t^k X_k$,

   <a id="equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3"></a>

   $$
   \|X_0\|^2+\sup_{N\ge1}\sum_{N\le k<2N}\|X_k\|^2=o(1).
   \tag{36.1.3}
   $$

    Normalization on subsequences where the vector norms stay away from zero gives the bounded-vector version. The implication also follows from [(36.1.2)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) and [Lemma 2.7.2](duality-and-the-slice-norm.md#lemma-what-the-slice-estimate-forces).

Take $\varepsilon\downarrow0$ so slowly that $K_\varepsilon\|h\|_2=o(1)$. For several sequences use the same choices, with the maximum error.

<a id="part-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar-hypothesis"></a>

#### (ii) A projection estimate without a Haar hypothesis

For $b\in\mathbb D$ put $\mathbb E_b f=\int P_b f\,dm$, $m_b=\mathbb E_b\|X\|^2,\ n_b=\mathbb E_b\|h\|^2,\ d_b=\|X(b)\|^2$. In integrals on $\mathbb T^2$ use $P_b=P_b(p)$. For constant $v\in W$ let $\widetilde v\in\mathcal H$ be the corresponding wandering function. The boundary fiber pairing in the Wold model agrees with the physical pairing pushed to the $p$-circle. Indeed testing against every power $p^k,\ k\in\mathbb Z$, gives the same answer by shifting one factor or the other. This applies to arbitrary pairs in $\mathcal H$. For example $\int P_b|x|^2\,d\sigma=m_b$.

In this section suppress the subscript on $Q_b,G_b$, write $B=A_Q,\ L_Q=L A_G,\ K=K_\varepsilon,\ e=2\varepsilon$, and put

$$
a=\int P_b Q|x|^2\,d\sigma,\qquad J=\int P_b |Q|^2 |x|^2\,d\sigma .
$$

 By [(36.1.2)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2), $B(b)=I$, and both $Q$ and $1-Q$ satisfy $|q|^2\le\Re q+e$. Thus

$$
d_b\le J\le\Re a+e m_b,\quad
 |a-L_Q(b)X(b)|\le K\sqrt{m_b n_b},\quad
 \|L_Q(b)\|\le \sqrt{J}+K\sqrt{n_b}.
$$

 For the last bound use the conditional Cauchy inequality for $X^* B$ applied to constant unit vectors, whose conditional squared norms are one, then Poisson averaging. For the preceding bound apply the Poisson formula to $L_Q X\in H^1$, using $X^*B=L_Q+h^*A_G$ on the circle. Consequently

<a id="equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar"></a>

$$
\begin{aligned}
 \mathbb E_b\|B X-X(b)\|^2=J-d_b
   &\le 2 e m_b+4K\sqrt{m_b n_b},\\
 \|L_Q(b)-X(b)^*\|^2
   &\le 2 e m_b+C K\sqrt{m_b n_b}+K^2 n_b.
\end{aligned}
\tag{36.1.4}
$$

 Use $2\sqrt{Jd_b}\le J+d_b$ for the first inequality and expand the second square, using $J\le4m_b$.

For $a_2=\int P_b Q^2 |x|^2\,d\sigma$ one also has $|a_2-a|\le3K\sqrt{m_b n_b}$ by applying the same Poisson formula to $L_Q B X$. Since $J-\Re a_2$ is twice the integral of $(\Im Q)^2$, the integral of $(\Im Q)^2$ is at most $C(e m_b+K\sqrt{m_b n_b})$. For $s=\Re Q$, $\operatorname{dist}(s,\{0,1\})^2\le |s(1-s)|$, $s(1-s)\ge-e$, and $\Re a-J\le 2K\sqrt{m_b n_b}$ by $d_b\le J$. It follows that, writing $q_b=\mathbf1_{\{\Re Q_b\ge1/2\}}$,

<a id="equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar-2"></a>

$$
\int P_b |Q_b-q_b|^2 |x|^2\,d\sigma
              \le C(e m_b+K\sqrt{m_b n_b}).
\tag{36.1.5}
$$

For every $g\in\mathcal A$ of norm at most one and constant unit $v\in W$, $\mathbb E_b\|(I-B)v\|^2\le e$ follows from the same scalar disk bound and $B(b)=I$. Commuting $A_g$ with $B$ in the pairing gives

<a id="equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar-3"></a>

$$
\|\mathbb E_b[X^* A_g]-X(b)^* A_g(b)\|
 \le \sqrt{e m_b}+K\sqrt{n_b}+\|L_Q(b)-X(b)^*\|.
\tag{36.1.6}
$$

 In particular for each radius $r<1$ the angular integrals of the left sides of [(36.1.4)](#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar), [(36.1.5)](#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar-2) and of the **square** in [(36.1.6)](#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar-3) tend to zero uniformly in $r$. This uses $\int m_{r\eta}\,dm(\eta)=\|X\|_2^2$, $\int n_{r\eta}\,dm(\eta)=\|h\|_2^2$. It also permits any one $g$ at each center. No sum over radial scales is asserted at this stage.

<a id="part-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-radii-identity"></a>

#### (iii) A maximal estimate and an all-radii identity

The useful improvement over [(36.1.6)](#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar-3) is to estimate its last term **without** a conditional second moment. Put

$$
u_b=(\mathbb E_b\|X\|^{3/2})^{2/3},\qquad v_b=\mathbb E_b\|h\| .
$$

 If $v$ is a constant unit vector, then $\mathbb E_b\|(I-B)v\|^2\le e$ and $\|I-B\|\le 2$ a.e., so $(\mathbb E_b\|(I-B)v\|^3)^{1/3}\le(2e)^{1/3}$. Pair $L_Q(b)-X(b)^*=\mathbb E_b[X^*(B-I)-h^* A_G]$ against $v$ and apply Hölder. For an algebra row $g$ of arbitrary finite length $d$ and norm at most one, write

$$
D_g(b)= X(b)^* A_g(b)-\mathbb E_b[X^* A_g].
$$

 Commutation gives the same estimate for the replacement of $A_g$ by $B A_g=A_g B^{\oplus d}$ on constant unit vectors of $W^d$. Indeed the sum of the bounds for the squared norms is still $e$. The remaining term involves $h^* A_G A_g$, of norm at most $K\|h\|$. This proves

<a id="equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all"></a>

$$
\boxed{\ \|D_g(b)\|\le 2(2e)^{1/3} u_b+2K v_b .\ }
\tag{36.1.7}
$$

 The right side is independent of $d,g$. Its nontangential maximal function has $L^2(dm)$ norm $o(1)$, by the maximal inequalities in $L^{4/3}$ and $L^2$ applied respectively to $\|X\|^{3/2}$ and $\|h\|$. All the estimates through [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) use [(36.1.2)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2), not [(36.1.3)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3).

Use $\partial=\partial/\partial b,\ \bar\partial=\partial/\partial\bar b$, $dA=dx\,dy/\pi,\ \ell(b)=\log(1/|b|^2)$. Let $a$ be **any** scalar disk algebra row of any finite length with $\|a\|_\infty\le1$. For $g=a(p)$ one has $A_g=a\otimes I_W$. With $D=D_g,\ Y=P_+(A_g^* X)$,

$$
\bar\partial D=X'^* A_g-Y'^*,\qquad
     \partial\bar\partial D=X'^* A_g'.
$$

 The cross term has small integral. In fact

<a id="equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-2"></a>

$$
\int_{\mathbb D}\ell\,
       |\langle \partial\bar\partial D,D\rangle|\,dA
 \le \left(\int\ell\|X'\|^2dA\right)^{1/2}
      \left(\int\ell |a'|^2\|D\|^2dA\right)^{1/2}=o(1).
\tag{36.1.8}
$$

 Here $\ell |a'|^2 dA$ is a Carleson measure with absolute constant. For a scalar analytic $f\in H^2$, use $a'f=(af)'-af'$ and the Green identity for $af,f$ to get the embedding bound $4\|f\|_2^2$. Testing on normalized kernels gives the box estimate. The embedding for a continuous function $D$ with nontangential maximal function in $L^2$ follows by covering each level set by tents over the boundary maximal level set, or directly by using the scalar analytic outer majorant of its maximal function. The derivative of $a$ here has the Euclidean norm, independently of length.

Apply Green on $|b|<R<1$ to $\|D\|^2$ with $\ell_R=\log(R^2/|b|^2)$. This gives

$$
\int_{|b|<R}\ell_R
   (\|\partial D\|^2+\|\bar\partial D\|^2+
             2\Re\langle\partial\bar\partial D,D\rangle)\,dA
      =\int\|D(R\eta)\|^2dm(\eta)-\|D(0)\|^2 .
$$

 For each individual test $D(R\cdot)\to0$ in $L^2$ by Hardy convergence, first for the two factors and then for the harmonic extension. One can also just bound the right side by [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all), uniformly in $R$. Use [(36.1.8)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-2), $0\le\ell_R\le\ell$, and monotone convergence for the first two terms. We obtain

<a id="equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3"></a>

$$
\boxed{\quad \int\ell(\|\partial D\|^2+\|\bar\partial D\|^2)dA=o(1),
 \qquad
 \|Y(0)\|^2+\int\ell\|Y'-A_g^* X'\|^2 dA=o(1).\quad}
\tag{36.1.9}
$$

 The constant term follows from $Y(0)^*=\mathbb E_0[X^*A_g]$, [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) and $\|X(0)\|\to0$. In particular

<a id="equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4"></a>

$$
\|M_{a(p)}^*x\|^2
        =\int_{\mathbb D}|a(b)|^2\ell(b)\|X'(b)\|^2dA(b)+o(1).
\tag{36.1.10}
$$

 The errors in [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all)–[(36.1.10)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4) are uniform over the unit balls indicated above, including rows varying with the sequence. No hypothesis on the area of an image or of a set of constant limits enters.

<a id="part-frequency-projections-on-approximate-null-vectors-consequence-for"></a>

#### (iv) Consequence for [Theorem 2.7.4](duality-and-the-slice-norm.md#theorem-a-sharp-coefficient-cost)

Under failure and $S_z\le1$ that theorem's coefficient formula $\mathcal S(\{a(p):a\in\mathscr F\})=1/r_*$ holds **without** its zero-planar-area hypotheses. Here $\mathscr F$ is any nonempty family of disk algebra rows of one fixed length and norm at most one, and $r_*$ is the least Euclidean norm of a constant local uniform limit of $a_j\circ\phi_j$ under disk automorphisms. Use $1/0=+\infty$.

Indeed the lower bound in [§2.7(xii)](duality-and-the-slice-norm.md#subsection-constant-disk-limits-putting-the-bad-row-back) is unchanged. The argument of [§2.7(xiii)](duality-and-the-slice-norm.md#subsection-constant-disk-limits-seeing-only-constant-limits) localizes $\ell\|X'\|^2dA$ to the inverse image of any fixed neighborhood of the simultaneous constant limits. Briefly, outside this neighborhood a fixed hyperbolic disk about the point must carry a definite integral of $|a_j'|^2dA$, by normal families after recentering. Choosing one point per bad Whitney box, bounded overlap of these fixed enlargements and the Carleson estimate for $(1-|b|^2)|a_j'|^2dA$ imply the packing condition in [(2.7.12)](duality-and-the-slice-norm.md#equation-constant-disk-limits-what-the-slice-estimate-forces). The energy on the union tends to zero by [Lemma 2.7.2](duality-and-the-slice-norm.md#lemma-what-the-slice-estimate-forces). For unit vectors the total energy tends to one. Now [(36.1.10)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4) gives the required lower bound $r_*^2-o(1)$ for the squared adjoint norm, by taking fixed neighborhoods and then shrinking them.

For clarity, the regular measures used here suffice in the upper-bound argument of [Proposition 2.7.1](duality-and-the-slice-norm.md#proposition-nearly-singular-vectors). Having proved its [(2.7.5)](duality-and-the-slice-norm.md#equation-constant-disk-limits-nearly-singular-vectors-3) for all regular measures, first deduce [(2.7.6)](duality-and-the-slice-norm.md#equation-constant-disk-limits-recovering-the-uniform-norm) for those measures exactly as there. For arbitrary probability $\sigma$ convolve with positive polynomial approximate identities on $\mathbb T^2$. Fix the two rows and the two costs at this step. Pick exact algebra columns of squared cost at most $1+o(1)$ in the smoothed probabilities. By averaging, there are rotations tending to the identity at which the rotated columns have the same upper bound in $L^2(\sigma)$, since the kernel mass of suitably slowly shrinking neighborhoods tends to one. The rotated rows converge uniformly to the originals. Correct the resulting $o(1)$ error in $L^2(\sigma)$ by multiplying it by any fixed algebra inverse of $F$. This gives [(2.7.6)](duality-and-the-slice-norm.md#equation-constant-disk-limits-recovering-the-uniform-norm) for $\sigma$. The separation in [§2.7](duality-and-the-slice-norm.md#section-constant-disk-limits) now applies.

This removes one restriction from a conditional formula. Both failure and $S_z\le1$ remain hypotheses for the formula as stated.

<a id="part-frequency-projections-on-approximate-null-vectors-the-projections-in-physical-space"></a>

#### (v) The projections in physical space

Write $P_N=I-U^N T^N$, the Wold projection on degrees $<N$. For any moving $N\ge1$ there are measurable sets $E_N$ such that

<a id="equation-frequency-projections-on-approximate-null-vectors-the-projections-in-physical-space"></a>

$$
\|P_N x-\mathbf1_{E_N}x\|_{L^2(\sigma)}=o(1) .
\tag{36.1.11}
$$

 They can be used simultaneously on any fixed finite list satisfying [(36.1.1)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests) for the same data, by the choice of [(36.1.2)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2). In particular, $T^N x=\bar p^N\mathbf1_{E_N^c}x+o(1)$ in physical $L^2$.

To see this put $r=\exp(-1/N)$ and $b=r\eta$. Direct integration gives

$$
\int_{\mathbb T}\int_{\mathbb T^2} P_b(p)
     |P_N x-\widetilde {X(b)}|^2\,d\sigma\,dm(\eta)
   =\sum_{k<N}(1-r^{2k})\|X_k\|^2+\sum_{k\ge N}r^{2k}\|X_k\|^2=o(1).
$$

 In the cross term use $\int P_{r\eta}(p)\widetilde{X(r\eta)}dm(\eta) =\sum r^{2k}p^k\widetilde {X_k}$. For the little-oh, first cut at $cN,CN$ for $0<c<1<C$. The middle range costs $o(1)$ by [(36.1.3)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3) for fixed $c,C$. The outside costs at most $2c+\exp(-2C)$. Now [(36.1.4)](#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar), [(36.1.5)](#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar-2) give the same integrated $o(1)$ bound with $q_b x$ in place of $\widetilde {X(b)}$. At each physical point take the majority value of $q_{r\eta}$ with probability $P_{r\eta}(p)dm(\eta)$. The squared error for this choice is at most twice its average, proving [(36.1.11)](#equation-frequency-projections-on-approximate-null-vectors-the-projections-in-physical-space). This argument is uniform in the location of the cutoff. It does not sum errors over an unbounded number of cutoffs.

<a id="part-frequency-projections-on-approximate-null-vectors-movement-in-a-tail"></a>

#### (vi) Movement in a tail

If $k\le C N$ with $C$ fixed, then

<a id="equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail"></a>

$$
U^k T^N x\quad\hbox{also satisfies (36.1.1).}
\tag{36.1.12}
$$

 Set $t=T^N x$, which satisfies [(36.1.1)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests) by adjoint commutation. The first $C N$ coefficients of its Wold function have total squared norm $o(1)$ by [(36.1.3)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3) for $x$. Its value at $r\eta$ therefore tends to zero in angular $L^2$, by first taking an arbitrarily large fixed multiple of $N$. For any algebra row $g$ of norm at most one, [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) then gives

<a id="equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail-2"></a>

$$
\sum_{|j|\le C N}
       \|\widehat{A_g^* t}(j)\|^2=o(1),
\tag{36.1.13}
$$

 where $t$ stands for its Wold function in this formula. Indeed the Poisson integral at radius $r$ multiplies these coefficients by at least $e^{-C}$. Taking $g=F$, the nonnegative coefficients already have norm $o(1)$ by [(36.1.1)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests). Multiplication by the circle coordinate to power $k$ can move only the indicated negative coefficients into the nonnegative range. This proves [(36.1.12)](#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail) in full.

Thus $U^N T^N x$ and $P_N x$ satisfy [(36.1.1)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests). Moreover

<a id="equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail-3"></a>

$$
\sup_{\|g\|_\infty\le1}
        \|M_g^* P_N x-P_N^{\oplus d} M_g^* x\|=o(1)
\tag{36.1.14}
$$

 for arbitrary finite rows. The low subspace is invariant under the adjoint, and the contribution from $U^N t$ to the low subspace is $o(1)$ by [(36.1.13)](#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail-2). For any fixed list of moving powers, the associated tail projections for $z,w,zw$ consequently act as commuting projections on the limiting null space. Indeed [(36.1.11)](#equation-frequency-projections-on-approximate-null-vectors-the-projections-in-physical-space) can be applied on a common list including the projected vectors. Alternatively the initial projection $U^N T^N$ commutes there with all scalar multiplier adjoints by [(36.1.14)](#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail-3), and $T^N$ acts as a unitary on its range. The inverse there is $U^N$, by [(36.1.12)](#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail) with $k=2N$ and [(36.1.3)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3) for the extra octave.

<a id="part-frequency-projections-on-approximate-null-vectors-the-remaining-operator-derivative-and-a-quantitative-obstruction"></a>

#### (vii) The remaining operator derivative and a quantitative obstruction

For $g=F$ the harmonic extension in [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) equals $L+h^*$ in the disk. Let $D=D_F$. The pointwise operator gap $\|A(b)^*v\|\ge c_\delta\|v\|$ holds for $p=z,w$ by the one-variable corona theorem on the other coordinate and contractive functional calculus at $b$. Indeed the other coordinate becomes a contraction there, and the frozen inverse can be chosen in the disk algebra. For $p=zw$ the corresponding assertion uses the annulus and extension arguments of [§7.2(xv)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-extending-an-annulus-with-an-absolute-bound)–[§7.2(xvi)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-solving-on-each-fiber). Use either coordinate if that additional input is to be avoided.

Let $\|x\|=1$ in [(36.1.1)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests). Then $\bar\partial D=X'^* A-h'^*$ and $\partial\bar\partial D=X'^* A'$. In particular

$$
\left(\int\ell\|\bar\partial D\|^2dA\right)^{1/2}
            \ge c_\delta\sqrt{1-\|X(0)\|^2}-\|h\|_2.
$$

 The finite-radius Green calculation of [Proposition 36.1.1(iii)](#part-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-radii-identity) now gives the necessary condition

<a id="equation-frequency-projections-on-approximate-null-vectors-the-remaining-operator-derivative-and-a"></a>

$$
\liminf \int_{\mathbb D}\ell\,\|A'(b)D(b)^*\|^2\,dA(b)
                                    \ \ge\ c_\delta^4/4 .
\tag{36.1.15}
$$

 Indeed the mixed term is at most twice the square root of this integral by Cauchy–Schwarz and the energy bound for $X$. If the integral is infinite the lower estimate is automatic. Otherwise the mixed term is absolutely integrable and one can pass to the outer circle for that test. Thus a uniform bound strictly below $c_\delta^4/4$ on this coupled integral would exclude failure under $S_z\le1$. The scalar bound [(36.1.8)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-2) would carry over if the measures $\ell\|A'\|_{\rm op}^2dA$ had bounded Carleson norms. In finite multiplicity $d_0=\dim W$, a bound $4d_0$ for the scalar embedding constant follows by estimating the Hilbert–Schmidt norm and applying the product rule to each row of $A$ times the scalar test function. It is not uniform in $d_0$. In the regular measures above $W$ is usually infinite dimensional.

<a id="part-frequency-projections-on-approximate-null-vectors-a-matrix-test-that-prevents-one-simplification"></a>

#### (viii) A matrix test that prevents one simplification

Even a uniform $o(1)$ bound on the whole disk for $D$, together with the pointwise operator gap and an $o(1)$ Hardy error, would not suffice for general matrix rows. The following example has no scalar bidisk realization of its two entries in the same analytic multiplier model, because they do not commute.

For $1\le j\le n$ let $N_j=2^j$, $R(t)=\operatorname{diag}(t^{N_j})$, $S(t)e_j=t^{N_j}e_{j+1}$ for $j<n$, and $S(t)e_n=0$. Set

$$
A(t)=5^{-1/2}[I-S(t),R(t)^2],\qquad
 X(t)=n^{-1/2}(t^{N_1},\ldots,t^{N_n})^{\mathsf T}.
$$

 The operator norm is at most one. For unit $v$, $\|S^*v\|^2\le\sum_j |t|^{N_j}|v_j|^2 \le\|R^{*2}v\|^{1/2}$ by Hölder. If $\|(I-S)^*v\|<1/2$, then $\|S^*v\|>1/2$ and $\|R^{*2}v\|\ge1/16$. Thus $A A^*\ge (16\sqrt5)^{-2}I$ throughout. The boundary vector $A^*X$ is

$$
(5n)^{-1/2}\big(t^{N_n}e_n,(\bar t^{N_j})_{j=1}^n\big)
$$

 in its two blocks, so $\|P_+(A^*X)\|_2=(5n)^{-1/2}$. At $t=r\eta$, the difference between $A(t)^*X(t)$ and its boundary Poisson extension has coordinates, apart from the factor $(5n)^{-1/2}$,

$$
t^{N_j}(1-r^{2N_j})\quad(j<n),\quad 0,\qquad
    \bar t^{N_j}(r^{2N_j}-1)\quad(j\le n).
$$

 The sum of the squared moduli before normalization is bounded by an absolute constant by splitting at $N_j\log(1/r)=1$ and summing geometrically on each side. Thus $\|D\|_\infty=O(n^{-1/2})$. Yet the energy of $X$ is exactly one. This example tests only the unstructured operator argument for [(36.1.15)](#equation-frequency-projections-on-approximate-null-vectors-the-remaining-operator-derivative-and-a). It neither satisfies [(36.1.2)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) as a scalar commutative model nor contradicts the bidisk conjecture.

<a id="proposition-scalar-localization-on-the-limiting-null-space"></a>

### Proposition 36.1.2. Scalar localization on the limiting null space (conditional)

Notation, [(36.1.1)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests)–[(36.1.15)](#equation-frequency-projections-on-approximate-null-vectors-the-remaining-operator-derivative-and-a) and references are from [Proposition 36.1.1](#proposition-frequency-projections-on-approximate-null-vectors). Assume throughout that $S_z\le1$ for the indicated length and gap. The consequences for a nonzero limiting null space are conditional on failure.

<a id="part-scalar-localization-on-the-limiting-null-a-commutation-estimate"></a>

#### (i) A commutation estimate

Fix $p=z,w$ or $zw$ and work in its Wold model, with a sequence [(36.1.1)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests). Let $g$ be any scalar bidisk algebra function of norm at most one. Write $A=A_g,\ Y=M_g^*X,\ D=D_g$ in the model. Then $Y$ satisfies [(36.1.1)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests) by adjoint commutation. The map $J X=(X(0),X')$ is unitary onto $W$ plus the analytic subspace of $L^2(\ell\,dA;W)$, where $\ell(b)=\log(1/|b|^2)$. Write $\Pi$ for its analytic projection in the second component.

Suppose $\theta$ is smooth in the open disk, $|\theta|\le1$. Use the dyadic Whitney boxes of [§2.7(vi)](duality-and-the-slice-norm.md#subsection-constant-disk-limits-what-the-slice-estimate-forces), or their angular subdivisions by fixed factors. Suppose that

<a id="equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate"></a>

$$
(1-|b|)|\nabla\theta(b)|\le C,\qquad
 \{\text{boxes meeting }\operatorname{supp}\nabla\theta\}
            \text{ have packing constant }\le C.
\tag{36.1.16}
$$

 A fixed inner disk is immaterial, with the same derivative bound there. These bounds may depend on a fixed tolerance but must be independent of the sequence. The function $\theta$ may vary. Write

$$
V_\theta X=J^{-1}(0,\Pi(\theta X')) .
$$

 Then, uniformly for the above $g,\theta$,

<a id="equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-2"></a>

$$
\|M_g^* V_\theta X-V_\theta M_g^* X\|=o(1).
\tag{36.1.17}
$$

 In particular $V_\theta X$ satisfies [(36.1.1)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests), by applying [(36.1.17)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-2) to all entries of the fixed-length row $F$.

To prove [(36.1.17)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-2), use a unit test function $f\in H^2(W)$. The pairing of the left difference against $f$, in row-times-column order, is

<a id="equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-3"></a>

$$
\int_{\mathbb D}\ell\,\bar\theta
       (X'^*(Af)'-Y'^* f')\,dA
   =\int_{\mathbb D}\ell\,\bar\theta\,
             \partial\big((\bar\partial D) f\big)dA,
\tag{36.1.18}
$$

 since $\bar\partial D=X'^*A-Y'^*$. The left integrand without $\bar\theta$ is absolutely integrable by Green and Cauchy–Schwarz. First compute on $|b|<R$ using $\ell_R=\log(R^2/|b|^2)$. Integrating $\partial$ by parts, the outer boundary vanishes. At zero excise a disk and use $r|\log r|\to0$. There are two terms,

<a id="equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-4"></a>

$$
-\int\ell_R(\partial\bar\theta)(\bar\partial D)f\,dA,\qquad
        \int\frac{\bar\theta}{b}(\bar\partial D)f\,dA .
\tag{36.1.19}
$$

 On $|b|\ge1/2$ the first is bounded in modulus by

$$
C_1 \left(\int_{\operatorname{supp}\nabla\theta}
           \ell(\|X'\|^2+\|Y'\|^2)dA\right)^{1/2}
      \left(\int |\nabla\theta|\,\|f\|^2dA\right)^{1/2}=o(1).
$$

 Here $\ell_R|\nabla\theta|\le C_1$ there, and $|\nabla\theta|dA$ has bounded Carleson norm by [(36.1.16)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate). Use [Lemma 2.7.2](duality-and-the-slice-norm.md#lemma-what-the-slice-estimate-forces) on both singular vectors. The compact disk costs $o(1)$ by [(36.1.3)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3), the uniform bound on $f$ on compact subsets, and integrability of $\ell$.

Integrate the second term by parts in $\bar\partial$. The center term is bounded by $\|D(0)\|\|f(0)\|$. The outer boundary term tends to zero for each test as $R\uparrow1$ by $\|D(R\cdot)\|_2\to0$ and the bound on $f$. The remaining integral is bounded by

$$
\int_{\mathbb D}
              \frac{|\nabla\theta|}{|b|}\|D\|\,\|f\|dA=o(1).
$$

 Indeed use [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) on a compact disk, and off it use the Carleson embedding for the maximal norm of $D$ and the Hardy norm of $f$. The resulting bound is uniform after taking the radius limit for each test. This proves [(36.1.17)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-2).

<a id="part-scalar-localization-on-the-limiting-null-from-the-projected-derivative-to-a-multiplication-operator"></a>

#### (ii) From the projected derivative to a multiplication operator

For the same $\theta$,

<a id="equation-scalar-localization-on-the-limiting-null-space-from-the-projected-derivative-to-a"></a>

$$
J V_\theta X=(0,\theta X')+o(1)
\tag{36.1.20}
$$

 in the full weighted space. In fact the kernel of $\Pi$ is $(1+b\bar t)/(1-b\bar t)^3$. The absolute kernel restricted to pseudohyperbolic distances larger than $r$ has norm tending to zero as $r\uparrow1$, by the weighted Schur test in [§2.7(xvi)](duality-and-the-slice-norm.md#subsection-constant-disk-limits-an-integrable-kernel-tail). On the rest, $\theta(t)\ne\theta(b)$ implies that $t$ lies in a fixed hyperbolic enlargement of the boxes in [(36.1.16)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate). For fixed $r$ such enlargements are covered by boxes of bounded packing constant depending on $r,C$, since their sizes are comparable and each has boundedly many neighbors. Apply [Lemma 2.7.2](duality-and-the-slice-norm.md#lemma-what-the-slice-estimate-forces) on those inputs to the kernel with the additional factor $\theta(t)-\theta(b)$. First let the sequence index tend to infinity and only then let $r\uparrow1$. This proves [(36.1.20)](#equation-scalar-localization-on-the-limiting-null-space-from-the-projected-derivative-to-a).

The same conclusions hold for **any** bounded scalar disk analytic $a$ of norm at most one used as $\theta$, or its conjugate, uniformly in $a$. For fixed tolerance use [§30.3(vi)](cyclic-and-branched-covers.md#subsection-uniform-matrix-inverses-on-branched-covers-a-partition-for-a-bounded-analytic-function) to approximate $a$ uniformly by $\sum c_i\theta_i$, $|c_i|\le1$, by choosing a value of $a$ from each support. To see the packing in [(36.1.16)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate) for these smooth approximants, use the actual construction there. The changed boxes of the dyadic labeling occur in the exceptional family or on thickened edges of stopping rectangles. For a stop of length $l$, boxes along its bottom-to-top vertical edges have total length at most $C l$ by a geometric sum. Those meeting the horizontal edge cost $C l$. For a testing arc of width $b$, sum this estimate over the stops of length at most a fixed multiple of $b$ in a fixed enlargement. The larger stops have vertical boundary points on a common dyadic grid of spacing comparable to $b$, so within the enlargement only boundedly many such vertical lines are counted. Exceptional boxes and their fixed subdivisions have the packing proved in [§30.3](cyclic-and-branched-covers.md#section-uniform-matrix-inverses-on-branched-covers). The smooth approximation therefore has [(36.1.16)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate) for fixed tolerance. The errors introduced in [(36.1.17)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-2) and [(36.1.20)](#equation-scalar-localization-on-the-limiting-null-space-from-the-projected-derivative-to-a) are bounded by a constant times that tolerance, which can now decrease to zero.

<a id="part-scalar-localization-on-the-limiting-null-normality"></a>

#### (iii) Normality

Take a free ultraproduct of the test spaces, and let $\mathcal K=\ker (M_{F_j}^*)_{\mathcal U}$ be the closed subspace of classes with adjoint errors tending to zero along the ultrafilter. The preceding estimates pass to this setting by their sequential uniformity, or by extracting violating subsequences. On $\mathcal K$, the operators

$$
\pi(g)=(M_{g_j}^*)_{\mathcal U}|_{\mathcal K}
$$

 for bounded bidisk scalar algebra sequences commute and form a conjugate-linear unital representation. For each sequence $a_j$ in the disk algebra unit ball, **$\pi(a(p))$ is normal**, and its adjoint commutes with every $\pi(g)$. Indeed [(36.1.9)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3) identifies it under $J$ with multiplication by $\bar a$ on the derivative image of $\mathcal K$. By [(36.1.17)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-2), [(36.1.20)](#equation-scalar-localization-on-the-limiting-null-space-from-the-projected-derivative-to-a) this image is also invariant under multiplication by $a$. Thus the image reduces this normal multiplication operator. Equations [(36.1.17)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-2) and [(36.1.20)](#equation-scalar-localization-on-the-limiting-null-space-from-the-projected-derivative-to-a) give the commutation for the adjoint as well. These statements hold simultaneously for all three coordinates $p=z,w,zw$.

Consequently the $C^*$-algebra on $\mathcal K$ generated by all the disk actions for these three choices is commutative and lies in the center of the $C^*$-algebra generated by the bidisk actions. For a more general $\theta$ in [(36.1.16)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate), [(36.1.17)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-2) and [(36.1.20)](#equation-scalar-localization-on-the-limiting-null-space-from-the-projected-derivative-to-a) show that $V_\theta$ acts on $\mathcal K$ by pointwise multiplication in the indicated derivative model, and it and its adjoint commute with all the analytic actions. This by itself does not put $V_\theta$ in the generated algebra for an arbitrary nonanalytic $\theta$.

The conclusion about disk sequences is stronger than normality of fixed coordinate powers. It still leaves a gap for a general sequence of bounded bidisk functions. No uniform approximation of that unit ball by a bounded number of separated products is implicit here.

<a id="part-scalar-localization-on-the-limiting-null-a-one-coordinate-degree-bound-on-a-moving-tail"></a>

#### (iv) A one-coordinate degree bound on a moving tail

For a sequence $N_j\ge1$, abbreviate $N=N_j$ and use $p=z$. Write $E_N$ for the operator $U^N T^N|_{\mathcal K}$ in the ultraproduct, as distinct from a measurable set in [(36.1.11)](#equation-frequency-projections-on-approximate-null-vectors-the-projections-in-physical-space). By [(36.1.12)](#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail)–[(36.1.14)](#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail-3) this is a central orthogonal projection, equal to $\pi(z^N)^*\pi(z^N)$, and $E_{kN}=E_N$ for fixed integers $k\ge1$ by [(36.1.3)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3). On $E_N\mathcal K$, multiplication by $z^{kN}$ is the inverse of $\pi(z^{kN})$. In particular it preserves singularity there. These assertions have direct sequential readings.

Suppose $g_j$ is a sequence of scalar bidisk algebra functions of norm at most one, polynomial in $z$ of degree at most $C N_j$. There is no restriction on its dependence on $w$. Then **$\pi(g)E_N$ is central** in the generated $C^*$-algebra. For any fixed length row $G$ with this degree restriction and $\delta\le |G|\le1$ on the bidisk, one has

<a id="equation-scalar-localization-on-the-limiting-null-space-a-one-coordinate-degree-bound-on"></a>

$$
\|\pi(G)x\|\ge\delta\|x\|\quad (x\in E_N\mathcal K),
\tag{36.1.21}
$$

 where $\pi(G)x$ denotes the column of the adjoint actions.

Here are details about increasing multiplicities in this assertion. For any sequence of finite direct sums of the individual test spaces, use the null space $\mathcal K'$ formed with the componentwise row adjoints. A uniform bounded linear estimate whose error is $o(1)$ on unit singular sequences applies collectively in squared norm. Indeed, for each fixed tolerance it is valid with that tolerance on unit inputs of sufficiently small adjoint error, along the given sequence or ultrafilter. For any remaining components the sum of their squared input norms is bounded by the total squared adjoint error divided by the fixed error threshold squared. This applies to [(36.1.3)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3), [(36.1.12)](#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail), [(36.1.14)](#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail-3), [(36.1.9)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3) for scalar functions and [(36.1.17)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-2), [(36.1.20)](#equation-scalar-localization-on-the-limiting-null-space-from-the-projected-derivative-to-a) with component-dependent scalar functions. Hence on $\mathcal K'$ a diagonal list of scalar disk functions of $w$ acts normally and commutes, as does its adjoint, with all componentwise scalar bidisk actions. A diagonal list of disk rows of fixed length with pointwise lower bound $\delta$ acts with this same lower bound by [(36.1.10)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4). For [(36.1.17)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-2) on varying functions use its uniformity at fixed tolerance, then take that tolerance to zero.

Fix an integer $k\ge1$ and put $L=kN$. For the $L$-th roots $\omega_l$ of unity let

$$
b_l(z)=\frac{1}{L}\sum_{a=0}^{L-1}(\bar\omega_l z)^a,\qquad
             Bx=(M_{b_l}^*x)_l .
$$

 On $|z|=1$, $\sum |b_l|^2=1$ by the finite Fourier identity. Thus $B$ is contractive, and it is isometric on $E_N\mathcal K$ since $x$ there lies in $z^L\mathcal H$ up to $o(1)$ and $M_{b_l}^* x=\bar b_l x$ on that range. It maps this tail into the corresponding tail in $\mathcal K'$, by adjoint commutation and $E_{(k+1)N}=E_N$ (strip $L+N$ powers first). It intertwines all $\pi(h)$ with the repeated diagonal actions.

On this latter tail its adjoint is $v\mapsto\sum_l b_l v_l$. To verify the assertion and the reverse intertwining, write this expression as

$$
\sum_l M_{\widehat b_l}^* U^L v_l,\qquad
            \widehat b_l(z)=z^L\overline{b_l(z)}\quad (|z|=1).
$$

 The sum of the adjoint actions is contractive, by pointwise Cauchy–Schwarz for the adjoint column of multipliers. It preserves singularity by commutation with $M_F^*$, as $U^L$ on the tail does by [(36.1.12)](#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail). The expression is in the tail also directly, since multiplication by each $b_l$ preserves $z^N\mathcal H$. On that tail $U^L$ commutes with all adjoint actions as the inverse of $T^L$. This proves the reverse intertwining on $\mathcal K'$. All statements about a tail in this paragraph refer to its ultraproduct subspace, with fixed $k$.

Let $D_g$ in this paragraph alone denote the diagonal list of actions for $g(\omega_l,w)$ on this latter tail. Uniformly,

<a id="equation-scalar-localization-on-the-limiting-null-space-a-one-coordinate-degree-bound-on-2"></a>

$$
\| B\pi(g)-D_g B\|\le C_1\sqrt{(1+C)/k}.
\tag{36.1.22}
$$

 In fact the squared left side is bounded by $\sup\sum_l |b_l(z)|^2|g(z,w)-g(\omega_l,w)|^2$ on the torus. Writing $d_l$ for angular distance, use $|b_l|\le\min(1,C_2/(L d_l))$ and $|g(z,w)-g(\omega_l,w)|\le\min(2,CN d_l)$ by Bernstein. There are boundedly many points per interval of length $1/L$ in the distance variable. Summing up to distance $1/((1+C)N)$ and beyond gives $O((1+C)/k)$, with a trivial constant bound for small $k$.

The compression $B^* D_g B$ on $E_N\mathcal K$ commutes with every adjoint action and its adjoint by both intertwinings and normality of the diagonal disk action. Taking $k\to\infty$ in [(36.1.22)](#equation-scalar-localization-on-the-limiting-null-space-a-one-coordinate-degree-bound-on-2) proves the centrality claim, using that $\pi(g)E_N$ itself belongs to the generated algebra. Applying [(36.1.22)](#equation-scalar-localization-on-the-limiting-null-space-a-one-coordinate-degree-bound-on-2) componentwise and the disk lower bound proves [(36.1.21)](#equation-scalar-localization-on-the-limiting-null-space-a-one-coordinate-degree-bound-on).

<a id="part-scalar-localization-on-the-limiting-null-radial-dilations-of-the-original-row"></a>

#### (v) Radial dilations of the original row

Let $0\le r_j<1$ be arbitrary and put $N_j=\lceil 1/(1-r_j)\rceil$. With the same conventions as above, the column action of $F_r(z,w)=F(r_j z,w)$ has central entries and satisfies

<a id="equation-scalar-localization-on-the-limiting-null-space-radial-dilations-of-the-original-row"></a>

$$
\boxed{\quad \delta^2 E_N\ \le\ \pi(F_r)^*\pi(F_r)\
                          \le\ E_N .\quad}
\tag{36.1.23}
$$

 In particular the cutoff is attained by the support projection of a radially rescaled row, uniformly over the scale.

On the tail, approximate $F_r$ uniformly to tolerance $\eta>0$ by a polynomial in $z$ of degree at most $C_\eta N$, retaining the bidisk norm bound. For example convolve in the first angle with the normalized square of a Fejér kernel, whose first absolute angular moment is $O(1/L)$ at order $L$. This follows by bounding the normalized square by $C L(1+L|\theta|)^{-4}$. The derivative of $F_r$ in that angle has norm at most $C N$ by Cauchy's estimate. Use [(36.1.21)](#equation-scalar-localization-on-the-limiting-null-space-a-one-coordinate-degree-bound-on) with gap $\delta-\eta$, then decrease $\eta$ to zero.

On $(I-E_N)\mathcal K$ the assertion is $\pi(F_r)=\pi(F)=0$. If $N$ is bounded that subspace is zero, by [(36.1.3)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3). Otherwise take $L=\lfloor\eta N\rfloor\ge1$, for a fixed $0<\eta<1$. The vector is supported in degrees $<L$ up to $o(1)$ by [(36.1.3)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3). Apply a smooth cutoff in the **first coordinate** to $F$, equal to one on frequencies up to $L$, zero above $2L$, with bounded convolution norm (a de la Vallée Poussin mean suffices). The part removed from $F$ and its radial dilation is divisible by $z^L$, hence its adjoint vanishes on those low Wold degrees. The norm of the difference of the two retained parts is $O(L(1-r))=O(\eta)$ by Bernstein. This proves the assertion. The reasoning applies on each subsequence where $N$ is bounded or tends to infinity and hence in the ultraproduct.

The corresponding conclusion with the roles exchanged holds for $F(z,r_j w)$. For simultaneous radial dilations $r_j,s_j$ the support in [(36.1.23)](#equation-scalar-localization-on-the-limiting-null-space-radial-dilations-of-the-original-row) becomes the union $E_N^z+E_M^w-E_N^z E_M^w$, $M=\lceil1/(1-s_j)\rceil$. Use the tail argument in either coordinate, and on the intersection of the low subspaces replace one dilation at a time. These are central projections and the fixed lower gap on their union is unchanged.

The radial support identities are statements for **every sequence** of radii on the limiting null space. They do not give norm continuity there along a sequence of paths reaching the outer boundary. A unit vector can split between complementary cutoffs and its squared output norm can have an intermediate value.

<a id="proposition-scalar-selection-in-both-coordinates-at-the-non-strict-endpoint"></a>

### Proposition 36.1.3. Scalar selection in both coordinates at the non-strict endpoint (conditional)

Use [(8.6.17)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual)–[(8.6.24)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-saturation-and-the-original-gap-3). Assume **both** $S_z\le1$ at the fixed gap for pairs and $d>0$ in [(8.6.18)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-2). The second assumption says that [(8.6.16)](delayed-division-and-powers.md#equation-two-nearby-sets-of-roots-and-inverse-quantifiers) fails, a potentially stronger assumption than failure of the full corona assertion. This argument states necessary conditions only.

Let $F,\sigma,\widetilde\sigma$ be any sequences as in [(8.6.20)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-4) with $\epsilon\downarrow0$, $\int B\sigma\to d$, and let $d\mu=|\sigma|\,d\omega$. For an integer $n\ge1$ write $P_n$ for Poisson convolution in $z$ at radius $e^{-1/n}$. All scales below may depend on the index of the sequence.

<a id="part-scalar-selection-in-both-coordinates-at-statement"></a>

#### (i) Statement

For each $n$ there are measurable sets $E_n$ and analytic functions $A_n$ in the bidisk algebra, of norm at most $1+o(1)$ and of $z$-order at least $L n$ with $L\to\infty$, such that

<a id="equation-scalar-selection-in-both-coordinates-at-the-statement"></a>

$$
\begin{aligned}
  \int |A_n-\mathbf1_{E_n}|\,d\mu&=o(1),\\
  \|P_n\sigma-\mathbf1_{E_n^c}\sigma\|_1&=o(1),\\
  \|P_n(\mathbf1_{E_n}\sigma)\|_1&=o(1),\qquad
  \|(I-P_n)(\mathbf1_{E_n^c}\sigma)\|_1=o(1).
 \end{aligned}
\tag{36.1.24}
$$

 All errors tend to zero uniformly for $1\le n<\infty$, but the sets and functions may vary. The same conclusions hold in $w$ with the same density $\sigma$, by symmetry since $\|\sigma-\widetilde\sigma\|_1=o(1)$. Here and below the sets denoted by $E_n$ are the **high** portions.

The estimates are scalar and use the original product Fourier variable, not the abstract Wold coordinate of a weighted space. The limits are unchanged if $P_n$ in [(36.1.24)](#equation-scalar-selection-in-both-coordinates-at-the-statement) is replaced by Poisson convolution at radius $e^{-c/n}$ for any fixed $c>0$. The substitutions also hold with any fixed smooth even compactly supported multiplier $S_n$ equal to one near the origin in the rescaled frequency $k/n$.

<a id="part-scalar-selection-in-both-coordinates-at-producing-a-high-analytic-multiplier"></a>

#### (ii) Producing a high analytic multiplier

We give the proof in $z$. Abbreviate $\ell(a)=\int B a$. Let $L\to\infty$ be integers tending to infinity sufficiently slowly. Put

$$
k=\lfloor n/L\rfloor,\qquad D=(L+1)n .
$$

 Apply [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with the same **parent row**, fixed slack $L^{-3}$ at each fixed $L$, and with $D/(k+1)\le L(L+1)$. It gives

<a id="equation-scalar-selection-in-both-coordinates-at-the-producing-a-high-analytic-multiplier"></a>

$$
1-h=z^{-k}F G,\qquad h\in z^{Ln}\mathcal A,\qquad
       \|h\|_\infty\le1+L^{-3},\qquad \|G\|_\infty\le C_L .
\tag{36.1.25}
$$

 The bounds $C_L$ are uniform in the row and $n$. Choose $L$ slowly enough that $L C_L\epsilon\to0$. Write $H=h/(1+L^{-3})$. For $1\le M\le L$, let

$$
A=\frac1M\sum_{l=1}^M H^l .
$$

 Then $\|A\|_\infty\le1$, it has order at least $Ln$, and for any $\alpha\in z^k Z_1^+$ of bounded norm and distance $O(\epsilon)$ from $W_1^+$,

<a id="equation-scalar-selection-in-both-coordinates-at-the-producing-a-high-analytic-multiplier-2"></a>

$$
\ell((1-A)\alpha)=o(1) .
\tag{36.1.26}
$$

 Indeed telescope $1-H^l$. Each step uses [(8.6.24)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-saturation-and-the-original-gap-3) on $H^i\alpha$, with the extra normalization costing $O(L^{-3})$. Multiplication by $H^i$ preserves the required indices and the distance bound. No estimate on a product of many row inverse norms is needed.

One can choose $M$ with $L^{1/4}\le M\le L$ for which $A$ is close in $L^1(\mu)$ to an indicator. Here is an explicit choice. Let $b=\lfloor\sqrt{\log L}\rfloor$ and take a list of integers in this range with ratios greater than $e^{3b}$, with length tending to infinity. The annuli

$$
e^{-b}/M<|1-H|<e^b/M
$$

 are disjoint. Select one of $\mu$-mass $o(1)$ and put $E_n=\{|1-H|\le e^{-b}/M\}$. On this set $|1-A|\le e^{-b}$ by telescoping. Outside the larger threshold, $|A|\le2 e^{-b}$ by summing powers. This proves the first line of [(36.1.24)](#equation-scalar-selection-in-both-coordinates-at-the-statement), and

<a id="equation-scalar-selection-in-both-coordinates-at-the-producing-a-high-analytic-multiplier-3"></a>

$$
\|A(1-A)\sigma\|_1=o(1),\qquad
    \|A\sigma\|_1+\|(1-A)\sigma\|_1=1+o(1).
\tag{36.1.27}
$$

 The construction works uniformly in $n$.

<a id="part-scalar-selection-in-both-coordinates-at-elimination-on-the-low-part"></a>

#### (iii) Elimination on the low part

For $P=P_n$, positivity of its kernel gives for every $a\in L^1$

<a id="equation-scalar-selection-in-both-coordinates-at-the-elimination-on-the-low-part"></a>

$$
\|A P a\|_1\le\|a\|_1\|P |A|^2\|_\infty^{1/2}
                   \le \|a\|_1(1/M+4e^{-L})^{1/2}.
\tag{36.1.28}
$$

 In fact the squared modulus of $q_M(t)=M^{-1}\sum_{l=1}^M t^l$ has a harmonic majorant in the disk with value $1/M$ at zero, given by its Poisson integral on the boundary. Compose this majorant with $H(z,w)$ in the $z$-disk for each fixed $w$. It dominates $|A|^2$ up to the boundary, and at radius $e^{-1/n}$ one has $|H|\le e^{-L}$. The Poisson kernel bound gives [(36.1.28)](#equation-scalar-selection-in-both-coordinates-at-the-elimination-on-the-low-part). It also follows directly that $\|P(A\sigma)\|_1\le e^{-L}$ by analytic evaluation on the slices.

Put $\tau=(1-A)\sigma$. The two terms $A\sigma,\tau$ are in $Z_1^+$ and have distance $\le2\epsilon$ from $W_1^+$. By [(8.6.21)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-5), [(36.1.27)](#equation-scalar-selection-in-both-coordinates-at-the-producing-a-high-analytic-multiplier-3), taking real parts and using $\ell(\sigma)\to d$, we have

<a id="equation-scalar-selection-in-both-coordinates-at-the-elimination-on-the-low-part-2"></a>

$$
\Re\ell(\tau)=d\|\tau\|_1+o(1).
\tag{36.1.29}
$$

 We claim that $\ell((I-P)\tau)=o(1)$. For $k=0$, [(36.1.26)](#equation-scalar-selection-in-both-coordinates-at-the-producing-a-high-analytic-multiplier-2) applies directly to $(I-P)\tau$ because convolution in $z$ preserves $W_1^+$. When $k\ge1$, cut off the frequencies through $k$ of $(I-P)\tau$ with a smooth cutoff $S_k$ having bounded convolution norm and support through $2k$. The removed part has $L^1$ norm $O(k/n)\|\tau\|_1=o(1)$. Indeed $S_k\tau$ is analytic of degree $\le 2k$ in $z$, so integrate its radial derivative using the circle Bernstein inequality in $L^1$ and radial contraction. The remainder belongs to $z^kZ_1^+$, with norm bounded and distance $O(\epsilon)$ from $W_1^+$. Apply [(36.1.26)](#equation-scalar-selection-in-both-coordinates-at-the-producing-a-high-analytic-multiplier-2) to this remainder, **before** adding the small cutoff term back. Thus

$$
\ell((I-P)\tau)=\ell(A(I-P)\tau)+o(1)=o(1)
$$

 by [(36.1.27)](#equation-scalar-selection-in-both-coordinates-at-the-producing-a-high-analytic-multiplier-3)–[(36.1.28)](#equation-scalar-selection-in-both-coordinates-at-the-elimination-on-the-low-part) and the fixed bound on $B$.

Now [(8.6.21)](delayed-division-and-powers.md#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-5), applied to $P\tau$, yields

$$
d\|\tau\|_1\le d\|P\tau\|_1+o(1).
$$

 Since $d>0$ and $P$ is contractive, the loss of norm is $o(1)$.

<a id="part-scalar-selection-in-both-coordinates-at-why-nearly-preserving-norm-here-gives-convergence"></a>

#### (iv) Why nearly preserving norm here gives convergence

On each $z$ fiber factor $\tau=b c$ analytically by the disk $H^1$ factorization with $\|b\|_2^2=\|c\|_2^2=\|\tau\|_1$ on that fiber. Denote the fiber norm by $a$, the loss by $u=a-\|P\tau\|_1$, and the radius by $r$. Then

$$
a-u\le\|b_r\|_2\|c_r\|_2,\qquad
       \|b-b_r\|_2^2\le a-\|b_r\|_2^2\le 2u ,
$$

 and similarly for $c$, with the zero fiber trivial. The first estimate uses analyticity and the second uses $0\le r^j\le1$ on each coefficient. It follows that $\|\tau-P\tau\|_1\le2\sqrt{2au}$ on the fiber. Integrate this numerical estimate using Cauchy–Schwarz. There is no need to choose the factorizations measurably. We conclude $\|\tau-P\tau\|_1=o(1)$. Together with the estimate for $P(A\sigma)$ and [(36.1.27)](#equation-scalar-selection-in-both-coordinates-at-the-producing-a-high-analytic-multiplier-3), this proves all of [(36.1.24)](#equation-scalar-selection-in-both-coordinates-at-the-statement).

For the change of radius use the same argument, with $cL$ in the exponent of [(36.1.28)](#equation-scalar-selection-in-both-coordinates-at-the-elimination-on-the-low-part) and $O(ck/n)$ in the cutoff error. For a smooth cutoff, $S_n(A\sigma)=0$ eventually by the lower index support. On the low part $S_n\tau=\tau+o_{L^1}(1)$. To see this, take any large fixed $c$ and first replace $\tau$ by its radius $e^{-c/n}$ value. The multiplier of $I-S_n$ after this smoothing has convolution norm tending to zero as $c\to\infty$, uniformly in $n$. Indeed the real-line symbol $(1-\chi(x))e^{-c|x|}$ vanishes near zero, and its Fourier transform has first norm controlled by the first norms of the function and its second derivative, which both tend to zero. Use Fourier inversion by rotations. First take the sequence limit at fixed $c$, then let $c\to\infty$.

<a id="part-scalar-selection-in-both-coordinates-at-consequences-across-scales"></a>

#### (v) Consequences across scales

For fixed $C\ge1$ the difference of the indicators for $n\le n'\le C n$ tends to zero in $L^1(\mu)$, uniformly. For the high part use the $z$-order of $A_n\sigma$ and Poisson contraction at $e^{-1/n'}$, at most $e^{-L/C}$. For the low part use the factorization in [Proposition 36.1.3(iv)](#part-scalar-selection-in-both-coordinates-at-why-nearly-preserving-norm-here-gives-convergence). At a larger radius its two squared differences only decrease. Thus the two smoothings have the same limit in first norm. This proves the indicator assertion and shows, in particular, that every smooth band supported on a fixed positive multiple of an octave has $L^1$ norm $o(1)$ on $\sigma$.

For **arbitrary** $n\le n'$, one has $\mu(E_{n'}\setminus E_n)=o(1)$. Indeed $\tau$ from [Proposition 36.1.3(iii)](#part-scalar-selection-in-both-coordinates-at-elimination-on-the-low-part) is reproduced to small error by $P_{n'}$ as just proved, hence $\|A_{n'}\tau\|_1=o(1)$ by [(36.1.28)](#equation-scalar-selection-in-both-coordinates-at-the-elimination-on-the-low-part) at $n'$. Apply [(36.1.27)](#equation-scalar-selection-in-both-coordinates-at-the-producing-a-high-analytic-multiplier-3) at both scales. The constants in these assertions do not count the number of intervening octaves. For $n=1$ we have $\mu(E_1)\to1$, since $\|P_1\tau\|_1\le e^{-1}\|\tau\|_1$ by strict positivity of the $z$ index. For sufficiently large $n$ depending on the density, $\mu(E_n)$ is arbitrarily small up to the uniform error in [(36.1.24)](#equation-scalar-selection-in-both-coordinates-at-the-statement), by Poisson convergence. Thus any fixed finite number of quantiles strictly between zero and one can be chosen with consecutive ratios tending to infinity.

The mechanism also gives simultaneous subsets in the two variables. If $A=A_n^z,\ C=A_l^w$ are the scalar selectors constructed for either variable, the four products of $A,1-A$ and $C,1-C$ times $\sigma$ belong to $Z_1^+$ and are within $4\epsilon$ of $W_1^+$. Each differs in first norm by $o(1)$ from the restriction of $\sigma$ to its corresponding measurable rectangle of events. As in [(36.1.29)](#equation-scalar-selection-in-both-coordinates-at-the-elimination-on-the-low-part-2) each is norming in real part up to $o(1)$ on its own mass. This argument extends to a **fixed** number of conditions, or to normalized pieces whose masses are bounded below by a fixed constant. It does not justify summing errors over an unbounded partition.

Finally $\mu$ cannot stay uniformly absolutely continuous with respect to any sequence $\nu$ of probabilities representing zero, in either [(36.1.24)](#equation-scalar-selection-in-both-coordinates-at-the-statement) or its symmetric version. For this assertion use the actual averages $A_1=q_M(H)$ of [Proposition 36.1.3(ii)](#part-scalar-selection-in-both-coordinates-at-producing-a-high-analytic-multiplier). The harmonic majorant in [(36.1.28)](#equation-scalar-selection-in-both-coordinates-at-the-elimination-on-the-low-part) has integral $1/M$ after composition with $H$ against $\nu$, since $H(0,0)=0$ and the majorant is harmonic polynomial. Hence

<a id="equation-scalar-selection-in-both-coordinates-at-the-consequences-across-scales"></a>

$$
\int |A_1|^2\,d\nu\le1/M,\qquad
                    \int |A_1-1|\,d\mu=o(1) .
\tag{36.1.30}
$$

 In particular there are sets of $\mu$-mass tending to one whose $\nu$-mass tends to zero **uniformly over all such $\nu$**. The same applies to $\mathcal P_z$, since $H$ is divisible by $z$, with variables exchanged for $\mathcal P_w$.

This places an additional restriction beyond concentration of the original signed densities. The example in [Proposition 8.6.3(iii)](delayed-division-and-powers.md#part-positive-index-tests-for-nearly-agreeing-generic-fourier-support-is-insufficient) has normalized absolute density depending only on $z\bar w$, so its own positive law represents zero. The scalar Fourier example cannot be norming in the setting of this argument.

<a id="proposition-transport-of-the-physical-measures"></a>

### Proposition 36.1.4. Transport of the physical measures (conditional)

Assume $s=S_z\le1$ for the fixed gap and row length and assume the tests [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). All conclusions about such a sequence are conditional. Write $dm$ for normalized arc measure, $\mu=d\mu_\zeta\,dm(\zeta)$, $d\mu_b=P_b(\zeta)d\mu$. Use the pure Wold model for $z$ and a regular density as in the proof of [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2). In particular $X$ represents 1, $\|X(\zeta)\|=1$ a.e. Let $V_b$ be the physical wandering function representing the **constant** Wold vector $X(b)$, and $x_b=\|X(b)\|^2$. Use total variation norm without a factor of one half.

<a id="part-transport-of-the-physical-measures-error-conventions"></a>

#### (i) Error conventions

Choose $Q_b=FG_b$ as in [(36.1.2)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) with $p=z$, $\|G_b\|\le K$, $\|Q_b-1/2\|\le1/2+\varepsilon$, $Q_b(b,\cdot)=1$. Choose $\varepsilon\downarrow0$ slowly enough that $K\rho\to0$ in [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center). One can use Borel choices in $b$ by [(36.1.2)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) and countably many compact subdisks. Put $q_b=\mathbf1_{\{\Re Q_b\ge1/2\}}$. There is a common $\tau\to0$, for instance $C(\sqrt{\varepsilon+K\rho}+\rho)$ with an absolute constant chosen large enough, such that

<a id="equation-transport-of-the-physical-measures-error-conventions"></a>

$$
\|q_b-V_b\|_{L^2(\mu_b)}\le\tau,\qquad
 \int (1-q_b)|v|^2d\mu_b\le \tau^2\|v\|^2
       \quad(v\in\mathcal W).
\tag{36.1.31}
$$

 In integrals $v$ denotes its wandering function. For the first bound use [(36.1.4)](#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar)–[(36.1.5)](#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar-2), with the analytic row

$$
L(\zeta)v=\int(F-E)v\,d\mu_\zeta,\qquad v\in\mathcal W^m .
$$

 It is bounded by $1+\rho$, analytic with zero constant coefficient, by [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center) as in the proof of [(11.1.20)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center-2). The discrepancy on the boundary from $X^* A_F$ has norm at most $\rho$, which suffices for the same proof. For the second bound use $\int |1-Q_b|^2|v|^2d\mu_b\le 2\varepsilon\|v\|^2$ and $|1-Q_b|\ge1/2$ where $q_b=0$. The identity $\int|v|^2d\mu_b=\|v\|^2$ holds for every center by wandering orthogonality.

In addition,

<a id="equation-transport-of-the-physical-measures-error-conventions-2"></a>

$$
D(b)=X(b)^*A_F(b)-L(b),\qquad \sup_b\|D(b)\|\le\tau.
\tag{36.1.32}
$$

 Indeed [(36.1.6)](#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar-3), or its proof for a contraction row applied to constant columns, bounds the difference from the Poisson average of $X^*A_F$ by $C(\sqrt\varepsilon+\sqrt{K\rho}+K\rho)$. The latter average differs from $L(b)$ by at most $\rho$. In particular $\|X(0)\|\le C_\delta\tau$ by the one-variable right inverse of $F(0,\cdot)$ evaluated on $A_w(0)$.

<a id="part-transport-of-the-physical-measures-one-transition-of-arbitrary-length"></a>

#### (ii) One transition of arbitrary length

Use **any** probability $K_b(dc)$ on the open disk such that

<a id="equation-transport-of-the-physical-measures-one-transition-of-arbitrary-length"></a>

$$
\int P_c\,dK_b(c)=P_b
\tag{36.1.33}
$$

 as measures on the circle. For example this holds for exit from any relatively compact domain containing $b$. It is preserved by composition of such kernels. Use the joint probability $dK_b(c)d\mu_c(\zeta,w)$, whose physical marginal is exactly $\mu_b$. Hilbert-valued analytic bounded functions have the mean value property for [(36.1.33)](#equation-transport-of-the-physical-measures-one-transition-of-arbitrary-length), by their Poisson formula. Write $\mathbb E$ for this joint law. For $u=V_c-V_b$ one has

<a id="equation-transport-of-the-physical-measures-one-transition-of-arbitrary-length-2"></a>

$$
\begin{aligned}
   d&=\mathbb E |u|^2=\int x_c\,dK_b(c)-x_b,\qquad 0\le d\le1-x_b,\\
   \mathbb E q_b(1-q_c)&\le4\tau^2,\qquad
   \|u-(1-q_b)q_c\|_{L^2}\le4\tau,\\
   \mathbb E\big|\,|u|^2-(1-q_b)q_c\,\big|&\le
                     8\tau\sqrt d+16\tau^2.
 \end{aligned}
\tag{36.1.34}
$$

 In the first equality, integrate in the physical variables first. The result before averaging over $c$ is $\|X(c)-X(b)\|^2$. For the next assertion bound $q_b$ by $2|V_b|^2+2|q_b-V_b|^2$, then apply [(36.1.31)](#equation-transport-of-the-physical-measures-error-conventions) at $c$ to the fixed $V_b$, and at $b$ to the error. The remaining bounds follow by the triangle and Cauchy–Schwarz inequalities.

Hence the change from $|V_b|^2\mu_b$ to $\int |V_c|^2\mu_c\,dK_b(c)$ is within $C\tau$ in total variation of the positive measure $\int |V_c-V_b|^2\mu_c\,dK_b(c)$ of mass $d$. Indeed replace each $|V|^2$ by its indicator in first norm and use [(36.1.34)](#equation-transport-of-the-physical-measures-one-transition-of-arbitrary-length-2). This is a comparison on the **whole torus**, including nonanalytic tests depending on both coordinates. The measure with density $|V_b|^2$ relative to $\mu_c$ transports exactly in the mean, simply by [(36.1.33)](#equation-transport-of-the-physical-measures-one-transition-of-arbitrary-length).

There is also an estimate with the parent row. Let $g\in\mathcal A^m$ and let $Y$ be its Wold function. Then

<a id="equation-transport-of-the-physical-measures-one-transition-of-arbitrary-length-3"></a>

$$
\begin{aligned}
 \left|\mathbb E\,\overline{u}Fg\right|
   &=\left|\int D(c)Y(c)\,dK_b(c)-D(b)Y(b)\right|\\
   &\le 2\tau\|g\|_{L^2(\mu_b)},\\
 \left|\mathbb E (1-q_b)q_c Fg\right|
   &\le6\tau\|g\|_{L^2(\mu_b)}.
 \end{aligned}
\tag{36.1.35}
$$

 For the equality use the mean of $A_F Y$ and of $L Y$, and $\int\overline{V_c} Fg\,d\mu_c=X(c)^* A_F(c)Y(c)$. Jensen bounds both evaluations of $Y$ in squared mean by $\|g\|_{L^2(\mu_b)}^2$. For a bounded test column of supremum norm one, replacing the selector by $|u|^2$ adds at most the last line of [(36.1.34)](#equation-transport-of-the-physical-measures-one-transition-of-arbitrary-length-2). The norm on the right in [(36.1.35)](#equation-transport-of-the-physical-measures-one-transition-of-arbitrary-length-3) uses the whole law at $b$, which matters for small pieces.

<a id="part-transport-of-the-physical-measures-compounding-the-estimates"></a>

#### (iii) Compounding the estimates

Start at any $b_0$ and take $J$ successive transitions as in [(36.1.33)](#equation-transport-of-the-physical-measures-one-transition-of-arbitrary-length), allowed to depend on the earlier history. At the end draw the physical point with probability $\mu_{b_J}$. Write $V_i=V_{b_i}$, $q_i=q_{b_i}$. Conditional on the history through time $i$ the physical law is $\mu_{b_i}$, by backward induction. In particular

<a id="equation-transport-of-the-physical-measures-compounding-the-estimates"></a>

$$
\sum_{i<J}\mathbb E |V_{i+1}-V_i|^2=\mathbb E x_{b_J}-x_{b_0}\le1,
 \quad
  \sum_{i<J}\mathbb E q_i(1-q_{i+1})\le4J\tau^2 .
\tag{36.1.36}
$$

 Even for growing $J$, the sum over edges of the last variation errors in [(36.1.34)](#equation-transport-of-the-physical-measures-one-transition-of-arbitrary-length-2) is at most $8\tau\sqrt J+16J\tau^2$. The expected number of positive changes after the first positive change is at most the expected number of negative changes. Thus if $J\tau^2\to0$, all squared differences on the edges together approximate a single first positive change, in the summed first norm (zero if there is no positive change). The number of hyperbolic scales between successive nodes is unrestricted. This does not give the same estimate for partitions with arbitrary numbers of nodes. In particular it does not bound the total increase in [(36.1.36)](#equation-transport-of-the-physical-measures-compounding-the-estimates) strictly below one.

<a id="section-normal-actions-and-monomial-substitutions"></a>

## 36.2. Normal actions and monomial substitutions

A norming phase supplies analytic powers in an operator model under failure. Vanishing cross terms express a restriction imposed by normal actions. For monomial substitutions, delayed equations and exact equations must be kept separate. The latter can encode the full problem.

<a id="proposition-a-norming-phase-and-its-analytic-powers-in-operator-norm"></a>

### Proposition 36.2.1. A norming phase and its analytic powers in operator norm (conditional)

Pair case, **conditional on failure**. There is no slice assumption in this argument. The phase is that of the norming measure in [§33.2(iii)](size-and-rank-in-finite-tests.md#subsection-trace-powers-and-probability-measures-a-probability-from-a-best-approximation-problem)–[§33.2(vii)](size-and-rank-in-finite-tests.md#subsection-trace-powers-and-probability-measures-an-integral-formula-with-analytic-tests). Here we pass to a limit at each **individual** row before taking any estimate on products of arbitrary second norm functions. An error in variation of the measure alone would be insufficient for several of the operator norms below.

Use the rows in [Proposition 40.1.7](harmonic-metrics-and-kernel-projections.md#proposition-stability-under-analytic-row-perturbations) with two entries, with gap $\delta-o(1)$, and the notation $M=\lambda^{-1},\ \epsilon=1/M,\ L=q(\lambda)$. We can instead start at any rows with fixed gap and the two constant-shift estimates used in [§33.2](size-and-rank-in-finite-tests.md#section-trace-powers-and-probability-measures). In fact the constant polydisk of shifts of radius $c/L$ from [(40.1.39)](harmonic-metrics-and-kernel-projections.md#equation-stability-under-analytic-row-perturbations-choosing-the-rows) has inverse cost at most $2M$ after decreasing $c$. The construction in [§33.2](size-and-rank-in-finite-tests.md#section-trace-powers-and-probability-measures) gives $U\in A^2$ and $F\wedge U=\epsilon$. Here $A=A(\mathbb D^2)$, and $U$ is fixed throughout the limit at this row. Use $\Lambda=C_0 L$ with $C_0$ sufficiently large, depending on the gap.

<a id="part-a-norming-phase-and-its-analytic-attainment-in-the-analytic-closure"></a>

#### (i) Attainment in the analytic closure

Let $D\in[1/4,C_\delta]$ be the distance of $h_0$ from the algebra on the torus, with $U=h_0F+R_0$ as in [§33.2](size-and-rank-in-finite-tests.md#section-trace-powers-and-probability-measures). Fix a norming complex measure $\omega\mu$ annihilating $A$, with $\mu$ a probability, $|\omega|=1$, $\int h_0\omega\,d\mu=D$. Choose $a_l\in A$ with $\|h_0-a_l\|_\infty\to D$. The norms here are on the torus. Then

$$
\|h_0-a_l-D\bar\omega\|_{L^2(\mu)}^2
       \le\|h_0-a_l\|_\infty^2-D^2\longrightarrow0 .
$$

 The $a_l$ are bounded uniformly. Along a subsequence they converge almost everywhere for $\mu$. Let $a$ denote the limit and put

$$
h=\bar\omega,\quad V=(U-aF)/D=hF+R,\quad R=R_0/D,\quad
 T=(T_*-a)/D,\quad B=(T_* I-N)/D .
$$

 Here $T_*,N$ are the original derivatives in [§33.2](size-and-rank-in-finite-tests.md#section-trace-powers-and-probability-measures), independent of $a_l$. On $\mathcal H=\overline A^{L^2(\mu)}$, every bounded almost everywhere limit of uniformly bounded algebra functions acts by a multiplier, by dominated convergence. In particular $V,T,B$ do so, while $h\perp\mathcal H$. All estimates in [(33.2.8)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-how-the-centered-analytic-function-arises-3)–[(33.2.11)](size-and-rank-in-finite-tests.md#equation-trace-powers-and-probability-measures-powers-with-no-linear-term-3) with $d=D$ hold in $L^\infty(\mu)$. Indeed the same algebraic formulas use $a_l$ and the fixed $D$, with a uniformly bounded choice of $a_l$, and pass to the almost everywhere limit. We only use

<a id="equation-a-norming-phase-and-its-analytic-powers-attainment-in-the-analytic-closure"></a>

$$
\begin{aligned}
   &|h|=1,\quad\|R\|_\infty\le C\epsilon,\quad
          V=F(TI+B),\\
   &h^j F=F(TI+B)^j+E'_j,\qquad
             \|E'_j\|_\infty\le\epsilon\Lambda^{j+1},\\
   &h^{j+1}-(j+1)hT^j+jT^{j+1}=F X_{j+1}+E_{j+1},
       \qquad\|E_{j+1}\|_\infty\le\epsilon\Lambda^{j+2}.
 \end{aligned}
\tag{36.2.1}
$$

 Here $X_{j+1}$ is a column of multipliers of the indicated limit type and $j\ge0$. The second line follows also by iteration of $hF=F(TI+B)-R$. The assertion is about this law. It gives no continuous extremizer in the bidisk algebra.

<a id="part-a-norming-phase-and-its-analytic-two-operator-identities"></a>

#### (ii) Two operator identities

Let $P$ be the projection onto $\mathcal H$, $Q=I-P$. For $j\ge0$ write $C_j=Q M_{h^j}|_\mathcal H$ and $H_j x=P(\bar h^j\bar x)$ for $x\in\mathcal H$, the latter antilinear. Put $J=H_0,\ C=C_1$. With $M_T$ restricted to $\mathcal H$ we have

<a id="equation-a-norming-phase-and-its-analytic-powers-two-operator-identities"></a>

$$
\begin{aligned}
 &C1=h,\quad C^*C1=1,\qquad
       \|C_j M_F\|\le\epsilon\Lambda^{j+1},\\
 &\|C M_T^j-C_{j+1}/(j+1)\|
                    \le\epsilon\Lambda^{j+2}/(j+1),\\
 &\|J M_T^j-H_j/(j+1)\|
                    \le\epsilon\Lambda^{j+2}/(j+1),\qquad
        J M_T^j=(M_T^*)^j J.
 \end{aligned}
\tag{36.2.2}
$$

 The row formula acts on the twofold sum. The first two lines are projections of [(36.2.1)](#equation-a-norming-phase-and-its-analytic-powers-attainment-in-the-analytic-closure). For the third multiply its last identity by $\bar h x y$, $x,y\in\mathcal H$, and integrate. Every multiplier term times $\bar h x y$ integrates to zero by approximation in $L^2$ of the two factors, and by bounded approximation of the multiplier. The error is bounded by its supremum times $\|x\|_2\|y\|_2$. This proves the antilinear norm estimate. The intertwining follows by testing the product $T^j x y$. Also

<a id="equation-a-norming-phase-and-its-analytic-powers-two-operator-identities-2"></a>

$$
\|H_j M_F\|\le C\epsilon\Lambda^{j+2}.
\tag{36.2.3}
$$

 Indeed $\int h^j F x y=\int \bar h h^{j+1} F x y$ and the second line of [(36.2.1)](#equation-a-norming-phase-and-its-analytic-powers-attainment-in-the-analytic-closure) applies. In particular for $j=0$, $\|M_F^*1\|\le C\epsilon$, directly by $V=hF+R$.

There is a second expression not requiring scalar moments. For any two bounded analytic multipliers $a,b$ from the above closure denote $a_-=Q M_a|_{\mathcal H^\perp}$, and similarly for $b$. Set

$$
\mathcal D_{ij}(a)=C_i P M_a Q C_j,\qquad
     A_j=P M_{h^j}|_\mathcal H .
$$

 The following are exact identities

<a id="equation-a-norming-phase-and-its-analytic-powers-two-operator-identities-3"></a>

$$
\begin{aligned}
 \mathcal D_{ij}(ab)&=\mathcal D_{ij}(a) M_b+
                                a_-\mathcal D_{ij}(b),\\
 \mathcal D_{ij}(a)&=C_i A_j M_a-a_- C_i A_j .
 \end{aligned}
\tag{36.2.4}
$$

 Use $C_j M_b=b_- C_j$, $P M_a C_j=A_j M_a-M_a A_j$ and $P+Q=I$. In particular the implementing operator is bounded by one with no $L$ loss. For a row entry $f$ we have

<a id="equation-a-norming-phase-and-its-analytic-powers-two-operator-identities-4"></a>

$$
\|\mathcal D_{ij}(f)\|\le
                  3\epsilon\Lambda^{i+j+3}.
\tag{36.2.5}
$$

 In fact $C_i A_j M_f$ differs from $Q M_{h^{i+j}f}|_\mathcal H$ by at most $\|C_j M_f\|$, and $f_- C_i$ has norm at most $\|C_i M_f\|$. The same estimates work before passage to the norming law on an arbitrary boundary probability, using the continuous $h=(h_0-a_l)/d$ with $d\ge\|h_0-a_l\|_\infty$ as in [§33.2](size-and-rank-in-finite-tests.md#section-trace-powers-and-probability-measures) in place of the exact phase. No unimodularity is used for [(36.2.4)](#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities-3)–[(36.2.5)](#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities-4).

A caution about the moment identities is provided by the algebra of disk functions with first derivative zero at zero. With Haar measure, $h(t)=t,\ T=0,\ F=(t^2,0)$, the operator equalities in [(36.2.2)](#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities) hold with zero errors. In particular $C_j=0$ for $j\ge2$, and $H_j=0$ for $j\ge1$. Here $F$ has an interior zero and there is no inverse row $V$ as above. The example only checks the limits of the operator identities.

<a id="proposition-vanishing-cross-terms-for-normal-actions"></a>

### Proposition 36.2.2. Vanishing cross terms for normal actions (conditional)

Assume a sequence of algebra rows $F$ of fixed length, $\delta\le|F|\le1$ on the closed bidisk. The applications to disk functions assume $S_z\le1$ at that length and gap. If selected rows have gap $\delta_0-o(1)$, use this assumption at a fixed $\delta<\delta_0$. No such slack is needed for the direct statement on rows of gap $\delta$.

<a id="part-vanishing-cross-terms-for-normal-actions-which-representations-are-used"></a>

#### (i) Which representations are used

A space below may be a closed invariant subspace of a Hilbert space of square integrable vectors on the torus. All coordinate and algebra multipliers are ordinary scalar multiplication, with the same contractive bounds on rows and columns. For the disk actions relative to $p=z,w,zw$, require the isometry $M_p$ to be pure on the invariant subspace. This holds on the usual analytic closures with regular weights bounded above and below by positive constants at each test. It also holds on closed invariant subspaces of those closures.

In the Hilbert space ultraproduct write

$$
\mathcal K_H=\ker (M_F^*|_H)_{\mathcal U},\qquad
       \pi_H(a)=(M_a^*|_H)_{\mathcal U}|_{\mathcal K_H}.
$$

 In these formulas the multipliers on $H$ are restricted **before** the adjoints. Singularity means norm bounded with row adjoint norm tending to zero. The action is defined for every bounded sequence of scalar algebra multipliers, by commutation. We use the following consequence of [Proposition 36.1.2(i)](#part-scalar-localization-on-the-limiting-null-a-commutation-estimate)–[Proposition 36.1.2(iii)](#part-scalar-localization-on-the-limiting-null-normality). On every such $\mathcal K_H$ the action of $a(p)$ for a moving disk algebra contraction $a$ is normal and commutes with the adjoints of all analytic actions. The argument there works on the spaces just specified. To see the extent of this extension, the Wold model is $H^2(W)$ for this pure isometry. The algebra symbols are bounded with their original bounds, and [(36.1.2)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) is an algebra identity, independent of the weight and dimension. The proof of [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) uses only these identities, the evaluation $A_{Q_b}(b)=I$, and the operator bound on the disk about $I/2$. Boundary fiber pairings if used are obtained by shifting the two vectors and testing all Fourier coefficients. The proof of [Lemma 2.7.2](duality-and-the-slice-norm.md#lemma-what-the-slice-estimate-forces) applies unchanged to $H^2(W)$, using its boundary norm to estimate [(2.7.15)](duality-and-the-slice-norm.md#equation-constant-disk-limits-summing-localized-errors) there. The remaining derivative and commutation estimates [(36.1.8)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-2)–[(36.1.9)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3), [(36.1.16)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate)–[(36.1.20)](#equation-scalar-localization-on-the-limiting-null-space-from-the-projected-derivative-to-a) are estimates in this Wold space. In particular no bound on multiplicity or on the ratio of the two weight bounds is used.

The same normal action conclusion applies to the uniformly closed algebra generated by these sequences, with the closure taken in the supremum norm on sequences. For an application to any larger class of $a$, it suffices to check normality on the two spaces in [Proposition 36.2.2(ii)](#part-vanishing-cross-terms-for-normal-actions-the-larger-space).

<a id="part-vanishing-cross-terms-for-normal-actions-the-larger-space"></a>

#### (ii) The larger space

Let $R\subset L$ be closed with $R$ invariant, where $L$ is an ambient space of square integrable vectors. Let $H$ be another invariant space as in [Proposition 36.2.2(i)](#part-vanishing-cross-terms-for-normal-actions-which-representations-are-used), and let $D:H\to L\ominus R$ be uniformly bounded. Write $P$ for projection onto $R$. Assume

<a id="equation-vanishing-cross-terms-for-normal-actions-the-larger-space"></a>

$$
(I-P)M_a D=D M_a\quad(a\in A),\qquad
                       \max_i\|D M_{F_i}\|\longrightarrow0.
\tag{36.2.6}
$$

 Here $A=A(\mathbb D^2)$. Consider bounded $x\in R$ with

<a id="equation-vanishing-cross-terms-for-normal-actions-the-larger-space-2"></a>

$$
\|M_{F,R}^* x\|+\max_i\|(P M_{F_i}D)^* x\|=o(1).
\tag{36.2.7}
$$

 Then for all the normal actions just described,

<a id="equation-vanishing-cross-terms-for-normal-actions-the-larger-space-3"></a>

$$
\boxed{\quad\|(P M_a D)^* x\|=o(1).\quad}
\tag{36.2.8}
$$

 Uniformity is sequential, including the choices of $D,x,a$.

Indeed take a positive number $\eta\to0$ so slowly that the errors in [(36.2.6)](#equation-vanishing-cross-terms-for-normal-actions-the-larger-space)–[(36.2.7)](#equation-vanishing-cross-terms-for-normal-actions-the-larger-space-2) divided by $\eta$ tend to zero. In $L\oplus H$ use the closed invariant space

$$
G=\{(r+D b,\eta b):\ r\in R,\ b\in H\}.
$$

 The squared norm equals $\|r\|^2+\|Db\|^2+\eta^2\|b\|^2$. Invariance follows by [(36.2.6)](#equation-vanishing-cross-terms-for-normal-actions-the-larger-space). Purity on $R,H$ implies purity on $G$. Indeed a vector in every $p^n G$ has second component zero by purity on $H$, so all its preimages also have second component zero. Now use purity on $R$. For bounded $u\in H$, both vectors

$$
X=(x,0),\qquad Y=(Du,\eta u)
$$

 are singular in $G$. Test the row adjoint componentwise against $(r+Db,\eta b)$ of norm at most one. For $X$ use [(36.2.7)](#equation-vanishing-cross-terms-for-normal-actions-the-larger-space-2) and $\|b\|\le1/\eta$. For $Y$ use orthogonality of $Du$ to $R$, which leaves the pairings with $D F_i b$ and the term bounded by $\eta\|u\|$.

Orthogonal projection $J:G\to R,\ J(r+Db,\eta b)=r$ intertwines the adjoint actions since inclusion intertwines the forward actions. Thus it maps $\mathcal K_G$ to $\mathcal K_R$. On these spaces $J\pi_G(a)=\pi_R(a)J$ also intertwines their adjoints by normality. For completeness, if $JN=MJ$ and $M,N$ are normal, the entire operator $e^{tM^*}J e^{-tN^*}$ has norm at most $\|J\|$. Insert $e^{-\bar t M}$ and $e^{\bar t N}$ about $J$, making the outside factors unitary. Scalar pairing and Liouville's theorem give constancy. Differentiate at zero. Hence $\ker J$ in $\mathcal K_G$ reduces the action. Here $Y\in\ker J$ and $X\perp\ker J$, so $\langle M_a Y,X\rangle=0$ in the limit. Taking arbitrary bounded $u$ proves [(36.2.8)](#equation-vanishing-cross-terms-for-normal-actions-the-larger-space-3) by the usual subsequence argument. The argument does not presume that projection onto $R$ commutes with all multipliers on the original spaces.

<a id="part-vanishing-cross-terms-for-normal-actions-consequences"></a>

#### (iii) Consequences

**All fixed row lengths.** Take $H=\overline A^{L^2(\mu)}$ with a regular weight, $R=\ker M_F\subset H^m$, $L=L^2(\mu;\mathbb C^m)$, and a uniformly bounded analytic column $g$ with $Fg=\lambda\to0$, as in [Proposition 39.1.1](localization-and-domination.md#proposition-a-norming-hankel-operator-and-simultaneous-cuts). Use $D=(I-P)M_g|_H$. For insertion $J_i$ in component $i$, the identity $F_i g-\lambda e_i\in R$ and invariance give

$$
D M_{F_i}=\lambda(I-P)J_i,\quad
        P M_{F_i}D=\lambda P J_i-M_{F_i,R} P M_g.
$$

 Thus [(36.2.7)](#equation-vanishing-cross-terms-for-normal-actions-the-larger-space-2) only requires singularity in $R$, and

<a id="equation-vanishing-cross-terms-for-normal-actions-consequences"></a>

$$
\|(P M_a (I-P)M_g)^*x\|\longrightarrow0
\tag{36.2.9}
$$

 on every bounded singular sequence there. The statement does not assume the existence of unit singular vectors in this particular $R$.

**Powers of the pair phase.** Use the continuous phase approximants of [Proposition 36.2.1](#proposition-a-norming-phase-and-its-analytic-powers-in-operator-norm) on any regular weight, with $R=H$ and $D=C_j$. For $x=C_i^*v,\ \|v\|\le1$, [(36.2.2)](#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities) for the row bound and [(36.2.5)](#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities-4) give [(36.2.6)](#equation-vanishing-cross-terms-for-normal-actions-the-larger-space)–[(36.2.7)](#equation-vanishing-cross-terms-for-normal-actions-the-larger-space-2). Hence

<a id="equation-vanishing-cross-terms-for-normal-actions-consequences-2"></a>

$$
\boxed{\ \sup_a\|C_i P M_a Q C_j\|=o(1).\ }
\tag{36.2.10}
$$

 Here one can take all disk contractions on any of the three coordinates, or products of boundedly many such contractions. The same conclusion holds for growing $i,j\ge1$ if $\epsilon\Lambda^{i+j+3}\to0$ in that notation. The derivative rule in [(36.2.4)](#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities-3) by itself gave only a bound independent of the row.

For fixed positive $i,j$, [(36.2.10)](#equation-vanishing-cross-terms-for-normal-actions-consequences-2) holds on the exact phase law as well. Here is a transfer detail to avoid assuming purity on a singular measure. At each fixed old input, truncate to a continuous phase approximant, by strong convergence of the bounded multiplication operators and their adjoints. A violating scalar matrix coefficient would still violate the estimate with an arbitrarily small loss. It can be approximated by the same expression on regular laws. More explicitly, for a finite list of continuous inputs $f$, approximate $P f$ in second norm by an algebra function $b$. For the convolution of $\mu$ by a strictly positive polynomial approximate identity, the convolution of $(f-Pf)\mu$ divided by the new density is orthogonal to the new analytic closure. The new second norm of $P_{\rm new} f-b$ is at most $\|P f-b\|_{L^2(\mu)}+o(1)$, by conditional Jensen and uniform continuity of $f,b$. To approximate a finite expression involving products by continuous symbols and projections, start with algebra test vectors at the two ends and repeat the preceding approximation inside out. All intermediate errors are bounded by the product of the individual norms times the approximation errors. Use a common sufficiently fine convolution for this finite list. This transfers the claimed violation to a regular weight, a contradiction. In particular, taking $i=j=1$, input $1$ and output tested on $h$, $C1=h,\ C^*h=1$ give

<a id="equation-vanishing-cross-terms-for-normal-actions-consequences-3"></a>

$$
\sup_a\left|\int a h\,d\mu\right|=o(1),\qquad
          \sup_a\left|\int a T\,d\mu\right|=o(1) .
\tag{36.2.11}
$$

 For the last implication use [(36.2.2)](#equation-a-norming-phase-and-its-analytic-powers-two-operator-identities) at $j=1$.

These assertions handle the specified normal actions. There is no estimate for [(36.2.10)](#equation-vanishing-cross-terms-for-normal-actions-consequences-2) on all bidisk contractions in this proof. In particular [(36.2.11)](#equation-vanishing-cross-terms-for-normal-actions-consequences-3) does not identify the distribution of $h$ or allow substitution of a general bidisk function for $a$.

<a id="proposition-moving-monomial-actions-and-delayed-slices"></a>

### Proposition 36.2.3. Moving monomial actions and delayed slices (conditional)

Use $A=A(\mathbb D^2)$ and a family of pairs $(F,p)$ where the fixed-length parent has $\delta\le|F|\le1$ on the closed bidisk and $p$ is a nonconstant inner function in $A$. The tests below are on arbitrary varying probabilities on the torus with $H=\overline A^{L^2(\mu)}$ and $U=M_p,\ T=U^*$. Write $\beta_b(t)=(t-b)/(1-\bar b t)$. A singular sequence means $\|y\|\le1$, $\|M_F^*y\|\to0$. Consider the condition

<a id="equation-moving-monomial-actions-and-delayed-slices"></a>

$$
\sup_{n\ge1}\big(\|T^n y\|^2-\|T^{2n}y\|^2\big)\to0
              \quad\text{on all singular sequences}.
\tag{36.2.12}
$$

 There is **no** condition on $\|y\|^2-\|Ty\|^2$.

<a id="part-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient"></a>

#### (i) A delayed coefficient

Condition [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices) is equivalent to the following statement for every $\varepsilon>0$, uniformly on the family, on integers $k\ge1$, and $b\in\mathbb D$:

<a id="equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient"></a>

$$
\begin{aligned}
 p^k &= F G + p^k\beta_b(p^k) H_0 + E,\qquad
          \|H_0\|_\infty\le1+\varepsilon,\quad
          \|E\|_\infty\le\varepsilon,\qquad
          \|G\|_\infty\le C_\varepsilon .
 \end{aligned}
\tag{36.2.13}
$$

 All functions are in the algebra. If additionally

<a id="equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient-2"></a>

$$
p^k=F Y+p^{2k} L,\qquad
             \|Y\|_\infty+\|L\|_\infty\le C
\tag{36.2.14}
$$

 uniformly for all $k$, **one may set $E=0$** in [(36.2.13)](#equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient).

Taking adjoints at $b=0$ proves necessity of [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices), by first fixing $\varepsilon$, then decreasing it to zero. In the other direction take $V=U^k,\ x=V^* y$. By [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices) the zeroth Wold coefficient of $x$ relative to $V$ tends to zero in norm. The squared norm in each octave $[n,2n)$ is at most the difference for $y$ between exponents $(n+1)k$ and $2(n+1)k$, hence tends uniformly to zero. Therefore

$$
\|x\|^2-\|\beta_b(V)^*x\|^2=o(1)
$$

 uniformly in $k,b$. On the unitary part the difference vanishes. On the pure part it is $(1-|b|^2)\|X(b)\|^2$, where $X$ is the Wold function. Use the split below $\eta/(1-|b|^2)$, above $D/(1-|b|^2)$, and the bounded number of intervening octaves, as in [(2.7.18)](duality-and-the-slice-norm.md#equation-constant-disk-limits-no-loss-at-moving-centers).

For each $t>0$ it follows that at some common $K_t$,

<a id="equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient-3"></a>

$$
V V^*\le K_t^2 M_F M_F^*
      +M_{p^k\beta_b(p^k)}M_{p^k\beta_b(p^k)}^*+t^2 I
\tag{36.2.15}
$$

 as forms on all the above spaces. Otherwise take $K_t$ tending to infinity and violating unit vectors. They are singular and contradict the last difference estimate. The right side is $D D^*$ for the row of the three scaled operators. The vector $D^*(D D^*)^{-1}V1$ has norm at most one, since $\|(D D^*)^{-1/2}V\|\le1$. Thus the algebra equation has Hilbert solutions with integrated cost $|G|^2/K_t^2+|H_0|^2+|E|^2/t^2$ at most one on each probability. Approximate by algebra columns, putting the residual back into $E$. Separating the convex set of continuous majorants of the costs from the open set below $1+\tau$, as in [(2.7.6)](duality-and-the-slice-norm.md#equation-constant-disk-limits-recovering-the-uniform-norm), gives one exact algebra identity of cost at most $1+\tau$ everywhere. Small $t,\tau$ give [(36.2.13)](#equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient). This use of the absolute error is needed because $\|x\|$ can go to zero.

Under [(36.2.14)](#equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient-2), abbreviate $u=p^k,\ Z=\beta_b(u)H_0$. Then

$$
u(1-Z)=F Y(1-Z)+u L(F G+E).
$$

 Move $u L E$ to the left and divide by $1-L E$. The new coefficient of $\beta_b(u)$ is $H_0/(1-L E)$. Starting at sufficiently small slack proves the assertion.

<a id="part-moving-monomial-actions-and-delayed-slices-normality-of-all-disk-functions-of-the-moving-inner-function"></a>

#### (ii) Normality of all disk functions of the moving inner function

Under [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices) the actions $\pi(a(p))$ of **all moving disk algebra contractions** are normal and central in the $C^*$-algebra of analytic actions on the limiting null space, in the sense of [Proposition 36.1.2](#proposition-scalar-localization-on-the-limiting-null-space). This conclusion applies to the pure invariant spaces of [Proposition 36.2.2](#proposition-vanishing-cross-terms-for-normal-actions). For clarity we give the modifications to that argument. We use [(36.2.13)](#equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient) as an algebra identity from the scalar tests, so it also applies on the invariant spaces without changing its constants.

First [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices) follows on these spaces by the adjoint argument at $b=0$. For each small $e>0$, at $k=1$ use $Z=\beta_b(p)H_0,\ c=1-\sqrt\varepsilon$ and $Q=(1-Z)/(1-cZ)$ as in [(36.1.2)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2). Choosing $\varepsilon$ sufficiently small gives

<a id="equation-moving-monomial-actions-and-delayed-slices-normality-of-all-disk-functions-of"></a>

$$
\|Q-1/2\|_\infty\le1/2+e,\quad
   1-Q\in\beta_b(p)A,\quad p Q=F G_b+E_b,\quad
            \|E_b\|_\infty\le e,\quad\|G_b\|_\infty\le K_e .
\tag{36.2.16}
$$

 This uses $\varepsilon/(1-c(1+\varepsilon))\to0$. For a singular $y$ with Wold function $Y$, put $x=Ty$ with Wold function $X$, and $h=P_+(A_F^*Y)$. On the unit circle with parameter $t$, $X^*=t(Y^*-Y(0)^*)$. Consequently

$$
X^* A_Q = (Y^* A_F-h^*)A_{G_b}-tY(0)^* A_Q
                +h^*A_{G_b}+Y^* A_{E_b}.
$$

 The first two terms form an analytic row vanishing at zero. Exactly the estimate [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) holds for $X$, with one extra term $2e\mathbb E_b\|Y\|$ on the right. Indeed the nonanalytic remainder in the pairing with any bounded analytic row has norm at most $K_e\|h\|+e\|Y\|$, and $A_Q(b)=I$. Choosing $e\to0$ slowly gives the same $L^2$ maximal bound tending to zero.

Here is the additional packing step, needed when applying [(36.1.16)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate)–[(36.1.20)](#equation-scalar-localization-on-the-limiting-null-space-from-the-projected-derivative-to-a) to $X$. In the synthesis in [(2.7.15)](duality-and-the-slice-norm.md#equation-constant-disk-limits-summing-localized-errors)–[(2.7.16)](duality-and-the-slice-norm.md#equation-constant-disk-limits-from-a-localized-test-to-the) use $p=p(1-Q)+F G_b+E_b$, with its own center $b$ in each summand, and pair against $y$ instead of $x$. The left side now pairs the same sum of $L_b(p)v_I$ against $Ty=x$. In the first estimate of [(2.7.15)](duality-and-the-slice-norm.md#equation-constant-disk-limits-summing-localized-errors), $1-Q$ has conditional squared norm on constant unit vectors at most $e+e^2$, since $A_Q(b)=I$ and the operator disk bound holds. The factor $p$ has modulus one. The second estimate is unchanged. The sum for $E_b$ is bounded by $C e\sqrt D$ times the square sum norm of the input, by the same Poisson embedding [(2.7.14)](duality-and-the-slice-norm.md#equation-constant-disk-limits-what-the-slice-estimate-forces-3) with packing bound $D$. This proves [(2.7.13)](duality-and-the-slice-norm.md#equation-constant-disk-limits-what-the-slice-estimate-forces-2) for $X$, including the zeroth coefficient by [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices).

In the ultraproduct let $E_p$ denote the orthogonal projection $UT$ restricted to the singular space. To justify that restriction, the first finitely many coefficients of $X$ tend to zero. Use the maximal estimate just proved on the circle of radius $1/2$. All fixed Fourier coefficients of $A_g^* X$, including the negative coefficients, tend to zero uniformly for bounded analytic $g$ by Poisson averaging. Taking $g=F$ shows that $U^l Ty$ is singular for each fixed $l\ge1$. For $l=1$ this proves preservation by $UT$. For any $g$ the same coefficient estimate at $-1$ shows that the low projection $I-UT$ kills $M_g^*UTy$ in the limit, while the low space itself is invariant under $M_g^*$. Thus $E_p$ is central. The action of $T$ vanishes off $E_p$ and is unitary on $E_p$, since $Ty$ has vanishing first slot and the inverse on $E_p$ is $U$ by the case $l=2$.

On $E_p$ every vector has a bounded singular preimage under $T$. Hence [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) and the packing statement apply there. The proof of [(36.1.8)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-2)–[(36.1.9)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3) gives the same derivative model for the adjoints of all $a(p)$, and [(36.1.16)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate)–[(36.1.20)](#equation-scalar-localization-on-the-limiting-null-space-from-the-projected-derivative-to-a) apply without further change. In detail the image under $J:X\mapsto(X(0),X')$ is invariant under multiplication of the derivative by $\bar a$ by [(36.1.9)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3), and by $a$ by [(36.1.17)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-2),[(36.1.20)](#equation-scalar-localization-on-the-limiting-null-space-from-the-projected-derivative-to-a) using $g=F$. The vector produced by the latter construction has zero first slot, so is still in $E_p$. This proves normality on that space. On its complement $\pi(a(p))$ acts by $\overline{a(0)} I$, since $a(t)-a(0)$ is divisible by $t$ with quotient of norm at most two. Commutation with all adjoints follows from normality and the intertwining argument in the proof of [(36.2.8)](#equation-vanishing-cross-terms-for-normal-actions-the-larger-space-3).

<a id="part-moving-monomial-actions-and-delayed-slices-application-at-unchanged-gap"></a>

#### (iii) Application at unchanged gap

Assume $S_z\le1$ at the fixed length and gap. Then [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices) and [(36.2.14)](#equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient-2) hold for all

<a id="equation-moving-monomial-actions-and-delayed-slices-application-at-unchanged-gap"></a>

$$
p=\gamma\,\alpha(z)^d\beta(w)^l,\qquad
       d,l\ge0,\quad d+l>0,\quad |\gamma|=1,
\tag{36.2.17}
$$

 with arbitrary disk automorphisms. Pull back along the automorphisms, transporting the boundary probabilities. For ordinary coordinate powers apply [(2.7.17)](duality-and-the-slice-norm.md#equation-constant-disk-limits-a-single-octave) to the two comparisons between $Z^{*nd}W^{*nl}y,\ Z^{*2nd}W^{*nl}y,\ Z^{*2nd}W^{*2nl}y$, where $Z=M_z,\ W=M_w$; omit an exponent zero. All intermediate inputs are bounded and singular by commutation. This proves [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices). Apply [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) to each nonzero exponent $kd,kl$ with doubled target order, and multiply the two identities for [(36.2.14)](#equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient-2).

Consequently, for every $\varepsilon>0$, **one bound** depending on $\delta,m,\varepsilon$ works in

<a id="equation-moving-monomial-actions-and-delayed-slices-application-at-unchanged-gap-2"></a>

$$
p(1-\beta_b(p) H_0)=F G,\qquad
          \|H_0\|_\infty\le1+\varepsilon,\quad
          \|G\|_\infty\le C_{\delta,m,\varepsilon},
\tag{36.2.18}
$$

 including all $b$ and the moving exponents above. The only parent is the original bidisk row. All disk contractions of [(36.2.17)](#equation-moving-monomial-actions-and-delayed-slices-application-at-unchanged-gap) can be used in [(36.2.8)](#equation-vanishing-cross-terms-for-normal-actions-the-larger-space-3)–[(36.2.11)](#equation-vanishing-cross-terms-for-normal-actions-consequences-3) on regular weights and the indicated invariant subspaces. Purity follows by transport to ordinary monomials on spaces with equivalent Hardy norm. Products of any fixed number of these tests are allowed. The factor $p$ on the left of [(36.2.18)](#equation-moving-monomial-actions-and-delayed-slices-application-at-unchanged-gap-2) has not been removed. When $\pi(p)$ is zero on a subspace, that subspace gives no defect in [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices). No conclusion about the undelayed full corona constant follows here.

<a id="proposition-recursive-inner-tests-and-an-exactness-obstruction"></a>

### Proposition 36.2.4. Recursive inner tests and an exactness obstruction

Keep the original bidisk algebra row $F$ with $\delta\le |F|\le1$ throughout. Write $p$ for a nonconstant inner function in the algebra. Use [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices)–[(36.2.18)](#equation-moving-monomial-actions-and-delayed-slices-application-at-unchanged-gap-2) and [(9.5.1)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels)–[(9.5.5)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels-closure-and-examples). Choose $\beta_c(t)=(t-c)/(1-\bar c t)$ here.

<a id="part-recursive-inner-tests-and-an-exactness-an-equivalence-for-a-whole-family"></a>

#### (i) An equivalence for a whole family

For a family of pairs $(F,p)$, [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices) holds if and only if both of the following hold.

- Every character annihilating the parent in $\ell^\infty(A)$ gives modulus zero or one on every moving power $p^n$, for every sequence of pairs, as in [(9.5.2)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels-a-character-test-including-arbitrary-powers).

- Every moving power has normal adjoint action on the limiting singular space for arbitrary regular laws, with all free ultrafilters. A regular law has density bounded above and below by strictly positive constants which may depend on the law.

In particular when the second test is known independently, the only obstruction to [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices) is the first one. Equivalently one may replace normality of the powers in this two-part test by centrality of **all** moving disk contractions of $p$.

For the forward implication take a character value $c$ strictly inside the disk, use [(36.2.13)](#equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient) at this fixed $c$ along the sequence, and conclude $|c|\le\varepsilon$ for every $\varepsilon>0$. Normality and centrality follow from [Proposition 36.2.3(ii)](#part-moving-monomial-actions-and-delayed-slices-normality-of-all-disk-functions-of-the-moving-inner-function) of Moving monomial actions. In the converse direction consider the algebra of adjoint actions restricted to the limiting singular space. It is a unital conjugate-linear contractive representation if the space is nonzero. The parent entries act by zero. Any scalar outside the conjugate of the character values makes the corresponding resolvent invertible modulo the parent ideal, by the maximal ideal test. Consequently normality gives, on this space,

<a id="equation-recursive-inner-tests-and-an-exactness-obstruction-an-equivalence-for-a-whole-family"></a>

$$
\pi(p^n)^*\pi(p^n)
        =\pi(p^{2n})^*\pi(p^{2n}) .
\tag{36.2.19}
$$

 Choosing moving $n$ along a violating sequence shows that [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices) holds for regular laws.

For clarity, regular laws suffice here even though the **target** $p^k$ varies. Obtain [(36.2.15)](#equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient-3) for regular laws and the integrated solution bound for each, as in Moving monomial actions. Freeze the data including $p,k,c,K_t,t$. For any law $\mu$ convolve with a probability density supported in a small neighborhood of the identity and add a small proportion of Haar. Approximate the resulting solution by algebra functions, keeping the equation exact by correcting the last component. At some rotation in that neighborhood the rotated solution has cost at most $1+o(1)$ in the original law. Rotating the data back changes the equation by $o(1)$ in that law's square norm by uniform continuity and the integrated bounds. Absorb this change in the last component. Taking the infimum proves the same integrated bound for every law. Separation gives [(36.2.13)](#equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient) with uniform constants and hence [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices) on all laws. The smoothing scale need not be uniform.

<a id="part-recursive-inner-tests-and-an-exactness-iteration"></a>

#### (ii) Iteration

Start with families satisfying [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices). The following operations preserve [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices), with arbitrary positive powers at any step and any fixed bound on expression size.

1. Multiply a fixed number of inputs, allowing unit phases.

2. Replace $p$ by $b(p)$, with $b$ in any family of nonconstant finite Blaschke products satisfying [(9.5.5)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels-closure-and-examples) and $b(0)=0$. One may drop $b(0)=0$ when $p$ has uniform level division [(9.5.1)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels) including level zero.

For products telescope, as in [(9.5.15)](curves-graphs-and-singular-inner-functions.md#equation-two-variable-inner-functions-from-products-and-the-sharper-calculation-under-the-non). For the second operation the character assertion follows from [(9.5.1)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels)–[(9.5.5)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels-closure-and-examples). That argument only needs uniform division at the levels of the actual inputs paired with the parent. The powers of $b(p)$ are normal by the preceding stage, since each is a disk contraction of $p$. Apply [Proposition 36.2.4(i)](#part-recursive-inner-tests-and-an-exactness-an-equivalence-for-a-whole-family). A slightly larger rule suffices in place of $b(0)=0$ if division is missing at zero. For every compact annulus in the open punctured disk, all the roots of $b^n=\lambda$ over that annulus must stay uniformly away from zero. This follows directly from [(9.5.4)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels-the-interpolation-lemma). In particular [Proposition 36.2.4(ii)](#part-recursive-inner-tests-and-an-exactness-iteration) allows repeated unbounded degrees even after a power at which the first Wold coefficient need not vanish. Under $S_z\le1$ the coordinates and [(36.2.17)](#equation-moving-monomial-actions-and-delayed-slices-application-at-unchanged-gap) can serve as initial inputs. There is no dependence on the laws or individual exponents in the final budget for [(36.2.13)](#equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient).

<a id="part-recursive-inner-tests-and-an-exactness-a-quantitative-separation-of-the-two-conclusions"></a>

#### (iii) A quantitative separation of the two conclusions

Assume **failure** of uniform corona division at the fixed gap and length. There are finite Blaschke products $b_j$ satisfying [(9.5.5)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels-closure-and-examples) such that no uniform constant works for

<a id="equation-recursive-inner-tests-and-an-exactness-obstruction-a-quantitative-separation-of-the-two"></a>

$$
b_j(z)=F G+b_j(z)^2 L.
\tag{36.2.20}
$$

 If also $S_z\le1$, these very products satisfy [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices) and [(36.2.13)](#equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient), so exactness in [(36.2.13)](#equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient) cannot be deduced from [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices) and the non-strict endpoint alone without excluding failure.

More precisely take $c_j=1/j,\ j\ge2$, and prescribe any positive bounds $A_j\uparrow\infty$. Choose a parent $F_j$ with no bounded analytic inverse of norm at most $2 A_j/c_j$. This is possible by dilation and correction of algebra data, increasing the budget by an arbitrarily small factor. For every sufficiently large $N_j$, $b_j(t)=\beta_{c_j}(t^{N_j})$ makes the following impossible:

<a id="equation-recursive-inner-tests-and-an-exactness-obstruction-a-quantitative-separation-of-the-two-2"></a>

$$
b_j(z)=F_j G+b_j(z)^2 L+E,\quad
    \|G\|_\infty\le A_j,\quad \|L\|_\infty\le1/(4c_j),\quad
    \|E\|_\infty\le c_j/4 .
\tag{36.2.21}
$$

 Indeed for a fixed $j$, along infinitely many feasible degrees take Montel limits. The limit $F_jG$ differs from $-c_j$ by at most $c_j/2$, so division by $F_jG$ contradicts the choice of parent. Now fix one such degree for each $j$.

Here is a check of [(9.5.5)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels-closure-and-examples) including varying powers. With $j$ bounded there are finitely many zero locations up to a disk automorphism, with a uniform bound on their number, so the angular-gap argument of Uniform levels applies. When $j\to\infty$, if $|\beta_{c_j}(u_j)|^{n_j}$ tends to an interior positive constant locally uniformly, then $|u_j|^{n_j}$ tends to that same constant. For bounded $n_j$ this is uniform convergence of the automorphism to the identity. For $n_j\to\infty$ use

$$
\frac{1-|\beta_{c_j}(u_j)|^2}{1-|u_j|^2}
                    =\frac{1-c_j^2}{|1-c_j u_j|^2}\to1
$$

 uniformly, and the logarithm at one. With $u_j=\phi_j^{N_j}$ this is impossible for powers of a single automorphism by the same angular-gap argument and Montel's theorem. This proves [(9.5.5)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels-closure-and-examples). Since $z$ admits all levels including zero, [Proposition 36.2.4(ii)](#part-recursive-inner-tests-and-an-exactness-iteration) applies under the non-strict endpoint.

The obstruction has the quantifiers of failure. It is not an example of a failed parent. Even with vanishing error allowed, [(36.2.21)](#equation-recursive-inner-tests-and-an-exactness-obstruction-a-quantitative-separation-of-the-two-2) prevents any rate uniform over *arbitrarily selected* families with the qualitative [(9.5.5)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels-closure-and-examples) property. For a fixed such family the rate may depend on that family.

<a id="proposition-exact-division-from-a-carleson-integral"></a>

### Proposition 36.2.5. Exact division from a Carleson integral

Keep the parent $F\in A^{1\times m}$, $A=A(\mathbb D^2)$, with $\delta\le |F|\le1$ on the closed bidisk. The results up to the last paragraph do not require $S_z\le1$. All disk areas below are normalized by $\pi$.

<a id="part-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact-identity"></a>

#### (i) A sufficient condition for an exact identity

Take $q,f\in A$ of norm at most one. Write $q_*(z)=\min_{|w|\le1}|q(z,w)|$ and $f^*(z)=\max_{|w|\le1}|f(z,w)|$. For some $0<r<1$ assume $q_*\ge r$ on the unit circle and set

<a id="equation-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact"></a>

$$
d\mu(z)=\mathbf1_{\{q_*(z)<r\}}\,
                     \frac{f^*(z)}{1-|z|}\,dA(z),
  \qquad M=\sup_I \mu(S_I)/|I|<\infty .
\tag{36.2.22}
$$

 Here $I$ ranges over all circle arcs of normalized length $|I|$, including the whole circle, and $S_I$ has angular base $I$ and radial depth $|I|$. Then

<a id="equation-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact-2"></a>

$$
f=FG+qL,\qquad G,L\text{ in the algebra},\qquad
       \|G\|_\infty+\|L\|_\infty\le C_{m,\delta,r}(1+M).
\tag{36.2.23}
$$

First choose a smooth column $V$ in $z$ with values in the disk algebra in $w$, satisfying

$$
F V=1,\qquad |V|+(1-|z|)|\bar\partial_z V|\le C_{m,\delta}.
$$

 At each $z_0$ use the disk corona theorem and dilation with correction to choose a disk algebra inverse. Divide that column by its product with $F(z,\cdot)$ on $|z-z_0|\le c(1-|z_0|)$, where the product has modulus at least $1/2$ by Cauchy's estimate, for sufficiently small fixed $c$. Patch using a smooth partition of unity on these disks with bounded overlap and derivatives $O(1/(1-|z|))$. Such a partition follows by subdividing the annuli $2^{-j-1}<1-|z|\le2^{-j}$ into squares of side comparable to $c 2^{-j}/20$, using enlarged smooth cutoffs and dividing by their sum. Use any fixed regular cover for the central subdisk.

Choose a smooth $0\le\chi(z)\le1$ equal to one on $q_*\le r/3$, supported in $q_*<2r/3$, with $|\bar\partial\chi|\le C_r/(1-|z|)$. Use the same partition with sufficiently small $c$, adding the functions whose centers have $q_*<r/2$. Cauchy's estimate controls the oscillation uniformly also after taking the minimum. This support is compact in the disk. Put

$$
D=(F,q),\quad Y=f(\chi V,(1-\chi)/q)^{\mathsf T},
      \quad W=(V,0)^{\mathsf T}.
$$

 Here the tuples in the last two expressions denote stacked columns and the last entry of $Y$ is zero in a neighborhood of every zero of $q$. We have $D Y=f,\ D W=1$. The skew matrix

$$
\Omega=(\bar\partial Y) W^{\mathsf T}
                     - W(\bar\partial Y)^{\mathsf T}
$$

 satisfies $\Omega D^{\mathsf T}=\bar\partial Y$; its norm in the $w$-disk algebra is bounded by $C_{m,\delta,r}\,d\mu/dA$. It has compact support in $z$.

Here is the boundary estimate for a skew solution of $\bar\partial U=\Omega$, to specify all vector norms. Use the following form of the exponential Cauchy kernel:

<a id="equation-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact-3"></a>

$$
\begin{aligned}
 B_u(z)&=(1+\bar u z)/(1-\bar u z),\quad d\nu=d\mu/(1+M),\\
 K(z,\xi)&=\frac1{z-\xi}
       \left(\frac{1-|\xi|^2}{1-\bar\xi z}\right)^2
       \exp\!\int_{|u|\ge|\xi|}
                   ( B_u(\xi)-B_u(z))\,d\nu(u),\\
 U(z)&=\int K(z,\xi)\Omega(\xi)\,dA(\xi).
 \end{aligned}
\tag{36.2.24}
$$

 One may restrict $\nu$ to a compact concentric disk covering the support of $\Omega$. The analytic factor at $z=\xi$ is one. The Cauchy fundamental solution with our normalized area gives the equation in distributions. The integral is continuous up to the boundary, with values in the disk algebra, by local integrability of $1/|z-\xi|$ and compact support. The positive real part in the exponent has integral bounded by an absolute constant. In fact on $|u|\ge|\xi|$ the numerator $1-|u\xi|^2$ of $\Re B_u(\xi)$ is at most $4(1-|\xi|)$. Sum the Carleson box estimates on successive doubled arcs about the direction of $\xi$, starting at depth $1-|\xi|$, using the denominator $|1-\bar u\xi|^2$. The central case is bounded by total mass. On $|z|=1$ the absolute value of the prefactor is at most $2\Re B_\xi(z)$. Thus, for fixed such $z$, use $d\lambda(u)=\Re B_u(z)\,d\nu(u)$ to bound

$$
\|U(z)\|\le C(1+M)
     \int \exp(-\lambda\{|u|\ge|\xi|\})\,d\lambda(\xi)
                      \le C(1+M).
$$

 The last estimate integrates the exponential against its radial tail distribution, which is continuous here. The column $Y-U D^{\mathsf T}$ is analytic in $z$ by the equation and in $w$ by construction. It belongs to the bidisk algebra, solves the identity by skew symmetry, and has the asserted bound by the maximum principle. This proves [(36.2.23)](#equation-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact-2).

<a id="part-exact-division-from-a-carleson-integral-a-geometric-test-allowing-arbitrary-multiplicities"></a>

#### (ii) A geometric test allowing arbitrary multiplicities

Let $b$ range over nonconstant finite Blaschke products with the following uniform restriction. After **any** disk automorphism is applied to the zeros, there is an angular interval of normalized length at least $\eta>0$ missing all transformed zeros of modulus at least $r_0<1$. This is the angular condition of [Proposition 9.5.1(iv)](curves-graphs-and-singular-inner-functions.md#part-uniform-division-on-moving-levels-arbitrary-numbers-of-zeros). It includes arbitrary zeros within a fixed hyperbolic distance of the hyperbolic convex hull of a uniformly porous set. The multiplicities are immaterial.

For $D\ge n\ge1$ the Carleson constant in [(36.2.22)](#equation-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact) for $q=b^D,\ f=b^n,\ r=1/2$ satisfies

<a id="equation-exact-division-from-a-carleson-integral-a-geometric-test-allowing-arbitrary-multiplicities"></a>

$$
M\le C_{\eta,r_0}(1+\log(D/n)).
\tag{36.2.25}
$$

 We give the details to cover moving degrees and centers. On every arc $I$, of normalized length $l$, a subarc $J\subset I$ of length at least $c_0 l$ has the property

<a id="equation-exact-division-from-a-carleson-integral-a-geometric-test-allowing-arbitrary-multiplicities-2"></a>

$$
-\log |b((1-t)\zeta)|\asymp
                  (t/l)\,A_I,\quad
          \zeta\in J,\quad 0<t\le c_1 l,
\tag{36.2.26}
$$

 where $A_I>0$, and all constants except $A_I$ depend only on $\eta,r_0$. Indeed move the point of depth $\epsilon l$ below the midpoint of $I$ to zero by $\phi$, with $\epsilon$ small compared to $\eta$. The complement of $I$ has image of length $O(\epsilon)$ by the integral of the Poisson kernel. Inside the empty angular interval for the transformed zeros take a fixed-size subinterval in $\phi(I)$ with a fixed positive margin from the two ends of the empty interval. Its inverse image has length at least $c_0 l$ by the derivative bound $2/(\epsilon l)$. The same derivative bound in the disk keeps $\phi((1-t)\zeta)$ a fixed positive Euclidean distance from every transformed zero $\alpha$, for small enough $c_1$, including those of modulus below $r_0$. For $v=\phi((1-t)\zeta)$ one has $1-|v|^2\asymp t/l$ by the automorphism formula, since the direction lies in $I$. Now

$$
-\log\rho(v,\alpha)\asymp1-\rho(v,\alpha)^2
                   \asymp(t/l)(1-|\alpha|^2).
$$

 Sum with multiplicity, taking $A_I=\sum(1-|\alpha|^2)$.

For clarity about the packing step, on each dyadic descendant $K$ of $I$, including $I$, let $a_K$ be the supremum of $|b|^n\mathbf1_{\{|b|^D<1/2\}}$ in its region of depths $(|K|/2,|K|]$ above $K$. Each $a_K\le1$. For rays in the middle half of $J$, all sufficiently deep such regions along the ray are over $J$ and in the depth range of [(36.2.26)](#equation-exact-division-from-a-carleson-integral-a-geometric-test-allowing-arbitrary-multiplicities-2). Only a fixed number precede them. The latter regions have

$$
a_K\le e^{-c n A_I |K|/l}
                  \mathbf1_{\{D A_I |K|/l\ge c'\}} .
$$

 The geometric scales with $n A_I |K|/l\ge1$ give a summable exponential tail. The remaining possible scales number $O(1+\log(D/n))$. Thus on a fixed positive fraction of every arc the sum of the nonnegative $a_K$ along the ray is bounded by $B=C(1+\log(D/n))$. Stop at the first partial sum exceeding $B$. The stopped arcs have total length at most $(1-c_0/2)|I|$, and the overshoot is at most one. Iterate from their children, using the same assertion on each new arc. The integral of the ray sums is at most $2(B+1)|I|/c_0$. Each region contributes at most a constant times $a_K |K|$ to $\mu$. This proves [(36.2.25)](#equation-exact-division-from-a-carleson-integral-a-geometric-test-allowing-arbitrary-multiplicities) on arbitrary arcs.

<a id="part-exact-division-from-a-carleson-integral-power-transfer"></a>

#### (iii) Power transfer

In particular [(36.2.14)](#equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient-2) holds **unconditionally** for $p=b(z)$ or $b(w)$ in this geometric family. It passes to any fixed number of products with independent powers by multiplying the identities. For all these $p$ there are constants $C<\infty,\ 0<\gamma<1$ with

<a id="equation-exact-division-from-a-carleson-integral-power-transfer"></a>

$$
p^n=F G+p^D H,\quad \|H\|_\infty\le C,\quad
  \|G\|_\infty\le C(1+\log(D/n))^\gamma,\quad D\ge n\ge1 .
\tag{36.2.27}
$$

Here is a short proof from [(36.2.14)](#equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient-2) alone. Write $P_a=p^a H_a,\ p^a(1-P_a)=F G_a$ with uniform budgets. For $a\le b$, $P_b(1-P_a)$ has a bounded lift through $F$, using $p^{b-a} H_b G_a$. For $a\le b\le2a$, multiply $p^a=F G_a+p^{2a}H_a$ by $H_a(1-P_b)$ to get a bounded lift of $P_a(1-P_b)$, hence one for $P_a-P_b$. For $a\le b\le c$ take lifts $J_{ab}$ and $J_{bc}$ of the two consecutive differences. Put $v=\lambda(2P_b-1)$ with small fixed $\lambda>0$. The column

$$
\frac{(1-v)J_{ab}+(1+v)J_{bc}}{1+\lambda}
$$

 lifts $P_a-P_c$ up to a scalar with a uniformly bounded lift. Indeed, multiplying the discrepancy by $1+\lambda$ gives $2\lambda[P_b(P_a-P_b)+(1-P_b)(P_b-P_c)]$, a sum of differences of the bounded cases above. The norm multiplier on the larger input is at most $q_0=2\sqrt{1+\lambda^2(2\sup\|P_b\|+1)^2}/(1+\lambda)<2$. Take $\lambda$ small so $q_0>1$. Balance the recursion by the number of intervals of $n,2n,4n,\ldots,D$, using $D$ as the last point without overshooting. This gives exponent $\log_2 q_0$. Finish with $G=G_n+p^n J_{nD},\ H=p^n H_D$.

Finally suppose $S_z\le1$. Then [(9.5.5)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels-closure-and-examples) for the above products in one disk input follows from the angular condition for each such input **before** multiplication. Use [Proposition 36.2.4(ii)](#part-recursive-inner-tests-and-an-exactness-iteration) on each input and then multiply, giving [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices) for the combined product. With [(36.2.14)](#equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient-2) this gives exact [(36.2.13)](#equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient) at all levels. In [(36.2.27)](#equation-exact-division-from-a-carleson-integral-power-transfer) one can take $\|H\|_\infty\le1+\varepsilon$ and **any** $\gamma>0$, with $C$ depending also on both parameters. Indeed take the $P_a$ above from exact [(36.2.13)](#equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient) at level zero, with slack small enough for [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent). Use [(11.1.17)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-combining-the-lifts)–[(11.1.18)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-combining-the-lifts-2) there on the same positive-index chain. Every exact lift and all bounds required by that recursion were checked above. No claim is made for $n=0$ with this family. A large power at the origin already explains why that change would be consequential.

<a id="proposition-regular-spectral-bands-of-two-disk-inputs"></a>

### Proposition 36.2.6. Regular spectral bands of two disk inputs (conditional)

This is a statement about a given singular space and the same parent row throughout. All matrix sizes used to split the space may vary, without a bound.

Use the ultraproduct of the analytic Hilbert spaces $H_j$ for a fixed free ultrafilter. Denote the kernel of $(M_{F_j}^*)_{\mathcal U}$ by $K$, with the fixed row length and gap of [Proposition 36.2.5](#proposition-exact-division-from-a-carleson-integral). Write $\pi(a)$ for the adjoint multiplication by a bounded analytic sequence, restricted to $K$. This is a conjugate-linear homomorphism. The word central means commuting with all these actions and their Hilbert adjoints. For members of this algebra centrality is equivalent to normality by Fuglede's theorem. Allow $K=0$. A family of multipliers is central here if every moving selection is central.

<a id="part-regular-spectral-bands-of-two-disk-an-amplification-lemma"></a>

#### (i) An amplification lemma

Let $\mathcal B_j$ be uniformly bounded nonempty sets of multipliers. If every moving selection acts normally on $K$, then every diagonal selection with any finite number $d_j$ of entries acts normally on

<a id="equation-regular-spectral-bands-of-two-disk-inputs-an-amplification-lemma"></a>

$$
K_d=\ker\big((I_{d_j}\otimes M_{F_j}^*)_{\mathcal U}\big)
                  \subset (H_j^{d_j})_{\mathcal U}.
\tag{36.2.28}
$$

 To prove this take $L_{j,n}=(I+n M_{F_j}M_{F_j}^*)^{-1}$. On the ultraproduct at fixed $n$ these operators decrease strongly as $n\to\infty$ to the projection onto $K$, and likewise for the repetitions on the larger space. This follows from the spectral theorem since the finite-$n$ inverse commutes with taking the ultraproduct.

For unit vectors $v$ and $b\in\mathcal B_j$ put

$$
d_{j,n}(v,b)=
        \|L_{j,n}M_b v\|^2-\|M_b^*v\|^2 .
$$

 For every fixed $n$ the uniform lower limit on singular vectors is nonnegative, by the norm equality of a normal operator and its adjoint applied to the same vector. More precisely, for each $\epsilon>0$ there is an adjoint-error threshold $\eta>0$ such that $d_{j,n}\ge-\epsilon$ for all unit inputs with $\|M_{F_j}^*v\|\le\eta$ and all $b$ on an ultrafilter-large set of indices. Otherwise diagonally select errors tending to zero along the ultrafilter. The same statement holds for $d_{j,n}\le\epsilon$ for **some** fixed $n$. If it failed, choose $n_j\to_{\mathcal U}\infty$ and singular unit inputs with $d_{j,n_j}>\epsilon$. Monotonicity gives the violation in the limit for every fixed $n$, contrary to the same norm equality after strong convergence. In these two selections use decreasing finite intersections of the violation sets, cutting the chosen integer off at $j$, and put the vector zero off their union.

For an input of $K_d$, normalize its components separately. Those failing a fixed error threshold have total squared norm tending to zero, by the definition of $K_d$. Sum the preceding bounds with weights the squared component norms. First use the lower bound for each fixed $n$, then the upper bound for one $n$ for each tolerance and monotonicity thereafter. This proves the required norm equality on $K_d$ and hence [(36.2.28)](#equation-regular-spectral-bands-of-two-disk-inputs-an-amplification-lemma). In particular the diagonal selection intertwines both repeated $\pi_d(g)$ and $\pi_d(g)^*$. All multiplier commutations before taking adjoints of restricted actions are exact.

A useful consequence concerns $b_i$, $1\le i\le d_j$, such that **every signed sum** is uniformly bounded and central. Then the row and column built out of the actions $\pi(b_i)$ intertwine all repeated $\pi(g)$ and $\pi(g)^*$, in the appropriate directions between $K$ and $K_d$. Indeed take the larger diagonal selection indexed by all sign vectors, using normalized counting measure. The embeddings of constants and of first sign functions $y\mapsto\sum_i\epsilon_i y_i$ are isometries. These constant matrices and their adjoints preserve the respective singular spaces, and intertwine in both directions. Compress the diagonal operator between those two embeddings in either order and use [(36.2.28)](#equation-regular-spectral-bands-of-two-disk-inputs-an-amplification-lemma).

This argument also proves closure of central families under moving scalar combinations of uniformly bounded total absolute coefficient, by compressing a diagonal between constant scalar columns with entries of moduli the square roots of the weights. One cannot replace the large singular space by the ordinary direct sum of fixed copies of $K$ in this proof.

<a id="part-regular-spectral-bands-of-two-disk-interpolating-levels"></a>

#### (ii) Interpolating levels

Let $u,v$ be moving scalar bidisk algebra contractions. Assume that **all moving disk algebra contractions** of $u$, and separately of $v$, act centrally. For instance under $S_z\le1$ this holds on regular laws for arbitrary disk contractions of the bases in [Proposition 36.2.4(ii)](#part-recursive-inner-tests-and-an-exactness-iteration).

Let $B_j$ be finite Blaschke products with simple zeros $a_i$ whose separation products are bounded below by a common $\gamma>0$. On $K$ use the central orthogonal projection

$$
E=\mathbf1_{\{0\}}(|\pi(B(u))|).
$$

 For any moving bidisk algebra contractions $h$, the actions $\pi(h(u,v))E$ commute with every $\pi(g)$ and its adjoint. For a fixed finite row $h$ satisfying $\delta'\le |h|\le1$ throughout the **input bidisk** one has

<a id="equation-regular-spectral-bands-of-two-disk-inputs-interpolating-levels"></a>

$$
\delta'^2 E\le
          E\sum_l\pi(h_l(u,v))^*\pi(h_l(u,v))E\le E.
\tag{36.2.29}
$$

 This uses the gap of the row as a function of the two inputs, which need not follow from a gap just on their joint image.

Choose scalar disk algebra $l_i$ with $l_i(a_k)=\delta_{ik}$ and $\sum_i|l_i|\le C_\gamma$, by [(9.5.4)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels-the-interpolation-lemma). Empty zero lists give zero projection, so omit them. Let $J:K\to K_d$ be the column of actions of $l_i(u)$, and $J':K_d\to K$ their row. By [Proposition 36.2.6(i)](#part-regular-spectral-bands-of-two-disk-an-amplification-lemma) both intertwine in both senses and are bounded by $C_\gamma$. On $E K$, $J'J=I$, since $1-\sum_i l_i^2$ is divisible by $B$ with bounded quotient. In particular $P=J^*J$ commutes with all actions and adjoints and $P\ge C_\gamma^{-2}I$ on this reducing subspace, which it preserves by normality of $\pi(B(u))$.

Write $H_l=\pi(h_l(u,v))$ and $D_l$ for the larger diagonal action with entries $h_l(a_i,v)$. Then

<a id="equation-regular-spectral-bands-of-two-disk-inputs-interpolating-levels-2"></a>

$$
J H_l E=D_l J E.
\tag{36.2.30}
$$

 Indeed the functions

$$
l_i(t)\,(h_l(t,s)-h_l(a_i,s))/B(t)
$$

 are analytic in the bidisk algebra by the removable zeros, and the sum of their moduli is at most $2C_\gamma$ by the torus bound and maximum principle. Thus their column of adjoint actions is bounded uniformly, before and after restriction, and the error in [(36.2.30)](#equation-regular-spectral-bands-of-two-disk-inputs-interpolating-levels-2) factors through $\pi(B(u)) E$. By [(36.2.28)](#equation-regular-spectral-bands-of-two-disk-inputs-an-amplification-lemma), each $D_l$ commutes with all repeated actions and their adjoints. It follows from $H_l E=J'D_l J E$ that the stated commutations hold.

The family of all moving disk functions of $v$ acts on the larger space also for individually chosen functions at each diagonal entry. By [(36.2.28)](#equation-regular-spectral-bands-of-two-disk-inputs-an-amplification-lemma) these actions generate an abelian $C^*$-algebra. At each character the values of the row $D_l$ have norm at least $\delta'$. Otherwise subtract the conjugates of those values from the disk rows $h(a_i,\cdot)$. The resulting rows have a common strictly positive gap, so the one-variable corona theorem with dilation and correction gives a bounded diagonal inverse, contradicting the character. Therefore $\sum D_l^*D_l\ge\delta'^2 I$. Apply this bound to $Jx,\ x\in EK$, and use [(36.2.30)](#equation-regular-spectral-bands-of-two-disk-inputs-interpolating-levels-2). The resulting inequality has metric $P$ on both sides. Replace $x$ by the inverse square root of that metric on $EK$ applied to $x$, using commutation, to obtain [(36.2.29)](#equation-regular-spectral-bands-of-two-disk-inputs-interpolating-levels). The upper bound follows from the original contraction.

<a id="part-regular-spectral-bands-of-two-disk-a-moving-power-at-any-interior-modulus"></a>

#### (iii) A moving power at any interior modulus

More generally both conclusions hold with

<a id="equation-regular-spectral-bands-of-two-disk-inputs-a-moving-power-at-any-interior"></a>

$$
E=\mathbf1_{(0,1)}(|\pi(u^n)|)
\tag{36.2.31}
$$

 for **any** moving $n\ge1$, or with the variables exchanged. Here the spectral projections need only belong to the von Neumann algebra. Commutation with every analytic action and its adjoint suffices.

First restrict to the spectral annulus $a\le|\pi(u^n)|\le1-a,\ 0<a<1/2$. Partition it into finitely many disjoint Borel pieces of diameter $\tau$, choosing on each a conjugate center $c$ so the distance to $\bar c$ is at most $\tau$, $a\le|c|\le1-a$. Use $B(t)=\beta_c(t^n)$ with $\beta_c(t)=(t-c)/(1-\bar c t)$ on this piece. The roots are uniformly interpolating with separation product at least $a$, by the geometric sum calculation preceding [(9.5.4)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels-the-interpolation-lemma). On the piece $\|\pi(B(u))\|\le\tau/a$. All bounds for the interpolation functions above depend only on $a$. Thus $J'J=I+O_a(\tau)$ on the piece, $P\ge(2C_a)^{-2}I$ there for small $\tau$, and [(36.2.30)](#equation-regular-spectral-bands-of-two-disk-inputs-interpolating-levels-2) holds with operator error $O_a(\tau)$. The products $J'D_l J$ commute with all actions and their adjoints. This proves the commutation conclusion up to $O_a(\tau)$ for contractions tested on that piece. Likewise the lower bound in [(36.2.29)](#equation-regular-spectral-bands-of-two-disk-inputs-interpolating-levels) has error $O_{a,m'}(\tau)$ for row length $m'$, since both norms in [(36.2.30)](#equation-regular-spectral-bands-of-two-disk-inputs-interpolating-levels-2) are bounded and the inverse square root of the metric is bounded. All pieces reduce the actions, so the errors on the full annulus are bounded by their maximum. Decrease $\tau$ to zero, then decrease $a$ to zero by strong convergence. No estimate at $c=0$ or $|c|=1$ is required.

These results hold for all such moving powers at once. Let $E_0$ be the complement of the join of the projections [(36.2.31)](#equation-regular-spectral-bands-of-two-disk-inputs-a-moving-power-at-any-interior) for either variable and all moving powers, together with all the zero projections of [Proposition 36.2.6(ii)](#part-regular-spectral-bands-of-two-disk-interpolating-levels) on either input. Any commutator of $\pi(h(u,v))$ with an adjoint action, and any spectral defect in the lower bound [(36.2.29)](#equation-regular-spectral-bands-of-two-disk-inputs-interpolating-levels), is supported on $E_0$. There every power of either input is a normal partial isometry. In particular if the inputs are inner, for every singular vector sequence representing a vector in $E_0 K$ the differences of [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices) vanish in the ultralimit, uniformly over powers. To see this choose the maximizing powers up to a vanishing error. On the subspace where the action of an input vanishes, the calculus reduces to the other disk by subtracting $h(0,\cdot)$ or $h(\cdot,0)$ and dividing by that input. Thus only the part where both first powers are unitary can obstruct [(36.2.29)](#equation-regular-spectral-bands-of-two-disk-inputs-interpolating-levels).

In particular the two-variable conclusion applies to every moving disk function of $uv$ on every interior spectral band of a moving power of $uv$. A product of two commuting normal partial isometries with commuting adjoints is again a normal partial isometry. The dispersed subspace left by this argument need not be zero. The all-law hypothesis of [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices) has not been proved for that subspace by localization.

<a id="section-partitions-physical-points-and-adjoint-translates"></a>

## 36.3. Partitions, physical points and adjoint translates

A point chosen for a finite list of observations can represent more than one adjoint, and a product kernel can handle words of bounded length. The order of choosing the point and the observations is essential. The local quotient estimates keep the size of the neighborhood and the norms of the factors explicit.

<a id="proposition-physical-partitions-for-arbitrary-singular-vectors"></a>

### Proposition 36.3.1. Physical partitions for arbitrary singular vectors (conditional)

The physical label in this argument is allowed to depend on the requested observations. There is no hypothesis on the marginals or on conditional norms of the error. One input is a lower-moment comparison at the centers. Another is that on a long path one can discard all but the last few intervals **in the norm of the transformed martingale**, before making pointwise comparisons.

<a id="part-physical-partitions-for-arbitrary-singular-vectors-results"></a>

#### (i) Results

Work under $s=S_z(m,\delta)\le1$, with $F\in A^{1\times m},\ A=A(\mathbb D^2)$, $\delta\le |F|\le1$ on the closed bidisk. Let $\mu$ be any probability with density bounded above and below by positive constants against normalized product Haar, without uniform bounds. Put $\mathcal H=\overline A^{L^2(\mu)}$. Let $p=z,w$ or $zw$. Use the pure shift, $W=\mathcal H\ominus p\mathcal H$, and the notation $x\leftrightarrow X\in H^2(W)$, $M_g\leftrightarrow A_g$ of [(36.1.1)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests)–[(36.1.10)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4). We allow an extra finite Hilbert space in $x$, with identities on this space understood. On any sequences with

<a id="equation-physical-partitions-for-arbitrary-singular-vectors-results"></a>

$$
\|x\|\le1,\qquad \|h\|=\|M_F^*x\|\to0
\tag{36.3.1}
$$

 the conclusions below hold uniformly as indicated. Nonvanishing vectors in [(36.3.1)](#equation-physical-partitions-for-arbitrary-singular-vectors-results) would imply failure. Write $M_g^*x$ for the array of component adjoints of an algebra row $g$ on $x$. Use Hilbert norms on arrays throughout, except for explicit absolute sums.

Let $a$ be a disk algebra row of norm at most one, with arbitrary moving length. There is a measurable disk point $b=b(\zeta,\omega)$ such that

<a id="equation-physical-partitions-for-arbitrary-singular-vectors-results-2"></a>

$$
\|M_{a(p)}^*x-\overline{a(b)}\otimes x\|_2=o(1).
\tag{36.3.2}
$$

 As always the disk point can be chosen for any fixed finite list by stacking. More is true.

Take a finite smooth partition $\chi=(\chi_j)$ of the disk into nonnegative weights summing to one, constant as a vector on some collar of the unit circle. The collar and the number of labels may vary. Assume that outside $E$ this is a single coordinate vector, that $E$ is contained in a union of Whitney boxes with packing constant $C$ as in [(2.7.12)](duality-and-the-slice-norm.md#equation-constant-disk-limits-what-the-slice-estimate-forces), and

$$
\sum_j|\nabla\chi_j|\le C/d,\qquad
     \sum_j|\nabla^2\chi_j|\le C/d^2,\qquad d(t)=1-|t| .
$$

 With uniform constants there are algebra functions $B_j$, fixed by the data $F,p,\chi$ before choosing the singular vectors, satisfying

<a id="equation-physical-partitions-for-arbitrary-singular-vectors-results-3"></a>

$$
\begin{gathered}
\sum B_j=1,\qquad \sup\sum|B_j|\le C',\qquad Y_j\leftrightarrow M_{B_j}^*x, \\
\sum_j\left(\|Y_j(0)\|^2+ \int\ell\|Y_j'-\chi_j X'\|^2\,dA_0\right)=o(1), \\
\ell=\log(1/|t|^2),\quad dA_0=dx_1\,dx_2/\pi .
\end{gathered}
\tag{36.3.3}
$$

 In addition, $b$ in [(36.3.2)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-2) and a physical label $J$ can be chosen together so that

<a id="equation-physical-partitions-for-arbitrary-singular-vectors-results-4"></a>

$$
\|(M_{B_j}^*x)_j-e_J\otimes x\|_2=o(1),\qquad
                        \chi_J(b)>1/2 .
\tag{36.3.4}
$$

 The second requirement can be imposed everywhere. The collar contains at least one available label. These assertions are for arbitrary changes of rank and degree, at fixed packing and derivative constants. One label and point work on a whole singular array with the **sum** of the squared errors tending to zero. This includes an array of observations of $x$ by adjoint multipliers with **uniformly bounded stacked action**, also after amplification by the identity on the parent row space, by adding those observations to $x$ and rescaling. For growing arrays, separate norm bounds on each operator would not suffice.

For example the rounded partitions in [(19.2.42)](adaptive-disk-observations.md#equation-rounding-a-disk-partition-with-carleson-packing-statement-2)–[(19.2.46)](adaptive-disk-observations.md#equation-rounding-a-disk-partition-with-carleson-packing-smoothing) have the derivative estimates, the second by another differentiation of the smoothing kernel in [(19.2.46)](adaptive-disk-observations.md#equation-rounding-a-disk-partition-with-carleson-packing-smoothing). Their exceptional disks meet a packed family of Whitney boxes since each meets boundedly many boxes of comparable depth and [(19.2.43)](adaptive-disk-observations.md#equation-rounding-a-disk-partition-with-carleson-packing-statement-3) holds. For a countable partition one may first restrict to a compact subdisk, making a radial transition in the next octave to one extra dummy label which is then used on the collar. Only finitely many old labels occur there. The transition adds bounded packing. For any given finite array one can choose the subdisk so that the integral of $\ell\|X'\|^2$ outside it is arbitrarily small. By [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3)–[(36.3.4)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-4) the dummy label then has negligible squared mass. This truncation is used only when the partition itself is to be chosen for the array.

<a id="part-physical-partitions-for-arbitrary-singular-vectors-algebra-lifts-and-the-derivative-formula"></a>

#### (ii) Algebra lifts and the derivative formula

Use $Q_t=F G_t$ with $1-Q_t\in(p-t)A$ and a fixed uniform bound for $G_t$ from [(36.1.2)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2). Only fixed slack is needed in this section. Choose these columns smoothly on a neighborhood of the compact support of $\bar\partial\chi$. Locally vary the Blaschke factor in the residual and correct by a fixed algebra inverse as in [(36.1.2)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2), then use a smooth partition of unity. For each individual test the quotients by $p-t$ are uniformly bounded there. For instance division on the torus costs at most the reciprocal distance of the parameter compactum to the circle.

Take the disk solution operator in [(19.1.20)](adaptive-disk-observations.md#equation-iterating-the-scalar-level-extension-by-removing-domains-disk-integration-and-choices), now with normalized area in the integral and kernel rescaled accordingly. Put

$$
v_j(u)=\int K(u,t)G_t\,\bar\partial\chi_j(t)\,dA_0(t)\in A^m,
 \qquad
 B_j(\mathbf z)=\chi_j(p(\mathbf z))-F(\mathbf z)v_j(p(\mathbf z))(\mathbf z).
$$

 Indeed $\sum|\bar\partial\chi_j|$ is an admissible density by packing, so $\sup_u\sum\|v_j(u)\|_A\le C'$, $\sum v_j=0$, and $\bar\partial v_j=G_u\bar\partial\chi_j$. The solutions are smooth inside, continuous up to the boundary for these individual compactly supported data. Equivalently use the Jones kernel with density supported in the indicated compact set, whose exponential factors then extend across the circle in the first variable.

For precision about the shift symbol, put $\mathcal B_j(u)=\chi_j(u)-Fv_j(u)$ as an $A$-valued function. It has $\bar\partial\mathcal B_j(u)=(1-Q_u)\bar\partial\chi_j(u)$. Subtract its ordinary Cauchy potential with kernel $1/(u-t)$ and area $dA_0(t)$ to leave a holomorphic $A$-valued function continuous on the closed disk. Diagonal substitution $u=p$ in the holomorphic remainder gives an algebra function with symbol at $b$ equal to evaluation of its shift symbol there after setting $u=b$, by polynomial approximation in $u$. In the potential the diagonal gives the integral of $(1-Q_t)/(p-t)$ against $\bar\partial\chi_j$, an algebra function by cancellation. At symbol point $b$ it has the same substitution property by $A_p(b)=bI$, ignoring $t=b$ of area zero. Consequently

$$
A_{B_j}(b)=\chi_j(b)I-A_F(b)V_j(b),\qquad
   V_j(b)=A_{v_j(b)}(b),\qquad
   \bar\partial V_j(b)=A_{G_b}(b)\bar\partial\chi_j(b).
$$

 This proves the first two bounds of [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3), with no differentiability charge for the moving family $G_b$.

Write $H_j=\mathbb E_b[X^* A_{B_j}]$ for Poisson extension from the circle and $L=X^* A_F-h^*$ for the analytic function defined by this boundary formula. Put

$$
D_j=\chi_j X^*-L V_j-H_j,\qquad
          R=X^* A_F-L .
$$

 Both $(D_j)_j$ and $R$ have nontangential maximal functions of second norm $o(1)$. For $R$ use [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) with $F$, and the maximal estimate for $h$. For $D$ use [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) on the whole scaled row $B$ and add $R V_j$. The array estimates follow directly by summing [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) in the auxiliary space or by the same Hölder bound with its Hilbert norm. With $Y_j$ as in [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3),

<a id="equation-physical-partitions-for-arbitrary-singular-vectors-algebra-lifts-and-the-derivative-formula"></a>

$$
\bar\partial D_j=\chi_j X'^*-Y_j'^*+T_j,\qquad
       T_j=(\bar\partial\chi_j) R A_{G_b}(b) .
\tag{36.3.5}
$$

 Here $H_j$ has anti-analytic part $Y_j^*$, up to allocation of the constant. We used $A_F(b)A_{G_b}(b)=I$. At zero $H_j(0)=Y_j(0)^*$, so the constant estimate follows from [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) and $X(0)=o(1)$ in [(36.1.3)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3).

Use Green as in [(36.1.8)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-2)–[(36.1.9)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3) on radius $r<1$, with weight $\ell_r=\log(r^2/|b|^2)$. In the term with $\partial\bar\partial D$ the contribution $(\partial\chi)X'^*$ paired with $D$ has absolute weighted integral $o(1)$ by Cauchy–Schwarz, Green for $X$ and the Carleson estimate for $\ell(\sum|\nabla\chi_j|)^2dA_0$. The latter follows from packing near the boundary and integrability in the core. For $\partial T$ integrate by parts using $\ell_r=0$ on the outer circle. The inner boundary tends to zero since $a|\log a|\to0$ as the inner radius $a\downarrow0$. With $\sigma=\sum|\nabla\chi_j|$, the two resulting terms are bounded by

$$
C\left(\int\ell\sigma^2\|R\|^2dA_0\right)^{1/2}
       \left(\int_{|b|<r}\ell_r\|\nabla D\|^2dA_0\right)^{1/2}
 + C\int \frac{\sigma}{|b|}\|R\|\|D\|\,dA_0 .
$$

 The first coefficient is $o(1)$, the last term $o(1)$ by the maximal bounds and the Carleson estimate for $\sigma\,dA_0/|b|$. For these embeddings use tents over the level sets of the maximal function. The circular second means of $D$ are $o(1)$ uniformly. Green and absorption therefore give $\int\ell\|\nabla D\|^2dA_0=o(1)$ by increasing $r$ to one. The $T$ term in [(36.3.5)](#equation-physical-partitions-for-arbitrary-singular-vectors-algebra-lifts-and-the-derivative-formula) has vanishing weighted second norm. This proves [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3). In particular

<a id="equation-physical-partitions-for-arbitrary-singular-vectors-algebra-lifts-and-the-derivative-formula-2"></a>

$$
\sum_j\|M_{B_j}^*x\|^2=\|x\|^2+o(1)
\tag{36.3.6}
$$

 by [(2.7.13)](duality-and-the-slice-norm.md#equation-constant-disk-limits-what-the-slice-estimate-forces-2), since $\sum\chi_j^2=1$ off the packed set. The same packing estimate on arrays follows by normalization on components with $\|h_i\|\le\sqrt{\|h\|}\|x_i\|$, since the remaining components carry total squared mass at most $\|h\|$ if $\|h\|>0$. The zero-error case is immediate by individual invertibility. The same normalization applies to [(36.1.9)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3) for disk rows.

<a id="part-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers"></a>

#### (iii) A summable comparison at stopped centers

Here the filters $Q_b=F G_b$ are chosen afresh and have distance at most $\eta$ from the real interval $[0,1]$ everywhere, $Q_b=1$ modulo $(p-b)A$, $\|G_b\|\le K_\eta$. This follows from [(36.1.2)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) by polynomial compression as in [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent), applied to $1-Q_b$ and fixing the two endpoints, with initial slack sufficiently small. Take $\eta\to0$ so slowly that $K_\eta\|h\|\to0$. Choices can be Borel by the local correction above. Let $\widetilde v$ denote the physical wandering function for $v\in W$, with auxiliary spaces allowed. The fiber isometry of [Proposition 36.1.1(ii)](#part-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar-hypothesis) says that conditionally at $p=\xi$, with the fiber measure **including** the marginal density relative to $dm(\xi)$, the map $v\mapsto\widetilde v$ is an isometry and takes $X(\xi)$ to $x$. This holds simultaneously on a countable dense set and extends by continuity. Multiplication by $Q_b$ on this fiber restricts on that subspace to $A_{Q_b}(\xi)$. Indeed apply Wold intertwining to constant vectors and the fiber isometry. Interpret the assertions for each fixed $b$ almost everywhere in $\xi$, which suffices under a subsequent Poisson law. In particular, writing $B=A_{Q_b}$,

$$
\|B-B^*\|\le2\eta\ \text{a.e.},\qquad
 \int P_b(p)|1-Q_b|^2|\widetilde v|^2d\mu\le C\eta\|v\|^2 .
$$

 The latter follows from $|1-Q_b|^2\le\Re(1-Q_b)+C\eta$ and $B(b)=I$.

Put $q=3/2$, $u_b(f)=(\mathbb E_b\|f\|^q)^{1/q}$ on angular boundary functions, $d_b=\|X(b)\|$ in this section. Then

<a id="equation-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers"></a>

$$
\left(\mathbb E_b\|B X-X(b)\|^q\right)^{1/q}
             \le C\big(\eta u_b(X)+K_\eta u_b(h)\big)=:e_b.
\tag{36.3.7}
$$

 Indeed $B^*X=(L A_{G_b})^*+A_{G_b}^*h$ on the circle. Recenter at $b$ by an automorphism. The positive nonconstant Riesz projection annihilates the first term on the right, and on $BX$ gives $BX-X(b)$ in the recentered variables. Use its $L^q$ bound and the preceding estimate for $B-B^*$. The Hilbert version with absolute constant follows from the scalar Riesz inequality by random signs and the Khintchine inequalities on finite-dimensional truncations, then approximation.

Write $V_b=\widetilde{X(b)}$. For every $0<\alpha<1/4$ choose a measurable bit $c_b$ minimizing $|V_b-c_b x|$ pointwise. We have

<a id="equation-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers-2"></a>

$$
\int P_b(p)|V_b-c_b x|^2d\mu
    \le C\big(\alpha^{-2}\eta d_b^2+
          \alpha^2 d_b^2+ d_b^{2-q} e_b^q\big).
\tag{36.3.8}
$$

 To see this, on $|1-Q_b|>\alpha$ use bit zero and the wandering estimate. On its complement use bit one, where $|V_b-x|\le 2|Q_b x-V_b|+2\alpha |V_b|$. The zero bit is still available. At fixed $\xi$, the integral of the minimum squared error on this complement is at most both $d_b^2$ and $C\|B(\xi)X(\xi)-X(b)\|^2+C\alpha^2 d_b^2$ using the fiber norm. Use $\min(d_b^2,t^2)\le d_b^{2-q}t^q$ and integrate. This avoids summing the conditional second moments of $x$ along a path.

Let $Z_s$ be planar Brownian motion from zero until exit $T$. With Haar exit $\xi$, sample the physical pair on its fiber at $p=\xi$ using the preceding fiber measure. Thus expectations of physical quantities include the marginal density, and the law of the path alone for unweighted estimates is ordinary Brownian motion. Use $\mathbb E$ for ordinary path means and $\mathbb E_{\rm ph}$ when the physical sampling is included. In particular, for any path-dependent $W$-vector $v$, $\mathbb E_{\rm ph}|\widetilde v|^2=\mathbb E\|v\|^2$, also with any path restriction. Measurable realizations follow from finite sums and the isometry.

Suppose

$$
0=S_0<S_1<\cdots<S_{N-1}<S_N=T
$$

 are successive stops, with $N$ random, and at **every** stopping time before exit the conditional expected number of remaining interior stops, including a possible present one, is bounded by $D_0$. Write $b_j=Z_{S_j}$. For a continuous Hilbert martingale $M_s$ closed by its square-integrable terminal value,

<a id="equation-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers-3"></a>

$$
\mathbb E\sum_{j<N}\|M_{S_j}\|^2\le 4D_0\,\mathbb E\|M_T\|^2,\qquad
 \mathbb E\sum_{j<N}u_{b_j}(f)^2\le C D_0\|f\|_2^2 .
\tag{36.3.9}
$$

 Indeed stop on first reaching each height, use the conditional count bound, and integrate layers using Doob's inequality. For the second inequality use the Poisson martingale with terminal value $\|f(\xi)\|^q$, and Doob with exponent $2/q>1$. This applies to limits at exit by the usual stopped Hardy martingale representation.

Taking $V_j=V_{b_j}$, $c_j=c_{b_j}$ for $j<N$, set $V_N=x,c_N=1$. By the strong Markov property, [(36.3.8)](#equation-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers-2), [(36.3.9)](#equation-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers-3), Hölder on the sum and then $\alpha\downarrow0$,

<a id="equation-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers-4"></a>

$$
\mathbb E_{\rm ph}\sum_{j=0}^{N}|V_j-c_j x|^2=o(1),\qquad
     \mathbb E_{\rm ph}\sum_{j=0}^N c_j|x|^2=O_{D_0}(1).
\tag{36.3.10}
$$

 The bits need not be functions of the path alone. They have negligible drops, since

$$
\mathbb E_{\rm ph}\sum_{j<N}
        \langle V_j,V_j-V_{j+1}\rangle
    =\mathbb E\sum_{j<N}
        \langle X(b_j),X(b_j)-X(b_{j+1})\rangle=0 .
$$

 For the martingale sum use optional sampling on each $\{S_j<T\}$, with stops extended by $T$, and [(36.3.9)](#equation-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers-3) for absolute integrability. Replace the $V$'s by $c x$ using [(36.3.10)](#equation-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers-4) and Cauchy–Schwarz. Hence

<a id="equation-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers-5"></a>

$$
\mathbb E_{\rm ph}\big[|x|^2(c_0+\sum_{j<N}c_j(1-c_{j+1}))\big]
                       =o(1),
\tag{36.3.11}
$$

 where $X(0)=o(1)$ was also used.

<a id="part-physical-partitions-for-arbitrary-singular-vectors-the-last-intervals-and-a-physical-choice"></a>

#### (iv) The last intervals and a physical choice

Take $\Phi=(\overline a,\chi)$ and let $\mathcal Y$ be the Wold representative of the corresponding adjoint array in [(36.3.2)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-2)–[(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3). By [(36.1.9)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3) and [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3),

$$
\|\mathcal Y(0)\|^2+\int\ell\|\mathcal Y'-\Phi\otimes X'\|^2dA_0=o(1).
$$

 For fixed $\epsilon>0$, starting at zero take a new stop whenever $\Phi$ first moves by $\epsilon$ from its last stopped value. Terminate at exit. Continuity gives finite counts almost surely. The conditional count bound in [Proposition 36.3.1(iii)](#part-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers) holds with $D_0=C(1+\epsilon^{-2})$. Here are details for this uniform assertion.

For the analytic part the conditional expected sum of squared increments from any starting point is at most one by martingale orthogonality. For $\chi$ use Itô's formula for $|\chi-\chi(b_j)|^2$ on each successive interval. Its Laplacian in absolute value is bounded by $C\mathbf1_{\mathcal E}d^{-2}$, where $\mathcal E$ denotes the packed union of boxes, enlarged if needed by neighbors. The conditional expected integral of this density along a path from any $u$ to exit is uniformly bounded. Indeed by the disk Green formula integrate against $C\log(1/|\phi_u(t)|^2)dA_0(t)$, with $\phi_u(t)=(t-u)/(1-\bar u t)$. On $|\phi_u|\le1/2$ change variables and use comparability of depths. Else use $\log(1/|\phi_u|^2)\le C(1-|u|^2)d(t)/|1-\bar u t|^2$ and the Carleson bound on $\mathbf1_{\mathcal E}dA_0/d$, summing geometric rings as in [(19.2.47)](adaptive-disk-observations.md#equation-rounding-a-disk-partition-with-carleson-packing-a-disk-function-detecting-the-exceptional). These estimates apply first to a bounded number of stops and then by increasing that bound. Starting at any intervening stopping time, charge the first unfinished interval by one stop and apply the estimates to the remaining ones. This proves the count bound.

Consider the Hilbert martingale

$$
M_s=\int_0^s \Phi(b_{j(v)})\otimes dX(Z_v),\qquad
                         S_{j(v)}< v\le S_{j(v)+1}.
$$

 It has uniformly bounded second norm. By the isometry for stochastic integrals and Green for the disk from zero,

$$
\|\mathcal Y(\xi)-M_T\|_{L^2(\text{path})}\le \epsilon+o(1).
$$

 In fact integrating $D(Z_s)dZ_s$ up to exit has squared norm $\int\ell\|D\|^2dA_0$ for a square-integrable integrand of this form, by the Brownian occupation formula with the two real coordinates. Use the derivative comparison for $D=\mathcal Y'-\Phi\otimes X'$, then the oscillation bound on each interval against $dX$. The Hardy martingale identities follow by radial exhaustion and second-norm convergence.

One cannot add the absolute errors of [(36.3.10)](#equation-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers-4) over every earlier interval. Instead let $J_0=(N-k)_+$ for a fixed integer $k\ge1$. By conditioning at the individual $S_j$, [(36.3.9)](#equation-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers-3) gives

<a id="equation-physical-partitions-for-arbitrary-singular-vectors-the-last-intervals-and-a-physical"></a>

$$
\mathbb E\|M_{S_{J_0}}\|^2\le
   \sum_{j\ge1}\mathbb E[\mathbf1_{\{j<N\}}\|M_{S_j}\|^2
                        \Pr(N-j\ge k\mid\mathcal F_{S_j})]
           \le C D_0^2/k .
\tag{36.3.12}
$$

 Here $M_0=0$, and $N-j$ on the indicated event counts interior stops including the present one. No stopping property of $S_{J_0}$ is used. On the remaining at most $k$ intervals, pass to the physical realization and replace

$$
\sum_{J_0\le j<N}\Phi(b_j)\otimes(V_{j+1}-V_j)
     \quad\text{by}\quad
   \sum_{J_0\le j<N}\Phi(b_j)\otimes(c_{j+1}-c_j)x .
$$

 The second-norm cost is $o_{\epsilon,k}(1)$ by [(36.3.10)](#equation-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers-4). Except on a set of vanishing $|x|^2$-mass by [(36.3.11)](#equation-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers-5), the full sequence of bits has exactly one upward jump and no drops. For fixed $k$ the last sum has magnitude at most $C k|x|$ on the exceptional set. If the unique jump occurred before the retained intervals, then at least $k$ bits were one, which costs at most $C_{D_0}/k$ in $|x|^2$-mass by [(36.3.10)](#equation-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers-4). We conclude, first increasing $k$ and then decreasing $\epsilon$ after sequence limits, that

<a id="equation-physical-partitions-for-arbitrary-singular-vectors-the-last-intervals-and-a-physical-2"></a>

$$
\int\inf_{b\in\mathbb D}
       |\widetilde{\mathcal Y(\xi)}-\Phi(b)\otimes x|^2d\mu=o(1).
\tag{36.3.13}
$$

 Indeed every retained jump uses an interior starting point. Where there is no retained jump one may use the origin and the stated exceptional estimates. The infimum on the left is physical, so the auxiliary path can be integrated out.

Select $b$ within vanishing additive error in the integrand using a countable dense subset. This gives [(36.3.2)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-2). From [(36.3.6)](#equation-physical-partitions-for-arbitrary-singular-vectors-algebra-lifts-and-the-derivative-formula-2) and [(36.3.13)](#equation-physical-partitions-for-arbitrary-singular-vectors-the-last-intervals-and-a-physical-2), $\int(1-\|\chi(b)\|^2)|x|^2d\mu=o(1)$. The largest weight dominates the sum of squares. Choose the first largest label and on the exceptional set where its weight is at most $1/2$ change to a collar point and label. This gives [(36.3.4)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-4), since the squared distance of a probability vector to a largest coordinate vector is at most twice one minus twice its largest weight.

<a id="part-physical-partitions-for-arbitrary-singular-vectors-scope"></a>

#### (v) Scope

The construction gives a physical point for prescribed moving data. It does not interchange the choice of $b$ with the supremum over all moving symbols. The stopping rule changes with the symbols. In particular it is compatible with the counterexamples for coarse ties in [(25.3.83)](stopped-histories-and-physical-laws.md#equation-joint-projections-at-stopped-labels-scalar-and-vector-obstructions-with-the)–[(25.3.90)](stopped-histories-and-physical-laws.md#equation-joint-projections-at-stopped-labels-bounded-symbols-2). Nor does a small second-norm error on $x$ alone control its product with an arbitrary analytic vector in a second-norm ball. To use the physical comparisons simultaneously on further adjoint translates, include them in [(36.3.1)](#equation-physical-partitions-for-arbitrary-singular-vectors-results) before the choice of the bits. One possibility is to iterate [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3)–[(36.3.4)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-4) with different partitions on different branches, taking care that earlier data can still be read on the last physical array. Strictness and unrestricted quadratic approximation remain open.

<a id="proposition-one-physical-pair-for-all-bounded-length-words-in-moving"></a>

### Proposition 36.3.2. One physical pair for all bounded length words in moving monomials (conditional)

We use the simultaneous physical partition result of [Proposition 36.3.1](#proposition-physical-partitions-for-arbitrary-singular-vectors) and prove the modifications for moving powers. The order of choices in [(36.3.15)](#equation-one-physical-pair-for-all-bounded-length-assertion-2) is important. We obtain **radial** points, with radii free to depend on the physical pair, law, row and singular vector. Neither the Brownian history nor a prescribed tie rule is used to define them.

<a id="part-one-physical-pair-for-all-bounded-assertion"></a>

#### (i) Assertion

Assume $s=S_z(m,\delta)\le1$. Use any sequence of the following data, with $m,\delta$ fixed.

- $A=A(\mathbb D^2)$, $F\in A^{1\times m}$, $\delta\le |F|\le1$ on the closed bidisk.

- $\mu$ a probability on $\mathbb T^2$ of density bounded above and below by positive constants against normalized product Haar. The bounds may vary arbitrarily. Write $\mathcal H=\overline A^{L^2(\mu)}$.

- $x$ in $\mathcal H$ with an optional finite Hilbert multiplicity, $\|x\|\le1$, $\|T_F x\|\to0$. We write $T_g x=(M_{g_j}^*x)_j=P_{\mathcal H}(\overline g\otimes x)$ componentwise for a vector of symbols, using Hilbert norms and suppressing the identity on the multiplicity. Such a bounded array with vanishing $T_F$ norm is called singular.

For $d\ge1$ let $\mathcal W_d$ consist of the vector functions

<a id="equation-one-physical-pair-for-all-bounded-length-assertion"></a>

$$
g(z,w)=A_l(p_l)\cdots A_1(p_1)v,\quad l\le d,\qquad
 p_i=z^{a_i}w^{b_i},\quad a_i,b_i\in\mathbb Z_{\ge0},\quad a_i+b_i>0 .
\tag{36.3.14}
$$

 The disk functions $A_i$ are contractive matrices in operator norm between arbitrary finite Hilbert spaces, with $|v|\le1$. All dimensions, symbols and exponents may move. First take disk algebra matrices.

There exist positive Borel functions $r,t$ of $(\zeta,\omega)$ at each test, chosen **before** all symbols, such that for every fixed $d$

<a id="equation-one-physical-pair-for-all-bounded-length-assertion-2"></a>

$$
\boxed{\quad
 \sup_{g\in\mathcal W_d}
   \left\|T_g x-
     \overline{g(\zeta e^{-r},\omega e^{-t})}\otimes x\right\|_2=o(1).
 \quad}
\tag{36.3.15}
$$

 One can take $0<r,t\le1$. The same statement holds for $H^\infty$ disk matrices using Hardy boundary values. In particular at $x=1$ it applies to the three families of [(25.3.83)](stopped-histories-and-physical-laws.md#equation-joint-projections-at-stopped-labels-scalar-and-vector-obstructions-with-the), all at once, even allowing arbitrary postcomposition of every moving monomial by disk contractions as further tests.

Here is the method. Each observation will have a dyadic interval label or a zero label and will ask for an interval of allowed values of $a r+b t$. We verify that for every **fixed** number of words, two minima from their labels satisfy the interval requirements except on a set of vanishing $|x|^2$-mass. This verification keeps the individual labels fixed as more words are added. For a finite probability on arbitrarily many words, take a fixed number of independent samples. An extra word can strictly lower one of the two minima with probability at most two divided by the enlarged sample size. Finally finite separation and an atomless approximation give one pair for the entire ball.

<a id="part-one-physical-pair-for-all-bounded-physical-partition-operators-for-a-moving-monomial"></a>

#### (ii) Physical partition operators for a moving monomial

Use $p=z^a w^b$ as in [(36.3.14)](#equation-one-physical-pair-for-all-bounded-length-assertion), $U=M_p,\ T=U^*,\ E=UT$. Use the Wold identification $u\leftrightarrow X\in H^2(W)$, $W=\ker T$, and $M_g\leftrightarrow A_g$ relative to this $p$. The power shift is pure by equivalence of the individual Hardy norms. Put $dA_0=dx_1dx_2/\pi,\ \ell(q)=\log(1/|q|^2)$. We refer to $\ell\|X'\|^2dA_0$ as derivative energy.

Use a smooth finite partition $\chi=(\chi_j)$ as in [Proposition 36.3.1(i)](#part-physical-partitions-for-arbitrary-singular-vectors-results), constant on a collar and pure off a packed family of boxes, with the two derivative bounds there. There exist bounded linear operators $D_j$ and $D_0=I-E$ on $\mathcal H$, using 0 as a separate inactive label. They depend on $p,\chi,F,\mu$ before choosing the singular array $u$. The column operator $D=(D_j)_{j\ge0}$ has norm bounded in terms of the fixed data and partition bounds alone. On any singular array $u$ one has

<a id="equation-one-physical-pair-for-all-bounded-length-physical-partition-operators-for-a-moving"></a>

$$
\begin{aligned}
 &(D_j u)_j\ \text{singular},\qquad
 \|(D_j T_g u-T_g D_j u)_j\|=o(1),\\
 &\exists\,J:\quad \|(D_j u)_j-e_J\otimes u\|_2=o(1)
 \end{aligned}
\tag{36.3.16}
$$

 for arbitrary contraction rows $g\in A$ and a measurable physical label $J$, common to the entire array. For $x_+=Eu\leftrightarrow X$, $Y_j\leftrightarrow D_j u$, one has

<a id="equation-one-physical-pair-for-all-bounded-length-physical-partition-operators-for-a-moving-2"></a>

$$
\sum_{j\ne0}\left(\|Y_j(0)\|^2+
        \int\ell\|Y_j'-\chi_j X'\|^2dA_0\right)=o(1).
\tag{36.3.17}
$$

We give the details because an undelayed slice identity for a moving monomial would be a stronger input.

<a id="part-one-physical-pair-for-all-bounded-active-and-inactive-parts"></a>

#### (iii) Active and inactive parts

Use [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all)–[(36.1.14)](#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail-3) and [Proposition 36.2.3(ii)](#part-moving-monomial-actions-and-delayed-slices-normality-of-all-disk-functions-of-the-moving-inner-function) and [(36.2.18)](#equation-moving-monomial-actions-and-delayed-slices-application-at-unchanged-gap-2). The latter gives

<a id="equation-one-physical-pair-for-all-bounded-length-active-and-inactive-parts"></a>

$$
p Q_q=F G_q,\qquad 1-Q_q\in(p-q)A,\qquad
       \|G_q\|_\infty\le K_\alpha,\qquad
       \operatorname{dist}(Q_q,[0,1])\le\alpha
\tag{36.3.18}
$$

 for any fixed $\alpha>0$, all $q\in\mathbb D$. Indeed apply the polynomial compression of [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) fixing zero and one to the residual $\beta_q(p) H_0$ of [(36.2.18)](#equation-moving-monomial-actions-and-delayed-slices-application-at-unchanged-gap-2). Subtract from one and use divisibility by $1-\beta_q(p)H_0$. The resulting polynomial factor is uniformly bounded at this fixed slack. In particular only $p Q_q$ was divided by $F$.

Here are the precise consequences of [Proposition 36.2.3](#proposition-moving-monomial-actions-and-delayed-slices) used below. For singular $u$ the Wold coefficients of $Tu$ vanish in every fixed finite range by [(36.2.12)](#equation-moving-monomial-actions-and-delayed-slices). For $Tu$ the maximal estimate [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all), derivative formula [(36.1.9)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3)–[(36.1.10)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4) for disk rows, and vanishing of derivative energy on uniformly packed Whitney boxes in [(2.7.12)](duality-and-the-slice-norm.md#equation-constant-disk-limits-what-the-slice-estimate-forces)–[(2.7.13)](duality-and-the-slice-norm.md#equation-constant-disk-limits-what-the-slice-estimate-forces-2) hold by [Proposition 36.2.3(ii)](#part-moving-monomial-actions-and-delayed-slices-normality-of-all-disk-functions-of-the-moving-inner-function). For [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all), if $u\leftrightarrow Z$ and $Tu\leftrightarrow X_0$, on the circle $X_0^*=q(Z^*-Z(0)^*)$, so the delayed filter in [(36.3.18)](#equation-one-physical-pair-for-all-bounded-length-active-and-inactive-parts) gives the required analytic term with the extra analytic summand $-qZ(0)^* A_Q$. The same estimates apply to arrays by summing Hilbert squares. For a scalar assertion with a uniform trivial quadratic bound, normalize components with $\|T_F u_i\|\le\sqrt{\|T_F u\|}\|u_i\|$ and use the trivial bound on the others, of total squared norm at most $\|T_F u\|$. A zero error implies $u=0$ by individual invertibility. For the maximal assertion the trivial second-norm bound follows from the Hardy maximal estimates on the two terms in [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all).

In particular $U^j Tu$ is singular for each fixed $j\ge1$, and $T_g E u=E T_g u+o(1)$ even for arbitrary row contractions. Indeed [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) on the circle of radius $1/2$ implies every fixed Fourier slot of $A_g^*X_0$ is small, including the negative slots, since $X_0$ is small there. This proves the first claim with $g=F$, and the second by the slot $-1$ and invariance of $\ker T$ under $T_g$. Thus $x_+=Eu$ and $y=U x_+$ both have singular preimages under $T$, namely $y,U y$, so all the preceding estimates for $Tu$ apply to them. Also

$$
T_g U E u= U E T_g u+o(1)
$$

 by applying the commutation of $E$ to $y$ and using $T T_g y=T_g E u$.

The projection $E$ acts as a physical bit on any singular array. Apply [(36.1.11)](#equation-frequency-projections-on-approximate-null-vectors-the-projections-in-physical-space) first to $T_{z^a}u$ via the coordinate shift formula $T_{z^a}u=\bar\zeta^a\mathbf1_L u+o(1)$, then to $T_{w^b}$ on this singular output, using the identity for zero powers. Multiplying by $p$ gives $Eu=\mathbf1_{L\cap L'}u+o(1)$. In [(36.1.11)](#equation-frequency-projections-on-approximate-null-vectors-the-projections-in-physical-space) the common choice on a growing array follows by its proof with the common filters, summing [(36.1.4)](#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar)–[(36.1.5)](#equation-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar-2) before the majority vote, or by the same calculation on the Hilbert-valued array directly.

<a id="part-one-physical-pair-for-all-bounded-a-delayed-lift"></a>

#### (iv) A delayed lift

Use fixed slack in [(36.3.18)](#equation-one-physical-pair-for-all-bounded-length-active-and-inactive-parts) and form $v_j$ by the same disk kernel as [Proposition 36.3.1(ii)](#part-physical-partitions-for-arbitrary-singular-vectors-algebra-lifts-and-the-derivative-formula) with these $G_q$. They can be chosen smooth near the compact support of the derivatives. For $1-Q_{q_0}=\beta_{q_0}(p)k$, vary the Blaschke factor and correct $G$ by an individual inverse column times $p(\beta_{q_0}(p)-\beta_q(p))k$, using slack and a smooth partition of unity. Set

$$
B_j=p\chi_j(p)-Fv_j(p),\qquad D_j u=T_{B_j}U E u\quad(j\ne0)
$$

 with diagonal substitution as in [Proposition 36.3.1](#proposition-physical-partitions-for-arbitrary-singular-vectors). Then $B_j\in A,\ \sup\sum|B_j|\le C,\ \sum B_j=p$. The diagonal cancellation and symbol formula follow exactly by subtracting the Cauchy potential in [Proposition 36.3.1(ii)](#part-physical-partitions-for-arbitrary-singular-vectors-algebra-lifts-and-the-derivative-formula), now with numerator $p(1-Q_q)$, divisible by $p-q$. In particular

$$
A_{B_j}(q)=q\chi_j(q)I-A_F(q)V_j(q),\qquad
 \bar\partial V_j(q)=A_{G_q}(q)\bar\partial\chi_j(q).
$$

 These formulas and the absolute kernel bound give the column bound for $D$. Singularity of its output follows from that of $y$, commutation with the algebra adjoints and the column bound for $(T_{B_j})_j$. The commutation estimate in [(36.3.16)](#equation-one-physical-pair-for-all-bounded-length-physical-partition-operators-for-a-moving) follows from [Proposition 36.3.2(iii)](#part-one-physical-pair-for-all-bounded-active-and-inactive-parts).

Write $y\leftrightarrow Z=qX,\ h=T_F y$ in Wold coordinates, $L=Z^* A_F-h^*$ on the circle with analytic extension, $R=Z^*A_F-L$ in the disk. Let $H_j$ be the Poisson extension of $Z^*A_{B_j}$. The counterpart of [(36.3.5)](#equation-physical-partitions-for-arbitrary-singular-vectors-algebra-lifts-and-the-derivative-formula) is

<a id="equation-one-physical-pair-for-all-bounded-length-a-delayed-lift"></a>

$$
\begin{aligned}
 C_j &= \chi_j X^*-L V_j-H_j,\\
 \bar\partial C_j
     &= \chi_j X'^*-Y_j'^*+
        (\bar\partial\chi_j)\big((1-|q|^2)X^*+R A_{G_q}(q)\big).
 \end{aligned}
\tag{36.3.19}
$$

 Indeed $A_F(q)A_{G_q}(q)=q I$. By [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) for $y$ the nontangential maximal functions of $R$ and $(Z^* A_{B_j}-H_j)_j$ have vanishing second norms. This holds also for $(1-|q|^2)X$, by compact convergence to zero on each fixed subdisk and the uniform Hardy maximal bound outside. Since $qZ^*=|q|^2 X^*$, these estimates give the same bound on the array $C$. At zero use $H_j(0)=Y_j(0)^*$ and [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) with $Z(0)=0$.

For clarity the Green estimate of [Proposition 36.3.1(ii)](#part-physical-partitions-for-arbitrary-singular-vectors-algebra-lifts-and-the-derivative-formula) applies with $R$ in its majorants replaced by $\|R\|+(1-|q|^2)\|X\|$. The last term in [(36.3.19)](#equation-one-physical-pair-for-all-bounded-length-a-delayed-lift) has norm bounded by a constant times this majorant times $\sigma=\sum|\nabla\chi_j|$. Its squared integral against $\ell\,dA_0$ tends to zero since $\ell\sigma^2dA_0$ is Carleson. On differentiating once more, integrate that whole term by parts, giving $o(1)$ times the weighted gradient norm of $C$ plus $o(1)$ from the weight derivative, using $\sigma\,dA_0/|q|$ Carleson. The other mixed term with $(\partial\chi_j)X'^*$ is $o(1)$ by the first Carleson estimate. Use $\ell_R=\log(R^2/|q|^2)$ on each smaller disk of radius $R$ in this calculation and increase the radii after absorption. This proves [(36.3.17)](#equation-one-physical-pair-for-all-bounded-length-physical-partition-operators-for-a-moving-2).

<a id="part-one-physical-pair-for-all-bounded-physical-labels"></a>

#### (v) Physical labels

The proof of [Proposition 36.3.1(iii)](#part-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers)–[Proposition 36.3.1(iv)](#part-physical-partitions-for-arbitrary-singular-vectors-the-last-intervals-and-a-physical-choice) applies to $x_+$ with derivative transform $\chi$ alone. To verify the filter input, choose $\alpha$ in [(36.3.18)](#equation-one-physical-pair-for-all-bounded-length-active-and-inactive-parts) tending to zero so slowly that $K_\alpha\|T_F y\|\to0$. At a center $q$ write $B=A_{Q_q}$. Then $B(q)=I$, $\|B-B^*\|\le2\alpha$ on the circle by the fiber isometry, and the wandering estimate before [(36.3.7)](#equation-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers) holds with this same $Q_q$. The required boundary identity is now

$$
X^* B= Z^* A_F A_{G_q}=L A_{G_q}+h^* A_{G_q}.
$$

 The first equality uses $y=U x_+$ and $p Q_q=F G_q$. Hence the recentered Riesz proof of [(36.3.7)](#equation-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers) works with $h=T_F y$, which suffices for [(36.3.8)](#equation-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers-2)–[(36.3.12)](#equation-physical-partitions-for-arbitrary-singular-vectors-the-last-intervals-and-a-physical). The physical fiber isometry used there follows from the shift pairing for all integer powers of $p$, exactly as in [Proposition 36.1.1(ii)](#part-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar-hypothesis). The pushforward of product Haar by a nonconstant monomial is Haar. The estimates apply to arrays and $X(0)=o(1)$ by [Proposition 36.3.2(iii)](#part-one-physical-pair-for-all-bounded-active-and-inactive-parts). Formula [(36.3.17)](#equation-one-physical-pair-for-all-bounded-length-physical-partition-operators-for-a-moving-2) is the derivative input for [(36.3.13)](#equation-physical-partitions-for-arbitrary-singular-vectors-the-last-intervals-and-a-physical-2), and the sum of squared active output norms is $\|x_+\|^2+o(1)$ by packing. Thus $(D_j u)_{j\ne0}=e_{J_+}\otimes x_++o(1)$ physically. Combine with the bit for $Eu$, using label 0 on its complement, to finish [(36.3.16)](#equation-one-physical-pair-for-all-bounded-length-physical-partition-operators-for-a-moving). In particular, all operators in [(36.3.16)](#equation-one-physical-pair-for-all-bounded-length-physical-partition-operators-for-a-moving) were fixed using **fixed** slack before this last comparison.

<a id="part-one-physical-pair-for-all-bounded-reading-angular-information-from-derivative-energy"></a>

#### (vi) Reading angular information from derivative energy

We give an elementary auxiliary estimate. For $X\in H^2(W)$, a Borel angular set $L$, and $h$ the Poisson extension of $\mathbf1_L$, one has

<a id="equation-one-physical-pair-for-all-bounded-length-reading-angular-information-from-derivative-energy"></a>

$$
\int_L\|X(\xi)\|^2dm(\xi)
  \le \|X(0)\|^2+
      C\|X\|_2
      \left(\int \ell\, h^{1/2}\|X'\|^2dA_0\right)^{1/2}.
\tag{36.3.20}
$$

 For a proof use Green on $|q|<R$ for $(h+\tau)^{3/2}\|X\|^2$, $0<\tau<1$. The positive term from the power of the harmonic function controls

$$
I_R=\int_{|q|<R}\ell_R
              (h+\tau)^{-1/2}|\nabla h|^2\|X\|^2 dA_0.
$$

 The mixed term is bounded by $C I_R^{1/2}\|X\|_2$ by Cauchy–Schwarz and Green for $X$. The circular means are $O(\|X\|_2^2)$, so $I_R\le C\|X\|_2^2$. Apply Green to $h\|X\|^2$. Its mixed term is bounded by $C I_R^{1/2}(\int\ell (h+\tau)^{1/2}\|X'\|^2 dA_0)^{1/2}$, and its derivative energy term is bounded by the right side of [(36.3.20)](#equation-one-physical-pair-for-all-bounded-length-reading-angular-information-from-derivative-energy) without the constant term. Increase $R$ to one using $H^2$ convergence of $X$ and bounded radial convergence of $h$ almost everywhere, then decrease $\tau$ to zero. This gives [(36.3.20)](#equation-one-physical-pair-for-all-bounded-length-reading-angular-information-from-derivative-energy). In physical variables its left side equals $\int_{\{p\in L\}} |u|^2d\mu$ when $X$ represents $u$.

<a id="part-one-physical-pair-for-all-bounded-partitions-with-radial-intervals"></a>

#### (vii) Partitions with radial intervals

Fix a tolerance $0<\eta<1/4$ and a disk algebra vector contraction $f$. We construct a partition usable in [Proposition 36.3.2(ii)](#part-one-physical-pair-for-all-bounded-physical-partition-operators-for-a-moving-monomial) with the following additional structure. Use angular coordinates in turns, $y=1-|q|$, dyadic intervals $I$ of length $H_I\le1/4$ and boxes $I\times(H_I/2,H_I]$, with an arbitrary endpoint convention.

There is a packed collection of marked dyadic intervals including all intervals of length $1/4$. Give each box the label of its smallest marked ancestor, including itself. Certain marked intervals are declared bad, with both children marked, so such a label only occurs in its own box. For each good label $I$ fix $|c_I|\le1$ such that throughout all boxes labeled by it,

<a id="equation-one-physical-pair-for-all-bounded-length-partitions-with-radial-intervals"></a>

$$
|f(q)-c_I|\le\eta .
\tag{36.3.21}
$$

 These statements follow from [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2)–[(6.5.4)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-3) with a small change of coordinates and labeling. Here are details. Mark the tops of length $1/4$, then stop successively when the Hilbert boundary mean $m_J$ differs by more than $h=\eta/100$ from the last stopped mean. The stopped intervals are packed by martingale orthogonality. Declare a box bad if the oscillation on the angular interval times depths $[hH_I,H_I]$ exceeds $h$. A segment gives a point with derivative norm $\ge c h/H_I$, and the submean estimate on a disk of radius $c' hH_I$ charges at least $c_h H_I$ in $(1-|q|)|f'|^2dA_0$ on a fixed enlargement. These enlargements have bounded overlap depending on $h$, so the bad intervals are packed by the disk energy estimate [(36.1.8)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-2). Mark them and both children in addition to the original stops. For every good marked label use the mean at its most recent original stop. On a good box the angular mean at depth $hH_I$ differs from its boundary mean by $O(h)$ with absolute constant at most 2. Indeed integrate $f(q)dq/q$ around the annular rectangle, bounding the radial sides by $2\log(1/(1-hH_I))$ before dividing by $2\pi H_I$. Oscillation and the original stopping rule give [(36.3.21)](#equation-one-physical-pair-for-all-bounded-length-partitions-with-radial-intervals) also on all good boxes retaining this label.

Smooth the label indicators as in [(19.2.46)](adaptive-disk-observations.md#equation-rounding-a-disk-partition-with-carleson-packing-smoothing), using a small fixed multiple of $1-|q|^2$ as radius and a dummy label on the core $y>1/4$. Truncate on a sufficiently thin boundary collar by a smooth radial transition over one octave to a dummy label. There are then only finitely many labels. Choose the collar for the particular active input so that the derivative energy in the modified outer region is negligible. This is possible separately at each node below, to any prescribed positive accuracy. Derivative sums of order $j=1,2$ are bounded by $C_j/y^j$ by differentiating the kernel and cutoff.

We specify the packing and the geometry that will be used. Take the core, bad boxes, the top edge at depth $H_I$ and both vertical sides of every marked tent $I\times(0,H_I]$, and the transition octave. For any fixed $M$ their neighborhoods in boxes of comparable depths and within $M$ times the local depth angularly are packed. One may also enlarge depths by any fixed factor depending on $M$. For the vertical sides use the grid argument in [Proposition 19.2.5(iii)](adaptive-disk-observations.md#part-rounding-a-disk-partition-with-carleson-a-closed-set-containing-the-interfaces). Over a testing interval of size $s$, sides from marks of length at most $C_M s$ cost $O_M(H_I)$ each, summed by packing on an enlarged interval. The longer marks contribute only boundedly many distinct dyadic rays in the enlargement, each costing $O_M(s)$. Tops and boxes follow directly by packing, and one whole octave is uniformly packed. The smoothed partition is a single unchanged label off such a packed set and the outer dummy collar. On the collar beyond the transition it is also pure.

For $\xi\in I$ let $H'_I(\xi)$ be the largest length of a proper marked descendant of $I$ containing $\xi$, using zero if none. If a point $q$ is outside the enlarged packed set, has a good label $I$ of weight one, and $y\le H_I$, then

<a id="equation-one-physical-pair-for-all-bounded-length-partitions-with-radial-intervals-2"></a>

$$
\operatorname{dist}_{\mathbb T}(\xi,\arg q/(2\pi))\le M y
    \quad\Longrightarrow\quad
              \xi\in I,\qquad H'_I(\xi)\le y .
\tag{36.3.22}
$$

 Here we identify angles with turns. Indeed the indicated short arc crosses no marked side of height at least $y$. The point has no proper descendant mark containing it at that depth. Also on a ray $\xi\in I$ the **original** labeling, before smoothing or truncating, is $I$ throughout $H'_I(\xi)<y<H_I$. Hence [(36.3.21)](#equation-one-physical-pair-for-all-bounded-length-partitions-with-radial-intervals) holds for the original symbol along this entire radial interval, including the part that might later be truncated. The core and bad labels have negligible active output mass by [(36.3.17)](#equation-one-physical-pair-for-all-bounded-length-physical-partition-operators-for-a-moving-2) and packing, and the same holds for the dummy collar by its choice.

<a id="part-one-physical-pair-for-all-bounded-individual-word-trees-and-their-simultaneous-refinements"></a>

#### (viii) Individual word trees and their simultaneous refinements

All errors below tend to zero for fixed tolerance $\eta$, fixed maximum word length and fixed number of trees under consideration, uniformly over the data in these classes. We spell out two bookkeeping rules.

First, a uniform conclusion for singular arrays, with a trivial bound $C\|u\|$ on its norm error, applies with **summed squared errors** to any finite moving collection of arrays $u_i$ with $\sum\|u_i\|^2=O(1),\ \sum\|T_Fu_i\|^2=o(1)$, even if the monomials, symbols and partitions differ by index. Use the normalization argument in [Proposition 36.3.2(iii)](#part-one-physical-pair-for-all-bounded-active-and-inactive-parts) with the total error norm. Equivalently, a bounded conclusion failing in sum gives a subsequence of normalized singular inputs violating it. The same argument applies to one-sided nonnegative excesses with a trivial bound. In using existence assertions one may minimize the norm error up to any vanishing excess in the total squared sum. For a finite physical label output choose a pointwise closest coordinate vector times the input, resolving ties by enumeration. This minimizes the squared error.

Second, for every word construct a separate tree of singular arrays $u_\nu$, starting at $x$ and the initial vector $v$ in [(36.3.14)](#equation-one-physical-pair-for-all-bounded-length-assertion). At level $i$ let $v_{\rm in}$ be the constant inherited along that branch and observe the disk vector

$$
f(q)=A_i(q)v_{\rm in}.
$$

 Use [Proposition 36.3.2(vii)](#part-one-physical-pair-for-all-bounded-partitions-with-radial-intervals) at $p_i$, truncating so the total discarded active energy across the generation tends to zero. For example make each tail less than the squared norm of its input times an arbitrary common positive null sequence, treating zero inputs separately. Split $u_\nu$ into $u_{\nu j}=D_j u_\nu$. The next constant is $f(0)$ at label 0, $c_I$ for a good label, and zero at a bad or dummy label. The finite trees may have arbitrary branching. Take the common physical label of [(36.3.16)](#equation-one-physical-pair-for-all-bounded-length-physical-partition-operators-for-a-moving) on the array $(u_\nu,T_g u_\nu)$ for the **whole** word $g$. Use these labels successively to partition the physical torus into sets $E_\nu$ at each generation. Commutation in [(36.3.16)](#equation-one-physical-pair-for-all-bounded-length-physical-partition-operators-for-a-moving) and the first rule prove

<a id="equation-one-physical-pair-for-all-bounded-length-individual-word-trees-and-their-simultaneous"></a>

$$
\begin{aligned}
   &\sum_\nu\big(\|u_\nu-\mathbf1_{E_\nu}x\|_2^2
      +\|T_g u_\nu-\mathbf1_{E_\nu} T_g x\|_2^2\big)=o(1),\\
   &\sum_\nu\|T_F u_\nu\|^2=o(1),\qquad
                  \sum_\nu\|u_\nu\|^2=\|x\|^2+o(1).
 \end{aligned}
\tag{36.3.23}
$$

 Indeed $(T_g u_\nu)_\nu$ stays singular by adjoint commutation and contraction. Replacing the input by its physically restricted target *after* a physical label approximation preserves the previous total squared error because the labels are disjoint. This avoids multiplying a tolerance $\eta$ by the column bounds of [Proposition 36.3.2(ii)](#part-one-physical-pair-for-all-bounded-physical-partition-operators-for-a-moving-monomial). Exceptional paths visiting any bad or dummy label have vanishing $|x|^2$-mass by [(36.3.17)](#equation-one-physical-pair-for-all-bounded-length-physical-partition-operators-for-a-moving-2), [Proposition 36.3.2(vii)](#part-one-physical-pair-for-all-bounded-partitions-with-radial-intervals) and [(36.3.23)](#equation-one-physical-pair-for-all-bounded-length-individual-word-trees-and-their-simultaneous).

<a id="part-one-physical-pair-for-all-bounded-consistency-on-common-leaves"></a>

#### (ix) Consistency on common leaves

For a fixed number of separately constructed trees there are singular arrays $u_\lambda$ on the joint leaves $E_\lambda$ given by the intersections of their physical sets, such that

<a id="equation-one-physical-pair-for-all-bounded-length-consistency-on-common-leaves"></a>

$$
\sum_\lambda\|u_\lambda-\mathbf1_{E_\lambda}x\|_2^2=o(1),
 \qquad \sum_\lambda\|T_F u_\lambda\|^2=o(1) .
\tag{36.3.24}
$$

 In addition, at every stage along the joint leaves, using the operator $D^\nu$ and the outgoing index $j=j(\lambda)$ of the relevant original node,

<a id="equation-one-physical-pair-for-all-bounded-length-consistency-on-common-leaves-2"></a>

$$
\sum_\lambda\|D^\nu u_\lambda-
                            e_{j(\lambda)}\otimes u_\lambda\|^2=o(1).
\tag{36.3.25}
$$

 For a single tree one can use exactly its $u_\lambda$ from [(36.3.23)](#equation-one-physical-pair-for-all-bounded-length-individual-word-trees-and-their-simultaneous).

Here are details that allow the individual physical labels to remain unchanged. Refine intersections one tree at a time and one generation at a time. At a node $\nu$ of the next split group the current arrays $v_\rho$ whose sets $L_\rho$ partition $E_\nu$, with $v_\rho=\mathbf1_{L_\rho}x$ up to vanishing summed squared error and with vanishing summed squared singularity errors. Apply [(36.3.16)](#equation-one-physical-pair-for-all-bounded-length-physical-partition-operators-for-a-moving) to

$$
u_\nu\ \oplus\ (v_\rho)_{\rho}
$$

 using the **original** operators of this node. In the original $u_\nu$ component the new common physical label agrees with the original one up to vanishing $|u_\nu|^2$-mass, in sum over the nodes. This follows by comparing both coordinate approximations to $D^\nu u_\nu$, since distinct coordinate vectors have squared distance two. The disagreement therefore has vanishing $\sum_\rho |v_\rho|^2$-mass in the same sum, by [(36.3.23)](#equation-one-physical-pair-for-all-bounded-length-individual-word-trees-and-their-simultaneous) and the current approximation to $\mathbf1_{L_\rho}x$. Thus $D^\nu_j v_\rho$ gives the desired refinement with the original physical labels and stays singular in sum. The induction starts with $x$. Finally repeat this comparison without refining, using **all final arrays below each original node** as the $v_\rho$'s. Their targets already lie on the assigned outgoing physical labels. This proves [(36.3.25)](#equation-one-physical-pair-for-all-bounded-length-consistency-on-common-leaves-2) and applies also to the single original tree. Operators need not be recomputed for the extra arrays or moved across a long product.

<a id="part-one-physical-pair-for-all-bounded-what-an-individual-assigned-label-implies"></a>

#### (x) What an individual assigned label implies

For assertions at joint leaves we can work on normalized singular sequences of leaf vectors satisfying [(36.3.25)](#equation-one-physical-pair-for-all-bounded-length-consistency-on-common-leaves-2) individually with $o(1)$ error. Indeed the number of stages is fixed. Discard leaves with any relative norm error larger than a slowly decreasing threshold, of total squared mass $o(1)$, by [(36.3.24)](#equation-one-physical-pair-for-all-bounded-length-consistency-on-common-leaves)–[(36.3.25)](#equation-one-physical-pair-for-all-bounded-length-consistency-on-common-leaves-2). Any violation of a uniform conclusion on the others supplies a normalized sequence. Also omit bad or dummy paths as allowed by [(36.3.23)](#equation-one-physical-pair-for-all-bounded-length-individual-word-trees-and-their-simultaneous)–[(36.3.24)](#equation-one-physical-pair-for-all-bounded-length-consistency-on-common-leaves).

Write $u$ for such a normalized vector. At an inactive label $Eu=o(1)$, and

$$
\|T_{f(p)}u-\overline{f(0)}\otimes u\|=o(1)
$$

 by division of $f-f(0)$ by the disk variable, of quotient norm at most two. At a good active label $I$, $u-Eu=o(1)$ by the inactive component in [(36.3.25)](#equation-one-physical-pair-for-all-bounded-length-consistency-on-common-leaves-2). In Wold coordinates $Eu\leftrightarrow X$, [(36.3.17)](#equation-one-physical-pair-for-all-bounded-length-physical-partition-operators-for-a-moving-2), [(36.3.25)](#equation-one-physical-pair-for-all-bounded-length-consistency-on-common-leaves-2) and Green give

<a id="equation-one-physical-pair-for-all-bounded-length-what-an-individual-assigned-label-implies"></a>

$$
\|X(0)\|^2+\int \ell |1-\chi_I|^2\|X'\|^2 dA_0=o(1).
\tag{36.3.26}
$$

 By [Proposition 36.3.2(vii)](#part-one-physical-pair-for-all-bounded-partitions-with-radial-intervals) and packing, all but vanishing derivative energy lies on the original label $I$, with $y/H_I\to0$ in this energy measure. For the ratio assertion, any fixed lower bound on $y/H_I$ places the labeled boxes in a fixed enlargement of the marked top edge. The core and transition cost $o(1)$, and $\chi_I=0$ on the outer dummy collar. [Proposition 36.2.3](#proposition-moving-monomial-actions-and-delayed-slices)'s active [(36.1.10)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4) for $f-c_I$ and for the power $q^{1/H_I}$ therefore yields

<a id="equation-one-physical-pair-for-all-bounded-length-what-an-individual-assigned-label-implies-2"></a>

$$
\|T_{f(p)}u-\bar c_I\otimes u\|\le\eta+o(1),
         \qquad \|T_p^{1/H_I}u\|=1-o(1).
\tag{36.3.27}
$$

 The reciprocal lengths are integers.

For a single word let $c_g(\zeta,\omega)$ be its physically selected final constant. Telescope the matrix product at each original leaf, using frozen preceding inputs and keeping later factors unchanged. Multiplication of a vector symbol by a later matrix contraction acts on the corresponding array of adjoints by the adjoint of the multiplier of its transpose, a contraction also in the presence of the auxiliary identity. Thus the norm cost on the normalized leaf is at most $d\eta+o(1)$ by [(36.3.27)](#equation-one-physical-pair-for-all-bounded-length-what-an-individual-assigned-label-implies-2) and the inactive conclusion. On discarded leaves use cost at most two times the norm. Returning to [(36.3.23)](#equation-one-physical-pair-for-all-bounded-length-individual-word-trees-and-their-simultaneous) gives

<a id="equation-one-physical-pair-for-all-bounded-length-what-an-individual-assigned-label-implies-3"></a>

$$
\|T_g x-\overline{c_g}\otimes x\|_2
                               \le d\eta+o(1).
\tag{36.3.28}
$$

 This estimate is for each original tree before forming any joint leaves.

<a id="part-one-physical-pair-for-all-bounded-two-minima-work-for-every-fixed-finite-list"></a>

#### (xi) Two minima work for every fixed finite list

For every word define two physical numbers $R_g,S_g$ by taking the minima along its own selected path

<a id="equation-one-physical-pair-for-all-bounded-length-two-minima-work-for-every-fixed"></a>

$$
\begin{gathered}
R_g=\min\big(\{1\}\cup\{H_I/(2a_i):\ I\text{ good active at }i,\ a_i>0\}\big), \\
S_g=\min\big(\{1\}\cup\{H_I/(2b_i):\ I\text{ good active at }i,\ b_i>0\}\big).
\end{gathered}
\tag{36.3.29}
$$

 For any fixed number of words take $r_*=\min_g R_g,\ t_*=\min_g S_g$. Then outside a set of $|x|^2d\mu$-measure $o(1)$,

<a id="equation-one-physical-pair-for-all-bounded-length-two-minima-work-for-every-fixed-2"></a>

$$
|g(\zeta e^{-r_*},\omega e^{-t_*})-c_g(\zeta,\omega)|
                      \le d\eta\qquad\text{for every listed }g.
\tag{36.3.30}
$$

 The exceptional mass is uniform for that fixed count, with no condition on the exponents or their ratios.

Work on a normalized joint leaf as in [Proposition 36.3.2(x)](#part-one-physical-pair-for-all-bounded-what-an-individual-assigned-label-implies). The two minima are constant there. For any fixed $C$, on such sequences

<a id="equation-one-physical-pair-for-all-bounded-length-two-minima-work-for-every-fixed-3"></a>

$$
\begin{aligned}
    \|T_{z^A w^B}u\|=1-o(1)
       \quad\text{whenever}\quad
    0\le A\le C/r_*,\qquad 0\le B\le C/t_*
 \end{aligned}
\tag{36.3.31}
$$

 for integer $A,B$. Indeed if $r_*<1$ is attained at $I,i$, [(36.3.27)](#equation-one-physical-pair-for-all-bounded-length-what-an-individual-assigned-label-implies-2) and contraction imply $\|T_{z^{a_i/H_I}}u\|=1-o(1)$. By the coordinate octave estimate [(36.1.3)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3) this persists up to any fixed multiple of that exponent, and $1/r_*=2a_i/H_I$. When $r_*=1$ use vanishing of the fixed initial coordinate slots by [(36.1.3)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3). The same holds for the other coordinate. To combine them, the coordinate range projection $E_B=M_{w^B}T_{w^B}$ nearly fixes $u$ and by [(36.1.14)](#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail-3) nearly commutes there with $T_{z^A}$. Consequently $\|E_B T_{z^A}u\|=1-o(1)$, which gives [(36.3.31)](#equation-one-physical-pair-for-all-bounded-length-two-minima-work-for-every-fixed-3). Zero exponents use the identity.

At any observation put $\Delta=a_i r_*+b_i t_*>0$. At an inactive label $\Delta\to\infty$ on normalized sequences, since otherwise [(36.3.31)](#equation-one-physical-pair-for-all-bounded-length-two-minima-work-for-every-fixed-3) contradicts $\|T_{p_i}u\|=o(1)$. Thus the observation differs from $f(0)$ by at most $2e^{-\Delta}\le\eta$ eventually. At a good active label $I$ we have

$$
0<\Delta\le H_I,\qquad
          \|T_{p_i}^{\lfloor1/\Delta\rfloor}u\|=1-o(1)
$$

 by [(36.3.29)](#equation-one-physical-pair-for-all-bounded-length-two-minima-work-for-every-fixed), [(36.3.31)](#equation-one-physical-pair-for-all-bounded-length-two-minima-work-for-every-fixed-3). Applying the active [(36.1.10)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4) again, $y/\Delta\to0$ in derivative energy for $X$ representing $Eu$ at this observation. Indeed on $y\ge c\Delta$ the squared power modulus is at most $e^{-c}$ as $\Delta\le1/4$.

Use the bad angular set

$$
L=(\mathbb T\setminus I)\cup
                   \{\xi\in I:H'_I(\xi)\ge\Delta/2\}.
$$

 For each fixed $M\ge1$, outside derivative energy $o_M(1)$, [(36.3.26)](#equation-one-physical-pair-for-all-bounded-length-what-an-individual-assigned-label-implies), packing and $y/\Delta\to0$ allow use of [(36.3.22)](#equation-one-physical-pair-for-all-bounded-length-partitions-with-radial-intervals-2) with $y<\Delta/2$. Thus the angular distance from the center angle to $L$ is at least $M y$, and its Poisson probability is at most $C/M$, by integrating the circle kernel. By [(36.3.20)](#equation-one-physical-pair-for-all-bounded-length-reading-angular-information-from-derivative-energy), first taking sequence limits and then $M\to\infty$, we have

$$
\int_{\{p_i\in L\}}|u|^2d\mu=o(1)
$$

 since $u-Eu=o(1)$. For the other angles, $H'_I(p_i)<\Delta/2$ and

$$
H'_I(p_i)<1-e^{-\Delta}<H_I .
$$

 Here $p_i$ in the angle conditions means the physical boundary argument of $p_i(\zeta,\omega)$. This proves [(36.3.21)](#equation-one-physical-pair-for-all-bounded-length-partitions-with-radial-intervals) for the chosen radial point. Null sets at dyadic endpoints have zero physical mass by absolute continuity. Summing back over leaves via [(36.3.24)](#equation-one-physical-pair-for-all-bounded-length-consistency-on-common-leaves) and over the fixed list of stages proves the observation estimates simultaneously outside vanishing mass. Telescoping the evaluated products gives [(36.3.30)](#equation-one-physical-pair-for-all-bounded-length-two-minima-work-for-every-fixed-2).

<a id="part-one-physical-pair-for-all-bounded-one-pair-before-the-supremum"></a>

#### (xii) One pair before the supremum

<a id="part-one-physical-pair-for-all-bounded-arbitrary-mixtures"></a>

#### (xiii) Arbitrary mixtures

Give a finite list of words of depth at most $d$ arbitrary probability weights. Use their separate trees as above. Take $k\ge1$ independent words with these probabilities and put $r,t$ equal to their two minima. For an independent extra word $g$, at each fixed physical point the probability that $R_g<r$ or $S_g<t$ is at most $2/(k+1)$. For each coordinate only one sample can be the strict minimum, and ties cause no change. Otherwise the pair is unchanged by adjoining $g$ to the list. Applying [(36.3.30)](#equation-one-physical-pair-for-all-bounded-length-two-minima-work-for-every-fixed-2) to the enlarged list, uniformly for fixed $k,d,\eta$, and integrating over the draws, gives

$$
\mathbb E\int |g(\zeta e^{-r},\omega e^{-t})-c_g|^2
                            |x|^2d\mu
            \le d^2\eta^2+8/(k+1)+o(1).
$$

 Use [(36.3.28)](#equation-one-physical-pair-for-all-bounded-length-what-an-individual-assigned-label-implies-3) and the triangle inequality in the joint second norm. Some choice of the first $k$ words then gives a Borel pair with weighted mean **squared** loss at most

<a id="equation-one-physical-pair-for-all-bounded-length-arbitrary-mixtures"></a>

$$
\left(d\eta+\sqrt{d^2\eta^2+8/(k+1)}+o(1)\right)^2,
 \qquad
  L_g(\zeta,\omega;r,t)=
      |T_g x-\overline{g(\zeta e^{-r},\omega e^{-t})}\otimes x|^2 .
\tag{36.3.32}
$$

 Fixing $d$, increasing $k$ and decreasing $\eta$ after sequence limits proves

<a id="equation-one-physical-pair-for-all-bounded-length-arbitrary-mixtures-2"></a>

$$
\sup_{\text{finite probabilities }\pi\text{ on }\mathcal W_d}
         \inf_{0<r,t\le1}\int\sum_g\pi(g)L_g\,d\mu=o(1).
\tag{36.3.33}
$$

 Here the infimum uses Borel functions of the physical point. Neither the proof nor the little-oh depends on the size of the support of $\pi$.

<a id="part-one-physical-pair-for-all-bounded-compact-radii-and-finite-approximation-at-a-fixed-test"></a>

#### (xiv) Compact radii and finite approximation at a fixed test

We justify the remaining order exchange. The constants and finite nets of this subsection may depend arbitrarily on the **individual** test. For every vector contraction $g$ analytic in the bidisk algebra, put $g_\tau(z,w)=g(e^{-\tau}z,e^{-\tau}w)$. Then

<a id="equation-one-physical-pair-for-all-bounded-length-compact-radii-and-finite-approximation-at"></a>

$$
\lim_{\tau\downarrow0}
               \sup_g\|T_g x-T_{g_\tau}x\|_2=0.
\tag{36.3.34}
$$

 Indeed write $d\mu=\rho\,dm_2$ with $0<c\le\rho\le C$. Under unweighted Hardy identification the scalar positive metric operator $P_+ M_\rho|_{H^2}$ is invertible with inverse norm at most $1/c$, and

$$
T_g x=(P_+M_\rho|_{H^2})^{-1}
                         P_+(\overline g\otimes(\rho x)).
$$

 Here $P_+$ retains nonnegative indices in both coordinates and the formula is componentwise. Approximate $\rho x$ by a fixed trigonometric vector polynomial in unweighted second norm. The output error is uniformly bounded by $\sqrt C/c$ times this approximation error. For the polynomial only finitely many Taylor coefficients of $g$ are used and their Euclidean norms are at most one. This proves [(36.3.34)](#equation-one-physical-pair-for-all-bounded-length-compact-radii-and-finite-approximation-at).

For [(36.3.14)](#equation-one-physical-pair-for-all-bounded-length-assertion) the dilation $g_\tau$ stays in the class, by dilating the $i$-th matrix argument by $e^{-(a_i+b_i)\tau}$. Apply [(36.3.33)](#equation-one-physical-pair-for-all-bounded-length-arbitrary-mixtures-2) to the mixture of dilated words. By [(36.3.34)](#equation-one-physical-pair-for-all-bounded-length-compact-radii-and-finite-approximation-at) the original words can therefore be tested on the compact radius rectangle $[\tau,1+\tau]^2$, adding only arbitrarily small error for each test. To retain the cap 1 in the assertion, replace larger coordinates by 1. Along either such radial segment Cauchy's estimate bounds the variation of every bidisk vector contraction by $C_0\tau$, with absolute $C_0$, since that coordinate has modulus at most $e^{-1}$. Thus [(36.3.33)](#equation-one-physical-pair-for-all-bounded-length-arbitrary-mixtures-2) holds on a common compact rectangle $K=[\tau,1]^2$, taking $\tau>0$ sufficiently small for each test with $\tau\to0$.

For each such test the scalar losses $L_g$ are totally bounded in $L^1(\mu;C(K))$ despite changing matrix dimensions. Approximate $T_g x$ as in [(36.3.34)](#equation-one-physical-pair-for-all-bounded-length-compact-radii-and-finite-approximation-at), and approximate the evaluated $g$ uniformly on $K$ by finite Taylor sums using $\sum_{i,j\ge0} e^{-(i+j)\tau}<\infty$. The vector errors in the second norm of the supremum over $K$ are uniformly small. Passing to squared norms costs uniformly little by Cauchy–Schwarz, since both original terms have second norm of their suprema at most one. The resulting losses are linear combinations of finitely many fixed scalar functions in $L^1(\mu;C(K))$ with bounded coefficients. Indeed the only dependence on $g$ in these squared norms is through the Gram matrix of its finitely many Taylor coefficient vectors, each of norm at most one. This proves the assertion.

<a id="part-one-physical-pair-for-all-bounded-purification"></a>

#### (xv) Purification

At each test take a finite net of actual losses with mesh tending to zero. Form the vectors of integrals of these net losses over all Borel maps into $K$. Their closed convex hull has a point with all entries at most the left side of [(36.3.33)](#equation-one-physical-pair-for-all-bounded-length-arbitrary-mixtures-2) restricted to $K$, plus an arbitrarily small positive error. Otherwise separate the hull from the lower orthant with that upper corner. The separating normal has nonnegative entries and normalizes to probability weights, contradicting [(36.3.33)](#equation-one-physical-pair-for-all-bounded-length-arbitrary-mixtures-2) with its actual per-test supremum. The hull is compact because every entry lies in $[0,4]$.

Approximate the point by a finite convex combination of vectors of maps. The measure $\mu$ is atomless. Approximate all the finitely many scalar costs for the net and these maps by simple functions on one finite Borel partition, with the sum of the first-norm errors arbitrarily small. On each part select the respective maps on Borel subparts of measures proportional to the combination weights. This preserves exactly the integrals of the simple costs in the mixture, up to the prescribed approximation for the actual costs. Hence one Borel map suffices for the net, and then for the entire class by its net norm. This proves [(36.3.15)](#equation-one-physical-pair-for-all-bounded-length-assertion-2) for each $d$. Since the classes increase with $d$, choosing a sufficiently slowly increasing depth on the sequence gives the asserted common pair for every fixed $d$.

Finally, on each individual regular test, replace all $H^\infty$ disk factors by radial dilations and pass to the limit. The boundary values converge almost everywhere since each nonconstant monomial pushes Haar to Haar and the list in each word is finite. Bounded convergence against $|x|^2d\mu$, contraction of projection and pointwise convergence at the interior evaluation points suffice. The bound for the whole algebra ball on that test passes unchanged to each such word.

<a id="part-one-physical-pair-for-all-bounded-consequence-checks-and-limits"></a>

#### (xvi) Consequence, checks and limits

Suppose in addition $\|x\|=1$. For each fixed $d,C$ let $\mathcal V_{d,C}$ consist of finite sums $G=\sum_i \lambda_i g_i$, $g_i\in\mathcal W_d$ of output length $m$, $\sum_i|\lambda_i|\le C$. There is no bound on the number of terms or the number of monomials used across the sum. With $P=(\zeta e^{-r},\omega e^{-t})$ from [(36.3.15)](#equation-one-physical-pair-for-all-bounded-length-assertion-2),

<a id="equation-one-physical-pair-for-all-bounded-length-consequence-checks-and-limits"></a>

$$
\liminf_{\rm tests}\ \inf_{G\in\mathcal V_{d,C}}
 \left(\|(F-G)x\|_{L^2(\mu)}
       +\|(F(P)-G(P))\otimes x\|_{L^2(\mu)}\right)\ \ge\ \delta .
\tag{36.3.35}
$$

 Here $(F-G)x$ uses the same tensor convention. Indeed the projection error in [(36.3.15)](#equation-one-physical-pair-for-all-bounded-length-assertion-2) for $G$ is at most $C$ times the supremum for words by the triangle inequality. Use $|F(P)|\ge\delta$, $\|T_Fx\|=o(1)$, and $\|T_{F-G}x\|\le\|(F-G)x\|_2$. In particular the asymptotic uniform distance to each such class is at least $\delta/2$. A uniform approximation theorem at a fixed smaller error would exclude normalized singular sequences under the non-strict hypothesis.

Several checks clarify the proof.

- At $|x|^2d\mu$-typical points one has $r,t\to0$ in measure, since [(36.3.15)](#equation-one-physical-pair-for-all-bounded-length-assertion-2) at $z,w$ and [(36.1.3)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3) give $\int(1-e^{-2r})|x|^2d\mu,\int(1-e^{-2t})|x|^2d\mu=o(1)$. At moving powers these moments need not vanish. In fact testing $z^n$ and using [(36.1.11)](#equation-frequency-projections-on-approximate-null-vectors-the-projections-in-physical-space) forces $e^{-nr}$ to agree with the corresponding physical high bit in weighted second norm, uniformly in $n$, and similarly for the other coordinate.

- Pure powers, mixed monomials of very different degrees, and exponents tending to infinity are included in [(36.3.31)](#equation-one-physical-pair-for-all-bounded-length-two-minima-work-for-every-fixed-3). Treating every $p$ as if its first Wold slot vanished would miss the inactive label. A mixed constraint obtained from $a r+b t$ uses both coordinate projections and [(36.1.14)](#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail-3).

- Distinct angular scales belonging to the same label need not form a single annulus globally. The interval in [Proposition 36.3.2(vii)](#part-one-physical-pair-for-all-bounded-partitions-with-radial-intervals) is on the **physical ray**, with its lower endpoint dependent on the exit. The energy estimate [(36.3.20)](#equation-one-physical-pair-for-all-bounded-length-reading-angular-information-from-derivative-energy) is used before integrating over sample lists. It avoids summing an error over individual exit angles.

- In [(36.3.32)](#equation-one-physical-pair-for-all-bounded-length-arbitrary-mixtures) the list size needed to control an exceptional mass is fixed before sequence limits. Sampling is applied to whole words. One cannot simply stack an arbitrary probability of words as a block matrix word in a fixed order of all monomials, since the number of distinct directions could grow with the support.

- There is no prescribed conditional distribution of the two radii. The examples in [Proposition 25.3.6](stopped-histories-and-physical-laws.md#proposition-joint-projections-at-stopped-labels) rule out some particular label choices. They are compatible with [(36.3.15)](#equation-one-physical-pair-for-all-bounded-length-assertion-2). The separate construction in [Proposition 36.3.3](#proposition-one-physical-disk-point-before-all-the-disk-tests) gives a disk point for a single parameter also on all contracting adjoint translates of the input. Our argument does not show that the same radial pair in [(36.3.15)](#equation-one-physical-pair-for-all-bounded-length-assertion-2) works on all such translates. A prescribed finite list of singular vectors can be included by stacking and rescaling. A choice of word depending on the physical point is outside the supremum in [(36.3.15)](#equation-one-physical-pair-for-all-bounded-length-assertion-2).

One can ask whether [(36.3.35)](#equation-one-physical-pair-for-all-bounded-length-consequence-checks-and-limits) can be contradicted by approximation only for the two weighted laws appearing there, with fixed $d,C$ and total error below $\delta$. The first unresolved step is such an approximation of the arbitrary parent on a common pair of laws. Neither it nor an unrestricted quadratic estimate or strict endpoint conclusion follows here.

<a id="proposition-one-physical-disk-point-before-all-the-disk-tests"></a>

### Proposition 36.3.3. One physical disk point before all the disk tests (conditional)

We use the Wold model of [Proposition 36.1.1](#proposition-frequency-projections-on-approximate-null-vectors), the small norm-gradient estimate of [Proposition 24.4.4](ordered-paths-and-singular-tests.md#proposition-normalized-directions-and-the-boundary-distribution-of-energy) and the lower moment comparison of [Proposition 36.3.1](#proposition-physical-partitions-for-arbitrary-singular-vectors). The order of choices differs from [Proposition 36.3.1](#proposition-physical-partitions-for-arbitrary-singular-vectors). A single measurable map works for the whole unit ball of disk rows and on all contracting adjoint translates of the given singular array. There is also a finite probability kernel on disk points with analytic approximations in total variation. An adaptive Blaschke test shows a limitation of these particular maps.

<a id="part-one-physical-disk-point-before-all-statement"></a>

#### (i) Statement

Assume $s=S_z(m,\delta)\le1$ at fixed $m,\delta$. Take parents $F\in A^{1\times m}$, $A=A(\mathbb D^2)$, with $\delta\le |F|\le1$ on the **closed bidisk**. Use probabilities $d\mu=\rho\,dm_2$ on the distinguished boundary with $\rho,\rho^{-1}$ essentially bounded for each test, with no uniform bounds. Put $\mathcal H=\overline A^{L^2(\mu)}$, and select $p=z,w$ or $zw$. Along any sequence take

<a id="equation-one-physical-disk-point-before-all-the-statement"></a>

$$
x\in\mathcal H\otimes E,\qquad
   \|x\|\le1,\qquad \|M_F^*x\|\longrightarrow0
\tag{36.3.36}
$$

 with any finite Hilbert space $E$, allowed to vary. Identities on auxiliary spaces are implicit. As in [Proposition 36.1.1](#proposition-frequency-projections-on-approximate-null-vectors), nonvanishing singular sequences require failure. No marginal or conditional norm assumption is used.

For any bidisk algebra matrix contraction $h:\mathcal D\to E$, write $y_h=M_h^*x$, with $\mathcal D$ of any finite dimension. The case $h=I$ gives $x$. There are physical maps $b_*:\mathbb T^2\to\mathbb D$ of finite range, chosen from the data in [(36.3.36)](#equation-one-physical-disk-point-before-all-the-statement) and $p$, **before** $h$ and before the disk row $a$, such that

<a id="equation-one-physical-disk-point-before-all-the-statement-2"></a>

$$
\boxed{\quad
    \sup_{h,a}\|M_{a(p)}^*y_h-\overline{a(b_*)}\otimes y_h\|_2
                      \longrightarrow0 .
    \quad}
\tag{36.3.37}
$$

 The supremum includes all finite lengths and all disk algebra rows of pointwise Euclidean norm at most one. It also allows bounded holomorphic disk rows with the same bound, interpreted by their boundary multipliers. For a scalar row $h=(h_\ell)$ of the same length as $a$, acting on the $E$ components separately, we also have

<a id="equation-one-physical-disk-point-before-all-the-statement-3"></a>

$$
\left\| M_{\sum_\ell a_\ell(p) h_\ell}^*x
            -\sum_\ell\overline{a_\ell(b_*)} M_{h_\ell}^*x\right\|_2=o(1)
\tag{36.3.38}
$$

 uniformly under the two unit bounds. No trace contraction of a growing tensor error is used.

We include the smooth partitions $\chi$ of [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3). They have nonnegative entries summing to one, are constant as a vector on a collar of the circle, equal a coordinate vector off a packed union of Whitney boxes, and satisfy $\sum|\nabla\chi_j|\le C/(1-|b|)$, $\sum|\nabla^2\chi_j|\le C/(1-|b|)^2$, with fixed derivative and packing bounds. The number of entries and collar may vary. Use the algebra rows $B$ constructed in that result. Write

$$
(g,\Phi)=(a(p),\bar a)\quad\text{or}\quad (B,\chi).
$$

 Then [(36.3.37)](#equation-one-physical-disk-point-before-all-the-statement-2) holds with $M_g^*y_h$ and $\Phi(b_*)\otimes y_h$, uniformly in both classes. In particular the point for disk rows need not be changed on specifying a partition. The maps work for every fixed bound in the hypotheses on the partitions.

More precisely there are points $b_j\in\mathbb D$ in a finite list, nonnegative probabilities $\lambda_j(t)$ summing to one at each torus point $t$, and $L_j\in A$, satisfying

<a id="equation-one-physical-disk-point-before-all-the-statement-4"></a>

$$
\begin{aligned}
      &\sum_j L_j=1,\qquad
           \sup_t\sum_j |L_j(t)-\lambda_j(t)|=o(1),\\
      &\sup_{h,g}\int\sum_j\lambda_j(t)
        |(M_g^*y_h)(t)-\Phi(b_j)\otimes y_h(t)|^2\,d\mu(t)=o(1).
 \end{aligned}
\tag{36.3.39}
$$

 In $\sup_{h,g}$ the partition bounds are fixed. One can take $b_*(t)$ among these same points. The approximations in [(36.3.37)](#equation-one-physical-disk-point-before-all-the-statement-2) and [(36.3.39)](#equation-one-physical-disk-point-before-all-the-statement-4) are in the joint Hilbert norm. The supremum is outside the integral. For the maps we construct and the disk automorphisms $\beta_b(v)=(v-b)/(1-\bar b v)$, we will have

<a id="equation-one-physical-disk-point-before-all-the-statement-5"></a>

$$
\left\|\,t\longmapsto
      (M_{\beta_{b_*(t)}(p)}^* x)(t)
            -\overline{\beta_{b_*(t)}(p(t))}\,x(t)\right\|_2=o(1).
\tag{36.3.40}
$$

 Here one first computes a list of ordinary adjoints, then selects an output at the physical point. Since $\beta_b(b)=0$, the corresponding adaptive evaluation formula would miss $\|x\|+o(1)$ in norm. We do not assert this for every possible map satisfying [(36.3.37)](#equation-one-physical-disk-point-before-all-the-statement-2).

<a id="part-one-physical-disk-point-before-all-martingales-and-hypotheses-on-the-observations"></a>

#### (ii) Martingales and hypotheses on the observations

Use the Wold identification $\mathcal H=H^2(W)$ for $M_p$ and $x\leftrightarrow X\in H^2(W\otimes E)$. The shift is pure by equivalence with the ordinary Hardy norm. Write $d\mu(t)=dm(\xi)d\mu_\xi(t)$ over $p(t)=\xi$, including the marginal density in the fiber measure, so the latter need not be a probability. By the pairing identity of [Proposition 36.1.1(ii)](#part-frequency-projections-on-approximate-null-vectors-a-projection-estimate-without-a-haar-hypothesis) the physical wandering functions give an isometry $I_\xi:W\to L^2(\mu_\xi)$ for almost every $\xi$. Use a countable orthonormal basis, then extend, including all auxiliary indices. Thus $I_\xi X(\xi)=x$ on the fiber. For $V_b=I_\xi X(b)$ one can use the power series in $b$, locally uniformly convergent for almost every physical point by square summability of its physical coefficients there.

Use planar Brownian motion $Z_s$ of generator $\Delta/2$ from zero stopped at exit $T$, with $\xi=Z_T$. Write $\mathbb E$ for path expectation. Pair a path with the above terminal fiber measure when taking physical integrals, denoted by $\mathbb E_{\rm ph}$. Equivalently, disintegrate paths given $\xi=p(t)$ and then use $d\mu(t)$. Put

$$
X_s=X(Z_s),\quad H_s=\|X_s\|,\quad H_s^*=\sup_{v\le s}H_v,\quad
    A_s=2\int_0^{s\wedge T}\|X'(Z_v)\|^2\,dv .
$$

 Hardy martingales here have continuous versions through exit with their ordinary boundary values at the exit point. Indeed the harmonic extension at a pre-exit stop is the conditional mean of the terminal value. Exhaust by concentric disks and use convergence in second norm and the maximal inequality. The same argument applies in any exponent greater than one used below. In particular $\|H_T^*\|_{L^2}\le2$.

We use $H_0=o(1)$ by [(36.1.3)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3). For $\ell(b)=\log(1/|b|^2)$, $dA_0=dx_1dx_2/\pi$, [(24.4.22)](ordered-paths-and-singular-tests.md#equation-normalized-directions-and-the-boundary-distribution-of-a-normalization-estimate-2) gives $\int\ell|\nabla\|X\||^2dA_0=o(1)$. Its hypotheses are those of [Proposition 24.4.3](ordered-paths-and-singular-tests.md#proposition-directional-energy-on-all-scales). The latter proof works on the Hilbert sum using [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) for the amplified vector, by the same Hölder estimate on constant unit directions, as in [Proposition 36.3.1(ii)](#part-physical-partitions-for-arbitrary-singular-vectors-algebra-lifts-and-the-derivative-formula). Alternatively, the squared gradient of the norm of a list is bounded by the sum of squared gradients of its component norms. A componentwise bound of this kind, or the squared error in [(36.1.3)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3), [(36.1.9)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3), sums uniformly. For total adjoint error $\epsilon\to0$ discard components with error greater than $\sqrt\epsilon$ times their norm, of total squared norm at most $\epsilon$. Use the trivial Green and contraction bounds there and normalize the others. One can increase $\epsilon$ by a positive null sequence.

It follows that

<a id="equation-one-physical-disk-point-before-all-the-martingales-and-hypotheses-on-the-observations"></a>

$$
\begin{gathered}
     H_s=H_0+M_s+D_s,\qquad D_s\ \text{increasing},\qquad
     \mathbb E[M]_T=o(1),\qquad \|H_T^*-H_T\|_2=o(1),\\
     H_s^2=H_0^2+A_s+2\int_0^{s\wedge T} H_v\,dM_v .
 \end{gathered}
\tag{36.3.41}
$$

 Indeed take the real martingale with integrand $\nabla\|X\|$ against the two real coordinates, setting it to zero at zeros. Brownian occupation gives $\mathbb E[M]_T=\frac12\int\ell|\nabla\|X\||^2dA_0$. Smooth by $(\|X\|^2+\kappa)^{1/2}$, a subharmonic function. The gradient converges with domination by $\|\nabla X\|$, whose squared occupation integral is finite. Thus the martingale terms converge in maximal second norm and the increasing remainders have an increasing limit through exit, taking a subsequence for uniform convergence. Doob gives the maximal estimate by monotonicity of $D$. The last identity follows by Itô applied directly to $\|X\|^2$, since its gradient is $2\|X\|\nabla\|X\|$, also at zeros. All identities may first be localized before exit.

For $M_g^*x\leftrightarrow Y$ the inputs [(36.1.9)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3) and [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3) are

<a id="equation-one-physical-disk-point-before-all-the-martingales-and-hypotheses-on-the-observations-2"></a>

$$
\|Y(0)\|^2+\int\ell
           \|Y'(b)-\Phi(b)\otimes X'(b)\|^2dA_0(b)=o(1).
\tag{36.3.42}
$$

 Use disk algebra rows for now. Consequently $Y(\xi)$ differs by $o(1)$ in path second norm from $\int_0^T\Phi(Z_s)\otimes dX_s$, by Itô isometry and occupation. The factor 2 in $A_s$ accounts for both real directions.

We need a bound on oscillations of $\Phi(Z_s)$ which is independent of the stops. This process has norm at most one and is the sum of a martingale and a continuous process of finite variation. Let $C_s$ be the sum of the trace bracket of that martingale and the total variation of the other part through $s$. At all stopping times $S\le T$,

<a id="equation-one-physical-disk-point-before-all-the-martingales-and-hypotheses-on-the-observations-3"></a>

$$
\mathbb E[C_T-C_S\mid\mathcal F_S]\le C'.
\tag{36.3.43}
$$

 For the disk row this follows by its martingale norm. For $\chi$, Itô bounds $dC_s$ by a constant times $\mathbf1_{\mathcal E}(Z_s)(1-|Z_s|)^{-2}ds$ on a packed union $\mathcal E$ of boxes. Here the derivatives vanish where $\chi$ is locally constant, and one can enlarge boxes by fixed neighbors. As in [Proposition 36.3.1(iv)](#part-physical-partitions-for-arbitrary-singular-vectors-the-last-intervals-and-a-physical-choice), the expected remaining integral is uniformly bounded. In detail the Green weight from $u$ is a constant times $\log(1/|\beta_u(v)|^2)dA_0(v)$. On $|\beta_u|\le1/2$ change to this automorphism coordinate and use comparability of depths. Else the logarithm is bounded by $C(1-|u|)(1-|v|)/|1-\bar u v|^2$. The measure $\mathbf1_{\mathcal E}(v)dA_0(v)/(1-|v|)$ has bounded Carleson norm by packing. Summing over rings $|1-\bar u v|\asymp2^k(1-|u|)$ costs $O(2^{-k})$ each. This proves [(36.3.43)](#equation-one-physical-disk-point-before-all-the-martingales-and-hypotheses-on-the-observations-3) by the strong Markov property.

<a id="part-one-physical-disk-point-before-all-a-single-grid-of-increasing-heights"></a>

#### (iii) A single grid of increasing heights

Fix $0<\eta<1/4$. Choose $r_0>H_0$ tending to zero and put $r_i=(1+\eta)^i r_0$, $i\ge0$. Let $\tau_i$ be the first hit of $H_s=r_i$, or $T$ if none. We call $i$ hit only on $\tau_i<T$, put $c_i=Z_{\tau_i}$ there, and set $c_i=0$ otherwise. There are finitely many hits almost surely in each test, with no uniform count. We have, for every fixed $a>0$,

<a id="equation-one-physical-disk-point-before-all-the-a-single-grid-of-increasing-heights"></a>

$$
\sum_{i\ {\rm hit}}r_i^a\le C_a\eta^{-1}(H_T^*)^a.
\tag{36.3.44}
$$

 Write $\Delta_i$ for the increment from $\tau_i$ to $\tau_{i+1}$. Set

$$
S_\Phi=\sum_{i\ {\rm hit}}\Phi(c_i)\otimes\Delta_i X .
$$

 The coefficients are known at their left stops. Uniformly in the observations,

<a id="equation-one-physical-disk-point-before-all-the-a-single-grid-of-increasing-heights-2"></a>

$$
\limsup_{\rm tests}\mathbb E\|Y(\xi)-S_\Phi\|^2\le C\eta,
       \qquad \|S_\Phi\|\le C\eta^{-1} H_T^* .
\tag{36.3.45}
$$

 The pathwise bound uses $\|\Delta_i X\|\le(2+\eta)r_i$. For the first bound, the omitted initial stochastic integral through $\tau_0$ has squared mean at most $r_0^2$ by optional isometry. On a hit interval let $d_i=\sup_{\tau_i\le s\le\tau_{i+1}}\|\Phi(Z_s)-\Phi(c_i)\|$, taking zero on no hit. The remaining discretization error has squared mean bounded by $\mathbb E\sum_i d_i^2\Delta_i A$. We claim

<a id="equation-one-physical-disk-point-before-all-the-a-single-grid-of-increasing-heights-3"></a>

$$
\mathbb E\sum_i r_i^2 d_i^2\le C,\qquad
       \mathbb E\sum_i
          \left|\int_{\tau_i}^{\tau_{i+1}}H_v\,dM_v\right|=o_\eta(1).
\tag{36.3.46}
$$

 For the first assertion use the stopped maximal second norm inequality for the martingale part. For the variation part use $d_i\le2$, bounding its contribution by a constant times the first power of its variation. More explicitly, for $u,v\ge0$, $\min(2,u+v)^2\le2u^2+4v$. This bounds the sum by

$$
C\,\mathbb E\int_0^T (H_s^*)^2\,dC_s
          \le C C'\,\mathbb E(H_T^*)^2 .
$$

 Indeed $H_s^*\ge r_i$ on the interval. Integrate the layers of $(H_s^*)^2$ and use [(36.3.43)](#equation-one-physical-disk-point-before-all-the-martingales-and-hypotheses-on-the-observations-3) after first reaching each level, with continuity of $C_s$. For the other assertion use the first-moment Burkholder–Davis–Gundy inequality on each interval and $H_s\le(1+\eta)r_i$ there. The result is bounded by

$$
C\,\mathbb E\sum_{i\ {\rm hit}}r_i(\Delta_i[M])^{1/2}
       \le C(\mathbb E\sum_{i\ {\rm hit}}r_i^2)^{1/2}
                         (\mathbb E[M]_T)^{1/2}=o_\eta(1).
$$

 These estimates also justify summation by first taking finitely many stops. Now $\Delta_i H^2\le3\eta r_i^2$ on each hit interval, including a terminal one. By [(36.3.41)](#equation-one-physical-disk-point-before-all-the-martingales-and-hypotheses-on-the-observations), [(36.3.46)](#equation-one-physical-disk-point-before-all-the-a-single-grid-of-increasing-heights-3) and $d_i\le2$, the discretization costs at most $C\eta+o_\eta(1)$ in squared mean. Use [(36.3.42)](#equation-one-physical-disk-point-before-all-the-martingales-and-hypotheses-on-the-observations-2) to get [(36.3.45)](#equation-one-physical-disk-point-before-all-the-a-single-grid-of-increasing-heights-2). In particular the grid did not depend on $\Phi$.

<a id="part-one-physical-disk-point-before-all-summed-filter-errors-on-comparable-heights"></a>

#### (iv) Summed filter errors on comparable heights

Use the filters from [Proposition 36.3.1(iii)](#part-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers),

$$
Q_b=FG_b,\qquad 1-Q_b\in (p-b)A,\qquad
 \|G_b\|_\infty\le K_e,\qquad \operatorname{dist}(Q_b,[0,1])\le e .
$$

 They follow from [(36.1.2)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) by [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) with slack. The polynomial can be applied to $1-Q_b$ fixing both endpoints, taking one minus the output. The new column bound is uniform for fixed accuracy by polynomial division. Use Borel choices from local corrections and a countable partition of the disk, and let $e\downarrow0$ so slowly that $K_e\|M_F^*x\|\to0$. Put $s_b=\operatorname{clip}_{[0,1]}\Re Q_b$, $q_b=\mathbf1_{\{s_b\ge1/2\}}$. For every constant wandering vector $v$,

<a id="equation-one-physical-disk-point-before-all-the-summed-filter-errors-on-comparable-heights"></a>

$$
\int P_b(p)(1-s_b)|I_\xi v|^2d\mu
       \le C e\|v\|^2 .
\tag{36.3.47}
$$

 Indeed the integral with $1-\Re Q_b$ is zero since $A_{Q_b}(b)=I$ in the shift model, and clipping costs at most $e$. This also controls $1-q_b$ and $|1-Q_b|^2$, up to absolute factors and an additional $O(e)\|v\|^2$.

On a hit write $s_i=s_{c_i},\ q_i=q_{c_i},\ V_i=V_{c_i}$. On no hit set $s_i=q_i=1,\ V_i=x$. Use $H=H_T=\|X(\xi)\|$. For every fixed $R\ge1$ we have

<a id="equation-one-physical-disk-point-before-all-the-summed-filter-errors-on-comparable-heights-2"></a>

$$
\mathbb E_{\rm ph}\sum_{i\ {\rm hit},\ H\le R r_i}
       \left(|V_i-q_i x|^2+|s_i-q_i|^2|x|^2
                        +q_i(1-q_{i+1})|x|^2\right)=o_{\eta,R}(1).
\tag{36.3.48}
$$

 This is a simultaneous estimate on a potentially long list. The restriction on the terminal norm is essential to the following proof.

Let $q=3/2$, let $h_F$ be the Wold function of $M_F^*x$, and put $u_b(f)=(\int P_b\|f\|^qdm)^{1/q}$. By [(36.3.7)](#equation-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers),

$$
\left(\int P_b(\xi)\|Q_bx-V_b\|_{L^2(\mu_\xi)}^qdm(\xi)\right)^{1/q}
          \le C(e\,u_b(X)+K_e u_b(h_F))=:e_b .
$$

 For clarity, in the shift model $B=A_{Q_b}$ satisfies $\|B-B^*\|\le2e$ on the circle by compression on the fibers. With $L=X^*A_F-h_F^*$ analytic one has $B^*X=(L A_{G_b})^*+A_{G_b}^*h_F$. Recenter at $b$ and take the Riesz projection onto strictly positive indices. On $BX$ this subtracts $X(b)$, and on the coanalytic term it gives zero. The vector $L^q$ inequality gives the displayed bound. All terms are in the amplified model when $E$ is present. Doob applied to the Poisson martingales of $\|f\|^q$ in exponent $2/q$ gives $\|\sup_{s<T}e_{Z_s}\|_2=o(1)$.

Given a hit, the exit law is $P_{c_i}dm$. On $H\le Rr_i$, the fiber second norm of $Q_{c_i} x-V_i$ is at most $(2R+1)r_i$. Thus the sum of its squared errors there, in expectation, is bounded by

$$
C_R\mathbb E\sum_{i\ {\rm hit}}r_i^{2-q} e_{c_i}^q
 \le C_{\eta,R}\|H_T^*\|_2^{2-q}\|\sup_{s<T} e_{Z_s}\|_2^q=o_{\eta,R}(1)
$$

 by [(36.3.44)](#equation-one-physical-disk-point-before-all-the-a-single-grid-of-increasing-heights) and Hölder. Replacing $Q_{c_i}$ by $s_i$ costs $O_{\eta,R}(e^2)$ in squared error. Also $\mathbb E_{\rm ph}\sum_{i\ {\rm hit}}(1-s_i)|V_i|^2=O_\eta(e)$ by [(36.3.47)](#equation-one-physical-disk-point-before-all-the-summed-filter-errors-on-comparable-heights) and [(36.3.44)](#equation-one-physical-disk-point-before-all-the-a-single-grid-of-increasing-heights). Consequently $s_i(1-s_i)x$ has vanishing summed squared norm on the stated restriction by writing it as $(1-s_i)(s_i x-V_i)+(1-s_i)V_i$. Since $|s_i-q_i|\le2s_i(1-s_i)$, the first two claims follow. For the last, replace $q_i x$ by $V_i$. If $i+1$ is hit, condition through this later stop and apply [(36.3.47)](#equation-one-physical-disk-point-before-all-the-summed-filter-errors-on-comparable-heights) to the now fixed wandering vector $X(c_i)$, dropping the terminal restriction in the nonnegative bound. Otherwise $1-q_{i+1}=0$. Summation costs $O_\eta(e)$.

<a id="part-one-physical-disk-point-before-all-an-analytic-kernel-on-a-fixed-window"></a>

#### (v) An analytic kernel on a fixed window

For a deterministic interval of levels $l,\ldots,u$, let

$$
d_i^0=\prod_{k=l}^i(1-s_k),\qquad l\le i\le u .
$$

 For each path and physical point use mass $1-d_l^0$ at 0, mass $d_i^0-d_{i+1}^0$ at $c_i$ for $l\le i<u$, and mass $d_u^0$ at $c_u$. These are nonnegative and sum to one. In particular a coefficient at a hit $i$ is at most $1-s_i$, and no center is required from a missing hit. Average this kernel over paths given $\xi=p(t)$ to obtain $K_{l,u}(t,db)$.

Replace each $s_i$ at a hit by $Q_{c_i}$, retaining 1 at a missing hit. The same formula defines a complex kernel $\mathcal L_{l,u}$ of mass one. For $u-l+1\le N$ its total variation distance, using the full variation norm, satisfies

<a id="equation-one-physical-disk-point-before-all-the-an-analytic-kernel-on-a-fixed"></a>

$$
\operatorname*{ess\,sup}_t
       \|\mathcal L_{l,u}(t,\cdot)-K_{l,u}(t,\cdot)\|_{\rm TV}
                        \le C_N e .
\tag{36.3.49}
$$

 Telescope products of at most $N$ uniformly bounded factors. For every bounded Borel $f$ on $\mathbb D$, $\mathcal L_{l,u} f$ is a bounded analytic boundary multiplier on the bidisk. To see this, each nonconstant product extends up to some last hit $j$, is zero if $j$ is missing, and is multiplied by $f(c_i)$ with $i\le j$ or by $f(0)$. Its conditional expectation given the exit point is obtained by integrating the history through $j$, restricted to that hit, with factor $P_{c_j}(p)$. In that product

$$
P_c(p)(1-Q_c)
      =\frac{(1-|c|^2)p}{(p-c)(1-\bar c p)}(1-Q_c)\ \in A
                       \qquad(c=c_j)
$$

 on the torus by cancellation. This uses the last factor in the product, even in a term multiplied by a value from an earlier hit. With $|c_j|\le1-\gamma$ the integral is in the separable algebra by bounded Borel integration. Remove the truncation by dominated convergence in Haar second norm, since the hit subprobability integrated against $P_{c_j}(\xi)$ has density at most one relative to $dm(\xi)$. Indeed it gives the law of exits on the event of a hit. Hence the limit has only nonnegative Fourier indices and is bounded. This argument uses one common path in each product. Arbitrary terminal restrictions could invalidate the pole cancellation.

<a id="part-one-physical-disk-point-before-all-gluing-the-windows-without-selecting-a-terminal-scale-inside-the"></a>

#### (vi) Gluing the windows without selecting a terminal scale inside the analytic integral

We need windows around the terminal height $H$, which is generally unbounded across tests. Let $D$ be analytic in $H^2(\mathbb D)$ with $\Re D=H+r_0$ on the circle and real value at zero. This is the Herglotz integral of that boundary function, with $\|D\|_2\le2\|H+r_0\|_2$. In particular $|D|\ge H$ almost everywhere. For $0<\alpha<1/4$, $n\in\mathbb Z$, let

$$
W_n(v)=\frac{v}{v+\exp(n)}-\frac{v}{v+\exp(n+1)},\quad
    w_n=W_n(|D|^\alpha),\quad \theta_n=W_n(D^\alpha).
$$

 Use the principal power. The $w_n$ are nonnegative and sum to one, the analytic $\theta_n$ sum to one, and

<a id="equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a"></a>

$$
|\theta_n-w_n|\le C\alpha w_n,\qquad
      \sum_{|n-\alpha\log|D||>J} w_n\le C\exp(-J) .
\tag{36.3.50}
$$

 Indeed $W_n(v)=(\exp(n+1)-\exp(n))v/((v+\exp(n))(v+\exp(n+1)))$. Changing the argument from zero by at most $\pi\alpha/2$ changes each factor by relative $O(\alpha)$, uniformly in its magnitude. The tail bound follows by telescoping. All statements hold for the boundary values almost everywhere.

Take $\alpha=\eta$, $C_0=\eta^{-3}$, $J=6\log(1/\eta)$, $B_0=C_0\exp(J/\alpha)$. For each $n$ take the deterministic window of all levels in

$$
\eta^3\exp(n/\alpha)/B_0\ \le r_i\le\
                               4B_0\exp(n/\alpha).
$$

 Its length is bounded by a number $N_\eta$ independent of the test and $n$. Use the unit mass at zero for an empty window. Set $K=\sum_n w_n K_{l(n),u(n)}$ and $\mathcal L=\sum_n\theta_n\mathcal L_{l(n),u(n)}$, with the weights evaluated at $p(t)$. They have mass one, $K$ is positive, and

<a id="equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a-2"></a>

$$
\operatorname*{ess\,sup}_t\|\mathcal L(t,\cdot)-K(t,\cdot)\|_{\rm TV}
                \le C\eta+C_{N_\eta}e .
\tag{36.3.51}
$$

 For any bounded Borel $f$, the function $\mathcal L f$ is again a bounded analytic boundary multiplier, by the absolute pointwise bound on the series and Haar second norm convergence. Notice that the weights are inserted **after** the history integration of [Proposition 36.3.3(v)](#part-one-physical-disk-point-before-all-an-analytic-kernel-on-a-fixed-window).

We claim

<a id="equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a-3"></a>

$$
\limsup_{\rm tests}\sup_g
       \int\!\!\int |(M_g^*x)(t)-\Phi(b)\otimes x(t)|^2
                                    K(t,db)\,d\mu(t)\le C\eta .
\tag{36.3.52}
$$

 The constant depends only on the fixed observation bounds. By [(36.3.45)](#equation-one-physical-disk-point-before-all-the-a-single-grid-of-increasing-heights-2) and the fiber isometry we can compare $\Phi(b)\otimes x$ with $I_\xi S_\Phi$ on the actual path using the original positive masses of [Proposition 36.3.3(v)](#part-one-physical-disk-point-before-all-an-analytic-kernel-on-a-fixed-window) and the weights $w_n$. The squared cost of this preliminary change is $O(\eta)+o_\eta(1)$, because all these probabilities sum to one for each path and physical point.

Call the path and $n$ good if

$$
H\ge r_0/\eta^3,\qquad H_T^*\le2H,\qquad
 |D|\le C_0H,\qquad |n-\alpha\log|D||\le J .
$$

 On the complement the squared comparison cost, after integrating the physical fiber and summing the weights, is in expectation at most

$$
C\eta^{-2}\big(C_0^{-2}+\exp(-J)\big)+o_\eta(1).
$$

 Indeed the pathwise squared bound is $C\eta^{-2}(H_T^*)^2$ by [(36.3.45)](#equation-one-physical-disk-point-before-all-the-a-single-grid-of-increasing-heights-2) and the fiber norms. One may replace $(H_T^*)^2$ in this bound by $2H^2$ at an additional expected cost $o_\eta(1)$ by [(36.3.41)](#equation-one-physical-disk-point-before-all-the-martingales-and-hypotheses-on-the-observations). On $H_T^*>2H$, use $H\le H_T^*-H$ as well. On $|D|>C_0H$, integrate $|D|^2/C_0^2$, and use [(36.3.50)](#equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a) for the last exception.

On a good pair $\exp(n/\alpha)$ lies in $[H/B_0,B_0H]$. Its window is nonempty with

$$
\eta^3 H/B_0^2\le r_l\le2\eta^3 H,\qquad r_u>2H .
$$

 Indeed the first selected level either is $r_0$ or is within factor $1+\eta$ of the lower bound defining the window, and the last is within that factor of the upper bound. Thus $l$ is hit and $u$ is missing. Dropping the intervals strictly before $l$ in $S_\Phi$ costs $C\eta^{-1}r_l\le C\eta^2 H$ in fiber norm, by the geometric series. The remaining terms are

$$
\sum_{i=l}^{u-1}\Phi(c_i)\otimes (V_{i+1}-V_i) .
$$

 Replace $V_i$ by $q_i x$ in this expression, and $s_i$ by $q_i$ in the probabilities of [Proposition 36.3.3(v)](#part-one-physical-disk-point-before-all-an-analytic-kernel-on-a-fixed-window). The first replacement has squared mean $o_\eta(1)$ by [(36.3.48)](#equation-one-physical-disk-point-before-all-the-summed-filter-errors-on-comparable-heights-2) with $R=B_0^2/\eta^3$, using the window length bound and $\sum w_n=1$. The second changes the mean squared comparison with the new expression by $o_\eta(1)$. Indeed the pointwise squared cost is bounded by $(N_\eta+1)^2 |x|^2$ and total variation of the change is at most $C_{N_\eta}\sum_{i=l}^u |s_i-q_i|$. Use Cauchy–Schwarz and [(36.3.48)](#equation-one-physical-disk-point-before-all-the-summed-filter-errors-on-comparable-heights-2). A level appearing in several windows is counted with total weight at most one.

By [(36.3.48)](#equation-one-physical-disk-point-before-all-the-summed-filter-errors-on-comparable-heights-2) a drop of the bits in this window has vanishing $|x|^2$ mass after weighting. Without a drop and with $q_l=0$ the signed sum is exactly the selected value times $x$, since $q_u=1$ and the probabilities select the left endpoint of the unique change. With $q_l=1$ and no drop the signed sum is zero, and the selected value is $\Phi(0)$. Its squared cost is bounded in weighted mean by $C\eta^6+o_\eta(1)$, since the fiber integral of $q_l|x|^2$ is at most $2r_l^2+2\|q_lx-V_l\|_{\rm fiber}^2$ and we can use [(36.3.48)](#equation-one-physical-disk-point-before-all-the-summed-filter-errors-on-comparable-heights-2) once more. This proves [(36.3.52)](#equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a-3), with no bound on the total number of dyadic scales visited.

There is another estimate for this same kernel. Let $\Pi_b=I-M_{\beta_b(p)} M_{\beta_b(p)}^*$. The reproducing kernel formula in the Wold space gives

<a id="equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a-4"></a>

$$
(\Pi_b x)(t)=\frac{1-|b|^2}{1-\bar b\,p(t)}V_b(t),\qquad
   \int\!\!\int |(\Pi_b x)(t)|^2 K(t,db)d\mu(t)=o_\eta(1).
\tag{36.3.53}
$$

 For the estimate the scalar factor has modulus at most two. The dummy mass costs at most $H_0^2$. The total coefficient of a hit $i$ in the positive path construction is at most $1-s_i$, since the weights sum to one. Apply [(36.3.47)](#equation-one-physical-disk-point-before-all-the-summed-filter-errors-on-comparable-heights) and [(36.3.44)](#equation-one-physical-disk-point-before-all-the-a-single-grid-of-increasing-heights) as in [(36.3.48)](#equation-one-physical-disk-point-before-all-the-summed-filter-errors-on-comparable-heights-2). This estimate uses the actual positive kernel, without replacing its selections by unfiltered stops.

<a id="part-one-physical-disk-point-before-all-a-finite-list-and-polynomial-coefficients"></a>

#### (vii) A finite list and polynomial coefficients

Pass to $\eta\downarrow0$ sufficiently slowly in [(36.3.51)](#equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a-2)–[(36.3.53)](#equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a-4), taking the sequence limit first for each $\eta$. Use integer bounds increasing slowly for the partition hypotheses. Thus all three errors tend to zero. We explain the harmless individual-test reductions in order to get literal algebra coefficients and finitely many possible centers.

First move centers outside a sufficiently large compact subdisk to 0, then round the remaining ones on a sufficiently fine finite net. Push both kernels forward by the same Borel map. This preserves [(36.3.51)](#equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a-2), mass one, positivity for $K$ and analyticity for $\mathcal L$. In [(36.3.52)](#equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a-3) use the triangle inequality in joint second norm for the change in $\Phi(b)\otimes x$. The omitted $|x|^2$-weighted $K$-mass tends to zero for each test and all the disk rows have a common modulus on the compactum by Cauchy. The partitions have such a modulus by their derivative bound. For [(36.3.53)](#equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a-4) the omitted mass now at 0 costs at most $H_0^2$. On each compact subdisk $\Pi_bx(t)$ is continuous in $b$ almost everywhere with an $L^2(\mu)$ majorant by the power series of $V_b$. Thus the rounding costs arbitrarily little by dominated convergence. All these errors can be taken to vanish along the tests.

For these finitely many coefficients convolve both lists in the physical variables with the same product Fejér kernel. The complex list becomes analytic polynomials $L_j$, the real list becomes continuous probabilities $\lambda_j$, both sums remain one and [(36.3.51)](#equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a-2) holds now in the uniform norm on the torus. At each test take the convolution order high enough that

$$
\int\sum_j |\lambda_j-\lambda_j^{\rm old}|
               \big(|x|^2+|\Pi_{b_j} x|^2\big)\,d\mu
$$

 is arbitrarily small. This is possible by bounded approximation in measure and integrability of the fixed finite list. It preserves [(36.3.53)](#equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a-4). In [(36.3.52)](#equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a-3) one may couple the two probabilities at each physical point with common mass $\sum_j\min(\lambda_j,\lambda_j^{\rm old})$, comparing their selected $\Phi$ values only on the unmatched mass. This proves

<a id="equation-one-physical-disk-point-before-all-the-a-finite-list-and-polynomial-coefficients"></a>

$$
\begin{aligned}
   &\sup_g\int\sum_j\lambda_j
                  |M_g^*x-\Phi(b_j)\otimes x|^2\,d\mu=o(1),\\
   &\int\sum_j\lambda_j|\Pi_{b_j}x|^2\,d\mu=o(1).
 \end{aligned}
\tag{36.3.54}
$$

 The first line of [(36.3.39)](#equation-one-physical-disk-point-before-all-the-statement-4) holds for these lists.

<a id="part-one-physical-disk-point-before-all-transfer-to-all-adjoint-translates"></a>

#### (viii) Transfer to all adjoint translates

For a bounded list $f=(f_j)_j$ of scalar or Hilbert values write $\lambda f=\sum_j\lambda_j f_j$, $L f=\sum_j L_j f_j$. Their uniform difference is at most $o(1)\max_j\|f_j\|$, also in arbitrary finite rank. For $f_j=\Phi(b_j)$, put

$$
v=\lambda(|f|^2)-|\lambda f|^2,\qquad
      V=L(|f|^2)-(L\bar f)^{\mathsf T}(L f).
$$

 Here $|f|^2$ denotes the list of squared norms, and the second product is bilinear. Thus $0\le v\le1$, $V\in A$, and $\|V-v\|_\infty=o(1)$. The variance identity and [(36.3.54)](#equation-one-physical-disk-point-before-all-the-a-finite-list-and-polynomial-coefficients) give

$$
\|M_g^*x-(Lf)\otimes x\|_2=o(1),\qquad
       \int v |x|^2d\mu=o(1).
$$

 In particular $\|V x\|_2=o(1)$, since $v^2\le v$. Multiplication by $V$ on $\mathcal H$ differs in operator norm from its adjoint by $o(1)$ by compression. Its adjoint commutes through $M_h^*$, with identity amplifications. Hence

<a id="equation-one-physical-disk-point-before-all-the-transfer-to-all-adjoint-translates"></a>

$$
\sup_h\|V y_h\|_2=o(1),\qquad \sup_h\int v|y_h|^2d\mu=o(1)
\tag{36.3.55}
$$

 by Cauchy–Schwarz. Likewise multiplication by the column $L f$ differs from the component adjoints of the row $L\bar f$ by $o(1)$ in operator norm, since $L\bar f=\overline{Lf}+o(1)$ uniformly in Euclidean norm. Apply $M_h^*$ to the preceding vector approximation, commute the adjoints of $L\bar f$ past it and change back to multiplication. This gives

<a id="equation-one-physical-disk-point-before-all-the-transfer-to-all-adjoint-translates-2"></a>

$$
\sup_{h,g}\|M_g^* y_h-(L f)\otimes y_h\|_2=o(1).
\tag{36.3.56}
$$

 Together with [(36.3.55)](#equation-one-physical-disk-point-before-all-the-transfer-to-all-adjoint-translates) and the variance formula this proves [(36.3.39)](#equation-one-physical-disk-point-before-all-the-statement-4).

For [(36.3.38)](#equation-one-physical-disk-point-before-all-the-statement-3) apply $(u_\ell)\mapsto\sum_\ell M_{h_\ell}^*u_\ell$ to the approximation on $x$. This is a contraction by adjunction of the multiplier column $h$. Commute the component adjoints of $L\bar f$ through, and replace them by multiplication using the compressed **row** error on $(M_{h_\ell}^*x)_\ell$. Its operator norm is at most the same uniform Euclidean error. This gives [(36.3.38)](#equation-one-physical-disk-point-before-all-the-statement-3) with $L f$ in place of the selected conjugate row, before the selection below.

<a id="part-one-physical-disk-point-before-all-one-physical-selection"></a>

#### (ix) One physical selection

We use atomlessness and a compactness fact only for a **fixed individual test**. The scalar densities

$$
\mathcal B=\{\,|y_h|^2:\ h\text{ as in Proposition 36.3.3(i)}\,\}
$$

 are totally bounded in $L^1(\mu)$, even with output lengths unbounded. Indeed $y_h=P_{\mathcal H}(h^*x)$ in the physical space. Approximate $\rho x$ in $L^2(dm_2)$ by an $E$-valued trigonometric polynomial $P$. The change on using $P_{\mathcal H}(h^*P/\rho)$ is uniformly small in $L^2(\mu)$, by the lower bound on $\rho$ for this test. When pairing against analytic polynomials the density cancels. The nonnegative quadrant of Fourier indices of $h^*P$ is confined to a fixed finite rectangle since $h^*$ has only nonpositive indices in each variable. Thus each component of the new vector lies in the same finite-dimensional span of $P_{\mathcal H}(z^k w^l/\rho)$ for indices in that rectangle. With a fixed orthonormal basis of this span, its squared pointwise norm is a linear combination of finitely many products of basis functions and their conjugates with bounded coefficients by Cauchy–Schwarz, independent of output rank. These products are in $L^1(\mu)$, and the change of the squared norm is uniformly small there. This proves total boundedness.

There is a Borel partition $D_j$ with

<a id="equation-one-physical-disk-point-before-all-the-one-physical-selection"></a>

$$
\begin{aligned}
    &\sup_{h,\ \max\|f_j\|\le1}
     \left|\int\sum_j(\mathbf1_{D_j}-\lambda_j)
                   |f_j-\lambda f|^2 |y_h|^2d\mu\right|=o(1),\\
    &\left|\int\sum_j(\mathbf1_{D_j}-\lambda_j)
                               |\Pi_{b_j}x|^2 d\mu\right|=o(1).
 \end{aligned}
\tag{36.3.57}
$$

 In fact at each test one can attain arbitrary positive accuracy. The functions $|f_j-\lambda f|^2$ are uniformly bounded in a fixed finite-dimensional span of $1,\lambda_k,\lambda_k\lambda_l$, by expansion into scalar Gram entries bounded by one. Their products with $\mathcal B$ therefore form a totally bounded set in $L^1(\mu)$. Include the finitely many functions $|\Pi_{b_j}x|^2$ as well. Approximate a finite net of all these functions by simple functions on one common finite partition. On each atom $D$, split it measurably in masses $\int_D\lambda_j d\mu$, possible since $\mu$ is atomless. This integrates every simple approximant exactly in the difference for each $j$. Choose the approximation errors after the number of centers is fixed, to make their sum as small as required. Null sets may be changed to give a Borel partition.

Set $b_*=b_j$ on $D_j$. By [(36.3.55)](#equation-one-physical-disk-point-before-all-the-transfer-to-all-adjoint-translates) and [(36.3.57)](#equation-one-physical-disk-point-before-all-the-one-physical-selection),

$$
\sup_{h,g}\int|\Phi(b_*)-L f|^2 |y_h|^2d\mu=o(1).
$$

 Use [(36.3.56)](#equation-one-physical-disk-point-before-all-the-transfer-to-all-adjoint-translates-2) to prove [(36.3.37)](#equation-one-physical-disk-point-before-all-the-statement-2) and its partition version. For [(36.3.38)](#equation-one-physical-disk-point-before-all-the-statement-3) the last replacement follows by Cauchy–Schwarz pointwise, using the translates $(M_{h_\ell}^*x)_\ell$ given by the row with entries $h_\ell I_E$. Disk $H^\infty$ rows now follow by radial dilation in each test with all other data fixed. The maps and kernel are unchanged. Interior values converge at each of the finitely many centers, and the boundary multipliers and their physical adjoints converge on every fixed vector by bounded convergence and absolute continuity over the $p$-circle. Thus the suprema obey the same bounds. The same argument with bidisk dilations and absolute continuity relative to product Haar allows bounded holomorphic matrix contractions for $h$ in [(36.3.37)](#equation-one-physical-disk-point-before-all-the-statement-2)–[(36.3.39)](#equation-one-physical-disk-point-before-all-the-statement-4), first taking each fixed finite matrix.

For the partition observations one also has

$$
\sup_{h,\chi}\int(1-|\chi(b_*)|^2)|y_h|^2d\mu=o(1).
$$

 Indeed $\|M_F^*y_h\|\le\|M_F^*x\|$ by adjoint commutation. Apply [(36.3.6)](#equation-physical-partitions-for-arbitrary-singular-vectors-algebra-lifts-and-the-derivative-formula-2) to the whole array $y_h$ and the same row $B$, which is chosen independently of the singular vector, then use [(36.3.37)](#equation-one-physical-disk-point-before-all-the-statement-2) for the partition. One may round to the coordinate of largest weight in this mean, since the squared distance to that coordinate vector is at most $2(1-\max_j\chi_j)\le2(1-|\chi|^2)$. We do not change the point on ties.

Finally by [(36.3.54)](#equation-one-physical-disk-point-before-all-the-a-finite-list-and-polynomial-coefficients) and the second part of [(36.3.57)](#equation-one-physical-disk-point-before-all-the-one-physical-selection) we have $\int\sum_j\mathbf1_{D_j}|\Pi_{b_j}x|^2d\mu=o(1)$. On the torus,

$$
M_{\beta_{b_j}(p)}^* x=\overline{\beta_{b_j}(p)}(x-\Pi_{b_j}x)
$$

 since multiplication by this inner function is an isometry. This proves [(36.3.40)](#equation-one-physical-disk-point-before-all-the-statement-5), including its asserted discrepancy for adaptive evaluation. The same discrepancy holds in the randomized kernel mean by [(36.3.54)](#equation-one-physical-disk-point-before-all-the-a-finite-list-and-polynomial-coefficients).

<a id="part-one-physical-disk-point-before-all-dependence-among-observations"></a>

#### (x) Dependence among observations

The probabilities in [(36.3.39)](#equation-one-physical-disk-point-before-all-the-statement-4) have total mass one, and taking a different bounded scalar datum at every center still gives an analytic combination via $L$ with norm at most $1+o(1)$. The variance argument transferred an evaluation formula only for the specified observations. For instance, [(36.3.40)](#equation-one-physical-disk-point-before-all-the-statement-5) prevents using the disk estimate after choosing a different disk contraction at each center, even a single Blaschke factor vanishing at that center. The choice of map in [(36.3.37)](#equation-one-physical-disk-point-before-all-the-statement-2) can depend on $x$. A finite list may be stacked, with the resulting errors controlled in the sum of squares under [(36.3.36)](#equation-one-physical-disk-point-before-all-the-statement).

For $z$ and $w$ separately take the two kernels for the same $x$. One possibility is to control a bidisk row via their product using only changes in one coordinate with the observation allowed to depend on the **other** center. This is different from the failed same-center choice in [(36.3.40)](#equation-one-physical-disk-point-before-all-the-statement-5). A uniform formula $M_F^*x\simeq\overline{F(b_*^z,b_*^w)}\otimes x$ for all parents and normalized singular tests would already contradict the closed-bidisk gap. We do not have the required estimates on such dependent observations. Strictness and the unrestricted quadratic approximation problem remain open.

<a id="proposition-sharp-norm-localization-on-a-product-of-two-selected-regions"></a>

### Proposition 36.3.4. Sharp norm localization on a product of two selected regions (conditional)

Under $s=S_z(m,\delta)\le1$, after localization along the two axes, a general bounded moving bidisk row acts by adjoints on the localized singular vectors with norm at most its supremum on the **intersection** of the two restrictions. The coefficient is one. The first restriction is transferred to a new Hilbert test before applying the second. The argument needs no estimate on the size of an analytic inverse of the row being tested.

<a id="part-sharp-norm-localization-on-a-product-statement"></a>

#### (i) Statement

Use [(36.3.1)](#equation-physical-partitions-for-arbitrary-singular-vectors-results)–[(36.3.6)](#equation-physical-partitions-for-arbitrary-singular-vectors-algebra-lifts-and-the-derivative-formula-2) with the same parent $F\in A^{1\times m}$, $A=A(\mathbb D^2)$, closed-bidisk bounds $\delta\le |F|\le1$, regular probability $\mu$, and $x\in\mathcal H=\overline A^{L^2(\mu)}$, $\|x\|\le1,\ \|M_F^*x\|\to0$. In each coordinate choose at most $d$ scalar weights $\chi_i$ from possibly different [Proposition 36.3.1](#proposition-physical-partitions-for-arbitrary-singular-vectors) partitions with common controls. Write $B_i$ for their algebra lifts in [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3), using the corresponding coordinate. Assume

<a id="equation-sharp-norm-localization-on-a-product-of-statement"></a>

$$
\|M_{1-B_i}^*x\|=o(1)\quad\text{for each choice}.
\tag{36.3.58}
$$

 For $p=z,w$ put

$$
\Theta_p(t)=\prod_{i:\,p_i=p}\chi_i(t),\qquad
        K_p=\{t\in\overline{\mathbb D}:\Theta_p(t)\ge1/2\}.
$$

 An empty list has product one. Use collar values on the boundary. For a moving row $g\in A^{1\times l}$ with $\|g\|_\infty\le1$, of **arbitrary finite length**,

<a id="equation-sharp-norm-localization-on-a-product-of-statement-2"></a>

$$
\boxed{\qquad \|M_g^*x\|\ \le\
          \left(\sup_{K_z\times K_w}|g|\right)\|x\|+o(1).
                    \qquad}
\tag{36.3.59}
$$

 An empty supremum of nonnegative quantities is zero. The little-oh is uniform on the indicated sequences with fixed $m,\delta,d$ and partition bounds. The same assertion holds after taking a direct sum of singular inputs, by using the scalar assertion on normalized components with small relative errors. This applies also with different choices of the data on different components. In this convention the bound on the right in the direct sum uses the sum of squared bounds under a square root.

The earlier [(25.1.1)](stopped-histories-and-physical-laws.md#equation-splitting-a-given-singular-test-along-an-a-partition-in-the-derivative-model)–[(25.1.6)](stopped-histories-and-physical-laws.md#equation-splitting-a-given-singular-test-along-an-consequences-for-successively-evaluated-operators) concerns splitting along observed disk values and successive operator products. Here $g$ can have arbitrary joint dependence and there need not be a formula for it in terms of the observations. The result gives an **upper** bound. Applying it to $g=F$ is consistent with $M_F^*x=o(1)$ and $|F|\ge\delta$.

<a id="part-sharp-norm-localization-on-a-product-shift-facts-and-a-second-type-of-test"></a>

#### (ii) Shift facts and a second type of test

We use [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) and the derivative lift [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3) on the original tests, and later for the following space with variable $w$. Given a compact $K\subset\overline{\mathbb D}$, put $\mathcal C$ equal to the uniform closure of polynomials on $K\times\mathbb T$. The same norm is the supremum over $K\times\overline{\mathbb D}$. For a probability $\nu$ comparable, for the individual test, to $\kappa\times dm$ with $\kappa$ a probability on $K$, let $\mathcal H'=\overline{\mathcal C}^{L^2(\nu)}$. Multiplication by $w$ is a pure isometry by the product norm comparison and the nonnegative frequencies. The restrictions of global functions in $A$ belong to $\mathcal C$. Scalar and matrix multipliers have operator norm bounded by their supremum norm, using the operator norm for matrices.

In either model let $t$ denote the shift variable and identify vectors with their $H^2(W)$ functions. Let $X$ have any finite auxiliary Hilbert factor $E$ and be singular for the original $F$ acting componentwise. For any contracting matrix multiplier $G$ into this factor, with analytic shift symbol $A_G$, one has

<a id="equation-sharp-norm-localization-on-a-product-of-shift-facts-and-a-second-type"></a>

$$
\|X(b)^* A_G(b)-\mathbb E_b[X^* A_G]\|
      \le C\big(\eta^{1/3}u_b(X)+K_\eta u_b(h)\big)=:\Delta(b),
\tag{36.3.60}
$$

 where $\mathbb E_b$ uses harmonic measure on the shift circle, $u_b(f)=(\mathbb E_b\|f\|^{3/2})^{2/3}$, $h=M_F^*x$ in shift notation, and $\eta\downarrow0$ slowly. Indeed [(36.1.2)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-2) identities restrict to the second space, with the residual divisible by $w-b$. For the proof of [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) take the filter $Q=FJ,\ Q=1$ on the slice, bounded within $\eta$ of $[0,1]$ as in [Proposition 36.3.1](#proposition-physical-partitions-for-arbitrary-singular-vectors), $\|J\|\le K_\eta$. For a constant vector $v$ of the input space, $\mathbb E_b\|(I-A_Q)v\|^2\le C\eta\|v\|^2$, by the fiber or the multiplication inequality of [Proposition 36.3.1(iii)](#part-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers). The fiber argument uses only the shift and the physical multiplication model, so applies to $\mathcal H'$ too. Thus one may insert $A_Q$ to the right of $A_G$ in the Poisson mean at cost $C\eta^{1/3}u_b(X)$, by Hölder and the uniform operator bound. Commute it to the left. There $X^* A_Q=L_F A_J+h^* A_J$, with $L_F=X^* A_F-h^*$ analytic, using the natural ampliations. Take the analytic mean and apply the same estimate with identity in place of $G$. This proves [(36.3.60)](#equation-sharp-norm-localization-on-a-product-of-shift-facts-and-a-second-type) without dependence on either matrix dimension.

If $R$ is a uniformly bounded multiplier into $E$ with $\|M_R^*x\|=o(1)$, then

<a id="equation-sharp-norm-localization-on-a-product-of-shift-facts-and-a-second-type-2"></a>

$$
X(b)^* A_R(b)=L_R(b)+D_R(b),\quad
       \|D_R(b)\|\le C_R\Delta(b)+u_b(M_R^*x) ,
\tag{36.3.61}
$$

 where $L_R$ is the positive-frequency part of $X^*A_R$. We use this both for $F$ with identities on $E$, and for the repeated scalar multipliers $1-B_i$. All auxiliary norms here are Hilbert norms.

The constant $X(0)$ is $o(1)$ by applying the adjoint of $Q$ at center zero, since it gives $X(0)$ at degree zero up to the effect of the other coefficients. More explicitly, $A_Q(0)=I$, $\|(A_Q-I)v\|_{H^2}\le C\sqrt\eta\|v\|$ for constant $v$, and $\|M_Q^*x\|\le K_\eta\|h\|$. This proves the assertion by testing against constant $v$.

For the second model [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3) continues to hold for the **same restricted lifts** constructed in the $w$ variable on the entire bidisk. Indeed the identity for the symbols in [Proposition 36.3.1(ii)](#part-physical-partitions-for-arbitrary-singular-vectors-algebra-lifts-and-the-derivative-formula) follows there by the same Cauchy potential and cancellation, now restricting the algebra-valued coefficients to $K\times\mathbb T$. Formula [(36.3.60)](#equation-sharp-norm-localization-on-a-product-of-shift-facts-and-a-second-type) gives the same maximal bound by the scalar Hardy–Littlewood maximal inequalities, and [(36.3.61)](#equation-sharp-norm-localization-on-a-product-of-shift-facts-and-a-second-type-2) handles $R=F$. The Green calculation [(36.3.5)](#equation-physical-partitions-for-arbitrary-singular-vectors-algebra-lifts-and-the-derivative-formula) uses only these bounds, $X(0)=o(1)$ and the derivative estimates of the cutoffs. In particular no two-variable dilation or measure regularity in $z$ is used here. The consequence we need of [(36.3.58)](#equation-sharp-norm-localization-on-a-product-of-statement), for either shift when applicable, is

<a id="equation-sharp-norm-localization-on-a-product-of-shift-facts-and-a-second-type-3"></a>

$$
\int \ell\, |1-\Theta_p|^2\|X'\|^2dA_0=o(1),
\tag{36.3.62}
$$

 by [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3), Green for the differences and the fixed bound on the number of factors. For this use of [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3) the norm identity [(36.3.6)](#equation-physical-partitions-for-arbitrary-singular-vectors-algebra-lifts-and-the-derivative-formula-2) is unnecessary.

<a id="part-sharp-norm-localization-on-a-product-retaining-only-intervals-inside-the-selected-region"></a>

#### (iii) Retaining only intervals inside the selected region

Use one shift and write $\Theta=\Theta_p$. Take a unit ball input $y$ to a matrix multiplier $G$, with Wold representative $Y$. We use $x^*G y$ as notation for the Hilbert pairing, conjugate linear on the left. Let $Z_s$ be Brownian motion from zero, first stopped on radius $r<1$ at $T_r$. Take successive stops $S_j$, starting at zero, when $\Theta(Z_s)$ has changed from its last stopped value by $1/8$, ending with $S_N=T_r$. Write $b_j=Z_{S_j}$, $\Delta_j X=X(b_{j+1})-X(b_j)$, and similarly for other functions. Retain the intervals indexed by

$$
\mathcal I=\{j<N:\Theta(b_j)\ge3/4\}.
$$

 All these decisions are made at their left endpoints. Throughout a retained interval $\Theta\ge5/8$. On any omitted interval $\Theta\le7/8$. The expected number of remaining stops from any stopping time is uniformly bounded. This is the argument of [Proposition 36.3.1(iv)](#part-physical-partitions-for-arbitrary-singular-vectors-the-last-intervals-and-a-physical-choice) for the Laplacian of the squared change of $\Theta$, since the derivative supports are covered by the union of at most $d$ packed families and the first and second derivative bounds persist by the product rule.

Accordingly [(36.3.9)](#equation-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers-3) holds, with the terminal radius included at the cost of one additional evaluation by conditional Jensen. In particular

<a id="equation-sharp-norm-localization-on-a-product-of-retaining-only-intervals-inside-the-selected"></a>

$$
\mathbb E\sum_{j\le N}
   \big(\Delta(b_j)^2+\|D_R(b_j)\|^2\big)=o(1),\qquad
 \mathbb E\sum_{j<N,\ j\notin\mathcal I}\|\Delta_j X\|^2=o(1).
\tag{36.3.63}
$$

 For the second bound use the stochastic isometry on omitted intervals, then [(36.3.62)](#equation-sharp-norm-localization-on-a-product-of-shift-facts-and-a-second-type-3) and the occupation formula up to exit. These estimates are uniform in the radius. The sums of expected squared increments of $X,Y$ are bounded by their squared Hardy norms, and $\mathbb E\sum_{j<N}\|Y(b_j)\|^2\le C\|y\|^2$.

For each test, after $x,y,G$ are given, take $r<1$ sufficiently close to one that

$$
x^*G y=\mathbb E X(b_N)^* A_G(b_N)Y(b_N)+o(1)
$$

 by radial second-norm convergence of $X$ and $A_GY$. We assume a uniform norm bound on $G$. Expand this last martingale pairing into its initial term and expected products of corresponding increments. The initial term is negligible by $X(0)=o(1)$. Discard the omitted intervals using [(36.3.63)](#equation-sharp-norm-localization-on-a-product-of-retaining-only-intervals-inside-the-selected) and the total increment bound of the martingale $A_GY$. On the retained intervals replace $\Delta_j(A_GY)$ by $A_G(b_{j+1})\Delta_jY$. Indeed the discarded contribution conditionally at $S_j$ is

$$
\mathbb E\big[(\Delta_j X)^* \Delta_j A_G\mid\mathcal F_{S_j}\big]Y(b_j)
  =\big(\mathbb E[X(b_{j+1})^* A_G(b_{j+1})\mid\mathcal F_{S_j}]
                -X(b_j)^* A_G(b_j)\big)Y(b_j).
$$

 Replace both products $X^* A_G$ by their harmonic comparisons [(36.3.60)](#equation-sharp-norm-localization-on-a-product-of-shift-facts-and-a-second-type). They cancel by optional sampling, and the errors sum to $o(1)$ by [(36.3.63)](#equation-sharp-norm-localization-on-a-product-of-retaining-only-intervals-inside-the-selected) and Cauchy–Schwarz. Consequently

<a id="equation-sharp-norm-localization-on-a-product-of-retaining-only-intervals-inside-the-selected-2"></a>

$$
x^*G y=\mathbb E\sum_{j\in\mathcal I}
             (\Delta_j X)^* A_G(b_{j+1})\,\Delta_j Y+o(1).
\tag{36.3.64}
$$

 Everything here stays inside the disk at the individual radius. No assertion of uniform radial convergence is used.

In particular in the second model take $G$ with entries restricted global functions. Then $\|A_G(b)\|\le\sup_{z\in K}\|G(z,b)\|$. Verify this first on polynomials by evaluation of the $w$-shift and the contractive action of the $z$-algebra on $K$, then by uniform approximation. At each individual $b$, evaluation of a multiplier depending only on $z$ gives a contractive homomorphism for that supremum norm since its multiplication operator has that norm bound. Thus [(36.3.64)](#equation-sharp-norm-localization-on-a-product-of-retaining-only-intervals-inside-the-selected-2) costs at most the supremum over $K\times K_w$ times $\|x\|\|y\|$, plus $o(1)$, by Cauchy–Schwarz and the two martingale increment bounds.

<a id="part-sharp-norm-localization-on-a-product-transferring-the-first-restriction-at-norm-one"></a>

#### (iv) Transferring the first restriction at norm one

Normalize $\|x\|=1$ along any subsequence where its norm stays bounded below, and take $y\in\mathcal H^l$ a unit vector realizing $\|M_g^*x\|$ in the pairing with $g$. The zero-norm cases are immediate. Use [(36.3.64)](#equation-sharp-norm-localization-on-a-product-of-retaining-only-intervals-inside-the-selected-2) with $G=g$, first shift $z$, and $K=K_z$. If $K$ is empty there is nothing further to prove. For $a\in\mathcal C^{1\times l}$ put

<a id="equation-sharp-norm-localization-on-a-product-of-transferring-the-first-restriction-at-norm"></a>

$$
\Lambda(a)=\mathbb E\sum_{j\in\mathcal I}(\Delta_j X)^*
     \mathcal A_a(b_{j+1})\,\Delta_j Y,\qquad
 \mathcal A_a(b)=a\big(b,A_w(b)\big)\quad (b\in K\cap\mathbb D),
\tag{36.3.65}
$$

 where $A_w$ is the original first-shift symbol of $w$. For each fixed $b$ evaluate the one-variable disk algebra entries at this contraction. The row norm is at most $\sup_{w\in\mathbb T}|a(b,w)|$, by applying the original shift symbol map to the fixed $w$-row $a(b,\cdot)$, or by polynomial approximation. These operators are analytic in the interior of $K$ in the disk, by uniform convergence from polynomials. The same convention holds for matrix inputs. The functional has norm at most one, by Cauchy–Schwarz in [(36.3.65)](#equation-sharp-norm-localization-on-a-product-of-transferring-the-first-restriction-at-norm). It agrees on the given $g$ with $x^*g y$ up to $o(1)$. The symbol agreement for restrictions of global functions follows by polynomials.

Let $R$ be the single concatenated row $F$ together with all $1-B_i$ for the **second** direction. It is uniformly bounded and its adjoint applied to $x$ is small. Crucially,

<a id="equation-sharp-norm-localization-on-a-product-of-transferring-the-first-restriction-at-norm-2"></a>

$$
\sup_{\substack{D\text{ a matching matrix over }\mathcal C\\
                          \|D\|_\infty\le1}}
                      |\Lambda(RD)|=o(1).
\tag{36.3.66}
$$

 Here $D$ has $l$ columns. In [(36.3.65)](#equation-sharp-norm-localization-on-a-product-of-transferring-the-first-restriction-at-norm) the factor on the left is

$$
(\Delta_j X)^* A_R(b_{j+1})=
        L_R(b_{j+1})-X(b_j)^* A_R(b_{j+1})+D_R(b_{j+1}).
$$

 Discard the last term by [(36.3.63)](#equation-sharp-norm-localization-on-a-product-of-retaining-only-intervals-inside-the-selected) and the bound on the increments of $Y$. The other two terms are values of an analytic row in the moving variable $b$ after fixing the left history. Multiply by $\mathcal A_D(b)(Y(b)-Y(b_j))$. This scalar analytic function has value zero at the start of the interval. Its conditional expectation at the end is zero by optional sampling. Indeed on this interval the path stays in the compact part $\Theta\ge5/8,\ |b|\le r$ inside the open region $\Theta>1/2$, and one can first stop on a slightly larger relatively compact open region. The radius and all individual bounds are fixed at this step. Absolute summability before the cancellation follows by [(36.3.9)](#equation-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers-3) for $X,L_R$ and the squared increment bound for $Y$. This proves [(36.3.66)](#equation-sharp-norm-localization-on-a-product-of-transferring-the-first-restriction-at-norm-2). Only using [(36.3.64)](#equation-sharp-norm-localization-on-a-product-of-retaining-only-intervals-inside-the-selected-2) on global products would not give [(36.3.66)](#equation-sharp-norm-localization-on-a-product-of-transferring-the-first-restriction-at-norm-2) with the **restricted** norm.

<a id="part-sharp-norm-localization-on-a-product-a-hilbert-test-on-the-restricted-space"></a>

#### (v) A Hilbert test on the restricted space

By Hahn–Banach and scalar measure representation, with the finite Euclidean dual norm, represent $\Lambda$ by a vector measure $\lambda$ of variation at most one on $K\times\mathbb T$. Independently represent $D\mapsto\Lambda(RD)$ on the matrix space with the supremum of the Hilbert–Schmidt norm by a matrix measure $\rho$ of variation $o(1)$. This follows from [(36.3.66)](#equation-sharp-norm-localization-on-a-product-of-transferring-the-first-restriction-at-norm-2), since the operator norm is at most the Hilbert–Schmidt norm. We take both representations bilinear, with transposes as necessary. The dimensions may vary because the dual of a finite-dimensional Hilbert ball is isometric. Only the first space and this one matrix amplification are required.

Convolve $\lambda$ in the $w$ coordinate with a bounded nonnegative probability density supported in a sufficiently small arc about 1. Call the result $\lambda'$. Take the arc small enough that $g,R$ change by $o(1)$ uniformly under these rotations, using the Euclidean row norms and individual continuity. Then

<a id="equation-sharp-norm-localization-on-a-product-of-a-hilbert-test-on-the-restricted"></a>

$$
\int g\,d\lambda'=\Lambda(g)+o(1),\qquad
       \int RD\,d\lambda'=\int D\,d\rho'\quad(D\text{ over }\mathcal C),
                   \qquad \|\rho'\|_{\rm TV}=o(1).
\tag{36.3.67}
$$

 Indeed convolve $\rho$ by the same rotations, and add the rotated products of the differences of $R$ with $\lambda$. Their matrix densities are outer products and have Hilbert–Schmidt norm bounded by the Euclidean product. Rotated $D$'s are in the same space. Both resulting measures are dominated, for the individual test, by a finite constant times $\kappa\times dm$, where one can take $\kappa$ to be the normalized sum of the first marginals of $|\lambda|,|\rho|$ and a point mass on $K$. There is no common bound on the convolution densities.

Use a probability $\nu$ dominating both $|\lambda'|$ and $|\rho'|$ up to a factor $1+o(1)$, comparable for this individual test to $\kappa\times dm$. For instance add the two variations and a vanishing positive multiple of that product, pad to mass one with the product if needed, then normalize. In $(\mathcal H')^l$ put

$$
x'=P_{(\mathcal H')^l}\overline{d\lambda'/d\nu}.
$$

 Then $\|x'\|\le1+o(1)$. By [(36.3.67)](#equation-sharp-norm-localization-on-a-product-of-a-hilbert-test-on-the-restricted), $\|M_R^*x'\|=o(1)$ componentwise in **total squared norm**. Indeed the squared integral of the matrix density of $\rho'$ is bounded by $(1+o(1))\|\rho'\|_{\rm TV}$, and testing on matrices $D$ gives the adjoint identity by density. Thus [(36.3.58)](#equation-sharp-norm-localization-on-a-product-of-statement) in the second direction and [(36.3.1)](#equation-physical-partitions-for-arbitrary-singular-vectors-results) hold on the restricted space. Apply the last conclusion of [Proposition 36.3.4(iii)](#part-sharp-norm-localization-on-a-product-retaining-only-intervals-inside-the-selected-region) there to the **column** $g^t$ and the constant input 1. It gives

$$
\|M_g^*x\|=|\Lambda(g)|+o(1)
       = |(x')^*g^t1|+o(1)
       \le\sup_{K_z\times K_w}|g|+o(1).
$$

 Restoring the initial normalization proves [(36.3.59)](#equation-sharp-norm-localization-on-a-product-of-statement-2).

<a id="part-sharp-norm-localization-on-a-product-checks-and-limits"></a>

#### (vi) Checks and limits

The terminal column orientation matters for unbounded $l$. Passing from a row to a column preserves its norm, and [(36.3.60)](#equation-sharp-norm-localization-on-a-product-of-shift-facts-and-a-second-type) handles the entire amplified output. A general operator-valued matrix functional on a supremum norm ball would have trace-class dual norm. Treating its entries as one Hilbert column in this final step would cost the Hilbert–Schmidt norm of the symbol. No assertion of that kind is made here.

An empty selected intersection forces $\|x\|=o(1)$ by applying [(36.3.59)](#equation-sharp-norm-localization-on-a-product-of-statement-2) to 1. For $g$ close to a row constant on the selected product, apply [(36.3.59)](#equation-sharp-norm-localization-on-a-product-of-statement-2) to the difference. This gives a route to physical approximation for moving vector rows controlled by adaptive partitions, regardless of the degree of intermediate formulas. The estimate is one-sided in norm. The unresolved step toward equality is to force a useful approximation or a lower adjoint bound for the actual parent on such sets. Neither the global uniform inverse nor the unrestricted quadratic approximation is established.

<a id="proposition-a-local-quotient-bound-and-physical-adaptive-partitions"></a>

### Proposition 36.3.5. A local quotient bound and physical adaptive partitions (conditional)

We extend [(36.3.59)](#equation-sharp-norm-localization-on-a-product-of-statement-2) in three ways. The symbol can be any matrix, the norm on the right can be taken after a bounded holomorphic correction on an open product, and the sets can be chosen down a tree. There is no bound on the two matrix dimensions or on the number of children at each vertex. The depth and the cost of the correction must be fixed first. The results concern adjoints under $s=S_z(m,\delta)\le1$.

<a id="part-a-local-quotient-bound-and-physical-statement-for-one-product"></a>

#### (i) Statement for one product

Use the setup of [Proposition 36.3.4](#proposition-sharp-norm-localization-on-a-product-of-two-selected-regions), with $\delta\le|F|\le1$ on the closed bidisk and all physical laws individually equivalent with bounded densities in both directions to normalized product Haar. In $\mathcal H=\overline A^{L^2(\mu)}$, $A=A(\mathbb D^2)$, take $x\in\mathcal H^e$ of norm at most one. Assume

<a id="equation-a-local-quotient-bound-and-physical-adaptive-statement-for-one-product"></a>

$$
\|M_F^*x\|=o(1),\qquad
  \|M_{1-B_i}^*x\|=o(1)\quad(1\le i\le d),
\tag{36.3.68}
$$

 with identities on the auxiliary space implied. Here the $B_i$ are selected scalar lifts from [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3) for the two coordinate shifts $p_i=z,w$, with corresponding weights $\chi_i$. The count $d$ and the partition controls are bounded. Use

$$
\Theta_p=\prod_{i:p_i=p}\chi_i,\qquad
 U_p=\{b\in\mathbb D:\Theta_p(b)>1/2\},\qquad U=U_z\times U_w .
$$

 Use one for empty products. Write $F_e=F\otimes I_e$. For any moving contraction $G\in A^{e\times n}$ and fixed $C<\infty,\ C\ge0$ define

$$
q_C(G;U)=\inf_{\|D\|_{H^\infty(U)}\le C}
      \|G-F_eD\|_{H^\infty(U)},\qquad D:U\to\mathbb C^{me\times n} ,
$$

 using operator norm, with value zero for empty $U$. Then

<a id="equation-a-local-quotient-bound-and-physical-adaptive-statement-for-one-product-2"></a>

$$
\boxed{\ \|M_G^*x\|\le q_C(G;U)\|x\|+o(1).\ }
\tag{36.3.69}
$$

 Functions on different components need not be related. The estimate is uniform for sequences as above, and in squared sum for direct sums with bounded total input norm and vanishing total squared errors in [(36.3.68)](#equation-a-local-quotient-bound-and-physical-adaptive-statement-for-one-product). In the latter formulation the sum of squared **positive parts of the excesses** is $o(1)$. Indeed, if the total error in Hilbert norm is $\epsilon\to0$, components with error larger than $\sqrt\epsilon$ times their norm have total squared mass at most $\epsilon$. On the remaining nonzero components normalize and apply the uniform sequential assertion. One may add a positive null sequence to $\epsilon$.

<a id="part-a-local-quotient-bound-and-physical-the-first-restriction-and-matrix-weights"></a>

#### (ii) The first restriction and matrix weights

Assume $\|x\|=1$ by the same normalization, and choose a norming unit $y\in\mathcal H^n$ so that $x^*G y=\|M_G^*x\|$. Apply [(36.3.60)](#equation-sharp-norm-localization-on-a-product-of-shift-facts-and-a-second-type)–[(36.3.66)](#equation-sharp-norm-localization-on-a-product-of-transferring-the-first-restriction-at-norm-2) to the $z$ shift, with $R$ now the concatenation of $F_e$ and $(1-B_i) I_e$ for all $w$ choices. Write $a$ for the input dimension of $R$. The martingale comparisons there apply to the entire matrix, since the errors are norms of rows between Hilbert spaces and the test in [(36.3.60)](#equation-sharp-norm-localization-on-a-product-of-shift-facts-and-a-second-type) is one constant unit direction. In [(36.3.62)](#equation-sharp-norm-localization-on-a-product-of-shift-facts-and-a-second-type-3) use [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3) for the amplified singular vector.

Make the following adjustment to the first restriction. After choosing the individual terminal radius $r<1$ in [(36.3.64)](#equation-sharp-norm-localization-on-a-product-of-retaining-only-intervals-inside-the-selected-2), put

$$
K=\{z:\ |z|\le (1+r)/2,\ \Theta_z(z)\ge9/16\}\Subset U_z .
$$

 The retained intervals lie in $K^\circ$ since $\Theta_z\ge5/8$ there. If there are none in the sense that $K^\circ$ is empty, [(36.3.64)](#equation-sharp-norm-localization-on-a-product-of-retaining-only-intervals-inside-the-selected-2) suffices. Take $\mathcal C$ to be the uniform closure on $K\times\mathbb T$ of polynomials in $w$ with coefficients in $A(K)$, the continuous functions on $K$ holomorphic in its interior. Substitution in [(36.3.65)](#equation-sharp-norm-localization-on-a-product-of-transferring-the-first-restriction-at-norm) is contractive at every matrix level and holomorphic in $K^\circ$ by polynomial approximation in $w$ only. Thus the analytic cancellation of [(36.3.66)](#equation-sharp-norm-localization-on-a-product-of-transferring-the-first-restriction-at-norm-2) holds in this algebra. We obtain

<a id="equation-a-local-quotient-bound-and-physical-adaptive-the-first-restriction-and-matrix-weights"></a>

$$
\|\Lambda\|_{(\mathcal C^{e\times n})^*}\le1,\quad
 \Lambda(G)=x^*G y+o(1),\quad
 \sup_{D\in\mathcal C^{a\times n},\ \|D\|\le1}|\Lambda(RD)|=o(1).
\tag{36.3.70}
$$

 In particular, neither a polynomial approximation across holes of $K$ nor a bounded extension of local holomorphic functions across those holes is needed.

Use the pairing $\operatorname{tr}(\lambda^*G)$. Hahn–Banach and measure representation give two matrix measures $\lambda,\rho$ for $\Lambda$ and $D\mapsto\Lambda(RD)$, of variation at most 1 and $o(1)$ respectively in **trace norm**, by duality with the operator norm. In finite dimensions the variation formula follows also by taking densities relative to the sum of entry variations and testing against measurable polar factors, approximated in integral by continuous contractions.

As in [(36.3.67)](#equation-sharp-norm-localization-on-a-product-of-a-hilbert-test-on-the-restricted), convolve in $w$ with a bounded probability density on a sufficiently short arc. For each rotation $T$, add to the rotated second measure the pushforward by $T$ of $(R\circ T-R)^*\lambda$. Its trace variation is bounded by $\|R\circ T-R\|_\infty\|\lambda\|_{\rm TV}$. Since $D\circ T$ is in the same algebra, the averaged measures have bounded densities $L,P$ relative to $\sigma=\kappa\times dm$, with $\kappa$ the sum of the first marginals of the original variations plus a point mass on $K$, normalized. The individual bounds need not be uniform. Choose the arc after $G,R$. With $|S|=(S^*S)^{1/2}$,

<a id="equation-a-local-quotient-bound-and-physical-adaptive-the-first-restriction-and-matrix-weights-2"></a>

$$
\int\operatorname{tr}|L|\le1,\quad\int\operatorname{tr}|P|=o(1),
 \quad\int\operatorname{tr}(L^*G)=\Lambda(G)+o(1),\quad
 \int\operatorname{tr}(L^*RD)=\int\operatorname{tr}(P^*D)
             \quad(D\in\mathcal C^{a\times n}).
\tag{36.3.71}
$$

 All integrals in this construction use $\sigma$.

For a positive null sequence $\tau$ set

$$
W=|L|+|P|+\tau I_n/n,\qquad
 \|D\|_W^2=\int\operatorname{tr}(D W D^*).
$$

 Let $\mathcal H'$ be the completion of $1\times n$ rows over $\mathcal C$ in this norm, identifying zero classes. Use its left amplifications for larger matrices and let $\Pi$ denote weighted projection from the ambient space in each size. Take

<a id="equation-a-local-quotient-bound-and-physical-adaptive-the-first-restriction-and-matrix-weights-3"></a>

$$
y'=I_n,\qquad x'=\Pi(LW^{-1}),\qquad
    M_R^*x'=\Pi(PW^{-1}).
\tag{36.3.72}
$$

 The last identity is [(36.3.71)](#equation-a-local-quotient-bound-and-physical-adaptive-the-first-restriction-and-matrix-weights-2) on a dense set. We have

$$
\|y'\|_W^2\le1+o(1),\qquad \|x'\|_W^2\le1,\qquad
   \|M_R^*x'\|_W^2=o(1).
$$

 Indeed $0\le|S|\le W$ gives $|S|W^{-1}|S|\le|S|$ by squaring the contraction $W^{-1/2}|S|W^{-1/2}$. Take traces for $S=L,P$. Individual norm equivalence to the product norm and nonnegative $w$ frequencies ensure the $w$-shift is a pure isometry. Left multiplication by matrices over $\mathcal C$ retains its supremum norm bound at every size. The factor $I_n/n$ prevents any dimensional loss.

<a id="part-a-local-quotient-bound-and-physical-the-second-restriction-and-local-subtraction"></a>

#### (iii) The second restriction and local subtraction

For this weighted space the proofs of [(36.3.60)](#equation-sharp-norm-localization-on-a-product-of-shift-facts-and-a-second-type)–[(36.3.63)](#equation-sharp-norm-localization-on-a-product-of-retaining-only-intervals-inside-the-selected) are unchanged. In particular if $Q=FJ$ is the filter from [Proposition 36.3.1(iii)](#part-physical-partitions-for-arbitrary-singular-vectors-a-summable-comparison-at-stopped-centers) in variable $w$ at $b$, $A_Q(b)=I$ by divisibility. For every constant Wold vector $v$,

$$
\mathbb E_b\|(I-A_Q)v\|^2
 =\mathbb E_b\|(A_Q-\tfrac12 I)v\|^2-\tfrac14\|v\|^2
 \le(\eta+\eta^2)\|v\|^2 .
$$

 This uses the global multiplier bound on $Q-1/2$. The same restricted lifts $B_i$ have [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3) by the symbol substitution and Green argument of [Proposition 36.3.1(ii)](#part-physical-partitions-for-arbitrary-singular-vectors-algebra-lifts-and-the-derivative-formula) as in [Proposition 36.3.4(ii)](#part-sharp-norm-localization-on-a-product-shift-facts-and-a-second-type-of-test). In particular the small label errors in [(36.3.72)](#equation-a-local-quotient-bound-and-physical-adaptive-the-first-restriction-and-matrix-weights-3) imply [(36.3.62)](#equation-sharp-norm-localization-on-a-product-of-shift-facts-and-a-second-type-3) in $w$.

Use [(36.3.64)](#equation-sharp-norm-localization-on-a-product-of-retaining-only-intervals-inside-the-selected-2) with $x',y',G$ in this space. For each $H\in H^\infty(U)^{e\times n}$ define its symbol at $b\in U_w$ by taking the shift symbol at $b$ of multiplication by $H(\cdot,b)|_K$, an $A(K)$ matrix independent of the shift variable. It has norm bounded by $\sup_{z\in K}\|H(z,b)\|$, respects products between compatible sizes, and is holomorphic on $U_w$. Indeed $b\mapsto H(\cdot,b)|_K$ is holomorphic in uniform norm by the Cauchy formula, and the bounded shift symbol map on each fixed coefficient is holomorphic. It agrees on global $G$ by polynomial approximation.

Consequently the second retained sum [(36.3.65)](#equation-sharp-norm-localization-on-a-product-of-transferring-the-first-restriction-at-norm) defines a functional $\Lambda_2$ on these bounded holomorphic matrices satisfying

<a id="equation-a-local-quotient-bound-and-physical-adaptive-the-second-restriction-and-local-subtraction"></a>

$$
\|\Lambda_2\|\le1+o(1),\quad \Lambda_2(G)=x^*G y+o(1),\quad
 \sup_{\|D\|_{H^\infty(U)}\le1}|\Lambda_2(F_eD)|=o(1).
\tag{36.3.73}
$$

 For the middle equality use [(36.3.70)](#equation-a-local-quotient-bound-and-physical-adaptive-the-first-restriction-and-matrix-weights)–[(36.3.72)](#equation-a-local-quotient-bound-and-physical-adaptive-the-first-restriction-and-matrix-weights-3). For the last, expand $(\Delta X')^*A_{F_e}$ at the right endpoint by [(36.3.61)](#equation-sharp-norm-localization-on-a-product-of-shift-facts-and-a-second-type-2). The analytic terms paired against the local symbol of $D$ and the increment of $Y'$ have conditional mean zero since the retained interval stays in $\{\Theta_w\ge5/8,\ |w|\le r_2\}\Subset U_w$, where $r_2<1$ is the second individual radius. The errors sum to $o(1)$ by [(36.3.63)](#equation-sharp-norm-localization-on-a-product-of-retaining-only-intervals-inside-the-selected), without derivatives of $D$. When $U_w$ is empty the retained sum is zero. Subtract $F_e D$ at cost $C\,o(1)$ to obtain [(36.3.69)](#equation-a-local-quotient-bound-and-physical-adaptive-statement-for-one-product-2).

A useful variant of [(36.3.73)](#equation-a-local-quotient-bound-and-physical-adaptive-the-second-restriction-and-local-subtraction) holds for any prescribed additional list of uniformly bounded global matrices $R_0$ with output dimension $e$ and $\|M_{R_0}^*x\|=o(1)$ in total, provided the concatenated row operator is uniformly bounded. Include them in $R$ in [(36.3.70)](#equation-a-local-quotient-bound-and-physical-adaptive-the-first-restriction-and-matrix-weights), and use [(36.3.61)](#equation-sharp-norm-localization-on-a-product-of-shift-facts-and-a-second-type-2) on the second shift as well. Thus the same local subtraction is available for this whole list.

<a id="part-a-local-quotient-bound-and-physical-adaptive-partitions-and-physical-norms"></a>

#### (iv) Adaptive partitions and physical norms

Take an adaptive tree of fixed maximum depth $d$. At each internal vertex choose $z$ or $w$ and a coordinate partition as in [(19.2.41)](adaptive-disk-observations.md#equation-rounding-a-disk-partition-with-carleson-packing-statement), with common bounds. Membership in an original leaf requires positivity of each selected weight on its path. The tree and all choices may vary with the test. Start with $x$ as in [(36.3.68)](#equation-a-local-quotient-bound-and-physical-adaptive-statement-for-one-product) **without any labels**. The following choices can be made before all global matrix observations $G$.

Round each visited partition by [(19.2.42)](adaptive-disk-observations.md#equation-rounding-a-disk-partition-with-carleson-packing-statement-2)–[(19.2.46)](adaptive-disk-observations.md#equation-rounding-a-disk-partition-with-carleson-packing-smoothing) and truncate to a finite partition with one extra dummy child as in [Proposition 36.3.1(i)](#part-physical-partitions-for-arbitrary-singular-vectors-results). Stop at dummy children. Use $B_j$ of [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3), and assign vectors from parent $v$ to children $vj$ by

$$
x_{\varnothing}=x,\qquad x_{vj}=M_{B_j}^*x_v .
$$

 Take the truncation so far out that the sum over that generation of incoming shift energies $\int\ell\|X_v'\|^2dA_0$ outside the truncation radii is $o(1)$. This is possible after seeing the finite preceding generations. The dummy children have total squared norm $o(1)$ by [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3). We can pad short branches by identity choices.

For each final branch $l$ use the product $U_l$ of [Proposition 36.3.5(i)](#part-a-local-quotient-bound-and-physical-statement-for-one-product) formed with these rounded, truncated weights along its path. A real branch has $U_l$ inside the original leaf by [(19.2.42)](adaptive-disk-observations.md#equation-rounding-a-disk-partition-with-carleson-packing-statement-2). Ignore dummy leaves in any claim about the original tree. With bounded depth the following facts hold.

<a id="equation-a-local-quotient-bound-and-physical-adaptive-adaptive-partitions-and-physical-norms"></a>

$$
\sum_l\|x_l\|^2=\|x\|^2+o(1),\qquad
 \sum_l\left(\|M_F^*x_l\|^2+
              \sum_{i\text{ on }l}\|M_{1-B_i}^*x_l\|^2\right)=o(1).
\tag{36.3.74}
$$

 Indeed [(36.3.6)](#equation-physical-partitions-for-arbitrary-singular-vectors-algebra-lifts-and-the-derivative-formula-2) preserves squared mass in total, and adjoints commute with the parent action at uniformly bounded stacked norm at every generation. For a new label $j$, apply [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3) on its child $x_{vj}$ to the same partition, selecting just component $j$. The derivative for the difference $M_{1-B_j}^*x_{vj}$ is thus $(1-\chi_j)\chi_j X_v'$ up to vanishing summed squared error by [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3) on the parent, and the constants are negligible. The displayed derivative is supported on the packed boxes and its squared factors sum to at most one. Use [(2.7.13)](duality-and-the-slice-norm.md#equation-constant-disk-limits-what-the-slice-estimate-forces-2) and Green. Propagate previous errors by commutation. All applications to different vertices and to growing lists use normalization as after [(36.3.69)](#equation-a-local-quotient-bound-and-physical-adaptive-statement-for-one-product-2).

For any fixed $0<R<1$, except for leaves of total squared mass $o(1)$, each $U_l$ contains a product of pseudohyperbolic disks of radius $R$ where every selected rounded weight equals one. In fact [(36.3.62)](#equation-sharp-norm-localization-on-a-product-of-shift-facts-and-a-second-type-3) holds on each axis in squared sum on the leaves. Remove for each axis the enlarged packed boxes of all its partitions along the path, with enlargement containing the $R$-neighborhood in that metric. The enlargement has fixed packing since a box meets boundedly many enlarged neighbors of comparable depths, with constants depending on $R$. The removed energy is $o(1)$ in total by [(2.7.13)](duality-and-the-slice-norm.md#equation-constant-disk-limits-what-the-slice-estimate-forces-2). Off the enlargement, if there is no point of positive product, [(36.3.62)](#equation-sharp-norm-localization-on-a-product-of-shift-facts-and-a-second-type-3) makes the remaining energy negligible. The constant terms are negligible too. Otherwise a whole disk has all the selected weights one by continuity and avoidance of the exceptional boxes. Apply separately to the two axes.

To obtain **one** physical partition before all observations, use [(36.3.37)](#equation-one-physical-disk-point-before-all-the-statement-2) and [Proposition 36.3.3(ix)](#part-one-physical-disk-point-before-all-one-physical-selection) on each incoming vector and round its observed $\chi$ to the largest coordinate. This gives a Borel choice of child at every physical point, with vanishing error simultaneously on all translates by contraction adjoints. Here and below uniformity means the supremum is taken **after integrating**. To apply the assertion at a generation, discard vectors with large relative parent error as after [(36.3.69)](#equation-a-local-quotient-bound-and-physical-adaptive-statement-for-one-product-2), and choose maps on the remaining normalized vectors. For clarity, the infimum over Borel child choices of the supremum of the squared errors goes to zero uniformly as the relative error goes to zero, by the sequential assertion [(36.3.37)](#equation-one-physical-disk-point-before-all-the-statement-2). Attain this infimum to within an additive null sequence on each normalized vector. The discarded vectors cost only a constant times their total squared norm. Taking paths gives a Borel partition $(D_l)$ on the physical torus with

<a id="equation-a-local-quotient-bound-and-physical-adaptive-adaptive-partitions-and-physical-norms-2"></a>

$$
\sup_{\|h\|_\infty\le1}
     \sum_l\|M_h^*x_l-\mathbf1_{D_l}M_h^*x\|_2^2=o(1)
\tag{36.3.75}
$$

 for all global matrices into $\mathbb C^e$. Indeed at each split the translates commute with the scalar label adjoints. The previous physical errors split isometrically by indicator multiplication and the new errors have vanishing summed squares. For a prescribed finite list one can instead use [(36.3.4)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-4) on the augmented array and allow the physical choice to depend on the list.

Apply [(36.3.69)](#equation-a-local-quotient-bound-and-physical-adaptive-statement-for-one-product-2) to [(36.3.74)](#equation-a-local-quotient-bound-and-physical-adaptive-adaptive-partitions-and-physical-norms) and use [(36.3.75)](#equation-a-local-quotient-bound-and-physical-adaptive-adaptive-partitions-and-physical-norms-2) with $h=G,I_e$. This yields

<a id="equation-a-local-quotient-bound-and-physical-adaptive-adaptive-partitions-and-physical-norms-3"></a>

$$
\boxed{\quad
 \sup_{\|G\|_\infty\le1}
 \sum_l\Big(\|\mathbf1_{D_l}M_G^*x\|_2
      -q_C(G;U_l)\|\mathbf1_{D_l}x\|_2\Big)_+^2=o(1) .
 \quad}
\tag{36.3.76}
$$

 The same proof gives the bound for $G H$ with $\|H\|_\infty\le1$ and the previous cost $q_C(G;U_l)$ by right multiplication. A dummy leaf may use zero cost. One may use **different** $G_l$ directly in [(36.3.69)](#equation-a-local-quotient-bound-and-physical-adaptive-statement-for-one-product-2) on $x_l$ in squared sum. Formula [(36.3.75)](#equation-a-local-quotient-bound-and-physical-adaptive-adaptive-partitions-and-physical-norms-2) by itself does not justify this replacement on the physical left side of [(36.3.76)](#equation-a-local-quotient-bound-and-physical-adaptive-adaptive-partitions-and-physical-norms-3).

<a id="part-a-local-quotient-bound-and-physical-oscillation-and-scope"></a>

#### (v) Oscillation and scope

For any fixed list of global matrix contractions, suppose that on each nonempty real $U_l$ each matrix $G$ differs from its value at a chosen pair $(b_l,c_l)\in U_l$ by at most $\alpha$ after subtraction of $F_eD_l$ with $\|D_l\|\le C$. Then

<a id="equation-a-local-quotient-bound-and-physical-adaptive-oscillation-and-scope"></a>

$$
\left\|M_G^*x-
     \sum_l\mathbf1_{D_l}G(b_l,c_l)^*x\right\|_2
                          \le\alpha\|x\|+o(1).
\tag{36.3.77}
$$

 Use arbitrary points in the bidisk on empty and dummy products. The bound follows by [(36.3.69)](#equation-a-local-quotient-bound-and-physical-adaptive-statement-for-one-product-2) on $x_l$ for the differences, scaling by two, then [(36.3.75)](#equation-a-local-quotient-bound-and-physical-adaptive-adaptive-partitions-and-physical-norms-2) for $G,I_e$. The estimate is uniform over $G$ with these hypotheses. In particular the pairs can be fixed in advance if ordinary oscillations on the original leaves are bounded by $\alpha$. This last conclusion only applies to trees with controlled coordinate partitions. [Lemma 19.1.6](adaptive-disk-observations.md#lemma-radial-variation-separates-the-first-two-orders-of-disk-parameters) illustrates the cost of that restriction.

As another consequence, nonvanishing [(36.3.68)](#equation-a-local-quotient-bound-and-physical-adaptive-statement-for-one-product) forces unbounded local inverse costs for $F$ on the products in [Proposition 36.3.5(i)](#part-a-local-quotient-bound-and-physical-statement-for-one-product), by setting $G=1$ in [(36.3.69)](#equation-a-local-quotient-bound-and-physical-adaptive-statement-for-one-product-2) with scalar input (or using the identity). In [Proposition 36.3.5(iv)](#part-a-local-quotient-bound-and-physical-adaptive-partitions-and-physical-norms), if a subcollection of leaves has uniformly bounded local inverse costs then its total physical $|x|^2$-mass vanishes. A bounded correction may be chosen independently on each component of each of these products. Neither an estimate with $C$ growing freely nor a common bounded local cost for the remaining leaves is established. In particular the inequality $q_C(F;U_l)=0$ for $C\ge1$ is compatible with the original lower gap. Strictness and unrestricted quadratic approximation are still unresolved.

<a id="lemma-an-obstruction-for-observations-chosen-at-the-other-disk-center"></a>

### Lemma 36.3.6. An obstruction for observations chosen at the other disk center (conditional)

Conditional proof under **hypothetical failure and $s=S_z(m,\delta)\le1$**. We address the question at the end of [Proposition 36.3.3](#proposition-one-physical-disk-point-before-all-the-disk-tests). Even two of its actual analytic kernels, with the same grid ratio in the two directions, can give error tending to one when the disk contraction is chosen as a holomorphic function of the **other** sampled center. One disk polynomial of $zw$ suffices. The examples use the freedom to let the relative grid step go to zero slowly. No obstruction to all possible choices follows.

<a id="part-an-obstruction-for-observations-chosen-at-result"></a>

#### (i) Result

Use $A=A(\mathbb D^2)$, Euclidean norms and normalized Haar measures. There are parent rows $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the **closed bidisk**, positive trigonometric polynomial probability densities for $\mu$ giving simultaneous regular tests in both directions as in [(11.1.19)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-a-projection-identity-at-every-center), and $x=1$ with $\|T_F1\|\to0$. Here $\mathcal H=\overline A^{L^2(\mu)}$ and $T_g1=P_{\mathcal H}\bar g$, componentwise for rows. Both marginals are Haar. Use the two finite probability kernels of [(36.3.39)](#equation-one-physical-disk-point-before-all-the-statement-4), with centers $b_j,c_l$, weights $\lambda_j^z,\lambda_l^w$, and analytic approximants $L_j^z,L_l^w$. We also choose physical maps taking values among their respective centers, as in [(36.3.37)](#equation-one-physical-disk-point-before-all-the-statement-2)–[(36.3.40)](#equation-one-physical-disk-point-before-all-the-statement-5).

There are scalar polynomial contractions $G(z,w)=f(zw)$, $\|f\|_{A(\mathbb D)}\le1$, such that

<a id="equation-an-obstruction-for-observations-chosen-at-the-result"></a>

$$
\begin{aligned}
   &\|T_G1\|_2\le\|G\|_{L^2(\mu)}\to0,\qquad
            \|G(\zeta,c)\|_2+\|T_{G(\cdot,c)}1\|_2=o(1),\\
   &\|1-G(b,c)\|_2=o(1),\qquad
          \|T_{G(\cdot,c)}1-\overline{G(b,c)}\|_2\to1 .
 \end{aligned}
\tag{36.3.78}
$$

 In this formula the physical pair $(\zeta,\omega)$ has law $\mu$. The points $b,c$ are either the two physical maps, or sampled with the two indicated conditional marginals at the physical point, including the product law. Any coupling works. In $T_{G(\cdot,c)}1$ first form ordinary adjoints of the disk polynomials $G(z,c_l)$, then use the output at the selected index. We obtain the corresponding discrepancy for analytic averages in [Lemma 36.3.6(vi)](#part-an-obstruction-for-observations-chosen-at-analytic-averages-and-a-singular-row). Moreover $G$ can be included as an extra component of a singular parent row, with an explicit change in the row length and gap. All uses of $s\le1$ are at the original parameters. In [Lemma 36.3.6(viii)](#part-an-obstruction-for-observations-chosen-at-a-parent-at-the-original-parameters) we also give an obstruction for the singular parent itself with **unchanged** parameters. That part uses a change of the second kernel probabilities of uniformly vanishing total variation.

<a id="part-an-obstruction-for-observations-chosen-at-the-scales-and-the-test-laws"></a>

#### (ii) The scales and the test laws

Take an even integer $k\ge6$, fixed initially. Use these relative grid steps and squared heights

$$
\eta=1/k,\qquad t_j=(1+\eta)^{-2j},\qquad
              N=\min\{j\ge1:t_j\le\eta^2\}.
$$

 Partition $[0,1]$ by the endpoints $0,t_N,t_{N-1},\ldots,t_1,1$. Call the successive intervals bands, in increasing order. Split each band into $k$ equal cells. Use the cell endpoints and weights

$$
0=q_0<q_1<\cdots<q_h=1,\qquad
                h=k(N+1),\qquad \pi_i=q_i-q_{i-1}.
$$

 We first take sequence limits with all of this fixed, writing $o_k(1)$. Only later do we choose a diagonal as $k\to\infty$.

We specify the observation polynomial now to fix all concentration tolerances. Let $t=1-1/k,\ R=k^2$. Use the polynomial contraction

$$
\Phi_k(v)=\frac{1+t}{2(1+t^R)}(1-v)\sum_{r=0}^{R-1}(tv)^r,
       \qquad \Phi_k(1)=0,\qquad \Phi_k(0)\longrightarrow1 .
$$

 Indeed $\sup_{|v|\le1}|(1-v)/(1-tv)|=2/(1+t)$, by the boundary formula, and $|1-(tv)^R|\le1+t^R$. Let $\gamma_i=\exp(2\pi\mathrm i(i-1)/h)$. For integers $a_i\ge0$ to be specified, set

$$
\sigma_i(u)=\frac1h\sum_{\ell=0}^{h-1}(\bar\gamma_i u)^\ell,
       \qquad g(u)=\sum_{i=1}^h
           \sigma_i(u)^2\Phi_k((\bar\gamma_i u)^{a_i}).
$$

 By discrete Fourier isometry $\sum|\sigma_i(u)|^2\le1$ on the closed disk, hence $g$ is a contraction there. One can take any $0\le a_i\le l_i$ in the concentration argument below.

Use the diagonal cells of [Proposition 25.3.6(vi)](stopped-histories-and-physical-laws.md#part-joint-projections-at-stopped-labels-the-test-family), based on [Proposition 24.4.7(ii)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-localizing-copies-and-shifting-the-annihilators). Make two modifications. Use the probabilities $\pi_i$ in the mixture. Also take **all second-coordinate lower degrees larger than all first-coordinate upper degrees by a factor tending to infinity**. We verify the relevant construction to keep the two scale requirements distinct.

Start with parents $F_*$ with inverse costs tending to infinity, put $\lambda$ equal to the reciprocal cost and take $\gamma=o(\lambda)$ positive. In [(24.4.46)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators)–[(24.4.48)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-3) at exponent 2 use the same list of distinct centers $\xi_i=\exp(\pi\mathrm i(i-1)/h)$ on both axes. Use the two degree lists

$$
l_1<d_1<\cdots<l_h<d_h,\qquad l'_1<d'_1<\cdots<l'_h<d'_h,
 \qquad l_1\to\infty,\quad
  \max_{i<h}d_i/l_{i+1}\to0,\qquad d_h/l'_1\to0 .
$$

 One chooses the first list completely before the second. The inverse-automorphism peak maps of [(24.4.47)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-2) have the required approximation near each assigned center independently of every other automorphism. The choice of $\epsilon$ there uses only the modulus of continuity of the original parent and the slack. Thus the marginal tolerances of [(24.4.48)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-3) can be imposed one axis at a time, choosing each lower degree before its automorphism and the upper degree afterwards. Require that the rotated coordinates converge in probability to the respective centers, also after the vanishing positive admixture. Impose in addition

$$
\|g(uv)\|_{L^2(P_i\,dm_2(u,v))}\le \lambda^2
                            \qquad(1\le i\le h)
$$

 for all the indicated choices of exponents. Indeed at fixed $k$, $\sigma(\gamma_i)=e_i$ and $\Phi_k(1)=0$. Make $|uv-\gamma_i|$ and $l_i|uv-\gamma_i|$ as small as needed in probability, since $|(\bar\gamma_i uv)^a-1|\le l_i|uv-\gamma_i|$ for $a\le l_i$. This uses only the coordinate tolerances at the individual positions after choosing $l_i$, with $l'_i\ge l_i$. Continuity, the uniform bound one and the free size of the positive admixture prove the additional requirement. This gives a common $F_1$, positive polynomial probabilities $P_i$, and row densities $R_i$, both densities of degrees at most $(d_i,d'_i)$, with

$$
\operatorname{supp}\widehat R_i
           \subset\{(a,b): a>l_i\ \text{or}\ b>l'_i\},\qquad
   \|F_1-R_i/P_i\|_{L^2(P_i dm_2)}\le\lambda+3\gamma/4 .
$$

 These are the conclusions of [Proposition 24.4.7(ii)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-localizing-copies-and-shifting-the-annihilators) before flattening. The composition producing $F_1$ preserves the parent bounds.

As in [Proposition 25.3.6(vi)](stopped-histories-and-physical-laws.md#part-joint-projections-at-stopped-labels-the-test-family) approximate $|F_1-R_i/P_i|^2P_i$ by trigonometric polynomials to uniform accuracy less than one third of the difference between $(\lambda+\gamma)^2$ and $(\lambda+3\gamma/4)^2$. Take

$$
a_1=0,\qquad
              a_i=\lfloor\sqrt{(d_{i-1}+1)l_i}\rfloor
                                  \quad(2\le i\le h).
$$

 Let $d_*$ bound all the old degrees including the approximations and all the polynomials $|g(uv)|^2P_i(u,v)$. Use

$$
\pi_D(z,w)=(z^D w,zw^D),\quad \Pi=\pi_M\circ\pi_T,\qquad
         J=(M+1)(T+1),\quad B=M+T .
$$

 Choose $M$ and then $T$ large enough that $4B(d_*+1)<J,\ J(d_*+1)<T^2-1$. The old frequency $(a,b)$ becomes

$$
(Ja+B(b-a),\ Jb+B(a-b)).
$$

 Thus both new coordinates are nonzero for any old nonzero frequency in these lists. A positive index above $l_i$ or $l'_i$ remains above $Jl_i$ or $Jl'_i$ respectively. For

$$
\rho_i=P_i\circ\Pi,\qquad V_i=R_i\circ\Pi,\qquad F=F_1\circ\Pi,
 \quad D_i=J(d_i+1),\quad L_i=Jl_i
$$

 and the analogous primed degrees, we have

<a id="equation-an-obstruction-for-observations-chosen-at-the-the-scales-and-the-test-laws"></a>

$$
\begin{aligned}
   &\deg\rho_i\le(D_i,D'_i),\quad
      \operatorname{supp}\widehat V_i\subset
               \{(a,b):a>L_i\ \text{or}\ b>L'_i\},\\
   &\rho_i dm_2\ \text{has both marginals Haar},\qquad
     (\zeta\omega)^J\longrightarrow\gamma_i=\xi_i^2
                       \quad\text{in probability on cell }i .
 \end{aligned}
\tag{36.3.79}
$$

 The $+1$ in the upper degrees allows for the other axis having much larger degree. The composition preserves Haar since it is a surjective torus homomorphism. The conditional second norm of $F-V_i/\rho_i$ is at most $\lambda+\gamma$ in each direction by integrating the comparison polynomials, whose nonconstant terms now vanish on either marginal integration. Define $G=g((zw)^J)$. Since the product of the two coordinates of $\Pi$ equals $(zw)^J$, the same integration argument applied to $|g(uv)|^2P_i(u,v)$ proves that in **both** directions the conditional second norm of $G$ on each cell is at most $\lambda^2$. Use

$$
d\mu=\sum_i\pi_i\rho_i\,dm_2
$$

 and retain the index $I$ in an enlarged law. Jensen gives the two conditional bounds for the mixture with error $F-\sum_i\pi_i V_i/\sum_i\pi_i\rho_i$. The frequency assertion gives annihilation against analytic columns, proving all the stated parent and test properties.

<a id="part-an-obstruction-for-observations-chosen-at-gaps-powers-and-radial-profiles"></a>

#### (iii) Gaps, powers and radial profiles

For $1\le i<h$ put $n_i=J a_{i+1}$ and put $n_0=0,\ m_i=n_{i-1}=Ja_i$. Thus $n_i/\sqrt{D_iL_{i+1}}\to 1$ for every $i\ge1$ here. Let $P_n$ be projection onto $\mathcal H\ominus z^n\mathcal H$. For all $D_i<n\le L_{i+1}$,

<a id="equation-an-obstruction-for-observations-chosen-at-the-gaps-powers-and-radial-profiles"></a>

$$
P_n 1=\mathbf1_{\{I\le i\}}+o_k(1),\qquad
       T_{z^n}1=\bar\zeta^n\mathbf1_{\{I>i\}}+o_k(1)
\tag{36.3.80}
$$

 in enlarged second norm. For $0\le n\le L_1$ use the second formula with $i=0$. Also $T_{w^n}1=\bar\omega^n+o_k(1)$ up to $L'_1$. The estimates are uniform over each indicated range.

Indeed use the masks $Q_n\in z^n A$ of [(24.4.35)](ordered-paths-and-singular-tests.md#equation-separated-fourier-rectangles-for-the-singular-tests-global-thresholds-on-the-original-law), $z^n(1-Q_n)=FJ_n$, at slack tending to zero with $(\lambda+\gamma)\sup_n\|J_n\|_\infty=o(1)$, and $Q_0=1$. Their ranges approach $[0,1]$ uniformly. On the early cells the mean of $Q_n$ vanishes by degree, on the later cells the mean of $1-Q_n$ tends to zero by [(36.3.79)](#equation-an-obstruction-for-observations-chosen-at-the-the-scales-and-the-test-laws) and the error bound. Thus $Q_n=\mathbf1_{\{I>i\}}+o_k(1)$ in second norm. The early indicator is orthogonal to $z^n\mathcal H$, so projecting onto this subspace gives [(36.3.80)](#equation-an-obstruction-for-observations-chosen-at-the-gaps-powers-and-radial-profiles), using $(1-P_n)1=z^n T_{z^n}1$. For powers up to the initial lower degree there are no early cells. The same argument works with $w$ and masks $Q'_n$.

Let $X$ be the Wold function of 1 at $z$. Then

<a id="equation-an-obstruction-for-observations-chosen-at-the-gaps-powers-and-radial-profiles-2"></a>

$$
\|X(b)\|^2=x_z(|b|)=\sum_{\ell=0}^{D_h}p_\ell |b|^{2\ell},
            \qquad p_\ell=\|X_\ell\|^2,\quad \sum p_\ell=1 .
\tag{36.3.81}
$$

 The truncation follows from the degree and the orthogonality of coefficient vectors from invariance under $(\zeta,\omega)\mapsto(\alpha\zeta,\alpha^{-T}\omega)$, $\alpha^{T^2-1}=1$. These transformations preserve $\pi_T$, hence the density and the wandering space. The coefficients of 1 have distinct characters $\alpha^{-\ell}$ since $D_h<T^2-1$. This is the same argument as [Proposition 24.4.7(iii)](ordered-paths-and-singular-tests.md#part-prescribing-the-joint-law-of-the-making-the-errors-conditional-and-the-wold-norms-radial). Also $x_z(0)=o_k(1)$ and the profile is eventually strictly increasing by [(36.3.80)](#equation-an-obstruction-for-observations-chosen-at-the-gaps-powers-and-radial-profiles).

By [(36.3.80)](#equation-an-obstruction-for-observations-chosen-at-the-gaps-powers-and-radial-profiles) the mass below $D_i+1$ and below $L_{i+1}$ both tend to $q_i$. Thus for fixed $a>0$, since $D_i/n_i,n_i/L_{i+1}\to0$,

<a id="equation-an-obstruction-for-observations-chosen-at-the-gaps-powers-and-radial-profiles-3"></a>

$$
x_z(\exp(-a/n_i))\longrightarrow q_i .
\tag{36.3.82}
$$

 In particular for a fixed gap $\epsilon>0$, $|b|^{n_i}\to0$ uniformly where $x_z(|b|)\le q_i-\epsilon$. Use monotonicity and then increase $a$. For the unique radius with $x_z(R_*)=q_i$, we also have

<a id="equation-an-obstruction-for-observations-chosen-at-the-gaps-powers-and-radial-profiles-4"></a>

$$
\sum_{\ell<n_i} R_*^{2\ell}p_\ell=q_i+o_k(1).
\tag{36.3.83}
$$

 Indeed at $R_0=\exp(-1/n_i)$ this follows by the three frequency blocks just used. The change in the truncated sum is bounded by $|x_z(R_*)-x_z(R_0)|$ since all summands move in the same direction.

<a id="part-an-obstruction-for-observations-chosen-at-where-the-first-kernel-places-its-points"></a>

#### (iv) Where the first kernel places its points

Run the construction of [Proposition 36.3.3(iii)](#part-one-physical-disk-point-before-all-a-single-grid-of-increasing-heights)–[Proposition 36.3.3(vii)](#part-one-physical-disk-point-before-all-a-finite-list-and-polynomial-coefficients) with relative step $\eta=1/k$ on both axes. In the first direction take $r_0$ in that construction of the form $(1+\eta)^{-j_0}$, $j_0>N$, with $r_0>\|X(0)\|$ and $r_0\to0$ in the fixed $k$ limits. This is possible by [(36.3.80)](#equation-an-obstruction-for-observations-chosen-at-the-gaps-powers-and-radial-profiles)–[(36.3.81)](#equation-an-obstruction-for-observations-chosen-at-the-gaps-powers-and-radial-profiles-2). The positive kernel before finite reduction selects zero or a hit of one of these heights. Each level $t_j,\ 1\le j\le N$, is a squared height. The terminal squared height is one and there is no interior hit with squared height one. A key fact of [Proposition 36.3.3(v)](#part-one-physical-disk-point-before-all-an-analytic-kernel-on-a-fixed-window) survives window averaging. The pathwise mass on a given hit $b$ is bounded by $1-s_b$, where $s_b$ is the clipped filter there. In each window a mass at that hit contains this factor and the positive window weights sum to one.

Fix such a level $t_j=q_i$ at the end of a cell $i<h$. Write $R_*$ for the unique radius in [(36.3.83)](#equation-an-obstruction-for-observations-chosen-at-the-gaps-powers-and-radial-profiles-4). The Brownian hit $b$ is the first hit of radius $R_*$, hence uniform on that circle, with conditional exit law $P_b dm$. Use the wandering realization $V_b$ of $X(b)$ as in [Proposition 36.3.3](#proposition-one-physical-disk-point-before-all-the-disk-tests). Under physical path averaging, including the index,

<a id="equation-an-obstruction-for-observations-chosen-at-the-where-the-first-kernel-places-its"></a>

$$
\|V_b-\mathbf1_{\{I\le i\}}\|_2=o_k(1).
\tag{36.3.84}
$$

 Indeed the squared norm of $V_b$ is $q_i$ in this average by the fiber isometry. Conditional averaging given the physical pair gives $\sum_\ell R_*^{2\ell}\zeta^\ell X_\ell$ with the physical wandering functions understood, by the Poisson formula. Its pairing with $P_{n_i}1$ is the left side of [(36.3.83)](#equation-an-obstruction-for-observations-chosen-at-the-gaps-powers-and-radial-profiles-4), and $\|P_{n_i}1\|^2=q_i+o_k(1)$. Now use [(36.3.80)](#equation-an-obstruction-for-observations-chosen-at-the-gaps-powers-and-radial-profiles). No label selection has yet been made in this calculation.

By [(36.3.47)](#equation-one-physical-disk-point-before-all-the-summed-filter-errors-on-comparable-heights) and the strong Markov property,

$$
\mathbb E_{\rm ph}\big[(1-s_b)|V_b|^2\big]\le C e q_i ,
$$

 where $e\to0$ is the filter tolerance in [Proposition 36.3.3](#proposition-one-physical-disk-point-before-all-the-disk-tests). Thus by [(36.3.84)](#equation-an-obstruction-for-observations-chosen-at-the-where-the-first-kernel-places-its) the selected mass at this height and on $\{I\le i\}$ tends to zero. This holds in sum over the fixed $N$ levels. In particular, apart from probability $o_k(1)$, a cell in a band above the bottom band receives only centers whose squared heights are at most the **lower** endpoint of that band. Indeed any grid height at or above the upper endpoint would be covered by the preceding bound, and the only possible upper endpoint outside this list is one, which is missing. The zero center has squared height $x_z(0)<t_N$ eventually.

Discard the bottom band of mass $t_N$, and the first cell of every band, of total mass $1/k$. On each remaining cell $i$ the lower endpoint of its band is strictly below $q_{i-1}$ by a gap fixed at this $k$. Thus by [(36.3.82)](#equation-an-obstruction-for-observations-chosen-at-the-gaps-powers-and-radial-profiles-3)

<a id="equation-an-obstruction-for-observations-chosen-at-the-where-the-first-kernel-places-its-2"></a>

$$
\int |b|^{2m_I}\,d\mathbb P
                       \le t_N+1/k+o_k(1).
\tag{36.3.85}
$$

 The law in this formula uses the enlarged physical sample and the first kernel at that physical pair. For $m_I=0$ the integrand is one.

This estimate can be retained through the fixed-test reductions of [Proposition 36.3.3](#proposition-one-physical-disk-point-before-all-the-disk-tests). For moving the centers outside the compactum to zero the integrand cannot increase. For rounding the remaining centers use uniform continuity of the finite list of powers at each test. For smoothing the coefficients by Fejér means use first-norm convergence of the probabilities against $\mu$, since all these costs are bounded by one. For purification use [(36.3.57)](#equation-one-physical-disk-point-before-all-the-one-physical-selection) itself, allowing a factor two in [(36.3.85)](#equation-an-obstruction-for-observations-chosen-at-the-where-the-first-kernel-places-its-2). Here are the details. For each $i$ put $s_i=\sigma_i((zw)^J)$ and $E_i=\mathbf1_{\{I=i\}}$. By [(36.3.79)](#equation-an-obstruction-for-observations-chosen-at-the-the-scales-and-the-test-laws), $s_i,\overline{s_i}$ both tend to $E_i$ in enlarged second norm at fixed $k$. Thus $T_{s_i}1$ does too, by comparison with the analytic $s_i$, and $|T_{s_i}1|^2=E_i+o_{L^1}(1)$. In [(36.3.57)](#equation-one-physical-disk-point-before-all-the-one-physical-selection) take $h=s_i$ and center data $f_j=|b_j|^{m_i}$, writing $\lambda^z f=\sum_j \lambda_j^z f_j$. By uniform boundedness of the squared differences we can use $E_i$ in place of $|T_{s_i}1|^2$ there at cost $o_k(1)$. Hence with $b_*$ the physical selection,

$$
\begin{aligned}
 \mathbb E E_i |b_*|^{2m_i}
    &\le2\mathbb E E_i
        \big((|b_*|^{m_i}-\lambda^z f)^2+(\lambda^z f)^2\big)\\
    &\le 2\mathbb E E_i \sum_j\lambda_j^z f_j^2+o_k(1)
 \end{aligned}
$$

 by the variance identity. Take the arbitrary individual-test accuracy in [(36.3.57)](#equation-one-physical-disk-point-before-all-the-one-physical-selection) tending to zero at fixed $k$. This uses no added costs in the selection prior to specifying the observation. Summing over the fixed cells proves the asserted version of [(36.3.85)](#equation-an-obstruction-for-observations-chosen-at-the-where-the-first-kernel-places-its-2).

Use a slow diagonal, with $k$ tending to infinity through even integers. For fixed partition bounds the errors of [(36.3.51)](#equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a-2)–[(36.3.53)](#equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a-4) have limiting upper bounds $O(\eta)$ in total variation or squared mean as stated there. In making the diagonal use integer bounds on the partition hypotheses increasing sufficiently slowly, so their constants times $\eta$ tend to zero. Choose the filter tolerances along the individual tests after fixing $k$, so the $o_k(1)$'s, including all the finite sums below, go to zero on the diagonal. Finite reductions and purification may have any prescribed vanishing additional errors. Then [(36.3.37)](#equation-one-physical-disk-point-before-all-the-statement-2)–[(36.3.40)](#equation-one-physical-disk-point-before-all-the-statement-5) hold on both axes, and [(36.3.85)](#equation-an-obstruction-for-observations-chosen-at-the-where-the-first-kernel-places-its-2) gives

<a id="equation-an-obstruction-for-observations-chosen-at-the-where-the-first-kernel-places-its-3"></a>

$$
|b|^{m_I}\longrightarrow0
                                 \quad\text{in second mean}.
\tag{36.3.86}
$$

 The second kernel or second map need only satisfy its disk row estimates in [(36.3.39)](#equation-one-physical-disk-point-before-all-the-statement-4) or [(36.3.37)](#equation-one-physical-disk-point-before-all-the-statement-2) at $x=1$. The error in [(36.3.86)](#equation-an-obstruction-for-observations-chosen-at-the-where-the-first-kernel-places-its-3) is marginal in the first center.

<a id="part-an-obstruction-for-observations-chosen-at-a-holomorphic-choice-of-the-observation"></a>

#### (v) A holomorphic choice of the observation

For a disk coordinate $v$ equal to $z$ or $w$, write $\xi$ for its physical exit and $a$ for its chosen center. Consider the row $u_D(v)=(v^j)_{0\le j\le D}/\sqrt{D+1}$. If $D$ is at most the corresponding first lower degree $L_1$ or $L'_1$, [(36.3.80)](#equation-an-obstruction-for-observations-chosen-at-the-gaps-powers-and-radial-profiles) and the uniform disk row conclusion of [Proposition 36.3.3](#proposition-one-physical-disk-point-before-all-the-disk-tests) imply

<a id="equation-an-obstruction-for-observations-chosen-at-the-a-holomorphic-choice-of-the-observation"></a>

$$
\mathbb E\max_{0\le j\le D}|\xi^j-a^j|^2=o(1).
\tag{36.3.87}
$$

 Indeed the expectation of the **average** squared discrepancy tends to zero by applying [(36.3.37)](#equation-one-physical-disk-point-before-all-the-statement-2) or [(36.3.39)](#equation-one-physical-disk-point-before-all-the-statement-4) to $u_D$, with the uniform error of [(36.3.80)](#equation-an-obstruction-for-observations-chosen-at-the-gaps-powers-and-radial-profiles) on the range. The maximum is bounded pointwise by an absolute constant times the average. For $j\ge D/2$ write $j=l+(j-l)$, bound the discrepancy by the sum of the two discrepancies and average the square over $0\le l\le j$. For $j<D/2$, use

$$
|\xi^j-a^j|\le |\xi^{l+j}-a^{l+j}|+|\xi^l-a^l|,
                    \qquad 0\le l\le D-j ,
$$

 using $|\xi|=1$. This proves the bound even for rapidly increasing $D$.

Write

<a id="equation-an-obstruction-for-observations-chosen-at-the-a-holomorphic-choice-of-the-observation-2"></a>

$$
s_i(z,w)=\sigma_i((zw)^J),\qquad
 \psi_i(z,w)=\Phi_k\big(\bar\gamma_i^{a_i}(zw)^{m_i}\big),\qquad
 G(z,w)=\sum_i s_i(z,w)^2\psi_i(z,w).
\tag{36.3.88}
$$

 The constant $\psi_1$ is zero. We have

<a id="equation-an-obstruction-for-observations-chosen-at-the-a-holomorphic-choice-of-the-observation-3"></a>

$$
s(\zeta,\omega),\quad s(\zeta,c),\quad s(b,c)
                       \quad=\quad e_I+o_{L^2}(1)
\tag{36.3.89}
$$

 where $e_I$ is the $I$-th coordinate vector. The first claim follows from [(36.3.79)](#equation-an-obstruction-for-observations-chosen-at-the-the-scales-and-the-test-laws) at fixed $k$, then the diagonal. For the other two use [(36.3.87)](#equation-an-obstruction-for-observations-chosen-at-the-a-holomorphic-choice-of-the-observation) through $(h-1)J$ in both directions and apply Fourier isometry to the vector of powers of the product. The required inequalities of degrees hold by $l_1\to\infty$ at fixed $k$.

For each of the three inputs, replacing the squared selector by $e_I$ costs $o(1)$ in second norm in [(36.3.88)](#equation-an-obstruction-for-observations-chosen-at-the-a-holomorphic-choice-of-the-observation-2), by $\sum_i|s_i^2-(e_I)_i^2|\le 2\|s-e_I\|$. By [Lemma 36.3.6(ii)](#part-an-obstruction-for-observations-chosen-at-the-scales-and-the-test-laws) the first input gives $G(\zeta,\omega)=o_{L^2}(1)$. The sum of the absolute coefficients of $\Phi_k$ is at most two. Indeed before multiplying by the positive prefactor at most one, the constant is one and all higher coefficients are nonpositive with sum minus one. Thus

$$
\begin{aligned}
   \max_i|\psi_i(\zeta,c)-\psi_i(\zeta,\omega)|
      &\le 2\max_{0\le n\le R m_h}|c^n-\omega^n|,\\
   |\psi_I(b,c)-\Phi_k(0)| &\le2 |b|^{m_I}.
 \end{aligned}
$$

 The first bound tends to zero in second norm by [(36.3.87)](#equation-an-obstruction-for-observations-chosen-at-the-a-holomorphic-choice-of-the-observation), since $R m_h\le L'_1$ eventually at fixed $k$. This is the use of the very large second-coordinate lower degrees. The coefficient estimate avoids a factor from the derivative of $\Phi_k$ near one. The second bound tends to zero in second norm by [(36.3.86)](#equation-an-obstruction-for-observations-chosen-at-the-where-the-first-kernel-places-its-3). Thus $G(\zeta,c)=o_{L^2}(1)$ and $G(b,c)=1+o_{L^2}(1)$.

For the separately computed adjoints, write

$$
G(z,v)=\sum_{i=1}^h\sum_{\ell=0}^{2h-2}
                    \sum_{r=0}^{R}
                 A_{i\ell r}(zv)^{r m_i+J\ell},
       \qquad \sum_{\ell,r}|A_{i\ell r}|\le2 .
$$

 Here the first index groups the summands $s_i^2\psi_i$ as written, with the entire $i=1$ summand taken to be zero. For $i>1$ and $r>0$, all the indicated exponents lie in $(D_{i-1},L_i]$ eventually at fixed $k$, by the gap ratios. Those with $r=0$ lie in $[0,L_1]$. The adjoint $T_{G(\cdot,v)}1$ has a version polynomial in $\bar v$ with measurable coefficients. Define

$$
B_i(\zeta,v,I)=
 \begin{cases}
       \psi_i(\zeta,v),&i\le I,\\
       \Phi_k(0),&i>I .
 \end{cases}
$$

 By [(36.3.80)](#equation-an-obstruction-for-observations-chosen-at-the-gaps-powers-and-radial-profiles),

<a id="equation-an-obstruction-for-observations-chosen-at-the-a-holomorphic-choice-of-the-observation-4"></a>

$$
\left\|\sup_{|v|\le1}
     \left|T_{G(\cdot,v)}1-
       \sum_{i=1}^h\overline{s_i(\zeta,v)^2 B_i(\zeta,v,I)}\right|
                                    \right\|_2=o(1).
\tag{36.3.90}
$$

 Indeed all constant-in-$\Phi_k$ contributions survive, while each positive power from $i>1$ carries the indicator $I\ge i$. Each power error is multiplied by a coefficient of absolute value at most $|A_{i\ell r}|$. The sum of the second norms is $o_k(1)$ at fixed $k$ and was included in the diagonal. This is a finite expansion estimate for this particular symbol. The main term has modulus at most one everywhere. Substituting $v=c$, [(36.3.89)](#equation-an-obstruction-for-observations-chosen-at-the-a-holomorphic-choice-of-the-observation-3) reduces the main term to $\overline{\psi_I(\zeta,c)}+o_{L^2}(1)$, which tends to zero. This proves [(36.3.78)](#equation-an-obstruction-for-observations-chosen-at-the-result).

All estimates used only the relevant marginal kernels. In applying them to a coupling at the physical pair, one can attach $I$ by its conditional probabilities independently of the coupling. The final quantities in [(36.3.78)](#equation-an-obstruction-for-observations-chosen-at-the-result) do not involve $I$.

<a id="part-an-obstruction-for-observations-chosen-at-analytic-averages-and-a-singular-row"></a>

#### (vi) Analytic averages and a singular row

For the finite analytic coefficients of [(36.3.39)](#equation-one-physical-disk-point-before-all-the-statement-4) define

$$
H(z,w)=\sum_l L_l^w(z,w)G(z,c_l),\qquad
       J_0(z,w)=\sum_{j,l}L_j^z(z,w)L_l^w(z,w)G(b_j,c_l).
$$

 Both functions are in $A$, of norm at most $1+o(1)$ by [(36.3.39)](#equation-one-physical-disk-point-before-all-the-statement-4) on the boundary and maximum modulus. Then

<a id="equation-an-obstruction-for-observations-chosen-at-the-analytic-averages-and-a-singular-row"></a>

$$
\begin{aligned}
    &\|H\|_2+\|J_0-1\|_2=o(1),\quad
                  \|T_H1\|_2+\|T_{J_0}1-1\|_2=o(1),\\
    &\left\|\sum_l\overline{L_l^w}\ T_{G(\cdot,c_l)}1\right\|_2=o(1).
 \end{aligned}
\tag{36.3.91}
$$

 In the first line replace the complex lists by the probabilities at uniform cost $o(1)$ and use Jensen and [(36.3.78)](#equation-an-obstruction-for-observations-chosen-at-the-result) with the product coupling, then contraction of projection. In the second line the replacement cost is bounded in second norm by $o(1)\|\sup_{|v|\le1}|T_{G(\cdot,v)}1|\|_2=o(1)$ by [(36.3.90)](#equation-an-obstruction-for-observations-chosen-at-the-a-holomorphic-choice-of-the-observation-4). Use Jensen again. This argument does not commute a physical choice of center through the adjoint.

Fix $0<\alpha<1$ and put $\beta=\sqrt{1-\alpha^2}$. The augmented row

$$
\widetilde F=(\alpha F,\beta G)\in A^{1\times (m+1)}
$$

 has $\alpha\delta\le|\widetilde F|\le1$ throughout the closed bidisk. It satisfies

<a id="equation-an-obstruction-for-observations-chosen-at-the-analytic-averages-and-a-singular-row-2"></a>

$$
\|T_{\widetilde F}1\|_2\to0,\quad
  \liminf\|T_{\widetilde F}1-\overline{\widetilde F(b,c)}\|_2\ge\beta,
  \quad
  \liminf\|T_{\widetilde F(\cdot,c)}1
                     -\overline{\widetilde F(b,c)}\|_2\ge\beta .
\tag{36.3.92}
$$

 Use the last component in [(36.3.78)](#equation-an-obstruction-for-observations-chosen-at-the-result) for both lower bounds. In fact the annihilating row density $(\alpha\sum\pi_i V_i,0)$ gives simultaneous regular tests of conditional cost at most

$$
\big(\alpha^2(\lambda+\gamma)^2+
                     \beta^2\lambda^4\big)^{1/2}
                          =\alpha\lambda+o(\lambda)
$$

 by [Lemma 36.3.6(ii)](#part-an-obstruction-for-observations-chosen-at-the-scales-and-the-test-laws). Thus even the infimum inverse cost of this row is asymptotic to $1/(\alpha\lambda)$. The lower bound follows by integration against any inverse, the upper by composing inverses of the original $F_*$, dividing by $\alpha$ and adjoining zero.

This enlargement is a statement about the **same maps and kernels**. Their one-coordinate conclusions in [(36.3.37)](#equation-one-physical-disk-point-before-all-the-statement-2)–[(36.3.40)](#equation-one-physical-disk-point-before-all-the-statement-5) concern the physical space, singular vector and observations. We obtained them using $F$ at the original length and gap. The filters and partition columns, if viewed as products with $\widetilde F$, can still use the first $m$ entries with costs multiplied by $1/\alpha$. We do not infer a non-strict slice bound for the entire enlarged class, and do not produce a discrepancy in a component of the original $F$ itself.

<a id="part-an-obstruction-for-observations-chosen-at-a-third-center"></a>

#### (vii) A third center

Let $a$ be **any** physical point or kernel for $p=zw$ satisfying the disk assertion of [(36.3.37)](#equation-one-physical-disk-point-before-all-the-statement-2) or [(36.3.39)](#equation-one-physical-disk-point-before-all-the-statement-4) here at $x=1$. Couple it in any way with the two choices above, preserving the stated conditional marginals. Then in joint second norm

<a id="equation-an-obstruction-for-observations-chosen-at-the-a-third-center"></a>

$$
f(a)\longrightarrow0,\qquad f(bc)\longrightarrow1,
       \qquad
     \left|\frac{a-bc}{1-\overline{bc}\,a}\right|\longrightarrow1 .
\tag{36.3.93}
$$

 Indeed $T_G1\to0$ gives the first assertion by testing the mixed center with $f$, and [(36.3.78)](#equation-an-obstruction-for-observations-chosen-at-the-result) gives the second. By Schwarz–Pick the last quantity is at least the pseudohyperbolic distance of $f(a)$ from $f(bc)$, which tends to one in probability. Boundedness gives second-norm convergence. Thus coupling with even a carefully chosen third kernel cannot put the product of these two centers near a valid mixed center in that metric.

<a id="part-an-obstruction-for-observations-chosen-at-a-parent-at-the-original-parameters"></a>

#### (viii) A parent at the original parameters

We now make a further choice of the examples in [Lemma 36.3.6(ii)](#part-an-obstruction-for-observations-chosen-at-the-scales-and-the-test-laws)–[Lemma 36.3.6(iv)](#part-an-obstruction-for-observations-chosen-at-where-the-first-kernel-places-its-points). We prove an obstruction with the observation $F_{\rm new}(\cdot,c)$ given by the **actual singular parent** of length $m$ and gap $\delta$. We will use one specific variant of the second kernel, replacing its probabilities by the normalized absolute values of its analytic coefficients. This preserves all of [(36.3.37)](#equation-one-physical-disk-point-before-all-the-statement-2)–[(36.3.40)](#equation-one-physical-disk-point-before-all-the-statement-5) here. For these kernels with any coupling at the physical pair, and also for a joint physical selection satisfying [(36.3.37)](#equation-one-physical-disk-point-before-all-the-statement-2)–[(36.3.40)](#equation-one-physical-disk-point-before-all-the-statement-5) in both axes, we will obtain

<a id="equation-an-obstruction-for-observations-chosen-at-the-a-parent-at-the-original-parameters"></a>

$$
\liminf\left\|T_{F_{\rm new}(\cdot,c)}1
                -\overline{F_{\rm new}(b,c)}\right\|_2
                                  \ \ge\ \delta .
\tag{36.3.94}
$$

 The formula does not require any bound on the adaptive output before comparison.

<a id="part-an-obstruction-for-observations-chosen-at-a-finite-choice-of-parents"></a>

#### (ix) A finite choice of parents

For each original $F_*$ choose points $A_d\in\mathbb D^2$, $1\le d\le 2m+1$, and nonnegative weights $\theta_d$ summing to one with

$$
\left|\sum_d\theta_d F_*(A_d)\right|\le2\lambda .
$$

 Indeed the nearest point to zero of the real convex hull of the compact image of the closed bidisk has norm at most $\lambda$. If its norm were $a>\lambda$, the unit column in its adjoint direction would pair with $F_*$ to give a scalar with real part at least $a$, by the minimizing property along line segments. Division by this scalar gives inverse cost at most $1/a<1/\lambda$, a contradiction. A convex combination in real dimension $2m$ needs at most $2m+1$ points, by eliminating affine dependencies, and the points can be moved into the open bidisk by continuity. Allow repetitions or zero weights.

For each $d$, let $\kappa_d$ be the product of disk automorphisms taking $A_d$ to zero. Define

$$
p(u)=\sum_i \sigma_i(u)^2(\bar\gamma_i u)^{a_i},\qquad
   P(z,w)=p((zw)^J),\qquad
   Y(z,w)=(\phi(\Pi_1(z,w)),\psi(\Pi_2(z,w)))
$$

 where $\phi,\psi$ are the maps of [(24.4.47)](ordered-paths-and-singular-tests.md#equation-prescribing-the-joint-law-of-the-two-localizing-copies-and-shifting-the-annihilators-2), so that the earlier $F$ is $F_*(Y)$. We use $p$ only for this polynomial here. By the selector estimate $\|p\|_\infty\le1$. Take

<a id="equation-an-obstruction-for-observations-chosen-at-the-a-finite-choice-of-parents"></a>

$$
F_d^{\rm new}(z,w)=F_*\!\left(
      \kappa_d^{-1}\big(P(z,w)\,\kappa_d(Y(z,w))\big)\right).
\tag{36.3.95}
$$

 These are algebra rows of the same length with unchanged closed-bidisk bounds. Fix a tolerance $0<\tau<1$, before the lists of degrees in [Lemma 36.3.6(ii)](#part-an-obstruction-for-observations-chosen-at-the-scales-and-the-test-laws), sufficiently small that for all $d$ and every point $y$ of the closed bidisk,

$$
\left|F_*\big(\kappa_d^{-1}(v\kappa_d(y))\big)-F_*(y)\right|
            \le\lambda^2
         \qquad (|v|\le1,\ |v-1|\le\tau).
$$

 This is uniform continuity for the **individual** original parent and the fixed finite list of automorphisms. We may take $\tau$ as small as desired. Require

<a id="equation-an-obstruction-for-observations-chosen-at-the-a-finite-choice-of-parents-2"></a>

$$
\mathbb P_{\mu}\{|1-P(\zeta,\omega)|>\tau/2\}
                       \le\lambda^4,\qquad
                \frac{(d_h+1)h}{l'_1}=o_k(\tau).
\tag{36.3.96}
$$

 For the first condition impose the probability bound in every cell on the original $(u,v)$ with $p(uv)$. This works just as for $g(uv)$ in [Lemma 36.3.6(ii)](#part-an-obstruction-for-observations-chosen-at-the-scales-and-the-test-laws) since $\sigma(\gamma_i)=e_i$ and $(\bar\gamma_i\gamma_i)^{a_i}=1$. The second condition is available when starting the second list. For each $d$ the global second-norm distance to $F$ is then at most $3\lambda^2$. Include trigonometric approximations to the finitely many old squared differences weighted by $P_i$ in the definition of $d_*$, to uniform error below $\lambda^4$. The old differences are obtained from [(36.3.95)](#equation-an-obstruction-for-observations-chosen-at-the-a-finite-choice-of-parents) before applying $\Pi$, using $p(uv)$. Thus the same argument as for [(36.3.79)](#equation-an-obstruction-for-observations-chosen-at-the-the-scales-and-the-test-laws) gives conditional second-norm distances at most $4\lambda^2$. In particular the same annihilators preserve the regular tests with $\lambda+o(\lambda)$ cost, and $\|T_{F_d^{\rm new}}1\|\to0$.

For **each** parent take the kernels as above using the same grid, with that parent's own filters. For the second direction also use the modification in [Lemma 36.3.6(x)](#part-an-obstruction-for-observations-chosen-at-comparing-the-kernels-and-changing-the-probabilities) below. We claim, for the resulting choices, that

<a id="equation-an-obstruction-for-observations-chosen-at-the-a-finite-choice-of-parents-3"></a>

$$
\|F_d^{\rm new}(\zeta,c)-F(\zeta,c)\|_2=o(1),
     \qquad
     \|F_d^{\rm new}(b,c)-F_*(A_d)\|_2=o(1).
\tag{36.3.97}
$$

 Here the estimates [(36.3.80)](#equation-an-obstruction-for-observations-chosen-at-the-gaps-powers-and-radial-profiles)–[(36.3.87)](#equation-an-obstruction-for-observations-chosen-at-the-a-holomorphic-choice-of-the-observation) are unchanged. The gaps and the heights concern only the physical law, the monomial adjoints and the Wold model for 1. Estimate [(36.3.47)](#equation-one-physical-disk-point-before-all-the-summed-filter-errors-on-comparable-heights) works for each parent and [(36.3.39)](#equation-one-physical-disk-point-before-all-the-statement-4) is preserved by the modification.

For the first claim note a pointwise consequence of [(36.3.87)](#equation-an-obstruction-for-observations-chosen-at-the-a-holomorphic-choice-of-the-observation). If $\max_{n\le D}|c^n-\omega^n|\le1/2$ and $D\ge1$, then $|c-\omega|\le1/D$. Indeed for $u=c/\omega$ we have

$$
|1-u|\left|\sum_{l=0}^{D-1}u^l\right|
              =|1-u^D|\le1/2,\qquad
       \Re\sum_{l=0}^{D-1}u^l\ge D/2.
$$

 Use $D=L'_1$. The exceptional probability tends to zero. The sum of absolute coefficients of $p$ is at most $h$ and its degree at most $2h+d_h$. Thus outside that exception

$$
|P(\zeta,c)-P(\zeta,\omega)|
                \le h(2h+d_h)J/L'_1=o_k(\tau).
$$

 Take this less than $\tau/2$ on the diagonal. Now [(36.3.96)](#equation-an-obstruction-for-observations-chosen-at-the-a-finite-choice-of-parents-2) and the choice of $\tau$ give the first estimate. In particular the precision needed to evaluate a moving $F_*$ is obtained by degree separation, without using any rate in [(36.3.39)](#equation-one-physical-disk-point-before-all-the-statement-4).

For the second estimate, [(36.3.86)](#equation-an-obstruction-for-observations-chosen-at-the-where-the-first-kernel-places-its-3) and [(36.3.89)](#equation-an-obstruction-for-observations-chosen-at-the-a-holomorphic-choice-of-the-observation-3) give $\|P(b,c)\|_2=o(1)$. For any $\|y\|_{\ell^\infty}\le1$ the disk row $v\mapsto F_*(\kappa_d^{-1}(vy))$ is a contraction. Its change from the value at zero has norm at most $2|v|$, by applying the Schwarz lemma to half this difference. This proves the desired estimate uniformly even if $A_d$ approaches the boundary.

<a id="part-an-obstruction-for-observations-chosen-at-comparing-the-kernels-and-changing-the-probabilities"></a>

#### (x) Comparing the kernels and changing the probabilities

We give the details for the $w$ direction. For all $d$ construct the second kernels of [Proposition 36.3.3](#proposition-one-physical-disk-point-before-all-the-disk-tests) on the same path space, with the same heights, cutoffs, rounding net and Fejér order for all these tests. All this is possible since the physical law and $x=1$ are the same. All fixed-$k$ estimates through this section can be included in the slow diagonal since the number of parents is bounded by $2m+1$. Before rounding, the Brownian hit locations coincide, as the Wold function does not depend on the parent. For either direction the Wold profile is radial by [(36.3.81)](#equation-an-obstruction-for-observations-chosen-at-the-gaps-powers-and-radial-profiles-2) with the corresponding degrees. In particular $H_T=1$ and $H_T^*=1$. In [(36.3.50)](#equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a) the Herglotz function is the constant $1+r_0$, so the sets of window weights are identical and deterministic.

Let $(\lambda_{d,l},L_{d,l})$ be the original second probability and analytic coefficients after rounding and smoothing. We have

<a id="equation-an-obstruction-for-observations-chosen-at-the-comparing-the-kernels-and-changing-the"></a>

$$
\int\sum_l|\lambda_{d,l}-\lambda_{1,l}|\,d\mu=o(1),
      \qquad \sup_{d,t}\sum_l |L_{d,l}(t)-\lambda_{d,l}(t)|=o(1).
\tag{36.3.98}
$$

 For the first bound fix $k$ and use finitely many of the windows indexed by the integers in [Proposition 36.3.3(vi)](#part-one-physical-disk-point-before-all-gluing-the-windows-without-selecting-a-terminal-scale-inside-the). The discarded total weight can be made arbitrarily small at this $k$, uniformly in the tests by [(36.3.50)](#equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a) since $1\le1+r_0\le2$. The selected windows have bounded length and their grid heights have a fixed positive lower bound at fixed window list and $k$. Hence [(36.3.48)](#equation-one-physical-disk-point-before-all-the-summed-filter-errors-on-comparable-heights-2) applies to every hit in these windows, taking its parameter $R$ larger than the reciprocal of this lower bound. On the common space each clipped filter $s_i$ differs from the **same** physical wandering realization $V_i$ by $o_k(1)$ in second mean since $x=1$. Missing hits use one for all parents. Telescope the products of bounded factors in [Proposition 36.3.3(v)](#part-one-physical-disk-point-before-all-an-analytic-kernel-on-a-fixed-window) and take conditional expectations to conclude convergence of the pairwise differences of the probability kernels to zero in integrated total variation. Remove the window truncation. A common rounding map preserves the bound, and we can use a common smoothing order so the change is arbitrarily small in integrated total variation at the individual test. Include this fixed-$k$ convergence in the diagonal. The second bound is [(36.3.39)](#equation-one-physical-disk-point-before-all-the-statement-4).

Suppress $d$ temporarily, and put

$$
Z=\sum_l |L_l|,\qquad \lambda'_l=|L_l|/Z.
$$

 Then $1\le Z\le1+o(1)$ uniformly, since $\sum L_l=1$. Both [(36.3.98)](#equation-an-obstruction-for-observations-chosen-at-the-comparing-the-kernels-and-changing-the) and [(36.3.39)](#equation-one-physical-disk-point-before-all-the-statement-4) persist with these probabilities. For [(36.3.39)](#equation-one-physical-disk-point-before-all-the-statement-4) expand the weighted square about the analytic mean in [(36.3.56)](#equation-one-physical-disk-point-before-all-the-transfer-to-all-adjoint-translates-2), bounding the changes of the bounded evaluation functions by total variation against $|y_h|^2$. Equivalently the cost of comparison of the old and new evaluations in a maximal coupling has squared mean at most $4\sup_t \sum_l|\lambda'_l-\lambda_l|$, since $\|y_h\|_2\le1$. No bound on an adaptive adjoint output is used here.

To see that we can also retain [(36.3.40)](#equation-one-physical-disk-point-before-all-the-statement-5), we check

<a id="equation-an-obstruction-for-observations-chosen-at-the-comparing-the-kernels-and-changing-the-2"></a>

$$
\int\sum_l |L_l|\,|\Pi_{c_l}1|^2\,d\mu=o(1)
\tag{36.3.99}
$$

 with $\Pi_c$ as in [(36.3.53)](#equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a-4) at $w$. Before finite reduction use the variation measure of the complex kernel. At a path and window of length at most $N_\eta$, replacing the clipped filters in the positive path masses by the analytic filters changes each mass by at most $C_{N_\eta}e$, by the telescoping bound of [(36.3.49)](#equation-one-physical-disk-point-before-all-the-an-analytic-kernel-on-a-fixed). The window weights are the positive $w_n$ of [(36.3.50)](#equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a), constant in this case. Thus to the original integral in [(36.3.53)](#equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a-4) it suffices to add

$$
C_{N_\eta} e
    \sum_n w_n\,\mathbb E_{\rm ph}
          \left(|\Pi_0 1|^2+
                \sum_{\substack{i\ \mathrm{hit}\\ i\ \mathrm{in\ window}\ n}}
                                  |\Pi_{c_i}1|^2\right).
$$

 This bound follows by taking absolute values before conditional averaging. For a hit of height $r_i$ the formula in [(36.3.53)](#equation-one-physical-disk-point-before-all-the-gluing-the-windows-without-selecting-a-4) and the fiber isometry bound its expected contribution by $4 r_i^2\le4$ using the conditional exit law. There are at most $N_\eta$ terms per window. The added cost tends to zero at fixed $k$. For moving the outer centers to zero, their entire contribution after the move is at most $(1+o(1))\|\Pi_0 1\|^2=o(1)$ by the uniform total variation bound. On the compact remainder use the same dominated convergence as in [Proposition 36.3.3(vii)](#part-one-physical-disk-point-before-all-a-finite-list-and-polynomial-coefficients). Finally for the finite list the Fejér approximation may be taken accurate also against the integrable $|\Pi_{c_l}1|^2$ in the absolute coefficient difference, by bounded convergence in measure. This proves [(36.3.99)](#equation-an-obstruction-for-observations-chosen-at-the-comparing-the-kernels-and-changing-the-2) and the corresponding estimate with $\lambda'_l$. Use [(36.3.57)](#equation-one-physical-disk-point-before-all-the-one-physical-selection) with the new probabilities and the same fixed-test compactness argument to obtain [(36.3.37)](#equation-one-physical-disk-point-before-all-the-statement-2)–[(36.3.40)](#equation-one-physical-disk-point-before-all-the-statement-5).

<a id="part-an-obstruction-for-observations-chosen-at-an-integral-test-for-the-observed-adjoint"></a>

#### (xi) An integral test for the observed adjoint

Use the product of the first probabilities $\lambda^z_{d,j}$ and the adjusted second probabilities $\lambda'_{d,l}$. For parent $d$ denote by $\mathcal D_d$ the joint second norm in [(36.3.94)](#equation-an-obstruction-for-observations-chosen-at-the-a-parent-at-the-original-parameters), before the lower limit. We claim

<a id="equation-an-obstruction-for-observations-chosen-at-the-an-integral-test-for-the-observed"></a>

$$
\left|\int\sum_l L_{d,l}(t)F_d^{\rm new}(\zeta,c_l)\,d\mu(t)
      -\int\sum_{j,l}\lambda^z_{d,j}(t)L_{d,l}(t)
                   F_d^{\rm new}(b_j,c_l)\,d\mu(t)\right|
                                   \le (1+o(1))\mathcal D_d .
\tag{36.3.100}
$$

 Here $t=(\zeta,\omega)$, and the first centers can depend on the parent. Pair the adjoint discrepancy with $\lambda^z_{d,j}\overline{L_{d,l}}$ in the sum and integral. Sum over $j$ in the first term. Since $L_{d,l}\in A$, orthogonal projection gives

$$
\int \overline{L_{d,l}}\,T_{F_d^{\rm new}(\cdot,c_l)}1\,d\mu
             =\int \overline{L_{d,l} F_d^{\rm new}(\zeta,c_l)}\,d\mu .
$$

 This proves the identity behind [(36.3.100)](#equation-an-obstruction-for-observations-chosen-at-the-an-integral-test-for-the-observed) after conjugation. Weighted Cauchy–Schwarz costs at most $\|Z\|_\infty$, since $\sum_l |L_{d,l}|^2/\lambda'_{d,l}=Z^2$, omitting zero terms. Using the original probabilities here on the strength of a uniform **absolute** total variation error alone would be unjustified.

Both integrands on the left of [(36.3.100)](#equation-an-obstruction-for-observations-chosen-at-the-an-integral-test-for-the-observed) now involve only bounded evaluations. Replace the analytic coefficients there by $\lambda'_{d,l}$ at cost $o(1)$. The second integral differs from $F_*(A_d)$ by $o(1)$ by [(36.3.97)](#equation-an-obstruction-for-observations-chosen-at-the-a-finite-choice-of-parents-3). The first integrals for all $d$ differ from the same row $v=\int\sum_l\lambda'_{1,l} F(\zeta,c_l)\,d\mu$ by $o(1)$, by the first part of [(36.3.97)](#equation-an-obstruction-for-observations-chosen-at-the-a-finite-choice-of-parents-3) and [(36.3.98)](#equation-an-obstruction-for-observations-chosen-at-the-comparing-the-kernels-and-changing-the) applied to the common bounded $F(\zeta,c_l)$. Since $|v|\le1$,

$$
\sum_d \theta_d |v-F_*(A_d)|^2
                        \ \ge\ \delta^2-4\lambda .
$$

 Take $d$ maximizing the distance on the left. Then [(36.3.100)](#equation-an-obstruction-for-observations-chosen-at-the-an-integral-test-for-the-observed) proves [(36.3.94)](#equation-an-obstruction-for-observations-chosen-at-the-a-parent-at-the-original-parameters) with the product measure. For any coupling the second-norm distance from $T_{F_d^{\rm new}(\cdot,c)}1$ to $\overline{F_*(A_d)}$ depends only on the second marginal. By [(36.3.97)](#equation-an-obstruction-for-observations-chosen-at-the-a-finite-choice-of-parents-3) it differs from the norm in [(36.3.94)](#equation-an-obstruction-for-observations-chosen-at-the-a-parent-at-the-original-parameters) by $o(1)$ uniformly in that coupling, so the same conclusion follows.

For a deterministic selection use [(36.3.57)](#equation-one-physical-disk-point-before-all-the-one-physical-selection) simultaneously for both marginals, splitting the atoms using the probabilities of the pairs $(j,l)$. Include also the finitely many integrable functions

$$
\left|T_{F_{\rm new}(\cdot,c_l)}1(t)
                   -\overline{F_{\rm new}(b_j,c_l)}\right|^2
$$

 among the costs in this individual-test splitting. The new squared discrepancy differs by $o(1)$ from the product-kernel discrepancy. These additional costs depend on the input parent. Both uniform one-coordinate conclusions still hold for the selected maps. The power estimate for the first selection in [Lemma 36.3.6(iv)](#part-an-obstruction-for-observations-chosen-at-where-the-first-kernel-places-its-points) also holds by the same argument there.

<a id="part-an-obstruction-for-observations-chosen-at-scope"></a>

#### (xii) Scope

The construction uses a common geometric step for the two directions. The first grid is coarse relative to finer cells prescribed in the singular test laws. The other-coordinate observation selects its power using the joint monomial $(zw)^J$. The first grid places too little mass at radii reaching that power on its selected cell. The exponent in the second coordinate lies below the earliest second-coordinate cutoff, so the second map still represents all these powers. Bounding the observations by one, allowing analytic dependence on the other center and requiring the corresponding adjoint to be small do not rectify the discrepancy for these kernels. The extra argument in [Lemma 36.3.6(viii)](#part-an-obstruction-for-observations-chosen-at-a-parent-at-the-original-parameters) uses a specified reweighting for the test with a gapped parent. The polynomial example in [(36.3.78)](#equation-an-obstruction-for-observations-chosen-at-the-result) needs no such change.

In [(36.3.15)](#equation-one-physical-pair-for-all-bounded-length-assertion-2) the two radii can be chosen freely to give simultaneous estimates including moving functions of $zw$. There is no prescribed grid or analytic approximation to the two marginal kernels in that conclusion. One possibility is to seek a joint kernel with analytic approximations in total variation as in [(36.3.39)](#equation-one-physical-disk-point-before-all-the-statement-4) and with the mixed monomial property of [Proposition 36.3.2](#proposition-one-physical-pair-for-all-bounded-length-words-in-moving). One can also ask whether the kernel choice can take the original parent into account sufficiently finely to control its own observed slices. The unrestricted quadratic approximation problem, strictness and the full theorem remain open.

<a id="proposition-product-kernels-for-bounded-words-and-all-adjoint-translates"></a>

### Proposition 36.3.7. Product kernels for bounded words and all adjoint translates (conditional)

Conditional proof combining [Proposition 36.3.2](#proposition-one-physical-pair-for-all-bounded-length-words-in-moving) with [Proposition 36.3.3](#proposition-one-physical-disk-point-before-all-the-disk-tests). The two kernels are constructed together. We do not claim that arbitrary kernels satisfying the one-variable estimates of [Proposition 36.3.3](#proposition-one-physical-disk-point-before-all-the-disk-tests) can be paired this way.

<a id="part-product-kernels-for-bounded-words-and-statement"></a>

#### (i) Statement

Assume $s=S_z(m,\delta)\le1$. Use $A=A(\mathbb D^2)$, $\delta\le|F|\le1$ on the closed bidisk for $F\in A^{1\times m}$ with fixed $m,\delta$. The probability $d\mu=\rho\,dm_2$ has $\rho,\rho^{-1}$ essentially bounded individually. In $\mathcal H=\overline A^{L^2(\mu)}$ take an array $x\in\mathcal H\otimes E$ with $\|x\|\le1$ and $\|M_F^*x\|\to0$. Write $u=(\zeta,\omega)\in\mathbb T^2$. As in [Proposition 36.3.3](#proposition-one-physical-disk-point-before-all-the-disk-tests) use $y_h=M_h^*x$ for any algebra matrix contraction $h:\mathcal D\to E$, including $h=I$. All auxiliary Hilbert dimensions are finite and may vary. For a scalar row $g$, $T_g$ denotes the column of its component adjoints.

Use the following observations $(g,\Phi)$, with $\|\Phi\|_\infty\le1$.

1. For any fixed $d$ take all words $g\in\mathcal W_d$ of [(36.3.14)](#equation-one-physical-pair-for-all-bounded-length-assertion) and $\Phi=\bar g$. Thus $g=A_l(p_l)\cdots A_1(p_1)v$ with $l\le d$, $|v|\le1$, arbitrary disk matrix contractions and arbitrary moving monomials $p_i=z^{a_i}w^{b_i}$, $a_i,b_i\ge0$ integral, $a_i+b_i>0$. First take disk algebra matrices.

2. Also allow $p=z,w,zw$, and $g=B,\ \Phi=\chi\circ p$ for the algebra row $B$ and smooth disk probability partition $\chi$ of [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3). Use fixed derivative and packing bounds, with varying collar and number of labels. In particular $\|B\|_\infty$ has a fixed bound. This inclusion gives the one-coordinate partition tests of [Proposition 36.3.3](#proposition-one-physical-disk-point-before-all-the-disk-tests) as well.

There are finite lists $c_i,d_j\in\mathbb D$ and probability weights $\lambda_i(u),\gamma_j(u)$ with algebra approximations $L_i,H_j$ satisfying

<a id="equation-product-kernels-for-bounded-words-and-all-statement"></a>

$$
\sum_i L_i=\sum_j H_j=1,\qquad
 \sup_{u\in\mathbb T^2}\left(\sum_i|\lambda_i-L_i|
                    +\sum_j|\gamma_j-H_j|\right)=o(1).
\tag{36.3.101}
$$

 They are chosen before all the observations and translates, so that for every fixed set of bounds above

<a id="equation-product-kernels-for-bounded-words-and-all-statement-2"></a>

$$
\boxed{\quad
  \sup_{h,g}\int\sum_{i,j}\lambda_i\gamma_j
     |T_g y_h-\Phi(c_i,d_j)\otimes y_h|^2d\mu=o(1).
 \quad}
\tag{36.3.102}
$$

 In particular if $(c,d),(c',d')$ are independent given $u$ from this product, then

<a id="equation-product-kernels-for-bounded-words-and-all-statement-3"></a>

$$
\sup_{h,g}\int |y_h|^2\,
    \mathbb E_u|\Phi(c,d)-\Phi(c',d')|^2\,d\mu=o(1).
\tag{36.3.103}
$$

 The estimate holds also on changing only one of the two centers.

There is a **single radial pair** $P_*(u)=(\zeta e^{-r_*},\omega e^{-t_*})$ with Borel $0<r_*,t_*\le1$, of finite range in the two depths at each test, such that

<a id="equation-product-kernels-for-bounded-words-and-all-statement-4"></a>

$$
\sup_{h,g}\|T_g y_h-\Phi(P_*)\otimes y_h\|_2=o(1).
\tag{36.3.104}
$$

 In the word case we also have, uniformly over scalar algebra rows $a$ of norm at most one and the same length as $g$,

<a id="equation-product-kernels-for-bounded-words-and-all-statement-5"></a>

$$
\left\|M_{\sum_j a_jg_j}^*x-
             \sum_j\overline{g_j(P_*)}M_{a_j}^*x\right\|_2=o(1).
\tag{36.3.105}
$$

 All the analytic contractions here can also use bounded holomorphic data with the same bounds, leaving [Proposition 36.3.1](#proposition-physical-partitions-for-arbitrary-singular-vectors) lifts as given. Supremums are outside the integral. In particular [(36.3.103)](#equation-product-kernels-for-bounded-words-and-all-statement-3) makes no pointwise supremum assertion. The labels depend on the initial $x$.

The proof first constructs the product for $x$ alone. We need both upper and lower bounds on the radial depths from [Proposition 36.3.2](#proposition-one-physical-pair-for-all-bounded-length-words-in-moving). An additional sampling argument gives the upper bounds for two **independently** chosen lists. The lower bound for their union persists at the crossed depths. Analytic realizations of the discrete choices then allow transfer to every $y_h$.

<a id="part-product-kernels-for-bounded-words-and-realizing-an-individual-node-by-probabilities"></a>

#### (ii) Realizing an individual node by probabilities

A finite probability list $m_j$ on the physical torus will be used together with $l_j\in A,\ \sum l_j=1$. Its uniform error is $\sup_u\sum|m_j-l_j|$. All the realizations in this section have vanishing uniform error. We always sum absolute values here, regardless of the number of outputs.

Take the moving monomial $p$ and the node operators $D_0=I-E_p,\ (D_j)_{j\ne0}$ of [(36.3.16)](#equation-one-physical-pair-for-all-bounded-length-physical-partition-operators-for-a-moving)–[(36.3.17)](#equation-one-physical-pair-for-all-bounded-length-physical-partition-operators-for-a-moving-2), where $U=M_p,\ T=U^*,\ E_p=UT$. Take an incoming singular array $v$ of norm at most one. Let $J(u)$ be any physical label with

$$
\|(D_jv)_j-e_J\otimes v\|_2=o(1).
$$

 We claim there is a realization as above with

<a id="equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities"></a>

$$
\int(1-m_J)|v|^2d\mu=o(1).
\tag{36.3.106}
$$

 We need a construction uniform even when the powers in $p$ vary.

First, for any such $p,v$ there is $R_p\in p A$ and $s_p=\operatorname{clip}_{[0,1]}\Re R_p$ such that

<a id="equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities-2"></a>

$$
\|R_p-s_p\|_\infty=o(1),\qquad
                       \|s_p v-E_p v\|_2=o(1).
\tag{36.3.107}
$$

 Indeed use [(36.3.18)](#equation-one-physical-pair-for-all-bounded-length-active-and-inactive-parts) at zero, $pQ=FG,\ 1-Q\in p A$, with $Q$ uniformly within $\alpha$ of $[0,1]$. That input follows from [(36.2.18)](#equation-moving-monomial-actions-and-delayed-slices-application-at-unchanged-gap-2) by polynomial compression. Put $R_p=1-Q$. By [Proposition 36.3.2(iii)](#part-one-physical-pair-for-all-bounded-active-and-inactive-parts) $w=U E_pv$ is singular, so

$$
M_Q^*E_pv=M_{pQ}^*w=M_G^*M_F^*w=o(1)
$$

 in norm, taking $\alpha\to0$ sufficiently slowly. On $(I-E_p)v$ the adjoint of $R_p$ vanishes exactly. Multiplication by $R_p$ is within $2\alpha$ of its adjoint by compression, proving [(36.3.107)](#equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities-2). This argument gives actual divisibility by the full monomial. There is no undelayed division of $Q$ by $F$.

Now write $v_+=E_pv$. For the smooth partition $\psi$ defining the node, the active operators admit probability weights $m_j^+$, $j\ne0$, with analytic approximations as above and

<a id="equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities-3"></a>

$$
\|(m_j^+v_+-D_jv)_{j\ne0}\|_2=o(1).
\tag{36.3.108}
$$

 Here are the details of applying [Proposition 36.3.3](#proposition-one-physical-disk-point-before-all-the-disk-tests) to this moving shift.

- The pure shift, fiber isometry, small fixed initial slots, maximal [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) and packing estimate on $v_+$ apply by [Proposition 36.3.2(iii)](#part-one-physical-pair-for-all-bounded-active-and-inactive-parts) and [Proposition 36.3.2(v)](#part-one-physical-pair-for-all-bounded-physical-labels). In particular $v_+=Tw$ with a singular preimage. The proof of [Proposition 24.4.3](ordered-paths-and-singular-tests.md#proposition-directional-energy-on-all-scales) uses the disk-row instance of that maximal bound, compact convergence to zero, and packed-box smallness. These also hold in this model. Hence [(24.4.22)](ordered-paths-and-singular-tests.md#equation-normalized-directions-and-the-boundary-distribution-of-a-normalization-estimate-2) and [(36.3.41)](#equation-one-physical-disk-point-before-all-the-martingales-and-hypotheses-on-the-observations) hold for the Wold function of $v_+$. Equivalently, apply [Proposition 24.4.3](ordered-paths-and-singular-tests.md#proposition-directional-energy-on-all-scales)–[Proposition 24.4.4](ordered-paths-and-singular-tests.md#proposition-normalized-directions-and-the-boundary-distribution-of-energy) to components and sum by the normalization argument of [Proposition 36.3.2(iii)](#part-one-physical-pair-for-all-bounded-active-and-inactive-parts) with the **preimage** errors. The squared norm-gradient is bounded by the sum of the component squared norm-gradients.

- The observation derivative comparison [(36.3.42)](#equation-one-physical-disk-point-before-all-the-martingales-and-hypotheses-on-the-observations-2) is exactly [(36.3.17)](#equation-one-physical-pair-for-all-bounded-length-physical-partition-operators-for-a-moving-2) with $Y$ corresponding to $(D_jv)_{j\ne0}$ and $\Phi=\psi$. [(36.3.43)](#equation-one-physical-disk-point-before-all-the-martingales-and-hypotheses-on-the-observations-3) is a disk estimate for the partition alone. For the recentered lower-moment comparison in [Proposition 36.3.3(iv)](#part-one-physical-disk-point-before-all-summed-filter-errors-on-comparable-heights), use [(36.3.18)](#equation-one-physical-pair-for-all-bounded-length-active-and-inactive-parts) at each center and the boundary identity $X^* A_Q=Z^*A_F A_G$ of [Proposition 36.3.2(v)](#part-one-physical-pair-for-all-bounded-physical-labels) for $v_+\leftrightarrow X,\ w\leftrightarrow Z$. The error is controlled with $M_F^*w$ as there. Borel choices are obtained by the local corrections of [Proposition 36.3.2(iv)](#part-one-physical-pair-for-all-bounded-a-delayed-lift).

- [Proposition 36.3.3(iii)](#part-one-physical-disk-point-before-all-a-single-grid-of-increasing-heights)–[Proposition 36.3.3(vii)](#part-one-physical-disk-point-before-all-a-finite-list-and-polynomial-coefficients) now give a finite probability kernel on disk points with analytic approximations in full variation, and first line of [(36.3.54)](#equation-one-physical-disk-point-before-all-the-a-finite-list-and-polynomial-coefficients) with output $(D_jv)_{j\ne0}$ and target $\psi\otimes v_+$. In the pole cancellation only $1-Q_q\in(p-q)A$ is needed. The estimates do not use a multiplier formula for the output beyond the derivative comparison. Average the coordinates of $\psi$ against the kernel to obtain $m^+$, and use the same averages on the analytic approximants. Positivity and unit sum of $\psi$ preserve the full variation bound. Jensen proves [(36.3.108)](#equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities-3).

Set $m_0=1-s_p,\ m_j=s_p m_j^+$ for $j\ne0$. Use the corresponding analytic expressions with $R_p$ and the analytic list for $m^+$. The sum is one and the uniform error tends to zero. By [(36.3.107)](#equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities-2)–[(36.3.108)](#equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities-3), $m\otimes v$ is within $o(1)$ of $(D_j v)_j$. Comparison to $e_J\otimes v$ and Cauchy–Schwarz give [(36.3.106)](#equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities).

The two constructions above also hold in summed weighted error for a moving finite forest at one generation, with $\sum\|v\|^2=O(1)$, $\sum\|M_F^*v\|^2=o(1)$ and, when needed, summed squared label errors $o(1)$. The **maximum** uniform error of the probability lists may be taken to be $o(1)$. Indeed discard inputs with any relative error exceeding a slowly decreasing threshold, of total squared norm $o(1)$, using exact constant probability lists there. For [(36.3.107)](#equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities-2) alone use $R_p=s_p=0$ on discarded inputs. On the remaining normalized inputs use uniform sequential convergence, since otherwise a choice of one offending input per test would contradict [(36.3.106)](#equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities) or [(36.3.107)](#equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities-2). In using [(36.3.106)](#equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities) for a prescribed $J$, its relative error is among those controlled.

For a tree of fixed depth with [(36.3.23)](#equation-one-physical-pair-for-all-bounded-length-individual-word-trees-and-their-simultaneous) take products of these probabilities down paths. At every physical point they sum to one on the leaves. Replacing them by their analytic approximants also preserves the sum. The uniform error is $o(1)$, by telescoping with a factor at most $1+o(1)$ per generation in absolute sum. Write $\Lambda_\lambda$ for the leaf probabilities and $E_\lambda$ for the original leaf events. We have

<a id="equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities-4"></a>

$$
\int\sum_\lambda|\Lambda_\lambda-\mathbf1_{E_\lambda}|
                           |x|^2d\mu=o(1).
\tag{36.3.109}
$$

 Indeed half the sum is the probability of missing the assigned path. Bound it by the sum along that path of $1-m_J$. Use [(36.3.106)](#equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities) and replace each incoming squared density by $\mathbf1_{E_\nu}|x|^2$ with vanishing summed first-norm cost by [(36.3.23)](#equation-one-physical-pair-for-all-bounded-length-individual-word-trees-and-their-simultaneous). For any fixed number of trees, multiply these lists to represent their joint intersections, with the same two bounds. This is a product of probabilities at the physical point and requires no operator commutation among the different node splittings.

<a id="part-product-kernels-for-bounded-words-and-crossed-radial-pairs"></a>

#### (iii) Crossed radial pairs

Fix the observation bounds, an accuracy $0<\eta<1/4$ and a list length $k$. For every observation make its individual tree and leaf constants as in [Proposition 36.3.2(vii)](#part-one-physical-pair-for-all-bounded-partitions-with-radial-intervals)–[Proposition 36.3.2(viii)](#part-one-physical-pair-for-all-bounded-individual-word-trees-and-their-simultaneous-refinements). Denote the physical vector target by $C_g(u)$, using the conjugate of the selected final constant for a word. The individual bounds are

<a id="equation-product-kernels-for-bounded-words-and-all-crossed-radial-pairs"></a>

$$
\|T_gx-C_g\otimes x\|_2\le d\eta+o(1),
                     \qquad |C_g|\le1 .
\tag{36.3.110}
$$

 Use its two depth requirements $R_g,S_g$ of [(36.3.29)](#equation-one-physical-pair-for-all-bounded-length-two-minima-work-for-every-fixed).

We specify the modification for a partition observation $(B,\chi\circ p)$. In the disk mark the dyadic boxes of the packed exceptional family for $\chi$, enlarging by neighbors of comparable depth if required, and mark both children of each such interval as well as the top intervals. Call the exceptional boxes bad. A label inherited from a good marked ancestor gives one constant coordinate vector for $\chi$ on all boxes retaining it. Indeed each such box is pure, and the chain to the ancestor consists of pure boxes joined along common edges, so continuity fixes the same value. The packed family may use the grid of [Proposition 36.3.2(vii)](#part-one-physical-pair-for-all-bounded-partitions-with-radial-intervals) since changes to comparable boxes have bounded multiplicity. Smooth and truncate **these new labels** as in that section, using them to form a one-step tree. This does not truncate $\chi$ in the target. Take the output $T_B x$ as the additional array in [(36.3.23)](#equation-one-physical-pair-for-all-bounded-length-individual-word-trees-and-their-simultaneous), rescaled by the fixed bound as needed.

For $p=z,w,zw$ the inactive part has vanishing squared mass by [(36.1.3)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3). Bad and dummy paths have vanishing mass as in [Proposition 36.3.2](#proposition-one-physical-pair-for-all-bounded-length-words-in-moving). At a normalized good active leaf $v$, [(36.3.26)](#equation-one-physical-pair-for-all-bounded-length-what-an-individual-assigned-label-implies) for the new label concentrates the derivative energy of $E_pv$ on the original labeled boxes up to vanishing energy by packing. Since $v-E_pv=o(1)$ on these leaves, Green gives the same concentration for $v$. Now [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3) for the requested $\chi,B$ gives $T_Bv=C\otimes v+o(1)$ with that label's pure value $C$, by Green and the small initial slot. This proves [(36.3.110)](#equation-product-kernels-for-bounded-words-and-all-crossed-radial-pairs) for these observations. The active power assertion of [(36.3.27)](#equation-one-physical-pair-for-all-bounded-length-what-an-individual-assigned-label-implies-2) uses only the geometric location of the energy and still holds. Use [(36.3.29)](#equation-one-physical-pair-for-all-bounded-length-two-minima-work-for-every-fixed) with this one monomial and the new labels. As for words, the original tree and its labels remain fixed when extra trees are considered.

For a list $A_1$ of $k$ observations write $r_{A_1}=\min_{g\in A_1}R_g$ and $t_{A_1}=\min_{g\in A_1}S_g$, functions of the physical point. Repetition is allowed. Use any two such lists $A_1,A_2$ and an extra observation $g$. Then, up to exceptional $|x|^2d\mu$-mass $o(1)$,

<a id="equation-product-kernels-for-bounded-words-and-all-crossed-radial-pairs-2"></a>

$$
r_{A_1}\le R_g,\quad t_{A_2}\le S_g
   \quad\Longrightarrow\quad
   |\Phi(\zeta e^{-r_{A_1}},\omega e^{-t_{A_2}})-C_g|
                                    \le d\eta .
\tag{36.3.111}
$$

 Errors here and below are uniform for fixed $k,\eta$ and observation bounds. To prove this, form joint leaves of both lists **and $g$** by [(36.3.24)](#equation-one-physical-pair-for-all-bounded-length-consistency-on-common-leaves)–[(36.3.25)](#equation-one-physical-pair-for-all-bounded-length-consistency-on-common-leaves-2). In brief, comparing the original input and the refined incoming arrays together in [(36.3.16)](#equation-one-physical-pair-for-all-bounded-length-physical-partition-operators-for-a-moving) forces the same outgoing label on their common physical support up to vanishing mass. Iterating gives the intersections with the original labels unchanged. At the end compare all the refined arrays below each original node with its original input once more. This gives [(36.3.25)](#equation-one-physical-pair-for-all-bounded-length-consistency-on-common-leaves-2) for every stage, including a repeated observation. Passing to normalized good leaves uses only a fixed number of relative error tests.

On such a leaf let $r_0,t_0$ be the two minima of this enlarged list. For an observation of $g$ at $p_i=z^a w^b$, set

$$
\Delta_0=a r_0+b t_0,\qquad
     \Delta=a r_{A_1}+b t_{A_2}\ge\Delta_0 .
$$

 By [(36.3.31)](#equation-one-physical-pair-for-all-bounded-length-two-minima-work-for-every-fixed-3), at an inactive label $\Delta_0\to\infty$, so the word factor on the crossed pair still gives a change at most $\eta$ from its value at zero eventually. At a good active label $I$ with dyadic length $H_I$, the two hypotheses of [(36.3.111)](#equation-product-kernels-for-bounded-words-and-all-crossed-radial-pairs-2) imply $\Delta\le H_I$, since each coordinate contributes at most $H_I/2$. The angular conclusion in [Proposition 36.3.2(xi)](#part-one-physical-pair-for-all-bounded-two-minima-work-for-every-fixed-finite-list) applied at $\Delta_0$ gives, except on vanishing leaf mass,

$$
p_i(\zeta,\omega)\in I,\qquad H'_I(p_i(\zeta,\omega))<\Delta_0/2 .
$$

 Here $H'_I$ is the largest length of a proper marked descendant on the indicated ray, or zero. Specifically [(36.3.31)](#equation-one-physical-pair-for-all-bounded-length-two-minima-work-for-every-fixed-3) implies near preservation up to power $\lfloor1/\Delta_0\rfloor$, so the derivative energy at depth $\gtrsim\Delta_0$ tends to zero by the active disk norm formula. Equations [(36.3.22)](#equation-one-physical-pair-for-all-bounded-length-partitions-with-radial-intervals-2) and [(36.3.20)](#equation-one-physical-pair-for-all-bounded-length-reading-angular-information-from-derivative-energy) then exclude the bad angular set, first at fixed aperture and then as the aperture increases. This uses the active power conclusion, valid also for the new partition trees. Consequently

$$
H'_I(p_i(\zeta,\omega))<1-e^{-\Delta}<H_I .
$$

 The whole radial interval has the original label. Use [(36.3.21)](#equation-one-physical-pair-for-all-bounded-length-partitions-with-radial-intervals) and telescope for words, or the pure value of $\chi$ there for partitions. Summing over joint leaves proves [(36.3.111)](#equation-product-kernels-for-bounded-words-and-all-crossed-radial-pairs-2). In particular simply crossing two pairs which separately satisfy a final value estimate would not be enough. The lower interval bound came from the enlarged list.

For a fixed $J\ge2$ we also need the following on each list's own joint leaves $\lambda$. With $r_\lambda,t_\lambda$ its two constant minima and $v_\lambda$ the arrays of [(36.3.24)](#equation-one-physical-pair-for-all-bounded-length-consistency-on-common-leaves), one has

<a id="equation-product-kernels-for-bounded-words-and-all-crossed-radial-pairs-3"></a>

$$
\sum_\lambda\left(
   \|(I-E_{z^{N_\lambda}})v_\lambda\|^2+
   \|(I-E_{w^{M_\lambda}})v_\lambda\|^2\right)=o(1),
 \quad N_\lambda=\lceil J/r_\lambda\rceil,\quad
       M_\lambda=\lceil J/t_\lambda\rceil .
\tag{36.3.112}
$$

 This is [(36.3.31)](#equation-one-physical-pair-for-all-bounded-length-two-minima-work-for-every-fixed-3) on normalized leaves with constant $J+1$. We recall why there is no ratio restriction. The minimum $r_\lambda<1$ gives almost preserved power $z^{a/H_I}$ from its attaining node via [(36.3.27)](#equation-one-physical-pair-for-all-bounded-length-what-an-individual-assigned-label-implies-2) and contraction, and $a/H_I=1/(2r_\lambda)$. The octave estimate [(36.1.3)](#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3) allows any fixed multiple, and fixed slots suffice at $r_\lambda=1$. The other coordinate is the same. For the joint estimate [(36.3.31)](#equation-one-physical-pair-for-all-bounded-length-two-minima-work-for-every-fixed-3) used above the two powers can be combined by [(36.1.14)](#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail-3).

<a id="part-product-kernels-for-bounded-words-and-compactness-and-the-finite-game"></a>

#### (iv) Compactness and the finite game

We first arrange a compact rectangle of depths **independent of the size of the finite game**. At each test choose $0<\tau<1/4$, tending to zero, such that

$$
\|T_{z^{\lfloor1/\tau\rfloor}}x\|
           +\|T_{w^{\lfloor1/\tau\rfloor}}x\|=o(1)
$$

 by purity of the individual shifts. Then for every fixed list size,

<a id="equation-product-kernels-for-bounded-words-and-all-compactness-and-the-finite-game"></a>

$$
\int_{\{r_{A_1}<\tau\ \text{or}\ t_{A_1}<\tau\}} |x|^2d\mu=o(1).
\tag{36.3.113}
$$

 Indeed on leaves with $r_\lambda<\tau$, preservation as in [(36.3.112)](#equation-product-kernels-for-bounded-words-and-all-crossed-radial-pairs-3) holds for $z^{\lfloor1/\tau\rfloor}$. In the sequential construction of the joint leaves by [(36.3.24)](#equation-one-physical-pair-for-all-bounded-length-consistency-on-common-leaves) the total squared norm of this adjoint applied to all $v_\lambda$ is $o(1)$. At each generation commute it through the splitting column by [(36.3.16)](#equation-one-physical-pair-for-all-bounded-length-physical-partition-operators-for-a-moving) in summed squares, and use the fixed column bound on the preceding errors. The depth is bounded and the adjoint is the same on every leaf at this step. Thus these leaves have total squared mass $o(1)$. Use [(36.3.24)](#equation-one-physical-pair-for-all-bounded-length-consistency-on-common-leaves) for their physical targets and repeat for $w$. This proves [(36.3.113)](#equation-product-kernels-for-bounded-words-and-all-compactness-and-the-finite-game). We henceforth clamp $r,t$ from below at $\tau$ when evaluating a pair or constructing a kernel. It costs $o(1)$ in the estimates for bounded observations on $x$, and only decreases the powers used in [(36.3.112)](#equation-product-kernels-for-bounded-words-and-all-crossed-radial-pairs-3).

For this individual test the scalar losses

$$
(r,t)\longmapsto
       |T_g x-\Phi(\zeta e^{-r},\omega e^{-t})\otimes x|^2
$$

 are totally bounded in $L^1(\mu;C([\tau,1]^2))$. For words this is [Proposition 36.3.2(xiv)](#part-one-physical-pair-for-all-bounded-compact-radii-and-finite-approximation-at-a-fixed-test). For both classes one can argue as follows. The function of the angles and depths given by $\Phi$ has norm at most one and a common modulus on this compact set by Cauchy or the stated derivative bound, so it is uniformly approximated by interpolation on a finite grid using scalar continuous weights and finitely many constant vectors of norm at most one. For $T_g x=P_{\mathcal H}(\bar g\otimes x)$ approximate $\rho x$ by a trigonometric polynomial as in [(36.3.34)](#equation-one-physical-pair-for-all-bounded-length-compact-radii-and-finite-approximation-at). The resulting array lies in a common finite-dimensional scalar function space tensored with its varying coefficient space, and has bounded second norm. Indeed the nonnegative frequencies after multiplication by $\bar g$ lie in a fixed finite rectangle, and one applies the fixed inverse metric operator. Squaring the approximants leaves only bounded scalar Gram entries of the coefficient vectors times fixed scalar functions. The uniform approximation in first norm of the supremum follows by Cauchy–Schwarz. This proves total boundedness.

Take a finite net of actual observations for these losses, with vanishing mesh. Build a separate tree once for every net member. Uniformity of [(36.3.109)](#equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities-4)–[(36.3.113)](#equation-product-kernels-for-bounded-words-and-all-compactness-and-the-finite-game) is for each fixed count of trees drawn from the net, independent of its cardinality. For a $k$-tuple $A_1$ of net members and a member $g$ put

$$
b(A_1,g)=\int
      (\mathbf1_{\{r_{A_1}>R_g\}}+\mathbf1_{\{t_{A_1}>S_g\}})
                                              |x|^2d\mu ,
$$

 using the original minima before clamping. There is a probability $\pi$ on the tuples with

<a id="equation-product-kernels-for-bounded-words-and-all-compactness-and-the-finite-game-2"></a>

$$
\max_g\mathbb E_\pi b(A_1,g)\le 2/(k+1).
\tag{36.3.114}
$$

 In fact given any probability on net members take $k+1$ independent draws, the last playing the role of $g$. At each physical point the last can be a strict minimum with probability at most $1/(k+1)$ in each coordinate by symmetry, since ties do not count. Thus some first tuple achieves the bound averaged against that probability. Finite minimax gives [(36.3.114)](#equation-product-kernels-for-bounded-words-and-all-compactness-and-the-finite-game-2), or separate the convex hull of the tuple loss vectors from the lower orthant with that upper corner. A separating normal would have nonnegative entries and normalize to a contradictory probability.

Draw $A_1,A_2$ **independently** from $\pi$ and use the first depth from the first, second depth from the second, clamped as above. Denote the pair by $P$. The total expected upper violation for a fixed net member is still at most $2/(k+1)$, since each depth has the same marginal as in [(36.3.114)](#equation-product-kernels-for-bounded-words-and-all-compactness-and-the-finite-game-2). The lower interval estimate is already included in [(36.3.111)](#equation-product-kernels-for-bounded-words-and-all-crossed-radial-pairs-2) for every deterministic pair of tuples. By [(36.3.110)](#equation-product-kernels-for-bounded-words-and-all-crossed-radial-pairs), [(36.3.111)](#equation-product-kernels-for-bounded-words-and-all-crossed-radial-pairs-2), [(36.3.113)](#equation-product-kernels-for-bounded-words-and-all-compactness-and-the-finite-game) and the triangle inequality,

<a id="equation-product-kernels-for-bounded-words-and-all-compactness-and-the-finite-game-3"></a>

$$
\sup_g\left(\mathbb E\int |T_gx-\Phi(P)\otimes x|^2d\mu\right)^{1/2}
        \le d\eta+\sqrt{d^2\eta^2+8/(k+1)}+o(1) .
\tag{36.3.115}
$$

 Pass from net members to every observation using the common compact depth rectangle and the net in the loss norm. The two depths therefore have product law given $u$, with a uniform estimate for the full class.

<a id="part-product-kernels-for-bounded-words-and-analytic-realizations-of-the-product"></a>

#### (v) Analytic realizations of the product

First replace the physical depth choice for each tuple by the leaf probabilities of [(36.3.109)](#equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities-4), using the clamped depths of its leaves. Keep the two tuple draws and the two leaf choices independent given $u$. The change in the squared integrated discrepancy from the old evaluated $\Phi$ to the new one, times $x$, is $o(1)$ by [(36.3.109)](#equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities-4) and boundedness of $\Phi$. Thus [(36.3.115)](#equation-product-kernels-for-bounded-words-and-all-compactness-and-the-finite-game-3) remains valid. For each tuple and leaf use [(36.3.107)](#equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities-2) and [(36.3.112)](#equation-product-kernels-for-bounded-words-and-all-crossed-radial-pairs-3) on $v_\lambda$, with $p=z^{N_\lambda}$ or $w^{M_\lambda}$ at the clamped depths. The realizations $s_\lambda,R_\lambda$ in the first direction satisfy

<a id="equation-product-kernels-for-bounded-words-and-all-analytic-realizations-of-the-product"></a>

$$
R_\lambda\in z^{N_\lambda}A,\qquad
   \max_\lambda\|R_\lambda-s_\lambda\|_\infty=o(1),\qquad
   \int\sum_\lambda\Lambda_\lambda(1-s_\lambda)|x|^2d\mu=o(1).
\tag{36.3.116}
$$

 For the last assertion, $\sum_\lambda\|(1-s_\lambda)v_\lambda\|^2=o(1)$ by the preceding estimates. Use Cauchy–Schwarz to get first powers, then [(36.3.24)](#equation-one-physical-pair-for-all-bounded-length-consistency-on-common-leaves) and [(36.3.109)](#equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities-4) to replace $|v_\lambda|^2$ by $\Lambda_\lambda|x|^2$ in summed first norm. Likewise in the second direction. The choices may differ by tuple. The maximum uniform error and the integrated error can be made small uniformly **over tuples** by the sequential argument of [Proposition 36.3.7(ii)](#part-product-kernels-for-bounded-words-and-realizing-an-individual-node-by-probabilities), using the uniform joint-leaf estimates. No sum of these errors over the size of the net is taken.

To encode the angle, let $F_N$ be the Fejér kernel of degree $N$, of Haar integral one. At a first-direction leaf with clamped depth $r$, replace $\zeta e^{-r}$ by the probability

<a id="equation-product-kernels-for-bounded-words-and-all-analytic-realizations-of-the-product-2"></a>

$$
s_\lambda(u)\int_{\mathbb T} F_{N_\lambda}(\bar\zeta\xi)
                        \,\delta_{\xi e^{-r}}\,dm(\xi)
                       +(1-s_\lambda(u))\delta_0 .
\tag{36.3.117}
$$

 In the second direction use $\omega,t,M_\lambda$. Average in the corresponding leaf probabilities and tuple probabilities to form the two marginals, still using a product. Replacing $s_\lambda$ by $R_\lambda$ and $\Lambda_\lambda$ by its analytic list gives a complex kernel of mass one within $o(1)$ of each marginal in full variation uniformly on the torus. Indeed in [(36.3.117)](#equation-product-kernels-for-bounded-words-and-all-analytic-realizations-of-the-product-2) the error is at most $2\|R_\lambda-s_\lambda\|_\infty$, and the signed leaf lists have uniformly bounded absolute sum. The Fejér factor is nonnegative of integral one. For every bounded Borel datum of the center the complex average belongs to $A$. Integration against that factor produces a trigonometric polynomial of degree at most $N_\lambda$ in $\zeta$, and $R_\lambda\in z^{N_\lambda}A$ cancels all its negative powers. The other direction is identical. This is the point of full divisibility in [(36.3.107)](#equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities-2).

The expected squared change in the evaluations at a non-dummy replacement in one coordinate, with the other coordinate arbitrary, is bounded by $C/J$, uniformly in the observations. In fact for an angular displacement $|v|\le\pi$ the change in norm is at most $C\min(1,|v|/r)$ by Cauchy for words, and by the derivative bound for partitions, using $1-e^{-r}\ge r/2$. For $p=zw$ the depth in the product is no smaller, and a coordinate rotation rotates the product by that angle. Integrating the square against $F_N\le C\min(N+1,1/((N+1)v^2))$ gives $C/((N+1)r)\le C/J$. The first-coordinate dummy contribution integrated against $|x|^2$ is $o(1)$ by [(36.3.116)](#equation-product-kernels-for-bounded-words-and-all-analytic-realizations-of-the-product), and likewise for the second.

The circles used in each test are finite in number and lie in the compact disk of radius $e^{-\tau}$. Round each marginal's centers to a common finite grid on its circles, retaining zero. Use the same rounding on the complex kernel. Since the observations have a common modulus on this compact bidisk for this test, take the rounding error uniformly negligible. This gives finite probabilities and analytic lists as in [(36.3.101)](#equation-product-kernels-for-bounded-words-and-all-statement). We have proved the estimate at $y_h=x$ in [(36.3.102)](#equation-product-kernels-for-bounded-words-and-all-statement-2), with the right side of [(36.3.115)](#equation-product-kernels-for-bounded-words-and-all-compactness-and-the-finite-game-3) plus $C/\sqrt J+o(1)$ for the second norm. All the little-oh estimates so far take the test limit at fixed observation bounds, $k,J,\eta$. Increase $k,J$ and decrease $\eta$ after this limit, taking a slow diagonal also for increasing integer bounds on the depth and partition controls. The errors in [(36.3.101)](#equation-product-kernels-for-bounded-words-and-all-statement) and in the squared integral for $x$ therefore tend to zero. The resulting kernels are chosen once.

<a id="part-product-kernels-for-bounded-words-and-transfer-and-a-physical-pair"></a>

#### (vi) Transfer and a physical pair

For completeness, put $m_{ij}=\lambda_i\gamma_j,\ l_{ij}=L_iH_j,\ f_{ij}=\Phi(c_i,d_j)$. These are a probability, a mass-one analytic list with vanishing uniform full variation error, and a list of vectors of norm at most one. Write $mf,lf$ for the corresponding averages. As in [Proposition 36.3.3(viii)](#part-one-physical-disk-point-before-all-transfer-to-all-adjoint-translates), the estimate on $x$ gives

$$
\|T_g x-(lf)\otimes x\|_2=o(1),\qquad
   \int V |x|^2d\mu=o(1),\qquad V=m(|f|^2)-|mf|^2 .
$$

 Here $0\le V\le1$ and $V$ differs uniformly by $o(1)$ from the analytic function $V^0=l(|f|^2)-(l\bar f)^{\mathsf T}(lf)$. Thus $\|V^0 x\|_2=o(1)$. The multiplier by $V^0$ is within $o(1)$ in operator norm of its adjoint by compression. Commute that adjoint past $M_h^*$ to see $\int V|y_h|^2d\mu=o(1)$ uniformly. The same argument for the column $lf$, using the row $l\bar f$, proves

<a id="equation-product-kernels-for-bounded-words-and-all-transfer-and-a-physical-pair"></a>

$$
\sup_{h,g}\|T_g y_h-(lf)\otimes y_h\|_2=o(1).
\tag{36.3.118}
$$

 Indeed $M_h^*$ commutes with the component adjoints in $T_g$, and multiplication by $lf$ differs by $o(1)$ in operator norm from the column of adjoints associated with $l\bar f$. This holds after every identity amplification. The variance identity proves [(36.3.102)](#equation-product-kernels-for-bounded-words-and-all-statement-2), and the triangle inequality with the common $T_gy_h$ proves [(36.3.103)](#equation-product-kernels-for-bounded-words-and-all-statement-3).

We also need the clamped radial choices from the **leaf probabilities**, before the angular replacements. For the first direction define

$$
e_z(u)=\mathbb E_{A_1\sim\pi}
                            \sum_\lambda\Lambda_\lambda(1-s_\lambda)
$$

 using that tuple's first-coordinate data. It is in $[0,1]$, has $\int e_z |x|^2d\mu=o(1)$ by [(36.3.116)](#equation-product-kernels-for-bounded-words-and-all-analytic-realizations-of-the-product), and is within $o(1)$ uniformly of an algebra function by the analytic lists and [(36.3.116)](#equation-product-kernels-for-bounded-words-and-all-analytic-realizations-of-the-product). Applying the scalar argument for $V$ gives $\sup_h\int e_z |y_h|^2d\mu=o(1)$. The same is true of $e_w$. The uniform angular and grid errors in [Proposition 36.3.7(v)](#part-product-kernels-for-bounded-words-and-analytic-realizations-of-the-product) therefore give, with $P$ sampled from those clamped radial choices independently at $u$,

<a id="equation-product-kernels-for-bounded-words-and-all-transfer-and-a-physical-pair-2"></a>

$$
\sup_{h,g}\int\mathbb E_u
                  |\Phi(P)-lf|^2 |y_h|^2 d\mu=o(1).
\tag{36.3.119}
$$

 Indeed [(36.3.102)](#equation-product-kernels-for-bounded-words-and-all-statement-2) and [(36.3.118)](#equation-product-kernels-for-bounded-words-and-all-transfer-and-a-physical-pair) give this for the gridded angular samples, and [(36.3.117)](#equation-product-kernels-for-bounded-words-and-all-analytic-realizations-of-the-product-2) couples them to the radial choices.

One deterministic radial selection suffices. At each test these choices have only finitely many depth pairs $(r_q,t_q)$, with probabilities $m_q(u)$. The scalar functions

$$
|\Phi(\zeta e^{-r_q},\omega e^{-t_q})-lf|^2 |y_h|^2
$$

 are totally bounded in $L^1(\mu)$ for this test. The first factor belongs to a totally bounded family in uniform norm by the same interpolation and Gram argument as in [Proposition 36.3.7(iv)](#part-product-kernels-for-bounded-words-and-compactness-and-the-finite-game), since $lf$ uses just finitely many fixed scalar coefficient functions with bounded vector data. The second factors are totally bounded in first norm by [Proposition 36.3.3(ix)](#part-one-physical-disk-point-before-all-one-physical-selection). Explicitly the approximation by a trigonometric polynomial for $\rho x$ confines each component of the projected approximation to a fixed finite-dimensional scalar space, even when $h$ has varying output rank. Squared norms only involve bounded Gram coefficients. Approximate a finite net for the displayed functions by simple functions on a common partition. Split each atom $D$ into Borel pieces in masses $\int_D m_qd\mu$ by atomlessness, and use the associated depths on each piece. This preserves the weighted integrals of the simple functions, and all the displayed integrals to arbitrary accuracy in sum over $q$, since tolerances can be chosen after the finite count. Thus [(36.3.119)](#equation-product-kernels-for-bounded-words-and-all-transfer-and-a-physical-pair-2) holds with a deterministic $P_*$. Combining with [(36.3.118)](#equation-product-kernels-for-bounded-words-and-all-transfer-and-a-physical-pair) proves [(36.3.104)](#equation-product-kernels-for-bounded-words-and-all-statement-4).

For [(36.3.105)](#equation-product-kernels-for-bounded-words-and-all-statement-5), apply the contraction $(u_j)\mapsto\sum M_{a_j}^*u_j$ to the approximation for $T_g x$. Commute the component adjoints of $l\bar f$ through and use the compressed row error to return to multiplication by the components of $lf$, as in [(36.3.38)](#equation-one-physical-disk-point-before-all-the-statement-3). The last change to $\Phi(P_*)$ uses deterministic [(36.3.119)](#equation-product-kernels-for-bounded-words-and-all-transfer-and-a-physical-pair-2) with the translate $(M_{a_j}^*x)_j$ of total norm at most one. Thus no trace estimate depending on the rank is used.

The disk matrices, translating matrices and contracting rows may now be radially dilated to give the bounded holomorphic extension in [Proposition 36.3.7(i)](#part-product-kernels-for-bounded-words-and-statement). For each test take the limit for the finite collection of symbols in any individual request. The monomials push Haar to Haar and $\mu$ is absolutely continuous, so boundary multipliers and their adjoints converge strongly on fixed vectors by bounded convergence and compression. Interior values converge at the selected points. The bounds for the whole algebra class pass unchanged.

<a id="part-product-kernels-for-bounded-words-and-checks-and-limits"></a>

#### (vii) Checks and limits

The mixed exponent case needed the active and inactive distinction in [Proposition 36.3.2](#proposition-one-physical-pair-for-all-bounded-length-words-in-moving). In particular [(36.3.107)](#equation-product-kernels-for-bounded-words-and-all-realizing-an-individual-node-by-probabilities-2) used the singular preimage $U E_pv$ and the exact delayed equation. Treating all first slots as small would give an incorrect high mask for large powers. The crossing argument used the upper requirements from the **individual** tree of $g$, and lower ones from the union of $2k+1$ trees. It never asks for a bound on a joint refinement of the entire net. Full variation in [(36.3.101)](#equation-product-kernels-for-bounded-words-and-all-statement) comes from probabilities, including at internal nodes of unbounded branching.

Equations [(36.3.102)](#equation-product-kernels-for-bounded-words-and-all-statement-2)–[(36.3.104)](#equation-product-kernels-for-bounded-words-and-all-statement-4) also hold for sums of words of a common output length with a fixed bound on the absolute coefficient sum, by the triangle inequality. They do not justify observation choices depending arbitrarily on the centers. A stronger test would estimate the difference between $T_F x$ and the product evaluations $\bar F(c_i,d_j)\otimes x$ in [(36.3.102)](#equation-product-kernels-for-bounded-words-and-all-statement-2) strictly below $\delta$ in second norm for every normalized singular sequence, with the original unrestricted parents. The gap would then give a contradiction. Even vanishing variation alone as in [(36.3.103)](#equation-product-kernels-for-bounded-words-and-all-statement-3) would still require identifying the concentrated output with the adjoint. Neither step is shown for unrestricted parents. The strict endpoint and the unrestricted approximation question remain open.

<a id="proposition-sharp-local-inverse-tests-and-transfer-of-adjoint-graphs"></a>

### Proposition 36.3.8. Sharp local inverse tests and transfer of adjoint graphs (conditional)

A local factorization of a moving matrix through another one gives a comparison of their two adjoints, with the local factor norm as coefficient. The local equation may include a bounded multiple of the parent. A second result transports an entire finite array of adjoint relations to a Hilbert space on a compact subset of the selected open product. In the scalar case this gives a single local probability test with a simultaneous one-sided bound for all the prescribed adjoint norms.

<a id="part-sharp-local-inverse-tests-and-transfer-hypotheses-and-sharp-comparison"></a>

#### (i) Hypotheses and sharp comparison

Assume $s=S_z(m,\delta)\le1$, with $m,\delta$ fixed. Use [(36.3.68)](#equation-a-local-quotient-bound-and-physical-adaptive-statement-for-one-product)–[(36.3.73)](#equation-a-local-quotient-bound-and-physical-adaptive-the-second-restriction-and-local-subtraction) and [(36.3.60)](#equation-sharp-norm-localization-on-a-product-of-shift-facts-and-a-second-type)–[(36.3.66)](#equation-sharp-norm-localization-on-a-product-of-transferring-the-first-restriction-at-norm-2). Parents $F\in A^{1\times m}$, $A=A(\mathbb D^2)$, have $\delta\le |F|\le1$ on the closed bidisk. Use $\mathcal H=\overline A^{L^2(\mu)}$ for a probability with density bounded above and below by positive constants relative to product Haar, allowing these bounds to vary. On a sequence let $x\in\mathcal H^e$, $\|x\|\le1$. Assume

<a id="equation-sharp-local-inverse-tests-and-transfer-of-hypotheses-and-sharp-comparison"></a>

$$
\|M_{F_e}^*x\|+\sum_i\|M_{1-B_i}^*x\|=o(1),\qquad F_e=F\otimes I_e .
\tag{36.3.120}
$$

 Here $B_i$ are scalar lifts in [(36.3.3)](#equation-physical-partitions-for-arbitrary-singular-vectors-results-3) of selected weights $\chi_i$ in the two coordinate variables, with identities on auxiliary factors understood. Bound their count and [Proposition 36.3.1](#proposition-physical-partitions-for-arbitrary-singular-vectors) controls uniformly. Write

$$
\Theta_p=\prod_{i:p_i=p}\chi_i,\qquad U_p=\{t\in\mathbb D:\Theta_p(t)>1/2\},
 \qquad U=U_z\times U_w ,
$$

 with empty products one. All matrix norms in function spaces are operator norms. Dimensions are finite with no upper bound. All little-oh assertions are sequential and uniform at fixed controls, including fixed bounds on the norms explicitly required to stay bounded.

Let $G\in A^{e\times n}, J\in A^{e\times l}$ have uniformly bounded norms. Suppose on $U$ we have

<a id="equation-sharp-local-inverse-tests-and-transfer-of-hypotheses-and-sharp-comparison-2"></a>

$$
G=JD+F_eL+E,\qquad
  \|D\|_\infty\le M,\quad\|L\|_\infty\le C,\quad\|E\|_\infty\le a,
\tag{36.3.121}
$$

 with bounded holomorphic matrices of the matching sizes. The three bounds may vary within a fixed finite interval. Then

<a id="equation-sharp-local-inverse-tests-and-transfer-of-hypotheses-and-sharp-comparison-3"></a>

$$
\boxed{\ \|M_G^*x\|\le M\|M_J^*x\|+a\|x\|+o(1).\ }
\tag{36.3.122}
$$

 In particular when $G=I_e$ and $a<1$,

<a id="equation-sharp-local-inverse-tests-and-transfer-of-hypotheses-and-sharp-comparison-4"></a>

$$
(1-a)\|x\|\le M\|M_J^*x\|+o(1).
\tag{36.3.123}
$$

 For scalar unit input and a local right inverse of the row $J$ of norm at most $M$, this gives $1\le M\|M_J^*x\|+o(1)$. On disconnected products the local factors need not agree on different components. If $U=\varnothing$, [(36.3.69)](#equation-a-local-quotient-bound-and-physical-adaptive-statement-for-one-product-2) on the identity already forces $\|x\|=o(1)$.

**Proof.** For any fixed $t>0$ stack the vector and its adjoint observation. Use

$$
X=\binom{x}{tM_J^*x},\qquad R_0=\binom{J}{-t^{-1}I_l},
       \qquad A_0=\binom{G}{0}.
$$

 The stack is bounded and satisfies [(36.3.120)](#equation-sharp-local-inverse-tests-and-transfer-of-hypotheses-and-sharp-comparison) in dimension $e+l$, since every scalar multiplier adjoint in [(36.3.120)](#equation-sharp-local-inverse-tests-and-transfer-of-hypotheses-and-sharp-comparison) commutes with the matrix adjoint in the sense of the corresponding amplifications. In particular the commutation with the parent uses the norm of $I_m\otimes M_J^*$, with no factor depending on $l$. Also $M_{R_0}^*X=0$ exactly. Apply [(36.3.69)](#equation-a-local-quotient-bound-and-physical-adaptive-statement-for-one-product-2) with the additional relation in the last paragraph of [Proposition 36.3.5(iii)](#part-a-local-quotient-bound-and-physical-the-second-restriction-and-local-subtraction), scaling uniformly bounded vectors and symbols as needed. In the local subtraction from $A_0$ use $R_0 D$ and the parent correction whose top block is $F_eL$ and bottom block is zero. The remainder is $(E,t^{-1}D)^t$ in block column notation. Hence

<a id="equation-sharp-local-inverse-tests-and-transfer-of-hypotheses-and-sharp-comparison-5"></a>

$$
\|M_G^*x\|\le
       (a^2+t^{-2}M^2)^{1/2}
       (\|x\|^2+t^2\|M_J^*x\|^2)^{1/2}+o_t(1).
\tag{36.3.124}
$$

 Pass on a subsequence to limits of the bounded scalar quantities, then take the infimum over fixed $t>0$. The squared expression exceeds $(a\|x\|+M\|M_J^*x\|)^2$ by $(at\|M_J^*x\|-M\|x\|/t)^2$, with the same infimum zero if one factor vanishes. This proves [(36.3.122)](#equation-sharp-local-inverse-tests-and-transfer-of-hypotheses-and-sharp-comparison-3) by the subsequence criterion. No diverging $t$ is used inside a transfer.

For the exact inverse test there is also a single-scale calculation. If $JD+F_e L=I_e$, take $t=1$, subtract with both factors multiplied by $b=1/(1+M^2)$. The remainder has norm at most $\big((1-b)^2+b^2 M^2\big)^{1/2}=M/\sqrt{1+M^2}$. Squaring gives [(36.3.123)](#equation-sharp-local-inverse-tests-and-transfer-of-hypotheses-and-sharp-comparison-4) with $a=0$. The coefficient is attained algebraically by a nonzero constant scalar $J$ with its reciprocal. This observation does not assert existence of nonvanishing singular sequences.

One consequence needs only scalar pointwise domination. If a scalar $q\in A$ and a matrix $G$ are uniformly bounded and $\|G\|\le M|q|$ on $U$, use $J=q I_e$. The quotient $G/q$ is holomorphic with norm at most $M$ by bounded removability, using zero on components where $q$ vanishes identically. Therefore $\|M_G^*x\|\le M\|M_q^*x\|+o(1)$. This argument does not give a bounded analytic quotient from domination by the norm of a general row.

<a id="part-sharp-local-inverse-tests-and-transfer-retaining-a-positive-test-on-a-compact-product"></a>

#### (ii) Retaining a positive test on a compact product

Here is a refinement of the transfer used in [(36.3.124)](#equation-sharp-local-inverse-tests-and-transfer-of-hypotheses-and-sharp-comparison-5). Take a unit vector $X\in\mathcal H^d$ satisfying [(36.3.120)](#equation-sharp-local-inverse-tests-and-transfer-of-hypotheses-and-sharp-comparison) with $e=d$. Let $\Gamma$ be a global algebra matrix with output dimension $d$, uniformly bounded, and $\|M_\Gamma^*X\|=o(1)$. Additional such relations may be concatenated when their joint operator bound stays bounded and their total squared errors tend to zero. There are compact sets $K_p\Subset U_p$, a probability $\sigma$ on $K=K_z\times K_w$, and a positive definite $d\times d$ weight $W$ there. Use the closure $\mathcal K$ of analytic rows of length $d$ in the norm

$$
\|D\|_W^2=\int_K\operatorname{tr}(D W D^*)\,d\sigma .
$$

 The scalar algebra here consists of continuous functions on $K$ holomorphic in each variable on the interior of its factor for every fixed value of the other variable in its compact factor. Denote it by $\mathcal B$. It contains every restriction from $H^\infty(U)$. Left matrix multipliers have norm at most their supremum on $K$. In $\mathcal K^d$ the constant matrix $Y=I_d$ satisfies

<a id="equation-sharp-local-inverse-tests-and-transfer-of-retaining-a-positive-test-on-a"></a>

$$
\begin{aligned}
  &\|Y\|_W^2=1+o(1),\qquad
       \|M_{F_d}^*Y\|_W+\|M_\Gamma^*Y\|_W=o(1),\\
  &\sup_{\|T\|\le1}
       \left|X^*T X-\int_K\operatorname{tr}(T W)\,d\sigma\right|=o(1)
                   \quad(T\text{ constant }d\times d).
 \end{aligned}
\tag{36.3.125}
$$

 We use the pairing conjugate linear on the left. The second estimate also holds simultaneously for any prescribed finite list of global matrix contractions $T\in A^{d\times d}$, replacing $X^*T X$ by the multiplication pairing. The list length may vary. It must be given before choosing the radii and the smoothing arc.

**Proof.** Apply [Proposition 36.3.5(ii)](#part-a-local-quotient-bound-and-physical-the-first-restriction-and-matrix-weights)–[Proposition 36.3.5(iii)](#part-a-local-quotient-bound-and-physical-the-second-restriction-and-local-subtraction) to $X$ and $G=I_d$, with the right test vector also $X$. Include $\Gamma$ in the relations of [(36.3.70)](#equation-a-local-quotient-bound-and-physical-adaptive-the-first-restriction-and-matrix-weights) and [(36.3.73)](#equation-a-local-quotient-bound-and-physical-adaptive-the-second-restriction-and-local-subtraction). Choose the first radius close enough to one for the specified finite list in [(36.3.64)](#equation-sharp-norm-localization-on-a-product-of-retaining-only-intervals-inside-the-selected-2), including the identity. For all constant contractions at once the error of the radial limit is bounded by $2\|X(r\cdot)-X\|_{H^2}$ in Wold notation. All other [(36.3.64)](#equation-sharp-norm-localization-on-a-product-of-retaining-only-intervals-inside-the-selected-2) estimates are uniform on that ball by [(36.3.60)](#equation-sharp-norm-localization-on-a-product-of-shift-facts-and-a-second-type) and [(36.3.63)](#equation-sharp-norm-localization-on-a-product-of-retaining-only-intervals-inside-the-selected). The rotation arc of [(36.3.71)](#equation-a-local-quotient-bound-and-physical-adaptive-the-first-restriction-and-matrix-weights-2) can be chosen for the entire finite list and the relation matrix, with no error on the constants. The same simultaneous radial choice in the second shift is valid since both its Hilbert vectors are fixed before that radius. These are separate bounds on individual pairings, with no sum over observations.

Use the first compact $K_z$ of [Proposition 36.3.5(ii)](#part-a-local-quotient-bound-and-physical-the-first-restriction-and-matrix-weights) and, after the second radius $r_2$, put

$$
K_w=\{b:|b|\le(1+r_2)/2,\ \Theta_w(b)\ge9/16\}.
$$

 The retained paths in the second step lie in $K_w^\circ$. Their functional [(36.3.73)](#equation-a-local-quotient-bound-and-physical-adaptive-the-second-restriction-and-local-subtraction) extends by its same formula to matrices over $\mathcal B$. Indeed for $H$ over that algebra the map $b\mapsto H(\cdot,b)$ on $K_w^\circ$ is holomorphic into $A(K_z)$ by the Cauchy formula. The contracted symbol of multiplication by this coefficient evaluated at $b$ is analytic there, multiplicative and bounded by $\sup_K\|H\|$. Analytic cancellation of the two terms in [(36.3.66)](#equation-sharp-norm-localization-on-a-product-of-transferring-the-first-restriction-at-norm-2) applies on this interior, since the retained paths remain in a compact subset. Thus, with $R=[F_d,\Gamma]$, we have

<a id="equation-sharp-local-inverse-tests-and-transfer-of-retaining-a-positive-test-on-a-2"></a>

$$
\|\Lambda_2\|\le1+o(1),\qquad
    \Lambda_2(T)=X^*M_T X+o(1),\qquad
    \sup_{\|D\|_{\mathcal B}\le1}|\Lambda_2(RD)|=o(1),
\tag{36.3.126}
$$

 with the middle assertion on the tests just specified. The identity pairing excludes an empty retained product for all sufficiently large indices.

Apply the matrix measure construction of [(36.3.71)](#equation-a-local-quotient-bound-and-physical-adaptive-the-first-restriction-and-matrix-weights-2)–[(36.3.72)](#equation-a-local-quotient-bound-and-physical-adaptive-the-first-restriction-and-matrix-weights-3) **once more**, now on $K$. No convolution is needed since there is no subsequent shift argument. Explicitly, choose trace-norm measures representing the first and last functionals of [(36.3.126)](#equation-sharp-local-inverse-tests-and-transfer-of-retaining-a-positive-test-on-a-2), with variations at most $1+o(1)$ and $o(1)$ by Hahn–Banach and finite-dimensional matrix duality. Let $\sigma$ be the normalized sum of these variations and a point mass on $K$. Denote the two densities by $L,P$ in the pairings $\operatorname{tr}(L^*T),\operatorname{tr}(P^*D)$. For a positive null sequence $\tau$ use

$$
W=|L|+|P|+\tau I_d/d,\qquad Z=\Pi(LW^{-1}),\qquad
  M_R^* Z=\Pi(PW^{-1}),\qquad |S|=(S^*S)^{1/2} .
$$

 Here $\Pi$ is projection in the weighted norm at the appropriate size. The last adjoint formula follows by testing all $D$ over $\mathcal B$. From $|S|W^{-1}|S|\le |S|$ for $S=L,P$, we get $\|Y\|_W^2,\|Z\|_W^2\le1+o(1)$ and $\|M_R^*Z\|_W=o(1)$. Since $Z^*Y=\Lambda_2(I_d)=1+o(1)$ in the Hilbert pairing, $\|Z-Y\|_W=o(1)$. Replace $Z$ by $Y$ in the relations and in $Z^*M_T Y$ to obtain [(36.3.125)](#equation-sharp-local-inverse-tests-and-transfer-of-retaining-a-positive-test-on-a). The last replacement is uniform on contractions. This saturation at the identity is what permits one positive matrix weight for all the stated comparisons.

<a id="part-sharp-local-inverse-tests-and-transfer-adjoint-graphs-and-scalar-probability-compression"></a>

#### (iii) Adjoint graphs and scalar probability compression

Let now $\|x\|=1$ as in [(36.3.120)](#equation-sharp-local-inverse-tests-and-transfer-of-hypotheses-and-sharp-comparison), and take any uniformly bounded $H\in A^{e\times k}$. Define $v=M_H^*x$, $c=(1+\|v\|^2)^{1/2}$. In [Proposition 36.3.8(ii)](#part-sharp-local-inverse-tests-and-transfer-retaining-a-positive-test-on-a-compact-product) use

$$
X=c^{-1}\binom{x}{v},\qquad d=e+k,\qquad
    \Gamma=\binom H{-I_k}.
$$

 Write $cY=(u,v')^t$ in the corresponding two blocks of rows. Then $\|u\|_W=1+o(1)$, $\|M_{F_e}^*u\|_W=o(1)$, and $\|v'-M_H^*u\|_W=o(1)$. Moreover, putting $q=(x,v)^t,\ \widehat q=(u,M_H^*u)^t$, one has

<a id="equation-sharp-local-inverse-tests-and-transfer-of-adjoint-graphs-and-scalar-probability-compression"></a>

$$
\sup_{\|T\|\le1}\big|q^*Tq-\widehat q^*T\widehat q\big|=o(1)
                 \quad(T\text{ constant }d\times d).
\tag{36.3.127}
$$

 The stars here use the respective Hilbert pairings. This is trace-norm agreement of the two Gram matrices of all components by duality. The claim follows immediately from [(36.3.125)](#equation-sharp-local-inverse-tests-and-transfer-of-retaining-a-positive-test-on-a) and the uniform bound on $c$. It also holds for the additional prescribed list in [Proposition 36.3.8(ii)](#part-sharp-local-inverse-tests-and-transfer-retaining-a-positive-test-on-a-compact-product). One may include several observations as columns of $H$ under one uniform bound on $H$. In particular $H=[J,G]$ and ordinary adjoint multiplication in the local model give another proof of [(36.3.122)](#equation-sharp-local-inverse-tests-and-transfer-of-hypotheses-and-sharp-comparison-3).

For scalar input $e=1$, there is a compactly supported probability $\nu$ in $U$ and a simpler, one-sided conclusion. Write $\mathcal H_\nu$ for the $L^2(\nu)$ closure of $H^\infty(U)$ restricted to the compact support. Use $M^\nu$ for these multipliers. Then

<a id="equation-sharp-local-inverse-tests-and-transfer-of-adjoint-graphs-and-scalar-probability-compression-2"></a>

$$
\begin{aligned}
 &\|(M_F^\nu)^*1\|=o(1),\\
 &\|(C\otimes I)(M_H^\nu)^*1\|^2
                  \le \|(C\otimes I)M_H^*x\|^2+o(1)
                     \quad(C\in\mathbb C^{k\times k},\ \|C\|\le1).
 \end{aligned}
\tag{36.3.128}
$$

 The error is uniform in $C$. Indeed use the probability with density $u W u^*/\|u\|_W^2$ relative to $\sigma$. Multiplication by $u/\|u\|_W$ embeds $\mathcal H_\nu$ isometrically into $\mathcal K$ as an invariant scalar subspace. Its adjoints are the compressions of the ambient adjoints. Simultaneous projection commutes with constant matrices on the component index, giving [(36.3.128)](#equation-sharp-local-inverse-tests-and-transfer-of-adjoint-graphs-and-scalar-probability-compression-2) by [(36.3.127)](#equation-sharp-local-inverse-tests-and-transfer-of-adjoint-graphs-and-scalar-probability-compression) applied to the bottom block $C^*C$. In particular lower adjoint tests valid on **all** these scalar local probabilities transfer to the localized original vectors. The first line tests against every local bounded analytic column in the $L^2(\nu)$ norm. It does not impose a prescribed marginal or exact annihilation on $\nu$.

The compact support meets only finitely many components of $U$, by compactness and openness of the components. Their indicators belong to $H^\infty(U)$, so the local scalar test splits orthogonally, with squared norms averaged using the component masses. If $\|(M_F^\nu)^*1\|\le\epsilon\to0$ with $\epsilon>0$, components with normalized parent error greater than $\sqrt\epsilon$ carry total mass at most $\epsilon$. Among the others, for $C=I$ one can select a single component with normalized squared $H$-adjoint norm at most $\|M_H^*x\|^2+o(1)$ by averaging. It is a product of connected components of the two selected regions. This last selection is for one objective and need not preserve all matrix comparisons.

<a id="part-sharp-local-inverse-tests-and-transfer-adaptive-form-and-limits"></a>

#### (iv) Adaptive form and limits

In the setting of [Proposition 36.3.5(iv)](#part-a-local-quotient-bound-and-physical-adaptive-partitions-and-physical-norms) take a common pair $G,J$ on the tree, with factorizations [(36.3.121)](#equation-sharp-local-inverse-tests-and-transfer-of-hypotheses-and-sharp-comparison-2) allowed to differ on each nonempty real $U_l$ and bounds $M_l,a_l,C_l$ uniformly bounded. Use the transfer to $x_l$ from [(36.3.74)](#equation-a-local-quotient-bound-and-physical-adaptive-adaptive-partitions-and-physical-norms). The sum of squared positive excesses in [(36.3.122)](#equation-sharp-local-inverse-tests-and-transfer-of-hypotheses-and-sharp-comparison-3) on these leaves is $o(1)$, by the relative-error normalization of [Proposition 36.3.5(i)](#part-a-local-quotient-bound-and-physical-statement-for-one-product) and the global matrix bounds. On the physical partition of [(36.3.75)](#equation-a-local-quotient-bound-and-physical-adaptive-adaptive-partitions-and-physical-norms-2) this gives

<a id="equation-sharp-local-inverse-tests-and-transfer-of-adaptive-form-and-limits"></a>

$$
\sum_l\Big(\|\mathbf1_{D_l}M_G^*x\|_2
       -M_l\|\mathbf1_{D_l}M_J^*x\|_2-a_l\|\mathbf1_{D_l}x\|_2\Big)_+^2
          =o(1).
\tag{36.3.129}
$$

 Use zero costs on dummy or empty leaves, whose squared mass is negligible. This uses [(36.3.75)](#equation-a-local-quotient-bound-and-physical-adaptive-adaptive-partitions-and-physical-norms-2) only on the two common observations and the identity. It does not justify independently changing those physical observations on arbitrarily many branches.

The factorization constants must be bounded before taking sequence limits. For example applying [(36.3.123)](#equation-sharp-local-inverse-tests-and-transfer-of-hypotheses-and-sharp-comparison-4) with $J=F$ would require a bounded local inverse or a bounded local correction with strict deficit. Such estimates on the remaining regions are open. One possibility is to exploit [(36.3.128)](#equation-sharp-local-inverse-tests-and-transfer-of-adjoint-graphs-and-scalar-probability-compression-2) with $H$ containing the chosen auxiliary row and its bounded adjoint translates, seeking a strictly stronger lower bound on the connected local tests than can be seen from the pointwise size alone. No uniform corona conclusion follows here.

<a id="section-normality-for-disk-substitutions-and-analytic-lifts"></a>

## 36.4. Normality for disk substitutions and analytic lifts

The passage from normalized parameters to disk substitutions uses damped peaks and bounds on families of vector kernels. In [Proposition 36.4.4](#proposition-normality-for-all-disk-substitutions-from-normalized-parameters) normality is assumed for all the prescribed moving choices. The analytic lifts depend on which adjoint orientation is required and which space is being tested.

<a id="proposition-damped-analytic-peaks-and-a-dichotomy-for-disk-substitutions"></a>

### Proposition 36.4.1. Damped analytic peaks and a dichotomy for disk substitutions (conditional)

We give a condition on the adjoint actions of the **normalized parameters** $\beta_b(p)$ that permits a choice. One can either pass to a nonzero singular test on which some normalized parameter tends to zero, or obtain the full Poisson comparison [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) in maximal second norm and the derivative representation [(36.1.9)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3) for all disk substitutions on a remaining invariant subspace. Only in this latter case do we claim that representation on the given vectors. The proof uses a bounded analytic row of peaks even with arbitrarily many nested scales. It does not estimate a sum by multiplying an individual error by the number of centers.

<a id="part-damped-analytic-peaks-and-a-dichotomy-hypotheses-and-statement"></a>

#### (i) Hypotheses and statement

Use $A=A(\mathbb D^2)$, fixed parent length $m$, closed bidisk gap $\delta\le |F|\le1$, regular physical probabilities as in [Proposition 36.3.1](#proposition-physical-partitions-for-arbitrary-singular-vectors), and $\mathcal H=\overline A^{L^2(\mu)}$. Put $T_g=M_g^*$, using Hilbert direct sums for rows. Work with a nonconstant inner $p\in A$, allowed to move. Then $U=M_p$ is a pure shift by norm equivalence with ordinary Hardy space and interior point evaluation on $\bigcap U^j\mathcal H$. Use $u\leftrightarrow X\in H^2(W)$ and $G\leftrightarrow A_G$ for vectors and multiplier symbols in this shift. Write

$$
\beta_b(t)=(t-b)/(1-\bar b t),\qquad
  D_{G,X}(b)=X(b)^*A_G(b)-\int P_b X^* A_G\,dm .
$$

 Use [(36.1.7)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all)–[(36.1.10)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4) for the notation.

Use a free ultraproduct along the tests and the closed singular space $\mathcal K=\ker (T_F)_{\mathcal U}$ as in [Proposition 36.1.2(iii)](#part-scalar-localization-on-the-limiting-null-normality). Vectors are represented by bounded sequences and equalities there mean errors tending to zero along the ultrafilter. Include arbitrary moving finite auxiliary Hilbert spaces by identity amplifications. Assume

- For every choice of moving $b\in\mathbb D$, the action on the singular space of $T_{\beta_b(p)}$ is normal. We use this also in direct sums of any finite number of copies in each test with separate choices of $b$ on the copies.

The hypothesis holds under $s\le1$ for inner scalar coefficients of fixed-length contractive words in $z,w$, with disk factors and arbitrary finite dimensions. Indeed [Proposition 19.1.4(ii)](adaptive-disk-observations.md#part-contractive-words-rational-slices-and-one-scalar-coefficients-of-contractive-words) resolves each $\beta_b(p)$ to any fixed oscillation accuracy $\eta$ on coordinate trees with uniform bounds. By [(36.3.74)](#equation-a-local-quotient-bound-and-physical-adaptive-adaptive-partitions-and-physical-norms)–[(36.3.77)](#equation-a-local-quotient-bound-and-physical-adaptive-oscillation-and-scope), on each singular input the action is within $\eta$ times its norm of multiplication by the conjugate list of constants on physical pieces. For normality one needs the opposite multiplication too. At each node take the kernel of [(36.3.39)](#equation-one-physical-disk-point-before-all-the-statement-4) for the incoming vector and form analytic coefficients

$$
C_j=\sum_a L_a\chi_j(b_a)
$$

 in that notation. In uniform absolute sum they are within $o(1)$ of probabilities. On the incoming vector they assign its physical child up to vanishing squared error by [(36.3.39)](#equation-one-physical-disk-point-before-all-the-statement-4) and [(36.3.75)](#equation-a-local-quotient-bound-and-physical-adaptive-adaptive-partitions-and-physical-norms-2), first for the assigned entry and then in absolute sum since the probabilities add to one. Use the choices from [Proposition 36.3.5](#proposition-a-local-quotient-bound-and-physical-adaptive-partitions) on this node. For the assigned entry, the comparison is between two approximations of $(T_{B_j}x_v)_j$. As there, discard nodes of large relative singularity error, using fixed probability coefficients on those nodes. The total squared error summed over the generation still vanishes. Replace $x_v$ by the physical restriction of the input using [(36.3.75)](#equation-a-local-quotient-bound-and-physical-adaptive-adaptive-partitions-and-physical-norms-2). The same choices work on any fixed finite list of inputs by stacking. Products of the $C_j$ along paths are now within vanishing absolute-sum error of probabilities uniformly, and in weighted second norm of the physical indicator list on that stack. Indeed telescope, using the actual indicator path on earlier factors and the uniform bound on later sums. Thus either list of constants, conjugated or not, times the input is approximated by the adjoint of a bounded analytic scalar combination of these products. Both are singular. These arguments apply in direct sums by taking separate choices and using the relative-error normalization of [Proposition 36.3.5](#proposition-a-local-quotient-bound-and-physical-adaptive-partitions).

For each input, take successively better accuracies tending slowly to zero. The opposite multiplication gives a candidate for the adjoint on the singular space. To see that its pairing is correct against arbitrary singular vectors, use the same physical pieces on two inputs by stacking. On the given input the candidate agrees in norm with any previous candidate in the limit, since its conjugate multiplier on this same input approximates the prescribed action and the norm of the difference is unchanged by conjugating the scalar multipliers. Hence the adjoint has the same norm on every input as the action, proving normality. This argument only uses the hypothesis $s\le1$ to supply this example of the normality assumption.

Define $\mathcal K_0$ by requiring of $x\in\mathcal K$, for **every** moving finite disk algebra row $l=(l_j)$ of supremum Euclidean norm at most one and arbitrary $b_j\in\mathbb D$,

<a id="equation-damped-analytic-peaks-and-a-dichotomy-for-hypotheses-and-statement"></a>

$$
\sum_j\left(\|T_{l_j(p)}x\|^2-
         \|T_{\beta_{b_j}(p)}T_{l_j(p)}x\|^2\right)=o(1).
\tag{36.4.1}
$$

 In particular the test precedes passage to the limit. This is a closed subspace by linearity of the defect operators and their norm bound. The conclusions are as follows.

1. If $x\notin\mathcal K_0$, one can select a nonzero normalized singular sequence with $T_{\beta_b(p)}u=o(1)$ for suitable moving centers $b$. Every prescribed finite set of additional uniformly bounded **scalar** adjoint equations tending to zero on $x$ can be preserved. On this new sequence $T_{a(p)}u=\overline{a(b)}\otimes u+o(1)$ uniformly over contracting disk rows.

2. The spaces $\mathcal K_0$ are invariant under all bounded algebra adjoint rows (including their Hilbert array versions). For $x\in\mathcal K_0$, with Wold function $X$, one has

   <a id="equation-damped-analytic-peaks-and-a-dichotomy-for-hypotheses-and-statement-2"></a>

   $$
   \left\|\sup_{b\in{\rm cone}(\xi),\,\|G\|_\infty\le1}
                       \|D_{G,X}(b)\|\right\|_{L^2_\xi}=o(1),
   \tag{36.4.2}
   $$

    where the rows may have arbitrary length and any fixed cone aperture is allowed. The constant and the derivative energy on packed boxes vanish as in [(2.7.13)](duality-and-the-slice-norm.md#equation-constant-disk-limits-what-the-slice-estimate-forces-2). Consequently $T_{a(p)}$ has [(36.1.9)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3) on these inputs. For moving scalar disk contractions $a$ the actions restricted to $\mathcal K_0$ are normal and central among the restricted analytic actions.

<a id="part-damped-analytic-peaks-and-a-dichotomy-reading-the-dichotomy"></a>

#### (ii) Reading the dichotomy

On the indexed sum use $S=\operatorname{diag}(T_{\beta_{b_j}(p)})$ on its singular space, and $y=(T_{l_j(p)}x)_j$. The stack is singular by adjoint commutation and the row norm bound. In the ultraproduct, [(36.4.1)](#equation-damped-analytic-peaks-and-a-dichotomy-for-hypotheses-and-statement) says exactly that $y$ belongs to the spectral subspace $|S|=1$, by normality and contractivity. Every amplified adjoint for a common scalar symbol acting componentwise commutes with $S$, hence with the spectral projections by the normal intertwining theorem. The same holds for a rectangular adjoint row between two such spaces, by applying the theorem to the direct sum, or to the individual finite tests after the direct sum amplification in the hypothesis. Therefore $\mathcal K_0$ is invariant. In particular

<a id="equation-damped-analytic-peaks-and-a-dichotomy-for-reading-the-dichotomy"></a>

$$
(M_{\beta_{b_j}(p)}y_j)_j
        \quad\text{is singular and is the inverse image of }y
                    \text{ on } |S|=1 .
\tag{36.4.3}
$$

 Indeed the latter inverse image has the same norm and maps to $y$. The full adjoint shift is a coisometry, so equality of norms forces that inverse image to equal its isometric right inverse applied to $y$.

If [(36.4.1)](#equation-damped-analytic-peaks-and-a-dichotomy-for-hypotheses-and-statement) fails, a nonzero spectral projection on some closed disk of radius $r<1$ is available on $y$. For the additional scalar equations in item 1, their adjoints annihilate $y$ and commute with that projection. Partition the disk into finitely many pieces of diameter below $\eta$. On a nonzero piece normalize the projected vector and let $c$ be a point of the piece. There $S-\!c$ has norm at most $\eta$. The action of $T_{\beta_{\bar c}(\beta_{b_j}(p))}$ on the indexed sum has norm at most $\eta/(1-r)$ on this vector by the resolvent formula. The composed automorphisms differ from $\beta_{b'_j}$ only by constant phases. First choose the accuracy, then representatives, and take a diagonal with $\eta\downarrow0$. This yields singular indexed vectors on which the new adjoint norm tends to zero. Select one index by averaging the combined squared errors relative to the component squared norms, and normalize. All statements can be interpreted along the ultrafilter by taking decreasing large sets also restricted to test indices at least the accuracy index. For disk rows divide $a-a(b)$ by $\beta_b$ at norm cost at most two. This proves item 1.

<a id="part-damped-analytic-peaks-and-a-dichotomy-a-bounded-analytic-row-for-packed-kernels"></a>

#### (iii) A bounded analytic row for packed kernels

Write $u_j=1-|b_j|^2,\ a_j(t)=u_j/(1-\bar b_jt),\ k_j=a_j/\sqrt{u_j}$. Take any finite list with positive coefficients $\alpha_j$ for which the point masses $\sum\alpha_j u_j\delta_{b_j}$ have Carleson box constant at most $D$, including the whole disk. Constants below may depend on $D$. Sort in increasing $u_j$. For fixed $\tau>0$ put

$$
h_j(t)=\omega_j\exp\left(-\tau\sum_{i\le j}
          \alpha_i u_i\frac{1+\bar b_i t}{1-\bar b_i t}\right),
 \qquad l_j(t)=\sqrt{\alpha_j}\, t a_j(t)h_j(t),
$$

 where $\omega_j$ is a constant phase making $h_j(b_j)>0$. Then

<a id="equation-damped-analytic-peaks-and-a-dichotomy-for-a-bounded-analytic-row-for-packed"></a>

$$
|h_j|\le1,\qquad E_{b_j}|1-h_j|^2\le C D\tau,\qquad
                 \sup_t\sum_j|l_j(t)|^2\le1/(2\tau).
\tag{36.4.4}
$$

 Here $E_b$ denotes Poisson mean. Indeed at $b_j$ the exponent's negative real part is bounded by

$$
2\tau\sum_i \alpha_i u_i
                   \frac{u_j}{|1-\bar b_i b_j|^2}\le CD\tau
$$

 since $1-|b_i b_j|^2\le 2u_j$ for the terms present. Use the normalized kernel embedding, then $E_b |1-h|^2\le2(1-\Re h(b))$. On the circle put $s_j=\sum_{i\le j}\alpha_i|a_i|^2$, $s_0=0$. The sum of the squares there is $\sum_j(s_j-s_{j-1})e^{-2\tau s_j}\le1/(2\tau)$, proving the bound by subharmonicity.

Set $L_j=t a_j k_j$, so $|L_j|=\sqrt{u_j}P_{b_j}$ on the circle. For arbitrary analytic operator contractions $H_j$ with range in the Wold coefficient space, including auxiliary factors, we have

<a id="equation-damped-analytic-peaks-and-a-dichotomy-for-a-bounded-analytic-row-for-packed-2"></a>

$$
\sum_j\left\|\int X^*(\sqrt{\alpha_j}L_j-l_j k_j)H_j\,dm
     \right\|^2
     \le C_D\tau^{2/3}\|X\|^2.
\tag{36.4.5}
$$

 Indeed each norm is bounded by $C\sqrt{\alpha_j u_j}(D\tau)^{1/3}  (E_{b_j}\|X\|^{3/2})^{2/3}$ by Hölder and [(36.4.4)](#equation-damped-analytic-peaks-and-a-dichotomy-for-a-bounded-analytic-row-for-packed), since $|1-h_j|\le2$. The nontangential maximal function of the last Poisson power has second norm at most $C\|X\|$, by the Hardy–Littlewood bound at exponent $4/3$. Embed by Carleson packing as in [(36.1.8)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-2). These estimates use no separation or interpolation constant.

<a id="part-damped-analytic-peaks-and-a-dichotomy-two-low-slots"></a>

#### (iv) Two low slots

Take $x\in\mathcal K_0$. For fixed $\tau$, use [(36.4.1)](#equation-damped-analytic-peaks-and-a-dichotomy-for-hypotheses-and-statement) with the row from [(36.4.4)](#equation-damped-analytic-peaks-and-a-dichotomy-for-a-bounded-analytic-row-for-packed) after a constant rescaling, and $Y_j\leftrightarrow y_j=T_{l_j(p)}x$. The squared norm lost by applying $T_{\beta_{b_j}(p)}$ to $y_j$ is $u_j\|Y_j(b_j)\|^2$, the squared norm of the slot $k_j W$. With $H_j=I$, the two terms in [(36.4.5)](#equation-damped-analytic-peaks-and-a-dichotomy-for-a-bounded-analytic-row-for-packed-2) are $\sqrt{\alpha_j} u_j^{3/2}X'(b_j)^*$ and $\sqrt{u_j}Y_j(b_j)^*$. Thus, first in the test limit and then as $\tau\downarrow0$,

<a id="equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots"></a>

$$
\sum_j\alpha_j u_j^3\|X'(b_j)\|^2=o(1).
\tag{36.4.6}
$$

 Also $X(0)=o(1)$ by [(36.4.1)](#equation-damped-analytic-peaks-and-a-dichotomy-for-hypotheses-and-statement) at zero. This gives compact vanishing by integrating the uniform derivative estimate there. The integral of $\ell\|X'\|^2$, $\ell(t)=\log(1/|t|^2)$, over a packed family of Whitney boxes is $o(1)$. Choose a maximizing point on each box away from the fixed compact center, use [(36.4.6)](#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots) with unit coefficients and note that $\ell$ times area costs at most $C u_j^3$. Arbitrary finite subfamilies give the full assertion by positivity. We always use area divided by $\pi$.

For the second low slot put $A_j=A_{G_j}$ with $G_j$ arbitrary contracting algebra rows, and $H_j=(A_j-A_j(b_j))/\beta_{b_j}$, analytic of norm at most two. Use [(36.4.5)](#equation-damped-analytic-peaks-and-a-dichotomy-for-a-bounded-analytic-row-for-packed-2) with that factor allowed. Since $P_{b_j}\beta_{b_j}=L_j/\sqrt{u_j}$ on the circle, the two integrals being compared are now

<a id="equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots-2"></a>

$$
\begin{aligned}
  \int X^*\sqrt{\alpha_j} L_j H_j\,dm
       &=-\sqrt{\alpha_j u_j}D_{G_j,X}(b_j),\\
  \int X^*l_j k_j H_j\,dm
       &=\int Y_j^* k_j H_j\,dm
         =\int(\beta_{b_j}Y_j)^* A_j k_j\,dm .
 \end{aligned}
\tag{36.4.7}
$$

 In the last equality the subtracted constant matrix contributes zero by reproduction at $b_j$. The last integral is exactly the low slot of $T_{G_j}M_{\beta_{b_j}(p)}y_j$, written as a row. Its squared norm summed over $j$ is $o(1)$ by [(36.4.3)](#equation-damped-analytic-peaks-and-a-dichotomy-for-reading-the-dichotomy) and normal intertwining on the indexed sum. Consequently

<a id="equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots-3"></a>

$$
\sum_j\alpha_j u_j\|D_{G_j,X}(b_j)\|^2=o(1).
\tag{36.4.8}
$$

 Again $\tau$ was fixed until after taking the test limit. This comparison uses a cancellation against the constant symbol. Estimating a bare normalized kernel in first norm here would lose a logarithm.

To get [(36.4.2)](#equation-damped-analytic-peaks-and-a-dichotomy-for-hypotheses-and-statement-2), first maximize over an arbitrary finite list of pairs $(b_j,G_j)$ within the cone, with zero included as a possible loss value. Give $b_j$ weight $\alpha_j u_j$ equal to the Haar measure of rays selecting this pair, breaking ties measurably and dropping zero weights. A box above an arc of length $l$ receives weight only from a fixed enlargement of that arc, so the packing constant is uniform. Apply [(36.4.8)](#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots-3). For each test the full supremum is obtained by increasing finite lists, by continuity in the center, open cones (enlarge aperture if needed), and separability for each finite row length. Monotone convergence and the uniform finite-list bound give [(36.4.2)](#equation-damped-analytic-peaks-and-a-dichotomy-for-hypotheses-and-statement-2), even if the list sizes needed for approximation are unbounded.

<a id="part-damped-analytic-peaks-and-a-dichotomy-multiplication-on-the-remaining-subspace"></a>

#### (v) Multiplication on the remaining subspace

Apply the Green calculation in [(36.1.8)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-2)–[(36.1.10)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4) with [(36.4.2)](#equation-damped-analytic-peaks-and-a-dichotomy-for-hypotheses-and-statement-2) and $X(0)=o(1)$. For every contracting disk row $a$, $Y\leftrightarrow T_{a(p)}x$, it gives

<a id="equation-damped-analytic-peaks-and-a-dichotomy-for-multiplication-on-the-remaining-subspace"></a>

$$
JY=(Y(0),Y')=(0,\bar a\otimes X')+o(1)
\tag{36.4.9}
$$

 in the direct sum with $L^2(\ell\,dA)$. In particular the constants for this bound are independent of length. The input used for the cross term is precisely the maximal estimate for $D$ and the Carleson bound for $\ell |a'|^2dA$.

For $\theta$ as in [(36.1.16)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate), use $J V_\theta X=(0,\Pi(\theta X'))$, with $\Pi$ the analytic projection. The argument of [(36.1.17)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-2)–[(36.1.20)](#equation-scalar-localization-on-the-limiting-null-space-from-the-projected-derivative-to-a) gives

<a id="equation-damped-analytic-peaks-and-a-dichotomy-for-multiplication-on-the-remaining-subspace-2"></a>

$$
T_G V_\theta x=V_\theta T_G x+o(1),\qquad
             J V_\theta X=(0,\theta X')+o(1).
\tag{36.4.10}
$$

 Here $G$ may be a contracting algebra row of arbitrary length. In [(36.1.18)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-3) use a unit column test in the corresponding direct sum. The pointwise estimates in [(36.1.19)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-4) use its Hilbert norm and that of the whole output derivative. The inputs to the two integrations by parts are [(36.4.2)](#equation-damped-analytic-peaks-and-a-dichotomy-for-hypotheses-and-statement-2), compact vanishing and [(36.4.6)](#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots), also available for $T_G x$ by invariance. The projection proof uses only [(36.4.6)](#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots) and the absolute kernel estimate, unchanged under amplification.

In particular $V_\theta x$ is singular by [(36.4.10)](#equation-damped-analytic-peaks-and-a-dichotomy-for-multiplication-on-the-remaining-subspace-2) for $G=F$. To see that it lies in $\mathcal K_0$, apply [(36.4.10)](#equation-damped-analytic-peaks-and-a-dichotomy-for-multiplication-on-the-remaining-subspace-2) to $l(p)$ and $(\beta_{b_j}l_j)_j(p)$ for an arbitrary row in [(36.4.1)](#equation-damped-analytic-peaks-and-a-dichotomy-for-hypotheses-and-statement), and use [(36.4.9)](#equation-damped-analytic-peaks-and-a-dichotomy-for-multiplication-on-the-remaining-subspace) on $x$. The defect sum for $V_\theta x$ equals

$$
\int\ell|\theta|^2\sum_j |l_j|^2(1-|\beta_{b_j}|^2)
                      \|X'\|^2\,dA+o(1).
$$

 The integral with $|\theta|^2$ removed is $o(1)$ by [(36.4.1)](#equation-damped-analytic-peaks-and-a-dichotomy-for-hypotheses-and-statement) and [(36.4.9)](#equation-damped-analytic-peaks-and-a-dichotomy-for-multiplication-on-the-remaining-subspace). This proves the claim. For $\theta=a$ or $\bar a$ with scalar disk contractions, use the uniform smooth approximation in [Proposition 36.1.2(ii)](#part-scalar-localization-on-the-limiting-null-from-the-projected-derivative-to-a-multiplication-operator) at each fixed tolerance and then closedness. Thus the derivative image of $\mathcal K_0$ reduces scalar disk multiplication. Equations [(36.4.9)](#equation-damped-analytic-peaks-and-a-dichotomy-for-multiplication-on-the-remaining-subspace)–[(36.4.10)](#equation-damped-analytic-peaks-and-a-dichotomy-for-multiplication-on-the-remaining-subspace-2) give the stated normality and commutation.

<a id="part-damped-analytic-peaks-and-a-dichotomy-what-packing-does-not-prove"></a>

#### (vi) What packing does not prove

Consider the abstract shift with

$$
X_n(t)=n^{-1/2}\sum_{j=1}^n t^{2^j}e_j,\qquad
 B_n(t)=\beta_{1/2}(t^M),\quad M=2^{n+1},
$$

 where the $e_j$ are orthonormal. On $1/2\le |t|<1$ one has $\|X_n'(t)\|^2\le C/[n(1-|t|)^2]$ by a geometric sum up to the reciprocal depth and exponential decay afterwards. On the compact center the squared derivative is $O(1/n)$. Thus the packed integral above is $O_D(1/n)$, and $X_n(0)=0$. The zeros $a$ of $B_n$ satisfy

$$
(1-|a|^2)|B_n'(a)|=
       (1-|a|^2) M |a|^{M-1}/(1-|a|^{2M})\ge1/2
$$

 by the geometric sum, giving uniform product separation. Yet $T_{B_n}X_n=-X_n/2$ exactly by the frequency cutoff. This example concerns the packed estimate alone. It does not produce a failing parent or contradict normality.

The first alternative in [Proposition 36.4.1(i)](#part-damped-analytic-peaks-and-a-dichotomy-hypotheses-and-statement) may change the vector. It does not transfer an arbitrary difference of norms to the selected vector. The argument proves invariance of $\mathcal K_0$ under the analytic adjoints. It has not shown this space reduces them on $\mathcal K$, or controlled the action on its orthogonal complement. One possibility is to localize a nonnormality defect using a row of peak adjoints while retaining a lower norm bound on that defect. The unrestricted endpoint remains open.

<a id="lemma-uniform-interpolating-products-for-disk-observations-of-arbitrary-vector-length"></a>

### Lemma 36.4.2. Uniform interpolating products for disk observations of arbitrary vector length

This result concerns a disk approximation lemma and a reduction for linear Hilbert space tests. Neither uses a bidisk corona assumption. The scalar argument uses one universal Schur function and one application of Garnett–Nicolau. The vector argument uses Pisier's interpolation inequality for Hardy space quotients. [Lemma 36.4.2(v)](#part-uniform-interpolating-products-for-disk-observations-two-limitations) records two limitations, including an obstruction to the corresponding matrix factorization.

<a id="part-uniform-interpolating-products-for-disk-observations-statements"></a>

#### (i) Statements

Write $A_1=A(\mathbb D)$. Use Euclidean norms on vectors and the induced operator norms on matrices. For $0<\eta\le1$, let $\mathcal I_\eta$ consist of unimodular constants and **finite** Blaschke products with simple zeros and

$$
\inf_{a\in Z(B)}(1-|a|^2)|B'(a)|
  =\inf_{a\in Z(B)}\prod_{b\in Z(B),\ b\ne a}
                     \left|\frac{a-b}{1-\bar b a}\right|\ge\eta .
$$

 There are absolute constants $\eta>0,\ C,C_1<\infty$ with the following properties.

1. For every $f\in A_1,\ \|f\|_\infty\le1$ and every $\epsilon>0$, there is a finite sum with

   <a id="equation-uniform-interpolating-products-for-disk-observations-of-statements"></a>

   $$
   \left\|f-\sum_i c_iB_i\right\|_\infty<\epsilon,\qquad
     B_i\in\mathcal I_\eta,\qquad \sum_i|c_i|\le C .
   \tag{36.4.11}
   $$

2. For every finite $n$, every $H=(h_1,\ldots,h_n)^t\in A_1^n$ with $\sup_z|H(z)|\le1$, and every $\epsilon>0$, there are $B_i\in\mathcal I_\eta$, a constant matrix $V$ and a constant vector $b$ with

   <a id="equation-uniform-interpolating-products-for-disk-observations-of-statements-2"></a>

   $$
   \left\|H-V\operatorname{diag}(B_1,\ldots,B_N)b\right\|_\infty<\epsilon,
               \qquad \|V\|\,|b|\le C C_1 .
   \tag{36.4.12}
   $$

3. For every bounded linear or conjugate-linear $T:A_1\to\mathcal Y$ to a complex Hilbert space and every such $H$,

   <a id="equation-uniform-interpolating-products-for-disk-observations-of-statements-3"></a>

   $$
   \left(\sum_{j=1}^n\|T h_j\|_{\mathcal Y}^2\right)^{1/2}
           \le C C_1\sup_{B\in\mathcal I_\eta}\|T B\|_{\mathcal Y}.
   \tag{36.4.13}
   $$

The constants precede the tolerance, dimension, symbols and test. We give no uniform bound on the number of terms or the degrees. For a bounded holomorphic Schur function or column the first two conclusions hold on any compact subset of the open disk, by first dilating. We do not claim uniform approximation of arbitrary $H^\infty$ functions on the whole disk by disk algebra functions. The third assertion passes to bounded holomorphic columns whenever the individual tests are defined there and are continuous under radial dilation at the functions tested.

<a id="part-uniform-interpolating-products-for-disk-observations-one-universal-function-and-a-fixed-finite-approximation"></a>

#### (ii) One universal function and a fixed finite approximation

We first construct a Schur function $U$ such that every $f/2$, with $f$ Schur, is a compact-open limit of $U\circ\phi$ for disk automorphisms $\phi$. The Schur ball is compact metrizable for compact-open convergence by normal families. Choose a sequence $f_l$ in it with every point a subsequential limit, for example by concatenating finer finite nets. Let $E_l$ be the first $l$ points of a fixed countable dense sequence of distinct disk points. At the nodes $\phi_l(z)$, $z\in E_l$, prescribe the values $w_z=f_l(z)/2$, with a separate automorphism for each $l$.

For nodes $\lambda_i$ and prescribed $w_i$, use the normalized Pick matrix

$$
P_{ij}=(1-w_i\bar w_j)
       \frac{\sqrt{1-|\lambda_i|^2}\sqrt{1-|\lambda_j|^2}}
                        {1-\lambda_i\bar\lambda_j}.
$$

 On a single block before applying the automorphism, the matrix dominates $3/4$ of the normalized Szegő Gram matrix. This follows by applying the contraction of multiplication by $f_l$ on $H^2$ to the adjoint kernel relations. The Gram matrix is strictly positive because polynomials interpolate finitely many distinct nodes. The automorphism changes this block only by diagonal unitary conjugation, by the formula for $1-\phi(z)\overline{\phi(t)}$. After finitely many blocks have been placed, move the next block toward the circle, for instance by $\phi(z)=(a+z)/(1+az)$, $a\uparrow1$. All cross entries with the previous finitely many nodes tend to zero. Thus one can preserve distinctness and strict positivity of the whole finite matrix, since both diagonal blocks have fixed positive least eigenvalues at this step. No uniform lower bound in the number of blocks is needed.

For clarity, finite Pick sufficiency here follows by taking vectors $u_i$ with Gram matrix $(1-w_i\bar w_j)/(1-\lambda_i\bar\lambda_j)$, using the inner product linear in the first entry. The correspondence $(1,\lambda_i u_i)\mapsto(w_i,u_i)$ preserves the Gram matrix, so extends to a unitary on the same finite-dimensional space. With blocks $A,B,C,D$ its function $A+zB(I-zD)^{-1}C$ interpolates and is Schur, by applying the unitary to $(1,z(I-zD)^{-1}C)$. Normal families applied to the successively larger finite problems give a single $U$ satisfying all prescriptions. Along a subsequence with $f_l\to f$, every compact-open cluster point of $U\circ\phi_l$ agrees with $f/2$ on the dense sequence, as required.

Use the theorem of J. Garnett and A. Nicolau, *Interpolating Blaschke products generate $H^\infty$*, Pacific J. Math. 173 (1996), 501–510, statement on p. 501 [[18]](../references.md#ref-garnett-nicolau). Fix **once** a finite approximation

$$
\left\|U-\sum_{i=1}^{k} c_i I_i\right\|_\infty<1/16
$$

 by interpolating Blaschke products, possibly infinite. Put $L=\sum_i|c_i|>0$ and let $\eta>0$ be their minimum separation, with value one for constants. This use of the closed span theorem asks for no quantitative dependence on its input.

Let $f$ be in the disk algebra unit ball. Choose $r<1$ with $\|f-f(r\,\cdot)\|_\infty<1/16$. Next choose an automorphism $\phi$ with

$$
\|f(r\,\cdot)-2U(\phi(r\,\cdot))\|_\infty<1/16 .
$$

 Substituting the fixed approximation of $U$ costs less than $1/8$. For each $i$, approximate $I_i$ by a finite partial product on the compact $\phi(r\overline{\mathbb D})$, including its constant phase. Composing that partial product with $\phi$ gives a finite product $D_i$ of separation at least $\eta$, since deletion of zeros increases the defining products of distances and automorphisms preserve those distances. Finally

$$
D_i(rz)=\int_{\mathbb T}D_i(\xi z)P_r(\xi)\,dm(\xi),
                     \qquad |z|\le1 ,
$$

 where $P_r$ is the probability Poisson kernel. This integral is a uniform limit of finite convex combinations of rotations, by norm continuity on the circle for a finite product. The rotations belong to $\mathcal I_\eta$. Choose the truncations and finite averages to cost together less than $1/8$ after weighting by $2|c_i|$ and summing. We obtain error $<1/2$ and absolute coefficient sum at most $2L$.

Repeat on the normalized disk algebra residual, stopping if it vanishes. After $j$ steps the error is at most $2^{-j}$ and the coefficient sum is bounded by $2L\sum_{k\ge0}2^{-k}=4L$. This proves [(36.4.11)](#equation-uniform-interpolating-products-for-disk-observations-of-statements) with $C=4L$. In particular there was no assertion about preservation of innerness under compact-open limits. The radial choice came before the truncation and before the norm-continuous rotation averages.

<a id="part-uniform-interpolating-products-for-disk-observations-a-bounded-scalar-function-for-each-sign-vector"></a>

#### (iii) A bounded scalar function for each sign vector

For the uniform sign space $\Omega=\{-1,1\}^n$ let $\varepsilon_j$ denote its coordinate functions and $\mathbb E$ its average. Every $H^\infty$ Schur column $H$ of length $n$ has a representation

<a id="equation-uniform-interpolating-products-for-disk-observations-of-a-bounded-scalar-function-for-each"></a>

$$
h_j=\mathbb E_\omega\,\varepsilon_j(\omega)g_\omega,
      \qquad g_\omega\in H^\infty,\quad \max_\omega\|g_\omega\|_\infty\le C_1 .
\tag{36.4.14}
$$

 The functions $g_\omega$ need not be the signed sums of the $h_j$.

Use the complex bilinear boundary pairing with normalized Haar measure. For a finite-dimensional space $E$ write $Q(E)=L^1(\mathbb T;E)/H^1_0(\mathbb T;E)$, where $H^1_0$ has only strictly positive Fourier frequencies. Its dual is $H^\infty(E^*)$, by testing the annihilator on monomials. The result needed from G. Pisier, *A simple proof of a theorem of Jean Bourgain*, arXiv:math/9201228, Propositions 1–2 and the corollary (4) on p. 7 [[37]](../references.md#ref-pisier) is

<a id="equation-uniform-interpolating-products-for-disk-observations-of-a-bounded-scalar-function-for-each-2"></a>

$$
\|\Phi\|_{Q(L^{4/3}(\Omega))}
       \le K_0\|\Phi\|_{Q(L^1(\Omega))}^{1/2}
               \|\Phi\|_{Q(L^2(\Omega))}^{1/2} .
\tag{36.4.15}
$$

 Indeed his $L^1/H^1$ version transfers by multiplication by $\bar\zeta$ on the circle, taking $H^1_0$ onto $H^1$. Restricting to finitely many coordinates uses the contractive coordinate projection. Replacing counting measure by the uniform probability rescales the two sides identically, since $3/4=(1+1/2)/2$. The constant $K_0$ is absolute.

For $\varphi=(\varphi_1,\ldots,\varphi_n)\in Q(\ell_2^n)$ put $\Phi_\omega=\sum_j\varepsilon_j(\omega)\varphi_j$, with operations in the quotients. We have

$$
Z:=\|\varphi\|_{Q(\ell_2^n)}=\|\Phi\|_{Q(L^2(\Omega))},\qquad
  K:=\mathbb E_\omega\|\Phi_\omega\|_{Q(\mathbb C)}
      =\|\Phi\|_{Q(L^1(\Omega))}.
$$

 The first equality uses the isometric sign embedding and its contractive left inverse given by sign coefficients. Both preserve the analytic subspaces. The second follows from independent choices of representatives at finitely many signs.

For any Schur column $H$, the analytic function $\sum_j\varepsilon_j h_j$ has $H^\infty(L^4(\Omega))$ norm at most $3^{1/4}$, by the fourth moment bound $\mathbb E|\sum\varepsilon_j a_j|^4\le3(\sum|a_j|^2)^2$. Thus orthogonality of the signs, quotient duality and [(36.4.15)](#equation-uniform-interpolating-products-for-disk-observations-of-a-bounded-scalar-function-for-each-2) give

$$
\left|\sum_j\langle\varphi_j,h_j\rangle\right|
        \le 3^{1/4}K_0\sqrt{K Z}.
$$

 Taking the supremum over $H$ gives $Z\le C_1 K$, with $C_1=\sqrt3\,K_0^2$, also valid at $Z=0$.

The image of $\prod_{\omega\in\Omega} C_1\,\operatorname{Ball}(H^\infty)$ by the signs map in [(36.4.14)](#equation-uniform-interpolating-products-for-disk-observations-of-a-bounded-scalar-function-for-each) is weak-star compact, convex and balanced. For a functional $\varphi$ in the indicated predual its support function is $C_1 K$, by choosing the scalar functions independently. The preceding inequality and separation show that this image contains the whole Schur column ball. This proves [(36.4.14)](#equation-uniform-interpolating-products-for-disk-observations-of-a-bounded-scalar-function-for-each).

<a id="part-uniform-interpolating-products-for-disk-observations-from-scalar-approximations-to-vector-tests"></a>

#### (iv) From scalar approximations to vector tests

Take $H\in A_1^n$ in the Schur ball. In [(36.4.14)](#equation-uniform-interpolating-products-for-disk-observations-of-a-bounded-scalar-function-for-each) dilate all $g_\omega$ by the same $r<1$, chosen to make $\|H-H(r\,\cdot)\|_\infty<\epsilon/2$. Apply [(36.4.11)](#equation-uniform-interpolating-products-for-disk-observations-of-statements) to each $g_\omega(r\,\cdot)/C_1$. Restoring $C_1$, take scalar errors $<\epsilon/2$ and coefficient sums at most $C C_1$ for each sign. The Euclidean error in taking the sign coefficients is at most the root mean square of the scalar errors by Bessel's inequality at each disk point. Thus the total vector norm error is $<\epsilon$.

Divide these scalar sums by $C C_1$ and absorb phases into the products. Each resulting sum is a convex average of products in $\mathcal I_\eta$, using a zero entry for leftover mass. Replace a zero entry by equal masses on $1,-1$. Denote the joint probabilities of sign and term by $p_i$, their products by $B_i$, and the sign vector of term $i$ by $e_i$. Then $\sum_i p_i e_i e_i^*=I_n$. Take $b_i=\sqrt{p_i}$ and the $i$-th column of $V$ equal to $C C_1\sqrt{p_i}\,e_i$. This proves [(36.4.12)](#equation-uniform-interpolating-products-for-disk-observations-of-statements-2).

Apply $T$ componentwise to the approximant. In the conjugate-linear case conjugate the constant coefficients. The resulting Hilbert array has norm at most

$$
\|V\|\left(\sum_i |b_i|^2\|T B_i\|^2\right)^{1/2}.
$$

 For each fixed $n,T$, let the uniform approximation error tend to zero. The output error tends to zero, even using the crude $\sqrt n\,\|T\|\epsilon$ bound in **this individual limit**. This proves [(36.4.13)](#equation-uniform-interpolating-products-for-disk-observations-of-statements-3) with constants independent of both $n$ and $T$. Alternatively, [(36.4.13)](#equation-uniform-interpolating-products-for-disk-observations-of-statements-3) alone follows from [(36.4.11)](#equation-uniform-interpolating-products-for-disk-observations-of-statements) and Bourgain's 2-summing theorem for disk algebra maps into Hilbert space, stated on p. 2 of the same Pisier paper. The weak 2-norm of $(h_j)$ is its uniform Euclidean norm by scalar duality.

For an example of the scope of the reduction, use the Hilbert space of [Proposition 36.3.7(i)](#part-product-kernels-for-bounded-words-and-statement) and a fixed test vector $y$. Let $q$ be a scalar bidisk algebra contraction, and take any fixed conditional probabilities over disk points $\xi$ at the physical point $u$. The map

$$
T f(u,\xi)=M_{f(q)}^* y(u)-\overline{f(\xi)}\,y(u)
$$

 is bounded conjugate-linear from $A_1$ into the joint second-norm space. Its norm is at most $2\|y\|$. Thus vanishing error uniformly over $\mathcal I_\eta$ implies vanishing summed squared error for all disk algebra Schur columns, with the same $q,y$ and law in every component. Additional uniform suprema over these common data can be taken **after** [(36.4.13)](#equation-uniform-interpolating-products-for-disk-observations-of-statements-3).

For the absolutely continuous physical law of [Proposition 36.3.7](#proposition-product-kernels-for-bounded-words-and-all-adjoint-translates) this example extends to $H^\infty$ whenever $|q(0,0)|<1$ and the sampled points are interior. Indeed on $\{|q|=1\}\subset\mathbb T^2$ the pushforward by $q$ of restricted product Haar is dominated by $P_{q(0,0)}dm$. For a nonnegative continuous circle function $v$, write $V$ for its Poisson extension. The integral of $v(q)$ on that set is bounded by the integral of $V(q)$ on the whole torus, which is $V(q(0,0))$ by separate harmonicity and the mean formula. This proves the domination and includes every nonconstant monomial. Thus $f(rq)$ has an almost everywhere limit for product Haar by the radial limit theorem on the circle and ordinary continuity at interior points. It is the boundary representative of $f(q)$, by bounded convergence of the Fourier coefficients and compact-open convergence of the analytic functions. Multipliers and their compressed adjoints converge strongly on each fixed vector by bounded convergence for the physical law. Sampled values converge at all interior points. The condition on $q(0,0)$ excludes constant unimodular substitutions, for which the radial limit of an arbitrary $H^\infty$ function at the single prescribed boundary point need not exist.

<a id="part-uniform-interpolating-products-for-disk-observations-two-limitations"></a>

#### (v) Two limitations

**Absolute sums of constant vector coefficients.** For $H=(z,z^2,\ldots,z^n)^t/\sqrt n$ we have $\|H\|_{H^2}=1$ and $\|H\|_\infty=1$. If $\sum_i v_i B_i$ with constant vectors and scalar Schur functions approximates $H$ within $\epsilon$ uniformly, pairing with $H$ in vector $H^2$ gives $1-\epsilon\le\sum_i|v_i|/\sqrt n$ by Bessel on the first $n$ positive frequencies of $B_i$. The operator norm in [(36.4.12)](#equation-uniform-interpolating-products-for-disk-observations-of-statements-2) matters.

**Full matrix factorizations.** A dimension-free replacement of $b$ by a matrix $W$ with $\|V\|\|W\|$ uniformly bounded fails already for square polynomial Schur matrices. For a given $d$ list all signed permutation matrices $P_j$ of size $d$, numbering $k=2^d d!$. At the $k$-th roots of unity $\gamma_j$ use the polynomials

$$
s_j(z)=k^{-1}\sum_{l=0}^{k-1}(\bar\gamma_j z)^l,\qquad
      G(z)=\sum_j s_j(z)^2 P_j .
$$

 The Fourier isometry as in [Lemma 36.3.6(ii)](#part-an-obstruction-for-observations-chosen-at-the-scales-and-the-test-laws) gives $\sum_j|s_j(z)|^2\le1$ on the disk, and $G(\gamma_j)=P_j$. If $V\operatorname{diag}(B_i)W$ approximates $G$ within $\epsilon<1$, write $v_i$ for the columns of $V$ and $w_i^*$ for the rows of $W$. Pair at each root with $P_j$ by the trace to obtain

$$
(1-\epsilon)d\le\sum_i |w_i^*P_j^* v_i| .
$$

 This holds even for bounded holomorphic scalar Schur factors by taking a radial limit in the inequality for $G(r\gamma_j)$. For a uniform signed permutation $P$, averaging signs and then permutations gives $\mathbb E|w_i^*P^*v_i|^2=|w_i|^2|v_i|^2/d$. It follows that

$$
(1-\epsilon)d
      \le d^{-1/2}\|V\|_{\rm HS}\|W\|_{\rm HS}
      \le \sqrt d\,\|V\|\|W\|.
$$

 The order $\sqrt d$ is attainable for every $d$ by applying [(36.4.12)](#equation-uniform-interpolating-products-for-disk-observations-of-statements-2) separately to the $d$ columns within $\epsilon/\sqrt d$ each, taking $|b_j|=1$ and $\|V_j\|\le C C_1$ as in [Lemma 36.4.2(iv)](#part-uniform-interpolating-products-for-disk-observations-from-scalar-approximations-to-vector-tests). Concatenate the $V_j$ horizontally and take $W$ block diagonal with the $b_j$ as columns on disjoint blocks. The operator norm error is below $\epsilon$ by the Hilbert–Schmidt bound and $\|V\|\|W\|\le C C_1\sqrt d$. This loss concerns the single diagonal factorization. It does not rule out other matrix arguments.

The first remaining test for the disk substitution application is a uniform bound on the scalar error for every $B\in\mathcal I_\eta$, including products of unbounded degree. The reduction does not supply that bound or permit arbitrary changes of the observation with the sampled center. It gives no conclusion on strictness or unrestricted approximation by itself.

<a id="lemma-gram-bounds-for-packed-vector-kernels"></a>

### Lemma 36.4.3. Gram bounds for packed vector kernels

This result concerns a disk lemma independent of any corona hypothesis. The question arises when synthesizing the indexed kernels of [Proposition 36.4.1(ii)](#part-damped-analytic-peaks-and-a-dichotomy-reading-the-dichotomy)–[Proposition 36.4.1(iv)](#part-damped-analytic-peaks-and-a-dichotomy-two-low-slots). The packing used here counts each index separately with its full scalar mass. The argument gives a norm bound also after retaining only pairs at pseudohyperbolic distance at least a fixed $r<1$.

<a id="part-gram-bounds-for-packed-vector-kernels-data-and-enlarged-intervals"></a>

#### (i) Data and enlarged intervals

Use normalized arc length $dm$ on $\mathbb T$, angles in turns and circular distance $d$. Use the inner product linear in the first entry. Take any finite list $b_i\in\mathbb D$, with angles $\theta_i$ (arbitrary at zero), and unit vectors $v_i$ in a common Hilbert space $E$ of arbitrary dimension. Write

$$
u_i=1-|b_i|^2,\qquad k_i(z)=\frac{\sqrt{u_i}}{1-\bar b_i z},\qquad
 G_{ij}=\langle k_j v_j,k_i v_i\rangle_{H^2(E)}
      =\frac{\sqrt{u_i u_j}\langle v_j,v_i\rangle}{1-\bar b_j b_i}.
$$

 For an arc $Q$, put $T(Q)=\{i:\theta_i\in Q,\ u_i\le |Q|\}$. Assume

<a id="equation-gram-bounds-for-packed-vector-kernels-data-and-enlarged-intervals"></a>

$$
\sum_{i\in T(Q)} u_i\le D |Q|
\tag{36.4.16}
$$

 including the full circle. Using $1-|b_i|$ as depth and mass instead gives equivalent bounds up to absolute constants by enlarging arcs. Take $D\ge1$. Set

<a id="equation-gram-bounds-for-packed-vector-kernels-data-and-enlarged-intervals-2"></a>

$$
\rho_{ij}=\left|\frac{b_i-b_j}{1-\bar b_j b_i}\right|,\quad
 \mathcal F_r=\{(i,j):i\ne j,\ \rho_{ij}\ge r\},\qquad
 \epsilon_r^2=\sup_i \sum_{j:(i,j)\in\mathcal F_r}|G_{ij}|^2 ,
                  \qquad 0\le r<1 .
\tag{36.4.17}
$$

 The constants below are uniform in every list and dimension, at fixed $D,r$ and fixed smoothness constants in [Lemma 36.4.3(ii)](#part-gram-bounds-for-packed-vector-kernels-smooth-probability-bumps-on-the-enlarged-intervals).

For later use,

$$
|1-\bar b_j b_i|\asymp u_i+u_j+d(\theta_i,\theta_j).
$$

 Indeed the radial defect $1-|b_i b_j|$ is comparable to $u_i+u_j$. If both moduli exceed $1/2$ use the cosine identity, and otherwise the radial defect bounds the angle up to an absolute factor. Each row and column contains at most $C_{D,r}$ pairs outside $\mathcal F_r$. To see this, for $\rho_{ij}<r$,

$$
1-r^2<1-\rho_{ij}^2=\frac{u_i u_j}{|1-\bar b_j b_i|^2}.
$$

 Hence $u_i\asymp_r u_j$ and $d(\theta_i,\theta_j)\le C_r u_i$. Apply [(36.4.16)](#equation-gram-bounds-for-packed-vector-kernels-data-and-enlarged-intervals) on a suitable arc about $\theta_i$, or on the whole circle if that arc is too long. Include the diagonal separately. This argument allows repeated points.

Fix $L\ge2$. In [Lemma 36.4.3(i)](#part-gram-bounds-for-packed-vector-kernels-data-and-enlarged-intervals)–[Lemma 36.4.3(ii)](#part-gram-bounds-for-packed-vector-kernels-smooth-probability-bumps-on-the-enlarged-intervals) use only indices with $L u_i\le1$, or any subset of these. Give each of them an arbitrary arc $I_i\ni\theta_i$ with $|I_i|=L u_i$. Choose a containing dyadic arc $J_i$ with

$$
L u_i\le |J_i|\le 6 L u_i
$$

 from one of three fixed dyadic grids on the circle. For example translate the ordinary grid by $0,1/3,2/3$. At a proper dyadic length $h$ the combined endpoints have spacing $h/3$, so one can use the smallest dyadic length strictly greater than $3|I_i|$, or the whole circle. Work separately on each grid.

Write $P_i v=\langle v,v_i\rangle v_i$ and $B_J=\sum_{i:J_i=J}u_i P_i$ within the grid. For every dyadic $Q$ one has, with inclusion allowing equality,

<a id="equation-gram-bounds-for-packed-vector-kernels-data-and-enlarged-intervals-3"></a>

$$
\sum_{J\subset Q}\operatorname{tr} B_J\le D|Q|,\qquad
 \left\|\sum_{J\subset Q}B_J\right\|\le \alpha |Q|,
 \qquad \alpha=C_{D,r}(L^{-1}+L\epsilon_r^2)^{1/2}.
\tag{36.4.18}
$$

 The trace bound follows from [(36.4.16)](#equation-gram-bounds-for-packed-vector-kernels-data-and-enlarged-intervals). For the second bound put

$$
W_Q(t)=\sum_{i:J_i\subset Q}\frac{u_i}{|J_i|}\mathbf1_{J_i}(t)P_i .
$$

 Expand $\int_Q\operatorname{tr}(W_Q^2)\,dm$. Orient intersecting pairs so $u_j\le u_i$, paying at most a factor two. Each contribution is at most

$$
\frac{u_j}{L}|\langle v_i,v_j\rangle|^2.
$$

 For pairs outside $\mathcal F_r$ their bounded number gives a total at most $C_{D,r}L^{-1}\sum_{i:J_i\subset Q}u_i$. For the remaining pairs, $d(\theta_i,\theta_j)\le12 L u_i$, so each contribution is at most $C L u_i |G_{ij}|^2$. Thus

$$
\int_Q\operatorname{tr}(W_Q^2)\,dm
           \le C_{D,r}(L^{-1}+L\epsilon_r^2)|Q|.
$$

 Use $\int_Q W_Q\,dm=\sum_{J\subset Q}B_J$, Cauchy–Schwarz and the bound of the operator norm by the Hilbert–Schmidt norm. This proves [(36.4.18)](#equation-gram-bounds-for-packed-vector-kernels-data-and-enlarged-intervals-3).

<a id="part-gram-bounds-for-packed-vector-kernels-smooth-probability-bumps-on-the-enlarged-intervals"></a>

#### (ii) Smooth probability bumps on the enlarged intervals

On each $I_i$ take any nonnegative $C^1$ function $q_i$ on the circle, supported in $I_i$, with

$$
\int q_i\,dm=1,\qquad
      \|q_i\|_\infty\le C_0/|I_i|,\qquad
      \|q_i'\|_\infty\le C_0/|I_i|^2.
$$

 The functions can differ even on equal arcs. For $f\in L^2(\mathbb T;E)$ define

$$
(\mathcal B_L f)_i=\sqrt{u_i}\left\langle\int q_i f\,dm,v_i\right\rangle ,
$$

 with zero for omitted indices. Then

<a id="equation-gram-bounds-for-packed-vector-kernels-smooth-probability-bumps-on-the-enlarged"></a>

$$
\boxed{\displaystyle
     \|\mathcal B_L\|_{L^2(E)\to\ell^2}
        \le C_{D,r,C_0}(L^{-1}+L\epsilon_r^2)^{1/8}.}
\tag{36.4.19}
$$

 In particular, along tests with [(36.4.16)](#equation-gram-bounds-for-packed-vector-kernels-data-and-enlarged-intervals) uniform and $\epsilon_r\to0$ for the one fixed $r<1$,

<a id="equation-gram-bounds-for-packed-vector-kernels-smooth-probability-bumps-on-the-enlarged-2"></a>

$$
\lim_{L\to\infty}\limsup_{\rm tests}
             \sup_{I_i,q_i}\|\mathcal B_L\|=0.
\tag{36.4.20}
$$

 The limit over tests is taken first. The adjoint estimate for sums of $\sqrt{u_i}q_i v_i$ has the same norm. The bounds still hold for comparable lengths with constants depending on the comparison bounds, provided the containing dyadic arcs have lengths between $c L u_i$ and $C L u_i$ and $u_i\le |J_i|$.

We prove [(36.4.19)](#equation-gram-bounds-for-packed-vector-kernels-smooth-probability-bumps-on-the-enlarged) for one grid. Let $f_J$ be the mean on $J$. For $0<\eta\le1$ mark the whole circle and stop from a marked $J$ at the first proper descendants $K$ with $\|f_K-f_J\|>\eta\|f_J\|$. Work to the maximum depth needed for the finite data. Orthogonality of stopped martingale differences gives

$$
\sum_{J\ {\rm marked}}|J|\|f_J\|^2\le C\eta^{-2}\|f\|_2^2 .
$$

 Indeed each new mean is bounded by $(1+\eta^{-1})$ times the jump, and the jump squares weighted by child lengths sum to at most $\|f\|_2^2$. For the latter inequality one can complete each stopping partition by the remaining intervals at maximum depth, include their nonnegative jump costs and telescope the squared means. Keep the initial mean as a separate term.

On $J$ let $K$ be its last marked ancestor, possibly itself. Replacing $f_J$ by $f_K$ in the sum of the quadratic forms costs at most $C\alpha\eta^{-2}\|f\|_2^2$ for the resulting constant parts by [(36.4.18)](#equation-gram-bounds-for-packed-vector-kernels-data-and-enlarged-intervals-3). For the errors use $\|f_J-f_K\|\le\eta\|f_K\|\le\eta\inf_J M\|f\|$, where $M$ is the uncentered arc maximal operator. The trace estimate of [(36.4.18)](#equation-gram-bounds-for-packed-vector-kernels-data-and-enlarged-intervals-3) bounds the summed error squares by $C D\eta^2\|f\|_2^2$. In detail, for each level bound the sum of traces over intervals with infimum above that level by $D$ times the lengths of the maximal such intervals. Integrate the levels for the square and apply the scalar $L^2$ maximal inequality. Therefore

<a id="equation-gram-bounds-for-packed-vector-kernels-smooth-probability-bumps-on-the-enlarged-3"></a>

$$
\sum_J\langle B_J f_J,f_J\rangle
       \le C(\alpha\eta^{-2}+D\eta^2)\|f\|_2^2.
\tag{36.4.21}
$$

 If $\alpha\le1$, take $\eta=\alpha^{1/4}$. For $\alpha>1$ the same trace argument using $\|f_J\|\le\inf_J M\|f\|$ suffices.

It remains to estimate the differences of bump averages from $f_J$. Let $\Delta_n f$ be the dyadic difference from generation $n$ to $n+1$, and $h(J)$ the generation of $J$. For $n=h(J)+k$ with $k\ge0$, write $q_{i,n}$ for the function of its generation-$n$ means on $J$, when $J_i=J$. The difference $q_i-q_{i,n}$ is bounded on $J$ by $C C_0 2^{-k}/|J|$, since $|J|\le6|I_i|$. Integrals against $\Delta_n f$ on $J$ annihilate $q_{i,n}$. By Minkowski and [(36.4.18)](#equation-gram-bounds-for-packed-vector-kernels-data-and-enlarged-intervals-3),

$$
\begin{aligned}
 \left(\sum_{i:J_i=J}u_i
   \left|\left\langle\int_J q_i\Delta_n f\,dm,v_i\right\rangle\right|^2
                                               \right)^{1/2}
 &\le \frac{C C_0 2^{-k}}{|J|}
       \int_J\left(\sum_{i:J_i=J}u_i|\langle\Delta_n f,v_i\rangle|^2
                                              \right)^{1/2}dm\\
 &\le C C_0 2^{-k}\sqrt{\alpha}\,\|\Delta_n f\|_{L^2(J)} .
 \end{aligned}
$$

 Summing squares over $J$ at fixed $k$ uses each dyadic difference at most once at each point. Sum the norms over $k$ by the geometric series. This bounds the norm of the difference array by $C C_0\sqrt{\alpha}\|f\|_2$, using dyadic convergence in $L^2$. Combine with [(36.4.21)](#equation-gram-bounds-for-packed-vector-kernels-smooth-probability-bumps-on-the-enlarged-3) for $\alpha\le1$. When $\alpha>1$, use $\|\int q_i f\,dm\|\le C C_0\inf_{J_i} M\|f\|$ and the trace bound directly. This gives a norm bound $C_{D,C_0}\alpha^{1/4}$ throughout, proving [(36.4.19)](#equation-gram-bounds-for-packed-vector-kernels-smooth-probability-bumps-on-the-enlarged) after summing the three grids.

The restriction $L u_i\le1$ matters. Capping the length by one and retaining all indices with arbitrary probability bumps would fail even for one node at zero and constant $f=v_i$.

<a id="part-gram-bounds-for-packed-vector-kernels-gram-theorem-and-one-sided-subtraction"></a>

#### (iii) Gram theorem and one-sided subtraction

Under [(36.4.16)](#equation-gram-bounds-for-packed-vector-kernels-data-and-enlarged-intervals)–[(36.4.17)](#equation-gram-bounds-for-packed-vector-kernels-data-and-enlarged-intervals-2), the matrix $G^{(r)}=(\mathbf1_{\mathcal F_r}(i,j)G_{ij})_{ij}$ satisfies

<a id="equation-gram-bounds-for-packed-vector-kernels-gram-theorem-and-one-sided-subtraction"></a>

$$
\boxed{\displaystyle
     \|G^{(r)}\|_{\ell^2\to\ell^2}
       \le C_{D,r}\left\{ L\epsilon_r^{2/3}
                   +(L^{-1}+L\epsilon_r^2)^{1/8}\right\}
                       \qquad (L\ge2).}
\tag{36.4.22}
$$

 Consequently $\epsilon_r\to0$ implies $\|G^{(r)}\|\to0$, taking limits as in [(36.4.20)](#equation-gram-bounds-for-packed-vector-kernels-smooth-probability-bumps-on-the-enlarged-2). For $0<\epsilon_r\le1/4$, choosing $L=\epsilon_r^{-1/2}$ gives the bound $C_{D,r}\epsilon_r^{1/16}$. At $r=0$ this proves

<a id="equation-gram-bounds-for-packed-vector-kernels-gram-theorem-and-one-sided-subtraction-2"></a>

$$
\sup_i\sum_{j\ne i}|G_{ij}|^2\longrightarrow0
        \quad\Longrightarrow\quad \|G-I\|\longrightarrow0 .
\tag{36.4.23}
$$

 The reverse implication follows by testing unit coordinate vectors.

Write $S c=\sum_i c_i k_i v_i$. Then $G=S^* S$, and $\|S\|\le C\sqrt D$. Indeed $\|S^* f\|^2\le\sum_i u_i\|f(b_i)\|^2$. The Poisson estimate gives $\|f(b_i)\|\le C\inf_{Q_i}M\|f\|$ on the arc $Q_i$ of length $u_i$ centered at $\theta_i$, by concentric doublings. At each level the arcs with this infimum above the level lie in the open maximal superlevel set. Each associated node is in the tent over one component of that set. Use [(36.4.16)](#equation-gram-bounds-for-packed-vector-kernels-data-and-enlarged-intervals), integrate the levels for the square and apply the scalar maximal theorem. This proves the claimed bound by duality.

For $L u_i\le1$ choose $I_i$ of length $L u_i$ centered at $\theta_i$ and a smooth scaled bump as in [Lemma 36.4.3(ii)](#part-gram-bounds-for-packed-vector-kernels-smooth-probability-bumps-on-the-enlarged-intervals), also with $\|q_i''\|_\infty\le C/|I_i|^3$ for an absolute constant. Use

$$
G=\mathcal B_L S+R .
$$

 The term $\mathcal B_L S$ is bounded in norm by $C_{D,r}(L^{-1}+L\epsilon_r^2)^{1/8}$. Retaining only $\mathcal F_r$ costs a bounded factor here. By [Lemma 36.4.3(i)](#part-gram-bounds-for-packed-vector-kernels-data-and-enlarged-intervals) the complement has at most $C_{D,r}$ entries per row and column. On this complement apply the Schur bound using the operator norm as the entrywise bound, then subtract.

For $s_{ij}=\max(u_i,u_j)$, $d_{ij}=d(\theta_i,\theta_j)$, the remainder has the pointwise bound

<a id="equation-gram-bounds-for-packed-vector-kernels-gram-theorem-and-one-sided-subtraction-3"></a>

$$
|R_{ij}|\le CL\sqrt{u_i u_j}\,
          \frac{s_{ij}}{(s_{ij}+d_{ij})^2}
                     |\langle v_j,v_i\rangle| .
\tag{36.4.24}
$$

 In a retained bump row, compare $(1-\bar b_j b_i)^{-1}$ with the $q_i$-average of $(1-\bar b_j t)^{-1}$ on the circle. If $d_{ij}+u_j\ge C'|I_i|$ for a sufficiently large absolute $C'$, both denominators are comparable to $s_{ij}+d_{ij}$ on the support. The difference is bounded by $C|I_i|/(s_{ij}+d_{ij})^2$, using $|t-b_i|\le C|I_i|$. Otherwise $s_{ij}+d_{ij}\le C''|I_i|$. The averaged term has norm at most $C/|I_i|$, by expansion in powers of $t$ and $\sum_{n\ge0}|\widehat q_i(-n)|\le C/|I_i|$. The latter bound follows from $|\widehat q_i(n)|\le1$ and two integrations by parts giving $C/(|n||I_i|)^2$ for $n\ne0$. Thus the difference is at most $C/(s_{ij}+d_{ij})$, enough for [(36.4.24)](#equation-gram-bounds-for-packed-vector-kernels-gram-theorem-and-one-sided-subtraction-3) in this case. In an omitted row $L u_i>1$, the original kernel alone satisfies [(36.4.24)](#equation-gram-bounds-for-packed-vector-kernels-gram-theorem-and-one-sided-subtraction-3), since $s_{ij}+d_{ij}\le2L s_{ij}$.

<a id="part-gram-bounds-for-packed-vector-kernels-summing-the-remainder"></a>

#### (iv) Summing the remainder

Use the measure $\nu$ giving index $j$ mass $u_j$, and define

$$
\mathcal M_\nu h(i)=\sup_{Q:\ i\in T(Q)}
                       \frac1{|Q|}\sum_{j\in T(Q)}u_j |h_j|.
$$

 This operator is bounded on $L^{4/3}(\nu)$, with a constant depending only on $D$. For a superlevel set at height $\lambda>0$ take one witnessing arc per index there. Greedily select disjoint arcs in decreasing length. Each omitted arc lies in a triple of a selected arc at least as long, with the enlargement capped by the circle. Thus its tent is contained in the enlarged tent. By [(36.4.16)](#equation-gram-bounds-for-packed-vector-kernels-data-and-enlarged-intervals) the mass of the superlevel set is at most $3D$ times the sum of selected lengths, at most $3D\|h\|_{L^1(\nu)}/\lambda$. The $L^\infty$ bound is $D$. For the strong bound one may apply the weak estimate to the part with $|h|>\lambda/(2D)$ at height $\lambda/2$, then integrate the levels for exponent $4/3$.

The majorant in [(36.4.24)](#equation-gram-bounds-for-packed-vector-kernels-gram-theorem-and-one-sided-subtraction-3) restricted to $\mathcal F_r$ is symmetric. Bound the part with $u_j\le u_i$, then transpose. Let $a_j=|c_j|/\sqrt{u_j}$ for the coefficient vector $c$. For $k\ge0$ use the index set

$$
E_{ik}=\{j:(i,j)\in\mathcal F_r,\ u_j\le u_i,\
                                       d_{ij}\le 2^k u_i\}.
$$

 The normalized kernel formula gives

$$
\sum_{j\in E_{ik}}\frac{u_j}{u_i}|\langle v_j,v_i\rangle|^3
      \le C 2^{2k}\epsilon_r^2 ,
 \qquad
 \sum_{j\in E_{ik}}\frac{u_j}{u_i}|a_j|^{3/2}
      \le C 2^k\mathcal M_\nu(|a|^{3/2})(i).
$$

 For the first use $|\langle v_j,v_i\rangle|\le1$ and $|1-\bar b_j b_i|\le C 2^k u_i$. For the second use an arc centered at $\theta_i$ of length $\min(1, 2^{k+2}u_i)$. Hölder gives

$$
\sum_{j\in E_{ik}}\sqrt{u_j/u_i}\,|c_j|\,|\langle v_j,v_i\rangle|
 \le C\sqrt{u_i}(2^{2k}\epsilon_r^2)^{1/3}
                    (2^k\mathcal M_\nu(|a|^{3/2})(i))^{2/3}.
$$

 On $E_{i0}$ and the successive shells $E_{ik}\setminus E_{i,k-1}$ the extra multiplier in [(36.4.24)](#equation-gram-bounds-for-packed-vector-kernels-gram-theorem-and-one-sided-subtraction-3) is at most $C L2^{-2k}$. Summing costs the geometric series $\sum_{k\ge0}2^{-2k/3}$. Take the $\ell^2$ norm on the output and use

$$
\sum_i u_i[\mathcal M_\nu(|a|^{3/2})(i)]^{4/3}
            \le C_D\sum_i u_i |a_i|^2=C_D\|c\|_2^2 .
$$

 Thus the restricted remainder has norm at most $C_D L\epsilon_r^{2/3}$, including its other half by transposition of the majorant. With [Lemma 36.4.3(iii)](#part-gram-bounds-for-packed-vector-kernels-gram-theorem-and-one-sided-subtraction) this proves [(36.4.22)](#equation-gram-bounds-for-packed-vector-kernels-gram-theorem-and-one-sided-subtraction).

<a id="part-gram-bounds-for-packed-vector-kernels-checks-and-scope"></a>

#### (v) Checks and scope

All estimates are uniform over finite lists. Countable lists follow on finite submatrices by testing finitely supported coefficients and then extending by density. No positive lower bound on distances is used. The far-pair hypothesis with $r>0$ only controls the indicated portion of the matrix. Two identical points with equal directions have $\epsilon_r=0$ for $r>0$ and $\|G-I\|=1$. Even forbidding repeated points, take two distinct nodes converging to zero with a common direction.

Even with fixed scalar packing, entrywise smallness off the diagonal is insufficient. For an integer $n\ge2$ take the origin and $n$ circles indexed by $k=1,\ldots,n$. On circle $k$ take $n^{2k-1}$ equally spaced points with $u=n^{-2k}$. All directions are the same. The contribution to [(36.4.16)](#equation-gram-bounds-for-packed-vector-kernels-data-and-enlarged-intervals) from this circle, when $u\le |Q|$, is at most $|Q|/n+2n^{-2k}$. Summing the geometric tail and allowing for the origin gives a uniform $D$. Distinct points on one circle give Gram entries bounded by $C/n$ by the angular spacing, and different circles or the origin give the same bound by the ratio of the depths. Yet the off-diagonal sum of squares on the origin row is exactly $\sum_{k=1}^n n^{2k-1}n^{-2k}=1$. For any fixed $r<1$ these pairs all lie in $\mathcal F_r$ eventually.

For [Proposition 36.4.1](#proposition-damped-analytic-peaks-and-a-dichotomy-for-disk-substitutions), [(36.4.22)](#equation-gram-bounds-for-packed-vector-kernels-gram-theorem-and-one-sided-subtraction) can be used if one has [(36.4.16)](#equation-gram-bounds-for-packed-vector-kernels-data-and-enlarged-intervals) and a uniform vanishing **sum of squares per row** over the prescribed pairs for the coefficient directions in question. The weighted packing with arbitrarily small coefficients in [(36.4.4)](#equation-damped-analytic-peaks-and-a-dichotomy-for-a-bounded-analytic-row-for-packed) alone does not imply [(36.4.16)](#equation-gram-bounds-for-packed-vector-kernels-data-and-enlarged-intervals). These hypotheses require a separate argument in an application. No reduction of the whole singular space, strictness estimate or unrestricted approximation is claimed here.

<a id="proposition-normality-for-all-disk-substitutions-from-normalized-parameters"></a>

### Proposition 36.4.4. Normality for all disk substitutions from normalized parameters (conditional)

We remove the change of vector in [Proposition 36.4.1](#proposition-damped-analytic-peaks-and-a-dichotomy-for-disk-substitutions) for the normality conclusion. This includes noninner parameters. The decisive estimate is a comparison of synthesis with the adjoints of analytic rows. The part of a packet left on arcs much longer than its own depth is small by a vector packing estimate. Separation is needed only between two **spectral regions**, with bounded clusters of nearby centers allowed.

<a id="part-normality-for-all-disk-substitutions-from-abstract-statement"></a>

#### (i) Abstract statement

For each test take $H^2(W)$ on the circle, with arbitrary Hilbert coefficient space, and a bounded analytic operator $C(t):V\to W$, of norm at most one. The spaces, symbols and all finite lists may vary with the tests. Write $T_A=M_A^*$ for adjoints of analytic multipliers and $T_a$ for the scalar action, componentwise on columns as needed. In a free ultraproduct over the positive integers put

$$
K=\ker (T_C)_{\mathcal U}.
$$

 All errors below tend to zero along this ultrafilter unless another limit is specified. The space is invariant under all bounded moving scalar analytic adjoints. For every moving finite index list, take the analogous space $K^{[j]}$ using the square sum, with the same $C$ on each copy. These are ultraproducts of the sums, without any restriction on growth of the number of terms. Write

$$
\beta_b(t)=(t-b)/(1-\bar b t),\quad
      S=\operatorname{diag}(T_{\beta_{b_j}})|_{K^{[j]}} .
$$

 Assume $S$ is normal for every moving choice of centers and list. Then

<a id="equation-normality-for-all-disk-substitutions-from-normalized-abstract-statement"></a>

$$
\boxed{\quad T_a|_K\text{ is normal for every moving
                 disk algebra contraction }a.\quad}
\tag{36.4.25}
$$

 In particular its adjoint commutes with all bounded operators commuting with the action. The conclusion also holds in the indexed spaces with separate choices of $a_j$, as explained in [Proposition 36.4.4(viii)](#part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation). The only use of the analytic constraint $C$ is to describe the space by an adjoint kernel so that smallness survives synthesis and the remaining space admits derivative localization. No gap or row rank is assumed in the abstract statement.

For the bidisk, use the parent class, regular measures, singular space and notation of [Proposition 36.4.1](#proposition-damped-analytic-peaks-and-a-dichotomy-for-disk-substitutions). For any moving nonconstant disk-valued $p\in A$, if all normalized adjoints $T_{\beta_b(p)}$ act normally on the singular space for moving $b$, then so do **all** $T_{a(p)}$. In particular under $s\le1$ this holds for the scalar contractive words in the example of [Proposition 36.4.1(i)](#part-damped-analytic-peaks-and-a-dichotomy-hypotheses-and-statement) without the inner requirement. No assertion is made that every bounded bidisk function satisfies the hypothesis.

<a id="part-normality-for-all-disk-substitutions-from-the-part-with-no-detectable-interior-spectrum"></a>

#### (ii) The part with no detectable interior spectrum

Use lists with **unweighted** packing

<a id="equation-normality-for-all-disk-substitutions-from-normalized-the-part-with-no-detectable-interior"></a>

$$
\sum_{b_j\in S(I)}u_j\le D |I|,
              \qquad u_j=1-|b_j|^2,
\tag{36.4.26}
$$

 for all arcs with normalized lengths, including the whole disk, counting multiplicity. Here $S(I)$ has angular base $I$ and depth $|I|$. Constants may depend on fixed $D$. For bounded disk algebra rows $l=(l_j)$ with the supremum Euclidean norm use the maps

$$
X_l:K\to K^{[j]},\qquad x\longmapsto(T_{l_j}x)_j .
$$

 Let $K_0$ consist of inputs for which every such $X_l x$ is on $|S|=1$, for every moving packed list with any fixed bound. It is closed and invariant under scalar adjoints. It is also invariant in the corresponding sense under a whole contracting disk row $a$ of arbitrary length. Indeed for the output array, a new row $l$ acting on that whole array gives the same stack as first $X_l$ and then the row $a$ on each entry. This last operator intertwines the two normal diagonal actions, including their spectral projections. For this statement use the same definition on auxiliary amplifications, a single common list on each auxiliary space. Throughout the proof normal intertwining is applied in the ultraproduct, never as an assertion of normality on finite tests (clarifying the alternative wording in [Proposition 36.4.1(ii)](#part-damped-analytic-peaks-and-a-dichotomy-reading-the-dichotomy)).

We claim [(36.4.25)](#equation-normality-for-all-disk-substitutions-from-normalized-abstract-statement) on $K_0$. Here are the precise adaptations to [Proposition 36.4.1(iii)](#part-damped-analytic-peaks-and-a-dichotomy-a-bounded-analytic-row-for-packed-kernels)–[Proposition 36.4.1(v)](#part-damped-analytic-peaks-and-a-dichotomy-multiplication-on-the-remaining-subspace).

- For a packed list take the damped row there with unit weights. Equations [(36.4.4)](#equation-damped-analytic-peaks-and-a-dichotomy-for-a-bounded-analytic-row-for-packed)–[(36.4.6)](#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots) apply. For $G$ in [(36.4.7)](#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots-2) use any disk row acting on the identity, or the constraint $C$. For the disk row use normal intertwining on the indexed sum. For $C$ the last low slot in [(36.4.7)](#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots-2) is small in summed squares because the inverse image in [(36.4.3)](#equation-damped-analytic-peaks-and-a-dichotomy-for-reading-the-dichotomy) is in $K^{[j]}$, hence killed by the constraint. The proof of [(36.4.3)](#equation-damped-analytic-peaks-and-a-dichotomy-for-reading-the-dichotomy) uses the coisometry on the ambient shift. Thus [(36.4.8)](#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots-3) holds for unit coefficients on packed lists, for either choice of $G$.

- This gives the weighted version needed for the cone maximal estimates. Indeed take a finite list with $\sum\alpha_j u_j\delta_{b_j}$ of box constant $D$ and nonnegative losses $d_j$. Assign each point to a dyadic arc containing its argument with length $u_j\le h_j<2u_j$ (use the whole circle when necessary). Then $\sum_{I_j\subset I}\alpha_j h_j\le2D|I|$. Keep each point independently with probability $\alpha_j/(2D)$ for $D>0$. Given its retention, the expected sum of retained lengths inside its own arc is at most $2h_j$. Delete it if this sum exceeds $4h_j$. Its final probability is at least $\alpha_j/(4D)$. Maximal surviving arcs in any dyadic arc give packing at most four, including repetitions in the cost. This implies [(36.4.26)](#equation-normality-for-all-disk-substitutions-from-normalized-the-part-with-no-detectable-interior) with an absolute constant, by covering the relevant dyadic arcs for a box by a fixed enlargement since $h_j\le4(1-|b_j|)$. Hence the weighted loss $\sum\alpha_j u_j d_j$ is bounded by $4D$ times the largest unweighted packed loss. Apply this to the squared norms in [(36.4.8)](#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots-3), then use the cone selection of [Proposition 36.4.1](#proposition-damped-analytic-peaks-and-a-dichotomy-for-disk-substitutions). Only one $G$ per application is needed.

- Now [(36.4.9)](#equation-damped-analytic-peaks-and-a-dichotomy-for-multiplication-on-the-remaining-subspace) holds for disk rows. In [(36.4.10)](#equation-damped-analytic-peaks-and-a-dichotomy-for-multiplication-on-the-remaining-subspace-2) take $G$ a disk row or $C$. For $C$, the second input $T_Cx=o(1)$ has small full Green energy including its constant. The calculation [(36.1.18)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-3)–[(36.1.20)](#equation-scalar-localization-on-the-limiting-null-space-from-the-projected-derivative-to-a) uses just the multiplier $G$, the maximal comparison, and packed bounds on both inputs. It applies equally to $C:V\to W$, by Hilbert norms in the pairings. Thus $V_\theta x\in K$; the two row calculation of [Proposition 36.4.1(v)](#part-damped-analytic-peaks-and-a-dichotomy-multiplication-on-the-remaining-subspace) then gives $V_\theta x\in K_0$. This proves [(36.4.25)](#equation-normality-for-all-disk-substitutions-from-normalized-abstract-statement) on $K_0$ exactly as there.

It remains to construct a reducing subspace whose orthogonal complement is contained in $K_0$.

<a id="part-normality-for-all-disk-substitutions-from-synthesis-for-a-packed-list-and-a-fixed-spectral-radius"></a>

#### (iii) Synthesis for a packed list and a fixed spectral radius

Fix [(36.4.26)](#equation-normality-for-all-disk-substitutions-from-normalized-the-part-with-no-detectable-interior) and $0<r<1$. Use $E=\mathbf1_{\{|S|\le r\}}K^{[j]}$, meaning the range of that projection. On each copy the Wold basis for multiplication by $\beta_j=\beta_{b_j}$ is $k_j\beta_j^n$, $k_j(t)=\sqrt{u_j}/(1-\bar b_j t)$, $n\ge0$. Write $d_{j,n}(v)$ for the coefficients of a stack $v$. In particular $d_{j,0}(v)=\sqrt{u_j}v_j(b_j)$. For $v\in E$,

$$
\|(d_{j,n}(v))_j\|\le r^n\|v\|
$$

 in the ultraproduct, by shifting $n$ times. There is an ambient bound

<a id="equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and"></a>

$$
\left\|\sum_j k_j\beta_j^n e_j\right\|_{H^2(W)}
         \le C_D(n+1)^3\left(\sum_j\|e_j\|^2\right)^{1/2}.
\tag{36.4.27}
$$

 Here $e_j$ are arbitrary vectors, not necessarily orthogonal. To see it by duality take the $n$-th Taylor coefficient of

$$
\frac{\sqrt{u_j}}{1+\bar b_j s}
             f\left(\frac{b_j+s}{1+\bar b_j s}\right).
$$

 This is the $j$-th transformed Hardy function by the basis formula. On $|s|=1-1/(n+2)$ the squared prefactor equals $(1-|b'_j|^2)/(1-|s|^2)$ for the transformed point. The new depths are comparable to the old within $C(n+2)$, and $|b'_j-b_j|\le (n+2)u_j$. Thus the points in a new box come from a box enlarged by $C(n+2)^2$, with new mass at most $C(n+2)$ times the old. Apply scalar Carleson embedding componentwise, and then Cauchy on this radius. This proves even a smaller polynomial power. These arguments also apply to Hilbert-valued boundary functions by approximation.

Define a bounded map

<a id="equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-2"></a>

$$
J_r v=\sum_{n\ge0}\left(\sum_j k_j\beta_j^n
                                      d_{j,n}(v)\right)_{\mathcal U}
                   : E\to H^2(W)_{\mathcal U}.
\tag{36.4.28}
$$

 The outer series is in the ultraproduct and converges in operator norm. We never synthesize arbitrary representatives by summing their uncontrolled tails. For a common analytic contraction $A$ between coefficient spaces, in the $j$-th basis its symbol has coefficients $A_{j,k}$ from $A((b_j+s)/(1+\bar b_j s))$. The $n$-th coefficient of $T_A v_j$ is $\sum_{k\ge0}A_{j,k}^*d_{j,n+k}(v)$. Truncating the input above degree $L$ costs at most the norm of the tail, bounded in the ultraproduct by $r^{L+1}\|v\|$. Thus this formula holds there. The double series after synthesis is absolutely convergent in norm by [(36.4.27)](#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and) and $\sum_{n,k}(n+1)^3r^{n+k}<\infty$. Applying $T_A$ directly to the finite summands of [(36.4.28)](#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-2) gives the same series. In particular $T_C J_r=0$, so $J_r$ lands in $K$.

Each diagonal scalar action $D_a=\operatorname{diag}(T_{a_j})$ for disk contractions reduces to $E$, since it commutes with $S$ and hence its spectral projections. Its restriction there is normal. In fact if $c_{j,k}$ are the coefficients of $a_j((b_j+s)/(1+\bar b_j s))$, then

<a id="equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-3"></a>

$$
D_a|_E=\sum_{k\ge0}\operatorname{diag}
                         (\bar c_{j,k}) S^k|_E .
\tag{36.4.29}
$$

 For fixed truncation order $L$, the remainder factors through $S^{L+1}$ with norm cost at most $L+2$ by division on the circle. The diagonal constants and $S$ generate a commuting normal algebra. For common $a$, we have proved

<a id="equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-4"></a>

$$
T_a J_r=J_r D_a|_E.
\tag{36.4.30}
$$

<a id="part-normality-for-all-disk-substitutions-from-far-correlations-of-packet-coefficients"></a>

#### (iv) Far correlations of packet coefficients

Let $v\in E,\ \|v\|\le1$ and fix $r<r'<1$. We will use a restriction of its representatives to good indices. Put $a_j=\|v_j\|$. Omit zero components. For any sufficiently large fixed $B$, we can discard components of total squared norm at most $C_{r,r'}B^{-2}$ in the limit so that each remaining $w_j=v_j/a_j$ satisfies

<a id="equation-normality-for-all-disk-substitutions-from-normalized-far-correlations-of-packet-coefficients"></a>

$$
\max_j\|T_C w_j\|=o(1),\qquad
       \|T_{\beta_j}^n w_j\|\le B(r')^n\quad(0\le n\le N),
                     \qquad N\to\infty .
\tag{36.4.31}
$$

 Indeed discard large relative constraint errors at a slowly decreasing threshold. For each fixed $N$, the second discard costs at most $B^{-2}\sum_{n=0}^N(r/r')^{2n}$ in the limit. Increase $N$ diagonally. The good and discarded stacks both lie in $E$ by the commuting diagonal projections. Every individual moving selection of good $w_j$ has spectrum supported on $|T_{\beta_j}|\le r'$ in $K$, by [(36.4.31)](#equation-normality-for-all-disk-substitutions-from-normalized-far-correlations-of-packet-coefficients) and normality. The same is true on the indexed space for **every** reweighting of the good $w_j$ by coefficients of square sum at most one.

Choose $r'<s<1$, then $r_0<1$ large enough that $\rho(b_i,b_j)\ge r_0$ implies $|\beta_i(t)|>s$ throughout $|\beta_j(t)|\le r'$, where $\rho$ is pseudohyperbolic distance. For each fixed $n$, put $e_j=d_{j,n}(w)$ on the good indices, zero elsewhere. We claim

<a id="equation-normality-for-all-disk-substitutions-from-normalized-far-correlations-of-packet-coefficients-2"></a>

$$
\sup_i\sum_{\rho(b_i,b_j)\ge r_0}
         \frac{u_i u_j}{|1-\bar b_i b_j|^2}
                           |e_i^* e_j|^2=o(1).
\tag{36.4.32}
$$

 This is a row estimate, before summing against any scalar weights.

First take a moving good $i$. Let $x_j=T_{\beta_j}^n w_j$ and allow one further $T_{\beta_j}$ on either side of each pairing separately. For arbitrary scalar reweightings $c_j$ of square sum at most one supported on the good far indices, $y=(c_j x_j)_j$ belongs to the indexed radius $r'$ space. Its synthesis $J_{r'}y$ is on $|T_{\beta_i}|\ge s$ in $K$. Indeed $D_{\beta_i}$ on that far part is normal by [(36.4.29)](#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-3) and its modulus is at least $s$. One can see the lower bound directly by the joint continuous functional calculus: each finite Taylor truncation at $|z|\le r'$ has modulus at least $s-(r')^{L+1}/(1-r')$ at every far index, and the same inequality holds on the joint spectrum by the diagonal constant algebra and compactness of the coefficient tuples. Then use [(36.4.30)](#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-4) and normal intertwining between the two spaces. This synthesis is therefore orthogonal to $x_i$, including after the optional further shift.

The pairing of $x_i$ with the synthesized **finite** Taylor truncation of the inputs through degree $L$ tends to zero as $L\to\infty$, in the ultraproduct, uniformly over the weights. This alone would not justify an untruncated sum of the individual pairings at finite tests. We give the required truncation argument below.

For arbitrary Hardy vectors $x_i,y_j$ denote $Z_i=T_{\beta_i}$, $Z_j=T_{\beta_j}$ on the full spaces. With $D_i x=\sqrt{u_i}x(b_i)$ one has the identity

<a id="equation-normality-for-all-disk-substitutions-from-normalized-far-correlations-of-packet-coefficients-3"></a>

$$
\sqrt{u_i u_j}\,(D_i x_i)^*D_j y_j
 =\langle (I+b_i Z_i)x_i,(I+b_j Z_j)y_j\rangle
   -\langle (Z_i+\bar b_i)x_i,(Z_j+\bar b_j)y_j\rangle ,
\tag{36.4.33}
$$

 where the first argument is conjugated. Indeed for $T=T_t$, $I+b_i Z_i=u_i(I-b_iT)^{-1}$ and $T(I+b_i Z_i)=Z_i+\bar b_i I$; subtracting shifted pairings retains the ordinary constant coefficient. Use $y_j$ equal to the truncation of $x_j$ through $L$ in its own basis. Then $Z_j y_j$ is the truncation of $Z_j x_j$ through $L-1$. Also $D_j y_j=e_j$ exactly. Expand the right side and divide by $1-\bar b_i b_j$. All four coefficients are bounded by one, since $|b_i-b_j|\le |1-\bar b_i b_j|$. For each term absorb its coefficients into $c_j$; the summed pairing vanishes in the successive limits just proved. The left side is independent of $L$. Taking any moving unit weights, in particular the norming weights for the row, proves [(36.4.32)](#equation-normality-for-all-disk-substitutions-from-normalized-far-correlations-of-packet-coefficients-2). There is no accumulation of a high-degree tail from the number of centers.

<a id="part-normality-for-all-disk-substitutions-from-averaging-on-longer-arcs"></a>

#### (v) Averaging on longer arcs

Use $R\ge2$, initially fixed. For $R u_j\le1$ let $I_j$ be the dyadic arc at the argument of $b_j$ of length $R u_j\le h_j<2R u_j$. Use a smooth nonnegative bump $q_j$ of integral one compactly supported in $I_j$, obtained from a fixed template. Put

$$
Q_j(t)=\int\frac{q_j(\xi)}{1-\bar\xi t}\,dm(\xi).
$$

 For the other indices put $Q_j=0$. We will use the following consequence of [(36.4.32)](#equation-normality-for-all-disk-substitutions-from-normalized-far-correlations-of-packet-coefficients-2), with $e_j$ as there:

<a id="equation-normality-for-all-disk-substitutions-from-normalized-averaging-on-longer-arcs"></a>

$$
\lim_{R\to\infty}\lim_{\mathcal U}
      \sup_{\sum|c_j|^2\le1}
            \left\|\sum_j c_j\sqrt{u_j}Q_j e_j\right\|=0.
\tag{36.4.34}
$$

 Here are details of the vector embedding underlying this estimate, also developed in [(36.4.19)](#equation-gram-bounds-for-packed-vector-kernels-smooth-probability-bumps-on-the-enlarged)–[(36.4.20)](#equation-gram-bounds-for-packed-vector-kernels-smooth-probability-bumps-on-the-enlarged-2). Let $B_I=\sum_{I_j=I}u_j e_j e_j^*$. Its trace packing is bounded by $D$, and its operator packing constant $\alpha=\sup_A\|\sum_{I\subset A}B_I\|/|A|$ over dyadic arcs satisfies

$$
\alpha\le C_{D,r_0} (R^{-1}+R\lambda)^{1/2},
$$

 where $\lambda$ is the left side of [(36.4.32)](#equation-normality-for-all-disk-substitutions-from-normalized-far-correlations-of-packet-coefficients-2). Indeed on $A$ form $W_A=\sum_{I_j\subset A}(u_j/h_j)\mathbf1_{I_j}e_j e_j^*$. In $\int_A\operatorname{tr} W_A^2$ consider $u_j\le u_i$ with intersecting arcs. The term is at most $C u_j |e_i^*e_j|^2/R$. Each $i$ has $O_{D,r_0}(1)$ near neighbors by [(36.4.26)](#equation-normality-for-all-disk-substitutions-from-normalized-the-part-with-no-detectable-interior) and depth comparability inside a fixed pseudohyperbolic disk. Their cost, including the diagonal, is at most $C_{D,r_0}u_i/R$. On the far indices $|1-\bar b_i b_j|\le C R u_i$, so their cost is at most $C R u_i\lambda$ by [(36.4.32)](#equation-normality-for-all-disk-substitutions-from-normalized-far-correlations-of-packet-coefficients-2). Sum over $i$ and use Cauchy–Schwarz on $A$.

For ordinary means $f_I$ of Hilbert-valued boundary data, stop from $J$ at the first descendant means differing from $f_J$ by more than $\eta\|f_J\|$, starting at the root. Orthogonality of stopped martingale differences gives $\sum_{J\ {\rm stop}}|J|\|f_J\|^2\le C\eta^{-2}\|f\|_2^2$ for $0<\eta\le1$, since each new norm is at most $(1+\eta^{-1})$ times the jump. In each group use the stopped constant with operator packing, and the errors with trace packing. The latter errors are at most $\eta\inf_I M\|f\|$ by inclusion in the stopped arc, using the dyadic maximal operator. Thus

$$
\sum_I f_I^* B_I f_I\le
                 C(\alpha\eta^{-2}+D\eta^2)\|f\|_2^2 .
$$

 The bump means give the same estimate up to $C\alpha\|f\|_2^2$ and an absolute factor. Indeed $\sum_I |I|\|\int q_I f-f_I\|^2\le C\|f\|_2^2$ for the chosen template, where integration uses Haar measure. Expand each difference using the martingale differences of $f$ on $I$. At relative level $k$ cancellation and the bump derivative give a bound $C2^{-k}|I|^{-1/2}\|\Delta_{\operatorname{lev}(I)+k} f\|_{L^2(I)}$. Sum squares over $I$ then norms over $k$. Use $\|B_I\|\le\alpha|I|$. Duality with analytic $f$, first letting $\lambda\to0$, then $R\to\infty$, then $\eta\downarrow0$, proves [(36.4.34)](#equation-normality-for-all-disk-substitutions-from-normalized-averaging-on-longer-arcs).

<a id="part-normality-for-all-disk-substitutions-from-adjoint-approximation-of-synthesis"></a>

#### (vi) Adjoint approximation of synthesis

We prove that there are bounded analytic rows $l=l(R,\tau)$, with bounds allowed to depend on the two parameters, such that for every $v\in E$,

<a id="equation-normality-for-all-disk-substitutions-from-normalized-adjoint-approximation-of-synthesis"></a>

$$
\begin{aligned}
    &\lim_{R\to\infty}\limsup_{\tau\downarrow0}
                       \|X_l^*v-J_r v\|=0,\\
    &\lim_{R\to\infty}\limsup_{\tau\downarrow0}
                       \|D_l|_E-I_E\|=0 .
 \end{aligned}
\tag{36.4.35}
$$

 Here $X_l^*$ is the adjoint **between the singular spaces**, and $D_l$ uses the same symbols on the diagonal. Norms in this display are already in the ultraproduct. Define

$$
\psi_j(t)=1-(1-\bar b_j t)Q_j(t),\qquad
                      l_j(t)=\psi_j(t)h_j^\tau(t),
$$

 where $h_j^\tau$ are the analytic dampers [(36.4.4)](#equation-damped-analytic-peaks-and-a-dichotomy-for-a-bounded-analytic-row-for-packed) for unit weights, ordered by increasing $u_j$. The superscript denotes the parameter, not a power. Below $h_j$ without superscript still denotes arc length. With $a_j^0(t)=u_j/(1-\bar b_j t)$ we have

<a id="equation-normality-for-all-disk-substitutions-from-normalized-adjoint-approximation-of-synthesis-2"></a>

$$
|\psi_j|\le C,\qquad |\psi_j|\le C R |a_j^0|,\qquad
                 \|l\|_\infty\le C R/\sqrt{\tau}.
\tag{36.4.36}
$$

 In fact $\|Q_j\|_\infty\le C/h_j$ by two integrations by parts on its Fourier coefficients. Away from $I_j$ by at least a fixed large multiple of $h_j$, subtract the two kernels in $\psi_j$, using $|\xi-b_j|\le C h_j$ on the bump, giving $C h_j/|1-\bar b_j t|$ on the circle. Near the arc use the uniform estimate. When $Q_j=0$ use $R u_j>1$. Now [(36.4.4)](#equation-damped-analytic-peaks-and-a-dichotomy-for-a-bounded-analytic-row-for-packed) yields [(36.4.36)](#equation-normality-for-all-disk-substitutions-from-normalized-adjoint-approximation-of-synthesis-2). On $|\beta_j(t)|\le r$, $|1-\psi_j(t)|\le C_r/R$, and $|1-h_j^\tau(t)|\le C_{D,r}\sqrt\tau$ by [(36.4.4)](#equation-damped-analytic-peaks-and-a-dichotomy-for-a-bounded-analytic-row-for-packed) and Poisson comparison. Formula [(36.4.29)](#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-3) and its joint spectrum argument prove the second line of [(36.4.35)](#equation-normality-for-all-disk-substitutions-from-normalized-adjoint-approximation-of-synthesis).

For the first line, $X_l^*v$ is the projection on $K$ of the ambient sum of the $M_{l_j}v_j$. At fixed $R,\tau$, truncation through degree $L$ in the individual bases costs at most $\|l\|_\infty r^{L+1}\|v\|$ in the ultraproduct. Hence we can treat each coefficient in [(36.4.28)](#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-2), then sum any bounds obtained for the resulting series. We detail three errors.

1. Removing $h_j^\tau$ at degree $n$ costs at most $C_D R\tau^{1/3}\|(d_{j,n}(v))_j\|$. Pair with any unit Hardy vector $f$. Use

   $$
   |\psi_j k_j|\le C R\sqrt{u_j}P_{b_j}
   $$

    on the circle, Hölder with $E_{b_j}|1-h_j^\tau|^3\le C_D\tau$, then Carleson embedding of $(E_b\|f\|^{3/2})^{2/3}$ as in [(36.4.5)](#equation-damped-analytic-peaks-and-a-dichotomy-for-a-bounded-analytic-row-for-packed-2).

2. The new difference from the undamped synthesis is the sum with factors $\sqrt{u_j}Q_j\beta_j^n$, up to a sign. Replacing $\beta_j^n$ in the difference by $(-b_j)^n$ costs at most $C_D n R^{-1/3}\|(d_{j,n}(v))_j\|$. Indeed $|\beta_j+b_j|=|a_j^0|$ on the circle. Use

   $$
   \sqrt{u_j}|Q_j a_j^0|
                =\sqrt{u_j}P_{b_j}|1-\psi_j|,\qquad
                        E_{b_j}|1-\psi_j|^3\le C/R .
   $$

    The last estimate follows by integrating $C\min(1,(|1-\bar b_j t|/h_j)^3)$ against $P_{b_j}$ when $Q_j\ne0$; for $Q_j=0$ it is immediate. Apply the same Hölder bound.

3. The remaining sum with factors $\sqrt{u_j}Q_j(-b_j)^n$ is bounded uniformly by $C_D\|(d_{j,n}(v))_j\|$. The bump averages of $\|f\|$ are bounded by $C\inf_{I_j}M\|f\|$; use scalar trace packing. At each fixed $n$ this term tends to zero as $R\to\infty$. Indeed apply [(36.4.31)](#equation-normality-for-all-disk-substitutions-from-normalized-far-correlations-of-packet-coefficients) to $v$, first assuming $\|v\|\le1$. The discarded part costs at most $C_{D,r,r'}/B$ by the uniform bound. The good part has scalar weights $(-b_j)^n a_j$ times $e_j=d_{j,n}(w)$, so [(36.4.32)](#equation-normality-for-all-disk-substitutions-from-normalized-far-correlations-of-packet-coefficients-2) and [(36.4.34)](#equation-normality-for-all-disk-substitutions-from-normalized-averaging-on-longer-arcs) apply for each fixed $B$. Finally let $B\to\infty$.

All three bounds sum by $\|d_{\cdot,n}(v)\|\le r^n\|v\|$. The last uses dominated convergence. First take $\tau\downarrow0$ for fixed $R$, then $R\to\infty$. Since [(36.4.28)](#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-2) is already in $K$, projection does not increase the error. This proves [(36.4.35)](#equation-normality-for-all-disk-substitutions-from-normalized-adjoint-approximation-of-synthesis).

<a id="part-normality-for-all-disk-substitutions-from-reduction-on-the-entire-space"></a>

#### (vii) Reduction on the entire space

For a common scalar $a$ we have $X_l T_a=D_a X_l$ between the singular spaces. Taking adjoints, restricting the source to $E$ and using [(36.4.35)](#equation-normality-for-all-disk-substitutions-from-normalized-adjoint-approximation-of-synthesis) on $v$ and $(D_a|_E)^*v$ gives

<a id="equation-normality-for-all-disk-substitutions-from-normalized-reduction-on-the-entire-space"></a>

$$
(T_a|_K)^*J_r=J_r(D_a|_E)^*.
\tag{36.4.37}
$$

 Together with [(36.4.29)](#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-3)–[(36.4.30)](#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-4), this proves that the closed span $K_1$ of all the images of [(36.4.28)](#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-2), over all packed lists and all fixed $r<1$, reduces every $T_a|_K$. The self-commutator kills that span by normality on each source space.

For $x\perp K_1$, take any packed list, $r$, row $g$ on the list, and $v\in E$. The component adjoints commute, so $D_l X_g x=D_g X_l x$. By [(36.4.35)](#equation-normality-for-all-disk-substitutions-from-normalized-adjoint-approximation-of-synthesis),

$$
\langle v,X_g x\rangle
    =\lim\langle v,D_l X_g x\rangle
    =\lim\langle X_l^*(D_g|_E)^*v,x\rangle
    =\langle J_r(D_g|_E)^*v,x\rangle=0 ,
$$

 where limits mean the successive norm approximations of [(36.4.35)](#equation-normality-for-all-disk-substitutions-from-normalized-adjoint-approximation-of-synthesis). Consequently $X_gx$ is supported on $|S|=1$, proving $K_1^\perp\subset K_0$. This complement reduces the restriction to $K_0$ as well, since it reduces the action on $K$ and is contained in the invariant subspace $K_0$. [Proposition 36.4.4(ii)](#part-normality-for-all-disk-substitutions-from-the-part-with-no-detectable-interior-spectrum) now proves normality there. This completes [(36.4.25)](#equation-normality-for-all-disk-substitutions-from-normalized-abstract-statement).

<a id="part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation"></a>

#### (viii) Uniformity on sums and the bidisk dilation

For clarity, normality for every single moving choice implies normality on the indexed sums used in this argument. Here is the general argument. Let $A$ vary in any indicated class of contractions preserving the singular space in the ultraproduct, also on sums. Write $D=T_C$ for the constraint, and for each finite test use

$$
b_\epsilon(A,v)=\sup_{\|y\|\le1,\ \|Dy\|\le\epsilon}
                                      |\langle v,Ay\rangle|.
$$

 On singular unit representatives $v$, $\lim_{\epsilon\downarrow0}\lim_{\mathcal U} b_\epsilon(A,v)=\|(A|_K)^*v\|$. One inequality follows by testing singular vectors, the other by choosing approximate maximizers diagonally at decreasing tolerances. Thus by normality for every moving choice this limit equals $\|Av\|$. For any $\eta>0$, some fixed $\epsilon,\kappa>0$ give $b_\epsilon(A,v)\le\|Av\|+\eta$ uniformly for all choices and unit $v$ with $\|Dv\|\le\kappa$ on an ultrafilter-large set. Otherwise diagonal choices with both thresholds tending to zero contradict the identity. For each fixed $\epsilon,\eta>0$, the reverse inequality with $-\eta$ holds for some $\kappa>0$ in the same sense.

On the indexed space, to bound the adjoint pairing from above discard components where either input exceeds its relative threshold (use $\epsilon$ for $y$, $\kappa$ for $v$). Each discarded input has negligible squared mass on its own bad set. Apply the upper inequality and Cauchy–Schwarz. For the lower bound use the reverse inequality on normalized $v_j$ after discarding its bad set, and choose phase-aligned witnesses with weights proportional to $\|A_j v_j\|$ on the retained set, normalized in square sum if nonzero. This gives pairing at least the retained output norm minus $\eta\|v\|$ up to arbitrary slack, at total constraint error at most $\epsilon$. Let the tolerances decrease. Thus the action and its adjoint have equal norms on each input, proving normality. Apply this first to the automorphisms, then after [(36.4.25)](#equation-normality-for-all-disk-substitutions-from-normalized-abstract-statement) to the disk algebra actions. The argument also covers moving multiplicities of identical copies.

For the bidisk take the physical space $\mathcal H=\overline A^{L^2(\mu)}$ of [Proposition 36.4.1](#proposition-damped-analytic-peaks-and-a-dichotomy-for-disk-substitutions), with individually bounded density and reciprocal. Attach a circle variable $t$ with conditional law the Poisson measure at $p(\zeta,\omega)$, using a point mass for a unimodular value. In this space take the closure $\mathcal L$ of the polynomials in $t$ with coefficients in $A$. It contains $\mathcal H$ isometrically. Projection to $\mathcal H$ sends $t^n f$ to $p^n f$ by conditional expectation. This formula intertwines every original multiplier and sends multiplication by $t$ to multiplication by $p$ after projection. Thus all the corresponding adjoints preserve $\mathcal H$, agreeing with the original actions there.

The isometry $U=M_t$ is pure. On $\mathcal H$ its adjoint powers tend strongly to zero since they act by $\overline{p(z,w)}^n$ on the total family of weighted reproducing kernels at open points, by regularity and nonconstancy. Hence the same holds on $U^k\mathcal H$ for fixed $k$ and thus on $\mathcal L$. Use its Wold identification with $H^2(W)$. Every original multiplier commutes with $U$ and has a bounded analytic operator symbol, by applying it to constants and testing adjoints on kernel vectors. The invariant subspace $\mathcal L\ominus\mathcal H$ for $U$ is the range of an isometric multiplier $\Theta$, by applying the Wold decomposition to the restriction and using the intertwining inclusion. In particular $\|T_\Theta x\|=\operatorname{dist}(x,\mathcal H)$. Use the constraint

$$
C=2^{-1/2}[\,A_F,\Theta\,].
$$

 Its singular space is exactly the original singular space embedded in the ultraproduct, by projecting to $\mathcal H$ and using the norm bound on $A_F$. This is also true on sums. Scalar disk adjoints act there by $T_{a(p)}$, first for polynomials then by uniform approximation. Now apply [(36.4.25)](#equation-normality-for-all-disk-substitutions-from-normalized-abstract-statement). If $p$ is a constant on some tests the assertion follows there directly.

<a id="part-normality-for-all-disk-substitutions-from-scope"></a>

#### (ix) Scope

The example in [Proposition 36.4.1](#proposition-damped-analytic-peaks-and-a-dichotomy-for-disk-substitutions) uses only the oscillation of each normalized parameter on coordinate trees and the physical comparison under $s\le1$. No boundary unimodularity is used to establish that hypothesis. Thus the conclusion holds also for the families with this oscillation property, including the rational slices of [Proposition 19.1.4(iii)](adaptive-disk-observations.md#part-contractive-words-rational-slices-and-one-a-rational-degree-bound-in-one-variable) when the lower parameters are coordinates. Arbitrary products and further substitutions require checking the normalization at each stage. This does not give a single physical evaluation for all the new substitutions. One can ask whether the normalized hypothesis propagates to contractive matrix words built out of parameters already satisfying [(36.4.25)](#equation-normality-for-all-disk-substitutions-from-normalized-abstract-statement), with ranks allowed to grow. Neither unrestricted uniform approximation nor strictness is proved.

<a id="proposition-a-diagonal-substitution-principle-for-normality-on-singular-spaces"></a>

### Proposition 36.4.5. A diagonal substitution principle for normality on singular spaces (conditional)

Conditional proof using [Proposition 36.4.4](#proposition-normality-for-all-disk-substitutions-from-normalized-parameters). The disk input is a Hilbert column. Its length can grow without limit. The other column is arbitrary except for the normality of its scalar pairings with **values of the disk column**.

<a id="part-a-diagonal-substitution-principle-for-normality-statement"></a>

#### (i) Statement

Take the bidisk test spaces, fixed parent parameters and singular ultraproduct $K$ of [Proposition 36.4.4(i)](#part-normality-for-all-disk-substitutions-from-abstract-statement), [Proposition 36.4.4(viii)](#part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation). Use $\pi(g)=T_g|_K$ for the action of any bounded moving scalar algebra sequence. It is conjugate-linear and multiplicative. All powers, coordinates and choices of constants below may move. Assume that $p$ is a disk-valued algebra contraction with $\pi(\beta_b(p))$ normal for every moving $b\in\mathbb D$. Let

<a id="equation-a-diagonal-substitution-principle-for-normality-on-statement"></a>

$$
H(t,z,w)=\sum_{\nu=1}^{d}a_\nu(t)B_\nu(z,w),\qquad
  \sup_t |a(t)|\le1,\quad\sup_{z,w}|B(z,w)|\le1,
\tag{36.4.38}
$$

 with disk algebra data $a$ and bidisk algebra data $B$. If $\pi(H(c,\cdot))$ is normal for each moving $c\in\mathbb D$, then

<a id="equation-a-diagonal-substitution-principle-for-normality-on-statement-2"></a>

$$
\pi(H(p,\cdot))\text{ is normal}.
\tag{36.4.39}
$$

 As usual constant parameters can be handled by continuity, including individual choices approaching a unimodular constant with arbitrarily small uniform error per test. The hypothesis and conclusion concern changing sequences; a separate assertion at each fixed $c$ would be insufficient. A common fixed bound on the product of the two norms in [(36.4.38)](#equation-a-diagonal-substitution-principle-for-normality-on-statement) also works, by rescaling. Countable Hilbert inputs with norm-continuous closed-disk column are allowed by approximating this column uniformly by finite projections and taking the same projections on the other column. It suffices in that case that each scalar coordinate is in the appropriate algebra and the stated norm bounds hold.

Write $g=H(p,\cdot)$. We prove commutation of $\pi(g)$ with $\pi(h)^*$ for every scalar contraction $h$ in the bidisk algebra. Taking $h=g$ suffices. The proof estimates only the **forward** action on two vectors. It does not replace an unbounded matrix-valued disk factor on its entire unit ball by constants on a partition.

<a id="part-a-diagonal-substitution-principle-for-normality-two-reducing-parts-for-the-action-of-all-original-multipliers"></a>

#### (ii) Two reducing parts for the action of all original multipliers

Use the dilation in [Proposition 36.4.4(viii)](#part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation) for $p$. Its space is $H^2(W)$, with scalar disk action in the variable $t$ and constraint $C$. An original multiplier has a contractive analytic symbol $A_h$ in this variable when $\|h\|_\infty\le1$. Its adjoint takes $K$ into $K$, also on auxiliary spaces. This holds for whole contracting rows $B$ as maps from $K$ into the analogously amplified space: on the original space the action commutes with the parent adjoint and the norm bound is one. The dilation symbol of $g$ need not be the sum of the products $a_\nu(t)A_{B_\nu}(t)$ on the full dilation. We use that equality of actions only on the original adjoint-invariant space, where it is exact.

Write $K(L)$ for the singular space with a moving finite auxiliary Hilbert space $L$, amplified constraint, and the same parameter $p$. We use $K_0(L)$ as in [Proposition 36.4.4(ii)](#part-normality-for-all-disk-substitutions-from-the-part-with-no-detectable-interior-spectrum), testing a **common** packed list and disk row on the whole vector with auxiliary space $L$. For $L=\mathbb C$ suppress $L$. The complementary subspace $K_1(L)$ is the span, closed, of the synthesis images in [Proposition 36.4.4(vii)](#part-normality-for-all-disk-substitutions-from-reduction-on-the-entire-space), made with that same auxiliary space. Indeed the inclusion $K_1(L)^\perp\subseteq K_0(L)$ proved there is equality: the projection of $X_l x$ on $E$ vanishes for $x\in K_0(L)$, and [(36.4.35)](#equation-normality-for-all-disk-substitutions-from-normalized-adjoint-approximation-of-synthesis) gives $x\perp J_r E$.

Both parts reduce the action of every original scalar $h$ amplified on $L$. We give the details. For a packed list the indexed action of $h$, denoted by $D_h$, commutes with its normal diagonal $S$, hence reduces to $E$. Formula [(36.4.30)](#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-4) holds for this $h$ by the operator coefficient proof of [(36.4.28)](#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-2), now with $A_h$. Since $X_l$ also intertwines these adjoint actions, the proof of [(36.4.37)](#equation-normality-for-all-disk-substitutions-from-normalized-reduction-on-the-entire-space) gives

<a id="equation-a-diagonal-substitution-principle-for-normality-on-two-reducing-parts-for-the-action"></a>

$$
\pi(h) J_r=J_r D_h|_E,\qquad
       \pi(h)^* J_r=J_r(D_h|_E)^*.
\tag{36.4.40}
$$

 The adjoints are on singular spaces. Taking the closed span proves the reduction. Also any algebra contraction row $B$ takes $K_0(L)$ by its adjoint column into $K_0(L\otimes\mathbb C^d)$, by commutation with $X_l$ and intertwining of the indexed normal actions at the source and target. The use of a whole row here preserves the constants.

<a id="part-a-diagonal-substitution-principle-for-normality-the-synthesized-part"></a>

#### (iii) The synthesized part

Fix $r$ and $E$ in [(36.4.40)](#equation-a-diagonal-substitution-principle-for-normality-on-two-reducing-parts-for-the-action) for the scalar case. Split $|S|\le r$ into finitely many Borel pieces of diameter at most $\eta$, choosing a representative $\lambda$ of each within that disk. At label $j$ put $c_j=\beta_{b_j}^{-1}(\bar\lambda)$ for this piece. On its spectral space, the disk adjoint column of $a$ is within $C_r\eta$ in norm of the column of constants $\overline{a(c_j)}$. To see this directly, expand $a\circ\beta_{b_j}^{-1}$ in the disk. Each vector coefficient has norm at most one. Use [(36.4.29)](#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-3) with vector coefficients, valid by the same division estimate on the remainder, and bound the error by $\eta\sum_{k\ge1}k r^{k-1}$. Hence on this space $D_g$ differs from $\operatorname{diag}(\pi(H(c_j,\cdot)))$, interpreted as an indexed action, by at most $C_r\eta$. Indeed apply the contraction $(v_\nu)\mapsto\sum T_{B_\nu}v_\nu$ to the column difference. Both descriptions use operators on the original singular spaces.

The latter indexed action is normal by [Proposition 36.4.4(viii)](#part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation) and the hypothesis for all moving choices. It commutes with $D_h$, hence with $D_h^*$. These operators all reduce the spectral pieces of $S$. Thus the norm of $[D_g,D_h^*]$ on $E$ is at most $2C_r\eta$, with no factor for the number of pieces. Let $\eta\downarrow0$ and use [(36.4.40)](#equation-a-diagonal-substitution-principle-for-normality-on-two-reducing-parts-for-the-action) for $g,h$. The commutator $[\pi(g),\pi(h)^*]$ vanishes on $K_1$.

<a id="part-a-diagonal-substitution-principle-for-normality-smooth-changes-of-auxiliary-space-on-the-remaining-part"></a>

#### (iv) Smooth changes of auxiliary space on the remaining part

Use $\mathcal J X=(X(0),X')$ and the derivative space with norm measured using $\ell\,dA$ of [Proposition 36.4.1(v)](#part-damped-analytic-peaks-and-a-dichotomy-multiplication-on-the-remaining-subspace). For $x\in K_0(L)$ the constant term vanishes, and write simply $\mathcal J x=X'$ in the ultraproduct. Let $\theta(t):L\to L'$ be a smooth matrix contraction whose derivative norm is at most $C/(1-|t|)$, supported on a family of Whitney boxes with uniformly bounded packing. Set $V_\theta=\mathcal J^*(0,\theta X')$ on inputs $x\leftrightarrow X$ before passage to the limit. Then

<a id="equation-a-diagonal-substitution-principle-for-normality-on-smooth-changes-of-auxiliary-space-on"></a>

$$
\begin{aligned}
    V_\theta K_0(L)&\subset K_0(L'),\qquad
                   \mathcal J V_\theta x=\theta\,\mathcal J x,\\
    V_\theta \pi_L(h)&=\pi_{L'}(h)V_\theta,\qquad
    V_\theta \pi_L(h)^*=\pi_{L'}(h)^*V_\theta
                  \quad\text{on }K_0(L).
 \end{aligned}
\tag{36.4.41}
$$

 The changes of $L$ involve only the auxiliary factor, and the original symbols, $C$, and the disk row symbols below act identically on it.

Here are details of the estimates. In [(36.4.7)](#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots-2)–[(36.4.8)](#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots-3) use the common symbol $A_h$ and the same $L$ throughout. It preserves the singular space by the preceding argument, so it maps the spectral part $|S|=1$ into itself on each indexed sum. This gives the maximal comparison exactly as in [Proposition 36.4.4(ii)](#part-normality-for-all-disk-substitutions-from-the-part-with-no-detectable-interior-spectrum) with $G=A_h$. The output belongs to $K_0(L)$ by reduction. The same comparison for $G=C$ and for disk rows is already in [Proposition 36.4.4(ii)](#part-normality-for-all-disk-substitutions-from-the-part-with-no-detectable-interior-spectrum). Thus the integration by parts of [(36.1.18)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-3)–[(36.1.19)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-4) applies with a test column in the new auxiliary space, moving $\theta^*$ onto that column. Specifically the integrand is the contraction of $\partial((\bar\partial D)f)$ with the auxiliary matrix entries $\bar\theta_{ji}$, where the derivative inside that expression acts on the $i$-th error row and $j$-th test column. Every pairing is bounded using $\|\theta\|$ or $\|\nabla\theta\|$ times the two Hilbert norms, since this matrix operates only between auxiliary factors. This yields the commutation with $T_G$ and membership in the singular space for $G=C$. The absolute projection kernel of [(36.1.20)](#equation-scalar-localization-on-the-limiting-null-space-from-the-projected-derivative-to-a) gives the derivative identity without a dimension factor. To check membership in $K_0(L')$, use the two contracting disk rows $l,(\beta_{b_j}l_j)_j$ of [Proposition 36.4.1(v)](#part-damped-analytic-peaks-and-a-dichotomy-multiplication-on-the-remaining-subspace); the nonnegative defect integral there now has $\|\theta X'\|^2\le\|X'\|^2$ in place of $|\theta|^2\|X'\|^2$. Thus it still vanishes. Finally $V_\theta^*=V_{\theta^*}$ on the ambient spaces and both preserve the corresponding remaining parts. Apply commutation for $\theta^*$ and take adjoints on the reducing parts. This proves [(36.4.41)](#equation-a-diagonal-substitution-principle-for-normality-on-smooth-changes-of-auxiliary-space-on).

<a id="part-a-diagonal-substitution-principle-for-normality-commutation-on-the-remaining-part"></a>

#### (v) Commutation on the remaining part

Fix $0<\eta<1$. Partition the disk for the column $a$ at oscillation at most $\eta$ by [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives)–[(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) and round by [(19.2.42)](adaptive-disk-observations.md#equation-rounding-a-disk-partition-with-carleson-packing-statement-2)–[(19.2.43)](adaptive-disk-observations.md#equation-rounding-a-disk-partition-with-carleson-packing-statement-3). Use a finite version as in [Proposition 36.3.1(i)](#part-physical-partitions-for-arbitrary-singular-vectors-results), with one dummy label beyond a radial collar. In this case the original partition before rounding can also use only a finite number of values by grouping the labels according to a finite $\eta$-net of their representative vectors, at a constant factor in oscillation; grouping after rounding preserves its derivative and purity bounds. We use the collar version. Given $x\in K_0$, choose the collar per test so that the derivative energies of representatives of $x,\pi(h)^*x$ on the whole discarded collar including the transition tend to zero. This is possible by absolute continuity for each test. The transition costs one more packed octave. The resulting smooth column $\chi=(\chi_j)$ satisfies [(36.4.41)](#equation-a-diagonal-substitution-principle-for-normality-on-smooth-changes-of-auxiliary-space-on), and is a coordinate vector away from packed boxes. Therefore $V=V_\chi$ is isometric on $K_0$ by packed vanishing. Its target is $K_0(L')$ for the label space $L'$.

Choose $c_j$ in the respective disk supports (an arbitrary disk point on dummy or unused labels). Let $D$ be the indexed action of $H(c_j,\cdot)$ on $K(L')$. It is normal and commutes with $\pi_{L'}(h)^*$, again by [Proposition 36.4.4(viii)](#part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation) and normal intertwining. For $y=x,\pi(h)^*x$ one has

<a id="equation-a-diagonal-substitution-principle-for-normality-on-commutation-on-the-remaining-part"></a>

$$
\|V\pi(g)y-D V y\|\le\eta\|y\| .
\tag{36.4.42}
$$

 Indeed commute $V$ through $\pi(g)$ by [(36.4.41)](#equation-a-diagonal-substitution-principle-for-normality-on-smooth-changes-of-auxiliary-space-on). Apply [(36.4.9)](#equation-damped-analytic-peaks-and-a-dichotomy-for-multiplication-on-the-remaining-subspace) as used on the remaining part in [Proposition 36.4.4(ii)](#part-normality-for-all-disk-substitutions-from-the-part-with-no-detectable-interior-spectrum) to the disk column acting on $Vy$, then compare to $(\overline{a(c_j)}(Vy)_j)_j$. The squared discrepancy in derivative coordinates is

$$
\int \ell\sum_j|\chi_j|^2|a(t)-a(c_j)|^2\|Y'\|^2\,dA
$$

 in the ultraproduct. It is at most $\eta^2\|y\|^2$, by the choice on supports, $\sum\chi_j^2\le1$ and negligible dummy energy. Constants vanish. Applying the same contraction with $B$ as in [Proposition 36.4.5(iii)](#part-a-diagonal-substitution-principle-for-normality-the-synthesized-part) proves [(36.4.42)](#equation-a-diagonal-substitution-principle-for-normality-on-commutation-on-the-remaining-part). There is no sum of separate operator errors over the labels.

By [(36.4.41)](#equation-a-diagonal-substitution-principle-for-normality-on-smooth-changes-of-auxiliary-space-on) and [(36.4.42)](#equation-a-diagonal-substitution-principle-for-normality-on-commutation-on-the-remaining-part), applying the isometry to $[\pi(g),\pi(h)^*]x$ gives a vector within $2\eta\|x\|$ of $[D,\pi_{L'}(h)^*]Vx=0$. Let $\eta\downarrow0$. This proves [(36.4.39)](#equation-a-diagonal-substitution-principle-for-normality-on-statement-2) on the whole singular space.

<a id="part-a-diagonal-substitution-principle-for-normality-normalized-substitutions-and-iterated-words"></a>

#### (vi) Normalized substitutions and iterated words

Suppose in [(36.4.38)](#equation-a-diagonal-substitution-principle-for-normality-on-statement) that $\pi(\beta_b(H(c,\cdot)))$ is normal for every moving $b,c\in\mathbb D$. Then the same holds after substituting $p$ for $c$. Indeed

$$
\beta_b(H)=-b+\sum_{n\ge1}(1-|b|^2)\bar b^{\,n-1}
                         (a^{\otimes n})^{\mathsf T} B^{\otimes n}.
$$

 Use direct sums, splitting each coefficient by its modulus square root and assigning its phase to one side, with the constant term included. The product bound is at most three. For each test the tail is uniformly small after a sufficiently long truncation. Equivalently use the countable form of [(36.4.38)](#equation-a-diagonal-substitution-principle-for-normality-on-statement). Each disk section being tested is exactly the given normalized section. Thus [(36.4.39)](#equation-a-diagonal-substitution-principle-for-normality-on-statement-2) applies. The use of genuine contractions before tensoring is essential.

It follows by induction that for a fixed length product $W=A_k(p_k)\cdots A_1(p_1)$ of disk algebra matrix contractions of arbitrary finite sizes, any unit-ball input and output $v,u$ give

<a id="equation-a-diagonal-substitution-principle-for-normality-on-normalized-substitutions-and-iterated-words"></a>

$$
\pi(\beta_b(u^*Wv))\quad\text{normal for all }b
\tag{36.4.43}
$$

 whenever every parameter has that same normalized property. Use $a(t)=A_1(t)v$ and the remaining row for $B^{\mathsf T}$. Every frozen value gives a shorter word at a constant unit-ball input. Constants are immediate. A scalar disk contraction of a previously admitted parameter remains admitted by [(36.4.25)](#equation-normality-for-all-disk-substitutions-from-normalized-abstract-statement), since $\beta_b$ can be included in the disk function. One may therefore iterate these rules for any fixed finite complexity, starting under $s\le1$ with $z,w$ by [Proposition 36.1.2](#proposition-scalar-localization-on-the-limiting-null-space). A fixed product bound above one still gives ordinary normality of a word by rescaling its factors, without the normalized assertion for that original output.

This result does not identify the joint spectrum of the normal actions with physical evaluations. It leaves open the case of $H$ without the uniform Hilbert factorization [(36.4.38)](#equation-a-diagonal-substitution-principle-for-normality-on-statement). In particular the power expansion of an arbitrary disk section can put the coefficients in a Schur column, while the vector of all powers of the other variable has unbounded norm. Bounding the resulting diagonal substitution on the remaining part, or finding an obstruction to doing so, is a further test.

<a id="proposition-universal-analytic-lifts-of-normal-adjoints-modulo-the-parent-ideal"></a>

### Proposition 36.4.6. Universal analytic lifts of normal adjoints modulo the parent ideal (conditional)

The hypothesis here is normality for **all regular laws**. We show that the adjoint is represented by a single analytic class modulo the closed parent ideal. For every fixed tolerance the representative may be chosen nearly contractive and simultaneously close to the complex conjugate of a representative of the original class on the whole closed bidisk. A vector form allows unbounded length under a factorization hypothesis, in particular for arbitrary disk columns on the parameters of [Proposition 36.4.4](#proposition-normality-for-all-disk-substitutions-from-normalized-parameters) and [Proposition 36.4.5](#proposition-a-diagonal-substitution-principle-for-normality-on-singular-spaces).

<a id="part-universal-analytic-lifts-of-normal-adjoints-quotient-and-all-law-action"></a>

#### (i) Quotient and all-law action

Let $A=A(\mathbb D^2)$ and fix a sequence of parents $F_j\in A^{1\times m}$ with $\delta\le |F_j|\le1$ on the closed bidisk. Use the norm quotient

$$
\mathcal Q=\ell^\infty(A)/
                \overline{F\ell^\infty(A^m)} .
$$

 Also use $\mathcal Q_d$ for the quotient of bounded algebra columns of lengths $d_j$ in Euclidean norm by the closure of their products by the row $F_j$ using bounded $m\times d_j$ arrays in Hilbert–Schmidt norm. Write $[p]$ for a class. Finite changes have zero class by individual algebra inversion, from the maximal ideal test on the closed bidisk. In particular if the class of 1 vanishes then a uniform inverse exists for the whole sequence by taking residual below one and correcting it. All assertions allow the zero quotient.

Use regular torus probabilities $\mu$, with density bounded above and below by positive constants allowed to depend on the individual test. The space is $\mathcal H_\mu=\overline A^{L^2(\mu)}$, $T_p=M_p^*$. On any subsequence with any free ultrafilter use $K=\ker(T_F)_{\mathcal U}$ and the analogous space $K(d)$ with auxiliary dimension $d_j$, as in [Proposition 36.4.4](#proposition-normality-for-all-disk-substitutions-from-normalized-parameters). The action $\pi(p)=T_p|_K$ is conjugate-linear. Write $\pi_c(p):K\to K(d)$ for the column of component adjoints and $\pi_r(p):K(d)\to K$ for the row of those adjoints. Both are bounded by the original Euclidean supremum by compression. For varying lengths these are operators of the arrays **before** ultraproduct passage. They vanish for zero classes, by the Hilbert–Schmidt bound and adjoint commutation. We have

<a id="equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action"></a>

$$
\|[p]\|_{\mathcal Q_d}
                         =\sup_{\rm tests}\|\pi_r(p)\|.
\tag{36.4.44}
$$

 The tests range over all the above subsequences, ultrafilters and regular laws.

For the lower bound let the left side exceed $a>0$. There are increasing indices with $\inf_{\|G\|_\infty\le n}\|p-FG\|_\infty>a$, where the budgets $n$ tend to infinity. Indeed the quotient norm is the infimum over finite budgets of the supremum of the individual distances, by choosing within arbitrary slack at each index. Each finite prefix eventually has zero distance. Separate the individual convex set by a vector-valued measure $D$ of total variation at most one, paired bilinearly, giving

$$
\Re\int p^{\mathsf T}dD>a,\qquad
             \left\|G\mapsto\int (FG)^{\mathsf T}dD\right\|
                                  \le \|p\|_\infty/n ,
$$

 with the evident column convention for $FG$. First make $D$ a bounded density by a sufficiently close positive product Fejér convolution, keeping an arbitrarily small loss on the first inequality and at most $1/n$ on the second. For the latter commute the convolution past $F$ using its individual uniform continuity; the test array is only bounded, and its convolution has no larger supremum. Extend the second functional by Hahn–Banach to a matrix measure of variation $O(1/n)$. It too can be represented with a bounded density at additional cost $1/n$: convolve this extension and add the original functional's bounded density minus its own convolution, which tends to zero in first norm. This preserves all algebra moments exactly. Denote this extension by $E$.

Use the probability proportional to $|D|+|E|+n^{-1}m_2$. If $x=P_{\mathcal H_\mu^d}\overline{dD/d\mu}$, then $\|x\|\le1+o(1)$ and $\|T_F x\|=o(1)$ by the representation with $E$ and Cauchy–Schwarz. More explicitly, $\int|dE/d\mu|^2d\mu\le(1+O(1/n))\|E\|_{\rm TV}$. Pairing $x$ with $p$ gives a lower bound $a$ in the limit for the norm of $\pi_r(p)$. This proves [(36.4.44)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action). The row orientation is essential in this argument. We have not used equality with the column norm in general.

<a id="part-universal-analytic-lifts-of-normal-adjoints-scalar-adjoint-lifting"></a>

#### (ii) Scalar adjoint lifting

Let $\|p\|_\infty\le1$ be scalar. Suppose $\pi(p)$ is normal in all the tests of [Proposition 36.4.6(i)](#part-universal-analytic-lifts-of-normal-adjoints-quotient-and-all-law-action). Then there is a unique class $[q]\in\mathcal Q$ with

<a id="equation-universal-analytic-lifts-of-normal-adjoints-modulo-scalar-adjoint-lifting"></a>

$$
\pi(q)=\pi(p)^*\quad\text{in every test},
                   \qquad \|[q]\|=\|[p]\| .
\tag{36.4.45}
$$

 Conversely existence implies normality by commutativity. First prove that for each $\eta>0$ some $\kappa>0$ works at every sufficiently late index for the following statement. There is a scalar disk-pair algebra contraction $q$ such that for **all** regular $\mu$, unit-ball $x,y\in\mathcal H_\mu$ with both adjoint parent norms at most $\kappa$,

<a id="equation-universal-analytic-lifts-of-normal-adjoints-modulo-scalar-adjoint-lifting-2"></a>

$$
|\langle T_q x,y\rangle-\langle x,T_p y\rangle|
                                                     \le\eta .
\tag{36.4.46}
$$

 In this argument the inner product is conjugate-linear in the first variable. Using both singular inputs avoids any quantitative convergence requirement for the projections onto the ultraproduct kernels.

First allow $q$ in the unit ball of $H^\infty(\mathbb D^2)$. Its boundary ball is weak-star compact in $L^\infty(m_2)$: it is the bounded ball with vanishing Fourier coefficients outside the nonnegative quadrant, by Poisson extension. All tests in [(36.4.46)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-scalar-adjoint-lifting-2) are continuous there. If the assertion fails at some fixed tolerance, choose a subsequence of violations with $\kappa\to0$. On each take a finite witnessing list by compactness. Separation of its image from the polydisk of the specified errors in the finite-dimensional output gives regular laws $\mu_i$ and weighted inputs with

$$
\sum_i\|x_i\|^2,\ \sum_i\|y_i\|^2\le1,\qquad
 \sum_i\|T_F x_i\|^2,\ \sum_i\|T_F y_i\|^2\le\kappa^2,
$$

<a id="equation-universal-analytic-lifts-of-normal-adjoints-modulo-scalar-adjoint-lifting-3"></a>

$$
\Re\sum_i\langle x_i,T_p y_i\rangle
      \ \ge\ \eta+\|\Lambda\|_{A^*},\qquad
      \Lambda(f)=\sum_i\langle x_i,f y_i\rangle .
\tag{36.4.47}
$$

 Indeed normalize the separating coefficients to absolute sum one and split their magnitudes by square roots, absorbing phases in the inputs. The analytic ball contains the algebra ball and $\langle T_q x_i,y_i\rangle=\langle x_i,qy_i\rangle$. Approximate the two finite arrays by algebra polynomials to total second norm error tending to zero. This changes all bounds by $o(1)$, including the dual norm by Cauchy–Schwarz, and gives bounded densities in what follows.

Fix $\epsilon>0$. Represent $\Lambda$ by a bounded complex density $L$ of variation at most $b+o(1)$, $b=\|\Lambda\|_{A^*}\le1+o(1)$, using the extension and exact convolution correction of [Proposition 36.4.6(i)](#part-universal-analytic-lifts-of-normal-adjoints-quotient-and-all-law-action). Choose

$$
\nu=\frac{|L|+\epsilon\sum_i |y_i|^2\mu_i+\epsilon m_2}{Z},
       \qquad Z\le b+2\epsilon+o(1),\qquad
 J:\mathcal H_\nu\longrightarrow\bigoplus_i\mathcal H_{\mu_i},
                       \quad J f=(y_i f)_i .
$$

 This is a regular probability. The map has norm at most $(Z/\epsilon)^{1/2}$ and intertwines multiplication by all algebra functions, by density. Its adjoint maps the singular space of the sum into the singular space for $\nu$, commuting with the adjoint actions there. The action of $p$ on the sum is normal: use [Proposition 36.4.4(viii)](#part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation) with each copy carrying its own regular law. The single-copy inequalities there hold uniformly over the laws by diagonal choice, since a violation would itself be an allowed sequence. Thus by normal intertwining $J^*$ also intertwines the two restricted **stars**. Here $J^*$ means the full Hilbert adjoint restricted on the input to singular vectors, not the adjoint of a restriction of $J$. The vector $1$ need not be singular.

With $x=(x_i), y=(y_i)=J1$, pass to the ultraproduct. Distinguish the sum and the new law by subscripts. Then

<a id="equation-universal-analytic-lifts-of-normal-adjoints-modulo-scalar-adjoint-lifting-4"></a>

$$
\begin{aligned}
 \lim_{\mathcal U}\sum_i\langle x_i,T_p y_i\rangle
    &=\langle \pi_{\rm sum}(p)^*x,J1\rangle\\
    &=\langle \pi_\nu(p)^*J^* x,1\rangle,\qquad
 \|J^*x\|\le\lim_{\mathcal U}\sqrt{Z\|L\|_{\rm TV}}.
 \end{aligned}
\tag{36.4.48}
$$

 Indeed $J^*x$ represents $\Lambda$ in second norm and $\int|dL/d\nu|^2d\nu\le Z\|L\|_{\rm TV}$. The modulus in [(36.4.48)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-scalar-adjoint-lifting-4) is at most $\sqrt{b_*(b_*+2\epsilon)}$ for $b_*=\lim_{\mathcal U}b$. Letting $\epsilon\downarrow0$ contradicts [(36.4.47)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-scalar-adjoint-lifting-3). The norm cost of $J$ is allowed to grow only **after** passage to the test limit.

To return to the algebra use the holomorphic result at tolerance $\eta/2$ and a threshold $2\kappa>0$. At each late index rotate both torus coordinates by small constant angles. Transporting the law and both inputs by the rotation preserves regularity and the analytic subspaces, and the changes in the adjoint parent and $p$ bounds cost at most the respective uniform moduli of continuity. Thus every rotation of $q$ sufficiently close to the identity satisfies [(36.4.46)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-scalar-adjoint-lifting-2) at threshold $\kappa$ and tolerance $3\eta/4$, uniformly over the laws. Average against a product Fejér kernel with mass outside those angles less than $\eta/8$. The result is an algebra polynomial contraction with the required bound, since the discrepancy elsewhere is at most two. The degree may depend on the index.

Choose these algebra representatives for each fixed tolerance and pass to the tests. On singular inputs of limiting norms at most one, first truncate the norms to one if necessary. Equation [(36.4.46)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-scalar-adjoint-lifting-2) yields $\|\pi(q)-\pi(p)^*\|\le\eta$ in **every** test. The resulting classes as $\eta\downarrow0$ are Cauchy by [(36.4.44)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action). Completeness proves [(36.4.45)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-scalar-adjoint-lifting). We need no assertion of an exact norm-minimizing representative, and no diagonal choice shrinking the parent threshold faster than some particular singular sequence.

<a id="part-universal-analytic-lifts-of-normal-adjoints-varying-scalar-families-and-vector-columns"></a>

#### (iii) Varying scalar families and vector columns

Assume now that the scalar contractions $p_i$ range in a nonempty family at each index such that every moving selection has the normality of [Proposition 36.4.6(ii)](#part-universal-analytic-lifts-of-normal-adjoints-scalar-adjoint-lifting). The conclusion [(36.4.46)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-scalar-adjoint-lifting-2) is uniform over these choices by the same subsequence proof. On each finite list from this family choose $q_i$ separately at the same tolerance and threshold. Then on the indexed singular space with a common law at each test

<a id="equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns"></a>

$$
\|\operatorname{diag}(\pi(q_i))-
              \operatorname{diag}(\pi(p_i))^*\|\le\eta .
\tag{36.4.49}
$$

 The notation denotes the indexed actions. Indeed on singular inputs $x,y$ in the sum, discard each component with either relative parent error above the fixed threshold. Each bad set has negligible squared mass for its own input, so the omitted bilinear terms cost $o(1)$. Apply [(36.4.46)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-scalar-adjoint-lifting-2) to the retained normalized pairs, weight by $\|x_i\|\|y_i\|$, and use Cauchy–Schwarz.

Let $a$ be an algebra column with moving length $d$, of supremum Euclidean norm at most one, represented to uniform error tending to zero by

<a id="equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns-2"></a>

$$
a=V\operatorname{diag}(p_i)b+o(1),\qquad
                          \|V\|\,|b|\le M
\tag{36.4.50}
$$

 with constant numerical arrays at each test, and a family as above. There is a unique $[a^\sharp]\in\mathcal Q_d$ with

<a id="equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns-3"></a>

$$
\pi_r(a^\sharp)=\pi_c(a)^*,\qquad
    \pi_c(a^\sharp)=\pi_r(a)^*,\qquad
                  \|[a^\sharp]\|\le1 .
\tag{36.4.51}
$$

 Indeed use the column $\bar V\operatorname{diag}(q_i)\bar b$. On singular arrays constant numerical contractions and their adjoints preserve singularity exactly in the limit and have the ordinary matrix adjoints there. The two transposed actions therefore approximate the requested adjoints within $M\eta$ by [(36.4.49)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns). Explicitly $\pi_c(a)=\bar V\operatorname{diag}(\pi(p_i))\bar b$, and the candidate row is $b^{\mathsf T}\operatorname{diag}(\pi(q_i))V^{\mathsf T}$. Rescale the two outer arrays to be separately bounded. Take a Cauchy limit by [(36.4.44)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action) for the row. The column action is continuous for that quotient norm, proving both assertions. The final norm is at most one by the row equality in [(36.4.51)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns-3), regardless of $M$.

An application is $a=h(p)$ for any disk algebra Schur column $h$, whenever every moving disk substitution of $p$ acts normally in all tests. Indeed [(36.4.12)](#equation-uniform-interpolating-products-for-disk-observations-of-statements-2) gives [(36.4.50)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns-2) with absolute $M$ and $p_i=B_i(p)$. [Proposition 36.4.4](#proposition-normality-for-all-disk-substitutions-from-normalized-parameters) supplies the hypothesis from the moving normalizations alone. The scalar case of [(36.4.51)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns-3) also holds for any normal action in [Proposition 36.4.6(ii)](#part-universal-analytic-lifts-of-normal-adjoints-scalar-adjoint-lifting) by using a single term. The proof does not require a dimension-independent analogue of [(36.4.50)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns-2) for arbitrary matrices.

<a id="part-universal-analytic-lifts-of-normal-adjoints-nearly-conjugate-representatives-on-the-closed-bidisk"></a>

#### (iv) Nearly conjugate representatives on the closed bidisk

Assume [(36.4.51)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns-3), allowing any $a$ for which those adjoint identities hold and both row and column actions are contractive. For every $\epsilon>0$ we have representatives $P,Q$ of $[a],[a^\sharp]$ with

<a id="equation-universal-analytic-lifts-of-normal-adjoints-modulo-nearly-conjugate-representatives-on-the-closed"></a>

$$
\|P\|_\infty,\|Q\|_\infty\le1+\epsilon,\qquad
                       \|P-\bar Q\|_\infty\le\epsilon
\tag{36.4.52}
$$

 on the full closed bidisk at every index. In particular a selfadjoint scalar action in the quotient of norm at most one has representatives with imaginary part uniformly arbitrarily small.

Use the scalar product class $D=[a^{\mathsf T}a^\sharp]$. It satisfies

$$
\pi(D)=\pi_r(a)\pi_r(a)^*=\pi_c(a)^*\pi_c(a)
$$

 by commutativity of the pointwise scalar products and the two identities. Thus it is a positive contraction in every test. By uniform real polynomial approximation to $\sqrt{1-t}$ on $[0,1]$ and [(36.4.44)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action), the quotient contains $d_0$ acting as the corresponding positive square root in every test. Append this same entry to both columns. The extended classes have row norms at most one and product class 1 by [(36.4.44)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action), since the row times its adjoint adds $I-\pi(D)$. The product of classes is well-defined by the uniform Hilbert norm bounds and the definition of the closed subspaces being factored out.

Choose representatives $A_0,B_0$ of the extended classes with norm at most $1+\tau$, and put

$$
U=A_0^{\mathsf T}B_0/(1+\tau)^2,\qquad
       c=(1+\tau)^{-2},\qquad [U]=c[1].
$$

 Then $\|U\|_\infty\le1$, and pointwise

$$
|A_0-\bar B_0|^2\le 2(1+\tau)^2(1-\Re U).
$$

 For small $\alpha,\sigma>0$ use the holomorphic function

$$
H(t)=\left(\frac{\sigma}{1+\sigma-t}\right)^\alpha
$$

 on the closed disk with the positive branch at 1. It is contractive, has argument of modulus at most $\pi\alpha/2$, equals one at 1, and is bounded by $(\sigma/\lambda)^\alpha$ on $1-\Re t\ge\lambda$. Multiply both columns by $H(U)/H(c)$. This leaves the classes unchanged by polynomial approximation. The extended columns now have norm at most $(1+\tau)/H(c)$, and the norm of their difference after conjugating the second is at most

$$
\frac{1+\tau}{H(c)}
       \left(\sqrt{2\lambda}+2(\sigma/\lambda)^\alpha+\pi\alpha\right).
$$

 Choose $\lambda,\alpha$ small, then $\sigma$ small, then $\tau$ so small that $H(c)$ is sufficiently close to one. Remove the appended entry. This proves [(36.4.52)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-nearly-conjugate-representatives-on-the-closed); for a selfadjoint scalar, average the two representatives.

A consequence on the **original** physical spaces is

<a id="equation-universal-analytic-lifts-of-normal-adjoints-modulo-nearly-conjugate-representatives-on-the-closed-2"></a>

$$
\|\pi_c(a)x-Q\otimes x\|_{L^2(\mu)_{\mathcal U}}
                        \le\epsilon\|x\|,\qquad x\in K,
\tag{36.4.53}
$$

 with the output interpreted in the ambient ultraproduct of physical spaces. Indeed $\pi_c(a)=\pi_c(P)$ and the latter is the compression of multiplication by $\bar P$, whereas multiplication by $Q$ already preserves the analytic space. The choices in [(36.4.52)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-nearly-conjugate-representatives-on-the-closed) were made before the law. For scalar contractions universal normality therefore implies physical multiplication up to arbitrary error with the adjoint class. It does not identify $Q$ with the boundary conjugate of the originally prescribed $a$.

<a id="part-universal-analytic-lifts-of-normal-adjoints-uniformity-over-analytic-rows"></a>

#### (v) Uniformity over analytic rows

Even when this applies to a finite family, the quotient can see only special values of the family. Each entry of the parent has zero class. Its near-conjugate representatives may be identically zero even though the original row has a pointwise gap. No inference from normality alone to preservation of this gap is justified. The proof gives Hilbert-norm control for [(36.4.52)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-nearly-conjugate-representatives-on-the-closed), without an absolute-sum estimate on a moving partition. One can ask whether to construct nonnegative weights by squaring analytic components whose squared moduli add to one on the singular tests, and whether the resulting disk observations can be chosen uniformly before a varying analytic row. The unrestricted approximation and strict endpoint remain open.

<a id="proposition-mixed-disk-functions-and-analytic-lifts-of-probability-partitions"></a>

### Proposition 36.4.7. Mixed disk functions and analytic lifts of probability partitions (conditional)

Conditional proof using [Proposition 36.4.4](#proposition-normality-for-all-disk-substitutions-from-normalized-parameters), [Proposition 36.4.5](#proposition-a-diagonal-substitution-principle-for-normality-on-singular-spaces) and [Proposition 36.4.6](#proposition-universal-analytic-lifts-of-normal-adjoints-modulo-the-parent-ideal). All disk substitutions of a given parameter are assumed normal on the singular spaces for **all** regular laws. We obtain a common analytic partition with small absolute-sum distance to probabilities on the closed bidisk. It resolves a prescribed moving Schur column in the parent quotient and in a physical mean square estimate. Its construction precedes the laws and the singular vectors.

<a id="part-mixed-disk-functions-and-analytic-lifts-setting-and-conclusions"></a>

#### (i) Setting and conclusions

Take the fixed $m,\delta$ and sequence of parents $F_n\in A^{1\times m}$, $A=A(\mathbb D^2)$, with $\delta\le |F_n|\le1$ on the closed bidisk. Use $\mathcal Q_d$ of [Proposition 36.4.6(i)](#part-universal-analytic-lifts-of-normal-adjoints-quotient-and-all-law-action) for bounded algebra columns of moving length $d=d_n$, modulo the closure of products by $F$ of uniformly bounded Hilbert–Schmidt arrays. For scalar output write $\mathcal Q$. Use all tests there, meaning any subsequence and free ultrafilter, with arbitrary probabilities $\mu_n$ whose densities and reciprocals against normalized torus Haar are individually bounded. Set $\mathcal H=\overline A^{L^2(\mu)}$, $T_g=M_g^*$, $K=\ker (T_F)_{\mathcal U}$. Write $K(d)$ for the corresponding space with finite auxiliary dimension $d_n$ before ultraproduct passage. The column and row of component adjoints on these spaces are $\pi_c(g),\pi_r(g)$, and $\pi(g)$ in the scalar case. The actions are conjugate-linear in $g$. All lengths, radii and functions may move. Suppress $n$ where possible. Put

$$
\|v\|_*=\limsup_{n\to\infty}
                       \sup_{|t|\le1}|v_n(t)|
$$

 for disk data, using Euclidean norms on columns.

Fix a scalar algebra contraction $p$. Assume $\pi(h(p))$ is normal for every moving disk algebra contraction $h$ in every test. By [(36.4.25)](#equation-normality-for-all-disk-substitutions-from-normalized-abstract-statement) it suffices to assume this for all moving disk automorphisms. In particular the hypothesis covers the normalized parameters in [Proposition 36.4.5(vi)](#part-a-diagonal-substitution-principle-for-normality-normalized-substitutions-and-iterated-words) under its stated assumptions.

Take smooth nonnegative locally finite disk partitions $(\chi_i)$ as in [(19.1.17)](adaptive-disk-observations.md#equation-iterating-the-scalar-level-extension-by-removing-the-assertion-and-a-recursive-class). Their sums are one, the support overlap is at most $B$, and with $y(s)=1-|s|$ they satisfy

<a id="equation-mixed-disk-functions-and-analytic-lifts-of-setting-and-conclusions"></a>

$$
\sum_i|\nabla\chi_i|\le \sigma,\qquad y\sigma\le D,\qquad
      \int_{S(I)}\sigma\,dA\le D|I| .
\tag{36.4.54}
$$

 Here $B,D$ are fixed, $dA$ is ordinary area and $S(I)$ is the box of depth the normalized length of the arc $I$, including the whole disk. For any $0<r_n<1$ keep the finite set of labels whose supports meet $r_n\overline{\mathbb D}$ and put $\theta_i(t)=\chi_i(r_nt)$. Write $N=N_n$ for the retained label count. No upper bound below one on the radii is imposed.

For every $\tau>0$ there are algebra functions $L_i$ and continuous probability weights $\lambda_i$ on the closed bidisk, with

<a id="equation-mixed-disk-functions-and-analytic-lifts-of-setting-and-conclusions-2"></a>

$$
\sum_i L_i=1,\qquad
        \sup_{\overline{\mathbb D}^2}\sum_i|L_i-\lambda_i|
                                  \le \tau
\tag{36.4.55}
$$

 at every index. They can be chosen before any of the following observations. For every moving family of disk algebra Hilbert columns $a,a_i$ of common output dimension, each of supremum norm at most one,

<a id="equation-mixed-disk-functions-and-analytic-lifts-of-setting-and-conclusions-3"></a>

$$
\left\|\left[a(p)-\sum_i L_i a_i(p)\right]\right\|_{\mathcal Q_d}
                 \le \left\|a-\sum_i\theta_i a_i\right\|_* .
\tag{36.4.56}
$$

 In particular, given constant unit-ball vectors $v_i$ at each test, let

$$
\eta=\left\|\left(\sqrt{\theta_i}
                                      (a-v_i)\right)_i\right\|_* .
$$

 The same weights give, on every singular input $x=(x_n)_{\mathcal U}\in K$,

<a id="equation-mixed-disk-functions-and-analytic-lifts-of-setting-and-conclusions-4"></a>

$$
\lim_{\mathcal U}\int\sum_i\lambda_i
       |T_{a(p)}x_n-\overline{v_i}\otimes x_n|^2\,d\mu_n
                              \le (\eta^2+\tau)\|x\|^2 .
\tag{36.4.57}
$$

 Here $T_{a(p)}x_n$ means the column of adjoints. The formula also holds on singular arrays with moving auxiliary dimension. If each $v_i=a(c_i)$ has error at most $\eta_0$ wherever $\theta_i>0$, then $\eta\le\eta_0$. An error tending to zero in this last support comparison is also allowed.

<a id="part-mixed-disk-functions-and-analytic-lifts-amplification-and-the-scalar-mixed-estimate"></a>

#### (ii) Amplification and the scalar mixed estimate

By [(36.4.12)](#equation-uniform-interpolating-products-for-disk-observations-of-statements-2) and [(36.4.50)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns-2)–[(36.4.51)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns-3), each bounded moving disk algebra column $b(t)$ gives a unique sharp class $b^\sharp$ for $b(p)$. We absorb substitution of $p$ in the sharp notation. Thus

<a id="equation-mixed-disk-functions-and-analytic-lifts-of-amplification-and-the-scalar-mixed-estimate"></a>

$$
\pi_r(b^\sharp)=\pi_c(b(p))^*,\qquad
       \pi_c(b^\sharp)=\pi_r(b(p))^* .
\tag{36.4.58}
$$

 Use scaling for any fixed bound. Products below use representatives of the classes. Any pointwise bounded bilinear operation on Hilbert columns with uniform bilinear norm descends to the quotients. Indeed when one input is $FG$, apply the operation to each row of $G$ with the other input. The resulting Hilbert–Schmidt bound is at most the original one times the bilinear norm and the bound for the other input. Then take closures.

Both equalities [(36.4.58)](#equation-mixed-disk-functions-and-analytic-lifts-of-amplification-and-the-scalar-mixed-estimate) hold after identity amplification by any moving auxiliary dimension. To see this for fixed representatives, fix a pairing tolerance. At all sufficiently late indices, on both unit-ball inputs of the appropriate original dimensions and with both parent errors below some common positive threshold, the unamplified pairing error is at most this tolerance, uniformly over the regular laws. Otherwise a subsequence of violations with thresholds tending to zero contradicts [(36.4.58)](#equation-mixed-disk-functions-and-analytic-lifts-of-amplification-and-the-scalar-mixed-estimate). On a singular array discard entries in the auxiliary index for which either input has relative parent error above that threshold. Each input has negligible summed squares on its own bad set. Uniform operator bounds and Cauchy–Schwarz control the discarded pairings. On the retained entries weight the normalized inequalities by products of norms and sum. Let the tolerance decrease. This argument also proves the corresponding amplification for any fixed identity of adjoint pairings valid in all tests. In particular the sharp of a tensor product of two disk columns may be represented by the tensor product of their sharps. Factor its column action by applying first one column and then the amplified other column. Taking adjoints gives the row identity, and the reverse argument gives the other identity. Uniqueness follows from [(36.4.44)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action).

Let $a,b$ be bounded disk algebra columns of the same moving dimension. For the scalar mixed function $q=a^{\mathsf T}\bar b$, put $H=a(p)^{\mathsf T}b^\sharp$. We claim

<a id="equation-mixed-disk-functions-and-analytic-lifts-of-amplification-and-the-scalar-mixed-estimate-2"></a>

$$
\|[H]\|_{\mathcal Q}\le \|q\|_* .
\tag{36.4.59}
$$

 By [(36.4.58)](#equation-mixed-disk-functions-and-analytic-lifts-of-amplification-and-the-scalar-mixed-estimate) the action is $\pi_c(b(p))^*\pi_c(a(p))$. If $p$ is constant on the indices of a test, the action is scalar multiplication by the conjugated mixed value in the limit. This follows directly from [(36.4.58)](#equation-mixed-disk-functions-and-analytic-lifts-of-amplification-and-the-scalar-mixed-estimate) for constant columns. Otherwise restrict to nonconstant indices and use the dilation of [Proposition 36.4.4(viii)](#part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation), together with the reducing decomposition $K=K_0\oplus K_1$ of [Proposition 36.4.5(ii)](#part-a-diagonal-substitution-principle-for-normality-two-reducing-parts-for-the-action-of-all-original-multipliers), which reduces every scalar algebra action including that of $H$.

On $K_0$ use [(36.4.9)](#equation-damped-analytic-peaks-and-a-dichotomy-for-multiplication-on-the-remaining-subspace) in the form of [Proposition 36.4.4(ii)](#part-normality-for-all-disk-substitutions-from-the-part-with-no-detectable-interior-spectrum). The derivative coordinates of the two columns applied to inputs $x,y$ are $\bar a\otimes X'$ and $\bar b\otimes Y'$, respectively, with zero constant part. The derivative measure is $\ell\,dA/\pi$, $\ell(t)=\log(1/|t|^2)$, and $X,Y$ are the Wold representatives. With the first argument conjugated,

$$
\langle y,\pi(H)x\rangle
       =\lim_{\mathcal U}\int_{\mathbb D}
             \overline{q(t)}\langle Y'(t),X'(t)\rangle
                                   \ell(t)\,dA(t)/\pi .
$$

 Cauchy–Schwarz gives the required bound.

For the other part take any packed list from [Proposition 36.4.4](#proposition-normality-for-all-disk-substitutions-from-normalized-parameters) and its indexed spectral space $E=\mathbf1_{\{|S|\le R\}}K^{[j]}$ for fixed $R<1$, with synthesis $J_R$. Write $D_H$ for the indexed action of $H$. It commutes with the normal $S$ and reduces to $E$. Its pairing is again the pairing of the two columns, now using the amplification just proved. On $E$ the column expansion in [(36.4.29)](#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-3) and [Proposition 36.4.5(iii)](#part-a-diagonal-substitution-principle-for-normality-the-synthesized-part) applies. Explicitly, split the spectral disk into finitely many Borel pieces of diameter at most $\xi$. For a representative $\lambda$ of a piece and a center $b_j^0$ of the list, the column of $a$ there is within $C_R\|a\|_\infty\xi$ of the column of constants $\overline{a(\beta_{b_j^0}^{-1}(\bar\lambda))}$ on copy $j$, with $\beta_u(t)=(t-u)/(1-\bar u t)$. The vector Taylor coefficients have norms at most $\|a\|_\infty$. Use $\sum_{k\ge1}kR^{k-1}$ for the error and the remainder bound $(k+2)R^{k+1}\|a\|_\infty$ after degree $k$, by division on the circle. The same points work for $b$. The constant column pairing is bounded by $\|q\|_*$ times the two norms in the test limit. Since the pieces reduce $D_H$, letting $\xi\downarrow0$ gives $\|D_H|_E\|\le\|q\|_*$.

By [(36.4.40)](#equation-a-diagonal-substitution-principle-for-normality-on-two-reducing-parts-for-the-action), both the action and its adjoint intertwine through $J_R$. Thus $(\pi(H)^*\pi(H)-\|q\|_*^2I)_+$ vanishes on $J_R E$, by continuous functional calculus. Those images span a dense subspace of $K_1$. This avoids any dependence on the norm of synthesis. Apply [(36.4.44)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action) to finish [(36.4.59)](#equation-mixed-disk-functions-and-analytic-lifts-of-amplification-and-the-scalar-mixed-estimate-2).

<a id="part-mixed-disk-functions-and-analytic-lifts-the-hilbert-valued-mixed-estimate-and-its-operations"></a>

#### (iii) The Hilbert-valued mixed estimate and its operations

Use disk data

<a id="equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and"></a>

$$
\Theta(t)=A(t)\overline{b(t)},\qquad
      \sup_{n,t}\|A(t)\|_{\mathrm{HS}}<\infty,\qquad
      \sup_{n,t}|b(t)|<\infty ,
\tag{36.4.60}
$$

 where $A(t)$ here denotes a disk algebra matrix, and $b(t)$ a disk algebra column. Define $C=A(p)b^\sharp$ and $D_1=A^\sharp b(p)$, where the sharp on $A$ is taken on its flattened Hilbert column. We have

<a id="equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and-2"></a>

$$
\mathcal L(\Theta)=[C],\qquad
             \|\mathcal L(\Theta)\|_{\mathcal Q_d}\le\|\Theta\|_* .
\tag{36.4.61}
$$

 Indeed $\pi_r(C)$ is the row for flattened $A(p)$ after the column for $b^\sharp$ amplified over the output index $i$. Taking adjoints in the reverse order and using [(36.4.58)](#equation-mixed-disk-functions-and-analytic-lifts-of-amplification-and-the-scalar-mixed-estimate) gives $\pi_r(C)^*=\pi_c(D_1)$. The scalar product $C^{\mathsf T}D_1$ is a lift as in [(36.4.59)](#equation-mixed-disk-functions-and-analytic-lifts-of-amplification-and-the-scalar-mixed-estimate-2) for $|\Theta|^2$. Use the two columns indexed by $(i,l,k)$ with entries $A_{il}b_k$ and $b_l A_{ik}$. Their norms are bounded by the product of the bounds in [(36.4.60)](#equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and). The sharp for the second is the tensor product described in [Proposition 36.4.7(ii)](#part-mixed-disk-functions-and-analytic-lifts-amplification-and-the-scalar-mixed-estimate), up to indexing. Thus

$$
\|\pi_r(C)\|^2
         =\|\pi(C^{\mathsf T}D_1)\|\le\|\Theta\|_*^2 .
$$

 This proves [(36.4.61)](#equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and-2) by [(36.4.44)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action).

Concatenation of the matrices and columns gives addition, since the concatenation of sharps has the two required adjoint identities. Hence [(36.4.61)](#equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and-2) proves independence of the factorization, linearity and extension to the uniform closure of [(36.4.60)](#equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and) in the supremum norm over indices and disk points. Each approximant has its own bounds in [(36.4.60)](#equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and), fixed **before** varying the index or law. These bounds need not stay fixed as the approximation accuracy improves. Completeness and [(36.4.61)](#equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and-2) suffice. In particular $\mathcal L(a)=[a(p)]$ for any bounded analytic disk column by taking $b=1$.

We need the identities

<a id="equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and-3"></a>

$$
\begin{aligned}
    \mathcal L\left(\sum_i a_i\Theta_i^2\right)
                      &=\left[\sum_i a_i(p) C_i^2\right],\\
    \mathcal L\left((a_i\Theta_i)_i\right)
                      &=\left[(a_i(p) C_i)_i\right]
 \end{aligned}
\tag{36.4.62}
$$

 for arbitrary uniformly bounded disk algebra columns $a_i$, with common output length in the first formula. For the first use $b\otimes b$ and the matrix with column at $(l,k)$ equal to $\sum_i a_i A_{il}A_{ik}$. Its Hilbert–Schmidt norm is at most $\sup_i|a_i|\sum_i|A_{i,\cdot}|^2$ by the triangle inequality. For the second multiply row $i$ of $A$ by the column $a_i$ and stack. Both constructions have the required bounds and the first uses the tensor sharp identity. They pass to the uniform closure by continuity, since the pointwise bilinear operation $(u,v)\mapsto\sum_i a_i(p)u_i v_i$ has norm at most $\sup_i\|a_i\|_\infty$, and the stacked linear operation has the same bound. In [(36.4.62)](#equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and-3) one may therefore use any representative $C$ of $\mathcal L(\Theta)$ in the closure case.

<a id="part-mixed-disk-functions-and-analytic-lifts-mixed-approximation-of-the-square-roots-of-a-disk-partition"></a>

#### (iv) Mixed approximation of the square roots of a disk partition

We prove

<a id="equation-mixed-disk-functions-and-analytic-lifts-of-mixed-approximation-of-the-square-roots"></a>

$$
\psi(t)=(\sqrt{\chi_i(r_nt)})_i
             \quad\text{belongs to the uniform closure of (36.4.60)} .
\tag{36.4.63}
$$

 A direct weighted construction permits general [(36.4.54)](#equation-mixed-disk-functions-and-analytic-lifts-of-setting-and-conclusions), even when no packed cover of the derivative support is specified.

Fix an approximation tolerance. On the full disk in the variable $s$, keep only the indicated finite label set for each $n$. Replace $\sqrt{x}$ by $x/\sqrt{x+\delta_0}$ on $[0,1]$, with $\delta_0>0$ small. The pointwise Euclidean error is at most $\sqrt{B\delta_0}$, and the resulting real column $\phi$ has norm at most one and derivative norm at most $C_{\delta_0}\sigma$. Here and below the derivative norm may be bounded by the sum of the norms of the two real partial derivatives. Smooth this column once more, as in [(19.2.46)](adaptive-disk-observations.md#equation-rounding-a-disk-partition-with-carleson-packing-smoothing), by setting

$$
\Phi(s)=\int \phi(s+R(s)v)\zeta(v)\,dA(v),\qquad
              R(s)=\lambda(1-|s|^2)
$$

 for a fixed smooth nonnegative probability bump supported in the open unit disk and a small fixed $0<\lambda<1/16$. The segment gradient bound from [(36.4.54)](#equation-mixed-disk-functions-and-analytic-lifts-of-setting-and-conclusions) gives error at most $C_{\delta_0}D\lambda$. Differentiating the argument of $\phi$, whose Jacobian in $s$ is bounded by $1+2\lambda$, and changing variables in the integral gives

<a id="equation-mixed-disk-functions-and-analytic-lifts-of-mixed-approximation-of-the-square-roots-2"></a>

$$
\|\nabla\Phi(s)\|\le
        \frac{C_{\delta_0,\lambda}}{y(s)^2}
             \int_{|s-v|<2\lambda y(s)}\sigma(v)\,dA(v).
\tag{36.4.64}
$$

 Choose $\delta_0,\lambda$ in this order, before varying $n$.

Use a fixed small Whitney mesh. More explicitly, in the region $2^{-k-1}\le y(s)\le2^{-k}$, $k\ge1$, divide the radial and angular variables into intervals of lengths comparable to $c\,2^{-k}$, where angles are in turns and $c>0$ is a sufficiently small absolute constant. Treat the inner disk with a fixed finite mesh of diameter at most $c$. Use disjoint cells up to edges, with centers $b_j$ in the cells and $y_j=1-|b_j|$. They can be chosen so that the cells are contained in $|s-b_j|\le y_j/16$. Let $Q_j^*=\{v:|v-b_j|\le y_j/2\}$, which covers the integration disks in [(36.4.64)](#equation-mixed-disk-functions-and-analytic-lifts-of-mixed-approximation-of-the-square-roots-2) for points of cell $j$. These enlargements have bounded overlap, since their depths are comparable to $y_j$ and there are boundedly many mesh centers in a disk of radius $O(y_j)$ at comparable depths. Keep the finitely many cells meeting $|s|\le s_n=(1+r_n)/2$ and restrict them to $|s|<s_n$ for the derivative data. Set

$$
\alpha_j=y_j^{-1}\int_{Q_j^*}\sigma\,dA,\qquad
                         u_j=1-|b_j|^2 .
$$

 Then $\|\nabla\Phi\|\le C_{\delta_0,\lambda}\alpha_j/y_j$ on the corresponding cell. Terms with $\alpha_j=0$ need no correction. The measure $\sum\alpha_j u_j\delta_{b_j}$ has box constant bounded only in terms of $D$ and the mesh. In fact all $Q_j^*$ with $b_j\in S(I)$ lie in a fixed enlargement of that box, taking the whole disk for large arcs. Use bounded overlap, $u_j/y_j\le2$ and [(36.4.54)](#equation-mixed-disk-functions-and-analytic-lifts-of-setting-and-conclusions).

Use the analytic dampers $h_j^\gamma$ of [(36.4.4)](#equation-damped-analytic-peaks-and-a-dichotomy-for-a-bounded-analytic-row-for-packed) for these weights, with a sufficiently small fixed damping parameter $\gamma>0$, and put

$$
e_j(s)=\frac{u_j}{1-\bar b_j s}\,h_j^\gamma(s).
$$

 The notation for $h_j^\gamma$ specifies the parameter. These functions are in the disk algebra and satisfy

<a id="equation-mixed-disk-functions-and-analytic-lifts-of-mixed-approximation-of-the-square-roots-3"></a>

$$
|e_j|\le2,\quad \sum_j\alpha_j|e_j|^2\le C,\quad
        |e_j|\ge c_0>0\quad\text{on cell }j .
\tag{36.4.65}
$$

 Indeed the middle bound in the disk follows from the circle estimate of [(36.4.4)](#equation-damped-analytic-peaks-and-a-dichotomy-for-a-bounded-analytic-row-for-packed) by subharmonicity, since omitting its common factor $s$ does not affect that circle estimate. The damping phase gives $h_j^\gamma(b_j)>0$, uniformly close to one for small $\gamma$ by [(36.4.4)](#equation-damped-analytic-peaks-and-a-dichotomy-for-a-bounded-analytic-row-for-packed). Schwarz–Pick in the fixed small pseudohyperbolic disk containing cell $j$ gives a uniform positive lower bound there. The undamped factor is bounded below there by comparison with its value one at the center.

Write $w_j=\beta_{b_j}(s)$, $s_j(w)=\beta_{b_j}^{-1}(w)$. On the image in this coordinate of the restricted cell define the Hilbert-valued density

$$
g_j(w)=
       \frac{(\bar\partial_s\Phi)(s_j(w))\overline{s_j'(w)}}
                       {\alpha_j e_j(s_j(w))^4},
$$

 and set it equal to zero elsewhere. We omit zero weights. Its norm is uniformly bounded by [(36.4.64)](#equation-mixed-disk-functions-and-analytic-lifts-of-mixed-approximation-of-the-square-roots-2)–[(36.4.65)](#equation-mixed-disk-functions-and-analytic-lifts-of-mixed-approximation-of-the-square-roots-3) and $|s_j'(w)|\le C y_j$ on this fixed compact subdisk. With ordinary area use

$$
W_j(w)=\frac1\pi\int\frac{g_j(v)}{w-v}\,dA(v).
$$

 Then $\bar\partial W_j=g_j$ distributionally. On the square $[-1,1]^2$ the potentials are uniformly bounded with modulus of continuity $Ch\log(e/h)$ for $0<h\le1/2$. For two arguments at distance $h$, the integral within $2h$ of either has size $O(h)$ by the integrable singularity, and outside use $O(h/|w-v|^2)$ for the difference kernel. The bounds use only Hilbert norms.

Consequently

$$
\Phi(s)-\sum_j\alpha_j e_j(s)^4 W_j(w_j(s))
$$

 is analytic on $|s|<s_n$, by cancellation of the distributional derivatives on the disjoint cells and continuity. The change of variables contributes $\overline{w_j'(s)}$, canceling the factor $\overline{s_j'(w)}$. The sum is uniformly bounded by [(36.4.65)](#equation-mixed-disk-functions-and-analytic-lifts-of-mixed-approximation-of-the-square-roots-3). After $s=r_nt$ the analytic remainder is a uniformly bounded disk algebra column, hence of the form [(36.4.60)](#equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and).

Approximate all $W_j(w)$ by polynomials in $w,\bar w$ on the square, to a common arbitrarily small tolerance, with degrees and coefficient norms bounded independently of the label dimension, the weights and the mesh length. For instance, use tensor Bernstein polynomials after affine rescaling of the square. Uniform convergence at a degree depending only on the common bound and modulus follows from the two binomial variance bounds by splitting into a small neighborhood and its complement. At fixed degree the monomial coefficients are fixed linear combinations of the sampled values. The error after summation is at most a fixed multiple of the tolerance by $\sum\alpha_j |e_j|^4\le4C$.

In the polynomial sum insert the factor

$$
1-(1-|e_j|^2/4)^M
$$

 at each $j$. The additional error is at most $C'/M$ with the polynomial bounds fixed, since $\sup_{0\le x\le4}x(1-x/4)^M\le4/(M+1)$ and [(36.4.65)](#equation-mixed-disk-functions-and-analytic-lifts-of-mixed-approximation-of-the-square-roots-3) holds. This removes the term with power zero in $|e_j|^2$. Each resulting sum, up to a fixed scalar, has the form

$$
\sum_j
       \big(\sqrt{\alpha_j}\,c_j e_j^{4+k} w_j^{\,a}\big)
                   \overline{\big(\sqrt{\alpha_j}\, e_j^k w_j^{\,b}\big)},
                   \qquad 1\le k\le M ,
$$

 where $c_j$ are the Hilbert coefficients of the chosen monomial. The two factors, viewed as a matrix with columns indexed by $j$ and a column indexed by $j$, have bounded Hilbert–Schmidt and Euclidean norms respectively by [(36.4.65)](#equation-mixed-disk-functions-and-analytic-lifts-of-mixed-approximation-of-the-square-roots-3). This uses $k\ge1$ on the second factor. Each is analytic in $s$, and radial substitution puts both into the disk algebra. Concatenate the finitely many monomials and the analytic remainder. Their bounds may depend on the chosen tolerance, but are uniform in $n$ and the ranks. This proves [(36.4.63)](#equation-mixed-disk-functions-and-analytic-lifts-of-mixed-approximation-of-the-square-roots).

<a id="part-mixed-disk-functions-and-analytic-lifts-from-a-hilbert-column-to-absolute-sum-probability-lifts"></a>

#### (v) From a Hilbert column to absolute-sum probability lifts

Let $P=\mathcal L(\psi)$. By [(36.4.61)](#equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and-2) and the first formula of [(36.4.62)](#equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and-3) with all scalar $a_i=1$,

$$
\|P\|_{\mathcal Q_N}\le1,\qquad
                           \sum_i P_i^2=[1] .
$$

 Here and below sums over the label length are operations on representatives before taking the quotient. Both $\pi_c(P)$ and $\pi_r(P)$ are contractions, and their product in the order $\pi_r(P)\pi_c(P)$ is the identity. Thus $\pi_r(P)=\pi_c(P)^*$. Indeed $\pi_c(P)$ is isometric, and the component of $\pi_r(P)^*x$ on its range equals $\pi_c(P)x$, already of norm $\|x\|$. This holds in every test. [Proposition 36.4.6(iv)](#part-universal-analytic-lifts-of-normal-adjoints-nearly-conjugate-representatives-on-the-closed-bidisk) applies with both classes equal to $P$. For any $0<\epsilon\le1$, take the average $f=(f_i)$ of its two representatives in [(36.4.52)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-nearly-conjugate-representatives-on-the-closed). Then

$$
[f]=P,\qquad |f|\le1+\epsilon,\qquad
                  |\operatorname{Im} f|\le\epsilon
$$

 everywhere on the closed bidisk.

Fix a label $i_0$ at each index. Put $s_i=|f_i|^2,\ S_0=\sum_i s_i$, and define

<a id="equation-mixed-disk-functions-and-analytic-lifts-of-from-a-hilbert-column-to-absolute"></a>

$$
\begin{aligned}
   L_i&= f_i^2+\mathbf1_{i=i_0}\left(1-\sum_j f_j^2\right),\\
   \lambda_i&=s_i/\max(1,S_0)+\mathbf1_{i=i_0}(1-S_0)_+ .
 \end{aligned}
\tag{36.4.66}
$$

 These have the asserted regularity and both sums are one. We have $\sum_i|f_i^2-s_i|\le2|f|\,|\operatorname{Im} f|\le4\epsilon$, and $(S_0-1)_+\le3\epsilon$. Passing from $(s_i+\mathbf1_{i=i_0}(1-S_0))_i$ to $\lambda$ costs at most $2(S_0-1)_+$ in absolute sum. This proves $\sum_i|L_i-\lambda_i|\le14\epsilon$. The extra term in $L_{i_0}$ has zero scalar class. Its product with any bounded algebra column still has zero class. Now [(36.4.61)](#equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and-2)–[(36.4.62)](#equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and-3) applied to $a-\sum_i a_i\psi_i^2$ prove [(36.4.56)](#equation-mixed-disk-functions-and-analytic-lifts-of-setting-and-conclusions-3).

<a id="part-mixed-disk-functions-and-analytic-lifts-the-physical-mean-square-estimate"></a>

#### (vi) The physical mean square estimate

Use the second formula of [(36.4.62)](#equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and-3) with $a_i=a-v_i$ and [(36.4.61)](#equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and-2). They give

<a id="equation-mixed-disk-functions-and-analytic-lifts-of-the-physical-mean-square-estimate"></a>

$$
\left\|\left[(f_i(a(p)-v_i))_i\right]\right\|_{\mathcal Q_{Nd}}
                          \le\eta ,
\tag{36.4.67}
$$

 where in this display the quotient is the **column quotient for the entire stacked dimension**. Consequently its column of component adjoints maps $x$ to a vector of norm at most $\eta\|x\|$ in the test limit. This also holds on auxiliary arrays by applying the supremum bound for any representative of the class and taking the infimum. Zero classes act by zero on arrays by the same Hilbert–Schmidt estimate as in [Proposition 36.4.6(i)](#part-universal-analytic-lifts-of-normal-adjoints-quotient-and-all-law-action).

Write $u=T_{a(p)}x$ and $y_i=u-\bar v_i\otimes x$, with the same formulas for representatives. Then $u$ is singular on the amplified space by adjoint commutation and $\|u\|\le\|x\|$. The stack in [(36.4.67)](#equation-mixed-disk-functions-and-analytic-lifts-of-the-physical-mean-square-estimate) acts by $(T_{f_i}y_i)_i$. Since $f_i y_i$ belongs to the analytic space, orthogonal projection gives, on each finite test,

$$
\sum_i\|T_{f_i}y_i-f_i y_i\|_2^2
 \le \int \sum_i|\bar f_i-f_i|^2|y_i|^2\,d\mu
 \le 8\epsilon^2(\|u\|_2^2+\|x\|_2^2).
$$

 There is no factor for the number of labels because $u$ is common and $|v_i|\le1$. It follows that the limiting integral in [(36.4.57)](#equation-mixed-disk-functions-and-analytic-lifts-of-setting-and-conclusions-4) with weights $s_i$ is at most $(\eta+4\epsilon)^2\|x\|^2$.

For any singular array $z$, the scalar class identity $[\sum f_i^2]=[1]$ gives

$$
\lim_{\mathcal U}\int \overline{\sum_i f_i^2}|z|^2\,d\mu
                                      =\|z\|^2 .
$$

 Indeed use $\langle z,T_{\sum f_i^2}z\rangle$, with the first argument conjugated. Thus $\lim_{\mathcal U}\int S_0|z|^2\,d\mu\ge\|z\|^2$, and

$$
\lim_{\mathcal U}\int(1-S_0)_+ |z|^2\,d\mu
                 \le 3\epsilon\|z\|^2
$$

 by the uniform bound on $(S_0-1)_+$. By [(36.4.66)](#equation-mixed-disk-functions-and-analytic-lifts-of-from-a-hilbert-column-to-absolute) the weight change can increase the integral by at most the contribution of $(1-S_0)_+ |y_{i_0}|^2$. Bound this by applying the preceding estimate to $u,x$ with the pointwise factor two on their squared norms. The increase is at most $12\epsilon\|x\|^2$. Since $0\le\eta\le2$, taking $\epsilon\le\min(1,\tau/50)$ proves both [(36.4.55)](#equation-mixed-disk-functions-and-analytic-lifts-of-setting-and-conclusions-2) and [(36.4.57)](#equation-mixed-disk-functions-and-analytic-lifts-of-setting-and-conclusions-4) for the same choices.

<a id="part-mixed-disk-functions-and-analytic-lifts-choice-for-a-schur-column-and-limitations"></a>

#### (vii) Choice for a Schur column and limitations

Given a disk algebra Schur column $a$ and target oscillation $0<\xi<1$, use [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives)–[(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) at tolerance $\xi$ for $a$. At each index choose $r_n$ so close to one that $\sup_t |a(t)-a(r_nt)|\le1/n$ by individual uniform continuity. Take $c_i$ in the support of the retained $\chi_i$. Then $v_i=a(c_i)$ has error at most $\xi+1/n$ on the support of $\theta_i$. Thus [(36.4.56)](#equation-mixed-disk-functions-and-analytic-lifts-of-setting-and-conclusions-3) has right side at most $\xi$ and [(36.4.57)](#equation-mixed-disk-functions-and-analytic-lifts-of-setting-and-conclusions-4) has coefficient at most $\xi^2+\tau$. All constants in [(36.4.54)](#equation-mixed-disk-functions-and-analytic-lifts-of-setting-and-conclusions) here depend only on $\xi$. One may prescribe several simultaneous columns by stacking with fixed weights. For general partitions the results use radial restriction, with finitely many labels at each index. A finite continuous closed-disk partition satisfying [(36.4.54)](#equation-mixed-disk-functions-and-analytic-lifts-of-setting-and-conclusions) can also be used without radial restriction, since one may choose the radii to give errors tending to zero in absolute sum for the weights, hence in Euclidean norm for the square roots. Pad by zeros if necessary.

The algebra coefficients may depend on the parent sequence, the parameter and the partition, including the radii and slack. They are independent of all regular laws. The disk columns in [(36.4.56)](#equation-mixed-disk-functions-and-analytic-lifts-of-setting-and-conclusions-3) may vary with the label after the coefficients have been chosen. The physical estimate [(36.4.57)](#equation-mixed-disk-functions-and-analytic-lifts-of-setting-and-conclusions-4) uses **constant** comparison vectors. Replacing them there by unrelated label-dependent operator outputs loses the common pointwise bound in [Proposition 36.4.7(vi)](#part-mixed-disk-functions-and-analytic-lifts-the-physical-mean-square-estimate). The weights need not be supported on the literal sets $\{\theta_i(p)>0\}$ at physical points, and the operator $T_{a(p)}$ is a compressed adjoint. This proof does not compare the original parent pointwise with its quotient values and does not yield unrestricted uniform division. A further test is to handle a bidisk family depending on the chosen labels with no Hilbert factorization through the disk parameter.

<a id="proposition-two-adjoint-orientations-under-substitution-of-a-disk-column"></a>

### Proposition 36.4.8. Two adjoint orientations under substitution of a disk column (conditional)

We extend [(36.4.51)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns-3) to vector outputs of bounded length products of matrix functions, with all the matrix sizes and the output dimension allowed to grow. The disk-column case uses no scalar factorization of a vector. The main inputs are the all-law norm identity of [Proposition 36.4.6](#proposition-universal-analytic-lifts-of-normal-adjoints-modulo-the-parent-ideal), the synthesis theorem of [Proposition 36.4.4](#proposition-normality-for-all-disk-substitutions-from-normalized-parameters) and the two reducing parts of [Proposition 36.4.5](#proposition-a-diagonal-substitution-principle-for-normality-on-singular-spaces).

<a id="part-two-adjoint-orientations-under-substitution-of-statement-and-conventions"></a>

#### (i) Statement and conventions

Use the parents $F_j\in A(\mathbb D^2)^{1\times m}$ of [Proposition 36.4.6](#proposition-universal-analytic-lifts-of-normal-adjoints-modulo-the-parent-ideal) with $m,\delta$ fixed and $\delta\le |F_j|\le1$ on the closed bidisk. For a regular probability $\nu$ on the distinguished torus, with density bounded above and below by positive constants for that test, put $\mathcal H_\nu=\overline A^{L^2(\nu)}$, $A=A(\mathbb D^2)$. Use arbitrary subsequences and free ultrafilters, suppressing the sequence index. Write $K_\nu(e)$ for the kernel of the ultraproduct of the parent adjoints on $\mathcal H_\nu^e$, with $e$ finite at each test and no uniform bound. Write $K_\nu=K_\nu(1)$. The convention for a finite sum of such spaces with separate regular laws is the same. Inner products are conjugate-linear in the first entry.

For an analytic algebra matrix $G$ of size $d\times e$, denote multiplication by $M_G$ and put

$$
C_G^0=M_{G^{\mathsf T}}^*,\qquad D_G^0=M_G^*,
 \qquad
 C_G:K(e)\longrightarrow K(d),\quad D_G:K(d)\longrightarrow K(e)
$$

 for the corresponding ultraproduct restrictions. Thus $C_G$ has the entrywise adjoints in the original order. Both maps have bound $\|G\|_\infty$ in operator norm, since transpose preserves that norm. They preserve singularity by adjoint commutation with the parent on each auxiliary copy. All matrices act before passing to the ultraproduct. A star on $C_G,D_G$ means the Hilbert adjoint **between singular spaces**. For compatible matrices,

$$
C_{GH}=C_G C_H,\qquad D_{GH}=D_H D_G .
$$

 For a column $g$ these maps are $\pi_c(g),\pi_r(g)$ of [Proposition 36.4.6](#proposition-universal-analytic-lifts-of-normal-adjoints-modulo-the-parent-ideal).

Say a contractive column sequence $g$ has the lifting property when there is a single class $[q]\in\mathcal Q_d$ of norm at most one with

<a id="equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions"></a>

$$
D_q=C_g^*,\qquad C_q=D_g^*
\tag{36.4.68}
$$

 for every regular-law test, including every subsequence and ultrafilter. Here $\mathcal Q_d$ is the quotient of bounded algebra columns in the Euclidean supremum norm by the closure of products $FG$ using bounded $m\times d$ arrays in Hilbert–Schmidt supremum norm, with the product viewed as a column. The class is unique by [(36.4.44)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action).

**Substitution theorem.** Let $p\in A$ be a moving scalar contraction such that the action of $\beta_b(p)$, $\beta_b(t)=(t-b)/(1-\bar b t)$, is normal for every moving $b\in\mathbb D$ in all those tests. Let $a\in A(\mathbb D)^n$ be a Schur column and $M\in A^{d\times n}$ a matrix contraction. All data and both dimensions may move. Then

<a id="equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions-2"></a>

$$
\boxed{\quad
 \text{if every moving }g_c=M a(c),\quad c\in\mathbb D,\quad
 \text{has (36.4.68), then }g=M a(p)\text{ has (36.4.68).}\quad}
\tag{36.4.69}
$$

 The notation “every moving” allows independent choices at all sequence indices. One may extend a choice on a subsequence arbitrarily elsewhere. The proof takes the norm bounds before any choice of label count or law.

In particular $a(p)$ has [(36.4.68)](#equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions), taking $M=I$. Constant numerical columns lift by entrywise conjugation. Inductively, for any fixed $k$, the entire column

<a id="equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions-3"></a>

$$
A_k(p_k)\cdots A_1(p_1)v
\tag{36.4.70}
$$

 has [(36.4.68)](#equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions) when the $A_i$ are disk algebra matrix contractions, the $p_i$ satisfy the normalized hypothesis above and $v$ is any moving numerical unit-ball input of appropriate size. Freeze $a(t)=A_1(t)v$ first. Every frozen value is an allowable input to the shorter word. The norm of the lifted class is at most one throughout. Thus [(36.4.52)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-nearly-conjugate-representatives-on-the-closed)–[(36.4.53)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-nearly-conjugate-representatives-on-the-closed-2) apply to these columns. [Proposition 36.4.5(vi)](#part-a-diagonal-substitution-principle-for-normality-normalized-substitutions-and-iterated-words) gives additional sources of parameters satisfying the hypothesis.

<a id="part-two-adjoint-orientations-under-substitution-of-a-simultaneous-finite-test"></a>

#### (ii) A simultaneous finite test

For a contractive sequence $g$, [(36.4.68)](#equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions) is equivalent to the following statement. For each $\eta>0$ there is a $\kappa>0$ such that at every sufficiently late index there is an algebra column $q$ of norm at most one satisfying

<a id="equation-two-adjoint-orientations-under-substitution-of-a-a-simultaneous-finite-test"></a>

$$
\begin{aligned}
 |\langle x,qy\rangle-\langle x,C_g^0 y\rangle|&\le\eta,\\
 |\langle u,q^{\mathsf T}z\rangle-\langle u,D_g^0 z\rangle|&\le\eta
 \end{aligned}
\tag{36.4.71}
$$

 for all regular laws, all unit-ball inputs $x,z\in\mathcal H_\nu^d$, $y,u\in\mathcal H_\nu$ with each corresponding parent adjoint norm at most $\kappa$. Either pair can be tested separately. The same $q$ must work in both lines.

Indeed choose a representative of [(36.4.68)](#equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions) of norm at most $1+\tau$ and divide by $1+\tau$. In every singular test the two errors in operator norm are at most $\tau$. For $\tau<\eta$ violations of [(36.4.71)](#equation-two-adjoint-orientations-under-substitution-of-a-a-simultaneous-finite-test) for this sequence with thresholds decreasing to zero along a subsequence would contradict that bound. Conversely take [(36.4.71)](#equation-two-adjoint-orientations-under-substitution-of-a-a-simultaneous-finite-test) for each fixed $\eta$, filling initial indices by zero. On singular tests both errors are at most $\eta$ in operator norm by limiting the pairings, truncating input norms to one as necessary. By [(36.4.44)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action) the classes are Cauchy as $\eta$ decreases to zero, using the first line. Both actions are continuous for the quotient norm by [Proposition 36.4.6(i)](#part-universal-analytic-lifts-of-normal-adjoints-quotient-and-all-law-action). The limit proves [(36.4.68)](#equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions).

When every moving selection from a family satisfies [(36.4.68)](#equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions), the thresholds and starting indices in [(36.4.71)](#equation-two-adjoint-orientations-under-substitution-of-a-a-simultaneous-finite-test) are uniform over the family. Otherwise choose increasingly late indices at which some member admits no such $q$ for threshold $1/l$, $l\to\infty$, and complete that selection to a sequence. This contradicts [(36.4.71)](#equation-two-adjoint-orientations-under-substitution-of-a-a-simultaneous-finite-test).

<a id="part-two-adjoint-orientations-under-substitution-of-multiplication-maps-between-different-laws"></a>

#### (iii) Multiplication maps between different laws

Allow a single law $\nu$ and a finite list of laws $(\mu_i)$, written together as $\mu$ with physical space $\bigoplus_i\mathcal H_{\mu_i}$. Let $y_i$ be scalar algebra polynomials and $z_i$ column algebra polynomials of length $d$, with

<a id="equation-two-adjoint-orientations-under-substitution-of-a-multiplication-maps-between-different-laws"></a>

$$
\sum_i (|y_i|^2+|z_i|^2)\,d\mu_i\ \le B^2\,d\nu
\tag{36.4.72}
$$

 for a uniform finite $B$. This is a domination of measures. All data can move. Form the physical maps

$$
\begin{array}{lll}
 Y:\mathcal H_\nu\to\mathcal H_\mu,& Yf=(y_i f)_i,&
 Y_d=Y\otimes I_d,\\
 Z:\mathcal H_\nu^d\to\mathcal H_\mu,& Zf=(z_i^{\mathsf T}f)_i,&
 \widetilde Z:\mathcal H_\nu\to\mathcal H_\mu^d,\quad
                      \widetilde Z f=(z_i f)_i .
 \end{array}
$$

 They have norms at most $B$, also after tensoring by an independent numerical identity. Denote by $L,L_d,R,S$ the full adjoints of $Y,Y_d,Z,\widetilde Z$ respectively, restricted on their inputs to the corresponding singular spaces. Their outputs are singular because the original maps intertwine multiplication by each parent entry. In particular

$$
L:K_\mu\to K_\nu,\quad L_d:K_\mu(d)\to K_\nu(d),\quad
 R:K_\mu\to K_\nu(d),\quad S:K_\mu(d)\to K_\nu.
$$

The identities to prove for $g$ are

<a id="equation-two-adjoint-orientations-under-substitution-of-a-multiplication-maps-between-different-laws-2"></a>

$$
\boxed{\quad
 C_{g,\nu}^* L_d=L C_{g,\mu}^*,\qquad
 C_{g,\nu}^* R=S D_{g,\mu}^* .\quad}
\tag{36.4.73}
$$

 If they hold in every such test, then $g$ has [(36.4.68)](#equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions). We give the separation proof below.

First record the converse with arbitrary extra labels. If $g_\lambda$ on a finite moving label list is taken from a family having [(36.4.68)](#equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions) for every moving selection, [(36.4.73)](#equation-two-adjoint-orientations-under-substitution-of-a-multiplication-maps-between-different-laws-2) holds for the indexed diagonal actions on these labels with the four maps amplified by the identity on labels. The same $g_\lambda$ is used on both sides and at every law copy $i$. Indeed choose $q_\lambda$ by uniform [(36.4.71)](#equation-two-adjoint-orientations-under-substitution-of-a-a-simultaneous-finite-test). Its indexed $D,C$ actions are within $\eta$ of the restricted adjoints of the indexed $C,D$ actions of $g_\lambda$, respectively. For the proof as in [(36.4.49)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns), in a singular input pair discard the components where one parent error exceeds $\kappa$ times that component's norm. Use the indices $(\lambda,i)$ on the sum. Each bad set has negligible squared mass for its own input. The omitted pairings cost $o(1)$ by Cauchy–Schwarz. Use [(36.4.71)](#equation-two-adjoint-orientations-under-substitution-of-a-a-simultaneous-finite-test) on normalized pairs on the remaining components and sum with the products of norms as weights. For each $q_\lambda$ the physical multiplication identities

$$
Y_d M_{q_\lambda}=M_{q_\lambda}Y,\qquad
             Z M_{q_\lambda}=M_{q_\lambda^{\mathsf T}}\widetilde Z
$$

 are exact. Take their adjoints and restrict to singular inputs. The discrepancy in either indexed identity [(36.4.73)](#equation-two-adjoint-orientations-under-substitution-of-a-multiplication-maps-between-different-laws-2) is at most $2B\eta$. Let $\eta\downarrow0$. This proves the indexed assertion without identifying the restricted adjoint of an indexed map with a sum of individually restricted adjoints.

<a id="part-two-adjoint-orientations-under-substitution-of-the-separation-implication-of"></a>

#### (iv) The separation implication of [(36.4.73)](#equation-two-adjoint-orientations-under-substitution-of-a-multiplication-maps-between-different-laws-2)

Suppose [(36.4.73)](#equation-two-adjoint-orientations-under-substitution-of-a-multiplication-maps-between-different-laws-2) holds for every test satisfying [(36.4.72)](#equation-two-adjoint-orientations-under-substitution-of-a-multiplication-maps-between-different-laws), for each fixed finite bound $B$. We apply the simultaneous separation of [Proposition 36.4.6(ii)](#part-universal-analytic-lifts-of-normal-adjoints-scalar-adjoint-lifting) with vector coefficients. First allow $q$ in the Euclidean unit ball of $H^\infty(\mathbb D^2)^d$. This ball is weak-star compact in the boundary $L^\infty$ space at each index, by the analytic Fourier conditions. The tests are weak-star continuous by regularity and Cauchy–Schwarz.

If the holomorphic version of [(36.4.71)](#equation-two-adjoint-orientations-under-substitution-of-a-a-simultaneous-finite-test) fails for a fixed $\eta>0$, use a sequence of violations with thresholds decreasing to zero. At each index take a finite witnessing list by compactness and separate its image from the closed polydisk of errors of radius $\eta$ around the target values. Normalize the complex separating coefficients to absolute sum one. Split their absolute values by square roots between the two inputs, putting the phases in one input. Use disjoint copies $i$ for the pairs of each orientation, filling the missing pair by zero. Approximate all inputs by algebra polynomials with total squared error tending to zero, possible by the definition of each physical space. All pairing bounds change by $o(1)$, uniformly over the contractive analytic columns. We get

<a id="equation-two-adjoint-orientations-under-substitution-of-a-the-separation-implication-of"></a>

$$
\begin{aligned}
  \|x\|^2+\|u\|^2,\quad\|y\|^2+\|z\|^2&\le 1+o(1),\\
  \operatorname{Re}\big(\langle x,C_g^0 y\rangle+
                   \langle u,D_g^0 z\rangle\big)&\ge b+\eta-o(1),\\
  b=\|\Lambda\|_{(A^d)^*},\quad
  \Lambda(f)&=\langle x,Y_d f\rangle+\langle u,Zf\rangle .
 \end{aligned}
\tag{36.4.74}
$$

 Here $x=(x_i),u=(u_i),y=(y_i),z=(z_i)$ and all four parent adjoint norms tend to zero. The algebra ball is contained in the holomorphic ball, so its support function $b\le1+o(1)$ suffices.

Represent $\Lambda$ by a vector density $H$ with respect to normalized Haar $m_2$, of bounded essential supremum for that index and variation $\|H\|_1\le b+o(1)$. As in [(36.4.44)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action), convolve a norm-preserving Hahn–Banach measure extension by a product Fejér kernel and add the original bounded density from [(36.4.74)](#equation-two-adjoint-orientations-under-substitution-of-a-the-separation-implication-of) minus its own convolution by the same kernel. This keeps all analytic moments and the added term can be made arbitrarily small in $L^1$ separately at each index. For fixed $\epsilon>0$, take

$$
d\nu=\frac{|H|\,dm_2+\epsilon\sum_i(|y_i|^2+|z_i|^2)\,d\mu_i+
                           \epsilon\,dm_2}{W},
 \qquad W\le b+2\epsilon+o(1).
$$

 This is a regular law satisfying [(36.4.72)](#equation-two-adjoint-orientations-under-substitution-of-a-multiplication-maps-between-different-laws) with $B^2$ bounded by a fixed upper bound on $W/\epsilon$. On the physical space the representing vector $Y_d^*x+Z^*u$ has norm at most $\sqrt{W\|H\|_1}$ by density of $A^d$ and Cauchy–Schwarz. It is singular in the limit.

Pass to the ultraproduct. The complex target on the second line of [(36.4.74)](#equation-two-adjoint-orientations-under-substitution-of-a-the-separation-implication-of), before taking its real part, has limit

$$
\begin{aligned}
 \langle C_{g,\mu}^*x,Y1\rangle+
 \langle D_{g,\mu}^*u,\widetilde Z1\rangle
   &=\langle L C_{g,\mu}^*x+S D_{g,\mu}^*u,1\rangle\\
   &=\langle C_{g,\nu}^*(L_d x+R u),1\rangle .
 \end{aligned}
$$

 The first line uses singularity of both inputs in each pair. It also uses the restriction of the full adjoints of $Y,\widetilde Z$ on singular inputs, so no singularity is demanded of $1$. The second line is [(36.4.73)](#equation-two-adjoint-orientations-under-substitution-of-a-multiplication-maps-between-different-laws-2). The modulus is at most $\sqrt{b_*(b_*+2\epsilon)}$, where $b_*=\lim_{\mathcal U}b$. Let $\epsilon\downarrow0$ only after this limit, obtaining the contradiction to [(36.4.74)](#equation-two-adjoint-orientations-under-substitution-of-a-the-separation-implication-of).

Finally use the holomorphic conclusion at tolerance $\eta/2$ and threshold $2\kappa$. At each sufficiently late index rotate both physical coordinates close enough to the identity that the changes in $F,g$ in uniform norm are at most $\kappa,\eta/4$, respectively. Transport of the laws and inputs preserves the analytic spaces and norms. Thus the rotated $q$ have error at most $3\eta/4$ at threshold $\kappa$, in both orientations. Average by a product Fejér kernel with mass outside those angles below $\eta/8$, using the error bound two elsewhere. This gives a polynomial column of Euclidean norm at most one fulfilling [(36.4.71)](#equation-two-adjoint-orientations-under-substitution-of-a-a-simultaneous-finite-test). The degree may depend on the index. This proves the implication of [(36.4.73)](#equation-two-adjoint-orientations-under-substitution-of-a-multiplication-maps-between-different-laws-2).

<a id="part-two-adjoint-orientations-under-substitution-of-transferring-the-four-maps-to-the-two-reducing-parts"></a>

#### (v) Transferring the four maps to the two reducing parts

In proving [(36.4.69)](#equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions-2) it now suffices to prove [(36.4.73)](#equation-two-adjoint-orientations-under-substitution-of-a-multiplication-maps-between-different-laws-2). The indexed version for every list of frozen values $M a(c_\lambda)$ is available from [Proposition 36.4.8(iii)](#part-two-adjoint-orientations-under-substitution-of-multiplication-maps-between-different-laws). Work on an arbitrary test of [(36.4.72)](#equation-two-adjoint-orientations-under-substitution-of-a-multiplication-maps-between-different-laws). If $p$ is constant on an ultrafilter-large set, approximate $a(p)$ there by $a(c)$, $c$ interior, to an error tending to zero by individual continuity. This proves [(36.4.73)](#equation-two-adjoint-orientations-under-substitution-of-a-multiplication-maps-between-different-laws-2) in that case. Otherwise restrict to nonconstant $p$.

Use the dilation of [Proposition 36.4.4(viii)](#part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation) at each law, with the same conditional law of $t$ given the physical point, namely Poisson at $p$, or the point mass for a circle value. On the sum use the direct sum of dilations. All normalized actions needed on the sums, including additional common auxiliary spaces and indexed lists, are normal by [Proposition 36.4.4(viii)](#part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation). In its uniformity argument a failure of the single-copy inequalities uniformly over laws would itself give a moving sequence of laws, excluded by the all-law hypothesis. The hypothesis applies to every moving center as required there.

The four analytic maps in [Proposition 36.4.8(iii)](#part-two-adjoint-orientations-under-substitution-of-multiplication-maps-between-different-laws) extend by the very same formulas to the dilation spaces. Their bounds follow by integrating [(36.4.72)](#equation-two-adjoint-orientations-under-substitution-of-a-multiplication-maps-between-different-laws) against the common conditional law. They carry the polynomial generating sets into the target dilation spaces, commute with multiplication by $t$, and intertwine conditional expectation onto the original spaces. The last assertion holds first on $t^k f$ by substituting $p^k f$, then by closure. Thus their dilation adjoints preserve the original spaces and have precisely the prescribed actions there. In Wold coordinates these analytic maps are bounded rectangular operator multipliers between Hardy spaces, by the shift intertwining. We use singular spaces with the constraint of [Proposition 36.4.4(viii)](#part-normality-for-all-disk-substitutions-from-uniformity-on-sums-and-the-bidisk-dilation) on each side. This constraint identifies precisely the original singular spaces. All these facts hold with independent auxiliary identities.

Here and below use $K_0,K_1$ of [Proposition 36.4.5(ii)](#part-a-diagonal-substitution-principle-for-normality-two-reducing-parts-for-the-action-of-all-original-multipliers) separately at each law system and each auxiliary dimension, with a **common** packed list and disk row for a whole auxiliary space. In the following paragraph $T$ denotes any of $L,L_d,R,S$ or the actions $C_G,D_G$ of bounded original matrices between specified auxiliary dimensions. We also allow either orientation of a disk matrix acting in the dilation variable when its evaluation at $p$ preserves the original singular spaces. The uniform bounds are understood before passing to the ultraproduct. The source and target are denoted by $U,V$. Each $T$ comes from an adjoint multiplier $T_A$ between the Wold spaces and takes the source singular space into the target, also on indexed sums. This applies in particular to $M$ and the disk column $a$. The action of the product $g$ can be factored on singular spaces by the formulas of [Proposition 36.4.8(i)](#part-two-adjoint-orientations-under-substitution-of-statement-and-conventions). No identity of these product symbols on the whole dilation is needed.

For a packed list of centers $b_j$ and a fixed $0<r<1$, use the synthesis $J_{U,r}:E_U\to K_U$ of [(36.4.28)](#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-2), where $E_U$ is the spectral subspace $|S_U|\le r$ for the indexed normal shift $S_U=\operatorname{diag}(T_{\beta_{b_j}})|_{K_U^{[j]}}$, and likewise for $V$. The indexed map $T^{[j]}$ intertwines the normal shifts and all their spectral projections. This follows by normal intertwining on the direct sum. Put $T_E=T^{[j]}|_{E_U}:E_U\to E_V$. Then

<a id="equation-two-adjoint-orientations-under-substitution-of-a-transferring-the-four-maps-to-the"></a>

$$
T J_{U,r}=J_{V,r}T_E,\qquad
          T^* J_{V,r}=J_{U,r} T_E^*.
\tag{36.4.75}
$$

 The first identity follows from the rectangular operator coefficient calculation after [(36.4.28)](#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-2), applied to $A$ at each center. The coefficient tail estimate there is bounded by the symbol norm times $r^{N+1}$ for input truncation at $N$. The double series is summable by $\sum_{l,k}(l+1)^3r^{l+k}<\infty$. For the second, the common disk row maps satisfy $X_{l,V}T=T^{[j]}X_{l,U}$. Take adjoints between singular spaces and use [(36.4.35)](#equation-normality-for-all-disk-substitutions-from-normalized-adjoint-approximation-of-synthesis) on a given $v\in E_V$ and on $T_E^*v$, with the same analytic rows on the same list. The successive limits of [(36.4.35)](#equation-normality-for-all-disk-substitutions-from-normalized-adjoint-approximation-of-synthesis) suffice on these two vectors. Thus $T$ and its restricted adjoint preserve the respective $K_1$ parts by closed span, and also the orthogonal complements $K_0$ by [Proposition 36.4.5(ii)](#part-a-diagonal-substitution-principle-for-normality-two-reducing-parts-for-the-action-of-all-original-multipliers).

<a id="part-two-adjoint-orientations-under-substitution-of-the-synthesized-part"></a>

#### (vi) The synthesized part

On the spectral subspaces $E$ of [Proposition 36.4.8(v)](#part-two-adjoint-orientations-under-substitution-of-transferring-the-four-maps-to-the-two-reducing-parts), partition the disk $|s|\le r$ into finitely many Borel pieces of diameter at most $\eta$. In each piece choose a point $\lambda$ therein and use the moving list $c_j=\beta_{b_j}^{-1}(\bar\lambda)$ on that piece. The relevant indexed maps intertwine the spectral projections at their respective sources and targets. This holds for their restricted stars as well, by normal intertwining. It applies also to the indexed frozen maps with different symbols at the different centers.

For either orientation of $a$, expand $a\circ\beta_{b_j}^{-1}$ in Taylor coefficients of vector norm at most one. In the adjoint action these become conjugated numerical columns or their transposes. The expansion on $E$ is [(36.4.29)](#equation-normality-for-all-disk-substitutions-from-normalized-synthesis-for-a-packed-list-and-3), since the remainder after degree $N$ factors through the $(N+1)$-st shift power with norm cost at most $N+2$, by division on the circle. Thus on the selected piece either orientation differs from the corresponding constant action of $a(c_j)$ by at most

$$
\eta \sum_{k\ge1}k r^{k-1}=\eta/(1-r)^2 .
$$

 Indeed the conjugate of the disk variable for the scalar adjoint is represented there by the normal shift, within $\eta$ of $\lambda$. The same estimate holds for the restricted stars between these pieces. Multiplication by the matrix action of $M$ in the correct order preserves the bound. Apply the indexed frozen identities [(36.4.73)](#equation-two-adjoint-orientations-under-substitution-of-a-multiplication-maps-between-different-laws-2) from [Proposition 36.4.8(iii)](#part-two-adjoint-orientations-under-substitution-of-multiplication-maps-between-different-laws). The discrepancy in either identity for the maps restricted to $E$ is at most $2B\eta/(1-r)^2$ on each piece. Orthogonality at source and target gives that bound on the entire $E$. Let $\eta\downarrow0$ at fixed $r$.

Use [(36.4.75)](#equation-two-adjoint-orientations-under-substitution-of-a-transferring-the-four-maps-to-the) for each factor to transfer these identities to the synthesis images. For instance, on a synthesis $J_{\mu,r} v$ of scalar input the second discrepancy is the synthesis on the $\nu$ side of

$$
(C_{g,\nu})_E^* R_E v-S_E (D_{g,\mu})_E^* v,
$$

 which vanishes. The same computation for the first starts with a $d$-dimensional auxiliary input. By taking the closed spans at all packed lists and radii we have [(36.4.73)](#equation-two-adjoint-orientations-under-substitution-of-a-multiplication-maps-between-different-laws-2) on $K_1$.

<a id="part-two-adjoint-orientations-under-substitution-of-maps-on-the-remaining-part-and-both-orientations-of"></a>

#### (vii) Maps on the remaining part and both orientations of [(36.4.9)](#equation-damped-analytic-peaks-and-a-dichotomy-for-multiplication-on-the-remaining-subspace)

We give details of the estimates used for the rectangular maps. In Wold coordinates use $\mathcal J X=(X(0),X')$ with derivative norm in $L^2(\ell\,dA)$, $\ell(t)=\log(1/|t|^2)$ and area divided by $\pi$. By Green this is an isometry. On $K_0$ the constant term vanishes in the ultraproduct by [(36.4.6)](#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots) as used in [Proposition 36.4.4(ii)](#part-normality-for-all-disk-substitutions-from-the-part-with-no-detectable-interior-spectrum). We identify $\mathcal J x$ with the derivative component there. All occurrences of $K_0$ use the whole coefficient space, including the indicated auxiliary dimensions.

Let $T=T_A$ be one of the actions of [Proposition 36.4.8(v)](#part-two-adjoint-orientations-under-substitution-of-transferring-the-four-maps-to-the-two-reducing-parts), with $A$ an analytic multiplier from the target coefficient space of $T$ to its source coefficient space. For $X$ representing $x\in K_{0,U}$ put $Y=T_A X$ on the full Wold spaces and

$$
\mathcal D(t)=X(t)^* A(t)-\mathbb E_t[X^* A],
$$

 where $\mathbb E_t$ is Poisson expectation of the boundary function. As in [(36.4.7)](#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots-2)–[(36.4.8)](#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots-3), the nontangential maximal function of $\|\mathcal D\|$ has second norm $o(1)$. Here are the details of the change of spaces. Scale $T$ to a contraction and take the same symbol $A$ on each member of a packed list. In [(36.4.7)](#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots-2) the factor $(A-A(b_j))/\beta_{b_j}$ has norm at most two and the required range for [(36.4.5)](#equation-damped-analytic-peaks-and-a-dichotomy-for-a-bounded-analytic-row-for-packed-2). The inverse image of the stack of damped scalar rows on $X$ belongs to the singular source on $|S_U|=1$ by [(36.4.3)](#equation-damped-analytic-peaks-and-a-dichotomy-for-reading-the-dichotomy). Its image under $T^{[j]}$ belongs to the singular target on $|S_V|=1$ by normal intertwining. Its low slots therefore have summed squared norm $o(1)$, which is the second integral estimate of [(36.4.7)](#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots-2). The first integral there equals $-\sqrt{u_j}\mathcal D(b_j)$ for the unit coefficients, $u_j=1-|b_j|^2$. Use [(36.4.5)](#equation-damped-analytic-peaks-and-a-dichotomy-for-a-bounded-analytic-row-for-packed-2), then send the damping parameter to zero. This gives [(36.4.8)](#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots-3) for unit coefficients on every packed list. The thinning estimate of [Proposition 36.4.4(ii)](#part-normality-for-all-disk-substitutions-from-the-part-with-no-detectable-interior-spectrum) gives the weighted version, and cone selection as in [Proposition 36.4.1(iv)](#part-damped-analytic-peaks-and-a-dichotomy-two-low-slots) gives the maximal bound. No sum of estimates for the individual matrix entries is used.

For a smooth contraction $\theta$ on an independent auxiliary factor, with gradient bounded by $C/(1-|t|)$ and supported on uniformly packed Whitney boxes, let $V_{\theta,U}$ denote the change of auxiliary space in [(36.4.41)](#equation-a-diagonal-substitution-principle-for-normality-on-smooth-changes-of-auxiliary-space-on), defined by $\mathcal J^*(0,\theta X')$. It maps $K_{0,U}$ into the corresponding remaining part with the new auxiliary factor and acts by $\theta$ in derivative coordinates, as in [Proposition 36.4.5(iv)](#part-a-diagonal-substitution-principle-for-normality-smooth-changes-of-auxiliary-space-on-the-remaining-part). In particular if $\theta$ is a column on a label space $I$ and its input factor is scalar, then

<a id="equation-two-adjoint-orientations-under-substitution-of-a-maps-on-the-remaining-part-and"></a>

$$
V_{\theta,V}T=T^{[I]}V_{\theta,U},\qquad
     V_{\theta,U}T^*=(T^{[I]})^*V_{\theta,V}
                         \quad\text{on the respective }K_0.
\tag{36.4.76}
$$

 For clarity, the commutation proof works between different laws. The integrand in [(36.1.18)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-3) before inserting the auxiliary matrix is

$$
X'^*(Af)'-Y'^* f'
              =\partial\big((\bar\partial\mathcal D)f\big)
$$

 for a test $f$ in the target Hardy space. Pair the independent auxiliary factors with $\theta^*$. The two integrations by parts of [(36.1.19)](#equation-scalar-localization-on-the-limiting-null-space-a-commutation-estimate-4) use the maximal estimate just proved and the vanishing packed derivative energies of $X,Y$, available by [Proposition 36.4.8(v)](#part-two-adjoint-orientations-under-substitution-of-transferring-the-four-maps-to-the-two-reducing-parts) and [(36.4.6)](#equation-damped-analytic-peaks-and-a-dichotomy-for-two-low-slots). The term with $\nabla\theta$ against $\bar\partial\mathcal D$ uses $\|\bar\partial\mathcal D\|\le\|A\|\|X'\|+\|Y'\|$, and $|\nabla\theta|\,dA$ has bounded box constant. The term after the second integration uses $\|\mathcal D\|$ against this same measure and the maximal estimate. The outer boundary term vanishes as the radius goes to one for each individual test by $\|\mathcal D(\rho\,\cdot)\|_2\to0$, by Hardy convergence of the two factors and of their Poisson extension. The constant and compact terms vanish in the test limit by compact vanishing and the maximal estimate. These estimates hold on the whole Hilbert spaces since $\theta$ acts on a separate factor and commutes with $A$ there. This proves the first identity, including with a general rectangular $\theta$ on that factor. Apply it to $\theta^*$ and take adjoints, using $V_\theta^*=V_{\theta^*}$ between the remaining parts and the reduction of [Proposition 36.4.8(v)](#part-two-adjoint-orientations-under-substitution-of-transferring-the-four-maps-to-the-two-reducing-parts). This proves the second identity.

For the disk column of length $n$ the two derivative formulas, with any common independent multiplicity $e$, are

<a id="equation-two-adjoint-orientations-under-substitution-of-a-maps-on-the-remaining-part-and-2"></a>

$$
\begin{array}{ll}
 \mathcal J C_{a(p)}x=(\bar a\otimes I)\mathcal J x,
       &x\in K_0(e),\\
 \mathcal J D_{a(p)}y=(\bar a^{\mathsf T}\otimes I)\mathcal J y,
       &y\in K_0(n e).
 \end{array}
\tag{36.4.77}
$$

 The first is [(36.4.9)](#equation-damped-analytic-peaks-and-a-dichotomy-for-multiplication-on-the-remaining-subspace). For the second use the column symbol $A=a(t)\otimes I$ acting from the coefficient space with multiplicity $e$ into that with multiplicity $ne$. The input of $T_A$ now has multiplicity $ne$. In both orientations $\|A'(t)\|_{\rm op}=|a'(t)|$, the Euclidean norm of the derivative of the disk column. Therefore the calculation of [(36.1.8)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-2)–[(36.1.9)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3) gives

$$
\begin{aligned}
  \bar\partial\mathcal D&=X'^*A-Y'^*,\qquad
  \partial\bar\partial\mathcal D=X'^*A',\\
  \int\ell\,|\langle\partial\bar\partial\mathcal D,\mathcal D\rangle|\,dA
    &\le \|\mathcal J X\|
              \left(\int\ell |a'|^2\|\mathcal D\|^2\,dA\right)^{1/2}
      =o(1).
 \end{aligned}
$$

 Indeed $\ell |a'|^2 dA$ is Carleson with absolute embedding bound for analytic scalar $f$, by $a'f=(af)'-af'$ and Green, giving the squared bound $4\|f\|_2^2$. This gives the box bound and the estimate with the nontangential maximal function of $\mathcal D$. Green applied on finite radii to $\|\mathcal D\|^2$ as in [(36.1.9)](#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3), with its boundary term bounded by the squared maximal norm, yields $\int\ell\|\bar\partial\mathcal D\|^2dA=o(1)$. The constant term of $Y$ vanishes as well by $Y\in K_0$ in the limit. This proves [(36.4.77)](#equation-two-adjoint-orientations-under-substitution-of-a-maps-on-the-remaining-part-and-2). The argument uses the derivative of a Hilbert column only. No such bound for the operator derivative of $M$ is imposed.

<a id="part-two-adjoint-orientations-under-substitution-of-freezing-on-the-remaining-part"></a>

#### (viii) Freezing on the remaining part

Fix $0<\eta<1$. For the Hilbert column $a$ apply [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives)–[(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2) with oscillation $\eta/3$ and then [(19.2.42)](adaptive-disk-observations.md#equation-rounding-a-disk-partition-with-carleson-packing-statement-2)–[(19.2.43)](adaptive-disk-observations.md#equation-rounding-a-disk-partition-with-carleson-packing-statement-3). There is a finite label version with a smooth nonnegative partition $\chi=(\chi_i)_{i\in I}$ and $c_i\in\mathbb D$ such that

<a id="equation-two-adjoint-orientations-under-substitution-of-a-freezing-on-the-remaining-part"></a>

$$
\begin{aligned}
 &|a(t)-a(c_i)|\le\eta\quad\text{on }\operatorname{supp}\chi_i,\\
 &\sum_i|\nabla\chi_i|\le C_\eta\,\mathbf1_E/(1-|t|),\qquad
                \sum_i\chi_i^2=1\quad\text{off }E .
 \end{aligned}
\tag{36.4.78}
$$

 Here $E$ is covered by uniformly packed Whitney boxes for fixed $\eta$. Indeed [(19.2.43)](adaptive-disk-observations.md#equation-rounding-a-disk-partition-with-carleson-packing-statement-3) gives a cover by fixed pseudohyperbolic disks with packed centers. Each disk meets boundedly many Whitney boxes of comparable depth, allowing a fixed enlargement of any tested box in summing their depths. For the finite labels, pick one point of each nonempty original rounded support. Group their $a$-values by a finite $\eta/3$-net of the finite-dimensional unit ball, and choose $c_i$ from the points in each nonempty group. Within a group the selected values differ by at most $2\eta/3$. The grouped weights are smooth by local finiteness, and the oscillation bound follows also on the relative closures by continuity. Grouping preserves purity and the sum-of-gradients bound. No limit in the number of labels is taken at fixed test.

In derivative coordinates the adjoints in [(36.4.77)](#equation-two-adjoint-orientations-under-substitution-of-a-maps-on-the-remaining-part-and-2) act on the corresponding $K_0$ parts by

<a id="equation-two-adjoint-orientations-under-substitution-of-a-freezing-on-the-remaining-part-2"></a>

$$
\mathcal J C_{a(p)}^* y=(a^{\mathsf T}\otimes I)\mathcal J y,
       \qquad
       \mathcal J D_{a(p)}^* x=(a\otimes I)\mathcal J x .
\tag{36.4.79}
$$

 To justify this, $\sum_i\chi_i a(c_i)$ approximates $a$ in uniform Euclidean norm to within $\eta$. It and its conjugate and two transposes are smooth auxiliary contractions with gradient bound and support as in [(36.4.41)](#equation-a-diagonal-substitution-principle-for-normality-on-smooth-changes-of-auxiliary-space-on). Thus multiplication by each of them on the derivative image maps the corresponding $K_0$ image into the right target, by [(36.4.41)](#equation-a-diagonal-substitution-principle-for-normality-on-smooth-changes-of-auxiliary-space-on) and the use of the corresponding whole auxiliary space in its definition. The closedness of these isometric images and $\eta\downarrow0$ prove the same for the four exact symbols. Consequently taking Hilbert adjoints in [(36.4.77)](#equation-two-adjoint-orientations-under-substitution-of-a-maps-on-the-remaining-part-and-2) gives [(36.4.79)](#equation-two-adjoint-orientations-under-substitution-of-a-freezing-on-the-remaining-part-2) without any additional projection.

Use the **same** $\chi$ in both systems of laws and at each auxiliary dimension. Put $V=V_\chi$, indicating law and dimension by the domain when necessary. It is an isometry on each $K_0$ by [(36.4.78)](#equation-two-adjoint-orientations-under-substitution-of-a-freezing-on-the-remaining-part) and packed energy vanishing, and has range in the remaining part with the extra label factor. Write $\widehat C,\widehat D$ for the indexed actions of $g_{c_i}=M a(c_i)$. Then

<a id="equation-two-adjoint-orientations-under-substitution-of-a-freezing-on-the-remaining-part-3"></a>

$$
\|V C_g^*-\widehat C^* V\|\le\eta,\qquad
  \|V D_g^*-\widehat D^* V\|\le\eta
                           \quad\text{on the respective } K_0.
\tag{36.4.80}
$$

 Here the indexed adjoints are Hilbert adjoints on the full indexed singular spaces. To verify the first inequality, use $C_g^*=C_{a(p)}^* C_M^*$. By [(36.4.79)](#equation-two-adjoint-orientations-under-substitution-of-a-freezing-on-the-remaining-part-2), $V C_{a(p)}^*$ differs from the indexed rows $a(c_i)^{\mathsf T}$ applied after $V$ by at most $\eta$. Indeed the squared error at a derivative input $Y'$ is bounded in the ultraproduct by

$$
\int\ell \sum_i\chi_i^2 |a(t)-a(c_i)|^2\|Y'(t)\|^2dA
                                      \le \eta^2\|y\|^2 .
$$

 Commute $V$ through $C_M^*$ by [(36.4.76)](#equation-two-adjoint-orientations-under-substitution-of-a-maps-on-the-remaining-part-and). The resulting indexed expression is precisely $\widehat C^* V$ by factorization of the indexed $C$-action and taking restricted adjoints. Numerical labelwise matrices and their adjoints both preserve singularity. For the second inequality use $D_g^*=D_M^*D_{a(p)}^*$, commute $V$ through $D_M^*$ first and apply the same derivative estimate to $V D_{a(p)}^*$ with the indexed **columns** $a(c_i)$. The result is $\widehat D^* V$ to the indicated error. The two orders are needed.

Finally apply $V$ to the two discrepancies in [(36.4.73)](#equation-two-adjoint-orientations-under-substitution-of-a-multiplication-maps-between-different-laws-2). Formula [(36.4.76)](#equation-two-adjoint-orientations-under-substitution-of-a-maps-on-the-remaining-part-and) moves $V$ across each of $L,L_d,R,S$. Equation [(36.4.80)](#equation-two-adjoint-orientations-under-substitution-of-a-freezing-on-the-remaining-part-3) replaces the two restricted stars by their indexed frozen versions at total norm cost at most $2B\eta$ in each identity. The indexed discrepancies vanish by [Proposition 36.4.8(iii)](#part-two-adjoint-orientations-under-substitution-of-multiplication-maps-between-different-laws). Since $V$ is isometric on the output remaining part, sending $\eta\downarrow0$ proves [(36.4.73)](#equation-two-adjoint-orientations-under-substitution-of-a-multiplication-maps-between-different-laws-2) there. Together with [Proposition 36.4.8(vi)](#part-two-adjoint-orientations-under-substitution-of-the-synthesized-part) and the separation implication this proves [(36.4.69)](#equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions-2).

<a id="part-two-adjoint-orientations-under-substitution-of-scope-and-checks"></a>

#### (ix) Scope and checks

The proof uses no factorization of $a$ by scalar multipliers. In particular the disk-column case gives a separate derivation of the adjoint identity used in [(36.4.58)](#equation-mixed-disk-functions-and-analytic-lifts-of-amplification-and-the-scalar-mixed-estimate). The new input in the general case is the second multiplication identity for $Z,\widetilde Z$, together with both orders in [(36.4.80)](#equation-two-adjoint-orientations-under-substitution-of-a-freezing-on-the-remaining-part-3). The operator bounds for $M$ enter through whole symbols on independent label copies. No dimension-free Carleson bound on $\ell\|M'\|_{\rm op}^2dA$ occurs. At fixed $\eta$ in [(36.4.78)](#equation-two-adjoint-orientations-under-substitution-of-a-freezing-on-the-remaining-part) the packing constant can depend on $\eta$, since only vanishing on each fixed packed family is used. At fixed $\epsilon$ in [Proposition 36.4.8(iv)](#part-two-adjoint-orientations-under-substitution-of-the-separation-implication-of) the map norms can depend on $\epsilon$. The ultraproduct identities hold before either auxiliary limit.

A single moving input vector is fixed in [(36.4.70)](#equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions-3). This does not give a common lift of a full matrix with simultaneous operator norm control over all inputs. Neither [(36.4.68)](#equation-two-adjoint-orientations-under-substitution-of-a-statement-and-conventions) nor the near-conjugate representatives in [(36.4.52)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-nearly-conjugate-representatives-on-the-closed) force physical values of the original $g$ to agree with those representatives. One can ask whether the absolute-sum probability construction of [Proposition 36.4.7](#proposition-mixed-disk-functions-and-analytic-lifts-of-probability-partitions) can be iterated over the frozen columns while retaining common error bounds for all subsequent input vectors. The unrestricted approximation and strict endpoint remain unresolved.

<a id="section-sector-boundaries-and-matrix-adjoint-lifts"></a>

## 36.5. Sector boundaries and matrix adjoint lifts

A scalar hypothesis on each member of a growing list can give a joint column lift under a pointwise summability condition. Matrix forms require control of transfer between directions of different sizes or a separate normalization on the input blocks. The averaging of logarithms in [Proposition 36.5.7](#proposition-averaging-logarithms-by-differentiating-the-squared-norm) applies to the operator conclusion.

<a id="lemma-lifting-a-column-of-square-roots-at-the-sector-boundary"></a>

### Lemma 36.5.1. Lifting a column of square roots at the sector boundary (conditional)

We use the all-law hypothesis on separate scalar entries of a growing list, and obtain an adjoint lift for the entire column. The assumption on sizes is a pointwise sum, with no uniform control of its small terms. Orthogonality across logarithmic scales is important at the stated half-plane angle.

<a id="part-lifting-a-column-of-square-roots-statement"></a>

#### (i) Statement

Use [Proposition 36.4.6(i)](#part-universal-analytic-lifts-of-normal-adjoints-quotient-and-all-law-action)–[Proposition 36.4.6(iii)](#part-universal-analytic-lifts-of-normal-adjoints-varying-scalar-families-and-vector-columns), with a sequence of parents of fixed row length and $\delta\le |F|\le1$ on the whole closed bidisk. Write $A=A(\mathbb D^2)$. Test on all subsequences, free ultrafilters and regular probabilities $\mu$ on the torus, with individually bounded densities and reciprocals relative to product Haar. The analytic Hilbert space is the closure of $A$ in second norm. For any moving finite auxiliary space $E$, $K(E)$ is the kernel of the parent multiplier adjoint in the ultraproduct with that auxiliary factor. Write $K=K(\mathbb C)$. For an analytic column $b$ of length $J$, write

$$
C_b:K\longrightarrow K(J),\qquad D_b:K(J)\longrightarrow K
$$

 for the adjoints of multiplication by $b^{\mathsf T}$ and $b$ respectively, restricted to singular inputs. Use the analogous notation on blocks. These actions preserve singularity by adjoint commutation. Hilbert adjoints of restricted maps use a star, and inner products are conjugate-linear in the first variable. For a scalar $h$, write $\pi(h)=C_h=D_h$.

At each test index let $u_j\in A,\ 1\le j\le J$, with

$$
\Re u_j\ge0,\qquad
            \sup_{\overline{\mathbb D}^2}\sum_j |u_j|\le1.
$$

 Put $p_j=(1-u_j)/(1+u_j)$. Assume that for **every** moving choice $j$ and every moving disk algebra Schur function $h$, the scalar action $\pi(h(p_j))$ is normal in all the tests. No common choice of the $p_j$ is required. Then the principal square roots $b_j=\sqrt{u_j}$ give a column with the lifting property

<a id="equation-lifting-a-column-of-square-roots-at-statement"></a>

$$
\boxed{\ \exists[q]\in\mathcal Q_J,\quad \|[q]\|\le1,\qquad
                 C_q=D_b^*,\quad D_q=C_b^*
                       \quad\text{in all tests}.\ }
\tag{36.5.1}
$$

 Here $\mathcal Q_J$ is the quotient of [Proposition 36.4.6](#proposition-universal-analytic-lifts-of-normal-adjoints-modulo-the-parent-ideal) by the closure of uniform parent products, using Hilbert–Schmidt norm for the array of coefficients. There is just one class, by [(36.4.44)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action). In particular the scalar action of $\sum_j c_j u_j$ is normal for arbitrary numerical $|c_j|\le1$, with no bound on $J$. In fact it is $D_b\operatorname{diag}(\bar c_j) C_b$, whose adjoint is the action for $\sum_j\bar c_j q_j^2$ using any bounded representative of the class. Products are continuous for these quotient norms. Polarization by different columns satisfying [(36.5.1)](#equation-lifting-a-column-of-square-roots-at-statement) also works. The representatives of [(36.4.52)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-nearly-conjugate-representatives-on-the-closed) can be chosen simultaneously close to complex conjugates in Euclidean norm on the whole closed bidisk.

The hypothesis follows from all-law normality of every moving automorphism of each selected $p_j$ by [Proposition 36.4.4](#proposition-normality-for-all-disk-substitutions-from-normalized-parameters). In particular [Proposition 36.4.5(vi)](#part-a-diagonal-substitution-principle-for-normality-normalized-substitutions-and-iterated-words) supplies examples if $s=S_z\le1$. The proof from the stated hypothesis will only require [Proposition 36.4.6](#proposition-universal-analytic-lifts-of-normal-adjoints-modulo-the-parent-ideal), with elementary finite sign averages for the columns used below.

We may take $\Re u_j>0$ everywhere, including on the boundary. Indeed add a common $\epsilon/J$ to each and divide by $1+\epsilon$, with $\epsilon\to0$. The new Cayley parameter is a disk algebra self-map of the old one, including the limit at infinity of the half-plane variable. The square roots change by $O(\sqrt\epsilon)$ in column norm since roots in this sector have nonnegative mutual real inner product and $|v-w|\le |v+w|$. The actions of the original and perturbed columns agree in the limit. All dimensions below are finite at each index and may grow without bound.

<a id="part-lifting-a-column-of-square-roots-normal-diagonal-actions-and-a-decomposition-of-the-column"></a>

#### (ii) Normal diagonal actions and a decomposition of the column

For integer $n$ use the scale $r_{jn}=e^{-2n}u_j$. Work with any sufficiently long finite integer interval of $n$'s at each index, chosen below. On $K(J\times\{n\})$ the diagonal adjoint of

$$
Z(r_{jn})=(1-r_{jn})/(1+r_{jn})
$$

 is a normal contraction $N$. Indeed [(36.4.49)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns) gives operator norm approximation of the restricted adjoint of this diagonal action by commuting analytic diagonal actions, to arbitrary tolerance. This works also on further finite enlargements and repeated lists. Write $\tau=(1-N)/(1+N)$ in the spectral calculus, allowing $0,\infty$. We apply only bounded functions in that calculus. For a scalar function $f$ on the closed right half-plane including infinity, continuous there, analytic inside and real on the positive ray, the corresponding analytic diagonal has adjoint action $f(\tau)$. Apply polynomial approximation in $Z$ and conjugation of the scalar coefficients. Equations involving such symbols on relabeled lists use this same calculus. In particular a shift of indices by $d$ rescales the half-plane spectral parameter by $e^{2d}$ when moving from $n$ to $n-d$.

Use the functions

$$
a(r)=\frac{r}{(1+r)^2},\qquad l(r)=a(r)^2,\qquad
 A_0(r)=\sum_{i=3}^{5}\binom5i
                     \left(\frac r{1+r}\right)^i
                     \left(\frac1{1+r}\right)^{5-i},\qquad
 k(r)=\frac{A_0(r)-A_0(e^{-2}r)}{l(r)} .
$$

 The limits of $A_0$ at 0 and infinity are 0 and 1, with respective errors $O(|r|^3)$ and $O(|r|^{-3})$, by the binomial identity. Thus $a,l,k$ decay at both ends at least as $\min(|r|,|r|^{-1})$ up to constants. For each fixed input $u$ the absolute sums over scales are bounded by a universal constant. The sum of $kl$ telescopes to one. Choose the intervals of scales so the truncated identity has error tending to zero uniformly in $j$ and the bidisk variables, possible by strict positivity for each finite test.

Write $V=C_l,\ W=D_l^*$, from $K(J)$ to the enlarged space, for the block columns with entries $l(r_{jn})$ over $n$ on each $j$. We shall use

<a id="equation-lifting-a-column-of-square-roots-at-normal-diagonal-actions-and-a-decomposition"></a>

$$
R=V^*V=W^*W,\qquad cI\le R\le CI,\qquad
   V=a(\tau) C_a,\quad W=\overline{a(\tau)}D_a^*.
\tag{36.5.2}
$$

 The bars denote spectral conjugation. The factorizations are direct. The lower bounds follow from $D_k V=I,\ C_k^* W=I$ by the truncated identity. For the equality of the two Gram operators, observe that each block column $l$ has [(36.4.51)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns-3) after scaling by a constant, uniformly for all moving choices of $j$. Indeed for a block of length $m_0$ write its value as

$$
l=2^{-m_0}\sum_{\varepsilon\in\{\pm1\}^{m_0}}
                        \varepsilon\,(\varepsilon^{\mathsf T}l).
$$

 The scalar signed sums are uniformly bounded disk algebra functions of $p_j$, by the absolute-sum bound even on the full half-plane. The numerical matrix of sign columns divided by $2^{m_0/2}$ is a coisometry. This gives [(36.4.50)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns-2) with a uniform constant, hence [(36.4.51)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns-3).

For clarity, on the indexed singular spaces this gives analytic block columns $l'$ with $D_{l'}$ approximating $C_l^*$ and $C_{l'}$ approximating $D_l^*$ to any fixed tolerance in **every** test. One can use [(36.4.49)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns) on the whole list of scalar sign choices and sandwich its approximants by the numerical matrices and vectors just given, as in [(36.4.51)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns-3). This covers the indexed list before taking the ultraproduct. Thus $V^*V$ and $W^*W$ are approximated by $D_{l'} C_l$ and $D_l C_{l'}$, which agree exactly. This proves [(36.5.2)](#equation-lifting-a-column-of-square-roots-at-normal-diagonal-actions-and-a-decomposition). It also shows that $R$ is approximable by analytic scalar diagonal actions uniformly over all laws. The factorizations in [(36.5.2)](#equation-lifting-a-column-of-square-roots-at-normal-diagonal-actions-and-a-decomposition) give uniformly small norms of both $V,W$ on projecting their outputs onto $|\tau|<\eta$ or $|\tau|>1/\eta$, tending to zero with $\eta$.

<a id="part-lifting-a-column-of-square-roots-a-logarithmic-cutoff-and-the-physical-estimate"></a>

#### (iii) A logarithmic cutoff and the physical estimate

For an integer $L\ge1$ set

$$
f_L(r)=\frac1{2L}\int_{-2L}^0
            \big(A_0(e^{-v}r)-A_0(e^{-v-2L}r)\big)\,dv,\qquad
 h_L(r)=\frac{f_L(r)}{l(r)\sqrt r}.
$$

 For each fixed $L$, both extend continuously over the closed half-plane including its two ends, where they vanish. Indeed $f_L$ vanishes to order at least three at both ends, with constants allowed to depend on $L$. The functions are analytic inside, with real coefficients in the disk coordinate. On each closed annulus $0<\eta\le |r|\le1/\eta$ intersected with the closed half-plane, $f_L\to1$ uniformly, by the two tail bounds on $A_0$. The identity

<a id="equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical"></a>

$$
2L\,r f_L'(r)=A_0(e^{2L}r)-2A_0(r)+A_0(e^{-2L}r)
\tag{36.5.3}
$$

 gives a more precise estimate for its imaginary part.

Let $P_\eta$ be the spectral projection of $\tau$ on that annulus. We claim

<a id="equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-2"></a>

$$
\left\|P_\eta\left(h_L(\tau)V C_b-
              \overline{h_L(\tau)}W D_b^*\right)\right\|
                           \le C_\eta/\sqrt L .
\tag{36.5.4}
$$

 We prove it on unit-ball inputs $x\in K$ tested against $y=P_\eta y$ of norm at most one. With representatives on the physical Hilbert spaces, the pairing in question is the ultralimit of

<a id="equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-3"></a>

$$
\int\sum_{j,n}\overline{y_{jn}}\,
              e^n\big(\overline{f_L(r_{jn})}-f_L(r_{jn})\big)
                                                   x\,d\mu .
\tag{36.5.5}
$$

 Indeed these are the two orientations of the same analytic column with entries $b_j l(r_{jn})h_L(r_{jn})=e^n f_L(r_{jn})$. The column is uniformly bounded for fixed $L$ by $\|h_L\|_\infty$ times an absolute constant. In this calculation the adjoint of a restricted map is used only in a pairing on singular vectors, which permits the physical multiplier formula in the limit.

Fix $j$ and a physical point. Define $p$ by $e^p\le|b_j|<e^{p+1}$, and write $d=n-p$. This integer $p$ is a size label distinct from the Cayley map $p_j$. Put $\theta_j=\arg u_j\in[-\pi/2,\pi/2]$. For $1\le d\le L$, integrating [(36.5.3)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical) along the arc of radius $|r_{jn}|$ from angle zero gives

<a id="equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-4"></a>

$$
\left|2L\,\Im f_L(r_{jn})-\theta_j\right|
        \le C\left(e^{-6(d-1)}+e^{-6(L-d)}\right).
\tag{36.5.6}
$$

 In fact $e^{-2d}\le|r_{jn}|<e^{2-2d}$, and $e^{2L}|r_{jn}|\ge e^{2(L-d)}$. For $d>L$ the bound on $2L|\Im f_L|$ is $C e^{-6(d-L-1)}$, and for $d\le0$ it is $C$.

Here is a uniform square estimate for the main sum. Extend $y_{jn}$ by zeros when necessary. For $1\le d\le L$, form the vectors $y^{(d)}_{jp}=y_{j,p+d}$ on one common enlarged list of integers $p$ including all physical size labels and all the shifted lists. On this list use the diagonal spectral variable $\tau_0$ for the scales $e^{-2p}u_j$. Then $y^{(d)}$ is spectrally supported on

$$
e^{2d}\eta\le|\tau_0|\le e^{2d}/\eta .
$$

 This follows from the isometric relabeling and the formula for $Z(e^{2d}r)$ as a disk automorphism of $Z(r)$. In particular it holds for the entire projected vector in the ultraproduct. Multiplication by the physical indicator $1_{\{e^p\le|b_j|<e^{p+1}\}}$ in squared norms is bounded by the weight

$$
C\Re\frac1{1+e^{-2p}u_j},
$$

 because the denominator has real part at least one and modulus at most $1+e^2$ on that set. For any singular array $Y$, its squared physical norm integrated with this last real part has ultralimit

$$
\left\langle Y,\Re (1+\tau_0)^{-1}Y\right\rangle .
$$

 This is just the real part of the scalar multiplier pairing on the array. The spectral weight on the support of $y^{(d)}$ is at most $C_\eta e^{-2d}$. This proves a bound $C_\eta e^{-d}$ for the norm of $y^{(d)}$ on the indicated physical cells. It also proves

<a id="equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-5"></a>

$$
\lim_{\mathcal U}\int\sum_{j,p}1_{\{e^p\le |b_j|<e^{p+1}\}}
        \left|\sum_{d=1}^L e^d y_{j,p+d}\right|^2d\mu
                             \le C_\eta L\|y\|^2 .
\tag{36.5.7}
$$

 Indeed the spectral annuli have overlap at most $2+\log(1/\eta)$ for $0<\eta<1$, up to integer rounding. Alternatively divide into that many rounded-up residue classes in $d$, with disjoint supports in each class, and use orthogonality after applying the square root of the spectral weight. This is the step which uses the same $u_j$ at different scales. The indicators themselves were used only on the physical spaces.

The main term in [(36.5.5)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-3) now costs $C_\eta/\sqrt L$, by [(36.5.7)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-5), $|\theta_j|\le\pi/2$, and

$$
\int\sum_{j,p}1_{\{e^p\le |b_j|<e^{p+1}\}}e^{2p}|x|^2\,d\mu\le\|x\|^2.
$$

 For each $1\le d\le L$ use the single-shift bound $C_\eta e^{-d}$ against the factor $e^d$ times the error in [(36.5.6)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-4) divided by $L$. This costs $C_\eta/L$ in sum. The same argument applies for $d>L$ using its exponentially decaying error. For $d\le0$ use the unweighted norm bound and sum $e^d/L$. All infinite tails here are legitimate. For fixed $L$ the physical bound by $\|y\|$ for a single shift gives summable majorants even before using the spectral weight, since $e^d e^{-6(d-L-1)}$ is summable at positive infinity. One can truncate the shifts first and enlarge the output list accordingly. This proves [(36.5.4)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-2).

<a id="part-lifting-a-column-of-square-roots-combining-the-two-orientations"></a>

#### (iv) Combining the two orientations

On $0<|\tau|<\infty$ let

$$
h(\tau)=1/(l(\tau)\sqrt{\tau}),\qquad
                 U=h(\tau)/\overline{h(\tau)} .
$$

 Assign $U=1$ at the two ends. This is a unitary on the enlarged singular space. Let $L\to\infty$ in [(36.5.4)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-2) on a fixed annulus, where $h_L\to h$ uniformly and $h$ has a bounded reciprocal. Then let $\eta\to0$, using the end bounds in [(36.5.2)](#equation-lifting-a-column-of-square-roots-at-normal-diagonal-actions-and-a-decomposition). The result is

<a id="equation-lifting-a-column-of-square-roots-at-combining-the-two-orientations"></a>

$$
W D_b^*= U V C_b .
\tag{36.5.8}
$$

 Put $B=W^* U V$ on $K(J)$. Both $B$ and $B^*$ are approximable to any fixed tolerance in all the tests by analytic scalar diagonal actions with uniformly bounded symbols for each tolerance. To see this, cut $U$ off continuously at the two ends, losing arbitrarily little in the sandwich by [(36.5.2)](#equation-lifting-a-column-of-square-roots-at-normal-diagonal-actions-and-a-decomposition). Approximate that continuous spectral function on the $Z$-disk uniformly by polynomials in $Z,\bar Z$. Replace $N^*$ in a fixed polynomial by analytic diagonals using [(36.4.49)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns). The maps $W^*=D_l,V=C_l$ then give the required scalar diagonal by ordinary composition of the analytic arrays, whose norms are bounded for the fixed approximation. For $B^*$ also use the analytic approximants to $V^*,W$ in [Lemma 36.5.1(ii)](#part-lifting-a-column-of-square-roots-normal-diagonal-actions-and-a-decomposition-of-the-column). The approximation is in operator norm on singular spaces, uniform in all tests. No continuity of $U$ at the two ends is being asserted.

In particular $B$ commutes with $R$ by approximation with scalar diagonals. The same approximation assertion holds for $R^{-1}$ by real polynomial approximation on the fixed interval in [(36.5.2)](#equation-lifting-a-column-of-square-roots-at-normal-diagonal-actions-and-a-decomposition). Put $D=R^{-1}B$. Multiplying [(36.5.8)](#equation-lifting-a-column-of-square-roots-at-combining-the-two-orientations) by $W^*$, and the reversed identity by $V^*$, gives

<a id="equation-lifting-a-column-of-square-roots-at-combining-the-two-orientations-2"></a>

$$
D_b^*=D C_b,\qquad C_b=D^*D_b^* .
\tag{36.5.9}
$$

 Use commutation with $R^{-1}$ in the second formula. Take analytic diagonal approximants $D'$ to $D$, with scalar entries represented by $d_j$. For the analytic column $q'_j=d_j b_j$, $C_{q'}=D'C_b$ approaches $D_b^*$ and $D_{q'}=D_bD'$ approaches $C_b^*$. For each tolerance these columns are bounded sequences, although the first chosen bounds need not stay bounded as tolerance decreases. By [(36.4.44)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action) their classes are Cauchy, of limiting norm at most one. Continuity of both actions gives [(36.5.1)](#equation-lifting-a-column-of-square-roots-at-statement).

<a id="part-lifting-a-column-of-square-roots-scope-and-tests"></a>

#### (v) Scope and tests

On a scalar list $u_j=1/J$ the scale tends to zero. A fixed lower cutoff in $u_j$ alone would discard the whole answer. On half-plane inputs at the limiting angles the positive harmonic bound in [(36.5.7)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-5) has precisely the squared decay used against $e^d$ for the whole annulus. For positive real spectral values $e^{2d}$ it is comparable to $e^{-2d}$. Summing estimates separately at every $d$ would cost order one instead of the vanishing bound in [(36.5.4)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-2). The width $L$ was fixed before every ultraproduct and taken large only afterwards.

The hypothesis on all scalar choices is relative to one parent sequence. No full inversion follows, even if the lifted list were the parent, since zero classes also have [(36.5.1)](#equation-lifting-a-column-of-square-roots-at-statement). There is a distinction between $\sum|u_j|\le1$ on the physical bidisk and a bound only after division by $1+\sum u_j$. In the latter case the common multiplier may have its own unknown adjoint. One can ask whether [(36.5.5)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-3) can compare the two orientations while allowing such a multiplier, first for inputs with a common sector strictly smaller than a half-plane.

<a id="criterion-normality-of-coercive-sums-with-growing-length"></a>

### Criterion 36.5.2. Normality of coercive sums with growing length (conditional)

The common denominator raised at the end of [Lemma 36.5.1](#lemma-lifting-a-column-of-square-roots-at-the-sector-boundary) can be removed on a dense domain. The essential estimate is a lower bound on the real part of a quadratic expression. In the simplest case one can take sums of arbitrarily many analytic functions in a fixed sector of angle strictly less than a half-plane, with no upper bound on their sizes or on the sum.

<a id="part-normality-of-coercive-sums-with-growing-result"></a>

#### (i) Result

Use [Lemma 36.5.1(i)](#part-lifting-a-column-of-square-roots-statement) with the same parents, regular laws, singular Hilbert spaces and two orientations. A parameter $p\in A=A(\mathbb D^2)$, $|p|\le1$, satisfies the normality hypothesis here if every moving disk algebra Schur substitution in $p$ acts normally on every singular space $K$ of that section. A family satisfies the hypothesis if it holds for every moving selection. Write $p(u)=(1-u)/(1+u)$ for $\Re u\ge0$. It is understood that these data are sequences, with arbitrary subsequences allowed.

Let $u_1,\ldots,u_J\in A$ have $\Re u_j\ge0$ on the closed bidisk and let the family $p(u_j)$ satisfy the hypothesis. There is **no** uniform upper bound on the norms of the $u_j$ or on their number. Put $b=(\sqrt{u_j})_j$ with principal roots. Suppose $M\in A^{J\times J}$ has uniformly bounded operator norm, and its action $C_M=M_{M^{\mathsf T}}^*$ restricted to $K(J)$ commutes with $\pi(h)^{[J]*}$ for every moving scalar algebra contraction $h$ in every test. The brackets indicate a common amplification before ultraproduct passage. This condition holds for constant matrices and for bounded analytic diagonal matrices whose entries have normal action for every moving selection. For the latter use [(36.4.49)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns) and commutation of the approximants, or normal intertwining. It holds also for bounded-length products and fixed sums of these types, with bounded operator norms for the factors.

Then for a fixed $c>0$

<a id="equation-normality-of-coercive-sums-with-growing-length-result"></a>

$$
\boxed{\quad v=b^{\mathsf T} M b,\qquad
           \Re v\ge c\sum_j |u_j|\quad\text{on }\overline{\mathbb D}^2
      \quad\Longrightarrow\quad p(v)\text{ satisfies the hypothesis}.\quad}
\tag{36.5.10}
$$

 One can use the boundary alone for the lower inequality if all the other assumptions are in place, by separate subharmonicity. Examples include $M=I$ if each $\Re u_j\ge c|u_j|$. The terms can even have real part zero on boundary sets when the displayed inequality holds for the aggregate. [Lemma 36.5.1](#lemma-lifting-a-column-of-square-roots-at-the-sector-boundary) only gave normality of the unnormalized sum under a uniform absolute size bound. Here the result allows arbitrary subsequent disk operations. Neither statement asserts that an arbitrary $M$ has the commutation property.

We first show that the restricted action of $1/(1+\lambda v)$ is normal, for every positive numerical $\lambda$ varying by index. Absorb $\lambda$ into the $u_j$, adjoin the constant term $u_0=1$, and append an identity block to $M$. In the proof write $b,M$ for these new data. Set

<a id="equation-normality-of-coercive-sums-with-growing-length-result-2"></a>

$$
V=b^{\mathsf T} M b,\qquad
   1\le |b|^2,\qquad c_0|b|^2\le\Re V\le |V|\le C_0|b|^2 ,
\tag{36.5.11}
$$

 with fixed $c_0>0,C_0<\infty$. Thus $V=1+\lambda v$ and $|\arg V|\le\theta<\pi/2$. The affine changes of each $u_j$ with positive scale and nonnegative real shift are disk algebra substitutions in the Cayley coordinate. We may take $\Re u_j>0$ even on the boundary, by adding sufficiently small positive constants at each individual index so that both $|b|^2$ and $V$ change uniformly by $o(1)$. This is possible by continuity for each finite list. Keep [(36.5.11)](#equation-normality-of-coercive-sums-with-growing-length-result-2) with fixed smaller and larger constants. The action of $1/V$ is unchanged in the limit. We retain the index $0$ in all arrays.

<a id="part-normality-of-coercive-sums-with-growing-the-domain-of-the-two-actions"></a>

#### (ii) The domain of the two actions

Fix a test and write

$$
g=1/V,\quad A_1=\pi(g),\quad a_t=(1+tV)^{-1},\quad
       C_t=C_{a_t b},\qquad E_t=D_{a_t b}^*,\qquad t>0 .
$$

 The columns have bounded supremum norm for fixed $t$ by [(36.5.11)](#equation-normality-of-coercive-sums-with-growing-length-result-2). Thus these maps are defined on the full singular space, with values in $K(J+1)$. The following identity uses the same analytic scalar in the two columns:

<a id="equation-normality-of-coercive-sums-with-growing-length-the-domain-of-the-two-actions"></a>

$$
E_t^* C_M C_t=\pi(V a_t^2)
                                 = A_1(A_1+tI)^{-2}.
\tag{36.5.12}
$$

 Indeed the first formula is adjoint multiplication of the arrays in reverse order, with $b^{\mathsf T}M^{\mathsf T}b=b^{\mathsf T}M b$. The second follows by analytic scalar multiplication, since $(g+t)^{-1}$ has norm at most $1/t$.

For $x\in K$, let $\nu_x$ be the weak ultralimit of the pushforwards of $|x|^2\mu$ by $V$, in the closed sector of [(36.5.11)](#equation-normality-of-coercive-sums-with-growing-length-result-2) with infinity adjoined, retaining the lower bound $|V|\ge c_0$. This finite positive measure has mass $\|x\|^2$ and is independent of representative. Every integral below first uses continuous bounded scalar functions of this variable with $t>0$ fixed. Put

$$
I_t(x)=\int\frac{|v'|}{|1+t v'|^2}\,d\nu_x(v'),
$$

 using zero at infinity. The physical norm bounds and [(36.5.12)](#equation-normality-of-coercive-sums-with-growing-length-the-domain-of-the-two-actions) give

<a id="equation-normality-of-coercive-sums-with-growing-length-the-domain-of-the-two-actions-2"></a>

$$
\begin{aligned}
    \max(\|C_t x\|,\|E_t x\|)&\le c_0^{-1/2}\sqrt{I_t(x)},\\
    \cos\theta\, I_t(x)&\le
           \Re\langle E_t x,C_M C_t x\rangle
                        \le C_0\|E_t x\|\|C_t x\| .
 \end{aligned}
\tag{36.5.13}
$$

 For the first inequality both actions are compressions in pairings with singular vectors of the corresponding physical multipliers by the conjugate column or by the column. For the second, the argument of $v'/(1+t v')^2$ is between $-|\arg v'|$ and $|\arg v'|$, since $\arg(1+t v')$ lies between zero and $\arg v'$. This is where the square of the **analytic** factor is useful. Increase $C_0$ to dominate $\|M\|$ if needed.

Consequently

<a id="equation-normality-of-coercive-sums-with-growing-length-the-domain-of-the-two-actions-3"></a>

$$
\mathcal D=\{x:\sup_{t>0} I_t(x)<\infty\}
      =\{x:\sup_t\|C_t x\|<\infty\}
      =\{x:\sup_t\|E_t x\|<\infty\}.
\tag{36.5.14}
$$

 For the reverse bounds cancel $\sqrt{I_t}$ in [(36.5.13)](#equation-normality-of-coercive-sums-with-growing-length-the-domain-of-the-two-actions-2) when nonzero. This is a linear space invariant under every $\pi(h)$ by the $C_t$ description and under every $\pi(h)^*$ by the $E_t$ description. These use the exact intertwinings $C_t\pi(h)=\pi(h)^{[J+1]}C_t$ and $E_t\pi(h)^*=\pi(h)^{[J+1]*} E_t$.

On this space both maps have strong limits $\mathcal C x,\mathcal E x$ as $t\downarrow0$. Indeed, monotone convergence gives $\int_{v'\ne\infty}|v'|\,d\nu_x<\infty$. The squared norms of differences are bounded by

$$
c_0^{-1}\int |v'|\,|a_t(v')-a_s(v')|^2\,d\nu_x ,
$$

 where $a_t(v')=(1+tv')^{-1}$, and the integrand is zero at infinity for $s,t>0$. This tends to zero by dominated convergence. Also $A_1 K\subset\mathcal D$, because $C_t A_1=C_{a_t b g}$ has bounded norm uniformly in $t$, by [(36.5.11)](#equation-normality-of-coercive-sums-with-growing-length-result-2). All these assertions precede any possible identification of the two limiting orientations.

<a id="part-normality-of-coercive-sums-with-growing-comparison-on-the-domain"></a>

#### (iii) Comparison on the domain

Use the scale columns $l,k,a$, spectral variable $\tau$, and the two maps denoted $V,W$ in [(36.5.2)](#equation-lifting-a-column-of-square-roots-at-normal-diagonal-actions-and-a-decomposition), here renamed $V_0,W_0$ to avoid conflict with [(36.5.11)](#equation-normality-of-coercive-sums-with-growing-length-result-2). Their construction and all norm and approximation statements in [Lemma 36.5.1(ii)](#part-lifting-a-column-of-square-roots-normal-diagonal-actions-and-a-decomposition-of-the-column) use only the individual Cayley hypothesis and the decay of the scale functions, with no uniform bound on the $u_j$ needed. The same is true of [(36.5.7)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-5), since the finite lists at each test may include all size labels required there. We claim that the same unitary $U$ of [(36.5.8)](#equation-lifting-a-column-of-square-roots-at-combining-the-two-orientations) gives

<a id="equation-normality-of-coercive-sums-with-growing-length-comparison-on-the-domain"></a>

$$
W_0\mathcal E x=U V_0\mathcal C x
                                         \quad(x\in\mathcal D).
\tag{36.5.15}
$$

For a fixed $L,\eta$ test the left side of [(36.5.4)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-2) with $C_t,E_t$ in place of $C_b,D_b^*$. The integrand of [(36.5.5)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-3) contains

$$
e^n\big(\bar a_t\bar f_L-a_t f_L\big)
       =e^n\bar a_t(\bar f_L-f_L)+e^n(\bar a_t-a_t)f_L .
$$

 For the first term use precisely [(36.5.6)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-4)–[(36.5.7)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-5) with the factor $\bar a_t x$ in place of $x$. Analyticity of this physical factor is not used in those estimates. Its required squared norm weighted by $\sum_j|u_j|$ is bounded in the ultralimit by $I_t(x)/c_0$. Thus the first term in the pairing has modulus at most $C_\eta\sqrt{I_t(x)/L}\|y\|$, adjusting constants for [(36.5.11)](#equation-normality-of-coercive-sums-with-growing-length-result-2). For the second use

$$
\sum_{j,n} e^{2n}|f_L(r_{jn})|^2
                \le C_L\sum_j |u_j| ,
$$

 since $e^n f_L(r_{jn})=b_j l(r_{jn}) h_L(r_{jn})$. Its contribution is bounded by

$$
C'_L\|y\|
      \left(\int |v'|\,|\overline{a_t(v')}-a_t(v')|^2
                                               \,d\nu_x\right)^{1/2}.
$$

 For fixed $t$ the integrand extends with zero at infinity. For $x\in\mathcal D$ this tends to zero as $t\downarrow0$, by the finite-part integrability just proved. Take this limit **before** increasing $L$. Now [(36.5.4)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-2) holds on the given $x$ with the extra factor $(\sup_t I_t(x))^{1/2}$ in the bound. Let $L\to\infty$ on the annulus, then $\eta\to0$, proving [(36.5.15)](#equation-normality-of-coercive-sums-with-growing-length-comparison-on-the-domain).

By [(36.5.2)](#equation-lifting-a-column-of-square-roots-at-normal-diagonal-actions-and-a-decomposition) and the argument of [Lemma 36.5.1(iv)](#part-lifting-a-column-of-square-roots-combining-the-two-orientations) there is a bounded operator $Q$ on $K(J+1)$ such that

$$
\mathcal E x=Q\mathcal C x,\qquad
                 \mathcal C x=Q^*\mathcal E x
                                     \quad(x\in\mathcal D).
$$

 Indeed $Q=(V_0^*V_0)^{-1} W_0^* U V_0$, and $Q,Q^*$ are operator norm limits of analytic scalar diagonal actions. Thus both commute with the common amplifications of $\pi(h)$ and their adjoints. It follows that **both** $\mathcal E,\mathcal C$ intertwine each $\pi(h)$ and its adjoint on $\mathcal D$. For example use $\mathcal C=Q^*\mathcal E$ for the adjoint, and the given $E_t$ intertwining, using [(36.5.14)](#equation-normality-of-coercive-sums-with-growing-length-the-domain-of-the-two-actions-3) on the changed input. This step does not claim that $\mathcal C,\mathcal E$ are bounded on $K$.

<a id="part-normality-of-coercive-sums-with-growing-the-resolvent-and-normality"></a>

#### (iv) The resolvent and normality

The operator $A_1$ is accretive by its physical multiplier pairing. Hence $\ker A_1=\ker A_1^*$. Indeed either kernel is in the kernel of the positive real part, giving both equations. Put $K_1=(\ker A_1)^\perp=\overline{\operatorname{ran}A_1}$. We have

$$
\pi(a_t)=A_1(A_1+tI)^{-1}
                    \longrightarrow P_{K_1}\quad\text{strongly}.
$$

 This is clear on the kernel and follows on the range by $(I-\pi(a_t))A_1=t\pi(a_t)$, with $\|\pi(a_t)\|\le1$. In particular $K_1$ reduces every $\pi(h)$, since this orthogonal projection commutes with them. For $x\in K_1$, taking real parts of the pairing against $x$ shows that $\nu_x$ has no mass at infinity. In fact $a_t$ tends to one at finite arguments and stays zero at infinity. Thus on $\mathcal D\cap K_1$ the form

$$
\mathfrak b(x,z)=\langle\mathcal E x,C_M\mathcal C z\rangle
$$

 satisfies $\Re\mathfrak b(x,x)\ge c_0\cos\theta\,\|x\|^2$ by [(36.5.13)](#equation-normality-of-coercive-sums-with-growing-length-the-domain-of-the-two-actions-2) and the lower bound on $|V|$. The commutation hypothesis on $C_M$ and [Criterion 36.5.2(iii)](#part-normality-of-coercive-sums-with-growing-comparison-on-the-domain) give

$$
\mathfrak b(x,\pi(h)^* z)=\mathfrak b(\pi(h)x,z).
$$

For $y\in K_1$ the vector $z=A_1 y$ belongs to $\mathcal D\cap K_1$. It is the unique solution there of

<a id="equation-normality-of-coercive-sums-with-growing-length-the-resolvent-and-normality"></a>

$$
\mathfrak b(x,z)=\langle x,y\rangle
                       \quad\text{for all }x\in\mathcal D\cap K_1 .
\tag{36.5.16}
$$

 Existence follows from [(36.5.12)](#equation-normality-of-coercive-sums-with-growing-length-the-domain-of-the-two-actions), since $\pi(V a_t^2) A_1=\pi(a_t)^2\to P_{K_1}$ strongly, and uniqueness follows by testing the difference against itself. The preceding intertwining now gives $\pi(h)^* A_1 y=A_1\pi(h)^* y$ by the same uniqueness for datum $\pi(h)^*y$. On the kernel it holds by reduction. Taking $h=g$ after constant rescaling proves normality of $A_1$.

<a id="part-normality-of-coercive-sums-with-growing-all-normalizations-and-checks"></a>

#### (v) All normalizations and checks

Return to $v$ of [(36.5.10)](#equation-normality-of-coercive-sums-with-growing-length-result). For $\alpha>0,\ d\in\mathbb R$, both allowed to move, the normalized functions needed are

$$
\frac{\alpha}{\alpha+v-id}.
$$

 When $|d|/\alpha$ is bounded these equal $G/(1-i(d/\alpha)G)$ with $G=(1+v/\alpha)^{-1}$. The reciprocal of the new denominator is bounded by $1+|d|/\alpha$ by direct division. Hence their action is normal by the just proved result and inversion of a normal operator commuting with its adjoint. When $|d|/\alpha\to\infty$ the functions tend uniformly to zero by the fixed sector bound on $v$. For example if $|v|\ge |d|/2$ use $\Re v\ge (c/\|M\|_\infty)|v|$, with $M=0$ trivial, and otherwise use the imaginary part. The same alternatives hold along any ultrafilter. Disk automorphisms of $p(v)$ are, up to rotation, twice these normalized functions minus one, by the half-plane change of variable. Apply [(36.4.25)](#equation-normality-for-all-disk-substitutions-from-normalized-abstract-statement) in every test to conclude [(36.5.10)](#equation-normality-of-coercive-sums-with-growing-length-result). This also works for parameters taking the value one at boundary points.

For a direct check of [(36.5.13)](#equation-normality-of-coercive-sums-with-growing-length-the-domain-of-the-two-actions-2) with all orientations explicit, the square norm on the right of the physical comparison uses $|1+tV|^{-2}$, whereas the analytic function in [(36.5.12)](#equation-normality-of-coercive-sums-with-growing-length-the-domain-of-the-two-actions) uses $(1+tV)^{-2}$. Their real-part comparison works uniformly **only because** the input stays in a strict sector. For $V=1+iR,\ t=R^{-2}$, the ratio $\Re(V a_t^2)/(|V||a_t|^2)\to0$. Separately, the two constants $u_1=1+iR,\ u_2=1-iR$ have sum 2 in a strict sector but $\sum|u_j|\to\infty$. Thus a sector bound on just the sum does not give the pointwise domination used above. Neither example is an obstruction to normality, since the examples are constants.

As a consequence, if two nonzero sums $v,w$ of the indicated types have the hypothesis, one can use their individual Cayley maps in any of the bounded length operations of [Proposition 36.4.5(vi)](#part-a-diagonal-substitution-principle-for-normality-normalized-substitutions-and-iterated-words), or iterate [(36.5.10)](#equation-normality-of-coercive-sums-with-growing-length-result) to a fixed depth. The proof carries no bound on such depth. The main missing case is a growing sum of positive-real-part inputs with unrestricted imaginary cancellation. One source is a Clark integral of many disk graphs, with terms $(1+y q_j(x))/(1-y q_j(x))$. One could instead use the accretive real energy itself by changing from square-root columns to pairs of analytic defect factors, or obtain a representation with a common sector before applying [(36.5.10)](#equation-normality-of-coercive-sums-with-growing-length-result). A result for derived parameters alone still needs a proof transferring the physical parent gap, and the full theorem remains unresolved.

<a id="proposition-matrix-adjoint-lifts-from-controlled-disk-partitions"></a>

### Proposition 36.5.3. Matrix adjoint lifts from controlled disk partitions (conditional)

Conditional proof for the matrix hypothesis of [Criterion 36.5.2](#criterion-normality-of-coercive-sums-with-growing-length). Two points are useful here. One can take linear images of disk columns with no bound on the operator norm of the row of coefficient matrices. One can also use a common modulus of uniform convexity in place of Hilbert structure on the space controlling oscillation.

<a id="part-matrix-adjoint-lifts-from-controlled-disk-a-class-of-moving-disk-matrices"></a>

#### (i) A class of moving disk matrices

Use the parents, all singular tests and Cayley normality convention of [Criterion 36.5.2(i)](#part-normality-of-coercive-sums-with-growing-result). In this argument $p$ is any moving disk-valued parameter for which every moving disk algebra Schur substitution acts normally in all the tests. By [(36.4.25)](#equation-normality-for-all-disk-substitutions-from-normalized-abstract-statement) one can just test the moving disk automorphisms. Matrix quotients are the unweighted $\mathcal Q_{0,I}(D,E)$ of [Proposition 19.3.3(i)](adaptive-disk-observations.md#part-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate). Write $[G]$ for the class of a bounded moving bidisk algebra matrix $G:D\to E$. The norm uses operator supremum and the closed subspace generated by $\sum_i F_i R_i$ with bounded operator norms of all $R_i$. Sizes are arbitrary, finite per test. Transposition preserves this norm. Write $T_G$ for the adjoint of multiplication by $G$ on the singular spaces, from $K(E)$ to $K(D)$. This map depends only on the class and is contractive in its quotient norm, also with identity amplifications. Indeed for a parent product the adjoint first applies the amplified parent adjoint, and the number of parent entries is fixed.

Let $M(t):D\to E$ be moving disk algebra matrices bounded by one. Assume that at each fixed $\eta>0$ there are disk partitions $\chi_i$ as in [(36.4.54)](#equation-mixed-disk-functions-and-analytic-lifts-of-setting-and-conclusions) and individual radii $0<r<1$. Their overlap and derivative constants are uniform in the tests at that $\eta$. Put $\theta_i(t)=\chi_i(rt)$, retaining only the finitely many supports meeting $r\overline{\mathbb D}$. Require numerical contractions $M_i:D\to E$ with

<a id="equation-matrix-adjoint-lifts-from-controlled-disk-partitions-a-class-of-moving-disk-matrices"></a>

$$
\limsup_n\sup_{|t|\le1}
             \left\|M(t)-\sum_i\theta_i(t) M_i\right\|\le\eta .
\tag{36.5.17}
$$

 There is a class $Q\in\mathcal Q_{0,I}(D,E)$, of norm at most one, with

<a id="equation-matrix-adjoint-lifts-from-controlled-disk-partitions-a-class-of-moving-disk-matrices-2"></a>

$$
T_{Q^{\mathsf T}}=T_{M(p)}^*,\qquad
         T_Q=T_{M(p)^{\mathsf T}}^*
\tag{36.5.18}
$$

 on every singular test, with independent identity amplifications. Here $Q$ in a subscript denotes any representative. Thus $C_{M(p)}=T_{M(p)^{\mathsf T}}$ intertwines all common scalar actions and their restricted adjoints. For the latter use the second equality, commutation with common analytic multipliers, and take adjoints. In particular square $M(p)$ may be used in [(36.5.10)](#equation-normality-of-coercive-sums-with-growing-length-result).

More generally, the closed collection of operator matrices on the disk obtained by taking finite sums, products, transposes, pointwise entrywise conjugates and uniform limits starting with these matrices has a contractive substitution in the matrix quotients. It respects products. The class of an analytic matrix in that collection is its ordinary substitution class. The pointwise conjugate maps to a class as in [(36.5.18)](#equation-matrix-adjoint-lifts-from-controlled-disk-partitions-a-class-of-moving-disk-matrices-2). These assertions refer to a fixed parameter sequence $p$. The number of operations for an approximant at each fixed tolerance is bounded before the test index varies.

<a id="part-matrix-adjoint-lifts-from-controlled-disk-proof-using-the-operator-quotient"></a>

#### (ii) Proof using the operator quotient

Use the contractive map of [(19.3.19)](adaptive-disk-observations.md#equation-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate-2), with one extra disk variable, no retained variables, and weight identity. Its inputs include

$$
H(t)(\overline{b(t)}\otimes I_D)
$$

 with $b$ a uniformly bounded Hilbert column and $H(t)$ uniformly bounded in operator norm. It sends this matrix to the class with $H(p)$ and $b^\sharp$ in place of $H(t)$ and $\overline{b(t)}$. It extends to the uniform closure and respects products by [Proposition 19.3.3(ix)](adaptive-disk-observations.md#part-weighted-elimination-for-mixed-matrix-substitutions-consequences-checks-and-scope). Analytic matrices are included by $b=1$. The norm on inputs is the limsup of the uniform norms on **the closed disk**.

For a partition as in [(36.5.17)](#equation-matrix-adjoint-lifts-from-controlled-disk-partitions-a-class-of-moving-disk-matrices), let $\psi=(\sqrt{\theta_i})_i$. [(36.4.60)](#equation-mixed-disk-functions-and-analytic-lifts-of-the-hilbert-valued-mixed-estimate-and)–[(36.4.63)](#equation-mixed-disk-functions-and-analytic-lifts-of-mixed-approximation-of-the-square-roots) give uniform vector approximations $\psi\sim A(t)\overline{b(t)}$, with uniformly bounded Hilbert–Schmidt norm of $A$ and Euclidean norm of $b$ for each fixed accuracy. The column lift is $[f]$ of [Proposition 36.4.7(v)](#part-mixed-disk-functions-and-analytic-lifts-from-a-hilbert-column-to-absolute-sum-probability-lifts) with

$$
|f|\le 1+\epsilon,\qquad |\Im f|\le\epsilon
                           \quad\text{on }\overline{\mathbb D}^2.
$$

 This is the same lift in [(19.3.19)](adaptive-disk-observations.md#equation-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate-2), by the formula on approximants and passage to the limit. In particular the disk matrix $U(t)=\sum_i\theta_i(t)M_i$ belongs to the domain with lift

<a id="equation-matrix-adjoint-lifts-from-controlled-disk-partitions-proof-using-the-operator-quotient"></a>

$$
\left[\sum_i f_i^2 M_i\right].
\tag{36.5.19}
$$

 Here is the dimension check. For the approximant, the block at column label $(a,b')$ of the analytic coefficient is $\sum_i A_{ia} A_{ib'} M_i$. The square sum of the operator norms of the blocks has square root at most $\sum_i \|A_{i,\cdot}\|^2$, by the triangle inequality in the label square sum. This bounds the row operator norm, so [(19.3.19)](adaptive-disk-observations.md#equation-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate-2) applies to the tensor square of the conjugated column. Its sharp is the tensor square of the sharp, by [Proposition 36.4.7(ii)](#part-mixed-disk-functions-and-analytic-lifts-amplification-and-the-scalar-mixed-estimate). On the input and the quotient side the bilinear operation $(u,v)\mapsto\sum_i u_i v_i M_i$ has norm at most one by Cauchy–Schwarz. On the quotient side apply this also to the parent corrections before taking closures. This proves [(36.5.19)](#equation-matrix-adjoint-lifts-from-controlled-disk-partitions-proof-using-the-operator-quotient).

The conjugated and transposed matrices have the same formula, replacing the numerical matrices alone. In particular the physical symbols for the two lifts of $U,\bar U$ differ after conjugation by at most

$$
\sum_i |f_i^2-\bar f_i^2|
                                      \le4(1+\epsilon)\epsilon .
$$

 Physical adjoint pairings on singular inputs now give [(36.5.18)](#equation-matrix-adjoint-lifts-from-controlled-disk-partitions-a-class-of-moving-disk-matrices-2) for the two lifts exactly by sending $\epsilon$ to zero, for a **fixed** partition sequence. There is no identification of a sum of separately restricted adjoints with an indexed operator. For products the two identities persist by factorization in reverse order and the ordinary transposition rule. They also persist under sums and limits by the quotient norm bounds. This proves the extension assertion, taking the closure first of the numerical matrices with partition weights and their algebraic combinations. By [(36.5.17)](#equation-matrix-adjoint-lifts-from-controlled-disk-partitions-a-class-of-moving-disk-matrices) this includes the stated generators. Analytic input is sent to its actual substitution by [(19.3.19)](adaptive-disk-observations.md#equation-weighted-elimination-for-mixed-matrix-substitutions-quotients-and-the-estimate-2). The proof makes no uniqueness claim for arbitrary classes satisfying only [(36.5.18)](#equation-matrix-adjoint-lifts-from-controlled-disk-partitions-a-class-of-moving-disk-matrices-2).

These constructions also give a physical version. For every fixed tolerance, $M(p)$ and the class of $\bar M$ have representatives which are uniformly that close after conjugation. Indeed start with [(36.5.19)](#equation-matrix-adjoint-lifts-from-controlled-disk-partitions-proof-using-the-operator-quotient) for an approximation to $M$. Add representatives of both quotient errors with sup norms at most twice the chosen error bound, then use the preceding physical estimate for the common $f$. In particular this conclusion concerns representatives. The original $M(p)$ can have different physical values.

<a id="part-matrix-adjoint-lifts-from-controlled-disk-uniform-convexity-suffices-for"></a>

#### (iii) Uniform convexity suffices for [(36.5.17)](#equation-matrix-adjoint-lifts-from-controlled-disk-partitions-a-class-of-moving-disk-matrices)

Let $U(t)$ be holomorphic disk maps into the unit balls of finite-dimensional complex Banach spaces $E_n$ with common modulus of uniform convexity. We need only disk algebra maps. Suppose

<a id="equation-matrix-adjoint-lifts-from-controlled-disk-partitions-uniform-convexity-suffices-for"></a>

$$
\|M(t)-M(v)\|_{\rm op}
               \le \omega(\|U(t)-U(v)\|_{E_n}),\qquad
                             \omega(a)\longrightarrow0
                                  \quad(a\downarrow0),
\tag{36.5.20}
$$

 with a common nondecreasing modulus vanishing at zero. Then [(36.5.17)](#equation-matrix-adjoint-lifts-from-controlled-disk-partitions-a-class-of-moving-disk-matrices) holds. In particular $M=\Lambda_n U$ works for any norm-one linear map **of Banach spaces** to the matrices with operator norm. In Hilbert coordinates, $\|\sum a_i B_i\|\le |a|$ is enough. No uniform row bound on $(B_i)_i$ is needed.

Here are details for the partition. Adapt [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives)–[(6.5.4)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-3). For $g(v)=\|v\|^2$, there is a common $d(h)>0$ with

$$
(g(v)+g(w))/2-g((v+w)/2)\ge d(h)
                   \quad(\|v\|,\|w\|\le1,\ \|v-w\|\ge h).
$$

 If the norms differ by at least a sufficiently small fixed multiple of $h$, use the square of half that difference. Otherwise the larger norm is at least $h/2$, and uniform convexity after division by that norm gives a deficit relative to its square which dominates the small difference of the two squares. Equivalently, in a contradicting sequence the norm difference tends to zero by the first bound, and the uniform deficit after normalization is impossible. If $Z$ is a random vector in this ball with mean $v$, Jensen's inequality for $(Z+v)/2$ gives

<a id="equation-matrix-adjoint-lifts-from-controlled-disk-partitions-uniform-convexity-suffices-for-2"></a>

$$
\mathbb E g(Z)-g(v)
                         \ge 2d(h)\Pr(\|Z-v\|\ge h).
\tag{36.5.21}
$$

 This replaces orthogonality for the stopped boundary means of [§6.4](structured-data-and-the-singular-reduction.md#section-a-singular-inner-function-and-a-complementary-idempotent). In particular the total length of the stops below a top interval $I$, where the conditional mean has changed by more than $h$, is at most $|I|/(2d(h))$ by telescoping. Truncate the tree first, retaining terminal means.

In periodic coordinates $u(s+iy)=U(\exp(2\pi i(s+iy)))$, the measure $\Delta g(u)$ is positive by convexity and the mean value property. In place of [(6.5.4)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-3) one has

<a id="equation-matrix-adjoint-lifts-from-controlled-disk-partitions-uniform-convexity-suffices-for-3"></a>

$$
\int_{J\times(0,|J|)} y\,d(\Delta g(u))\le C|J|.
\tag{36.5.22}
$$

 Use the cutoff $y\psi$ of [§6.4](structured-data-and-the-singular-reduction.md#section-a-singular-inner-function-and-a-complementary-idempotent) for the bounded function $g(u)$, first translating upward and mollifying. The second derivatives have total first norm $O(|J|)$ and the bottom derivative costs $O(|J|)$. The bound passes to compact subboxes by distributional convergence and positivity, then to open boxes.

If $u$ oscillates by more than $h$ on $I\times[h\ell,\ell]$, $\ell=|I|$, at some point $\|u'\|\ge h/(2\ell)$. By the Cauchy bound on the second derivative this persists with $h/(4\ell)$ on a disk of radius $a(h)\ell>0$ small enough to lie at heights between $h\ell/2$ and $2\ell$, even after tripling its radius. For each center in this disk take the circle of that radius about it. The mean norm of the increment on the circle is at least $a(h) h/4$ by Cauchy's formula for the first coefficient. Since every increment has norm at most two, [(36.5.21)](#equation-matrix-adjoint-lifts-from-controlled-disk-partitions-uniform-convexity-suffices-for-2) gives a strictly positive common lower bound on the increase of the mean of $g(u)$ from the center to its circle. By the disk Green formula this increase equals the integral of $\log(R/|z-z_0|)/(2\pi)$ against $\Delta g(u)$ in that circle, $R=a(h)\ell$. The same argument works by smoothing the continuous subharmonic function on the enlarged compact disk and passing to the limit. Average over the centers. The averaged logarithmic kernel is bounded by an absolute constant, by integrating the positive logarithm over a radius-$R$ disk and dividing by its area. Thus the enlarged disk costs at least $c(h)\ell$ in [(36.5.22)](#equation-matrix-adjoint-lifts-from-controlled-disk-partitions-uniform-convexity-suffices-for-3). Bounded overlap of the enlargements at comparable heights proves the required packing for exceptional boxes. This averaging removes the logarithmic singularity at a single center.

The remaining steps of [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives) use just Cauchy's estimate, integration on the rectangle comparing the boundary mean to the mean at height $h\ell$, and scalar mollification of the labels. These arguments hold for vector norms by the triangle inequality. Explicitly give a nonexceptional Whitney box the last stopped boundary mean as label. It is within $4h$ of $u$, using costs $h,2h,h$ for oscillation, vertical sides and the stopping rule. Subdivide each exceptional box into $O_h(1)$ small rectangles with fresh labels. Smooth at radius $c h y$, so the oscillation on each support is $O(h)$. The transition strips have integral of $ds\,dy/y$ bounded by $C_h |J|$ in each test box by the two packing bounds, counting the vertical edges of larger dyadic boxes on a common grid. Use the compact center construction of [§6.4](structured-data-and-the-singular-reduction.md#section-a-singular-inner-function-and-a-complementary-idempotent). This proves [(36.4.54)](#equation-mixed-disk-functions-and-analytic-lifts-of-setting-and-conclusions) with oscillation $O(h)$. Take $h$ small in [(36.5.20)](#equation-matrix-adjoint-lifts-from-controlled-disk-partitions-uniform-convexity-suffices-for), then take $r$ sufficiently near one separately at each index by uniform continuity. Choosing $M_i$ at points of the original supports proves [(36.5.17)](#equation-matrix-adjoint-lifts-from-controlled-disk-partitions-a-class-of-moving-disk-matrices).

<a id="part-matrix-adjoint-lifts-from-controlled-disk-checks-and-scope"></a>

#### (iv) Checks and scope

For a concrete Hilbert example, on the exterior algebra of $\mathbb C^N$ let $B_j$ be creation by the $j$-th orthonormal basis vector. Exterior multiplication by $v$ has norm $|v|$ by unitary rotation to a coordinate. Thus

$$
M(t)=N^{-1/2}\sum_{j=1}^N t^{2^j} B_j
$$

 satisfies [(36.5.20)](#equation-matrix-adjoint-lifts-from-controlled-disk-partitions-uniform-convexity-suffices-for) with the Hilbert column of the coefficients. Yet the row of $B_j$'s has norm $\sqrt N$, since the sum of the range projections is $N I$ on the top exterior degree. The column of the $B_j$'s also has norm $\sqrt N$ on degree zero. This checks the distinction from imposing a bounded row on these coefficients.

A common partition is a real restriction. For $M(t)=\operatorname{diag}(t^{2^j}:1\le j\le N)$, put $r_j=\exp(-2^{-j})$. Consecutive matrices at $r_j\xi,r_{j+1}\xi$ have operator distance at least $e^{-1/2}-e^{-1}$ for every $\xi$ on the circle. Under [(36.5.17)](#equation-matrix-adjoint-lifts-from-controlled-disk-partitions-a-class-of-moving-disk-matrices) at one sufficiently small tolerance, the summed absolute variations of the weights along those radii would therefore be $\gtrsim N$ on every ray. This is impossible by integrating in angle and using [(36.4.54)](#equation-mixed-disk-functions-and-analytic-lifts-of-setting-and-conclusions) on the whole disk. For the rescaling in [(36.5.17)](#equation-matrix-adjoint-lifts-from-controlled-disk-partitions-a-class-of-moving-disk-matrices), if $r\ge1/2$ use area comparability on the part from $r_1 r$ to $r_N r$. For $r<1/2$ use the uniform gradient bound on the inner half disk. The diagonal matrix itself has the required commutation by [(36.4.49)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns). The example only obstructs [(36.5.17)](#equation-matrix-adjoint-lifts-from-controlled-disk-partitions-a-class-of-moving-disk-matrices).

The same proof works if the error in [(36.5.17)](#equation-matrix-adjoint-lifts-from-controlled-disk-partitions-a-class-of-moving-disk-matrices) tends to zero through algebraic products of a fixed number of such partition matrices at each tolerance, or with finite sums with bounded factors there. One can ask whether one can form partitions on separate matrix subspaces in a way that preserves the operator bound on their sum. The ordinary column estimate alone would introduce a dimension factor. No conclusion about arbitrary moving Schur matrices, uniform approximation or the full parent gap is made here.

<a id="proposition-matrix-inverses-with-separated-large-directions"></a>

### Proposition 36.5.4. Matrix inverses with separated large directions (conditional)

We extend [Criterion 36.5.2](#criterion-normality-of-coercive-sums-with-growing-length) to a class of matrix forms of unbounded size. No common partition of the independent input parameters, or bound on the number of scales, is used. The key restriction concerns transfer between bounded and arbitrarily large directions of the real part. Pointwise normality on the torus suffices for this restriction.

<a id="part-matrix-inverses-with-separated-large-directions-the-criterion"></a>

#### (i) The criterion

Use the same sequences, tests, scalar $\pi$, spaces $K(D)$ with moving auxiliary Hilbert spaces and hypothesis on the Cayley parameters as in [Criterion 36.5.2(i)](#part-normality-of-coercive-sums-with-growing-result). For an analytic rectangular matrix $L$ of uniformly bounded operator norm write $C_L$ for the adjoint of multiplication by $L^{\mathsf T}$ on the singular spaces. Thus $C_{LM}=C_L C_M$, conjugate-linear in the symbols, using the matrices **before** forming the singular spaces. We call the following the intertwining condition on $L:D\to E$:

<a id="equation-matrix-inverses-with-separated-large-directions-the-criterion"></a>

$$
C_L\pi(h)^{[D]*}=\pi(h)^{[E]*} C_L
     \quad\text{for every moving scalar algebra contraction }h
                      \text{ in every singular test}.
\tag{36.5.23}
$$

 The same equation without the stars is automatic. Independent finite amplifications are included. This is the matrix hypothesis of [(36.5.10)](#equation-normality-of-coercive-sums-with-growing-length-result), and [Proposition 36.5.3](#proposition-matrix-adjoint-lifts-from-controlled-disk-partitions) supplies examples.

Take any list of analytic accretive scalars $u_j$ as in [(36.5.10)](#equation-normality-of-coercive-sums-with-growing-length-result), with all moving Schur substitutions in their Cayley coordinates normal in all tests. Let $B:D\to\mathbb C^J$ be numerical, even with no uniform norm bound, and put

$$
b=\operatorname{diag}(\sqrt{u_j}),\quad
 G=bB,\quad \widetilde G=b\bar B,\quad
 V=\widetilde G^{\mathsf T} M G,\quad H=\Re V .
$$

 Here $\Re V=(V+V^*)/2$, the bar on $B$ is entrywise, and $M$ is an analytic square matrix of uniformly bounded norm satisfying [(36.5.23)](#equation-matrix-inverses-with-separated-large-directions-the-criterion). All analytic symbols are continuous on the closed bidisk. Assume, with fixed $c>0$,

<a id="equation-matrix-inverses-with-separated-large-directions-the-criterion-2"></a>

$$
G^*G\ge I,\qquad H\ge c G^*G .
\tag{36.5.24}
$$

 We require these on the closed bidisk. It is enough that $G^*G\ge I$ there and the second inequality holds on the torus, by testing numerical vectors and separate subharmonicity. An identity block can be included by adjoining constant inputs.

Write $S=H^{-1/2} V H^{-1/2}$, so $\Re S=I$ and $\|S\|\le C$, since $\overline{\widetilde G}= \bar b B$ has the same Gram matrix as $G$. Require on the torus for every fixed $R<\infty$

<a id="equation-matrix-inverses-with-separated-large-directions-the-criterion-3"></a>

$$
\lim_{L\to\infty}\limsup_n
       \sup_{\mathbb T^2}
     \|\mathbf1_{(L,\infty)}(H)\, S\,\mathbf1_{[0,R]}(H)\|=0 .
\tag{36.5.25}
$$

 The same follows for $S^*$, since $S+S^*=2I$. If $V$ is pointwise normal on the torus the product vanishes already for $L\ge R$. Another sufficient condition is a uniform bound on $\|V H^{-1}\|$, giving $O(\sqrt{R/L})$. Both permit arbitrarily many large directions. Then

<a id="equation-matrix-inverses-with-separated-large-directions-the-criterion-4"></a>

$$
\boxed{\quad V^{-1},\qquad G V^{-1},\qquad
                   V^{-1}\widetilde G^{\mathsf T}
                                      \quad\text{satisfy (36.5.23).}\quad}
\tag{36.5.26}
$$

 All three are uniformly bounded by [(36.5.24)](#equation-matrix-inverses-with-separated-large-directions-the-criterion-2). The conclusion holds with just the lower bound $G^*G\ge c'I$ for fixed $c'>0$, by constant rescaling. No assertion of normality of a noncommuting matrix family is intended.

<a id="part-matrix-inverses-with-separated-large-directions-positive-comparison-and-a-dense-domain"></a>

#### (ii) Positive comparison and a dense domain

Let $g=V^{-1}$, $A=C_g$, $a_t=(I+tV)^{-1}$, and define

$$
C_t=C_{G a_t},\qquad E_t=(C_{a_t\widetilde G^{\mathsf T}})^*,
                                   \qquad t>0.
$$

 For fixed $t$ these are bounded uniformly. Their physical pairings use $\bar b\bar B\bar a_t$ and $b\bar B a_t^{\mathsf T}$, respectively. In particular the two regularizing matrices on the input are adjoints of each other. We have

<a id="equation-matrix-inverses-with-separated-large-directions-positive-comparison-and-a-dense-domain"></a>

$$
E_t^* C_M C_t=C_{V a_t^2}= A(A+tI)^{-2}.
\tag{36.5.27}
$$

 In contrast with the scalar sector proof we will use a real-part comparison for $V a_t$, and integrate [(36.5.27)](#equation-matrix-inverses-with-separated-large-directions-positive-comparison-and-a-dense-domain).

The matrix $A$ acting on $K(D)$ is accretive by physical pairing, and $K_1=(\ker A)^\perp=\overline{\operatorname{ran} A}$ reduces all $\pi(h)^{[D]}$. Indeed $\ker A=\ker A^*$ by accretivity, and the contractions $C_{a_t}=A(A+tI)^{-1}$ tend strongly to $P_{K_1}$ as in [Criterion 36.5.2(iv)](#part-normality-of-coercive-sums-with-growing-the-resolvent-and-normality). Use the same identities for matrix symbols.

For $x\in K(D)$ use physical representatives of bounded second norm. Let $\nu_x$ be the positive finite measure on $[c,\infty]$ given by the spectral distributions of $\bar H$ on those representatives, integrated against the laws and weakly limited along the ultrafilter. For continuous functions on that compact set this description is independent of the representatives. Put

$$
J_t(x)=\Re\langle x,C_{V a_t} x\rangle .
$$

 We have the following bounds with constants independent of $t>0$:

<a id="equation-matrix-inverses-with-separated-large-directions-positive-comparison-and-a-dense-domain-2"></a>

$$
\begin{aligned}
 J_t(x)&\asymp \int\frac{d\nu_x(\lambda)}{\lambda^{-1}+t},\\
 \max(\|C_t x\|^2,\|E_t x\|^2)&\le C J_t(x).
 \end{aligned}
\tag{36.5.28}
$$

 In fact $\Re V^{-1}=H^{-1/2} S^{-*} S^{-1} H^{-1/2}\asymp H^{-1}$, where $S^{-*}=(S^{-1})^*$. The matrix $V^{-1}+tI$ has real part comparable to $H^{-1}+tI$ and is bounded as a form relative to that positive matrix. Normalize by its inverse square root on the two sides. The normalized matrix has norm bounded above and real part bounded below by a positive constant. Its inverse has these properties too, by the real-part identity just used. Undoing the normalization gives $\Re(V a_t)\asymp(H^{-1}+tI)^{-1}$. Moreover

$$
\Re(Va_t)=a_t^* H a_t+t(Va_t)^*(Va_t)
          =a_t H a_t^*+t(Va_t)(Va_t)^* .
$$

 These formulas prove [(36.5.28)](#equation-matrix-inverses-with-separated-large-directions-positive-comparison-and-a-dense-domain-2) by conjugating, taking physical pairings and using compression for both orientations.

On $K_1$ define

$$
\mathcal D=\{x:\sup_{t>0} J_t(x)<\infty\}.
$$

 The measure description is integrability of $\lambda$, including the infinite endpoint. On $K_1$ either of the two conditions $\sup_t\|C_t x\|<\infty$ and $\sup_t\|E_t x\|<\infty$ separately characterizes the same domain. To see the missing direction, let either supremum be at most $d$. Then

$$
tJ_t(x)
  =\int_0^t \Re\langle E_s x,C_M C_s x\rangle\,ds
  \le C d\int_0^t\sqrt{J_s(x)}\,ds
  \le C' d\,t \sqrt{J_t(x)} .
$$

 The equality follows by integrating $-d C_{a_s}/ds$ from $s>0$ and taking the lower endpoint to zero on $K_1$. For the last inequality use [(36.5.28)](#equation-matrix-inverses-with-separated-large-directions-positive-comparison-and-a-dense-domain-2) to bound $J_s\le C(t/s) J_t$ for $s\le t$. Cancellation proves the characterization. By the two intertwinings without unknown adjoints, $\mathcal D$ is invariant under every common scalar action and its adjoint. It contains $A K(D)$ by the $C_t$ characterization and $\|G a_t V^{-1}\|\le C$, using commutation of $V^{-1}$ and $a_t$.

<a id="part-matrix-inverses-with-separated-large-directions-strong-limits-and-the-phase-comparison"></a>

#### (iii) Strong limits and the phase comparison

Here is the role of [(36.5.25)](#equation-matrix-inverses-with-separated-large-directions-the-criterion-3). The matrices $H^{1/2}a_t H^{-1/2}$ are uniformly bounded since

$$
H^{1/2}(I-a_t)H^{-1/2}=t H^{1/2} a_t H^{1/2} S,\qquad
 \|t H^{1/2} a_t H^{1/2}\|\le1.
$$

 The last matrix is the inverse of $t^{-1} H^{-1}+S$. The same conclusions hold for $a_t^*$. For any fixed $R$ we have

<a id="equation-matrix-inverses-with-separated-large-directions-strong-limits-and-the-phase-comparison"></a>

$$
\lim_{t\downarrow0}\limsup_n \sup_{\mathbb T^2}
        \|H^{1/2}(I-a_t)\mathbf1_{[0,R]}(H)\|=0,
\tag{36.5.29}
$$

 also for $a_t^*$. In the preceding identity insert the two cuts at $L$ between $H^{1/2}a_t H^{1/2}$ and $S$. Above $L$ use [(36.5.25)](#equation-matrix-inverses-with-separated-large-directions-the-criterion-3) and the bound one, with the extra factor $\sqrt R$. Below $L$ use $\|H^{1/2}a_t\|\le C/\sqrt t$ from [(36.5.28)](#equation-matrix-inverses-with-separated-large-directions-positive-comparison-and-a-dense-domain-2)'s physical identity, paying $C\sqrt{t L R}$. Choose $L$ first.

Consequently on $\mathcal D$ the operators $C_t,E_t$ have strong limits $\mathcal C,\mathcal E$, and

<a id="equation-matrix-inverses-with-separated-large-directions-strong-limits-and-the-phase-comparison-2"></a>

$$
\lim_{t\downarrow0}\lim_{\mathcal U}
  \int\|\bar H^{1/2}(\bar a_t-a_t^{\mathsf T})x\|^2\,d\mu=0 .
\tag{36.5.30}
$$

 For clarity the needed tail estimate, after cutting the **input** at $R$ in the spectral resolution of $\bar H$, is bounded in squared norm by $C\int_{\lambda\ge R}\lambda\,d\nu_x$. To justify it apply the physical bounds of [(36.5.28)](#equation-matrix-inverses-with-separated-large-directions-positive-comparison-and-a-dense-domain-2) at each fixed $t$ on the upper part, with weight $(\lambda^{-1}+t)^{-1}$, continuous and bounded even at infinity. Use the closed cutoff for the upper bound after taking the weak limit. Now dominate on the limiting measure by $\lambda$. This works also for differences at two fixed $s,t$. The lower part is handled by [(36.5.29)](#equation-matrix-inverses-with-separated-large-directions-strong-limits-and-the-phase-comparison). In particular we never assume uniform integrability of the untruncated physical $H$-energies before the limit.

We can apply [Lemma 36.5.1(ii)](#part-lifting-a-column-of-square-roots-normal-diagonal-actions-and-a-decomposition-of-the-column)–[Lemma 36.5.1(iv)](#part-lifting-a-column-of-square-roots-combining-the-two-orientations) exactly in the form of [Criterion 36.5.2(iii)](#part-normality-of-coercive-sums-with-growing-comparison-on-the-domain), with the following details. Make the $u_j$ strictly accretive first if necessary. This can be done with arbitrarily small errors for each finite index in $G,\widetilde G,V$, keeping uniform coercivity with a smaller constant. In [(36.5.29)](#equation-matrix-inverses-with-separated-large-directions-strong-limits-and-the-phase-comparison) one can just use the original estimate via continuous dependence for each fixed $t$ and a continuous low cutoff equal to one on $[0,R]$, supported in $[0,2R]$. Equivalently choose the perturbations to give uniform error $o(1)$ on $1/n\le t\le n$ in all weighted matrices there and for the first $n$ integer continuous cutoffs. The conclusion [(36.5.26)](#equation-matrix-inverses-with-separated-large-directions-the-criterion-4) is unchanged. This avoids any continuity claim about spectral projections across a fixed endpoint.

In [(36.5.5)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-3) use the argument for the two maps $C_t,E_t$. Their inputs in component $j$ are now $(\bar B\bar a_t x)_j$ and $(\bar B a_t^{\mathsf T} x)_j$. Use the first of these for the imaginary-part term of [(36.5.6)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-4). Its squared mass with weights $|u_j|$ is at most $C J_t(x)$ in the physical limit. The proof of [(36.5.7)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-5) is on the test vector alone and does not change. Thus the resulting error is at most $C_\eta\sqrt{J_t(x)/L'}\|y\|$ for tent width $L'$ and fixed spectral annulus $\eta$. The second term, accounting for the difference of the inputs, costs at most $C_{L'}\|y\|$ times the square root in [(36.5.30)](#equation-matrix-inverses-with-separated-large-directions-strong-limits-and-the-phase-comparison-2) before its $t$-limit, by [(36.5.24)](#equation-matrix-inverses-with-separated-large-directions-the-criterion-2) and the square bound for $e^n f_{L'}$ of [Criterion 36.5.2(iii)](#part-normality-of-coercive-sums-with-growing-comparison-on-the-domain). Take $t\downarrow0$, then $L'\to\infty$, then $\eta\downarrow0$. Equations [(36.5.8)](#equation-lifting-a-column-of-square-roots-at-combining-the-two-orientations)–[(36.5.9)](#equation-lifting-a-column-of-square-roots-at-combining-the-two-orientations-2) give

$$
\mathcal E x=Q\mathcal C x,\qquad
       \mathcal C x=Q^*\mathcal E x\qquad (x\in\mathcal D),
$$

 where both $Q,Q^*$ commute with the common scalar actions and their adjoints. Thus both limiting maps intertwine both orientations of those scalar actions on $\mathcal D$.

<a id="part-matrix-inverses-with-separated-large-directions-inverse-side-factors-and-a-first-variation"></a>

#### (iv) Inverse, side factors and a first variation

For $x,z\in\mathcal D$ put $\mathfrak b(x,z)=\langle\mathcal E x,C_M\mathcal C z\rangle$. On the diagonal its real part is the limit of $J_t(x)$, by the integral identity in [Proposition 36.5.4(ii)](#part-matrix-inverses-with-separated-large-directions-positive-comparison-and-a-dense-domain) and convergence of the integrand at zero. Thus [(36.5.28)](#equation-matrix-inverses-with-separated-large-directions-positive-comparison-and-a-dense-domain-2) gives $\Re\mathfrak b(x,x)\ge c_1\|x\|^2$ with $c_1>0$. For $y\in K_1$, $z=A y$ is the unique solution on $\mathcal D$ of

$$
\mathfrak b(x,z)=\langle x,y\rangle
                                  \quad (x\in\mathcal D).
$$

 Use [(36.5.27)](#equation-matrix-inverses-with-separated-large-directions-positive-comparison-and-a-dense-domain) times $A$ and $C_{a_t}^2\to P_{K_1}$ strongly, then test differences on themselves. As in [(36.5.16)](#equation-normality-of-coercive-sums-with-growing-length-the-resolvent-and-normality), the two intertwinings on $\mathcal D$ and [(36.5.23)](#equation-matrix-inverses-with-separated-large-directions-the-criterion) for $M$ give [(36.5.23)](#equation-matrix-inverses-with-separated-large-directions-the-criterion) for $g$, using reduction on the kernel as well. In particular $\operatorname{ran} A^*\subset\mathcal D$ also follows directly from the $E_t$ characterization since $a_t$ commutes with $V^{-1}$.

Finally,

$$
\mathcal C A=C_{G g},\qquad
       \mathcal E A^*=(C_{g\widetilde G^{\mathsf T}})^* .
$$

 Indeed $G(I-a_t)g=tG a_t$ has uniform norm $O(\sqrt t)$, and likewise on the other side. These identities prove the other two assertions of [(36.5.26)](#equation-matrix-inverses-with-separated-large-directions-the-criterion-4). In particular the first variation of the inverse on replacing $M$ by $M+zN$, at $z=0$, satisfies [(36.5.23)](#equation-matrix-inverses-with-separated-large-directions-the-criterion) for every bounded $N$ satisfying [(36.5.23)](#equation-matrix-inverses-with-separated-large-directions-the-criterion), since it is

$$
-g\widetilde G^{\mathsf T} N G g.
$$

 The inverses exist uniformly for sufficiently small complex $z$ by [(36.5.24)](#equation-matrix-inverses-with-separated-large-directions-the-criterion-2). The second coefficient introduces $Gg\widetilde G^{\mathsf T}$ between the two $N$'s. Although bounded, this last matrix has not been shown to satisfy [(36.5.23)](#equation-matrix-inverses-with-separated-large-directions-the-criterion) here.

<a id="part-matrix-inverses-with-separated-large-directions-tests-and-gap"></a>

#### (v) Tests and gap

For example with $M=I$ one can take any fixed mutually orthogonal decomposition of the input into directions, changing with the index, and put arbitrarily many rows proportional to each direction in $B$. If all $u_j$ lie in a common strict sector and the constant rows include the identity, [(36.5.24)](#equation-matrix-inverses-with-separated-large-directions-the-criterion-2) holds and $V$ is normal. The proof also works for sectorial $V$ with no simultaneous diagonalization. For instance use the two scalar constant inputs $1,R^2$ with $B=I$, $R\ge1$, and take $M$ to have diagonal one and entries $ia/R$ in both off-diagonal positions for an analytic scalar $\|a\|_\infty\le1/4$. Then $\Re V$ is comparable to $\operatorname{diag}(1,R^2)$, differs from it by at most $1/4$, and $\|V H^{-1}\|$ is uniformly bounded by writing $V=H+(V-H)$. The hypothesis on $M$ holds when $a$ has [(36.5.23)](#equation-matrix-inverses-with-separated-large-directions-the-criterion), and the matrices $V$ need not be normal.

To see what is at stake in [(36.5.29)](#equation-matrix-inverses-with-separated-large-directions-strong-limits-and-the-phase-comparison), take constant

$$
V_R=\begin{pmatrix}1&iR\\ iR&R^2\end{pmatrix},
       \qquad H_R=\operatorname{diag}(1,R^2),\qquad R\to\infty .
$$

 Use the same $B$ and inputs but take both off-diagonal entries of $M$ equal to $i$. This satisfies [(36.5.24)](#equation-matrix-inverses-with-separated-large-directions-the-criterion-2) and fails [(36.5.25)](#equation-matrix-inverses-with-separated-large-directions-the-criterion-3). On $e_1$, of $H_R$-energy one, the second coordinate of $H_R^{1/2} a_t e_1$ equals

$$
\frac{-itR^2}{(1+t)(1+tR^2)+t^2 R^2}
                      \longrightarrow\frac{-i}{1+2t}
                         \quad(R\to\infty,\ t>0).
$$

 The corresponding coordinate with $a_t^*$ is its conjugate. After $t\downarrow0$ their difference still has modulus two. So the physical comparison [(36.5.30)](#equation-matrix-inverses-with-separated-large-directions-strong-limits-and-the-phase-comparison-2) cannot be deduced from energy control alone, even on a single input. All the matrices here are numerical, hence do satisfy [(36.5.23)](#equation-matrix-inverses-with-separated-large-directions-the-criterion). This is a failure of the proof step, not of the desired intertwining.

One possibility is to obtain [(36.5.23)](#equation-matrix-inverses-with-separated-large-directions-the-criterion) for the missing middle matrix in [Proposition 36.5.4(iv)](#part-matrix-inverses-with-separated-large-directions-inverse-side-factors-and-a-first-variation) by separate output normalization. If this is obtained, the convergent inverse series first treats small changes of $M$, with a possible continuation along a coercive segment. No conclusion about arbitrary matrix inverses, all moving bidisk parameters, transfer of the parent gap or full corona inversion is proved here.

<a id="proposition-normalization-by-an-accretive-scalar-on-each-block"></a>

### Proposition 36.5.5. Normalization by an accretive scalar on each block (conditional)

This gives the missing middle matrix of [Proposition 36.5.4(iv)](#part-matrix-inverses-with-separated-large-directions-inverse-side-factors-and-a-first-variation) when the scales are supplied separately on fixed input blocks. The final form can mix the blocks arbitrarily, subject to the quantitative inverse bound below. The transfer restriction [(36.5.25)](#equation-matrix-inverses-with-separated-large-directions-the-criterion-3) is then unnecessary, even for the two-by-two example of [Proposition 36.5.4(v)](#part-matrix-inverses-with-separated-large-directions-tests-and-gap).

<a id="part-normalization-by-an-accretive-scalar-on-a-rectangular-normalization"></a>

#### (i) A rectangular normalization

Use the parents, all singular tests, $C_L$ and [(36.5.23)](#equation-matrix-inverses-with-separated-large-directions-the-criterion). Say that an accretive scalar has the normality hypothesis if all moving disk algebra Schur functions of its Cayley parameter have normal action on all these tests. For a list require this for every moving selection. The following assertion is simultaneous over an arbitrary growing finite list of blocks.

In block $i$, let $v_i$ and $u_{ij}$ be analytic scalars in the bidisk algebra with strictly positive real part on the closed bidisk. No uniform lower or upper bounds on their real parts or moduli are imposed. Suppose they have the normality hypothesis. Take numerical matrices $B_i:D_i\to\mathbb C^{J_i}$, also without any uniform bound, and write

<a id="equation-normalization-by-an-accretive-scalar-on-each-a-rectangular-normalization"></a>

$$
b_i=\operatorname{diag}_j(\sqrt{u_{ij}}),\quad G_i=b_i B_i,\qquad
       G_i^*G_i\le C\,(\Re v_i) I_{D_i}
\tag{36.5.31}
$$

 on the torus, with one finite $C$. Use principal roots. The comparison holds throughout by subharmonicity. Let

$$
T=\bigoplus_i T_i,\qquad T_i=G_i/\sqrt{v_i}.
$$

 Then $T,T^{\mathsf T}$ satisfy [(36.5.23)](#equation-matrix-inverses-with-separated-large-directions-the-criterion). More precisely, for

$$
T_i'=b_i\bar B_i/\sqrt{v_i},\qquad
           C=C_T,\quad E=(C_{(T')^{\mathsf T}})^*
$$

 (where the letter $C$ for the operator is local), there is an output operator $D$ such that

<a id="equation-normalization-by-an-accretive-scalar-on-each-a-rectangular-normalization-2"></a>

$$
E=D C,\qquad C=D^* E,
\tag{36.5.32}
$$

 and $D,D^*$ are approximable by analytic scalar diagonal actions to arbitrary fixed operator norm accuracy uniformly in all tests. Thus the actions of $T'$ and $T$ supply joint adjoint approximations after a diagonal change. For one input dimension and real $B_i$, these give the actual column lift [(36.5.1)](#equation-lifting-a-column-of-square-roots-at-statement) after scaling. For complex numerical coefficients use the conjugated coefficients in that lift. No equality of the numerical sizes of different blocks is needed.

The boundedness of $T$ alone is weaker than [(36.5.31)](#equation-normalization-by-an-accretive-scalar-on-each-a-rectangular-normalization). For example $u=1,\ v=\epsilon+i,\ B=1$ works for the boundedness and violates the required uniform real-part estimate. We also do not assume that $u_{ij}/v_i$ has positive real part.

<a id="part-normalization-by-an-accretive-scalar-on-comparison-on-one-spectral-annulus-of-the-denominator"></a>

#### (ii) Comparison on one spectral annulus of the denominator

First keep all given blocks but consider inputs $x$ supported in a fixed spectral annulus of their respective denominators. On the input and output spaces use the normal diagonal actions of the Cayley parameters of the $v_i$, with their indicated multiplicities. Write $\sigma$ for the associated half-plane spectral variable, as in [Lemma 36.5.1(ii)](#part-lifting-a-column-of-square-roots-normal-diagonal-actions-and-a-decomposition-of-the-column). We distinguish the two spaces by context. Both $C$ and $E$ intertwine the spectral calculi. For $C$ use adjoint multiplication and normal intertwining, for $E$ use the other orientation and take adjoints. The same holds for bounded scalar diagonal approximants on the outputs which commute with the denominator list. We assume

$$
x=\mathbf1_{\{\eta\le|\sigma|\le1/\eta\}} x,
                       \qquad 0<\eta<1 .
$$

Suppress $i$ in componentwise formulas and put $a_t=(1+tv)^{-1}$, $r_t(v)=\sqrt v/(1+t v)$. For $t>0$ fixed take

$$
C_t=C_{a_t G}= C\, r_t(\sigma),\qquad
            E_t=(C_{a_t (b\bar B)^{\mathsf T}})^*
                                  = E\,\overline{r_t(\sigma)} .
$$

 Direct sums are understood. The symbols $r_t$ are continuous in the closed Cayley disk and analytic inside. On these inputs $C_t x,E_t x$ tend strongly to $C\sqrt\sigma\,x,E\overline{\sqrt\sigma}\,x$.

For the physical comparison let $\nu_x$ be the weak ultralimit on the closed right half-plane compactified by infinity of the pushforwards by the $v_i$ of $|x_i|^2\mu$, summed over blocks. Since the relevant real functions are invariant under complex conjugation,

<a id="equation-normalization-by-an-accretive-scalar-on-each-comparison-on-one-spectral-annulus-of"></a>

$$
\int_{s\ne\infty}\frac{\Re s}{|1+t s|^2}\,d\nu_x(s)
 \le\int\Re\frac{s}{1+t s}\,d\nu_x(s)
 =\left\langle x,\Re\frac{\sigma}{1+t\sigma}x\right\rangle
 \le \eta^{-1}\|x\|^2 .
\tag{36.5.33}
$$

 The integrand on the left extends by zero at infinity, the middle one by $1/t$. Hence $\int_{s\ne\infty}\Re s\,d\nu_x\le\eta^{-1}\|x\|^2$, and

<a id="equation-normalization-by-an-accretive-scalar-on-each-comparison-on-one-spectral-annulus-of-2"></a>

$$
\lim_{t\downarrow0}\int_{s\ne\infty}
             \Re s\,|a_t(s)-\bar a_t(s)|^2\,d\nu_x(s)=0
\tag{36.5.34}
$$

 by dominated convergence. There is no use of a uniform sector bound for $v$.

Now apply the comparison proof [(36.5.3)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical)–[(36.5.9)](#equation-lifting-a-column-of-square-roots-at-combining-the-two-orientations-2), as adapted in [Criterion 36.5.2(iii)](#part-normality-of-coercive-sums-with-growing-comparison-on-the-domain). For clarity, the scale functions of that proof use the $u_{ij}$ alone. Write $V_0,W_0,U$ for its analysis maps and spectral unitary. All their bounds, and the two diagonal approximation assertions for $Q=(V_0^*V_0)^{-1}W_0^* U V_0$, are independent of any bound on the $u_{ij}$, since the scale ranges are chosen separately at each finite index. In the pairing [(36.5.5)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-3) with $C_t,E_t$, the factors replacing the input in component $ij$ are $\bar a_t(\bar B_i x_i)_j$ and $a_t(\bar B_i x_i)_j$. The first has physical squared norm summed with weights $|u_{ij}|$ bounded in the limit by $C_{\rm cmp}\eta^{-1}\|x\|^2$, where $C_{\rm cmp}$ is the constant of [(36.5.31)](#equation-normalization-by-an-accretive-scalar-on-each-a-rectangular-normalization). This uses the conjugate of [(36.5.31)](#equation-normalization-by-an-accretive-scalar-on-each-a-rectangular-normalization) and [(36.5.33)](#equation-normalization-by-an-accretive-scalar-on-each-comparison-on-one-spectral-annulus-of). The proof of [(36.5.7)](#equation-lifting-a-column-of-square-roots-at-a-logarithmic-cutoff-and-the-physical-5) concerns the test vector alone. Thus the first, imaginary-part term is bounded by $C_{\eta,\eta'}\|x\|\|y\|/\sqrt L$ with output annulus parameter $\eta'$ and tent width $L$. The difference of the two input factors costs at most $C_L\|y\|$ times the square root of the integral in [(36.5.34)](#equation-normalization-by-an-accretive-scalar-on-each-comparison-on-one-spectral-annulus-of-2), using the bound for $\sum_n e^{2n}|f_L(e^{-2n}u)|^2$ in [Criterion 36.5.2(iii)](#part-normality-of-coercive-sums-with-growing-comparison-on-the-domain). Take $t\downarrow0$ before sending $L\to\infty$ and then $\eta'\downarrow0$. The comparison gives

$$
\begin{aligned}
     E\,\overline{\sqrt\sigma}\,x &=Q\, C\sqrt\sigma\,x,\\
     C\sqrt\sigma\,x &=Q^* E\,\overline{\sqrt\sigma}\,x .
 \end{aligned}
$$

 By spectral intertwining and bounded division on the input annulus this says

<a id="equation-normalization-by-an-accretive-scalar-on-each-comparison-on-one-spectral-annulus-of-3"></a>

$$
E x=Q P C x,\qquad C x=P^* Q^* E x,\qquad
                  P=\sqrt\sigma/\overline{\sqrt\sigma}
\tag{36.5.35}
$$

 on the output, with any unit value assigned at zero and infinity. The diagonal $Q$ commutes with the spectral calculus of $\sigma$, by its analytic approximations and normal intertwining.

<a id="part-normalization-by-an-accretive-scalar-on-recovery-of-all-denominators"></a>

#### (iii) Recovery of all denominators

To cover escaping scales we must apply [Proposition 36.5.5(ii)](#part-normalization-by-an-accretive-scalar-on-comparison-on-one-spectral-annulus-of-the-denominator) to a new list **before** taking the limit. Copy each block $i$ over sufficiently many integers $k$. Use $e^{-2k}v_i$ and $e^{-2k}u_{ij}$, with the same $B_i$. This preserves [(36.5.31)](#equation-normalization-by-an-accretive-scalar-on-each-a-rectangular-normalization), both normalized matrices and the normality hypotheses. Write $\widehat C,\widehat E$ for the new actions and $Q,P,\sigma$ for the new comparison operators. Take the analysis maps $L_0,L$ from the old input and output to the respective enlarged spaces given by the column adjoint orientation on

$$
l(e^{-2k}v_i),\qquad l(r)=r^2/(1+r)^4 .
$$

 Use [(36.5.2)](#equation-lifting-a-column-of-square-roots-at-normal-diagonal-actions-and-a-decomposition) on the denominator scale list. Thus $R=L^* L$ is uniformly bounded above and below by positive constants. Both $R,R^{-1}$ have analytic scalar diagonal approximants, and $L^*$ can be approximated by analytic row actions. The same facts hold on the input. Both $L,L_0$ have arbitrarily small tails outside the fixed spectral annuli as the annuli increase, by the factorization in [(36.5.2)](#equation-lifting-a-column-of-square-roots-at-normal-diagonal-actions-and-a-decomposition). There is no claim about tails outside fixed ranges of **numerical** $k$.

We have

$$
L C=\widehat C L_0,\qquad L E=\widehat E L_0 .
$$

 The first identity is analytic multiplication. For the second take adjoints and use the same approximations to $L^*,L_0^*$ by rows of scalar analytic actions repeated identically on the two multiplicities. Such common choices follow from the sign averaging argument of [Lemma 36.5.1(ii)](#part-lifting-a-column-of-square-roots-normal-diagonal-actions-and-a-decomposition-of-the-column) and [(36.4.49)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns), since the only data for the rows are the denominator lists. For each approximation the required intertwining for the transpose is ordinary multiplication.

Apply [(36.5.35)](#equation-normalization-by-an-accretive-scalar-on-each-comparison-on-one-spectral-annulus-of-3) to $L_0 x$ by annular truncation. It gives

$$
L E=Q P L C,\qquad L C=P^*Q^* L E .
$$

 In $L^* Q P L$ and its adjoint one can cut off $P$ continuously near zero and infinity, at arbitrarily small cost by the tail bounds. Approximate that continuous function by polynomials in the normal Cayley diagonal and its adjoint, and use [(36.4.49)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns). With the row approximations just proved, $L^* Q P L$ and its adjoint therefore have analytic scalar diagonal approximants on the old output, uniformly in all tests. They commute with $R^{-1}$ by diagonal approximation. This proves [(36.5.32)](#equation-normalization-by-an-accretive-scalar-on-each-a-rectangular-normalization-2) with

$$
D=R^{-1} L^* Q P L .
$$

 The original $C$ intertwines the scalar actions and $E$ intertwines their adjoints. Since $D,D^*$ intertwine both, [(36.5.32)](#equation-normalization-by-an-accretive-scalar-on-each-a-rectangular-normalization-2) proves the rest, including the transposed assertion by applying the result to $\bar B_i$. For a single input column, if $D'$ is a diagonal approximant, the two orientations of $\operatorname{diag}(d'_j) T$ approach $E$ and the adjoint of $C_{T'}$ when $T'=T$. Use [(36.4.44)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-quotient-and-all-law-action) exactly as after [(36.5.9)](#equation-lifting-a-column-of-square-roots-at-combining-the-two-orientations-2) to obtain [(36.5.1)](#equation-lifting-a-column-of-square-roots-at-statement). For complex coefficients of one column, apply this first to their moduli and then use the diagonal of numerical phases and its conjugate.

<a id="part-normalization-by-an-accretive-scalar-on-coupled-inverse"></a>

#### (iv) Coupled inverse

Let $G=\bigoplus_i G_i,\ \widetilde G=\bigoplus_i b_i\bar B_i,\ \Lambda=\bigoplus_i\sqrt{v_i} I_{D_i}$, and $M$ be any uniformly bounded square analytic matrix satisfying [(36.5.23)](#equation-matrix-inverses-with-separated-large-directions-the-criterion). Suppose

<a id="equation-normalization-by-an-accretive-scalar-on-each-coupled-inverse"></a>

$$
V=\widetilde G^{\mathsf T} M G,\qquad
          \Re V\ge c\,\Lambda^*\Lambda
\tag{36.5.36}
$$

 on the closed bidisk, with fixed $c>0$. It is enough to impose the latter on the torus by scalar subharmonicity. Then **without [(36.5.25)](#equation-matrix-inverses-with-separated-large-directions-the-criterion-3)**

<a id="equation-normalization-by-an-accretive-scalar-on-each-coupled-inverse-2"></a>

$$
G V^{-1}\widetilde G^{\mathsf T}
                                      \quad\text{satisfies (36.5.23)}.
\tag{36.5.37}
$$

 If $|v_i|\ge c'>0$ uniformly on the closed bidisk, the three matrices in [(36.5.26)](#equation-matrix-inverses-with-separated-large-directions-the-criterion-4) do too.

Indeed $W=\Lambda^{-1} V\Lambda^{-1}=(T')^{\mathsf T} M T$ has [(36.5.23)](#equation-matrix-inverses-with-separated-large-directions-the-criterion). For a vector $y$ set $x=\Lambda^{-1}y$. Then

$$
c\|y\|^2\le\Re\langle x,Vx\rangle
       \le\|\Lambda^*x\|\,\|Wy\|=\|y\|\,\|Wy\|.
$$

 Thus $W^{-1}$ is uniformly bounded analytic, and its action, the inverse of $C_W$, also has [(36.5.23)](#equation-matrix-inverses-with-separated-large-directions-the-criterion). The desired middle matrix equals $T W^{-1}(T')^{\mathsf T}$. This direct normalization avoids a perturbation series. Under the extra lower bound, $\Lambda^{-1}$ satisfies [(36.5.23)](#equation-matrix-inverses-with-separated-large-directions-the-criterion) as well. To see this one may replace $v_i^{-1/2}$ by $(v_i+\epsilon)^{-1/2}$ with uniform $O_{c'}(\epsilon)$ error. For fixed $\epsilon>0$ use bounded disk substitutions and [(36.4.49)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns). This proves all three remaining assertions.

For an example take disjoint groups of rows with $B_i$ a single numerical column, and $v_i=\sum_j |(B_i)_j|^2 u_{ij}$ with $\Re v_i\ge c\sum_j |(B_i)_j|^2|u_{ij}|$. Their normality hypothesis follows from [(36.5.10)](#equation-normality-of-coercive-sums-with-growing-length-result). This is a diagonal starting form even when the column sizes and their scales vary independently. One can now use arbitrary $M$ satisfying [(36.5.23)](#equation-matrix-inverses-with-separated-large-directions-the-criterion) and [(36.5.36)](#equation-normalization-by-an-accretive-scalar-on-each-coupled-inverse). The same conclusion holds for higher-dimensional blocks with scalar reference $v_i$ in [(36.5.31)](#equation-normalization-by-an-accretive-scalar-on-each-a-rectangular-normalization), with no assumption on commutation of the coefficient matrices within those blocks. In [Proposition 36.5.4(v)](#part-matrix-inverses-with-separated-large-directions-tests-and-gap) use two one-dimensional groups with $u_1=v_1=1,\ u_2=v_2=R^2$, thus recovering all factors despite failure of [(36.5.25)](#equation-matrix-inverses-with-separated-large-directions-the-criterion-3).

The numerator estimate in [Proposition 36.5.5(ii)](#part-normalization-by-an-accretive-scalar-on-comparison-on-one-spectral-annulus-of-the-denominator) used $\Re v$, not a bound by $|v|$ only. For a positive harmonic test at a fixed finite point, even the usual half-plane boundary Poisson law has infinite first absolute moment in the imaginary direction. Explicitly at 1 the boundary law on $i\mathbb R$ has density $1/(\pi(1+y^2))$. Its integral of $|y|$ through height $R$ is $\log(1+R^2)/\pi$. This obstructs replacing the moment argument by absolute integrability inferred from harmonic tests. It is not a counterexample to [(36.5.32)](#equation-normalization-by-an-accretive-scalar-on-each-a-rectangular-normalization-2) under weaker assumptions. One can ask whether one can use analytic powers of the numerator and denominator jointly to suppress this logarithm. A second issue is the availability of fixed input blocks when $G^*G$ has large rotating eigenspaces. No arbitrary parent gap or full corona result has been established.

<a id="proposition-imaginary-powers-and-bounded-quotients"></a>

### Proposition 36.5.6. Imaginary powers and bounded quotients (conditional)

There are two separate hypotheses. A bounded quotient of two positive-real-part functions may have a denominator which becomes arbitrarily small. A strip argument treats such scalar quotients both for normal actions and for the connected-set test. In the connected-set version this gives a uniform division consequence without an endpoint hypothesis. We distinguish the two conclusions carefully.

<a id="part-imaginary-powers-and-bounded-quotients-statement"></a>

#### (i) Statement

Consider either of the following settings.

- **Operators.** Use sequences in the bidisk algebra, a fixed parent sequence with fixed length and gap, and all regular-law singular tests of [Proposition 36.4.6](#proposition-universal-analytic-lifts-of-normal-adjoints-modulo-the-parent-ideal). The ordinary conclusion for a bounded scalar family is normality of the restricted actions $\pi$ of all moving selections. The substitution conclusion for a disk parameter is ordinary normality for all moving disk algebra Schur postcompositions. Use [(36.4.25)](#equation-normality-for-all-disk-substitutions-from-normalized-abstract-statement).

- **Characters.** Use [Proposition 19.2.2(v)](adaptive-disk-observations.md#part-connected-lifts-detected-by-a-summable-application-to-a-sufficient-criterion) on any countable disjoint union of open bidisks $X$, any assignments from the family and every nonempty compact connected set $C\subset U_X$, the complement of the closure of evaluations in $M(H^\infty(X))$. The ordinary conclusion is rigidity, i.e. constant character value on $C$. The substitution conclusion is rigidity after every disk Schur postcomposition varying by copy. Use [Proposition 19.2.7(i)](adaptive-disk-observations.md#part-moving-powers-disk-substitutions-and-finite-a-criterion-using-powers).

For functions in the right half-plane the substitution conclusion refers to $p(v)=(1-v)/(1+v)$. In the operator setting all unbounded-size symbols below are individually in the algebra. In the character setting holomorphic unbounded-size symbols need not be bounded even on an individual copy. We only evaluate bounded functions by characters.

Let $d$ be any family of holomorphic functions in the respective setting with $|\Im d|\le L<\infty$. Suppose

<a id="equation-imaginary-powers-and-bounded-quotients-statement"></a>

$$
e^{itd}\ \text{has the ordinary conclusion for all bounded
                   moving real }t .
\tag{36.5.38}
$$

 For every fixed $\lambda>0$ with $\lambda L<\pi/2$,

<a id="equation-imaginary-powers-and-bounded-quotients-statement-2"></a>

$$
\boxed{\quad e^{\lambda d}\text{ has the substitution
                        conclusion in the right half-plane}.\quad}
\tag{36.5.39}
$$

 In particular, if $\Re d\le C$ uniformly then $e^d$ has the ordinary conclusion. For the latter take $\lambda=1/N$ for a large fixed integer $N$. The bounded $q=e^{d/N}$ is recovered from $p(q)$ by a rational formula whose denominator has bounded analytic inverse $(1+q)/2$, and then one takes its $N$-th power. In the character setting [(36.5.38)](#equation-imaginary-powers-and-bounded-quotients-statement) with just one fixed nonzero $t$ suffices for [(36.5.39)](#equation-imaginary-powers-and-bounded-quotients-statement-2).

For example, for a fixed number of strictly accretive functions $V_l$ with the substitution conclusion in the chosen setting, form

<a id="equation-imaginary-powers-and-bounded-quotients-statement-3"></a>

$$
d=c+\sum_{l=1}^k a_l\log V_l,\qquad a_l\in\mathbb R,\quad
       \sum_l |a_l|+|\Im c|\le L_0 .
\tag{36.5.40}
$$

 All coefficients are numerical, varying by index, with unrestricted $\Re c$. Use principal logarithms. Then [(36.5.38)](#equation-imaginary-powers-and-bounded-quotients-statement) holds and $|\Im d|\le (1+\pi/2)L_0$. Indeed $V_l^{it a_l}$ is a uniformly bounded disk function of its Cayley parameter. For the operator version first approximate by radial disk functions separately for each finite index, possible by strict positivity on the compact bidisk. Their common supremum bound stays unchanged, up to arbitrary slack. Products preserve the ordinary conclusion, using normal intertwining for commuting normal actions in the operator case. This verifies the criterion for every bounded quotient $V_1/V_2$, with no requirement $|V_1|\le C\Re V_2$. It also gives the substitution conclusion for the quotient itself if the argument of the quotient as given by $\Im d$ lies in a fixed strict sector about the positive axis.

<a id="part-imaginary-powers-and-bounded-quotients-operator-proof"></a>

#### (ii) Operator proof

Write $w=\lambda d+\gamma$ with $\gamma$ an arbitrary moving real constant. Take

$$
Z(w)=\frac{1-e^w}{1+e^w},\qquad
     A(w)=\frac{e^w}{(1+e^w)^2},\qquad Z^2=1-4A .
$$

 On $|\Im w|\le\theta=\lambda L<\pi/2$, $Z$ is contractive. Both $A,ZA$ decay exponentially in $|\Re w|$ on every closed smaller strip of $|\Im w|<\pi$. Their restrictions to the real line have Fourier representations with coefficients bounded by $C_\beta e^{-\beta |s|}$ for $\theta<\beta<\pi$. Indeed shift the transform of each function to the line at height $-\beta$ for positive frequency and $+\beta$ for negative frequency, using the decaying vertical sides in finite rectangles. Fourier inversion and analytic continuation give the representations by $e^{isw}$ on our strip.

These two functions of $w$ have the ordinary conclusion. Here is a detail concerning moving frequencies. Truncate the Fourier integrals to a fixed compact frequency interval at cost $O_\beta(e^{-(\beta-\theta)R})$ for cutoff $R$. At each index choose a Riemann sum of sufficient accuracy there, with the sum of the absolute coefficients uniformly bounded for the fixed cutoff. The mesh may vary without bound in fineness, since each $w$ is individually bounded. Every selected $e^{isw}$ has normal action by [(36.5.38)](#equation-imaginary-powers-and-bounded-quotients-statement), with a common scalar bound. The action of the sum commutes with the adjoint of every common scalar action. Indeed on the whole indexed list [(36.4.49)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns) gives normality of the diagonal action by approximation of its adjoint with commuting analytic diagonals. It commutes with any common scalar action and hence with its adjoint. Sandwich by the numerical row and column obtained by splitting the coefficients by absolute square roots, including their phases on one side. Their norm product is bounded. Passing to the limit gives this commutation for both $A$ and $ZA$, hence normality. This does not exchange a test limit with a nonuniform Riemann sum.

Put $T=\pi(Z(w)),\ D=\pi(A(w))$. The kernel of $D$ and its orthogonal complement reduce $T$, since $D$ is normal and commutes with $T$. On the kernel $T^2=I$, so the contraction is unitary there. On the spectral portions $|D|\ge\epsilon>0$ the operator $T$ is the product of the commuting normal $TD$ and the inverse of $D$. They reduce to these portions by normal intertwining. The union is dense in the kernel complement. This proves normality for every real shift $\gamma$.

To obtain all normalizations put $q=e^{\lambda d}$ and consider $\alpha/(\alpha+q-i b)$ for arbitrary moving $\alpha>0,\ b$ real. If $|b|/\alpha$ is bounded, use $G=(1+q/\alpha)^{-1}$, with normal action just proved, and the expression $G/(1-i(b/\alpha)G)$. The reciprocal of this new denominator is bounded by $1+|b|/\alpha$. If the ratio tends to infinity the original normalized function tends uniformly to zero by the strict sector bound on $q$, splitting at $|q|=|b|/2$. These cases exhaust each ultrafilter. The normalizations give the disk automorphisms up to affine transformations and numerical phases as in [Criterion 36.5.2(v)](#part-normality-of-coercive-sums-with-growing-all-normalizations-and-checks). This proves [(36.5.39)](#equation-imaginary-powers-and-bounded-quotients-statement-2) by [Proposition 36.4.4](#proposition-normality-for-all-disk-substitutions-from-normalized-parameters).

<a id="part-imaginary-powers-and-bounded-quotients-character-proof"></a>

#### (iii) Character proof

Fix any assignment and continuum $C$. For real moving $\gamma$, the range of $Z(w)$ lies in the Cayley image of a fixed strict sector. Thus the only possible boundary character values are $1,-1$. In fact if a different unimodular number $\xi$ occurred, the scalar peak polynomial $(1+\bar\xi z)/2$ would have character value one and norm strictly less than one on this image.

For one fixed $t\ne0$ the bounded disk function

$$
f(z)=\exp\!\left(\frac{it}{\lambda}
                                  \log\frac{1-z}{1+z}\right)
$$

 satisfies $f(Z(w))=\exp(it\gamma/\lambda)e^{itd}$ by the chosen argument bound. Its character value is constant on $C$, since constant lists are rigid. At any character with $\chi(Z(w))=\zeta$ in the open disk, the bounded disk difference quotient $(f(z)-f(\zeta))/(z-\zeta)$ gives $\chi(f(Z(w)))=f(\zeta)$ by multiplication. A level set of a nonconstant holomorphic disk function is countable. Including the two possible endpoints leaves a countable connected image of $C$, hence a singleton. We have rigidity of $Z(w)$ for every shift.

For the zero propagation criterion of [Proposition 19.2.7(i)](adaptive-disk-observations.md#part-moving-powers-disk-substitutions-and-finite-a-criterion-using-powers) take the same $\alpha,b$ as in [Proposition 36.5.6(ii)](#part-imaginary-powers-and-bounded-quotients-operator-proof). On the copies with $|b|/\alpha\le B$, rigidity of the normalized function follows by the bounded rational formula. On the remaining copies choose $B$ large enough that $|\alpha/(\alpha+q-i b)|\le1/4$ by the strict sector bound. Then twice this function minus one cannot have a zero character value on these copies. The continuum selects one side of this finite split by the idempotent of the index subset. These are exactly the two cases needed for propagation of a zero of any normalized disk automorphism. Apply [Proposition 19.2.7](adaptive-disk-observations.md#proposition-moving-powers-disk-substitutions-and-finite-feedback-on-connected-sets) to obtain [(36.5.39)](#equation-imaginary-powers-and-bounded-quotients-statement-2).

<a id="part-imaginary-powers-and-bounded-quotients-division-and-boundaries-of-the-argument"></a>

#### (iv) Division and boundaries of the argument

In the character version take any fixed row length and fixed positive gap on the whole bidisk, with norm at most one. Allow one arbitrary scalar and require each other scalar to be a bounded expression $e^d$ as above, allowing numerical scalings, finite sums or products of such bounded expressions with fixed complexity and uniform factor bounds. The hypotheses on the inputs are those of the character version. For [(36.5.40)](#equation-imaginary-powers-and-bounded-quotients-statement-3) one can start for instance with positive-real-part functions whose Cayley parameters are the finite words or fixed-state feedback parameters of [Proposition 19.2.9](adaptive-disk-observations.md#proposition-using-disk-substitutions-as-inputs-to-further-observations), and also use the finite positive sums of [Proposition 19.2.7(ii)](adaptive-disk-observations.md#part-moving-powers-disk-substitutions-and-finite-products-positive-real-parts-and-sums). Each specified entry is rigid. By [Proposition 19.2.2(v)](adaptive-disk-observations.md#part-connected-lifts-detected-by-a-summable-application-to-a-sufficient-criterion) this gives uniform bounded holomorphic division. For bidisk algebra data with the gap on the whole closed bidisk, dilate the bounded inverse of the original row and correct the pairing by uniform continuity. This produces a uniform algebra bound. The divergence of the individual logarithms or of the reciprocals of the denominators across the family does not enter the conclusion.

For a check on the meaning of the bounded quotient, take $V_2=\epsilon+(1-z)$ and $V_1=\epsilon+2(1-z)$, $0<\epsilon<1$. Their ratio has norm at most two since it equals $2-\epsilon/V_2$ and $\epsilon/V_2$ lies in the disk of diameter $[0,1]$. Meanwhile $\|1/V_2\|_\infty=1/\epsilon$ and $\sup |V_1|/\Re V_2$ diverges, as seen at $z=e^{i\sqrt\epsilon}$. This example alone also has a single disk variable.

In the operator version, if a column in [(36.5.31)](#equation-normalization-by-an-accretive-scalar-on-each-a-rectangular-normalization) has instead $\sum_j |u_j|\le C|v|$, it is enough to have another strictly accretive $W$ with the normality hypothesis and

$$
\sum_j |u_j|\le C'\Re W,\qquad |W|\le C' |v| .
$$

 Use [(36.5.32)](#equation-normalization-by-an-accretive-scalar-on-each-a-rectangular-normalization-2) with $W$, followed by the ordinary normal scalar $\sqrt{W/v}$ from [(36.5.40)](#equation-imaginary-powers-and-bounded-quotients-statement-3). Products preserve the two-orientation lift by [(36.4.45)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-scalar-adjoint-lifting) and [(36.4.51)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns-3). One can take $W=\sum_j u_j$ whenever $\Re W\ge c\sum |u_j|$, by [(36.5.10)](#equation-normality-of-coercive-sums-with-growing-length-result), allowing an arbitrary argument of $v$ in its half-plane. This still leaves the case of strong cancellation.

The character argument does not infer rigidity from ordinary operator normality. The Fourier argument for the operators needs [(36.5.38)](#equation-imaginary-powers-and-bounded-quotients-statement) for bounded moving frequencies, and its scalar conclusion alone provides no dimension-free operator result by summing individual errors. In [(36.5.40)](#equation-imaginary-powers-and-bounded-quotients-statement-3) a growing number of terms would require control of a growing product of imaginary powers. There is no conclusion here for that product or for unrestricted parents.

<a id="proposition-averaging-logarithms-by-differentiating-the-squared-norm"></a>

### Proposition 36.5.7. Averaging logarithms by differentiating the squared norm (conditional)

The growing-product difficulty in the **operator** version of [Proposition 36.5.6](#proposition-imaginary-powers-and-bounded-quotients) admits an exact solution. One can also test only the imaginary parts of logarithms, with no simultaneous estimate for their real parts. This proof does not transfer the conclusion to character rigidity.

<a id="part-averaging-logarithms-by-differentiating-the-squared-statement"></a>

#### (i) Statement

Use all regular-law singular tests of [Proposition 36.4.6(i)](#part-universal-analytic-lifts-of-normal-adjoints-quotient-and-all-law-action)–[Proposition 36.4.6(iii)](#part-universal-analytic-lifts-of-normal-adjoints-varying-scalar-families-and-vector-columns) for one sequence of parents. Write $K$ for the kernel of the parent multiplier adjoint in the ultraproduct of the analytic second-norm closures, $\pi$ for the restriction of scalar multiplier adjoints, and use the same convention for independent finite auxiliary factors. For a uniformly bounded, possibly nonanalytic physical scalar $f$ on the torus, define

$$
\mathcal P(f)=P_K M_f|_K
$$

 using multiplication on the **full** physical second-norm spaces before passage to the ultraproduct. The convention is linear, so $\mathcal P(\bar h)=\pi(h)$ for a uniformly bounded analytic scalar $h$. Real $f$ gives a selfadjoint operator.

Use arbitrary moving finite lists $d_j\in A(\mathbb D^2)$ with $|\Im d_j|\le L$ on the torus for one finite $L$, hence on the closed bidisk. There is no uniform bound on their real parts. Assume for every moving selection $j$ and every fixed real $t$ in some open interval about zero that $\pi(e^{itd_j})$ is normal in every singular test. Then

<a id="equation-averaging-logarithms-by-differentiating-the-squared-norm-statement"></a>

$$
\boxed{\begin{gathered}
       a_j\in\mathbb R,\quad \sum_j |a_j|\le C,\quad
       d=c+\sum_j a_j d_j,\quad |\Im c|\le C
       \\[2pt]
       \Longrightarrow\quad
       \pi(e^{itd})\ \text{is normal in every test for
                                       every bounded moving real }t .
 \end{gathered}}
\tag{36.5.41}
$$

 The coefficients and $c$ are numerical at each index. Subsequence choices are included throughout. Thus [(36.5.39)](#equation-imaginary-powers-and-bounded-quotients-statement-2) holds for arbitrary lists in [(36.5.40)](#equation-imaginary-powers-and-bounded-quotients-statement-3) in this setting, and $\pi(e^d)$ is normal if $\Re d$ is uniformly bounded above. One can freely take real weighted geometric means with bounded total absolute weight in the logarithms. This allows many small factors with neither a uniform tail nor any bound on the magnitudes of their logarithms.

In fact for any $d\in A$ with a uniform bound on $|\Im d|$, the key condition is

<a id="equation-averaging-logarithms-by-differentiating-the-squared-norm-statement-2"></a>

$$
[\mathcal P(\Im d),\pi(h)]=0
         \quad\text{for every moving scalar algebra contraction }h
                     \text{ and every singular test}.
\tag{36.5.42}
$$

 It is equivalent to the imaginary-power normality on the right of [(36.5.41)](#equation-averaging-logarithms-by-differentiating-the-squared-norm-statement), and also to the fixed-$t$ hypothesis near zero with $d$ in place of $d_j$. The same conclusions hold if $\Im d$ is uniformly approximated on the torus by imaginary parts as on the left of [(36.5.41)](#equation-averaging-logarithms-by-differentiating-the-squared-norm-statement), with separate uniform constants for each fixed accuracy. One only needs vanishing compressed errors in all tests as the accuracy increases.

<a id="part-averaging-logarithms-by-differentiating-the-squared-the-projection-error-is-quadratic"></a>

#### (ii) The projection error is quadratic

For a fixed test write $u_t=e^{itd},\ U(t)=\pi(u_t)$, $t\in\mathbb R$, and $Y=\mathcal P(\Im d)$. In this section let $|\Im d|\le B$. These operators form a group of invertible bounded operators with $\|U(t)\|,\|U(t)^{-1}\|\le e^{B|t|}$. We need no continuity of this group. We have the **norm** estimate

<a id="equation-averaging-logarithms-by-differentiating-the-squared-norm-the-projection-error-is-quadratic"></a>

$$
U(t)^*U(t)= I-2t Y+O_B(t^2),\qquad |t|\le1,
\tag{36.5.43}
$$

 where the star is the Hilbert adjoint **on $K$**. The constant depends only on $B$.

Indeed on the physical spaces let $P$ be the orthogonal projection onto the analytic closure. For $x\in K$, $P(\bar u_t x)=U(t)x$ in the ultraproduct, by adjoint commutation with the parent. The identity in norm is

$$
\langle x,(\mathcal P(|u_t|^2)-U(t)^*U(t))x\rangle
                           =\|(I-P)(\bar u_t x)\|^2 .
$$

 We used $P$, not a projection onto a prelimit kernel. The analytic multiplier $u_t^{-1}$ preserves the analytic closure, and pointwise

$$
|\bar u_t-u_t^{-1}|=
            |u_t^{-1}|\,|e^{-2t\Im d}-1|\le 2B e^{3B}|t|.
$$

 Consequently the defect on the right is at most $4B^2 e^{6B}t^2\|x\|^2$. Finally expand $e^{-2t\Im d}$ with uniform scalar remainder bounded by $2B^2 e^{2B} t^2$. This proves [(36.5.43)](#equation-averaging-logarithms-by-differentiating-the-squared-norm-the-projection-error-is-quadratic) by real quadratic forms. The linear approximation of the analytic multiplier $u_t$ itself would have no uniform error estimate with unbounded $\Re d$.

<a id="part-averaging-logarithms-by-differentiating-the-squared-exact-criterion"></a>

#### (iii) Exact criterion

If $U(t)$ is normal at every fixed sufficiently small $t$, it commutes with every common scalar action and so does its adjoint by normal intertwining. Divide [(36.5.43)](#equation-averaging-logarithms-by-differentiating-the-squared-norm-the-projection-error-is-quadratic) by $t$ after subtracting the identity, and take $t\to0$ to prove [(36.5.42)](#equation-averaging-logarithms-by-differentiating-the-squared-norm-statement-2).

Conversely suppose [(36.5.42)](#equation-averaging-logarithms-by-differentiating-the-squared-norm-statement-2). In particular $Y$ commutes with the entire group and its adjoints, by rescaling at each fixed time. For $H(s)=U(s)^*U(s)$ the group identity gives

$$
H(s+t)-H(s)=U(s)^*(H(t)-I)U(s) .
$$

 Thus $H$ is differentiable in operator norm by [(36.5.43)](#equation-averaging-logarithms-by-differentiating-the-squared-norm-the-projection-error-is-quadratic) and satisfies $H'(s)=-2H(s)Y,\ H(0)=I$. Multiplying by $\exp(2sY)$ gives

<a id="equation-averaging-logarithms-by-differentiating-the-squared-norm-exact-criterion"></a>

$$
U(s)^* U(s)=e^{-2sY} .
\tag{36.5.44}
$$

 This commutes with the invertible $U(s)$, proving normality. The same proof for $d'=t_n d$ works for every bounded moving real sequence $t_n$. Its compressed imaginary part is $(\lim_{\mathcal U} t_n)Y$. Taking time one gives the moving version without exchanging moving times with a possibly discontinuous group. This proves the equivalences.

An additional identity follows from [(36.5.44)](#equation-averaging-logarithms-by-differentiating-the-squared-norm-exact-criterion). The positive part of the polar decomposition is $\exp(-sY)$, so $U(s)\exp(sY)$ is a unitary group. Abrupt changes in the real parts of logarithms may remain in this group. For instance $d_n=n$ numerical gives $Y=0$ and the unitary character $\lim_{\mathcal U} e^{-isn}$. The computation of $H$ did not require differentiating these phases.

<a id="part-averaging-logarithms-by-differentiating-the-squared-passing-to-a-growing-list"></a>

#### (iv) Passing to a growing list

Although [(36.5.42)](#equation-averaging-logarithms-by-differentiating-the-squared-norm-statement-2) is linear in the imaginary part, one cannot infer the growing-list assertion by treating the indexed kernel as a direct sum of scalar limiting kernels. Here is the explicit argument.

For fixed sufficiently small $t$, on the space amplified by the whole $j$-list, let $U_J(t)$ be the action of the diagonal of $e^{itd_j}$, and $Y_J$ the compression of the corresponding diagonal of $\Im d_j$. The operator $U_J(t)$ is normal. Indeed apply [(36.4.49)](#equation-universal-analytic-lifts-of-normal-adjoints-modulo-varying-scalar-families-and-vector-columns) after a common scalar rescaling by $e^{-|t|L}$ to approximate its adjoint by analytic diagonal actions to arbitrary fixed error uniformly over all tests. All such approximants commute with $U_J(t)$. Hence $U_J(t)^*U_J(t)$ commutes with every commonly amplified $\pi(h)$, since $U_J(t)$ does. The proof of [(36.5.43)](#equation-averaging-logarithms-by-differentiating-the-squared-norm-the-projection-error-is-quadratic) holds for the entire diagonal with the same constant, using the analytic diagonal inverse and the amplified physical projection. Thus $Y_J$ also commutes with every commonly amplified $\pi(h)$.

Sandwich $Y_J$ by the numerical column with entries $\sqrt{|a_j|}$ and the row with entries $\operatorname{sgn}(a_j)\sqrt{|a_j|}$. Both have norm at most $\sqrt C$, and they respect singularity with their adjoints. In physical pairings the result is exactly $\mathcal P(\sum_j a_j\Im d_j)$. It commutes with every $\pi(h)$. Add the numerical constant, then apply [Proposition 36.5.7(iii)](#part-averaging-logarithms-by-differentiating-the-squared-exact-criterion). This proves [(36.5.41)](#equation-averaging-logarithms-by-differentiating-the-squared-norm-statement). For the approximation assertion use $\|\mathcal P(f)\|\le\lim_{\mathcal U}\|f\|_\infty$, closedness of the commutant, and finally [Proposition 36.5.7(iii)](#part-averaging-logarithms-by-differentiating-the-squared-exact-criterion) for the actual $d$.

For [(36.5.40)](#equation-imaginary-powers-and-bounded-quotients-statement-3) with arbitrarily many strictly accretive $V_j$ satisfying the operator substitution hypothesis, [(36.5.41)](#equation-averaging-logarithms-by-differentiating-the-squared-norm-statement) applies because $d_j=\log V_j$ has imaginary part bounded by $\pi/2$ and $e^{itd_j}$ is handled by radial approximation in the Cayley parameter as in [Proposition 36.5.6](#proposition-imaginary-powers-and-bounded-quotients). In particular if $a_j\ge0,\ \sum a_j=1$, then every fixed power strictly between zero and one of the geometric mean has the right-half-plane substitution hypothesis. The strict power is needed for this application of [(36.5.39)](#equation-imaginary-powers-and-bounded-quotients-statement-2) if the angle can reach the half-plane limit. No claim about all moving normalizations at the exact limiting angle is made.

<a id="part-averaging-logarithms-by-differentiating-the-squared-what-survives-without-a-normality-hypothesis"></a>

#### (v) What survives without a normality hypothesis

For any single such $d$, [(36.5.43)](#equation-averaging-logarithms-by-differentiating-the-squared-norm-the-projection-error-is-quadratic) always gives the derivative at zero of $U(t)^*U(t)$ as a compression of the physical imaginary part. The hypothesis was used to make that derivative commute with the group. A basic test showing the importance of the analytic inverse in the proof is the two-by-two oblique idempotent

$$
P_N=\begin{pmatrix}1&1/N\\0&0\end{pmatrix},\qquad D_N=N P_N.
$$

 Here $\|\Im D_N\|=1/2$, while $e^{itD_N}=I+(e^{itN}-1)P_N$ differs from a unitary by at most $2/N$ for every real $t$. Thus taking a norm limit of the squares gives constant identity despite the nonvanishing generator imaginary parts. In fact [(36.5.43)](#equation-averaging-logarithms-by-differentiating-the-squared-norm-the-projection-error-is-quadratic) with $Y=\Im D_N$ and a common error bound is impossible even by setting $t=2\pi/N$. This arbitrary matrix model lacks the scalar physical multiplication identity used in [Proposition 36.5.7(ii)](#part-averaging-logarithms-by-differentiating-the-squared-the-projection-error-is-quadratic).

There is also a growing-product check in that abstract model. Use $N$ independent tensor positions for the $D_N$'s. All individual bounded-time exponentials remain within $2/N$ of numerical unitaries. The exponential at time $\pi$ of their average is $(I-2P_N)^{\otimes N}$, an involution with norm

$$
\left(\sqrt{1+N^{-2}}+N^{-1}\right)^N
                                          \longrightarrow e .
$$

 The norm follows from the two singular values of the triangular involution. Its ultraproduct is a nonunitary involution, hence nonnormal. Thus neither commutation of the generators nor their uniform imaginary-part bound alone substitutes for the physical estimate.

The question is how large the real span in [(36.5.42)](#equation-averaging-logarithms-by-differentiating-the-squared-norm-statement-2) can be on actual bidisk tests, and whether its uniform approximation can be replaced by approximation relative to the test laws. The conclusion concerns only the operator version of [Proposition 36.5.6](#proposition-imaginary-powers-and-bounded-quotients). It does not establish character rigidity for growing products, a parent gap on singular inputs, or uniform inversion.

---

[Previous · Singular counts and inverse moments](singular-counts-and-inverse-moments.md) | [Next · Matrix quotients and derivative tests](matrix-quotients-and-derivative-tests.md)
