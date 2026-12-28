# Selecting a regular boundary scale without an endpoint hypothesis

26 December 2026, approximation track. All parents
\(F\in A(\mathbb D^2)^{1\times m}\) satisfy
\(\delta\le|F|\le1\) on the closed bidisk with \(m,\delta\)
fixed. The result uses the disk corona theorem for finite rows
with the bound independent of length. It does **not** assume
\(S_z\le1\). Regular probabilities on the distinguished boundary
have densities bounded above and below by positive constants
individually. Let \(H_\sigma\) be the analytic closure and
write \(M_g\) for multiplication there.

## Statement

Allow auxiliary algebra rows \(J_j\), bounded in Euclidean
supremum norm, and any sets \(E_j\subset\widehat{\mathbb C}\)
of at most \(L\) points. Both the entries and the points may
depend on the parent. Suppose the inverse budgets for
\((F_j,J_j)\) tend to infinity. Then on a subsequence there
are disk automorphisms \(Z_j\), a point \(\zeta\in\mathbb T\),
regular probabilities \(\sigma_j\), and analytic unit vectors
\(y_j\) such that
\[
\begin{split}
 &\|M_{F_j}^*y_j\|+\|M_{J_j}^*y_j\|\longrightarrow0,\\
 &\int |Z_j(z)-\zeta|^2 |y_j|^2\,d\sigma_j\longrightarrow0,\\
 &\liminf_j\min_{b\in E_j}
                \operatorname{dist}_{\rm sph}(Z_j(b),\zeta)>0 .
                                                               \tag{RS1}
\end{split}
\]
Here the automorphism acts on the Riemann sphere as a fractional
linear map. The last line is vacuous for empty sets. The statement
is symmetric in the coordinates. If \(J\) is empty this is a
necessary condition on failure for the original problem. The bound
\(L\) is fixed, while no separation or distance to the circle is
assumed for \(E_j\).

We use a consequence of uniform separation as in
[098, Proposition 1](../../output/pdf/bidisk-corona-2026-12-24/notes/098-the-slice-endpoint-and-constant-disk-limits.tex).
There exist regular \(\sigma_j\) and analytic unit vectors \(x_j\)
such that
\[
             \|M_{F_j}^*x_j\|+\|M_{J_j}^*x_j\|=o(1).
\]
Indeed a uniform lower bound on the combined adjoint would give
a bounded Hilbert solution for 1 for every regular measure,
then an algebra solution of bounded supremum norm. The passage
to arbitrary measures is by convolution, rotation and correction
by a fixed algebra inverse of the parent, as spelled out after
(P10) in [Frequency projections](2026-12-26-physical-projections.md).
The forward implication follows immediately by taking adjoints.
This reasoning applies separately to each row, with constants
independent of the length of the extra row.

## 1. Analytic selection of a scale

Suppress the sequence index. Fold every point of \(E\) outside
the closed disk into it by \(b\mapsto1/\bar b\), including
\(\infty\mapsto0\). Include 0 as well. Write \(A\) for this list
of length at most \(L+1\), padded with zeros to fixed length.
Folding commutes with disk automorphisms. We construct charts
\(Z_i\) and scalar analytic weights \(\xi_i\) with
\[
 D_i(z)=\prod_{b\in A}(1-\overline{Z_i(b)}Z_i(z)),\qquad
 c_L\ \le\ \sum_i|\xi_i(z)D_i(z)|^2,\qquad
                \sum_i|\xi_i(z)|^2\le C_L                  \tag{RS2}
\]
for \(z\in\mathbb D\). Use \(Z_0(z)=z,\xi_0=1\).
For each nonzero \(b\in A\) let \(\omega=b/|b|\) and use all
dyadic \(t=2^{-k}\), \(k\ge1,\ t\ge1-|b|\). Put
\[
 a=(1-t)\omega,\qquad Z_i(z)=\frac{a-z}{1-\bar a z},\qquad
             \xi_i(z)=\frac{t(1-\bar b z)}{(1-\bar a z)^2}.
\]
For \(u=|1-\bar b z|\), the denominator before squaring is at
least \(t\) in modulus and at least \(u-t\), hence at least
\((t+u)/3\). The squared weights are summable by the two
geometric series about \(u\), proving the upper bound.

For the lower bound put \(d=\min_{b\in A}|1-\bar b z|\).
If \(d\ge1/4\), the first chart suffices. Otherwise choose a
minimizer \(b\) and \(d\le t\le2d\). Then
\(|z-\omega|\le2d,\ |z-a|\le4d,\ |1-\bar a z|\le4d\).
Consequently \(|\xi_i|\ge1/16\). For every \(b'\in A\),
\[
  |1-\overline{Z_i(b')}Z_i(z)|
    =\frac{(1-|a|^2)|1-\bar b' z|}
             {|1-\bar b'a|\,|1-\bar a z|}\ge1/20
\]
since \(|1-\bar b'a|\le |1-\bar b' z|+4d\).
This proves (RS2).

The disk corona theorem applied to the row \((\xi_iD_i)_i\)
implies
\[
              \sum_i\|M_{\xi_iD_i}^*x\|^2\ge c'_L\|x\|^2 .      \tag{RS3}
\]
Here are details if the list is infinite. For \(0<r<1\)
replace the symbols by \((\xi_iD_i)(rz)\), using finitely
many entries covering \(|v|\le r\) with the same lower
bound from the preceding construction. The upper bound follows
from (RS2) and \(|D_i|\le2^{L+1}\). The disk corona inverse
can be taken in the algebra at twice the cost by dilation and
correction for this finite list. Taking adjoints gives (RS3)
for the dilations, including any extra entries. For fixed data
and \(x\), the row of dilated boundary functions tends to the
original row in pointwise \(\ell^2\) off the finitely many
boundary points of \(A\), by the two geometric estimates.
Dominated convergence against \(|x|^2d\sigma\), followed by
orthogonal projection, gives (RS3).

Set \(v_i=M_{\xi_i}^*x\). The sum of their squared norms is at
most \(C_L\|x\|^2\), by the boundary estimate and projection.
For any analytic row \(G\),
\[
 \sum_i\|M_G^*v_i\|^2\le C_L\|M_G^*x\|^2,\qquad
     \sum_i\|M_{D_i}^*v_i\|^2\ge c'_L\|x\|^2 .
\]
The first bound uses adjoint commutation, the second uses (RS3).
Apply these to the original sequence. Indices where the combined
adjoint error of \(v_i\) exceeds \(\epsilon_j\|v_i\|\) have total
squared mass \(o(1)\) for \(\epsilon_j\downarrow0\) sufficiently
slowly. They contribute \(o(1)\) to the last sum by boundedness
of \(D_i\). Thus one can select a chart for each \(j\) and a
normalized vector \(v_j\) with both adjoint errors tending to zero
and \(\|M_{D_j}^*v_j\|\ge c''_L>0\), where \(D_j\) uses the
selected \(Z_j\). Pass to a subsequence on which the folded chart
parameters \(Z_j(b_{j,l})\) converge to \(\alpha_l\in\overline{\mathbb D}\)
for every list position \(l\).

## 2. A boundary spectral argument

Take the Banach space \(\mathcal X\) of bounded sequences of analytic
vectors with the two adjoint errors tending to zero, modulo norm-null
sequences. The quotient norm is the limsup. It is a Banach space
because the error maps are uniformly bounded. Every uniformly
bounded scalar algebra sequence acts by its multiplier adjoint
on this space. Write \(T\) for the contraction induced by
\(M_{Z_j}^*\). The selected vectors give
\[
               p(T)\ne0,\qquad p(s)=\prod_l(1-\alpha_l s).       \tag{RS4}
\]
The spectrum of \(T\) lies in \(\mathbb T\). Indeed for
\(|u|<1\) one can solve
\[
   F_jG_j+\beta_{\bar u}(Z_j)Y_j=1
\]
with both coefficients bounded by a universal constant for
this parent class, by division on a coordinate slice. The
induced inverse of \(\beta_u(T)\) has norm bounded by that
constant. Hence
\[
            \|(T-uI)^{-1}\|\le C/(1-|u|)\qquad(|u|<1).          \tag{RS5}
\]
This uses the bidisk gap on the parent before and after
recentring. The extra row did not enter the inverse.

By (RS5) the Taylor coefficients of the resolvent at zero give
\(\|T^{-n}\|\le C_1 n\) for \(n\ge1\), by Cauchy's formula on
radius \(1-1/n\) for \(n\ge2\). We claim the spectrum contains
a point outside the zeros of \(p\). Otherwise it is finite.
For clarity, the elementary finite-spectrum argument is included.
For any \(C^3\) function \(f\) on the circle the series
\(\Phi(f)=\sum_{n\in\mathbb Z}\widehat f(n)T^n\)
is absolutely convergent with norm at most \(C_2\|f\|_{C^3}\),
by three integrations by parts. If \(f\) is smooth and vanishes
near the spectrum, it is \((sI-T)h(s)\) in the operator-valued
calculus, with \(h(s)=f(s)(sI-T)^{-1}\) extended by zero.
The same series with operator coefficients on the right
converges absolutely and cancels, giving \(\Phi(f)=0\).
Apply this to \(p(s)^4\) cut off within distance \(\eta\)
of the finite spectrum, using smooth cutoffs with derivatives
of order \(k\) bounded by \(C_k\eta^{-k}\). They converge after
multiplication by \(p^4\) to \(p^4\) in \(C^3\), since \(p^4\)
vanishes to order at least four. Thus \(p(T)^4=0\). Decomposing
by the relatively prime factors of this polynomial gives
generalized eigenspaces for finitely many unimodular roots
(the other factors are invertible). On each, power boundedness
of \(T\) kills the nilpotent part by the binomial formula.
This would imply \(p(T)=0\), contrary to (RS4).

Choose \(\bar\zeta\) in the spectrum with \(p(\bar\zeta)\ne0\).
It is a boundary spectral point and hence an approximate
eigenvalue. For example invert at exterior points tending
to it, and normalize approximate maximizing vectors for
the diverging resolvents. A diagonal choice in the quotient
gives a subsequence of analytic unit vectors \(y_j\) with
both adjoint errors tending to zero and
\(\|(M_{Z_j}^*-\bar\zeta)y_j\|\to0\). Explicitly represent
unit quotient vectors with defects tending to zero, and
choose from each sequence a sufficiently late component of norm
at least \(1/2\), with all errors small before normalization.
Since \(|Z_j|=1\) on the circle, the convergence of the
pairing with \(y_j\) implies the second line of (RS1).
The last line follows from \(p(\bar\zeta)\ne0\), the finite
list and folding. This proves (RS1).

The result selects one regular scale from a given finite set
of exceptions. It does not by itself control a growing family of
exceptions or give an estimate uniform in \(L\).

