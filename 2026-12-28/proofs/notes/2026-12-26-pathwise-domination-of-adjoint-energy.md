# Pathwise domination of adjoint energy

26 December 2026. Conditional on (19) and \(S_z\le1\).
Use [Prediction of weights](2026-12-26-predicting-label-weights.md)
and [Labels and derivative energy](2026-12-26-labels-and-derivative-energy.md).
The same regularity assumptions apply. All laws have Haar first
marginal. The label \(U\) is the original exactly uniform one.

## 1. Statement

Allow a moving finite array \(r=(r_i)\) of measurable functions,
with
\[
       \sum_i|r_i|^2\le1,\qquad
       \sum_i{\cal N}(r_i)^2=o(1).                               \tag{PAE1}
\]
For scalar \(r\) this is the null test in note 185. Denote the
physical analytic projection of \(\bar r\) by \(y\), and its
Wold function by \(Z\), with squared norms summed in the
array. In particular one may take **any** algebra row \(g\)
of pointwise norm at most one for \(r\), of arbitrary length.
Then \(y_i=M_{g_i}^*1\), and the second condition follows
from (19) by testing with \(g_i G\), since
\(\sum_i\|g_i E\|_{L^2(\mu)}^2\le\rho^2\).
On the stopped Brownian motion from zero put \(Z_s=Z(B_s)\),
\(x_s=\|X(B_s)\|^2\), and
\[
           A_s^Z=2\int_0^s\|Z'(B_v)\|^2dv,\qquad s\le T .
\]
There is a joint control over **all** time intervals:
\[
 \boxed{\begin{split}
  \mathbb E\sup_{0\le s\le v\le T}
    \left|\|Z_v-Z_s\|^2-(A_v^Z-A_s^Z)\right|&=o(1),\\
  \mathbb E\sup_{0\le s\le v\le T}
    \left(A_v^Z-A_s^Z-(x_v-x_s)\right)_+&=o(1).
 \end{split}}                                                    \tag{PAE2}
\]
In particular
\[
      \int\left(\int |y|^2d\mu_\zeta-1\right)_+dm(\zeta)=o(1),
      \qquad
      \mathbb E\sup_{s\le T}(\|Z_s\|^2-x_s)_+=o(1).              \tag{PAE3}
\]
One may choose the array afresh for each test. There is
no pathwise supremum over different arrays in these formulas.

## 2. Identifying the stopped vector

Write \(P\) for physical analytic projection and let \([\,\cdot\,]\)
carry an analytic vector to its Wold function. For fixed rational
\(0<t<1\) set
\[
      W_t=[P(\mathbf1_{\{U\le t\}}\bar r)].
\]
Use \(W_0=0,\ W_1=Z\) and \(\sigma_0=0,\sigma_1=T\).
Then
\[
            \mathbb E\|W_t(\zeta)-Z_{\sigma_t}\|^2=o(1).         \tag{PAE4}
\]
To see this use common slow filters for (19), (PAE1) as in
(PLW5). That formula and (PLW4) hold in the array space.
For the former, sum (P4) over components before Cauchy–Schwarz,
using the total norm and total squared adjoint error. For
the latter the conditional vector \(f\) of the array still
has norm at most one. The same filters work in (OSF11):
changing to slower accuracy leaves the approximation to \(U\)
unchanged by (OSF3) and the common intrinsic \(X(b_t)\).

Write \(R=R_t\) and \(b=b_t\). As \(M_R\) differs from its
adjoint by \(o(1)\) in operator norm,
\[
            M_R y=M_R^*y+o(1)
                    =P(\bar R\bar r)+o(1)=[\,\cdot\,]^{-1}W_t+o(1).
\]
This uses exactly the pointwise bound on \(r\).
Moreover
\(\|(M_{R-R^2})y\|_2=o(1)\), by applying the same argument
to \(R-R^2\), which is uniformly almost real and tends to
zero in \(L^2(\mu)\). It follows that
\[
 \begin{split}
  \mathbb E\int |Q_b-R|^2|y|^2\,d\mu_\zeta
       &\le\int(\Re R-|R|^2+o(1))|y|^2d\mu=o(1).
 \end{split}                                                     \tag{PAE5}
\]
Indeed given the terminal point the average of \(Q_b\)
is \(R\), and \(|Q_b|^2\le\Re Q_b+o(1)\) uniformly.
For the last bound replace the factor by \(\Re(R-R^2)\)
up to uniform \(o(1)\), and use Cauchy–Schwarz. Thus the
averaged filter can be used on \(Z\) in (PLW5), proving
(PAE4). At 0, \(\|Z(0)\|=o(1)\): (P4) with \(b=0\)
gives this since \(L_Q(0)=0\) for each component, summing
by the same inequality. At 1 the assertion is exact.

For later use, for any fixed rationals \(0\le t<u\le1\),
\[
 \|W_u-W_t\|_{L^4(dm)}^4\le2(u-t)^2,\qquad
 \mathbb E\left[\|(W_u-W_t)(\zeta)\|^2
                       \mid\mathcal F_{\sigma_t}\right]
       \le u-t+\|(W_u-W_t)(b_t)\|^2,                             \tag{PAE6}
\]
where \(b_0=0\). For the first, repeat (PLW4) on the
conditional vector of the input, which has norm at most
\(\sqrt{u-t}\) by uniformity. For the second, the input
vector has the same bound at the exit and analytic and
strictly negative projections have orthogonal centered
increments for every Poisson law as in Section 2 of
note 185, also for Hilbert space values. The expectation
of the final term is \(o(1)\), by (PAE4), conditioning on
\(\mathcal F_{\sigma_t}\), and the martingale property of
\(Z_s\). This conditional variance bound is what gives
the sharp factor one.

## 3. Increment bounds on a finite grid

For any stopping time \(\sigma<T\) the terminal frozen
pairing satisfies
\[
       \mathbb E\left|Z_\sigma^*(Z_T-Z_\sigma)\right|=o(1).
                                                                  \tag{PAE7}
\]
Use (PLW5) and Cauchy–Schwarz as in (PLW6), this time
with constant direction \(Z_\sigma\) at the stop. Given
the past, the squared mean of
\((I-A_{Q_{B_\sigma}}^*)Z_\sigma\) is at most
\(o(1)\|Z_\sigma\|^2\), by the half-disk bound on constants
and uniform almost reality. The expectation of the latter
squared norm is at most one. This proves (PAE7). It holds
with any later stopping time in place of \(T\), by conditional
expectation.

Fix a grid \(t_j=j/k,\ 0\le j\le k\) and denote the hits by
\(\sigma_j\) in this section, including the two endpoints.
Write \(D_j=Z_{\sigma_j}-Z_{\sigma_{j-1}}\),
\(d_j=\|D_j\|^2\),
and \(h=1/k\). It follows from (PAE7) at the two ends of
an earlier increment that distinct \(D_j\) have inner
products tending to zero in first mean for each fixed grid.
Consequently squared distances between grid values equal
the intervening sums of \(d_j\) to \(o_k(1)\) in first
mean simultaneously on this grid.

We claim
\[
 \mathbb E\max_{0\le i\le l\le k}
       \left(\sum_{i<j\le l} d_j-(l-i)h\right)_+
                                  \le C/\sqrt{k}+o_k(1).         \tag{PAE8}
\]
Subtract from each squared increment its conditional expectation
at \(\sigma_{j-1}\). By (PAE4) and (PAE6) the positive excess
of that conditional expectation over \(h\) has expectation
\(o_k(1)\) for each \(j\). To control the centered differences
in the maximal partial sums, clip \(d_j\) above at a fixed
absolute constant, say 4. They change in first mean by at most
\(C h^2+o_k(1)\), and the clipped second moments are at most
\(2 h^2+o_k(1)\). Indeed by (PAE4) each \(d_j\) is within
\(o_k(1)\) in first mean of
\(\|(W_{t_j}-W_{t_{j-1}})(\zeta)\|^2\), whose second moment
is at most \(2h^2\). Use Lipschitz continuity of the clipped
square and the positive tail function. The centered clipped
differences are orthogonal martingale differences, so Doob's
inequality gives a bound \(C/\sqrt{k}+o_k(1)\) in first mean
for their maximal partial sums. Differences of partial sums
and the total clipping error give (PAE8).

The path oscillation in each grid segment is also controlled:
\[
 \mathbb E\max_j\sup_{\sigma_{j-1}\le s\le\sigma_j}
          \|Z_s-Z_{\sigma_{j-1}}\|^2
                              \le C/\sqrt{k}+o_k(1).             \tag{PAE9}
\]
Within this segment the difference is the conditional
expectation of \(D_j\). Replace its terminal value by the
\(W\) difference in (PAE6) at cost \(o_k(1)\) in the
second norm of the maximal function by (PAE4) and Doob.
The fourth moments of the maxima of the replacing martingales
sum to \(O(kh^2)=O(1/k)\) by (PAE6) and Doob. This proves
(PAE9). All replacements here are on a **fixed** grid
before increasing \(k\).

## 4. From grid values to all times and energy

By (PLW4) and Doob, \(\sup_{s\le T}\|Z_s\|\) has bounded
fourth norm. Therefore (PAE9), the grid orthogonality and
(PAE8), followed by (LE2) to control the changes of \(x_s\)
within the grid segments, imply
\[
 \begin{split}
 \mathbb E\sup_{s\le v\le T}
       (\|Z_v-Z_s\|^2-(x_v-x_s))_+&=o(1),\\
 \mathbb E\sup_{s\le v\le T}|Z_s^*(Z_v-Z_s)|&=o(1).
 \end{split}                                                     \tag{PAE10}
\]
For the second line first use (PAE7) for every grid pair.
To pass in either line, replace each time by the left end
of its grid segment. The products of the oscillation in
(PAE9) and the full maximum cost \(O(k^{-1/4})+o_k(1)\)
in first mean. The \(x\) error costs \(O(1/k)+o(1)\)
by (LE2) and continuity at hits. Now let \(k\to\infty\).
The second line shows uniformly that squared distances
agree with increments of the squared norms in first mean.

We include a direct check for the clock of \(Z\) which works
in arbitrary array dimension. In Itô's formula
\[
     \|Z_s\|^2=\|Z_0\|^2+A_s^Z+M_s,\qquad
        M_s=2\Re\int_0^s Z_v^*\,dZ_v ,
\]
the maximal real martingale tends to zero in probability.
Indeed, replace its integrand on the \(j\)-th segment by
\(Z_{\sigma_{j-1}}^*\). For any fixed grid the resulting
maximal integral tends to zero in probability by (PAE7),
or by (PAE10). The quadratic variation of the difference
is at most four times the squared maximum oscillation in
(PAE9) times \(A_T^Z\), and \(\mathbb E A_T^Z\le1\).
Thus it tends to zero in probability in the iterated
limit. A continuous local martingale with small quadratic
variation is small in probability uniformly in time, by
stopping at a fixed variation threshold and using the
second-moment maximal inequality, then decreasing the
threshold.

For first-mean convergence, the future expected \(A^Z\)
increment at each time is at most one, since \(Z\) is
the analytic projection of a conditional vector of norm
at most one. This follows from the same orthogonal splitting
as in (PAE6) and the stopped isometry. Hence
\(\mathbb E(A_T^Z)^2\le 2\mathbb E A_T^Z\le2\) by integrating
the conditional estimate against the adapted density
of \(dA^Z\). The preceding display and the fourth-norm
maximal bound now give uniform integrability of
\(\sup|M_s|\). This proves (PAE2) and (PAE3), since
\(Z_0=o(1)\). Hardy martingales here admit their continuous
versions up to exit: one can approximate in second norm
by polynomials and use Doob's inequality for uniform
convergence along a subsequence.

The estimate has no positive lower constant for any
nontrivial adjoint. For instance \(r=F\) has \(Z=o(1)\)
although the original gap never disappears. Thus (PAE2)
is an all-scale upper comparison, not a proof of strictness.

## 5. Uniform prediction against conditionally bounded columns

There is a stronger version of (PLW1). Let \(G=(G_i)\)
be any array in the analytic closure with
\(\int |G|^2d\mu_\zeta\le1\) a.e., and put
\[
      c_t(\zeta)=\int_{\{U\le t\}}\sum_i r_i G_i\,d\mu_\zeta.
\]
Then
\[
       \sup_{0<t<1,\,G}\|\Delta_t P_- c_t\|_2=o(1).             \tag{PAE11}
\]
To prove this at a fixed rational \(t\), denote the Wold
function of \(G\) by \(Y\), an analytic contraction. The
conditional vector of \(\bar r\mathbf1_{\{U\le t\}}\)
has analytic projection \(W_t\), so
\(P_+\bar c_t=P_+(Y^* W_t)\) exactly. By (PAE4) replace
\(Y(\zeta)^*W_t(\zeta)\) in second mean by
\(Y(\zeta)^*Z_{\sigma_t}\). For any scalar analytic Hardy
function \(h\), this last variable pairs to zero against
\(h(\zeta)-h(b_t)\) in the complex Hilbert inner product,
by conditioning at the hit and applying the Poisson
formula to \(Y h\). Take \(h=P_+\bar c_t\). Pairing the
original \(Y^*W_t\) with the same increment gives exactly
\(\|\Delta_t h\|_2^2\) by the centered orthogonality in
Section 2 of note 185. Thus \(\|\Delta_t h\|_2=o(1)\).
The finite grid argument now uses
\(\|c_t-c_s\|_\infty\le\sqrt{|t-s|}\), giving (PAE11).

