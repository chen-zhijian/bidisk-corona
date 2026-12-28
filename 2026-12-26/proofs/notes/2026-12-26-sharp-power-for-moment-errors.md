# General ideals and a sharp power for moment errors

26 December 2026. A shorter lower-bound proof of
[First norm budgets](2026-12-26-first-norm-budgets-and-inexact-moments.md)
using [the ideal penalties](2026-12-26-penalties-for-general-ideals.md).
A sharp exponent in the disk constant is derived independently
in Section 3.

## 1. Arbitrary collections

Let \(\mathscr C\) be any nonempty collection of pairs
\((F,I)\) from (PGI1). Write \(s\) for the decreasing limit
of the worst uniform residual norm subject to \(1-FH\in I\)
and \(\|H\|_\infty\le K\), as \(K\to\infty\).
Include \(+\infty\). For \(0\le r<1\) use
\[
 \mathcal P_{I,r}=\{\nu:\nu\text{ a probability on }\mathbb T^2,
                  \quad |\int h d\nu|\le r\int |h|d\nu
                                        \quad(h\in I)\}.
\]
Then for \(1\le p<\infty,\ 1\le q\le\infty\),
\[
 \lim_{K\to\infty}\sup_{(F,I)\in\mathscr C,\ \nu\in\mathcal P_{I,r}}
       \inf_{\|G\|_{L^q(\nu)}\le K}\int |1-FG|^p d\nu
     =\begin{cases}0&s\le1,\\ C(1/s,r)&1<s<\infty,\\
                     1&s=\infty .
       \end{cases}                                             \tag{SPE1}
\]
Here \(C(a,r)\) is (FNM2), and the columns are in the
algebra. The answer is unchanged with a common algebra
column at each pair, of uniform norm at most \(K\), for
all the laws of that pair.

The upper proof of (FNM3) applies directly. The needed disk
moment test is \(\int W f(W)\,d\nu\), bounded in modulus
by \(r\int |W f(W)|\,d\nu\le r\int |f(W)|\,d\nu\) for a
Schur function \(W\in I\). That proof also handles \(s=1\).
At \(s=\infty\), the supremum of the penalty \(C_{F,I}(t)\)
from (PGI1) is infinite for every \(t>0\), since a uniform
finite value bounds the budget as well. Fix \(t,K\) and
take pairs with this penalty tending to infinity.
(PGI6) gives a first norm error at least \(1-o(1)\)
even with only a first norm column budget, and even on
\(\mathcal P_I\). Jensen and the zero column finish this case.

## 2. The exact law in the lower bound

Suppose \(1<s<\infty\), \(a=1/s\), \(b=1-a^2\).
For \(s_j\downarrow s\) strictly above \(s\), take a
common budget \(K_j\) giving residual norm at most
\(s_j\). Choose \(t_j>0\) tending to zero with
\(\sqrt{t_j}K_j\to0\). The supremum of \(C_{F,I}(t_j)\)
over the collection is at least \(s^2\) by the budget
bound, and at most \(s_j^2+t_jK_j^2\). Choose a pair
with \(C_{F,I}(t_j)\to s^2\). Use (PGI2), (PGI5) for
that pair, with \(\lambda\to a\), dropping \(j\) in
the notation. Let \(R'=1-FH'\in I\) denote a competitor
from the common budget. Then
\[
 \int R'd\sigma=1+o(1),\qquad
       \int\bar W R'd\sigma=\lambda^{-1}\int R'd\sigma=s+o(1).
\]
The first identity uses \(\sqrt{t_j}K_j\to0\), and the
second is exact before the last equality. Since
\(\|R'\|_\infty\le s_j\), we get
\[
   \int |v|^2d\sigma=o(1),\quad \beta\to b,\qquad
   \|R'-sW\|_{L^2(\sigma)}\to0,\qquad W_*\nu\to dm             \tag{SPE2}
\]
weakly on the closed disk. Indeed \(1-|W|^2=|v|^2\)
and the measure ratios are uniformly bounded both ways.
Also \(\int W^k d\nu=0\) for \(k\ge1\) by membership
of \(W^k\) in the ideal closure. The limiting measure is
supported on the circle and has the Haar moments.

We can now use the **positive** density
\(Y=d\sigma/d\nu=\beta/|1-\lambda W|^2\) in place of
(FNM7). It is uniformly within \(o(1)\) of
\(b/|1-aW|^2\), and \((F-\lambda\sqrt{t_j}\,v^*)Y\nu\)
annihilates the algebra. For a fixed positive trigonometric
polynomial law \(w\,dm\in\mathcal L_r\) put
\(\nu'=w^h(W)\nu\), where \(w^h\) is the Poisson extension.
This is a probability in \(\mathcal P_{I,r}\), by the proof
in Section 5 of (FNM3). In that proof \(D(\tau W)\) at
\(0<\tau<1\) is a multiplier on the ideal closure by the
convergent series and (PGI2), which suffices even though
\(W\) need only be defined almost everywhere.

Write \(w=|d|^2\) with the zero-free factor and set
\(J(x)=\gamma(d(x)^2(1-ax)^2/b)^{1/p}\), normalized
at \(a\) as in (FNM8). Apply exactly that test
\(Z=Y J(W)/w^h(W)\). The error against \(FG\) is at most
\(O_{a,w,p}(\sqrt{t_j})\|G\|_{L^1(\nu')}\) by (PGI2).
The integral tends to 1 and the limit superior of its
dual norm is at most \(c_w^{-1/p}\) by (SPE2) as in (FNM8).
For the infinity norm when \(p=1\) the pointwise bound is
\[
  |Z|\le c_w^{-1}\frac{\beta}{b}
           \frac{|1-aW|^2}{|1-\lambda W|^2}
           \frac{|d(W)|^2}{w^h(W)}\le (1+o(1))c_w^{-1}.
\]
This uses the uniform convergence of the middle ratio
and submean for the last. Hölder at any fixed first norm
budget, then the supremum over \(w\), proves (SPE1).

## 3. A disk estimate with sharp exponent for fixed r

Let \(0\le r<1,\ 0<a<1\) and put
\[
       \phi=\arcsin r,\qquad \theta=2\phi/\pi,\qquad
       U(a,r)=(1-a^2)\left(\frac{1+a}{1-a}\right)^\theta .
\]
Then
\[
 \boxed{\quad
  \sqrt{1-r^2}\, U(a,r)\ \le C(a,r)\ \le
          \min\{1,\tfrac{1+r}{1-r} U(a,r)\}.
       \quad}                                                  \tag{SPE3}
\]
Thus the power \(1-(2/\pi)\arcsin r\) in \(1-a\) is
sharp for **fixed** \(r\) as \(a\uparrow1\). The displayed
constants are not claimed sharp or uniform as \(r\uparrow1\).

For \(r=0\) use Haar. For the upper estimate with \(r>0\),
take a positive trigonometric polynomial density \(w\)
as in (FNM2). The disk Hahn–Banach argument in (FNM8)
gives bounded analytic \(D\) with \(|D-w|\le rw\)
on the circle almost everywhere. Its values lie in the
sector \(|\arg D|\le\phi\), by the tangent from zero to
the disk of radius \(r\) about 1. The sector is convex
and \(\Re D\) is bounded below by \((1-r)\min w>0\)
also inside. In particular
\[
  \exp\int P_a\log w\,dm\le |D(a)|/(1-r),
                      \qquad |D(0)|\le 1+r.
\]
The first assertion uses harmonic integration of the
bounded function \(\log|D|\). For \(T=D^{1/\theta}\)
the real part is nonnegative. Unless it is a purely
imaginary constant, Schwarz applied to
\((T-T(0))/(T+\overline{T(0)})\) gives
\(|T(a)|\le(1+a)|T(0)|/(1-a)\). This holds also for
the exceptional constant. Raising to \(\theta\) proves
the upper estimate using \(\exp(-\int P_a\log P_a)=1-a^2\).

For the lower bound take
\[
    H(x)=((1+x)/(1-x))^\theta,\qquad
    w=\Re H=\cos\phi\,|H|\quad\text{on the circle}.
\]
The analytic power uses the right half-plane branch,
and \(H(0)=1\). The boundary values are integrable and
the radial values converge in first norm, for example by
domination by a constant times \(|1-\xi|^{-\theta}\)
for radii at least \(1/2\). Thus \(w\,dm\) is a probability.
With \(D=\cos^2\phi\,H\) we have
\(|D-w|=r w\) almost everywhere. The boundary value of
\(D\) annihilates all disk algebra functions vanishing at
zero, so \(w\,dm\in\mathcal L_r\). Jensen and the
arithmetic-geometric mean bound from (FNM4) apply to
this law too, since \(\log w\) is integrable. Harmonic
integration of \(\log|1\pm \xi|\) gives
\(\exp\int P_a\log w\,dm=\cos\phi\,H(a)\).
This proves the lower estimate by the minimax form
(FNM4), without assuming \(w\) is bounded or polynomial.

## 4. Consequences and limits

For example the graph collection (GR1) with \(s=S_z\)
under failure has coefficient \(s/\eta\) by (GR2).
The first norm and every other power in (SPE1) on its
\(r\)-moment laws therefore give \(C(\eta/s,r)\).
Even when \(s=1\), the result equals one for \(r\ge\eta\)
and has sharp power \(1-(2/\pi)\arcsin r\) as
\(\eta\uparrow1\) for fixed \(r<1\).
The budget limit precedes the graph-parameter limit here.
These assertions do not supply strictness at \(s=1\).
