# Penalized angle and simultaneous exact inverses

26 December 2026. Both tracks. We continue
[Exact angle](2026-12-26-the-exact-angle-for-inexact-quadratic-moments.md).
All claims in Sections 1–3 are at one fixed pair \((F,I)\).
Write \(C(t)\) as in (PGI3) of
[Penalties](2026-12-26-penalties-for-general-ideals.md),
and let \(\mathfrak m\) be the individual uniform inverse cost.

## 1. One function of a real variable

For \(0\le u\le1\), put
\[
 H(u)=\min_{\rho:\ u_\rho\ge u} p_\rho,\qquad B_r(u)=\Phi_r(u)^2 .
\]
The minimum is attained by compactness. The function \(H\) is
nondecreasing, finite, lower semicontinuous and convex, by the
two semicontinuity and convexity directions in Section 2 of
[Exact angle](2026-12-26-the-exact-angle-for-inexact-quadratic-moments.md)
and mixtures. In particular \(H(0)=1/\mathfrak m^2\), by (PGI3)
for the zero ideal. For every \(t>0\)
\[
 \min_{0\le u\le1}(H(u)-tu)= t(1/C(t)-1),\qquad
 H(u)=\sup_{t>0}t\big(u-1+1/C(t)\big).                          \tag{PAI1}
\]
For the first equality take the best allowed \(u\) at each
law and use (PGI3). The second follows from the supporting
lines of a finite nondecreasing convex function on an interval,
using limits at the endpoints and the constant line as
\(t\downarrow0\). Indeed the first equality shows
\(t/C(t)\to H(0)\). Thus (AQM1) may be computed solely from
\(C(t)\), as the maximum of \((\Phi_r(u)-K\sqrt{H(u)})_+\)
on this interval.

## 2. A joint penalty with the same column for all laws

Fix \(\alpha\ge0\) and set
\[
 L_{\alpha,r}=\sup_{\nu\in\mathcal L_{I,r}^{(2)}}\inf_G
          \int (|1-FG|^2+\alpha |G|^2)\,d\nu\qquad(\alpha>0).
\]
For \(\alpha=0\) use \(L_{0,r}\) for the supremum of the
**exact inverse** cost squared, with \(\int |G|^2d\nu\)
minimized over algebra columns satisfying \(FG=1\).
Write \(d_\alpha=\alpha\) for \(\alpha>0\) and \(d_0=1\).
Then, putting \(k_t=1/C(t)+\alpha/t\),
\[
 \boxed{\begin{split}
 L_{\alpha,r}/d_\alpha
  &=\max_{0\le u\le1} \frac{B_r(u)}{H(u)+\alpha}\\
  &=\inf_{\substack{t>0\\ k_t>1}}\frac1t
          \left(\frac{1-r^2}{k_t}+\frac{r^2}{k_t-1}\right).
 \end{split}}                                                   \tag{PAI2}
\]
In either definition the infimum in \(G\) may be taken before
the supremum on \(\nu\). In particular
\[
 \boxed{\quad
 L_{0,r}=\inf_{t>0,\ C(t)<1}\frac{C(t)}{t}
                 \left(1+\frac{r^2 C(t)}{1-C(t)}\right).\quad}  \tag{PAI3}
\]
Thus each optimal common cost is concave nondecreasing in
\(r^2\) for fixed \(\alpha\).

## 3. Proof of (PAI2)

At a fixed law and \(\alpha>0\), use the Hilbert dual formula
\[
 L_\alpha(\nu)/\alpha
     =\sup_{\|y\|=1}\frac{|\langle1,y\rangle|^2}
                             {\|M_F^*y\|^2+\alpha}.             \tag{PAI4}
\]
This follows by completing the square and the inverse
quadratic form of \(M_FM_F^*+\alpha\). For exact inversion
one uses the same right side at \(\alpha=0\), with left
side the squared least inverse norm. The row multiplication
has a bounded right inverse at the individual problem.
A solution in the analytic closure can be approximated by
algebra columns and the error corrected with any individual
algebra inverse, so the least norms agree.

Maximize \(B_r(u_\rho)/(p_\rho+\alpha)\) on the laws \(\rho\),
equivalent to the first maximum in (PAI2). If
\(u=u_\rho\ge1-r^2\), use \(y=1,\nu=\rho\) in (PAI4).
Otherwise \(u>0\), as in (AQM1) for \(0<r<1\), and because
the maximum is positive for \(r=0\). Set
\[
 A_0=\sqrt{(1-r^2)/u},\quad d=r/\sqrt{1-u},\quad
 \theta=1-d/A_0,\qquad t=(A_0-d)(p_\rho+\alpha)/\Phi_r(u).
\]
Differentiating the objective along mixtures, with the same
monotonicity argument as in (AQM1), shows \(\rho\) minimizes
\(p_\rho-t u_\rho\). Therefore
\[
 k_t=1-u+(p_\rho+\alpha)/t
       =1-u+\Phi_r(u)/(A_0-d)=1/\theta .
\]
By (AQM2) we have \(\|Q_\rho1\|_\infty\le C(t)^{-1/2}\).
When \(0<r<1\) this makes \(\theta\|Q_\rho1\|_\infty
\le\sqrt\theta<1\). When \(r=0,\ \alpha>0\) the inequality
is strict because \(1/C(t)=1-\alpha/t\).
Use the identical isometry with multiplier
\(v=A_0(1-\theta Q_\rho1)\) and \(y=1/v\). This realizes the
first maximum as a lower bound in (PAI4). At \(r=\alpha=0\)
use (PGI7) directly, taking the least \(K\) for which every
exact-moment \(b_K\) vanishes. At that budget, closedness of
the image of the closed ball in the analytic Hilbert space follows by weak
compactness, and the approximation and correction argument
above permits the algebra infimum.

For \(k_t>1\), the supporting line in (PAI1) and
Cauchy–Schwarz give
\[
 \frac{B_r(u)}{H(u)+\alpha}
    \le \frac{B_r(u)}{t(u+k_t-1)}
    \le \frac1t\left(\frac{1-r^2}{k_t}+\frac{r^2}{k_t-1}\right).
\]
Indeed up to \(1-r^2\) use components \(\sqrt u,\sqrt{1-u}\)
with weights \(k_t,k_t-1\). On the remaining interval the
numerator is constant and the denominator increasing.
For \(0<r<1,\ u<1-r^2\) the \(t\) above gives equality
in both, by \(k_t=1/\theta\). If \(u\ge1-r^2\) is maximizing
with \(r>0\), then \(H(u)=H(0)\). Otherwise the chord from
zero gives a strictly positive saving to first order on
moving left, and \(B_r\) has zero left derivative there
(for \(r=1\) it is constant). Take \(t\downarrow0\)
using \(t/C(t)\to H(0)\). When \(r=0\), (PAI1) gives
\(\max u/(H(u)+\alpha)=1/t_*\) where
\(t_*=\max\{t:k_t\ge1\}\). In fact \(k_t\ge1\) is exactly
the condition \(H(u)+\alpha\ge tu\) for all \(u\).
Use \(t\uparrow t_*\) in the upper bound. Strict decrease
and continuity of \(k_t=\min_\rho(1-u_\rho+
(p_\rho+\alpha)/t)\) follow from
\(1/\mathfrak m^2\le p_\rho\le1\).

Finally, an explicit common column gives the same upper
bound. Choose \(C>C(t)\) so close that \(k=1/C+\alpha/t>1\),
and algebra \(Y,R\) with \(R=1-FY\in I,\ |R|^2+t|Y|^2\le C\).
For \(\alpha>0\) put \(l=t/(t+\alpha C)\) and use
\[
           G=\frac{lY}{1-lR},\qquad h=\frac{lR}{1-lR}\in I .
\]
Indeed \(l\sqrt C<1\), since with \(\lambda=1/\sqrt C\) the
product is \(\lambda/k\). Direct substitution gives
\[
   |1-FG|^2+\alpha|G|^2
        \le \frac{\alpha}{t k}|1+h|^2-\frac{\alpha}{t}|h|^2.
\]
Use \(\Re\int h\,d\nu\le r\|h\|_2\), maximize the resulting
concave quadratic in \(\|h\|_2\), and let \(C\downarrow C(t)\).
For exact inversion take \(l=1,\ G=Y/(1-R),\ h=R/(1-R)\).
Then \(t|G|^2\le C|1+h|^2-|h|^2\). The same quadratic estimate
gives (PAI3). This proves the upper bound in the stronger
order of play and completes (PAI2).

## 4. At the non-strict endpoint

Take any sequence of parents in a class with \(s\le1\) as
in (QMS1), with individual costs \(\mathfrak m_j\to\infty\).
For every fixed \(a>0\),
\[
 \lim_j C_j(a/\mathfrak m_j^2)=\frac a{1+a},
       \qquad
 \lim_j L_{0,r,j}/\mathfrak m_j^2=r^2
                         \quad\text{uniformly for }0\le r\le1.   \tag{PAI5}
\]
Indeed (PGI3) minimizes
\(1-u_\rho+\mathfrak m_j^2 p_\rho/a\) for the reciprocal
of this penalty. Its value is at most \(1+1/a\) by using
a minimum-\(p_\rho\) law, so \(p_\rho=O_a(\mathfrak m_j^{-2})\)
at a minimizing law. Hence \(u_\rho=o(1)\) by (PGI7) at
any slowly growing budget, using vanishing limiting
quadratic error on exact moments. One may first take a
fixed large budget and then \(j\to\infty\). Now
\(p_\rho\ge\mathfrak m_j^{-2}\) proves the first limit.
For the second the first maximum in (PAI2) is at least
\(r^2\mathfrak m_j^2\) by \(u=0\). The common column of
(PAI3) at \(t=a/\mathfrak m_j^2\) gives, after normalization,
at most \((1+a r^2)/(1+a)+o_a(1)\) simultaneously for all
\(r\). Let \(a\) increase. In particular there are algebra
columns \(g_j\) with \(F_j g_j=1/\mathfrak m_j\) such that
\[
       \int |g_j|^2\,d\nu\le\|Q_{\nu,j}1\|^2+o(1)              \tag{PAI6}
\]
for every probability \(\nu\), with error uniform in the law.
Take \(a\) increasing sufficiently slowly. This is one choice
per pair, so it does not assert that the same column works
for an arbitrary moving family of ideals at one parent.

The results describe exact costs under a hypothetical divergent
sequence. They do not exclude that sequence.

## 5. Finite checks

An [independent numerical check](../../tmp/pdfs/check_quadratic_moments_20261226.py)
uses positive \(2\times2\) matrices with nonpositive off-diagonal
and \(P=\operatorname{diag}(1,0)\). It compares the resolvent
quadratic form on the permitted arc of vectors with the
angle maximum and the one-variable penalty infimum, using
the matrix version of (PGI3). Across 600 cases the largest
relative errors were below \(5\cdot10^{-15}\). In 108
budget checks direct projection onto the image of a ball
agreed with the angle value to \(3\cdot10^{-9}\) in absolute
error, with a grid for the input direction. The equality
calculation in (QMS2) on the reweighted disk Poisson law
was tested in 48 cases with maximum absolute discrepancy
below \(5\cdot10^{-14}\). These finite checks compare
formulas, without testing the existence of a failing family.
