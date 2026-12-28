# A class of bounded tests on the signed process hull

26 December 2026. Approximation and endpoint tracks.
This note uses [Fractional means](2026-12-26-fractional-means.md)
and [062, §§1,3,5,7](../../output/pdf/bidisk-corona-2026-12-24/notes/062-bounded-solutions-with-analytic-moments.tex).
A construction that separates the hull is given in
[Small analytic components](2026-12-26-small-analytic-components.md).

Fix \(0<c\le1\le C<\infty\). Each of the finitely many steps
of an analytic process samples \(\xi\in\mathbb T^2\) with a
conditional density \(W\) representing the origin and satisfying
\(c\le W\le C\) relative to product Haar \(m\).
Given the past, the new point and scalar are
\(Y=X(\xi)\) and \(a(\xi)\), with \(X\) a bidisk algebra
map to the closed bidisk and \(a\) in the algebra.
Their values at zero are the immediately preceding point \(x\)
and scalar \(a_0\). Maps may depend measurably on the past.
Write \(Y_j,a_j\) for the successive values including the
initial constants \(Y_0,a_0\). Assume bounded processes.
In the signed hull of [062, §7] the terminal points are
on the distinguished boundary, \(a_0=0,\ E|a_N|\le1\),
and the test measures are
\[
           \int b\,d\sigma=E[a_N b(Y_N)] .
\]
Any starting point and any finite number of steps are allowed.
Take the weak-star closed absolutely convex hull.

## 1. Criterion

Let \(g=\sum |A_i|^2\) for finitely many polynomials on
the bidisk. Suppose \(0\le\Psi\le1\) is smooth and plurisubharmonic
on the closed bidisk, with \(|\partial\Psi|^2\le\mathcal L\Psi\) and
\[
     \mathcal L g\le\mathcal L\Psi,\qquad
          |\partial g|^2\le\mathcal L\Psi .                      \tag{ST1}
\]
These are inequalities of Hermitian forms, with
\(\mathcal L\) the matrix of complex second derivatives.
Suppose for some \(\kappa>0\) every allowed step satisfies
\[
   E_W\Psi(X)-\Psi(x)\ge
       \kappa\left(\int\Psi(X)\,dm-\Psi(x)\right).                \tag{ST2}
\]
Here and below \(E_W\) is the integral with density \(W\).
A sufficient condition is a positive linear combination of
squares of analytic moduli and regularized powers
\((|f|^2+\epsilon)^{p/2}\) with \(p_*\le p<1\) in (FM1),
where \(f\) is analytic and continuous on the closed bidisk.
For the regularization use the unitary invariant mean of
\(|u_1 f+u_2\sqrt\epsilon|^p\) on the complex unit sphere in
dimension two, which is a positive multiple of the required
function. For squares use the mean identity on the analytic
function followed by the lower bound on \(W\). Thus one may
take \(\kappa=c/2\) in this case.

Then
\[
 \boxed{\qquad
       \left|\int g\,d\sigma\right|\le C'(c,C,\kappa)
                  \quad\text{on the entire signed hull.}\qquad} \tag{ST3}
\]
There is no dependence on the number or degrees of the polynomials,
the starting point or the length of the process. Fixed constants
on the right in (ST1) only change the bound, by scaling \(g\).

## 2. Disk estimates needed at one step

For a disk algebra map \(Z\) to the closed bidisk put
\(G=g\circ Z,\ U=\Psi\circ Z\). Then
\(0\le G_{t\bar t}\le U_{t\bar t},\ |G_t|^2\le U_{t\bar t}\).
The following bounds hold with absolute constants:
\[
 \begin{split}
 \int |G-G(0)|^2\,dm_1
      &\le C_1\left(\int U\,dm_1-U(0)\right),\\
 \left|\int b G\,dm_1\right|
      &\le C_1\|b\|_1 \qquad (b\in H^1,\ b(0)=0).
 \end{split}                                                     \tag{ST4}
\]
Use Green's formula on the unit disk with
\(d\omega=(2/\pi)\log(1/|t|)\,dA_{\rm Euclidean}\),
so that integration of \(H_{t\bar t}\) gives the boundary
mean minus the central value. Work first with radial
dilations of \(Z\) to avoid any boundary differentiability
assumption. For the first bound use the hypothesis
\[
                     |\partial\Psi|^2\le\mathcal L\Psi .         \tag{ST5}
\]
This is automatic for the indicated positive sums with
\(0\le\Psi\le1\). Each summand has plurisubharmonic logarithm
off its zeros, and Cauchy--Schwarz for the sum gives
\(|\partial\Psi|^2\le\Psi\mathcal L\Psi\), including zeros
by continuity or regularization. Take
\((2-U)e^{\pm s(G-G(0))}\). By (ST5) its complex second
derivative divided by the exponential is at most
\[
 - U_{t\bar t}+2s G_{t\bar t}+2s^2|G_t|^2+2s|U_t||G_t|
             \le (-1+4s+2s^2)U_{t\bar t}\le0
\]
for a sufficiently small absolute \(s>0\).
Average the two supermean inequalities. Since \(2-U\ge1\)
and \(\cosh u\ge1+u^2/2\),
\[
   (s^2/2)\int |G-G(0)|^2\,dm_1\le
                       \int U\,dm_1-U(0) .
\]

For the second estimate note for every analytic \(h\in H^2\)
that
\[
          \int |h|^2 U_{t\bar t}\,d\omega\le e\|h\|_2^2 .
\]
Indeed the complex second derivative of \(e^U |h|^2\) is
\(e^U(|h'+U_t h|^2+U_{t\bar t}|h|^2)\).
For polynomial \(b\) with zero constant, write \(b=h k\)
by disk factorization with \(\|h\|_2\|k\|_2=\|b\|_1\).
Green's formula for \(bG\) uses \(bG_{t\bar t}+b'G_{\bar t}\).
The first term is bounded by the displayed estimate and
Cauchy--Schwarz. For \(b'=h'k+hk'\) use that estimate
together with \(\int|h'|^2d\omega\le\|h\|_2^2\) and the
analogous inequality for \(k\). Approximate to get the
\(H^1\) result. The bound for \(h\in H^2\) follows first
for polynomials and then by Fatou. Let the radial parameter
of \(Z\) tend to one in both assertions.

## 3. The weighted signed term

For \(d=a-a_0,\ t=|a_0|\) use
\(\Theta_t(s)=\min(|s|,|s|^2/t)\), interpreted as \(|s|\)
at \(t=0\). By [062, §5, (12)],
\[
     \int\Theta_t(d)\,dm\le C_3(E_W|a|-t).                       \tag{ST6}
\]
Indeed apply the Haar estimate and use that \(W-c\)
has the analytic moments of mass \(1-c\) at zero.
Write \(Q=W d\). It has no frequencies with both indices
nonpositive since every analytic moment of \(Q\) vanishes.
There is a decomposition
\[
 Q=Q_z+Q_w,\qquad
 \operatorname{supp}\widehat{Q_z}\subset\{j>0\},\quad
 \operatorname{supp}\widehat{Q_w}\subset\{k>0\},\qquad
 \int(\Theta_t(Q_z)+\Theta_t(Q_w))\,dm
                        \le C_4\int\Theta_t(d)\,dm .             \tag{ST7}
\]
For clarity, take \(V=T_W d\) in the first variable as in
[062, §3, (8)–(9)]. The operator retains just negative
bands of \(W\) times low passes of \(d\). It matches all
negative first frequencies of \(W d\), and is strictly
positive in the second variable, because negative first
frequencies of \(W\) have strictly positive second frequency.
The modular bound is (9), after scaling \(W\) by its uniform
bound. For \(U=Q-V\), move the zero first-frequency part
from \(U\) to \(V\). This part too is strictly positive in
the second variable by the vanishing moments. Averaging
over the first circle preserves the modular bound up to
an absolute factor by comparability with the convex function
\(|s|^2/(t+|s|)\). The same comparability gives the bound for
sums and differences. This proves (ST7). Both functions
are in \(L^2\) by (8).

On each first-variable circle at fixed second argument
apply the splitting from [062, §3, before (9)] to
\(Q_z/z\) and multiply back by \(z\). This gives
\(Q_z=b_1+b_2\), both analytic with zero constant in that
variable, with
\[
       \|b_1\|_1+t^{-1}\|b_2\|_2^2
                            \le C_5\int\Theta_t(Q_z)\,dm_1 .
\]
Here \(t>0\). For \(t=0\) take just \(b_1=Q_z\).
The argument, stated for bounded inputs in [062], applies
also to \(H^2\): use the same Herglotz integral of
\(\max(1,|Q_z|/t)\) and its bounded reciprocal, with the
same Cauchy--Schwarz estimate. Apply (ST4) to \(b_1\)
and then to the pairing with \(b_2\), subtracting the
central value of \(G=g(X)\) for the latter. This gives
\[
 \left|\int Q_z\,g(X)\,dm_1\right|\le
 C_6\left(\int\Theta_t(Q_z)\,dm_1+
      t\left[\int\Psi(X)\,dm_1-\Psi(X(0,w))\right]\right).
\]
Only a numerical inequality is integrated, so no choice of
measurable splittings is required. Integrate over \(w\).
The last gain is bounded by the full Haar gain by subharmonicity
in \(w\) at the central first argument. Repeat with \(Q_w\)
and use (ST2), (ST6) and (ST7). Thus
\[
 |E_W[(a-a_0)g(X)]|\le
 C_7\left(E_W|a|-t+t(E_W\Psi(X)-\Psi(x))\right).                 \tag{ST8}
\]

## 4. Summing the inequalities

The remaining term has a sign before multiplying by \(a_0\):
\[
  0\le E_W g(X)-g(x)=\sum_i E_W |A_i(X)-A_i(x)|^2
       \le C\left(\int g(X)\,dm-g(x)\right)
       \le(C/\kappa)(E_W\Psi(X)-\Psi(x)).
\]
The last step uses subharmonicity of \(\Psi-g\) along
both variables and (ST2). Thus (ST8) holds also for
\(|E_W[a\,g(X)]-a_0 g(x)|\) on its left.

Finally \(U_j=\Psi(Y_j)\) is a submartingale in \([0,1]\).
Writing \(M_j=\max_{i\le j}|a_i|\), we have
\[
 \sum_{j=1}^N E\big[ |a_{j-1}|\, E_{j-1}(U_j-U_{j-1})\big]
   \le E\sum_{j=1}^N M_{j-1}(U_j-U_{j-1})
   \le E M_N .
\]
The last inequality is summation by parts. By (FM1)
\(|a_j|^p\) is a submartingale for a fixed \(p\in[p_*,1)\),
so Doob's \(L^{1/p}\) inequality gives
\(E M_N\le(1-p)^{-1/p} E|a_N|\).
The other terms telescope with sum \(E|a_N|-|a_0|\).
This proves (ST3), also after taking the stated hull by
continuity of \(g\).
