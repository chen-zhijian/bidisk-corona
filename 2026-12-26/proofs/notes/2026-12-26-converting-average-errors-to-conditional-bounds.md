# Converting average errors to conditional bounds

26 December 2026. A change of measure that keeps the parent
**exactly fixed**. It is independent of the value of \(S_z\)
and does not require a second bad law. Write
\(A=A(\mathbb D^2)\), and use variation norm without a half.
Take \(\|F\|_\infty\le1\) and any law
\(\mu=dm(\zeta)d\mu_\zeta(w)\) with Haar first marginal.
Assume \(E\in L^1(\mu)\) is a row with
\[
  \int(F-E)G\,d\mu=0\quad(G\in A^m),\qquad
  e(\zeta)=\|E\|_{L^2(\mu_\zeta)},\qquad
  0<\epsilon=\int\log(1+e)dm\le e^{-8}.                         \tag{ACB1}
\]
Here the exponential in the numerical threshold uses the
usual base of the natural logarithm. For \(\epsilon=0\)
no change is needed.

## 1. Statement and construction

There is a Haar-first-marginal law \(\nu\) satisfying (19)
of [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
with this very same \(F\), such that, for \(L=\log(1/\epsilon)\),
\[
       \boxed{\qquad
         \|\nu-\mu\|_{\rm TV}\le C/L^2,\qquad
         \operatorname*{ess\,sup}_\zeta
               \|E^\nu\|_{L^2(\nu_\zeta)}\le C/L .
                  \qquad}                                      \tag{ACB2}
\]
If \(\mu\) has a density, \(\nu\) may be taken with strictly
positive trigonometric polynomial density after enlarging \(C\).
In particular the hypothesis holds along any sequence with
\(\|M_F^*1\|_{L^2(\mu)}\to0\), taking the conjugate transpose
of that projection for \(E\). This observation requires no
assumption about positive moments of \(\mu\).

Let \(d=\sqrt\epsilon\), and take the normalized scalar outer
function \(O\) with modulus \(1/(1+e/d)\). It has norm at
most one, satisfies \(e|O|\le d\), and
\[
   1-O(0)\le\int\log(1+e/d)dm\le\epsilon/d=d ,
\]
by concavity of the logarithm. To get a multiplier close
to a real weight, take
\[
 B=\frac{-\log(1-(1-d)O)}{\log(1/d)},\qquad
 D=\sin^2(\pi B/2),\qquad D_0=D(0).
\]
Use the branch real at positive arguments. Throughout the
disk we have
\(-2\log(2)/L\le\Re B\le1,\ |\Im B|\le\pi/L\), and
\(1-2\log(2)/L\le B(0)\le1\). Thus
\(1-D_0=O(L^{-2})\) and \(|D|\le C|O|\). For the last
bound regard \(D\) as a bounded analytic function of the
disk variable \(O\), vanishing at its origin, and use Schwarz.

On the circle let \(a_0=\sin^2(\pi\Re B/2)\) and let \(a\)
be its clipping to \([L^{-2},1-L^{-2}]\). Taylor expansion
to second order on the bounded strip gives
\[
 \begin{split}
   |\Re D-a|&\le C/L^2,\\
   |D-a|&\le (C/L)\sqrt{a(1-a)},\qquad
   \int(1-a)dm\le C/L^2.                                       \tag{ACB3}
 \end{split}
\]
Indeed the linear imaginary term has size at most
\(C\sqrt{a_0(1-a_0)}/L\), and the clipping ensures
\(\sqrt{a(1-a)}\ge c/L\). Use the mean \(D_0\) for the last
assertion. The vanishing endpoint derivatives in the sine
formula are useful for the conditional second norm.

Fill the missing marginal with the product Haar law \(m_2\):
\[
       d\nu=a\,d\mu+(1-a)dm_2,\qquad
       (F-E^\nu)d\nu=D(F-E)d\mu+(D_0-D)F\,dm_2 .               \tag{ACB4}
\]
Both summands on the right annihilate the algebra. For the
first use radial approximations and (ACB1), justified by the
Haar marginal and integrability. The second uses analyticity
and its zero at the origin of the first coordinate. The
variation estimate follows from (ACB3). On each fiber the
conditional second norm of \(E^\nu\) is at most
\[
      \frac{|a-D|+|D|e}{\sqrt a}
          +\frac{|D-a|+|1-D_0|}{\sqrt{1-a}}\le C/L .
\]
This follows either by conditional Jensen on the two labeled
components or by domination of each component in \(\nu\).
Here \(e|D|\le Cd\) and \(dL=O(1/L)\). This proves (ACB2).
If the law is absolutely continuous, smooth as in (20),
with arbitrarily small further variation error and conditional
error increment, keeping the first marginal exactly Haar.

## 2. Two variants

If \(\mu\in\mathcal P_z\), that is, it annihilates \(zA\),
one may use \(\mu\) itself for the filler in (ACB4), leaving
the law unchanged. In fact one can then omit the sine and
logarithm and use just \(O\) in both slots to obtain the
error \((1-O(0))F+OE\) of conditional second norm \(\le 2d\).
The annihilation of \((O(0)-O)F\,d\mu\) follows from the
moment condition by radial approximation. This case is
also limited by any individual bounded inverse on the
slice \(z=0\).

For a different application let \(\sigma\) be a Haar-first
law and let \(r\ge0\) be bounded by a **fixed** constant,
with \(\int r\,d\sigma_\zeta=1\) a.e. Suppose
\[
      \sup_{\|G\|_{L^2(\sigma)}\le1}
         \left|\int r F G\,d\sigma\right|=o(1),\quad G\in A^m.
                                                                 \tag{ACB5}
\]
Then there are laws obeying (19) at variation distance \(o(1)\)
from \(r\sigma\). In (ACB5) the denominator can be measured
on the larger reference law. To see this, write the functional
on the right as \(\int E_1 Gd\sigma\) by Hilbert duality.
Replace \(r\) by \(r'=(1-\eta)r+\eta\) where
\(\eta\downarrow0\) slowly. Relative to \(r'\sigma\) we may
use the error row
\[
      E_2=((1-\eta)E_1+\eta F)/r',\qquad
      \|E_2\|_{L^2(r'\sigma)}
         \le\|E_1\|_{L^2(\sigma)}/\sqrt\eta+\sqrt\eta\to0 .
\]
Apply (ACB2). Again the conclusion can have positive
polynomial densities if \(\sigma\) is absolutely continuous.

In particular (OSF1) of
[Ordered samples](2026-12-26-order-on-conditional-fiber-samples.md)
at \(k=1\) and (ACB5) give a second construction of (CLL1)
for bounded probability densities \(h\) on the label. Pass to
all fixed integrable densities by first-norm approximation
and a slow diagonal. The label and path stability argument of
[Changing the law](2026-12-26-changing-the-law-of-the-label.md)
then applies. This proof does not need (CLL4), which gives
additional information on the original law.

The estimates here do not turn the logarithmic condition in
(ACB1) into an existence assertion for any given gapped row.
The Haar marginal is essential to the construction as stated.

## 3. Check on the scalar cutoff

For \(L\ge8\) write \(\pi B/2=x+iy\), so
\(|y|\le\pi^2/(2L)\), \(|\sinh y|\le5.4/L\),
\(\cosh y\le1.2\). Then
\[
   \Re D-a_0=-\cos(2x)\sinh^2 y,\quad
   |\Im D|=2\sqrt{a_0(1-a_0)}\,|\sinh y|\cosh y .
\]
In particular 31 and 46 work for the first and second
absolute constants in (ACB3): use
\(a(1-a)\ge(1-L^{-2})L^{-2}\) and
\(a_0(1-a_0)\le a(1-a)\).
As a separate numerical check, sampling \(O=e^{i\theta}\)
at zero and at 50000 geometrically spaced angles from
\(10^{-4}d\) to \(\pi\), for \(L=8,12,20,40,64\), gave
maxima below 23 for \(L^2|\Re D-a|\) and below 17 for
\(L|D-a|/\sqrt{a(1-a)}\). A provisional bound of 12
for the latter would fail already at \(L=8\).
These samples are not needed for the inequalities.

