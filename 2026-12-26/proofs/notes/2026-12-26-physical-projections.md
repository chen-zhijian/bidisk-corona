# Frequency projections on approximate null vectors

Working note, 26 December 2026. All conclusions about failure in Sections 1–5 are
**conditional on** \(S_z\le1\), with a fixed row length and bidisk gap.
The proof extends (19)–(20) in
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
References [087], [096], [098] are in the
[dated collection](../../output/pdf/bidisk-corona-2026-12-24/proof-map.md).

## 1. A wider class of tests

Write \(\mathcal A=A(\mathbb D^2)\), and let
\(F\in\mathcal A^{1\times m}\), \(\delta\le |F|\le1\) throughout the closed bidisk.
Let \(\mathcal H=\overline{\mathcal A}^{\,L^2(\sigma)}\) for a probability on the
distinguished boundary. Initially suppose that \(\sigma\) has density bounded
above and below by positive constants, with no uniformity in these bounds.
Select \(p=z,w\) or \(zw\). Let \(U=M_p\), \(T=U^*\) on \(\mathcal H\),
\(W=\ker T\). The isometry is pure by equivalence with the product Hardy norm.
Use the unitary Wold identification with \(H^2(W)\). Write
\(x\leftrightarrow X,\ M_g\leftrightarrow A_g\), with
\(A_g\in H^\infty(\mathcal L(W))\), \(\|A_g\|_\infty\le\|g\|_\infty\).
Write \(A=A_F\) for the row operator and set
\[
 h=P_+(A^*X),\qquad L=X^*A-h^* .
\]
Here \(A^*X\) is taken on the circle. The row \(L\) is analytic in \(H^2\) with
\(L(0)=0\). Use \(dm\) for normalized circle measure.
We consider arbitrary sequences with
\[
             \|x\|\le1,\qquad \|h\|_2=\|M_F^*x\|\longrightarrow0.       \tag{P1}
\]
The normalized case detects failure, by [098, Proposition 1] and the usual
positive polynomial smoothing of a norming measure [096, Sections 17–18].
No marginal assumption or pointwise bound on the dual error is required.

Two inputs from [098, Sections 3–6] under \(S_z\le1\) are used below.
For \(p=z,w\) the slice estimate follows by automorphisms. For \(p=zw\) one
first uses the single-octave conclusion for \(z,w\) successively on shifted
vectors and then [098, (17), Proposition 1]. In particular, in case of failure,

1. for each \(\varepsilon\in(0,1)\) there is \(K_\varepsilon<\infty\)
   independent of \(b\in\mathbb D,F,\sigma\) with
   \[
    Q_b=F G_b,\quad \|G_b\|_\infty\le K_\varepsilon,\qquad
    1-Q_b\in\beta_b(p)\mathcal A,\qquad
    \|Q_b-1/2\|_\infty\le1/2+\varepsilon,
       \quad \beta_b(v)=(v-b)/(1-\bar b v).                         \tag{P2}
   \]
   Indeed start with a residual \(y\in\beta_b(p)\mathcal A\) of norm
   at most \(s>1\) close to one. Replace \(FG=1-y\) by
   \(Q=(1-y)/(1-a y)\), \(a=1-\sqrt{s-1}\).
   The image disk has real endpoints \((1-s)/(1-as)\) and
   \((1+s)/(1+as)\), tending respectively to 0 and 1.
   The column bound uses \(1-as>0\) for \(s\) sufficiently close to 1.
   For measurable choices on any circle of centers, write
   \(1-Q_{b_0}=\beta_{b_0}(p)k\) and replace this by \(\beta_b(p)k\)
   locally. Add \(Y(\beta_{b_0}(p)-\beta_b(p))k\) to the column, where
   \(FY=1\) is any individual algebra solution. Starting with strict
   slack, continuity and a finite partition on the circle suffice.
   If the full theorem holds, (P2) is immediate.

2. uniformly in (P1) along the sequence, with \(X(t)=\sum_{k\ge0}t^k X_k\),
   \[
        \|X_0\|^2+\sup_{N\ge1}\sum_{N\le k<2N}\|X_k\|^2=o(1).          \tag{P3}
   \]
   Normalization on subsequences where the vector norms stay away from
   zero gives the bounded-vector version. The implication also follows
   from (P2) and [098, Lemma 2].

Take \(\varepsilon\downarrow0\) so slowly that \(K_\varepsilon\|h\|_2=o(1)\).
For several sequences use the same choices, with the maximum error.

## 2. A projection estimate without a Haar hypothesis

For \(b\in\mathbb D\) put \(\mathbb E_b f=\int P_b f\,dm\),
\(m_b=\mathbb E_b\|X\|^2,\ n_b=\mathbb E_b\|h\|^2,\ d_b=\|X(b)\|^2\).
In integrals on \(\mathbb T^2\) use \(P_b=P_b(p)\).
For constant \(v\in W\) let \(\widetilde v\in\mathcal H\) be the corresponding
wandering function. The boundary fiber pairing in the Wold model agrees with
the physical pairing pushed to the \(p\)-circle. Indeed testing against every
power \(p^k,\ k\in\mathbb Z\), gives the same answer by shifting one factor
or the other. This applies to arbitrary pairs in \(\mathcal H\).
For example \(\int P_b|x|^2\,d\sigma=m_b\).

In this section suppress the subscript on \(Q_b,G_b\), write
\(B=A_Q,\ L_Q=L A_G,\ K=K_\varepsilon,\ e=2\varepsilon\), and put
\[
 a=\int P_b Q|x|^2\,d\sigma,\qquad J=\int P_b |Q|^2 |x|^2\,d\sigma .
\]
By (P2), \(B(b)=I\), and both \(Q\) and \(1-Q\) satisfy
\(|q|^2\le\Re q+e\). Thus
\[
 d_b\le J\le\Re a+e m_b,\quad
 |a-L_Q(b)X(b)|\le K\sqrt{m_b n_b},\quad
 \|L_Q(b)\|\le \sqrt{J}+K\sqrt{n_b}.
\]
For the last bound use the conditional Cauchy inequality for
\(X^* B\) applied to constant unit vectors, whose conditional squared norms
are one, then Poisson averaging. For the preceding bound apply the Poisson
formula to \(L_Q X\in H^1\), using \(X^*B=L_Q+h^*A_G\) on the circle.
Consequently
\[
\begin{split}
 \mathbb E_b\|B X-X(b)\|^2=J-d_b
   &\le 2 e m_b+4K\sqrt{m_b n_b},\\
 \|L_Q(b)-X(b)^*\|^2
   &\le 2 e m_b+C K\sqrt{m_b n_b}+K^2 n_b.                        \tag{P4}
\end{split}
\]
Use \(2\sqrt{Jd_b}\le J+d_b\) for the first inequality and expand the
second square, using \(J\le4m_b\).

For \(a_2=\int P_b Q^2 |x|^2\,d\sigma\) one also has
\(|a_2-a|\le3K\sqrt{m_b n_b}\) by applying the same Poisson formula to
\(L_Q B X\). Since \(J-\Re a_2\) is twice the integral of \((\Im Q)^2\),
the integral of \((\Im Q)^2\) is at most \(C(e m_b+K\sqrt{m_b n_b})\).
For \(s=\Re Q\), \(\operatorname{dist}(s,\{0,1\})^2\le |s(1-s)|\),
\(s(1-s)\ge-e\), and \(\Re a-J\le 2K\sqrt{m_b n_b}\) by \(d_b\le J\).
It follows that, writing \(q_b=\mathbf1_{\{\Re Q_b\ge1/2\}}\),
\[
 \int P_b |Q_b-q_b|^2 |x|^2\,d\sigma
              \le C(e m_b+K\sqrt{m_b n_b}).                       \tag{P5}
\]

For every \(g\in\mathcal A\) of norm at most one and constant unit \(v\in W\),
\(\mathbb E_b\|(I-B)v\|^2\le e\) follows from the same scalar disk bound
and \(B(b)=I\). Commuting \(A_g\) with \(B\) in the pairing gives
\[
 \|\mathbb E_b[X^* A_g]-X(b)^* A_g(b)\|
 \le \sqrt{e m_b}+K\sqrt{n_b}+\|L_Q(b)-X(b)^*\|.                \tag{P6}
\]
In particular for each radius \(r<1\) the angular integrals of the left sides
of (P4), (P5) and of the **square** in (P6) tend to zero uniformly in \(r\).
This uses \(\int m_{r\eta}\,dm(\eta)=\|X\|_2^2\),
\(\int n_{r\eta}\,dm(\eta)=\|h\|_2^2\).
It also permits any one \(g\) at each center. No sum over radial scales is
asserted at this stage.

## 3. A maximal estimate and an all-radii identity

The useful improvement over (P6) is to estimate its last term **without**
a conditional second moment. Put
\[
 u_b=(\mathbb E_b\|X\|^{3/2})^{2/3},\qquad v_b=\mathbb E_b\|h\| .
\]
If \(v\) is a constant unit vector, then
\(\mathbb E_b\|(I-B)v\|^2\le e\) and \(\|I-B\|\le 2\) a.e.,
so \((\mathbb E_b\|(I-B)v\|^3)^{1/3}\le(2e)^{1/3}\).
Pair
\(L_Q(b)-X(b)^*=\mathbb E_b[X^*(B-I)-h^* A_G]\)
against \(v\) and apply Hölder. For an algebra row \(g\) of arbitrary
finite length \(d\) and norm at most one, write
\[
 D_g(b)= X(b)^* A_g(b)-\mathbb E_b[X^* A_g].
\]
Commutation gives the same estimate for the replacement of \(A_g\)
by \(B A_g=A_g B^{\oplus d}\) on constant unit vectors of \(W^d\).
Indeed the sum of the bounds for the squared norms is still \(e\).
The remaining term involves \(h^* A_G A_g\), of norm at most \(K\|h\|\).
This proves
\[
            \boxed{\ \|D_g(b)\|\le 2(2e)^{1/3} u_b+2K v_b .\ }     \tag{P7}
\]
The right side is independent of \(d,g\). Its nontangential maximal
function has \(L^2(dm)\) norm \(o(1)\), by the maximal inequalities
in \(L^{4/3}\) and \(L^2\) applied respectively to \(\|X\|^{3/2}\)
and \(\|h\|\). All the estimates through (P7) use (P2), not (P3).

Use \(\partial=\partial/\partial b,\ \bar\partial=\partial/\partial\bar b\),
\(dA=dx\,dy/\pi,\ \ell(b)=\log(1/|b|^2)\).
Let \(a\) be **any** scalar disk algebra row of any finite length
with \(\|a\|_\infty\le1\). For \(g=a(p)\) one has \(A_g=a\otimes I_W\).
With \(D=D_g,\ Y=P_+(A_g^* X)\),
\[
     \bar\partial D=X'^* A_g-Y'^*,\qquad
     \partial\bar\partial D=X'^* A_g'.
\]
The cross term has small integral. In fact
\[
 \int_{\mathbb D}\ell\,
       |\langle \partial\bar\partial D,D\rangle|\,dA
 \le \left(\int\ell\|X'\|^2dA\right)^{1/2}
      \left(\int\ell |a'|^2\|D\|^2dA\right)^{1/2}=o(1).          \tag{P8}
\]
Here \(\ell |a'|^2 dA\) is a Carleson measure with absolute constant.
For a scalar analytic \(f\in H^2\), use
\(a'f=(af)'-af'\) and the Green identity for \(af,f\) to get the
embedding bound \(4\|f\|_2^2\). Testing on normalized kernels gives
the box estimate. The embedding for a continuous function \(D\) with
nontangential maximal function in \(L^2\) follows by covering each level
set by tents over the boundary maximal level set, or directly by using
the scalar analytic outer majorant of its maximal function.
The derivative of \(a\) here has the Euclidean norm, independently of length.

Apply Green on \(|b|<R<1\) to \(\|D\|^2\) with
\(\ell_R=\log(R^2/|b|^2)\). This gives
\[
 \int_{|b|<R}\ell_R
   (\|\partial D\|^2+\|\bar\partial D\|^2+
             2\Re\langle\partial\bar\partial D,D\rangle)\,dA
      =\int\|D(R\eta)\|^2dm(\eta)-\|D(0)\|^2 .
\]
For each individual test \(D(R\cdot)\to0\) in \(L^2\) by Hardy
convergence, first for the two factors and then for the harmonic extension.
One can also just bound the right side by (P7), uniformly in \(R\).
Use (P8), \(0\le\ell_R\le\ell\), and monotone convergence for the first
two terms. We obtain
\[
 \boxed{\quad \int\ell(\|\partial D\|^2+\|\bar\partial D\|^2)dA=o(1),
 \qquad
 \|Y(0)\|^2+\int\ell\|Y'-A_g^* X'\|^2 dA=o(1).\quad}            \tag{P9}
\]
The constant term follows from \(Y(0)^*=\mathbb E_0[X^*A_g]\),
(P7) and \(\|X(0)\|\to0\). In particular
\[
 \|M_{a(p)}^*x\|^2
        =\int_{\mathbb D}|a(b)|^2\ell(b)\|X'(b)\|^2dA(b)+o(1).    \tag{P10}
\]
The errors in (P7)–(P10) are uniform over the unit balls indicated
above, including rows varying with the sequence. No hypothesis on the
area of an image or of a set of constant limits enters.

### Consequence for [098, Theorem 3]

Under failure and \(S_z\le1\) that theorem's coefficient formula
\(\mathcal S(\{a(p):a\in\mathscr F\})=1/r_*\) holds **without** its
zero-planar-area hypotheses. Here \(\mathscr F\) is any nonempty family
of disk algebra rows of one fixed length and norm at most one, and \(r_*\)
is the least Euclidean norm of a constant local uniform limit of
\(a_j\circ\phi_j\) under disk automorphisms. Use \(1/0=+\infty\).

Indeed the lower bound in [098, Section 8] is unchanged. The argument
of [098, Section 9] localizes
\(\ell\|X'\|^2dA\) to the inverse image of any fixed neighborhood of the
simultaneous constant limits. Briefly, outside this neighborhood a fixed
hyperbolic disk about the point must carry a definite integral of
\(|a_j'|^2dA\), by normal families after recentering. Choosing one point
per bad Whitney box, bounded overlap of these fixed enlargements and the
Carleson estimate for \((1-|b|^2)|a_j'|^2dA\) imply the packing condition
in [098, (11)]. The energy on the union tends to zero by [098, Lemma 2].
For unit vectors the total energy tends to one. Now (P10) gives the
required lower bound \(r_*^2-o(1)\) for the squared adjoint norm,
by taking fixed neighborhoods and then shrinking them.

For clarity, the regular measures used here suffice in the upper-bound
argument of [098, Proposition 1]. Having proved its (4) for all regular
measures, first deduce (5) for those measures exactly as there.
For arbitrary probability \(\sigma\) convolve with positive polynomial
approximate identities on \(\mathbb T^2\). Fix the two rows and the two
costs at this step. Pick exact algebra columns of squared cost at most
\(1+o(1)\) in the smoothed probabilities. By averaging, there are rotations
tending to the identity at which the rotated columns have the same upper
bound in \(L^2(\sigma)\), since the kernel mass of suitably slowly
shrinking neighborhoods tends to one. The rotated rows converge uniformly
to the originals. Correct the resulting \(o(1)\) error in \(L^2(\sigma)\)
by multiplying it by any fixed algebra inverse of \(F\). This gives (5)
for \(\sigma\). The separation in [098] now applies.

This removes one restriction from a conditional formula. Both failure and
\(S_z\le1\) remain hypotheses for the formula as stated.

## 4. The projections in physical space

Write \(P_N=I-U^N T^N\), the Wold projection on degrees \(<N\).
For any moving \(N\ge1\) there are measurable sets \(E_N\) such that
\[
          \|P_N x-\mathbf1_{E_N}x\|_{L^2(\sigma)}=o(1) .          \tag{P11}
\]
They can be used simultaneously on any fixed finite list satisfying (P1)
for the same data, by the choice of (P2). In particular,
\(T^N x=\bar p^N\mathbf1_{E_N^c}x+o(1)\) in physical \(L^2\).

To see this put \(r=\exp(-1/N)\) and \(b=r\eta\). Direct integration gives
\[
 \int_{\mathbb T}\int_{\mathbb T^2} P_b(p)
     |P_N x-\widetilde {X(b)}|^2\,d\sigma\,dm(\eta)
   =\sum_{k<N}(1-r^{2k})\|X_k\|^2+\sum_{k\ge N}r^{2k}\|X_k\|^2=o(1).
\]
In the cross term use
\(\int P_{r\eta}(p)\widetilde{X(r\eta)}dm(\eta)
=\sum r^{2k}p^k\widetilde {X_k}\).
For the little-oh, first cut at \(cN,CN\) for \(0<c<1<C\).
The middle range costs \(o(1)\) by (P3) for fixed \(c,C\).
The outside costs at most \(2c+\exp(-2C)\).
Now (P4), (P5) give the same integrated \(o(1)\) bound with
\(q_b x\) in place of \(\widetilde {X(b)}\). At each physical point take
the majority value of \(q_{r\eta}\) with probability \(P_{r\eta}(p)dm(\eta)\).
The squared error for this choice is at most twice its average, proving
(P11). This argument is uniform in the location of the cutoff. It does
not sum errors over an unbounded number of cutoffs.

### Movement in a tail

If \(k\le C N\) with \(C\) fixed, then
\[
        U^k T^N x\quad\hbox{also satisfies (P1).}                 \tag{P12}
\]
Set \(t=T^N x\), which satisfies (P1) by adjoint commutation.
The first \(C N\) coefficients of its Wold function have total squared
norm \(o(1)\) by (P3) for \(x\). Its value at \(r\eta\) therefore tends
to zero in angular \(L^2\), by first taking an arbitrarily large fixed
multiple of \(N\). For any algebra row \(g\) of norm at most one, (P7)
then gives
\[
 \sum_{|j|\le C N}
       \|\widehat{A_g^* t}(j)\|^2=o(1),                           \tag{P13}
\]
where \(t\) stands for its Wold function in this formula. Indeed the
Poisson integral at radius \(r\) multiplies these coefficients by
at least \(e^{-C}\). Taking \(g=F\), the nonnegative coefficients
already have norm \(o(1)\) by (P1). Multiplication by the circle
coordinate to power \(k\) can move only the indicated negative
coefficients into the nonnegative range. This proves (P12) in full.

Thus \(U^N T^N x\) and \(P_N x\) satisfy (P1). Moreover
\[
        \sup_{\|g\|_\infty\le1}
        \|M_g^* P_N x-P_N^{\oplus d} M_g^* x\|=o(1)              \tag{P14}
\]
for arbitrary finite rows. The low subspace is invariant under the
adjoint, and the contribution from \(U^N t\) to the low subspace
is \(o(1)\) by (P13). For any fixed list of moving powers, the
associated tail projections for \(z,w,zw\) consequently act as
commuting projections on the limiting null space. Indeed (P11)
can be applied on a common list including the projected vectors.
Alternatively the initial projection \(U^N T^N\) commutes there with
all scalar multiplier adjoints by (P14), and \(T^N\) acts as a unitary
on its range. The inverse there is \(U^N\), by (P12) with \(k=2N\)
and (P3) for the extra octave.

## 5. The remaining operator derivative and a quantitative obstruction

For \(g=F\) the harmonic extension in (P7) equals \(L+h^*\) in the disk.
Let \(D=D_F\). The pointwise operator gap
\(\|A(b)^*v\|\ge c_\delta\|v\|\) holds for \(p=z,w\) by the one-variable
corona theorem on the other coordinate and contractive functional
calculus at \(b\). Indeed the other coordinate becomes a contraction
there, and the frozen inverse can be chosen in the disk algebra.
For \(p=zw\) the corresponding assertion uses the annulus and extension
arguments of [087, Sections 15–16]. Use either coordinate if that
additional input is to be avoided.

Let \(\|x\|=1\) in (P1). Then
\(\bar\partial D=X'^* A-h'^*\) and
\(\partial\bar\partial D=X'^* A'\). In particular
\[
    \left(\int\ell\|\bar\partial D\|^2dA\right)^{1/2}
            \ge c_\delta\sqrt{1-\|X(0)\|^2}-\|h\|_2.
\]
The finite-radius Green calculation of Section 3 now gives the necessary
condition
\[
 \liminf \int_{\mathbb D}\ell\,\|A'(b)D(b)^*\|^2\,dA(b)
                                    \ \ge\ c_\delta^4/4 .         \tag{P15}
\]
Indeed the mixed term is at most twice the square root of this integral
by Cauchy–Schwarz and the energy bound for \(X\). If the integral is
infinite the lower estimate is automatic. Otherwise the mixed term is
absolutely integrable and one can pass to the outer circle for that test.
Thus a uniform bound strictly below \(c_\delta^4/4\) on this coupled
integral would exclude failure under \(S_z\le1\).
The scalar bound (P8) would carry over if the measures
\(\ell\|A'\|_{\rm op}^2dA\) had bounded Carleson norms. In finite
multiplicity \(d_0=\dim W\), a bound \(4d_0\) for the scalar embedding
constant follows by estimating the Hilbert–Schmidt norm and applying
the product rule to each row of \(A\) times the scalar test function.
It is not uniform in \(d_0\). In the regular measures above \(W\) is
usually infinite dimensional.

### A matrix test that prevents one simplification

Even a uniform \(o(1)\) bound on the whole disk for \(D\), together with
the pointwise operator gap and an \(o(1)\) Hardy error, would not suffice
for general matrix rows. The following example has no scalar bidisk
realization of its two entries in the same analytic multiplier model,
because they do not commute.

For \(1\le j\le n\) let \(N_j=2^j\), \(R(t)=\operatorname{diag}(t^{N_j})\),
\(S(t)e_j=t^{N_j}e_{j+1}\) for \(j<n\), and \(S(t)e_n=0\). Set
\[
 A(t)=5^{-1/2}[I-S(t),R(t)^2],\qquad
 X(t)=n^{-1/2}(t^{N_1},\ldots,t^{N_n})^{\mathsf T}.
\]
The operator norm is at most one. For unit \(v\),
\(\|S^*v\|^2\le\sum_j |t|^{N_j}|v_j|^2
\le\|R^{*2}v\|^{1/2}\) by Hölder. If
\(\|(I-S)^*v\|<1/2\), then \(\|S^*v\|>1/2\) and
\(\|R^{*2}v\|\ge1/16\). Thus \(A A^*\ge (16\sqrt5)^{-2}I\)
throughout. The boundary vector \(A^*X\) is
\[
        (5n)^{-1/2}\big(t^{N_n}e_n,(\bar t^{N_j})_{j=1}^n\big)
\]
in its two blocks, so \(\|P_+(A^*X)\|_2=(5n)^{-1/2}\).
At \(t=r\eta\), the difference between \(A(t)^*X(t)\) and its boundary
Poisson extension has coordinates, apart from the factor \((5n)^{-1/2}\),
\[
    t^{N_j}(1-r^{2N_j})\quad(j<n),\quad 0,\qquad
    \bar t^{N_j}(r^{2N_j}-1)\quad(j\le n).
\]
The sum of the squared moduli before normalization is bounded by
an absolute constant by splitting at \(N_j\log(1/r)=1\) and summing
geometrically on each side. Thus \(\|D\|_\infty=O(n^{-1/2})\).
Yet the energy of \(X\) is exactly one. This example tests only the
unstructured operator argument for (P15). It neither satisfies (P2)
as a scalar commutative model nor contradicts the bidisk conjecture.
