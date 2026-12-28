# Homogeneous moment estimates and exact restricted inverses

26 December 2026. Approximation and endpoint tracks. Strengthen
[Finitely many conditional values](2026-12-26-finitely-many-conditional-values.md)
(FV) to allow **arbitrary first marginals**. In particular the
conclusion for bounded conditional cardinality can be made exact
for a full class of right sides. This argument uses scalar
one-variable outer functions, the F. and M. Riesz theorem for
the disk, and the disk corona input of FV.

## 1. Conclusions

Maintain the fixed \(m,\delta,d\) and closed bidisk gap of FV.
Let \(\nu\) be any torus probability with first marginal \(\sigma\)
and conditional laws \(\nu_\zeta\). Define
\[
 q(\zeta)=\inf_{|v_i|\le1}
        \int \min_{1\le i\le d}|F(\zeta,w)-v_i|\,d\nu_\zeta(w).
\]
Then (FV1) holds with \(\int q\,d\sigma\) in place of \(e_d\),
without a moment assumption on \(\nu\).

There exist \(r_0>0,\ K<\infty\) depending only on \(m,\delta,d\)
with both of the following consequences.

1. Suppose \(\nu\)-almost every row value in each conditional
   fiber, outside a \(\sigma\)-null set, lies within \(r_0\)
   of one of \(d\) centers for that fiber. Every \(x\) in
   \(\mathcal H_\nu=\overline A^{L^2(\nu)}\) has
\[
             FG=x,\qquad G\in\mathcal H_\nu^m,\qquad
                        \|G\|_2\le K\|x\|_2 .                   \tag{HM1}
\]
2. If the same covering condition holds everywhere on a compact
   \(E\subset\mathbb T^2\), there is a column in the uniform
   closure of \(A|_E\) with
\[
                 FG=1\ \text{on }E,\qquad \|G\|_E\le K .       \tag{HM2}
\]
The norm in (HM2) is on the restricted set only. Neither result
gives a bound independent of \(d\), or a bound for extending the
column to the whole bidisk.

## 2. Normalizing the analytic observations

If the first assertion fails take \(y,h\) as in FV, Section 3,
without its analytic cutoff. Thus \(\|y\|_2=1,\ \|h\|_2=o(1)\),
\(\Re\int\bar y\,d\nu\ge\epsilon>0\), and
\(\bar y F-h^*\) annihilates the analytic columns. As in FV write
\(C\) for conditional expectation. For any \(G\in A^m\) the measure
\[
                  C[(\bar y F-h^*)G]\,d\sigma
\]
has only strictly positive Fourier indices. It has an \(H^1\)
density with respect to Haar by the disk F. and M. Riesz theorem.
Write \(d\sigma=\rho\,dm_1+d\sigma_s\). The conditional integrand
therefore vanishes \(\sigma_s\)-almost everywhere, simultaneously
for all \(G\) by separability and continuity in the uniform norm.
For any such \(\zeta\) take a disk inverse of \(F(\zeta,\cdot)\).
It gives \(|C\bar y|\le C_\delta\|h\|_\zeta\) there. The integral
against \(\sigma_s\) is \(o(1)\).

Write \(Y_\zeta=\|y\|_\zeta,\ D_\zeta=\|h\|_\zeta\) and take
\[
 \xi>0,\quad \xi\to0,\qquad
    \frac{\int (D_\zeta+Y_\zeta\sqrt q)\,d\sigma}{\xi}\to0.
\]
This is possible by Cauchy–Schwarz. Let \(O\) be the scalar
zero-free outer function with boundary modulus
\[
              1+\rho\left(Y_\zeta+
                     (D_\zeta+Y_\zeta\sqrt q)/\xi\right).       \tag{HM3}
\]
Use zero density where needed off the absolutely continuous part.
Thus \(\|O\|_{H^1}\le 2+o(1),\ 1/O\in H^\infty\).
Divide the \(H^1\) densities above by \(O\). The resulting analytic
functions \(L(G)\) vanish at zero and have uniform bounds
\((1+\xi)\|G\|_\infty\) by their boundary bounds. In particular
the freezing identity (FV3) holds. For \(FJ=0\) the improved bound
is \(\|L(J)\|_\infty\le\xi\|J\|_\infty\).

Construct the analytic vector \(A(t)\) of positive-degree moments
as in FV, using these normalized \(L\)'s. In (FV4) the determinants
are now bounded by \(C_{m,d}\xi\) **throughout the disk**. Indeed
on the boundary the entries after the nearest-center replacement
have errors at most
\[
            C_{m,d}\rho(D_\zeta+Y_\zeta\sqrt q)/|O|\le C_{m,d}\xi ,
\]
and then the maximum principle applies. The inverse identity (FV5)
likewise has error \(C_{\delta,m}\xi\) by the bound on \(L(J)\).
Consequently with a fixed compact \(K_0\) as in FV, Section 5,
using entry bound 2 and enlarging the recurrence bound for boundary
centers as there,
\[
 \begin{split}
      &\sup_t\operatorname{dist}(A(t),K_0)\to0,\\
      &\operatorname*{ess\,sup}_{\zeta}
       \operatorname{dist}\big((A(\zeta),g_\partial(\zeta)),
                    \operatorname{graph}_{K_0}g\big)\to0,\qquad
      g_\partial=\rho C\bar y/O .                                \tag{HM4}
 \end{split}
\]
The first assertion follows from exactly the seminorm quotient
and joint gap argument (FV6)–(FV8), on any sequence of points.
The second uses the \(d\) centers projected to the shell and the
displayed boundary errors. It is essential here that the error
of each determinant and each analytic syzygy is estimated **after**
division by the outer function. A Poisson average of its boundary
modulus could be much larger than its interior modulus.

## 3. Homogeneous approximation at rank changes

The compact set \(K_0\) has coordinates with holomorphic symmetric
matrix \(H\) and column \(v\), where \(v=Hc\) at its points with
bounded choices of \(c\). The missing moment is \(g=v^{\mathsf T}c\).
For any \(\tau>0\) there is a continuous plurisubharmonic \(U(x,s)\)
on a neighborhood \(V\times\mathbb C\) of \(K_0\times\mathbb C\),
positively homogeneous of degree one in \(s\), such that on
\(K_0\times\mathbb C\)
\[
   0<c_\tau |s|\ \le\ U(x,s)-\Re(sg(x))\ \le\ \tau |s|
                                   \qquad(s\ne0).               \tag{HM5}
\]
Use induction on the maximum rank as in Section 2 of FV.
On rank zero use \(\tau |s|/2\). For maximum rank \(k>0\)
use the normalized \(k\)-minors \(D_i\) there with \(q_*=\max|D_i|\le1\)
and the rational functions \(g_i=v_J^{\mathsf T}H_{I,J}^{-1}v_I\).
Near the part \(q_*=0\) take an inductive approximant \(U_0\) with
upper error \(\tau/8\). By compactness at \(|s|=1\) choose
\(0<a<1/2\) so that its error on \(K_0\cap\{q_*\le2a\}\)
is between \(b_0|s|\) and \(\tau|s|/4\) for some \(b_0>0\).
Omit it if that part is absent, with \(a\) sufficiently small.
Choose \(\lambda>0\) with \(a^\lambda>1/2\), and then
\(0<b<a\) with \(\tau b^\lambda<b_0/2\) when \(U_0\) is used.
Take the maximum of
\[
        U_0\quad(q_*<a),\qquad
        \Re(sg_i(x))+\tau |s|\,|D_i(x)|^\lambda
                                      \quad(|D_i|>b).
\]
Each added term is plurisubharmonic since the first part is
pluriharmonic there, and the positive term is the exponential
of a sum of logarithms of absolute values, extended at zero.
At \(q_*=a\) the new maximum strictly dominates \(U_0\) on
the unit \(s\)-circle over \(K_0\). At \(|D_i|=b\) the departing
term is strictly dominated there by \(U_0\) or by a term
attaining \(q_*\). As in FV these strict comparisons hold near
the switching points, uniformly over \(|s|=1\). By homogeneity
the same local finite maximum works for **all** \(s\), including
zero where all terms equal zero. This proves (HM5).

For any unit complex number \(\lambda\), use \(U(A(t),\lambda O(t))\)
on the disk. For all large indices it is subharmonic, with value
between zero and \(\tau |O(0)|\) at zero by (HM5) and \(A(0)=0\).
Its absolute value is bounded by \(C_\tau |O(t)|\) by (HM4) and
compactness. The radial integrals converge by uniform
integrability of the radial \(H^1\) values of \(O\) and almost
everywhere limits. By (HM4), (HM5) and uniform continuity on
compact sets at \(|s|=1\), the upper boundary bound for large
indices is \(\Re(\lambda\rho C\bar y)+2\tau |O|\).
Thus
\[
             0\le\Re\int\lambda \rho C\bar y\,dm_1+
                        2\tau\|O\|_{H^1}.
\]
Use \(\lambda=-1\), then let \(\tau\to0\). Together with the
singular part estimate this contradicts the positive mean.

## 4. From the approximation to the restricted inverses

Apply the first assertion with error \(1/4\) and take a covering
radius \(r_0\) strictly below its threshold. All probabilities
absolutely continuous with respect to a law in (HM1) still have
the covering property, by disintegration. For a nonzero target
\(x\in\mathcal H_\nu\) apply the approximation to
\(|x|^2\nu/\|x\|_2^2\) and multiply the algebra column by \(x\).
It costs at most \(K_0'\|x\|_2\) and leaves a residual of norm
at most \(\|x\|_2/2\), allowing slack for the infimum. Iterate
on residuals and sum the convergent series in the analytic closure.
This proves (HM1).

For (HM2) all probabilities on \(E\) have the required covering.
At a fixed small \(\lambda>0\), the infimum over algebra columns
of \(\int (|1-FG|^2+\lambda |G|^2)\) is therefore at most
\(1/16+\lambda (K_0')^2\) for every probability. Take \(\lambda\)
so this is below \(1/8\). By convex minimax on the compact
probabilities there is one column with pointwise expression
below \(1/4\) throughout \(E\). In detail a finite list of
columns suffices by an open cover. Separate the compact convex
set of their integrated costs from the closed orthant in which
all costs are at least \(1/4\), then take the associated convex
combination of columns. The scalar product \(FG\) is invertible
in the uniform closure on \(E\) by the geometric series. Dividing
by it there proves (HM2).
