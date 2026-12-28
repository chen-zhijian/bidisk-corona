# A local reflection formula on the whole disk

26 December 2026. Conditional on \(s=S_z\le1\) and failure for
fixed \(m,\delta\). Combine the norming measures of
[Hankel cuts](2026-12-26-hankel-cuts.md), the maximal estimate (P7)
of [Physical projections](2026-12-26-physical-projections.md), and
the transpose construction of [Reflected complexes](2026-12-26-reflected-complexes.md).
The latter used relative weights to get a boundary coisometry.
Here the unweighted minimax choice suffices, including infinite
wandering spaces. The cumulative equality in (H5) is already
known. The improvement below is a simultaneous pointwise
comparison in the disk with an \(L^2\) maximal error.

## 1. A norming pair

Use a failing sequence of parent rows \(F\), writing the
reciprocal of each algebra inverse norm as \(\lambda\to0\).
Take \(Fg=\lambda,\ \|g\|_\infty\le1+o(1)\) with the regular
norming probabilities \(\sigma\) in (H1). Fix one coordinate
\(p=z\) or \(w\), work in the Wold model of \(\mathcal H_\sigma\)
and write \(X\in H^2(E)\) for the function \(1\).
Write \(A=A_F\), \(\mathcal G=A_g\) and \(a_0=A_a\)
for scalar bidisk multipliers \(a\), with \(a_0\) acting
diagonally on columns where appropriate. Then
\[
       \|X\|=1,\quad \|M_A^* X\|=o(1),\quad
       \|\mathcal G X\|\to1,\quad
       \|P_{\ker M_A}\mathcal G X\|\to0 .                        \tag{LR1}
\]
The last two claims follow by minimization on the affine
Hilbert solution set and Pythagoras. For the second claim use
(H2), or the operator \(D=P_{(\ker M_A)^\perp}M_{\mathcal G}\).
It satisfies \(\|D^*D X-X\|\to0\) and
\(\|D M_{(F_i)_0}\|\le\lambda\). Taking adjoints and summing
over the fixed number of entries gives (LR1).

Let \(B\in H^\infty(\mathcal L(E',E^m))\) be the inner
multiplier whose range is \(\ker M_A\), from its wandering
space for the chosen shift. Denote the restricted action
by \(a_1\), so \(a_0 B=B a_1\). It is contractive for
unit ball scalar multipliers, as is its transpose in fixed
orthonormal bases. These representations also respect the
matrix row and column bounds used below, since both are
restrictions and the scalar images commute. For transposes
the bound on a row follows by first using the column bound
before transposition. We have \(p_i(t)=tI\) in both models.

At every interior point and almost every boundary point
\(\operatorname{ran} B=\ker A\). Indeed use any individual
algebra inverse \(R\) of \(F\). The analytic projection
\(I-A_R A\) factors through \(B\) by its inclusion in the
kernel, giving the assertion pointwise. The boundary
operators \(A(\eta)\) have right inverses of uniformly
bounded norm. The other coordinate is a contraction
there and the first is \(\eta I\), so apply the one-disk
inverse of the frozen row using polynomial approximation
and contractivity. One common full-measure set suffices
by polynomial density and norm bounds. Hence for
\[
       Y=\mathcal G X,\qquad M=B^*\mathcal G
       \quad\hbox{on the boundary}
\]
we have \(\|(I-BB^*)Y(\eta)\|\le C_\delta\lambda\|X(\eta)\|\).
Put \(Jv(\eta)=\bar\eta\,\overline{v(\eta)}\) and
\[
                 Z=P_+ J M X .
\]
Since \(P_+B^*Y=M_B^*Y=o(1)\) by (LR1),
\[
              JZ=M X+o_{L^2}(1),\qquad \|Z\|\to1 .              \tag{LR2}
\]

If \(Q=F a\) for a bidisk algebra column \(a\), define
\(C_Q\) by the analytic factorization
\[
                 B C_Q=\mathcal G Q_0-\lambda A_a .             \tag{LR3}
\]
The input on the right is in the kernel and the factor
is analytic by intertwining with the shift. It depends on
the chosen column, and
\(\|C_Q\|_\infty\le(1+o(1))\|Q\|_\infty+\lambda\|a\|_\infty\).
On the circle
\[
             C_Q=M Q_0-\lambda B^* A_a,\qquad
             Q_1 M X=M Q_0 X+
                    O_{L^2}(\lambda\|Q\|_\infty).              \tag{LR4}
\]
The latter follows by applying \(B^* Q_0\) to
\(BB^*Y=Y+O_{L^2}(\lambda)\), using the intertwinings.
Taking \(Q=F_i\) shows that \(Q_1 JZ=C_Q X+o_{L^2}(1)\)
is asymptotically analytic. Thus \(Z\) is singular for
the transposed row of scalar actions, since
\[
      \|M_{(F_i)_1^{\mathsf T}}^*Z\|=\|P_-( (F_i)_1 JZ)\| .
\]
Here the negative projection is strictly negative.

## 2. Two simultaneous maximal estimates

In the formulas below \(\simeq\) means a pointwise norm
error bounded by a function of the disk point, independent
of all displayed choices, whose nontangential maximal
function in any fixed aperture tends to zero in \(L^2(dm)\).
We can require this for every \(Q=Fa\) with
\(\|Q\|_\infty\le2,\ \|a\|_\infty\le L_j\), for any
\(L_j\to\infty\) such that \(\lambda L_j\to0\). For every
\(b\in\mathbb D\) one has
\[
 \begin{split}
  \overline{Q_1(b)} Z(b)&\simeq
                      \bar b\,\overline{C_Q(b)X(b)},\\
  Q_0(b)^* X(b)&\simeq
                      \bar b\, C_Q(b)^*\overline{Z(b)} .          \tag{LR5}
 \end{split}
\]
For the first line use (P7) in the transposed representation
on \(Z\), which is valid by the preceding singularity.
Indeed the proof uses only (P2) transferred by the scalar
action, commutation, and the row and column bounds.
It replaces the left side by the Poisson mean of
\(J(Q_1 JZ)\). By (LR2)–(LR4) the latter can be replaced
by \(J(C_Q X)\), giving the formula by anti-analyticity.
All boundary errors have a common \(L^2\)-small majorant,
a constant times
\[
      \|JZ-M X\|+(\lambda+\lambda L_j)\|X\|
\]
with the norms in this display pointwise. Poisson extension
of this majorant has \(L^2\)-small nontangential maximal norm.

For the second line take adjoints in (LR3) on the boundary
and use (LR2). We get
\[
             C_Q^* JZ=Q_0^* X+o_{L^2}(1)
\]
with a common pointwise majorant as above, also including
\(\|(\mathcal G^*\mathcal G-I)X\|\). This term tends to zero
in \(L^2\) by contractivity up to \(o(1)\) and (LR1).
The term involving \(I-BB^*\) is bounded by the estimate
on \(Y\). Take Poisson means, using anti-analyticity on the
left and (P7) on the right. This proves (LR5).

## 3. Consequences with a common lift

There is a choice of analytic \(C^{[b]}\) as in (LR3) for
each \(b\) with
\[
 \|C^{[b]}\|_\infty\le1+o(1),\quad
 Z(b)\simeq\bar b\,\overline{C^{[b]}(b) X(b)},\qquad
 X(b)\simeq\bar b\, C^{[b]}(b)^* \overline{Z(b)}.                \tag{LR6}
\]
In particular
\[
                            \|Z(b)\|\simeq\|X(b)\| .             \tag{LR7}
\]
Indeed take (P2) with slack tending to zero slowly enough
that the budget is \(\le L_j\). Then \(Q_0(b)=Q_1(b)=I\)
by divisibility by the disk automorphism in \(p\). This
gives (LR6), and the Hardy maximal bounds for \(X,Z\)
give (LR7). The lift intertwines every scalar action
\(C_Q a_0=a_1 C_Q\) exactly, by (LR3) and injectivity
of \(M_B\).

One can equally use (LR6) at an arbitrary fixed number
of points with the **same** lift and the same maximal
error bound. In fact use the product of the corresponding
disk automorphisms in place of the single automorphism.
Its coefficient under the endpoint assumption is one,
by [098, Theorem 3]. For any fixed number of factors
every constant limit after recentering is unimodular,
by taking subsequences of the individual automorphisms
and observing that a product retaining any nonconstant
factor cannot be constant. The disk reduction of (P2)
preserves divisibility by the product. The budget can
depend on the number of points and the slack. These
arguments apply also to any family of such products
with all constant limits unimodular.

An explicit limit on a possible global extension follows.
If bounded analytic operators \(C:E\to E'\) depending
on the test were to satisfy
\[
 \sup_{0<r<1}
 \left\|\overline{Z(r\eta)}
           -r\eta C(r\eta)X(r\eta)\right\|_{L^2(dm(\eta))}
              \le 1-\epsilon
\]
for some fixed \(\epsilon>0\), the two terms are orthogonal
in the angular integral. Sending \(r\) to one contradicts
(LR2). In (LR6) the operator is selected after \(b\);
this last obstruction does not apply to those choices.

## 4. Frozen lift and a uniform defect of analyticity

At an interior \(b\), one may in (LR6) replace the **value**
of the lift by the value constructed with any fixed-budget
one-variable disk inverse \(a(b,\cdot)\) of the frozen row,
viewed as a column independent of \(p\). Write this value
as \(C_*(b)\). Both choices have \(Q_i(b)=I\), and their
difference has norm \(O_{m,\delta}(\lambda(L_j+1))\).
To see this use (LR3) and a uniform lower bound for \(B(b)\).
The latter follows from the elementary homotopy for the row:
the second Koszul map \(D_2\) factors as \(B L\) with
uniformly bounded \(L\), by isometric kernel division.
At \(b\) wedge with a frozen disk inverse to lift any
vector of \(\ker A(b)\) through \(D_2(b)\) at bounded cost.
The operator \(B(b)\) is injective because a left inverse
is obtained by factoring the above projection through \(B\)
and composing with \(B\). Apply \(L(b)\) to the bounded
lift to get the lower bound.

In particular \(\|C_*(b)\|\le1+o(1)\) uniformly. On each
pseudohyperbolic disk of a sufficiently small fixed radius
one can choose the frozen inverse holomorphically with a
common bound. Use the inverse at the center divided by its
pairing with the nearby row, controlled by Schwarz–Pick
or a Cauchy estimate after recentering. The associated
\(C_*\) is holomorphic there. For example a local bounded
analytic solution of \(B(t)C_*(t)=\mathcal G(t)-\lambda A_{a(t)}(t)\)
is obtained by the analytic left inverse of \(B\) for
the individual row, and the uniform lower bound controls
its norm independently of that left inverse. All these
choices agree within \(C_{m,\delta}\lambda\) on overlaps.
Gluing by a smooth partition over a fixed hyperbolic net
therefore gives a smooth \(\widetilde C\) with
\[
   \|\widetilde C\|_\infty\le1+o(1),\qquad
   (1-|b|)\|\bar\partial\widetilde C(b)\|
                              \le C_{m,\delta}\lambda .          \tag{LR8}
\]
Use a net of bounded overlap with smaller disks still
covering the disk, smooth cutoffs of their rescaled distances
and divide by their sum. The derivative bound uses subtraction
of one active lift before differentiating the partition.
Pointwise estimates (LR6)–(LR7) still hold with this choice.

The uniform bound (LR8) has no summability in the
radial variable. A smooth scalar function rising from
zero to one linearly in a long interval of
\(\log(1/(1-|b|))\) can have arbitrarily small weighted
derivative of this kind. An argument exploiting extra
structure is required to sum the errors.

